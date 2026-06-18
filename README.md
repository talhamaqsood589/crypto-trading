# Crypto Trading Dashboard

Local React app simulating a crypto trading dashboard with a pure-JS trading engine, charting, order book, trade history, portfolio, and a backtester.

Run:

1. Install dependencies

```bash
npm install
```

2. Start dev server

```bash
npm run dev
```

Features:
- Canvas-based candlestick chart
- Market/Limit/Stop orders, stop-loss/take-profit, slippage, fees
- Simple moving-average backtester
- Persistence via encrypted LocalStorage
- Keyboard shortcuts: Alt+B buy, Alt+S sell
- Accessibility roles and ARIA where applicable

Notes:
- This is a frontend-only simulation; encryption uses base64 for demo purposes — replace with stronger crypto for production.
