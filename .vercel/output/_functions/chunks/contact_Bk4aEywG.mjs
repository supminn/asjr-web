import './page-ssr_BEpyoz7i.mjs';
import { c as createComponent, d as createAstro, r as renderComponent, b as renderTemplate, m as maybeRenderHead } from './astro/server_5qf57gCJ.mjs';
import { t, $ as $$Layout } from './Layout_CPNVjOWr.mjs';
import { $ as $$GetInvolvedForm } from './GetInvolvedForm_BCvI4J8k.mjs';

const $$Astro = createAstro();
const $$Contact = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Contact;
  const baseUrl = "/";
  const currentPath = Astro2.url.pathname;
  const relativePath = currentPath.startsWith(baseUrl) ? currentPath.slice(baseUrl.length) : currentPath;
  const lang = relativePath.startsWith("es/") || relativePath.startsWith("es") ? "es" : "en";
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": t(lang, "getInvolved.pageTitle") }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="section contact-index"> <div class="inner-container"> <h1>${t(lang, "form.title")}</h1> ${renderComponent($$result2, "GetInvolvedForm", $$GetInvolvedForm, { "lang": lang })} </div> </section> ` })}`;
}, "/Users/supriyam/Documents/Github/asjr-web/src/pages/contact.astro", void 0);
const $$file = "/Users/supriyam/Documents/Github/asjr-web/src/pages/contact.astro";
const $$url = "/contact";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Contact,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

export { $$Contact as $, _page as _ };
