# Medi Fly — Airlines Expert website

A modern, responsive marketing site for Medi Fly, built from the company's
service deck (Nettoyage / Événementiel / Aérien).

Stack: **Next.js 14 (App Router) · React 18 · TypeScript · Tailwind CSS ·
Framer Motion · Lucide React**.

## Folder structure

```
app/
  layout.tsx        Root layout, fonts, SEO metadata
  page.tsx           Home page (assembles all sections)
  globals.css        Tailwind base + small utility classes
  icon.svg            Favicon
  api/contact/route.ts  Contact form endpoint (stub — see below)
components/
  Navbar.tsx, Hero.tsx, About.tsx, Services.tsx,
  Process.tsx, Values.tsx, Contact.tsx, Footer.tsx, Logo.tsx
lib/
  data.ts             All site copy in one typed place
public/
  robots.txt
```

## Run locally

Requires **Node.js 18.18+** (Node 20 LTS recommended).

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm run start
```

## Before you launch

1. **Contact form email delivery** — done. `app/api/contact/route.ts` sends
   real emails via Hostinger SMTP using Nodemailer. See
   "Configurer l'envoi d'email (Hostinger)" below for setup steps.
2. **Real logo** — `components/Logo.tsx` is a recreation of the Medi Fly
   mark (the source PDF only contains a flattened raster image, which
   can't be cleanly extracted as a vector). Drop in the real logo file
   under `public/` and swap the `<Logo />` usages for an `<Image />` tag
   if you'd rather use the original artwork.
3. **Social links** — the footer has LinkedIn/Facebook/Instagram icons
   pointing at `#` placeholders; update `components/Footer.tsx` with the
   real profile URLs (or remove the ones that don't apply).
4. **Google Maps embed** — the Casablanca office map in `Contact.tsx` uses
   the free, key-less `google.com/maps?q=...&output=embed` endpoint. For a
   more polished/branded map (custom pin styling, both offices on one
   map), swap in the Google Maps JavaScript API with a proper API key.

## Configurer l'envoi d'email (Hostinger SMTP)

Le formulaire de contact envoie un email via ta boîte Hostinger
(`president@mediflyexpert.com`) grâce à Nodemailer.

**1. Récupérer les identifiants SMTP dans hPanel**
- Connecte-toi à [hPanel](https://hpanel.hostinger.com).
- Va dans **Emails → Comptes email**, clique sur
  `president@mediflyexpert.com` puis sur **Configurer l'appareil email /
  Se connecter à un client mail**.
- Note ces informations (elles sont presque toujours les mêmes chez
  Hostinger, mais vérifie sur ta page) :
  - Serveur SMTP sortant : `smtp.hostinger.com`
  - Port : `465` (SSL) — ou `587` (TLS) si `465` est bloqué
  - Nom d'utilisateur : `president@mediflyexpert.com`
  - Mot de passe : **le mot de passe de la boîte mail**, pas celui de ton
    compte hPanel (si tu ne l'as plus, réinitialise-le depuis la même
    page).

**2. Créer le fichier `.env.local`**
```bash
cp .env.local.example .env.local
```
Ouvre `.env.local` et remplace `REPLACE_WITH_MAILBOX_PASSWORD` par le vrai
mot de passe de la boîte mail :
```
SMTP_HOST=smtp.hostinger.com
SMTP_PORT=465
SMTP_USER=president@mediflyexpert.com
SMTP_PASSWORD=ton_mot_de_passe_boite_mail
CONTACT_TO=president@mediflyexpert.com
```
Ce fichier n'est jamais envoyé sur Git ni publié (il est dans
`.gitignore`) — c'est fait exprès, pour ne jamais exposer le mot de passe.

**3. Installer et tester en local**
```bash
npm install
npm run dev
```
Ouvre http://localhost:3000#contact, remplis le formulaire et envoie-le.
Tu dois recevoir l'email dans `president@mediflyexpert.com` en quelques
secondes (pense à vérifier le dossier Spam la première fois).

Si tu vois une erreur, regarde le terminal où tourne `npm run dev` : le
message d'erreur SMTP exact s'affiche là (ex: mauvais mot de passe, port
bloqué, etc.).

**4. Configurer les mêmes variables en production**
Une fois le site déployé, il faut redéfinir ces mêmes variables
d'environnement sur l'hébergement (elles ne sont jamais lues depuis
`.env.local`, qui reste local à ta machine) :
- **Hostinger Node.js hosting** : hPanel → **Websites → Node.js** → ton
  app → section **Variables d'environnement** → ajoute `SMTP_HOST`,
  `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `CONTACT_TO` avec les mêmes
  valeurs que dans `.env.local`, puis redémarre l'app.
- **Vercel** (si tu déploies là-bas à la place) : Project Settings →
  Environment Variables, même principe.

**5. Vérifier que ça part bien en production**
Renvoie le formulaire de contact depuis le site en ligne. Si rien
n'arrive, vérifie dans les logs de l'app (hPanel → ton app Node.js →
Logs) — l'erreur exacte de `console.error("Contact form error:", ...)`
y apparaît.

## Deploying to Hostinger

Hostinger offers two relevant options:

**A. Hostinger with Node.js hosting (Business/Cloud/VPS plans)**
This keeps the contact form's API route working.
1. `npm run build` locally (or let Hostinger build it — check your plan's
   Node.js app setup screen).
2. In hPanel → **Websites → Node.js**, create a Node.js app, point it at
   this project, set the start command to `npm run start` and the Node
   version to 18+.
3. Upload the project (excluding `node_modules` and `.next`; Hostinger
   will run `npm install` and `npm run build` for you, or upload the
   already-built `.next` folder if you built locally).
4. Set the app's port to the one Hostinger assigns (Next.js reads
   `process.env.PORT` automatically).

**B. Static hosting (shared hosting plans)**
If you're on shared/static hosting only, export a static version:
1. Add `output: "export"` to `next.config.mjs`.
2. Remove or replace `app/api/contact/route.ts` (API routes aren't
   supported in a static export) — point the form at an external service
   instead (e.g. Formspree, Resend's hosted form endpoint, or a serverless
   function elsewhere).
3. Run `npm run build`; Next.js will output static files to `out/`.
4. Upload the contents of `out/` to your `public_html` folder via
   Hostinger's File Manager or FTP.

## Accessibility & performance notes

- All interactive elements have visible focus states and `aria-label`s
  where needed (menu button, social icons).
- `prefers-reduced-motion` is respected globally (see `globals.css`).
- The mobile menu is a fixed overlay (not an inline block), so opening it
  never reflows or shifts the page content, and nav labels use
  `whitespace-nowrap` with fixed gaps so they never overlap at in-between
  desktop widths.
- Section anchors use `scroll-margin-top` so anchored jumps/clicks land
  below the sticky header instead of underneath it.
