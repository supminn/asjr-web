import{i as f,x as l,n as c,u}from"./index.D0Zvpmxg.js";import{c as b,D as m,a as y}from"./button.component.BfMwbd2q.js";import{L as z}from"./linksimple.component.C3N8H2P7.js";import{a as v}from"./UpdateIcon.astro_astro_type_script_index_0_lang.YrA0fBJC.js";import"./DisabledMixin.CpXH2HBL.js";import"./DataAriaLabelMixin.tf7c9kR9.js";import"./preload-helper.BlTxHScW.js";import"./iconprovider.component._BN-GUAa.js";const x=f`
  :host {
    border: unset;
  }

  :host([data-btn-type='pill']),
  :host([data-btn-type='pill-with-icon']) {
    padding: unset;
  }

  :host([data-btn-type='pill'][size='24'])::part(anchor),
  :host([data-btn-type='pill-with-icon'][size='24'])::part(anchor) {
    padding: 0 0.625rem;
  }

  :host([data-btn-type='pill'][size='32'])::part(anchor),
  :host([data-btn-type='pill-with-icon'][size='32'])::part(anchor),
  :host([data-btn-type='pill'][size='28'])::part(anchor),
  :host([data-btn-type='pill-with-icon'][size='28'])::part(anchor) {
    padding: 0 0.75rem;
  }

  :host([data-btn-type='pill'][size='40'])::part(anchor),
  :host([data-btn-type='pill-with-icon'][size='40'])::part(anchor) {
    padding: 0 1rem;
  }

  :host([disabled]) {
    cursor: auto;
    pointer-events: none;
  }

  /* Anchor inside ButtonLink */
  :host::part(anchor) {
    color: inherit;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: inherit;
    height: 100%;
    width: 100%;
    border-radius: inherit;
    border: 1px solid transparent;
  }

  :host([variant='secondary'])::part(anchor) {
    border-color: var(--mdc-button-border-color);
  }

  :host([variant='secondary'][disabled])::part(anchor),
  :host([variant='secondary'][soft-disabled])::part(anchor) {
    border-color: var(--mdc-button-border-color);
  }
`,_=[x,...v(!0)];var d=function(o,t,i,n){var s=arguments.length,e=s<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")e=Reflect.decorate(o,t,i,n);else for(var p=o.length-1;p>=0;p--)(a=o[p])&&(e=(s<3?a(e):s>3?a(t,i,e):a(t,i))||e);return s>3&&e&&Object.defineProperty(t,i,e),e},h=function(o,t){if(typeof Reflect=="object"&&typeof Reflect.metadata=="function")return Reflect.metadata(o,t)};class r extends b(z){constructor(){super(...arguments),this.size=m.SIZE}setSoftDisabled(t,i){i?t.setAttribute("aria-disabled","true"):t.removeAttribute("aria-disabled")}update(t){super.update(t),t.has("softDisabled")&&this.setSoftDisabled(this,this.softDisabled),t.has("size")&&this.setSize(this.size),t.has("variant")&&(this.setVariant(this.variant),this.setSize(this.size)),t.has("color")&&this.setColor(this.color),t.has("typeInternal")&&this.setSize(this.size),(t.has("prefixIcon")||t.has("postfixIcon"))&&this.inferButtonType()}renderAnchorContent(){return l`
      ${this.prefixIcon?l`<mdc-icon name="${this.prefixIcon}" part="prefix-icon" length-unit="rem"></mdc-icon>`:""}
      <slot @slotchange="${this.inferButtonType}" part="button-text"></slot>
      ${this.postfixIcon?l`<mdc-icon name="${this.postfixIcon}" part="postfix-icon" length-unit="rem"></mdc-icon>`:""}
    `}}r.styles=[...y.styles,..._];d([c({type:Number,reflect:!0}),h("design:type",Number)],r.prototype,"size",void 0);d([c({type:Boolean,attribute:"soft-disabled",reflect:!0}),h("design:type",Boolean)],r.prototype,"softDisabled",void 0);const g=u.constructTagName("buttonlink");r.register(g);
