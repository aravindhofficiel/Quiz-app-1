import React, { useEffect, useState } from "react";
import quizApi from "../../api/quizApi";
import questionApi from "../../api/questionApi";
import { useNavigate } from "react-router-dom";

export default function TakeQuiz() {
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});

  useEffect(() => {
    loadQuiz();
  }, []);

  const loadQuiz = async () => {
    const response = await quizApi.getQuiz(1); // static quiz id for now
    setQuiz(response);
  };

  const selectAnswer = (questionId, optionId) => {
    setAnswers({ ...answers, [questionId]: optionId });
  };

  const submitQuiz = async () => {
    const payload = {
      answers: Object.keys(answers).map((qId) => ({
        question_id: Number(qId),
        selected_option_id: answers[qId],
      })),
    };

    const res = await questionApi.submitQuiz(1, payload);
    navigate("/student/result", { state: res });
  };

  if (!quiz) return <p className="p-6">Loading quiz...</p>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">{quiz.quiz.title}</h1>

      {quiz.questions.map((q) => (
        <div key={q.id} className="bg-white p-4 shadow rounded mb-4">
          <p className="font-medium mb-2">{q.question_text}</p>

          {q.options.map((opt) => (
            <label
              key={opt.id}
              className="flex items-center gap-3 border p-2 rounded mb-2 cursor-pointer"
            >
              <input
                type="radio"
                name={`q_${q.id}`}
                onChange={() => selectAnswer(q.id, opt.id)}
              />
              {opt.option_text}
            </label>
          ))}
        </div>
      ))}

      <button
        className="bg-green-600 text-white px-5 py-2 rounded"
        onClick={submitQuiz}
      >
        Submit Quiz
      </button>
    </div>
  );
}
