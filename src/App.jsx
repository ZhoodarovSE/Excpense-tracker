import { useState } from 'react';
import './App.css';
import Expenses from './components/expenses/Expenses';
import NewExpenses from './components/newExepnses/NewExpenses';

// Initial dummy data for the list
const DUMMY_EXPENSES = [
  {
    id: 1,
    title: "Cola",
    price: 100,
    date: new Date(2025, 1, 12)
  },
  {
    id: 2,
    title: "Carpet",
    price: 2500,
    date: new Date(2026, 10, 9)
  },
  {
    id: 3,
    title: "Sofa",
    price: 10330,
    date: new Date(2024, 3, 6)
  },
]

// Main App component
function App() {
  // Initialize expenses state with dummy data
  const [expenses, setExpenses] = useState(DUMMY_EXPENSES)

  // Handler to add a new expense to the top of the list
  const addExpenseHandler = (expense) => {
    // Add new item before the old items
    return setExpenses([expense, ...expenses])
  }

  return (
    <div className="App">
      {/* Form area to add a new item */}
      <NewExpenses onAdd={addExpenseHandler}/>
      {/* List area to show all items */}
      <Expenses expenses={expenses}/>
    </div>
  );
}

export default App;
