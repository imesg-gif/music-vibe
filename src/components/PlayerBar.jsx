import { useEffect, useRef } from 'react';
import { ytUrl } from '../data/songs';
import styles from './PlayerBar.module.css';

export default function PlayerBar({
  song, isPlaying, progress, duration,
  onTogglePlay, onPrev, onNext, onSeek,
}) {
  if (!song) return null;

  const pct = duration ? (progress / duration) * 100 : 0;
  const fmt = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  function handleBarClick(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    onSeek(Math.floor(ratio * duration));
  }

  return (
    <div className={`${styles.bar} ${song ? styles.visible : ''}`}>
      <div className={styles.cover}>{song.emoji}</div>

      <div className={styles.info}>
        <div className={styles.title}>{song.title}</div>
        <div className={styles.artist}>{song.artist}</div>
      </div>

      <div className={styles.controls}>
        <button className={styles.ctrl} onClick={onPrev} title="이전">⏮</button>
        <button className={`${styles.ctrl} ${styles.playBtn}`} onClick={onTogglePlay}>
          {isPlaying ? '⏸' : '▶'}
        </button>
        <button className={styles.ctrl} onClick={onNext} title="다음">⏭</button>
      </div>

      <a
        className={styles.ytBtn}
        href={ytUrl(song)}
        target="_blank"
        rel="noopener noreferrer"
      >
        ▶ YouTube
      </a>

      <div className={styles.progressWrap}>
        <span className={styles.time}>{fmt(progress)}</span>
        <div className={styles.progressBar} onClick={handleBarClick}>
          <div className={styles.progressFill} style={{ width: `${pct}%` }} />
        </div>
        <span className={styles.time}>{fmt(duration)}</span>
      </div>
    </div>
  );
}
