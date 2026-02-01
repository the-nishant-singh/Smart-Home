import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";

export default function Alerts() {
  const [devices, setDevices] = useState([]);
  const [rules, setRules] = useState([]);
  const [form, setForm] = useState({
    device_id: "",
    condition_type: "GREATER",
    threshold_value: "",
  });
  const [logs, setLogs] = useState([]);

  const loadLogs = async () => {
    const res = await api.get("/alerts/logs");
    setLogs(res.data);
  };

  const loadData = async () => {
    const d = await api.get("/devices");
    const r = await api.get("/alerts");
    setDevices(d.data);
    setRules(r.data);
    loadLogs();
  };

  const createRule = async () => {
    await api.post("/alerts", form);
    setForm({ device_id: "", condition_type: "GREATER", threshold_value: "" });
    loadData();
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="card">
          <h3>Create Alert Rule</h3>

          <select
            value={form.device_id}
            onChange={(e) => setForm({ ...form, device_id: e.target.value })}
          >
            <option value="">Select Device</option>
            {devices.map((d) => (
              <option key={d.id} value={d.id}>
                {d.device_name}
              </option>
            ))}
          </select>

          <select
            value={form.condition_type}
            onChange={(e) =>
              setForm({ ...form, condition_type: e.target.value })
            }
          >
            <option value="GREATER">Greater than</option>
            <option value="LESS">Less than</option>
          </select>

          <input
            type="number"
            placeholder="Threshold (kWh/day)"
            value={form.threshold_value}
            onChange={(e) =>
              setForm({ ...form, threshold_value: e.target.value })
            }
          />

          <button onClick={createRule}>Save Rule</button>
        </div>

        <div className="card">
          <h3>My Alert Rules</h3>
          <table>
            <thead>
              <tr>
                <th>Device</th>
                <th>Condition</th>
                <th>Threshold</th>
              </tr>
            </thead>
            <tbody>
              {rules.map((r) => (
                <tr key={r.id}>
                  <td>{r.device_name}</td>
                  <td>{r.condition_type}</td>
                  <td>{r.threshold_value} kWh</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card">
          <h3>Alert History</h3>
          {logs.map((l) => (
            <p key={l.id}>
              ⚠ {l.message} {new Date(l.triggered_at).toLocaleString()}
            </p>
          ))}
        </div>
      </div>
    </>
  );
}
