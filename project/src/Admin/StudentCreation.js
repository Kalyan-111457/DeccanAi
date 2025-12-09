import React, { useState } from "react";

const StudentRegister = () => {
  const [student, setStudent] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (student.password !== student.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    const payload = {
      name: student.name,
      email: student.email,
      password: student.password
    };

    try {
      const res = await fetch("http://localhost:5134/api/Authorize/Register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const errorText = await res.text();
        alert(errorText);
        return;
      }

      const data = await res.json();
      alert(`Registration successful! Student ID: ${data.studentId}`);

      // Reset form
      setStudent({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
      });

    } catch (err) {
      console.error("Register Error:", err);
      alert("Something went wrong");
    }
  };

  return (
    <div style={{ width: "400px", margin: "auto" }}>
      <h2>Student Registration</h2>

      <form onSubmit={handleRegister}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={student.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={student.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={student.password}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={student.confirmPassword}
          onChange={handleChange}
          required
        />

        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default StudentRegister;
