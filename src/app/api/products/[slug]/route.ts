import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Product from '@/models/Product';
import { successResponse, errorResponse } from '@/lib/api';

export async function GET(req: NextRequest, { params }: { params: { slug: string } }) {
  try {
    await connectDB();

    const product = await Product.findOne({ slug: params.slug }).lean();

    if (!product) {
      return errorResponse('Product not found', 404);
    }

    return successResponse({ product });
  } catch (error) {
    console.error('Get product error:', error);
    return errorResponse('Failed to fetch product', 500);
  }
}

export async function PATCH(req: NextRequest, { params }: { params: { slug: string } }) {
  try {
    await connectDB();

    const body = await req.json();
    
    const product = await Product.findOneAndUpdate(
      { slug: params.slug },
      body,
      { new: true, runValidators: true }
    );

    if (!product) {
      return errorResponse('Product not found', 404);
    }

    return successResponse({ product });
  } catch (error) {
    console.error('Update product error:', error);
    return errorResponse('Failed to update product', 500);
  }
}

export async function DELETE(req: NextRequest, { params }: { params: { slug: string } }) {
  try {
    await connectDB();

    const product = await Product.findOneAndDelete({ slug: params.slug });

    if (!product) {
      return errorResponse('Product not found', 404);
    }

    return successResponse({ message: 'Product deleted successfully' });
  } catch (error) {
    console.error('Delete product error:', error);
    return errorResponse('Failed to delete product', 500);
  }
}
