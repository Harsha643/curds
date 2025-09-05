const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors()); // ✅ allow frontend requests

// Schema
const newSchema = new mongoose.Schema({
  name: String,
  age: Number,
  city: String,
});
const User = mongoose.model("task", newSchema);

// GET all students
app.get("/students", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

// POST new student
app.post("/students", async (req, res) => {
  const newUser = new User(req.body);
  await newUser.save();
  res.json(newUser);
});

// DELETE student
app.delete("/students/:id", async (req, res) => {
  const { id } = req.params;
  await User.findByIdAndDelete(id);
  res.json({ message: "User deleted", id });
});

// UPDATE student
app.put("/students/:id", async (req, res) => {
  const { id } = req.params;
  const updatedUser = await User.findByIdAndUpdate(id, req.body, { new: true });
  res.json(updatedUser);
});

// Connect MongoDB & Start Server
mongoose
  .connect(
    "mongodb+srv://harsha:harsha123@cluster1.a42hvqc.mongodb.net/?retryWrites=true&w=majority&appName=Cluster1"
  )
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(3000, () => console.log("Server running on port 3000"));
  })
  .catch((err) => console.log(err));
