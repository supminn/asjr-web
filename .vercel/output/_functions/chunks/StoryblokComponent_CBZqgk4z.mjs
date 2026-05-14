import { c as createComponent, d as createAstro, m as maybeRenderHead, s as spreadAttributes, e as addAttribute, r as renderComponent, a as renderScript, b as renderTemplate, u as unescapeHTML } from './astro/server_5qf57gCJ.mjs';
import { g as gj, f as fj, B as Bp } from './page-ssr_BEpyoz7i.mjs';
import { t } from './Layout_CPNVjOWr.mjs';
/* empty css                          */
import 'clsx';

const $$Astro$d = createAstro();
const $$UpdateArticle = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$d, $$props, $$slots);
  Astro2.self = $$UpdateArticle;
  const { blok, lang, latestUpdatesUrl } = Astro2.props;
  const body = blok.body ?? [];
  return renderTemplate`${maybeRenderHead()}<article class="section latest-updates details"${spreadAttributes(gj(blok))}> <div class="inner-container"> <div class="breadcrumb"> <div class="level"> <a${addAttribute(latestUpdatesUrl, "href")}>${t(lang, "nav.latestUpdates")}</a> </div> <div class="divider">&gt;</div> <div class="level active">${blok.title}</div> </div> <div class="article-header-info"> <h1>${blok.title}</h1> <p> ${blok.publish_date ? renderTemplate`<time class="article-date">${blok.publish_date}</time>` : null} ${blok.subtitle ? renderTemplate`<div>${blok.subtitle}</div>` : null} </p> </div> ${body.map((b) => renderTemplate`${renderComponent($$result, "StoryblokComponent", $$StoryblokComponent, { "blok": b })}`)} ${renderComponent($$result, "mdc-buttonlink", "mdc-buttonlink", { "size": "40", "href": latestUpdatesUrl, "rel": "noopener noreferrer" }, { "default": () => renderTemplate` ${t(lang, "latestUpdates.article.backButton")} ` })} </div> </article> ${renderScript($$result, "/Users/supriyam/Documents/Github/asjr-web/src/storyblok/UpdateArticle.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/supriyam/Documents/Github/asjr-web/src/storyblok/UpdateArticle.astro", void 0);

const $$file$b = "/Users/supriyam/Documents/Github/asjr-web/src/storyblok/UpdateArticle.astro";
const $$url$b = undefined;

const __vite_glob_0_0 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$UpdateArticle,
  file: $$file$b,
  url: $$url$b
}, Symbol.toStringTag, { value: 'Module' }));

function oneBlok(val) {
  if (val == null) return null;
  if (Array.isArray(val)) return val[0] ?? null;
  return val;
}
function truthyAttr(v) {
  return v === true || v === 1 || v === "true";
}

const $$Astro$c = createAstro();
const $$UpdateButton = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$c, $$props, $$slots);
  Astro2.self = $$UpdateButton;
  const { blok } = Astro2.props;
  const variant = blok.variant ?? "primary";
  const buttonType = blok.button_type ?? blok.type ?? "button";
  const size = blok.size;
  const className = blok.class_name ?? void 0;
  const disabled = truthyAttr(blok.disabled);
  return renderTemplate`${renderComponent($$result, "mdc-button", "mdc-button", { "variant": variant, "type": buttonType, "size": size, "class": className, "disabled": disabled || void 0, ...gj(blok) }, { "default": () => renderTemplate` ${blok.label} ` })} ${renderScript($$result, "/Users/supriyam/Documents/Github/asjr-web/src/storyblok/UpdateButton.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/supriyam/Documents/Github/asjr-web/src/storyblok/UpdateButton.astro", void 0);

const $$file$a = "/Users/supriyam/Documents/Github/asjr-web/src/storyblok/UpdateButton.astro";
const $$url$a = undefined;

const __vite_glob_0_1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$UpdateButton,
  file: $$file$a,
  url: $$url$a
}, Symbol.toStringTag, { value: 'Module' }));

const $$Astro$b = createAstro();
const $$UpdateButtonLink = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$b, $$props, $$slots);
  Astro2.self = $$UpdateButtonLink;
  const { blok } = Astro2.props;
  const href = blok.href ?? "#";
  const label = blok.label ?? "";
  const size = blok.size ?? 40;
  const variant = blok.variant ?? void 0;
  const className = blok.class_name ?? void 0;
  const softDisabled = truthyAttr(blok.soft_disabled);
  return renderTemplate`${maybeRenderHead()}<p class="storyblok-button-row"${spreadAttributes(gj(blok))} data-astro-cid-6wcdivgp> ${renderComponent($$result, "mdc-buttonlink", "mdc-buttonlink", { "size": size, "variant": variant, "class": className, "href": href, "rel": blok.rel ?? "noopener noreferrer", "soft-disabled": softDisabled || void 0, "data-astro-cid-6wcdivgp": true }, { "default": () => renderTemplate` ${label} ` })} </p> ${renderScript($$result, "/Users/supriyam/Documents/Github/asjr-web/src/storyblok/UpdateButtonLink.astro?astro&type=script&index=0&lang.ts")} `;
}, "/Users/supriyam/Documents/Github/asjr-web/src/storyblok/UpdateButtonLink.astro", void 0);

const $$file$9 = "/Users/supriyam/Documents/Github/asjr-web/src/storyblok/UpdateButtonLink.astro";
const $$url$9 = undefined;

const __vite_glob_0_2 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$UpdateButtonLink,
  file: $$file$9,
  url: $$url$9
}, Symbol.toStringTag, { value: 'Module' }));

const $$Astro$a = createAstro();
const $$UpdateCard = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$a, $$props, $$slots);
  Astro2.self = $$UpdateCard;
  const { blok } = Astro2.props;
  const variant = blok.variant || void 0;
  const beforeBody = blok.before_body ?? [];
  const cardBody = blok.body ?? [];
  const afterBody = blok.after_body ?? [];
  const fp = oneBlok(blok.footer_button_primary);
  const fs = oneBlok(blok.footer_button_secondary);
  const fl = oneBlok(blok.footer_link);
  function footerButtonProps(b) {
    if (!b || b.component !== "update_button") return null;
    return {
      variant: b.variant ?? "primary",
      type: b.button_type ?? b.type ?? "button",
      size: b.size,
      disabled: truthyAttr(b.disabled),
      label: b.label ?? ""
    };
  }
  const fpBtn = footerButtonProps(fp);
  const fsBtn = footerButtonProps(fs);
  const flOk = fl && fl.component === "update_link" ? fl : null;
  return renderTemplate`${renderComponent($$result, "mdc-card", "mdc-card", { "variant": variant, ...gj(blok), "data-astro-cid-qns4mnkk": true }, { "default": () => renderTemplate` ${beforeBody.length > 0 ? renderTemplate`${maybeRenderHead()}<div class="storyblok-card-slot" data-astro-cid-qns4mnkk> ${beforeBody.map((b) => renderTemplate`${renderComponent($$result, "StoryblokComponent", $$StoryblokComponent, { "blok": b, "data-astro-cid-qns4mnkk": true })}`)} </div>` : null} ${cardBody.length > 0 ? renderTemplate`<div class="storyblok-card-slot" data-astro-cid-qns4mnkk> ${cardBody.map((b) => renderTemplate`${renderComponent($$result, "StoryblokComponent", $$StoryblokComponent, { "blok": b, "data-astro-cid-qns4mnkk": true })}`)} </div>` : null} ${afterBody.length > 0 ? renderTemplate`<div class="storyblok-card-slot" data-astro-cid-qns4mnkk> ${afterBody.map((b) => renderTemplate`${renderComponent($$result, "StoryblokComponent", $$StoryblokComponent, { "blok": b, "data-astro-cid-qns4mnkk": true })}`)} </div>` : null} ${fpBtn ? renderTemplate`${renderComponent($$result, "mdc-button", "mdc-button", { "slot": "footer-button-primary", "variant": fpBtn.variant, "type": fpBtn.type, "size": fpBtn.size, "disabled": fpBtn.disabled || void 0, "data-astro-cid-qns4mnkk": true }, { "default": () => renderTemplate` ${fpBtn.label} ` })}` : null} ${fsBtn ? renderTemplate`${renderComponent($$result, "mdc-button", "mdc-button", { "slot": "footer-button-secondary", "variant": fsBtn.variant, "type": fsBtn.type, "size": fsBtn.size, "disabled": fsBtn.disabled || void 0, "data-astro-cid-qns4mnkk": true }, { "default": () => renderTemplate` ${fsBtn.label} ` })}` : null} ${flOk ? renderTemplate`${renderComponent($$result, "mdc-link", "mdc-link", { "slot": "footer-link", "href": flOk.href ?? "#", "class": flOk.class_name ?? void 0, "inline": truthyAttr(flOk.inline) || void 0, "size": flOk.size ?? "large", "rel": flOk.rel ?? "noopener noreferrer", "data-astro-cid-qns4mnkk": true }, { "default": () => renderTemplate` ${renderComponent($$result, "mdc-text", "mdc-text", { "type": flOk.text_type ?? "body-large-medium", "tagname": "span", "data-astro-cid-qns4mnkk": true }, { "default": () => renderTemplate` ${flOk.label} ` })} ` })}` : null} ` })} ${renderScript($$result, "/Users/supriyam/Documents/Github/asjr-web/src/storyblok/UpdateCard.astro?astro&type=script&index=0&lang.ts")} `;
}, "/Users/supriyam/Documents/Github/asjr-web/src/storyblok/UpdateCard.astro", void 0);

const $$file$8 = "/Users/supriyam/Documents/Github/asjr-web/src/storyblok/UpdateCard.astro";
const $$url$8 = undefined;

const __vite_glob_0_3 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$UpdateCard,
  file: $$file$8,
  url: $$url$8
}, Symbol.toStringTag, { value: 'Module' }));

const $$Astro$9 = createAstro();
const $$UpdateIcon = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$9, $$props, $$slots);
  Astro2.self = $$UpdateIcon;
  const { blok } = Astro2.props;
  const name = blok.name ?? "";
  const size = blok.size ?? "48";
  const ariaLabel = blok.aria_label ?? void 0;
  return renderTemplate`${name ? renderTemplate`${renderComponent($$result, "mdc-icon", "mdc-icon", { "name": name, "size": size, "aria-label": ariaLabel, ...gj(blok) })}` : null}${renderScript($$result, "/Users/supriyam/Documents/Github/asjr-web/src/storyblok/UpdateIcon.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/supriyam/Documents/Github/asjr-web/src/storyblok/UpdateIcon.astro", void 0);

const $$file$7 = "/Users/supriyam/Documents/Github/asjr-web/src/storyblok/UpdateIcon.astro";
const $$url$7 = undefined;

const __vite_glob_0_4 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$UpdateIcon,
  file: $$file$7,
  url: $$url$7
}, Symbol.toStringTag, { value: 'Module' }));

const $$Astro$8 = createAstro();
const $$UpdateImage = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$8, $$props, $$slots);
  Astro2.self = $$UpdateImage;
  const { blok } = Astro2.props;
  const asset = blok.image;
  const src = asset?.filename ?? "";
  const alt = asset?.alt ?? "";
  return renderTemplate`${src ? renderTemplate`${maybeRenderHead()}<figure class="storyblok-image-block"${spreadAttributes(gj(blok))} data-astro-cid-hupmmqm4><img class="storyblok-image"${addAttribute(src, "src")}${addAttribute(alt, "alt")} loading="lazy" data-astro-cid-hupmmqm4>${blok.caption ? renderTemplate`<figcaption data-astro-cid-hupmmqm4>${blok.caption}</figcaption>` : null}</figure>` : null}`;
}, "/Users/supriyam/Documents/Github/asjr-web/src/storyblok/UpdateImage.astro", void 0);

const $$file$6 = "/Users/supriyam/Documents/Github/asjr-web/src/storyblok/UpdateImage.astro";
const $$url$6 = undefined;

const __vite_glob_0_5 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$UpdateImage,
  file: $$file$6,
  url: $$url$6
}, Symbol.toStringTag, { value: 'Module' }));

const $$Astro$7 = createAstro();
const $$UpdateInput = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$7, $$props, $$slots);
  Astro2.self = $$UpdateInput;
  const { blok } = Astro2.props;
  const label = blok.label ?? "";
  const inputType = blok.input_type ?? blok.field_type ?? "text";
  const required = truthyAttr(blok.required);
  const disabled = truthyAttr(blok.disabled);
  return renderTemplate`${maybeRenderHead()}<div class="storyblok-input-wrap"${spreadAttributes(gj(blok))} data-astro-cid-om4r2cw6> ${renderComponent($$result, "mdc-input", "mdc-input", { "id": blok.element_id ?? void 0, "name": blok.name ?? void 0, "type": inputType, "label": label, "placeholder": blok.placeholder ?? void 0, "autocomplete": blok.autocomplete ?? void 0, "required": required || void 0, "disabled": disabled || void 0, "data-astro-cid-om4r2cw6": true })} </div> ${renderScript($$result, "/Users/supriyam/Documents/Github/asjr-web/src/storyblok/UpdateInput.astro?astro&type=script&index=0&lang.ts")} `;
}, "/Users/supriyam/Documents/Github/asjr-web/src/storyblok/UpdateInput.astro", void 0);

const $$file$5 = "/Users/supriyam/Documents/Github/asjr-web/src/storyblok/UpdateInput.astro";
const $$url$5 = undefined;

const __vite_glob_0_6 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$UpdateInput,
  file: $$file$5,
  url: $$url$5
}, Symbol.toStringTag, { value: 'Module' }));

const $$Astro$6 = createAstro();
const $$UpdateLink = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$6, $$props, $$slots);
  Astro2.self = $$UpdateLink;
  const { blok } = Astro2.props;
  const href = blok.href ?? "#";
  const className = blok.class_name ?? void 0;
  const inline = truthyAttr(blok.inline);
  const size = blok.size ?? "large";
  const textType = blok.text_type ?? "body-large-medium";
  return renderTemplate`${renderComponent($$result, "mdc-link", "mdc-link", { "href": href, "class": className, "inline": inline || void 0, "size": size, "rel": blok.rel ?? "noopener noreferrer", ...gj(blok) }, { "default": () => renderTemplate` ${renderComponent($$result, "mdc-text", "mdc-text", { "type": textType, "tagname": "span" }, { "default": () => renderTemplate` ${blok.label} ` })} ` })} ${renderScript($$result, "/Users/supriyam/Documents/Github/asjr-web/src/storyblok/UpdateLink.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/supriyam/Documents/Github/asjr-web/src/storyblok/UpdateLink.astro", void 0);

const $$file$4 = "/Users/supriyam/Documents/Github/asjr-web/src/storyblok/UpdateLink.astro";
const $$url$4 = undefined;

const __vite_glob_0_7 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$UpdateLink,
  file: $$file$4,
  url: $$url$4
}, Symbol.toStringTag, { value: 'Module' }));

const $$Astro$5 = createAstro();
const $$UpdateRichtext = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$5, $$props, $$slots);
  Astro2.self = $$UpdateRichtext;
  const { blok } = Astro2.props;
  const html = blok.body ? fj(blok.body) : "";
  return renderTemplate`${maybeRenderHead()}<div class="storyblok-rich-text"${spreadAttributes(gj(blok))} data-astro-cid-wtscifk5>${unescapeHTML(html)}</div> `;
}, "/Users/supriyam/Documents/Github/asjr-web/src/storyblok/UpdateRichtext.astro", void 0);

const $$file$3 = "/Users/supriyam/Documents/Github/asjr-web/src/storyblok/UpdateRichtext.astro";
const $$url$3 = undefined;

const __vite_glob_0_8 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$UpdateRichtext,
  file: $$file$3,
  url: $$url$3
}, Symbol.toStringTag, { value: 'Module' }));

const $$Astro$4 = createAstro();
const $$UpdateText = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$4, $$props, $$slots);
  Astro2.self = $$UpdateText;
  const { blok } = Astro2.props;
  const type = blok.type ?? "body-midsize-medium";
  const tagname = blok.tagname ?? "p";
  const className = blok.class_name ?? void 0;
  return renderTemplate`${renderComponent($$result, "mdc-text", "mdc-text", { "type": type, "tagname": tagname, "class": className, ...gj(blok) }, { "default": () => renderTemplate` ${blok.text} ` })} ${renderScript($$result, "/Users/supriyam/Documents/Github/asjr-web/src/storyblok/UpdateText.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/supriyam/Documents/Github/asjr-web/src/storyblok/UpdateText.astro", void 0);

const $$file$2 = "/Users/supriyam/Documents/Github/asjr-web/src/storyblok/UpdateText.astro";
const $$url$2 = undefined;

const __vite_glob_0_9 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$UpdateText,
  file: $$file$2,
  url: $$url$2
}, Symbol.toStringTag, { value: 'Module' }));

const $$Astro$3 = createAstro();
const $$UpdateTextarea = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$3, $$props, $$slots);
  Astro2.self = $$UpdateTextarea;
  const { blok } = Astro2.props;
  const label = blok.label ?? "";
  const required = truthyAttr(blok.required);
  const disabled = truthyAttr(blok.disabled);
  const wrap = blok.wrap ?? "soft";
  return renderTemplate`${maybeRenderHead()}<div class="storyblok-textarea-wrap"${spreadAttributes(gj(blok))} data-astro-cid-yx7ic7tx> ${renderComponent($$result, "mdc-textarea", "mdc-textarea", { "id": blok.element_id ?? void 0, "name": blok.name ?? void 0, "label": label, "placeholder": blok.placeholder ?? void 0, "wrap": wrap, "cols": blok.cols != null ? Number(blok.cols) : void 0, "rows": blok.rows != null ? Number(blok.rows) : void 0, "required": required || void 0, "disabled": disabled || void 0, "autocomplete": blok.autocomplete ?? void 0, "autocapitalize": blok.autocapitalize ?? void 0, "data-astro-cid-yx7ic7tx": true })} </div> ${renderScript($$result, "/Users/supriyam/Documents/Github/asjr-web/src/storyblok/UpdateTextarea.astro?astro&type=script&index=0&lang.ts")} `;
}, "/Users/supriyam/Documents/Github/asjr-web/src/storyblok/UpdateTextarea.astro", void 0);

const $$file$1 = "/Users/supriyam/Documents/Github/asjr-web/src/storyblok/UpdateTextarea.astro";
const $$url$1 = undefined;

const __vite_glob_0_10 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$UpdateTextarea,
  file: $$file$1,
  url: $$url$1
}, Symbol.toStringTag, { value: 'Module' }));

const $$Astro$2 = createAstro();
const $$UpdateToggle = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$2, $$props, $$slots);
  Astro2.self = $$UpdateToggle;
  const { blok } = Astro2.props;
  const name = blok.name ?? "toggle";
  const label = blok.label ?? "";
  const checked = truthyAttr(blok.checked);
  const size = blok.size ?? "compact";
  const disabled = truthyAttr(blok.disabled);
  const value = blok.value ?? void 0;
  const ariaLabel = blok.aria_label ?? void 0;
  return renderTemplate`${maybeRenderHead()}<p class="storyblok-toggle-wrap"${spreadAttributes(gj(blok))} data-astro-cid-jffkzfm2> ${renderComponent($$result, "mdc-toggle", "mdc-toggle", { "name": name, "label": label, "value": value, "checked": checked || void 0, "size": size, "disabled": disabled || void 0, "aria-label": ariaLabel, "data-astro-cid-jffkzfm2": true })} </p> ${renderScript($$result, "/Users/supriyam/Documents/Github/asjr-web/src/storyblok/UpdateToggle.astro?astro&type=script&index=0&lang.ts")} `;
}, "/Users/supriyam/Documents/Github/asjr-web/src/storyblok/UpdateToggle.astro", void 0);

const $$file = "/Users/supriyam/Documents/Github/asjr-web/src/storyblok/UpdateToggle.astro";
const $$url = undefined;

const __vite_glob_0_11 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$UpdateToggle,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const $$Astro$1 = createAstro();
const $$FallbackComponent = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$FallbackComponent;
  const { blok } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<section data-astro-cid-ceiixr7p> <div data-astro-cid-ceiixr7p> <p data-astro-cid-ceiixr7p>
Component could not be found for blok <span class="component" data-astro-cid-ceiixr7p>${blok.component}</span>! Is it configured correctly?
</p> </div> </section> `;
}, "/Users/supriyam/Documents/Github/asjr-web/node_modules/@storyblok/astro/dist/components/FallbackComponent.astro", void 0);

// Dynamically import all Storyblok components using Vite's glob import
    const modules = /* #__PURE__ */ Object.assign({"/src/storyblok/UpdateArticle.astro": __vite_glob_0_0,"/src/storyblok/UpdateButton.astro": __vite_glob_0_1,"/src/storyblok/UpdateButtonLink.astro": __vite_glob_0_2,"/src/storyblok/UpdateCard.astro": __vite_glob_0_3,"/src/storyblok/UpdateIcon.astro": __vite_glob_0_4,"/src/storyblok/UpdateImage.astro": __vite_glob_0_5,"/src/storyblok/UpdateInput.astro": __vite_glob_0_6,"/src/storyblok/UpdateLink.astro": __vite_glob_0_7,"/src/storyblok/UpdateRichtext.astro": __vite_glob_0_8,"/src/storyblok/UpdateText.astro": __vite_glob_0_9,"/src/storyblok/UpdateTextarea.astro": __vite_glob_0_10,"/src/storyblok/UpdateToggle.astro": __vite_glob_0_11});
    // Process imported modules into a components object
    const storyblokComponents = {};
    
    for (const filePath in modules) {
      // Extract component name from file path (remove extension)
      const fileName = filePath.split('/').pop();
      const componentName = fileName?.replace(/\.[^/.]+$/, '');
      
      if (componentName) {
        // Get the component (handle both default and named exports)
        const component = modules[filePath].default || modules[filePath];
        
        // Convert filename to camelCase for Storyblok component naming
        const camelCaseName = Bp(componentName);
        storyblokComponents[camelCaseName] = component;
      }
    }
    
    // Manual imports (overwrite auto if same key exists)
    

    // Add fallback component if enabled
    storyblokComponents['FallbackComponent'] = $$FallbackComponent;

const $$Astro = createAstro();
const $$StoryblokComponent = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$StoryblokComponent;
  const { blok, ...props } = Astro2.props;
  if (!blok) {
    throw new Error(
      "Cannot render StoryblokComponent. 'blok' prop is undefined."
    );
  }
  let key = Bp(blok.component);
  const componentFound = key in storyblokComponents;
  let Component;
  if (!componentFound) {
    {
      Component = storyblokComponents["FallbackComponent"];
    }
  } else {
    Component = storyblokComponents[key];
  }
  return renderTemplate`${renderComponent($$result, "Component", Component, { "blok": blok, ...props })}`;
}, "/Users/supriyam/Documents/Github/asjr-web/node_modules/@storyblok/astro/dist/components/StoryblokComponent.astro", void 0);

export { $$StoryblokComponent as $ };
