import styles from './XPBadge.module.css';
import { useAppSelector } from '../../hooks/useStore';
import { ProgressBar } from './ProgressBar';

export function XPBadge() {
  const { xp, level, xpToNextLevel, combo } = useAppSelector((s) => s.gamification);
  const pct = Math.round((xp / xpToNextLevel) * 100);

  return (
    <div className={styles.badge}>
      <div className={styles.level}>Nv {level}</div>
      <div className={styles.info}>
        <div className={styles.xpRow}>
          <span className={styles.xp}>{xp} XP</span>
          {combo >= 3 && (
            <span className={styles.combo}>🔥 x{combo >= 10 ? 5 : combo >= 5 ? 3 : 2}</span>
          )}
        </div>
        <ProgressBar value={pct} color="purple" size="sm" />
      </div>
    </div>
  );
}
