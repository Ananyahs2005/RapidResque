const express = require("express");
const router = express.Router();
const Ambulance = require("../models/Ambulance");
const jwt = require("jsonwebtoken");

// ---------------------------
// 🚑 Ambulance Login
// ---------------------------
router.post("/login", async (req, res) => {
    const { unitId, password } = req.body;

    if (!unitId || !password) {
        return res.status(400).json({
            success: false,
            message: "unitId and password are required",
        });
    }

    try {
        const ambulance = await Ambulance.findOne({ unitId });

        if (!ambulance) {
            return res.status(400).json({
                success: false,
                message: "Ambulance not found",
            });
        }

        if (ambulance.password !== password) {
            return res.status(400).json({
                success: false,
                message: "Incorrect password",
            });
        }

        // Create token
        const token = jwt.sign(
            {
                id: ambulance._id,
                unitId: ambulance.unitId,
            },
            "mysecret", // change if needed
            { expiresIn: "7d" }
        );

        return res.json({
            success: true,
            token,
            user: {
                _id: ambulance._id,
                unitId: ambulance.unitId,
                name: ambulance.name,
            },
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({
            success: false,
            message: "Server error",
        });
    }
});

// ---------------------------
// 🚑 Ambulance Registration (optional)
// ---------------------------
router.post("/register", async (req, res) => {
    const { unitId, name, password } = req.body;

    if (!unitId || !password || !name) {
        return res.status(400).json({
            success: false,
            message: "unitId, name & password are required",
        });
    }

    try {
        const exists = await Ambulance.findOne({ unitId });
        if (exists) {
            return res.status(400).json({
                success: false,
                message: "Ambulance already exists",
            });
        }

        const ambulance = new Ambulance({ unitId, name, password });
        await ambulance.save();

        return res.json({ success: true, message: "Ambulance registered" });

    } catch (err) {
        console.error(err);
        return res.status(500).json({
            success: false,
            message: "Server error",
        });
    }
});

module.exports = router;
