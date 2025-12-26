const mongoose = require("mongoose");

const AmbulanceSchema = new mongoose.Schema({
    unitId: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    name: { type: String, required: true },
}, { timestamps: true });

module.exports = mongoose.model("Ambulance", AmbulanceSchema);
