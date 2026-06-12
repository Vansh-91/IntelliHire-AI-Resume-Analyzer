import React, { useContext, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../utils/AuthContext'

const AuthHoc = (WrappedComponent) => {

  return (props) => {

    const { setLogin } = useContext(AuthContext)

    const navigate = useNavigate()

    useEffect(() => {

      const isLogin =
        localStorage.getItem('isLogin')

      if (!isLogin) {

        setLogin(false)

        navigate('/')

      }

    }, [navigate, setLogin])

    return (
      <WrappedComponent {...props} />
    )

  }

}

export default AuthHoc