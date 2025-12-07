import React, { useEffect, useState } from "react";
import teacherApi from "../../api/teacherApi";
import "../../styles/teacher-table.css";
import toast from "react-hot-toast";

export default function Results() {
  const [rows, setRows] = useState([]);

  const load = async () => {
    try {
      const res = await teacherApi.getResults();
      setRows(res);
    } catch {
      toast.error("Failed to load results");
    }
  };

  useEffect(() => { load(); }, []);

  return (
    <div className="tpage">
      <h1 className="t-title">Student Results</h1>
      <div className="table-card">
        {rows.length === 0 ? <p>No results yet.</p> : rows.map(r => (
          <div key={r.id} className="result-row">
            <div>
              <p className="quiz-title">{r.quiz_title}</p>
              <p className="meta">Student: {r.student_id} • Score: {r.score}</p>
            </div>
            <div className="meta">{new Date(r.created_at).toLocaleString()}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
