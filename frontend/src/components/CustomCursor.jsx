import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [isTouchDevice] = useState(
    () => window.matchMedia('(hover: none)').matches || window.matchMedia('(pointer: coarse)').matches
  );

  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);
  const dotX = useSpring(mx, { damping: 28, stiffness: 800 });
  const dotY = useSpring(my, { damping: 28, stiffness: 800 });
  const ringX = useSpring(mx, { damping: 22, stiffness: 200 });
  const ringY = useSpring(my, { damping: 22, stiffness: 200 });

  useEffect(() => {
    if (isTouchDevice) return;

    const move = (e) => {
      mx.set(e.clientX);
      my.set(e.clientY);
      setVisible(true);
    };

    const addHover = () => {
      const els = document.querySelectorAll('a, button, [role="button"], input, textarea');
      els.forEach((el) => {
        el.addEventListener('mouseenter', () => setHovering(true));
        el.addEventListener('mouseleave', () => setHovering(false));
      });
    };

    window.addEventListener('mousemove', move);
    addHover();
    const obs = new MutationObserver(addHover);
    obs.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', move);
      obs.disconnect();
    };
  }, [isTouchDevice, mx, my]);

  if (isTouchDevice) return null;

  return (
    <>
      {/* Dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full bg-primary mix-blend-difference"
        style={{ x: dotX, y: dotY, translateX: '-50%', translateY: '-50%' }}
        animate={{ width: hovering ? 6 : 8, height: hovering ? 6 : 8, opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.1 }}
      />
      {/* Ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998] rounded-full border-2 border-primary"
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
        animate={{ width: hovering ? 44 : 32, height: hovering ? 44 : 32, opacity: visible ? 0.7 : 0 }}
        transition={{ duration: 0.18 }}
      />
    </>
  );
}
