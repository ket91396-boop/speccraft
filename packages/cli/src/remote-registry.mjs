/**
 * Remote Registry HTTP client for hot-refreshing SpecCraft styles, tokens,
 * and catalog metadata directly from a published static Registry URL (e.g.
 * https://your-site.pages.dev/registry or http://127.0.0.1:PORT/registry).
 */

export function normalizeRegistryBaseUrl(rawUrl) {
  const trimmed = String(rawUrl || '').trim();
  if (!trimmed) {
    return null;
  }
  if (!/^https?:\/\//i.test(trimmed)) {
    throw new Error(`Invalid registry URL "${trimmed}": expected http:// or https:// URL`);
  }
  return trimmed.replace(/\/manifest\.json\/?$/i, '').replace(/\/+$/, '');
}

async function fetchJson(url) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} fetching ${url}`);
  }
  return await res.json();
}

async function fetchText(url) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} fetching ${url}`);
  }
  return await res.text();
}

export async function fetchRemoteManifest(rawBaseUrl) {
  const baseUrl = normalizeRegistryBaseUrl(rawBaseUrl);
  const manifestUrl = `${baseUrl}/manifest.json`;
  const manifest = await fetchJson(manifestUrl);
  return { baseUrl, manifestUrl, manifest };
}

export async function fetchRemoteListItems(rawBaseUrl, topic) {
  const { baseUrl, manifest } = await fetchRemoteManifest(rawBaseUrl);
  const items = Array.isArray(manifest?.[topic]) ? manifest[topic] : [];
  return { baseUrl, manifest, items };
}

export function resolveRemoteStyleId(manifest, styleInput, accentInput) {
  const aliases = manifest?.legacyStyleAliases || {};
  const aliasEntry = aliases[styleInput];
  const resolvedStyleId = aliasEntry?.styleId || styleInput;
  const styles = Array.isArray(manifest?.styles) ? manifest.styles : [];
  const styleEntry = styles.find((s) => s.id === resolvedStyleId);
  if (!styleEntry) {
    throw new Error(`Style "${styleInput}" not found in remote registry manifest.`);
  }
  const effectiveAccent = accentInput ?? aliasEntry?.accentId ?? styleEntry.defaultAccentId;
  return { styleEntry, styleId: styleEntry.id, accentId: effectiveAccent };
}

export async function fetchRemoteStyleCss(rawBaseUrl, styleInput, accentInput) {
  const { baseUrl, manifest } = await fetchRemoteManifest(rawBaseUrl);
  const { styleEntry, styleId, accentId } = resolveRemoteStyleId(manifest, styleInput, accentInput);
  const paths = styleEntry.paths || {};
  const tokensPath = paths.tokensCss || `styles/${styleId}/tokens.css`;
  const componentsPath = paths.componentsCss || `styles/${styleId}/components.css`;
  const metaPath = paths.meta || `styles/${styleId}/meta.json`;

  const [tokensCss, componentsCss, meta] = await Promise.all([
    fetchText(`${baseUrl}/${tokensPath}`),
    fetchText(`${baseUrl}/${componentsPath}`),
    fetchJson(`${baseUrl}/${metaPath}`).catch(() => null)
  ]);

  let accentOverrideCss = '';
  if (accentId && Array.isArray(meta?.accents)) {
    const matchedAccent = meta.accents.find((a) => a.id === accentId);
    if (matchedAccent && !matchedAccent.isDefault) {
      const vars = [
        matchedAccent.brand ? `  --brand: ${matchedAccent.brand};` : null,
        matchedAccent.brandD ? `  --brand-d: ${matchedAccent.brandD};` : null,
        matchedAccent.brand2 ? `  --brand-2: ${matchedAccent.brand2};` : null,
        matchedAccent.brandBg ? `  --brand-bg: ${matchedAccent.brandBg};` : null,
        matchedAccent.brandLine ? `  --brand-line: ${matchedAccent.brandLine};` : null,
        matchedAccent.brandRing ? `  --brand-ring: ${matchedAccent.brandRing};` : null,
        matchedAccent.btnBg ? `  --btn-primary-bg: ${matchedAccent.btnBg};` : null,
        matchedAccent.btnBgH ? `  --btn-primary-bg-h: ${matchedAccent.btnBgH};` : null,
        matchedAccent.btnLine ? `  --btn-primary-line: ${matchedAccent.btnLine};` : null,
        matchedAccent.btnSh ? `  --btn-primary-sh: ${matchedAccent.btnSh};` : null
      ].filter(Boolean);
      if (vars.length > 0) {
        accentOverrideCss = `:root {\n${vars.join('\n')}\n}`;
      }
    }
  }

  const combinedTokensCss = accentOverrideCss
    ? `${tokensCss.trimEnd()}\n\n${accentOverrideCss.trimEnd()}\n`
    : tokensCss;

  return {
    baseUrl,
    styleId,
    accentId,
    tokensCss,
    componentsCss,
    combinedTokensCss,
    meta
  };
}

export async function fetchRemoteTokenExports(rawBaseUrl, styleInput) {
  const { baseUrl, manifest } = await fetchRemoteManifest(rawBaseUrl);
  const { styleId } = resolveRemoteStyleId(manifest, styleInput);
  const exp = manifest?.tokenExports?.[styleId] || {
    cssVarsPath: `exports/${styleId}/css-vars.css`,
    tailwindV4Path: `exports/${styleId}/tailwind-v4.css`,
    w3cTokensPath: `exports/${styleId}/tokens.json`
  };
  const [cssVars, tailwindCss, tokensJsonRaw] = await Promise.all([
    fetchText(`${baseUrl}/${exp.cssVarsPath}`),
    fetchText(`${baseUrl}/${exp.tailwindV4Path}`),
    fetchText(`${baseUrl}/${exp.w3cTokensPath}`)
  ]);
  return {
    baseUrl,
    styleId,
    cssVars,
    tailwindCss,
    tokensJson: JSON.parse(tokensJsonRaw)
  };
}
