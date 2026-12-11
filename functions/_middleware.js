export async function onRequest(context) {
  const res = await context.next();
  const url = new URL(context.request.url);
  if (url.searchParams.get("icon") !== "classic") return res;
  const ct = res.headers.get("content-type") || "";
  if (!ct.includes("text/html")) return res;
  let html = await res.text();
  html = html
    .replace('href="manifest.json"', 'href="manifest-classic.json"')
    .replace('href="icons/icon-192.png"', 'href="icons/icon-classic-192.png"')
    .replace('href="icons/apple-touch-icon.png"', 'href="icons/icon-classic-180.png"');
  const headers = new Headers(res.headers);
  headers.delete("content-length");
  headers.set("cache-control", "no-store");
  return new Response(html, { status: res.status, statusText: res.statusText, headers });
}
