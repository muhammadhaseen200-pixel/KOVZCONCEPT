import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<'default' | 'interactive' | 'view'>('default');

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 360, mass: 0.45 };
  const x = useSpring(cursorX, springConfig);
  const y = useSpring(cursorY, springConfig);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);

    const handleMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest('[data-cursor="view"]')) {
        setVariant('view');
      } else if (target.closest('a, button, input, select, textarea, [role="button"]')) {
        setVariant('interactive');
      } else {
        setVariant('default');
      }
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [cursorX, cursorY, visible]);

  if (!enabled || !visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[90] -translate-x-1/2 -translate-y-1/2 hidden lg:flex items-center justify-center mix-blend-difference"
      style={{ x, y }}
    >
      <motion.div
        animate={{
          width: variant === 'view' ? 68 : variant === 'interactive' ? 38 : 14,
          height: variant === 'view' ? 68 : variant === 'interactive' ? 38 : 14,
          backgroundColor:
            variant === 'view'
              ? 'rgba(244, 239, 231, 0.92)'
              : variant === 'interactive'
                ? 'rgba(244, 239, 231, 0.18)'
                : 'rgba(244, 239, 231, 0.85)',
          borderColor:
            variant === 'interactive'
              ? 'rgba(244, 239, 231, 0.9)'
              : 'rgba(244, 239, 231, 0.3)',
        }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-full border flex items-center justify-center"
      >
        {variant === 'view' && (
          <span className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#211813] font-semibold">
            View
          </span>
        )}
      </motion.div>
    </motion.div>
  );
};
