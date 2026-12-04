import { useAppSelector } from '../hooks/useStore';
import { ProgressBar } from '../components/ui';
import styles from './ConquistasPage.module.css';

export function ConquistasPage() {
  const { achievements, unlockedAchievements, xp, level, streak, combo } = useAppSelector((s) => s.gamification);

  function isUnlocked(id: string) {
    return unlockedAchievements.includes(id);
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Conquistas</h1>
        <p className={styles.sub}>{unlockedAchievements.length} de {achievements.length} desbloqueadas</p>
      </div>

      <div className={styles.progress}>
        <ProgressBar value={(unlockedAchievements.length / achievements.length) * 100} color="purple" />
      </div>

      <div className={styles.grid}>
        {achievements.map((ach) => {
          const unlocked = isUnlocked(ach.id);
          return (
            <div key={ach.id} className={`${styles.card} ${unlocked ? styles.unlocked : styles.locked}`}>
              <div className={styles.icon}>{unlocked ? ach.icon : '🔒'}</div>
              <div className={styles.info}>
                <div className={styles.achTitle}>{ach.title}</div>
                <div className={styles.achDesc}>{ach.description}</div>
                {unlocked && ach.unlockedAt && (
                  <div className={styles.achDate}>
                    Desbloqueado em {new Date(ach.unlockedAt).toLocaleDateString('pt-BR')}
                  </div>
                )}
              </div>
              {unlocked && <span className={styles.badge}>✓</span>}
            </div>
          );
        })}
      </div>

      <div className={styles.statsCard}>
        <h3 className={styles.statsTitle}>Seu progresso</h3>
        <div className={styles.statsGrid}>
          <div className={styles.stat}>
            <span className={styles.statVal} style={{ color: 'var(--accent-purple)' }}>Nv {level}</span>
            <span className={styles.statLabel}>Nível</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statVal} style={{ color: 'var(--accent-green)' }}>{xp}</span>
            <span className={styles.statLabel}>XP Total</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statVal} style={{ color: 'var(--accent-orange)' }}>{streak}</span>
            <span className={styles.statLabel}>Streak</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statVal} style={{ color: 'var(--accent-blue)' }}>{combo}</span>
            <span className={styles.statLabel}>Combo atual</span>
          </div>
        </div>
      </div>
    </div>
  );
}
