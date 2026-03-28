import { motion } from 'framer-motion';
import { useScrollProgress } from '../hooks/useScrollProgress';

export default function ScrollProgress() {
  const progress = useScrollProgress();
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] z-[100] origin-left"
      style={{
        background: 'linear-gradient(to right, #7c3aed, #06b6d4)',
        scaleX: progress / 100,
        transformOrigin: '0%',
      }}
    />
  );
}
