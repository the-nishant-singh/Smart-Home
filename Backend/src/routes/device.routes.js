const express = require("express");
const db = require("../db");
const auth = require("../middlewares/auth.middleware");

const router = express.Router();

// Add device
router.post("/", auth, (req, res) => {
  const { device_name, device_type, power_rating } = req.body;

  db.query(
    "INSERT INTO devices (user_id, device_name, device_type, power_rating) VALUES (?, ?, ?, ?)",
    [req.userId, device_name, device_type, power_rating],
    () => res.json({ message: "Device added" })
  );
});

// Get devices
router.get("/", auth, (req, res) => {
  db.query(
    "SELECT * FROM devices WHERE user_id = ?",
    [req.userId],
    (err, results) => res.json(results)
  );
});

module.exports = router;
