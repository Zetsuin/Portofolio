import { motion, useReducedMotion } from 'motion/react';
import styles from './RansomText.module.css';

const ROTATIONS = [-6, 4, -2, 7, -5, 3];
const SCALES = [1.15, 0.9, 1, 0.85, 1.05];

export default function RansomText({
  text,
  as: Tag = 'h1',
  className = '',
  size,
  animateIdle = true,
  animateEntrance = true,
}) {
  const reduce = useReducedMotion();
  const chars = [...text];

  return (
    <Tag
      aria-label={text}
      className={`${styles.wrap} ${className}`}
      style={size ? { fontSize: size } : undefined}
    >
      {chars.map((ch, i) => {
        if (ch === ' ') {
          return <span key={i} className={styles.space} aria-hidden="true" />;
        }

        const pos = i + 1;
        const variant = pos % 5 === 0 ? 'red' : pos % 3 === 0 ? 'white' : 'stroke';
        const rot = ROTATIONS[i % ROTATIONS.length];
        const scale = SCALES[i % SCALES.length];

        return (
          <motion.span
            key={i}
            aria-hidden="true"
            className={styles.outer}
            style={{
              marginLeft: i > 0 ? '-0.05em' : 0,
              rotate: rot,
              scale,
            }}
            initial={animateEntrance && !reduce ? { scale: 2, opacity: 0 } : false}
            animate={{ scale, opacity: 1 }}
            transition={{
              duration: 0.22,
              delay: animateEntrance ? i * 0.03 : 0,
              ease: [0.2, 1.6, 0.4, 1],
            }}
          >
            <motion.span
              className={`${styles.glyph} ${styles[variant]}`}
              animate={
                animateIdle && !reduce
                  ? { rotate: [i % 2 === 0 ? -3 : 3, i % 2 === 0 ? 3 : -3] }
                  : undefined
              }
              transition={
                animateIdle && !reduce
                  ? {
                      duration: 0.25,
                      delay: i * 0.04,
                      repeat: Infinity,
                      repeatType: 'mirror',
                      ease: () => 0,
                    }
                  : undefined
              }
            >
              {ch}
            </motion.span>
          </motion.span>
        );
      })}
    </Tag>
  );
}
