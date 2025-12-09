import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Login";
import StudentDashboard from "./Student/StudentDashBoard";
import AdminDashboard from "./Admin/SideBar";
import ExamCreation from "./Admin/ExamCreation";
import DashBoard from "./Admin/DashBoard";
import AddQuestions from "./Admin/AddQuestions";
import StudentRegister from "./Admin/StudentCreation";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route path="/SideBar" element={<AdminDashboard />} />
      <Route path="/StudentDashboard1" element={<StudentDashboard />} />
      <Route path="/ExamCreation" element={<ExamCreation />} />
      <Route path="/DashBoard" element={<DashBoard />} />
      <Route path="/add-questions/:examId" element={<AddQuestions />} />
      <Route path="/register" element={<StudentRegister />} />


    </Routes>
  );
}

export default App;
