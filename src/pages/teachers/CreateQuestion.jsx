import React, { useState } from "react";
import teacherApi from "../../api/teacherApi";
import { useNavigate } from "react-router-dom";
import "../../styles/teacher-form.css";
import toast from "react-hot-toast";

export default function CreateQuestion() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ text: "", type: "single", meta: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await teacherApi.createQuestion({ text: form.text, type: form.type, meta: form.meta ? JSON.parse(form.meta) : null });
      toast.success("Question created");
      navigate("/teacher/questions");
    } catch (err) {
      toast.error(err.response?.data?.message || "Create failed");
    }
  };

  return (
    <div className="tpage">
      <h1 className="t-title">Create Question</h1>
      <form className="t-form" onSubmit={submit}>
        <label>Question Text</label>
        <textarea name="text" value={form.text} onChange={handleChange} required />
        <label>Type</label>
        <select name="type" value={form.type} onChange={handleChange}>
          <option value="single">Single choice</option>
          <option value="multiple">Multiple choice</option>
          <option value="text">Text answer</option>
        </select>
        <label>Meta (JSON optional)</label>
        <input name="meta" value={form.meta} onChange={handleChange} placeholder='{"difficulty":"easy"}' />
        <button className="tbtn" type="submit">Create</button>
      </form>
    </div>
  );
}
