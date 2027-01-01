import { useId } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import styles from './StarPattern.module.css';

export default function StarPattern({ className = '' }) {
  const rawId = useId();
  const patId = `p5-star-${rawId.replace(/:/g, '')}`;
  const reduce = useReducedMotion();

  return (
    <div className={`${styles.wrap} layer-pattern ${className}`} aria-hidden="true">
      <motion.svg
        className={styles.svg}
        viewBox="0 0 1000 1000"
        preserveAspectRatio="xMidYMid slice"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={reduce ? undefined : { duration: 60, repeat: Infinity, ease: 'linear' }}
      >
        <defs>
          <pattern
            id={patId}
            width="260"
            height="260"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(15)"
          >
            <polygon
              points="130,12 162,92 248,96 180,148 202,232 130,184 58,232 80,148 12,96 98,92"
              fill="#050505"
              stroke="#FFFFFF"
              strokeWidth="14"
            />
            <polygon
              points="130,44 152,102 214,105 165,142 182,202 130,168 78,202 95,142 46,105 108,102"
              fill="#FFFFFF"
              stroke="#050505"
              strokeWidth="14"
            />
            <polygon
              points="130,78 144,112 180,114 151,136 161,172 130,152 99,172 109,136 80,114 116,112"
              fill="#050505"
              stroke="#FFFFFF"
              strokeWidth="14"
            />
          </pattern>
        </defs>
        <rect x="-400" y="-400" width="1800" height="1800" fill={`url(#${patId})`} />
      </motion.svg>
    </div>
  );
}
