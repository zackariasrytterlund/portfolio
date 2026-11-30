# Byggplan: Portfolio (HTML + CSS)

**Live:** https://zackariasrytterlund.github.io/portfolio/

Sajten byggs från Figma-filen [Min Portfolio](https://www.figma.com/design/P29nKuCwQAzURb0Zy3SA3w/Min-Portfolio).
Den ska följa designen exakt och vara responsiv.
Vi jobbar ett steg i taget. Varje steg avslutas med en commit och en push till GitHub.

## Beslut (2026-11-12)

| Fråga | Beslut |
|---|---|
| Teknik | HTML, vanlig CSS och lite JavaScript (bara för mobilmenyn och slidern) |
| Sidor | Startsidan först. Undersidorna (Case, About, Contact) byggs sist, när de är designade i Figma |
| Dark mode | Ja, följer besökarens systeminställning (`prefers-color-scheme`) |
| Content slider på mobil | Visas igen med 223 × 279 px kort, som i Figma (2026-11-30) |
| Bilder | Grå platshållare i rätt format. Byts mot riktiga bilder i `images/` senare |
| About-länken | Leder till Kompetenser, eftersom Om mig-sektionen är borttagen (2026-11-23) |
| Contact-länken | Öppnar mejl med `mailto:` (Figma-annotation) |
| Kategorikort | Digital Design till vänster även på mobil (2026-11-23) |
| Navigation | Sticky på både desktop och mobil (2026-11-23) |
| Kursiv text på mobil | Ingen Inter Italic – rättat i Figma (2026-11-30) |
| Tools-listan | Figma, Adobe, Final Cut Pro och DaVinci Resolve på båda (rättat i Figma) |
| Variabler i Figma | Stavfel rättade (`text/secondary`, `border/*`) och scopes satta (2026-11-30) |
| Skärmar över 1440 px | Layouten fyller bredden upp till 2560 px. Sidomarginaler 32 → 64 px, all text växer upp till 30 %, hero och sliderkort ryms alltid på skärmen. Navigeringen går ut till kanterna (2026-11-30) |
| Projektinfo | Hämtas från lagret "Text behind" i varje Work-instans i Figma |
| Repo | Publikt repo `zackariasrytterlund/portfolio` som publiceras med GitHub Pages |

## Källor i Figma

| Del | Desktop (1440) | Mobil (375) |
|---|---|---|
| Hela startsidan | `38:303` | `38:403` |
| Dark mode | `38:420` | `38:437` |
| Komponenter | Sidan *Components* (`9:77`) | |
| Textstilar | Sidan *Styles* (`1:250`) | |

## Design-tokens (från Figma-variabler)

| Token | Värde |
|---|---|
| Palett (Primitives) | Neutral 100–600, Main Blå, Accent Lime, Extra (orange) |
| `background/primary` | `#F4F7FA` Neutral/100 (dark mode `#101820` Neutral/600) |
| `text/primary` | `#101820` Neutral/600 (dark mode `#F4F7FA` Neutral/100) |
| `text/secondary` (hover) | `#64788B` Neutral/400 (dark mode `#A8B8C7` Neutral/300) |
| `text/tertiary` | `#A8B8C7` Neutral/300 (dark mode `#64788B` Neutral/400) |
| `text/1 Heading` (accent) | `#2A67D8` Main Blå/500 (dark mode `#B8F029` Accent Lime/400) |
| 1 Heading | Sarpanch Black, versaler, 230 px (mobil 64 px), radhöjd 184 px (mobil 51 px), letter-spacing −4 % |
| 2 heading | Sarpanch Black, versaler, 80 px (mobil 20 px), radhöjd 111 px (mobil 28 px) |
| Heading 2 (projektnamn) | Space Grotesk Bold, 40 px (mobil 24 px) |
| Sub-Heading | Space Grotesk Medium, 32 px (mobil 24 px), radhöjd 41 px (mobil 31 px) |
| Body | Inter Regular, 20 px (mobil 16 px), radhöjd 24 px (mobil 19 px) |
| Link S | Inter Regular, 20 px (mobil 16 px) |
| Link L | Inter Regular, 64 px (mobil 40 px) |
| Grid | Desktop: 12 kolumner, 32 px marginal. Mobil: 6 kolumner, 16 px marginal. Sektionerna använder 16 px gap |
| Hörnradie | 32 px (mobil 16 px) |
| Dark mode | Följer besökarens systeminställning (Figma: Color – Dark Mode) |

## Filstruktur

```
index.html
css/
  reset.css       – nollställning av webbläsarens standardstilar
  tokens.css      – färger, typsnitt och avstånd som CSS-variabler (inkl. dark mode)
  layout.css      – grid, containers och brytpunkter
  components.css  – nav, länkar, media-kort och slider
  sections.css    – hero, selected work, kompetenser och footer
js/
  main.js         – mobilmeny, slider-pilar, projektklick och kopiera mejl
images/           – hero-desktop.png och hero-mobile.png (exporterade från Figma), projects/ (WebP) och icons/ (SVG)
videos/           – videorna i slidern (720 × 1280, H.264 utan ljud) och deras första bild (poster)
                    samt projektfilmerna i popupen: familjehem-16x9/9x16 (med ljud, stående på mobil)
                    och ton-demo/farmmate-demo (genomgång av Figma-prototyperna, utan ljud)
```

## Arbetssätt per steg
1. Hämta rätt ram från Figma (design context och skärmdump).
2. Bygg HTML och CSS.
3. Jämför i webbläsaren med Figma, både på 1440 px och 375 px.
4. Commit med meddelandet `Steg N: …` och push.

## Förhandsvisning
Starta en lokal server i projektmappen och öppna http://localhost:5500 (eller använd Live Server i VS Code):

```bash
python3 -m http.server 5500
```

Storlekarna skalar mjukt mellan mobil (375 px) och desktop (1440 px) med `clamp()`. Vid 768 px och uppåt används 12 kolumner. Över 1440 px fyller layouten bredden upp till 2560 px (`--page-max`). Sidomarginalerna växer till 64 px och all text växer upp till 30 % (styrs av blocket "Bredare än designen" i `css/tokens.css`). Navigeringen går alltid ut till skärmens kanter.

Sidan är testad på 320, 375, 767, 768, 1024, 1440 och 1920 px och har inget sidledsscroll på någon bredd.

## Steg

- [x] **Steg 0: Plan och repo.** Skriv den här planen, kör `git init` och skapa GitHub-repot.
- [x] **Steg 1: Grund.** `index.html`-skelett, reset, tokens (ljust och mörkt tema), typsnitt och grid och brytpunkter.
- [x] **Steg 2: Navigation.** Desktop-nav och mobilnav som öppnas och stängs (JS, `aria-expanded`).
- [x] **Steg 3: Link-komponent.** Lägena Default och Hover i storlekarna S och L. Hover-rörelsen görs i CSS.
- [x] **Steg 4: Hero.** Rubriken och bento-rutnätet med Media Cards (16:9, 4:5 och 5:4).
- [x] **Steg 5: Content slider.** Horisontell slider med scroll-snap och fungerande pilar.
- [x] **Steg 6: Arbeten.** Projektlistan (nr, projekt, roll, år och länk).
- [x] **Steg 7: Kompetenser.** Tools, Clients, Education och Hobbies.
- [x] **Steg 8: Text.** Om mig-sektionen.
- [x] **Steg 9: Dark mode.** Kontrollera mot Figmas dark mode-ramar och justera.
- [x] **Steg 10: Responsiv kontroll.** Testa på 375, 768, 1024 och 1440 px. Kontrollera tillgänglighet (kontrast, fokus och alt-texter).
- [x] **Steg 11: Publicera.** Slå på GitHub Pages och kontrollera den publicerade sajten.
- [ ] **Steg 12: Undersidor.** Case, About och Contact. *Väntar på design i Figma.*

### Del 2: ny design (2026-11-23)
Figma har fått en ny hero, en footer, ny sektionsordning och annotations för interaktion.

- [x] **Steg 13: Grund v2.** Typsnittet Sarpanch, nya textstorlekar (1 Heading, 2 heading, Heading 2), sticky nav, About → Kompetenser och Contact → `mailto:`.
- [x] **Steg 14: Hero v2.** "Digital Design • Filmmaking", två kategorikort med bilder och "Selected Work" med fyra projektrader.
- [x] **Steg 15: Projektrader med hover.** Desktop: kortet glider åt höger och projektinfo visas till vänster (Figma: Media Card Hover).
- [x] **Steg 16: Ny ordning och uppdaterade sektioner.** Om mig tas bort, Kompetenser får nya avstånd, slidern flyttas efter Kompetenser, får nya mått (704 × 880) och döljs på mobil.
- [x] **Steg 17: Footer.** Contact, mejladress som kopieras vid klick, ikoner för Instagram, TikTok och LinkedIn.
- [x] **Steg 18: Kontroll och publicering.** Dark mode, responsiv kontroll och tillgänglighet, sedan push till GitHub Pages.

### Del 3: Hero med bild och Selected Work (2026-11-30)
Figma har fått en ny Hero (Hero bild), en egen Selected Work-komponent med klickläge på mobil, en blå accentfärg, ny About Me-del och slidern på mobil igen. Arbeten-tabellen och kategorikorten är borttagna.

- [x] **Steg 19: Tokens v3.** Accentfärgen `#006699`, dark mode-färger för hover och tertiary från Figma, projektnamn 24 px på mobil.
- [x] **Steg 20: Hero v3.** "Digital Design" och "Videography" bredvid ett frilagt foto (Figma: Hero bild). Kategorikorten tas bort.
- [x] **Steg 21: Selected Work.** Egen sektion med blå rubrik, Arbeten-tabellen tas bort och projektraderna får ett klickläge på mobil (Figma: Work – Clicked).
- [x] **Steg 22: Slider.** Desktop 654 × 818 px, och slidern visas igen på mobil (223 × 279 px, 10 px mellanrum).
- [x] **Steg 23: Kompetenser / About Me.** Rubriken About Me, text om mig och nya listor.
- [x] **Steg 24: Kontroll och publicering.**

## Öppna frågor (tas upp när vi kommer dit)
- Projektraderna leder ingenstans än, eftersom case-sidorna inte är designade. Raden "Länk" i projektinfon behöver riktiga länkar.
- I Figma har mobilinstansen för TON fortfarande rubriken "PROJEKTET" i infon. Webbsidan visar "TON".
- Textstilarna Heading (132/56 px), 2 heading och 3 heading används inte på startsidan ännu, så de finns inte i koden.
- Mellanstorlekar (cirka 768–1024 px) finns inte i Figma. Där skalar vi mellan mobil och desktop.
