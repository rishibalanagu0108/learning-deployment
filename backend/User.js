const mongoose = require("mongoose");

// Define the shape of a User document in MongoDB
const userSchema = new mongoose.Schema({
  name:  { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
});

// Export the model so server.js can use it
module.exports = mongoose.model("User", userSchema);
