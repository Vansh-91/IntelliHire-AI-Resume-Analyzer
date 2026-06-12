import React, { useEffect, useState, useContext } from 'react'
import axios from '../utils/axios'
import { AuthContext } from '../utils/AuthContext'

export default function History() {

  const [data, setdata] = useState([])
  const [loader, setloader] = useState(false)

  const { userinfo } = useContext(AuthContext)

  useEffect(() => {

    const fetchUserHistory = async () => {

      if (!userinfo?._id) return

      setloader(true)

      try {

        const response = await axios.get(
          `/api/resume/history/user/${userinfo._id}`
        )

        setdata(response.data.resumes)

      }
      catch (err) {

        console.log(err)
        alert("Something went wrong")

      }
      finally {

        setloader(false)

      }

    }

    fetchUserHistory()

  }, [userinfo])

  if (loader) {
    return (
      <div className='h-screen w-full flex items-center justify-center bg-[#020617] text-white'>
        <h1 className='text-3xl font-bold'>
          Loading Resume History...
        </h1>
      </div>
    )
  }

  return (

    <div className='h-screen w-full bg-[#020617] text-white p-6 flex flex-col overflow-hidden'>

      {/* HEADER */}
      <div>

        <h1 className='text-5xl font-black bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent'>
          Resume History
        </h1>

        <p className='mt-2 text-slate-400 text-lg'>
          Track previous AI resume screenings and ATS reports
        </p>

      </div>

      {/* STATS */}

      <div className='grid grid-cols-1 md:grid-cols-3 gap-5 mt-6'>

        <div className='rounded-3xl border border-white/10 bg-white/[0.04] p-5'>

          <div className='text-3xl mb-2'>
            📄
          </div>

          <h2 className='text-4xl font-black text-cyan-400'>
            {data.length}
          </h2>

          <p className='text-slate-400 mt-2'>
            Total Screenings
          </p>

        </div>

        <div className='rounded-3xl border border-white/10 bg-white/[0.04] p-5'>

          <div className='text-3xl mb-2'>
            ⚡
          </div>

          <h2 className='text-4xl font-black text-blue-400'>

            {
              data.length > 0
                ?
                Math.round(
                  data.reduce(
                    (sum, item) => sum + item.atsScore,
                    0
                  ) / data.length
                )
                : 0
            }%

          </h2>

          <p className='text-slate-400 mt-2'>
            Average ATS Score
          </p>

        </div>

        <div className='rounded-3xl border border-white/10 bg-white/[0.04] p-5'>

          <div className='text-3xl mb-2'>
            🎯
          </div>

          <h2 className='text-4xl font-black text-purple-400'>

            {
              data.filter(
                item => item.verdict === "Shortlist"
              ).length
            }

          </h2>

          <p className='text-slate-400 mt-2'>
            Shortlisted
          </p>

        </div>

      </div>

      {/* TABLE */}

      <div className='flex-1 mt-6 rounded-3xl border border-white/10 bg-white/[0.04] overflow-hidden flex flex-col'>

        {/* HEADER */}

        <div className='grid grid-cols-[2fr_1fr_1fr_1fr_1fr_1fr] px-6 py-5 border-b border-white/10 text-slate-400 font-semibold'>

          <div>Resume</div>

          <div>ATS</div>

          <div>Match</div>

          <div>Interview</div>

          <div>Verdict</div>

          <div>Date</div>

        </div>

        {/* BODY */}

        <div className='flex-1 overflow-y-auto'>

          {

            data.length === 0 ?

              <div className='flex justify-center items-center h-full text-slate-400 text-xl'>
                No Resume History Found
              </div>

              :

              data.map((item) => (

                <div
                  key={item._id}
                  className='grid grid-cols-[2fr_1fr_1fr_1fr_1fr_1fr] items-center px-6 py-5 border-b border-white/5 hover:bg-white/[0.03]'
                >

                  {/* FILE */}

                  <div className='flex items-center gap-4'>

                    <div className='w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-400/20 flex items-center justify-center'>
                      📄
                    </div>

                    <div>

                      <h2 className='font-semibold'>
                        {item.fileName}
                      </h2>

                      <p className='text-xs text-slate-500'>
                        Resume Analysis
                      </p>

                    </div>

                  </div>

                  {/* ATS */}

                  <div className='font-bold text-cyan-400'>
                    {item.atsScore}%
                  </div>

                  {/* MATCH */}

                  <div className='font-bold text-blue-400'>
                    {item.matchPercentage}%
                  </div>

                  {/* INTERVIEW */}

                  <div>

                    <span
                      className={`px-3 py-1 rounded-full text-sm
                      ${
                        item.interviewChance === "High"
                        ? "bg-green-500/10 text-green-300"
                        : item.interviewChance === "Medium"
                        ? "bg-yellow-500/10 text-yellow-300"
                        : "bg-red-500/10 text-red-300"
                      }`}
                    >
                      {item.interviewChance}
                    </span>

                  </div>

                  {/* VERDICT */}

                  <div>

                    <span
                      className={`px-3 py-1 rounded-full text-sm
                      ${
                        item.verdict === "Shortlist"
                        ? "bg-green-500/10 text-green-300"
                        : item.verdict === "Maybe"
                        ? "bg-yellow-500/10 text-yellow-300"
                        : "bg-red-500/10 text-red-300"
                      }`}
                    >
                      {item.verdict}
                    </span>

                  </div>

                  {/* DATE */}

                  <div className='text-slate-400 text-sm'>

                    {
                      new Date(
                        item.createdAt
                      ).toLocaleDateString()
                    }

                  </div>

                </div>

              ))

          }

        </div>

      </div>

    </div>

  )
}