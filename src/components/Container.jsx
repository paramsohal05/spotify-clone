import React from 'react'
import { twMerge } from 'tailwind-merge'

const Container = ({children, className}) => {
  const newClassName=twMerge(`w-full mx-auto p-4 bg-[#121212] overflow-y-auto rounded-lg`, className)
  return (
    <div className={newClassName}>{children}</div>

  )
}

export default Container