function Leaderboard({ entries, loading, error, onRetry, onBack }) {
  return (
    <section className="panel leaderboard-panel">
      <div className="leaderboard-heading">
        <div>
          <p className="panel-kicker">The season’s best</p>
          <h1>Leaderboard</h1>
        </div>
        <span className="trophy-icon" aria-hidden="true">🏆</span>
      </div>

      {loading ? (
        <div className="state-inline" role="status">
          <span className="spinner" aria-hidden="true" />
          <span>Finding the top players…</span>
        </div>
      ) : error ? (
        <div className="leaderboard-message" role="alert">
          <p className="error-message">{error}</p>
          <button className="button button-secondary" type="button" onClick={onRetry}>
            Try again
          </button>
        </div>
      ) : entries.length === 0 ? (
        <div className="leaderboard-empty">
          <span aria-hidden="true">✨</span>
          <h2>It’s a fresh start!</h2>
          <p>No scores have been recorded yet. Be the first to play.</p>
        </div>
      ) : (
        <ol className="leaderboard-list">
          {entries.map((entry, index) => (
            <li className="leaderboard-row" key={entry.id || `${entry.nickname}-${index}`}>
              <span className={`rank rank-${index + 1}`}>{index + 1}</span>
              <span className="leader-name">{entry.nickname}</span>
              <strong className="leader-score">
                {entry.score}<span>/{entry.totalQuestions}</span>
              </strong>
            </li>
          ))}
        </ol>
      )}

      <button className="button button-secondary leaderboard-back" type="button" onClick={onBack}>
        <span aria-hidden="true">←</span> Back to home
      </button>
    </section>
  );
}

export default Leaderboard;
