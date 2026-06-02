'use client';

const pieces = [
  { left: '8%', top: '5%', bg: 'bg-gold', size: 'w-2 h-2', delay: '0s' },
  { left: '18%', top: '18%', bg: 'bg-blue', size: 'w-3 h-3', delay: '0.1s' },
  { left: '30%', top: '8%', bg: 'bg-green', size: 'w-2 h-2', delay: '0.05s' },
  { left: '45%', top: '12%', bg: 'bg-gold', size: 'w-2 h-2', delay: '0.12s' },
  { left: '60%', top: '6%', bg: 'bg-cyan', size: 'w-3 h-3', delay: '0.08s' },
  { left: '72%', top: '16%', bg: 'bg-blue', size: 'w-2 h-2', delay: '0.15s' },
  { left: '84%', top: '5%', bg: 'bg-gold', size: 'w-2 h-2', delay: '0.06s' },
  { left: '20%', top: '40%', bg: 'bg-gold', size: 'w-2 h-2', delay: '0.04s' },
  { left: '35%', top: '30%', bg: 'bg-blue', size: 'w-2 h-2', delay: '0.18s' },
  { left: '52%', top: '28%', bg: 'bg-green', size: 'w-2 h-2', delay: '0.1s' },
  { left: '68%', top: '38%', bg: 'bg-gold', size: 'w-2 h-2', delay: '0.14s' },
  { left: '90%', top: '32%', bg: 'bg-cyan', size: 'w-2 h-2', delay: '0.2s' },
];

export function Celebration() {
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {pieces.map((piece, index) => (
        <span
          key={index}
          className={`absolute rounded-full ${piece.size} ${piece.bg} opacity-90 animate-confetti`}
          style={{
            left: piece.left,
            top: piece.top,
            animationDelay: piece.delay,
          }}
        />
      ))}
      <div className="absolute left-1/2 top-1/4 h-40 w-40 -translate-x-1/2 rounded-full bg-gold/10 blur-2xl" />
    </div>
  );
}
