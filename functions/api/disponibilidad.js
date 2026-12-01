// Same-origin, read-only proxy to TablaVista's public availability for Pizza Posta.
// The admin does not send CORS headers, so the page asks this function instead.
const ADMIN = "https://admin.nexogrx.es";
const SLUG = "posta";

export async function onRequestGet({ request }) {
  const q = new URL(request.url).searchParams;
  const date = q.get("date") || "";
  const pax = Number(q.get("pax"));
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isInteger(pax) || pax < 1 || pax > 20) {
    return json({ error: "bad_request" }, 400, "no-store");
  }
  const upstream = `${ADMIN}/api/public/availability?slug=${SLUG}&date=${date}&pax=${pax}`;
  try {
    const r = await fetch(upstream, {
      headers: { accept: "application/json" },
      cf: { cacheTtl: 20, cacheEverything: true },
    });
    const body = await r.text();
    return new Response(body, {
      status: r.ok ? 200 : r.status,
      headers: { "content-type": "application/json; charset=utf-8", "cache-control": "public, max-age=20" },
    });
  } catch {
    return json({ error: "upstream_unreachable" }, 502, "no-store");
  }
}

function json(obj, status, cache) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": cache },
  });
}
