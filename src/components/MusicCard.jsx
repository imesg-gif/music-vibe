import { ytUrl } from '../data/songs';
import styles from './MusicCard.module.css';

export default function MusicCard({ song, liked, onPlay, onLike, onArtistClick, index }) {
  return (
    <div
      className={styles.card}
      style={{ animationDelay: `${index * 0.04}s` }}
      onClick={() => onPlay(song)}
    >
      <div className={styles.cover}>
        <span className={styles.emoji}>{song.emoji}</span>
        <div className={styles.overlay}>
          <a
            className={styles.ytBtn}
            href={ytUrl(song)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={e => e.stopPropagation()}
          >
            ▶ YouTube에서 듣기
          </a>
        </div>
      </div>

      <div className={styles.title}>{song.title}</div>
      <div
        className={styles.artist}
        onClick={e => { e.stopPropagation(); onArtistClick(song.artist); }}
      >
        {song.artist}
      </div>

      <div className={styles.meta}>
        <span className={styles.genre}>{song.genre}</span>
        <button
          className={`${styles.like} ${liked ? styles.liked : ''}`}
          onClick={e => { e.stopPropagation(); onLike(song.id); }}
        >
          {liked ? '❤️' : '🤍'}
        </button>
      </div>
    </div>
  );
}
