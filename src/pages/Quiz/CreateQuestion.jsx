import React, { useState } from "react";
import questionApi from "../../api/questionApi";

export default function CreateQuestion() {
  const [questionText, setQuestionText] = useState("");
  const [options, setOptions] = useState([
    { text: "", is_correct: false },
    { text: "", is_correct: false },
  ]);

  const addOption = () => {
    setOptions([...options, { text: "", is_correct: false }]);
  };

  const updateOption = (index, field, value) => {
    const list = [...options];
    list[index][field] = value;
    setOptions(list);
  };

  const removeOption = (index) => {
    if (options.length <= 2) return alert("Minimum 2 options required");
    setOptions(options.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    if (!questionText) return alert("Enter question text");

    const payload = {
      quizId: 1, // You can dynamically select later
      question_text: questionText,
      options,
    };

    try {
      await questionApi.createQuestion(payload.quizId, payload);
      alert("Question created!");
      setQuestionText("");
      setOptions([
        { text: "", is_correct: false },
        { text: "", is_correct: false },
      ]);
    } catch {
      alert("Failed to create question");
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">

      <h1 className="text-2xl font-bold mb-4">Create Question</h1>

      <div className="bg-white p-4 shadow rounded-lg">
        {/* Question */}
        <label className="block font-medium">Question Text</label>
        <input
          className="w-full p-2 border rounded mb-4"
          placeholder="Type your question"
          value={questionText}
          onChange={(e) => setQuestionText(e.target.value)}
        />

        {/* Options */}
        <h3 className="font-semibold mb-2">Options</h3>
        {options.map((opt, index) => (
          <div key={index} className="flex items-center gap-3 mb-2">
            <input
              className="flex-1 p-2 border rounded"
              placeholder={`Option ${index + 1}`}
              value={opt.text}
              onChange={(e) => updateOption(index, "text", e.target.value)}
            />

            <input
              type="checkbox"
              checked={opt.is_correct}
              onChange={(e) =>
                updateOption(index, "is_correct", e.target.checked)
              }
            />

            <button
              onClick={() => removeOption(index)}
              className="text-red-600"
            >
              X
            </button>
          </div>
        ))}

        <button
          className="bg-yellow-500 text-white px-4 py-2 rounded mr-3"
          onClick={addOption}
        >
          Add Option
        </button>

        <button
          className="bg-green-600 text-white px-4 py-2 rounded"
          onClick={handleSubmit}
        >
          Save Question
        </button>
      </div>

    </div>
  );
}
