'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const links = [
  { href: '#story', label: 'Our Story' },
  { href: '#collection', label: 'Collection' },
  { href: '#promise', label: 'Promise' },
];

export function Navigation() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={false}
      animate={{
        opacity: visible ? 1 : 0,
        y: visible ? 0 : -18,
      }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="fixed inset-x-0 top-0 z-50 px-4 py-4 sm:px-6 lg:px-8"
      style={{ pointerEvents: visible ? 'auto' : 'none' }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-midnight/55 px-4 py-3 shadow-gold-glow backdrop-blur-xl sm:px-6">
        <a
          href="#top"
          className="font-cinzel text-sm tracking-[0.4em] text-gold transition-colors duration-300 hover:text-gold-light sm:text-base"
        >
          QASWA
        </a>

        <div className="flex items-center gap-3 sm:gap-6">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[0.62rem] uppercase tracking-[0.3em] text-silver-muted transition-colors duration-300 hover:text-gold sm:text-xs"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </motion.nav>
  );
}

