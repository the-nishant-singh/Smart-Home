import { useParams } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend,
);

export default function DeviceDashboard() {
  const { id } = useParams();
  const [data, setData] = useState([]);
  const chartRef = useRef(null);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const loadData = async () => {
    const params = {};
    if (fromDate && toDate) {
      params.from = fromDate;
      params.to = toDate;
    }

    const res = await api.get(`/energy/${id}`, { params });
    setData(res.data);
  };

//   useEffect(() => {
//     loadData();

//     // if (!fromDate && !toDate) {
//     //   const i = setInterval(loadData, 5000);
//     //   return () => clearInterval(i);
//     // }
//   }, [id, fromDate, toDate]);

  // 🔴 Destroy old chart before re-render
  useEffect(() => {
    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
      }
    };
  }, []);

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="card">
          <h3>Filter Data</h3>

          <div style={{ display: "flex", gap: 10 }}>
            <div>
              <label>From</label>
              <input
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
              />
            </div>

            <div>
              <label>To</label>
              <input
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
              />
            </div>

            <div style={{ alignSelf: "end", margin: "5px 0 10px" }}>
              <button onClick={loadData}>Apply</button>
            </div>
          </div>
        </div>

        <div className="card">
          <h3>Device Energy Usage</h3>

          <Line
            ref={chartRef}
            data={{
              labels: data.map((d) =>
                new Date(d.created_at).toLocaleTimeString(),
              ),
              datasets: [
                {
                  label: "Energy (kWh)",
                  data: data.map((d) => d.energy_kwh),
                  tension: 0.3,
                },
              ],
            }}
            options={{
              responsive: true,
              animation: false,
            }}
          />
        </div>
      </div>
    </>
  );
}
