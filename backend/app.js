const express = require("express");
const cors = require("cors");
const calculatorRoutes = require("./routes/calculator");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

app.use("/", calculatorRoutes);

// Test Route
app.get("/", (req, res) => {
    res.send("Calculator Backend is Running!");
});

// Server Port
const PORT = 5000;

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});