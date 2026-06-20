import { useEffect, useState } from "react";
import axios from "axios";

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [menu, setMenu] = useState([]); // 🔥 ADD MENU

  useEffect(() => {
    fetchOrders();
    fetchMenu();
  }, []);

  const fetchMenu = async () => {
    try {
      const res = await axios.get("https://cloud-kitchen-api-37qt.onrender.com/api/menu");
      setMenu(res.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchOrders = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user) return;

      const res = await axios.get(
        `https://cloud-kitchen-api-37qt.onrender.com/api/orders/user/${user._id}`
      );

      setOrders(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const cancelOrder = async (id) => {
    try {
      const confirmCancel = window.confirm("Cancel this order?");
      if (!confirmCancel) return;

      await axios.put(`https://cloud-kitchen-api-37qt.onrender.com/api/orders/${id}`, {
        status: "Cancelled",
      });

      fetchOrders();
    } catch (err) {
      console.log(err);
    }
  };

  const reorder = async (order) => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) return;

    try {
      const res = await axios.get("https://cloud-kitchen-api-37qt.onrender.com/api/menu");
      const menu = res.data;

      const cartItems = order.items.map((item) => {
        const menuItem =
          menu.find((m) => m._id === item.productId) ||
          menu.find((m) => m.name === item.name);

        return {
          _id: item.productId || item._id,
          name: item.name,
          qty: item.qty,
          price: menuItem ? Number(menuItem.price) : 0,
          image: item.image || "",
        };
      });

      localStorage.setItem(`cart_${user._id}`, JSON.stringify(cartItems));

      alert("Items added to cart ");
      window.location.href = "/cart";
    } catch (err) {
      console.log(err);
      alert("Reorder failed");
    }
  };

  return (
    <div style={styles.page}>
      <h2 style={styles.title}> My Orders</h2>

      {orders.length === 0 ? (
        <p style={styles.empty}>No orders found</p>
      ) : (
        orders.map((order) => (
          <div key={order._id} style={styles.card}>

            {/* STATUS */}
            <div style={styles.top}>
              <h3 style={styles.statusTitle}>
                {" "}
                <span
                  style={{
                    ...styles.statusBadge,
                    background:
  order.status === "Pending"
    ? "#fdecea"
    : order.status === "Preparing"
    ? "#fff4d6"
    : order.status === "Delivered"
    ? "#d4edda"
    : "#e2e3e5",

                    color:
  order.status === "Pending"
    ? "#e53935"        // 🔴 Red
    : order.status === "Preparing"
    ? "#ffb300"        // 🟡 Yellow
    : order.status === "Delivered"
    ? "#2e7d32"        // 🟢 Green
    : "#333",
                  }}
                >
                  {order.status}
                </span>
              </h3>

              <p style={styles.orderId}>
                Order ID: {order._id.slice(-6)}
              </p>
            </div>

            {/* ITEMS */}
            <div style={styles.items}>
              {order.items.map((item, index) => {
                const menuItem =
                  menu.find((m) => m._id === item.productId) ||
                  menu.find((m) => m.name === item.name);

                const price = menuItem ? menuItem.price : 0;

                return (
                  <div key={index} style={styles.itemRow}>
                    <img
                      src={item.image || "https://via.placeholder.com/80"}
                      style={styles.image}
                    />

                    <span style={styles.itemText}>
                      {item.name} × {item.qty}
                    </span>

                    <span style={styles.itemPrice}>₹{price}</span>
                  </div>
                );
              })}
            </div>

            <div style={styles.totalBox}>
              <h3 style={styles.total}>
                Total: ₹{order.totalPrice}
              </h3>
            </div>

            <div style={styles.buttons}>
              <button
                onClick={() => reorder(order)}
                style={styles.reorderBtn}
              >
                Reorder
              </button>

              {order.status === "Pending" && (
                <button
                  onClick={() => cancelOrder(order._id)}
                  style={styles.cancelBtn}
                >
                  Cancel
                </button>
              )}
            </div>

          </div>
        ))
      )}
    </div>
  );
}

export default MyOrders;

/* ================= STYLES ================= */

const styles = {
  page: {
    minHeight: "100vh",
    width: "100vw",
    padding: "25px",
    fontFamily: "Segoe UI",
    boxSizing: "border-box",
    background: "linear-gradient(135deg, #fff1eb, #f7d9e3)",
    overflowX: "hidden",
  },

  title: {
    textAlign: "center",
    marginBottom: "20px",
    fontSize: "26px",
    fontWeight: "bold",
    color: "#222",
  },

  empty: {
    textAlign: "center",
    color: "#777",
  },

  card: {
    background: "#fff",
    borderRadius: "14px",
    padding: "15px",
    marginBottom: "15px",
    boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
    border: "1px solid #eee",
  },

  top: {
    textAlign: "center",
    marginBottom: "10px",
  },

  statusTitle: {
    margin: 0,
    color: "#333",
  },

  statusBadge: {
    padding: "4px 10px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "bold",
    display: "inline-block",
  },

  orderId: {
    margin: "5px 0",
    color: "#888",
    fontSize: "13px",
  },

  items: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },

  itemRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "12px",
    padding: "8px",
    borderRadius: "8px",
    background: "#fafafa",
  },

  image: {
    width: "85px",
    height: "85px",
    objectFit: "cover",
    borderRadius: "8px",
    border: "1px solid #ddd",
  },

  itemText: {
    flex: 1,
    fontSize: "14px",
    color: "#333",
  },

  itemPrice: {
    fontWeight: "bold",
    color: "#111",
  },

  totalBox: {
    marginTop: "10px",
    paddingTop: "10px",
    textAlign: "right",
  },

  total: {
    margin: 0,
    color: "#111",
  },

  buttons: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    marginTop: "12px",
  },

  reorderBtn: {
    padding: "8px 14px",
    background: "#111",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },

  cancelBtn: {
    padding: "8px 14px",
    background: "#e53935",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
};