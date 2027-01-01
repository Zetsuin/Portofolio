import { motion, useReducedMotion } from 'motion/react';
import styles from './Transition.module.css';

export function WipeCurtain({ active }) {
  const reduce = useReducedMotion();
  if (!active || reduce) return null;

  return (
    <div className={styles.overlay} aria-hidden="true">
      {/* Panel hitam lalu merah menyapu diagonal dari kiri, jeda 60ms */}
      <motion.div
        className={styles.blackPanel}
        initial={{ x: '-115%', skewX: -14 }}
        animate={{ x: ['-115%', '0%', '115%'] }}
        transition={{ duration: 0.56, times: [0, 0.45, 1], ease: [0.7, 0, 0.3, 1] }}
      />
      <motion.div
        className={styles.redPanel}
        initial={{ x: '-115%', skewX: -14 }}
        animate={{ x: ['-115%', '0%', '115%'] }}
        transition={{ duration: 0.56, delay: 0.06, times: [0, 0.45, 1], ease: [0.7, 0, 0.3, 1] }}
      />
      {/* Siluet hitam melintas di puncak transisi */}
      <motion.svg
        viewBox="0 0 200 260"
        className={styles.runner}
        initial={{ x: '-30vw', opacity: 0 }}
        animate={{ x: ['-30vw', '50vw', '120vw'], opacity: [0, 1, 0] }}
        transition={{ duration: 0.5, delay: 0.14, ease: 'linear' }}
      >
        <polygon points="95,18 124,26 118,62 148,88 182,78 164,114 128,120 144,195 178,248 140,248 106,178 72,248 34,248 68,162 42,108 76,66" fill="#050505" />
      </motion.svg>
    </div>
  );
}

export function PageFrame({ children }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      style={{ width: '100%', height: '100%' }}
      initial={reduce ? { opacity: 0 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduce ? 0.15 : 0.2 }}
    >
      {children}
    </motion.div>
  );
}
