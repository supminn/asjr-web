import"./UpdateButton.astro_astro_type_script_index_0_lang.C7awLBuL.js";import{h as $,a as S}from"./UpdateIcon.astro_astro_type_script_index_0_lang.YrA0fBJC.js";import{u as f,i as v,C as y,x as k,n as c}from"./index.D0Zvpmxg.js";import{D}from"./DisabledMixin.CpXH2HBL.js";import"./Footer.astro_astro_type_script_index_0_lang.5pSFb42N.js";import{F as _,a as E,D as R}from"./FormInternalsMixin.BfGwluSc.js";import{D as w,o as h}from"./DataAriaLabelMixin.tf7c9kR9.js";import{A,K as u,R as z}from"./button.component.BfMwbd2q.js";import"./preload-helper.BlTxHScW.js";import"./iconprovider.component._BN-GUAa.js";import"./base.CShCMygk.js";const O=f.constructTagName("statictoggle"),F={DEFAULT:"default"},p={CHECKED:"check-bold",UNCHECKED:"cancel-bold"},I={compact:.75,default:1.25},j={SIZE:F.DEFAULT},L=[v`
    :host {
      --mdc-toggle-width: 3rem;
      --mdc-toggle-height: 1.5rem;
      --mdc-toggle-border-radius: 0.75rem;
      --mdc-toggle-border-color: var(--mds-color-theme-outline-input-normal);
      --mdc-toggle-background-color: var(--mds-color-theme-control-inactive-normal);
      --mdc-toggle-icon-color: var(--mds-color-theme-common-inverted-text-primary-normal);
      --mdc-toggle-icon-background-color: var(--mds-color-theme-common-text-primary-normal);

      border-radius: var(--mdc-toggle-border-radius);
    }

    :host::part(slider) {
      width: var(--mdc-toggle-width);
      height: var(--mdc-toggle-height);
      background-color: var(--mdc-toggle-background-color);
      border: 1px solid var(--mdc-toggle-border-color);
      border-radius: var(--mdc-toggle-border-radius);
      display: flex;
      align-items: center;
      justify-content: flex-start;
      transition: background-color 0.3s ease;
      outline: none;
      padding: 1px;
    }

    :host::part(toggle-icon) {
      padding: 0.25rem;
      --mdc-icon-fill-color: var(--mdc-toggle-icon-color);
      background-color: var(--mdc-toggle-icon-background-color);
      border-radius: 50%;
    }

    :host([size='compact'])::part(slider) {
      --mdc-toggle-width: 2rem;
      --mdc-toggle-height: 1rem;
      --mdc-toggle-border-radius: 0.5rem;
    }

    :host([size='compact'])::part(toggle-icon) {
      padding: 0.125rem;
    }

    :host([checked]) {
      --mdc-toggle-border-color: transparent;
      --mdc-toggle-background-color: var(--mds-color-theme-control-active-normal);
    }
    :host([checked])::part(slider) {
      justify-content: flex-end;
    }

    :host([readonly]) {
      --mdc-toggle-icon-background-color: var(--mds-color-theme-common-text-primary-normal);
      --mdc-toggle-border-color: var(--mds-color-theme-outline-primary-disabled);
      --mdc-toggle-background-color: var(--mds-color-theme-control-inactive-disabled);
    }

    :host([disabled]),
    :host([soft-disabled]) {
      --mdc-toggle-icon-color: var(--mds-color-theme-common-inverted-text-primary-disabled);
      --mdc-toggle-icon-background-color: var(--mds-color-theme-common-text-primary-disabled);
      --mdc-toggle-border-color: var(--mds-color-theme-outline-primary-disabled);
      --mdc-toggle-background-color: var(--mds-color-theme-control-inactive-disabled);
      cursor: default;
    }

    :host([checked][disabled]),
    :host([checked][soft-disabled]) {
      --mdc-toggle-icon-color: var(--mds-color-theme-common-inverted-text-primary-disabled);
      --mdc-toggle-icon-background-color: var(--mds-color-theme-common-text-primary-disabled);
      --mdc-toggle-border-color: transparent;
      --mdc-toggle-background-color: var(--mds-color-theme-control-active-disabled);
    }

    /* High Contrast Mode */
    @media (forced-colors: active) {
      :host::part(toggle-icon) {
        --mdc-toggle-icon-color: CanvasText;
        border: 1px solid var(--mdc-toggle-border-color);
      }

      :host([checked]) {
        --mdc-toggle-icon-color: SelectedItemText;
        --mdc-toggle-border-color: SelectedItem;
        --mdc-toggle-background-color: SelectedItem;
      }

      :host([disabled])::part(toggle-icon),
      :host([soft-disabled])::part(toggle-icon) {
        --mdc-toggle-icon-color: GrayText;
        border: 1px solid GrayText;
      }
    }
  `];var n=function(r,e,t,i){var a=arguments.length,o=a<3?e:i===null?i=Object.getOwnPropertyDescriptor(e,t):i,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(r,e,t,i);else for(var d=r.length-1;d>=0;d--)(l=r[d])&&(o=(a<3?l(o):a>3?l(e,t,o):l(e,t))||o);return a>3&&o&&Object.defineProperty(e,t,o),o},m=function(r,e){if(typeof Reflect=="object"&&typeof Reflect.metadata=="function")return Reflect.metadata(r,e)};class s extends D(y){constructor(){super(...arguments),this.checked=!1,this.size=j.SIZE,this.readonly=!1,this.softDisabled=!1}render(){return k`
      <slot></slot>
      <div part="slider">
        <mdc-icon
          name="${this.checked?p.CHECKED:p.UNCHECKED}"
          part="toggle-icon"
          length-unit="rem"
          size="${I[this.size]}"
        ></mdc-icon>
      </div>
    `}}s.styles=[...y.styles,...L];n([c({type:Boolean,reflect:!0}),m("design:type",Object)],s.prototype,"checked",void 0);n([c({type:String,reflect:!0}),m("design:type",String)],s.prototype,"size",void 0);n([c({type:Boolean,reflect:!0}),m("design:type",Object)],s.prototype,"readonly",void 0);n([c({type:Boolean,attribute:"soft-disabled",reflect:!0}),m("design:type",Object)],s.prototype,"softDisabled",void 0);s.register(O);const M=f.constructTagName("toggle"),x={DEFAULT:"default",COMPACT:"compact"},b={SIZE:x.DEFAULT},N=[$,v`
    /* Grid layout for labeled toggles */
    :host([label]),
    :host([help-text]) {
      display: grid;
      grid-template-rows: auto auto;
      grid-template-columns: auto auto;
      column-gap: 0.75rem;
      row-gap: 0.25rem;
    }

    :host([help-text='']) {
      grid-template-rows: auto;
      row-gap: 0rem;
    }

    :host::part(label-text),
    :host::part(help-text-container) {
      grid-column: 2;
    }

    /* Component structure and layout */
    :host::part(toggle-input) {
      margin: 0;
      padding: 0;
      position: absolute;
      opacity: 0.1%;
      overflow: visible;
      z-index: 1;
      width: var(--mdc-toggle-width);
      height: var(--mdc-toggle-height);
    }

    :host::part(label) {
      word-break: break-word;
      white-space: normal;
      --mdc-label-font-size: var(--mds-font-apps-body-midsize-regular-font-size);
      --mdc-label-font-weight: var(--mds-font-apps-body-midsize-regular-font-weight);
      --mdc-label-line-height: var(--mds-font-apps-body-midsize-regular-line-height);
    }

    /* Default interactive states */
    :host::part(label),
    :host::part(toggle-input) {
      cursor: pointer;
    }

    :host(:hover)::part(static-toggle) {
      --mdc-toggle-background-color: var(--mds-color-theme-control-inactive-hover);
    }

    :host(:active)::part(static-toggle) {
      --mdc-toggle-background-color: var(--mds-color-theme-control-inactive-pressed);
    }

    :host([checked]:hover)::part(static-toggle) {
      --mdc-toggle-background-color: var(--mds-color-theme-control-active-hover);
    }

    :host([checked]:active)::part(static-toggle) {
      --mdc-toggle-background-color: var(--mds-color-theme-control-active-pressed);
    }

    /* Readonly state - disables pointer events */
    :host([readonly]),
    :host([disabled]),
    :host([soft-disabled]) {
      pointer-events: none;
    }
  `,...S(!0)];var C=function(r,e,t,i){var a=arguments.length,o=a<3?e:i===null?i=Object.getOwnPropertyDescriptor(e,t):i,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(r,e,t,i);else for(var d=r.length-1;d>=0;d--)(l=r[d])&&(o=(a<3?l(o):a>3?l(e,t,o):l(e,t))||o);return a>3&&o&&Object.defineProperty(e,t,o),o},T=function(r,e){if(typeof Reflect=="object"&&typeof Reflect.metadata=="function")return Reflect.metadata(r,e)};class g extends A(_(w(E))){constructor(){super(...arguments),this.checked=!1,this.size=b.SIZE}connectedCallback(){super.connectedCallback(),this.helpTextType=void 0}firstUpdated(e){this.inputElement&&this.autoFocusOnMount&&(this.elementToAutoFocus=this.inputElement),super.firstUpdated(e)}formResetCallback(){this.checked=!1}formStateRestoreCallback(e){e&&(this.checked=!0)}manageRequired(){!this.checked&&this.required?(this.validationMessage?this.inputElement.setCustomValidity(this.validationMessage):this.inputElement.setCustomValidity(""),this.setValidity()):this.internals.setValidity({})}setFormValue(){let e=null;this.checked?e=this.value?this.value:"isActive":e=null,this.manageRequired(),this.internals.setFormValue(e)}toggleState(){!this.disabled&&!this.softDisabled&&!this.readonly&&(this.checked=!this.checked)}handleKeyDown(e){var t;(this.readonly||this.softDisabled)&&e.key===u.SPACE&&e.preventDefault(),e.key===u.ENTER&&((t=this.form)===null||t===void 0||t.requestSubmit())}handleChange(e){this.toggleState();const t=e.constructor;this.dispatchEvent(new t(e.type,e))}setToggleSize(e){this.setAttribute("size",Object.values(x).includes(e)?e:b.SIZE)}update(e){super.update(e),e.has("checked")&&this.setFormValue(),e.has("size")&&this.setToggleSize(this.size)}render(){var e;return k`
      <mdc-statictoggle
        ?checked="${this.checked}"
        ?disabled="${this.disabled}"
        ?readonly="${this.readonly}"
        ?soft-disabled="${this.softDisabled}"
        size="${this.size}"
        class="mdc-focus-ring"
        part="static-toggle"
      >
        <input
          id="${this.inputId}"
          type="checkbox"
          part="toggle-input"
          role="${z.CHECKBOX}"
          ?required="${this.required}"
          name="${h(this.name)}"
          value="${h(this.value)}"
          .checked="${this.checked}"
          aria-checked="${this.checked}"
          .disabled="${this.disabled}"
          ?readonly="${this.readonly}"
          aria-describedby="${h(this.helpText?R.HELPER_TEXT_ID:"")}"
          aria-label="${(e=this.dataAriaLabel)!==null&&e!==void 0?e:""}"
          tabindex="${this.disabled?-1:0}"
          @change="${this.handleChange}"
          @keydown="${this.handleKeyDown}"
        />
      </mdc-statictoggle>
      ${this.renderLabel()} ${this.renderHelperText()}
    `}}g.styles=[...E.styles,...N];C([c({type:Boolean,reflect:!0}),T("design:type",Object)],g.prototype,"checked",void 0);C([c({type:String,reflect:!0}),T("design:type",String)],g.prototype,"size",void 0);g.register(M);
