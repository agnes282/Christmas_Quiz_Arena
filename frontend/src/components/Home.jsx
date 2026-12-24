import { useState } from 'react';

function Home({ onStart, onShowLeaderboard }) {
  const [nickname, setNickname] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const trimmedNickname = nickname.trim();

    if (trimmedNickname.length < 2 || trimmedNickname.length > 20) {
      setError('Your nickname needs to be between 2 and 20 characters.');
      return;
    }

    if (!/^[\p{L}\p{N} _-]+$/u.test(trimmedNickname)) {
      setError('Use letters, numbers, spaces, hyphens, or underscores.');
      return;
    }

    setError('');
    onStart(trimmedNickname);
  }

  return (
    <div className="home-layout">
      <div className="home-copy">
        <p className="eyebrow"><span aria-hidden="true">✦</span> A little festive fun</p>
        <h1>
          The most
          <span className="title-highlight"> wonderful quiz</span>
          of the year.
        </h1>
        <p className="intro">
          Get cozy, test your Christmas knowledge, and see if you can sleigh your way
          to the top of the leaderboard.
        </p>
        <div className="festive-note">
          <span aria-hidden="true">🎄</span>
          <span>10 questions · 4 choices · all holiday spirit</span>
        </div>
      </div>

      <section className="panel start-panel" aria-labelledby="start-heading">
        <div className="panel-decoration" aria-hidden="true">✦</div>
        <p className="panel-kicker">Ready, player one?</p>
        <h2 id="start-heading">Join the fun</h2>
        <p className="panel-description">Choose a nickname to get your quiz started.</p>
        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="nickname">Your nickname</label>
          <input
            id="nickname"
            name="nickname"
            type="text"
            value={nickname}
            onChange={(event) => {
              setNickname(event.target.value);
              setError('');
            }}
            placeholder="e.g. HollyJolly"
            maxLength={20}
            autoComplete="nickname"
            aria-describedby={error ? 'nickname-error' : 'nickname-hint'}
          />
          {error ? (
            <p className="form-message error-message" id="nickname-error" role="alert">
              {error}
            </p>
          ) : (
            <p className="form-hint" id="nickname-hint">2–20 characters</p>
          )}
          <button className="button button-primary button-full" type="submit">
            Start the quiz <span aria-hidden="true">→</span>
          </button>
        </form>
        <div className="panel-divider"><span>or</span></div>
        <button
          className="button button-secondary button-full"
          type="button"
          onClick={onShowLeaderboard}
        >
          <span aria-hidden="true">🏆</span> View leaderboard
        </button>
      </section>
    </div>
  );
}

export default Home;
