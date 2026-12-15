<div align="center">

  <img src="public/favicon.svg" alt="Nexcy Icon" width="100" height="100" />

</div>

<div align="center">
  <h1 align="center">Nexcy - Digital Risk Protection Platform</h1>
  <p align="center">
    A one page <strong>agentic digital risk protection</strong> marketing site built with a terminal-inspired editorial design language.
  </p>
  <div align="center">
    <img src="https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black&style=for-the-badge" height="40" alt="React logo" />
    <img src="https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white&style=for-the-badge" height="40" alt="Vite logo" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=black&style=for-the-badge" height="40" alt="Tailwind CSS logo" />
  </div>
</div>

---

### What is it

**Nexcy** is a modern, single-page marketing site for an agentic digital risk protection company.  
It presents the platform, solutions, case studies and a demo booking form in one continuous editorial layout.

---

### Why it is

Digital risk protection is a dense, technical domain.  
**Nexcy** makes the value proposition clear through structured storytelling, a live console simulation, and a case file walkthrough that shows exactly how a threat moves from signal to takedown.

---

### What is the Problem

Most digital risk protection vendors:
- Present features as a list with no narrative thread
- Rely on analyst-heavy workflows that do not scale
- Fail to show the connection between detection, attribution and action

---

### What is the Solution

**Nexcy** introduces:
- **Agentic takedowns** that file, argue and confirm with registrars and platforms autonomously
- **Threat graphing** that connects every domain, handle, ad and listing into one operator picture
- **180+ surfaces** indexed across the public web, social, commerce and closed sources
- **A live console** showing signal-to-case in under three minutes with zero analyst queues
- **A case file walkthrough** from seed signal through attribution, filing and confirmation
- **Narrative intelligence** that maps how a false claim seeds, amplifies and launders across surfaces

---

### Result

A complete, production-ready marketing experience that:
- Communicates a complex platform in one focused scroll
- Builds trust through a transparent, step-by-step case file
- Converts interest into demo bookings with an inline validated form
- Runs at full fidelity on every screen from 360px to 1440px wide

---

### Technology Used

**Frontend:** React 19, Vite 8, Tailwind CSS 4  
**Icons:** lucide-react  
**Fonts:** Archivo (display and body), Open Sans (labels and data)  
**Package manager:** pnpm  
**Deployment:** any static host (Vercel, Netlify, S3)

---

### Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/muhammadtanveerabbas/nexcy.git
   cd nexcy
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Run the development server**
   ```bash
   pnpm dev
   ```

4. **Access the app**  
   Visit **[http://localhost:5173](http://localhost:5173)** in your browser.

5. **Production build**
   ```bash
   pnpm build
   pnpm preview
   ```

---

### Where things live

```
index.html                  page shell, fonts and meta tags
src/index.css               base styles and @theme tokens
src/style.js                shared class recipes
src/constants/index.js      all page copy and data
src/App.jsx                 section order
src/components/             one file per section
public/favicon.svg          the N mark
public/Hero-BG.jpeg         hero background
public/Platform.png         platform image
```

---

### Page sections

| Index | Section |
| --- | --- |
| 01 | Problem |
| 02 | Platform (dark) |
| 03 | Coverage |
| 04 | Solutions |
| 05 | Narrative intelligence |
| 06 | Outcomes |
| 07 | Deployment |
| 08 | Console (dark) |
| 09 | Case file (dark) |
| 10 | Compare |
| 11 | Industries |
| 12 | Engagements |
| 13 | Resources |
| 14 | Labs |
| 15 | FAQ |
| 16 | Demo |

---

### Design tokens

| Token | Value | Use |
| --- | --- | --- |
| `canvas` | `#F2F0ED` | page background |
| `ink` | `#0C0C0C` | main text and primary button |
| `accent` | `#FF4D00` | one signal orange, fills and CTAs |
| `night` | `#0C0C0C` | dark sections |
| `panel` | `#E7E6E4` | card backgrounds |
| `line` | `#D3CEC5` | 1px borders |

---

### Before you launch

1. Connect your form endpoint in `src/components/Demo.jsx`.
2. Replace placeholder legal text in `src/constants/index.js`.
3. Replace illustrative figures and outcome lines with your own measured results.
4. Swap the favicon and social preview if you rename the brand.

---

### License

Licensed under the **MIT License** open for personal, educational, and commercial use.

---

<div align="center">
Designed and developed with precision by <strong>Muhammad Tanveer Abbas</strong>
</div>
