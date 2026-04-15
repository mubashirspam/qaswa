'use client';

import { motion, useMotionValue, useSpring } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';

type ScentCardProps = {
  icon: LucideIcon;
  name: string;
  description: string;
  notes: string[];
};

export function ScentCard({
  icon: Icon,
  name,
  description,
  notes,
}: ScentCardProps) {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const smoothRotateX = useSpring(rotateX, { stiffness: 150, damping: 20, mass: 0.5 });
  const smoothRotateY = useSpring(rotateY, { stiffness: 150, damping: 20, mass: 0.5 });

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
    const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;

    rotateY.set(horizontal * 14);
    rotateX.set(vertical * -14);
  };

  const resetTilt = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      style={{
        rotateX: smoothRotateX,
        rotateY: smoothRotateY,
        transformStyle: 'preserve-3d',
      }}
      className="group relative min-w-[84vw] snap-center sm:min-w-[24rem] md:min-w-0"
    >
      <motion.div
        whileHover={{
          y: -8,
          boxShadow: '0 28px 90px rgba(203, 168, 90, 0.18)',
        }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="surface-glass relative flex h-full min-h-[27rem] flex-col justify-between overflow-hidden rounded-[1.75rem] border border-gold/15 p-8"
      >
        <div className="absolute inset-0 bg-[linear-gradient(145deg,rgba(243,210,133,0.08),transparent_38%,rgba(197,133,66,0.1)_100%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <div className="absolute -left-10 top-12 h-28 w-28 rounded-full bg-gold/10 blur-3xl" />

        <div className="relative z-10">
          <div className="mb-8 flex items-center justify-between">
            <div className="rounded-full border border-gold/20 bg-charcoal-light/65 p-4 text-gold transition-colors duration-300 group-hover:border-gold/60 group-hover:text-gold-light">
              <Icon className="h-7 w-7" strokeWidth={1.5} />
            </div>
            <span className="text-[0.64rem] uppercase tracking-[0.35em] text-silver-muted">
              Signature Blend
            </span>
          </div>

          <h3 className="font-cinzel text-3xl text-silver">{name}</h3>
          <p className="mt-5 text-sm leading-7 text-silver-muted sm:text-base">{description}</p>
        </div>

        <div className="relative z-10 mt-10 space-y-4">
          <p className="text-[0.64rem] uppercase tracking-[0.4em] text-gold/90">Key Notes</p>
          <div className="flex flex-wrap gap-2.5">
            {notes.map((note) => (
              <span
                key={note}
                className="rounded-full border border-gold/20 bg-charcoal-light/75 px-3 py-1.5 text-xs uppercase tracking-[0.22em] text-silver-muted transition-colors duration-300 group-hover:border-gold/40 group-hover:text-silver"
              >
                {note}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}

