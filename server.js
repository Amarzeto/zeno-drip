const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "", // keep empty if using XAMPP default
  database: "ecommerce", // we'll create this next
});

db.connect((err) => {
  if (err) {
    console.log("❌ Error connecting to MySQL:", err);
  } else {
    console.log("✅ Connected to MySQL Database!");
  }
});

// test route
app.get("/", (req, res) => {
  res.send("Backend is running!");
});

app.listen(8081, () => {
  console.log("🚀 Server running on port 8081");
});
