import { c as createComponent, d as createAstro, m as maybeRenderHead, s as spreadAttributes, b as renderTemplate, e as addAttribute, r as renderComponent, a as renderScript } from './astro/server_5qf57gCJ.mjs';
/* empty css                           */
import { t } from './Layout_CPNVjOWr.mjs';
import { $ as $$Image } from './_astro_assets_CVKxu2SE.mjs';
import 'clsx';
import { $ as $$SpeakerHigh } from './SpeakerHigh_CrxzefPf.mjs';

const $$Astro$2 = createAstro();
const $$Chat = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$2, $$props, $$slots);
  Astro2.self = $$Chat;
  return renderTemplate`${maybeRenderHead()}<svg${spreadAttributes(Astro2.props)} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M216,48H40A16,16,0,0,0,24,64V224a15.84,15.84,0,0,0,9.25,14.5A16.05,16.05,0,0,0,40,240a15.89,15.89,0,0,0,10.25-3.78l.09-.07L83,208H216a16,16,0,0,0,16-16V64A16,16,0,0,0,216,48ZM40,224h0ZM216,192H80a8,8,0,0,0-5.23,1.95L40,224V64H216Z"></path></svg>`;
}, "/Users/supriyam/Documents/Github/asjr-web/node_modules/phosphor-astro/Chat.astro", void 0);

const $$Astro$1 = createAstro();
const $$Hand = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$Hand;
  return renderTemplate`${maybeRenderHead()}<svg${spreadAttributes(Astro2.props)} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M188,48a27.75,27.75,0,0,0-12,2.71V44a28,28,0,0,0-54.65-8.6A28,28,0,0,0,80,60v64l-3.82-6.13a28,28,0,0,0-48.6,27.82c16,33.77,28.93,57.72,43.72,72.69C86.24,233.54,103.2,240,128,240a88.1,88.1,0,0,0,88-88V76A28,28,0,0,0,188,48Zm12,104a72.08,72.08,0,0,1-72,72c-20.38,0-33.51-4.88-45.33-16.85C69.44,193.74,57.26,171,41.9,138.58a6.36,6.36,0,0,0-.3-.58,12,12,0,0,1,20.79-12,1.76,1.76,0,0,0,.14.23l18.67,30A8,8,0,0,0,96,152V60a12,12,0,0,1,24,0v60a8,8,0,0,0,16,0V44a12,12,0,0,1,24,0v76a8,8,0,0,0,16,0V76a12,12,0,0,1,24,0Z"></path></svg>`;
}, "/Users/supriyam/Documents/Github/asjr-web/node_modules/phosphor-astro/Hand.astro", void 0);

const ContactImage = new Proxy({"src":"/_astro/hero-01.BWWQeqzk.png","width":1496,"height":997,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/supriyam/Documents/Github/asjr-web/src/assets/images/contact/getInvolved.jpg";
							}
							
							return target[name];
						}
					});

const $$Astro = createAstro();
const $$GetInvolvedForm = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$GetInvolvedForm;
  const { class: className = "", lang = "en" } = Astro2.props;
  const url = Astro2.url.href;
  const urlSuffix = url.split("/").pop();
  return renderTemplate`${maybeRenderHead()}<div class="get-involved-container" data-astro-cid-cttoukiy> <!-- Success Banner --> <div id="success-banner" class="banner banner-success" style="display: none;" data-astro-cid-cttoukiy> <div class="banner-icon" data-astro-cid-cttoukiy>✓</div> <div class="banner-content" data-astro-cid-cttoukiy> <span class="banner-text" data-astro-cid-cttoukiy>${t(lang, "form.successMessage")}</span> </div> </div> <!-- Error Banner --> <div id="error-banner" class="banner banner-error" style="display: none;" data-astro-cid-cttoukiy> <div class="banner-icon" data-astro-cid-cttoukiy>✕</div> <div class="banner-content" data-astro-cid-cttoukiy> <span class="banner-text" id="error-message" data-astro-cid-cttoukiy>${t(lang, "form.errorMessage")}</span> </div> </div> <!-- Form and Image --> <div class="flex-container" data-astro-cid-cttoukiy> <div${addAttribute(`contact-form ${className}`, "class")} data-astro-cid-cttoukiy> <div class="form-header" data-astro-cid-cttoukiy> ${renderComponent($$result, "mdc-text", "mdc-text", { "type": "body-large-regular", "tagname": "p", "class": "form-subtitle", "data-astro-cid-cttoukiy": true }, { "default": () => renderTemplate` ${t(lang, "form.subtitle")} ` })} </div> <div class="contact-list" data-astro-cid-cttoukiy> <ul data-astro-cid-cttoukiy> <li data-astro-cid-cttoukiy> <div class="get-invovled-icon" data-astro-cid-cttoukiy>${renderComponent($$result, "Hand", $$Hand, { "data-astro-cid-cttoukiy": true })}</div> <p data-astro-cid-cttoukiy>${t(lang, "form.volunteer")}</p> </li> <li data-astro-cid-cttoukiy> <div class="get-invovled-icon" data-astro-cid-cttoukiy>${renderComponent($$result, "SpeakerHigh", $$SpeakerHigh, { "data-astro-cid-cttoukiy": true })}</div> <p data-astro-cid-cttoukiy>${t(lang, "form.advocate")}</p> </li> <li data-astro-cid-cttoukiy> <div class="get-invovled-icon" data-astro-cid-cttoukiy>${renderComponent($$result, "Chat", $$Chat, { "data-astro-cid-cttoukiy": true })}</div> <p data-astro-cid-cttoukiy>${t(lang, "form.stories")}</p> </li> </ul> </div> <form class="newsletter-form" onsubmit="submitYourMessage(event)" novalidate data-astro-cid-cttoukiy> <fieldset data-astro-cid-cttoukiy> <legend class="sr-only" data-astro-cid-cttoukiy>${t(lang, "form.newsletterSignup")}</legend> <div class="form-row" data-astro-cid-cttoukiy> ${renderComponent($$result, "mdc-input", "mdc-input", { "id": "first-name", "name": "firstName", "label": t(lang, "form.firstName"), "placeholder": t(lang, "form.firstNamePlaceholder"), "autocomplete": "given-name", "required": true, "data-astro-cid-cttoukiy": true })} ${renderComponent($$result, "mdc-input", "mdc-input", { "id": "last-name", "name": "lastName", "label": t(lang, "form.lastName"), "placeholder": t(lang, "form.lastNamePlaceholder"), "autocomplete": "family-name", "required": true, "data-astro-cid-cttoukiy": true })} </div> ${renderComponent($$result, "mdc-input", "mdc-input", { "id": "email", "name": "email", "type": "email", "label": t(lang, "form.emailAddress"), "placeholder": t(lang, "form.emailPlaceholder"), "autocomplete": "email", "required": true, "data-astro-cid-cttoukiy": true })} ${renderComponent($$result, "mdc-textarea", "mdc-textarea", { "id": "message", "name": "message", "label": t(lang, "form.message"), "placeholder": t(lang, "form.messagePlaceholder"), "wrap": "soft", "cols": "170", "required": true, "autocapitalize": "off", "autocomplete": "off", "data-astro-cid-cttoukiy": true })} ${renderComponent($$result, "mdc-button", "mdc-button", { "type": "submit", "variant": "primary", "size": "40", "data-astro-cid-cttoukiy": true }, { "default": () => renderTemplate` ${t(lang, "form.submit")} ` })} </fieldset> </form> </div> ${urlSuffix === "contact" && renderTemplate`${renderComponent($$result, "Image", $$Image, { "class": "image", "src": ContactImage, "alt": t(lang, "form.imageAlt"), "data-astro-cid-cttoukiy": true })}`} </div> </div>  ${renderScript($$result, "/Users/supriyam/Documents/Github/asjr-web/src/components/shared/Form/GetInvolvedForm.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/supriyam/Documents/Github/asjr-web/src/components/shared/Form/GetInvolvedForm.astro", void 0);

export { $$GetInvolvedForm as $ };
