import React, { useState } from "react";

function Login({ setUser, setShowSignup }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) return alert("Invalid Credentials");
    setUser(user);
  };

  return (
    <div style={styles.container}>
      <div style={styles.box}>
        <h2 style={styles.title}>Login</h2>
        <input style={styles.input} placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input style={styles.input} type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button style={styles.button} onClick={handleLogin}>Login</button>
        <p style={{marginTop:10}}>
          Don't have account?{" "}
          <span style={{color:"#2980b9", cursor:"pointer"}} onClick={()=>setShowSignup(true)}>Signup</span>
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

export default Login;
