import { Link, useLocation } from "react-router-dom";
import {
  FaChartPie,
  FaUtensils,
  FaShoppingCart,
  FaUsers,
  FaRupeeSign,
} from "react-icons/fa";

import logo from "../assets/logo.png";

function Sidebar() {
  const location = useLocation();

  const menu = [
  { name: "Dashboard", path: "/admin", icon: <FaChartPie /> },
  { name: "Menu", path: "/admin/menu", icon: <FaUtensils /> },
  { name: "Orders", path: "/admin/orders", icon: <FaShoppingCart /> },
  { name: "Customers", path: "/admin/customers", icon: <FaUsers /> },
  { name: "Revenue", path: "/admin/revenue", icon: <FaRupeeSign /> },
];

  const handleEnter = (e) => {
    e.currentTarget.style.transform = "translateX(6px) scale(1.02)";
  };

  const handleLeave = (e) => {
    e.currentTarget.style.transform = "translateX(0px) scale(1)";
  };

  return (
    <div style={styles.sidebar}>
      
      {/* LOGO */}
      <div style={styles.logoBox}>
        <div style={styles.logoFrame}>
          <img src={logo} alt="logo" style={styles.logo} />
        </div>
        <h2 style={styles.title}>Cloud Kitchen</h2>
      </div>

      {/* MENU */}
      <div style={styles.menu}>
        {menu.map((item, index) => {
          const active = location.pathname === item.path;

          return (
            <Link
              key={index}
              to={item.path}
              onMouseEnter={handleEnter}
              onMouseLeave={handleLeave}
              style={{
                ...styles.link,
                background: active
                  ? "linear-gradient(135deg,#800020,#a52a2a)"   // maroon gradient
                  : "transparent",
                boxShadow: active
                  ? "0 10px 25px rgba(128, 0, 32, 0.45)"
                  : "none",
                transform: active
                  ? "translateX(6px)"
                  : "translateX(0)",
              }}
            >
              <span
                style={{
                  ...styles.icon,
                  color: active ? "#fff" : "#bbb",
                }}
              >
                {item.icon}
              </span>

              <span style={{ fontWeight: active ? "600" : "400" }}>
                {item.name}
              </span>

              {active && <span style={styles.activeDot}></span>}
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default Sidebar;

/* ================= STYLES ================= */

const styles = {
  sidebar: {
    width: "240px",
    height: "100vh",
    background: "#0f0f0f",
    position: "fixed",
    left: 0,
    top: 0,

    display: "flex",
    flexDirection: "column",
    padding: "20px",
  },

  logoBox: {
    textAlign: "center",
    marginBottom: "30px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },

  logoFrame: {
    width: "78px",
    height: "78px",
    borderRadius: "50%",
    overflow: "hidden",

    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.2)",
    boxShadow: "0 10px 25px rgba(0,0,0,0.4)",
  },

  logo: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },

  title: {
    color: "#fff",
    fontSize: "18px",
    fontWeight: "bold",
    marginTop: "10px",
  },

  menu: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },

  link: {
    display: "flex",
    alignItems: "center",
    gap: "12px",

    padding: "12px 15px",
    borderRadius: "12px",

    color: "#ddd",
    textDecoration: "none",
    fontSize: "15px",

    transition: "all 0.25s ease",
    position: "relative",
    cursor: "pointer",
  },

  icon: {
    fontSize: "17px",
    transition: "0.3s",
  },

  activeDot: {
    position: "absolute",
    right: "12px",
    width: "8px",
    height: "8px",
    borderRadius: "50%",

    background: "#800020",
    boxShadow: "0 0 10px rgba(128, 0, 32, 0.7)",
    animation: "pulse 1.5s infinite ease-in-out",
  },
};