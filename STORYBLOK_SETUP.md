# Storyblok setup for Latest updates

This site loads **Latest updates** from Storyblok at request time (Astro **server** mode on Vercel). Momentum Design web components used in the CMS (`mdc-buttonlink`, etc.) are registered from the Astro components under `src/storyblok/`.

## How publishing relates to Vercel (important)

- **You do not need a new Git deploy for every Storyblok edit.** After the client clicks **Publish** in Storyblok, the live site reads the **published** JSON from Storyblok’s CDN on the next visit. Your Astro app already uses `version: 'published'` for normal traffic.
- **Draft / Visual Editor** uses a **Preview** access token (`STORYBLOK_TOKEN` on the server). Preview adds query parameters such as `_storyblok`; the app then loads **draft** content so editors see unsaved changes inside Storyblok.
- **Optional:** If you ever switch to full static builds or want a deploy on every publish anyway, add a Storyblok webhook to a [Vercel Deploy Hook](https://vercel.com/docs/deploy-hooks). That is **not required** for the current SSR setup.

## 1. Storyblok space

1. Create a space (or use an existing one) at [storyblok.com](https://www.storyblok.com).
2. Note the **region** (US or EU). Set `STORYBLOK_REGION=us` or `STORYBLOK_REGION=eu` in `.env` and Vercel (see below).

## 2. Access token (Preview)

1. In Storyblok: **Settings → Access → Access tokens**.
2. Use the **Preview** token (not Public) so draft content works in the Visual Editor.
3. Put it in `.env` locally:
  ```bash
   STORYBLOK_TOKEN=your_preview_token_here
   STORYBLOK_REGION=us
  ```
4. In **Vercel → Project → Settings → Environment Variables**, add the same `STORYBLOK_TOKEN` and optional `STORYBLOK_REGION` for **Production** (and **Preview** if you use Vercel preview deployments).
  **Do not** expose this token in client-side code; it is only used on the server.

## 3. Block components (exact technical names)

Create these in **Block library** with these **technical names** (snake_case). They map to files in `src/storyblok/` (e.g. `update_article` → `UpdateArticle.astro`).

These bloks mirror every `**@momentum-design/components`** tag used in this repo’s Astro pages (`mdc-button`, `mdc-buttonlink`, `mdc-card`, `mdc-icon`, `mdc-input`, `mdc-link`, `mdc-text`, `mdc-textarea`, `mdc-toggle`).  
**Not** exposed as bloks: `mdc-iconprovider` (global shell in `MomentumProviders.astro` only).

### Storyblok block kind (Nestable vs Content type vs Universal)

When you add each definition in the **Block library**, Storyblok asks what kind of block it is. For this integration:


| Storyblok kind         | Use for                                                                                                                                                                                                                                                                                                                                |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Content type block** | `**update_article` only.** Each Latest update *story* uses this as the **root** component (the story’s top-level blok).                                                                                                                                                                                                                |
| **Nestable block**     | **All other bloks** in this doc (`update_richtext`, `update_image`, `update_button_link`, `update_text`, `update_button`, `update_card`, `update_icon`, `update_link`, `update_input`, `update_textarea`, `update_toggle`). They only appear inside **Blocks** fields (`body`, `before_body`, `after_body`, card footer fields, etc.). |
| **Universal block**    | **Not required here.** Universal bloks can act as a story root *or* be nested. If you already marked `update_article` as a content type block and the rest as nestable, you do not need Universal for this project.                                                                                                                    |


Then wire **content types** to your folders: for `en/latest-updates/` and `es/latest-updates/`, set the default / allowed root so new stories use `**update_article`** (exact steps depend on your space: **Content** folder settings and/or **Settings → Content Types**).

### `update_article` (root block for each story)


| Field          | Type        | Notes                                                                                                                        |
| -------------- | ----------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `title`        | Text        | Page title & H1                                                                                                              |
| `subtitle`     | Text (long) | Optional                                                                                                                     |
| `publish_date` | Text        | Shown as date string (e.g. `November 12, 2025`)                                                                              |
| `summary`      | Text (long) | Used on the listing page cards                                                                                               |
| `thumbnail`    | Asset       | Image for listing cards                                                                                                      |
| `body`         | Blocks      | Allowed nestable bloks (all below except `update_article` is optional; you can allow `update_card` inside `body` for layout) |


**Suggested `body` allow-list:**  
`update_richtext`, `update_image`, `update_button_link`, `update_text`, `update_button`, `update_card`, `update_icon`, `update_link`, `update_input`, `update_textarea`, `update_toggle`.

### `update_richtext`


| Field  | Type     |
| ------ | -------- |
| `body` | Richtext |


### `update_image`


| Field     | Type  |
| --------- | ----- |
| `image`   | Asset |
| `caption` | Text  |


Set **alt** on the asset in Storyblok for accessibility.

### `update_button_link` → `mdc-buttonlink`


| Field           | Type    | Notes                                        |
| --------------- | ------- | -------------------------------------------- |
| `label`         | Text    |                                              |
| `href`          | Text    | URL                                          |
| `size`          | Number  | Default `40` (matches header CTA / listings) |
| `variant`       | Text    | Optional; Momentum variant token             |
| `rel`           | Text    | Default `noopener noreferrer`                |
| `class_name`    | Text    | Optional CSS class                           |
| `soft_disabled` | Boolean | Optional                                     |


### `update_text` → `mdc-text`


| Field        | Type | Notes                                                                                                      |
| ------------ | ---- | ---------------------------------------------------------------------------------------------------------- |
| `text`       | Text | Content                                                                                                    |
| `type`       | Text | Typography token (default `body-midsize-regular`). See Momentum `mdc-text` docs for allowed `type` values. |
| `tagname`    | Text | HTML tag (default `p`). E.g. `h1`, `h2`, `span`, `time`.                                                   |
| `class_name` | Text | Optional                                                                                                   |


### `update_button` → `mdc-button`


| Field         | Type    | Notes                                                                                                                                        |
| ------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `label`       | Text    |                                                                                                                                              |
| `variant`     | Text    | Default `primary`; repo also uses `outlined`.                                                                                                |
| `button_type` | Text    | HTML button `type`: `button`, `submit`, `reset` (default `button`). Use `button_type` so it does not clash with Storyblok’s internal fields. |
| `size`        | Number  | Optional; e.g. `40`, `32`.                                                                                                                   |
| `disabled`    | Boolean | Optional                                                                                                                                     |
| `class_name`  | Text    | Optional                                                                                                                                     |


### `update_link` → `mdc-link` (+ inner `mdc-text`)


| Field        | Type    | Notes                                               |
| ------------ | ------- | --------------------------------------------------- |
| `label`      | Text    | Link text                                           |
| `href`       | Text    | URL                                                 |
| `inline`     | Boolean | Optional                                            |
| `size`       | Text    | `small` / `midsize` / `large` (default `large`)     |
| `text_type`  | Text    | Inner `mdc-text` type (default `body-large-medium`) |
| `class_name` | Text    | Optional                                            |
| `rel`        | Text    | Default `noopener noreferrer`                       |


### `update_icon` → `mdc-icon`


| Field        | Type | Notes                                                            |
| ------------ | ---- | ---------------------------------------------------------------- |
| `name`       | Text | Icon name (must exist in your icon set / provider)               |
| `size`       | Text | Default `48`                                                     |
| `aria_label` | Text | Optional; required for informative icons per Momentum a11y notes |


### `update_card` → `mdc-card`


| Field                     | Type   | Notes                                                                 |
| ------------------------- | ------ | --------------------------------------------------------------------- |
| `variant`                 | Text   | Optional: `border`, `ghost`, `promotional` (see Momentum card docs).  |
| `before_body`             | Blocks | Slotted as `before-body` (e.g. meta row like `blog.astro`).           |
| `body`                    | Blocks | Main card content (`body` slot).                                      |
| `after_body`              | Blocks | `after-body` slot.                                                    |
| `footer_button_primary`   | Blocks | Restrict to **one** `update_button` → `footer-button-primary` slot.   |
| `footer_button_secondary` | Blocks | Restrict to **one** `update_button` → `footer-button-secondary` slot. |
| `footer_link`             | Blocks | Restrict to **one** `update_link` → `footer-link` slot.               |


Nestable inside `before_body` / `body` / `after_body`: same set as `update_article.body` (richtext, image, text, buttons, nested cards, etc.).

### `update_input` → `mdc-input`


| Field          | Type    | Notes                                                                              |
| -------------- | ------- | ---------------------------------------------------------------------------------- |
| `label`        | Text    |                                                                                    |
| `input_type`   | Text    | Input `type` (default `text`). Use `input_type` to avoid Storyblok reserved names. |
| `name`         | Text    | Optional `name` attribute                                                          |
| `element_id`   | Text    | Optional `id`                                                                      |
| `placeholder`  | Text    | Optional                                                                           |
| `autocomplete` | Text    | Optional                                                                           |
| `required`     | Boolean | Optional                                                                           |
| `disabled`     | Boolean | Optional                                                                           |


### `update_textarea` → `mdc-textarea`


| Field            | Type    | Notes          |
| ---------------- | ------- | -------------- |
| `label`          | Text    |                |
| `name`           | Text    | Optional       |
| `element_id`     | Text    | Optional       |
| `placeholder`    | Text    | Optional       |
| `wrap`           | Text    | Default `soft` |
| `cols` / `rows`  | Number  | Optional       |
| `required`       | Boolean | Optional       |
| `disabled`       | Boolean | Optional       |
| `autocomplete`   | Text    | Optional       |
| `autocapitalize` | Text    | Optional       |


### `update_toggle` → `mdc-toggle`


| Field        | Type    | Notes                                                   |
| ------------ | ------- | ------------------------------------------------------- |
| `name`       | Text    | Default `toggle`                                        |
| `label`      | Text    |                                                         |
| `value`      | Text    | Optional                                                |
| `checked`    | Boolean | Initial checked state                                   |
| `size`       | Text    | `default` or `compact` (default `compact`, matches nav) |
| `disabled`   | Boolean | Optional                                                |
| `aria_label` | Text    | Optional                                                |


Toggles in articles are **presentational** unless you add your own client script; in the shell nav they drive language switch via `onclick` (not modeled in CMS).

## 4. Content structure (folders & slugs)

Stories must live under these **full slug** prefixes (folders in Storyblok):


| Language | Folder path in Storyblok | Public URL on the site      |
| -------- | ------------------------ | --------------------------- |
| English  | `en/latest-updates/`     | `/latest-updates/{slug}`    |
| Spanish  | `es/latest-updates/`     | `/es/latest-updates/{slug}` |


Example:

- Create folders: `en` → `latest-updates` → add a story with slug `october-briefing`.
- **full_slug** will be `en/latest-updates/october-briefing`.
- **Public URL:** `https://your-domain.com/latest-updates/october-briefing`

For each new story:

1. Set the root block to **`update_article`**.
2. Fill **title**, **summary**, **thumbnail** (for the index), **publish_date**, and **body** blocks.
3. **Publish** when ready.

## 5. Visual Editor preview URLs

### Where to set the preview (there is usually no “folder Preview URL”)

In current Storyblok spaces, **per-folder Preview URL** is often **not available** in the UI. Preview is configured for the **whole space** instead:

1. Open your space → **Settings** (gear) → **Visual Editor** (sometimes under **Space** settings).
2. Set **Location / default preview URL** to your site origin, for example:
   - **Local with Visual Editor:** `https://localhost:4321/` (see **“http:// is not allowed”** below — plain `http://localhost` is blocked).
   - **Production / Vercel:** `https://your-domain.com/` (HTTPS; easiest way to preview CMS without local SSL).
3. Storyblok will load the Visual Editor iframe using your story path (commonly the story **`full_slug`**, e.g. `en/latest-updates/my-post`) appended to that base, plus `_storyblok` query params for live editing.

If you use **multiple environments**, add several preview locations in the same area and switch with **Change URL** (or similar) inside the Visual Editor toolbar.

**Demo spaces:** Preview may be fixed to Storyblok’s demo frontend; use a normal space to set your own URL.

### “http:// is not allowed” (localhost in the Visual Editor)

Storyblok runs on **HTTPS**. Browsers block embedding **`http://localhost`** in that iframe (mixed content), so you see **“http:// is not allowed”** when the preview URL starts with `http://`.

**Option A — Recommended for editors:** Set the Visual Editor preview URL to your **HTTPS** deployment (Vercel production or preview), e.g. `https://your-app.vercel.app/`. No local SSL setup; edits still use the Preview token and `_storyblok` params.

**Option B — Local HTTPS dev (this repo):**

```bash
yarn dev:storyblok
```

That starts Astro with a **trusted-style self-signed** cert via [`@vitejs/plugin-basic-ssl`](https://github.com/vitejs/vite-plugin-basic-ssl). Then in Storyblok → **Settings → Visual Editor**, set the preview base to **`https://localhost:4321/`** (note **`https`**). Your browser will warn once about the certificate — proceed for local dev (Chrome: “Advanced” → proceed).

You can also set `STORYBLOK_LOCAL_HTTPS=1` in `.env` and run `yarn dev` the same way.

**Option C — Storyblok’s own docs:** Use **mkcert** + **local-ssl-proxy** (or similar) in front of port **4321** (not only 3000). See Storyblok’s in-app help and [Why is the editor running on https?](https://www.storyblok.com/faq/why-is-the-editor-running-on-https).

### English `en/` prefix vs your public URLs

English stories use `full_slug` like `en/latest-updates/october-briefing`, while the live site serves **`/latest-updates/october-briefing`** (no `en/` segment). This repo includes **redirects** so `en/latest-updates/...` on your domain forwards to the canonical English URL, which makes the default Visual Editor path work without any folder-level setting.

- `https://yoursite.com/en/latest-updates/` → `/latest-updates/`
- `https://yoursite.com/en/latest-updates/{slug}` → `/latest-updates/{slug}`

Spanish stories already match: `es/latest-updates/...` is the real URL.

### Optional: manual URL in the editor

If the iframe still opens the wrong path, use the Visual Editor control that **changes the preview URL** (e.g. edit the path in the preview bar) and point it at `/latest-updates/{slug}` for an English story.

## 6. Local development

```bash
yarn install
# Add STORYBLOK_TOKEN to .env (see .env.example)
yarn dev
```

- Normal browsing: `http://localhost:4321/latest-updates`
- **Storyblok Visual Editor against local dev:** run `yarn dev:storyblok` and set the preview base to **`https://localhost:4321/`** (see §5).

## 7. Deployed site (Vercel)

1. Connect the Git repo to Vercel (as you already do for code changes).
2. Set **Environment variables** (`STORYBLOK_TOKEN`, optional `STORYBLOK_REGION`).
3. Redeploy once after adding variables (or trigger a deploy from the Vercel dashboard).

After that, **content-only changes** are: edit in Storyblok → **Publish**. No Git push required for new update posts.

## 8. Developer workflow (unchanged)

- Layout, new block types, styling, and non-CMS pages: still **edit code → push → Vercel builds**.
- New Storyblok **block types** require a matching `.astro` file under `src/storyblok/` and a new block in the Storyblok library with the same technical name.

## Troubleshooting


| Issue                          | What to check                                                                                                                       |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| Empty listing in dev           | `.env` has `STORYBLOK_TOKEN`; stories exist under `en/latest-updates/` or `es/latest-updates/`; root component is `update_article`. |
| 404 on article                 | Story **full_slug** matches `en/latest-updates/{slug}` or `es/latest-updates/{slug}`; slug in the URL is the **last** segment only. |
| Draft not visible on live site | Only **published** content is public; use Visual Editor + Preview token for drafts.                                                 |
| Images blocked                 | `a.storyblok.com` is already allowed in `astro.config.mjs` `image.remotePatterns`.                                                  |
| No “folder Preview URL”        | Normal: use **Settings → Visual Editor** at space level. English `en/latest-updates/...` URLs redirect to `/latest-updates/...` on this site (§5). |
| “http:// is not allowed”       | Storyblok is HTTPS; use **`https://localhost:4321/`** with `yarn dev:storyblok`, or point preview at **HTTPS Vercel** (§5). |


