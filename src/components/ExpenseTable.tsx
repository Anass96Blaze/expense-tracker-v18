interface Expense {
  id: string;
  description: string;
  amount: number;
  category: string;
}

interface Props {
  expenses: Expense[];
  onDeleteExpense: (id: string) => void;
}

const ExpenseTable = ({ expenses, onDeleteExpense }: Props) => {
  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  return (
    <table className="table table-hover align-middle mb-3">
      <thead className="table-light">
        <tr>
          <th>Description</th>
          <th className="text-end">Amount</th>
          <th>Category</th>
          <th className="text-end">Action</th>
        </tr>
      </thead>

      <tbody>
        {expenses.length === 0 ? (
          <tr>
            <td colSpan={4} className="text-center text-muted py-4">
              No expenses yet. Add your first expense.
            </td>
          </tr>
        ) : (
          expenses.map((expense) => (
            <tr key={expense.id}>
              <td>{expense.description}</td>
              <td className="text-end">{expense.amount.toFixed(2)}</td>
              <td>{expense.category}</td>
              <td className="text-end">
                <button
                  type="button"
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => onDeleteExpense(expense.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))
        )}
      </tbody>

      <tfoot>
        <tr>
          <th>Total</th>
          <th className="text-end">{total.toFixed(2)}</th>
          <th></th>
          <th></th>
        </tr>
      </tfoot>
    </table>
  );
};

export default ExpenseTable;
