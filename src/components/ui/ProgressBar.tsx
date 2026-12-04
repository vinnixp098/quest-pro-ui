import styles from './ProgressBar.module.css';

interface Props {
  value: number; // 0-100
  color?: 'green' | 'blue' | 'purple' | 'orange';
  size?: 'sm' | 'md';
  showLabel?: boolean;
}

export function ProgressBar({ value, color = 'green', size = 'md', showLabel }: Props) {
  const clamped = Math.min(100, Math.max(0, value));
  return (
    <div className={`${styles.track} ${styles[size]}`}>
      <div
        className={`${styles.fill} ${styles[color]}`}
        style={{ width: `${clamped}%` }}
      />
      {showLabel && <span className={styles.label}>{clamped.toFixed(0)}%</span>}
    </div>
  );
}
