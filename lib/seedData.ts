import type { BoardSquare, ContestSummary, LeagueRow, RewardItem, UserProfile } from './types';

export const userData: UserProfile[] = [
  {
    id: 'user_1',
    name: 'Emerson Marley',
    email: 'emerson.marley@example.com',
    initials: 'EM',
    division: 'Closer',
    role: 'USER',
    pointsBalance: 240,
    activeStreak: 3,
    leagueRank: 4,
  },
];

export const contestData: ContestSummary = {
  id: 'contest_1',
  name: 'June Boost Challenge',
  startAt: '2026-06-01T00:00:00Z',
  endAt: '2026-06-30T23:59:59Z',
  prizePoolSummary: '$10,000 in prizes this contest',
  boardSize: 144,
  pointsPerReferral: 100,
};

export const boardSquares: BoardSquare[] = Array.from({ length: 36 }, (_, index) => {
  const owned = index % 6 === 0;
  return {
    id: `square_${index + 1}`,
    index: index + 1,
    status: owned ? 'owned' : 'open',
    ownerInitials: owned ? 'EM' : undefined,
    prizeLabel: owned ? '$250' : undefined,
    prizeTier: owned ? 'cash' : 'open',
  };
});

export const leagueData: LeagueRow[] = [
  { id: 'league_1', rank: 1, name: 'Avery Kim', team: 'Digital Growth', points: 14, changeLabel: '+2', highlight: 'promo' },
  { id: 'league_2', rank: 2, name: 'Jules Tran', team: 'Client Success', points: 12, changeLabel: '+1' },
  { id: 'league_3', rank: 3, name: 'Noah Patel', team: 'Solution Sales', points: 10, changeLabel: '+3' },
  { id: 'league_4', rank: 4, name: 'Emerson Marley', team: 'Closer', points: 8, changeLabel: '−1', highlight: 'current' },
  { id: 'league_5', rank: 5, name: 'Mina Lewis', team: 'Growth', points: 7, changeLabel: '−2', highlight: 'relegation' },
];

export const rewardsData: RewardItem[] = [
  { id: 'reward_1', name: '$50 Amazon gift card', description: 'Redeem instantly for a quick win.', cost: 50, tier: 'quick', emoji: '🎁' },
  { id: 'reward_2', name: 'Swag bundle', description: 'T-shirt, hat, and Asure desk gear.', cost: 120, tier: 'quick', emoji: '🧢' },
  { id: 'reward_3', name: 'Dinner delivery credit', description: 'A team meal on us.', cost: 220, tier: 'quick', emoji: '🍽️' },
  { id: 'reward_4', name: 'Premium headphones', description: 'High-quality audio for focus work.', cost: 600, tier: 'big', emoji: '🎧' },
  { id: 'reward_5', name: 'Weekend getaway', description: 'Two-night stay at a nearby hotel.', cost: 1200, tier: 'big', emoji: '🏨' },
];
