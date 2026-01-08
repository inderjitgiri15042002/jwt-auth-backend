const express = require("express");
const cors = require("cors");
const connectDB = require("./db.js");
const userRouter = require("./routes/userRouter");
const authMiddleware = require("./middleware/auth.js");

const app = express();

const PORT = 3000;

connectDB();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", userRouter);

app.get("/profile", authMiddleware, async (req, res) => {
  console.log("hello");
  res.json({
    success: true,
    message: "Protected route accessed",
    user: req.user,
  });
});

app.listen(PORT, () => console.log("Server Started at PORT 3000"));
