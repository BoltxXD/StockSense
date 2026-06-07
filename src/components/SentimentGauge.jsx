import React from 'react'

/**
 * Visual sentiment gauge — terminal-style arc meter.
 */
export default function SentimentGauge({ score, label }) {
  // score: -100 to 100
  const normalized = (score + 100) / 200  // 0 to 1

  const getColor = () => {
    if (label === 'BULLISH')  return '#00ff88'
    if (label === 'BEARISH')  return '#ff4466'
    return '#ffcc00'
  }

  const getLabelStyle = () => {
    if (label === 'BULLISH')  return { color: '#00ff88', textShadow: '0 0 20px rgba(0,255,136,0.5)' }
    if (label === 'BEARISH')  return { color: '#ff4466', textShadow: '0 0 20px rgba(255,68,102,0.5)' }
    return { color: '#ffcc00', textShadow: '0 0 20px rgba(255,204,0,0.5)' }
  }

  const color = getColor()

  // SVG arc parameters
  const cx = 100, cy = 90, r = 70
  const startAngle = -180, endAngle = 0
  const toRad = (deg) => (deg * Math.PI) / 180

  const arcPath = (start, end, radius) => {
    const s = { x: cx + radius * Math.cos(toRad(start)), y: cy + radius * Math.sin(toRad(start)) }
    const e = { x: cx + radius * Math.cos(toRad(end)),   y: cy + radius * Math.sin(toRad(end))   }
    const large = end - start > 180 ? 1 : 0
    return `M ${s.x} ${s.y} A ${radius} ${radius} 0 ${large} 1 ${e.x} ${e.y}`
  }

  const fillEnd = startAngle + normalized * (endAngle - startAngle)
  const needleAngle = toRad(startAngle + normalized * 180)
  const needleX = cx + 58 * Math.cos(needleAngle)
  const needleY = cy + 58 * Math.sin(needleAngle)

  return (
    <div style={styles.wrapper}>
      <svg viewBox="0 0 200 110" style={styles.svg}>
        {/* Background track */}
        <path
          d={arcPath(-180, 0, r)}
          fill="none"
          stroke="#1e2832"
          strokeWidth="12"
          strokeLinecap="round"
        />
        {/* Filled arc */}
        <path
          d={arcPath(-180, fillEnd, r)}
          fill="none"
          stroke={color}
          strokeWidth="12"
          strokeLinecap="round"
          style={{ filter: `drop-shadow(0 0 6px ${color}80)` }}
        />
        {/* Zone labels */}
        <text x="20" y="105" style={{ fontFamily: 'IBM Plex Mono', fontSize: '9px', fill: '#ff4466', letterSpacing: '0.5px' }}>BEAR</text>
        <text x="82" y="20"  style={{ fontFamily: 'IBM Plex Mono', fontSize: '9px', fill: '#ffcc00', letterSpacing: '0.5px', textAnchor: 'middle' }}>NEUT</text>
        <text x="170" y="105" style={{ fontFamily: 'IBM Plex Mono', fontSize: '9px', fill: '#00ff88', letterSpacing: '0.5px', textAnchor: 'end' }}>BULL</text>
        {/* Needle */}
        <line
          x1={cx} y1={cy}
          x2={needleX} y2={needleY}
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          style={{ filter: `drop-shadow(0 0 4px ${color})` }}
        />
        <circle cx={cx} cy={cy} r="4" fill={color} style={{ filter: `drop-shadow(0 0 6px ${color})` }} />
        {/* Score */}
        <text
          x={cx} y={cy + 30}
          style={{
            fontFamily: 'IBM Plex Mono',
            fontSize: '22px',
            fontWeight: '600',
            fill: color,
            textAnchor: 'middle',
            filter: `drop-shadow(0 0 8px ${color}80)`,
          }}
        >
          {score > 0 ? '+' : ''}{score}
        </text>
      </svg>

      <div style={{ ...styles.label, ...getLabelStyle() }}>
        {label === 'BULLISH' && '▲ '}
        {label === 'BEARISH' && '▼ '}
        {label === 'NEUTRAL' && '◆ '}
        {label}
      </div>
    </div>
  )
}

const styles = {
  wrapper: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '8px',
  },
  svg: {
    width: '100%',
    maxWidth: '240px',
  },
  label: {
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: '20px',
    fontWeight: '600',
    letterSpacing: '4px',
  },
}
