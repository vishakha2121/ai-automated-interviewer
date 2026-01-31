import React from "react";
import { useInterview } from "../../hooks/useInterview";

export default function ScoreCard() {
  const { score, loading } = useInterview();

  return (
    <div
      style={{
        background: "#ecfdf5",
        padding: "16px",
        borderRadius: "12px",
        marginTop: "20px",
        border: "1px solid #86efac"
      }}
    >
      <h3 style={{ marginBottom: "10px" }}>📊 Evaluation Result</h3>

      <pre
        style={{
          whiteSpace: "pre-wrap",
          fontFamily: "inherit",
          lineHeight: "1.6"
        }}
      >
        {loading
          ? "⏳ Evaluating your answer..."
          : score || "Not evaluated yet"}
      </pre>
    </div>
  );
}
