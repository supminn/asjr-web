# Storyblok Quick Reference Card

## 🚀 Quick Start

```bash
# 1. Setup
cp .env.example .env
# Add: STORYBLOK_ACCESS_TOKEN=your-token

# 2. Install
yarn install

# 3. Test
node test-storyblok.mjs

# 4. Run
yarn dev
```

## 📍 Important URLs

| Purpose | URL |
|---------|-----|
| Storyblok CMS | https://app.storyblok.com |
| Local Dev | http://localhost:4321 |
| Blog Page | /latest-updates |
| Latest Updates | /latest-updates |

## 📁 Key Files

| File | Purpose |
|------|---------|
| `src/lib/storyblok.ts` | API functions |
| `src/storyblok/BlogPost.astro` | Blog component |
| `src/storyblok/LatestUpdate.astro` | Update component |
| `src/pages/latest-updates/[slug].astro` | Dynamic latest-updates route |
| `.env` | Environment variables |

## 🎯 Documentation Map

| Need | Read |
|------|------|
| **Overview & Setup** | [START_HERE.md](START_HERE.md) |
| **Technical Setup** | [STORYBLOK_SETUP.md](STORYBLOK_SETUP.md) |
| **Add Content** | [CONTENT_EDITOR_GUIDE.md](CONTENT_EDITOR_GUIDE.md) |
| **Migrate Content** | [MIGRATION_GUIDE.md](MIGRATION_GUIDE.md) |
| **Deploy** | [DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md) |
| **Architecture** | [ARCHITECTURE.md](ARCHITECTURE.md) |
| **Fix Issues** | [TROUBLESHOOTING.md](TROUBLESHOOTING.md) |

## 🏗️ Storyblok Structure

```
Stories/
├── en/
│   ├── latest-updates/           ← Latest updates
│   └── latest-updates/ ← Updates
└── es/
    ├── latest-updates/           ← Spanish latest-updates
    └── latest-updates/ ← Spanish updates
```

## 📝 Content Components

### latest-updatesPost
- title (required)
- date (YYYY-MM-DD)
- category
- excerpt
- body
- image

### latestUpdate
- title (required)
- date (YYYY-MM-DD)
- summary
- body
- thumbnailImage
- image

## 🔑 Environment Variables

```env
# .env file
STORYBLOK_ACCESS_TOKEN=your-token-here
STORYBLOK_BRIDGE=true  # dev
STORYBLOK_BRIDGE=false # prod
```

## 📊 Content Flow

```
Editor → Storyblok → API → Website → Users
```

## ⚡ Common Commands

```bash
# Development
yarn dev

# Build
yarn build

# Preview build
yarn preview

# Test Storyblok
node test-storyblok.mjs

# Deploy (push to Git)
git push
```

## ✅ Checklist: New Blog Post

- [ ] Go to Storyblok
- [ ] Navigate to en/latest-updates/
- [ ] Create New Story
- [ ] Choose latest-updatesPost component
- [ ] Fill in all fields
- [ ] Date in YYYY-MM-DD format
- [ ] Upload image (optional)
- [ ] Save
- [ ] Publish
- [ ] Verify on website

## ✅ Checklist: New Latest Update

- [ ] Go to Storyblok
- [ ] Navigate to en/latest-updates/
- [ ] Create New Story
- [ ] Choose latestUpdate component
- [ ] Fill in all fields
- [ ] Date in YYYY-MM-DD format
- [ ] Upload thumbnail
- [ ] Save
- [ ] Publish
- [ ] Verify on website

## 🐛 Quick Troubleshooting

| Problem | Solution |
|---------|----------|
| Content not showing | Check published, restart server |
| 401 Error | Check access token |
| No content found | Check folder structure |
| Images broken | Check upload, field name |
| Wrong dates | Use YYYY-MM-DD format |
| Build failing | Check all content published |
| Not in production | Rebuild/redeploy needed |

## 📞 Get Help

1. Check [TROUBLESHOOTING.md](TROUBLESHOOTING.md)
2. Run `node test-storyblok.mjs`
3. Check browser console
4. Review relevant docs

## 🎓 Learning Path

1. **Start**: [START_HERE.md](START_HERE.md)
2. **Setup**: [STORYBLOK_SETUP.md](STORYBLOK_SETUP.md)
3. **Practice**: Create test content
4. **Migrate**: [MIGRATION_GUIDE.md](MIGRATION_GUIDE.md)
5. **Deploy**: [DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md)
6. **Master**: Read [ARCHITECTURE.md](ARCHITECTURE.md)

## 💡 Pro Tips

✅ **Do**:
- Use descriptive slugs
- Optimize images (< 1MB)
- Preview before publish
- Use YYYY-MM-DD dates
- Keep backups

❌ **Don't**:
- Commit .env file
- Use spaces in slugs
- Upload huge images
- Skip required fields
- Delete without backup

## 🔗 Useful Links

- [Storyblok Docs](https://www.storyblok.com/docs)
- [Storyblok Discord](https://discord.gg/storyblok)
- [Astro Docs](https://docs.astro.build)
- [Momentum Design](https://momentum.design)

---

**Print this card for quick reference!** 📋

**Version**: 1.0 | **Updated**: Dec 15, 2025
