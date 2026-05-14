import"./UpdateButton.astro_astro_type_script_index_0_lang.C7awLBuL.js";import{a as f}from"./UpdateIcon.astro_astro_type_script_index_0_lang.YrA0fBJC.js";import"./Footer.astro_astro_type_script_index_0_lang.5pSFb42N.js";import{F as x,D as T,a as v}from"./FormInternalsMixin.BfGwluSc.js";import{T as b,E as m,i as E,x as h,n as o}from"./index.D0Zvpmxg.js";import{D as _,o as d}from"./DataAriaLabelMixin.tf7c9kR9.js";import{A as $,K as A}from"./button.component.BfMwbd2q.js";import{A as I,a as O,D as c,P as R,T as S}from"./input.constants.BurnWo45.js";import"./DisabledMixin.CpXH2HBL.js";import"./preload-helper.BlTxHScW.js";import"./iconprovider.component._BN-GUAa.js";import"./base.CShCMygk.js";/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const u={ATTRIBUTE:1,PROPERTY:3,BOOLEAN_ATTRIBUTE:4},C=i=>(...t)=>({_$litDirective$:i,values:t});class w{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,n){this._$Ct=t,this._$AM=e,this._$Ci=n}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}}/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const P=i=>i.strings===void 0,k={},L=(i,t=k)=>i._$AH=t;/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const N=C(class extends w{constructor(i){if(super(i),i.type!==u.PROPERTY&&i.type!==u.ATTRIBUTE&&i.type!==u.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!P(i))throw Error("`live` bindings can only contain a single expression")}render(i){return i}update(i,[t]){if(t===b||t===m)return t;const e=i.element,n=i.name;if(i.type===u.PROPERTY){if(t===e[n])return b}else if(i.type===u.BOOLEAN_ATTRIBUTE){if(!!t===e.hasAttribute(n))return b}else if(i.type===u.ATTRIBUTE&&e.getAttribute(n)===t+"")return b;return L(i),t}}),U=[E`
    :host {
      --mdc-input-text-color: var(--mds-color-theme-text-primary-normal);
      --mdc-input-border-color: var(--mds-color-theme-outline-input-normal);
      --mdc-input-background-color: var(--mds-color-theme-background-primary-ghost);
      --mdc-input-support-text-color: var(--mds-color-theme-text-secondary-normal);
      --mdc-input-selection-text-color: var(--mds-color-theme-inverted-text-primary-normal);
      --mdc-input-selection-background-color: var(--mds-color-theme-background-accent-active);
    }
    :host,
    :host::part(input-container),
    :host::part(input-section),
    :host::part(input-text),
    ::slotted(input) {
      width: 100%;
    }

    :host::part(input-text),
    ::slotted(input) {
      font-family: inherit;
    }

    :host::part(input-container) {
      background-color: var(--mdc-input-background-color);
      border-color: var(--mdc-input-border-color);
    }

    :host::part(input-container):hover {
      --mdc-input-background-color: var(--mds-color-theme-background-primary-hover);
    }

    :host::part(input-container):active,
    :host::part(input-container):focus-within {
      --mdc-input-border-color: var(--mds-color-theme-outline-input-active);
    }

    :host::part(leading-icon) {
      aspect-ratio: 1;
    }

    :host::part(input-container) {
      height: 2rem;
      border-radius: 0.5rem;
      border: 0.0625rem solid var(--mdc-input-border-color);
      display: flex;
      align-items: center;
      gap: 0.375rem;
      padding: 0.34375rem 0.375rem 0.34375rem 0.75rem;
      min-width: 3.25rem;
    }

    :host::part(input-section) {
      display: flex;
      gap: 0.25rem;
    }

    :host::part(input-text),
    ::slotted(input) {
      border: none;
      color: var(--mdc-input-text-color);
      background-color: inherit;
      outline: none;
    }

    :host::part(input-text)::selection,
    ::slotted(input)::selection {
      background-color: var(--mdc-input-selection-background-color);
      color: var(--mdc-input-selection-text-color);
    }

    :host::part(prefix-text) {
      color: var(--mdc-input-support-text-color);
      white-space: nowrap; /* restrict prefix text to be in one line */
    }

    input::placeholder {
      color: var(--mdc-input-support-text-color);
    }

    :host([disabled]) {
      --mdc-input-text-color: var(--mds-color-theme-text-primary-disabled);
      --mdc-input-support-text-color: var(--mds-color-theme-text-primary-disabled);
      --mdc-input-border-color: var(--mds-color-theme-outline-primary-disabled);
      --mdc-input-background-color: var(--mds-color-theme-background-input-disabled);
    }

    :host([readonly])::part(leading-icon) {
      color: var(--mdc-input-support-text-color);
    }

    :host([readonly])::part(input-container) {
      --mdc-input-border-color: var(--mds-color-theme-outline-primary-disabled);
      --mdc-input-background-color: var(--mds-color-theme-background-input-disabled);
    }

    :host([help-text-type='error'])::part(input-container),
    :host([help-text-type='error'])::part(input-container):focus-within,
    :host([help-text-type='warning'])::part(input-container),
    :host([help-text-type='warning'])::part(input-container):focus-within,
    :host([help-text-type='success'])::part(input-container),
    :host([help-text-type='success'])::part(input-container):focus-within,
    :host([help-text-type='priority'])::part(input-container),
    :host([help-text-type='priority'])::part(input-container):focus-within {
      border-color: var(--mdc-help-text-color);
    }

    .hidden {
      opacity: 0;
      pointer-events: none;
    }
  `,...f(!0)];var a=function(i,t,e,n){var p=arguments.length,l=p<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,e):n,y;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")l=Reflect.decorate(i,t,e,n);else for(var g=i.length-1;g>=0;g--)(y=i[g])&&(l=(p<3?y(l):p>3?y(t,e,l):y(t,e))||l);return p>3&&l&&Object.defineProperty(t,e,l),l},s=function(i,t){if(typeof Reflect=="object"&&typeof Reflect.metadata=="function")return Reflect.metadata(i,t)};class r extends $(x(_(v))){constructor(){super(...arguments),this.placeholder="",this.trailingButton=!1,this.autocapitalize=I.OFF,this.autocomplete=O.OFF,this.clearAriaLabel="",this.dataAriaDescribedby=null}connectedCallback(){super.connectedCallback(),this.updateComplete.then(()=>{this.inputElement&&(this.setInputValidity(),this.internals.setFormValue(this.inputElement.value))}).catch(t=>{this.onerror&&this.onerror(t)})}firstUpdated(t){this.inputElement&&this.autoFocusOnMount&&(this.elementToAutoFocus=this.inputElement),super.firstUpdated(t)}formResetCallback(){this.value="",this.inputElement.value="",this.setInputValidity(),this.requestUpdate()}formStateRestoreCallback(t){this.value=t}attributeChangedCallback(t,e,n){super.attributeChangedCallback(t,e,n),t==="validation-message"&&this.updateComplete.then(()=>{this.setInputValidity()}).catch(p=>{this.onerror&&this.onerror(p)})}setInputValidity(){this.inputElement.setCustomValidity(""),!this.inputElement.validity.valid&&this.validationMessage&&this.inputElement.setCustomValidity(this.validationMessage),this.setValidity()}updateValue(){this.value=this.inputElement.value,this.internals.setFormValue(this.inputElement.value)}onInput(){this.updateValue(),this.setInputValidity(),this.checkValidity()}onChange(t){this.updateValue(),this.setInputValidity();const e=t.constructor;this.dispatchEvent(new e(t.type,t))}handleKeyDown(t){var e;t.key===A.ENTER&&((e=this.form)===null||e===void 0||e.requestSubmit())}renderLeadingIcon(){return this.leadingIcon?h`
      <mdc-icon
        part="leading-icon"
        name=${this.leadingIcon}
        size="${c.ICON_SIZE_VALUE}"
        length-unit="${c.ICON_SIZE_UNIT}"
      >
      </mdc-icon>
    `:m}renderPrefixText(){return this.prefixText?h`
      <mdc-text
        part="prefix-text"
        tagname="${c.PREFIX_TEXT_TAG}"
        type="${c.PREFIX_TEXT_TYPE}"
        aria-hidden="true"
      >
        ${this.prefixText.slice(0,R.MAX_LENGTH)}
      </mdc-text>
    `:m}clearInputText(){var t;this.value="",(t=this.inputElement)===null||t===void 0||t.focus(),this.dispatchEvent(new CustomEvent("clear",{bubbles:!0,composed:!0}))}renderTrailingButton(t=!1){const e=t||this.value&&this.trailingButton;return e?h`
      <mdc-button
        part="trailing-button"
        class="own-focus-ring ${e?"":"hidden"}"
        prefix-icon="${c.CLEAR_BUTTON_ICON}"
        variant="${c.CLEAR_BUTTON_VARIANT}"
        size="${c.CLEAR_BUTTON_SIZE}"
        aria-label="${this.clearAriaLabel}"
        @click=${this.clearInputText}
        ?disabled=${this.disabled||this.readonly||!e}
      ></mdc-button>
    `:m}renderInputElement(t,e=!1){var n,p;const l=e?"":this.placeholder;return h`<input
      aria-label="${(n=this.dataAriaLabel)!==null&&n!==void 0?n:""}"
      part="input-text"
      id="${this.inputId}"
      name="${this.name}"
      .value="${N(this.value)}"
      ?disabled="${this.disabled}"
      ?readonly="${this.readonly}"
      ?required="${this.required}"
      type="${t}"
      aria-describedby="${d(this.helpText?T.HELPER_TEXT_ID:(p=this.dataAriaDescribedby)!==null&&p!==void 0?p:"")}"
      aria-invalid="${this.helpTextType==="error"?"true":"false"}"
      placeholder=${d(l)}
      minlength=${d(this.minlength)}
      maxlength=${d(this.maxlength)}
      autocapitalize=${this.autocapitalize}
      autocomplete=${this.autocomplete}
      dirname=${d(this.dirname)}
      pattern=${d(this.pattern)}
      list=${d(this.list)}
      size=${d(this.size)}
      @input=${this.onInput}
      @change=${this.onChange}
      @keydown=${this.handleKeyDown}
    />`}render(){return h`
      ${this.renderLabel()}
      <div class="mdc-focus-ring" part="input-container">
        <slot name="input-leading-icon">${this.renderLeadingIcon()}</slot>
        <div part="input-section">
          <slot name="input-prefix-text">${this.renderPrefixText()}</slot>
          <slot name="input">${this.renderInputElement(c.INPUT_TYPE)}</slot>
        </div>
        <slot name="trailing-button">${this.renderTrailingButton()}</slot>
      </div>
      ${this.helpText?this.renderHelperText():m}
    `}}r.styles=[...v.styles,...U];a([o({type:String}),s("design:type",Object)],r.prototype,"placeholder",void 0);a([o({type:String,attribute:"prefix-text"}),s("design:type",String)],r.prototype,"prefixText",void 0);a([o({type:String,attribute:"leading-icon"}),s("design:type",String)],r.prototype,"leadingIcon",void 0);a([o({type:Boolean,attribute:"trailing-button"}),s("design:type",Object)],r.prototype,"trailingButton",void 0);a([o({type:Number}),s("design:type",Number)],r.prototype,"maxlength",void 0);a([o({type:Number}),s("design:type",Number)],r.prototype,"minlength",void 0);a([o({type:String}),s("design:type",String)],r.prototype,"autocapitalize",void 0);a([o({type:String}),s("design:type",String)],r.prototype,"autocomplete",void 0);a([o({type:String}),s("design:type",String)],r.prototype,"dirname",void 0);a([o({type:String}),s("design:type",String)],r.prototype,"pattern",void 0);a([o({type:String}),s("design:type",String)],r.prototype,"list",void 0);a([o({type:Number}),s("design:type",Object)],r.prototype,"size",void 0);a([o({type:String,attribute:"clear-aria-label"}),s("design:type",Object)],r.prototype,"clearAriaLabel",void 0);a([o({type:String,reflect:!0,attribute:"data-aria-describedby"}),s("design:type",Object)],r.prototype,"dataAriaDescribedby",void 0);r.register(S);const Z=Object.freeze(Object.defineProperty({__proto__:null,default:r},Symbol.toStringTag,{value:"Module"}));export{Z as i};
