'use client';

import { motion, Variants } from 'framer-motion';
import { GlassCard } from '@/components/ui/GlassCard';
import { resumeData } from '@/data/resume';

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300 } }
};

export function Skills() {
  return (
    <section id="skills" className="relative w-full py-24 flex flex-col items-center z-10 px-4 md:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Technical Arsenal</h2>
        <div className="h-1 w-24 bg-primary mx-auto rounded-full mb-6" />
        <p className="text-lg text-secondary-foreground max-w-2xl mx-auto">
          Technologies and tools I use to build robust, scalable, and high-performance applications.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
        {Object.entries(resumeData.skills).map(([category, skills], idx) => {
          // Format category name appropriately
          const title = category === 'backendDevOps' 
              ? 'Backend & DevOps' 
              : category === 'databasesCloud' 
                  ? 'Databases & Cloud'
                  : category.charAt(0).toUpperCase() + category.slice(1);

          return (
            <GlassCard key={category} className="p-8 h-full">
              <h3 className="text-2xl font-semibold mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm">
                  {idx + 1}
                </span>
                {title}
              </h3>
              
              <motion.div 
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-50px" }}
                className="flex flex-wrap gap-3"
              >
                {skills.map((skill) => (
                  <motion.div key={skill} variants={item}>
                    <span className="px-4 py-2 bg-background/50 border border-border backdrop-blur-sm rounded-lg text-sm font-medium text-foreground inline-block hover:border-primary transition-colors cursor-default">
                      {skill}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </GlassCard>
          );
        })}
      </div>
    </section>
  );
}
