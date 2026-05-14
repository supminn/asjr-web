# Migrating Existing Content to Storyblok

This guide will help you migrate your existing hardcoded latest updates to Storyblok.

## Current Content to Migrate

Based on your existing files, you have the following content that should be migrated:

### Latest Updates

1. **20251017** - Court watching update
2. **20251022** - Core team update
3. **20251112** - Kindness rally update

### Blog Posts

The latest-updates.astro file had 4 example latest updates that should be recreated in Storyblok.

## Migration Steps

### Step 1: Set Up Your Storyblok Space

1. Create folder structure in Storyblok:
   ```
   / (Home/Root)
   ├── en/
   │   ├── latest-updates/
   │   └── latest-updates/
   └── es/
       ├── latest-updates/
       └── latest-updates/
   ```

2. To create folders:
   - Click on "Stories" in the left sidebar
   - Click "+ Entry Folder" 
   - Name it (e.g., "en", "latest-updates", etc.)
   - Repeat for all folders

### Step 2: Migrate Latest Updates

For each existing latest update file (`20251017.astro`, `20251022.astro`, `20251112.astro`):

1. Open the original .astro file
2. Extract the content information:
   - Title (from `t(lang, 'latestUpdates.article20251017.title')`)
   - Date (from `t(lang, 'latestUpdates.article20251017.date')`)
   - Summary (from `t(lang, 'latestUpdates.article20251017.summary')`)
   - Image (from the Image import)

3. Create the story in Storyblok:
   - Navigate to `en/latest-updates/`
   - Click "+ Create New"
   - Choose `latestUpdate` component
   - **Name**: Use the date (e.g., `20251017`)
   - Fill in all fields from step 2
   - Upload the corresponding image
   - Click "Publish"

4. Repeat for Spanish versions:
   - Navigate to `es/latest-updates/`
   - Create the same content in Spanish
   - Use the same slug/name

### Step 3: Migrate Blog Posts

For each latest update example in latest-updates.astro:

#### Example 1: Bail Reform Measures
```
Name: bail-reform-measures
Title: Travis County Approves New Bail Reform Measures
Date: 2024-10-15
Category: Policy Update
Excerpt: The Travis County Commissioners Court has approved significant changes to the bail system that will help ensure more equitable treatment for all defendants.
```

#### Example 2: Rights Workshop
```
Name: know-your-rights-workshop
Title: Know Your Rights Workshop This Saturday
Date: 2024-10-08
Category: Community Event
Excerpt: Join us for a free community workshop on understanding your constitutional rights during police encounters and court proceedings.
```

#### Example 3: Court Watching Study
```
Name: court-watching-impact-study
Title: New Study Shows Impact of Court Watching Programs
Date: 2024-09-28
Category: Research
Excerpt: Research demonstrates that community court watching leads to more consistent application of legal standards and improved judicial accountability.
```

#### Example 4: Community Experience
```
Name: community-court-watching-experience
Title: Community Member Shares Court Watching Experience
Date: 2024-09-15
Category: Success Story
Excerpt: Local volunteer describes how participating in our court watching program opened their eyes to the importance of judicial transparency.
```

For each:
1. Navigate to `en/latest-updates/` in Storyblok
2. Click "+ Create New"
3. Choose `latest-updatesPost` component
4. Fill in the fields using the data above
5. Add appropriate images (you can use stock photos or your own)
6. Write full body content in the rich text editor
7. Click "Publish"

### Step 4: Extract i18n Content

Your i18n files contain the actual text content. To find the content:

1. Look in `src/i18n/en/` for English content
2. Look in `src/i18n/es/` for Spanish content
3. Search for keys like:
   - `latestUpdates.article20251017.title`
   - `latestUpdates.article20251017.date`
   - `latestUpdates.article20251017.summary`

### Step 5: Clean Up Old Files (Optional)

After successfully migrating all content to Storyblok and verifying it works:

1. **Keep for reference** (for now):
   - `src/pages/latest-updates/index-old.astro`
   - `src/pages/latest-updates-old.astro`
   - `src/pages/latest-updates/20251017.astro`
   - `src/pages/latest-updates/20251022.astro`
   - `src/pages/latest-updates/20251112.astro`

2. **Do NOT delete**:
   - i18n files (still needed for site navigation and labels)
   - Layout files
   - Component files

3. **Can be removed** (once fully migrated and tested):
   - Static article .astro files (20251017.astro, etc.)
   - Old backup files (*-old.astro)

### Step 6: Verify the Migration

1. Start your development server:
   ```bash
   yarn dev
   ```

2. Visit these pages to verify content appears:
   - http://localhost:4321/latest-updates
   - http://localhost:4321/latest-updates
   - http://localhost:4321/es/latest-updates
   - Individual post URLs

3. Check that:
   - All content displays correctly
   - Images load properly
   - Links work
   - Pagination functions (if you have multiple pages)
   - Spanish and English versions both work

## Testing Checklist

- [ ] All latest updates migrated to Storyblok
- [ ] All latest updates migrated to Storyblok
- [ ] Spanish content migrated
- [ ] Images uploaded and displaying
- [ ] Dates formatted correctly (YYYY-MM-DD)
- [ ] Categories assigned properly
- [ ] All content published (not just saved as draft)
- [ ] Development server shows content correctly
- [ ] Dynamic URLs work (/latest-updates/[slug], /latest-updates/[slug])
- [ ] Breadcrumbs and navigation work

## Troubleshooting

### Content Not Showing

**Problem**: Created content in Storyblok but it's not appearing on the website.

**Solutions**:
1. Make sure you clicked "Publish", not just "Save"
2. Check that the content is in the correct folder (`en/latest-updates/` or `en/latest-updates/`)
3. Verify the component type is correct (`latest-updatesPost` or `latestUpdate`)
4. Restart your development server
5. Clear browser cache

### Images Not Loading

**Problem**: Images are uploaded but not displaying.

**Solutions**:
1. Check that the image field is named correctly (`image`, `thumbnailImage`)
2. Verify the image uploaded successfully to Storyblok
3. Check browser console for CORS errors
4. Make sure the image URL is using the Storyblok CDN

### Wrong Date Format

**Problem**: Dates displaying incorrectly or causing errors.

**Solutions**:
1. Use YYYY-MM-DD format (e.g., `2024-10-15`)
2. Don't use other formats like `Oct 15, 2024` or `10/15/2024`
3. Update the date field in Storyblok
4. Republish the content

### Missing Fields

**Problem**: Some content fields are empty or not showing.

**Solutions**:
1. Check that all required fields are filled in Storyblok
2. Verify field names match exactly (`title`, `date`, `excerpt`, etc.)
3. Check the component schema matches the expected fields
4. Re-save and republish the content

## Getting Help

If you encounter issues during migration:

1. Check the [Storyblok Setup Guide](STORYBLOK_SETUP.md)
2. Review the [Content Editor Guide](CONTENT_EDITOR_GUIDE.md)
3. Run the test script: `node test-storyblok.mjs`
4. Contact your development team

## After Migration

Once migration is complete:

1. **Update deployment**: Make sure Vercel has the correct environment variables
2. **Set up webhooks**: Configure Storyblok to trigger builds on publish (optional)
3. **Train editors**: Share the Content Editor Guide with content managers
4. **Document process**: Update any internal documentation about content creation

## Rollback Plan

If you need to rollback temporarily:

1. Restore the old files from `*-old.astro` backups
2. Update the import paths in your pages
3. Re-deploy

Don't delete the old files until you're 100% confident the migration is successful!

---

**Migration Timeline Recommendation**:
- Day 1: Set up Storyblok space and migrate 1-2 items as a test
- Day 2: Migrate all latest updates
- Day 3: Migrate all latest updates
- Day 4: Test thoroughly, fix any issues
- Day 5: Deploy to production and monitor

**Good luck with your migration!** 🚀
