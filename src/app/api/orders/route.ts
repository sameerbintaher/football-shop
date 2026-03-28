import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Order from '@/models/Order';
import Product from '@/models/Product';
import { isAuthenticated, AuthenticatedRequest } from '@/lib/auth';
import { successResponse, errorResponse } from '@/lib/api';
import { DELIVERY_CHARGES, calculateWholesaleDiscount } from '@/utils/helpers';

export async function GET(req: AuthenticatedRequest) {
  try {
    await connectDB();

    const searchParams = req.nextUrl.searchParams;
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const status = searchParams.get('status');

    const query: Record<string, unknown> = { user: (req as AuthenticatedRequest).auth?.user.userId };

    if (status) {
      query.status = status;
    }

    const skip = (page - 1) * limit;
    const [orders, total] = await Promise.all([
      Order.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate('items.product', 'name images price')
        .lean(),
      Order.countDocuments(query),
    ]);

    return successResponse(
      {
        orders,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
        },
      },
      undefined,
      { total, page, limit, totalPages: Math.ceil(total / limit) }
    );
  } catch (error) {
    console.error('Get orders error:', error);
    return errorResponse('Failed to fetch orders', 500);
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const { items, shippingAddress, paymentMethod, notes } = await req.json();

    // Validation
    if (!items || !Array.isArray(items) || items.length === 0) {
      return errorResponse('Order must contain at least one item', 400);
    }

    if (!shippingAddress) {
      return errorResponse('Shipping address is required', 400);
    }

    if (!paymentMethod) {
      return errorResponse('Payment method is required', 400);
    }

    // Process items and calculate totals
    let subtotal = 0;
    let wholesaleDiscount = 0;
    let logoSetupFees = 0;
    const processedItems = [];

    for (const item of items) {
      const product = await Product.findById(item.productId);

      if (!product) {
        return errorResponse(`Product not found: ${item.productId}`, 400);
      }

      if (!product.isAvailable) {
        return errorResponse(`Product not available: ${product.name}`, 400);
      }

      if (product.stock < item.quantity) {
        return errorResponse(`Insufficient stock for: ${product.name}`, 400);
      }

      // Determine price (wholesale or retail)
      const isWholesale = item.quantity >= (product.minWholesaleQty || 10);
      const unitPrice = isWholesale && product.wholesalePrice 
        ? product.wholesalePrice 
        : product.price;

      // Calculate wholesale discount
      const discount = calculateWholesaleDiscount(item.quantity, product.minWholesaleQty || 10);
      const discountedPrice = unitPrice * (1 - discount);

      // Calculate logo setup fee
      let itemLogoFee = 0;
      if (item.customLogo?.requested && product.customLogoAvailable) {
        itemLogoFee = product.logoSetupFee || 500;
        logoSetupFees += itemLogoFee;
      }

      const itemTotal = discountedPrice * item.quantity;
      subtotal += itemTotal;

      processedItems.push({
        product: product._id,
        name: product.name,
        price: discountedPrice,
        quantity: item.quantity,
        isWholesale,
        customLogo: item.customLogo?.requested ? {
          requested: true,
          details: item.customLogo.details,
          setupFee: itemLogoFee,
        } : undefined,
      });
    }

    // Calculate delivery charge
    const deliveryCharge = DELIVERY_CHARGES[shippingAddress.division] || 150;

    // Calculate total
    const total = subtotal - wholesaleDiscount + logoSetupFees + deliveryCharge;

    // Create order
    const order = await Order.create({
      user: (req as AuthenticatedRequest).auth?.user.userId,
      items: processedItems,
      subtotal,
      wholesaleDiscount,
      logoSetupFees,
      deliveryCharge,
      total,
      paymentMethod,
      shippingAddress: {
        ...shippingAddress,
        country: 'Bangladesh',
      },
      billingAddress: shippingAddress,
      notes,
    });

    // Update product stock
    for (const item of items) {
      await Product.findByIdAndUpdate(item.productId, {
        $inc: { stock: -item.quantity },
      });
    }

    // Populate the order for response
    const populatedOrder = await Order.findById(order._id)
      .populate('items.product', 'name images')
      .lean();

    return successResponse(
      { order: populatedOrder },
      'Order placed successfully',
      undefined
    );
  } catch (error) {
    console.error('Create order error:', error);
    return errorResponse('Failed to create order', 500);
  }
}
