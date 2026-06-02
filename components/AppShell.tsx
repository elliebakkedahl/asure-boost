import type { PropsWithChildren } from 'react';

export function AppShell({ children }: PropsWithChildren) {
  return <div className="min-h-screen bg-transparent pb-10">{children}</div>;
}
