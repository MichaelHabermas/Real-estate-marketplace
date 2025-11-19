# Diagrams

## Architecture Diagram

```mermaid
flowchart TD
    A[Browser/Netlify] --> B[Vite + React + TS]
    B --> C[React Router\n(/, /listing/:id, /create, /edit/:id)]
    C --> D[Pages: Home | Detail | Create | Edit]
    D --> E[ContextAPI + localStorage]
    E --> F[Properties Array]
    B --> G[Tailwind v4 + shadcn/ui Components]
    G --> H[Card, Form, Carousel, Sheet, Input, etc.]
```

## Data Flow (CRUD + Search)

```mermaid
sequenceDiagram
    participant User
    participant HomePage
    participant Store
    participant localStorage

    User->>HomePage: Search / Filter
    HomePage->>Store: getFilteredProperties()
    Store-->>HomePage: Filtered list
    HomePage-->>User: Render Grid

    User->>CreatePage: Submit form
    CreatePage->>Store: addProperty(new)
    Store->>localStorage: persist()
    Store-->>CreatePage: Success

    User->>DetailPage: Click Edit/Delete
    DetailPage->>Store: updateProperty() / deleteProperty()
    Store->>localStorage: persist()
```

## Page Wireframe Flow

```mermaid
graph TD
    Home[Home /\nSearch + Filters + Grid] -->|click| Detail[Property Detail\nCarousel + Info + Edit/Delete]
    Home -->|Create| Create[Create Listing Form]
    Detail --> Edit[Edit Listing Form]
    Create --> Home
    Edit --> Detail
```

## Component Hierarchy

```mermaid
graph TD
    App --> Layout[Navbar + Outlet]
    Layout --> Home
    Layout --> Detail[PropertyDetail]
    Layout --> CreateEdit[PropertyForm]

    Home --> SearchFilters
    Home --> PropertyGrid
    PropertyGrid --> PropertyCard

    PropertyDetail --> Carousel
    PropertyDetail --> PropertyCard[larger]
    PropertyDetail --> Edit/Delete Buttons

    PropertyForm --> Form fields + Image URL repeater
    PropertyForm --> Zod + RHF validation
```

## Folder Structure

```mermaid
tree
folder src
  folder components
    SearchFilters.tsx
    PropertyCard.tsx
    PropertyGrid.tsx
    PropertyDetail.tsx
    PropertyForm.tsx
    ImageCarousel.tsx
    Navbar.tsx
  folder lib
    utils.ts (cn)
  folder store
    usePropertyStore.ts
  folder types
    index.ts (Property interface)
  folder pages
    Home.tsx
    ListingDetail.tsx
    CreateListing.tsx
    EditListing.tsx
  App.tsx
  main.tsx
  routes.tsx
```
