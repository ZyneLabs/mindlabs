# MindLabs Development & Agent Guidelines

This document serves as the primary source of truth for architectural patterns, design systems, and coding standards. **All contributors and AI agents must follow these rules strictly.**

## 🚀 Core Technology Stack
- **Framework**: Next.js (App Router)
- **Language**: TypeScript
- **Package Manager**: `bun` (Always use `bun` for commands)
- **Styling**: Tailwind CSS (Native Oxide engine)
- **Components**: Shadcn UI (Radix-based foundation)
- **Icons**: Lucide React
- **Animations**: GSAP with `useGsap` utility hook

---

## 🏗️ Project Architecture

### Directory Structure
- `app/`: Routing, layouts, and page-level components.
- `components/`: UI components categorized by feature/section (e.g., `home/`, `services/`, `shared/`).
- `core/`: Business logic and shared resources.
    - `core/constants/`: Centralized data and content.
    - `core/types/`: Centralized TypeScript interfaces.
    - `core/lib/`: Utility functions and helpers (e.g., `utils.ts`).
    - `core/config/`: Application configuration.
    - `core/hooks/`: Custom React hooks.
    - `core/services/`: API services and data fetching.
- `public/`: Static assets (images, fonts).

### File Naming & Exports
**Rule**: Always follow these naming and export conventions:
1. **File Naming**: All files and directories must use `kebab-case` (e.g., `hero-section.tsx`, `about-page/`).
2. **Barrel Exports**: Every functional directory in `components/` must include an `index.ts` file that exports all sub-components.


### Data & Logic Pattern
**Rule**: Always separate Content/Data from the UI.
1. Define the data interface in `core/types/`.
2. Define the static content in `core/constants/`.
3. Export both via `index.ts` barrel files in their respective directories.
4. Import into the component using clean paths. This is non-negotiable for maintainability.

---

## 🧩 UI Component  Standards

### Modularization
**Rule**: Split complex pages into smaller, focused sub-components.
- Large sections (e.g., `ServiceHero`, `ServiceCard`) should reside in their respective feature folders (e.g., `src/components/services/`).

### Use Shadcn Components
**Rule**: Always use Shadcn components for UI elements. Never use raw HTML tags (e.g., `<button>`, `<input>`) if a Shadcn equivalent exists.
- **Button**: Use `Button` from `@/components/ui`.
- **Form Controls**: Use `Input`, `Textarea`, `Label`, and `Select`.
- **Layout**: Use `Card` for grid items and containers.
- **Feedback**: Use `Accordion` for FAQs and `Tooltip` for technical labels.

### Styling with Utility Classes
When using Shadcn components, prefer project-specific utility classes for high-fidelity styling:
- **Primary Buttons**: `<Button asChild className="btn-primary h-auto">`
- **Outline Buttons**: `<Button asChild className="btn-outline h-auto">`
- **Cards**: Use `rounded-[2rem]` and `ring-0` to maintain the MindLabs look.

---

## 🎬 Animations (GSAP)

### useGsap Hook
**Rule**: Always use the `useGsap` hook from `@/core/hooks/use-gsap` for GSAP animations.
- Never use manual `useEffect` with `gsap.context` cleanup.
- Pass a `scope` ref whenever possible to limit animation targeting.

```typescript
import { useGsap } from '@/core/hooks/use-gsap';
import { gsap } from 'gsap';

useGsap(() => {
  gsap.from(".reveal", { opacity: 0, y: 20 });
}, containerRef);
```

---

<!-- BEGIN:nextjs-agent-rules -->
## ⚠️ Agent Specifics: Next.js Version Warning
This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->
