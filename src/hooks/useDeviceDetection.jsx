import { useState, useEffect } from 'react'

export function useDeviceDetection() {
  const [isMobileDevice, setIsMobileDevice] = useState(null)

  useEffect(() => {
    const checkMobile = () => window.innerWidth <= 768
    setIsMobileDevice(checkMobile())

    const handler = () => setIsMobileDevice(checkMobile())
    window.addEventListener('resize', handler)

    return () => window.removeEventListener('resize', handler)
  }, [])

  return { isMobileDevice }
}
