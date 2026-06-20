import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/Layout";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [menu, setMenu] = useState([]);

  /* FETCH ORDERS */
  const fetchOrders = () => {
    axios
      .get("https://cloud-kitchen-api-37qt.onrender.com/api/orders")
      .then((res) => setOrders(res.data))
      .catch((err) => console.log(err));
  };
  const fetchMenu = () => {
  axios
    .get("https://cloud-kitchen-api-37qt.onrender.com/api/menu")
    .then((res) => setMenu(res.data))
    .catch((err) => console.log(err));
};

 useEffect(() => {
  fetchOrders();
  fetchMenu();
}, []);

  /* UPDATE STATUS */
  const updateStatus = async (id, status) => {
    await axios.put(`https://cloud-kitchen-api-37qt.onrender.com/api/orders/${id}`, {
      status,
    });

    fetchOrders();
  };
  const getPrice = (itemName) => {
  const food = menu.find(
    (m) =>
      m.name?.trim().toLowerCase() ===
      itemName?.trim().toLowerCase()
  );

  return food?.price || 0;
};

  return (
    <Layout>
      <div style={styles.page}>
        <h1 style={styles.title}> Orders Management</h1>

        {orders.map((order) => (
          <div key={order._id} style={styles.card}>
            
            {/* CUSTOMER NAME */}
            <h2 style={styles.customerName}>
              {order.customerName}
            </h2>

            {/* ITEMS */}
            <div style={styles.itemsContainer}>
              {order.items?.map((item, index) => (
                <div key={index} style={styles.itemRow}>
                  
                  {/* IMAGE */}
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.name}
                      style={styles.itemImage}
                    />
                  )}

                  {/* NAME + QTY */}
                  {/* NAME + QTY + PRICE */}
<div style={styles.itemInfo}>

  <div style={styles.itemTop}>
    <h4 style={styles.itemName}>
      {item.name}
    </h4>
<span style={styles.itemPrice}>
  ₹{getPrice(item.name)}
</span>
  </div>

  <p style={styles.itemQty}>
    Qty × {item.qty}
  </p>

</div>

                </div>
              ))}
            </div>

            {/* TOTAL */}
            <p style={styles.total}>
               Total: ₹{order.totalPrice}
            </p>

            {/* STATUS */}
            <div
              style={{
                ...styles.status,
                background:
                  order.status === "Delivered"
                    ? "#e8f7ee"
                    : order.status === "Preparing"
                    ? "#fff5e6"
                    : "#ffeaea",

                color:
                  order.status === "Delivered"
                    ? "green"
                    : order.status === "Preparing"
                    ? "#d97706"
                    : "#dc2626",
              }}
            >
               {order.status}
            </div>

            {/* BUTTONS */}
            <div style={styles.buttonRow}>
              <button
                style={styles.pendingBtn}
                onClick={() =>
                  updateStatus(order._id, "Pending")
                }
              >
                Pending
              </button>

              <button
                style={styles.preparingBtn}
                onClick={() =>
                  updateStatus(order._id, "Preparing")
                }
              >
                Preparing
              </button>

              <button
                style={styles.deliveredBtn}
                onClick={() =>
                  updateStatus(order._id, "Delivered")
                }
              >
                Delivered
              </button>
            </div>

          </div>
        ))}
      </div>
    </Layout>
  );
}

export default Orders;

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
  },

  card: {
    background: "#fff",
    borderRadius: "15px",
    padding: "20px",
    marginBottom: "20px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
  },

  customerName: {
    fontSize: "24px",
    fontWeight: "700",
    color: "#800020",
    marginBottom: "20px",
  },

  itemsContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },

  itemRow: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    background: "#fafafa",
    padding: "10px",
    borderRadius: "10px",
  },

  itemImage: {
    width: "70px",
    height: "70px",
    borderRadius: "10px",
    objectFit: "cover",
  },

  itemInfo: {
  flex: 1,
  display: "flex",
  flexDirection: "column",
},
itemTop: {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
},

itemPrice: {
  fontSize: "16px",
  fontWeight: "700",
  color: "#800020",
},

  itemName: {
    margin: 0,
    fontSize: "16px",
    fontWeight: "600",
  },

  itemQty: {
    margin: "5px 0 0",
    color: "#666",
    fontSize: "14px",
  },

  total: {
    marginTop: "15px",
    fontWeight: "600",
    fontSize: "16px",
  },

  status: {
    display: "inline-block",
    padding: "8px 14px",
    borderRadius: "20px",
    fontWeight: "600",
    marginBottom: "15px",
  },

  buttonRow: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "10px",
    marginTop: "18px",
  },

  pendingBtn: {
    background: "#dc3545",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    borderRadius: "8px",
    cursor: "pointer",
  },

  preparingBtn: {
    background: "#ff9800",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    borderRadius: "8px",
    cursor: "pointer",
  },

  deliveredBtn: {
    background: "#28a745",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    borderRadius: "8px",
    cursor: "pointer",
  },
};