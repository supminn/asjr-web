# Storyblok Components

This folder contains Astro components that render content from Storyblok CMS.

## Components

### LatestUpdate.astro
Renders a latest update from Storyblok.

**Props:**
- `blok` - The latest update content object from Storyblok

**Fields:**
- `title` - Update title
- `subtitle` - Optional subtitle
- `date` - Publication date
- `summary` - Brief summary
- `body` - Full update content (rich text)
- `thumbnailImage` - Thumbnail for card display
- `image` - Header image for detail page

**Usage:**
```astro
---
import LatestUpdate from '../../storyblok/LatestUpdate.astro';
const update = await getLatestUpdate('20251215');
---

<LatestUpdate blok={update.content} />
```

## Storyblok Editable

Both components use the `storyblokEditable()` function to enable visual editing in Storyblok's visual editor. This allows content editors to click on elements in the preview and edit them directly.

## Styling

Components use Momentum Design System variables for consistent styling:
- `--mds-color-blue-*` for primary colors
- `--mds-color-neutral-*` for text and borders
- Responsive design with mobile-first approach

## Rich Text Content

The `body` field supports rich text content from Storyblok, including:
- Headings (H2, H3)
- Paragraphs
- Lists (ordered and unordered)
- Links
- Bold and italic text
- Images

The rich text is rendered using `set:html={blok.body}` and styled with global CSS selectors.
