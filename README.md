# MedPOS — Marketing Website

A fast, single-page marketing site for **MedPOS**, the offline pharmacy
management app. Its only job is to turn pharmacy owners into **demo requests**
that land in your email inbox.

It's a plain static site — just HTML, CSS and JavaScript. No build step, no
framework, no server. You can open `index.html` in a browser to preview it, and
host it for free almost anywhere.

```
medpos-site/
├─ index.html     ← all the page content
├─ styles.css     ← all the styling
├─ main.js        ← form handling + contact links
└─ README.md      ← this file
```

---

## 1. Connect the demo form to your email (5 minutes, free)

The demo form uses **[Web3Forms](https://web3forms.com)** — a free service that
emails you every submission. No account or backend of your own is required.

1. Go to **https://web3forms.com** and enter **your email address**
   (`ahsanzaka101@gmail.com`) to create a free **Access Key**. They email you the key.
2. Open `index.html`, find this line (near the demo form):

   ```html
   <input type="hidden" name="access_key" value="YOUR_WEB3FORMS_ACCESS_KEY" />
   ```

3. Replace `YOUR_WEB3FORMS_ACCESS_KEY` with the key you received.

That's it — every demo request now arrives in your inbox with the person's name,
pharmacy, phone, city and message. Until you do this, the form shows a friendly
"contact us on WhatsApp" message instead of failing.

> The access key is **safe to put in the public HTML** — it only lets a form
> send mail to *your* address, nothing else.

---

## 2. Add your phone / WhatsApp number

Open `main.js` and edit the `CONFIG` block at the very top:

```js
const CONFIG = {
  whatsapp: "923000000000",      // your number, international format, digits only
  phoneDisplay: "0300 0000000",  // how the number is shown on the page
  email: "ahsanzaka101@gmail.com",
  whatsappText: "Hi, I'd like a free demo of MedPOS for my pharmacy.",
};
```

- `whatsapp` must be the full international number with **no `+`, spaces or dashes**.
  A Pakistani number `0300 1234567` becomes `923001234567`.

The "Call / WhatsApp" links and the phone number in the demo section update
automatically.

---

## 3. Preview locally

Just open `index.html` in any browser. For a more accurate preview (so the
form's `fetch` works), run a tiny local server from this folder:

```bash
# Python (already on most machines)
python -m http.server 8080
# then open http://localhost:8080
```

---

## 4. Put it online for free

Any static host works. Easiest options:

### Option A — Netlify (drag & drop, no git needed)
1. Go to **https://app.netlify.com/drop**
2. Drag this whole `medpos-site` folder onto the page.
3. You get a live URL instantly. You can attach your own domain later.

### Option B — GitHub Pages
1. Push this folder to a GitHub repo.
2. Repo **Settings → Pages → Build and deployment → Deploy from a branch**.
3. Choose the `main` branch and `/ (root)` folder, save.
4. Your site goes live at `https://<username>.github.io/<repo>/`.

### Option C — Vercel
1. **https://vercel.com** → New Project → import the repo.
2. Framework preset: **Other**. No build command needed. Deploy.

---

## 5. Making edits

- **Wording / sections** → `index.html`
- **Colours, spacing, layout** → `styles.css` (brand colours are the CSS
  variables at the top: `--primary`, `--ink`, etc.)
- **Form behaviour / contact details** → `main.js`

The design uses the same brand colours and logo as the MedPOS app
(primary blue `#2563EB`, dark `#0f172a`, Inter font).
