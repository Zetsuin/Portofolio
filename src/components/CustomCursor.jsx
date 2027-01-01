import { useEffect, useState } from 'react';
import styles from './CustomCursor.module.css';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100, active: false });

  useEffect(() => {
    const fine = window.matchMedia?.('(pointer: fine)').matches;
    if (!fine) return undefined;

    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY, active: true });
    };
    const onLeave = () => setPos((p) => ({ ...p, active: false }));

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  if (!pos.active) return null;

  return (
    <div
      aria-hidden="true"
      className={styles.cursor}
      style={{ transform: `translate3d(${pos.x}px, ${pos.y}px, 0)` }}
    >
      <div className={styles.diamond} />
    </div>
  );
}
