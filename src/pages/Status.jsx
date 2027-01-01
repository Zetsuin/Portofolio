import { profile } from '../data';
import { useSfx } from '../hooks/useSfx';
import { useMenuKeys } from '../hooks/useMenuKeys';
import StarPattern from '../components/StarPattern';
import PortraitFigure from '../components/PortraitFigure';
import RansomText from '../components/RansomText';
import RansomName from '../components/RansomName';
import Slab from '../components/Slab';
import DialogueBox from '../components/DialogueBox';
import ButtonHint from '../components/ButtonHint';
import { PageFrame } from '../components/Transition';
import styles from './Status.module.css';

function RadarPentagon({ stats }) {
  const keys = Object.keys(stats).slice(0, 5);
  const cx = 210;
  const cy = 200;
  const maxR = 128;

  const pointAt = (idx, ratio) => {
    const angle = -Math.PI / 2 + (idx * 2 * Math.PI) / 5;
    return [cx + Math.cos(angle) * maxR * ratio, cy + Math.sin(angle) * maxR * ratio];
  };

  const ring = (ratio) =>
    keys.map((_, i) => pointAt(i, ratio).map((n) => n.toFixed(1)).join(',')).join(' ');

  const dataPoly = keys
    .map((k, i) => pointAt(i, Math.max(0.2, Math.min(5, stats[k] || 1)) / 5).map((n) => n.toFixed(1)).join(','))
    .join(' ');

  return (
    <div className={styles.radarWrap}>
      <svg viewBox="0 0 420 400" className={styles.radarSvg} role="img" aria-label="Lima statistik karakter">
        {[1, 0.8, 0.6, 0.4, 0.2].map((r) => (
          <polygon
            key={r}
            points={ring(r)}
            fill="none"
            stroke="#57545E"
            strokeWidth="2"
          />
        ))}
        {keys.map((_, i) => {
          const [x, y] = pointAt(i, 1);
          return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="#57545E" strokeWidth="2" />;
        })}
        <polygon points={dataPoly} fill="#E60012" fillOpacity="0.88" stroke="#FFFFFF" strokeWidth="6" />
      </svg>

      {keys.map((k, i) => {
        const [x, y] = pointAt(i, 1.24);
        return (
          <div
            key={k}
            className={styles.radarLabel}
            style={{
              left: `${(x / 420) * 100}%`,
              top: `${(y / 400) * 100}%`,
            }}
          >
            <RansomText text={k} as="span" size="clamp(14px, 1.1vw, 22px)" animateIdle={false} />
          </div>
        );
      })}
    </div>
  );
}

export default function Status({ onNavigate }) {
  const { play } = useSfx();

  const goBack = () => {
    play('swipe');
    onNavigate('/menu');
  };

  useMenuKeys({
    onBack: goBack,
  });

  return (
    <PageFrame>
      <main className={`screen screen--red ${styles.screen}`}>
        {/* StarPattern di sisi berseberangan dengan potret */}
        <div className={styles.patternHalf} aria-hidden="true">
          <StarPattern />
        </div>

        {/* Judul halaman */}
        <div className={`${styles.pageTitle} layer-title`}>
          <RansomText text="STATUS" size="clamp(52px, 5vw, 96px)" />
        </div>

        {/* Kiri: potret di x 0-800 */}
        <div className={`${styles.portraitSlot} layer-portrait`}>
          <PortraitFigure alt={`Potret ${profile.nickname}`} />
        </div>

        {/* Kanan: panel hitam banner */}
        <section className={`${styles.panelSlot} layer-panel`} aria-label="Profil dan statistik">
          <Slab variant="banner" fill="black" shadow shadowColor="black" className={styles.panelSlab}>
            <div className={styles.panelInner}>
              <div className={styles.headRow}>
                <div>
                  <div className={styles.role}>{profile.role} · {profile.location}</div>
                  <RansomName text={profile.nickname} size={64} />
                  <div className={styles.fullName}>{profile.fullName}</div>
                </div>
                <div className={styles.levelBox} aria-label={`Level ${profile.level}`}>
                  <span className={styles.lvLabel}>LV.</span>
                  <span className={styles.lvNum}>{profile.level}</span>
                </div>
              </div>

              <div className={styles.bodyGrid}>
                <RadarPentagon stats={profile.stats} />
                <div className={styles.bioCol}>
                  <DialogueBox speaker={profile.nickname} text={profile.bio} />
                  {profile.hasCv && (
                    <a
                      href="/assets/cv.pdf"
                      download
                      className={`${styles.cvBtn} spike`}
                    >
                      DOWNLOAD CV
                    </a>
                  )}
                </div>
              </div>
            </div>
          </Slab>
        </section>

        <ButtonHint showConfirm={false} onBack={goBack} />
      </main>
    </PageFrame>
  );
}
