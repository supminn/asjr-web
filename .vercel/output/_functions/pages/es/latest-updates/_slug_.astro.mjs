import '../../../chunks/page-ssr_BEpyoz7i.mjs';
import { c as createComponent, d as createAstro, r as renderComponent, a as renderScript, b as renderTemplate, m as maybeRenderHead } from '../../../chunks/astro/server_5qf57gCJ.mjs';
import { t, $ as $$Layout } from '../../../chunks/Layout_CPNVjOWr.mjs';
import { $ as $$StoryblokComponent } from '../../../chunks/StoryblokComponent_CBZqgk4z.mjs';
import { f as fetchUpdateStoryBySlug } from '../../../chunks/updates_Dm2BCHbs.mjs';
export { renderers } from '../../../renderers.mjs';

const $$Astro = createAstro();
const $$slug = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$slug;
  const baseUrl = "/";
  const slug = Astro2.params.slug;
  if (!slug) {
    return Astro2.redirect(baseUrl + "es/latest-updates/");
  }
  const lang = "es";
  const latestUpdatesUrl = baseUrl + "es/latest-updates/";
  const story = await fetchUpdateStoryBySlug(Astro2, lang, slug);
  if (!story || story.content?.component !== "update_article") {
    Astro2.response.status = 404;
  }
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": story?.content?.title ? String(story.content.title) : t(lang, "latestUpdates.pageTitle") }, { "default": async ($$result2) => renderTemplate`${story && story.content?.component === "update_article" ? renderTemplate`${renderComponent($$result2, "StoryblokComponent", $$StoryblokComponent, { "blok": story.content, "lang": lang, "latestUpdatesUrl": latestUpdatesUrl })}` : renderTemplate`${maybeRenderHead()}<section class="section latest-updates details"> <div class="inner-container"> <p>${t(lang, "latestUpdates.notFound")}</p> ${renderComponent($$result2, "mdc-buttonlink", "mdc-buttonlink", { "size": "40", "href": latestUpdatesUrl, "rel": "noopener noreferrer" }, { "default": () => renderTemplate` ${t(lang, "latestUpdates.article.backButton")} ` })} </div> </section>`}` })} ${renderScript($$result, "/Users/supriyam/Documents/Github/asjr-web/src/pages/es/latest-updates/[slug].astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/supriyam/Documents/Github/asjr-web/src/pages/es/latest-updates/[slug].astro", void 0);
const $$file = "/Users/supriyam/Documents/Github/asjr-web/src/pages/es/latest-updates/[slug].astro";
const $$url = "/es/latest-updates/[slug]";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$slug,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
