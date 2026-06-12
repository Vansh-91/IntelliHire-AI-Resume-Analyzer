import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useLocation } from 'react-router-dom'
import { AuthContext } from '../utils/AuthContext'
export default function SideBar() {

  const location = useLocation()
const { login,
        setLogin,
        userinfo,
        setuserinfo}=useContext(AuthContext);
  const isLogin = JSON.parse(
    localStorage.getItem('isLogin') || 'false'
  )
const navigate=useNavigate();
const handlelogout=()=>{
localStorage.clear();
setLogin(false);
setuserinfo(null);
navigate('/');
}
  return (
    <div className='relative w-[280px] h-screen shrink-0 overflow-hidden border-r border-white/10 bg-[#030712] text-white'>

      {/* Background Effects */}
      <div className='absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.18),transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.18),transparent_30%)]'></div>

      <div className='absolute inset-0 backdrop-blur-3xl'></div>

      {/* Sidebar Content */}
      <div className='relative z-10 min-h-screen flex w-full flex-col justify-between p-6'>

        {/* Top Section */}
        <div>

          {/* Logo */}
          <div className='mb-14 flex items-center gap-4'>
    

            <div>
              <h1 className='bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 bg-clip-text text-3xl font-extrabold tracking-wide text-transparent'>
                IntelliHire
              </h1>

              <p className='mt-1 text-sm tracking-wide text-slate-400'>
                Intelligent Hiring Platform
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className='flex flex-col gap-4'>

            <Link
              to='/dashboard'
              className='group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 transition-all duration-500 hover:scale-[1.03] hover:border-blue-400/40 hover:bg-blue-500/10 hover:shadow-[0_0_30px_rgba(59,130,246,0.25)]'
            >
              <div className='absolute inset-0 translate-x-[-100%] bg-gradient-to-r from-transparent via-white/10 to-transparent transition-all duration-1000 group-hover:translate-x-[100%]'></div>

              <div className='relative flex items-center gap-4'>
                <div className='flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-400/20 text-2xl backdrop-blur-xl'>
                  📊
                </div>

                <div>
                  <h2 className='text-[16px] font-semibold text-white'>
                    Dashboard
                  </h2>

                  <p className='text-xs text-slate-400'>
                    Analytics & overview
                  </p>
                </div>
              </div>
            </Link>

            <Link
              to='/history'
              className='group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 transition-all duration-500 hover:scale-[1.03] hover:border-cyan-400/40 hover:bg-cyan-500/10 hover:shadow-[0_0_30px_rgba(34,211,238,0.25)]'
            >
              <div className='absolute inset-0 translate-x-[-100%] bg-gradient-to-r from-transparent via-white/10 to-transparent transition-all duration-1000 group-hover:translate-x-[100%]'></div>

              <div className='relative flex items-center gap-4'>
                <div className='flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-400/20 text-2xl backdrop-blur-xl'>
                  📁
                </div>

                <div>
                  <h2 className='text-[16px] font-semibold text-white'>
                    History
                  </h2>

                  <p className='text-xs text-slate-400'>
                    Previous screenings
                  </p>
                </div>
              </div>
            </Link>

{
  userinfo?.role === "admin" && (
    <Link
      to='/admin'
      className='group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 transition-all duration-500 hover:scale-[1.03] hover:border-purple-400/40 hover:bg-purple-500/10 hover:shadow-[0_0_30px_rgba(168,85,247,0.25)]'
    >
      <div className='relative flex items-center gap-4'>
        <div className='flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-400/20 text-2xl backdrop-blur-xl'>
          ⚙️
        </div>

        <div>
          <h2 className='text-[16px] font-semibold text-white'>
            Admin Panel
          </h2>

          <p className='text-xs text-slate-400'>
            Manage platform
          </p>
        </div>
      </div>
    </Link>
  )
}
          </div>
        </div>

        {/* Bottom Section */}
        <div className='space-y-5'>

          {/* Logout */}
          <button onClick={handlelogout} className='group relative w-full overflow-hidden rounded-2xl border border-red-500/20 bg-gradient-to-r from-red-500/10 to-red-700/10 px-5 py-4 font-semibold text-red-300 transition-all duration-500 hover:scale-[1.02] hover:border-red-400 hover:text-white hover:shadow-[0_0_30px_rgba(239,68,68,0.3)]'>
            <div className='absolute inset-0 translate-x-[-100%] bg-gradient-to-r from-transparent via-white/10 to-transparent transition-all duration-1000 group-hover:translate-x-[100%]'></div>

            <span className='relative z-10'>
              Logout
            </span>
          </button>
        </div>
      </div>
    </div>
  )
}