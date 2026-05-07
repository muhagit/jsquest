const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Terhubung ke MongoDB ✅");
    } catch (err) {
        console.error("Gagal konek ke MongoDB ❌", err.message);
        process.exit(1); // Berhenti jika koneksi gagal
    }
};

module.exports = connectDB;
