import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Product from '@/models/Product';
import { isAdmin, AuthenticatedRequest } from '@/lib/auth';
import { successResponse, errorResponse } from '@/lib/api';
import { generateSlug, generateSKU } from '@/utils/helpers';

async function handler(req: AuthenticatedRequest) {
  try {
    await connectDB();

    if (req.method === 'GET') {
      const searchParams = req.nextUrl.searchParams;
      const page = parseInt(searchParams.get('page') || '1');
      const limit = parseInt(searchParams.get('limit') || '20');
      const category = searchParams.get('category');
      const search = searchParams.get('search');

      const query: Record<string, unknown> = {};

      if (category) query.category = category;
      if (search) {
        query.$or = [
          { name: { $regex: search, $options: 'i' } },
          { sku: { $regex: search, $options: 'i' } },
        ];
      }

      const skip = (page - 1) * limit;
      const [products, total] = await Promise.all([
        Product.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
        Product.countDocuments(query),
      ]);

      return successResponse(
        {
          products,
          pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
        },
        undefined,
        { total, page, limit, totalPages: Math.ceil(total / limit) }
      );
    }

    if (req.method === 'POST') {
      const body = await req.json();

      // Auto-generate slug if not provided
      const slug = body.slug || generateSlug(body.name);
      
      // Check if slug already exists
      const existing = await Product.findOne({ slug });
      if (existing) {
        return errorResponse('Product with this name already exists', 400);
      }

      // Auto-generate SKU if not provided
      const sku = body.sku || generateSKU(body.name);

      const product = await Product.create({
        ...body,
        slug,
        sku,
      });

      return successResponse({ product }, 'Product created successfully', undefined);
    }

    return errorResponse('Method not allowed', 405);
  } catch (error) {
    console.error('Admin products error:', error);
    return errorResponse('Failed to process request', 500);
  }
}

export const GET = isAdmin(handler);
export const POST = isAdmin(handler);
