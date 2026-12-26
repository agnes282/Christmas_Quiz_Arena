import { useState } from 'react';
import Home from './components/Home.jsx';
import Quiz from './components/Quiz.jsx';
import Results from './components/Results.jsx';
import Leaderboard from './components/Leaderboard.jsx';
import { fetchLeaderboard, fetchQuizQuestions, submitQuiz } from './api.js';

function App() {
  const [page, setPage] = useState('home');
  const [nickname, setNickname] = useState('');
  const [questions, setQuestions] = useState([]);
  const [quizLoading, setQuizLoading] = useState(false);
  const [quizError, setQuizError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState('');
  const [result, setResult] = useState(null);
  const [leaderboard, setLeaderboard] = useState([]);
  const [leaderboardLoading, setLeaderboardLoading] = useState(false);
  const [leaderboardError, setLeaderboardError] = useState('');

  async function loadQuestions() {
    setQuizLoading(true);
    setQuizError('');
    setQuestions([]);

    try {
      const loadedQuestions = await fetchQuizQuestions();
      setQuestions(loadedQuestions);
    } catch (error) {
      setQuizError(error.message);
    } finally {
      setQuizLoading(false);
    }
  }

  async function startQuiz(playerNickname) {
    setNickname(playerNickname);
    setResult(null);
    setSubmissionError('');
    setPage('quiz');
    await loadQuestions();
  }

  async function finishQuiz(answers) {
    setSubmitting(true);
    setSubmissionError('');

    try {
      const response = await submitQuiz(nickname, answers);
      setResult(response.result);
      setPage('results');
    } catch (error) {
      setSubmissionError(error.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function loadLeaderboard() {
    setPage('leaderboard');
    setLeaderboardLoading(true);
    setLeaderboardError('');

    try {
      const entries = await fetchLeaderboard();
      setLeaderboard(entries);
    } catch (error) {
      setLeaderboardError(error.message);
    } finally {
      setLeaderboardLoading(false);
    }
  }

  function goHome() {
    setPage('home');
    setQuizError('');
    setSubmissionError('');
  }

  return (
    <main className="app-shell">
      <div className="snowfall" aria-hidden="true" />
      <header className="site-header">
        <button className="brand" type="button" onClick={goHome}>
          <span className="brand-icon" aria-hidden="true">✦</span>
          <span>🎄Christmas Quiz Arena 2K26🎄</span>
        </button>
        <button
          className="header-link"
          type="button"
          onClick={page === 'leaderboard' ? goHome : loadLeaderboard}
        >
          <span aria-hidden="true">🏆</span> Leaderboard
        </button>
      </header>

      <section className="page-content">
        {page === 'home' && (
          <Home onStart={startQuiz} onShowLeaderboard={loadLeaderboard} />
        )}
        {page === 'quiz' && (
          <Quiz
            nickname={nickname}
            questions={questions}
            onComplete={finishQuiz}
            onBack={goHome}
            onRetry={loadQuestions}
            loading={quizLoading}
            error={quizError}
            submitting={submitting}
            submissionError={submissionError}
          />
        )}
        {page === 'results' && (
          <Results
            nickname={result.nickname}
            score={result.score}
            totalQuestions={result.totalQuestions}
            onPlayAgain={goHome}
            onShowLeaderboard={loadLeaderboard}
          />
        )}
        {page === 'leaderboard' && (
          <Leaderboard
            entries={leaderboard}
            loading={leaderboardLoading}
            error={leaderboardError}
            onRetry={loadLeaderboard}
            onBack={goHome}
          />
        )}
      </section>

      <footer className="site-footer">
        <span>Made for a little extra Christmas cheer</span>
        <span aria-hidden="true">✦ ❄ ✦</span>
      </footer>
    </main>
  );
}

export default App;
