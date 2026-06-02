import { NextResponse } from 'next/server';
import { getActiveContest } from '../../../lib/db';

export async function GET() {
  const contest = await getActiveContest();
  if (!contest) {
    return NextResponse.json({ error: 'No active contest found.' }, { status: 404 });
  }
  return NextResponse.json(contest);
}
