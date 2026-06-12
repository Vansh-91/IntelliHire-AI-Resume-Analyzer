import React, { createContext, useState } from 'react'

export const AuthContext = createContext()

const AuthProvider = ({ children }) => {

  const loginData = localStorage.getItem('isLogin')
  const userInfoData = localStorage.getItem('userinfo')

  const [login, setLogin] = useState(
    loginData ? JSON.parse(loginData) : false
  )

  const [userinfo, setuserinfo] = useState(
    userInfoData ? JSON.parse(userInfoData) : null
  )

  return (
    <AuthContext.Provider
      value={{
        login,
        setLogin,
        userinfo,
        setuserinfo
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider