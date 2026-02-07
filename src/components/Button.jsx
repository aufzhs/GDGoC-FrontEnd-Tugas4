import React from 'react'

const Button = ({
    children,
    onClick,
    variant = 'primary',
    type = 'button',
}) => {
    let className = 'btn'
    
    if (variant === 'primary') className += ' btn-primary'
    if (variant === 'secondary') className += ' btn-secondary'
    if (variant === 'error') className += ' btn-error'
    if (variant === 'warning') className += ' btn-warning'

    return (
        <button type={type} className={className} onClick={onClick}>
            {children}
        </button>
    )
}

export default Button
