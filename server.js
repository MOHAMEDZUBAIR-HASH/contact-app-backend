const express = require("express");
const cors = require("cors");
const app = express();
require("dotenv").config();
const { connectDb } = require("./db");
const routing = require("./cntRouter");
const PORT = process.env.PORT || 5000;

// Connect to database
connectDb();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api", routing);

app.get("/", (req, res) => {
  res.send("Contact application");
});

// Start server
app.listen(PORT, (err) => {
  if (err) {
    console.error("❌  Server failed to start:", err);
    return;
  }
  console.log(`✅  Server running on port ${PORT}`);
});

