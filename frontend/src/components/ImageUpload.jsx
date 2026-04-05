import React, { useRef } from 'react'

export default function ImageUpload({
  personImage,
  clothImage,
  onPersonUpload,
  onClothUpload,
  onTryOn,
  onStartOver,
  isReady,
}) {
  const personInputRef = useRef(null)
  const clothInputRef = useRef(null)

  const handlePersonChange = (e) => {
    const file = e.target.files[0]
    if (file) onPersonUpload(file)
  }

  const handleClothChange = (e) => {
    const file = e.target.files[0]
    if (file) onClothUpload(file)
  }

  return (
    <div className="fade-in flex min-h-screen flex-col items-center bg-gradient-to-br from-slate-50 via-white to-violet-50 px-4 py-6">
      {/* Header */}
      <div className="mb-6 w-full max-w-md">
        <button
          onClick={onStartOver}
          className="flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-violet-600"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </button>
        <h2 className="mt-3 text-2xl font-bold text-slate-800">Upload Images</h2>
        <p className="mt-1 text-sm text-slate-500">Add customer photo and clothing to try on</p>
      </div>

      <div className="flex w-full max-w-md flex-col gap-5">
        {/* Person Photo Upload */}
        <div
          onClick={() => personInputRef.current?.click()}
          className="tap-scale group cursor-pointer overflow-hidden rounded-2xl border-2 border-dashed border-slate-200 bg-white transition-all duration-200 hover:border-violet-400 hover:shadow-lg hover:shadow-violet-50"
        >
          <input
            ref={personInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handlePersonChange}
            className="hidden"
            id="input-person-photo"
          />
          {personImage ? (
            <div className="relative">
              <img
                src={URL.createObjectURL(personImage)}
                alt="Customer"
                className="h-52 w-full object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                <p className="text-sm font-medium text-white">📸 Customer Photo</p>
                <p className="text-xs text-white/70">Tap to change</p>
              </div>
              <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 shadow-md">
                <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-10">
              <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-xl bg-violet-50 text-violet-500 transition-colors group-hover:bg-violet-100">
                <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <p className="text-sm font-semibold text-slate-700">Upload Customer Photo</p>
              <p className="mt-1 text-xs text-slate-400">Take a photo or choose from gallery</p>
            </div>
          )}
        </div>

        {/* Clothing Image Upload */}
        <div
          onClick={() => clothInputRef.current?.click()}
          className="tap-scale group cursor-pointer overflow-hidden rounded-2xl border-2 border-dashed border-slate-200 bg-white transition-all duration-200 hover:border-indigo-400 hover:shadow-lg hover:shadow-indigo-50"
        >
          <input
            ref={clothInputRef}
            type="file"
            accept="image/*"
            onChange={handleClothChange}
            className="hidden"
            id="input-cloth-image"
          />
          {clothImage ? (
            <div className="relative">
              <img
                src={URL.createObjectURL(clothImage)}
                alt="Clothing"
                className="h-52 w-full object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                <p className="text-sm font-medium text-white">👗 Clothing Image</p>
                <p className="text-xs text-white/70">Tap to change</p>
              </div>
              <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 shadow-md">
                <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-10">
              <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-50 text-indigo-500 transition-colors group-hover:bg-indigo-100">
                <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                </svg>
              </div>
              <p className="text-sm font-semibold text-slate-700">Upload Clothing Image</p>
              <p className="mt-1 text-xs text-slate-400">Select the clothing to try on</p>
            </div>
          )}
        </div>

        {/* Try This Button */}
        <button
          id="btn-try-on"
          onClick={onTryOn}
          disabled={!isReady}
          className={`tap-scale mt-2 flex items-center justify-center gap-3 rounded-2xl px-6 py-5 text-lg font-semibold shadow-lg transition-all duration-200
            ${isReady
              ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-violet-200 hover:shadow-xl hover:shadow-violet-300 hover:-translate-y-0.5 active:shadow-md'
              : 'cursor-not-allowed bg-slate-100 text-slate-400 shadow-none'
            }`}
        >
          <span className="text-2xl">✨</span>
          Try This
        </button>

        {!isReady && (
          <p className="text-center text-xs text-amber-600">
            ⚠️ Please upload both images to continue
          </p>
        )}
      </div>
    </div>
  )
}
