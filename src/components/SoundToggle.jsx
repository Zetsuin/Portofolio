import { useSfx } from '../hooks/useSfx';
import styles from './SoundToggle.module.css';

export default function SoundToggle() {
  const { enabled, toggle } = useSfx();

  return (
    <button
      type="button"
      className={`${styles.btn} layer-hint`}
      onClick={toggle}
      aria-pressed={enabled}
      aria-label={enabled ? 'Matikan efek suara' : 'Nyalakan efek suara'}
    >
      <span className={styles.dot} aria-hidden="true" data-on={enabled} />
      <span>SOUND: {enabled ? 'ON' : 'OFF'}</span>
    </button>
  );
}
