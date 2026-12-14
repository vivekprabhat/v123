import { useState } from 'react'

// Shows the image; if the file is missing, shows a clean initials placeholder instead of a broken icon
export default function Photo({ src, alt, className = '', initials = 'VPG' }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <div className={`ph ${className}`} role="img" aria-label={alt}>{initials}</div>
  return <img className={className} src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />
}
