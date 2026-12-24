function Results({
  nickname,
  score,
  totalQuestions,
  onPlayAgain,
  onShowLeaderboard,
}) {
  const hasScore = Number.isInteger(score) && Number.isInteger(totalQuestions);
  const percentage = hasScore ? Math.round((score / totalQuestions) * 100) : 0;
  const message = !hasScore
    ? 'Your results will appear here after the quiz is connected.'
    : score === totalQuestions
      ? 'A perfect score! Santa is seriously impressed.'
      : score >= totalQuestions / 2
        ? 'Well played! You know your Christmas classics.'
        : 'Good effort! There is always time for another round.';

  return (
    <section className="panel result-panel">
      <div className="result-sparkle" aria-hidden="true">✦</div>
      <span className="result-icon" aria-hidden="true">🎄</span>
      <p className="panel-kicker">That’s a wrap, {nickname}!</p>
      <h1>Your festive finish</h1>
      <p className="result-message">{message}</p>
      <div className="score-display" aria-label={hasScore ? `Score: ${score} out of ${totalQuestions}` : 'Score not available'}>
        {hasScore ? (
          <>
            <strong>{score}<span>/{totalQuestions}</span></strong>
            <span className="score-caption">correct answers</span>
          </>
        ) : (
          <span className="score-pending">Score coming soon</span>
        )}
      </div>
      {hasScore && <p className="score-percent">{percentage}% holiday spirit</p>}
      <div className="result-actions">
        <button className="button button-primary" type="button" onClick={onPlayAgain}>
          Play again <span aria-hidden="true">→</span>
        </button>
        <button className="button button-secondary" type="button" onClick={onShowLeaderboard}>
          View leaderboard
        </button>
      </div>
    </section>
  );
}

export default Results;
