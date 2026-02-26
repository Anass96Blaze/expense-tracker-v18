import { useState } from "react";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseTable from "../components/ExpenseTable";

interface Expense {
  description: string;
  amount: number;
  category: string;
}

const ExpensesPage = () => {
  const [expenses, setExpenses] = useState<Expense[]>([
    { description: "Pizza", amount: 20, category: "Food" },
    { description: "DANONE", amount: 3, category: "Food" },
    { description: "Joly Thon", amount: 16, category: "Food" },
  ]);

  const hadndleAddExpense = (expense: Expense) => {
    setExpenses((prev) => [expense, ...prev]);
  }
  return (
    <>
      <div className="container py-4">
        {/* Title */}
        <div className="mb-4">
          <h2 className="mb-0">Expense Tracker</h2>
          <small className="text-muted">
            Add and manage your daily expenses
          </small>
        </div>

        {/* Form Card */}
        <div className="card shadow-sm mb-4">
          <div className="card-body">
            <h5 className="card-title mb-3">Add New Expense</h5>
            <ExpenseForm onAddExpense={hadndleAddExpense}/>
          </div>
        </div>

        {/* Table Card */}
        <div className="card shadow-sm">
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="card-title mb-0">Expenses History</h5>
            </div>

            <div className="table-responsive">
              <ExpenseTable expenses={expenses} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ExpensesPage;
