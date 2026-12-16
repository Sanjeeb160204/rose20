import { NextRequest, NextResponse } from 'next/server';
import { isAuthenticatedRequest } from '@/lib/auth';
import { createSignedMediaUrl, isValidMediaKey } from '@/lib/supabaseMedia';

export async function GET(request: NextRequest) {
  const authenticated = await isAuthenticatedRequest();
  if (!authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const key = request.nextUrl.searchParams.get('key') || '';
  if (!isValidMediaKey(key)) {
    return NextResponse.json({ error: 'Invalid media key' }, { status: 400 });
  }

  const result = await createSignedMediaUrl(key);
  if (!result.configured || !result.url) {
    return NextResponse.json(
      { error: result.error || 'Media not found' },
      { status: 404 }
    );
  }

  return NextResponse.redirect(result.url, {
    status: 302,
    headers: { 'Cache-Control': 'private, max-age=86400' },
  });
}
