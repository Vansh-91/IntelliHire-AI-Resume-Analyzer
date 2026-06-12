import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthHoc from '../utils/AuthHoc'
import axios from '../utils/axios'
function DashBoard() {

  const navigate = useNavigate()

  const [loading, setLoading] = useState(false)
  const [selectedFile, setSelectedFile] = useState(null)
  const [jobDescription, setJobDescription] = useState('')
const[result,setresult]=useState(null)
  const handleFileChange = (e) => {
    const file = e.target.files[0]

    if (file) {
      setSelectedFile(file)
    }
  }

  const handleAnalyse = async() => {

    if (!selectedFile || !jobDescription.trim()) return
  
  const user = JSON.parse(
    localStorage.getItem("userinfo")
  )
 const formdata=new FormData();
 formdata.append("resume",selectedFile)
 formdata.append("jobDescription",jobDescription)
 formdata.append("userId",user._id)
    setLoading(true)
  try{
    const result=await axios.post('/api/resume/addResume',formdata)
    console.log(result);
    setLoading(false)
    localStorage.setItem(
    "latestResumeResult",
    JSON.stringify(result.data.data)
  )
    navigate("/result", {
  state: result.data
})

  }
  catch(error){
    setLoading(false);
    console.log(error)
  }
  }

  if (loading) {
    return (
      <div className='h-full w-full flex items-center justify-center bg-[#020617] text-white overflow-hidden'>

        <div className='flex flex-col items-center'>

          <div className='relative w-24 h-24'>

            <div className='absolute inset-0 rounded-full border-4 border-cyan-500/20'></div>

            <div className='absolute inset-0 rounded-full border-4 border-transparent border-t-cyan-400 animate-spin'></div>

          </div>

          <h1 className='mt-8 text-4xl font-black bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent'>
            Analysing Resume
          </h1>

          <p className='mt-3 text-slate-400'>
            AI is checking ATS compatibility...
          </p>

        </div>

      </div>
    )
  }

  return (
    <div className='h-screen bg-[#020617] text-white overflow-hidden'>

      <div className='h-full grid grid-cols-1 xl:grid-cols-2 gap-6 px-6 py-5'>

        {/* LEFT */}
        <div className='flex flex-col justify-center'>

          {/* Badge */}
          <div className='inline-flex w-fit items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-4 py-2 text-cyan-300 text-sm mb-5'>
            ✨ AI Powered Resume Screening
          </div>

          {/* Heading */}
          <h1 className='text-5xl xl:text-6xl font-black leading-[1.05] bg-gradient-to-r from-white via-blue-100 to-cyan-300 bg-clip-text text-transparent'>
            Is Your Resume
            <br />
            Good Enough?
          </h1>

          {/* Description */}
          <p className='mt-5 text-slate-400 text-base leading-relaxed max-w-xl'>
            Upload your resume and compare it against a job description using AI-powered ATS analysis.
          </p>

          {/* Stats */}
          <div className='grid grid-cols-3 gap-4 mt-8 max-w-2xl'>

            <div className='rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-xl'>

              <div className='text-3xl mb-3'>
                📈
              </div>

              <h2 className='text-2xl font-black text-cyan-400'>
                95%
              </h2>

              <p className='text-slate-400 text-sm mt-1'>
                ATS Accuracy
              </p>

            </div>

            <div className='rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-xl'>

              <div className='text-3xl mb-3'>
                ⚡
              </div>

              <h2 className='text-2xl font-black text-blue-400'>
                AI
              </h2>

              <p className='text-slate-400 text-sm mt-1'>
                Smart Analysis
              </p>

            </div>

            <div className='rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-xl'>

              <div className='text-3xl mb-3'>
                🎯
              </div>

              <h2 className='text-2xl font-black text-purple-400'>
                Fast
              </h2>

              <p className='text-slate-400 text-sm mt-1'>
                Results
              </p>

            </div>

          </div>

        </div>

        {/* RIGHT */}
        <div className='flex items-center justify-center'>

          <div className='w-full max-w-xl rounded-[28px] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-2xl shadow-2xl'>

            <div className='rounded-[24px] border border-cyan-400/20 bg-gradient-to-b from-cyan-500/5 to-blue-500/5 p-5'>

              {/* Icon */}
              <div className='flex justify-center'>

                <div className='w-20 h-20 rounded-full bg-cyan-500/10 border border-cyan-400/20 flex items-center justify-center text-5xl'>
                  📄
                </div>

              </div>

              {/* Title */}
              <div className='text-center mt-5'>

                <h2 className='text-3xl font-black'>
                  Upload Resume
                </h2>

                <p className='text-slate-400 mt-2 text-sm'>
                  PDF, DOC, DOCX supported
                </p>

              </div>

              {/* File Input */}
              <input
                type='file'
                id='resumeUpload'
                className='hidden'
                accept='.pdf,.doc,.docx'
                onChange={handleFileChange}
              />

              {/* Button */}
              <div className='flex justify-center mt-6'>

                <label
                  htmlFor='resumeUpload'
                  className='cursor-pointer rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 font-bold hover:scale-105 transition-all duration-300'
                >
                  Choose Resume
                </label>

              </div>

              {/* Selected File */}
              {selectedFile && (
                <div className='mt-5 rounded-2xl border border-cyan-400/20 bg-cyan-500/10 p-4'>

                  <p className='text-cyan-300 text-sm font-semibold'>
                    Selected Resume
                  </p>

                  <p className='mt-1 text-sm break-all'>
                    {selectedFile.name}
                  </p>

                </div>
              )}

              {/* Job Description */}
              <div className='mt-5'>

                <div className='flex items-center justify-between mb-3'>

                  <h3 className='text-xl font-bold'>
                    Job Description
                  </h3>

                  <span className='text-xs text-slate-400'>
                    ATS Matching
                  </span>

                </div>

                <textarea
                  placeholder='Paste job description here...'
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  className='w-full h-32 rounded-2xl border border-white/10 bg-[#020617] p-4 text-sm outline-none resize-none focus:border-cyan-400'
                />

              </div>

              {/* Analyse */}
              <button
                onClick={handleAnalyse}
                disabled={!selectedFile || !jobDescription.trim()}
                className={`w-full mt-5 rounded-2xl py-4 font-bold transition-all duration-300
                ${
                  selectedFile && jobDescription.trim()
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:scale-[1.02]'
                    : 'bg-slate-700 opacity-50 cursor-not-allowed'
                }`}
              >
                Analyse Resume
              </button>

              {/* Privacy */}
              <p className='mt-4 text-center text-xs text-slate-500'>
                🔒 Secure AI resume analysis
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  )
}
export default AuthHoc(DashBoard);