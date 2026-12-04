import { useAppSelector, useAppDispatch } from '../../hooks/useStore';
import { setPage, answerQuestion, correctSimulation } from '../../store/slices/simulationSlice';
import { addXP, incrementCombo, resetCombo, updateStreak, incrementDailyGoal } from '../../store/slices/gamificationSlice';
import { addToReview } from '../../store/slices/reviewSlice';
import { QuestionCard } from './QuestionCard';
import { Button, ProgressBar } from '../../components/ui';
import { ResultModal } from './ResultModal';
import { useState, useCallback } from 'react';
import styles from './SimulationRunner.module.css';

const PER_PAGE = 5;

export function SimulationRunner() {
  const dispatch = useAppDispatch();
  const { current, currentPage, isCorrected } = useAppSelector((s) => s.simulation);
  const combo = useAppSelector((s) => s.gamification.combo);
  const [showResult, setShowResult] = useState(false);
  const [lastFeedback, setLastFeedback] = useState<Record<number, { xp: number; multiplier: number }>>({});

  const questions = current?.questions ?? [];
  const totalPages = Math.ceil(questions.length / PER_PAGE);
  const pageQuestions = questions.slice(currentPage * PER_PAGE, (currentPage + 1) * PER_PAGE);
  const answered = questions.filter((q) => q.userAnswer != null).length;
  const progress = questions.length ? (answered / questions.length) * 100 : 0;

  const handleAnswer = useCallback((globalIndex: number, letter: string) => {
    const question = questions[globalIndex];
    if (!question || question.userAnswer) return;

    dispatch(answerQuestion({ questionIndex: globalIndex, answer: letter }));

    const isCorrect = letter === question.correctAnswer;
    const isDifficult = question.difficulty === 'hard';
    const multiplier = combo >= 10 ? 5 : combo >= 5 ? 3 : combo >= 3 ? 2 : 1;
    let xp = 10;
    if (isCorrect) {
      xp += isDifficult ? 20 : 10;
      xp *= multiplier;
      dispatch(incrementCombo());
    } else {
      dispatch(resetCombo());
    }

    dispatch(addXP(xp));
    dispatch(updateStreak());
    dispatch(incrementDailyGoal());
    dispatch(addToReview({ question, result: isCorrect ? 'correct' : 'wrong' }));

    setLastFeedback((prev) => ({ ...prev, [globalIndex]: { xp, multiplier } }));
    setTimeout(() => setLastFeedback((prev) => { const n = { ...prev }; delete n[globalIndex]; return n; }), 2000);
  }, [dispatch, questions, combo]);

  function handleCorrect() {
    dispatch(correctSimulation());
    dispatch(addXP(50));
    setShowResult(true);
  }

  if (!current) return null;

  const correct = isCorrected ? questions.filter((q) => q.userAnswer === q.correctAnswer).length : 0;
  const wrong = isCorrected ? questions.filter((q) => q.userAnswer && q.userAnswer !== q.correctAnswer).length : 0;
  const percent = questions.length ? Math.round((correct / questions.length) * 100) : 0;

  return (
    <div className={styles.runner}>
      <aside className={styles.sidebar}>
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Progresso</h3>
          <div className={styles.statsGrid}>
            <div className={styles.stat}>
              <span className={styles.statVal} style={{ color: 'var(--accent-green)' }}>
                {isCorrected ? correct : answered}
              </span>
              <span className={styles.statLabel}>{isCorrected ? 'Acertos' : 'Respondidas'}</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statVal} style={{ color: 'var(--accent-red)' }}>
                {isCorrected ? wrong : questions.length - answered}
              </span>
              <span className={styles.statLabel}>{isCorrected ? 'Erros' : 'Restantes'}</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statVal} style={{ color: 'var(--accent-blue)' }}>
                {isCorrected ? `${percent}%` : `${questions.length}`}
              </span>
              <span className={styles.statLabel}>{isCorrected ? 'Aproveit.' : 'Total'}</span>
            </div>
          </div>
          <div className={styles.progressWrap}>
            <ProgressBar value={progress} />
            <div className={styles.progressText}>
              <span>{answered} respondidas</span>
              <span>Total: {questions.length}</span>
            </div>
          </div>
        </div>

        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Navegação</h3>
          <div className={styles.navGrid}>
            {Array.from({ length: totalPages }).map((_, p) => {
              const start = p * PER_PAGE;
              const end = Math.min(start + PER_PAGE, questions.length);
              const allAnswered = questions.slice(start, end).every((q) => q.userAnswer);
              return (
                <button
                  key={p}
                  className={`${styles.navBtn} ${p === currentPage ? styles.navActive : ''} ${allAnswered ? styles.navDone : ''}`}
                  onClick={() => dispatch(setPage(p))}
                >
                  {start + 1}–{end}
                </button>
              );
            })}
          </div>
        </div>

        {!isCorrected && (
          <Button onClick={handleCorrect} style={{ width: '100%' }}>
            Finalizar e Corrigir
          </Button>
        )}
        {isCorrected && (
          <Button variant="secondary" onClick={() => setShowResult(true)} style={{ width: '100%' }}>
            Ver Resultado
          </Button>
        )}
      </aside>

      <div className={styles.content}>
        <div className={styles.questionsHeader}>
          <h2 className={styles.title}>{current.config.theme || 'Simulado'}</h2>
          <span className={styles.meta}>{questions.length} questões · {current.config.examBoard}</span>
        </div>

        {pageQuestions.map((q, pageIdx) => {
          const globalIndex = currentPage * PER_PAGE + pageIdx;
          return (
            <QuestionCard
              key={q.id}
              question={q}
              index={globalIndex}
              isCorrected={isCorrected}
              onAnswer={handleAnswer}
              xpFeedback={lastFeedback[globalIndex] ?? null}
            />
          );
        })}

        <div className={styles.pagination}>
          <Button variant="outline" disabled={currentPage === 0} onClick={() => dispatch(setPage(currentPage - 1))}>
            ← Anterior
          </Button>
          <span className={styles.pageInfo}>
            Página {currentPage + 1} de {totalPages} · {currentPage * PER_PAGE + 1}–{Math.min((currentPage + 1) * PER_PAGE, questions.length)} de {questions.length}
          </span>
          <Button variant="outline" disabled={currentPage >= totalPages - 1} onClick={() => dispatch(setPage(currentPage + 1))}>
            Próxima →
          </Button>
        </div>
      </div>

      <ResultModal
        open={showResult}
        onClose={() => setShowResult(false)}
        correct={correct}
        wrong={wrong}
        percent={percent}
        questions={questions}
      />
    </div>
  );
}
