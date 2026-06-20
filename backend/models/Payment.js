const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema({
  userId: String,
  orderId: String,

  paymentId: String,
  razorpayOrderId: String,
  signature: String,

  amount: Number,
  status: {
    type: String,
    default: "Pending",
  },
});

module.exports = mongoose.model("Payment", paymentSchema);