import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Review from '@/models/Review';
import { isAdmin, AuthenticatedRequest } from '@/lib/auth';
import { successResponse, errorResponse } from '@/lib/api';

async function handler(req: AuthenticatedRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();

    if (req.method === 'PATCH') {
      const { isApproved } = await req.json();

      const review = await Review.findByIdAndUpdate(
        params.id,
        { isApproved },
        { new: true }
      )
        .populate('user', 'name email')
        .populate('product', 'name images')
        .lean();

      if (!review) {
        return errorResponse('Review not found', 404);
      }

      return successResponse({ review }, 'Review updated successfully');
    }

    if (req.method === 'DELETE') {
      const review = await Review.findByIdAndDelete(params.id);

      if (!review) {
        return errorResponse('Review not found', 404);
      }

      return successResponse({ message: 'Review deleted successfully' });
    }

    return errorResponse('Method not allowed', 405);
  } catch (error) {
    console.error('Admin review detail error:', error);
    return errorResponse('Failed to process request', 500);
  }
}

export const PATCH = isAdmin(handler);
export const DELETE = isAdmin(handler);
