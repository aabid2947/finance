/**
 * @file components/ui/TiltCard.tsx
 * @description 3D tilt card wrapper using Framer Motion.
 * Respects prefers-reduced-motion — disables tilt and hover scale when set.
 * Also disables on touch devices (no mouse to track).
 */

import { type ReactNode } from 'react';
import {
  motion,
  useMotionValue,
  useTransform,
  useSpring,
  useReducedMotion,
} from 'framer-motion';
import Box from '@mui/material/Box';
import useMediaQuery from '@mui/material/useMediaQuery';

interface TiltCardProps {
  children: ReactNode;
  tiltDeg?: number;
  hoverScale?: number;
}

const springConfig = { stiffness: 300, damping: 30 };

export default function TiltCard({
  children,
  tiltDeg = 8,
  hoverScale = 1.03,
}: TiltCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const isTouchDevice = useMediaQuery('(hover: none)');
  const disabled = prefersReducedMotion || isTouchDevice;

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(
    useTransform(y, [-0.5, 0.5], [tiltDeg, -tiltDeg]),
    springConfig,
  );
  const rotateY = useSpring(
    useTransform(x, [-0.5, 0.5], [-tiltDeg, tiltDeg]),
    springConfig,
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  if (disabled) {
    return <Box>{children}</Box>;
  }

  return (
    <Box
      component={motion.div}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 800,
      }}
      whileHover={{
        scale: hoverScale,
        boxShadow: '0 12px 32px var(--primary-glow)',
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      sx={{ willChange: 'transform' }}
    >
      {children}
    </Box>
  );
}
