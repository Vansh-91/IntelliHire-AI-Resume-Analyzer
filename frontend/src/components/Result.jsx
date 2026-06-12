import React from 'react'
import { useLocation } from 'react-router-dom'

export default function Result() {

  const location = useLocation()
  const data = location.state

  if (!data) {
    return (
      <div className='min-h-screen flex items-center justify-center bg-[#020617] text-white'>
        <h1 className='text-3xl font-bold'>
          No Analysis Data Found
        </h1>
      </div>
    )
  }
const handleDownload = () => {

  const report = `
ATS Score: ${data?.atsScore}%

Match Percentage: ${data?.matchPercentage}%

Interview Chance: ${data?.interviewChance}

Recruiter Feedback:
${data?.recruiterFeedback}

Strengths:
${data?.strengths?.join('\n')}

Suggestions:
${data?.suggestions?.join('\n')}

Missing Keywords:
${data?.missingKeywords?.join('\n')}
`;

  const blob = new Blob(
    [report],
    { type: 'text/plain' }
  );

  const url = window.URL.createObjectURL(blob);

  const a = document.createElement('a');
  a.href = url;
  a.download = 'ATS_Report.txt';

  document.body.appendChild(a);
  a.click();

  document.body.removeChild(a);
  window.URL.revokeObjectURL(url);
}
  return (
    <div className='w-full min-h-screen overflow-y-auto bg-gradient-to-br from-black via-[#050816] to-[#0a0f2c] text-white p-8'>

      {/* Header */}
      <div className='flex flex-col md:flex-row md:items-center md:justify-between mb-10'>

        <div>
          <h1 className='text-5xl font-black bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent'>
            Resume Analysis
          </h1>

          <p className='text-slate-400 mt-3 text-lg'>
            AI Powered ATS Resume Evaluation
          </p>
        </div>

        <button onClick={handleDownload}
          className='mt-5 md:mt-0 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 font-bold hover:scale-105 transition-all'
        >
          Download Report
        </button>

      </div>

      {/* Score Cards */}
      <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-8'>

        <div className='rounded-3xl border border-cyan-400/20 bg-white/[0.04] p-8 backdrop-blur-2xl'>

          <h2 className='text-slate-400 text-lg mb-3'>
            ATS Score
          </h2>

          <div className='flex items-end gap-2'>

            <div className='text-7xl font-black text-cyan-400'>
              {data?.atsScore}
            </div>

            <span className='text-3xl text-cyan-300 mb-2'>
              %
            </span>

          </div>

        </div>

        <div className='rounded-3xl border border-blue-400/20 bg-white/[0.04] p-8 backdrop-blur-2xl'>

          <h2 className='text-slate-400 text-lg mb-3'>
            Match Percentage
          </h2>

          <div className='text-7xl font-black text-blue-400'>
            {data?.matchPercentage}%
          </div>

        </div>

        <div className='rounded-3xl border border-purple-400/20 bg-white/[0.04] p-8 backdrop-blur-2xl'>

          <h2 className='text-slate-400 text-lg mb-3'>
            Missing Skills
          </h2>

          <div className='text-7xl font-black text-purple-400'>
            {data?.missingKeywords?.length}
          </div>

        </div>

      </div>

      {/* Verdict Section */}
      <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mb-10'>

        <div className='rounded-3xl border border-green-400/20 bg-green-500/10 p-8'>

          <h2 className='text-green-300 text-lg mb-3'>
            Interview Chance
          </h2>

          <div className='text-5xl font-black text-green-400'>
            {data?.interviewChance}
          </div>

        </div>

        <div className='rounded-3xl border border-cyan-400/20 bg-cyan-500/10 p-8'>

          <h2 className='text-cyan-300 text-lg mb-3'>
            Verdict
          </h2>

          <div className='text-5xl font-black text-cyan-400'>
            {data?.verdict}
          </div>

        </div>

      </div>

      {/* AI Suggestions */}
      <div className='rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-2xl'>

        <h2 className='text-3xl font-bold mb-8'>
          AI Suggestions
        </h2>

        <div className='flex flex-col gap-6'>

          {/* Strengths */}
          <div className='rounded-2xl bg-green-500/10 border border-green-400/20 p-6'>

            <h3 className='text-green-300 font-bold text-xl mb-4'>
              Strengths
            </h3>

            <div className='space-y-3'>

              {
                data?.strengths?.map((item, index) => (
                  <p
                    key={index}
                    className='text-slate-300'
                  >
                    • {item}
                  </p>
                ))
              }

            </div>

          </div>

          {/* Suggestions */}
          <div className='rounded-2xl bg-yellow-500/10 border border-yellow-400/20 p-6'>

            <h3 className='text-yellow-300 font-bold text-xl mb-4'>
              Improvement Suggestions
            </h3>

            <div className='space-y-3'>

              {
                data?.suggestions?.map((item, index) => (
                  <p
                    key={index}
                    className='text-slate-300'
                  >
                    • {item}
                  </p>
                ))
              }

            </div>

          </div>

          {/* Missing Keywords */}
          <div className='rounded-2xl bg-red-500/10 border border-red-400/20 p-6'>

            <h3 className='text-red-300 font-bold text-xl mb-4'>
              Missing Keywords
            </h3>

            <div className='space-y-3'>

              {
                data?.missingKeywords?.map((item, index) => (
                  <p
                    key={index}
                    className='text-slate-300'
                  >
                    • {item}
                  </p>
                ))
              }

            </div>

          </div>

        </div>

      </div>

      {/* Recruiter Feedback */}
      <div className='mt-10 rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-2xl'>

        <h2 className='text-3xl font-bold mb-6'>
          Recruiter Feedback
        </h2>

        <p className='text-slate-300 leading-8'>
          {data?.recruiterFeedback}
        </p>

      </div>

      {/* Summary */}
      <div className='grid grid-cols-2 md:grid-cols-4 gap-5 mt-10 mb-10'>

        <div className='rounded-2xl bg-white/[0.04] p-5'>

          <h3 className='text-slate-400'>
            Strengths
          </h3>

          <p className='text-4xl font-black text-green-400 mt-2'>
            {data?.strengths?.length}
          </p>

        </div>

        <div className='rounded-2xl bg-white/[0.04] p-5'>

          <h3 className='text-slate-400'>
            Suggestions
          </h3>

          <p className='text-4xl font-black text-yellow-400 mt-2'>
            {data?.suggestions?.length}
          </p>

        </div>

        <div className='rounded-2xl bg-white/[0.04] p-5'>

          <h3 className='text-slate-400'>
            Missing Skills
          </h3>

          <p className='text-4xl font-black text-red-400 mt-2'>
            {data?.missingKeywords?.length}
          </p>

        </div>

        <div className='rounded-2xl bg-white/[0.04] p-5'>

          <h3 className='text-slate-400'>
            Match Rate
          </h3>

          <p className='text-4xl font-black text-cyan-400 mt-2'>
            {data?.matchPercentage}%
          </p>

        </div>

      </div>

    </div>
  )
}