import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

export default function Devices() {
  const [devices, setDevices] = useState([]);
  const [form, setForm] = useState({
    device_name: "",
    device_type: "",
    power_rating: "",
  });

  const loadDevices = async () => {
    const res = await api.get("/devices");
    setDevices(res.data);
  };

  const addDevice = async () => {
    await api.post("/devices", form);
    setForm({ device_name: "", device_type: "", power_rating: "" });
    loadDevices();
  };

  useEffect(() => {
    loadDevices();
  }, []);

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="card">
          <h3>Register New Device</h3>

          <input
            placeholder="Device Name"
            value={form.device_name}
            onChange={(e) => setForm({ ...form, device_name: e.target.value })}
          />

          <select
            value={form.device_type}
            onChange={(e) => setForm({ ...form, device_type: e.target.value })}
          >
            <option value="">Select Type</option>
            <option>AC</option>
            <option>Refrigerator</option>
            <option>Washing Machine</option>
            <option>EV Charger</option>
          </select>

          <input
            type="number"
            placeholder="Power Rating (W)"
            value={form.power_rating}
            onChange={(e) => setForm({ ...form, power_rating: e.target.value })}
          />

          <button onClick={addDevice}>Add Device</button>
        </div>

        <div className="card">
          <h3>Registered Devices</h3>

          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Type</th>
                <th>Power (W)</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {devices.map((d) => (
                <tr key={d.id}>
                  <td>{d.device_name}</td>
                  <td>{d.device_type}</td>
                  <td>{d.power_rating}</td>
                  <td>
                    <Link to={`/device/${d.id}`}>View</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
