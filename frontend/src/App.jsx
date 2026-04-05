import React, { useState, useCallback } from 'react'
import HomeScreen from './components/HomeScreen'
import ImageUpload from './components/ImageUpload'
import TryOnResult from './components/TryOnResult'
import LoadingSpinner from './components/LoadingSpinner'

const API_BASE = 'http://localhost:8000'

// Screens: 'home' | 'upload' | 'result'
export default function App() {
  const [screen, setScreen] = useState('home')
  const [personImage, setPersonImage] = useState(null)
  const [clothImage, setClothImage] = useState(null)
  const [resultUrl, setResultUrl] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const isReady = personImage && clothImage

  const handleStartOver = useCallback(() => {
    setScreen('home')
    setPersonImage(null)
    setClothImage(null)
    setResultUrl(null)
    setError(null)
  }, [])

  const handleGoToUpload = useCallback(() => {
    setScreen('upload')
  }, [])

  const handleTryOn = useCallback(async () => {
    if (!personImage || !clothImage) return

    setLoading(true)
    setError(null)

    try {
      const formData = new FormData()
      formData.append('person', personImage)
      formData.append('cloth', clothImage)

      // Simulate a realistic delay (3-5 seconds)
      const delay = 3000 + Math.random() * 2000
      const [response] = await Promise.all([
        fetch(`${API_BASE}/tryon`, {
          method: 'POST',
          body: formData,
        }),
        new Promise((resolve) => setTimeout(resolve, delay)),
      ])

      if (!response.ok) {
        throw new Error('Something went wrong. Please try again.')
      }

      const data = await response.json()
      setResultUrl(data.result_url)
      setScreen('result')
    } catch (err) {
      setError(err.message || 'Failed to connect to server. Make sure the backend is running.')
    } finally {
      setLoading(false)
    }
  }, [personImage, clothImage])

  const handleTryAnother = useCallback(async () => {
    // Re-submit the same images for a different random result
    if (!personImage || !clothImage) {
      setScreen('upload')
      return
    }
    await handleTryOn()
  }, [personImage, clothImage, handleTryOn])

  return (
    <>
      {loading && <LoadingSpinner />}

      {/* Error toast */}
      {error && (
        <div className="fixed left-4 right-4 top-4 z-40 mx-auto max-w-md fade-in">
          <div className="flex items-center gap-3 rounded-2xl border border-red-100 bg-red-50 p-4 shadow-lg">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-red-100">
              <svg className="h-5 w-5 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-red-800">{error}</p>
            </div>
            <button
              onClick={() => setError(null)}
              className="flex-shrink-0 text-red-400 hover:text-red-600"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {screen === 'home' && (
        <HomeScreen
          onSelectPerson={handleGoToUpload}
          onSelectCloth={handleGoToUpload}
        />
      )}

      {screen === 'upload' && (
        <ImageUpload
          personImage={personImage}
          clothImage={clothImage}
          onPersonUpload={setPersonImage}
          onClothUpload={setClothImage}
          onTryOn={handleTryOn}
          onStartOver={handleStartOver}
          isReady={isReady}
        />
      )}

      {screen === 'result' && (
        <TryOnResult
          resultUrl={resultUrl}
          onTryAnother={handleTryAnother}
          onStartOver={handleStartOver}
        />
      )}
    </>
  )
}
