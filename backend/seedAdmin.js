const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const Admin = require("./models/Admin");

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {

    const existing = await Admin.findOne({ email: "admin@gmail.com" });

    if (existing) {
      console.log("Admin already exists");
      return mongoose.disconnect();
    }

    const hashedPassword = await bcrypt.hash("123456", 10);

    await Admin.create({
      email: "admin@gmail.com",
      password: hashedPassword,
    });

    console.log("✅ Admin created");

    mongoose.disconnect();
  })
  .catch(console.log);