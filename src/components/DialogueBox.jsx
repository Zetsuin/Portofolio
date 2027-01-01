import { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import styles from './DialogueBox.module.css';

function seeded(s) {
  let h = 2166136261;
  for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) + 0x6d2b79f5) >>> 0) / 4294967296;
}

function pickSpeakerTiles(speaker) {
  const letters = [...speaker];
  const nonSpace = letters
    .map((ch, i) => (ch.trim() ? i : -1))
    .filter((i) => i >= 0);
  if (nonSpace.length === 0) return new Set();

  const count = nonSpace.length >= 16 ? 3 : nonSpace.length >= 8 ? 2 : 1;
  const rnd = seeded(speaker);
  const picked = new Set();
  const pool = [...nonSpace];
  while (picked.size < count && pool.length > 0) {
    const idx = Math.floor(rnd() * pool.length);
    picked.add(pool.splice(idx, 1)[0]);
  }
  return picked;
}

export default function DialogueBox({
  speaker = 'FLEWZZR',
  text = '',
  instant = false,
  onComplete,
  className = '',
  style,
}) {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(instant || reduce ? text.length : 0);
  const tiles = useMemo(() => pickSpeakerTiles(speaker), [speaker]);

  useEffect(() => {
    if (instant || reduce) {
      setShown(text.length);
      onComplete?.();
      return undefined;
    }
    setShown(0);
    if (!text) return undefined;

    let count = 0;
    const id = window.setInterval(() => {
      count += 1;
      setShown(count);
      if (count >= text.length) {
        window.clearInterval(id);
        onComplete?.();
      }
    }, 25);

    return () => window.clearInterval(id);
  }, [text, instant, reduce, onComplete]);

  const visibleText = text.slice(0, shown);
  const done = shown >= text.length;

  return (
    <div className={`${styles.box} ${className}`} style={style}>
      {/* Tab nama di kiri atas */}
      <div className={styles.speakerWrap} aria-label={speaker}>
        <div className={styles.speakerTab}>
          {[...speaker].map((ch, i) =>
            ch === ' ' ? (
              <span key={i} className={styles.speakerSpace} aria-hidden="true" />
            ) : (
              <span
                key={i}
                aria-hidden="true"
                className={tiles.has(i) ? styles.tileDark : styles.tilePlain}
              >
                {ch}
              </span>
            )
          )}
        </div>
      </div>

      {/* Badan dialog berlapis hitam -> putih 8px -> hitam 6px -> badan hitam */}
      <div className={styles.outerBlack}>
        <div className={styles.outerWhite}>
          <div className={styles.inner}>
            {/* Pembaca layar menerima teks lengkap sekaligus */}
            <span className="sr-only">{text}</span>
            <p className={styles.text} aria-hidden="true">
              {visibleText}
            </p>
            {done && (
              <motion.span
                aria-hidden="true"
                className={styles.arrow}
                animate={reduce ? undefined : { y: [0, 8, 0] }}
                transition={reduce ? undefined : { duration: 0.7, repeat: Infinity, ease: 'easeInOut' }}
              >
                ▼
              </motion.span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
