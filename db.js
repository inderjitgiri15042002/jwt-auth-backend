const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/USER");
    console.log("MongoDB connected successfully");
  } catch (err) {
    console.error("DB connection failed:", err.message);
    process.exit(1); // stop server if DB fails
  }
};

module.exports = connectDB;
