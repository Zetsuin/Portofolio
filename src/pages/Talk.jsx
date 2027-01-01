import { useState } from 'react';
import { contact, profile } from '../data';
import { useSfx } from '../hooks/useSfx';
import { useMenuKeys } from '../hooks/useMenuKeys';
import StarPattern from '../components/StarPattern';
import PortraitFigure from '../components/PortraitFigure';
import RansomText from '../components/RansomText';
import DialogueBox from '../components/DialogueBox';
import ButtonHint from '../components/ButtonHint';
import { PageFrame } from '../components/Transition';
import styles from './Talk.module.css';

export default function Talk({ onNavigate }) {
  const [choice, setChoice] = useState(0);
  const [instantText, setInstantText] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState('');
  const { play } = useSfx();

  const socialLinks = [
    { label: 'LinkedIn', url: contact.linkedin },
    { label: 'Discord', url: contact.discord },
    { label: 'Pinterest', url: contact.pinterest },
    { label: 'WhatsApp', url: contact.whatsapp },
  ].filter((l) => Boolean(l.url));

  const pickOption = (idx) => {
    play('confirm');
    if (idx === 0) {
      setShowForm(true);
    } else if (contact.github) {
      window.open(contact.github, '_blank', 'noopener,noreferrer');
    }
  };

  const goBack = () => {
    play('swipe');
    if (showForm) {
      setShowForm(false);
    } else {
      onNavigate('/menu');
    }
  };

  useMenuKeys({
    count: showForm ? 0 : 2,
    activeIndex: choice,
    onChange: (next) => {
      if (next !== choice) {
        play('move');
        setChoice(next);
      }
    },
    onConfirm: () => {
      if (!instantText) {
        setInstantText(true);
        return;
      }
      if (!showForm) pickOption(choice);
    },
    onBack: goBack,
    axis: 'vertical',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    play('confirm');
    const subject = encodeURIComponent(`Kontak Portofolio dari ${senderName || 'Pengunjung'}`);
    const body = encodeURIComponent(message);
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <PageFrame>
      <main className={`screen ${styles.screen}`}>
        {/* Latar ruangan gelap diredupkan 60% */}
        <img
          src="/assets/bg/room.svg"
          alt=""
          aria-hidden="true"
          className={`${styles.roomBg} layer-bg`}
        />

        {/* StarPattern di sisi kiri berseberangan dengan potret */}
        <div className={styles.patternSide} aria-hidden="true">
          <StarPattern />
        </div>

        <header className={`${styles.header} layer-title`}>
          <RansomText text="TALK" size="clamp(52px, 5.2vw, 96px)" />
        </header>

        {/* Potret close-up di kanan dalam bingkai diagonal bergaris putih 16px */}
        <div className={`${styles.portraitFrameOuter} layer-portrait`}>
          <div className={styles.portraitFrameInner}>
            <PortraitFigure alt={`Potret ${profile.nickname}`} />
          </div>
        </div>

        {/* Dua pilihan balon tajam atau form email */}
        {!showForm ? (
          <div className={`${styles.choices} layer-panel`} role="group" aria-label="Pilihan kontak">
            <button
              type="button"
              className={`${styles.choiceBtn} ${styles.choiceWhite} ${choice === 0 ? styles.choiceSelected : ''}`}
              onMouseEnter={() => {
                play('move');
                setChoice(0);
              }}
              onClick={() => pickOption(0)}
            >
              Kirim email
            </button>
            <button
              type="button"
              className={`${styles.choiceBtn} ${styles.choiceBlack} ${choice === 1 ? styles.choiceSelected : ''}`}
              onMouseEnter={() => {
                play('move');
                setChoice(1);
              }}
              onClick={() => pickOption(1)}
            >
              Lihat GitHub
            </button>

            {socialLinks.length > 0 && (
              <div className={styles.socialRow}>
                {socialLinks.map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialLink}
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        ) : (
          <form className={`${styles.form} layer-panel`} onSubmit={handleSubmit}>
            <label className={styles.fieldLabel}>
              NAMA
              <input
                type="text"
                required
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Nama kamu"
                className={styles.input}
              />
            </label>
            <label className={styles.fieldLabel}>
              PESAN
              <textarea
                required
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tulis pesanmu..."
                className={styles.input}
              />
            </label>
            <button type="submit" className={styles.submitBtn}>
              KIRIM VIA EMAIL
            </button>
          </form>
        )}

        {/* Kotak dialog di x 160, y 720 */}
        <div
          className={`${styles.dialogSlot} layer-panel`}
          onClick={() => setInstantText(true)}
        >
          <DialogueBox
            speaker={profile.nickname}
            text={showForm ? `Tulis pesan untuk ${contact.email}.` : 'Ada yang ingin dibicarakan?\nPilih salah satu opsi di atas.'}
            instant={instantText}
          />
        </div>

        <ButtonHint
          showConfirm={!showForm}
          onConfirm={() => pickOption(choice)}
          onBack={goBack}
        />
      </main>
    </PageFrame>
  );
}
