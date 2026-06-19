import ExpenseCard from "./ExpenseCard";

export default function ExpenseList({
  expenses,
  total,
  deleteExpense,
}) {
  if (expenses.length === 0) {
    return (
      <h3 style={{ textAlign: "center" }}>
        No expenses added yet 
      </h3>
    );
  }

  return (
    <div className="expense-grid">
      {expenses.map((item) => (
        <ExpenseCard
          key={item.id}
          item={item}
          total={total}
          deleteExpense={deleteExpense}
        />
      ))}
    </div>
  );
}