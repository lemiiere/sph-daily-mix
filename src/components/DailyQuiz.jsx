import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { DAILY_QUIZ } from '../data/quiz';
import { TOPIC_MAP } from '../data/stories';

export function DailyQuiz({ answers, onAnswer, onReset }) {
  const answeredCount = DAILY_QUIZ.filter((q) => answers[q.id] !== undefined).length;
  const score = DAILY_QUIZ.filter((q) => answers[q.id] === q.correctIndex).length;

  return (
    <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div className="panel-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <span className="mono-label" style={{ color: 'var(--lime)' }}>
            Daily Rapid Quiz (Demo)
          </span>
          <div className="display-font" style={{ fontSize: '1.2rem', fontWeight: 800, marginTop: 2 }}>
            {answeredCount === DAILY_QUIZ.length
              ? `Score: ${score} / ${DAILY_QUIZ.length}`
              : `${answeredCount} of ${DAILY_QUIZ.length} answered`}
          </div>
        </div>
        {answeredCount > 0 && (
          <button type="button" className="pill-btn" onClick={onReset} id="quiz-reset-btn">
            <RotateCcw size={13} /> Reset
          </button>
        )}
      </div>

      {DAILY_QUIZ.map((q, qIdx) => {
        const picked = answers[q.id];
        const hasPicked = picked !== undefined;
        const topic = TOPIC_MAP[q.category] || { color: '#C7F464' };

        return (
          <div key={q.id} className="panel-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span className="cat-text-tag" style={{ color: topic.color }}>
                Q{qIdx + 1} · {q.category}
              </span>
              <span className="demo-chip">SG Life</span>
            </div>
            <h3 className="display-font" style={{ fontSize: '1.08rem', lineHeight: 1.25, color: 'var(--cream)' }}>
              {q.prompt}
            </h3>

            <div className="interactive-options">
              {q.options.map((opt, idx) => {
                const selected = picked === idx;
                const isCorrect = idx === q.correctIndex;
                let cls = '';
                if (hasPicked) {
                  if (isCorrect) cls = 'option-btn--correct';
                  else if (selected) cls = 'option-btn--wrong';
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    className={`option-btn ${cls}`}
                    onClick={() => onAnswer(q.id, idx)}
                    id={`daily-quiz-${q.id}-${idx}`}
                  >
                    <span className="option-inner">
                      <span>{opt}</span>
                      {hasPicked && isCorrect && <CheckCircle2 size={17} color="#7BF0A6" style={{ flexShrink: 0 }} />}
                      {hasPicked && selected && !isCorrect && (
                        <XCircle size={17} color="#FF7A8A" style={{ flexShrink: 0 }} />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            {hasPicked && (
              <div className="explanation-box">
                <strong>{picked === q.correctIndex ? 'Sharp instinct!' : 'Everyday SG takeaway'}</strong>
                <span>{q.sgConnection}</span>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
