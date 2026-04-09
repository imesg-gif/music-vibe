import { artistEmoji, songs } from '../data/songs';
import styles from './ArtistBanner.module.css';

export default function ArtistBanner({ artist, onClose }) {
  if (!artist) return null;
  const count = songs.filter(s => s.artist === artist).length;
  const emoji = artistEmoji[artist] || '🎤';

  return (
    <div className={styles.wrap}>
      <div className={styles.inner}>
        <div className={styles.avatar}>{emoji}</div>
        <div className={styles.info}>
          <h2>{artist}</h2>
          <p>수록곡 {count}곡</p>
        </div>
        <button className={styles.backBtn} onClick={onClose}>
          ← 전체로 돌아가기
        </button>
      </div>
    </div>
  );
}
