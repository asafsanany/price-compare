// Learn more https://docs.expo.dev/guides/customizing-metro
const { getDefaultConfig } = require('expo/metro-config');
const http = require('node:http');

const config = getDefaultConfig(__dirname);

// Dev only: forward /api/* from the Expo dev server to the local NestJS API.
// The phone already reaches the dev server (that's how it loads the app), so the
// app calls the API through it and needs no other port open, LAN or tunnel alike.
const API_PROXY_TARGET = new URL(process.env.API_PROXY_TARGET ?? 'http://127.0.0.1:3000');
const API_PREFIX = '/api';

function proxyToApi(req, res) {
  const upstream = http.request(
    {
      hostname: API_PROXY_TARGET.hostname,
      port: API_PROXY_TARGET.port,
      method: req.method,
      path: req.url.slice(API_PREFIX.length) || '/',
      headers: { ...req.headers, host: API_PROXY_TARGET.host },
    },
    (upstreamRes) => {
      res.writeHead(upstreamRes.statusCode ?? 502, upstreamRes.headers);
      upstreamRes.pipe(res);
    },
  );
  upstream.on('error', (err) => {
    res.writeHead(502, { 'content-type': 'application/json' });
    res.end(
      JSON.stringify({
        error: `API not reachable at ${API_PROXY_TARGET.origin} (${err.code ?? err.message}). Is \`npm run dev:api\` running?`,
      }),
    );
  });
  req.pipe(upstream);
}

const enhanceMiddleware = config.server?.enhanceMiddleware;
config.server = {
  ...config.server,
  enhanceMiddleware: (middleware, server) => {
    const base = enhanceMiddleware ? enhanceMiddleware(middleware, server) : middleware;
    return (req, res, next) => {
      if (req.url === API_PREFIX || req.url.startsWith(`${API_PREFIX}/`)) return proxyToApi(req, res);
      return base(req, res, next);
    };
  },
};

module.exports = config;
