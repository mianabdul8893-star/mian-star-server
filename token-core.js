// MIAN STAR — Agora RTC token core (shared by server.js and Firebase Functions)
// AGORA_CERTIFICATE sirf server secret / environment variable se aata hai.
// Certificate kabhi app mein, chat mein, ya is file mein nahi likhna.
const { RtcTokenBuilder, RtcRole } = require("agora-access-token");

// App ID public identifier hai (app mein bhi hai), secret nahi.
// Env AGORA_APP_ID set ho to wahi use hoga.
const DEFAULT_APP_ID = "e99ea6f39932493bbd6f6e3d1e51d06b";

function cleanChannel(raw) {
  const ch = String(raw || "").replace(/[^A-Za-z0-9_-]/g, "_").slice(0, 64);
  return ch;
}

function makeToken(query) {
  const appId = (process.env.AGORA_APP_ID || DEFAULT_APP_ID).trim();
  const certificate = (process.env.AGORA_CERTIFICATE || "").trim();
  if (!certificate) {
    const e = new Error("AGORA_CERTIFICATE server secret set nahi hai");
    e.code = 503;
    throw e;
  }
  const channel = cleanChannel(query.channel);
  // Sirf MIAN STAR rooms ke liye token bane, kisi aur channel ke liye nahi.
  if (!channel || !channel.startsWith("mianstar_")) {
    const e = new Error("channel mianstar_ se start hona chahiye");
    e.code = 400;
    throw e;
  }
  let uid = parseInt(query.uid, 10);
  if (!Number.isFinite(uid) || uid <= 0 || uid >= 2000000000) uid = 0;
  const expire = Math.floor(Date.now() / 1000) + 3600; // 1 ghanta
  // Publisher role: seat par baith kar bolne ke liye zaroori hai.
  const token = RtcTokenBuilder.buildTokenWithUid(
    appId, certificate, channel, uid, RtcRole.PUBLISHER, expire
  );
  return { token, rtcToken: token, uid, channel, expire };
}

module.exports = { makeToken, cleanChannel };
