// Writes the security headers into dist/.htaccess (Apache) and dist/_headers.
// The CSP only allows the third parties this site actually uses.
import { readFileSync, writeFileSync } from 'node:fs';
import type { AstroIntegration } from 'astro';
import { site } from '../data/site';
import { oldAddressRules } from './redirects';

const ANALYTICS: Record<string, { script: string[]; connect: string[]; img?: string[] }> = {
  none: { script: [], connect: [] },
  plausible: { script: ['https://plausible.io'], connect: ['https://plausible.io'] },
  umami: { script: ['https://cloud.umami.is'], connect: ['https://cloud.umami.is', 'https://api-gateway.umami.dev'] },
  ga4: {
    script: ['https://www.googletagmanager.com', 'https://www.googleadservices.com', 'https://googleads.g.doubleclick.net', 'https://www.google.com'],
    connect: ['https://*.google-analytics.com', 'https://*.analytics.google.com', 'https://www.googletagmanager.com', 'https://*.doubleclick.net', 'https://www.google.com', 'https://www.googleadservices.com', 'https://pagead2.googlesyndication.com'],
    img: ['https://*.google-analytics.com', 'https://www.googletagmanager.com', 'https://*.doubleclick.net', 'https://www.google.com', 'https://www.google.ch', 'https://www.googleadservices.com', 'https://pagead2.googlesyndication.com'],
  },
};

export function securityHeaders(): AstroIntegration {
  return {
    name: 'security-headers',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const a = ANALYTICS[site.analytics.provider];
                const csp = [
          "default-src 'self'",
          `script-src 'self' ${a.script.join(' ')}`,
          "style-src 'self'",
          `img-src 'self' data: ${(a.img ?? []).join(' ')}`,
          "font-src 'self'",
          `connect-src 'self' ${a.connect.join(' ')}`,
          'frame-src https://www.google.com https://td.doubleclick.net https://www.googletagmanager.com', // map, ads
          "form-action 'self'",
          "frame-ancestors 'none'",
          "base-uri 'self'",
          "object-src 'none'",
          'upgrade-insecure-requests',
        ].map((d) => d.replace(/\s+/g, ' ').trim()).join('; ');

        const headers = `/*
  Content-Security-Policy: ${csp}
  Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()
  Cross-Origin-Opener-Policy: same-origin

/_astro/*
  Cache-Control: public, max-age=31536000, immutable
`;
        writeFileSync(new URL('_headers', dir), headers);

        // Same headers for Apache. The booking app (app.html) keeps working without the CSP.
        const apache = `<IfModule mod_headers.c>
  Header always set Strict-Transport-Security "max-age=63072000; includeSubDomains"
  Header always set X-Content-Type-Options "nosniff"
  Header always set X-Frame-Options "SAMEORIGIN"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  <FilesMatch "^(?!app\\.html$).+\\.html$">
    Header set Content-Security-Policy "${csp}"
  </FilesMatch>
  Header set Cache-Control "public, max-age=31536000, immutable" "expr=%{REQUEST_URI} =~ m#^/_astro/#"
</IfModule>
`;
        const htaccess = new URL('.htaccess', dir);
        writeFileSync(htaccess, readFileSync(htaccess, 'utf8')
          .replace('# Old addresses (filled in at build)', () => `# Old addresses\n${oldAddressRules()}`)
          .replace('# SECURITY-HEADERS (filled in at build)\n', apache));
      },
    },
  };
}
