'use client';

import { motion } from 'framer-motion';
import { GlassCard } from '@/components/ui/GlassCard';
import { resumeData } from '@/data/resume';

export function About() {
  return (
    <section id="about" className="relative w-full min-h-[80vh] py-24 flex flex-col items-center justify-center z-10 px-4 md:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4">About Me</h2>
        <div className="h-1 w-24 bg-primary mx-auto rounded-full" />
      </motion.div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <GlassCard hoverEffect className="p-8 md:p-10 leading-relaxed text-lg text-secondary-foreground space-y-6">
             <p>{resumeData.personalInfo.summary}</p>
             <p>
               Graduated with a <strong className="text-foreground">{resumeData.education.degree}</strong> from the <strong className="text-foreground">{resumeData.education.institution}</strong> ({resumeData.education.date}).
             </p>
          </GlassCard>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-transparent blur-3xl rounded-full mix-blend-multiply dark:mix-blend-screen pointer-events-none" />
          <div className="grid grid-cols-2 gap-4">
             <GlassCard hoverEffect className="flex flex-col items-center justify-center p-6 text-center h-40">
                <span className="text-5xl font-extrabold text-primary mb-2">3+</span>
                <span className="text-sm font-medium">Years Experience</span>
             </GlassCard>
             <GlassCard hoverEffect className="flex flex-col items-center justify-center p-6 text-center h-40">
                <span className="text-5xl font-extrabold text-primary mb-2">4</span>
                <span className="text-sm font-medium">Companies</span>
             </GlassCard>
             <GlassCard hoverEffect className="flex flex-col items-center justify-center p-6 text-center col-span-2 h-32">
                <span className="font-semibold mb-4">Languages</span>
                <div className="flex flex-wrap items-center justify-center gap-4">
                  {resumeData.languages.map((l, i) => (
                    <div key={l.language} className="flex flex-col items-center">
                      <span className="bg-primary/10 border border-primary/20 text-primary px-4 py-1.5 rounded-full text-sm font-bold shadow-sm">
                        {l.language}
                      </span>
                      <span className="text-xs text-secondary-foreground mt-1">{l.proficiency}</span>
                    </div>
                  ))}
                </div>
             </GlassCard>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
