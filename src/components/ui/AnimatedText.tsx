'use client';

import React from 'react';
import { motion, Variants } from 'framer-motion';
import { cn } from '@/lib/utils';

interface AnimatedTextProps {
  text: string;
  className?: string;
  el?: any;
  once?: boolean;
}

const defaultAnimations: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
};

export function AnimatedText({
  text,
  className,
  el: Wrapper = 'p',
  once = true,
}: AnimatedTextProps) {
  return (
    <Wrapper className={cn(className)}>
      <motion.span
        initial="hidden"
        whileInView="visible"
        viewport={{ once, amount: 0.5 }}
        transition={{ staggerChildren: 0.05 }}
        aria-hidden
      >
        {text.split(' ').map((word, wordIndex) => (
          <span className="inline-block" key={`${word}-${wordIndex}`}>
            {word.split('').map((char, charIndex) => (
              <motion.span
                className="inline-block"
                variants={defaultAnimations}
                key={`${char}-${charIndex}`}
              >
                {char}
              </motion.span>
            ))}
            <span className="inline-block">&nbsp;</span>
          </span>
        ))}
      </motion.span>
      <span className="sr-only">{text}</span>
    </Wrapper>
  );
}
