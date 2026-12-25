// Same background art as the hack-night dashboard (purduehackers/hack-night-dashboard).
import { Dithering } from '@paper-design/shaders-react'

// speed 0 draws one still frame and stops the render loop, so visitors who asked for less motion get a still background
// and nothing keeps the GPU busy (a page with an animating shader costs a core or more even when nothing else moves).
const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function DitheredSoup({ fgColor = '#7e3cff' }: { fgColor?: string }) {
  return <Dithering className="absolute inset-0" width="100%" height="100%" colorBack="#000000" colorFront={fgColor} shape="warp" type="4x4" size={2} speed={reduceMotion() ? 0 : 0.04} scale={1} />
}
