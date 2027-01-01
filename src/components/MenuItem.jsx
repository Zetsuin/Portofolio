import { motion, useReducedMotion } from 'motion/react';
import { TriangleIcon } from './ShapeIcons';
import styles from './MenuItem.module.css';

export default function MenuItem({
  label,
  jp,
  active,
  index,
  rotation,
  offsetX,
  onSelect,
  onHover,
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={styles.slot}
      style={{ marginLeft: `${offsetX}px` }}
      initial={reduce ? { opacity: 0 } : { x: index % 2 ? 600 : -600, rotate: index % 2 ? 15 : -15, opacity: 0 }}
      animate={reduce ? { opacity: 1 } : { x: 0, rotate: rotation, opacity: 1 }}
      transition={
        reduce
          ? { duration: 0.15 }
          : { type: 'spring', stiffness: 520, damping: 28, delay: index * 0.045 }
      }
    >
      <motion.button
        type="button"
        className={`${styles.item} ${active ? styles.active : ''}`}
        onClick={onSelect}
        onMouseEnter={onHover}
        onFocus={onHover}
        animate={
          reduce
            ? undefined
            : active
              ? { x: 40, scale: 1.12 }
              : { x: 0, scale: 1 }
        }
        whileTap={reduce ? undefined : { scale: 0.96 }}
        transition={{ duration: 0.11, ease: 'easeOut' }}
        aria-current={active ? 'page' : undefined}
      >
        {active && (
          <motion.span
            aria-hidden="true"
            className={styles.activeShadow}
            animate={reduce ? undefined : { x: [-3, 3, -3] }}
            transition={reduce ? undefined : { duration: 0.4, repeat: Infinity, ease: () => 0 }}
          />
        )}

        <span className={styles.slab}>
          {active && (
            <motion.span
              className={styles.tri}
              animate={reduce ? undefined : { rotate: 360 }}
              transition={reduce ? undefined : { duration: 2, repeat: Infinity, ease: 'linear' }}
            >
              <TriangleIcon size={40} />
            </motion.span>
          )}
          <span className={styles.texts}>
            <span className={styles.label}>{label}</span>
            <span className={styles.jp} aria-hidden="true">
              {jp}
            </span>
          </span>
        </span>
      </motion.button>
    </motion.div>
  );
}
