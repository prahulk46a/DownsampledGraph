import React, { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

export default function Chart({ range }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchChartData = async () => {
      try {
        setLoading(true);
        const response = await fetch(`http://localhost:3000/api/chart?range=${range}`);
        if (!response.ok) throw new Error("Failed to fetch chart data");
        
        const result = await response.json();
        const formattedData = result.points.map(p => ({
          time: new Date(p.ts).toLocaleTimeString(),
          value: p.value
        }));
        
        setData(formattedData);
        setError(null);
      } catch (err) {
        setError(err.message);
        setData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchChartData();
  }, [range]);

  return (
    <div>
      {loading && <p style={{ textAlign: "center", padding: "20px" }}>Loading chart...</p>}
      {error && <p style={{ textAlign: "center", color: "red", padding: "20px" }}>Error: {error}</p>}
      {!loading && !error && (
        <ResponsiveContainer width="100%" height={420}>
          <LineChart data={data}>
            <XAxis dataKey="time" />
            <YAxis domain={["auto", "auto"]} />
            <Tooltip />
            <Line
              type="linear"
              dataKey="value"
              stroke="#1b5e20"
              dot={false}
              isAnimationActive={true}
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
