import React from 'react'
import SearchBar from './components/SearchBar'
import AnalysisPanel from './components/AnalysisPanel'
import NewsArticles from './components/NewsArticles'
import StatusBar from './components/StatusBar'
import { useStockAnalysis } from './hooks/useStockAnalysis'
import { RotateCcw, Activity, AlertCircle } from 'lucide-react'

const MISSING_KEY_MSG =
  'Missing VITE_GEMINI_API_KEY' in import.meta.env ||
  !import.meta.env.VITE_GEMINI_API_KEY ||
  !import.meta.env.VITE_NEWS_API_KEY

export default function App() {
  const { status, articles, analysis, error, ticker, analyze, reset } = useStockAnalysis()

  const isLoading = status === 'fetching' || status === 'analyzing'

  return (
    <div style={layout.page}>
      {/* Header */}
      <header style={layout.header}>
        <div style={layout.headerLeft}>
          <div style={layout.logo}>
            <Activity size={20} color="#00ff88" />
            <span style={layout.logoText}>STOCKSENSE</span>
            <span style={layout.logoSub}>AI</span>
          </div>
          <div style={layout.headerTagline}>REAL-TIME SENTIMENT ANALYSIS POWERED BY CLAUDE</div>
        </div>
        {status !== 'idle' && (
          <button onClick={reset} style={layout.resetBtn}>
            <RotateCcw size={13} />
            NEW SEARCH
          </button>
        )}
      </header>

      {/* Separator */}
      <div style={layout.topLine} />

      <main style={layout.main}>
        {/* Setup warning */}
        {MISSING_KEY_MSG && (
          <div style={layout.warning}>
            <AlertCircle size={16} color="#ffcc00" />
            <div>
              <strong style={{ color: '#ffcc00', fontFamily: 'IBM Plex Mono' }}>SETUP REQUIRED</strong>
              <div style={{ marginTop: '4px', fontSize: '13px', color: '#6a8099' }}>
                Copy <code style={layout.code}>.env.example</code> → <code style={layout.code}>.env</code> and add your{' '}
                <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer" style={layout.link}>Gemini</a> and{' '}
                <a href="https://newsapi.org" target="_blank" rel="noopener noreferrer" style={layout.link}>NewsAPI</a> keys.
              </div>
            </div>
          </div>
        )}

        {/* Search */}
        <div style={layout.searchSection}>
          <SearchBar onSearch={analyze} disabled={isLoading} />
        </div>

        {/* Status */}
        {(isLoading || status === 'done') && (
          <StatusBar status={status} ticker={ticker} />
        )}

        {/* Error */}
        {status === 'error' && error && (
          <div style={layout.error}>
            <AlertCircle size={16} />
            <div>
              <div style={{ fontFamily: 'IBM Plex Mono', fontSize: '11px', letterSpacing: '2px', marginBottom: '4px' }}>ERROR</div>
              <div style={{ fontSize: '14px' }}>{error}</div>
            </div>
          </div>
        )}

        {/* Results */}
        {status === 'done' && analysis && (
          <div style={layout.results} className="animate-in">
            <AnalysisPanel ticker={ticker} analysis={analysis} />
            {articles.length > 0 && <NewsArticles articles={articles} />}
          </div>
        )}

        {/* Idle state hint */}
        {status === 'idle' && (
          <div style={layout.idle}>
            <div style={layout.idleGrid}>
              {['SEARCH TICKER', 'FETCH HEADLINES', 'AI ANALYSIS', 'SENTIMENT SCORE'].map((step, i) => (
                <div key={i} style={layout.idleStep}>
                  <div style={layout.idleNum}>0{i + 1}</div>
                  <div style={layout.idleLabel}>{step}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer style={layout.footer}>
        <span>STOCKSENSE AI</span>
        <span>FOR EDUCATIONAL PURPOSES ONLY</span>
        <span>NOT FINANCIAL ADVICE</span>
      </footer>
    </div>
  )
}

const layout = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    maxWidth: '900px',
    margin: '0 auto',
    padding: '0 20px',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '24px 0 20px',
    flexWrap: 'wrap',
    gap: '12px',
  },
  headerLeft: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  logoText: {
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: '22px',
    fontWeight: '600',
    color: '#e8f0f8',
    letterSpacing: '4px',
  },
  logoSub: {
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: '11px',
    color: '#00ff88',
    background: 'rgba(0,255,136,0.1)',
    border: '1px solid rgba(0,255,136,0.3)',
    borderRadius: '3px',
    padding: '2px 7px',
    letterSpacing: '2px',
  },
  headerTagline: {
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: '10px',
    color: '#3a5066',
    letterSpacing: '2px',
  },
  resetBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '7px',
    background: 'transparent',
    border: '1px solid #1e2832',
    borderRadius: '3px',
    color: '#6a8099',
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: '11px',
    letterSpacing: '2px',
    padding: '8px 14px',
    cursor: 'pointer',
    transition: 'all 0.15s',
  },
  topLine: {
    height: '1px',
    background: 'linear-gradient(90deg, #00ff88, #1e2832 60%)',
    marginBottom: '32px',
  },
  main: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    paddingBottom: '48px',
  },
  searchSection: {
    background: '#0f1318',
    border: '1px solid #1e2832',
    borderRadius: '6px',
    padding: '24px',
  },
  warning: {
    display: 'flex',
    gap: '12px',
    alignItems: 'flex-start',
    background: 'rgba(255,204,0,0.06)',
    border: '1px solid rgba(255,204,0,0.2)',
    borderRadius: '6px',
    padding: '16px',
  },
  error: {
    display: 'flex',
    gap: '12px',
    alignItems: 'flex-start',
    background: 'rgba(255,68,102,0.07)',
    border: '1px solid rgba(255,68,102,0.25)',
    borderRadius: '6px',
    padding: '16px',
    color: '#ff7799',
    fontFamily: "'IBM Plex Sans', sans-serif",
  },
  results: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  idle: {
    padding: '40px 0',
  },
  idleGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '1px',
    background: '#1e2832',
    border: '1px solid #1e2832',
    borderRadius: '6px',
    overflow: 'hidden',
  },
  idleStep: {
    background: '#0f1318',
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  idleNum: {
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: '28px',
    fontWeight: '600',
    color: '#1e2832',
  },
  idleLabel: {
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: '11px',
    color: '#3a5066',
    letterSpacing: '2px',
  },
  footer: {
    borderTop: '1px solid #1e2832',
    padding: '16px 0',
    display: 'flex',
    gap: '32px',
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: '10px',
    color: '#2a3a4a',
    letterSpacing: '1.5px',
    flexWrap: 'wrap',
  },
  code: {
    fontFamily: "'IBM Plex Mono', monospace",
    background: '#1e2832',
    padding: '2px 6px',
    borderRadius: '3px',
    fontSize: '12px',
    color: '#a0b8cc',
  },
  link: {
    color: '#00ff88',
    textDecoration: 'none',
  },
}
