const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const Ambulance = require('./models/Ambulance');

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect('mongodb://localhost:27017/pbl')
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log("MongoDB Error:", err));

const JWT_SECRET = "mysecret";

// ----------------------------
// LOGIN
// ----------------------------

app.post('/api/ambulance/login', async (req, res) => {
  const { unitId, password } = req.body;

  if (!unitId || !password) {
    return res.status(400).json({ success: false, message: "unitId and password required" });
  }

  try {
    const user = await Ambulance.findOne({ unitId });
    if (!user) {
      return res.status(404).json({ success: false, message: "Ambulance not found" });
    }

    if (user.password !== password) {
      return res.status(401).json({ success: false, message: "Incorrect password" });
    }

    const token = jwt.sign({ id: user._id, unitId: user.unitId }, JWT_SECRET, { expiresIn: "7d" });

    res.json({
      success: true,
      token,
      user: {
        _id: user._id,
        name: user.name,
        unitId: user.unitId,
      }
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// ----------------------------
// REGISTER (optional)
// ----------------------------
app.post("/api/ambulance/register", async (req, res) => {
  const { unitId, name, password } = req.body;

  if (!unitId || !name || !password) {
    return res.status(400).json({ success: false, message: "All fields required" });
  }

  try {
    const exists = await Ambulance.findOne({ unitId });
    if (exists) {
      return res.status(400).json({ success: false, message: "Unit already exists" });
    }

    await Ambulance.create({ unitId, name, password });

    res.json({ success: true, message: "Ambulance registered" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

app.listen(port, () => {
  console.log(`Backend running on http://localhost:${port}`);
});
