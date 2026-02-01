const express = require("express");
const cors = require("cors");
const cron = require("node-cron");

const authRoutes = require("./routes/auth.routes");
const deviceRoutes = require("./routes/device.routes");
const energyRoutes = require("./routes/energy.routes");
const alertRoutes = require("./routes/alerts.routes");
const dashboardRoutes = require("./routes/dashboard.routes");
const alertChecker = require("./services/alertChecker");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/health", (req, res) => {
  res.json({ status: "Health Ok" });
});
app.use("/api/auth", authRoutes);
app.use("/api/devices", deviceRoutes);
app.use("/api/energy", energyRoutes);
app.use("/api/alerts", alertRoutes);
app.use("/api/dashboard", dashboardRoutes);

const PORT = 5000;

// setInterval(alertChecker, 600000);
cron.schedule("59 23 * * *", alertChecker);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
