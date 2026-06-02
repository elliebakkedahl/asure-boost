import type { BoardSquare } from '../lib/types';

interface BoardGridProps {
  squares: BoardSquare[];
  refreshing?: boolean;
  highlightedSquareId?: string;
}

export function BoardGrid({ squares, refreshing = false, highlightedSquareId }: BoardGridProps) {
  return (
    <div className={`grid grid-cols-12 gap-2 rounded-[22px] border border-line bg-bg-2 p-2 ${refreshing ? 'animate-pulse' : ''}`}>
      {squares.map((square) => {
        const baseClass = 'aspect-[1/1] rounded-lg border text-[0.62rem] font-semibold transition-all';
        const stateClass = square.status === 'owned'
          ? 'border-blue bg-gradient-to-br from-blue to-[#0a6f93] text-white shadow-lg shadow-blue/20'
          : 'border-line bg-bg text-muted';
        const highlightClass = square.id === highlightedSquareId ? 'ring-2 ring-gold/70 shadow-[0_0_0_4px_rgba(253,190,93,0.18)] animate-pulse' : '';

        return (
          <div key={square.id} className={`${baseClass} ${stateClass} ${highlightClass} flex items-center justify-center`}>
            {square.status === 'owned' ? (
              <div className="text-center leading-tight">
                <div>{square.ownerInitials}</div>
                <div className="text-[0.55rem] font-normal text-slate-200">{square.prizeLabel}</div>
              </div>
            ) : (
              <span>Open</span>
            )}
          </div>
        );
      })}
    </div>
  );
}
