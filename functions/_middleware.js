export async function onRequest(context) {
  const url = new URL(context.request.url);
  const host = url.hostname.toLowerCase();

  // 1. Single-letter shortlink f.vi.fyi -> found.vi.fyi
  if (host === 'f.vi.fyi') {
    const targetUrl = new URL(url.pathname + url.search, 'https://found.vi.fyi');
    return Response.redirect(targetUrl.toString(), 301);
  }

  // 2. Closed-door pitch shortlink round.vi.fyi
  if (host === 'round.vi.fyi') {
    const targetUrl = new URL('/#core-pillars', 'https://found.vi.fyi');
    return Response.redirect(targetUrl.toString(), 302);
  }

  // 3. Investor shortlink vc.vi.fyi
  if (host === 'vc.vi.fyi') {
    const targetUrl = new URL('/#dealflow', 'https://found.vi.fyi');
    return Response.redirect(targetUrl.toString(), 302);
  }

  return context.next();
}
