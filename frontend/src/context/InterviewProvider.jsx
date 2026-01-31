import React from "react";
import { useState } from "react";
import { InterviewContext } from "./InterviewContext";

export function InterviewProvider({ children }) {
  const [transcript, setTranscript] = useState("");
  const [question, setQuestion] = useState("");
  const [score, setScore] = useState(null);

  return (
    <InterviewContext.Provider
      value={{
        transcript,
        setTranscript,
        question,
        setQuestion,
        score,
        setScore
      }}
    >
      {children}
    </InterviewContext.Provider>
  );
}
