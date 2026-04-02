/**
 * @file components/ui/GrainOverlay.tsx
 * @description Subtle noise texture overlay for atmosphere.
 * Respects prefers-reduced-motion — disables grain animation.
 * Hidden on touch/mobile devices to save GPU.
 */

import Box from '@mui/material/Box';
import useMediaQuery from '@mui/material/useMediaQuery';

const NOISE_SVG = `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`;

export default function GrainOverlay() {
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const isMobile = useMediaQuery('(hover: none)');

  // Skip entirely on mobile / reduced-motion
  if (isMobile || prefersReducedMotion) return null;

  return (
    <Box
      aria-hidden="true"
      sx={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        pointerEvents: 'none',
        opacity: 0.018,
        backgroundImage: NOISE_SVG,
        backgroundRepeat: 'repeat',
        backgroundSize: '128px 128px',
        animation: 'grain-shift 0.15s steps(1) infinite',
      }}
    />
  );
}
