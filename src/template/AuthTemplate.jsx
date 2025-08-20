import React from 'react'
import { Outlet } from 'react-router-dom'

const AuthTemplate = () => {
  return (
    <div
      className=" flex items-center justify-center min-h-screen bg-center bg-no-repeat bg-cover"
    
    >
      <Outlet />
    </div>

  )
}

export default AuthTemplate
