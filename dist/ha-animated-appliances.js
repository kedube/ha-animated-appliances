/*! ha-animated-appliances 1.04 | AGPL-3.0-only | https://github.com/kedube/ha-animated-appliances */
var J3=globalThis,e7=J3.ShadowRoot&&(J3.ShadyCSS===void 0||J3.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,b4=Symbol(),C8=new WeakMap,F0=class{constructor(V,e,t){if(this._$cssResult$=!0,t!==b4)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=V,this.t=e}get styleSheet(){let V=this.o,e=this.t;if(e7&&V===void 0){let t=e!==void 0&&e.length===1;t&&(V=C8.get(e)),V===void 0&&((this.o=V=new CSSStyleSheet).replaceSync(this.cssText),t&&C8.set(e,V))}return V}toString(){return this.cssText}},O1=H=>new F0(typeof H=="string"?H:H+"",void 0,b4),G=(H,...V)=>{let e=H.length===1?H[0]:V.reduce((t,C,r)=>t+(i=>{if(i._$cssResult$===!0)return i.cssText;if(typeof i=="number")return i;throw Error("Value passed to 'css' function must be a 'css' function result: "+i+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(C)+H[r+1],H[0]);return new F0(e,H,b4)},H8=(H,V)=>{if(e7)H.adoptedStyleSheets=V.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of V){let t=document.createElement("style"),C=J3.litNonce;C!==void 0&&t.setAttribute("nonce",C),t.textContent=e.cssText,H.appendChild(t)}},_4=e7?H=>H:H=>H instanceof CSSStyleSheet?(V=>{let e="";for(let t of V.cssRules)e+=t.cssText;return O1(e)})(H):H;var{is:QH,defineProperty:jH,getOwnPropertyDescriptor:KH,getOwnPropertyNames:YH,getOwnPropertySymbols:XH,getPrototypeOf:JH}=Object,t7=globalThis,V8=t7.trustedTypes,eV=V8?V8.emptyScript:"",tV=t7.reactiveElementPolyfillSupport,D0=(H,V)=>H,w4={toAttribute(H,V){switch(V){case Boolean:H=H?eV:null;break;case Object:case Array:H=H==null?H:JSON.stringify(H)}return H},fromAttribute(H,V){let e=H;switch(V){case Boolean:e=H!==null;break;case Number:e=H===null?null:Number(H);break;case Object:case Array:try{e=JSON.parse(H)}catch{e=null}}return e}},i8=(H,V)=>!QH(H,V),r8={attribute:!0,type:String,converter:w4,reflect:!1,useDefault:!1,hasChanged:i8};Symbol.metadata??=Symbol("metadata"),t7.litPropertyMetadata??=new WeakMap;var g2=class extends HTMLElement{static addInitializer(V){this._$Ei(),(this.l??=[]).push(V)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(V,e=r8){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(V)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(V,e),!e.noAccessor){let t=Symbol(),C=this.getPropertyDescriptor(V,t,e);C!==void 0&&jH(this.prototype,V,C)}}static getPropertyDescriptor(V,e,t){let{get:C,set:r}=KH(this.prototype,V)??{get(){return this[e]},set(i){this[e]=i}};return{get:C,set(i){let L=C?.call(this);r?.call(this,i),this.requestUpdate(V,L,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(V){return this.elementProperties.get(V)??r8}static _$Ei(){if(this.hasOwnProperty(D0("elementProperties")))return;let V=JH(this);V.finalize(),V.l!==void 0&&(this.l=[...V.l]),this.elementProperties=new Map(V.elementProperties)}static finalize(){if(this.hasOwnProperty(D0("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(D0("properties"))){let e=this.properties,t=[...YH(e),...XH(e)];for(let C of t)this.createProperty(C,e[C])}let V=this[Symbol.metadata];if(V!==null){let e=litPropertyMetadata.get(V);if(e!==void 0)for(let[t,C]of e)this.elementProperties.set(t,C)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let C=this._$Eu(e,t);C!==void 0&&this._$Eh.set(C,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(V){let e=[];if(Array.isArray(V)){let t=new Set(V.flat(1/0).reverse());for(let C of t)e.unshift(_4(C))}else V!==void 0&&e.push(_4(V));return e}static _$Eu(V,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof V=="string"?V.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(V=>this.enableUpdating=V),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(V=>V(this))}addController(V){(this._$EO??=new Set).add(V),this.renderRoot!==void 0&&this.isConnected&&V.hostConnected?.()}removeController(V){this._$EO?.delete(V)}_$E_(){let V=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(V.set(t,this[t]),delete this[t]);V.size>0&&(this._$Ep=V)}createRenderRoot(){let V=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return H8(V,this.constructor.elementStyles),V}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(V=>V.hostConnected?.())}enableUpdating(V){}disconnectedCallback(){this._$EO?.forEach(V=>V.hostDisconnected?.())}attributeChangedCallback(V,e,t){this._$AK(V,t)}_$ET(V,e){let t=this.constructor.elementProperties.get(V),C=this.constructor._$Eu(V,t);if(C!==void 0&&t.reflect===!0){let r=(t.converter?.toAttribute!==void 0?t.converter:w4).toAttribute(e,t.type);this._$Em=V,r==null?this.removeAttribute(C):this.setAttribute(C,r),this._$Em=null}}_$AK(V,e){let t=this.constructor,C=t._$Eh.get(V);if(C!==void 0&&this._$Em!==C){let r=t.getPropertyOptions(C),i=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:w4;this._$Em=C;let L=i.fromAttribute(e,r.type);this[C]=L??this._$Ej?.get(C)??L,this._$Em=null}}requestUpdate(V,e,t,C=!1,r){if(V!==void 0){let i=this.constructor;if(C===!1&&(r=this[V]),t??=i.getPropertyOptions(V),!((t.hasChanged??i8)(r,e)||t.useDefault&&t.reflect&&r===this._$Ej?.get(V)&&!this.hasAttribute(i._$Eu(V,t))))return;this.C(V,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(V,e,{useDefault:t,reflect:C,wrapped:r},i){t&&!(this._$Ej??=new Map).has(V)&&(this._$Ej.set(V,i??e??this[V]),r!==!0||i!==void 0)||(this._$AL.has(V)||(this.hasUpdated||t||(e=void 0),this._$AL.set(V,e)),C===!0&&this._$Em!==V&&(this._$Eq??=new Set).add(V))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let V=this.scheduleUpdate();return V!=null&&await V,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[C,r]of this._$Ep)this[C]=r;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[C,r]of t){let{wrapped:i}=r,L=this[C];i!==!0||this._$AL.has(C)||L===void 0||this.C(C,void 0,r,L)}}let V=!1,e=this._$AL;try{V=this.shouldUpdate(e),V?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw V=!1,this._$EM(),t}V&&this._$AE(e)}willUpdate(V){}_$AE(V){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(V)),this.updated(V)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(V){return!0}update(V){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(V){}firstUpdated(V){}};g2.elementStyles=[],g2.shadowRootOptions={mode:"open"},g2[D0("elementProperties")]=new Map,g2[D0("finalized")]=new Map,tV?.({ReactiveElement:g2}),(t7.reactiveElementVersions??=[]).push("2.1.2");var B4=globalThis,L8=H=>H,C7=B4.trustedTypes,o8=C7?C7.createPolicy("lit-html",{createHTML:H=>H}):void 0,l8="$lit$",E2=`lit$${Math.random().toFixed(9).slice(2)}$`,p8="?"+E2,CV=`<${p8}>`,s5=document,I0=()=>s5.createComment(""),N0=H=>H===null||typeof H!="object"&&typeof H!="function",F4=Array.isArray,HV=H=>F4(H)||typeof H?.[Symbol.iterator]=="function",k4=`[ 	
\f\r]`,E0=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,a8=/-->/g,n8=/>/g,n5=RegExp(`>|${k4}(?:([^\\s"'>=/]+)(${k4}*=${k4}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),M8=/'/g,s8=/"/g,m8=/^(?:script|style|textarea|title)$/i,D4=H=>(V,...e)=>({_$litType$:H,strings:V,values:e}),f=D4(1),x=D4(2),YL=D4(3),d5=Symbol.for("lit-noChange"),Z=Symbol.for("lit-nothing"),d8=new WeakMap,M5=s5.createTreeWalker(s5,129);function c8(H,V){if(!F4(H)||!H.hasOwnProperty("raw"))throw Error("invalid template strings array");return o8!==void 0?o8.createHTML(V):V}var VV=(H,V)=>{let e=H.length-1,t=[],C,r=V===2?"<svg>":V===3?"<math>":"",i=E0;for(let L=0;L<e;L++){let o=H[L],a,n,M=-1,s=0;for(;s<o.length&&(i.lastIndex=s,n=i.exec(o),n!==null);)s=i.lastIndex,i===E0?n[1]==="!--"?i=a8:n[1]!==void 0?i=n8:n[2]!==void 0?(m8.test(n[2])&&(C=RegExp("</"+n[2],"g")),i=n5):n[3]!==void 0&&(i=n5):i===n5?n[0]===">"?(i=C??E0,M=-1):n[1]===void 0?M=-2:(M=i.lastIndex-n[2].length,a=n[1],i=n[3]===void 0?n5:n[3]==='"'?s8:M8):i===s8||i===M8?i=n5:i===a8||i===n8?i=E0:(i=n5,C=void 0);let d=i===n5&&H[L+1].startsWith("/>")?" ":"";r+=i===E0?o+CV:M>=0?(t.push(a),o.slice(0,M)+l8+o.slice(M)+E2+d):o+E2+(M===-2?L:d)}return[c8(H,r+(H[e]||"<?>")+(V===2?"</svg>":V===3?"</math>":"")),t]},G0=class H{constructor({strings:V,_$litType$:e},t){let C;this.parts=[];let r=0,i=0,L=V.length-1,o=this.parts,[a,n]=VV(V,e);if(this.el=H.createElement(a,t),M5.currentNode=this.el.content,e===2||e===3){let M=this.el.content.firstChild;M.replaceWith(...M.childNodes)}for(;(C=M5.nextNode())!==null&&o.length<L;){if(C.nodeType===1){if(C.hasAttributes())for(let M of C.getAttributeNames())if(M.endsWith(l8)){let s=n[i++],d=C.getAttribute(M).split(E2),l=/([.?@])?(.*)/.exec(s);o.push({type:1,index:r,name:l[2],strings:d,ctor:l[1]==="."?O4:l[1]==="?"?T4:l[1]==="@"?P4:X5}),C.removeAttribute(M)}else M.startsWith(E2)&&(o.push({type:6,index:r}),C.removeAttribute(M));if(m8.test(C.tagName)){let M=C.textContent.split(E2),s=M.length-1;if(s>0){C.textContent=C7?C7.emptyScript:"";for(let d=0;d<s;d++)C.append(M[d],I0()),M5.nextNode(),o.push({type:2,index:++r});C.append(M[s],I0())}}}else if(C.nodeType===8)if(C.data===p8)o.push({type:2,index:r});else{let M=-1;for(;(M=C.data.indexOf(E2,M+1))!==-1;)o.push({type:7,index:r}),M+=E2.length-1}r++}}static createElement(V,e){let t=s5.createElement("template");return t.innerHTML=V,t}};function Y5(H,V,e=H,t){if(V===d5)return V;let C=t!==void 0?e._$Co?.[t]:e._$Cl,r=N0(V)?void 0:V._$litDirective$;return C?.constructor!==r&&(C?._$AO?.(!1),r===void 0?C=void 0:(C=new r(H),C._$AT(H,e,t)),t!==void 0?(e._$Co??=[])[t]=C:e._$Cl=C),C!==void 0&&(V=Y5(H,C._$AS(H,V.values),C,t)),V}var $4=class{constructor(V,e){this._$AV=[],this._$AN=void 0,this._$AD=V,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(V){let{el:{content:e},parts:t}=this._$AD,C=(V?.creationScope??s5).importNode(e,!0);M5.currentNode=C;let r=M5.nextNode(),i=0,L=0,o=t[0];for(;o!==void 0;){if(i===o.index){let a;o.type===2?a=new z0(r,r.nextSibling,this,V):o.type===1?a=new o.ctor(r,o.name,o.strings,this,V):o.type===6&&(a=new R4(r,this,V)),this._$AV.push(a),o=t[++L]}i!==o?.index&&(r=M5.nextNode(),i++)}return M5.currentNode=s5,C}p(V){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(V,t,e),e+=t.strings.length-2):t._$AI(V[e])),e++}},z0=class H{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(V,e,t,C){this.type=2,this._$AH=Z,this._$AN=void 0,this._$AA=V,this._$AB=e,this._$AM=t,this.options=C,this._$Cv=C?.isConnected??!0}get parentNode(){let V=this._$AA.parentNode,e=this._$AM;return e!==void 0&&V?.nodeType===11&&(V=e.parentNode),V}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(V,e=this){V=Y5(this,V,e),N0(V)?V===Z||V==null||V===""?(this._$AH!==Z&&this._$AR(),this._$AH=Z):V!==this._$AH&&V!==d5&&this._(V):V._$litType$!==void 0?this.$(V):V.nodeType!==void 0?this.T(V):HV(V)?this.k(V):this._(V)}O(V){return this._$AA.parentNode.insertBefore(V,this._$AB)}T(V){this._$AH!==V&&(this._$AR(),this._$AH=this.O(V))}_(V){this._$AH!==Z&&N0(this._$AH)?this._$AA.nextSibling.data=V:this.T(s5.createTextNode(V)),this._$AH=V}$(V){let{values:e,_$litType$:t}=V,C=typeof t=="number"?this._$AC(V):(t.el===void 0&&(t.el=G0.createElement(c8(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===C)this._$AH.p(e);else{let r=new $4(C,this),i=r.u(this.options);r.p(e),this.T(i),this._$AH=r}}_$AC(V){let e=d8.get(V.strings);return e===void 0&&d8.set(V.strings,e=new G0(V)),e}k(V){F4(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,C=0;for(let r of V)C===e.length?e.push(t=new H(this.O(I0()),this.O(I0()),this,this.options)):t=e[C],t._$AI(r),C++;C<e.length&&(this._$AR(t&&t._$AB.nextSibling,C),e.length=C)}_$AR(V=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);V!==this._$AB;){let t=L8(V).nextSibling;L8(V).remove(),V=t}}setConnected(V){this._$AM===void 0&&(this._$Cv=V,this._$AP?.(V))}},X5=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(V,e,t,C,r){this.type=1,this._$AH=Z,this._$AN=void 0,this.element=V,this.name=e,this._$AM=C,this.options=r,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=Z}_$AI(V,e=this,t,C){let r=this.strings,i=!1;if(r===void 0)V=Y5(this,V,e,0),i=!N0(V)||V!==this._$AH&&V!==d5,i&&(this._$AH=V);else{let L=V,o,a;for(V=r[0],o=0;o<r.length-1;o++)a=Y5(this,L[t+o],e,o),a===d5&&(a=this._$AH[o]),i||=!N0(a)||a!==this._$AH[o],a===Z?V=Z:V!==Z&&(V+=(a??"")+r[o+1]),this._$AH[o]=a}i&&!C&&this.j(V)}j(V){V===Z?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,V??"")}},O4=class extends X5{constructor(){super(...arguments),this.type=3}j(V){this.element[this.name]=V===Z?void 0:V}},T4=class extends X5{constructor(){super(...arguments),this.type=4}j(V){this.element.toggleAttribute(this.name,!!V&&V!==Z)}},P4=class extends X5{constructor(V,e,t,C,r){super(V,e,t,C,r),this.type=5}_$AI(V,e=this){if((V=Y5(this,V,e,0)??Z)===d5)return;let t=this._$AH,C=V===Z&&t!==Z||V.capture!==t.capture||V.once!==t.once||V.passive!==t.passive,r=V!==Z&&(t===Z||C);C&&this.element.removeEventListener(this.name,this,t),r&&this.element.addEventListener(this.name,this,V),this._$AH=V}handleEvent(V){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,V):this._$AH.handleEvent(V)}},R4=class{constructor(V,e,t){this.element=V,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(V){Y5(this,V)}};var rV=B4.litHtmlPolyfillSupport;rV?.(G0,z0),(B4.litHtmlVersions??=[]).push("3.3.3");var A8=(H,V,e)=>{let t=e?.renderBefore??V,C=t._$litPart$;if(C===void 0){let r=e?.renderBefore??null;t._$litPart$=C=new z0(V.insertBefore(I0(),r),r,void 0,e??{})}return C._$AI(H),C};var E4=globalThis,I1=class extends g2{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let V=super.createRenderRoot();return this.renderOptions.renderBefore??=V.firstChild,V}update(V){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(V),this._$Do=A8(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return d5}};I1._$litElement$=!0,I1.finalized=!0,E4.litElementHydrateSupport?.({LitElement:I1});var iV=E4.litElementPolyfillSupport;iV?.({LitElement:I1});(E4.litElementVersions??=[]).push("4.2.2");function B(H,V="icon"){return f`<svg class=${V} viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d=${H}></path></svg>`}var W0=(H,V,e)=>Math.min(e,Math.max(V,H));function u8(H,V){customElements.get(H)||customElements.define(H,V)}var U0=class extends I1{constructor(){super();this.onDown=e=>{if(this.disabled)return;let t=e.currentTarget;t.setPointerCapture(e.pointerId);let C=e.clientX,r=e.clientY,i=e.pointerType==="mouse",L=M=>{if(!i){if(Math.abs(M.clientY-r)>8&&Math.abs(M.clientY-r)>Math.abs(M.clientX-C)){a(!1);return}Math.abs(M.clientX-C)>4&&(i=!0)}i&&(this._drag=this.valueAt(M.clientX),this.emit("value-changing",this._drag))},o=M=>{this._drag=this.valueAt(M.clientX),a(!0)},a=M=>{t.removeEventListener("pointermove",L),t.removeEventListener("pointerup",o),t.removeEventListener("pointercancel",n),M&&this._drag!==void 0&&this._drag!==this.value&&(this.value=this._drag,this.emit("value-changed",this._drag)),this._drag=void 0},n=()=>a(!1);t.addEventListener("pointermove",L),t.addEventListener("pointerup",o),t.addEventListener("pointercancel",n),i&&(this._drag=this.valueAt(e.clientX),this.emit("value-changing",this._drag))};this.onKey=e=>{let t=Math.max(this.step,(this.max-this.min)/10),C={ArrowRight:this.step,ArrowUp:this.step,ArrowLeft:-this.step,ArrowDown:-this.step,PageUp:t,PageDown:-t},r;e.key in C?r=this.value+C[e.key]:e.key==="Home"?r=this.min:e.key==="End"&&(r=this.max),r!==void 0&&(e.preventDefault(),r=W0(Math.round(r/this.step)*this.step,this.min,this.max),r!==this.value&&(this.value=r,this.emit("value-changed",r)))};this.min=0,this.max=100,this.step=1,this.value=0,this.segments=!1,this.disabled=!1,this.label="",this.unit="",this.inline=!1,this.novalue=!1,this._drag=void 0}get shown(){return this._drag??this.value}frac(e){return this.max===this.min?0:(W0(e,this.min,this.max)-this.min)/(this.max-this.min)}valueAt(e){let t=this.renderRoot.querySelector(".track").getBoundingClientRect(),C=W0((e-t.left)/t.width,0,1);if(this.segments){let i=Math.round((this.max-this.min)/this.step)+1,L=W0(Math.floor(C*i),0,i-1);return this.min+L*this.step}let r=this.min+C*(this.max-this.min);return W0(Math.round(r/this.step)*this.step,this.min,this.max)}emit(e,t){this.dispatchEvent(new CustomEvent(e,{detail:{value:t},bubbles:!0,composed:!0}))}render(){let e=this.shown,t=this.frac(e),C=r=>this.step<1?r.toFixed(1):String(Math.round(r));if(this.segments){let r=Math.round((this.max-this.min)/this.step)+1,i=Array.from({length:r},(L,o)=>this.min+o*this.step);return f`<div
        class="track seg-track ${this._drag!==void 0?"dragging":""}"
        role="slider"
        tabindex="0"
        aria-label=${this.label}
        aria-valuemin=${this.min}
        aria-valuemax=${this.max}
        aria-valuenow=${e}
        @pointerdown=${this.onDown}
        @keydown=${this.onKey}
      >
        <div class="segs">
          ${i.map(L=>f`<div class="seg ${L<=e?"on":""} ${L===e?"cur":""}"></div>`)}
        </div>
      </div>`}return f`<div
      class="track ${this._drag!==void 0?"dragging":""}"
      role="slider"
      tabindex="0"
      aria-label=${this.label}
      aria-valuemin=${this.min}
      aria-valuemax=${this.max}
      aria-valuenow=${e}
      @pointerdown=${this.onDown}
      @keydown=${this.onKey}
    >
      <div class="fill" style="width:${(t*100).toFixed(2)}%"></div>
      ${this.marker!==void 0&&!Number.isNaN(this.marker)?f`<div class="marker" style="left:${(this.frac(this.marker)*100).toFixed(2)}%"></div>`:Z}
      <div class="thumb" style="left:${(t*100).toFixed(2)}%"></div>
      <div class="text">
        <span>${this.inline?this.label:""}</span><span class="v">${this.novalue&&this._drag===void 0?"":`${C(e)}${this.unit}`}</span>
      </div>
    </div>`}willUpdate(e){e.has("value")&&this._drag}};U0.properties={min:{type:Number},max:{type:Number},step:{type:Number},value:{type:Number},marker:{type:Number},segments:{type:Boolean},disabled:{type:Boolean,reflect:!0},label:{type:String},unit:{type:String},inline:{type:Boolean},novalue:{type:Boolean},_drag:{state:!0}},U0.styles=G`
    :host {
      display: block;
      --h: 42px;
      touch-action: pan-y;
      user-select: none;
      -webkit-user-select: none;
    }
    :host([disabled]) {
      opacity: 0.45;
      pointer-events: none;
    }
    .track {
      position: relative;
      height: var(--h);
      border-radius: 13px;
      background: var(--aa-surface-strong, rgba(127, 127, 127, 0.15));
      overflow: hidden;
      cursor: pointer;
      outline: none;
    }
    .track:focus-visible {
      box-shadow: 0 0 0 2px var(--aa-accent, #03a9f4);
    }
    .fill {
      position: absolute;
      inset: 0 auto 0 0;
      border-radius: 13px 0 0 13px;
      background: linear-gradient(
        90deg,
        color-mix(in srgb, var(--aa-accent, #03a9f4) 55%, transparent),
        var(--aa-accent, #03a9f4)
      );
      transition: width 0.18s ease;
    }
    .dragging .fill {
      transition: none;
    }
    .thumb {
      position: absolute;
      top: 9px;
      bottom: 9px;
      width: 4px;
      margin-left: -10px;
      border-radius: 2px;
      background: #fff;
      box-shadow: 0 0 6px rgba(0, 0, 0, 0.25);
      transition: left 0.18s ease;
    }
    .dragging .thumb {
      transition: none;
    }
    .marker {
      position: absolute;
      top: 6px;
      bottom: 6px;
      width: 2px;
      margin-left: -1px;
      border-radius: 1px;
      background: var(--primary-text-color, #000);
      opacity: 0.35;
    }
    .text {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 14px;
      font-size: 0.82rem;
      pointer-events: none;
      color: var(--primary-text-color);
    }
    .text .v {
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }
    .segs {
      position: absolute;
      inset: 6px;
      display: flex;
      gap: 4px;
    }
    .seg {
      flex: 1;
      border-radius: 7px;
      background: color-mix(in srgb, var(--primary-text-color, #000) 8%, transparent);
      transition: background 0.18s, transform 0.18s;
    }
    .seg.on {
      background: var(--aa-accent, #03a9f4);
    }
    .seg.cur {
      transform: scaleY(1.08);
      box-shadow: 0 0 10px color-mix(in srgb, var(--aa-accent, #03a9f4) 60%, transparent);
    }
    .seg-track {
      background: var(--aa-surface, rgba(127, 127, 127, 0.08));
    }
  `;u8("aa-slider",U0);var q0=class extends I1{constructor(){super(),this.options=[],this.value="",this.disabled=!1,this.label=""}render(){let V=this.options.length||1,e=this.options.findIndex(t=>t.value===this.value);return f`<div class="wrap" role="radiogroup" aria-label=${this.label}>
      ${e>=0?f`<div
            class="hl"
            style="left:calc(4px + (100% - 8px) * ${e} / ${V});width:calc((100% - 8px) / ${V} - 2px)"
          ></div>`:Z}
      ${this.options.map(t=>f`<button
          class=${t.value===this.value?"sel":""}
          role="radio"
          aria-checked=${t.value===this.value?"true":"false"}
          ?disabled=${t.disabled}
          title=${t.label}
          @click=${()=>this.pick(t.value)}
        >
          ${t.icon?x`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d=${t.icon}></path></svg>`:Z}
          <span>${t.label}</span>
        </button>`)}
    </div>`}pick(V){V!==this.value&&(this.value=V,this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:V},bubbles:!0,composed:!0})))}};q0.properties={options:{attribute:!1},value:{type:String},disabled:{type:Boolean,reflect:!0},label:{type:String}},q0.styles=G`
    :host {
      display: block;
    }
    :host([disabled]) {
      opacity: 0.45;
      pointer-events: none;
    }
    .wrap {
      position: relative;
      display: grid;
      grid-auto-flow: column;
      grid-auto-columns: 1fr;
      padding: 4px;
      gap: 2px;
      border-radius: 14px;
      background: var(--aa-surface-strong, rgba(127, 127, 127, 0.15));
    }
    .hl {
      position: absolute;
      top: 4px;
      bottom: 4px;
      border-radius: 10px;
      background: var(--card-background-color, #fff);
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.18), 0 6px 16px -8px rgba(0, 0, 0, 0.35);
      transition: left 0.28s cubic-bezier(0.3, 0.7, 0.2, 1), width 0.28s cubic-bezier(0.3, 0.7, 0.2, 1);
    }
    button {
      position: relative;
      z-index: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      height: 36px;
      border: none;
      background: none;
      cursor: pointer;
      font: inherit;
      font-size: 0.82rem;
      font-weight: 500;
      color: var(--secondary-text-color, #666);
      border-radius: 10px;
      padding: 0 6px;
      min-width: 0;
      white-space: nowrap;
      transition: color 0.2s;
    }
    button.sel {
      color: var(--primary-text-color, #111);
    }
    button.sel svg {
      color: var(--aa-accent, #03a9f4);
    }
    button:focus-visible {
      outline: 2px solid var(--aa-accent, #03a9f4);
    }
    button[disabled] {
      opacity: 0.4;
      cursor: default;
    }
    svg {
      width: 18px;
      height: 18px;
      flex: none;
    }
    span {
      overflow: hidden;
      text-overflow: ellipsis;
    }
  `;u8("aa-segmented",q0);var v8;async function LV(){customElements.get("ha-form")||(v8??=(async()=>{try{await(await(await window.loadCardHelpers?.())?.createCardElement({type:"entities",entities:[]}))?.constructor?.getConfigElement?.()}catch{}})(),await v8)}var oV={device:"Device",entity:"Primary entity (optional, instead of device)",name:"Name (optional)",show_header:"Show header",show_stats:"Show readouts",show_controls:"Show controls",animations:"Animations",demo:"Demo mode (simulated data)",stage_tap:"Tapping the appliance",layout:"Layout",entities:"Entity overrides"};function h8(H,V){if(customElements.get(H))return;class e extends I1{constructor(){super();this.computeLabel=r=>V.roles.find(L=>L.name===r.name)?.label??V.labels?.[r.name]??oV[r.name]??r.title??r.name;this.computeHelper=r=>V.helpers?.[r.name];this.changed=r=>{r.stopPropagation();let i={...r.detail.value},L={show_header:!0,show_stats:!0,show_controls:!0,animations:!0,stage_tap:"more-info",demo:!1};for(let[o,a]of Object.entries(L))i[o]===a&&delete i[o];if(i.entities){let o=Object.fromEntries(Object.entries(i.entities).filter(([,a])=>!!a));Object.keys(o).length?i.entities=o:delete i.entities}i.name||delete i.name,this._config=i,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:i},bubbles:!0,composed:!0}))};this._ready=!!customElements.get("ha-form"),this._ready||LV().then(()=>this._ready=!0)}setConfig(r){this._config=r}schema(){return[{name:"device",selector:{device:{filter:V.integrations.map(i=>({integration:i}))}}},{name:"name",selector:{text:{}}},{type:"grid",name:"",schema:[{name:"show_header",selector:{boolean:{}}},{name:"show_stats",selector:{boolean:{}}},{name:"show_controls",selector:{boolean:{}}},{name:"animations",selector:{boolean:{}}}]},{name:"stage_tap",selector:{select:{mode:"dropdown",options:[{value:"more-info",label:"Open details"},{value:"toggle",label:"Toggle power"},{value:"none",label:"Nothing"}]}}},...V.extra??[],{type:"expandable",name:"entities",title:"Entity overrides (only if auto-detection picks the wrong one)",schema:V.roles.map(i=>({name:i.name,selector:{entity:{domain:i.domain}}}))},{name:"demo",selector:{boolean:{}}}]}render(){if(!this.hass||!this._config)return Z;if(!this._ready)return f`<div class="hint">Loading editor…</div>`;let r={show_header:!0,show_stats:!0,show_controls:!0,animations:!0,stage_tap:"more-info",...this._config};return f`
        <div class="hint">
          Pick your device and the card finds its entities automatically. Overrides are only needed for renamed or
          template entities.
        </div>
        <ha-form
          .hass=${this.hass}
          .data=${r}
          .schema=${this.schema()}
          .computeLabel=${this.computeLabel}
          .computeHelper=${this.computeHelper}
          @value-changed=${this.changed}
        ></ha-form>
      `}}e.properties={hass:{attribute:!1},_config:{state:!0},_ready:{state:!0}},e.styles=G`
      .hint {
        color: var(--secondary-text-color);
        font-size: 0.85rem;
        margin: 4px 0 12px;
      }
    `,customElements.define(H,e)}var aV="unavailable",nV="unknown";function H1(H){return!!H&&H.state!==aV&&H.state!==nV}function f8(H,V){let[e,t]=V.split(".",2);return{entityId:V,domain:e,objectId:t??"",reg:H.entities?.[V],state:H.states[V]}}function x8(H,V){if(V.device&&H.devices?.[V.device])return V.device;if(V.entity)return H.entities?.[V.entity]?.device_id}function q1(H,V){let e=[];for(let t of Object.values(H.entities??{}))t.device_id===V&&H.states[t.entity_id]&&e.push(f8(H,t.entity_id));return e}function I4(H,V){let e=V.split(".",2)[1];return e?Object.keys(H.states).filter(t=>t.split(".",2)[1]?.startsWith(e)).map(t=>f8(H,t)):[]}function MV(H,V){if(!V.domains.includes(H.domain)||V.platforms&&H.reg?.platform&&!V.platforms.includes(H.reg.platform)||V.filter&&!V.filter(H))return 0;let e=0,t=H.reg?.translation_key;t&&V.keys?.includes(t)&&(e+=100);let C=H.state?.attributes.device_class;C&&V.deviceClasses?.includes(C)&&(e+=30),V.patterns?.some(L=>L.test(H.objectId))&&(e+=40);let r=H.reg?.name??H.state?.attributes.friendly_name??"";r&&V.names?.some(L=>L.test(r))&&(e+=20);let i=H.state?.attributes.unit_of_measurement;return e>0&&i&&V.units?.includes(i)&&(e+=5),e===0&&V.anyOfDomain&&(e=1),e>0&&H.reg?.hidden&&(e-=2),e}function N4(H,V,e,t={}){let C={},r=new Set;for(let[i,L]of Object.entries(t))L&&(C[i]=L,r.add(L));for(let i of Object.keys(e)){if(C[i])continue;let L=e[i],o,a=0;for(let n of V){if(!L.shared&&r.has(n.entityId))continue;let M=MV(n,L);M>a&&(o=n,a=M)}o&&(C[i]=o.entityId,L.shared||r.add(o.entityId))}return C}function e2(H,V,e){let t=new Map;for(let r of Object.values(H.entities??{}))!r.device_id||!r.platform||!V.includes(r.platform)||t.set(r.device_id,!0);let C=[];for(let r of t.keys()){let i=H.devices?.[r];if(!i)continue;let L={manufacturer:(i.manufacturer??"").toLowerCase(),model:(i.model??"").toLowerCase(),modelId:(i.model_id??"").toLowerCase(),name:(i.name_by_user??i.name??"").toLowerCase()};e(L)&&C.push(r)}return C}function g8(H,V){if(!V)return;let e=H.devices?.[V];return e&&(e.name_by_user||e.name)||void 0}var V7=new Set,r7=0,H7=0;function Z8(H){let V=H7?Math.min((H-H7)/1e3,.1):.016666666666666666;H7=H;for(let e of V7)try{e(V,H)}catch(t){console.error("[animated-appliances] frame error",t)}r7=V7.size?requestAnimationFrame(Z8):0,r7||(H7=0)}function y8(H){return V7.add(H),r7||(r7=requestAnimationFrame(Z8)),()=>{V7.delete(H)}}var S8=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,i7=class{constructor(V,e){this.el=V;this.cb=e;this.inView=!1;this.onDoc=()=>this.emit();this.visible=!1}start(){if(typeof IntersectionObserver>"u"){this.inView=!0,this.emit();return}this.io=new IntersectionObserver(V=>{for(let e of V)this.inView=e.isIntersecting;this.emit()},{rootMargin:"64px"}),this.io.observe(this.el),document.addEventListener("visibilitychange",this.onDoc)}stop(){this.io?.disconnect(),this.io=void 0,document.removeEventListener("visibilitychange",this.onDoc),this.inView=!1,this.emit()}emit(){let V=this.inView&&document.visibilityState!=="hidden";V!==this.visible&&(this.visible=V,this.cb(V))}},L7=class{constructor(V=0,e=6){this.speed=e;this.value=V}step(V,e){let t=1-Math.exp(-this.speed*e);return this.value+=(V-this.value)*t,Math.abs(V-this.value)<1e-4&&(this.value=V),this.value}};function Z2(H,V=0){let e=Math.floor(H),t=H-e,C=i=>{let L=Math.sin((i+V*57.13)*127.1)*43758.5453;return L-Math.floor(L)},r=t*t*(3-2*t);return(C(e)*(1-r)+C(e+1)*r)*2-1}var G4=class{constructor(V){this.cfg=V;this.particles=[];this.carry=0}},b8=new Map;function sV(H,V){let e=`${V}|${H}`,t=b8.get(e);if(t)return t;t=document.createElement("canvas");let C=64;t.width=t.height=C;let r=t.getContext("2d");if(V==="drop"){let i=r.createRadialGradient(C*.42,C*.4,1,C/2,C/2,C/2);i.addColorStop(0,"rgba(255,255,255,0.95)"),i.addColorStop(.25,`rgba(${H},0.9)`),i.addColorStop(.85,`rgba(${H},0.55)`),i.addColorStop(1,`rgba(${H},0)`),r.fillStyle=i,r.beginPath(),r.arc(C/2,C/2,C/2,0,Math.PI*2),r.fill()}else{let i=r.createRadialGradient(C/2,C/2,0,C/2,C/2,C/2),L=V==="puff";i.addColorStop(0,`rgba(${H},1)`),i.addColorStop(L?.35:.5,`rgba(${H},${L?.55:.8})`),i.addColorStop(L?.7:.85,`rgba(${H},${L?.18:.2})`),i.addColorStop(1,`rgba(${H},0)`),r.fillStyle=i,r.fillRect(0,0,C,C)}return b8.set(e,t),t}var a2=(H,V)=>H+Math.random()*(V-H),o7=class{constructor(V,e,t){this.canvas=V;this.vbW=e;this.vbH=t;this.emitters=new Map;this.scale=1;this.dpr=1;this.time=0;this.ctx=V.getContext("2d"),this.resize()}resize(){let V=this.canvas.getBoundingClientRect();this.dpr=Math.min(window.devicePixelRatio||1,2);let e=Math.max(1,Math.round(V.width*this.dpr)),t=Math.max(1,Math.round(V.height*this.dpr));this.canvas.width!==e&&(this.canvas.width=e),this.canvas.height!==t&&(this.canvas.height=t),this.scale=e/this.vbW,this.vbH}set(V,e){let t=this.emitters.get(V);if(!e){t&&(t.cfg={...t.cfg,rate:0});return}t?t.cfg=e:this.emitters.set(V,new G4(e))}get active(){for(let V of this.emitters.values())if(V.cfg.rate>0||V.particles.length)return!0;return!1}clear(){for(let V of this.emitters.values())V.particles.length=0;this.draw()}burst(V,e=1,t){let C=this.emitters.get(V);if(!C)return;let r=C.cfg;for(let i=0;i<e;i++){let L=r.angle+a2(-(r.cone??0),r.cone??0),o=a2(r.speed[0],r.speed[1]);C.particles.push({x:(t?.x??r.x)+a2(-(r.spreadX??0),r.spreadX??0),y:(t?.y??r.y)+a2(-(r.spreadY??0),r.spreadY??0),vx:Math.cos(L)*o,vy:Math.sin(L)*o,age:0,life:a2(r.life[0],r.life[1]),seed:Math.random()*1e3})}}prewarm(V,e=1/30){for(let t=0;t<V;t+=e)this.update(e)}update(V){this.time+=V;for(let e of this.emitters.values()){let t=e.cfg;for(e.carry+=t.rate*V;e.carry>=1;){e.carry-=1;let a=t.angle+a2(-(t.cone??0),t.cone??0),n=a2(t.speed[0],t.speed[1]);e.particles.push({x:t.x+a2(-(t.spreadX??0),t.spreadX??0),y:t.y+a2(-(t.spreadY??0),t.spreadY??0),vx:Math.cos(a)*n,vy:Math.sin(a)*n,age:0,life:a2(t.life[0],t.life[1]),seed:Math.random()*1e3})}let C=t.drag??0,r=t.gravity?.[0]??0,i=t.gravity?.[1]??0,L=t.turbulence??0,o=[];for(let a of e.particles){if(a.age+=V,a.age>=a.life)continue;let n=Math.max(0,1-C*V);a.vx=a.vx*n+r*V,a.vy=a.vy*n+i*V,L&&(a.vx+=Z2(this.time*.9+a.seed,1)*L*V*4,a.vy+=Z2(this.time*.7+a.seed,2)*L*V*1.5),a.x+=a.vx*V,a.y+=a.vy*V,!(t.floorY!==void 0&&a.y>t.floorY)&&o.push(a)}e.particles=o}}draw(){let V=this.ctx;if(!V)return;V.setTransform(1,0,0,1,0,0),V.clearRect(0,0,this.canvas.width,this.canvas.height);let e=this.scale;for(let t of this.emitters.values()){let C=t.cfg;if(!t.particles.length)continue;if(V.save(),C.clip&&(V.beginPath(),V.rect(C.clip[0]*e,C.clip[1]*e,C.clip[2]*e,C.clip[3]*e),V.clip()),C.clipPath&&(V.setTransform(e,0,0,e,0,0),V.clip(C.clipPath),V.setTransform(1,0,0,1,0,0)),C.clipOut){let i=new Path2D;i.rect(-1e5,-1e5,2e5,2e5),i.addPath(C.clipOut),V.setTransform(e,0,0,e,0,0),V.clip(i,"evenodd"),V.setTransform(1,0,0,1,0,0)}V.globalCompositeOperation=C.blend??"source-over";let r=C.fadeIn??.15;if(C.kind==="ring"){let i=C.squash??1,L=(C.width??.8)*e;for(let o of t.particles){let a=o.age/o.life,n=C.alpha*(a<r?a/r:Math.pow(1-(a-r)/(1-r),1.6));if(n<=.004)continue;let M=(C.size[0]+(C.size[1]-C.size[0])*(1-Math.pow(1-a,2)))*e;V.lineWidth=L,V.strokeStyle=`rgba(${C.color},${Math.min(1,n).toFixed(3)})`,V.beginPath(),V.ellipse(o.x*e,o.y*e,M,M*i,0,0,Math.PI*2),V.stroke(),M>L*3&&(V.strokeStyle=`rgba(0,0,0,${Math.min(1,n*.35).toFixed(3)})`,V.beginPath(),V.ellipse(o.x*e,o.y*e,M-L*1.6,(M-L*1.6)*i,0,0,Math.PI*2),V.stroke())}}else if(C.kind==="streak"){V.lineCap="round";for(let i of t.particles){let L=i.age/i.life,o=C.alpha*(L<r?L/r:1-(L-r)/(1-r));if(o<=.004)continue;let a=C.trail??.11,n=(C.size[0]+(C.size[1]-C.size[0])*L)*e,M=i.x*e,s=i.y*e,d=(i.x-i.vx*a)*e,l=(i.y-i.vy*a)*e,p=V.createLinearGradient(d,l,M,s);p.addColorStop(0,`rgba(${C.color},0)`),p.addColorStop(1,`rgba(${C.color},${Math.min(1,o).toFixed(3)})`),V.strokeStyle=p,V.lineWidth=Math.max(.6,n),V.beginPath(),V.moveTo(d,l),V.lineTo(M,s),V.stroke()}}else{let i=sV(C.color,C.kind);for(let L of t.particles){let o=L.age/L.life,a=C.alpha*(o<r?o/r:Math.pow(1-(o-r)/(1-r),1.2));if(a<=.003)continue;let n=(C.size[0]+(C.size[1]-C.size[0])*Math.sqrt(o))*e;if(V.globalAlpha=Math.min(1,a),C.kind==="drop"){let M=Math.min(1.8,1+Math.abs(L.vy)/260);V.drawImage(i,L.x*e-n,L.y*e-n*M,n*2,n*2*M)}else V.drawImage(i,L.x*e-n,L.y*e-n,n*2,n*2)}V.globalAlpha=1}V.restore()}}};var V1=G`
  :host {
    --aa-accent: var(--primary-color, #03a9f4);
    --aa-radius: var(--ha-card-border-radius, 16px);
    --aa-fg: var(--primary-text-color, #1c1c1e);
    --aa-fg2: var(--secondary-text-color, #6b6b70);
    --aa-surface: color-mix(in srgb, var(--aa-fg) 5%, transparent);
    --aa-surface-strong: color-mix(in srgb, var(--aa-fg) 9%, transparent);
    --aa-hairline: color-mix(in srgb, var(--aa-fg) 10%, transparent);
    --aa-warn: var(--warning-color, #f2a33a);
    --aa-error: var(--error-color, #e5484d);
    --aa-ok: var(--success-color, #3dbb6b);
    display: block;
    container-type: inline-size;
  }

  ha-card {
    overflow: hidden;
    position: relative;
    height: 100%;
    box-sizing: border-box;
  }

  .shell {
    display: grid;
    grid-template-columns: 1fr;
    gap: 0;
    padding: 16px;
  }

  /* Header */
  .header {
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 44px;
  }
  .titles {
    flex: 1;
    min-width: 0;
  }
  .title {
    font-size: 1.05rem;
    font-weight: 600;
    letter-spacing: 0.1px;
    color: var(--aa-fg);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .subtitle {
    margin-top: 2px;
    font-size: 0.82rem;
    color: var(--aa-fg2);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .subtitle .dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--aa-fg2);
    flex: none;
  }
  .subtitle .dot.on {
    background: var(--aa-accent);
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--aa-accent) 22%, transparent);
  }
  .subtitle .dot.warn {
    background: var(--aa-warn);
  }

  .power {
    flex: none;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    border: none;
    cursor: pointer;
    display: grid;
    place-items: center;
    background: var(--aa-surface-strong);
    color: var(--aa-fg2);
    transition: background 0.25s, color 0.25s, box-shadow 0.25s, transform 0.15s;
  }
  .power:active {
    transform: scale(0.94);
  }
  .power.on {
    background: var(--aa-accent);
    color: #fff;
    box-shadow: 0 6px 18px -6px color-mix(in srgb, var(--aa-accent) 70%, transparent);
  }
  .power svg {
    width: 22px;
    height: 22px;
  }

  /* Stage: the rendered appliance */
  .stage-wrap {
    position: relative;
    margin: 6px -4px 4px;
    border-radius: calc(var(--aa-radius) - 2px);
    background:
      radial-gradient(90% 70% at 50% 18%, color-mix(in srgb, var(--aa-accent) 9%, transparent), transparent 70%),
      radial-gradient(70% 40% at 50% 100%, color-mix(in srgb, var(--aa-fg) 6%, transparent), transparent 75%);
    overflow: hidden;
  }
  .stage {
    position: relative;
    width: 100%;
    margin: 0 auto;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  .stage > svg,
  .stage > canvas,
  .stage > .overlay {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }
  .stage > canvas {
    pointer-events: none;
  }
  .stage > .overlay {
    pointer-events: none;
  }
  .stage:focus-visible {
    outline: 2px solid var(--aa-accent);
    outline-offset: -2px;
    border-radius: 12px;
  }

  .paused,
  .paused * {
    animation-play-state: paused !important;
  }
  /* animations: false — a still image, same as reduced motion */
  .stage.still * {
    animation: none !important;
    transition: none !important;
  }
  @media (prefers-reduced-motion: reduce) {
    .stage * {
      animation: none !important;
      transition: none !important;
    }
  }

  /* Alerts */
  .alerts {
    display: grid;
    gap: 8px;
    margin: 4px 0 10px;
  }
  .alert {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 12px;
    border-radius: 12px;
    font-size: 0.86rem;
    color: var(--aa-fg);
    background: color-mix(in srgb, var(--aa-warn) 14%, transparent);
    border: 1px solid color-mix(in srgb, var(--aa-warn) 35%, transparent);
  }
  .alert.error {
    background: color-mix(in srgb, var(--aa-error) 12%, transparent);
    border-color: color-mix(in srgb, var(--aa-error) 35%, transparent);
  }
  .alert.info {
    background: var(--aa-surface);
    border-color: var(--aa-hairline);
  }
  .alert svg {
    width: 20px;
    height: 20px;
    flex: none;
    color: var(--aa-warn);
  }
  .alert.error svg {
    color: var(--aa-error);
  }
  .alert.info svg {
    color: var(--aa-fg2);
  }

  /* Stats */
  .stats {
    display: grid;
    grid-template-columns: repeat(var(--cols-stacked, 3), minmax(0, 1fr));
    gap: 8px;
    margin: 6px 0 12px;
  }
  .stat {
    border-radius: 14px;
    padding: 10px 12px;
    background: var(--aa-surface);
    min-width: 0;
    border: none;
    text-align: left;
    font: inherit;
    color: inherit;
  }
  button.stat {
    cursor: pointer;
  }
  button.stat:hover {
    background: var(--aa-surface-strong);
  }
  .stat .label {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 0.72rem;
    letter-spacing: 0.3px;
    text-transform: uppercase;
    color: var(--aa-fg2);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .stat .label svg {
    width: 14px;
    height: 14px;
    flex: none;
  }
  .stat .value {
    margin-top: 4px;
    font-size: 1.25rem;
    font-weight: 600;
    color: var(--aa-fg);
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .stat .value .unit {
    font-size: 0.78rem;
    font-weight: 500;
    color: var(--aa-fg2);
    margin-left: 2px;
  }
  .stat .sub {
    font-size: 0.72rem;
    color: var(--aa-fg2);
    margin-top: 1px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .stat.warn .value {
    color: var(--aa-warn);
  }
  .stat.error .value {
    color: var(--aa-error);
  }
  .stat.good .value {
    color: var(--aa-ok);
  }

  /* Controls */
  .controls {
    display: grid;
    gap: 14px;
  }
  .row {
    display: grid;
    gap: 8px;
  }
  .row-head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
    font-size: 0.8rem;
    color: var(--aa-fg2);
  }
  .row-head .val {
    color: var(--aa-fg);
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .chip {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    height: 36px;
    padding: 0 14px 0 11px;
    border-radius: 18px;
    border: none;
    cursor: pointer;
    font: inherit;
    font-size: 0.84rem;
    font-weight: 500;
    color: var(--aa-fg);
    background: var(--aa-surface);
    transition: background 0.2s, color 0.2s;
    white-space: nowrap;
  }
  .chip:hover {
    background: var(--aa-surface-strong);
  }
  .chip svg {
    width: 18px;
    height: 18px;
    color: var(--aa-fg2);
  }
  .chip.on {
    background: color-mix(in srgb, var(--aa-accent) 18%, transparent);
    color: var(--aa-fg);
  }
  .chip.on svg {
    color: var(--aa-accent);
  }
  .chip[disabled] {
    opacity: 0.45;
    cursor: default;
  }
  .chip .state {
    color: var(--aa-fg2);
    font-weight: 400;
  }

  .unavailable {
    padding: 22px 16px;
    text-align: center;
    color: var(--aa-fg2);
    font-size: 0.9rem;
  }
  .unavailable b {
    color: var(--aa-fg);
  }

  /* Two-column layout on wide cards */
  @container (min-width: 620px) {
    .shell.split {
      grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
      column-gap: 22px;
      align-items: start;
    }
    .shell.split .header {
      grid-column: 1 / -1;
    }
    .shell.split .stage-wrap {
      margin-top: 4px;
    }
    .shell.split .side {
      padding-top: 6px;
    }
    .shell.split .stats {
      grid-template-columns: repeat(var(--cols-split, 2), minmax(0, 1fr));
    }
  }
  @container (max-width: 520px) {
    .stats {
      grid-template-columns: repeat(var(--cols-narrow, 2), minmax(0, 1fr));
    }
  }
  @container (max-width: 340px) {
    .stats {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  svg.icon {
    width: 20px;
    height: 20px;
    fill: currentColor;
  }
`;var _8="M9,5A4,4 0 0,1 13,9A4,4 0 0,1 9,13A4,4 0 0,1 5,9A4,4 0 0,1 9,5M9,15C11.67,15 17,16.34 17,19V21H1V19C1,16.34 6.33,15 9,15M16.76,5.36C18.78,7.56 18.78,10.61 16.76,12.63L15.08,10.94C15.92,9.76 15.92,8.23 15.08,7.05L16.76,5.36M20.07,2C24,6.05 23.97,12.11 20.07,16L18.44,14.37C21.21,11.19 21.21,6.65 18.44,3.63L20.07,2Z";var a7="M19,18.31V20A2,2 0 0,1 17,22H7A2,2 0 0,1 5,20V16.3C4.54,16.12 3.95,16 3,16A1,1 0 0,1 2,15A1,1 0 0,1 3,14C3.82,14 4.47,14.08 5,14.21V12.3C4.54,12.12 3.95,12 3,12A1,1 0 0,1 2,11A1,1 0 0,1 3,10C3.82,10 4.47,10.08 5,10.21V8.3C4.54,8.12 3.95,8 3,8A1,1 0 0,1 2,7A1,1 0 0,1 3,6C3.82,6 4.47,6.08 5,6.21V4A2,2 0 0,1 7,2H17A2,2 0 0,1 19,4V6.16C20.78,6.47 21.54,7.13 21.71,7.29C22.1,7.68 22.1,8.32 21.71,8.71C21.32,9.1 20.8,9.09 20.29,8.71V8.71C20.29,8.71 19.25,8 17,8C15.74,8 14.91,8.41 13.95,8.9C12.91,9.41 11.74,10 10,10C9.64,10 9.31,10 9,9.96V7.95C9.3,8 9.63,8 10,8C11.26,8 12.09,7.59 13.05,7.11C14.09,6.59 15.27,6 17,6V4H7V20H17V18C18.5,18 18.97,18.29 19,18.31M17,10C15.27,10 14.09,10.59 13.05,11.11C12.09,11.59 11.26,12 10,12C9.63,12 9.3,12 9,11.95V13.96C9.31,14 9.64,14 10,14C11.74,14 12.91,13.41 13.95,12.9C14.91,12.42 15.74,12 17,12C19.25,12 20.29,12.71 20.29,12.71V12.71C20.8,13.1 21.32,13.1 21.71,12.71C22.1,12.32 22.1,11.69 21.71,11.29C21.5,11.08 20.25,10 17,10M17,14C15.27,14 14.09,14.59 13.05,15.11C12.09,15.59 11.26,16 10,16C9.63,16 9.3,16 9,15.95V17.96C9.31,18 9.64,18 10,18C11.74,18 12.91,17.41 13.95,16.9C14.91,16.42 15.74,16 17,16C19.25,16 20.29,16.71 20.29,16.71V16.71C20.8,17.1 21.32,17.1 21.71,16.71C22.1,16.32 22.1,15.69 21.71,15.29C21.5,15.08 20.25,14 17,14Z";var z4="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z";var n7="M16,20H20V16H16M16,14H20V10H16M10,8H14V4H10M16,8H20V4H16M10,14H14V10H10M4,14H8V10H4M4,20H8V16H4M10,20H14V16H10M4,8H8V4H4V8Z";var w8="M7 7.76V16.25H11.08L11.68 15.34C12.84 13.55 14.93 12.75 16.47 12.75C17 12.75 17.45 12.84 17.79 13C18.7 13.41 18.95 14.18 19 14.74C19.08 15.87 18.5 17.03 17.5 17.71C16.6 18.33 14.44 19 11.87 19C10.12 19 7.61 18.69 5.12 17.3C5.41 14.85 6 10.88 7 7.76M7 3C4 7.09 3 18.34 3 18.34C5.9 20.31 9.08 21 11.87 21C14.86 21 17.39 20.21 18.64 19.36C21.64 17.32 21.94 12.71 18.64 11.18C18 10.89 17.26 10.75 16.47 10.75C14.17 10.75 11.5 11.96 10 14.25H9V7.09H11L12 4L7 3Z";var Q0="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z";var l5="M12,6V9L16,5L12,1V4A8,8 0 0,0 4,12C4,13.57 4.46,15.03 5.24,16.26L6.7,14.8C6.25,13.97 6,13 6,12A6,6 0 0,1 12,6M18.76,7.74L17.3,9.2C17.74,10.04 18,11 18,12A6,6 0 0,1 12,18V15L8,19L12,23V20A8,8 0 0,0 20,12C20,10.43 19.54,8.97 18.76,7.74Z";var J5="M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.67C6,21.4 6.6,22 7.33,22H16.67A1.33,1.33 0 0,0 18,20.67V5.33C18,4.6 17.4,4 16.67,4Z";var t2="M14 20H6V6H14M14.67 4H13V2H7V4H5.33C4.6 4 4 4.6 4 5.33V20.67C4 21.4 4.6 22 5.33 22H14.67C15.4 22 16 21.4 16 20.67V5.33C16 4.6 15.4 4 14.67 4M21 7H19V13H21V8M21 15H19V17H21V15Z";var W4="M10,21H14A2,2 0 0,1 12,23A2,2 0 0,1 10,21M21,19V20H3V19L5,17V11C5,7.9 7.03,5.17 10,4.29C10,4.19 10,4.1 10,4A2,2 0 0,1 12,2A2,2 0 0,1 14,4C14,4.1 14,4.19 14,4.29C16.97,5.17 19,7.9 19,11V17L21,19M17,11A5,5 0 0,0 12,6A5,5 0 0,0 7,11V18H17V11M19.75,3.19L18.33,4.61C20.04,6.3 21,8.6 21,11H23C23,8.07 21.84,5.25 19.75,3.19M1,11H3C3,8.6 3.96,6.3 5.67,4.61L4.25,3.19C2.16,5.25 1,8.07 1,11Z";var k8="M8,14A3,3 0 0,1 5,17A3,3 0 0,1 2,14C2,13.23 2.29,12.53 2.76,12C2.29,11.47 2,10.77 2,10A3,3 0 0,1 5,7A3,3 0 0,1 8,10C9.33,10.08 10.67,10.17 12,10.17C13.33,10.17 14.67,10.08 16,10A3,3 0 0,1 19,7A3,3 0 0,1 22,10C22,10.77 21.71,11.47 21.24,12C21.71,12.53 22,13.23 22,14A3,3 0 0,1 19,17A3,3 0 0,1 16,14C14.67,13.92 13.33,13.83 12,13.83C10.67,13.83 9.33,13.92 8,14Z";var I2="M15,13H16.5V15.82L18.94,17.23L18.19,18.53L15,16.69V13M19,8H5V19H9.67C9.24,18.09 9,17.07 9,16A7,7 0 0,1 16,9C17.07,9 18.09,9.24 19,9.67V8M5,21C3.89,21 3,20.1 3,19V5C3,3.89 3.89,3 5,3H6V1H8V3H16V1H18V3H19A2,2 0 0,1 21,5V11.1C22.24,12.36 23,14.09 23,16A7,7 0 0,1 16,23C14.09,23 12.36,22.24 11.1,21H5M16,11.15A4.85,4.85 0 0,0 11.15,16C11.15,18.68 13.32,20.85 16,20.85A4.85,4.85 0 0,0 20.85,16C20.85,13.32 18.68,11.15 16,11.15Z";var j0="M9,10V12H7V10H9M13,10V12H11V10H13M17,10V12H15V10H17M19,3A2,2 0 0,1 21,5V19A2,2 0 0,1 19,21H5C3.89,21 3,20.1 3,19V5A2,2 0 0,1 5,3H6V1H8V3H16V1H18V3H19M19,19V8H5V19H19M9,14V16H7V14H9M13,14V16H11V14H13M17,14V16H15V14H17Z";var K0="M3,6H21V18H3V6M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9M7,8A2,2 0 0,1 5,10V14A2,2 0 0,1 7,16H17A2,2 0 0,1 19,14V10A2,2 0 0,1 17,8H7Z";var M7="M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z";var U4="M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z";var q4="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z";var s7="M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z";var Q4="M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z";var j4="M16,12A2,2 0 0,1 18,10A2,2 0 0,1 20,12A2,2 0 0,1 18,14A2,2 0 0,1 16,12M10,12A2,2 0 0,1 12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12M4,12A2,2 0 0,1 6,10A2,2 0 0,1 8,12A2,2 0 0,1 6,14A2,2 0 0,1 4,12Z";var K4="M12,11A1,1 0 0,0 11,12A1,1 0 0,0 12,13A1,1 0 0,0 13,12A1,1 0 0,0 12,11M12.5,2C17,2 17.11,5.57 14.75,6.75C13.76,7.24 13.32,8.29 13.13,9.22C13.61,9.42 14.03,9.73 14.35,10.13C18.05,8.13 22.03,8.92 22.03,12.5C22.03,17 18.46,17.1 17.28,14.73C16.78,13.74 15.72,13.3 14.79,13.11C14.59,13.59 14.28,14 13.88,14.34C15.87,18.03 15.08,22 11.5,22C7,22 6.91,18.42 9.27,17.24C10.25,16.75 10.69,15.71 10.89,14.79C10.4,14.59 9.97,14.27 9.65,13.87C5.96,15.85 2,15.07 2,11.5C2,7 5.56,6.89 6.74,9.26C7.24,10.25 8.29,10.68 9.22,10.87C9.41,10.39 9.73,9.97 10.14,9.65C8.15,5.96 8.94,2 12.5,2Z";var p5="M17.66 11.2C17.43 10.9 17.15 10.64 16.89 10.38C16.22 9.78 15.46 9.35 14.82 8.72C13.33 7.26 13 4.85 13.95 3C13 3.23 12.17 3.75 11.46 4.32C8.87 6.4 7.85 10.07 9.07 13.22C9.11 13.32 9.15 13.42 9.15 13.55C9.15 13.77 9 13.97 8.8 14.05C8.57 14.15 8.33 14.09 8.14 13.93C8.08 13.88 8.04 13.83 8 13.76C6.87 12.33 6.69 10.28 7.45 8.64C5.78 10 4.87 12.3 5 14.47C5.06 14.97 5.12 15.47 5.29 15.97C5.43 16.57 5.7 17.17 6 17.7C7.08 19.43 8.95 20.67 10.96 20.92C13.1 21.19 15.39 20.8 17.03 19.32C18.86 17.66 19.5 15 18.56 12.72L18.43 12.46C18.22 12 17.66 11.2 17.66 11.2M14.5 17.5C14.22 17.74 13.76 18 13.4 18.1C12.28 18.5 11.16 17.94 10.5 17.28C11.69 17 12.4 16.12 12.61 15.23C12.78 14.43 12.46 13.77 12.33 13C12.21 12.26 12.23 11.63 12.5 10.94C12.69 11.32 12.89 11.7 13.13 12C13.9 13 15.11 13.44 15.37 14.8C15.41 14.94 15.43 15.08 15.43 15.23C15.46 16.05 15.1 16.95 14.5 17.5H14.5Z";var Y0="M7,2V13H10V22L17,10H13L17,2H7Z";var Y4="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12C20,14.4 19,16.5 17.3,18C15.9,16.7 14,16 12,16C10,16 8.2,16.7 6.7,18C5,16.5 4,14.4 4,12A8,8 0 0,1 12,4M14,5.89C13.62,5.9 13.26,6.15 13.1,6.54L11.81,9.77L11.71,10C11,10.13 10.41,10.6 10.14,11.26C9.73,12.29 10.23,13.45 11.26,13.86C12.29,14.27 13.45,13.77 13.86,12.74C14.12,12.08 14,11.32 13.57,10.76L13.67,10.5L14.96,7.29L14.97,7.26C15.17,6.75 14.92,6.17 14.41,5.96C14.28,5.91 14.15,5.89 14,5.89M10,6A1,1 0 0,0 9,7A1,1 0 0,0 10,8A1,1 0 0,0 11,7A1,1 0 0,0 10,6M7,9A1,1 0 0,0 6,10A1,1 0 0,0 7,11A1,1 0 0,0 8,10A1,1 0 0,0 7,9M17,9A1,1 0 0,0 16,10A1,1 0 0,0 17,11A1,1 0 0,0 18,10A1,1 0 0,0 17,9Z";var X4="M13 5C15.21 5 17 6.79 17 9C17 10.5 16.2 11.77 15 12.46V11.24C15.61 10.69 16 9.89 16 9C16 7.34 14.66 6 13 6S10 7.34 10 9C10 9.89 10.39 10.69 11 11.24V12.46C9.8 11.77 9 10.5 9 9C9 6.79 10.79 5 13 5M20 20.5C19.97 21.32 19.32 21.97 18.5 22H13C12.62 22 12.26 21.85 12 21.57L8 17.37L8.74 16.6C8.93 16.39 9.2 16.28 9.5 16.28H9.7L12 18V9C12 8.45 12.45 8 13 8S14 8.45 14 9V13.47L15.21 13.6L19.15 15.79C19.68 16.03 20 16.56 20 17.14V20.5M20 2H4C2.9 2 2 2.9 2 4V12C2 13.11 2.9 14 4 14H8V12L4 12L4 4H20L20 12H18V14H20V13.96L20.04 14C21.13 14 22 13.09 22 12V4C22 2.9 21.11 2 20 2Z",d7="M10,9A1,1 0 0,1 11,8A1,1 0 0,1 12,9V13.47L13.21,13.6L18.15,15.79C18.68,16.03 19,16.56 19,17.14V21.5C18.97,22.32 18.32,22.97 17.5,23H11C10.62,23 10.26,22.85 10,22.57L5.1,18.37L5.84,17.6C6.03,17.39 6.3,17.28 6.58,17.28H6.8L10,19V9M9,12.44V9A2,2 0 0,1 11,7A2,2 0 0,1 13,9V12.44C14.19,11.75 15,10.47 15,9A4,4 0 0,0 11,5A4,4 0 0,0 7,9C7,10.47 7.81,11.75 9,12.44Z";var J4="M8.5 4.5L5.4 9.5L8.5 14.7L5.2 20.5L3.4 19.6L6.1 14.7L3 9.5L6.7 3.6L8.5 4.5M14.7 4.4L11.6 9.5L14.7 14.5L11.4 20.3L9.6 19.4L12.3 14.5L9.2 9.5L12.9 3.5L14.7 4.4M21 4.4L17.9 9.5L21 14.5L17.7 20.3L15.9 19.4L18.6 14.5L15.5 9.5L19.2 3.5L21 4.4";var e9="M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z";var $8="M7,2C8.78,2 9.67,4.16 8.42,5.42C7.16,6.67 5,5.78 5,4A2,2 0 0,1 7,2M5.5,7H8.5A2,2 0 0,1 10.5,9V14.5H9V22H5V14.5H3.5V9A2,2 0 0,1 5.5,7M19,8H21L18,4L15,8H17V16H15L18,20L21,16H19M22,2H14V4H22M22,20H14V22H22";var X0="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z";var l7="M11,0V4H13V0H11M18.3,2.29L15.24,5.29L16.64,6.71L19.7,3.71L18.3,2.29M5.71,2.29L4.29,3.71L7.29,6.71L8.71,5.29L5.71,2.29M12,6A4,4 0 0,0 8,10V16H6V18H9V23H11V18H13V23H15V18H18V16H16V10A4,4 0 0,0 12,6M2,9V11H6V9H2M18,9V11H22V9H18Z";var O8="M6 20H12V21C12 21.55 11.55 22 11 22H7C6.45 22 6 21.55 6 21V20M11 14.89V16H7V13.58C5.23 12.81 4 11.05 4 9C4 6.24 6.24 4 9 4C9.9 4 10.73 4.26 11.46 4.67C12 4.2 12.66 3.81 13.35 3.5C12.16 2.57 10.65 2 9 2C5.13 2 2 5.13 2 9C2 11.38 3.19 13.47 5 14.74V17C5 17.55 5.45 18 6 18H12C12.55 18 13 17.55 13 17V16.32C12.25 15.96 11.57 15.5 11 14.89M20.92 9.94L20.42 8.3L21.72 7.22L20.04 7.18L19.41 5.6L18.85 7.21L17.17 7.32L18.5 8.35L18.1 10L19.5 9.03L20.92 9.94M19.12 12.25C17.79 12.03 16.58 11.24 15.85 9.97C15.12 8.71 15.05 7.25 15.5 5.97C15.64 5.63 15.34 5.29 15 5.34C11.56 6 10 10.13 12.22 12.95C14.03 15.19 17.5 15.27 19.39 13C19.62 12.74 19.47 12.3 19.12 12.25Z";var J0="M20,11H23V13H20V11M1,11H4V13H1V11M13,1V4H11V1H13M4.92,3.5L7.05,5.64L5.63,7.05L3.5,4.93L4.92,3.5M16.95,5.63L19.07,3.5L20.5,4.93L18.37,7.05L16.95,5.63M12,6A6,6 0 0,1 18,12C18,14.22 16.79,16.16 15,17.2V19A1,1 0 0,1 14,20H10A1,1 0 0,1 9,19V17.2C7.21,16.16 6,14.22 6,12A6,6 0 0,1 12,6M14,21V22A1,1 0 0,1 13,23H11A1,1 0 0,1 10,22V21H14M11,18H13V15.87C14.73,15.43 16,13.86 16,12A4,4 0 0,0 12,8A4,4 0 0,0 8,12C8,13.86 9.27,15.43 11,15.87V18Z",t9="M12,2A7,7 0 0,1 19,9C19,11.38 17.81,13.47 16,14.74V17A1,1 0 0,1 15,18H9A1,1 0 0,1 8,17V14.74C6.19,13.47 5,11.38 5,9A7,7 0 0,1 12,2M9,21V20H15V21A1,1 0 0,1 14,22H10A1,1 0 0,1 9,21M12,4A5,5 0 0,0 7,9C7,11.05 8.23,12.81 10,13.58V16H14V13.58C15.77,12.81 17,11.05 17,9A5,5 0 0,0 12,4Z";var p7="M11 15H6L13 1V9H18L11 23V15Z";var C9="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z";var m7="M8 7C6.9 7 6 7.9 6 9V15C6 16.11 6.9 17 8 17H11V15H8V9H11V7H8M14 7C12.9 7 12 7.9 12 9V15C12 16.11 12.9 17 14 17H16C17.11 17 18 16.11 18 15V9C18 7.9 17.11 7 16 7H14M14 9H16V15H14V9",e0="M5,7A2,2 0 0,0 3,9V15A2,2 0 0,0 5,17H8V15H5V9H8V7H5M11,7A2,2 0 0,0 9,9V15A2,2 0 0,0 11,17H13A2,2 0 0,0 15,15V9A2,2 0 0,0 13,7H11M11,9H13V15H11V9M16,10.5V12H19V13.5H17.5A1.5,1.5 0 0,0 16,15V18H20.5V16.5H17.5V15H19A1.5,1.5 0 0,0 20.5,13.5V12A1.5,1.5 0 0,0 19,10.5H16Z",H9="M21,16H3V4H21M21,2H3C1.89,2 1,2.89 1,4V16A2,2 0 0,0 3,18H10V20H8V22H16V20H14V18H21A2,2 0 0,0 23,16V4C23,2.89 22.1,2 21,2Z";var V9="M14,19H18V5H14M6,19H10V5H6V19Z";var T8="M18.5 3.5L20.5 5.5L5.5 20.5L3.5 18.5L18.5 3.5M7 4C8.66 4 10 5.34 10 7C10 8.66 8.66 10 7 10C5.34 10 4 8.66 4 7C4 5.34 5.34 4 7 4M17 14C18.66 14 20 15.34 20 17C20 18.66 18.66 20 17 20C15.34 20 14 18.66 14 17C14 15.34 15.34 14 17 14M7 6C6.45 6 6 6.45 6 7C6 7.55 6.45 8 7 8C7.55 8 8 7.55 8 7C8 6.45 7.55 6 7 6M17 16C16.45 16 16 16.45 16 17C16 17.55 16.45 18 17 18C17.55 18 18 17.55 18 17C18 16.45 17.55 16 17 16Z";var r9="M8,5.14V19.14L19,12.14L8,5.14Z";var i9="M3,5V19L11,12M13,19H16V5H13M18,5V19H21V5";var P8="M8 1.5C6.15 1.5 4.65 3 4.65 4.85C4.65 6.7 6.15 8.2 8 8.2H9.53C9.92 8.2 10.29 8.3 10.61 8.5H12.63C12.05 7.45 10.86 6.75 9.53 6.75H8C7 6.75 6.15 5.77 6.15 4.75C6.15 3.73 7 3 8 3V1.5M12.85 2C12.85 3 12 3.85 11 3.85V5.35C12.92 5.35 14.5 6.7 14.89 8.5H16.42C16.12 6.67 14.96 5.15 13.35 4.38C13.97 3.77 14.35 2.93 14.35 2H12.85M3 10V12H5V19C5 20.11 5.9 21 7 21H17C18.11 21 19 20.11 19 19V12H21V10H3M7 12H17V19H7V12Z";var e3="M16.56,5.44L15.11,6.89C16.84,7.94 18,9.83 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12C6,9.83 7.16,7.94 8.88,6.88L7.44,5.44C5.36,6.88 4,9.28 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,9.28 18.64,6.88 16.56,5.44M13,3H11V13H13";var y2="M16,7V3H14V7H10V3H8V7H8C7,7 6,8 6,9V14.5L9.5,18V21H14.5V18L18,14.5V9C18,8 17,7 16,7Z";var t0="M20.84 22.73L15.31 17.2L14.5 18V21H9.5V18L6 14.5V9C6 8.7 6.1 8.41 6.25 8.14L1.11 3L2.39 1.73L22.11 21.46L20.84 22.73M18 14.5V9C18 8 17 7 16 7V3H14V7H10.2L17.85 14.65L18 14.5M10 3H8V4.8L10 6.8V3Z";var L9="M12,0C8.96,0 6.21,1.23 4.22,3.22L5.63,4.63C7.26,3 9.5,2 12,2C14.5,2 16.74,3 18.36,4.64L19.77,3.23C17.79,1.23 15.04,0 12,0M7.05,6.05L8.46,7.46C9.37,6.56 10.62,6 12,6C13.38,6 14.63,6.56 15.54,7.46L16.95,6.05C15.68,4.78 13.93,4 12,4C10.07,4 8.32,4.78 7.05,6.05M12,15A2,2 0 0,1 10,13A2,2 0 0,1 12,11A2,2 0 0,1 14,13A2,2 0 0,1 12,15M15,9H9A1,1 0 0,0 8,10V22A1,1 0 0,0 9,23H15A1,1 0 0,0 16,22V10A1,1 0 0,0 15,9Z";var o9="M12,5C16.97,5 21,7.69 21,11C21,12.68 19.96,14.2 18.29,15.29C19.36,14.42 20,13.32 20,12.13C20,9.29 16.42,7 12,7V10L8,6L12,2V5M12,19C7.03,19 3,16.31 3,13C3,11.32 4.04,9.8 5.71,8.71C4.64,9.58 4,10.68 4,11.88C4,14.71 7.58,17 12,17V14L16,18L12,22V19Z";var R8="M10.74,11.72C11.21,12.95 11.16,14.23 9.75,14.74C6.85,15.81 6.2,13 6.16,12.86L10.74,11.72M5.71,10.91L10.03,9.84C9.84,8.79 10.13,7.74 10.13,6.5C10.13,4.82 8.8,1.53 6.68,2.06C4.26,2.66 3.91,5.35 4,6.65C4.12,7.95 5.64,10.73 5.71,10.91M17.85,19.85C17.82,20 17.16,22.8 14.26,21.74C12.86,21.22 12.8,19.94 13.27,18.71L17.85,19.85M20,13.65C20.1,12.35 19.76,9.65 17.33,9.05C15.22,8.5 13.89,11.81 13.89,13.5C13.89,14.73 14.17,15.78 14,16.83L18.3,17.9C18.38,17.72 19.89,14.94 20,13.65Z";var B8="M3,21H6V18H3M8,21H11V14H8M13,21H16V9H13M18,21H21V3H18V21Z";var a9="M16.5,21C13.5,21 12.31,16.76 11.05,12.28C10.14,9.04 9,5 7.5,5C4.11,5 4,11.93 4,12H2C2,11.63 2.06,3 7.5,3C10.5,3 11.71,7.25 12.97,11.74C13.83,14.8 15,19 16.5,19C19.94,19 20.03,12.07 20.03,12H22.03C22.03,12.37 21.97,21 16.5,21Z";var n9="M16,18H18V6H16M6,18L14.5,12L6,6V18Z";var M9="M6,18V6H8V18H6M9.5,12L18,6V18L9.5,12Z";var s9="M23,12H17V10L20.39,6H17V4H23V6L19.62,10H23V12M15,16H9V14L12.39,10H9V8H15V10L11.62,14H15V16M7,20H1V18L4.39,14H1V12H7V14L3.62,18H7V20Z";var d9="M12 4C16.41 4 20 7.59 20 12S16.41 20 12 20 4 16.41 4 12 7.59 4 12 4M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M12 11C11.45 11 11 11.45 11 12S11.45 13 12 13 13 12.55 13 12 12.55 11 12 11M10.72 9.3C11.11 9.11 11.54 9 12 9S12.89 9.11 13.29 9.3L14 8.57C13.43 8.22 12.74 8 12 8S10.58 8.22 10 8.57L10.72 9.3M15 12C15 12.46 14.89 12.89 14.7 13.29L15.43 14C15.79 13.43 16 12.74 16 12S15.79 10.58 15.43 10L14.7 10.72C14.89 11.11 15 11.54 15 12M9 12C9 11.54 9.11 11.11 9.3 10.72L8.57 10C8.22 10.58 8 11.26 8 12S8.22 13.43 8.57 14L9.3 13.29C9.11 12.89 9 12.46 9 12M13.29 14.7C12.89 14.89 12.46 15 12 15S11.11 14.89 10.72 14.7L10 15.43C10.58 15.79 11.26 16 12 16S13.43 15.79 14 15.43L13.29 14.7M16.89 8.53L16.17 9.25C16.69 10.04 17 11 17 12S16.69 13.96 16.17 14.75L16.89 15.47C17.59 14.5 18 13.3 18 12S17.59 9.5 16.89 8.53M9.25 7.83C10.04 7.31 11 7 12 7S13.96 7.31 14.75 7.83L15.47 7.11C14.5 6.42 13.3 6 12 6S9.5 6.42 8.53 7.11L9.25 7.83M14.75 16.17C13.96 16.69 13 17 12 17S10.04 16.69 9.25 16.17L8.53 16.89C9.5 17.59 10.7 18 12 18S14.5 17.59 15.47 16.89L14.75 16.17M7.83 14.75C7.31 13.96 7 13 7 12S7.31 10.04 7.83 9.25L7.11 8.53C6.42 9.5 6 10.7 6 12S6.42 14.5 7.11 15.47L7.83 14.75Z",l9="M10 4C14.4 4 18 7.6 18 12S14.4 20 10 20 2 16.4 2 12 5.6 4 10 4M10 2C4.5 2 0 6.5 0 12S4.5 22 10 22 20 17.5 20 12 15.5 2 10 2M10 11C9.4 11 9 11.4 9 12S9.4 13 10 13 11 12.6 11 12 10.6 11 10 11M8.7 9.3C9.1 9.1 9.5 9 10 9S10.9 9.1 11.3 9.3L12 8.6C11.4 8.2 10.7 8 10 8S8.6 8.2 8 8.6L8.7 9.3M13 12C13 12.5 12.9 12.9 12.7 13.3L13.4 14C13.8 13.4 14 12.7 14 12S13.8 10.6 13.4 10L12.7 10.7C12.9 11.1 13 11.5 13 12M7 12C7 11.5 7.1 11.1 7.3 10.7L6.6 10C6.2 10.6 6 11.3 6 12S6.2 13.4 6.6 14L7.3 13.3C7.1 12.9 7 12.5 7 12M11.3 14.7C10.9 14.9 10.5 15 10 15S9.1 14.9 8.7 14.7L8 15.4C8.6 15.8 9.3 16 10 16S11.4 15.8 12 15.4L11.3 14.7M14.9 8.5L14.2 9.2C14.7 10 15 11 15 12S14.7 14 14.2 14.8L14.9 15.5C15.6 14.5 16 13.3 16 12S15.6 9.5 14.9 8.5M7.2 7.8C8 7.3 9 7 10 7S12 7.3 12.8 7.8L13.5 7.1C12.5 6.4 11.3 6 10 6S7.5 6.4 6.5 7.1L7.2 7.8M12.8 16.2C12 16.7 11 17 10 17S8 16.7 7.2 16.2L6.5 16.9C7.5 17.6 8.7 18 10 18S12.5 17.6 13.5 16.9L12.8 16.2M5.8 14.8C5.3 14 5 13 5 12S5.3 10 5.8 9.2L5.1 8.5C4.4 9.5 4 10.7 4 12S4.4 14.5 5.1 15.5L5.8 14.8M24 7H22V13H24V8M24 15H22V17H24V15Z";var c7="M8 17.85C8 19.04 7.11 20 6 20S4 19.04 4 17.85C4 16.42 6 14 6 14S8 16.42 8 17.85M16.46 12V10.56L18.46 9.43L20.79 10.05L21.31 8.12L19.54 7.65L20 5.88L18.07 5.36L17.45 7.69L15.45 8.82L13 7.38V5.12L14.71 3.41L13.29 2L12 3.29L10.71 2L9.29 3.41L11 5.12V7.38L8.5 8.82L6.5 7.69L5.92 5.36L4 5.88L4.47 7.65L2.7 8.12L3.22 10.05L5.55 9.43L7.55 10.56V12H2V13H22V12H16.46M9.5 12V10.56L12 9.11L14.5 10.56V12H9.5M20 17.85C20 19.04 19.11 20 18 20S16 19.04 16 17.85C16 16.42 18 14 18 14S20 16.42 20 17.85M14 20.85C14 22.04 13.11 23 12 23S10 22.04 10 20.85C10 19.42 12 17 12 17S14 19.42 14 20.85Z";var F8="M11,2V4.07C7.38,4.53 4.53,7.38 4.07,11H2V13H4.07C4.53,16.62 7.38,19.47 11,19.93V22H13V19.93C16.62,19.47 19.47,16.62 19.93,13H22V11H19.93C19.47,7.38 16.62,4.53 13,4.07V2M11,6.08V8H13V6.09C15.5,6.5 17.5,8.5 17.92,11H16V13H17.91C17.5,15.5 15.5,17.5 13,17.92V16H11V17.91C8.5,17.5 6.5,15.5 6.08,13H8V11H6.09C6.5,8.5 8.5,6.5 11,6.08M12,11A1,1 0 0,0 11,12A1,1 0 0,0 12,13A1,1 0 0,0 13,12A1,1 0 0,0 12,11Z";var p9="M8.16,3L6.75,4.41L9.34,7H4C2.89,7 2,7.89 2,9V19C2,20.11 2.89,21 4,21H20C21.11,21 22,20.11 22,19V9C22,7.89 21.11,7 20,7H14.66L17.25,4.41L15.84,3L12,6.84L8.16,3M4,9H17V19H4V9M19.5,9A1,1 0 0,1 20.5,10A1,1 0 0,1 19.5,11A1,1 0 0,1 18.5,10A1,1 0 0,1 19.5,9M19.5,12A1,1 0 0,1 20.5,13A1,1 0 0,1 19.5,14A1,1 0 0,1 18.5,13A1,1 0 0,1 19.5,12Z";var Q1="M15 13V5A3 3 0 0 0 9 5V13A5 5 0 1 0 15 13M12 4A1 1 0 0 1 13 5V8H11V5A1 1 0 0 1 12 4Z",D8="M17 13V7H19V13H17M17 17V15H19V17H17M13 13V5C13 3.3 11.7 2 10 2S7 3.3 7 5V13C4.8 14.7 4.3 17.8 6 20S10.8 22.7 13 21 15.7 16.2 14 14C13.7 13.6 13.4 13.3 13 13M10 4C10.6 4 11 4.4 11 5V8H9V5C9 4.4 9.4 4 10 4Z";var t3="M12,20A7,7 0 0,1 5,13A7,7 0 0,1 12,6A7,7 0 0,1 19,13A7,7 0 0,1 12,20M19.03,7.39L20.45,5.97C20,5.46 19.55,5 19.04,4.56L17.62,6C16.07,4.74 14.12,4 12,4A9,9 0 0,0 3,13A9,9 0 0,0 12,22C17,22 21,17.97 21,13C21,10.88 20.26,8.93 19.03,7.39M11,14H13V8H11M15,1H9V3H15V1Z";var m9="M16,21H8A1,1 0 0,1 7,20V12.07L5.7,13.12C5.31,13.5 4.68,13.5 4.29,13.12L1.46,10.29C1.07,9.9 1.07,9.27 1.46,8.88L7.34,3H9C9,4.1 10.34,5 12,5C13.66,5 15,4.1 15,3H16.66L22.54,8.88C22.93,9.27 22.93,9.9 22.54,10.29L19.71,13.12C19.32,13.5 18.69,13.5 18.3,13.12L17,12.07V20A1,1 0 0,1 16,21M20.42,9.58L16.11,5.28C15.8,5.63 15.43,5.94 15,6.2C14.16,6.7 13.13,7 12,7C10.3,7 8.79,6.32 7.89,5.28L3.58,9.58L5,11L8,9H9V19H15V9H16L19,11L20.42,9.58Z";var c9="M3,17V19H9V17H3M3,5V7H13V5H3M13,21V19H21V17H13V15H11V21H13M7,9V11H3V13H7V15H9V9H7M21,13V11H11V13H21M15,9H17V7H21V5H17V3H15V9Z";var A9="M18,7V4A2,2 0 0,0 16,2H8A2,2 0 0,0 6,4V7H5V13L8,19V22H16V19L19,13V7H18M8,4H16V7H14V5H13V7H11V5H10V7H8V4Z";var S2="M14,3.23V5.29C16.89,6.15 19,8.83 19,12C19,15.17 16.89,17.84 14,18.7V20.77C18,19.86 21,16.28 21,12C21,7.72 18,4.14 14,3.23M16.5,12C16.5,10.23 15.5,8.71 14,7.97V16C15.5,15.29 16.5,13.76 16.5,12M3,9V15H7L12,20V4L7,9H3Z";var u9="M3,9H7L12,4V20L7,15H3V9M14,11H22V13H14V11Z";var N2="M12,4L9.91,6.09L12,8.18M4.27,3L3,4.27L7.73,9H3V15H7L12,20V13.27L16.25,17.53C15.58,18.04 14.83,18.46 14,18.7V20.77C15.38,20.45 16.63,19.82 17.68,18.96L19.73,21L21,19.73L12,10.73M19,12C19,12.94 18.8,13.82 18.46,14.64L19.97,16.15C20.62,14.91 21,13.5 21,12C21,7.72 18,4.14 14,3.23V5.29C16.89,6.15 19,8.83 19,12M16.5,12C16.5,10.23 15.5,8.71 14,7.97V10.18L16.45,12.63C16.5,12.43 16.5,12.21 16.5,12Z",v9="M3,9H7L12,4V20L7,15H3V9M14,11H17V8H19V11H22V13H19V16H17V13H14V11Z";var m5="M12,20A6,6 0 0,1 6,14C6,10 12,3.25 12,3.25C12,3.25 18,10 18,14A6,6 0 0,1 12,20Z",C0="M10 3.25C10 3.25 16 10 16 14C16 17.31 13.31 20 10 20S4 17.31 4 14C4 10 10 3.25 10 3.25M20 7V13H18V7H20M18 17H20V15H18V17Z";var A7="M21.75 16.25L17 21L14.25 18L15.41 16.84L17 18.43L20.59 14.84L21.75 16.25M17.62 12C16.31 8.1 12 3.25 12 3.25S6 10 6 14C6 17.31 8.69 20 12 20H12.34C12.12 19.36 12 18.7 12 18C12 14.82 14.5 12.22 17.62 12Z";var C3="M20.84 22.73L16.29 18.18C15.2 19.3 13.69 20 12 20C8.69 20 6 17.31 6 14C6 12.67 6.67 11.03 7.55 9.44L1.11 3L2.39 1.73L22.11 21.46L20.84 22.73M18 14C18 10 12 3.25 12 3.25S10.84 4.55 9.55 6.35L17.95 14.75C18 14.5 18 14.25 18 14Z";var c5="M12,3.25C12,3.25 6,10 6,14C6,17.32 8.69,20 12,20A6,6 0 0,0 18,14C18,10 12,3.25 12,3.25M14.47,9.97L15.53,11.03L9.53,17.03L8.47,15.97M9.75,10A1.25,1.25 0 0,1 11,11.25A1.25,1.25 0 0,1 9.75,12.5A1.25,1.25 0 0,1 8.5,11.25A1.25,1.25 0 0,1 9.75,10M14.25,14.5A1.25,1.25 0 0,1 15.5,15.75A1.25,1.25 0 0,1 14.25,17A1.25,1.25 0 0,1 13,15.75A1.25,1.25 0 0,1 14.25,14.5Z";var h9="M19,14.5C19,14.5 21,16.67 21,18A2,2 0 0,1 19,20A2,2 0 0,1 17,18C17,16.67 19,14.5 19,14.5M5,18V9A2,2 0 0,1 3,7A2,2 0 0,1 5,5V4A2,2 0 0,1 7,2H9A2,2 0 0,1 11,4V5H19A2,2 0 0,1 21,7V9L21,11A1,1 0 0,1 22,12A1,1 0 0,1 21,13H17A1,1 0 0,1 16,12A1,1 0 0,1 17,11V9H11V18H12A2,2 0 0,1 14,20V22H2V20A2,2 0 0,1 4,18H5Z";var H3="M17.75,4.09L15.22,6.03L16.13,9.09L13.5,7.28L10.87,9.09L11.78,6.03L9.25,4.09L12.44,4L13.5,1L14.56,4L17.75,4.09M21.25,11L19.61,12.25L20.2,14.23L18.5,13.06L16.8,14.23L17.39,12.25L15.75,11L17.81,10.95L18.5,9L19.19,10.95L21.25,11M18.97,15.95C19.8,15.87 20.69,17.05 20.16,17.8C19.84,18.25 19.5,18.67 19.08,19.07C15.17,23 8.84,23 4.94,19.07C1.03,15.17 1.03,8.83 4.94,4.93C5.34,4.53 5.76,4.17 6.21,3.85C6.96,3.32 8.14,4.21 8.06,5.04C7.79,7.9 8.75,10.87 10.95,13.06C13.14,15.26 16.1,16.22 18.97,15.95M17.33,17.97C14.5,17.81 11.7,16.64 9.53,14.5C7.36,12.31 6.2,9.5 6.04,6.68C3.23,9.82 3.34,14.64 6.35,17.66C9.37,20.67 14.19,20.78 17.33,17.97Z";var A5="M4,10A1,1 0 0,1 3,9A1,1 0 0,1 4,8H12A2,2 0 0,0 14,6A2,2 0 0,0 12,4C11.45,4 10.95,4.22 10.59,4.59C10.2,5 9.56,5 9.17,4.59C8.78,4.2 8.78,3.56 9.17,3.17C9.9,2.45 10.9,2 12,2A4,4 0 0,1 16,6A4,4 0 0,1 12,10H4M19,12A1,1 0 0,0 20,11A1,1 0 0,0 19,10C18.72,10 18.47,10.11 18.29,10.29C17.9,10.68 17.27,10.68 16.88,10.29C16.5,9.9 16.5,9.27 16.88,8.88C17.42,8.34 18.17,8 19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14H5A1,1 0 0,1 4,13A1,1 0 0,1 5,12H19M18,18H4A1,1 0 0,1 3,17A1,1 0 0,1 4,16H18A3,3 0 0,1 21,19A3,3 0 0,1 18,22C17.17,22 16.42,21.66 15.88,21.12C15.5,20.73 15.5,20.1 15.88,19.71C16.27,19.32 16.9,19.32 17.29,19.71C17.47,19.89 17.72,20 18,20A1,1 0 0,0 19,19A1,1 0 0,0 18,18Z";var f9="M2.28,3L1,4.27L2.47,5.74C2.04,6 1.61,6.29 1.2,6.6L3,9C3.53,8.6 4.08,8.25 4.66,7.93L6.89,10.16C6.15,10.5 5.44,10.91 4.8,11.4L6.6,13.8C7.38,13.22 8.26,12.77 9.2,12.47L11.75,15C10.5,15.07 9.34,15.5 8.4,16.2L12,21L14.46,17.73L17.74,21L19,19.72M12,3C9.85,3 7.8,3.38 5.9,4.07L8.29,6.47C9.5,6.16 10.72,6 12,6C15.38,6 18.5,7.11 21,9L22.8,6.6C19.79,4.34 16.06,3 12,3M12,9C11.62,9 11.25,9 10.88,9.05L14.07,12.25C15.29,12.53 16.43,13.07 17.4,13.8L19.2,11.4C17.2,9.89 14.7,9 12,9Z";var H0=class{constructor(){this.states={};this.entities={};this.devices={};this.darkMode=!1;this.fixtures=[];this.owners=new Map;this.listeners=new Set;this.t0=Date.now();this.emitQueued=!1;this.frozen=!1}add(V){this.fixtures.push(V),this.devices={...this.devices,[V.device.id]:V.device};for(let r of V.extraDevices??[])this.devices[r.id]=r;let e={...this.entities},t={...this.states},C=new Date().toISOString();for(let r of V.entities)e[r.entity_id]={entity_id:r.entity_id,device_id:V.device.id,platform:V.platform,has_entity_name:!0,...r.reg},t[r.entity_id]={entity_id:r.entity_id,state:r.state,attributes:r.attributes??{},last_changed:C,last_updated:C},this.owners.set(r.entity_id,V);return this.entities=e,this.states=t,this.snap=void 0,this}ctx(){return{get:V=>this.states[V],set:(V,e,t)=>this.set(V,e,t),time:(Date.now()-this.t0)/1e3}}set(V,e,t){let C=this.states[V];if(!C)return;let r=e??C.state,i=t?{...C.attributes,...t}:C.attributes;if(r===C.state&&i===C.attributes)return;let L=new Date().toISOString();this.states={...this.states,[V]:{...C,state:r,attributes:i,last_updated:L,last_changed:r!==C.state?L:C.last_changed}},this.snap=void 0,this.queueEmit()}backdate(V,e){let t=this.states[V];if(!t)return;let C=new Date(Date.now()-e).toISOString();this.states={...this.states,[V]:{...t,last_changed:C,last_updated:C}},this.snap=void 0,this.queueEmit()}queueEmit(){this.emitQueued||(this.emitQueued=!0,queueMicrotask(()=>{this.emitQueued=!1;let V=this.snapshot();for(let e of this.listeners)e(V)}))}setDarkMode(V){this.darkMode=V,this.snap=void 0,this.queueEmit()}snapshot(){return this.snap?this.snap:(this.snap={states:this.states,entities:this.entities,devices:this.devices,config:{unit_system:{temperature:"\xB0F",length:"mi",volume:"gal",mass:"lb"},currency:"USD",time_zone:Intl.DateTimeFormat().resolvedOptions().timeZone,version:"demo"},locale:{language:navigator.language||"en-US"},language:"en",themes:{darkMode:this.darkMode},callService:(V,e,t={},C)=>this.callService(V,e,t,C),callWS:V=>this.callWS(V)},this.snap)}async callService(V,e,t={},C){let r=[].concat(t.entity_id??C?.entity_id??[]),i=new Set;for(let L of r){let o=this.owners.get(L);!o||i.has(o)||(i.add(o),await new Promise(a=>setTimeout(a,120)),o.service?.(this.ctx(),V,e,{...t,entity_id:L}))}}async callWS(V){for(let e of this.fixtures){let t=e.ws?.(this.ctx(),V);if(t!==void 0)return t}return{}}step(V=1){let e=this.ctx();for(let t of this.fixtures)t.tick?.(e,V)}subscribe(V){if(this.listeners.add(V),!this.timer){let e=Date.now();this.timer=setInterval(()=>{let t=Date.now(),C=(t-e)/1e3;e=t,this.frozen||this.step(C)},1e3)}return V(this.snapshot()),()=>{this.listeners.delete(V),!this.listeners.size&&this.timer&&(clearInterval(this.timer),this.timer=void 0)}}};function K(H,V,e,t,C={}){return{id:H,name:t,name_by_user:null,manufacturer:V,model:e,model_id:null,sw_version:null,hw_version:null,serial_number:null,area_id:null,via_device_id:null,...C}}function V0(H,V,e,t){let C=V-H,r=e*t;return Math.abs(C)<=r?V:H+Math.sign(C)*r}var f1=z4,N1=X0,b2=C0,dV=0,t1=class extends I1{constructor(){super();this.uid=`aa${(++dV).toString(36)}`;this.roles={};this._seen=new Map;this._pending=new Map;this._pendingTimers=new Map;this._forced=!1;this._visible=!1,this._nonce=0}renderOverlay(){return Z}renderControls(){return Z}stats(){return[]}alerts(){return[]}statusText(){let e=this.ent(this.primaryRole);return e?this.h?.formatEntityState?.(e)??e.state:"Not found"}isOn(){let e=this.ent(this.primaryRole);return!!e&&!["off","unavailable","unknown","standby"].includes(e.state)}hasPower(){return!0}togglePower(){let e=this.roles[this.primaryRole];if(!e)return;let t=e.split(".")[0],C=this.isOn();this.setPending("power",!C),this.call(t,C?"turn_off":"turn_on",{entity_id:e})}wantsAnimation(){return!1}onFrame(e,t){}syncEffects(e){}demoFixture(){}extraWatched(){return[]}extraCandidates(e){return[]}isFound(){let e=this.roles[this.primaryRole];return!!e&&!!this.h?.states[e]}defaultDevice(e){}afterResolve(e){}handleStageTap(){return!1}setConfig(e){if(!e)throw new Error("Invalid configuration");if(e.entities&&typeof e.entities!="object")throw new Error("`entities` must be a mapping of role: entity_id");this._config=e,this._rolesFor=void 0,this.setupDemo()}getCardSize(){return 8}getGridOptions(){return{columns:12,rows:"auto",min_columns:6}}get h(){return this._config?.demo?this._demoSnap:this.hass}get dark(){return!!this.h?.themes?.darkMode}get animationsEnabled(){return this._config?.animations!==!1&&!S8()}ent(e){let t=this.roles[e];return t?this.h?.states[t]:void 0}has(e){return H1(this.ent(e))}st(e){return this.ent(e)?.state}num(e,t){let C=this.ent(e);if(!H1(C))return;let r=t?C.attributes[t]:C.state,i=typeof r=="number"?r:parseFloat(r);return Number.isFinite(i)?i:void 0}attr(e,t){return this.ent(e)?.attributes[t]}isTrue(e){let t=this.st(e);return t==="on"||t==="true"||t==="open"||t==="problem"}eid(e){return this.roles[e]}fmt(e,t=0){if(e===void 0||Number.isNaN(e))return"\u2014";let C=this.h?.locale?.language||void 0;try{return new Intl.NumberFormat(C,{maximumFractionDigits:t,minimumFractionDigits:t}).format(e)}catch{return e.toFixed(t)}}setPending(e,t,C=1e4){this._pending.set(e,{value:t,until:Date.now()+C}),clearTimeout(this._pendingTimers.get(e)),this._pendingTimers.set(e,setTimeout(()=>{this._pendingTimers.delete(e),this.requestUpdate()},C+50)),this.requestUpdate()}pending(e,t){let C=this._pending.get(e);return C?Date.now()>C.until||C.value===t?(this._pending.delete(e),t):C.value:t}clearPending(e){this._pending.delete(e)}async call(e,t,C){let r=this.h;if(r)try{await r.callService(e,t,C)}catch(i){this._pending.clear(),this.requestUpdate();let L=`${e}.${t} failed: ${i?.message??i}`;this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:L},bubbles:!0,composed:!0})),console.warn("[animated-appliances]",L)}}moreInfo(e){!e||this._config?.demo||this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}setupDemo(){let e=!!this._config?.demo;if(e&&!this._demo){let t=this.demoFixture();t&&(this._demo=new H0().add(t),this._demo.darkMode=!!this.hass?.themes?.darkMode,this.isConnected&&(this._demoUnsub=this._demo.subscribe(C=>this._demoSnap=C)))}else!e&&this._demo&&(this._demoUnsub?.(),this._demoUnsub=void 0,this._demo=void 0,this._demoSnap=void 0)}resolve(){let e=this.h,t=this._config;if(!e||!t)return;let C=Object.keys(e.states).length,r=this._rolesFor;if(r&&r.entities===e.entities&&r.devices===e.devices&&r.config===t&&r.count===C)return;this._rolesFor={entities:e.entities,devices:e.devices,config:t,count:C};let i=this._config?.demo?t.device&&e.devices?.[t.device]?t.device:Object.keys(e.devices??{})[0]:void 0;this.deviceId=i??x8(e,t)??(t.entity?void 0:this.defaultDevice(e));let L=this.deviceId?q1(e,this.deviceId):[];!L.length&&t.entity&&(L=I4(e,t.entity)),L=[...L,...this.extraCandidates(e)];let o={...t.entities??{}};t.entity&&!o[this.primaryRole]&&e.states[t.entity]&&(o[this.primaryRole]=t.entity),this.roles=N4(e,L,this.roleSpecs,o);let a=this.roles[this.primaryRole],n=Object.keys(this.roleSpecs).filter(M=>!this.roles[M]&&this.roleSpecs[M].nearby);if(a&&n.length){let M=new Set(Object.values(this.roles)),s=I4(e,a).filter(l=>!M.has(l.entityId)),d=Object.fromEntries(n.map(l=>[l,this.roleSpecs[l]]));Object.assign(this.roles,N4(e,s,d))}this.afterResolve(e)}watchedIds(){return[...Object.values(this.roles),...this.extraWatched()]}requestUpdate(...e){e[0]===void 0&&(this._forced=!0),super.requestUpdate(...e)}shouldUpdate(e){if(!this._config)return!1;if(this._forced)return this._forced=!1,!0;for(let C of e.keys())if(C!=="hass"&&C!=="_demoSnap")return!0;let t=this.h;if(!t)return!1;if(!this._rolesFor||this._rolesFor.entities!==t.entities||this._rolesFor.devices!==t.devices||Object.keys(t.states).length!==this._rolesFor.count||!!t.themes?.darkMode!==this._seenDark)return!0;for(let C of this.watchedIds())if(t.states[C]!==this._seen.get(C))return!0;return!1}willUpdate(e){if(super.willUpdate(e),e.has("hass")&&this._demo&&this.hass){let C=!!this.hass.themes?.darkMode;C!==this._demo.darkMode&&this._demo.setDarkMode(C)}this.resolve();let t=this.h;if(this._seen.clear(),t)for(let C of this.watchedIds())this._seen.set(C,t.states[C]);this._seenDark=!!t?.themes?.darkMode}connectedCallback(){super.connectedCallback(),this._demo&&!this._demoUnsub&&(this._demoUnsub=this._demo.subscribe(e=>this._demoSnap=e)),this._watcher=new i7(this,e=>{this._visible=e,this.ensureLoop()}),this._watcher.start()}disconnectedCallback(){super.disconnectedCallback(),this._watcher?.stop(),this._watcher=void 0,this._unsubFrame?.(),this._unsubFrame=void 0,this._ro?.disconnect(),this._ro=void 0,this._demoUnsub?.(),this._demoUnsub=void 0}updated(e){super.updated(e);let t=this.renderRoot.querySelector("canvas.fx")??void 0;t!==this._canvas&&(this._canvas=t,this._ro?.disconnect(),t?(this.field=new o7(t,this.viewBox[0],this.viewBox[1]),this._ro=new ResizeObserver(()=>{this.field?.resize(),this.field?.draw()}),this._ro.observe(t)):this.field=void 0),this.field&&(this.syncEffects(this.field),this.animationsEnabled||(this.field.clear(),this.field.prewarm(3),this.field.draw())),this.ensureLoop()}ensureLoop(){let e=this._visible&&this.animationsEnabled&&(this.wantsAnimation()||(this.field?.active??!1));e&&!this._unsubFrame?this._unsubFrame=y8((t,C)=>this.frame(t,C)):!e&&this._unsubFrame&&(this._unsubFrame(),this._unsubFrame=void 0)}frame(e,t){this.onFrame(e,t),this.field&&(this.field.update(e),this.field.draw()),!this.wantsAnimation()&&!(this.field?.active??!1)&&(this._unsubFrame?.(),this._unsubFrame=void 0)}onStageTap(){if(this.handleStageTap())return;let e=this._config?.stage_tap??"more-info";e==="toggle"&&this.hasPower()?this.togglePower():e==="more-info"&&this.moreInfo(this.roles[this.primaryRole])}cardTitle(){let e=this.h;if(this._config?.name)return this._config.name;let t=e&&this.deviceId?g8(e,this.deviceId):void 0;return t||this.ent(this.primaryRole)?.attributes.friendly_name||this.defaultName}renderHeader(){if(this._config?.show_header===!1)return Z;let e=this.pending("power",this.isOn()),t=this.has(this.primaryRole),C=this.alerts(),r=t?C.some(i=>i.tone!=="info")?"warn":e?"on":"":"";return f`<div class="header">
      <div class="titles">
        <div class="title">${this.cardTitle()}</div>
        <div class="subtitle"><span class="dot ${r}"></span><span>${this.statusText()}</span></div>
      </div>
      ${this.hasPower()&&t?f`<button
            class="power ${e?"on":""}"
            title=${e?"Turn off":"Turn on"}
            aria-label=${e?"Turn off":"Turn on"}
            aria-pressed=${e?"true":"false"}
            @click=${()=>this.togglePower()}
          >
            ${B(e3)}
          </button>`:Z}
    </div>`}renderStats(){if(this._config?.show_stats===!1)return Z;let e=this.stats();if(!e.length)return Z;let t=e.length,C=t<=4?t:3,r=t===4?2:Math.min(t,3),i=t<=3?t:t===4?2:3;return f`<div class="stats" style="--cols-stacked:${C};--cols-narrow:${r};--cols-split:${i}">
      ${e.map(L=>{let o=f`<div class="label">${L.icon?B(L.icon):Z}<span>${L.label}</span></div>
          <div class="value">${L.value}${L.unit?f`<span class="unit">${L.unit}</span>`:Z}</div>
          ${L.sub?f`<div class="sub">${L.sub}</div>`:Z}`;return L.entity&&!this._config?.demo?f`<button class="stat ${L.tone??""}" @click=${()=>this.moreInfo(L.entity)}>${o}</button>`:f`<div class="stat ${L.tone??""}">${o}</div>`})}
    </div>`}renderAlerts(){let e=this.alerts();return e.length?f`<div class="alerts" role="status">
      ${e.map(t=>f`<div class="alert ${t.tone??"warn"}">${B(t.icon??f1)}<span>${t.text}</span></div>`)}
    </div>`:Z}renderMissing(){return f`<div class="unavailable">
      <b>${this.defaultName}</b> not found.<br />
      Pick the device in the card editor, or set <code>entity:</code> / <code>entities:</code> in YAML.
      Add <code>demo: true</code> to preview the card with simulated data.
    </div>`}render(){if(!this._config)return Z;let t=!!this.h&&this.isFound(),[C,r]=this.viewBox,i=(this._config.layout??"auto")==="auto",L=this._config.show_controls!==!1;return f`<ha-card>
      <div class="shell ${i?"split":""}">
        ${this.renderHeader()}
        <div class="stage-wrap">
          <div
            class="stage ${this._visible?"":"paused"} ${this.animationsEnabled?"":"still"}"
            style="aspect-ratio:${C} / ${r}"
            role="button"
            tabindex="0"
            aria-label=${`${this.cardTitle()} details`}
            @click=${()=>this.onStageTap()}
            @keydown=${o=>(o.key==="Enter"||o.key===" ")&&this.onStageTap()}
          >
            ${this.renderStage()}
            <canvas class="fx"></canvas>
            <div class="overlay">${this.renderOverlay()}</div>
          </div>
        </div>
        <div class="side">
          ${t?f`${this.renderAlerts()}${this.renderStats()}${L?f`<div class="controls">${this.renderControls()}</div>`:Z}`:this.renderMissing()}
        </div>
      </div>
    </ha-card>`}bump(){this._nonce++}};t1.styles=V1,t1.properties={hass:{attribute:!1},_config:{state:!0},_visible:{state:!0},_demoSnap:{state:!0},_nonce:{state:!0}};var d1=G`
  .hero {
    position: absolute;
    top: 14px;
    display: grid;
    gap: 2px;
    pointer-events: none;
    color: var(--aa-fg);
    max-width: 46%;
  }
  .hero.right {
    right: 16px;
    text-align: right;
    justify-items: end;
  }
  .hero.left {
    left: 16px;
  }
  .hero .big {
    font-size: clamp(1.7rem, 8.5cqi, 2.7rem);
    font-weight: 300;
    letter-spacing: -0.6px;
    line-height: 1;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  .hero .u {
    font-size: 0.48em;
    font-weight: 400;
    margin-left: 2px;
    color: var(--aa-fg2);
    letter-spacing: 0;
  }
  .hero .cap {
    margin-top: 4px;
    font-size: 0.68rem;
    text-transform: uppercase;
    letter-spacing: 0.7px;
    color: var(--aa-fg2);
  }
  .hero .cap2 {
    font-size: 0.8rem;
    color: var(--aa-fg);
    opacity: 0.85;
    font-variant-numeric: tabular-nums;
  }
  @container (min-width: 620px) {
    .shell.split .hero .big {
      font-size: clamp(1.7rem, 4.6cqi, 2.7rem);
    }
  }
  /* Phone-width cards: keep the readout compact so it clears the appliance. */
  @container (max-width: 400px) {
    .hero {
      top: 10px;
      max-width: 34%;
    }
    .hero.left {
      left: 12px;
    }
    .hero.right {
      right: 12px;
    }
    .hero .big {
      font-size: clamp(1.2rem, 8cqi, 1.75rem);
    }
    .hero .cap {
      display: none;
    }
    .hero .cap2 {
      font-size: 0.72rem;
    }
  }
`;var lV={0:"abcdef",1:"bc",2:"abdeg",3:"abcdg",4:"bcfg",5:"acdfg",6:"acdefg",7:"abc",8:"abcdefg",9:"abcdfg","-":"g",_:"d"," ":"",A:"abcefg",b:"cdefg",C:"adef",c:"deg",d:"bcdeg",E:"adefg",F:"aefg",H:"bcefg",h:"cefg",L:"def",n:"ceg",o:"cdeg",P:"abefg",r:"eg",t:"defg",U:"bcdef",u:"cde",y:"bcdfg"};function pV(H,V,e){let t=e*.22,C=V/2,r=e/2,i=o=>[[t+r*.3,o],[t+e*.75,o-r],[H-t-e*.75,o-r],[H-t-r*.3,o],[H-t-e*.75,o+r],[t+e*.75,o+r]],L=(o,a,n)=>[[o,a+t+r*.3],[o+r,a+t+e*.75],[o+r,n-t-e*.75],[o,n-t-r*.3],[o-r,n-t-e*.75],[o-r,a+t+e*.75]];return{a:i(r),g:i(C),d:i(V-r),f:L(r,r,C),b:L(H-r,r,C),e:L(r,C,V-r),c:L(H-r,C,V-r)}}var E8=new Map;function mV(H,V,e,t){let C=`${H}|${V}|${e}|${t}`,r=E8.get(C);if(r)return r;let i=pV(H,V,e);r={};for(let[L,o]of Object.entries(i))r[L]=o.map(([a,n])=>`${(a+(V-n)*t).toFixed(2)},${n.toFixed(2)}`).join(" ");return E8.set(C,r),r}function u5(H,V,e,t,C,r,i=.28){let L=t*(r.weight??.18),o=mV(t,C,L,r.slant??.08),a=[...H],n=V,M=[];for(let s of a){if(s==="."||s===":"){let l=L*.55;s==="."?M.push(x`<circle cx=${n-t*i*.5} cy=${e+C-l} r=${l} fill=${r.on} />`):(M.push(x`<circle cx=${n-t*i*.5} cy=${e+C*.3} r=${l} fill=${r.on} />`),M.push(x`<circle cx=${n-t*i*.5} cy=${e+C*.7} r=${l} fill=${r.on} />`));continue}let d=lV[s]??"";M.push(x`<g transform="translate(${n.toFixed(2)} ${e.toFixed(2)})">
      ${"abcdefg".split("").map(l=>{let p=d.includes(l);return x`<polygon points=${o[l]} fill=${p?r.on:r.off} />`})}
    </g>`),n+=t*(1+i)}return r.glow?x`<g filter=${`url(#${r.glow})`}>${M}</g>`:x`<g>${M}</g>`}var I8={w:1890,h:1420},h7=[400,400],r3=.27,W8=200-1055*r3,U8=382-1245*r3,f7=(H,V)=>({x:W8+H*r3,y:U8+V*r3}),_={top:212,bot:892,lt:675,rt:1435,lb:675,rb:1435},z={top:893,bot:1222,lt:675,rt:1435,lb:675,rb:1435},x1={top:170,face:196,bot:214,l:671,r:1439},j={top:290,bot:752,tl:845,tr:990,bl:862,br:964},q8={back:740,front:884},v5={cx:914,rx:100,ry:5,base:183,rim:166,crown:137,spoutAt:.37,spoutH:8},V3={w:88,ledge:262,floor:410,r:14,floorBand:12},i3=f7(v5.cx+v5.spoutAt*v5.rx,v5.crown-v5.spoutH+2),x7=-Math.PI/2+.3,u7=f7(_.lt+20,_.top+10),N8=f7(_.rb-20,q8.back+40),h5={x:u7.x,y:u7.y,w:N8.x-u7.x,h:N8.y-u7.y},cV=_.top+70;function Q8(H){let V=q8.back;return V-Math.max(0,Math.min(1,H))*(V-cV)}function j8(H){return f7(0,Q8(H)).y}var AV="M7 3c-1.4 1.6-1.4 3.4 0 5s1.4 3.4 0 5-1.4 3.4 0 5 M12 3c-1.4 1.6-1.4 3.4 0 5s1.4 3.4 0 5-1.4 3.4 0 5 M17 3c-1.4 1.6-1.4 3.4 0 5s1.4 3.4 0 5-1.4 3.4 0 5",uV="M14.5 4.2a8 8 0 1 0 5.3 11.6A7 7 0 0 1 14.5 4.2z M18 3.5l.5 1.3 1.3.5-1.3.5-.5 1.3-.5-1.3-1.3-.5 1.3-.5z",vV="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V17h5.2v-1.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z M9.6 19.2h4.8 M10.4 21.2h3.2";function v7(H,V,e,t){let r="#8f969f";return x`<g transform="translate(${H} ${V})">
    <circle r="21.5" fill="none" stroke=${r} stroke-width="2" />
    <g transform="translate(${-12*1.15} ${-12*1.15}) scale(${1.15})">
      ${t?x`<path d=${e} fill="none" stroke=${r} stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />`:x`<path d=${e} fill=${r} />`}
    </g>
  </g>`}function hV(H,V){let i=H.displayOn,L="#eef7ff",o="rgba(255,255,255,0.03)",a="#4fa7ff",n="rgba(255,255,255,0.045)",M=H.displayValue===void 0?"--":String(Math.max(0,Math.min(99,Math.round(H.displayValue)))).padStart(2," "),s=H.mistLevel,d=s>=7?3:s>=4?2:1;return x`
    <g class=${H.displayBlink&&i?"blink":""}>
      <rect x=${957} y=${992} width=${193} height=${106} rx="10" fill="#060708" />
      <rect x=${959} y=${994} width=${189} height=${102} rx="8.5" fill=${`url(#${V}-lcdGloss)`} />
      ${u5(i?M:"  ",1003,1010,36,56,{on:L,off:o,weight:.2,slant:.05,glow:i?`${V}-led`:void 0},.32)}
    </g>
    <g font-family=${"Helvetica, Arial, sans-serif"} font-weight="700">
      <g transform=${"translate(969 1006) scale(0.75)"} fill=${i&&H.wifi?a:n}>
        <path d="M12 21l3.6-4.8a6 6 0 0 0-7.2 0L12 21m0-18C7.9 3 4.2 4.4 1.2 6.6l1.8 2.4C5.5 7.2 8.6 6 12 6s6.5 1.2 9 3l1.8-2.4C19.8 4.4 16.1 3 12 3m0 6c-2.7 0-5.2.9-7.2 2.4l1.8 2.4C8.1 12.7 10 12 12 12s3.9.7 5.4 1.8l1.8-2.4C17.2 9.9 14.7 9 12 9z" />
      </g>
      <g transform=${"translate(969 1036) scale(0.75)"} class=${H.waterLow&&i?"blink-fast":""} fill=${i&&H.waterLow?"#ffb347":n}>
        <path d="M12 3.2s-6 6.8-6 10.8a6 6 0 0 0 12 0C18 10 12 3.2 12 3.2zM3 3l18 18-1.4 1.4L1.6 4.4z" />
      </g>
      <g transform=${"translate(1119 1006) scale(0.72)"} fill="none" stroke=${n} stroke-width="2.4">
        <circle cx="12" cy="13" r="8" /><path d="M12 9v4l2.5 2.5M9 2h6" />
      </g>
      <text x=${1117} y=${1058} font-size="17" fill=${i?L:n}>%</text>
      <text x=${970} y=${1090} font-size="10" letter-spacing="0.4" fill=${i&&H.mode==="auto"?a:n}>AUTO</text>
      ${["LOW","MED","HIGH"].map((p,c)=>{let v=1015+c*38,A=i&&H.mode!=="auto"&&c<d;return x`<rect x=${v} y=${1076} width="26" height="3.4" rx="1.2" fill=${A?a:n} />
          <text x=${v} y=${1090} font-size="10" fill=${A?a:n}>${p}</text>`})}
    </g>`}function G8(H){let V=_.lt,e=_.lt+V3.w,{ledge:t,floor:C,r,floorBand:i}=V3,L=_.top,o="#173563",a=H==="right"?`translate(${_.lt+_.rt} 0) scale(-1 1)`:void 0;return x`<g transform=${a??Z}>
    <!-- the finger slot under the lid's edge -->
    <rect x=${V} y=${L} width=${V3.w+4} height=${t-L} fill="#29579f" fill-opacity="0.42" />
    ${[.3,.55,.8].map(n=>x`<path d=${`M${V+V3.w*n} ${L+4} V${t-4}`} stroke=${o} stroke-opacity="0.22" stroke-width="3" />`)}
    <!-- the pocket -->
    <path d=${`M${V} ${t} H${e} V${C-r} Q${e} ${C} ${e-r} ${C} H${V} Z`} fill="#3a6db7" fill-opacity="0.42" />
    <!-- its floor, seen from just above -->
    <path d=${`M${V} ${C-i} H${e-3} Q${e-2} ${C-2} ${e-r} ${C} H${V} Z`} fill="#a9c7ec" fill-opacity="0.4" />
    <!-- a far edge of the moulding, faint through two walls -->
    <path d=${`M${e-18} ${t+12} L${V+26} ${C-i-6}`} stroke="#1d4486" stroke-opacity="0.22" stroke-width="3" />
    <!-- ledge, inner wall and floor edges -->
    <path d=${`M${V} ${t} H${e}`} stroke="#1d4486" stroke-opacity="0.55" stroke-width="3" />
    <path d=${`M${e} ${L} V${C-r} Q${e} ${C} ${e-r} ${C} H${V}`} fill="none" stroke=${o} stroke-opacity="0.75" stroke-width="5" />
    <!-- light caught just inside the inner wall -->
    <path d=${`M${e-8} ${t+8} V${C-r-6}`} stroke="#e6f0fb" stroke-opacity="0.45" stroke-width="3" />
  </g>`}function fV(){let{cx:H,rx:V,rim:e,crown:t,spoutAt:C,spoutH:r}=v5,i=[],L=60;for(let o=0;o<=L;o++){let a=-1+2*o/L,n=e-(e-t)*Math.pow(Math.max(0,1-Math.pow(Math.abs(a),2.6)),1/1.8),M=Math.min(1,Math.max(0,(.33-Math.abs(a-C))/.14));n-=r*M*M*(3-2*M),i.push(`${(H+a*(V+1.5)).toFixed(1)} ${n.toFixed(1)}`)}return`M${i.join(" L")}`}function xV(H){let V=p=>`url(#${H}-${p})`,{cx:e,rx:t,ry:C,base:r,rim:i,crown:L,spoutAt:o,spoutH:a}=v5,n=e-t,M=e+t,s=e+o*t,d=L-a,l=fV();return x`
    <!-- soft shadow on the lid around the cap -->
    <ellipse cx=${e} cy=${r+1} rx=${t+10} ry=${C+4} fill="#000" opacity="0.14" filter=${V("soft")} />
    <!-- skirt -->
    <path d=${`M${n} ${i} V${r} A${t} ${C} 0 0 0 ${M} ${r} V${i} A${t} ${C} 0 0 1 ${n} ${i} Z`} fill=${V("nozSkirt")} />
    <path d=${`M${n+1} ${r} A${t} ${C} 0 0 0 ${M-1} ${r}`} fill="none" stroke="#7f8995" stroke-opacity="0.6" stroke-width="2" />
    <!-- shadow the dome's lip throws on the top of the skirt -->
    <path d=${`M${n} ${i+1} A${t} ${C} 0 0 0 ${M} ${i+1} V${i+6} A${t} ${C} 0 0 1 ${n} ${i+6} Z`} fill="#000" opacity="0.07" />
    <!-- dome and spout -->
    <path d=${`${l} L${M} ${i} A${t} ${C} 0 0 1 ${n} ${i} Z`} fill=${V("nozzle")} />
    <path d=${l} fill="none" stroke="#aab3bd" stroke-opacity="0.7" stroke-width="1.5" />
    <ellipse cx=${e-.32*t} cy=${L+8} rx=${.4*t} ry="5.5" fill="#fff" opacity="0.8" />
    <!-- groove between dome and skirt -->
    <path d=${`M${n} ${i} A${t} ${C} 0 0 0 ${M} ${i}`} fill="none" stroke="#97a1ac" stroke-width="2" />
    <path d=${`M${n+3} ${i+2.4} A${t-3} ${C} 0 0 0 ${M-3} ${i+2.4}`} fill="none" stroke="#fff" stroke-opacity="0.9" stroke-width="1.4" />
    <!-- the curved mist slot on top of the spout, just showing over its front lip -->
    <path d=${`M${s-17} ${d+2.6} Q${s} ${d-.2} ${s+17} ${d+1.8} Q${s} ${d+3.6} ${s-17} ${d+2.6} Z`} fill="#3a424c" />
    <path d=${`M${s-21} ${d+4.4} Q${s} ${d+1.6} ${s+21} ${d+3.6}`} fill="none" stroke="#fff" stroke-width="1.5" />`}function K8(H,V){let e=d=>`${V}-${d}`,t=d=>`url(#${e(d)})`,C=H.tankLifted?-95:0,r=Q8(H.waterLevel),i=H.nightLight,L="#ffe2b0",o=H.misting,a=`M${_.lt} ${_.top} L${_.rt} ${_.top} L${_.rb} ${_.bot} L${_.lb} ${_.bot} Z`,n=`M${z.lt} ${z.top+6} Q${z.lt} ${z.top} ${z.lt+8} ${z.top} H${z.rt-8} Q${z.rt} ${z.top} ${z.rt} ${z.top+6}
    L${z.rb} ${z.bot-30} Q${z.rb-2} ${z.bot} ${z.rb-32} ${z.bot} H${z.lb+32} Q${z.lb+2} ${z.bot} ${z.lb} ${z.bot-30} Z`,M=`M${j.tl} ${j.top} L${j.tr} ${j.top} L${j.br} ${j.bot} L${j.bl} ${j.bot} Z`,s=x`
    <!-- contact shadow -->
    <ellipse cx="1055" cy=${z.bot+22} rx="430" ry="26" fill=${t("shadow")} />

    <!-- BASE -->
    <path d=${n} fill=${t("baseH")} />
    <path d=${n} fill=${t("baseV")} />
    <path d=${`M${z.lb+30} ${z.bot-1} H${z.rb-30}`} stroke="#5a6068" stroke-opacity="0.45" stroke-width="5" stroke-linecap="round" />
    <path d=${`M${z.lb+40} ${z.bot+9} H${z.rb-40}`} stroke="#1a1d21" stroke-opacity=${H.dark?.7:.5} stroke-width="16" stroke-linecap="round" />
    <rect x=${z.lt+4} y=${z.top} width=${z.rt-z.lt-8} height="5" fill="#ffffff" />
    <rect x=${z.lt+2} y=${z.top+6} width=${z.rt-z.lt-4} height="3" fill="#000" opacity="0.1" />
    <!-- night light shining up out of the base -->
    <rect x=${z.lt+60} y=${z.top-6} width=${z.rt-z.lt-120} height="8" rx="4" fill=${L}
      opacity=${i*.9} style="transition: opacity .6s" />
    ${v7(898,1012,uV,!1)} ${v7(898,1078,vV,!0)}
    ${v7(1209,1011,AV,!0)} ${v7(1209,1077,e3,!1)}
    ${hV(H,V)}

    <!-- TANK, LID and NOZZLE (lift off together) -->
    <g transform="translate(0 ${C})" style="transition: transform .6s cubic-bezier(.3,.7,.2,1)">
      ${H.tankLifted?x`<rect x=${_.lb+20} y=${_.bot} width=${_.rb-_.lb-40} height=${-C} fill="#000" opacity="0.16" filter=${t("soft")} />`:null}
      <g clip-path=${t("tankClip")}>
        <!-- see-through blue plastic (back wall), deeper under the lid -->
        ${H.dark?x`<rect x=${_.lt} y=${_.top} width=${_.rt-_.lt} height=${_.bot-_.top} fill="#9fb4d2" opacity="0.2" />`:null}
        <rect x=${_.lt} y=${_.top} width=${_.rt-_.lt} height=${_.bot-_.top} fill=${t("tankBody")} />
        <rect x=${_.lt} y=${_.top} width=${_.rt-_.lt} height=${_.bot-_.top} fill=${t("tankEdge")} />

        <!-- under the lid: the rim, and the stepped collar the mist tube hangs from (the nozzle sits right above it) -->
        <rect x=${_.lt} y=${_.top} width=${_.rt-_.lt} height="18" fill="#22477f" opacity="0.8" />
        <path d=${`M1022 236 H${_.rt-V3.w}`} stroke="#1d4486" stroke-opacity="0.3" stroke-width="3" />
        <path d="M806 228 H1022 V256 L1012 262 V278 L990 292 H845 L823 278 V262 L806 256 Z" fill=${t("collar")} />
        <path d="M806 230 H1022" stroke="#7da6de" stroke-width="3" />
        <path d="M823 262 H1012" stroke="#1d4486" stroke-opacity="0.6" stroke-width="3" />
        <!-- lift handles, one in each side wall -->
        ${G8("left")} ${G8("right")}

        <!-- mist tube: a tapered cylinder from the collar down into its socket -->
        <path d=${M} fill=${t("tube")} />
        <g clip-path=${t("tubeClip")} opacity=${o?1:0} style="transition: opacity 1s">
          <rect class="tube-mist" x=${j.tl-10} y="0" width="180" height="200" fill=${t("tubeMist")} />
          <rect class="tube-mist d2" x=${j.tl-10} y="0" width="180" height="200" fill=${t("tubeMist")} />
        </g>
        <path d=${`M${j.tl+30} ${j.top+4} L${j.bl+24} ${j.bot-8}`} stroke="#ffffff" stroke-opacity="0.32" stroke-width="10" stroke-linecap="round" />
        <path d=${`M${j.tl+4} ${j.top+2} L${j.bl+3} ${j.bot}`} stroke="#1d4486" stroke-opacity="0.45" stroke-width="4" />
        <path d=${`M${j.tr-4} ${j.top+2} L${j.br-3} ${j.bot}`} stroke="#1d4486" stroke-opacity="0.55" stroke-width="5" />

        <!-- frosted tray moulded into the tank floor -->
        <path d="M728 736 H1392 Q1404 736 1406 750 L1420 872 Q1421 888 1404 888 H708 Q690 888 692 872 L716 750 Q718 736 728 736 Z" fill=${t("tray")} />
        <path d="M728 736 H1392 Q1404 736 1406 750 L1420 872 M692 872 L716 750 Q718 736 728 736" fill="none" stroke="#eef6ff" stroke-opacity="0.55" stroke-width="8" />
        <path d="M716 760 Q718 748 730 748 H1390 Q1400 748 1402 760" fill="none" stroke="#5f87c0" stroke-opacity="0.25" stroke-width="6" />
        <path d="M736 752 H1386" stroke="#7fa3d3" stroke-opacity="0.5" stroke-width="3" />
        <path d="M700 884 H1412" stroke="#ffffff" stroke-opacity="0.6" stroke-width="4" />

        <!-- frosted socket the tube stands in -->
        <path d="M800 712 Q800 698 814 698 H958 Q972 698 972 712 V832 Q972 848 956 848 H816 Q800 848 800 832 Z" fill=${t("frost")} />
        <path d="M800 712 Q800 698 814 698 H860 V848 H816 Q800 848 800 832 Z" fill="#9dbde4" opacity="0.28" />
        <path d="M806 700 H966" stroke="#ffffff" stroke-opacity="0.8" stroke-width="4" />
        <path d=${`M${j.bl-1} 700 V752 Q${(j.bl+j.br)/2} 764 ${j.br+1} 752 V700`} fill="#4a7fc6" opacity="0.38" />

        <!-- night-light lens: a small clear dome -->
        <ellipse cx="1040" cy="880" rx="36" ry="9" fill="#cfe1f5" />
        <path d="M1016 880 A24 26 0 0 1 1064 880 Z" fill=${t("dome")} />
        <ellipse cx="1031" cy="864" rx="7" ry="5" fill="#ffffff" opacity="0.85" />

        <!-- ribbed filter cap in its round recess -->
        <ellipse cx="1210" cy="834" rx="86" ry="22" fill="#a9c6ea" />
        <ellipse cx="1210" cy="834" rx="86" ry="22" fill="none" stroke="#eef5fd" stroke-width="4" />
        <ellipse cx="1210" cy="838" rx="70" ry="15" fill="#86a9d8" opacity="0.7" />
        <path d="M1152 752 Q1152 738 1166 738 H1252 Q1266 738 1266 752 V838 Q1209 852 1152 838 Z" fill=${t("frostCyl")} />
        ${Array.from({length:9},(d,l)=>{let p=1160+l*12.5,c=1-Math.abs((p-1209)/60);return x`<path d=${`M${p} 752 V836`} stroke="#7e9fcc" stroke-opacity=${(.25+.45*(1-c)).toFixed(2)} stroke-width="3.5" />`})}
        <ellipse cx="1209" cy="745" rx="52" ry="8" fill="#eef5fd" opacity="0.85" />

        <!-- water: tints everything below its surface -->
        ${H.waterLevel>0?x`<g>
              <rect x=${_.lt} y=${r} width=${_.rt-_.lt} height=${_.bot-r} fill=${t("water")} />
              <g class=${o?"wave":"wave still"}>
                <path d=${z8(r,_.lt-240,_.rt+240)} fill="none" stroke="#f2f8ff" stroke-opacity="0.85" stroke-width="3" />
                <path d=${z8(r+9,_.lt-240,_.rt+240)} fill="none" stroke="#123a7a" stroke-opacity="0.18" stroke-width="8" />
              </g>
            </g>`:null}

        <!-- front wall of the tank over everything inside -->
        <rect x=${_.lt} y=${_.top} width=${_.rt-_.lt} height=${_.bot-_.top} fill="#3a78cc" opacity="0.1" />
      </g>
      <!-- gloss on the plastic -->
      <path d=${a} fill=${t("sheen")} opacity="0.45" />
      <!-- night light glow through water and plastic -->
      <g clip-path=${t("tankClip")} opacity=${i} style="transition: opacity .8s">
        <rect x=${_.lt} y=${_.top} width=${_.rt-_.lt} height=${_.bot-_.top} fill=${t("nl")} style="mix-blend-mode:screen" />
      </g>
      <path d=${`M${_.lt+5} ${_.top+10} L${_.lb+5} ${_.bot-4}`} stroke="#ffffff" stroke-opacity="0.42" stroke-width="5" />
      <path d=${`M${_.rt-6} ${_.top+10} L${_.rb-6} ${_.bot-4}`} stroke="#ffffff" stroke-opacity="0.28" stroke-width="4" />
      <!-- logo (printed grey on the tank) -->
      <text x="1076" y="374" text-anchor="middle" font-family="'Avenir Next','Montserrat','Helvetica Neue',Arial,sans-serif"
        font-size="74" font-weight="500" fill="#7b8592" fill-opacity="0.9" letter-spacing="-1">lēvoit</text>
      <!-- white lid -->
      <rect x=${x1.l} y=${x1.top} width=${x1.r-x1.l} height=${x1.face-x1.top+2} rx="5" fill=${t("lidTop")} />
      <rect x=${x1.l} y=${x1.face} width=${x1.r-x1.l} height=${x1.bot-x1.face} rx="6" fill=${t("lidFace")} />
      <path d=${`M${x1.l+4} ${x1.face+1} H${x1.r-4}`} stroke="#ffffff" stroke-width="3" />
      <path d=${`M${x1.l+2} ${x1.bot} H${x1.r-2}`} stroke="#25303d" stroke-opacity="0.55" stroke-width="5" />
      <!-- nozzle -->
      ${xV(V)}
    </g>`;return f`<svg viewBox=${H.trace?`0 0 ${I8.w} ${I8.h}`:`0 0 ${h7[0]} ${h7[1]}`}
    preserveAspectRatio="xMidYMid meet" role="img" aria-label="Levoit Classic 300S humidifier">
    <defs>
      <linearGradient id=${e("baseH")} x1="0" x2="1">
        <stop offset="0" stop-color="#cdd2d8" />
        <stop offset="0.04" stop-color="#e6e9ec" />
        <stop offset="0.18" stop-color="#f7f8f9" />
        <stop offset="0.5" stop-color="#ffffff" />
        <stop offset="0.86" stop-color="#f1f3f5" />
        <stop offset="0.97" stop-color="#d9dde2" />
        <stop offset="1" stop-color="#c4cad1" />
      </linearGradient>
      <linearGradient id=${e("baseV")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#000" stop-opacity="0.12" />
        <stop offset="0.05" stop-color="#000" stop-opacity="0" />
        <stop offset="0.85" stop-color="#000" stop-opacity="0.02" />
        <stop offset="1" stop-color="#000" stop-opacity="0.12" />
      </linearGradient>
      <linearGradient id=${e("tankBody")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#1f4f99" stop-opacity="0.8" />
        <stop offset="0.07" stop-color="#2f69bd" stop-opacity="0.62" />
        <stop offset="0.45" stop-color="#3f7fd0" stop-opacity="0.5" />
        <stop offset="0.75" stop-color="#4b8ad6" stop-opacity="0.46" />
        <stop offset="1" stop-color="#5d9be0" stop-opacity="0.42" />
      </linearGradient>
      <linearGradient id=${e("tankEdge")} x1="0" x2="1">
        <stop offset="0" stop-color="#173a70" stop-opacity="0.45" />
        <stop offset="0.04" stop-color="#173a70" stop-opacity="0.12" />
        <stop offset="0.16" stop-color="#173a70" stop-opacity="0" />
        <stop offset="0.84" stop-color="#173a70" stop-opacity="0" />
        <stop offset="0.96" stop-color="#173a70" stop-opacity="0.14" />
        <stop offset="1" stop-color="#173a70" stop-opacity="0.38" />
      </linearGradient>
      <linearGradient id=${e("water")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#1d5fc4" stop-opacity="0.2" />
        <stop offset="1" stop-color="#103f96" stop-opacity="0.3" />
      </linearGradient>
      <linearGradient id=${e("collar")} x1="0" x2="1">
        <stop offset="0" stop-color="#244f93" />
        <stop offset="0.35" stop-color="#3a6cb6" />
        <stop offset="0.7" stop-color="#2e5fa8" />
        <stop offset="1" stop-color="#1f4787" />
      </linearGradient>
      <linearGradient id=${e("tray")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#a8c8ee" stop-opacity="0.85" />
        <stop offset="0.2" stop-color="#bcd7f4" stop-opacity="0.9" />
        <stop offset="1" stop-color="#d4e7fa" stop-opacity="0.95" />
      </linearGradient>
      <linearGradient id=${e("frost")} x1="0" x2="1">
        <stop offset="0" stop-color="#d3e3f6" />
        <stop offset="0.45" stop-color="#f1f6fc" />
        <stop offset="1" stop-color="#d7e6f7" />
      </linearGradient>
      <linearGradient id=${e("frostCyl")} x1="0" x2="1">
        <stop offset="0" stop-color="#b3cdec" />
        <stop offset="0.3" stop-color="#e8f1fb" />
        <stop offset="0.6" stop-color="#d6e6f8" />
        <stop offset="1" stop-color="#9fbde4" />
      </linearGradient>
      <radialGradient id=${e("dome")} cx="0.4" cy="0.35" r="0.7">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0.95" />
        <stop offset="0.5" stop-color="#cfe2f7" stop-opacity="0.8" />
        <stop offset="1" stop-color="#8fb3e0" stop-opacity="0.85" />
      </radialGradient>
      <linearGradient id=${e("sheen")} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity="0" />
        <stop offset="0.36" stop-color="#fff" stop-opacity="0" />
        <stop offset="0.42" stop-color="#fff" stop-opacity="0.3" />
        <stop offset="0.48" stop-color="#fff" stop-opacity="0.04" />
        <stop offset="0.56" stop-color="#fff" stop-opacity="0.14" />
        <stop offset="0.6" stop-color="#fff" stop-opacity="0" />
        <stop offset="1" stop-color="#fff" stop-opacity="0" />
      </linearGradient>
      <linearGradient id=${e("tube")} x1="0" x2="1">
        <stop offset="0" stop-color="#2a5ea8" />
        <stop offset="0.12" stop-color="#3a70bd" />
        <stop offset="0.32" stop-color="#5b91d6" />
        <stop offset="0.55" stop-color="#4a82cb" />
        <stop offset="0.85" stop-color="#3468b3" />
        <stop offset="1" stop-color="#25579f" />
      </linearGradient>
      <linearGradient id=${e("tubeMist")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity="0" />
        <stop offset="0.5" stop-color="#fff" stop-opacity="0.55" />
        <stop offset="1" stop-color="#fff" stop-opacity="0" />
      </linearGradient>
      <linearGradient id=${e("lidTop")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#e3e6ea" />
        <stop offset="1" stop-color="#f5f6f8" />
      </linearGradient>
      <linearGradient id=${e("lidFace")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#ffffff" />
        <stop offset="1" stop-color="#e4e7eb" />
      </linearGradient>
      <linearGradient id=${e("nozzle")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#ffffff" />
        <stop offset="0.45" stop-color="#f4f6f8" />
        <stop offset="0.8" stop-color="#e2e6ea" />
        <stop offset="1" stop-color="#ccd2d9" />
      </linearGradient>
      <!-- the cap's skirt is a short cylinder, lit from the upper left -->
      <linearGradient id=${e("nozSkirt")} x1="0" x2="1">
        <stop offset="0" stop-color="#c9cfd6" />
        <stop offset="0.12" stop-color="#eceff2" />
        <stop offset="0.38" stop-color="#ffffff" />
        <stop offset="0.75" stop-color="#eef0f3" />
        <stop offset="0.94" stop-color="#d3d8de" />
        <stop offset="1" stop-color="#bfc6ce" />
      </linearGradient>
      <linearGradient id=${e("lcdGloss")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity="0.14" />
        <stop offset="0.42" stop-color="#fff" stop-opacity="0.03" />
        <stop offset="0.43" stop-color="#fff" stop-opacity="0" />
      </linearGradient>
      <radialGradient id=${e("nl")} cx="0.5" cy="1" r="0.9">
        <stop offset="0" stop-color=${L} stop-opacity="0.95" />
        <stop offset="0.45" stop-color=${L} stop-opacity="0.35" />
        <stop offset="1" stop-color=${L} stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${e("room")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color=${L} stop-opacity="0.5" />
        <stop offset="1" stop-color=${L} stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${e("shadow")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#000" stop-opacity=${H.dark?.55:.3} />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
      <filter id=${e("led")} x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="2.6" result="b" />
        <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
      <filter id=${e("soft")} x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="5" /></filter>
      <clipPath id=${e("tankClip")}>
        <path d=${`M${_.lt} ${_.top} L${_.rt} ${_.top} L${_.rb} ${_.bot} L${_.lb} ${_.bot} Z`} />
      </clipPath>
      <clipPath id=${e("tubeClip")}><path d=${`M${j.tl} ${j.top} L${j.tr} ${j.top} L${j.br} ${j.bot} L${j.bl} ${j.bot} Z`} /></clipPath>
    </defs>
    ${H.trace?s:x`
        <!-- light the night light throws into the room -->
        <ellipse cx="200" cy="262" rx="210" ry="175" fill=${t("room")} opacity=${i*(H.dark?.7:.35)} style="transition: opacity .8s" />
        <g transform=${`translate(${W8} ${U8}) scale(${r3})`}>${s}</g>`}
  </svg>`}function z8(H,V,e){let t=`M${V} ${H}`;for(let C=V;C<e;C+=110)t+=" q27.5 -5 55 0 t55 0";return t}var Y8=`
  .wave { animation: aa-wave 3.2s linear infinite; }
  .wave.still { animation-duration: 9s; }
  @keyframes aa-wave { from { transform: translateX(0); } to { transform: translateX(-110px); } }
  .tube-mist { animation: aa-rise 2.4s linear infinite; }
  .tube-mist.d2 { animation-delay: -1.2s; }
  @keyframes aa-rise { from { transform: translateY(760px); } to { transform: translateY(80px); } }
  .blink { animation: aa-blink 1s steps(2, start) infinite; }
  .blink-fast { animation: aa-blink .7s steps(2, start) infinite; }
  @keyframes aa-blink { to { opacity: 0.15; } }
`;function X8(){let H="demo_levoit_300s",V="bedroom_humidifier";return{platform:"vesync",device:K(H,"VeSync","Classic300S","Bedroom Humidifier",{sw_version:"1.0.07"}),entities:[{entity_id:`humidifier.${V}`,state:"on",attributes:{friendly_name:"Bedroom Humidifier",available_modes:["auto","normal","sleep"],min_humidity:30,max_humidity:80,current_humidity:41,humidity:50,mode:"auto",supported_features:1,device_class:"humidifier"},reg:{translation_key:"vesync"}},{entity_id:`number.${V}_mist_level`,state:"5",attributes:{friendly_name:"Bedroom Humidifier Mist level",min:1,max:9,step:1,mode:"slider"},reg:{translation_key:"mist_level"}},{entity_id:`select.${V}_night_light_level`,state:"off",attributes:{friendly_name:"Bedroom Humidifier Night light level",options:["bright","dim","off"]},reg:{translation_key:"night_light_level",entity_category:"config"}},{entity_id:`switch.${V}_display`,state:"on",attributes:{friendly_name:"Bedroom Humidifier Display"},reg:{translation_key:"display",entity_category:"config"}},{entity_id:`switch.${V}_auto_off`,state:"off",attributes:{friendly_name:"Bedroom Humidifier Auto Off"},reg:{translation_key:"auto_off_config",entity_category:"config"}},{entity_id:`binary_sensor.${V}_low_water`,state:"off",attributes:{friendly_name:"Bedroom Humidifier Low water",device_class:"problem"},reg:{translation_key:"water_lacks"}},{entity_id:`binary_sensor.${V}_water_tank_lifted`,state:"off",attributes:{friendly_name:"Bedroom Humidifier Water tank lifted",device_class:"problem"},reg:{translation_key:"water_tank_lifted"}},{entity_id:`sensor.${V}_humidity`,state:"41",attributes:{friendly_name:"Bedroom Humidifier Humidity",device_class:"humidity",unit_of_measurement:"%",state_class:"measurement"}}],service(e,t,C,r){let i=r.entity_id,L=`humidifier.${V}`;return t==="humidifier"?(C==="turn_on"?e.set(L,"on"):C==="turn_off"?e.set(L,"off"):C==="toggle"?e.set(L,e.get(L)?.state==="on"?"off":"on"):C==="set_mode"?(e.set(L,"on",{mode:r.mode}),r.mode==="sleep"?e.set(`switch.${V}_display`,"off"):e.set(`switch.${V}_display`,"on")):C==="set_humidity"&&e.set(L,void 0,{humidity:Number(r.humidity)}),!0):(t==="number"&&C==="set_value"&&e.set(i,String(r.value)),t==="select"&&C==="select_option"&&e.set(i,String(r.option)),t==="switch"&&e.set(i,C==="turn_on"?"on":C==="turn_off"||e.get(i)?.state==="on"?"off":"on"),!0)},tick(e,t){let C=e.get(`humidifier.${V}`);if(!C)return;let r=Number(C.attributes.current_humidity??41),i=Number(C.attributes.humidity??50),L=C.state==="on"&&e.get(`binary_sensor.${V}_low_water`)?.state!=="on",o=Number(e.get(`number.${V}_mist_level`)?.state??5),a=L?C.attributes.mode==="auto"?i:38+o*3:36,n=V0(r,a,L?.05+o*.012:.02,t);if(Math.round(n*10)!==Math.round(r*10)){let M=Math.round(n);e.set(`humidifier.${V}`,void 0,{current_humidity:Math.round(n*10)/10}),e.set(`sensor.${V}_humidity`,String(M))}}}}function T1(H,V,e){try{if(H?.entities&&H?.devices){let t=e2(H,V,e);if(t.length)return{device:t[0]}}}catch{}return{demo:!0}}var gV={off:0,dim:.5,bright:1},L3=class extends t1{constructor(){super(...arguments);this.primaryRole="humidifier";this.viewBox=h7;this.defaultName="Levoit Classic 300S";this.roleSpecs={humidifier:{domains:["humidifier"],keys:["vesync"],anyOfDomain:!0},mist_level:{domains:["number"],keys:["mist_level"],patterns:[/mist_level$/,/mist/]},night_light:{domains:["select","light","number"],keys:["night_light_level","night_light"],patterns:[/night_light/]},display:{domains:["switch"],keys:["display"],patterns:[/_display$/]},auto_off:{domains:["switch"],keys:["auto_off_config","automatic_stop"],patterns:[/auto_off|automatic_stop/]},water_lacks:{domains:["binary_sensor"],keys:["water_lacks"],patterns:[/low_water|water_lacks|lack/]},tank_lifted:{domains:["binary_sensor"],keys:["water_tank_lifted"],patterns:[/tank_lifted/]},humidity:{domains:["sensor"],deviceClasses:["humidity"],patterns:[/humidity$/]}}}static getConfigElement(){return document.createElement("levoit-classic-300s-card-editor")}static getStubConfig(e){return T1(e,["vesync"],t=>/classic ?300s|luh-a601s/.test(t.model)||/classic ?300s/.test(t.name))}getGridOptions(){return{columns:12,rows:"auto",min_columns:6}}demoFixture(){return X8()}uiMode(){let e=this.pending("mode",this.attr("humidifier","mode"));return e==="sleep"?"sleep":e==="auto"||e==="humidity"?"auto":"manual"}haModeFor(e){let t=this.attr("humidifier","available_modes")??["auto","normal","sleep"];return e==="manual"?t.includes("normal")?"normal":t.includes("manual")?"manual":"normal":e}current(){return this.num("humidifier","current_humidity")??this.num("humidity")}target(){return this.pending("target",this.num("humidifier","humidity"))}mistLevel(){let e=this.pending("mist",this.num("mist_level"));return Math.max(1,Math.min(9,Math.round(e??5)))}nightLevel(){let e=this.ent("night_light");if(!e)return 0;let t=e.entity_id.split(".")[0];if(t==="select")return gV[this.pending("night",e.state)]??0;if(t==="light")return e.state==="on"?Number(e.attributes.brightness??255)/255:0;let C=Number(this.pending("night",e.state));return Number.isFinite(C)?C/100:0}waterLow(){return this.isTrue("water_lacks")}tankLifted(){return this.isTrue("tank_lifted")}displayEnabled(){return this.ent("display")?this.pending("display",this.st("display"))==="on":!0}misting(){if(!this.pending("power",this.isOn())||this.waterLow()||this.tankLifted())return!1;if(this.uiMode()==="auto"){let e=this.current(),t=this.target();if(e!==void 0&&t!==void 0&&e>=t+1)return!1}return!0}effectiveLevel(){return this.uiMode()==="sleep"?2:this.mistLevel()}statusText(){let e=this.ent("humidifier");if(!e||e.state==="unavailable")return"Offline";if(!this.pending("power",this.isOn()))return"Off";if(this.tankLifted())return"Water tank removed";if(this.waterLow())return"Out of water";let t=this.uiMode(),C=this.target();return t==="auto"?this.misting()?`Auto \xB7 Humidifying to ${this.fmt(C)}%`:`Auto \xB7 Target ${this.fmt(C)}% reached`:t==="sleep"?"Sleep \xB7 Quiet mist, display off":`Manual \xB7 Mist level ${this.mistLevel()}`}alerts(){let e=[];return this.tankLifted()?e.push({icon:b2,text:"The water tank is off the base. Seat it to resume."}):this.waterLow()&&e.push({icon:b2,text:"Water tank is empty. Refill it to resume misting."}),e}stats(){let e=this.current(),t=this.uiMode(),C=this.pending("power",this.isOn());return[{key:"hum",icon:c5,label:"Humidity",value:this.fmt(e),unit:"%",entity:this.eid("humidity")??this.eid("humidifier")},{key:"mist",icon:A5,label:"Mist",value:C?t==="sleep"?"Quiet":String(this.mistLevel()):"Off",unit:C&&t!=="sleep"?"/9":void 0,sub:t==="auto"&&C?"Auto":void 0,entity:this.eid("mist_level")},{key:"water",icon:m5,label:"Water",value:this.tankLifted()?"Removed":this.waterLow()?"Empty":"OK",tone:this.tankLifted()||this.waterLow()?"warn":"good",entity:this.eid("water_lacks")}]}view(){let e=this.pending("power",this.isOn()),t=this.pending("showTarget",!1),C=this.uiMode();return{on:e,displayOn:e&&this.displayEnabled()&&C!=="sleep",displayValue:t?this.target():this.current(),displayBlink:t,mode:C,mistLevel:this.effectiveLevel(),misting:this.misting(),nightLight:this.nightLevel(),waterLow:this.waterLow(),tankLifted:this.tankLifted(),wifi:this.has("humidifier"),waterLevel:this.waterLow()?.05:.68,dark:this.dark}}renderStage(){return K8(this.view(),this.uid)}renderOverlay(){let e=this.current(),t=this.target();return e===void 0?Z:f`<div class="hero left">
      <div class="big">${this.fmt(e)}<span class="u">%</span></div>
      <div class="cap">Relative humidity</div>
      ${t!==void 0?f`<div class="cap2">Target ${this.fmt(t)}%</div>`:Z}
    </div>`}syncEffects(e){let t=this.view(),C=t.mistLevel;if(t.misting){let r=t.dark,i=r?"236,244,252":"128,150,180";e.set("jet",{kind:"puff",x:i3.x,y:i3.y-1,spreadX:3.5,spreadY:1,rate:10+C*3,angle:x7,cone:.12,speed:[40+C*6,58+C*8],life:[.7,1.1],size:[3.5,9+C*.6],alpha:r?.12+C*.008:.16+C*.01,color:i,drag:1.1,turbulence:4,fadeIn:.1});let L=Math.cos(x7),o=14+C*1.5;e.set("mist",{kind:"puff",x:i3.x+L*o,y:i3.y-o,spreadX:6,spreadY:4,rate:4+C*2.2,angle:(x7-Math.PI/2)/2,cone:.35,speed:[14+C*2.5,26+C*3.5],life:[2.4,3.4+C*.15],size:[9,26+C*2.4],alpha:r?.07+C*.007:.09+C*.009,color:i,drag:.45,gravity:[0,3],turbulence:13,fadeIn:.2});let a=j8(t.waterLevel);e.set("bubbles",{kind:"dot",x:250,y:h5.y+h5.h-6,spreadX:10,rate:.6+C*.18,angle:-Math.PI/2,cone:.15,speed:[22,40],life:[2.5,4],size:[1.1,1.7],alpha:.75,color:"235,245,255",turbulence:4,clip:[h5.x,a+2,h5.w,h5.y+h5.h-a-2]})}else e.set("jet",null),e.set("mist",null),e.set("bubbles",null)}renderControls(){let e=this.pending("power",this.isOn()),t=this.uiMode(),C=this.attr("humidifier","available_modes")??["auto","normal","sleep"],r=[{value:"auto",label:"Auto",icon:l5},{value:"sleep",label:"Sleep",icon:H3},{value:"manual",label:"Manual",icon:c9}].filter(d=>d.value==="manual"?C.includes("normal")||C.includes("manual"):C.includes(d.value)),i=this.num("humidifier","min_humidity")??30,L=this.num("humidifier","max_humidity")??80,o=this.target(),a=this.nightLevel(),n=a>=1?"Bright":a>0?"Dim":"Off",M=this.displayEnabled(),s=this.st("auto_off")==="on";return f`
      <aa-segmented
        .options=${r}
        .value=${e?t:""}
        label="Mode"
        @value-changed=${d=>this.setMode(d.detail.value)}
      ></aa-segmented>
      <div class="row">
        <div class="row-head"><span>Target humidity${t==="auto"?"":" \xB7 used in Auto"}</span><span class="val">${this.fmt(o)}%</span></div>
        <aa-slider
          novalue
          label="Target humidity"
          unit="%"
          .min=${i}
          .max=${L}
          .step=${1}
          .value=${o??50}
          .marker=${this.current()}
          @value-changing=${()=>this.setPending("showTarget",!0,4e3)}
          @value-changed=${d=>this.setTarget(d.detail.value)}
        ></aa-slider>
      </div>
      ${this.ent("mist_level")?f`<div class="row">
            <div class="row-head">
              <span>Mist level${t==="auto"?" \xB7 set automatically in Auto":""}</span>
              <span class="val">${this.mistLevel()} / 9</span>
            </div>
            <aa-slider
              segments
              label="Mist level"
              .min=${1}
              .max=${9}
              .step=${1}
              .value=${this.mistLevel()}
              @value-changed=${d=>this.setMist(d.detail.value)}
            ></aa-slider>
          </div>`:Z}
      <div class="chips">
        ${this.ent("night_light")?f`<button class="chip ${a>0?"on":""}" @click=${()=>this.cycleNight()} title="Night light">
              ${B(a>0?J0:t9)} Night light
              <span class="state">${n}</span>
            </button>`:Z}
        ${this.ent("display")?f`<button
              class="chip ${M?"on":""}"
              ?disabled=${t==="sleep"&&e}
              title=${t==="sleep"&&e?"The display stays off in Sleep mode":"Display"}
              @click=${()=>this.toggleSwitch("display","display",M)}
            >
              ${B(H9)} Display <span class="state">${M?"On":"Off"}</span>
            </button>`:Z}
        ${this.ent("auto_off")?f`<button
              class="chip ${s?"on":""}"
              title="Turn off automatically once the target humidity is reached"
              @click=${()=>this.toggleSwitch("auto_off","autooff",s)}
            >
              ${B(t3)} Auto off <span class="state">${s?"On":"Off"}</span>
            </button>`:Z}
      </div>
    `}setMode(e){let t=this.eid("humidifier");if(!t)return;let C=this.haModeFor(e);this.setPending("mode",C),this.setPending("power",!0),this.call("humidifier","set_mode",{entity_id:t,mode:C})}setTarget(e){let t=this.eid("humidifier");t&&(this.setPending("target",e,2e5),this.setPending("showTarget",!0,4e3),this.call("humidifier","set_humidity",{entity_id:t,humidity:e}))}setMist(e){let t=this.eid("mist_level");t&&(this.setPending("mist",e),this.call("number","set_value",{entity_id:t,value:e}))}cycleNight(){let e=this.ent("night_light");if(!e)return;let t=e.entity_id.split(".")[0],C=this.nightLevel();if(t==="select"){let r=e.attributes.options??["bright","dim","off"],i=C===0?"dim":C<1?"bright":"off",L=r.includes(i)?i:r[0];this.setPending("night",L),this.call("select","select_option",{entity_id:e.entity_id,option:L})}else if(t==="light")C===0?this.call("light","turn_on",{entity_id:e.entity_id,brightness_pct:50}):C<1?this.call("light","turn_on",{entity_id:e.entity_id,brightness_pct:100}):this.call("light","turn_off",{entity_id:e.entity_id});else{let r=C===0?50:C<1?100:0;this.setPending("night",String(r)),this.call("number","set_value",{entity_id:e.entity_id,value:r})}}toggleSwitch(e,t,C){let r=this.eid(e);r&&(this.setPending(t,C?"off":"on"),this.call("switch",C?"turn_off":"turn_on",{entity_id:r}))}};L3.styles=[V1,d1,G`${O1(Y8)}`,G`:host { --aa-accent: #3d8bfd; }`];var J8={w:500,h:700},r0=[400,460],a3=.53,ie=250-247.5*a3,Le=432-666*a3,x5=(H,V)=>({x:ie+H*a3,y:Le+V*a3}),R={l:55,r:440,top:72,bot:640},a1={back:26,corner:62,front:72},ee=388,Y={x:233,y:456,w:12,h:126},f5=(R.l+R.r)/2,te=x5(R.l+50,52),ZV=x5(R.r-50,52),_2={x0:te.x,x1:ZV.x,y:te.y},g7=x5(Y.x,Y.y),Ce=x5(Y.x+Y.w,Y.y+Y.h),s2={x:g7.x,y:g7.y,w:Ce.x-g7.x,h:Ce.y-g7.y},He=x5(R.l,R.top),Ve=x5(R.r,R.bot),x9={x0:He.x,x1:Ve.x,top:He.y,bottom:Ve.y},Z7=(()=>{let H=x5(R.r-6,600);return`M${H.x} ${H.y} C${H.x+22} ${H.y} ${H.x+26} ${H.y+26} ${H.x+40} ${H.y+32} S ${H.x+60} ${H.y+38} ${r0[0]+10} ${H.y+38}`})(),n2={auto:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm-2.2 12.5L12 8l2.2 7.5M10.4 13.4h3.2",laundry:"M8 4l-4 3 2 3 2-1v11h8V9l2 1 2-3-4-3h-2a2 2 0 0 1-4 0z",plug:"M9 3v5M15 3v5M7 8h10v3a5 5 0 0 1-10 0zM12 16v5",wifi:"M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0M12 19.5v.1",bucket:"M6 6h12l-1.4 13H7.4zM5 6h14M9 3h6",defrost:"M12 3s-5 6-5 10a5 5 0 0 0 10 0c0-4-5-10-5-10zM10 13h4M12 11v4",timer:"M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z",lock:"M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5z",pump:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",fan:"M12 12m-2 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0M12 10C11 5 7 4 6 7s3 4 6 5M14 12c5-1 6 3 3 4s-4-3-5-6M10.3 13.2c-2 4.6 1 7.4 3 5.4s-1-4-3.3-5.4",mode:"M7 17V7l5 6 5-6v10",minus:"M7 12h10",power:"M12 4v8M8 6.5a7 7 0 1 0 8 0",plus:"M7 12h10M12 7v10"};function M2(H,V,e,t,C,r=""){let i=t/24;return x`<g class=${r} transform="translate(${V-t/2} ${e-t/2}) scale(${i})">
    <path d=${H} fill="none" stroke=${C} stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" />
  </g>`}function yV(H,V){let e=H.on,t="#f2f8ff",C="rgba(70,76,86,0.22)",r="#ff4d4f",i=M=>e&&M?t:C,L=H.mode==="low"?1:H.mode==="medium"?2:H.mode==="high"?3:0,o=H.displayValue===void 0?"--":String(Math.max(0,Math.min(99,Math.round(H.displayValue)))).padStart(2," "),a=18,n=e?`url(#${V}-led)`:void 0;return x`
    <rect x="0" y="0" width="380" height="60" rx="4" fill=${`url(#${V}-panel)`} />
    <g filter=${n??""}>
      ${[1,2,3].map((M,s)=>x`<g fill=${i(L===M||H.mode==="dryer"&&M===3)}>
          ${Array.from({length:M},(d,l)=>x`<rect x=${70+s*14+l*3-(M-1)*1.5} y=${a-5} width="1.6" height="10" rx="0.6" />`)}
        </g>`)}
      ${M2(n2.auto,122,a,10,i(H.mode==="auto"))}
      ${M2(n2.laundry,138,a,10,i(H.mode==="dryer"))}
      ${M2(n2.plug,154,a,10,i(!0))}
      <g class=${H.displayBlink&&e?"blink":""}>
        ${u5(e?o:"  ",170,a-10,11,20,{on:t,off:"rgba(70,76,86,0.08)",weight:.2,slant:.06},.3)}
      </g>
      <text x="200" y=${a+9} font-size="6" font-family="Helvetica, Arial, sans-serif" font-weight="700" fill=${i(!0)}>%</text>
      ${M2(n2.wifi,218,a,10,i(H.wifi))}
      ${M2(n2.bucket,234,a,10,e&&H.bucketFull?r:C,H.bucketFull&&e?"blink-slow":"")}
      ${M2(n2.defrost,250,a,10,C)}
      ${M2(n2.timer,266,a,10,C)}
      ${M2(n2.lock,282,a,10,C)}
      ${M2(n2.pump,298,a,10,e&&H.pump?H.pumpFault?r:t:C,H.pumpFault&&e?"blink-slow":"")}
    </g>
    ${[["fan",92],["mode",124],["minus",156],["power",190],["plus",224],["timer",256],["lock",288]].map(([M,s])=>x`<g>
        <circle cx=${s} cy="44" r="8.5" fill="none" stroke="rgba(70,76,86,0.42)" stroke-width="1" />
        ${M2(n2[M],Number(s),44,10,"rgba(70,76,86,0.6)")}
      </g>`)}
  `}var y7=2*a1.front-a1.corner;function o3(H,V=0,e=1,t=12){let C=R.l+14+10*H,r=R.r-14-10*H,i=a1.corner-2-(a1.corner-a1.back-6)*H,L=(a1.front-a1.corner)*(1-H)+1.5*H,o=[];for(let a=0;a<=t;a++){let n=V+(e-V)*a/t;o.push([C+(r-C)*n,i+4*L*n*(1-n)])}return o}var re=H=>H.map(([V,e],t)=>`${t?"L":"M"}${V.toFixed(1)} ${e.toFixed(2)}`).join(""),SV=Array.from({length:9},(H,V)=>.05+.71*Math.pow(V/8,1.12)),G2={t0:.18,t1:.52,u0:.17,u1:.83};function oe(H,V){let e=s=>`${V}-${s}`,t=s=>`url(#${e(s)})`,C=Math.max(0,Math.min(1,H.bucketFull?1:H.bucket)),r=Y.y+Y.h*(1-C),i=`M${R.l} ${a1.corner} Q${f5} ${y7} ${R.r} ${a1.corner}
    V${R.bot-24} Q${R.r} ${R.bot} ${R.r-26} ${R.bot} H${R.l+26} Q${R.l} ${R.bot} ${R.l} ${R.bot-24} Z`,L=`M${R.l} ${a1.corner} C${R.l} ${a1.back+16} ${R.l+7} ${a1.back} ${R.l+32} ${a1.back}
    H${R.r-32} C${R.r-7} ${a1.back} ${R.r} ${a1.back+16} ${R.r} ${a1.corner} Q${f5} ${y7} ${R.l} ${a1.corner} Z`,o=o3(G2.t0,G2.u0,G2.u1),a=o3(G2.t1,G2.u0+.01,G2.u1-.01),n=`${re(o)}L${a.slice().reverse().map(([s,d])=>`${s.toFixed(1)} ${d.toFixed(2)}`).join("L")}Z`,M=x`
    <ellipse cx=${f5} cy=${R.bot+18} rx="250" ry="18" fill=${t("shadow")} />
    <!-- casters -->
    ${[118,377].map(s=>x`<g>
        <rect x=${s-26} y=${R.bot-8} width="52" height="20" rx="5" fill="#26292d" />
        <rect x=${s-18} y=${R.bot+6} width="36" height="17" rx="7" fill="#1b1d20" />
        <rect x=${s-14} y=${R.bot+8} width="14" height="4" rx="2" fill="#4f555d" opacity="0.7" />
      </g>`)}

    <!-- front shell -->
    <path d=${i} fill=${t("bodyH")} />
    <path d=${i} fill=${t("bodyV")} />
    <!-- handle recesses glimpsed at the sides -->
    <path d=${`M${R.l+1.5} 118 v62`} stroke="#9aa1a9" stroke-width="3.5" stroke-linecap="round" opacity="0.65" />
    <path d=${`M${R.r-1.5} 118 v62`} stroke="#8d949c" stroke-width="3.5" stroke-linecap="round" opacity="0.75" />
    <!-- logo -->
    <text x=${f5-8} y="151" text-anchor="middle" font-family="'Avenir Next','Futura','Montserrat','Helvetica Neue',Arial,sans-serif"
      font-size="14.5" font-weight="500" fill="#6b6f75" letter-spacing="0.3">GoveeLife</text>

    <!-- bucket: seam, darker lower edge, level window and caution label -->
    <path d=${`M${R.l+1} ${ee} H${R.r-1}`} stroke="#000" stroke-opacity="0.2" stroke-width="1.6" />
    <path d=${`M${R.l+2} ${ee+2} H${R.r-2}`} stroke="#ffffff" stroke-opacity="0.95" stroke-width="1.6" />
    <path d=${`M${R.l+30} ${R.bot-2} H${R.r-30}`} stroke="#000" stroke-opacity="0.12" stroke-width="4" stroke-linecap="round" />
    <g>
      <rect x=${Y.x-2.5} y=${Y.y-2.5} width=${Y.w+5} height=${Y.h+5} rx="8" fill="#e8eaed" />
      <rect x=${Y.x} y=${Y.y} width=${Y.w} height=${Y.h} rx="6" fill=${t("win")} />
      <g clip-path=${t("winClip")}>
        <rect x=${Y.x} y=${r} width=${Y.w} height=${Y.y+Y.h-r} fill=${t("water")} style="transition: y 1.5s ease, height 1.5s ease" />
        <rect x=${Y.x} y=${r} width=${Y.w} height="2" fill="#e6f3ff" opacity="0.9" />
      </g>
      <rect x=${Y.x+2} y=${Y.y+6} width="2.4" height=${Y.h-12} rx="1.2" fill="#fff" opacity="0.35" />
    </g>
    <g opacity="0.8">
      <text x="326" y="459" font-family="Helvetica, Arial, sans-serif" font-size="5.2" font-weight="700" fill="#4b4f55">Caution</text>
      ${[0,1,2,3].map(s=>x`<rect x="326" y=${463+s*4} width=${s===3?34:58} height="1.6" fill="#8b9096" />`)}
    </g>

    <!-- top, seen from just above: louvered outlet nearest, vent opening under it, touch panel at the back -->
    <path d=${L} fill=${t("top")} />
    <g clip-path=${t("topClip")}>
      <path d=${n} fill="#7d858f" opacity="0.2" />
      ${[.3,.44,.56,.7].map(s=>{let d=o3(G2.t0,s,s,1)[0],l=o3(G2.t1,s,s,1)[0];return x`<path d=${`M${d[0].toFixed(1)} ${d[1].toFixed(2)}L${l[0].toFixed(1)} ${l[1].toFixed(2)}`} stroke="#fbfcfd" stroke-width="1.1" opacity="0.9" />`})}
      ${SV.map(s=>x`<path d=${re(o3(s))} fill="none" stroke="#aeb5be" stroke-opacity=${(.75-.3*s).toFixed(2)} stroke-width="1.1" />`)}
      <!-- touch panel along the back edge, foreshortened -->
      <g transform=${`translate(${f5-190*.56} ${a1.back+4}) scale(0.56 ${9/60})`}>${yV(H,V)}</g>
    </g>
    <path d=${L} fill="none" stroke="#ffffff" stroke-width="1.2" />
    <!-- crease where the top rolls over into the front -->
    <path d=${`M${R.l+2} ${a1.corner} Q${f5} ${y7} ${R.r-2} ${a1.corner}`} fill="none" stroke="#a9b2bf" stroke-opacity="0.75" stroke-width="1.6" />
    <path d=${`M${R.l+4} ${a1.corner+2.6} Q${f5} ${y7+2.6} ${R.r-4} ${a1.corner+2.6}`} fill="none" stroke="#ffffff" stroke-width="3" />
  `;return f`<svg viewBox=${H.trace?`0 0 ${J8.w} ${J8.h}`:`0 0 ${r0[0]} ${r0[1]}`}
    preserveAspectRatio="xMidYMid meet" role="img" aria-label="Govee H7152 dehumidifier">
    <defs>
      <linearGradient id=${e("bodyH")} x1="0" x2="1">
        <stop offset="0" stop-color="#d0d5db" />
        <stop offset="0.035" stop-color="#eceef1" />
        <stop offset="0.2" stop-color="#fafbfc" />
        <stop offset="0.5" stop-color="#ffffff" />
        <stop offset="0.82" stop-color="#f2f3f5" />
        <stop offset="0.96" stop-color="#dcdfe3" />
        <stop offset="1" stop-color="#c6ccd2" />
      </linearGradient>
      <linearGradient id=${e("bodyV")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity="0.5" />
        <stop offset="0.05" stop-color="#fff" stop-opacity="0" />
        <stop offset="0.75" stop-color="#000" stop-opacity="0" />
        <stop offset="1" stop-color="#000" stop-opacity="0.08" />
      </linearGradient>
      <linearGradient id=${e("top")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#e9ecef" />
        <stop offset="0.3" stop-color="#f1f3f5" />
        <stop offset="1" stop-color="#fafbfc" />
      </linearGradient>
      <linearGradient id=${e("panel")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#eef0f2" />
        <stop offset="1" stop-color="#e2e5e8" />
      </linearGradient>
      <linearGradient id=${e("win")} x1="0" x2="1">
        <stop offset="0" stop-color="#6c727a" />
        <stop offset="0.5" stop-color="#959ba3" />
        <stop offset="1" stop-color="#6a7078" />
      </linearGradient>
      <linearGradient id=${e("water")} x1="0" x2="1">
        <stop offset="0" stop-color="#3b7fd0" />
        <stop offset="0.5" stop-color="#8cc4ff" />
        <stop offset="1" stop-color="#3b7fd0" />
      </linearGradient>
      <radialGradient id=${e("shadow")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#000" stop-opacity=${H.dark?.6:.32} />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
      <filter id=${e("led")} x="-10%" y="-40%" width="120%" height="180%">
        <feGaussianBlur stdDeviation="0.9" result="b" />
        <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
      <clipPath id=${e("topClip")}><path d=${L} /></clipPath>
      <clipPath id=${e("winClip")}><rect x=${Y.x} y=${Y.y} width=${Y.w} height=${Y.h} rx="6" /></clipPath>
    </defs>
    ${H.trace?M:x`
        ${H.pump?x`<g>
              <path d=${Z7} fill="none" stroke="#000" stroke-opacity="0.18" stroke-width="7" transform="translate(0 4)" />
              <path d=${Z7} fill="none" stroke="#d7dde4" stroke-width="6" stroke-linecap="round" />
              <path d=${Z7} fill="none" stroke="#fff" stroke-opacity="0.8" stroke-width="1.4" transform="translate(0 -1.5)" />
              <path class=${H.pumping?"hose-flow":"hose-flow idle"} d=${Z7} fill="none" stroke="#5aa9ff"
                stroke-width="3.2" stroke-linecap="round" stroke-dasharray="14 60" opacity=${H.pumping?.9:0} />
            </g>`:null}
        <g transform=${`translate(${ie} ${Le}) scale(${a3})`}>${M}</g>`}
  </svg>`}var ae=`
  .hose-flow { animation: aa-hose 1.6s linear infinite; }
  .hose-flow.idle { animation: none; }
  @keyframes aa-hose { from { stroke-dashoffset: 74; } to { stroke-dashoffset: 0; } }
  .blink { animation: aa-blink 1s steps(2, start) infinite; }
  .blink-slow { animation: aa-blink 1.6s steps(2, start) infinite; }
  @keyframes aa-blink { to { opacity: 0.2; } }
`;function ne(){let H="demo_govee_h7152",V="basement_dehumidifier",e=0;return{platform:"govee",device:K(H,"Govee","H7152","Basement Dehumidifier"),entities:[{entity_id:`humidifier.${V}`,state:"on",attributes:{friendly_name:"Basement Dehumidifier",device_class:"dehumidifier",available_modes:["low","medium","high","auto","dryer"],min_humidity:30,max_humidity:80,humidity:45,mode:"auto",supported_features:1},reg:{translation_key:"govee_humidifier"}},{entity_id:`sensor.${V}_humidity`,state:"58.4",attributes:{friendly_name:"Basement Dehumidifier Humidity",device_class:"humidity",unit_of_measurement:"%",state_class:"measurement"},reg:{translation_key:"sensor_humidity"}},{entity_id:`sensor.${V}_temperature`,state:"64.2",attributes:{friendly_name:"Basement Dehumidifier Temperature",device_class:"temperature",unit_of_measurement:"\xB0F",state_class:"measurement"},reg:{translation_key:"sensor_temperature"}},{entity_id:`sensor.${V}_mode`,state:"pump",attributes:{friendly_name:"Basement Dehumidifier Mode",device_class:"enum",options:["pump","tank"]},reg:{translation_key:"govee_dehumidifier_mode"}},{entity_id:`binary_sensor.${V}_pump_state`,state:"off",attributes:{friendly_name:"Basement Dehumidifier Pump state",device_class:"problem"},reg:{translation_key:"govee_pump_state"}},{entity_id:`binary_sensor.${V}_water_tank_full`,state:"off",attributes:{friendly_name:"Basement Dehumidifier Water tank full",device_class:"problem"},reg:{translation_key:"govee_water_full"}},{entity_id:`button.${V}_clear_water_alert`,state:"unknown",attributes:{friendly_name:"Basement Dehumidifier Clear water alert"},reg:{translation_key:"clear_water_full"}},{entity_id:`binary_sensor.${V}_connectivity`,state:"on",attributes:{friendly_name:"Basement Dehumidifier Connectivity",device_class:"connectivity"},reg:{translation_key:"device_connectivity",entity_category:"diagnostic"}},{entity_id:`sensor.${V}_power`,state:"512",attributes:{friendly_name:"Basement Dehumidifier Power",device_class:"power",unit_of_measurement:"W",state_class:"measurement"},reg:{device_id:"demo_plug"}},{entity_id:`sensor.${V}_energy`,state:"412.7",attributes:{friendly_name:"Basement Dehumidifier Energy",device_class:"energy",unit_of_measurement:"kWh",state_class:"total_increasing"},reg:{device_id:"demo_plug"}}],service(t,C,r,i){let L=`humidifier.${V}`;return C==="humidifier"&&(r==="turn_on"?t.set(L,"on"):r==="turn_off"?t.set(L,"off"):r==="toggle"?t.set(L,t.get(L)?.state==="on"?"off":"on"):r==="set_mode"?t.set(L,"on",{mode:i.mode}):r==="set_humidity"&&t.set(L,void 0,{humidity:Number(i.humidity)})),C==="button"&&r==="press"&&(t.set(`binary_sensor.${V}_water_tank_full`,"off"),t.set(i.entity_id,new Date().toISOString())),!0},tick(t,C){let r=t.get(`humidifier.${V}`);if(!r)return;let i=t.get(`binary_sensor.${V}_water_tank_full`)?.state==="on",L=Number(t.get(`sensor.${V}_humidity`)?.state??58),o=Number(r.attributes.humidity??45),a=r.attributes.mode,n=r.state==="on"&&!i&&(a!=="auto"||L>o),M=a==="low"?.6:a==="high"||a==="dryer"?1.4:1,s=V0(L,n?30:64,n?.06*M:.03,C);Math.abs(s-L)>=.1&&t.set(`sensor.${V}_humidity`,s.toFixed(1));let d=r.state!=="on"?.8:n?480+M*40+Math.random()*20:46;t.set(`sensor.${V}_power`,d.toFixed(0)),e+=C,e>3600&&(e=0)}}}var g9={low:"M5 16h2V8H5zm0 0",medium:"M4 16h2V8H4zm5 0h2V8H9z",high:"M3 16h2V8H3zm5 0h2V8H8zm5 0h2V8h-2z"},n3=class extends t1{constructor(){super(...arguments);this.primaryRole="humidifier";this.viewBox=r0;this.defaultName="Govee H7152 Dehumidifier";this.roleSpecs={humidifier:{domains:["humidifier"],keys:["govee_humidifier"],anyOfDomain:!0},humidity:{domains:["sensor"],keys:["sensor_humidity"],deviceClasses:["humidity"],patterns:[/humidity$/]},temperature:{domains:["sensor"],keys:["sensor_temperature"],deviceClasses:["temperature"]},drain_mode:{domains:["sensor"],keys:["govee_dehumidifier_mode","drain_mode"],filter:e=>!e.state?.attributes.options||e.state.attributes.options.includes("pump")},pump_fault:{domains:["binary_sensor"],keys:["govee_pump_state","pump_fault"],patterns:[/pump_(state|fault)$/]},water_full:{domains:["binary_sensor"],keys:["govee_water_full","water_full"],patterns:[/water_(tank_)?full/]},water_latch:{domains:["binary_sensor"],keys:["govee_water_full"],patterns:[/water_tank_full$/],shared:!0},clear_alert:{domains:["button"],keys:["clear_water_full"],patterns:[/clear_water/]},connectivity:{domains:["binary_sensor"],keys:["device_connectivity"],deviceClasses:["connectivity"]},power:{domains:["sensor"],deviceClasses:["power"],units:["W"],patterns:[/_power$/],nearby:!0},energy:{domains:["sensor"],deviceClasses:["energy"],units:["kWh"],patterns:[/_energy$/],nearby:!0}}}static getConfigElement(){return document.createElement("govee-h7152-card-editor")}static getStubConfig(e){return T1(e,["govee","goveelife","mqtt"],t=>t.model.includes("h7152")||t.model.includes("h715"))}demoFixture(){return ne()}mode(){return String(this.pending("mode",this.attr("humidifier","mode")??"auto")).toLowerCase()}target(){return this.pending("target",this.num("humidifier","humidity"))}current(){return this.num("humidity")??this.num("humidifier","current_humidity")}full(){return this.isTrue("water_full")}latched(){return this.isTrue("water_latch")}flaggedFor(){let e=this.latched()?this.ent("water_latch"):this.full()?this.ent("water_full"):void 0;if(!e)return;let t=[Date.parse(String(e.attributes.changed_at??"")),Date.parse(e.last_changed)].filter(L=>Number.isFinite(L));if(!t.length)return;let C=Date.now()-Math.min(...t),r=Math.floor(C/864e5);if(r>=1)return`${r} day${r===1?"":"s"}`;let i=Math.floor(C/36e5);return i>=1?`${i} h`:"under an hour"}pumpMode(){return this.st("drain_mode")==="pump"}compressor(){if(!this.pending("power",this.isOn())||this.full())return!1;let t=this.num("power");if(t!==void 0)return t>=(this._config?.compressor_watts??150);if(this.mode()==="auto"){let C=this.current(),r=this.target();if(C!==void 0&&r!==void 0&&C<=r)return!1}return!0}fanLevel(){if(!this.pending("power",this.isOn()))return 0;let e=this.mode();return e==="low"?1:e==="medium"?2:e==="high"||e==="dryer"?3:this.compressor()?2:this.num("power")!==void 0&&(this.num("power")??0)>15?1:0}statusText(){let e=this.ent("humidifier");if(!e||e.state==="unavailable")return"Offline";if(!this.pending("power",this.isOn()))return"Off";if(this.full()){let L=this.flaggedFor();return`Bucket full${L?` for ${L}`:""} \xB7 stopped`}let t=this.mode(),C=this.target(),r=this.compressor();return t==="auto"?r?`Auto \xB7 Drying to ${this.fmt(C)}%`:`Auto \xB7 ${this.fmt(C)}% reached, idle`:t==="dryer"?"Laundry drying \xB7 High speed":`Continuous \xB7 ${t==="low"?"Low":t==="medium"?"Medium":"High"} speed`}alerts(){let e=[],t=this.flaggedFor(),C=t?` Flagged ${t} ago.`:"";return this.full()?e.push({icon:b2,text:this.pumpMode()?`Bucket full or removed.${C} Check the drain hose and pump.`:`Bucket full or removed.${C} Empty it, then clear the alert.`,tone:"warn"}):this.latched()&&e.push({icon:b2,text:`Govee still flags the bucket full.${C} If it has been emptied, clear the alert.`,tone:"info"}),this.isTrue("pump_fault")&&e.push({icon:f1,text:"Pump malfunction reported. Check the hose for kinks or blockage.",tone:"error"}),e}stats(){let e=[],t=this.ent("temperature");t&&e.push({key:"t",icon:Q1,label:"Temperature",value:this.fmt(this.num("temperature"),1),unit:t.attributes.unit_of_measurement,entity:t.entity_id});let C=this.num("power");return this.ent("power")&&e.push({key:"p",icon:Y0,label:"Power",value:this.fmt(C),unit:"W",sub:this.compressor()?"Compressor on":(C??0)>15?"Fan only":"Standby",entity:this.eid("power")}),e.push({key:"drain",icon:this.pumpMode()?h9:A7,label:"Drain",value:this.pumpMode()?"Pump":this.ent("drain_mode")?"Bucket":"\u2014",sub:this.full()?`Full${this.flaggedFor()?` \xB7 ${this.flaggedFor()}`:"!"}`:this.isTrue("pump_fault")?"Pump fault":this.latched()?"Alert latched":void 0,tone:this.full()||this.isTrue("pump_fault")?"warn":void 0,entity:this.eid("drain_mode")}),e}view(){let e=this.pending("power",this.isOn()),t=this.pending("showTarget",!1);return{on:e,mode:this.mode(),displayValue:t?this.target():this.current(),displayBlink:t,bucket:this.pumpMode()?.12:.45,bucketFull:this.full(),pump:this.pumpMode(),pumpFault:this.isTrue("pump_fault"),pumping:this.pumpMode()&&this.compressor(),wifi:this.st("connectivity")!=="off",dark:this.dark}}renderStage(){return oe(this.view(),this.uid)}renderOverlay(){let e=this.current();if(e===void 0)return Z;let t=this.target();return f`<div class="hero left">
      <div class="big">${this.fmt(e,e%1?1:0)}<span class="u">%</span></div>
      <div class="cap">Room humidity</div>
      ${t!==void 0?f`<div class="cap2">${this.mode()==="auto"?"Target":"Auto target"} ${this.fmt(t)}%</div>`:Z}
    </div>`}syncEffects(e){let t=this.fanLevel(),C=this.compressor(),r=this.dark;if(t>0){e.set("exhaust",{kind:"streak",x:(_2.x0+_2.x1)/2,y:_2.y-4,spreadX:(_2.x1-_2.x0)/2-10,spreadY:3,rate:7+t*6,angle:-Math.PI/2,cone:.12,speed:[70+t*25,100+t*30],life:[.8,1.2],size:[1.6,.6],alpha:C?r?.22:.26:r?.14:.16,color:C?r?"255,214,176":"214,138,80":r?"215,225,240":"130,140,155",drag:.6,turbulence:5,fadeIn:.25}),e.set("heat",{kind:"puff",x:(_2.x0+_2.x1)/2,y:_2.y-8,spreadX:60,spreadY:4,rate:C?6+t*2:0,angle:-Math.PI/2,cone:.3,speed:[30,55],life:[1.2,1.8],size:[10,34],alpha:r?.05:.06,color:r?"255,190,130":"240,150,80",drag:.6,turbulence:10});for(let i of[-1,1]){let L=i<0?x9.x0:x9.x1;e.set(`intake${i}`,{kind:"streak",x:L+i*58,y:255,spreadX:14,spreadY:80,rate:2+t*2,angle:i<0?0:Math.PI,cone:.12,speed:[26+t*8,38+t*10],life:[1.3,1.7],size:[1.3,.5],alpha:r?.3:.28,color:r?"130,190,255":"70,135,215",drag:.15,turbulence:3,fadeIn:.35,clip:i<0?[0,150,L-2,260]:[L+2,150,r0[0]-L,260]})}}else for(let i of["exhaust","heat","intake-1","intake1"])e.set(i,null);C&&!this.pumpMode()&&!this.full()?e.set("drip",{kind:"drop",x:s2.x+s2.w/2,y:s2.y+2,spreadX:1,rate:1.2,angle:Math.PI/2,speed:[10,20],life:[.9,1.1],size:[1.1,1.1],alpha:.9,color:"170,215,255",gravity:[0,90],clip:[s2.x,s2.y,s2.w,s2.h],floorY:s2.y+s2.h*.55}):e.set("drip",null)}renderControls(){let e=this.pending("power",this.isOn()),t=(this.attr("humidifier","available_modes")??["low","medium","high","auto","dryer"]).map(M=>M.toLowerCase()),C={auto:["Auto",l5],low:["Low",g9.low],medium:["Med",g9.medium],high:["High",g9.high],dryer:["Dryer",m9]},i=["auto","low","medium","high","dryer"].filter(M=>t.includes(M)).map(M=>({value:M,label:C[M][0],icon:C[M][1]})),L=this.num("humidifier","min_humidity")??30,o=this.num("humidifier","max_humidity")??80,a=this.target(),n=this.mode()==="auto";return f`
      <aa-segmented
        .options=${i}
        .value=${e?this.mode():""}
        label="Mode"
        @value-changed=${M=>this.setMode(M.detail.value)}
      ></aa-segmented>
      <div class="row">
        <div class="row-head">
          <span>Target humidity${n?"":" \xB7 switches to Auto"}</span><span class="val">${this.fmt(a)}%</span>
        </div>
        <aa-slider
          novalue
          label="Target humidity"
          unit="%"
          .min=${L}
          .max=${o}
          .step=${5}
          .value=${a??45}
          .marker=${this.current()}
          @value-changing=${()=>this.setPending("showTarget",!0,4e3)}
          @value-changed=${M=>this.setTarget(M.detail.value)}
        ></aa-slider>
      </div>
      ${(this.full()||this.latched())&&this.ent("clear_alert")?f`<div class="chips">
            <button class="chip" @click=${()=>this.clearAlert()}>
              ${B(A7)} Bucket emptied · clear alert
            </button>
          </div>`:Z}
      ${this.has("humidity")?Z:f`<div class="row-head"><span>Room humidity needs the Govee account login in the integration options.</span></div>`}
    `}setMode(e){let t=this.eid("humidifier");t&&(this.setPending("mode",e),this.setPending("power",!0),this.call("humidifier","set_mode",{entity_id:t,mode:e}))}setTarget(e){let t=this.eid("humidifier");t&&(this.setPending("target",e,9e4),this.setPending("showTarget",!0,4e3),this.call("humidifier","set_humidity",{entity_id:t,humidity:e}),this.mode()!=="auto"&&(this.attr("humidifier","available_modes")??[]).includes("auto")&&this.setMode("auto"))}clearAlert(){let e=this.eid("clear_alert");e&&this.call("button","press",{entity_id:e})}};n3.styles=[V1,d1,G`${O1(ae)}`,G`:host { --aa-accent: #e0892e; }`];var bV=[[0,9,0,50],[9.1,35.4,51,100],[35.5,55.4,101,150],[55.5,125.4,151,200],[125.5,225.4,201,300],[225.5,325.4,301,500]],_V=[[0,54,0,50],[55,154,51,100],[155,254,101,150],[255,354,151,200],[355,424,201,300],[425,604,301,500]];function Me(H,V,e){let t=10**e,C=Math.floor(Math.max(0,H)*t)/t;for(let[r,i,L,o]of V)if(C<=i)return Math.round((o-L)/(i-r)*(Math.max(C,r)-r)+L);return 500}function se(H,V){let e=H!==void 0&&Number.isFinite(H)?Me(H,bV,1):void 0,t=V!==void 0&&Number.isFinite(V)?Me(V,_V,0):void 0;if(e===void 0&&t===void 0)return;let C=Math.max(e??0,t??0);return{value:C,category:S7(C),pollutant:t!==void 0&&(e===void 0||t>e)?"PM10":"PM2.5"}}function S7(H){return H<=50?"Good":H<=100?"Moderate":H<=150?"Sensitive groups":H<=200?"Unhealthy":H<=300?"Very unhealthy":"Hazardous"}function de(H){return["Good","Fair","Moderate","Poor","Very poor"][Math.min(5,Math.max(1,Math.round(H)))-1]}var wV={pm25:"PM2.5",pm10:"PM10",o3:"O\u2083",ozone:"O\u2083",no2:"NO\u2082",nitrogendioxide:"NO\u2082",so2:"SO\u2082",sulfurdioxide:"SO\u2082",sulphurdioxide:"SO\u2082",co:"CO",carbonmonoxide:"CO",co2:"CO\u2082",carbondioxide:"CO\u2082",voc:"VOC",hcho:"HCHO",formaldehyde:"HCHO"};function Z9(H){if(H.includes(","))return H.split(",").map(e=>Z9(e.trim())).filter(Boolean).join(", ");let V=H.toLowerCase().replace(/[^a-z0-9]/g,"");return wV[V]??H.charAt(0).toUpperCase()+H.slice(1).replace(/_/g," ")}function g5(H,V,e=1,t="Daily usage"){if(!H.length)return f``;let C=300,r=86,i=14,L=16,o=Math.max(...H.map(d=>d.value),.001),a=3,n=(C-a*(H.length-1))/H.length,M=H.filter(d=>!d.partial).reduce((d,l)=>d+l.value,0)/Math.max(1,H.filter(d=>!d.partial).length),s=d=>i+(r-i-L)*(1-d/o);return f`<svg class="chart" viewBox="0 0 ${C} ${r}" preserveAspectRatio="none" role="img" aria-label=${t}>
    ${M>0?x`<line x1="0" x2=${C} y1=${s(M)} y2=${s(M)} class="avg" />
          <text x=${C} y=${s(M)-3} class="avg-t" text-anchor="end">avg ${M.toFixed(e)} ${V}</text>`:null}
    ${H.map((d,l)=>{let p=l*(n+a),c=Math.max(1.5,r-L-s(d.value));return x`<g>
        <title>${d.title??`${d.label}: ${d.value.toFixed(e)} ${V}`}</title>
        <rect x=${p} y=${r-L-c} width=${n} height=${c} rx=${Math.min(3,n/3)}
          class=${`bar ${d.highlight?"hl":""} ${d.partial?"partial":""}`} />
        ${H.length<=16||l%2===0?x`<text x=${p+n/2} y=${r-4} class="lbl" text-anchor="middle">${d.label}</text>`:null}
      </g>`})}
  </svg>`}function b7(H,V){let e=H.slice(-12),t=r=>r.toLocaleDateString(void 0,{month:"short",day:"numeric"}),C=e.map((r,i)=>{let L=new Date(r.to);return L.setDate(L.getDate()+1),{label:L.toLocaleDateString(void 0,{month:"short"}),value:r.value,highlight:i===e.length-1,title:`${t(r.from)} \u2013 ${t(r.to)}: ${Math.round(r.value)} ${V} over ${r.days} days`}});return f`<div>
    <div class="section-title">
      <span>Last ${e.length} ${e.length===1?"bill":"bills"}</span><span class="aside">${V} · National Grid bills</span>
    </div>
    ${g5(C,V,0,"Usage per bill")}
  </div>`}var i0=G`
  .chart {
    width: 100%;
    height: 96px;
    display: block;
    overflow: visible;
  }
  .chart .bar {
    fill: color-mix(in srgb, var(--aa-accent) 55%, transparent);
  }
  .chart .bar.hl {
    fill: var(--aa-accent);
  }
  .chart .bar.partial {
    fill: color-mix(in srgb, var(--aa-accent) 30%, transparent);
  }
  .chart .lbl {
    font-size: 8px;
    fill: var(--aa-fg2);
  }
  .chart .avg {
    stroke: var(--aa-fg2);
    stroke-dasharray: 3 3;
    stroke-width: 0.8;
    opacity: 0.6;
    vector-effect: non-scaling-stroke;
  }
  .chart .avg-t {
    font-size: 8px;
    fill: var(--aa-fg2);
  }
  .section-title {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    font-size: 0.78rem;
    letter-spacing: 0.3px;
    text-transform: uppercase;
    color: var(--aa-fg2);
    margin: 2px 0 6px;
  }
  .section-title .aside {
    text-transform: none;
    letter-spacing: 0;
  }
`;var le=new Map;async function j1(H,V,e,t,C=["change","sum"],r=600*1e3,i){let L=JSON.stringify([V,e.toISOString().slice(0,13),t,C,i]),o=le.get(L);if(o&&Date.now()-o.at<r)return o.rows;let a=await H.callWS({type:"recorder/statistics_during_period",start_time:e.toISOString(),statistic_ids:V,period:t,types:C,...i?{units:i}:{}});return le.set(L,{at:Date.now(),rows:a??{}}),a??{}}function D1(H=0){let V=new Date;return V.setHours(0,0,0,0),V.setDate(V.getDate()-H),V}var pe=new Map;function z2(H,V){let e=V?pe.get(V):null;if(V&&e===void 0){try{e=new Intl.DateTimeFormat("en-US",{timeZone:V,year:"numeric",month:"numeric",day:"numeric"})}catch{e=null}pe.set(V,e)}if(e){let C=e.formatToParts(H),r=i=>Number(C.find(L=>L.type===i)?.value);return new Date(r("year"),r("month")-1,r("day"))}let t=new Date(H);return t.setHours(0,0,0,0),t}function L0(H,V,e){let t=[];for(let r=V-1;r>=0;r--)t.push({day:D1(r),value:0});let C=new Map(t.map((r,i)=>[r.day.toDateString(),i]));for(let r of H)for(let i of r){let L=z2(i.start,e).toDateString(),o=C.get(L);o!==void 0&&typeof i.change=="number"&&(t[o].value+=i.change)}return t}function _7(H,V){let e=[],t=0;for(let C of H){if(typeof C.change!="number")continue;let r=z2(C.start,V),i=e.at(-1),L=i?new Date(i.to):void 0;L?.setDate(L.getDate()+1),i&&L?.getTime()===r.getTime()&&Math.abs(C.change-t)<=1e-6*Math.max(1,Math.abs(t))?(i.to=r,i.days++,i.value+=C.change):(e.push({from:r,to:r,days:1,value:C.change}),t=C.change)}return e.slice(1)}function M3(H){if(H?.length){for(let V=H.length-1;V>=0;V--)if(typeof H[V].sum=="number")return H[V].sum}}function kV(H,V){let e=new Date(V);return e.setHours(0,0,0,0),H.filter(t=>t.day.getTime()>e.getTime()).reduce((t,C)=>t+C.value,0)}function s3(H){if(!H)return;if(H instanceof Date)return Number.isNaN(H.getTime())?void 0:new Date(H.getUTCFullYear(),H.getUTCMonth(),H.getUTCDate());let V=/^(\d{4})-(\d{2})-(\d{2})/.exec(String(H));if(V)return new Date(Number(V[1]),Number(V[2])-1,Number(V[3]))}function w7(H){let V=D1(0).getTime(),e=new Date(H);return e.setHours(0,0,0,0),Math.max(0,Math.round((V-e.getTime())/864e5))}function d3(H,V,e,t,C=0){let r=s3(t);if(e==null||!r)return H===void 0?void 0:H+C;let i=kV(V,r);if(H===void 0)return e+i+C;let L=e-(H-i);return H+L+C}var me={w:800,h:1200},l3=[400,520],W2=.565,$=399,xe=262-$*W2,ge=501-990*W2,Ze=H=>xe+H*W2,y5=H=>ge+H*W2,s1={w:82,top:137,bot:727},K1={w:52.5,top:161,bot:700},$9=104,y9={d:1280,y:302},S9={yc:645,r:82.5},C2={top:680,bot:758,r0:73.5,r1:87},N={r:87,top:758,perfTop:771,perfBot:942,footTop:950,bot:990},w9={y:748,r:85.5},G1={x:77.5,top:227,bot:635},$V=[250,274.5,291,297,319,340,358,378,397,414,429,446,461,475,489,499,514,526,537,548,558,566,577,586,594,603,610,618,625],a0=Ze($),p3=N.r*W2,Da={top:y5(s1.top),outerHalfW:s1.w*W2,inner:{halfW:K1.w*W2,top:y5(K1.top),bottom:y5(K1.bot)}},H2={top:y5(N.perfTop),bottom:y5(N.perfBot)},ce={white_silver:{face:"#f3f6f9",faceHi:"#ffffff",edge:"#cbd0d4",lip:"#c9ced4",slot:"#2b2f35",side:["#b3b9c0","#eef1f4","#d3d8dd"],tunnel:["#868b92","#cfd3d8","#f0f2f5"],cone:[[0,"#dcdcde"],[.05,"#b4b2b6"],[.13,"#555256"],[.22,"#29272a"],[.33,"#333134"],[.43,"#7a7a7d"],[.51,"#b3b4b6"],[.58,"#c6c7c8"],[.66,"#8c8b8e"],[.75,"#3c3a3d"],[.85,"#242125"],[.93,"#4d4a4c"],[.98,"#a9a6a9"],[1,"#c3c0c4"]],metal:[[0,"#a9b0b8"],[.06,"#c3c9d0"],[.16,"#7f878f"],[.34,"#e3e8f0"],[.47,"#ffffff"],[.6,"#c6cdd4"],[.84,"#81888f"],[.95,"#b9c0c7"],[1,"#a1a8af"]],holes:"#07090c",foot:[[0,"#dfe2e7"],[.08,"#cdd1d9"],[.3,"#ececf2"],[.46,"#ffffff"],[.62,"#fbfcfe"],[.8,"#dfe1e6"],[.92,"#c9ccd4"],[1,"#dadde2"]]},iron_blue:{face:"#a2a5ae",faceHi:"#c4c6ce",edge:"#7b7f86",lip:"#5c6067",slot:"#24272c",side:["#6c7078","#b9bcc4","#8f939b"],tunnel:["#55585e","#8d9199","#b8bbc3"],cone:[[0,"#cac9cc"],[.06,"#aca9ac"],[.14,"#46424a"],[.2,"#5a5b5f"],[.28,"#d0d1d4"],[.36,"#76797e"],[.5,"#afafb8"],[.64,"#9b9ca5"],[.76,"#4a4d51"],[.84,"#585c5e"],[.9,"#3b3d40"],[.96,"#858284"],[1,"#c9c7ca"]],metal:[[0,"#0479c4"],[.06,"#0a8ad6"],[.16,"#2d4482"],[.34,"#0a8fe0"],[.47,"#22bcff"],[.6,"#0878c9"],[.84,"#2a4786"],[.95,"#0a86d2"],[1,"#0470b8"]],holes:"#0b0e18",foot:[[0,"#a6a7ae"],[.08,"#5d5f67"],[.18,"#3b3d42"],[.35,"#595a63"],[.5,"#9b9ea9"],[.6,"#b2b5bf"],[.75,"#91949e"],[.86,"#4d4e56"],[.94,"#3b3d42"],[1,"#6e7079"]]},black_nickel:{face:"#555a61",faceHi:"#8d939c",edge:"#3e4248",lip:"#2a2d31",slot:"#141518",side:["#26292d","#5f636a","#3f4349"],tunnel:["#1f2124","#3b3f44","#5d6268"],cone:[[0,"#cac9cc"],[.06,"#abaaad"],[.14,"#4a4147"],[.2,"#2b2d30"],[.28,"#b9bdc3"],[.36,"#484d53"],[.5,"#727984"],[.64,"#5a5e66"],[.76,"#1f1f24"],[.84,"#2f2f33"],[.9,"#141517"],[.96,"#878084"],[1,"#c9c7ca"]],metal:[[0,"#cfcccf"],[.06,"#a9a5a8"],[.16,"#565153"],[.34,"#a9a7aa"],[.47,"#e2e0e2"],[.6,"#7a777a"],[.84,"#5b5759"],[.95,"#c4c0c3"],[1,"#aeaaad"]],holes:"#000000",foot:[[0,"#939499"],[.08,"#474448"],[.18,"#222023"],[.35,"#3a3b40"],[.5,"#6a6f78"],[.6,"#7b7e88"],[.75,"#61656c"],[.86,"#333237"],[.94,"#201d1f"],[1,"#5d5c60"]]}};function Z5(H,V,e){return`M${$-H} ${V+H} A${H} ${H} 0 0 1 ${$+H} ${V+H} V${e-H} A${H} ${H} 0 0 1 ${$-H} ${e-H} Z`}function OV(H,V,e,t=16){let C=[];for(let r=0;r<=t;r++){let i=Math.PI+Math.PI*r/t;C.push([$+H*Math.cos(i),V+H+H*Math.sin(i)])}for(let r=0;r<=t;r++){let i=Math.PI*r/t;C.push([$+H*Math.cos(i),e-H+H*Math.sin(i)])}return C}var ye=Z5(s1.w,s1.top,s1.bot),o0=Z5(K1.w,K1.top,K1.bot),Ae=`${ye} ${o0}`,TV=OV(s1.w,s1.top,s1.bot);function k9(H,V,e){let t=(y9.d-$9/2)/(y9.d-H*V),C=1-(1-t)*.35;return{a:C*V,k:t,e:$+C*H*e-C*V*$,f:y9.y*(1-t)}}var ue=H=>`matrix(${H.a.toFixed(5)} 0 0 ${H.k.toFixed(5)} ${H.e.toFixed(3)} ${H.f.toFixed(3)})`,ve=H=>H.a*($-Math.sign(H.a||1)*s1.w)+H.e,he=H=>H.a*($+Math.sign(H.a||1)*s1.w)+H.e;function fe(H,V,e){return(V[0]-H[0])*(e[1]-H[1])-(V[1]-H[1])*(e[0]-H[0])}function PV(H,V){let e=[];for(let[i,L]of TV)e.push([H.a*i+H.e,H.k*L+H.f]),e.push([V.a*i+V.e,V.k*L+V.f]);e.sort((i,L)=>i[0]-L[0]||i[1]-L[1]);let t=[];for(let i of e){for(;t.length>=2&&fe(t[t.length-2],t[t.length-1],i)<=0;)t.pop();t.push(i)}let C=[];for(let i=e.length-1;i>=0;i--){let L=e[i];for(;C.length>=2&&fe(C[C.length-2],C[C.length-1],L)<=0;)C.pop();C.push(L)}return`M${t.slice(0,-1).concat(C.slice(0,-1)).map(([i,L])=>`${i.toFixed(2)} ${L.toFixed(2)}`).join("L")}Z`}var Se=H=>C2.r0+(H-C2.top)*(C2.r1-C2.r0)/(C2.bot-C2.top);function RV(H){let V=Math.sin(H),e=700;for(let t=0;t<4;t++){let C=Se(e);e=S9.yc+Math.sqrt(Math.max(0,S9.r*S9.r-C*C*V*V))}return e}function BV(H){let V=[];for(let e=0;e<=28;e++){let t=-Math.PI/2+Math.PI*e/28,C=RV(t-H);V.push([$+Se(C)*Math.sin(t),C])}return V}function be(H){let e=`M${BV(H).map(([C,r])=>`${C.toFixed(2)} ${r.toFixed(2)}`).join("L")}`;return{body:`${e}L${$+C2.r1} ${C2.bot+1}Q${$} ${C2.bot+5} ${$-C2.r1} ${C2.bot+1}Z`,edge:e}}var b9=be(0),_9=H=>H.map(([V,e])=>x`<stop offset=${V} stop-color=${e} />`);function FV(H,V){let e=H.on,t=H.night?.45:1,C=H.lcdValue.length>3?8.2:10.5;return x`
    <circle r="16.9" fill="#9aa0a7" />
    <circle r="16.2" fill="#0b0c0e" />
    <circle r="16.2" fill=${`url(#${V})`} opacity="0.5" />
    <g opacity=${e?t:0} style="transition: opacity .6s">
      <!-- level bar -->
      <rect x="-11.5" y="-6.5" width="1.4" height="12" rx="0.7" fill="#2a2e34" />
      <rect x="-11.5" y=${5.5-12*H.aqLevel} width="1.4" height=${12*H.aqLevel} rx="0.7" fill=${H.aqColor} />
      <path d="M-12.4 6.6 l1.3 1.1 l1.3 -1.1" fill="none" stroke=${H.aqColor} stroke-width="0.6" />
      <!-- mode line -->
      <g fill="#f2f5f8" font-family="Helvetica, Arial, sans-serif">
        ${H.auto?x`<text x="-3.8" y="-7.6" font-size="3.6" font-weight="600" letter-spacing="0.1">AUTO</text>
              <path d="M-7.6 -9.6 q1 -1.2 2 0 t2 0" fill="none" stroke="#f2f5f8" stroke-width="0.5" />`:x`<g>${Array.from({length:10},(r,i)=>x`<rect x=${-6+i*1.3} y=${-7.4-(i+1)*.35} width="0.8" height=${(i+1)*.35+.5}
              fill=${i<H.speed?"#f2f5f8":"#3a3f46"} />`)}</g>`}
        <text x="3" y="4.4" font-size=${C} font-weight="300" text-anchor="end">${H.lcdValue}</text>
        <text x="4" y="-0.6" font-size="2.6">${H.lcdUnit}</text>
        <text x="-3.8" y="9.6" font-size="2.5" letter-spacing="0.1" fill="#b8c0c8">${H.lcdLabel}</text>
      </g>
    </g>`}function DV(H){let e=Math.floor(Math.PI/2*N.r/4.2),t=[];for(let C=-e;C<=e;C++){let r=C*4.2/N.r,i=Math.cos(r);if(i<.1)continue;let L=$+N.r*Math.sin(r);t.push(x`<line x1=${L.toFixed(2)} y1=${N.perfTop} x2=${L.toFixed(2)} y2=${N.perfBot}
      stroke-dashoffset=${C%2?1.82:0} opacity=${(.45+.55*i).toFixed(2)}
      transform=${`translate(${L.toFixed(2)} 0) scale(${i.toFixed(3)} 1) translate(${(-L).toFixed(2)} 0)`} />`)}return x`<g stroke=${H} stroke-width="2.75" stroke-linecap="round" stroke-dasharray="0 3.64">${t}</g>`}function _e(H,V){let e=L=>`${V}-${L}`,t=L=>`url(#${e(L)})`,C=ce[H.finish]??ce.white_silver,r=$V.map(L=>`M${$-G1.x-1.7} ${L}h3.4M${$+G1.x-1.7} ${L}h3.4`).join(""),i=x`
    <ellipse cx=${$} cy="993" rx="128" ry="11" fill=${t("shadow")} />

    <!-- LOOP -->
    <g mask=${t("see")}>
      <path class="l-hull" d=${ye} fill=${t("side")} stroke="#000" stroke-opacity="0.1" stroke-width="1" />
      <line class="l-seam-l" x1="0" y1="0" x2="0" y2="0" stroke=${C.slot} stroke-width="1.8" opacity="0" />
      <line class="l-seam-r" x1="0" y1="0" x2="0" y2="0" stroke=${C.slot} stroke-width="1.8" opacity="0" />
      <path class="l-tunnel" d=${o0} fill=${t("tunnel")} />
      <!-- back lip of the aperture, seen through the front one -->
      <g clip-path=${t("nh")}><path class="l-far-edge" d=${o0} fill="none" stroke="#000" stroke-opacity="0.2" stroke-width="1.4" /></g>
      <g class="l-near">
        <path d=${Ae} fill-rule="evenodd" fill=${C.face} />
        <!-- rounded rim: soft grey outer band, bright crown, grey lip rolling into the aperture -->
        <path d=${Z5(s1.w-4.5,s1.top+4.5,s1.bot-4.5)} fill="none" stroke=${C.edge} stroke-width="9" opacity="0.75" />
        <path d=${Z5(s1.w-1,s1.top+1,s1.bot-1)} fill="none" stroke=${C.edge} stroke-width="2" />
        <path d=${Z5(s1.w-15,s1.top+13,s1.bot-15)} fill="none" stroke=${C.faceHi} stroke-width="9" opacity="0.9" />
        <path d=${Z5(K1.w+3.6,K1.top-3.6,K1.bot+3.6)} fill="none" stroke=${C.lip} stroke-width="7.2" />
        <path d=${Z5(K1.w+.7,K1.top-.7,K1.bot+.7)} fill="none" stroke="#fff" stroke-width="1.4" opacity="0.6" />
        <!-- air slots along the outer edge, broken by internal ribs -->
        <path d=${`M${$-G1.x} ${G1.top}V${G1.bot}M${$+G1.x} ${G1.top}V${G1.bot}`} stroke=${C.slot} stroke-width="2.3" />
        <path d=${r} stroke=${C.edge} stroke-width="1.6" />
        <path class="l-turn" d=${Ae} fill-rule="evenodd" fill="#000" opacity="0" />
      </g>
    </g>

    <!-- CRADLE: polished cone, cut to hold the loop -->
    <path class="cone" d=${b9.body} fill=${t("cone")} />
    <path class="cone-shade" d=${b9.body} fill=${t("coneV")} />
    <path class="cone-edge" d=${b9.edge} fill="none" stroke="#141416" stroke-opacity="0.55" stroke-width="1.6" />
    <g class="lcd" transform=${`translate(${$} ${w9.y})`}>${FV(H,e("glass"))}</g>

    <!-- FILTER SHROUD: solid lip, micro-perforated band, solid lip -->
    <path d=${`M${$-N.r} ${N.top}Q${$} ${N.top+4} ${$+N.r} ${N.top}V950H${$-N.r}Z`} fill=${t("metal")} />
    ${DV(C.holes)}
    <path d=${`M${$-N.r} ${N.top}Q${$} ${N.top+4} ${$+N.r} ${N.top}`} fill="none" stroke="#121315" stroke-opacity="0.7" stroke-width="1.8" />
    <path d=${`M${$-N.r} ${N.top+2.4}Q${$} ${N.top+6.4} ${$+N.r} ${N.top+2.4}`} fill="none" stroke="#fff" stroke-opacity="0.45" stroke-width="1.2" />
    <path d=${`M${$-N.r} ${N.perfTop-2}Q${$} ${N.perfTop+2} ${$+N.r} ${N.perfTop-2}`} fill="none" stroke="#000" stroke-opacity="0.12" stroke-width="1" />

    <!-- FOOT: solid band at the bottom, no vents -->
    <path d=${`M${$-88} ${N.footTop-1}Q${$} ${N.footTop+5} ${$+88} ${N.footTop-1}V978Q${$+88} 988 ${$+76} 989Q${$} 994 ${$-76} 989Q${$-88} 988 ${$-88} 978Z`}
      fill=${t("foot")} />
    <path d=${`M${$-88} ${N.footTop-2.5}Q${$} ${N.footTop+3.5} ${$+88} ${N.footTop-2.5}`} fill="none" stroke="#15171a" stroke-opacity="0.85" stroke-width="2.4" />
    <path d=${`M${$-88} ${N.footTop+.8}Q${$} ${N.footTop+6.8} ${$+88} ${N.footTop+.8}`} fill="none" stroke="#fff" stroke-opacity="0.5" stroke-width="1.2" />
    <path d=${`M${$-88} 957Q${$} 963 ${$+88} 957`} fill="none" stroke="#000" stroke-opacity="0.16" stroke-width="1" />
  `;return f`<svg viewBox=${H.trace?`0 0 ${me.w} ${me.h}`:`0 0 ${l3[0]} ${l3[1]}`}
    preserveAspectRatio="xMidYMid meet" role="img" aria-label="Dyson Pure Cool tower fan">
    <defs>
      <!-- spans the visible outer side surface; endpoints are moved every frame -->
      <linearGradient id=${e("side")} class="g-side" gradientUnits="userSpaceOnUse" x1=${$-s1.w} x2=${$+s1.w} y1="0" y2="0">
        <stop offset="0" stop-color=${C.side[0]} />
        <stop offset="0.42" stop-color=${C.side[1]} />
        <stop offset="0.75" stop-color=${C.side[1]} />
        <stop offset="1" stop-color=${C.side[2]} />
      </linearGradient>
      <linearGradient id=${e("tunnel")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color=${C.tunnel[0]} />
        <stop offset="0.025" stop-color=${C.tunnel[0]} />
        <stop offset="0.06" stop-color=${C.tunnel[1]} />
        <stop offset="0.55" stop-color=${C.tunnel[1]} />
        <stop offset="0.93" stop-color=${C.tunnel[2]} />
        <stop offset="1" stop-color=${C.tunnel[2]} />
      </linearGradient>
      <linearGradient id=${e("cone")} gradientUnits="userSpaceOnUse" x1=${$-N.r} x2=${$+N.r} y1="0" y2="0">
        ${_9(C.cone)}
      </linearGradient>
      <linearGradient id=${e("coneV")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#000" stop-opacity="0.3" />
        <stop offset="0.35" stop-color="#000" stop-opacity="0" />
        <stop offset="0.85" stop-color="#fff" stop-opacity="0" />
        <stop offset="1" stop-color="#fff" stop-opacity="0.12" />
      </linearGradient>
      <linearGradient id=${e("metal")} gradientUnits="userSpaceOnUse" x1=${$-N.r} x2=${$+N.r} y1="0" y2="0">
        ${_9(C.metal)}
      </linearGradient>
      <linearGradient id=${e("foot")} gradientUnits="userSpaceOnUse" x1=${$-88} x2=${$+88} y1="0" y2="0">
        ${_9(C.foot)}
      </linearGradient>
      <radialGradient id=${e("glass")} cx="0.35" cy="0.25" r="0.8">
        <stop offset="0" stop-color="#fff" stop-opacity="0.35" />
        <stop offset="0.4" stop-color="#fff" stop-opacity="0.04" />
        <stop offset="1" stop-color="#fff" stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${e("shadow")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#000" stop-opacity=${H.dark?.6:.3} />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
      <clipPath id=${e("fh")}><path class="c-far-hole" d=${o0} /></clipPath>
      <clipPath id=${e("nh")}><path class="c-near-hole" d=${o0} /></clipPath>
      <!-- what can be seen straight through the loop: inside both the front and back apertures -->
      <mask id=${e("see")} maskUnits="userSpaceOnUse" x="-400" y="-400" width="1600" height="2000">
        <rect x="-400" y="-400" width="1600" height="2000" fill="#fff" />
        <g clip-path=${t("fh")}><path class="m-near-hole" d=${o0} fill="#000" /></g>
      </mask>
    </defs>
    ${H.trace?i:x`<g transform=${`translate(${xe.toFixed(3)} ${ge.toFixed(3)}) scale(${W2})`}>${i}</g>`}
  </svg>`}function O9(H,V){let e=V*Math.PI/180,t=Math.cos(e),C=Math.sin(e),r=(t>=0?1:-1)*($9/2),i=k9(r,t,C),L=k9(-r,t,C),o=ue(i),a=ue(L),n=u=>H.querySelector(u);for(let u of[".l-near",".l-tunnel",".m-near-hole",".c-near-hole"])n(u)?.setAttribute("transform",o);for(let u of[".c-far-hole",".l-far-edge"])n(u)?.setAttribute("transform",a);n(".l-hull")?.setAttribute("d",PV(i,L)),n(".l-turn")?.setAttribute("opacity",(.22*Math.abs(C)).toFixed(3));let M=(i.k+L.k)/2,s=(i.f+L.f)/2,d=(u,g,b)=>{let y=n(u);if(!y)return;let w=Math.max(0,Math.min(1,(Math.abs(g-b)-2)/10));y.setAttribute("x1",((g+b)/2).toFixed(2)),y.setAttribute("x2",((g+b)/2).toFixed(2)),y.setAttribute("y1",(M*G1.top+s).toFixed(2)),y.setAttribute("y2",(M*G1.bot+s).toFixed(2)),y.setAttribute("opacity",(.85*w).toFixed(3))},l=ve(i),p=ve(L),c=he(i),v=he(L);d(".l-seam-l",p<l?p:l,l),d(".l-seam-r",v>c?v:c,c);let A=n(".g-side");if(A){let[u,g]=l-p>=v-c?[p,l]:[v,c];A.setAttribute("x1",u.toFixed(2)),A.setAttribute("x2",(Math.abs(g-u)<1?u+1:g).toFixed(2))}let h=be(e);n(".cone")?.setAttribute("d",h.body),n(".cone-shade")?.setAttribute("d",h.body),n(".cone-edge")?.setAttribute("d",h.edge);let m=n(".lcd");if(m){let u=$+w9.r*C;m.setAttribute("transform",`translate(${u.toFixed(2)} ${w9.y}) scale(${Math.max(.02,t).toFixed(4)} 1)`),m.setAttribute("opacity",t>.15?Math.min(1,(t-.15)*4).toFixed(3):"0")}}function we(H){let V=H*Math.PI/180,e=Math.cos(V),t=k9((e>=0?1:-1)*($9/2),e,Math.sin(V));return[-1,1].map(C=>({x:Ze(t.a*($+C*G1.x)+t.e),top:y5(t.k*G1.top+t.f),bottom:y5(t.k*G1.bot+t.f)}))}function EV(H,V){let e=[];for(let t=0;t<H;t++){let C=V+t*36e5,r=new Date(C).getHours(),i=(o,a,n)=>a*Math.exp(-(((r-o+24)%24)**2)/(2*n*n)),L=4+i(7.5,9,1.2)+i(18.5,22,1.4)+1.5*Math.sin(C/5e6);e.push({start:C,end:C+36e5,mean:Math.max(1.5,L)})}return e}function ke(H={}){let V="living_room_purifier",e=`fan.${V}`,t={"45\xB0":45,"90\xB0":90,"180\xB0":180,"350\xB0":350},C=18,r=[{entity_id:"sensor.neighbourhood_air_quality_index",state:"42",attributes:{friendly_name:"Neighbourhood Air quality index",device_class:"aqi",state_class:"measurement"},reg:{device_id:"demo_waqi_station",platform:"waqi",translation_key:"air_quality"}},{entity_id:"sensor.neighbourhood_dominant_pollutant",state:"o3",attributes:{friendly_name:"Neighbourhood Dominant pollutant",device_class:"enum",options:["co","no2","o3","so2","pm10","pm25"]},reg:{device_id:"demo_waqi_station",platform:"waqi",translation_key:"dominant_pollutant"}}],i=[{entity_id:`sensor.${V}_air_quality_index`,state:"62",attributes:{friendly_name:"Living Room Purifier Air Quality Index",device_class:"aqi",state_class:"measurement",category:"Fair",dominant_pollutants:["VOC"]},reg:{translation_key:"aqi"}},{entity_id:`sensor.${V}_dominant_pollutant`,state:"VOC",attributes:{friendly_name:"Living Room Purifier Dominant Pollutant"},reg:{translation_key:"dominant_pollutant"}},{entity_id:`sensor.${V}_outdoor_aqi`,state:"38",attributes:{friendly_name:"Living Room Purifier Outdoor AQI",device_class:"aqi",state_class:"measurement",aqi_name:"Good",aqi_description:"Air quality is good",pm2_5:6,pm10:11,no2:9,location:"Springfield"},reg:{translation_key:"outdoor_aqi"}}];return{platform:"hass_dyson",device:K("demo_dyson_tp04","Dyson","438","Living Room Purifier",{sw_version:"0.21.0"}),extraDevices:H.cloud?[]:[K("demo_waqi_station","World Air Quality Index Project","Station","Neighbourhood air quality")],entities:[...H.cloud?i:r,{entity_id:e,state:"on",attributes:{friendly_name:"Living Room Purifier",percentage:40,percentage_step:10,preset_mode:"auto",preset_modes:["auto","manual"],oscillating:!0,direction:"forward",supported_features:63,angle_low:135,angle_high:225,oscillation_span:90,night_mode:!1,auto_mode:!0,sleep_timer:0,fan_speed_setting:"AUTO"},reg:{translation_key:"dyson_fan"}},...[["pm25","pm2_5","12","\xB5g/m\xB3","pm25"],["pm10","pm10","16","\xB5g/m\xB3","pm10"],["voc","voc","0.18","mg/m\xB3","volatile_organic_compounds"],["no2","no2","3","\xB5g/m\xB3","nitrogen_dioxide"],["temperature","temperature","71.2","\xB0F","temperature"],["humidity","humidity","41","%","humidity"]].map(([L,o,a,n,M])=>({entity_id:`sensor.${V}_${o}`,state:a,attributes:{friendly_name:`Living Room Purifier ${L}`,unit_of_measurement:n,device_class:M,state_class:"measurement"},reg:{translation_key:L}})),{entity_id:`sensor.${V}_air_quality_category`,state:"Good",attributes:{friendly_name:"Living Room Purifier Air quality category"},reg:{translation_key:"aqi_category"}},{entity_id:`sensor.${V}_hepa_filter_life`,state:"78",attributes:{friendly_name:"Living Room Purifier HEPA filter life",unit_of_measurement:"%"},reg:{translation_key:"hepa_filter_life",entity_category:"diagnostic"}},{entity_id:`sensor.${V}_carbon_filter_life`,state:"64",attributes:{friendly_name:"Living Room Purifier Carbon filter life",unit_of_measurement:"%"},reg:{translation_key:"carbon_filter_life",entity_category:"diagnostic"}},{entity_id:`switch.${V}_night_mode`,state:"off",attributes:{friendly_name:"Living Room Purifier Night mode"},reg:{translation_key:"night_mode"}},{entity_id:`switch.${V}_continuous_monitoring`,state:"on",attributes:{friendly_name:"Living Room Purifier Continuous monitoring"},reg:{translation_key:"continuous_monitoring",entity_category:"config"}},{entity_id:`select.${V}_oscillation`,state:"90\xB0",attributes:{friendly_name:"Living Room Purifier Oscillation",options:["45\xB0","90\xB0","180\xB0","350\xB0","Custom"]},reg:{translation_key:"oscillation_mode"}},{entity_id:`number.${V}_sleep_timer`,state:"0",attributes:{friendly_name:"Living Room Purifier Sleep timer",min:0,max:540,step:15,unit_of_measurement:"min"},reg:{translation_key:"sleep_timer"}},{entity_id:`binary_sensor.${V}_filter_replacement`,state:"off",attributes:{friendly_name:"Living Room Purifier Filter replacement",device_class:"problem"},reg:{translation_key:"filter_replacement"}}],service(L,o,a,n){let M=n.entity_id;if(o==="fan"){let s=L.get(e)?.attributes??{};a==="turn_on"?L.set(e,"on",n.percentage?{percentage:n.percentage}:void 0):a==="turn_off"?L.set(e,"off"):a==="toggle"?L.set(e,L.get(e)?.state==="on"?"off":"on"):a==="set_percentage"?Number(n.percentage)===0?L.set(e,"off"):L.set(e,"on",{percentage:Number(n.percentage),preset_mode:"manual",auto_mode:!1,fan_speed_setting:String(Math.round(Number(n.percentage)/10)).padStart(4,"0")}):a==="set_preset_mode"?L.set(e,"on",{preset_mode:n.preset_mode,auto_mode:n.preset_mode==="auto"}):a==="oscillate"?L.set(e,void 0,{oscillating:!!n.oscillating}):a==="set_direction"&&L.set(e,void 0,{direction:n.direction})}if(o==="select"&&a==="select_option"){L.set(M,String(n.option));let s=t[n.option];s&&L.set(e,void 0,{oscillating:!0,oscillation_span:s,angle_low:180-s/2,angle_high:180+s/2})}if(o==="switch"){let s=a==="turn_on"?"on":a==="turn_off"||L.get(M)?.state==="on"?"off":"on";L.set(M,s),M.endsWith("night_mode")&&L.set(e,void 0,{night_mode:s==="on"})}return o==="number"&&a==="set_value"&&(L.set(M,String(n.value)),M.endsWith("sleep_timer")&&L.set(e,void 0,{sleep_timer:Number(n.value)})),!0},ws(L,o){if(o.type!=="recorder/statistics_during_period")return;let a=`sensor.${V}_pm2_5`;if(!o.statistic_ids.includes(a))return;let n=new Date(o.start_time).getTime(),M=Math.max(0,Math.floor((Date.now()-n)/36e5));return{[a]:EV(M,n)}},tick(L,o){let a=L.get(e);if(!a)return;let n=a.state==="on",M=a.attributes.preset_mode==="auto",s=Number(a.attributes.percentage??40),d=n?s/100:0;C=V0(C,n?2+(1-d)*6:28,n?.12+d*.5:.05,o),L.set(`sensor.${V}_pm2_5`,String(Math.round(C))),L.set(`sensor.${V}_pm10`,String(Math.round(C*1.4)));let l=C<=35?"Good":C<=53?"Fair":C<=70?"Poor":"Very Poor";if(L.set(`sensor.${V}_air_quality_category`,l),n&&M){let p=Math.min(100,Math.max(10,Math.round(C/5)*10+10));p!==s&&L.set(e,void 0,{percentage:p})}}}}var k7=[[35,"Good","#3fc06b"],[53,"Fair","#f4c430"],[70,"Poor","#f08a24"],[150,"Very poor","#e5484d"],[250,"Extremely poor","#b6337a"],[1/0,"Severe","#7a1f3d"]],T9={good:"#3fc06b",fair:"#f4c430",poor:"#f08a24","very poor":"#e5484d","extremely poor":"#b6337a",severe:"#7a1f3d"},$e=[0,30,60,120,240,480],Oe=()=>!1,Te=["airnow","waqi","airvisual","google_air_quality","openweathermap","purpleair","iqair","open_meteo","accuweather","ambee","airly","gios","luftdaten","sensor_community","nam"],IV=/outdoor|outside|airnow|waqi|airvisual|iqair|google|purpleair|openweathermap|open_meteo/,NV=(H,V)=>V==="outdoor_aqi"||/(^|_)(outdoor|outside)_aqi$/.test(H),Pe=/outdoor|outside/;function GV(H,V){let e,t=0;for(let[C,r]of Object.entries(H.states)){if(!C.startsWith("sensor."))continue;let i=H.entities?.[C],L=C.slice(7),o;if(V&&i?.device_id===V){if(!NV(L,i.translation_key))continue;o=7}else{if(!(r.attributes.device_class==="aqi"||/(^|_)(us_)?aqi($|_)|air_quality_index/.test(L))||/category|level|pollutant/.test(L))continue;let n=i?.platform??"";if(!(Te.includes(n)||IV.test(`${L} ${String(r.attributes.friendly_name??"").toLowerCase()}`)))continue;o=1,Te.includes(n)&&(o+=2),r.attributes.device_class==="aqi"&&(o+=2),/(^|_)us_aqi|universal/.test(L)&&(o-=1)}i?.hidden&&(o-=2),o>t&&(e=C,t=o)}return e}var P9=H=>H>150?"error":H>100?"warn":void 0;function Re(H){let V=H.toLowerCase();if(/very poor|extremely|severe|hazard|very unhealthy|^unhealthy$/.test(V))return"error";if(/poor|sensitive|unhealthy/.test(V))return"warn"}function m3(H){if(Array.isArray(H))return m3(H.join(", "));if(typeof H!="string")return;let V=H.trim();if(!(!V||["unknown","unavailable","none"].includes(V.toLowerCase())))return Z9(V)}var c3=class extends t1{constructor(){super(...arguments);this.primaryRole="fan";this.viewBox=l3;this.defaultName="Dyson Pure Cool";this.roleSpecs={fan:{domains:["fan"],keys:["dyson_fan"],anyOfDomain:!0},pm25:{domains:["sensor"],keys:["pm25"],deviceClasses:["pm25"],patterns:[/pm2_?5$/]},pm10:{domains:["sensor"],keys:["pm10"],deviceClasses:["pm10"],patterns:[/pm10$/]},voc:{domains:["sensor"],keys:["voc"],deviceClasses:["volatile_organic_compounds","volatile_organic_compounds_parts"],patterns:[/_voc$/]},no2:{domains:["sensor"],keys:["no2"],deviceClasses:["nitrogen_dioxide"],patterns:[/_no2$/]},co2:{domains:["sensor"],keys:["co2"],deviceClasses:["carbon_dioxide"]},hcho:{domains:["sensor"],keys:["hcho"],patterns:[/_hcho$|formaldehyde/]},temperature:{domains:["sensor"],keys:["temperature"],deviceClasses:["temperature"]},humidity:{domains:["sensor"],keys:["humidity"],deviceClasses:["humidity"]},aqi_category:{domains:["sensor"],keys:["aqi_category"],patterns:[/air_quality_category$/]},hepa:{domains:["sensor"],keys:["hepa_filter_life"],patterns:[/hepa_filter_life$/]},carbon:{domains:["sensor"],keys:["carbon_filter_life"],patterns:[/carbon_filter_life$/]},night_mode:{domains:["switch"],keys:["night_mode"],patterns:[/night_mode$/]},monitoring:{domains:["switch"],keys:["continuous_monitoring"],patterns:[/continuous_monitoring$/]},oscillation:{domains:["select"],keys:["oscillation_mode"],patterns:[/_oscillation$/]},sleep_timer:{domains:["number"],keys:["sleep_timer"],patterns:[/sleep_timer$/]},filter_replace:{domains:["binary_sensor"],keys:["filter_replacement"],patterns:[/filter_replacement$/]},aqi:{domains:["sensor"],keys:["aqi","air_quality_index"],deviceClasses:["aqi"],patterns:[/(^|_)aqi$|air_quality_index$/],filter:e=>!Pe.test(e.objectId)&&e.reg?.translation_key!=="outdoor_aqi"},dominant_pollutant:{domains:["sensor"],keys:["dominant_pollutant"],patterns:[/dominant_?pollutants?$/],filter:e=>!Pe.test(e.objectId)},outdoor_aqi:{domains:["sensor"],filter:Oe},outdoor_pollutant:{domains:["sensor"],filter:Oe}};this.pose=new L7(0,2.5);this.phase=0}static getConfigElement(){return document.createElement("dyson-pure-cool-card-editor")}static getStubConfig(e){return T1(e,["hass_dyson","dyson_local","dyson"],t=>t.manufacturer.includes("dyson"))}demoFixture(){return ke()}connectedCallback(){super.connectedCallback(),this.lcdTimer=setInterval(()=>this._visible&&this.bump(),6e3)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.lcdTimer)}on(){return this.pending("power",this.isOn())}auto(){let e=this.pending("preset",this.attr("fan","preset_mode"));return e==="auto"||e==null&&this.attr("fan","auto_mode")===!0}speed(){let e=this.pending("pct",this.num("fan","percentage")??0);return Math.max(1,Math.min(10,Math.round(e/10)))}oscillating(){return!!this.pending("osc",this.attr("fan","oscillating"))}span(){let t=this.pending("oscMode",this.st("oscillation"))?.match(/(\d+)/);if(t)return Number(t[1]);let C=this.num("fan","oscillation_span");if(C)return C;let r=this.num("fan","angle_low"),i=this.num("fan","angle_high");return r!==void 0&&i!==void 0?Math.abs(i-r):90}back(){return this.pending("dir",this.attr("fan","direction"))==="reverse"}night(){return this.pending("night",this.st("night_mode"))==="on"||this.attr("fan","night_mode")===!0}afterResolve(e){if(!this.roles.outdoor_aqi){let C=GV(e,this.deviceId);C&&(this.roles.outdoor_aqi=C)}let t=this.roles.outdoor_aqi;if(t&&!this.roles.outdoor_pollutant){let C=e.entities?.[t]?.device_id,r=C&&C!==this.deviceId?Object.values(e.entities??{}).find(i=>i.device_id===C&&i.entity_id.startsWith("sensor.")&&/dominant_?pollutant|main_?pollutant|dominentpol/.test(i.entity_id)&&e.states[i.entity_id]):void 0;r&&(this.roles.outdoor_pollutant=r.entity_id)}}willUpdate(e){super.willUpdate(e),this.fetchHistory()}historyHours(){let e=Number(this._config?.history_hours??24);return Number.isFinite(e)?Math.max(0,Math.min(72,Math.round(e))):24}async fetchHistory(){let e=this.h,t=this.eid("pm25"),C=this.historyHours();if(!e||!t||!C)return;let r=`${t}|${C}`;if(!(this.hist&&this.hist.key===r&&Date.now()-this.hist.at<600*1e3)){this.hist={at:Date.now(),key:r,bars:this.hist?.key===r?this.hist.bars:[]};try{let i=new Date(Math.floor(Date.now()/36e5)*36e5),L=new Date(i.getTime()-C*36e5),o=(await j1(e,[t],L,"hour",["mean"]))[t]??[],a=new Map(o.map(d=>[new Date(d.start).getTime(),d.mean])),n=this.h?.locale?.language||void 0,M=d=>{try{return new Intl.DateTimeFormat(n,{hour:"numeric"}).format(d)}catch{return String(d.getHours())}},s=[];for(let d=0;d<C;d++){let l=new Date(L.getTime()+d*36e5),p=a.get(l.getTime());typeof p=="number"&&s.push({label:l.getHours()%6===0?M(l):"",value:p,title:`${M(l)}: ${p.toFixed(1)} \xB5g/m\xB3`})}this.hist={at:Date.now(),key:r,bars:s},this.requestUpdate()}catch(i){console.debug("[animated-appliances] statistics unavailable",i)}}}pm25(){return this.num("pm25")}indoorAqi(){let e=this.num("aqi");if(e===void 0){let r=se(this.pm25(),this.num("pm10"));return r&&{...r,tone:P9(r.value)}}let t=this.attr("aqi","category"),C=typeof t=="string"&&t.trim()!=="";return{value:e,category:C?t:S7(e),pollutant:m3(this.st("dominant_pollutant"))??m3(this.attr("aqi","dominant_pollutants")),tone:C?Re(t):P9(e)}}outdoorAqi(){let e=this.num("outdoor_aqi");if(e===void 0)return;let t=this.eid("outdoor_aqi"),C=this.attr("outdoor_aqi","aqi_name");if(typeof C=="string"&&C.trim())return{value:e,category:C,pollutant:m3(this.st("outdoor_pollutant")),tone:Re(C)};let r=!!t&&this.h?.entities?.[t]?.platform==="openweathermap";return{value:e,category:r?de(e):S7(e),pollutant:m3(this.st("outdoor_pollutant")),tone:r?e>=4?"warn":void 0:P9(e)}}band(){let e=this.st("aqi_category"),t=this.pm25();if(e&&T9[e.toLowerCase()]){let r=Object.keys(T9).indexOf(e.toLowerCase());return{label:e,color:T9[e.toLowerCase()],level:(r+1)/6}}if(t===void 0)return{label:"\u2014",color:"#8a9099",level:0};let C=k7.findIndex(([r])=>t<=r);return{label:k7[C][1],color:k7[C][2],level:(C+1)/k7.length}}lcdScreens(){let e=[],t=(C,r,i=0)=>{let L=this.num(C);L!==void 0&&e.push({value:this.fmt(L,i),unit:this.attr(C,"unit_of_measurement")??"",label:r})};return t("pm25","PM 2.5"),t("pm10","PM 10"),t("voc","VOC",2),t("no2","NO2"),t("temperature","TEMP"),t("humidity","HUMIDITY"),e}statusText(){let e=this.ent("fan");if(!e||e.state==="unavailable")return"Offline";if(!this.on())return this.st("monitoring")==="on"?"Off \xB7 monitoring air":"Off";let t=[this.auto()?`Auto \xB7 speed ${this.speed()}`:`Speed ${this.speed()}`];return this.oscillating()&&t.push(`oscillating ${this.span()}\xB0`),this.back()&&t.push("diffused"),this.night()&&t.push("night"),t.join(" \xB7 ")}alerts(){let e=[];this.isTrue("filter_replace")&&e.push({icon:a7,text:"Filter life is low. Order a replacement filter soon."});let t=Object.values(this.h?.entities??{}).filter(C=>C.device_id===this.deviceId&&/_fault_/.test(C.entity_id)&&this.h?.states[C.entity_id]?.state==="on");for(let C of t)e.push({icon:f1,text:`${this.h?.states[C.entity_id]?.attributes.friendly_name??"Fault"} reported`,tone:"error"});return e}stats(){let e=[],t=(i,L,o,a=0)=>{let n=this.ent(i);n&&e.push({key:i,icon:o,label:L,value:this.fmt(this.num(i),a),unit:n.attributes.unit_of_measurement,entity:n.entity_id})},C=this.indoorAqi();C&&e.push({key:"aqi",icon:a7,label:"AQI",value:this.fmt(C.value),sub:[C.category,C.pollutant].filter(Boolean).join(" \xB7 "),tone:C.tone,entity:this.eid("aqi")??this.eid("pm25")});let r=this.outdoorAqi();return r&&e.push({key:"outdoor",icon:A5,label:"Outdoor AQI",value:this.fmt(r.value),sub:[r.category,r.pollutant].filter(Boolean).join(" \xB7 "),tone:r.tone,entity:this.eid("outdoor_aqi")}),t("pm25","PM2.5",A5),t("pm10","PM10",A5),t("voc","VOC",e0,2),t("no2","NO\u2082",e0),t("co2","CO\u2082",e0),t("hcho","HCHO",e0,3),t("temperature","Temp",Q1,1),t("humidity","Humidity",c5),e}view(){let e=this.lcdScreens(),t=e.length?e[Math.floor(Date.now()/6e3)%e.length]:{value:"--",unit:"",label:""},C=this.band();return{on:this.on(),auto:this.auto(),speed:this.speed(),night:this.night(),lcdValue:t.value,lcdUnit:t.unit,lcdLabel:t.label,aqColor:C.color,aqLevel:Math.max(.12,C.level),dark:this.dark,finish:this._config?.finish??"white_silver"}}renderStage(){return _e(this.view(),this.uid)}renderOverlay(){let e=this.band(),t=this.pm25();return f`<div class="hero left">
      <div class="big" style="font-size:clamp(1.5rem, 7cqi, 2.3rem)">
        <span class="aq-dot" style="background:${e.color};color:${e.color}"></span>${e.label}
      </div>
      <div class="cap">Indoor air quality</div>
      ${t!==void 0?f`<div class="cap2">PM2.5 · ${this.fmt(t)} µg/m³</div>`:Z}
    </div>`}wantsAnimation(){return this.on()||Math.abs(this.pose.value)>.5}onFrame(e){let t=this.on(),C=Math.min(350,this.span());if(t&&this.oscillating()){let r=11/Math.max(12,C/2);this.phase+=r*e,this.pose.value=C/2*Math.sin(this.phase)}else this.pose.step(0,e);O9(this.renderRoot,this.pose.value),this.field&&this.updateAir(this.field,this.pose.value)}updated(e){super.updated(e),O9(this.renderRoot,this.pose.value)}syncEffects(e){this.updateAir(e,this.pose.value);let t=this.pm25()??10,C=this.on(),r=this.dark,i=C?Math.min(9,.6+t/7)*(.5+this.speed()/12):0,L=(H2.top+H2.bottom)/2,o=(H2.bottom-H2.top)/2;for(let a of[-1,1])e.set(`dust${a}`,{kind:"dot",x:a0+a*(p3+70),y:L,spreadX:40,spreadY:o-4,rate:i,angle:a<0?0:Math.PI,cone:.3,speed:[16,30],life:[2.4,3.6],size:[1.3,.7],alpha:r?.6:.5,color:r?"196,184,166":"128,114,96",turbulence:5,fadeIn:.3,clip:a<0?[0,H2.top,a0-p3-1,H2.bottom-H2.top]:[a0+p3+1,H2.top,l3[0]-a0-p3,H2.bottom-H2.top]})}updateAir(e,t){let C=this.on(),r=t*Math.PI/180,i=Math.cos(r),L=Math.sin(r),o=this.speed(),a=this.back(),n=this.dark;we(t).forEach((M,s)=>{let d=`air${s}`;if(!C){e.set(d,null);return}let l=M.x<a0?-1:1,p=l*.6*Math.abs(i)+L*(a?-.45:1),c=Math.min(1.2,Math.max(.15,Math.abs(p)));e.set(d,{kind:"streak",x:M.x+l*2,y:(M.top+M.bottom)/2,spreadX:1.5,spreadY:(M.bottom-M.top)/2,rate:(2.5+o*1.5)*Math.min(1.4,Math.max(.25,Math.abs(p)/.6))*(a?.45:1),angle:p>=0?0:Math.PI,cone:.16,speed:[(38+o*8)*c,(58+o*11)*c],life:[.55,.95],size:[1.1,.4],alpha:(n?.2:.17)*(a?.6:1),color:n?"205,225,255":"92,124,176",drag:.5,turbulence:4,fadeIn:.3})})}renderControls(){let e=this.on(),t=(this.attr("fan","preset_modes")??["auto","manual"]).map(d=>d.toLowerCase()),C=[{value:"auto",label:"Auto",icon:l5},{value:"manual",label:"Manual",icon:K4}].filter(d=>t.includes(d.value)),r=this.num("fan","supported_features")??63,i=(r&2)===2,L=(r&4)===4,o=(this.attr("oscillation","options")??[]).filter(d=>/\d/.test(d)),a=this.pending("oscMode",this.st("oscillation")),n=this.night(),M=Number(this.pending("sleep",this.st("sleep_timer"))??0),s=this.st("monitoring")==="on";return f`
      ${C.length>1?f`<aa-segmented
            .options=${C}
            .value=${e?this.auto()?"auto":"manual":""}
            label="Mode"
            @value-changed=${d=>this.setPreset(d.detail.value)}
          ></aa-segmented>`:Z}
      <div class="row">
        <div class="row-head">
          <span>Airflow speed${this.auto()?" \xB7 set automatically in Auto":""}</span>
          <span class="val">${e?this.speed():"Off"} / 10</span>
        </div>
        <aa-slider
          segments
          label="Airflow speed"
          .min=${1}
          .max=${10}
          .step=${1}
          .value=${this.speed()}
          @value-changed=${d=>this.setSpeed(d.detail.value)}
        ></aa-slider>
      </div>
      ${i?f`<div class="row">
            <div class="row-head"><span>Oscillation</span><span class="val">${this.oscillating()?`${this.span()}\xB0`:"Off"}</span></div>
            <aa-segmented
              .options=${[{value:"off",label:"Off"},...o.map(d=>({value:d,label:d}))]}
              .value=${this.oscillating()?a??"":"off"}
              label="Oscillation"
              @value-changed=${d=>this.setOsc(d.detail.value)}
            ></aa-segmented>
          </div>`:Z}
      <div class="chips">
        ${L?f`<button class="chip ${this.back()?"on":""}" @click=${()=>this.toggleDir()}
              title="Front airflow cools you; diffused airflow purifies without a breeze">
              ${B(this.back()?Q0:o9)} Airflow
              <span class="state">${this.back()?"Diffused":"Front"}</span>
            </button>`:Z}
        ${this.ent("night_mode")?f`<button class="chip ${n?"on":""}" @click=${()=>this.toggle("night_mode","night",n)}>
              ${B(H3)} Night mode <span class="state">${n?"On":"Off"}</span>
            </button>`:Z}
        ${this.ent("sleep_timer")?f`<button class="chip ${M>0?"on":""}" @click=${()=>this.cycleSleep(M)} title="Tap to cycle">
              ${B(t3)} Sleep timer
              <span class="state">${M>0?M>=60?`${+(M/60).toFixed(1)} h`:`${M} min`:"Off"}</span>
            </button>`:Z}
        ${this.ent("monitoring")?f`<button class="chip ${s?"on":""}" @click=${()=>this.toggle("monitoring","mon",s)}
              title="Keep sensing air quality while the fan is off">
              ${B(s9)} Monitoring <span class="state">${s?"On":"Off"}</span>
            </button>`:Z}
      </div>
      ${this.renderFilters()} ${this.renderHistory()}
    `}renderHistory(){let e=this.hist?.bars??[];if(!this.historyHours()||e.length<3)return Z;let t=this.pm25();return f`<div class="history" @click=${()=>this.moreInfo(this.eid("pm25"))}>
      <div class="section-title">
        <span>PM2.5 · last ${this.historyHours()} h</span>
        ${t!==void 0?f`<span class="aside">now ${this.fmt(t)} µg/m³</span>`:Z}
      </div>
      ${g5(e,"\xB5g/m\xB3",1)}
    </div>`}renderFilters(){let e=[["hepa","HEPA"],["carbon","Carbon"]].filter(([t])=>this.num(t)!==void 0);return e.length?f`<div class="filters">
      ${e.map(([t,C])=>{let r=this.num(t)??0;return f`<div class="filter" @click=${()=>this.moreInfo(this.eid(t))}>
          <span>${C} filter</span>
          <div class="bar"><i class=${r<=15?"low":""} style="width:${Math.max(2,Math.min(100,r))}%"></i></div>
          <b>${this.fmt(r)}%</b>
        </div>`})}
    </div>`:Z}fanId(){return this.eid("fan")}setPreset(e){let t=this.fanId();t&&(this.setPending("preset",e),this.setPending("power",!0),this.call("fan","set_preset_mode",{entity_id:t,preset_mode:e}))}setSpeed(e){let t=this.fanId();if(!t)return;let C=e*10;this.setPending("pct",C),this.setPending("preset","manual"),this.setPending("power",!0),this.call("fan","set_percentage",{entity_id:t,percentage:C})}setOsc(e){let t=this.fanId();if(!t)return;if(e==="off"){this.setPending("osc",!1),this.call("fan","oscillate",{entity_id:t,oscillating:!1});return}this.setPending("osc",!0),this.setPending("oscMode",e);let C=this.eid("oscillation");C?this.call("select","select_option",{entity_id:C,option:e}):this.call("fan","oscillate",{entity_id:t,oscillating:!0})}toggleDir(){let e=this.fanId();if(!e)return;let t=this.back()?"forward":"reverse";this.setPending("dir",t),this.call("fan","set_direction",{entity_id:e,direction:t})}toggle(e,t,C){let r=this.eid(e);r&&(this.setPending(t,C?"off":"on"),this.call("switch",C?"turn_off":"turn_on",{entity_id:r}))}cycleSleep(e){let t=this.eid("sleep_timer");if(!t)return;let C=$e.findIndex(i=>i>e),r=C<0?0:$e[C];this.setPending("sleep",String(r)),this.call("number","set_value",{entity_id:t,value:r})}};c3.styles=[V1,d1,i0,G`
      :host {
        --aa-accent: #8e6cf0;
      }
      .aq-dot {
        display: inline-block;
        width: 10px;
        height: 10px;
        border-radius: 50%;
        margin-right: 8px;
        vertical-align: middle;
        box-shadow: 0 0 0 4px color-mix(in srgb, currentColor 18%, transparent);
      }
      .filters {
        display: grid;
        gap: 8px;
      }
      .filter {
        display: grid;
        grid-template-columns: 96px 1fr 42px;
        align-items: center;
        gap: 10px;
        font-size: 0.8rem;
        color: var(--aa-fg2);
      }
      .filter .bar {
        height: 6px;
        border-radius: 3px;
        background: var(--aa-surface-strong);
        overflow: hidden;
      }
      .filter .bar > i {
        display: block;
        height: 100%;
        border-radius: 3px;
        background: var(--aa-ok);
      }
      .filter .bar > i.low {
        background: var(--aa-warn);
      }
      .history {
        cursor: pointer;
      }
      .filter b {
        color: var(--aa-fg);
        font-weight: 600;
        text-align: right;
        font-variant-numeric: tabular-nums;
      }
    `];var zV="(?:_\\d+)?$",WV=H=>new RegExp(`_${H}${zV}`);function R9(H,V){return Object.values(H.entities??{}).filter(e=>e.device_id===V&&H.states[e.entity_id]).map(e=>e.entity_id)}function w2(H,V,e){let t=WV(e);return H.find(C=>C.startsWith(`${V}.`)&&t.test(C))}function B9(H){let V=new Set;for(let e of Object.values(H.entities??{}))e.platform==="ldata"&&e.device_id&&V.add(e.device_id);return[...V].filter(e=>{let t=H.devices?.[e];return!t||t.via_device_id?!1:R9(H,e).some(r=>/_frequency_leg_1(?:_\d+)?$/.test(r)||/_cloud_connected(?:_\d+)?$/.test(r))})}function Be(H,V){let e=H.devices?.[V],t=R9(H,V),C={deviceId:V,name:e?.name_by_user||e?.name||"Panel",powerSource:"none",breakers:[],daily:w2(t,"sensor","daily_consumption"),volts1:w2(t,"sensor","volts_leg_1"),volts2:w2(t,"sensor","volts_leg_2"),freq:w2(t,"sensor","frequency_leg_1"),watts1:w2(t,"sensor","watts_leg_1"),watts2:w2(t,"sensor","watts_leg_2")},r=t.find(i=>i.startsWith("sensor.")&&/_watts(?:_\d+)?$/.test(i)&&!/_leg_\d/.test(i));r&&(C.power=r,C.powerSource="panel");for(let i of Object.values(H.devices??{})){if(i.via_device_id!==V)continue;let L=R9(H,i.id),o=w2(L,"binary_sensor","status"),a=L.find(M=>M.startsWith("sensor.")&&/_watts(?:_\d+)?$/.test(M)),n=i.name_by_user||i.name||"";if(o){let M=H.states[o]?.attributes??{};C.breakers.push({deviceId:i.id,name:n,power:a,daily:w2(L,"sensor","daily_consumption"),status:o,state:w2(L,"sensor","breaker_state"),position:Number(M.position)||void 0,poles:Number(M.poles)||void 0,rating:Number(M.rating)||void 0})}else a&&/grid/i.test(n)&&(C.power=a,C.powerSource="ct",C.gridConsumption=L.find(M=>M.startsWith("sensor.")&&/_consumption(?:_\d+)?$/.test(M)&&!/daily/.test(M)))}return C}function n0(H,V){let e=new Set;for(let t of Object.values(H.entities??{}))t.platform==="national_grid_us"&&t.device_id&&e.add(t.device_id);return[...e].filter(t=>{let C=H.devices?.[t],r=`${C?.model??""} ${C?.name??""}`.toLowerCase();return!!C&&r.includes(V)&&r.includes("meter")})}function $7(H,V){return H.devices?.[V]?.identifiers?.find(([t])=>t==="national_grid_us")?.[1]}function S5(H,V){return`national_grid_us:${H}_${V}`.toLowerCase()}function O7(H,V){return H.devices?.[V]?.via_device_id??void 0}function T7(H){let V=/^(\d{4})-(\d{2})-(\d{2})/.exec(H??"");return V?`Read monthly \xB7 next read ${new Date(Number(V[1]),Number(V[2])-1,Number(V[3])).toLocaleDateString(void 0,{month:"short",day:"numeric"})}`:"Read monthly \xB7 usage from bills"}var P7=[460,300],E9={x:150,y:151},i1=128,F9=114;function A3(H,V,e=6){if(H===void 0||!Number.isFinite(H))return" ".repeat(e-1)+"-";let t=Math.abs(H).toFixed(V);t.replace(".","").length>e&&(t=Math.round(Math.abs(H)).toString().slice(-e));let r=t.replace(".","").length;return" ".repeat(Math.max(0,e-r))+t}function D9(H,V,e,t,C){let r=[],i=H,L=0;for(let o of(C+"X9Z2Q7").repeat(6)){let a=o.charCodeAt(0)+L++,n=.35+a%3*.32,M=.3+(a>>2)%3*.28;if(i+n>H+e)break;r.push(x`<rect x=${i.toFixed(2)} y=${V} width=${n.toFixed(2)} height=${t} />`),i+=n+M}return x`<g fill="#202224">${r}</g>`}function UV(H,V){let e=E9.x-60,t=E9.y-66,C=108,r=32,i="#1b1e19",L="rgba(20,24,18,0.07)";return x`
    <!-- raised bezel -->
    <rect x=${e-7} y=${t-6} width=${C+14} height=${r+12} rx="3" fill="#e9e9e5" />
    <rect x=${e-7} y=${t-6} width=${C+14} height=${r+12} rx="3" fill="none" stroke="#9c9e98" stroke-width="0.8" />
    <rect x=${e-5} y=${t+r+3.4} width=${C+10} height="1.6" fill="#000" opacity="0.08" />
    <rect x=${e-1.2} y=${t-1.2} width=${C+2.4} height=${r+2.4} rx="1.2" fill="#7c8077" />
    <rect x=${e} y=${t} width=${C} height=${r} rx="0.8" fill=${`url(#${V}-lcd)`} />
    <!-- item id -->
    ${u5(H.lcdId,e+4,t+4.5,4.2,7.6,{on:i,off:L,weight:.22,slant:.06},.35)}
    <!-- main register -->
    ${u5(H.lcdMain,e+17,t+4.5,9.4,17.5,{on:i,off:L,weight:.2,slant:.07},.3)}
    <text x=${e+92.5} y=${t+21.5} font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="5.6" fill=${i}>${H.lcdUnit}</text>
    <!-- energy-flow (virtual disk) indicator; segments lit per frame -->
    <g class="disk" transform=${`translate(${e+17} ${t+25.2})`}>
      ${Array.from({length:6},(o,a)=>x`<path class="dseg" d=${H.reverse?`M${a*6+4} 0 L${a*6} 1.8 L${a*6+4} 3.6 Z`:`M${a*6} 0 L${a*6+4} 1.8 L${a*6} 3.6 Z`}
        fill=${i} opacity="0.1" />`)}
    </g>
    <text x=${e+58} y=${t+28.6} font-family="Helvetica, Arial, sans-serif" font-size="3.4" font-weight="700" fill=${i} opacity=${H.reverse?1:.12}>REC</text>
    <text x=${e+67} y=${t+28.6} font-family="Helvetica, Arial, sans-serif" font-size="3.4" font-weight="700" fill=${i} opacity=${H.reverse?.12:1}>DEL</text>
    <!-- network signal -->
    <g transform=${`translate(${e+96} ${t+25})`} fill=${i}>
      <rect x="0" y="2.6" width="1.4" height="1.4" /><rect x="2.2" y="1.4" width="1.4" height="2.6" /><rect x="4.4" y="0" width="1.4" height="4" />
    </g>
    <!-- glass glare -->
    <path d=${`M${e} ${t} H${e+C} V${t+9} Q${e+C*.5} ${t+13} ${e} ${t+8} Z`} fill="#fff" opacity="0.13" />`}function Fe(H,V){let e=L=>`${V}-${L}`,t=L=>`url(#${e(L)})`,{x:C,y:r}=E9,i="Helvetica, Arial, sans-serif";return f`<svg viewBox="0 0 ${P7[0]} ${P7[1]}" preserveAspectRatio="xMidYMid meet" role="img"
    aria-label="Landis+Gyr Revelo electric meter">
    <defs>
      <radialGradient id=${e("face")} cx="0.45" cy="0.4" r="0.65">
        <stop offset="0" stop-color="#e6e6e1" />
        <stop offset="0.75" stop-color="#d8d8d2" />
        <stop offset="1" stop-color="#c3c4bd" />
      </radialGradient>
      <linearGradient id=${e("lcd")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#9ea592" />
        <stop offset="1" stop-color="#b7bda9" />
      </linearGradient>
      <linearGradient id=${e("ring")} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="#f4f6f8" />
        <stop offset="0.35" stop-color="#9aa1a9" />
        <stop offset="0.55" stop-color="#e9edf0" />
        <stop offset="0.8" stop-color="#7c838b" />
        <stop offset="1" stop-color="#c9ced3" />
      </linearGradient>
      <radialGradient id=${e("cover")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0.86" stop-color="#ffffff" stop-opacity="0" />
        <stop offset="0.97" stop-color="#dfe8f0" stop-opacity="0.35" />
        <stop offset="1" stop-color="#ffffff" stop-opacity="0.75" />
      </radialGradient>
      <linearGradient id=${e("glare")} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity="0.5" />
        <stop offset="0.35" stop-color="#fff" stop-opacity="0.06" />
        <stop offset="0.6" stop-color="#fff" stop-opacity="0" />
      </linearGradient>
      <linearGradient id=${e("side")} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="#e8eef3" stop-opacity="0.2" />
        <stop offset="1" stop-color="#5d6772" stop-opacity="0.55" />
      </linearGradient>
      <linearGradient id=${e("port")} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="#f7f8f9" />
        <stop offset="0.5" stop-color="#9ba2a9" />
        <stop offset="1" stop-color="#e3e6e9" />
      </linearGradient>
      <radialGradient id=${e("shadow")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0.7" stop-color="#000" stop-opacity=${H.dark?.55:.28} />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${e("led")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#ff5a3c" stop-opacity="1" />
        <stop offset="1" stop-color="#ff2d1a" stop-opacity="0" />
      </radialGradient>
    </defs>

    <!-- soft drop shadow -->
    <circle cx=${C+6} cy=${r+9} r=${i1+14} fill=${t("shadow")} />
    <!-- socket sealing ring -->
    <circle cx=${C} cy=${r} r=${i1+7} fill="none" stroke=${t("ring")} stroke-width="9" />
    <circle cx=${C} cy=${r} r=${i1+2.4} fill="#2a2d31" />
    <!-- clear cover: side wall seen towards the lower right -->
    <circle cx=${C+4} cy=${r+6} r=${i1-1} fill=${t("side")} />
    <!-- face plate -->
    <circle cx=${C} cy=${r} r=${F9+5} fill="#bfc0ba" />
    <circle cx=${C} cy=${r} r=${F9} fill=${t("face")} />
    <circle cx=${C} cy=${r} r=${F9-1} fill="none" stroke="#fff" stroke-opacity="0.6" stroke-width="1" />
    <!-- molded side ribs and mounting notches -->
    ${[-1,1].map(L=>x`<path d=${`M${C+L*96} ${r-50} Q${C+L*106} ${r} ${C+L*96} ${r+50}`} fill="none" stroke="#b9bab4" stroke-width="5" opacity="0.7" />`)}
    ${[[-62,-86],[62,-86],[-64,88],[66,86]].map(([L,o])=>x`<rect x=${C+L-3} y=${r+o-2} width="6" height="4" rx="1" fill="#2b2d30" opacity="0.75" transform=${`rotate(${Math.atan2(o,L)*57.3+90} ${C+L} ${r+o})`} />`)}
    <circle cx=${C-100} cy=${r-44} r="2" fill="#a9aaa4" />
    <circle cx=${C+101} cy=${r-43} r="2" fill="#a9aaa4" />
    <circle cx=${C} cy=${r+111} r="2" fill="#a9aaa4" />
    <g fill="#55585c"><rect x=${C-74} y=${r-84} width="1.3" height="5" /><rect x=${C-71} y=${r-84} width="1.3" height="5" /><rect x=${C-68} y=${r-84} width="1.3" height="5" /></g>

    <!-- nameplate label -->
    <g transform=${`translate(${C-45} ${r-97})`}>
      <rect width="90" height="17" rx="1.5" fill="#d6d7d3" stroke="#8b8d88" stroke-width="0.5" />
      <rect x="2.5" y="2.4" width="34" height="7.4" rx="0.8" fill="#1b1c1e" />
      <text x="19.5" y="8.4" text-anchor="middle" font-family=${i} font-weight="700" font-size="5.6" fill="#f4f4f2">Landis+Gyr</text>
      <text x="40" y="6.6" font-family=${i} font-weight="700" font-size="4" fill="#1b1c1e">REVELO® LTE-M</text>
      <text x="44" y="11.2" font-family=${i} font-size="3.6" fill="#1b1c1e">${H.meterNumber.slice(-8)}</text>
      ${D9(40,12.4,34,3,H.meterNumber)}
      <rect x="77" y="3" width="10" height="8" rx="1.6" fill="none" stroke="#1b1c1e" stroke-width="0.5" />
      <text x="82" y="8.6" text-anchor="middle" font-family=${i} font-weight="700" font-size="3.4" fill="#1b1c1e">Wi‑Fi</text>
      ${[0,1,2,3].map(L=>x`<rect x="3" y=${11.6+L*1.3} width=${L%2?26:31} height="0.5" fill="#3a3c3f" />`)}
    </g>

    ${UV(H,V)}

    <!-- tab slides -->
    ${[-1,1].map(L=>{let o=C+(L<0?-62:6),a=r-4;return x`<g>
        <path d=${`M${o} ${a-2.2} H${o+38} M${o} ${a+2.2} H${o+38}`} stroke="#6b6d6a" stroke-width="1.6" stroke-linecap="round" />
        <circle cx=${L<0?o+2:o+36} cy=${a} r="5.2" fill="#cfd0cb" stroke="#7d7f7b" stroke-width="0.8" />
        <circle cx=${L<0?o+1.4:o+35.4} cy=${a-1} r="2" fill="#fff" opacity="0.5" />
      </g>`})}
    <!-- optical port -->
    <g transform=${`translate(${C+52} ${r-10})`}>
      <rect x="-16" y="-15" width="32" height="30" rx="7" fill=${t("port")} stroke="#7b8188" stroke-width="0.8" />
      <rect x="-11" y="-6" width="22" height="12" rx="6" fill="#2d3034" />
      <rect x="-9" y="-4" width="18" height="8" rx="4" fill="#8e959c" />
      <rect x="-1" y="-4" width="2" height="8" fill="#3a3e43" />
      ${[[-12.5,-11.5],[12.5,-11.5],[-12.5,11.5],[12.5,11.5]].map(([L,o])=>x`<circle cx=${L} cy=${o} r="1.3" fill="#5a6066" />`)}
    </g>
    <!-- test LED and demand-reset button -->
    <g transform=${`translate(${C+84} ${r-18})`}>
      <circle r="6.4" fill="#d9dad5" stroke="#8a8c87" stroke-width="0.8" />
      <circle r="3.2" fill="#3b1a16" />
      <circle class="test-led" r="3.2" fill="#ff3b23" opacity="0" />
      <circle class="test-glow" r="11" fill=${t("led")} opacity="0" />
    </g>
    <circle cx=${C+88} cy=${r+8} r="6.6" fill="#d3d4cf" stroke="#8a8c87" stroke-width="0.8" />
    <circle cx=${C+87} cy=${r+6.6} r="3" fill="#fff" opacity="0.45" />

    <!-- type / rating text and meter id -->
    <g font-family=${i} fill="#1b1c1e">
      <text x=${C-52} y=${r+15} font-size="4.6" font-weight="700">Type E360</text>
      <text x=${C-22} y=${r+15.4} font-size="6.4" font-weight="700" letter-spacing="2.6">REVELO</text>
      <text x=${C+22} y=${r+15.4} font-size="6.4" font-weight="700">®-SD</text>
      <text x=${C-50} y=${r+23.5} font-size="4.6" font-weight="700" textLength="100" lengthAdjust="spacingAndGlyphs">${H.formLine}</text>
      ${D9(C-50,r+26,100,6,H.meterNumber+"A")}
      <text x=${C} y=${r+36} font-size="3.2" text-anchor="middle">*${H.meterNumber.padStart(10,"0")}000*</text>
      <text x=${C} y=${r+47.5} font-size="12" font-weight="700" text-anchor="middle" letter-spacing="0.4">${H.meterNumber}</text>
      <text x=${C} y=${r+56} font-size="5" font-weight="700" text-anchor="middle">Landis+Gyr</text>
      <text x=${C-50} y=${r+58} font-size="3.6">-412</text>
      <text x=${C-50} y=${r+62.5} font-size="3.6">0624</text>
      ${D9(C-34,r+58.5,66,4,H.meterNumber+"B")}
      <text x=${C} y=${r+68} font-size="4.2" text-anchor="middle" letter-spacing="0.6">${H.meterNumber.split("").reverse().join("").slice(0,9).replace(/(\d{3})(?=\d)/g,"$1 ")}</text>
    </g>

    <!-- clear polycarbonate cover -->
    <circle cx=${C} cy=${r} r=${i1} fill=${t("cover")} />
    <circle cx=${C} cy=${r} r=${i1} fill="none" stroke="#fff" stroke-opacity="0.55" stroke-width="1.4" />
    <circle cx=${C} cy=${r} r=${i1-6} fill="none" stroke="#fff" stroke-opacity="0.18" stroke-width="1" />
    <path d=${`M${C-i1*.86} ${r-i1*.32} A${i1} ${i1} 0 0 1 ${C+i1*.2} ${r-i1*.97}
      A${i1*.8} ${i1*.8} 0 0 0 ${C-i1*.86} ${r-i1*.32} Z`} fill=${t("glare")} />
    <path d=${`M${C+i1*.62} ${r+i1*.62} A${i1} ${i1} 0 0 1 ${C+i1*.12} ${r+i1*.93}`}
      fill="none" stroke="#fff" stroke-opacity="0.4" stroke-width="2.4" stroke-linecap="round" />
  </svg>`}function I9(H,V,e){let t=H.querySelectorAll(".dseg"),C=Math.floor(V*t.length)%Math.max(1,t.length);t.forEach((r,i)=>r.setAttribute("opacity",i===C?"1":i===(C+t.length-1)%t.length?"0.35":"0.1")),H.querySelector(".test-led")?.setAttribute("opacity",e.toFixed(3)),H.querySelector(".test-glow")?.setAttribute("opacity",(e*.9).toFixed(3))}var d2="1234567890",De="demo_ng_electric",Ee="demo_ng_gas",u3="demo_ng_account",R7="demo_ldata_panel",Ie=.2911,B7=[["Furnace Blower",1,1,15,420],["Kitchen Fridge",2,1,20,150],["Heat Pump",3,2,40,1850],["Dishwasher",4,1,20,0],["Office",6,1,15,210],["Living Room",8,1,15,95],["Clothes Dryer",9,2,30,0],["Water Heater",10,2,30,0],["Basement Outlets",12,1,20,530]],N9=H=>H.toLowerCase().replace(/[^a-z0-9]+/g,"_");function F7(H="electric",V={}){let e=V.ami??!0,t=V.ldata??!0,C=V.vicare??"full",r=e?"AMI Smart Meter":"Standard Meter",i=K(u3,"National Grid","",`National Grid ${d2}`,{model:null,entry_type:"service",identifiers:[["national_grid_us",d2]]}),L=K(De,"National Grid",`Electric ${r}`,`Electric Meter ${d2}-100`,{serial_number:"58213907",via_device_id:u3,identifiers:[["national_grid_us",`${d2}_100`]]}),o=K(Ee,"National Grid",`Gas ${r}`,`Gas Meter ${d2}-200`,{serial_number:"03017744",via_device_id:u3,identifiers:[["national_grid_us",`${d2}_200`]]}),a=K(R7,"Leviton","DAU","Main Panel",{hw_version:"LDATA"}),n=K("demo_vicare","Viessmann","E3 Vitodens 100 0421","Vitodens 100",{serial_number:"7735400000000000"}),M=[{entity_id:"binary_sensor.vitodens_100_burner",state:"on",attributes:{friendly_name:"Vitodens 100 Burner",device_class:"running"},reg:{device_id:"demo_vicare",platform:"vicare",translation_key:"burner"}},{entity_id:"sensor.vitodens_100_burner_modulation",state:"46",attributes:{friendly_name:"Vitodens 100 Burner modulation",unit_of_measurement:"%",state_class:"measurement"},reg:{device_id:"demo_vicare",platform:"vicare",translation_key:"burner_modulation"}},{entity_id:"binary_sensor.vitodens_100_dhw_charging",state:"off",attributes:{friendly_name:"Vitodens 100 DHW charging",device_class:"running"},reg:{device_id:"demo_vicare",platform:"vicare",translation_key:"domestic_hot_water_charging"}},{entity_id:"sensor.vitodens_100_heating_gas_consumption_today",state:"4.6",attributes:{friendly_name:"Vitodens 100 Heating gas consumption today",unit_of_measurement:"m\xB3",device_class:"gas",state_class:"total_increasing"},reg:{device_id:"demo_vicare",platform:"vicare",translation_key:"gas_consumption_heating_today"}},{entity_id:"sensor.vitodens_100_dhw_gas_consumption_today",state:"0.8",attributes:{friendly_name:"Vitodens 100 DHW gas consumption today",unit_of_measurement:"m\xB3",device_class:"gas",state_class:"total_increasing"},reg:{device_id:"demo_vicare",platform:"vicare",translation_key:"hotwater_gas_consumption_today"}}],s=C==="none"?[]:C==="burner"?M.filter(m=>!m.entity_id.includes("gas_consumption")):M,d=B7.map(([m,u])=>K(`demo_breaker_${u}`,"Leviton","LB120-ST",m,{via_device_id:R7})),l=(m,u,g)=>{let b=g==="electric"?"kWh":"thm",y=g==="electric"?"742":"78",w=g==="electric"?"213.48":"121.06",k=g==="electric"?"0.2877":"1.5521",P=g==="electric"?"23.9":"2.5";return[{entity_id:`sensor.${u}_last_billing_usage`,state:y,attributes:{unit_of_measurement:b,device_class:"energy",friendly_name:"Last Billing Usage"},reg:{device_id:m,translation_key:"energy_usage"}},{entity_id:`sensor.${u}_last_billing_cost`,state:w,attributes:{unit_of_measurement:"USD",device_class:"monetary",friendly_name:"Last Billing Cost"},reg:{device_id:m,translation_key:"energy_cost"}},{entity_id:`sensor.${u}_avg_cost_per_unit`,state:k,attributes:{unit_of_measurement:`USD/${b}`,friendly_name:"Avg Cost per Unit"},reg:{device_id:m,translation_key:"cost_per_unit"}},{entity_id:`sensor.${u}_last_bill_avg_daily_usage`,state:P,attributes:{unit_of_measurement:b,device_class:"energy",friendly_name:"Last Bill Avg Daily Usage"},reg:{device_id:m,translation_key:"last_bill_avg_daily_usage"}},{entity_id:`binary_sensor.${u}_smart_meter`,state:e?"on":"off",attributes:{friendly_name:"Smart Meter"},reg:{device_id:m,translation_key:"has_smart_meter",entity_category:"diagnostic"}}]},p=[["watts","0","W","power"],["amps","0","A","current"],["watts_leg_1","0","W","power"],["watts_leg_2","0","W","power"],["volts_leg_1","121.4","V","voltage"],["volts_leg_2","120.9","V","voltage"],["frequency_leg_1","60.00","Hz","frequency"],["frequency_leg_2","60.00","Hz","frequency"],["daily_consumption","14.62","kWh","energy"]].map(([m,u,g,b])=>({entity_id:`sensor.main_panel_${m}`,state:u,attributes:{unit_of_measurement:g,device_class:b,friendly_name:`Main Panel ${m.replace(/_/g," ")}`},reg:{device_id:R7,translation_key:void 0}}));p.push({entity_id:"binary_sensor.main_panel_cloud_connected",state:"on",attributes:{device_class:"connectivity"},reg:{device_id:R7}}),p.push({entity_id:"sensor.main_panel_daily_consumption_cost",state:(14.62*Ie).toFixed(2),attributes:{unit_of_measurement:"USD",device_class:"monetary",state_class:"total",friendly_name:"Main Panel daily consumption cost"},reg:{device_id:void 0,platform:"energy"}});for(let[m,u,g,b,y]of B7){let w=N9(m),k=`demo_breaker_${u}`;p.push({entity_id:`binary_sensor.${w}_status`,state:"on",attributes:{friendly_name:`${m} Status`,position:u,poles:g,rating:b,model:"LB120-ST",leg:String(1+Math.floor((u-1)/2)%2)},reg:{device_id:k,entity_category:"diagnostic"}},{entity_id:`sensor.${w}_watts`,state:String(y),attributes:{friendly_name:`${m} Watts`,unit_of_measurement:"W",device_class:"power"},reg:{device_id:k}},{entity_id:`sensor.${w}_daily_consumption`,state:(y/400).toFixed(2),attributes:{friendly_name:`${m} Daily consumption`,unit_of_measurement:"kWh",device_class:"energy"},reg:{device_id:k}})}let c=[{entity_id:`sensor.national_grid_${d2}_current_bill`,state:"334.54",attributes:{unit_of_measurement:"USD",device_class:"monetary",due_date:G9(13),statement_date:G9(-8),status:"UNPAID",total_due:334.54},reg:{device_id:u3,translation_key:"current_bill_amount"}},{entity_id:`sensor.national_grid_${d2}_next_reading_date`,state:G9(21),attributes:{device_class:"date"},reg:{device_id:u3,translation_key:"next_reading_date",entity_category:"diagnostic"}}],A=[{entity_id:"climate.hallway_thermostat",state:"heat",attributes:{friendly_name:"Furnace",hvac_action:"heating",current_temperature:67.5,temperature:69,hvac_modes:["off","heat"]},reg:{device_id:"demo_thermostat",platform:"ecobee"}},...s,...l(De,`electric_meter_${d2}_100`,"electric"),...l(Ee,`gas_meter_${d2}_200`,"gas"),...c,...t?p:[]].map(m=>({...m,reg:{...m.reg}})),h=0;return{platform:"national_grid_us",device:H==="electric"?L:o,extraDevices:[i,H==="electric"?o:L,...t?[a,...d]:[],...C==="none"?[]:[n]],entities:A.map(m=>({...m,reg:{...m.reg,platform:m.reg?.platform??(m.entity_id.includes("main_panel")||B7.some(([u])=>m.entity_id.includes(N9(u)))?"ldata":"national_grid_us")}})),tick(m,u){h+=u;let g=h%65<40;m.set("climate.hallway_thermostat",void 0,{hvac_action:g?"heating":"idle"});let b=h%180>150,y=g||b,w=y?b?78:30+18*Math.sin(h/11)+8:0;if(m.set("binary_sensor.vitodens_100_burner",y?"on":"off"),m.set("binary_sensor.vitodens_100_dhw_charging",b?"on":"off"),m.set("sensor.vitodens_100_burner_modulation",w.toFixed(0)),y){let I=12e4*(w/100)/1037/35.3147/3600*u,U=b?"sensor.vitodens_100_dhw_gas_consumption_today":"sensor.vitodens_100_heating_gas_consumption_today";m.set(U,(Number(m.get(U)?.state??0)+I).toFixed(3))}let k=0,P=0,E=0;for(let[I,U,X,,Q]of B7){let Z1=N9(I),O=Q;I==="Heat Pump"&&(O=Math.sin(h/50)>-.2?1700+Math.sin(h/3)*120:0),I==="Kitchen Fridge"&&(O=Math.sin(h/23)>0?145+Math.random()*10:4),I==="Clothes Dryer"&&(O=Math.sin(h/37)>.55?5200+Math.random()*80:0),I==="Dishwasher"&&(O=Math.sin(h/29+1)>.7?1150:2),I==="Furnace Blower"&&(O=380+Math.sin(h/5)*30),I==="Office"&&(O=190+Math.random()*40),m.set(`sensor.${Z1}_watts`,O.toFixed(0)),k+=O,X===2?(P+=O/2,E+=O/2):Math.floor((U-1)/2)%2===0?P+=O:E+=O}m.set("sensor.main_panel_watts",k.toFixed(0)),m.set("sensor.main_panel_watts_leg_1",P.toFixed(0)),m.set("sensor.main_panel_watts_leg_2",E.toFixed(0)),m.set("sensor.main_panel_amps",(k/240).toFixed(1)),m.set("sensor.main_panel_volts_leg_1",(121.2+Math.sin(h/7)*.4).toFixed(1)),m.set("sensor.main_panel_volts_leg_2",(120.8+Math.cos(h/9)*.4).toFixed(1));let W=Number(m.get("sensor.main_panel_daily_consumption")?.state??0)+k*u/36e5;m.set("sensor.main_panel_daily_consumption",W.toFixed(2)),m.set("sensor.main_panel_daily_consumption_cost",(W*Ie).toFixed(2))},ws(m,u){if(u.type!=="recorder/statistics_during_period")return;let g={},b=new Date(u.start_time).getTime(),y=Math.max(1,Math.round((Date.now()-b)/864e5));for(let w of u.statistic_ids)w.startsWith("national_grid_us:")&&e===w.includes("_billed_")?g[w]=[]:w.includes("_billed_")?g[w]=qV(w,b):g[w]=QV(w,b,y);return g}}}function G9(H){return new Date(Date.now()+H*864e5).toISOString().slice(0,10)}function qV(H,V){let e=H.includes("gas"),t=H.endsWith("_cost"),C=[],r=new Date;r.setHours(0,0,0,0),r.setDate(r.getDate()-9);for(let o=0;o<16;o++)C.unshift(new Date(r)),r=new Date(r),r.setDate(r.getDate()-[30,29,32,31][o%4]);let i=[],L=e?3810:41260;for(let o=0;o+1<C.length;o++){let a=C[o],n=C[o+1],M=Math.round((n.getTime()-a.getTime())/864e5),s=new Date((a.getTime()+n.getTime())/2),d=(1+Math.cos((s.getMonth()+s.getDate()/31-.5)/12*2*Math.PI))/2,l=e?.7+5.4*d:19+7*(1-d)*(1-d)+3*d,p=t?l*(e?1.55:.288):l;for(let c=0;c<M;c++){let v=new Date(a);v.setDate(v.getDate()+c),L+=p,v.getTime()>=V&&i.push({start:v.getTime(),end:v.getTime()+864e5,change:p,sum:L})}}return i}function QV(H,V,e){let t=[];if(H.startsWith("sensor.vitodens_100_")){let o=H.includes("dhw"),a=new Date(V);a.setHours(0,0,0,0);let n=0;for(let M=0;M<e+1;M++){let s=new Date(a.getTime()+M*864e5);if(s.getTime()>Date.now())break;let d=Math.sin(s.getDate()*7.13)*4375.5453,l=d-Math.floor(d),p=o?.6+l*.7:4.2+l*7.5;s.toDateString()===new Date().toDateString()&&(p*=(new Date().getHours()+1)/24),n+=p,t.push({start:s.getTime(),end:s.getTime()+864e5,change:p,sum:n})}return t}let C=H.includes("gas"),r=H.includes("interval"),i=r?0:C?4122:45210,L=new Date(V);L.setHours(0,0,0,0);for(let o=0;o<e+1;o++){let a=new Date(L.getTime()+o*864e5),n=Math.floor((Date.now()-a.getTime())/864e5),M=n<2;if(r!==M||C&&M)continue;let s=Math.sin(a.getDate()*12.9898)*43758.5453,d=s-Math.floor(s),l=C?1.6+d*3.4+(a.getDay()%6===0?1:0):17+d*13+(a.getDay()%6===0?5:0);n===0&&(l*=(new Date().getHours()+new Date().getMinutes()/60)/24),i+=l,t.push({start:a.getTime(),end:a.getTime()+864e5,change:l,sum:i})}return t}var D7=()=>!1,b5=["national_grid_us"],v3=class extends t1{constructor(){super(...arguments);this.primaryRole="usage_bill";this.viewBox=P7;this.defaultName="Electric Meter";this.roleSpecs={usage_bill:{domains:["sensor"],keys:["energy_usage"],platforms:b5},cost_bill:{domains:["sensor"],keys:["energy_cost"],platforms:b5},rate:{domains:["sensor"],keys:["cost_per_unit"],platforms:b5},avg_daily:{domains:["sensor"],keys:["last_bill_avg_daily_usage"],platforms:b5},smart:{domains:["binary_sensor"],keys:["has_smart_meter"],platforms:b5},bill_amount:{domains:["sensor"],keys:["current_bill_amount"],platforms:b5},next_read:{domains:["sensor"],keys:["next_reading_date"],platforms:b5},power:{domains:["sensor"],filter:D7},daily:{domains:["sensor"],filter:D7},reading:{domains:["sensor"],filter:D7},cost_today:{domains:["sensor"],filter:D7}};this.statsAt=0;this.statsKey="";this.wh=0;this.pulseAt=0}static getConfigElement(){return document.createElement("revelo-meter-card-editor")}static getStubConfig(e){return e?.entities&&(n0(e,"electric").length||B9(e).length)?{}:{demo:!0}}getCardSize(){return 9}demoFixture(){return F7("electric")}hasPower(){return!1}defaultDevice(e){return n0(e,"electric")[0]}extraCandidates(e){let t=this.deviceId?O7(e,this.deviceId):void 0;return t?q1(e,t):[]}afterResolve(e){let t=this._config?.panel??B9(e)[0];if(this.panel=t?Be(e,t):void 0,!this.roles.cost_today){let C=this.eid("daily")??this.panel?.daily;C&&e.states[`${C}_cost`]&&(this.roles.cost_today=`${C}_cost`)}}isFound(){return!!(this.eid("usage_bill")||this.powerId()||this.eid("reading"))}extraWatched(){let e=this.panel;if(!e)return[];let t=[e.power,e.daily,e.volts1,e.volts2,e.freq,e.watts1,e.watts2,e.gridConsumption];for(let C of e.breakers)t.push(C.power);return t.filter(C=>!!C)}powerId(){return this.eid("power")??this.panel?.power}watts(e){if(!e)return;let t=this.h?.states[e];if(!t)return;let C=parseFloat(t.state);if(Number.isFinite(C))return t.attributes.unit_of_measurement==="kW"?C*1e3:C}val(e){if(!e)return;let t=parseFloat(this.h?.states[e]?.state??"");return Number.isFinite(t)?t:void 0}livePower(){return this.watts(this.powerId())}todayKwh(){return this.val(this.eid("daily")??this.panel?.daily)??this.usage?.days.at(-1)?.value}volts(){let e=this.val(this.panel?.volts1),t=this.val(this.panel?.volts2);return e!==void 0&&t!==void 0?e+t:e}liveDays(){let e=[...this.usage?.days??[]],t=this.val(this.eid("daily")??this.panel?.daily),C=e.findIndex(r=>r.day.toDateString()===new Date().toDateString());return t!==void 0&&C>=0&&this.usage?.source==="panel"&&(e[C]={...e[C],value:t}),e}register(){let e=this._config?.reading_offset??0,t=this.val(this.eid("reading"));if(t!==void 0)return t+e;let C=this._config?.meter_reading,r=this._config?.meter_reading_date,i=this.liveDays(),L=this.val(this.panel?.gridConsumption);return L!==void 0?d3(L,i,C,r,e):d3(this.usage?.register,i,C,r,e)}rate(){return this.num("rate")}money(e,t=2){if(e===void 0)return"\u2014";let C=this.h?.config.currency??"USD";try{return new Intl.NumberFormat(this.h?.locale?.language,{style:"currency",currency:C,maximumFractionDigits:t}).format(e)}catch{return`$${e.toFixed(t)}`}}willUpdate(e){super.willUpdate(e),this.maybeFetchStats()}async maybeFetchStats(){let e=this.h;if(!e)return;let t=s3(this._config?.meter_reading_date),C=Math.min(400,Math.max(this._config?.history_days??14,t?w7(t)+2:0,2)),r=this.deviceId?$7(e,this.deviceId):void 0,i=r?[S5(r,"electric_hourly_usage"),S5(r,"electric_interval_usage")]:[],L=r?S5(r,"electric_billed_usage"):void 0,o=this.panel?.daily,a=`${i.join()}|${o}|${C}`;if(a===this.statsKey&&Date.now()-this.statsAt<600*1e3)return;this.statsKey=a,this.statsAt=Date.now();let n=e.config.time_zone;try{if(i.length){let M=await j1(e,i,D1(C),"day",["change","sum"]);if(a!==this.statsKey)return;let s=i.map(d=>M[d]??[]);if(s.some(d=>d.length)){let d=(M3(s[0])??0)+(M3(s[1])??0);this.usage={days:L0(s,C,n),register:d||void 0,source:"National Grid"},this.bills=void 0,this.requestUpdate();return}}if(L){let M=await j1(e,[L],D1(399),"day",["change"]);if(a!==this.statsKey)return;let s=_7(M[L]??[],n);this.bills=s.length?s:void 0,this.requestUpdate()}if(o){let M=await j1(e,[o],D1(C),"day",["change"]);if(a!==this.statsKey)return;this.usage={days:L0([M[o]??[]],C,n),source:"panel"},this.requestUpdate()}}catch(M){console.debug("[animated-appliances] statistics unavailable",M)}}isOn(){return(this.livePower()??0)>0}standardMeter(){return this.st("smart")==="off"||!!this.bills&&this.usage?.source!=="National Grid"}statusText(){let e=this.livePower(),t=this.todayKwh(),C=[];return e!==void 0&&C.push(e<0?`Exporting ${this.fmt(-e/1e3,2)} kW`:`Using ${this.fmt(e/1e3,2)} kW now`),t!==void 0&&C.push(`${this.fmt(t,1)} kWh today`),C.length?C.join(" \xB7 "):this.standardMeter()?T7(this.st("next_read")):this.usage?`Usage via ${this.usage.source}`:"Waiting for data"}stats(){let e=[],t=this.todayKwh(),C=this.rate(),r=this.num("cost_today");if(t!==void 0)e.push({key:"today",icon:p7,label:"Today",value:this.fmt(t,1),unit:"kWh",sub:r!==void 0?this.money(r):C!==void 0?`\u2248 ${this.money(t*C)}`:void 0,entity:this.eid("daily")??this.panel?.daily});else if(this.standardMeter()){let o=this.num("avg_daily")??(this.bills?.at(-1)?this.bills.at(-1).value/this.bills.at(-1).days:void 0);o!==void 0&&o>0&&e.push({key:"avg",icon:p7,label:"Average day",value:this.fmt(o,1),unit:"kWh",sub:C!==void 0?`\u2248 ${this.money(o*C)} \xB7 last bill`:"Last bill",entity:this.eid("avg_daily")})}let i=this.ent("bill_amount");if(i){let o=i.attributes.due_date?new Date(`${i.attributes.due_date}T12:00:00`):void 0;e.push({key:"bill",icon:K0,label:"Current bill",value:this.money(this.num("bill_amount"),0),sub:o?`${i.attributes.status==="PAID"?"Paid":"Due"} ${o.toLocaleDateString(void 0,{month:"short",day:"numeric"})}`:void 0,entity:i.entity_id})}this.ent("usage_bill")&&e.push({key:"last",icon:j0,label:"Last bill",value:this.fmt(this.num("usage_bill")),unit:"kWh",sub:this.ent("cost_bill")?this.money(this.num("cost_bill")):void 0,entity:this.eid("usage_bill")}),C!==void 0&&e.push({key:"rate",icon:Y0,label:"Rate",value:`${this.fmt(C*100,1)}\xA2`,unit:"/kWh",entity:this.eid("rate")});let L=this.volts();return L!==void 0&&e.length<4&&e.push({key:"v",icon:a9,label:"Service",value:this.fmt(L,0),unit:"V",sub:this.panel?.freq?`${this.fmt(this.val(this.panel.freq),2)} Hz`:void 0}),e}lcdScreens(){let e=[],t=this.register();t!==void 0&&e.push({id:"01",main:A3(Math.floor(t),0),unit:"kWh"});let C=this.livePower();C!==void 0&&e.push({id:"02",main:A3(Math.abs(C)/1e3,3),unit:"kW"});let r=this.volts();r!==void 0&&e.push({id:"03",main:A3(r,1),unit:"V"});let i=this.val(this.panel?.freq);return i!==void 0&&e.push({id:"04",main:A3(i,2),unit:"Hz"}),e.length||e.push({id:"88",main:"888888",unit:""}),e}view(){let e=this.lcdScreens(),t=e[Math.floor(Date.now()/5e3)%e.length],C=this.deviceId?this.h?.devices?.[this.deviceId]?.serial_number:void 0;return{lcdMain:t.main,lcdId:t.id,lcdUnit:t.unit,reverse:(this.livePower()??0)<0,meterNumber:(C??"00000000").replace(/\D/g,"").slice(-8).padStart(8,"0"),formLine:"CL200 FORM 2S 240V 3W 60Hz TA=30 Kh 1.0 Kt 1",dark:this.dark}}renderStage(){return Fe(this.view(),this.uid)}renderOverlay(){let e=this.livePower(),t=this.watts(this.panel?.watts1),C=this.watts(this.panel?.watts2),r=(t??0)+(C??0);return f`<div class="hero right" style="top:24%;max-width:34%">
      <div class="big">${e!==void 0?this.fmt(Math.abs(e)/1e3,2):"\u2014"}<span class="u">kW</span></div>
      <div class="cap">${e!==void 0&&e<0?"Exporting now":"Live demand"}</div>
      ${t!==void 0&&C!==void 0&&r>0?f`<div class="cap2">L1 ${this.fmt(t/1e3,2)} · L2 ${this.fmt(C/1e3,2)}</div>
            <div class="legs" style="width:120px" title="Leg balance">
              <div class="l" style="flex-grow:${t}"></div><div class="l l2" style="flex-grow:${C}"></div>
            </div>`:Z}
    </div>`}wantsAnimation(){return Math.abs(this.livePower()??0)>.5}onFrame(e,t){let C=this._config?.kh??1,r=Math.abs(this.livePower()??0);for(this.wh+=r*e/3600;this.wh>=C;)this.wh-=C,this.pulseAt=t;let i=Math.max(0,1-(t-this.pulseAt)/110);I9(this.renderRoot,this.wh/C,i)}updated(e){super.updated(e),I9(this.renderRoot,this.wh/(this._config?.kh??1),0)}connectedCallback(){super.connectedCallback(),this.lcdTimer??=setInterval(()=>this._visible&&this.bump(),5e3)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.lcdTimer),this.lcdTimer=void 0}renderControls(){return f`${this.renderCircuits()}${this.renderHistory()}`}renderCircuits(){let e=this._config?.circuits??6,t=this.panel;if(!t||!e)return Z;let C=t.breakers.map(L=>({b:L,w:this.watts(L.power)??0})).filter(L=>L.b.power).sort((L,o)=>Math.abs(o.w)-Math.abs(L.w)).slice(0,e);if(!C.length)return Z;let r=Math.max(...C.map(L=>Math.abs(L.w)),1),i=this.volts();return f`<div>
      <div class="section-title">
        <span>Circuits now</span>
        <span class="aside">${t.name}${i!==void 0?` \xB7 ${this.fmt(i,0)} V`:""}</span>
      </div>
      <div class="circuits">
        ${C.map(({b:L,w:o})=>f`<div class="circuit" @click=${()=>this.moreInfo(L.power)} title=${L.name}>
            <span class="n">${L.name}${L.position?f`<small>#${L.position}${L.poles===2?`/${L.position+2}`:""}</small>`:Z}</span>
            <div class="track"><i style="width:${(Math.abs(o)/r*100).toFixed(1)}%"></i></div>
            <span class="w">${Math.abs(o)>=1e3?`${this.fmt(o/1e3,2)} kW`:`${this.fmt(o)} W`}</span>
          </div>`)}
      </div>
    </div>`}renderHistory(){let e=this._config?.history_days??14;if(!e)return Z;if(!this.usage?.days.length)return this.bills?b7(this.bills,"kWh"):Z;let t=new Date().toDateString(),C=this.val(this.eid("daily")??this.panel?.daily),r=this.usage.days.slice(-e).map(i=>{let L=i.day.toDateString()===t,o=L&&C!==void 0?C:i.value;return{label:i.day.toLocaleDateString(void 0,{weekday:"narrow"}),value:o,highlight:L,partial:L,title:`${i.day.toLocaleDateString(void 0,{weekday:"short",month:"short",day:"numeric"})}: ${o.toFixed(1)} kWh`}});return f`<div>
      <div class="section-title"><span>Last ${e} days</span><span class="aside">kWh · ${this.usage.source}</span></div>
      ${g5(r,"kWh")}
    </div>`}};v3.styles=[V1,d1,i0,G`
      :host {
        --aa-accent: #f2b01e;
      }
      .circuits {
        display: grid;
        gap: 7px;
      }
      .circuit {
        display: grid;
        grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr) 64px;
        align-items: center;
        gap: 10px;
        font-size: 0.84rem;
        cursor: pointer;
      }
      .circuit .n {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        color: var(--aa-fg);
      }
      .circuit .n small {
        color: var(--aa-fg2);
        margin-left: 4px;
      }
      .circuit .w {
        text-align: right;
        font-variant-numeric: tabular-nums;
        color: var(--aa-fg);
        font-weight: 600;
      }
      .circuit .track {
        height: 8px;
        border-radius: 4px;
        background: var(--aa-surface-strong);
        overflow: hidden;
      }
      .circuit .track i {
        display: block;
        height: 100%;
        border-radius: 4px;
        background: linear-gradient(90deg, color-mix(in srgb, var(--aa-accent) 60%, transparent), var(--aa-accent));
        transition: width 0.8s ease;
      }
      .legs {
        display: flex;
        gap: 6px;
        align-items: center;
        margin-top: 6px;
      }
      .legs .l {
        height: 5px;
        border-radius: 3px;
        background: var(--aa-accent);
        opacity: 0.85;
        transition: flex-grow 0.8s ease;
      }
      .legs .l2 {
        opacity: 0.45;
      }
    `];var Ne={w:2214,h:1652},E7=[460,340],z9=.19,jV=160-1120*z9,KV=325-1600*z9,We=612,l2=33,Ue=[990,1065,1140,1213],YV=[1e5,1e4,1e3,100],qe=[!1,!0,!1,!0],Qe=(H,V)=>(qe[V]?1:-1)*(H/YV[V]%10)*36,U2={half:{x:968,y:708},two:{x:1050,y:708}},_5=30,E1="Helvetica, Arial, sans-serif";function XV(H,V,e,t,C,r){let i=[];for(let o=0;o<10;o++){let a=((C?o:-o)*36-90)*(Math.PI/180),n=V+Math.cos(a)*(l2-9.5),M=e+Math.sin(a)*(l2-9.5);i.push(x`<text x=${n.toFixed(1)} y=${(M+4).toFixed(1)} font-size="11" text-anchor="middle" fill="#2a2d30" font-family=${E1}>${o}</text>`),i.push(x`<line x1=${(V+Math.cos(a)*(l2-3.5)).toFixed(1)} y1=${(e+Math.sin(a)*(l2-3.5)).toFixed(1)}
      x2=${(V+Math.cos(a)*l2).toFixed(1)} y2=${(e+Math.sin(a)*l2).toFixed(1)} stroke="#2a2d30" stroke-width="1.4" />`)}let L=t===void 0?0:Qe(t,H);return x`<g>
    <circle cx=${V} cy=${e} r=${l2} fill="none" stroke="#2a2d30" stroke-opacity="0.45" stroke-width="1.6" />
    ${i}
    <g class=${`hand-d${H}`} transform=${`rotate(${L.toFixed(2)} ${V} ${e})`}>
      <path d=${`M${V-4} ${e+7} L${V-1.2} ${e-l2+7} L${V+1.2} ${e-l2+7} L${V+4} ${e+7} Z`} fill="#111315" />
    </g>
    <circle cx=${V} cy=${e} r="6.5" fill="#111315" />
    <text x=${V} y=${e-l2-8} font-size="11.5" text-anchor="middle" fill="#2a2d30" font-family=${E1} letter-spacing="0.3">${r}</text>
  </g>`}function Ge(H,V,e,t){let C=[];for(let r=0;r<20;r++){let i=(r*18-90)*(Math.PI/180),L=r%5===0;C.push(x`<line x1=${(H+Math.cos(i)*(_5-(L?9:5))).toFixed(1)} y1=${(V+Math.sin(i)*(_5-(L?9:5))).toFixed(1)}
      x2=${(H+Math.cos(i)*_5).toFixed(1)} y2=${(V+Math.sin(i)*_5).toFixed(1)} stroke="#2a2d30" stroke-width="1.3" />`)}return x`<g>
    <circle cx=${H} cy=${V} r=${_5} fill="none" stroke="#2a2d30" stroke-opacity="0.5" stroke-width="1.4" />
    ${C}
    <g class=${e} transform=${`rotate(0 ${H} ${V})`}>
      <path d=${`M${H-3.4} ${V+6} L${H} ${V-_5+6} L${H+3.4} ${V+6} Z`} fill="#111315" />
    </g>
    <circle cx=${H} cy=${V} r="5" fill="#111315" />
    <text x=${H} y=${V+_5+14} font-size="10" text-anchor="middle" fill="#2a2d30" font-family=${E1}>${t}</text>
  </g>`}function w5(H,V,e=15){return x`<g>
    <circle cx=${H} cy=${V} r=${e} fill="#2f3638" />
    <circle cx=${H-e*.25} cy=${V-e*.25} r=${e*.8} fill="#4a5457" />
    <path d=${`M${H-e*.55} ${V} H${H+e*.55} M${H} ${V-e*.55} V${V+e*.55}`} stroke="#1c2122" stroke-width=${e*.22} stroke-linecap="round" />
  </g>`}function ze(H,V){let e=t=>`url(#${V}-${t})`;return x`<g>
    <!-- service pipe and swivel nut -->
    <rect x=${H-42} y="-220" width="84" height="370" fill=${e("pipe")} />
    <rect x=${H-42} y="-40" width="84" height="10" fill="#000" opacity="0.25" />
    <path d=${`M${H-70} 150 H${H+70} L${H+80} 180 L${H+70} 210 H${H-70} L${H-80} 180 Z`} fill=${e("nut")} stroke="#4c5357" stroke-width="2" />
    <path d=${`M${H-28} 150 V210 M${H+28} 150 V210`} stroke="#ffffff" stroke-opacity="0.35" stroke-width="3" />
    <!-- threaded spud on top of the hub boss -->
    <rect x=${H-54} y="210" width="108" height="36" fill=${e("nut")} />
    ${[0,1,2].map(t=>x`<rect x=${H-54} y=${216+t*9} width="108" height="3" fill="#000" opacity="0.18" />`)}
    <!-- hub boss, cast as part of the top cover's side lobe -->
    <path d=${`M${H-88} 252 H${H+88} V320 H${H-88} Z`} fill=${e("paintH")} />
    <ellipse cx=${H} cy="252" rx="88" ry="11" fill="#86939a" />
    <ellipse cx=${H} cy="250" rx="56" ry="7" fill="#000" opacity="0.2" />
  </g>`}function je(H,V){let e=n=>`${V}-${n}`,t=n=>`url(#${e(n)})`,C=H.cubicFeet,r=["1,000,000","100,000","10,000","1,000"],i=`M780 800 Q728 800 718 852 C700 950 690 1150 692 1300 C694 1450 722 1562 832 1594
    H1410 C1522 1562 1548 1450 1550 1300 C1552 1150 1542 950 1524 852 Q1512 800 1462 800 Z`,L=`M770 788 Q714 788 704 846 C684 950 674 1150 676 1302 C678 1462 708 1578 828 1610
    H1414 C1536 1578 1564 1462 1566 1302 C1568 1150 1558 950 1538 846 Q1526 788 1472 788 Z`,o="M776 490 V372 Q776 296 852 296 H1414 Q1490 296 1490 372 V490 Z",a=x`
    <ellipse cx="1120" cy="1618" rx="560" ry="40" fill=${t("shadow")} />
    ${ze(848,V)} ${ze(1392,V)}

    <!-- top cover: three rounded lobes split by two shallow grooves -->
    <path d=${o} fill=${t("paintH")} />
    <path d=${o} fill=${t("paintV")} />
    <path d=${o} fill=${t("lobes")} />
    <path d="M938 316 Q946 306 954 316 V488 H938 Z" fill="#000" opacity="0.22" />
    <path d="M1284 316 Q1292 306 1300 316 V488 H1284 Z" fill="#000" opacity="0.22" />
    <path d="M956 318 V486 M1302 318 V486" stroke="#fff" stroke-opacity="0.18" stroke-width="4" />
    <path d="M820 308 Q846 298 900 300 M990 300 H1250 M1338 300 Q1390 298 1440 308" stroke="#fff" stroke-opacity="0.4" stroke-width="5" stroke-linecap="round" />

    <!-- flange where the top cover bolts to the case -->
    <rect x="742" y="470" width="756" height="36" rx="8" fill=${t("paintH")} />
    <path d="M748 474 H1492" stroke="#fff" stroke-opacity="0.25" stroke-width="3" />
    <path d="M748 504 H1492" stroke="#000" stroke-opacity="0.3" stroke-width="3" />
    ${w5(975,462,12)} ${w5(1278,462,12)}

    <!-- waist holding the index -->
    <path d="M772 506 H1478 V800 H772 Z" fill=${t("paintH")} />
    <path d="M772 506 H1478 V800 H772 Z" fill="#000" opacity="0.08" />
    <path d="M820 540 H886 V760 H820 Q808 650 820 540 Z" fill="#000" opacity="0.12" />
    <path d="M1314 540 H1380 Q1392 650 1380 760 H1314 Z" fill="#000" opacity="0.12" />

    <!-- case lip and front cover -->
    <path d=${L} fill="#3b4447" />
    <path d=${i} fill=${t("paintH")} />
    <path d=${i} fill=${t("paintV")} />
    <path d=${i} fill=${t("gloss")} />
    ${[[930,802],[1310,802],[722,1016],[1517,1016],[702,1380],[1532,1380],[936,1556],[1302,1556]].map(([n,M])=>w5(n,M))}

    <!-- raised badge with the nameplate -->
    <rect x="815" y="885" width="312" height="338" rx="26" fill="#fff" opacity="0.06" />
    <rect x="815" y="885" width="312" height="338" rx="26" fill="none" stroke="#000" stroke-opacity="0.25" stroke-width="3" />
    <path d="M840 888 H1100" stroke="#fff" stroke-opacity="0.2" stroke-width="3" />
    <circle cx="848" cy="1128" r="5" fill="#1d2224" /><circle cx="1100" cy="1128" r="5" fill="#1d2224" />
    <g>
      <rect x="830" y="904" width="286" height="146" rx="10" fill="#c4cac9" />
      <path d="M840 904 H1106 Q1116 904 1116 914 V986 H830 V914 Q830 904 840 904 Z" fill="#203f8c" />
      <text x="846" y="944" font-family=${E1} font-weight="800" font-size="30" fill="#f2f5fa">AC-250</text>
      <text x="972" y="944" font-family=${E1} font-weight="800" font-size="25" fill="#f2f5fa">MAOP 5 PSI</text>
      <text x="972" y="964" font-family=${E1} font-weight="700" font-size="11" fill="#dfe6f2">250 C.F.H. @ 1/2" DIFF.</text>
      <text x="972" y="980" font-family=${E1} font-weight="700" font-size="11" fill="#dfe6f2">ANSI CLASS 250</text>
      <text x="846" y="976" font-family=${E1} font-weight="700" font-size="13" fill="#dfe6f2">American Meter</text>
      <circle cx="846" cy="1002" r="6" fill="#8d9493" /><circle cx="1100" cy="1002" r="6" fill="#8d9493" />
      <text x="973" y="1036" text-anchor="middle" font-family=${E1} font-weight="700" font-size="34" letter-spacing="3"
        fill="#aab1b0" stroke="#7f8786" stroke-width="0.8">${H.serial}</text>
    </g>

    <!-- index: chrome frame, dial face and clear cover -->
    ${H.ert?x`<g>
          <rect x="866" y="494" width="468" height="300" rx="26" fill="#40474c" />
          <rect x="866" y="494" width="468" height="300" rx="26" fill="none" stroke="#5f686e" stroke-width="3" />
          <rect x="1010" y="772" width="180" height="18" rx="3" fill="#eceeed" />
          <text x="1018" y="786" font-family=${E1} font-weight="800" font-size="13" fill="#1d2023">ERT</text>
          <g fill="#1d2023">${Array.from({length:26},(n,M)=>x`<rect x=${1052+M*5} y="775" width=${M%3?2:3} height="12" />`)}</g>
        </g>`:null}
    <rect x="885" y="510" width="430" height="262" rx="16" fill=${t("chrome")} />
    <rect x="885" y="510" width="430" height="262" rx="16" fill="none" stroke="#6e7472" stroke-width="2" />
    <rect x="905" y="530" width="395" height="222" rx="6" fill="#e3e8e7" />
    <text x="924" y="552" font-family=${E1} font-size="10" fill="#555b5a">8424</text>
    <text x="1288" y="552" text-anchor="end" font-family=${E1} font-size="10" fill="#555b5a">CU FT PER REV</text>
    ${Ue.map((n,M)=>XV(M,n,We,C,qe[M],r[M]))}
    ${Ge(U2.half.x,U2.half.y,"hand-half","\xBD CU FT")}
    ${Ge(U2.two.x,U2.two.y,"hand-two","2 CU FT")}
    <text x="1182" y="702" text-anchor="middle" font-family=${E1} font-size="27" fill="#3a3f42">CUBIC</text>
    <text x="1182" y="731" text-anchor="middle" font-family=${E1} font-size="27" fill="#3a3f42">FEET</text>
    ${w5(927,690,8)} ${w5(1285,690,8)}
    <rect x="905" y="530" width="395" height="222" rx="6" fill=${t("glass")} />
    <rect x="890" y="514" width="420" height="254" rx="14" fill="none" stroke="#ffffff" stroke-opacity="0.55" stroke-width="3" />

    <!-- tamper seals -->
    <circle cx="845" cy="695" r="23" fill="#b3261e" /><circle cx="838" cy="688" r="9" fill="#ff8a80" opacity="0.55" />
    <circle cx="1355" cy="576" r="23" fill="#b3261e" /><circle cx="1348" cy="569" r="9" fill="#ff8a80" opacity="0.55" />
    ${w5(845,585,10)} ${w5(1355,690,10)}
  `;return f`<svg viewBox=${H.trace?`0 0 ${Ne.w} ${Ne.h}`:`0 0 ${E7[0]} ${E7[1]}`}
    preserveAspectRatio="xMidYMid meet" role="img" aria-label="American Meter AC-250 gas meter">
    <defs>
      <linearGradient id=${e("paintH")} x1="0" x2="1">
        <stop offset="0" stop-color="#4c575b" />
        <stop offset="0.12" stop-color="#6c787c" />
        <stop offset="0.38" stop-color="#7d898d" />
        <stop offset="0.62" stop-color="#6f7b7f" />
        <stop offset="0.9" stop-color="#535e61" />
        <stop offset="1" stop-color="#40494c" />
      </linearGradient>
      <linearGradient id=${e("paintV")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity="0.14" />
        <stop offset="0.3" stop-color="#fff" stop-opacity="0" />
        <stop offset="1" stop-color="#000" stop-opacity="0.2" />
      </linearGradient>
      <linearGradient id=${e("gloss")} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity="0" />
        <stop offset="0.45" stop-color="#fff" stop-opacity="0" />
        <stop offset="0.55" stop-color="#fff" stop-opacity="0.08" />
        <stop offset="0.62" stop-color="#fff" stop-opacity="0" />
      </linearGradient>
      <linearGradient id=${e("lobes")} x1="776" x2="1490" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#000" stop-opacity="0.18" />
        <stop offset="0.07" stop-color="#fff" stop-opacity="0.12" />
        <stop offset="0.2" stop-color="#000" stop-opacity="0" />
        <stop offset="0.235" stop-color="#000" stop-opacity="0.16" />
        <stop offset="0.27" stop-color="#fff" stop-opacity="0.1" />
        <stop offset="0.5" stop-color="#fff" stop-opacity="0.03" />
        <stop offset="0.71" stop-color="#000" stop-opacity="0.06" />
        <stop offset="0.72" stop-color="#000" stop-opacity="0.16" />
        <stop offset="0.76" stop-color="#fff" stop-opacity="0.08" />
        <stop offset="0.93" stop-color="#000" stop-opacity="0.05" />
        <stop offset="1" stop-color="#000" stop-opacity="0.22" />
      </linearGradient>
      <linearGradient id=${e("chrome")} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="#f3f5f4" />
        <stop offset="0.4" stop-color="#a9afad" />
        <stop offset="0.6" stop-color="#e2e5e4" />
        <stop offset="1" stop-color="#8f9593" />
      </linearGradient>
      <linearGradient id=${e("glass")} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity="0.4" />
        <stop offset="0.35" stop-color="#fff" stop-opacity="0.05" />
        <stop offset="0.7" stop-color="#fff" stop-opacity="0" />
      </linearGradient>
      <linearGradient id=${e("pipe")} x1="0" x2="1">
        <stop offset="0" stop-color="#2d3135" />
        <stop offset="0.3" stop-color="#6b7177" />
        <stop offset="0.5" stop-color="#8a9096" />
        <stop offset="1" stop-color="#2a2e32" />
      </linearGradient>
      <linearGradient id=${e("nut")} x1="0" x2="1">
        <stop offset="0" stop-color="#6d747a" />
        <stop offset="0.5" stop-color="#c8cdd1" />
        <stop offset="1" stop-color="#5f666c" />
      </linearGradient>
      <radialGradient id=${e("shadow")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#000" stop-opacity=${H.dark?.6:.3} />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
    </defs>
    ${H.trace?a:x`<g transform=${`translate(${jV} ${KV}) scale(${z9})`}>${a}</g>`}
  </svg>`}function W9(H,V,e=1){for(let t=0;t<4;t++){let C=H.querySelector(`.hand-d${t}`);C&&(C.setAttribute("transform",`rotate(${Qe(V,t).toFixed(2)} ${Ue[t]} ${We})`),C.setAttribute("opacity",e.toFixed(3)))}}function U9(H,V,e){H.querySelector(".hand-half")?.setAttribute("transform",`rotate(${V.toFixed(2)} ${U2.half.x} ${U2.half.y})`),H.querySelector(".hand-two")?.setAttribute("transform",`rotate(${e.toFixed(2)} ${U2.two.x} ${U2.two.y})`)}var JV=6e4,M0=280,k5=["national_grid_us"],s0=["vicare"],Ke=()=>!1,er=29.3071,Ye=35.3147,h3=class extends t1{constructor(){super(...arguments);this.primaryRole="usage_bill";this.viewBox=E7;this.defaultName="Gas Meter";this.roleSpecs={usage_bill:{domains:["sensor"],keys:["energy_usage"],platforms:k5},cost_bill:{domains:["sensor"],keys:["energy_cost"],platforms:k5},rate:{domains:["sensor"],keys:["cost_per_unit"],platforms:k5},avg_daily:{domains:["sensor"],keys:["last_bill_avg_daily_usage"],platforms:k5},smart:{domains:["binary_sensor"],keys:["has_smart_meter"],platforms:k5},bill_amount:{domains:["sensor"],keys:["current_bill_amount"],platforms:k5},next_read:{domains:["sensor"],keys:["next_reading_date"],platforms:k5},reading:{domains:["sensor"],filter:Ke},flow:{domains:["sensor"],filter:Ke},burner:{domains:["binary_sensor"],keys:["burner"],platforms:s0},modulation:{domains:["sensor"],keys:["burner_modulation"],platforms:s0},dhw_charging:{domains:["binary_sensor"],keys:["domestic_hot_water_charging"],platforms:s0},gas_total_today:{domains:["sensor"],keys:["gas_consumption_total_today"],platforms:s0},gas_heating_today:{domains:["sensor"],keys:["gas_summary_consumption_heating_currentday","gas_consumption_heating_today"],platforms:s0},gas_dhw_today:{domains:["sensor"],keys:["hotwater_gas_summary_consumption_heating_currentday","hotwater_gas_consumption_today"],platforms:s0}};this.statsKey="";this.statsAt=0;this.halfDeg=0;this.twoDeg=0;this.baseAt=0;this.replayDue=!1;this.replayedOnce=!1;this.replayLabel=""}static getConfigElement(){return document.createElement("ac250-gas-meter-card-editor")}static getStubConfig(e){return e?.entities&&(n0(e,"gas").length||Xe(e).length)?{}:{demo:!0}}getCardSize(){return 8}demoFixture(){return F7("gas")}hasPower(){return!1}defaultDevice(e){return n0(e,"gas")[0]}extraCandidates(e){let t=[],C=this.deviceId?O7(e,this.deviceId):void 0;C&&t.push(...q1(e,C));let r=this._config?.boiler??Xe(e)[0];return r&&r!==this.deviceId&&t.push(...q1(e,r)),t}isFound(){return!!(this.eid("usage_bill")||this.eid("reading")||this.eid("burner")||this.todayEntities().length||this.days)}extraWatched(){return this._config?.burners??[]}factor(){return this._config?.therm_factor??1.037}toTherms(e,t){let C=String(t??"").toLowerCase();return C.includes("kwh")?e/er:C.includes("m\xB3")||C.includes("m3")?e*Ye/100*this.factor():C.includes("ccf")?e*this.factor():C.includes("ft")?e/100*this.factor():e}todayEntities(){let e=this.ent("gas_total_today");return e?[e]:[this.ent("gas_heating_today"),this.ent("gas_dhw_today")].filter(t=>!!t)}boilerToday(){let e=this.todayEntities().filter(r=>Number.isFinite(parseFloat(r.state)));if(!e.length)return;let t=String(e[0].attributes.unit_of_measurement??"m\xB3"),C=e.reduce((r,i)=>r+parseFloat(i.state),0);return{therms:e.reduce((r,i)=>r+this.toTherms(parseFloat(i.state),i.attributes.unit_of_measurement),0),native:C,unit:t}}cubicFeet(){let e=this.ent("reading"),t=this._config?.reading_offset??0;if(e){let o=parseFloat(e.state);return Number.isFinite(o)?(this.toTherms(o,e.attributes.unit_of_measurement)/this.factor()+t)*100:void 0}let C=this.liveDays(),r=C.map(o=>({day:o.day,value:o.value/this.factor()})),i;if(this.ngTherms!==void 0){let o=C.filter(a=>this.ngLastDay&&a.day>this.ngLastDay&&a.source==="vicare").reduce((a,n)=>a+n.value,0);i=(this.ngTherms+o)/this.factor()}let L=d3(i,r,this._config?.meter_reading,this._config?.meter_reading_date,t);return L===void 0?void 0:L*100}burning(){let e=this.h;return e?(this._config?.burners??[]).map(t=>e.states[t]).filter(t=>{if(!t)return!1;let C=t.entity_id.split(".")[0];return C==="climate"?["heating","preheating"].includes(String(t.attributes.hvac_action)):C==="water_heater"?/heat/.test(String(t.attributes.current_operation??t.state)):t.state==="on"||t.state==="heating"}):[]}flow(){let e=this.ent("flow");if(e){let C=parseFloat(e.state);if(Number.isFinite(C)){let r=String(e.attributes.unit_of_measurement??"").toLowerCase();return{cfh:r.includes("m\xB3")||r.includes("m3")?C*Ye:C,source:"sensor"}}}if(this.ent("burner")){let C=this.isTrue("burner"),r=this.num("modulation"),i=(this._config?.boiler_input??12e4)/(this.factor()*1e3);return{cfh:C?i*(r!==void 0?Math.max(r,8)/100:.6):0,source:"boiler",modulation:C?r:0}}if(this._config?.burners?.length)return{cfh:this.burning().length*(this._config.burner_cfh??60),source:"burner"};let t=this.lastCompleteDay()?.value??this.averageDay();return t?{cfh:t/this.factor()*100/24,source:"average"}:{cfh:0,source:"none"}}lastCompleteDay(){let e=new Date().toDateString();return(this.days??[]).filter(t=>(t.source==="ng"||t.source==="vicare")&&t.day.toDateString()!==e).at(-1)}standardMeter(){return this.st("smart")==="off"||!!this.bills&&!this.days?.some(e=>e.source==="ng")}averageDay(){let e=this.num("avg_daily");if(e!==void 0&&e>0)return this.toTherms(e,this.attr("avg_daily","unit_of_measurement"));let t=this.bills?.at(-1);return t&&t.days?t.value/t.days:void 0}money(e){if(e===void 0)return"\u2014";try{return new Intl.NumberFormat(this.h?.locale?.language,{style:"currency",currency:this.h?.config.currency??"USD"}).format(e)}catch{return`$${e.toFixed(2)}`}}willUpdate(e){super.willUpdate(e),this.maybeFetch()}async maybeFetch(){let e=this.h;if(!e)return;let t=this.deviceId?$7(e,this.deviceId):void 0,C=t?[S5(t,"gas_hourly_usage"),S5(t,"gas_billed_usage")]:[],r=this.todayEntities().map(a=>a.entity_id);if(!C.length&&!r.length)return;let i=s3(this._config?.meter_reading_date),L=Math.min(400,Math.max(this._config?.history_days??14,i?w7(i)+2:0,3,this.st("smart")==="off"?70:0)),o=`${C.join()}|${r.join()}|${L}`;if(!(o===this.statsKey&&Date.now()-this.statsAt<900*1e3)){this.statsKey=o,this.statsAt=Date.now();try{let a=await j1(e,[...C,...r],D1(L),"day",["change","sum"]);if(o!==this.statsKey)return;let n=e.config.time_zone,M=C.length?a[C[0]]??[]:[],s=M.length?M:C.length?a[C[1]]??[]:[],d=M.length?"ng":"bill";if(!M.length&&C.length){let h=await j1(e,[C[1]],D1(399),"day",["change"]);if(o!==this.statsKey)return;let m=_7(h[C[1]]??[],n);this.bills=m.length?m:void 0}else this.bills=void 0;let l=L0([s],L,n),p=new Set(s.map(h=>z2(h.start,n).toDateString())),c=r.map(h=>{let m=e.states[h]?.attributes.unit_of_measurement;return L0([a[h]??[]],L,n).map(u=>({day:u.day,value:this.toTherms(u.value,m)}))}),v=new Set(r.flatMap(h=>(a[h]??[]).map(m=>z2(m.start,n).toDateString())));this.days=l.map((h,m)=>{let u=h.day.toDateString();return p.has(u)?{day:h.day,value:h.value,source:d}:v.has(u)?{day:h.day,value:c.reduce((g,b)=>g+b[m].value,0),source:"vicare"}:{day:h.day,value:0,source:"none"}}),this.ngTherms=M3(s);let A=s.at(-1);this.ngLastDay=A?z2(A.start,n):void 0,this.requestUpdate()}catch(a){console.debug("[animated-appliances] gas statistics unavailable",a)}}}liveDays(){let e=[...this.days??[]],t=this.boilerToday(),C=new Date().toDateString(),r=e.findIndex(i=>i.day.toDateString()===C);return t&&r>=0&&e[r].source!=="ng"&&(e[r]={...e[r],value:t.therms,source:"vicare"}),e}isOn(){let e=this.flow();return e.cfh>0&&e.source!=="average"}statusText(){let e=this.flow();if(e.source==="boiler")return e.cfh?`${this.isTrue("dhw_charging")?"Heating water":"Heating"} \xB7 burner ${e.modulation!==void 0?`${this.fmt(e.modulation)}%`:"on"}`:"Boiler idle";if(e.source==="burner"||e.source==="sensor")return e.cfh>0?`Gas flowing \xB7 ~${this.fmt(e.cfh)} ft\xB3/h`:"No burners running";let t=this.lastCompleteDay();return t?`${this.fmt(t.value,1)} thm on ${t.day.toLocaleDateString(void 0,{weekday:"long"})}`:this.standardMeter()?T7(this.st("next_read")):this.ent("usage_bill")?"Billing data from National Grid":"Waiting for data"}stats(){let e=[],t=this.num("rate"),C=this.boilerToday();if(C){let i=/kwh/i.test(C.unit)?"kWh":"m\xB3";e.push({key:"today",icon:p5,label:"Today",value:this.fmt(C.therms,2),unit:"thm",sub:`${this.fmt(C.native,1)} ${i}${t!==void 0?` \xB7 \u2248 ${this.money(C.therms*t)}`:""}`,entity:this.todayEntities()[0]?.entity_id})}else{let i=this.lastCompleteDay(),L=i?void 0:this.averageDay();i?e.push({key:"day",icon:p5,label:i.day.toLocaleDateString(void 0,{weekday:"short"}),value:this.fmt(i.value,1),unit:"thm",sub:t!==void 0?`\u2248 ${this.money(i.value*t)}`:void 0}):L!==void 0&&e.push({key:"day",icon:p5,label:"Average day",value:this.fmt(L,1),unit:"thm",sub:t!==void 0?`\u2248 ${this.money(L*t)} \xB7 last bill`:"Last bill",entity:this.eid("avg_daily")})}this.ent("usage_bill")&&e.push({key:"bill",icon:j0,label:"Last bill",value:this.fmt(this.num("usage_bill")),unit:"thm",sub:this.ent("cost_bill")?this.money(this.num("cost_bill")):void 0,entity:this.eid("usage_bill")}),t!==void 0&&e.push({key:"rate",icon:K0,label:"Rate",value:this.money(t),unit:"/thm",entity:this.eid("rate")});let r=this.cubicFeet();return r!==void 0&&e.push({key:"reg",icon:Y4,label:"Register",value:String(Math.floor(r/100)).padStart(4,"0"),unit:"CCF",sub:this._config?.meter_reading?"Calibrated to your meter":"Set your reading to match"}),e}view(){let e=this.deviceId?this.h?.devices?.[this.deviceId]?.serial_number:void 0;return{cubicFeet:this.cubicFeet(),ert:this._config?.ert??!1,serial:(e??"00000000").replace(/\s/g,"").slice(-8),dark:this.dark}}renderStage(){return je(this.view(),this.uid)}renderOverlay(){let e=this.replay;return f`${this.renderHero()}
      <div class="replay-note ${e?"on":""}" aria-hidden="true">${this.replayLabel?`Dials replaying ${this.replayLabel}`:Z}</div>`}renderHero(){let e=this.flow(),t=e.source!=="average"&&e.source!=="none",C=this.boilerToday();return e.source==="boiler"?f`<div class="hero right" style="top:24%;max-width:36%">
        ${e.cfh>0?f`<div class="big"><span class="flame"></span>${e.modulation!==void 0?f`${this.fmt(e.modulation)}<span class="u">%</span>`:"On"}</div>
              <div class="cap">${this.isTrue("dhw_charging")?"Burner \xB7 hot water":"Burner firing"}</div>
              <div class="cap2">≈ ${this.fmt(e.cfh)} ft³/h</div>`:C?f`<div class="big">${this.fmt(C.therms,2)}<span class="u">thm</span></div>
                <div class="cap">Today · burner idle</div>
                <div class="cap2">${this.fmt(C.native,1)} ${/kwh/i.test(C.unit)?"kWh":"m\xB3"} measured by the boiler</div>`:this.restingReadout("burner idle")}
      </div>`:f`<div class="hero right" style="top:26%;max-width:36%">
      ${t?f`<div class="big">${e.cfh>0?f`<span class="flame"></span>`:Z}${this.fmt(e.cfh)}<span class="u">ft³/h</span></div>
            <div class="cap">${e.cfh>0?"Gas flowing":"Burners idle"}</div>
            ${this.burning().length?f`<div class="cap2">${this.burning().map(r=>r.attributes.friendly_name??r.entity_id).join(", ")}</div>`:Z}`:this.restingReadout()}
    </div>`}restingReadout(e){let t=this.lastCompleteDay(),C=t?void 0:this.averageDay(),r=t?.value??C;if(r===void 0)return f`<div class="big">—</div><div class="cap">${e?`No data \xB7 ${e}`:"Waiting for data"}</div>`;let i=t?t.day.toLocaleDateString(void 0,{weekday:"long"}):"Average day",L=r/this.factor()*100/24;return f`<div class="big">${this.fmt(r,1)}<span class="u">thm</span></div>
      <div class="cap">${e?`${i} \xB7 ${e}`:i}</div>
      <div class="cap2">${t?"":"Last bill \xB7 "}≈ ${this.fmt(L)} ft³/h average</div>`}connectedCallback(){super.connectedCallback(),this.replayTimer=setInterval(()=>{this._visible&&this.animationsEnabled&&this.dialMode()==="replay"&&!this.replay&&(this.replayDue=!0,this.bump())},JV)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.replayTimer)}dialMode(){return this._config?.dial_animation==="live"?"live":"replay"}replayAmount(){let e=new Date().toDateString(),t=this.boilerToday()?.therms??this.liveDays().find(L=>L.day.toDateString()===e)?.value,C=L=>L/this.factor()*100;if(t!==void 0&&C(t)>=3)return{cf:C(t),label:"today"};let r=this.lastCompleteDay();if(r&&C(r.value)>=3)return{cf:C(r.value),label:r.day.toLocaleDateString(void 0,{weekday:"long"})};let i=r?void 0:this.averageDay();if(i!==void 0&&C(i)>=3)return{cf:C(i),label:"an average day"}}target(e){let t=this.cubicFeet();if(t===void 0)return;t!==this.base&&(this.base=t,this.baseAt=e);let C=this.flow(),r=C.source==="boiler"||C.source==="sensor"||C.source==="burner";return t+(r?C.cfh*Math.max(0,e-this.baseAt)/36e5:0)}advance(e,t){let C=this.target(e);if(C===void 0)return;if(this.shown===void 0){this.shown=C;return}let r=C-this.shown;Math.abs(r)>50?(this.shown=C,this.replay&&(this.replay.from+=r)):r>0&&(this.shown+=r*(1-Math.exp(-t*1.5)))}startReplay(e,t){let C=this.replayAmount();if(this.shown===void 0||!C)return;let r=Math.min(9e3,Math.max(4500,3500+C.cf/1e3*7e3));this.replay={t0:e,from:this.shown-C.cf,dur:r,fade:t},this.replayLabel=`${C.label}\u2019s ${this.fmt(C.cf/100,1)} CCF`.replace(/ /g,"\xA0"),this.bump()}dialFrame(e){let t=this.shown;if(t===void 0)return;let C=this.replay;if(!C)return{cf:t,alpha:1};let r=e-C.t0;if(C.fade){if(r<M0)return{cf:t,alpha:1-r/M0};if(r-=M0,r<M0)return{cf:C.from,alpha:r/M0};r-=M0}if(r>=C.dur)return this.replay=void 0,this.bump(),{cf:t,alpha:1};let i=.5-.5*Math.cos(Math.PI*r/C.dur);return{cf:C.from+(t-C.from)*i,alpha:1}}wantsAnimation(){return this.flow().cfh>0||this.replay||this.replayDue?!0:this.shown!==void 0&&this.base!==void 0&&this.base-this.shown>.05}onFrame(e,t){let C=this.flow().cfh/3600;this.halfDeg=(this.halfDeg+C/.5*360*e)%360,this.twoDeg=(this.twoDeg+C/2*360*e)%360,U9(this.renderRoot,this.halfDeg,this.twoDeg),this.advance(t,e),this.replayDue&&(this.replayDue=!1,this.startReplay(t,!0));let r=this.dialFrame(t);r&&W9(this.renderRoot,r.cf,r.alpha)}updated(e){let t=performance.now();this.advance(t,0),!this.replayedOnce&&this.shown!==void 0&&this._visible&&this.animationsEnabled&&this.dialMode()==="replay"&&(this.replayedOnce=!0,this.startReplay(t,!1)),super.updated(e),U9(this.renderRoot,this.halfDeg,this.twoDeg);let C=this.animationsEnabled?this.dialFrame(t):void 0;C&&W9(this.renderRoot,C.cf,C.alpha)}renderControls(){let e=this._config?.history_days??14;if(!e)return Z;if(this.bills&&this.standardMeter())return b7(this.bills,"thm");let t=this.liveDays().slice(-e);if(!t.some(a=>a.source!=="none"))return Z;let C=new Date().toDateString(),r=t.some(a=>a.source==="vicare"),i=t.some(a=>a.source==="ng"),L=t.map(a=>({label:a.day.toLocaleDateString(void 0,{weekday:"narrow"}),value:a.value,partial:a.source!=="ng",highlight:a.day.toDateString()===C,title:a.source==="none"?`${a.day.toLocaleDateString(void 0,{month:"short",day:"numeric"})}: not reported yet`:`${a.day.toLocaleDateString(void 0,{weekday:"short",month:"short",day:"numeric"})}: ${a.value.toFixed(2)} thm${a.source==="vicare"?" (boiler)":a.source==="bill"?" (the bill, spread over its days)":""}`}));return f`<div>
      <div class="section-title"><span>Last ${e} days</span><span class="aside">${i&&r?"therms \xB7 lighter = boiler":i?"therms \xB7 ~1 day behind":"therms \xB7 boiler"}</span></div>
      ${g5(L,"thm",2)}
    </div>`}};h3.styles=[V1,d1,i0,G`
      :host {
        --aa-accent: #3d8bfd;
      }
      .flame {
        display: inline-block;
        width: 0.42em;
        height: 0.62em;
        margin-right: 8px;
        border-radius: 50% 50% 45% 45% / 60% 60% 40% 40%;
        background: radial-gradient(circle at 50% 72%, #fff 0 16%, #6cc3ff 30%, #2b6fff 62%, transparent 72%);
        animation: flick 0.16s ease-in-out infinite alternate;
        vertical-align: 0.06em;
      }
      @keyframes flick {
        from {
          transform: scale(0.9, 0.94);
        }
        to {
          transform: scale(1.06, 1.1);
        }
      }
      .chart .bar.est {
        fill: color-mix(in srgb, var(--aa-accent) 32%, transparent);
      }
      .replay-note {
        position: absolute;
        right: 4%;
        bottom: 7%;
        max-width: 36%;
        font-size: 0.72rem;
        letter-spacing: 0.02em;
        color: var(--aa-fg2);
        opacity: 0;
        transition: opacity 0.5s ease;
        pointer-events: none;
        text-align: right;
      }
      .replay-note.on {
        opacity: 1;
      }
    `];function Xe(H){let V=new Set;for(let e of Object.values(H.entities??{}))e.platform==="vicare"&&e.device_id&&(e.translation_key==="burner"||/gas_consumption/.test(e.translation_key??""))&&V.add(e.device_id);return[...V]}var Je={w:1920,h:1280},q9={x:85,y:75.5,w:1749.5},l1=[600,396],V2=300,q2=30,d0=570,k2=26,l0=335.6,Q2={x:33.6,y:29.1,w:532.8,h:300.3},Q9=Q2.y+Q2.h/2,et={55:1224.3,65:1444.3},$5="'Samsung Sharp Sans', 'SamsungOne', 'Helvetica Neue', Helvetica, Arial, sans-serif",tr=[[.22,.62,.55,.62,"a","b1"],[.62,.32,.5,.58,"b","b2"],[.82,.78,.42,.5,"c","b3"],[.42,.18,.36,.4,"d","b4"],[.6,.72,.3,.36,"e","b5"]];function tt(H){let{x:V,y:e,w:t,h:C}=Q2;return tr.map(([r,i,L,o,a,n])=>x`<ellipse class=${`blob ${n}`} cx=${V+t*r} cy=${e+C*i} rx=${t*L} ry=${C*o}
      fill=${`url(#${H}-${a})`} style="mix-blend-mode:screen" />`)}function Cr(H){let{x:V,y:e,w:t,h:C}=Q2;return x`<g class="aurora">
    <rect x=${V} y=${e} width=${t} height=${C} fill="#06121f" />
    ${tt(H)}
    <path class="ribbon" d=${`M${V-20} ${e+C*.78} C${V+t*.25} ${e+C*.45} ${V+t*.55} ${e+C*1} ${V+t+20} ${e+C*.42}`}
      fill="none" stroke="#e8fbff" stroke-opacity="0.55" stroke-width="1.4" />
    <path class="ribbon r2" d=${`M${V-20} ${e+C*.66} C${V+t*.3} ${e+C*.35} ${V+t*.6} ${e+C*.92} ${V+t+20} ${e+C*.3}`}
      fill="none" stroke="#bff6ff" stroke-opacity="0.35" stroke-width="0.9" />
  </g>`}function Hr(H,V){let e=r=>`url(#${V}-${r})`,t=H.on?H.dark?.62:.3:0,C=H.scene.kind==="app"?x`<rect width=${l1[0]} height=${l1[1]} fill=${e("wall")} />`:x`<g transform=${`translate(${V2} ${Q9}) scale(1.14 1.24) translate(${-V2} ${-Q9})`}>${tt(V)}</g>`;return x`<g mask=${e("fade-x")}><g mask=${e("fade-y")}>
    <g class="wall-glow" opacity=${t} style="transition: opacity 1.2s ease">${C}</g>
  </g></g>`}function Vr(H,V){let{x:e,y:t,w:C,h:r}=Q2;return x`<g>
    <rect x=${e} y=${t} width=${C} height=${r} fill=${`url(#${V}-appbg)`} />
    <rect x=${e} y=${t} width=${C} height=${r} fill=${`url(#${V}-vignette)`} />
    ${H.image?x`<image href=${H.image} x=${e+C/2-70} y=${t+r/2-52} width="140" height="80" preserveAspectRatio="xMidYMid meet" />`:x`<text x=${e+C/2} y=${t+r/2+4} text-anchor="middle" font-family=${$5} font-weight="800" font-size="40"
          letter-spacing="1" fill=${H.accent}>${H.title??""}</text>`}
    ${H.subtitle?x`<text x=${e+C/2} y=${t+r/2+34} text-anchor="middle" font-family=${$5} font-size="13" fill="#fff" fill-opacity="0.75">${H.subtitle}</text>`:null}
  </g>`}function rr(H){if(H.kind!=="live"||!H.title)return null;let{x:V,y:e,h:t}=Q2;return x`<g>
    <rect x=${V+24} y=${e+t-58} width=${Math.min(320,16+H.title.length*9.5)} height="38" rx="6" fill="#000" fill-opacity="0.55" />
    <text x=${V+38} y=${e+t-34} font-family=${$5} font-weight="700" font-size="15" fill="#fff">${H.title}</text>
    ${H.subtitle?x`<text x=${V+38} y=${e+t-22} font-family=${$5} font-size="9" fill="#fff" fill-opacity="0.75">${H.subtitle}</text>`:null}
  </g>`}function ir(H){if(!H.showVolume||H.volume===void 0)return null;let{x:V,y:e,w:t,h:C}=Q2,r=Math.round(H.volume*100),i=150,L=V+t/2-110,o=e+C-46;return x`<g class="osd">
    <rect x=${L} y=${o} width="220" height="28" rx="14" fill="#16181c" fill-opacity="0.86" />
    <path d=${`M${L+14} ${o+11} h4 l5 -4 v14 l-5 -4 h-4 z`} fill="#fff" />
    ${H.muted?x`<path d=${`M${L+27} ${o+10} l7 8 m0 -8 l-7 8`} stroke="#fff" stroke-width="1.6" />`:x`<path d=${`M${L+27} ${o+10} q3 4 0 8`} fill="none" stroke="#fff" stroke-width="1.4" />`}
    <rect x=${L+42} y=${o+12.5} width=${i} height="3" rx="1.5" fill="#fff" fill-opacity="0.25" />
    <rect x=${L+42} y=${o+12.5} width=${i*r/100} height="3" rx="1.5" fill="#fff" />
    <text x=${L+204} y=${o+18} text-anchor="end" font-family=${$5} font-size="11" font-weight="700" fill="#fff">${H.muted?"0":r}</text>
  </g>`}function Lr(H,V){let e=r=>`url(#${V}-${r})`,t="M-75.3 12 H75.3 V17 L81.1 33.2 Q81.6 34.8 80 34.8 H-80 Q-81.6 34.8 -81.1 33.2 L-75.3 17 Z",C="M-75.2 0 H75.2 V12.7 L48 15.6 H-48 L-75.2 12.7 Z";return x`<g transform=${`translate(${V2} ${l0}) scale(${H})`}>
    <ellipse cx="0" cy="39.2" rx="100" ry="4.4" fill=${e("shadow")} />
    <path d=${t} fill=${e("foot")} />
    <path d=${t} fill=${e("foot-sheen")} />
    <path d=${t} fill=${e("foot-shade")} />
    <path d="M-81.6 35.1 H81.6 C81.6 37.6 79.8 38.7 76 38.7 H-76 C-79.8 38.7 -81.6 37.6 -81.6 35.1 Z" fill=${e("lip")} />
    <path d="M-80.4 35.1 H80.4" stroke="#97969a" stroke-width="0.55" />
    <path d=${C} fill=${e("ribs")} />
    <path d=${C} fill=${e("neck-shade")} />
    <path d="M-75.2 12.7 L-48 15.6 H48 L75.2 12.7" fill="none" stroke="#000" stroke-opacity="0.55" stroke-width="0.6" />
    <!-- sensor housing just under the bottom edge -->
    <rect x="-19.8" y="-0.3" width="39.6" height="1.5" rx="0.7" fill="#0a0a0c" />
    <rect x="-6.5" y="0.15" width="13" height="0.6" rx="0.3" fill="#5a5c61" opacity="0.75" />
  </g>`}function or(H,V){let e=4.06*H,t=k2-4.85*H;return x`<g>
    <rect x=${V2-2.98*H} y=${t} width=${5.96*H} height=${k2-t+.4} fill="#121315" />
    <circle cx=${V2} cy=${t} r=${e} fill=${`url(#${V}-cam)`} stroke="#3b3d42" stroke-width=${.22*H} />
    <circle cx=${V2} cy=${t-.2*H} r=${2.45*H} fill="#17181b" stroke="#4a4d53" stroke-width=${.3*H} />
    <circle cx=${V2} cy=${t-.2*H} r=${1.5*H} fill="#0b0b0d" />
    <circle cx=${V2} cy=${t-.2*H} r=${.95*H} fill=${`url(#${V}-lens)`} />
    <circle cx=${V2-.32*H} cy=${t-.55*H} r=${.26*H} fill="#fff" fill-opacity="0.55" />
    <circle cx=${V2} cy=${t+3.05*H} r=${.34*H} fill="#2a2c30" />
  </g>`}function ar(H,V){let e=11.3*H,t=d0-41.9*H-e;return x`<g>
    <rect x=${t} y=${l0-.8} width=${e} height=${.8+1.25*H} rx=${.75*H} fill=${`url(#${V}-badge)`} />
    <text x=${t+e/2} y=${l0+.85*H} text-anchor="middle" font-family=${$5} font-weight="800" font-size=${1.05*H}
      letter-spacing=${.08*H} fill="#17181b">SAMSUNG</text>
  </g>`}function Ct(H,V){let e=s=>`${V}-${s}`,t=s=>`url(#${e(s)})`,C=H.scene,{x:r,y:i,w:L,h:o}=Q2,a=et[55]/et[H.size],n=(d0-q2)/q9.w,M=H.trace?`${q2-q9.x*n} ${k2-q9.y*n} ${Je.w*n} ${Je.h*n}`:`0 0 ${l1[0]} ${l1[1]}`;return f`<svg viewBox=${M} preserveAspectRatio="xMidYMid meet" role="img"
    class=${H.on?"tv-on":"tv-off"} aria-label="Samsung S95B OLED TV">
    <defs>
      <radialGradient id=${e("a")}><stop offset="0" stop-color="#ff2d9b" stop-opacity="0.95" /><stop offset="1" stop-color="#ff2d9b" stop-opacity="0" /></radialGradient>
      <radialGradient id=${e("b")}><stop offset="0" stop-color="#00e5ff" stop-opacity="0.95" /><stop offset="1" stop-color="#00e5ff" stop-opacity="0" /></radialGradient>
      <radialGradient id=${e("c")}><stop offset="0" stop-color="#9dff2f" stop-opacity="0.85" /><stop offset="1" stop-color="#9dff2f" stop-opacity="0" /></radialGradient>
      <radialGradient id=${e("d")}><stop offset="0" stop-color="#3b5bff" stop-opacity="0.9" /><stop offset="1" stop-color="#3b5bff" stop-opacity="0" /></radialGradient>
      <radialGradient id=${e("e")}><stop offset="0" stop-color="#ffcf3a" stop-opacity="0.7" /><stop offset="1" stop-color="#ffcf3a" stop-opacity="0" /></radialGradient>
      <linearGradient id=${e("appbg")} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color=${C.bg[0]} /><stop offset="1" stop-color=${C.bg[1]} />
      </linearGradient>
      <radialGradient id=${e("vignette")} cx="0.5" cy="0.5" r="0.75">
        <stop offset="0.55" stop-color="#000" stop-opacity="0" /><stop offset="1" stop-color="#000" stop-opacity="0.55" />
      </radialGradient>
      <linearGradient id=${e("glass")} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity="0.11" />
        <stop offset="0.32" stop-color="#fff" stop-opacity="0.03" />
        <stop offset="0.33" stop-color="#fff" stop-opacity="0" />
        <stop offset="1" stop-color="#fff" stop-opacity="0" />
      </linearGradient>
      <linearGradient id=${e("offscreen")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#16181c" /><stop offset="1" stop-color="#050607" />
      </linearGradient>
      <linearGradient id=${e("edge")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#a3a7ac" /><stop offset="0.5" stop-color="#74787d" /><stop offset="1" stop-color="#8f9398" />
      </linearGradient>
      <!-- stand: dark ribbed neck, satin graphite foot -->
      <pattern id=${e("ribs")} width="8" height="16" patternUnits="userSpaceOnUse">
        <rect width="8" height="16" fill="#141417" />
        <rect x="0" width="0.55" height="16" fill="#2c2c30" />
        <rect x="1.55" width="0.4" height="16" fill="#232326" />
        <rect x="3.3" width="0.65" height="16" fill="#2f2f33" />
        <rect x="4.95" width="0.35" height="16" fill="#202023" />
        <rect x="6.35" width="0.5" height="16" fill="#29292d" />
      </pattern>
      <linearGradient id=${e("neck-shade")} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity="0.06" />
        <stop offset="0.45" stop-color="#000" stop-opacity="0.32" />
        <stop offset="1" stop-color="#000" stop-opacity="0.05" />
      </linearGradient>
      <linearGradient id=${e("foot")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#151417" /><stop offset="0.35" stop-color="#2e2d31" /><stop offset="1" stop-color="#666569" />
      </linearGradient>
      <linearGradient id=${e("foot-sheen")} x1="0" x2="1">
        <stop offset="0" stop-color="#fff" stop-opacity="0.13" />
        <stop offset="0.25" stop-color="#fff" stop-opacity="0" />
        <stop offset="0.75" stop-color="#fff" stop-opacity="0" />
        <stop offset="1" stop-color="#fff" stop-opacity="0.1" />
      </linearGradient>
      <!-- the TV's shadow on the plate, under the neck -->
      <radialGradient id=${e("foot-shade")} cx="0.5" cy="0" r="0.62">
        <stop offset="0" stop-color="#000" stop-opacity="0.3" /><stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
      <linearGradient id=${e("lip")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#47464a" /><stop offset="0.35" stop-color="#323135" /><stop offset="1" stop-color="#121214" />
      </linearGradient>
      <linearGradient id=${e("badge")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#b9bcc0" /><stop offset="1" stop-color="#7d8085" />
      </linearGradient>
      <radialGradient id=${e("cam")} cx="0.45" cy="0.4" r="0.6">
        <stop offset="0" stop-color="#26272b" /><stop offset="0.8" stop-color="#0e0f11" /><stop offset="1" stop-color="#1d1e21" />
      </radialGradient>
      <radialGradient id=${e("lens")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#2a1420" /><stop offset="0.55" stop-color="#151218" /><stop offset="0.82" stop-color="#6e6447" /><stop offset="1" stop-color="#2b2a26" />
      </radialGradient>
      <!-- a still app screen lights the wall evenly in its colours (the masks fade it out) -->
      <radialGradient id=${e("wall")} cx="0.5" cy="0.45" r="0.62">
        <stop offset="0.6" stop-color=${C.glow[0]} stop-opacity="0.75" />
        <stop offset="1" stop-color=${C.glow[1]} stop-opacity="0.55" />
      </radialGradient>
      <radialGradient id=${e("shadow")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#000" stop-opacity=${H.dark?.7:.35} /><stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
      <!-- the wall glow fades out before the edge of the drawing -->
      <linearGradient id=${e("fx")} x1="0" x2=${l1[0]} gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#000" /><stop offset=${q2/l1[0]} stop-color="#fff" />
        <stop offset=${d0/l1[0]} stop-color="#fff" /><stop offset="1" stop-color="#000" />
      </linearGradient>
      <linearGradient id=${e("fy")} x1="0" x2="0" y1="0" y2=${l1[1]} gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#000" /><stop offset=${k2/l1[1]} stop-color="#fff" />
        <stop offset=${l0/l1[1]} stop-color="#fff" /><stop offset="1" stop-color="#000" />
      </linearGradient>
      <mask id=${e("fade-x")} maskUnits="userSpaceOnUse" x="0" y="0" width=${l1[0]} height=${l1[1]}>
        <rect width=${l1[0]} height=${l1[1]} fill=${t("fx")} />
      </mask>
      <mask id=${e("fade-y")} maskUnits="userSpaceOnUse" x="0" y="0" width=${l1[0]} height=${l1[1]}>
        <rect width=${l1[0]} height=${l1[1]} fill=${t("fy")} />
      </mask>
      <clipPath id=${e("screen")}><rect x=${r} y=${i} width=${L} height=${o} /></clipPath>
    </defs>

    ${H.trace?null:Hr(H,V)}
    ${Lr(a,V)}

    <!-- panel: black bezel inside a thin silver edge, with a deeper bottom strip -->
    <rect x=${q2} y=${k2} width=${d0-q2} height=${l0-k2} rx="1.4" fill="#0b0b0d" />
    <path d=${`M${r} ${i+o+1.7} H${r+L}`} stroke="#1f1f22" stroke-width="0.45" />
    <rect x=${q2+.45} y=${k2+.45} width=${d0-q2-.9} height=${l0-k2-.9} rx="1.1" fill="none" stroke=${t("edge")}
      stroke-width="0.9" opacity=${H.dark?.75:1} />
    <path d=${`M${q2+3} ${k2+.4} H${d0-3}`} stroke="#fff" stroke-opacity=${H.dark?.18:.45} stroke-width="0.5" />
    ${ar(a,V)}
    ${H.camera?or(a,V):null}

    <g clip-path=${t("screen")}>
      <rect x=${r} y=${i} width=${L} height=${o} fill=${t("offscreen")} />
      <g class=${`content ${H.on?"is-on":"is-off"} ${H.booting?"booting":""}`}>
        ${C.kind==="app"?Vr(C,V):Cr(V)}
        ${rr(C)}
        ${H.banner?x`<g class="banner">
              <rect x=${r+22} y=${i+20} width=${Math.max(90,24+H.banner.length*8)} height="30" rx="15" fill="#16181c" fill-opacity="0.82" />
              <text x=${r+37} y=${i+39.5} font-family=${$5} font-weight="700" font-size="13" fill="#fff">${H.banner}</text>
            </g>`:null}
        ${ir(H)}
      </g>
      <!-- glossy anti-glare film catching the room light -->
      <rect x=${r} y=${i} width=${L} height=${o} fill=${t("glass")} opacity=${H.on?.35:1} />
    </g>
  </svg>`}var Ht=`
  .content { transition: opacity .45s ease; transform-origin: ${V2}px ${Q9}px; }
  .content.is-off { opacity: 0; }
  .content.is-on { opacity: 1; }
  .content.booting { animation: aa-boot 1.1s cubic-bezier(.2,.7,.2,1); }
  @keyframes aa-boot {
    0% { opacity: 0; transform: scale(1.035); filter: brightness(2.2) saturate(0); }
    35% { opacity: 1; filter: brightness(1.4) saturate(.6); }
    100% { opacity: 1; transform: scale(1); filter: none; }
  }
  .blob { transform-box: fill-box; transform-origin: center; }
  .b1 { animation: aa-drift1 26s ease-in-out infinite alternate; }
  .b2 { animation: aa-drift2 31s ease-in-out infinite alternate; }
  .b3 { animation: aa-drift3 23s ease-in-out infinite alternate; }
  .b4 { animation: aa-drift4 35s ease-in-out infinite alternate; }
  .b5 { animation: aa-drift2 19s ease-in-out infinite alternate-reverse; }
  @keyframes aa-drift1 { to { transform: translate(90px, -30px) scale(1.15); } }
  @keyframes aa-drift2 { to { transform: translate(-110px, 40px) scale(0.9); } }
  @keyframes aa-drift3 { to { transform: translate(-60px, -70px) scale(1.2); } }
  @keyframes aa-drift4 { to { transform: translate(70px, 60px) scale(1.1); } }
  .ribbon { animation: aa-ribbon 14s ease-in-out infinite alternate; }
  .ribbon.r2 { animation-duration: 18s; }
  @keyframes aa-ribbon { to { transform: translateY(-26px); } }
  /* nothing to see while the panel is dark: hold the wallpaper (screen and wall copies stay in step) */
  .tv-off .blob, .tv-off .ribbon { animation-play-state: paused; }
  .banner, .osd { animation: aa-pop .25s ease-out; }
  @keyframes aa-pop { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
`;var Vt=[{name:"Netflix",ids:["11101200001","3201907018807","RN1MCdNq8t.Netflix","org.tizen.netflix-app"],bg:["#0a0a0a","#1c0507"],accent:"#e50914",glow:["#b0060f","#40080b"]},{name:"YouTube",ids:["111299001912","9Ur5IzDKqV.TizenYouTube"],bg:["#0f0f0f","#1b1b1b"],accent:"#ff3d3d",glow:["#c4161c","#3a0f10"]},{name:"Prime Video",ids:["3201512006785","3201910019365","org.tizen.ignition","evKhCgZelL.AmazonIgnitionLauncher2"],bg:["#0f171e","#13324a"],accent:"#1aa9e8",glow:["#1679b0","#0c2738"]},{name:"Disney+",ids:["3201901017640","3202009021709","3202204027038","MCmYXNxgcu.DisneyPlus"],bg:["#0a1440","#1d3e8f"],accent:"#ffffff",glow:["#2a55c9","#0d1b52"]},{name:"Paramount+",ids:["3201710014981","3202110025305","rJyOSqC6Up.PPlusIntl"],bg:["#0047d6","#00185a"],accent:"#ffffff",glow:["#0b5cff","#001b63"]},{name:"Spotify",ids:["3201606009684","rJeHak5zRg.Spotify"],bg:["#121212","#0d2b18"],accent:"#1ed760",glow:["#139c45","#0b2a16"]},{name:"Plex",ids:["3201512006963","kIciSQlYEM.plex"],bg:["#1f1f1f","#2b2210"],accent:"#e5a00d",glow:["#b67b06","#2e2208"]},{name:"Apple TV",ids:["3201807016597"],bg:["#000000","#1a1a1a"],accent:"#f5f5f7",glow:["#8f9399","#1d1e20"]},{name:"Max",ids:["3202301029760","3201601007230","gDhibXvFya.HBOGO"],bg:["#00169e","#000000"],accent:"#ffffff",glow:["#1b3dff","#020a3d"]},{name:"Hulu",ids:["3201601007625"],bg:["#0b0c0f","#0c2a1b"],accent:"#1ce783",glow:["#13a35d","#0a2617"]},{name:"YouTube TV",ids:["3201707014489"],bg:["#0f0f0f","#1d1d1d"],accent:"#ff3d3d",glow:["#c4161c","#3a0f10"]},{name:"Peacock",ids:["3202006020991"],bg:["#000000","#151515"],accent:"#ffffff",glow:["#5b4bff","#1a1a1a"]},{name:"Tubi",ids:["3201504001965"],bg:["#1c0a3d","#3c0d6e"],accent:"#fff23c",glow:["#6d1bd1","#22083f"]},{name:"Pluto TV",ids:["3201808016802"],bg:["#000000","#1f1f1f"],accent:"#fff200",glow:["#5a5a5a","#141414"]},{name:"Twitch",ids:["3202203026841"],bg:["#18081f","#3a1a6b"],accent:"#a970ff",glow:["#6d35d6","#1f0d36"]},{name:"Apple Music",ids:["3201908019041"],bg:["#1a0b10","#4a0f20"],accent:"#ff4e6b",glow:["#c4223e","#2e0a13"]},{name:"Xbox",ids:["3202203026799"],bg:["#0b0b0b","#0f3d10"],accent:"#7fd53b",glow:["#2e8b1e","#0c240c"]},{name:"DAZN",ids:["3201806016390","yu1NM3vHsU.DAZN"],bg:["#0c0c0c","#1f1f1f"],accent:"#f8fc00",glow:["#6b6d00","#161600"]},{name:"Internet",ids:["org.tizen.browser","3201907018784","3202010022079"],bg:["#16202e","#0f1520"],accent:"#5aa9ff",glow:["#2f6db6","#0e1724"]},{name:"TuneIn",ids:["121299000101","tisT7SVUug.tunein"],bg:["#0f2b33","#0a161a"],accent:"#14d8cc",glow:["#0f9b92","#082221"]},{name:"Deezer",ids:["3201608010191","cexr1qp97S.Deezer"],bg:["#120f1f","#2a1b46"],accent:"#a238ff",glow:["#6d25c9","#1b1030"]},{name:"Facebook Watch",ids:["11091000000","4ovn894vo9.Facebook"],bg:["#0b1a36","#16305f"],accent:"#4f8cff",glow:["#2a5bd1","#0c1a38"]}],rt=new Map,j2=new Map;for(let H of Vt){for(let V of H.ids)rt.set(V.toLowerCase(),H);j2.set(H.name.toLowerCase(),H)}j2.set("hbo max",j2.get("max"));j2.set("amazon prime video",j2.get("prime video"));j2.set("disney plus",j2.get("disney+"));function z1(H){if(!H)return;let V=String(H).toLowerCase().trim();return rt.get(V)??j2.get(V)??Vt.find(e=>V.includes(e.name.toLowerCase())||e.ids.some(t=>V.includes(t.toLowerCase())))}function I7(H){if(!H)return;let V=/^hdmi\s*(\d)$/i.exec(H.replace(/[_-]/g,""));return V?`HDMI ${V[1]}`:/^(digital_?tv|dtv|tv|live ?tv)$/i.test(H)?"Live TV":/^usb$/i.test(H)?"USB":H}function it(){let H="media_player.bedroom_tv",V=["TV","HDMI 1","HDMI 2","Netflix","YouTube","Prime Video","Disney+","Plex","Spotify"];return{platform:"samsungtv_smart",device:K("demo_s95b","Samsung Electronics","QN55S95BAFXZA ([TV] Samsung S95BA 55 TV)","Bedroom TV",{sw_version:"Tizen",identifiers:[["samsungtv_smart","demo-uuid"]]}),entities:[{entity_id:H,state:"on",attributes:{friendly_name:"Bedroom TV",device_class:"tv",supported_features:221117,source_list:V,source:"Netflix",app_id:"3201907018807",media_title:"Netflix",media_content_type:"app",volume_level:.18,is_volume_muted:!1,sound_mode:"Standard",sound_mode_list:["Standard","Optimized","Amplify","Adaptive Sound"],picture_mode:"Movie",picture_mode_list:["Dynamic","Standard","Movie","FILMMAKER MODE"]}},{entity_id:"remote.bedroom_tv",state:"unknown",attributes:{friendly_name:"Bedroom TV"}}],service(e,t,C,r){let i=e.get(H);if(!i)return!0;if(t==="media_player")if(C==="turn_on")e.set(H,"on");else if(C==="turn_off")e.set(H,"off");else if(C==="select_source"||C==="play_media"&&r.media_content_type==="app"){let L=String(r.source??z1(r.media_content_id)?.name??r.media_content_id),o=z1(L);e.set(H,"on",{source:L,app_id:o?o.ids[0]:"TV/HDMI",media_title:o?o.name:L,media_content_type:o?"app":"video"})}else C==="volume_set"?e.set(H,void 0,{volume_level:Number(r.volume_level),is_volume_muted:!1}):C==="volume_up"?e.set(H,void 0,{volume_level:Math.min(1,Number(i.attributes.volume_level??0)+.01)}):C==="volume_down"?e.set(H,void 0,{volume_level:Math.max(0,Number(i.attributes.volume_level??0)-.01)}):C==="volume_mute"?e.set(H,void 0,{is_volume_muted:!!r.is_volume_muted}):C==="media_play_pause"?e.set(H,i.state==="playing"?"paused":"playing"):C==="select_sound_mode"&&e.set(H,void 0,{sound_mode:r.sound_mode});return t==="samsungtv_smart"&&C==="select_picture_mode"&&e.set(H,void 0,{picture_mode:r.picture_mode}),!0}}}var Lt=["samsungtv","samsungtv_smart","smartthings"],P1={PAUSE:1,VOLUME_SET:4,VOLUME_MUTE:8,PREVIOUS:16,NEXT:32,TURN_ON:128,VOLUME_STEP:1024,SELECT_SOURCE:2048,PLAY:16384,SELECT_SOUND_MODE:65536},nr=[{name:"Netflix",id:"3201907018807"},{name:"YouTube",id:"111299001912"},{name:"Prime Video",id:"3201910019365"},{name:"Disney+",id:"3201901017640"},{name:"Max",id:"3202301029760"},{name:"Hulu",id:"3201601007625"},{name:"Apple TV",id:"3201807016597"},{name:"Plex",id:"3201512006963"},{name:"Spotify",id:"3201606009684"}],j9={kind:"art",bg:["#06121f","#06121f"],accent:"#fff",glow:["#2fd4ff","#ff3d9e"]};function K9(H){return String(H?.model_id||H?.model||"").split(" (")[0].trim().toUpperCase()}var f3=class extends t1{constructor(){super(...arguments);this.primaryRole="media";this.viewBox=l1;this.defaultName="Samsung S95B";this.roleSpecs={media:{domains:["media_player"],keys:["media_player"],anyOfDomain:!0,filter:e=>!this.deviceId||e.reg?.device_id===this.deviceId},remote:{domains:["remote"],anyOfDomain:!0,nearby:!0},picture_mode:{domains:["select"],keys:["picture_mode"],patterns:[/picture_mode$/]},channel:{domains:["sensor"],keys:["tv_channel"]},channel_name:{domains:["sensor"],keys:["tv_channel_name"]},st_media:{domains:["media_player"],platforms:["smartthings"],anyOfDomain:!0},power_sensor:{domains:["sensor"],deviceClasses:["power"],platforms:["smartthings"]}};this.showRemote=!1}static getConfigElement(){return document.createElement("samsung-s95b-card-editor")}static getStubConfig(e){return T1(e,Lt,t=>/s95b/.test(t.model)||/s95b/.test(t.modelId)||/s95b/.test(t.name))}getCardSize(){return 9}cardTitle(){let e=super.cardTitle();return this._config?.name?e:e.replace(/\s*\((?:[A-Z]{2}\d{2}[A-Z0-9]+)\)\s*$/,"")||e}demoFixture(){return it()}extraCandidates(e){if(!this.deviceId)return[];let t=e.devices?.[this.deviceId],C=K9(t),r=new Set((t?.connections??[]).filter(L=>L[0]==="mac").map(L=>L[1].toLowerCase())),i=new Set;for(let L of Object.values(e.entities??{})){if(!L.device_id||L.device_id===this.deviceId||!L.platform||!Lt.includes(L.platform))continue;let o=e.devices?.[L.device_id],a=(o?.connections??[]).filter(n=>n[0]==="mac").map(n=>n[1].toLowerCase());(C&&K9(o)===C||a.some(n=>r.has(n)))&&i.add(L.device_id)}return[...i].flatMap(L=>q1(e,L))}media(){return this.ent("media")}features(){return Number(this.media()?.attributes.supported_features??0)}on(){return this.pending("power",this.isOn())}isOn(){let e=this.st("media");return!!e&&!["off","unavailable","unknown","standby"].includes(e)}platform(){let e=this.eid("media");return e?this.h?.entities?.[e]?.platform:void 0}source(){return this.pending("source",this.attr("media","source")??this.ent("st_media")?.attributes.source)}volume(){let e=this.pending("vol",this.num("media","volume_level")??this.ent("st_media")?.attributes.volume_level);return e==null?void 0:Number(e)}muted(){return!!this.pending("mute",this.attr("media","is_volume_muted"))}scene(){let e=this.media()?.attributes??{},t=this.st("channel"),C=this.st("channel_name"),r=z1(e.app_id&&e.app_id!=="TV/HDMI"?e.app_id:void 0)??z1(e.app_name)??z1(this.source())??z1(this.pending("launched",void 0));if(!r&&C&&!t&&(r=z1(C)),r){let i=e.media_title&&e.media_title!==r.name?e.media_title:void 0,L=e.entity_picture;return{kind:"app",title:r.name,subtitle:i,bg:r.bg,accent:r.accent,image:L,glow:r.glow}}return t&&t!=="unknown"?{...j9,kind:"live",title:`${t}${C&&C!=="unknown"?` \xB7 ${C}`:""}`,subtitle:e.media_title}:e.media_content_type==="channel"&&e.media_title?{...j9,kind:"live",title:e.media_title}:j9}willUpdate(e){super.willUpdate(e);let t=this.isOn();this.lastOn===!1&&t&&this.setPending("boot",!0,1200),this.lastOn=t;let C=this.attr("media","source");t&&C&&C!==this.lastSource&&(this.lastSource!==void 0&&this.setPending("banner",!0,3500),this.lastSource=C);let r=`${this.attr("media","volume_level")}|${this.attr("media","is_volume_muted")}`;this.lastVol!==void 0&&r!==this.lastVol&&t&&this.setPending("osd",!0,2500),this.lastVol=r}statusText(){let e=this.media();if(!e||e.state==="unavailable")return"Unavailable";if(!this.on())return"Off";let t=this.scene(),C=t.kind==="app"||t.kind==="live"?t.title:I7(this.source())??"On",r=e.state==="playing"?"Playing":e.state==="paused"?"Paused":void 0;return[C,r].filter(Boolean).join(" \xB7 ")}alerts(){return this.on()||this.canTurnOn()?[]:[{icon:N1,tone:"info",text:'To power the TV on, add the Wake on LAN integration (the card then wakes the TV itself) or a "samsungtv.turn_on" automation. On the TV, enable Settings \u203A General \u203A Network \u203A Expert Settings \u203A Power On with Mobile.'}]}stats(){let e=this.num("power_sensor");return e!==void 0&&e>0?[{key:"p",label:"Power",value:this.fmt(e),unit:"W",entity:this.eid("power_sensor")}]:[]}view(){let e=this.on(),t=this.source(),C=this.pending("banner",!1),r=K9(this.deviceId?this.h?.devices?.[this.deviceId]:void 0),i=this._config?.model??(/s95bd/i.test(r)?"S95BD":"S95BA"),o=Number(this._config?.size??/^[A-Z]{2}(55|65)S95B/.exec(r)?.[1])===55?55:65;return{on:e,booting:!!this.pending("boot",!1),scene:this.scene(),volume:this.volume(),muted:this.muted(),showVolume:!!this.pending("osd",!1),banner:C?I7(t):void 0,camera:this._config?.show_camera??i==="S95BD",size:o,dark:this.dark}}renderStage(){return Ct(this.view(),this.uid)}canTurnOn(){return(this.features()&P1.TURN_ON)===P1.TURN_ON||!!this.wolMac()}wolMac(){return this._config?.mac?this._config.mac:this.h?.services?.wake_on_lan?(this.deviceId?this.h?.devices?.[this.deviceId]:void 0)?.connections?.find(t=>t[0]==="mac")?.[1]:void 0}togglePower(){let e=this.eid("media");if(e){if(this.on()){this.setPending("power",!1,2e4),this.call("media_player","turn_off",{entity_id:e});return}if(this.setPending("power",!0,2e4),(this.features()&P1.TURN_ON)===P1.TURN_ON)this.call("media_player","turn_on",{entity_id:e});else{let t=this.wolMac();t?this.call("wake_on_lan","send_magic_packet",{mac:t}):this.clearPending("power")}}}send(e){let t=this.eid("remote"),C=this.eid("media");t?this.call("remote","send_command",{entity_id:t,command:e}):C&&this.platform()==="samsungtv_smart"&&this.call("media_player","play_media",{entity_id:C,media_content_type:"send_key",media_content_id:e})}canSendKeys(){return!!this.eid("remote")||this.platform()==="samsungtv_smart"}selectSource(e){let t=this.eid("media");t&&(this.setPending("source",e,15e3),this.setPending("banner",!0,3500),this.call("media_player","select_source",{entity_id:t,source:e}))}apps(){if(this._config?.apps)return this._config.apps;if(this.platform()!=="samsungtv")return[];let e=this.attr("media","source_list")??[];return nr.filter(t=>!e.some(C=>z1(C)?.name===t.name))}launchApp(e){let t=this.eid("media");t&&(this.setPending("source",e.name,15e3),this.setPending("launched",e.name,12e3),this.call("media_player","play_media",{entity_id:t,media_content_type:"app",media_content_id:e.id}))}setVolume(e){let t=this.eid("media");t&&(this.setPending("vol",e/100),this.setPending("osd",!0,2500),this.call("media_player","volume_set",{entity_id:t,volume_level:e/100}))}stepVolume(e){let t=this.eid("media");t&&(this.setPending("osd",!0,2500),this.call("media_player",e?"volume_up":"volume_down",{entity_id:t}))}toggleMute(){let e=this.eid("media");if(!e)return;let t=!this.muted();this.setPending("mute",t),this.setPending("osd",!0,2500),this.call("media_player","volume_mute",{entity_id:e,is_volume_muted:t})}transportPlayer(){let e=this.eid("media"),t=this.features();if(e&&(t&(P1.PAUSE|P1.PLAY))!==0)return{id:e,f:t};let C=this.ent("st_media"),r=Number(C?.attributes.supported_features??0);if(C&&(r&(P1.PAUSE|P1.PLAY))!==0)return{id:C.entity_id,f:r}}transport(e){let t=this.transportPlayer();if(t)this.call("media_player",e,{entity_id:t.id});else if(e==="media_play_pause"&&this.canSendKeys()){let C=!!this.pending("keyPaused",!1);this.send(C?"KEY_PLAY":"KEY_PAUSE"),this.setPending("keyPaused",!C,1800*1e3)}}setPictureMode(e){let t=this.eid("picture_mode"),C=this.eid("media");t?this.call("select","select_option",{entity_id:t,option:e}):C&&this.platform()==="samsungtv_smart"&&this.call("samsungtv_smart","select_picture_mode",{entity_id:C,picture_mode:e})}setSoundMode(e){let t=(this.attr("media","sound_mode_list")?this.eid("media"):this.eid("st_media"))??this.eid("media");t&&this.call("media_player","select_sound_mode",{entity_id:t,sound_mode:e})}renderControls(){let e=this.on(),t=this.media()?.attributes??{},C=this.features(),r=t.source_list??this.ent("st_media")?.attributes.source_list??[],i=this.source(),L=this.apps(),o=this.volume(),a=this.ent("picture_mode")?.attributes.options??t.picture_mode_list??[],n=this.st("picture_mode")??t.picture_mode,M=t.sound_mode_list??this.ent("st_media")?.attributes.sound_mode_list??[],s=t.sound_mode??this.ent("st_media")?.attributes.sound_mode,d=this.transportPlayer(),l=d?.f??0,p=!!d||this.canSendKeys(),c=d?this.h?.states[d.id]?.state:void 0,v=c==="playing"?V9:c==="paused"?r9:i9,A=c==="playing"?"Pause":c==="paused"?"Play":"Play / pause",h=m=>{let u=this.media();return u&&this.h?.formatEntityAttributeValue?.(u,"source",m)||I7(m)||m};return f`
      ${r.length||L.length?f`<div class="sources" role="listbox" aria-label="Inputs and apps">
            ${r.map(m=>{let u=z1(m),g=e&&i===m;return f`<button class="chip ${g?"on":""}" role="option" aria-selected=${g} @click=${()=>this.selectSource(m)}>
                ${u?f`<span class="app-dot" style="background:${u.accent==="#ffffff"?u.bg[1]:u.accent}"></span>`:B(/hdmi/i.test(m)?A9:/tv/i.test(m)?p9:n7)}
                ${h(m)}
              </button>`})}
            ${L.map(m=>{let u=z1(m.id)??z1(m.name);return f`<button class="chip ${e&&i===m.name?"on":""}" @click=${()=>this.launchApp(m)}>
                ${u?f`<span class="app-dot" style="background:${u.accent==="#ffffff"?u.bg[1]:u.accent}"></span>`:B(n7)}
                ${m.name}
              </button>`})}
          </div>`:Z}
      ${(C&P1.VOLUME_SET)===P1.VOLUME_SET&&o!==void 0?f`<div class="vol">
            <button class="round ${this.muted()?"on":""}" title="Mute" @click=${()=>this.toggleMute()} ?disabled=${!e}>
              ${B(this.muted()?N2:S2)}
            </button>
            <aa-slider
              label="Volume"
              .min=${0}
              .max=${100}
              .step=${1}
              .value=${Math.round(o*100)}
              ?disabled=${!e}
              @value-changing=${()=>this.setPending("osd",!0,2500)}
              @value-changed=${m=>this.setVolume(m.detail.value)}
            ></aa-slider>
          </div>`:(C&P1.VOLUME_STEP)===P1.VOLUME_STEP?f`<div class="vol steps">
              <button class="round ${this.muted()?"on":""}" title="Mute" @click=${()=>this.toggleMute()}>${B(this.muted()?N2:S2)}</button>
              <button class="round" title="Volume down" @click=${()=>this.stepVolume(!1)}>${B(u9)}</button>
              <button class="round" title="Volume up" @click=${()=>this.stepVolume(!0)}>${B(v9)}</button>
            </div>`:Z}
      ${p?f`<div class="transport" role="group" aria-label="Playback">
            ${(l&P1.PREVIOUS)===P1.PREVIOUS?f`<button class="round" title="Previous" aria-label="Previous" ?disabled=${!e} @click=${()=>this.transport("media_previous_track")}>${B(M9)}</button>`:Z}
            <button class="round" title=${A} aria-label=${A} ?disabled=${!e} @click=${()=>this.transport("media_play_pause")}>${B(v)}</button>
            ${(l&P1.NEXT)===P1.NEXT?f`<button class="round" title="Next" aria-label="Next" ?disabled=${!e} @click=${()=>this.transport("media_next_track")}>${B(n9)}</button>`:Z}
          </div>`:Z}
      <div class="chips">
        ${this.canSendKeys()?f`<button class="chip ${this.showRemote?"on":""}" @click=${()=>{this.showRemote=!this.showRemote,this.requestUpdate()}}>${B(L9)} Remote</button>`:Z}
        ${a.length?f`<select class="chip" title="Picture mode" .value=${n??""} @change=${m=>this.setPictureMode(m.target.value)}>
              ${a.map(m=>f`<option value=${m} ?selected=${m===n}>Picture: ${m}</option>`)}
            </select>`:Z}
        ${M.length?f`<select class="chip" title="Sound mode" .value=${s??""} @change=${m=>this.setSoundMode(m.target.value)}>
              ${M.map(m=>f`<option value=${m} ?selected=${m===s}>Sound: ${m}</option>`)}
            </select>`:Z}
      </div>
      ${this.showRemote&&this.canSendKeys()?this.renderRemote():Z}
    `}renderRemote(){let e=t=>()=>this.send(t);return f`<div class="remote">
      <div class="side">
        <button class="round" title="Back" @click=${e("KEY_RETURN")}>${B(Q0)}</button>
        <button class="round" title="Home" @click=${e("KEY_HOME")}>${B(e9)}</button>
        <button class="round" title="Menu" @click=${e("KEY_MENU")}>${B(C9)}</button>
      </div>
      <div class="dpad">
        <button class="u" title="Up" @click=${e("KEY_UP")}>${B(s7)}</button>
        <button class="l" title="Left" @click=${e("KEY_LEFT")}>${B(U4)}</button>
        <button class="ok" title="OK" @click=${e("KEY_ENTER")}>OK</button>
        <button class="r" title="Right" @click=${e("KEY_RIGHT")}>${B(q4)}</button>
        <button class="d" title="Down" @click=${e("KEY_DOWN")}>${B(M7)}</button>
      </div>
      <div class="side">
        <div class="rocker">
          <button title="Channel up" @click=${e("KEY_CHUP")}>${B(s7)}</button>
          <span>CH</span>
          <button title="Channel down" @click=${e("KEY_CHDOWN")}>${B(M7)}</button>
        </div>
        <button class="round" title="Info" @click=${e("KEY_INFO")}>${B(X0)}</button>
        <button class="round" title="Tools" @click=${e("KEY_TOOLS")}>${B(j4)}</button>
      </div>
    </div>`}};f3.styles=[V1,G`${O1(Ht)}`,G`
      :host {
        --aa-accent: #4c7dff;
      }
      .sources {
        display: flex;
        gap: 8px;
        overflow-x: auto;
        scrollbar-width: none;
        padding-bottom: 2px;
        mask-image: linear-gradient(90deg, #000 92%, transparent);
      }
      .sources::-webkit-scrollbar {
        display: none;
      }
      .app-dot {
        width: 10px;
        height: 10px;
        border-radius: 3px;
        flex: none;
      }
      .vol {
        display: grid;
        grid-template-columns: 44px 1fr;
        gap: 10px;
        align-items: center;
      }
      .vol.steps {
        grid-template-columns: 44px 44px 44px 1fr;
      }
      .round {
        width: 44px;
        height: 42px;
        border-radius: 13px;
        border: none;
        cursor: pointer;
        display: grid;
        place-items: center;
        background: var(--aa-surface-strong);
        color: var(--aa-fg);
      }
      .round:active {
        transform: scale(0.95);
      }
      .round:disabled {
        opacity: 0.4;
        cursor: default;
        transform: none;
      }
      .round.on {
        background: color-mix(in srgb, var(--aa-accent) 22%, transparent);
        color: var(--aa-accent);
      }
      .round svg {
        width: 22px;
        height: 22px;
      }
      .transport {
        display: flex;
        justify-content: center;
        gap: 14px;
      }
      .remote {
        display: grid;
        grid-template-columns: 1fr auto 1fr;
        align-items: center;
        gap: 14px;
        padding: 6px 0 2px;
      }
      .remote .side {
        display: grid;
        gap: 10px;
        justify-items: center;
      }
      .dpad {
        position: relative;
        width: 150px;
        height: 150px;
        border-radius: 50%;
        background: radial-gradient(circle at 50% 35%, color-mix(in srgb, var(--aa-fg) 9%, transparent), var(--aa-surface));
        box-shadow: inset 0 0 0 1px var(--aa-hairline);
      }
      .dpad button {
        position: absolute;
        border: none;
        background: none;
        color: var(--aa-fg);
        cursor: pointer;
        display: grid;
        place-items: center;
        border-radius: 50%;
      }
      .dpad button:active {
        background: color-mix(in srgb, var(--aa-accent) 20%, transparent);
      }
      .dpad .u {
        top: 6px;
        left: 50px;
        width: 50px;
        height: 42px;
      }
      .dpad .d {
        bottom: 6px;
        left: 50px;
        width: 50px;
        height: 42px;
      }
      .dpad .l {
        left: 6px;
        top: 50px;
        width: 42px;
        height: 50px;
      }
      .dpad .r {
        right: 6px;
        top: 50px;
        width: 42px;
        height: 50px;
      }
      .dpad .ok {
        left: 47px;
        top: 47px;
        width: 56px;
        height: 56px;
        background: var(--card-background-color, #fff);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.18);
        font-weight: 700;
        font-size: 0.8rem;
      }
      .dpad svg {
        width: 24px;
        height: 24px;
      }
      .rocker {
        display: grid;
        border-radius: 22px;
        background: var(--aa-surface-strong);
        overflow: hidden;
      }
      .rocker button {
        width: 44px;
        height: 40px;
        border: none;
        background: none;
        color: var(--aa-fg);
        cursor: pointer;
        display: grid;
        place-items: center;
      }
      .rocker span {
        text-align: center;
        font-size: 0.65rem;
        color: var(--aa-fg2);
        letter-spacing: 0.5px;
      }
      .rocker svg {
        width: 20px;
        height: 20px;
      }
      select.chip {
        appearance: none;
        -webkit-appearance: none;
        padding-right: 28px;
        background-image: linear-gradient(45deg, transparent 50%, var(--aa-fg2) 50%), linear-gradient(135deg, var(--aa-fg2) 50%, transparent 50%);
        background-position: calc(100% - 15px) 16px, calc(100% - 10px) 16px;
        background-size: 5px 5px;
        background-repeat: no-repeat;
        background-color: var(--aa-surface);
      }
    `];var ot={w:3e3,h:3e3},Mr=1474,sr=1646.1,dr=937.9/63.5,lr=-.7,pr=-.31,O5=[440,320],mr=1.8,at=258,nt=162,g3=63.5,cr=61.1,Ar={r:64.3,a0:66.5,a1:113.5},N7=71,mt={r:27.64,half:18.25,bevel:1.46},ur={x:0,y:-46.4},vr={x:0,y:-19.9},hr=[{x:-42.2,y0:-8.37,y1:.23},{x:-39.1,y0:-10.45,y1:2.4},{x:-36,y0:-10.5,y1:2.36},{x:-32.9,y0:-8.4,y1:.2}],Y1={x:7.2,y0:5.6,y1:36.9,tip0:8.3,tip1:34.2,tipX:6.2,spine:2,row0:10.35,pitch:5,rowH:2.9},p1={x:-3.1,y:17.4},Y9=55.6,Mt=3.05,st=51.45,dt=2.15,x3=59.2,fr="Helvetica, Arial, 'Liberation Sans', sans-serif",xr="'Arial Narrow', 'Helvetica Neue Condensed', 'Roboto Condensed', 'Liberation Sans Narrow', Arial, sans-serif",gr="'Arial Rounded MT Bold', 'Helvetica Rounded', 'Nunito', Arial, sans-serif",lt=H=>H*Math.PI/180,$2=(H,V)=>`${(H*Math.cos(lt(V))).toFixed(3)} ${(H*Math.sin(lt(V))).toFixed(3)}`;function X9(H,V,e){let t=e>V?1:0,C=Math.abs(e-V)>180?1:0;return`M${$2(H,V)} A${H} ${H} 0 ${C} ${t} ${$2(H,e)}`}function Zr(){let{r:H,a0:V,a1:e}=Ar;return`M${$2(g3,e)} A${g3} ${g3} 0 1 1 ${$2(g3,V)} L${$2(H,V+.6)} A${H} ${H} 0 0 1 ${$2(H,e-.6)} Z`}function yr(){let{r:H,half:V}=mt,e=Math.sqrt(H*H-V*V),t=Math.sqrt((g3-.6)**2-V*V);return`M${-V} ${t.toFixed(3)} V${e.toFixed(3)} A${H} ${H} 0 1 1 ${V} ${e.toFixed(3)} V${t.toFixed(3)}`}function K2(H,V,e,t,C){let r=`${H}-tp-${V}`,i=t.r,L=Math.abs(t.a1-t.a0)*Math.PI*i/180,o=t.cap/.716,a=(n,M,s,d)=>x`<text transform=${`translate(${n} ${M})`}
      font-family=${t.font} font-weight=${t.weight} font-size=${o.toFixed(3)} fill=${s} fill-opacity=${d}>
      <textPath href=${`#${r}`} textLength=${L.toFixed(2)} lengthAdjust="spacingAndGlyphs">${e}</textPath></text>`;return x`<path id=${r} d=${X9(i,t.a0,t.a1)} fill="none" />
    ${a(.13,.13,C.embossShadow,C.embossShadowOp)}
    ${a(-.09,-.09,"#ffffff",C.embossLightOp)}
    ${a(0,0,C.emboss,1)}`}function pt(H,V,e,t,C){let r=t===V?-1:1,i=t,L=t-r*(1.5/H*(180/Math.PI)),o=t===V?X9(H,L,e):X9(H,V,L),a=$2(H,i),n=$2(H+.75,L),M=$2(H-.75,L),s=(d,l,p,c)=>x`<g transform=${`translate(${d} ${l})`} opacity=${c}>
      <path d=${o} fill="none" stroke=${p} stroke-width="0.42" />
      <path d=${`M${a} L${n} L${M} Z`} fill=${p} />
    </g>`;return x`${s(.12,.12,C.embossShadow,C.embossShadowOp)}${s(-.08,-.08,"#ffffff",C.embossLightOp)}${s(0,0,C.emboss,1)}`}function Sr(H){return H?{face0:"#ecece8",face1:"#dfdfda",face2:"#cbcbc5",emboss:"#e4e4df",embossShadow:"#000000",embossShadowOp:.3,embossLightOp:.55,cage:"#f2f2ef",cageSlope:"#d6d6d0",flange:"#d9d9d4",shadowOp:.55,bloom:1}:{face0:"#f8f8f5",face1:"#efefeb",face2:"#dededa",emboss:"#f2f2ee",embossShadow:"#000000",embossShadowOp:.22,embossLightOp:.95,cage:"#fcfcfa",cageSlope:"#e3e3de",flange:"#ebebe7",shadowOp:.26,bloom:.62}}function br(H){return x`${hr.map(({x:V,y0:e,y1:t})=>x`<g>
      <rect x=${V-2/2-.12} y=${e-.12} width=${2+.24} height=${t-e+.24} rx=${2/2+.12} fill="#000" opacity="0.08" />
      <rect x=${V-2/2} y=${e} width=${2} height=${t-e} rx=${2/2} fill="#2b2521" />
      <rect x=${V-2/2} y=${e} width=${2} height=${t-e} rx=${2/2} fill=${`url(#${H}-slot)`} />
      <path d=${`M${V+2/2-.05} ${e+1} V${t-1}`} stroke="#fff" stroke-opacity="0.55" stroke-width="0.22" />
    </g>`)}`}function _r(H,V){let e=p=>`url(#${H}-${p})`,{x:t,y0:C,y1:r,tip0:i,tip1:L,tipX:o,spine:a,row0:n,pitch:M,rowH:s}=Y1,d=[0,1,2,3,4].map(p=>n+p*M),l=.95;return x`
    <!-- soft shadow the guard throws across the face, away from the light -->
    <rect x=${-t+2.6} y=${C+1.4} width=${2*t} height=${r-C} rx="1.2" fill="#000" opacity=${V.shadowOp*.55} filter=${e("soft")} />
    <!-- footprint: the dark line where the guard stands on the face -->
    <rect x=${-t-.15} y=${C-.15} width=${2*t+.3} height=${r-C+.3} rx="0.9" fill="#3b3e3b" opacity="0.75" />
    <!-- looking down into the guard: dark round the walls, the circuit board's grey-green further in -->
    <rect x=${-t} y=${C} width=${2*t} height=${r-C} rx="0.8" fill="#1d2319" />
    ${d.map(p=>x`<rect x=${-t+.2} y=${p} width=${t-a-.2} height=${s} fill=${e("winL")} />
        <rect x=${a} y=${p} width=${t-a-.2} height=${s} fill=${e("winR")} />`)}
    <!-- thermistor: orange-red glass bead on two white leads, seen through the second and third windows -->
    <g clip-path=${e("winClip")}>
      <path d=${`M${p1.x-.25} ${p1.y+.8} C${p1.x-.45} ${p1.y+3.5} ${p1.x-.9} ${p1.y+5} ${p1.x-.55} ${p1.y+7.5}`}
        fill="none" stroke="#efeeea" stroke-opacity=${l} stroke-width="0.5" />
      <path d=${`M${p1.x+.25} ${p1.y+.8} C${p1.x+.5} ${p1.y+3.2} ${p1.x+.1} ${p1.y+5.2} ${p1.x+.45} ${p1.y+7.5}`}
        fill="none" stroke="#e2e1dc" stroke-opacity=${l} stroke-width="0.5" />
      <ellipse cx=${p1.x} cy=${p1.y} rx="0.78" ry="1.2" fill=${e("bead")} />
      <ellipse cx=${p1.x-.25} cy=${p1.y-.45} rx="0.22" ry="0.32" fill="#fff" opacity="0.7" />
    </g>
    <!-- the tip: a ladder of bars on a central spine, with sloped ends -->
    <path d=${`M${-t} ${C+.8} Q${-t} ${C} ${-t+.8} ${C} H${t-.8} Q${t} ${C} ${t} ${C+.8} V${i} H${-t} Z`} fill=${e("slopeTop")} />
    <path d=${`M${-t} ${L} H${t} V${r-.8} Q${t} ${r} ${t-.8} ${r} H${-t+.8} Q${-t} ${r} ${-t} ${r-.8} Z`} fill=${e("slopeBot")} />
    <!-- slots through the sloped ends -->
    <rect x="-2.9" y=${C+.4} width="5.7" height=${i-C-.3} rx="0.35" fill="#262826" />
    <rect x="-2.6" y=${C+1.6} width="5.1" height=${i-C-1.5} rx="0.25" fill="#7d8580" opacity="0.6" />
    <rect x="-2.7" y=${L+.8} width="5.3" height=${r-L-1.1} rx="0.35" fill="#262826" />
    <rect x="-2.4" y=${L+.8} width="4.7" height="0.9" rx="0.25" fill="#9aa19c" opacity="0.55" />
    <rect x=${-a} y=${i} width=${2*a} height=${L-i} fill=${e("tip")} />
    ${[0,1,2,3,4,5].map(p=>{let c=p===0?i:d[p-1]+s,v=p===5?L:d[p];return x`<rect x=${-o} y=${c} width=${2*o} height=${v-c} fill=${e("tip")} />
        <rect x=${-t} y=${c+.25} width=${t-o} height=${Math.max(0,v-c-.5)} fill=${V.cageSlope} />
        <rect x=${o} y=${c+.25} width=${t-o} height=${Math.max(0,v-c-.5)} fill=${V.cageSlope} opacity="0.8" />
        <rect x=${-o} y=${v-.32} width=${2*o} height="0.32" fill="#000" opacity="0.1" />`})}
    <!-- light catching the left edge of the spine and the bars -->
    <path d=${`M${-a+.15} ${i} V${L}`} stroke="#fff" stroke-width="0.3" />
    <path d=${`M${a-.1} ${i} V${L}`} stroke="#000" stroke-opacity="0.08" stroke-width="0.3" />
    <path d=${`M${-t+.1} ${C+.8} V${r-.8}`} stroke="#fff" stroke-opacity="0.65" stroke-width="0.25" />
  `}function wr(H,V,e){let t=i=>`url(#${H}-${i})`,{x:C,y:r}=ur;return x`<g transform=${`translate(${C} ${r})`}>
    <!-- the button stands 1.2 mm proud: a small shadow below-right -->
    <circle cx="0.35" cy="0.4" r="4.25" fill="#000" opacity=${V.shadowOp*.45} filter=${t("soft2")} />
    <circle r="4.12" fill="#5f5b57" />
    <circle r="3.92" fill=${t("dome")} />
    <circle r="3.45" fill="none" stroke="#4a4744" stroke-opacity="0.65" stroke-width="0.16" />
    <circle r="2.75" fill=${t("redCore")} />
    <!-- red LED under the lens -->
    ${e.red==="off"?Z:x`<g class=${`kd-led kd-red ${e.red}`} opacity=${e.red==="rapid"?1:0} style=${e.red==="standby"?`animation-duration:${e.period.toFixed(1)}s;animation-delay:${(-e.phase).toFixed(2)}s`:""}>
          <circle r=${e.trace?0:9.5} fill=${t("redBloom")} opacity=${V.bloom} />
          <circle r="2.6" fill=${t("redOn")} />
        </g>`}
    <!-- glints on the clear dome -->
    <path d="M-2.9 -1.6 A3.3 3.3 0 0 1 -0.6 -3.3" fill="none" stroke="#fff" stroke-opacity="0.9" stroke-width="0.55" stroke-linecap="round" />
    <ellipse cx="-1.1" cy="-1.5" rx="0.55" ry="0.35" fill="#fff" opacity="0.55" transform="rotate(-35 -1.1 -1.5)" />
    <path d="M1.4 3.2 A3.5 3.5 0 0 0 3.2 1.4" fill="none" stroke="#fff" stroke-opacity="0.35" stroke-width="0.3" stroke-linecap="round" />
    ${e.cueTest&&!e.trace?x`<circle class="kd-cue" r="6.2" fill="none" style="stroke: var(--aa-accent, #43a047)" stroke-width="0.7" />`:Z}
  </g>`}function kr(H,V,e){let t=i=>`url(#${H}-${i})`,{x:C,y:r}=vr;return x`<g transform=${`translate(${C} ${r})`}>
    <circle r="4.12" fill="#55524f" />
    <circle r="3.92" fill=${t("flushLens")} />
    <circle r="2.95" fill="none" stroke="#b9bbb9" stroke-opacity="0.55" stroke-width="0.22" />
    <circle r="2.7" fill=${t("greenCore")} />
    ${e.ac?x`<g class="kd-led kd-green">
          <circle r=${e.trace?0:8.5} fill=${t("greenBloom")} opacity=${V.bloom} />
          <circle r="2.65" fill=${t("greenOn")} />
        </g>`:Z}
    <path d="M-2.6 -2.2 A3.4 3.4 0 0 1 -0.4 -3.35" fill="none" stroke="#fff" stroke-opacity="0.75" stroke-width="0.4" stroke-linecap="round" />
  </g>`}function $r(H,V){let e={font:fr,weight:400},t={font:xr,weight:700};return x`
    ${K2(H,"paint","DO NOT PAINT",{r:Y9,a0:178.2,a1:209.6,cap:3,...e},V)}
    ${K2(H,"imp","IMPORTANT:",{r:Y9,a0:211.4,a1:234.3,cap:Mt,...e},V)}
    ${K2(H,"see","SEE OWNER\u2019S MANUAL FOR COMPLETE OPERATING INSTRUCTIONS, ADDITIONAL MARKINGS ON BACK, DISCONNECT POWER.",{r:Y9,a0:239.8,a1:416.1,cap:Mt,...t},V)}
    ${K2(H,"hush","PUSH TO HUSH",{r:st,a0:236.4,a1:260,cap:dt,...t},V)}
    ${K2(H,"hold","PUSH AND HOLD TO TEST",{r:st,a0:277.8,a1:317.8,cap:dt,...t},V)}
    <!-- read from below, these run anticlockwise with their tops toward the centre -->
    ${K2(H,"off","OFF",{r:x3,a0:163.6,a1:156.1,cap:3,...e},V)}
    ${K2(H,"twist","TWIST",{r:x3,a0:152.8,a1:141.1,cap:3,...e},V)}
    ${K2(H,"on","ON",{r:x3,a0:137.5,a1:131.4,cap:3,...e},V)}
    ${pt(x3-1.5,165.7,172.1,172.1,V)}
    ${pt(x3-1.5,123.6,130,123.6,V)}
    <!-- TEST WEEKLY, straight, under the button -->
    ${[[.12,.12,V.embossShadow,V.embossShadowOp],[-.08,-.08,"#ffffff",V.embossLightOp],[0,0,V.emboss,1]].map(([C,r,i,L])=>x`<text x=${Number(C)} y=${-38.24+Number(r)} text-anchor="middle" font-family=${gr} font-weight="700"
        font-size=${(2.03/.716).toFixed(3)} textLength="19.1" lengthAdjust="spacingAndGlyphs" fill=${String(i)} fill-opacity=${Number(L)}>TEST WEEKLY</text>`)}`}var Or=[{cx:70,cy:70,rx:190,ry:92,dur:9.5,delay:0},{cx:250,cy:250,rx:220,ry:105,dur:11,delay:-3.1},{cx:380,cy:120,rx:170,ry:80,dur:8.2,delay:-5.6},{cx:150,cy:190,rx:240,ry:120,dur:12.5,delay:-8.4},{cx:320,cy:30,rx:200,ry:70,dur:10.2,delay:-1.7},{cx:20,cy:290,rx:200,ry:80,dur:9,delay:-6.9}];function Tr(H,V){return x`<g class="kd-haze" opacity=${Math.min(1,V).toFixed(3)} style="transition: opacity 3s ease">
    ${Or.map(e=>x`<ellipse class="kd-puff" cx=${e.cx} cy=${e.cy} rx=${e.rx} ry=${e.ry} fill=${`url(#${H}-haze)`}
        style=${`--a:${-320-e.cx}px;--b:${O5[0]+320-e.cx}px;animation-duration:${e.dur}s;animation-delay:${e.delay}s`} />`)}
  </g>`}function ct(H,V){let e=o=>`${V}-${o}`,t=o=>`url(#${e(o)})`,C=Sr(H.dark),r=Zr(),i=x`
    <!-- FACE -->
    <path d=${r} fill=${t("face")} />
    <!-- the rounded edge: catches the light along the upper left, falls into shade at the lower right -->
    <path d=${r} fill="none" stroke=${t("rim")} stroke-width="2.4" transform="scale(0.9811)" />
    <path d=${r} fill="none" stroke="#000" stroke-opacity="0.22" stroke-width="0.35" />
    <circle r=${cr+.2} fill="none" stroke="#fff" stroke-opacity="0.5" stroke-width="0.3" />
    <!-- keyhole panel: very slightly raised, its 1.5 mm bevel lit on the left -->
    <path d=${yr()} fill="none" stroke=${t("bevel")} stroke-width=${mt.bevel} />
    ${$r(V,C)}
    ${br(V)}
    ${kr(V,C,H)}
    ${wr(V,C,H)}
    ${_r(V,C)}
  `,L=x`
    <defs>
      <radialGradient id=${e("face")} gradientUnits="userSpaceOnUse" cx="-22" cy="-26" r="98">
        <stop offset="0" stop-color=${C.face0} />
        <stop offset="0.62" stop-color=${C.face1} />
        <stop offset="1" stop-color=${C.face2} />
      </radialGradient>
      <linearGradient id=${e("rim")} gradientUnits="userSpaceOnUse" x1="-48" y1="-48" x2="48" y2="48">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0.95" />
        <stop offset="0.42" stop-color="#ffffff" stop-opacity="0.35" />
        <stop offset="0.6" stop-color="#000000" stop-opacity="0.04" />
        <stop offset="1" stop-color="#000000" stop-opacity="0.2" />
      </linearGradient>
      <linearGradient id=${e("bevel")} gradientUnits="userSpaceOnUse" x1="-29" y1="-6" x2="29" y2="6">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0.95" />
        <stop offset="0.3" stop-color="#ffffff" stop-opacity="0.7" />
        <stop offset="0.5" stop-color="#ffffff" stop-opacity="0.05" />
        <stop offset="0.68" stop-color="#000000" stop-opacity="0.07" />
        <stop offset="1" stop-color="#000000" stop-opacity="0.13" />
      </linearGradient>
      <radialGradient id=${e("flange")} gradientUnits="userSpaceOnUse" cx="0" cy="0" r=${N7}>
        <stop offset="0.88" stop-color="#9c9c97" />
        <stop offset="0.915" stop-color=${C.flange} stop-opacity="1" />
        <stop offset="0.965" stop-color=${C.flange} />
        <stop offset="0.99" stop-color="#ffffff" />
        <stop offset="1" stop-color="#c9c9c3" />
      </radialGradient>
      <linearGradient id=${e("lip")} gradientUnits="userSpaceOnUse" x1="-52" y1="-52" x2="52" y2="52">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0.9" />
        <stop offset="0.5" stop-color="#ffffff" stop-opacity="0.15" />
        <stop offset="1" stop-color="#000000" stop-opacity="0.18" />
      </linearGradient>
      <radialGradient id=${e("bodyShadow")} gradientUnits="userSpaceOnUse" cx="2.6" cy="3.4" r="69">
        <stop offset="0.86" stop-color="#000" stop-opacity=${C.shadowOp*1.1} />
        <stop offset="0.93" stop-color="#000" stop-opacity=${C.shadowOp*.35} />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${e("ceiling")} gradientUnits="userSpaceOnUse" cx="3" cy="5" r="96">
        <stop offset="0.66" stop-color="#000" stop-opacity=${C.shadowOp*.6} />
        <stop offset="0.8" stop-color="#000" stop-opacity=${C.shadowOp*.18} />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
      <linearGradient id=${e("slopeTop")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color=${C.cageSlope} />
        <stop offset="1" stop-color=${C.cage} />
      </linearGradient>
      <linearGradient id=${e("slopeBot")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color=${C.cage} />
        <stop offset="1" stop-color="#c8c9c4" />
      </linearGradient>
      <linearGradient id=${e("tip")} gradientUnits="userSpaceOnUse" x1=${-Y1.x} y1="0" x2=${Y1.x} y2="0">
        <stop offset="0" stop-color="#ffffff" />
        <stop offset="0.6" stop-color=${C.cage} />
        <stop offset="1" stop-color=${C.cageSlope} />
      </linearGradient>
      <linearGradient id=${e("winL")} gradientUnits="userSpaceOnUse" x1=${-Y1.x} y1="0" x2=${-Y1.spine} y2="0">
        <stop offset="0" stop-color="#121710" />
        <stop offset="0.24" stop-color="#1f271d" />
        <stop offset="0.36" stop-color="#5f6c65" />
        <stop offset="1" stop-color="#8e9b95" />
      </linearGradient>
      <linearGradient id=${e("winR")} gradientUnits="userSpaceOnUse" x1=${Y1.spine} y1="0" x2=${Y1.x} y2="0">
        <stop offset="0" stop-color="#9aa6a1" />
        <stop offset="0.66" stop-color="#7e8b85" />
        <stop offset="0.76" stop-color="#26301f" />
        <stop offset="1" stop-color="#141a12" />
      </linearGradient>
      <radialGradient id=${e("bead")} cx="0.4" cy="0.35" r="0.7">
        <stop offset="0" stop-color="#e8875f" />
        <stop offset="0.45" stop-color="#bf5238" />
        <stop offset="1" stop-color="#6d2414" />
      </radialGradient>
      <clipPath id=${e("winClip")}>
        ${[0,1,2,3,4].map(o=>x`<rect x=${-Y1.x} y=${Y1.row0+o*Y1.pitch} width=${2*Y1.x} height=${Y1.rowH} />`)}
      </clipPath>
      <linearGradient id=${e("slot")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#000" stop-opacity="0.45" />
        <stop offset="0.35" stop-color="#000" stop-opacity="0" />
        <stop offset="1" stop-color="#6b5f55" stop-opacity="0.35" />
      </linearGradient>
      <radialGradient id=${e("dome")} cx="0.36" cy="0.32" r="0.75">
        <stop offset="0" stop-color="#ffffff" />
        <stop offset="0.45" stop-color="#e3e6e4" />
        <stop offset="0.8" stop-color="#a6aba8" />
        <stop offset="1" stop-color="#6c706d" />
      </radialGradient>
      <radialGradient id=${e("flushLens")} cx="0.4" cy="0.36" r="0.72">
        <stop offset="0" stop-color="#8d928f" />
        <stop offset="0.7" stop-color="#5d625f" />
        <stop offset="1" stop-color="#3f4341" />
      </radialGradient>
      <radialGradient id=${e("redCore")} cx="0.45" cy="0.42" r="0.6">
        <stop offset="0" stop-color="#5e1c22" />
        <stop offset="0.65" stop-color="#3a1317" />
        <stop offset="1" stop-color="#4a3a3b" />
      </radialGradient>
      <radialGradient id=${e("redOn")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#fff1e6" />
        <stop offset="0.22" stop-color="#ff6a4a" />
        <stop offset="0.65" stop-color="#ff2414" />
        <stop offset="1" stop-color="#d0140c" stop-opacity="0.85" />
      </radialGradient>
      <radialGradient id=${e("redBloom")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#ff3a26" stop-opacity="0.75" />
        <stop offset="0.3" stop-color="#ff2a18" stop-opacity="0.28" />
        <stop offset="0.65" stop-color="#ff2010" stop-opacity="0.07" />
        <stop offset="1" stop-color="#ff2010" stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${e("greenCore")} cx="0.45" cy="0.42" r="0.6">
        <stop offset="0" stop-color="#0f2e19" />
        <stop offset="1" stop-color="#03130a" />
      </radialGradient>
      <radialGradient id=${e("greenOn")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#f6ffd8" />
        <stop offset="0.3" stop-color="#d4ea62" />
        <stop offset="0.75" stop-color="#a6d23e" />
        <stop offset="1" stop-color="#7fae2c" stop-opacity="0.9" />
      </radialGradient>
      <radialGradient id=${e("greenBloom")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#c2e852" stop-opacity="0.6" />
        <stop offset="0.35" stop-color="#b5e04a" stop-opacity="0.2" />
        <stop offset="1" stop-color="#b5e04a" stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${e("haze")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color=${H.dark?"#ffb27a":"#c98a5e"} stop-opacity=${H.dark?.2:.17} />
        <stop offset="0.45" stop-color=${H.dark?"#ffa266":"#c4835a"} stop-opacity=${H.dark?.1:.085} />
        <stop offset="1" stop-color=${H.dark?"#ff9a5c":"#c07e56"} stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${e("warm")} gradientUnits="userSpaceOnUse" cx=${at-120} cy=${nt} r="330">
        <stop offset="0" stop-color="#ff9a52" stop-opacity="0.22" />
        <stop offset="1" stop-color="#ff9a52" stop-opacity="0" />
      </radialGradient>
      <filter id=${e("soft")} x="-30%" y="-20%" width="160%" height="140%"><feGaussianBlur stdDeviation="1.3" /></filter>
      <filter id=${e("soft2")} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.35" /></filter>
    </defs>`;return H.trace?f`<svg viewBox=${`0 0 ${ot.w} ${ot.h}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label="Kidde HD135F heat alarm">
      ${L}
      <g transform=${`translate(${Mr} ${sr}) scale(${dr}) rotate(${lr}) translate(${pr} 0)`}>${i}</g>
    </svg>`:f`<svg viewBox=${`0 0 ${O5[0]} ${O5[1]}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label="Kidde HD135F heat alarm on the ceiling">
    ${L}
    <!-- warm cast over the ceiling while hot gas flows along it -->
    <rect x="0" y="0" width=${O5[0]} height=${O5[1]} fill=${t("warm")} opacity=${Math.min(1,H.heat).toFixed(3)}
      style="transition: opacity 2.5s ease" />
    <g transform=${`translate(${at} ${nt}) scale(${mr})`}>
      <!-- light the unit blocks from the ceiling around it -->
      <circle cx="3" cy="5" r="96" fill=${t("ceiling")} />
      <!-- TRIM RING flange at the ceiling, in the shade of the body near its edge -->
      <circle r=${N7} fill=${t("flange")} />
      <circle r=${N7-.75} fill="none" stroke=${t("lip")} stroke-width="1.3" />
      <circle r=${N7} fill="none" stroke="#000" stroke-opacity="0.18" stroke-width="0.3" />
      <circle r="69" fill=${t("bodyShadow")} />
      ${i}
    </g>
    ${H.heat>.01?Tr(V,H.heat):Z}
  </svg>`}var At=`
  .kd-red { opacity: 0; }
  .kd-red.rapid { opacity: 1; animation: kd-rapid 1s linear infinite; }
  .kd-red.standby { animation: kd-standby 35s linear infinite; }
  .kd-red.off { opacity: 0; animation: none; }
  /* About one flash a second: on ~0.18 s, off with the brief decay of the diffuser. */
  @keyframes kd-rapid { 0%, 17% { opacity: 1; } 22%, 100% { opacity: 0; } }
  /* One short flash (about 0.12 s) every 30\u201340 s; the card sets each unit's own period. */
  @keyframes kd-standby { 0%, 0.35% { opacity: 1; } 0.6%, 100% { opacity: 0; } }
  .kd-cue { animation: kd-cue 2.2s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
  .kd-puff { animation: kd-drift 10s linear infinite; }
  @keyframes kd-drift {
    from { transform: translate(var(--a), 0); }
    50% { transform: translate(calc((var(--a) + var(--b)) / 2), 6px); }
    to { transform: translate(var(--b), 0); }
  }
  @keyframes kd-cue { 0%, 100% { opacity: 0.25; } 50% { opacity: 0.85; } }
`;var Pr=135;function ut(){let H="demo_kidde_zen17",V="demo_garage_zse44",e="garage_heat_alarm",t="garage_sensor",C=`binary_sensor.${e}_overheat_detected`,r=`sensor.${t}_air_temperature`,i=0,L="idle",o=0,a=30,n=130,M=!1,s=NaN,d="";return{platform:"zwave_js",device:K(H,"Zooz","ZEN17","Garage Heat Alarm",{model_id:"ZEN17",sw_version:"1.30",hw_version:"2",area_id:"garage"}),extraDevices:[K(V,"Zooz","ZSE44","Garage Sensor",{model_id:"ZSE44",sw_version:"1.20",area_id:"garage"})],entities:[{entity_id:C,state:"off",attributes:{friendly_name:"Garage Heat Alarm Overheat detected",device_class:"heat"},reg:{entity_category:"diagnostic"}},{entity_id:`switch.${e}`,state:"off",attributes:{friendly_name:"Garage Heat Alarm"}},{entity_id:`switch.${e}_2`,state:"off",attributes:{friendly_name:"Garage Heat Alarm (2)"}},{entity_id:`sensor.${e}_node_status`,state:"alive",attributes:{friendly_name:"Garage Heat Alarm Node status",device_class:"enum",options:["alive","asleep","awake","dead","unknown"]},reg:{translation_key:"node_status",entity_category:"diagnostic"}},{entity_id:`button.${e}_ping`,state:"unknown",attributes:{friendly_name:"Garage Heat Alarm Ping"},reg:{translation_key:"ping",entity_category:"diagnostic"}},{entity_id:r,state:"68.9",attributes:{friendly_name:"Garage Sensor Air temperature",device_class:"temperature",unit_of_measurement:"\xB0F",state_class:"measurement"},reg:{device_id:V}},{entity_id:`sensor.${t}_humidity`,state:"47",attributes:{friendly_name:"Garage Sensor Humidity",device_class:"humidity",unit_of_measurement:"%",state_class:"measurement"},reg:{device_id:V}},{entity_id:`sensor.${t}_battery_level`,state:"92",attributes:{friendly_name:"Garage Sensor Battery level",device_class:"battery",unit_of_measurement:"%",state_class:"measurement"},reg:{device_id:V,entity_category:"diagnostic"}}],service(l,p,c,v){let A=String(v.entity_id??"");if(p==="switch"){let h=l.get(A)?.state==="on";l.set(A,c==="turn_on"?"on":c==="turn_off"||h?"off":"on")}else p==="button"&&c==="press"&&l.set(A,new Date().toISOString());return!0},tick(l,p){i+=p;let c=l.get(r)?.state??"69";if((c!==d||!Number.isFinite(s))&&(s=Number(c)),!Number.isFinite(s))return;let v=s,A=69+1.5*Math.sin(i/140),h=u=>1-Math.exp(-p/u),m=v;switch(L){case"idle":m=v+(A-v)*h(60),i>=n?(L="rise",o=i+85):i>=a&&(L="test",o=i+7,M=!0,l.set(C,"on"));break;case"test":i>=o&&(L="idle",a=i+110,M=!1,l.set(C,"off"));break;case"rise":m=v+(158-v)*h(26),i>=o&&(L="fall");break;case"fall":m=v+(A-v)*h(38),m<A+2&&(L="idle",n=i+480,a=Math.max(a,i+60));break}if(s=m,d=m.toFixed(1),d!==c&&l.set(r,d),L==="rise"||L==="fall"){let u=m>=Pr;u!==M&&(M=u,l.set(C,u?"on":"off"))}}}}var p0=135,J9=100,Rr=120,vt=12e4,e6=6e4,Z3=2e4,Br=/battery|tamper|cover|online|offline|connect|node_status|firmware|update|end_of_life|eol|replace|fault|malfunction|idle|power|test|hush|identif|locate|lost|reset|signal|ping|co_alarm|hardwire_co|carbon_monoxide|water|freeze|leak|motion|occupancy/,Fr=["battery","battery_charging","tamper","connectivity","update","power","plug","running","moving","light","carbon_monoxide","moisture","cold","motion","occupancy","presence","vibration"],ht=new RegExp(["cpu|chip|soc|processor|board|internal|battery|device_temp|mcu|pcb|heat_?sink","freezer|fridge|refrigerator|oven|cooler|probe","water|pool|hot_?tub|dhw|boiler(?!_room)|furnace(?!_room)|supply|return|exhaust|extract|flue|buffer|solar_|collector","compressor|condenser|evaporator|inverter|charger|connector|evse|wallbox","outdoor|outside|dew|feels|apparent|forecast|setpoint|setting|target","(^|_)(spa|heaters?|handle)(_|\\d|$)"].join("|")),t6=["kidde","kidde_homesafe"],Dr=new Set(["zooz","zen16","zen17","zen55","kidde","ecolink","ring","relay","universal","smoke","heat","alarm","listener","detector","sensor","node","input","firefighter","homesafe","the","module","contact","zwave","wave","signal"]),Er=/zen\s*55|ff-?zwave|firefighter/i,Ir=/zen\s*1[67]\b|multi\s*relay|universal relay/i,Nr=/\bheat\s*(alarm|detector|sensor)|\bhd135/i,Gr=new Set(["basement","cellar","crawlspace","crawl","utility","mechanical","boiler","furnace","attic","loft","kitchen","pantry","bedroom","nursery","office","study","den","living","lounge","family","dining","hall","hallway","landing","stairs","stairway","upstairs","downstairs","bathroom","laundry","mudroom","foyer","entry","entryway","porch","deck","patio","yard","garden","shed","workshop","barn","garage","closet","playroom","gym","sunroom","library","outdoor","outside"]),y3=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"],C6=H=>H.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"");function zr(H,V){return V==="\xB0C"?H*1.8+32:V==="K"?(H-273.15)*1.8+32:H}function Wr(H){if(H==null||H==="")return;if(H instanceof Date)return Number.isNaN(H.getTime())?void 0:new Date(H.getUTCFullYear(),H.getUTCMonth(),H.getUTCDate());let V=String(H).trim(),e=/^(\d{4})-(\d{1,2})(?:-(\d{1,2}))?/.exec(V);if(e)return new Date(Number(e[1]),Number(e[2])-1,Number(e[3]??1));if(e=/^(\d{4})[\s/.,-]*([a-z]{3})[a-z]*\.?(?:[\s/.,-]*(\d{1,2}))?$/i.exec(V),e&&y3.includes(e[2].toLowerCase()))return new Date(Number(e[1]),y3.indexOf(e[2].toLowerCase()),Number(e[3]??1));if(e=/^([a-z]{3})[a-z]*\.?[\s/.,-]*(?:(\d{1,2})[\s/.,-]+)?(\d{4})$/i.exec(V),e&&y3.includes(e[1].toLowerCase()))return new Date(Number(e[3]),y3.indexOf(e[1].toLowerCase()),Number(e[2]??1));if(e=/^(\d{1,2})[/.-](\d{4})$/.exec(V),e)return new Date(Number(e[2]),Number(e[1])-1,1);if(e=/^(\d{4})$/.exec(V),e)return new Date(Number(e[1]),0,1)}function ft(H){let V=new Map;for(let e of Object.values(H.entities??{})){if(!e.device_id||!e.entity_id.startsWith("binary_sensor."))continue;let t=H.states[e.entity_id];if(!t)continue;let C=e.entity_id.slice(14),r=t.attributes.device_class,i=H.devices?.[e.device_id],L=`${i?.model??""} ${i?.model_id??""}`,o=0;/overheat_detected$|heat_alarm|heat_detected/.test(C)||r==="heat"?o=Ir.test(L)?3:1:/hardwire_?smoke/.test(C)?o=2:(r==="smoke"||/smoke_detected$/.test(C))&&(o=1),o&&(Er.test(L)&&(o+=1),Nr.test(`${i?.name_by_user??""} ${i?.name??""}`)&&(o+=2),V.set(e.device_id,Math.max(V.get(e.device_id)??0,o)))}return[...V.entries()].filter(([,e])=>e>=2).sort((e,t)=>t[1]-e[1]).map(([e])=>e)}var S3=class extends t1{constructor(){super(...arguments);this.primaryRole="alarm";this.viewBox=O5;this.defaultName="Kidde HD135F Heat Alarm";this.roleSpecs={alarm:{domains:["binary_sensor"],patterns:[/overheat_detected$/,/heat_(alarm|detected)/,/hardwire_?smoke/,/(^|_)interconnect/,/smoke_detected$/,/smoke_alarm$/],names:[/heat|hardwire|interconnect|hd135/i],deviceClasses:["heat","smoke","safety","sound","problem","door","opening","window","garage_door"],filter:e=>!Br.test(e.objectId)&&!Fr.includes(String(e.state?.attributes.device_class??"")),anyOfDomain:!0},test:{domains:["button"],keys:["test"],patterns:[/(^|_)test$/],names:[/\btest\b/i],filter:e=>!/ping|identify|idle|reset|restart|reboot|clear/.test(e.objectId)},hush:{domains:["button"],keys:["hush"],patterns:[/(^|_)(hush|silence)$/],names:[/hush|silence/i]},battery:{domains:["sensor","binary_sensor"],deviceClasses:["battery"],units:["%"],patterns:[/battery(_level)?$/,/battery_state$/]},battery_low:{domains:["binary_sensor"],deviceClasses:["battery"],patterns:[/low_battery|battery_low|replace_battery/]},problem:{domains:["binary_sensor"],deviceClasses:["problem"],patterns:[/fault|problem|end_of_life|malfunction/],filter:e=>!/battery|test/.test(e.objectId)},tamper:{domains:["binary_sensor"],deviceClasses:["tamper"],patterns:[/tamper|cover_removed/]},connectivity:{domains:["binary_sensor","sensor"],keys:["node_status"],deviceClasses:["connectivity"],patterns:[/node_status$/,/(^|_)online$/,/connectivity$/]},power:{domains:["binary_sensor"],deviceClasses:["power","plug"],patterns:[/ac_power|mains|ac_present|power_status/],names:[/\bac\b|mains/i],filter:e=>!/disconnect|lost|fail|outage|off$/.test(e.objectId)},temperature:{domains:["sensor"],deviceClasses:["temperature"],units:["\xB0F","\xB0C","K"],patterns:[/temperature$/,/_temp$/],filter:e=>!ht.test(e.objectId)&&e.reg?.entity_category!=="diagnostic"&&!t6.includes(e.reg?.platform??"")}};this.period=30+Math.random()*10;this.phase=Math.random()*this.period;this.tempNearby=!1;this.confirmUntil=0;this.timers=new Set}static getConfigElement(){return document.createElement("kidde-hd135f-card-editor")}static getStubConfig(e){try{let t=e?.entities?ft(e):[];if(t.length)return{device:t[0]}}catch{}return{demo:!0}}getCardSize(){return 7}demoFixture(){return ut()}hasPower(){return!1}isOn(){return this.mode()!=="offline"}defaultDevice(e){return ft(e)[0]}afterResolve(e){if(this.tempNearby=!1,this.roles.temperature)return;let t=this.roles.alarm;if(t&&t6.includes(e.entities?.[t]?.platform??""))return;let C=this.nearbyTemperature(e);C&&(this.roles.temperature=C,this.tempNearby=!0)}nearbyTemperature(e){let t=this.roles.alarm,C=t?e.entities?.[t]:void 0,r=C?.device_id??this.deviceId,i=r?e.devices?.[r]:void 0,L=C?.area_id??i?.area_id??void 0,o=i?.name_by_user||i?.name||String(this.ent("alarm")?.attributes.friendly_name??""),a=C6(o).split("_").find(d=>d.length>=4&&!Dr.has(d)),n=new Set(C6(`${o} ${L&&e.areas?.[L]?.name||""}`).split("_")),M,s=0;for(let[d,l]of Object.entries(e.states)){if(!d.startsWith("sensor.")||l.attributes.device_class!=="temperature"||!["\xB0F","\xB0C","K"].includes(String(l.attributes.unit_of_measurement)))continue;let p=d.slice(7);if(ht.test(p))continue;let c=e.entities?.[d];if(c?.entity_category==="diagnostic"||r&&c?.device_id===r||t6.includes(c?.platform??"")||C6(`${p} ${String(l.attributes.friendly_name??"")}`).split("_").some(m=>Gr.has(m)&&!n.has(m)))continue;let A=c?.area_id??(c?.device_id?e.devices?.[c.device_id]?.area_id:void 0),h=0;L&&A===L&&(h+=10),a&&p.startsWith(`${a}_`)&&(h+=6),h&&(c?.hidden&&(h-=2),/(^|_)(air|room|ambient|ceiling)(_|$)/.test(p)&&(h+=1),h>s&&(M=d,s=h))}return s>=6?M:void 0}later(e){let t=setTimeout(()=>{this.timers.delete(t),this.bump()},e);this.timers.add(t)}disconnectedCallback(){super.disconnectedCallback();for(let e of this.timers)clearTimeout(e);this.timers.clear()}willUpdate(e){super.willUpdate(e),this.trackGuidedTest();let t=this.ent("test")?.state,C=this.remoteTestAge();t&&t!==this.testSeen&&C!==void 0&&C>=0&&C<Z3&&(this.testSeen=t,this.later(Z3-C+200))}trackGuidedTest(){let e=this.guided;if(!e)return;let t=Date.now();if(e.done){t-(e.at??t)>e6&&(this.guided=void 0);return}let C=this.st("alarm")==="on";C&&!e.on&&(e.on=t),!C&&e.on?(e.off=t,e.done="pass",e.at=t,this.later(e6+100)):!e.on&&t-e.start>vt&&(e.done="timeout",e.at=t,this.later(e6+100))}guidedRunning(){return!!this.guided&&!this.guided.done}remoteTestAge(){let e=this.ent("test"),t=e?Date.parse(e.state):NaN;return this.pending("test",!1)?0:Number.isFinite(t)?Date.now()-t:void 0}remoteTesting(){let e=this.remoteTestAge();return e!==void 0&&e>=-5e3&&e<Z3}userUnit(){return this.h?.config?.unit_system?.temperature==="\xB0C"?"\xB0C":"\xB0F"}tempF(){let e=this.ent("temperature");if(!H1(e))return;let t=parseFloat(e.state);if(Number.isFinite(t))return zr(t,e.attributes.unit_of_measurement??this.userUnit())}inUnit(e){return this.userUnit()==="\xB0C"?(e-32)/1.8:e}fmtTemp(e){let t=this.inUnit(e);return this.fmt(t,Math.abs(t)<100&&this.userUnit()==="\xB0C"?1:0)}tripText(){return this.userUnit()==="\xB0C"?"57\xA0\xB0C":`${p0}\xA0\xB0F`}acPower(){let e=this.ent("power");return H1(e)?e.state==="on":!0}bridgeOffline(){let e=this.ent("alarm");if(!H1(e))return!0;let t=this.ent("connectivity");return t?t.entity_id.startsWith("sensor.")?t.state==="dead":t.state==="off":!1}mode(){let e=this.ent("alarm");if(!e||this.bridgeOffline())return"offline";let t=this.tempF();return e.state==="on"?t!==void 0&&t>=Rr?"alarm":this.guidedRunning()||this.remoteTesting()?"test":t===void 0?"alarm":"sounding":this.remoteTesting()?"test":"standby"}heat(){let e=this.tempF();return e===void 0||e<=95?0:Math.min(1,(e-95)/55)}bridgeName(){let e=this.h,t=this.eid("alarm"),C=t?e?.entities?.[t]:void 0,r=C?.device_id?e?.devices?.[C.device_id]:void 0,i=r?.model&&r?.manufacturer?`${r.manufacturer} ${r.model}`.replace(/\s*\(.*\)$/,""):"";if(i&&i.length<=20)return i;let L=r?.model_id&&r.model_id.length<=12?r.model_id:void 0;return L&&r?.manufacturer?`${r.manufacturer} ${L}`:r?.name_by_user||r?.name||i||"the bridge"}replaceBy(){let e=Wr(this._config?.date_code);if(!(!e||Number.isNaN(e.getTime())))return new Date(e.getFullYear()+10,e.getMonth(),e.getDate())}monthYear(e){try{return e.toLocaleDateString(this.h?.locale?.language||void 0,{month:"short",year:"numeric"})}catch{return`${y3[e.getMonth()]} ${e.getFullYear()}`}}clock(e){try{return new Date(e).toLocaleTimeString(this.h?.locale?.language||void 0,{hour:"numeric",minute:"2-digit"})}catch{return new Date(e).toTimeString().slice(0,5)}}batteryInfo(){let e=this.ent("battery"),t=this.isTrue("battery_low");if(!H1(e))return{low:t};if(e.entity_id.startsWith("binary_sensor."))return{low:t||e.state==="on",entity:e};let C=parseFloat(e.state);return{pct:Number.isFinite(C)?C:void 0,low:t||Number.isFinite(C)&&C<=20,entity:e}}where(){let e=this.ent("temperature");if(!e)return"";let t=this.h,C=t?.entities?.[e.entity_id],r=C?.device_id?t?.devices?.[C.device_id]:void 0,i=C?.area_id??r?.area_id;return(i?t?.areas?.[i]?.name:void 0)||r?.name_by_user||r?.name||"Nearby"}statusText(){let e=this.ent("alarm");if(!e)return"Not found";let t=this.mode(),C=this.tempF();switch(t){case"offline":return e.state==="unknown"?"Waiting for the first report":"No signal from the bridge";case"alarm":return C!==void 0?`Heat alarm \xB7 ${this.fmtTemp(C)}\xA0${this.userUnit()} nearby`:"Alarm sounding";case"sounding":return"Sounding \xB7 set off on the interconnect";case"test":return"Test \xB7 alarms sounding"}return this.guidedRunning()?"Test \xB7 waiting for the alarm":["Standby",this.acPower()?"AC power":"battery backup"].join(" \xB7 ")}alerts(){let e=[];if(!this.ent("alarm"))return e;let C=this.mode(),r=this.tempF(),i=this.bridgeName();C==="alarm"?e.push({icon:D8,tone:"error",text:r!==void 0?`Heat alarm: the air at the alarm is above ${this.tripText()}. Check for fire; if there is one, get out and call the fire department.`:"The alarm is sounding. Check for fire; if there is one, get out and call the fire department."}):C==="sounding"?e.push({icon:W4,tone:"error",text:`Every alarm on the interconnect is sounding, but ${this.where().toLowerCase()==="nearby"?"the air here":this.where()} reads ${this.fmtTemp(r??0)}\xA0${this.userUnit()}, so another alarm (or a test) probably set it off. Check the other alarms.`}):C==="test"?e.push({icon:N1,tone:"info",text:this.guidedRunning()?"Test received: the alarm reached Home Assistant. Let go of TEST; the horns stop a few seconds later.":"Test running: every alarm on the interconnect sounds for a few seconds."}):C==="offline"&&e.push({icon:f1,tone:"warn",text:`${i} isn't reporting, so this card can't see the alarm. The alarm itself still works on its own.`});let L=this.guided;if(L&&C!=="test"&&C!=="alarm")if(!L.done)e.push({icon:d7,tone:"info",text:"Press and hold TEST on the alarm for 5\xA0seconds. Every alarm on the interconnect sounds; the card waits up to 2\xA0minutes for it to arrive."});else if(L.done==="pass"){let n=L.on!==void 0&&L.off!==void 0?Math.round((L.off-L.on)/1e3):void 0;e.push({icon:N1,tone:"info",text:`Test passed at ${this.clock(L.off??Date.now())}: the alarm reached Home Assistant${n?`, sounded for ${n}\xA0s`:""} and reset.`})}else e.push({icon:f1,tone:"warn",text:`No alarm reached Home Assistant. If the horn sounded, check the relay module and ${i}; if it didn't, check the alarm's power and battery.`});this.acPower()||e.push({icon:t0,tone:"warn",text:"No AC power: the alarm is running on its 9\xA0V backup battery."}),C!=="alarm"&&r!==void 0&&r>J9&&r<p0&&e.push({icon:Q1,tone:"warn",text:`${this.fmtTemp(r)}\xA0${this.userUnit()} here is above the ${this.userUnit()==="\xB0C"?"38\xA0\xB0C":"100\xA0\xB0F"} the alarm is rated for at the ceiling, so it may sound.`}),r!==void 0&&r<32&&C==="standby"&&e.push({icon:N1,tone:"info",text:"Below freezing the TEST button may not set the alarm off. Test with a hair dryer about 1\xA0ft from the sensor instead."});let o=this.batteryInfo();if(o.low&&e.push({icon:t2,tone:"warn",text:`${i} battery is low${o.pct!==void 0?` (${this.fmt(o.pct)}\xA0%)`:""}. Replace it so alarms keep reaching Home Assistant.`}),this.isTrue("problem")){let n=String(this.ent("problem")?.attributes.friendly_name??"The bridge");e.push({icon:f1,tone:"warn",text:`${n}: problem reported.`})}this.isTrue("tamper")&&e.push({icon:f1,tone:"warn",text:`${i}: cover removed or tampered with.`});let a=this.replaceBy();if(a){let n=(a.getTime()-Date.now())/864e5;n<0?e.push({icon:I2,tone:"error",text:`Past its 10-year life (${this.monthYear(a)}). Replace the alarm.`}):n<365&&e.push({icon:I2,tone:"warn",text:`Replace the alarm by ${this.monthYear(a)}, 10 years after its date code.`})}return e}stats(){let e=[],t=this.mode(),C=this.tempF(),r=this.ent("temperature");r&&e.push({key:"temp",icon:Q1,label:this.tempNearby?this.where():"Temperature",value:C===void 0?"\u2014":this.fmtTemp(C),unit:C===void 0?void 0:this.userUnit(),sub:`Alarm at ${this.tripText()}`,tone:C===void 0?void 0:C>=p0?"error":C>J9?"warn":void 0,entity:r.entity_id});let i={offline:"No signal",standby:"Quiet",alarm:"Sounding",sounding:"Sounding",test:"Test"};if(e.push({key:"alarm",icon:t==="standby"?W4:S2,label:"Alarm",value:i[t],sub:`via ${this.bridgeName()}`,tone:t==="standby"?"good":t==="alarm"||t==="sounding"?"error":t==="offline"?"warn":void 0,entity:this.eid("alarm")}),this.ent("power")){let a=this.acPower();e.push({key:"ac",icon:a?y2:t0,label:"Power",value:a?"AC":"Battery",sub:a?"Green LED on":"9\xA0V backup",tone:a?void 0:"warn",entity:this.eid("power")})}let L=this.batteryInfo();L.entity&&e.push({key:"bat",icon:L.low?t2:J5,label:"Battery",value:L.pct!==void 0?this.fmt(L.pct):L.low?"Low":"OK",unit:L.pct!==void 0?"%":void 0,sub:this.bridgeName(),tone:L.low?"warn":void 0,entity:L.entity.entity_id});let o=this.replaceBy();if(o){let a=(o.getTime()-Date.now())/864e5;e.push({key:"life",icon:I2,label:"Replace by",value:this.monthYear(o),sub:"10 years from date code",tone:a<0?"error":a<365?"warn":void 0})}return e}view(){let e=this.mode(),t=this.guided,C=e==="alarm"||e==="test"&&this.guidedRunning();return{ac:this.acPower(),red:C?"rapid":"standby",heat:this.heat(),cueTest:!!t&&!t.done&&!t.on,period:this.period,phase:this.phase,dark:this.dark}}renderStage(){return ct(this.view(),this.uid)}renderOverlay(){let e=this.mode(),t=this.tempF(),C=!!this.ent("temperature"),r=e==="alarm"||e==="sounding"||e==="test",i=32,L=150,o=a=>`${(Math.max(0,Math.min(1,(a-i)/(L-i)))*100).toFixed(1)}%`;return f`${C?f`<div class="hero left">
          <div class="big ${t!==void 0&&t>=p0?"hot":""}">
            ${t===void 0?"\u2014":this.fmtTemp(t)}<span class="u">${this.userUnit()}</span>
          </div>
          <div class="cap">${this.where()}</div>
          <div class="kd-gauge" title=${`Alarm at ${this.tripText()}`}>
            <div class="fill ${t!==void 0&&t>=p0?"hot":t!==void 0&&t>J9?"warm":""}" style=${`width:${t===void 0?"0%":o(t)}`}></div>
            <div class="trip" style=${`left:${o(p0)}`}></div>
          </div>
          <div class="cap2">Alarm at ${this.tripText()}</div>
        </div>`:Z}
    ${r?f`<div class="kd-horn ${e==="test"?"test":""}">${B(S2)}<span>Horn sounding · 85\u00a0dB</span></div>`:Z}`}renderControls(){let e=this.mode(),t=this.eid("test"),C=Date.now()<this.confirmUntil,r=this.guided,i=e==="alarm"||e==="sounding"||e==="test",L;if(t)L=f`<button
        class="chip ${C?"confirm":""}"
        title="Sounds every alarm on the interconnect"
        @click=${()=>this.pressTest()}
      >
        ${B(d7)} ${C?"Sound every alarm? Tap again":"Test"}
      </button>`;else{let n=!!r&&!r.done;L=f`<button
        class="chip ${n?"on":""}"
        title="Watch for the alarm while you press TEST on it"
        @click=${()=>this.guidedTest()}
      >
        ${B(d7)} ${n?"Cancel test":"Test"}
        ${n?f`<span class="state">${r?.on?"Received":"Waiting"}</span>`:Z}
      </button>`}let o=this.eid("hush")&&i?f`<button class="chip" title="Hush the smart alarm (the HD135F has no hush)" @click=${()=>this.press("hush")}>
            ${B(N2)} Hush
          </button>`:Z;return f`<div class="chips">${L}${o}</div>
      <div class="hint">${t?"Test sounds every alarm on the interconnect for a few seconds.":"Test weekly: press and hold TEST on the alarm for 5\xA0seconds. Every alarm on the interconnect sounds."}</div>`}pressTest(){let e=this.eid("test");e&&(Date.now()<this.confirmUntil?(this.confirmUntil=0,this.setPending("test",!0,Z3),this.later(Z3+200),this.call("button","press",{entity_id:e})):(this.confirmUntil=Date.now()+4e3,this.later(4100),this.bump()))}guidedTest(){this.guided&&!this.guided.done?this.guided=void 0:(this.guided={start:Date.now()},this.later(vt+200)),this.bump()}press(e){let t=this.eid(e);t&&this.call("button","press",{entity_id:t})}};S3.styles=[V1,d1,G`${O1(At)}`,G`
      :host {
        --aa-accent: #43a047;
      }
      /* The stage is the ceiling: a plain, softly lit surface, not tinted by the accent. */
      .stage-wrap {
        background:
          radial-gradient(80% 70% at 55% 35%, color-mix(in srgb, var(--aa-fg) 3%, transparent), transparent 75%),
          color-mix(in srgb, var(--aa-fg) 2.5%, transparent);
      }
      .kd-gauge {
        position: relative;
        width: 112px;
        max-width: 100%;
        height: 4px;
        margin: 7px 0 5px;
        border-radius: 2px;
        background: color-mix(in srgb, var(--aa-fg) 13%, transparent);
      }
      .kd-gauge .fill {
        position: absolute;
        inset: 0 auto 0 0;
        border-radius: 2px;
        background: var(--aa-fg2);
        transition: width 1.2s ease, background 1.2s ease;
      }
      .kd-gauge .fill.warm {
        background: var(--aa-warn);
      }
      .kd-gauge .fill.hot {
        background: var(--aa-error);
      }
      .kd-gauge .trip {
        position: absolute;
        top: -3px;
        bottom: -3px;
        width: 2px;
        margin-left: -1px;
        border-radius: 1px;
        background: var(--aa-error);
      }
      .hero .big.hot {
        color: var(--aa-error);
      }
      .kd-horn {
        position: absolute;
        left: 16px;
        bottom: 12px;
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 0.78rem;
        font-weight: 500;
        color: var(--aa-fg);
        pointer-events: none;
      }
      .kd-horn svg {
        width: 18px;
        height: 18px;
        color: var(--aa-error);
        animation: kd-t3 4s linear infinite;
      }
      .kd-horn.test svg {
        color: var(--aa-fg2);
      }
      /* Temporal-3: 0.5 s on, 0.5 s off three times, then 1.5 s off. */
      @keyframes kd-t3 {
        0%, 12.4% { opacity: 1; }
        12.5%, 24.9% { opacity: 0.22; }
        25%, 37.4% { opacity: 1; }
        37.5%, 49.9% { opacity: 0.22; }
        50%, 62.4% { opacity: 1; }
        62.5%, 100% { opacity: 0.22; }
      }
      .chip.confirm {
        background: color-mix(in srgb, var(--aa-error) 16%, transparent);
      }
      .chip.confirm svg {
        color: var(--aa-error);
      }
      .hint {
        font-size: 0.8rem;
        color: var(--aa-fg2);
        line-height: 1.35;
      }
      @container (max-width: 400px) {
        .kd-gauge {
          width: 84px;
        }
        /* The gauge's red tick (and the readout below) already give the trip point; keep clear of the trim ring. */
        .hero .cap2 {
          display: none;
        }
        .kd-horn {
          left: 12px;
          bottom: 8px;
          font-size: 0.72rem;
        }
      }
    `];var X2=.4765625,m0=41/64,J2=class{constructor(V,e){this.w=V;this.h=e;this.d=new Uint8Array(V*e)}get(V,e){return V>=0&&e>=0&&V<this.w&&e<this.h?this.d[e*this.w+V]:0}set(V,e,t=1){V=Math.round(V),e=Math.round(e),V>=0&&e>=0&&V<this.w&&e<this.h&&(this.d[e*this.w+V]=t)}rect(V,e,t,C,r=1){for(let i=0;i<C;i++)for(let L=0;L<t;L++)this.set(V+L,e+i,r)}blit(V,e,t){for(let C=0;C<V.h;C++)for(let r=0;r<V.w;r++)V.d[C*V.w+r]&&this.set(e+r,t+C)}clear(){this.d.fill(0)}},G7=class extends J2{constructor(){super(128,64)}};function i6(H){let V=Math.max(...H.map(t=>t.length)),e=new J2(V,H.length);return H.forEach((t,C)=>{for(let r=0;r<t.length;r++)t[r]==="#"&&e.set(r,C)}),e}var _t={w:18,h:24,v:5,b:4,mid:9,gap:4,flag:4},wt={w:12,h:16,v:3,b:3,mid:6,gap:3,flag:2};function Ur(H,V){let{w:e,h:t,v:C,b:r,mid:i}=H,L=[0,0,e,r],o=[0,i,e,r],a=[0,t-r,e,r],n=[0,0,C,t],M=[e-C,0,C,t],s=[0,0,C,i+r],d=[e-C,0,C,i+r],l=[0,i,C,t-i],p=[e-C,i,C,t-i],c=e,v;switch(V){case"0":v=[L,a,n,M];break;case"1":c=H.flag+C,v=[[H.flag,0,C,t],[0,0,H.flag,r]];break;case"2":v=[L,d,o,l,a];break;case"3":v=[L,M,[C,i,e-C,r],a];break;case"4":v=[s,o,[e-C,r,C,t-r]];break;case"5":v=[L,s,o,p,a];break;case"6":v=[L,n,o,p,a];break;case"7":v=[L,M,[0,0,C,i]];break;case"8":v=[L,o,a,n,M];break;case"9":v=[L,s,M,o,a];break;case".":c=C,v=[[0,t-r,C,r]];break;case":":c=C-1,v=[[0,i-r-1,C-1,r],[0,t-r*2-1,C-1,r]];break;case"-":c=Math.round(e*.72),v=[[0,i,c,r]];break;case"+":{c=Math.round(e*.72);let h=Math.round((c-C)/2);v=[[0,i,c,r],[h,i-r,C,r*3]];break}case" ":v=[];break;case"\xB0":return i6([".#######.","#########","#########","###...###","###...###","#########","#########",".#######."]);default:return}let A=new J2(c,t);for(let[h,m,u,g]of v)A.rect(h,m,u,g);return A}var qr={a:"3:.#####.|.....##*2|.######|##...##*2|.######",b:"0:##.....*3|######.|##...##*5|######.",c:"3:.#####|##....*5|.#####",d:"0:.....##*3|.######|##...##*5|.######",e:"3:.#####.|##...##*2|#######|##.....*2|.######",f:"0:..####|.##...*2|#####.|.##...*6",g:"3:.######|##...##*5|.######|.....##*2|.#####.",h:"0:##.....*3|######.|##...##*6",i:"1:##|..|##*7",j:"1:..##|....|..##*9|###.",k:"0:##.....*3|##...##|##..##.|##.##..|####...|##.##..|##..##.|##...##",l:"0:##*10",m:"3:#########.|##..##..##*6",n:"3:######.|##...##*6",o:"3:.#####.|##...##*5|.#####.",p:"3:######.|##...##*5|######.|##.....*3",q:"3:.######|##...##*5|.######|.....##*3",r:"3:######|##..##|##....*5",s:"3:.######|##.....*2|.#####.|.....##*2|######.",t:"0:.##...*3|#####.|.##...*5|..####",u:"3:##...##*6|.######",v:"3:##...##*4|.##.##.*2|..###..",w:"3:##......##*2|##..##..##*4|.########.",x:"3:##...##*2|.##.##.|..###..|.##.##.|##...##*2",y:"3:##...##*6|.######|.....##*2|.#####.",z:"3:#######|.....##|....##.|..###..|.##....|##.....|#######",A:"0:.#####.|##...##*3|#######|##...##*5",B:"0:######.|##...##*3|######.|##...##*4|######.",C:"0:.######|##.....*8|.######",D:"0:######.|##...##*8|######.",E:"0:#######|##.....*3|######.|##.....*4|#######",F:"0:#######|##.....*3|######.|##.....*5",G:"0:.######|##.....*3|##..###|##...##*4|.######",H:"0:##...##*4|#######|##...##*5",I:"0:######|..##..*8|######",J:"0:.....##*8|##...##|.#####.",K:"0:##...##|##..##.|##.##..|####...|###....|####...|##.##..|##..##.|##...##*2",L:"0:##.....*9|#######",M:"0:###....###|####..####|##.####.##|##..##..##|##......##*6",N:"0:##....##|###...##|####..##|##.##.##|##..####|##...###|##....##*4",O:"0:.#####.|##...##*8|.#####.",P:"0:######.|##...##*3|######.|##.....*5",Q:"0:.#####.|##...##*6|##.#.##|##..##.|.###.##",R:"0:######.|##...##*3|######.|##.##..|##..##.|##...##*3",S:"0:.######|##.....*3|.#####.|.....##*4|######.",T:"0:########|...##...*9",U:"0:##...##*9|.#####.",V:"0:##...##*6|.##.##.*2|..###..*2",W:"0:##......##*4|##..##..##*4|##.####.##|.###..###.",X:"0:##...##*2|.##.##.*2|..###..*2|.##.##.*2|##...##*2",Y:"0:##....##*2|.##..##.*2|..####..|...##...*5",Z:"0:#######|.....##|....##.*2|...##..|..##...|.##....*2|##.....|#######","(":"0:.##|##.*10|.##",")":"0:##.|.##*10|##.","%":"0:###....##|#.#...##.|###...##.|.....##..|....##...|...##....|..##.....|.##...###|.##...#.#|##....###",".":"8:##*2",":":"3:##*2|..*3|##*2","-":"6:#####","+":"4:..##..*2|######|..##..*2","/":"0:....##*2|...##.*2|..##..*2|.##...*2|##....*2"," ":"0:...."},Qr=13,H6=new Map;function xt(H){if(H6.has(H))return H6.get(H);let V=qr[H],e;if(V){let[t,C]=V.split(":"),r=[];for(let L of C.split("|")){let[o,a]=L.split("*");for(let n=0;n<Number(a??1);n++)r.push(o)}let i=r[0].length;e=new J2(i,Qr),r.forEach((L,o)=>{for(let a=0;a<L.length;a++)L[a]==="#"&&e.set(a,Number(t)+o)})}return H6.set(H,e),e}var V6=new Map;function kt(H,V){if(H==="small")return xt(V)??xt(V.toLowerCase());let e=`${H}${V}`;return V6.has(e)||V6.set(e,Ur(H==="big"?_t:wt,V)),V6.get(e)}function $t(H){return H==="big"?_t.gap:H==="med"?wt.gap:2}function r6(H,V){let e=0,t=0;for(let C of V){let r=kt(H,C);r&&(e+=r.w,t++)}return t?e+$t(H)*(t-1):0}function Ot(H,V,e,t,C){let r=$t(V),i=t;for(let L of e){let o=kt(V,L);o&&(H.blit(o,i,C),i+=o.w+r)}return i-r}function Y2(H,V,e,t,C,r){let i=r6(V,e),L=r==="left"?t:r==="center"?Math.round(t-i/2):t-i;Ot(H,V,e,L,C)}function b3(H,V,e,t=H/2,C=V/2){let r=new J2(H,V);for(let i=0;i<V;i++)for(let L=0;L<H;L++){let o=(L+.5-t)*X2,a=(i+.5-C)*m0;e(o,a)&&r.set(L,i)}return r}function jr(H,V,e,t,C,r){let i=C-e,L=r-t,o=Math.max(0,Math.min(1,((H-e)*i+(V-t)*L)/(i*i+L*L)));return Math.hypot(H-e-o*i,V-t-o*L)}function gt(H,V,e,t){return(C,r)=>{let i=Math.hypot(C,r);if(i<=H)return!0;if(i<V||i>e)return!1;for(let L=0;L<8;L++){let o=L*Math.PI/4,a=Math.cos(o),n=Math.sin(o);if(jr(C,r,a*V,n*V,a*e,n*e)<=t/2)return!0}return!1}}function Kr(H=1){let V=[[-.6,-1.9,5],[-5.7,1.1,3],[4.5,.2,3.9]];return(e,t,C=0)=>{if(e/=H,t/=H,t>4.1+C)return!1;for(let[r,i,L]of V)if(Math.hypot(e-r,t-i)<=L+C)return!0;return t>=.9-C&&e>=-5.7&&e<=4.5}}var _3=50,w3=40,Zt=new Map;function Yr(H){let V=Zt.get(H);if(V)return V;let e=Kr(),t;switch(H){case"clear":t=b3(_3,w3,gt(4.1,6.1,8.9,1.15),25,18);break;case"partly":{let C=gt(3.4,5,7.3,1);t=b3(_3,w3,(r,i)=>{let L=r-2.9,o=i-3.6;return e(L,o)?!0:e(L,o,.9)?!1:C(r+4.6,i+3.5)},25,17);break}case"cloudy":t=b3(_3,w3,(C,r)=>e(C,r),25,20);break;case"rain":case"thunder":case"snow":{if(t=b3(_3,w3,(C,r)=>e(C,r),25,13),H==="rain"||H==="thunder"){let C=H==="rain"?[-7,-2.5,2,6.5]:[-8,6.5];for(let r of C)for(let i=0;i<5;i++){let L=22+i*3+(r>0?1:0),o=25+r/X2-i*1.4;t.set(o,L),t.set(o-.6,L+1)}}if(H==="thunder"){let C=[[-.2,-.8],[2.6,-.8],[1,2.9],[3,2.9],[-2.4,9.6],[-.9,4.6],[-2.8,4.6]],r=(i,L)=>{let o=!1;for(let a=0,n=C.length-1;a<C.length;n=a++){let[M,s]=C[a],[d,l]=C[n];s>L!=l>L&&i<(d-M)*(L-s)/(l-s)+M&&(o=!o)}return o};t.blit(b3(_3,w3,r,25,20),0,0)}if(H==="snow"){let C=[[13,25],[24,24],[35,25],[18,31],[30,32],[12,36],[23,37],[36,36]];for(let[r,i]of C)t.set(r,i),t.set(r-1,i),t.set(r+1,i),t.set(r,i-1),t.set(r,i+1)}break}}return Zt.set(H,t),t}var yt=i6(["...#########...##...",".############.####..","#############.#####.","#############..####.",".###.....####.####..","..........###..##..."]);function Xr(H){let V=new J2(H.w,H.h);for(let e=0;e<H.h;e++)for(let t=0;t<H.w;t++)H.get(t,e)&&V.set(t,H.h-1-e);return V}var St=i6(["##############..","##..........##..","##..........####","##..........####","##..........##..","##############.."]);function z7(H,V){if(V==="kg")return(Math.round(H*10)/10).toFixed(1);let e=V==="st"?H*14:H,t=Math.round(e*5)/5;if(V==="lb")return t.toFixed(1);let C=Math.floor(t/14+1e-6),r=t-C*14;return`${C}:${r<9.95?" ":""}${r.toFixed(1)}`}var bt=H=>H==="st"?"st lb":H;function L6(H,V){switch(H.clear(),V.kind){case"weight":{V.name&&Ot(H,"small",V.name,1,2),Y2(H,"small",bt(V.unit),64,2,"center"),V.digits!==void 0&&Y2(H,"big",V.digits,r6("big",V.digits)>110?127:111,23,"right"),V.battery==="low"?H.blit(St,1,55):V.battery==="low-off"&&(H.blit(St,1,55),H.rect(4,57,3,2));break}case"value":Y2(H,"small",V.label,64,2,"center"),Y2(H,"big",V.value??"--.-",64,23,"center");break;case"trend":Y2(H,"small",bt(V.unit),64,2,"center"),V.delta&&Y2(H,"med",V.delta,126,17,"right"),Jr(H,V.points,V.unit);break;case"steps":{H.blit(yt,62,2),H.blit(Xr(yt),46,10);let e=V.steps===void 0?"----":String(Math.max(0,Math.round(V.steps))),t=r6("big",e)<=124;Y2(H,t?"big":"med",e,64,t?23:27,"center");let C=22,r=84,i=V.steps===void 0?0:Math.max(0,Math.min(1,V.steps/Math.max(1,V.goal))),L=Math.round(r*i);H.rect(C,54,r,1),H.rect(C,52,L,5);break}case"weather":V.slots.forEach((e,t)=>{let C=t===0?32:96;H.blit(Yr(e.icon),C-25,0),e.temp!==void 0&&Y2(H,"med",`${Math.round(e.temp)}\xB0`,C,46,"center")});break}}function Jr(H,V,e){let t=V.length;if(!t)return;let C=35,r=56,i=Math.min(...V),L=Math.max(...V),o=e==="kg"?1:2;if(L-i<o){let s=(L+i)/2;i=s-o/2,L=s+o/2}let a=t>1?119/(t-1):0,n=V.map((s,d)=>Math.round(t>1?1+d*a:61)),M=V.map(s=>Math.round(r-(s-i)/(L-i)*(r-C)));for(let s=0;s+1<t;s++){let d=(n[s]+3)*X2,l=(M[s]+2)*m0,p=(n[s+1]+3)*X2,c=(M[s+1]+2)*m0,v=Math.hypot(p-d,c-l),A=Math.max(1,Math.round(v/1.3));for(let h=1;h<A;h++){let m=Math.round((d+(p-d)*h/A)/X2-.5),u=Math.round((l+(c-l)*h/A)/m0-.5),g=(b,y)=>m>=b-1&&m<=b+6&&u>=y-1&&u<=y+4;g(n[s],M[s])||g(n[s+1],M[s+1])||H.set(m,u)}}for(let s=0;s<t;s++)H.rect(n[s],M[s],6,4)}function Tt(H,V,e){let t="";for(let C=0;C<64;C++){let r=0;for(;r<128;){let i=H[C*128+r];if(i>V&&i<=e){let L=r+1;for(;L<128;){let o=H[C*128+L];if(!(o>V&&o<=e))break;L++}t+=`M${r} ${C}h${L-r}v1h${r-L}z`,r=L}else r++}}return t}var Pt={w:1247,h:1123},A0=[560,400],P5=325,ei=15,n1=P5/2,Rt={w:4.3},Bt={y:152.5,h:20},c0={r:46.5/2},T5={x:n1-66.5/2,y:16.3,w:66.5,h:44,r:2},Ft={x:n1-61/2,y:T5.y+(T5.h-41)/2},o6={y:308.3,w:27.5,size:7},Et=360/P5,ti=A0[0]-360-16,Ci=20,Dt={black:{glass:[[0,"#55627a"],[.42,"#4b5668"],[.6,"#3f4858"],[.8,"#2f3542"],[1,"#1d212a"]],strip:["#000",.55],window:"#0b0c0e",logo:"#7f848d",rim:"#14171b",hairline:["rgba(235,240,246,0.85)","rgba(200,208,218,0.35)"],sheen:1},white:{glass:[[0,"#f0f1f3"],[.5,"#eaebed"],[1,"#dfe0e3"]],strip:["#fff",.5],window:"#060606",logo:"#9d9d9d",rim:"#b4b8bd",hairline:["rgba(255,255,255,0.95)","rgba(255,255,255,0.6)"],sheen:.55}},W7=(H=0)=>{let V=ei-H,e=H,t=P5-H;return`M${e+V} ${e}H${t-V}A${V} ${V} 0 0 1 ${t} ${e+V}V${t-V}A${V} ${V} 0 0 1 ${t-V} ${t}H${e+V}A${V} ${V} 0 0 1 ${e} ${t-V}V${e+V}A${V} ${V} 0 0 1 ${e+V} ${e}Z`};function Hi(){let H=[],e=c0.r+.2;for(let t=0;t<120;t++){let C=t/120*Math.PI*2,r=(t+1.6)/120*Math.PI*2,i=(C+r)/2,L=166+50*Math.cos(3*(i-15*Math.PI/180))+6*Math.cos(i-.9),o=Math.round(Math.max(0,Math.min(255,L))),a=`M${n1} ${n1}L${(n1+e*Math.cos(C)).toFixed(2)} ${(n1+e*Math.sin(C)).toFixed(2)}A${e} ${e} 0 0 1 ${(n1+e*Math.cos(r)).toFixed(2)} ${(n1+e*Math.sin(r)).toFixed(2)}Z`;H.push([a,`rgb(${o},${o},${Math.max(0,o-3)})`])}return H}var Vi=Hi(),ri=Array.from({length:46},(H,V)=>{let e=1.2+V*.48,t=Math.sin(V*12.9898)*43758.5453,C=t-Math.floor(t);return{r:e,light:C>.5,o:.03+C*.05}});function ii(H){let V=e=>`url(#${H(e)})`;return x`
    <!-- the disc stands a little proud of the glass -->
    <circle cx=${n1+.5} cy=${n1+1.3} r=${c0.r+.4} fill="#000" opacity="0.45" filter=${V("discShadow")} />
    <g clip-path=${V("discClip")}>
      ${Vi.map(([e,t])=>x`<path d=${e} fill=${t} />`)}
      ${ri.map(e=>x`<circle cx=${n1} cy=${n1} r=${e.r} fill="none" stroke=${e.light?"#fff":"#000"} stroke-opacity=${e.o.toFixed(3)} stroke-width="0.22" />`)}
      <circle cx=${n1} cy=${n1} r=${c0.r} fill=${V("discDome")} />
    </g>
    <!-- turned edge: dark where it faces away from the light, bright where it catches it -->
    <circle cx=${n1} cy=${n1} r=${c0.r-.3} fill="none" stroke=${V("discRim")} stroke-width="0.7" />
    <circle cx=${n1} cy=${n1} r=${c0.r-.05} fill="none" stroke="#2a2d31" stroke-opacity="0.55" stroke-width="0.18" />`}function Li(H,V){let e=r=>`url(#${V(r)})`,t=H.lcdStyle==="render",C=t?"#ffffff":"#eef5ff";return x`
    <g class="lcd" transform=${`translate(${Ft.x} ${Ft.y}) scale(${X2} ${m0})`}>
      <!-- the panel itself, dark without its backlight -->
      <rect width=${128} height=${64} fill=${t?"#0d0d0d":"#0e1014"} />
      <g class="lcd-bl" opacity="0">
        ${t?null:x`<rect width=${128} height=${64} fill=${e("backlight")} />`}
        <g filter=${t?"none":e("glow")}>
          <path class="lcd-l1" d="" fill=${C} fill-opacity="0.18" />
          <path class="lcd-l2" d="" fill=${C} fill-opacity="0.45" />
          <path class="lcd-l3" d="" fill=${C} fill-opacity="0.72" />
          <path class="lcd-l4" d="" fill=${C} />
        </g>
        ${t?null:x`<rect class="lcd-grid" width=${128} height=${64} fill=${e("grid")} opacity="0" />`}
      </g>
    </g>`}function It(H,V){let e=a=>`${V}-${a}`,t=a=>`url(#${e(a)})`,C=Dt[H.finish]??Dt.black,r=W7(),i=H.dark?.62:.34,L=x`
    ${H.trace?null:x`
        <!-- floor shadow: a wide soft one and a tight contact line under the bevel -->
        <path d=${W7(-1)} transform="translate(0 7)" fill="#000" opacity=${i} filter=${t("shadowWide")} />
        <path d=${r} transform="translate(0 1.6)" fill="#000" opacity=${i+.1} filter=${t("shadowTight")} />`}

    <!-- tempered glass -->
    <path d=${r} fill=${t("glass")} />
    <path d=${r} fill=${t("falloff")} />
    <g clip-path=${t("glassClip")}>
      <!-- matte strips printed under the glass -->
      <rect x=${n1-Rt.w/2} y="0" width=${Rt.w} height=${P5} fill=${C.strip[0]} opacity=${C.strip[1]} />
      <rect x="0" y=${Bt.y} width=${P5} height=${Bt.h} fill=${C.strip[0]} opacity=${C.strip[1]} />
    </g>

    <!-- display window -->
    <rect x=${T5.x} y=${T5.y} width=${T5.w} height=${T5.h} rx=${T5.r} fill=${C.window} />
    ${Li(H,e)}

    <!-- logotype, printed over the strip -->
    <text x=${n1} y=${o6.y} text-anchor="middle" textLength=${o6.w} lengthAdjust="spacingAndGlyphs"
      font-family="'Montserrat','Avenir Next','Avenir','Century Gothic','Helvetica Neue',Arial,sans-serif"
      font-size=${o6.size} font-weight="400" fill=${C.logo}>withings</text>

    ${ii(e)}

    <!-- the glass surface: a restrained sheen over everything under it -->
    <path d=${r} fill=${t("sheen")} opacity=${C.sheen} />
    <!-- polished bevel: a dark outer rim and a light hairline just inside it -->
    <path d=${W7(.35)} fill="none" stroke=${C.rim} stroke-width="0.7" />
    <path d=${W7(1.05)} fill="none" stroke=${t("hairline")} stroke-width="0.55" />`,o=`translate(141 146) scale(${967.5/P5} ${957.5/P5})`;return f`<svg viewBox=${H.trace?`0 0 ${Pt.w} ${Pt.h}`:`0 0 ${A0[0]} ${A0[1]}`}
    preserveAspectRatio="xMidYMid meet" role="img" aria-label="Withings Body+ scale, seen from above">
    <defs>
      <linearGradient id=${e("glass")} x1="0" x2="0" y1="0" y2="1">
        ${C.glass.map(([a,n])=>x`<stop offset=${a} stop-color=${n} />`)}
      </linearGradient>
      <!-- slightly darker towards the sides, as under a broad overhead light -->
      <radialGradient id=${e("falloff")} cx="0.5" cy="0.3" r="0.85">
        <stop offset="0.55" stop-color="#000" stop-opacity="0" />
        <stop offset="1" stop-color="#000" stop-opacity=${H.finish==="white"?.05:.18} />
      </radialGradient>
      <linearGradient id=${e("sheen")} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity="0.12" />
        <stop offset="0.22" stop-color="#fff" stop-opacity="0.05" />
        <stop offset="0.3" stop-color="#fff" stop-opacity="0.02" />
        <stop offset="0.34" stop-color="#fff" stop-opacity="0.06" />
        <stop offset="0.4" stop-color="#fff" stop-opacity="0" />
        <stop offset="1" stop-color="#fff" stop-opacity="0" />
      </linearGradient>
      <linearGradient id=${e("hairline")} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color=${C.hairline[0]} />
        <stop offset="1" stop-color=${C.hairline[1]} />
      </linearGradient>
      <radialGradient id=${e("discDome")} cx="0.42" cy="0.38" r="0.7">
        <stop offset="0" stop-color="#fff" stop-opacity="0.1" />
        <stop offset="0.7" stop-color="#fff" stop-opacity="0" />
        <stop offset="1" stop-color="#000" stop-opacity="0.08" />
      </radialGradient>
      <linearGradient id=${e("discRim")} x1="0.15" y1="0.1" x2="0.85" y2="0.9">
        <stop offset="0" stop-color="#7d8186" />
        <stop offset="0.5" stop-color="#b9bdc2" />
        <stop offset="1" stop-color="#f2f4f6" />
      </linearGradient>
      <!-- LED edge-lit backlight: a little brighter below centre, indigo towards the edges -->
      <radialGradient id=${e("backlight")} cx="0.5" cy="0.62" r="0.78">
        <stop offset="0" stop-color="#4f74e4" />
        <stop offset="0.65" stop-color="#4463d4" />
        <stop offset="1" stop-color="#3a4cb2" />
      </radialGradient>
      <!-- the gaps between dots, visible once the dots are big enough to resolve -->
      <pattern id=${e("grid")} width="1" height="1" patternUnits="userSpaceOnUse">
        <rect width="1" height="0.13" fill="#17206a" fill-opacity="0.55" />
        <rect width="0.13" height="1" fill="#17206a" fill-opacity="0.55" />
      </pattern>
      <filter id=${e("glow")} x="-10%" y="-20%" width="120%" height="140%">
        <feGaussianBlur stdDeviation="0.45 0.35" result="b" />
        <feComponentTransfer in="b" result="bb"><feFuncA type="linear" slope="0.8" /></feComponentTransfer>
        <feMerge><feMergeNode in="bb" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
      <filter id=${e("shadowWide")} x="-15%" y="-15%" width="130%" height="130%"><feGaussianBlur stdDeviation="7" /></filter>
      <filter id=${e("shadowTight")} x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="1.6" /></filter>
      <filter id=${e("discShadow")} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="0.9" /></filter>
      <clipPath id=${e("glassClip")}><path d=${r} /></clipPath>
      <clipPath id=${e("discClip")}><circle cx=${n1} cy=${n1} r=${c0.r} /></clipPath>
    </defs>
    <g transform=${H.trace?o:`translate(${ti} ${Ci}) scale(${Et})`}>${L}</g>
  </svg>`}function Nt(H,V){let e=t=>H.querySelector(t);e(".lcd-bl")?.setAttribute("opacity",V.backlight.toFixed(3)),e(".lcd-grid")?.setAttribute("opacity",V.grid.toFixed(2)),V.paths.forEach((t,C)=>e(`.lcd-l${C+1}`)?.setAttribute("d",t))}function Gt(H){let V=H.querySelector(".stage > svg");if(!V)return 0;let e=V.getBoundingClientRect().width,t=typeof devicePixelRatio=="number"?devicePixelRatio:1;return e/A0[0]*Et*X2*t}var R5="demo_withings_account",zt="demo_withings_bodyplus",Wt="demo_met_home",oi="weather.forecast_home",B1="sensor.withings_",ai=`${B1}weight`,ni="sensor.body_battery",Ut=.45359237;function T2(H){let V=Math.sin(H*12.9898+78.233)*43758.5453;return V-Math.floor(V)}var O2=H=>(Math.round(H*100)/100).toFixed(2);function qt(H,V){let e=H*V/100,t=H-e,C=.049*t;return{fat:e,lean:t,bone:C,muscle:t-C,water:.728*t}}function Mi(H){let V=[],e=new Date(H);e.setHours(0,0,0,0);for(let t=60;t>=0;t--){if(t>0&&T2(t*3.1)<.16)continue;let C=e.getTime()-t*864e5+(6.5+T2(t*7.7)*1.4)*36e5;if(C>H-15*6e4)continue;let r=72.43+t*.03+(T2(t*1.37)-.5)*.55+Math.sin(t/6)*.18;V.push({t:C,kg:Math.round(r*100)/100})}return V}function si(H,V,e,t){let C=[],r=Math.ceil(V/36e5)*36e5,i=0,L;for(let o=r;o+36e5<=e;o+=36e5){for(;i<H.length&&H[i].t<=o;)L=H[i++].kg;if(L===void 0)continue;let a=L,n=L,M=0,s=o,d=L;for(;i<H.length&&H[i].t<o+36e5;)M+=d*(H[i].t-s),s=H[i].t,d=H[i].kg,a=Math.min(a,d),n=Math.max(n,d),i++;M+=d*(o+36e5-s),L=d,C.push({start:o,end:o+36e5,mean:t(M/36e5),min:t(a),max:t(n)})}return C}function di(H){let V=[],e=Math.floor(H/36e5)*36e5;for(let t=0;t<48;t++){let C=new Date(e+t*36e5),r=C.getHours(),i=52+9*Math.sin((r-9)/24*2*Math.PI)+(T2(t)-.5)*2,L=r>=6&&r<12?r<9?"cloudy":"partlycloudy":r>=12&&r<19?"sunny":"clear-night";V.push({datetime:C.toISOString(),condition:L,temperature:Math.round(i),precipitation_probability:5,humidity:60})}return V}function Qt(H={}){let V=H.unit??"kg",e=v=>V==="lb"?v/Ut:v,t=Date.now(),C=Mi(t),r=C[C.length-1].kg,i=19.2,L=qt(r,i),o=K(R5,"Withings","","Withings",{model:null,identifiers:[["withings","12345678"]]}),a=K(zt,"Withings","Body+","Body+",{via_device_id:R5,identifiers:[["withings","f998be4b9ccc9e136fd8cd8e8e344c31ec3b271d"]]}),n=K(Wt,"Met.no","Forecast","Forecast Home",{entry_type:"service"}),M=(v,A,h,m,u={})=>({entity_id:`${B1}${v}`,state:O2(e(h)),attributes:{friendly_name:`Withings ${A}`,unit_of_measurement:V,device_class:"weight",state_class:"measurement",...u},reg:{device_id:R5,translation_key:m}}),s=[M("weight","Weight",r),M("fat_mass","Fat mass",L.fat,"fat_mass"),M("fat_free_mass","Fat free mass",L.lean,"fat_free_mass"),M("muscle_mass","Muscle mass",L.muscle,"muscle_mass"),M("bone_mass","Bone mass",L.bone,"bone_mass"),M("hydration","Hydration",L.water,"hydration"),M("weight_goal","Weight goal",70,"weight_goal"),{entity_id:`${B1}fat_ratio`,state:O2(i),attributes:{friendly_name:"Withings Fat ratio",unit_of_measurement:"%",state_class:"measurement"},reg:{device_id:R5,translation_key:"fat_ratio"}},{entity_id:`${B1}height`,state:"1.78",attributes:{friendly_name:"Withings Height",unit_of_measurement:"m",device_class:"distance",state_class:"measurement"},reg:{device_id:R5,translation_key:"height"}},{entity_id:`${B1}steps_today`,state:"6412",attributes:{friendly_name:"Withings Steps today",unit_of_measurement:"steps",state_class:"total"},reg:{device_id:R5,translation_key:"activity_steps_today"}},{entity_id:`${B1}step_goal`,state:"10000",attributes:{friendly_name:"Withings Step goal",unit_of_measurement:"steps",state_class:"measurement"},reg:{device_id:R5,translation_key:"step_goal"}},{entity_id:ni,state:"high",attributes:{friendly_name:"Body+ Battery",device_class:"enum",options:["low","medium","high"]},reg:{device_id:zt,translation_key:"battery"}},{entity_id:oi,state:"partlycloudy",attributes:{friendly_name:"Forecast Home",temperature:51,temperature_unit:"\xB0F",humidity:62,supported_features:3},reg:{device_id:Wt,platform:"met"}}],d=0,l=H.firstWeighIn??6,p=6412,c=0;return{platform:"withings",device:a,extraDevices:[o,n],entities:s,tick(v,A){d+=A,p+=A*(.6+T2(Math.floor(d))*1.6),v.set(`${B1}steps_today`,String(Math.round(p))),l>0&&d>=l&&(l=d+70+T2(++c)*30,r=Math.round((r-.04+(T2(c*5.3)-.5)*.5)*100)/100,i=Math.round((i-.03+(T2(c*9.1)-.5)*.4)*100)/100,li((h,m)=>v.set(h,m),r,i,e),C.push({t:Date.now(),kg:r}))},ws(v,A){if(A.type==="recorder/statistics_during_period"){let h=new Date(A.start_time).getTime(),m={};for(let u of A.statistic_ids)if(u===ai){let g=A.units?.mass==="lb"?b=>b/Ut:b=>b;m[u]=si(C,h,Date.now(),g)}else if(u===`${B1}steps_today`){let g=[],b=new Date(h);b.setHours(0,0,0,0);for(let y=b.getTime();y<Date.now();y+=864e5){let w=y+864e5>Date.now();g.push({start:y,end:y+864e5,change:w?p:Math.round(6200+T2(y/864e5)*5200)})}m[u]=g}return Object.keys(m).length?m:void 0}if(A.type==="call_service"&&A.domain==="weather"&&A.service==="get_forecasts"){if(A.service_data?.type!=="hourly")throw new Error("not supported");let h=[].concat(A.target?.entity_id??[])[0];return{context:{id:"demo"},response:{[h]:{forecast:di(Date.now())}}}}}}}function li(H,V,e,t){let C=qt(V,e);H(`${B1}weight`,O2(t(V))),H(`${B1}fat_ratio`,O2(e)),H(`${B1}fat_mass`,O2(t(C.fat))),H(`${B1}fat_free_mass`,O2(t(C.lean))),H(`${B1}muscle_mass`,O2(t(C.muscle))),H(`${B1}bone_mass`,O2(t(C.bone))),H(`${B1}hydration`,O2(t(C.water)))}var pi=["fat","water","bone","muscle","weather","trend","steps"],b1={on:.35,settle:1.55,blink:1.8,blinkLen:.22,weight:4.6,screen:2.6,off:.9},mi=.035,ci=.06,a6=[.52,.48],Ai="\xA0",B5={kg:1,g:.001,lb:.45359237,oz:.028349523,st:6.35029318},jt={m:1,cm:.01,mm:.001,in:.0254,ft:.3048},n6={sunny:"clear","clear-night":"clear",partlycloudy:"partly",cloudy:"cloudy",fog:"cloudy",windy:"cloudy","windy-variant":"cloudy",exceptional:"cloudy",rainy:"rain",pouring:"rain",hail:"rain",lightning:"thunder","lightning-rainy":"thunder",snowy:"snow","snowy-rainy":"snow"},ui={clear:1,partly:1.1,cloudy:1.2,rain:1.6,snow:1.7,thunder:2},u0=["withings"],p2=(H,V)=>({domains:["sensor"],platforms:u0,keys:H,patterns:[V]});function vi(H){let V=Math.sin(H*12.9898+78.233)*43758.5453;return V-Math.floor(V)}var hi=H=>1-Math.pow(1-Math.max(0,Math.min(1,H)),3),fi=H=>{let V=Math.max(0,Math.min(1,H));return V*V*(3-2*V)},q7=class q7 extends t1{constructor(){super(...arguments);this.primaryRole="weight";this.viewBox=A0;this.defaultName="Withings Body+";this.roleSpecs={fat_ratio:{...p2(["fat_ratio"],/fat_ratio$/),units:["%"]},fat_mass:p2(["fat_mass"],/(^|_)fat_mass$/),fat_free_mass:p2(["fat_free_mass"],/fat_free_mass$/),muscle_mass:p2(["muscle_mass"],/(^|_)muscle_mass$/),bone_mass:p2(["bone_mass"],/bone_mass$/),hydration:p2(["hydration"],/hydration$/),height:p2(["height"],/(^|_)height$/),steps:p2(["activity_steps_today"],/steps_today$/),step_goal:p2(["step_goal"],/step_goal$/),weight_goal:p2(["weight_goal"],/weight_goal$/),battery:{domains:["sensor"],platforms:u0,keys:["battery"],patterns:[/battery$/]},weight:{domains:["sensor"],platforms:u0,deviceClasses:["weight"],patterns:[/(^|_)weight$/],names:[/\bweight$/i],units:Object.keys(B5),filter:e=>!e.reg?.translation_key}};this.statsAt=0;this.statsSig="";this.session=[];this.target=new G7;this.level=new Float32Array(8192);this.backlight=0;this.paths=["","","",""];this.grid=0;this.settling=!1;this.screenKey=""}static getConfigElement(){return document.createElement("withings-body-plus-card-editor")}static getStubConfig(e){return T1(e,u0,t=>t.model==="body+"||/\bbody\+/.test(t.name))}getCardSize(){return 8}demoFixture(){return Qt()}hasPower(){return!1}isOn(){return!!this.seq}defaultDevice(e){let t=e2(e,u0,r=>r.model==="body+")[0];return t||Object.values(e.entities??{}).find(r=>r.platform==="withings"&&r.entity_id.startsWith("sensor.")&&/_weight$/.test(r.entity_id)&&!r.translation_key)?.device_id}extraCandidates(e){let t=this.deviceId?e.devices?.[this.deviceId]:void 0;if(!t)return[];if(t.via_device_id&&e.devices?.[t.via_device_id])return q1(e,t.via_device_id);let C=this.scaleFor(e,t.id);return C?q1(e,C):[]}scaleFor(e,t){let C=e2(e,u0,()=>!0),r=C.filter(L=>e.devices?.[L]?.via_device_id===t),i=L=>/^body/i.test(e.devices?.[L]?.model??"");return r.find(i)??C.find(L=>(e.devices?.[L]?.model??"").toLowerCase()==="body+")}accountDevice(){let e=this.eid("weight");return e?this.h?.entities?.[e]?.device_id:void 0}weatherId(){return this._config?.weather||this._config?.entities?.weather||void 0}unitOf(e){return this.ent(e)?.attributes.unit_of_measurement}massUnit(){let e=this.unitOf("weight");return e&&B5[e]?e:"kg"}lcdUnit(){let e=this.massUnit();return e==="lb"||e==="st"?e:"kg"}toLcd(e,t=this.lcdUnit()){return e*B5[this.massUnit()]/B5[t]}weight(){return this.num("weight")}mass(e){let t=this.num(e),C=B5[this.unitOf(e)??"kg"],r=B5[this.massUnit()];return t===void 0||!C||!r?void 0:t*C/r}fatPct(){let e=this.num("fat_ratio");if(e!==void 0)return e;let t=this.mass("fat_mass"),C=this.weight();return t!==void 0&&C?t/C*100:void 0}waterPct(){let e=this.mass("hydration"),t=this.weight();return e!==void 0&&t?e/t*100:void 0}bmi(){let e=this.weight(),t=this.num("height"),C=jt[this.unitOf("height")??"m"];if(e===void 0||t===void 0||!C)return;let r=t*C;return r>.5?e*B5[this.massUnit()]/(r*r):void 0}stepGoal(){return this.num("step_goal")??1e4}batteryLow(){return this.st("battery")==="low"}shortname(){let e=this._config?.shortname?.trim();if(e)return e.slice(0,3);let t=this.accountDevice(),C=t?this.h?.devices?.[t]:void 0,r=(C?.name_by_user||C?.name||"").trim(),i=r&&!/^withings\b/i.test(r)?r:this.h?.user?.name;if(!i)return;let L=i.normalize("NFD").replace(new RegExp("\\p{M}","gu"),"").replace(/[^A-Za-z ]+/g," ").trim().split(/\s+/).filter(Boolean);if(!L.length)return;let o=L.length>1?L[0][0]+L[L.length-1].slice(0,2):L[0].slice(0,3);return o.charAt(0).toUpperCase()+o.slice(1).toLowerCase()}static levelsFrom(e){let t=[],C,r;for(let i of e){let L=typeof i.mean=="number"?i.mean:void 0;if(L===void 0)continue;let o=typeof i.min=="number"?i.min:L;if((typeof i.max=="number"?i.max:L)-o>.001){r??=i.start;continue}(C===void 0||Math.abs(L-C)>.001)&&(t.push({t:r??i.start,v:L,precise:!1}),C=L),r=void 0}return t}history(){let e=[...this.levels??[]],t=.004;for(let i of this.session){let L=e[e.length-1];(!L||i.t>L.t&&(Math.abs(i.v-L.v)>t||i.t-L.t>36e5))&&e.push(i)}let C=this.weight(),r=this.ent("weight");if(C!==void 0&&r){let i=Date.parse(r.last_changed),L=e[e.length-1];!L||Math.abs(L.v-C)>t?e.push({t:Number.isFinite(i)?i:Date.now(),v:C,precise:!0}):!L.precise&&Number.isFinite(i)&&i>=L.t&&i<L.t+36e5&&(e[e.length-1]={...L,t:i,precise:!0})}return e}latest(){let e=this.history();return{at:e[e.length-1],prev:e[e.length-2]}}whenText(e){let t=this.h?.locale?.language||void 0,C=new Date(e.t),r=new Date(e.t);r.setHours(0,0,0,0);let i=Math.round((D1(0).getTime()-r.getTime())/864e5),L;try{L=e.precise?C.toLocaleTimeString(t,{hour:"numeric",minute:"2-digit"}):`~${C.toLocaleTimeString(t,{hour:"numeric"})}`}catch{L=`${C.getHours()}:${String(C.getMinutes()).padStart(2,"0")}`}if(L=L.replace(/\s/g,Ai),i<=0)return`Today, ${L}`;if(i===1)return`Yesterday, ${L}`;try{return i<7?`${C.toLocaleDateString(t,{weekday:"long"})}, ${L}`:C.toLocaleDateString(t,{day:"numeric",month:"short",year:i>300?"numeric":void 0})}catch{return C.toDateString()}}signed(e,t=1){let C=this.fmt(Math.abs(e),t);return e>0?`+${C}`:e<0?`\u2212${C}`:C}willUpdate(e){super.willUpdate(e),this.detectWeighIn(),this.maybeFetchStats()}async maybeFetchStats(){let e=this.h,t=this.eid("weight");if(!e||!t||!e.states[t])return;let C=this.massUnit(),r=this.eid("steps"),i=`${t}|${C}|${r}`;if(!(i===this.statsSig&&Date.now()-this.statsAt<30*6e4)){this.statsSig=i,this.statsAt=Date.now();try{let L=new Date(Date.now()-5184e6),o=await j1(e,[t],L,"hour",["mean","min","max"],30*6e4,{mass:C});if(i!==this.statsSig)return;if(this.levels=q7.levelsFrom(o[t]??[]),r){let a=await j1(e,[r],D1(2),"day",["change"],18e5);if(i!==this.statsSig)return;let n=D1(1).toDateString(),M=(a[r]??[]).find(s=>z2(s.start,e.config.time_zone).toDateString()===n);this.stepsYesterday=typeof M?.change=="number"?M.change:void 0}this.bump()}catch(L){console.debug("[animated-appliances] withings statistics unavailable",L)}}}async fetchForecast(){let e=this.h,t=this.weatherId();if(!(!e||!t||!e.states[t])&&!(this.forecast?.id===t&&Date.now()-this.forecast.at<30*6e4)){for(let C of["hourly","twice_daily","daily"])try{let i=(await e.callWS({type:"call_service",domain:"weather",service:"get_forecasts",service_data:{type:C},target:{entity_id:t},return_response:!0}))?.response?.[t]?.forecast;if(Array.isArray(i)&&i.length){this.forecast={id:t,at:Date.now(),kind:C,list:i};return}}catch{}this.forecast={id:t,at:Date.now(),kind:"none",list:[]}}}weatherSlots(){let e=this.weatherId(),t=e?this.h?.states[e]:void 0;if(!t||!H1(t))return;let r=D1(new Date().getHours()>=19?-1:0),i=r.getTime()+864e5,L=this.forecast?.id===e?this.forecast:void 0,o=M=>{let s=new Map;for(let d of M){let l=n6[d]??"cloudy";s.set(l,(s.get(l)??0)+ui[l])}return[...s.entries()].sort((d,l)=>l[1]-d[1])[0]?.[0]??"cloudy"},a=M=>Number.isFinite(Number(M))&&M!==null&&M!==""?Number(M):void 0,n=()=>({icon:n6[t.state]??"cloudy",temp:a(t.attributes.temperature)});if(L?.kind==="hourly"){let M=(l,p)=>{let c=L.list.filter(A=>{let h=new Date(A.datetime);return h.getTime()>=r.getTime()&&h.getTime()<i&&h.getHours()>=l&&h.getHours()<p});if(!c.length)return;let v=c.map(A=>a(A.temperature)).filter(A=>A!==void 0);return{icon:o(c.map(A=>A.condition)),temp:v.length?v.reduce((A,h)=>A+h,0)/v.length:void 0}},s=M(6,12)??n(),d=M(12,21)??s;return[s,d]}if(L&&L.list.length){let M=L.list.find(p=>{let c=new Date(p.datetime).getTime();return c>=r.getTime()&&c<i&&p.is_daytime!==!1})??L.list[0],s=a(M.temperature),d=a(M.templow),l=n6[M.condition]??"cloudy";return s!==void 0&&d!==void 0?[{icon:l,temp:d+(s-d)*.45},{icon:l,temp:d+(s-d)*.9}]:[{icon:l,temp:s},{icon:l,temp:s}]}}detectWeighIn(){let e=this.h;if(!e)return;let t=["weight","fat_ratio","fat_mass","muscle_mass","bone_mass","hydration"],C=new Map;for(let o of t){let a=this.eid(o);a&&C.set(a,e.states[a])}let r=this.prevSnap;if(this.prevSnap=C,!r)return;let i=!1;for(let[o,a]of C){let n=r.get(o);if(!a||!n||a===n||!H1(a)||!H1(n)||a.state===n.state||a.attributes.unit_of_measurement!==n.attributes.unit_of_measurement)continue;let M=Date.parse(a.last_changed);Number.isFinite(M)&&Math.abs(Date.now()-M)>30*6e4||(i=!0)}if(!i)return;let L=this.weight();L!==void 0&&(this.session=[...this.session.slice(-7),{t:Date.now(),v:L,precise:!0}]),clearTimeout(this.startTimer),this.startTimer=setTimeout(()=>this.play(!1),900)}screenList(){let e=this._config?.screens;return Array.isArray(e)?e.filter(t=>typeof t=="string"):pi}buildScreens(e){let t=[],C=e==="st"?"lb":e,r=L=>(Math.round(L*10)/10).toFixed(1),i=L=>{let o=this.mass(L);return o===void 0?void 0:this.toLcd(o,C)};for(let L of this.screenList())switch(L){case"fat":{let o=this.fatPct();o!==void 0&&t.push({kind:"value",label:"fat (%)",value:r(o)});break}case"water":{let o=this.waterPct();o!==void 0&&t.push({kind:"value",label:"water (%)",value:r(o)});break}case"bone":{let o=i("bone_mass");o!==void 0&&t.push({kind:"value",label:`bone (${C})`,value:r(o)});break}case"muscle":{let o=i("muscle_mass");o!==void 0&&t.push({kind:"value",label:`muscle (${C})`,value:r(o)});break}case"bmi":{let o=this.bmi();o!==void 0&&t.push({kind:"value",label:"BMI",value:r(o)});break}case"weather":{let o=this.weatherId();o&&H1(this.h?.states[o])&&t.push("weather");break}case"trend":{let o=this.history().slice(-8);if(o.length>=2){let a=e==="kg"?.1:.2,n=d=>e==="st"?this.toLcd(d,"lb"):this.toLcd(d,e),M=Math.round((n(o[o.length-1].v)-n(o[o.length-2].v))/a)*a,s=Math.abs(M)<1e-6?"0.0":`${M>0?"+":"-"}${Math.abs(M).toFixed(1)}`;t.push({kind:"trend",unit:e,points:o.map(d=>n(d.v)),delta:s})}break}case"steps":{let o=this.stepsYesterday??this.num("steps");o!==void 0&&t.push({kind:"steps",steps:o,goal:this.stepGoal()});break}}return t}play(e){if(clearTimeout(this.startTimer),!this.animationsEnabled||!this.h)return;let t=this.lcdUnit(),C=this.buildScreens(t);C.includes("weather")&&this.fetchForecast(),this.grid=this.gridFor(),this.level.fill(0),this.screenKey="";let r=this.weight();this.seq={t0:performance.now(),seed:Math.floor(Math.random()*1e6),unit:t,weight:r===void 0?void 0:this.toLcd(r,t),name:this.shortname(),lowBattery:this.batteryLow(),replay:e,screens:C,total:b1.weight+C.length*b1.screen+b1.off},this.bump()}handleStageTap(){let e=this._config?.stage_tap;return e==="more-info"||e==="none"||!this.animationsEnabled?!1:(this.play(!0),!0)}settleDigits(e,t){let C=e.weight;if(C===void 0)return;if(t>=b1.settle)return z7(C,e.unit);let r=Math.floor(t/.125),i=r*.125,L=e.unit==="kg"?.8:e.unit==="lb"?1.8:.13,o=-L*Math.exp(-i/.2),a=(vi(e.seed+r)*2-1)*L*.6*Math.exp(-i/.42);return z7(Math.max(0,C+o+a),e.unit)}screenAt(e,t){if(t<b1.weight){let L=t>=b1.blink&&t<b1.blink+b1.blinkLen,o;return e.lowBattery&&(o=t%(a6[0]+a6[1])<a6[0]?"low-off":"low"),{kind:"weight",unit:e.unit,digits:L?"":this.settleDigits(e,t)??"--.-",name:t>=b1.blink+b1.blinkLen?e.name:void 0,battery:o}}if(!e.screens.length)return this.screenAt(e,b1.weight-.01);let C=Math.min(e.screens.length-1,Math.floor((t-b1.weight)/b1.screen)),r=e.screens[C];if(r!=="weather")return r;let i=this.weatherSlots();return i?{kind:"weather",slots:i}:{kind:"weather",slots:[{icon:"cloudy"},{icon:"cloudy"}]}}backlightAt(e,t){if(t<b1.on)return hi(t/b1.on);let C=e.total-b1.off;return t>C?1-fi((t-C)/b1.off):1}stillScreen(){let e=this.weight();if(e===void 0)return;let t=this.lcdUnit();return{kind:"weight",unit:t,digits:z7(this.toLcd(e,t),t),name:this.shortname(),battery:this.batteryLow()?"low":void 0}}gridFor(){let e=Gt(this.renderRoot);return Math.max(0,Math.min(1,(e-2.2)/2))}renderPaths(){let e=[[.06,.32],[.32,.58],[.58,.86],[.86,1]];this.paths=e.map(([t,C])=>Tt(this.level,t,C))}paint(){Nt(this.renderRoot,{backlight:this.backlight,paths:this.paths,grid:this.grid})}stepPixels(e){let t=1-Math.exp(-e/mi),C=1-Math.exp(-e/ci),r=this.target.d,i=this.level,L=!1;for(let o=0;o<i.length;o++){let a=r[o],n=i[o];if(n===a)continue;let M=n+(a-n)*(a>n?t:C);Math.abs(a-M)<.03&&(M=a),i[o]=M,L=!0}return L}wantsAnimation(){return!!this.seq||this.settling}onFrame(e,t){let C=this.seq,r=this.backlight;if(C){let L=(t-C.t0)/1e3;if(L>=C.total){this.seq=void 0,this.backlight=0,this.settling=!1,this.paint(),this.bump();return}let o=this.screenAt(C,L),a=o?JSON.stringify(o):"";a!==this.screenKey&&(this.screenKey=a,o?L6(this.target,o):this.target.clear()),this.backlight=this.backlightAt(C,L)}let i=this.stepPixels(e);this.settling=i,i&&this.renderPaths(),(i||this.backlight!==r)&&this.paint()}updated(e){if(super.updated(e),!this.animationsEnabled){this.seq=void 0;let t=this.stillScreen();t?L6(this.target,t):this.target.clear(),this.level.set(this.target.d),this.backlight=t?1:0,this.renderPaths()}this.grid=this.gridFor(),this.paint()}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.startTimer)}statusText(){let e=this.ent("weight");if(!e)return"Not found";if(e.state==="unavailable")return"Withings unavailable";if(e.state==="unknown")return"No recent weigh-in";if(this.seq)return this.seq.replay?"Replaying the last weigh-in":"New weigh-in";let{at:t}=this.latest(),C=!!this.levels?.length||this.session.length>0,r=t?this.whenText(t).replace(/^(Today|Yesterday)/,L=>L.toLowerCase()):"",i=[t?`${C?"Weighed":"Updated"} ${r}`:"Waiting for a weigh-in"];return this.batteryLow()&&i.push("battery low"),i.join(" \xB7 ")}alerts(){let e=[];return this.batteryLow()&&e.push({icon:t2,text:"The scale\u2019s batteries are low. Replace the four AAA cells soon."}),this.st("weight")==="unknown"&&e.push({tone:"info",text:"No weigh-in in the last 14 days, so Withings reports no weight."}),e}stats(){let e=this.massUnit(),t=[],C=this.weight(),r=this.fatPct();if(r!==void 0){let s=this.mass("fat_mass");t.push({key:"fat",icon:T8,label:"Body fat",value:this.fmt(r,1),unit:"%",sub:s!==void 0?`${this.fmt(s,1)} ${e} fat mass`:void 0,entity:this.eid("fat_ratio")??this.eid("fat_mass")})}let i=this.mass("muscle_mass");i!==void 0&&t.push({key:"muscle",icon:w8,label:"Muscle",value:this.fmt(i,1),unit:e,sub:C?`${this.fmt(i/C*100,0)} % of weight`:void 0,entity:this.eid("muscle_mass")});let L=this.waterPct();L!==void 0&&t.push({key:"water",icon:c5,label:"Water",value:this.fmt(L,1),unit:"%",sub:`${this.fmt(this.mass("hydration"),1)} ${e}`,entity:this.eid("hydration")});let o=this.mass("bone_mass");o!==void 0&&t.push({key:"bone",icon:k8,label:"Bone",value:this.fmt(o,1),unit:e,entity:this.eid("bone_mass")});let a=this.bmi();if(a!==void 0){let s=(this.num("height")??0)*(jt[this.unitOf("height")??"m"]??1);t.push({key:"bmi",icon:$8,label:"BMI",value:this.fmt(a,1),sub:`Height ${this.fmt(s,2)} m`,entity:this.eid("height")})}let n=this.mass("weight_goal");if(n!==void 0&&t.length<6){let s=C!==void 0?C-n:void 0;t.push({key:"goal",icon:F8,label:"Goal",value:this.fmt(n,1),unit:e,sub:s===void 0?void 0:Math.abs(s)<.05?"Reached":`${this.fmt(Math.abs(s),1)} ${e} to ${s>0?"lose":"gain"}`,entity:this.eid("weight_goal")})}let M=this.num("steps");return M!==void 0&&t.length<6&&t.push({key:"steps",icon:R8,label:"Steps today",value:this.fmt(M,0),sub:`Goal ${this.fmt(this.stepGoal(),0)}`,entity:this.eid("steps")}),t}renderStage(){let e=this._config?.finish==="white"?"white":"black";return It({finish:e,dark:this.dark},this.uid)}renderOverlay(){if(!this.ent("weight"))return Z;let t=this.weight(),{at:C,prev:r}=this.latest(),i=t!==void 0&&r?t-r.v:void 0;return f`<div class="hero left" style="max-width:31%">
      <div class="big">${t!==void 0?f`${this.fmt(t,1)}<span class="u">${this.massUnit()}</span>`:"\u2014"}</div>
      ${C&&t!==void 0?f`<div class="cap">${this.whenText(C)}</div>`:Z}
      ${i!==void 0?f`<div class="cap2">${Math.abs(i)<.05?"Same as last time":`${this.signed(i)} ${this.massUnit()} since last`}</div>`:Z}
    </div>`}};q7.styles=[V1,d1,G`
      :host {
        --aa-accent: #3f63d6;
      }
    `];var U7=q7;var F5=40,v0=class{constructor(V){this.spec=V;this.level=0;this.t=0;this.drying=0;let e=V.seed??1;this.harmonics=[[2,.13,e*1.7],[3,.09,e*2.9],[5,.05,e*4.1],[7,.028,e*.6],[11,.012,e*3.3]]}step(V,e){this.t+=V,this.drying=Math.max(0,Math.min(1,this.drying+(e?-V:V)/.8));let t=this.level;if(e){let C=this.spec.spread??16,r=(1-this.level)*(1/C)*2.4;this.level=Math.min(1,this.level+Math.max(r,.004)*V)}else this.level=Math.max(0,this.level-V/(this.spec.dry??9));return this.level!==t||e&&this.level>0}settle(V){this.level=V?1:0,this.drying=V?0:1}get wet(){return this.level>.002}radius(V){let e=this.level<1?.03:.008,t=1;for(let[i,L,o]of this.harmonics)t+=L*Math.sin(i*V+o);let C=V/(Math.PI*2),r=this.spec.seed??1;return t+=e*((1-C)*Z2(V*1.7+this.t*.35,r)+C*Z2((V-Math.PI*2)*1.7+this.t*.35,r)),.55+(t-.55)*(.6+.4*this.level)}centre(){let{cx:V,cy:e,from:t}=this.spec;if(!t)return[V,e];let C=this.level*this.level*(3-2*this.level),r=Math.pow(C,1+((this.spec.recede??1)-1)*this.drying);return[t[0]+(V-t[0])*r,t[1]+(e-t[1])*r]}points(V=1){let{rx:e,squash:t,project:C}=this.spec,[r,i]=this.centre(),L=e*Math.sqrt(this.level)*V,o=[];for(let a=0;a<F5;a++){let n=a/F5*Math.PI*2,M=this.radius(n)*L;o.push(C?C(r+Math.cos(n)*M,i+Math.sin(n)*M):[r+Math.cos(n)*M,i+Math.sin(n)*M*t])}return o}outline(V=1){if(!this.wet)return"M0 0Z";let e=this.points(V),t=r=>r.toFixed(2),C=`M${t(e[0][0])} ${t(e[0][1])}`;for(let r=0;r<F5;r++){let i=e[(r-1+F5)%F5],L=e[r],o=e[(r+1)%F5],a=e[(r+2)%F5],n=L[0]+(o[0]-i[0])/6,M=L[1]+(o[1]-i[1])/6,s=o[0]-(a[0]-L[0])/6,d=o[1]-(a[1]-L[1])/6;C+=` C${t(n)} ${t(M)} ${t(s)} ${t(d)} ${t(o[0])} ${t(o[1])}`}return`${C}Z`}path2d(){return this.wet&&typeof Path2D<"u"?new Path2D(this.outline(.98)):void 0}sample(V=.5){let{rx:e,squash:t,project:C}=this.spec,[r,i]=this.centre(),L=Math.random()*Math.PI*2,o=Math.sqrt(Math.random())*e*Math.sqrt(this.level)*V;return C?C(r+Math.cos(L)*o,i+Math.sin(L)*o):[r+Math.cos(L)*o,i+Math.sin(L)*o*t]}};function Q7(H,V){let e=t=>`${H}-pd-${t}`;return x`
    <!-- far water reflects the room (Fresnel), near water shows the darkened floor through it -->
    <linearGradient id=${e("water")} x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stop-color=${V?"#8fa6bd":"#e9f1f8"} stop-opacity=${V?.3:.62} />
      <stop offset="0.45" stop-color=${V?"#55687c":"#b9c9d8"} stop-opacity=${V?.2:.3} />
      <stop offset="1" stop-color=${V?"#1c2630":"#7f93a6"} stop-opacity=${V?.3:.22} />
    </linearGradient>
    <radialGradient id=${e("wet")} cx="0.5" cy="0.5" r="0.5">
      <stop offset="0.7" stop-color="#000" stop-opacity=${V?.32:.16} />
      <stop offset="1" stop-color="#000" stop-opacity="0" />
    </radialGradient>
    <radialGradient id=${e("glint")} cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#fff" stop-opacity=${V?.32:.75} />
      <stop offset="1" stop-color="#fff" stop-opacity="0" />
    </radialGradient>
  `}function j7(H,V,e,t){let C=r=>`${H}-pd-${r}`;return x`<g class=${V}>
    <clipPath id=${C(`clip-${V}`)}><path class="pd-clip" d="M0 0Z" /></clipPath>
    <path class="pd-wet" d="M0 0Z" fill=${`url(#${C("wet")})`} />
    <path class="pd-water" d="M0 0Z" fill=${`url(#${C("water")})`} />
    <g clip-path=${`url(#${C(`clip-${V}`)})`}>
      ${t}
      <ellipse class="pd-glint" cx=${e.x} cy=${e.y} rx=${e.rx} ry=${e.ry} fill=${`url(#${C("glint")})`} />
    </g>
    <path class="pd-edge" d="M0 0Z" fill="none" stroke="#fff" stroke-opacity="0.55" stroke-width="0.7" />
    <path class="pd-rim" d="M0 0Z" fill="none" stroke="#000" stroke-opacity="0.18" stroke-width="0.9" />
  </g>`}function h0(H,V,e,t=.5){let C=H.querySelector(`.${V}`);if(!C)return;let r=e.outline();for(let o of[".pd-water",".pd-clip",".pd-edge",".pd-rim"])C.querySelector(o)?.setAttribute("d",r);C.querySelector(".pd-wet")?.setAttribute("d",e.outline(1.07)),C.querySelector(".pd-glint")?.setAttribute("opacity",(.7+.3*t).toFixed(3)),C.style.opacity=e.wet?String(Math.min(1,e.level*4)):"0";let i=C.querySelector(".pd-edge"),L=C.querySelector(".pd-rim");i&&(i.style.clipPath=`inset(0 0 ${52 .toFixed(0)}% 0)`),L&&(L.style.clipPath="inset(48% 0 0 0)")}var F={r:25,height:15.02,rimTop:5.36,capBottom:2.2,lipInner:23.5,footR:19.2,footWallR:19.95,footWallTop:1.3,footFilletR:22.4,probeX:18.3,probeR:2.1,probeBottom:.3,probeTop:1.7},xi=[[0,0],[4,.04],[8,.21],[11,.44],[14,.84],[16.6,1.34],[18.5,1.88],[19.61,2.3],[20.57,2.76],[21.36,3.22],[22.01,3.68],[22.56,4.14],[23.02,4.6],[23.41,5.06],[23.74,5.52],[24.01,5.98],[24.24,6.44],[24.44,6.9],[24.6,7.36],[24.72,7.82],[24.82,8.28],[24.89,8.74],[24.95,9.2],[25,9.66]];function gi(H,V,e,t,C){let r=(v,A,h)=>v+Math.sqrt(Math.max(1e-9,Math.hypot(h[0]-A[0],h[1]-A[1]))),L=r(0,H,V),o=r(L,V,e),a=r(o,e,t),n=L+(o-L)*C,M=(v,A,h,m)=>[((m-n)*v[0]+(n-h)*A[0])/(m-h),((m-n)*v[1]+(n-h)*A[1])/(m-h)],s=M(H,V,0,L),d=M(V,e,L,o),l=M(e,t,o,a),p=M(s,d,0,o),c=M(d,l,L,a);return M(p,c,L,o)}function Zi(){let H=F.height,V=xi.map(([A,h])=>[A,H-h]),e=[[-V[1][0],V[1][1]],...V,[F.r,V[V.length-1][1]-.46]],t=[];for(let A=1;A<e.length-2;A++)for(let h=0;h<40;h++)t.push(gi(e[A-1],e[A],e[A+1],e[A+2],h/40));t.push(V[V.length-1]);let C=[0];for(let A=1;A<t.length;A++)C.push(C[A-1]+Math.hypot(t[A][0]-t[A-1][0],t[A][1]-t[A-1][1]));let r=C[C.length-1],i=400,L=r/i,o=new Float64Array(i+1),a=0;for(let A=0;A<=i;A++){let h=A*L;for(;a<C.length-2&&C[a+1]<h;)a++;let m=t[Math.max(0,a-1)],u=t[Math.min(t.length-1,a+1)];o[A]=Math.atan2(-(u[1]-m[1]),u[0]-m[0])}o[0]=0,o[i]=Math.PI/2;let n=.7,M=Math.ceil(3*n/L),s=new Float64Array(i+1);for(let A=0;A<=i;A++){let h=0,m=0;for(let u=-M;u<=M;u++){let g=A+u,b=g<0?-o[-g]:g>i?Math.PI-o[2*i-g]:o[g],y=Math.exp(-.5*(u*L/n)**2);h+=y*b,m+=y}s[A]=h/m}let d=new Float64Array(i+1),l=new Float64Array(i+1);for(let A=0;A<i;A++){let h=(s[A]+s[A+1])/2;d[A+1]=d[A]+Math.cos(h)*L,l[A+1]=l[A]+Math.sin(h)*L}let p=F.r/d[i],c=(F.height-F.rimTop)/l[i],v=new Float64Array(i+1);for(let A=0;A<=i;A++)d[A]*=p,v[A]=F.height-l[A]*c;return{rs:d,hs:v,phis:s}}var W1=Zi(),m2=4e3,O3=new Float64Array(m2+1),T3=new Float64Array(m2+1);(()=>{let H=0;for(let V=0;V<=m2;V++){let e=V/m2*F.r;for(;H<W1.rs.length-2&&W1.rs[H+1]<e;)H++;let t=W1.rs[H],C=W1.rs[H+1],r=C>t?Math.min(1,Math.max(0,(e-t)/(C-t))):0;O3[V]=W1.hs[H]+(W1.hs[H+1]-W1.hs[H])*r,T3[V]=W1.phis[H]+(W1.phis[H+1]-W1.phis[H])*r}O3[m2]=F.rimTop,T3[m2]=Math.PI/2})();function K7(H){let V=Math.min(F.r,Math.max(0,H))/F.r*m2,e=Math.min(m2-1,V|0),t=V-e;return O3[e]+(O3[e+1]-O3[e])*t}function Yt(H){let V=Math.min(F.r,Math.max(0,H))/F.r*m2,e=Math.min(m2-1,V|0),t=V-e;return T3[e]+(T3[e+1]-T3[e])*t}function Xt(H=4){let V=[];for(let e=0;e<W1.rs.length;e+=H)V.push([W1.rs[e],W1.hs[e]]);return V.push([F.r,F.rimTop]),V}function R3(H){let V=F;if(H<=V.footR)return 0;if(H<=V.footWallR)return(H-V.footR)/(V.footWallR-V.footR)*.5;if(H<=V.footWallR+.05)return .5+(H-V.footWallR)/.05*(V.footWallTop-.5);if(H<V.footFilletR){let e=(V.footFilletR-H)/(V.footFilletR-V.footWallR-.05);return V.footWallTop+(V.capBottom-V.footWallTop)*Math.sqrt(Math.max(0,1-e*e))}return V.capBottom}function Jt(H){return(R3(H+.01)-R3(H-.01))/(2*.01)}var Kt=[0,.0235,.0453,.0671,.0872,.1091,.1275,.146,.1644,.1829,.1997,.2164,.2315,.2466,.2601,.2718,.2836,.2936,.302,.3087,.3104,.3104,.3087,.302,.2919,.2785,.2584,.2349,.198,.1409,0],P3={height:10.96,cutScale:.476,cutDrop:1.65,tipZ:-5.48};function eC(H,V){let e=Kt.length-1,t=P3.height*H,C=.688,r=.3104,i=[];for(let a=0;a/e<C;a++)i.push([Kt[a]*t,V+a/e*t]);let L=2.15;for(let a=0;a<=24;a++){let n=a/24*(Math.PI/2),M=r*Math.pow(Math.cos(n),2/L),s=Math.pow(Math.sin(n),2/L);i.push([M*t,V+(C+s*(1-C))*t])}let o=i.slice(1,-1).reverse().map(([a,n])=>[-a,n]);return[...i,...o]}var tC=eC(1,P3.tipZ),CC=eC(P3.cutScale,P3.tipZ+P3.cutDrop);function s6(H,V,e){let t=1/0,C=!1;for(let r=0,i=H.length-1;r<H.length;i=r++){let[L,o]=H[r],[a,n]=H[i];o>e!=n>e&&V<(a-L)*(e-o)/(n-o)+L&&(C=!C);let M=a-L,s=n-o,d=Math.max(0,Math.min(1,((V-L)*M+(e-o)*s)/(M*M+s*s))),l=V-(L+M*d),p=e-(o+s*d);t=Math.min(t,l*l+p*p)}return(C?-1:1)*Math.sqrt(t)}var f0=[0,K7(6.8),6.8];function B3(H){let V=H.elevation*Math.PI/180,e=[0,-Math.sin(V),-Math.cos(V)],t=[0,Math.cos(V),-Math.sin(V)],C=[1,0,0],r=Number.isFinite(H.distance),i=r?H.distance:5e3;return{o:[H.target[0]-e[0]*i,H.target[1]-e[1]*i,H.target[2]-e[2]*i],right:C,up:t,fwd:e,focal:r?H.scale*H.distance:0,scale:H.scale,cx:H.at[0],cy:H.at[1]}}var M6=(H,V)=>H[0]*V[0]+H[1]*V[1]+H[2]*V[2];function Y7(H,V){let e=[V[0]-H.o[0],V[1]-H.o[1],V[2]-H.o[2]],t=M6(e,H.fwd),C=M6(e,H.right),r=M6(e,H.up);return H.focal?[H.cx+H.focal*C/t,H.cy-H.focal*r/t,t]:[H.cx+H.scale*C,H.cy-H.scale*r,t]}function d6(H,V,e){if(H.focal){let r=(V-H.cx)/H.focal,i=-(e-H.cy)/H.focal,L=[H.fwd[0]+r*H.right[0]+i*H.up[0],H.fwd[1]+r*H.right[1]+i*H.up[1],H.fwd[2]+r*H.right[2]+i*H.up[2]],o=Math.hypot(L[0],L[1],L[2]);return{o:H.o,d:[L[0]/o,L[1]/o,L[2]/o]}}let t=(V-H.cx)/H.scale,C=-(e-H.cy)/H.scale;return{o:[H.o[0]+t*H.right[0]+C*H.up[0],H.o[1]+t*H.right[1]+C*H.up[1],H.o[2]+t*H.right[2]+C*H.up[2]],d:H.fwd}}function HC(H,V){let e=1/0,t=1/0,C=-1/0,r=-1/0,i=[...Xt(8),[F.r,F.capBottom],[F.footR,0]];for(let[L,o]of i){let a=V===void 0?o:2*V-o;for(let n=0;n<96;n++){let M=n/96*Math.PI*2,[s,d]=Y7(H,[L*Math.cos(M),a,L*Math.sin(M)]);e=Math.min(e,s),t=Math.min(t,d),C=Math.max(C,s),r=Math.max(r,d)}}return{x:e,y:t,w:C-e,h:r-t}}function VC(H,V=0){let e=[];for(let[t,C]of[...Xt(10),[F.r,F.capBottom]])for(let r=0;r<120;r++){let i=r/120*Math.PI*2,L=Y7(H,[(t+V)*Math.cos(i),C,(t+V)*Math.sin(i)]);e.push([L[0],L[1]])}return yi(e)}function yi(H){let V=[...H].sort((r,i)=>r[0]-i[0]||r[1]-i[1]),e=(r,i,L)=>(i[0]-r[0])*(L[1]-r[1])-(i[1]-r[1])*(L[0]-r[0]),t=[];for(let r of V){for(;t.length>=2&&e(t[t.length-2],t[t.length-1],r)<=0;)t.pop();t.push(r)}let C=[];for(let r=V.length-1;r>=0;r--){let i=V[r];for(;C.length>=2&&e(C[C.length-2],C[C.length-1],i)<=0;)C.pop();C.push(i)}return[...t.slice(0,-1),...C.slice(0,-1)]}function LC(H,V){let e=H*Math.PI/180,t=V*Math.PI/180;return[Math.sin(e)*Math.cos(t),Math.sin(t),Math.cos(e)*Math.cos(t)]}function E5(H,V,e,t){let C=e*Math.PI/180;return{d:LC(H,V),cosIn:Math.cos(C*.55),cosOut:Math.cos(C*1.25),L:t,omega:2*Math.PI*(1-Math.cos(C))}}function Si(H,V,e,t,C){let i=Math.max(e,t)*1.3*Math.PI/180;return{d:LC(H,V),cosIn:Math.cos(i),cosOut:Math.cos(i),L:C,omega:4*e*t/32400*Math.PI*Math.PI*Math.cos(V*Math.PI/180),rect:{az:H,el:V,hw:e,hh:t}}}var oC={zenith:[.98,.98,1],horizon:[.5,.5,.52],ground:[.34,.27,.2],lights:[E5(-38,42,17,[4.4,4.4,4.5]),E5(170,64,24,[2,2,2]),E5(108,14,8,[2.8,2.8,2.9]),Si(174.5,28.5,4.5,3.2,[12,12,12.4])],exposure:1},aC={zenith:[.42,.42,.45],horizon:[.11,.11,.125],ground:[.09,.07,.05],lights:[E5(-38,42,17,[4.6,4.35,4.05]),E5(170,64,24,[1,.97,.93]),E5(108,14,8,[1.9,1.85,1.8]),E5(171.3,28,2.2,[6.4,5,3.5])],exposure:1},_1=(H,V,e)=>{let t=Math.min(1,Math.max(0,(e-H)/(V-H)));return t*t*(3-2*t)};function A6(H,V,e,t=!0){let C=V[1],r=_1(.57,.94,C),i=.8+.2*_1(0,.2,C),L=_1(-.07,.07,C),o=.55+.45*Math.min(1,1+C);for(let a=0;a<3;a++){let n=H.horizon[a]*i+(H.zenith[a]-H.horizon[a]*i)*r;e[a]=H.ground[a]*o*(1-L)+n*L}if(!t)return e;for(let a of H.lights){let n=V[0]*a.d[0]+V[1]*a.d[1]+V[2]*a.d[2];if(n<=a.cosOut&&!a.rect)continue;let M;if(a.rect){if(n<a.cosOut)continue;let s=Math.atan2(V[0],V[2])*180/Math.PI,d=Math.asin(Math.max(-1,Math.min(1,C)))*180/Math.PI,l=s-a.rect.az;l-=360*Math.round(l/360);let p=d-a.rect.el,c=.35;if(M=_1(a.rect.hw+c,a.rect.hw-c,Math.abs(l))*_1(a.rect.hh+c,a.rect.hh-c,Math.abs(p)),M*=1-.9*(1-_1(.18,.32,Math.abs(l)))-.9*(1-_1(.16,.3,Math.abs(p))),M<=0)continue}else M=_1(a.cosOut,a.cosIn,n);e[0]+=a.L[0]*M,e[1]+=a.L[1]*M,e[2]+=a.L[2]*M}return e}function nC(H,V,e,t){let C=.5+.5*V[1];for(let r=0;r<3;r++){let i=.62*H.zenith[r]+.38*H.horizon[r];t[r]=Math.PI*(i*C+H.ground[r]*e*(1-C))}for(let r of H.lights){let i=(V[0]*r.d[0]+V[1]*r.d[1]+V[2]*r.d[2]+.12)/1.12;i<=0||(t[0]+=r.L[0]*r.omega*i,t[1]+=r.L[1]*r.omega*i,t[2]+=r.L[2]*r.omega*i)}return t}var t5=H=>{let V=H<.78?H:.78+.22*(1-Math.exp(-(H-.78)/.22)),e=V<=.0031308?12.92*V:1.055*Math.pow(V,1/2.4)-.055;return Math.max(0,Math.min(255,Math.round(e*255)))},l6=0,MC=2;function p6(H,V,e){if(V<0||V>F.height)return l6;let t=H*H+e*e;if(t>F.r*F.r)return l6;if(V>=F.probeBottom&&V<=F.probeTop){let r=F.probeR*F.probeR,i=e*e;if((H-F.probeX)**2+i<=r||(H+F.probeX)**2+i<=r)return MC}let C=Math.sqrt(t);return V>K7(C)||V<R3(C)?l6:1}var C5={Dome:1,Skirt:2,Under:3,Probe:4};function sC(H,V){let e=0,t=1/0;if(Math.abs(V[1])<1e-9){if(H[1]<0||H[1]>F.height)return}else{let w=(0-H[1])/V[1],k=(F.height-H[1])/V[1];e=Math.max(e,Math.min(w,k)),t=Math.min(t,Math.max(w,k))}let C=V[0]*V[0]+V[2]*V[2],r=2*(H[0]*V[0]+H[2]*V[2]),i=H[0]*H[0]+H[2]*H[2]-F.r*F.r;if(C<1e-12){if(i>0)return}else{let w=r*r-4*C*i;if(w<0)return;let k=Math.sqrt(w);e=Math.max(e,(-r-k)/(2*C)),t=Math.min(t,(-r+k)/(2*C))}if(e>=t)return;let L=H[0],o=H[1],a=H[2],n=V[0],M=V[1],s=V[2],d=e,l=-1,p=p6(L+n*e,o+M*e,a+s*e);if(p)l=e;else{for(let k=e+.3;;k+=.3){let P=Math.min(k,t);if(p=p6(L+n*P,o+M*P,a+s*P),p){l=P;break}if(d=P,P>=t)return}for(let k=0;k<14;k++){let P=(d+l)/2,E=p6(L+n*P,o+M*P,a+s*P);E?(l=P,p=E):d=P}}let c=[L+n*l,o+M*l,a+s*l],v=Math.hypot(c[0],c[2]),A=v>1e-6?c[0]/v:0,h=v>1e-6?c[2]/v:0;if(p===MC){let w=c[0]>0?F.probeX:-F.probeX,k=c[0]-w,P=Math.hypot(k,c[2])||1;return c[1]-F.probeBottom<.03?{t:l,p:c,n:[0,-1,0],surf:C5.Probe}:{t:l,p:c,n:[k/P,0,c[2]/P],surf:C5.Probe}}let m=K7(v)-c[1],u=c[1]-R3(v),g=c[1]>=F.capBottom&&c[1]<=F.rimTop?F.r-v:1/0;if(g<=m&&g<=u)return{t:l,p:c,n:[A,0,h],surf:C5.Skirt};if(m<=u){let w=Yt(v),k=Math.sin(w);return{t:l,p:c,n:[k*A,Math.cos(w),k*h],surf:C5.Dome}}let b=Jt(v),y=Math.hypot(b,1);return{t:l,p:c,n:[b*A/y,-1/y,b*h/y],surf:C5.Under}}var e5=[.8,.8,.81],m6=[.355,.37,.385],bi=[.5,.52,.55],_i=[0,0,0],wi=[0,0,0];function dC(H,V,e,t,C){let{env:r}=t,i=H.n,L=e5,o=.045,a=1,n=1,M=H.p[1];if(H.surf===C5.Dome){if(Math.hypot(H.p[0],H.p[2])<7.2){let h=s6(tC,H.p[0],H.p[2]);if(h<e){let m=s6(CC,H.p[0],H.p[2]),u=Math.min(1,Math.max(0,.5-h/e))*(1-Math.min(1,Math.max(0,.5-m/e)));u>0&&(L=[e5[0]+(m6[0]-e5[0])*u,e5[1]+(m6[1]-e5[1])*u,e5[2]+(m6[2]-e5[2])*u],a=1-.25*u)}}n=.55+.45*_1(F.capBottom,9,M)}else H.surf===C5.Skirt?n=.35+.3*_1(F.capBottom,F.rimTop,M):H.surf===C5.Under?(L=Math.hypot(H.p[0],H.p[2])>F.lipInner?e5:bi,o=.035,a=.5,n=.25):(L=[.2,.2,.21],o=.6,a=1,n=.3);let s=nC(r,i,n,_i),d=Math.max(0,i[0]*V[0]+i[1]*V[1]+i[2]*V[2]),l=o+(1-o)*Math.pow(1-d,5),p=[2*d*i[0]-V[0],2*d*i[1]-V[1],2*d*i[2]-V[2]],c=A6(r,p,wi),v=p[1]<0?n:1;for(let A=0;A<3;A++){let h=L[A]/Math.PI*s[A]*(1-l);C[A]=(h+l*c[A]*a*v)*r.exposure*(t.tint?t.tint[A]:1)}return C}var x0=new Map,D3=new Map,c6=!1;function lC(H){for(;;){let V=H.next();if(V.done)return V.value}}function ki(){if(c6)return;c6=!0;let H=()=>{let V=performance.now();for(let[e,t]of D3){for(;performance.now()-V<8;){let C=t.gen.next();if(C.done){x0.set(e,C.value),D3.delete(e);for(let r of t.ready)r();break}}if(performance.now()-V>=8)break}D3.size?setTimeout(H,0):c6=!1};setTimeout(H,0)}function rC(H,V,e,t){let C=x0.get(H);if(C)return C;let r=D3.get(H);r||(r={gen:V(),ready:new Set},D3.set(H,r),ki()),r.ready.add(t);let i=`${H}|quick`,L=x0.get(i);return L||(L=lC(e()),x0.set(i,L)),L}function u6(H,V){if(typeof document>"u")return;let e=document.createElement("canvas");e.width=H,e.height=V;let t=e.getContext("2d");if(t)return{c:e,g:t,img:t.createImageData(H,V)}}function*v6(H,V,e,t){let C=HC(H),r=2/e,i=Math.floor((C.x-r)*e)/e,L=Math.floor((C.y-r)*e)/e,o=Math.ceil((C.w+2*r)*e)+1,a=Math.ceil((C.h+2*r)*e)+1,n=u6(o,a);if(!n)return{};let M={env:V?aC:oC,tint:t},s=n.img.data,d=new Uint8Array(o*a),l=new Float32Array(o*a*3),p=[0,0,0],c=h=>H.focal?h/(H.focal*e):1/(H.scale*e),v=(h,m,u)=>{let g=d6(H,h,m),b=sC(g.o,g.d);if(!b)return!1;let y=[-g.d[0],-g.d[1],-g.d[2]],w=Math.max(.15,b.n[0]*y[0]+b.n[1]*y[1]+b.n[2]*y[2]);return dC(b,y,c(b.t)/Math.sqrt(w),M,u),!0};for(let h=0;h<a;h++){for(let m=0;m<o;m++){let u=h*o+m;v(i+(m+.5)/e,L+(h+.5)/e,p)&&(d[u]=1,l[u*3]=p[0],l[u*3+1]=p[1],l[u*3+2]=p[2])}yield}let A=4;for(let h=0;h<a;h++){for(let m=0;m<o;m++){let u=h*o+m,g=d[u],b=!1;for(let W=-1;W<=1&&!b;W++)for(let I=-1;I<=1;I++){let U=m+I,X=h+W;if(!(U<0||X<0||U>=o||X>=a)&&d[X*o+U]!==g){b=!0;break}}let y=u*4;if(!b){g&&(s[y]=t5(l[u*3]),s[y+1]=t5(l[u*3+1]),s[y+2]=t5(l[u*3+2]),s[y+3]=255);continue}let w=0,k=0,P=0,E=0;for(let W=0;W<A;W++)for(let I=0;I<A;I++)v(i+(m+(I+.5)/A)/e,L+(h+(W+.5)/A)/e,p)&&(w++,k+=p[0],P+=p[1],E+=p[2]);w&&(s[y]=t5(k/w),s[y+1]=t5(P/w),s[y+2]=t5(E/w),s[y+3]=Math.round(255*w/(A*A)))}yield}return n.g.putImageData(n.img,0,0),{puck:{url:n.c.toDataURL("image/png"),x:i,y:L,w:o/e,h:a/e}}}function*iC(H,V,e,t,C,r,i){let L=Math.round(t*e),o=Math.round(C*e),a=u6(L,o),n=u6(L,o);if(!a||!n)return{};let M=V?aC:oC,s={env:M},d=a.img.data,l=n.img.data,p=[0,0,0],c=[0,0,0],v=[0,0,0],A=nC(M,[0,1,0],1,[0,0,0]),h=M.lights[M.lights.length-1];for(let m=0;m<o;m++){for(let u=0;u<L;u++){let g=(u+.5)/e,b=(m+.5)/e,y=d6(H,g,b);if(y.d[1]>=0)continue;let w=(m*L+u)*4,k=(0-y.o[1])/y.d[1],P=y.o[0]+y.d[0]*k,E=y.o[2]+y.d[2]*k,W=Math.max(.05,-y.d[1]),I=(H.focal?k/(H.focal*e):1/(H.scale*e))/Math.sqrt(W);Oi(P,E,I,V,p);let U=.9+.1*Math.exp(-((P+30)**2+(E-10)**2)/(280*140)),X=$i(P,E),Q=[y.d[0],-y.d[1],y.d[2]];A6(M,Q,c,!1);let Z1=Q[0]*h.d[0]+Q[1]*h.d[1]+Q[2]*h.d[2],O=(V?.03:.1)*Math.exp(-(1-Z1)/.02),y1=(.04+.96*Math.pow(1-W,5))*.55,A1=(r-y.o[1])/y.d[1],R1=[y.o[0]+y.d[0]*A1,r,y.o[2]+y.d[2]*A1],o1=sC(R1,Q);o1?dC(o1,[-Q[0],-Q[1],-Q[2]],.25,s,v):A6(M,Q,v);let k1=Math.min(1,(.02+.98*Math.pow(1-W,5))*(o1?i:1));for(let J=0;J<3;J++){let v1=p[J]/Math.PI*A[J]*U*X;d[w+J]=t5((v1*(1-y1)+y1*Math.min(c[J]+h.L[J]*O,2.2))*M.exposure);let u1=Math.pow(p[J],1.65)*A[J]*U*X/Math.PI;l[w+J]=t5((u1*(1-k1)+k1*v[J])*M.exposure)}d[w+3]=255,l[w+3]=255}yield}return a.g.putImageData(a.img,0,0),n.g.putImageData(n.img,0,0),{dry:{url:a.c.toDataURL("image/jpeg",.9),x:0,y:0,w:t,h:C},wet:{url:n.c.toDataURL("image/jpeg",.9),x:0,y:0,w:t,h:C}}}function $i(H,V){let e=Math.hypot(H,V);if(e<=F.r)return .1+.1*_1(F.footR,F.r,e);let t=e-F.r;return 1-.8*(.75*Math.exp(-t/3)+.25*Math.exp(-t/15))}function pC(H,V,e,t){let C=Math.min(1.6,e.density),r=rC(`floor|${V}|${e.dark}|${C}`,()=>iC(H,e.dark,C,e.w,e.h,e.water,e.boost),()=>iC(H,e.dark,.5,e.w,e.h,e.water,e.boost),t),i=rC(`puck|${V}|${e.dark}|${e.density}`,()=>v6(H,e.dark,e.density),()=>v6(H,e.dark,1),t);return{floor:r.dry,wet:r.wet,puck:i.puck}}function mC(H,V,e,t){let C=`trace|${V}|${e}|${t??""}`,r=x0.get(C);return r||(r=lC(v6(H,!1,e,t)),x0.set(C,r)),r.puck}function I5(H,V){let e=H*374761393+V*668265263|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967295}function F3(H,V){let e=Math.floor(H),t=Math.floor(V),C=H-e,r=V-t,i=C*C*(3-2*C),L=r*r*(3-2*r),o=I5(e,t),a=I5(e+1,t),n=I5(e,t+1),M=I5(e+1,t+1);return(o+(a-o)*i+(n-o)*L+(o-a-n+M)*i*L)*2-1}var D5={angle:-14,width:132,length:1180};function Oi(H,V,e,t,C){let r=D5.angle*Math.PI/180,i=H*Math.cos(r)+V*Math.sin(r),L=-H*Math.sin(r)+V*Math.cos(r)+41,o=Math.floor(L/D5.width),a=L-o*D5.width,n=Math.floor((i+o*377)/D5.length),M=I5(o,n),s=I5(n+17,o-5),d=I5(o*7+3,n*13+1),l=(M-.5)*.9*D5.width,p=8+48*s+.11*(d-.5)*i+3*F3(i*.004+M*40,o),c=a-D5.width/2-l,v=Math.sqrt(c*c+p*p)+1.5*F3(i*.015+s*70,a*.05+o),A=2.4+1.6*d,h=v/A+.45*F3(v*.22,M*9+o),m=h-Math.floor(h),u=A/Math.max(.04,Math.abs(c)/Math.max(1,v)),g=(1-_1(.18,.45,e/u))*(.55+.45*s),b=(_1(.42,.72,m)-_1(.8,1,m))*g,y=(1-_1(.12,.3,e))*(1-_1(.25,.45,m))*g,w=y>0?Math.max(0,F3(i*.6+d*31,a*4.5)-.35)*y:0,k=F3(i*.003+d*13,a*.05+o*7),P=Math.min(a,D5.width-a),E=1-.5*(1-_1(.1,.4+e,P)),W=(.93+.14*(M-.5))*(1+.07*k)*(1-.085*b-.3*w)*E,I=t?[.2,.13,.08]:[.55,.4,.245];return C[0]=I[0]*W,C[1]=I[1]*W*(1-.04*b),C[2]=I[2]*W*(1-.08*b),C}var H5=[400,300],h6=1.5,f6=B3({elevation:32,distance:380,target:[0,0,0],at:[200,200],scale:3.9});function r2(H,V,e=0){let t=Y7(f6,[H,e,V]);return[t[0],t[1]]}var c2=[38,-36],x6=250,cC={cx:6,cy:-6,rx:63,squash:1,seed:2.3,spread:12,dry:10,recede:6,from:c2,project:(H,V)=>r2(H,V,.4)};function g6(H,V){let e=r2(H-1,V),t=r2(H+1,V),C=r2(H,V-1),r=r2(H,V+1),i=Math.hypot(t[0]-e[0],t[1]-e[1])/2,L=Math.hypot(r[0]-C[0],r[1]-C[1])/2;return{scale:i,squash:L/i}}var AC=`M${VC(f6,.3).map(([V,e])=>`${V.toFixed(2)} ${e.toFixed(2)}`).join(" L")}Z`,Ti=r2(f0[0],f0[2],f0[1]),Pi={side:{w:2072,h:663,cam:B3({elevation:0,distance:1/0,target:[0,0,0],at:[1050,488],scale:26.1})},top:{w:2e3,h:2e3,cam:B3({elevation:90,distance:1/0,target:[0,0,0],at:[998,994],scale:27.2})},"3q":{w:1500,h:1500,cam:B3({elevation:42,distance:820,target:[0,0,0],at:[762,832],scale:19.55})}};function X7(H,V=""){return H?x`<image href=${H.url} x=${H.x} y=${H.y} width=${H.w} height=${H.h} preserveAspectRatio="none" class=${V} />`:x``}function uC(H,V){let e=n=>`${V}-${n}`,t=n=>`url(#${e(n)})`;if(H.trace){let n=Pi[H.trace],M=mC(n.cam,H.trace,1,[1,.62,.55]);return f`<svg viewBox="0 0 ${n.w} ${n.h}" width=${n.w} height=${n.h} role="img" aria-label="Aqara water leak sensor">
      ${X7(M)}
    </svg>`}let C=H.dark,r=H.density,i=pC(f6,"stage",{dark:C,density:r,w:H5[0],h:H5[1],water:h6,boost:2.6},H.ready??(()=>{})),L=r2(-30,-48,0),o=Ti,a=g6(f0[0],f0[2]);return f`<svg class=${H.muted?"aq-muted":""} viewBox="0 0 ${H5[0]} ${H5[1]}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Aqara water leak sensor on the floor">
    <defs>
      ${Q7(V,C)}
      <radialGradient id=${e("led")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#e9f4ff" stop-opacity="0.95" />
        <stop offset="0.22" stop-color="#5aa9ff" stop-opacity="0.75" />
        <stop offset="0.6" stop-color="#2f7fff" stop-opacity="0.22" />
        <stop offset="1" stop-color="#2f7fff" stop-opacity="0" />
      </radialGradient>
    </defs>
    ${X7(i.floor)}
    <g class=${C?"aq-dark":"aq-light"}>${j7(V,"aq-water",{x:L[0],y:L[1],rx:70,ry:9},X7(i.wet))}</g>
    ${X7(i.puck)}
    <g class="aq-led" opacity="0">
      <ellipse cx=${o[0]} cy=${o[1]} rx=${a.scale*4.2} ry=${a.scale*4.2*.5} fill=${t("led")} />
      <ellipse cx=${o[0]} cy=${o[1]} rx=${a.scale*9} ry=${a.scale*9*.45} fill=${t("led")} opacity="0.45" />
    </g>
  </svg>`}function Z6(H,V){let e=H.querySelector(".aq-led");e&&e.setAttribute("opacity",V.toFixed(3))}var vC=`
  .aq-water .pd-water { display: none; }
  .aq-water .pd-wet { opacity: 0.3; }
  .aq-water .pd-edge { stroke-opacity: 0.32; stroke-width: 0.45; }
  .aq-water .pd-rim { stroke-opacity: 0.16; stroke-width: 0.6; }
  .aq-water .pd-glint { display: none; }
  .aq-muted { filter: saturate(0.2); opacity: 0.55; transition: opacity 0.6s, filter 0.6s; }
  .aq-dark .aq-water .pd-edge { stroke-opacity: 0.16; }
  .aq-dark .aq-water .pd-rim { stroke-opacity: 0.3; }
`;function hC(){let H="demo_aqara_leak_zha",V="kitchen_sink_leak_sensor",e="Kitchen Sink Leak Sensor";return{platform:"zha",device:K(H,"LUMI","lumi.sensor_wleak.aq1","LUMI lumi.sensor_wleak.aq1",{name_by_user:e,sw_version:"0x00000005",identifiers:[["zha","00:15:8d:00:02:4a:7b:19"]]}),entities:[{entity_id:`binary_sensor.${V}`,state:"off",attributes:{friendly_name:e,device_class:"moisture"},reg:{name:null}},{entity_id:`sensor.${V}_battery`,state:"77",attributes:{friendly_name:`${e} Battery`,device_class:"battery",unit_of_measurement:"%",state_class:"measurement",battery_size:"CR2032",battery_quantity:1,battery_voltage:3.035},reg:{entity_category:"diagnostic"}},{entity_id:`sensor.${V}_device_temperature`,state:"70",attributes:{friendly_name:`${e} Device temperature`,device_class:"temperature",unit_of_measurement:"\xB0F",state_class:"measurement"},reg:{translation_key:"device_temperature",entity_category:"diagnostic"}},{entity_id:`button.${V}_identify`,state:"unknown",attributes:{friendly_name:`${e} Identify`,device_class:"identify"},reg:{entity_category:"diagnostic"}},{entity_id:`update.${V}_firmware`,state:"off",attributes:{friendly_name:`${e} Firmware`,device_class:"firmware",installed_version:"0x00000005",latest_version:"0x00000005"},reg:{entity_category:"config"}}],service:(t,C,r,i)=>Ri(t,C,r,i),tick:Bi({leak:`binary_sensor.${V}`,wetFrom:22,wetFor:46,period:110,checkIn:(t,C)=>{let r=3.035-.004*Math.sin(C/40);t.set(`sensor.${V}_battery`,String(Math.round((r-2.82)/.28*100)),{battery_voltage:Math.round(r*1e3)/1e3}),t.set(`sensor.${V}_device_temperature`,String(Math.round(70+Math.sin(C/90))))}})}}function Ri(H,V,e,t){return V==="button"&&e==="press"&&H.set(t.entity_id,new Date().toISOString()),!0}function Bi(H){let V=0,e=0;return(t,C)=>{V+=C;let r=V%H.period,i=r>=H.wetFrom&&r<H.wetFrom+H.wetFor,L=t.get(H.leak)?.state;if(L==="on"||L==="off"){let o=i?"on":"off";o!==L&&(t.set(H.leak,o),H.onReport?.(t))}e+=C,e>=60&&(e=0,H.checkIn?.(t,V))}}var fC=/sensor_wleak|flood\.agl02|flood\.acn001|sjcgq1[123]lm|wls-s01|wl-s02d|as010|water leak sensor/,Fi=6,Di=60,Ei=15,Ii=2.85,E3=5e3,Ni=1e3,P2=class P2 extends t1{constructor(){super(...arguments);this.primaryRole="leak";this.viewBox=H5;this.defaultName="Aqara Water Leak Sensor";this.roleSpecs={leak:{domains:["binary_sensor"],keys:["water_leak","moisture","ias_zone","leak"],deviceClasses:["moisture"],patterns:[/_water_leak$/,/_moisture$/,/_ias_?zone$/,/_leak$/,/_flood$/],filter:e=>!["battery","connectivity","tamper","problem","update","safety"].includes(e.state?.attributes.device_class??""),anyOfDomain:!0},battery_low:{domains:["binary_sensor"],keys:["battery_low"],deviceClasses:["battery"],patterns:[/_battery_low$/]},battery:{domains:["sensor"],keys:["battery"],deviceClasses:["battery"],units:["%"],patterns:[/_battery$/]},voltage:{domains:["sensor"],keys:["voltage","battery_voltage"],deviceClasses:["voltage"],units:["mV","V"],patterns:[/_voltage$/]},temperature:{domains:["sensor"],keys:["device_temperature"],deviceClasses:["temperature"],patterns:[/_device_temperature$/,/_temperature$/]},linkquality:{domains:["sensor"],keys:["lqi","linkquality"],units:["lqi"],patterns:[/_linkquality$/,/_lqi$/]},rssi:{domains:["sensor"],keys:["rssi"],deviceClasses:["signal_strength"],units:["dBm"],patterns:[/_rssi$/]},last_seen:{domains:["sensor"],keys:["last_seen"],deviceClasses:["timestamp"],patterns:[/_last_seen$/]},identify:{domains:["button"],keys:["identify"],deviceClasses:["identify"],patterns:[/_identify$/]}};this.puddle=new v0(cC);this.clock=0;this.dripIn=.4;this.landings=[];this.ledFrom=-1;this.density=P2.densityFor(420);this.imagesReady=()=>this.bump()}static getConfigElement(){return document.createElement("aqara-water-leak-card-editor")}static getStubConfig(e){return T1(e,["zha","mqtt","homekit_controller","matter"],t=>fC.test(`${t.model} ${t.modelId}`))}defaultDevice(e){return e2(e,["zha","mqtt","homekit_controller","matter"],t=>fC.test(`${t.model} ${t.modelId}`))[0]}demoFixture(){return hC()}getCardSize(){return 6}connectedCallback(){super.connectedCallback(),this.sinceTimer??=setInterval(()=>this._visible&&this.bump(),3e4)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.sinceTimer),this.sinceTimer=void 0}leak(){let e=this.ent("leak");if(!e)return"missing";if(e.state==="unavailable")return"unavailable";if(e.state!=="on"&&e.state!=="off")return"unknown";let t=e.state==="on";return(this._config?.invert?!t:t)?"wet":"dry"}reading(){let e=this.leak();return e==="wet"?!0:e==="dry"?!1:void 0}isOn(){let e=this.leak();return e==="wet"||e==="dry"}hasPower(){return!1}batteryPct(){return this.num("battery")}volts(){let e=this.num("voltage");return e!==void 0?this.attr("voltage","unit_of_measurement")==="mV"||e>100?e/1e3:e:this.num("battery","battery_voltage")}batteryLow(){if(this.isTrue("battery_low"))return!0;let e=this.batteryPct();if(e!==void 0&&e<=Ei)return!0;let t=this.volts();return t!==void 0&&t<=Ii}lastSeen(){let e=this.ent("last_seen");if(e&&e.state&&!["unknown","unavailable"].includes(e.state)){let C=Date.parse(e.state);if(Number.isFinite(C))return{at:C,exact:!0}}let t=0;for(let C of["leak","battery","voltage","temperature","linkquality","rssi","battery_low"]){let r=this.ent(C);if(!r||r.state==="unavailable")continue;let i=Date.parse((r.last_reported??r.last_updated)||"");Number.isFinite(i)&&(t=Math.max(t,i))}return t?{at:t,exact:!1}:void 0}since(){let e=this.ent("leak"),t=e?Date.parse(e.last_changed):NaN;return Number.isFinite(t)?t:void 0}span(e){let t=Math.max(0,Math.round(e/1e3));if(t<45)return;let C=Math.round(t/60);if(C<60)return{n:String(C),unit:"min"};let r=Math.floor(C/60);if(r<24)return C%60&&r<6?{n:`${r} h ${C%60}`,unit:"min"}:{n:String(r),unit:"h"};let i=Math.floor(r/24);return{n:String(i),unit:i===1?"day":"days"}}ago(e){let t=this.span(e);return t?`${t.n} ${t.unit}`:"under a minute"}agoText(e){let t=this.span(e);return t?`${t.n} ${t.unit} ago`:"just now"}clockTime(e){let t=new Date(e),C=this.h?.locale?.language||void 0,r=new Date().toDateString()===t.toDateString();try{return r?t.toLocaleTimeString(C,{hour:"numeric",minute:"2-digit"}):t.toLocaleString(C,{weekday:"short",hour:"numeric",minute:"2-digit"})}catch{return t.toISOString().slice(11,16)}}statusText(){let e=this.leak(),t=this.since();switch(e){case"missing":return"Not found";case"unavailable":return"Offline \xB7 no data";case"unknown":return"Waiting for the first report";case"wet":return t?`Leak detected \xB7 ${this.span(Date.now()-t)?this.ago(Date.now()-t):"just now"}`:"Leak detected";default:return t&&Date.now()-t<864e5?`Dry \xB7 since ${this.clockTime(t)}`:"Dry"}}alerts(){let e=[],t=this.leak(),C=this.since();if(t==="wet"?e.push({icon:C0,text:C?`Water at the sensor since ${this.clockTime(C)}${this.span(Date.now()-C)?` (${this.ago(Date.now()-C)})`:""}. Find the source and shut off the supply if needed.`:"Water at the sensor. Find the source and shut off the supply if needed.",tone:"error"}):t==="unavailable"?e.push({icon:C3,text:`No reports from the sensor, so a leak would go unnoticed. Zigbee marks a silent battery sensor unavailable (after ${Fi} h in ZHA). Check the CR2032 and the distance to the nearest router.`,tone:"warn"}):t==="unknown"&&e.push({icon:N1,text:"No leak state yet. It appears with the sensor\u2019s next report.",tone:"info"}),this.batteryLow()&&t!=="unavailable"){let i=this.batteryPct(),L=this.volts(),o=[i!==void 0?`${this.fmt(i)} %`:"",L!==void 0?`${this.fmt(L,2)} V`:""].filter(Boolean).join(" \xB7 ");e.push({icon:t2,text:`Battery low${o?` (${o})`:""}. Replace the CR2032 under the screw-in bottom cap.`,tone:"warn"})}let r=this.lastSeen();return t==="dry"&&r?.exact&&Date.now()-r.at>2.5*Di*6e4&&e.push({icon:f1,text:`Not heard from for ${this.ago(Date.now()-r.at)}. It normally checks in about once an hour.`,tone:"warn"}),e}stats(){let e=[],t=this.leak(),C=this.since();if(e.push({key:"water",icon:t==="wet"?C0:m5,label:"Water",value:t==="wet"?"Wet":t==="dry"?"Dry":"\u2014",sub:t==="wet"||t==="dry"?C?`since ${this.clockTime(C)}`:void 0:t==="unavailable"?"Unavailable":"No data",tone:t==="wet"?"error":t==="dry"?"good":void 0,entity:this.eid("leak")}),this.ent("battery")||this.ent("voltage")){let n=this.batteryPct(),M=this.volts(),s=this.batteryLow();e.push({key:"battery",icon:s?t2:J5,label:"Battery",value:n!==void 0?this.fmt(n):M!==void 0?this.fmt(M,2):"\u2014",unit:n!==void 0?"%":M!==void 0?"V":void 0,sub:[n!==void 0&&M!==void 0?`${this.fmt(M,2)} V`:"",s?"low":"CR2032"].filter(Boolean).join(" \xB7 "),tone:s?"warn":void 0,entity:this.eid("battery")??this.eid("voltage")})}let r=this.ent("temperature");r&&e.push({key:"temp",icon:Q1,label:"Sensor temp",value:this.fmt(this.num("temperature")),unit:r.attributes.unit_of_measurement,sub:"inside the sensor",entity:r.entity_id});let i=this.num("linkquality"),L=this.num("rssi");(this.ent("linkquality")||this.ent("rssi"))&&e.push({key:"signal",icon:B8,label:"Signal",value:i!==void 0?this.fmt(i):L!==void 0?this.fmt(L):"\u2014",unit:i!==void 0?"LQI":L!==void 0?"dBm":void 0,sub:i!==void 0?xC(i/255):L!==void 0?xC((L+95)/40):void 0,entity:this.eid("linkquality")??this.eid("rssi")});let o=this.lastSeen(),a=o?this.span(Date.now()-o.at):void 0;return e.push({key:"seen",icon:Q4,label:"Last seen",value:o?a?a.n:"Now":"\u2014",unit:a?.unit,sub:o?`${a?"ago \xB7 ":""}${this.clockTime(o.at)}`:void 0,entity:this.eid("last_seen")}),e}static densityFor(e){let t=typeof window<"u"?Math.min(3,window.devicePixelRatio||1):1,C=e*t/H5[0];return Math.max(1,Math.min(4,Math.ceil(C*2)/2))}renderStage(){return uC({dark:this.dark,density:this.density,ready:this.imagesReady,muted:this.reading()===void 0},this.uid)}renderOverlay(){let e=this.leak();if(e==="missing")return Z;let t=this.since(),C=e==="wet"?"Wet":e==="dry"?"Dry":e==="unavailable"?"Offline":"\u2014",r=e==="wet"?"Water at the probes":e==="dry"?"No water detected":e==="unavailable"?"No data":"Waiting for a report",i=this.lastSeen(),L=t?this.span(Date.now()-t):void 0,o=(e==="wet"||e==="dry")&&t?e==="wet"?`since ${this.clockTime(t)}${L?` \xB7 ${L.n} ${L.unit}`:""}`:L?`for ${L.n} ${L.unit}`:`since ${this.clockTime(t)}`:i?`last seen ${this.agoText(Date.now()-i.at)}`:"";return f`<div class="hero left">
      <div class="big ${e==="wet"?"wet":e==="dry"?"":"dim"}">${C}</div>
      <div class="cap">${r}</div>
      ${o?f`<div class="cap2">${o}</div>`:Z}
    </div>`}renderControls(){if(!this.eid("identify")||!this.ent("identify")||this.st("identify")==="unavailable")return Z;let t=this.ledFrom>=0&&performance.now()-this.ledFrom<E3;return f`<div class="chips">
      <button class="chip ${t?"on blinking":""}" title="Blink the sensor’s blue LED to find it" @click=${()=>this.identify()}>
        ${B(l7)} Identify <span class="state">${t?"Blinking":"Blink LED"}</span>
      </button>
    </div>`}identify(){let e=this.eid("identify");e&&(this.ledFrom=performance.now(),this.bump(),this.call("button","press",{entity_id:e}),setTimeout(()=>this.bump(),E3+50))}ledLevel(e){if(this.ledFrom<0)return 0;let t=e-this.ledFrom;if(t<0||t>E3)return 0;let C=t%Ni;return C<30?C/30:C<230?1:C<330?1-(C-230)/100:0}wantsAnimation(){let e=this.reading();return e===!0||e===!1&&this.puddle.level>0||this.ledFrom>=0&&performance.now()-this.ledFrom<E3+100}onFrame(e,t){this.clock+=e;let C=this.reading(),r=C===!0;C!==void 0&&this.puddle.step(e,r),h0(this.renderRoot,"aq-water",this.puddle,.5+.5*Math.sin(this.clock*.6));let i=this.field;if(i)for(this.puddle.wet&&this.syncRipples(i),r&&(this.dripIn-=e,this.dripIn<=0&&(this.dripIn=1.1+Math.random()*.6,i.burst("fall",1),this.landings.push(this.clock+P2.FALL.seconds)));this.landings.length&&this.landings[0]<=this.clock;)this.landings.shift(),this.puddle.wet&&i.burst("ripple",3);Z6(this.renderRoot,this.ledLevel(t))}updated(e){let t=this.reading(),C=this.animationsEnabled;t!==void 0&&(this.wetApplied===void 0||!C)&&this.puddle.settle(t),t!==void 0&&(this.wetApplied=t);let r=this.st("identify");if(r&&r!==this.lastIdentify){let L=Date.parse(r);this.lastIdentify!==void 0&&Number.isFinite(L)&&Date.now()-L<4e3&&performance.now()-this.ledFrom>E3&&(this.ledFrom=performance.now()-Math.max(0,Date.now()-L)),this.lastIdentify=r}super.updated(e),h0(this.renderRoot,"aq-water",this.puddle,.5),Z6(this.renderRoot,C?this.ledLevel(performance.now()):0);let i=this.renderRoot.querySelector(".stage");if(i&&i.clientWidth>0){let L=P2.densityFor(i.clientWidth);L!==this.density&&(this.density=L,this.bump())}}syncRipples(e){let t=g6(c2[0],c2[1]),C=P2.FALL.land;this.silhouette??=typeof Path2D<"u"?new Path2D(AC):void 0;let r=this.dark;e.set("ripple",{kind:"ring",x:C[0],y:C[1],rate:this.animationsEnabled?0:1.4,angle:0,speed:[0,0],life:[.35,.95],size:[.8*t.scale,21*t.scale],alpha:r?.3:.38,color:r?"214,226,238":"255,255,255",width:.6,squash:t.squash,fadeIn:.06,clipPath:this.puddle.path2d(),clipOut:this.silhouette})}syncEffects(e){let t=P2.FALL,C=this.dark;e.set("fall",{kind:"streak",x:t.enter[0],y:t.enter[1],rate:0,angle:t.angle,speed:[t.speed,t.speed],life:[t.seconds+1/60,t.seconds+1/60],size:[1.1,1.1],alpha:C?.5:.75,color:C?"220,232,245":"255,255,255",fadeIn:0,trail:1/60,clip:[0,-20,H5[0],t.land[1]+20]}),this.puddle.wet?this.syncRipples(e):e.set("ripple",null)}};P2.styles=[V1,d1,G`
      ${O1(vC)}
    `,G`
      :host {
        --aa-accent: #3b8ff0;
      }
      .hero .big.wet {
        color: var(--aa-error);
      }
      .hero .big.dim {
        color: var(--aa-fg2);
      }
      .chip.blinking svg {
        color: #3b8ff0;
      }
    `],P2.FALL=(()=>{let e=r2(c2[0],c2[1],h6),t=0,C=x6;for(let M=0;M<30;M++){let s=(t+C)/2;r2(c2[0],c2[1],s)[1]>-4?t=s:C=s}let r=r2(c2[0],c2[1],t),L=Math.sqrt(2*9810*(x6-t/2)),a=t/L,n=Math.hypot(e[0]-r[0],e[1]-r[1]);return{land:e,enter:r,speed:n/a,seconds:a,angle:Math.atan2(e[1]-r[1],e[0]-r[0])}})();var J7=P2;function xC(H){return H>=.6?"strong":H>=.35?"good":H>=.18?"fair":"weak"}var gC={barrelR:17.5,barrelX:[-20,14],cupR:14,cupEnd:40,ringX:[14,21],ringApothem:16.6,taperX:[-24,-20],bossR:9.5,bossTop:23,nutApothem:9.2,nutTop:27,drain:{x:-10,y:-5,r:6,z:23}},ZC={flat:{u0:-8,u1:27,w:7.2,y0:27.3,y1:29.7},riser:{a:[26.5,28.6],b:[39,43.6],w:6.2,t:1.25},grip:{u0:38,u1:101,w:9,y:44,t:2.8}},S6=7,i2={x:43,z:-4,r:8},Z0={zc:.5,a:70.3,b:29.5,n:3,crown:105.5,domeX:3,domeZ:1.2,bottom:66,seam:81};function t4(H,V){let e=H/60,t=(V-Z0.zc)/29;return Z0.crown-Z0.domeX*e*e-Z0.domeZ*t*t}var g1=[-36.4,-11.11-.9,0],q={x:4,z:18,w:26,h:31,d:8,heading:188},yC=16,b6=(()=>{let H=q.heading*Math.PI/180,V=[Math.cos(H),Math.sin(H)];return{along:V,across:[-V[1],V[0]],mid:yC}})();function I3(H,V,e){let{along:t,across:C}=b6,r=V-yC;return[q.x+C[0]*H+t[0]*r,-80+q.d/2+e,q.z+C[1]*H+t[1]*r]}var N3=[-8,12],y6=Math.PI/180,SC=(H,V)=>[H[0]-V[0],H[1]-V[1],H[2]-V[2]],e4=(H,V)=>H[0]*V[0]+H[1]*V[1]+H[2]*V[2],Gi=(H,V)=>[H[1]*V[2]-H[2]*V[1],H[2]*V[0]-H[0]*V[2],H[0]*V[1]-H[1]*V[0]];function g0(H){let V=H.azimuth*y6,e=H.elevation*y6,t=[Math.sin(V)*Math.cos(e),Math.sin(e),Math.cos(V)*Math.cos(e)],C=[Math.cos(V),0,-Math.sin(V)],r=Gi(t,C);if(H.roll){let o=H.roll*y6,a=Math.cos(o),n=Math.sin(o),M=[C[0]*a+r[0]*n,C[1]*a+r[1]*n,C[2]*a+r[2]*n];r=[r[0]*a-C[0]*n,r[1]*a-C[1]*n,r[2]*a-C[2]*n],C=M}let i=!Number.isFinite(H.distance),L=i?1200:H.distance;return{eye:[H.target[0]+t[0]*L,H.target[1]+t[1]*L,H.target[2]+t[2]*L],right:C,up:r,back:t,focal:i?0:H.scale*H.distance,scale:H.scale,cx:H.at[0],cy:H.at[1]}}function bC(H,V){let e=SC(V,H.eye),t=e4(e,H.right),C=e4(e,H.up),r=-e4(e,H.back);return H.focal>0?[H.cx+H.focal*t/r,H.cy-H.focal*C/r,r]:[H.cx+H.scale*t,H.cy-H.scale*C,r]}function _C(H,V){if(H.focal<=0)return H.scale;let e=-e4(SC(V,H.eye),H.back);return H.focal/e}var m1=[400,360],N5=g0({target:[0,12,0],azimuth:32,elevation:24,distance:700,scale:1.28,at:[252,210]}),Hs={lr:{w:1067,h:1067,cam:g0({target:[0,0,0],azimuth:.8,elevation:1.7,distance:1500,scale:3.38,at:[541.5,425.9],roll:-.4})},video:{w:1280,h:720,cam:g0({target:[0,0,0],azimuth:0,elevation:12,distance:900,scale:3.71,at:[655,518]})},semi:{w:1e3,h:1e3,cam:g0({target:[0,40,0],azimuth:31.7,elevation:24.2,distance:1500,scale:5.73,at:[517.5,473.9],roll:-3.4})},bottom:{w:667,h:667,cam:g0({target:[0,0,0],azimuth:180,elevation:-90,distance:1/0,scale:4.26,at:[334,300]})},top:{w:1e3,h:640,cam:g0({target:[0,0,0],azimuth:0,elevation:90,distance:1/0,scale:6,at:[500,330]})}};var L2=H=>bC(N5,H),C4=_C(N5,g1),wC=L2(g1),kC=L2([g1[0],-80+.4,g1[2]]),F1={x:wC[0],y:wC[1],floor:kC[1],landX:kC[0]},w6=(()=>{let H=L2([g1[0]-5,-80,g1[2]]),V=L2([g1[0]+5,-80,g1[2]]),e=L2([g1[0],-80,g1[2]-5]),t=L2([g1[0],-80,g1[2]+5]);return Math.hypot(t[0]-e[0],t[1]-e[1])/Math.hypot(V[0]-H[0],V[1]-H[1])})();function H4(H,V,e=.3){let t=L2([H,-80+e,V]);return[t[0],t[1]]}var R2={cx:N3[0],cy:N3[1],rx:58,squash:1,seed:3,spread:12,dry:10,recede:4,from:[g1[0],g1[2]],project:(H,V)=>H4(H,V)},OC=(()=>{let H=[[13,0],[15.5,18],[15.5,26],[3,q.h+4]],V=[];for(let[i,L]of H)for(let o of[-1,1])for(let a of[-q.d/2,q.d/2]){let n=L2(I3(o*i,L,a));V.push([n[0],n[1]])}V.sort((i,L)=>i[0]-L[0]||i[1]-L[1]);let e=(i,L,o)=>(L[0]-i[0])*(o[1]-i[1])-(L[1]-i[1])*(o[0]-i[0]),t=i=>{let L=[];for(let o of i){for(;L.length>=2&&e(L[L.length-2],L[L.length-1],o)<=0;)L.pop();L.push(o)}return L.slice(0,-1)},C=[...t(V),...t([...V].reverse())],r=0;return C.forEach((i,L)=>{let o=C[(L+1)%C.length];r+=i[0]*o[1]-o[0]*i[1]}),r>0&&C.reverse(),`M${C.map(([i,L])=>`${i.toFixed(2)} ${L.toFixed(2)}`).join(" L")}Z`})(),y0=(()=>{let H=[i2.x,t4(i2.x,i2.z)+.2,i2.z],V=L2(H),e=6.2,t=L2([H[0]+e,t4(H[0]+e,H[2])+.2,H[2]]),C=L2([H[0],t4(H[0],H[2]+e)+.2,H[2]+e]);return{cx:V[0],cy:V[1],a:[t[0]-V[0],t[1]-V[1]],b:[C[0]-V[0],C[1]-V[1]]}})(),S0=H=>H.toFixed(3),_6=H=>`matrix(${S0(y0.a[0]*H)} ${S0(y0.a[1]*H)} ${S0(y0.b[0]*H)} ${S0(y0.b[1]*H)} ${S0(y0.cx)} ${S0(y0.cy)})`,zi={idle:["#eafff0","#3ddc7a"],opening:["#eafff0","#3ddc7a"],closing:["#fff8de","#ffc23d"],alarm:["#ffe9e6","#ff3b30"]},$C=H4(N3[0]-8,N3[1]-30);function TC(H,V,e){let t=o=>`${V}-${o}`,C=o=>`url(#${t(o)})`,r=H.led==="off"||H.ledLevel<=0?void 0:zi[H.led],i=Math.max(.25,H.ledLevel),L=`0 0 ${m1[0]} ${m1[1]}`;return f`<canvas class="vz-back"></canvas>
    <svg class="vz-mid ${H.dark?"vz-dark":""}" viewBox=${L} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs>${Q7(V,H.dark)}</defs>
      ${j7(V,"vz-pd",{x:$C[0],y:$C[1],rx:26,ry:26*w6})}
    </svg>
    <canvas class="vz-obj"></canvas>
    <svg class="vz-top" viewBox=${L} preserveAspectRatio="xMidYMid meet" role="img"
      aria-label="Zooz Titan valve actuator clamped over a ball valve on a copper water line">
      <defs>
        ${r?x`<radialGradient id=${t("led")} cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stop-color=${r[0]} stop-opacity="1" />
              <stop offset="0.35" stop-color=${r[1]} stop-opacity="0.9" />
              <stop offset="1" stop-color=${r[1]} stop-opacity="0" />
            </radialGradient>
            <radialGradient id=${t("halo")} cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stop-color=${r[1]} stop-opacity=${H.dark?.55:.4} />
              <stop offset="0.5" stop-color=${r[1]} stop-opacity=${H.dark?.16:.1} />
              <stop offset="1" stop-color=${r[1]} stop-opacity="0" />
            </radialGradient>
            <radialGradient id=${t("core")} cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stop-color=${r[1]} stop-opacity="0.95" />
              <stop offset="0.55" stop-color=${r[1]} stop-opacity="0.75" />
              <stop offset="1" stop-color=${r[1]} stop-opacity="0" />
            </radialGradient>`:x``}
        <radialGradient id=${t("bead")} cx="0.36" cy="0.3" r="0.78">
          <stop offset="0" stop-color="#ffffff" stop-opacity="0.95" />
          <stop offset="0.16" stop-color="#ffffff" stop-opacity="0.7" />
          <stop offset="0.32" stop-color="#dce8f3" stop-opacity="0.22" />
          <stop offset="0.78" stop-color="#9db2c6" stop-opacity="0.24" />
          <stop offset="1" stop-color="#3e5468" stop-opacity="0.7" />
        </radialGradient>
      </defs>
      ${r?x`<g class="vz-led ${H.led}" style=${`--vz-led:${(.35+.65*i).toFixed(3)}`}>
            <circle r="1" transform=${_6(2.6)} fill=${C("halo")} />
            <circle r="1" transform=${_6(.95)} fill=${C("core")} />
            <circle class="vz-led-hot" r="1" transform=${_6(.7)} fill=${C("led")} />
          </g>`:x``}
      <ellipse class="vz-bead" cx=${F1.x} cy=${F1.y} rx="0" ry="0" fill=${C("bead")} />
      ${e?x``:x`<text x=${m1[0]/2} y=${m1[1]/2} text-anchor="middle" font-size="12" fill="currentColor" opacity="0.6">3D view needs WebGL</text>`}
    </svg>`}var PC=`
  .vz-pd .pd-water, .vz-pd .pd-glint { display: none; }
  .vz-pd .pd-wet { opacity: 0.35; }
  .vz-pd .pd-edge { stroke-opacity: 0.4; stroke-width: 0.5; }
  .vz-pd .pd-rim { stroke-opacity: 0.22; stroke-width: 0.6; }
  .vz-dark .vz-pd .pd-edge { stroke-opacity: 0.18; }
  .vz-led { opacity: var(--vz-led, 1); }
  .vz-led-hot { mix-blend-mode: screen; }
  .vz-led.idle { animation: vz-led-slow 3s linear infinite; opacity: 0; }
  .vz-led.opening, .vz-led.closing { animation: vz-led-beat 1.6s ease-in-out infinite; }
  .vz-led.alarm { animation: vz-led-fast 0.5s steps(1, end) infinite; }
  @keyframes vz-led-slow { 0%, 88% { opacity: 0; } 90%, 95% { opacity: var(--vz-led, 1); } 98%, 100% { opacity: 0; } }
  @keyframes vz-led-beat { 0%, 100% { opacity: calc(var(--vz-led, 1) * 0.08); } 50% { opacity: var(--vz-led, 1); } }
  @keyframes vz-led-fast { 0% { opacity: var(--vz-led, 1); } 50% { opacity: calc(var(--vz-led, 1) * 0.04); } }
`;var S=H=>{let V=H.toFixed(4).replace(/0+$/,"");return V.endsWith(".")?`${V}0`:V},i5=H=>`vec3(${S(H[0])}, ${S(H[1])}, ${S(H[2])})`;function zC(H,V=-1/0,e=3){let t=H.length,C=(d,l)=>[d[0]-l[0],d[1]-l[1],d[2]-l[2]],r=(d,l,p,c,v)=>{let A=(v-p)/(c-p);return[d[0]+(l[0]-d[0])*A,d[1]+(l[1]-d[1])*A,d[2]+(l[2]-d[2])*A]},i=d=>Math.hypot(d[0],d[1],d[2]),L=d=>d<0?C(H[0],C(H[1],H[0])):d>=t?C(H[t-1],C(H[t-2],H[t-1])):H[d],o=[];for(let d=0;d<t-1;d++){let[l,p,c,v]=[L(d-1),L(d),L(d+1),L(d+2)],A=0,h=A+Math.sqrt(i(C(p,l))),m=h+Math.sqrt(i(C(c,p))),u=m+Math.sqrt(i(C(v,c))),g=Math.max(8,Math.ceil(i(C(c,p))/.4));for(let b=0;b<g;b++){let y=h+(m-h)*b/g,w=r(l,p,A,h,y),k=r(p,c,h,m,y),P=r(c,v,m,u,y),E=r(r(w,k,A,m,y),r(k,P,h,u,y),h,m,y);o.push([E[0],Math.max(E[1],V),E[2]])}}o.push(H[t-1]);let a=(d,l)=>{let p=C(l,d),c=i(p)||1;return[p[0]/c,p[1]/c,p[2]/c]},n=Math.cos(e*Math.PI/180),M=[o[0]],s=a(o[0],o[1]);for(let d=1;d<o.length-1;d++){let l=a(o[d],o[d+1]);l[0]*s[0]+l[1]*s[1]+l[2]*s[2]<n&&(M.push(o[d]),s=l)}return M.push(o[o.length-1]),M}function BC(H,V,e){let t=i=>{let L=[1/0,1/0,1/0],o=[-1/0,-1/0,-1/0];for(let a of i)for(let n=0;n<3;n++)L[n]=Math.min(L[n],a[n]),o[n]=Math.max(o[n],a[n]);return{c:L.map((a,n)=>(a+o[n])/2),h:L.map((a,n)=>(o[n]-a)/2)}},C=t(V),r=[];for(let i=0;i<V.length-1;i+=8){let L=V.slice(i,Math.min(V.length,i+9)),o=t(L),a=L.slice(1).map((n,M)=>`    d = min(d, sdSeg(p, ${i5(L[M])}, ${i5(n)}));`).join(`
`);r.push(`  if (sdBox(p - ${i5(o.c)}, ${i5(o.h)}) < d) {
${a}
  }`)}return`float ${H}Box(vec3 p) { return sdBox(p - ${i5(C.c)}, ${i5(C.h.map(i=>i+e+1))}); }
float ${H}(vec3 p) {
  float d = 1e5;
${r.join(`
`)}
  return d - ${S(e)};
}`}var V5=2.3,Wi=zC([[-47,58,-23],[-49,53,-29.5],[-58,44,-32],[-71,26,-32],[-78,-6,-30],[-81,-44,-26],[-82.5,-66,-20.5],[-84.5,-80+6.5,-14.5],[-87.5,-80+3.4,-10],[-92,-80+V5+.25,-6],[-98,-80+V5+.02,-2.5],[-120,-80+V5,2],[-200,-80+V5,8],[-340,-80+V5,11],[-560,-80+V5,12]],-80+V5),r5=1.1,Ui=zC([...[[3.2,4],[6,3.95],[10,3.6],[14,2.95],[18,2.2],[22,1.6],[26,1.25],[30,1.1]].map(([H,V])=>I3(0,q.h+H,V-q.d/2)),[q.x-61,-80+r5,q.z-4.5],[q.x-84,-80+r5,q.z-2],[q.x-118,-80+r5,q.z+3],[q.x-184,-80+r5,q.z+9],[q.x-334,-80+r5,q.z+15],[-640,-80+r5,q.z+16]],-80+r5),FC=(()=>{let H=[1/0,1/0,1/0],V=[-1/0,-1/0,-1/0];for(let e of[-q.w/2-3,q.w/2+3])for(let t of[-1,q.h+4.5])for(let C of[-q.d/2-.5,q.d/2+1]){let r=I3(e,t,C);for(let i=0;i<3;i++)H[i]=Math.min(H[i],r[i]),V[i]=Math.max(V[i],r[i])}return{c:H.map((e,t)=>(e+V[t])/2),h:H.map((e,t)=>(V[t]-e)/2)}})(),{along:DC,across:EC,mid:qi}=b6,G3=.22,B2=Z0,D=gC,L1=ZC,G5=(()=>{let[H,V]=L1.riser.a,[e,t]=L1.riser.b,C=Math.hypot(e-H,t-V);return{cu:(H+e)/2,cy:(V+t)/2,ca:(e-H)/C,sa:(t-V)/C,hl:C/2}})(),Qi=`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform vec2 uOrigin;
uniform vec2 uStep;
uniform float uH;
uniform vec3 uEye;
uniform vec3 uRight;
uniform vec3 uUp;
uniform vec3 uBack;
uniform float uFocal;
uniform float uScale;
uniform vec2 uCenter;
uniform float uAngle;
uniform float uFrost;
uniform float uWet;
uniform float uDark;
uniform float uLayer;
uniform float uWater;
uniform vec3 uTint;
uniform float uBare;

#define M_COPPER 1.0
#define M_BRASS 2.0
#define M_SOLDER 3.0
#define M_STEEL 4.0
#define M_GRIP 5.0
#define M_WHITE 6.0
#define M_CLAMP 7.0
#define M_PAD 8.0
#define M_KNOB 9.0
#define M_STAINLESS 10.0
#define M_DELRIN 11.0
#define M_CABLE 12.0
#define M_LEAD 13.0
#define M_PROBE 14.0
#define M_CONTACT 15.0

// front faces of the legs (z, mm): the right one sits well back so the open handle swings past it
#define LEG_ZF_L 15.0
#define LEG_ZF_R -10.5
// radius of each leg's outer front edge
#define LEG_R_L 12.0
#define LEG_R_R 6.0

float gC;
float gS;

// ---- noise ---------------------------------------------------------------------------------------
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float hash13(vec3 p3) {
  p3 = fract(p3 * 0.1031);
  p3 += dot(p3, p3.zyx + 31.32);
  return fract((p3.x + p3.y) * p3.z);
}
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 u = fract(p);
  u = u * u * (3.0 - 2.0 * u);
  return mix(mix(hash12(i), hash12(i + vec2(1.0, 0.0)), u.x), mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x), u.y);
}
float vnoise3(vec3 p) {
  vec3 i = floor(p);
  vec3 u = fract(p);
  u = u * u * (3.0 - 2.0 * u);
  float a = mix(mix(hash13(i), hash13(i + vec3(1.0, 0.0, 0.0)), u.x), mix(hash13(i + vec3(0.0, 1.0, 0.0)), hash13(i + vec3(1.0, 1.0, 0.0)), u.x), u.y);
  float b = mix(mix(hash13(i + vec3(0.0, 0.0, 1.0)), hash13(i + vec3(1.0, 0.0, 1.0)), u.x), mix(hash13(i + vec3(0.0, 1.0, 1.0)), hash13(i + vec3(1.0, 1.0, 1.0)), u.x), u.y);
  return mix(a, b, u.z);
}
float fbm2(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    s += a * vnoise(p);
    p = p * 2.03 + vec2(17.1, 9.4);
    a *= 0.5;
  }
  return s;
}

// ---- distance primitives -------------------------------------------------------------------------
float sdBox(vec3 p, vec3 b) {
  vec3 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0);
}
float sdRBox(vec3 p, vec3 b, float r) {
  vec3 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0) - r;
}
float sdRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
/** Rounded cylinder: radial distance pr, axial coordinate py, radius r, half length h, edge radius e. */
float sdCyl(float pr, float py, float r, float h, float e) {
  vec2 d = vec2(pr - r + e, abs(py) - h + e);
  return min(max(d.x, d.y), 0.0) + length(max(d, 0.0)) - e;
}
float sdSeg(vec3 p, vec3 a, vec3 b) {
  vec3 pa = p - a;
  vec3 ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h);
}
float sdSeg2(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h);
}
/** Hexagon in 2D, r = apothem (half the size across flats). */
float sdHex(vec2 p, float r) {
  const vec3 k = vec3(-0.866025404, 0.5, 0.577350269);
  p = abs(p);
  p -= 2.0 * min(dot(k.xy, p), 0.0) * k.xy;
  p -= vec2(clamp(p.x, -k.z * r, k.z * r), r);
  return length(p) * sign(p.y);
}
/** 2D box with its own radius per corner: r = (+x+y, +x-y, -x+y, -x-y). */
float sdRBox4(vec2 p, vec2 b, vec4 r) {
  r.xy = (p.x > 0.0) ? r.xy : r.zw;
  r.x = (p.y > 0.0) ? r.x : r.y;
  vec2 q = abs(p) - b + r.x;
  return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r.x;
}
float smin(float a, float b, float k) {
  float h = max(k - abs(a - b), 0.0) / k;
  return min(a, b) - h * h * k * 0.25;
}
float rinter(float a, float b, float r) {
  vec2 u = max(vec2(r + a, r + b), vec2(0.0));
  return min(-r, max(a, b)) + length(u);
}
vec2 opU(vec2 a, vec2 b) {
  return a.x < b.x ? a : b;
}

// ---- the valve (fixed parts) ---------------------------------------------------------------------
vec2 mapValve(vec3 p) {
  float r = length(p.yz);
  float ax = abs(p.x);
  // cast body: barrel, a short taper into the left cup, the hex end piece of the two-piece body on the right
  float barrel = sdCyl(r, p.x - ${S((D.barrelX[0]+D.barrelX[1])/2)}, ${S(D.barrelR)}, ${S((D.barrelX[1]-D.barrelX[0])/2)}, 3.0);
  float taper = max(r - mix(${S(D.barrelR-1.5)}, ${S(D.cupR)}, clamp((${S(D.barrelX[0])} - p.x) / ${S(D.taperX[1]-D.taperX[0])}, 0.0, 1.0)), abs(p.x - ${S((D.taperX[0]+D.taperX[1])/2)}) - ${S((D.taperX[1]-D.taperX[0])/2+.6)});
  float ring = max(sdHex(p.yz, ${S(D.ringApothem)}) - 0.6, abs(p.x - ${S((D.ringX[0]+D.ringX[1])/2)}) - ${S((D.ringX[1]-D.ringX[0])/2)});
  // sweat cups, with a small bead at each mouth
  float cupL = sdCyl(r, p.x - ${S((D.taperX[0]-D.cupEnd)/2)}, ${S(D.cupR)}, ${S((D.cupEnd+D.taperX[0])/2)}, 1.0);
  float cupR = sdCyl(r, p.x - ${S((D.ringX[1]+D.cupEnd)/2)}, ${S(D.cupR)}, ${S((D.cupEnd-D.ringX[1])/2)}, 1.0);
  float body = smin(barrel, min(taper, cupL), 2.0);
  body = min(body, min(ring, cupR));
  // stem neck and hex packing nut
  float boss = sdCyl(length(p.xz), p.y - ${S(D.bossTop-6)}, ${S(D.bossR)}, 6.0, 1.4);
  body = smin(body, boss, 3.0);
  float nut = max(sdHex(p.xz, ${S(D.nutApothem)}) - 0.4, abs(p.y - ${S((D.bossTop+D.nutTop)/2)}) - ${S((D.nutTop-D.bossTop)/2)});
  body = min(body, nut);
  // drain cap on the front, low on the barrel
  vec2 dc = p.xy - vec2(${S(D.drain.x)}, ${S(D.drain.y)});
  float cap = sdCyl(length(dc), p.z - ${S(D.drain.z-5)}, ${S(D.drain.r)}, 5.0, 0.9);
  body = smin(body, cap, 1.4);
  vec2 res = vec2(body, M_BRASS);
  // solder fillets where the pipe enters the cups
  float solder = length(vec2(r - ${S(11.11+.3)}, ax - ${S(D.cupEnd+.15)})) - 1.0;
  res = opU(res, vec2(solder, M_SOLDER));
  return res;
}

// ---- the turning parts, in the stem's frame (q.z along the handle) -------------------------------
vec3 toRotor(vec3 p) {
  return vec3(gC * p.x - gS * p.z, p.y, gS * p.x + gC * p.z);
}
vec2 mapRotor(vec3 p) {
  vec3 q = toRotor(p);
  float pr = length(q.xz);
  // drive sleeve, from the top of the fork up into the collar
  float sleeveBot = uBare > 0.5 ? 36.0 : ${S(36+S6)};
  float sleeve = sdCyl(pr, q.y - 0.5 * (sleeveBot + 57.1), 12.6, 0.5 * (57.1 - sleeveBot), 0.9);
  // fork (grey Delrin, as on the LR): a U round the foot of the sleeve, rounded behind and open in
  // front, its two prongs reaching forward either side of the handle with a short tooth at each tip
  // (the underside, straight-on and parts shots). Installed, it rides on the handle FORK_LIFT higher
  // than it hangs in the product shots, which are rendered with uBare.
  vec3 qf0 = q - vec3(0.0, uBare > 0.5 ? 0.0 : ${S(S6)}, 0.0);
  float plan = min(length(qf0.xz - vec2(0.0, 2.5)) - 16.5, sdRBox4(vec2(qf0.x, qf0.z - 12.0), vec2(16.5, 9.5), vec4(3.0, 0.0, 3.0, 0.0)));
  vec2 fe = vec2(plan + 1.0, abs(qf0.y - 28.25) - 6.75);
  float fork = min(max(fe.x, fe.y), 0.0) + length(max(fe, 0.0)) - 1.0;
  float teeth = sdRBox(vec3(abs(qf0.x) - 13.35, qf0.y - 19.5, qf0.z - 18.25), vec3(3.15, 4.5, 3.25), 0.7);
  fork = smin(fork, teeth, 1.0);
  // the slot the handle sits in, open in front and underneath
  float slot = max(sdRBox4(vec2(qf0.x, qf0.z - 21.0), vec2(8.2, 30.0), vec4(0.0, 5.0, 0.0, 5.0)), qf0.y - 31.0);
  fork = max(fork, -slot);
  fork = smin(fork, sleeve, 2.5);
  vec2 res = vec2(fork, M_DELRIN);
  // lever: flat end on the stem, riser, dipped grip
  float flatEnd = sdRBox(q - vec3(0.0, ${S((L1.flat.y0+L1.flat.y1)/2)}, ${S((L1.flat.u0+L1.flat.u1)/2)}), vec3(${S(L1.flat.w)}, ${S((L1.flat.y1-L1.flat.y0)/2)}, ${S((L1.flat.u1-L1.flat.u0)/2)}), 0.8);
  vec2 rl = vec2(q.z - ${S(G5.cu)}, q.y - ${S(G5.cy)});
  rl = vec2(${S(G5.ca)} * rl.x + ${S(G5.sa)} * rl.y, -${S(G5.sa)} * rl.x + ${S(G5.ca)} * rl.y);
  float ris = sdRBox(vec3(q.x, rl.y, rl.x), vec3(${S(L1.riser.w)}, ${S(L1.riser.t)}, ${S(G5.hl+1.2)}), 0.6);
  float metal = min(flatEnd, ris);
  float stem = sdCyl(pr, q.y - ${S((D.nutTop+L1.flat.y0)/2)}, 3.6, ${S((L1.flat.y0-D.nutTop)/2+.4)}, 0.3);
  float lnut = max(sdHex(q.xz, 5.0) - 0.3, abs(q.y - ${S(L1.flat.y1+1.75)}) - 1.75);
  metal = min(metal, min(stem, lnut));
  if (uBare > 0.5) return res;
  res = opU(res, vec2(metal, M_STEEL));
  float gl2 = sdRect(vec2(q.x, q.z - ${S((L1.grip.u0+L1.grip.u1)/2)}), vec2(${S(L1.grip.w)}, ${S((L1.grip.u1-L1.grip.u0)/2)}), 5.0);
  vec2 gw = vec2(gl2 + 2.4, abs(q.y - ${S(L1.grip.y)}) - ${S(L1.grip.t)} + 2.4);
  float grip = min(max(gw.x, gw.y), 0.0) + length(max(gw, 0.0)) - 2.4;
  res = opU(res, vec2(grip, M_GRIP));
  return res;
}

// ---- housing, legs and collar --------------------------------------------------------------------
/** Plan of the housing: a superellipse, squarer behind (where the legs come down) than in front. */
float sdPlan(vec2 q) {
  vec2 ab = vec2(${S(B2.a)}, ${S(B2.b)});
  float n = q.y < 0.0 ? 3.4 : ${S(B2.n)};
  vec2 u = max(abs(q) / ab, vec2(1e-4));
  vec2 un = pow(u, vec2(n));
  float s = un.x + un.y;
  float fr = pow(s, 1.0 / n);
  vec2 g = pow(u, vec2(n - 1.0)) / ab * pow(s, 1.0 / n - 1.0);
  return (fr - 1.0) / max(length(g), 1e-3);
}
/** Piecewise-linear profile through (y0, a0), (y1, a1), (y2, a2). */
float pw3(float y, vec2 k0, vec2 k1, vec2 k2) {
  return y < k1.x ? mix(k0.y, k1.y, clamp((y - k0.x) / (k1.x - k0.x), 0.0, 1.0)) : mix(k1.y, k2.y, clamp((y - k1.x) / (k2.x - k1.x), 0.0, 1.0));
}
/**
 * A leg: outer and inner faces as measured on the straight-on LR shot, front and back faces from the
 * fitted three-quarter shot. Its front face is flat all the way up and meets the underside of the
 * housing in a small fillet, with no bulge.
 */
float sdLeg(vec3 p, float xo, float xi, float zf, float zb, vec4 rc) {
  float d2 = sdRBox4(vec2(p.x - 0.5 * (xo + xi), p.z - 0.5 * (zf + zb)), vec2(0.5 * abs(xo - xi), 0.5 * (zf - zb)), rc);
  return max(d2 * 0.85, max(33.0 - p.y, p.y - 76.0));
}
/** Elliptical round between a plan outline (dp) and a height plane (dy): rx across, ry up or down. */
float capRound(float dp, float dy, float rx, float ry) {
  vec2 w = vec2(dp + rx, dy * (rx / ry) + rx);
  return (min(max(w.x, w.y), 0.0) + length(max(w, 0.0)) - rx) * min(1.0, ry / rx);
}
float mapHousing(vec3 p) {
  vec2 q = vec2(p.x, p.z - ${S(B2.zc)});
  float dp = sdPlan(q);
  float top = ${S(B2.crown)} - ${S(B2.domeX)} * (q.x / 60.0) * (q.x / 60.0) - ${S(B2.domeZ)} * (q.y / 29.0) * (q.y / 29.0);
  // the underside is about 3 mm higher at the right end of the arch than the left (LR shot)
  float bot = ${S(B2.bottom)} + 0.6 + 1.5 * clamp(p.x / 30.0, -1.0, 1.0);
  float body = max(capRound(dp, p.y - top, 13.0, 18.0), capRound(dp, bot - p.y, 16.0, 15.0));
  float yl = p.y;
  float legL = sdLeg(p, pw3(yl, vec2(35.0, -64.3), vec2(55.0, -68.5), vec2(66.0, -70.3)), pw3(yl, vec2(35.0, -40.1), vec2(55.0, -38.3), vec2(64.0, -35.0)), LEG_ZF_L, -21.0, vec4(4.0, 4.0, LEG_R_L, 4.0));
  float legR = sdLeg(p, pw3(yl, vec2(35.0, 61.2), vec2(55.0, 62.6), vec2(66.0, 64.1)), pw3(yl, vec2(35.0, 41.9), vec2(55.0, 40.4), vec2(64.0, 37.5)), LEG_ZF_R, -21.0, vec4(LEG_R_R, 4.0, 4.0, 4.0));
  // The legs never reach outside the housing's outline, and their fillet fades out toward it, so the
  // case runs down into them flush, with no lip at the seam (the fillet stays in the arch's corners).
  float legs = max(min(legL, legR), dp - 0.2);
  body = smin(body, legs, 0.2 + 4.8 * smoothstep(1.0, 7.0, -dp));
  float collar = sdCyl(length(p.xz), p.y - 62.5, 15.8, 5.4, 1.1);
  return smin(body, collar, 2.0);
}

// ---- clamps --------------------------------------------------------------------------------------
/** Side profile (y, z) of a clamp: a C round the pipe, open underneath. */
float clampProfile(vec3 p, float ybot) {
  // top block under the leg, and the jaw: a band round the pipe whose front stays flat for the knob
  float block = sdRBox4(vec2(p.z - 0.5, p.y - 22.0), vec2(24.0, 11.5), vec4(4.0, 2.0, 4.0, 2.0));
  float band = length(p.yz - vec2(-1.0, 1.0)) - 23.6;
  float front = sdRBox4(vec2(p.z - 16.5, p.y - 0.5 * (24.0 + ybot)), vec2(8.0, 0.5 * (24.0 - ybot)), vec4(3.0, 9.0, 3.0, 4.0));
  float outer = smin(smin(block, band, 4.0), front, 3.0);
  float bore = length(p.yz) - 14.6;
  // the jaws part underneath, the gap a little behind centre
  float slot = sdRect(vec2(p.z + 1.5, p.y + 24.0), vec2(7.5, 20.0), 2.5);
  return max(outer, -min(bore, slot));
}
vec2 mapClamp(vec3 p, float right) {
  float xa;
  float xb;
  float ybot;
  if (right > 0.5) {
    xa = 44.2 + 1.3 * smoothstep(-8.0, -18.0, p.y) - 6.9 * smoothstep(12.0, 27.0, p.y);
    xb = 64.8 - 2.7 * smoothstep(-8.0, -18.0, p.y) + 4.3 * smoothstep(9.0, 21.0, p.y);
    ybot = -18.0;
  } else {
    xa = -64.6 + 2.3 * smoothstep(-8.0, -19.5, p.y) - 4.2 * smoothstep(8.0, 22.0, p.y);
    xb = -41.1 - 2.8 * smoothstep(-8.0, -19.0, p.y) + 5.7 * smoothstep(14.0, 25.0, p.y);
    ybot = -20.0;
  }
  float dx = max(xa - p.x, p.x - xb);
  float body = rinter(clampProfile(p, ybot), dx, 1.6);
  vec2 res = vec2(body, M_CLAMP);
  // ribbed rubber liner inside the C
  float liner = abs(length(p.yz) - 12.85) - 1.75;
  float slot = sdRect(vec2(p.z - 1.0, p.y + 22.0), vec2(8.0, 18.0), 2.0);
  liner = max(max(liner, dx + 1.2), -slot);
  res = opU(res, vec2(liner, M_PAD));
  return res;
}

// ---- knobs: flat paddles standing straight out from the clamps -----------------------------------
// The same part on both clamps: a short hub on the clamp screw and a flat paddle you grip to turn it,
// a rounded triangle widening from the hub to a broad, rounded end (the parts and underside shots). The clamps' jaws hinge on opposite sides, so the left screw points a little up and
// the right one a little down (tilt, radians); psi turns the paddle about its screw (0 lies flat, as in
// the product shots; a quarter turn stands it upright).
/** A cone with round ends in 2D: circle r1 at the origin, circle r2 at (0, h), joined by tangents. */
float sdUnevenCapsule(vec2 p, float r1, float r2, float h) {
  p.x = abs(p.x);
  float b = (r1 - r2) / h;
  float a = sqrt(1.0 - b * b);
  float k = dot(p, vec2(-b, a));
  if (k < 0.0) return length(p) - r1;
  if (k > a * h) return length(p - vec2(0.0, h)) - r2;
  return dot(p, vec2(a, b)) - r1;
}
vec2 mapKnob(vec3 p, vec2 at, float tilt, float psi) {
  vec3 o = vec3(at, 24.3);
  vec3 a = vec3(0.0, sin(tilt), cos(tilt));
  vec3 v0 = vec3(0.0, cos(tilt), -sin(tilt));
  vec3 w = cos(psi) * vec3(1.0, 0.0, 0.0) + sin(psi) * v0;
  vec3 n = cos(psi) * v0 - sin(psi) * vec3(1.0, 0.0, 0.0);
  vec3 d = p - o;
  float la = dot(d, a);
  float lw = dot(d, w);
  float ln = dot(d, n);
  float rr = length(vec2(lw, ln));
  // straight sides flaring from the hub to a broad end that is round all the way across: a cone with
  // round ends, stretched half as wide again, so the end is a gentle arc rolling into well-rounded
  // corners, 25 mm across (squeezing x makes this a lower bound on the distance, as marching needs)
  float d2 = sdUnevenCapsule(vec2(lw / 1.5, la - 9.0), 3.0, 8.33, 12.67);
  float th = 3.4 - 0.03 * clamp(la - 10.0, 0.0, 20.0);
  vec2 ww = vec2(d2 + 2.4, abs(ln) - th + 2.4);
  float paddle = min(max(ww.x, ww.y), 0.0) + length(max(ww, 0.0)) - 2.4;
  float hub = sdCyl(rr, la - 9.0, 4.8, 4.6, 1.4);
  vec2 res = vec2(smin(paddle, hub, 2.6), M_KNOB);
  float screw = sdCyl(rr, la - 1.5, 2.4, 5.5, 0.3);
  return opU(res, vec2(screw, M_STAINLESS));
}

// ---- cables and the leak probe -----------------------------------------------------------------------
${BC("powerCable",Wi,V5)}
${BC("probeLead",Ui,r5)}
/**
 * The leak probe, lying flat. In its own frame x runs across its face, y along it from the feet to the
 * peak and z out of its face, which looks up.
 */
vec2 mapProbe(vec3 p) {
  vec3 q0 = p - vec3(${S(q.x)}, ${S(-80+q.d/2)}, ${S(q.z)});
  vec3 q = vec3(dot(q0.xz, vec2(${S(EC[0])}, ${S(EC[1])})), dot(q0.xz, vec2(${S(DC[0])}, ${S(DC[1])})) + ${S(qi)}, q0.y);
  float ux = abs(q.x);
  float wz = abs(q.z);
  // outline of the tab: square sides, a low roof up to the peak, two feet with a notch between them
  float outline = max(max(ux - ${S(q.w/2)}, (q.y + 0.54 * ux - ${S(q.h)}) * 0.88), -q.y);
  outline = max(outline, -max(ux - 7.5, (q.y + 0.47 * ux - 6.0) * 0.905));
  // its faces: flat below a shallow V across them, bevelled back above it toward the peak
  float faces = max(wz - ${S(q.d/2)}, (wz + ${S(G3)} * q.y - ${S(G3*.35)} * ux - ${S(q.d/2+G3*17.7)}) * ${S(1/Math.hypot(1,G3,G3*.35))});
  float d = rinter(outline, faces, 0.8);
  // a mounting ear at each shoulder: a short tube through the tab
  vec2 ec = vec2(ux - 11.0, q.y - 22.0);
  d = smin(d, sdCyl(length(ec), q.z, 4.0, ${S(q.d/2)}, 0.7), 1.2);
  d = max(d, 1.8 - length(ec));
  // strain relief at the peak, with a ring round its top
  float rr = length(q.xz);
  d = smin(d, sdCyl(rr, q.y - ${S(q.h+.8)}, 2.3, 2.6, 0.5), 1.0);
  d = min(d, sdCyl(rr, q.y - ${S(q.h+2.6)}, 2.8, 0.45, 0.3));
  vec2 res = vec2(d, M_PROBE);
  // the two pins: metal strips showing in a window on the face, and their ends in the notch between the feet
  float strips = sdRBox(vec3(ux - 1.8, q.y - 10.5, q.z - ${S(q.d/2-.1)}), vec3(0.75, 3.6, 0.4), 0.2);
  float pins = sdRBox(vec3(ux - 1.8, q.y - 3.3, q.z), vec3(0.7, 2.6, 0.45), 0.2);
  return opU(res, vec2(min(strips, pins), M_CONTACT));
}

vec2 mapObj(vec3 p) {
  vec2 res = vec2(max(length(p.yz) - ${S(11.11)}, abs(p.x) - 900.0), M_COPPER);
  if (uBare > 0.5) res.x = 1e5;
  if (uBare < 0.5 && sdBox(p - vec3(0.0, 5.0, 3.0), vec3(42.0, 24.0, 26.0)) < res.x) res = opU(res, mapValve(p));
  float br = max(length(p.xz) - 104.0, abs(p.y - 37.0) - 23.5);
  if (br < res.x) res = opU(res, mapRotor(p));
  if (sdBox(p - vec3(0.0, 70.0, 5.0), vec3(72.0, 38.0, 32.0)) < res.x) res = opU(res, vec2(mapHousing(p), M_WHITE));
  if (sdBox(p - vec3(-50.85, 6.75, 1.75), vec3(17.0, 27.0, 25.5)) < res.x) res = opU(res, mapClamp(p, 0.0));
  if (sdBox(p - vec3(53.2, 7.75, 1.75), vec3(16.5, 26.0, 25.5)) < res.x) res = opU(res, mapClamp(p, 1.0));
  // Knobs upright on the stage; lying flat, as in the LR product shot, for checks.
  float psi = uBare > 0.5 ? 0.0 : 1.5708;
  if (sdBox(p - vec3(-53.5, 18.0, 40.0), vec3(14.0, 20.0, 20.0)) < res.x) res = opU(res, mapKnob(p, vec2(-53.5, 11.0), 0.38, psi));
  if (sdBox(p - vec3(54.6, 0.0, 40.0), vec3(14.0, 17.0, 20.0)) < res.x) res = opU(res, mapKnob(p, vec2(54.6, 11.4), -0.47, psi));
  if (uBare > 0.5) return res;
  if (powerCableBox(p) < res.x) res = opU(res, vec2(powerCable(p), M_CABLE));
  if (probeLeadBox(p) < res.x) res = opU(res, vec2(probeLead(p), M_LEAD));
  if (sdBox(p - ${i5(FC.c)}, ${i5(FC.h)}) < res.x) res = opU(res, mapProbe(p));
  return res;
}

vec3 calcNormal(vec3 p, float e) {
  const vec2 k = vec2(1.0, -1.0);
  return normalize(k.xyy * mapObj(p + k.xyy * e).x + k.yyx * mapObj(p + k.yyx * e).x + k.yxy * mapObj(p + k.yxy * e).x + k.xxx * mapObj(p + k.xxx * e).x);
}

/** Ray march; returns (t, material), material 0 for a miss. */
vec2 march(vec3 ro, vec3 rd, float tmin, float tmax, float pix) {
  float t = tmin;
  for (int i = 0; i < 160; i++) {
    vec3 p = ro + rd * t;
    vec2 h = mapObj(p);
    float eps = max(0.02, pix * t);
    if (h.x < eps) return vec2(t, h.y);
    t += h.x * 0.85;
    if (t > tmax) break;
  }
  return vec2(-1.0, 0.0);
}

float softShadow(vec3 ro, vec3 rd, float k) {
  float res = 1.0;
  float t = 0.6;
  float ph = 1e5;
  for (int i = 0; i < 56; i++) {
    float h = mapObj(ro + rd * t).x;
    // The penumbra estimate from two samples only holds while h at most doubles per step; the minimum
    // step below can break that next to an edge, which would read as a hard false shadow.
    float y = h * h / (2.0 * ph);
    if (y >= h) y = 0.0;
    float d = sqrt(max(h * h - y * y, 0.0));
    res = min(res, k * d / max(0.0001, t - y));
    ph = h;
    t += clamp(h, 0.4, 14.0);
    if (res < 0.003 || t > 420.0) break;
  }
  res = clamp(res, 0.0, 1.0);
  return res * res * (3.0 - 2.0 * res);
}

float calcAO(vec3 p, vec3 n) {
  float occ = 0.0;
  float sca = 1.0;
  for (int i = 0; i < 5; i++) {
    float hh = 0.6 + 4.2 * float(i);
    float d = mapObj(p + n * hh).x;
    occ += (hh - d) * sca;
    sca *= 0.72;
  }
  return clamp(1.0 - 0.05 * occ, 0.0, 1.0);
}

// ---- the room ------------------------------------------------------------------------------------------
// Light: a soft key from the upper left front (a window), a broad fill from the right, the white
// ceiling above and bounce from the floor. Dark: the same room at night, lit only by a work lamp up to
// the right whose warm pool falls off across the wall, with a dim cool ambient.
vec3 gKeyDir;
float gKeyAtt;
const vec3 LAMP = vec3(300.0, 430.0, 330.0);
const vec3 LAMP_AIM = vec3(0.0, 20.0, 0.0);
/** Point the key light at a shading point (the lamp is a point light with a soft cone). */
void setKey(vec3 p) {
  if (uDark > 0.5) {
    vec3 d = LAMP - p;
    float r = length(d);
    gKeyDir = d / r;
    float c = dot(-gKeyDir, normalize(LAMP_AIM - LAMP));
    float r0 = length(LAMP - LAMP_AIM);
    gKeyAtt = smoothstep(0.86, 0.985, c) * (r0 * r0) / (r * r);
  } else {
    gKeyDir = normalize(vec3(-0.24, 0.77, 0.59));
    gKeyAtt = 1.0;
  }
}
vec3 keyDir() {
  return gKeyDir;
}
vec3 keyCol() {
  return (uDark > 0.5 ? vec3(2.35, 2.12, 1.86) : vec3(2.55, 2.52, 2.45)) * gKeyAtt;
}
const float KEY_COS = 0.9877;
vec3 fillDir() {
  return uDark > 0.5 ? normalize(vec3(-0.7, 0.35, 0.6)) : normalize(vec3(0.85, 0.28, 0.45));
}
vec3 fillCol() {
  return uDark > 0.5 ? vec3(0.1, 0.12, 0.16) : vec3(0.55, 0.56, 0.58);
}

/** Radiance arriving from direction d; rough = how blurred (0 sharp \u2026 1 diffuse). */
vec3 envRad(vec3 d, float rough) {
  float y = d.y;
  vec3 ceilC = uDark > 0.5 ? vec3(0.04, 0.043, 0.055) : vec3(0.95, 0.95, 0.97);
  vec3 wall = uDark > 0.5 ? vec3(0.03, 0.029, 0.03) : vec3(0.46, 0.45, 0.44);
  vec3 flr = uDark > 0.5 ? vec3(0.016, 0.015, 0.014) : vec3(0.2, 0.19, 0.18);
  float sky = smoothstep(0.2 - 0.3 * rough, 0.85 + 0.1 * rough, y);
  float gnd = smoothstep(0.05 + 0.2 * rough, -0.15 - 0.3 * rough, y);
  vec3 c = mix(mix(wall, ceilC, sky), flr, gnd);
  // the key light seen in reflections, widened by roughness
  vec3 kd = keyDir();
  float kc = dot(d, kd);
  float w = 0.012 + 0.35 * rough * rough;
  float blob = smoothstep(KEY_COS - w * 1.2, KEY_COS + 0.004, kc);
  c += keyCol() * blob * (1.0 / (1.0 + 40.0 * rough * rough)) * 9.0;
  // a broad soft box for the fill
  float fc = dot(d, fillDir());
  c += fillCol() * smoothstep(0.7 - 0.3 * rough, 0.95, fc) * 2.2;
  return c;
}

vec3 irradiance(vec3 n, float ao, float sh) {
  vec3 ceilC = uDark > 0.5 ? vec3(0.035, 0.04, 0.052) : vec3(0.78, 0.78, 0.8);
  vec3 grnd = uDark > 0.5 ? vec3(0.018, 0.016, 0.015) : vec3(0.2, 0.19, 0.175);
  float up = 0.5 + 0.5 * n.y;
  vec3 e = (ceilC * up + grnd * (1.0 - up)) * ao;
  float k = (dot(n, keyDir()) + 0.08) / 1.08;
  e += keyCol() * max(k, 0.0) * sh;
  e += fillCol() * max(dot(n, fillDir()), 0.0) * (0.5 + 0.5 * ao);
  return e;
}

// GGX specular from the key light (an area light: roughness widened by its size)
vec3 keySpec(vec3 n, vec3 v, float rough, vec3 F0) {
  vec3 l = keyDir();
  vec3 hv = normalize(l + v);
  float nl = max(dot(n, l), 0.0);
  float nv = max(dot(n, v), 1e-3);
  float nh = max(dot(n, hv), 0.0);
  float a = max(rough * rough, 0.012) + 0.02;
  float a2 = a * a;
  float dd = nh * nh * (a2 - 1.0) + 1.0;
  float D = a2 / (3.14159 * dd * dd);
  float kk = a * 0.5;
  float G = (nl / (nl * (1.0 - kk) + kk)) * (nv / (nv * (1.0 - kk) + kk));
  vec3 F = F0 + (1.0 - F0) * pow(clamp(1.0 - dot(hv, v), 0.0, 1.0), 5.0);
  return F * (D * G / (4.0 * nv + 1e-3));
}

// ---- printed logo and button on the top ---------------------------------------------------------------
float sdZ(vec2 p) {
  float d = sdSeg2(p, vec2(-2.45, 2.55), vec2(2.35, 2.55));
  d = min(d, sdSeg2(p, vec2(2.35, 2.55), vec2(-2.45, -2.55)));
  d = min(d, sdSeg2(p, vec2(-2.45, -2.55), vec2(2.45, -2.55)));
  return d - 0.58;
}
float sdO(vec2 p) {
  return abs(length(p) - 2.62) - 0.58;
}
float sdLogo(vec2 p) {
  // "zooz", lower case, 6.3 mm tall, read from the front
  return min(min(sdZ(p - vec2(-10.2, 0.0)), sdO(p - vec2(-3.45, 0.0))), min(sdO(p - vec2(3.45, 0.0)), sdZ(p - vec2(10.2, 0.0))));
}

struct Mat {
  vec3 alb;
  vec3 f0;
  float rough;
  float metal;
};

vec3 bumpAlong(vec3 n, vec3 t, float amt) {
  return normalize(n + t * amt);
}

vec3 shadeObj(vec3 p, vec3 n, vec3 rd, float m, float pix) {
  setKey(p);
  vec3 v = -rd;
  Mat mt;
  mt.alb = vec3(0.8);
  mt.f0 = vec3(0.045);
  mt.rough = 0.4;
  mt.metal = 0.0;
  float aoK = 1.0;
  float frostable = 0.0;
  float wetK = 0.0;

  if (m == M_WHITE || m == M_CLAMP || m == M_PROBE) {
    mt.alb = vec3(0.82, 0.825, 0.83);
    mt.f0 = vec3(0.042);
    mt.rough = 0.34;
    if (m == M_WHITE) {
      // seam between the top shell and the lower shell
      float sg = 1.0 - smoothstep(0.18, 0.55, abs(p.y - ${S(B2.seam)}));
      mt.alb *= 1.0 - 0.55 * sg * step(abs(n.y), 0.85);
      aoK *= 1.0 - 0.35 * sg;
      if (n.y > 0.8) {
        vec2 lp = vec2(p.x + 41.0, -(p.z + 5.0));
        float lg = sdLogo(lp);
        float cov = 1.0 - smoothstep(-0.25, 0.25, lg);
        mt.alb = mix(mt.alb, vec3(0.42, 0.43, 0.45), cov * 0.85);
        vec2 bp = p.xz - vec2(${S(i2.x)}, ${S(i2.z)});
        float br = length(bp);
        float ring = 1.0 - smoothstep(0.12, 0.45, abs(br - ${S(i2.r)}));
        mt.alb *= 1.0 - 0.16 * ring;
        float inside = 1.0 - smoothstep(${S(i2.r-.4)}, ${S(i2.r)}, br);
        mt.alb *= 1.0 - 0.035 * inside;
        float ang = atan(bp.y, bp.x);
        float dots = (1.0 - smoothstep(0.25, 0.6, abs(br - 5.4))) * smoothstep(0.55, 0.85, cos(ang * 12.0));
        mt.alb *= 1.0 - 0.14 * dots;
      }
      if (n.z > 0.45 && p.y > 64.0 && p.y < 80.0) {
        // two keyhole slots and two small holes on the front of the lower shell
        vec2 a = vec2(abs(p.x) - 32.5, p.y - 71.0);
        float kh = min(length(a + vec2(0.0, 1.2)) - 2.4, sdRect(a - vec2(0.0, 1.6), vec2(1.05, 2.8), 1.0));
        float hole = length(vec2(abs(p.x) - 21.0, p.y - 72.0)) - 0.9;
        float cut = 1.0 - smoothstep(-0.2, 0.25, min(kh, hole));
        mt.alb *= 1.0 - 0.6 * cut;
        aoK *= 1.0 - 0.55 * cut;
      }
    } else if (m == M_CLAMP) {
      bool right = p.x > 0.0;
      float xc = right ? 53.8 : -51.85;
      // grey rubber tips under the jaws
      float tipY = right ? -18.0 : -20.0;
      if (p.y < tipY + 6.6 && p.z > 8.0 && abs(p.x - xc) < 7.6) {
        mt.alb = vec3(0.17, 0.172, 0.175);
        mt.rough = 0.62;
      }
      if (n.z > 0.6) {
        float g = 1.0;
        if (right) {
          float vg = min(abs(p.x - 49.6), abs(p.x - 60.9));
          g *= 1.0 - 0.5 * (1.0 - smoothstep(0.15, 0.5, vg)) * step(17.6, p.y);
          g *= 1.0 - 0.45 * (1.0 - smoothstep(0.15, 0.5, abs(p.y - 17.9))) * step(abs(p.x - 55.25), 13.5);
        } else {
          g *= 1.0 - 0.4 * (1.0 - smoothstep(0.15, 0.5, abs(p.y - 25.2)));
        }
        // dark hole round the screw
        vec2 sc = right ? vec2(54.6, 11.4) : vec2(-53.5, 11.0);
        float sr = length(p.xy - sc);
        g *= 1.0 - 0.75 * (1.0 - smoothstep(3.3, 3.9, sr));
        mt.alb *= g;
        aoK *= mix(1.0, g, 0.6);
      }
      if (abs(n.x) > 0.7) {
        // hinge and pivot pins on the sides
        vec2 pa = right ? vec2(25.0, 17.0) : vec2(25.5, 17.0);
        vec2 pb = right ? vec2(4.0, 19.0) : vec2(-2.0, 19.0);
        float pin = min(length(p.yz - pa), length(p.yz - pb)) - 1.9;
        if (pin < 0.0) {
          mt.alb = vec3(0.6);
          mt.f0 = vec3(0.6);
          mt.metal = 1.0;
          mt.rough = 0.25;
        }
      }
    } else {
      mt.alb = vec3(0.77, 0.775, 0.78);
    }
  } else if (m == M_PAD) {
    mt.alb = vec3(0.17, 0.172, 0.175);
    mt.rough = 0.6;
    float ph = atan(p.y, p.z);
    vec3 tng = normalize(vec3(0.0, cos(ph), -sin(ph)));
    n = bumpAlong(n, tng, 0.35 * sin(ph * 46.0));
    aoK *= 0.8 + 0.2 * (0.5 + 0.5 * sin(ph * 46.0 + 1.2));
  } else if (m == M_KNOB) {
    mt.alb = vec3(0.03, 0.043, 0.12);
    mt.rough = 0.42;
  } else if (m == M_DELRIN) {
    mt.alb = vec3(0.37, 0.375, 0.38);
    mt.rough = 0.4;
    vec3 q = toRotor(p);
    if (q.y > 48.6 && length(q.xz) > 11.8) {
      float ang = atan(q.z, q.x);
      vec3 tng = vec3(-sin(ang), 0.0, cos(ang));
      vec3 tw = vec3(gC * tng.x + gS * tng.z, 0.0, -gS * tng.x + gC * tng.z);
      float rib = sin(ang * 28.0);
      n = bumpAlong(n, tw, 0.55 * rib);
      mt.alb *= 0.86 + 0.14 * (0.5 + 0.5 * cos(ang * 28.0));
    }
  } else if (m == M_STEEL) {
    mt.metal = 1.0;
    mt.f0 = vec3(0.56, 0.58, 0.6);
    mt.rough = 0.3;
    frostable = 1.0;
  } else if (m == M_GRIP) {
    mt.alb = vec3(0.012, 0.015, 0.045);
    mt.f0 = vec3(0.05);
    mt.rough = 0.16;
    frostable = 0.2;
  } else if (m == M_STAINLESS || m == M_CONTACT) {
    mt.metal = 1.0;
    mt.f0 = vec3(0.62, 0.62, 0.63);
    mt.rough = 0.2;
  } else if (m == M_BRASS) {
    mt.metal = 1.0;
    float castN = vnoise3(p * 1.7) * 0.6 + vnoise3(p * 5.3) * 0.4;
    float big = vnoise3(p * 0.12 + 3.0);
    mt.f0 = vec3(0.6, 0.47, 0.27) * (0.74 + 0.2 * big) * (0.86 + 0.14 * castN);
    mt.rough = 0.42 + 0.16 * castN;
    float machined = step(${S(D.ringX[1])}, abs(p.x)) + step(${S(D.bossTop)}, p.y);
    mt.rough = mix(mt.rough, 0.24, clamp(machined, 0.0, 1.0));
    n = normalize(n + 0.06 * (vec3(vnoise3(p * 4.0), vnoise3(p * 4.0 + 7.0), vnoise3(p * 4.0 + 13.0)) - 0.5));
    frostable = 1.0;
    wetK = 1.0;
  } else if (m == M_COPPER) {
    mt.metal = 1.0;
    float ox = fbm2(vec2(p.x * 0.018, atan(p.y, p.z) * 0.9));
    float streak = vnoise(vec2(p.x * 0.004, atan(p.y, p.z) * 9.0));
    float nearJoint = 1.0 - smoothstep(${S(D.cupEnd+1)}, ${S(D.cupEnd+9)}, abs(p.x));
    float tarnish = clamp(0.25 + 0.65 * ox + 0.5 * nearJoint, 0.0, 1.0);
    mt.f0 = mix(vec3(0.9, 0.6, 0.47), vec3(0.5, 0.29, 0.2), tarnish) * (0.92 + 0.1 * streak);
    mt.rough = 0.26 + 0.2 * tarnish;
    frostable = 1.0;
    wetK = 1.0;
  } else if (m == M_SOLDER) {
    mt.metal = 1.0;
    mt.f0 = vec3(0.55, 0.55, 0.54);
    mt.rough = 0.42;
    frostable = 1.0;
    wetK = 1.0;
  } else if (m == M_CABLE) {
    mt.alb = vec3(0.6, 0.61, 0.63);
    mt.rough = 0.38;
  } else if (m == M_LEAD) {
    mt.alb = vec3(0.76, 0.765, 0.77);
    mt.rough = 0.36;
  }

  // Water weeping from the downstream joint: a dark glossy film on its underside.
  if (wetK > 0.0 && uWet > 0.0) {
    float dj = length(vec2(p.x - ${S(g1[0])}, max(p.y - ${S(g1[1]+3)}, 0.0)));
    float film = uWet * (1.0 - smoothstep(3.0, 9.0, dj)) * smoothstep(0.3, -0.5, n.y);
    mt.f0 *= 1.0 - 0.45 * film;
    mt.rough = mix(mt.rough, 0.05, film);
  }

  // Frost on the cold metal: patchy rime, heaviest on the upper surfaces, a faint dull film elsewhere.
  float fr = 0.0;
  if (frostable > 0.0 && uFrost > 0.0) {
    float patch = vnoise3(p * 0.28 + 11.0);
    float grain = vnoise3(p * 1.6) * 0.6 + vnoise3(p * 6.0) * 0.4;
    float cover = smoothstep(-0.45, 0.85, n.y) * 0.78 + 0.42 * patch + 0.28 * grain - 0.22;
    fr = uFrost * frostable * smoothstep(0.22, 0.72, cover);
    mt.f0 = mix(mt.f0, vec3(0.45), 0.25 * uFrost * frostable);
    mt.rough = mix(mt.rough, 0.6, 0.4 * uFrost * frostable);
    mt.alb = mix(mt.alb, vec3(0.86, 0.9, 0.94), fr);
    mt.metal = mix(mt.metal, 0.0, fr);
    mt.rough = mix(mt.rough, 0.8, fr);
  }

  float ao = calcAO(p, n) * aoK;
  vec3 l = keyDir();
  float sh = dot(n, l) > -0.1 && gKeyAtt > 0.001 ? softShadow(p + n * 0.25, l, uDark > 0.5 ? 14.0 : 9.0) : 0.0;
  vec3 r = reflect(rd, n);
  float nv = max(dot(n, v), 1e-3);
  vec3 F0 = mix(mt.f0, mt.alb, 0.0);
  vec3 col;
  if (mt.metal > 0.5) {
    vec3 F = F0 + (1.0 - F0) * pow(clamp(1.0 - nv, 0.0, 1.0), 5.0);
    float specOcc = clamp(ao * 1.15, 0.0, 1.0);
    // reflections of the room; below the horizon they pick up the occlusion of the nearby parts
    col = F * envRad(r, mt.rough) * specOcc * mix(0.55, 1.0, sh * 0.5 + 0.5 * step(0.0, r.y));
    col += keySpec(n, v, mt.rough, F0) * keyCol() * max(dot(n, l), 0.0) * sh;
    // a little diffuse from oxide and dirt
    col += F0 * 0.07 * irradiance(n, ao, sh) / 3.14159;
  } else {
    vec3 F = F0 + (1.0 - F0) * pow(clamp(1.0 - nv, 0.0, 1.0), 5.0);
    vec3 E = irradiance(n, ao, sh);
    // soft plastics scatter a little light past the terminator
    col = mt.alb / 3.14159 * E * (1.0 - F);
    col += F * envRad(r, mt.rough) * clamp(ao * 1.2, 0.0, 1.0) * (0.35 + 0.65 * (1.0 - mt.rough));
    col += keySpec(n, v, mt.rough, F0) * keyCol() * max(dot(n, l), 0.0) * sh;
  }
  if (fr > 0.0) {
    // ice crystals catch the light
    vec3 cell = floor(p * 3.2);
    float spark = step(0.985, hash13(cell)) * fr;
    col += spark * keyCol() * 0.7 * pow(max(dot(reflect(-l, n), v), 0.0), 3.0);
  }
  return col;
}

// ---- floor and wall -------------------------------------------------------------------------------------
vec3 floorAlbedo(vec2 xz) {
  float m1 = fbm2(xz * 0.006);
  float m2 = vnoise(xz * 0.05);
  float speck = vnoise(xz * 0.9);
  float s2 = step(0.86, hash12(floor(xz * 1.3)));
  vec3 base = uDark > 0.5 ? vec3(0.16, 0.155, 0.148) : vec3(0.33, 0.32, 0.305);
  return base * (0.84 + 0.22 * m1 + 0.06 * m2 + 0.05 * speck - 0.07 * s2);
}
vec3 wallAlbedo(vec2 xy) {
  float m = fbm2(xy * 0.004);
  float peel = vnoise(xy * 0.7);
  vec3 base = uDark > 0.5 ? vec3(0.2, 0.2, 0.205) : vec3(0.67, 0.645, 0.605);
  return base * (0.93 + 0.08 * m + 0.02 * peel);
}

vec3 shadeBackdrop(vec3 ro, vec3 rd, float pix, out float isFloor) {
  float tF = rd.y < 0.0 ? (${S(-80)} - ro.y) / rd.y : 1e9;
  float tW = rd.z < 0.0 ? (${S(-62)} - ro.z) / rd.z : 1e9;
  isFloor = 0.0;
  if (tF > 1e8 && tW > 1e8) return envRad(rd, 0.3);
  float t = min(tF, tW);
  vec3 p = ro + rd * t;
  vec3 n;
  vec3 alb;
  if (tF < tW) {
    n = vec3(0.0, 1.0, 0.0);
    alb = floorAlbedo(p.xz);
    isFloor = 1.0;
  } else {
    n = vec3(0.0, 0.0, 1.0);
    alb = wallAlbedo(p.xy);
  }
  setKey(p);
  // the corner where wall meets floor gathers less light
  float corner = isFloor > 0.5 ? p.z - ${S(-62)} : p.y - ${S(-80)};
  float cao = 0.55 + 0.45 * smoothstep(0.0, 90.0, corner);
  float ao = calcAO(p, n) * cao;
  vec3 l = keyDir();
  float sh = gKeyAtt > 0.001 ? softShadow(p + n * 0.3, l, uDark > 0.5 ? 12.0 : 7.0) : 0.0;
  vec3 E = irradiance(n, ao, sh);
  vec3 col = alb / 3.14159 * E;
  if (isFloor > 0.5) {
    float nv = max(-rd.y, 1e-3);
    vec3 r = reflect(rd, n);
    if (uWater > 0.5) {
      // under a film of water: darker, richer concrete and a clear mirror of the room and the valve
      col = alb * alb * 1.15 / 3.14159 * E;
      float Fw = 0.02 + 0.98 * pow(clamp(1.0 - nv, 0.0, 1.0), 5.0);
      vec3 rc;
      vec2 h = march(p + r * 0.6, r, 0.0, 420.0, pix);
      if (h.y > 0.0) {
        vec3 hp = p + r * (h.x + 0.6);
        vec3 hn = calcNormal(hp, 0.05);
        rc = shadeObj(hp, hn, r, h.y, pix);
      } else {
        float tw2 = r.z < 0.0 ? (${S(-62)} - p.z) / r.z : 1e9;
        if (tw2 < 1e8) {
          vec3 wp = p + r * tw2;
          setKey(wp);
          rc = wallAlbedo(wp.xy) / 3.14159 * irradiance(vec3(0.0, 0.0, 1.0), 1.0, 1.0);
        } else rc = envRad(r, 0.0);
      }
      float Fb = min(0.7, Fw * (h.y > 0.0 ? 4.0 : 3.0));
      col = col * (1.0 - Fb) + rc * Fb;
    } else {
      // sealed concrete: a soft sheen at grazing angles
      float Fs = 0.03 + 0.97 * pow(clamp(1.0 - nv, 0.0, 1.0), 5.0);
      col += Fs * 0.35 * envRad(r, 0.6) * ao;
    }
  }
  return col;
}

vec3 tonemap(vec3 x) {
  x *= uDark > 0.5 ? 1.2 : 1.38;
  vec3 c = (x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14);
  return pow(clamp(c, 0.0, 1.0), vec3(1.0 / 2.2));
}

void main() {
  vec2 s = vec2(uOrigin.x + gl_FragCoord.x * uStep.x, uOrigin.y + (uH - gl_FragCoord.y) * uStep.y);
  gC = cos(uAngle);
  gS = sin(uAngle);
  vec2 d = vec2(s.x - uCenter.x, uCenter.y - s.y);
  vec3 ro;
  vec3 rd;
  float pix;
  if (uFocal > 0.0) {
    ro = uEye;
    rd = normalize(uRight * d.x + uUp * d.y - uBack * uFocal);
    pix = 0.6 * uStep.x / uFocal;
  } else {
    ro = uEye + (uRight * d.x + uUp * d.y) / uScale;
    rd = -uBack;
    pix = 0.0;
  }
  if (uLayer < 0.5) {
    float isFloor;
    vec3 c = shadeBackdrop(ro, rd, pix, isFloor);
    gl_FragColor = vec4(tonemap(c), 1.0);
    return;
  }
  float tmax = 2500.0;
  vec2 h = march(ro, rd, 1.0, tmax, pix);
  if (h.y <= 0.0) {
    gl_FragColor = vec4(0.0);
    return;
  }
  vec3 p = ro + rd * h.x;
  vec3 n = calcNormal(p, max(0.012, pix * h.x * 0.5));
  vec3 c = shadeObj(p, n, rd, h.y, pix);
  vec3 o = tonemap(c);
  if (uLayer > 1.5) o = mix(o, uTint, 0.35);
  gl_FragColor = vec4(o, 1.0);
}
`,ji=`
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`,Ki=["uOrigin","uStep","uH","uEye","uRight","uUp","uBack","uFocal","uScale","uCenter","uAngle","uFrost","uWet","uDark","uLayer","uWater","uTint","uBare"],A2,IC=!1,$6=new Set;function WC(H){return $6.add(H),()=>$6.delete(H)}function NC(H,V,e){let t=H.createShader(V);if(H.shaderSource(t,e),H.compileShader(t),!H.getShaderParameter(t,H.COMPILE_STATUS)&&!H.isContextLost()){let C=H.getShaderInfoLog(t);throw new Error(`zooz shader: ${C}`)}return t}function GC(H){let V=H.getContext("webgl",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,preserveDrawingBuffer:!1,powerPreference:"default"});if(!V)return;let e=V.createProgram();if(V.attachShader(e,NC(V,V.VERTEX_SHADER,ji)),V.attachShader(e,NC(V,V.FRAGMENT_SHADER,Qi)),V.bindAttribLocation(e,0,"aPos"),V.linkProgram(e),!V.getProgramParameter(e,V.LINK_STATUS)&&!V.isContextLost())throw new Error(`zooz shader link: ${V.getProgramInfoLog(e)}`);V.useProgram(e);let t=V.createBuffer();V.bindBuffer(V.ARRAY_BUFFER,t),V.bufferData(V.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),V.STATIC_DRAW),V.enableVertexAttribArray(0),V.vertexAttribPointer(0,2,V.FLOAT,!1,0,0);let C={};for(let r of Ki)C[r]=V.getUniformLocation(e,r);return{gl:V,canvas:H,prog:e,u:C}}function UC(){if(A2||IC)return A2;if(typeof document>"u")return;let H=document.createElement("canvas");H.width=64,H.height=64;try{A2=GC(H)}catch(V){console.warn(V),A2=void 0}if(!A2){IC=!0;return}return H.addEventListener("webglcontextlost",V=>{V.preventDefault(),A2=void 0}),H.addEventListener("webglcontextrestored",()=>{try{A2=GC(H)}catch{A2=void 0}if(A2)for(let V of $6)V()}),A2}function V4(){return!!UC()}function r4(H,V,e,t,C,r,i,L=[1,.55,.45],o=!0){let a=UC();if(!a)return!1;let{gl:n,canvas:M,u:s}=a;if(n.isContextLost())return!1;let d=Math.max(1,Math.round(t.w*C)),l=Math.max(1,Math.round(t.h*C));return(M.width<d||M.height<l)&&(M.width=Math.max(M.width,d),M.height=Math.max(M.height,l)),n.viewport(0,0,d,l),n.disable(n.SCISSOR_TEST),n.uniform2f(s.uOrigin,t.x,t.y),n.uniform2f(s.uStep,t.w/d,t.h/l),n.uniform1f(s.uH,l),n.uniform3fv(s.uEye,H.eye),n.uniform3fv(s.uRight,H.right),n.uniform3fv(s.uUp,H.up),n.uniform3fv(s.uBack,H.back),n.uniform1f(s.uFocal,H.focal),n.uniform1f(s.uScale,H.scale),n.uniform2f(s.uCenter,H.cx,H.cy),n.uniform1f(s.uAngle,V.angle*Math.PI/180),n.uniform1f(s.uFrost,V.frost),n.uniform1f(s.uWet,V.wet),n.uniform1f(s.uDark,V.dark?1:0),n.uniform1f(s.uLayer,e==="backdrop"||e==="water"?0:e==="objects"?1:2),n.uniform1f(s.uWater,e==="water"?1:0),n.uniform3fv(s.uTint,L),n.uniform1f(s.uBare,V.bare?1:0),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.drawArrays(n.TRIANGLES,0,3),r.save(),r.imageSmoothingEnabled=!0,r.imageSmoothingQuality="high",o&&r.clearRect(i.x,i.y,i.w,i.h),r.drawImage(M,0,M.height-l,d,l,i.x,i.y,i.w,i.h),r.restore(),!0}var qC=(()=>{let H=[],V=[],e=R2.rx*1.4;for(let[L,o]of[[R2.cx,R2.cy],R2.from??[R2.cx,R2.cy]])for(let a=0;a<24;a++){let n=a/24*Math.PI*2,M=H4(L+Math.cos(n)*e,o+Math.sin(n)*e);H.push(M[0]),V.push(M[1])}let t=Math.max(0,Math.floor(Math.min(...H))-2),C=Math.max(0,Math.floor(Math.min(...V))-2),r=Math.min(m1[0],Math.ceil(Math.max(...H))+2),i=Math.min(m1[1],Math.ceil(Math.max(...V))+2);return{x:t,y:C,w:r-t,h:i-C}})(),i4=H=>H.getContext("2d"),L4=class{constructor(V){this.root=V;this.dry=document.createElement("canvas");this.wet=document.createElement("canvas");this.keys={back:"",wet:"",obj:""};this.slow=!1}reset(){this.keys={back:"",wet:"",obj:""}}canvases(){let V=this.root.querySelector("canvas.vz-back"),e=this.root.querySelector("canvas.vz-obj");return V&&e?[V,e]:void 0}density(V){let e=V.clientWidth;if(!e)return 0;let t=typeof window<"u"?Math.min(2.5,window.devicePixelRatio||1):1;return Math.max(.5,Math.min(3,e*t/m1[0]))}paint(V,e,t){if(!V4())return!1;let C=this.canvases();if(!C)return!0;let[r,i]=C,L=this.density(i);if(!L)return!0;let o=Math.round(m1[0]*L),a=Math.round(m1[1]*L);(i.width!==o||i.height!==a)&&(i.width=r.width=o,i.height=r.height=a,this.reset());let n=t==="final",M=Math.round(V.angle*10)/10,s=!1,d=`${o}|${V.dark}|${M}|${t}`;if(d!==this.keys.back){let p=L*(n?.65:.4);this.dry.width=Math.max(1,Math.round(m1[0]*p)),this.dry.height=Math.max(1,Math.round(m1[1]*p));let c=i4(this.dry);if(!c)return!0;r4(N5,V,"backdrop",{x:0,y:0,w:m1[0],h:m1[1]},p,c,{x:0,y:0,w:this.dry.width,h:this.dry.height}),this.keys.back=d,this.keys.wet="",s=!0}if(e.wet&&this.keys.wet!==d){let p=qC,c=L*(n?.75:.45);this.wet.width=Math.max(1,Math.round(p.w*c)),this.wet.height=Math.max(1,Math.round(p.h*c));let v=i4(this.wet);v&&r4(N5,V,"water",p,c,v,{x:0,y:0,w:this.wet.width,h:this.wet.height}),this.keys.wet=d,s=!0}s&&this.composite(e);let l=`${o}|${V.dark}|${M}|${V.frost.toFixed(2)}|${V.wet.toFixed(2)}|${t}`;if(l!==this.keys.obj){let p=i4(i);if(!p)return!0;let c=n&&!this.slow?Math.min(2,Math.sqrt(24e5/(o*a))):Math.min(1,1.6/L),v=performance.now();r4(N5,V,"objects",{x:0,y:0,w:m1[0],h:m1[1]},L*c,p,{x:0,y:0,w:o,h:a}),n&&performance.now()-v>400&&(this.slow=!0),this.keys.obj=l}return!0}composite(V){let e=this.canvases();if(!e||!this.keys.back)return;let[t]=e,C=i4(t);if(!C||(C.setTransform(1,0,0,1,0,0),C.imageSmoothingEnabled=!0,C.imageSmoothingQuality="high",C.clearRect(0,0,t.width,t.height),C.drawImage(this.dry,0,0,t.width,t.height),!V.wet||!this.keys.wet||typeof Path2D>"u"))return;let r=t.width/m1[0],i=qC;C.save(),C.setTransform(r,0,0,r,0,0),C.clip(new Path2D(V.outline())),C.setTransform(1,0,0,1,0,0),C.drawImage(this.wet,0,0,this.wet.width,this.wet.height,i.x*r,i.y*r,i.w*r,i.h*r),C.restore()}};var o4=6;function QC(H={}){let V="demo_zooz_zac36",e="main_water_valve",t={sw:`switch.${e}`,open:`binary_sensor.${e}_on_open`,leak:`binary_sensor.${e}_water_leak_detected`,temp:`sensor.${e}_air_temperature`,over:`binary_sensor.${e}_overheat_detected`,under:`binary_sensor.${e}_underheat_detected`,jam:`binary_sensor.${e}_valve_jammed`,mains:`binary_sensor.${e}_ac_mains_re_connected`,mainsLost:`binary_sensor.${e}_ac_mains_disconnected`,batLow:`binary_sensor.${e}_back_up_battery_is_low`,batGone:`binary_sensor.${e}_back_up_battery_disconnected`,bat:`sensor.${e}_battery_level`,invert:`select.${e}_invert_water_valve_report`,autoClose:`select.${e}_allow_valve_control_water_leak_detected`,led:`number.${e}_led_brightness_level`},C=!!H.battery,r=u=>`Main Water Valve ${u}`,i={entity_category:"diagnostic"},L={entity_category:"config"},o=["Disable","Enable"],a=[{entity_id:t.sw,state:"on",attributes:{friendly_name:"Main Water Valve"}},{entity_id:t.open,state:"on",attributes:{friendly_name:r("On / Open")}},{entity_id:t.leak,state:"off",attributes:{friendly_name:r("Water leak detected"),device_class:"moisture"}},{entity_id:t.temp,state:"61.4",attributes:{friendly_name:r("Air temperature"),device_class:"temperature",state_class:"measurement",unit_of_measurement:"\xB0F"}},{entity_id:t.over,state:"off",attributes:{friendly_name:r("Overheat detected"),device_class:"heat"},reg:i},{entity_id:t.under,state:"off",attributes:{friendly_name:r("Underheat detected"),device_class:"heat"},reg:i},{entity_id:t.jam,state:"off",attributes:{friendly_name:r("Valve jammed"),device_class:"problem"},reg:i},{entity_id:t.mains,state:"on",attributes:{friendly_name:r("AC mains re-connected"),device_class:"plug"},reg:i},{entity_id:t.mainsLost,state:"off",attributes:{friendly_name:r("AC mains disconnected")},reg:i},{entity_id:`binary_sensor.${e}_power_has_been_applied`,state:"off",attributes:{friendly_name:r("Power has been applied")},reg:i},{entity_id:t.batLow,state:"off",attributes:{friendly_name:r("Back-up battery is low")},reg:i},{entity_id:t.batGone,state:C?"off":"on",attributes:{friendly_name:r("Back-up battery disconnected")},reg:i},{entity_id:t.bat,state:C?"100":"0",attributes:{friendly_name:r("Battery level"),device_class:"battery",state_class:"measurement",unit_of_measurement:"%"},reg:i},{entity_id:`binary_sensor.${e}_low_battery_level`,state:"off",attributes:{friendly_name:r("Low battery level"),device_class:"battery"},reg:i},{entity_id:`button.${e}_identify`,state:"unknown",attributes:{friendly_name:r("Identify")},reg:L},{entity_id:`button.${e}_ping`,state:"unknown",attributes:{friendly_name:r("Ping")},reg:{...L,translation_key:"ping"}},{entity_id:`sensor.${e}_node_status`,state:"alive",attributes:{friendly_name:r("Node status"),device_class:"enum",options:["alive","dead","unknown","asleep","awake"]},reg:{...i,translation_key:"node_status"}},{entity_id:`update.${e}_firmware`,state:"off",attributes:{friendly_name:r("Firmware"),installed_version:"2.10.0",latest_version:"2.10.0"},reg:L},{entity_id:t.invert,state:"Disable",attributes:{friendly_name:r("Invert Water Valve Report"),options:o},reg:L},{entity_id:t.autoClose,state:"Enable",attributes:{friendly_name:r("Allow Valve Control - Water Leak Detected"),options:o},reg:L},{entity_id:t.led,state:"80",attributes:{friendly_name:r("LED Brightness Level"),min:0,max:99,step:1,mode:"slider",unit_of_measurement:"%"},reg:L}],n=0,M,s=H.leaks===!1?1/0:24,d=1/0,l=1/0,p=(u,g)=>u.get(g)?.state,c=u=>p(u,t.invert)==="Enable",v=u=>p(u,t.open)==="on",A=(u,g)=>{u.set(t.sw,g!==c(u)?"on":"off"),u.set(t.open,g?"on":"off")},h=u=>p(u,t.leak)==="on"&&p(u,t.autoClose)!=="Disable",m=(u,g)=>{if(M?.open===g)return;if(!M&&v(u)===g){A(u,g);return}let b=M?o4-Math.max(0,M.at-n):o4;M={open:g,at:n+Math.max(.5,b)}};return{platform:"zwave_js",device:K(V,"Zooz","ZAC36","Titan Water Valve Actuator",{name_by_user:"Main Water Valve",sw_version:"2.10.0"}),entities:a,service(u,g,b,y){let w=y.entity_id;if(w===t.sw&&g==="switch"){if(h(u))return!0;let k=b==="turn_on"?!0:b==="turn_off"?!1:p(u,t.sw)!=="on";return m(u,k!==c(u)),!0}if(g==="select"&&b==="select_option"){let k=String(y.option);return u.set(w,k),w===t.invert&&A(u,v(u)),!0}return g==="number"&&b==="set_value"?(u.set(w,String(Math.round(Number(y.value)))),!0):g==="button"&&b==="press"?(u.set(w,new Date().toISOString()),!0):!1},tick(u,g){n+=g;let b=61.4+1.6*Math.sin(n/420*Math.PI*2)+.35*Math.sin(n/37),y=Number(p(u,t.temp));(!Number.isFinite(y)||Math.abs(y-b)>=.1)&&u.set(t.temp,b.toFixed(1)),M&&n>=M.at&&(A(u,M.open),M=void 0),n>=s&&(s=1/0,u.set(t.leak,"on"),p(u,t.autoClose)!=="Disable"&&m(u,!1),d=n+34),n>=d&&(d=1/0,u.set(t.leak,"off"),l=n+14),n>=l&&(l=1/0,(!v(u)||M?.open===!1)&&m(u,!0),s=n+150)}}}var jC=32,Yi=104,KC=20,O6=9810*C4,Xi=4,Ji=8,YC=(H,V,e)=>H<V?Math.min(V,H+e):Math.max(V,H-e),eH=H=>`${H.objectId} ${String(H.reg?.name??H.state?.attributes.friendly_name??"").toLowerCase().replace(/[^a-z0-9]+/g,"_")}`,U1=H=>V=>H.test(eH(V)),XC=H=>H.manufacturer.includes("zooz")&&/zac36|titan/.test(H.model);function JC(H,V){let e=(V-H.t0)/1e3;if(e<=0||H.dur<=0)return e<=0?H.from:H.to;if(e>=H.dur)return H.to;let t=Math.min(.25,H.dur/2),C=1/(H.dur-t),r;return e<t?r=.5*C*e*e/t:e>H.dur-t?r=1-.5*C*(H.dur-e)**2/t:r=.5*C*t+C*(e-t),H.from+(H.to-H.from)*r}var z3=class extends t1{constructor(){super(...arguments);this.primaryRole="valve";this.viewBox=m1;this.defaultName="Zooz Titan Valve Actuator";this.roleSpecs={valve:{domains:["valve","switch"],deviceClasses:["water"],patterns:[/valve|titan|water|zac36/],filter:e=>!e.reg?.entity_category,anyOfDomain:!0},position:{domains:["binary_sensor"],patterns:[/_on_open(_\d+)?$/],names:[/on\s*\/\s*open/i],filter:U1(/on_open|valve_operation|valve_position/)},leak:{domains:["binary_sensor"],deviceClasses:["moisture"],patterns:[/water_leak/],filter:e=>e.state?.attributes.device_class==="moisture"||U1(/leak/)(e)},temperature:{domains:["sensor"],deviceClasses:["temperature"],patterns:[/air_temperature$/],filter:e=>!/battery/.test(e.objectId)},freeze:{domains:["binary_sensor"],deviceClasses:["heat","cold"],patterns:[/underheat/],filter:U1(/underheat|freez/)},overheat:{domains:["binary_sensor"],deviceClasses:["heat"],patterns:[/overheat/],filter:U1(/overheat/)},jammed:{domains:["binary_sensor"],deviceClasses:["problem"],patterns:[/valve_jammed$/],filter:U1(/jam/)},mains:{domains:["binary_sensor"],deviceClasses:["plug","power"],patterns:[/ac_mains_re_connected$/],filter:U1(/mains_re_?connected|mains_connected/)},mains_lost:{domains:["binary_sensor"],patterns:[/ac_mains_disconnected$/],filter:U1(/mains_disconnected/)},battery:{domains:["sensor"],deviceClasses:["battery"],units:["%"],patterns:[/battery_level$/],filter:U1(/battery/)},battery_low:{domains:["binary_sensor"],patterns:[/back_up_battery_is_low$/],filter:U1(/back_?up_battery_is_low|backup_battery_low/)},battery_missing:{domains:["binary_sensor"],patterns:[/back_up_battery_disconnected$/],filter:U1(/back_?up_battery_disconnected/)},led:{domains:["number"],patterns:[/led_brightness/],names:[/led brightness/i],filter:U1(/led/)},invert_report:{domains:["select","switch"],patterns:[/invert_water_valve_report$/],filter:U1(/invert/)},leak_close:{domains:["select","switch"],patterns:[/allow_valve_control_water_leak_detected$/],filter:e=>U1(/allow_valve_control_water_leak/)(e)&&!/freeze/.test(eH(e))}};this.leakCleared=!1;this.puddle=new v0(R2);this.puddleReady=!1;this.frostShown=0;this.wetShown=0;this.drip={phase:0,interval:1.2,left:0,t:0};this.impacts=[]}static getConfigElement(){return document.createElement("zooz-zac36-card-editor")}static getStubConfig(e){return T1(e,["zwave_js"],XC)}demoFixture(){return QC()}defaultDevice(e){return e2(e,["zwave_js"],XC)[0]}afterResolve(e){let t=this.roles.valve;if(this._config?.entities?.valve||!t?.startsWith("switch.")||!this.deviceId)return;let C=Object.values(e.entities??{}).find(r=>r.device_id===this.deviceId&&r.entity_id.startsWith("valve.")&&e.states[r.entity_id]);C&&(this.roles.valve=C.entity_id)}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.intentTimer),clearTimeout(this.finalTimer),this.unRestore?.(),this.unRestore=void 0,this.ro?.disconnect(),this.ro=void 0,this.stage=void 0}valveDomain(){return!!this.eid("valve")?.startsWith("valve.")}switchOnIsOpen(){let e=this._config?.invert;if(e===!0||e==="on")return!1;if(e===!1||e==="off")return!0;let t=this.ent("invert_report");if(H1(t)){let C=t.state.toLowerCase();if(["enable","enabled","on","1"].includes(C))return!1;if(["disable","disabled","off","0"].includes(C))return!0}return this.polarity??!0}reportedOpen(){let e=this.ent("position");if(H1(e))return e.state==="on";let t=this.ent("valve");if(H1(t)){if(this.valveDomain())return t.state==="open"||t.state==="closing"?!0:t.state==="closed"||t.state==="opening"?!1:void 0;if(t.state==="on"||t.state==="off")return t.state==="on"===this.switchOnIsOpen()}}targetOpen(){let e=this.ent("valve"),t=this.reportedOpen();if(this.valveDomain()&&(e?.state==="opening"||e?.state==="closing")&&(t=e.state==="opening"),!this.valveDomain()&&e?.state==="unknown"&&this.lastSwitch&&Date.now()-Date.parse(e.last_changed)<2e4){let r=this.ent("position");H1(r)&&(t=r.state!=="on")}let C=this.intent;if(C)if(Date.now()>C.until||t===C.open)this.intent=void 0;else return C.open;return t}online(){return this.has("valve")||this.has("position")}moving(){let e=this.motion;return e?e.to>e.from?"opening":"closing":void 0}leakOn(){return this.isTrue("leak")}autoClose(){let e=this.ent("leak_close");if(H1(e))return!["disable","disabled","off","0"].includes(e.state.toLowerCase())}alarmLatched(){return this.leakOn()&&this.autoClose()!==!1}tempUnit(){return this.attr("temperature","unit_of_measurement")??this.h?.config.unit_system.temperature??"\xB0F"}fromF(e){return this.tempUnit()==="\xB0C"?(e-32)/1.8:e}temperature(){return this.num("temperature")}freezing(){if(this.ent("freeze")&&this.has("freeze"))return this.isTrue("freeze");let e=this.temperature();return e!==void 0&&e<=this.fromF(jC)}warnTemp(){let e=this._config?.freeze_temp,t=e==null||e===""?NaN:Number(e);return Number.isFinite(t)?t:void 0}nearFreezing(){let e=this.warnTemp(),t=this.temperature();return e!==void 0&&t!==void 0&&t<=e&&!this.freezing()}overheated(){if(this.ent("overheat")&&this.has("overheat"))return this.isTrue("overheat");let e=this.temperature();return e!==void 0&&e>=this.fromF(Yi)}onMains(){if(this.has("mains"))return this.isTrue("mains");if(this.has("mains_lost"))return!this.isTrue("mains_lost");if(!(!this.ent("mains")&&!this.ent("mains_lost")))return this.online()?!0:void 0}backup(){let e=this.num("battery");return this.isTrue("battery_missing")?{state:"none"}:this.isTrue("battery_low")?{state:"low",level:e}:e!==void 0&&e>0?{state:"ok",level:e}:{state:e===0?"none":"unknown"}}ledLevel(){let e=this.pending("led",this.num("led"));return e===void 0?.8:Math.max(0,Math.min(99,Number(e)))/100}ledMode(){return this.online()?this.leakOn()?"alarm":this.moving()??"idle":"off"}willUpdate(e){super.willUpdate(e);let t=Date.now(),C=this.ent("valve");C&&(C.state==="on"||C.state==="off")&&(this.lastSwitch=C.state),this.learnPolarity(t);let r=this.leakOn();r&&this.prevLeak===!1&&this.autoClose()!==!1&&this.reportedOpen()===!0&&this.trust(!1),!r&&this.prevLeak===!0&&this.reportedOpen()===!1&&(this.leakCleared=!0),(r||this.reportedOpen()===!0)&&(this.leakCleared=!1),this.ent("leak")&&(this.prevLeak=r),this.syncMotion(t)}learnPolarity(e){let t=this.ent("valve"),C=this.ent("position");if(!t||!C||this.valveDomain()||this.motion||!["on","off"].includes(t.state)||!["on","off"].includes(C.state))return;let r=i=>e-Date.parse(i.last_changed)>2e4;r(t)&&r(C)&&(this.polarity=t.state==="on"==(C.state==="on"))}trust(e){this.intent={open:e,until:Date.now()+KC*1e3},clearTimeout(this.intentTimer),this.intentTimer=setTimeout(()=>this.bump(),KC*1e3+60)}currentAngle(e){return this.motion?JC(this.motion,e):this.angle}syncMotion(e){let t=this.targetOpen();if(t===void 0)return;let C=t?90:0,r=this.currentAngle(e);if(r===void 0||!this.animationsEnabled){this.angle=C,this.motion=void 0;return}(this.motion?this.motion.to:r)!==C&&(this.motion={from:r,to:C,t0:e,dur:Math.abs(C-r)/90*o4}),this.angle=r}isOn(){return this.targetOpen()===!0}hasPower(){return!1}statusText(){if(!this.ent("valve"))return"Not found";if(!this.online())return"Offline";let e=this.temperature(),t=this.tempUnit(),C=this.targetOpen(),r=this.moving(),i=[];return this.leakOn()?(i.push("Water leak detected"),i.push(r==="closing"?"closing the valve":C===!1?"valve closed":"valve still open")):this.isTrue("jammed")?i.push("Valve jammed"):r?i.push(r==="opening"?"Opening\u2026":"Closing\u2026"):i.push(C===void 0?"Position unknown":C?"Open \xB7 water on":"Closed \xB7 water off"),this.freezing()?i.push(`freeze alarm${e!==void 0?` ${this.fmt(e,1)} ${t}`:""}`):this.nearFreezing()?i.push(`near freezing ${this.fmt(e,1)} ${t}`):this.overheated()&&i.push(`overheat alarm${e!==void 0?` ${this.fmt(e,1)} ${t}`:""}`),this.onMains()===!1&&i.push("on backup battery"),i.join(" \xB7 ")}sinceText(){let e=this.ent("position")??this.ent("valve"),t=e?Date.parse(e.last_changed):NaN;if(!Number.isFinite(t))return;let C=new Date(t),r=this.h?.locale?.language||void 0;try{let i=C.toDateString()===new Date().toDateString();return`since ${new Intl.DateTimeFormat(r,i?{hour:"numeric",minute:"2-digit"}:{month:"short",day:"numeric"}).format(C)}`}catch{return}}renderOverlay(){if(!this.ent("valve"))return Z;let e=this.targetOpen(),t=this.moving(),C=this.online()?t?t==="opening"?"Opening":"Closing":e===void 0?"\u2014":e?"Open":"Closed":"Offline",r=!this.online()||e===void 0?"Water valve":t?"Turning the valve":e?"Water on":"Water off",i=t||!this.online()?void 0:this.sinceText();return f`<div class="hero left">
      <div class="big">${C}</div>
      <div class="cap">${r}</div>
      ${i?f`<div class="cap2">${i}</div>`:Z}
    </div>`}alerts(){let e=[];if(!this.online())return e;let t=this.targetOpen(),C=this.tempUnit(),r=this.temperature();if(this.leakOn()){let L=this.autoClose(),o=t===!1?`Water leak at the probe. The valve ${this.moving()==="closing"?"is closing":"closed"}${L===!1?"":" automatically"} and stays shut until the alarm is reset at the valve.`:L===!1?"Water leak at the probe, and leak shut-off (setting 51) is disabled. Close the valve.":"Water leak at the probe. The valve should be closing; check it if it does not.";e.push({icon:b2,text:o,tone:"error"})}else t===!1&&this.leakCleared&&e.push({icon:N1,text:"The probe is dry again. If the valve will not open, hold its button until it beeps twice to reset the leak alarm.",tone:"info"});this.isTrue("jammed")&&e.push({icon:f1,text:"The valve jammed: the motor stalled before reaching its stop. Check that the handle turns freely and the clamps are tight.",tone:"error"}),this.freezing()?e.push({icon:c7,text:`Freeze alarm${r!==void 0?`: ${this.fmt(r,1)} ${C} at the valve`:""}. Insulate or heat the pipe before it bursts.`,tone:"error"}):this.nearFreezing()?e.push({icon:c7,text:`Near freezing: ${this.fmt(r,1)} ${C} at the valve (warning at ${this.fmt(this.warnTemp())} ${C}). Insulate or heat the pipe before it freezes.`,tone:"warn"}):this.overheated()&&e.push({icon:J4,text:`Overheat alarm${r!==void 0?`: ${this.fmt(r,1)} ${C} at the valve`:""}.`,tone:"warn"});let i=this.backup();return this.onMains()===!1?e.push({icon:y2,text:i.state==="none"?"Mains power is out and no backup battery is fitted.":`Mains power is out: running on the ZAC92 backup battery${i.level!==void 0?` (${this.fmt(i.level)} %)`:""}. It closes the valve if the battery runs low.`,tone:"warn"}):i.state==="low"&&e.push({icon:y2,text:"The backup battery is low. Recharge or replace the ZAC92.",tone:"warn"}),e}stats(){let e=[],t=this.ent("temperature");if(t){let i=this.freezing(),L=this.nearFreezing(),o=this.overheated(),a=this.warnTemp();e.push({key:"temp",icon:Q1,label:"Temp",value:this.fmt(this.temperature(),1),unit:this.tempUnit(),sub:i?"Freeze alarm":L?"Near freezing":o?"Overheat alarm":a!==void 0?`Warn at ${this.fmt(a)}\xB0`:`Freeze at ${this.fmt(this.fromF(jC))}\xB0`,tone:i?"error":L||o?"warn":void 0,entity:t.entity_id})}if(this.ent("leak")){let i=this.leakOn(),L=this.autoClose();e.push({key:"leak",icon:b2,label:"Leak",value:this.has("leak")?i?"Wet":"Dry":"\u2014",sub:L===!1?"Shut-off off":"Shut-off on",tone:i?"error":this.has("leak")?"good":void 0,entity:this.eid("leak")})}let C=this.onMains(),r=this.backup();return(this.ent("mains")||this.ent("mains_lost")||this.ent("battery")||this.ent("battery_missing"))&&e.push({key:"power",icon:y2,label:"Power",value:C===!1?"Battery":C?"Mains":"\u2014",sub:r.state==="none"?"No backup":r.state==="low"?"Backup low":r.level!==void 0?`Backup ${this.fmt(r.level)} %`:void 0,tone:C===!1||r.state==="low"?"warn":void 0,entity:this.eid("mains")??this.eid("battery")}),e}view(){return{led:this.ledMode(),ledLevel:this.ledLevel(),dark:this.dark}}renderStage(){return TC(this.view(),this.uid,V4())}frostTarget(){return this.online()&&this.freezing()?1:0}wetTarget(){return this.dripping()?1:0}busy(){return!!this.motion||this.frostShown!==this.frostTarget()||this.wetShown!==this.wetTarget()}paint(e){if(!this.stage)return;let t=this.targetOpen();this.stage.paint({angle:this.currentAngle(Date.now())??(t?90:0),frost:this.frostShown,wet:this.wetShown,dark:this.dark},this.puddle,e),e==="draft"&&(clearTimeout(this.finalTimer),this.finalTimer=setTimeout(()=>{this.busy()||this.paint("final")},160))}updated(e){if(super.updated(e),!this.stage){this.stage=new L4(this.renderRoot),this.unRestore=WC(()=>{this.stage?.reset(),this.paint("final")});let C=this.renderRoot.querySelector("canvas.vz-obj");C&&typeof ResizeObserver<"u"&&(this.ro=new ResizeObserver(()=>this.paint(this.busy()?"draft":"final")),this.ro.observe(C))}let t=this.leakOn();(!this.puddleReady||!this.animationsEnabled)&&(this.puddle.settle(t),t&&!this.dripping()&&(this.puddle.level=.62),this.frostShown=this.frostTarget(),this.wetShown=this.wetTarget(),this.puddleReady=!0),this.animationsEnabled||this.setBead(this.dripping()?.6:-1),h0(this.renderRoot,"vz-pd",this.puddle,.5),this.paint(this.busy()&&this.animationsEnabled?"draft":"final")}dripping(){return this.leakOn()&&((this.currentAngle(Date.now())??0)>12||this.drip.left>0)}puddleBusy(){let e=this.puddle.level;return this.leakOn()?this.dripping()||e<.45:e>0}wantsAnimation(){return this.busy()||this.dripping()||this.drip.phase>.01||this.impacts.length>0||this.puddleBusy()}onFrame(e){let t=Date.now(),C=!1;if(this.motion){let n=t>=this.motion.t0+this.motion.dur*1e3;this.angle=n?this.motion.to:JC(this.motion,t),n&&(this.motion=void 0,this.bump()),C=!0}let r=this.frostTarget();this.frostShown!==r&&(this.frostShown=YC(this.frostShown,r,e/Xi),C=!0);let i=this.wetTarget();this.wetShown!==i&&(this.wetShown=YC(this.wetShown,i,e/(i>this.wetShown?1.5:Ji)),C=!0),this.dripFrame(e,t);let L=this.leakOn(),o=this.puddle.wet,a=this.puddle.level;L?(this.dripping()||this.puddle.level<.45)&&this.puddle.step(e,!0):this.puddle.level>0&&this.puddle.step(e,!1),h0(this.renderRoot,"vz-pd",this.puddle,.5+.5*Z2(t/3e3,4)),(C||this.puddle.wet!==o)&&this.paint("draft"),this.puddle.level!==a&&this.stage?.composite(this.puddle)}dripFrame(e,t){let C=this.drip,r=this.leakOn(),i=(this.currentAngle(t)??0)>12;r&&i?C.left=1/0:r&&C.left===1/0?C.left=3:r||(C.left=0),C.t+=e;let L=this.field;if(C.left>0){let o=C.left===1/0?1:1+(4-C.left)*.9;if(C.phase+=e/(C.interval*o),C.phase>=1&&(C.phase=0,C.interval=1.05+.3*(.5+.5*Z2(C.t*.7,9)),C.left!==1/0&&(C.left-=1),L)){let a=2.6*C4;L.burst("vz-drop",1,{x:F1.x,y:F1.y+a});let n=F1.floor-F1.y-a,M=10,s=(-M+Math.sqrt(M*M+2*O6*n))/O6;this.impacts.push(t+s*1e3)}}else C.phase=Math.max(0,C.phase-e*.8);for(this.setBead(C.left>0||C.phase>0?C.phase:-1);this.impacts.length&&this.impacts[0]<=t;)this.impacts.shift(),L&&this.puddle.level>.04&&(L.set("vz-ring",this.ringConfig()),L.burst("vz-ring",1+Math.round(Math.random()),{x:F1.landX+(Math.random()-.5)*1.5,y:F1.floor}))}setBead(e){let t=this.renderRoot.querySelector(".vz-bead");if(!t)return;let C=(e<0?0:.55+1.9*Math.pow(e,.7))*C4,r=1+.35*Math.max(0,(e-.75)/.25);t.setAttribute("rx",(C/Math.sqrt(r)).toFixed(2)),t.setAttribute("ry",(C*r).toFixed(2)),t.setAttribute("cy",(F1.y+C*r*.92).toFixed(2))}ringClip(){if(!(!this.puddle.wet||typeof Path2D>"u"))return new Path2D(`${this.puddle.outline(.98)} ${OC}`)}ringConfig(){let e=this.dark,t=!this.animationsEnabled;return{kind:"ring",x:F1.landX,y:F1.floor,spreadX:t?10:.8,spreadY:t?2.5:.2,rate:t&&this.leakOn()&&this.dripping()?1.2:0,angle:0,speed:[0,0],life:[.7,1.15],size:[.6,40],alpha:e?.42:.6,color:e?"214,230,246":"255,255,255",squash:w6,width:.75,fadeIn:.04,clipPath:this.ringClip()}}syncEffects(e){let t=this.dark;e.set("vz-drop",{kind:"drop",x:F1.x,y:F1.y,rate:0,angle:Math.PI/2,speed:[9,11],life:[.6,.6],size:[1.9,1.9],alpha:t?.75:.9,color:t?"190,212,232":"160,190,218",gravity:[0,O6],floorY:F1.floor-.5}),e.set("vz-ring",this.ringConfig())}renderControls(){let e=this.targetOpen(),t=this.has("valve"),C=this.alarmLatched(),r=[{value:"open",label:"Open",icon:m5,disabled:C},{value:"closed",label:"Close",icon:C3}],i=this.ent("led"),L=Math.round(this.ledLevel()*100),o=this.moving();return f`
      <div class="row">
        <div class="row-head">
          <span>Main water</span>
          <span class="val">${o?o==="opening"?"Opening\u2026":"Closing\u2026":e===void 0?"\u2014":e?"On":"Off"}</span>
        </div>
        <aa-segmented
          .options=${r}
          .value=${e===void 0?"":e?"open":"closed"}
          ?disabled=${!t}
          label="Water valve"
          @value-changed=${a=>this.command(a.detail.value==="open")}
        ></aa-segmented>
        ${C?f`<div class="hint">Opening is blocked while the leak alarm is on. Dry the probe, then hold the Titan's button until it beeps twice.</div>`:Z}
      </div>
      ${i?f`<div class="row">
            <div class="row-head"><span>Status LED</span><span class="val">${L?`${L} %`:"Off"}</span></div>
            <aa-slider
              novalue
              label="Status LED brightness"
              unit="%"
              .min=${0}
              .max=${99}
              .step=${1}
              .value=${L}
              ?disabled=${!H1(i)}
              @value-changed=${a=>this.setLed(a.detail.value)}
            ></aa-slider>
          </div>`:Z}
    `}command(e){let t=this.eid("valve");if(!t||!this.h)return;this.trust(e),this.bump();let[C,r]=this.valveDomain()?["valve",e?"open_valve":"close_valve"]:["switch",e===this.switchOnIsOpen()?"turn_on":"turn_off"];this.h.callService(C,r,{entity_id:t}).catch(i=>{this.intent=void 0,this.bump();let L=`${C}.${r} failed: ${i?.message??i}`;this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:L},bubbles:!0,composed:!0}))})}setLed(e){let t=this.eid("led");t&&(this.setPending("led",e),this.call("number","set_value",{entity_id:t,value:e}))}};z3.styles=[V1,d1,G`${O1(PC)}`,G`
      :host {
        --aa-accent: #2f7dd1;
      }
      .hint {
        font-size: 0.78rem;
        color: var(--aa-fg2);
        line-height: 1.35;
      }
    `];var tH={w:2400,h:2400},eL=1197.19,tL=1199.45,CL=7.819,T6={dx:-.31,dy:-.09,rot:.067},q3=[440,320],HL=1.62,VL=300,rL=160,z5=67.3,P6=34,b0=27,M1={r0:27.18,r1:30.37},L5={baseline:29.24,cap:1.13,a0:-86.1,a1:266.2},X1={r0:32.587,pitch:2.0008,perRing:80,d0:1.42,grow:.01996,margin:.91,edgeLine:1.8,clear:.45,dMin:1.25},iL="SMOKE AND CARBON MONOXIDE ALARM. PUSH ONCE TO HUSH. TWICE TO TEST. AVERTISSEUR DE FUM\xC9E ET MONOXYDE DE CARBONE. APPUYER UNE FOIS : SILENCE. DEUX FOIS : TEST.";function CH(H,V){let e=z5-P6,t=Math.abs(H)-e,C=Math.abs(V)-e;return Math.hypot(Math.max(t,0),Math.max(C,0))+Math.min(Math.max(t,C),0)-P6}function W3(H=0){let V=z5-H,e=P6-H,t=V-e;return`M${-t} ${-V} H${t} A${e} ${e} 0 0 1 ${V} ${-t} V${t} A${e} ${e} 0 0 1 ${t} ${V} H${-t} A${e} ${e} 0 0 1 ${-V} ${t} V${-t} A${e} ${e} 0 0 1 ${-t} ${-V} Z`}var n4=(H,V,e)=>{let t=C=>String(Math.round(C*100)/100);return`M${t(H-e)} ${t(V)}a${t(e)} ${t(e)} 0 1 0 ${t(2*e)} 0a${t(e)} ${t(e)} 0 1 0 ${t(-2*e)} 0`},iH=(()=>{let H=[],V=new Set;for(let e=0;;e++){let t=X1.r0+e*X1.pitch;if(t>z5*Math.SQRT2+2)break;let C=e%2===0?2.25:0,r=X1.d0+(t-X1.r0)*X1.grow;for(let i=0;i<X1.perRing;i++){let L=C+i*4.5,o=Math.round(L*100);if(V.has(o))continue;let a=L*Math.PI/180,n=Math.cos(a),M=Math.sin(a);if(-CH(t*n,t*M)>=X1.margin+r/2){H.push({x:t*n,y:t*M,r:r/2});continue}V.add(o);let s=t-8,d=t;for(let v=0;v<32;v++){let A=(s+d)/2;-CH(A*n,A*M)>X1.edgeLine?s=A:d=A}let l=s*n,p=s*M,c=Math.min(r,2*(X1.edgeLine-X1.margin));for(let v=Math.max(0,H.length-400);v<H.length;v++){let A=H[v];c=Math.min(c,2*(Math.hypot(A.x-l,A.y-p)-A.r-X1.clear))}c>=X1.dMin&&H.push({x:l,y:p,r:c/2})}}return H})(),HH=(()=>{let H=[],V=[];for(let e of iH){H.push(n4(e.x,e.y,e.r));let t=e.r*.74,C=e.r*.17;V.push(n4(e.x+C,e.y+C,t))}return{bore:H.join(""),mesh:V.join("")}})(),Os=iH.length,a4={blue:{core:"#7ff6ff",glow:"#38dcf3",spill:"56, 205, 245"},green:{core:"#b4f58e",glow:"#70d64b",spill:"112, 214, 75"},yellow:{core:"#ffe45c",glow:"#ffcd00",spill:"255, 205, 0"},red:{core:"#ff5a3e",glow:"#ff1a08",spill:"255, 30, 10"},white:{core:"#ffffff",glow:"#f4f8ff",spill:"255, 252, 245"}};function LL(H){return H?{face0:"#ededeb",face1:"#e0e0dd",face2:"#c9c9c5",button0:"#dddddb",button1:"#c9c9c6",lens:"#d3d6d7",ink:"#8f9395",bore:"#38393b",mark:"#f3f3f1",mesh0:"#909193",mesh1:"#737476",shadowOp:.55,bloom:1}:{face0:"#f7f7f5",face1:"#eaeae7",face2:"#d9d9d5",button0:"#e1e1df",button1:"#d4d4d1",lens:"#e3e5e6",ink:"#9a9ea0",bore:"#4b4c4e",mark:"#fbfbfa",mesh0:"#a3a4a6",mesh1:"#88898b",shadowOp:.26,bloom:.7}}var R6=H=>H*Math.PI/180,U3=(H,V)=>`${(H*Math.cos(R6(V))).toFixed(3)} ${(H*Math.sin(R6(V))).toFixed(3)}`;function oL(H,V,e){let t=e-V;if(Math.abs(t)<=180)return`M${U3(H,V)} A${H} ${H} 0 0 ${t>0?1:0} ${U3(H,e)}`;let C=V+t/2;return`M${U3(H,V)} A${H} ${H} 0 0 ${t>0?1:0} ${U3(H,C)} A${H} ${H} 0 0 ${t>0?1:0} ${U3(H,e)}`}var VH=(H,V)=>`${n4(0,0,V)}${n4(0,0,H)}`,aL="'Helvetica Neue Condensed', 'Arial Narrow', 'Roboto Condensed', 'Liberation Sans Narrow', Arial, sans-serif";function nL(H,V){let e=`${H}-np-warn`,t=(R6(L5.a1-L5.a0)*L5.baseline).toFixed(2);return x`<path id=${e} d=${oL(L5.baseline,L5.a0,L5.a1)} fill="none" />
    <text font-family=${aL} font-size=${(L5.cap/.716).toFixed(3)} font-weight="400" fill=${V.ink} fill-opacity="0.92">
      <textPath href=${`#${e}`} textLength=${t} lengthAdjust="spacingAndGlyphs">${iL}</textPath>
    </text>`}var ML="M-13.375 5.1V-0.87A3.25 3.25 0 0 1-6.875-0.87V5.1M2.95-0.5H-4.3M2.83-0.86A4.11 4.11 0 1 0 0.93 3.47M13.95-4.15H6C4.75-4.15 3.95-3.35 3.95-2.15C3.95-0.75 5-0.25 6.3 0.2C7.75 0.7 8.25 1.5 8.25 2.55C8.25 3.6 7.45 4.05 6.2 4.05H3.3C2.35 4.05 1.55 3.8 0.85 3.25M11.4-7.4V2.45A1.6 1.6 0 0 0 13 4.05H13.95",sL=2.05;function dL(H){let V=(e,t,C,r,i=0)=>x`<path d=${ML} transform=${e||t?`translate(${e} ${t})`:""} fill="none" stroke=${C}
      stroke-opacity=${r} stroke-width=${sL+i} stroke-linejoin="round" />`;return x`<g class="np-mark">
    ${V(.16,.2,"#000000",.1,.25)}
    ${V(-.1,-.12,"#ffffff",.95,.2)}
    ${V(0,0,"#a9aaa7",.55,.22)}
    ${V(0,0,H.mark,1)}
  </g>`}function lL(H,V,e){let t=L=>`url(#${H}-${L})`,C=e.ring,r=C.pattern!=="off",i=a4[C.color];return x`
    <!-- the lens: frosted, slightly greyer than the face -->
    <path d=${VH(M1.r0,M1.r1)} fill-rule="evenodd" fill=${t("lens")} />
    ${r?B6(C,x`<!-- light thrown on the face and the button around the lens -->
          <circle r=${(M1.r0+M1.r1)/2} fill="none" stroke=${`rgba(${i.spill}, ${(.4*V.bloom).toFixed(2)})`}
            stroke-width=${e.trace?0:4} filter=${t("bloom")} />
          <!-- the lit lens, brightest at its inner edge -->
          <path d=${VH(M1.r0,M1.r1)} fill-rule="evenodd" fill=${t(`lit-${C.color}`)} />
          <circle r=${M1.r0+.3} fill="none" stroke=${i.core} stroke-width="0.6" stroke-opacity="0.9" />`):Z}
    ${nL(H,V)}
    ${pL(H,e)}
  `}function B6(H,V,e=H.level??1){return x`<g opacity=${e.toFixed(2)}><g class=${`np-ring ${H.pattern}`} style=${`--np-period:${H.period??2}s`}>${V}</g></g>`}function pL(H,V){if(!V.power)return x``;let e=C=>`url(#${H}-${C})`,t=-(L5.baseline+.5);return x`<g transform=${`translate(0 ${t})`}>
    <circle r="0.62" fill="#7d8a80" fill-opacity="0.55" />
    <g class=${`np-power ${V.power}`}>
      <circle r=${V.trace?0:2.4} fill=${e("power-bloom")} />
      <circle r="0.55" fill="#b9f78a" />
    </g>
  </g>`}function mL(H,V){let e=t=>`url(#${H}-${t})`;return x`
    <path d=${HH.bore} fill=${V.bore} />
    <path d=${HH.mesh} fill=${e("mesh")} />`}var cL=[{cx:60,cy:80,rx:200,ry:95,dur:10.5,delay:0},{cx:260,cy:240,rx:230,ry:110,dur:12,delay:-3.4},{cx:380,cy:110,rx:180,ry:85,dur:9.2,delay:-5.9},{cx:150,cy:180,rx:250,ry:125,dur:13.5,delay:-8.1},{cx:320,cy:30,rx:210,ry:75,dur:11.2,delay:-1.2},{cx:30,cy:290,rx:210,ry:85,dur:10,delay:-7.3}];function rH(H,V,e){return x`<g class="np-haze" opacity=${Math.min(1,V).toFixed(3)} style="transition: opacity 3s ease">
    ${cL.map(t=>x`<ellipse class="np-puff" cx=${t.cx} cy=${t.cy} rx=${t.rx} ry=${t.ry} fill=${`url(#${H}-${e})`}
        style=${`--a:${-320-t.cx}px;--b:${q3[0]+320-t.cx}px;animation-duration:${t.dur}s;animation-delay:${t.delay}s`} />`)}
  </g>`}function LH(H,V){let e=M=>`${V}-${M}`,t=M=>`url(#${e(M)})`,C=LL(H.dark),r=H.ring.pattern!=="off",i=a4[H.ring.color],L=H.trace?`translate(${T6.dx} ${T6.dy}) rotate(${T6.rot})`:"",o=x`
    <!-- FACE: matte white, lit from the upper left -->
    <path d=${W3()} fill=${t("face-fill")} />
    <g clip-path=${t("face")}><g transform=${L}>${mL(V,C)}</g></g>
    <!-- the rounded rim: catches the light along the upper left, falls into shade at the lower right -->
    <path d=${W3(.45)} fill="none" stroke=${t("rim")} stroke-width="0.9" />
    <path d=${W3()} fill="none" stroke="#000" stroke-opacity="0.2" stroke-width="0.3" />
    <g transform=${L}>
      <!-- the flat band between the lens and the first ring of holes -->
      <circle r=${M1.r1+.9} fill="none" stroke=${C.face0} stroke-width="1.8" stroke-opacity="0.6" />
      ${lL(V,C,H)}
      <!-- the button: Ø 54 mm, gently domed, a hairline gap to the lens -->
      <circle r=${b0+.18} fill="#8d9092" fill-opacity="0.55" />
      <circle cx="0.3" cy="0.4" r=${b0} fill="#000" fill-opacity=${(C.shadowOp*.25).toFixed(3)} filter=${t("soft")} />
      <circle r=${b0} fill=${t("button")} />
      <circle r=${b0-.35} fill="none" stroke=${t("button-edge")} stroke-width="0.7" />
      ${r?B6(H.ring,x`<circle r=${b0} fill=${t(`edge-${H.ring.color}`)} />`):Z}
      ${dL(C)}
    </g>
  `,a=Object.keys(a4).map(M=>{let s=a4[M];return x`<radialGradient id=${e(`lit-${M}`)} gradientUnits="userSpaceOnUse" cx="0" cy="0" r=${M1.r1}>
        <stop offset=${(M1.r0/M1.r1).toFixed(4)} stop-color=${s.core} />
        <stop offset=${((M1.r0+.45)/M1.r1).toFixed(4)} stop-color=${s.glow} />
        <stop offset=${((M1.r0+1.6)/M1.r1).toFixed(4)} stop-color=${s.glow} stop-opacity="0.95" />
        <stop offset=${((M1.r0+2.6)/M1.r1).toFixed(4)} stop-color=${s.glow} stop-opacity="0.6" />
        <stop offset="1" stop-color=${s.glow} stop-opacity="0.2" />
      </radialGradient>
      <radialGradient id=${e(`edge-${M}`)} gradientUnits="userSpaceOnUse" cx="0" cy="0" r=${b0}>
        <stop offset="0.93" stop-color=${s.glow} stop-opacity="0" />
        <stop offset="0.985" stop-color=${s.glow} stop-opacity="0.2" />
        <stop offset="1" stop-color=${s.core} stop-opacity="0.5" />
      </radialGradient>`}),n=x`
    <defs>
      <clipPath id=${e("face")}><path d=${W3(.2)} /></clipPath>
      <radialGradient id=${e("face-fill")} gradientUnits="userSpaceOnUse" cx="-26" cy="-30" r="118">
        <stop offset="0" stop-color=${C.face0} />
        <stop offset="0.6" stop-color=${C.face1} />
        <stop offset="1" stop-color=${C.face2} />
      </radialGradient>
      <linearGradient id=${e("rim")} gradientUnits="userSpaceOnUse" x1="-60" y1="-60" x2="60" y2="60">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0.95" />
        <stop offset="0.45" stop-color="#ffffff" stop-opacity="0.3" />
        <stop offset="0.62" stop-color="#000000" stop-opacity="0.04" />
        <stop offset="1" stop-color="#000000" stop-opacity="0.08" />
      </linearGradient>
      <radialGradient id=${e("mesh")} gradientUnits="userSpaceOnUse" cx="-20" cy="-24" r="110">
        <stop offset="0" stop-color=${C.mesh0} />
        <stop offset="1" stop-color=${C.mesh1} />
      </radialGradient>
      <radialGradient id=${e("lens")} gradientUnits="userSpaceOnUse" cx="0" cy="0" r=${M1.r1}>
        <stop offset=${(M1.r0/M1.r1).toFixed(4)} stop-color="#c3c7c9" />
        <stop offset=${((M1.r0+.8)/M1.r1).toFixed(4)} stop-color=${C.lens} />
        <stop offset="1" stop-color=${C.face0} />
      </radialGradient>
      <radialGradient id=${e("button")} gradientUnits="userSpaceOnUse" cx="-9" cy="-11" r="42">
        <stop offset="0" stop-color=${C.button0} />
        <stop offset="0.7" stop-color=${C.button1} />
        <stop offset="1" stop-color=${C.button1} />
      </radialGradient>
      <linearGradient id=${e("button-edge")} gradientUnits="userSpaceOnUse" x1="-24" y1="-24" x2="24" y2="24">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0.9" />
        <stop offset="0.5" stop-color="#ffffff" stop-opacity="0.15" />
        <stop offset="1" stop-color="#000000" stop-opacity="0.12" />
      </linearGradient>
      ${a}
      <radialGradient id=${e("ceiling")} gradientUnits="userSpaceOnUse" cx="3" cy="5" r="112">
        <stop offset="0.62" stop-color="#000" stop-opacity=${(C.shadowOp*.6).toFixed(3)} />
        <stop offset="0.8" stop-color="#000" stop-opacity=${(C.shadowOp*.18).toFixed(3)} />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${e("cast")} gradientUnits="userSpaceOnUse" cx="0" cy="0" r="150">
        <stop offset="0.3" stop-color=${`rgb(${i.spill})`} stop-opacity="0.32" />
        <stop offset="0.6" stop-color=${`rgb(${i.spill})`} stop-opacity="0.1" />
        <stop offset="1" stop-color=${`rgb(${i.spill})`} stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${e("smoke")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color=${H.dark?"#b9b6b2":"#77736e"} stop-opacity=${H.dark?.32:.26} />
        <stop offset="0.5" stop-color=${H.dark?"#a9a6a2":"#7d7974"} stop-opacity=${H.dark?.15:.13} />
        <stop offset="1" stop-color=${H.dark?"#a9a6a2":"#7d7974"} stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${e("heat")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color=${H.dark?"#ffb27a":"#c98a5e"} stop-opacity=${H.dark?.2:.17} />
        <stop offset="0.45" stop-color=${H.dark?"#ffa266":"#c4835a"} stop-opacity=${H.dark?.1:.085} />
        <stop offset="1" stop-color=${H.dark?"#ff9a5c":"#c07e56"} stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${e("power-bloom")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#a6f06a" stop-opacity="0.75" />
        <stop offset="0.4" stop-color="#8fe256" stop-opacity="0.22" />
        <stop offset="1" stop-color="#8fe256" stop-opacity="0" />
      </radialGradient>
      <filter id=${e("bloom")} x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="3.2" /></filter>
      <filter id=${e("soft")} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="0.6" /></filter>
      <filter id=${e("shadow")} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4" /></filter>
    </defs>`;return H.trace?f`<svg viewBox=${`0 0 ${tH.w} ${tH.h}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label="Nest Protect">
      ${n}
      <g transform=${`translate(${eL} ${tL}) scale(${CL})`}>${o}</g>
    </svg>`:f`<svg viewBox=${`0 0 ${q3[0]} ${q3[1]}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label="Nest Protect on the ceiling">
    ${n}
    <g transform=${`translate(${VL} ${rL}) scale(${HL})`}>
      <!-- the device blocks some of the room's light from the ceiling around it -->
      <rect x=${-z5-40} y=${-z5-40} width=${2*z5+80} height=${2*z5+80} fill=${t("ceiling")} />
      <path d=${W3()} transform="translate(2.6 3.6)" fill="#000" fill-opacity=${(C.shadowOp*.9).toFixed(3)} filter=${t("shadow")} />
      <!-- the light ring lights the ceiling around the Protect -->
      ${r?B6(H.ring,x`<circle r="150" fill=${t("cast")} />`,(H.ring.level??1)*C.bloom):Z}
      ${o}
    </g>
    ${H.heat>.01?rH(V,H.heat,"heat"):Z}
    ${H.smoke>.01?rH(V,H.smoke,"smoke"):Z}
  </svg>`}var oH=`
  .np-ring.pulse { animation: np-pulse var(--np-period, 2s) ease-in-out infinite; }
  @keyframes np-pulse { 0%, 100% { opacity: 0.22; } 50% { opacity: 1; } }
  .np-power.battery { animation: np-minute 60s linear infinite; }
  @keyframes np-minute { 0%, 0.5% { opacity: 1; } 0.9%, 100% { opacity: 0; } }
  .np-puff { animation: np-drift 11s linear infinite; }
  @keyframes np-drift {
    from { transform: translate(var(--a), 0); }
    50% { transform: translate(calc((var(--a) + var(--b)) / 2), 6px); }
    to { transform: translate(var(--b), 0); }
  }
`;var AL=(H="Hallway")=>{let V=`nest_protect_${H.toLowerCase().replace(/[^a-z0-9]+/g,"_")}`;return{smoke:`binary_sensor.${V}_smoke_status`,co:`binary_sensor.${V}_co_status`,heat:`binary_sensor.${V}_heat_status`,hushed:`binary_sensor.${V}_alarm_hushed`,batteryHealth:`binary_sensor.${V}_battery_health`,online:`binary_sensor.${V}_online`,occupancy:`binary_sensor.${V}_occupancy`,linePower:`binary_sensor.${V}_line_power`,battery:`sensor.${V}_battery_level`,replaceBy:`sensor.${V}_replace_by`,smokeState:`sensor.${V}_smoke_alarm_state`,coState:`sensor.${V}_co_alarm_state`,coPeak:`sensor.${V}_co_previous_peak`,pathlight:`switch.${V}_pathlight`,pathlightAlways:`switch.${V}_pathlight_always_on`,nightlyPromise:`switch.${V}_nightly_promise`,headsUp:`switch.${V}_heads_up`,steamCheck:`switch.${V}_steam_check`,brightness:`select.${V}_night_light_brightness`}},aH=["ok","testing","warning","emergency"];function nH(H={}){let V=H.wired??!0,e=H.room??"Hallway",t=AL(e),C=`demo_nest_protect_${e.toLowerCase()}`,r=`Nest Protect (${e})`,i=c=>`${r} ${c}`,o=[{entity_id:t.co,state:"off",attributes:{friendly_name:i("CO status"),device_class:"carbon_monoxide"},reg:{translation_key:"co_status"}},{entity_id:t.smoke,state:"off",attributes:{friendly_name:i("Smoke status"),device_class:"smoke"},reg:{translation_key:"smoke_status"}},{entity_id:t.heat,state:"off",attributes:{friendly_name:i("Heat status"),device_class:"heat"},reg:{translation_key:"heat_status"}},{entity_id:t.hushed,state:"off",attributes:{friendly_name:i("Alarm hushed"),icon:"mdi:bell-sleep"},reg:{translation_key:"hushed_state"}},{entity_id:t.batteryHealth,state:"off",attributes:{friendly_name:i("Battery health"),device_class:"battery"},reg:{translation_key:"battery_health_state",entity_category:"diagnostic"}},{entity_id:t.online,state:"on",attributes:{friendly_name:i("Online"),device_class:"connectivity"},reg:{translation_key:"is_online",entity_category:"diagnostic"}},{entity_id:t.battery,state:V?"100":"87",attributes:{friendly_name:i("Battery level"),device_class:"battery",unit_of_measurement:"%",state_class:"measurement"},reg:{translation_key:"battery_level",entity_category:"diagnostic"}},{entity_id:t.replaceBy,state:"2031-03-14",attributes:{friendly_name:i("Replace by"),device_class:"date"},reg:{translation_key:"replace_by_date_utc_secs",entity_category:"diagnostic"}},{entity_id:t.smokeState,state:"ok",attributes:{friendly_name:i("Smoke alarm state"),device_class:"enum",options:aH,icon:"mdi:smoke"},reg:{translation_key:"smoke_status_sensor"}},{entity_id:t.coState,state:"ok",attributes:{friendly_name:i("CO alarm state"),device_class:"enum",options:aH,icon:"mdi:molecule-co"},reg:{translation_key:"co_status_sensor"}},{entity_id:t.coPeak,state:"0",attributes:{friendly_name:i("CO previous peak"),device_class:"carbon_monoxide",unit_of_measurement:"ppm"},reg:{translation_key:"co_previous_peak",entity_category:"diagnostic"}},{entity_id:t.pathlight,state:"on",attributes:{friendly_name:i("Pathlight"),icon:"mdi:weather-night"},reg:{translation_key:"night_light_enable",entity_category:"config"}},{entity_id:t.pathlightAlways,state:"off",attributes:{friendly_name:i("Pathlight always on"),icon:"mdi:lightbulb-night"},reg:{translation_key:"night_light_continuous",entity_category:"config"}},{entity_id:t.nightlyPromise,state:"on",attributes:{friendly_name:i("Nightly promise"),icon:"mdi:led-off"},reg:{translation_key:"ntp_green_led_enable",entity_category:"config"}},{entity_id:t.headsUp,state:"on",attributes:{friendly_name:i("Heads-Up"),icon:"mdi:exclamation-thick"},reg:{translation_key:"heads_up_enable",entity_category:"config"}},{entity_id:t.steamCheck,state:"on",attributes:{friendly_name:i("Steam check"),icon:"mdi:pot-steam"},reg:{translation_key:"steam_detection_enable",entity_category:"config"}},{entity_id:t.brightness,state:"medium",attributes:{friendly_name:i("Night light brightness"),options:["low","medium","high"],icon:"mdi:lightbulb-on"},reg:{translation_key:"night_light_brightness",entity_category:"config"}}];V&&o.push({entity_id:t.occupancy,state:"off",attributes:{friendly_name:i("Occupancy"),device_class:"occupancy"},reg:{translation_key:"auto_away"}},{entity_id:t.linePower,state:"on",attributes:{friendly_name:i("Line power"),device_class:"power"},reg:{translation_key:"line_power_present",entity_category:"diagnostic"}});let a={headsUp:[{at:0,smoke:"warning"},{at:9,hushed:!0},{at:22,smoke:"ok",hushed:!1}],smoke:[{at:0,smoke:"warning"},{at:8,smoke:"emergency"},{at:40,smoke:"ok"}],co:[{at:0,co:"warning"},{at:10,co:"emergency",peak:"128"},{at:42,co:"ok"}],test:[{at:0,smoke:"testing",co:"testing"},{at:9,smoke:"ok",co:"ok"}]},n=["test","headsUp","smoke","test","co"],M=0,s=35,d=0,l,p=(c,v)=>{v.smoke&&(c.set(t.smokeState,v.smoke),c.set(t.smoke,v.smoke==="ok"?"off":"on")),v.co&&(c.set(t.coState,v.co),c.set(t.co,v.co==="ok"?"off":"on")),v.hushed!==void 0&&c.set(t.hushed,v.hushed?"on":"off"),v.peak&&c.set(t.coPeak,v.peak)};return{platform:"nest_protect",device:K(C,"Google","Topaz-2.7",r,{hw_version:V?"Wired":"Battery",sw_version:"3.6rc8",area_id:e.toLowerCase()}),entities:o,service(c,v,A,h){let m=String(h.entity_id??"");if(v==="switch"){let u=A==="turn_on"?!0:A==="turn_off"?!1:c.get(m)?.state!=="on";return c.set(m,u?"on":"off"),m===t.pathlightAlways&&u&&c.set(t.pathlight,"on"),!0}return v==="select"&&A==="select_option"?(c.set(m,String(h.option??"")),!0):!1},tick(c,v){if(H.simulate&&(M+=v,!l&&M>=s&&(l={name:n[d%n.length],start:M,step:0},d++),l)){let A=a[l.name];for(;l&&l.step<A.length&&M-l.start>=A[l.step].at;)p(c,A[l.step]),l.step++;l.step>=A.length&&(l=void 0,s=M+70)}}}}var uL=["ok","testing","warning","emergency"],vL={ok:0,testing:1,warning:2,emergency:3},lH=["nest_protect","homekit_controller"],pH=/topaz|nest protect/,MH=12e4,F6=6e4,hL={component_smoke_test_passed:"smoke sensor",component_co_test_passed:"CO sensor",component_speaker_test_passed:"speaker",component_buzzer_test_passed:"horn",component_wifi_test_passed:"Wi-Fi",component_led_test_passed:"light ring",component_pir_test_passed:"motion sensor",component_hum_test_passed:"humidity sensor",component_als_test_passed:"light sensor",component_temp_test_passed:"temperature sensor"},sH=2e4,D6=92,dH=48*36e5,fL=new Set(["attic","backyard","basement","bedroom","den","dining room","downstairs","entryway","family room","front yard","garage","guest house","guest room","hallway","kids room","kitchen","living room","master bedroom","office","outside","patio","upstairs","bathroom","laundry room","playroom","study","nursery","mudroom"]);function xL(H){return e2(H,lH,V=>pH.test(`${V.model} ${V.modelId} ${V.name}`))}var Q3=class extends t1{constructor(){super(...arguments);this.primaryRole="smoke";this.viewBox=q3;this.defaultName="Nest Protect";this.roleSpecs={smoke:{domains:["binary_sensor"],keys:["smoke_status"],deviceClasses:["smoke"],patterns:[/smoke_status$/,/_smoke(_detected)?$/],filter:e=>!/test|hush/.test(e.objectId),anyOfDomain:!1},co:{domains:["binary_sensor"],keys:["co_status"],deviceClasses:["carbon_monoxide","gas"],patterns:[/co_status$/,/carbon_monoxide/],filter:e=>!/test/.test(e.objectId)},heat:{domains:["binary_sensor"],keys:["heat_status"],deviceClasses:["heat"],patterns:[/heat_status$/]},smoke_state:{domains:["sensor"],keys:["smoke_status_sensor"],patterns:[/smoke_alarm_state$/]},co_state:{domains:["sensor"],keys:["co_status_sensor"],patterns:[/co_alarm_state$/]},hushed:{domains:["binary_sensor"],keys:["hushed_state"],patterns:[/alarm_hushed$/,/hushed/],names:[/hush/i]},online:{domains:["binary_sensor"],keys:["is_online"],deviceClasses:["connectivity"],patterns:[/_online$/]},battery:{domains:["sensor"],keys:["battery_level"],deviceClasses:["battery"],units:["%"],patterns:[/battery(_level)?$/]},battery_health:{domains:["binary_sensor"],keys:["battery_health_state"],deviceClasses:["battery"],patterns:[/battery_health$/,/battery_low$/,/low_battery$/]},line_power:{domains:["binary_sensor"],keys:["line_power_present"],deviceClasses:["power","plug"],patterns:[/line_power$/]},replace_by:{domains:["sensor"],keys:["replace_by_date_utc_secs"],deviceClasses:["date"],patterns:[/replace_by$/]},co_peak:{domains:["sensor"],keys:["co_previous_peak"],deviceClasses:["carbon_monoxide"],units:["ppm"],patterns:[/co_previous_peak$/]},manual_test:{domains:["sensor"],keys:["latest_manual_test_end_utc_secs"],patterns:[/last_manual_test$/]},removed:{domains:["binary_sensor"],keys:["removed_from_base"],patterns:[/removed_from_base$/]},pathlight:{domains:["switch"],keys:["night_light_enable"],patterns:[/_pathlight$/]},pathlight_always:{domains:["switch"],keys:["night_light_continuous"],patterns:[/pathlight_always_on$/]},nightly_promise:{domains:["switch"],keys:["ntp_green_led_enable"],patterns:[/nightly_promise$/]},heads_up:{domains:["switch"],keys:["heads_up_enable"],patterns:[/_heads_up$/]},steam_check:{domains:["switch"],keys:["steam_detection_enable"],patterns:[/steam_check$/]},brightness:{domains:["select"],keys:["night_light_brightness"],patterns:[/night_light_brightness$/]}};this.componentTests=[];this.timers=new Set}static getConfigElement(){return document.createElement("nest-protect-card-editor")}static getStubConfig(e){return T1(e,lH,t=>pH.test(`${t.model} ${t.modelId} ${t.name}`))}getCardSize(){return 7}demoFixture(){return nH({simulate:!0})}hasPower(){return!1}isOn(){return this.mode()!=="offline"}defaultDevice(e){return xL(e)[0]}afterResolve(e){if(this.componentTests=[],!!this.deviceId)for(let t of Object.values(e.entities??{})){if(t.device_id!==this.deviceId||!t.translation_key||!e.states[t.entity_id])continue;let C=hL[t.translation_key];C&&this.componentTests.push({id:t.entity_id,what:C})}}extraWatched(){return this.componentTests.map(e=>e.id)}disconnectedCallback(){super.disconnectedCallback();for(let e of this.timers)clearTimeout(e);this.timers.clear()}later(e){let t=setTimeout(()=>{this.timers.delete(t),this.bump()},e);this.timers.add(t)}willUpdate(e){super.willUpdate(e),this.trackGuidedTest(),this.trackClearing(),this.trackOffline()}trackOffline(){let e=this.offlineSince(),t=e===void 0?void 0:e+dH;t!==this.offlineDue&&(this.offlineDue=t,t!==void 0&&t>Date.now()&&this.later(t-Date.now()+100))}trackClearing(){if(!this.ent("smoke")||this.offline()){this.lastTop=void 0;return}let e=this.mode(),t=e==="emergency"?"emergency":e==="heads_up"?"warning":e==="testing"?"testing":"ok",C=this.lastTop;this.lastTop={level:t,hazard:this.hazards()[0]},C&&(C.level==="emergency"||C.level==="warning")&&t==="ok"&&C.hazard?(this.cleared={hazard:C.hazard,level:C.level,until:Date.now()+sH},this.later(sH+100)):t!=="ok"&&(this.cleared=void 0)}clearing(){let e=this.cleared;return e&&Date.now()<e.until?e:void 0}level(e){let t=this.st(e==="smoke"?"smoke_state":"co_state");return t&&uL.includes(t)?t:this.st(e)==="on"?"emergency":"ok"}levels(){return{smoke:this.level("smoke"),co:this.level("co"),heat:this.st("heat")==="on"?"emergency":"ok"}}offline(){let e=this.ent("smoke");return H1(e)?this.st("online")==="off":!0}offlineSince(){if(!H1(this.ent("smoke"))||this.st("online")!=="off")return;let e=Date.parse(this.ent("online")?.last_changed??"");return Number.isFinite(e)?e:void 0}mode(){if(!this.ent("smoke")||this.offline())return"offline";let e=Math.max(...Object.values(this.levels()).map(t=>vL[t]));return e===3?"emergency":e===2?"heads_up":e===1?"testing":"standby"}hazards(){let e=this.levels(),t=this.mode(),C=t==="emergency"?"emergency":t==="heads_up"?"warning":t==="testing"?"testing":void 0;return C?["co","smoke","heat"].filter(r=>e[r]===C):[]}hushed(){return this.st("hushed")==="on"}wired(){let e=this.deviceId?this.h?.devices?.[this.deviceId]:void 0;return e?.hw_version?e.hw_version.toLowerCase()==="wired":!!this.ent("line_power")}batteryLow(){if(this.st("battery_health")==="on")return!0;let e=this.num("battery");return e!==void 0&&e<=15}replaceBy(){let e=this.st("replace_by");if(!e||!/^\d{4}-\d{2}-\d{2}/.test(e))return;let[t,C,r]=e.slice(0,10).split("-").map(Number);return new Date(t,C-1,r)}failedTests(){let e=this.h;return this.componentTests.filter(t=>e?.states[t.id]?.state==="on").map(t=>t.what)}needsAttention(){if(this.batteryLow()||this.failedTests().length)return!0;let e=this.replaceBy();if(e&&e.getTime()-Date.now()<D6*864e5)return!0;let t=this.offlineSince();return t!==void 0&&Date.now()-t>=dH}room(){let e=this.h,t=this.deviceId?e?.devices?.[this.deviceId]:void 0,C=t?.name_by_user||t?.name||"",r=/\(([^)]+)\)\s*$/.exec(C);return r?r[1]:(t?.area_id?e?.areas?.[t.area_id]?.name:void 0)||C.replace(/nest protect/i,"").trim()||"here"}hazardName(e,t=!1){return e==="co"?t?"carbon monoxide":"CO":e==="smoke"?"smoke":"heat"}monthYear(e){try{return e.toLocaleDateString(this.h?.locale?.language||void 0,{month:"short",year:"numeric"})}catch{return`${e.getMonth()+1}/${e.getFullYear()}`}}clock(e){try{return new Date(e).toLocaleTimeString(this.h?.locale?.language||void 0,{hour:"numeric",minute:"2-digit"})}catch{return new Date(e).toTimeString().slice(0,5)}}trackGuidedTest(){let e=this.guided;if(!e)return;let t=Date.now();if(e.done){t-(e.at??t)>F6&&(this.guided=void 0);return}let C=Object.values(this.levels()).includes("testing"),r=this.st("manual_test");C&&!e.seen&&(e.seen=t),e.seen&&!C||r&&this.testMark!==void 0&&r!==this.testMark&&Date.parse(r)>e.start?(e.done="pass",e.at=t,this.later(F6+100)):!e.seen&&t-e.start>MH&&(e.done="timeout",e.at=t,this.later(F6+100))}guidedRunning(){return!!this.guided&&!this.guided.done}guidedTest(){this.guidedRunning()?this.guided=void 0:(this.guided={start:Date.now()},this.testMark=this.st("manual_test")??"",this.later(MH+200)),this.bump()}ring(){let e=this.mode();return e==="emergency"?{color:"red",pattern:"pulse",period:1.6}:e==="heads_up"?{color:"yellow",pattern:"pulse",period:2.4}:e==="testing"?{color:"blue",pattern:"pulse",period:2}:e==="standby"&&this.clearing()?{color:"green",pattern:"pulse",period:2.4}:(e==="standby"||this.offlineSince()!==void 0)&&this.needsAttention()?{color:"yellow",pattern:"pulse",period:4,level:.85}:{color:"white",pattern:"off"}}statusText(){if(!this.ent("smoke"))return"Not found";let e=this.mode(),C=this.hazards().map(i=>this.hazardName(i)).join(" and ");switch(e){case"offline":return this.st("smoke")==="unknown"?"Waiting for the first report":"Offline";case"emergency":return`Emergency \xB7 ${C}${this.hushed()?" \xB7 hushed":""}`;case"heads_up":return`Heads-Up \xB7 ${C}${this.hushed()?" \xB7 hushed":""}`;case"testing":return"Testing"}if(this.guidedRunning())return"Test \xB7 waiting for the Protect";let r=[this.needsAttention()?"Needs attention":"All clear"];return this.ent("line_power")&&r.push(this.st("line_power")==="off"?"on batteries":"wired"),r.join(" \xB7 ")}alerts(){let e=[];if(!this.ent("smoke"))return e;let t=this.mode(),C=this.room(),r=this.hazards(),i=this.num("co_peak");t==="emergency"?(r.includes("co")&&e.push({icon:m7,tone:"error",text:`Emergency: carbon monoxide in the ${C}${i?` (peak ${this.fmt(i)} ppm)`:""}. Get everyone into fresh air and call the fire department; don't go back in until it's checked.`}),(r.includes("smoke")||r.includes("heat"))&&e.push({icon:r.includes("smoke")?l9:p5,tone:"error",text:`Emergency: ${r.includes("smoke")?"smoke":"heat"} in the ${C}. If there's a fire, get everyone out and call the fire department from outside.`})):t==="heads_up"?e.push({icon:r.includes("co")?m7:l9,tone:"warn",text:r.includes("co")?`Heads-Up: carbon monoxide is building up in the ${C}. Open windows, turn off fuel-burning appliances and get fresh air.`:`Heads-Up: there's smoke in the ${C}, not yet at alarm level. Find what's causing it. Pressing the Protect's button hushes a Heads-Up.`}):t==="testing"?e.push({icon:N1,tone:"info",text:this.guidedRunning()?"Test received: the Protect is running its Safety Checkup. The horn sounds, and every Protect in the home speaks.":"The Protect is running a manual test (Safety Checkup)."}):t==="offline"&&e.push({icon:f9,tone:"warn",text:"The Protect isn't reporting to Nest, so this card can't see it. It still detects and sounds on its own; after 48 hours without the internet it glows yellow."}),this.hushed()&&(t==="emergency"||t==="heads_up")&&e.push({icon:N2,tone:"info",text:t==="emergency"?"Hushed: the horn is silenced and the ring keeps pulsing red. It sounds again if the smoke or CO gets worse.":"Hushed: the Heads-Up is silenced and the ring keeps pulsing yellow. The alarm still sounds if levels reach an emergency."});let L=this.guided;if(L&&t!=="testing"&&t!=="emergency"&&(L.done?L.done==="pass"?e.push({icon:N1,tone:"info",text:`Test passed at ${this.clock(L.at??Date.now())}: the Protect reported its test to Home Assistant.`}):e.push({icon:f1,tone:"warn",text:"No test reached Home Assistant. If the Protect tested, check its Wi-Fi; if it didn't, check its batteries and power."}):e.push({icon:X4,tone:"info",text:'Press the button on the Protect, and press it again when it says "Press to test". The card waits up to 2\xA0minutes for the test.'})),this.wired()&&this.st("line_power")==="off"&&e.push({icon:t0,tone:"warn",text:"No line power: the Protect is running on its backup batteries."}),this.batteryLow()){let n=this.num("battery");e.push({icon:t2,tone:"warn",text:`Batteries low${n!==void 0?` (${this.fmt(n)}\xA0%)`:""}. Replace them soon with ${this.wired()?"3":"6"} Energizer Ultimate Lithium AA (L91), the only ones Google approves.`})}this.st("removed")==="on"&&e.push({icon:f1,tone:"warn",text:"The Protect is off its mounting plate."});let o=this.failedTests();o.length&&e.push({icon:f1,tone:"warn",text:`Self-test problem: ${o.join(", ")}.`});let a=this.replaceBy();if(a){let n=(a.getTime()-Date.now())/864e5;n<0?e.push({icon:I2,tone:"error",text:`Expired ${this.monthYear(a)}, 10 years after it was made. It chirps twice a minute until you replace it.`}):n<D6&&e.push({icon:I2,tone:"warn",text:`Replace the Protect by ${this.monthYear(a)}, 10 years after it was made.`})}return e}stats(){let e=[],t=this.levels(),C=this.mode()==="offline",r={ok:"OK",testing:"Testing",warning:"Heads-Up",emergency:"Emergency"},i=o=>o==="emergency"?"error":o==="warning"?"warn":o==="ok"?"good":void 0;if(e.push({key:"smoke",icon:d9,label:"Smoke",value:C?"\u2014":r[t.smoke],sub:this.ent("steam_check")?`Steam Check ${this.st("steam_check")==="on"?"on":"off"}`:void 0,tone:C?void 0:i(t.smoke),entity:this.eid("smoke_state")??this.eid("smoke")}),this.ent("co")){let o=this.num("co_peak");e.push({key:"co",icon:m7,label:"CO",value:C?"\u2014":r[t.co],sub:o!==void 0?`Peak ${this.fmt(o)}\xA0ppm`:void 0,tone:C?void 0:i(t.co),entity:this.eid("co_state")??this.eid("co")})}if(this.ent("battery")||this.ent("battery_health")){let o=this.num("battery"),a=this.batteryLow();e.push({key:"battery",icon:a?t2:J5,label:"Battery",value:o!==void 0?this.fmt(o):a?"Low":"OK",unit:o!==void 0?"%":void 0,sub:this.st("battery_health")==="on"?"Replace soon":this.wired()?"3 \xD7 AA backup":"6 \xD7 AA",tone:a?"warn":void 0,entity:this.eid("battery")??this.eid("battery_health")})}if(this.ent("line_power")){let o=this.st("line_power")!=="off";e.push({key:"power",icon:o?y2:t0,label:"Power",value:o?"Wired":"Batteries",sub:o?"120\xA0V":"No line power",tone:o?void 0:"warn",entity:this.eid("line_power")})}let L=this.replaceBy();if(L){let o=(L.getTime()-Date.now())/864e5;e.push({key:"life",icon:I2,label:"Replace by",value:this.monthYear(L),sub:"10-year life",tone:o<0?"error":o<D6?"warn":void 0,entity:this.eid("replace_by")})}return e}view(){let e=this.mode(),t=this.levels(),C=e==="offline"?0:t.smoke==="emergency"?1:t.smoke==="warning"?.45:0,r=!this.wired()||e==="offline"?void 0:this.st("line_power")==="off"?"battery":"on";return{ring:this.ring(),power:r,smoke:C,heat:t.heat==="emergency"?1:0,dark:this.dark}}renderStage(){return LH(this.view(),this.uid)}renderOverlay(){if(!this.ent("smoke"))return Z;let e=this.mode(),t=this.hazards(),C=this.levels(),r=this.room(),i=e==="standby"&&this.needsAttention(),L=e==="emergency"?"Emergency":e==="heads_up"?"Heads-Up":e==="testing"?"Testing":e==="offline"?"Offline":i?"Needs attention":"All clear",o=e==="emergency"?"alarm":e==="heads_up"||i?"warn":e==="offline"?"dim":"",a={ok:"OK",testing:"testing",warning:"Heads-Up",emergency:"alarm"},n=e==="offline"?"No reports":`Smoke ${a[C.smoke]} \xB7 CO ${a[C.co]}`,M=fL.has(r.toLowerCase())?` in the ${r.toLowerCase()}`:"",s=v=>v==="co"?"carbon monoxide":v==="smoke"?"smoke":"heat",d=e==="standby"?this.clearing():void 0,l,p;(e==="emergency"||e==="heads_up")&&this.hushed()?l=`${t[0]==="co"?"Carbon monoxide":"Smoke"} alarm silenced.`:e==="emergency"?l=`Emergency. There's ${s(t[0])}${M}.${t[0]==="co"?" Move to fresh air.":""}`:e==="heads_up"?l=`Heads-Up. There's ${s(t[0])}${M}.${t[0]==="smoke"?" The alarm may sound.":""}`:e==="testing"?p="Safety Checkup \xB7 the horn sounds":d?.level==="emergency"&&(l=`The ${d.hazard==="co"?"carbon monoxide":"smoke"} alarm is over${M}.`);let c=e==="emergency"&&!this.hushed()||e==="testing";return f`<div class="hero left">
        <div class="big ${o}">${L}</div>
        <div class="cap">${r}</div>
        <div class="cap2">${n}</div>
      </div>
      ${l||p?f`<div class="np-voice ${c?"alarm":""} ${t[0]==="co"?"co":""}">
            ${B(c?S2:_8)}<span
              >${l?f`<q>${l}</q>`:p}${e==="emergency"&&c?f`<br />Horn · 85 dB`:Z}</span
            >
          </div>`:Z}`}renderControls(){let e=(i,L,o,a)=>{let n=this.ent(i);if(!n)return Z;let M=this.pending(i,n.state==="on");return f`<button class="chip ${M?"on":""}" title=${a} ?disabled=${!H1(n)} @click=${()=>this.toggle(i,!M)}>
        ${B(o)} ${L} <span class="state">${M?"On":"Off"}</span>
      </button>`},t=this.guidedRunning(),C=this.st("pathlight")==="on",r=[{value:"low",label:"Low"},{value:"medium",label:"Medium"},{value:"high",label:"High"}];return f`<div class="chips">
        ${e("pathlight","Pathlight",O8,"A soft white light when you walk under the Protect in the dark (for 5 s, or 10 s on a wired Protect)")}
        ${C?e("pathlight_always","Always on",J0,"Wired Protects: keep the Pathlight on whenever the room is dark"):Z}
        ${e("nightly_promise","Nightly Promise",l7,"A brief green glow when you turn the lights off: batteries, sensors and Wi-Fi are fine (yellow if something needs attention)")}
        ${e("heads_up","Heads-Up",d9,"A spoken early warning when smoke or CO starts to rise, before the alarm")}
        ${e("steam_check","Steam Check",P8,"Uses the humidity sensor to tell steam from smoke")}
        <button class="chip ${t?"on":""}" title="Watch for the Protect's test while you press its button twice" @click=${()=>this.guidedTest()}>
          ${B(X4)} ${t?"Cancel test":"Test"}
          ${t?f`<span class="state">${this.guided?.seen?"Testing":"Waiting"}</span>`:Z}
        </button>
      </div>
      ${this.ent("brightness")&&C?f`<div class="row">
            <div class="row-head"><span>Pathlight brightness</span></div>
            <aa-segmented
              .options=${r}
              .value=${this.pending("brightness",this.st("brightness")??"")}
              label="Pathlight brightness"
              @value-changed=${i=>this.setBrightness(i.detail.value)}
            ></aa-segmented>
          </div>`:Z}`}toggle(e,t){let C=this.eid(e);C&&(this.setPending(e,t),this.call("switch",t?"turn_on":"turn_off",{entity_id:C}))}setBrightness(e){let t=this.eid("brightness");t&&(this.setPending("brightness",e),this.call("select","select_option",{entity_id:t,option:e}))}};Q3.styles=[V1,d1,G`${O1(oH)}`,G`
      :host {
        --aa-accent: #38c3e0;
      }
      /* The stage is the ceiling: a plain, softly lit surface. */
      .stage-wrap {
        background:
          radial-gradient(80% 70% at 62% 40%, color-mix(in srgb, var(--aa-fg) 3%, transparent), transparent 75%),
          color-mix(in srgb, var(--aa-fg) 2.5%, transparent);
      }
      .hero .big.alarm {
        color: var(--aa-error);
      }
      .hero .big.warn {
        color: var(--aa-warn);
      }
      .hero .big.dim {
        color: var(--aa-fg2);
      }
      .np-voice {
        position: absolute;
        left: 16px;
        bottom: 12px;
        max-width: 39%;
        display: flex;
        align-items: flex-start;
        gap: 6px;
        font-size: 0.78rem;
        line-height: 1.3;
        font-weight: 500;
        color: var(--aa-fg);
        pointer-events: none;
      }
      .np-voice svg {
        flex: none;
        width: 18px;
        height: 18px;
        color: var(--aa-fg2);
      }
      .np-voice.alarm svg {
        color: var(--aa-error);
        animation: np-t3 4s linear infinite;
      }
      .np-voice.alarm.co svg {
        animation: np-t4 5s linear infinite;
      }
      .np-voice q {
        quotes: '“' '”';
      }
      /* Temporal-3 for smoke (three 0.5 s beeps, then 1.5 s quiet) and temporal-4 for CO (four 0.1 s beeps, then 5 s). */
      @keyframes np-t3 {
        0%, 12.4% { opacity: 1; }
        12.5%, 24.9% { opacity: 0.22; }
        25%, 37.4% { opacity: 1; }
        37.5%, 49.9% { opacity: 0.22; }
        50%, 62.4% { opacity: 1; }
        62.5%, 100% { opacity: 0.22; }
      }
      @keyframes np-t4 {
        0%, 2% { opacity: 1; }
        2.1%, 4% { opacity: 0.22; }
        4.1%, 6% { opacity: 1; }
        6.1%, 8% { opacity: 0.22; }
        8.1%, 10% { opacity: 1; }
        10.1%, 12% { opacity: 0.22; }
        12.1%, 14% { opacity: 1; }
        14.1%, 100% { opacity: 0.22; }
      }
      .stage.paused .np-voice svg,
      .stage.still .np-voice svg {
        animation: none;
      }
      .hint {
        font-size: 0.8rem;
        color: var(--aa-fg2);
        line-height: 1.35;
      }
      @container (max-width: 400px) {
        .np-voice {
          left: 12px;
          bottom: 8px;
          max-width: 36%;
          font-size: 0.72rem;
        }
      }
    `];var j5={matte_black:{label:"Matte black",alb:[.019,.0193,.0205],f0:[.04,.04,.043],rough:.46,grain:.05,coat:.006},satin_nickel:{label:"Satin nickel",f0:[.64,.6,.53],rough:.4,brush:.75,grain:.1},satin_chrome:{label:"Satin chrome",f0:[.6,.62,.65],rough:.34,brush:.75,grain:.09},bright_chrome:{label:"Bright chrome",f0:[.8,.81,.83],rough:.05},aged_bronze:{label:"Aged bronze",f0:[.07,.042,.028],rough:.42,brush:.2,grain:.07,wear:[.42,.21,.09],coat:.012},polished_brass:{label:"Polished brass",f0:[.93,.7,.3],rough:.06},satin_brass:{label:"Satin brass",f0:[.8,.62,.32],rough:.4,brush:.75,grain:.1},black_stainless:{label:"Black stainless",f0:[.115,.115,.125],rough:.3,brush:.85,grain:.1},white:{label:"White",alb:[.6,.6,.59],f0:[.045,.045,.045],rough:.3,coat:.05}},u2={level_lock_pro:{label:"Level Lock Pro",styles:{round:"Round"},finish:"matte_black",view:"interior"},schlage_encode_plus:{label:"Schlage Encode Plus",styles:{century:"Century (modern)",camelot:"Camelot (traditional)"},finish:"matte_black",view:"exterior"},deadbolt:{label:"Generic deadbolt",styles:{round:"Round rose",square:"Square rose"},finish:"satin_nickel",view:"interior"}},gL={level:"level_lock_pro",level_lock:"level_lock_pro",level_pro:"level_lock_pro",level_lock_plus:"level_lock_pro",schlage:"schlage_encode_plus",schlage_encode:"schlage_encode_plus",encode:"schlage_encode_plus",encode_plus:"schlage_encode_plus",generic:"deadbolt"};function K5(H){let V=String(H||"").toLowerCase().replace(/[\s-]+/g,"_");return V in u2?V:gL[V]||null}var J1=220,C1=J1/2,p4=H=>H<0?0:H>1?1:H,w1=H=>(H=H<0?0:H>1?1:H,H*H*(3-2*H)),X3=(H,V,e)=>Math.sqrt(H*H+V*V)-e,K3=(H,V,e,t,C)=>{let r=Math.abs(H)-e+C,i=Math.abs(V)-t+C,L=r>0?r:0,o=i>0?i:0;return Math.sqrt(L*L+o*o)+Math.min(Math.max(r,i),0)-C},ZL=(H,V,e,t)=>{let C=V-(V<-e?-e:V>e?e:V);return Math.sqrt(H*H+C*C)-t};function o5(H,V){let e=H.length,t=Float64Array.from(H,r=>r[0]),C=Float64Array.from(H,r=>r[1]);return(r,i)=>{r=Math.abs(r);let L=1e9,o=!1;for(let a=1;a<e;a++){let n=t[a-1],M=C[a-1],s=t[a],d=C[a];d>i!=M>i&&r<(n-s)*(i-d)/(M-d)+s&&(o=!o);let l=s-n,p=d-M,c=r-n,v=i-M,A=l*l+p*p,h=A>0?p4((c*l+v*p)/A):0,m=c-l*h,u=v-p*h,g=m*m+u*u;g<L&&(L=g)}return(o?-1:1)*Math.sqrt(L)-V}}var ZH=(H,V,e)=>{let t=H+e,C=V+e;return Math.min(Math.max(t,C),0)+Math.sqrt((t>0?t*t:0)+(C>0?C*C:0))-e},yH=(H,V,e)=>H>=0?-3*H:H<=-V?e:-H/V*e,c1=(H,V,e)=>{if(H>=0)return-3*H;if(H<=-V)return e;let t=1+H/V;return e*Math.sqrt(1-t*t)},mH=(H,V,e,t)=>{if(V<=0)return t;let C=-H/(V-H);return e+(t-e)*(C+.28*C*(1-C))},j3=(H,V)=>{let e=Math.imul(H,374761393)+Math.imul(V,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},U6=(H,V)=>{let e=Math.floor(H),t=Math.floor(V),C=H-e,r=V-t,i=C*C*(3-2*C),L=r*r*(3-2*r),o=j3(e,t),a=j3(e+1,t),n=j3(e,t+1),M=j3(e+1,t+1);return o+(a-o)*i+(n-o)*L+(o-a-n+M)*i*L},m4=(H,V)=>(U6(H*2.3,V*.045)*.6+U6(H*.8+17.3,V*.02+5.1)*.4)*2-1,O0=(H,V)=>U6(H*2.9,V*2.9)*2-1,yL=H=>(H/=255,H<=.04045?H/12.92:Math.pow((H+.055)/1.055,2.4));function _0(H){let V=H.rough,e=H.f0,t=H.alb||[0,0,0],C=Math.max(e[0],e[1],e[2],.001),r=!H.alb;return{ar:t[0],ag:t[1],ab:t[2],fr:e[0],fg:e[1],fb:e[2],r2:V*V*.9,ihw:.5/(.2+V*.85),fmax:1-V*.75,k:H.brush||0,iat2:1/Math.pow(.07+V*.14,2),iab2:1/(.62*.62),grain:H.grain||0,coat:H.coat||0,wear:H.wear?1:0,wr:H.wear?H.wear[0]:0,wg:H.wear?H.wear[1]:0,wb:H.wear?H.wear[2]:0,pe:V<.12?6:V<.37?4:3,pk:H.torch!==void 0?H.torch:V<.12?.9:r?.55:.3,pr:r?e[0]/C:1,pg:r?e[1]/C:1,pb:r?e[2]/C:1}}var SL={body:1,trim:2,glass:3,gloss:4,cover:5,screen:6},E6=.004,I6=[.3,.17,.045];function SH(H){let V=_0(H),e=_0({...H,rough:H.rough*.88}),t=_0({alb:[.003,.0032,.004],f0:[.026,.028,.033],rough:.05,torch:.34}),C=_0({alb:[.006,.006,.007],f0:[.05,.051,.055],rough:.14,torch:.5}),r=_0({alb:[.019,.0193,.0205],f0:[.04,.04,.043],rough:.46,grain:.05,coat:.006}),i=_0({alb:[.0042,.0044,.005],f0:[.02,.021,.024],rough:.24,torch:.3});return{body:V,trim:e,glass:t,gloss:C,cover:r,screen:i,list:[null,V,e,t,C,r,i]}}var bH=H=>({f0:H.map(yL).map(e=>e*.86+.035),rough:.36,brush:.6,grain:.08}),cH=(H,V,e)=>{let t=Math.hypot(H,V,e);return[H/t,V/t,e/t]},AH=[{at:[-.52,-.64,.57],c:[4.3,4.25,4.15],size:.045,diff:.62,aniso:.5},{at:[.88,-.1,.46],c:[1.3,1.42,1.6],size:.02,diff:.18,aniso:.6},{at:[.05,-.93,.36],c:[2.3,2.3,2.35],size:.07,diff:.12,aniso:.3},{at:[-.2,.86,.47],c:[.26,.25,.25],size:.2,diff:.08,aniso:.3}].map(H=>{let V=cH(H.at[0],H.at[1],H.at[2]),e=cH(V[0],V[1],V[2]+1);return{x:V[0],y:V[1],z:V[2],hx:e[0],hy:e[1],hz:e[2],r:H.c[0],g:H.c[1],b:H.c[2],size:H.size,diff:H.diff,aniso:H.aniso}}),N6=[.3,.31,.33],w0=[.04,.04,.041],G6=.1,uH=.2/C1,d4=.32,l4=.55,z6=58,c4=0,A4=0,u4=0;function _H(H,V,e,t,C,r,i,L){V+=C*uH,e+=r*uH;let o=1/Math.sqrt(V*V+e*e+t*t);V*=o,e*=o,t*=o;let a=2*t*V,n=2*t*e,M=2*t*t-1,s=.5-n*H.ihw;s=s<0?0:s>1?1:s,s=s*s*(3-2*s);let d=M>=0?1:.3+.7*w1(1+M*1.1),l=(w0[0]+(N6[0]-w0[0])*s)*d,p=(w0[1]+(N6[1]-w0[1])*s)*d,c=(w0[2]+(N6[2]-w0[2])*s)*d,v=G6,A=G6,h=G6,m=H.coat,u=0,g=0,b=0,y=i!==0||L!==0?H.k:0,w=0,k=0,P=0,E=0,W=0,I=0;if(y>0){let O=i*V+L*e;w=i-V*O,k=L-e*O,P=-t*O;let T=1/Math.sqrt(w*w+k*k+P*P);w*=T,k*=T,P*=T,E=e*P-t*k,W=t*w-V*P,I=V*k-e*w}for(let O=0;O<AH.length;O++){let T=AH[O],y1=T.size+H.r2,A1=Math.exp((a*T.x+n*T.y+M*T.z-1)/y1)*Math.sqrt(T.size/y1);if(y>0){let o1=V*T.hx+e*T.hy+t*T.hz;if(o1>.05){let k1=w*T.hx+k*T.hy+P*T.hz,J=E*T.hx+W*T.hy+I*T.hz;A1+=(Math.exp(-(k1*k1*H.iat2+J*J*H.iab2)/(o1*o1))*T.aniso-A1)*y}else A1*=1-y}if(l+=T.r*A1,p+=T.g*A1,c+=T.b*A1,m>0){let o1=Math.exp((a*T.x+n*T.y+M*T.z-1)/(T.size+.02))*m;u+=T.r*o1,g+=T.g*o1,b+=T.b*o1}let R1=V*T.x+e*T.y+t*T.z;R1>0&&(v+=T.r*R1*T.diff,A+=T.g*R1*T.diff,h+=T.b*R1*T.diff)}let U=1-t;U=U*U*U*U*U*H.fmax;let X=H.fr,Q=H.fg,Z1=H.fb;if(H.wear){let O=(1-t)*2.4;O=O>1?1:O,O*=O,X+=(H.wr-X)*O,Q+=(H.wg-Q)*O,Z1+=(H.wb-Z1)*O}c4=H.ar*v+(X+(1-X)*U)*l+u,A4=H.ag*A+(Q+(1-Q)*U)*p+g,u4=H.ab*h+(Z1+(1-Z1)*U)*c+b}function wH(H,V,e,t,C,r,i){let L=i.x-C,o=i.y-r,a=1/Math.sqrt(L*L+o*o+z6*z6),n=z6*a,M=2*t*((V*L+e*o)*a+t*n)-n;if(M<=0)return 0;for(let s=H.pe;s>0;s--)M*=M;return M*n*H.pk*i.k}var bL=(()=>{let H=new Float32Array(4097);for(let V=0;V<=4096;V++){let e=Math.pow(V/2048,2);e>.6&&(e=.6+.4*(1-Math.exp(-(e-.6)/.4))),H[V]=255*(e<=.0031308?e*12.92:1.055*Math.pow(e,1/2.4)-.055)}return H})(),T0=H=>bL[H<=0?0:H>=4?4096:Math.sqrt(H)*2048|0],v4=new Float32Array(0),Q6=new Float32Array(0),kH=H=>{v4.length<H&&(v4=new Float32Array(H),Q6=new Float32Array(H))};function $H(H,V,e){let t=e*e,C=e/J1,r=J1/e,i=new Float32Array(t*3),L=new Float32Array(t),o=new Int8Array(t*3),a=new Uint8Array(t),n=H.layers;for(let d=n.length-1;d>=0;d--){let l=n[d],p=V[l.mat],c=SL[l.mat],v=l.brush,A=Math.max(1,Math.floor((l.box[0]+C1)*C)-1),h=Math.max(1,Math.floor((l.box[1]+C1)*C)-1),m=Math.min(e-2,Math.ceil((l.box[2]+C1)*C)+1),u=Math.min(e-2,Math.ceil((l.box[3]+C1)*C)+1),g=m-A+3,b=u-h+3;kH(g*b);let y=v4,w=Q6;for(let k=0,P=0;k<b;k++){let E=(h-1+k+.5)*r-C1;for(let W=0;W<g;W++,P++){let I=(A-1+W+.5)*r-C1,U=l.sdf(I,E);w[P]=U,y[P]=l.h(I,E,U)}}for(let k=1;k<b-1;k++){let P=h-1+k,E=(P+.5)*r-C1;for(let W=1;W<g-1;W++){let I=k*g+W,U=w[I],X=.5-U*C;if(X<=0)continue;X>1&&(X=1);let Q=P*e+A-1+W,Z1=1-L[Q];if(Z1<.004)continue;let O=(A-1+W+.5)*r-C1,T=(y[I-1]-y[I+1])*.5*C,y1=(y[I-g]-y[I+g])*.5*C,A1=1/Math.sqrt(T*T+y1*y1+1);T*=A1,y1*=A1;let R1=l.occ?l.occ(O,E,U):1;for(let r1=d+1;r1<n.length;r1++){let h1=n[r1],$1=h1.z-l.z;if($1<=0)continue;let D2=$1*1.2+5;if(O<h1.box[0]-D2||O>h1.box[2]+D2||E<h1.box[1]-D2||E>h1.box[3]+D2)continue;let B0=.6+$1*.5;R1*=1-.5*w1(.5-h1.sdf(O-d4*$1,E-l4*$1)/(2*B0));let a5=h1.sdf(O,E);a5>0&&(R1*=1-.34*Math.exp(-a5/(.6+$1*.2)))}let o1=0,k1=0,J=0;if(v)if(v.r){let r1=O-v.x,h1=E-v.y,$1=Math.sqrt(r1*r1+h1*h1)+1e-6;o1=-h1/$1,k1=r1/$1,p.grain&&(J=p.k?m4($1,(r1*13+h1*7)/$1):O0(O,E))}else o1=v.x,k1=v.y,p.grain&&(J=p.k?m4(O*k1-E*o1,O*o1+E*k1):O0(O,E));else p.grain&&(J=O0(O,E));if(_H(p,T,y1,A1,O,E,o1,k1),l.glare){let r1=l.glare(O,E);c4+=r1,A4+=r1,u4+=r1*1.05}let v1=R1*(1+J*p.grain),u1=Z1*X;i[Q*3]+=c4*v1*u1,i[Q*3+1]+=A4*v1*u1,i[Q*3+2]+=u4*v1*u1,L[Q]+=u1,!a[Q]&&X>.5&&(a[Q]=c,o[Q*3]=T*127,o[Q*3+1]=y1*127,o[Q*3+2]=A1*127)}}}let M=new Uint8ClampedArray(t*4),s=H.outline||n[0].sdf;for(let d=0,l=0;d<e;d++){let p=(d+.5)*r-C1;for(let c=0;c<e;c++,l++){let v=L[l],A=v;if(v<.996){let u=(c+.5)*r-C1,g=.3*w1(.5-s(u-2.5,p-5.5)/22),b=.34*w1(.5-s(u-.7,p-1.5)/4.4);A=v+(1-v)*(g+b-g*b)}if(A<.003)continue;let h=l*4,m=j3(c,d)-.5;M[h]=T0(i[l*3]/A)+m,M[h+1]=T0(i[l*3+1]/A)+m,M[h+2]=T0(i[l*3+2]/A)+m,M[h+3]=A*255}}return{px:e,rgba:M,nrm:o,mid:a}}function j6(H,V,e,t,C,r,i){let L=t.turn,o=e.px,a=o/J1,n=J1/o,M=C[L.mat],s=L.brush,d=Math.cos(r),l=Math.sin(r),p=d4*L.lift,c=l4*L.lift,v=d4*d+l4*l,A=l4*d-d4*l,h=.6+L.lift*.5,m=L.rad+2,u=Math.max(1,Math.floor((L.cx-m+C1)*a)),g=Math.max(1,Math.floor((L.cy-m+C1)*a)),b=Math.min(o-2,Math.ceil((L.cx+m+p+h+C1)*a)),y=Math.min(o-2,Math.ceil((L.cy+m+c+h+C1)*a)),w=b-u+3,k=y-g+3;kH(w*k);let P=v4,E=Q6;for(let W=0,I=0;W<k;W++){let U=(g-1+W+.5)*n-C1-L.cy;for(let X=0;X<w;X++,I++){let Q=(u-1+X+.5)*n-C1-L.cx,Z1=Q*d+U*l,O=U*d-Q*l,T=L.sdf(Z1,O);E[I]=T,P[I]=L.h(Z1,O,T)}}for(let W=1;W<k-1;W++){let I=g-1+W,U=(I+.5)*n-C1-L.cy;for(let X=1;X<w-1;X++){let Q=W*w+X,Z1=u-1+X,O=(I*o+Z1)*4,T=(Z1+.5)*n-C1-L.cx,y1=E[Q],A1=V[O],R1=V[O+1],o1=V[O+2],k1=V[O+3];if(L.lift>0&&k1>0&&y1>-1){let v1=T-p,u1=U-c,r1=1-.36*w1(.5-L.sdf(v1*d+u1*l,u1*d-v1*l)/(2*h));y1>0&&(r1*=1-.2*Math.exp(-y1/1.5)),A1*=r1,R1*=r1,o1*=r1}let J=.5-y1*a;if(J>0){J>1&&(J=1);let v1=T*d+U*l,u1=U*d-T*l,r1=(P[Q-1]-P[Q+1])*.5*a,h1=(P[Q-w]-P[Q+w])*.5*a,$1=1/Math.sqrt(r1*r1+h1*h1+1);r1*=$1,h1*=$1;let D2=0,B0=0,a5=0;if(s)if(s.r){let S1=Math.sqrt(T*T+U*U)+1e-6;D2=-U/S1,B0=T/S1,M.grain&&(a5=M.k?m4(S1,(v1*13+u1*7)/S1):O0(v1,u1))}else D2=s.x*d-s.y*l,B0=s.x*l+s.y*d,M.grain&&(a5=M.k?m4(v1*s.y-u1*s.x,v1*s.x+u1*s.y):O0(v1,u1));else M.grain&&(a5=O0(v1,u1));_H(M,r1,h1,$1,T+L.cx,U+L.cy,D2,B0);let S4=(L.occ?L.occ(v1,u1,y1,v,A):1)*(1+a5*M.grain),h2=c4*S4,f2=A4*S4,x2=u4*S4;if(L.ink){let S1=L.ink(v1,u1,a);h2+=(E6-h2)*S1,f2+=(E6-f2)*S1,x2+=(E6-x2)*S1}if(L.pin){let S1=L.pin(v1,u1,a);h2+=(I6[0]-h2)*S1,f2+=(I6[1]-f2)*S1,x2+=(I6[2]-x2)*S1}if(h2=T0(h2),f2=T0(f2),x2=T0(x2),i){let S1=wH(M,r1,h1,$1,T+L.cx,U+L.cy,i);S1>0&&(h2+=(255-h2)*Math.min(1,S1*M.pr),f2+=(255-f2)*Math.min(1,S1*M.pg),x2+=(255-x2)*Math.min(1,S1*M.pb))}A1+=(h2-A1)*J,R1+=(f2-R1)*J,o1+=(x2-o1)*J,J*255>k1&&(k1=J*255)}H[O]=A1,H[O+1]=R1,H[O+2]=o1,H[O+3]=k1}}return[u,g,b-u+1,y-g+1]}function OH(H,V,e,t){let{px:C,rgba:r,nrm:i,mid:L}=V,o=J1/C,a=e.list;H.set(r);for(let n=0,M=0;n<C;n++){let s=(n+.5)*o-C1;for(let d=0;d<C;d++,M++){let l=L[M];if(!l)continue;let p=a[l],c=wH(p,i[M*3]/127,i[M*3+1]/127,i[M*3+2]/127,(d+.5)*o-C1,s,t);if(c<=.004)continue;let v=M*4;H[v]+=(255-H[v])*Math.min(1,c*p.pr),H[v+1]+=(255-H[v+1])*Math.min(1,c*p.pg),H[v+2]+=(255-H[v+2])*Math.min(1,c*p.pb)}}}var F2=(H,V,e)=>({box:[H-e,V-e,H+e,V+e],sdf:(t,C)=>X3(t-H,C-V,e)}),vH=(H,V)=>({box:[-V,-V,V,V],sdf:(e,t)=>{let C=Math.sqrt(e*e+t*t);return Math.max(C-V,H-C)}}),W6=(H,V,e,t,C)=>({box:[H-e,V-t,H+e,V+t],sdf:(r,i)=>K3(r-H,i-V,e,t,C)}),W5=(H,V)=>({r:1,x:H,y:V}),U5={r:0,x:0,y:1},q6=(H,V,e,t,C)=>[[0,H+C],[V-C,H+C],[t-C,e-C],[0,e-C]],q5=Math.PI/2,Q5=(H,V,e,t,C,r,i)=>Array.from({length:i+1},(L,o)=>{let a=C+(r-C)*o/i;return[H+e*Math.cos(a),V+t*Math.sin(a)]}),K6=H=>(H[0][0]=0,H[H.length-1][0]=0,H);function M4(H,V,e,t,C,r,i){return K6([...Q5(0,e-3.2,t,e-3.2-V,-q5,0,16),...Q5(t+3.2,e-3.2,3.2,3.2,Math.PI,q5,4),[H,e],[H,C],...Q5(i+3.2,C+3.2,3.2,3.2,-q5,-Math.PI,4),...Q5(0,C+3.2,i,r-C-3.2,0,q5,16)])}var _L=(H,V,e,t,C,r)=>K6([...Q5(0,e,H,e-V,-q5,0,14),...Q5(0,C,t,r-C,0,q5,14)]),hH=H=>{let V=C=>+C.toFixed(2),e=H.map(C=>`${V(C[0])} ${V(C[1])}`),t=H.slice(1,-1).reverse().map(C=>`${V(-C[0])} ${V(C[1])}`);return`<path d="M ${e.concat(t).join(" L ")} Z"/>`},s4=(H,V,e,t)=>({cx:H,cy:V,lift:0,rad:e,mat:"body",brush:W5(0,0),sdf:(C,r)=>X3(C,r,e),h:(C,r,i)=>c1(i,1.1,.7)+1.6*(1-(C*C+r*r)/(e*e)),occ:(C,r,i)=>1-.72*w1((i+1)/.8),ink:(C,r,i)=>{let L=K3(C,r+.1*e,.085*e,.42*e,.04*e);return L=Math.min(L,X3(C,r-.3*e,.2*e)),L=Math.min(L,K3(C+.13*e,r-.1*e,.1*e,.085*e,.04*e)),p4(.5-L*i)},pin:t?(C,r,i)=>p4(.5-K3(C,r-.66*e,.15*e,.13*e,.03*e)*i):null}),wL=(H,V,e,t,C)=>({cx:H,cy:V,lift:C,rad:e+t,mat:"trim",brush:U5,sdf:(r,i)=>ZL(r,i,e,t),h:(r,i,L)=>c1(L,t*.5,t*.42)}),kL=H=>{let V=.14*H,e=2.2,t=(C,r)=>ZH(r+e,V-Math.abs(C),6);return{cx:0,cy:0,lift:8,rad:H,mat:"body",brush:U5,sdf:(C,r)=>X3(C,r,H),h:(C,r,i)=>{if(i>=0)return-3*i;let L=Math.abs(C),o=c1(i,1.6,1.4),a=t(C,i);if(a<0){let M=a>-2.6?2.4*(1-Math.sqrt(1-Math.pow(1+a/2.6,2))):0;return o+M-.44*(L-V)}let n=L<V?c1(L-V,V*.8,7.5)*w1(-i/7):0;return o+2.4+n},occ:(C,r,i,L)=>{let o=t(C,i);if(o>=0)return 1;let a=w1(1-(Math.abs(C)-V)/(75*Math.abs(L)+1));return(C*L>0?1-.5*a:1+.3*Math.min(1,Math.abs(L)*3)*a)*(1-.3*Math.exp(o/2))}}},$L=(H,V)=>{let e=o5(q6(-36.5,10.4,36,13.8,2),2),t=o5(q6(-33,7.9,32,11,1.4),1.4);return{cx:H,cy:V,lift:6,rad:39,mat:"trim",brush:U5,sdf:e,h:(C,r,i)=>{if(i>=0)return-3*i;let L=t(C,r);return L>=0?c1(i,1.5,1.3):1.3+yH(L,3.6,7)+(1.3*(1-C*C/121)-.07*C-.03*r)*w1(-L/3.6)}}};function fH(H,V){let e=(o,a,n,M)=>`<g class="key" style="--i:${o}" transform="translate(${a} ${n})">${M}</g>`,t=(o,a,n,M)=>e(a,n,M,`<text>${o}</text>`),C=(o,a="")=>`<path class="rim ${a}" d="${o}"/><path class="core" d="${o}"/>`,r='<path class="wave" d="M -8.4 -4.4 A 6.2 6.2 0 0 0 -8.4 4.4 M -11.6 -6.4 A 9 9 0 0 0 -11.6 6.4 M 8.4 -4.4 A 6.2 6.2 0 0 1 8.4 4.4 M 11.6 -6.4 A 9 9 0 0 1 11.6 6.4"/>',i=C("M -7.2 0 L 0 -6.4 L 7.2 0 M -5.3 -1.5 V 6 H 5.3 V -1.5"),L=`<g class="shackle">${C("M -3.5 -0.4 V -2.6 A 3.5 3.5 0 0 1 3.5 -2.6 V -0.4","state")}</g>${C("M -5.8 -0.4 H 5.8 V 6 H -5.8 Z","state")}`;return`<g class="keys">
        ${[1,2,3,4,5,6,7,8,9].map((o,a)=>t(o,a,(a%3-1)*H,V[Math.floor(a/3)])).join("")}
        ${e(4,0,V[1],r)}
        ${e(9,-H,V[3],i)}
        ${t(0,10,0,V[3])}
        <g class="padlock">${e(11,H,V[3],L)}</g>
      </g>`}var xH={level_lock_pro(H,V){let C={...vH(61.74,84),mat:"body",z:11,brush:W5(0,0),h:(a,n)=>{let M=Math.sqrt(a*a+n*n),s=Math.min(1,(84-M)/(84-61.74));return c1(M-84,3,2.6)+11*Math.sin(s*1.5708)+c1(61.74-M,1.8,1.8)-1.8}},r={...vH(.692*84,61.74+.5),mat:"trim",z:6.3,brush:W5(0,0),h:(a,n,M)=>c1(M,.9,.6)+.45*(Math.sqrt(a*a+n*n)-.692*84)},i={outline:(a,n)=>X3(a,n,84),halo:[108,108],ring:'<circle r="90"/>'};if(V==="exterior"){let a=58.29599999999999,n=.355*84,M=.132*84,s={...F2(0,0,a),mat:"glass",z:5.6,h:(l,p)=>-.5*Math.exp(-Math.pow((p-n)/.4,2)),occ:(l,p)=>1-.6*Math.exp(-Math.pow((p-n)/.32,2)),glare:(l,p)=>{let c=p>n,v=c?(l-.3*a)*.93+(p-.54*a)*.36:(l-.28*a)*.93+(p+a)*.36,A=1-.5*p4((p+a)/(1.9*a));return(c?.065:.13)*A*w1(-v/2.6)}},d={...F2(0,M,.283*84),mat:"gloss",z:7.4,h:(l,p,c)=>c1(c,2.2,1.8)-1.3*w1((-c-2.5)/1)};return{...i,layers:[s,r,d,C],turn:s4(0,M,.238*84,!0),fx:""}}let L={...F2(0,0,.7*84),mat:"body",z:5.6,h:()=>0,occ:()=>.55},o={...F2(0,.668*84,1.5),mat:"gloss",z:5.9,h:(a,n,M)=>c1(M,1.5,.8)};return{...i,layers:[L,o,r,C],turn:kL(.638*84),fx:`<circle class="led-dot" cy="${(.668*84).toFixed(1)}" r="0.75"/>`}},schlage_encode_plus(H,V){let e=H==="camelot";if(V==="interior"){let l=e?M4(52,-100,-86,40.5,80,100,45):null,p=l?o5(l,0):(m,u)=>K3(m,u,52,100,2.4),c=e?o5(K6([[0,17],[52.5,17],...Q5(0,75,41,9.5,0,q5,12)]),0):o5(q6(17,52.5,86,46,2),2),v={box:[-52,-100,52,100],sdf:p,mat:"body",z:10,brush:U5,h:(m,u,g)=>g>=0?-3*g:mH(g,c(m,u),c1(g,1.2,1),5)},A=e?m=>21+11*(1-m*m/2704):()=>21;return{layers:[v,{box:[-52,-100,52,33],sdf:(m,u)=>ZH(p(m,u),u-A(m),.5),mat:"cover",z:11.6,h:(m,u,g)=>c1(g,1.5,1.3)+(e?3.4:1.2)*(1-m*m/2704)}],outline:p,turn:$L(0,21),halo:[82,112],ring:e?hH(M4(58,-106,-92,44,86,106,48.5)):'<rect x="-58" y="-106" width="116" height="212" rx="7"/>',fx:""}}let t=57,C=[-49.8,-31.5,-13.3,4.9],r=57;if(e){let M=M4(t,-96,-75.5,47.5,68.8,96,46),s=o5(M,0),d=o5(_L(43.8,-73.4,-60.8,43.8,12.3,21),2),l=(A,h)=>Math.min(d(A,h)-2.4,d(A,h-5.6)-2),p={box:[-t,-96,t,96],sdf:s,mat:"body",z:8,brush:U5,h:(A,h,m)=>{if(m>=0)return-3*m;let u=Math.min(1,-m/(7.5+8.5*w1((h-52)/34))),g=6*(u+.28*u*(1-u)),b=l(A,h);if(b>=0)return g;let y=Math.max(0,d(A,h));return g-2*(1-y/(y-b))}},c={box:[-46,-76,46,24],sdf:d,mat:"screen",z:8.2,h:(A,h,m)=>c1(m,.8,.4),occ:(A,h,m)=>1-.35*Math.exp(m/1.6)},v={...F2(0,r,12.2),mat:"trim",z:10.6,brush:W5(0,r),h:(A,h,m)=>c1(m,2,1.7)-1.1*w1((-m-2.1)/.9)};return{layers:[p,c,v],outline:s,turn:s4(0,r,9.6),halo:[t+30,110],ring:hH(M4(t+6,-102,-81.5,50.5,74.8,102,49)),fx:fH(29,C)}}let i=95,L=o5([[0,-85.5],[48,-85.5],[48,20.4],[42.5,77.5],[0,77.5]],1.5),o={...W6(0,0,t,i,2.6),mat:"body",z:8,brush:U5,h:(M,s,d)=>d>=0?-3*d:mH(d,L(M,s),c1(d,1.2,1),6)},a={...W6(0,-29.6,45.5,50,2.7),mat:"screen",z:8.3,h:(M,s,d)=>c1(d,.8,.4),occ:(M,s,d)=>1-.3*Math.exp(d/1.6)},n={...F2(0,r,12.5),mat:"gloss",z:9.6,h:(M,s,d)=>c1(d,2,1.6)-1.1*w1((-d-2.2)/.9)};return{layers:[o,a,n],turn:s4(0,r,9.9),halo:[t+30,i+14],ring:`<rect x="${-t-6}" y="${-i-6}" width="${t*2+12}" height="${i*2+12}" rx="7.5"/>`,fx:fH(29,C)}},deadbolt(H,V){let e=H==="square",t=e?64:70,C=e?{...W6(0,0,t,t,13),mat:"body",z:9,brush:U5,h:(L,o,a)=>yH(a,5.5,4.4)+1.5*w1((-a-11)/2.4)}:{...F2(0,0,t),mat:"body",z:9,brush:W5(0,0),h:(L,o,a)=>c1(a,8.5,6.5)+1.8*w1((-a-14)/2.6)+1.2*(1-(L*L+o*o)/(t*t))},r={halo:[t+32,t+32],ring:e?`<rect x="${-t-7}" y="${-t-7}" width="${t*2+14}" height="${t*2+14}" rx="20"/>`:`<circle r="${t+7}"/>`,fx:""};if(V==="exterior"){let L={...F2(0,0,30),mat:"trim",z:13,brush:W5(0,0),h:(o,a,n)=>c1(n,8,5)-1.2*w1((-n-7.4)/1.6)};return{...r,layers:[C,L],turn:s4(0,0,19)}}let i={...F2(0,0,20),mat:"trim",z:11.2,brush:W5(0,0),h:(L,o,a)=>c1(a,3.4,2.4)};return{...r,layers:[C,i],turn:wL(0,0,22,11,9)}}},gH=new Map;function TH(H,V,e){let t=`${H}|${V}|${e}`,C=gH.get(t);return C||(C=(xH[H]||xH.deadbolt)(V,e),gH.set(t,C)),C}var k0=new Map;function PH(H,V){let e=k0.get(H);return e?k0.delete(H):e=V(),k0.set(H,e),k0.size>16&&k0.delete(k0.keys().next().value),e}var Y3=[],h4=0;function f4(H){Y3.includes(H)||Y3.push(H),h4||(h4=requestAnimationFrame(RH))}function RH(){h4=0;let H=performance.now();for(;Y3.length&&performance.now()-H<8;)Y3.shift().renderArt();Y3.length&&(h4=requestAnimationFrame(RH))}var $0=Math.PI/180,BH={unlocked:0,locked:90*$0,locking:62*$0,unlocking:28*$0,jammed:44*$0,open:-22*$0,opening:-22*$0,unknown:0};function FH(H,V){let e=t=>`${(t/J1*100).toFixed(1)}%`;return`<div class="art" style="--dlc-halo:${e(H.halo[0])} ${e(H.halo[1])}">
      <div class="halo"></div>
      <div class="shake">
        <canvas class="lock"></canvas>
        <svg class="fx" viewBox="${-C1} ${-C1} ${J1} ${J1}" aria-hidden="true" focusable="false">
          ${H.fx}
          ${V?`<g class="ring">${H.ring}</g>`:""}
          <g class="burst">${H.ring}</g>
        </svg>
      </div>
    </div>`}var DH={lock:"locked",unlock:"unlocked",open:"open"},OL={lock:"locking",unlock:"unlocking",open:"opening"};function Y6(H,V){return(e,t,C,r)=>{let i=String(r.entity_id??"");return t==="lock"&&i===H&&DH[C]?(V.transitional&&setTimeout(()=>e.set(i,OL[C]),250),setTimeout(()=>{let L=V.by?.(C);e.set(i,DH[C],L===void 0?void 0:{changed_by:L})},V.delay),!0):t==="switch"?(e.set(i,C==="turn_on"?"on":C==="turn_off"||e.get(i)?.state==="on"?"off":"on"),!0):t==="select"&&C==="select_option"?(e.set(i,String(r.option??"")),!0):!1}}function TL(){let H="demo_level_lock",V="lock.front_door";return{platform:"matter",device:K(H,"Level Home Inc.","Level Lock Pro","Front Door",{sw_version:"1.6.0",area_id:"entry"}),entities:[{entity_id:V,state:"locked",attributes:{friendly_name:"Front Door",supported_features:0}},{entity_id:"sensor.front_door_battery",state:"86",attributes:{friendly_name:"Front Door Battery",device_class:"battery",unit_of_measurement:"%",state_class:"measurement"},reg:{entity_category:"diagnostic"}},{entity_id:"sensor.front_door_battery_voltage",state:"3.06",attributes:{friendly_name:"Front Door Battery voltage",device_class:"voltage",unit_of_measurement:"V",state_class:"measurement"},reg:{entity_category:"diagnostic",translation_key:"battery_voltage"}}],service:Y6(V,{transitional:!0,delay:1600})}}function PL(){let H="demo_schlage_lock",V="lock.back_door",e="back_door";return{platform:"schlage",device:K(H,"Schlage","BE499WB","Back Door",{sw_version:"10.00.00264744",area_id:"kitchen"}),entities:[{entity_id:V,state:"unlocked",attributes:{friendly_name:"Back Door",supported_features:0,changed_by:"keypad - Guest"}},{entity_id:`sensor.${e}_battery`,state:"34",attributes:{friendly_name:"Back Door Battery",device_class:"battery",unit_of_measurement:"%",state_class:"measurement"},reg:{entity_category:"diagnostic"}},{entity_id:`binary_sensor.${e}_keypad_disabled`,state:"off",attributes:{friendly_name:"Back Door Keypad disabled",device_class:"problem"},reg:{entity_category:"diagnostic",translation_key:"keypad_disabled"}},{entity_id:`switch.${e}_beeper`,state:"on",attributes:{friendly_name:"Back Door Keypress Beep",device_class:"switch"},reg:{entity_category:"config",translation_key:"beeper"}},{entity_id:`switch.${e}_1_touch_locking`,state:"on",attributes:{friendly_name:"Back Door 1-Touch Locking",device_class:"switch"},reg:{entity_category:"config",translation_key:"lock_and_leave"}},{entity_id:`select.${e}_auto_lock_time`,state:"0",attributes:{friendly_name:"Back Door Auto-lock time",options:["0","15","30","60","120","240","300"]},reg:{entity_category:"config",translation_key:"auto_lock_time"}}],service:Y6(V,{transitional:!1,delay:2600,by:()=>"mobile device - Guest"})}}function RL(){let H="demo_zwave_deadbolt",V="lock.side_door";return{platform:"zwave_js",device:K(H,"Yale","Assure Lock SL, Touchscreen Deadbolt","Side Door",{model_id:"YRD256",sw_version:"1.2",area_id:"mudroom"}),entities:[{entity_id:V,state:"locked",attributes:{friendly_name:"Side Door",supported_features:0}},{entity_id:"sensor.side_door_battery_level",state:"58",attributes:{friendly_name:"Side Door Battery level",device_class:"battery",unit_of_measurement:"%",state_class:"measurement"},reg:{entity_category:"diagnostic"}}],service:Y6(V,{transitional:!1,delay:1200})}}function EH(H){return H==="schlage"?PL():H==="deadbolt"?RL():TL()}function IH(H){return H.entities.find(V=>V.entity_id.startsWith("lock."))?.entity_id??"lock.front_door"}var BL="door-lock-card-editor",NH={locked:{pose:"locked",tone:"locked",label:"Locked"},unlocked:{pose:"unlocked",tone:"unlocked",label:"Unlocked"},locking:{pose:"locking",tone:"pending",label:"Locking\u2026",pending:!0},unlocking:{pose:"unlocking",tone:"pending",label:"Unlocking\u2026",pending:!0},opening:{pose:"opening",tone:"pending",label:"Opening\u2026",pending:!0},open:{pose:"open",tone:"unlocked",label:"Open"},jammed:{pose:"jammed",tone:"jammed",label:"Jammed"},unavailable:{pose:"unknown",tone:"unavailable",label:"Unavailable"},unknown:{pose:"unknown",tone:"unavailable",label:"Unknown"}},GH={locked:["locked"],unlocked:["unlocked"],locking:["locking","locked"],unlocking:["unlocking","unlocked"],opening:["opening","open","unlocking","unlocked"],open:["open","unlocked"],jammed:["jammed","unlocked","locked"],unavailable:["unavailable","unknown","locked","unlocked"],unknown:["unknown","unavailable","locked","unlocked"]},X6=["locked","unlocked","locking","unlocking","jammed","open","opening","unavailable"],Z4={vertical:190,horizontal:150,compact:60},FL=1,v2={layout:"vertical",show_name:!0,show_status:!0,show_battery:!0,show_last_changed:!0,last_changed_format:"relative",show_changed_by:!0,show_buttons:!1,show_indicator:!0,confirm:"none",animation_duration:700,battery_low_threshold:20,image_transition:"fade",image_fit:"contain"},R0=H=>Array.isArray(H)&&H.length>=3?`rgb(${H.slice(0,3).map(Number).join(", ")})`:typeof H=="string"&&H.trim()?H.trim():null,P0=(H,V,e)=>{H.dispatchEvent(new CustomEvent(V,{detail:e,bubbles:!0,composed:!0}))},DL=H=>/\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(H||""),EL=(H,V,e)=>{try{return H?.localize?.(V)||e}catch{return e}},o2={locked:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 10.5V8a4.5 4.5 0 0 1 9 0v2.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="currentColor"/></svg>',unlocked:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 10.5V8a4.5 4.5 0 0 1 8.7-1.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="currentColor"/></svg>',open:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V4.5A1.5 1.5 0 0 1 6.5 3H15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M9 4.2 17.6 2.6A1 1 0 0 1 18.8 3.6V20.4a1 1 0 0 1-1.2 1L9 19.8Z" fill="currentColor"/><path d="M3 21h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',clock:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',alert:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2.5 20h19Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 9.5v5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="17.3" r="1.1" fill="currentColor"/></svg>',battery:'<svg class="batt-icon" viewBox="0 0 26 12" aria-hidden="true"><rect x="0.8" y="0.8" width="21.4" height="10.4" rx="2.6" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="23.2" y="3.6" width="2.2" height="4.8" rx="1" fill="currentColor"/><rect class="batt-fill" x="2.9" y="2.9" width="17.2" height="6.2" rx="1.2" fill="currentColor"/></svg>'},zH=typeof window<"u"&&window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)"):{matches:!1};function x4(H,V){try{let e=V?H?.entities?.[V]:void 0,t=e?.device_id?H?.devices?.[e.device_id]:void 0,C=[t?.manufacturer,t?.model,t?.name,e?.platform].filter(Boolean).join(" ").toLowerCase();if(/\blevel\b/.test(C))return"level_lock_pro";if(/schlage|allegion|encode/.test(C))return"schlage_encode_plus"}catch{}return"deadbolt"}function J6(H,V){if(!(!H?.entities||!V)){for(let e of Object.values(H.entities))if(e.device_id===V&&e.entity_id.startsWith("lock.")&&H.states[e.entity_id])return e.entity_id}}var IL=H=>{let V=K5(H);return V==="schlage_encode_plus"?"schlage":V==="deadbolt"?"deadbolt":"level"},WH=`
    :host {
      display: block;
      --dlc-locked: var(--state-lock-locked-color, var(--success-color, #43a047));
      --dlc-unlocked: var(--state-lock-unlocked-color, var(--error-color, #db4437));
      --dlc-jammed: var(--state-lock-jammed-color, var(--error-color, #db4437));
      --dlc-pending: var(--state-lock-pending-color, var(--warning-color, #ffa600));
      --dlc-unavailable: var(--state-unavailable-color, var(--disabled-text-color, #9e9e9e));
      --dlc-duration: 700ms;
      --dlc-ease: cubic-bezier(.65, 0, .35, 1);
      --dlc-text: var(--primary-text-color, #212121);
    }
    ha-card {
      height: 100%;
      box-sizing: border-box;
      padding: 16px;
      display: grid;
      gap: 10px 14px;
      overflow: hidden;
      position: relative;
      color: var(--dlc-text);
    }
    .tone-locked { --dlc-state: var(--dlc-locked); }
    .tone-unlocked { --dlc-state: var(--dlc-unlocked); }
    .tone-jammed { --dlc-state: var(--dlc-jammed); }
    .tone-pending { --dlc-state: var(--dlc-pending); }
    .tone-unavailable { --dlc-state: var(--dlc-unavailable); }

    /* ---------- layouts ---------- */
    .layout-vertical {
      grid-template-columns: minmax(0, 1fr);
      grid-template-areas: "header" "stage" "info" "actions";
    }
    .layout-horizontal {
      grid-template-columns: auto minmax(0, 1fr);
      grid-template-rows: auto 1fr auto;
      grid-template-areas: "stage header" "stage info" "stage actions";
      align-items: center;
    }
    .header {
      grid-area: header;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 6px 10px;
      min-width: 0;
    }
    .layout-horizontal .header { align-self: end; }
    .layout-compact .header { display: contents; }
    .layout-compact {
      grid-template-columns: auto minmax(0, 1fr) auto;
      grid-template-areas: "stage name battery" "stage info battery";
      padding: 10px 14px 10px 10px;
      gap: 0 12px;
      align-items: center;
    }
    .layout-compact.has-actions { grid-template-areas: "stage name battery" "stage info battery" "actions actions actions"; row-gap: 0; }
    .layout-compact.has-actions .actions { margin-top: 10px; }

    .name {
      grid-area: name;
      flex: 1 1 7em;
      min-width: 0;
      font-size: 1.1rem;
      font-weight: 500;
      line-height: 1.3;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .layout-horizontal .name {
      white-space: normal;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow-wrap: anywhere;
    }
    .layout-compact .name { font-size: 1rem; align-self: end; }

    .battery {
      grid-area: battery;
      justify-self: end;
      align-self: center;
      flex: none;
      margin-inline-start: auto;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font: inherit;
      font-size: .85rem;
      font-variant-numeric: tabular-nums;
      color: var(--secondary-text-color, #727272);
      background: color-mix(in srgb, currentColor 11%, transparent);
      border: none;
      border-radius: 999px;
      padding: 4px 10px 4px 8px;
      cursor: pointer;
      white-space: nowrap;
    }
    .battery.warn { color: var(--warning-color, #ffa600); }
    .battery.low { color: var(--error-color, #db4437); }
    .batt-icon { width: 22px; height: 11px; display: block; }
    .batt-fill { transition: width .4s ease; }

    /* ---------- stage ---------- */
    .stage {
      grid-area: stage;
      position: relative;
      height: var(--dlc-art-size, 190px);
      min-width: 0;
      border-radius: 14px;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      outline: none;
      user-select: none;
      -webkit-user-select: none;
      -webkit-tap-highlight-color: transparent;
      touch-action: manipulation;
    }
    .layout-horizontal .stage { align-self: stretch; height: auto; min-height: var(--dlc-art-size, 150px); }
    .layout-horizontal .stage .art { height: var(--dlc-art-size, 150px); }
    .layout-horizontal .stage.has-images { width: var(--dlc-art-size, 150px); }
    .layout-compact .stage { height: var(--dlc-art-size, 60px); width: var(--dlc-art-size, 60px); border-radius: 10px; }
    .stage.no-tap { cursor: default; }
    .stage:focus-visible { box-shadow: 0 0 0 2px var(--primary-color, #03a9f4) inset; }
    .art { position: relative; flex: none; height: 100%; aspect-ratio: 1 / 1; }
    .shake { position: absolute; inset: 0; transition: transform .16s ease-out; }
    .pressed .shake { transform: scale(.972); }
    .shake.thunk { animation: dlc-thunk .26s ease-out; }
    .lock, .fx { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
    .lock { opacity: 0; transition: opacity .3s ease; }
    .lock.ready { opacity: 1; }
    .fx { overflow: visible; pointer-events: none; }
    .fx text { font-family: var(--ha-font-family-body, Roboto, system-ui, sans-serif); }

    .hint {
      position: absolute;
      left: 50%;
      bottom: 10px;
      transform: translate(-50%, 6px);
      padding: 5px 12px;
      border-radius: 999px;
      font-size: .8rem;
      font-weight: 500;
      white-space: nowrap;
      color: #fff;
      background: color-mix(in srgb, var(--dlc-unlocked) 88%, black);
      box-shadow: 0 2px 8px rgba(0,0,0,.25);
      opacity: 0;
      pointer-events: none;
      transition: opacity .2s ease, transform .2s ease;
    }
    .hint.lock { background: color-mix(in srgb, var(--dlc-locked) 88%, black); }
    .armed-stage .hint { opacity: 1; transform: translate(-50%, 0); }
    .layout-compact .hint { display: none; }

    /* ---------- lock art ---------- */
    /* The glow the status light throws on the wall behind the lock. */
    .halo {
      position: absolute;
      inset: 0;
      background-color: var(--dlc-state);
      -webkit-mask-image: radial-gradient(ellipse var(--dlc-halo, 50% 50%) at center, #000 0%, rgba(0, 0, 0, .5) 48%, transparent 100%);
      mask-image: radial-gradient(ellipse var(--dlc-halo, 50% 50%) at center, #000 0%, rgba(0, 0, 0, .5) 48%, transparent 100%);
      opacity: .24;
      transition: background-color var(--dlc-duration) ease, opacity .5s ease;
    }
    .pose-unknown .halo { opacity: .08; }
    .ring {
      fill: none;
      stroke: var(--dlc-state);
      stroke-width: 1.3;
      opacity: .9;
      filter: drop-shadow(0 0 1.6px var(--dlc-state));
      transition: stroke var(--dlc-duration) ease, filter var(--dlc-duration) ease, opacity .4s ease;
    }
    .pose-unknown .ring { opacity: .35; }
    .burst {
      fill: none;
      stroke: var(--dlc-state);
      stroke-width: 3;
      opacity: 0;
      transform-box: fill-box;
      transform-origin: center;
      pointer-events: none;
    }
    .burst.go { animation: dlc-burst .8s ease-out; }

    /* Lit parts: the touchscreen legend and the small status light. */
    .led-dot { fill: var(--dlc-state); filter: drop-shadow(0 0 1.4px var(--dlc-state)); transition: fill var(--dlc-duration) ease, filter var(--dlc-duration) ease; }

    /* The legend is drawn the way it is printed: light outlines on dark glass. */
    .keys { --dlc-legend: #ece6d6; --dlc-glass: #1e1f22; filter: drop-shadow(0 0 .7px rgba(255, 238, 200, .35)); }
    .key { opacity: .84; transition: opacity .35s ease; }
    .key text {
      fill: var(--dlc-glass);
      stroke: var(--dlc-legend);
      stroke-width: .62;
      stroke-linejoin: round;
      font-size: 16.5px;
      font-weight: 600;
      text-anchor: middle;
      dominant-baseline: central;
    }
    .key path { fill: none; stroke-linecap: round; stroke-linejoin: round; }
    .key .rim { stroke: var(--dlc-legend); stroke-width: 2.7; }
    .key .core { stroke: var(--dlc-glass); stroke-width: 1.5; }
    .key .wave { stroke: var(--dlc-legend); stroke-width: .62; }
    /* The lock key carries the state colour, and its shackle lifts when unlocked. */
    .key .state { stroke: color-mix(in srgb, var(--dlc-state) 62%, #ece6d6); transition: stroke var(--dlc-duration) ease; }
    .shackle { transition: transform var(--dlc-duration) var(--dlc-ease); }
    .pose-unlocked .shackle, .pose-open .shackle, .pose-unlocking .shackle, .pose-opening .shackle { transform: translate(1.6px, -2.6px) rotate(24deg); }
    /* Like the real keypad, it wakes when you reach for it. */
    .stage:hover .key, .pressed .key { opacity: 1; }
    .keys.flash .key { animation: dlc-keyflash 2.2s ease-out both; animation-delay: calc(var(--i) * 40ms); }
    .pending .key { animation: dlc-keypulse 1.3s ease-in-out infinite; animation-delay: calc(var(--i) * 80ms); }
    .pose-jammed .padlock .key { animation: dlc-blink 1s step-end infinite; }

    .pending .halo { animation: dlc-halo 1.2s ease-in-out infinite; }
    .pending .ring { stroke-dasharray: 12 9; animation: dlc-march .8s linear infinite; }
    .pose-jammed .shake { animation: dlc-shake .42s ease-in-out 3; }
    .pose-jammed .ring { animation: dlc-blink 1s step-end infinite; }

    .pose-unknown .art, .pose-unknown .images { filter: grayscale(1); opacity: .55; }
    .art, .images { transition: filter .5s ease, opacity .5s ease; }

    /* ---------- custom images ---------- */
    .images { position: relative; width: 100%; height: 100%; }
    .layer {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: var(--dlc-image-fit, contain);
      transition: opacity var(--dlc-duration) ease, transform var(--dlc-duration) var(--dlc-ease);
      will-change: opacity, transform;
    }
    .t-fade .layer.enter, .t-fade .layer.leave { opacity: 0; }
    .t-slide .layer.enter { opacity: 0; transform: translateX(35%); }
    .t-slide .layer.leave { opacity: 0; transform: translateX(-35%); }
    .t-zoom .layer.enter { opacity: 0; transform: scale(.82); }
    .t-zoom .layer.leave { opacity: 0; transform: scale(1.12); }
    .t-flip .layer { backface-visibility: hidden; }
    .t-flip .layer.enter { transform: perspective(700px) rotateY(90deg); opacity: 0; }
    .t-flip .layer:not(.enter):not(.leave) { transition-delay: calc(var(--dlc-duration) / 2); }
    .t-flip .layer.leave { transform: perspective(700px) rotateY(-90deg); opacity: 0; transition-duration: calc(var(--dlc-duration) / 2); }
    .t-none .layer { transition: none; }
    .pending .images.pulse .layer:last-child { animation: dlc-imgpulse 1.2s ease-in-out infinite; }
    .pose-jammed .images { animation: dlc-shake .42s ease-in-out 3; }

    /* ---------- info ---------- */
    .info {
      grid-area: info;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2px;
      text-align: center;
      min-width: 0;
    }
    .layout-horizontal .info { align-items: flex-start; text-align: start; align-self: center; }
    .layout-compact .info { flex-direction: row; flex-wrap: wrap; align-items: baseline; column-gap: 10px; row-gap: 0; text-align: start; align-self: start; }
    .status {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 1.3rem;
      font-weight: 600;
      line-height: 1.35;
      color: var(--dlc-state);
      transition: color var(--dlc-duration) ease;
    }
    .layout-compact .status { font-size: .95rem; gap: 6px; }
    .status svg { width: 1.05em; height: 1.05em; flex: none; }
    .changed, .error {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font-size: .85rem;
      line-height: 1.4;
      color: var(--secondary-text-color, #727272);
      min-width: 0;
    }
    .changed span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .changed svg, .error svg { width: 14px; height: 14px; flex: none; }
    .error { color: var(--error-color, #db4437); }
    [hidden] { display: none !important; }

    .actions { grid-area: actions; display: flex; gap: 8px; justify-content: center; }
    .layout-horizontal .actions { justify-content: flex-start; align-self: start; }
    .btn {
      flex: 1 1 0;
      max-width: 150px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      font: inherit;
      font-size: .9rem;
      font-weight: 500;
      color: var(--dlc-text);
      background: color-mix(in srgb, var(--dlc-text) 7%, transparent);
      border: 1px solid transparent;
      border-radius: 12px;
      padding: 9px 12px;
      cursor: pointer;
      transition: background .25s ease, color .25s ease, border-color .25s ease;
      -webkit-tap-highlight-color: transparent;
    }
    .btn svg { width: 18px; height: 18px; }
    .btn:hover { background: color-mix(in srgb, var(--dlc-text) 12%, transparent); }
    .btn:focus-visible { outline: 2px solid var(--primary-color, #03a9f4); outline-offset: 1px; }
    .btn[data-service="lock"].active { color: var(--dlc-locked); background: color-mix(in srgb, var(--dlc-locked) 15%, transparent); }
    .btn[data-service="unlock"].active, .btn[data-service="open"].active { color: var(--dlc-unlocked); background: color-mix(in srgb, var(--dlc-unlocked) 15%, transparent); }
    .btn.armed { border-color: currentColor; color: var(--dlc-unlocked); animation: dlc-armed 1s ease-in-out infinite; }
    .btn[data-service="lock"].armed { color: var(--dlc-locked); }
    .btn:disabled { opacity: .45; cursor: default; }

    .warning { padding: 16px; color: var(--error-color, #db4437); display: flex; gap: 8px; align-items: center; }
    .warning svg { width: 20px; height: 20px; flex: none; }

    .no-anim, .no-anim * { transition: none !important; animation: none !important; }
    /* animations: false: a still picture, nothing pulses, marches or shakes. */
    .still .halo, .still .ring, .still .key, .still .shake, .still .images, .still .layer, .still .btn, .still .burst { animation: none !important; }

    @keyframes dlc-burst { 0% { opacity: .85; transform: scale(1); } 100% { opacity: 0; transform: scale(1.14); } }
    @keyframes dlc-thunk { 0% { transform: scale(1); } 28% { transform: scale(.984) translateY(.7px); } 100% { transform: scale(1); } }
    @keyframes dlc-keyflash { 0% { opacity: .84; } 8% { opacity: .25; } 22% { opacity: 1; } 70% { opacity: 1; } 100% { opacity: .84; } }
    @keyframes dlc-keypulse { 0%, 100% { opacity: .3; } 50% { opacity: 1; } }
    @keyframes dlc-halo { 0%, 100% { opacity: .18; } 50% { opacity: .45; } }
    @keyframes dlc-march { to { stroke-dashoffset: -21; } }
    @keyframes dlc-shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-3.5px); } 75% { transform: translateX(3.5px); } }
    @keyframes dlc-blink { 0%, 100% { opacity: .9; } 50% { opacity: .25; } }
    @keyframes dlc-imgpulse { 0%, 100% { opacity: 1; } 50% { opacity: .55; } }
    @keyframes dlc-armed { 0%, 100% { border-color: currentColor; } 50% { border-color: transparent; } }

    @media (prefers-reduced-motion: reduce) {
      .pending .halo, .pending .ring, .pending .key, .pose-jammed .shake, .pose-jammed .images,
      .pose-jammed .ring, .pose-jammed .padlock .key, .shake.thunk, .btn.armed,
      .pending .images.pulse .layer:last-child { animation: none; }
    }
  `,g4=class extends HTMLElement{constructor(){super();this._entity="";this._demoLock="";this._pending=null;this._armed=null;this._error=null;this._displayState=null;this._sig=null;this._buildKey=null;this._quiet=!1;this._held=!1;this._batCache=null;this._imgLayer=null;this._imgSrc=null;this._turn={angle:0,vel:0,target:0,pending:!1,still:!1,wobble:0,cheer:0,rate:8,last:0};this._torch={x:0,y:0,k:0,goalX:0,goalY:0,goal:0};this._sweep=0;this._model=null;this._base=null;this._baseKey=null;this._ctx=null;this._lit=!1;this._raf=0;this._onResize=()=>{this._el?.canvas&&f4(this)};this._frame=e=>{if(this._raf=0,!this._el||!this._model)return;let t=this._turn,C=this._torch,r=t.last?Math.min(.05,(e-t.last)/1e3):.016;t.last=e;let i=!1,L=t.rate,o=Math.ceil(r/.004),a=r/o;for(let d=0;d<o;d++)t.vel+=(-L*L*(t.angle-t.target)-2*.74*L*t.vel)*a,t.angle+=t.vel*a;let n=Math.abs(t.angle-t.target);if(n<.002&&Math.abs(t.vel)<.03?(t.angle=t.target,t.vel=0):i=!0,t.cheer&&n<.07){let d=t.cheer;t.cheer=0,this._arrive(d)}let M=zH.matches||t.still;t.wobble=t.pending&&!M?Math.min(1,t.wobble+r*2.5):Math.max(0,t.wobble-r*5),t.wobble>0&&(i=!0);let s=t.angle+Math.sin(e/150)*.055*t.wobble;if(this._sweep){let d=(e-this._sweep)/650;d>=1||C.goal>0?(this._sweep=0,C.goal||(C.k=0)):d>=0&&(C.x=-100+200*d,C.y=-55+50*d,C.k=Math.sin(Math.PI*d)*.8),i=!0}else{let d=1-Math.exp(-r*14);C.x+=(C.goalX-C.x)*d,C.y+=(C.goalY-C.y)*d,C.k+=(C.goal-C.k)*(1-Math.exp(-r*9)),Math.abs(C.goal-C.k)<.004?C.k=C.goal:i=!0,C.k>0&&Math.abs(C.goalX-C.x)+Math.abs(C.goalY-C.y)>.3&&(i=!0)}this._paint(s),i&&(this._raf=requestAnimationFrame(this._frame))};this.attachShadow({mode:"open"})}static getConfigElement(){return document.createElement(BL)}static getStubConfig(e){let t=Object.keys(e?.states??{}).filter(C=>C.startsWith("lock."));return t.length?{entity:t[0],lock_type:x4(e,t[0])}:{demo:!0}}setConfig(e){if(!e||typeof e!="object")throw new Error("Invalid configuration");if(!e.entity&&!e.device&&!e.demo)throw new Error("Please set a lock entity, e.g. entity: lock.front_door");if(e.entity&&String(e.entity).split(".")[0]!=="lock")throw new Error(`"${e.entity}" is not a lock entity (expected lock.*)`);if(e.lock_type&&!K5(e.lock_type))throw new Error(`Unknown lock_type "${e.lock_type}". Use one of: ${Object.keys(u2).join(", ")}`);let t=this._config;t&&(t.entity!==e.entity||t.device!==e.device||!!t.demo!=!!e.demo)&&(this._pending=null,this._displayState=null),this._config={...e},this._buildKey=null,this._sig=null,this._batCache=null,this._setupDemo(),this._render()}set hass(e){this._liveHass=e,!this._demo&&(this._hass=e,this._render())}get hass(){return this._liveHass}connectedCallback(){this._timer=setInterval(()=>this._updateChanged(),3e4),window.addEventListener("resize",this._onResize),this._demo&&!this._demoUnsub&&this._subscribeDemo(),this._sig=null,this._render(),this._watchArt(),this._model&&this._wake()}disconnectedCallback(){clearInterval(this._timer),clearTimeout(this._pendingTimer),clearTimeout(this._armTimer),clearTimeout(this._errorTimer),clearTimeout(this._holdTimer),clearTimeout(this._dblTimer),window.removeEventListener("resize",this._onResize),this._resizeObserver?.disconnect(),cancelAnimationFrame(this._raf),this._raf=0,this._demoUnsub?.(),this._demoUnsub=void 0}getCardSize(){let e=this._config?this._resolve():null;return e?e.layout==="compact"?e.showButtons?2:1:e.layout==="horizontal"?Math.max(3,Math.ceil(e.artSize/50)):2+Math.ceil(e.artSize/50)+(e.showButtons?1:0):5}getGridOptions(){let e=this._config?.layout||v2.layout;return e==="compact"?{columns:6,min_columns:4,rows:"auto"}:e==="horizontal"?{columns:12,min_columns:6,rows:"auto"}:{columns:6,min_columns:4,rows:"auto"}}_setupDemo(){let e=!!this._config?.demo,t=IL(this._config?.lock_type);if(e&&this._demo&&this._demoKind===t)return;if(this._demoUnsub?.(),this._demoUnsub=void 0,this._demo=void 0,!e){this._hass=this._liveHass;return}let C=EH(t);this._demo=new H0().add(C),this._demoKind=t,this._demoLock=IH(C),this._hass=this._demo.snapshot(),this.isConnected&&this._subscribeDemo()}_subscribeDemo(){let e=this._demo;e&&(this._demoUnsub=e.subscribe(t=>{this._demo===e&&(this._hass=t,this._render())}))}_entityId(){let e=this._config;return e?this._demo?this._demoLock:e.entity?e.entity:J6(this._hass,e.device)??"":""}_resolve(){let e=this._config,t=p=>e[p]!==void 0&&e[p]!==null&&e[p]!==""?e[p]:v2[p],C=K5(e.lock_type)||x4(this._hass,this._entity||this._entityId()),r=u2[C],i=e.lock_style&&r.styles[e.lock_style]?e.lock_style:Object.keys(r.styles)[0],L=e.view==="exterior"||e.view==="interior"?e.view:r.view,o=e.layout==="vertical"||e.layout==="horizontal"||e.layout==="compact"?e.layout:v2.layout,a=R0(e.color),n=e.finish||(a?"custom":r.finish);n!=="custom"&&!j5[n]&&(n=r.finish);let M=e.images&&typeof e.images=="object"?e.images:{},s=X6.some(p=>typeof M[p]=="string"&&M[p].trim()),d=Number(e.art_size)>0?Number(e.art_size):Z4[o],l=e.animations===!1;return{type:C,style:i,view:L,layout:o,finish:n,customColor:a,images:M,hasImages:s,artSize:d,showIndicator:!!t("show_indicator"),showName:!!t("show_name"),showStatus:!!t("show_status"),showBattery:!!t("show_battery"),showChanged:!!t("show_last_changed"),showChangedBy:!!t("show_changed_by"),showButtons:!!t("show_buttons"),changedFormat:e.last_changed_format==="absolute"||e.last_changed_format==="both"?e.last_changed_format:"relative",confirm:e.confirm===!0?"unlock":["none","unlock","lock","both"].includes(e.confirm)?e.confirm:v2.confirm,duration:l?0:Math.max(0,Number(t("animation_duration"))||0),lowBattery:Number(t("battery_low_threshold"))||20,transition:["fade","slide","zoom","flip","none"].includes(e.image_transition)?e.image_transition:v2.image_transition,imageFit:["contain","cover","fill","scale-down"].includes(e.image_fit)?e.image_fit:v2.image_fit,still:l}}_finish(e){if(e.finish==="custom"&&e.customColor){let C=this._resolveColor(e.customColor);if(C)return{key:`rgb${C.join(",")}`,spec:bH(C)}}let t=j5[e.finish]?e.finish:u2[e.type].finish;return{key:t,spec:j5[t]}}_resolveColor(e){try{let t=document.createElement("span");if(t.style.color=e,!t.style.color)return null;this.shadowRoot.appendChild(t);let C=getComputedStyle(t).color||e;t.remove();let r=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});return r?(r.fillStyle="#000",r.fillStyle=C,r.fillRect(0,0,1,1),[...r.getImageData(0,0,1,1).data.slice(0,3)]):null}catch{return null}}_render(){if(!this._config||!this._hass)return;let e=this._entityId();e!==this._entity&&(this._entity=e,this._batCache=null,this._sig=null);let t=e?this._hass.states[e]:void 0;if(!t){this._renderWarning(e?`Entity not available: ${e}`:"No lock found on this device. Set entity: lock.\u2026 instead.");return}let C=this._resolve(),r=JSON.stringify([C,this._config.name]);r!==this._buildKey&&(this._build(C),this._buildKey=r,this._r=C),this._update(t)}_renderWarning(e){this._buildKey=null,this._sig=null,this._el=void 0,this._model=null;let t=this.shadowRoot;t.innerHTML=`<style>${WH}</style><ha-card><div class="warning">${o2.alert}<span></span></div></ha-card>`,t.querySelector(".warning span").textContent=e}_build(e){let t=this.shadowRoot;this._model=e.hasImages?null:TH(e.type,e.style,e.view);let C=this._model?FH(this._model,e.showIndicator):`<div class="images t-${e.transition}"></div>`;t.innerHTML=`<style>${WH}</style>
        <ha-card class="layout-${e.layout}${e.showButtons?" has-actions":""}${e.still?" still":""} no-anim">
          <div class="header"${e.showName?"":" hidden"}>
            <div class="name"${e.showName?"":" hidden"}></div>
            <button class="battery" type="button" hidden>${o2.battery}<span class="batt-text"></span></button>
          </div>
          <div class="stage${e.hasImages?" has-images":""}" role="button" tabindex="0">${C}<div class="hint"></div></div>
          <div class="info">
            <div class="status"${e.showStatus?"":" hidden"}><span class="status-icon"></span><span class="status-text"></span></div>
            <div class="changed" hidden>${o2.clock}<span class="changed-text"></span></div>
            <div class="error" hidden>${o2.alert}<span class="error-text"></span></div>
          </div>
          <div class="actions"${e.showButtons?"":" hidden"}>
            <button class="btn" type="button" data-service="lock">${o2.locked}<span></span></button>
            <button class="btn" type="button" data-service="unlock">${o2.unlocked}<span></span></button>
            <button class="btn" type="button" data-service="open" hidden>${o2.open}<span></span></button>
          </div>
        </ha-card>`;let r=a=>t.querySelector(a);this._el={card:r("ha-card"),header:r(".header"),name:r(".name"),battery:r(".battery"),battText:r(".batt-text"),battFill:r(".batt-fill"),stage:r(".stage"),images:r(".images"),art:r(".art"),shake:r(".shake"),canvas:r(".lock"),hint:r(".hint"),status:r(".status"),statusIcon:r(".status-icon"),statusText:r(".status-text"),changed:r(".changed"),changedText:r(".changed-text"),error:r(".error"),errorText:r(".error-text"),keys:r(".keys"),burst:r(".burst"),buttons:[...t.querySelectorAll(".btn")]},this._imgLayer=null,this._imgSrc=null,this._displayState=null,this._sig=null,this._base=null,this._baseKey=null,this._ctx=null,this._torch.k=this._torch.goal=0,this._sweep=0,this._turn.cheer=0;let i=this.style,L=this._config;L.animation_duration!==void 0&&L.animation_duration!==""||e.still?i.setProperty("--dlc-duration",`${e.duration}ms`):i.removeProperty("--dlc-duration"),i.setProperty("--dlc-art-size",`${e.artSize}px`),i.setProperty("--dlc-image-fit",e.imageFit);let o={locked_color:"--dlc-locked",unlocked_color:"--dlc-unlocked",jammed_color:"--dlc-jammed",pending_color:"--dlc-pending",unavailable_color:"--dlc-unavailable"};for(let[a,n]of Object.entries(o)){let M=R0(L[a]);M?i.setProperty(n,M):i.removeProperty(n)}this._bindEvents(),this._watchArt(),requestAnimationFrame(()=>requestAnimationFrame(()=>this._el?.card.classList.remove("no-anim")))}_watchArt(){this._resizeObserver?.disconnect();let e=this._el?.art;!e||!this.isConnected||(window.ResizeObserver&&(this._resizeObserver=new ResizeObserver(()=>f4(this)),this._resizeObserver.observe(e)),f4(this))}renderArt(){let e=this._el,t=this._r;if(!e||!e.canvas||!e.art||!t||!this._model||!this.isConnected)return;let C=e.art.clientHeight;if(!C)return;let r=Math.max(48,Math.min(640,Math.round(C*Math.min(window.devicePixelRatio||1,2.5)))),i=this._finish(t),L=[t.type,t.style,t.view,i.key,r].join("|");if(L===this._baseKey)return;this._baseKey=L;let o=SH(i.spec),a=this._model;this._mats=o,this._base=PH(L,()=>$H(a,o,r)),e.canvas.width=e.canvas.height=r,this._ctx=e.canvas.getContext("2d"),this._ctx&&(this._img=this._ctx.createImageData(r,r),this._lit=!0,this._paint(),e.canvas.classList.add("ready"))}_paint(e){let t=this._base;if(!t||!this._ctx||!this._img||!this._model||!this._mats)return;e===void 0&&(e=this._turn.angle);let C=this._img.data,r=this._torch.k>.004?this._torch:null;if(r||this._lit){r?OH(C,t,this._mats,r):C.set(t.rgba),j6(C,C,t,this._model,this._mats,e,r),this._ctx.putImageData(this._img,0,0),this._lit=!!r;return}let[i,L,o,a]=j6(C,t.rgba,t,this._model,this._mats,e,null);this._ctx.putImageData(this._img,0,0,i,L,o,a)}_setPose(e,t,C){if(!this._model){C&&this._celebrate();return}let r=this._turn;r.target=BH[e]||0,r.pending=t,r.cheer=C||0;let i=this._duration();r.still=i<=0,r.rate=4/(.74*Math.max(.12,i/1e3)),(r.still||this._el.card.classList.contains("no-anim"))&&(r.angle=r.target,r.vel=0,r.cheer=0,C&&this._arrive(C),this._paint()),this._wake()}_duration(){if(this._r?.still)return 0;let e=getComputedStyle(this).getPropertyValue("--dlc-duration").trim(),t=parseFloat(e);return Number.isNaN(t)?this._r?.duration??v2.animation_duration:/ms$/.test(e)?t:t*1e3}_wake(){!this._raf&&this.isConnected&&(this._turn.last=0,this._raf=requestAnimationFrame(this._frame))}_arrive(e){this._celebrate();let t=this._el;if(zH.matches||this._turn.still||t.card.classList.contains("no-anim")||e!==2||!t.shake)return;let r=t.shake;r.classList.remove("thunk"),r.getBoundingClientRect(),r.classList.add("thunk"),this._torch.goal||(this._sweep=performance.now())}_aim(e){let t=this._el?.canvas;if(!t)return;let C=this._torch;if(!e)C.goal=0;else{let r=t.getBoundingClientRect();if(!r.width)return;C.goalX=(e.clientX-r.left)/r.width*J1-C1,C.goalY=(e.clientY-r.top)/r.height*J1-C1,!C.goal&&C.k<.01&&(C.x=C.goalX,C.y=C.goalY),C.goal=1}this._wake()}_bindEvents(){let{stage:e,battery:t,buttons:C}=this._el,r=()=>{let L=this._actionConfig("double_tap");return!!L.action&&L.action!=="none"};e.addEventListener("click",L=>{if(L.stopPropagation(),this._held){this._held=!1;return}if(r()){this._dblTimer?(clearTimeout(this._dblTimer),this._dblTimer=void 0,this._runAction("double_tap")):this._dblTimer=setTimeout(()=>{this._dblTimer=void 0,this._runAction("tap")},250);return}this._runAction("tap")}),e.addEventListener("keydown",L=>{(L.key==="Enter"||L.key===" ")&&(L.preventDefault(),this._runAction("tap"))});let i=()=>clearTimeout(this._holdTimer);e.addEventListener("pointerdown",L=>{L.button!==void 0&&L.button!==0||(this._held=!1,i(),this._holdTimer=setTimeout(()=>{this._held=!0,this._runAction("hold")},500),e.classList.add("pressed"),this._aim(L))}),e.addEventListener("pointermove",L=>{(L.pointerType!=="touch"||e.classList.contains("pressed"))&&this._aim(L)});for(let L of["pointerup","pointerleave","pointercancel"])e.addEventListener(L,o=>{i(),e.classList.remove("pressed"),(L!=="pointerup"||o.pointerType!=="mouse")&&this._aim(null)});e.addEventListener("contextmenu",L=>L.preventDefault()),t.addEventListener("click",L=>{if(L.stopPropagation(),this._demo)return;let o=this._batteryEntityId();P0(this,"hass-more-info",{entityId:o||this._entity})});for(let L of C)L.addEventListener("click",o=>{o.stopPropagation(),this._request(L.dataset.service??"","button")})}_update(e){let t=this._r,C=this._el;if(!C)return;let r=this._hass;this._pending&&(e.state!==this._pending.from||e.last_changed!==this._pending.changed)&&this._clearPending();let i=this._pending?this._pending.state:e.state,L=NH[i]||NH.unknown,o=t.showBattery?this._batteryInfo(e):null,a=((e.attributes.supported_features||0)&FL)!==0,n=JSON.stringify([i,e.last_changed,e.attributes.friendly_name,e.attributes.changed_by,o,this._armed?.service,this._error,a,r.locale?.language]);if(n===this._sig)return;this._sig=n;let M=C.card;for(let g of[...M.classList])(g.startsWith("pose-")||g.startsWith("tone-"))&&M.classList.remove(g);M.classList.add(`pose-${L.pose}`,`tone-${L.tone}`),M.classList.toggle("pending",!!L.pending),L.pending&&C.keys&&C.keys.classList.remove("flash");let s=this._displayState;if(this._displayState=i,s!==i){let g=!!s&&!L.pending&&!this._quiet,b=L.tone==="locked"||L.tone==="unlocked";this._quiet=!1,this._setPose(L.pose,!!L.pending,g?b?2:1:0)}t.hasImages&&this._setImage(i,!!L.pending);let d=this._config.name||e.attributes.friendly_name||this._entity;C.name.textContent=d,this._renderBattery(o);let l=this._stateLabel(e,i,L);C.statusText.textContent=l,C.statusIcon.innerHTML=L.pose==="locked"||L.pose==="locking"?o2.locked:L.pose==="jammed"||L.pose==="unknown"?o2.alert:L.pose==="open"||L.pose==="opening"?o2.open:o2.unlocked,this._updateChanged(e),C.error.hidden=!this._error,C.errorText.textContent=this._error||"";let p=this._armed&&this._armed.source==="stage";C.stage.classList.toggle("armed-stage",!!p),p&&(C.hint.textContent=this._confirmText(this._armed.service),C.hint.classList.toggle("lock",this._armed.service==="lock"));let c=i==="locked"||i==="locking",v=i==="unlocked"||i==="unlocking",A=i==="open"||i==="opening",h=e.state==="unavailable";for(let g of C.buttons){let b=g.dataset.service??"";b==="open"&&(g.hidden=!a);let y=this._armed&&this._armed.source==="button"&&this._armed.service===b;g.classList.toggle("armed",!!y),g.classList.toggle("active",b==="lock"?c:b==="unlock"?v:A),g.disabled=h,g.querySelector("span").textContent=y?this._confirmText(b,!0):this._serviceLabel(b)}let m=this._actionConfig("tap");C.stage.classList.toggle("no-tap",!m||m.action==="none");let u=this._toggleService(e.state);C.stage.setAttribute("aria-label",`${d}: ${l}.`+(m&&m.action==="toggle"&&u?` Activate to ${this._serviceLabel(u).toLowerCase()}.`:""))}_celebrate(){let e=this._el;if(!e||e.card.classList.contains("no-anim")||this._r?.still)return;let t=(C,r)=>{C&&(C.classList.remove(r),C.getBoundingClientRect(),C.classList.add(r))};t(e.burst,"go"),t(e.keys,"flash")}_stateLabel(e,t,C){let r=this._hass;try{if(r?.formatEntityState){let i=t===e.state?r.formatEntityState(e):r.formatEntityState(e,t);if(i&&i!==t)return i}}catch{}return C.label}_serviceLabel(e){let t={lock:"Lock",unlock:"Unlock",open:"Open"}[e]||e;return EL(this._hass,`ui.card.lock.${e}`,t)}_confirmText(e,t){let C=this._serviceLabel(e).toLowerCase();return t?`Confirm ${C}?`:`Tap again to ${C}`}_updateChanged(e){let t=this._el,C=this._r;if(!t||!C||!this._hass)return;if(e=e||this._hass.states[this._entity],!e||!C.showChanged){t.changed.hidden=!0;return}let r=new Date(e.last_changed);if(Number.isNaN(r.getTime())){t.changed.hidden=!0;return}let i=[];C.changedFormat!=="absolute"&&i.push(this._relative(r)),C.changedFormat!=="relative"&&i.push(this._absolute(r));let L=C.showChangedBy?e.attributes.changed_by:null,o=i.join(" \xB7 ");L&&String(L).trim()&&(o+=` \xB7 ${L}`),t.changed.hidden=!1,t.changedText.textContent=o,t.changed.title=this._absolute(r,!0)}_lang(){let e=this._hass;return e?.locale?.language||e?.language||navigator.language||"en"}_relative(e){let t=this._lang(),C=(e.getTime()-Date.now())/1e3,r=Math.abs(C),i;try{i=new Intl.RelativeTimeFormat(t,{numeric:"auto"})}catch{i=new Intl.RelativeTimeFormat("en",{numeric:"auto"})}if(r<45)return t.startsWith("en")?"Just now":i.format(0,"second");let L=[[60,"second",1],[3600,"minute",60],[86400,"hour",3600],[604800,"day",86400],[2629800,"week",604800],[31557600,"month",2629800],[1/0,"year",31557600]];for(let[o,a,n]of L)if(r<o){let M=i.format(Math.round(C/n),a);return M.charAt(0).toLocaleUpperCase(t)+M.slice(1)}return""}_absolute(e,t){let C=this._hass,r=C?.locale,i={};r?.time_format==="12"&&(i.hour12=!0),r?.time_format==="24"&&(i.hour12=!1),r?.time_zone==="server"&&C?.config?.time_zone&&(i.timeZone=C.config.time_zone);let L=new Date().toDateString()===e.toDateString(),o=t?{dateStyle:"full",timeStyle:"medium"}:L?{hour:"numeric",minute:"2-digit"}:{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"};try{return new Intl.DateTimeFormat(this._lang(),{...o,...i}).format(e)}catch{return e.toLocaleString()}}_batteryEntityId(){let e=this._config,t=this._hass;if(e.battery_entity)return e.battery_entity;if(!t)return null;let C=this._entity;if(!this._batCache||this._batCache.entities!==t.entities){let i=null,L=t.entities?.[C];if(L?.device_id){let o=Object.values(t.entities).filter(M=>M.device_id===L.device_id&&M.entity_id!==C).map(M=>t.states[M.entity_id]).filter(Boolean),a=M=>o.find(s=>s.entity_id.startsWith(M+".")&&s.attributes.device_class==="battery"),n=a("sensor")||a("binary_sensor");i=n?n.entity_id:null}this._batCache={entities:t.entities,id:i}}if(this._batCache.id)return this._batCache.id;let r=C.split(".")[1];return[`sensor.${r}_battery`,`sensor.${r}_battery_level`].find(i=>t.states[i])||null}_batteryInfo(e){let t=this._hass,C=this._batteryEntityId();if(C){let L=t.states[C];if(!L||L.state==="unavailable"||L.state==="unknown")return null;if(C.startsWith("binary_sensor."))return{low:L.state==="on",binary:!0};let o=parseFloat(L.state);return Number.isNaN(o)?null:{level:o}}let r=e.attributes.battery_level??e.attributes.battery,i=parseFloat(r);return Number.isNaN(i)?null:{level:i}}_renderBattery(e){let{battery:t,battText:C,battFill:r,header:i}=this._el,L=this._r;if(i.hidden=!L.showName&&!e,!e){t.hidden=!0;return}t.hidden=!1;let o=L.lowBattery,a;e.binary?(a=e.low?12:100,C.textContent=e.low?"Low":"OK"):(a=Math.max(0,Math.min(100,e.level??0)),C.textContent=`${Math.round(a)}%`);let n=e.binary?e.low:a<=o,M=!e.binary&&!n&&a<=o*2;t.classList.toggle("low",!!n),t.classList.toggle("warn",!!M),r&&r.setAttribute("width",String(Math.max(1.2,17.2*a/100))),t.title=`Battery: ${C.textContent}`,t.setAttribute("aria-label",t.title)}_imageFor(e){let t=this._r.images;for(let C of GH[e]||GH.unknown){let r=t[C];if(typeof r=="string"&&r.trim())return{src:r.trim(),exact:C===e}}return null}_setImage(e,t){let C=this._el?.images;if(!C)return;let r=this._imageFor(e);if(C.classList.toggle("pulse",!!(t&&r&&!r.exact)),!r||r.src===this._imgSrc){this._imgLayer instanceof HTMLVideoElement&&(this._imgLayer.loop=t);return}let i=DL(r.src),L;if(i){let n=document.createElement("video");Object.assign(n,{muted:!0,autoplay:!0,playsInline:!0,loop:t}),n.setAttribute("muted",""),n.setAttribute("playsinline",""),L=n}else{let n=document.createElement("img");n.alt="",n.decoding="async",L=n}L.className="layer",L.src=r.src;let o=this._imgLayer;this._imgLayer=L,this._imgSrc=r.src;let a=!!o&&this._r.transition!=="none"&&!this._el.card.classList.contains("no-anim");if(a&&L.classList.add("enter"),C.appendChild(L),L instanceof HTMLVideoElement&&L.play?.()?.catch(()=>{}),!!o){if(!a){o.remove();return}requestAnimationFrame(()=>requestAnimationFrame(()=>{L.classList.remove("enter"),o.classList.add("leave")})),setTimeout(()=>o.remove(),this._r.duration+100)}}_actionConfig(e){let C=this._config[`${e}_action`];return C&&typeof C=="object"?C:typeof C=="string"?{action:C}:{action:e==="tap"?"toggle":e==="hold"?"more-info":"none"}}_toggleService(e){return e==="locked"||e==="jammed"||e==="locking"?"unlock":e==="unlocked"||e==="open"||e==="unknown"||e==="unlocking"?"lock":null}_runAction(e){let t=this._actionConfig(e),C=this._hass;if(!t||!C)return;let r=t.entity||this._entity,i=()=>{if(!t.confirmation)return!0;let L=typeof t.confirmation=="object"&&t.confirmation.text||"Are you sure?";return window.confirm(L)};switch(t.action){case"toggle":{if(this._pending)return;let L=C.states[this._entity],o=L&&this._toggleService(L.state);o&&this._request(o,"stage");return}case"lock":case"unlock":case"open":this._request(t.action,"stage");return;case"more-info":this._demo||P0(this,"hass-more-info",{entityId:r});return;case"navigate":if(!t.navigation_path||!i())return;t.navigation_replace?history.replaceState(null,"",t.navigation_path):history.pushState(null,"",t.navigation_path),P0(window,"location-changed",{replace:!!t.navigation_replace});return;case"url":t.url_path&&i()&&window.open(t.url_path,"_blank","noopener");return;case"perform-action":case"call-service":{let L=t.perform_action||t.service;if(!L||!i())return;let[o,a]=L.split(".",2);C.callService(o,a,t.data||t.service_data||{},t.target);return}case"none":return;default:P0(this,"hass-action",{config:{entity:r,[`${e}_action`]:t},action:e})}}_needsConfirm(e){let t=this._r.confirm;return t==="both"?!0:t==="unlock"?e==="unlock"||e==="open":t==="lock"?e==="lock":!1}_request(e,t){if(this._needsConfirm(e)&&!(this._armed&&this._armed.service===e&&this._armed.source===t)){this._armed={service:e,source:t},clearTimeout(this._armTimer),this._armTimer=setTimeout(()=>{this._armed=null,this._sig=null,this._render()},4e3),this._sig=null,this._render();return}clearTimeout(this._armTimer),this._armed=null,this._callLock(e)}_callLock(e){let t=this._hass,C=this._entity,r=t?.states[C];if(!t||!r)return;let i={lock:"locked",unlock:"unlocked",open:"open"}[e];r.state!==i&&(this._pending={state:{lock:"locking",unlock:"unlocking",open:"opening"}[e],from:r.state,changed:r.last_changed},clearTimeout(this._pendingTimer),this._pendingTimer=setTimeout(()=>{this._clearPending(),this._quiet=!0,this._sig=null,this._render()},e==="open"?1e4:3e4)),this._setError(null),this._sig=null,this._render();let L={entity_id:C};this._config.code&&(L.code=String(this._config.code)),Promise.resolve(t.callService("lock",e,L)).catch(o=>{this._pending&&(this._quiet=!0),this._clearPending(),this._setError(o?.message||`Could not ${e}`)})}_clearPending(){this._pending=null,clearTimeout(this._pendingTimer)}_setError(e){this._error=e,clearTimeout(this._errorTimer),e&&(this._errorTimer=setTimeout(()=>this._setError(null),6e3)),this._sig=null,this._render()}};window.DoorLockCardInfo={version:"1.04",finishes:j5,lockTypes:u2};var NL={entity:"Lock entity",name:"Name",lock_type:"Lock model",lock_style:"Style",view:"View",finish:"Finish",color:"Custom finish color",layout:"Layout",art_size:"Lock height (px)",show_indicator:"Show status ring",show_name:"Show name",show_status:"Show lock status",show_battery:"Show battery level",battery_entity:"Battery entity (auto-detected if empty)",battery_low_threshold:"Low battery threshold (%)",show_last_changed:"Show last changed",last_changed_format:"Last changed format",show_changed_by:"Show who/what changed it",show_buttons:"Show lock / unlock buttons",confirm:"Require confirmation",animation_duration:"Animation duration (ms)",animations:"Animations",tap_action:"Tap action",hold_action:"Hold action",double_tap_action:"Double tap action",locked_color:"Locked color",unlocked_color:"Unlocked color",pending_color:"Locking / unlocking color",jammed_color:"Jammed color",image_transition:"Image transition",image_fit:"Image fit",locked:"Locked image",unlocked:"Unlocked image",locking:"Locking image (optional)",unlocking:"Unlocking image (optional)",jammed:"Jammed image (optional)",open:"Open image (optional)",opening:"Opening image (optional)",unavailable:"Unavailable image (optional)",demo:"Demo mode (simulated lock)"},GL={images:"Use your own pictures instead of the built-in lock. Enter a URL or a /local/\u2026 path (files in config/www). PNG, JPG, SVG, WebP, animated GIF, MP4 and WebM all work. Missing states fall back to the locked/unlocked image.",battery_entity:"Leave empty to find the battery sensor on the lock's device automatically.",art_size:"Defaults: 190 vertical, 150 horizontal, 60 compact.",animations:"Off draws a still picture: the lock turns at once and nothing pulses or shakes."},zL=["color","locked_color","unlocked_color","pending_color","jammed_color"],WL=H=>{let V=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(H).trim());if(!V)return null;let e=V[1].length===3?V[1].replace(/./g,"$&$&"):V[1];return[0,2,4].map(t=>parseInt(e.slice(t,t+2),16))},e8=H=>Object.entries(H).map(([V,e])=>({value:V,label:typeof e=="string"?e:e.label}));function t8(H,V){let e=K5(H.lock_type);return e||(H.demo?"level_lock_pro":x4(V,H.entity||J6(V,H.device)))}function UL(H,V){let e=u2[t8(H,V)],t=e8(e.styles),C=(H.finish||(R0(H.color)?"custom":e.finish))==="custom",r=o=>({select:{mode:"dropdown",options:o}}),i={boolean:{}},L=Object.fromEntries(Object.entries(j5).map(([o,a])=>[o,a.label??o]));return[{name:"entity",required:!H.demo&&!H.device,selector:{entity:{domain:"lock"}}},{name:"name",selector:{text:{}}},{name:"appearance",type:"expandable",flatten:!0,expanded:!0,title:"Lock appearance",icon:"mdi:lock-smart",schema:[{name:"",type:"grid",schema:[{name:"lock_type",selector:r(e8(u2))},...t.length>1?[{name:"lock_style",selector:r(t)}]:[],{name:"view",selector:r([{value:"exterior",label:"Exterior (outside)"},{value:"interior",label:"Interior (inside)"}])},{name:"finish",selector:r([...e8(L),{value:"custom",label:"Custom color\u2026"}])}]},...C?[{name:"color",selector:{color_rgb:{}}}]:[],{name:"show_indicator",selector:i}]},{name:"layout_section",type:"expandable",flatten:!0,title:"Layout & information",icon:"mdi:view-dashboard-outline",schema:[{name:"",type:"grid",schema:[{name:"layout",selector:r([{value:"vertical",label:"Vertical"},{value:"horizontal",label:"Horizontal"},{value:"compact",label:"Compact"}])},{name:"art_size",selector:{number:{min:40,max:400,step:5,mode:"box",unit_of_measurement:"px"}}},{name:"show_name",selector:i},{name:"show_status",selector:i},{name:"show_last_changed",selector:i},{name:"show_changed_by",selector:i},{name:"last_changed_format",selector:r([{value:"relative",label:"Relative (5 minutes ago)"},{value:"absolute",label:"Time (3:42 PM)"},{value:"both",label:"Both"}])},{name:"show_buttons",selector:i},{name:"show_battery",selector:i},{name:"battery_low_threshold",selector:{number:{min:1,max:99,mode:"box",unit_of_measurement:"%"}}}]},{name:"battery_entity",selector:{entity:{domain:["sensor","binary_sensor"],device_class:"battery"}}}]},{name:"colors_section",type:"expandable",flatten:!0,title:"Status colors",icon:"mdi:palette-outline",schema:[{name:"",type:"grid",schema:[{name:"locked_color",selector:{color_rgb:{}}},{name:"unlocked_color",selector:{color_rgb:{}}},{name:"pending_color",selector:{color_rgb:{}}},{name:"jammed_color",selector:{color_rgb:{}}}]}]},{name:"behavior_section",type:"expandable",flatten:!0,title:"Interactions & animation",icon:"mdi:gesture-tap",schema:[{name:"",type:"grid",schema:[{name:"confirm",selector:r([{value:"none",label:"Never"},{value:"unlock",label:"Before unlocking"},{value:"lock",label:"Before locking"},{value:"both",label:"Always"}])},{name:"animation_duration",selector:{number:{min:0,max:3e3,step:50,mode:"box",unit_of_measurement:"ms"}}},{name:"animations",selector:i}]},{name:"tap_action",selector:{ui_action:{default_action:"toggle"}}},{name:"hold_action",selector:{ui_action:{default_action:"more-info"}}},{name:"double_tap_action",selector:{ui_action:{default_action:"none"}}}]},{name:"images_section",type:"expandable",flatten:!0,title:"Custom images",icon:"mdi:image-multiple-outline",schema:[{name:"images",type:"expandable",expanded:!0,title:"Image per state",schema:X6.map(o=>({name:o,selector:{text:{}}}))},{name:"",type:"grid",schema:[{name:"image_transition",selector:r([{value:"fade",label:"Cross-fade"},{value:"slide",label:"Slide"},{value:"zoom",label:"Zoom"},{value:"flip",label:"Flip"},{value:"none",label:"None"}])},{name:"image_fit",selector:r([{value:"contain",label:"Contain"},{value:"cover",label:"Cover"},{value:"fill",label:"Stretch"},{value:"scale-down",label:"Scale down"}])}]}]},{name:"demo",selector:i}]}function UH(H,V){let e=t8(H,V),t=u2[e],C=H.layout||v2.layout;return{...v2,animations:!0,demo:!1,lock_type:e,lock_style:Object.keys(t.styles)[0],view:t.view,finish:R0(H.color)?"custom":t.finish,art_size:Z4[C]||Z4.vertical}}var y4=class extends HTMLElement{constructor(){super(...arguments);this._loading=!1}setConfig(e){this._config={...e},this._render()}set hass(e){this._hass=e,this._form?this._form.hass=e:this._render()}connectedCallback(){this._render()}async _loadForm(){if(!(customElements.get("ha-form")||this._loading)){this._loading=!0;try{await(await(await window.loadCardHelpers?.())?.createCardElement({type:"tile",entity:"sun.sun"}))?.constructor?.getConfigElement?.()}catch{}await Promise.race([customElements.whenDefined("ha-form"),new Promise(e=>setTimeout(e,5e3))]),this._loading=!1,this._render()}}_render(){if(!this._config||!this._hass)return;if(!customElements.get("ha-form")){this._loadForm();return}if(!this._form){let C=document.createElement("ha-form");C.computeLabel=r=>NL[r.name]||r.title||r.name,C.computeHelper=r=>GL[r.name],C.addEventListener("value-changed",r=>this._changed(r)),this.appendChild(C),this._form=C}let t={...UH(this._config,this._hass),...this._config};for(let C of zL)if(typeof t[C]=="string"){let r=WL(t[C]);r?t[C]=r:delete t[C]}this._form.hass=this._hass,this._form.data=t,this._form.schema=UL(this._config,this._hass)}_changed(e){e.stopPropagation();let t=this._config,C={...t,...e.detail.value};C.demo&&C.entity&&C.entity!==t.entity&&delete C.demo;let r=t8(t,this._hass),i=K5(C.lock_type)||r;i!==r&&(delete C.lock_style,delete C.view,R0(C.color)||delete C.finish),C.finish&&C.finish!=="custom"&&delete C.color;let L=UH({...C,lock_type:i},this._hass),o=new Set(["type","entity","lock_type"]);for(let[a,n]of Object.entries(C)){if(o.has(a))continue;(n==null||n===""||Array.isArray(n)&&!n.length||a in L&&L[a]===n&&!(a in t&&t[a]===n))&&delete C[a]}if(C.images&&typeof C.images=="object"){let a=Object.fromEntries(Object.entries(C.images).filter(([,n])=>typeof n=="string"&&n.trim()));Object.keys(a).length?C.images=a:delete C.images}this._config=C,P0(this,"config-changed",{config:C}),this._render()}};var qH=[{type:"levoit-classic-300s-card",ctor:L3,name:"Levoit Classic 300S",description:"Animated Levoit Classic 300S humidifier (VeSync integration): live mist, night light, LED display.",editor:{integrations:["vesync"],roles:[{name:"humidifier",label:"Humidifier",domain:["humidifier"]},{name:"humidity",label:"Humidity sensor",domain:["sensor"]},{name:"mist_level",label:"Mist level",domain:["number"]},{name:"night_light",label:"Night light",domain:["select","light","number"]},{name:"display",label:"Display switch",domain:["switch"]},{name:"auto_off",label:"Auto off switch",domain:["switch"]},{name:"water_lacks",label:"Low water sensor",domain:["binary_sensor"]},{name:"tank_lifted",label:"Tank lifted sensor",domain:["binary_sensor"]}]}},{type:"govee-h7152-card",ctor:n3,name:"Govee H7152 Dehumidifier",description:"Animated GoveeLife Smart Dehumidifier Max with pump (Govee cloud integration): airflow, bucket, drain pump.",editor:{integrations:["govee","goveelife","mqtt"],roles:[{name:"humidifier",label:"Dehumidifier",domain:["humidifier"]},{name:"humidity",label:"Room humidity sensor",domain:["sensor"]},{name:"temperature",label:"Temperature sensor",domain:["sensor"]},{name:"drain_mode",label:"Drain mode sensor (pump/tank)",domain:["sensor"]},{name:"water_full",label:"Water tank full sensor",domain:["binary_sensor"]},{name:"clear_alert",label:"Clear water alert button",domain:["button"]},{name:"pump_fault",label:"Pump state (fault) sensor",domain:["binary_sensor"]},{name:"power",label:"Power sensor (smart plug, optional)",domain:["sensor"]},{name:"energy",label:"Energy sensor (smart plug, optional)",domain:["sensor"]}],extra:[{name:"compressor_watts",selector:{number:{min:20,max:600,step:10,unit_of_measurement:"W",mode:"box"}}}],labels:{compressor_watts:"Compressor threshold (plug watts)"},helpers:{compressor_watts:"Power draw above this means the compressor is running. Default 150 W."}}},{type:"dyson-pure-cool-card",ctor:c3,name:"Dyson Pure Cool Tower (TP04)",description:"Animated Dyson Pure Cool tower purifier fan (hass-dyson): oscillating loop, airflow, live LCD, filters.",editor:{integrations:["hass_dyson"],roles:[{name:"fan",label:"Fan",domain:["fan"]},{name:"pm25",label:"PM2.5 sensor",domain:["sensor"]},{name:"pm10",label:"PM10 sensor",domain:["sensor"]},{name:"voc",label:"VOC sensor",domain:["sensor"]},{name:"no2",label:"NO\u2082 sensor",domain:["sensor"]},{name:"temperature",label:"Temperature sensor",domain:["sensor"]},{name:"humidity",label:"Humidity sensor",domain:["sensor"]},{name:"aqi_category",label:"Air quality category sensor",domain:["sensor"]},{name:"hepa",label:"HEPA filter life",domain:["sensor"]},{name:"carbon",label:"Carbon filter life",domain:["sensor"]},{name:"night_mode",label:"Night mode switch",domain:["switch"]},{name:"monitoring",label:"Continuous monitoring switch",domain:["switch"]},{name:"oscillation",label:"Oscillation select",domain:["select"]},{name:"sleep_timer",label:"Sleep timer",domain:["number"]},{name:"filter_replace",label:"Filter replacement sensor",domain:["binary_sensor"]},{name:"aqi",label:"Air quality index (default: the purifier's own, else worked out from PM2.5 and PM10)",domain:["sensor"]},{name:"dominant_pollutant",label:"Dominant pollutant (the purifier's own)",domain:["sensor"]},{name:"outdoor_aqi",label:"Outdoor air quality index (default: the purifier's own outdoor reading, else AirNow, WAQI, AirVisual\u2026)",domain:["sensor"]},{name:"outdoor_pollutant",label:"Outdoor dominant pollutant",domain:["sensor"]}],extra:[{name:"finish",selector:{select:{mode:"dropdown",options:[{value:"white_silver",label:"White / Silver"},{value:"iron_blue",label:"Iron / Blue"},{value:"black_nickel",label:"Black / Nickel"}]}}},{name:"history_hours",selector:{number:{min:0,max:72,mode:"box",unit_of_measurement:"h"}}}],labels:{finish:"Colour",history_hours:"Particulate history"},helpers:{finish:"Match the finish of your tower.",history_hours:"Hours of PM2.5 in the chart (24 by default, 0 hides it)."}}},{type:"revelo-meter-card",ctor:v3,name:"Landis+Gyr Revelo Electric Meter",description:"Animated Revelo smart meter: National Grid usage and billing, live demand and circuits from a Leviton LDATA panel.",editor:{integrations:["national_grid_us"],roles:[{name:"power",label:"Live power sensor (default: LDATA grid CT or panel total)",domain:["sensor"]},{name:"daily",label:"Energy today sensor (default: LDATA daily consumption)",domain:["sensor"]},{name:"reading",label:"Meter register / lifetime kWh sensor",domain:["sensor"]},{name:"cost_today",label:"Cost today sensor (default: the Energy dashboard's cost for the energy today sensor)",domain:["sensor"]},{name:"usage_bill",label:"Last billing usage",domain:["sensor"]},{name:"cost_bill",label:"Last billing cost",domain:["sensor"]},{name:"rate",label:"Average cost per kWh",domain:["sensor"]},{name:"bill_amount",label:"Current bill amount",domain:["sensor"]}],extra:[{name:"panel",selector:{device:{filter:[{integration:"ldata"}]}}},{name:"meter_reading",selector:{number:{mode:"box",step:1,min:0,unit_of_measurement:"kWh"}}},{name:"meter_reading_date",selector:{date:{}}},{name:"reading_offset",selector:{number:{mode:"box",step:.1,unit_of_measurement:"kWh"}}},{name:"circuits",selector:{number:{min:0,max:20,mode:"box"}}},{name:"history_days",selector:{number:{min:0,max:31,mode:"box"}}}],labels:{device:"National Grid electric meter",panel:"Leviton LDATA panel",meter_reading:"Your meter reading (kWh)",meter_reading_date:"Date of that reading",reading_offset:"Fine adjustment",circuits:"Circuits to list",history_days:"Days of history"},helpers:{meter_reading:'The number next to "kWh" on the meter display (or "Present reading" on your bill). The card keeps counting from there.',reading_offset:"Optional kWh added on top, if the display drifts from your meter."}}},{type:"ac250-gas-meter-card",ctor:h3,name:"American Meter AC-250 Gas Meter",description:"Animated Honeywell / American Meter AC-250: turning pointer index, spinning test dials, National Grid usage and cost, live burner data from ViCare.",editor:{integrations:["national_grid_us"],roles:[{name:"burner",label:"Boiler burner sensor (ViCare)",domain:["binary_sensor"]},{name:"modulation",label:"Burner modulation (ViCare)",domain:["sensor"]},{name:"gas_heating_today",label:"Heating gas today (ViCare)",domain:["sensor"]},{name:"gas_dhw_today",label:"Hot water gas today (ViCare)",domain:["sensor"]},{name:"gas_total_today",label:"Total gas today (ViCare)",domain:["sensor"]},{name:"reading",label:"Meter register sensor (ft\xB3, CCF, m\xB3 or therms)",domain:["sensor"]},{name:"flow",label:"Live gas flow sensor (ft\xB3/h)",domain:["sensor"]},{name:"usage_bill",label:"Last billing usage",domain:["sensor"]},{name:"cost_bill",label:"Last billing cost",domain:["sensor"]},{name:"rate",label:"Average cost per therm",domain:["sensor"]}],extra:[{name:"boiler",selector:{device:{filter:[{integration:"vicare"}]}}},{name:"boiler_input",selector:{number:{min:2e4,max:4e5,step:1e3,mode:"box",unit_of_measurement:"BTU/h"}}},{name:"meter_reading",selector:{number:{mode:"box",step:1,min:0,unit_of_measurement:"CCF"}}},{name:"meter_reading_date",selector:{date:{}}},{name:"therm_factor",selector:{number:{min:.9,max:1.2,step:.001,mode:"box"}}},{name:"burners",selector:{entity:{multiple:!0,domain:["climate","water_heater","binary_sensor","switch","input_boolean"]}}},{name:"burner_cfh",selector:{number:{min:5,max:250,mode:"box",unit_of_measurement:"ft\xB3/h"}}},{name:"reading_offset",selector:{number:{mode:"box",step:1,unit_of_measurement:"CCF"}}},{name:"ert",selector:{boolean:{}}},{name:"dial_animation",selector:{select:{mode:"dropdown",options:[{value:"replay",label:"Replay the day\u2019s gas every minute"},{value:"live",label:"Real time only"}]}}},{name:"history_days",selector:{number:{min:0,max:31,mode:"box"}}}],labels:{device:"National Grid gas meter",boiler:"Viessmann boiler (ViCare)",boiler_input:"Boiler input rating",meter_reading:"Your meter reading (the four dials, CCF)",meter_reading_date:"Date of that reading",burners:"Other gas appliances (without ViCare)",burner_cfh:"Flow per running appliance",therm_factor:"Therm factor (therms per CCF, from your bill)",reading_offset:"Fine adjustment",ert:"Show ERT radio module",dial_animation:"Dial animation",history_days:"Days of history"},helpers:{boiler_input:"Full-fire input from the boiler rating plate (e.g. 120,000 for a Vitodens 100-W B1HA 120). Used to estimate flow from burner modulation.",meter_reading:'Read the four large dials left to right (or "Present reading" on your bill). The card keeps counting from there.',burners:"Only needed without ViCare: entities that mean gas is burning, e.g. a thermostat that is heating.",dial_animation:"At real speed the dials barely move (the 1,000 dial turns about 17\xB0 an hour at 50 ft\xB3/h), so by default they replay the day\u2019s gas once a minute."}}},{type:"samsung-s95b-card",ctor:f3,name:"Samsung S95B QD-OLED TV",description:"Animated Samsung S95BA / S95BD TV (samsungtv, SmartThings or samsungtv_smart): live screen, inputs, volume, remote.",editor:{integrations:["samsungtv","samsungtv_smart","smartthings"],roles:[{name:"media",label:"Media player",domain:["media_player"]},{name:"remote",label:"Remote (for the d-pad)",domain:["remote"]},{name:"picture_mode",label:"Picture mode select (SmartThings)",domain:["select"]},{name:"channel",label:"TV channel sensor (SmartThings)",domain:["sensor"]},{name:"channel_name",label:"TV channel / app sensor (SmartThings)",domain:["sensor"]}],extra:[{name:"model",selector:{select:{mode:"dropdown",options:[{value:"S95BA",label:"S95BA"},{value:"S95BD",label:"S95BD (with Slim Fit camera)"}]}}},{name:"size",selector:{select:{mode:"dropdown",options:[{value:"55",label:'55"'},{value:"65",label:'65"'}]}}},{name:"show_camera",selector:{boolean:{}}},{name:"mac",selector:{text:{}}}],labels:{model:"Model",size:"Screen size",show_camera:"Show the Slim Fit camera",mac:"MAC address for Wake-on-LAN (optional)"},helpers:{size:'Read from the model number (QN55\u2026 / QN65\u2026) when left empty. The stand is the same on both sizes, so it looks wider under the 55".',mac:"Only needed if the integration cannot turn the TV on and wake_on_lan is set up."}}},{type:"kidde-hd135f-card",ctor:S3,name:"Kidde HD135F Heat Alarm",description:"Animated Kidde HD135F 135 \xB0F heat alarm, through a relay module and Z-Wave input, a Zooz ZEN55 signal sensor, a sound listener or a Kidde HomeSafe alarm: LEDs at their real cadence, hot air along the ceiling, guided weekly test.",editor:{integrations:["zwave_js","kidde","kidde_homesafe","zha","mqtt","esphome","shelly","konnected"],roles:[{name:"alarm",label:"Alarm signal (on = sounding)",domain:["binary_sensor"]},{name:"temperature",label:"Temperature near the alarm",domain:["sensor"]},{name:"power",label:"AC power sensor (on = powered)",domain:["binary_sensor"]},{name:"battery",label:"Bridge battery",domain:["sensor","binary_sensor"]},{name:"battery_low",label:"Bridge low-battery sensor",domain:["binary_sensor"]},{name:"test",label:"Test button (smart alarm)",domain:["button"]},{name:"hush",label:"Hush button (smart alarm)",domain:["button"]},{name:"problem",label:"Problem sensor",domain:["binary_sensor"]},{name:"tamper",label:"Tamper sensor",domain:["binary_sensor"]},{name:"connectivity",label:"Bridge connectivity or node status",domain:["binary_sensor","sensor"]}],extra:[{name:"date_code",selector:{date:{}}}],labels:{device:"Device that reports the alarm (relay input, ZEN55 signal sensor, listener or smart alarm)",date_code:"Date code (back of the alarm) or install date"},helpers:{date_code:"Kidde says to replace the alarm 10 years after this date. The card shows when that is."}}},{type:"withings-body-plus-card",ctor:U7,name:"Withings Body+ Scale",description:"Animated Withings Body+ (WBS05) smart scale (Withings integration): the dot-matrix display plays each weigh-in, then body composition, trend, steps and weather.",editor:{integrations:["withings"],roles:[{name:"weight",label:"Weight",domain:["sensor"]},{name:"fat_ratio",label:"Fat ratio (%)",domain:["sensor"]},{name:"fat_mass",label:"Fat mass",domain:["sensor"]},{name:"fat_free_mass",label:"Fat-free mass",domain:["sensor"]},{name:"muscle_mass",label:"Muscle mass",domain:["sensor"]},{name:"bone_mass",label:"Bone mass",domain:["sensor"]},{name:"hydration",label:"Hydration (water mass, disabled by default)",domain:["sensor"]},{name:"height",label:"Height (for BMI, disabled by default)",domain:["sensor"]},{name:"steps",label:"Steps today",domain:["sensor"]},{name:"step_goal",label:"Step goal",domain:["sensor"]},{name:"weight_goal",label:"Weight goal",domain:["sensor"]},{name:"battery",label:"Scale battery",domain:["sensor"]}],extra:[{name:"finish",selector:{select:{mode:"dropdown",options:[{value:"black",label:"Black"},{value:"white",label:"White"}]}}},{name:"shortname",selector:{text:{}}},{name:"weather",selector:{entity:{domain:["weather"]}}},{name:"screens",selector:{select:{multiple:!0,mode:"list",options:[{value:"fat",label:"Fat %"},{value:"water",label:"Water % (needs the Hydration sensor)"},{value:"bone",label:"Bone mass"},{value:"muscle",label:"Muscle mass"},{value:"bmi",label:"BMI (needs the Height sensor)"},{value:"weather",label:"Weather (needs a weather entity)"},{value:"trend",label:"Weight trend"},{value:"steps",label:"Steps"}]}}}],labels:{device:"Body+ scale or Withings account",finish:"Colour",shortname:"Name on the display (3 letters)",weather:"Weather entity (for the Weather screen)",screens:"Screens after the weight"},helpers:{device:"Either works: the card finds the other one (the measurements live on the account device).",shortname:"Defaults to the first letter of the first name and two of the last, from the Withings account or your Home Assistant user.",screens:"Leave empty for the scale\u2019s default order: fat, water, bone, muscle, weather, trend, steps.",stage_tap:"On this card a tap replays the last weigh-in on the display. Choose Nothing to turn that off (stage_tap: more-info in YAML opens the weight\u2019s details instead)."}}},{type:"aqara-water-leak-card",ctor:J7,name:"Aqara Water Leak Sensor",description:"Animated Aqara Zigbee water leak sensor (SJCGQ11LM, T1, E1) on ZHA, Zigbee2MQTT, HomeKit or Matter: drips, a spreading puddle that dries back, battery and signal.",editor:{integrations:["zha","mqtt","homekit_controller","matter"],roles:[{name:"leak",label:"Leak sensor (moisture)",domain:["binary_sensor"]},{name:"battery",label:"Battery %",domain:["sensor"]},{name:"battery_low",label:"Battery low sensor",domain:["binary_sensor"]},{name:"voltage",label:"Battery voltage sensor",domain:["sensor"]},{name:"temperature",label:"Device temperature (the sensor\u2019s own)",domain:["sensor"]},{name:"linkquality",label:"Link quality (LQI)",domain:["sensor"]},{name:"rssi",label:"Signal strength (RSSI)",domain:["sensor"]},{name:"last_seen",label:"Last seen sensor",domain:["sensor"]},{name:"identify",label:"Identify button",domain:["button"]}],extra:[{name:"invert",selector:{boolean:{}}}],labels:{invert:"Wet when the sensor reads off / closed"},helpers:{invert:"For a hub bridge that shows the leak sensor as a contact sensor (some Aqara hubs over Matter or HomeKit)."}}},{type:"zooz-zac36-card",ctor:z3,name:"Zooz Titan Valve Actuator",description:"Animated Zooz Titan ZAC36 water valve actuator (Z-Wave JS): the ball-valve lever turning in real time, status LED, leak probe and puddle, freeze frost.",editor:{integrations:["zwave_js"],roles:[{name:"valve",label:"Valve switch (or a valve entity)",domain:["switch","valve"]},{name:"position",label:'Valve position sensor ("On / Open")',domain:["binary_sensor"]},{name:"leak",label:"Water leak sensor (wired probe)",domain:["binary_sensor"]},{name:"temperature",label:"Air temperature",domain:["sensor"]},{name:"freeze",label:"Underheat (freeze) alarm",domain:["binary_sensor"]},{name:"overheat",label:"Overheat alarm",domain:["binary_sensor"]},{name:"jammed",label:"Valve jammed",domain:["binary_sensor"]},{name:"mains",label:"AC mains re-connected",domain:["binary_sensor"]},{name:"mains_lost",label:"AC mains disconnected",domain:["binary_sensor"]},{name:"battery",label:"Backup battery level",domain:["sensor"]},{name:"battery_low",label:"Back-up battery is low",domain:["binary_sensor"]},{name:"battery_missing",label:"Back-up battery disconnected",domain:["binary_sensor"]},{name:"led",label:"LED brightness (setting 66)",domain:["number"]},{name:"invert_report",label:"Invert water valve report (setting 17)",domain:["select","switch"]},{name:"leak_close",label:"Valve control on leak (setting 51)",domain:["select","switch"]}],extra:[{name:"invert",selector:{select:{mode:"dropdown",options:[{value:"auto",label:'Automatic (setting 17, or learn from "On / Open")'},{value:"off",label:"Switch on = open"},{value:"on",label:"Switch on = closed (setting 17 enabled)"}]}}},{name:"freeze_temp",selector:{number:{mode:"box",step:.5}}}],labels:{invert:"Valve switch polarity",freeze_temp:"Early freeze warning at"},helpers:{invert:'Setting 17 (Invert Water Valve Report) flips what the switch reports. Only needed when the "On / Open" sensor is disabled and the card shows the valve the wrong way round.',freeze_temp:"Optional. Warn when the air temperature at the valve drops to this, in its own unit (e.g. 37 for \xB0F), before the Titan's freeze alarm at 32 \xB0F."}}},{type:"nest-protect-card",ctor:Q3,name:"Nest Protect",description:"Animated Google Nest Protect (2nd gen) smoke and CO alarm (Nest Protect integration): the light ring pulses red, yellow, blue or green as the Protect does, smoke drifts along the ceiling, and its spoken messages.",editor:{integrations:["nest_protect","homekit_controller"],roles:[{name:"smoke",label:"Smoke status",domain:["binary_sensor"]},{name:"co",label:"CO status",domain:["binary_sensor"]},{name:"heat",label:"Heat status",domain:["binary_sensor"]},{name:"smoke_state",label:"Smoke alarm state (ok, testing, warning, emergency)",domain:["sensor"]},{name:"co_state",label:"CO alarm state (ok, testing, warning, emergency)",domain:["sensor"]},{name:"hushed",label:"Alarm hushed",domain:["binary_sensor"]},{name:"online",label:"Online",domain:["binary_sensor"]},{name:"battery",label:"Battery level",domain:["sensor"]},{name:"battery_health",label:"Battery health (on = replace)",domain:["binary_sensor"]},{name:"line_power",label:"Line power (wired Protects)",domain:["binary_sensor"]},{name:"replace_by",label:"Replace by",domain:["sensor"]},{name:"co_peak",label:"CO previous peak",domain:["sensor"]},{name:"manual_test",label:"Last manual test (disabled by default)",domain:["sensor"]},{name:"removed",label:"Removed from base (disabled by default)",domain:["binary_sensor"]},{name:"pathlight",label:"Pathlight switch",domain:["switch"]},{name:"pathlight_always",label:"Pathlight always on switch",domain:["switch"]},{name:"nightly_promise",label:"Nightly Promise switch",domain:["switch"]},{name:"heads_up",label:"Heads-Up switch",domain:["switch"]},{name:"steam_check",label:"Steam Check switch",domain:["switch"]},{name:"brightness",label:"Night light brightness",domain:["select"]}],labels:{device:"Nest Protect"}}},{type:"door-lock-card",ctor:g4,name:"Door Lock",description:"Animated smart lock: a Level Lock Pro, Schlage Encode Plus (Century or Camelot) or generic deadbolt rendered in any finish, outside or inside, or your own pictures for each state.",editor:y4}];for(let H of qH){let V=customElements.get(H.type);V?V!==H.ctor&&console.warn(`[animated-appliances] custom:${H.type} is already defined by another dashboard resource, so that one is used. Remove it to use the card from Animated Appliances.`):customElements.define(H.type,H.ctor);let e=`${H.type}-editor`;typeof H.editor=="function"?customElements.get(e)||customElements.define(e,H.editor):h8(e,H.editor),window.customCards=window.customCards||[],window.customCards.some(t=>t.type===H.type)||window.customCards.push({type:H.type,name:H.name,description:H.description,preview:!0,documentationURL:"https://github.com/kedube/ha-animated-appliances"})}console.info("%c ANIMATED APPLIANCES %c 1.04 ","color:#fff;background:#3d8bfd;font-weight:700;border-radius:4px 0 0 4px;padding:2px 4px","color:#3d8bfd;background:#eef4ff;border-radius:0 4px 4px 0;padding:2px 4px");
