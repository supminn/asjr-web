import './page-ssr_BEpyoz7i.mjs';
import { c as createComponent, d as createAstro, r as renderComponent, a as renderScript, b as renderTemplate, m as maybeRenderHead } from './astro/server_5qf57gCJ.mjs';
import { t, $ as $$Layout } from './Layout_CPNVjOWr.mjs';
import { $ as $$Image } from './_astro_assets_CVKxu2SE.mjs';

const WhatWeDo01 = new Proxy({"src":"/_astro/what-we-do-07.DZmqRzx-.png","width":640,"height":480,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/supriyam/Documents/Github/asjr-web/src/assets/images/what-we-do/what-we-do-07.png";
							}
							
							return target[name];
						}
					});

const WhatWeDo02 = new Proxy({"src":"/_astro/what-we-do-08.C37B-Ihm.png","width":640,"height":480,"format":"jpg","orientation":1}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/supriyam/Documents/Github/asjr-web/src/assets/images/what-we-do/what-we-do-08.png";
							}
							
							return target[name];
						}
					});

const WhatWeDo03 = new Proxy({"src":"/_astro/what-we-do-09.JwoZ-K0V.png","width":640,"height":481,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/supriyam/Documents/Github/asjr-web/src/assets/images/what-we-do/what-we-do-09.png";
							}
							
							return target[name];
						}
					});

const WhatWeDo04 = new Proxy({"src":"/_astro/what-we-do-10.B3ldnrn4.png","width":640,"height":481,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/supriyam/Documents/Github/asjr-web/src/assets/images/what-we-do/what-we-do-10.png";
							}
							
							return target[name];
						}
					});

const WhatWeDo05 = new Proxy({"src":"/_astro/what-we-do-11.DelePojk.png","width":640,"height":405,"format":"jpg","orientation":1}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/supriyam/Documents/Github/asjr-web/src/assets/images/what-we-do/what-we-do-11.png";
							}
							
							return target[name];
						}
					});

const WhatWeDo06 = new Proxy({"src":"/_astro/what-we-do-13.C6oaHA2o.png","width":640,"height":481,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/supriyam/Documents/Github/asjr-web/src/assets/images/what-we-do/what-we-do-13.png";
							}
							
							return target[name];
						}
					});

const $$Astro = createAstro();
const $$OurWork = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$OurWork;
  const baseUrl = "/";
  const currentPath = Astro2.url.pathname;
  const relativePath = currentPath.startsWith(baseUrl) ? currentPath.slice(baseUrl.length) : currentPath;
  const lang = relativePath.startsWith("es/") || relativePath.startsWith("es") ? "es" : "en";
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": t(lang, "whatWeDo.pageTitle") }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="section what-we-do-index"> <div class="inner-container"> <h1>${t(lang, "whatWeDo.title")}</h1> <p> ${t(lang, "whatWeDo.description")} </p> <!-- Card List --> <div class="card-list"> <ul> <li> ${renderComponent($$result2, "Image", $$Image, { "class": "image-top", "src": WhatWeDo01, "alt": t(lang, "whatWeDo.counsel.imageAlt") })} <div class="card-list-content"> <h2 class="card-list-title">${t(lang, "whatWeDo.counsel.title")}</h2> <p>${t(lang, "whatWeDo.counsel.description")}</p> </div> </li> <li> ${renderComponent($$result2, "Image", $$Image, { "src": WhatWeDo02, "alt": t(lang, "whatWeDo.office.imageAlt") })} <div class="card-list-content"> <h2 class="card-list-title">${t(lang, "whatWeDo.office.title")}</h2> <p> ${t(lang, "whatWeDo.office.description")} </p> </div> </li> <li> ${renderComponent($$result2, "Image", $$Image, { "src": WhatWeDo03, "alt": t(lang, "whatWeDo.dismissal.imageAlt") })} <div class="card-list-content"> <h2 class="card-list-title">${t(lang, "whatWeDo.dismissal.title")}</h2> <p> ${t(lang, "whatWeDo.dismissal.description")} </p> </div> </li> <li> ${renderComponent($$result2, "Image", $$Image, { "src": WhatWeDo04, "alt": t(lang, "whatWeDo.community.imageAlt") })} <div class="card-list-content"> <h2 class="card-list-title">${t(lang, "whatWeDo.community.title")}</h2> <p> ${t(lang, "whatWeDo.community.description")} </p> </div> </li> <li> ${renderComponent($$result2, "Image", $$Image, { "src": WhatWeDo05, "alt": t(lang, "whatWeDo.publicDefenders.imageAlt") })} <div class="card-list-content"> <h2 class="card-list-title">${t(lang, "whatWeDo.publicDefenders.title")}</h2> <p> ${t(lang, "whatWeDo.publicDefenders.description")} </p> </div> </li> <li> ${renderComponent($$result2, "Image", $$Image, { "class": "image-top", "src": WhatWeDo06, "alt": t(lang, "whatWeDo.rightsEducation.imageAlt") })} <div class="card-list-content"> <h2 class="card-list-title">${t(lang, "whatWeDo.rightsEducation.title")}</h2> <p> ${t(lang, "whatWeDo.rightsEducation.description")} </p> </div> </li> </ul> </div> </div> </section> ` })} ${renderScript($$result, "/Users/supriyam/Documents/Github/asjr-web/src/pages/our-work.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/supriyam/Documents/Github/asjr-web/src/pages/our-work.astro", void 0);
const $$file = "/Users/supriyam/Documents/Github/asjr-web/src/pages/our-work.astro";
const $$url = "/our-work";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$OurWork,
	file: $$file,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

export { $$OurWork as $, _page as _ };
