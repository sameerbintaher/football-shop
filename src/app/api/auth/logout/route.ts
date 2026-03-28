import { NextResponse } from 'next/server';

// Logout is handled client-side by removing the token
// This endpoint is for consistency and potential server-side session invalidation

export async function POST() {
  const response = NextResponse.json({
    success: true,
    message: 'Logged out successfully',
  });

  // Clear any auth cookies if they exist
  response.cookies.set('token', '', {
    httpOnly: true,
    expires: new Date(0),
    path: '/',
    sameSite: 'lax',
  });

  return response;
}
