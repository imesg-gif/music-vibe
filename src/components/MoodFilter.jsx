import { moodLabels } from '../data/songs';
import styles from './MoodFilter.module.css';

export default function MoodFilter({ currentMood, onChange }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>오늘의 기분은?</h2>
      <div className={styles.grid}>
        {Object.entries(moodLabels).map(([key, { label }]) => (
          <button
            key={key}
            className={`${styles.btn} ${currentMood === key ? styles.active : ''}`}
            onClick={() => onChange(key)}
          >
            {label}
          </button>
        ))}
      </div>
    </section>
  );
}
