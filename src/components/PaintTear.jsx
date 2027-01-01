import { motion, useReducedMotion } from 'motion/react';
import styles from './PaintTear.module.css';

export default function PaintTear({ className = '', style }) {
  const reduce = useReducedMotion();

  return (
    <motion.svg
      viewBox="0 0 800 220"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`${styles.tear} ${className}`}
      style={style}
      animate={reduce ? undefined : { scaleX: [1, 1.02, 1], skewY: [-0.6, 0.6, -0.6] }}
      transition={reduce ? undefined : { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* Outline hitam 3px */}
      <polygon
        points="0,148 56,118 118,132 195,94 280,112 378,72 468,90 564,46 655,66 742,18 800,32 800,144 720,132 630,168 532,150 436,184 338,166 244,202 146,182 62,214 0,198"
        fill="#050505"
      />
      {/* Tepi putih 10px */}
      <polygon
        points="4,151 58,122 120,136 196,98 282,116 379,76 469,94 565,50 656,70 742,22 796,35 796,140 719,128 629,164 531,146 435,180 337,162 243,198 145,178 61,210 4,194"
        fill="#FFFFFF"
      />
      {/* Isi merah bergerigi */}
      <polygon
        points="14,158 64,132 124,145 198,109 284,126 380,87 470,104 566,61 657,80 740,34 786,46 786,129 716,118 627,153 529,136 433,169 336,152 242,186 144,167 64,198 14,184"
        fill="#E60012"
      />
    </motion.svg>
  );
}
