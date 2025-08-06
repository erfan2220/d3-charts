import { useEffect, useState } from "react";
import ChartRenderer from "./Components/ChartRenderer";

interface SingleDataPoint {
  title: string;
  data: [number, number | number[] | null][];
}

function App() {
  const [charts, setCharts] = useState<SingleDataPoint[]>([]);

  useEffect(() => {
    fetch("/data.json")
      .then((res) => res.json())
      .then((data) => setCharts(data));
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      {charts.map((chart, index) => (
        <div key={index} style={{ marginBottom: "4rem" }}>
          <h2>{chart.title}</h2>
          <ChartRenderer data={chart.data} />
        </div>
      ))}
    </div>
  );
}

export default App;
