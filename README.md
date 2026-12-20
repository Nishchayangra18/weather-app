# SKYCRED · Weather

Check the sky's credit score before you step out.

A single-page, CRED-styled weather lookup. Type a city (or tap one of 10 popular cities) to get current conditions on a dark "credit card" with a one-line weather mood.

## How it works

- `index.html`: the whole UI (HTML, CSS and JS inline, no build step).
- `api/weather.js`: a Vercel serverless function that proxies
  `https://api.weatherapi.com/v1/current.json`. It reads the key from the
  `WEATHERAPI_KEY` environment variable, so the key never appears in the page source.
  The upstream response is passed through unchanged.

## Setup

1. Get a free key at https://www.weatherapi.com/ (100,000 calls/month).
2. `cp .env.example .env` and set `WEATHERAPI_KEY`.
3. On Vercel, add `WEATHERAPI_KEY` under Project Settings → Environment Variables.

Run locally with `vercel dev`.

`.env` is git-ignored: never commit it.
