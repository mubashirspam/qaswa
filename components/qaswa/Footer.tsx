'use client';

import { motion } from 'framer-motion';
import { Camera, X } from 'lucide-react';
import { useState } from 'react';

export function Footer() {
  const [email, setEmail] = useState('');

  return (
    <footer className="relative overflow-hidden px-6 py-20 sm:py-24 lg:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgb(var(--gold-rgb)_/_0.07),_transparent_34%)]" />

      <div className="relative mx-auto max-w-5xl rounded-[2rem] border border-gold/12 surface-glass px-6 py-12 shadow-gold-glow sm:px-10 sm:py-14">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <p className="text-xs uppercase tracking-[0.45em] text-gold/80 sm:text-sm">Contact</p>
          <h2 className="mt-5 font-cinzel text-[clamp(2.2rem,4vw,3.6rem)] text-silver">
            Connect with Qaswa
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-silver-muted sm:text-base">
            Request early access to private releases, seasonal rituals, and the stories behind
            each fragrant composition.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          onSubmit={(event) => event.preventDefault()}
          className="mx-auto mt-10 flex w-full max-w-2xl items-center gap-3"
        >
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter your email"
            className="min-w-0 flex-1 rounded-full border border-white/10 bg-charcoal/75 px-5 py-3.5 text-sm text-silver outline-none transition-colors duration-300 placeholder:text-silver-muted/70 focus:border-gold/50"
            aria-label="Email address"
          />
          <button
            type="submit"
            className="shrink-0 rounded-full border border-gold/55 px-5 py-3.5 text-[0.68rem] uppercase tracking-[0.32em] text-gold transition-colors duration-300 hover:bg-gold hover:text-midnight sm:px-6"
          >
            Request Access
          </button>
        </motion.form>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-10 flex items-center justify-center gap-4"
        >
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/20 text-silver-muted transition-colors duration-300 hover:border-gold/60 hover:text-gold"
            aria-label="Instagram"
          >
            <Camera className="h-5 w-5" strokeWidth={1.8} />
          </a>
          <a
            href="https://x.com"
            target="_blank"
            rel="noreferrer"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/20 text-silver-muted transition-colors duration-300 hover:border-gold/60 hover:text-gold"
            aria-label="X"
          >
            <X className="h-5 w-5" strokeWidth={1.8} />
          </a>
        </motion.div>

        <div className="luxury-divider mt-12" />

        <p className="mt-6 text-center text-xs uppercase tracking-[0.35em] text-silver-muted">
          QASWA · © 2026 · Crafted in the language of smoke, wood, and light.
        </p>
      </div>
    </footer>
  );
}
