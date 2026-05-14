import{u as P,n as d,i as j,x as E,C as D}from"./index.D0Zvpmxg.js";import{r as N,h as $,a as M}from"./UpdateIcon.astro_astro_type_script_index_0_lang.YrA0fBJC.js";import{D as K}from"./DisabledMixin.CpXH2HBL.js";const F={ALERTDIALOG:"alertdialog",BUTTON:"button",CHECKBOX:"checkbox",DIALOG:"dialog"},Y={32:32},R={BUTTON:"button",SUBMIT:"submit",RESET:"reset"},T={SIZE:Y[32],TYPE:R.BUTTON,ROLE:F.BUTTON,ARIA_STATE_KEY:"aria-pressed"},it=P.constructTagName("button"),S={PRIMARY:"primary",SECONDARY:"secondary",TERTIARY:"tertiary"},O={40:40,32:32,28:28,24:24},w={64:64,52:52,20:20,...O},U={POSITIVE:"positive",NEGATIVE:"negative",ACCENT:"accent",PROMOTIONAL:"promotional",DEFAULT:"default"},g={PILL:"pill",ICON:"icon",PILL_WITH_ICON:"pill-with-icon"},u={VARIANT:S.PRIMARY,SIZE:O[32],COLOR:U.DEFAULT,TYPE_INTERNAL:g.ICON,INVERTED:!1};var f=function(i,t,r,o){var n=arguments.length,e=n<3?t:o===null?o=Object.getOwnPropertyDescriptor(t,r):o,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")e=Reflect.decorate(i,t,r,o);else for(var s=i.length-1;s>=0;s--)(a=i[s])&&(e=(n<3?a(e):n>3?a(t,r,e):a(t,r))||e);return n>3&&e&&Object.defineProperty(t,r,e),e},y=function(i,t){if(typeof Reflect=="object"&&typeof Reflect.metadata=="function")return Reflect.metadata(i,t)};const V=i=>{class t extends i{constructor(){super(...arguments),this.variant=u.VARIANT,this.color=u.COLOR,this.typeInternal=u.TYPE_INTERNAL}setVariant(o){this.setAttribute("variant",Object.values(S).includes(o)?o:u.VARIANT)}setColor(o){!Object.values(U).includes(o)||this.variant===S.TERTIARY?this.setAttribute("color",`${u.COLOR}`):this.setAttribute("color",o)}setSize(o){const e=this.typeInternal===g.ICON?Object.values(w).includes(o)&&!(o===w[20]&&this.variant!==S.TERTIARY):Object.values(O).includes(o);this.setAttribute("size",e?`${o}`:`${u.SIZE}`)}inferButtonType(){var o,n,e,a,s,_;const z=(n=(o=this.shadowRoot)===null||o===void 0?void 0:o.querySelector("slot:not([name])"))===null||n===void 0?void 0:n.assignedNodes().filter(m=>{var l;return m.nodeType!==Node.TEXT_NODE||((l=m.textContent)===null||l===void 0?void 0:l.trim())}).length,A=(a=(e=this.shadowRoot)===null||e===void 0?void 0:e.querySelector('slot[name="prefix"]'))===null||a===void 0?void 0:a.assignedNodes().filter(m=>{var l;return m.nodeType!==Node.TEXT_NODE||((l=m.textContent)===null||l===void 0?void 0:l.trim())}).length,k=this.prefixIcon||A&&A>0,C=(_=(s=this.shadowRoot)===null||s===void 0?void 0:s.querySelector('slot[name="postfix"]'))===null||_===void 0?void 0:_.assignedNodes().filter(m=>{var l;return m.nodeType!==Node.TEXT_NODE||((l=m.textContent)===null||l===void 0?void 0:l.trim())}).length,L=this.postfixIcon||C&&C>0;z&&(k||L)?(this.typeInternal=g.PILL_WITH_ICON,this.setAttribute("data-btn-type","pill-with-icon")):!z&&(k||L)?(this.typeInternal=g.ICON,this.setAttribute("data-btn-type","icon")):(this.typeInternal=g.PILL,this.setAttribute("data-btn-type","pill"))}}return f([d({type:String,attribute:"prefix-icon",reflect:!0}),y("design:type",String)],t.prototype,"prefixIcon",void 0),f([d({type:String,attribute:"postfix-icon",reflect:!0}),y("design:type",String)],t.prototype,"postfixIcon",void 0),f([d({type:String}),y("design:type",String)],t.prototype,"variant",void 0),f([d({type:String}),y("design:type",String)],t.prototype,"color",void 0),f([N(),y("design:type",String)],t.prototype,"typeInternal",void 0),t},b={ENTER:"Enter",SPACE:" "};var Z=function(i,t,r,o){var n=arguments.length,e=n<3?t:o===null?o=Object.getOwnPropertyDescriptor(t,r):o,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")e=Reflect.decorate(i,t,r,o);else for(var s=i.length-1;s>=0;s--)(a=i[s])&&(e=(n<3?a(e):n>3?a(t,r,e):a(t,r))||e);return n>3&&e&&Object.defineProperty(t,r,e),e},q=function(i,t){if(typeof Reflect=="object"&&typeof Reflect.metadata=="function")return Reflect.metadata(i,t)};const G=i=>{class t extends i{constructor(){super(...arguments),this.elementToAutoFocus=null,this.autoFocusOnMount=!1}async firstUpdated(o){super.firstUpdated(o),this.autoFocusOnMount&&(await this.updateComplete,(this.elementToAutoFocus||this).focus())}}return Z([d({type:Boolean,reflect:!0,attribute:"auto-focus-on-mount"}),q("design:type",Boolean)],t.prototype,"autoFocusOnMount",void 0),t};var W=function(i,t,r,o){var n=arguments.length,e=n<3?t:o===null?o=Object.getOwnPropertyDescriptor(t,r):o,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")e=Reflect.decorate(i,t,r,o);else for(var s=i.length-1;s>=0;s--)(a=i[s])&&(e=(n<3?a(e):n>3?a(t,r,e):a(t,r))||e);return n>3&&e&&Object.defineProperty(t,r,e),e},X=function(i,t){if(typeof Reflect=="object"&&typeof Reflect.metadata=="function")return Reflect.metadata(i,t)};const H=i=>{class t extends i{constructor(){super(...arguments),this.tabIndex=0}}return W([d({reflect:!0,type:Number}),X("design:type",Object)],t.prototype,"tabIndex",void 0),t},J=[$,j`
    :host {
      --mdc-button-height: unset;
      --mdc-button-background: transparent;
      --mdc-button-border-color: transparent;
      --mdc-button-text-color: unset;

      border: 0.0625rem solid var(--mdc-button-border-color);
      cursor: pointer;
      user-select: none;

      background-color: var(--mdc-button-background);
      color: var(--mdc-button-text-color);
      font-size: var(--mds-font-apps-body-midsize-regular-font-size);
      height: var(--mdc-button-height);
      outline: none;
    }

    :host([disabled]),
    :host([soft-disabled]) {
      --mdc-button-background: var(--mds-color-theme-text-primary-disabled);
    }
    :host([size='124']) {
      --mdc-button-height: 7.75rem;
    }
    :host([size='88']) {
      --mdc-button-height: 5.5rem;
    }
    :host([size='72']) {
      --mdc-button-height: 4.5rem;
    }
    :host([size='64']) {
      --mdc-button-height: 4rem;
    }
    :host([size='52']) {
      --mdc-button-height: 3.25rem;
    }
    :host([size='40']) {
      --mdc-button-height: 2.5rem;
    }
    :host([size='32']) {
      --mdc-button-height: 2rem;
    }
    :host([size='28']) {
      --mdc-button-height: 1.75rem;
      font-size: var(--mds-font-size-body-midsize);
    }
    :host([size='24']) {
      --mdc-button-height: 1.5rem;
    }
    :host([size='20']) {
      --mdc-button-height: 1.25rem;
    }
  `,...M()];var h=function(i,t,r,o){var n=arguments.length,e=n<3?t:o===null?o=Object.getOwnPropertyDescriptor(t,r):o,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")e=Reflect.decorate(i,t,r,o);else for(var s=i.length-1;s>=0;s--)(a=i[s])&&(e=(n<3?a(e):n>3?a(t,r,e):a(t,r))||e);return n>3&&e&&Object.defineProperty(t,r,e),e},p=function(i,t){if(typeof Reflect=="object"&&typeof Reflect.metadata=="function")return Reflect.metadata(i,t)};class c extends G(H(K(D))){get form(){return this.internals.form}constructor(){super(),this.size=T.SIZE,this.role=T.ROLE,this.type=T.TYPE,this.prevTabindex=0,this.internals=this.attachInternals(),this.addEventListener("click",this.executeAction.bind(this)),this.addEventListener("keydown",this.handleKeyDown.bind(this)),this.addEventListener("keyup",this.handleKeyUp.bind(this)),this.addEventListener("blur",this.handleBlur.bind(this))}update(t){super.update(t),t.has("disabled")&&this.setDisabled(this,this.disabled),t.has("softDisabled")&&this.setSoftDisabled(this,this.softDisabled),t.has("active")&&(this.active!==void 0&&(this.ariaStateKey=this.ariaStateKey||T.ARIA_STATE_KEY),this.setActive(this,this.active))}executeAction(){this.type===R.SUBMIT&&this.form&&this.form.requestSubmit(),this.type===R.RESET&&this.form&&this.form.reset()}setActive(t,r){this.ariaStateKey&&this.ariaStateKey.split(",").filter(n=>n.trim().startsWith("aria-")).forEach(n=>{r===!0?t.setAttribute(n.trim(),"true"):r===!1?t.setAttribute(n.trim(),"false"):t.removeAttribute(n.trim())})}setSoftDisabled(t,r){r?t.setAttribute("aria-disabled","true"):t.removeAttribute("aria-disabled")}setDisabled(t,r){r?(t.setAttribute("aria-disabled","true"),this.prevTabindex=this.tabIndex,this.tabIndex=-1):(this.tabIndex===-1&&(this.tabIndex=this.prevTabindex),t.removeAttribute("aria-disabled"))}triggerClickEvent(){const t=new MouseEvent("click",{bubbles:!0,cancelable:!0,composed:!0,view:window});this.dispatchEvent(t)}handleBlur(){this.classList.contains("pressed")&&this.classList.remove("pressed")}handleKeyDown(t){[b.ENTER,b.SPACE].includes(t.key)&&(this.classList.add("pressed"),t.key===b.ENTER&&this.triggerClickEvent(),t.preventDefault())}handleKeyUp(t){[b.ENTER,b.SPACE].includes(t.key)&&(this.classList.remove("pressed"),t.key===b.SPACE&&this.triggerClickEvent())}render(){return E` <slot></slot> `}}c.formAssociated=!0;c.styles=[...D.styles,...J];h([d({type:Boolean,reflect:!0}),p("design:type",Boolean)],c.prototype,"active",void 0);h([d({type:Boolean,attribute:"soft-disabled",reflect:!0}),p("design:type",Boolean)],c.prototype,"softDisabled",void 0);h([d({type:Number,reflect:!0}),p("design:type",Number)],c.prototype,"size",void 0);h([d({type:String,reflect:!0}),p("design:type",String)],c.prototype,"role",void 0);h([d({type:String,reflect:!0}),p("design:type",String)],c.prototype,"ariaStateKey",void 0);h([d({reflect:!0}),p("design:type",String)],c.prototype,"type",void 0);h([d({type:String,reflect:!0}),p("design:type",String)],c.prototype,"name",void 0);h([d({type:String,reflect:!0}),p("design:type",String)],c.prototype,"value",void 0);const Q=j`
  :host {
    --mdc-button-prefix-icon-size: 1rem;
    --mdc-button-postfix-icon-size: 1rem;
    --mdc-button-line-height: var(--mds-font-lineheight-body-large);

    background: var(
      --mdc-button-background
    ); /* Using background instead of background-color since gradients are not supported in background-color */
    border-color: var(--mdc-button-border-color);
    border-radius: 1.25rem;
    color: var(--mdc-button-text-color);
    font-weight: var(--mds-font-apps-body-large-medium-font-weight);
    outline: none;
    line-height: var(--mdc-button-line-height);
  }

  :host([size='64']) {
    --mdc-button-prefix-icon-size: 2rem;
    --mdc-button-postfix-icon-size: 2rem;
  }

  :host([size='52']) {
    --mdc-button-prefix-icon-size: 1.75rem;
    --mdc-button-postfix-icon-size: 1.75rem;
  }

  :host([size='40']) {
    --mdc-button-prefix-icon-size: 1.25rem;
    --mdc-button-postfix-icon-size: 1.25rem;
  }

  /* Apply icon size for prefix and postfix icons */
  :host::part(prefix-icon) {
    --mdc-icon-size: var(--mdc-button-prefix-icon-size);
  }

  :host::part(postfix-icon) {
    --mdc-icon-size: var(--mdc-button-postfix-icon-size);
  }

  :host([active]) {
    font-weight: var(--mds-font-apps-body-large-bold-font-weight);
  }

  :host([active][color='default']:not([variant='primary'])) {
    font-weight: var(--mds-font-apps-body-large-bold-font-weight);
    --mdc-button-background: var(--mds-color-theme-button-secondary-active-normal);
  }
  :host([active][color='default']:not([variant='primary']):hover) {
    font-weight: var(--mds-font-apps-body-large-bold-font-weight);
    --mdc-button-background: var(--mds-color-theme-button-secondary-active-hover);
  }
  :host([active][color='default']:not([variant='primary']):active),
  :host([active][color='default']:not([variant='primary']).pressed) {
    font-weight: var(--mds-font-apps-body-large-bold-font-weight);
    --mdc-button-background: var(--mds-color-theme-button-secondary-active-pressed);
  }
  :host([active][color='default']:not([variant='primary'])[disabled]),
  :host([active][color='default']:not([variant='primary'])[soft-disabled]) {
    font-weight: var(--mds-font-apps-body-large-bold-font-weight);
    --mdc-button-background: var(--mds-color-theme-button-secondary-active-disabled);
  }

  :host([variant='primary']) {
    --mdc-button-background: var(--mds-color-theme-button-primary-normal);
    --mdc-button-text-color: var(--mds-color-theme-inverted-text-primary-normal);
  }
  :host([variant='primary']:hover) {
    --mdc-button-background: var(--mds-color-theme-button-primary-hover);
  }
  :host([variant='primary']:active),
  :host([variant='primary'].pressed) {
    --mdc-button-background: var(--mds-color-theme-button-primary-pressed);
  }

  :host([variant='secondary']) {
    --mdc-button-text-color: var(--mds-color-theme-text-primary-normal);
    --mdc-button-border-color: var(--mds-color-theme-outline-button-normal);
  }
  :host([variant='secondary']:hover) {
    --mdc-button-background: var(--mds-color-theme-button-secondary-hover);
  }
  :host([variant='secondary']:active),
  :host([variant='secondary'].pressed) {
    --mdc-button-background: var(--mds-color-theme-button-secondary-pressed);
  }

  :host([variant='tertiary']) {
    --mdc-button-border-color: transparent;
    --mdc-button-text-color: var(--mds-color-theme-text-primary-normal);
  }
  :host([variant='tertiary']:hover) {
    --mdc-button-background: var(--mds-color-theme-button-secondary-hover);
  }
  :host([variant='tertiary']:active),
  :host([variant='tertiary'].pressed) {
    --mdc-button-background: var(--mds-color-theme-button-secondary-pressed);
  }

  :host([size='64'][data-btn-type='icon']),
  :host([size='52'][data-btn-type='icon']),
  :host([size='40'][data-btn-type='icon']),
  :host([size='32'][data-btn-type='icon']),
  :host([size='28'][data-btn-type='icon']),
  :host([size='24'][data-btn-type='icon']) {
    border-radius: 6.25rem;
    aspect-ratio: 1;
    padding: unset;
  }
  :host([size='40']) {
    font-size: var(--mds-font-size-body-large);
    padding: 0 1rem;
    gap: 0.5rem;
  }
  :host([size='32']) {
    font-size: var(--mds-font-size-body-large);
    padding: 0 0.75rem;
    gap: 0.375rem;
  }
  :host([size='28']) {
    font-size: var(--mds-font-size-body-midsize);
    line-height: var(--mds-font-lineheight-body-midsize);
    padding: 0 0.75rem;
    gap: 0.375rem;
  }
  :host([size='24']) {
    font-size: var(--mds-font-size-body-small);
    line-height: var(--mds-font-lineheight-body-small);
    padding: 0 0.625rem;
    gap: 0.25rem;
  }
  :host([size='20']) {
    padding: 0.0625rem;
    aspect-ratio: 1;
  }

  :host([color='accent'][variant='primary']) {
    --mdc-button-text-color: var(--mds-color-theme-common-text-primary-normal);
    --mdc-button-background: var(--mds-color-theme-button-accent-normal);
  }
  :host([color='accent'][variant='primary']:hover) {
    --mdc-button-background: var(--mds-color-theme-button-accent-hover);
  }
  :host([color='accent'][variant='primary']:active),
  :host([color='accent'][variant='primary'].pressed) {
    --mdc-button-background: var(--mds-color-theme-button-accent-pressed);
  }

  :host([color='accent'][variant='secondary']) {
    --mdc-button-text-color: var(--mds-color-theme-text-accent-normal);
    --mdc-button-border-color: var(--mds-color-theme-outline-theme-normal);
  }
  :host([color='accent'][variant='secondary']:hover) {
    --mdc-button-background: var(--mds-color-theme-button-secondary-hover);
  }
  :host([color='accent'][variant='secondary']:active),
  :host([color='accent'][variant='secondary'].pressed) {
    --mdc-button-background: var(--mds-color-theme-button-secondary-pressed);
  }

  :host([color='positive'][variant='primary']) {
    --mdc-button-text-color: var(--mds-color-theme-common-text-primary-normal);
    --mdc-button-background: var(--mds-color-theme-button-join-normal);
  }
  :host([color='positive'][variant='primary']:hover) {
    --mdc-button-background: var(--mds-color-theme-button-join-hover);
  }
  :host([color='positive'][variant='primary']:active),
  :host([color='positive'][variant='primary'].pressed) {
    --mdc-button-background: var(--mds-color-theme-button-join-pressed);
  }

  :host([color='positive'][variant='secondary']) {
    --mdc-button-text-color: var(--mds-color-theme-text-success-normal);
    --mdc-button-border-color: var(--mds-color-theme-outline-join-normal);
  }
  :host([color='positive'][variant='secondary']:hover) {
    --mdc-button-background: var(--mds-color-theme-button-secondary-hover);
  }
  :host([color='positive'][variant='secondary']:active),
  :host([color='positive'][variant='secondary'].pressed) {
    --mdc-button-background: var(--mds-color-theme-button-secondary-pressed);
  }

  :host([color='negative'][variant='primary']) {
    --mdc-button-text-color: var(--mds-color-theme-common-text-primary-normal);
    --mdc-button-background: var(--mds-color-theme-button-cancel-normal);
  }
  :host([color='negative'][variant='primary']:hover) {
    --mdc-button-background: var(--mds-color-theme-button-cancel-hover);
  }
  :host([color='negative'][variant='primary']:active),
  :host([color='negative'][variant='primary'].pressed) {
    --mdc-button-background: var(--mds-color-theme-button-cancel-pressed);
  }

  :host([color='negative'][variant='secondary']) {
    --mdc-button-text-color: var(--mds-color-theme-text-error-normal);
    --mdc-button-border-color: var(--mds-color-theme-outline-cancel-normal);
  }
  :host([color='negative'][variant='secondary']:hover) {
    --mdc-button-background: var(--mds-color-theme-button-secondary-hover);
  }
  :host([color='negative'][variant='secondary']:active),
  :host([color='negative'][variant='secondary'].pressed) {
    --mdc-button-background: var(--mds-color-theme-button-secondary-pressed);
  }

  :host([color='promotional'][variant='primary']) {
    --mdc-button-text-color: var(--mds-color-theme-common-text-primary-normal);
    --mdc-button-background: var(--mds-color-theme-common-button-promotion-normal);
  }
  :host([color='promotional'][variant='primary']:hover) {
    --mdc-button-background: var(--mds-color-theme-common-button-promotion-hover);
  }
  :host([color='promotional'][variant='primary']:active),
  :host([color='promotional'][variant='primary'].pressed) {
    --mdc-button-background: var(--mds-color-theme-common-button-promotion-active);
  }

  :host([color='promotional'][variant='secondary']) {
    --mdc-button-text-color: var(--mds-color-theme-text-primary-normal);
    --mdc-button-border-color: var(--mds-color-theme-outline-promotion-normal);
  }
  :host([color='promotional'][variant='secondary']:hover) {
    --mdc-button-background: var(--mds-color-theme-button-secondary-hover);
  }
  :host([color='promotional'][variant='secondary']:active),
  :host([color='promotional'][variant='secondary'].pressed) {
    --mdc-button-background: var(--mds-color-theme-button-secondary-pressed);
  }

  :host([inverted][variant='primary'][color='default']) {
    --mdc-button-text-color: var(--mds-color-theme-text-primary-normal);
    --mdc-button-background: var(--mds-color-theme-inverted-button-primary-normal);
  }

  :host([inverted][variant='primary'][color='default']:hover) {
    --mdc-button-background: var(--mds-color-theme-inverted-button-primary-hover);
  }

  :host([inverted][variant='primary'][color='default']:active),
  :host([inverted][variant='primary'][color='default'].pressed) {
    --mdc-button-background: var(--mds-color-theme-inverted-button-primary-pressed);
  }
  :host([inverted][variant='primary'][color='default'][disabled]),
  :host([inverted][variant='primary'][color='default'][soft-disabled]) {
    --mdc-button-background: var(--mds-color-theme-inverted-button-primary-disabled);
    --mdc-button-text-color: var(--mds-color-theme-inverted-text-primary-disabled);
    cursor: auto;
  }

  :host([variant='primary'][disabled]),
  :host([variant='primary'][soft-disabled]) {
    --mdc-button-background: var(--mds-color-theme-button-primary-disabled);
    --mdc-button-text-color: var(--mds-color-theme-text-primary-disabled);
    cursor: auto;
  }
  :host([variant='secondary'][disabled]),
  :host([variant='secondary'][soft-disabled]) {
    --mdc-button-text-color: var(--mds-color-theme-text-primary-disabled);
    --mdc-button-border-color: var(--mds-color-theme-outline-primary-disabled);
    --mdc-button-background: var(--mds-color-theme-button-secondary-disabled);
    cursor: auto;
  }
  :host([variant='tertiary'][disabled]),
  :host([variant='tertiary'][soft-disabled]) {
    --mdc-button-text-color: var(--mds-color-theme-text-primary-disabled);
    --mdc-button-background: var(--mds-color-theme-button-secondary-disabled);
    cursor: auto;
  }

  :host([data-btn-type='pill'])::part(button-text),
  :host([data-btn-type='pill-with-icon'])::part(button-text) {
    display: block;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  :host::part(prefix-icon),
  :host::part(postfix-icon) {
    flex-shrink: 0;
  }
`,tt=[Q],B=i=>{const t=i.split("-"),r=["bold","filled","regular","light"];return t.filter(o=>!r.includes(o)).join("-")};var x=function(i,t,r,o){var n=arguments.length,e=n<3?t:o===null?o=Object.getOwnPropertyDescriptor(t,r):o,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")e=Reflect.decorate(i,t,r,o);else for(var s=i.length-1;s>=0;s--)(a=i[s])&&(e=(n<3?a(e):n>3?a(t,r,e):a(t,r))||e);return n>3&&e&&Object.defineProperty(t,r,e),e},I=function(i,t){if(typeof Reflect=="object"&&typeof Reflect.metadata=="function")return Reflect.metadata(i,t)};class v extends V(c){constructor(){super(...arguments),this.size=u.SIZE,this.inverted=u.INVERTED,this.role=F.BUTTON}update(t){super.update(t),t.has("active")&&this.inferFilledIconName(this.active),t.has("size")&&this.setSize(this.size),t.has("variant")&&(this.setVariant(this.variant),this.setSize(this.size)),t.has("color")&&this.setColor(this.color),t.has("typeInternal")&&this.setSize(this.size),(t.has("prefixIcon")||t.has("postfixIcon"))&&(this.inferFilledIconName(this.active),this.inferButtonType())}inferFilledIconName(t){t?(this.prefixIcon&&(this.prefixFilledIconName=`${B(this.prefixIcon)}-filled`),this.postfixIcon&&(this.postfixFilledIconName=`${B(this.postfixIcon)}-filled`)):(this.prefixFilledIconName=this.prefixIcon,this.postfixFilledIconName=this.postfixIcon)}render(){return E`
      <slot name="prefix" part="prefix">
        ${this.prefixFilledIconName?E` <mdc-icon
              name="${this.prefixFilledIconName}"
              part="prefix-icon"
              length-unit="rem"
            ></mdc-icon>`:""}
      </slot>
      <slot @slotchange=${this.inferButtonType} part="button-text"></slot>
      <slot name="postfix" part="postfix">
        ${this.postfixFilledIconName?E` <mdc-icon
              name="${this.postfixFilledIconName}"
              part="postfix-icon"
              length-unit="rem"
            ></mdc-icon>`:""}
      </slot>
    `}}v.styles=[...c.styles,...tt];x([d({type:Number}),I("design:type",Number)],v.prototype,"size",void 0);x([d({type:Boolean,reflect:!0}),I("design:type",Boolean)],v.prototype,"inverted",void 0);x([d({type:String,reflect:!0}),I("design:type",String)],v.prototype,"role",void 0);x([N(),I("design:type",String)],v.prototype,"prefixFilledIconName",void 0);x([N(),I("design:type",String)],v.prototype,"postfixFilledIconName",void 0);export{G as A,S as B,u as D,w as I,b as K,F as R,it as T,v as a,U as b,V as c};
