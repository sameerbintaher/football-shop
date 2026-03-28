import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Order from '@/models/Order';
import { isAdmin, AuthenticatedRequest } from '@/lib/auth';
import { successResponse, errorResponse } from '@/lib/api';

async function handler(req: AuthenticatedRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();

    if (req.method === 'GET') {
      const order = await Order.findById(params.id)
        .populate('user', 'name email phone address')
        .populate('items.product', 'name images price')
        .lean();

      if (!order) {
        return errorResponse('Order not found', 404);
      }

      return successResponse({ order });
    }

    if (req.method === 'PATCH') {
      const { status, paymentStatus, trackingNumber, cancelReason } = await req.json();

      const updateData: Record<string, unknown> = {};

      if (status) {
        updateData.status = status;
        if (status === 'delivered') {
          updateData.deliveredAt = new Date();
        }
        if (status === 'cancelled') {
          updateData.cancelledAt = new Date();
          if (cancelReason) updateData.cancelReason = cancelReason;
        }
      }

      if (paymentStatus) updateData.paymentStatus = paymentStatus;
      if (trackingNumber) updateData.trackingNumber = trackingNumber;

      const order = await Order.findByIdAndUpdate(
        params.id,
        updateData,
        { new: true }
      )
        .populate('user', 'name email phone address')
        .populate('items.product', 'name images price')
        .lean();

      if (!order) {
        return errorResponse('Order not found', 404);
      }

      return successResponse({ order }, 'Order updated successfully');
    }

    return errorResponse('Method not allowed', 405);
  } catch (error) {
    console.error('Admin order detail error:', error);
    return errorResponse('Failed to process request', 500);
  }
}

export const GET = isAdmin(handler);
export const PATCH = isAdmin(handler);
