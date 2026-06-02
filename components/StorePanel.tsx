import type { RewardItem } from '../lib/types';
import { RewardCard } from './RewardCard';

interface StorePanelProps {
  rewards: RewardItem[];
  balance: number;
}

export function StorePanel({ rewards, balance }: StorePanelProps) {
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">🪙 Boost Store</h2>
          <p className="text-sm text-muted">Cash out a quick win, or bank your points toward the big stuff — your call.</p>
        </div>
        <div className="rounded-full border border-line bg-bg-2 px-4 py-2 text-sm font-semibold text-gold">
          {balance} pts available
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {rewards.map((reward) => (
          <RewardCard key={reward.id} reward={reward} balance={balance} />
        ))}
      </div>
    </div>
  );
}
