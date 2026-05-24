import type {Metadata} from 'next';
import { Cormorant_Garamond, DM_Sans } from 'next/font/google';
import './globals.css'; // Global styles

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-serif',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'Abu Sayed Noyon | Personal Portfolio',
  description: 'Premium Portfolio of Abu Sayed Noyon from Sylhet, Bangladesh - International Business & Management aspirant.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${dmSans.variable} ${cormorant.variable}`}>
      <body suppressHydrationWarning className="bg-[#0c0c0c] text-neutral-200 antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
