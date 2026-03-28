import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import LogoRequest from '@/models/LogoRequest';
import { isAdmin, AuthenticatedRequest } from '@/lib/auth';
import { successResponse, errorResponse } from '@/lib/api';

async function handler(req: AuthenticatedRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();

    if (req.method === 'GET') {
      const logoRequest = await LogoRequest.findById(params.id)
        .populate('user', 'name email phone address')
        .populate('productId', 'name images price')
        .lean();

      if (!logoRequest) {
        return errorResponse('Logo request not found', 404);
      }

      return successResponse({ logoRequest });
    }

    if (req.method === 'PATCH') {
      const { status, quotation, adminNotes, rejectionReason } = await req.json();

      const updateData: Record<string, unknown> = {};

      if (status) {
        updateData.status = status;
        if (status === 'approved') {
          updateData.approvedAt = new Date();
        }
        if (status === 'rejected') {
          updateData.rejectedAt = new Date();
          if (rejectionReason) updateData.rejectionReason = rejectionReason;
        }
        if (status === 'completed') {
          updateData.completedAt = new Date();
        }
      }

      if (quotation) {
        updateData.quotation = {
          ...quotation,
          validUntil: quotation.validUntil ? new Date(quotation.validUntil) : null,
        };
      }

      if (adminNotes) updateData.adminNotes = adminNotes;

      const logoRequest = await LogoRequest.findByIdAndUpdate(
        params.id,
        updateData,
        { new: true }
      )
        .populate('user', 'name email phone address')
        .populate('productId', 'name images')
        .lean();

      if (!logoRequest) {
        return errorResponse('Logo request not found', 404);
      }

      return successResponse({ logoRequest }, 'Logo request updated successfully');
    }

    return errorResponse('Method not allowed', 405);
  } catch (error) {
    console.error('Admin logo request detail error:', error);
    return errorResponse('Failed to process request', 500);
  }
}

export const GET = isAdmin(handler);
export const PATCH = isAdmin(handler);
