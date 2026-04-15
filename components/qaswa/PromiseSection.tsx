'use client';

import { motion } from 'framer-motion';
import { Crown, Hammer, Leaf } from 'lucide-react';

const pillars = [
  {
    icon: Leaf,
    number: '01',
    title: 'Pure Ingredients',
    description: 'Distilled from rare resins, woods, and florals chosen for clarity and character.',
  },
  {
    icon: Hammer,
    number: '02',
    title: 'Master Craftsmanship',
    description: 'Blended with disciplined technique so every burn unfolds with nuance and depth.',
  },
  {
    icon: Crown,
    number: '03',
    title: 'Timeless Elegance',
    description: 'Created to endure beyond trend, leaving an impression that feels ceremonial and refined.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
  },
};

export function PromiseSection() {
  return (
    <section id="promise" className="relative overflow-hidden px-6 py-24 sm:py-32 lg:px-8">
      <div className="luxury-divider absolute left-1/2 top-0 w-[min(22rem,76vw)] -translate-x-1/2" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <p className="text-xs uppercase tracking-[0.45em] text-gold/80 sm:text-sm">
            The Qaswa Promise
          </p>
          <h2 className="mt-5 font-cinzel text-[clamp(2.4rem,4.5vw,4rem)] leading-tight text-silver">
            Ritual-grade fragrance, guided by restraint, craft, and lasting beauty.
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="relative grid gap-0 md:grid-cols-3"
        >
          <div className="absolute left-8 right-8 top-1/3 hidden h-px bg-[linear-gradient(90deg,transparent,rgba(203,168,90,0.55),transparent)] max-md:block" />
          <div className="absolute left-8 right-8 top-2/3 hidden h-px bg-[linear-gradient(90deg,transparent,rgba(203,168,90,0.55),transparent)] max-md:block" />
          <div className="absolute inset-y-6 left-1/3 hidden w-px -translate-x-1/2 bg-[linear-gradient(180deg,transparent,rgba(203,168,90,0.55),transparent)] md:block" />
          <div className="absolute inset-y-6 left-2/3 hidden w-px -translate-x-1/2 bg-[linear-gradient(180deg,transparent,rgba(203,168,90,0.55),transparent)] md:block" />

          {pillars.map((pillar) => {
            const Icon = pillar.icon;

            return (
              <motion.article
                key={pillar.title}
                variants={itemVariants}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                className="flex min-h-[19rem] flex-col items-center justify-center px-8 py-12 text-center"
              >
                <Icon className="h-14 w-14 text-silver/80" strokeWidth={1.1} />
                <span className="mt-7 font-cinzel text-5xl leading-none text-gold/75">
                  {pillar.number}
                </span>
                <h3 className="mt-5 font-cinzel text-2xl text-silver">{pillar.title}</h3>
                <p className="mt-4 max-w-xs text-sm leading-7 text-silver-muted sm:text-base">
                  {pillar.description}
                </p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
