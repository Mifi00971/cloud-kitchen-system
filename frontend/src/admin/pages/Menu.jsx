import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/Layout";

function Menu() {
  const [items, setItems] = useState([]);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState("");

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [showEdit, setShowEdit] = useState(false);
  const [editId, setEditId] = useState("");
  const [editName, setEditName] = useState("");
  const [editPrice, setEditPrice] = useState("");
  const [editCategory, setEditCategory] = useState("");

  useEffect(() => {
    fetchMenu();
  }, []);

  const fetchMenu = async () => {
    const res = await axios.get("https://cloud-kitchen-api-37qt.onrender.com/api/menu");
    setItems(res.data);
  };

  const uploadImage = async (file) => {
    const formData = new FormData();
    formData.append("image", file);

    const res = await axios.post("https://cloud-kitchen-api-37qt.onrender.com/api/upload", formData);
    return res.data.imageUrl;
  };

  const addFood = async () => {
    await axios.post("https://cloud-kitchen-api-37qt.onrender.com/api/menu", {
      name,
      price,
      category,
      image,
    });

    setName("");
    setPrice("");
    setCategory("");
    setImage("");
    fetchMenu();
  };

  const deleteFood = async (id) => {
    await axios.delete(`https://cloud-kitchen-api-37qt.onrender.com/api/menu/${id}`);
    fetchMenu();
  };

  const openEdit = (item) => {
    setEditId(item._id);
    setEditName(item.name);
    setEditPrice(item.price);
    setEditCategory(item.category);
    setShowEdit(true);
  };

  const updateFood = async () => {
    await axios.put(`https://cloud-kitchen-api-37qt.onrender.com/api/menu/${editId}`, {
      name: editName,
      price: editPrice,
      category: editCategory,
    });

    setShowEdit(false);
    fetchMenu();
  };

  const filteredItems = items.filter((item) => {
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "All" || item.category === filter;
    return matchSearch && matchFilter;
  });

  return (
    <Layout>
      {/* ✅ CENTER WRAPPER (IMPORTANT FIX) */}
      <div style={styles.page}>
        
        <h1 style={styles.title}>🍽 Menu Management</h1>

        {/* ADD FOOD */}
        <div style={styles.addCard}>
          <input style={styles.input} placeholder="Food Name" value={name} onChange={(e) => setName(e.target.value)} />
          <input style={styles.input} placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} />
          <input style={styles.input} placeholder="Category" value={category} onChange={(e) => setCategory(e.target.value)} />

          <input
            type="file"
            onChange={async (e) => {
              const file = e.target.files[0];
              const url = await uploadImage(file);
              setImage(url);
            }}
          />

          <button style={styles.addBtn} onClick={addFood}>
            ➕ Add Food
          </button>
        </div>

        {/* SEARCH */}
        <div style={styles.filterBar}>
          <input
            style={styles.input}
            placeholder="Search food..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            style={styles.input}
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option>All</option>
            <option>Fast Food</option>
            <option>Rice</option>
            <option>Snacks</option>
          </select>
        </div>

        {/* MENU GRID */}
        <div style={styles.grid}>
          {filteredItems.map((item) => (
            <div key={item._id} style={styles.card}>
              <img src={item.image} alt={item.name} style={styles.image} />

              <div style={styles.content}>
                <h3>{item.name}</h3>
                <p>🧂 {item.category}</p>
                <p style={styles.price}>₹{item.price}</p>

                <div style={styles.actions}>
                  <button style={styles.editBtn} onClick={() => openEdit(item)}>Edit</button>
                  <button style={styles.deleteBtn} onClick={() => deleteFood(item._id)}>Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* EDIT MODAL */}
        {showEdit && (
          <div style={styles.modal}>
            <div style={styles.modalBox}>
              <h2>Edit Food</h2>

              <input value={editName} onChange={(e) => setEditName(e.target.value)} />
              <input value={editPrice} onChange={(e) => setEditPrice(e.target.value)} />
              <input value={editCategory} onChange={(e) => setEditCategory(e.target.value)} />

              <button onClick={updateFood}>Update</button>
              <button onClick={() => setShowEdit(false)}>Close</button>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}

export default Menu;

/* ================= ONLY CENTER FIX ================= */

const styles = {
  page: {
    width: "100%",
    minHeight: "100vh",

    display: "flex",
    flexDirection: "column",
    alignItems: "center",   // ⭐ CENTER HORIZONTALLY
    padding: "20px",
  },

  title: {
    color: "#800020",
    marginBottom: "20px",
  },

  addCard: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
    background: "#fff",
    padding: "15px",
    borderRadius: "12px",
    marginBottom: "15px",
    justifyContent: "center",
  },

  filterBar: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },

  input: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ddd",
  },

  addBtn: {
    background: "linear-gradient(135deg,#800020,#a52a2a)",
    color: "#fff",
    border: "none",
    padding: "10px 14px",
    borderRadius: "8px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "15px",
    width: "100%",
    maxWidth: "1000px",   // ⭐ CENTER LIMIT
  },

  card: {
    background: "#fff",
    borderRadius: "14px",
    overflow: "hidden",
    boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
  },

  image: {
    width: "100%",
    height: "140px",
    objectFit: "cover",
  },

  content: {
    padding: "12px",
  },

  price: {
    color: "#800020",
    fontWeight: "bold",
  },

  actions: {
    display: "flex",
    gap: "10px",
    marginTop: "10px",
  },

  editBtn: {
    background: "#333",
    color: "#fff",
    padding: "6px 10px",
    borderRadius: "6px",
    border: "none",
  },

  deleteBtn: {
    background: "#800020",
    color: "#fff",
    padding: "6px 10px",
    borderRadius: "6px",
    border: "none",
  },

  modal: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  modalBox: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
  },
};