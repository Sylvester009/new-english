import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');
  const requestedNext = searchParams.get('next');

  // Accept only same-origin absolute paths and reject URL normalization tricks.
  let redirectUrl = new URL('/store', origin);
  if (
    requestedNext?.startsWith('/') &&
    !requestedNext.startsWith('//') &&
    !requestedNext.includes(String.fromCharCode(92))
  ) {
    const candidate = new URL(requestedNext, origin);
    if (candidate.origin === origin) redirectUrl = candidate;
  }

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(redirectUrl);
  }

  return NextResponse.redirect(new URL('/auth/auth-error', origin));
}
