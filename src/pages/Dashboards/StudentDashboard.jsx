import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function StudentDashboard() {
  const [quizzes, setQuizzes] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    loadQuizzes();
  }, []);

  const loadQuizzes = async () => {
    try {
      const res = await axios.get(
        "http://localhost:4000/api/student/available-quizzes",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setQuizzes(res.data.quizzes);
    } catch (err) {
      console.error("Failed to load quizzes:", err);
    }
  };

  return (
    <div style={{ width: "600px", margin: "30px auto" }}>
      <h2 style={{ marginBottom: "20px" }}>Available Quizzes</h2>

      {quizzes.length === 0 && <p>No quizzes available</p>}

      <ul style={{ listStyle: "none", padding: 0 }}>
        {quizzes.map((q) => (
          <li
            key={q.id}
            style={{
              background: "#f2f2f2",
              margin: "10px 0",
              padding: "15px",
              borderRadius: "8px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span style={{ fontSize: "18px", fontWeight: "600" }}>{q.title}</span>

            <Link to={`/student/quiz/${q.id}`}>
              <button
                style={{
                  padding: "8px 16px",
                  background: "#007bff",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                }}
              >
                Start Quiz
              </button>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
