import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Product from '@/models/Product';
import { isAdmin, AuthenticatedRequest } from '@/lib/auth';
import { successResponse, errorResponse } from '@/lib/api';

async function handler(req: AuthenticatedRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();

    if (req.method === 'GET') {
      const product = await Product.findById(params.id).lean();

      if (!product) {
        return errorResponse('Product not found', 404);
      }

      return successResponse({ product });
    }

    if (req.method === 'PUT' || req.method === 'PATCH') {
      const body = await req.json();

      const product = await Product.findByIdAndUpdate(
        params.id,
        body,
        { new: true, runValidators: true }
      );

      if (!product) {
        return errorResponse('Product not found', 404);
      }

      return successResponse({ product }, 'Product updated successfully');
    }

    if (req.method === 'DELETE') {
      const product = await Product.findByIdAndDelete(params.id);

      if (!product) {
        return errorResponse('Product not found', 404);
      }

      return successResponse({ message: 'Product deleted successfully' });
    }

    return errorResponse('Method not allowed', 405);
  } catch (error) {
    console.error('Admin product detail error:', error);
    return errorResponse('Failed to process request', 500);
  }
}

export const GET = isAdmin(handler);
export const PUT = isAdmin(handler);
export const PATCH = isAdmin(handler);
export const DELETE = isAdmin(handler);
