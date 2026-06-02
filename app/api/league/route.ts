import { NextResponse } from 'next/server';
import { getLeagueStandings } from '../../../lib/db';

export async function GET() {
  const standings = await getLeagueStandings();
  return NextResponse.json({ standings });
}
