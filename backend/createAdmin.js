const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const Admin = require("./models/Admin");

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {

    console.log("Connected");

    const hashedPassword = await bcrypt.hash("123456", 10);

    await Admin.create({
      email: "admin@gmail.com",
      password: hashedPassword, // ✅ IMPORTANT FIX
    });

    console.log("Admin created with hashed password");

    mongoose.disconnect();
  })
  .catch(console.log);