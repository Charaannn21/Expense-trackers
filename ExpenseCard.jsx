export default function ExpenseCard({
  item,
  total,
  deleteExpense,
}) {
  return (
    <div className="expense-card">
      <h3>{item.title}</h3>

      <h2>₹{item.amount}</h2>

      <p>{item.category}</p>

      <p>{item.date}</p>

      <p>
        {total > 0
          ? ((item.amount / total) * 100).toFixed(1)
          : 0}
        %
      </p>

      <button
        className="delete-btn"
        onClick={() => deleteExpense(item.id)}
      >
        Delete
      </button>
    </div>
  );
}