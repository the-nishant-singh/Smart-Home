const express = require("express");
const db = require("../db");
const auth = require("../middlewares/auth.middleware");

const router = express.Router();

// Create alert rule
router.post("/", auth, (req, res) => {
  const { device_id, condition_type, threshold_value } = req.body;

  db.query(
    `INSERT INTO alert_rules
     (user_id, device_id, condition_type, threshold_value)
     VALUES (?, ?, ?, ?)`,
    [req.userId, device_id, condition_type, threshold_value],
    () => res.json({ message: "Alert rule created" })
  );
});

// Get user alert rules
router.get("/", auth, (req, res) => {
  db.query(
    `SELECT ar.*, d.device_name
     FROM alert_rules ar
     JOIN devices d ON d.id = ar.device_id
     WHERE ar.user_id = ?`,
    [req.userId],
    (err, results) => res.json(results)
  );
});

// Alert history
router.get("/logs", auth, (req, res) => {
  db.query(
    `SELECT al.*, d.device_name
     FROM alert_logs al
     JOIN alert_rules ar ON ar.id = al.alert_rule_id
     JOIN devices d ON d.id = ar.device_id
     WHERE ar.user_id = ?
     ORDER BY al.triggered_at DESC`,
    [req.userId],
    (err, results) => res.json(results)
  );
});

module.exports = router;
