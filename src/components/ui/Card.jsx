import React from 'react'
import './Card.css'

// Reusable wrapper box with rounded corners and shadows
const Card = ({children, className}) => {
  return (
    // Combine custom classes with the base 'card' class
    <div className={`${className} card`}>{children}</div>
  )
}

export default Card