# Improved Real Estate Marketplace MVP PRD

## 1. Overview

Frontend-only real estate marketplace. Buyers browse/search listings; sellers create/edit/delete. Deployable to Netlify.

## 2. Core Features

- Property CRUD (seller)
- Search & filters (buyer)
- Responsive grid/list view
- Property detail page
- Image gallery (multiple URLs)

## 3. Data Model

```ts
interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  location: string; // "City, State"
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  type: "house" | "apartment" | "condo" | "land";
  imageUrls: string[];
  createdAt: number;
  updatedAt: number;
}
```

## 4. State Management

ContextAPI + localStorage persistence.

## 5. Pages/Routes

- `/` → Home: search bar + filtered grid
- `/listing/:id` → Detail view
- `/create` → Create form
- `/edit/:id` → Edit form

## 6. Key Components (shadcn/ui)

- Card, Dialog, Form (with zod validation), Input, Select, Textarea, Button, Sheet, Carousel, Tabs, Badge, Separator
- Custom: PropertyCard, SearchFilters, ImageUploader (multiple URLs input)

## 7. Search & Filters

- Text search (title/location)
- Price range slider
- Type, bedrooms, bathrooms dropdowns
- Instant client-side filtering

## 8. Forms

React Hook Form + Zod schema validation.

## 9. Tech Stack

- Vite 5 + React 18 + TypeScript
- Tailwind CSS v4
- shadcn/ui (npx shadcn@latest)
- ContextAPI
- React Router v6
- Lucide icons
- localStorage sync

## 10. Deployment

`vite build` → Netlify static deploy.

## 11. MVP Deliverables

Fully functional CRUD + search app, 10+ sample listings, mobile-responsive, <2s load.
