'use client';

import dynamic from 'next/dynamic';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const StoryEmberScene = dynamic(
  () => import('./StoryEmberScene').then((module) => module.StoryEmberScene),
  {
    ssr: false,
    loading: () => <div className="h-full w-full bg-charcoal" />,
  },
);

const paragraphVariants = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
  },
};

export function StorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: '-15% 0px' });

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative overflow-hidden px-6 py-24 sm:py-32 lg:px-8"
    >
      <div className="luxury-divider absolute left-1/2 top-0 w-[min(18rem,68vw)] -translate-x-1/2" />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_right_center,_rgb(var(--gold-rgb)_/_0.08),_transparent_34%)]" />

      <motion.div
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: 0.16,
            },
          },
        }}
        className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20"
      >
        <div className="space-y-7">
          <motion.p
            variants={paragraphVariants}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-xs uppercase tracking-[0.45em] text-gold/80 sm:text-sm"
          >
            Our Story
          </motion.p>

          <motion.h2
            variants={paragraphVariants}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="max-w-2xl font-cinzel text-[clamp(2.5rem,5vw,4.6rem)] leading-[1.05] text-silver"
          >
            Buhoor shaped by sacred woods, patient hands, and a lineage of scent.
          </motion.h2>

          <motion.p
            variants={paragraphVariants}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="max-w-2xl text-pretty text-base leading-8 text-silver-muted sm:text-lg"
          >
            Qaswa draws from the quiet ceremony of traditional Buhoor, where oud is selected
            not only for rarity but for resonance. We source aromatic woods with an artisan&apos;s
            discipline, honoring the way each note reveals itself through warmth, smoke, and time.
          </motion.p>

          <motion.p
            variants={paragraphVariants}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="max-w-2xl text-pretty text-base leading-8 text-silver-muted sm:text-lg"
          >
            From the honeyed depth of ambered resins to the dry elegance of polished timber,
            every blend is composed as an heirloom object, crafted to leave behind atmosphere,
            memory, and the unmistakable signature of heritage luxury.
          </motion.p>
        </div>

        <motion.div
          variants={paragraphVariants}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative min-h-[24rem] overflow-hidden rounded-[2rem] border border-gold/15 surface-glass shadow-gold-glow"
        >
          <div className="absolute inset-x-0 top-0 h-24 bg-[linear-gradient(180deg,rgba(243,210,133,0.08)_0%,transparent_100%)]" />
          <StoryEmberScene />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,7,6,0.08)_0%,rgba(8,7,6,0.42)_100%)]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
