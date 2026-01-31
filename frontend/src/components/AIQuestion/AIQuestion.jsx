import React from "react";
import { useInterview } from "../../hooks/useInterview";

export default function AIQuestion() {
  const { question, loading } = useInterview();

  return (
    <div
      style={{
        background: "#eef2ff",
        padding: "16px",
        borderRadius: "12px",
        marginBottom: "16px",
        border: "1px solid #c7d2fe"
      }}
    >
      <h4 style={{ marginBottom: "8px" }}>🤖 AI Question</h4>

      <p style={{ lineHeight: "1.6" }}>
        {loading
          ? "⏳ Generating question..."
          : question || "Waiting for question..."}
      </p>
    </div>
  );
}
