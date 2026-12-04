import { useNavigate } from 'react-router-dom';
import { useAppSelector } from '../hooks/useStore';
import { Button, ProgressBar } from '../components/ui';
import styles from './DashboardPage.module.css';

export function DashboardPage() {
  const navigate = useNavigate();
  const { xp, level, xpToNextLevel, streak, combo, dailyGoalProgress, dailyGoalTarget, unlockedAchievements } = useAppSelector((s) => s.gamification);
  const objective = useAppSelector((s) => s.objective.current);
  const reviewQueue = useAppSelector((s) => s.review.queue);
  const simulation = useAppSelector((s) => s.simulation);

  const dueReviews = reviewQueue.filter((r) => new Date(r.nextReviewAt) <= new Date()).length;
  const wrongReviews = reviewQueue.filter((r) => r.lastResult === 'wrong').length;
  const dailyPct = Math.round((dailyGoalProgress / dailyGoalTarget) * 100);
  const xpPct = Math.round((xp / xpToNextLevel) * 100);

  return (
    <div className={styles.page}>
      {/* Hero CTA */}
      <div className={styles.hero}>
        <div className={styles.heroText}>
          <h1 className={styles.heroTitle}>
            {objective ? `Preparação: ${objective.exam}` : 'Bem-vindo ao QuestPro'}
          </h1>
          <p className={styles.heroSub}>
            {objective
              ? `${objective.area}${objective.institution ? ` · ${objective.institution}` : ''}`
              : 'Configure seu objetivo para personalizar sua preparação'}
          </p>
        </div>
        <div className={styles.heroActions}>
          {simulation.status === 'active' ? (
            <Button size="lg" onClick={() => navigate('/simulados/atual')}>
              Continuar Simulado →
            </Button>
          ) : (
            <Button size="lg" onClick={() => navigate('/simulados')}>
              Iniciar Simulado →
            </Button>
          )}
          {!objective && (
            <Button variant="outline" onClick={() => navigate('/objetivo')}>
              Definir Objetivo
            </Button>
          )}
        </div>
      </div>

      {/* Stats row */}
      <div className={styles.statsRow}>
        <div className={styles.statCard}>
          <span className={styles.statIcon}>⭐</span>
          <div>
            <div className={styles.statVal}>{xp} XP</div>
            <div className={styles.statLabel}>Nível {level}</div>
            <ProgressBar value={xpPct} color="purple" size="sm" />
          </div>
        </div>

        <div className={styles.statCard}>
          <span className={styles.statIcon}>🔥</span>
          <div>
            <div className={styles.statVal}>{streak}</div>
            <div className={styles.statLabel}>Dias seguidos</div>
          </div>
        </div>

        <div className={styles.statCard}>
          <span className={styles.statIcon}>🎯</span>
          <div>
            <div className={styles.statVal}>{dailyGoalProgress}/{dailyGoalTarget}</div>
            <div className={styles.statLabel}>Meta diária</div>
            <ProgressBar value={dailyPct} color="green" size="sm" />
          </div>
        </div>

        <div className={styles.statCard}>
          <span className={styles.statIcon}>🏆</span>
          <div>
            <div className={styles.statVal}>{unlockedAchievements.length}</div>
            <div className={styles.statLabel}>Conquistas</div>
          </div>
        </div>
      </div>

      {/* Content grid */}
      <div className={styles.grid}>
        {/* Reviews */}
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>📚 Revisões</h3>
          {dueReviews > 0 ? (
            <>
              <p className={styles.cardText}>
                <strong style={{ color: 'var(--accent-orange)' }}>{dueReviews}</strong> revisão(ões) pendente(s) para hoje.
              </p>
              <Button variant="outline" size="sm" onClick={() => navigate('/revisao')} style={{ marginTop: 12 }}>
                Revisar agora
              </Button>
            </>
          ) : (
            <p className={styles.cardText} style={{ color: 'var(--text-muted)' }}>Nenhuma revisão pendente. ✅</p>
          )}
          {wrongReviews > 0 && (
            <p className={styles.cardText} style={{ marginTop: 8 }}>
              <strong style={{ color: 'var(--accent-red)' }}>{wrongReviews}</strong> questão(ões) com erro para reforçar.
            </p>
          )}
        </div>

        {/* Objective */}
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>🎯 Objetivo</h3>
          {objective ? (
            <div className={styles.objectiveInfo}>
              <div className={styles.objectiveExam}>{objective.exam}</div>
              <div className={styles.objectiveSub}>{objective.area}</div>
              {objective.institution && <div className={styles.objectiveSub}>{objective.institution}</div>}
              {objective.program && <div className={styles.objectiveSub}>{objective.program}</div>}
              <div className={styles.objectiveYear}>Meta: {objective.targetYear}</div>
            </div>
          ) : (
            <>
              <p className={styles.cardText} style={{ color: 'var(--text-muted)' }}>Nenhum objetivo definido.</p>
              <Button variant="outline" size="sm" onClick={() => navigate('/objetivo')} style={{ marginTop: 12 }}>
                Definir objetivo
              </Button>
            </>
          )}
        </div>

        {/* Combo */}
        {combo >= 3 && (
          <div className={styles.card} style={{ borderColor: 'var(--accent-orange)' }}>
            <h3 className={styles.cardTitle}>🔥 Combo Ativo</h3>
            <div className={styles.comboDisplay}>
              x{combo >= 10 ? 5 : combo >= 5 ? 3 : 2}
            </div>
            <p className={styles.cardText}>{combo} acertos consecutivos</p>
          </div>
        )}

        {/* Quick links */}
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Acesso rápido</h3>
          <div className={styles.quickLinks}>
            <button className={styles.quickLink} onClick={() => navigate('/simulados')}>📝 Novo Simulado</button>
            <button className={styles.quickLink} onClick={() => navigate('/revisao')}>🔄 Revisão</button>
            <button className={styles.quickLink} onClick={() => navigate('/desempenho')}>📊 Desempenho</button>
            <button className={styles.quickLink} onClick={() => navigate('/conquistas')}>🏆 Conquistas</button>
          </div>
        </div>
      </div>
    </div>
  );
}
