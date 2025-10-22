import React from 'react'
import { Link } from 'react-router-dom'
import { twMerge } from 'tailwind-merge'

const SeeAllBtn = ({title, className, url}) => {
   const newClassName=twMerge('text-gray-400 cursor-pointer hover:underline underline-offset-4', className)
  return (
    <div>
      <Link to={url} className={newClassName}>{title}</Link>
    </div>
  )
}

export default SeeAllBtn