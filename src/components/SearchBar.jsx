import React, { useState } from 'react'
import { Search } from 'lucide-react'

const POPULAR = ['AAPL', 'TSLA', 'NVDA', 'MSFT', 'AMZN', 'META', 'GOOGL', 'COIN']

export default function SearchBar({ onSearch, disabled }) {
  const [value, setValue] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (value.trim() && !disabled) onSearch(value.trim())
  }

  const handleChip = (ticker) => {
    if (!disabled) {
      setValue(ticker)
      onSearch(ticker)
    }
  }

  return (
    <div style={styles.wrapper}>
      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.inputWrap}>
          <span style={styles.dollar}>$</span>
          <input
            style={styles.input}
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value.toUpperCase())}
            placeholder="AAPL"
            maxLength={6}
            disabled={disabled}
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="characters"
            aria-label="Stock ticker symbol"
          />
          <button
            type="submit"
            disabled={disabled || !value.trim()}
            style={{
              ...styles.btn,
              opacity: disabled || !value.trim() ? 0.4 : 1,
              cursor: disabled || !value.trim() ? 'not-allowed' : 'pointer',
            }}
          >
            <Search size={16} />
            <span>ANALYZE</span>
          </button>
        </div>
      </form>

      <div style={styles.chips}>
        <span style={styles.chipsLabel}>POPULAR:</span>
        {POPULAR.map((t) => (
          <button
            key={t}
            onClick={() => handleChip(t)}
            disabled={disabled}
            style={{
              ...styles.chip,
              opacity: disabled ? 0.4 : 1,
              cursor: disabled ? 'not-allowed' : 'pointer',
            }}
          >
            {t}
          </button>
        ))}
      </div>
    </div>
  )
}

const styles = {
  wrapper: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  form: { width: '100%' },
  inputWrap: {
    display: 'flex',
    alignItems: 'center',
    border: '1px solid #2a3a4a',
    borderRadius: '4px',
    background: '#0f1318',
    overflow: 'hidden',
    transition: 'border-color 0.2s',
  },
  dollar: {
    padding: '0 12px',
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: '20px',
    fontWeight: '600',
    color: '#00ff88',
    userSelect: 'none',
  },
  input: {
    flex: 1,
    background: 'transparent',
    border: 'none',
    outline: 'none',
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: '24px',
    fontWeight: '600',
    color: '#e8f0f8',
    letterSpacing: '4px',
    padding: '16px 0',
    caretColor: '#00ff88',
  },
  btn: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    background: '#00ff88',
    color: '#0a0c0f',
    border: 'none',
    padding: '0 24px',
    height: '100%',
    minHeight: '58px',
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: '12px',
    fontWeight: '600',
    letterSpacing: '2px',
    transition: 'background 0.15s',
  },
  chips: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    alignItems: 'center',
  },
  chipsLabel: {
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: '11px',
    color: '#3a5066',
    letterSpacing: '1px',
    marginRight: '4px',
  },
  chip: {
    background: 'transparent',
    border: '1px solid #1e2832',
    borderRadius: '3px',
    color: '#6a8099',
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: '12px',
    padding: '4px 10px',
    transition: 'all 0.15s',
  },
}
