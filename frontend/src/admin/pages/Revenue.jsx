import { useEffect, useState } from "react";
import axios from "axios";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import Layout from "../components/Layout";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function Revenue() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios
      .get("https://cloud-kitchen-api-37qt.onrender.com/api/orders")
      .then((res) => setOrders(res.data))
      .catch((err) => console.log(err));
  }, []);

  /* REVENUE CALCULATIONS */

  const totalRevenue = orders.reduce(
    (sum, order) => sum + (order.totalPrice || 0),
    0
  );

  const totalOrders = orders.length;

  const avgOrder =
    totalOrders > 0
      ? Math.round(totalRevenue / totalOrders)
      : 0;

  /* GROUP BY DATE */

  const groupedByDate = {};

  orders.forEach((order) => {
    const date = new Date(
      order.createdAt
    ).toLocaleDateString();

    if (!groupedByDate[date]) {
      groupedByDate[date] = 0;
    }

    groupedByDate[date] += order.totalPrice;
  });

  /* CHART DATA */

  const labels = Object.keys(groupedByDate);
  const dataValues = Object.values(groupedByDate);

  const data = {
    labels,
    datasets: [
      {
        label: "Daily Revenue",
        data: dataValues,
        backgroundColor: "#800020",
        borderRadius: 8,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
      },
    },
  };

  return (
    <Layout>
      <div style={styles.page}>
        <h1 style={styles.title}>
          Revenue Analytics
        </h1>

        {/* STATS */}

        <div style={styles.statsGrid}>
          <div
            style={styles.card}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform =
                "translateY(-5px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform =
                "translateY(0)";
            }}
          >
            <h4>Total Revenue</h4>
            <h2 style={styles.value}>
              ₹{totalRevenue}
            </h2>
          </div>

          <div
            style={styles.card}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform =
                "translateY(-5px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform =
                "translateY(0)";
            }}
          >
            <h4>Total Orders</h4>
            <h2 style={styles.value}>
              {totalOrders}
            </h2>
          </div>

          <div
            style={styles.card}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform =
                "translateY(-5px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform =
                "translateY(0)";
            }}
          >
            <h4>Average Order Value</h4>
            <h2 style={styles.value}>
              ₹{avgOrder}
            </h2>
          </div>
        </div>

        {/* CHART */}

        <div style={styles.chartCard}>
          <Bar data={data} options={options} />
        </div>
      </div>
    </Layout>
  );
}

export default Revenue;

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

  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px",
    marginBottom: "25px",
  },

  card: {
    background: "#fff",
    borderRadius: "15px",
    padding: "20px",
    textAlign: "center",
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
    transition: "0.3s ease",
    cursor: "pointer",
  },

  value: {
    color: "#800020",
    marginTop: "10px",
    fontSize: "28px",
  },

  chartCard: {
    background: "#fff",
    borderRadius: "15px",
    padding: "25px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
  },
};