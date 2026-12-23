/* global process */
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';
import contactHandler from './api/contact.js';

function attachContactMiddleware(middlewares, env) {
  for (const [key, value] of Object.entries(env)) {
    if (key.startsWith('BREVO_') || key === 'CONTACT_TO_EMAIL' || !(key in process.env)) {
      process.env[key] = value;
    }
  }

  middlewares.use('/api/contact', async (req, res, next) => {
    if (!req.url || req.url === '/' || req.url.startsWith('/?')) {
      const wrappedRes = {
        setHeader: (k, v) => res.setHeader(k, v),
        status(code) {
          res.statusCode = code;
          return this;
        },
        json(payload) {
          if (!res.headersSent) {
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
          }
          res.end(JSON.stringify(payload));
          return this;
        },
      };

      try {
        await contactHandler(req, wrappedRes);
      } catch (err) {
        if (!res.headersSent) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(JSON.stringify({ fallback: 'mailto', error: err?.message || 'Internal server error.' }));
        }
      }
      return;
    }
    next();
  });
}

function localContactApiPlugin(mode) {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    name: 'local-contact-api',
    configureServer(server) {
      attachContactMiddleware(server.middlewares, env);
    },
    configurePreviewServer(server) {
      attachContactMiddleware(server.middlewares, env);
    },
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), localContactApiPlugin(mode)],
}));
