import '../../../chunks/page-ssr_BEpyoz7i.mjs';
import { c as createComponent, d as createAstro } from '../../../chunks/astro/server_5qf57gCJ.mjs';
import 'clsx';
export { renderers } from '../../../renderers.mjs';

const $$Astro = createAstro();
const $$slug = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$slug;
  const baseUrl = "/";
  const slug = Astro2.params.slug;
  if (!slug) {
    return Astro2.redirect(baseUrl + "latest-updates/");
  }
  return Astro2.redirect(baseUrl + "latest-updates/" + slug);
}, "/Users/supriyam/Documents/Github/asjr-web/src/pages/en/latest-updates/[slug].astro", void 0);
const $$file = "/Users/supriyam/Documents/Github/asjr-web/src/pages/en/latest-updates/[slug].astro";
const $$url = "/en/latest-updates/[slug]";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$slug,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
