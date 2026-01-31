const BASE = "http://localhost:8000";

export async function startInterview(sessionId) {
  const res = await fetch(`${BASE}/interview/start?session_id=${sessionId}`, {
    method: "POST"
  });
  return res.json();
}

export async function askQuestion(context) {
  const res = await fetch(`${BASE}/question/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ context })
  });

  if (!res.ok) {
    throw new Error("Failed to ask question");
  }

  return res.json();
}

export async function evaluateAnswer(answer) {
  const res = await fetch(`${BASE}/evaluation/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ answer })
  });

  if (!res.ok) {
    throw new Error("Failed to evaluate answer");
  }

  return res.json();
}
