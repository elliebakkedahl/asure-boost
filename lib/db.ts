import { prisma } from './prisma';
import type { BoardSquare, LeagueRow, RewardItem } from './types';

function initialsFromName(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export async function getActiveContest() {
  return prisma.contest.findFirst({ where: { isActive: true } });
}

export async function getFirstUser() {
  return prisma.user.findFirst();
}

export async function getUsers() {
  return prisma.user.findMany({ orderBy: { pointsBalance: 'desc' } });
}

export async function getBoardSquares(contestId: string): Promise<BoardSquare[]> {
  const squares = await prisma.boardSquare.findMany({
    where: { contestId },
    orderBy: { index: 'asc' },
    include: { owner: true },
  });

  return squares.map((square) => ({
    id: square.id,
    index: square.index,
    status: square.ownerId ? 'owned' : 'open',
    ownerInitials: square.owner ? initialsFromName(square.owner.name) : undefined,
    prizeLabel: square.prizeLabel,
    prizeTier: square.prizeTier as BoardSquare['prizeTier'],
  }));
}

export async function getRewards(): Promise<RewardItem[]> {
  const rewards = await prisma.reward.findMany({ orderBy: { cost: 'asc' } });

  return rewards.map((reward) => ({
    id: reward.id,
    name: reward.name,
    description: reward.description,
    cost: reward.cost,
    tier: reward.tier.toLowerCase() as RewardItem['tier'],
    emoji: reward.tier === 'BIG' ? '🏆' : '🎁',
  }));
}

export async function getLeagueStandings(): Promise<LeagueRow[]> {
  const users = await prisma.user.findMany({ orderBy: { pointsBalance: 'desc' }, take: 5 });

  return users.map((user, index) => ({
    id: user.id,
    rank: index + 1,
    name: user.displayName,
    team: user.division,
    points: user.pointsBalance,
    changeLabel: index === 0 ? '+2' : index === users.length - 1 ? '−1' : '+1',
    highlight: index === 0 ? 'promo' : index === users.length - 1 ? 'relegation' : undefined,
  }));
}

export async function getRaffleCount(userId: string) {
  return prisma.raffleEntry.count({ where: { userId } });
}
