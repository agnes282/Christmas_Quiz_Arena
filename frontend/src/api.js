const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

async function request(path, options = {}) {
  let response;

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });
  } catch (error) {
    throw new Error('Could not reach the quiz server. Check that the backend is running.');
  }

  let payload;
  try {
    payload = await response.json();
  } catch (error) {
    throw new Error('The quiz server returned an invalid response.');
  }

  if (!response.ok) {
    throw new Error(payload.error || `The request failed with status ${response.status}.`);
  }

  return payload;
}

export async function fetchQuizQuestions() {
  const payload = await request('/quiz/questions');
  return payload.questions;
}

export async function submitQuiz(nickname, answers) {
  return request('/quiz/submit', {
    method: 'POST',
    body: JSON.stringify({ nickname, answers }),
  });
}

export async function fetchLeaderboard() {
  const payload = await request('/scores/leaderboard');
  return payload.leaderboard;
}
