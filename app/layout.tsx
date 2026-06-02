import type { Metadata } from 'next';
import { Montserrat, Open_Sans } from 'next/font/google';
import './globals.css';

const montserrat = Montserrat({ subsets: ['latin'], weight: ['600', '700', '800', '900'], display: 'swap' });
const openSans = Open_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], display: 'swap' });

export const metadata: Metadata = {
  title: 'Asure Boost',
  description: 'A gamified referral board for Asure employees.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${montserrat.className} ${openSans.className}`}>
      <body>{children}</body>
    </html>
  );
}
