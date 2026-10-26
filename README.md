# Jelly Briicks by Marutii Rocks

[![Live Demo](https://img.shields.io/badge/Demo-jelly--briccks.vercel.app-ff4400?style=for-the-badge&logo=vercel)](https://jelly-briccks.vercel.app)
[![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-13-FF0055?style=for-the-badge&logo=framer)](https://www.framer.com/motion/)

> **Materials that build what's next.**  
> A premium, Awwwards-inspired architectural and building-material platform engineered for **Jelly Briicks**, the consumer and commercial product line by **Marutii Rocks**.

---

## 🌐 Live Website

- **Production URL:** [https://jelly-briccks.vercel.app](https://jelly-briccks.vercel.app)
- **Deployment Platform:** Vercel

---

## 🏛️ Brand & Product Architecture

- **Consumer-Facing Brand:** **JELLY BRIICKS** — High-performance structural materials engineered for longevity.
- **Parent Company & Legacy:** **MARUTII ROCKS** — Three generations and five decades of quarrying, stone crushing, and material processing expertise.

### Core Product Portfolio
1. **Solid Cement Bricks:** Standard 4", Heavy Duty 6", and Structural 8" blocks (up to 12+ N/mm² compressive strength).
2. **Autoclaved Aerated Concrete (AAC) Blocks:** High thermal insulation (4-hour fire rating, 550-650 kg/m³ density).
3. **VSI Aggregates:** 6mm, 12mm, 20mm, and 40mm cubical aggregates shaped via Vertical Shaft Impactors for optimal concrete interlocking.
4. **Engineered Sand:** Hydro-cyclone washed M-Sand (Zone II Concrete), P-Sand (Zone IV Plastering), and C-Sand (Crushed Sand) with zero organic impurities.

---

## 🚀 Key Features & Experiences

- **🧱 Scroll-Driven Wall Assembly (`WallAssembly.jsx`):**
  An interactive scrollytelling section that deconstructs an exterior wall layer-by-layer as the user scrolls—stripping away Exterior Paint, Weatherproof Plaster, Solid Masonry, and Reinforced Concrete.

- **🗺️ Interactive Geographic Journey (`Journey.jsx`):**
  A bespoke interactive vector map illustrating the family's material migration across India:
  - **1975:** Bhuj, Kutch (Stone Crusher — The Beginning)
  - **1986:** Vijayawada (Sawmill Operations)
  - **1990:** Bengaluru / Nelamangala (Shiv Shakthi Stone Crusher)
  - **2006 – Present:** Bengaluru (Marutii Rocks Foundation)

- **👴 Archival Family Heritage (`Family.jsx`):**
  A museum-grade biographical tribute featuring authentic photography of the founding patriarchs (**Late Shri Dhanji Lal Parasiya** and **Late Shri Jayanthi Lal Dhanji Lal Parasiya**), utilizing a monochromatic archive finish that transitions to full color on interaction.

- **🌿 Sustainability Metrics (`Sustainability.jsx`):**
  Transparent data highlighting eco-responsibility: 0% riverbed depletion, 72-hour controlled mist-curing, and up to 30% HVAC reduction in AAC installations.

- **🔍 Dynamic SEO & Open Graph:**
  Equipped with `react-helmet-async` for route-specific titles, meta descriptions, and rich social media link previews across WhatsApp, Twitter, and LinkedIn.

- **✨ Cinematic Motion & Aesthetics:**
  - **Lenis Smooth Scroll:** Hardware-accelerated, inertia-based smooth scrolling.
  - **GSAP ScrollTrigger:** Multi-layered parallax pin states and text animations.
  - **Magnetic Buttons:** Interactive magnetic cursor tracking on primary actions.
  - **Obsidian & Rust Visual System:** Deep dark mode (`#080808`) balanced with warm stone and rust accents.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | [React 19](https://react.dev/) + [Vite 8](https://vitejs.dev/) |
| **Routing** | [React Router v7](https://reactrouter.com/) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) |
| **Animations** | [Framer Motion 13](https://www.framer.com/motion/) + [GSAP 3](https://gsap.com/) |
| **Smooth Scroll** | [Lenis (Studio Freight)](https://lenis.darkroom.engineering/) |
| **SEO & Head** | [react-helmet-async](https://github.com/staylor/react-helmet-async) |
| **Icons** | [Lucide React](https://lucide.dev/) |

---

## 📂 Project Structure

```text
jelly-briicks/
├── public/
│   ├── assets/              # High-resolution product renders, SVGs, and family archival portraits
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navigation.jsx   # Desktop & mobile responsive header
│   │   ├── Footer.jsx       # Global footer with direct navigation
│   │   ├── WallAssembly.jsx # Scrollytelling interactive wall layer component
│   │   ├── Sustainability.jsx # Eco-friendly structural metrics
│   │   ├── Magnetic.jsx     # Magnetic physics cursor wrapper
│   │   ├── ImageReveal.jsx  # Parallax image container
│   │   ├── SplitText.jsx    # Text reveal animation
│   │   └── SmoothScroll.jsx # Lenis wrapper configuration
│   ├── pages/
│   │   ├── Home.jsx         # Hero, product highlights, scrollytelling & specs
│   │   ├── About.jsx        # Unified About Us combining Journey & Family
│   │   ├── Journey.jsx      # Interactive map of historical milestones
│   │   ├── Family.jsx       # Archival generational timeline
│   │   ├── Products.jsx     # Full catalog with category filters
│   │   ├── Applications.jsx # Structural use-cases & engineering guides
│   │   ├── Journal.jsx      # Articles, case studies, and insights
│   │   └── Contact.jsx      # Enquiry form & facility details
│   ├── App.jsx              # Application router & layout orchestration
│   ├── main.jsx             # React root with HelmetProvider
│   └── index.css            # Tailwind theme tokens & custom animations
├── index.html               # Base HTML with Open Graph & Twitter meta tags
├── package.json
└── vite.config.js
```

---

## ⚙️ Local Development

### Prerequisites
- Node.js (v18.0 or higher recommended)
- npm or pnpm

### Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/ShreyasVavley/JELLY-BRICCKS.git

# 2. Navigate to the project directory
cd JELLY-BRICCKS/jelly-briicks

# 3. Install dependencies
npm install

# 4. Start the local development server
npm run dev
```

Open your browser at `http://localhost:5173`.

---

## 🏗️ Production Build

To test or generate a production build:

```bash
cd jelly-briicks
npm run build
```

The compiled assets will be output in `jelly-briicks/dist/`.

---

## 📄 License & Attribution

Designed and developed for **Jelly Briicks** & **Marutii Rocks**.  
All rights reserved.
