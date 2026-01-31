
import React from "react";
export default function ScreenRecorder() {
  const startScreen = async () => {
    await navigator.mediaDevices.getDisplayMedia({ video: true });
    alert("Screen capture started");
  };

  return <button onClick={startScreen}>Start Screen</button>;
}
