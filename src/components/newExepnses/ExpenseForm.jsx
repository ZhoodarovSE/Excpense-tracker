import React, {useState} from 'react'
import './ExpenseForm.css'
import Button from '../ui/Button'

// Form to add new expenses
const ExpenseForm = ({onGet}) => {

    // Manage form inputs using a single state object
    const [userInputs, setUserInputs] = useState({
        title: '',
        price: '',
        date: ''
    })

// Update the corresponding state field dynamically based on input name
const InputChangeHandler = (e) => {
    // Check which input was changed and update state
    if (e.target.name === 'title') {
        setUserInputs({
            ...userInputs,
            title: e.target.value
        })
    }else if (e.target.name === 'price'){
         setUserInputs({
            ...userInputs,
            price: e.target.value
        })
    }else if (e.target.name === 'date') {
          setUserInputs({
            ...userInputs,
            date: e.target.value
        })
    }
}

// Handle form submit
const submitHandler = (e) => {
    // Prevent the default browser form submission behavior (page reload)
    e.preventDefault()
    // Pass the collected input data up to the parent component
    onGet({
       title:userInputs.title,
       price: userInputs.price,
       // Convert date string back into a Date object
       date: new Date(userInputs.date)
    })
    
}

    return (
        <form onSubmit={submitHandler}>
            <div className='new-expense__controls'>
                <div className='new-expense__control'>
                    <label htmlFor="">Title</label>
                    <input name='title' type="text" onChange={InputChangeHandler} />
                </div>
                <div className='new-expense__control'>
                    <label htmlFor="">Price</label>
                    <input name='price' type="number" onChange={InputChangeHandler} />
                </div>
                <div className='new-expense__control'>
                    <label htmlFor="">Date</label>
                    <input name='date' type="date" onChange={InputChangeHandler} />
                </div>
                <div className='new-expense__actions'>
                    <Button>Add Expense</Button>
                </div>
            </div>
        </form>
    )
}

export default ExpenseForm