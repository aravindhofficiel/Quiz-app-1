import React from "react";
import { useLocation } from "react-router-dom";

export default function ResultPage() {
  const { state } = useLocation();
  if (!state) return <p>No result found</p>;

  const { total, feedback } = state;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Quiz Result</h1>

      <div className="bg-white p-4 shadow rounded mb-4">
        <p className="text-lg font-semibold">
          Your Score: <span className="text-blue-600">{total}</span>
        </p>
      </div>

      <h2 className="text-xl font-semibold mb-2">Question Feedback</h2>

      {feedback.map((item) => (
        <div key={item.id} className="bg-white p-4 shadow rounded mb-3">
          <p>
            Question {item.question_id} —{" "}
            {item.is_correct ? (
              <span className="text-green-600">Correct</span>
            ) : (
              <span className="text-red-600">Wrong</span>
            )}
          </p>
          <p className="text-sm text-gray-500">
            Points Awarded: {item.points_awarded}
          </p>
        </div>
      ))}
    </div>
  );
}
