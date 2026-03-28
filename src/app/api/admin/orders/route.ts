import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Order from '@/models/Order';
import { isAdmin, AuthenticatedRequest } from '@/lib/auth';
import { successResponse, errorResponse } from '@/lib/api';

async function handler(req: AuthenticatedRequest) {
  try {
    await connectDB();

    const searchParams = req.nextUrl.searchParams;
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    const status = searchParams.get('status');
    const paymentStatus = searchParams.get('paymentStatus');

    const query: Record<string, unknown> = {};

    if (status) query.status = status;
    if (paymentStatus) query.paymentStatus = paymentStatus;

    const skip = (page - 1) * limit;
    const [orders, total] = await Promise.all([
      Order.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate('user', 'name email phone')
        .populate('items.product', 'name images')
        .lean(),
      Order.countDocuments(query),
    ]);

    return successResponse(
      {
        orders,
        pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
      },
      undefined,
      { total, page, limit, totalPages: Math.ceil(total / limit) }
    );
  } catch (error) {
    console.error('Admin orders error:', error);
    return errorResponse('Failed to fetch orders', 500);
  }
}

export const GET = isAdmin(handler);
