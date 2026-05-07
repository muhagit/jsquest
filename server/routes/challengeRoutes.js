const express = require("express");
const router = express.Router();
const Challenge = require("../models/Challenge");
const User = require("../models/User");

// AMBIL SEMUA CHALLENGE
router.get("/", async (req, res) => {
    try {
        const challenges = await Challenge.find();
        res.json(challenges);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// UPDATE STATUS & TAMBAH XP USER
router.patch("/:id/complete-user", async (req, res) => {
    try {
        const { userId } = req.body; // Dikirim dari frontend
        const challengeId = req.params.id;

        const user = await User.findById(userId);
        if (!user)
            return res.status(404).json({ message: "User tidak ditemukan" });

        // Cek jika challenge belum pernah diselesaikan sebelumnya
        if (!user.completedChallenges.includes(challengeId)) {
            user.completedChallenges.push(challengeId);
            user.xp += 100; // Beri bonus 100 XP
            await user.save();
            return res.json({ message: "Misi Berhasil! +100 XP", xp: user.xp });
        }

        res.json({ message: "Sudah pernah diselesaikan", xp: user.xp });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
