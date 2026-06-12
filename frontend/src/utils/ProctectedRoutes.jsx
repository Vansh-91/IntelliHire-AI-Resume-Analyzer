import { Navigate } from 'react-router-dom'

export default function ProctectedRoutes({ children }) {

  const isLogin = JSON.parse(
    localStorage.getItem('isLogin')
  )

  if (!isLogin) {
    return <Navigate to='/' replace />
  }

  return children
}