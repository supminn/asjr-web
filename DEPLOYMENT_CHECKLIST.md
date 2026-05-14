# Storyblok Integration - Deployment Checklist

Use this checklist to ensure a smooth deployment of the Storyblok integration.

## Pre-Deployment Checklist

### Local Development
- [ ] Storyblok dependencies installed (`yarn install`)
- [ ] `.env` file created with `STORYBLOK_ACCESS_TOKEN`
- [ ] Storyblok space created and configured
- [ ] Components created in Storyblok (`latest-updatesPost` and `latestUpdate`)
- [ ] Folder structure created (`en/latest-updates`, `en/latest-updates`, `es/latest-updates`, `es/latest-updates`)
- [ ] Test content created in Storyblok
- [ ] Test script runs successfully (`node test-storyblok.mjs`)
- [ ] Local dev server runs without errors (`yarn dev`)
- [ ] Blog page displays Storyblok content (`/latest-updates`)
- [ ] Latest updates page displays Storyblok content (`/latest-updates`)
- [ ] Individual latest updates load (`/latest-updates/[slug]`)
- [ ] Individual updates load (`/latest-updates/[slug]`)
- [ ] Images display correctly
- [ ] Spanish content works (`/es/latest-updates`)

### Content Migration
- [ ] Existing latest updates migrated to Storyblok
- [ ] Existing latest updates migrated to Storyblok
- [ ] Spanish content migrated (if applicable)
- [ ] All images uploaded and working
- [ ] All content published (not draft)
- [ ] Old static files backed up

### Testing
- [ ] All pages load without errors
- [ ] No console errors in browser
- [ ] Links work correctly
- [ ] Pagination works (if applicable)
- [ ] Mobile responsiveness maintained
- [ ] Accessibility features still work
- [ ] Newsletter signup still works
- [ ] Navigation works correctly

## Deployment to Vercel

### Environment Variables
- [ ] Go to Vercel project settings
- [ ] Navigate to "Environment Variables"
- [ ] Add `STORYBLOK_ACCESS_TOKEN` (use **Public** token for production)
- [ ] Set value to your Storyblok public access token
- [ ] Add `STORYBLOK_BRIDGE` and set to `false`
- [ ] Apply to Production, Preview, and Development environments
- [ ] Save changes

### Deploy
- [ ] Push changes to your repository
- [ ] Trigger deployment in Vercel (or wait for auto-deploy)
- [ ] Monitor deployment logs for errors
- [ ] Wait for deployment to complete

## Post-Deployment Verification

### Production Site
- [ ] Visit production latest-updates page
- [ ] Verify content loads from Storyblok
- [ ] Test at least 2-3 latest update URLs
- [ ] Visit latest updates page
- [ ] Test at least 2-3 update URLs
- [ ] Check Spanish pages work
- [ ] Verify images load correctly
- [ ] Test on mobile device
- [ ] Test on different browsers (Chrome, Firefox, Safari)
- [ ] Check page load speed
- [ ] Verify SEO meta tags (if configured)

### Content Management Test
- [ ] Log into Storyblok
- [ ] Create a new test latest update
- [ ] Publish it
- [ ] Wait for site rebuild (if webhooks configured) OR manually trigger deploy
- [ ] Verify new post appears on production site
- [ ] Edit the post in Storyblok
- [ ] Republish
- [ ] Verify changes appear (after rebuild)
- [ ] Delete test post

## Optional: Webhook Setup

### Configure Storyblok Webhook
- [ ] In Storyblok, go to Settings → Webhooks
- [ ] Click "Add a webhook"
- [ ] Enter webhook URL from Vercel deploy hook
- [ ] Select trigger: "Story published"
- [ ] Save webhook
- [ ] Test webhook by publishing content
- [ ] Verify auto-deploy triggers in Vercel
- [ ] Confirm content appears after auto-deploy

### Create Vercel Deploy Hook
- [ ] In Vercel, go to Settings → Git
- [ ] Scroll to "Deploy Hooks"
- [ ] Click "Create Hook"
- [ ] Name it "Storyblok Publish"
- [ ] Select branch (usually "main" or "integration")
- [ ] Copy the webhook URL
- [ ] Use this URL in Storyblok webhook setup

## Documentation Handoff

### For Content Editors
- [ ] Share `CONTENT_EDITOR_GUIDE.md`
- [ ] Provide Storyblok login credentials
- [ ] Walk through creating one post
- [ ] Explain publish vs. save
- [ ] Show how to upload images
- [ ] Explain date format requirement

### For Developers
- [ ] Share `STORYBLOK_SETUP.md`
- [ ] Share `STORYBLOK_INTEGRATION_SUMMARY.md`
- [ ] Document any custom modifications
- [ ] Update team documentation/wiki

## Monitoring

### Week 1 After Launch
- [ ] Monitor for 404 errors (missing content)
- [ ] Check for image loading issues
- [ ] Monitor page load performance
- [ ] Collect user feedback
- [ ] Monitor Storyblok API usage/limits
- [ ] Check Vercel build logs for issues

### Week 2-4
- [ ] Review content editor feedback
- [ ] Address any usability issues
- [ ] Optimize if needed
- [ ] Document any additional procedures

## Rollback Plan (If Needed)

If critical issues occur:

1. **Quick rollback**:
   - [ ] Revert to previous commit in Git
   - [ ] Push to trigger new deployment
   - [ ] Verify site works with old version

2. **Partial rollback**:
   - [ ] Restore `*-old.astro` files
   - [ ] Update imports to use old files
   - [ ] Comment out Storyblok integration in astro.config.mjs
   - [ ] Deploy

3. **Debug and redeploy**:
   - [ ] Fix issues locally
   - [ ] Test thoroughly
   - [ ] Redeploy when stable

## Success Criteria

Integration is successful when:
- ✅ All content displays correctly on production
- ✅ Content editors can add/edit posts without developer help
- ✅ New posts appear after publishing (with or without auto-deploy)
- ✅ No broken images or links
- ✅ Page performance is acceptable
- ✅ Mobile and desktop work correctly
- ✅ Zero critical errors in production

## Common Issues & Solutions

### Issue: Content not appearing
**Solution**: Check environment variables in Vercel, ensure token is correct

### Issue: Images broken
**Solution**: Verify images uploaded to Storyblok, check field names match

### Issue: 404 on individual posts
**Solution**: Check that `[slug].astro` files exist and are properly configured

### Issue: Slow page loads
**Solution**: Enable caching, optimize images, consider static generation over SSR

### Issue: Build failing
**Solution**: Check build logs, ensure all dependencies installed, verify API token is valid

## Support Contacts

- **Storyblok Support**: support@storyblok.com
- **Storyblok Discord**: https://discord.gg/storyblok
- **Vercel Support**: https://vercel.com/support
- **Development Team**: [Add your contact info]

---

**Checklist Version**: 1.0
**Last Updated**: December 15, 2025

📋 Print this checklist and check off items as you complete them!
