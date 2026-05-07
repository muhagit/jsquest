// BARIS INI WAJIB ADA: Impor mongoose agar bisa digunakan
const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    emailOrPhone: { type: String, required: true },
    xp: { type: Number, default: 0 },
    // Struktur untuk Radar Chart
    stats: {
        variables: { type: Number, default: 0 },
        logic: { type: Number, default: 0 },
        loops: { type: Number, default: 0 },
        array: { type: Number, default: 0 },
        object: { type: Number, default: 0 },
        function: { type: Number, default: 0 },
    },
    otp: { type: String },
    otpExpires: { type: Date },
    badges: [
        {
            name: String,
            icon: String,
            dateEarned: { type: Date, default: Date.now },
        },
    ],
});

module.exports = mongoose.model("User", UserSchema);
