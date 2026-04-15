'use client';

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';

const HeroSmokeScene = dynamic(
  () => import('./HeroSmokeScene').then((module) => module.HeroSmokeScene),
  {
    ssr: false,
    loading: () => <div className="h-full w-full bg-midnight" />,
  },
);

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-6"
    >
      <div className="absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[52rem] w-[52rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,_rgb(var(--amber-rgb)_/_0.15),_transparent_62%)] blur-3xl animate-background-pulse" />
        <div className="absolute inset-0 animate-glow-pulse bg-[radial-gradient(circle_at_50%_75%,_rgb(var(--gold-rgb)_/_0.09),_transparent_30%)]" />
        <HeroSmokeScene />
      </div>

      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,7,6,0.15)_0%,rgba(8,7,6,0.08)_38%,rgba(8,7,6,0.9)_100%)]" />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-6 text-xs uppercase tracking-[0.55em] text-gold/80 sm:text-sm"
        >
          Heritage Buhoor House
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-cinzel text-[clamp(4.2rem,18vw,11rem)] font-semibold leading-none tracking-[0.18em] text-gold-gradient"
        >
          QASWA
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: 'easeOut' }}
          className="mt-6 max-w-2xl text-balance px-3 text-sm leading-7 text-silver-muted sm:text-base md:text-lg"
        >
          The Essence of Heritage. The Craft of Luxury.
        </motion.p>
      </div>

      <motion.a
        href="#story"
        animate={{ y: [0, 10, 0], opacity: [0.72, 1, 0.72] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-8 z-10 flex flex-col items-center gap-3 text-center"
      >
        <span className="text-[0.65rem] uppercase tracking-[0.45em] text-silver-muted sm:text-xs">
          Scroll to discover
        </span>
        <span className="flex h-12 w-7 items-start justify-center rounded-full border border-gold/40 p-1">
          <span className="h-2.5 w-2.5 rounded-full bg-gold shadow-[0_0_24px_rgba(203,168,90,0.6)]" />
        </span>
      </motion.a>
    </section>
  );
}

