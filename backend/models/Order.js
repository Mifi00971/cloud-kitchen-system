const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    customerId: {
      type: String,
      required: true,
    },

    customerName: {
      type: String,
      required: true,
    },

    items: [
  {
    name: String,
    qty: Number,
    image: String, // ✅ ADD THIS
  },
],

    totalPrice: Number,

    status: {
      type: String,
      default: "Pending",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);