'use client';

import { motion, useScroll, useSpring } from 'framer-motion';
import { useRef } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { resumeData } from '@/data/resume';
import { Briefcase } from 'lucide-react';

export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section id="experience" className="relative w-full py-24 flex flex-col items-center z-10 px-4 md:px-8 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="text-center mb-20"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Work Experience</h2>
        <div className="h-1 w-24 bg-primary mx-auto rounded-full" />
      </motion.div>

      <div ref={containerRef} className="relative w-full">
        {/* The center line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-border rounded-full -translate-x-1/2 overflow-hidden">
          <motion.div 
            className="w-full bg-primary origin-top"
            style={{ scaleY, height: "100%" }} 
          />
        </div>

        <div className="space-y-16">
          {resumeData.experience.map((exp, index) => {
            const isEven = index % 2 === 0;
            return (
              <div 
                key={exp.company + index} 
                className={`relative flex flex-col md:flex-row items-center w-full ${isEven ? 'md:justify-start' : 'md:justify-end'}`}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 w-10 h-10 rounded-full bg-background border-4 border-primary z-10 -translate-x-1/2 flex items-center justify-center">
                  <Briefcase className="w-4 h-4 text-primary" />
                </div>

                {/* Content */}
                <div className={`w-full md:w-5/12 pl-12 md:pl-0 ${isEven ? 'md:pr-12' : 'md:pl-12'}`}>
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
                  >
                    <GlassCard hoverEffect className="p-6 md:p-8">
                      <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                        <div>
                          <h3 className="text-2xl font-bold text-foreground">{exp.title}</h3>
                          <p className="text-lg font-medium text-primary">{exp.company}</p>
                        </div>
                        <div className="text-sm font-medium text-secondary-foreground bg-secondary px-3 py-1 rounded-full w-fit">
                          {exp.date}
                        </div>
                      </div>
                      
                      <ul className="list-disc list-outside ml-5 space-y-2 mb-6 text-secondary-foreground">
                        {exp.achievements.map((acc, i) => (
                          <li key={i}>{acc}</li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-2">
                        {exp.stack.map(tech => (
                          <span key={tech} className="text-xs font-semibold px-2 py-1 bg-primary/10 text-primary rounded-md">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </GlassCard>
                  </motion.div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
