/******************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
/* global Reflect, Promise, SuppressedError, Symbol, Iterator */


function __decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}

typeof SuppressedError === "function" ? SuppressedError : function (error, suppressed, message) {
    var e = new Error(message);
    return e.name = "SuppressedError", e.error = error, e.suppressed = suppressed, e;
};

/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t$2=globalThis,e$2=t$2.ShadowRoot&&(void 0===t$2.ShadyCSS||t$2.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s$2=Symbol(),o$4=new WeakMap;let n$3 = class n{constructor(t,e,o){if(this._$cssResult$=true,o!==s$2)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e;}get styleSheet(){let t=this.o;const s=this.t;if(e$2&&void 0===t){const e=void 0!==s&&1===s.length;e&&(t=o$4.get(s)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&o$4.set(s,t));}return t}toString(){return this.cssText}};const r$4=t=>new n$3("string"==typeof t?t:t+"",void 0,s$2),i$3=(t,...e)=>{const o=1===t.length?t[0]:e.reduce((e,s,o)=>e+(t=>{if(true===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[o+1],t[0]);return new n$3(o,t,s$2)},S$1=(s,o)=>{if(e$2)s.adoptedStyleSheets=o.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of o){const o=document.createElement("style"),n=t$2.litNonce;void 0!==n&&o.setAttribute("nonce",n),o.textContent=e.cssText,s.appendChild(o);}},c$2=e$2?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const s of t.cssRules)e+=s.cssText;return r$4(e)})(t):t;

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:i$2,defineProperty:e$1,getOwnPropertyDescriptor:h$1,getOwnPropertyNames:r$3,getOwnPropertySymbols:o$3,getPrototypeOf:n$2}=Object,a$1=globalThis,c$1=a$1.trustedTypes,l$1=c$1?c$1.emptyScript:"",p$1=a$1.reactiveElementPolyfillSupport,d$1=(t,s)=>t,u$1={toAttribute(t,s){switch(s){case Boolean:t=t?l$1:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t);}return t},fromAttribute(t,s){let i=t;switch(s){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t);}catch(t){i=null;}}return i}},f$1=(t,s)=>!i$2(t,s),b$1={attribute:true,type:String,converter:u$1,reflect:false,useDefault:false,hasChanged:f$1};Symbol.metadata??=Symbol("metadata"),a$1.litPropertyMetadata??=new WeakMap;let y$1 = class y extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t);}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,s=b$1){if(s.state&&(s.attribute=false),this._$Ei(),this.prototype.hasOwnProperty(t)&&((s=Object.create(s)).wrapped=true),this.elementProperties.set(t,s),!s.noAccessor){const i=Symbol(),h=this.getPropertyDescriptor(t,i,s);void 0!==h&&e$1(this.prototype,t,h);}}static getPropertyDescriptor(t,s,i){const{get:e,set:r}=h$1(this.prototype,t)??{get(){return this[s]},set(t){this[s]=t;}};return {get:e,set(s){const h=e?.call(this);r?.call(this,s),this.requestUpdate(t,h,i);},configurable:true,enumerable:true}}static getPropertyOptions(t){return this.elementProperties.get(t)??b$1}static _$Ei(){if(this.hasOwnProperty(d$1("elementProperties")))return;const t=n$2(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties);}static finalize(){if(this.hasOwnProperty(d$1("finalized")))return;if(this.finalized=true,this._$Ei(),this.hasOwnProperty(d$1("properties"))){const t=this.properties,s=[...r$3(t),...o$3(t)];for(const i of s)this.createProperty(i,t[i]);}const t=this[Symbol.metadata];if(null!==t){const s=litPropertyMetadata.get(t);if(void 0!==s)for(const[t,i]of s)this.elementProperties.set(t,i);}this._$Eh=new Map;for(const[t,s]of this.elementProperties){const i=this._$Eu(t,s);void 0!==i&&this._$Eh.set(i,t);}this.elementStyles=this.finalizeStyles(this.styles);}static finalizeStyles(s){const i=[];if(Array.isArray(s)){const e=new Set(s.flat(1/0).reverse());for(const s of e)i.unshift(c$2(s));}else void 0!==s&&i.push(c$2(s));return i}static _$Eu(t,s){const i=s.attribute;return  false===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=false,this.hasUpdated=false,this._$Em=null,this._$Ev();}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this));}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.();}removeController(t){this._$EO?.delete(t);}_$E_(){const t=new Map,s=this.constructor.elementProperties;for(const i of s.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t);}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return S$1(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(true),this._$EO?.forEach(t=>t.hostConnected?.());}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.());}attributeChangedCallback(t,s,i){this._$AK(t,i);}_$ET(t,s){const i=this.constructor.elementProperties.get(t),e=this.constructor._$Eu(t,i);if(void 0!==e&&true===i.reflect){const h=(void 0!==i.converter?.toAttribute?i.converter:u$1).toAttribute(s,i.type);this._$Em=t,null==h?this.removeAttribute(e):this.setAttribute(e,h),this._$Em=null;}}_$AK(t,s){const i=this.constructor,e=i._$Eh.get(t);if(void 0!==e&&this._$Em!==e){const t=i.getPropertyOptions(e),h="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:u$1;this._$Em=e;const r=h.fromAttribute(s,t.type);this[e]=r??this._$Ej?.get(e)??r,this._$Em=null;}}requestUpdate(t,s,i,e=false,h){if(void 0!==t){const r=this.constructor;if(false===e&&(h=this[t]),i??=r.getPropertyOptions(t),!((i.hasChanged??f$1)(h,s)||i.useDefault&&i.reflect&&h===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,i))))return;this.C(t,s,i);} false===this.isUpdatePending&&(this._$ES=this._$EP());}C(t,s,{useDefault:i,reflect:e,wrapped:h},r){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??s??this[t]),true!==h||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||i||(s=void 0),this._$AL.set(t,s)),true===e&&this._$Em!==t&&(this._$Eq??=new Set).add(t));}async _$EP(){this.isUpdatePending=true;try{await this._$ES;}catch(t){Promise.reject(t);}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,s]of this._$Ep)this[t]=s;this._$Ep=void 0;}const t=this.constructor.elementProperties;if(t.size>0)for(const[s,i]of t){const{wrapped:t}=i,e=this[s];true!==t||this._$AL.has(s)||void 0===e||this.C(s,void 0,i,e);}}let t=false;const s=this._$AL;try{t=this.shouldUpdate(s),t?(this.willUpdate(s),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(s)):this._$EM();}catch(s){throw t=false,this._$EM(),s}t&&this._$AE(s);}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=true,this.firstUpdated(t)),this.updated(t);}_$EM(){this._$AL=new Map,this.isUpdatePending=false;}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return  true}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM();}updated(t){}firstUpdated(t){}};y$1.elementStyles=[],y$1.shadowRootOptions={mode:"open"},y$1[d$1("elementProperties")]=new Map,y$1[d$1("finalized")]=new Map,p$1?.({ReactiveElement:y$1}),(a$1.reactiveElementVersions??=[]).push("2.1.2");

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t$1=globalThis,i$1=t=>t,s$1=t$1.trustedTypes,e=s$1?s$1.createPolicy("lit-html",{createHTML:t=>t}):void 0,h="$lit$",o$2=`lit$${Math.random().toFixed(9).slice(2)}$`,n$1="?"+o$2,r$2=`<${n$1}>`,l=document,c=()=>l.createComment(""),a=t=>null===t||"object"!=typeof t&&"function"!=typeof t,u=Array.isArray,d=t=>u(t)||"function"==typeof t?.[Symbol.iterator],f="[ \t\n\f\r]",v=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,_=/-->/g,m=/>/g,p=RegExp(`>|${f}(?:([^\\s"'>=/]+)(${f}*=${f}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),g=/'/g,$=/"/g,y=/^(?:script|style|textarea|title)$/i,x=t=>(i,...s)=>({_$litType$:t,strings:i,values:s}),b=x(1),w=x(2),E=Symbol.for("lit-noChange"),A=Symbol.for("lit-nothing"),C=new WeakMap,P=l.createTreeWalker(l,129);function V(t,i){if(!u(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==e?e.createHTML(i):i}const N=(t,i)=>{const s=t.length-1,e=[];let n,l=2===i?"<svg>":3===i?"<math>":"",c=v;for(let i=0;i<s;i++){const s=t[i];let a,u,d=-1,f=0;for(;f<s.length&&(c.lastIndex=f,u=c.exec(s),null!==u);)f=c.lastIndex,c===v?"!--"===u[1]?c=_:void 0!==u[1]?c=m:void 0!==u[2]?(y.test(u[2])&&(n=RegExp("</"+u[2],"g")),c=p):void 0!==u[3]&&(c=p):c===p?">"===u[0]?(c=n??v,d=-1):void 0===u[1]?d=-2:(d=c.lastIndex-u[2].length,a=u[1],c=void 0===u[3]?p:'"'===u[3]?$:g):c===$||c===g?c=p:c===_||c===m?c=v:(c=p,n=void 0);const x=c===p&&t[i+1].startsWith("/>")?" ":"";l+=c===v?s+r$2:d>=0?(e.push(a),s.slice(0,d)+h+s.slice(d)+o$2+x):s+o$2+(-2===d?i:x);}return [V(t,l+(t[s]||"<?>")+(2===i?"</svg>":3===i?"</math>":"")),e]};class S{constructor({strings:t,_$litType$:i},e){let r;this.parts=[];let l=0,a=0;const u=t.length-1,d=this.parts,[f,v]=N(t,i);if(this.el=S.createElement(f,e),P.currentNode=this.el.content,2===i||3===i){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes);}for(;null!==(r=P.nextNode())&&d.length<u;){if(1===r.nodeType){if(r.hasAttributes())for(const t of r.getAttributeNames())if(t.endsWith(h)){const i=v[a++],s=r.getAttribute(t).split(o$2),e=/([.?@])?(.*)/.exec(i);d.push({type:1,index:l,name:e[2],strings:s,ctor:"."===e[1]?I:"?"===e[1]?L:"@"===e[1]?z:H}),r.removeAttribute(t);}else t.startsWith(o$2)&&(d.push({type:6,index:l}),r.removeAttribute(t));if(y.test(r.tagName)){const t=r.textContent.split(o$2),i=t.length-1;if(i>0){r.textContent=s$1?s$1.emptyScript:"";for(let s=0;s<i;s++)r.append(t[s],c()),P.nextNode(),d.push({type:2,index:++l});r.append(t[i],c());}}}else if(8===r.nodeType)if(r.data===n$1)d.push({type:2,index:l});else {let t=-1;for(;-1!==(t=r.data.indexOf(o$2,t+1));)d.push({type:7,index:l}),t+=o$2.length-1;}l++;}}static createElement(t,i){const s=l.createElement("template");return s.innerHTML=t,s}}function M(t,i,s=t,e){if(i===E)return i;let h=void 0!==e?s._$Co?.[e]:s._$Cl;const o=a(i)?void 0:i._$litDirective$;return h?.constructor!==o&&(h?._$AO?.(false),void 0===o?h=void 0:(h=new o(t),h._$AT(t,s,e)),void 0!==e?(s._$Co??=[])[e]=h:s._$Cl=h),void 0!==h&&(i=M(t,h._$AS(t,i.values),h,e)),i}class R{constructor(t,i){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=i;}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:i},parts:s}=this._$AD,e=(t?.creationScope??l).importNode(i,true);P.currentNode=e;let h=P.nextNode(),o=0,n=0,r=s[0];for(;void 0!==r;){if(o===r.index){let i;2===r.type?i=new k(h,h.nextSibling,this,t):1===r.type?i=new r.ctor(h,r.name,r.strings,this,t):6===r.type&&(i=new Z(h,this,t)),this._$AV.push(i),r=s[++n];}o!==r?.index&&(h=P.nextNode(),o++);}return P.currentNode=l,e}p(t){let i=0;for(const s of this._$AV) void 0!==s&&(void 0!==s.strings?(s._$AI(t,s,i),i+=s.strings.length-2):s._$AI(t[i])),i++;}}class k{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,i,s,e){this.type=2,this._$AH=A,this._$AN=void 0,this._$AA=t,this._$AB=i,this._$AM=s,this.options=e,this._$Cv=e?.isConnected??true;}get parentNode(){let t=this._$AA.parentNode;const i=this._$AM;return void 0!==i&&11===t?.nodeType&&(t=i.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,i=this){t=M(this,t,i),a(t)?t===A||null==t||""===t?(this._$AH!==A&&this._$AR(),this._$AH=A):t!==this._$AH&&t!==E&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):d(t)?this.k(t):this._(t);}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t));}_(t){this._$AH!==A&&a(this._$AH)?this._$AA.nextSibling.data=t:this.T(l.createTextNode(t)),this._$AH=t;}$(t){const{values:i,_$litType$:s}=t,e="number"==typeof s?this._$AC(t):(void 0===s.el&&(s.el=S.createElement(V(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===e)this._$AH.p(i);else {const t=new R(e,this),s=t.u(this.options);t.p(i),this.T(s),this._$AH=t;}}_$AC(t){let i=C.get(t.strings);return void 0===i&&C.set(t.strings,i=new S(t)),i}k(t){u(this._$AH)||(this._$AH=[],this._$AR());const i=this._$AH;let s,e=0;for(const h of t)e===i.length?i.push(s=new k(this.O(c()),this.O(c()),this,this.options)):s=i[e],s._$AI(h),e++;e<i.length&&(this._$AR(s&&s._$AB.nextSibling,e),i.length=e);}_$AR(t=this._$AA.nextSibling,s){for(this._$AP?.(false,true,s);t!==this._$AB;){const s=i$1(t).nextSibling;i$1(t).remove(),t=s;}}setConnected(t){ void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t));}}class H{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,i,s,e,h){this.type=1,this._$AH=A,this._$AN=void 0,this.element=t,this.name=i,this._$AM=e,this.options=h,s.length>2||""!==s[0]||""!==s[1]?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=A;}_$AI(t,i=this,s,e){const h=this.strings;let o=false;if(void 0===h)t=M(this,t,i,0),o=!a(t)||t!==this._$AH&&t!==E,o&&(this._$AH=t);else {const e=t;let n,r;for(t=h[0],n=0;n<h.length-1;n++)r=M(this,e[s+n],i,n),r===E&&(r=this._$AH[n]),o||=!a(r)||r!==this._$AH[n],r===A?t=A:t!==A&&(t+=(r??"")+h[n+1]),this._$AH[n]=r;}o&&!e&&this.j(t);}j(t){t===A?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"");}}class I extends H{constructor(){super(...arguments),this.type=3;}j(t){this.element[this.name]=t===A?void 0:t;}}class L extends H{constructor(){super(...arguments),this.type=4;}j(t){this.element.toggleAttribute(this.name,!!t&&t!==A);}}class z extends H{constructor(t,i,s,e,h){super(t,i,s,e,h),this.type=5;}_$AI(t,i=this){if((t=M(this,t,i,0)??A)===E)return;const s=this._$AH,e=t===A&&s!==A||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,h=t!==A&&(s===A||e);e&&this.element.removeEventListener(this.name,this,s),h&&this.element.addEventListener(this.name,this,t),this._$AH=t;}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t);}}class Z{constructor(t,i,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=i,this.options=s;}get _$AU(){return this._$AM._$AU}_$AI(t){M(this,t);}}const B=t$1.litHtmlPolyfillSupport;B?.(S,k),(t$1.litHtmlVersions??=[]).push("3.3.3");const D=(t,i,s)=>{const e=s?.renderBefore??i;let h=e._$litPart$;if(void 0===h){const t=s?.renderBefore??null;e._$litPart$=h=new k(i.insertBefore(c(),t),t,void 0,s??{});}return h._$AI(t),h};

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const s=globalThis;class i extends y$1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0;}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const r=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=D(r,this.renderRoot,this.renderOptions);}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(true);}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(false);}render(){return E}}i._$litElement$=true,i["finalized"]=true,s.litElementHydrateSupport?.({LitElement:i});const o$1=s.litElementPolyfillSupport;o$1?.({LitElement:i});(s.litElementVersions??=[]).push("4.2.2");

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t=t=>(e,o)=>{ void 0!==o?o.addInitializer(()=>{customElements.define(t,e);}):customElements.define(t,e);};

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const o={attribute:true,type:String,converter:u$1,reflect:false,hasChanged:f$1},r$1=(t=o,e,r)=>{const{kind:n,metadata:i}=r;let s=globalThis.litPropertyMetadata.get(i);if(void 0===s&&globalThis.litPropertyMetadata.set(i,s=new Map),"setter"===n&&((t=Object.create(t)).wrapped=true),s.set(r.name,t),"accessor"===n){const{name:o}=r;return {set(r){const n=e.get.call(this);e.set.call(this,r),this.requestUpdate(o,n,t,true,r);},init(e){return void 0!==e&&this.C(o,void 0,t,e),e}}}if("setter"===n){const{name:o}=r;return function(r){const n=this[o];e.call(this,r),this.requestUpdate(o,n,t,true,r);}}throw Error("Unsupported decorator location: "+n)};function n(t){return (e,o)=>"object"==typeof o?r$1(t,e,o):((t,e,o)=>{const r=e.hasOwnProperty(o);return e.constructor.createProperty(o,t),r?Object.getOwnPropertyDescriptor(e,o):void 0})(t,e,o)}

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function r(r){return n({...r,state:true,attribute:false})}

/** Clamp a number between min and max. */
function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
}
/** Round to a given number of decimals, avoiding float noise. */
function round(value, decimals = 1) {
    const f = Math.pow(10, decimals);
    return Math.round(value * f) / f;
}
/** Format a number with fixed decimals. */
function formatNumber(value, decimals = 1) {
    return value.toFixed(decimals);
}
/** Safely get an entity state object. */
function getState(hass, entityId) {
    if (!entityId)
        return undefined;
    return hass.states[entityId];
}
/** Is the entity unavailable/unknown? */
function isUnavailable(state) {
    return !state || state.state === 'unavailable' || state.state === 'unknown';
}
/** Parse a numeric state, returning undefined when not numeric. */
function numericState(state) {
    if (!state)
        return undefined;
    const n = Number(state.state);
    return Number.isFinite(n) ? n : undefined;
}
/** Convert polar coordinates to cartesian (SVG). */
function polarToCartesian(cx, cy, r, angleDeg) {
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}
/** Describe an SVG arc path between two angles. */
function describeArc(cx, cy, r, startAngle, endAngle) {
    const start = polarToCartesian(cx, cy, r, endAngle);
    const end = polarToCartesian(cx, cy, r, startAngle);
    const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
    return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y}`;
}
/** Map a climate hvac_action/state to a friendly activity label. */
function activityLabel(action) {
    switch (action) {
        case 'heating': return 'Heating';
        case 'cooling': return 'Cooling';
        case 'drying': return 'Drying';
        case 'fan': return 'Fan';
        case 'idle': return 'Idle';
        case 'off': return 'Off';
        case 'preheating': return 'Preheating';
        case 'defrosting': return 'Defrosting';
        default: return 'Idle';
    }
}
/** Default icon per preset key. */
function presetIcon(key) {
    switch (key.toLowerCase()) {
        case 'home': return 'mdi:home';
        case 'away': return 'mdi:briefcase-outline';
        case 'sleep': return 'mdi:weather-night';
        case 'boost': return 'mdi:rocket-launch';
        case 'eco': return 'mdi:leaf';
        case 'comfort': return 'mdi:sofa';
        case 'activity': return 'mdi:run';
        case 'none': return 'mdi:power';
        default: return 'mdi:star-circle-outline';
    }
}
/** Default accent colour per preset key. */
function presetColor(key) {
    switch (key.toLowerCase()) {
        case 'home': return '#ff8c3b';
        case 'away': return '#3fa9f5';
        case 'sleep': return '#c26cf0';
        case 'boost': return '#ff4d4d';
        case 'eco': return '#4caf50';
        case 'comfort': return '#ffb74d';
        default: return '#8ea0b5';
    }
}
/** Navigate within Home Assistant. */
function navigate(path) {
    history.pushState(null, '', path);
    window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: false } }));
}
/** Fire a lovelace config-changed style event helper. */
function fireEvent(node, type, detail) {
    const event = new CustomEvent(type, { detail, bubbles: true, composed: true, cancelable: false });
    node.dispatchEvent(event);
}

/**
 * Synergy Climate Thermostat Card - Styles
 * All colours are theme-aware CSS variables with dark defaults from the
 * approved Synergy Climate design mock-ups.
 */
const cardStyles = i$3 `
  :host {
    --syn-bg: var(--synergy-bg, #0d1117);
    --syn-panel: var(--synergy-panel, rgba(255, 255, 255, 0.04));
    --syn-panel-border: var(--synergy-panel-border, rgba(255, 255, 255, 0.08));
    --syn-text: var(--synergy-text, #e8edf3);
    --syn-text-dim: var(--synergy-text-dim, #8ea0b5);
    --syn-primary: var(--synergy-primary, #ff8c3b);
    --syn-accent: var(--synergy-accent, #3fa9f5);
    --syn-active: var(--synergy-active-button, rgba(255, 140, 59, 0.16));
    --syn-inactive: var(--synergy-inactive-button, rgba(255, 255, 255, 0.05));
    --syn-warning: var(--synergy-warning, #ffb74d);
    --syn-error: var(--synergy-error, #ff5252);
    --syn-heat: var(--synergy-heat, #ff5722);
    --syn-cool: var(--synergy-cool, #2196f3);
    --syn-radius: var(--synergy-radius, 14px);
    display: block;
  }

  ha-card {
    background: var(--syn-bg);
    color: var(--syn-text);
    border-radius: var(--syn-radius);
    overflow: hidden;
    padding: 16px 16px 20px;
    font-family: var(--paper-font-body1_-_font-family, 'Roboto', sans-serif);
    -webkit-tap-highlight-color: transparent;
  }

  /* ---------- Header ---------- */
  .header {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 4px;
    min-height: 32px;
  }
  .header .zone-icon { --mdc-icon-size: 24px; color: var(--syn-primary); flex: none; }
  .header .titles { display: flex; flex-direction: column; min-width: 0; flex: 1; }
  .header .zone-name {
    font-size: 20px; font-weight: 600; letter-spacing: 0.2px;
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }
  .header .subtitle { font-size: 12.5px; color: var(--syn-text-dim); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .header .badge {
    font-size: 11px; font-weight: 600; letter-spacing: 0.6px; text-transform: uppercase;
    padding: 3px 10px; border-radius: 20px;
    background: var(--syn-active); color: var(--syn-primary);
    border: 1px solid var(--syn-panel-border); flex: none;
  }

  /* ---------- Dial ---------- */
  .dial-wrap { display: flex; justify-content: center; padding: 8px 0 4px; }
  .dial { position: relative; width: min(320px, 82vw); aspect-ratio: 1; }
  .dial svg { width: 100%; height: 100%; display: block; touch-action: none; }
  .dial .handle { cursor: grab; }
  .dial .handle:active { cursor: grabbing; }
  .dial-center {
    position: absolute; inset: 0; display: flex; flex-direction: column;
    align-items: center; justify-content: center; pointer-events: none; text-align: center;
  }
  .dial-center .activity {
    display: flex; flex-direction: column; align-items: center; gap: 0;
    font-size: 12px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase;
    color: var(--syn-text-dim); margin-bottom: 2px;
  }
  .dial-center .activity ha-icon { --mdc-icon-size: 22px; }
  .dial-center .activity.heating { color: var(--syn-heat); }
  .dial-center .activity.cooling { color: var(--syn-cool); }
  .dial-center .activity.heating ha-icon { animation: syn-pulse 1.6s ease-in-out infinite; }
  .dial-center .activity.cooling ha-icon { animation: syn-pulse 1.6s ease-in-out infinite; }
  :host([data-animations='off']) .dial-center .activity ha-icon { animation: none; }
  @keyframes syn-pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.45; } }
  .dial-center .current {
    font-size: 56px; font-weight: 700; line-height: 1; letter-spacing: -1px;
    display: flex; align-items: flex-start; justify-content: center;
  }
  .dial-center .current .deg { font-size: 22px; font-weight: 400; margin-top: 6px; color: var(--syn-text-dim); }
  .dial-center .current-label { font-size: 12px; color: var(--syn-text-dim); margin-top: 2px; }
  .dial-center .target-label { font-size: 12px; color: var(--syn-text-dim); margin-top: 10px; }
  .dial-center .target { font-size: 26px; font-weight: 700; color: var(--syn-primary); line-height: 1.1; }
  .dial-center .demand-label { font-size: 12px; color: var(--syn-text-dim); margin-top: 10px; }
  .dial-center .demand { font-size: 18px; font-weight: 700; color: var(--syn-primary); }
  .dial-center .unavailable { font-size: 18px; font-weight: 600; color: var(--syn-error); }

  .stepper {
    position: absolute; top: 50%; transform: translateY(-50%);
    width: 44px; height: 44px; border-radius: 50%;
    background: var(--syn-panel); border: 1px solid var(--syn-panel-border);
    color: var(--syn-text); display: flex; align-items: center; justify-content: center;
    cursor: pointer; transition: background 0.15s ease, transform 0.1s ease;
    z-index: 2;
  }
  .stepper:hover { background: rgba(255, 255, 255, 0.1); }
  .stepper:active { transform: translateY(-50%) scale(0.92); }
  .stepper.minus { left: 6%; }
  .stepper.plus { right: 6%; }
  .stepper:focus-visible { outline: 2px solid var(--syn-accent); outline-offset: 2px; }
  .stepper ha-icon { --mdc-icon-size: 22px; }

  /* ---------- Mode bars ---------- */
  .mode-bar {
    display: flex; align-items: center; gap: 8px;
    background: var(--syn-panel); border: 1px solid var(--syn-panel-border);
    border-radius: 12px; padding: 8px 10px; margin-top: 12px;
  }
  .mode-bar .bar-label {
    display: flex; align-items: center; gap: 8px; flex: none;
    font-size: 12px; font-weight: 600; letter-spacing: 1px; color: var(--syn-text);
    min-width: 118px;
  }
  .mode-bar .bar-label ha-icon { --mdc-icon-size: 22px; }
  .mode-bar .segments { display: flex; gap: 6px; flex: 1; }
  .seg {
    flex: 1; display: flex; align-items: center; justify-content: center; gap: 6px;
    padding: 9px 4px; border-radius: 9px; border: 1px solid transparent;
    background: var(--syn-inactive); color: var(--syn-text-dim);
    font-size: 13px; font-weight: 600; cursor: pointer; white-space: nowrap;
    transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease, transform 0.08s ease;
  }
  .seg:active { transform: scale(0.96); }
  .seg ha-icon { --mdc-icon-size: 18px; }
  .seg:focus-visible { outline: 2px solid var(--syn-accent); outline-offset: 2px; }
  .seg.active { background: var(--syn-active); color: var(--seg-color, var(--syn-primary)); border-color: var(--seg-color, var(--syn-primary)); }
  .seg.active ha-icon { color: var(--seg-color, var(--syn-primary)); }
  .seg.disabled { opacity: 0.35; pointer-events: none; }

  /* ---------- Workspace panel ---------- */
  .workspace {
    margin-top: 14px; background: var(--syn-panel);
    border: 1px solid var(--syn-panel-border); border-radius: 12px; padding: 12px;
  }
  .workspace .ws-head { display: flex; align-items: center; gap: 8px; margin-bottom: 10px; }
  .workspace .ws-head ha-icon { --mdc-icon-size: 20px; color: var(--syn-accent); }
  .workspace .ws-title { font-size: 12px; font-weight: 700; letter-spacing: 1px; flex: 1; }
  .ws-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
  @media (max-width: 420px) { .ws-grid { grid-template-columns: repeat(2, 1fr); } }
  .tile {
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    gap: 4px; padding: 12px 6px; border-radius: 10px; text-align: center;
    background: rgba(255, 255, 255, 0.03); border: 1px solid var(--syn-panel-border);
    min-height: 78px; transition: background 0.15s ease, transform 0.08s ease;
  }
  .tile ha-icon { --mdc-icon-size: 26px; color: var(--tile-color, var(--syn-text-dim)); }
  .tile .t-label { font-size: 11px; color: var(--syn-text-dim); line-height: 1.2; }
  .tile .t-value { font-size: 15px; font-weight: 600; color: var(--tile-color, var(--syn-text)); line-height: 1.2; word-break: break-word; }
  .tile.action, .tile.navigation { cursor: pointer; }
  .tile.action:active, .tile.navigation:active { transform: scale(0.95); }
  .tile.action:focus-visible, .tile.navigation:focus-visible { outline: 2px solid var(--syn-accent); outline-offset: 2px; }
  .tile.executing { opacity: 0.6; }
  .tile.executing ha-icon { animation: syn-spin 1s linear infinite; }
  @keyframes syn-spin { to { transform: rotate(360deg); } }

  /* ---------- Presets ---------- */
  .presets { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; margin-top: 14px; }
  .preset {
    display: flex; flex-direction: column; align-items: center; gap: 5px;
    padding: 10px 4px; border-radius: 10px; cursor: pointer;
    background: var(--syn-inactive); border: 1px solid transparent;
    color: var(--syn-text-dim); font-size: 12px; font-weight: 600;
    transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease, transform 0.08s ease;
  }
  .preset:active { transform: scale(0.95); }
  .preset ha-icon { --mdc-icon-size: 24px; color: var(--preset-color, var(--syn-text-dim)); }
  .preset.active { background: var(--syn-active); color: var(--syn-text); border-color: var(--preset-color, var(--syn-primary)); }
  .preset:focus-visible { outline: 2px solid var(--syn-accent); outline-offset: 2px; }

  /* ---------- Light theme adaptation ---------- */
  :host-context(body:not(.dark)) ha-card,
  ha-card.light {
    --syn-bg: var(--synergy-bg, #f5f7fa);
    --syn-panel: var(--synergy-panel, rgba(0, 0, 0, 0.03));
    --syn-panel-border: var(--synergy-panel-border, rgba(0, 0, 0, 0.1));
    --syn-text: var(--synergy-text, #1c2733);
    --syn-text-dim: var(--synergy-text-dim, #5d6d7e);
    --syn-inactive: var(--synergy-inactive-button, rgba(0, 0, 0, 0.05));
  }

  @media (max-width: 360px) {
    .dial-center .current { font-size: 44px; }
    .mode-bar .bar-label { min-width: 0; }
    .mode-bar .bar-label span { display: none; }
  }
`;

let SynergyCardEditor = class SynergyCardEditor extends i {
    setConfig(config) {
        this._config = { ...config };
    }
    _update(key, value) {
        this._config = { ...this._config, [key]: value === '' ? undefined : value };
        fireEvent(this, 'config-changed', { config: this._config });
    }
    _input(label, key, type = 'text', step) {
        return b `
      <div class="row">
        <label>${label}</label>
        <input type=${type} step=${step ?? A}
          .value=${this._config?.[key] ?? ''}
          @input=${(e) => {
            const raw = e.target.value;
            this._update(key, type === 'number' ? (raw === '' ? undefined : Number(raw)) : raw);
        }} />
      </div>`;
    }
    _toggle(label, key) {
        const checked = this._config?.[key] !== false;
        return b `
      <div class="switch-row">
        <label>${label}</label>
        <input type="checkbox" .checked=${checked}
          @change=${(e) => this._update(key, e.target.checked)} />
      </div>`;
    }
    render() {
        if (!this.hass || !this._config)
            return b ``;
        const climateEntities = Object.keys(this.hass.states).filter((e) => e.startsWith('climate.'));
        const selectEntities = Object.keys(this.hass.states).filter((e) => e.startsWith('select.') || e.startsWith('input_select.'));
        const sensorEntities = Object.keys(this.hass.states).filter((e) => e.startsWith('sensor.') || e.startsWith('number.') || e.startsWith('input_number.'));
        return b `
      <div class="row">
        <label>Climate entity (required)</label>
        <select .value=${this._config.entity ?? ''}
          @change=${(e) => this._update('entity', e.target.value)}>
          <option value="">-- select --</option>
          ${climateEntities.map((e) => b `<option value=${e} ?selected=${e === this._config.entity}>${e}</option>`)}
        </select>
      </div>
      ${this._input('Zone name (optional override)', 'name')}
      ${this._input('Subtitle (e.g. Ground Floor)', 'subtitle')}
      ${this._input('Zone icon (e.g. mdi:sofa)', 'icon')}
      ${this._input('Status badge text', 'status_badge')}

      <h4>Temperature</h4>
      ${this._input('Minimum setpoint', 'min_temp', 'number', '0.5')}
      ${this._input('Maximum setpoint', 'max_temp', 'number', '0.5')}
      ${this._input('Step', 'step', 'number', '0.1')}
      ${this._input('Decimals', 'decimals', 'number', '1')}

      <h4>Heating demand</h4>
      <div class="row">
        <label>Demand entity (optional sensor 0-100%)</label>
        <select .value=${this._config.demand_entity ?? ''}
          @change=${(e) => this._update('demand_entity', e.target.value)}>
          <option value="">-- none (use climate attribute) --</option>
          ${sensorEntities.map((e) => b `<option value=${e} ?selected=${e === this._config.demand_entity}>${e}</option>`)}
        </select>
      </div>
      ${this._input('Demand attribute on climate entity', 'demand_attribute')}

      <h4>System mode</h4>
      <div class="row">
        <label>System mode entity (select / input_select)</label>
        <select .value=${this._config.system_mode?.entity ?? ''}
          @change=${(e) => {
            const entity = e.target.value;
            this._update('system_mode', entity ? { ...(this._config.system_mode ?? {}), entity } : undefined);
        }}>
          <option value="">-- none --</option>
          ${selectEntities.map((e) => b `<option value=${e} ?selected=${e === this._config.system_mode?.entity}>${e}</option>`)}
        </select>
        <div class="hint">The entity's options should include: manual, auto, override (customise option names via YAML).</div>
      </div>

      <h4>Sections</h4>
      ${this._toggle('Show System Mode bar', 'show_system_mode')}
      ${this._toggle('Show Function Mode bar', 'show_function_mode')}
      ${this._toggle('Show Workspace Panel', 'show_workspace')}
      ${this._toggle('Show Comfort Presets', 'show_presets')}
      ${this._toggle('Animations', 'animations')}
      ${this._input('Workspace panel title', 'workspace_title')}

      <div class="hint">
        Workspace tiles and comfort presets are configured via YAML
        (<code>workspace:</code> and <code>presets:</code> lists). See the README for examples.
      </div>`;
    }
};
SynergyCardEditor.styles = i$3 `
    .row { display: flex; flex-direction: column; gap: 4px; margin-bottom: 14px; }
    label { font-size: 12px; font-weight: 600; color: var(--secondary-text-color); }
    input[type='text'], input[type='number'], select {
      padding: 8px 10px; border-radius: 6px; font-size: 14px;
      border: 1px solid var(--divider-color, #555);
      background: var(--card-background-color, #1c1c1c); color: var(--primary-text-color);
    }
    .switch-row { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; }
    .hint { font-size: 12px; color: var(--secondary-text-color); margin-top: 6px; line-height: 1.5; }
    h4 { margin: 18px 0 10px; font-size: 13px; text-transform: uppercase; letter-spacing: 1px; color: var(--secondary-text-color); }
  `;
__decorate([
    n({ attribute: false })
], SynergyCardEditor.prototype, "hass", void 0);
__decorate([
    r()
], SynergyCardEditor.prototype, "_config", void 0);
SynergyCardEditor = __decorate([
    t('synergy-card-editor')
], SynergyCardEditor);

const CARD_TAG = 'synergy-climate-thermostat-card';
/** Dial geometry: 270° arc from -225° to +45° (gap at the bottom). */
const DIAL_START = -225;
const DIAL_SWEEP = 270;
const DEFAULT_PRESETS = [
    { preset: 'home' },
    { preset: 'away' },
    { preset: 'sleep' },
    { preset: 'boost' },
    { preset: 'eco' },
];
const SYSTEM_MODES = [
    { key: 'manual', label: 'Manual', icon: 'mdi:hand-back-right-outline', color: '#ff8c3b' },
    { key: 'auto', label: 'Auto', icon: 'mdi:clock-outline', color: '#4caf50' },
    { key: 'override', label: 'Override', icon: 'mdi:cog-outline', color: '#3fa9f5' },
];
const FUNCTION_MODES = [
    { key: 'off', hvac: 'off', label: 'On / Off', icon: 'mdi:power', color: '#4caf50' },
    { key: 'heat', hvac: 'heat', label: 'Heating', icon: 'mdi:fire', color: '#ff8c3b' },
    { key: 'cool', hvac: 'cool', label: 'Cooling', icon: 'mdi:snowflake', color: '#3fa9f5' },
];
let SynergyClimateThermostatCard = class SynergyClimateThermostatCard extends i {
    constructor() {
        super(...arguments);
        this._dragging = false;
        this._executingTile = null;
        this._onDialPointerDown = (ev) => {
            if (isUnavailable(this._climate))
                return;
            this._dragging = true;
            ev.currentTarget.setPointerCapture(ev.pointerId);
            this._setTemperature(this._pointerToTemp(ev));
        };
        this._onDialPointerMove = (ev) => {
            if (!this._dragging)
                return;
            this._setTemperature(this._pointerToTemp(ev));
        };
        this._onDialPointerUp = (ev) => {
            this._dragging = false;
            try {
                ev.currentTarget.releasePointerCapture(ev.pointerId);
            }
            catch { /* noop */ }
        };
    }
    static getConfigElement() {
        return document.createElement('synergy-card-editor');
    }
    static getStubConfig(hass) {
        const climate = Object.keys(hass?.states ?? {}).find((e) => e.startsWith('climate.'));
        return { entity: climate ?? 'climate.living_room' };
    }
    setConfig(config) {
        if (!config || !config.entity) {
            throw new Error('Synergy Thermostat Card: "entity" (a climate entity) is required.');
        }
        if (!config.entity.startsWith('climate.')) {
            throw new Error('Synergy Thermostat Card: "entity" must be a climate.* entity.');
        }
        this._config = {
            step: 0.5,
            decimals: 1,
            animations: true,
            show_system_mode: true,
            show_function_mode: true,
            show_workspace: true,
            show_presets: true,
            ...config,
        };
        this.toggleAttribute('data-animations', true);
        if (this._config.animations === false) {
            this.setAttribute('data-animations', 'off');
        }
        else {
            this.removeAttribute('data-animations');
        }
    }
    getCardSize() {
        return 8;
    }
    /* ------------------------------------------------- derived state */
    get _climate() {
        return getState(this.hass, this._config.entity);
    }
    get _min() {
        return this._config.min_temp ?? this._climate?.attributes?.min_temp ?? 5;
    }
    get _max() {
        return this._config.max_temp ?? this._climate?.attributes?.max_temp ?? 35;
    }
    get _target() {
        const t = this._climate?.attributes?.temperature;
        return typeof t === 'number' ? t : undefined;
    }
    get _current() {
        const c = this._climate?.attributes?.current_temperature;
        return typeof c === 'number' ? c : undefined;
    }
    get _demand() {
        const fromEntity = numericState(getState(this.hass, this._config.demand_entity));
        if (fromEntity !== undefined)
            return clamp(fromEntity, 0, 100);
        const attr = this._climate?.attributes?.[this._config.demand_attribute ?? 'heating_demand'];
        const n = Number(attr);
        return Number.isFinite(n) ? clamp(n, 0, 100) : undefined;
    }
    /* ------------------------------------------------- actions */
    _setTemperature(value) {
        const v = clamp(round(value, 2), this._min, this._max);
        this.hass.callService('climate', 'set_temperature', {
            entity_id: this._config.entity,
            temperature: v,
        }).catch(() => { });
    }
    _step(delta) {
        const cur = this._target;
        if (cur === undefined)
            return;
        this._setTemperature(cur + delta * (this._config.step ?? 0.5));
    }
    _setHvacMode(mode) {
        this.hass.callService('climate', 'set_hvac_mode', {
            entity_id: this._config.entity,
            hvac_mode: mode,
        }).catch(() => undefined);
    }
    _setPreset(preset) {
        this.hass.callService('climate', 'set_preset_mode', {
            entity_id: this._config.entity,
            preset_mode: preset,
        }).catch(() => undefined);
    }
    _setSystemMode(key, option) {
        const entity = this._config.system_mode?.entity;
        if (!entity)
            return;
        const domain = entity.split('.')[0];
        const service = domain === 'select' || domain === 'input_select' ? 'select_option' : 'turn_on';
        this.hass.callService(domain, service, {
            entity_id: entity,
            ...(service === 'select_option' ? { option } : {}),
        }).catch(() => undefined);
    }
    async _runTile(tile, index) {
        if (tile.type === 'navigation' && tile.path) {
            navigate(tile.path);
            return;
        }
        if (tile.type !== 'action' || !tile.service)
            return;
        const [domain, service] = tile.service.split('.');
        if (!domain || !service)
            return;
        this._executingTile = index;
        try {
            const data = { ...(tile.service_data ?? {}) };
            const target = tile.target ?? tile.entity;
            if (target && !data.entity_id)
                data.entity_id = target;
            await this.hass.callService(domain, service, data);
        }
        catch {
            /* HA surfaces its own error feedback */
        }
        finally {
            this._executingTile = null;
        }
    }
    /* ------------------------------------------------- dial drag */
    _angleFromPointer(ev) {
        const svgEl = ev.currentTarget;
        const rect = svgEl.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = ev.clientX - cx;
        const dy = ev.clientY - cy;
        // SVG angle where 0° = up, clockwise positive
        let angle = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
        if (angle > 180)
            angle -= 360;
        return angle;
    }
    _pointerToTemp(ev) {
        const angle = clamp(this._angleFromPointer(ev), DIAL_START, DIAL_START + DIAL_SWEEP);
        const ratio = (angle - DIAL_START) / DIAL_SWEEP;
        const raw = this._min + ratio * (this._max - this._min);
        const step = this._config.step ?? 0.5;
        return clamp(Math.round(raw / step) * step, this._min, this._max);
    }
    /* ------------------------------------------------- render */
    _renderHeader() {
        const name = this._config.name ?? this._climate?.attributes?.friendly_name ?? 'Thermostat';
        return b `
      <div class="header">
        ${this._config.icon ? b `<ha-icon class="zone-icon" .icon=${this._config.icon}></ha-icon>` : A}
        <div class="titles">
          <div class="zone-name" title=${name}>${name}</div>
          ${this._config.subtitle ? b `<div class="subtitle">${this._config.subtitle}</div>` : A}
        </div>
        ${this._config.status_badge ? b `<div class="badge">${this._config.status_badge}</div>` : A}
      </div>`;
    }
    _renderDial() {
        const unavailable = isUnavailable(this._climate);
        const current = this._current;
        const target = this._target;
        const demand = this._demand;
        const action = this._climate?.attributes?.hvac_action ?? this._climate?.state ?? 'off';
        const activity = activityLabel(action);
        const activityClass = action === 'heating' || action === 'preheating' ? 'heating'
            : action === 'cooling' ? 'cooling' : '';
        const activityIcon = activityClass === 'heating' ? 'mdi:fire'
            : activityClass === 'cooling' ? 'mdi:snowflake' : 'mdi:power-sleep';
        const decimals = this._config.decimals ?? 1;
        // geometry
        const C = 160;
        const R = 140;
        const RT = 126;
        const min = this._min;
        const max = this._max;
        const ratio = target !== undefined ? clamp((target - min) / (max - min), 0, 1) : 0;
        const targetAngle = DIAL_START + ratio * DIAL_SWEEP;
        const currentRatio = current !== undefined ? clamp((current - min) / (max - min), 0, 1) : 0;
        const currentAngle = DIAL_START + currentRatio * DIAL_SWEEP;
        const handle = polarToCartesian(C, C, R, targetAngle);
        const curTickOuter = polarToCartesian(C, C, RT + 8, currentAngle);
        const curTickInner = polarToCartesian(C, C, RT - 8, currentAngle);
        return b `
      <div class="dial-wrap">
        <div class="dial">
          <svg viewBox="0 0 320 320" role="slider"
               aria-label="Target temperature"
               aria-valuemin=${min} aria-valuemax=${max}
               aria-valuenow=${target ?? 0}
               @pointerdown=${this._onDialPointerDown}
               @pointermove=${this._onDialPointerMove}
               @pointerup=${this._onDialPointerUp}
               @pointercancel=${this._onDialPointerUp}>
            <defs>
              <linearGradient id="synGrad" gradientUnits="userSpaceOnUse"
                x1=${polarToCartesian(C, C, R, DIAL_START).x} y1=${polarToCartesian(C, C, R, DIAL_START).y}
                x2=${polarToCartesian(C, C, R, DIAL_START + DIAL_SWEEP).x} y2=${polarToCartesian(C, C, R, DIAL_START + DIAL_SWEEP).y}>
                <stop offset="0%" stop-color="#2196f3"/>
                <stop offset="55%" stop-color="#ff8c3b"/>
                <stop offset="100%" stop-color="#ff3d2e"/>
              </linearGradient>
            </defs>
            ${w `
              <path d=${describeArc(C, C, R, DIAL_START, DIAL_START + DIAL_SWEEP)}
                fill="none" stroke="rgba(128,128,128,0.18)" stroke-width="14" stroke-linecap="round"/>
              <path d=${describeArc(C, C, R, DIAL_START, Math.max(targetAngle, DIAL_START + 0.01))}
                fill="none" stroke="url(#synGrad)" stroke-width="14" stroke-linecap="round"/>
              <line x1=${curTickInner.x} y1=${curTickInner.y} x2=${curTickOuter.x} y2=${curTickOuter.y}
                stroke="var(--syn-text-dim, #8ea0b5)" stroke-width="3" stroke-linecap="round"/>
              <circle class="handle" cx=${handle.x} cy=${handle.y} r="15"
                fill="#ffffff" stroke="rgba(0,0,0,0.25)" stroke-width="1.5"/>
            `}
          </svg>

          <div class="dial-center">
            ${unavailable
            ? b `<div class="unavailable">Unavailable</div>`
            : b `
                <div class="activity ${activityClass}">
                  <ha-icon .icon=${activityIcon}></ha-icon>
                  <span>${activity}</span>
                </div>
                <div class="current">
                  ${current !== undefined ? formatNumber(current, decimals) : '--'}<span class="deg">°</span>
                </div>
                <div class="current-label">Current Temperature</div>
                <div class="target-label">Target Temperature</div>
                <div class="target">${target !== undefined ? formatNumber(target, decimals) : '--'}°</div>
                ${demand !== undefined
                ? b `<div class="demand-label">Heating Demand</div><div class="demand">${Math.round(demand)}%</div>`
                : A}
              `}
          </div>

          <button class="stepper minus" aria-label="Decrease temperature"
            ?disabled=${unavailable} @click=${() => this._step(-1)}>
            <ha-icon icon="mdi:minus"></ha-icon>
          </button>
          <button class="stepper plus" aria-label="Increase temperature"
            ?disabled=${unavailable} @click=${() => this._step(1)}>
            <ha-icon icon="mdi:plus"></ha-icon>
          </button>
        </div>
      </div>`;
    }
    _renderSystemMode() {
        if (this._config.show_system_mode === false)
            return A;
        const smEntity = this._config.system_mode?.entity;
        const smState = getState(this.hass, smEntity)?.state?.toLowerCase() ?? '';
        return b `
      <div class="mode-bar" role="radiogroup" aria-label="System mode">
        <div class="bar-label"><ha-icon icon="mdi:clock-outline" style="color:#4caf50"></ha-icon><span>SYSTEM MODE</span></div>
        <div class="segments">
          ${SYSTEM_MODES.map((m) => {
            const over = this._config.system_mode?.[m.key];
            const option = (over?.option ?? m.key).toLowerCase();
            const active = smEntity ? smState === option : false;
            return b `
              <button class="seg ${active ? 'active' : ''} ${smEntity ? '' : 'disabled'}"
                role="radio" aria-checked=${active}
                style="--seg-color: ${over?.color ?? m.color}"
                @click=${() => this._setSystemMode(m.key, over?.option ?? m.key)}>
                <ha-icon .icon=${over?.icon ?? m.icon}></ha-icon>${over?.label ?? m.label}
              </button>`;
        })}
        </div>
      </div>`;
    }
    _renderFunctionMode() {
        if (this._config.show_function_mode === false)
            return A;
        const state = this._climate;
        const hvacModes = state?.attributes?.hvac_modes ?? ['off', 'heat', 'cool'];
        const current = state?.state ?? 'off';
        return b `
      <div class="mode-bar" role="radiogroup" aria-label="Function mode">
        <div class="bar-label"><ha-icon icon="mdi:fire" style="color:#ff8c3b"></ha-icon><span>FUNCTION MODE</span></div>
        <div class="segments">
          ${FUNCTION_MODES.map((m) => {
            const supported = hvacModes.includes(m.hvac);
            const active = current === m.hvac;
            return b `
              <button class="seg ${active ? 'active' : ''} ${supported ? '' : 'disabled'}"
                role="radio" aria-checked=${active}
                style="--seg-color: ${m.color}"
                @click=${() => this._setHvacMode(m.hvac)}>
                <ha-icon .icon=${m.icon}></ha-icon>${m.label}
              </button>`;
        })}
        </div>
      </div>`;
    }
    _renderWorkspace() {
        if (this._config.show_workspace === false)
            return A;
        const tiles = (this._config.workspace ?? []).slice(0, 8);
        if (tiles.length === 0)
            return A;
        return b `
      <div class="workspace">
        <div class="ws-head">
          <ha-icon icon="mdi:chart-bar"></ha-icon>
          <div class="ws-title">${this._config.workspace_title ?? 'WORKSPACE PANEL'}</div>
        </div>
        <div class="ws-grid">
          ${tiles.map((tile, i) => this._renderTile(tile, i))}
        </div>
      </div>`;
    }
    _renderTile(tile, index) {
        const state = getState(this.hass, tile.entity);
        const executing = this._executingTile === index;
        let value = '';
        if (tile.type === 'sensor') {
            if (isUnavailable(state)) {
                value = '--';
            }
            else if (state) {
                const n = Number(state.state);
                const unit = tile.unit ?? state.attributes?.unit_of_measurement ?? '';
                value = Number.isFinite(n)
                    ? `${formatNumber(n, tile.decimals ?? 1)}${unit ? ' ' + unit : ''}`
                    : state.state;
            }
            else {
                value = '--';
            }
        }
        else {
            value = tile.type === 'navigation' ? 'Open' : '';
            if (tile.type === 'action' && state && !isUnavailable(state))
                value = state.state;
        }
        const interactive = tile.type === 'action' || tile.type === 'navigation';
        return b `
      <div class="tile ${tile.type} ${executing ? 'executing' : ''}"
        style="--tile-color: ${tile.color ?? 'var(--syn-text)'}"
        role=${interactive ? 'button' : 'group'}
        tabindex=${interactive ? '0' : A}
        aria-label=${tile.label ?? tile.entity ?? 'tile'}
        @click=${interactive ? () => this._runTile(tile, index) : A}
        @keydown=${interactive
            ? (e) => { if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this._runTile(tile, index);
            } }
            : A}>
        <ha-icon .icon=${tile.icon ?? state?.attributes?.icon ?? 'mdi:information-outline'}
          style=${tile.color ? `color:${tile.color}` : ''}></ha-icon>
        ${tile.label ? b `<div class="t-label">${tile.label}</div>` : A}
        ${value ? b `<div class="t-value">${value}</div>` : A}
      </div>`;
    }
    _renderPresets() {
        if (this._config.show_presets === false)
            return A;
        const supported = this._climate?.attributes?.preset_modes ?? [];
        const presets = this._config.presets ?? DEFAULT_PRESETS;
        const active = (this._climate?.attributes?.preset_mode ?? '').toLowerCase();
        const visible = presets.filter((p) => supported.length === 0 || supported.includes(p.preset));
        if (visible.length === 0)
            return A;
        return b `
      <div class="presets" role="radiogroup" aria-label="Comfort presets"
        style="grid-template-columns: repeat(${Math.min(visible.length, 5)}, 1fr)">
        ${visible.map((p) => {
            const key = p.preset.toLowerCase();
            return b `
            <button class="preset ${active === key ? 'active' : ''}"
              role="radio" aria-checked=${active === key}
              style="--preset-color: ${p.color ?? presetColor(key)}"
              @click=${() => this._setPreset(p.preset)}>
              <ha-icon .icon=${p.icon ?? presetIcon(key)}></ha-icon>
              ${p.label ?? key.charAt(0).toUpperCase() + key.slice(1)}
            </button>`;
        })}
      </div>`;
    }
    render() {
        if (!this._config || !this.hass)
            return b ``;
        return b `
      <ha-card>
        ${this._renderHeader()}
        ${this._renderDial()}
        ${this._renderSystemMode()}
        ${this._renderFunctionMode()}
        ${this._renderWorkspace()}
        ${this._renderPresets()}
      </ha-card>`;
    }
};
SynergyClimateThermostatCard.styles = cardStyles;
__decorate([
    n({ attribute: false })
], SynergyClimateThermostatCard.prototype, "hass", void 0);
__decorate([
    r()
], SynergyClimateThermostatCard.prototype, "_config", void 0);
__decorate([
    r()
], SynergyClimateThermostatCard.prototype, "_dragging", void 0);
__decorate([
    r()
], SynergyClimateThermostatCard.prototype, "_executingTile", void 0);
SynergyClimateThermostatCard = __decorate([
    t(CARD_TAG)
], SynergyClimateThermostatCard);
window.customCards = window.customCards || [];
window.customCards.push({
    type: CARD_TAG,
    name: 'Synergy Climate Thermostat Card',
    description: 'Premium climate control interface with interactive dial, modes, workspace panel and comfort presets.',
    preview: true,
    documentationURL: 'https://github.com/synergy-climate/synergy-climate-thermostat-card',
});
console.info('%c SYNERGY-CLIMATE-THERMOSTAT-CARD %c v1.0.0 ', 'color: white; background: #ff8c3b; font-weight: 700;', 'color: #ff8c3b; background: #1c2733; font-weight: 700;');

export { SynergyClimateThermostatCard };
