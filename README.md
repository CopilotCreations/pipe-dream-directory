# Seattle Plumbing Directory

A static, SEO-focused directory website that lists and compares the top plumbing companies in Seattle. Built with Astro 5.x and TypeScript.

## Features

- 📋 **Company Directory** - Browse all listed plumbers in ranked order
- 🏢 **Company Profiles** - Detailed pages with contact info, services, gallery, and testimonials
- 🔧 **Services Index** - Find companies by the services they offer
- 📷 **Photo Gallery** - View work examples from each company
- ⭐ **Testimonials** - Read customer reviews
- 🗺️ **Service Area Map** - View Seattle coverage area
- 🔍 **SEO Optimized** - JSON-LD structured data, sitemap, and meta tags
- 📱 **Responsive Design** - Mobile-first with Tailwind CSS
- 🖼️ **Optimized Images** - Automatic image resizing and srcset generation

## Tech Stack

- **Framework:** Astro 5.x (Static Site Generation)
- **Language:** TypeScript 5.x
- **Styling:** Tailwind CSS 3.x
- **Validation:** Zod
- **Testing:** Vitest
- **Image Processing:** Sharp
- **Package Manager:** pnpm 9.x

## Quick Start

### Prerequisites

- Node.js 20.11.x or higher
- pnpm 9.x

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
```

The site will be available at `http://localhost:4321`

### Build for Production

```bash
# Validate data and images, optimize images, then build
pnpm build

# Preview the production build
pnpm preview
```

## Available Commands

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start development server at localhost:4321 |
| `pnpm build` | Build production site to `./dist/` |
| `pnpm preview` | Preview production build locally |
| `pnpm lint` | Run ESLint |
| `pnpm lint:fix` | Run ESLint with auto-fix |
| `pnpm format` | Format code with Prettier |
| `pnpm format:check` | Check code formatting |
| `pnpm test` | Run unit tests |
| `pnpm test:coverage` | Run tests with coverage report |
| `pnpm validate:data` | Validate companies.json schema |
| `pnpm validate:images` | Check that all referenced images exist |
| `pnpm optimize:images` | Generate optimized image variants |

## Managing Companies

All company data is stored in `src/data/companies.json`. The order of companies in this array determines their ranking on the site.

### Adding a New Company

1. Add company images to `public/assets/companies/{slug}/`
2. Add a new company object to `src/data/companies.json`
3. Run `pnpm validate:data` to verify the data is valid
4. Run `pnpm validate:images` to verify all images exist
5. Commit and push to deploy

### Company Data Schema

```typescript
{
  slug: string;           // URL-friendly identifier (kebab-case)
  name: string;           // Company name (2-80 chars)
  phone: string;          // E.164 format: +1##########
  websiteUrl: string;     // Must start with https://
  address: {
    street: string;       // 5-80 chars
    city: "Seattle";      // Must be "Seattle"
    state: "WA";          // Must be "WA"
    zip: string;          // 5 digits
  };
  neighborhood: string;   // 2-60 chars (e.g., "Ballard")
  hours: string;          // Free text (e.g., "Mon–Fri 8am–6pm")
  servicesOffered: string[]; // At least 1 service
  pricingNotes?: string;  // Optional, max 300 chars
  license?: string;       // Optional, max 40 chars
  bonded?: boolean;       // Optional
  insured?: boolean;      // Optional
  rating?: number;        // Optional, 0-5
  reviewCount?: number;   // Optional, integer >= 0
  description: string;    // 50-800 chars
  galleryImages: Array<{
    src: string;          // Path starting with /assets/companies/
    alt: string;          // 5-120 chars
  }>;
  testimonials: Array<{
    author: string;       // 2-60 chars
    text: string;         // 20-400 chars
  }>;
}
```

### Changing Company Ranking

Simply reorder the companies in the `companies.json` array. The first company in the array will be ranked #1.

### Adding Company Images

1. Create a folder: `public/assets/companies/{company-slug}/`
2. Add images (JPEG, PNG, or WebP)
3. Reference them in `companies.json`:
   ```json
   "galleryImages": [
     {
       "src": "/assets/companies/{company-slug}/image-name.jpg",
       "alt": "Descriptive alt text"
     }
   ]
   ```

## Environment Variables

Create a `.env` file based on `.env.example`:

```bash
PUBLIC_SITE_NAME=Seattle Plumbing Directory
PUBLIC_BASE_URL=https://yourgithubuser.github.io/seattle-plumbing-directory
PUBLIC_CONTACT_EMAIL=hello@seattleplumbingdirectory.com
PUBLIC_GITHUB_REPO_URL=https://github.com/yourgithubuser/seattle-plumbing-directory
```

## Deployment

The site is configured for GitHub Pages deployment. On push to `main`:

1. CI runs linting, tests, and validation
2. Images are optimized
3. Site is built
4. Deployed to GitHub Pages

### Manual Deployment

1. Set environment variables
2. Run `pnpm build`
3. Deploy the `dist/` folder to any static hosting

## Project Structure

```
├── .github/workflows/    # GitHub Actions CI/CD
├── public/
│   ├── assets/
│   │   ├── companies/    # Company images
│   │   └── optimized/    # Generated optimized images
│   ├── robots.txt
│   └── favicon.svg
├── src/
│   ├── components/       # Reusable UI components
│   ├── data/
│   │   └── companies.json
│   ├── layouts/          # Page layouts
│   ├── lib/              # Utilities and helpers
│   ├── pages/            # Route pages
│   └── styles/           # Global CSS
├── scripts/              # Build scripts
├── tests/                # Test files
└── docs/                 # Documentation
```

## Documentation

- [Architecture Guide](docs/ARCHITECTURE.md)
- [Usage Guide](docs/USAGE.md)
- [Suggestions for Improvement](docs/SUGGESTIONS.md)

## Testing

```bash
# Run all tests
pnpm test

# Run tests with coverage
pnpm test:coverage

# Watch mode
pnpm test:watch
```

Tests cover:
- Schema validation
- Data loading and parsing
- SEO generation
- Image path handling

## License

MIT
