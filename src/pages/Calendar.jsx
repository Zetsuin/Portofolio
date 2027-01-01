import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { journey } from '../data';
import { useSfx } from '../hooks/useSfx';
import { useMenuKeys } from '../hooks/useMenuKeys';
import RansomText from '../components/RansomText';
import ButtonHint from '../components/ButtonHint';
import { PageFrame } from '../components/Transition';
import styles from './Calendar.module.css';

const BEACONS = [
  { left: '32%', top: '36%', delay: 0.1 },
  { left: '52%', top: '31%', delay: 0.45 },
  { left: '77%', top: '35%', delay: 0.8 },
  { left: '34%', top: '64%', delay: 0.25 },
  { left: '63%', top: '60%', delay: 0.65 },
];

export default function Calendar({ onNavigate }) {
  const [active, setActive] = useState(0);
  const touchX = useRef(null);
  const reduce = useReducedMotion();
  const { play } = useSfx();

  const moveMarker = (next) => {
    if (next !== active) {
      play('move');
      setActive(next);
    }
  };

  const goBack = () => {
    play('swipe');
    onNavigate('/menu');
  };

  useMenuKeys({
    count: journey.length,
    activeIndex: active,
    onChange: moveMarker,
    onBack: goBack,
    axis: 'horizontal',
  });

  const current = journey[active] || journey[0];
  const progressPct = journey.length > 1 ? ((active + 1) / journey.length) * 100 : 100;

  return (
    <PageFrame>
      <main
        className={`screen ${styles.screen}`}
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchX.current == null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (Math.abs(dx) > 40) {
            const step = dx < 0 ? 1 : -1;
            moveMarker((active + step + journey.length) % journey.length);
          }
        }}
      >
        {/* Kota isometrik monokrom abu gelap dengan langit ungu tua berbintang */}
        <img
          src="/assets/bg/city.svg"
          alt=""
          aria-hidden="true"
          className={`${styles.cityBg} layer-bg`}
        />

        {/* Titik lampu kota berkedip */}
        <div className={`${styles.beacons} layer-pattern`} aria-hidden="true">
          {BEACONS.map((b, i) => (
            <motion.span
              key={i}
              className={styles.beacon}
              style={{ left: b.left, top: b.top }}
              animate={reduce ? undefined : { opacity: [0.3, 1, 0.3] }}
              transition={
                reduce
                  ? undefined
                  : { duration: 1.5, delay: b.delay, repeat: Infinity, ease: 'easeInOut' }
              }
            />
          ))}
        </div>

        <header className={`${styles.header} layer-title`}>
          <RansomText text="CALENDAR" size="clamp(48px, 5vw, 96px)" />
        </header>

        {/* Penanda melengkung seperti busur */}
        <section className={`${styles.arcWrap} layer-panel`} aria-label="Linimasa pengalaman">
          {journey.map((item, i) => {
            const diff = i - active;
            const isCenter = diff === 0;
            const scale = isCenter ? 1.6 : Math.max(0.8, 1 - Math.abs(diff) * 0.12);
            const arcY = Math.abs(diff) * 34;

            return (
              <motion.button
                key={item.year + item.title + i}
                type="button"
                className={`${styles.marker} ${isCenter ? styles.markerActive : ''}`}
                onClick={() => moveMarker(i)}
                animate={
                  reduce
                    ? undefined
                    : {
                        scale,
                        y: arcY,
                        x: diff * 42,
                      }
                }
                transition={{ type: 'spring', stiffness: 420, damping: 28 }}
              >
                <span className={styles.yearBadge}>{item.year}</span>
                <span className={styles.paperLabel}>{item.place}</span>
              </motion.button>
            );
          })}
        </section>

        {/* Kotak detail hitam kanan bawah 760x220 dengan batang progres merah */}
        {current && (
          <aside className={`${styles.detailBox} layer-panel`} aria-live="polite">
            <div className={styles.detailHead}>
              <span className={styles.detailYear}>{current.year}</span>
              <span className={styles.detailPlace}>{current.place}</span>
            </div>
            <h2 className={styles.detailTitle}>{current.title}</h2>
            <p className={styles.detailDesc}>{current.desc}</p>
            <div className={styles.progressTrack} aria-hidden="true">
              <div className={styles.progressFill} style={{ width: `${progressPct}%` }} />
            </div>
          </aside>
        )}

        <ButtonHint showConfirm={false} onBack={goBack} />
      </main>
    </PageFrame>
  );
}
