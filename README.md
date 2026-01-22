
# Lumina - Minimal Agency Portfolio Template

Lumina is a premium, high-performance landing page portfolio template designed for creative agencies, designers, and studios. It focuses on a **Pure White Minimal** aesthetic, prioritizing clarity, white space, and elegant typography.

## Tech Stack
- **Framework:** React 18+ (Vite)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v3
- **Animations:** Framer Motion
- **Icons:** SVG & Unicode refined icons

## Dependencies
- `react`, `react-dom`
- `framer-motion`
- `lucide-react` (optional, currently using custom SVGs/Icons)
- `tailwindcss`, `autoprefixer`, `postcss`

## Installation
1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```

## Running Development Server
Run the local dev server at `http://localhost:5173`:
```bash
npm run dev
```

## Folder Structure
- `src/components/`: Reusable UI sections (Hero, About, etc.)
- `src/pages/`: Page-level components.
- `src/data/`: Centralized content in `dummy.ts`.
- `src/App.tsx`: Root component.

## Customization Guide

### 1. Changing Content
All text, images, and lists are managed in `src/data/dummy.ts`. Simply edit the `siteData` object to update the entire website content.

### 2. Changing Theme & Colors
The project uses Tailwind CSS. To change the primary colors, update the classes in the components or modify the `tailwind.config.js` (if available) or directly edit the background utility classes (e.g., `bg-white`, `bg-gray-900`) in the `.tsx` files.

### 3. Adjusting Animations
Animations are powered by Framer Motion. You can adjust durations, delays, and types (fade, slide) by editing the `initial`, `whileInView`, and `transition` props in each component.

## Notes
- **Static Template:** This version is a pure frontend implementation (No Backend, No API).
- **Marketplace Ready:** Optimized for performance and clean code, ready for listing on platforms like ThemeForest or Gumroad.
- **Responsive:** Fully tested for mobile, tablet, and desktop views.
