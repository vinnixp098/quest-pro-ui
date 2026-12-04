import { useAppSelector } from '../hooks/useStore';
import { ProgressBar } from '../components/ui';
import styles from './DesempenhoPage.module.css';

export function DesempenhoPage() {
  const queue = useAppSelector((s) => s.review.queue);
  const { xp, level, streak } = useAppSelector((s) => s.gamification);

  const total = queue.length;
  const correct = queue.filter((r) => r.lastResult === 'correct').length;
  const wrong = queue.filter((r) => r.lastResult === 'wrong').length;
  const percent = total > 0 ? Math.round((correct / total) * 100) : 0;

  // Score de preparação (0-1000) — NÃO representa probabilidade real de aprovação
  const prepScore = Math.min(1000, Math.round((percent / 100) * 600 + (level * 20) + (streak * 5)));

  const byDiscipline = queue.reduce<Record<string, { correct: number; total: number }>>((acc, r) => {
    const key = r.question.discipline ?? r.question.subject ?? 'Geral';
    if (!acc[key]) acc[key] = { correct: 0, total: 0 };
    acc[key].total++;
    if (r.lastResult === 'correct') acc[key].correct++;
    return acc;
  }, {});

  const disciplines = Object.entries(byDiscipline).sort((a, b) => {
    const pctA = a[1].correct / a[1].total;
    const pctB = b[1].correct / b[1].total;
    return pctB - pctA;
  });

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Desempenho</h1>
        <p className={styles.sub}>Análise do seu progresso acadêmico</p>
      </div>

      <div className={styles.topRow}>
        <div className={styles.scoreCard}>
          <div className={styles.scoreLabel}>Score de Preparação</div>
          <div className={styles.scoreVal}>{prepScore}</div>
          <div className={styles.scoreMax}>/ 1000</div>
          <ProgressBar value={(prepScore / 1000) * 100} color="blue" />
          <p className={styles.scoreNote}>Indicador interno de progresso. Não representa probabilidade de aprovação.</p>
        </div>

        <div className={styles.statsGrid}>
          <div className={styles.stat}>
            <span className={styles.statVal} style={{ color: 'var(--accent-green)' }}>{correct}</span>
            <span className={styles.statLabel}>Acertos</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statVal} style={{ color: 'var(--accent-red)' }}>{wrong}</span>
            <span className={styles.statLabel}>Erros</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statVal} style={{ color: 'var(--accent-blue)' }}>{percent}%</span>
            <span className={styles.statLabel}>Aproveitamento</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statVal}>{total}</span>
            <span className={styles.statLabel}>Questões</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statVal} style={{ color: 'var(--accent-orange)' }}>{streak}</span>
            <span className={styles.statLabel}>Streak</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statVal} style={{ color: 'var(--accent-purple)' }}>{xp}</span>
            <span className={styles.statLabel}>XP Total</span>
          </div>
        </div>
      </div>

      {disciplines.length > 0 && (
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Desempenho por Disciplina</h3>
          <div className={styles.disciplineList}>
            {disciplines.map(([disc, data]) => {
              const pct = Math.round((data.correct / data.total) * 100);
              const color = pct >= 70 ? 'green' : pct >= 50 ? 'orange' : 'blue';
              return (
                <div key={disc} className={styles.discRow}>
                  <div className={styles.discInfo}>
                    <span className={styles.discName}>{disc}</span>
                    <span className={styles.discStat}>{data.correct}/{data.total} · {pct}%</span>
                  </div>
                  <div className={styles.discBar}>
                    <ProgressBar value={pct} color={color} size="sm" />
                  </div>
                  {pct < 50 && <span className={styles.discAlert}>⚠️ Reforçar</span>}
                  {pct >= 70 && <span className={styles.discGood}>✅ Bom</span>}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {total === 0 && (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>📊</div>
          <h3>Nenhum dado ainda</h3>
          <p>Complete simulados para ver seu desempenho aqui.</p>
        </div>
      )}
    </div>
  );
}
