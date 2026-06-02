import { NextResponse } from 'next/server';
import { getActiveContest, getBoardSquares } from '../../../lib/db';

export async function GET() {
  const contest = await getActiveContest();
  if (!contest) {
    return NextResponse.json({ board: [] });
  }
  const board = await getBoardSquares(contest.id);
  return NextResponse.json({ board });
}
