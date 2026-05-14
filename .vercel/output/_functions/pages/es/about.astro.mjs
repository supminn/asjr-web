import '../../chunks/page-ssr_BEpyoz7i.mjs';
import { c as createComponent, r as renderComponent, b as renderTemplate } from '../../chunks/astro/server_5qf57gCJ.mjs';
import { $ as $$About$1 } from '../../chunks/about_BvdbVFyS.mjs';
export { renderers } from '../../renderers.mjs';

const $$About = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "AboutPage", $$About$1, {})}`;
}, "/Users/supriyam/Documents/Github/asjr-web/src/pages/es/about.astro", void 0);

const $$file = "/Users/supriyam/Documents/Github/asjr-web/src/pages/es/about.astro";
const $$url = "/es/about";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$About,
	file: $$file,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
