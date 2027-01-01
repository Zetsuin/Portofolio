import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { skills } from '../data';
import { useSfx } from '../hooks/useSfx';
import { useMenuKeys } from '../hooks/useMenuKeys';
import RansomText from '../components/RansomText';
import ButtonHint from '../components/ButtonHint';
import { PageFrame } from '../components/Transition';
import styles from './Skill.module.css';

export default function Skill({ onNavigate }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const { play } = useSfx();

  const moveFocus = (next) => {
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
    count: skills.length,
    activeIndex: active,
    onChange: moveFocus,
    onBack: goBack,
    axis: 'vertical',
  });

  const current = skills[active] || skills[0];

  return (
    <PageFrame>
      <main className={`screen ${styles.screen}`}>
        {/* Latar foto/siluet gelap kanan atas */}
        <div className={`${styles.topRightPhoto} layer-bg`} aria-hidden="true">
          <img src="/assets/portrait/banner.jpg" alt="" className={`graded-bg ${styles.photoImg}`} />
          <div className="graded-bg-overlay" style={{ position: 'absolute', inset: 0 }} />
        </div>

        {/* Tepi sobek putih di bawah setinggi 220px */}
        <svg
          viewBox="0 0 1920 220"
          preserveAspectRatio="none"
          className={`${styles.bottomTear} layer-wedge`}
          aria-hidden="true"
        >
          <polygon
            points="0,95 180,42 360,110 560,28 760,92 980,18 1190,88 1420,24 1660,78 1920,10 1920,220 0,220"
            fill="#FFFFFF"
          />
        </svg>

        <header className={`${styles.header} layer-title`}>
          <RansomText text="SKILL" size="clamp(52px, 5.5vw, 108px)" />
        </header>

        {/* Baris keahlian di tengah */}
        <section className={`${styles.rowsWrap} layer-panel`} aria-label="Daftar keahlian">
          {skills.map((item, i) => {
            const isActive = active === i;
            const rankText = item.rank >= 10 ? 'MAX' : `RANK ${item.rank}`;

            return (
              <motion.button
                key={item.name + i}
                type="button"
                className={`${styles.row} ${isActive ? styles.rowActive : ''}`}
                style={{ '--row-shift': `${i * 8}px` }}
                onMouseEnter={() => moveFocus(i)}
                onFocus={() => moveFocus(i)}
                onClick={() => moveFocus(i)}
                animate={reduce ? undefined : { x: isActive ? 14 : 0 }}
                transition={{ duration: 0.11, ease: 'easeOut' }}
              >
                <span className={styles.nameCell}>
                  {isActive && <span className={styles.redRibbon} aria-hidden="true" />}
                  <span className={styles.skillName}>{item.name}</span>
                </span>
                <span className={styles.rankBox}>{rankText}</span>
              </motion.button>
            );
          })}
        </section>

        {/* Keterangan keahlian aktif di tepi putih bawah */}
        {current && (
          <div className={`${styles.descBand} layer-panel`}>
            <span className={styles.descName}>{current.name}</span>
            <p className={styles.descText}>{current.desc}</p>
          </div>
        )}

        <ButtonHint showConfirm={false} onBack={goBack} />
      </main>
    </PageFrame>
  );
}
