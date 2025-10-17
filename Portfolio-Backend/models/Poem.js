const mongoose = require("mongoose");

const PoemSchema = new mongoose.Schema(
    {
        title: { type: String, required: true },
        content: { type: String, required: true },
        author: { type: String, required: true },
        image: { type: String }, // Added image field
    },
    { timestamps: true }
);

module.exports = mongoose.model("Poem", PoemSchema);
