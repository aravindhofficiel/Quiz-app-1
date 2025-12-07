import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import teacherApi from "../../api/teacherApi";
import "../../styles/teacher-dashboard.css";

export default function TeacherDashboard() {
  const [counts, setCounts] = useState({ questions: 0, quizzes: 0 });

  useEffect(() => {
    async function load() {
      try {
        const qs = await teacherApi.getQuestions();
        const qu = await teacherApi.getQuizzes();
        setCounts({ questions: qs.length, quizzes: qu.length });
      } catch (err) {
        // silent
      }
    }
    load();
  }, []);

  return (
    <div className="tpage">
      <h1 className="t-title">Teacher Dashboard</h1>

      <div className="t-grid">
        <div className="t-card">
          <h3>Questions</h3>
          <p className="big">{counts.questions}</p>
          <Link className="t-link" to="/teacher/questions">Manage Questions</Link>
        </div>

        <div className="t-card">
          <h3>Quizzes</h3>
          <p className="big">{counts.quizzes}</p>
          <Link className="t-link" to="/teacher/create-quiz">Create Quiz</Link>
        </div>

        <div className="t-card">
          <h3>Results</h3>
          <p className="big">—</p>
          <Link className="t-link" to="/teacher/results">View Results</Link>
        </div>
      </div>
    </div>
  );
}
