import { useEffect, useState } from 'react';

const QUESTION_SECONDS = 20;

function Quiz({
  nickname,
  questions,
  onComplete,
  onBack,
  onRetry,
  loading,
  error,
  submitting,
  submissionError,
}) {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [secondsLeft, setSecondsLeft] = useState(QUESTION_SECONDS);

  useEffect(() => {
    if (loading || submitting || error || questions.length === 0) return undefined;

    setSecondsLeft(QUESTION_SECONDS);
    const timerId = window.setInterval(() => {
      setSecondsLeft((seconds) => Math.max(0, seconds - 1));
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [questionIndex, loading, submitting, error, questions.length]);

  useEffect(() => {
    if (secondsLeft !== 0 || !questions[questionIndex]) return;
    moveToNextQuestion(selectedAnswer);
  }, [secondsLeft]);

  function moveToNextQuestion(answerIndex) {
    const answer = {
      questionId: questions[questionIndex].id,
      answerIndex,
    };
    const updatedAnswers = [...answers, answer];

    if (questionIndex === questions.length - 1) {
      onComplete(updatedAnswers);
      return;
    }

    setAnswers(updatedAnswers);
    setSelectedAnswer(null);
    setQuestionIndex((index) => index + 1);
  }

  if (loading || submitting) {
    return (
      <div className="panel state-panel" role="status">
        <span className="spinner" aria-hidden="true" />
        <h2>{submitting ? 'Checking your score…' : 'Gathering the Christmas questions…'}</h2>
      </div>
    );
  }

  if (error || questions.length === 0) {
    return (
      <div className="panel state-panel">
        <span className="state-icon" aria-hidden="true">🎁</span>
        <h2>Almost ready!</h2>
        <p className="panel-description">{error || 'No quiz questions are available right now.'}</p>
        {onRetry && (
          <button className="button button-primary" type="button" onClick={onRetry}>
            Try again
          </button>
        )}
        <button className="button button-secondary" type="button" onClick={onBack}>
          Back to home
        </button>
      </div>
    );
  }

  const question = questions[questionIndex];
  const progress = ((questionIndex + 1) / questions.length) * 100;
  const timerPercent = (secondsLeft / QUESTION_SECONDS) * 100;

  return (
    <section className="panel quiz-panel" aria-labelledby="question-text">
      <div className="quiz-topline">
        <span className="quiz-player">Playing as <strong>{nickname}</strong></span>
        <span className={`timer ${secondsLeft <= 5 ? 'timer-urgent' : ''}`} role="timer">
          <span aria-hidden="true">◷</span> {secondsLeft}s
        </span>
      </div>
      <div className="progress-track" aria-label={`Question ${questionIndex + 1} of ${questions.length}`}>
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>
      <div className="question-count">QUESTION {String(questionIndex + 1).padStart(2, '0')} / {questions.length}</div>
      <h1 id="question-text" className="question-title">{question.text}</h1>
      {submissionError && (
        <p className="form-message error-message" role="alert">{submissionError} You can retry your final submission.</p>
      )}
      <div className="answer-list">
        {question.options.map((option, index) => (
          <button
            className={`answer-option ${selectedAnswer === index ? 'answer-selected' : ''}`}
            key={`${question.id}-${index}`}
            type="button"
            aria-pressed={selectedAnswer === index}
            onClick={() => setSelectedAnswer(index)}
          >
            <span className="answer-letter">{String.fromCharCode(65 + index)}</span>
            <span>{option}</span>
          </button>
        ))}
      </div>
      <div className="quiz-footer">
        <span className="timer-track" aria-hidden="true">
          <span style={{ width: `${timerPercent}%` }} />
        </span>
        <button
          className="button button-primary"
          type="button"
          disabled={selectedAnswer === null && !submissionError}
          onClick={() => moveToNextQuestion(selectedAnswer)}
        >
          {questionIndex === questions.length - 1 ? 'Finish quiz' : 'Next question'}
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  );
}

export default Quiz;
