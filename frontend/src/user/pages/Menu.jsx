import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Menu() {
  const [menu, setMenu] = useState([]);
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    fetchMenu();

    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      const savedCart =
        JSON.parse(localStorage.getItem(`cart_${user._id}`)) || [];
      setCart(savedCart);
    }
  }, []);

  const fetchMenu = async () => {
    const res = await axios.get("https://cloud-kitchen-api-37qt.onrender.com/api/menu");
    setMenu(res.data || []);
  };

  const addToCart = (item) => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      alert("Please login first");
      navigate("/user-login");
      return;
    }

    setCart((prev) => {
      const existing = prev.find((i) => i._id === item._id);

      let updated;

      if (existing) {
        updated = prev.map((i) =>
          i._id === item._id ? { ...i, qty: i.qty + 1 } : i
        );
      } else {
        updated = [
          ...prev,
          {
            _id: item._id,
            name: item.name,
            price: Number(item.price) || 0,
            image: item.image,
            qty: 1,
          },
        ];
      }

      localStorage.setItem(
        `cart_${user._id}`,
        JSON.stringify(updated)
      );

      return updated;
    });
  };

  const totalItems = cart.reduce((sum, i) => sum + (i.qty || 0), 0);

  const categories = [
    "ALL",
    ...new Set(menu.map((item) => item.category || "Other")),
  ];

  const filteredMenu = menu.filter((item) => {
    const matchSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchFilter =
      filter === "ALL" ||
      (item.category || "Other").toLowerCase() === filter.toLowerCase();

    return matchSearch && matchFilter;
  });

  return (
    <div style={styles.page}>

      {/* HEADER */}
      <div style={styles.header}>
        <div style={styles.topRow}>
          <div
            style={styles.menuIcon}
            onClick={() => setSidebarOpen(true)}
          >
            <div style={styles.line}></div>
            <div style={styles.line}></div>
            <div style={styles.line}></div>
          </div>

          <div>
            <h1 style={styles.title}>🍽 Food Menu</h1>
            <p style={styles.subTitle}>
              Delicious food delivered to your door
            </p>
          </div>
        </div>
      </div>

      {/* SEARCH */}
      <input
        placeholder="Search food..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.search}
      />

      {/* OVERLAY */}
      {sidebarOpen && (
        <div
          style={styles.overlay}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <div
        style={{
          ...styles.sidebar,
          transform: sidebarOpen
            ? "translateX(0)"
            : "translateX(-100%)",
        }}
      >
        <h3 style={{ color: "#800020", marginBottom: "15px" }}>
          Filters
        </h3>

        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setFilter(cat);
              setSidebarOpen(false);
            }}
            style={{
              ...styles.filterBtn,
              background:
                filter === cat
                  ? "linear-gradient(135deg,#800020,#a52a2a)"
                  : "#fff",
              color: filter === cat ? "#fff" : "#800020",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* MENU GRID */}
      <div style={styles.grid}>
        {filteredMenu.map((item) => (
          <div key={item._id} style={styles.card}>

            {/* ✅ FIXED IMAGE BOX */}
            <div style={styles.imageWrapper}>
              <img src={item.image} style={styles.image} />
            </div>

            <div style={styles.content}>
              <h3>{item.name}</h3>
              <p style={styles.price}>₹{Number(item.price) || 0}</p>

              <button
                style={styles.addBtn}
                onClick={() => addToCart(item)}
              >
                + Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* CART */}
      <div onClick={() => navigate("/cart")} style={styles.cartBtn}>
        🛒
        {totalItems > 0 && (
          <span style={styles.badge}>{totalItems}</span>
        )}
      </div>

      {/* ORDERS */}
      <div onClick={() => navigate("/my-orders")} style={styles.orderBtn}>
        📦
      </div>
    </div>
  );
}

export default Menu;

/* ================= FIXED STYLES ONLY IMAGE ================= */

const styles = {
  page: {
  minHeight: "100vh",
  width: "100vw",          // ✅ ensures full screen width
  boxSizing: "border-box", // ✅ prevents overflow
  padding: "20px",
  background: "linear-gradient(135deg,#fff1eb,#f7d9e3)",
  overflowX: "hidden",     // ✅ stops right cut issue
},

  header: {
  textAlign: "center",
  marginBottom: "12px",
  color: "#800020",
},

topRow: {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "12px",
  flexWrap: "wrap",   // ✅ prevents overflow on small screens
},

menuIcon: {
  width: "28px",
  height: "20px",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  cursor: "pointer",
},

line: {
  height: "3px",
  background: "#800020",
  borderRadius: "5px",
},

title: {
  margin: 0,
  fontSize: "26px",
  fontWeight: "600",
},

subTitle: {
  margin: "6px 0 0 0",
  fontSize: "13px",
  opacity: 0.75,
},

search: {
  width: "100%",          // full safe width
  maxWidth: "100%",       // prevent overflow
  boxSizing: "border-box",// ⭐ IMPORTANT FIX
  padding: "12px",
  borderRadius: "12px",
  border: "1px solid #ddd",
  margin: "12px 0 18px 0",
},
  grid: {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  gap: "15px",
  width: "100%",        // ⭐ prevents overflow
  boxSizing: "border-box",
},

  card: {
    background: "#fff",
    borderRadius: "15px",
    overflow: "hidden",
    boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
  },

  /* ⭐ FIX: IMAGE WILL ALWAYS FIT FULLY */
  imageWrapper: {
    width: "100%",
    height: "160px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#fff",
    overflow: "hidden",
  },

  image: {
    maxWidth: "100%",
    maxHeight: "100%",
    objectFit: "contain",   // ⭐ IMPORTANT FIX (no cropping ever)
  },

  content: {
    padding: "12px",
    textAlign: "center",
  },

  price: {
    color: "#800020",
    fontWeight: "bold",
  },

  addBtn: {
    marginTop: "8px",
    background: "linear-gradient(135deg,#800020,#a52a2a)",
    color: "#fff",
    border: "none",
    padding: "8px",
    borderRadius: "8px",
    cursor: "pointer",
    width: "100%",
  },

  cartBtn: {
    position: "fixed",
    bottom: "20px",
    right: "20px",
    width: "55px",
    height: "55px",
    borderRadius: "50%",
    background: "#800020",
    color: "#fff",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "22px",
  },

  orderBtn: {
    position: "fixed",
    bottom: "90px",
    right: "20px",
    width: "55px",
    height: "55px",
    borderRadius: "50%",
    background: "#a52a2a",
    color: "#fff",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "22px",
  },

  badge: {
    position: "absolute",
    top: "-5px",
    right: "-5px",
    background: "#000",
    color: "#fff",
    width: "18px",
    height: "18px",
    borderRadius: "50%",
    fontSize: "12px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  sidebar: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "250px",
    height: "100%",
    background: "#fff",
    padding: "15px",
    zIndex: 1000,
    boxShadow: "2px 0 10px rgba(0,0,0,0.2)",
    transition: "0.3s",
  },

  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.4)",
    zIndex: 999,
  },

  filterBtn: {
    display: "block",
    width: "100%",
    marginBottom: "8px",
    padding: "8px",
    borderRadius: "8px",
    border: "1px solid #800020",
    cursor: "pointer",
  },
};