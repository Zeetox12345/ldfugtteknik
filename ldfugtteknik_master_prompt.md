# Master Prompt: ldfugtteknik.dk — Next.js Hjemmeside

## Opgavebeskrivelse

Byg en komplet, professionel **Next.js** hjemmeside for **LD Fugtteknik** — en specialiseret fugtteknisk ydelse under LD Montage ApS. Hjemmesiden hedder ldfugtteknik.dk og henvender sig primært til **små og mellemstore vandværker** i Danmark.

Hjemmesiden er en **single-page marketing site** med anchor-baseret navigation. Der er **ingen backend, ingen formularer der sender data, ingen API-kald fra klientside**. Alle CTA-knapper og links leder udelukkende til:
- Telefon: `tel:20404206` (Jakob, 20 40 42 06)
- E-mail: `mailto:jakob@ldmontage.dk`

---

## Virksomhedsinfo

| Felt | Værdi |
|---|---|
| Navn | LD Fugtteknik (brand under LD Montage ApS) |
| Telefon | 20 40 42 06 |
| E-mail | jakob@ldmontage.dk |
| CVR | 46046412 |
| Website | ldfugtteknik.dk |

---

## Tech Stack & Projektopsætning

### Framework
- **Next.js** (App Router, `app/` directory)
- **TypeScript**
- **Tailwind CSS** til utility-baseret styling
- **Google Fonts** via `next/font/google`: `Montserrat` (overskrifter) + `Inter` (brødtekst)
- `next/image` til alle billeder (automatisk optimering, lazy loading, responsive srcset)
- Ingen tredjeparts UI-biblioteker — alt bygges fra bund

### Filstruktur (minimum)
```
app/
  layout.tsx          ← root layout med font-import og metadata
  page.tsx            ← single page, alle sektioner samlet
  globals.css         ← CSS custom properties (farver), global reset
components/
  Navbar.tsx
  Hero.tsx
  StatStrip.tsx
  Fugtcheck.tsx
  KompletAnlaeg.tsx
  Roerforing.tsx
  OnlineStyring.tsx
  Serviceaftale.tsx
  FAQ.tsx
  OmOs.tsx
  Kontakt.tsx
  Footer.tsx
public/
  (billeder downloades ikke — bruges via Unsplash Source API, se nedenfor)
```

### Dev-server
Kører på `http://localhost:3000`

### `next.config.js` — tillad Unsplash billeder
```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
}
module.exports = nextConfig
```

---

## Billeder — Unsplash Source (gratis, ingen API-nøgle krævet)

Alle billeder hentes fra Unsplash via direkte URL. Brug `next/image` med `fill` eller eksplicitte `width`/`height`. Disse er gratis til brug under Unsplash-licensen.

### Præcise billed-URL'er og placering

Brug altid parameteren `?auto=format&fit=crop&q=80` på Unsplash-URLs for optimal komprimering.

| Placering | Beskrivelse | URL |
|---|---|---|
| **Hero baggrund** | Industrielle vandrør i blåt lys — mørk, professionel atmosfære | `https://images.unsplash.com/photo-1504707748692-419802cf939d?auto=format&fit=crop&w=1920&q=80` |
| **Fugtcheck sektion** | Tekniker med måleudstyr i industrielt miljø | `https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=900&q=80` |
| **Komplet anlæg sektion** | Rør og ventiler i vandværk / pumpehus | `https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=80` |
| **Rørføring sektion** | Industripiper, metalliske rørføringer | `https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=80` |
| **Om os sektion** | Håndværker/tekniker på arbejde | `https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=900&q=80` |

### Vigtigt om billeder
- Brug `next/image` — aldrig `<img>` direkte
- Sæt `alt`-tekst på alle billeder (dansk, beskrivende)
- Hero-billedet skal have et **mørkt overlay** (gradient fra `rgba(10,37,64,0.75)` til `rgba(26,82,118,0.60)`) oven på billedet, så hvid tekst er fuldt læsbar
- I alle ikke-hero sektioner bruges billedet i en to-kolonne layout (tekst + billede side om side på desktop, stablet på mobile)
- Billeder skal have `priority` prop på hero-billedet, øvrige lazy-loadet

---

## Design & Visuel Identitet

### Farvepalet — "Vand"
Inspireret af danskevv.dk og konceptet "vand". Definér som CSS custom properties i `globals.css`:

```css
:root {
  --color-deep:       #0A2540;   /* Dybt havblåt — hero, footer */
  --color-mid:        #1A5276;   /* Mellemblåt — sektionsbaggrunde, hover */
  --color-accent:     #2E86C1;   /* Klar vandblå — CTA-knapper, ikoner */
  --color-light-blue: #AED6F1;   /* Lys himmelblå — dividers, subtle baggrunde */
  --color-white:      #FFFFFF;
  --color-off-white:  #F4F8FB;   /* Svagt blåtonet hvid — sektionsbaggrunde */
  --color-text:       #1C2833;   /* Brødtekst */
  --color-muted:      #5D6D7E;   /* Sekundær tekst, labels */
  --color-success:    #1E8449;   /* Grøn — checkmarks */
}
```

Tilsvarende Tailwind-farver tilføjes i `tailwind.config.js`:
```js
colors: {
  deep:    '#0A2540',
  mid:     '#1A5276',
  accent:  '#2E86C1',
  lblue:   '#AED6F1',
  offwhite:'#F4F8FB',
  muted:   '#5D6D7E',
  success: '#1E8449',
}
```

### Typografi
- `Montserrat` — overskrifter (h1–h4), eyebrow-labels, knapper
- `Inter` — al brødtekst, ingress, lister
- Eyebrow-labels: Montserrat, `font-semibold`, `tracking-widest`, `uppercase`, `text-accent`, `text-xs`

### Signaturelement
En subtil **vanddråbe-animation** i hero-sektionen — implementeret som inline SVG-cirkel med en CSS `@keyframes`-animation der udvider en ring og fader ud, gentaget hvert 3. sekund. Respekterer `prefers-reduced-motion`. Dette er det ene memorables, animerede element — resten af siden er stille og disciplineret.

```css
@keyframes ripple {
  0%   { transform: scale(0.5); opacity: 0.6; }
  100% { transform: scale(2.5); opacity: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .ripple { animation: none; }
}
```

### Design-principper
- Minimalistisk og tillidsbaseret — ingen travl grafik
- Sektioner skifter baggrund: `#FFFFFF` / `#F4F8FB` / `#0A2540`
- Professionelle kort: `bg-white rounded-lg shadow-sm` (box-shadow: 0 2px 12px rgba(10,37,64,0.08))
- Ingen reklameagtig tone
- Fuldt responsiv: mobile-first, Tailwind breakpoints `sm` (640), `md` (768), `lg` (1024), `xl` (1280)

---

## Navbar (`components/Navbar.tsx`)

- Sticky top (`sticky top-0 z-50`)
- Starttilstand: transparent baggrund, hvid tekst (oven på hero-billedet)
- Efter scroll > 60px: hvid baggrund med `backdrop-blur-md` og `shadow-sm`, tekst skifter til `text-deep`
- Brug `useEffect` + `window.scroll`-listener til at toggle klasse
- Logo: "LD Fugtteknik" i Montserrat bold, accent-farve
- Links: Fugtcheck · Komplet Anlæg · Rørføring · Serviceaftale · Om Os · Kontakt
- Højre side: en CTA-knap "Ring nu" → `tel:20404206` (accent-blå, lille)
- Mobile: hamburger-ikon (SVG, ingen bibliotek), slide-in menu med alle links
- Smooth scroll til anchor ved klik: brug `href="#fugtcheck"` etc. (Next.js Link eller plain `<a>`)

---

## Sektioner — indhold og layout

### SEKTION 1 — Hero (`components/Hero.tsx`)

**Layout:** Fuld skærm (`min-h-screen`), centered content, `relative overflow-hidden`

**Baggrund:**
- `next/image` med `fill` objektive og `objectFit="cover"`, `priority={true}`
- URL: `https://images.unsplash.com/photo-1504707748692-419802cf939d?auto=format&fit=crop&w=1920&q=80`
- Alt: "Industrielle vandrør i et pumpehus"
- Gradient overlay div oven på billedet: `absolute inset-0 bg-gradient-to-br from-[#0A2540]/80 to-[#1A5276]/65`

**Vanddråbe-animation:**
SVG-element placeret diskret (f.eks. nederst til højre eller som baggrundselement i hero):
```tsx
<svg className="absolute bottom-12 right-16 opacity-30 hidden lg:block" width="120" height="120" viewBox="0 0 120 120">
  <circle cx="60" cy="60" r="20" fill="none" stroke="#AED6F1" strokeWidth="2" className="ripple" style={{animationDelay: '0s'}} />
  <circle cx="60" cy="60" r="20" fill="none" stroke="#AED6F1" strokeWidth="1.5" className="ripple" style={{animationDelay: '1s'}} />
  <circle cx="60" cy="60" r="20" fill="none" stroke="#AED6F1" strokeWidth="1" className="ripple" style={{animationDelay: '2s'}} />
</svg>
```

**Tekst (z-index over overlay):**
- Eyebrow: "LD FUGTTEKNIK" — lille, caps, accent-farve, Montserrat
- H1: "Fugtsikring af vandværker" — stor, hvid, Montserrat bold (text-5xl md:text-6xl lg:text-7xl)
- Underoverskrift: "Vi måler først. Vi gætter ikke." — hvid, Inter, text-xl md:text-2xl, font-light
- Brødtekst: "Mange vandværker har en affugter — men er den tørre luft der, hvor kondensen opstår? Vi måler temperatur, dugpunkt og overfladetemperatur flere steder og leverer komplette løsninger med montage, rørføring og online styring." — hvid/80% opacity, Inter, max-w-2xl

**To CTA-knapper:**
- Primær: `<a href="tel:20404206">` — "Book fugtcheck" — `bg-accent hover:bg-mid text-white font-semibold py-3 px-7 rounded`
- Sekundær: `<a href="tel:20404206">` — "Ring: 20 40 42 06" — `border-2 border-white text-white hover:bg-white hover:text-deep font-semibold py-3 px-7 rounded`

---

### SEKTION 2 — Stat Strip (`components/StatStrip.tsx`)

**Baggrund:** `bg-deep` (mørk blå), hvid tekst
**Layout:** 4 kolonner på desktop, 2×2 grid på tablet, 1 kolonne på mobile

Faktabokse:
| Ikon (SVG) | Tal/Nøgleord | Tekst |
|---|---|---|
| Termometer SVG | **7–18 °C** | Grundvandstemperaturen gør rørfladerne kolde hele året |
| Vanddråbe SVG | **Dugpunkt** | Kondens opstår ikke ved høj RF alene — men når røroverfladen er koldere end luftens dugpunkt |
| Målepin SVG | **Ét målepunkt** | En fugtmåler ved affugteren viser ikke hvad der sker bag rør, ventiler og i hjørner |
| Advarsel SVG | **Rust & korrosion** | Kondens over tid skader rør, ventiler, el-tavler og bygningsdele |

Brug inline SVG-ikoner — ikke emoji — for et mere professionelt udtryk.

---

### SEKTION 3 — Fugtcheck (`components/Fugtcheck.tsx`)

**Anchor:** `id="fugtcheck"`
**Baggrund:** `bg-offwhite`
**Layout:** To kolonner på desktop — venstre: tekst + liste + CTA, højre: billede

**Billede (højre kolonne):**
- URL: `https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=900&q=80`
- Alt: "Tekniker udfører fugtmåling med professionelt måleudstyr"
- `rounded-lg overflow-hidden shadow-md`

**Indhold (venstre):**
- Eyebrow: "PRODUKT 1"
- H2: "Fugtcheck Vandværk"
- Ingress: "Et fugtcheck afklarer, om vandværkets nuværende affugtning faktisk virker i hele rummet — ikke kun ved affugteren. Vi måler temperaturer, relativ fugtighed og dugpunkt flere steder og sammenholder det med overfladetemperaturen på rør, ventiler og kolde installationer."

**Hvad vi måler (to-kolonne checklist med grønne checkmarks):**
- Lufttemperatur og relativ fugtighed
- Beregnet dugpunkt
- Overfladetemperatur på rør, ventiler og filtre
- Forskel på måling ved affugter og problemområder
- Luftbevægelse og "døde zoner"
- Eksisterende affugters placering, rørføring og afløb
- Styring, hygrostat og setpunkt
- Synlige tegn på kondens, rust, korrosion eller skimmel

**Fremhævet boks under listen:**
> "En overskuelig rapport med vurdering af kondensrisiko, anbefaling til forbedring og et konkret tilbud — klar til bestyrelsesmødet."
(`border-l-4 border-accent bg-white p-4 rounded italic text-muted`)

**CTA:** `<a href="tel:20404206">` — "Book fugtcheck — ring 20 40 42 06" — primær knap

---

### SEKTION 4 — Komplet Anlæg (`components/KompletAnlaeg.tsx`)

**Anchor:** `id="komplet-anlaeg"`
**Baggrund:** `bg-white`
**Layout:** Overskrift + ingress centreret, derunder 3-kolonne proceskort, derunder to-kolonne affugtertype-bokse + billede

**Billede:**
- URL: `https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=80`
- Alt: "Rør og ventiler i et vandværks pumpehus"
- Vises i højre kolonne i en to-kolonne layout (tekst+bokse til venstre, billede til højre) på desktop

**Indhold:**
- Eyebrow: "PRODUKT 2"
- H2: "Komplet affugtningsanlæg"
- Ingress: "Et korrekt anlæg handler ikke kun om maskinens størrelse. Det handler om at få tør luft frem til de steder, hvor kondensrisikoen er størst. Vi projekterer, monterer og indregulerer — fra første måling til idriftsættelse."

**3-kolonne proceskort (ikon + fase + beskrivelse):**
- 📐 **Projektering** — Teknisk opmåling, dimensionering og valg af affugtertype
- 🔧 **Montage** — Affugter, rørføring, følere, styring og eltilslutning
- 📊 **Indregulering** — Før/efter-måling og opsætning til online overvågning

Kortene: `bg-offwhite rounded-lg p-6 text-center shadow-sm`

**Valg af affugtertype — to bokse side om side:**

Boks 1 — Kondensaffugter (`border border-lblue rounded-lg p-6`):
- Egnet til rum over ca. 15 °C
- Lavt elforbrug pr. liter ved varme forhold
- OBS: Kapaciteten falder ved lave temperaturer

Boks 2 — Adsorptionsaffugter (`border-2 border-accent rounded-lg p-6 bg-offwhite`), mærket "Anbefales":
- Stabil drift ved lave temperaturer og lavt dugpunkt
- Velegnet til korrekt rørføring og online styring
- Anbefales til de fleste vandværker

**Afslutning:**
> "Vi vælger altid løsning på baggrund af måling — ikke antagelser."

**CTA:** `<a href="mailto:jakob@ldmontage.dk">` — "Få tilbud på komplet anlæg" — primær knap

---

### SEKTION 5 — Rørføring og Luftfordeling (`components/Roerforing.tsx`)

**Anchor:** `id="roerforing"`
**Baggrund:** `bg-deep` (mørk blå), hvid tekst
**Layout:** To kolonner — venstre: billede, højre: tekst + principper + fejlliste

**Billede (venstre):**
- URL: `https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=80`
- Alt: "Metalliske rørføringer i industrielt anlæg"
- `rounded-lg overflow-hidden opacity-90`

**Indhold (højre):**
- Eyebrow: "FAGLIG FORDYBELSE" (hvid/60%)
- H2: "En affugter virker kun dér, hvor luften kommer frem" (hvid)
- Brødtekst: "En affugter på gulvet behandler luften umiddelbart omkring sig. Men kondensrisikoen opstår typisk ved kolde rør, ventiler, filtre og hjørner med stillestående luft. Professionel affugtning handler om luftfordeling — ikke kun maskinkapacitet."

**To principper (to kortbokse, mørk baggrund med let border):**
Boks: `border border-white/20 rounded-lg p-5 bg-white/5`

1. **Tør luft hen til problemområderne**
   Indblæsning placeres, så tør luft bevæger sig hen over kolde rør, ventiler og udsatte zoner.

2. **Fugtig luft føres korrekt tilbage**
   Returluft/sug placeres for at undgå kortslutning, hvor tør luft returnerer direkte til affugteren.

**Typiske fejl vi finder (liste med ⚠️ ikon, hvid tekst):**
- Affugter i hjørne — udblæsning rammer væggen
- Sug og blæs sidder for tæt på hinanden
- Fugtføler placeret i tørzone ved affugter
- Ingen luftbevægelse bag rør og installationer
- Rørføring lavet uden beregning af tryktab
- Ingen dokumentation for effekt

**CTA:** `<a href="tel:20404206">` — "Hør om rørføring på jeres vandværk" — hvid outline-knap

---

### SEKTION 6 — Online Styring (`components/OnlineStyring.tsx`)

**Anchor:** `id="online-styring"`
**Baggrund:** `bg-offwhite`
**Layout:** Centreret overskrift + ingress, derunder 4-kolonne feature-grid (ikoner + tekst)

**Indhold:**
- Eyebrow: "SMART DRIFT"
- H2: "Online overvågning og alarm"
- Ingress: "Vi kan opsætte affugtningsanlægget til integration med vandværkets eksisterende styring, online overvågning eller SRO-løsning. Det giver driftspersonale og bestyrelse overblik over fugtniveau, driftstimer og alarmer."

**8-felts feature-grid (ikon + kort tekst):**
- 🟢 Drift/stop og alarmstatus
- 💧 Relativ fugtighed og dugpunkt, aktuelt
- 🌡️ Temperatur i kritiske zoner
- 🔔 Filteralarm og servicepåmindelse
- ⚡ Energiforbrug (ved monteret måler)
- 🔌 Ekstern start/stop og potentialfri alarm
- 📡 Modbus/BACnet (ved kompatibelt udstyr)
- 📋 Månedlig fugtrapport

Brug inline SVG-ikoner frem for emoji for et rent udtryk. Grid: `grid grid-cols-2 md:grid-cols-4 gap-4`

---

### SEKTION 7 — Serviceaftale (`components/Serviceaftale.tsx`)

**Anchor:** `id="serviceaftale"`
**Baggrund:** `bg-white`
**Layout:** To kolonner — venstre: indhold + checklist + CTA, højre: fremhævet boks

**Indhold:**
- Eyebrow: "PRODUKT 3"
- H2: "LD Serviceaftale Fugtteknik"
- Ingress: "En serviceaftale sikrer, at anlægget forbliver optimalt indstillet — og giver bestyrelsen dokumentation for, at vandværket er fugtsikret."

**Checklist (grønne checkmarks):**
- Årligt eller halvårligt eftersyn
- Kontrol og rens af filter, rotor, køleflade og ventilator
- Kontrol af afløb, afkast og varmelegeme/regenerering
- Test og kalibrering af følere
- Kontrol af styring og alarmer
- Fugtmåling og dugpunktsvurdering ved kritiske rør
- Servicejournal og anbefalinger til forbedring

**Fremhævet boks (højre kolonne):**
`bg-deep text-white rounded-lg p-8 shadow-lg`
> **Inkluderet: Årlig fugtrapport til bestyrelsen**
> Rapporten viser nuværende fugtniveau, dugpunkt, kondensrisiko, driftsstatus og anbefalinger — med billeder fra målepunkter og en klar konklusion.

CTA i boksen: `<a href="tel:20404206">` — "Hør om serviceaftale" — hvid outline-knap

---

### SEKTION 8 — FAQ (`components/FAQ.tsx`)

**Anchor:** `id="faq"`
**Baggrund:** `bg-offwhite`
**Layout:** Centreret, max-w-3xl, accordion

Brug React `useState` til at toggle åben/lukket tilstand per spørgsmål. Ikke `<details>/<summary>` — brug React for korrekt animation med Tailwind `transition-all`.

**Spørgsmål og svar:**

**Q: Hvad er RF?**
A: RF betyder relativ fugtighed, angivet i procent. Det viser, hvor tæt luften er på at være mættet med vanddamp ved den aktuelle temperatur.

**Q: Hvorfor er RF alene ikke nok at måle?**
A: 60 % RF er ikke det samme ved 8 °C som ved 20 °C. På vandværker skal RF altid vurderes sammen med temperatur og dugpunkt — ellers ser man kun en del af billedet.

**Q: Hvad er dugpunkt?**
A: Dugpunkt er den temperatur, ved hvilken luften bliver mættet med vanddamp. Hvis en røroverflade er koldere end luftens dugpunkt, opstår der kondens på røret.

**Q: Kan man beholde den eksisterende affugter?**
A: Nogle gange ja. Har den kapacitet nok, kan effekten ofte forbedres markant med bedre rørføring, placering, følerplacering eller styring. Vi vurderer det som en del af fugtchecket.

**Q: Hvornår vælger man adsorptionsaffugter frem for kondensaffugter?**
A: Typisk på kolde vandværker, ved kolde rør, eller når man skal holde dugpunktet lavt og stabilt hele året. Adsorptionsaffugtere er ikke afhængige af høj lufttemperatur for at levere fuld kapacitet.

**Q: Laver I eltilslutning?**
A: Eltilslutning udføres efter gældende regler og i samarbejde med autoriseret elinstallatør, hvor det kræves.

**Q: Kan anlægget kobles til online overvågning?**
A: Ja. Hvis affugter og styring understøtter det, kan der laves signaler for drift, alarm, fugt, temperatur, dugpunkt og service — til integration med vandværkets eksisterende automatik eller SRO-system.

---

### SEKTION 9 — Om LD Fugtteknik (`components/OmOs.tsx`)

**Anchor:** `id="om-os"`
**Baggrund:** `bg-white`
**Layout:** To kolonner — venstre: billede, højre: tekst + virksomhedsinfo

**Billede (venstre):**
- URL: `https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=900&q=80`
- Alt: "Tekniker udfører installation i industrielt miljø"
- `rounded-lg overflow-hidden shadow-md`

**Tekst (højre):**
- Eyebrow: "OM OS"
- H2: "LD Fugtteknik"
- Brødtekst:
  > LD Fugtteknik er en specialiseret ydelse under LD Montage ApS. Vi arbejder med fugttekniske løsninger til vandværker — fra første måling til komplet anlæg med montage, indregulering og service.
  >
  > Vores tilgang er enkel: vi måler og dokumenterer, inden vi anbefaler en løsning. Vi sælger ikke én bestemt affugtertype — vi vælger løsning efter de faktiske forhold på det enkelte vandværk.
  >
  > Vi har erfaring med opmåling, projektering, rørføring, montage og indregulering af affugtningsanlæg, og vi tilbyder serviceaftaler med årsrapport til bestyrelsen.

**Virksomhedsinfo boks** (`bg-offwhite border border-lblue rounded-lg p-6 mt-6`):
```
LD Montage ApS
CVR: 46046412
📞 20 40 42 06
✉️ jakob@ldmontage.dk
```

---

### SEKTION 10 — Kontakt (`components/Kontakt.tsx`)

**Anchor:** `id="kontakt"`
**Baggrund:** `bg-mid` (mellemblåt), hvid tekst
**Layout:** To kolonner — venstre: kontaktinfo, højre: to store CTA-knapper

**Kontaktoplysninger (venstre):**
- H2: "Kontakt os"
- Tekst: "Ring eller skriv til os. Vi svarer hurtigt og kommer gerne forbi til et uforpligtende fugtcheck."
- Jakob
- LD Fugtteknik / LD Montage ApS
- 📞 20 40 42 06
- ✉️ jakob@ldmontage.dk
- CVR: 46046412

**To store CTA-knapper (højre):**
- `<a href="tel:20404206">` — "📞 Ring: 20 40 42 06" — hvid baggrund, `text-deep`, stor, `py-5 px-10 text-lg font-bold rounded`
- `<a href="mailto:jakob@ldmontage.dk">` — "✉️ Skriv en e-mail" — hvid outline, hvid tekst, stor

---

### FOOTER (`components/Footer.tsx`)

**Baggrund:** `bg-deep`, hvid tekst, lille skrift

**Layout:** Tre kolonner på desktop

Kolonne 1 — Logo og tagline:
```
LD Fugtteknik
Fugtsikring af vandværker
```

Kolonne 2 — Navigation (links til sektioner):
Fugtcheck · Komplet Anlæg · Rørføring · Serviceaftale · Om Os · Kontakt

Kolonne 3 — Kontakt:
```
📞 20 40 42 06
✉️ jakob@ldmontage.dk
CVR: 46046412
```

**Bundlinje (border-top, center):**
```
© 2025 LD Montage ApS — CVR 46046412 — ldfugtteknik.dk
```

---

## Tekniske krav

### Next.js specifikt
- App Router (`app/` directory)
- `layout.tsx`: `<html lang="da">`, title "LD Fugtteknik — Fugtsikring af vandværker", meta description, Google Fonts via `next/font/google`
- `page.tsx`: importerer og renderer alle components i rækkefølge
- Alle components er `'use client'` kun hvis de bruger React hooks (Navbar scroll-listener, FAQ accordion) — ellers server components
- `next/image` til alle billeder, `remotePatterns` konfigureret til `images.unsplash.com`

### Smooth scroll
```css
html { scroll-behavior: smooth; }
```
Og i `tailwind.config.js`: `plugins: []` (ingen ekstra plugins nødvendige).

### CTA-links — ALLE knapper og links
```tsx
// Telefon
<a href="tel:20404206" aria-label="Ring til LD Fugtteknik på 20 40 42 06">
// E-mail
<a href="mailto:jakob@ldmontage.dk" aria-label="Send e-mail til jakob@ldmontage.dk">
```
Ingen `<form>`, ingen `onSubmit`, ingen fetch-kald til nogen backend.

### Tilgængelighed
- `lang="da"` på `<html>`
- Korrekt heading-hierarki: én `<h1>` i Hero, `<h2>` per sektion
- `aria-label` på alle telefon- og maillinks
- Fokus-styles synlige (`focus:ring-2 focus:ring-accent`)
- `alt`-tekster på alle billeder

### Responsivt layout
- Mobile-first med Tailwind breakpoints
- Navbar: hamburger på < `md`, fuld nav på `md` og op
- To-kolonne layouts: stablet på mobile (`flex-col`), side om side på `lg` (`flex-row`)
- Hero tekst: `text-4xl` på mobile, `text-6xl` på `lg`

### Pakkekrav (package.json dependencies)
```json
{
  "next": "latest",
  "react": "latest",
  "react-dom": "latest",
  "typescript": "latest",
  "tailwindcss": "latest",
  "postcss": "latest",
  "autoprefixer": "latest",
  "@types/react": "latest",
  "@types/node": "latest"
}
```

---

## Tone of Voice

- **Faglig og rolig** — ikke sælgende, ikke reklamepræget
- **Direkte og dokumenteret** — fakta frem for løfter
- **Tillidsbaseret** — vi måler, vi dokumenterer, vi anbefaler det rigtige
- **Ingen overdrivelser** — skriv IKKE "vi garanterer ingen kondens" — skriv "vi dimensionerer med fokus på at sænke dugpunktet og reducere kondensrisikoen"
- Dansk sprog, ingen anglicismer
- Henvend dig til vandværkets **driftspersonale og bestyrelse**

---

## Pakke-oversigt

Kan vises som tabel eller kort-grid et sted på siden (f.eks. mellem StatStrip og Fugtcheck):

| Pakke | Indhold | Henvendelse |
|---|---|---|
| **Fugtcheck** | Måling, rapport, anbefaling | Ring / mail |
| **Optimering** | Rørføring, luftfordeling, indregulering af eksisterende anlæg | Ring / mail |
| **Komplet anlæg** | Dimensionering, affugter, montage, styring, service | Ring / mail |
| **Serviceaftale** | Årligt eftersyn, fugtmåling, rapport til bestyrelse | Ring / mail |

---

## Særlige noter til bygger

1. **Vanddråbe-animation:** Subtil — ikke distraherende. Ringer der udvider sig og fader ud. Slås fra ved `prefers-reduced-motion`.
2. **Hero-overlay:** Altid et mørkt gradient-overlay oven på hero-billedet — hvid tekst skal have kontrastratio > 4.5:1.
3. **next/image:** Aldrig plain `<img>`. Hero: `fill` layout + `priority`. Øvrige: `width` og `height` angivet eksplicit.
4. **next.config.js:** `remotePatterns` for `images.unsplash.com` SKAL være sat — ellers crasher Next.js ved build.
5. **Ingen formularer:** Nul. Alle brugerinteraktioner er enten `tel:` eller `mailto:` links.
6. **CTA-knap styling:** Primær = `bg-accent hover:bg-mid text-white font-semibold py-3 px-7 rounded transition-colors`. Sekundær = `border-2 border-accent text-accent hover:bg-accent hover:text-white font-semibold py-3 px-7 rounded transition-colors`. Hvid variant (på mørk baggrund) = `border-2 border-white text-white hover:bg-white hover:text-deep`.
7. **Billede-fallback:** Hvis et Unsplash-billede ikke loader (netværksfejl), skal `next/image` vise en baggrund med en gradient i palettens farver — sæt en `bg-mid` baggrundfarve på billedwrapperen.
8. **Sektionsrækkefølge i `page.tsx`:** Navbar → Hero → StatStrip → Fugtcheck → KompletAnlaeg → Roerforing → OnlineStyring → Serviceaftale → FAQ → OmOs → Kontakt → Footer
9. **Dev-URL:** `http://localhost:3000`
