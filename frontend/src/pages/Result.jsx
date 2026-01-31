import React from "react";

import { useContext } from "react";
import { InterviewContext } from "../context/InterviewContext";

export default function Result() {
  const { score } = useContext(InterviewContext);
  return (
    <div style={{ padding: 40 }}>
      <h2>Final Result</h2>
      <p>Score: {score ?? "Pending"}</p>
    </div>
  );
}
