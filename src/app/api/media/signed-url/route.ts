import { NextRequest, NextResponse } from 'next/server';
import { isAuthenticatedRequest } from '@/lib/auth';
import { createSignedMediaUrl, isValidMediaKey } from '@/lib/supabaseMedia';

export async function GET(request: NextRequest) {
  const authenticated = await isAuthenticatedRequest();
  if (!authenticated) {
    return NextResponse.json(
      { error: 'Please unlock the royal house first.' },
      { status: 401 }
    );
  }

  const mediaKey = request.nextUrl.searchParams.get('key') || '';
  if (!isValidMediaKey(mediaKey)) {
    return NextResponse.json(
      { error: 'Invalid media key.' },
      { status: 400 }
    );
  }

  const result = await createSignedMediaUrl(mediaKey);
  if (!result.configured) {
    return NextResponse.json(
      { configured: false, url: null, message: result.error },
      { status: 200 }
    );
  }

  if (!result.url) {
    return NextResponse.json(
      { configured: true, url: null, error: result.error },
      { status: 404 }
    );
  }

  return NextResponse.json(
    {
      configured: true,
      url: result.url,
      expiresIn: result.expiresIn,
    },
    {
      headers: {
        'Cache-Control': 'no-store',
      },
    }
  );
}
