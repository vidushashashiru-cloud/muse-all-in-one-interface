# VIKKA AI

වෙනම web application එකක් — GitHub + Vercel + Muse AI සම්බන්ධ කරලා.
Live: https://muse-all-in-one-interface.vercel.app

## මොනවද තියෙන්නේ

- **Chat / prompt** — Video, Photo, Document, Search, Reminder වැඩ Muse AI ට කියන්න, file / video attach කරන්න පුළුවන් (Vercel Blob එකට upload වෙනවා, ලොකු video වලටත් හරි).
- **Output එක website එකෙන්ම** — Muse ඉවර කරපු වැඩ `results.json` එකට දානවා; website එකේ **Public link** + **Download** options දෙකම එක්ක පෙන්වනවා.
- **Facebook Pages** — Page එකක් add කරලා (browser එකේ save වෙනවා), title + hashtags + AI label එකත් එක්ක upload request එකක් යවන්න පුළුවන්. Upload එක කරන්නේ Muse (Facebook connector එක හරහා), post link එකයි analysis එකයි (views / likes / comments / shares) website එකේම බලන්න පුළුවන්.
- **PIN gate** — website එකට ඇතුළු වෙන්න අංක 6ක PIN එකක් ඕනේ. PIN එක කොහෙවත් save වෙන්නේ නෑ; එහි SHA-256 hash එක විතරක් Vercel env var එකක (`VIKKA_PIN_HASH`) තියෙනවා, `/api/pin` එකෙන් check කරනවා.

## වැඩ කරන හැටි (request bridge එක)

External website එකකට Muse agent එකට කෙලින්ම කතා කරන්න බෑ. ඒ නිසා:
1. Website එකේ prompt එක + attach කරපු file එකේ public URL එක + Facebook විස්තර එක්ක GitHub issue එකක් හැදෙනවා.
2. Muse ඒ issue එක කියවලා වැඩේ කරනවා (video edit, Facebook Page upload, analysis…).
3. Muse `results.json` එක update කරනවා — website එක ඒක කියවලා output එක පෙන්වනවා.

## Files

- `index.html` — VIKKA AI interface එක (PIN gate, chat, attach, Facebook Pages, output/analysis)
- `api/pin.js` — PIN එක check කරලා session token එකක් දෙනවා
- `api/upload.js` — Vercel Blob client-upload token endpoint එක (PIN token එක ඕනේ)
- `api/_auth.js` — PIN hash / token helpers
- `results.json` — output records (schema එක file එක ඇතුළේම තියෙනවා)
- `package.json` — `@vercel/blob` dependency එක

## Deploy

Vercel project එක මේ repository එකට සම්බන්ධයි — `main` එකට push වුණාම auto deploy වෙනවා.
ඕනේ env vars: `BLOB_READ_WRITE_TOKEN` (Blob store එක connect කරපුවාම auto හැදෙනවා), `VIKKA_PIN_HASH`.
