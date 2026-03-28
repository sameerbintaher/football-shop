import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import User from '@/models/User';
import { isAdmin, AuthenticatedRequest } from '@/lib/auth';
import { successResponse, errorResponse } from '@/lib/api';

async function handler(req: AuthenticatedRequest) {
  try {
    await connectDB();

    const searchParams = req.nextUrl.searchParams;
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    const role = searchParams.get('role');
    const search = searchParams.get('search');

    const query: Record<string, unknown> = {};

    if (role) query.role = role;
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    const skip = (page - 1) * limit;
    const [users, total] = await Promise.all([
      User.find(query)
        .select('-password')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      User.countDocuments(query),
    ]);

    return successResponse(
      {
        users,
        pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
      },
      undefined,
      { total, page, limit, totalPages: Math.ceil(total / limit) }
    );
  } catch (error) {
    console.error('Admin users error:', error);
    return errorResponse('Failed to fetch users', 500);
  }
}

export const GET = isAdmin(handler);
