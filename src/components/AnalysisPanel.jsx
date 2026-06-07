import React from 'react'
import SentimentGauge from './SentimentGauge'
import { TrendingUp, TrendingDown, Minus, AlertTriangle, CheckCircle } from 'lucide-react'

export default function AnalysisPanel({ ticker, analysis }) {
  const { summary, sentimentScore, label, positiveFactors, negativeFactors, verdict } = analysis

  const labelColor = label === 'BULLISH' ? '#00ff88' : label === 'BEARISH' ? '#ff4466' : '#ffcc00'
  const labelBg = label === 'BULLISH' ? 'rgba(0,255,136,0.07)' : label === 'BEARISH' ? 'rgba(255,68,102,0.07)' : 'rgba(255,204,0,0.07)'

  return (
    <div style={styles.wrapper} className="animate-in">
      {/* Header */}
      <div style={styles.header}>
        <div>
          <div style={styles.tickerRow}>
            <span style={styles.tickerSymbol}>${ticker}</span>
            <span style={{ ...styles.labelBadge, color: labelColor, background: labelBg, borderColor: labelColor + '40' }}>
              {label === 'BULLISH' && <TrendingUp size={14} />}
              {label === 'BEARISH' && <TrendingDown size={14} />}
              {label === 'NEUTRAL' && <Minus size={14} />}
              {label}
            </span>
          </div>
          <div style={styles.subtitle}>AI SENTIMENT ANALYSIS</div>
        </div>
        <div style={styles.gaugeWrap}>
          <SentimentGauge score={sentimentScore} label={label} />
        </div>
      </div>

      {/* Divider */}
      <div style={styles.divider} />

      {/* Summary */}
      <div style={styles.section}>
        <div style={styles.sectionLabel}>▸ MARKET OVERVIEW</div>
        <p style={styles.summary}>{summary}</p>
      </div>

      {/* Factors grid */}
      <div style={styles.factorsGrid}>
        {/* Positive */}
        <div style={{ ...styles.factorBox, borderColor: '#00ff8830' }}>
          <div style={{ ...styles.factorHeader, color: '#00ff88' }}>
            <CheckCircle size={14} />
            BULLISH SIGNALS
          </div>
          <ul style={styles.factorList}>
            {(positiveFactors || []).map((f, i) => (
              <li key={i} style={styles.factorItem}>
                <span style={{ color: '#00ff88', marginRight: '8px' }}>+</span>
                {f}
              </li>
            ))}
            {(!positiveFactors || positiveFactors.length === 0) && (
              <li style={{ ...styles.factorItem, color: '#3a5066' }}>No positive signals identified</li>
            )}
          </ul>
        </div>

        {/* Negative */}
        <div style={{ ...styles.factorBox, borderColor: '#ff446630' }}>
          <div style={{ ...styles.factorHeader, color: '#ff4466' }}>
            <AlertTriangle size={14} />
            RISK SIGNALS
          </div>
          <ul style={styles.factorList}>
            {(negativeFactors || []).map((f, i) => (
              <li key={i} style={styles.factorItem}>
                <span style={{ color: '#ff4466', marginRight: '8px' }}>−</span>
                {f}
              </li>
            ))}
            {(!negativeFactors || negativeFactors.length === 0) && (
              <li style={{ ...styles.factorItem, color: '#3a5066' }}>No risk signals identified</li>
            )}
          </ul>
        </div>
      </div>

      {/* Verdict */}
      <div style={styles.verdict}>
        <span style={styles.verdictLabel}>ANALYST VERDICT //</span>
        <span style={styles.verdictText}>{verdict}</span>
      </div>
    </div>
  )
}

const styles = {
  wrapper: {
    background: '#0f1318',
    border: '1px solid #1e2832',
    borderRadius: '6px',
    padding: '28px',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
    gap: '16px',
  },
  tickerRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '4px',
  },
  tickerSymbol: {
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: '36px',
    fontWeight: '600',
    color: '#e8f0f8',
    letterSpacing: '2px',
  },
  labelBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '5px',
    border: '1px solid',
    borderRadius: '3px',
    padding: '4px 10px',
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: '12px',
    fontWeight: '600',
    letterSpacing: '2px',
  },
  subtitle: {
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: '10px',
    color: '#3a5066',
    letterSpacing: '3px',
  },
  gaugeWrap: {
    minWidth: '180px',
  },
  divider: {
    height: '1px',
    background: '#1e2832',
  },
  section: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  sectionLabel: {
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: '10px',
    color: '#3a5066',
    letterSpacing: '2px',
  },
  summary: {
    fontFamily: "'IBM Plex Sans', sans-serif",
    fontSize: '15px',
    color: '#a0b8cc',
    lineHeight: '1.7',
  },
  factorsGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '16px',
  },
  factorBox: {
    background: '#0a0c0f',
    border: '1px solid',
    borderRadius: '4px',
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  factorHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: '10px',
    fontWeight: '600',
    letterSpacing: '2px',
  },
  factorList: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  factorItem: {
    fontFamily: "'IBM Plex Sans', sans-serif",
    fontSize: '13px',
    color: '#6a8099',
    lineHeight: '1.5',
  },
  verdict: {
    background: '#0a0c0f',
    border: '1px solid #1e2832',
    borderLeft: '3px solid #6a8099',
    borderRadius: '4px',
    padding: '14px 16px',
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap',
    alignItems: 'baseline',
  },
  verdictLabel: {
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: '10px',
    color: '#3a5066',
    letterSpacing: '2px',
    whiteSpace: 'nowrap',
  },
  verdictText: {
    fontFamily: "'IBM Plex Sans', sans-serif",
    fontSize: '14px',
    color: '#e8f0f8',
    lineHeight: '1.6',
    fontStyle: 'italic',
  },
}
