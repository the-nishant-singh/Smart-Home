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

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [chartData, setChartData] = useState([]);
  const chartRef = useRef(null);

  const loadDashboard = async () => {
    const statsRes = await api.get("/dashboard/summary");
    setStats(statsRes.data);

    const chartRes = await api.get("/dashboard/chart");
    setChartData(chartRes.data);
  };

  useEffect(() => {
    loadDashboard();
  }, []);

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
        {/* Stats */}
        <div className="dashboard-stats">
          <div className="stat-card">
            <h2>{stats?.totalEnergy || 0} kWh</h2>
            <p>Total Energy Today</p>
          </div>

          <div className="stat-card">
            <h2>{stats?.highestDevice?.device_name || "—"}</h2>
            <p>
              {stats?.highestDevice
                ? `${stats.highestDevice.energy} kWh`
                : "No data"}<br/>
              Highest Usage Device
            </p>
          </div>
        </div>

        {/* Chart */}
        <div className="card">
          <h3>Total Energy Usage Today</h3>

          <Line
            ref={chartRef}
            data={{
              labels: chartData.labels || [],
              datasets: [
                {
                  label: "Energy (kWh)",
                  data: chartData.data || [],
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
