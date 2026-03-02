interface Props {
    selectedCategory: string,
    onSelectCategory: (cat: string) => void;
} 
const categories = ["Food", "Transport", "Bills", "Shopping"];
const ExpenseFilter = ({selectedCategory, onSelectCategory}: Props) => {
    return (
        <select className="form-select" value={selectedCategory} onChange={(e) => onSelectCategory(e.target.value)}>
            <option value="All Categories">All Categories</option>
            {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
            ))}
        </select>
    );
}

export default ExpenseFilter;