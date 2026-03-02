import { useState } from "react";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseTable from "../components/ExpenseTable";
import ExpenseFilter from "../components/ExpenseFilter";

interface Expense {
  id: string;
  description: string;
  amount: number;
  category: string;
}

type NewExpense = Omit<Expense, "id">;

const ExpensesPage = () => {
  const [expenses, setExpenses] = useState<Expense[]>([
    {
      id: crypto.randomUUID(),
      description: "Pizza",
      amount: 20,
      category: "Food",
    },
    {
      id: crypto.randomUUID(),
      description: "DANONE",
      amount: 3,
      category: "Food",
    },
    {
      id: crypto.randomUUID(),
      description: "Joly Thon",
      amount: 16,
      category: "Food",
    },
  ]);

  // const [expenses, setExpenses] = useState<Expense[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("All Categories");

  const expensesFiltred = selectedCategory === "All Categories" ? expenses : expenses.filter(expense => expense.category === selectedCategory);

  const hadndleAddExpense = (expense: NewExpense) => {
    setExpenses((prev) => [{ id: crypto.randomUUID(), ...expense }, ...prev]);
  };

  const handleDeleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id));
  };

  // const handleExpenseFilter = (category: string) => {
  //   // console.log(`Selected value: ${category}`);
  // }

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
            <ExpenseForm onAddExpense={hadndleAddExpense} />
          </div>
        </div>

        {/* Table Card */}
        <div className="card shadow-sm">
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="card-title mb-0">Expenses History</h5>
              <ExpenseFilter onSelectCategory={setSelectedCategory} />

            </div>

            <div className="table-responsive">
              <ExpenseTable
                expenses={expensesFiltred}
                onDeleteExpense={handleDeleteExpense}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ExpensesPage;
