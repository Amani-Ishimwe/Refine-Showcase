import { randomBytes, timingSafeEqual } from 'node:crypto';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function localAdmin(password: string | undefined): Plugin {
  const sessions = new Map<string, number>();
  let failures = 0;
  let retryAt = 0;

  return {
    name: 'local-admin',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.url !== '/admin' || req.method !== 'POST') return next();
        res.setHeader('Cache-Control', 'no-store');
        const finish = (code: number, value = '') => {
          res.statusCode = code;
          res.end(value);
        };
        if (!password || !/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(req.headers.host || '') ||
            req.headers.origin !== 'http://' + req.headers.host ||
            req.headers['content-type'] !== 'application/json') return finish(403);
        try {
          let body = '';
          req.setEncoding('utf8');
          for await (const chunk of req) {
            body += chunk;
            if (body.length > 1024) return finish(413);
          }
          const input = JSON.parse(body);
          const now = Date.now();
          sessions.forEach((expires, token) => { if (expires <= now) sessions.delete(token); });
          if (input.action === 'logout') {
            sessions.delete(input.token);
            return finish(204);
          }
          if (input.action === 'check') return finish(sessions.has(input.token) ? 204 : 401);
          if (input.action !== 'login' || typeof input.password !== 'string') return finish(400);
          if (now < retryAt) return finish(429);
          const candidate = Buffer.from(input.password);
          const expected = Buffer.from(password);
          if (candidate.length !== expected.length || !timingSafeEqual(candidate, expected)) {
            if (++failures >= 5) { retryAt = now + 60000; failures = 0; }
            return finish(401);
          }
          failures = 0;
          const token = randomBytes(32).toString('hex');
          sessions.set(token, now + 3600000);
          finish(200, token);
        } catch { finish(400); }
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    server: { port: 3000, host: '127.0.0.1' },
    plugins: [react(), tailwindcss(), localAdmin(env.ADMIN_PASSWORD)],
  };
});
