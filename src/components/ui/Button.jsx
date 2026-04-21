import React from 'react'

// Reusable button component
const Button = ({children, onClick}) => {
  return (
    // Handle click event and show child content inside button
    <button onClick={onClick}>{children}</button>
  )
}

export default Button