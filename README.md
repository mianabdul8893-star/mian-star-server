# MIAN STAR — Agora Token Server (Voice ke liye)

Room mein "Voice connecting…" atki rehti hai to is server ki zaroorat hai.
Ye server har user ko 1 ghante ka voice token deta hai. App pehle se is
format mein token mangne ke liye tayyar hai:

    GET /token?channel=mianstar_room_222&uid=222  ->  { "token": "..." }
    GET /health                                   ->  { "ok": true }

## ⭐ Abdul ka SIRF EK STEP (sab se zaroori)

**Agora Certificate sirf server ke Secret / Environment settings mein
dalna hai. Chat mein kabhi nahi bhejna, app mein kabhi nahi dalna,
screenshot mein bhi nahi dikhana.**

Jis ke paas certificate ho, wo aap ki voice ka malik ban sakta hai.
Is liye ye step sirf aap khud karenge, main bhi nahi mangunga.

Certificate kahan milega: Agora Console (console.agora.io) → apna
MIAN STAR project → **Primary Certificate** → copy karein. Bas copy
karke seedha host ki secret setting mein paste kar dein, kahin aur nahi.

## Deploy — 2 tareeqay (ek choose karein)

### Tareeqa A: Render (FREE, card nahi chahiye) — recommended
1. render.com par account banayein (Gmail se ho jata hai).
2. Is package ko GitHub par ek private repo mein upload karein
   (ya mujhe bolein, main step-by-step bata dunga).
3. Render → New → Web Service → wo repo choose karein.
   Build: `npm install` — Start: `npm start` (render.yaml se khud bhar jayega).
4. **Environment** tab mein ek variable add karein:
   - Key: `AGORA_CERTIFICATE`
   - Value: Agora Console se copy kiya hua certificate (sirf yahan paste)
5. Deploy dabayein. Jo URL mile (masalan
   `https://mian-star-token.onrender.com`) wo **mujhe bhej dein** —
   URL secret nahi hai. Main usay app mein laga kar naya APK dunga.

Note: Render free plan par server so jata hai, pehli dafa voice
connect hone mein 30-60 second lag sakte hain. Baad mein paid plan
($7/month) se ye khatam ho jata hai.

### Tareeqa B: Firebase Cloud Functions (Blaze plan / card chahiye)
Computer par, is folder mein:
1. `firebase functions:secrets:set AGORA_CERTIFICATE`
   → certificate sirf wahan paste karein.
2. `firebase deploy --only functions:agoraToken`
3. Jo function URL mile wo mujhe bhej dein (URL secret nahi hai).

## Deploy ke baad check
Browser mein kholein: `SERVER-URL/health`
`{"ok":true,...,"certificateSet":true}` aaye to server tayyar hai.
Phir URL mujhe bhejein, main app mein laga dunga aur room voice
token ke saath connect hogi. Doosray phone se bhi test karenge.

## Security notes
- Token sirf `mianstar_` wale rooms ke liye banta hai, 1 ghante mein expire.
- Ek IP se minute mein 60 se zyada token nahi bante (rate limit).
- Agla step (server stage): app Firebase login token bhi bhejegī aur
  server sirf login users ko token dega. Abhi ke liye ye interim hai.
- Certificate kabhi leak ho jaye to Agora Console se foran
  **Reset Certificate** kar dein aur naya secret mein dal dein.
