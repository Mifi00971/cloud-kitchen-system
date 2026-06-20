const router = require("express").Router();
const Order = require("../models/Order");

/* 🔍 DEBUG: Check schema */
console.log("ORDER MODEL PATHS:");
console.log(Object.keys(Order.schema.paths));

/* 📦 GET ALL ORDERS (ADMIN) */
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    console.log(err);
    res.status(500).json(err);
  }
});

/* 👤 GET USER ORDERS */
router.get("/user/:customerId", async (req, res) => {
  try {
    const orders = await Order.find({
      customerId: req.params.customerId,
    }).sort({ createdAt: -1 });

    res.json(orders);
  } catch (err) {
    console.log(err);
    res.status(500).json(err);
  }
});

/* 🚀 CREATE ORDER (FIXED - IMPORTANT) */
router.post("/", async (req, res) => {
  try {
    console.log("ITEMS FROM FRONTEND:", req.body.items);

    // ✅ Normalize items (FIX PRICE ISSUE)
    const items = req.body.items.map((item) => ({
      name: item.name,
      qty: Number(item.qty || 1),
      price: Number(item.price || 0), // 🔥 FIXED HERE
      image: item.image || "",
    }));

    // ✅ Calculate total safely
    const totalPrice = items.reduce(
      (sum, item) => sum + item.price * item.qty,
      0
    );

    // ✅ Create order
    const order = new Order({
      customerId: req.body.customerId,
      customerName: req.body.customerName,
      items,
      totalPrice,
      status: "Pending",
    });

    const saved = await order.save();

    console.log("SAVED ORDER:", saved);

    res.json(saved);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

/* ✏️ UPDATE ORDER STATUS */
router.put("/:id", async (req, res) => {
  try {
    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );

    res.json(updatedOrder);
  } catch (err) {
    console.log(err);
    res.status(500).json(err);
  }
});

/* ❌ DELETE ORDER */
router.delete("/:id", async (req, res) => {
  try {
    await Order.findByIdAndDelete(req.params.id);
    res.json({ message: "Order deleted" });
  } catch (err) {
    console.log(err);
    res.status(500).json(err);
  }
});

module.exports = router;