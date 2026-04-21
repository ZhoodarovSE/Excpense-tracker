import React from 'react'
import './ExpenseDate.css'

const ExpenseDate = (props) => {
// Extract day, month, and year from the Date object for formatting
const expenseDate = props.date
// Get 4-digit year
const year = expenseDate.getFullYear()
// Get full month name (e.g., January)
const month = expenseDate.toLocaleString("en-US", {month: "long"})
// Get 2-digit day (e.g., 01)
const day = expenseDate.toLocaleString("en-US", {day: "2-digit"})

  return (
    <div className='expense-date'>
        <div className='expense-date__day'>{day}</div>
        <div className='expense-date__month'>{month}</div>
        <div className='expense-date__year'>{year}</div>
    </div>
  )
}

export default ExpenseDate