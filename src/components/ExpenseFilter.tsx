interface Props {
    onSelectCategory: (cat: string) => void;
} 
const categories = ["All Categorie", "Food", "Transport", "Bills", "Shopping"];
const ExpenseFilter = ({onSelectCategory}: Props) => {
    return (
        <select className="form-select" onChange={(e) => onSelectCategory(e.target.value)}>
            {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
            ))}
        </select>
    );
}

export default ExpenseFilter;