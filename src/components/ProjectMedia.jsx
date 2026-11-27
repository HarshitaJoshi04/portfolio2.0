import { useEffect, useState } from 'react'

function hasMediaPath(value) {
  return typeof value === 'string' && value.trim().length > 0 && !/^\[[^\]]+\]$/.test(value.trim())
}

export default function ProjectMedia({ media = {}, number = '01', label = 'Project preview', className = '' }) {
  const [failed, setFailed] = useState(false)
  useEffect(() => setFailed(false), [media.image, media.video, media.poster])
  const video = hasMediaPath(media.video) ? media.video : ''
  const image = hasMediaPath(media.image) ? media.image : ''
  const poster = hasMediaPath(media.poster) ? media.poster : undefined

  return (
    <div className={`project-media ${className}`}>
      {video && !failed ? (
        <video className="project-media-asset" src={video} poster={poster} autoPlay muted loop playsInline onError={() => setFailed(true)} aria-label={label} />
      ) : image && !failed ? (
        <img className="project-media-asset" src={image} alt={label} loading="lazy" onError={() => setFailed(true)} />
      ) : (
        <div className="project-media-fallback" role="img" aria-label={`${label} placeholder`}>
          <div className="fallback-grid" aria-hidden="true" />
          <span className="fallback-orbit fallback-orbit-one" aria-hidden="true" />
          <span className="fallback-orbit fallback-orbit-two" aria-hidden="true" />
          <span className="fallback-cross" aria-hidden="true">+</span>
          <span className="fallback-number">{number} <i>/ 05</i></span>
          <span className="fallback-caption">Visual study<br />awaiting image</span>
          <span className="fallback-mark" aria-hidden="true">H<span>J</span></span>
        </div>
      )}
    </div>
  )
}
