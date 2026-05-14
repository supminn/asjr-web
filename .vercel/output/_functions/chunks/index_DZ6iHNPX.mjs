import './page-ssr_BEpyoz7i.mjs';
import { c as createComponent, d as createAstro, a as renderScript, r as renderComponent, b as renderTemplate, m as maybeRenderHead, u as unescapeHTML } from './astro/server_5qf57gCJ.mjs';
import { t, $ as $$Layout } from './Layout_CPNVjOWr.mjs';
import { $ as $$GetInvolvedForm } from './GetInvolvedForm_BCvI4J8k.mjs';
import { $ as $$Image } from './_astro_assets_CVKxu2SE.mjs';
import { $ as $$GraduationCap, a as $$ChatsTeardrop, b as $$Handshake, c as $$SealCheck } from './SealCheck_aVWLERjO.mjs';
import { $ as $$SpeakerHigh } from './SpeakerHigh_CrxzefPf.mjs';

const HomeHero = new Proxy({"src":"/_astro/home-hero.C9koUTGS.png","width":1280,"height":856,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/supriyam/Documents/Github/asjr-web/src/assets/images/home/home-hero.png";
							}
							
							return target[name];
						}
					});

const WhoWeAre01 = new Proxy({"src":"/_astro/who-we-are-01.DVMPW99B.png","width":262,"height":240,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/supriyam/Documents/Github/asjr-web/src/assets/images/home/who-we-are-01.png";
							}
							
							return target[name];
						}
					});

const WhatWeDo01 = new Proxy({"src":"/_astro/what-we-do-01.BRkI6Znt.png","width":572,"height":591,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/supriyam/Documents/Github/asjr-web/src/assets/images/home/what-we-do-01.png";
							}
							
							return target[name];
						}
					});

const WhatWeDo02 = new Proxy({"src":"/_astro/what-we-do-02.Y82EQ7iB.png","width":572,"height":591,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/supriyam/Documents/Github/asjr-web/src/assets/images/home/what-we-do-02.png";
							}
							
							return target[name];
						}
					});

const WhatWeDo03 = new Proxy({"src":"/_astro/what-we-do-03.BEUXQoLL.png","width":552,"height":682,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/supriyam/Documents/Github/asjr-web/src/assets/images/home/what-we-do-03.png";
							}
							
							return target[name];
						}
					});

const WhatWeDo04 = new Proxy({"src":"/_astro/what-we-do-04.BRXjtynT.png","width":552,"height":682,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/supriyam/Documents/Github/asjr-web/src/assets/images/home/what-we-do-04.png";
							}
							
							return target[name];
						}
					});

const WhatWeDo05 = new Proxy({"src":"/_astro/what-we-do-05.B_0cwiRw.png","width":572,"height":672,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/supriyam/Documents/Github/asjr-web/src/assets/images/home/what-we-do-05.png";
							}
							
							return target[name];
						}
					});

const WhatWeDo06 = new Proxy({"src":"/_astro/what-we-do-06.13SY-b_B.png","width":572,"height":699,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/supriyam/Documents/Github/asjr-web/src/assets/images/home/what-we-do-06.png";
							}
							
							return target[name];
						}
					});

const LatestNews = new Proxy({"src":"/_astro/latest-news.CIN146Tx.png","width":624,"height":490,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/supriyam/Documents/Github/asjr-web/src/assets/images/home/latest-news.png";
							}
							
							return target[name];
						}
					});

const $$Astro = createAstro();
const $$Index = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Index;
  const baseUrl = "/";
  const currentPath = Astro2.url.pathname;
  const relativePath = currentPath.startsWith(baseUrl) ? currentPath.slice(baseUrl.length) : currentPath;
  const lang = relativePath.startsWith("es/") || relativePath.startsWith("es") ? "es" : "en";
  const aboutUs = `${baseUrl}${lang === "es" ? "es/" : ""}about`;
  const whatWeDo = `${baseUrl}${lang === "es" ? "es/" : ""}what-we-do`;
  const latestUpdates = `${baseUrl}${lang === "es" ? "es/" : ""}latest-updates`;
  return renderTemplate`${renderScript($$result, "/Users/supriyam/Documents/Github/asjr-web/src/pages/index.astro?astro&type=script&index=0&lang.ts")} ${renderComponent($$result, "Layout", $$Layout, { "title": t(lang, "main.title") }, { "default": ($$result2) => renderTemplate`  ${maybeRenderHead()}<section class="section hero"> <div class="inner-container"> <h1>${unescapeHTML(t(lang, "hero.title"))}</h1> <p> ${t(lang, "hero.subtitle")} ${renderComponent($$result2, "mdc-buttonlink", "mdc-buttonlink", { "size": "40", "href": aboutUs, "rel": "noopener noreferrer" }, { "default": () => renderTemplate` ${t(lang, "hero.cta")} ` })} </p> ${renderComponent($$result2, "Image", $$Image, { "src": HomeHero, "alt": t(lang, "hero.imageAlt") })} </div> </section>  <section class="section who-we-are"> <div class="inner-container overview"> <!-- Overview --> <div class="section-left"> <div class="section-title"> <h2 class="pre-header">${t(lang, "whoWeAre.tag")}</h2> <p class="sub-header"> ${t(lang, "whoWeAre.heading")} </p> </div> <p> ${t(lang, "whoWeAre.description1")} </p> <p> ${t(lang, "whoWeAre.description2")} ${renderComponent($$result2, "mdc-buttonlink", "mdc-buttonlink", { "size": "40", "href": whatWeDo, "rel": "noopener noreferrer" }, { "default": () => renderTemplate` ${t(lang, "whoWeAre.cta")} ` })} </p> </div> ${renderComponent($$result2, "Image", $$Image, { "class": "section-right", "src": WhoWeAre01, "alt": t(lang, "whoWeAre.imageAlt1") })} </div> <div class="inner-container who-we-are-card-list"> <!-- Card List --> <div class="card-list"> <ul> <li> <div class="card-icon">${renderComponent($$result2, "GraduationCap", $$GraduationCap, { "class": "icon" })}</div> <h3 class="card-list-title">${t(lang, "values.education.title")}</h3> <p> ${t(lang, "values.education.description")} </p> </li> <li> <div class="card-icon">${renderComponent($$result2, "ChatsTeardrop", $$ChatsTeardrop, { "class": "icon" })}</div> <h3 class="card-list-title"> ${t(lang, "values.communication.title")} </h3> <p> ${t(lang, "values.communication.description")} </p> </li> <li> <div class="card-icon">${renderComponent($$result2, "SpeakerHigh", $$SpeakerHigh, { "class": "icon" })}</div> <h3 class="card-list-title">${t(lang, "values.advocacy.title")}</h3> <p> ${t(lang, "values.advocacy.description")} </p> </li> <li> <div class="card-icon">${renderComponent($$result2, "Handshake", $$Handshake, { "class": "icon" })}</div> <h3 class="card-list-title"> ${t(lang, "values.collaboration.title")} </h3> <p> ${t(lang, "values.collaboration.description")} </p> </li> <li> <div class="card-icon">${renderComponent($$result2, "SealCheck", $$SealCheck, { "class": "icon" })}</div> <h3 class="card-list-title">${t(lang, "values.oversight.title")}</h3> <p> ${t(lang, "values.oversight.description")} </p> </li> </ul> </div> </div> </section>  <section class="section secondary what-we-do"> <div class="inner-container"> <!-- Section Overview --> <div class="section-title"> <h2 class="pre-header">${t(lang, "nav.whatWeDo")}</h2> <p class="sub-header"> ${t(lang, "programs.heading")} </p> </div> <!-- Card List --> <div class="card-list"> <ul> <li> ${renderComponent($$result2, "Image", $$Image, { "src": WhatWeDo01, "alt": t(lang, "programs.cafa.imageAlt") })} <div class="card-list-content"> <h3 class="card-list-title">${t(lang, "programs.cafa.title")}</h3> <p>${t(lang, "programs.cafa.description")}</p> </div> </li> <li> ${renderComponent($$result2, "Image", $$Image, { "src": WhatWeDo02, "alt": t(lang, "programs.publicDefender.imageAlt") })} <div class="card-list-content"> <h3 class="card-list-title"> ${t(lang, "programs.publicDefender.title")} </h3> <p> ${t(lang, "programs.publicDefender.description")} </p> </div> </li> <li> ${renderComponent($$result2, "Image", $$Image, { "src": WhatWeDo03, "alt": t(lang, "programs.policeOversight.imageAlt") })} <div class="card-list-content"> <h3 class="card-list-title"> ${t(lang, "programs.policeOversight.title")} </h3> <p> ${t(lang, "programs.policeOversight.description")} </p> </div> </li> <li> ${renderComponent($$result2, "Image", $$Image, { "src": WhatWeDo04, "alt": t(lang, "programs.earlyCaseReview.imageAlt") })} <div class="card-list-content"> <h3 class="card-list-title"> ${t(lang, "programs.earlyCaseReview.title")} </h3> <p> ${t(lang, "programs.earlyCaseReview.description")} </p> </div> </li> <li> ${renderComponent($$result2, "Image", $$Image, { "src": WhatWeDo05, "alt": t(lang, "programs.communityPower.imageAlt") })} <div class="card-list-content"> <h3 class="card-list-title"> ${t(lang, "programs.communityPower.title")} </h3> <p> ${t(lang, "programs.communityPower.description")} </p> </div> </li> <li> ${renderComponent($$result2, "Image", $$Image, { "src": WhatWeDo06, "alt": t(lang, "programs.rightsEducation.imageAlt") })} <div class="card-list-content"> <h3 class="card-list-title"> ${t(lang, "programs.rightsEducation.title")} </h3> <p> ${t(lang, "programs.rightsEducation.description")} </p> </div> </li> </ul> </div> </div> </section>  <section class="section latest-news"> <div class="inner-container"> <div class="left"> <h2>${t(lang, "news.heading")}</h2> <p>${t(lang, "news.description1")}</p> <p> ${t(lang, "news.description2")} ${renderComponent($$result2, "mdc-buttonlink", "mdc-buttonlink", { "size": "40", "href": latestUpdates, "rel": "noopener noreferrer" }, { "default": () => renderTemplate` ${t(lang, "news.cta")} ` })} </p> </div> <div class="right"> ${renderComponent($$result2, "Image", $$Image, { "src": LatestNews, "alt": t(lang, "news.iamgeAlt") })} </div> </div> </section>  <section class="section secondary contact"> <div class="inner-container"> <div class="contact-home"> <h2>${t(lang, "form.title")}</h2> ${renderComponent($$result2, "GetInvolvedForm", $$GetInvolvedForm, { "lang": lang })} </div> </div> </section> ` })} ${renderScript($$result, "/Users/supriyam/Documents/Github/asjr-web/src/pages/index.astro?astro&type=script&index=1&lang.ts")}`;
}, "/Users/supriyam/Documents/Github/asjr-web/src/pages/index.astro", void 0);
const $$file = "/Users/supriyam/Documents/Github/asjr-web/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$Index,
	file: $$file,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

export { $$Index as $, _page as _ };
