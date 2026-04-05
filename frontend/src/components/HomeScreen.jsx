import React from 'react'

export default function HomeScreen({ onSelectPerson, onSelectCloth }) {
  return (
    <div className="fade-in flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-slate-50 via-white to-violet-50 px-4 py-8">
      {/* Logo / Header */}
      <div className="mb-10 text-center">
        <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 shadow-lg shadow-violet-200">
          <span className="text-4xl">✨</span>
        </div>
        <h1 className="text-3xl font-bold text-slate-800">Virtual Try-On</h1>
        <p className="mt-2 text-base text-slate-500">See how clothes look before buying</p>
      </div>

      {/* Action Cards */}
      <div className="flex w-full max-w-sm flex-col gap-5">
        {/* Take Photo / Upload Person */}
        <button
          id="btn-take-photo"
          onClick={onSelectPerson}
          className="tap-scale group flex items-center gap-5 rounded-2xl border border-slate-100 bg-white p-6 shadow-lg shadow-slate-100 transition-all duration-200 hover:shadow-xl hover:shadow-violet-100 hover:-translate-y-0.5 active:shadow-md"
        >
          <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-violet-700 shadow-md shadow-violet-200 transition-transform duration-200 group-hover:scale-105">
            <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <div className="text-left">
            <p className="text-lg font-semibold text-slate-800">Take Photo</p>
            <p className="text-sm text-slate-500">Upload customer photo</p>
          </div>
          <svg className="ml-auto h-5 w-5 text-slate-300 transition-colors group-hover:text-violet-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Select Cloth */}
        <button
          id="btn-select-cloth"
          onClick={onSelectCloth}
          className="tap-scale group flex items-center gap-5 rounded-2xl border border-slate-100 bg-white p-6 shadow-lg shadow-slate-100 transition-all duration-200 hover:shadow-xl hover:shadow-indigo-100 hover:-translate-y-0.5 active:shadow-md"
        >
          <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-700 shadow-md shadow-indigo-200 transition-transform duration-200 group-hover:scale-105">
            <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
            </svg>
          </div>
          <div className="text-left">
            <p className="text-lg font-semibold text-slate-800">Select Cloth</p>
            <p className="text-sm text-slate-500">Upload clothing image</p>
          </div>
          <svg className="ml-auto h-5 w-5 text-slate-300 transition-colors group-hover:text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Footer hint */}
      <p className="mt-10 text-center text-xs text-slate-400">
        Upload both images to start the virtual try-on
      </p>
    </div>
  )
}
