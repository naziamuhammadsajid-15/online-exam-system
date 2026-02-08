import React from "react";

function Result({ score }) {
  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Exam Result</h2>
      <p style={styles.score}>You scored {score} out of 5</p>
    </div>
  );
}

const styles = {
  container: { padding:50, textAlign:"center", backgroundColor:"#f5f7fa", minHeight:"100vh" },
  title: { color:"#2c3e50", marginBottom:20 },
  score: { fontSize:24, fontWeight:"bold", color:"#27ae60" }
};

export default Result;
