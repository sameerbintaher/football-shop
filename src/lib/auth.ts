import { NextRequest, NextResponse } from 'next/server';
import { verifyToken, JWTPayload } from '@/lib/jwt';

export interface AuthenticatedRequest extends NextRequest {
  auth?: {
    user: JWTPayload;
  };
}

export function isAuthenticated(handler: (req: AuthenticatedRequest, ctx?: any) => Promise<NextResponse>) {
  return async (req: NextRequest, ctx?: any) => {
    const authHeader = req.headers.get('authorization');
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { success: false, message: 'Authentication required' },
        { status: 401 }
      );
    }

    const token = authHeader.split(' ')[1];

    try {
      const payload = verifyToken(token);
      const authenticatedReq = req as AuthenticatedRequest;
      authenticatedReq.auth = { user: payload };
      return await handler(authenticatedReq, ctx);
    } catch (error) {
      return NextResponse.json(
        { success: false, message: 'Invalid or expired token' },
        { status: 401 }
      );
    }
  };
}

export function isAdmin(handler: (req: AuthenticatedRequest, ctx?: any) => Promise<NextResponse>) {
  return isAuthenticated(async (req, ctx) => {
    if (req.auth?.user.role !== 'admin') {
      return NextResponse.json(
        { success: false, message: 'Admin access required' },
        { status: 403 }
      );
    }
    return handler(req, ctx);
  });
}
