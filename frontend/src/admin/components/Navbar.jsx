function Navbar() {
  return (
    <div
      style={{
        height: "70px",
        background: "white",
        padding: "20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0 2px 5px #ddd",
      }}
    >
      <input
        type="text"
        placeholder="Search..."
        style={{
          padding: "10px",
          width: "250px",
          borderRadius: "5px",
          border: "1px solid #ccc",
        }}
      />

      <div>
        🔔 Admin
      </div>
    </div>
  );
}

export default Navbar;