import { c as createComponent, d as createAstro, a as renderScript, r as renderComponent, b as renderTemplate, f as renderSlot, s as spreadAttributes, u as unescapeHTML, m as maybeRenderHead, e as addAttribute, g as renderHead } from './astro/server_5qf57gCJ.mjs';
/* empty css                         */
import { $ as $$Image } from './_astro_assets_CVKxu2SE.mjs';
import 'clsx';

const $$Astro$3 = createAstro();
const $$MomentumProviders = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$3, $$props, $$slots);
  Astro2.self = $$MomentumProviders;
  const { iconSet = "custom-icons", iconUrl = "/icons" } = Astro2.props;
  return renderTemplate`${renderScript($$result, "/Users/supriyam/Documents/Github/asjr-web/src/components/MomentumProviders.astro?astro&type=script&index=0&lang.ts")} <!-- Icon Provider for icon support -->${renderComponent($$result, "mdc-iconprovider", "mdc-iconprovider", { "icon-set": iconSet, "url": iconUrl, "file-extension": "svg", "cache-strategy": "in-memory-cache", "cache-name": "momentum-icons", "length-unit": "rem", "style": "display: contents;", "data-astro-cid-uh43mfkp": true }, { "default": () => renderTemplate` ${renderSlot($$result, $$slots["default"])} ` })} `;
}, "/Users/supriyam/Documents/Github/asjr-web/src/components/MomentumProviders.astro", void 0);

function createSvgComponent({ meta, attributes, children }) {
  const Component = createComponent((_, props) => {
    const normalizedProps = normalizeProps(attributes, props);
    return renderTemplate`<svg${spreadAttributes(normalizedProps)}>${unescapeHTML(children)}</svg>`;
  });
  Object.defineProperty(Component, "toJSON", {
    value: () => meta,
    enumerable: false
  });
  return Object.assign(Component, meta);
}
const ATTRS_TO_DROP = ["xmlns", "xmlns:xlink", "version"];
const DEFAULT_ATTRS = {};
function dropAttributes(attributes) {
  for (const attr of ATTRS_TO_DROP) {
    delete attributes[attr];
  }
  return attributes;
}
function normalizeProps(attributes, props) {
  return dropAttributes({ ...DEFAULT_ATTRS, ...attributes, ...props });
}

const LogoASJR = createSvgComponent({"meta":{"src":"/_astro/logo-desktop.BW557Ckz.svg","width":90,"height":40,"format":"svg"},"attributes":{"width":"90","height":"40","viewBox":"0 0 90 40","fill":"none"},"children":"\n<path d=\"M38.6445 7H34.4844C34.6057 7.14469 34.7105 7.31149 34.793 7.50098L39.3057 17.876C39.4437 18.1935 39.4902 18.5222 39.4639 18.8369C39.5538 18.9901 39.6025 19.1648 39.6025 19.3438L39.5947 19.6689C39.5573 20.4275 39.3892 21.1758 39.0967 21.8789C38.7625 22.6816 38.2724 23.412 37.6553 24.0264C37.0379 24.6407 36.3041 25.127 35.499 25.459C34.7942 25.7495 34.0446 25.9177 33.2842 25.9551L32.958 25.9629C32.0863 25.9628 31.2224 25.7911 30.417 25.459C29.6118 25.1269 28.8788 24.6406 28.2617 24.0264C27.6448 23.4122 27.1537 22.6822 26.8193 21.8789C26.485 21.0755 26.3135 20.2133 26.3135 19.3438V18.3438H26.4727C26.4987 18.1874 26.5442 18.0303 26.6113 17.876L31.124 7.50098L31.1943 7.35547C31.2632 7.22482 31.3435 7.10642 31.4326 7H24.2324V31.9639C28.8921 31.6775 31.7158 29.7089 32.499 28.8428C32.8687 28.4348 33.501 28.4013 33.9111 28.7715L33.9834 28.8438C34.3005 29.1945 34.3275 29.7231 34.0479 30.1045L33.9834 30.1836C32.7672 31.5288 29.1807 33.8502 23.627 33.9941L23.083 34.001C17.5854 34.001 13.9185 31.8671 12.4473 30.4561L12.1826 30.1836C11.8125 29.7735 11.8458 29.1413 12.2549 28.7715L12.334 28.707C12.7424 28.4076 13.32 28.46 13.667 28.8438C14.4677 29.7288 17.3954 31.7615 22.2324 31.9795V7H14.168C14.2895 7.14478 14.395 7.3113 14.4775 7.50098L18.9902 17.876C19.1283 18.1935 19.1748 18.5222 19.1484 18.8369C19.2384 18.9902 19.2871 19.1648 19.2871 19.3438L19.2793 19.6689C19.2419 20.4277 19.0739 21.1757 18.7812 21.8789C18.447 22.6818 17.9571 23.4119 17.3398 24.0264C16.7224 24.6409 15.9888 25.127 15.1836 25.459C14.4787 25.7495 13.7292 25.9178 12.9688 25.9551L12.6426 25.9629C11.7708 25.9628 10.907 25.7911 10.1016 25.459C9.29643 25.1269 8.56337 24.6405 7.94629 24.0264C7.3294 23.4122 6.8382 22.6822 6.50391 21.8789C6.16963 21.0754 5.99805 20.2134 5.99805 19.3438V18.3438H6.15723C6.18332 18.1873 6.22876 18.0304 6.2959 17.876L10.8096 7.50098C10.892 7.31147 10.9969 7.14468 11.1182 7H7.52051V5H38.6445V7ZM8.19824 20.6738C8.24246 20.8213 8.29237 20.9671 8.35156 21.1094C8.58463 21.6695 8.92582 22.1796 9.35645 22.6084C9.78738 23.0374 10.2998 23.3789 10.8633 23.6113C11.4267 23.8436 12.0321 23.9628 12.6426 23.9629C13.2531 23.9629 13.8583 23.8436 14.4219 23.6113C14.9854 23.379 15.4976 23.0374 15.9287 22.6084C16.3597 22.1793 16.7016 21.6692 16.9346 21.1094C16.9936 20.9674 17.0431 20.8216 17.0869 20.6738H8.19824ZM28.5146 20.6738C28.5587 20.8213 28.6079 20.9673 28.667 21.1094C28.9001 21.6695 29.2412 22.1796 29.6719 22.6084C30.1028 23.0374 30.6152 23.3789 31.1787 23.6113C31.7421 23.8436 32.3475 23.9628 32.958 23.9629C33.5684 23.9629 34.1738 23.8435 34.7373 23.6113C35.3007 23.379 35.8131 23.0373 36.2441 22.6084C36.675 22.1794 37.017 21.6691 37.25 21.1094C37.309 20.9675 37.3586 20.8215 37.4023 20.6738H28.5146ZM18.9365 18.5859C18.9383 18.5873 18.9441 18.5919 18.9512 18.5977C18.9461 18.5933 18.9419 18.5899 18.9395 18.5879C18.9379 18.5867 18.9362 18.5854 18.9355 18.585L18.9365 18.5859ZM39.252 18.5859C39.2538 18.5873 39.2594 18.5919 39.2666 18.5977C39.2615 18.5933 39.2574 18.5899 39.2549 18.5879C39.2533 18.5866 39.2516 18.5855 39.251 18.585L39.252 18.5859ZM8.27344 18.3438H17.0117L12.6426 8.29883L8.27344 18.3438ZM28.5889 18.3438H37.3271L32.958 8.29883L28.5889 18.3438Z\" fill=\"black\" />\n<path d=\"M49.4905 11.7202L53.4443 20.0161C53.686 20.4886 53.8759 20.8483 54.014 21.0953C54.1636 21.3423 54.3018 21.5088 54.4284 21.5947C54.5665 21.6806 54.7219 21.7397 54.8945 21.7719C54.9406 21.9115 54.9694 22.0618 54.9809 22.2229C55.0039 22.384 55.0154 22.5612 55.0154 22.7545C54.8312 22.733 54.5895 22.7169 54.2903 22.7062C53.991 22.7062 53.686 22.7062 53.3752 22.7062C53.0759 22.7062 52.8342 22.7062 52.65 22.7062C52.5119 22.7062 52.3278 22.7062 52.0976 22.7062C51.8674 22.7062 51.6256 22.7062 51.3724 22.7062C51.1192 22.7169 50.8775 22.7223 50.6473 22.7223C50.4286 22.733 50.2559 22.7437 50.1293 22.7545C50.1293 22.5397 50.1408 22.3571 50.1638 22.2068C50.1869 22.0457 50.2214 21.9007 50.2674 21.7719C50.6933 21.6967 50.9465 21.5786 51.0271 21.4175C51.1077 21.2457 51.0444 20.9503 50.8372 20.5315L49.0416 16.6333C48.7999 16.1393 48.6042 15.6829 48.4546 15.2641C48.3049 14.8452 48.1668 14.4103 48.0402 13.9593H48.42C48.2819 14.4211 48.138 14.8721 47.9884 15.3124C47.8388 15.7419 47.6661 16.1822 47.4705 16.6333L45.9511 20.2899C45.7785 20.7195 45.7382 21.0631 45.8303 21.3208C45.9223 21.5786 46.1756 21.7289 46.5899 21.7719C46.636 21.9007 46.6647 22.0511 46.6763 22.2229C46.6993 22.384 46.7108 22.5612 46.7108 22.7545C46.5842 22.7437 46.4115 22.733 46.1928 22.7223C45.9856 22.7223 45.7612 22.7169 45.5195 22.7062C45.2893 22.7062 45.0763 22.7062 44.8807 22.7062C44.5929 22.7062 44.3051 22.7062 44.0174 22.7062C43.7296 22.7169 43.4994 22.733 43.3268 22.7545C43.3268 22.5719 43.3383 22.4001 43.3613 22.239C43.3843 22.0779 43.4246 21.9222 43.4822 21.7719C43.6778 21.7397 43.8447 21.6752 43.9829 21.5786C44.121 21.4712 44.2534 21.2994 44.38 21.0631C44.5181 20.8268 44.6792 20.5047 44.8634 20.0966L48.4718 11.8007C48.656 11.7578 48.8172 11.7363 48.9553 11.7363C49.1049 11.7256 49.2833 11.7202 49.4905 11.7202ZM50.4056 18.7274L50.6645 19.6133C49.8934 19.6133 49.0819 19.6241 48.2301 19.6456C47.3899 19.667 46.5784 19.7046 45.7957 19.7583L46.072 18.7274H50.4056Z\" fill=\"black\" />\n<path d=\"M60.0213 22.8511C59.2731 22.8511 58.5825 22.7652 57.9494 22.5934C57.3279 22.4216 56.7178 22.1853 56.1193 21.8846C56.2114 21.4551 56.2689 21.0201 56.292 20.5798C56.315 20.1395 56.3265 19.7368 56.3265 19.3717C56.5567 19.3073 56.8099 19.2643 57.0862 19.2428C57.3624 19.2214 57.6271 19.2106 57.8804 19.2106C57.9264 19.8228 58.0185 20.3221 58.1566 20.7087C58.3062 21.0846 58.5364 21.3584 58.8472 21.5302C59.158 21.7021 59.5724 21.788 60.0903 21.788C60.7694 21.788 61.2586 21.6537 61.5579 21.3853C61.8571 21.1061 62.0068 20.7893 62.0068 20.4349C62.0068 20.059 61.8686 19.7476 61.5924 19.5006C61.3162 19.2428 60.9651 19.0173 60.5392 18.824C60.1133 18.6307 59.6587 18.4321 59.1753 18.228C58.7033 18.024 58.2487 17.777 57.8113 17.487C57.3854 17.1971 57.0344 16.8373 56.7581 16.4078C56.4934 15.9782 56.361 15.4413 56.361 14.7969C56.361 14.0881 56.5279 13.5029 56.8617 13.0411C57.207 12.5793 57.6674 12.2357 58.2429 12.0102C58.83 11.7846 59.486 11.6719 60.2112 11.6719C60.6371 11.6719 61.0572 11.7041 61.4715 11.7685C61.8859 11.833 62.2657 11.9189 62.6111 12.0263C62.9564 12.1229 63.2384 12.241 63.4571 12.3806C63.4571 12.7673 63.4628 13.1807 63.4743 13.621C63.4858 14.0506 63.5146 14.3996 63.5606 14.668C63.3765 14.7647 63.1348 14.8345 62.8355 14.8775C62.5477 14.9097 62.2888 14.9258 62.0586 14.9258C61.955 14.3244 61.8111 13.8626 61.6269 13.5405C61.4543 13.2183 61.2356 12.9981 60.9708 12.88C60.7176 12.7511 60.4184 12.6867 60.0731 12.6867C59.6011 12.6867 59.2155 12.7941 58.9163 13.0089C58.617 13.2129 58.4674 13.519 58.4674 13.9271C58.4674 14.3244 58.6055 14.6573 58.8817 14.9258C59.1695 15.1943 59.5321 15.4305 59.9695 15.6346C60.4184 15.8386 60.8903 16.048 61.3852 16.2628C61.8917 16.4776 62.3636 16.7299 62.801 17.0199C63.2499 17.2991 63.6182 17.6481 63.906 18.0669C64.1937 18.4857 64.3376 19.0066 64.3376 19.6294C64.3376 20.2416 64.1764 20.7946 63.8542 21.2886C63.5319 21.7719 63.0542 22.1531 62.4211 22.4323C61.7881 22.7115 60.9881 22.8511 60.0213 22.8511Z\" fill=\"black\" />\n<path d=\"M69.3034 20.6121C69.3034 21.3531 69.2516 22.0242 69.148 22.6256C69.0559 23.227 68.8717 23.7693 68.5955 24.2526C68.3193 24.7358 67.9164 25.1761 67.3869 25.5735C66.8575 25.9815 66.1611 26.3628 65.2978 26.7172C65.1482 26.6205 65.0389 26.497 64.9698 26.3467C64.9007 26.2071 64.8547 26.0567 64.8317 25.8956C65.2575 25.5949 65.6086 25.2728 65.8849 24.9291C66.1611 24.5962 66.3683 24.1881 66.5064 23.7049C66.656 23.2324 66.7309 22.6364 66.7309 21.9168V14.3781C66.7309 13.9378 66.6963 13.6103 66.6273 13.3955C66.5697 13.17 66.4546 13.0142 66.282 12.9283C66.1208 12.8317 65.8849 12.7726 65.5741 12.7511C65.528 12.633 65.4935 12.4827 65.4705 12.3001C65.459 12.1175 65.4532 11.9403 65.4532 11.7685C65.6604 11.7793 65.9079 11.79 66.1956 11.8007C66.4834 11.8115 66.7884 11.8169 67.1107 11.8169C67.433 11.8169 67.7322 11.8169 68.0085 11.8169C68.4459 11.8169 68.9063 11.8169 69.3897 11.8169C69.8846 11.8061 70.2817 11.79 70.581 11.7685C70.581 11.9618 70.5695 12.1444 70.5465 12.3162C70.535 12.4773 70.5062 12.6223 70.4602 12.7511C70.1379 12.7726 69.8904 12.8371 69.7178 12.9444C69.5566 13.0411 69.4473 13.2022 69.3897 13.4277C69.3322 13.6532 69.3034 13.97 69.3034 14.3781V20.6121Z\" fill=\"black\" />\n<path d=\"M79.547 22.8511C79.3858 22.5504 79.2362 22.2712 79.0981 22.0135C78.9715 21.7558 78.8506 21.5034 78.7355 21.2564C78.6204 21.0094 78.4938 20.7517 78.3557 20.4832C78.1715 20.0966 77.9931 19.7637 77.8204 19.4845C77.6593 19.2053 77.4694 18.9475 77.2507 18.7113C77.0435 18.475 76.7845 18.2334 76.4737 17.9864L77.1644 18.1475C76.8536 18.1582 76.5773 18.1636 76.3356 18.1636C76.0939 18.1636 75.8349 18.1582 75.5587 18.1475L75.645 17.1004C75.8177 17.1219 75.9615 17.138 76.0766 17.1487C76.1917 17.1595 76.3011 17.1649 76.4047 17.1649C76.8881 17.1649 77.3255 17.0843 77.7168 16.9232C78.1197 16.7621 78.442 16.5151 78.6837 16.1822C78.9369 15.8493 79.0635 15.4251 79.0635 14.9097C79.0635 14.2439 78.8736 13.7176 78.4938 13.331C78.1255 12.9337 77.55 12.735 76.7673 12.735C76.5601 12.735 76.3702 12.7511 76.1975 12.7834C76.0364 12.8048 75.8579 12.8424 75.6623 12.8961L75.7831 12.4612V20.0644C75.7831 20.5369 75.8119 20.8966 75.8695 21.1436C75.9385 21.3799 76.0421 21.541 76.1802 21.6269C76.3299 21.7021 76.5255 21.7504 76.7673 21.7719C76.8018 21.8685 76.8248 22.0135 76.8363 22.2068C76.8593 22.3894 76.8708 22.5719 76.8708 22.7545C76.6406 22.7437 76.3644 22.733 76.0421 22.7223C75.7313 22.7223 75.4148 22.7169 75.0925 22.7062C74.7817 22.7062 74.5228 22.7062 74.3156 22.7062C73.9242 22.7062 73.5099 22.7062 73.0725 22.7062C72.6466 22.7169 72.261 22.733 71.9157 22.7545C71.9157 22.5504 71.9215 22.3679 71.933 22.2068C71.956 22.0457 71.9905 21.9007 72.0366 21.7719C72.3473 21.7504 72.5833 21.6967 72.7444 21.6108C72.9171 21.5249 73.0322 21.3692 73.0897 21.1436C73.1588 20.9074 73.1933 20.5798 73.1933 20.161V14.3298C73.1933 13.9109 73.1588 13.5942 73.0897 13.3794C73.0322 13.1539 72.9171 12.9981 72.7444 12.9122C72.5833 12.8156 72.3416 12.7565 72.0193 12.735C71.9848 12.6062 71.956 12.4451 71.933 12.2518C71.9215 12.0477 71.9157 11.8867 71.9157 11.7685C72.1804 11.7793 72.543 11.79 73.0034 11.8007C73.4753 11.8115 73.9645 11.8169 74.471 11.8169C74.8623 11.8169 75.3457 11.8061 75.9213 11.7846C76.4968 11.7632 77.0895 11.7524 77.6996 11.7524C78.6434 11.7524 79.4146 11.8813 80.0131 12.139C80.6117 12.3968 81.0491 12.7458 81.3253 13.1861C81.6131 13.6156 81.7569 14.0989 81.7569 14.6358C81.7569 15.248 81.6246 15.7795 81.3598 16.2306C81.0951 16.6816 80.7268 17.0467 80.2548 17.3259C79.7829 17.5944 79.242 17.777 78.6319 17.8736L78.8909 17.6642C79.2247 17.8575 79.5009 18.0616 79.7196 18.2763C79.9383 18.4804 80.157 18.7489 80.3757 19.0818C80.5944 19.4039 80.8649 19.8496 81.1872 20.4188C81.3828 20.7409 81.5555 20.9933 81.7051 21.1759C81.8548 21.3584 82.0274 21.4927 82.2231 21.5786C82.4303 21.6537 82.6893 21.7021 83 21.7235C83 21.9061 82.9885 22.0779 82.9655 22.239C82.954 22.3894 82.9195 22.5451 82.8619 22.7062C82.1943 22.7062 81.5728 22.7169 80.9973 22.7384C80.4217 22.7599 79.9383 22.7974 79.547 22.8511Z\" fill=\"black\" />\n"});

const enHeader = {
  "logo.altText": "Advocates for Social Justice Reform logo",
  "nav.skipToMainContent": "Skip to main content",
  "nav.home": "Home",
  "nav.about": "About us",
  "nav.whatWeDo": "What we do",
  "nav.ourWork": "Our work",
  "nav.resources": "Resources",
  "nav.latestUpdates": "Latest updates",
  "nav.latestUpdates.articleName": "Article name",
  "nav.contact": "Contact",
  "nav.openMenu": "Open menu",
  "nav.closeMenu": "Close menu",
  "toggle.toSpanish": "Español",
  "toggle.toEnglish": "English",
  "toggle.on": "On",
  "toggle.off": "Off",
  "banner.question": "Are you arrested or detained?",
  "banner.cta": "Seek help →",
  "search.placeholder": "Search",
  "form.title": "Contact us",
  "form.subtitle": "Join us in working toward a more just and equitable criminal legal system.",
  "form.donate": "Donate",
  "form.advocate": "Be an advocate",
  "form.volunteer": "Sign up for volunteers",
  "form.stories": "Tell your stories",
  "form.firstName": "First name",
  "form.firstNamePlaceholder": "Your first name",
  "form.lastName": "Last name",
  "form.lastNamePlaceholder": "Your last name",
  "form.emailAddress": "Email address",
  "form.emailPlaceholder": "Your address@email.com",
  "form.message": "Message",
  "form.messagePlaceholder": "Enter your message",
  "form.submit": "Submit",
  "form.newsletterSignup": "Newsletter Signup",
  "form.successMessage": "Thank you! Your message has been sent successfully.",
  "form.errorMessage": "Oops! Something went wrong and the form could not be submitted. Please try again.",
  "footer.aboutUs": "About us",
  "footer.whoWeAre": "Who we are",
  "footer.missionGoal": "Our mission and goal",
  "footer.ourTeam": "Our team",
  "footer.whatWeDo": "Our Work",
  "footer.cafa": "CAFA",
  "footer.policeOversight": "Police oversight",
  "footer.participatoryDefense": "Participatory defense",
  "footer.pdo": "PDO",
  "footer.earlyCaseReview": "Early case review",
  "footer.diversion": "Diversion",
  "footer.resources": "Resources",
  "footer.ifArrested": "If you are arrested",
  "footer.blog": "Blog",
  "footer.getInvolved": "Get involved",
  "footer.contactUs": "Contact us",
  "footer.copyright": "Advocates for Social Justice Reform. All Rights Reserved.",
};

const esHeader = {
  "logo.altText": "Logotipo de Defensores de la Reforma de Justicia Social",
  "nav.skipToMainContent": "Saltar al contenido principal",
  "nav.home": "Inicio",
  "nav.about": "Sobre nosotros",
  "nav.whatWeDo": "Qué hacemos",
  "nav.ourWork": "Nuestro trabajo",
  "nav.resources": "Recursos",
  "nav.latestUpdates": "Últimas noticias",
  "nav.latestUpdates.articleName": "Nombre del artículo",
  "nav.getInvolved": "Involúcrate",
  "nav.contact": "Contacta",
  "nav.openMenu": "Abrir menú",
  "nav.closeMenu": "Cerrar menú",
  "toggle.toSpanish": "Español",
  "toggle.toEnglish": "English",
  "toggle.on": "Activado",
  "toggle.off": "Desactivado",
  "banner.question": "¿Estás arrestado o detenido?",
  "banner.cta": "Busca ayuda →",
  "search.placeholder": "Buscar",
  "form.title": "Contacta con nosotras",
  "form.subtitle": "Únete a nosotros para construir un sistema de justicia más compasivo.",
  "form.donate": "Donar",
  "form.advocate": "Sé un defensor",
  "form.volunteer": "Inscríbete como voluntario",
  "form.stories": "Cuéntanos tus historias",
  "form.firstName": "Nombre",
  "form.firstNamePlaceholder": "Tu nombre",
  "form.lastName": "Apellido",
  "form.lastNamePlaceholder": "Tu apellido",
  "form.emailAddress": "Correo electrónico",
  "form.emailPlaceholder": "tu-correo@ejemplo.com",
  "form.message": "Mensaje",
  "form.messagePlaceholder": "Introduce tu mensaje",
  "form.submit": "Enviar",
  "form.newsletterSignup": "Suscripción al boletín",
  "form.successMessage": "¡Gracias! Tu mensaje ha sido enviado exitosamente.",
  "form.errorMessage": "¡Ups! Algo salió mal y el formulario no pudo ser enviado. Por favor, inténtalo de nuevo.",
  "footer.aboutUs": "Sobre nosotros",
  "footer.whoWeAre": "Quiénes somos",
  "footer.missionGoal": "Nuestra misión y objetivo",
  "footer.ourTeam": "Nuestro equipo",
  "footer.whatWeDo": "Nuestro trabajo",
  "footer.cafa": "CAFA",
  "footer.policeOversight": "Supervisión policial",
  "footer.participatoryDefense": "Defensa participativa",
  "footer.pdo": "PDO",
  "footer.earlyCaseReview": "Revisión temprana de casos",
  "footer.diversion": "Desvío",
  "footer.resources": "Recursos",
  "footer.ifArrested": "Si estás arrestado",
  "footer.blog": "Blog",
  "footer.getInvolved": "Involúcrate",
  "footer.contactUs": "Contáctanos",
  "footer.copyright": "Defensores de la Reforma de Justicia Social. Todos los derechos reservados.",
};

const enIndex = {
  "hero.title": "Justice with Compassion.<br />Support at Every Step.",
  "hero.subtitle": "We advocate for a fairer legal system, ensuring that every individual receives compassionate and competent support throughout the criminal legal process.",
  "hero.cta": "Learn more →",
  "hero.imageAlt": "Advocates holding signs for social justice",
  "main.title": "Advocates for Social Justice Reform",
  "whoWeAre.tag": "Who we are",
  "whoWeAre.heading": "Together, we're building a fairer and more humane justice system.",
  "whoWeAre.description1": "Advocates for Social Justice Reform (ASJR) is a volunteer-run coalition dedicated to transforming the criminal legal system in Travis County.",
  "whoWeAre.description2": "We work to ensure that every person receives fair representation, compassionate support, and dignity at every step of the process.",
  "whoWeAre.cta": "Learn more →",
  "whoWeAre.imageAlt1": "Advocates for Social Justice Reform team members smiling",
  "whoWeAre.imageAlt2": "Advocates for Social Justice Reform team members at a protest",
  "values.education.title": "Education",
  "values.education.description": "To educate ourselves and our communities about social justice issues.",
  "values.communication.title": "Communication",
  "values.communication.description": "To educate ourselves and our communities about social justice issues.",
  "values.advocacy.title": "Advocacy",
  "values.advocacy.description": "To be a voice of change in community forums.",
  "values.collaboration.title": "Collaboration",
  "values.collaboration.description": "To listen to and collaborate with stakeholders representing diverse viewpoints.",
  "values.oversight.title": "Oversight & Evaluate",
  "values.oversight.description": "To educate ourselves and our communities about social justice issues.",
  "programs.heading": "From court to community, creating lasting change.",
  "programs.cafa.title": "CAFA (Counsel at First Appearance)",
  "programs.cafa.description": "Everyone deserves a lawyer from their very first court appearance.",
  "programs.cafa.imageAlt": "A lawyer meeting with a client at a desk, representing legal counsel at a first court appearance.",
  "programs.publicDefender.title": "Public Defender Office Support",
  "programs.publicDefender.description": "We collaborate with public defender offices to strengthen representation for indigent clients.",
  "programs.publicDefender.imageAlt": "Public defenders working in a busy law library, symbolizing support for indigent defense offices.",
  "programs.policeOversight.title": "Police Oversight & Accountability",
  "programs.policeOversight.description": "Promoting transparency and community oversight to ensure fair policing practices.",
  "programs.policeOversight.imageAlt": "Police officers standing during a community oversight activity, representing transparency and accountability in policing.",
  "programs.earlyCaseReview.title": "Early Case Review & Diversion",
  "programs.earlyCaseReview.description": "Identifying options before trial-dismissal, diversion, or reduced charges-to reduce unnecessary incarceration.",
  "programs.earlyCaseReview.imageAlt": "A courtroom scene with attorneys and a judge, illustrating early case review and diversion opportunities.",
  "programs.communityPower.title": "Community Power Support",
  "programs.communityPower.description": "We help families understand the legal process and actively support their loved ones as part of the defense team.",
  "programs.communityPower.imageAlt": "Advocates for Social Justice Reform team members smiling together with a police officer.",
  "programs.rightsEducation.title": "Rights Education & Advocacy",
  "programs.rightsEducation.description": "Educating our community about legal rights, system navigation, and advocacy strategies.",
  "programs.rightsEducation.imageAlt": "A classroom-style workshop with a presenter and attendees, representing legal rights education and advocacy training",
  "news.heading": "Latest updates",
  "news.description1": "Explore the latest updates from ASJR and see how we're working for change.",
  "news.description2": "Learn about our ongoing advocacy efforts, community partnerships, and the progress we're making together toward a more just and compassionate legal system.",
  "news.cta": "See the latest updates →",
  "news.imageAlt": "Advocates for Social Justice Reform team members smiling together with a police officer.",
  "getInvolved.pageTitle": "ASJR - Get Involved",
};

const esIndex = {
  "hero.title": "Justicia con Compasión.<br />Apoyo en Cada Paso.",
  "hero.subtitle": "Abogamos por un sistema legal más justo, asegurando que cada persona reciba apoyo compasivo y competente durante todo el proceso penal.",
  "hero.cta": "Saber más →",
  "hero.imageAlt": "Defensores sosteniendo carteles por la justicia social",
  "main.title": "Defensores de la Reforma de Justicia Social",
  "whoWeAre.tag": "Quiénes somos",
  "whoWeAre.heading": "Juntos construimos un sistema de justicia más humano y justo.",
  "whoWeAre.description1": "Defensores de la Reforma de Justicia Social (ASJR) es una coalición dirigida por voluntarios dedicada a transformar el sistema legal penal en el Condado de Travis.",
  "whoWeAre.description2": "Trabajamos para garantizar que cada persona reciba representación justa, apoyo compasivo y dignidad en cada etapa del proceso.",
  "whoWeAre.cta": "Saber más →",
  "whoWeAre.imageAlt1": "Miembros del equipo de Defensores de la Reforma de Justicia Social sonriendo",
  "whoWeAre.imageAlt2": "Miembros del equipo de Defensores de la Reforma de Justicia Social en una protesta",
  "values.education.title": "Educación",
  "values.education.description": "Educar a nuestras comunidades sobre temas de justicia social.",
  "values.communication.title": "Comunicación",
  "values.communication.description": "Fomentar el diálogo claro y abierto.",
  "values.advocacy.title": "Incidencia",
  "values.advocacy.description": "Ser una voz de cambio en foros comunitarios.",
  "values.collaboration.title": "Colaboración",
  "values.collaboration.description": "Escuchar y colaborar con actores de diversos puntos de vista.",
  "values.oversight.title": "Supervisión y Evaluación",
  "values.oversight.description": "Monitorear y evaluar para mejorar continuamente.",
  "programs.heading": "De la corte a la comunidad, creando cambio duradero.",
  "programs.cafa.title": "CAFA (Counsel at First Appearance)",
  "programs.cafa.description": "Todos merecen un abogado desde su primera comparecencia en la corte.",
  "programs.cafa.imageAlt": "Un abogado reunido con un cliente en un escritorio, representando al asesor legal en una primera comparecencia ante el tribunal.",
  "programs.publicDefender.title": "Apoyo a la Oficina del Defensor Público",
  "programs.publicDefender.description": "Colaboramos con las oficinas de defensores públicos para fortalecer la representación de clientes indigentes.",
  "programs.publicDefender.imageAlt": "Defensores públicos trabajando en una biblioteca de derecho ocupada, simbolizando el apoyo a las oficinas de defensa de clientes indígenas.",
  "programs.policeOversight.title": "Supervisión y Responsabilidad Policial",
  "programs.policeOversight.description": "Promoviendo la transparencia y supervisión comunitaria para garantizar prácticas policiales justas.",
  "programs.policeOversight.imageAlt": "Agentes de policía de pie durante una actividad de supervisión comunitaria, representando transparencia y responsabilidad en la policía.",
  "programs.earlyCaseReview.title": "Revisión Temprana de Casos y Desvío",
  "programs.earlyCaseReview.description": "Identificando opciones antes del juicio—desestimación, desvío o cargos reducidos—para reducir el encarcelamiento innecesario.",
  "programs.earlyCaseReview.imageAlt": "Una escena en una sala de tribunal con abogados y un juez, que ilustra la revisión temprana del caso y las oportunidades de desvío.",
  "programs.communityPower.title": "Apoyo de Poder Comunitario",
  "programs.communityPower.description": "Ayudamos a las familias a entender el proceso legal y apoyar activamente a sus seres queridos como parte del equipo de defensa.",
  "programs.communityPower.imageAlt": "Miembros del equipo de Defensores de la Reforma de la Justicia Social sonríen junto a un agente de policía.",
  "programs.rightsEducation.title": "Educación sobre Derechos y Defensa",
  "programs.rightsEducation.description": "Educando a nuestra comunidad sobre derechos legales, navegación del sistema y estrategias de defensa.",
  "programs.rightsEducation.imageAlt": "Un taller en estilo clase con un ponente y asistentes, representando la educación sobre derechos legales y capacitación en defensa.",
  "news.heading": "Últimas actualizaciones",
  "news.description1": "Descubre las últimas novedades de ASJR y comprueba cómo estamos trabajando para lograr el cambio.",
  "news.description2": "Conozca nuestros esfuerzos de defensa en curso, nuestras alianzas comunitarias y los avances que estamos logrando juntos hacia un sistema legal más justo y compasivo.",
  "news.cta": "Ver las últimas actualizaciones →",
  "news.imageAlt": "Miembros del equipo de Defensores de la Reforma de la Justicia Social sonríen junto a un agente de policía.",
  "getInvolved.pageTitle": "ASJR - Involúcrate",
};

const enAbout = {
  "about.hero.title": "About us",
  "about.hero.subtitle": "ASJR is a collective of advocates, community members, and volunteers working to make the justice system more compassionate, accountable, and human.",
  "about.hero.imageAlt1": "A group of protesters holding signs for social justice reform",
  "about.hero.imageAlt2": "A man is holding a mic talking to a crowd about social justice",
  "about.story.tag": "Our story",
  "about.story.heading": "Our story",
  "about.story.description": "See how ASJR began, and why our fight for fair justice continues.",
  "about.story.videoAlt": "Video about ASJR's story and mission",
  "about.story.videoFallback": "Your browser does not support the video element. Please use a modern browser to view this content.",
  "about.vision.heading": "Our vision",
  "about.vision.description": "We are a community where all persons are represented within a social justice system that is just, fair and inclusive.",
  "about.vision.imageAlt": "A group of people are outside a building, holding a sign protesting for social justice",
  "about.mission.heading": "Our mission",
  "about.mission.description": "Our mission is to challenge systemic inequities and create pathways for fair, compassionate support throughout the legal process.",
  "about.mission.imageAlt": "A group of people gathered outside a building to watch a speaker discuss social justice",
  "about.goals.heading": "Our goals",
  "about.goals.description": "These are the values that shape how we think, act, and serve our community.",
  "about.goals.education.title": "Education",
  "about.goals.education.description": "To educate ourselves and our communities about social justice issues.",
  "about.goals.communication.title": "Communication",
  "about.goals.communication.description": "To communicate our views and engage in community discussions.",
  "about.goals.advocacy.title": "Advocacy",
  "about.goals.advocacy.description": "To be a voice of change.",
  "about.goals.collaboration.title": "Collaboration",
  "about.goals.collaboration.description": "To listen to, and collaborate with, stakeholders representing diverse viewpoints.",
  "about.goals.accountability.title": "Accountability",
  "about.goals.accountability.description": "To ensure accountability.",
};

const esAbout = {
  "about.hero.title": "Sobre nosotros",
  "about.hero.subtitle": "ASJR es un colectivo de defensores, miembros de la comunidad y voluntarios que trabajan para hacer que el sistema de justicia sea más compasivo, responsable y humano.",
  "about.hero.imageAlt1": "Un grupo de manifestantes sosteniendo carteles por la reforma de justicia social",
  "about.hero.imageAlt2": "Un hombre sostiene un micrófono hablando a una multitud sobre justicia social",
  "about.story.tag": "Nuestra historia",
  "about.story.heading": "Nuestra historia",
  "about.story.description": "Vea cómo comenzó ASJR y por qué continúa nuestra lucha por una justicia justa.",
  "about.story.videoAlt": "Video sobre la historia y misión de ASJR",
  "about.story.videoFallback": "Su navegador no admite el elemento de video. Utilice un navegador moderno para ver este contenido.",
  "about.vision.heading": "Nuestra visión",
  "about.vision.description": "Somos una comunidad donde todas las personas están representadas dentro de un sistema de justicia social que es justo, equitativo e inclusivo.",
  "about.vision.imageAlt": "Un grupo de personas están afuera de un edificio, sosteniendo un cartel protestando por la justicia social",
  "about.mission.heading": "Nuestra misión",
  "about.mission.description": "Nuestra misión es desafiar las inequidades sistémicas y crear caminos para un apoyo justo y compasivo a lo largo del proceso legal.",
  "about.mission.imageAlt": "Un grupo de personas reunidas afuera de un edificio para ver a un orador discutir la justicia social",
  "about.goals.heading": "Nuestros objetivos",
  "about.goals.description": "Estos son los valores que dan forma a cómo pensamos, actuamos y servimos a nuestra comunidad.",
  "about.goals.education.title": "Educación",
  "about.goals.education.description": "Educar a nosotros mismos y a nuestras comunidades sobre temas de justicia social.",
  "about.goals.communication.title": "Comunicación",
  "about.goals.communication.description": "Comunicar nuestros puntos de vista y participar en discusiones comunitarias.",
  "about.goals.advocacy.title": "Defensa",
  "about.goals.advocacy.description": "Ser una voz de cambio.",
  "about.goals.collaboration.title": "Colaboración",
  "about.goals.collaboration.description": "Escuchar y colaborar con las partes interesadas que representan diversos puntos de vista.",
  "about.goals.accountability.title": "Responsabilidad",
  "about.goals.accountability.description": "Garantizar la responsabilidad.",
};

const enWhatWeDo = {
  "whatWeDo.pageTitle": "ASJR - Our work",
  "whatWeDo.title": "Our work",
  "whatWeDo.description": "We focus on practical, community-driven reforms that make the justice system more compassionate and accessible. Our programs connect individuals with support, advocacy, and fair representation—right when they need it most.",
  "whatWeDo.counsel.title": "Counsel at First Appearance",
  "whatWeDo.counsel.description": "Ensuring everyone has access to legal counsel from their very first court appearance.We believe early representation leads to fairer outcomes and fewer unnecessary detentions.",
  "whatWeDo.counsel.imageAlt": "Lady Justice statue representing early legal counsel.",
  "whatWeDo.office.title": "Office of Police Oversight",
  "whatWeDo.office.description": "We work with city offices and community leaders to monitor and improve policing practices and outcomes.",
  "whatWeDo.office.imageAlt": "Community leaders and police officials meeting to review policing practices.",
  "whatWeDo.dismissal.title": "Dismissal & Diversion Opportunities",
  "whatWeDo.dismissal.description": "We identify options for dismissal, diversion, or reduced charges before trial to prevent unnecessary incarceration.",
  "whatWeDo.dismissal.imageAlt": "Attorney reviewing dismissal documents with legal case files.",
  "whatWeDo.community.title": "Community-Powered Support",
  "whatWeDo.community.description": "We help families understand the legal process and actively support their loved ones as part of the defense team.",
  "whatWeDo.community.imageAlt": "Community members attending a legal education workshop.",
  "whatWeDo.publicDefenders.title": "Public Defenders' Office Support",
  "whatWeDo.publicDefenders.description": "We advocate for fair caseloads, better resources, and collaborative policy reforms to improve representation quality.",
  "whatWeDo.publicDefenders.imageAlt": "Public defenders standing outside a courthouse.",
  "whatWeDo.rightsEducation.title": "Rights Education & Advocacy",
  "whatWeDo.rightsEducation.description": "We support treatment, education, and community-based solutions as effective alternatives to punishment.",
  "whatWeDo.rightsEducation.imageAlt": "Classroom session teaching legal rights and justice reform topics.",
};

const esWhatWeDo = {
  "whatWeDo.pageTitle": "ASJR - Nuestro trabajo",
  "whatWeDo.title": "Nuestro trabajo",
  "whatWeDo.description": "Nos centramos en reformas prácticas y de base comunitaria que hacen del sistema legal más compasivo y accesible. Nuestros programas conectan a las personas con apoyo, incidencia y representación justa—justo cuando lo necesitan más.",
  "whatWeDo.counsel.title": "Asesoría en la Primera Aparencia",
  "whatWeDo.counsel.description": "Garantizar que todos tengan acceso a un asesor legal desde su primera comparecencia en la corte. Creemos que la representación temprana conduce a resultados más justos y una menor detención innecesaria.",
  "whatWeDo.counsel.imageAlt": "Estatua de la Dama de la Justicia que representa a los primeros asesores legales.",
  "whatWeDo.office.title": "Oficina de Supervisión Policial",
  "whatWeDo.office.description": "Trabajamos con las oficinas de la policía y líderes comunitarios para monitorear y mejorar las prácticas y resultados de la policía.",
  "whatWeDo.office.imageAlt": "Líderes comunitarios y funcionarios policiales se reúnen para revisar las prácticas policiales.",
  "whatWeDo.dismissal.title": "Desvío y Oportunidades de Desvío",
  "whatWeDo.dismissal.description": "Identificamos opciones para desvío, desvío o cargos reducidos antes del juicio para prevenir la encarcelación innecesaria.",
  "whatWeDo.dismissal.imageAlt": "Community members attending a legal education workshop.",
  "whatWeDo.community.title": "Apoyo Comunitario",
  "whatWeDo.community.description": "Ayudamos a las familias a entender el proceso legal y apoyar activamente a sus seres queridos como parte del equipo de defensa.",
  "whatWeDo.community.imageAlt": "Miembros del equipo de Defensores de la Reforma de la Justicia Social sonríen junto a un agente de policía.",
  "whatWeDo.publicDefenders.title": "Apoyo a la Oficina del Defensor Público",
  "whatWeDo.publicDefenders.description": "Defendemos por cargos justos, mejoras en los recursos y reformas políticas colaborativas para mejorar la calidad de la representación.",
  "whatWeDo.publicDefenders.imageAlt": "Defensoras públicas de pie fuera de un juzgado.",
  "whatWeDo.rightsEducation.title": "Educación sobre Derechos y Defensa",
  "whatWeDo.rightsEducation.description": "Educamos a nuestra comunidad sobre derechos legales, navegación del sistema y estrategias de defensa.",
  "whatWeDo.rightsEducation.imageAlt": "Sesión de clase sobre derechos legales y temas de reforma judicial.",
};

const enLatestUpdates = {
  "latestUpdates.pageTitle": "ASJR - Latest updates",
  "latestUpdates.title": "Latest updates",
  "latestUpdates.description": "View our latest updates at ASJR.",
  "latestUpdates.notFound": "This update could not be found.",
  "latestUpdates.emptyCms": "No updates have been published yet. Please check back soon.",
  "latestUpdates.article.backButton": "← Back to latest updates",
  "latestUpdates.article.link": "Read news →",
  "latestUpdates.article20251112.title": "Five Years Forward, Challenges Ahead",
  "latestUpdates.article20251112.subtitle": "Insights from Chief Adeola on staffing gains, resource gaps, and the urgent need for stronger support for defenders.",
  "latestUpdates.article20251112.date": "November 12, 2025",
  "latestUpdates.article20251112.summary": "Adeola, the Chief of the Public Defender's Office, discussed significant progress made over five years, including staff increases and the importance of in-person first appearances for clients. The group then focused on challenges within the criminal justice system, including funding issues, caseload management, and the need for better support and resources for public defenders in Travis County.",
  "latestUpdates.article20251112.thumbnailImageAlt": "A crowd of people holding signs at a Kindness Rally in Austin, Texas.",
  "latestUpdates.article20251112.details.paragraph1": "Adeola, the Chief of the Public Defender's Office, discussed significant progress made over five years, including staff increases and the importance of in-person first appearances for clients. The group then focused on challenges within the criminal justice system, including funding issues, caseload management, and the need for better support and resources for public defenders in Travis County.",
  "latestUpdates.article20251112.details.imageAlt1": "A crowd of people holding signs at a Kindness Rally in Austin, Texas",
  "latestUpdates.article20251022.title": "Diversion Center Project Updates and Planning Discussion",
  "latestUpdates.article20251022.subtitle": "Core members discuss progress and next steps for the diversion center pilot program.",
  "latestUpdates.article20251022.date": "October 22, 2025",
  "latestUpdates.article20251022.summary": "The group discussed attendance issues and various personal matters including health updates and recent events before transitioning to their main agenda items. They explored several topics related to a diversion center project, including service provider involvement, program design considerations, and survey development for evaluating the pilot program. The conversation ended with discussions about future meeting formats, plans for a Community Advisory Committee, and coordination of upcoming events and meetings.",
  "latestUpdates.article20251022.thumbnailImageAlt": "ASJR core member smiling outdoors.",
  "latestUpdates.article20251022.details.paragraph1": "The group discussed attendance issues and various personal matters including health updates and recent events before transitioning to their main agenda items. They explored several topics related to a diversion center project, including service provider involvement, program design considerations, and survey development for evaluating the pilot program. The conversation ended with discussions about future meeting formats, plans for a Community Advisory Committee, and coordination of upcoming events and meetings. Key stakeholders emphasized the importance of community engagement and transparency throughout the implementation process. Participants also reviewed timeline expectations and identified potential challenges that may arise during the initial phases of the project. The team agreed to establish regular check-ins to monitor progress and address any emerging concerns.",
  "latestUpdates.article20251022.details.imageAlt1": "ASJR core member smiling outdoors.",
  "latestUpdates.article20251017.title": "Public Defender’s Office Progress and Ongoing System Challenges",
  "latestUpdates.article20251017.subtitle": "Five-year gains meet persistent challenges in funding, resources, and sustainable caseload management.",
  "latestUpdates.article20251017.date": "October 17, 2025",
  "latestUpdates.article20251017.summary": "They explored mental health service improvements through collaboration between various organizations and discussed concerns about police treatment of mental health and homelessness issues, leading to plans for meetings with police leadership. The group also covered website development progress, nonprofit status considerations, and budget discussions regarding PDO and CAPSDS services, while planning future meetings to address outstanding questions about diversion programs and service delivery.",
  "latestUpdates.article20251017.thumbnailImageAlt": "A courtroom with wooden benches and an American flag along with people.",
  "latestUpdates.article20251017.details.paragraph1": "They explored mental health service improvements through collaboration between various organizations and discussed concerns about police treatment of mental health and homelessness issues, leading to plans for meetings with police leadership. The group also covered website development progress, nonprofit status considerations, and budget discussions regarding PDO and CAPSDS services, while planning future meetings to address outstanding questions about diversion programs and service delivery.",
  "latestUpdates.article20251017.details.imageAlt1": "A courtroom with wooden benches and an American flag along with people.",
};

const esLatestUpdates = {
  "latestUpdates.pageTitle": "ASJR - Últimas actualizaciones",
  "latestUpdates.title": "Últimas actualizaciones",
  "latestUpdates.description": "Vea nuestras últimas actualizaciones en ASJR.",
  "latestUpdates.notFound": "No se encontró esta actualización.",
  "latestUpdates.emptyCms": "Aún no hay actualizaciones publicadas. Vuelva pronto.",
  "latestUpdates.article.backButton": "← Volver a últimas actualizaciones",
  "latestUpdates.article.link": "Leer noticia →",
  "latestUpdates.article20251112.title": "Cinco años adelante, desafíos por delante",
  "latestUpdates.article20251112.subtitle": "Perspectivas de la Jefa Adeola sobre aumentos de personal, brechas de recursos y la necesidad urgente de un mayor apoyo para los defensores.",
  "latestUpdates.article20251112.date": "12 de noviembre de 2025",
  "latestUpdates.article20251112.summary": "Adeola, la Jefa de la Oficina del Defensor Público, discutió el progreso significativo logrado en cinco años, incluidos los aumentos de personal y la importancia de las comparecencias iniciales en persona para los clientes. El grupo luego se centró en los desafíos dentro del sistema de justicia penal, incluidos problemas de financiamiento, gestión de carga de casos y la necesidad de un mejor apoyo y recursos para los defensores públicos en el Condado de Travis.",
  "latestUpdates.article20251112.thumbnailImageAlt": "Una multitud de personas sosteniendo carteles en un Mitin de Amabilidad en Austin, Texas.",
  "latestUpdates.article20251112.details.paragraph1": "Adeola, la Jefa de la Oficina del Defensor Público, discutió el progreso significativo logrado en cinco años, incluidos los aumentos de personal y la importancia de las comparecencias iniciales en persona para los clientes. El grupo luego se centró en los desafíos dentro del sistema de justicia penal, incluidos problemas de financiamiento, gestión de carga de casos y la necesidad de un mejor apoyo y recursos para los defensores públicos en el Condado de Travis.",
  "latestUpdates.article20251112.details.imageAlt1": "Una multitud de personas sosteniendo carteles en un Mitin de Amabilidad en Austin, Texas",
  "latestUpdates.article20251022.title": "Actualizaciones del proyecto del Centro de Diversión y discusión de planificación",
  "latestUpdates.article20251022.subtitle": "Los miembros principales discuten el progreso y los próximos pasos para el programa piloto del centro de diversión.",
  "latestUpdates.article20251022.date": "22 de octubre de 2025",
  "latestUpdates.article20251022.summary": "El grupo discutió problemas de asistencia y varios asuntos personales, incluidas actualizaciones de salud y eventos recientes, antes de pasar a sus temas principales de agenda. Exploraron varios temas relacionados con un proyecto de centro de diversión, incluida la participación de proveedores de servicios, consideraciones de diseño del programa y desarrollo de encuestas para evaluar el programa piloto. La conversación terminó con discusiones sobre formatos de reuniones futuras, planes para un Comité Asesor Comunitario y coordinación de próximos eventos y reuniones.",
  "latestUpdates.article20251022.thumbnailImageAlt": "Miembro principal de ASJR sonriendo al aire libre.",
  "latestUpdates.article20251022.details.paragraph1": "El grupo discutió problemas de asistencia y varios asuntos personales, incluidas actualizaciones de salud y eventos recientes, antes de pasar a sus temas principales de agenda. Exploraron varios temas relacionados con un proyecto de centro de diversión, incluida la participación de proveedores de servicios, consideraciones de diseño del programa y desarrollo de encuestas para evaluar el programa piloto. La conversación terminó con discusiones sobre formatos de reuniones futuras, planes para un Comité Asesor Comunitario y coordinación de próximos eventos y reuniones. Los actores clave enfatizaron la importancia del compromiso comunitario y la transparencia durante todo el proceso de implementación. Los participantes también revisaron las expectativas del cronograma e identificaron posibles desafíos que pueden surgir durante las fases iniciales del proyecto. El equipo acordó establecer controles regulares para monitorear el progreso y abordar cualquier inquietud emergente.",
  "latestUpdates.article20251022.details.imageAlt1": "Miembro principal de ASJR sonriendo al aire libre.",
  "latestUpdates.article20251017.title": "Progreso de la Oficina del Defensor Público y desafíos continuos del sistema",
  "latestUpdates.article20251017.subtitle": "Ganancias de cinco años frente a desafíos persistentes en financiamiento, recursos y gestión sostenible de la carga de casos.",
  "latestUpdates.article20251017.date": "17 de octubre de 2025",
  "latestUpdates.article20251017.summary": "Exploraron mejoras en los servicios de salud mental a través de la colaboración entre varias organizaciones y discutieron preocupaciones sobre el trato policial de los problemas de salud mental y falta de vivienda, lo que llevó a planes para reuniones con el liderazgo policial. El grupo también cubrió el progreso del desarrollo del sitio web, consideraciones sobre el estado sin fines de lucro y discusiones presupuestarias sobre los servicios de PDO y CAPSDS, mientras planificaban reuniones futuras para abordar preguntas pendientes sobre programas de diversión y prestación de servicios.",
  "latestUpdates.article20251017.thumbnailImageAlt": "",
  "latestUpdates.article20251017.details.paragraph1": "Exploraron mejoras en los servicios de salud mental a través de la colaboración entre varias organizaciones y discutieron preocupaciones sobre el trato policial de los problemas de salud mental y falta de vivienda, lo que llevó a planes para reuniones con el liderazgo policial. El grupo también cubrió el progreso del desarrollo del sitio web, consideraciones sobre el estado sin fines de lucro y discusiones presupuestarias sobre los servicios de PDO y CAPSDS, mientras planificaban reuniones futuras para abordar preguntas pendientes sobre programas de diversión y prestación de servicios.",
  "latestUpdates.article20251017.details.imageAlt1": "Una sala de tribunal con bancos de madera y una bandera estadounidense junto con personas.",
};

const enResources = {
  "resources.pageTitle": "ASJR - Resources",
  "resources.title": "If You're Arrested: A Step-By-Step Guide",
  "resources.downloadButton": "Download Image",
  "resources.step1.title": "Step 1. Stay Calm and Know Your Rights",
  "resources.step1.detail1": "You have the right to remain silent.",
  "resources.step1.detail2": "Say only what’s required: your name, date of birth, and address. You do not have to answer other questions without a lawyer.",
  "resources.step1.detail3": "Ask politely: “Am I being detained, or am I free to go?”",
  "resources.step2.title": "Step 2. Request Legal Counsel Immediately",
  "resources.step2.detail1": "You have the right to a lawyer. If you can’t afford one, the court can appoint one for you.",
  "resources.step2.detail2": "Tell officers you are invoking your right to remain silent until you speak with your lawyer.",
  "resources.step2.detail3": "Your lawyer must meet you privately and keep your information confidential.",
  "resources.step2.detail4": "Your lawyer can provide an interpreter if needed.",
  "resources.step2.imageAlt": "Criminal justice flowchart described by Travis County Public Defender",
  "resources.step3.title": "Step 3. During Interrogation",
  "resources.step3.detail1": "Use a clear script: “I’m choosing to remain silent and would like to speak with my lawyer.”",
  "resources.step3.detail2": "Do not sign anything or give statements without legal advice. If pressured, repeat your request for co-unsel.",
  "resources.step4.title": "Your lawyer’s role (what you should expect)",
  "resources.step4.detail1": "Your lawyer should:",
  "resources.step4.subdetail1": "Contact you promptly (typically within 4 working days, charges may affect timing).",
  "resources.step4.subdetail2": "Speak with your family if you want.",
  "resources.step4.subdetail3": "Learn your story, review evidence, and talk to witnesses for you.",
  "resources.step4.subdetail4": "Seek release with the fewest conditions possible.",
  "resources.step4.subdetail5": "Explain your charges, court dates, your right to a trial, and case progress.",
  "resources.step4.subdetail6": "Be honest, even with difficult news.",
  "resources.step4.detail2": "If these basics aren’t happening, you can ask the judge for a new lawyer",
  "resources.step5.title": "Step 5. Decisions you can make with your lawyer",
  "resources.step5.detail1": "Go to trial or take a plea.",
  "resources.step5.detail2": "Help prepare your defense.",
  "resources.step5.detail3": "Choose a judge or jury trial.",
  "resources.step5.detail4": "Decide whether to testify.",
  "resources.step5.detail5": "Request fee waivers if you can’t afford court costs.",
  "resources.step5.detail6": "If you’re not a U.S. citizen: ask about immigration consequences; your lawyer can contact your consulate",
  "resources.checklist.title": "Quick Rights Checklist",
  "resources.checklist.point1.title": "Right to counsel",
  "resources.checklist.point1.detail": "You have the right to a lawyer. If you cannot afford one, the court will appoint one for you.",
  "resources.checklist.point2.title": "Right to remain silent",
  "resources.checklist.point2.detail": "You do not have to answer questions without a lawyer present..",
  "resources.checklist.point3.title": "Confidentiality",
  "resources.checklist.point3.detail": "Your lawyer must meet you privately and keep your information confidential.",
  "resources.checklist.point4.title": "Interpreter Access",
  "resources.checklist.point4.detail": "Your lawyer can provide an interpreter if needed.",
  "resources.gethelp.title": "Where to get help (Texas)",
  "resources.gethelp.point1.title": "Texas Legal Service Center",
  "resources.gethelp.point1.detail": "📞 512-477-6000",
  "resources.gethelp.point2.title": "Texas Fair Defense Project",
  "resources.gethelp.point2.detail1": "📞 512-637-5220",
  "resources.gethelp.point2.detail2": "(Mon 12-5pm; Thu 10am - 1pm)",
  "resources.gethelp.point3.title": "Texas RioGrande Legal Aid (TRLA)",
  "resources.gethelp.point3.detail1": "📞 512-374-2700",
  "resources.gethelp.point3.detail2": "https://trla.org",
  "resources.gethelp.point4.title": "Linea de Defensia Comunitaria (Deportation Crisis)",
  "resources.gethelp.point4.detail": "📞 512-270-1515",
  "resources.gethelp.point5.title": "Disability Rights Texas",
  "resources.gethelp.point5.detail1": "📞 512-454-4816 / 800-252-9108",
  "resources.gethelp.point5.detail2": "📧 disablitityrightstx.org",
};

const esResources = {
  "resources.pageTitle": "ASJR - Recursos",
  "resources.title": "Si Te Arrestan: Una Guía Paso a Paso",
  "resources.downloadButton": "Descargar Imagen",
  "resources.step1.title": "Paso 1. Mantén la Calma y Conoce Tus Derechos",
  "resources.step1.detail1": "Tienes derecho a permanecer en silencio.",
  "resources.step1.detail2": "Di solo lo requerido: tu nombre, fecha de nacimiento y dirección. No tienes que responder otras preguntas sin un abogado.",
  "resources.step1.detail3": "Pregunta cortésmente: “¿Estoy detenido o puedo irme?”",
  "resources.step2.title": "Paso 2. Solicita Asesoría Legal Inmediatamente",
  "resources.step2.detail1": "Tienes derecho a un abogado. Si no puedes pagar uno, el tribunal puede asignarte uno.",
  "resources.step2.detail2": "Dile a los oficiales que estás invocando tu derecho a permanecer en silencio hasta hablar con tu abogado.",
  "resources.step2.detail3": "Tu abogado debe reunirse contigo en privado y mantener tu información confidencial.",
  "resources.step2.detail4": "Tu abogado puede proporcionar un intérprete si es necesario.",
  "resources.step2.imageAlt": "Diagrama de flujo del sistema de justicia criminal descrito por el Defensor Público del Condado de Travis",
  "resources.step3.title": "Paso 3. Durante el Interrogatorio",
  "resources.step3.detail1": "Usa un guión claro: “Elijo permanecer en silencio y me gustaría hablar con mi abogado.”",
  "resources.step3.detail2": "No firmes nada ni des declaraciones sin asesoría legal. Si te presionan, repite tu solicitud de asesoría legal.",
  "resources.step4.title": "El papel de tu abogado (lo que debes esperar)",
  "resources.step4.detail1": "Tu abogado debe:",
  "resources.step4.subdetail1": "Contactarte rápidamente (típicamente dentro de 4 días hábiles, los cargos pueden afectar el tiempo).",
  "resources.step4.subdetail2": "Hablar con tu familia si tú quieres.",
  "resources.step4.subdetail3": "Conocer tu historia, revisar la evidencia y hablar con testigos por ti.",
  "resources.step4.subdetail4": "Buscar tu liberación con las menores condiciones posibles.",
  "resources.step4.subdetail5": "Explicar tus cargos, fechas de corte, tu derecho a un juicio y el progreso del caso.",
  "resources.step4.subdetail6": "Ser honesto, incluso con noticias difíciles.",
  "resources.step4.detail2": "Si estos aspectos básicos no están ocurriendo, puedes pedirle al juez un nuevo abogado",
  "resources.step5.title": "Paso 5. Decisiones que puedes tomar con tu abogado",
  "resources.step5.detail1": "Ir a juicio o aceptar un acuerdo.",
  "resources.step5.detail2": "Ayudar a preparar tu defensa.",
  "resources.step5.detail3": "Elegir un juicio con juez o con jurado.",
  "resources.step5.detail4": "Decidir si testificar.",
  "resources.step5.detail5": "Solicitar exención de tarifas si no puedes pagar los costos judiciales.",
  "resources.step5.detail6": "Si no eres ciudadano estadounidense: pregunta sobre las consecuencias migratorias; tu abogado puede contactar a tu consulado",
  "resources.checklist.title": "Lista Rápida de Derechos",
  "resources.checklist.point1.title": "Derecho a asesoría legal",
  "resources.checklist.point1.detail": "Tienes derecho a un abogado. Si no puedes pagar uno, el tribunal te asignará uno.",
  "resources.checklist.point2.title": "Derecho a permanecer en silencio",
  "resources.checklist.point2.detail": "No tienes que responder preguntas sin un abogado presente.",
  "resources.checklist.point3.title": "Confidencialidad",
  "resources.checklist.point3.detail": "Tu abogado debe reunirse contigo en privado y mantener tu información confidencial.",
  "resources.checklist.point4.title": "Acceso a Intérprete",
  "resources.checklist.point4.detail": "Tu abogado puede proporcionar un intérprete si es necesario.",
  "resources.gethelp.title": "Dónde obtener ayuda (Texas)",
  "resources.gethelp.point1.title": "Centro de Servicios Legales de Texas",
  "resources.gethelp.point1.detail": "📞 512-477-6000",
  "resources.gethelp.point2.title": "Proyecto de Defensa Justa de Texas",
  "resources.gethelp.point2.detail1": "📞 512-637-5220",
  "resources.gethelp.point2.detail2": "(Lun 12-5pm; Jue 10am - 1pm)",
  "resources.gethelp.point3.title": "Asistencia Legal de Texas RioGrande (TRLA)",
  "resources.gethelp.point3.detail1": "📞 512-374-2700",
  "resources.gethelp.point3.detail2": "https://trla.org",
  "resources.gethelp.point4.title": "Línea de Defensa Comunitaria (Crisis de Deportación)",
  "resources.gethelp.point4.detail": "📞 512-270-1515",
  "resources.gethelp.point5.title": "Derechos de Discapacidad de Texas",
  "resources.gethelp.point5.detail1": "📞 512-454-4816 / 800-252-9108",
  "resources.gethelp.point5.detail2": "📧 disablitityrightstx.org",
};

const translations = {
  en: {
    ...enHeader,
    ...enAbout,
    ...enIndex,
    ...enWhatWeDo,
    ...enLatestUpdates,
    ...enResources
  },
  es: {
    ...esHeader,
    ...esAbout,
    ...esIndex,
    ...esWhatWeDo,
    ...esLatestUpdates,
    ...esResources
  }
};
function t(lang, key) {
  return translations[lang][key] || translations.en[key] || key;
}

const $$Astro$2 = createAstro();
const $$Header = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$2, $$props, $$slots);
  Astro2.self = $$Header;
  const currentPath = Astro2.url.pathname;
  const baseUrl = "/";
  const relativePath = currentPath.startsWith(baseUrl) ? currentPath.slice(baseUrl.length) : currentPath;
  const inferredLang = relativePath.startsWith("es/") || relativePath.startsWith("es") ? "es" : "en";
  const { class: className = "", lang = inferredLang } = Astro2.props;
  const isSpanish = lang === "es";
  function computeCounterpart(path) {
    const relPath = path.startsWith(baseUrl) ? path.slice(baseUrl.length) : path;
    const isEs = relPath.startsWith("es/") || relPath.startsWith("es");
    let newRelPath;
    if (isEs) {
      newRelPath = relPath.replace(/^es\/?/, "") || "";
    } else {
      newRelPath = relPath ? `es/${relPath}` : "es/";
    }
    return `${baseUrl}${newRelPath}`;
  }
  computeCounterpart(currentPath);
  const navItems = [
    { key: "nav.home", href: `${baseUrl}${isSpanish ? "es/" : ""}` },
    { key: "nav.about", href: `${baseUrl}${isSpanish ? "es/" : ""}about` },
    {
      key: "nav.ourWork",
      href: `${baseUrl}${isSpanish ? "es/" : ""}our-work`
    },
    {
      key: "nav.resources",
      href: `${baseUrl}${isSpanish ? "es/" : ""}resources`
    },
    {
      key: "nav.latestUpdates",
      href: `${baseUrl}${isSpanish ? "es/" : ""}latest-updates`
    },
    {
      key: "nav.contact",
      href: `${baseUrl}${isSpanish ? "es/" : ""}contact`
    }
  ];
  const seekHelpLink = `${baseUrl}${isSpanish ? "es/" : ""}resources`;
  const homePageLink = `${baseUrl}${isSpanish ? "es/" : ""}`;
  function isCurrentPage(href) {
    const normalizedCurrent = relativePath.endsWith("/") ? relativePath.slice(0, -1) : relativePath;
    const normalizedHref = href.startsWith(baseUrl) ? href.slice(baseUrl.length) : href;
    const normalizedHrefClean = normalizedHref.endsWith("/") && normalizedHref.length > 1 ? normalizedHref.slice(0, -1) : normalizedHref;
    if (normalizedHrefClean === "" || normalizedHrefClean === "es") {
      return normalizedCurrent === "" || normalizedCurrent === "es";
    }
    return normalizedCurrent === normalizedHrefClean;
  }
  return renderTemplate`${renderScript($$result, "/Users/supriyam/Documents/Github/asjr-web/src/components/header/Header.astro?astro&type=script&index=0&lang.ts")} ${maybeRenderHead()}<header${addAttribute(baseUrl, "data-base-url")}> <nav class="nav-container"> <a${addAttribute(homePageLink, "href")} class="nav-logo"> ${renderComponent($$result, "Image", $$Image, { "src": LogoASJR, "alt": t(lang, "logo.altText") })} </a> <div class="nav-container-right"> <div class="nav-localization-toggle"> <div role="switch" aria-checked="false" tabindex="0"> <span class="switch"> <span></span> </span> <span class="on" aria-hidden="true">${t(lang, "toggle.on")}</span> <span class="off" aria-hidden="true">${t(lang, "toggle.off")}</span> <span class="label">${t("en", "toggle.toSpanish")}</span> </div> </div> <button class="menu-icon" aria-label="{t(lang, 'nav.openMenu')}"${addAttribute(t(lang, "nav.openMenu"), "data-open-label")}${addAttribute(t(lang, "nav.closeMenu"), "data-close-label")} aria-expanded="false"> <div class="list-icon"> <span></span> <span></span> <span></span> </div> <div class="x-icon" style="display: none;"></div> </button> <ul class="nav-menu"> ${navItems.map((item) => renderTemplate`<li> <a${addAttribute(item.href, "href")}${addAttribute(isCurrentPage(item.href) ? "active" : "", "class")}> <span>${t(lang, item.key)}</span> </a> </li>`)} </ul> </div> </nav> <!-- Seek Help CTA --> <div class="section-seek-help accent"> <div class="inner-container-seek-help seek-help-cta"> <div class="content-horizontal"> ${t(lang, "banner.question")} ${renderComponent($$result, "mdc-buttonlink", "mdc-buttonlink", { "size": "32", "href": seekHelpLink, "rel": "noopener noreferrer" }, { "default": () => renderTemplate` ${t(lang, "banner.cta")} ` })} </div> </div> </div> </header> ${renderScript($$result, "/Users/supriyam/Documents/Github/asjr-web/src/components/header/Header.astro?astro&type=script&index=1&lang.ts")}`;
}, "/Users/supriyam/Documents/Github/asjr-web/src/components/header/Header.astro", void 0);

const LogoKnowbility = new Proxy({"src":"/_astro/logo-knowbility.BbTNUraj.png","width":168,"height":48,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/Users/supriyam/Documents/Github/asjr-web/src/assets/images/footer/logo-knowbility.png";
							}
							
							return target[name];
						}
					});

const $$Astro$1 = createAstro();
const $$Footer = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$Footer;
  const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
  const currentPath = Astro2.url.pathname;
  const baseUrl = "/";
  const relativePath = currentPath.startsWith(baseUrl) ? currentPath.slice(baseUrl.length) : currentPath;
  const inferredLang = relativePath.startsWith("es/") || relativePath.startsWith("es") ? "es" : "en";
  const { class: className = "", lang = inferredLang } = Astro2.props;
  const isSpanish = lang === "es";
  const langPrefix = isSpanish ? "es/" : "";
  const homePageLink = `${baseUrl}${isSpanish ? "es/" : ""}`;
  const navItems = [
    { label: t(lang, "nav.about"), href: `${baseUrl}${langPrefix}about` },
    {
      label: t(lang, "nav.ourWork"),
      href: `${baseUrl}${langPrefix}our-work`
    },
    {
      label: t(lang, "nav.resources"),
      href: `${baseUrl}${langPrefix}resources`
    },
    {
      label: t(lang, "nav.latestUpdates"),
      href: `${baseUrl}${langPrefix}latest-updates`
    },
    {
      label: t(lang, "nav.contact"),
      href: `${baseUrl}${langPrefix}contact`
    }
  ];
  return renderTemplate`${renderScript($$result, "/Users/supriyam/Documents/Github/asjr-web/src/components/footer/Footer.astro?astro&type=script&index=0&lang.ts")} ${maybeRenderHead()}<footer> <div class="section"> <div class="inner-container"> <div class="footer-content"> <div class="footer-brand"> <a${addAttribute(homePageLink, "href")} class="logo-asjr"> ${renderComponent($$result, "Image", $$Image, { "src": LogoASJR, "alt": t(lang, "logo.altText") })} </a> <a href="https://knowbility.org/programs/air" class="logo-knowbility" target="_blank" rel="noopener noreferrer"> ${renderComponent($$result, "Image", $$Image, { "src": LogoKnowbility, "alt": "Knowbility" })} </a> </div> <div class="footer-sitemap"> <ul> ${navItems.map((item) => renderTemplate`<li> <a${addAttribute(item.href, "href")}> <span>${item.label}</span> </a> </li>`)} </ul> </div> </div> <div class="footer-copyright">
© ${currentYear} ${t(lang, "footer.copyright")} </div> </div> </div> </footer>`;
}, "/Users/supriyam/Documents/Github/asjr-web/src/components/footer/Footer.astro", void 0);

const $$Astro = createAstro();
const $$Layout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Layout;
  const currentPath = Astro2.url.pathname;
  const baseUrl = "/";
  const relativePath = currentPath.startsWith(baseUrl) ? currentPath.slice(baseUrl.length) : currentPath;
  const inferredLang = relativePath.startsWith("es/") || relativePath.startsWith("es") ? "es" : "en";
  const {
    title = "ASJR: Advocates for Social Justice Reform",
    description = "We advocate for a fairer legal system, ensuring that every individual receives compassionate and competent support throughout the criminal legal process.",
    lang = inferredLang
  } = Astro2.props;
  return renderTemplate`<html${addAttribute(lang, "lang")} data-astro-cid-sckkx6r4> <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width"><link rel="icon" type="image/svg+xml"${addAttribute(`${baseUrl}favicon.svg`, "href")}><link rel="icon" type="image/x-icon"${addAttribute(`${baseUrl}favicon.ico`, "href")}><meta name="generator"${addAttribute(Astro2.generator, "content")}><meta name="description"${addAttribute(description, "content")}><title>${title}</title>${renderHead()}</head> <body class="mds-typography mds-effect mds-theme-stable-lightWebex" data-astro-cid-sckkx6r4> <!-- Skip to main content link for accessibility --> <a href="#main-content" class="skip-link" data-astro-cid-sckkx6r4> ${t(lang, "nav.skipToMainContent")} </a> ${renderComponent($$result, "MomentumProviders", $$MomentumProviders, { "data-astro-cid-sckkx6r4": true }, { "default": ($$result2) => renderTemplate` <div class="asjr-main" data-astro-cid-sckkx6r4> <div class="section" data-astro-cid-sckkx6r4> ${renderComponent($$result2, "Header", $$Header, { "lang": lang, "data-astro-cid-sckkx6r4": true })} </div> <main class="main-content" id="main-content" tabindex="-1" data-astro-cid-sckkx6r4> ${renderSlot($$result2, $$slots["default"])} </main> <div class="section" data-astro-cid-sckkx6r4> ${renderComponent($$result2, "Footer", $$Footer, { "lang": lang, "data-astro-cid-sckkx6r4": true })} </div> </div> ` })}  </body> </html>`;
}, "/Users/supriyam/Documents/Github/asjr-web/src/layouts/Layout.astro", void 0);

export { $$Layout as $, t };
