'use client'

import { useEffect, useRef, useState } from 'react'

const photoUrl = '/pfp.jpg'

export function ProfilePhoto({ className }: { className: string }) {
  const [failed, setFailed] = useState(false)
  const imageRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    const image = imageRef.current
    if (image?.complete && image.naturalWidth === 0) setFailed(true)
  }, [])

  return (
    <div className={`profile-photo ${className}`}>
      {!failed ? (
        <img
          ref={imageRef}
          src={photoUrl}
          alt="Jack Bingen, economics and data science student at UNC Chapel Hill"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="photo-fallback" role="img" aria-label="Jack Bingen">JB</div>
      )}
    </div>
  )
}
