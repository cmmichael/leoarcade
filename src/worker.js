// Leo's Arcade: closes the site outside operating hours.
// Open 8:00 am to 9:00 pm Pacific time (follows PST/PDT automatically).
// Outside those hours every page shows "Operating hours are over".

const OPEN_HOUR = 8;   // 8:00 am
const CLOSE_HOUR = 21; // 9:00 pm
const TIME_ZONE = "America/Los_Angeles";

function pacificHour(date) {
  const h = new Intl.DateTimeFormat("en-US", {
    timeZone: TIME_ZONE,
    hour: "numeric",
    hourCycle: "h23",
  }).format(date);
  return Number(h);
}

function isOpen(date = new Date()) {
  const h = pacificHour(date);
  return h >= OPEN_HOUR && h < CLOSE_HOUR;
}

const CLOSED_PAGE = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Operating hours are over · Leo’s Arcade</title>
<meta name="robots" content="noindex">
<meta name="theme-color" content="#0b0918">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Andika:wght@400;700&family=Luckiest+Guy&display=swap">
<style>
  :root{--bg:#0b0918;--ink:#f6f3ff;--muted:#a79fcb;--outline:#2a2140;--yellow:#f5be2c;
    --display:'Luckiest Guy','Arial Black',system-ui,sans-serif;--body:'Andika','Trebuchet MS',system-ui,sans-serif;color-scheme:dark}
  *{box-sizing:border-box}
  html,body{height:100%}
  body{margin:0;display:grid;place-items:center;padding:24px;background:var(--bg);color:var(--ink);font-family:var(--body);text-align:center;
    background-image:radial-gradient(1200px 500px at 15% -10%,rgba(154,90,214,.22),transparent 60%),radial-gradient(900px 500px at 100% 0%,rgba(47,134,224,.14),transparent 60%)}
  .moon{font-size:72px;line-height:1;margin-bottom:12px}
  h1{margin:0;font-family:var(--display);font-weight:400;font-size:clamp(36px,7vw,64px);line-height:1.05;letter-spacing:.02em;color:var(--yellow);
    text-shadow:2px 0 var(--outline),-2px 0 var(--outline),0 2px var(--outline),0 -2px var(--outline),0 6px 0 rgba(0,0,0,.35);text-wrap:balance}
  p{margin:16px auto 0;max-width:34ch;font-size:19px;color:var(--muted)}
  .hours{display:inline-block;margin-top:22px;font-weight:700;border:1px solid rgba(255,255,255,.14);border-radius:999px;padding:8px 18px;color:var(--ink)}
</style>
</head>
<body>
  <main>
    <div class="moon" aria-hidden="true">🌙</div>
    <h1>Operating hours are over</h1>
    <p>Leo’s Arcade is closed for the night. Come back in the morning!</p>
    <div class="hours">Open 8:00 am – 9:00 pm Pacific</div>
  </main>
</body>
</html>`;

export default {
  async fetch(request, env) {
    if (isOpen()) return env.ASSETS.fetch(request);

    // Let the favicon through so the closed page still has its icon.
    const url = new URL(request.url);
    if (url.pathname === "/favicon.svg") return env.ASSETS.fetch(request);

    return new Response(CLOSED_PAGE, {
      status: 503,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",
        "Retry-After": "3600",
      },
    });
  },
};

export { isOpen };
