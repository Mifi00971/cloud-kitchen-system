import { useState } from "react";
import { useNavigate } from "react-router-dom";
import bg from "../../assets/bg.jpg";

function UserSignup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {
    if (!form.name || !form.email || !form.password) {
      return "All fields are required";
    }

    if (!form.email.includes("@")) {
      return "Invalid email";
    }

    if (form.password.length < 4) {
      return "Password must be at least 4 characters";
    }

    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const err = validate();

    if (err) {
      setError(err);
      return;
    }

    try {
      const res = await fetch(
        "https://cloud-kitchen-api-37qt.onrender.com/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(form),
        }
      );

      const data = await res.json();

      if (res.ok) {
        alert("Signup successful");

        // ✅ CHANGE ONLY THIS LINE
        navigate("/user/menu");
      } else {
        setError(data.message);
      }
    } catch (error) {
      setError("Something went wrong");
    }
  };

  return (
    <div style={styles.page}>
      {/* BACKGROUND */}
      <div style={styles.bg}></div>

      {/* OVERLAY */}
      <div style={styles.overlay}></div>

      {/* SIGNUP CARD */}
      <div style={styles.card}>
        <h1 style={styles.title}>Create Account</h1>

        <p style={styles.subtitle}>
          User Registration
        </p>

        <form onSubmit={handleSubmit}>
          <input
            style={styles.input}
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
          />

          <input
            style={styles.input}
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
          />

          <input
            style={styles.input}
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
          />

          {error && (
            <p style={styles.error}>
              {error}
            </p>
          )}

          <button
            type="submit"
            style={styles.button}
          >
            Create Account
          </button>
        </form>

        <p style={styles.footer}>
          Already have an account?{" "}
          <span
            style={styles.link}
            onClick={() => navigate("/user-login")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}

export default UserSignup;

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

    width: "360px",
    padding: "32px",
    borderRadius: "18px",

    background: "rgba(255,255,255,0.12)",
    backdropFilter: "blur(20px)",
    WebkitBackdropFilter: "blur(20px)",

    border: "1px solid rgba(255,255,255,0.2)",
    boxShadow: "0 20px 60px rgba(0,0,0,0.5)",

    textAlign: "center",
    color: "#fff",
  },

  title: {
    fontSize: "28px",
    fontWeight: "700",
    marginBottom: "6px",
  },

  subtitle: {
    fontSize: "13px",
    color: "#ddd",
    marginBottom: "25px",
  },

  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "12px",
    borderRadius: "10px",
    border: "none",
    outline: "none",
    fontSize: "14px",
    boxSizing: "border-box",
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
    marginTop: "5px",
  },

  error: {
    color: "#ff6b6b",
    fontSize: "12px",
    marginBottom: "10px",
  },

  footer: {
    marginTop: "18px",
    fontSize: "14px",
    color: "#ddd",
  },

  link: {
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
  },
};