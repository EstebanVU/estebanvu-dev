'use client';

import { motion } from 'framer-motion';
import { AnimatedText } from '@/components/ui/AnimatedText';
import { resumeData } from '@/data/resume';
import { ArrowDown } from 'lucide-react';

export function Hero() {
  return (
    <section id="hero" className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden">
      <div className="z-10 text-center px-4 max-w-4xl mt-20">
        <motion.div
           initial={{ opacity: 0, scale: 0.8 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 0.8, ease: "easeOut" }}
           className="mb-6 inline-block rounded-full bg-glass border border-glass-border px-4 py-1.5 text-sm font-medium backdrop-blur-md text-foreground"
        >
          Available for new opportunities in {resumeData.personalInfo.location}
        </motion.div>

        <AnimatedText
          text={resumeData.personalInfo.name}
          el="h1"
          className="text-6xl md:text-8xl font-extrabold tracking-tighter mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent-foreground drop-shadow-sm"
        />

        <AnimatedText
          text={resumeData.personalInfo.title}
          el="p"
          className="text-2xl md:text-3xl font-medium text-secondary-foreground mb-8"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          <a
            href="#about"
            className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-8 py-3 text-lg font-semibold transition-transform hover:scale-105 active:scale-95 shadow-lg shadow-primary/25"
          >
            Explore
            <ArrowDown className="w-5 h-5 animate-bounce" />
          </a>
        </motion.div>
      </div>
      
      {/* Decorative gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] -z-10 mix-blend-multiply dark:mix-blend-screen pointer-events-none" />
    </section>
  );
}
