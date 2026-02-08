import React, { useState, useEffect } from "react";

function Dashboard() {
  const [questions, setQuestions] = useState([]);
  const [showAdd, setShowAdd] = useState(false);
  const [newQ, setNewQ] = useState({ question: "", option1: "", option2: "", option3: "", option4: "", correct: "" });
  const [results, setResults] = useState([]);
  const [showResults, setShowResults] = useState(false);

  // Load questions from localStorage
  useEffect(() => {
    const qs = JSON.parse(localStorage.getItem("questions")) || [];
    setQuestions(qs);
  }, []);

  // Load results from localStorage
  useEffect(() => {
    const res = JSON.parse(localStorage.getItem("results")) || [];
    setResults(res);
  }, []);

  // Add Question handler
  const handleAddQuestion = () => {
    if (!newQ.question || !newQ.option1 || !newQ.option2 || !newQ.option3 || !newQ.option4 || !newQ.correct) {
      return alert("Fill all fields");
    }
    const updated = [...questions, { ...newQ, id: questions.length }];
    setQuestions(updated);
    localStorage.setItem("questions", JSON.stringify(updated));
    alert("Question added successfully!");
    setNewQ({ question: "", option1: "", option2: "", option3: "", option4: "", correct: "" });
    setShowAdd(false);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Admin Dashboard</h2>

      <div style={styles.buttons}>
        <button style={styles.btn} onClick={() => { setShowAdd(true); setShowResults(false); }}>Add Question</button>
        <button style={styles.btn} onClick={() => { setShowResults(true); setShowAdd(false); }}>View Results</button>
      </div>

      {/* Add Question Form */}
      {showAdd && (
        <div style={styles.card}>
          <h3>Add New Question</h3>
          <input style={styles.input} placeholder="Question" value={newQ.question} onChange={e => setNewQ({...newQ, question: e.target.value})} />
          <input style={styles.input} placeholder="Option 1" value={newQ.option1} onChange={e => setNewQ({...newQ, option1: e.target.value})} />
          <input style={styles.input} placeholder="Option 2" value={newQ.option2} onChange={e => setNewQ({...newQ, option2: e.target.value})} />
          <input style={styles.input} placeholder="Option 3" value={newQ.option3} onChange={e => setNewQ({...newQ, option3: e.target.value})} />
          <input style={styles.input} placeholder="Option 4" value={newQ.option4} onChange={e => setNewQ({...newQ, option4: e.target.value})} />
          <input style={styles.input} placeholder="Correct Answer" value={newQ.correct} onChange={e => setNewQ({...newQ, correct: e.target.value})} />
          <button style={{...styles.btn, marginTop:10}} onClick={handleAddQuestion}>Save Question</button>
        </div>
      )}

      {/* View Results */}
      {showResults && (
        <div style={styles.card}>
          <h3>Student Results</h3>
          {results.length === 0 ? (
            <p>No results available</p>
          ) : (
            <table style={styles.table}>
              <thead>
                <tr>
                  <th>Email</th>
                  <th>Score</th>
                </tr>
              </thead>
              <tbody>
                {results.map((r, i) => (
                  <tr key={i}>
                    <td>{r.email}</td>
                    <td>{r.score}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { padding:50, minHeight:"100vh", backgroundColor:"#f0f4f8" },
  title: { color:"#2c3e50", textAlign:"center", marginBottom:30 },
  buttons: { textAlign:"center", marginBottom:20 },
  btn: { padding:15, margin:10, border:"none", borderRadius:8, backgroundColor:"#2980b9", color:"#fff", fontWeight:"bold", cursor:"pointer", transition:"0.3s" },
  card: { backgroundColor:"#fff", padding:30, borderRadius:15, boxShadow:"0 5px 20px rgba(0,0,0,0.15)", marginTop:20, maxWidth:600, marginLeft:"auto", marginRight:"auto" },
  input: { width:"100%", padding:12, margin:"8px 0", borderRadius:8, border:"1px solid #bdc3c7" },
  table: { width:"100%", borderCollapse:"collapse", marginTop:15 },
  th: { border:"1px solid #bdc3c7", padding:10, backgroundColor:"#ecf0f1" },
  td: { border:"1px solid #bdc3c7", padding:10, textAlign:"center" }
};

export default Dashboard;
