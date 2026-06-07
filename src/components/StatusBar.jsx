import React from 'react'

export default function StatusBar({ status, ticker }) {
  if (status === 'idle') return null

  const steps = [
    { key: 'fetching',  label: 'FETCHING NEWS' },
    { key: 'analyzing', label: 'AI ANALYSIS' },
    { key: 'done',      label: 'COMPLETE' },
  ]

  const currentIdx = steps.findIndex((s) => s.key === status)
  if (currentIdx === -1) return null

  return (
    <div style={styles.wrapper}>
      <div style={styles.ticker}>
        <span style={styles.tickerLabel}>ANALYZING</span>
        <span style={styles.tickerVal}>${ticker}</span>
      </div>

      <div style={styles.steps}>
        {steps.map((step, i) => {
          const isDone    = i < currentIdx
          const isActive  = i === currentIdx
          const isPending = i > currentIdx

          return (
            <React.Fragment key={step.key}>
              <div style={styles.step}>
                <div style={{
                  ...styles.dot,
                  background: isDone ? '#00ff88' : isActive ? '#00ff88' : '#1e2832',
                  boxShadow: isActive ? '0 0 10px rgba(0,255,136,0.6)' : 'none',
                  animation: isActive ? 'pulse-green 1.5s ease-in-out infinite' : 'none',
                }} />
                <span style={{
                  ...styles.stepLabel,
                  color: isDone ? '#00ff88' : isActive ? '#e8f0f8' : '#2a3a4a',
                }}>
                  {step.label}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div style={{
                  ...styles.connector,
                  background: isDone ? '#00ff88' : '#1e2832',
                }} />
              )}
            </React.Fragment>
          )
        })}
      </div>

      {status !== 'done' && (
        <div style={styles.spinner}>
          <div style={styles.spinnerDot} />
        </div>
      )}
    </div>
  )
}

const styles = {
  wrapper: {
    background: '#0f1318',
    border: '1px solid #1e2832',
    borderRadius: '6px',
    padding: '20px 24px',
    display: 'flex',
    alignItems: 'center',
    gap: '24px',
    flexWrap: 'wrap',
  },
  ticker: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  tickerLabel: {
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: '9px',
    color: '#3a5066',
    letterSpacing: '2px',
  },
  tickerVal: {
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: '20px',
    fontWeight: '600',
    color: '#e8f0f8',
    letterSpacing: '2px',
  },
  steps: {
    display: 'flex',
    alignItems: 'center',
    gap: '0',
    flex: 1,
  },
  step: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  dot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    flexShrink: 0,
    transition: 'all 0.3s',
  },
  stepLabel: {
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: '10px',
    letterSpacing: '1.5px',
    transition: 'color 0.3s',
    whiteSpace: 'nowrap',
  },
  connector: {
    height: '1px',
    width: '32px',
    margin: '0 12px',
    transition: 'background 0.3s',
  },
  spinner: {
    display: 'flex',
    alignItems: 'center',
    marginLeft: 'auto',
  },
  spinnerDot: {
    width: '18px',
    height: '18px',
    border: '2px solid #1e2832',
    borderTop: '2px solid #00ff88',
    borderRadius: '50%',
    animation: 'spin 0.8s linear infinite',
  },
}
