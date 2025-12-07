import React, { useEffect, useState } from "react";
import API from "../../api/axiosInstance";

export default function TeacherResults() {
  const [results, setResults] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [quizList, setQuizList] = useState([]);
  const [selectedQuiz, setSelectedQuiz] = useState("all");

  useEffect(() => {
    loadResults();
    loadQuizList();
  }, []);

  async function loadResults() {
    try {
      const res = await API.get("/teacher/results");
      setResults(res.data.results);
      setFiltered(res.data.results);
    } catch (err) {
      console.error("RESULT LOAD ERROR:", err);
      alert("Failed to load results");
    }
  }

  async function loadQuizList() {
    try {
      const res = await API.get("/teacher/manage-quizzes");
      setQuizList(res.data.quizzes);
    } catch (err) {
      console.error("QUIZ LIST ERROR:", err);
    }
  }

  function handleFilter(id) {
    setSelectedQuiz(id);

    if (id === "all") {
      setFiltered(results);
    } else {
      setFiltered(results.filter(r => r.quiz_id === Number(id)));
    }
  }

  // ─────────────────────────────────────────
  // Calculate Stats
  // ─────────────────────────────────────────
  const avgScore =
    filtered.length > 0
      ? (filtered.reduce((sum, r) => sum + r.score, 0) / filtered.length).toFixed(1)
      : 0;

  const highestScore =
    filtered.length > 0
      ? Math.max(...filtered.map(r => r.score))
      : 0;

  const totalStudents = filtered.length;

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      
      {/* PAGE HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">📊 Student Performance</h1>

        {/* QUIZ FILTER */}
        <select
          value={selectedQuiz}
          onChange={(e) => handleFilter(e.target.value)}
          className="px-4 py-2 rounded-lg border border-gray-300 bg-white shadow"
        >
          <option value="all">All Quizzes</option>
          {quizList.map(q => (
            <option key={q.id} value={q.id}>{q.title}</option>
          ))}
        </select>
      </div>

      {/* STAT CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">

        <div className="bg-white shadow rounded-xl p-5 border-l-4 border-blue-500">
          <p className="text-gray-600">Average Score</p>
          <h2 className="text-3xl font-bold text-blue-600">{avgScore}</h2>
        </div>

        <div className="bg-white shadow rounded-xl p-5 border-l-4 border-green-500">
          <p className="text-gray-600">Highest Score</p>
          <h2 className="text-3xl font-bold text-green-600">{highestScore}</h2>
        </div>

        <div className="bg-white shadow rounded-xl p-5 border-l-4 border-purple-500">
          <p className="text-gray-600">Total Submissions</p>
          <h2 className="text-3xl font-bold text-purple-600">{totalStudents}</h2>
        </div>

      </div>

      {/* RESULTS TABLE */}
      <div className="bg-white shadow-xl rounded-xl p-6">
        <h2 className="text-xl font-semibold mb-4">📄 Detailed Results</h2>

        {filtered.length === 0 ? (
          <p className="text-gray-500">No results found.</p>
        ) : (
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-200 text-left">
                <th className="p-3">Student</th>
                <th className="p-3">Quiz</th>
                <th className="p-3">Score</th>
                <th className="p-3">Total</th>
                <th className="p-3">Time Taken</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((r, index) => (
                <tr
                  key={index}
                  className="border-b hover:bg-blue-50 transition"
                >
                  <td className="p-3 font-medium">{r.name}</td>
                  <td className="p-3">{r.title}</td>
                  <td className="p-3 font-semibold text-green-600">{r.score}</td>
                  <td className="p-3">{r.total}</td>
                  <td className="p-3">{r.time_taken || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* LEADERBOARD */}
      <div className="bg-white shadow-xl rounded-xl p-6 mt-8">
        <h2 className="text-xl font-semibold mb-4">🏆 Leaderboard</h2>

        {filtered.length === 0 ? (
          <p className="text-gray-500">No leaderboard data available.</p>
        ) : (
          filtered
            .sort((a, b) => b.score - a.score)
            .slice(0, 5)
            .map((r, index) => (
              <div key={index} className="flex items-center justify-between p-3 border-b">
                <div className="flex items-center gap-3">
                  <span className="text-2xl font-bold text-gray-700">{index + 1}</span>
                  <span className="font-medium">{r.name}</span>
                </div>
                <span className="text-lg font-semibold text-blue-600">
                  {r.score}/{r.total}
                </span>
              </div>
            ))
        )}
      </div>
    </div>
  );
}
