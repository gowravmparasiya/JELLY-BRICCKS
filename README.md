# Jelly Briicks by Marutii Rocks

![Jelly Briicks](https://img.shields.io/badge/Status-Live-success)
![React](https://img.shields.io/badge/React-19-blue?logo=react)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38B2AC?logo=tailwind-css)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-13-FF0055?logo=framer)

A premium, Awwwards-style architectural showcase for **Jelly Briicks** & **Marutii Rocks**—a leading manufacturer of solid cement bricks, premium aggregates, and construction materials. 

This platform was built to communicate legacy, structural integrity, and industrial precision through highly cinematic web experiences.

## 🚀 Key Features

- **Industrial UI/UX:** A dark, immersive "Obsidian & Rust" aesthetic utilizing glassmorphism and subtle grain textures.
- **Cinematic Storytelling:** 
  - **Lenis Smooth Scroll:** Fluid, physics-based inertia scrolling.
  - **GSAP ScrollTrigger:** Pinned, horizontal parallax scrolling sections.
  - **Magnetic Buttons:** Interactive CTA buttons that snap to the user's cursor.
- **Bespoke Animations:** 
  - **Hydraulic Crusher Wipe:** A custom, heavy-duty page transition where massive stone plates slam shut to reveal new routes.
  - **Staggered Text Reveals:** Typographic animations for headings.
- **Responsive Architecture:** Perfectly fluid grid and flex layouts adapting seamlessly from 4K displays down to mobile devices.

## 🛠️ Tech Stack

- **Framework:** React 19 + Vite 8
- **Styling:** Tailwind CSS v4
- **Routing:** React Router v7
- **Animation Engine:** Framer Motion 13 + GSAP 3
- **Scroll Engine:** Lenis (Studio Freight)
- **Typography:** Cormorant Garamond & Manrope

## 📂 Project Structure

The React application source code is located inside the `/jelly-briicks` directory.

```text
/jelly-briicks
├── src/
│   ├── components/      # Reusable UI (Navigation, Footer, Magnetic Buttons, SmoothScroll)
│   ├── pages/           # Route views (Home, Products, Journey, Family, Contact, etc.)
│   ├── App.jsx          # Route definitions & Hydraulic Crusher transition logic
│   ├── main.jsx         # React entry point
│   └── index.css        # Tailwind v4 theme and global CSS utilities
├── public/              # Static assets
└── package.json         # Project dependencies
```

## ⚙️ Getting Started

To run this project locally, ensure you have Node.js installed, then execute the following:

```bash
# 1. Navigate to the frontend directory
cd jelly-briicks

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

## 🏗️ Build for Production

```bash
cd jelly-briicks
npm run build
```
The optimized production files will be output to the `jelly-briicks/dist` directory.

---
*Built with precision and integrity.*
