import{i as u,C as f,x as v,n as r}from"./index.D0Zvpmxg.js";import{D as g,o as d}from"./DataAriaLabelMixin.tf7c9kR9.js";import{D as b}from"./DisabledMixin.CpXH2HBL.js";import{h as y,a as x}from"./UpdateIcon.astro_astro_type_script_index_0_lang.YrA0fBJC.js";const m={INLINE:!1,INVERTED:!1},k=[y,u`
    :host {
      --mdc-link-border-radius: 0.25rem;
      --mdc-link-color-active: var(--mds-color-theme-text-accent-active);
      --mdc-link-color-disabled: var(--mds-color-theme-text-primary-disabled);
      --mdc-link-color-hover: var(--mds-color-theme-text-accent-hover);
      --mdc-link-color-normal: var(--mds-color-theme-text-accent-normal);
      --mdc-link-inverted-color-active: var(--mds-color-theme-inverted-text-accent-active);
      --mdc-link-inverted-color-disabled: var(--mds-color-theme-inverted-text-primary-disabled);
      --mdc-link-inverted-color-hover: var(--mds-color-theme-inverted-text-accent-hover);
      --mdc-link-inverted-color-normal: var(--mds-color-theme-inverted-text-accent-normal);

      border-radius: var(--mdc-link-border-radius);
      cursor: pointer;
      line-height: var(--mds-font-apps-body-large-regular-line-height);
      text-underline-offset: auto;
      text-underline-position: from-font;
    }

    :host([inline]) {
      display: inline-flex;
    }

    /* Base anchor styles */
    :host::part(anchor) {
      color: var(--mdc-link-color-normal);
      font-size: var(--mds-font-apps-body-large-regular-underline-font-size);
      font-weight: var(--mds-font-apps-body-large-regular-underline-font-weight);
      line-height: var(--mds-font-apps-body-large-regular-underline-line-height);
      text-transform: var(--mds-font-apps-body-large-regular-underline-text-case);
      border-radius: var(--mdc-link-border-radius);
      outline: none;
      text-decoration: none; /* Prevent default underline */
    }

    /* Inverted color base */
    :host([inverted])::part(anchor) {
      color: var(--mdc-link-inverted-color-normal);
    }

    /* Disabled state */
    :host([disabled])::part(anchor),
    :host([disabled]) {
      color: var(--mdc-link-color-disabled);
      pointer-events: none;
      text-decoration: none;
    }

    :host([inverted][disabled])::part(anchor) {
      color: var(--mdc-link-inverted-color-disabled);
    }

    /* Hover and active states for enabled links */
    :host(:not([disabled]):hover)::part(anchor) {
      color: var(--mdc-link-color-hover);
      text-decoration: var(--mds-font-apps-body-large-regular-underline-text-decoration);
    }

    :host(:not([disabled]):active)::part(anchor) {
      color: var(--mdc-link-color-active);
      box-shadow: none;
      text-decoration: var(--mds-font-apps-body-large-regular-underline-text-decoration);
    }

    /* Inverted variants hover & active */
    :host([inverted]:not([disabled]):hover)::part(anchor) {
      color: var(--mdc-link-inverted-color-hover);
      text-decoration: var(--mds-font-apps-body-large-regular-underline-text-decoration);
    }

    :host([inverted]:not([disabled]):active)::part(anchor) {
      color: var(--mdc-link-inverted-color-active);
      text-decoration: var(--mds-font-apps-body-large-regular-underline-text-decoration);
    }

    /* Inline variant always shows underline */
    :host([inline])::part(anchor) {
      text-decoration: var(--mds-font-apps-body-large-regular-underline-text-decoration);
    }
  `,...x(!0)];var o=function(a,e,l,s){var c=arguments.length,i=c<3?e:s===null?s=Object.getOwnPropertyDescriptor(e,l):s,p;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(a,e,l,s);else for(var h=a.length-1;h>=0;h--)(p=a[h])&&(i=(c<3?p(i):c>3?p(e,l,i):p(e,l))||i);return c>3&&i&&Object.defineProperty(e,l,i),i},n=function(a,e){if(typeof Reflect=="object"&&typeof Reflect.metadata=="function")return Reflect.metadata(a,e)};class t extends g(b(f)){constructor(){super(...arguments),this.inline=m.INLINE,this.inverted=m.INVERTED,this.target="_self"}connectedCallback(){super.connectedCallback(),this.addEventListener("click",this.handleNavigation.bind(this)),this.addEventListener("keydown",this.handleNavigation.bind(this))}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("click",this.handleNavigation.bind(this)),this.removeEventListener("keydown",this.handleNavigation.bind(this))}handleNavigation(e){this.disabled&&(e.preventDefault(),e.stopImmediatePropagation())}setDisabled(e){e?this.setAttribute("aria-disabled","true"):this.removeAttribute("aria-disabled")}update(e){super.update(e),e.has("disabled")&&this.setDisabled(this.disabled)}renderAnchorContent(){return v`<slot></slot>`}render(){var e;return v`
      <a
        class="mdc-focus-ring"
        part="anchor"
        href="${this.href}"
        target="${this.target}"
        rel="${d(this.rel)}"
        download="${d(this.download)}"
        ping="${d(this.ping)}"
        hreflang="${d(this.hreflang)}"
        type="${d(this.type)}"
        referrerpolicy="${d(this.referrerpolicy)}"
        aria-label="${(e=this.dataAriaLabel)!==null&&e!==void 0?e:""}"
        tabindex="${this.disabled?-1:0}"
      >
        ${this.renderAnchorContent()}
      </a>
    `}}t.styles=[...f.styles,...k];o([r({type:Boolean,reflect:!0}),n("design:type",Boolean)],t.prototype,"inline",void 0);o([r({type:Boolean,reflect:!0}),n("design:type",Boolean)],t.prototype,"inverted",void 0);o([r({type:String,reflect:!0}),n("design:type",String)],t.prototype,"href",void 0);o([r({type:String,reflect:!0}),n("design:type",Object)],t.prototype,"target",void 0);o([r({type:String,reflect:!0}),n("design:type",String)],t.prototype,"rel",void 0);o([r({type:String,reflect:!0}),n("design:type",String)],t.prototype,"download",void 0);o([r({type:String,reflect:!0}),n("design:type",String)],t.prototype,"ping",void 0);o([r({type:String,reflect:!0}),n("design:type",String)],t.prototype,"hreflang",void 0);o([r({type:String,reflect:!0}),n("design:type",String)],t.prototype,"type",void 0);o([r({type:String,reflect:!0}),n("design:type",String)],t.prototype,"referrerpolicy",void 0);export{t as L};
