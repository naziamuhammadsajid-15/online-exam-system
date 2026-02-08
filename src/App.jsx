import React, { useState } from "react";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Dashboard from "./components/Dashboard";
import Exam from "./components/Exam";
import Result from "./components/Result";
import './App.css'; // App component ke liye
// index.jsx
import './index.css'; // global styles




function App() {
  const [user, setUser] = useState(null); // {email, role}
  const [showSignup, setShowSignup] = useState(false);
  const [score, setScore] = useState(null);

  // Signup page
  if (!user && showSignup) return <Signup setShowSignup={setShowSignup} />;

  // Login page
  if (!user && !showSignup) return <Login setUser={setUser} setShowSignup={setShowSignup} />;

  // Admin Dashboard
  if (user && user.role === "admin") return <Dashboard />;

  // Student Exam
  if (user && user.role === "student" && score === null) return <Exam setScore={setScore} />;

  // Student Result
  if (score !== null) return <Result score={score} />;

  return null;
}

export default App;
