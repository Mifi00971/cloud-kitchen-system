import { useNavigate } from "react-router-dom";
import RequireUserAuth from "./RequireUserAuth";

function Home() {
  const navigate = useNavigate();

  return (
    <RequireUserAuth>
      <div>
        <h1>🍔 Cloud Kitchen</h1>

        <button onClick={() => navigate("/user/menu")}>
          Menu
        </button>

        <button onClick={() => navigate("/cart")}>
          Cart
        </button>
      </div>
    </RequireUserAuth>
  );
}

export default Home;