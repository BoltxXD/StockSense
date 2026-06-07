import React, { useState } from 'react'
import { ExternalLink, ChevronDown, ChevronUp } from 'lucide-react'

export default function NewsArticles({ articles }) {
  const [expanded, setExpanded] = useState(false)
  const shown = expanded ? articles : articles.slice(0, 4)

  return (
    <div style={styles.wrapper}>
      <div style={styles.header}>
        <span style={styles.title}>▸ SOURCE ARTICLES</span>
        <span style={styles.count}>{articles.length} HEADLINES</span>
      </div>

      <div style={styles.list}>
        {shown.map((article, i) => (
          <ArticleRow key={i} article={article} index={i} />
        ))}
      </div>

      {articles.length > 4 && (
        <button
          onClick={() => setExpanded(!expanded)}
          style={styles.toggleBtn}
        >
          {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          {expanded ? 'SHOW LESS' : `SHOW ${articles.length - 4} MORE`}
        </button>
      )}
    </div>
  )
}

function ArticleRow({ article, index }) {
  const pubDate = article.publishedAt
    ? new Date(article.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    : ''

  return (
    <div style={styles.row}>
      <div style={styles.rowIndex}>{String(index + 1).padStart(2, '0')}</div>
      <div style={styles.rowContent}>
        <div style={styles.rowMeta}>
          <span style={styles.source}>{article.source?.name || 'Unknown'}</span>
          {pubDate && <span style={styles.date}>{pubDate}</span>}
        </div>
        <div style={styles.headline}>{article.title}</div>
        {article.description && (
          <div style={styles.description}>{article.description}</div>
        )}
      </div>
      {article.url && (
        <a
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          style={styles.link}
          title="Open article"
        >
          <ExternalLink size={14} />
        </a>
      )}
    </div>
  )
}

const styles = {
  wrapper: {
    background: '#0f1318',
    border: '1px solid #1e2832',
    borderRadius: '6px',
    overflow: 'hidden',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '14px 20px',
    borderBottom: '1px solid #1e2832',
  },
  title: {
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: '10px',
    color: '#3a5066',
    letterSpacing: '2px',
  },
  count: {
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: '10px',
    color: '#3a5066',
    letterSpacing: '1px',
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
  },
  row: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '16px',
    padding: '14px 20px',
    borderBottom: '1px solid #1e2832',
    transition: 'background 0.15s',
  },
  rowIndex: {
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: '11px',
    color: '#2a3a4a',
    paddingTop: '2px',
    minWidth: '20px',
  },
  rowContent: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    minWidth: 0,
  },
  rowMeta: {
    display: 'flex',
    gap: '10px',
    alignItems: 'center',
  },
  source: {
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: '10px',
    color: '#00ff88',
    letterSpacing: '1px',
    textTransform: 'uppercase',
  },
  date: {
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: '10px',
    color: '#3a5066',
  },
  headline: {
    fontFamily: "'IBM Plex Sans', sans-serif",
    fontSize: '14px',
    color: '#c0d0e0',
    lineHeight: '1.5',
    fontWeight: '500',
  },
  description: {
    fontFamily: "'IBM Plex Sans', sans-serif",
    fontSize: '12px',
    color: '#4a6070',
    lineHeight: '1.5',
    marginTop: '2px',
    overflow: 'hidden',
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
  },
  link: {
    color: '#2a3a4a',
    padding: '2px',
    marginTop: '2px',
    transition: 'color 0.15s',
    flexShrink: 0,
  },
  toggleBtn: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
    width: '100%',
    background: 'transparent',
    border: 'none',
    borderTop: '1px solid #1e2832',
    color: '#3a5066',
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: '11px',
    letterSpacing: '2px',
    padding: '12px',
    cursor: 'pointer',
    transition: 'color 0.15s, background 0.15s',
  },
}
