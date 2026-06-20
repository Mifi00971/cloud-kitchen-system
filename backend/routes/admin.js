const router = require("express").Router();
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const Admin = require("../models/Admin");

// LOGIN
router.post("/login", async (req, res) => {
  console.log("📩 REQUEST BODY RECEIVED:");
  console.log(req.body); // 👈 shows email + password from frontend

  const admin = await Admin.findOne({ email: req.body.email });

  console.log("🧑 ADMIN FOUND IN DB:");
  console.log(admin); // 👈 shows if admin exists or null

  if (!admin) {
    return res.status(400).json("Invalid email");
  }

  res.json("DEBUG OK - STOP HERE");
});

module.exports = router;