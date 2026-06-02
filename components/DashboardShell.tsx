'use client';

import { useCallback, useEffect, useState } from 'react';
import { BrandHeader } from './BrandHeader';
import { BoardGrid } from './BoardGrid';
import { Celebration } from './Celebration';
import { LeaguePanel } from './LeaguePanel';
import { StorePanel } from './StorePanel';
import { ReferralForm } from './ReferralForm';
import { Toast } from './Toast';
import type { BoardSquare, LeagueRow, RewardItem, UserProfile } from '../lib/types';

interface ContestData {
  id: string;
  name: string;
  startAt: string;
  endAt: string;
  isActive: boolean;
  boardSize: number;
  pointsPerReferral: number;
  prizePoolConfig: string;
  raffleDescription?: string | null;
}

interface PrizePoolConfig {
  total: number;
  tiers: Array<{ label: string; count: number }>;
}

function parsePrizePoolConfig(config?: string) {
  if (!config) return null;
  try {
    return JSON.parse(config) as PrizePoolConfig;
  } catch {
    return null;
  }
}

function formatPrizePoolSummary(config?: string) {
  const parsed = parsePrizePoolConfig(config);
  if (!parsed) return '$10,000 in prizes this contest';

  const tierList = parsed.tiers
    .slice(0, 3)
    .map((tier) => `${tier.count}× ${tier.label}`)
    .join(' · ');

  return `$${parsed.total.toLocaleString()} pool · ${tierList}`;
}

export function DashboardShell() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [contest, setContest] = useState<ContestData | null>(null);
  const [board, setBoard] = useState<BoardSquare[]>([]);
  const [rewards, setRewards] = useState<RewardItem[]>([]);
  const [league, setLeague] = useState<LeagueRow[]>([]);
  const [raffleCount, setRaffleCount] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [initialLoadComplete, setInitialLoadComplete] = useState(false);
  const [highlightedSquareId, setHighlightedSquareId] = useState<string | null>(null);
  const [showCelebration, setShowCelebration] = useState(false);

  const prizeSummary = formatPrizePoolSummary(contest?.prizePoolConfig);

  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(null), 5000);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  useEffect(() => {
    if (!highlightedSquareId) return;
    const timeout = window.setTimeout(() => setHighlightedSquareId(null), 5000);
    return () => window.clearTimeout(timeout);
  }, [highlightedSquareId]);

  useEffect(() => {
    if (!showCelebration) return;
    const timeout = window.setTimeout(() => setShowCelebration(false), 2400);
    return () => window.clearTimeout(timeout);
  }, [showCelebration]);

  const refreshData = useCallback(async (silent = false) => {
    if (!initialLoadComplete && !silent) {
      setLoading(true);
    } else {
      setRefreshing(true);
    }
    setErrorMessage(null);

    let refreshedSuccessfully = false;

    try {
      const [userRes, contestRes, boardRes, rewardsRes, leagueRes] = await Promise.all([
        fetch('/api/users').then((res) => res.json()),
        fetch('/api/contests').then((res) => res.json()),
        fetch('/api/board').then((res) => res.json()),
        fetch('/api/store').then((res) => res.json()),
        fetch('/api/league').then((res) => res.json()),
      ]);

      setUser(userRes.user ?? null);
      setContest(contestRes);
      setBoard(boardRes.board ?? []);
      setRewards(rewardsRes.rewards ?? []);
      setLeague(leagueRes.standings ?? []);

      const userId = userRes.user?.id;
      if (userId) {
        const raffleRes = await fetch(`/api/raffle?userId=${encodeURIComponent(userId)}`);
        const raffleJson = await raffleRes.json();
        setRaffleCount(raffleJson.entries ?? 0);
      }

      refreshedSuccessfully = true;
    } catch (error) {
      console.error(error);
      setErrorMessage('Unable to refresh dashboard. Please try again.');
      throw error;
    } finally {
      setLoading(false);
      setRefreshing(false);
      if (refreshedSuccessfully) {
        setInitialLoadComplete(true);
      }
    }
  }, [initialLoadComplete]);

  useEffect(() => {
    refreshData().catch((error) => {
      console.error(error);
      setErrorMessage('Unable to load dashboard data. Check your connection or try again.');
      setToast('Unable to load dashboard data.');
      setLoading(false);
    });
  }, [refreshData]);

  const handleReferralSuccess = useCallback(async (message: string, squareId?: string) => {
    setToast(message);
    setErrorMessage(null);
    setHighlightedSquareId(squareId ?? null);
    setShowCelebration(true);
    await refreshData(true);
  }, [refreshData]);

  if (loading) {
    return (
      <main className="min-h-screen px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1180px]">
          <div className="rounded-[28px] border border-line bg-panel p-12 text-center text-lg text-muted shadow-glow">
            Loading your Boost dashboard…
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1180px]">
        {user ? <BrandHeader user={user} /> : null}

        {errorMessage ? (
          <div className="rounded-[28px] border border-red bg-red/10 p-4 text-sm text-red-200 shadow-glow">
            <div className="font-semibold">Refresh error</div>
            <div className="mt-1">{errorMessage}</div>
            <button
              type="button"
              onClick={() => refreshData(true)}
              className="mt-3 inline-flex rounded-3xl border border-line bg-bg px-4 py-2 text-sm text-text transition hover:bg-bg-2"
            >
              Retry refresh
            </button>
          </div>
        ) : null}

        <section className="mt-6 rounded-[28px] border border-line bg-panel p-8 shadow-glow">
          <div className="space-y-4">
            <div className="max-w-3xl space-y-3">
              <h1 className="text-4xl font-display font-black tracking-[-0.03em] sm:text-5xl">
                Fill the board.
                <br />
                <span className="text-gold">Win on the spot.</span>
              </h1>
              <p className="max-w-2xl text-base leading-7 text-muted sm:text-lg">
                Every qualified referral lands on a random square and pays out instantly — then earns points you bank toward bigger rewards. Three ways to win. One form to submit.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-line bg-bg-2 p-5">
                <div className="text-2xl">🎰</div>
                <h2 className="mt-4 text-sm font-semibold uppercase tracking-[0.18em] text-text">The Board · luck</h2>
                <p className="mt-3 text-sm leading-6 text-muted">Submit a referral, hit a random square, win whatever it lands on. Same shot for everyone — rank doesn't matter.</p>
              </div>
              <div className="rounded-3xl border border-line bg-bg-2 p-5">
                <div className="text-2xl">🏆</div>
                <h2 className="mt-4 text-sm font-semibold uppercase tracking-[0.18em] text-text">The League · rank</h2>
                <p className="mt-3 text-sm leading-6 text-muted">Climb your division by volume. You compete only against peers at your level, so no single rep runs away with it.</p>
              </div>
              <div className="rounded-3xl border border-line bg-bg-2 p-5">
                <div className="text-2xl">🪙</div>
                <h2 className="mt-4 text-sm font-semibold uppercase tracking-[0.18em] text-text">Boost Points · bank</h2>
                <p className="mt-3 text-sm leading-6 text-muted">Earn points on every referral. Cash out small anytime, or save toward the big-ticket rewards.</p>
              </div>
            </div>
          </div>
        </section>

        <div className="mt-8 grid gap-6 xl:grid-cols-[1.35fr_1fr]">
          <section className="rounded-[28px] border border-line bg-panel p-6 shadow-glow">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-xl font-semibold">🎰 The Boost Board</h2>
                <p className="mt-2 text-sm text-muted">{prizeSummary} · resets monthly</p>
              </div>
              <div className="flex flex-col gap-2 sm:items-end">
                <div className="text-sm text-muted">{refreshing ? 'Refreshing…' : 'Live now'}</div>
                {user && contest ? (
                  <ReferralForm
                    userId={user.id}
                    contestId={contest.id}
                    onSuccess={handleReferralSuccess}
                    disabled={refreshing}
                  />
                ) : null}
              </div>
            </div>
            <div className="mt-4 flex items-center justify-end">
              <button
                type="button"
                disabled={refreshing}
                onClick={() => refreshData(true)}
                className="rounded-3xl border border-line bg-bg px-4 py-2 text-sm text-text transition hover:bg-bg-2 disabled:opacity-50"
              >
                {refreshing ? 'Refreshing…' : 'Refresh board'}
              </button>
            </div>
            <div className="mt-6">
              <BoardGrid squares={board} refreshing={refreshing} highlightedSquareId={highlightedSquareId ?? undefined} />
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-muted">
              <span className="inline-flex items-center gap-2 rounded-full bg-gold/10 px-3 py-2 text-gold">$500+ & grand prizes</span>
              <span className="inline-flex items-center gap-2 rounded-full bg-ultra/10 px-3 py-2 text-ultra">cash & gift cards</span>
              <span className="inline-flex items-center gap-2 rounded-full bg-blue/10 px-3 py-2 text-blue">your squares</span>
              <span className="inline-flex items-center gap-2 rounded-full bg-bg-2 px-3 py-2 text-muted">open</span>
            </div>
            <div className="mt-4 rounded-3xl border border-line bg-bg-2 p-4 text-sm text-muted">
              <div className="font-semibold text-text">Monthly raffle entries</div>
              <div>{raffleCount} entries</div>
            </div>
          </section>

          <aside className="space-y-6">
            <section className="rounded-[28px] border border-line bg-panel p-6 shadow-glow">
              <LeaguePanel standings={league} />
            </section>
            <section className="rounded-[28px] border border-line bg-panel p-6 shadow-glow">
              <StorePanel rewards={rewards} balance={user?.pointsBalance ?? 0} />
            </section>
          </aside>
        </div>
      </div>
      {showCelebration ? <Celebration /> : null}
      {toast ? <Toast message={toast} /> : null}
    </main>
  );
}
