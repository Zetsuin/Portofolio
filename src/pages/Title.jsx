import { motion, useReducedMotion } from 'motion/react';
import { profile } from '../data';
import { useSfx } from '../hooks/useSfx';
import { useMenuKeys } from '../hooks/useMenuKeys';
import RansomName from '../components/RansomName';
import PaintTear from '../components/PaintTear';
import PortraitFigure from '../components/PortraitFigure';
import DialogueBox from '../components/DialogueBox';
import ButtonHint from '../components/ButtonHint';
import { PageFrame } from '../components/Transition';
import styles from './Title.module.css';

export default function Title({ onNavigate }) {
  const reduce = useReducedMotion();
  const { play } = useSfx();

  const handleStart = () => {
    play('confirm');
    onNavigate('/menu');
  };

  useMenuKeys({
    onConfirm: handleStart,
  });

  return (
    <PageFrame>
      <main className={`screen screen--red ${styles.screen}`}>
        {/* Baji hitam: polygon(68% 0, 100% 0, 100% 100%, 60% 100%) */}
        <div className={`${styles.blackWedge} layer-wedge`} aria-hidden="true" />

        {/* Pecahan cahaya */}
        <motion.svg
          viewBox="0 0 1920 1080"
          preserveAspectRatio="none"
          className={`${styles.shards} layer-pattern`}
          aria-hidden="true"
          animate={reduce ? undefined : { opacity: [0.7, 1, 0.7], rotate: [-1.5, 1.5, -1.5] }}
          transition={reduce ? undefined : { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <polygon points="-80,180 1120,60 680,150" fill="#FFFFFF" opacity="0.22" />
          <polygon points="-80,260 1240,420 590,460" fill="#FFFFFF" opacity="0.16" />
          <polygon points="-80,680 960,840 420,910" fill="#050505" opacity="0.25" />
        </motion.svg>

        {/* Halftone sudut */}
        <div className={`${styles.halftoneCorner} halftone layer-pattern`} aria-hidden="true" />

        {/* Sobekan cat di belakang nama */}
        <div className={`${styles.tearWrap} layer-pattern`} aria-hidden="true">
          <PaintTear />
        </div>

        {/* Potret di x 1100, menempel bawah */}
        <div className={`${styles.portraitSlot} layer-portrait`}>
          <PortraitFigure alt={`Potret ${profile.nickname}`} />
        </div>

        {/* Blok nama RansomName (p5cc) + peran */}
        <header className={`${styles.heroLeft} layer-title`}>
          <div className={styles.nameBlock}>
            <h1 className="sr-only">{profile.nickname}</h1>
            <RansomName text={profile.nickname} size={132} />
          </div>

          <div className={`${styles.roleBanner} banner`}>
            <span className={styles.roleText}>{profile.role}</span>
          </div>

          <motion.button
            type="button"
            className={`${styles.startBtn} spike`}
            onClick={handleStart}
            animate={reduce ? undefined : { scale: [1, 1.05, 1] }}
            transition={reduce ? undefined : { duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={reduce ? undefined : { scale: 1.1 }}
            whileTap={reduce ? undefined : { scale: 0.95 }}
          >
            <span className={styles.startText}>START</span>
          </motion.button>
        </header>

        {/* Sapaan dialog di kiri bawah */}
        <div className={`${styles.dialogWrap} layer-panel`}>
          <DialogueBox
            speaker={profile.nickname}
            text={'Selamat datang.\nTekan START untuk membuka menu.'}
          />
        </div>

        <footer className={`${styles.credit} layer-hint`}>
          Fan-made Persona 5 inspired UI — aset &amp; kode non-komersial.
        </footer>

        <ButtonHint
          showBack={false}
          confirmLabel="START"
          onConfirm={handleStart}
        />
      </main>
    </PageFrame>
  );
}
