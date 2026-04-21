import Card from "../ui/Card";
import ExpenseItem from "./ExpenseItem";
import './Expenses.css'

// Wrapper for the list of expenses
const Expenses = (props) => {

    return <Card className="expenses">
        {
            // Dynamically render a list of ExpenseItem components from the expenses array
            // Loop through each expense and create an ExpenseItem
            props.expenses.map(el => {
                return (
                    // Always use a key when rendering lists in React
                    <ExpenseItem key={el.id} expense={el} />
                )
            })
        }
    </Card>


}

export default Expenses