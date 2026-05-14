import{_ as S}from"./preload-helper.BlTxHScW.js";import{n as m,s as E,i as f,u as I,C as _,x as z}from"./index.D0Zvpmxg.js";import{I as L}from"./iconprovider.component._BN-GUAa.js";/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function p(o){return m({...o,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class F{constructor(t,e,i,r){if(this.subscribe=!1,this.provided=!1,this.value=void 0,this.t=(n,s)=>{this.unsubscribe&&(this.unsubscribe!==s&&(this.provided=!1,this.unsubscribe()),this.subscribe||this.unsubscribe()),this.value=n,this.host.requestUpdate(),this.provided&&!this.subscribe||(this.provided=!0,this.callback&&this.callback(n,s)),this.unsubscribe=s},this.host=t,e.context!==void 0){const n=e;this.context=n.context,this.callback=n.callback,this.subscribe=n.subscribe??!1}else this.context=e,this.callback=i,this.subscribe=r??!1;this.host.addController(this)}hostConnected(){this.dispatchRequest()}hostDisconnected(){this.unsubscribe&&(this.unsubscribe(),this.unsubscribe=void 0)}dispatchRequest(){this.host.dispatchEvent(new E(this.context,this.host,this.t,this.subscribe))}}const A=f`
  :host {
    align-items: center;
    display: flex;
    height: fit-content;
    justify-content: center;
    width: fit-content;
  }
`,y=f`
  :host {
    --mdc-focus-ring-inner-color: var(--mds-color-theme-focus-default-0);
    --mdc-focus-ring-middle-color: var(--mds-color-theme-focus-default-1);
    --mdc-focus-ring-outer-color: var(--mds-color-theme-focus-default-2);

    --mdc-focus-ring-inner-width: 0.125rem;
    --mdc-focus-ring-middle-width: calc(2 * var(--mdc-focus-ring-inner-width));
    --mdc-focus-ring-outer-width: calc(0.0625rem + var(--mdc-focus-ring-middle-width));

    --mdc-focus-ring-middle-offset: var(--mdc-focus-ring-inner-width);
    --mdc-focus-ring-outer-offset: calc(var(--mdc-focus-ring-inner-width) + var(--mdc-focus-ring-middle-width));
  }
`,w=f`0 0 0 var(--mdc-focus-ring-inner-width) var(--mdc-focus-ring-inner-color),
    0 0 0 var(--mdc-focus-ring-middle-width) var(--mdc-focus-ring-middle-color),
    0 0 0 var(--mdc-focus-ring-outer-width) var(--mdc-focus-ring-outer-color)
  `,P=(o=!1)=>o?[y,f`
        .mdc-focus-ring:focus-visible {
          outline: none;
        }
        :host([disabled]) .mdc-focus-ring:focus {
          box-shadow: none;
        }
        /* Add focus ring to parent when child is focused. The parent element must have class name mdc-focus-ring */
        .mdc-focus-ring:focus-within {
          position: relative;
          box-shadow: ${w};
        }
        /* Remove focus ring from parent when children has its own focus ring.
            The child element must have class name own-focus-ring */
        .mdc-focus-ring:has(.own-focus-ring:focus-visible) {
          box-shadow: none;
        }

        /* High Contrast Mode */
        @media (forced-colors: active) {
          .mdc-focus-ring:focus-within {
            outline: 0.125rem solid var(--mds-color-theme-focus-default-0);
          }
        }
      `]:[y,f`
      :host([disabled]:focus) {
        box-shadow: none;
      }
      :host(:focus-visible) {
        outline: none;
        position: relative;
        box-shadow: ${w};
      }
      /* High Contrast Mode */
      @media (forced-colors: active) {
        :host(:focus-visible) {
          outline: 0.125rem solid var(--mds-color-theme-focus-default-0);
        }
      }
    `],U=o=>{const{host:t,context:e,subscribe:i}=o;return new F(t,{context:e,subscribe:i??!0})},R={consume:U},$=[A,f`
    :host {
      --mdc-icon-fill-color: currentColor;
      --mdc-icon-size: var(--computed-icon-size);
      --mdc-icon-border-radius: 0.25rem;

      height: var(--mdc-icon-size);
      width: var(--mdc-icon-size);
      border-radius: var(--mdc-icon-border-radius);
    }
    :host::part(icon) {
      height: 100%;
      width: 100%;
      fill: var(--mdc-icon-fill-color);
    }
  `,...P()],v={},j=async o=>(v[o]===void 0&&(v[o]=new Map),{async set(t,e){v[o].set(t.url,await e.text())},async get(t){return v[o].get(t.url)},async delete(t){v[o].delete(t.url)}}),D=async o=>{const t=await caches.open(o);return{set:async(e,i)=>{await t.put(e,i)},get:async e=>{const i=await t.match(e);return i?.text()},delete:async e=>{await t.delete(e)}}},M=async(o,t)=>t==="in-memory-cache"?j(o):D(o),x=async o=>fetch(o).then(t=>{if(!t.ok)throw new Error("There was a problem while fetching the icon!");return t}),O=async({url:o,name:t,fileExtension:e,cacheStrategy:i,cacheName:r,renewSignal:n})=>{const s=n(),c=new Request(`${o}/${t}.${e}`,{signal:s});return!r||!i||!["in-memory-cache","web-cache-api"].includes(i)?x(c).then(a=>a.text()):M(r,i).then(a=>a.get(c).then(h=>h||x(c.clone()).then(b=>{var g;return b.status<400&&b.headers.has("content-type")?(g=a.set)===null||g===void 0?void 0:g.call(a,c,b.clone()).then(()=>b.text()):b.text()})).catch(h=>{throw new Error(`Error in caching the Icon ${t}, ${h}`)}))},T=I.constructTagName("icon"),C={NAME:void 0,SIZE:1};var l=function(o,t,e,i){var r=arguments.length,n=r<3?t:i===null?i=Object.getOwnPropertyDescriptor(t,e):i,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(o,t,e,i);else for(var c=o.length-1;c>=0;c--)(s=o[c])&&(n=(r<3?s(n):r>3?s(t,e,n):s(t,e))||n);return r>3&&n&&Object.defineProperty(t,e,n),n},u=function(o,t){if(typeof Reflect=="object"&&typeof Reflect.metadata=="function")return Reflect.metadata(o,t)};class d extends _{constructor(){super(),this.name=C.NAME,this.ariaLabel=null,this.ariaLabelledby=null,this.iconProviderContext=R.consume({host:this,context:L.Context}),this.abortController=new AbortController}prepareIconElement(t){const e=new DOMParser().parseFromString(t,"text/html").body.children[0];return this.name&&e.setAttribute("data-name",this.name),e.setAttribute("part","icon"),e.setAttribute("aria-hidden","true"),e}async getIconData(){if(this.iconProviderContext.value){const{fileExtension:e,url:i,cacheName:r,iconSet:n,cacheStrategy:s}=this.iconProviderContext.value;if(n==="custom-icons"&&i&&e&&this.name){const c=()=>{var a;return(a=this.abortController)===null||a===void 0||a.abort(),this.abortController=new AbortController,this.abortController.signal};return O({url:i,name:this.name,fileExtension:e,cacheName:r,cacheStrategy:s,renewSignal:c}).then(a=>{const h=this.prepareIconElement(a);this.handleIconLoadedSuccess(h)}).catch(a=>{this.handleIconLoadedFailure(a)})}if(n==="momentum-icons"&&this.name)return S(()=>import(`../../../../../../../@momentum-design/icons/dist/ts/${this.name}.ts`),[]).then(c=>{this.handleIconLoadedSuccess(c.default())}).catch(c=>{this.handleIconLoadedFailure(c)})}const t=new Error("IconProvider not found or not properly set up.");return this.handleIconLoadedFailure(t),Promise.reject(t)}handleIconLoadedSuccess(t){this.iconData=t;const e=new Event("load",{bubbles:!0,cancelable:!0});this.dispatchEvent(e)}handleIconLoadedFailure(t){const e=new CustomEvent("error",{bubbles:!0,cancelable:!0,detail:{error:t}});this.dispatchEvent(e)}updateSize(){var t;if(this.computedIconSize&&(this.lengthUnit||this.lengthUnitFromContext)){const e=`${this.computedIconSize}${(t=this.lengthUnit)!==null&&t!==void 0?t:this.lengthUnitFromContext}`;this.style.setProperty("--computed-icon-size",e)}}get computedIconSize(){var t,e;return(e=(t=this.size)!==null&&t!==void 0?t:this.sizeFromContext)!==null&&e!==void 0?e:C.SIZE}updated(t){var e,i,r,n;super.updated(t),t.has("name")&&this.getIconData().catch(s=>{s.name!=="AbortError"&&this.onerror&&this.onerror(s)}),(t.has("ariaLabel")||t.has("ariaLabelledby"))&&(this.role=this.ariaLabel||this.ariaLabelledby?"img":null),(t.has("size")||t.has("lengthUnit"))&&this.updateSize(),this.lengthUnitFromContext!==((e=this.iconProviderContext.value)===null||e===void 0?void 0:e.lengthUnit)&&(this.lengthUnitFromContext=(i=this.iconProviderContext.value)===null||i===void 0?void 0:i.lengthUnit,this.updateSize()),this.sizeFromContext!==((r=this.iconProviderContext.value)===null||r===void 0?void 0:r.size)&&(this.sizeFromContext=(n=this.iconProviderContext.value)===null||n===void 0?void 0:n.size,this.updateSize())}disconnectedCallback(){var t;super.disconnectedCallback(),(t=this.abortController)===null||t===void 0||t.abort(),this.abortController=void 0}render(){return z` ${this.iconData} `}}d.styles=[..._.styles,...$];l([p(),u("design:type",HTMLElement)],d.prototype,"iconData",void 0);l([p(),u("design:type",String)],d.prototype,"lengthUnitFromContext",void 0);l([p(),u("design:type",Number)],d.prototype,"sizeFromContext",void 0);l([m({type:String,reflect:!0}),u("design:type",String)],d.prototype,"name",void 0);l([m({type:Number}),u("design:type",Number)],d.prototype,"size",void 0);l([m({type:String,attribute:"length-unit"}),u("design:type",String)],d.prototype,"lengthUnit",void 0);l([m({type:String,attribute:"aria-label"}),u("design:type",Object)],d.prototype,"ariaLabel",void 0);l([m({type:String,attribute:"aria-labelledby"}),u("design:type",Object)],d.prototype,"ariaLabelledby",void 0);l([p(),u("design:type",AbortController)],d.prototype,"abortController",void 0);d.register(T);const H=Object.freeze(Object.defineProperty({__proto__:null,default:d},Symbol.toStringTag,{value:"Module"}));export{P as a,A as h,H as i,p as r};
