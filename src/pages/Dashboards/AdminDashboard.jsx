import React, { useEffect, useState } from "react";
import API from "../../api/axiosInstance";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [quizzes, setQuizzes] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
  });

  // LOAD USERS
  async function loadUsers() {
    try {
      const res = await API.get("/admin/users");
      setUsers(res.data.users || []);
    } catch (err) {
      console.error("LOAD USERS ERROR:", err);
    }
  }

  // LOAD QUIZZES
  async function loadQuizzes() {
    try {
      const res = await API.get("/admin/quizzes");
      setQuizzes(res.data.quizzes || []);
    } catch (err) {
      console.error("QUIZ LOAD ERROR:", err);
    }
  }

  // LOAD LEADERBOARD
  async function loadLeaderboard() {
    try {
      const res = await API.get("/admin/leaderboard");
      setLeaderboard(res.data.leaderboard || []);
    } catch (err) {
      console.error("LEADERBOARD ERROR:", err);
    }
  }

  // ADD USER
  async function addUser() {
    try {
      const payload = {
        name: form.name,
        email: form.email,
        password: form.password,
        role: form.role,
      };

      await API.post("/admin/users", payload);

      alert("User added successfully");
      loadUsers();

      setForm({ name: "", email: "", password: "", role: "student" });
    } catch (err) {
      console.error("ADD USER ERROR:", err);
      alert("Failed to add user");
    }
  }

  // DELETE USER
  async function deleteUser(id) {
    if (!window.confirm("Delete this user?")) return;
    try {
      await API.delete(`/admin/users/${id}`);
      loadUsers();
    } catch (err) {
      console.error("DELETE USER ERROR:", err);
    }
  }

  useEffect(() => {
    loadUsers();
    loadQuizzes();
    loadLeaderboard();
  }, []);

  return (
    <div style={{ background: "white", color: "black", padding: "20px" }}>
      <h1>Admin Dashboard</h1>

      {/* ADD USER */}
      <div style={{ marginBottom: "30px" }}>
        <h2>Create User</h2>

        <input
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          style={{ display: "block", margin: "5px 0", padding: "8px" }}
        />

        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          style={{ display: "block", margin: "5px 0", padding: "8px" }}
        />

        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          style={{ display: "block", margin: "5px 0", padding: "8px" }}
        />

        <select
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
          style={{ padding: "8px", margin: "5px 0" }}
        >
          <option value="admin">Admin</option>
          <option value="teacher">Teacher</option>
          <option value="student">Student</option>
        </select>

        <button
          onClick={addUser}
          style={{ padding: "10px 20px", marginTop: "10px" }}
        >
          Add User
        </button>
      </div>

      {/* USER LIST */}
      <h2>All Users</h2>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th><th>Email</th><th>Role</th><th>Action</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.role}</td>
              <td>
                <button onClick={() => deleteUser(u.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* QUIZZES */}
      <h2 style={{ marginTop: "40px" }}>All Quizzes</h2>
      <ul>
        {quizzes.map((q) => (
          <li key={q.id}>{q.title} — {q.description}</li>
        ))}
      </ul>

      {/* LEADERBOARD */}
      <h2 style={{ marginTop: "40px" }}>Leaderboard</h2>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Student</th><th>Quiz</th><th>Score</th><th>Total</th>
          </tr>
        </thead>
        <tbody>
          {leaderboard.map((l, i) => (
            <tr key={i}>
              <td>{l.student_name}</td>
              <td>{l.quiz_title}</td>
              <td>{l.score}</td>
              <td>{l.total}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
