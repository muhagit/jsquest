const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db"); // Import fungsi koneksi
require("dotenv").config();

const app = express();

// Hubungkan ke Database
connectDB();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/challenges", require("./routes/challengeRoutes"));
app.use("/api/materials", require("./routes/materialRoutes"));
app.use("/api/auth", require("./routes/authRoutes"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server jalan di port ${PORT}`));


