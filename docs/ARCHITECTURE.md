# Architecture Guide

This document describes the architectural decisions and design patterns used in the Seattle Plumbing Directory project.

## Overview

The Seattle Plumbing Directory is a static site generator (SSG) application built with Astro. It generates HTML pages at build time from a JSON data source, requiring no server-side runtime.

## Architectural Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                        Build Pipeline                           │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐      │
│  │ companies.   │───▶│    Zod       │───▶│   Astro      │      │
│  │ json         │    │  Validation  │    │   Build      │      │
│  └──────────────┘    └──────────────┘    └──────────────┘      │
│                                                 │               │
│  ┌──────────────┐    ┌──────────────┐          │               │
│  │   Images     │───▶│    Sharp     │──────────┤               │
│  │   (public/)  │    │  Optimizer   │          │               │
│  └──────────────┘    └──────────────┘          ▼               │
│                                          ┌──────────────┐      │
│                                          │   dist/      │      │
│                                          │  (Static)    │      │
│                                          └──────────────┘      │
│                                                 │               │
└─────────────────────────────────────────────────│───────────────┘
                                                  │
                                                  ▼
                                          ┌──────────────┐
                                          │ GitHub Pages │
                                          └──────────────┘
```

## Design Patterns

### 1. Static Site Generation (SSG)

**Rationale:** The content is relatively static and doesn't require real-time updates. SSG provides:
- Excellent performance (pre-rendered HTML)
- No server costs
- Easy deployment to GitHub Pages
- Better SEO (fully rendered content)

### 2. Data-Driven Rendering

**Rationale:** All company content comes from a single JSON file to:
- Enable non-technical users to update content
- Ensure data consistency across pages
- Simplify content management without a CMS
- Allow version control of content

### 3. Build-Time Validation

**Rationale:** Using Zod schema validation at build time:
- Catches data errors before deployment
- Provides clear error messages
- Enforces data integrity
- Prevents invalid content from going live

### 4. Component Composition

**Rationale:** Reusable Astro components:
- Reduce code duplication
- Ensure consistent UI patterns
- Simplify maintenance
- Enable isolated testing

## Module Architecture

### Core Modules

```
src/lib/
├── schema.ts      # Zod schemas and validation
├── data.ts        # Data loading and querying
├── seo.ts         # SEO metadata generation
└── images.ts      # Image optimization paths
```

#### schema.ts

Responsibilities:
- Define Zod schemas for all data entities
- Export TypeScript types derived from schemas
- Provide validation helper functions
- Detect duplicate slugs

#### data.ts

Responsibilities:
- Load and parse companies.json
- Validate data against schema
- Cache validated data
- Provide query functions (getCompanies, getCompanyBySlug, etc.)

#### seo.ts

Responsibilities:
- Generate page titles and descriptions
- Build canonical URLs
- Create JSON-LD structured data
- Generate ItemList for directory pages

#### images.ts

Responsibilities:
- Map original image paths to optimized variants
- Generate srcset strings
- Provide sizes attribute values

### Component Hierarchy

```
BaseLayout.astro
├── SeoHead.astro
├── Nav.astro
├── <slot /> (page content)
└── Footer.astro

Page Components
├── CompanyCard.astro
├── ServiceList.astro
├── GalleryGrid.astro
└── TestimonialList.astro
```

## Data Flow

### 1. Build-Time Data Flow

```
companies.json
     │
     ▼
Zod Validation (schema.ts)
     │
     ▼ (valid)
Data Loader (data.ts)
     │
     ├──▶ getStaticPaths() (for [slug].astro)
     │
     └──▶ Page Components
              │
              ▼
         HTML Output
```

### 2. Image Pipeline

```
public/assets/companies/{slug}/*.jpg
     │
     ▼
validate-images.mjs (check existence)
     │
     ▼
optimize-images.mjs (generate variants)
     │
     ▼
public/assets/optimized/companies/{slug}/*-{width}.jpg
     │
     ▼
images.ts (generate srcset)
     │
     ▼
GalleryGrid.astro (<img srcset="...">)
```

## File Structure

```
pipe-dream-directory/
├── .github/workflows/     # CI/CD configuration
│   └── deploy.yml
├── public/                # Static assets
│   ├── assets/
│   │   ├── companies/     # Original images
│   │   └── optimized/     # Generated images
│   ├── robots.txt
│   └── favicon.svg
├── src/
│   ├── components/        # Reusable UI components
│   ├── data/              # JSON data source
│   ├── layouts/           # Page layouts
│   ├── lib/               # Core utilities
│   │   ├── __fixtures__/  # Test fixtures
│   │   └── *.test.ts      # Unit tests
│   ├── pages/             # Route definitions
│   └── styles/            # Global CSS
├── scripts/               # Build scripts
├── docs/                  # Documentation
├── astro.config.mjs       # Astro configuration
├── tailwind.config.mjs    # Tailwind configuration
├── vitest.config.ts       # Test configuration
└── package.json
```

## SEO Architecture

### Meta Tags

Every page includes:
- Unique `<title>` tag
- `<meta name="description">`
- `<link rel="canonical">`

### Structured Data

JSON-LD schemas used:
- **WebSite** (home page)
- **ItemList** (directory page)
- **LocalBusiness** (company profiles)

### Sitemap

Generated automatically by `@astrojs/sitemap` integration:
- Includes all static pages
- Includes all dynamic company pages
- Referenced in robots.txt

## Error Handling

### Build-Time Errors

| Error Type | Handler | Action |
|------------|---------|--------|
| Invalid JSON schema | Zod validation | Exit with code 1, print errors |
| Duplicate slugs | data.ts | Exit with code 1, list duplicates |
| Missing images | validate-images.mjs | Exit with code 1, list missing |

### Runtime Errors

Since this is a static site, runtime errors are minimal:
- Missing pages return 404.html
- All content is validated at build time
- No client-side data fetching

## Performance Considerations

### Image Optimization

- Generate responsive variants (480w, 960w, 1440w)
- Use srcset for browser selection
- Lazy loading for non-critical images
- Eager loading for above-fold images

### Page Load Optimization

- Pre-rendered HTML (no client-side rendering)
- Tailwind CSS purging unused styles
- Minimal JavaScript (only for hamburger menu)
- No external JavaScript libraries

### Caching

- Static assets can be cached indefinitely
- Build generates unique filenames for assets
- CDN-friendly output

## Testing Strategy

### Unit Tests

Test coverage for `src/lib/`:
- Schema validation (valid/invalid cases)
- Data loading and querying
- SEO generation
- Image path handling

### Integration Tests

Implicitly tested through build:
- Full build validates all components work together
- CI pipeline catches integration issues

### Test Data

Fixtures in `src/lib/__fixtures__/`:
- `companies.valid.json` - Valid test data
- `companies.duplicate-slug.json` - Duplicate slug test
- `companies.invalid-phone.json` - Invalid phone format test

## Security Considerations

- No user input processing
- No database or API connections
- External links use `rel="noopener noreferrer"`
- No third-party tracking scripts
- Content treated as plain text (no HTML rendering)

## Deployment Architecture

### GitHub Actions Pipeline

```
Push to main
     │
     ▼
Checkout & Setup
     │
     ▼
Install Dependencies (pnpm install --frozen-lockfile)
     │
     ▼
Lint & Format Check
     │
     ▼
Run Tests
     │
     ▼
Validate Data & Images
     │
     ▼
Optimize Images
     │
     ▼
Build Site
     │
     ▼
Deploy to GitHub Pages
```

### Environments

| Environment | Purpose | URL |
|-------------|---------|-----|
| Development | Local dev | localhost:4321 |
| Production | Live site | GitHub Pages URL |

## Extensibility

### Adding New Pages

1. Create new `.astro` file in `src/pages/`
2. Add route to navigation in `Nav.astro`
3. Add SEO data in `seo.ts`

### Adding New Company Fields

1. Update schema in `schema.ts`
2. Add to company profiles in `[slug].astro`
3. Update test fixtures
4. Update documentation

### Adding New Features

Consider:
- Does it need to be runtime or build-time?
- Can it be implemented without client-side JS?
- Does it affect SEO?
- Does it need new components?
