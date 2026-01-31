import React from "react";

import ScreenRecorder from "../components/ScreenRecorder/ScreenRecorder";
import AudioRecorder from "../components/AudioRecorder/AudioRecorder";
import LiveTranscript from "../components/LiveTranscript/LiveTranscript";
import AIQuestion from "../components/AIQuestion/AIQuestion";
import InterviewControls from "../components/InterviewControls/InterviewControls";
import ScoreCard from "../components/ScoreCard/ScoreCard";

export default function Interview() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f4f6fb",
        padding: "30px"
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: 30 }}>
        🎤 Live Interview
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "24px"
        }}
      >
        {/* LEFT PANEL */}
        <div style={cardStyle}>
          <h3>🎥 Presentation</h3>
          <ScreenRecorder />
          <AudioRecorder />

          <h3 style={{ marginTop: 20 }}>📝 Transcript</h3>
          <LiveTranscript />
        </div>

        {/* RIGHT PANEL */}
        <div style={cardStyle}>
          <AIQuestion />
          <InterviewControls />
          <ScoreCard />
        </div>
      </div>
    </div>
  );
}

const cardStyle = {
  background: "#fff",
  padding: "20px",
  borderRadius: "14px",
  boxShadow: "0 10px 20px rgba(0,0,0,0.08)"
};
