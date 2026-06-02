import { NextResponse } from 'next/server';
import { getFirstUser } from '../../../lib/db';

export async function GET() {
  const user = await getFirstUser();
  if (!user) {
    return NextResponse.json({ error: 'No user data available.' }, { status: 404 });
  }
  return NextResponse.json({ user });
}
