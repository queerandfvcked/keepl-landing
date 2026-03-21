import { useEffect } from 'react'
import { Analytics } from '@vercel/analytics/react'

const VercelAnalytics = () => {
  useEffect(() => {
    // Analytics will be automatically initialized
  }, [])

  return <Analytics />
}

export default VercelAnalytics
