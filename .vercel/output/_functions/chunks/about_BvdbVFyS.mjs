import './page-ssr_BEpyoz7i.mjs';
import { c as createComponent, d as createAstro, a as renderScript, r as renderComponent, b as renderTemplate, m as maybeRenderHead, e as addAttribute } from './astro/server_5qf57gCJ.mjs';
import { t, $ as $$Layout } from './Layout_CPNVjOWr.mjs';
import { $ as $$Image } from './_astro_assets_CVKxu2SE.mjs';
import { $ as $$GraduationCap, a as $$ChatsTeardrop, b as $$Handshake, c as $$SealCheck } from './SealCheck_aVWLERjO.mjs';
import { $ as $$SpeakerHigh } from './SpeakerHigh_CrxzefPf.mjs';

const Hero01 = new Proxy({"src":"/_astro/hero-01.BWWQeqzk.png","width":1496,"height":997,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/supriyam/Documents/Github/asjr-web/src/assets/images/about/hero-01.png";
							}
							
							return target[name];
						}
					});

const Hero02 = new Proxy({"src":"/_astro/hero-02.TAFSnhrs.png","width":441,"height":660,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/supriyam/Documents/Github/asjr-web/src/assets/images/about/hero-02.png";
							}
							
							return target[name];
						}
					});

const VideoPlaceholder = new Proxy({"src":"/_astro/video-placeholder.skk-rRsk.png","width":2630,"height":1424,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/supriyam/Documents/Github/asjr-web/src/assets/images/about/video-placeholder.png";
							}
							
							return target[name];
						}
					});

const VisionImage = new Proxy({"src":"/_astro/vision.BivIp3Ny.png","width":660,"height":441,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/supriyam/Documents/Github/asjr-web/src/assets/images/about/vision.png";
							}
							
							return target[name];
						}
					});

const MissionImage = new Proxy({"src":"/_astro/mission.D2r7LdjW.png","width":640,"height":480,"format":"jpg","orientation":1}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/supriyam/Documents/Github/asjr-web/src/assets/images/about/mission.png";
							}
							
							return target[name];
						}
					});

const $$Astro = createAstro();
const $$About = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$About;
  const baseUrl = "/";
  const currentPath = Astro2.url.pathname;
  const relativePath = currentPath.startsWith(baseUrl) ? currentPath.slice(baseUrl.length) : currentPath;
  const lang = relativePath.startsWith("es/") || relativePath.startsWith("es") ? "es" : "en";
  return renderTemplate`${renderScript($$result, "/Users/supriyam/Documents/Github/asjr-web/src/pages/about.astro?astro&type=script&index=0&lang.ts")} ${renderComponent($$result, "Layout", $$Layout, { "title": t(lang, "about.hero.title") + " - ASJR" }, { "default": ($$result2) => renderTemplate`  ${maybeRenderHead()}<section class="section about-hero"> <div class="inner-container"> <div class="section-title"> <h1>${t(lang, "about.hero.title")}</h1> <p class="hero-subtitle"> ${t(lang, "about.hero.subtitle")} </p> </div> <div class="hero-images"> <div class="hero-image-large"> ${renderComponent($$result2, "Image", $$Image, { "src": Hero01, "alt": t(lang, "about.hero.imageAlt1") })} </div> <div class="hero-image-small"> ${renderComponent($$result2, "Image", $$Image, { "src": Hero02, "alt": t(lang, "about.hero.imageAlt2") })} </div> </div> </div> </section>  <section class="section secondary about-story"> <div class="inner-container"> <div class="section-title centered"> <h2 class="sub-header"> ${t(lang, "about.story.heading")} </h2> <p class="story-description"> ${t(lang, "about.story.description")} </p> </div> <div class="video-container"> <video controls preload="metadata"${addAttribute(VideoPlaceholder.src, "poster")}${addAttribute(t(lang, "about.story.videoAlt"), "aria-label")} class="about-video"> <source${addAttribute(`${baseUrl}videos/our-story.mp4`, "src")} type="video/mp4"> <track kind="captions"${addAttribute(`${baseUrl}captions/our-story-en.vtt`, "src")} srclang="en" label="English"${addAttribute(lang === "en", "default")}> <track kind="captions"${addAttribute(`${baseUrl}captions/our-story-es.vtt`, "src")} srclang="es" label="Español"${addAttribute(lang === "es", "default")}> <p>${t(lang, "about.story.videoFallback")}</p> </video> </div> </div> </section>  <section class="section about-vision"> <div class="inner-container"> <div class="section-content"> <div class="section-text"> <h2>${t(lang, "about.vision.heading")}</h2> <p> ${t(lang, "about.vision.description")} </p> </div> <div class="section-image"> ${renderComponent($$result2, "Image", $$Image, { "src": VisionImage, "alt": t(lang, "about.vision.imageAlt") })} </div> </div> </div> </section>  <section class="section secondary about-mission"> <div class="inner-container"> <div class="section-content"> <div class="section-image"> ${renderComponent($$result2, "Image", $$Image, { "src": MissionImage, "alt": t(lang, "about.mission.imageAlt") })} </div> <div class="section-text"> <h2>${t(lang, "about.mission.heading")}</h2> <p> ${t(lang, "about.mission.description")} </p> </div> </div> </div> </section>  <section class="section tertiary about-goals"> <div class="inner-container"> <!-- First Row: Header + 2 Cards --> <div class="goals-row-1"> <div class="goals-header"> <div class="section-title"> <h2>${t(lang, "about.goals.heading")}</h2> <p class="goals-description"> ${t(lang, "about.goals.description")} </p> </div> </div> <div class="card-list goals-cards-row-1"> <ul> <li> <div class="card-icon">${renderComponent($$result2, "GraduationCap", $$GraduationCap, { "class": "icon" })}</div> <label>${t(lang, "about.goals.education.title")}</label> <p> ${t(lang, "about.goals.education.description")} </p> </li> <li> <div class="card-icon">${renderComponent($$result2, "ChatsTeardrop", $$ChatsTeardrop, { "class": "icon" })}</div> <label>${t(lang, "about.goals.communication.title")}</label> <p> ${t(lang, "about.goals.communication.description")} </p> </li> </ul> </div> </div> <!-- Second Row: 3 Cards --> <div class="card-list goals-cards-row-2"> <ul> <li> <div class="card-icon">${renderComponent($$result2, "SpeakerHigh", $$SpeakerHigh, { "class": "icon" })}</div> <label>${t(lang, "about.goals.advocacy.title")}</label> <p> ${t(lang, "about.goals.advocacy.description")} </p> </li> <li> <div class="card-icon">${renderComponent($$result2, "Handshake", $$Handshake, { "class": "icon" })}</div> <label>${t(lang, "about.goals.collaboration.title")}</label> <p> ${t(lang, "about.goals.collaboration.description")} </p> </li> <li> <div class="card-icon">${renderComponent($$result2, "SealCheck", $$SealCheck, { "class": "icon" })}</div> <label>${t(lang, "about.goals.accountability.title")}</label> <p> ${t(lang, "about.goals.accountability.description")} </p> </li> </ul> </div> </div> </section> ` })} ${renderScript($$result, "/Users/supriyam/Documents/Github/asjr-web/src/pages/about.astro?astro&type=script&index=1&lang.ts")}`;
}, "/Users/supriyam/Documents/Github/asjr-web/src/pages/about.astro", void 0);
const $$file = "/Users/supriyam/Documents/Github/asjr-web/src/pages/about.astro";
const $$url = "/about";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$About,
	file: $$file,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

export { $$About as $, _page as _ };
