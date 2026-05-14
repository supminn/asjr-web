# Storyblok Integration - Troubleshooting Guide

Common issues and their solutions when working with the Storyblok integration.

## Table of Contents
- [Setup Issues](#setup-issues)
- [Content Issues](#content-issues)
- [Display Issues](#display-issues)
- [Build & Deployment Issues](#build--deployment-issues)
- [Performance Issues](#performance-issues)

---

## Setup Issues

### ❌ "STORYBLOK_ACCESS_TOKEN is not set"

**Problem**: Getting error about missing access token.

**Solutions**:
1. Create a `.env` file in the project root
2. Add: `STORYBLOK_ACCESS_TOKEN=your-token-here`
3. Get your token from Storyblok: Settings → Access Tokens
4. Restart your dev server

**Verify**:
```bash
# Check if .env exists
ls -la .env

# Test connection
node test-storyblok.mjs
```

---

### ❌ "401 Unauthorized" Error

**Problem**: API calls return 401 error.

**Solutions**:
1. **Token is wrong**: Copy the token again from Storyblok
2. **Using wrong token**: Use Preview token for dev, Public for production
3. **Token expired**: Generate a new token
4. **Whitespace in .env**: Remove spaces around the = sign

**Check**:
```bash
# Verify token format (should be long alphanumeric string)
echo $STORYBLOK_ACCESS_TOKEN
```

---

### ❌ Module Not Found Errors

**Problem**: `Cannot find module '@storyblok/astro'`

**Solutions**:
```bash
# Reinstall dependencies
yarn install

# Or install Storyblok specifically
yarn add @storyblok/astro

# Clear cache and reinstall
rm -rf node_modules .yarn/cache
yarn install
```

---

## Content Issues

### ❌ Content Not Appearing

**Problem**: Created content in Storyblok but not showing on website.

**Checklist**:
- [ ] Content is **published** (not just saved)
- [ ] Content is in correct folder (`en/latest-updates/` or `en/latest-updates/`)
- [ ] Using correct component type (`latest-updatesPost` or `latestUpdate`)
- [ ] Date is in YYYY-MM-DD format
- [ ] Dev server restarted after creating content
- [ ] Browser cache cleared

**Verify in Storyblok**:
1. Open the story
2. Check top-right status (should say "Published")
3. Check folder path in breadcrumb
4. Check component type at top

**Test**:
```bash
# Run test script to verify content is accessible
node test-storyblok.mjs
```

---

### ❌ "Found 0 latest update(s)"

**Problem**: Test script shows no content found.

**Solutions**:
1. **Check folder structure**: Content must be in `en/latest-updates/` or `en/latest-updates/`
2. **Publish content**: Unpublished content won't appear with `version: published`
3. **Check space**: Make sure you're in the right Storyblok space
4. **Folder name case**: Use lowercase for folder names

**Debug**:
```javascript
// Temporarily change test-storyblok.mjs to:
const result = await storyblokApi.get('cdn/stories', {
  version: 'draft', // Try draft instead of published
  starts_with: 'en/latest-updates/',
});
```

---

### ❌ Wrong Date Display

**Problem**: Dates showing incorrectly or causing errors.

**Required Format**: `YYYY-MM-DD` (e.g., `2025-12-15`)

**Wrong Formats**:
- ❌ `12/15/2025`
- ❌ `Dec 15, 2025`
- ❌ `15-12-2025`
- ❌ `2025/12/15`

**Fix**:
1. Go to the story in Storyblok
2. Find the date field
3. Change to `YYYY-MM-DD` format
4. Save and republish

---

## Display Issues

### ❌ Images Not Loading

**Problem**: Images broken or not displaying.

**Checklist**:
- [ ] Image uploaded to Storyblok (not external URL)
- [ ] Image field name is correct (`image` or `thumbnailImage`)
- [ ] Image actually selected in the field
- [ ] Image file size not too large (< 5MB recommended)
- [ ] No CORS errors in browser console

**Test**:
1. Open browser DevTools (F12)
2. Go to Console tab
3. Look for errors
4. Check Network tab for failed image requests

**Fix**:
```astro
<!-- Add fallback image -->
{post.content.image ? (
  <img src={post.content.image.filename} alt={post.content.image.alt} />
) : (
  <img src="/fallback-image.jpg" alt="Default" />
)}
```

---

### ❌ Layout Broken

**Problem**: Page layout looks wrong after adding Storyblok content.

**Common Causes**:
1. **Missing CSS**: Component styles not loading
2. **Rich text**: HTML in `body` field breaking layout
3. **Long titles**: Very long titles overflowing
4. **Missing fields**: Required fields empty

**Debug**:
```astro
<!-- Check what data you're getting -->
<pre>{JSON.stringify(post.content, null, 2)}</pre>
```

**Fix**:
- Add CSS overflow handling
- Validate all required fields in Storyblok
- Add default values for optional fields

---

### ❌ Rich Text Not Rendering

**Problem**: Body content not showing or showing as plain text.

**Check Your Code**:
```astro
<!-- ✅ Correct -->
<div class="post-body" set:html={blok.body} />

<!-- ❌ Wrong -->
<div class="post-body">{blok.body}</div>
```

**Note**: Rich text from Storyblok is HTML, so use `set:html` to render it.

---

## Build & Deployment Issues

### ❌ Build Failing

**Problem**: `yarn build` fails with errors.

**Common Errors**:

**1. "Cannot read property 'content' of undefined"**
- **Cause**: Content not found during build
- **Fix**: Ensure all content is published in Storyblok

**2. "getStaticPaths() returned no paths"**
- **Cause**: No content to generate pages
- **Fix**: Create at least one published post/update

**3. "API rate limit exceeded"**
- **Cause**: Too many API calls during build
- **Fix**: Implement caching or reduce API calls

**Debug**:
```bash
# Build with verbose logging
yarn build --verbose

# Check specific files
astro check
```

---

### ❌ Works Locally but Not in Production

**Problem**: Content shows on `localhost` but not on deployed site.

**Checklist**:
- [ ] Environment variables set in Vercel
- [ ] Using Public token (not Preview) in production
- [ ] Content published (not draft)
- [ ] Build completed successfully
- [ ] No build errors in Vercel logs

**Verify in Vercel**:
1. Go to project settings
2. Check Environment Variables
3. Ensure `STORYBLOK_ACCESS_TOKEN` is set
4. Set `STORYBLOK_BRIDGE=false` for production

---

### ❌ Content Not Updating After Publish

**Problem**: Published changes in Storyblok but not seeing them on live site.

**Explanation**: Static sites need to be rebuilt to show new content.

**Solutions**:

**Option 1: Manual Deploy**
1. Go to Vercel dashboard
2. Click "Deployments"
3. Click "Deploy" button

**Option 2: Auto Deploy with Webhook**
1. In Vercel: Settings → Git → Deploy Hooks
2. Create hook, copy URL
3. In Storyblok: Settings → Webhooks
4. Add webhook with Vercel URL
5. Trigger: "Story published"
6. Now publishing in Storyblok triggers auto-deploy

**Option 3: Git Push**
```bash
git add .
git commit -m "Trigger rebuild"
git push
```

---

## Performance Issues

### ❌ Slow Page Load

**Problem**: Pages loading slowly.

**Optimizations**:

**1. Enable Image Optimization**
```javascript
// Already implemented in getOptimizedImageUrl()
const optimizedUrl = getOptimizedImageUrl(image.filename, 800, 600, 80);
```

**2. Limit API Calls**
```javascript
// Reduce per_page if too many items
const { posts } = await getBlogPosts('en', 1, 9); // Instead of 50
```

**3. Implement Caching**
```javascript
// In astro.config.mjs, ensure output is 'server' for caching
export default defineConfig({
  output: 'server',
  adapter: vercel(),
});
```

**4. Use Static Generation**
```astro
// Ensure getStaticPaths() is used for dynamic routes
export async function getStaticPaths() {
  // Pre-generate all pages at build time
}
```

---

### ❌ Too Many API Calls

**Problem**: Hitting Storyblok API rate limits.

**Check Usage**:
- Storyblok Dashboard → Settings → Space Settings → API Calls

**Solutions**:
1. **Reduce per_page**: Fetch fewer items per request
2. **Cache results**: Store API responses temporarily
3. **Static generation**: Pre-render pages at build time
4. **Upgrade plan**: If consistently hitting limits

---

## Getting More Help

### Check Logs

**Development**:
```bash
yarn dev
# Watch console for errors
```

**Production (Vercel)**:
1. Go to Vercel dashboard
2. Click on deployment
3. View "Build Logs" and "Function Logs"

### Enable Debug Mode

Add to `.env`:
```env
DEBUG=true
ASTRO_TELEMETRY_DISABLED=0
```

### Test API Connection

```bash
# Run test script
node test-storyblok.mjs

# Check specific endpoint
curl -X GET "https://api.storyblok.com/v2/cdn/stories?token=YOUR_TOKEN&starts_with=en/latest-updates/"
```

### Browser Console

1. Open DevTools (F12)
2. Check Console for JavaScript errors
3. Check Network tab for failed requests
4. Check Application tab for storage issues

---

## Still Stuck?

1. **Re-read the guides**:
   - [STORYBLOK_SETUP.md](STORYBLOK_SETUP.md)
   - [CONTENT_EDITOR_GUIDE.md](CONTENT_EDITOR_GUIDE.md)
   - [ARCHITECTURE.md](ARCHITECTURE.md)

2. **Check examples**:
   - Look at existing working posts in Storyblok
   - Compare with your failing content

3. **Start fresh**:
   - Create a simple test post
   - Verify it works
   - Compare to problematic content

4. **Get support**:
   - Storyblok Discord: https://discord.gg/storyblok
   - Storyblok Docs: https://www.storyblok.com/docs
   - Astro Discord: https://astro.build/chat

5. **Contact team**:
   - Share error messages
   - Share screenshots
   - Share browser console output
   - Share Vercel build logs

---

**Remember**: Most issues are due to:
1. Environment variables not set
2. Content not published
3. Wrong folder structure
4. Incorrect field names
5. Need to rebuild/redeploy

Check these first! 🔍
