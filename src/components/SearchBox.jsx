import styles from './SearchBox.module.css';

export default function SearchBox({ value, onChange }) {
  return (
    <div className={styles.wrap}>
      <input
        type="text"
        className={styles.input}
        placeholder="노래 제목 또는 아티스트 검색..."
        value={value}
        onChange={e => onChange(e.target.value)}
      />
      <span className={styles.icon}>🔍</span>
    </div>
  );
}
