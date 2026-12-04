import { useNavigate } from 'react-router-dom';
import { useAppSelector } from '../hooks/useStore';
import { Button } from '../components/ui';
import styles from './RevisaoPage.module.css';

export function RevisaoPage() {
  const navigate = useNavigate();
  const queue = useAppSelector((s) => s.review.queue);

  const now = new Date();
  const due = queue.filter((r) => new Date(r.nextReviewAt) <= now);
  const upcoming = queue.filter((r) => new Date(r.nextReviewAt) > now);
  const wrong = queue.filter((r) => r.lastResult === 'wrong');

  function formatDate(iso: string) {
    const d = new Date(iso);
    const diff = Math.ceil((d.getTime() - now.getTime()) / 86400000);
    if (diff <= 0) return 'Hoje';
    if (diff === 1) return 'Amanhã';
    return `Em ${diff} dias`;
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Revisão Inteligente</h1>
          <p className={styles.sub}>Baseada no seu desempenho com espaçamento progressivo</p>
        </div>
      </div>

      <div className={styles.summary}>
        <div className={styles.summaryCard} style={{ borderColor: due.length > 0 ? 'var(--accent-orange)' : 'var(--border)' }}>
          <span className={styles.summaryVal} style={{ color: 'var(--accent-orange)' }}>{due.length}</span>
          <span className={styles.summaryLabel}>Para hoje</span>
        </div>
        <div className={styles.summaryCard}>
          <span className={styles.summaryVal} style={{ color: 'var(--accent-red)' }}>{wrong.length}</span>
          <span className={styles.summaryLabel}>Com erro</span>
        </div>
        <div className={styles.summaryCard}>
          <span className={styles.summaryVal} style={{ color: 'var(--accent-blue)' }}>{upcoming.length}</span>
          <span className={styles.summaryLabel}>Agendadas</span>
        </div>
        <div className={styles.summaryCard}>
          <span className={styles.summaryVal}>{queue.length}</span>
          <span className={styles.summaryLabel}>Total na fila</span>
        </div>
      </div>

      {due.length > 0 && (
        <section>
          <h2 className={styles.sectionTitle}>📚 Revisões de hoje ({due.length})</h2>
          <div className={styles.list}>
            {due.map((item) => (
              <div key={item.questionId} className={`${styles.item} ${item.lastResult === 'wrong' ? styles.itemWrong : styles.itemCorrect}`}>
                <div className={styles.itemMeta}>
                  <span className={styles.itemSubject}>{item.question.subject}</span>
                  <span className={`${styles.itemBadge} ${item.lastResult === 'wrong' ? styles.badgeWrong : styles.badgeCorrect}`}>
                    {item.lastResult === 'wrong' ? 'Errou' : 'Acertou'}
                  </span>
                </div>
                <p className={styles.itemText}>{item.question.text.slice(0, 120)}...</p>
                <div className={styles.itemFooter}>
                  <span className={styles.itemInterval}>Intervalo: {item.interval}d · Rep: {item.repetitions}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {upcoming.length > 0 && (
        <section>
          <h2 className={styles.sectionTitle}>🗓️ Próximas revisões</h2>
          <div className={styles.list}>
            {upcoming.slice(0, 10).map((item) => (
              <div key={item.questionId} className={styles.item}>
                <div className={styles.itemMeta}>
                  <span className={styles.itemSubject}>{item.question.subject}</span>
                  <span className={styles.itemDate}>{formatDate(item.nextReviewAt)}</span>
                </div>
                <p className={styles.itemText}>{item.question.text.slice(0, 100)}...</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {queue.length === 0 && (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>✅</div>
          <h3>Nenhuma revisão pendente</h3>
          <p>Complete simulados para popular a fila de revisão.</p>
          <Button onClick={() => navigate('/simulados')}>Fazer Simulado</Button>
        </div>
      )}

      <div className={styles.legend}>
        <h4 className={styles.legendTitle}>Como funciona o espaçamento</h4>
        <div className={styles.legendGrid}>
          <div className={styles.legendItem}><span className={styles.legendBadge} style={{ background: 'rgba(239,68,68,0.15)', color: 'var(--accent-red)' }}>Erro</span><span>Revisar amanhã</span></div>
          <div className={styles.legendItem}><span className={styles.legendBadge} style={{ background: 'rgba(16,185,129,0.15)', color: 'var(--accent-green)' }}>1º acerto</span><span>Revisar em 3 dias</span></div>
          <div className={styles.legendItem}><span className={styles.legendBadge} style={{ background: 'rgba(59,130,246,0.15)', color: 'var(--accent-blue)' }}>2º acerto</span><span>Revisar em 7 dias</span></div>
          <div className={styles.legendItem}><span className={styles.legendBadge} style={{ background: 'rgba(139,92,246,0.15)', color: 'var(--accent-purple)' }}>3º acerto</span><span>Revisar em 14 dias</span></div>
          <div className={styles.legendItem}><span className={styles.legendBadge} style={{ background: 'rgba(245,158,11,0.15)', color: 'var(--accent-orange)' }}>4º acerto</span><span>Revisar em 30 dias</span></div>
        </div>
      </div>
    </div>
  );
}
