import { SURVEYS } from "./surveys.js";

// Unbiased uniform pick using crypto randomness (rejection sampling).
function randomIndex(n) {
  const limit = Math.floor(0x100000000 / n) * n;
  const buf = new Uint32Array(1);
  do {
    crypto.getRandomValues(buf);
  } while (buf[0] >= limit);
  return buf[0] % n;
}

export function handleRequest(request, surveys = SURVEYS) {
  const url = new URL(request.url);
  const slug = url.pathname.replace(/^\/+|\/+$/g, "").toLowerCase() || "/";
  const pool = Object.hasOwn(surveys, slug) ? surveys[slug] : undefined;

  if (!pool || pool.length === 0) {
    return new Response("Niet gevonden", { status: 404 });
  }

  // 302 + no-store so browsers/CDNs never cache one specific choice.
  return new Response(null, {
    status: 302,
    headers: {
      Location: pool[randomIndex(pool.length)],
      "Cache-Control": "no-store",
    },
  });
}

export default {
  fetch(request) {
    return handleRequest(request);
  },
};
