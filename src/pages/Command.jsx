import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { profile } from '../data';
import { useSfx } from '../hooks/useSfx';
import { useMenuKeys } from '../hooks/useMenuKeys';
import MenuItem from '../components/MenuItem';
import RansomText from '../components/RansomText';
import PortraitFigure from '../components/PortraitFigure';
import DialogueBox from '../components/DialogueBox';
import ButtonHint from '../components/ButtonHint';
import { PageFrame } from '../components/Transition';
import styles from './Command.module.css';

const ITEMS = [
  { route: '/about', label: 'STATUS', jp: 'ステータス', hint: 'Lihat profil dan statistik lengkapku.' },
  { route: '/projects', label: 'DATA SAVE', jp: 'プロジェクト', hint: 'Mau lihat daftar proyek yang sudah kubuat?' },
  { route: '/skills', label: 'SKILL', jp: 'スキル一覧', hint: 'Cek keahlian dan tingkat penguasaanku.' },
  { route: '/journey', label: 'CALENDAR', jp: '経歴・沿革', hint: 'Telusuri riwayat kerja dan perjalananku.' },
  { route: '/contact', label: 'TALK', jp: 'コンタクト', hint: 'Ada ide atau kolaborasi? Ayo bicara.' },
];

const OFFSET_X = [120, 200, 110, 240, 160];
const ROTATIONS = [-7, 4, -3, 6, -5];

export default function Command({ onNavigate }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const { play } = useSfx();

  const moveFocus = (next) => {
    if (next !== active) {
      play('move');
      setActive(next);
    }
  };

  const confirm = (idx = active) => {
    play('confirm');
    onNavigate(ITEMS[idx].route);
  };

  const goBack = () => {
    play('swipe');
    onNavigate('/');
  };

  useMenuKeys({
    count: ITEMS.length,
    activeIndex: active,
    onChange: moveFocus,
    onConfirm: confirm,
    onBack: goBack,
    axis: 'vertical',
  });

  return (
    <PageFrame>
      <main className={`screen screen--red ${styles.screen}`}>
        {/* Baji hitam & putih memancar dari x 1400, y 500 */}
        <motion.svg
          viewBox="0 0 1920 1080"
          preserveAspectRatio="none"
          className={`${styles.rays} layer-wedge`}
          aria-hidden="true"
          animate={reduce ? undefined : { opacity: [0.85, 1, 0.85], rotate: [-1.2, 1.2, -1.2] }}
          transition={reduce ? undefined : { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <polygon points="1400,500 0,0 0,240" fill="#050505" />
          <polygon points="1400,500 0,380 0,580" fill="#FFFFFF" opacity="0.22" />
          <polygon points="1400,500 0,760 0,1080 560,1080" fill="#050505" />
          <polygon points="1400,500 1920,0 1920,380" fill="#050505" />
          <polygon points="1400,500 1920,700 1920,1080 1240,1080" fill="#FFFFFF" opacity="0.9" />
        </motion.svg>

        {/* Potret di kanan x 950-1800 */}
        <div className={`${styles.portraitSlot} layer-portrait`}>
          <PortraitFigure alt={`Potret ${profile.nickname}`} />
        </div>

        {/* Lima item disusun tangga */}
        <nav className={`${styles.menuStack} layer-panel`} aria-label="Menu utama">
          {ITEMS.map((item, i) => (
            <MenuItem
              key={item.route}
              label={item.label}
              jp={item.jp}
              index={i}
              active={active === i}
              offsetX={OFFSET_X[i] * 0.55}
              rotation={ROTATIONS[i]}
              onHover={() => moveFocus(i)}
              onSelect={() => confirm(i)}
            />
          ))}
        </nav>

        {/* Petunjuk dialog di kanan bawah atas */}
        <div className={`${styles.dialogSlot} layer-panel`}>
          <DialogueBox
            speaker={profile.nickname}
            text={ITEMS[active].hint}
            instant
          />
        </div>

        {/* Kata COMMAND besar di bawah tengah, rotasi -10 deg */}
        <div className={`${styles.commandTitle} layer-title`}>
          <RansomText text="COMMAND" size="clamp(64px, 7.5vw, 140px)" />
        </div>

        <ButtonHint onBack={goBack} onConfirm={() => confirm(active)} />
      </main>
    </PageFrame>
  );
}
