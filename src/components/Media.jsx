import { useState } from 'react'
import { getMedia } from '../lib/media'
import useReducedMotion from '../lib/useReducedMotion'

// Shows the file called `name` from src/media, or a labelled placeholder until it exists.
// `loop` is for silent clips. Without it, a video gets normal controls and sound.
export default function Media({ name, label, className = '', loop = false }) {
  const reduced = useReducedMotion()
  const [tall, setTall] = useState(false)
  const file = getMedia(name)

  if (!file) {
    return (
      <div className={`media placeholder ${className}`}>
        <span>{label}</span>
      </div>
    )
  }

  // Tall files, like phone screenshots, are shown whole in wide spots instead of cropped.
  const classes = `media ${tall && !className.includes('portrait') ? 'whole' : ''} ${className}`

  if (!file.isVideo) {
    return <img className={classes} src={file.url} alt={label} onLoad={(event) => setTall(event.target.naturalHeight > event.target.naturalWidth)} />
  }
  const autoPlay = loop && !reduced
  return (
    <video
      key={String(autoPlay)}
      className={classes}
      src={file.url}
      aria-label={label}
      autoPlay={autoPlay}
      muted={loop}
      loop={loop}
      controls
      playsInline
      preload="metadata"
      onLoadedMetadata={(event) => setTall(event.target.videoHeight > event.target.videoWidth)}
    />
  )
}
