import{u as v,i as y,E as x,x as p,n as o}from"./index.D0Zvpmxg.js";import{D as f,o as s}from"./DataAriaLabelMixin.tf7c9kR9.js";import{a as b,r as C}from"./UpdateIcon.astro_astro_type_script_index_0_lang.YrA0fBJC.js";import{F as L,a as g,V as T,D as E,e as A}from"./FormInternalsMixin.BfGwluSc.js";import{A as S}from"./input.constants.BurnWo45.js";import{A as $}from"./button.component.BfMwbd2q.js";import{T as O}from"./Footer.astro_astro_type_script_index_0_lang.5pSFb42N.js";import"./UpdateButton.astro_astro_type_script_index_0_lang.C7awLBuL.js";import"./preload-helper.BlTxHScW.js";import"./iconprovider.component._BN-GUAa.js";import"./base.CShCMygk.js";import"./DisabledMixin.CpXH2HBL.js";const w=v.constructTagName("textarea"),F={SOFT:"soft"},R={OFF:"off"},u={CHARACTER_COUNTER_TYPE:O.BODY_MIDSIZE_REGULAR,ROWS:5,COLS:40},_=[y`
    :host {
      --mdc-textarea-text-color: var(--mds-color-theme-text-primary-normal);
      --mdc-textarea-border-color: var(--mds-color-theme-outline-input-normal);
      --mdc-textarea-background-color: var(--mds-color-theme-background-primary-ghost);
      --mdc-textarea-container-background-color: var(--mds-color-theme-background-primary-ghost);
      --mdc-textarea-text-secondary-normal: var(--mds-color-theme-text-secondary-normal);
      --mdc-textarea-text-font-size: var(--mds-font-size-body-midsize);
      --mdc-textarea-text-line-height: var(--mds-font-lineheight-body-midsize);
    }

    :host::part(textarea) {
      min-height: 6.25rem;
      color: var(--mdc-textarea-text-color);
      font-family: inherit;
      font-size: var(--mdc-textarea-text-font-size);
      line-height: var(--mdc-textarea-text-line-height);
      background-color: var(--mdc-textarea-background-color);
      resize: none;
      border: none;
      outline: none;
      box-sizing: border-box;
      width: 100%;
    }

    :host::part(textarea-container) {
      display: flex;
      border-radius: 0.5rem;
      border: 0.0625rem solid var(--mdc-textarea-border-color);
      overflow: hidden;
      padding: 0.375rem 0.25rem 0.25rem 0.75rem;
      background-color: var(--mdc-textarea-container-background-color);
    }

    :host(:dir(rtl))::part(textarea-container) {
      padding: 0.375rem 0.75rem 0.25rem 0.25rem;
    }

    :host(:not([disabled]))::part(textarea-container):hover {
      --mdc-textarea-container-background-color: var(--mds-color-theme-background-primary-hover);
    }

    :host(:not([disabled]))::part(textarea-container):active,
    :host(:not([disabled]))::part(textarea-container):focus-within {
      --mdc-textarea-container-background-color: var(--mds-color-theme-background-primary-ghost);
      --mdc-textarea-border-color: var(--mds-color-theme-outline-input-active);
    }

    :host::part(textarea-footer) {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;
    }

    textarea::placeholder {
      color: var(--mdc-textarea-text-secondary-normal);
    }

    :host::part(character-counter) {
      margin-left: auto;
      color: var(--mdc-textarea-text-secondary-normal);
    }

    :host([help-text-type='error'])::part(character-counter) {
      color: var(--mdc-help-text-color);
    }

    :host([help-text-type='error'])::part(textarea-container),
    :host([help-text-type='error'])::part(textarea-container):focus-within,
    :host([help-text-type='warning'])::part(textarea-container),
    :host([help-text-type='warning'])::part(textarea-container):focus-within,
    :host([help-text-type='success'])::part(textarea-container),
    :host([help-text-type='success'])::part(textarea-container):focus-within,
    :host([help-text-type='priority'])::part(textarea-container),
    :host([help-text-type='priority'])::part(textarea-container):focus-within {
      --mdc-textarea-border-color: var(--mdc-help-text-color);
    }

    :host([disabled])::part(character-counter) {
      color: var(--mds-color-theme-text-primary-disabled);
    }

    :host([disabled])::part(textarea),
    :host([disabled]) textarea::placeholder {
      color: var(--mdc-input-disabled-text-color);
    }

    :host([disabled])::part(textarea-container),
    :host([readonly])::part(textarea-container) {
      --mdc-textarea-border-color: var(--mds-color-theme-outline-primary-disabled);
      --mdc-textarea-container-background-color: var(--mds-color-theme-background-input-disabled);
    }

    .hidden {
      opacity: 0;
      pointer-events: none;
    }
  `,...b(!0)];var a=function(h,t,i,c){var l=arguments.length,n=l<3?t:c===null?c=Object.getOwnPropertyDescriptor(t,i):c,d;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(h,t,i,c);else for(var m=h.length-1;m>=0;m--)(d=h[m])&&(n=(l<3?d(n):l>3?d(t,i,n):d(t,i))||n);return l>3&&n&&Object.defineProperty(t,i,n),n},r=function(h,t){if(typeof Reflect=="object"&&typeof Reflect.metadata=="function")return Reflect.metadata(h,t)};class e extends $(L(f(g))){constructor(){super(...arguments),this.rows=u.ROWS,this.cols=u.COLS,this.wrap=F.SOFT,this.autocapitalize=S.OFF,this.autocomplete=R.OFF,this.characterLimitExceedingFired=!1}get textarea(){return this.inputElement}connectedCallback(){var t;super.connectedCallback(),this.value=((t=this.textContent)===null||t===void 0?void 0:t.trim())||this.value,this.updateComplete.then(()=>{this.textarea&&(this.textarea.checkValidity(),this.setTextareaValidity(),this.internals.setFormValue(this.textarea.value))}).catch(i=>{this.onerror&&this.onerror(i)})}firstUpdated(t){this.inputElement&&this.autoFocusOnMount&&(this.elementToAutoFocus=this.inputElement),super.firstUpdated(t)}setTextareaValidity(){this.required&&this.validationMessage&&this.value===""?this.textarea.setCustomValidity(this.validationMessage):this.maxCharacterLimit&&this.value.length>this.maxCharacterLimit&&this.helpTextType===T.ERROR&&this.helpText?this.textarea.setCustomValidity(this.helpText):this.textarea.setCustomValidity(""),this.setValidity()}formResetCallback(){this.value="",this.requestUpdate()}formStateRestoreCallback(t){this.value=t}handleValueChange(){this.updateComplete.then(()=>{this.setTextareaValidity()}).catch(t=>{this.onerror&&this.onerror(t)})}updated(t){super.updated(t),t.has("value")&&(this.handleValueChange(),this.handleCharacterOverflowStateChange())}attributeChangedCallback(t,i,c){super.attributeChangedCallback(t,i,c),["maxlength","minlength","required"].includes(t)&&this.updateComplete.then(()=>{this.setTextareaValidity()}).catch(n=>{this.onerror&&this.onerror(n)})}dispatchCharacterOverflowStateChangeEvent(){this.dispatchEvent(new CustomEvent("limitexceeded",{detail:{currentCharacterCount:this.value.length,maxCharacterLimit:this.maxCharacterLimit,value:this.value},bubbles:!0,composed:!0}))}handleCharacterOverflowStateChange(){this.maxCharacterLimit&&(this.value.length>this.maxCharacterLimit&&!this.characterLimitExceedingFired?(this.dispatchCharacterOverflowStateChangeEvent(),this.characterLimitExceedingFired=!0):this.value.length<=this.maxCharacterLimit&&this.characterLimitExceedingFired&&(this.dispatchCharacterOverflowStateChangeEvent(),this.characterLimitExceedingFired=!1))}updateValue(){this.value=this.textarea.value,this.internals.setFormValue(this.textarea.value),this.announceMaxLengthWarning()}announceMaxLengthWarning(){this.ariaLiveAnnouncer="",!(!this.maxCharacterLimit||this.value.length===0)&&(this.helpText&&this.value.length>this.maxCharacterLimit?this.updateComplete.then(()=>{this.ariaLiveAnnouncer=this.helpText}).catch(()=>{}):this.characterLimitAnnouncement&&this.value.length<=this.maxCharacterLimit&&(this.ariaLiveAnnouncer=this.characterLimitAnnouncement.replace("%{number-of-characters}",this.value.length.toString()).replace("%{max-character-limit}",this.maxCharacterLimit.toString())))}onChange(t){this.updateValue();const i=t.constructor;this.dispatchEvent(new i(t.type,t))}renderCharacterCounter(){return this.maxCharacterLimit?p`
      <mdc-text part="character-counter" tagname="span" type=${u.CHARACTER_COUNTER_TYPE}>
        ${this.value.length}/${this.maxCharacterLimit}
      </mdc-text>
    `:x}renderTextareaFooter(){return!this.helpText&&!this.maxCharacterLimit?x:p` <div part="textarea-footer">${this.renderHelperText()} ${this.renderCharacterCounter()}</div> `}render(){var t;return p`
      ${this.renderLabel()}
      <div class="mdc-focus-ring" part="textarea-container">
        <textarea
          aria-label="${(t=this.dataAriaLabel)!==null&&t!==void 0?t:""}"
          part="textarea"
          id="${this.inputId}"
          name="${this.name}"
          .value="${this.value}"
          ?disabled="${this.disabled}"
          ?readonly="${this.readonly}"
          ?required="${this.required}"
          placeholder=${s(this.placeholder)}
          rows=${s(this.rows)}
          cols=${s(this.cols)}
          wrap=${s(this.wrap)}
          autocapitalize=${this.autocapitalize}
          autocomplete=${this.autocomplete}
          minlength=${s(this.minlength)}
          maxlength=${s(this.maxlength)}
          dirname=${s(this.dirname)}
          @input=${this.updateValue}
          @change=${this.onChange}
          aria-describedby="${s(this.helpText?E.HELPER_TEXT_ID:"")}"
          aria-invalid="${this.helpTextType==="error"?"true":"false"}"
        ></textarea>
        <mdc-screenreaderannouncer
          identity="${this.inputId}"
          announcement="${s(this.ariaLiveAnnouncer)}"
          data-aria-live="polite"
        ></mdc-screenreaderannouncer>
      </div>
      ${this.renderTextareaFooter()}
    `}}e.styles=[...g.styles,..._];a([o({type:String}),r("design:type",String)],e.prototype,"placeholder",void 0);a([o({type:Number}),r("design:type",Number)],e.prototype,"rows",void 0);a([o({type:Number}),r("design:type",Number)],e.prototype,"cols",void 0);a([o({type:String}),r("design:type",String)],e.prototype,"wrap",void 0);a([o({type:String}),r("design:type",String)],e.prototype,"autocapitalize",void 0);a([o({type:String}),r("design:type",String)],e.prototype,"autocomplete",void 0);a([o({type:String}),r("design:type",String)],e.prototype,"dirname",void 0);a([o({type:Number}),r("design:type",Number)],e.prototype,"maxlength",void 0);a([o({type:Number}),r("design:type",Number)],e.prototype,"minlength",void 0);a([o({type:Number,attribute:"max-character-limit"}),r("design:type",Number)],e.prototype,"maxCharacterLimit",void 0);a([o({type:String,attribute:"character-limit-announcement"}),r("design:type",String)],e.prototype,"characterLimitAnnouncement",void 0);a([A("textarea"),r("design:type",HTMLTextAreaElement)],e.prototype,"inputElement",void 0);a([C(),r("design:type",String)],e.prototype,"ariaLiveAnnouncer",void 0);e.register(w);const H=Object.freeze(Object.defineProperty({__proto__:null,default:e},Symbol.toStringTag,{value:"Module"}));export{H as i};
