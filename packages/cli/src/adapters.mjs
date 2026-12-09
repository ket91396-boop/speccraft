import fs from 'node:fs';

/**
 * Workspace + scoped package + monorepo fallback loader for `@speccraft/cli`.
 * Auto-detects its own published npm scope (e.g. `@ket91396` or `@ket91396-boop`)
 * before trying `@speccraft/*` and sibling monorepo paths.
 */

const cache = new Map();

function detectOwnScope() {
  try {
    const pkgPath = new URL('../package.json', import.meta.url);
    const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
    if (typeof pkg.name === 'string' && pkg.name.startsWith('@') && pkg.name.includes('/')) {
      return pkg.name.slice(0, pkg.name.indexOf('/'));
    }
  } catch {
    // Ignore and fall back to default candidate scopes
  }
  return null;
}

const OWN_SCOPE = detectOwnScope();
const CANDIDATE_SCOPES = [...new Set([OWN_SCOPE, '@speccraft', '@ket91396', '@ket91396-boop'].filter(Boolean))];

async function importWithFallback(shortName, fallbackRelativePath) {
  if (cache.has(shortName)) {
    return cache.get(shortName);
  }
  const promise = (async () => {
    for (const scope of CANDIDATE_SCOPES) {
      const pkgName = `${scope}/${shortName}`;
      try {
        return await import(pkgName);
      } catch (err) {
        if (!(err && (err.code === 'ERR_MODULE_NOT_FOUND' || err.code === 'MODULE_NOT_FOUND'))) {
          throw err;
        }
      }
    }
    const fallbackUrl = new URL(fallbackRelativePath, import.meta.url).href;
    return await import(fallbackUrl);
  })();
  cache.set(shortName, promise);
  return promise;
}

export function loadRegistry() {
  return importWithFallback('registry', '../../registry/src/index.mjs');
}

export function loadRuntime() {
  return importWithFallback('runtime', '../../runtime/src/index.mjs');
}

export function loadAuditor() {
  return importWithFallback('auditor', '../../auditor/src/index.mjs');
}

export function loadDevBar() {
  return importWithFallback('devbar', '../../devbar/src/index.mjs');
}
