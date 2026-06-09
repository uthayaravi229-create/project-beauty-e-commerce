import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const { email, password } = await request.json();

  // For demonstration purposes, a simple hardcoded check
  if (email === 'test@example.com' && password === 'password') {
    return NextResponse.json({ message: 'Login successful', user: { email } });
  } else {
    return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
  }
}
