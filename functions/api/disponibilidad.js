// Same-origin, read-only proxy to TablaVista's public availability for Pizza Posta.
// The admin does not send CORS headers, so the page asks this function instead.
const ADMIN = "https://admin.nexogrx.es";
const SLUG = "pizza-posta-demo";

export async function onRequestGet({ request }) {
  const q = new URL(request.url).searchParams;
  const date = q.get("date") || "";
  const pax = Number(q.get("pax"));
  if (!validDate(date) || !Number.isInteger(pax) || pax < 1 || pax > 20) {
    return json({ error: "bad_request" }, 400, "no-store");
  }
  const upstream = `${ADMIN}/api/public/availability?slug=${SLUG}&date=${date}&pax=${pax}`;
  try {
    const r = await fetch(upstream, {
      headers: { accept: "application/json" },
      cf: { cacheTtlByStatus: { "200-299": 20, "300-599": 0 }, cacheEverything: true },
    });
    const body = await r.text();
    const headers = { "content-type": "application/json; charset=utf-8", "cache-control": r.ok ? "public, max-age=20" : "no-store" };
    const retry = r.headers.get("retry-after");
    if (retry) headers["retry-after"] = retry;
    return new Response(body, { status: r.status, headers });
  } catch {
    return json({ error: "upstream_unreachable" }, 502, "no-store");
  }
}

// A real calendar date from yesterday (time-zone slack) up to 120 days ahead.
function validDate(s) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const d = new Date(s + "T00:00:00Z");
  if (Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== s) return false;
  const days = (d.getTime() - Date.now()) / 86400000;
  return days > -2 && days < 120;
}

function json(obj, status, cache) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": cache },
  });
}
