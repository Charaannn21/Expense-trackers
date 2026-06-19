export default function TotalCard({ total, count }) {
  return (
    <div className="total-card">
      <h2>Total Expenses</h2>
      <h1>₹{total}</h1>
      <p>{count} Transactions</p>
    </div>
  );
}