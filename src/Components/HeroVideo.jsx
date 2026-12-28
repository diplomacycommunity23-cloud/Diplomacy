import { useEffect, useRef } from 'react'
import video from '../media/baku-night.mp4'
import poster from '../media/baku-night.jpg'
import { reducedMotion } from '../motion'

export default function HeroVideo() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    // React does not write the muted attribute, and phones only autoplay muted video.
    el.muted = true
    if (!reducedMotion()) el.play().catch(() => {})
  }, [])

  return (
    <video
      ref={ref} src={video} poster={poster} muted loop playsInline preload="auto"
      aria-hidden="true" tabIndex={-1} data-parallax="0.28"
    />
  )
}
