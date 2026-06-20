import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Cart() {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (user) {
      const data =
        JSON.parse(localStorage.getItem(`cart_${user._id}`)) || [];

      const cleaned = data.map((item) => ({
        ...item,
        price: Number(item.price) || 0,
        qty: item.qty || 1,
      }));

      setCart(cleaned);
    }
  }, []);

  const updateCart = (updatedCart) => {
    setCart(updatedCart);

    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      localStorage.setItem(
        `cart_${user._id}`,
        JSON.stringify(updatedCart)
      );
    }
  };

  const increaseQty = (index) => {
    const updated = cart.map((item, i) =>
      i === index ? { ...item, qty: item.qty + 1 } : item
    );
    updateCart(updated);
  };

  const decreaseQty = (index) => {
    const updated = cart
      .map((item, i) =>
        i === index ? { ...item, qty: item.qty - 1 } : item
      )
      .filter((item) => item.qty > 0);

    updateCart(updated);
  };

  const totalAmount = cart.reduce(
    (sum, item) => sum + (Number(item.price) || 0) * (item.qty || 1),
    0
  );

  // ================= PAYMENT + ORDER =================
  const placeOrder = async () => {
    try {
      if (cart.length === 0) return alert("Cart is empty!");

      const user = JSON.parse(localStorage.getItem("user"));
      if (!user) return alert("Please login first");

      // 1️⃣ CREATE RAZORPAY ORDER
      const { data } = await axios.post(
        "https://cloud-kitchen-api-37qt.onrender.com/api/payment/create-order",
        { amount: totalAmount }
      );

      // 2️⃣ RAZORPAY OPTIONS
      const options = {
        key: "rzp_test_T3Artwuqz39BXv",
        amount: data.amount,
        currency: "INR",
        name: "Cloud Kitchen",
        description: "Food Order Payment",
        order_id: data.id,

        handler: async function (response) {
          console.log("Payment Response:", response);

          // 3️⃣ VERIFY PAYMENT
          await axios.post(
            "https://cloud-kitchen-api-37qt.onrender.com/api/payment/verify",
            {
              ...response,
              userId: user._id,
              amount: totalAmount,
            }
          );

          // 4️⃣ SAVE ORDER (YOUR OLD LOGIC)
          const orderData = {
            customerId: user._id,
            customerName: user.name,
            items: cart.map((item) => ({
              name: item.name,
              qty: Number(item.qty || 1),
              price: Number(item.price || 0),
              image: item.image || "",
            })),
            totalPrice: totalAmount,
            status: "Paid",
          };

          await axios.post(
            "https://cloud-kitchen-api-37qt.onrender.com/api/orders",
            orderData
          );

          alert("Payment Successful!");

          localStorage.removeItem(`cart_${user._id}`);
          setCart([]);

          navigate("/my-orders");
        },

        theme: {
          color: "#800020",
        },
      };

      // 5️⃣ OPEN RAZORPAY
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
  console.log("FULL ERROR:", err);
  console.log("RESPONSE:", err.response);
  console.log("DATA:", err.response?.data);

  alert(
    err.response?.data?.message ||
    err.message ||
    "Payment Failed"
  );
}
  };

  return (
    <div style={styles.page}>
      <h2 style={styles.title}>Your Cart</h2>

      {cart.length === 0 ? (
        <p style={{ textAlign: "center" }}>No items in cart</p>
      ) : (
        <>
          {cart.map((item, i) => (
            <div key={i} style={styles.card}>
              <img src={item.image} style={styles.image} />

              <div style={{ flex: 1, marginLeft: "12px" }}>
                <h3 style={styles.name}>{item.name}</h3>
                <p style={styles.price}>₹{item.price}</p>
                <p style={styles.small}>
                  Total: ₹{item.price * item.qty}
                </p>
              </div>

              <div style={styles.qtyBox}>
                <button onClick={() => decreaseQty(i)} style={styles.qtyBtn}>
                  -
                </button>
                <span>{item.qty}</span>
                <button onClick={() => increaseQty(i)} style={styles.qtyBtn}>
                  +
                </button>
              </div>
            </div>
          ))}

          <div style={styles.bottom}>
            <h2 style={styles.total}>Total: ₹{totalAmount}</h2>

            <button onClick={placeOrder} style={styles.orderBtn}>
              Place Order
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;

/* ================= STYLES (UNCHANGED) ================= */

const styles = {
  page: {
    width: "100vw",
    minHeight: "100vh",
    margin: 0,
    padding: "20px",
    boxSizing: "border-box",
    background: "linear-gradient(135deg,#fff1eb,#f7d9e3)",
    fontFamily: "Segoe UI, sans-serif",
    overflowX: "hidden",
  },

  title: {
    textAlign: "center",
    color: "#800020",
    marginBottom: "20px",
    fontSize: "26px",
    fontWeight: "bold",
  },

  card: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    background: "#fff",
    padding: "14px",
    marginBottom: "12px",
    borderRadius: "12px",
    boxShadow: "0 6px 15px rgba(128,0,32,0.08)",
  },

  image: {
    width: "90px",
    height: "90px",
    objectFit: "cover",
    borderRadius: "12px",
    border: "2px solid #f3d6de",
  },

  name: {
    margin: 0,
    color: "#800020",
  },

  price: {
    margin: "5px 0",
    fontWeight: "bold",
    color: "#800020",
  },

  small: {
    margin: "5px 0",
    color: "gray",
    fontSize: "13px",
  },

  qtyBox: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },

  qtyBtn: {
    padding: "5px 10px",
    border: "none",
    background: "#800020",
    color: "#fff",
    borderRadius: "6px",
  },

  bottom: {
    marginTop: "25px",
    textAlign: "right",
  },

  total: {
    color: "#800020",
    fontSize: "22px",
    fontWeight: "bold",
  },

  orderBtn: {
    marginTop: "10px",
    padding: "10px 20px",
    background: "linear-gradient(135deg,#800020,#a52a2a)",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontSize: "16px",
  },
};