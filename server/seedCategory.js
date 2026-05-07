const mongoose = require("mongoose");
const Challenge = require("./models/Challenge"); // Sesuaikan path model Anda
require("dotenv").config();

mongoose
    .connect(process.env.MONGO_URI || "mongodb://localhost:27017/jsquest")
    .then(async () => {
        console.log("Terhubung ke MongoDB untuk update kategori...");

        // Contoh update manual berdasarkan judul atau keyword
        await Challenge.updateMany(
            { title: /variable/i },
            { $set: { category: "Variables" } },
        );
        await Challenge.updateMany(
            { title: /if|else|switch/i },
            { $set: { category: "Logic" } },
        );
        await Challenge.updateMany(
            { title: /for|while/i },
            { $set: { category: "Loops" } },
        );
        await Challenge.updateMany(
            { title: /map|filter|array/i },
            { $set: { category: "Array" } },
        );

        // Sisanya beri kategori default
        await Challenge.updateMany(
            { category: { $exists: false } },
            { $set: { category: "Logic" } },
        );

        console.log("Update kategori selesai! ✅");
        process.exit();
    })
    .catch((err) => console.log(err));
