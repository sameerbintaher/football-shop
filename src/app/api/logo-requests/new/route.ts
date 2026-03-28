import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import LogoRequest from '@/models/LogoRequest';
import Product from '@/models/Product';
import { isAuthenticated, AuthenticatedRequest } from '@/lib/auth';
import { successResponse, errorResponse } from '@/lib/api';

async function handler(req: AuthenticatedRequest) {
  try {
    await connectDB();

    const { productId, productName, quantity, logoType, requirements, preferredSize, preferredColor, deadline, logoFiles } = await req.json();

    // Validation
    if (!productName || !quantity || !logoType || !requirements) {
      return errorResponse('Missing required fields', 400);
    }

    if (quantity < 10) {
      return errorResponse('Minimum quantity for custom logo is 10 units', 400);
    }

    // Verify product if productId is provided
    let product = null;
    if (productId) {
      product = await Product.findById(productId);
      if (!product) {
        return errorResponse('Product not found', 404);
      }
      if (!product.customLogoAvailable) {
        return errorResponse('Custom logo is not available for this product', 400);
      }
    }

    // Create logo request
    const logoRequest = await LogoRequest.create({
      user: req.auth?.user.userId,
      productId: productId || null,
      productName,
      quantity,
      logoType,
      requirements,
      preferredSize: preferredSize || 'Medium (4-5 cm)',
      preferredColor: preferredColor || 'As per logo',
      deadline: deadline ? new Date(deadline) : null,
      logoFiles: logoFiles || [],
    });

    const populatedRequest = await LogoRequest.findById(logoRequest._id)
      .populate('productId', 'name images price')
      .lean();

    return successResponse(
      { logoRequest: populatedRequest },
      'Logo request submitted successfully',
      undefined
    );
  } catch (error) {
    console.error('Create logo request error:', error);
    return errorResponse('Failed to create logo request', 500);
  }
}

export const POST = isAuthenticated(handler);
