import { useState, useCallback } from 'react'
import SnapDOM from '@zumer/snapdom'
import { domToPng } from 'modern-screenshot'

export function useScreenshot(targetRef) {
  const [snapdomImage, setSnapdomImage] = useState(null)
  const [modernImage, setModernImage] = useState(null)
  const [isCapturing, setIsCapturing] = useState(false)
  const [captureTime, setCaptureTime] = useState({ snapdom: 0, modern: 0 })
  const [error, setError] = useState(null)

  const clearImages = useCallback(() => {
    setSnapdomImage(null)
    setModernImage(null)
    setCaptureTime({ snapdom: 0, modern: 0 })
    setError(null)
  }, [])

  const captureWithSnapDOM = useCallback(async () => {
    if (!targetRef.current || isCapturing) return
    setIsCapturing(true)
    setError(null)

    const target = targetRef.current
    const startTime = performance.now()

    return new Promise((resolve) => {
      requestAnimationFrame(async () => {
        try {
          const img = await SnapDOM.toPng(target, {
            scale: 1,
            quality: 0.9,
            fast: true,
          })

          if (img && img.src) {
            setSnapdomImage(img.src)
            setCaptureTime(prev => ({ ...prev, snapdom: performance.now() - startTime }))
          } else {
            throw new Error('Screenshot returned invalid result')
          }
        } catch (err) {
          console.error('SnapDOM capture failed:', err)
          setError({ type: 'snapdom', message: err.message })
        } finally {
          setIsCapturing(false)
          resolve()
        }
      })
    })
  }, [targetRef, isCapturing])

  const captureWithModern = useCallback(async () => {
    if (!targetRef.current || isCapturing) return
    setIsCapturing(true)
    setError(null)

    const target = targetRef.current
    const startTime = performance.now()

    return new Promise((resolve) => {
      requestAnimationFrame(async () => {
        try {
          const dataUrl = await domToPng(target, {
            scale: 1,
            quality: 0.9,
          })
          setModernImage(dataUrl)
          setCaptureTime(prev => ({ ...prev, modern: performance.now() - startTime }))
        } catch (err) {
          console.error('modern-screenshot capture failed:', err)
          setError({ type: 'modern', message: err.message })
        } finally {
          setIsCapturing(false)
          resolve()
        }
      })
    })
  }, [targetRef, isCapturing])

  const captureAll = useCallback(async () => {
    if (isCapturing) return
    await captureWithSnapDOM()
    await captureWithModern()
  }, [isCapturing, captureWithSnapDOM, captureWithModern])

  return {
    snapdomImage,
    modernImage,
    isCapturing,
    captureTime,
    error,
    captureWithSnapDOM,
    captureWithModern,
    captureAll,
    clearImages,
  }
}
