import{V as I,T as A}from"./Footer.astro_astro_type_script_index_0_lang.5pSFb42N.js";import"./UpdateButton.astro_astro_type_script_index_0_lang.C7awLBuL.js";import{u as R,n as l,E as g,x as u,i as S,C as _}from"./index.D0Zvpmxg.js";import{e as E}from"./base.CShCMygk.js";import{T as B,b as N,B as h}from"./button.component.BfMwbd2q.js";import{T as $}from"./link.constants.CKvhI6Ll.js";import{h as x}from"./UpdateIcon.astro_astro_type_script_index_0_lang.YrA0fBJC.js";import"./DisabledMixin.CpXH2HBL.js";import"./preload-helper.BlTxHScW.js";import"./iconprovider.component._BN-GUAa.js";/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function y(r){return(t,i)=>{const{slot:n,selector:o}=r??{},e="slot"+(n?`[name=${n}]`:":not([name])");return E(t,i,{get(){const a=this.renderRoot?.querySelector(e),s=a?.assignedElements(r)??[];return o===void 0?s:s.filter((m=>m.matches(o)))}})}}const L=R.constructTagName("card"),O={BORDER:"border",PROMOTIONAL:"promotional"},P={VERTICAL:"vertical"},d={VARIANT:O.BORDER,ORIENTATION:P.VERTICAL,TITLE_TYPE:A.HEADING_SMALL_BOLD,SUBTITLE_TYPE:A.BODY_MIDSIZE_MEDIUM,TAGNAME:I.SPAN,ICON_SIZE:1.5,ICON_LENGTH_UNIT:"rem",LINK:$,BUTTON:B};var c=function(r,t,i,n){var o=arguments.length,e=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")e=Reflect.decorate(r,t,i,n);else for(var s=r.length-1;s>=0;s--)(a=r[s])&&(e=(o<3?a(e):o>3?a(t,i,e):a(t,i))||e);return o>3&&e&&Object.defineProperty(t,i,e),e},f=function(r,t){if(typeof Reflect=="object"&&typeof Reflect.metadata=="function")return Reflect.metadata(r,t)};const j=r=>{class t extends r{constructor(){super(...arguments),this.cardTitle="",this.subtitle="",this.imageSrc="",this.imageAlt="",this.variant=d.VARIANT,this.orientation=d.ORIENTATION,this.titleTagName=d.TAGNAME,this.subtitleTagName=d.TAGNAME}renderImage(){return this.imageSrc?u`<div part="image-wrapper"><img part="image" src="${this.imageSrc}" alt="${this.imageAlt}" /></div>`:g}renderIcon(){return this.iconName?u`<mdc-icon
            part="icon"
            size="${d.ICON_SIZE}"
            length-unit="${d.ICON_LENGTH_UNIT}"
            name="${this.iconName}"
          ></mdc-icon>`:g}renderTitle(){return u`<div part="title-container">
        <mdc-text part="title" type="${d.TITLE_TYPE}" tagname="${this.titleTagName}">${this.cardTitle}</mdc-text>
        ${this.subtitle?u`<mdc-text part="subtitle" type="${d.SUBTITLE_TYPE}" tagname="${this.subtitleTagName}"
              >${this.subtitle}</mdc-text
            >`:g}
      </div>`}}return c([l({type:String,attribute:"card-title",reflect:!0}),f("design:type",Object)],t.prototype,"cardTitle",void 0),c([l({type:String,reflect:!0}),f("design:type",Object)],t.prototype,"subtitle",void 0),c([l({type:String,attribute:"image-src",reflect:!0}),f("design:type",Object)],t.prototype,"imageSrc",void 0),c([l({type:String,attribute:"image-alt",reflect:!0}),f("design:type",Object)],t.prototype,"imageAlt",void 0),c([l({type:String,reflect:!0}),f("design:type",String)],t.prototype,"variant",void 0),c([l({type:String,reflect:!0}),f("design:type",String)],t.prototype,"orientation",void 0),c([l({type:String,attribute:"title-tag-name",reflect:!0}),f("design:type",String)],t.prototype,"titleTagName",void 0),c([l({type:String,attribute:"subtitle-tag-name",reflect:!0}),f("design:type",String)],t.prototype,"subtitleTagName",void 0),c([l({type:String,attribute:"icon-name",reflect:!0}),f("design:type",String)],t.prototype,"iconName",void 0),t};var T=function(r,t,i,n){var o=arguments.length,e=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")e=Reflect.decorate(r,t,i,n);else for(var s=r.length-1;s>=0;s--)(a=r[s])&&(e=(o<3?a(e):o>3?a(t,i,e):a(t,i))||e);return o>3&&e&&Object.defineProperty(t,i,e),e},b=function(r,t){if(typeof Reflect=="object"&&typeof Reflect.metadata=="function")return Reflect.metadata(r,t)};const C=r=>{class t extends r{updateFooterButtonColors(n){const o=[...this.footerButtonPrimary||[],...this.footerButtonSecondary||[]];o?.forEach(e=>{n===O.PROMOTIONAL?e.setAttribute("color",N.PROMOTIONAL):e.setAttribute("color",N.DEFAULT)})}handleFooterSlot(n,o){var e,a,s;let m=[];n===d.LINK&&(!((e=this.footerLink)===null||e===void 0)&&e.length)?m=this.footerLink:n===d.BUTTON&&o===h.PRIMARY&&(!((a=this.footerButtonPrimary)===null||a===void 0)&&a.length)?m=this.footerButtonPrimary:n===d.BUTTON&&o===h.SECONDARY&&(!((s=this.footerButtonSecondary)===null||s===void 0)&&s.length)&&(m=this.footerButtonSecondary);for(let p=1;p<m.length;p+=1)m[p].remove();m.forEach(p=>{p.matches(n)||p.remove(),o&&p.setAttribute("variant",o)})}renderFooter(){return u` <slot name="footer">
        <div part="footer">
          <slot name="footer-link" @slotchange=${()=>this.handleFooterSlot(d.LINK)}></slot>
          <slot
            name="footer-button-secondary"
            @slotchange=${()=>this.handleFooterSlot(d.BUTTON,h.SECONDARY)}
          ></slot>
          <slot
            name="footer-button-primary"
            @slotchange=${()=>this.handleFooterSlot(d.BUTTON,h.PRIMARY)}
          ></slot>
        </div>
      </slot>`}}return T([y({slot:"footer-link"}),b("design:type",Array)],t.prototype,"footerLink",void 0),T([y({slot:"footer-button-primary"}),b("design:type",Array)],t.prototype,"footerButtonPrimary",void 0),T([y({slot:"footer-button-secondary"}),b("design:type",Array)],t.prototype,"footerButtonSecondary",void 0),t},M=S`
  :host {
    --mdc-card-width: 20rem;
    align-items: stretch;
    border-radius: 0.5rem;
    border: 1px solid var(--mds-color-theme-outline-primary-normal);
    box-shadow: none;
    transition: box-shadow 0.2s;
    width: var(--mdc-card-width);
  }

  :host([variant='ghost']) {
    border-color: transparent;
  }

  :host([orientation='horizontal']) {
    min-width: 40rem;
    --mdc-card-width: 40rem;
  }

  :host([orientation='vertical']) {
    min-width: 20rem;
    flex-direction: column;
  }

  :host([orientation='vertical'])::part(image) {
    object-fit: cover;
    height: 12.5rem;
    width: 100%;
    border-top-left-radius: 0.5rem;
    border-top-right-radius: 0.5rem;
  }

  :host([orientation='horizontal'])::part(image) {
    object-fit: cover;
    width: 10rem;
    height: 100%;
    border-top-left-radius: 0.5rem;
    border-bottom-left-radius: 0.5rem;
  }

  :host::part(text-content) {
    display: flex;
    flex-direction: column;
    flex-grow: 1;
  }

  :host::part(header) {
    display: flex;
    gap: 0.5rem;
  }

  :host::part(icon) {
    margin-top: 0.25rem;
  }

  :host::part(body) {
    width: 100%;
    height: inherit;
    padding: 1.5rem;
    display: flex;
    flex-direction: column;
  }

  ::slotted([slot='body']) {
    padding-bottom: 0.5rem;
    margin-top: 0.75rem;
  }

  :host([variant='promotional']) {
    border-color: var(--mds-color-theme-outline-promotion-normal);
  }

  :host(:dir(ltr))::part(icon-button),
  :host(:dir(ltr))::part(footer) {
    margin-left: auto;
  }

  :host(:dir(rtl))::part(icon-button),
  :host(:dir(rtl))::part(footer) {
    margin-right: auto;
  }

  :host::part(icon-button),
  :host::part(footer) {
    display: flex;
    gap: 0.5rem;
    align-items: center;
    justify-content: center;
  }

  :host::part(footer) {
    gap: 1rem;
  }

  ::slotted([slot='before-body']),
  ::slotted([slot='after-body']) {
    margin-top: 1rem;
  }

  ::slotted([slot='footer-link']),
  ::slotted([slot='footer-button-primary']),
  ::slotted([slot='footer-button-secondary']) {
    margin-bottom: 0.5rem;
  }

  mdc-text::part(text) {
    margin: 0;
  }
`,w=[x,M];var D=function(r,t,i,n){var o=arguments.length,e=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")e=Reflect.decorate(r,t,i,n);else for(var s=r.length-1;s>=0;s--)(a=r[s])&&(e=(o<3?a(e):o>3?a(t,i,e):a(t,i))||e);return o>3&&e&&Object.defineProperty(t,i,e),e},U=function(r,t){if(typeof Reflect=="object"&&typeof Reflect.metadata=="function")return Reflect.metadata(r,t)};class v extends j(C(_)){constructor(){super(...arguments),this.handleIconButtons=()=>{var t;(t=this.iconButtons)===null||t===void 0||t.forEach(i=>{i.matches(d.BUTTON)&&(i.setAttribute("variant",h.TERTIARY),i.setAttribute("size","32"))})}}update(t){super.update(t),t.has("variant")&&this.updateFooterButtonColors(this.variant)}renderHeader(){return this.cardTitle?u`<div part="header">
      ${this.renderIcon()} ${this.renderTitle()}
      <div part="icon-button"><slot name="icon-button" @slotchange=${this.handleIconButtons}></slot></div>
    </div>`:g}render(){return u`
      ${this.renderImage()}
      <div part="body">
        ${this.renderHeader()}
        <div part="text-content">
          <slot name="before-body"></slot>
          <slot name="body"></slot>
          <slot name="after-body"></slot>
        </div>
        ${this.renderFooter()}
      </div>
    `}}v.styles=[..._.styles,...w];D([y({slot:"icon-button"}),U("design:type",Array)],v.prototype,"iconButtons",void 0);v.register(L);
