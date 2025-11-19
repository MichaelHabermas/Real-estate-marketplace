# Tasks

## Epics

### Epic 1: Project Setup ✅

- PR: Initialize Vite + React + TS + Tailwind v4 + shadcn ✅
  - ✅ Commit 1: npx create-vite@latest + TS template
  - ✅ Commit 2: Install & configure Tailwind v4 + postcss + autoprefixer
  - ✅ Commit 3: npx shadcn@latest init + utils/cn setup
  - ✅ Commit 4: Add lucide-react icons

### Epic 2: Routing & Layout

- PR: Add React Router + basic layout
  - Commit 1: Install react-router-dom
  - Commit 2: Create App.tsx with routes: /, /listing/:id, /create, /edit/:id
  - Commit 3: Add Navbar + responsive layout component

### Epic 3: State & Persistence

- PR: ContextAPI with localStorage
  - Subtasks:
    - Create context/types.ts (Property interface)
      - Create usePropertyContext with CRUD + load/save localStorage
    - Seed 10 sample listings on first load

### Epic 4: Home Page & Search

- PR: Home page with search + filters + grid
  - Commit 1: SearchFilters component (text, price range slider, selects)
  - Commit 2: PropertyGrid + PropertyCard (shadcn Card + Carousel for images)
  - Commit 3: Filter logic in Home page using store

### Epic 5: Property Detail Page

- PR: Listing detail view
  - Commit 1: PropertyDetail component
  - Commit 2: Image carousel + details layout
  - Commit 3: Edit/Delete buttons (seller actions)

### Epic 6: Create / Edit Forms

- PR: Create & Edit forms with validation
  - Commit 1: Install react-hook-form + zod + @hookform/resolvers
  - Commit 2: PropertyForm component (shared create/edit)
  - Commit 3: Image URLs multi-input (comma separated or repeater)
  - Commit 4: Zod schema + form submit to store

### Epic 7: Polish & Deploy

- PR: Responsiveness + minor fixes
  - Commit 1: Mobile fixes (grid, filters sheet/drawer)
  - Commit 2: Loading states + empty states
  - Commit 3: Add favicon + meta tags
- PR: Netlify deploy config
  - Commit: Add netlify.toml + _redirects if needed
