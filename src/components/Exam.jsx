import React, { useState, useEffect } from "react";

function Exam({ setScore }) {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});

  // Fetch questions from API
  useEffect(() => {
    fetch("https://opentdb.com/api.php?amount=5&type=multiple")
      .then(res => res.json())
      .then(data => {
        if (!data.results) return; // safety
        const formatted = data.results.map((q, i) => ({
          id: i,
          question: q.question,
          options: [...q.incorrect_answers, q.correct_answer].sort(() => Math.random() - 0.5),
          correct: q.correct_answer
        }));
        setQuestions(formatted);
      })
      .catch(err => console.error("API fetch error:", err));
  }, []);

  const handleChange = (qid, value) => {
    setAnswers({ ...answers, [qid]: value });
  };

  // ✅ Submit exam
  const handleSubmit = () => {
    let score = 0;
    questions.forEach(q => {
      if (answers[q.id] === q.correct) score++;
    });
    setScore(score);

    // Save result for Admin
    const userEmail = JSON.parse(localStorage.getItem("currentUserEmail"));
    const allResults = JSON.parse(localStorage.getItem("results")) || [];
    allResults.push({ email: userEmail, score });
    localStorage.setItem("results", JSON.stringify(allResults));

    alert(`Exam submitted! Your score: ${score}/${questions.length}`);
  };

  // Safety: render only if questions exist
  if (!questions || questions.length === 0) {
    return <p style={{ textAlign: "center", padding: 50, fontSize: 18 }}>Loading questions...</p>;
  }

  return (
    <div style={{ padding: 30, minHeight: "100vh", backgroundColor: "#f0f4f8" }}>
      <h2 style={{ textAlign: "center", marginBottom: 20 }}>Student Exam</h2>
      {questions.map(q => (
        <div
          key={q.id}
          style={{
            backgroundColor: "#fff",
            padding: 20,
            borderRadius: 15,
            marginBottom: 15,
            boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
          }}
        >
          <p style={{ fontWeight: "bold", marginBottom: 10 }}>{q.question}</p>
          {q.options.map((opt, i) => (
            <label key={i} style={{ display: "block", margin: "5px 0", cursor: "pointer" }}>
              <input
                type="radio"
                name={`q${q.id}`}
                value={opt}
                onChange={() => handleChange(q.id, opt)}
              />{" "}
              {opt}
            </label>
          ))}
        </div>
      ))}
      <button
        style={{
          marginTop: 20,
          padding: 15,
          width: "100%",
          backgroundColor: "#2980b9",
          color: "#fff",
          border: "none",
          borderRadius: 8,
          fontWeight: "bold",
          cursor: "pointer",
          transition: "0.3s"
        }}
        onClick={handleSubmit}
      >
        Submit Exam
      </button>
    </div>
  );
}

export default Exam;
