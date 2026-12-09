# Ice Cream Date Invitation 🍦

A static, one-page invitation website. No backend, no build step, no secrets.

## Files
- `index.html` – the page
- `css/style.css` – all styling
- `js/config.js` – **the only file you need to edit** (time + contact details)
- `js/main.js` – envelope, photo reveal, reply buttons
- `assets/portrait.jpg`, `assets/polar-logo.jpg` – your two images

## Preview in VS Code
1. Unzip, then `File > Open Folder…` and pick the `ice-cream-invite` folder.
2. Install the **Live Server** extension (Ritwick Dey) and click **Go Live** (bottom right).
   Or just double-click `index.html` to open it in a browser.
Alternative: `python3 -m http.server 8000` in the folder, then open http://localhost:8000

## Before sharing, edit `js/config.js`
- `TIME` → e.g. `"2:30 PM"`
- `PHONE` → WhatsApp number, digits only, international format (`0761234567` → `"27761234567"`)
- `EMAIL` → your email address
- Optional: `HER_NAME`, `YOUR_NAME`

## Deploy
Drag the folder onto Netlify Drop, or push to GitHub Pages / Cloudflare Pages / Vercel.
