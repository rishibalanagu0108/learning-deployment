const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const User = require("./User");

const app = express();

// Middleware: parse incoming JSON and allow cross-origin requests from frontend
app.use(express.json());
app.use(cors());

// Connect to MongoDB using the URI from .env
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

// POST /users — Save a new user to the database
app.post("/users", async (req, res) => {
  try {
    const { name, email, phone } = req.body;

    // Basic validation: all fields are required
    if (!name || !email || !phone) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const user = new User({ name, email, phone });
    await user.save();

    res.status(201).json({ message: "User saved successfully", user });
  } catch (err) {
    res.status(500).json({ error: "Failed to save user" });
  }
});

// GET /users — Fetch all users from the database
app.get("/users", async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
