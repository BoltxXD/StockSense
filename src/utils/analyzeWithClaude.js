/**
 * analyzeWithGemini.js
 * Sends stock news to Google Gemini API for sentiment analysis.
 * Uses gemini-2.0-flash via the Gemini REST API (free tier).
 */

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY

const SYSTEM_PROMPT = `You are a financial analyst AI specializing in stock sentiment analysis. 
You analyze recent news headlines about publicly traded companies and provide:
1. A concise overall summary of the news landscape
2. A sentiment score from -100 (extremely bearish) to +100 (extremely bullish)
3. A label: BULLISH, BEARISH, or NEUTRAL
4. Key positive factors from the news
5. Key negative/risk factors from the news
6. A one-sentence analyst verdict

Always respond with valid JSON in exactly this format:
{
  "summary": "2-3 sentence overview of the news",
  "sentimentScore": <number from -100 to 100>,
  "label": "BULLISH" | "BEARISH" | "NEUTRAL",
  "positiveFactors": ["factor 1", "factor 2", ...],
  "negativeFactors": ["factor 1", "factor 2", ...],
  "verdict": "One sentence analyst take on the stock based on news sentiment."
}

Be objective, data-driven, and concise. Base analysis only on the provided articles.
Respond with only the JSON object, no markdown, no backticks, no extra text.`

/**
 * Analyze stock news articles using Google Gemini AI.
 * @param {string} ticker - Stock ticker symbol
 * @param {string} formattedArticles - Pre-formatted article text
 * @returns {Promise<Object>} Parsed JSON analysis result
 */
export async function analyzeWithClaude(ticker, formattedArticles) {
  if (!GEMINI_API_KEY) {
    throw new Error('Missing VITE_GEMINI_API_KEY — add it to your .env file.')
  }

  const prompt = `${SYSTEM_PROMPT}

Analyze the following recent news articles about ${ticker.toUpperCase()} stock:

${formattedArticles}`

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.3,
        maxOutputTokens: 1000,
      },
    }),
  })

  if (!response.ok) {
    const err = await response.json().catch(() => ({}))
    throw new Error(
      err.error?.message || `Gemini API error: ${response.status}`
    )
  }

  const data = await response.json()
  const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text || ''

  // Strip markdown code fences if Gemini added them
  const cleaned = rawText
    .replace(/```json\s*/gi, '')
    .replace(/```\s*/g, '')
    .trim()

  try {
    const parsed = JSON.parse(cleaned)
    if (!parsed.label || parsed.sentimentScore === undefined || !parsed.summary) {
      throw new Error('Invalid response structure from Gemini.')
    }
    return parsed
  } catch {
    throw new Error('Gemini returned an unexpected response format. Please try again.')
  }
}
