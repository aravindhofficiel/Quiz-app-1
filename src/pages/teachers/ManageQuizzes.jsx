import React, { useEffect, useState } from "react";
import quizApi from "../../api/quizApi";

export default function ManageQuizzes() {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadQuizzes = async () => {
    try {
      const data = await quizApi.getMyQuizzes();
      setQuizzes(data.quizzes || []);
    } catch (err) {
      console.error("Failed to load quizzes:", err);
      alert("Unable to load quizzes");
    }
    setLoading(false);
  };

  useEffect(() => {
    loadQuizzes();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this quiz?")) return;

    try {
      await quizApi.deleteQuiz(id);
      alert("Quiz deleted");
      loadQuizzes();
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Unable to delete quiz");
    }
  };

  if (loading) return <h2>Loading quizzes...</h2>;

  return (
    <div style={{ padding: 20 }}>
      <h1>Your Quizzes</h1>

      {quizzes.length === 0 ? (
        <p>No quizzes created yet.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {quizzes.map((quiz) => (
            <li
              key={quiz.id}
              style={{
                border: "1px solid #ddd",
                padding: 15,
                marginBottom: 10,
                borderRadius: 8,
              }}
            >
              <h3>{quiz.title}</h3>
              <p>{quiz.description}</p>

              <button
                style={{ marginRight: 10 }}
                onClick={() => (window.location.href = `/teacher/edit-quiz/${quiz.id}`)}
              >
                Edit
              </button>

              <button
                style={{ background: "red", color: "white" }}
                onClick={() => handleDelete(quiz.id)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
