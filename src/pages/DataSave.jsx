import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { profile, projects } from '../data';
import { useSfx } from '../hooks/useSfx';
import { useMenuKeys } from '../hooks/useMenuKeys';
import RansomText from '../components/RansomText';
import PaintTear from '../components/PaintTear';
import DialogueBox from '../components/DialogueBox';
import ButtonHint from '../components/ButtonHint';
import { PageFrame } from '../components/Transition';
import styles from './DataSave.module.css';

const TOTAL_SLOTS = 4;

export default function DataSave({ onNavigate }) {
  const [active, setActive] = useState(0);
  const [opened, setOpened] = useState(null);
  const reduce = useReducedMotion();
  const { play } = useSfx();

  const slots = Array.from({ length: Math.max(TOTAL_SLOTS, projects.length) }, (_, i) => projects[i] || null);
  const currentProject = slots[active];

  const moveSlot = (next) => {
    if (next !== active) {
      play('move');
      setActive(next);
    }
  };

  const openDetail = (idx = active) => {
    const proj = slots[idx];
    if (!proj) return;
    play('confirm');
    setOpened(proj);
  };

  const handleBack = () => {
    play('swipe');
    if (opened) {
      setOpened(null);
    } else {
      onNavigate('/menu');
    }
  };

  useMenuKeys({
    count: opened ? 0 : slots.length,
    activeIndex: active,
    onChange: moveSlot,
    onConfirm: () => {
      if (!opened) openDetail(active);
    },
    onBack: handleBack,
    axis: 'vertical',
  });

  return (
    <PageFrame>
      <main className={`screen ${styles.screen}`}>
        {/* Sobekan cat di belakang judul */}
        <div className={`${styles.tearWrap} layer-pattern`} aria-hidden="true">
          <PaintTear />
        </div>

        {/* Judul DATA SAVE kiri atas rotasi -8deg */}
        <header className={`${styles.header} layer-title`}>
          <RansomText text="DATA SAVE" size="clamp(48px, 5.2vw, 96px)" />
        </header>

        {/* Daftar baris miring -8deg */}
        <section className={`${styles.listWrap} layer-panel`} aria-label="Slot proyek">
          {slots.map((proj, i) => {
            const isActive = active === i;
            return (
              <motion.button
                key={i}
                type="button"
                className={`${styles.row} ${isActive ? styles.rowActive : styles.rowIdle}`}
                onMouseEnter={() => moveSlot(i)}
                onFocus={() => moveSlot(i)}
                onClick={() => (proj ? openDetail(i) : moveSlot(i))}
                animate={reduce ? undefined : { scale: isActive ? 1.02 : 1 }}
                transition={{ duration: 0.11, ease: 'easeOut' }}
              >
                <span className={styles.slotTab}>No.{i + 1}</span>
                {proj ? (
                  <span className={styles.rowBody}>
                    <span className={styles.year}>{proj.year}</span>
                    <span className={styles.meta}>
                      <span className={styles.projTitle}>{proj.title}</span>
                      {isActive && (
                        <span className={styles.projSub}>
                          {proj.role} · {proj.stack.join(' / ')}
                        </span>
                      )}
                    </span>
                    {proj.status === 'completed' && (
                      <span className={styles.stamp}>COMPLETED</span>
                    )}
                  </span>
                ) : (
                  <span className={styles.none}>NONE</span>
                )}
              </motion.button>
            );
          })}
        </section>

        {/* Panel detail masuk dari kanan saat Enter */}
        {opened && (
          <motion.aside
            className={`${styles.detailPanel} layer-title`}
            aria-label={`Detail ${opened.title}`}
            initial={reduce ? { opacity: 0 } : { x: '100%' }}
            animate={reduce ? { opacity: 1 } : { x: 0 }}
            transition={{ duration: 0.22, ease: [0.2, 1.2, 0.4, 1] }}
          >
            <div className={styles.detailInner}>
              <div className={styles.detailTop}>
                <span className={styles.detailYear}>{opened.year} · {opened.role}</span>
                <button type="button" className={styles.closeBtn} onClick={handleBack}>
                  ESC
                </button>
              </div>
              <h2 className={styles.detailTitle}>{opened.title}</h2>
              <DialogueBox
                speaker={profile.nickname}
                text={`Buka catatan proyek ${opened.title}?`}
                instant
              />
              <dl className={styles.detailList}>
                <div>
                  <dt>MASALAH</dt>
                  <dd>{opened.problem}</dd>
                </div>
                <div>
                  <dt>SOLUSI</dt>
                  <dd>{opened.solution}</dd>
                </div>
                <div>
                  <dt>HASIL</dt>
                  <dd>{opened.result}</dd>
                </div>
              </dl>
              <div className={styles.detailLinks}>
                {opened.demo && (
                  <a href={opened.demo} target="_blank" rel="noopener noreferrer" className={styles.linkBtn}>
                    DEMO
                  </a>
                )}
                {opened.repo && (
                  <a href={opened.repo} target="_blank" rel="noopener noreferrer" className={styles.linkBtn}>
                    REPO
                  </a>
                )}
              </div>
            </div>
          </motion.aside>
        )}

        <ButtonHint
          showConfirm={Boolean(currentProject && !opened)}
          confirmLabel="OPEN"
          onConfirm={() => openDetail(active)}
          onBack={handleBack}
        />
      </main>
    </PageFrame>
  );
}
