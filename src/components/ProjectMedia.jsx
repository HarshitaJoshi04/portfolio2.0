import { useEffect, useState } from 'react'
import { hasProjectValue } from '../data/projects.js'

export default function ProjectMedia({ media = {}, number = '01', label = 'Project preview', className = '' }) {
  const [failed, setFailed] = useState(false)
  const video = hasProjectValue(media.video) ? media.video : ''
  const image = hasProjectValue(media.image) ? media.image : ''
  const poster = hasProjectValue(media.poster) ? media.poster : image || undefined

  useEffect(() => setFailed(false), [media.image, media.video, media.poster])

  return (
    <div className={`project-media ${className}`}>
      {video && !failed ? (
        <video className="project-media-asset" src={video} poster={poster} autoPlay muted loop playsInline onError={() => setFailed(true)} aria-label={label} />
      ) : image && !failed ? (
        <img className="project-media-asset" src={image} alt={label} loading="lazy" draggable="false" onError={() => setFailed(true)} />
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
