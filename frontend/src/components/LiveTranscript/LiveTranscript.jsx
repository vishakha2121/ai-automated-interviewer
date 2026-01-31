import React from "react";

import { useContext } from "react";
import { InterviewContext } from "../../context/InterviewContext";

export default function LiveTranscript() {
  const { transcript } = useContext(InterviewContext);
  return (
    <div>
      <h4>Transcript</h4>
      <p>{transcript || "Listening..."}</p>
    </div>
  );
}
