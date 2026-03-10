# Portfolio — Next.js 15

A high-performance, security-focused personal portfolio built with **Next.js 15 App Router**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**.

## Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 15 (App Router) |
| Styling | Tailwind CSS v4 |
| Animations | Framer Motion |
| Icons | Lucide React |
| Language | TypeScript |

## Features

- 🚀 **Staggered hero animations** — Framer Motion word-by-word fade-in
- 🔒 **Secure contact form** — Next.js Server Actions, no client-side API loops
- 🎨 **Glass-card UI** — Custom Tailwind utilities with emerald glow effects
- 📜 **Scroll progress bar** — Live reading indicator in the navbar
- 🌑 **Dark-first design** — `#050505` base with emerald accent palette

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Project Structure

```
src/
├── app/
│   ├── actions.ts        # Server Actions (contact form)
│   ├── globals.css       # Global styles + glass-card / emerald-glow utilities
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Home page assembly
└── components/
    ├── Navbar.tsx        # Sticky nav + scroll progress bar
    ├── Hero.tsx          # Staggered headline animation
    ├── ProjectCard.tsx   # Reusable glass project card
    └── ContactForm.tsx   # Form with Server Action integration
```

## Tailwind Utilities

### `.glass-card`
Translucent surface with backdrop blur and a subtle border — used on all project cards and the contact form panel.

```css
background-color: rgba(255, 255, 255, 0.03);
backdrop-filter: blur(12px);
border: 1px solid rgba(255, 255, 255, 0.05);
border-radius: 1rem;
```

### `.emerald-glow`
Ambient glow applied on cards and CTA buttons. Intensifies on hover.

```css
box-shadow: 0 0 40px -10px rgba(16, 185, 129, 0.3);      /* resting */
box-shadow: 0 0 60px -10px rgba(16, 185, 129, 0.5);      /* hover  */
```
