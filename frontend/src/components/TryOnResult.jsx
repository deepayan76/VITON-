import React from 'react'

const API_BASE = 'http://localhost:8000'

export default function TryOnResult({ resultUrl, onTryAnother, onStartOver }) {
  const fullUrl = resultUrl?.startsWith('http') ? resultUrl : `${API_BASE}${resultUrl}`

  return (
    <div className="fade-in flex min-h-screen flex-col items-center bg-gradient-to-br from-slate-50 via-white to-violet-50 px-4 py-6">
      {/* Header */}
      <div className="mb-6 w-full max-w-md text-center">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100">
          <svg className="h-6 w-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-slate-800">Here's Your Look!</h2>
        <p className="mt-1 text-sm text-slate-500">See how the outfit looks on the customer</p>
      </div>

      {/* Result Image */}
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-xl shadow-slate-200/50">
        <div className="relative">
          <img
            src={fullUrl}
            alt="Try-on result"
            className="w-full object-cover"
            style={{ maxHeight: '500px' }}
          />
          <div className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-violet-700 shadow-sm backdrop-blur-sm">
            ✨ AI Generated
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-6 flex w-full max-w-md flex-col gap-3">
        <button
          id="btn-try-another"
          onClick={onTryAnother}
          className="tap-scale flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-4 text-base font-semibold text-white shadow-lg shadow-violet-200 transition-all duration-200 hover:shadow-xl hover:shadow-violet-300 hover:-translate-y-0.5"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Try Another Look
        </button>

        <button
          id="btn-start-over"
          onClick={onStartOver}
          className="tap-scale flex items-center justify-center gap-2 rounded-2xl border-2 border-slate-200 bg-white px-6 py-4 text-base font-semibold text-slate-700 transition-all duration-200 hover:border-slate-300 hover:bg-slate-50"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          Start Over
        </button>
      </div>

      {/* Footer */}
      <p className="mt-8 text-center text-xs text-slate-400">
        Results are AI-generated previews
      </p>
    </div>
  )
}
