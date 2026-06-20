const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dns = require("dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);

require("dotenv").config();

const app = express();
const paymentRoute = require("./routes/payment");

/* MIDDLEWARE */
app.use(cors());
app.use(express.json());

/* ROUTES */
const menuRoute = require("./routes/menu");
const orderRoute = require("./routes/order");
const uploadRoute = require("./routes/upload");
const adminRoute = require("./routes/admin");
const authRoute = require("./routes/auth");

app.use("/api/auth", authRoute);

app.use("/api/menu", menuRoute);
app.use("/api/orders", orderRoute);
app.use("/api/upload", uploadRoute);

app.use("/api/admin", adminRoute);
app.use("/uploads", express.static("uploads"));
app.use("/api/payment", paymentRoute);

/* TEST ROUTE */
app.get("/", (req, res) => {
  res.send("Cloud Kitchen API Running");
});

/* DB CONNECTION */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

/* SERVER */
app.listen(5000, () => {
  console.log("Server running on port 5000");
});