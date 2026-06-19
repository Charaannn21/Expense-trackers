import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

export default function ExpensePieChart({
  expenses
}) {

  const food = expenses
    .filter(e => e.category === "Food")
    .reduce((sum, e) => sum + Number(e.amount), 0);

  const travel = expenses
    .filter(e => e.category === "Travel")
    .reduce((sum, e) => sum + Number(e.amount), 0);

  const shopping = expenses
    .filter(e => e.category === "Shopping")
    .reduce((sum, e) => sum + Number(e.amount), 0);

  const data = {
    labels: ["Food", "Travel", "Shopping"],
    datasets: [
      {
        data: [food, travel, shopping],
        backgroundColor: [
          "#ef4444",
          "#3b82f6",
          "#22c55e"
        ]
      }
    ]
  };

  return (
    <div
      style={{
        width: "400px",
        margin: "auto"
      }}
    >
      <Pie data={data} />
    </div>
  );
}