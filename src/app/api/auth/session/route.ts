import { NextResponse } from 'next/server';
import { isAuthenticatedRequest } from '@/lib/auth';

export async function GET() {
  const authenticated = await isAuthenticatedRequest();
  return NextResponse.json(
    { authenticated },
    {
      headers: {
        'Cache-Control': 'no-store',
      },
    }
  );
}
