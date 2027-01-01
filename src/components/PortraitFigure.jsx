import { motion, useReducedMotion } from 'motion/react';
import styles from './PortraitFigure.module.css';

export default function PortraitFigure({ className = '', alt = 'Potret pemilik' }) {
  const reduce = useReducedMotion();

  return (
    <div className={`${styles.wrap} ${className}`}>
      {/* Lapisan outline merah melompat patah-patah di belakang */}
      <motion.img
        src="/assets/portrait/portrait.png"
        alt=""
        aria-hidden="true"
        className={`${styles.img} ${styles.redEcho}`}
        animate={reduce ? undefined : { x: [-8, 6, -4, 0] }}
        transition={
          reduce
            ? undefined
            : { duration: 0.6, repeat: Infinity, ease: () => 0 }
        }
      />
      {/* Potret utama bernapas */}
      <motion.img
        src="/assets/portrait/portrait.png"
        alt={alt}
        className={`${styles.img} portrait-cutout`}
        style={{ transformOrigin: '50% 100%' }}
        animate={reduce ? undefined : { scale: [1, 1.012, 1], y: [0, -6, 0] }}
        transition={
          reduce
            ? undefined
            : { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }
        }
      />
    </div>
  );
}
