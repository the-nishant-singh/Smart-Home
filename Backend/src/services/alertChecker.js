const db = require("../db");

const checker = () => {
  db.query(
    `SELECT ar.*, d.device_name
     FROM alert_rules ar
     JOIN devices d ON d.id = ar.device_id
     WHERE ar.is_active = true`,
    (err, rules) => {
      if (err) return;

      rules.forEach((rule) => {
        db.query(
          `SELECT SUM(energy_kwh) as total
   FROM energy_readings
   WHERE device_id = ?
   AND created_at >= NOW() - INTERVAL 1 MINUTE`,
          [rule.device_id],
          (err, result) => {
            const total = result[0].total || 0;

            let triggered = false;

            if (
              rule.condition_type === "GREATER" &&
              total > rule.threshold_value
            )
              triggered = true;

            if (rule.condition_type === "LESS" && total < rule.threshold_value)
              triggered = true;

            if (triggered) {
              db.query(
                `INSERT INTO alert_logs (alert_rule_id, message)
                 VALUES (?, ?)`,
                [
                  rule.id,
                  `${rule.device_name} crossed ${rule.threshold_value} kWh`,
                ],
              );
            }
          },
        );
      });
    },
  );

//   console.log("done")
};

module.exports = checker;

// setTimeout(() => {
//   checker();
// }, 5000);
