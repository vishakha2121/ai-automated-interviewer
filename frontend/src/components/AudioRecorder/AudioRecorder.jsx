import React from "react";

export default function AudioRecorder() {
  const startAudio = async () => {
    await navigator.mediaDevices.getUserMedia({ audio: true });
    alert("Audio capture started");
  };

  return <button onClick={startAudio}>Start Audio</button>;
}
