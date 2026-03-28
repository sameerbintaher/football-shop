import { NextResponse } from 'next/server';

interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
  meta?: {
    total?: number;
    page?: number;
    limit?: number;
    totalPages?: number;
  };
}

export function successResponse<T>(data: T, message?: string, meta?: ApiResponse['meta']): NextResponse {
  return NextResponse.json<ApiResponse<T>>({
    success: true,
    message,
    data,
    meta,
  });
}

export function errorResponse(message: string, status: number = 400): NextResponse {
  return NextResponse.json<ApiResponse>({
    success: false,
    error: message,
  }, { status });
}

export function apiHandler<T>(handler: () => Promise<T>): Promise<NextResponse> {
  return handler()
    .then((data) => successResponse(data))
    .catch((error) => {
      console.error('API Error:', error);
      return errorResponse(error.message || 'Internal server error', 500);
    });
}
