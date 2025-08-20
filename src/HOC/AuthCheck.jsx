import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom';
const AuthCheck = ({children,isLogin}) => {

      const {infoUser}=useSelector((state)=>state.infoLogin);
      // truong hop user da login muon vao lai login
      if(infoUser && !isLogin){
        return <Navigate to="/" replace/>
      }
      //neu user chua login thi da vao trang login
      if(!infoUser && isLogin){
        return <Navigate to="/login" replace/>
      }
  return (
    <div>{children}</div>
  )
}

export default AuthCheck