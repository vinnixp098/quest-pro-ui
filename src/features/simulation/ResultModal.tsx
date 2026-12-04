import { useNavigate } from 'react-router-dom';
import { Modal, Button } from '../../components/ui';
import { useAppDispatch } from '../../hooks/useStore';
import { clearSimulation } from '../../store/slices/simulationSlice';
import type { Question } from '../../types';
import styles from './ResultModal.module.css';

interface Props {
  open: boolean;
  onClose: () => void;
  correct: number;
  wrong: number;
  percent: number;
  questions: Question[];
}

export function ResultModal({ open, onClose, correct, wrong, percent, questions }: Props) {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const byDiscipline = questions.reduce<Record<string, { correct: number; total: number }>>((acc, q) => {
    const key = q.discipline ?? q.subject ?? 'Geral';
    if (!acc[key]) acc[key] = { correct: 0, total: 0 };
    acc[key].total++;
    if (q.userAnswer === q.correctAnswer) acc[key].correct++;
    return acc;
  }, {});

  const scoreColor = percent >= 70 ? 'var(--accent-green)' : percent >= 50 ? 'var(--accent-orange)' : 'var(--accent-red)';

  function handleRetry() {
    dispatch(clearSimulation());
    onClose();
    navigate('/simulados');
  }

  return (
    <Modal open={open} onClose={onClose} title="Resultado do Simulado" subtitle="Veja seu desempenho">
      <div className={styles.score} style={{ color: scoreColor }}>
        {percent}%
        <span className={styles.scoreLabel}>de aproveitamento</span>
      </div>

      <div className={styles.details}>
        <div className={styles.detail}>
          <span className={styles.detailVal} style={{ color: 'var(--accent-green)' }}>{correct}</span>
          <span className={styles.detailLabel}>Acertos</span>
        </div>
        <div className={styles.detail}>
          <span className={styles.detailVal} style={{ color: 'var(--accent-red)' }}>{wrong}</span>
          <span className={styles.detailLabel}>Erros</span>
        </div>
        <div className={styles.detail}>
          <span className={styles.detailVal}>{questions.length}</span>
          <span className={styles.detailLabel}>Total</span>
        </div>
      </div>

      {Object.keys(byDiscipline).length > 1 && (
        <div className={styles.disciplines}>
          <h4 className={styles.disciplinesTitle}>Por disciplina</h4>
          {Object.entries(byDiscipline).map(([disc, data]) => {
            const pct = Math.round((data.correct / data.total) * 100);
            return (
              <div key={disc} className={styles.discRow}>
                <span className={styles.discName}>{disc}</span>
                <span className={styles.discStat}>{data.correct}/{data.total}</span>
                <span className={styles.discPct} style={{ color: pct >= 70 ? 'var(--accent-green)' : pct >= 50 ? 'var(--accent-orange)' : 'var(--accent-red)' }}>
                  {pct}%
                </span>
              </div>
            );
          })}
        </div>
      )}

      <div className={styles.recommendations}>
        {percent >= 70 && <p className={styles.rec}>✅ Bom desempenho! Continue praticando para consolidar.</p>}
        {percent < 70 && percent >= 50 && <p className={styles.rec}>⚠️ Desempenho regular. Revise os temas com mais erros.</p>}
        {percent < 50 && <p className={styles.rec}>❌ Desempenho abaixo do esperado. Foque na revisão das questões erradas.</p>}
        {wrong > 0 && <p className={styles.rec}>📚 {wrong} questão(ões) adicionada(s) à fila de revisão.</p>}
      </div>

      <div className={styles.actions}>
        <Button onClick={handleRetry}>Novo Simulado</Button>
        <Button variant="outline" onClick={() => navigate('/revisao')}>Ver Revisões</Button>
        <Button variant="ghost" onClick={onClose}>Fechar</Button>
      </div>
    </Modal>
  );
}
