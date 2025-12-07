import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import TakeQuiz from "../pages/students/TakeQuiz";

import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";

import AdminDashboard from "../pages/Dashboards/AdminDashboard";
import TeacherDashboard from "../pages/Dashboards/TeacherDashboard";
import StudentDashboard from "../pages/Dashboards/StudentDashboard";

import CreateQuestion from "../pages/teachers/CreateQuestion";
import ManageQuestions from "../pages/teachers/ManageQuestions";
import CreateQuiz from "../pages/teachers/CreateQuiz";
import Results from "../pages/teachers/Results";
import ManageQuizzes from "../pages/teachers/ManageQuizzes";

import TeacherResults from "../pages/teachers/TeacherResults"; // ✅ FIXED IMPORT

import ProtectedRoute from "./ProtectedRoute";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>

        {/* AUTH */}
        <Route path="/" element={<Navigate to="/register" replace />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        {/* DASHBOARDS */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/teacher"
          element={
            <ProtectedRoute role="teacher">
              <TeacherDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/student"
          element={
            <ProtectedRoute role="student">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />

        {/* TEACHER ROUTES */}
        <Route
          path="/teacher/create-question"
          element={
            <ProtectedRoute role="teacher">
              <CreateQuestion />
            </ProtectedRoute>
          }
        />

        <Route
          path="/teacher/questions"
          element={
            <ProtectedRoute role="teacher">
              <ManageQuestions />
            </ProtectedRoute>
          }
        />

        <Route
          path="/teacher/create-quiz"
          element={
            <ProtectedRoute role="teacher">
              <CreateQuiz />
            </ProtectedRoute>
          }
        />

        <Route
          path="/teacher/manage-quizzes"
          element={
            <ProtectedRoute role="teacher">
              <ManageQuizzes />
            </ProtectedRoute>
          }
        />

        {/* FIXED RESULTS ROUTE — only ONE route */}
        <Route
          path="/teacher/results"
          element={
            <ProtectedRoute role="teacher">
              <TeacherResults />
            </ProtectedRoute>
          }
        />

        {/* STUDENT QUIZ ROUTE */}
        <Route
          path="/student/quiz/:id"
          element={
            <ProtectedRoute role="student">
              <TakeQuiz />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}
