import '../chunks/page-ssr_BEpyoz7i.mjs';
import { c as createComponent, r as renderComponent, b as renderTemplate } from '../chunks/astro/server_5qf57gCJ.mjs';
import { $ as $$Index$1 } from '../chunks/index_DZ6iHNPX.mjs';
export { renderers } from '../renderers.mjs';

const $$Index = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "IndexPage", $$Index$1, {})}`;
}, "/Users/supriyam/Documents/Github/asjr-web/src/pages/es/index.astro", void 0);

const $$file = "/Users/supriyam/Documents/Github/asjr-web/src/pages/es/index.astro";
const $$url = "/es";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$Index,
	file: $$file,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
