const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const poemRoutes = require('./routes/poems');


const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // For JSON body parsing
app.use(express.urlencoded({ extended: true })); // For URL-encoded data
app.use("/uploads", express.static("uploads")); // Serve uploaded files



// Database connection
mongoose.connect("mongodb://127.0.0.1:27017/poemsDB", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
}).then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Routes
app.use("/api/poems", poemRoutes);

app.get("/", (req, res) => {
    res.send("API is running...");
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
