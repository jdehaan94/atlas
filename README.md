# Atlas

Atlas is a small country explorer built with Next.js App Router.

It lets users browse countries, search by name, filter by continent/language, sort alphabetically, and open a country detail page with resources and related countries from the same continent.
The UI is built with a mobile-first responsive design approach.
Pages are rendered server-side, while search and filter controls run in client components for interactivity.

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- CSS Modules
- Lucide icons
- GraphQL Countries API: [https://countries.trevorblades.com/graphql](https://countries.trevorblades.com/graphql)

## Features

- Country list page:
  - Search by country name
  - Sort by name (A-Z / Z-A)
  - Multi-select filters for continent and language
  - On mobile view, filters are opened through a modal
  - Filtering, sorting, and search are driven by query params for shareable URLs and persistent state
  - Empty-state messaging when no results match
- Country detail page:
  - Country information panel
  - External resources (Wikipedia, Google Maps, Google Images, Wikivoyage)
  - Related countries list by continent
  - 404 behavior for unknown country codes

## Project Structure (high level)

- `app/page.tsx` - home/listing page
- `app/country/[code]/page.tsx` - country detail page
- `app/lib/countries.ts` - GraphQL fetch helpers and response mapping
- `app/components/` - reusable UI components

## Getting Started

### Prerequisites

- Node.js `>= 20.12.0` (Node 22 LTS recommended)
- npm

### Install

```bash
npm install
```

### Run in development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` - start local dev server
- `npm run build` - build for production
- `npm run start` - run production build
- `npm run lint` - run ESLint
- `npm run test` - run unit tests once with Vitest
- `npm run test:watch` - run unit tests in watch mode

## Testing

- Unit tests are set up with Vitest + Testing Library + jsdom.
- Current test coverage is intentionally light and focused on core filter behavior in `app/lib/__tests__/applyCountryFilters.test.ts`.
- Run tests with:

```bash
npm run test
```

## Notes

- No environment variables are required for this project.
- Data is fetched server-side and normalized in `app/lib/countries.ts`.
- UI state for filters/search is URL-based for shareable links and reload persistence.
