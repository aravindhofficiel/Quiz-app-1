import React from "react";
import { Link } from "react-router-dom";
import "../../styles/teacherDashboard.css";

export default function TeacherDashboard() {
  return (
    <div className="teacher-dashboard">

      <h1 className="teacher-title">Teacher Dashboard</h1>

      <div className="teacher-grid">

        {/* Create Question */}
        <div className="teacher-card">
          <h2>Create Question</h2>
          <p>Add new quiz questions for students.</p>
          <Link to="/teacher/create-question" className="teacher-btn">
            Add Question
          </Link>
        </div>
        

        {/* View All Questions */}
        <div className="teacher-card">
          <h2>Manage Questions</h2>
          <p>Edit or delete existing questions.</p>
          <Link to="/teacher/questions" className="teacher-btn">
            View Questions
          </Link>
        </div>

        {/* Create Quiz */}
        <div className="teacher-card">
          <h2>Create Quiz</h2>
          <p>Combine questions into a new quiz.</p>
          <Link to="/teacher/create-quiz" className="teacher-btn">
            Create Quiz
          </Link>
        </div>

        {/* View Student Marks */}
        <div className="teacher-card">
          <h2>Student Scores</h2>
          <p>Track quiz performance of all students.</p>
          <Link to="/teacher/results" className="btn-primary">
  📊 View Student Results
</Link>

        </div>
        <div className="teacher-card">
  <h2>Manage Quizzes</h2>
  <p>View, edit, and delete your created quizzes.</p>
  <Link to="/teacher/manage-quizzes" className="teacher-btn">
    Manage Quizzes
  </Link>
</div>

      </div>
    </div>
  );
}
