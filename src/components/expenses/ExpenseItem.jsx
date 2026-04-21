import Button from '../ui/Button'
import ExpenseDate from './ExpenseDate'
import './ExpenseItem.css'

// Shows a single expense row
const ExpenseItem = (props) => {

  return (
    <div className='expense-item'>
        {/* Display expense title */}
        <h2 className='expense-item__description'>{props.expense.title}</h2>
        {/* Display expense price  */}
        <div className='expense-item__price'>{props.expense.price} KGS</div>
        {/* Show formatted date */}
        <ExpenseDate date={props.expense.date}/>
    </div>
  )
}

export default ExpenseItem
