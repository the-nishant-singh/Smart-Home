const express = require("express");
const db = require("../db");
const auth = require("../middlewares/auth.middleware");

const router = express.Router();

/**
 * Dashboard summary
 * - total energy today
 * - highest consuming device today
 */
router.get("/summary", auth, (req, res) => {
  db.query(
    `
    SELECT COALESCE(SUM(er.energy_kwh), 0) AS total_energy
    FROM energy_readings er
    JOIN devices d ON d.id = er.device_id
    WHERE d.user_id = ?
    AND DATE(er.created_at) = CURDATE()
    `,
    [req.userId],
    (err, totalResult) => {
      if (err) return res.status(500).json(err);

      db.query(
        `
        SELECT d.device_name, SUM(er.energy_kwh) AS energy
        FROM energy_readings er
        JOIN devices d ON d.id = er.device_id
        WHERE d.user_id = ?
        AND DATE(er.created_at) = CURDATE()
        GROUP BY d.id
        ORDER BY energy DESC
        LIMIT 1
        `,
        [req.userId],
        (err, deviceResult) => {
          if (err) return res.status(500).json(err);

          res.json({
            totalEnergy: totalResult[0].total_energy,
            highestDevice: deviceResult[0] || null
          });
        }
      );
    }
  );
});

/**
 * Energy chart (today, hourly)
 */
router.get("/chart", auth, (req, res) => {
  db.query(
    `
    SELECT HOUR(er.created_at) AS hour, SUM(er.energy_kwh) AS energy
    FROM energy_readings er
    JOIN devices d ON d.id = er.device_id
    WHERE d.user_id = ?
    AND DATE(er.created_at) = CURDATE()
    GROUP BY hour
    ORDER BY hour
    `,
    [req.userId],
    (err, rows) => {
      if (err) return res.status(500).json(err);

      const labels = [];
      const data = [];

      for (let i = 0; i < 24; i++) {
        const r = rows.find(row => row.hour === i);
        labels.push(`${i}:00`);
        data.push(r ? r.energy : 0);
      }

      res.json({ labels, data });
    }
  );
});

module.exports = router;
