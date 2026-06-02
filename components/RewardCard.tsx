import type { RewardItem } from '../lib/types';

interface RewardCardProps {
  reward: RewardItem;
  balance: number;
}

export function RewardCard({ reward, balance }: RewardCardProps) {
  const afford = balance >= reward.cost;

  return (
    <div className={`rounded-3xl border border-line p-5 ${afford ? 'bg-bg-2' : 'bg-[#111921]'}`}>
      <div className="text-3xl">{reward.emoji}</div>
      <div className="mt-4 text-base font-semibold">{reward.name}</div>
      <div className="mt-1 text-sm text-muted">{reward.description}</div>
      <div className="mt-4 flex items-center justify-between text-sm font-semibold text-gold">
        <span>{reward.cost} pts</span>
        <button className="rounded-full border border-line px-3 py-2 text-xs uppercase tracking-[0.12em] transition hover:bg-white/10" disabled={!afford}>
          {afford ? 'Redeem' : 'Save'
}</button>
      </div>
    </div>
  );
}
