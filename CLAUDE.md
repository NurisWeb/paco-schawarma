# PACO Schwarma — Projektdokumentation

## Projektübersicht

Moderne Landingpage für den lokalen Imbiss **PACO Schwarma**.
Wirkt wie eine professionelle Unternehmenswebsite, ist SEO-optimiert (Local SEO),
unterstützt Online-Vorbestellungen per Formular und ist auf einem Hetzner-Server deploybar.

---

## Tech Stack

| Technologie | Zweck |
|---|---|
| **Astro** (SSR, `output: 'server'`) | Framework |
| **`@astrojs/node`** | SSR Adapter für Hetzner/Node.js |
| **`@astrojs/react`** | React Islands für interaktive Komponenten |
| **ShadCN UI** (via React) | Moderne UI-Komponenten |
| **Tailwind CSS v4** | Styling |
| **`astro-capo`** | Optimierte `<head>`-Reihenfolge |
| **Nodemailer** | Bestellformular → E-Mail-Benachrichtigung |
| **TypeScript** | Durchgehend |

---

## Design-System (aus Screenshots abgeleitet)

### Farbpalette

```css
--color-bg:         #0a0a0a;   /* Fast Schwarz — Haupt-Hintergrund */
--color-bg-card:    #141414;   /* Etwas heller — Karten/Sektionen */
--color-bg-muted:   #1a1a1a;   /* Subtile Trennflächen */
--color-orange:     #FF4500;   /* Leuchtendes Orange — primäre Akzentfarbe */
--color-orange-dark:#CC3700;   /* Dunkleres Orange — Hover-States */
--color-white:      #FFFFFF;   /* Überschriften, primärer Text */
--color-muted:      #888888;   /* Sekundärer Text, Beschriftungen */
--color-border:     #222222;   /* Subtile Trennlinien */
```

### Typografie

| Rolle | Font | Stil |
|---|---|---|
| **Display / Hero** | Bebas Neue | Uppercase, extrem fett, condensed |
| **Distressed Akzent** | Rammetto One oder Rubik Dirt | Roh, unregelmäßig — für Sektions-Akzente |
| **Body / UI** | Inter oder Geist | Clean, lesbar |
| **Preise / Labels** | Inter Tight Bold | Kompakt |

Fonts via Google Fonts laden (oder self-hosted für Performance).

### Design-Sprache

- **Dark Premium Streetfood** — edgy, selbstbewusst, kein Kitsch
- Großflächige Food-Fotografie als Hintergrund/Akzent
- Bilder leicht rotiert/gestapelt (Handwerk-Sektion)
- Orange wird sparsam, aber kraftvoll eingesetzt: CTAs, Badges, wichtige Zahlen
- Kein Weißraum-Overload — dichte, energetische Komposition
- Feine Hexagon-Textur (`opacity: 0.05`) als Hintergrundmuster auf dunklen Flächen
- Alle Sektionsüberschriften in UPPERCASE Bebas Neue

### UI-Muster

- **Marquee-Ticker**: Laufender Text-Strip in Orange unter dem Hero
- **Badge**: Kleines oranges Label (`SIGNATURE`, `NEU`, etc.) über Karten
- **Info-Card**: Dunkle Karte mit subtiler Border für Adresse/Öffnungszeiten
- **Sterne-Bewertungen**: Gelbe Sterne, kompakte Review-Cards
- **CTA-Button**: Orange, Uppercase, leicht abgerundet, Pfeil-Icon rechts
- **Nav**: Minimalistisch — Logo links, 3–4 Links mittig, CTA rechts

---

## Seitenstruktur (finale Reihenfolge)

```
1.  Header / Nav
2.  Hero
3.  Handwerk (Über uns / Qualität)
4.  Menü
5.  Galerie
6.  Testimonials / Social Proof
7.  FAQ
8.  Bestellen (Formular)
9.  Kontakt / Contact Us
10. Komm Vorbei (Adresse + Öffnungszeiten)
11. Footer
```

---

## Sektionen — Detailbeschreibung

### 1. Header / Nav
- Logo links ("PACO Schwarma" oder Bild-Logo)
- Navigation: HANDWERK · MENÜ · BESTELLEN · ORT · FAQ · KONTAKT
- Rechts: Orange CTA-Button „BESTELLEN →"
- Sticky, auf Scroll leicht transparenter Dark-Background
- Mobile: Hamburger-Menü

### 2. Hero
- Vollbild-Hintergrund: Food-Fotografie (dunkel, appetitlich)
- Kleines Badge oben links (z.B. `// SPITZENQUALITÄT`)
- Headline (Bebas Neue, weiß/orange): z.B. **„DAS ECHTE SCHWARMA ERLEBNIS."**
- Subtext rechts: kurze Brand-Statement (2–3 Sätze)
- CTA: „Jetzt bestellen →" (Orange Button)
- **Marquee-Ticker** direkt darunter (Orange Strip):
  `TÄGLICH FRISCH • NACHTS BIS 22 UHR • 100% KALBFLEISCH • HAUSGEMACHT • KEIN HACK •`

### 3. Handwerk (Über uns / Qualität)
- Überschrift: `// DIE HARDWARE` (Orange, klein) + **„Handwerk Statt Massenware"**
- Akzent-Überschrift in Distressed-Font: *„Produktinfo"*
- Beschreibungstext (2 Absätze) über Fleischqualität, Marinade, Zubereitung
- Rechts: gestapelte/rotierte Food-Fotos
- Kleine Feature-Icons darunter (z.B. Holzkohle, Toum, Hausgemacht)

### 4. Menü
- Überschrift: **„Das Menü"** + Subline `KLEINE KARTE. MAXIMALER FOKUS.` (Orange)
- Hinweis: Preise inkl. MwSt. / Allergene auf Anfrage
- Layout:
  - **Featured Item** (groß, links, mit Foto + `SIGNATURE`-Badge)
  - **Arabi Teller** (mittelgroß, mit Foto)
  - **Kleinere Items** rechts: Falafel Wrap, Schwarma Fries
  - **Extra Saucen & Dips** (Leiste): Toum, Harissa, Hummus, Tahini — je 1,00€
  - **Getränke / Ayran**: Zitronen-Minz-Eistee, Dosen-Soda, Frischer Ayran

### 5. Galerie
- Masonry-Grid oder gleichmäßiges 3-spaltiges Grid
- Food-Fotos + Behind-the-Scenes vom Laden
- Hover: leichter Zoom-Effekt + Orange-Overlay
- Optional: Instagram-Feed-Anbindung (später)

### 6. Testimonials / Social Proof
- **Orangefarbene Sektion** (Kontrastwechsel!)
- Großes Zitat oben links: *„KRANK BESTES FLEISCH DER STADT."* mit TikTok/Instagram-Handle als Quelle
- 4 Sterne-Bewertungs-Cards nebeneinander (dunkle Cards auf Orange)
- Jede Card: ⭐⭐⭐⭐⭐ + kurzer Review-Text

### 7. FAQ
- Dunkler Hintergrund, zurück zum Dark-Theme
- Accordion-Komponente (ShadCN `Accordion`)
- Vorgeschlagene Fragen:
  - Kann ich vorbestellen?
  - Gibt es vegetarische Optionen?
  - Welches Fleisch verwendet ihr?
  - Liefert ihr auch?
  - Wo kann ich parken?
  - Sind Allergene gekennzeichnet?
  - Gibt es Gruppenrabatte?
- Überschrift: **„HÄUFIGE FRAGEN"** + Subline in Orange

### 8. Bestellen (Formular)
- Überschrift: **„JETZT VORBESTELLEN"**
- Felder: Name, Telefon, Abholzeit, Bestellung (Textarea), Anmerkungen
- Submit → `POST /api/order` → Nodemailer → E-Mail an Betreiber
- Erfolgs-/Fehlermeldung inline (kein Page-Reload)
- Rechtlicher Hinweis: „Mit dem Absenden akzeptierst du unsere Datenschutzerklärung."

### 9. Kontakt / Contact Us
- Telefon, E-Mail (klickbare Links)
- Optional: kurzes Kontaktformular (anderer Betreff als Bestellung)
- Social-Media-Links: Instagram, TikTok, Google Maps
- Überschrift: **„SCHREIB UNS"**

### 10. Komm Vorbei (Adresse + Öffnungszeiten)
- Links: Große Überschrift **„KOMM VORBEI."** mit Social-Icons darunter
- Rechts: Info-Card (dunkel, Border):
  - Adressblock mit „Route berechnen"-Link
  - Öffnungszeiten-Tabelle (Fr–Sa in Orange hervorgehoben für lange Öffnungszeiten)
- Optional: Google Maps Embed darunter (lazy loaded)

### 11. Footer
- Logo + Tagline
- Links: Impressum · Datenschutz · Legal · AGB (optional)
- Copyright: `© 2025 PACO Schwarma. Alle Rechte vorbehalten.`
- Minimal, dark, clean

---

## Projektstruktur

```
paco_schawarma/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.astro
│   │   │   └── Footer.astro
│   │   ├── sections/
│   │   │   ├── Hero.astro
│   │   │   ├── Marquee.astro
│   │   │   ├── Handwerk.astro
│   │   │   ├── Menu.astro
│   │   │   ├── Gallery.astro
│   │   │   ├── Testimonials.astro
│   │   │   ├── FAQ.astro              ← ShadCN Accordion (React Island)
│   │   │   ├── Order.astro            ← Bestellformular (React Island)
│   │   │   ├── Contact.astro
│   │   │   └── Location.astro
│   │   └── ui/                        ← ShadCN-Komponenten
│   ├── layouts/
│   │   └── BaseLayout.astro           ← astro-capo + alle Meta/OG Tags + JSON-LD
│   ├── pages/
│   │   ├── index.astro
│   │   ├── api/
│   │   │   └── order.ts               ← Nodemailer Endpunkt (POST)
│   │   ├── impressum.astro
│   │   └── datenschutz.astro
│   ├── lib/
│   │   └── mailer.ts                  ← Nodemailer Konfiguration
│   ├── data/
│   │   └── menu.ts                    ← Speisekarte als TypeScript-Objekt
│   └── styles/
│       └── global.css
├── public/
│   ├── images/
│   ├── fonts/                         ← Self-hosted Fonts (optional)
│   ├── og-image.jpg                   ← 1200×630px OG-Bild
│   └── favicon.ico
├── .env                               ← Alle Secrets (Mock-Werte vorhanden)
├── .env.example
├── astro.config.mjs
├── tailwind.config.mjs
└── CLAUDE.md
```

---

## SEO-Strategie

### Meta & Open Graph (via `astro-capo` in `BaseLayout.astro`)

```astro
<!-- Primary Meta -->
<title>{title}</title>
<meta name="description" content={description} />
<meta name="robots" content="index, follow" />
<link rel="canonical" href={canonicalUrl} />

<!-- Open Graph — Facebook, Instagram, WhatsApp, LinkedIn, Discord, Telegram, Pinterest -->
<meta property="og:type" content="website" />
<meta property="og:url" content={canonicalUrl} />
<meta property="og:title" content={title} />
<meta property="og:description" content={description} />
<meta property="og:image" content={ogImage} />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content={ogImageAlt} />
<meta property="og:site_name" content={siteName} />
<meta property="og:locale" content="de_DE" />

<!-- Twitter / X Card -->
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:site" content={twitterHandle} />
<meta name="twitter:title" content={title} />
<meta name="twitter:description" content={description} />
<meta name="twitter:image" content={ogImage} />
<meta name="twitter:image:alt" content={ogImageAlt} />

<!-- Pinterest -->
<meta name="pinterest:description" content={description} />
<meta name="pinterest:media" content={ogImage} />

<!-- App / Mobile -->
<meta name="theme-color" content={themeColor} />
<meta name="application-name" content={siteName} />
<meta name="mobile-web-app-capable" content="yes" />
<meta name="apple-mobile-web-app-title" content={siteName} />
```

### LocalBusiness JSON-LD Schema

```json
{
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "name": "PACO Schwarma",
  "image": "https://example.com/og-image.jpg",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "...",
    "postalCode": "...",
    "addressLocality": "...",
    "addressCountry": "DE"
  },
  "telephone": "...",
  "openingHours": ["Mo-Do 11:00-22:00", "Fr-Sa 11:00-23:00", "So 12:00-21:00"],
  "servesCuisine": "Schwarma, Döner, Wrap, Falafel",
  "priceRange": "€",
  "hasMenu": "https://paco-schwarma.de/#menu"
}
```

### Weitere SEO-Maßnahmen
- `@astrojs/sitemap` → automatische `sitemap.xml`
- `robots.txt` in `public/`
- Alle Bilder: `alt`-Attribute + WebP-Format via Astro `<Image />`
- Core Web Vitals: Bilder lazy-laden, kein CLS
- FAQ-Sektion: FAQ JSON-LD Schema für Google Rich Snippets

---

## Nodemailer — Bestellformular

### Formularfelder
- Name (Pflicht)
- Telefonnummer (Pflicht)
- Abholzeit (Pflicht)
- Bestellung / Freitext (Pflicht)
- Anmerkungen (optional)

### API Route `src/pages/api/order.ts`

```typescript
// POST /api/order
// Empfängt Formulardaten, sendet E-Mail via Nodemailer
// Antwortet mit { success: boolean, message: string }
```

### E-Mail-Versand
- **Transporter**: SMTP (konfigurierbar — Gmail, eigener Server, Brevo)
- **An**: Betreiber-E-Mail (`SMTP_TO` in `.env`)
- **Von**: `SMTP_FROM`
- **Betreff**: `Neue Vorbestellung von [Name] um [Uhrzeit]`
- **Body**: HTML-formatierte Zusammenfassung

---

## Umgebungsvariablen (`.env`)

Alle Werte sind mit **Mock-Daten vorbelegt** — nur echte Werte eintragen.

```env
# ─── Site ───────────────────────────────────────────────
SITE_URL=http://localhost:4321
SITE_NAME=PACO Schwarma
SITE_DESCRIPTION=Dein lokaler Döner & Schwarma Imbiss in Musterstadt – frisch, schnell, lecker.
SITE_LOCALE=de_DE
SITE_THEME_COLOR=#FF4500

# ─── Open Graph / Social ────────────────────────────────
OG_IMAGE_URL=http://localhost:4321/og-image.jpg
OG_IMAGE_ALT=PACO Schwarma – Döner & Schwarma in Musterstadt
TWITTER_HANDLE=@pacoschwarma

# ─── Social Media Links ─────────────────────────────────
SOCIAL_INSTAGRAM=https://instagram.com/pacoschwarma
SOCIAL_TIKTOK=https://tiktok.com/@pacoschwarma
SOCIAL_GOOGLE_MAPS=https://maps.google.com/?q=PACO+Schwarma

# ─── Kontakt & Adresse ──────────────────────────────────
CONTACT_PHONE=+49 123 4567890
CONTACT_EMAIL=info@paco-schwarma.de
ADDRESS_STREET=Musterstraße 1
ADDRESS_ZIP=12345
ADDRESS_CITY=Musterstadt

# ─── Öffnungszeiten ─────────────────────────────────────
OPENING_MON_THU=11:00–22:00
OPENING_FRI_SAT=11:00–23:00
OPENING_SUN=12:00–21:00

# ─── Google Maps ────────────────────────────────────────
GOOGLE_MAPS_EMBED_URL=https://www.google.com/maps/embed?pb=PLACEHOLDER

# ─── SMTP / Nodemailer ──────────────────────────────────
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=mail@example.com
SMTP_PASS=dein-passwort
SMTP_FROM=PACO Schwarma <noreply@paco-schwarma.de>
SMTP_TO=bestellungen@paco-schwarma.de
```

---

## Deployment auf Hetzner (Nginx + PM2)

```
Build:   npm run build
Start:   node dist/server/entry.mjs   (oder via PM2)
Port:    3000 (Nginx leitet weiter)
```

### Nginx-Konfiguration

```nginx
server {
    listen 80;
    server_name paco-schwarma.de www.paco-schwarma.de;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

SSL via `certbot --nginx`.

---

## Entwicklungs-Workflow

1. `npm create astro@latest` — Projekt aufsetzen
2. Adapter, React, Tailwind, astro-capo, ShadCN installieren
3. `BaseLayout.astro` mit allen Meta/OG-Tags und JSON-LD
4. `.env` mit Mock-Daten anlegen
5. Sektionen in Reihenfolge implementieren
6. React Islands: FAQ (Accordion), Bestellformular
7. API Route + Nodemailer verdrahten
8. SEO-Check (Lighthouse, schema.org Validator)
9. Deployment-Test auf Hetzner

---

## Was noch offen ist

- Echtes Logo / Bildmaterial von PACO Schwarma
- Echte Speisekarte mit Preisen
- Echte Testimonials / Reviews
- Farbanpassungen falls Branding abweicht (aktuell: Orange #FF4500 + Black)
- Social-Media-URLs
- SMTP-Zugangsdaten für Produktiv-Server
