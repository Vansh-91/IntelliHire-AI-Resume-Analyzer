import './App.css'
import Admin from './components/Admin'
import DashBoard from './components/DashBoard'
import History from './components/History'
import SideBar from './components/SideBar'
import { Route,Routes } from 'react-router-dom'
import Result from './components/Result'
import Login from './components/Login'
import { useLocation } from 'react-router-dom'
import ProtectedRoutes from './utils/ProctectedRoutes'
function App() {
 const isLogin = JSON.parse(
    localStorage.getItem('isLogin') || 'false'
  )

  return (
    <div className='flex flex-col md:flex-row shrink-0 box-border h-screen'>
   <SideBar />
     <Routes>
      <Route path='/' element={<Login/>}/>
      <Route path='/dashboard' element={<ProtectedRoutes>
      <DashBoard />
    </ProtectedRoutes>}/>
      <Route path='/history' element={ <ProtectedRoutes>
      <History />
    </ProtectedRoutes>}/>
      <Route path='/admin' element={ <ProtectedRoutes>
      <Admin />
    </ProtectedRoutes>}/>
      <Route path='/result' element={<ProtectedRoutes>
      <Result />
    </ProtectedRoutes>} />
     </Routes>
    </div>
  )
}

export default App