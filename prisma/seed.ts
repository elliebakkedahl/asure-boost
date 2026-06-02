import { PrismaClient } from '@prisma/client';
import { existsSync, readFileSync } from 'fs';
import { resolve } from 'path';

function loadEnvFile() {
  const envPath = resolve(process.cwd(), '.env');
  if (!existsSync(envPath)) {
    return;
  }

  const content = readFileSync(envPath, 'utf8');
  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;

    const [key, ...rest] = trimmed.split('=');
    if (!key) continue;

    let value = rest.join('=').trim();
    if (value.startsWith('"') && value.endsWith('"')) {
      value = value.slice(1, -1);
    }

    if (process.env[key] === undefined) {
      process.env[key] = value;
    }
  }
}

loadEnvFile();

const prisma = new PrismaClient();

async function main() {
  const users = [
    {
      email: 'emerson.marley@example.com',
      name: 'Emerson Marley',
      displayName: 'Emerson Marley',
      division: 'Closer',
      role: 'USER',
      eligible: true,
      pointsBalance: 620,
    },
    {
      email: 'anya.stone@example.com',
      name: 'Anya Stone',
      displayName: 'Anya Stone',
      division: 'Rainmaker',
      role: 'USER',
      eligible: true,
      pointsBalance: 980,
    },
    {
      email: 'jasper.chen@example.com',
      name: 'Jasper Chen',
      displayName: 'Jasper Chen',
      division: 'Closer',
      role: 'USER',
      eligible: true,
      pointsBalance: 410,
    },
    {
      email: 'mila.rodriguez@example.com',
      name: 'Mila Rodriguez',
      displayName: 'Mila Rodriguez',
      division: 'Pro',
      role: 'USER',
      eligible: true,
      pointsBalance: 720,
    },
    {
      email: 'leo.bennett@example.com',
      name: 'Leo Bennett',
      displayName: 'Leo Bennett',
      division: 'Closer',
      role: 'USER',
      eligible: true,
      pointsBalance: 520,
    },
  ];

  const upsertedUsers = await Promise.all(
    users.map((user) =>
      prisma.user.upsert({
        where: { email: user.email },
        update: user,
        create: user,
      })
    )
  );

  const contest = await prisma.contest.upsert({
    where: { id: 'contest_1' },
    update: {
      name: 'June Boost Challenge',
      startAt: new Date('2026-06-01T00:00:00Z'),
      endAt: new Date('2026-06-30T23:59:59Z'),
      isActive: true,
      boardSize: 144,
      pointsPerReferral: 100,
      prizePoolConfig: JSON.stringify({
        total: 10000,
        tiers: [
          { label: '$1,000 cash', count: 1 },
          { label: '$500 gift card', count: 2 },
          { label: '$250 gift card', count: 4 },
          { label: '$100 bonus', count: 8 },
          { label: '$50 boost', count: 12 },
        ],
      }),
      raffleDescription: 'One entry per qualified referral',
    },
    create: {
      id: 'contest_1',
      name: 'June Boost Challenge',
      startAt: new Date('2026-06-01T00:00:00Z'),
      endAt: new Date('2026-06-30T23:59:59Z'),
      isActive: true,
      boardSize: 144,
      pointsPerReferral: 100,
      prizePoolConfig: JSON.stringify({
        total: 10000,
        tiers: [
          { label: '$1,000 cash', count: 1 },
          { label: '$500 gift card', count: 2 },
          { label: '$250 gift card', count: 4 },
          { label: '$100 bonus', count: 8 },
          { label: '$50 boost', count: 12 },
        ],
      }),
      raffleDescription: 'One entry per qualified referral',
    },
  });

  const rewardItems = [
    {
      id: 'reward_1',
      name: '$50 Amazon gift card',
      description: 'Redeem instantly for a quick win.',
      cost: 50,
      tier: 'QUICK',
    },
    {
      id: 'reward_2',
      name: 'Swag bundle',
      description: 'T-shirt, hat, and desk gear.',
      cost: 120,
      tier: 'QUICK',
    },
    {
      id: 'reward_3',
      name: 'Dinner delivery credit',
      description: 'A team meal on us.',
      cost: 220,
      tier: 'QUICK',
    },
    {
      id: 'reward_4',
      name: 'Premium headphones',
      description: 'High-quality audio for focus work.',
      cost: 600,
      tier: 'BIG',
    },
    {
      id: 'reward_5',
      name: 'Weekend getaway',
      description: 'Two-night stay at a nearby hotel.',
      cost: 1200,
      tier: 'BIG',
    },
  ];

  await Promise.all(
    rewardItems.map((reward) =>
      prisma.reward.upsert({
        where: { id: reward.id },
        update: reward,
        create: {
          ...reward,
          availableQty: 999,
        },
      })
    )
  );

  const prizeSchedule = [
    { prizeLabel: '$1,000 cash', prizeTier: 'grand', prizeValue: 1000 },
    { prizeLabel: '$500 gift card', prizeTier: 'cash', prizeValue: 500 },
    { prizeLabel: '$500 gift card', prizeTier: 'cash', prizeValue: 500 },
    { prizeLabel: '$250 gift card', prizeTier: 'gift', prizeValue: 250 },
    { prizeLabel: '$250 gift card', prizeTier: 'gift', prizeValue: 250 },
    { prizeLabel: '$250 gift card', prizeTier: 'gift', prizeValue: 250 },
    { prizeLabel: '$250 gift card', prizeTier: 'gift', prizeValue: 250 },
    { prizeLabel: '$100 bonus', prizeTier: 'cash', prizeValue: 100 },
    { prizeLabel: '$100 bonus', prizeTier: 'cash', prizeValue: 100 },
    { prizeLabel: '$100 bonus', prizeTier: 'cash', prizeValue: 100 },
    { prizeLabel: '$100 bonus', prizeTier: 'cash', prizeValue: 100 },
    { prizeLabel: '$100 bonus', prizeTier: 'cash', prizeValue: 100 },
    { prizeLabel: '$100 bonus', prizeTier: 'cash', prizeValue: 100 },
    { prizeLabel: '$100 bonus', prizeTier: 'cash', prizeValue: 100 },
    { prizeLabel: '$50 boost', prizeTier: 'open', prizeValue: 50 },
    { prizeLabel: '$50 boost', prizeTier: 'open', prizeValue: 50 },
    { prizeLabel: '$50 boost', prizeTier: 'open', prizeValue: 50 },
    { prizeLabel: '$50 boost', prizeTier: 'open', prizeValue: 50 },
    { prizeLabel: '$50 boost', prizeTier: 'open', prizeValue: 50 },
    { prizeLabel: '$50 boost', prizeTier: 'open', prizeValue: 50 },
    { prizeLabel: '$50 boost', prizeTier: 'open', prizeValue: 50 },
    { prizeLabel: '$50 boost', prizeTier: 'open', prizeValue: 50 },
    { prizeLabel: '$50 boost', prizeTier: 'open', prizeValue: 50 },
    { prizeLabel: '$50 boost', prizeTier: 'open', prizeValue: 50 },
  ];

  const ownedUserIds = [
    upsertedUsers[0].id,
    upsertedUsers[1].id,
    upsertedUsers[3].id,
    upsertedUsers[4].id,
  ];

  const boardPromises = Array.from({ length: 144 }, (_, index) => {
    const id = `square_${index + 1}`;
    const prizeIndex = Math.floor(index / 6);
    const prize = prizeSchedule[prizeIndex] ?? null;
    const shouldOwn = prize !== null;
    const ownerId = shouldOwn ? ownedUserIds[index % ownedUserIds.length] : null;

    return prisma.boardSquare.upsert({
      where: { id },
      update: {
        contestId: contest.id,
        index: index + 1,
        prizeLabel: prize ? prize.prizeLabel : 'Open',
        prizeTier: prize ? prize.prizeTier : 'open',
        prizeValue: prize ? prize.prizeValue : 0,
        ownerId,
        wonAt: ownerId ? new Date('2026-06-02T10:00:00Z') : null,
      },
      create: {
        id,
        contestId: contest.id,
        index: index + 1,
        prizeLabel: prize ? prize.prizeLabel : 'Open',
        prizeTier: prize ? prize.prizeTier : 'open',
        prizeValue: prize ? prize.prizeValue : 0,
        ownerId,
        wonAt: ownerId ? new Date('2026-06-02T10:00:00Z') : null,
      },
    });
  });

  await Promise.all(boardPromises);

  await Promise.all(
    upsertedUsers.map((user) =>
      prisma.pointsLedger.upsert({
        where: { id: `ledger_${user.email}` },
        update: {
          userId: user.id,
          delta: user.pointsBalance,
          reason: 'Seed balance',
          metadata: JSON.stringify({ type: 'seed' }),
        },
        create: {
          id: `ledger_${user.email}`,
          userId: user.id,
          delta: user.pointsBalance,
          reason: 'Seed balance',
          metadata: JSON.stringify({ type: 'seed' }),
        },
      })
    )
  );

  await Promise.all(
    upsertedUsers.map((user) =>
      prisma.raffleEntry.upsert({
        where: { id: `raffle_${user.email}` },
        update: {
          userId: user.id,
          contestId: contest.id,
        },
        create: {
          id: `raffle_${user.email}`,
          userId: user.id,
          contestId: contest.id,
        },
      })
    )
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
