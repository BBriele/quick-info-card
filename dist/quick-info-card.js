function t(t,e,s,i){var r,o=arguments.length,n=o<3?e:null===i?i=Object.getOwnPropertyDescriptor(e,s):i;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(t,e,s,i);else for(var a=t.length-1;a>=0;a--)(r=t[a])&&(n=(o<3?r(n):o>3?r(e,s,n):r(e,s))||n);return o>3&&n&&Object.defineProperty(e,s,n),n}"function"==typeof SuppressedError&&SuppressedError;
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const e=globalThis,s=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),r=new WeakMap;let o=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(s&&void 0===t){const s=void 0!==e&&1===e.length;s&&(t=r.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&r.set(e,t))}return t}toString(){return this.cssText}};const n=(t,...e)=>{const s=1===t.length?t[0]:e.reduce((e,s,i)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[i+1],t[0]);return new o(s,t,i)},a=s?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const s of t.cssRules)e+=s.cssText;return(t=>new o("string"==typeof t?t:t+"",void 0,i))(e)})(t):t,{is:c,defineProperty:d,getOwnPropertyDescriptor:l,getOwnPropertyNames:h,getOwnPropertySymbols:p,getPrototypeOf:u}=Object,m=globalThis,f=m.trustedTypes,g=f?f.emptyScript:"",_=m.reactiveElementPolyfillSupport,v=(t,e)=>t,$={toAttribute(t,e){switch(e){case Boolean:t=t?g:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let s=t;switch(e){case Boolean:s=null!==t;break;case Number:s=null===t?null:Number(t);break;case Object:case Array:try{s=JSON.parse(t)}catch(t){s=null}}return s}},y=(t,e)=>!c(t,e),b={attribute:!0,type:String,converter:$,reflect:!1,useDefault:!1,hasChanged:y};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */Symbol.metadata??=Symbol("metadata"),m.litPropertyMetadata??=new WeakMap;let x=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=b){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const s=Symbol(),i=this.getPropertyDescriptor(t,s,e);void 0!==i&&d(this.prototype,t,i)}}static getPropertyDescriptor(t,e,s){const{get:i,set:r}=l(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:i,set(e){const o=i?.call(this);r?.call(this,e),this.requestUpdate(t,o,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??b}static _$Ei(){if(this.hasOwnProperty(v("elementProperties")))return;const t=u(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(v("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(v("properties"))){const t=this.properties,e=[...h(t),...p(t)];for(const s of e)this.createProperty(s,t[s])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,s]of e)this.elementProperties.set(t,s)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const s=this._$Eu(t,e);void 0!==s&&this._$Eh.set(s,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const s=new Set(t.flat(1/0).reverse());for(const t of s)e.unshift(a(t))}else void 0!==t&&e.push(a(t));return e}static _$Eu(t,e){const s=e.attribute;return!1===s?void 0:"string"==typeof s?s:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,i)=>{if(s)t.adoptedStyleSheets=i.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const s of i){const i=document.createElement("style"),r=e.litNonce;void 0!==r&&i.setAttribute("nonce",r),i.textContent=s.cssText,t.appendChild(i)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){const s=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,s);if(void 0!==i&&!0===s.reflect){const r=(void 0!==s.converter?.toAttribute?s.converter:$).toAttribute(e,s.type);this._$Em=t,null==r?this.removeAttribute(i):this.setAttribute(i,r),this._$Em=null}}_$AK(t,e){const s=this.constructor,i=s._$Eh.get(t);if(void 0!==i&&this._$Em!==i){const t=s.getPropertyOptions(i),r="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:$;this._$Em=i;const o=r.fromAttribute(e,t.type);this[i]=o??this._$Ej?.get(i)??o,this._$Em=null}}requestUpdate(t,e,s){if(void 0!==t){const i=this.constructor,r=this[t];if(s??=i.getPropertyOptions(t),!((s.hasChanged??y)(r,e)||s.useDefault&&s.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(i._$Eu(t,s))))return;this.C(t,e,s)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:i,wrapped:r},o){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),!0!==r||void 0!==o)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),!0===i&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,s]of t){const{wrapped:t}=s,i=this[e];!0!==t||this._$AL.has(e)||void 0===i||this.C(e,void 0,s,i)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};x.elementStyles=[],x.shadowRootOptions={mode:"open"},x[v("elementProperties")]=new Map,x[v("finalized")]=new Map,_?.({ReactiveElement:x}),(m.reactiveElementVersions??=[]).push("2.1.1");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const A=globalThis,w=A.trustedTypes,E=w?w.createPolicy("lit-html",{createHTML:t=>t}):void 0,S="$lit$",C=`lit$${Math.random().toFixed(9).slice(2)}$`,P="?"+C,k=`<${P}>`,U=document,O=()=>U.createComment(""),z=t=>null===t||"object"!=typeof t&&"function"!=typeof t,M=Array.isArray,T="[ \t\n\f\r]",N=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,j=/-->/g,R=/>/g,q=RegExp(`>|${T}(?:([^\\s"'>=/]+)(${T}*=${T}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),H=/'/g,D=/"/g,I=/^(?:script|style|textarea|title)$/i,L=(t=>(e,...s)=>({_$litType$:t,strings:e,values:s}))(1),B=Symbol.for("lit-noChange"),W=Symbol.for("lit-nothing"),V=new WeakMap,F=U.createTreeWalker(U,129);function K(t,e){if(!M(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==E?E.createHTML(e):e}const Q=(t,e)=>{const s=t.length-1,i=[];let r,o=2===e?"<svg>":3===e?"<math>":"",n=N;for(let e=0;e<s;e++){const s=t[e];let a,c,d=-1,l=0;for(;l<s.length&&(n.lastIndex=l,c=n.exec(s),null!==c);)l=n.lastIndex,n===N?"!--"===c[1]?n=j:void 0!==c[1]?n=R:void 0!==c[2]?(I.test(c[2])&&(r=RegExp("</"+c[2],"g")),n=q):void 0!==c[3]&&(n=q):n===q?">"===c[0]?(n=r??N,d=-1):void 0===c[1]?d=-2:(d=n.lastIndex-c[2].length,a=c[1],n=void 0===c[3]?q:'"'===c[3]?D:H):n===D||n===H?n=q:n===j||n===R?n=N:(n=q,r=void 0);const h=n===q&&t[e+1].startsWith("/>")?" ":"";o+=n===N?s+k:d>=0?(i.push(a),s.slice(0,d)+S+s.slice(d)+C+h):s+C+(-2===d?e:h)}return[K(t,o+(t[s]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),i]};class J{constructor({strings:t,_$litType$:e},s){let i;this.parts=[];let r=0,o=0;const n=t.length-1,a=this.parts,[c,d]=Q(t,e);if(this.el=J.createElement(c,s),F.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(i=F.nextNode())&&a.length<n;){if(1===i.nodeType){if(i.hasAttributes())for(const t of i.getAttributeNames())if(t.endsWith(S)){const e=d[o++],s=i.getAttribute(t).split(C),n=/([.?@])?(.*)/.exec(e);a.push({type:1,index:r,name:n[2],strings:s,ctor:"."===n[1]?tt:"?"===n[1]?et:"@"===n[1]?st:Y}),i.removeAttribute(t)}else t.startsWith(C)&&(a.push({type:6,index:r}),i.removeAttribute(t));if(I.test(i.tagName)){const t=i.textContent.split(C),e=t.length-1;if(e>0){i.textContent=w?w.emptyScript:"";for(let s=0;s<e;s++)i.append(t[s],O()),F.nextNode(),a.push({type:2,index:++r});i.append(t[e],O())}}}else if(8===i.nodeType)if(i.data===P)a.push({type:2,index:r});else{let t=-1;for(;-1!==(t=i.data.indexOf(C,t+1));)a.push({type:7,index:r}),t+=C.length-1}r++}}static createElement(t,e){const s=U.createElement("template");return s.innerHTML=t,s}}function Z(t,e,s=t,i){if(e===B)return e;let r=void 0!==i?s._$Co?.[i]:s._$Cl;const o=z(e)?void 0:e._$litDirective$;return r?.constructor!==o&&(r?._$AO?.(!1),void 0===o?r=void 0:(r=new o(t),r._$AT(t,s,i)),void 0!==i?(s._$Co??=[])[i]=r:s._$Cl=r),void 0!==r&&(e=Z(t,r._$AS(t,e.values),r,i)),e}class G{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:s}=this._$AD,i=(t?.creationScope??U).importNode(e,!0);F.currentNode=i;let r=F.nextNode(),o=0,n=0,a=s[0];for(;void 0!==a;){if(o===a.index){let e;2===a.type?e=new X(r,r.nextSibling,this,t):1===a.type?e=new a.ctor(r,a.name,a.strings,this,t):6===a.type&&(e=new it(r,this,t)),this._$AV.push(e),a=s[++n]}o!==a?.index&&(r=F.nextNode(),o++)}return F.currentNode=U,i}p(t){let e=0;for(const s of this._$AV)void 0!==s&&(void 0!==s.strings?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}}class X{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,i){this.type=2,this._$AH=W,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Z(this,t,e),z(t)?t===W||null==t||""===t?(this._$AH!==W&&this._$AR(),this._$AH=W):t!==this._$AH&&t!==B&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>M(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==W&&z(this._$AH)?this._$AA.nextSibling.data=t:this.T(U.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:s}=t,i="number"==typeof s?this._$AC(t):(void 0===s.el&&(s.el=J.createElement(K(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(e);else{const t=new G(i,this),s=t.u(this.options);t.p(e),this.T(s),this._$AH=t}}_$AC(t){let e=V.get(t.strings);return void 0===e&&V.set(t.strings,e=new J(t)),e}k(t){M(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let s,i=0;for(const r of t)i===e.length?e.push(s=new X(this.O(O()),this.O(O()),this,this.options)):s=e[i],s._$AI(r),i++;i<e.length&&(this._$AR(s&&s._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=t.nextSibling;t.remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class Y{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,i,r){this.type=1,this._$AH=W,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=r,s.length>2||""!==s[0]||""!==s[1]?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=W}_$AI(t,e=this,s,i){const r=this.strings;let o=!1;if(void 0===r)t=Z(this,t,e,0),o=!z(t)||t!==this._$AH&&t!==B,o&&(this._$AH=t);else{const i=t;let n,a;for(t=r[0],n=0;n<r.length-1;n++)a=Z(this,i[s+n],e,n),a===B&&(a=this._$AH[n]),o||=!z(a)||a!==this._$AH[n],a===W?t=W:t!==W&&(t+=(a??"")+r[n+1]),this._$AH[n]=a}o&&!i&&this.j(t)}j(t){t===W?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class tt extends Y{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===W?void 0:t}}class et extends Y{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==W)}}class st extends Y{constructor(t,e,s,i,r){super(t,e,s,i,r),this.type=5}_$AI(t,e=this){if((t=Z(this,t,e,0)??W)===B)return;const s=this._$AH,i=t===W&&s!==W||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,r=t!==W&&(s===W||i);i&&this.element.removeEventListener(this.name,this,s),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class it{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){Z(this,t)}}const rt=A.litHtmlPolyfillSupport;rt?.(J,X),(A.litHtmlVersions??=[]).push("3.3.1");const ot=globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class nt extends x{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,s)=>{const i=s?.renderBefore??e;let r=i._$litPart$;if(void 0===r){const t=s?.renderBefore??null;i._$litPart$=r=new X(e.insertBefore(O(),t),t,void 0,s??{})}return r._$AI(t),r})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return B}}nt._$litElement$=!0,nt.finalized=!0,ot.litElementHydrateSupport?.({LitElement:nt});const at=ot.litElementPolyfillSupport;at?.({LitElement:nt}),(ot.litElementVersions??=[]).push("4.2.1");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ct=t=>(e,s)=>{void 0!==s?s.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)},dt={attribute:!0,type:String,converter:$,reflect:!1,hasChanged:y},lt=(t=dt,e,s)=>{const{kind:i,metadata:r}=s;let o=globalThis.litPropertyMetadata.get(r);if(void 0===o&&globalThis.litPropertyMetadata.set(r,o=new Map),"setter"===i&&((t=Object.create(t)).wrapped=!0),o.set(s.name,t),"accessor"===i){const{name:i}=s;return{set(s){const r=e.get.call(this);e.set.call(this,s),this.requestUpdate(i,r,t)},init(e){return void 0!==e&&this.C(i,void 0,t,e),e}}}if("setter"===i){const{name:i}=s;return function(s){const r=this[i];e.call(this,s),this.requestUpdate(i,r,t)}}throw Error("Unsupported decorator location: "+i)};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function ht(t){return(e,s)=>"object"==typeof s?lt(t,e,s):((t,e,s)=>{const i=e.hasOwnProperty(s);return e.constructor.createProperty(s,t),i?Object.getOwnPropertyDescriptor(e,s):void 0})(t,e,s)}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function pt(t){return ht({...t,state:!0,attribute:!1})}function ut(t){const e=(new Date).getTime()-t.getTime(),s=Math.floor(e/6e4),i=Math.floor(s/60),r=Math.floor(i/24);return s<1?"adesso":s<60?`${s} min`:i<24?`${i}h`:`${r}g`}function mt(t){const e=ut(t.lastChanged);if("home"===t.state)return"adesso"===e?"appena arrivato":`a casa da ${e}`;const s=null==(i=t.distance)?"":i<1e3?`${Math.round(i)}m`:`${(i/1e3).toFixed(1)}km`;var i;const r=[];return"not_home"!==t.state?r.push(t.state):s&&r.push(s),"towards"===t.direction?r.push("verso casa"):"away_from"===t.direction&&r.push("in allontanamento"),"adesso"!==e&&r.push(`da ${e}`),r.join(" · ")||"fuori casa"}const ft=n`
  :host {
    --qic-primary-color: var(--primary-color, #03a9f4);
    --qic-text-primary: var(--primary-text-color, #212121);
    --qic-text-secondary: var(--secondary-text-color, #727272);
    --qic-background: var(--card-background-color, #fff);
    --qic-divider: var(--divider-color, rgba(0, 0, 0, 0.12));
    --qic-home-color: #4caf50;
    --qic-away-color: #ff9800;
    --qic-towards-color: #2196f3;
  }

  ha-card {
    padding: 16px;
    background: var(--qic-background);
  }

  .card-header {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 16px;
    font-size: 1.1em;
    font-weight: 500;
    color: var(--qic-text-primary);
  }

  .card-content {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
  }

  .card-content.compact {
    grid-template-columns: 1fr;
  }

  .section {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .section-title {
    font-size: 0.85em;
    font-weight: 500;
    color: var(--qic-text-secondary);
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: 4px;
    display: flex;
    align-items: center;
    gap: 6px;
  }

  /* Person items */
  .person-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 8px;
    border-radius: 12px;
    background: rgba(0, 0, 0, 0.03);
    transition: background 0.2s ease;
  }

  .person-item:hover {
    background: rgba(0, 0, 0, 0.06);
  }

  .person-item.home {
    border-left: 3px solid var(--qic-home-color);
  }

  .person-item.away {
    border-left: 3px solid var(--qic-away-color);
  }

  .person-item.towards {
    border-left: 3px solid var(--qic-towards-color);
  }

  .person-avatar {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: var(--qic-primary-color);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.2em;
    color: white;
    overflow: hidden;
    flex-shrink: 0;
  }

  .person-avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .person-info {
    flex: 1;
    min-width: 0;
  }

  .person-name {
    font-weight: 500;
    color: var(--qic-text-primary);
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .person-status {
    font-size: 0.85em;
    color: var(--qic-text-secondary);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .status-emoji {
    font-size: 1em;
  }

  /* Events */
  .event-item {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    padding: 6px 8px;
    font-size: 0.9em;
    border-radius: 8px;
    background: rgba(0, 0, 0, 0.02);
  }

  .event-emoji {
    font-size: 1.1em;
    flex-shrink: 0;
  }

  .event-content {
    flex: 1;
    min-width: 0;
  }

  .event-message {
    color: var(--qic-text-primary);
  }

  .event-time {
    font-size: 0.8em;
    color: var(--qic-text-secondary);
  }

  .divider {
    width: 1px;
    background: var(--qic-divider);
    align-self: stretch;
  }

  /* Empty state */
  .empty-state {
    text-align: center;
    color: var(--qic-text-secondary);
    padding: 16px;
    font-size: 0.9em;
  }

  /* Dark mode adjustments */
  :host([dark]) .person-item {
    background: rgba(255, 255, 255, 0.05);
  }

  :host([dark]) .person-item:hover {
    background: rgba(255, 255, 255, 0.1);
  }

  :host([dark]) .event-item {
    background: rgba(255, 255, 255, 0.03);
  }

  /* Responsive */
  @media (max-width: 500px) {
    .card-content {
      grid-template-columns: 1fr;
    }

    .divider {
      display: none;
    }
  }
`;let gt=class extends nt{constructor(){super(...arguments),this._events=[],this._previousStates=new Map}static getConfigElement(){return Promise.resolve().then(function(){return bt}),Promise.resolve(document.createElement("quick-info-card-editor"))}static getStubConfig(){return{type:"custom:quick-info-card",title:"👨‍👩‍👧‍👦 Famiglia",persons:[],show_events:!0,max_events:5}}setConfig(t){if(!t.persons||!Array.isArray(t.persons))throw new Error("Devi specificare almeno una persona nella configurazione");this._config={home_zone:"zone.home",show_events:!0,max_events:5,compact:!1,...t}}updated(t){super.updated(t),t.has("hass")&&this.hass&&this._detectStateChanges()}_detectStateChanges(){if(this._config?.persons)for(const t of this._config.persons){const e=t.entity,s=this.hass.states[e]?.state,i=this._previousStates.get(e);void 0!==i&&i!==s&&this._addEvent(t,i,s),void 0!==s&&this._previousStates.set(e,s)}}_addEvent(t,e,s){const i=t.name||this._getEntityName(t.entity),r=new Date;let o;o="home"===s?{person:i,type:"arrived",location:"casa",time:r,emoji:"🚪",message:`${i} è arrivato a casa`}:"home"===e?{person:i,type:"left",location:"casa",time:r,emoji:"👋",message:`${i} è uscito`}:"not_home"!==s?{person:i,type:"zone_enter",location:s,time:r,emoji:"📍",message:`${i} è arrivato a ${s}`}:{person:i,type:"zone_leave",location:e,time:r,emoji:"🚶",message:`${i} ha lasciato ${e}`},this._events=[o,...this._events].slice(0,this._config.max_events||5),this.requestUpdate()}_getEntityName(t){const e=this.hass.states[t];return e?.attributes?.friendly_name?e.attributes.friendly_name:t.split(".")[1]||t}_getPersonState(t){const e=this.hass.states[t.entity];if(!e)return null;const s=t.proximity_distance?this.hass.states[t.proximity_distance]:null,i=t.proximity_direction?this.hass.states[t.proximity_direction]:null;return{name:t.name||e.attributes.friendly_name||t.entity,state:e.state,distance:s?parseFloat(s.state):null,direction:i?.state||null,lastChanged:new Date(e.last_changed),entityPicture:e.attributes.entity_picture}}_renderPersonAvatar(t){return t.entityPicture?L`<img src="${t.entityPicture}" alt="${t.name}" />`:L`${t.name.charAt(0).toUpperCase()}`}_getPersonClass(t){return"home"===t.state?"home":"towards"===t.direction?"towards":"away"}_renderPerson(t){const e=this._getPersonState(t);if(!e)return W;const s=(i=e.state,r=e.direction,"home"===i?"🏠":"towards"===r?"🚗":"away_from"===r?"🚶":"📍");var i,r;const o=mt(e),n=this._getPersonClass(e);return L`
      <div class="person-item ${n}">
        <div class="person-avatar">${this._renderPersonAvatar(e)}</div>
        <div class="person-info">
          <div class="person-name">
            <span class="status-emoji">${s}</span>
            ${e.name}
          </div>
          <div class="person-status">${o}</div>
        </div>
      </div>
    `}_renderEvent(t){const e=ut(t.time),s=t.time.toLocaleTimeString("it-IT",{hour:"2-digit",minute:"2-digit"});return L`
      <div class="event-item">
        <span class="event-emoji">${t.emoji}</span>
        <div class="event-content">
          <div class="event-message">${t.message}</div>
          <div class="event-time">${e} · ${s}</div>
        </div>
      </div>
    `}_renderEvents(){return 0===this._events.length?L`
        <div class="empty-state">Nessun evento recente</div>
      `:L`
      ${this._events.map(t=>this._renderEvent(t))}
    `}render(){if(!this._config||!this.hass)return L``;const t=!1!==this._config.show_events,e=this._config.compact||!1;return L`
      <ha-card>
        ${this._config.title?L`<div class="card-header">${this._config.title}</div>`:W}

        <div class="card-content ${e?"compact":""}">
          <div class="section">
            <div class="section-title">👥 Persone</div>
            ${this._config.persons.map(t=>this._renderPerson(t))}
          </div>

          ${t&&!e?L`
                <div class="section">
                  <div class="section-title">📋 Attività recenti</div>
                  ${this._renderEvents()}
                </div>
              `:W}
        </div>
      </ha-card>
    `}getCardSize(){return 3}};var _t,vt;gt.styles=ft,t([ht({attribute:!1})],gt.prototype,"hass",void 0),t([pt()],gt.prototype,"_config",void 0),t([pt()],gt.prototype,"_events",void 0),t([pt()],gt.prototype,"_previousStates",void 0),gt=t([ct("quick-info-card")],gt),window.customCards=window.customCards||[],window.customCards.push({type:"quick-info-card",name:"Quick Info Card",description:"Una card per visualizzare la presenza familiare con messaggi human-friendly"}),console.info("%c QUICK-INFO-CARD %c v1.0.0 ","color: white; background: #03a9f4; font-weight: bold;","color: #03a9f4; background: white; font-weight: bold;"),function(t){t.language="language",t.system="system",t.comma_decimal="comma_decimal",t.decimal_comma="decimal_comma",t.space_comma="space_comma",t.none="none"}(_t||(_t={})),function(t){t.language="language",t.system="system",t.am_pm="12",t.twenty_four="24"}(vt||(vt={}));var $t=function(t,e,s,i){i=i||{},s=null==s?{}:s;var r=new Event(e,{bubbles:void 0===i.bubbles||i.bubbles,cancelable:Boolean(i.cancelable),composed:void 0===i.composed||i.composed});return r.detail=s,t.dispatchEvent(r),r};let yt=class extends nt{setConfig(t){this._config=t}_valueChanged(t){if(!this._config||!this.hass)return;const e=t.target,s=e.dataset.key;if(!s)return;let i=e.value;"checkbox"===e.type?i=e.checked:"number"===e.type&&(i=parseInt(e.value,10));const r={...this._config,[s]:i};$t(this,"config-changed",{config:r})}_personChanged(t,e,s){if(!this._config)return;const i=t.target,r=[...this._config.persons];r[e]={...r[e],[s]:i.value};const o={...this._config,persons:r};$t(this,"config-changed",{config:o})}_addPerson(){if(!this._config)return;const t=[...this._config.persons,{entity:"",name:"",proximity_distance:"",proximity_direction:""}],e={...this._config,persons:t};$t(this,"config-changed",{config:e})}_removePerson(t){if(!this._config)return;const e=this._config.persons.filter((e,s)=>s!==t),s={...this._config,persons:e};$t(this,"config-changed",{config:s})}_renderPersonCard(t,e){return L`
      <div class="person-card">
        <div class="person-card-header">
          <strong>Persona ${e+1}</strong>
          <button class="remove-btn" @click=${()=>this._removePerson(e)}>
            Rimuovi
          </button>
        </div>
        <div class="person-fields">
          <input
            type="text"
            placeholder="Entity (es: person.gabriel)"
            .value=${t.entity||""}
            @input=${t=>this._personChanged(t,e,"entity")}
          />
          <input
            type="text"
            placeholder="Nome (opzionale)"
            .value=${t.name||""}
            @input=${t=>this._personChanged(t,e,"name")}
          />
          <input
            type="text"
            placeholder="Sensore distanza (es: sensor.proximity_to_casa_gabriel_distance)"
            .value=${t.proximity_distance||""}
            @input=${t=>this._personChanged(t,e,"proximity_distance")}
          />
          <input
            type="text"
            placeholder="Sensore direzione (es: sensor.proximity_to_casa_gabriel_direction_of_travel)"
            .value=${t.proximity_direction||""}
            @input=${t=>this._personChanged(t,e,"proximity_direction")}
          />
        </div>
      </div>
    `}render(){return this.hass&&this._config?L`
      <div class="card-config">
        <div class="form-row">
          <label>Titolo</label>
          <input
            type="text"
            data-key="title"
            .value=${this._config.title||""}
            @input=${this._valueChanged}
            placeholder="👨‍👩‍👧‍👦 Famiglia"
          />
        </div>

        <div class="persons-section">
          <div class="persons-header">
            <strong>Persone</strong>
            <button class="add-btn" @click=${this._addPerson}>+ Aggiungi</button>
          </div>
          ${this._config.persons?.map((t,e)=>this._renderPersonCard(t,e))}
        </div>

        <div class="switch-row">
          <label>Mostra eventi recenti</label>
          <input
            type="checkbox"
            data-key="show_events"
            ?checked=${!1!==this._config.show_events}
            @change=${this._valueChanged}
          />
        </div>

        <div class="form-row">
          <label>Numero massimo eventi</label>
          <input
            type="number"
            data-key="max_events"
            min="1"
            max="10"
            .value=${String(this._config.max_events||5)}
            @input=${this._valueChanged}
          />
        </div>

        <div class="switch-row">
          <label>Modalità compatta (solo persone)</label>
          <input
            type="checkbox"
            data-key="compact"
            ?checked=${this._config.compact||!1}
            @change=${this._valueChanged}
          />
        </div>
      </div>
    `:L``}};yt.styles=n`
    .card-config {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .form-row {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .form-row label {
      font-size: 0.9em;
      font-weight: 500;
      color: var(--primary-text-color);
    }

    .form-row input,
    .form-row select {
      padding: 8px 12px;
      border: 1px solid var(--divider-color);
      border-radius: 8px;
      font-size: 1em;
      background: var(--card-background-color);
      color: var(--primary-text-color);
    }

    .switch-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 8px 0;
    }

    .persons-section {
      border: 1px solid var(--divider-color);
      border-radius: 8px;
      padding: 12px;
    }

    .persons-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 12px;
    }

    .person-card {
      background: rgba(0, 0, 0, 0.03);
      border-radius: 8px;
      padding: 12px;
      margin-bottom: 8px;
    }

    .person-card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 8px;
    }

    .person-fields {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .person-fields input {
      padding: 6px 10px;
      border: 1px solid var(--divider-color);
      border-radius: 6px;
      font-size: 0.9em;
      background: var(--card-background-color);
      color: var(--primary-text-color);
    }

    .remove-btn {
      background: #f44336;
      color: white;
      border: none;
      border-radius: 4px;
      padding: 4px 8px;
      cursor: pointer;
      font-size: 0.8em;
    }

    .add-btn {
      background: var(--primary-color);
      color: white;
      border: none;
      border-radius: 6px;
      padding: 8px 16px;
      cursor: pointer;
      font-size: 0.9em;
    }

    .hint {
      font-size: 0.8em;
      color: var(--secondary-text-color);
      margin-top: 2px;
    }
  `,t([ht({attribute:!1})],yt.prototype,"hass",void 0),t([pt()],yt.prototype,"_config",void 0),yt=t([ct("quick-info-card-editor")],yt);var bt=Object.freeze({__proto__:null,get QuickInfoCardEditor(){return yt}});export{gt as QuickInfoCard};
