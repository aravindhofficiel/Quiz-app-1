import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../../api/axiosInstance";

export default function TakeQuiz() {
  const { id } = useParams();

  const [quiz, setQuiz] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    loadQuiz();
  }, []);

  async function loadQuiz() {
    try {
      const res = await API.get(`/student/quiz/${id}`);
      console.log("QUIZ DATA:", res.data);

      setQuiz(res.data.quiz);
      setQuestions(res.data.questions);
      setLoading(false);

    } catch (err) {
      console.error("QUIZ LOAD ERROR:", err);
      alert("Failed to load quiz");
    }
  }

  const selectAnswer = (questionId, optionId) => {
    setAnswers({ ...answers, [questionId]: optionId });
  };

  async function submitQuiz() {
    try {
      const formatted = Object.keys(answers).map((qId) => ({
        questionId: Number(qId),
        selectedOptionId: answers[qId],
      }));

      const res = await API.post(`/student/quiz/${id}/submit`, {
        answers: formatted,
      });

      setResult(res.data);
      setSubmitted(true);

    } catch (err) {
      console.error("SUBMIT ERROR:", err);
      alert("Submit failed");
    }
  }

  if (loading) return <h2>Loading quiz...</h2>;

  if (submitted) {
    return (
      <div className="quiz-result-box">
        <h2>Quiz Submitted Successfully!</h2>
        <p>Score: <b>{result.score}</b> / {result.total}</p>
      </div>
    );
  }

  return (
    <div className="quiz-container">
      <h1>{quiz.title}</h1>
      <p>{quiz.description}</p>

      {questions.map((q, idx) => (
        <div key={q.id} className="question-box">
          <h2>{idx + 1}. {q.question_text}</h2>

          {q.options.map((opt) => (
            <label key={opt.id} className="option-item">
              <input
                type="radio"
                name={`q-${q.id}`}
                onChange={() => selectAnswer(q.id, opt.id)}
              />
              {opt.option_text}
            </label>
          ))}
        </div>
      ))}

      <button className="btn-primary" onClick={submitQuiz}>
        Submit Quiz
      </button>
    </div>
  );
}
