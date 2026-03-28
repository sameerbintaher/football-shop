import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Order from '@/models/Order';
import { isAuthenticated, AuthenticatedRequest } from '@/lib/auth';
import { successResponse, errorResponse } from '@/lib/api';

async function handler(req: AuthenticatedRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();

    const order = await Order.findOne({
      _id: params.id,
      user: req.auth?.user.userId,
    }).populate('items.product', 'name images price').lean();

    if (!order) {
      return errorResponse('Order not found', 404);
    }

    return successResponse({ order });
  } catch (error) {
    console.error('Get order error:', error);
    return errorResponse('Failed to fetch order', 500);
  }
}

export const GET = isAuthenticated(handler);
