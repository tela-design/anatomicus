import type { APIRoute } from 'astro';
import { site } from '../data/site';
import { content, path } from '../i18n';

// Short plain-text summary for AI assistants (llmstxt.org). Cheap to have.
export const GET: APIRoute = () =>
  new Response(
    `# ${site.name}

> ${site.tagline}

- Adresse: ${site.address.street}, ${site.address.zip} ${site.address.city}
- Telefon: ${site.phone}
- E-Mail: ${site.email}
- Einzugsgebiet: ${site.areaServed.join(', ')}

## Therapien
${content.de.therapies.map((t) => `- [${t.title}](${site.url}${path('de', 'therapies', t.id)}): ${t.summary}`).join('\n')}

## Kontakt
- [Kontakt](${site.url}${path('de', 'contact')})
`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
