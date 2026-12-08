// Runs the site checks (banned words, links, redirects, structured data, sitemap, speed budget)
// at the end of every build. If any check fails the build fails, so nothing wrong can be published.
import { fileURLToPath } from 'node:url';
import { runChecks } from './site-checks.mjs';

export default function checks() {
  return {
    name: 'site-checks',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const { errors } = await runChecks({ dist: fileURLToPath(dir) });
        if (errors.length) throw new Error(`Site checks failed with ${errors.length} error(s). Fix them and build again.`);
      },
    },
  };
}
