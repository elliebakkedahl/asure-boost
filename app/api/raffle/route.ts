import { NextResponse } from 'next/server';
import { getFirstUser, getRaffleCount } from '../../../lib/db';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const userId = url.searchParams.get('userId');
  const user = userId ? null : await getFirstUser();
  const targetId = userId ?? user?.id;
  if (!targetId) {
    return NextResponse.json({ entries: 0, nextDraw: 'TBD' });
  }

  const entries = await getRaffleCount(targetId);
  return NextResponse.json({ entries, nextDraw: '6 days' });
}
