import React from 'react'

const Button = ({
  href = '#',
  className = '',
  children
}) => {
  return (
    <a
      href={href}
      className={`btn ${className}`.trim()}
    >
      {children}
    </a>
  )
}

export default Button