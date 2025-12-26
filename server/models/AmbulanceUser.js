const mongoose = require("mongoose");

const AmbulanceUserSchema = new mongoose.Schema({
    unitId: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    name: { type: String }
}, { timestamps: true });

module.exports = mongoose.model("AmbulanceUser", AmbulanceUserSchema);
