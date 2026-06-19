export default function CategorySummary({ expenses }) {
  const food = expenses
    .filter((e) => e.category === "Food")
    .reduce((sum, e) => sum + Number(e.amount), 0);

  const travel = expenses
    .filter((e) => e.category === "Travel")
    .reduce((sum, e) => sum + Number(e.amount), 0);

  const shopping = expenses
    .filter((e) => e.category === "Shopping")
    .reduce((sum, e) => sum + Number(e.amount), 0);

  return (
    <div className="summary">
      <div className="summary-card">
        <h3>🍔 Food</h3>
        <p>₹{food}</p>
      </div>

      <div className="summary-card">
        <h3>✈️ Travel</h3>
        <p>₹{travel}</p>
      </div>

      <div className="summary-card">
        <h3>🛒 Shopping</h3>
        <p>₹{shopping}</p>
      </div>
    </div>
  );
}