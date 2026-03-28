import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Review from '@/models/Review';
import Order from '@/models/Order';
import { isAuthenticated, AuthenticatedRequest } from '@/lib/auth';
import { successResponse, errorResponse } from '@/lib/api';

async function handler(req: AuthenticatedRequest) {
  try {
    await connectDB();

    const { rating, title, content, productId, productName, images } = await req.json();

    // Validation
    if (!rating || !title || !content) {
      return errorResponse('Rating, title, and content are required', 400);
    }

    if (rating < 1 || rating > 5) {
      return errorResponse('Rating must be between 1 and 5', 400);
    }

    // Check if user has purchased the product (for verified badge)
    let isVerifiedPurchase = false;
    if (productId) {
      const order = await Order.findOne({
        user: req.auth?.user.userId,
        'items.product': productId,
        status: 'delivered',
      });
      isVerifiedPurchase = !!order;
    }

    // Create review
    const review = await Review.create({
      user: req.auth?.user.userId,
      userName: req.auth?.user.email?.split('@')[0] || 'Anonymous',
      rating,
      title,
      content,
      product: productId || null,
      productName: productName || null,
      isVerifiedPurchase,
      isApproved: false, // Requires admin approval
      images: images || [],
    });

    return successResponse(
      { review },
      'Review submitted successfully! It will be published after admin approval.'
    );
  } catch (error) {
    console.error('Create review error:', error);
    return errorResponse('Failed to submit review', 500);
  }
}

export const POST = isAuthenticated(handler);
