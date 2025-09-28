import { useState, useEffect, useCallback } from 'react'

export function useAnimation() {
  const [isDancing, setIsDancing] = useState(false)
  const [animationSpeed, setAnimationSpeed] = useState(1)
  const [isAutoMode, setIsAutoMode] = useState(false)

  const toggleDancing = useCallback(() => {
    setIsDancing(prev => !prev)
  }, [])

  const startDancing = useCallback(() => {
    setIsDancing(true)
  }, [])

  const stopDancing = useCallback(() => {
    setIsDancing(false)
  }, [])

  const changeSpeed = useCallback((speed) => {
    setAnimationSpeed(speed)
  }, [])

  const toggleAutoMode = useCallback(() => {
    setIsAutoMode(prev => !prev)
  }, [])

  useEffect(() => {
    let interval

    if (isAutoMode) {
      interval = setInterval(() => {
        setIsDancing(prev => !prev)
      }, 5000)
    }

    return () => {
      if (interval) {
        clearInterval(interval)
      }
    }
  }, [isAutoMode])

  useEffect(() => {
    const handleKeyPress = (event) => {
      if (event.code === 'Space') {
        event.preventDefault()
        toggleDancing()
      }
      if (event.code === 'KeyA') {
        event.preventDefault()
        toggleAutoMode()
      }
    }

    window.addEventListener('keydown', handleKeyPress)

    return () => {
      window.removeEventListener('keydown', handleKeyPress)
    }
  }, [toggleDancing, toggleAutoMode])

  return {
    isDancing,
    animationSpeed,
    isAutoMode,
    toggleDancing,
    startDancing,
    stopDancing,
    changeSpeed,
    toggleAutoMode
  }
}