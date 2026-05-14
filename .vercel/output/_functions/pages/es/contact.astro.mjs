import '../../chunks/page-ssr_BEpyoz7i.mjs';
import { c as createComponent, r as renderComponent, b as renderTemplate } from '../../chunks/astro/server_5qf57gCJ.mjs';
import { $ as $$Contact$1 } from '../../chunks/contact_Bk4aEywG.mjs';
export { renderers } from '../../renderers.mjs';

const $$Contact = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "ContactPage", $$Contact$1, {})}`;
}, "/Users/supriyam/Documents/Github/asjr-web/src/pages/es/contact.astro", void 0);

const $$file = "/Users/supriyam/Documents/Github/asjr-web/src/pages/es/contact.astro";
const $$url = "/es/contact";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$Contact,
	file: $$file,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
