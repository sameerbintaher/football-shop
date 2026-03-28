import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Review from '@/models/Review';
import { isAdmin, AuthenticatedRequest } from '@/lib/auth';
import { successResponse, errorResponse } from '@/lib/api';

async function handler(req: AuthenticatedRequest) {
  try {
    await connectDB();

    const searchParams = req.nextUrl.searchParams;
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    const isApproved = searchParams.get('isApproved');

    const query: Record<string, unknown> = {};

    if (isApproved !== null && isApproved !== undefined) {
      query.isApproved = isApproved === 'true';
    }

    const skip = (page - 1) * limit;
    const [reviews, total] = await Promise.all([
      Review.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate('user', 'name email')
        .populate('product', 'name images')
        .lean(),
      Review.countDocuments(query),
    ]);

    return successResponse(
      {
        reviews,
        pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
      },
      undefined,
      { total, page, limit, totalPages: Math.ceil(total / limit) }
    );
  } catch (error) {
    console.error('Admin reviews error:', error);
    return errorResponse('Failed to fetch reviews', 500);
  }
}

export const GET = isAdmin(handler);
