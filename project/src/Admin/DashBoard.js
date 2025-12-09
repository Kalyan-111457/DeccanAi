import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import './css/DashBoard1.css';

const AdminExamDashboard = () => {
  const [exams, setExams] = useState([]);
  const [searchText, setSearchText] = useState("");

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  // load all exams on page load
  useEffect(() => {
    fetchExams();
  }, []);

  const fetchExams = async () => {
    try {
      const res = await fetch("http://localhost:5134/api/Exam/AllExams", {
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });

      if (!res.ok) {
        console.error("Failed to load exams");
        return;
      }

      const data = await res.json();
      setExams(data);
    } catch (err) {
      console.error("Error fetching exams:", err);
    }
  };

  const handlePublish = async (examId) => {
    try {
      const res = await fetch(`http://localhost:5134/api/Exam/Publish/${examId}`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });

      if (!res.ok) {
        alert("Failed to publish exam");
        return;
      }

      alert("Exam published successfully");
      fetchExams(); // reload list to update status
    } catch (err) {
      console.error("Publish error:", err);
    }
  };

  const handleAddQuestions = (examId) => {
    // later you'll create this route/component
    navigate(`/add-questions/${examId}`);
  };

  // filter by search text
  const filteredExams = exams.filter(e =>
    e.title.toLowerCase().includes(searchText.toLowerCase())
  );

  return (

    <div className="b1">
  <h2 className="b2">All Exams</h2>

  <input
    type="text"
    placeholder="Search by title..."
    value={searchText}
    onChange={(e) => setSearchText(e.target.value)}
    className="b3"
  />

  <div className="exam-grid">   {/* <-- NEW */}
    {filteredExams.map(exam => (
      <div key={exam.examId} className="b4">
        <h3>{exam.title}</h3>
        <p>Duration: {exam.durationMinutes} minutes</p>
        <p>Total Marks: {exam.totalMarks}</p>
        <p>Status: {exam.isPublished ? "Published" : "Not Published"}</p>

        <button onClick={() => handleAddQuestions(exam.examId)} className="b5">
          Add Questions
        </button>

        {!exam.isPublished && (
          <button onClick={() => handlePublish(exam.examId)} className="b6">
            Publish
          </button>
        )}
      </div>
    ))}
  </div>
</div>

  );
};

export default AdminExamDashboard;
