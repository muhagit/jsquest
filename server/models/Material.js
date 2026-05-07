const mongoose = require("mongoose");

const MaterialSchema = new mongoose.Schema({
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true }, // Untuk URL: introduce-to-js
    content: { type: String, required: true }, // Penjelasan rinci
    order: { type: Number, required: true }, // Urutan materi (1, 2, 3...)
    category: { type: String, default: "Dasar" },
});

module.exports = mongoose.model("Material", MaterialSchema);
