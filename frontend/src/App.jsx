import { BrowserRouter, Routes, Route } from "react-router-dom";

/* ================= ADMIN ================= */
import Dashboard from "./admin/pages/Dashboard";
import Orders from "./admin/pages/Orders";
import Menu from "./admin/pages/Menu";
import Revenue from "./admin/pages/Revenue";
import Customers from "./admin/pages/Customers";
import Settings from "./admin/pages/Settings";
import Login from "./admin/pages/Login";

/* ================= ENTRY ================= */
import LoginBoard from "./LoginBoard";

/* ================= USER ================= */
import UserHome from "./user/pages/Home";
import UserMenu from "./user/pages/Menu";
import Cart from "./user/pages/Cart";
import MyOrders from "./user/pages/MyOrders";
import UserLogin from "./user/pages/UserLogin";
import UserSignup from "./user/pages/UserSignup";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ================= ENTRY ================= */}
        <Route path="/" element={<LoginBoard />} />

        {/* ================= ADMIN ================= */}
        <Route path="/admin-login" element={<Login />} />
        <Route path="/admin" element={<Dashboard />} />
        <Route path="/admin/menu" element={<Menu />} />
        <Route path="/admin/orders" element={<Orders />} />
        <Route path="/admin/revenue" element={<Revenue />} />
        <Route path="/admin/customers" element={<Customers />} />
        <Route path="/admin/settings" element={<Settings />} />

        {/* ================= USER AUTH ================= */}
        <Route path="/user-login" element={<UserLogin />} />
        <Route path="/user-signup" element={<UserSignup />} />

        {/* ================= USER APP ================= */}
        <Route path="/user" element={<UserHome />} />
        <Route path="/user/menu" element={<UserMenu />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/my-orders" element={<MyOrders />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;