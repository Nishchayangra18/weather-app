// Vercel serverless function: a thin proxy to WeatherAPI.com's Realtime endpoint.
// The API key lives in the WEATHERAPI_KEY environment variable (from .env locally,
// Vercel project env vars in production), so it never reaches the browser.
// The upstream status and body are passed through unchanged, so the page's
// JSON tabs still show the real WeatherAPI.com response.

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  const key = process.env.WEATHERAPI_KEY;
  if (!key) {
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ error: { code: 0, message: 'Server is missing WEATHERAPI_KEY.' } }));
    return;
  }

  const url = new URL(req.url, 'http://localhost');
  const q = (url.searchParams.get('q') || '').trim();
  if (!q) {
    res.statusCode = 400;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ error: { code: 1003, message: 'Parameter q is missing.' } }));
    return;
  }

  const upstream =
    'https://api.weatherapi.com/v1/current.json?key=' +
    encodeURIComponent(key) +
    '&q=' +
    encodeURIComponent(q);

  try {
    const r = await fetch(upstream);
    const body = await r.text();
    res.statusCode = r.status;
    res.setHeader('Content-Type', r.headers.get('content-type') || 'application/json; charset=utf-8');
    res.end(body);
  } catch (err) {
    res.statusCode = 502;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ error: { code: 0, message: 'Could not reach WeatherAPI.com.' } }));
  }
};
