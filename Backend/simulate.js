const axios = require("axios");

const DEVICES = [
  { id: 1, power: 180000 },
  { id: 2, power: 250 }
];

// simulate every 5 seconds
setInterval(async () => {
  for (const device of DEVICES) {
    const randomFactor = Math.random() * 0.2 + 0.8;
    const energy = (device.power / 1000) * randomFactor * (5 / 3600);

    try {
      await axios.post("http://localhost:5000/api/energy", {
        device_id: device.id,
        energy_kwh: energy.toFixed(4)
      });

      console.log(`Device ${device.id} sent ${energy.toFixed(4)} kWh`);
    } catch (err) {
      console.error("Error sending data");
    }
  }
}, 5000);
