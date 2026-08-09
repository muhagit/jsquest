const express = require("express");
const router = express.Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const nodemailer = require("nodemailer");
const Challenge = require("../models/Challenge");

// --- KONFIGURASI EMAIL ---
const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});


// Di dalam router.patch("/challenges/:id/complete-user")
// ... setelah user.save()
// Fungsi ini tidak harus async jika tidak ada operasi DB di dalamnya,
// tapi mari kita buat async agar konsisten dan fleksibel ke depannya.
function checkBadges(user) {
    // Pastikan user.badges adalah array agar .map tidak error
    const userBadges = user.badges || [];
    const currentBadgeNames = userBadges.map((b) => b.name);
    const newBadges = [];

    // 1. Badge Berdasarkan Total XP
    if (user.xp >= 100 && !currentBadgeNames.includes("First Step")) {
        newBadges.push({ name: "First Step", icon: "🌱" });
    }
    if (user.xp >= 1000 && !currentBadgeNames.includes("Code Warrior")) {
        newBadges.push({ name: "Code Warrior", icon: "⚔️" });
    }

    // 2. Badge Berdasarkan Spesialisasi Stats
    // Pastikan stats sudah ada sebelum diakses
    const s = user.stats || {};
    if ((s.logic || 0) >= 300 && !currentBadgeNames.includes("Logic Master")) {
        newBadges.push({ name: "Logic Master", icon: "🧠" });
    }
    if (
        (s.loops || 0) >= 300 &&
        !currentBadgeNames.includes("Loop Architect")
    ) {
        newBadges.push({ name: "Loop Architect", icon: "🔄" });
    }

    return newBadges;
}


transporter.verify((error, success) => {
    if (error) {
        console.log("Koneksi Email Gagal: ", error);
    } else {
        console.log("Server Siap Mengirim Email 📧");
    }
});

// --- ROUTES ---

// REGISTER
router.post("/register", async (req, res) => {
    try {
        const { username, password, emailOrPhone } = req.body;

        if (!username || !password || !emailOrPhone) {
            return res
                .status(400)
                .json({ message: "Semua field harus diisi!" });
        }

        const existingUser = await User.findOne({ username });
        if (existingUser)
            return res
                .status(400)
                .json({ message: "Username sudah digunakan" });

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({
            username,
            password: hashedPassword,
            emailOrPhone,
            xp: 0,
        });

        await newUser.save();
        res.status(201).json({ message: "User berhasil didaftarkan" });
    } catch (err) {
        console.error("Register Error:", err);
        res.status(500).json({ message: "Terjadi kesalahan pada server" });
    }
});

// LOGIN
router.post("/login", async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({ username });
        if (!user)
            return res.status(400).json({ message: "User tidak ditemukan" });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch)
            return res.status(400).json({ message: "Password salah" });

        const token = jwt.sign({ id: user._id }, "RAHASIA_NEGARA", {
            expiresIn: "1d",
        });

        res.json({
            token,
            user: { id: user._id, username: user.username },
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET USER DATA
router.get("/me/:id", async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select("-password");
        if (!user)
            return res.status(404).json({ message: "User tidak ditemukan" });
        res.json(user);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// FORGOT PASSWORD - STEP 1 (Kirim OTP)
router.post("/forgot-password", async (req, res) => {
    try {
        const { email } = req.body;
        const user = await User.findOne({ emailOrPhone: email });

        if (!user)
            return res.status(404).json({ message: "Email tidak ditemukan!" });

        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        user.otp = otp;
        user.otpExpires = Date.now() + 600000;
        await user.save();

        const mailOptions = {
            from: `"JSQuest Support" <${process.env.EMAIL_USER}>`,
            to: email,
            subject: "Kode OTP Reset Password",
            html: `
                <div style="font-family: sans-serif; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
                    <h2 style="color: #0891b2;">Halo, ${user.username}!</h2>
                    <p>Kami menerima permintaan reset password akun <b>JSQuest</b> Anda.</p>
                    <div style="background: #f4f4f4; padding: 15px; text-align: center; font-size: 28px; font-weight: bold; color: #0891b2; letter-spacing: 8px; border-radius: 8px;">
                        ${otp}
                    </div>
                    <p style="color: #666; font-size: 12px; margin-top: 20px;">Kode ini hanya berlaku selama 10 menit.</p>
                </div>
            `,
        };

        await transporter.sendMail(mailOptions);
        res.json({ message: "OTP terkirim! Silakan cek email Anda." });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// FORGOT PASSWORD - STEP 2 (Verifikasi OTP)
router.post("/verify-otp-only", async (req, res) => {
    try {
        const { email, otp } = req.body;
        const user = await User.findOne({
            emailOrPhone: email,
            otp: otp,
            otpExpires: { $gt: Date.now() },
        });

        if (!user)
            return res
                .status(400)
                .json({ message: "OTP salah atau kadaluarsa" });

        res.json({ message: "OTP Valid" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// FORGOT PASSWORD - STEP 3 (Final Reset)
router.post("/reset-password-final", async (req, res) => {
    try {
        const { email, newPassword } = req.body;
        const user = await User.findOne({ emailOrPhone: email });

        if (!user)
            return res.status(404).json({ message: "User tidak ditemukan" });

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        user.password = hashedPassword;
        user.otp = undefined;
        user.otpExpires = undefined;
        await user.save();

        res.json({ message: "Password berhasil diperbarui!" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.patch("/challenges/:id/complete-user", async (req, res) => {
    // Diagnostic logging
    console.log("=== DIAGNOSTIC LOG (BACKEND) ===");
    console.log("Incoming request: PATCH /api/auth/challenges/" + req.params.id + "/complete-user");
    console.log("Body Payload:", req.body);

    try {
        const { userId } = req.body;
        console.log("Controller Execution: Querying database for Challenge and User...");
        const challenge = await Challenge.findById(req.params.id);
        const user = await User.findById(userId);

        if (!challenge || !user) {
            console.log("Auth/Model validation failed. Challenge or User not found.");
            console.log("Response Status: 404");
            console.log("================================");
            return res.status(404).json({ message: "Data tidak ditemukan" });
        }

        // Cek jika sudah pernah mengerjakan
        if (challenge.completedBy.includes(userId)) {
            console.log("Validation: Quest already completed by this user.");
            console.log("Response Status: 400");
            console.log("================================");
            return res
                .status(400)
                .json({ message: "Quest sudah pernah diselesaikan" });
        }

        // 1. Update Challenge
        challenge.completedBy.push(userId);
        await challenge.save();
        console.log("Database Update: Saved userId in Challenge completedBy array.");

        // 2. Inisialisasi XP jika null
        user.xp = (user.xp || 0) + (challenge.xp || 100);

        // 3. PENTING: Cek dan Inisialisasi Stats
        // Jika stats tidak ada di DB, buatkan objek kosong agar tidak error 500
        if (!user.stats) {
            user.stats = {
                variables: 0,
                logic: 0,
                loops: 0,
                array: 0,
                object: 0,
                function: 0,
            };
        }

        const categoryKey = challenge.category
            ? challenge.category.toLowerCase()
            : "logic";

        // Tambahkan XP ke kategori yang sesuai
        user.stats[categoryKey] =
            (user.stats[categoryKey] || 0) + (challenge.xp || 100);

        // Beritahu Mongoose bahwa ada perubahan pada objek Nested
        user.markModified("stats");

        // 4. Cek Badge
        if (!user.badges) user.badges = [];
        const earned = checkBadges(user); // Fungsi ini yang kita buat sebelumnya
        if (earned.length > 0) {
            user.badges.push(...earned);
        }

        await user.save();
        console.log("Database Update: Saved updated XP, Stats, and Badges for User.");
        console.log("Controller Execution: Success. Response Status: 200");
        console.log("================================");

        res.json({
            message: "Quest Clear!",
            xpGained: challenge.xp,
            badges: earned,
        });
    } catch (err) {
        // Tulis ini agar error muncul di terminal backend Anda!
        console.error("❌ ERROR BACKEND:", err.message);
        console.log("Response Status: 500");
        console.log("================================");
        res.status(500).json({
            message: "Gagal menyimpan data",
            error: err.message,
        });
    }
});
module.exports = router;
