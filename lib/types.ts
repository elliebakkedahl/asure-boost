export type PrizeTier = 'grand' | 'cash' | 'gift' | 'open';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  initials: string;
  division: string;
  role: 'USER' | 'ADMIN';
  pointsBalance: number;
  activeStreak: number;
  leagueRank: number;
}

export interface ContestSummary {
  id: string;
  name: string;
  startAt: string;
  endAt: string;
  prizePoolSummary: string;
  boardSize: number;
  pointsPerReferral: number;
}

export interface BoardSquare {
  id: string;
  index: number;
  status: 'open' | 'owned';
  ownerInitials?: string;
  prizeLabel?: string;
  prizeTier: PrizeTier;
}

export interface LeagueRow {
  id: string;
  rank: number;
  name: string;
  team: string;
  points: number;
  changeLabel: string;
  highlight?: 'promo' | 'relegation' | 'current';
}

export interface RewardItem {
  id: string;
  name: string;
  description: string;
  cost: number;
  tier: 'quick' | 'big';
  emoji: string;
}
