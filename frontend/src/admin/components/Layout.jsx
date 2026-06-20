import Sidebar from "./Sidebar";

function Layout({ children }) {
  return (
    <div style={styles.wrapper}>
      <Sidebar />

      <div style={styles.content}>
        {children}
      </div>
    </div>
  );
}

export default Layout;

const styles = {
  wrapper: {
    width: "100vw",
    minHeight: "100vh",
    display: "flex",
  },

  content: {
    marginLeft: "240px",
    width: "calc(100vw - 240px)",
    minHeight: "100vh",

    background: "#f6f6f6",

    padding: "20px",
    boxSizing: "border-box",

    overflowY: "auto",
  },
};