interface Expense {
  description: string;
  amount: number;
  category: string;
}

interface Props {
  expenses: Expense[];
}

const ExpenseTable = ({ expenses }: Props) => {
  // const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  return (
    <table className="table table-hover align-middle mb-3">
      <thead className="table-light">
        <tr>
          <th>Description</th>
          <th className="text-end">Amount</th>
          <th>Category</th>
        </tr>
      </thead>

      <tbody>
        {expenses.map((expense, index) => (
          <tr key={`${expense.description}-${expense.category}-${index}`}>
            <td>{expense.description}</td>
            <td className="text-end">{expense.amount.toFixed(2)}</td>
            <td>{expense.category}</td>
          </tr>
        ))}
      </tbody>

      <tfoot>
        <tr>
          <th>Total</th>
          <th className="text-end">{total.toFixed(2)}</th>
          <th></th>
        </tr>
      </tfoot>
    </table>
  );
};

export default ExpenseTable;
