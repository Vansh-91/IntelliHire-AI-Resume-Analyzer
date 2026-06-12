import React, { useEffect, useState } from 'react'
import axios from '../utils/axios'

export default function Admin() {

  const [resumes, setResumes] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {

    const fetchData = async () => {

      try {

        setLoading(true)

        const response = await axios.get(
          '/api/resume/history/admin'
        )

        setResumes(
          response.data.resumes
        )

      } catch (err) {

        console.log(err)

      } finally {

        setLoading(false)

      }

    }

    fetchData()

  }, [])

  if (loading) {
    return (
      <div className='w-full h-screen flex justify-center items-center bg-[#020617] text-white'>
        Loading...
      </div>
    )
  }

  return (
    <div className='w-full min-h-screen bg-[#020617] text-white p-6'>

      <h1 className='text-5xl font-black mb-8 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent'>
        Admin Dashboard
      </h1>

      <div className='grid grid-cols-4 gap-4 mb-8'>

        <div className='bg-white/5 p-5 rounded-2xl'>
          <h2>Total Analyses</h2>
          <p className='text-4xl font-bold mt-2'>
            {resumes.length}
          </p>
        </div>

      </div>

      <div className='overflow-auto rounded-2xl border border-white/10'>

        <table className='w-full'>

          <thead>

            <tr className='bg-white/5'>

              <th className='p-4 text-left'>
                User
              </th>

              <th className='p-4 text-left'>
                Email
              </th>

              <th className='p-4 text-left'>
                ATS
              </th>

              <th className='p-4 text-left'>
                Match %
              </th>

              <th className='p-4 text-left'>
                Interview
              </th>

              <th className='p-4 text-left'>
                Verdict
              </th>

              <th className='p-4 text-left'>
                Date
              </th>

            </tr>

          </thead>

          <tbody>

            {
              resumes.map((item) => (

                <tr
                  key={item._id}
                  className='border-t border-white/10'
                >

                  <td className='p-4'>
                    {item.userId?.name}
                  </td>

                  <td className='p-4'>
                    {item.userId?.email}
                  </td>

                  <td className='p-4 text-cyan-400 font-bold'>
                    {item.atsScore}%
                  </td>

                  <td className='p-4'>
                    {item.matchPercentage}%
                  </td>

                  <td className='p-4'>
                    {item.interviewChance}
                  </td>

                  <td className='p-4'>
                    {item.verdict}
                  </td>

                  <td className='p-4'>
                    {
                      new Date(
                        item.createdAt
                      ).toLocaleDateString()
                    }
                  </td>

                </tr>

              ))
            }

          </tbody>

        </table>

      </div>

    </div>
  )
}