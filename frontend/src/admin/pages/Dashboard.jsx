import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import axios from "axios";

import {
  FaShoppingCart,
  FaUtensils,
  FaRupeeSign,
  FaUsers,
} from "react-icons/fa";

function Dashboard() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [menu, setMenu] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/");
      return;
    }

    fetchData();
    const interval = setInterval(fetchData, 5000);

    return () => clearInterval(interval);
  }, []);

  const fetchData = async () => {
    const o = await axios.get("https://cloud-kitchen-api-37qt.onrender.com/api/orders");
    const m = await axios.get("https://cloud-kitchen-api-37qt.onrender.com/api/menu");

    setOrders(o.data);
    setMenu(m.data);
  };

  const revenue = orders.reduce(
    (sum, order) => sum + (order.totalPrice || 0),
    0
  );

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  // ⭐ FLOAT EFFECT
  const handleEnter = (e) => {
    e.currentTarget.style.transform = "translateY(-10px) scale(1.05)";
    e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.25)";
  };

  const handleLeave = (e) => {
    e.currentTarget.style.transform = "translateY(0) scale(1)";
    e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.15)";
  };

  return (
    <Layout>
      <div style={styles.page}>
        <div style={styles.wrapper}>
          
          {/* CARDS */}
          <div style={styles.container}>

            <div
              style={{ ...styles.card, background: "linear-gradient(135deg,#d7a6a6,#c97c7c)" }}
              onMouseEnter={handleEnter}
              onMouseLeave={handleLeave}
            >
              <FaShoppingCart size={18} />
              <h4>Orders</h4>
              <h3>{orders.length}</h3>
            </div>

            <div
              style={{ ...styles.card, background: "linear-gradient(135deg,#b6a6d9,#9b8ac4)" }}
              onMouseEnter={handleEnter}
              onMouseLeave={handleLeave}
            >
              <FaUtensils size={18} />
              <h4>Menu</h4>
              <h3>{menu.length}</h3>
            </div>

            <div
              style={{ ...styles.card, background: "linear-gradient(135deg,#e6c29f,#d6a77a)" }}
              onMouseEnter={handleEnter}
              onMouseLeave={handleLeave}
            >
              <FaRupeeSign size={18} />
              <h4>Revenue</h4>
              <h3>₹{revenue}</h3>
            </div>

            <div
              style={{ ...styles.card, background: "linear-gradient(135deg,#a7c7e7,#7faad6)" }}
              onMouseEnter={handleEnter}
              onMouseLeave={handleLeave}
            >
              <FaUsers size={18} />
              <h4>Customers</h4>
              <h3>{orders.length}</h3>
            </div>

          </div>

          {/* LOGOUT */}
          <div style={styles.logoutWrapper}>
            <button onClick={logout} style={styles.btn}>
              Logout
            </button>
          </div>

        </div>
      </div>
    </Layout>
  );
}

export default Dashboard;

/* ================= ONLY SPACING FIX ================= */

const styles = {
  page: {
    width: "100%",
    height: "100%",
  },

  wrapper: {
    height: "calc(100vh - 40px)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "center",
  },

  container: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 140px)",
    gap: "18px",
    marginTop: "40px",
  },

  card: {
    width: "140px",
    height: "110px",
    borderRadius: "15px",
    color: "#fff",

    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",

    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
    transition: "all 0.3s ease",
    cursor: "pointer",
  },

  logoutWrapper: {
    width: "100%",
    display: "flex",
    justifyContent: "center",
    paddingBottom: "20px",
  },

  btn: {
    padding: "10px 20px",
    border: "none",
    background: "#111",
    color: "#fff",
    borderRadius: "8px",
    cursor: "pointer",
  },
};