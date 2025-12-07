import React, { useEffect, useState } from "react";
import teacherApi from "../../api/teacherApi";
import "../../styles/teacher-table.css";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

export default function ManageQuestions() {
  const [questions, setQuestions] = useState([]);

  const load = async () => {
    try {
      const list = await teacherApi.getQuestions();
      setQuestions(list);
    } catch {
      toast.error("Failed to load");
    }
  };

  useEffect(() => { load(); }, []);

  const remove = async (id) => {
    if (!confirm("Delete question?")) return;
    try {
      await teacherApi.deleteQuestion(id);
      toast.success("Deleted");
      load();
    } catch {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="tpage">
      <h1 className="t-title">Manage Questions</h1>
      <div className="table-card">
        {questions.length === 0 ? <p>No questions yet.</p> : questions.map(q => (
          <div className="q-row" key={q.id}>
            <div>
              <p className="q-text">{q.text}</p>
              <p className="q-meta">Type: {q.type} • Created: {new Date(q.created_at).toLocaleString()}</p>
            </div>
            <div className="q-actions">
              <Link to={`/teacher/questions/edit/${q.id}`} className="tx">Edit</Link>
              <button className="tdel" onClick={() => remove(q.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
