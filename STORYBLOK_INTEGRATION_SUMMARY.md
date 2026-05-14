# Storyblok Integration - Summary of Changes

This document summarizes all the changes made to integrate Storyblok CMS into the ASJR website.

## What Was Done

### 1. Dependencies Installed
- `@storyblok/astro` - Official Storyblok integration for Astro
- `vite-plugin-svelte` - Required peer dependency

### 2. Configuration Changes

#### astro.config.mjs
- Added Storyblok integration with configuration
- Configured component mapping for BlogPost and LatestUpdate
- Set up access token and bridge mode from environment variables

#### .env.example
- Added `STORYBLOK_ACCESS_TOKEN` variable
- Added `STORYBLOK_BRIDGE` variable for draft/production mode

### 3. New Files Created

#### Core Integration Files
- `src/lib/storyblok.ts` - API functions and utilities for fetching content from Storyblok
  - `getBlogPosts()` - Fetch all blog posts
  - `getLatestUpdates()` - Fetch all latest updates
  - `getBlogPost(slug)` - Fetch single blog post
  - `getLatestUpdate(slug)` - Fetch single update
  - `formatDate()` - Date formatting helper
  - `getOptimizedImageUrl()` - Image optimization helper

#### Storyblok Components
- `src/storyblok/BlogPost.astro` - Component for rendering blog post content
- `src/storyblok/LatestUpdate.astro` - Component for rendering latest update content

#### Dynamic Routes
- `src/pages/blog/[slug].astro` - Dynamic route for individual blog posts
- `src/pages/latest-updates/[slug].astro` - Dynamic route for individual updates

#### Documentation
- `STORYBLOK_SETUP.md` - Complete technical setup guide
- `CONTENT_EDITOR_GUIDE.md` - Quick start guide for content editors
- `MIGRATION_GUIDE.md` - Guide for migrating existing content
- `storyblok-components.json` - Schema definition for importing into Storyblok
- `test-storyblok.mjs` - Test script to verify Storyblok connection

### 4. Modified Files

#### src/pages/blog.astro
- Replaced hardcoded blog posts with dynamic content from Storyblok
- Added pagination support
- Integrated with Storyblok API

#### src/pages/latest-updates/index.astro
- Replaced hardcoded content with dynamic content from Storyblok
- Added support for thumbnail images from Storyblok
- Integrated formatDate and image optimization helpers

#### README.md
- Added Storyblok CMS to features list
- Added documentation links section

### 5. Backup Files Created
- `src/pages/blog-old.astro` - Original blog page (for reference)
- `src/pages/latest-updates/index-old.astro` - Original index page (for reference)

## How It Works

### Content Flow

1. **Content Creation in Storyblok**
   - Editor logs into Storyblok
   - Creates a new story using BlogPost or LatestUpdate component
   - Fills in fields (title, date, excerpt, etc.)
   - Publishes the content

2. **Website Fetches Content**
   - When a user visits the blog or latest-updates page
   - The Astro page calls the appropriate function from `src/lib/storyblok.ts`
   - Function queries Storyblok API
   - Returns structured data

3. **Content Rendering**
   - Data is passed to the appropriate component
   - Component renders the content with proper styling
   - Images are optimized via Storyblok CDN

### Dynamic Routes

The `[slug].astro` files enable dynamic URLs:
- `/blog/my-post-slug` → Fetches content from Storyblok where slug = "my-post-slug"
- `/latest-updates/20251215` → Fetches update from Storyblok where slug = "20251215"

### Static Generation vs. Server-Side Rendering

The integration supports both:
- **Static (default)**: `getStaticPaths()` pre-generates all pages at build time
- **Server-Side**: Falls back to fetching content on-demand if not pre-generated

## Required Storyblok Setup

### Content Type Components

Two components must be created in Storyblok:

1. **blogPost** with fields:
   - title (text, required)
   - subtitle (text, optional)
   - date (text, required)
   - category (option, required)
   - excerpt (textarea, required)
   - body (richtext, optional)
   - image (asset, optional)

2. **latestUpdate** with fields:
   - title (text, required)
   - subtitle (text, optional)
   - date (text, required)
   - summary (textarea, required)
   - body (richtext, optional)
   - thumbnailImage (asset, optional)
   - image (asset, optional)

### Folder Structure

```
/ (Root)
├── en/
│   ├── blog/
│   │   └── [blog post stories]
│   └── latest-updates/
│       └── [update stories]
└── es/
    ├── blog/
    │   └── [Spanish blog posts]
    └── latest-updates/
        └── [Spanish updates]
```

## Environment Variables

Required environment variables:

```env
STORYBLOK_ACCESS_TOKEN=your-storyblok-token
STORYBLOK_BRIDGE=false  # true for draft content, false for published
```

## Features

### Drag-and-Drop Content Management
- Content editors can create posts without touching code
- Visual editor shows live preview
- Rich text editor for formatting content
- Image upload and management

### Automatic Updates
- New content appears immediately after publishing
- No code changes needed to add posts
- Pagination automatically adjusts
- Dynamic URLs are generated automatically

### Multilingual Support
- Content organized by language (en/ and es/)
- Same Storyblok interface for all languages
- Language detection from URL path

### Performance
- Images optimized via Storyblok CDN
- Static generation for fast page loads
- Fallback to SSR when needed

## Testing the Integration

Run the test script:
```bash
node test-storyblok.mjs
```

This verifies:
- Storyblok API connection
- Access token validity
- Content structure
- Blog posts availability
- Latest updates availability
- Spanish content

## Next Steps

1. **Set up Storyblok space** - Follow STORYBLOK_SETUP.md
2. **Create components** - Use storyblok-components.json as reference
3. **Migrate content** - Follow MIGRATION_GUIDE.md
4. **Test locally** - Run `yarn dev` and verify content appears
5. **Deploy** - Update environment variables on Vercel
6. **Set up webhooks** (optional) - Auto-rebuild on content publish

## Breaking Changes

### Old Static Files
The following files are no longer used for content:
- Individual article files (20251017.astro, 20251022.astro, etc.)
- Hardcoded blog posts in blog.astro

These files can be removed after successful migration, but are kept as backups during transition.

### i18n Files
i18n files are still used for:
- Navigation labels
- Page titles
- UI text
- Error messages

They are NOT used for blog/update content anymore (that comes from Storyblok).

## Support

For issues or questions:
1. Check the documentation files listed above
2. Run `node test-storyblok.mjs` to diagnose issues
3. Review [Storyblok Documentation](https://www.storyblok.com/docs)
4. Contact the development team

## Rollback

If needed, you can rollback by:
1. Restoring `*-old.astro` files
2. Removing Storyblok integration from astro.config.mjs
3. Reverting package.json to remove Storyblok dependencies

Keep backup files until you're confident the integration is stable!

---

**Integration completed**: December 15, 2025
**Astro version**: 5.15.8
**Storyblok version**: 7.3.7
