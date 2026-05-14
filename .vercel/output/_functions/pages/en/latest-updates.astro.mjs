import '../../chunks/page-ssr_BEpyoz7i.mjs';
import { c as createComponent, d as createAstro } from '../../chunks/astro/server_5qf57gCJ.mjs';
import 'clsx';
export { renderers } from '../../renderers.mjs';

const $$Astro = createAstro();
const $$Index = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Index;
  const baseUrl = "/";
  return Astro2.redirect(baseUrl + "latest-updates/");
}, "/Users/supriyam/Documents/Github/asjr-web/src/pages/en/latest-updates/index.astro", void 0);
const $$file = "/Users/supriyam/Documents/Github/asjr-web/src/pages/en/latest-updates/index.astro";
const $$url = "/en/latest-updates";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$Index,
	file: $$file,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
