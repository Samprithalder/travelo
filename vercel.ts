import { routes, type VercelConfig } from '@vercel/config/v1';

export const config: VercelConfig = {
  buildCommand: 'npm run build',
  devCommand: 'npm run dev',
  framework: 'nextjs',
  installCommand: 'npm ci',
  regions: ['iad1'],
  functions: {
    'src/app/**/*.ts': {
      maxDuration: 30,
    },
  },
  headers: [
    routes.cacheControl('/_next/static/(.*)', { public: true, maxAge: '1 year', immutable: true }),
    routes.cacheControl('/fonts/(.*)', { public: true, maxAge: '1 year', immutable: true }),
    routes.cacheControl('/favicon.ico', { public: true, maxAge: '1 year', immutable: true }),
  ],
  rewrites: [
    // Future-proof: reserve /flights and /stays routes
    routes.rewrite('/flights', '/404'),
    routes.rewrite('/stays', '/404'),
  ],
  env: {
    // No secrets needed - keyless API
  },
};