import React from 'react'
import ExpenseForm from './ExpenseForm'
import './NewExpenses.css'
import Card from '../ui/Card'

// Section for adding new items
const NewExpenses = (props) => {
    // Receive new expense data from ExpenseForm and append a generated ID
    const getExpenseHandler = (expense) => {
        // Add random ID to the new expense
        const expenseWithId = {...expense, id: Math.random().toString()}
        // Pass the enriched expense object to the top-level App component
        props.onAdd(expenseWithId)
        
    }

  return (
    <Card className='new-expense'>
        {/* Render form and pass down the handler */}
        <ExpenseForm onGet={getExpenseHandler}/>
    </Card>
  )
}

export default NewExpenses