interface ToastProps {
  message: string;
}

export function Toast({ message }: ToastProps) {
  return (
    <div className="fixed bottom-6 left-1/2 z-50 w-[min(92vw,420px)] -translate-x-1/2 rounded-3xl bg-gradient-to-br from-gold to-gold-deep px-6 py-4 text-center font-semibold text-slate-950 shadow-2xl shadow-black/25">
      {message}
    </div>
  );
}
