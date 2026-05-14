![Auto Assign](https://github.com/AIR-Hackathon-ASJR/demo-repository/actions/workflows/auto-assign.yml/badge.svg)

![Proof HTML](https://github.com/AIR-Hackathon-ASJR/demo-repository/actions/workflows/proof-html.yml/badge.svg)

![Deploy Page](https://github.com/AIR-Hackathon-ASJR/demo-repository/actions/workflows/deploy-pages.yml/badge.svg)

# ASJR Web - AIR Hackathon 2025

This code repository builds an accessible website for ASJR using **Astro** and **Momentum Design System**. This is part of AIR Hackathon 2025.

## 🎉 **NEW: Storyblok CMS Integration**

This project now includes full Storyblok CMS integration! Content editors can manage latest updates through a drag-and-drop interface.

**👉 [START HERE](START_HERE.md) for Storyblok setup and overview**

## ✨ Features

- 🧩 **Web Components** - Modern, reusable components built with LitElement
- 🎯 **Accessibility First** - WCAG-compliant components with proper ARIA support
- 📱 **Responsive Design** - Mobile-first approach with flexible layouts
- ⚡ **Performance Optimized** - Static site generation with Astro
- 📝 **Storyblok CMS** - Easy content management with drag-and-drop interface

## 📚 Documentation

- **[Storyblok Setup Guide](STORYBLOK_SETUP.md)** - Complete technical setup and integration details
- **[Content Editor Guide](CONTENT_EDITOR_GUIDE.md)** - Quick start guide for adding blog posts and updates
- **[Email Setup](EMAIL_SETUP.md)** - Email configuration instructions
- **[Vercel Deployment](VERCEL_DEPLOYMENT.md)** - Deployment guide

## 🚀 Quick Start

```bash
# Install dependencies
yarn install

# Start development server
yarn dev

# Build for production
yarn build

# Preview production build
yarn preview
```

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
│   └── favicon.svg
├── src
│   ├── assets
│   │   └── astro.svg
│   ├── components
│   │   └── Welcome.astro
│   ├── layouts
│   │   └── Layout.astro
│   └── pages
│       └── index.astro
└── package.json
```

To learn more about the folder structure of an Astro project, refer to [our guide on project structure](https://docs.astro.build/en/basics/project-structure/).

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `yarn install`            | Installs dependencies                            |
| `yarn dev`                | Starts local dev server at `localhost:4321`      |
| `yarn build`              | Build your production site to `./dist/`          |
| `yarn preview`            | Preview your build locally, before deploying     |
| `yarn astro ...`          | Run CLI commands like `astro add`, `astro check` |
| `yarn astro -- --help`    | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).
