'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { CollectionSection } from '@/components/qaswa/CollectionSection';
import { Footer } from '@/components/qaswa/Footer';
import { HeroSection } from '@/components/qaswa/HeroSection';
import { Navigation } from '@/components/qaswa/Navigation';
import { PromiseSection } from '@/components/qaswa/PromiseSection';
import { StorySection } from '@/components/qaswa/StorySection';

export default function Home() {
  return (
    <AnimatePresence mode="wait">
      <motion.main
        key="qaswa-home"
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-x-clip"
      >
        <Navigation />
        <HeroSection />
        <StorySection />
        <CollectionSection />
        <PromiseSection />
        <Footer />
      </motion.main>
    </AnimatePresence>
  );
}

