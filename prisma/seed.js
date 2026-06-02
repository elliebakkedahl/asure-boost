const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  const user = await prisma.user.upsert({
    where: { email: 'emerson.marley@example.com' },
    update: {},
    create: {
      email: 'emerson.marley@example.com',
      name: 'Emerson Marley',
      displayName: 'Emerson Marley',
      division: 'Closer',
      role: 'USER',
      eligible: true,
      pointsBalance: 240,
    },
  });

  const contest = await prisma.contest.upsert({
    where: { id: 'contest_1' },
    update: {},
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
          { label: '$500 gift card', count: 3 },
          { label: '$250 gift card', count: 8 },
        ],
      }),
      raffleDescription: 'One entry per qualified referral',
    },
  });

  const rewardItems = [
    { id: 'reward_1', name: '$50 Amazon gift card', description: 'Redeem instantly for a quick win.', cost: 50, tier: 'QUICK' },
    { id: 'reward_2', name: 'Swag bundle', description: 'T-shirt, hat, and desk gear.', cost: 120, tier: 'QUICK' },
    { id: 'reward_3', name: 'Dinner delivery credit', description: 'A team meal on us.', cost: 220, tier: 'QUICK' },
    { id: 'reward_4', name: 'Premium headphones', description: 'High-quality audio for focus work.', cost: 600, tier: 'BIG' },
    { id: 'reward_5', name: 'Weekend getaway', description: 'Two-night stay at a nearby hotel.', cost: 1200, tier: 'BIG' },
  ];

  for (const reward of rewardItems) {
    await prisma.reward.upsert({
      where: { id: reward.id },
      update: {},
      create: {
        id: reward.id,
        name: reward.name,
        description: reward.description,
        cost: reward.cost,
        tier: reward.tier,
      },
    });
  }

  for (let index = 0; index < 36; index += 1) {
    const id = `square_${index + 1}`;
    const owned = index % 6 === 0;
    await prisma.boardSquare.upsert({
      where: { id },
      update: {},
      create: {
        id,
        contestId: contest.id,
        index: index + 1,
        prizeLabel: owned ? '$250' : 'Open',
        prizeTier: owned ? 'cash' : 'open',
        prizeValue: owned ? 250 : 0,
        ownerId: owned ? user.id : null,
        wonAt: owned ? new Date() : null,
      },
    });
  }

  await prisma.pointsLedger.upsert({
    where: { id: 'ledger_1' },
    update: {},
    create: {
      id: 'ledger_1',
      userId: user.id,
      delta: 240,
      reason: 'Seed balance',
      metadata: JSON.stringify({ type: 'seed' }),
    },
  });

  await prisma.raffleEntry.upsert({
    where: { id: 'raffle_1' },
    update: {},
    create: {
      id: 'raffle_1',
      userId: user.id,
      contestId: contest.id,
    },
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
