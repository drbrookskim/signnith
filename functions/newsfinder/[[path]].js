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
  return new Response(res.body, { status: res.status, headers: new Headers(res.headers) });
}
