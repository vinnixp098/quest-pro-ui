import { useState } from 'react';
import type { Question } from '../../types';
import styles from './QuestionCard.module.css';

interface Props {
  question: Question;
  index: number;
  isCorrected: boolean;
  onAnswer: (index: number, letter: string) => void;
  xpFeedback?: { xp: number; multiplier: number } | null;
}

export function QuestionCard({ question, index, isCorrected, onAnswer, xpFeedback }: Props) {
  const [showFeedback, setShowFeedback] = useState(false);

  function handleSelect(letter: string) {
    if (isCorrected || question.userAnswer) return;
    onAnswer(index, letter);
    if (xpFeedback) {
      setShowFeedback(true);
      setTimeout(() => setShowFeedback(false), 1800);
    }
  }

  const cardClass = [
    styles.card,
    isCorrected && question.userAnswer === question.correctAnswer ? styles.correct : '',
    isCorrected && question.userAnswer && question.userAnswer !== question.correctAnswer ? styles.wrong : '',
  ].filter(Boolean).join(' ');

  return (
    <div className={cardClass} id={`q-card-${index}`}>
      <div className={styles.meta}>
        <span className={styles.number}>Questão {question.id}</span>
        {question.subject && <span className={styles.subject}>{question.subject}</span>}
        {question.difficulty && (
          <span className={`${styles.difficulty} ${styles[question.difficulty]}`}>
            {question.difficulty === 'easy' ? 'Fácil' : question.difficulty === 'hard' ? 'Difícil' : 'Médio'}
          </span>
        )}
      </div>

      <p className={styles.text}>{question.text}</p>

      <div className={styles.options}>
        {question.options.map((opt) => {
          const isSelected = question.userAnswer === opt.letter;
          const isCorrect = isCorrected && opt.letter === question.correctAnswer;
          const isWrong = isCorrected && isSelected && opt.letter !== question.correctAnswer;

          const optClass = [
            styles.option,
            isSelected && !isCorrected ? styles.selected : '',
            isCorrect ? styles.correctOpt : '',
            isWrong ? styles.wrongOpt : '',
          ].filter(Boolean).join(' ');

          return (
            <div key={opt.letter} className={optClass} onClick={() => handleSelect(opt.letter)}>
              <span className={styles.letter}>{opt.letter}</span>
              <span className={styles.optText}>{opt.text}</span>
            </div>
          );
        })}
      </div>

      {isCorrected && question.explanation && (
        <div className={styles.explanation}>
          <span className={styles.expTitle}>Explicação</span>
          <p className={styles.expText}>{question.explanation}</p>
        </div>
      )}

      {showFeedback && xpFeedback && (
        <div className={styles.xpFeedback}>
          +{xpFeedback.xp} XP
          {xpFeedback.multiplier > 1 && <span className={styles.combo}>🔥 x{xpFeedback.multiplier}</span>}
        </div>
      )}
    </div>
  );
}
