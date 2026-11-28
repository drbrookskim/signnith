export async function onRequest(context) {
  const url = new URL(context.request.url);
  const parts = context.params.path;
  const sub = Array.isArray(parts) ? parts.join('/') : (parts || '');
  const target = `https://drbrookskim.github.io/newsfinder/${sub}${url.search}`;

  const headers = new Headers(context.request.headers);
  headers.delete('host');
  const res = await fetch(target, {
    method: context.request.method,
    headers,
    body: ['GET', 'HEAD'].includes(context.request.method) ? undefined : context.request.body,
    redirect: 'follow',
  });

  const outHeaders = new Headers(res.headers);
  const ct = outHeaders.get('content-type') || '';
  if (ct.includes('text/html')) {
    let html = await res.text();
    html = html.replace(/(href|src)="\/(?!\/)/g, '$1="/newsfinder/');
    outHeaders.delete('content-length');
    outHeaders.delete('content-encoding');
    return new Response(html, { status: res.status, headers: outHeaders });
  }
  return new Response(res.body, { status: res.status, headers: outHeaders });
}
