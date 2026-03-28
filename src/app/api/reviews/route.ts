import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Review from '@/models/Review';
import { successResponse, errorResponse } from '@/lib/api';

export async function GET(req: NextRequest) {
  try {
    await connectDB();

    const searchParams = req.nextUrl.searchParams;
    const limit = parseInt(searchParams.get('limit') || '10');
    const rating = searchParams.get('rating');
    const productId = searchParams.get('productId');

    const query: Record<string, unknown> = { isApproved: true };

    if (rating) {
      query.rating = parseInt(rating);
    }

    if (productId) {
      query.product = productId;
    }

    const reviews = await Review.find(query)
      .sort({ createdAt: -1, helpful: -1 })
      .limit(limit)
      .lean();

    // Calculate average rating
    const averageRating = reviews.length > 0
      ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
      : 0;

    return successResponse({
      reviews,
      averageRating: Math.round(averageRating * 10) / 10,
      total: reviews.length,
    });
  } catch (error) {
    console.error('Get reviews error:', error);
    return errorResponse('Failed to fetch reviews', 500);
  }
}
