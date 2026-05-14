# Storyblok Integration Architecture

This document explains how the Storyblok integration works with your ASJR website.

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        CONTENT EDITORS                           │
│                                                                   │
│  ┌────────────────────────────────────────────────────────┐    │
│  │           Storyblok CMS Interface                       │    │
│  │  (Drag-and-drop editor, Visual preview, Image upload)  │    │
│  └────────────────────────────────────────────────────────┘    │
│                              │                                    │
│                              │ Publish Content                    │
│                              ▼                                    │
│  ┌────────────────────────────────────────────────────────┐    │
│  │              Storyblok API & CDN                        │    │
│  │  • Stores all content                                   │    │
│  │  • Delivers via REST API                                │    │
│  │  • Optimizes images                                     │    │
│  │  • Supports multilingual content                        │    │
│  └────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ HTTPS API Calls
                              │ (Access Token Required)
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    YOUR ASTRO WEBSITE                            │
│                                                                   │
│  ┌──────────────────────────────────────────────────────┐      │
│  │            Storyblok Integration Layer                │      │
│  │                                                        │      │
│  │  src/lib/storyblok.ts                                 │      │
│  │  • getBlogPosts()                                     │      │
│  │  • getLatestUpdates()                                 │      │
│  │  • getBlogPost(slug)                                  │      │
│  │  • getLatestUpdate(slug)                              │      │
│  │  • formatDate()                                       │      │
│  │  • getOptimizedImageUrl()                             │      │
│  └──────────────────────────────────────────────────────┘      │
│                              │                                    │
│                              │ Provides Data                      │
│                              ▼                                    │
│  ┌──────────────────────────────────────────────────────┐      │
│  │                  Astro Pages                          │      │
│  │                                                        │      │
│  │  /latest-updates.astro                                          │      │
│  │  /latest-updates/[slug].astro                                   │      │
│  │  /latest-updates/index.astro                          │      │
│  │  /latest-updates/[slug].astro                         │      │
│  └──────────────────────────────────────────────────────┘      │
│                              │                                    │
│                              │ Uses Components                    │
│                              ▼                                    │
│  ┌──────────────────────────────────────────────────────┐      │
│  │            Storyblok Components                       │      │
│  │                                                        │      │
│  │  src/storyblok/LatestUpdate.astro                     │      │
│  └──────────────────────────────────────────────────────┘      │
│                              │                                    │
│                              │ Renders HTML                       │
│                              ▼                                    │
│  ┌──────────────────────────────────────────────────────┐      │
│  │              Final HTML Output                        │      │
│  │  • Styled with Momentum Design System                 │      │
│  │  • Accessible & Responsive                            │      │
│  │  • SEO Optimized                                      │      │
│  └──────────────────────────────────────────────────────┘      │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ Deployed to
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                         VERCEL CDN                               │
│  • Hosts the website                                             │
│  • Serves to end users                                           │
│  • Provides SSL/HTTPS                                            │
│  • Auto-deploys on Git push                                      │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
                      ┌──────────────┐
                      │  END USERS   │
                      │  (Visitors)  │
                      └──────────────┘
```

## Data Flow

### Creating New Content

```
Content Editor                Storyblok                Your Website
     │                           │                           │
     ├──(1) Log into Storyblok──>│                           │
     │                           │                           │
     ├──(2) Create new story────>│                           │
     │                           │                           │
     ├──(3) Fill in fields──────>│                           │
     │                           │                           │
     ├──(4) Upload images───────>│                           │
     │                           │                           │
     ├──(5) Click "Publish"─────>│                           │
     │                           │                           │
     │                           ├──(6) Store content        │
     │                           │                           │
     │                           ├──(7) Optimize images      │
     │                           │                           │
     │                           ├──(8) Make available       │
     │                           │      via API              │
     │                           │                           │
     │                           │<──(9) Fetch content───────┤
     │                           │      (on build/request)   │
     │                           │                           │
     │                           ├──(10) Return JSON data───>│
     │                           │                           │
     │                           │                           ├─(11) Render page
     │                           │                           │
     │                           │                           ├─(12) Deploy to Vercel
     │                           │                           │
     │<─────────(13) Content visible on website──────────────┤
```

### User Viewing Content

```
End User                    Vercel                    Storyblok
   │                           │                           │
   ├──(1) Visit /latest-updates─────────>│                           │
   │                           │                           │
   │                           ├──(2) Check if page        │
   │                           │      is pre-rendered      │
   │                           │                           │
   │                           │  If Yes (Static):         │
   │                           ├──(3a) Serve cached HTML   │
   │                           │                           │
   │                           │  If No (SSR):             │
   │                           ├──(3b) Request data───────>│
   │                           │                           │
   │                           │<──(4) Return content──────┤
   │                           │                           │
   │                           ├──(5) Render page          │
   │                           │                           │
   │<──(6) Send HTML───────────┤                           │
   │                           │                           │
   │  (7) Display content      │                           │
```

## File Structure

```
asjr-web/
├── src/
│   ├── lib/
│   │   └── storyblok.ts           ← API functions & utilities
│   │
│   ├── storyblok/
│   │   └── LatestUpdate.astro     ← Latest update component
│   │
│   └── pages/
│       ├── latest-updates.astro              ← Blog listing page
│       ├── latest-updates/
│       │   └── [slug].astro        ← Individual latest update pages
│       │
│       └── latest-updates/
│           ├── index.astro         ← Latest updates listing
│           └── [slug].astro        ← Individual update pages
│
├── .env                            ← Environment variables (not committed)
├── .env.example                    ← Template for .env
├── astro.config.mjs                ← Storyblok integration config
│
└── Documentation/
    ├── STORYBLOK_SETUP.md          ← Technical setup guide
    ├── CONTENT_EDITOR_GUIDE.md     ← Editor quick start
    ├── MIGRATION_GUIDE.md          ← Content migration guide
    ├── DEPLOYMENT_CHECKLIST.md     ← Deployment steps
    └── storyblok-components.json   ← Component schema
```

## Content Structure in Storyblok

```
Storyblok Space
└── Stories/
    ├── en/                         ← English content
    │   ├── latest-updates/
    │   │   ├── post-1 (latest-updatesPost)
    │   │   ├── post-2 (latest-updatesPost)
    │   │   └── post-3 (latest-updatesPost)
    │   │
    │   └── latest-updates/
    │       ├── 20251215 (latestUpdate)
    │       ├── 20251210 (latestUpdate)
    │       └── 20251205 (latestUpdate)
    │
    └── es/                         ← Spanish content
        ├── latest-updates/
        │   ├── post-1 (latest-updatesPost)
        │   └── post-2 (latest-updatesPost)
        │
        └── latest-updates/
            ├── 20251215 (latestUpdate)
            └── 20251210 (latestUpdate)
```

## Component Schema

### latest-updatesPost Component

```
latest-updatesPost
├── title         (Text, Required)       - "New Bail Reform Measures"
├── subtitle      (Text, Optional)       - "A step forward for justice"
├── date          (Text, Required)       - "2025-12-15"
├── category      (Option, Required)     - "Policy Update"
├── excerpt       (Textarea, Required)   - "The Travis County..."
├── body          (Richtext, Optional)   - Full article content
└── image         (Asset, Optional)      - Header image
```

### latestUpdate Component

```
latestUpdate
├── title         (Text, Required)       - "Community Town Hall"
├── subtitle      (Text, Optional)       - "Join us this Saturday"
├── date          (Text, Required)       - "2025-12-15"
├── summary       (Textarea, Required)   - "We're hosting a..."
├── body          (Richtext, Optional)   - Full update content
├── thumbnailImage (Asset, Optional)     - Card thumbnail
└── image         (Asset, Optional)      - Detail page header
```

## API Flow

### Fetching Blog Posts

```javascript
// 1. Import function
import { getBlogPosts } from '../lib/storyblok';

// 2. Call function with parameters
const { posts, total, totalPages } = await getBlogPosts('en', 1, 9);
//                                                        ↑   ↑  ↑
//                                                     lang page perPage

// 3. Function queries Storyblok
// GET https://api.storyblok.com/v2/cdn/stories?
//     version=published&
//     starts_with=en/latest-updates/&
//     sort_by=content.date:desc&
//     per_page=9&
//     page=1

// 4. Storyblok returns JSON
{
  "stories": [
    {
      "id": 12345,
      "slug": "bail-reform-measures",
      "content": {
        "title": "New Bail Reform Measures",
        "date": "2025-12-15",
        "category": "Policy Update",
        "excerpt": "The Travis County...",
        ...
      }
    },
    ...
  ],
  "total": 27
}

// 5. Function processes and returns structured data
```

## Rendering Flow

```
1. Page Request → /latest-updates/bail-reform-measures

2. Astro matches route → src/pages/latest-updates/[slug].astro

3. Get slug from URL → "bail-reform-measures"

4. Fetch data → getBlogPost("bail-reform-measures", "en")

5. Storyblok API call → Returns post data

6. Pass to component → <BlogPost blok={post.content} />

7. Component renders → HTML with styling

8. Layout wraps → <Layout title="...">

9. Final HTML → Sent to browser
```

## Caching Strategy

### Development Mode (`STORYBLOK_BRIDGE=true`)
- Fetches draft content
- No caching
- Live preview enabled

### Production Mode (`STORYBLOK_BRIDGE=false`)
- Fetches published content only
- Static generation at build time
- Cached until next build
- Rebuild triggered by:
  - Git push (auto-deploy)
  - Manual deploy
  - Webhook from Storyblok (optional)

## Security

```
┌──────────────────────────────────────────┐
│  Access Control                          │
├──────────────────────────────────────────┤
│  Storyblok Access Token                  │
│  • Stored in .env (never committed)      │
│  • Set in Vercel environment variables   │
│  • Preview token for development         │
│  • Public token for production           │
│                                           │
│  API Requests                             │
│  • All requests use HTTPS                 │
│  • Token sent in headers                  │
│  • Rate limited by Storyblok              │
│                                           │
│  Content                                  │
│  • Sanitized by Storyblok                │
│  • Rendered safely in Astro               │
│  • XSS protection built-in                │
└──────────────────────────────────────────┘
```

## Performance Optimizations

1. **Static Generation**: Pages pre-rendered at build time
2. **Image Optimization**: Storyblok CDN optimizes images
3. **Lazy Loading**: Images loaded as needed
4. **Caching**: Vercel CDN caches static pages
5. **Pagination**: Limits content per page

## Monitoring & Debugging

### Development
```bash
# Test Storyblok connection
node test-storyblok.mjs

# Check environment variables
echo $STORYBLOK_ACCESS_TOKEN

# View dev server logs
yarn dev
```

### Production
- Monitor Vercel deployment logs
- Check browser console for errors
- Review Storyblok API usage in dashboard
- Monitor page load performance

---

This architecture enables content editors to manage content independently while maintaining performance, security, and developer control.
