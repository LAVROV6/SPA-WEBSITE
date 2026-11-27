import type { Metadata } from 'next';
import { Cormorant_Garamond, Instrument_Sans, DM_Mono } from 'next/font/google';
import './globals.css';

const display = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
});

const body = Instrument_Sans({
  subsets: ['latin'],
  variable: '--font-body',
});

const mono = DM_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['400', '500'],
});

export const metadata: Metadata = {
  title: 'Aria Spa & Wellness',
  description:
    'Book your visit at Aria Spa: massage, skincare, and body treatments in a quiet room.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body className="font-body">{children}</body>
    </html>
  );
}
