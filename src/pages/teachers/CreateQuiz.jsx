import React, { useState } from "react";
import API from "../../api/axiosInstance";
import "../../styles/CreateQuiz.css";

export default function CreateQuiz() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [duration, setDuration] = useState("");

  const [questions, setQuestions] = useState([
    { text: "", options: ["", ""], correctAnswer: 0 },
  ]);

  // -------------------------
  // QUESTION HANDLERS
  // -------------------------
  const addQuestion = () => {
    setQuestions([
      ...questions,
      { text: "", options: ["", ""], correctAnswer: 0 },
    ]);
  };

  const removeQuestion = (qIndex) => {
    setQuestions(questions.filter((_, i) => i !== qIndex));
  };

  const updateQuestionText = (qIndex, value) => {
    const copy = [...questions];
    copy[qIndex].text = value;
    setQuestions(copy);
  };

  const addOption = (qIndex) => {
    const copy = [...questions];
    copy[qIndex].options.push("");
    setQuestions(copy);
  };

  const removeOption = (qIndex, oIndex) => {
    const copy = [...questions];

    if (copy[qIndex].options.length <= 2) return;

    copy[qIndex].options = copy[qIndex].options.filter((_, i) => i !== oIndex);

    if (copy[qIndex].correctAnswer >= copy[qIndex].options.length) {
      copy[qIndex].correctAnswer = 0;
    }

    setQuestions(copy);
  };

  const updateOptionText = (qIndex, oIndex, value) => {
    const copy = [...questions];
    copy[qIndex].options[oIndex] = value;
    setQuestions(copy);
  };

  const setCorrectAnswer = (qIndex, oIndex) => {
    const copy = [...questions];
    copy[qIndex].correctAnswer = oIndex;
    setQuestions(copy);
  };

  // -------------------------
  // SUBMIT QUIZ
  // -------------------------
  const handleSubmit = async () => {
    console.log("TOKEN IS:", localStorage.getItem("token"));

    if (!title.trim()) {
      alert("Please enter a quiz title.");
      return;
    }

    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];

      if (!q.text.trim()) {
        alert(`Question ${i + 1} is empty.`);
        return;
      }

      if (q.options.length < 2) {
        alert(`Question ${i + 1} needs at least 2 options.`);
        return;
      }

      if (q.options.some((o) => !o.trim())) {
        alert(`All options for question ${i + 1} must be filled.`);
        return;
      }
    }

    // -------------------------
    // CORRECT PAYLOAD FOR BACKEND
    // -------------------------
    const body = {
      title: title.trim(),
      description: description.trim(),
      duration: duration ? Number(duration) : null,
      questions: questions.map((q) => ({
        text: q.text.trim(),
        options: q.options.map((o) => o.trim()),
        correctAnswer: q.correctAnswer,
      })),
    };

    console.log("FINAL PAYLOAD SENT TO BACKEND:", body);

    try {
      await API.post("/teacher/quizzes", body);
      alert("Quiz created successfully!");

      // reset form
      setTitle("");
      setDescription("");
      setDuration("");
      setQuestions([{ text: "", options: ["", ""], correctAnswer: 0 }]);
    } catch (err) {
      console.error("Create quiz error:", err);
      const msg =
        err?.response?.data?.message || "Failed to create quiz. Check console.";
      alert(msg);
    }
  };

  // -------------------------
  // UI
  // -------------------------

  return (
    <div className="cq-wrapper">
      <div className="cq-card">
        <h1 className="cq-title">Create Quiz</h1>

        <label className="cq-label">Quiz Title</label>
        <input
          className="cq-input"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. JavaScript Basics"
        />

        <label className="cq-label">Description</label>
        <textarea
          className="cq-input cq-textarea"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Optional description"
        />

        <label className="cq-label">Duration (minutes)</label>
        <input
          className="cq-input"
          type="number"
          min="1"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          placeholder="e.g. 30"
        />

        <div className="divider" />

        <div className="questions-header">
          <h2>Questions</h2>
          <button className="btn-add q" onClick={addQuestion}>
            + Add Question
          </button>
        </div>

        {questions.map((q, qIndex) => (
          <div key={qIndex} className="question-box">
            <div className="question-top">
              <h3>Question {qIndex + 1}</h3>
              <button
                className="btn-delete"
                onClick={() => removeQuestion(qIndex)}
              >
                ✖
              </button>
            </div>

            <input
              className="cq-input"
              type="text"
              value={q.text}
              onChange={(e) => updateQuestionText(qIndex, e.target.value)}
              placeholder={`Enter question ${qIndex + 1}`}
            />

            <div className="options-list">
              {q.options.map((opt, oIndex) => (
                <div key={oIndex} className="option-row">
                  <input
                    className="cq-input option-field"
                    type="text"
                    value={opt}
                    onChange={(e) =>
                      updateOptionText(qIndex, oIndex, e.target.value)
                    }
                    placeholder={`Option ${oIndex + 1}`}
                  />

                  <label className="radio-label">
                    <input
                      type="radio"
                      name={`correct-${qIndex}`}
                      checked={q.correctAnswer === oIndex}
                      onChange={() => setCorrectAnswer(qIndex, oIndex)}
                    />
                    <span>Correct</span>
                  </label>

                  <button
                    className="btn-small"
                    onClick={() => removeOption(qIndex, oIndex)}
                  >
                    −
                  </button>
                </div>
              ))}

              <button
                className="btn-add"
                onClick={() => addOption(qIndex)}
                style={{ marginTop: 8 }}
              >
                + Add Option
              </button>
            </div>
          </div>
        ))}

        <div className="actions-row">
          <button
            className="btn-secondary"
            onClick={() => {
              setTitle("");
              setDescription("");
              setDuration("");
              setQuestions([{ text: "", options: ["", ""], correctAnswer: 0 }]);
            }}
          >
            Reset
          </button>

          <button className="btn-primary" onClick={handleSubmit}>
            Save Quiz
          </button>
        </div>
      </div>
    </div>
  );
}
