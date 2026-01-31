import React from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "40px",
          borderRadius: "16px",
          width: "420px",
          textAlign: "center",
          boxShadow: "0 20px 40px rgba(0,0,0,0.2)"
        }}
      >
        <h1 style={{ marginBottom: 12 }}>🤖 AI Automated Interviewer</h1>

        <p style={{ color: "#555", marginBottom: 30 }}>
          An AI system that conducts automated technical interviews based on
          project presentations.
        </p>

        <button
          onClick={() => navigate("/interview")}
          style={{
            padding: "14px 24px",
            fontSize: "16px",
            background: "#4f46e5",
            color: "#fff",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            width: "100%"
          }}
        >
          🚀 Start Interview
        </button>
      </div>
    </div>
  );
}
