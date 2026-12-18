// MIAN STAR — Agora token server (Render / Railway / koi bhi Node host)
// App is format mein token mangti hai:
//   GET /token?channel=mianstar_room_222&uid=222   ->  { "token": "...", ... }
//   GET /health                                    ->  { "ok": true }
//
// DEPLOY PAR SIRF EK SECRET DALNA HAI:
//   AGORA_CERTIFICATE = Agora Console se copy karke host ke
//   Environment / Secret settings mein paste karein.
//   Chat mein, app mein, ya code mein kabhi nahi.
const http = require("http");
const { URL } = require("url");
const { makeToken } = require("./token-core");

const PORT = process.env.PORT || 3000;

// Simple rate limit: ek IP se 1 minute mein 60 token se zyada nahi.
const hits = new Map();
function rateLimited(ip) {
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter((t) => now - t < 60000);
  arr.push(now);
  hits.set(ip, arr);
  return arr.length > 60;
}

const server = http.createServer((req, res) => {
  const send = (code, obj) => {
    res.writeHead(code, { "Content-Type": "application/json", "Cache-Control": "no-store" });
    res.end(JSON.stringify(obj));
  };
  let url;
  try { url = new URL(req.url, "http://localhost"); } catch (e) { return send(400, { error: "bad url" }); }

  if (url.pathname === "/" || url.pathname === "/health") {
    return send(200, {
      ok: true,
      service: "MIAN STAR Agora Token Server",
      certificateSet: !!(process.env.AGORA_CERTIFICATE || "").trim(),
    });
  }
  if (url.pathname !== "/token") return send(404, { error: "not found" });
  if (rateLimited(req.socket.remoteAddress || "?")) return send(429, { error: "too many requests" });

  try {
    const out = makeToken({
      channel: url.searchParams.get("channel"),
      uid: url.searchParams.get("uid"),
    });
    return send(200, out);
  } catch (e) {
    return send(e.code || 500, { error: e.message });
  }
});

server.listen(PORT, () => console.log("MIAN STAR token server listening on " + PORT));
