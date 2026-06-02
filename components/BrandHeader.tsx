import type { UserProfile } from '../lib/types';

interface BrandHeaderProps {
  user: UserProfile;
}

export function BrandHeader({ user }: BrandHeaderProps) {
  return (
    <header className="flex flex-col gap-6 rounded-[28px] border border-line bg-panel p-6 shadow-glow sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue to-[#0a6f93] text-2xl font-black text-white shadow-lg shadow-blue/30">
          {user.initials}
        </div>
        <div>
          <div className="text-2xl font-display font-black">Asure Boost</div>
          <div className="mt-1 text-xs uppercase tracking-[0.2em] text-muted">Refer · Rise · Reward</div>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <div className="rounded-3xl border border-line bg-bg-2 px-4 py-3 text-right">
          <div className="text-lg font-display font-black text-gold">{user.pointsBalance}</div>
          <div className="text-[0.68rem] uppercase tracking-[0.14em] text-muted">Boost Pts</div>
        </div>
        <div className="rounded-3xl border border-line bg-bg-2 px-4 py-3 text-right">
          <div className="text-lg font-display font-black">🔥 {user.activeStreak}</div>
          <div className="text-[0.68rem] uppercase tracking-[0.14em] text-muted">Streak</div>
        </div>
        <div className="rounded-3xl border border-line bg-bg-2 px-4 py-3 text-right">
          <div className="text-lg font-display font-black">#{user.leagueRank}</div>
          <div className="text-[0.68rem] uppercase tracking-[0.14em] text-muted">Closer Lg</div>
        </div>
      </div>
    </header>
  );
}
