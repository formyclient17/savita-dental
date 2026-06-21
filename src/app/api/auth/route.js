import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

const ADMIN_TOKEN = 'savita_secret_admin_session_token_2026';
const SECURE_USER = 'admin';
const SECURE_PASS = 'savita123'; // Simple but secure password

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get('admin_session')?.value;
  return NextResponse.json({ authenticated: token === ADMIN_TOKEN });
}

export async function POST(request) {
  try {
    const { username, password } = await request.json();
    
    if (username === SECURE_USER && password === SECURE_PASS) {
      const cookieStore = await cookies();
      cookieStore.set('admin_session', ADMIN_TOKEN, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 15 // 15 minutes short session
      });
      return NextResponse.json({ success: true });
    }
    
    return NextResponse.json({ error: 'Invalid username or password' }, { status: 401 });
  } catch (err) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}

export async function DELETE() {
  const cookieStore = await cookies();
  cookieStore.set('admin_session', '', { maxAge: 0, path: '/' });
  return NextResponse.json({ success: true });
}
