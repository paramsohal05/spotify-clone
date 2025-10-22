import React from 'react'
import { Link } from 'react-router-dom'
import { twMerge } from 'tailwind-merge'

const Heading = ({title, className, href}) => {
   const newClassName=twMerge('text-2xl font-bold cursor-pointer hover:underline text-white', className)
  return (
    <Link to={href}>
      <h1 className={newClassName}>{title}</h1>
    </Link>
  )
}

export default Heading