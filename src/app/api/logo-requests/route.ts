import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import LogoRequest from '@/models/LogoRequest';
import { isAuthenticated, AuthenticatedRequest } from '@/lib/auth';
import { successResponse, errorResponse } from '@/lib/api';

async function handler(req: AuthenticatedRequest) {
  try {
    await connectDB();

    const searchParams = req.nextUrl.searchParams;
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const status = searchParams.get('status');

    const query: Record<string, unknown> = { user: req.auth?.user.userId };

    if (status) {
      query.status = status;
    }

    const skip = (page - 1) * limit;
    const [logoRequests, total] = await Promise.all([
      LogoRequest.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate('productId', 'name images price')
        .lean(),
      LogoRequest.countDocuments(query),
    ]);

    return successResponse(
      {
        logoRequests,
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
    console.error('Get logo requests error:', error);
    return errorResponse('Failed to fetch logo requests', 500);
  }
}

export const GET = isAuthenticated(handler);
