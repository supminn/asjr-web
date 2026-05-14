import{n as m,i as u,E as g,x as f}from"./index.D0Zvpmxg.js";import{L as c}from"./linksimple.component.C3N8H2P7.js";import{D as h,L as l,a as p,T as v}from"./link.constants.CKvhI6Ll.js";import"./UpdateIcon.astro_astro_type_script_index_0_lang.YrA0fBJC.js";import"./Footer.astro_astro_type_script_index_0_lang.5pSFb42N.js";import"./DataAriaLabelMixin.tf7c9kR9.js";import"./DisabledMixin.CpXH2HBL.js";import"./preload-helper.BlTxHScW.js";import"./iconprovider.component._BN-GUAa.js";var y=function(r,e,n,a){var o=arguments.length,t=o<3?e:a===null?a=Object.getOwnPropertyDescriptor(e,n):a,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")t=Reflect.decorate(r,e,n,a);else for(var s=r.length-1;s>=0;s--)(i=r[s])&&(t=(o<3?i(t):o>3?i(e,n,t):i(e,n))||t);return o>3&&t&&Object.defineProperty(e,n,t),t},z=function(r,e){if(typeof Reflect=="object"&&typeof Reflect.metadata=="function")return Reflect.metadata(r,e)};const b=r=>{class e extends r{}return y([m({type:String,attribute:"icon-name"}),z("design:type",String)],e.prototype,"iconName",void 0),e},x=u`
  :host::part(anchor) {
    display: flex;
    align-items: center;
    gap: 0.25rem;
  }

  :host([size='large'])::part(anchor) {
    font-size: var(--mds-font-apps-body-large-regular-font-size);
    font-weight: var(--mds-font-apps-body-large-regular-font-weight);
    line-height: var(--mds-font-apps-body-large-regular-line-height);
    text-decoration: var(--mds-font-apps-body-large-regular-text-decoration);
    text-transform: var(--mds-font-apps-body-large-regular-text-case);
  }

  :host([size='midsize'])::part(anchor) {
    font-size: var(--mds-font-apps-body-midsize-regular-font-size);
    font-weight: var(--mds-font-apps-body-midsize-regular-font-weight);
    line-height: var(--mds-font-apps-body-midsize-regular-line-height);
    text-decoration: var(--mds-font-apps-body-midsize-regular-text-decoration);
    text-transform: var(--mds-font-apps-body-midsize-regular-text-case);
  }

  :host([size='small'])::part(anchor) {
    font-size: var(--mds-font-apps-body-small-regular-font-size);
    font-weight: var(--mds-font-apps-body-small-regular-font-weight);
    line-height: var(--mds-font-apps-body-small-regular-line-height);
    text-decoration: var(--mds-font-apps-body-small-regular-text-decoration);
    text-transform: var(--mds-font-apps-body-small-regular-text-case);
  }

  :host([size='large']:hover)::part(anchor),
  :host([size='large']:active)::part(anchor),
  :host([size='large'][inline])::part(anchor) {
    font-size: var(--mds-font-apps-body-large-regular-underline-font-size);
    font-weight: var(--mds-font-apps-body-large-regular-underline-font-weight);
    line-height: var(--mds-font-apps-body-large-regular-underline-line-height);
    text-decoration: var(--mds-font-apps-body-large-regular-underline-text-decoration);
    text-transform: var(--mds-font-apps-body-large-regular-underline-text-case);
  }

  :host([size='midsize']:hover)::part(anchor),
  :host([size='midsize']:active)::part(anchor),
  :host([size='midsize'][inline])::part(anchor) {
    font-size: var(--mds-font-apps-body-midsize-regular-underline-font-size);
    font-weight: var(--mds-font-apps-body-midsize-regular-underline-font-weight);
    line-height: var(--mds-font-apps-body-midsize-regular-underline-line-height);
    text-decoration: var(--mds-font-apps-body-midsize-regular-underline-text-decoration);
    text-transform: var(--mds-font-apps-body-midsize-regular-underline-text-case);
  }

  :host([size='small']:hover)::part(anchor),
  :host([size='small']:active)::part(anchor),
  :host([size='small'][inline])::part(anchor) {
    font-size: var(--mds-font-apps-body-small-regular-underline-font-size);
    font-weight: var(--mds-font-apps-body-small-regular-underline-font-weight);
    line-height: var(--mds-font-apps-body-small-regular-underline-line-height);
    text-decoration: var(--mds-font-apps-body-small-regular-underline-text-decoration);
    text-transform: var(--mds-font-apps-body-small-regular-underline-text-case);
  }
`,_=[x];var S=function(r,e,n,a){var o=arguments.length,t=o<3?e:a===null?a=Object.getOwnPropertyDescriptor(e,n):a,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")t=Reflect.decorate(r,e,n,a);else for(var s=r.length-1;s>=0;s--)(i=r[s])&&(t=(o<3?i(t):o>3?i(e,n,t):i(e,n))||t);return o>3&&t&&Object.defineProperty(e,n,t),t},w=function(r,e){if(typeof Reflect=="object"&&typeof Reflect.metadata=="function")return Reflect.metadata(r,e)};class d extends b(c){constructor(){super(...arguments),this.size=h.LINK_SIZE}getIconSize(){switch(this.size){case p.SMALL:return l.SMALL;case p.MIDSIZE:return l.MIDSIZE;default:return l.LARGE}}renderAnchorContent(){return f` <slot></slot>
      ${this.iconName?f`<mdc-icon part="icon" name="${this.iconName}" size="${this.getIconSize()}" length-unit="rem"></mdc-icon>`:g}`}}d.styles=[...c.styles,..._];S([m({type:String,reflect:!0}),w("design:type",String)],d.prototype,"size",void 0);d.register(v);
