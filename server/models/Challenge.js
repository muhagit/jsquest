const mongoose = require("mongoose");

const ChallengeSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    defaultCode: { type: String, required: true },
    expectedOutput: { type: String, required: true },
    xp: { type: Number, default: 100 },
    category: { 
        type: String, 
        required: true, 
        enum: ['Variables', 'Logic', 'Loops', 'Array', 'Object', 'Function'],
        default: 'Logic'
    },
    difficulty: {
        type: String,
        required: true,
        enum: ['Easy', 'Medium', 'Hard'],
        default: 'Easy'
    },
    completedBy: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
});

// PERBAIKAN DI SINI: Gunakan mongoose.model, bukan mongoose.Schema
module.exports = mongoose.model("Challenge", ChallengeSchema);