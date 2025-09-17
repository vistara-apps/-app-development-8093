import React from 'react'

const variants = {
  primary: 'bg-primary text-white hover:bg-blue-600 shadow-md',
  secondary: 'bg-gray-100 text-text-primary hover:bg-gray-200',
  outline: 'border border-gray-300 text-text-primary hover:bg-gray-50',
  danger: 'bg-danger text-white hover:bg-red-600 shadow-md',
}

export function Button({ 
  children, 
  variant = 'primary', 
  size = 'md',
  className = '',
  ...props 
}) {
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  }

  return (
    <button
      className={`
        inline-flex items-center justify-center rounded-md font-medium
        transition-base focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2
        ${variants[variant]}
        ${sizeClasses[size]}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  )
}