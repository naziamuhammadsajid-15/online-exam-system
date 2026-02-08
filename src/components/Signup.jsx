import React, { useState } from "react";

function Signup({ setShowSignup }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");

  const handleSignup = () => {
    if (!email || !password) return alert("Enter email and password");

    const users = JSON.parse(localStorage.getItem("users")) || [];
    if (users.find(u => u.email === email)) return alert("User already exists");

    users.push({ email, password, role });
    localStorage.setItem("users", JSON.stringify(users));
    alert("Signup successful! Login now.");
    setShowSignup(false);
  };

  return (
    <div style={styles.container}>
      <div style={styles.box}>
        <h2 style={styles.title}>Signup</h2>
        <input style={styles.input} placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
        <input style={styles.input} type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} />
        <select style={styles.input} value={role} onChange={(e)=>setRole(e.target.value)}>
          <option value="student">Student</option>
          <option value="admin">Admin</option>
        </select>
        <button style={styles.button} onClick={handleSignup}>Signup</button>
        <p style={{marginTop:10}}>
          Already have account?{" "}
          <span style={{color:"#2980b9", cursor:"pointer"}} onClick={()=>setShowSignup(false)}>Login</span>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: { display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", backgroundColor:"#f0f4f8"},
  box: { padding:40, borderRadius:10, backgroundColor:"#fff", boxShadow:"0 5px 15px rgba(0,0,0,0.2)", width:350, textAlign:"center"},
  title: { marginBottom:20, color:"#2c3e50"},
  input: { width:"100%", padding:10, margin:"10px 0", borderRadius:5, border:"1px solid #bdc3c7"},
  button: { width:"100%", padding:10, borderRadius:5, border:"none", backgroundColor:"#2980b9", color:"#fff", fontWeight:"bold", cursor:"pointer"},
};

export default Signup;
