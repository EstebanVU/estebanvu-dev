'use client';

import { motion } from 'framer-motion';
import { GlassCard } from '@/components/ui/GlassCard';
import { resumeData } from '@/data/resume';
import { Mail } from 'lucide-react';
import { FaLinkedin, FaGithub } from 'react-icons/fa';

export function Contact() {
  return (
    <section id="contact" className="relative w-full py-32 flex flex-col items-center z-10 px-4 md:px-8 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="w-full"
      >
        <GlassCard className="p-8 md:p-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Let's Connect</h2>
          <p className="text-lg text-secondary-foreground mb-10 max-w-2xl mx-auto">
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, my inbox is always open!
          </p>
          
          <a 
            href={`mailto:${resumeData.personalInfo.email}`}
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-bold text-lg hover:scale-105 active:scale-95 transition-transform"
          >
            <Mail className="w-5 h-5" /> Say Hello
          </a>

          <div className="flex justify-center items-center gap-6 mt-16 pt-8 border-t border-glass-border">
             <a href={resumeData.personalInfo.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-secondary-foreground hover:text-primary transition-colors p-2">
                <FaLinkedin className="w-6 h-6" />
             </a>
             <a href={resumeData.personalInfo.github} target="_blank" rel="noopener noreferrer" aria-label="Github" className="text-secondary-foreground hover:text-primary transition-colors p-2">
                <FaGithub className="w-6 h-6" />
             </a>
          </div>
        </GlassCard>
      </motion.div>
    </section>
  );
}
