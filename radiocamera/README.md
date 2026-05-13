# Capital Monitor

A real-time monitoring dashboard for the world's most iconic capital city avenues, paired with live radio stations from each country.

## What It Does

Select any of 12 world capitals to:

- **View the avenue** on an interactive OpenStreetMap embed centred on the city's most famous street
- **Listen to local radio** — stations are pulled live from the [Radio Browser API](https://www.radio-browser.info/) (free, no API key required)
- **Check local time** updated every second in the city's timezone

Capitals included: Paris, London, Tokyo, Washington D.C., Rome, Madrid, Berlin, Buenos Aires, Moscow, Mexico City, Cairo, Seoul.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start (React 19) |
| Routing | TanStack Router v1 (file-based) |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 |
| Maps | OpenStreetMap embed (no API key) |
| Radio | Radio Browser API (no API key) |
| Language | TypeScript 5.7 strict |
| Deployment | Netlify |

## Running Locally

```bash
npm install
npm run dev
```

The dev server starts on `http://localhost:3000`. For full Netlify feature emulation:

```bash
netlify dev
```

This starts on `http://localhost:8888`.
