# 📈 AI Stock News Summarizer

A terminal-aesthetic React app that pulls recent news about any publicly traded company, runs it through **Claude AI**, and returns a full sentiment analysis — bullish, bearish, or neutral.

---

## ✨ Features

- 🔍 **Search any ticker** — AAPL, TSLA, NVDA, META, and more
- 📰 **Live headlines** — fetches the last 7 days of news via NewsAPI
- 🤖 **AI analysis** — Claude reads every headline and generates a structured report
- 📊 **Sentiment gauge** — visual arc meter from -100 (bearish) to +100 (bullish)
- ✅ **Bullish / ⚠️ Neutral / ❌ Bearish label** — at-a-glance verdict
- 🟢 Positive signal breakdown
- 🔴 Risk signal breakdown
- 🏦 One-sentence analyst verdict

---

## 🚀 Quick Start

### 1. Get API Keys (both free tiers work)

| Key | Where to get it |
|-----|-----------------|
| **Anthropic Claude** | [console.anthropic.com](https://console.anthropic.com) |
| **NewsAPI** | [newsapi.org](https://newsapi.org) — free tier: 100 req/day |

### 2. Clone & install

```bash
git clone https://github.com/your-username/ai-stock-news-summarizer
cd ai-stock-news-summarizer
npm install
```

### 3. Set up environment variables

```bash
cp .env.example .env
```

Edit `.env`:

```env
VITE_ANTHROPIC_API_KEY=sk-ant-...
VITE_NEWS_API_KEY=your_newsapi_key
```

### 4. Run

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## 🔧 Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 18 + Vite |
| AI | Anthropic Claude (`claude-sonnet-4-20250514`) |
| News Data | NewsAPI (`/v2/everything`) |
| Styling | Pure CSS-in-JS (no UI library needed) |
| Fonts | IBM Plex Mono + IBM Plex Sans |

---

## 📁 Project Structure

```
ai-stock-news-summarizer/
├── src/
│   ├── components/
│   │   ├── SearchBar.jsx       # Ticker input + popular chips
│   │   ├── AnalysisPanel.jsx   # AI results display
│   │   ├── SentimentGauge.jsx  # SVG arc meter
│   │   ├── NewsArticles.jsx    # Expandable article list
│   │   └── StatusBar.jsx       # Loading progress steps
│   ├── hooks/
│   │   └── useStockAnalysis.js # Orchestrates fetch + AI
│   ├── utils/
│   │   ├── fetchStockNews.js   # NewsAPI integration
│   │   └── analyzeWithClaude.js # Anthropic API integration
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env.example
├── index.html
├── vite.config.js
└── package.json
```

---

## ⚠️ Disclaimers

- **Not financial advice.** This tool is for educational/informational purposes only.
- NewsAPI free tier limits full article content. Headlines + descriptions are used for analysis.
- Sentiment analysis is AI-generated and may not reflect actual market conditions.

---

## 🛠️ Build for Production

```bash
npm run build
npm run preview
```

---

## 💡 Extending the App

Ideas to take this further:
- Add a price chart via Alpha Vantage or Yahoo Finance API
- Store historical sentiment scores in localStorage
- Add email alerts when sentiment crosses a threshold
- Multi-ticker comparison view
- Export analysis as PDF
