import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import bg from "../../assets/bg.jpg";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!email || !password) {
      setError("Please fill all fields");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await axios.post("https://cloud-kitchen-api-37qt.onrender.com/api/admin/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      navigate("/admin");

    } catch (err) {
      setError("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>

      {/* BACKGROUND IMAGE (YOUR bg.jpg) */}
      <div style={styles.bg}></div>

      {/* DARK OVERLAY */}
      <div style={styles.overlay}></div>

      {/* LOGIN CARD */}
      <div style={styles.card}>

        <h1 style={styles.title}> Admin Login</h1>
        <p style={styles.subtitle}>Cloud Kitchen Dashboard</p>

        <input
          style={styles.input}
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          style={styles.input}
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p style={styles.error}>{error}</p>}

        <button
          style={{
            ...styles.button,
            opacity: loading ? 0.6 : 1,
          }}
          onClick={handleLogin}
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

      </div>
    </div>
  );
}

export default Login;

/* ================= STYLES ================= */

const styles = {
  page: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",

    display: "flex",
    justifyContent: "center",
    alignItems: "center",

    fontFamily: "Segoe UI, sans-serif",
    overflow: "hidden",
  },

  /* YOUR EXISTING IMAGE */
  bg: {
    position: "absolute",
    inset: 0,
    backgroundImage: `url(${bg})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    zIndex: 0,
  },

  overlay: {
    position: "absolute",
    inset: 0,
    background: "rgba(0,0,0,0.55)",
    zIndex: 1,
  },

 card: {
  position: "relative",
  zIndex: 2,

  width: "340px",
  padding: "30px",
  borderRadius: "18px",

  background: "rgba(255,255,255,0.12)",
  backdropFilter: "blur(20px)",
  WebkitBackdropFilter: "blur(20px)",

  border: "1px solid rgba(255,255,255,0.2)",
  boxShadow: "0 20px 60px rgba(0,0,0,0.5)",

  /* 🔥 NEW CENTER FIX */
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",

  textAlign: "center",
  color: "#fff",
},

  title: {
    fontSize: "24px",
    marginBottom: "5px",
  },

  subtitle: {
    fontSize: "12px",
    color: "#ddd",
    marginBottom: "20px",
  },

  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "12px",
    borderRadius: "10px",
    border: "none",
    outline: "none",
    fontSize: "14px",
  },

  button: {
    width: "100%",
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    background: "#111",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
  },

  error: {
    color: "#ff6b6b",
    fontSize: "12px",
    marginBottom: "10px",
  },
};