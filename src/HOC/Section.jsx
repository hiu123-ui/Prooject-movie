import React from 'react'
//cac component luon luon co props la childrend
const Section = ({children}) => {
  return (
    <div className="p-4 bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 text-white">
  {children}
</div>

  )
}

export default Section