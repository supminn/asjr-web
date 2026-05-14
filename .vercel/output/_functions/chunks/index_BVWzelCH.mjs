import './page-ssr_BEpyoz7i.mjs';
import { c as createComponent, d as createAstro, r as renderComponent, a as renderScript, b as renderTemplate, m as maybeRenderHead } from './astro/server_5qf57gCJ.mjs';
import { t, $ as $$Layout } from './Layout_CPNVjOWr.mjs';
import { $ as $$Image } from './_astro_assets_CVKxu2SE.mjs';
import { s as storyblokVersion, a as fetchUpdateStories } from './updates_Dm2BCHbs.mjs';
/* empty css                         */

const $$Astro = createAstro();
const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Index;
  const baseUrl = "/";
  const currentPath = Astro2.url.pathname;
  const relativePath = currentPath.startsWith(baseUrl) ? currentPath.slice(baseUrl.length) : currentPath;
  const lang = relativePath.startsWith("es/") || relativePath.startsWith("es") ? "es" : "en";
  const version = storyblokVersion(Astro2);
  function getArticleUrl(slug) {
    const prefix = lang === "es" ? "es/latest-updates/" : "latest-updates/";
    return baseUrl + prefix + slug;
  }
  let stories = [];
  try {
    stories = await fetchUpdateStories(lang, version);
  } catch (err) {
    console.error("[Storyblok] Failed to load latest updates:", err);
  }
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": t(lang, "latestUpdates.pageTitle"), "data-astro-cid-ahd7u6vz": true }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="section latest-updates-index" data-astro-cid-ahd7u6vz> <div class="inner-container" data-astro-cid-ahd7u6vz> <h1 data-astro-cid-ahd7u6vz>${t(lang, "latestUpdates.title")}</h1> <p data-astro-cid-ahd7u6vz>${t(lang, "latestUpdates.description")}</p> ${stories.length === 0 ? renderTemplate`<p class="latest-updates-empty" data-astro-cid-ahd7u6vz> ${t(lang, "latestUpdates.emptyCms")} </p>` : null} <div class="card-list" data-astro-cid-ahd7u6vz> <ul data-astro-cid-ahd7u6vz> ${stories.map((story) => {
    const content = story.content;
    const thumb = content.thumbnail?.filename;
    const thumbAlt = content.thumbnail?.alt ?? "";
    return renderTemplate`<li data-astro-cid-ahd7u6vz> ${thumb ? renderTemplate`${renderComponent($$result2, "Image", $$Image, { "class": "card-image", "src": thumb, "alt": thumbAlt, "width": 800, "height": 450, "data-astro-cid-ahd7u6vz": true })}` : renderTemplate`<div class="card-image card-image-placeholder" aria-hidden="true" data-astro-cid-ahd7u6vz></div>`} <div class="card-list-content" data-astro-cid-ahd7u6vz> <div class="card-list-content-title" data-astro-cid-ahd7u6vz> <h2 data-astro-cid-ahd7u6vz>${content.title}</h2> <p data-astro-cid-ahd7u6vz>${content.publish_date}</p> </div> <p data-astro-cid-ahd7u6vz>${content.summary}</p> ${renderComponent($$result2, "mdc-buttonlink", "mdc-buttonlink", { "class": "read-more", "size": "40", "href": getArticleUrl(story.slug), "rel": "noopener noreferrer", "data-astro-cid-ahd7u6vz": true }, { "default": () => renderTemplate` ${t(lang, "latestUpdates.article.link")} ` })} </div> </li>`;
  })} </ul> </div> </div> </section> ` })} ${renderScript($$result, "/Users/supriyam/Documents/Github/asjr-web/src/pages/latest-updates/index.astro?astro&type=script&index=0&lang.ts")} `;
}, "/Users/supriyam/Documents/Github/asjr-web/src/pages/latest-updates/index.astro", void 0);
const $$file = "/Users/supriyam/Documents/Github/asjr-web/src/pages/latest-updates/index.astro";
const $$url = "/latest-updates";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

export { $$Index as $, _page as _ };
