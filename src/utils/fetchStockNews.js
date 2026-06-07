/**
 * fetchStockNews.js
 * Fetches recent news headlines for a stock ticker via NewsAPI.
 * Docs: https://newsapi.org/docs/endpoints/everything
 */

const NEWS_API_KEY = import.meta.env.VITE_NEWS_API_KEY

/**
 * Maps ticker symbols to company names for better search results.
 */
const TICKER_MAP = {
  AAPL: 'Apple',
  TSLA: 'Tesla',
  MSFT: 'Microsoft',
  GOOGL: 'Google Alphabet',
  AMZN: 'Amazon',
  META: 'Meta Facebook',
  NVDA: 'Nvidia',
  NFLX: 'Netflix',
  AMD: 'AMD chip',
  INTC: 'Intel',
  BABA: 'Alibaba',
  JPM: 'JPMorgan Chase',
  BAC: 'Bank of America',
  WMT: 'Walmart',
  DIS: 'Disney',
  UBER: 'Uber',
  LYFT: 'Lyft',
  COIN: 'Coinbase',
  HOOD: 'Robinhood',
  PLTR: 'Palantir',
  SNOW: 'Snowflake',
  SQ: 'Block Square',
  SHOP: 'Shopify',
  ZM: 'Zoom',
  SPOT: 'Spotify',
  TWTR: 'Twitter X',
  CRM: 'Salesforce',
  ORCL: 'Oracle',
  IBM: 'IBM',
  GS: 'Goldman Sachs',
  MS: 'Morgan Stanley',
}

/**
 * Fetch recent headlines for a given ticker from NewsAPI.
 * @param {string} ticker - e.g. "AAPL"
 * @param {number} pageSize - number of articles (max 100 on free tier)
 * @returns {Promise<Array>} array of article objects
 */
export async function fetchStockNews(ticker, pageSize = 10) {
  if (!NEWS_API_KEY) {
    throw new Error('Missing VITE_NEWS_API_KEY — add it to your .env file.')
  }

  const upperTicker = ticker.toUpperCase()
  const companyName = TICKER_MAP[upperTicker] || upperTicker

  // NewsAPI: search for both ticker and company name in the last 7 days
  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
    .toISOString()
    .split('T')[0]

  const query = encodeURIComponent(`${companyName} OR ${upperTicker} stock`)
  const url = `https://newsapi.org/v2/everything?q=${query}&from=${sevenDaysAgo}&sortBy=publishedAt&language=en&pageSize=${pageSize}&apiKey=${NEWS_API_KEY}`

  const response = await fetch(url)

  if (!response.ok) {
    const err = await response.json().catch(() => ({}))
    throw new Error(err.message || `NewsAPI error: ${response.status}`)
  }

  const data = await response.json()

  if (data.status !== 'ok') {
    throw new Error(data.message || 'NewsAPI returned an error status.')
  }

  if (!data.articles || data.articles.length === 0) {
    throw new Error(`No recent news found for "${upperTicker}". Try a different ticker.`)
  }

  // Filter out articles with [Removed] content (NewsAPI free tier limitation)
  const clean = data.articles.filter(
    (a) => a.title && !a.title.includes('[Removed]') && a.description
  )

  if (clean.length === 0) {
    throw new Error(
      'Articles were found but content was removed (NewsAPI free tier limits full content). The headlines and descriptions are still available.'
    )
  }

  return clean
}

/**
 * Format articles into a concise text block for Claude to analyze.
 * @param {Array} articles
 * @returns {string}
 */
export function formatArticlesForAI(articles) {
  return articles
    .map(
      (a, i) =>
        `[Article ${i + 1}]
Title: ${a.title}
Source: ${a.source?.name || 'Unknown'}
Published: ${a.publishedAt ? new Date(a.publishedAt).toLocaleDateString() : 'Unknown'}
Description: ${a.description || 'No description available.'}
`
    )
    .join('\n')
}
