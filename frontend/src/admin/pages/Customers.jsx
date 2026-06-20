import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/Layout";

function Customers() {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    axios
      .get("https://cloud-kitchen-api-37qt.onrender.com/api/orders")
      .then((res) => {
        const orders = res.data;

        const map = {};

        orders.forEach((order) => {
          const name = order.customerName;

          if (!map[name]) {
            map[name] = {
              name,
              totalOrders: 0,
              totalSpent: 0,
            };
          }

          map[name].totalOrders += 1;
          map[name].totalSpent += order.totalPrice;
        });

        const sorted = Object.values(map).sort(
          (a, b) => b.totalSpent - a.totalSpent
        );

        setCustomers(sorted);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <Layout>
      <div style={styles.page}>
        <h1 style={styles.title}> Top Customers</h1>

        <div style={styles.container}>
          {customers.map((c, index) => (
            <div
              key={index}
              style={{
                ...styles.card,
                background:
  index === 0
    ? "linear-gradient(135deg,#fff7e6,#ffe4b5)"   // gold
    : index === 1
    ? "linear-gradient(135deg,#f0f0f0,#d9d9d9)"   // silver
    : index === 2
    ? "linear-gradient(135deg,#f7e7d3,#d2a679)"   // bronze
    : "#fff",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform =
                  "translateY(-6px)";
                e.currentTarget.style.boxShadow =
                  "0 15px 35px rgba(128,0,32,0.15)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform =
                  "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 8px 20px rgba(0,0,0,0.08)";
              }}
            >
              <div style={styles.header}>
                <div style={styles.rankBadge}>
                  {index === 0
                    ? "🥇"
                    : index === 1
                    ? "🥈"
                    : index === 2
                    ? "🥉"
                    : "👤"}
                </div>

                <div>
                  <h2 style={styles.customerName}>
                    {c.name}
                  </h2>

                  {index === 0 && (
                    <p style={styles.topCustomer}>
                      👑 Highest Spending Customer
                    </p>
                  )}
                </div>
              </div>

              <div style={styles.statsRow}>
                <div style={styles.statBox}>
                  <span style={styles.statLabel}>
                    Orders
                  </span>

                  <h3 style={styles.statValue}>
                    {c.totalOrders}
                  </h3>
                </div>

                <div style={styles.statBox}>
                  <span style={styles.statLabel}>
                    Total Spent
                  </span>

                  <h3 style={styles.money}>
                    ₹{c.totalSpent}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}

export default Customers;

/* ================= STYLES ================= */

const styles = {
  page: {
    maxWidth: "1100px",
    margin: "0 auto",
    padding: "20px",
  },

  title: {
    color: "#800020",
    marginBottom: "25px",
    fontSize: "32px",
    fontWeight: "700",
  },

  container: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },

  card: {
    borderRadius: "18px",
    padding: "22px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
    transition: "0.3s",
    cursor: "pointer",
  },

  header: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    marginBottom: "18px",
  },

  rankBadge: {
    width: "55px",
    height: "55px",
    borderRadius: "50%",
    background: "#800020",
    color: "#fff",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "24px",
  },

  customerName: {
    margin: 0,
    fontSize: "24px",
    color: "#800020",
    fontWeight: "700",
  },

  topCustomer: {
    marginTop: "5px",
    color: "#666",
    fontSize: "14px",
  },

  statsRow: {
    display: "flex",
    justifyContent: "space-between",
    gap: "20px",
    flexWrap: "wrap",
  },

  statBox: {
    flex: 1,
    minWidth: "180px",
    background: "#fafafa",
    padding: "15px",
    borderRadius: "12px",
  },

  statLabel: {
    color: "#777",
    fontSize: "14px",
  },

  statValue: {
    margin: "8px 0 0",
    color: "#333",
    fontSize: "24px",
  },

  money: {
    margin: "8px 0 0",
    color: "#800020",
    fontSize: "24px",
    fontWeight: "700",
  },
};