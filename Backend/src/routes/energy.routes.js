const express = require("express");
const db = require("../db");

const router = express.Router();

/**
 * Body:
 * {
 *   device_id: 1,
 *   energy_kwh: 0.023
 * }
 */
router.post("/", (req, res) => {
  const { device_id, energy_kwh } = req.body;

  if (!device_id || !energy_kwh) {
    return res.status(400).json({ message: "Missing data" });
  }

  db.query(
    "INSERT INTO energy_readings (device_id, energy_kwh) VALUES (?, ?)",
    [device_id, energy_kwh],
    () => res.json({ message: "Energy data stored" })
  );
});

router.get("/:deviceId", (req, res) => {
  const { deviceId } = req.params;
  const { from, to } = req.query;

  let query = `
    SELECT energy_kwh, created_at
    FROM energy_readings
    WHERE device_id = ?
  `;
  const params = [deviceId];

  if (from && to) {
    query += " AND DATE(created_at) BETWEEN ? AND ?";
    params.push(from, to);
  }

  query += " ORDER BY created_at ASC";

  db.query(query, params, (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});



module.exports = router;
