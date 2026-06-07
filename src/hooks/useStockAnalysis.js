/**
 * useStockAnalysis.js
 * Custom React hook that orchestrates news fetching + AI analysis.
 */

import { useState, useCallback } from 'react'
import { fetchStockNews, formatArticlesForAI } from '../utils/fetchStockNews'
import { analyzeWithClaude } from '../utils/analyzeWithClaude'

export function useStockAnalysis() {
  const [status, setStatus]     = useState('idle')   // idle | fetching | analyzing | done | error
  const [articles, setArticles] = useState([])
  const [analysis, setAnalysis] = useState(null)
  const [error, setError]       = useState(null)
  const [ticker, setTicker]     = useState(null)

  const analyze = useCallback(async (inputTicker) => {
    const cleanTicker = inputTicker.trim().toUpperCase()
    if (!cleanTicker) return

    setStatus('fetching')
    setError(null)
    setArticles([])
    setAnalysis(null)
    setTicker(cleanTicker)

    try {
      // Step 1: Fetch news
      const fetchedArticles = await fetchStockNews(cleanTicker, 10)
      setArticles(fetchedArticles)

      // Step 2: Analyze with Claude
      setStatus('analyzing')
      const formatted = formatArticlesForAI(fetchedArticles)
      const result = await analyzeWithClaude(cleanTicker, formatted)
      setAnalysis(result)
      setStatus('done')
    } catch (err) {
      setError(err.message || 'An unexpected error occurred.')
      setStatus('error')
    }
  }, [])

  const reset = useCallback(() => {
    setStatus('idle')
    setArticles([])
    setAnalysis(null)
    setError(null)
    setTicker(null)
  }, [])

  return { status, articles, analysis, error, ticker, analyze, reset }
}
