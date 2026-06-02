import { NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma';
import { getActiveContest } from '../../../lib/db';

export async function GET() {
  const referrals = await prisma.referral.findMany({
    orderBy: { submittedAt: 'desc' },
    take: 20,
    include: { referrer: true },
  });
  return NextResponse.json({ referrals });
}

export async function POST(request: Request) {
  const body = await request.json();
  const { userId, contestId, company, contactName, contactEmail, services } = body;

  if (!userId || !company || !contactName || !contactEmail || !services) {
    return NextResponse.json({ error: 'Missing required fields.' }, { status: 400 });
  }

  const contest = contestId ? await prisma.contest.findUnique({ where: { id: contestId } }) : await getActiveContest();
  if (!contest) {
    return NextResponse.json({ error: 'No active contest found.' }, { status: 404 });
  }

  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) {
    return NextResponse.json({ error: 'User not found.' }, { status: 404 });
  }

  const openSquares = await prisma.boardSquare.findMany({
    where: { contestId: contest.id, ownerId: null },
    orderBy: { index: 'asc' },
  });

  if (openSquares.length === 0) {
    return NextResponse.json({ error: 'The board is full.' }, { status: 400 });
  }

  const selectedIndex = Math.floor(Math.random() * openSquares.length);
  const selectedSquare = openSquares[selectedIndex];

  const referral = await prisma.referral.create({
    data: {
      referrerId: user.id,
      contestId: contest.id,
      company,
      contactName,
      contactEmail,
      services,
      status: 'SUBMITTED',
    },
  });

  await prisma.boardSquare.update({
    where: { id: selectedSquare.id },
    data: {
      ownerId: user.id,
      wonAt: new Date(),
      prizeLabel: selectedSquare.prizeLabel === 'Open' ? '$250' : selectedSquare.prizeLabel,
    },
  });

  await prisma.pointsLedger.create({
    data: {
      userId: user.id,
      delta: contest.pointsPerReferral,
      reason: 'Referral submitted',
      referralId: referral.id,
      metadata: JSON.stringify({ serviceRequest: services }),
    },
  });

  await prisma.user.update({
    where: { id: user.id },
    data: { pointsBalance: { increment: contest.pointsPerReferral } },
  });

  await prisma.raffleEntry.create({
    data: {
      userId: user.id,
      contestId: contest.id,
      referralId: referral.id,
    },
  });

  return NextResponse.json({
    referral,
    square: { ...selectedSquare, ownerId: user.id, wonAt: new Date() },
  });
}
