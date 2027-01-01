import { CircleIcon, CrossIcon } from './ShapeIcons';
import styles from './ButtonHint.module.css';

export default function ButtonHint({
  onBack,
  onConfirm,
  backLabel = 'Back',
  confirmLabel = 'Confirm',
  showBack = true,
  showConfirm = true,
}) {
  return (
    <div className={`${styles.wrap} layer-hint`} role="group" aria-label="Navigasi cepat">
      {showBack && (
        <button type="button" className={styles.btn} onClick={onBack}>
          <CrossIcon size={40} />
          <span className={styles.label}>{backLabel}</span>
        </button>
      )}
      {showConfirm && (
        <button type="button" className={styles.btn} onClick={onConfirm}>
          <CircleIcon size={40} />
          <span className={styles.label}>{confirmLabel}</span>
        </button>
      )}
    </div>
  );
}
