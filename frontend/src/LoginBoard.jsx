import { useNavigate } from "react-router-dom";
import logo from "./assets/logo.png";
import bg from "./assets/bg.jpg";

function LoginBoard() {
  const navigate = useNavigate();

  return (
    <div style={styles.page}>
      
      {/* BACKGROUND IMAGE */}
      <div style={{ ...styles.bg, backgroundImage: `url(${bg})` }} />

      {/* DARK OVERLAY */}
      <div style={styles.overlay}></div>

      {/* CONTENT */}
      <div style={styles.container}>

        {/* HEADER */}
        <div style={styles.header}>
          <img src={logo} alt="logo" style={styles.logo} />
          <h1 style={styles.title}>Cloud Kitchen</h1>
          <p style={styles.subtitle}>
            Fresh Food • Fast Delivery • Easy Ordering
          </p>
        </div>

        {/* CARDS */}
        <div style={styles.box}>

          <div
            style={styles.card}
            onClick={() => navigate("/admin-login")}
          >
            <div style={styles.icon}>👨‍💼</div>
            <h3>Admin Panel</h3>
            <p>Manage menu & orders</p>
          </div>

          <div
            style={styles.card}
            onClick={() => navigate("/user-signup")}
          >
            <div style={styles.icon}>👤</div>
            <h3>User Portal</h3>
            <p>Create account or sign in</p>
          </div>

        </div>

      </div>
    </div>
  );
}

export default LoginBoard;

/* ================= STYLES ================= */

const styles = {
  page: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    overflow: "hidden",
    fontFamily: "Segoe UI, sans-serif",
  },

  bg: {
    position: "absolute",
    width: "100%",
    height: "100%",
    backgroundSize: "cover",
    backgroundPosition: "center",
    zIndex: 0,
  },

  overlay: {
    position: "absolute",
    inset: 0,
    background: "rgba(0,0,0,0.55)",
    zIndex: 1,
  },

  container: {
    position: "relative",
    zIndex: 2,
    height: "100%",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
    padding: "20px",
  },

  header: {
    marginBottom: "25px",
  },

  logo: {
    width: "90px",
    height: "90px",
    borderRadius: "50%",
    objectFit: "cover",
    border: "4px solid #fff",
    boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
    marginBottom: "10px",
  },

  title: {
    margin: 0,
    fontSize: "36px",
    color: "#fff",
    fontWeight: "bold",
  },

  subtitle: {
    color: "#ddd",
    fontSize: "13px",
    marginTop: "6px",
  },

  box: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
    width: "100%",
    maxWidth: "400px",
  },

  card: {
    padding: "20px",
    borderRadius: "18px",
    background: "rgba(255,255,255,0.15)",
    backdropFilter: "blur(15px)",
    color: "#fff",
    cursor: "pointer",
    boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
    transition: "0.3s",
  },

  icon: {
    fontSize: "40px",
    marginBottom: "6px",
  },
};