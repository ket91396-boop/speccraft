/**
 * Workspace + scoped package + monorepo fallback loader for `@speccraft/cli`.
 * Supports `@ket91396-boop/*` (scoped GitHub Packages / npm), `@speccraft/*`
 * (workspace install), and direct sibling paths (zero-install dev mode).
 */

const cache = new Map();

async function importWithFallback(packageNames, fallbackRelativePath) {
  const cacheKey = packageNames[0];
  if (cache.has(cacheKey)) {
    return cache.get(cacheKey);
  }
  const promise = (async () => {
    for (const pkgName of packageNames) {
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
  cache.set(cacheKey, promise);
  return promise;
}

export function loadRegistry() {
  return importWithFallback(['@speccraft/registry', '@ket91396-boop/registry'], '../../registry/src/index.mjs');
}

export function loadRuntime() {
  return importWithFallback(['@speccraft/runtime', '@ket91396-boop/runtime'], '../../runtime/src/index.mjs');
}

export function loadAuditor() {
  return importWithFallback(['@speccraft/auditor', '@ket91396-boop/auditor'], '../../auditor/src/index.mjs');
}

export function loadDevBar() {
  return importWithFallback(['@speccraft/devbar', '@ket91396-boop/devbar'], '../../devbar/src/index.mjs');
}
