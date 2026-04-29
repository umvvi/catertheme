# CaterTheme – Leila Hoen Catering Website

## 📁 Bestandsstructuur

```
catertheme/
├── index.html      → Homepage
├── services.html   → Servicepagina
├── contact.html    → Contactpagina
├── style.css       → Gedeelde CSS voor alle pagina's
├── main.js         → Gedeelde JavaScript voor alle pagina's
└── README.md       → Dit bestand
```

## 🚀 Hoe open je dit in VSCode?

1. Open de map `catertheme/` in VSCode via **File → Open Folder**
2. Installeer de extensie **Live Server** (door Ritwick Dey) als je die nog niet hebt
3. Rechtermuisknop op `index.html` → **"Open with Live Server"**
4. De website opent automatisch in je browser op `http://127.0.0.1:5500`

## 🎨 Kleuren (uit PvE)

| Naam             | HEX       | Gebruik                        |
|------------------|-----------|--------------------------------|
| Primair groen    | `#D5DFD9` | Navbar, footer, achtergronden  |
| Accent groen     | `#8EE4AF` | Knoppen, CTA, accenten         |
| Zwart            | `#000000` | Tekst                          |
| Wit              | `#FFFFFF` | Achtergrond pagina             |
| Lichtgrijs       | `#f0f4f2` | Sectie-achtergronden           |

## ✍️ Fonts (uit PvE)

- **Koppen / titels:** Playfair Display (Google Fonts)
- **Bodytekst:** Open Sans (Google Fonts)
- Worden automatisch geladen via Google Fonts in `style.css`

## 📄 Pagina's

### 1. `index.html` – Homepage
- Hero banner met CTA knoppen
- Over ons sectie (Leila Hoen)
- Diensten overzicht (4 kaarten)
- Klantreviews / testimonials
- Portfolio links
- CTA banner onderaan

### 2. `services.html` – Servicepagina
- Kernwaarden (creativiteit, kwaliteit, maatwerk, betrouwbaar)
- Diensten in detail (bruiloften, bedrijfsfeesten, themacatering, buffetten)
- Tarieven / prijzenpagina
- CTA banner

### 3. `contact.html` – Contactpagina
- Contactgegevens (telefoon, e-mail, adres, openingstijden)
- Google Maps placeholder
- Offerte-aanvraagformulier (met validatie)
- FAQ accordion

## 🖼️ Afbeeldingen toevoegen

Op dit moment staan er **placeholder teksten** waar afbeeldingen moeten komen.  
Vervang de `.img-placeholder` divs door echte `<img>` tags:

```html
<!-- Vervang dit: -->
<div class="img-placeholder">📸 Hero</div>

<!-- Door dit: -->
<img src="images/hero.jpg" alt="Catering evenement" />
```

Maak een map `images/` aan in de projectmap en zet je afbeeldingen daarin.

## ⚡ JavaScript functies (`main.js`)

- **Hamburger menu** – Navigatie inklapbaar op mobiel
- **Formulier validatie** – Verplichte velden worden gecheckt voor verzenden
- **FAQ accordion** – Vragen klappen open/dicht bij klikken
- **Scroll animaties** – Kaarten animeren wanneer ze in beeld komen

## 📱 Responsive

De website is volledig responsive:
- **Desktop:** 1200px max-width, meerdere kolommen
- **Mobiel:** (<768px) hamburger menu, alles 1 kolom

## 🗂️ Gebaseerd op

- **PvE:** PvE-2-CaterTheme.docx
- **Wireframes:** Figma – CaterTheme Wireframes (Desktop + Mobiel)
- **Kleuren & fonts:** Zie Vormgeving in PvE
