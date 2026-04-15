'use client';

import { motion } from 'framer-motion';
import { Flame, Flower2, Wind } from 'lucide-react';
import { ScentCard } from './ScentCard';

const scents = [
  {
    icon: Flame,
    name: 'Royal Oud',
    description:
      'A stately composition of rare oud, shadowed woods, and smoldering depth for evenings that demand quiet power.',
    notes: ['Oud', 'Sandalwood', 'Incense'],
  },
  {
    icon: Flower2,
    name: 'Amber Whisper',
    description:
      'Golden amber softened by tender florals and creamy sweetness, leaving a veil that feels both intimate and luminous.',
    notes: ['Amber', 'Rose', 'Vanilla'],
  },
  {
    icon: Wind,
    name: 'Midnight Musk',
    description:
      'Velvet musk layered with cool spice and cedar, composed for a trail that lingers like smoke after dusk.',
    notes: ['Musk', 'Cardamom', 'Cedar'],
  },
];

export function CollectionSection() {
  return (
    <section
      id="collection"
      className="relative overflow-hidden px-6 py-24 sm:py-32 lg:px-8"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,_rgb(var(--amber-rgb)_/_0.08),_transparent_25%),radial-gradient(circle_at_80%_45%,_rgb(var(--gold-rgb)_/_0.07),_transparent_30%)]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <p className="text-xs uppercase tracking-[0.45em] text-gold/80 sm:text-sm">
            Collection
          </p>
          <h2 className="mt-5 font-cinzel text-[clamp(2.4rem,4.5vw,4rem)] leading-tight text-silver">
            Three signature fragrances, each composed as a scene of atmosphere.
          </h2>
          <p className="mt-6 text-base leading-8 text-silver-muted sm:text-lg">
            Discover the moods of Qaswa through a collection shaped by oud smoke, luminous amber,
            and the dark softness of musk.
          </p>
        </motion.div>

        <div className="hide-scrollbar -mx-6 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-4 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0">
          {scents.map((scent) => (
            <ScentCard key={scent.name} {...scent} />
          ))}
        </div>
      </div>
    </section>
  );
}

