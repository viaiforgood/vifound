const CANONICAL_ORIGIN = 'https://alumnifoundry.org';

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const host = url.hostname.toLowerCase();

  // 0. Canonical primary host & Pages preview hosts
  if (
    host === 'alumnifoundry.org' ||
    host === 'vifound.pages.dev' ||
    host.endsWith('.vifound.pages.dev')
  ) {
    return context.next();
  }

  // 1. Legacy section shortlinks
  if (host === 'round.vi.fyi') {
    const targetUrl = new URL('/#core-pillars', CANONICAL_ORIGIN);
    return Response.redirect(targetUrl.toString(), 301);
  }
  if (host === 'vc.vi.fyi') {
    const targetUrl = new URL('/#showcase', CANONICAL_ORIGIN);
    return Response.redirect(targetUrl.toString(), 301);
  }

  // 2. All defensive, www, and legacy domains -> 301 canonical alumnifoundry.org
  // Covers: www.alumnifoundry.org, alumnifoundry.com (+www), xiaoyouchuang.org (+www),
  // xiaoyouchuang.com (+www), found.weiai.ai, vifound.weiai.ai, found.vi.fyi,
  // f.vi.fyi, vifound.vi.fyi.
  const targetUrl = new URL(url.pathname + url.search, CANONICAL_ORIGIN);
  return Response.redirect(targetUrl.toString(), 301);
}
