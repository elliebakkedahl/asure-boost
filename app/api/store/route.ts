import { NextResponse } from 'next/server';
import { getRewards } from '../../../lib/db';

export async function GET() {
  const rewards = await getRewards();
  return NextResponse.json({ rewards });
}
