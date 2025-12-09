import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import './Login.css';

function Login() {
    const [studentId, setStudentId] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        const body = {
            studentId: Number(studentId),
            password: password
        };

        try {
            const res = await fetch("http://localhost:5134/api/Authorize/Login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body),
            });

            if (!res.ok) {
                alert("Invalid Credentials");
                return;
            }

            const response = await res.json();
            const token = response.token;

            localStorage.setItem("token", token);

            const payload = JSON.parse(atob(token.split(".")[1]));

            const role = payload.role;
            const name = payload.name;
            const id = payload.studentId;

            localStorage.setItem("name", name);
            localStorage.setItem("studentId", id);

            // navigate based on role
            if (role === "Admin") navigate("/SideBar");
            else if (role === "Student") navigate(`/StudentDashboard1`);
            else alert("Unknown role");

        } catch (err) {
            console.error("Login error:", err);
            alert("Something went wrong");
        }
    };

    return (
        <>
            <div className="pk-main">

                <h2 className="pk121">Exam Registration Portal</h2>
                <div className="pk11">
                    <h2>Login</h2>

                    <form className="pk12" onSubmit={handleLogin}>
                        <label>Student ID:</label>
                        <input
                            type="text"
                            className="add-input"
                            value={studentId}
                            onChange={(e) => setStudentId(e.target.value)}
                            required
                        />

                        <label>Password:</label>
                        <input
                            type="password"
                            className="add-input"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                        <button type="submit" className="login-button">Login</button>
                    </form>
                </div>
            </div>
        </>
    );
}

export default Login;
