import React from 'react'


type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'ghost' }


export default function Button({ variant = 'primary', className = '', ...props }: Props) {
const base = 'px-4 py-2 rounded-md font-medium focus:outline-none focus:ring-2 focus:ring-offset-2'
const style = variant === 'primary' ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'bg-transparent text-indigo-600'
return <button className={`${base} ${style} ${className}`} {...props} />
}