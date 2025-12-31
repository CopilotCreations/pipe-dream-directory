# Usage Guide

This guide covers common tasks for managing the Seattle Plumbing Directory.

## Table of Contents

1. [Getting Started](#getting-started)
2. [Managing Companies](#managing-companies)
3. [Working with Images](#working-with-images)
4. [Customizing the Site](#customizing-the-site)
5. [Deployment](#deployment)
6. [Troubleshooting](#troubleshooting)

## Getting Started

### Prerequisites

- Node.js 20.11 or higher
- pnpm 9.x (`npm install -g pnpm`)
- Git

### Initial Setup

```bash
# Clone the repository
git clone https://github.com/yourusername/seattle-plumbing-directory.git
cd seattle-plumbing-directory

# Install dependencies
pnpm install

# Copy environment file
cp .env.example .env

# Start development server
pnpm dev
```

Visit `http://localhost:4321` to see the site.

## Managing Companies

### Company Data Location

All company data is stored in:
```
src/data/companies.json
```

### Adding a New Company

1. **Choose a slug** (URL-friendly identifier):
   - Use lowercase letters, numbers, and hyphens only
   - Example: `seattle-best-plumbers`

2. **Add images** (optional but recommended):
   ```bash
   mkdir -p public/assets/companies/your-company-slug
   # Copy images to this directory
   ```

3. **Add to companies.json**:
   ```json
   {
     "slug": "your-company-slug",
     "name": "Your Company Name",
     "phone": "+12065551234",
     "websiteUrl": "https://yourcompany.com",
     "address": {
       "street": "123 Main Street",
       "city": "Seattle",
       "state": "WA",
       "zip": "98101"
     },
     "neighborhood": "Downtown",
     "hours": "Mon–Fri 8am–6pm",
     "servicesOffered": ["Drain Cleaning", "Pipe Repair"],
     "description": "A detailed description of your company (50-800 characters)...",
     "galleryImages": [],
     "testimonials": []
   }
   ```

4. **Validate the data**:
   ```bash
   pnpm validate:data
   ```

5. **Test locally**:
   ```bash
   pnpm dev
   ```

### Updating a Company

1. Open `src/data/companies.json`
2. Find the company by slug
3. Update the desired fields
4. Run `pnpm validate:data`
5. Test with `pnpm dev`

### Changing Company Rankings

The ranking is determined by array order in `companies.json`:
- First company = Rank #1
- Second company = Rank #2
- etc.

To change rankings, simply reorder the company objects in the array.

### Removing a Company

1. Delete the company object from `companies.json`
2. Optionally remove their images from `public/assets/companies/{slug}/`
3. Validate and test

### Required vs Optional Fields

**Required Fields:**
- `slug` - Unique URL identifier
- `name` - Company name
- `phone` - Phone number (+1XXXXXXXXXX format)
- `websiteUrl` - Website (must be HTTPS)
- `address` - Full address object
- `neighborhood` - Seattle neighborhood
- `hours` - Business hours
- `servicesOffered` - At least one service
- `description` - Company description (50-800 chars)
- `galleryImages` - Array (can be empty)
- `testimonials` - Array (can be empty)

**Optional Fields:**
- `pricingNotes` - Pricing information
- `license` - License number
- `bonded` - Is company bonded?
- `insured` - Is company insured?
- `rating` - Rating (0-5)
- `reviewCount` - Number of reviews

## Working with Images

### Image Requirements

- **Formats:** JPEG, PNG, or WebP
- **Recommended size:** At least 1440px wide
- **Naming:** Use descriptive names (e.g., `team-photo.jpg`, `van-1.jpg`)

### Adding Company Images

1. Create company folder:
   ```bash
   mkdir -p public/assets/companies/company-slug
   ```

2. Add images to the folder

3. Reference in `companies.json`:
   ```json
   "galleryImages": [
     {
       "src": "/assets/companies/company-slug/image-name.jpg",
       "alt": "Descriptive text about the image"
     }
   ]
   ```

4. Validate images exist:
   ```bash
   pnpm validate:images
   ```

### Image Optimization

Images are automatically optimized during build:

```bash
# Manually run optimization
pnpm optimize:images
```

This generates three sizes (480w, 960w, 1440w) in `public/assets/optimized/`.

### Alt Text Best Practices

Good alt text:
- Describes what's in the image
- Is 5-120 characters
- Is specific and meaningful

Examples:
- ✅ "Emerald City Plumbing team standing in front of service van"
- ❌ "Image 1"
- ❌ "Photo"

## Customizing the Site

### Environment Variables

Edit `.env` file:

```bash
# Site name (appears in header, footer, SEO)
PUBLIC_SITE_NAME=Seattle Plumbing Directory

# Base URL for canonical links and sitemap
PUBLIC_BASE_URL=https://yourgithubuser.github.io/repo-name

# Contact email for mailto links
PUBLIC_CONTACT_EMAIL=hello@example.com

# GitHub repository URL (footer link)
PUBLIC_GITHUB_REPO_URL=https://github.com/yourusername/repo-name
```

### Styling

Global styles are in `src/styles/global.css`. The site uses Tailwind CSS.

To customize colors, edit `tailwind.config.mjs`:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        50: '#eff6ff',
        // ... customize primary color palette
        900: '#1e3a8a',
      },
    },
  },
},
```

### Adding Neighborhoods to Service Area

Edit `src/pages/service-area.astro`:

```astro
{[
  'Downtown',
  'Capitol Hill',
  // Add more neighborhoods here
].map((neighborhood) => (
  // ...
))}
```

### Customizing Meta Descriptions

Edit `src/lib/seo.ts` to modify default page descriptions.

## Deployment

### Automatic Deployment (GitHub Actions)

1. Push to `main` branch
2. GitHub Actions automatically:
   - Runs tests
   - Validates data
   - Builds site
   - Deploys to GitHub Pages

### Manual Deployment

```bash
# Full build (validation + optimization + build)
pnpm build

# The output is in ./dist
# Deploy this folder to any static hosting
```

### GitHub Pages Setup

1. Go to repository Settings > Pages
2. Source: "GitHub Actions"
3. Add repository variables:
   - `PUBLIC_SITE_NAME`
   - `PUBLIC_BASE_URL`
   - `PUBLIC_CONTACT_EMAIL`
   - `PUBLIC_GITHUB_REPO_URL`

## Troubleshooting

### Build Fails with Validation Error

```
Company data validation failed
```

**Solution:** Check the error message for which field is invalid. Common issues:
- Phone not in E.164 format (+1XXXXXXXXXX)
- Website not HTTPS
- Description too short or too long
- Missing required fields

### Missing Image Error

```
Missing image for company-slug: /assets/companies/...
```

**Solution:**
- Verify the image file exists
- Check the path matches exactly (case-sensitive)
- Ensure the path starts with `/assets/companies/`

### Duplicate Slug Error

```
Duplicate slugs detected: company-slug
```

**Solution:** Each company must have a unique slug. Find and rename the duplicate.

### Development Server Won't Start

```bash
# Clear cache and reinstall
rm -rf node_modules .astro
pnpm install
pnpm dev
```

### Images Not Optimized

```bash
# Ensure Sharp is installed correctly
pnpm approve-builds
pnpm optimize:images
```

### Tests Failing

```bash
# Run tests with verbose output
pnpm test -- --reporter=verbose
```

### Common Validation Errors

| Error | Cause | Fix |
|-------|-------|-----|
| `phone: Phone must be E.164 format` | Wrong phone format | Use +1XXXXXXXXXX |
| `websiteUrl: Invalid url` | Not starting with https:// | Add https:// prefix |
| `slug: Slug must be kebab-case` | Uppercase or special chars | Use lowercase and hyphens only |
| `description: String must contain at least 50 character(s)` | Description too short | Add more content |
| `address.city: Invalid literal value` | City not "Seattle" | Must be exactly "Seattle" |

## Getting Help

- Check the [Architecture Guide](ARCHITECTURE.md) for technical details
- Review the [Suggestions](SUGGESTIONS.md) for improvement ideas
- Open an issue on GitHub for bugs or questions
