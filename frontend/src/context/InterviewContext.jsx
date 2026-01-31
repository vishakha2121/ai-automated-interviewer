import React, { createContext, useState } from "react";
import { askQuestion, evaluateAnswer } from "../services/api";

export const InterviewContext = createContext(null);

export function InterviewProvider({ children }) {
  const [question, setQuestion] = useState("");
  const [score, setScore] = useState("");
  const [loading, setLoading] = useState(false);

  const getQuestion = async () => {
    try {
      setLoading(true);
      const res = await askQuestion("Sample MERN project with JWT auth");
      setQuestion(res.text || res.question || JSON.stringify(res));
    } catch (err) {
      console.error(err);
      setQuestion("❌ Failed to get question");
    } finally {
      setLoading(false);
    }
  };

  const finishInterview = async () => {
    try {
      setLoading(true);
      const res = await evaluateAnswer("I used JWT with refresh tokens");
      setScore(res.text || res.score || JSON.stringify(res));
    } catch (err) {
      console.error(err);
      setScore("❌ Evaluation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <InterviewContext.Provider
      value={{
        question,
        score,
        loading,
        getQuestion,
        finishInterview
      }}
    >
      {children}
    </InterviewContext.Provider>
  );
}
