import React, { useContext } from 'react'
import { auth,provider } from '../utils/Firebase'
import { signInWithPopup } from 'firebase/auth'
import { AuthContext } from '../utils/AuthContext'
import axios from '../utils/axios'
import { useNavigate } from 'react-router-dom'
export default function Login() {
    const{login,
        setLogin,
        userinfo,
        setuserinfo}=useContext(AuthContext);
     const navigate=useNavigate();
 const handlelogin=async()=>{
  
   try{ const result=await signInWithPopup(auth,provider)
const user=result.user
const userdata={
    name:user.displayName,
    email:user.email,
    photoUrl:user.photoURL
}
await axios.post('/api/user',userdata).then((response)=>{
setuserinfo(response.data.user)
console.log(response)
localStorage.setItem("userinfo",JSON.stringify(response.data.user))
}).catch(err=>{
console.log(err);
})

setLogin(true)
localStorage.setItem(
  "isLogin",
  JSON.stringify(true)
)
  navigate('/dashboard')
}
catch(error){
    alert("something went wrong")
    console.log(error);
}
 
 }
  return (
    <div className='min-h-screen bg-[#020617] flex items-center justify-center overflow-hidden relative'>

      {/* Background Effects */}
      <div className='absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(0,200,255,0.15),transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(139,92,246,0.15),transparent_30%)]'></div>

      <div className='relative z-10 w-full max-w-7xl grid lg:grid-cols-2 gap-10 p-8'>

        {/* LEFT SECTION */}
        <div className='hidden lg:flex flex-col justify-center'>

          <div className='mb-8'>

            <h1 className='text-7xl font-black bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent'>
              IntelliHire
            </h1>

            <p className='text-slate-400 text-xl mt-4 max-w-lg'>
              AI-powered resume screening platform that helps candidates
              optimize resumes and improve ATS compatibility.
            </p>

          </div>

          <div className='grid grid-cols-2 gap-5 max-w-xl'>

            <div className='p-5 rounded-3xl bg-white/[0.04] border border-white/10 backdrop-blur-xl'>
              <div className='text-4xl mb-3'>⚡</div>
              <h3 className='font-bold text-white'>Fast Analysis</h3>
              <p className='text-slate-400 text-sm mt-2'>
                Instant ATS compatibility reports.
              </p>
            </div>

            <div className='p-5 rounded-3xl bg-white/[0.04] border border-white/10 backdrop-blur-xl'>
              <div className='text-4xl mb-3'>🎯</div>
              <h3 className='font-bold text-white'>Keyword Matching</h3>
              <p className='text-slate-400 text-sm mt-2'>
                Find missing keywords automatically.
              </p>
            </div>

            <div className='p-5 rounded-3xl bg-white/[0.04] border border-white/10 backdrop-blur-xl'>
              <div className='text-4xl mb-3'>📄</div>
              <h3 className='font-bold text-white'>Resume Reports</h3>
              <p className='text-slate-400 text-sm mt-2'>
                Detailed resume insights and suggestions.
              </p>
            </div>

            <div className='p-5 rounded-3xl bg-white/[0.04] border border-white/10 backdrop-blur-xl'>
              <div className='text-4xl mb-3'>🤖</div>
              <h3 className='font-bold text-white'>AI Powered</h3>
              <p className='text-slate-400 text-sm mt-2'>
                Smart resume evaluation engine.
              </p>
            </div>

          </div>

        </div>

        {/* RIGHT SECTION */}
        <div className='flex items-center justify-center'>

          <div className='w-full max-w-md rounded-[32px] border border-white/10 bg-white/[0.05] backdrop-blur-2xl p-8 shadow-[0_0_50px_rgba(0,150,255,0.15)]'>

            <div className='text-center mb-8'>

              <h2 className='text-4xl font-black text-white'>
                Welcome Back
              </h2>

              <p className='text-slate-400 mt-3'>
                Sign in to continue to IntelliHire
              </p>

            </div>

            {/* Google Login */}
            <button
               onClick={handlelogin}className='w-full flex items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] py-4 text-white font-semibold hover:bg-white/[0.08] transition-all duration-300'
            >
              <span className='text-xl'>🔵</span>
              Continue with Google
            </button>

            <div className='flex items-center gap-4 my-6'>

              <div className='flex-1 h-px bg-white/10'></div>

              <span className='text-slate-500 text-sm'>
                OR
              </span>

              <div className='flex-1 h-px bg-white/10'></div>

            </div>

            {/* Email */}
            <div className='mb-5'>

              <label className='block text-sm text-slate-400 mb-2'>
                Email
              </label>

              <input
                type='email'
                placeholder='Enter your email'
                className='w-full rounded-2xl border border-white/10 bg-[#0B1120] px-4 py-4 text-white outline-none focus:border-cyan-400'
              />

            </div>

            {/* Password */}
            <div>

              <label className='block text-sm text-slate-400 mb-2'>
                Password
              </label>

              <input
                type='password'
                placeholder='Enter your password'
                className='w-full rounded-2xl border border-white/10 bg-[#0B1120] px-4 py-4 text-white outline-none focus:border-cyan-400'
              />

            </div>

            {/* Remember */}
            <div className='flex items-center justify-between mt-5'>

              <label className='flex items-center gap-2 text-sm text-slate-400'>

                <input type='checkbox' />

                Remember me

              </label>

              <button className='text-cyan-400 text-sm hover:text-cyan-300'>
                Forgot Password?
              </button>

            </div>

            {/* Login Button */}
            <button
              className='w-full mt-6 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 py-4 font-bold text-white hover:scale-[1.02] transition-all duration-300 shadow-[0_0_30px_rgba(0,200,255,0.3)]'
            >
              Sign In
            </button>

            <p className='text-center text-slate-400 mt-6'>

              Don't have an account?

              <button className='ml-2 text-cyan-400 hover:text-cyan-300'>
                Sign Up
              </button>

            </p>

          </div>

        </div>

      </div>

    </div>
  )
}