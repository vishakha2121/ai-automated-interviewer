import React from "react";
import { useInterview } from "../../hooks/useInterview";

export default function InterviewControls() {
  const { getQuestion, finishInterview, loading } = useInterview();

  return (
    <div style={{ display: "flex", gap: "12px", marginTop: 20 }}>
      <button style={btnPrimary} onClick={getQuestion} disabled={loading}>
        {loading ? "Thinking..." : "Ask AI Question"}
      </button>

      <button style={btnSuccess} onClick={finishInterview} disabled={loading}>
        {loading ? "Evaluating..." : "Finish & Evaluate"}
      </button>
    </div>
  );
}

const btnPrimary = {
  flex: 1,
  padding: "12px",
  background: "#2563eb",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer"
};

const btnSuccess = {
  flex: 1,
  padding: "12px",
  background: "#16a34a",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer"
};
