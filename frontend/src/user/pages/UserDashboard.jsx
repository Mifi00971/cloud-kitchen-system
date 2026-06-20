import { useEffect, useState } from "react";

function UserDashboard() {
  const [orders, setOrders] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user) return;

    fetch(`https://cloud-kitchen-api-37qt.onrender.com/api/orders/user/${user._id}`)
      .then((res) => res.json())
      .then((data) => setOrders(data));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Welcome {user?.name}</h2>

      {orders.length === 0 ? (
        <p>No orders yet</p>
      ) : (
        orders.map((order) => (
          <div key={order._id}>
            <p>Total: ₹{order.totalAmount}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default UserDashboard;