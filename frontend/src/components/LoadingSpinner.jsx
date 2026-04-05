import React from 'react'

export default function LoadingSpinner() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-sm">
      <div className="fade-in flex flex-col items-center gap-6 rounded-3xl bg-white px-10 py-12 shadow-2xl">
        {/* Animated rings */}
        <div className="relative h-20 w-20">
          <div className="absolute inset-0 rounded-full border-4 border-violet-100"></div>
          <div className="spin absolute inset-0 rounded-full border-4 border-transparent border-t-violet-600"></div>
          <div className="spin absolute inset-2 rounded-full border-4 border-transparent border-t-indigo-500" style={{ animationDirection: 'reverse', animationDuration: '0.8s' }}></div>
        </div>

        {/* Text */}
        <div className="text-center">
          <p className="text-lg font-semibold text-slate-800">Creating your look...</p>
          <p className="pulse-text mt-1 text-sm text-slate-500">This will take a moment</p>
        </div>

        {/* Progress dots */}
        <div className="flex gap-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-2.5 w-2.5 rounded-full bg-violet-500"
              style={{
                animation: 'pulseText 1.2s ease-in-out infinite',
                animationDelay: `${i * 0.3}s`,
              }}
            ></div>
          ))}
        </div>
      </div>
    </div>
  )
}
