import type { LeagueRow } from '../lib/types';

interface LeaguePanelProps {
  standings: LeagueRow[];
}

export function LeaguePanel({ standings }: LeaguePanelProps) {
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">🏆 Closer League</h2>
          <p className="text-sm text-muted">Top 3 promote to <span className="text-gold">Rainmaker</span> · bottom 3 drop · resets Sunday</p>
        </div>
      </div>
      <div className="space-y-3">
        {standings.map((row) => (
          <div key={row.id} className={`rounded-3xl border border-line p-4 ${row.highlight === 'promo' ? 'bg-green/10' : row.highlight === 'relegation' ? 'bg-red/10' : row.highlight === 'current' ? 'bg-blue/10' : 'bg-bg-2'}`}>
            <div className="flex items-center gap-3">
              <div className="w-8 text-center text-sm font-bold text-muted">{row.rank}</div>
              <div className="flex-1">
                <div className="font-semibold">{row.name}</div>
                <div className="text-xs text-muted">{row.team}</div>
              </div>
              <div className="text-right">
                <div className="font-display font-bold text-gold">{row.points}</div>
                <div className="text-xs text-muted">{row.changeLabel}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
