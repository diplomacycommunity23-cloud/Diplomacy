import { useEffect, useRef, useState } from 'react'
import { stakeholders } from '../content'

// The community emblem as a diagram: the globe holds the people we serve,
// and the nodes on its ring are the other stakeholders.
const R = 170
const RING = 236
const CX = 600
const CY = 290
const angles = { left: [215, 180, 145], right: [-35, 0, 35] }
const at = (deg, r) => [CX + r * Math.cos((deg * Math.PI) / 180), CY + r * Math.sin((deg * Math.PI) / 180)]
const nodes = ['left', 'right'].flatMap((side) =>
  stakeholders[side].map((label, i) => ({ side, label, deg: angles[side][i] })))
const smallDots = Array.from({ length: 36 }, (_, i) => i * 10).filter((d) => !nodes.some((n) => Math.abs(((n.deg - d + 540) % 360) - 180) < 9))
const parallels = [-0.62, -0.22, 0.22, 0.62]
const MERIDIANS = 5

export default function StakeholderGlobe() {
  const svg = useRef(null)
  const [active, setActive] = useState(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const lines = [...svg.current.querySelectorAll('.meridian')]
    let raf = 0
    const draw = (t) => {
      lines.forEach((line, i) => {
        // One half of each meridian: signed rx turns it from the left limb to the right limb.
        const phase = ((t / 26000 + i / MERIDIANS) % 1) * Math.PI
        line.setAttribute('d', meridian(-Math.cos(phase) * R))
      })
      raf = requestAnimationFrame(draw)
    }
    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf)
      if (entry.isIntersecting) raf = requestAnimationFrame(draw)
    })
    io.observe(svg.current)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [])

  return (
    <div className="stake">
      <svg ref={svg} viewBox="0 0 1200 580" aria-hidden="true">
        <circle className="ring" cx={CX} cy={CY} r={RING} />
        {smallDots.map((d) => { const [x, y] = at(d, RING); return <circle key={d} className="dot" cx={x} cy={y} r={d % 20 ? 3 : 5} /> })}
        <circle className="globe" cx={CX} cy={CY} r={R} />
        {parallels.map((p) => {
          const half = R * Math.sqrt(1 - p * p)
          return <path key={p} className="line" d={`M${CX - half} ${CY + p * R}H${CX + half}`} />
        })}
        {Array.from({ length: MERIDIANS }, (_, i) => (
          <path key={i} className="line meridian" d={meridian(-Math.cos((i / MERIDIANS) * Math.PI + 0.3) * R)} />
        ))}
        {nodes.map((n) => {
          const [x, y] = at(n.deg, RING)
          const [gx, gy] = at(n.deg, R)
          const dir = n.side === 'left' ? -1 : 1
          return (
            <g
              key={n.label}
              className={`node${active === n.label ? ' is-on' : ''}`}
              onPointerEnter={() => setActive(n.label)}
              onPointerLeave={() => setActive(null)}
            >
              <path d={`M${gx} ${gy}L${x} ${y}`} />
              <circle cx={x} cy={y} r="11" />
              <text x={x + dir * 26} y={y + 7} textAnchor={dir < 0 ? 'end' : 'start'}>{n.label}</text>
              <rect x={dir < 0 ? x - 330 : x - 14} y={y - 24} width="344" height="48" fill="transparent" />
            </g>
          )
        })}
        <text className="people" x={CX} y={CY - 38}>People</text>
        {stakeholders.people.map((p, i) => <text key={p} className="person" x={CX} y={CY + 2 + i * 27}>{p}</text>)}
      </svg>
      <div className="stake-lists">
        <div>
          <h3>Organizations and society</h3>
          <ul>{nodes.map((n) => <li key={n.label}>{n.label}</li>)}</ul>
        </div>
      </div>
      <p className="sr-only">People: {stakeholders.people.join(', ')}.</p>
    </div>
  )
}

function meridian(rx) {
  return `M${CX} ${CY - R}A${Math.abs(rx).toFixed(2)} ${R} 0 0 ${rx > 0 ? 1 : 0} ${CX} ${CY + R}`
}
