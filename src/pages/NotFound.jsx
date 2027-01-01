import { profile } from '../data';
import { useSfx } from '../hooks/useSfx';
import { useMenuKeys } from '../hooks/useMenuKeys';
import RansomText from '../components/RansomText';
import DialogueBox from '../components/DialogueBox';
import ButtonHint from '../components/ButtonHint';
import { PageFrame } from '../components/Transition';
import styles from './NotFound.module.css';

export default function NotFound({ onNavigate }) {
  const { play } = useSfx();

  const goMenu = () => {
    play('confirm');
    onNavigate('/menu');
  };

  useMenuKeys({
    onConfirm: goMenu,
    onBack: goMenu,
  });

  return (
    <PageFrame>
      <main className={`screen screen--red ${styles.screen}`}>
        <div className={`${styles.center} layer-title`}>
          <RansomText text="LOST?" size="clamp(84px, 11vw, 180px)" />

          <DialogueBox
            speaker={profile.nickname}
            text="Sepertinya kita salah jalan."
            instant
          />

          <button type="button" className={`${styles.btn} spike`} onClick={goMenu}>
            KEMBALI KE COMMAND
          </button>
        </div>

        <ButtonHint showBack={false} confirmLabel="COMMAND" onConfirm={goMenu} />
      </main>
    </PageFrame>
  );
}
