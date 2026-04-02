/**
 * @file components/ui/RevealSection.tsx
 * @description Scroll-triggered reveal animation wrapper using Framer Motion.
 * Respects prefers-reduced-motion — renders children immediately without
 * animation when reduced motion is preferred.
 */

import { type ReactNode } from 'react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import Box from '@mui/material/Box';

interface RevealSectionProps {
  children: ReactNode;
  index?: number;
  once?: boolean;
}

const revealVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.06,
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

const instantVariants: Variants = {
  hidden: { opacity: 1, y: 0 },
  visible: { opacity: 1, y: 0 },
};

export default function RevealSection({
  children,
  index = 0,
  once = true,
}: RevealSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <Box
      component={motion.div}
      variants={prefersReducedMotion ? instantVariants : revealVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: '-60px' }}
      custom={index}
    >
      {children}
    </Box>
  );
}
