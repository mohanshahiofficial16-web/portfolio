const express = require("express");
const multer = require("multer");
const path = require("path");
const { getPoems, addPoem } = require("../controllers/poemController");

const router = express.Router();

// Configure Multer
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/"); // Ensure this folder exists
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    },
});

const upload = multer({ storage });

// Routes
router.get("/", getPoems);
router.post("/add", upload.single("image"), addPoem); // Ensure Multer middleware is applied

module.exports = router;
