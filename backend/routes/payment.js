const express = require("express");
const router = express.Router();

const razorpay = require("../razorpay");
const Payment = require("../models/Payment");

/* CREATE ORDER */
router.post("/create-order", async (req, res) => {
  try {
    const options = {
      amount: req.body.amount * 100,
      currency: "INR",
      receipt: "receipt_" + Date.now(),
    };

    const order = await razorpay.orders.create(options);

    res.json(order);
  } catch (err) {
    console.log(err);
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

/* VERIFY PAYMENT */
router.post("/verify", async (req, res) => {
  try {
    const {
      razorpay_payment_id,
      razorpay_order_id,
      razorpay_signature,
      userId,
      amount,
    } = req.body;

    const payment = new Payment({
      userId,
      paymentId: razorpay_payment_id,
      razorpayOrderId: razorpay_order_id,
      signature: razorpay_signature,
      amount,
      status: "Paid",
    });

    await payment.save();

    console.log("Payment Saved Successfully");

    res.json({
      success: true,
      message: "Payment Verified",
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

module.exports = router;