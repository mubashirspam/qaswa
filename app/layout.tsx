import './globals.css';
import type { Metadata } from 'next';
import { Cinzel, Inter } from 'next/font/google';

const cinzel = Cinzel({
  subsets: ['latin'],
  variable: '--font-cinzel',
  weight: ['400', '500', '600', '700'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Qaswa | Luxury Buhoor & Fragrance',
  description:
    'The Essence of Heritage. The Craft of Luxury. Discover a cinematic Qaswa experience of premium Buhoor, oud, and aromatic woods.',
  openGraph: {
    title: 'Qaswa | Luxury Buhoor & Fragrance',
    description: 'The Essence of Heritage. The Craft of Luxury.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Qaswa | Luxury Buhoor & Fragrance',
    description: 'The Essence of Heritage. The Craft of Luxury.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${cinzel.variable} ${inter.variable} bg-midnight font-sans text-silver antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

