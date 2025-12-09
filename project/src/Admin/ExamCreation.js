import React, { useState } from "react";
import './css/ExamCreation1.css';

const ExamCreation = () => {
  const [exam, setExam] = useState({
    title: "",
    durationMinutes: "",
    totalMarks: "",
    passPercentage: 40,
    description: "",
  });

  const handleChange = (e) => {
    setExam({ ...exam, [e.target.name]: e.target.value });
  };

  const handleCreateExam = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    const payload = {
      title: exam.title,
      durationMinutes: Number(exam.durationMinutes),
      totalMarks: Number(exam.totalMarks),
      passPercentage: Number(exam.passPercentage),
      description: exam.description
    };

    try {
      const res = await fetch("http://localhost:5134/api/Exam/Create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errorData = await res.json(); // 🔥 Get error from backend
        console.error("DEBUG ERROR:", errorData);
        alert("Failed: Check console for error details");
        return;
      }

      alert("Exam Created Successfully");

      setExam({
        title: "",
        durationMinutes: "",
        totalMarks: "",
        passPercentage: 40,
        description: "",
      });

    } catch (err) {
      console.error("Network Error:", err);
    }
  };

  return (
    <div>
 

      <div className="exam-create-container">
        <h2>Create New Exam</h2>
        <form onSubmit={handleCreateExam}>

          <input type="text" name="title" placeholder="Exam Title"
            value={exam.title} onChange={handleChange} required />

          <input type="number" name="durationMinutes" placeholder="Duration (minutes)"
            value={exam.durationMinutes} onChange={handleChange} required />

          <input type="number" name="totalMarks" placeholder="Total Marks"
            value={exam.totalMarks} onChange={handleChange} required />

          <input type="number" name="passPercentage" placeholder="Pass Percentage"
            value={exam.passPercentage} onChange={handleChange} />

          <textarea name="description" placeholder="Exam Description (optional)"
            value={exam.description} onChange={handleChange}></textarea>

          <button type="submit">Create Exam</button>
        </form>
      </div>
    </div>
  );
};

export default ExamCreation;
