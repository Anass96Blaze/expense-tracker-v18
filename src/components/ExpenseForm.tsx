import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

interface Props {
  onAddExpense: (expense: FormData) => void;
}
const schema = z.object({
  description: z.string().min(3, "At least 3 words"),
  amount: z.number().min(1),
  category: z.string().min(1, "Category is required"),
});

type FormData = z.infer<typeof schema>;

const categories = ["Food", "Transport", "Bills", "Shopping"];

const ExpenseForm = ({onAddExpense} : Props) => {
  const {
    register,
    handleSubmit,
    formState: { errors }, 
    reset
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = (data: FormData) => {
    console.log(data);
    onAddExpense(data);
    reset(); 
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {/* Description */}
      <div className="mb-3">
        <label htmlFor="desciption" className="form-label">
          Description
        </label>
        <input
          {...register("description")}
          id="desciption"
          type="text"
          className="form-control"
        />
        {errors.description && (
          <p className="text-danger mt-1">{errors.description.message}</p>
        )}
      </div>

      {/* Amount */}
      <div className="mb-3">
        <label htmlFor="amount" className="form-label">
          Amount
        </label>
        <input
          {...register("amount", { valueAsNumber: true })}
          id="amount"
          type="number"
          className="form-control"
        />
        {errors.amount && (
          <p className="text-danger mt-1">{errors.amount.message}</p>
        )}
      </div>

      {/* Category Dropdown */}
      <div className="mb-3">
        <label htmlFor="category" className="form-label">
          Category
        </label>
        <select {...register("category")} className="form-select">
          <option value="">Select category</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        {errors.category && (
          <p className="text-danger mt-1">{errors.category.message}</p>
        )}
      </div>

      <button type="submit" className="btn btn-primary w-100">
        Add Expense
      </button>
    </form>
  );
};

export default ExpenseForm;
