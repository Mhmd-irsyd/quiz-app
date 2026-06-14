// src/hooks/useTimer.js
import { useState, useEffect, useRef, useCallback } from 'react'

export function useTimer(initialSeconds, onExpire, autoStart = true) {
  const [timeLeft, setTimeLeft] = useState(initialSeconds)
  const [isRunning, setIsRunning] = useState(autoStart)
  const onExpireRef = useRef(onExpire)
  const hasExpiredRef = useRef(false)

  // keep latest callback without retriggering the interval
  useEffect(() => {
    onExpireRef.current = onExpire
  }, [onExpire])

  // sync running state when autoStart changes (e.g. status becomes 'active')
  useEffect(() => {
    setIsRunning(autoStart)
  }, [autoStart])

  // sync when initialSeconds changes (start / resume)
  useEffect(() => {
    setTimeLeft(initialSeconds)
    hasExpiredRef.current = false
  }, [initialSeconds])

  // Single interval — does NOT depend on timeLeft
  useEffect(() => {
    if (!isRunning) return

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (!hasExpiredRef.current) {
            hasExpiredRef.current = true
            // defer so we're not calling setState inside setState
            setTimeout(() => onExpireRef.current?.(), 0)
          }
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [isRunning]) // <-- timeLeft removed from deps

  const pause = useCallback(() => setIsRunning(false), [])
  const resume = useCallback(() => setIsRunning(true), [])

  return { timeLeft, isRunning, pause, resume }
}

export function formatTime(totalSeconds) {
  const safe = Math.max(0, Math.floor(totalSeconds))
  const minutes = Math.floor(safe / 60)
  const seconds = safe % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}