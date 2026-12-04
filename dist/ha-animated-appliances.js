/*! ha-animated-appliances 1.12 | AGPL-3.0-only | https://github.com/kedube/ha-animated-appliances */
var z9=globalThis,I9=z9.ShadowRoot&&(z9.ShadyCSS===void 0||z9.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,j8=Symbol(),Ci=new WeakMap,q4=class{constructor(i,e,t){if(this._$cssResult$=!0,t!==j8)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=i,this.t=e}get styleSheet(){let i=this.o,e=this.t;if(I9&&i===void 0){let t=e!==void 0&&e.length===1;t&&(i=Ci.get(e)),i===void 0&&((this.o=i=new CSSStyleSheet).replaceSync(this.cssText),t&&Ci.set(e,i))}return i}toString(){return this.cssText}},R1=C=>new q4(typeof C=="string"?C:C+"",void 0,j8),U=(C,...i)=>{let e=C.length===1?C[0]:i.reduce((t,r,o)=>t+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+C[o+1],C[0]);return new q4(e,C,j8)},oi=(C,i)=>{if(I9)C.adoptedStyleSheets=i.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of i){let t=document.createElement("style"),r=z9.litNonce;r!==void 0&&t.setAttribute("nonce",r),t.textContent=e.cssText,C.appendChild(t)}},K8=I9?C=>C:C=>C instanceof CSSStyleSheet?(i=>{let e="";for(let t of i.cssRules)e+=t.cssText;return R1(e)})(C):C;var{is:ds,defineProperty:cs,getOwnPropertyDescriptor:ps,getOwnPropertyNames:ms,getOwnPropertySymbols:us,getPrototypeOf:hs}=Object,N9=globalThis,ai=N9.trustedTypes,As=ai?ai.emptyScript:"",fs=N9.reactiveElementPolyfillSupport,j4=(C,i)=>C,Q8={toAttribute(C,i){switch(i){case Boolean:C=C?As:null;break;case Object:case Array:C=C==null?C:JSON.stringify(C)}return C},fromAttribute(C,i){let e=C;switch(i){case Boolean:e=C!==null;break;case Number:e=C===null?null:Number(C);break;case Object:case Array:try{e=JSON.parse(C)}catch{e=null}}return e}},ni=(C,i)=>!ds(C,i),Hi={attribute:!0,type:String,converter:Q8,reflect:!1,useDefault:!1,hasChanged:ni};Symbol.metadata??=Symbol("metadata"),N9.litPropertyMetadata??=new WeakMap;var U5=class extends HTMLElement{static addInitializer(i){this._$Ei(),(this.l??=[]).push(i)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(i,e=Hi){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(i)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(i,e),!e.noAccessor){let t=Symbol(),r=this.getPropertyDescriptor(i,t,e);r!==void 0&&cs(this.prototype,i,r)}}static getPropertyDescriptor(i,e,t){let{get:r,set:o}=ps(this.prototype,i)??{get(){return this[e]},set(a){this[e]=a}};return{get:r,set(a){let H=r?.call(this);o?.call(this,a),this.requestUpdate(i,H,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(i){return this.elementProperties.get(i)??Hi}static _$Ei(){if(this.hasOwnProperty(j4("elementProperties")))return;let i=hs(this);i.finalize(),i.l!==void 0&&(this.l=[...i.l]),this.elementProperties=new Map(i.elementProperties)}static finalize(){if(this.hasOwnProperty(j4("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(j4("properties"))){let e=this.properties,t=[...ms(e),...us(e)];for(let r of t)this.createProperty(r,e[r])}let i=this[Symbol.metadata];if(i!==null){let e=litPropertyMetadata.get(i);if(e!==void 0)for(let[t,r]of e)this.elementProperties.set(t,r)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let r=this._$Eu(e,t);r!==void 0&&this._$Eh.set(r,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(i){let e=[];if(Array.isArray(i)){let t=new Set(i.flat(1/0).reverse());for(let r of t)e.unshift(K8(r))}else i!==void 0&&e.push(K8(i));return e}static _$Eu(i,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof i=="string"?i.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(i=>this.enableUpdating=i),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(i=>i(this))}addController(i){(this._$EO??=new Set).add(i),this.renderRoot!==void 0&&this.isConnected&&i.hostConnected?.()}removeController(i){this._$EO?.delete(i)}_$E_(){let i=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(i.set(t,this[t]),delete this[t]);i.size>0&&(this._$Ep=i)}createRenderRoot(){let i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return oi(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(i=>i.hostConnected?.())}enableUpdating(i){}disconnectedCallback(){this._$EO?.forEach(i=>i.hostDisconnected?.())}attributeChangedCallback(i,e,t){this._$AK(i,t)}_$ET(i,e){let t=this.constructor.elementProperties.get(i),r=this.constructor._$Eu(i,t);if(r!==void 0&&t.reflect===!0){let o=(t.converter?.toAttribute!==void 0?t.converter:Q8).toAttribute(e,t.type);this._$Em=i,o==null?this.removeAttribute(r):this.setAttribute(r,o),this._$Em=null}}_$AK(i,e){let t=this.constructor,r=t._$Eh.get(i);if(r!==void 0&&this._$Em!==r){let o=t.getPropertyOptions(r),a=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:Q8;this._$Em=r;let H=a.fromAttribute(e,o.type);this[r]=H??this._$Ej?.get(r)??H,this._$Em=null}}requestUpdate(i,e,t,r=!1,o){if(i!==void 0){let a=this.constructor;if(r===!1&&(o=this[i]),t??=a.getPropertyOptions(i),!((t.hasChanged??ni)(o,e)||t.useDefault&&t.reflect&&o===this._$Ej?.get(i)&&!this.hasAttribute(a._$Eu(i,t))))return;this.C(i,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(i,e,{useDefault:t,reflect:r,wrapped:o},a){t&&!(this._$Ej??=new Map).has(i)&&(this._$Ej.set(i,a??e??this[i]),o!==!0||a!==void 0)||(this._$AL.has(i)||(this.hasUpdated||t||(e=void 0),this._$AL.set(i,e)),r===!0&&this._$Em!==i&&(this._$Eq??=new Set).add(i))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let i=this.scheduleUpdate();return i!=null&&await i,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,o]of this._$Ep)this[r]=o;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[r,o]of t){let{wrapped:a}=o,H=this[r];a!==!0||this._$AL.has(r)||H===void 0||this.C(r,void 0,o,H)}}let i=!1,e=this._$AL;try{i=this.shouldUpdate(e),i?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw i=!1,this._$EM(),t}i&&this._$AE(e)}willUpdate(i){}_$AE(i){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(i)),this.updated(i)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(i){return!0}update(i){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(i){}firstUpdated(i){}};U5.elementStyles=[],U5.shadowRootOptions={mode:"open"},U5[j4("elementProperties")]=new Map,U5[j4("finalized")]=new Map,fs?.({ReactiveElement:U5}),(N9.reactiveElementVersions??=[]).push("2.1.2");var ie=globalThis,Vi=C=>C,W9=ie.trustedTypes,si=W9?W9.createPolicy("lit-html",{createHTML:C=>C}):void 0,pi="$lit$",u0=`lit$${Math.random().toFixed(9).slice(2)}$`,mi="?"+u0,vs=`<${mi}>`,X0=document,Q4=()=>X0.createComment(""),Y4=C=>C===null||typeof C!="object"&&typeof C!="function",Ce=Array.isArray,xs=C=>Ce(C)||typeof C?.[Symbol.iterator]=="function",Y8=`[ 	
\f\r]`,K4=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Li=/-->/g,li=/>/g,Q0=RegExp(`>|${Y8}(?:([^\\s"'>=/]+)(${Y8}*=${Y8}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Mi=/'/g,di=/"/g,ui=/^(?:script|style|textarea|title)$/i,oe=C=>(i,...e)=>({_$litType$:C,strings:i,values:e}),v=oe(1),g=oe(2),rp=oe(3),J0=Symbol.for("lit-noChange"),b=Symbol.for("lit-nothing"),ci=new WeakMap,Y0=X0.createTreeWalker(X0,129);function hi(C,i){if(!Ce(C)||!C.hasOwnProperty("raw"))throw Error("invalid template strings array");return si!==void 0?si.createHTML(i):i}var gs=(C,i)=>{let e=C.length-1,t=[],r,o=i===2?"<svg>":i===3?"<math>":"",a=K4;for(let H=0;H<e;H++){let n=C[H],V,s,L=-1,l=0;for(;l<n.length&&(a.lastIndex=l,s=a.exec(n),s!==null);)l=a.lastIndex,a===K4?s[1]==="!--"?a=Li:s[1]!==void 0?a=li:s[2]!==void 0?(ui.test(s[2])&&(r=RegExp("</"+s[2],"g")),a=Q0):s[3]!==void 0&&(a=Q0):a===Q0?s[0]===">"?(a=r??K4,L=-1):s[1]===void 0?L=-2:(L=a.lastIndex-s[2].length,V=s[1],a=s[3]===void 0?Q0:s[3]==='"'?di:Mi):a===di||a===Mi?a=Q0:a===Li||a===li?a=K4:(a=Q0,r=void 0);let d=a===Q0&&C[H+1].startsWith("/>")?" ":"";o+=a===K4?n+vs:L>=0?(t.push(V),n.slice(0,L)+pi+n.slice(L)+u0+d):n+u0+(L===-2?H:d)}return[hi(C,o+(C[e]||"<?>")+(i===2?"</svg>":i===3?"</math>":"")),t]},X4=class C{constructor({strings:i,_$litType$:e},t){let r;this.parts=[];let o=0,a=0,H=i.length-1,n=this.parts,[V,s]=gs(i,e);if(this.el=C.createElement(V,t),Y0.currentNode=this.el.content,e===2||e===3){let L=this.el.content.firstChild;L.replaceWith(...L.childNodes)}for(;(r=Y0.nextNode())!==null&&n.length<H;){if(r.nodeType===1){if(r.hasAttributes())for(let L of r.getAttributeNames())if(L.endsWith(pi)){let l=s[a++],d=r.getAttribute(L).split(u0),p=/([.?@])?(.*)/.exec(l);n.push({type:1,index:o,name:p[2],strings:d,ctor:p[1]==="."?J8:p[1]==="?"?ee:p[1]==="@"?te:G3}),r.removeAttribute(L)}else L.startsWith(u0)&&(n.push({type:6,index:o}),r.removeAttribute(L));if(ui.test(r.tagName)){let L=r.textContent.split(u0),l=L.length-1;if(l>0){r.textContent=W9?W9.emptyScript:"";for(let d=0;d<l;d++)r.append(L[d],Q4()),Y0.nextNode(),n.push({type:2,index:++o});r.append(L[l],Q4())}}}else if(r.nodeType===8)if(r.data===mi)n.push({type:2,index:o});else{let L=-1;for(;(L=r.data.indexOf(u0,L+1))!==-1;)n.push({type:7,index:o}),L+=u0.length-1}o++}}static createElement(i,e){let t=X0.createElement("template");return t.innerHTML=i,t}};function W3(C,i,e=C,t){if(i===J0)return i;let r=t!==void 0?e._$Co?.[t]:e._$Cl,o=Y4(i)?void 0:i._$litDirective$;return r?.constructor!==o&&(r?._$AO?.(!1),o===void 0?r=void 0:(r=new o(C),r._$AT(C,e,t)),t!==void 0?(e._$Co??=[])[t]=r:e._$Cl=r),r!==void 0&&(i=W3(C,r._$AS(C,i.values),r,t)),i}var X8=class{constructor(i,e){this._$AV=[],this._$AN=void 0,this._$AD=i,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(i){let{el:{content:e},parts:t}=this._$AD,r=(i?.creationScope??X0).importNode(e,!0);Y0.currentNode=r;let o=Y0.nextNode(),a=0,H=0,n=t[0];for(;n!==void 0;){if(a===n.index){let V;n.type===2?V=new J4(o,o.nextSibling,this,i):n.type===1?V=new n.ctor(o,n.name,n.strings,this,i):n.type===6&&(V=new re(o,this,i)),this._$AV.push(V),n=t[++H]}a!==n?.index&&(o=Y0.nextNode(),a++)}return Y0.currentNode=X0,r}p(i){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(i,t,e),e+=t.strings.length-2):t._$AI(i[e])),e++}},J4=class C{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(i,e,t,r){this.type=2,this._$AH=b,this._$AN=void 0,this._$AA=i,this._$AB=e,this._$AM=t,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let i=this._$AA.parentNode,e=this._$AM;return e!==void 0&&i?.nodeType===11&&(i=e.parentNode),i}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(i,e=this){i=W3(this,i,e),Y4(i)?i===b||i==null||i===""?(this._$AH!==b&&this._$AR(),this._$AH=b):i!==this._$AH&&i!==J0&&this._(i):i._$litType$!==void 0?this.$(i):i.nodeType!==void 0?this.T(i):xs(i)?this.k(i):this._(i)}O(i){return this._$AA.parentNode.insertBefore(i,this._$AB)}T(i){this._$AH!==i&&(this._$AR(),this._$AH=this.O(i))}_(i){this._$AH!==b&&Y4(this._$AH)?this._$AA.nextSibling.data=i:this.T(X0.createTextNode(i)),this._$AH=i}$(i){let{values:e,_$litType$:t}=i,r=typeof t=="number"?this._$AC(i):(t.el===void 0&&(t.el=X4.createElement(hi(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===r)this._$AH.p(e);else{let o=new X8(r,this),a=o.u(this.options);o.p(e),this.T(a),this._$AH=o}}_$AC(i){let e=ci.get(i.strings);return e===void 0&&ci.set(i.strings,e=new X4(i)),e}k(i){Ce(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,r=0;for(let o of i)r===e.length?e.push(t=new C(this.O(Q4()),this.O(Q4()),this,this.options)):t=e[r],t._$AI(o),r++;r<e.length&&(this._$AR(t&&t._$AB.nextSibling,r),e.length=r)}_$AR(i=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);i!==this._$AB;){let t=Vi(i).nextSibling;Vi(i).remove(),i=t}}setConnected(i){this._$AM===void 0&&(this._$Cv=i,this._$AP?.(i))}},G3=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(i,e,t,r,o){this.type=1,this._$AH=b,this._$AN=void 0,this.element=i,this.name=e,this._$AM=r,this.options=o,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=b}_$AI(i,e=this,t,r){let o=this.strings,a=!1;if(o===void 0)i=W3(this,i,e,0),a=!Y4(i)||i!==this._$AH&&i!==J0,a&&(this._$AH=i);else{let H=i,n,V;for(i=o[0],n=0;n<o.length-1;n++)V=W3(this,H[t+n],e,n),V===J0&&(V=this._$AH[n]),a||=!Y4(V)||V!==this._$AH[n],V===b?i=b:i!==b&&(i+=(V??"")+o[n+1]),this._$AH[n]=V}a&&!r&&this.j(i)}j(i){i===b?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,i??"")}},J8=class extends G3{constructor(){super(...arguments),this.type=3}j(i){this.element[this.name]=i===b?void 0:i}},ee=class extends G3{constructor(){super(...arguments),this.type=4}j(i){this.element.toggleAttribute(this.name,!!i&&i!==b)}},te=class extends G3{constructor(i,e,t,r,o){super(i,e,t,r,o),this.type=5}_$AI(i,e=this){if((i=W3(this,i,e,0)??b)===J0)return;let t=this._$AH,r=i===b&&t!==b||i.capture!==t.capture||i.once!==t.once||i.passive!==t.passive,o=i!==b&&(t===b||r);r&&this.element.removeEventListener(this.name,this,t),o&&this.element.addEventListener(this.name,this,i),this._$AH=i}handleEvent(i){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,i):this._$AH.handleEvent(i)}},re=class{constructor(i,e,t){this.element=i,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(i){W3(this,i)}};var bs=ie.litHtmlPolyfillSupport;bs?.(X4,J4),(ie.litHtmlVersions??=[]).push("3.3.3");var Ai=(C,i,e)=>{let t=e?.renderBefore??i,r=t._$litPart$;if(r===void 0){let o=e?.renderBefore??null;t._$litPart$=r=new J4(i.insertBefore(Q4(),o),o,void 0,e??{})}return r._$AI(C),r};var ae=globalThis,P2=class extends U5{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let i=super.createRenderRoot();return this.renderOptions.renderBefore??=i.firstChild,i}update(i){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(i),this._$Do=Ai(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return J0}};P2._$litElement$=!0,P2.finalized=!0,ae.litElementHydrateSupport?.({LitElement:P2});var ys=ae.litElementPolyfillSupport;ys?.({LitElement:P2});(ae.litElementVersions??=[]).push("4.2.2");function R(C,i="icon"){return v`<svg class=${i} viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d=${C}></path></svg>`}var e7=(C,i,e)=>Math.min(e,Math.max(i,C));function fi(C,i){customElements.get(C)||customElements.define(C,i)}var t7=class extends P2{constructor(){super();this.onDown=e=>{if(this.disabled)return;let t=e.currentTarget;t.setPointerCapture(e.pointerId);let r=e.clientX,o=e.clientY,a=e.pointerType==="mouse",H=L=>{if(!a){if(Math.abs(L.clientY-o)>8&&Math.abs(L.clientY-o)>Math.abs(L.clientX-r)){V(!1);return}Math.abs(L.clientX-r)>4&&(a=!0)}a&&(this._drag=this.valueAt(L.clientX),this.emit("value-changing",this._drag))},n=L=>{this._drag=this.valueAt(L.clientX),V(!0)},V=L=>{t.removeEventListener("pointermove",H),t.removeEventListener("pointerup",n),t.removeEventListener("pointercancel",s),L&&this._drag!==void 0&&this._drag!==this.value&&(this.value=this._drag,this.emit("value-changed",this._drag)),this._drag=void 0},s=()=>V(!1);t.addEventListener("pointermove",H),t.addEventListener("pointerup",n),t.addEventListener("pointercancel",s),a&&(this._drag=this.valueAt(e.clientX),this.emit("value-changing",this._drag))};this.onKey=e=>{let t=Math.max(this.step,(this.max-this.min)/10),r={ArrowRight:this.step,ArrowUp:this.step,ArrowLeft:-this.step,ArrowDown:-this.step,PageUp:t,PageDown:-t},o;e.key in r?o=this.value+r[e.key]:e.key==="Home"?o=this.min:e.key==="End"&&(o=this.max),o!==void 0&&(e.preventDefault(),o=e7(Math.round(o/this.step)*this.step,this.min,this.max),o!==this.value&&(this.value=o,this.emit("value-changed",o)))};this.min=0,this.max=100,this.step=1,this.value=0,this.segments=!1,this.disabled=!1,this.label="",this.unit="",this.inline=!1,this.novalue=!1,this._drag=void 0}get shown(){return this._drag??this.value}frac(e){return this.max===this.min?0:(e7(e,this.min,this.max)-this.min)/(this.max-this.min)}valueAt(e){let t=this.renderRoot.querySelector(".track").getBoundingClientRect(),r=e7((e-t.left)/t.width,0,1);if(this.segments){let a=Math.round((this.max-this.min)/this.step)+1,H=e7(Math.floor(r*a),0,a-1);return this.min+H*this.step}let o=this.min+r*(this.max-this.min);return e7(Math.round(o/this.step)*this.step,this.min,this.max)}emit(e,t){this.dispatchEvent(new CustomEvent(e,{detail:{value:t},bubbles:!0,composed:!0}))}render(){let e=this.shown,t=this.frac(e),r=o=>this.step<1?o.toFixed(1):String(Math.round(o));if(this.segments){let o=Math.round((this.max-this.min)/this.step)+1,a=Array.from({length:o},(H,n)=>this.min+n*this.step);return v`<div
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
          ${a.map(H=>v`<div class="seg ${H<=e?"on":""} ${H===e?"cur":""}"></div>`)}
        </div>
      </div>`}return v`<div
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
      ${this.marker!==void 0&&!Number.isNaN(this.marker)?v`<div class="marker" style="left:${(this.frac(this.marker)*100).toFixed(2)}%"></div>`:b}
      <div class="thumb" style="left:${(t*100).toFixed(2)}%"></div>
      <div class="text">
        <span>${this.inline?this.label:""}</span><span class="v">${this.novalue&&this._drag===void 0?"":`${r(e)}${this.unit}`}</span>
      </div>
    </div>`}willUpdate(e){e.has("value")&&this._drag}};t7.properties={min:{type:Number},max:{type:Number},step:{type:Number},value:{type:Number},marker:{type:Number},segments:{type:Boolean},disabled:{type:Boolean,reflect:!0},label:{type:String},unit:{type:String},inline:{type:Boolean},novalue:{type:Boolean},_drag:{state:!0}},t7.styles=U`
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
  `;fi("aa-slider",t7);var r7=class extends P2{constructor(){super(),this.options=[],this.value="",this.disabled=!1,this.label=""}render(){let i=this.options.length||1,e=this.options.findIndex(t=>t.value===this.value);return v`<div class="wrap" role="radiogroup" aria-label=${this.label}>
      ${e>=0?v`<div
            class="hl"
            style="left:calc(4px + (100% - 8px) * ${e} / ${i});width:calc((100% - 8px) / ${i} - 2px)"
          ></div>`:b}
      ${this.options.map(t=>v`<button
          class=${t.value===this.value?"sel":""}
          role="radio"
          aria-checked=${t.value===this.value?"true":"false"}
          ?disabled=${t.disabled}
          title=${t.label}
          @click=${()=>this.pick(t.value)}
        >
          ${t.icon?g`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d=${t.icon}></path></svg>`:b}
          <span>${t.label}</span>
        </button>`)}
    </div>`}pick(i){i!==this.value&&(this.value=i,this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:i},bubbles:!0,composed:!0})))}};r7.properties={options:{attribute:!1},value:{type:String},disabled:{type:Boolean,reflect:!0},label:{type:String}},r7.styles=U`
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
  `;fi("aa-segmented",r7);var vi;async function Ss(){customElements.get("ha-form")||(vi??=(async()=>{try{await(await(await window.loadCardHelpers?.())?.createCardElement({type:"entities",entities:[]}))?.constructor?.getConfigElement?.()}catch{}})(),await vi)}var _s={device:"Device",entity:"Primary entity (optional, instead of device)",name:"Name (optional)",show_header:"Show header",show_stats:"Show readouts",show_controls:"Show controls",animations:"Animations",demo:"Demo mode (simulated data)",stage_tap:"Tapping the appliance",layout:"Layout",entities:"Entity overrides"};function xi(C,i){if(customElements.get(C))return;class e extends P2{constructor(){super();this.computeLabel=o=>i.roles.find(H=>H.name===o.name)?.label??i.labels?.[o.name]??_s[o.name]??o.title??o.name;this.computeHelper=o=>i.helpers?.[o.name];this.changed=o=>{o.stopPropagation();let a={...o.detail.value},H={show_header:!0,show_stats:!0,show_controls:!0,animations:!0,stage_tap:"more-info",demo:!1};for(let[n,V]of Object.entries(H))a[n]===V&&delete a[n];if(a.entities){let n=Object.fromEntries(Object.entries(a.entities).filter(([,V])=>!!V));Object.keys(n).length?a.entities=n:delete a.entities}a.name||delete a.name,this._config=a,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:a},bubbles:!0,composed:!0}))};this._ready=!!customElements.get("ha-form"),this._ready||Ss().then(()=>this._ready=!0)}setConfig(o){this._config=o}schema(){return[{name:"device",selector:{device:{filter:i.integrations.map(a=>({integration:a}))}}},{name:"name",selector:{text:{}}},{type:"grid",name:"",schema:[{name:"show_header",selector:{boolean:{}}},{name:"show_stats",selector:{boolean:{}}},{name:"show_controls",selector:{boolean:{}}},{name:"animations",selector:{boolean:{}}}]},{name:"stage_tap",selector:{select:{mode:"dropdown",options:[{value:"more-info",label:"Open details"},{value:"toggle",label:"Toggle power"},{value:"none",label:"Nothing"}]}}},...i.extra??[],{type:"expandable",name:"entities",title:"Entity overrides (only if auto-detection picks the wrong one)",schema:i.roles.map(a=>({name:a.name,selector:{entity:{domain:a.domain}}}))},{name:"demo",selector:{boolean:{}}}]}render(){if(!this.hass||!this._config)return b;if(!this._ready)return v`<div class="hint">Loading editor…</div>`;let o={show_header:!0,show_stats:!0,show_controls:!0,animations:!0,stage_tap:"more-info",...this._config};return v`
        <div class="hint">
          Pick your device and the card finds its entities automatically. Overrides are only needed for renamed or
          template entities.
        </div>
        <ha-form
          .hass=${this.hass}
          .data=${o}
          .schema=${this.schema()}
          .computeLabel=${this.computeLabel}
          .computeHelper=${this.computeHelper}
          @value-changed=${this.changed}
        ></ha-form>
      `}}e.properties={hass:{attribute:!1},_config:{state:!0},_ready:{state:!0}},e.styles=U`
      .hint {
        color: var(--secondary-text-color);
        font-size: 0.85rem;
        margin: 4px 0 12px;
      }
    `,customElements.define(C,e)}var Zs="unavailable",ws="unknown";function G(C){return!!C&&C.state!==Zs&&C.state!==ws}function gi(C,i){let[e,t]=i.split(".",2);return{entityId:i,domain:e,objectId:t??"",reg:C.entities?.[i],state:C.states[i]}}function bi(C,i){if(i.device&&C.devices?.[i.device])return i.device;if(i.entity)return C.entities?.[i.entity]?.device_id}function G2(C,i){let e=[];for(let t of Object.values(C.entities??{}))t.device_id===i&&C.states[t.entity_id]&&e.push(gi(C,t.entity_id));return e}function He(C,i){let e=i.split(".",2)[1];return e?Object.keys(C.states).filter(t=>t.split(".",2)[1]?.startsWith(e)).map(t=>gi(C,t)):[]}function $s(C,i){if(!i.domains.includes(C.domain)||i.platforms&&C.reg?.platform&&!i.platforms.includes(C.reg.platform)||i.filter&&!i.filter(C))return 0;let e=0,t=C.reg?.translation_key;t&&i.keys?.includes(t)&&(e+=100);let r=C.state?.attributes.device_class;r&&i.deviceClasses?.includes(r)&&(e+=30),i.patterns?.some(H=>H.test(C.objectId))&&(e+=40);let o=C.reg?.name??C.state?.attributes.friendly_name??"";o&&i.names?.some(H=>H.test(o))&&(e+=20);let a=C.state?.attributes.unit_of_measurement;return e>0&&a&&i.units?.includes(a)&&(e+=5),e===0&&i.anyOfDomain&&(e=1),e>0&&C.reg?.hidden&&(e-=2),e}function ne(C,i,e,t={}){let r={},o=new Set;for(let[a,H]of Object.entries(t))H&&(r[a]=H,o.add(H));for(let a of Object.keys(e)){if(r[a])continue;let H=e[a],n,V=0;for(let s of i){if(!H.shared&&o.has(s.entityId))continue;let L=$s(s,H);L>V&&(n=s,V=L)}n&&(r[a]=n.entityId,H.shared||o.add(n.entityId))}return r}function X1(C,i,e){let t=new Map;for(let o of Object.values(C.entities??{}))!o.device_id||!o.platform||!i.includes(o.platform)||t.set(o.device_id,!0);let r=[];for(let o of t.keys()){let a=C.devices?.[o];if(!a)continue;let H={manufacturer:(a.manufacturer??"").toLowerCase(),model:(a.model??"").toLowerCase(),modelId:(a.model_id??"").toLowerCase(),name:(a.name_by_user??a.name??"").toLowerCase()};e(H)&&r.push(o)}return r}function yi(C,i){if(!i)return;let e=C.devices?.[i];return e&&(e.name_by_user||e.name)||void 0}var U9=new Set,q9=0,G9=0;function Si(C){let i=G9?Math.min((C-G9)/1e3,.1):.016666666666666666;G9=C;for(let e of U9)try{e(i,C)}catch(t){console.error("[animated-appliances] frame error",t)}q9=U9.size?requestAnimationFrame(Si):0,q9||(G9=0)}function _i(C){return U9.add(C),q9||(q9=requestAnimationFrame(Si)),()=>{U9.delete(C)}}var Zi=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,j9=class{constructor(i,e){this.el=i;this.cb=e;this.inView=!1;this.onDoc=()=>this.emit();this.visible=!1}start(){if(typeof IntersectionObserver>"u"){this.inView=!0,this.emit();return}this.io=new IntersectionObserver(i=>{for(let e of i)this.inView=e.isIntersecting;this.emit()},{rootMargin:"64px"}),this.io.observe(this.el),document.addEventListener("visibilitychange",this.onDoc)}stop(){this.io?.disconnect(),this.io=void 0,document.removeEventListener("visibilitychange",this.onDoc),this.inView=!1,this.emit()}emit(){let i=this.inView&&document.visibilityState!=="hidden";i!==this.visible&&(this.visible=i,this.cb(i))}},K9=class{constructor(i=0,e=6){this.speed=e;this.value=i}step(i,e){let t=1-Math.exp(-this.speed*e);return this.value+=(i-this.value)*t,Math.abs(i-this.value)<1e-4&&(this.value=i),this.value}};function q5(C,i=0){let e=Math.floor(C),t=C-e,r=a=>{let H=Math.sin((a+i*57.13)*127.1)*43758.5453;return H-Math.floor(H)},o=t*t*(3-2*t);return(r(e)*(1-o)+r(e+1)*o)*2-1}var Ve=class{constructor(i){this.cfg=i;this.particles=[];this.carry=0}},wi=new Map;function ks(C,i){let e=`${i}|${C}`,t=wi.get(e);if(t)return t;t=document.createElement("canvas");let r=64;t.width=t.height=r;let o=t.getContext("2d");if(i==="drop"){let a=o.createRadialGradient(r*.42,r*.4,1,r/2,r/2,r/2);a.addColorStop(0,"rgba(255,255,255,0.95)"),a.addColorStop(.25,`rgba(${C},0.9)`),a.addColorStop(.85,`rgba(${C},0.55)`),a.addColorStop(1,`rgba(${C},0)`),o.fillStyle=a,o.beginPath(),o.arc(r/2,r/2,r/2,0,Math.PI*2),o.fill()}else{let a=o.createRadialGradient(r/2,r/2,0,r/2,r/2,r/2),H=i==="puff";a.addColorStop(0,`rgba(${C},1)`),a.addColorStop(H?.35:.5,`rgba(${C},${H?.55:.8})`),a.addColorStop(H?.7:.85,`rgba(${C},${H?.18:.2})`),a.addColorStop(1,`rgba(${C},0)`),o.fillStyle=a,o.fillRect(0,0,r,r)}return wi.set(e,t),t}var A5=(C,i)=>C+Math.random()*(i-C),Q9=class{constructor(i,e,t){this.canvas=i;this.vbW=e;this.vbH=t;this.emitters=new Map;this.scale=1;this.dpr=1;this.time=0;this.ctx=i.getContext("2d"),this.resize()}resize(){let i=this.canvas.getBoundingClientRect();this.dpr=Math.min(window.devicePixelRatio||1,2);let e=Math.max(1,Math.round(i.width*this.dpr)),t=Math.max(1,Math.round(i.height*this.dpr));this.canvas.width!==e&&(this.canvas.width=e),this.canvas.height!==t&&(this.canvas.height=t),this.scale=e/this.vbW,this.vbH}set(i,e){let t=this.emitters.get(i);if(!e){t&&(t.cfg={...t.cfg,rate:0});return}t?t.cfg=e:this.emitters.set(i,new Ve(e))}get active(){for(let i of this.emitters.values())if(i.cfg.rate>0||i.particles.length)return!0;return!1}clear(){for(let i of this.emitters.values())i.particles.length=0;this.draw()}burst(i,e=1,t){let r=this.emitters.get(i);if(!r)return;let o=r.cfg;for(let a=0;a<e;a++){let H=o.angle+A5(-(o.cone??0),o.cone??0),n=A5(o.speed[0],o.speed[1]);r.particles.push({x:(t?.x??o.x)+A5(-(o.spreadX??0),o.spreadX??0),y:(t?.y??o.y)+A5(-(o.spreadY??0),o.spreadY??0),vx:Math.cos(H)*n,vy:Math.sin(H)*n,age:0,life:A5(o.life[0],o.life[1]),seed:Math.random()*1e3})}}prewarm(i,e=1/30){for(let t=0;t<i;t+=e)this.update(e)}update(i){this.time+=i;for(let e of this.emitters.values()){let t=e.cfg;for(e.carry+=t.rate*i;e.carry>=1;){e.carry-=1;let V=t.angle+A5(-(t.cone??0),t.cone??0),s=A5(t.speed[0],t.speed[1]);e.particles.push({x:t.x+A5(-(t.spreadX??0),t.spreadX??0),y:t.y+A5(-(t.spreadY??0),t.spreadY??0),vx:Math.cos(V)*s,vy:Math.sin(V)*s,age:0,life:A5(t.life[0],t.life[1]),seed:Math.random()*1e3})}let r=t.drag??0,o=t.gravity?.[0]??0,a=t.gravity?.[1]??0,H=t.turbulence??0,n=[];for(let V of e.particles){if(V.age+=i,V.age>=V.life)continue;let s=Math.max(0,1-r*i);V.vx=V.vx*s+o*i,V.vy=V.vy*s+a*i,H&&(V.vx+=q5(this.time*.9+V.seed,1)*H*i*4,V.vy+=q5(this.time*.7+V.seed,2)*H*i*1.5),V.x+=V.vx*i,V.y+=V.vy*i,!(t.floorY!==void 0&&V.y>t.floorY)&&n.push(V)}e.particles=n}}draw(){let i=this.ctx;if(!i)return;i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,this.canvas.width,this.canvas.height);let e=this.scale;for(let t of this.emitters.values()){let r=t.cfg;if(!t.particles.length)continue;if(i.save(),r.clip&&(i.beginPath(),i.rect(r.clip[0]*e,r.clip[1]*e,r.clip[2]*e,r.clip[3]*e),i.clip()),r.clipPath&&(i.setTransform(e,0,0,e,0,0),i.clip(r.clipPath),i.setTransform(1,0,0,1,0,0)),r.clipOut){let a=new Path2D;a.rect(-1e5,-1e5,2e5,2e5),a.addPath(r.clipOut),i.setTransform(e,0,0,e,0,0),i.clip(a,"evenodd"),i.setTransform(1,0,0,1,0,0)}i.globalCompositeOperation=r.blend??"source-over";let o=r.fadeIn??.15;if(r.kind==="ring"){let a=r.squash??1,H=(r.width??.8)*e;for(let n of t.particles){let V=n.age/n.life,s=r.alpha*(V<o?V/o:Math.pow(1-(V-o)/(1-o),1.6));if(s<=.004)continue;let L=(r.size[0]+(r.size[1]-r.size[0])*(1-Math.pow(1-V,2)))*e;i.lineWidth=H,i.strokeStyle=`rgba(${r.color},${Math.min(1,s).toFixed(3)})`,i.beginPath(),i.ellipse(n.x*e,n.y*e,L,L*a,0,0,Math.PI*2),i.stroke(),L>H*3&&(i.strokeStyle=`rgba(0,0,0,${Math.min(1,s*.35).toFixed(3)})`,i.beginPath(),i.ellipse(n.x*e,n.y*e,L-H*1.6,(L-H*1.6)*a,0,0,Math.PI*2),i.stroke())}}else if(r.kind==="streak"){i.lineCap="round";for(let a of t.particles){let H=a.age/a.life,n=r.alpha*(H<o?H/o:1-(H-o)/(1-o));if(n<=.004)continue;let V=r.trail??.11,s=(r.size[0]+(r.size[1]-r.size[0])*H)*e,L=a.x*e,l=a.y*e,d=(a.x-a.vx*V)*e,p=(a.y-a.vy*V)*e,c=i.createLinearGradient(d,p,L,l);c.addColorStop(0,`rgba(${r.color},0)`),c.addColorStop(1,`rgba(${r.color},${Math.min(1,n).toFixed(3)})`),i.strokeStyle=c,i.lineWidth=Math.max(.6,s),i.beginPath(),i.moveTo(d,p),i.lineTo(L,l),i.stroke()}}else{let a=ks(r.color,r.kind);for(let H of t.particles){let n=H.age/H.life,V=r.alpha*(n<o?n/o:Math.pow(1-(n-o)/(1-o),1.2));if(V<=.003)continue;let s=(r.size[0]+(r.size[1]-r.size[0])*Math.sqrt(n))*e;if(i.globalAlpha=Math.min(1,V),r.kind==="drop"){let L=Math.min(1.8,1+Math.abs(H.vy)/260);i.drawImage(a,H.x*e-s,H.y*e-s*L,s*2,s*2*L)}else i.drawImage(a,H.x*e-s,H.y*e-s,s*2,s*2)}i.globalAlpha=1}i.restore()}}};var _1=U`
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
`;var $i="M9,5A4,4 0 0,1 13,9A4,4 0 0,1 9,13A4,4 0 0,1 5,9A4,4 0 0,1 9,5M9,15C11.67,15 17,16.34 17,19V21H1V19C1,16.34 6.33,15 9,15M16.76,5.36C18.78,7.56 18.78,10.61 16.76,12.63L15.08,10.94C15.92,9.76 15.92,8.23 15.08,7.05L16.76,5.36M20.07,2C24,6.05 23.97,12.11 20.07,16L18.44,14.37C21.21,11.19 21.21,6.65 18.44,3.63L20.07,2Z";var Y9="M19,18.31V20A2,2 0 0,1 17,22H7A2,2 0 0,1 5,20V16.3C4.54,16.12 3.95,16 3,16A1,1 0 0,1 2,15A1,1 0 0,1 3,14C3.82,14 4.47,14.08 5,14.21V12.3C4.54,12.12 3.95,12 3,12A1,1 0 0,1 2,11A1,1 0 0,1 3,10C3.82,10 4.47,10.08 5,10.21V8.3C4.54,8.12 3.95,8 3,8A1,1 0 0,1 2,7A1,1 0 0,1 3,6C3.82,6 4.47,6.08 5,6.21V4A2,2 0 0,1 7,2H17A2,2 0 0,1 19,4V6.16C20.78,6.47 21.54,7.13 21.71,7.29C22.1,7.68 22.1,8.32 21.71,8.71C21.32,9.1 20.8,9.09 20.29,8.71V8.71C20.29,8.71 19.25,8 17,8C15.74,8 14.91,8.41 13.95,8.9C12.91,9.41 11.74,10 10,10C9.64,10 9.31,10 9,9.96V7.95C9.3,8 9.63,8 10,8C11.26,8 12.09,7.59 13.05,7.11C14.09,6.59 15.27,6 17,6V4H7V20H17V18C18.5,18 18.97,18.29 19,18.31M17,10C15.27,10 14.09,10.59 13.05,11.11C12.09,11.59 11.26,12 10,12C9.63,12 9.3,12 9,11.95V13.96C9.31,14 9.64,14 10,14C11.74,14 12.91,13.41 13.95,12.9C14.91,12.42 15.74,12 17,12C19.25,12 20.29,12.71 20.29,12.71V12.71C20.8,13.1 21.32,13.1 21.71,12.71C22.1,12.32 22.1,11.69 21.71,11.29C21.5,11.08 20.25,10 17,10M17,14C15.27,14 14.09,14.59 13.05,15.11C12.09,15.59 11.26,16 10,16C9.63,16 9.3,16 9,15.95V17.96C9.31,18 9.64,18 10,18C11.74,18 12.91,17.41 13.95,16.9C14.91,16.42 15.74,16 17,16C19.25,16 20.29,16.71 20.29,16.71V16.71C20.8,17.1 21.32,17.1 21.71,16.71C22.1,16.32 22.1,15.69 21.71,15.29C21.5,15.08 20.25,14 17,14Z";var se="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z";var X9="M16,20H20V16H16M16,14H20V10H16M10,8H14V4H10M16,8H20V4H16M10,14H14V10H10M4,14H8V10H4M4,20H8V16H4M10,20H14V16H10M4,8H8V4H4V8Z";var ki="M7 7.76V16.25H11.08L11.68 15.34C12.84 13.55 14.93 12.75 16.47 12.75C17 12.75 17.45 12.84 17.79 13C18.7 13.41 18.95 14.18 19 14.74C19.08 15.87 18.5 17.03 17.5 17.71C16.6 18.33 14.44 19 11.87 19C10.12 19 7.61 18.69 5.12 17.3C5.41 14.85 6 10.88 7 7.76M7 3C4 7.09 3 18.34 3 18.34C5.9 20.31 9.08 21 11.87 21C14.86 21 17.39 20.21 18.64 19.36C21.64 17.32 21.94 12.71 18.64 11.18C18 10.89 17.26 10.75 16.47 10.75C14.17 10.75 11.5 11.96 10 14.25H9V7.09H11L12 4L7 3Z";var Oi="M9,4H15V12H19.84L12,19.84L4.16,12H9V4Z";var Ti="M22,4V2H2V4H11V18.17L5.5,12.67L4.08,14.08L12,22L19.92,14.08L18.5,12.67L13,18.17V4H22Z";var Ri="M2,20V22H22V20H13V5.83L18.5,11.33L19.92,9.92L12,2L4.08,9.92L5.5,11.33L11,5.83V20H2Z";var i7="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z";var Pi="M15,20H9V12H4.16L12,4.16L19.84,12H15V20Z";var e3="M12,6V9L16,5L12,1V4A8,8 0 0,0 4,12C4,13.57 4.46,15.03 5.24,16.26L6.7,14.8C6.25,13.97 6,13 6,12A6,6 0 0,1 12,6M18.76,7.74L17.3,9.2C17.74,10.04 18,11 18,12A6,6 0 0,1 12,18V15L8,19L12,23V20A8,8 0 0,0 20,12C20,10.43 19.54,8.97 18.76,7.74Z";var U3="M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.67C6,21.4 6.6,22 7.33,22H16.67A1.33,1.33 0 0,0 18,20.67V5.33C18,4.6 17.4,4 16.67,4Z";var r5="M14 20H6V6H14M14.67 4H13V2H7V4H5.33C4.6 4 4 4.6 4 5.33V20.67C4 21.4 4.6 22 5.33 22H14.67C15.4 22 16 21.4 16 20.67V5.33C16 4.6 15.4 4 14.67 4M21 7H19V13H21V8M21 15H19V17H21V15Z";var Le="M10,21H14A2,2 0 0,1 12,23A2,2 0 0,1 10,21M21,19V20H3V19L5,17V11C5,7.9 7.03,5.17 10,4.29C10,4.19 10,4.1 10,4A2,2 0 0,1 12,2A2,2 0 0,1 14,4C14,4.1 14,4.19 14,4.29C16.97,5.17 19,7.9 19,11V17L21,19M17,11A5,5 0 0,0 12,6A5,5 0 0,0 7,11V18H17V11M19.75,3.19L18.33,4.61C20.04,6.3 21,8.6 21,11H23C23,8.07 21.84,5.25 19.75,3.19M1,11H3C3,8.6 3.96,6.3 5.67,4.61L4.25,3.19C2.16,5.25 1,8.07 1,11Z";var Fi="M14.88,16.29L13,18.17V14.41M13,5.83L14.88,7.71L13,9.58M17.71,7.71L12,2H11V9.58L6.41,5L5,6.41L10.59,12L5,17.58L6.41,19L11,14.41V22H12L17.71,16.29L13.41,12L17.71,7.71Z";var le="M13,5.83L14.88,7.71L13.28,9.31L14.69,10.72L17.71,7.7L12,2H11V7.03L13,9.03M5.41,4L4,5.41L10.59,12L5,17.59L6.41,19L11,14.41V22H12L16.29,17.71L18.59,20L20,18.59M13,18.17V14.41L14.88,16.29";var Bi="M8,14A3,3 0 0,1 5,17A3,3 0 0,1 2,14C2,13.23 2.29,12.53 2.76,12C2.29,11.47 2,10.77 2,10A3,3 0 0,1 5,7A3,3 0 0,1 8,10C9.33,10.08 10.67,10.17 12,10.17C13.33,10.17 14.67,10.08 16,10A3,3 0 0,1 19,7A3,3 0 0,1 22,10C22,10.77 21.71,11.47 21.24,12C21.71,12.53 22,13.23 22,14A3,3 0 0,1 19,17A3,3 0 0,1 16,14C14.67,13.92 13.33,13.83 12,13.83C10.67,13.83 9.33,13.92 8,14Z";var h0="M15,13H16.5V15.82L18.94,17.23L18.19,18.53L15,16.69V13M19,8H5V19H9.67C9.24,18.09 9,17.07 9,16A7,7 0 0,1 16,9C17.07,9 18.09,9.24 19,9.67V8M5,21C3.89,21 3,20.1 3,19V5C3,3.89 3.89,3 5,3H6V1H8V3H16V1H18V3H19A2,2 0 0,1 21,5V11.1C22.24,12.36 23,14.09 23,16A7,7 0 0,1 16,23C14.09,23 12.36,22.24 11.1,21H5M16,11.15A4.85,4.85 0 0,0 11.15,16C11.15,18.68 13.32,20.85 16,20.85A4.85,4.85 0 0,0 20.85,16C20.85,13.32 18.68,11.15 16,11.15Z";var C7="M9,10V12H7V10H9M13,10V12H11V10H13M17,10V12H15V10H17M19,3A2,2 0 0,1 21,5V19A2,2 0 0,1 19,21H5C3.89,21 3,20.1 3,19V5A2,2 0 0,1 5,3H6V1H8V3H16V1H18V3H19M19,19V8H5V19H19M9,14V16H7V14H9M13,14V16H11V14H13M17,14V16H15V14H17Z";var J9="M4,4H7L9,2H15L17,4H20A2,2 0 0,1 22,6V18A2,2 0 0,1 20,20H4A2,2 0 0,1 2,18V6A2,2 0 0,1 4,4M12,7A5,5 0 0,0 7,12A5,5 0 0,0 12,17A5,5 0 0,0 17,12A5,5 0 0,0 12,7M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9Z";var Ei="M18.92 2C18.72 1.42 18.16 1 17.5 1H6.5C5.84 1 5.29 1.42 5.08 2L3 8V16C3 16.55 3.45 17 4 17H5C5.55 17 6 16.55 6 16V15H18V16C18 16.55 18.45 17 19 17H20C20.55 17 21 16.55 21 16V8L18.92 2M6.5 12C5.67 12 5 11.33 5 10.5S5.67 9 6.5 9 8 9.67 8 10.5 7.33 12 6.5 12M17.5 12C16.67 12 16 11.33 16 10.5S16.67 9 17.5 9 19 9.67 19 10.5 18.33 12 17.5 12M5 7L6.5 2.5H17.5L19 7H5M7 20H11V18L17 21H13V23L7 20Z";var o7="M3,6H21V18H3V6M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9M7,8A2,2 0 0,1 5,10V14A2,2 0 0,1 7,16H17A2,2 0 0,1 19,14V10A2,2 0 0,1 17,8H7Z";var Di="M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3M19,5V19H5V5H19Z";var zi="M10,17L5,12L6.41,10.58L10,14.17L17.59,6.58L19,8M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3Z";var q3="M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z";var a7="M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z";var H7="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z";var j3="M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z";var e6="M12,1C8.14,1 5,4.14 5,8A7,7 0 0,0 12,15C15.86,15 19,11.87 19,8C19,4.14 15.86,1 12,1M12,3.15C14.67,3.15 16.85,5.32 16.85,8C16.85,10.68 14.67,12.85 12,12.85A4.85,4.85 0 0,1 7.15,8A4.85,4.85 0 0,1 12,3.15M11,5V8.69L14.19,10.53L14.94,9.23L12.5,7.82V5M15,16V19H3V21H15V24L19,20M19,20V24H21V16H19";var Me="M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z";var de="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";var Ii="M13.03 18C13.08 18.7 13.24 19.38 13.5 20H6.5C5 20 3.69 19.5 2.61 18.43C1.54 17.38 1 16.09 1 14.58C1 13.28 1.39 12.12 2.17 11.1S4 9.43 5.25 9.15C5.67 7.62 6.5 6.38 7.75 5.43S10.42 4 12 4C13.95 4 15.6 4.68 16.96 6.04C18.32 7.4 19 9.05 19 11C19.04 11 19.07 11 19.1 11C18.36 11.07 17.65 11.23 17 11.5V11C17 9.62 16.5 8.44 15.54 7.46C14.56 6.5 13.38 6 12 6S9.44 6.5 8.46 7.46C7.5 8.44 7 9.62 7 11H6.5C5.53 11 4.71 11.34 4.03 12.03C3.34 12.71 3 13.53 3 14.5S3.34 16.29 4.03 17C4.71 17.66 5.53 18 6.5 18H13.03M19 13.5V12L16.75 14.25L19 16.5V15C20.38 15 21.5 16.12 21.5 17.5C21.5 17.9 21.41 18.28 21.24 18.62L22.33 19.71C22.75 19.08 23 18.32 23 17.5C23 15.29 21.21 13.5 19 13.5M19 20C17.62 20 16.5 18.88 16.5 17.5C16.5 17.1 16.59 16.72 16.76 16.38L15.67 15.29C15.25 15.92 15 16.68 15 17.5C15 19.71 16.79 21.5 19 21.5V23L21.25 20.75L19 18.5V20Z";var ce="M22.11 21.46L2.39 1.73L1.11 3L4.3 6.19L3.53 6.62C3.21 6.79 3 7.12 3 7.5V16.5C3 16.88 3.21 17.21 3.53 17.38L11.43 21.82C11.59 21.94 11.79 22 12 22S12.41 21.94 12.57 21.82L17.28 19.17L20.84 22.73L22.11 21.46M5 15.91V9.21L10.29 12.18L11 12.89V19.29L5 15.91M13 19.29V14.89L15.82 17.7L13 19.29M9 5.82L7.56 4.36L11.43 2.18C11.59 2.06 11.79 2 12 2S12.41 2.06 12.57 2.18L20.47 6.62C20.79 6.79 21 7.12 21 7.5V16.5C21 16.85 20.82 17.16 20.53 17.33L19 15.8V9.21L14.78 11.58L13.31 10.11L17.96 7.5L12 4.15L9 5.82Z";var Ni="M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19M8,9H16V19H8V9M15.5,4L14.5,3H9.5L8.5,4H5V6H19V4H15.5Z";var Wi="M12,3C10.89,3 10,3.89 10,5H3V19H2V21H22V19H21V5C21,3.89 20.11,3 19,3H12M12,5H19V19H12V5M5,11H7V13H5V11Z";var pe="M16,12A2,2 0 0,1 18,10A2,2 0 0,1 20,12A2,2 0 0,1 18,14A2,2 0 0,1 16,12M10,12A2,2 0 0,1 12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12M4,12A2,2 0 0,1 6,10A2,2 0 0,1 8,12A2,2 0 0,1 6,14A2,2 0 0,1 4,12Z";var n7="M12,11A1,1 0 0,0 11,12A1,1 0 0,0 12,13A1,1 0 0,0 13,12A1,1 0 0,0 12,11M12.5,2C17,2 17.11,5.57 14.75,6.75C13.76,7.24 13.32,8.29 13.13,9.22C13.61,9.42 14.03,9.73 14.35,10.13C18.05,8.13 22.03,8.92 22.03,12.5C22.03,17 18.46,17.1 17.28,14.73C16.78,13.74 15.72,13.3 14.79,13.11C14.59,13.59 14.28,14 13.88,14.34C15.87,18.03 15.08,22 11.5,22C7,22 6.91,18.42 9.27,17.24C10.25,16.75 10.69,15.71 10.89,14.79C10.4,14.59 9.97,14.27 9.65,13.87C5.96,15.85 2,15.07 2,11.5C2,7 5.56,6.89 6.74,9.26C7.24,10.25 8.29,10.68 9.22,10.87C9.41,10.39 9.73,9.97 10.14,9.65C8.15,5.96 8.94,2 12.5,2Z";var me="M18,9H16V7H18M18,13H16V11H18M18,17H16V15H18M8,9H6V7H8M8,13H6V11H8M8,17H6V15H8M18,3V5H16V3H8V5H6V3H4V21H6V19H8V21H16V19H18V21H20V3H18Z";var j5="M17.66 11.2C17.43 10.9 17.15 10.64 16.89 10.38C16.22 9.78 15.46 9.35 14.82 8.72C13.33 7.26 13 4.85 13.95 3C13 3.23 12.17 3.75 11.46 4.32C8.87 6.4 7.85 10.07 9.07 13.22C9.11 13.32 9.15 13.42 9.15 13.55C9.15 13.77 9 13.97 8.8 14.05C8.57 14.15 8.33 14.09 8.14 13.93C8.08 13.88 8.04 13.83 8 13.76C6.87 12.33 6.69 10.28 7.45 8.64C5.78 10 4.87 12.3 5 14.47C5.06 14.97 5.12 15.47 5.29 15.97C5.43 16.57 5.7 17.17 6 17.7C7.08 19.43 8.95 20.67 10.96 20.92C13.1 21.19 15.39 20.8 17.03 19.32C18.86 17.66 19.5 15 18.56 12.72L18.43 12.46C18.22 12 17.66 11.2 17.66 11.2M14.5 17.5C14.22 17.74 13.76 18 13.4 18.1C12.28 18.5 11.16 17.94 10.5 17.28C11.69 17 12.4 16.12 12.61 15.23C12.78 14.43 12.46 13.77 12.33 13C12.21 12.26 12.23 11.63 12.5 10.94C12.69 11.32 12.89 11.7 13.13 12C13.9 13 15.11 13.44 15.37 14.8C15.41 14.94 15.43 15.08 15.43 15.23C15.46 16.05 15.1 16.95 14.5 17.5H14.5Z";var t3="M7,2V13H10V22L17,10H13L17,2H7Z";var Gi="M16 2A2 2 0 1 1 14 4A2 2 0 0 1 16 2M12.04 3A1.5 1.5 0 1 1 10.54 4.5A1.5 1.5 0 0 1 12.04 3M9.09 4.5A1 1 0 1 1 8.09 5.5A1 1 0 0 1 9.09 4.5M7.04 6A1 1 0 1 1 6.04 7A1 1 0 0 1 7.04 6M14.53 12A2.5 2.5 0 0 0 17 9.24A2.6 2.6 0 0 0 14.39 7H11.91A6 6 0 0 0 6.12 11.4A2 2 0 0 0 6.23 12.8A6.8 6.8 0 0 1 6.91 15.76A6.89 6.89 0 0 1 6.22 18.55A1.92 1.92 0 0 0 6.3 20.31A3.62 3.62 0 0 0 10.19 21.91A3.5 3.5 0 0 0 12.36 16.63A2.82 2.82 0 0 1 11.91 15S11.68 12 14.53 12Z";var ue="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12C20,14.4 19,16.5 17.3,18C15.9,16.7 14,16 12,16C10,16 8.2,16.7 6.7,18C5,16.5 4,14.4 4,12A8,8 0 0,1 12,4M14,5.89C13.62,5.9 13.26,6.15 13.1,6.54L11.81,9.77L11.71,10C11,10.13 10.41,10.6 10.14,11.26C9.73,12.29 10.23,13.45 11.26,13.86C12.29,14.27 13.45,13.77 13.86,12.74C14.12,12.08 14,11.32 13.57,10.76L13.67,10.5L14.96,7.29L14.97,7.26C15.17,6.75 14.92,6.17 14.41,5.96C14.28,5.91 14.15,5.89 14,5.89M10,6A1,1 0 0,0 9,7A1,1 0 0,0 10,8A1,1 0 0,0 11,7A1,1 0 0,0 10,6M7,9A1,1 0 0,0 6,10A1,1 0 0,0 7,11A1,1 0 0,0 8,10A1,1 0 0,0 7,9M17,9A1,1 0 0,0 16,10A1,1 0 0,0 17,11A1,1 0 0,0 18,10A1,1 0 0,0 17,9Z";var he="M13 5C15.21 5 17 6.79 17 9C17 10.5 16.2 11.77 15 12.46V11.24C15.61 10.69 16 9.89 16 9C16 7.34 14.66 6 13 6S10 7.34 10 9C10 9.89 10.39 10.69 11 11.24V12.46C9.8 11.77 9 10.5 9 9C9 6.79 10.79 5 13 5M20 20.5C19.97 21.32 19.32 21.97 18.5 22H13C12.62 22 12.26 21.85 12 21.57L8 17.37L8.74 16.6C8.93 16.39 9.2 16.28 9.5 16.28H9.7L12 18V9C12 8.45 12.45 8 13 8S14 8.45 14 9V13.47L15.21 13.6L19.15 15.79C19.68 16.03 20 16.56 20 17.14V20.5M20 2H4C2.9 2 2 2.9 2 4V12C2 13.11 2.9 14 4 14H8V12L4 12L4 4H20L20 12H18V14H20V13.96L20.04 14C21.13 14 22 13.09 22 12V4C22 2.9 21.11 2 20 2Z",t6="M10,9A1,1 0 0,1 11,8A1,1 0 0,1 12,9V13.47L13.21,13.6L18.15,15.79C18.68,16.03 19,16.56 19,17.14V21.5C18.97,22.32 18.32,22.97 17.5,23H11C10.62,23 10.26,22.85 10,22.57L5.1,18.37L5.84,17.6C6.03,17.39 6.3,17.28 6.58,17.28H6.8L10,19V9M9,12.44V9A2,2 0 0,1 11,7A2,2 0 0,1 13,9V12.44C14.19,11.75 15,10.47 15,9A4,4 0 0,0 11,5A4,4 0 0,0 7,9C7,10.47 7.81,11.75 9,12.44Z";var Ui="M7.5,4A5.5,5.5 0 0,0 2,9.5C2,10 2.09,10.5 2.22,11H6.3L7.57,7.63C7.87,6.83 9.05,6.75 9.43,7.63L11.5,13L12.09,11.58C12.22,11.25 12.57,11 13,11H21.78C21.91,10.5 22,10 22,9.5A5.5,5.5 0 0,0 16.5,4C14.64,4 13,4.93 12,6.34C11,4.93 9.36,4 7.5,4V4M3,12.5A1,1 0 0,0 2,13.5A1,1 0 0,0 3,14.5H5.44L11,20C12,20.9 12,20.9 13,20L18.56,14.5H21A1,1 0 0,0 22,13.5A1,1 0 0,0 21,12.5H13.4L12.47,14.8C12.07,15.81 10.92,15.67 10.55,14.83L8.5,9.5L7.54,11.83C7.39,12.21 7.05,12.5 6.6,12.5H3Z";var V7="M8.5 4.5L5.4 9.5L8.5 14.7L5.2 20.5L3.4 19.6L6.1 14.7L3 9.5L6.7 3.6L8.5 4.5M14.7 4.4L11.6 9.5L14.7 14.5L11.4 20.3L9.6 19.4L12.3 14.5L9.2 9.5L12.9 3.5L14.7 4.4M21 4.4L17.9 9.5L21 14.5L17.7 20.3L15.9 19.4L18.6 14.5L15.5 9.5L19.2 3.5L21 4.4";var Ae="M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z";var qi="M12 5.69L17 10.19V18H15V12H9V18H7V10.19L12 5.69M12 3L2 12H5V20H11V14H13V20H19V12H22";var ji="M19 8C20.11 8 21 8.9 21 10V16.76C21.61 17.31 22 18.11 22 19C22 20.66 20.66 22 19 22C17.34 22 16 20.66 16 19C16 18.11 16.39 17.31 17 16.76V10C17 8.9 17.9 8 19 8M19 9C18.45 9 18 9.45 18 10V11H20V10C20 9.45 19.55 9 19 9M12 5.69L7 10.19V18H14.1L14 19L14.1 20H5V12H2L12 3L16.4 6.96C15.89 7.4 15.5 7.97 15.25 8.61L12 5.69Z";var Ki="M7,2C8.78,2 9.67,4.16 8.42,5.42C7.16,6.67 5,5.78 5,4A2,2 0 0,1 7,2M5.5,7H8.5A2,2 0 0,1 10.5,9V14.5H9V22H5V14.5H3.5V9A2,2 0 0,1 5.5,7M19,8H21L18,4L15,8H17V16H15L18,20L21,16H19M22,2H14V4H22M22,20H14V22H22";var s7="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z";var K3="M11,0V4H13V0H11M18.3,2.29L15.24,5.29L16.64,6.71L19.7,3.71L18.3,2.29M5.71,2.29L4.29,3.71L7.29,6.71L8.71,5.29L5.71,2.29M12,6A4,4 0 0,0 8,10V16H6V18H9V23H11V18H13V23H15V18H18V16H16V10A4,4 0 0,0 12,6M2,9V11H6V9H2M18,9V11H22V9H18Z";var Qi="M6 20H12V21C12 21.55 11.55 22 11 22H7C6.45 22 6 21.55 6 21V20M11 14.89V16H7V13.58C5.23 12.81 4 11.05 4 9C4 6.24 6.24 4 9 4C9.9 4 10.73 4.26 11.46 4.67C12 4.2 12.66 3.81 13.35 3.5C12.16 2.57 10.65 2 9 2C5.13 2 2 5.13 2 9C2 11.38 3.19 13.47 5 14.74V17C5 17.55 5.45 18 6 18H12C12.55 18 13 17.55 13 17V16.32C12.25 15.96 11.57 15.5 11 14.89M20.92 9.94L20.42 8.3L21.72 7.22L20.04 7.18L19.41 5.6L18.85 7.21L17.17 7.32L18.5 8.35L18.1 10L19.5 9.03L20.92 9.94M19.12 12.25C17.79 12.03 16.58 11.24 15.85 9.97C15.12 8.71 15.05 7.25 15.5 5.97C15.64 5.63 15.34 5.29 15 5.34C11.56 6 10 10.13 12.22 12.95C14.03 15.19 17.5 15.27 19.39 13C19.62 12.74 19.47 12.3 19.12 12.25Z";var Yi="M12,6A6,6 0 0,1 18,12C18,14.22 16.79,16.16 15,17.2V19A1,1 0 0,1 14,20H10A1,1 0 0,1 9,19V17.2C7.21,16.16 6,14.22 6,12A6,6 0 0,1 12,6M14,21V22A1,1 0 0,1 13,23H11A1,1 0 0,1 10,22V21H14M20,11H23V13H20V11M1,11H4V13H1V11M13,1V4H11V1H13M4.92,3.5L7.05,5.64L5.63,7.05L3.5,4.93L4.92,3.5M16.95,5.63L19.07,3.5L20.5,4.93L18.37,7.05L16.95,5.63Z";var L7="M20,11H23V13H20V11M1,11H4V13H1V11M13,1V4H11V1H13M4.92,3.5L7.05,5.64L5.63,7.05L3.5,4.93L4.92,3.5M16.95,5.63L19.07,3.5L20.5,4.93L18.37,7.05L16.95,5.63M12,6A6,6 0 0,1 18,12C18,14.22 16.79,16.16 15,17.2V19A1,1 0 0,1 14,20H10A1,1 0 0,1 9,19V17.2C7.21,16.16 6,14.22 6,12A6,6 0 0,1 12,6M14,21V22A1,1 0 0,1 13,23H11A1,1 0 0,1 10,22V21H14M11,18H13V15.87C14.73,15.43 16,13.86 16,12A4,4 0 0,0 12,8A4,4 0 0,0 8,12C8,13.86 9.27,15.43 11,15.87V18Z",l7="M12,2A7,7 0 0,1 19,9C19,11.38 17.81,13.47 16,14.74V17A1,1 0 0,1 15,18H9A1,1 0 0,1 8,17V14.74C6.19,13.47 5,11.38 5,9A7,7 0 0,1 12,2M9,21V20H15V21A1,1 0 0,1 14,22H10A1,1 0 0,1 9,21M12,4A5,5 0 0,0 7,9C7,11.05 8.23,12.81 10,13.58V16H14V13.58C15.77,12.81 17,11.05 17,9A5,5 0 0,0 12,4Z";var K5="M11 15H6L13 1V9H18L11 23V15Z";var Xi="M10 17C8.9 17 8 16.1 8 15C8 13.9 8.9 13 10 13C11.1 13 12 13.9 12 15S11.1 17 10 17M16 20V10H4V20H16M16 8C17.1 8 18 8.9 18 10V20C18 21.1 17.1 22 16 22H4C2.9 22 2 21.1 2 20V10C2 8.9 2.9 8 4 8H5V6C5 3.2 7.2 1 10 1S15 3.2 15 6V8H16M10 3C8.3 3 7 4.3 7 6V8H13V6C13 4.3 11.7 3 10 3M22 7H20V13H22V7M22 15H20V17H22V15Z";var Ji="M6.5,8.11C5.61,8.11 4.89,7.39 4.89,6.5A1.61,1.61 0 0,1 6.5,4.89C7.39,4.89 8.11,5.61 8.11,6.5V6.5A1.61,1.61 0 0,1 6.5,8.11M6.5,2C4,2 2,4 2,6.5C2,9.87 6.5,14.86 6.5,14.86C6.5,14.86 11,9.87 11,6.5C11,4 9,2 6.5,2M17.5,8.11A1.61,1.61 0 0,1 15.89,6.5C15.89,5.61 16.61,4.89 17.5,4.89C18.39,4.89 19.11,5.61 19.11,6.5A1.61,1.61 0 0,1 17.5,8.11M17.5,2C15,2 13,4 13,6.5C13,9.87 17.5,14.86 17.5,14.86C17.5,14.86 22,9.87 22,6.5C22,4 20,2 17.5,2M17.5,16C16.23,16 15.1,16.8 14.68,18H9.32C8.77,16.44 7.05,15.62 5.5,16.17C3.93,16.72 3.11,18.44 3.66,20C4.22,21.56 5.93,22.38 7.5,21.83C8.35,21.53 9,20.85 9.32,20H14.69C15.24,21.56 16.96,22.38 18.5,21.83C20.08,21.28 20.9,19.56 20.35,18C19.92,16.8 18.78,16 17.5,16V16M17.5,20.5A1.5,1.5 0 0,1 16,19A1.5,1.5 0 0,1 17.5,17.5A1.5,1.5 0 0,1 19,19A1.5,1.5 0 0,1 17.5,20.5Z";var fe="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z";var r6="M8 7C6.9 7 6 7.9 6 9V15C6 16.11 6.9 17 8 17H11V15H8V9H11V7H8M14 7C12.9 7 12 7.9 12 9V15C12 16.11 12.9 17 14 17H16C17.11 17 18 16.11 18 15V9C18 7.9 17.11 7 16 7H14M14 9H16V15H14V9",Q3="M5,7A2,2 0 0,0 3,9V15A2,2 0 0,0 5,17H8V15H5V9H8V7H5M11,7A2,2 0 0,0 9,9V15A2,2 0 0,0 11,17H13A2,2 0 0,0 15,15V9A2,2 0 0,0 13,7H11M11,9H13V15H11V9M16,10.5V12H19V13.5H17.5A1.5,1.5 0 0,0 16,15V18H20.5V16.5H17.5V15H19A1.5,1.5 0 0,0 20.5,13.5V12A1.5,1.5 0 0,0 19,10.5H16Z",ve="M21,16H3V4H21M21,2H3C1.89,2 1,2.89 1,4V16A2,2 0 0,0 3,18H10V20H8V22H16V20H14V18H21A2,2 0 0,0 23,16V4C23,2.89 22.1,2 21,2Z";var eC="M18,6H13A2,2 0 0,0 11,8V10.28C10.41,10.62 10,11.26 10,12A2,2 0 0,0 12,14C13.11,14 14,13.1 14,12C14,11.26 13.6,10.62 13,10.28V8H16V16H8V8H10V6H8L6,6V18H18M20,20H4V4H20M20,2H4A2,2 0 0,0 2,4V20A2,2 0 0,0 4,22H20C21.11,22 22,21.1 22,20V4C22,2.89 21.11,2 20,2Z";var U2="M14,19H18V5H14M6,19H10V5H6V19Z";var tC="M18.5 3.5L20.5 5.5L5.5 20.5L3.5 18.5L18.5 3.5M7 4C8.66 4 10 5.34 10 7C10 8.66 8.66 10 7 10C5.34 10 4 8.66 4 7C4 5.34 5.34 4 7 4M17 14C18.66 14 20 15.34 20 17C20 18.66 18.66 20 17 20C15.34 20 14 18.66 14 17C14 15.34 15.34 14 17 14M7 6C6.45 6 6 6.45 6 7C6 7.55 6.45 8 7 8C7.55 8 8 7.55 8 7C8 6.45 7.55 6 7 6M17 16C16.45 16 16 16.45 16 17C16 17.55 16.45 18 17 18C17.55 18 18 17.55 18 17C18 16.45 17.55 16 17 16Z";var q2="M8,5.14V19.14L19,12.14L8,5.14Z";var xe="M3,5V19L11,12M13,19H16V5H13M18,5V19H21V5";var rC="M8 1.5C6.15 1.5 4.65 3 4.65 4.85C4.65 6.7 6.15 8.2 8 8.2H9.53C9.92 8.2 10.29 8.3 10.61 8.5H12.63C12.05 7.45 10.86 6.75 9.53 6.75H8C7 6.75 6.15 5.77 6.15 4.75C6.15 3.73 7 3 8 3V1.5M12.85 2C12.85 3 12 3.85 11 3.85V5.35C12.92 5.35 14.5 6.7 14.89 8.5H16.42C16.12 6.67 14.96 5.15 13.35 4.38C13.97 3.77 14.35 2.93 14.35 2H12.85M3 10V12H5V19C5 20.11 5.9 21 7 21H17C18.11 21 19 20.11 19 19V12H21V10H3M7 12H17V19H7V12Z";var M7="M16.56,5.44L15.11,6.89C16.84,7.94 18,9.83 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12C6,9.83 7.16,7.94 8.88,6.88L7.44,5.44C5.36,6.88 4,9.28 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,9.28 18.64,6.88 16.56,5.44M13,3H11V13H13";var Q5="M16,7V3H14V7H10V3H8V7H8C7,7 6,8 6,9V14.5L9.5,18V21H14.5V18L18,14.5V9C18,8 17,7 16,7Z";var Y3="M20.84 22.73L15.31 17.2L14.5 18V21H9.5V18L6 14.5V9C6 8.7 6.1 8.41 6.25 8.14L1.11 3L2.39 1.73L22.11 21.46L20.84 22.73M18 14.5V9C18 8 17 7 16 7V3H14V7H10.2L17.85 14.65L18 14.5M10 3H8V4.8L10 6.8V3Z";var iC="M4 2H14V7H16V13H13.5L10 17H8L4.5 13H2V7H4V2M23 14.5L21.6 16.7L23 18.9L21 22L19.2 21.1L20.7 18.9L19.2 16.7L21.2 13.6L23 14.5M18.7 14.5L17.2 16.7L18.7 18.9L16.7 22L14.9 21.1L16.3 18.9L14.9 16.7L16.9 13.6L18.7 14.5";var i6="M13,2.03V2.05L13,4.05C17.39,4.59 20.5,8.58 19.96,12.97C19.5,16.61 16.64,19.5 13,19.93V21.93C18.5,21.38 22.5,16.5 21.95,11C21.5,6.25 17.73,2.5 13,2.03M11,2.06C9.05,2.25 7.19,3 5.67,4.26L7.1,5.74C8.22,4.84 9.57,4.26 11,4.06V2.06M4.26,5.67C3,7.19 2.25,9.04 2.05,11H4.05C4.24,9.58 4.8,8.23 5.69,7.1L4.26,5.67M2.06,13C2.26,14.96 3.03,16.81 4.27,18.33L5.69,16.9C4.81,15.77 4.24,14.42 4.06,13H2.06M7.1,18.37L5.67,19.74C7.18,21 9.04,21.79 11,22V20C9.58,19.82 8.23,19.25 7.1,18.37M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z";var CC="M7.95,3L6.53,5.19L7.95,7.4H7.94L5.95,10.5L4.22,9.6L5.64,7.39L4.22,5.19L6.22,2.09L7.95,3M13.95,2.89L12.53,5.1L13.95,7.3L13.94,7.31L11.95,10.4L10.22,9.5L11.64,7.3L10.22,5.1L12.22,2L13.95,2.89M20,2.89L18.56,5.1L20,7.3V7.31L18,10.4L16.25,9.5L17.67,7.3L16.25,5.1L18.25,2L20,2.89M2,22V14A2,2 0 0,1 4,12H20A2,2 0 0,1 22,14V22H20V20H4V22H2M6,14A1,1 0 0,0 5,15V17A1,1 0 0,0 6,18A1,1 0 0,0 7,17V15A1,1 0 0,0 6,14M10,14A1,1 0 0,0 9,15V17A1,1 0 0,0 10,18A1,1 0 0,0 11,17V15A1,1 0 0,0 10,14M14,14A1,1 0 0,0 13,15V17A1,1 0 0,0 14,18A1,1 0 0,0 15,17V15A1,1 0 0,0 14,14M18,14A1,1 0 0,0 17,15V17A1,1 0 0,0 18,18A1,1 0 0,0 19,17V15A1,1 0 0,0 18,14Z";var oC="M17.65,6.35C16.2,4.9 14.21,4 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20C15.73,20 18.84,17.45 19.73,14H17.65C16.83,16.33 14.61,18 12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6C13.66,6 15.14,6.69 16.22,7.78L13,11H20V4L17.65,6.35Z";var ge="M12,0C8.96,0 6.21,1.23 4.22,3.22L5.63,4.63C7.26,3 9.5,2 12,2C14.5,2 16.74,3 18.36,4.64L19.77,3.23C17.79,1.23 15.04,0 12,0M7.05,6.05L8.46,7.46C9.37,6.56 10.62,6 12,6C13.38,6 14.63,6.56 15.54,7.46L16.95,6.05C15.68,4.78 13.93,4 12,4C10.07,4 8.32,4.78 7.05,6.05M12,15A2,2 0 0,1 10,13A2,2 0 0,1 12,11A2,2 0 0,1 14,13A2,2 0 0,1 12,15M15,9H9A1,1 0 0,0 8,10V22A1,1 0 0,0 9,23H15A1,1 0 0,0 16,22V10A1,1 0 0,0 15,9Z";var aC="M12,4C14.1,4 16.1,4.8 17.6,6.3C20.7,9.4 20.7,14.5 17.6,17.6C15.8,19.5 13.3,20.2 10.9,19.9L11.4,17.9C13.1,18.1 14.9,17.5 16.2,16.2C18.5,13.9 18.5,10.1 16.2,7.7C15.1,6.6 13.5,6 12,6V10.6L7,5.6L12,0.6V4M6.3,17.6C3.7,15 3.3,11 5.1,7.9L6.6,9.4C5.5,11.6 5.9,14.4 7.8,16.2C8.3,16.7 8.9,17.1 9.6,17.4L9,19.4C8,19 7.1,18.4 6.3,17.6Z";var d7="M12,5C16.97,5 21,7.69 21,11C21,12.68 19.96,14.2 18.29,15.29C19.36,14.42 20,13.32 20,12.13C20,9.29 16.42,7 12,7V10L8,6L12,2V5M12,19C7.03,19 3,16.31 3,13C3,11.32 4.04,9.8 5.71,8.71C4.64,9.58 4,10.68 4,11.88C4,14.71 7.58,17 12,17V14L16,18L12,22V19Z";var HC="M13.5,5.5C14.59,5.5 15.5,4.58 15.5,3.5C15.5,2.38 14.59,1.5 13.5,1.5C12.39,1.5 11.5,2.38 11.5,3.5C11.5,4.58 12.39,5.5 13.5,5.5M9.89,19.38L10.89,15L13,17V23H15V15.5L12.89,13.5L13.5,10.5C14.79,12 16.79,13 19,13V11C17.09,11 15.5,10 14.69,8.58L13.69,7C13.29,6.38 12.69,6 12,6C11.69,6 11.5,6.08 11.19,6.08L6,8.28V13H8V9.58L9.79,8.88L8.19,17L3.29,16L2.89,18L9.89,19.38Z";var nC="M2,21L23,12L2,3V10L17,12L2,14V21Z";var VC="M10.74,11.72C11.21,12.95 11.16,14.23 9.75,14.74C6.85,15.81 6.2,13 6.16,12.86L10.74,11.72M5.71,10.91L10.03,9.84C9.84,8.79 10.13,7.74 10.13,6.5C10.13,4.82 8.8,1.53 6.68,2.06C4.26,2.66 3.91,5.35 4,6.65C4.12,7.95 5.64,10.73 5.71,10.91M17.85,19.85C17.82,20 17.16,22.8 14.26,21.74C12.86,21.22 12.8,19.94 13.27,18.71L17.85,19.85M20,13.65C20.1,12.35 19.76,9.65 17.33,9.05C15.22,8.5 13.89,11.81 13.89,13.5C13.89,14.73 14.17,15.78 14,16.83L18.3,17.9C18.38,17.72 19.89,14.94 20,13.65Z";var sC="M3,21H6V18H3M8,21H11V14H8M13,21H16V9H13M18,21H21V3H18V21Z";var c7="M16.5,21C13.5,21 12.31,16.76 11.05,12.28C10.14,9.04 9,5 7.5,5C4.11,5 4,11.93 4,12H2C2,11.63 2.06,3 7.5,3C10.5,3 11.71,7.25 12.97,11.74C13.83,14.8 15,19 16.5,19C19.94,19 20.03,12.07 20.03,12H22.03C22.03,12.37 21.97,21 16.5,21Z";var be="M16,18H18V6H16M6,18L14.5,12L6,6V18Z";var ye="M6,18V6H8V18H6M9.5,12L18,6V18L9.5,12Z";var Se="M23,12H17V10L20.39,6H17V4H23V6L19.62,10H23V12M15,16H9V14L12.39,10H9V8H15V10L11.62,14H15V16M7,20H1V18L4.39,14H1V12H7V14L3.62,18H7V20Z";var _e="M12 4C16.41 4 20 7.59 20 12S16.41 20 12 20 4 16.41 4 12 7.59 4 12 4M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M12 11C11.45 11 11 11.45 11 12S11.45 13 12 13 13 12.55 13 12 12.55 11 12 11M10.72 9.3C11.11 9.11 11.54 9 12 9S12.89 9.11 13.29 9.3L14 8.57C13.43 8.22 12.74 8 12 8S10.58 8.22 10 8.57L10.72 9.3M15 12C15 12.46 14.89 12.89 14.7 13.29L15.43 14C15.79 13.43 16 12.74 16 12S15.79 10.58 15.43 10L14.7 10.72C14.89 11.11 15 11.54 15 12M9 12C9 11.54 9.11 11.11 9.3 10.72L8.57 10C8.22 10.58 8 11.26 8 12S8.22 13.43 8.57 14L9.3 13.29C9.11 12.89 9 12.46 9 12M13.29 14.7C12.89 14.89 12.46 15 12 15S11.11 14.89 10.72 14.7L10 15.43C10.58 15.79 11.26 16 12 16S13.43 15.79 14 15.43L13.29 14.7M16.89 8.53L16.17 9.25C16.69 10.04 17 11 17 12S16.69 13.96 16.17 14.75L16.89 15.47C17.59 14.5 18 13.3 18 12S17.59 9.5 16.89 8.53M9.25 7.83C10.04 7.31 11 7 12 7S13.96 7.31 14.75 7.83L15.47 7.11C14.5 6.42 13.3 6 12 6S9.5 6.42 8.53 7.11L9.25 7.83M14.75 16.17C13.96 16.69 13 17 12 17S10.04 16.69 9.25 16.17L8.53 16.89C9.5 17.59 10.7 18 12 18S14.5 17.59 15.47 16.89L14.75 16.17M7.83 14.75C7.31 13.96 7 13 7 12S7.31 10.04 7.83 9.25L7.11 8.53C6.42 9.5 6 10.7 6 12S6.42 14.5 7.11 15.47L7.83 14.75Z",Ze="M10 4C14.4 4 18 7.6 18 12S14.4 20 10 20 2 16.4 2 12 5.6 4 10 4M10 2C4.5 2 0 6.5 0 12S4.5 22 10 22 20 17.5 20 12 15.5 2 10 2M10 11C9.4 11 9 11.4 9 12S9.4 13 10 13 11 12.6 11 12 10.6 11 10 11M8.7 9.3C9.1 9.1 9.5 9 10 9S10.9 9.1 11.3 9.3L12 8.6C11.4 8.2 10.7 8 10 8S8.6 8.2 8 8.6L8.7 9.3M13 12C13 12.5 12.9 12.9 12.7 13.3L13.4 14C13.8 13.4 14 12.7 14 12S13.8 10.6 13.4 10L12.7 10.7C12.9 11.1 13 11.5 13 12M7 12C7 11.5 7.1 11.1 7.3 10.7L6.6 10C6.2 10.6 6 11.3 6 12S6.2 13.4 6.6 14L7.3 13.3C7.1 12.9 7 12.5 7 12M11.3 14.7C10.9 14.9 10.5 15 10 15S9.1 14.9 8.7 14.7L8 15.4C8.6 15.8 9.3 16 10 16S11.4 15.8 12 15.4L11.3 14.7M14.9 8.5L14.2 9.2C14.7 10 15 11 15 12S14.7 14 14.2 14.8L14.9 15.5C15.6 14.5 16 13.3 16 12S15.6 9.5 14.9 8.5M7.2 7.8C8 7.3 9 7 10 7S12 7.3 12.8 7.8L13.5 7.1C12.5 6.4 11.3 6 10 6S7.5 6.4 6.5 7.1L7.2 7.8M12.8 16.2C12 16.7 11 17 10 17S8 16.7 7.2 16.2L6.5 16.9C7.5 17.6 8.7 18 10 18S12.5 17.6 13.5 16.9L12.8 16.2M5.8 14.8C5.3 14 5 13 5 12S5.3 10 5.8 9.2L5.1 8.5C4.4 9.5 4 10.7 4 12S4.4 14.5 5.1 15.5L5.8 14.8M24 7H22V13H24V8M24 15H22V17H24V15Z";var C6="M8 17.85C8 19.04 7.11 20 6 20S4 19.04 4 17.85C4 16.42 6 14 6 14S8 16.42 8 17.85M16.46 12V10.56L18.46 9.43L20.79 10.05L21.31 8.12L19.54 7.65L20 5.88L18.07 5.36L17.45 7.69L15.45 8.82L13 7.38V5.12L14.71 3.41L13.29 2L12 3.29L10.71 2L9.29 3.41L11 5.12V7.38L8.5 8.82L6.5 7.69L5.92 5.36L4 5.88L4.47 7.65L2.7 8.12L3.22 10.05L5.55 9.43L7.55 10.56V12H2V13H22V12H16.46M9.5 12V10.56L12 9.11L14.5 10.56V12H9.5M20 17.85C20 19.04 19.11 20 18 20S16 19.04 16 17.85C16 16.42 18 14 18 14S20 16.42 20 17.85M14 20.85C14 22.04 13.11 23 12 23S10 22.04 10 20.85C10 19.42 12 17 12 17S14 19.42 14 20.85Z";var we="M12,16A3,3 0 0,1 9,13C9,11.88 9.61,10.9 10.5,10.39L20.21,4.77L14.68,14.35C14.18,15.33 13.17,16 12,16M12,3C13.81,3 15.5,3.5 16.97,4.32L14.87,5.53C14,5.19 13,5 12,5A8,8 0 0,0 4,13C4,15.21 4.89,17.21 6.34,18.65H6.35C6.74,19.04 6.74,19.67 6.35,20.06C5.96,20.45 5.32,20.45 4.93,20.07V20.07C3.12,18.26 2,15.76 2,13A10,10 0 0,1 12,3M22,13C22,15.76 20.88,18.26 19.07,20.07V20.07C18.68,20.45 18.05,20.45 17.66,20.06C17.27,19.67 17.27,19.04 17.66,18.65V18.65C19.11,17.2 20,15.21 20,13C20,12 19.81,11 19.46,10.1L20.67,8C21.5,9.5 22,11.18 22,13Z";var LC="M19,8C19.56,8 20,8.43 20,9A1,1 0 0,1 19,10C18.43,10 18,9.55 18,9C18,8.43 18.43,8 19,8M2,2V11C2,13.96 4.19,16.5 7.14,16.91C7.76,19.92 10.42,22 13.5,22A6.5,6.5 0 0,0 20,15.5V11.81C21.16,11.39 22,10.29 22,9A3,3 0 0,0 19,6A3,3 0 0,0 16,9C16,10.29 16.84,11.4 18,11.81V15.41C18,17.91 16,19.91 13.5,19.91C11.5,19.91 9.82,18.7 9.22,16.9C12,16.3 14,13.8 14,11V2H10V5H12V11A4,4 0 0,1 8,15A4,4 0 0,1 4,11V5H6V2H2Z";var r3="M18,18H6V6H18V18Z";var lC="M11,2V4.07C7.38,4.53 4.53,7.38 4.07,11H2V13H4.07C4.53,16.62 7.38,19.47 11,19.93V22H13V19.93C16.62,19.47 19.47,16.62 19.93,13H22V11H19.93C19.47,7.38 16.62,4.53 13,4.07V2M11,6.08V8H13V6.09C15.5,6.5 17.5,8.5 17.92,11H16V13H17.91C17.5,15.5 15.5,17.5 13,17.92V16H11V17.91C8.5,17.5 6.5,15.5 6.08,13H8V11H6.09C6.5,8.5 8.5,6.5 11,6.08M12,11A1,1 0 0,0 11,12A1,1 0 0,0 12,13A1,1 0 0,0 13,12A1,1 0 0,0 12,11Z";var $e="M8.16,3L6.75,4.41L9.34,7H4C2.89,7 2,7.89 2,9V19C2,20.11 2.89,21 4,21H20C21.11,21 22,20.11 22,19V9C22,7.89 21.11,7 20,7H14.66L17.25,4.41L15.84,3L12,6.84L8.16,3M4,9H17V19H4V9M19.5,9A1,1 0 0,1 20.5,10A1,1 0 0,1 19.5,11A1,1 0 0,1 18.5,10A1,1 0 0,1 19.5,9M19.5,12A1,1 0 0,1 20.5,13A1,1 0 0,1 19.5,14A1,1 0 0,1 18.5,13A1,1 0 0,1 19.5,12Z";var f2="M15 13V5A3 3 0 0 0 9 5V13A5 5 0 1 0 15 13M12 4A1 1 0 0 1 13 5V8H11V5A1 1 0 0 1 12 4Z",MC="M17 13V7H19V13H17M17 17V15H19V17H17M13 13V5C13 3.3 11.7 2 10 2S7 3.3 7 5V13C4.8 14.7 4.3 17.8 6 20S10.8 22.7 13 21 15.7 16.2 14 14C13.7 13.6 13.4 13.3 13 13M10 4C10.6 4 11 4.4 11 5V8H9V5C9 4.4 9.4 4 10 4Z";var A0="M12,20A7,7 0 0,1 5,13A7,7 0 0,1 12,6A7,7 0 0,1 19,13A7,7 0 0,1 12,20M19.03,7.39L20.45,5.97C20,5.46 19.55,5 19.04,4.56L17.62,6C16.07,4.74 14.12,4 12,4A9,9 0 0,0 3,13A9,9 0 0,0 12,22C17,22 21,17.97 21,13C21,10.88 20.26,8.93 19.03,7.39M11,14H13V8H11M15,1H9V3H15V1Z";var dC="M21.71 20.29L20.29 21.71A1 1 0 0 1 18.88 21.71L7 9.85A3.81 3.81 0 0 1 6 10A4 4 0 0 1 2.22 4.7L4.76 7.24L5.29 6.71L6.71 5.29L7.24 4.76L4.7 2.22A4 4 0 0 1 10 6A3.81 3.81 0 0 1 9.85 7L21.71 18.88A1 1 0 0 1 21.71 20.29M2.29 18.88A1 1 0 0 0 2.29 20.29L3.71 21.71A1 1 0 0 0 5.12 21.71L10.59 16.25L7.76 13.42M20 2L16 4V6L13.83 8.17L15.83 10.17L18 8H20L22 4Z";var cC="M2 12H4V17H20V12H22V17C22 18.11 21.11 19 20 19H4C2.9 19 2 18.11 2 17V12M12 15L17.55 9.54L16.13 8.13L13 11.25V2H11V11.25L7.88 8.13L6.46 9.55L12 15Z",pC="M2 12H4V17H20V12H22V17C22 18.11 21.11 19 20 19H4C2.9 19 2 18.11 2 17V12M12 2L6.46 7.46L7.88 8.88L11 5.75V15H13V5.75L16.13 8.88L17.55 7.45L12 2Z";var ke="M16,6L18.29,8.29L13.41,13.17L9.41,9.17L2,16.59L3.41,18L9.41,12L13.41,16L19.71,9.71L22,12V6H16Z";var Oe="M16,21H8A1,1 0 0,1 7,20V12.07L5.7,13.12C5.31,13.5 4.68,13.5 4.29,13.12L1.46,10.29C1.07,9.9 1.07,9.27 1.46,8.88L7.34,3H9C9,4.1 10.34,5 12,5C13.66,5 15,4.1 15,3H16.66L22.54,8.88C22.93,9.27 22.93,9.9 22.54,10.29L19.71,13.12C19.32,13.5 18.69,13.5 18.3,13.12L17,12.07V20A1,1 0 0,1 16,21M20.42,9.58L16.11,5.28C15.8,5.63 15.43,5.94 15,6.2C14.16,6.7 13.13,7 12,7C10.3,7 8.79,6.32 7.89,5.28L3.58,9.58L5,11L8,9H9V19H15V9H16L19,11L20.42,9.58Z";var Te="M3,17V19H9V17H3M3,5V7H13V5H3M13,21V19H21V17H13V15H11V21H13M7,9V11H3V13H7V15H9V9H7M21,13V11H11V13H21M15,9H17V7H21V5H17V3H15V9Z";var o6="M21,10.12H14.22L16.96,7.3C14.23,4.6 9.81,4.5 7.08,7.2C4.35,9.91 4.35,14.28 7.08,17C9.81,19.7 14.23,19.7 16.96,17C18.32,15.65 19,14.08 19,12.1H21C21,14.08 20.12,16.65 18.36,18.39C14.85,21.87 9.15,21.87 5.64,18.39C2.14,14.92 2.11,9.28 5.62,5.81C9.13,2.34 14.76,2.34 18.27,5.81L21,3V10.12M12.5,8V12.25L16,14.33L15.28,15.54L11,13V8H12.5Z";var mC="M17,10.5V7A1,1 0 0,0 16,6H4A1,1 0 0,0 3,7V17A1,1 0 0,0 4,18H16A1,1 0 0,0 17,17V13.5L21,17.5V6.5L17,10.5Z";var Re="M18,7V4A2,2 0 0,0 16,2H8A2,2 0 0,0 6,4V7H5V13L8,19V22H16V19L19,13V7H18M8,4H16V7H14V5H13V7H11V5H10V7H8V4Z";var uC="M3.27,2L2,3.27L4.73,6H4A1,1 0 0,0 3,7V17A1,1 0 0,0 4,18H16C16.2,18 16.39,17.92 16.54,17.82L19.73,21L21,19.73M21,6.5L17,10.5V7A1,1 0 0,0 16,6H9.82L21,17.18V6.5Z";var Y5="M14,3.23V5.29C16.89,6.15 19,8.83 19,12C19,15.17 16.89,17.84 14,18.7V20.77C18,19.86 21,16.28 21,12C21,7.72 18,4.14 14,3.23M16.5,12C16.5,10.23 15.5,8.71 14,7.97V16C15.5,15.29 16.5,13.76 16.5,12M3,9V15H7L12,20V4L7,9H3Z";var Pe="M3,9H7L12,4V20L7,15H3V9M14,11H22V13H14V11Z";var f0="M12,4L9.91,6.09L12,8.18M4.27,3L3,4.27L7.73,9H3V15H7L12,20V13.27L16.25,17.53C15.58,18.04 14.83,18.46 14,18.7V20.77C15.38,20.45 16.63,19.82 17.68,18.96L19.73,21L21,19.73L12,10.73M19,12C19,12.94 18.8,13.82 18.46,14.64L19.97,16.15C20.62,14.91 21,13.5 21,12C21,7.72 18,4.14 14,3.23V5.29C16.89,6.15 19,8.83 19,12M16.5,12C16.5,10.23 15.5,8.71 14,7.97V10.18L16.45,12.63C16.5,12.43 16.5,12.21 16.5,12Z",Fe="M3,9H7L12,4V20L7,15H3V9M14,11H17V8H19V11H22V13H19V16H17V13H14V11Z";var i3="M12,20A6,6 0 0,1 6,14C6,10 12,3.25 12,3.25C12,3.25 18,10 18,14A6,6 0 0,1 12,20Z",X3="M10 3.25C10 3.25 16 10 16 14C16 17.31 13.31 20 10 20S4 17.31 4 14C4 10 10 3.25 10 3.25M20 7V13H18V7H20M18 17H20V15H18V17Z";var a6="M21.75 16.25L17 21L14.25 18L15.41 16.84L17 18.43L20.59 14.84L21.75 16.25M17.62 12C16.31 8.1 12 3.25 12 3.25S6 10 6 14C6 17.31 8.69 20 12 20H12.34C12.12 19.36 12 18.7 12 18C12 14.82 14.5 12.22 17.62 12Z";var p7="M20.84 22.73L16.29 18.18C15.2 19.3 13.69 20 12 20C8.69 20 6 17.31 6 14C6 12.67 6.67 11.03 7.55 9.44L1.11 3L2.39 1.73L22.11 21.46L20.84 22.73M18 14C18 10 12 3.25 12 3.25S10.84 4.55 9.55 6.35L17.95 14.75C18 14.5 18 14.25 18 14Z";var X5="M12,3.25C12,3.25 6,10 6,14C6,17.32 8.69,20 12,20A6,6 0 0,0 18,14C18,10 12,3.25 12,3.25M14.47,9.97L15.53,11.03L9.53,17.03L8.47,15.97M9.75,10A1.25,1.25 0 0,1 11,11.25A1.25,1.25 0 0,1 9.75,12.5A1.25,1.25 0 0,1 8.5,11.25A1.25,1.25 0 0,1 9.75,10M14.25,14.5A1.25,1.25 0 0,1 15.5,15.75A1.25,1.25 0 0,1 14.25,17A1.25,1.25 0 0,1 13,15.75A1.25,1.25 0 0,1 14.25,14.5Z";var Be="M19,14.5C19,14.5 21,16.67 21,18A2,2 0 0,1 19,20A2,2 0 0,1 17,18C17,16.67 19,14.5 19,14.5M5,18V9A2,2 0 0,1 3,7A2,2 0 0,1 5,5V4A2,2 0 0,1 7,2H9A2,2 0 0,1 11,4V5H19A2,2 0 0,1 21,7V9L21,11A1,1 0 0,1 22,12A1,1 0 0,1 21,13H17A1,1 0 0,1 16,12A1,1 0 0,1 17,11V9H11V18H12A2,2 0 0,1 14,20V22H2V20A2,2 0 0,1 4,18H5Z";var m7="M17.75,4.09L15.22,6.03L16.13,9.09L13.5,7.28L10.87,9.09L11.78,6.03L9.25,4.09L12.44,4L13.5,1L14.56,4L17.75,4.09M21.25,11L19.61,12.25L20.2,14.23L18.5,13.06L16.8,14.23L17.39,12.25L15.75,11L17.81,10.95L18.5,9L19.19,10.95L21.25,11M18.97,15.95C19.8,15.87 20.69,17.05 20.16,17.8C19.84,18.25 19.5,18.67 19.08,19.07C15.17,23 8.84,23 4.94,19.07C1.03,15.17 1.03,8.83 4.94,4.93C5.34,4.53 5.76,4.17 6.21,3.85C6.96,3.32 8.14,4.21 8.06,5.04C7.79,7.9 8.75,10.87 10.95,13.06C13.14,15.26 16.1,16.22 18.97,15.95M17.33,17.97C14.5,17.81 11.7,16.64 9.53,14.5C7.36,12.31 6.2,9.5 6.04,6.68C3.23,9.82 3.34,14.64 6.35,17.66C9.37,20.67 14.19,20.78 17.33,17.97Z";var C3="M4,10A1,1 0 0,1 3,9A1,1 0 0,1 4,8H12A2,2 0 0,0 14,6A2,2 0 0,0 12,4C11.45,4 10.95,4.22 10.59,4.59C10.2,5 9.56,5 9.17,4.59C8.78,4.2 8.78,3.56 9.17,3.17C9.9,2.45 10.9,2 12,2A4,4 0 0,1 16,6A4,4 0 0,1 12,10H4M19,12A1,1 0 0,0 20,11A1,1 0 0,0 19,10C18.72,10 18.47,10.11 18.29,10.29C17.9,10.68 17.27,10.68 16.88,10.29C16.5,9.9 16.5,9.27 16.88,8.88C17.42,8.34 18.17,8 19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14H5A1,1 0 0,1 4,13A1,1 0 0,1 5,12H19M18,18H4A1,1 0 0,1 3,17A1,1 0 0,1 4,16H18A3,3 0 0,1 21,19A3,3 0 0,1 18,22C17.17,22 16.42,21.66 15.88,21.12C15.5,20.73 15.5,20.1 15.88,19.71C16.27,19.32 16.9,19.32 17.29,19.71C17.47,19.89 17.72,20 18,20A1,1 0 0,0 19,19A1,1 0 0,0 18,18Z";var hC="M19.95,10.56C19.75,9.67 18.95,9 18,9H15.46C15.81,8.41 16,7.73 16,7A4,4 0 0,0 12,3A4,4 0 0,0 8,7C8,7.73 8.19,8.41 8.54,9H6C5.05,9 4.25,9.67 4.05,10.56C2.04,18.57 2,18.78 2,19A2,2 0 0,0 4,21H20A2,2 0 0,0 22,19C22,18.78 21.96,18.57 19.95,10.56M12,5A2,2 0 0,1 14,7A2,2 0 0,1 12,9A2,2 0 0,1 10,7A2,2 0 0,1 12,5M15,13H11V17H13V14H15V19H11C9.89,19 9,18.11 9,17V13C9,11.89 9.89,11 11,11H15V13Z";var AC="M12 5C10.89 5 10 5.89 10 7S10.89 9 12 9 14 8.11 14 7 13.11 5 12 5M22 1V6H20V4H4V6H2V1H4V3H20V1H22M15 11.26V23H13V18H11V23H9V11.26C6.93 10.17 5.5 8 5.5 5.5L5.5 5H7.5L7.5 5.5C7.5 8 9.5 10 12 10S16.5 8 16.5 5.5L16.5 5H18.5L18.5 5.5C18.5 8 17.07 10.17 15 11.26Z";var f5="M2.28,3L1,4.27L2.47,5.74C2.04,6 1.61,6.29 1.2,6.6L3,9C3.53,8.6 4.08,8.25 4.66,7.93L6.89,10.16C6.15,10.5 5.44,10.91 4.8,11.4L6.6,13.8C7.38,13.22 8.26,12.77 9.2,12.47L11.75,15C10.5,15.07 9.34,15.5 8.4,16.2L12,21L14.46,17.73L17.74,21L19,19.72M12,3C9.85,3 7.8,3.38 5.9,4.07L8.29,6.47C9.5,6.16 10.72,6 12,6C15.38,6 18.5,7.11 21,9L22.8,6.6C19.79,4.34 16.06,3 12,3M12,9C11.62,9 11.25,9 10.88,9.05L14.07,12.25C15.29,12.53 16.43,13.07 17.4,13.8L19.2,11.4C17.2,9.89 14.7,9 12,9Z";var fC="M12,3C7.79,3 3.7,4.41 0.38,7C4.41,12.06 7.89,16.37 12,21.5C16.08,16.42 20.24,11.24 23.65,7C20.32,4.41 16.22,3 12,3M12,5C15.07,5 18.09,5.86 20.71,7.45L15.61,13.81C14.5,13.28 13.25,13 12,13C10.75,13 9.5,13.28 8.39,13.8L3.27,7.44C5.91,5.85 8.93,5 12,5Z";var vC="M12,3C7.79,3 3.7,4.41 0.38,7C4.41,12.06 7.89,16.37 12,21.5C16.08,16.42 20.24,11.24 23.65,7C20.32,4.41 16.22,3 12,3M12,5C15.07,5 18.09,5.86 20.71,7.45L17.5,11.43C16.26,10.74 14.37,10 12,10C9.62,10 7.74,10.75 6.5,11.43L3.27,7.44C5.91,5.85 8.93,5 12,5Z";var xC="M12,3C7.79,3 3.7,4.41 0.38,7C4.41,12.06 7.89,16.37 12,21.5C16.08,16.42 20.24,11.24 23.65,7C20.32,4.41 16.22,3 12,3M12,5C15.07,5 18.09,5.86 20.71,7.45L18.77,9.88C17.26,9 14.88,8 12,8C9,8 6.68,9 5.21,9.84L3.27,7.44C5.91,5.85 8.93,5 12,5Z";var gC="M12,3C7.79,3 3.7,4.41 0.38,7C4.41,12.06 7.89,16.37 12,21.5C16.08,16.42 20.24,11.24 23.65,7C20.32,4.41 16.22,3 12,3Z";var J3=class{constructor(){this.states={};this.entities={};this.devices={};this.darkMode=!1;this.fixtures=[];this.owners=new Map;this.listeners=new Set;this.t0=Date.now();this.emitQueued=!1;this.frozen=!1}add(i){this.fixtures.push(i),this.devices={...this.devices,[i.device.id]:i.device};for(let o of i.extraDevices??[])this.devices[o.id]=o;let e={...this.entities},t={...this.states},r=new Date().toISOString();for(let o of i.entities)e[o.entity_id]={entity_id:o.entity_id,device_id:i.device.id,platform:i.platform,has_entity_name:!0,...o.reg},t[o.entity_id]={entity_id:o.entity_id,state:o.state,attributes:o.attributes??{},last_changed:r,last_updated:r},this.owners.set(o.entity_id,i);return this.entities=e,this.states=t,this.snap=void 0,this}ctx(){return{get:i=>this.states[i],set:(i,e,t)=>this.set(i,e,t),time:(Date.now()-this.t0)/1e3}}set(i,e,t){let r=this.states[i];if(!r)return;let o=e??r.state,a=t?{...r.attributes,...t}:r.attributes;if(o===r.state&&a===r.attributes)return;let H=new Date().toISOString();this.states={...this.states,[i]:{...r,state:o,attributes:a,last_updated:H,last_changed:o!==r.state?H:r.last_changed}},this.snap=void 0,this.queueEmit()}backdate(i,e){let t=this.states[i];if(!t)return;let r=new Date(Date.now()-e).toISOString();this.states={...this.states,[i]:{...t,last_changed:r,last_updated:r}},this.snap=void 0,this.queueEmit()}queueEmit(){this.emitQueued||(this.emitQueued=!0,queueMicrotask(()=>{this.emitQueued=!1;let i=this.snapshot();for(let e of this.listeners)e(i)}))}setDarkMode(i){this.darkMode=i,this.snap=void 0,this.queueEmit()}snapshot(){return this.snap?this.snap:(this.snap={states:this.states,entities:this.entities,devices:this.devices,config:{unit_system:{temperature:"\xB0F",length:"mi",volume:"gal",mass:"lb"},currency:"USD",time_zone:Intl.DateTimeFormat().resolvedOptions().timeZone,version:"demo"},locale:{language:navigator.language||"en-US"},language:"en",themes:{darkMode:this.darkMode},callService:(i,e,t={},r,o,a)=>this.callService(i,e,t,r,o,a),callWS:i=>this.callWS(i)},this.snap)}async callService(i,e,t={},r,o,a){let H=[].concat(t.entity_id??r?.entity_id??[]),n=new Set,V,s=(L,l)=>{let d=L.service?.(this.ctx(),i,e,l);d&&typeof d=="object"&&(V=d.response)};for(let L of H){let l=this.owners.get(L);!l||n.has(l)||(n.add(l),await new Promise(d=>setTimeout(d,120)),s(l,{...t,entity_id:L}))}if(!H.length)for(let L of[].concat(t.device_id??[])){let l=this.fixtures.find(d=>d.device.id===L||d.extraDevices?.some(p=>p.id===L));!l||n.has(l)||(n.add(l),await new Promise(d=>setTimeout(d,120)),s(l,{...t,device_id:L}))}return a?{context:{id:"demo"},response:V}:void 0}async callWS(i){for(let e of this.fixtures){let t=e.ws?.(this.ctx(),i);if(t!==void 0)return t}return{}}step(i=1){let e=this.ctx();for(let t of this.fixtures)t.tick?.(e,i)}subscribe(i){if(this.listeners.add(i),!this.timer){let e=Date.now();this.timer=setInterval(()=>{let t=Date.now(),r=(t-e)/1e3;e=t,this.frozen||this.step(r)},1e3)}return i(this.snapshot()),()=>{this.listeners.delete(i),!this.listeners.size&&this.timer&&(clearInterval(this.timer),this.timer=void 0)}}};function i1(C,i,e,t,r={}){return{id:C,name:t,name_by_user:null,manufacturer:i,model:e,model_id:null,sw_version:null,hw_version:null,serial_number:null,area_id:null,via_device_id:null,...r}}function o2(C,i,e,t){let r=i-C,o=e*t;return Math.abs(r)<=o?i:C+Math.sign(r)*o}var b1=se,J1=s7,J5=X3,Os=0,v1=class extends P2{constructor(){super();this.uid=`aa${(++Os).toString(36)}`;this.roles={};this._seen=new Map;this._pending=new Map;this._pendingTimers=new Map;this._forced=!1;this._visible=!1,this._nonce=0}renderOverlay(){return b}renderUnderStage(){return b}renderControls(){return b}stats(){return[]}alerts(){return[]}statusText(){let e=this.ent(this.primaryRole);return e?this.h?.formatEntityState?.(e)??e.state:"Not found"}isOn(){let e=this.ent(this.primaryRole);return!!e&&!["off","unavailable","unknown","standby"].includes(e.state)}hasPower(){return!0}powerIcon(e){return M7}powerLabel(e){return e?"Turn off":"Turn on"}togglePower(){let e=this.roles[this.primaryRole];if(!e)return;let t=e.split(".")[0],r=this.isOn();this.setPending("power",!r),this.call(t,r?"turn_off":"turn_on",{entity_id:e})}wantsAnimation(){return!1}onFrame(e,t){}syncEffects(e){}demoFixture(){}extraWatched(){return[]}extraCandidates(e){return[]}isFound(){let e=this.roles[this.primaryRole];return!!e&&!!this.h?.states[e]}defaultDevice(e){}afterResolve(e){}handleStageTap(){return!1}setConfig(e){if(!e)throw new Error("Invalid configuration");if(e.entities&&typeof e.entities!="object")throw new Error("`entities` must be a mapping of role: entity_id");this._config=e,this._rolesFor=void 0,this.setupDemo()}getCardSize(){return 8}getGridOptions(){return{columns:12,rows:"auto",min_columns:6}}get h(){return this._config?.demo?this._demoSnap:this.hass}get dark(){return!!this.h?.themes?.darkMode}get animationsEnabled(){return this._config?.animations!==!1&&!Zi()}ent(e){let t=this.roles[e];return t?this.h?.states[t]:void 0}has(e){return G(this.ent(e))}st(e){return this.ent(e)?.state}num(e,t){let r=this.ent(e);if(!G(r))return;let o=t?r.attributes[t]:r.state,a=typeof o=="number"?o:parseFloat(o);return Number.isFinite(a)?a:void 0}attr(e,t){return this.ent(e)?.attributes[t]}isTrue(e){let t=this.st(e);return t==="on"||t==="true"||t==="open"||t==="problem"}eid(e){return this.roles[e]}fmt(e,t=0){if(e===void 0||Number.isNaN(e))return"\u2014";let r=this.h?.locale?.language||void 0;try{return new Intl.NumberFormat(r,{maximumFractionDigits:t,minimumFractionDigits:t}).format(e)}catch{return e.toFixed(t)}}setPending(e,t,r=1e4){this._pending.set(e,{value:t,until:Date.now()+r}),clearTimeout(this._pendingTimers.get(e)),this._pendingTimers.set(e,setTimeout(()=>{this._pendingTimers.delete(e),this.requestUpdate()},r+50)),this.requestUpdate()}pending(e,t){let r=this._pending.get(e);return r?Date.now()>r.until||r.value===t?(this._pending.delete(e),t):r.value:t}clearPending(e){this._pending.delete(e)}async call(e,t,r,o={}){let a=this.h;if(!a)return{ok:!1};try{return o.response?{ok:!0,response:(await a.callService(e,t,r,void 0,!0,!0))?.response}:(await a.callService(e,t,r),{ok:!0})}catch(H){this._pending.clear(),this.requestUpdate();let n=`${e}.${t} failed: ${H?.message??H}`;return this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:n},bubbles:!0,composed:!0})),console.warn("[animated-appliances]",n),{ok:!1}}}moreInfo(e){!e||this._config?.demo||this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}setupDemo(){let e=!!this._config?.demo;if(e&&!this._demo){let t=this.demoFixture();t&&(this._demo=new J3().add(t),this._demo.darkMode=!!this.hass?.themes?.darkMode,this.isConnected&&(this._demoUnsub=this._demo.subscribe(r=>this._demoSnap=r)))}else!e&&this._demo&&(this._demoUnsub?.(),this._demoUnsub=void 0,this._demo=void 0,this._demoSnap=void 0)}resolve(){let e=this.h,t=this._config;if(!e||!t)return;let r=Object.keys(e.states).length,o=this._rolesFor;if(o&&o.entities===e.entities&&o.devices===e.devices&&o.config===t&&o.count===r)return;this._rolesFor={entities:e.entities,devices:e.devices,config:t,count:r};let a=this._config?.demo?t.device&&e.devices?.[t.device]?t.device:Object.keys(e.devices??{})[0]:void 0;this.deviceId=a??bi(e,t)??(t.entity?void 0:this.defaultDevice(e));let H=this.deviceId?G2(e,this.deviceId):[];!H.length&&t.entity&&(H=He(e,t.entity)),H=[...H,...this.extraCandidates(e)];let n={...t.entities??{}};t.entity&&!n[this.primaryRole]&&e.states[t.entity]&&(n[this.primaryRole]=t.entity),this.roles=ne(e,H,this.roleSpecs,n);let V=this.roles[this.primaryRole],s=Object.keys(this.roleSpecs).filter(L=>!this.roles[L]&&this.roleSpecs[L].nearby);if(V&&s.length){let L=new Set(Object.values(this.roles)),l=He(e,V).filter(p=>!L.has(p.entityId)),d=Object.fromEntries(s.map(p=>[p,this.roleSpecs[p]]));Object.assign(this.roles,ne(e,l,d))}this.afterResolve(e)}watchedIds(){return[...Object.values(this.roles),...this.extraWatched()]}requestUpdate(...e){e[0]===void 0&&(this._forced=!0),super.requestUpdate(...e)}shouldUpdate(e){if(!this._config)return!1;if(this._forced)return this._forced=!1,!0;for(let r of e.keys())if(r!=="hass"&&r!=="_demoSnap")return!0;let t=this.h;if(!t)return!1;if(!this._rolesFor||this._rolesFor.entities!==t.entities||this._rolesFor.devices!==t.devices||Object.keys(t.states).length!==this._rolesFor.count||!!t.themes?.darkMode!==this._seenDark)return!0;for(let r of this.watchedIds())if(t.states[r]!==this._seen.get(r))return!0;return!1}willUpdate(e){if(super.willUpdate(e),e.has("hass")&&this._demo&&this.hass){let r=!!this.hass.themes?.darkMode;r!==this._demo.darkMode&&this._demo.setDarkMode(r)}this.resolve();let t=this.h;if(this._seen.clear(),t)for(let r of this.watchedIds())this._seen.set(r,t.states[r]);this._seenDark=!!t?.themes?.darkMode}connectedCallback(){super.connectedCallback(),this._demo&&!this._demoUnsub&&(this._demoUnsub=this._demo.subscribe(e=>this._demoSnap=e)),this._watcher=new j9(this,e=>{this._visible=e,this.ensureLoop()}),this._watcher.start()}disconnectedCallback(){super.disconnectedCallback(),this._watcher?.stop(),this._watcher=void 0,this._unsubFrame?.(),this._unsubFrame=void 0,this._ro?.disconnect(),this._ro=void 0,this._demoUnsub?.(),this._demoUnsub=void 0}updated(e){super.updated(e);let t=this.renderRoot.querySelector("canvas.fx")??void 0;t!==this._canvas&&(this._canvas=t,this._ro?.disconnect(),t?(this.field=new Q9(t,this.viewBox[0],this.viewBox[1]),this._ro=new ResizeObserver(()=>{this.field?.resize(),this.field?.draw()}),this._ro.observe(t)):this.field=void 0),this.field&&(this.syncEffects(this.field),this.animationsEnabled||(this.field.clear(),this.field.prewarm(3),this.field.draw())),this.ensureLoop()}ensureLoop(){let e=this._visible&&this.animationsEnabled&&(this.wantsAnimation()||(this.field?.active??!1));e&&!this._unsubFrame?this._unsubFrame=_i((t,r)=>this.frame(t,r)):!e&&this._unsubFrame&&(this._unsubFrame(),this._unsubFrame=void 0)}frame(e,t){this.onFrame(e,t),this.field&&(this.field.update(e),this.field.draw()),!this.wantsAnimation()&&!(this.field?.active??!1)&&(this._unsubFrame?.(),this._unsubFrame=void 0)}onStageTap(){if(this.handleStageTap())return;let e=this._config?.stage_tap??"more-info";e==="toggle"&&this.hasPower()?this.togglePower():e==="more-info"&&this.moreInfo(this.roles[this.primaryRole])}cardTitle(){let e=this.h;if(this._config?.name)return this._config.name;let t=e&&this.deviceId?yi(e,this.deviceId):void 0;return t||this.ent(this.primaryRole)?.attributes.friendly_name||this.defaultName}renderHeader(){if(this._config?.show_header===!1)return b;let e=this.pending("power",this.isOn()),t=this.has(this.primaryRole),r=this.alerts(),o=t?r.some(a=>a.tone!=="info")?"warn":e?"on":"":"";return v`<div class="header">
      <div class="titles">
        <div class="title">${this.cardTitle()}</div>
        <div class="subtitle"><span class="dot ${o}"></span><span>${this.statusText()}</span></div>
      </div>
      ${this.hasPower()&&t?v`<button
            class="power ${e?"on":""}"
            title=${this.powerLabel(e)}
            aria-label=${this.powerLabel(e)}
            aria-pressed=${e?"true":"false"}
            @click=${()=>this.togglePower()}
          >
            ${R(this.powerIcon(e))}
          </button>`:b}
    </div>`}renderStats(){if(this._config?.show_stats===!1)return b;let e=this.stats();if(!e.length)return b;let t=e.length,r=t<=4?t:3,o=t===4?2:Math.min(t,3),a=t<=3?t:t===4?2:3;return v`<div class="stats" style="--cols-stacked:${r};--cols-narrow:${o};--cols-split:${a}">
      ${e.map(H=>{let n=v`<div class="label">${H.icon?R(H.icon):b}<span>${H.label}</span></div>
          <div class="value">${H.value}${H.unit?v`<span class="unit">${H.unit}</span>`:b}</div>
          ${H.sub?v`<div class="sub">${H.sub}</div>`:b}`;return H.entity&&!this._config?.demo?v`<button class="stat ${H.tone??""}" @click=${()=>this.moreInfo(H.entity)}>${n}</button>`:v`<div class="stat ${H.tone??""}">${n}</div>`})}
    </div>`}renderAlerts(){let e=this.alerts();return e.length?v`<div class="alerts" role="status">
      ${e.map(t=>v`<div class="alert ${t.tone??"warn"}">${R(t.icon??b1)}<span>${t.text}</span></div>`)}
    </div>`:b}renderMissing(){return v`<div class="unavailable">
      <b>${this.defaultName}</b> not found.<br />
      Pick the device in the card editor, or set <code>entity:</code> / <code>entities:</code> in YAML.
      Add <code>demo: true</code> to preview the card with simulated data.
    </div>`}render(){if(!this._config)return b;let t=!!this.h&&this.isFound(),[r,o]=this.viewBox,a=(this._config.layout??"auto")==="auto",H=this._config.show_controls!==!1;return v`<ha-card>
      <div class="shell ${a?"split":""}">
        ${this.renderHeader()}
        <div class="stage-wrap">
          <div
            class="stage ${this._visible?"":"paused"} ${this.animationsEnabled?"":"still"}"
            style="aspect-ratio:${r} / ${o}"
            role="button"
            tabindex="0"
            aria-label=${`${this.cardTitle()} details`}
            @click=${()=>this.onStageTap()}
            @keydown=${n=>(n.key==="Enter"||n.key===" ")&&this.onStageTap()}
          >
            ${this.renderStage()}
            <canvas class="fx"></canvas>
            <div class="overlay">${this.renderOverlay()}</div>
          </div>
          ${this.renderUnderStage()}
        </div>
        <div class="side">
          ${t?v`${this.renderAlerts()}${this.renderStats()}${H?v`<div class="controls">${this.renderControls()}</div>`:b}`:this.renderMissing()}
        </div>
      </div>
    </ha-card>`}bump(){this._nonce++}};v1.styles=_1,v1.properties={hass:{attribute:!1},_config:{state:!0},_visible:{state:!0},_demoSnap:{state:!0},_nonce:{state:!0}};var k1=U`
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
`;var Ts={0:"abcdef",1:"bc",2:"abdeg",3:"abcdg",4:"bcfg",5:"acdfg",6:"acdefg",7:"abc",8:"abcdefg",9:"abcdfg","-":"g",_:"d"," ":"",A:"abcefg",b:"cdefg",C:"adef",c:"deg",d:"bcdeg",E:"adefg",F:"aefg",H:"bcefg",h:"cefg",L:"def",n:"ceg",o:"cdeg",P:"abefg",r:"eg",t:"defg",U:"bcdef",u:"cde",y:"bcdfg"};function Rs(C,i,e){let t=e*.22,r=i/2,o=e/2,a=n=>[[t+o*.3,n],[t+e*.75,n-o],[C-t-e*.75,n-o],[C-t-o*.3,n],[C-t-e*.75,n+o],[t+e*.75,n+o]],H=(n,V,s)=>[[n,V+t+o*.3],[n+o,V+t+e*.75],[n+o,s-t-e*.75],[n,s-t-o*.3],[n-o,s-t-e*.75],[n-o,V+t+e*.75]];return{a:a(o),g:a(r),d:a(i-o),f:H(o,o,r),b:H(C-o,o,r),e:H(o,r,i-o),c:H(C-o,r,i-o)}}var bC=new Map;function Ps(C,i,e,t){let r=`${C}|${i}|${e}|${t}`,o=bC.get(r);if(o)return o;let a=Rs(C,i,e);o={};for(let[H,n]of Object.entries(a))o[H]=n.map(([V,s])=>`${(V+(i-s)*t).toFixed(2)},${s.toFixed(2)}`).join(" ");return bC.set(r,o),o}function e0(C,i,e,t,r,o,a=.28){let H=t*(o.weight??.18),n=Ps(t,r,H,o.slant??.08),V=[...C],s=i,L=[];for(let l of V){if(l==="."||l===":"){let p=H*.55;l==="."?L.push(g`<circle cx=${s-t*a*.5} cy=${e+r-p} r=${p} fill=${o.on} />`):(L.push(g`<circle cx=${s-t*a*.5} cy=${e+r*.3} r=${p} fill=${o.on} />`),L.push(g`<circle cx=${s-t*a*.5} cy=${e+r*.7} r=${p} fill=${o.on} />`));continue}let d=Ts[l]??"";L.push(g`<g transform="translate(${s.toFixed(2)} ${e.toFixed(2)})">
      ${"abcdefg".split("").map(p=>{let c=d.includes(p);return g`<polygon points=${n[p]} fill=${c?o.on:o.off} />`})}
    </g>`),s+=t*(1+a)}return o.glow?g`<g filter=${`url(#${o.glow})`}>${L}</g>`:g`<g>${L}</g>`}function yC(C,i,e=.28){let t=[...C].filter(r=>r!=="."&&r!==":").length;return t?t*i+(t-1)*i*e:0}var SC={w:1890,h:1420},V6=[400,400],h7=.27,$C=200-1055*h7,kC=382-1245*h7,s6=(C,i)=>({x:$C+C*h7,y:kC+i*h7}),B={top:212,bot:892,lt:675,rt:1435,lb:675,rb:1435},a1={top:893,bot:1222,lt:675,rt:1435,lb:675,rb:1435},a2={top:170,face:196,bot:214,l:671,r:1439},x1={top:290,bot:752,tl:845,tr:990,bl:862,br:964},OC={back:740,front:884},o3={cx:914,rx:100,ry:5,base:183,rim:166,crown:137,spoutAt:.37,spoutH:8},u7={w:88,ledge:262,floor:410,r:14,floorBand:12},A7=s6(o3.cx+o3.spoutAt*o3.rx,o3.crown-o3.spoutH+2),L6=-Math.PI/2+.3,H6=s6(B.lt+20,B.top+10),_C=s6(B.rb-20,OC.back+40),a3={x:H6.x,y:H6.y,w:_C.x-H6.x,h:_C.y-H6.y},Fs=B.top+70;function TC(C){let i=OC.back;return i-Math.max(0,Math.min(1,C))*(i-Fs)}function RC(C){return s6(0,TC(C)).y}var Bs="M7 3c-1.4 1.6-1.4 3.4 0 5s1.4 3.4 0 5-1.4 3.4 0 5 M12 3c-1.4 1.6-1.4 3.4 0 5s1.4 3.4 0 5-1.4 3.4 0 5 M17 3c-1.4 1.6-1.4 3.4 0 5s1.4 3.4 0 5-1.4 3.4 0 5",Es="M14.5 4.2a8 8 0 1 0 5.3 11.6A7 7 0 0 1 14.5 4.2z M18 3.5l.5 1.3 1.3.5-1.3.5-.5 1.3-.5-1.3-1.3-.5 1.3-.5z",Ds="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V17h5.2v-1.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z M9.6 19.2h4.8 M10.4 21.2h3.2";function n6(C,i,e,t){let o="#8f969f";return g`<g transform="translate(${C} ${i})">
    <circle r="21.5" fill="none" stroke=${o} stroke-width="2" />
    <g transform="translate(${-12*1.15} ${-12*1.15}) scale(${1.15})">
      ${t?g`<path d=${e} fill="none" stroke=${o} stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />`:g`<path d=${e} fill=${o} />`}
    </g>
  </g>`}function zs(C,i){let a=C.displayOn,H="#eef7ff",n="rgba(255,255,255,0.03)",V="#4fa7ff",s="rgba(255,255,255,0.045)",L=C.displayValue===void 0?"--":String(Math.max(0,Math.min(99,Math.round(C.displayValue)))).padStart(2," "),l=C.mistLevel,d=l>=7?3:l>=4?2:1;return g`
    <g class=${C.displayBlink&&a?"blink":""}>
      <rect x=${957} y=${992} width=${193} height=${106} rx="10" fill="#060708" />
      <rect x=${959} y=${994} width=${189} height=${102} rx="8.5" fill=${`url(#${i}-lcdGloss)`} />
      ${e0(a?L:"  ",1003,1010,36,56,{on:H,off:n,weight:.2,slant:.05,glow:a?`${i}-led`:void 0},.32)}
    </g>
    <g font-family=${"Helvetica, Arial, sans-serif"} font-weight="700">
      <g transform=${"translate(969 1006) scale(0.75)"} fill=${a&&C.wifi?V:s}>
        <path d="M12 21l3.6-4.8a6 6 0 0 0-7.2 0L12 21m0-18C7.9 3 4.2 4.4 1.2 6.6l1.8 2.4C5.5 7.2 8.6 6 12 6s6.5 1.2 9 3l1.8-2.4C19.8 4.4 16.1 3 12 3m0 6c-2.7 0-5.2.9-7.2 2.4l1.8 2.4C8.1 12.7 10 12 12 12s3.9.7 5.4 1.8l1.8-2.4C17.2 9.9 14.7 9 12 9z" />
      </g>
      <g transform=${"translate(969 1036) scale(0.75)"} class=${C.waterLow&&a?"blink-fast":""} fill=${a&&C.waterLow?"#ffb347":s}>
        <path d="M12 3.2s-6 6.8-6 10.8a6 6 0 0 0 12 0C18 10 12 3.2 12 3.2zM3 3l18 18-1.4 1.4L1.6 4.4z" />
      </g>
      <g transform=${"translate(1119 1006) scale(0.72)"} fill="none" stroke=${s} stroke-width="2.4">
        <circle cx="12" cy="13" r="8" /><path d="M12 9v4l2.5 2.5M9 2h6" />
      </g>
      <text x=${1117} y=${1058} font-size="17" fill=${a?H:s}>%</text>
      <text x=${970} y=${1090} font-size="10" letter-spacing="0.4" fill=${a&&C.mode==="auto"?V:s}>AUTO</text>
      ${["LOW","MED","HIGH"].map((c,m)=>{let f=1015+m*38,u=a&&C.mode!=="auto"&&m<d;return g`<rect x=${f} y=${1076} width="26" height="3.4" rx="1.2" fill=${u?V:s} />
          <text x=${f} y=${1090} font-size="10" fill=${u?V:s}>${c}</text>`})}
    </g>`}function ZC(C){let i=B.lt,e=B.lt+u7.w,{ledge:t,floor:r,r:o,floorBand:a}=u7,H=B.top,n="#173563",V=C==="right"?`translate(${B.lt+B.rt} 0) scale(-1 1)`:void 0;return g`<g transform=${V??b}>
    <!-- the finger slot under the lid's edge -->
    <rect x=${i} y=${H} width=${u7.w+4} height=${t-H} fill="#29579f" fill-opacity="0.42" />
    ${[.3,.55,.8].map(s=>g`<path d=${`M${i+u7.w*s} ${H+4} V${t-4}`} stroke=${n} stroke-opacity="0.22" stroke-width="3" />`)}
    <!-- the pocket -->
    <path d=${`M${i} ${t} H${e} V${r-o} Q${e} ${r} ${e-o} ${r} H${i} Z`} fill="#3a6db7" fill-opacity="0.42" />
    <!-- its floor, seen from just above -->
    <path d=${`M${i} ${r-a} H${e-3} Q${e-2} ${r-2} ${e-o} ${r} H${i} Z`} fill="#a9c7ec" fill-opacity="0.4" />
    <!-- a far edge of the moulding, faint through two walls -->
    <path d=${`M${e-18} ${t+12} L${i+26} ${r-a-6}`} stroke="#1d4486" stroke-opacity="0.22" stroke-width="3" />
    <!-- ledge, inner wall and floor edges -->
    <path d=${`M${i} ${t} H${e}`} stroke="#1d4486" stroke-opacity="0.55" stroke-width="3" />
    <path d=${`M${e} ${H} V${r-o} Q${e} ${r} ${e-o} ${r} H${i}`} fill="none" stroke=${n} stroke-opacity="0.75" stroke-width="5" />
    <!-- light caught just inside the inner wall -->
    <path d=${`M${e-8} ${t+8} V${r-o-6}`} stroke="#e6f0fb" stroke-opacity="0.45" stroke-width="3" />
  </g>`}function Is(){let{cx:C,rx:i,rim:e,crown:t,spoutAt:r,spoutH:o}=o3,a=[],H=60;for(let n=0;n<=H;n++){let V=-1+2*n/H,s=e-(e-t)*Math.pow(Math.max(0,1-Math.pow(Math.abs(V),2.6)),1/1.8),L=Math.min(1,Math.max(0,(.33-Math.abs(V-r))/.14));s-=o*L*L*(3-2*L),a.push(`${(C+V*(i+1.5)).toFixed(1)} ${s.toFixed(1)}`)}return`M${a.join(" L")}`}function Ns(C){let i=c=>`url(#${C}-${c})`,{cx:e,rx:t,ry:r,base:o,rim:a,crown:H,spoutAt:n,spoutH:V}=o3,s=e-t,L=e+t,l=e+n*t,d=H-V,p=Is();return g`
    <!-- soft shadow on the lid around the cap -->
    <ellipse cx=${e} cy=${o+1} rx=${t+10} ry=${r+4} fill="#000" opacity="0.14" filter=${i("soft")} />
    <!-- skirt -->
    <path d=${`M${s} ${a} V${o} A${t} ${r} 0 0 0 ${L} ${o} V${a} A${t} ${r} 0 0 1 ${s} ${a} Z`} fill=${i("nozSkirt")} />
    <path d=${`M${s+1} ${o} A${t} ${r} 0 0 0 ${L-1} ${o}`} fill="none" stroke="#7f8995" stroke-opacity="0.6" stroke-width="2" />
    <!-- shadow the dome's lip throws on the top of the skirt -->
    <path d=${`M${s} ${a+1} A${t} ${r} 0 0 0 ${L} ${a+1} V${a+6} A${t} ${r} 0 0 1 ${s} ${a+6} Z`} fill="#000" opacity="0.07" />
    <!-- dome and spout -->
    <path d=${`${p} L${L} ${a} A${t} ${r} 0 0 1 ${s} ${a} Z`} fill=${i("nozzle")} />
    <path d=${p} fill="none" stroke="#aab3bd" stroke-opacity="0.7" stroke-width="1.5" />
    <ellipse cx=${e-.32*t} cy=${H+8} rx=${.4*t} ry="5.5" fill="#fff" opacity="0.8" />
    <!-- groove between dome and skirt -->
    <path d=${`M${s} ${a} A${t} ${r} 0 0 0 ${L} ${a}`} fill="none" stroke="#97a1ac" stroke-width="2" />
    <path d=${`M${s+3} ${a+2.4} A${t-3} ${r} 0 0 0 ${L-3} ${a+2.4}`} fill="none" stroke="#fff" stroke-opacity="0.9" stroke-width="1.4" />
    <!-- the curved mist slot on top of the spout, just showing over its front lip -->
    <path d=${`M${l-17} ${d+2.6} Q${l} ${d-.2} ${l+17} ${d+1.8} Q${l} ${d+3.6} ${l-17} ${d+2.6} Z`} fill="#3a424c" />
    <path d=${`M${l-21} ${d+4.4} Q${l} ${d+1.6} ${l+21} ${d+3.6}`} fill="none" stroke="#fff" stroke-width="1.5" />`}function PC(C,i){let e=d=>`${i}-${d}`,t=d=>`url(#${e(d)})`,r=C.tankLifted?-95:0,o=TC(C.waterLevel),a=C.nightLight,H="#ffe2b0",n=C.misting,V=`M${B.lt} ${B.top} L${B.rt} ${B.top} L${B.rb} ${B.bot} L${B.lb} ${B.bot} Z`,s=`M${a1.lt} ${a1.top+6} Q${a1.lt} ${a1.top} ${a1.lt+8} ${a1.top} H${a1.rt-8} Q${a1.rt} ${a1.top} ${a1.rt} ${a1.top+6}
    L${a1.rb} ${a1.bot-30} Q${a1.rb-2} ${a1.bot} ${a1.rb-32} ${a1.bot} H${a1.lb+32} Q${a1.lb+2} ${a1.bot} ${a1.lb} ${a1.bot-30} Z`,L=`M${x1.tl} ${x1.top} L${x1.tr} ${x1.top} L${x1.br} ${x1.bot} L${x1.bl} ${x1.bot} Z`,l=g`
    <!-- contact shadow -->
    <ellipse cx="1055" cy=${a1.bot+22} rx="430" ry="26" fill=${t("shadow")} />

    <!-- BASE -->
    <path d=${s} fill=${t("baseH")} />
    <path d=${s} fill=${t("baseV")} />
    <path d=${`M${a1.lb+30} ${a1.bot-1} H${a1.rb-30}`} stroke="#5a6068" stroke-opacity="0.45" stroke-width="5" stroke-linecap="round" />
    <path d=${`M${a1.lb+40} ${a1.bot+9} H${a1.rb-40}`} stroke="#1a1d21" stroke-opacity=${C.dark?.7:.5} stroke-width="16" stroke-linecap="round" />
    <rect x=${a1.lt+4} y=${a1.top} width=${a1.rt-a1.lt-8} height="5" fill="#ffffff" />
    <rect x=${a1.lt+2} y=${a1.top+6} width=${a1.rt-a1.lt-4} height="3" fill="#000" opacity="0.1" />
    <!-- night light shining up out of the base -->
    <rect x=${a1.lt+60} y=${a1.top-6} width=${a1.rt-a1.lt-120} height="8" rx="4" fill=${H}
      opacity=${a*.9} style="transition: opacity .6s" />
    ${n6(898,1012,Es,!1)} ${n6(898,1078,Ds,!0)}
    ${n6(1209,1011,Bs,!0)} ${n6(1209,1077,M7,!1)}
    ${zs(C,i)}

    <!-- TANK, LID and NOZZLE (lift off together) -->
    <g transform="translate(0 ${r})" style="transition: transform .6s cubic-bezier(.3,.7,.2,1)">
      ${C.tankLifted?g`<rect x=${B.lb+20} y=${B.bot} width=${B.rb-B.lb-40} height=${-r} fill="#000" opacity="0.16" filter=${t("soft")} />`:null}
      <g clip-path=${t("tankClip")}>
        <!-- see-through blue plastic (back wall), deeper under the lid -->
        ${C.dark?g`<rect x=${B.lt} y=${B.top} width=${B.rt-B.lt} height=${B.bot-B.top} fill="#9fb4d2" opacity="0.2" />`:null}
        <rect x=${B.lt} y=${B.top} width=${B.rt-B.lt} height=${B.bot-B.top} fill=${t("tankBody")} />
        <rect x=${B.lt} y=${B.top} width=${B.rt-B.lt} height=${B.bot-B.top} fill=${t("tankEdge")} />

        <!-- under the lid: the rim, and the stepped collar the mist tube hangs from (the nozzle sits right above it) -->
        <rect x=${B.lt} y=${B.top} width=${B.rt-B.lt} height="18" fill="#22477f" opacity="0.8" />
        <path d=${`M1022 236 H${B.rt-u7.w}`} stroke="#1d4486" stroke-opacity="0.3" stroke-width="3" />
        <path d="M806 228 H1022 V256 L1012 262 V278 L990 292 H845 L823 278 V262 L806 256 Z" fill=${t("collar")} />
        <path d="M806 230 H1022" stroke="#7da6de" stroke-width="3" />
        <path d="M823 262 H1012" stroke="#1d4486" stroke-opacity="0.6" stroke-width="3" />
        <!-- lift handles, one in each side wall -->
        ${ZC("left")} ${ZC("right")}

        <!-- mist tube: a tapered cylinder from the collar down into its socket -->
        <path d=${L} fill=${t("tube")} />
        <g clip-path=${t("tubeClip")} opacity=${n?1:0} style="transition: opacity 1s">
          <rect class="tube-mist" x=${x1.tl-10} y="0" width="180" height="200" fill=${t("tubeMist")} />
          <rect class="tube-mist d2" x=${x1.tl-10} y="0" width="180" height="200" fill=${t("tubeMist")} />
        </g>
        <path d=${`M${x1.tl+30} ${x1.top+4} L${x1.bl+24} ${x1.bot-8}`} stroke="#ffffff" stroke-opacity="0.32" stroke-width="10" stroke-linecap="round" />
        <path d=${`M${x1.tl+4} ${x1.top+2} L${x1.bl+3} ${x1.bot}`} stroke="#1d4486" stroke-opacity="0.45" stroke-width="4" />
        <path d=${`M${x1.tr-4} ${x1.top+2} L${x1.br-3} ${x1.bot}`} stroke="#1d4486" stroke-opacity="0.55" stroke-width="5" />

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
        <path d=${`M${x1.bl-1} 700 V752 Q${(x1.bl+x1.br)/2} 764 ${x1.br+1} 752 V700`} fill="#4a7fc6" opacity="0.38" />

        <!-- night-light lens: a small clear dome -->
        <ellipse cx="1040" cy="880" rx="36" ry="9" fill="#cfe1f5" />
        <path d="M1016 880 A24 26 0 0 1 1064 880 Z" fill=${t("dome")} />
        <ellipse cx="1031" cy="864" rx="7" ry="5" fill="#ffffff" opacity="0.85" />

        <!-- ribbed filter cap in its round recess -->
        <ellipse cx="1210" cy="834" rx="86" ry="22" fill="#a9c6ea" />
        <ellipse cx="1210" cy="834" rx="86" ry="22" fill="none" stroke="#eef5fd" stroke-width="4" />
        <ellipse cx="1210" cy="838" rx="70" ry="15" fill="#86a9d8" opacity="0.7" />
        <path d="M1152 752 Q1152 738 1166 738 H1252 Q1266 738 1266 752 V838 Q1209 852 1152 838 Z" fill=${t("frostCyl")} />
        ${Array.from({length:9},(d,p)=>{let c=1160+p*12.5,m=1-Math.abs((c-1209)/60);return g`<path d=${`M${c} 752 V836`} stroke="#7e9fcc" stroke-opacity=${(.25+.45*(1-m)).toFixed(2)} stroke-width="3.5" />`})}
        <ellipse cx="1209" cy="745" rx="52" ry="8" fill="#eef5fd" opacity="0.85" />

        <!-- water: tints everything below its surface -->
        ${C.waterLevel>0?g`<g>
              <rect x=${B.lt} y=${o} width=${B.rt-B.lt} height=${B.bot-o} fill=${t("water")} />
              <g class=${n?"wave":"wave still"}>
                <path d=${wC(o,B.lt-240,B.rt+240)} fill="none" stroke="#f2f8ff" stroke-opacity="0.85" stroke-width="3" />
                <path d=${wC(o+9,B.lt-240,B.rt+240)} fill="none" stroke="#123a7a" stroke-opacity="0.18" stroke-width="8" />
              </g>
            </g>`:null}

        <!-- front wall of the tank over everything inside -->
        <rect x=${B.lt} y=${B.top} width=${B.rt-B.lt} height=${B.bot-B.top} fill="#3a78cc" opacity="0.1" />
      </g>
      <!-- gloss on the plastic -->
      <path d=${V} fill=${t("sheen")} opacity="0.45" />
      <!-- night light glow through water and plastic -->
      <g clip-path=${t("tankClip")} opacity=${a} style="transition: opacity .8s">
        <rect x=${B.lt} y=${B.top} width=${B.rt-B.lt} height=${B.bot-B.top} fill=${t("nl")} style="mix-blend-mode:screen" />
      </g>
      <path d=${`M${B.lt+5} ${B.top+10} L${B.lb+5} ${B.bot-4}`} stroke="#ffffff" stroke-opacity="0.42" stroke-width="5" />
      <path d=${`M${B.rt-6} ${B.top+10} L${B.rb-6} ${B.bot-4}`} stroke="#ffffff" stroke-opacity="0.28" stroke-width="4" />
      <!-- logo (printed grey on the tank) -->
      <text x="1076" y="374" text-anchor="middle" font-family="'Avenir Next','Montserrat','Helvetica Neue',Arial,sans-serif"
        font-size="74" font-weight="500" fill="#7b8592" fill-opacity="0.9" letter-spacing="-1">lēvoit</text>
      <!-- white lid -->
      <rect x=${a2.l} y=${a2.top} width=${a2.r-a2.l} height=${a2.face-a2.top+2} rx="5" fill=${t("lidTop")} />
      <rect x=${a2.l} y=${a2.face} width=${a2.r-a2.l} height=${a2.bot-a2.face} rx="6" fill=${t("lidFace")} />
      <path d=${`M${a2.l+4} ${a2.face+1} H${a2.r-4}`} stroke="#ffffff" stroke-width="3" />
      <path d=${`M${a2.l+2} ${a2.bot} H${a2.r-2}`} stroke="#25303d" stroke-opacity="0.55" stroke-width="5" />
      <!-- nozzle -->
      ${Ns(i)}
    </g>`;return v`<svg viewBox=${C.trace?`0 0 ${SC.w} ${SC.h}`:`0 0 ${V6[0]} ${V6[1]}`}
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
        <stop offset="0" stop-color=${H} stop-opacity="0.95" />
        <stop offset="0.45" stop-color=${H} stop-opacity="0.35" />
        <stop offset="1" stop-color=${H} stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${e("room")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color=${H} stop-opacity="0.5" />
        <stop offset="1" stop-color=${H} stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${e("shadow")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#000" stop-opacity=${C.dark?.55:.3} />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
      <filter id=${e("led")} x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="2.6" result="b" />
        <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
      <filter id=${e("soft")} x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="5" /></filter>
      <clipPath id=${e("tankClip")}>
        <path d=${`M${B.lt} ${B.top} L${B.rt} ${B.top} L${B.rb} ${B.bot} L${B.lb} ${B.bot} Z`} />
      </clipPath>
      <clipPath id=${e("tubeClip")}><path d=${`M${x1.tl} ${x1.top} L${x1.tr} ${x1.top} L${x1.br} ${x1.bot} L${x1.bl} ${x1.bot} Z`} /></clipPath>
    </defs>
    ${C.trace?l:g`
        <!-- light the night light throws into the room -->
        <ellipse cx="200" cy="262" rx="210" ry="175" fill=${t("room")} opacity=${a*(C.dark?.7:.35)} style="transition: opacity .8s" />
        <g transform=${`translate(${$C} ${kC}) scale(${h7})`}>${l}</g>`}
  </svg>`}function wC(C,i,e){let t=`M${i} ${C}`;for(let r=i;r<e;r+=110)t+=" q27.5 -5 55 0 t55 0";return t}var FC=`
  .wave { animation: aa-wave 3.2s linear infinite; }
  .wave.still { animation-duration: 9s; }
  @keyframes aa-wave { from { transform: translateX(0); } to { transform: translateX(-110px); } }
  .tube-mist { animation: aa-rise 2.4s linear infinite; }
  .tube-mist.d2 { animation-delay: -1.2s; }
  @keyframes aa-rise { from { transform: translateY(760px); } to { transform: translateY(80px); } }
  .blink { animation: aa-blink 1s steps(2, start) infinite; }
  .blink-fast { animation: aa-blink .7s steps(2, start) infinite; }
  @keyframes aa-blink { to { opacity: 0.15; } }
`;function BC(){let C="demo_levoit_300s",i="bedroom_humidifier";return{platform:"vesync",device:i1(C,"VeSync","Classic300S","Bedroom Humidifier",{sw_version:"1.0.07"}),entities:[{entity_id:`humidifier.${i}`,state:"on",attributes:{friendly_name:"Bedroom Humidifier",available_modes:["auto","normal","sleep"],min_humidity:30,max_humidity:80,current_humidity:41,humidity:50,mode:"auto",supported_features:1,device_class:"humidifier"},reg:{translation_key:"vesync"}},{entity_id:`number.${i}_mist_level`,state:"5",attributes:{friendly_name:"Bedroom Humidifier Mist level",min:1,max:9,step:1,mode:"slider"},reg:{translation_key:"mist_level"}},{entity_id:`select.${i}_night_light_level`,state:"off",attributes:{friendly_name:"Bedroom Humidifier Night light level",options:["bright","dim","off"]},reg:{translation_key:"night_light_level",entity_category:"config"}},{entity_id:`switch.${i}_display`,state:"on",attributes:{friendly_name:"Bedroom Humidifier Display"},reg:{translation_key:"display",entity_category:"config"}},{entity_id:`switch.${i}_auto_off`,state:"off",attributes:{friendly_name:"Bedroom Humidifier Auto Off"},reg:{translation_key:"auto_off_config",entity_category:"config"}},{entity_id:`binary_sensor.${i}_low_water`,state:"off",attributes:{friendly_name:"Bedroom Humidifier Low water",device_class:"problem"},reg:{translation_key:"water_lacks"}},{entity_id:`binary_sensor.${i}_water_tank_lifted`,state:"off",attributes:{friendly_name:"Bedroom Humidifier Water tank lifted",device_class:"problem"},reg:{translation_key:"water_tank_lifted"}},{entity_id:`sensor.${i}_humidity`,state:"41",attributes:{friendly_name:"Bedroom Humidifier Humidity",device_class:"humidity",unit_of_measurement:"%",state_class:"measurement"}}],service(e,t,r,o){let a=o.entity_id,H=`humidifier.${i}`;return t==="humidifier"?(r==="turn_on"?e.set(H,"on"):r==="turn_off"?e.set(H,"off"):r==="toggle"?e.set(H,e.get(H)?.state==="on"?"off":"on"):r==="set_mode"?(e.set(H,"on",{mode:o.mode}),o.mode==="sleep"?e.set(`switch.${i}_display`,"off"):e.set(`switch.${i}_display`,"on")):r==="set_humidity"&&e.set(H,void 0,{humidity:Number(o.humidity)}),!0):(t==="number"&&r==="set_value"&&e.set(a,String(o.value)),t==="select"&&r==="select_option"&&e.set(a,String(o.option)),t==="switch"&&e.set(a,r==="turn_on"?"on":r==="turn_off"||e.get(a)?.state==="on"?"off":"on"),!0)},tick(e,t){let r=e.get(`humidifier.${i}`);if(!r)return;let o=Number(r.attributes.current_humidity??41),a=Number(r.attributes.humidity??50),H=r.state==="on"&&e.get(`binary_sensor.${i}_low_water`)?.state!=="on",n=Number(e.get(`number.${i}_mist_level`)?.state??5),V=H?r.attributes.mode==="auto"?a:38+n*3:36,s=o2(o,V,H?.05+n*.012:.02,t);if(Math.round(s*10)!==Math.round(o*10)){let L=Math.round(s);e.set(`humidifier.${i}`,void 0,{current_humidity:Math.round(s*10)/10}),e.set(`sensor.${i}_humidity`,String(L))}}}}function P1(C,i,e){try{if(C?.entities&&C?.devices){let t=X1(C,i,e);if(t.length)return{device:t[0]}}}catch{}return{demo:!0}}var Ws={off:0,dim:.5,bright:1},f7=class extends v1{constructor(){super(...arguments);this.primaryRole="humidifier";this.viewBox=V6;this.defaultName="Levoit Classic 300S";this.roleSpecs={humidifier:{domains:["humidifier"],keys:["vesync"],anyOfDomain:!0},mist_level:{domains:["number"],keys:["mist_level"],patterns:[/mist_level$/,/mist/]},night_light:{domains:["select","light","number"],keys:["night_light_level","night_light"],patterns:[/night_light/]},display:{domains:["switch"],keys:["display"],patterns:[/_display$/]},auto_off:{domains:["switch"],keys:["auto_off_config","automatic_stop"],patterns:[/auto_off|automatic_stop/]},water_lacks:{domains:["binary_sensor"],keys:["water_lacks"],patterns:[/low_water|water_lacks|lack/]},tank_lifted:{domains:["binary_sensor"],keys:["water_tank_lifted"],patterns:[/tank_lifted/]},humidity:{domains:["sensor"],deviceClasses:["humidity"],patterns:[/humidity$/]}}}static getConfigElement(){return document.createElement("levoit-classic-300s-card-editor")}static getStubConfig(e){return P1(e,["vesync"],t=>/classic ?300s|luh-a601s/.test(t.model)||/classic ?300s/.test(t.name))}getGridOptions(){return{columns:12,rows:"auto",min_columns:6}}demoFixture(){return BC()}uiMode(){let e=this.pending("mode",this.attr("humidifier","mode"));return e==="sleep"?"sleep":e==="auto"||e==="humidity"?"auto":"manual"}haModeFor(e){let t=this.attr("humidifier","available_modes")??["auto","normal","sleep"];return e==="manual"?t.includes("normal")?"normal":t.includes("manual")?"manual":"normal":e}current(){return this.num("humidifier","current_humidity")??this.num("humidity")}target(){return this.pending("target",this.num("humidifier","humidity"))}mistLevel(){let e=this.pending("mist",this.num("mist_level"));return Math.max(1,Math.min(9,Math.round(e??5)))}nightLevel(){let e=this.ent("night_light");if(!e)return 0;let t=e.entity_id.split(".")[0];if(t==="select")return Ws[this.pending("night",e.state)]??0;if(t==="light")return e.state==="on"?Number(e.attributes.brightness??255)/255:0;let r=Number(this.pending("night",e.state));return Number.isFinite(r)?r/100:0}waterLow(){return this.isTrue("water_lacks")}tankLifted(){return this.isTrue("tank_lifted")}displayEnabled(){return this.ent("display")?this.pending("display",this.st("display"))==="on":!0}misting(){if(!this.pending("power",this.isOn())||this.waterLow()||this.tankLifted())return!1;if(this.uiMode()==="auto"){let e=this.current(),t=this.target();if(e!==void 0&&t!==void 0&&e>=t+1)return!1}return!0}effectiveLevel(){return this.uiMode()==="sleep"?2:this.mistLevel()}statusText(){let e=this.ent("humidifier");if(!e||e.state==="unavailable")return"Offline";if(!this.pending("power",this.isOn()))return"Off";if(this.tankLifted())return"Water tank removed";if(this.waterLow())return"Out of water";let t=this.uiMode(),r=this.target();return t==="auto"?this.misting()?`Auto \xB7 Humidifying to ${this.fmt(r)}%`:`Auto \xB7 Target ${this.fmt(r)}% reached`:t==="sleep"?"Sleep \xB7 Quiet mist, display off":`Manual \xB7 Mist level ${this.mistLevel()}`}alerts(){let e=[];return this.tankLifted()?e.push({icon:J5,text:"The water tank is off the base. Seat it to resume."}):this.waterLow()&&e.push({icon:J5,text:"Water tank is empty. Refill it to resume misting."}),e}stats(){let e=this.current(),t=this.uiMode(),r=this.pending("power",this.isOn());return[{key:"hum",icon:X5,label:"Humidity",value:this.fmt(e),unit:"%",entity:this.eid("humidity")??this.eid("humidifier")},{key:"mist",icon:C3,label:"Mist",value:r?t==="sleep"?"Quiet":String(this.mistLevel()):"Off",unit:r&&t!=="sleep"?"/9":void 0,sub:t==="auto"&&r?"Auto":void 0,entity:this.eid("mist_level")},{key:"water",icon:i3,label:"Water",value:this.tankLifted()?"Removed":this.waterLow()?"Empty":"OK",tone:this.tankLifted()||this.waterLow()?"warn":"good",entity:this.eid("water_lacks")}]}view(){let e=this.pending("power",this.isOn()),t=this.pending("showTarget",!1),r=this.uiMode();return{on:e,displayOn:e&&this.displayEnabled()&&r!=="sleep",displayValue:t?this.target():this.current(),displayBlink:t,mode:r,mistLevel:this.effectiveLevel(),misting:this.misting(),nightLight:this.nightLevel(),waterLow:this.waterLow(),tankLifted:this.tankLifted(),wifi:this.has("humidifier"),waterLevel:this.waterLow()?.05:.68,dark:this.dark}}renderStage(){return PC(this.view(),this.uid)}renderOverlay(){let e=this.current(),t=this.target();return e===void 0?b:v`<div class="hero left">
      <div class="big">${this.fmt(e)}<span class="u">%</span></div>
      <div class="cap">Relative humidity</div>
      ${t!==void 0?v`<div class="cap2">Target ${this.fmt(t)}%</div>`:b}
    </div>`}syncEffects(e){let t=this.view(),r=t.mistLevel;if(t.misting){let o=t.dark,a=o?"236,244,252":"128,150,180";e.set("jet",{kind:"puff",x:A7.x,y:A7.y-1,spreadX:3.5,spreadY:1,rate:10+r*3,angle:L6,cone:.12,speed:[40+r*6,58+r*8],life:[.7,1.1],size:[3.5,9+r*.6],alpha:o?.12+r*.008:.16+r*.01,color:a,drag:1.1,turbulence:4,fadeIn:.1});let H=Math.cos(L6),n=14+r*1.5;e.set("mist",{kind:"puff",x:A7.x+H*n,y:A7.y-n,spreadX:6,spreadY:4,rate:4+r*2.2,angle:(L6-Math.PI/2)/2,cone:.35,speed:[14+r*2.5,26+r*3.5],life:[2.4,3.4+r*.15],size:[9,26+r*2.4],alpha:o?.07+r*.007:.09+r*.009,color:a,drag:.45,gravity:[0,3],turbulence:13,fadeIn:.2});let V=RC(t.waterLevel);e.set("bubbles",{kind:"dot",x:250,y:a3.y+a3.h-6,spreadX:10,rate:.6+r*.18,angle:-Math.PI/2,cone:.15,speed:[22,40],life:[2.5,4],size:[1.1,1.7],alpha:.75,color:"235,245,255",turbulence:4,clip:[a3.x,V+2,a3.w,a3.y+a3.h-V-2]})}else e.set("jet",null),e.set("mist",null),e.set("bubbles",null)}renderControls(){let e=this.pending("power",this.isOn()),t=this.uiMode(),r=this.attr("humidifier","available_modes")??["auto","normal","sleep"],o=[{value:"auto",label:"Auto",icon:e3},{value:"sleep",label:"Sleep",icon:m7},{value:"manual",label:"Manual",icon:Te}].filter(d=>d.value==="manual"?r.includes("normal")||r.includes("manual"):r.includes(d.value)),a=this.num("humidifier","min_humidity")??30,H=this.num("humidifier","max_humidity")??80,n=this.target(),V=this.nightLevel(),s=V>=1?"Bright":V>0?"Dim":"Off",L=this.displayEnabled(),l=this.st("auto_off")==="on";return v`
      <aa-segmented
        .options=${o}
        .value=${e?t:""}
        label="Mode"
        @value-changed=${d=>this.setMode(d.detail.value)}
      ></aa-segmented>
      <div class="row">
        <div class="row-head"><span>Target humidity${t==="auto"?"":" \xB7 used in Auto"}</span><span class="val">${this.fmt(n)}%</span></div>
        <aa-slider
          novalue
          label="Target humidity"
          unit="%"
          .min=${a}
          .max=${H}
          .step=${1}
          .value=${n??50}
          .marker=${this.current()}
          @value-changing=${()=>this.setPending("showTarget",!0,4e3)}
          @value-changed=${d=>this.setTarget(d.detail.value)}
        ></aa-slider>
      </div>
      ${this.ent("mist_level")?v`<div class="row">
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
          </div>`:b}
      <div class="chips">
        ${this.ent("night_light")?v`<button class="chip ${V>0?"on":""}" @click=${()=>this.cycleNight()} title="Night light">
              ${R(V>0?L7:l7)} Night light
              <span class="state">${s}</span>
            </button>`:b}
        ${this.ent("display")?v`<button
              class="chip ${L?"on":""}"
              ?disabled=${t==="sleep"&&e}
              title=${t==="sleep"&&e?"The display stays off in Sleep mode":"Display"}
              @click=${()=>this.toggleSwitch("display","display",L)}
            >
              ${R(ve)} Display <span class="state">${L?"On":"Off"}</span>
            </button>`:b}
        ${this.ent("auto_off")?v`<button
              class="chip ${l?"on":""}"
              title="Turn off automatically once the target humidity is reached"
              @click=${()=>this.toggleSwitch("auto_off","autooff",l)}
            >
              ${R(A0)} Auto off <span class="state">${l?"On":"Off"}</span>
            </button>`:b}
      </div>
    `}setMode(e){let t=this.eid("humidifier");if(!t)return;let r=this.haModeFor(e);this.setPending("mode",r),this.setPending("power",!0),this.call("humidifier","set_mode",{entity_id:t,mode:r})}setTarget(e){let t=this.eid("humidifier");t&&(this.setPending("target",e,2e5),this.setPending("showTarget",!0,4e3),this.call("humidifier","set_humidity",{entity_id:t,humidity:e}))}setMist(e){let t=this.eid("mist_level");t&&(this.setPending("mist",e),this.call("number","set_value",{entity_id:t,value:e}))}cycleNight(){let e=this.ent("night_light");if(!e)return;let t=e.entity_id.split(".")[0],r=this.nightLevel();if(t==="select"){let o=e.attributes.options??["bright","dim","off"],a=r===0?"dim":r<1?"bright":"off",H=o.includes(a)?a:o[0];this.setPending("night",H),this.call("select","select_option",{entity_id:e.entity_id,option:H})}else if(t==="light")r===0?this.call("light","turn_on",{entity_id:e.entity_id,brightness_pct:50}):r<1?this.call("light","turn_on",{entity_id:e.entity_id,brightness_pct:100}):this.call("light","turn_off",{entity_id:e.entity_id});else{let o=r===0?50:r<1?100:0;this.setPending("night",String(o)),this.call("number","set_value",{entity_id:e.entity_id,value:o})}}toggleSwitch(e,t,r){let o=this.eid(e);o&&(this.setPending(t,r?"off":"on"),this.call("switch",r?"turn_off":"turn_on",{entity_id:o}))}};f7.styles=[_1,k1,U`${R1(FC)}`,U`:host { --aa-accent: #3d8bfd; }`];var EC={w:500,h:700},e4=[400,460],x7=.53,UC=250-247.5*x7,qC=432-666*x7,n3=(C,i)=>({x:UC+C*x7,y:qC+i*x7}),Q={l:55,r:440,top:72,bot:640},E1={back:26,corner:62,front:72},DC=388,Z1={x:233,y:456,w:12,h:126},H3=(Q.l+Q.r)/2,zC=n3(Q.l+50,52),Gs=n3(Q.r-50,52),t0={x0:zC.x,x1:Gs.x,y:zC.y},l6=n3(Z1.x,Z1.y),IC=n3(Z1.x+Z1.w,Z1.y+Z1.h),g5={x:l6.x,y:l6.y,w:IC.x-l6.x,h:IC.y-l6.y},NC=n3(Q.l,Q.top),WC=n3(Q.r,Q.bot),Ee={x0:NC.x,x1:WC.x,top:NC.y,bottom:WC.y},M6=(()=>{let C=n3(Q.r-6,600);return`M${C.x} ${C.y} C${C.x+22} ${C.y} ${C.x+26} ${C.y+26} ${C.x+40} ${C.y+32} S ${C.x+60} ${C.y+38} ${e4[0]+10} ${C.y+38}`})(),v5={auto:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm-2.2 12.5L12 8l2.2 7.5M10.4 13.4h3.2",laundry:"M8 4l-4 3 2 3 2-1v11h8V9l2 1 2-3-4-3h-2a2 2 0 0 1-4 0z",plug:"M9 3v5M15 3v5M7 8h10v3a5 5 0 0 1-10 0zM12 16v5",wifi:"M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0M12 19.5v.1",bucket:"M6 6h12l-1.4 13H7.4zM5 6h14M9 3h6",defrost:"M12 3s-5 6-5 10a5 5 0 0 0 10 0c0-4-5-10-5-10zM10 13h4M12 11v4",timer:"M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z",lock:"M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5z",pump:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",fan:"M12 12m-2 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0M12 10C11 5 7 4 6 7s3 4 6 5M14 12c5-1 6 3 3 4s-4-3-5-6M10.3 13.2c-2 4.6 1 7.4 3 5.4s-1-4-3.3-5.4",mode:"M7 17V7l5 6 5-6v10",minus:"M7 12h10",power:"M12 4v8M8 6.5a7 7 0 1 0 8 0",plus:"M7 12h10M12 7v10"};function x5(C,i,e,t,r,o=""){let a=t/24;return g`<g class=${o} transform="translate(${i-t/2} ${e-t/2}) scale(${a})">
    <path d=${C} fill="none" stroke=${r} stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" />
  </g>`}function Us(C,i){let e=C.on,t="#f2f8ff",r="rgba(70,76,86,0.22)",o="#ff4d4f",a=L=>e&&L?t:r,H=C.mode==="low"?1:C.mode==="medium"?2:C.mode==="high"?3:0,n=C.displayValue===void 0?"--":String(Math.max(0,Math.min(99,Math.round(C.displayValue)))).padStart(2," "),V=18,s=e?`url(#${i}-led)`:void 0;return g`
    <rect x="0" y="0" width="380" height="60" rx="4" fill=${`url(#${i}-panel)`} />
    <g filter=${s??""}>
      ${[1,2,3].map((L,l)=>g`<g fill=${a(H===L||C.mode==="dryer"&&L===3)}>
          ${Array.from({length:L},(d,p)=>g`<rect x=${70+l*14+p*3-(L-1)*1.5} y=${V-5} width="1.6" height="10" rx="0.6" />`)}
        </g>`)}
      ${x5(v5.auto,122,V,10,a(C.mode==="auto"))}
      ${x5(v5.laundry,138,V,10,a(C.mode==="dryer"))}
      ${x5(v5.plug,154,V,10,a(!0))}
      <g class=${C.displayBlink&&e?"blink":""}>
        ${e0(e?n:"  ",170,V-10,11,20,{on:t,off:"rgba(70,76,86,0.08)",weight:.2,slant:.06},.3)}
      </g>
      <text x="200" y=${V+9} font-size="6" font-family="Helvetica, Arial, sans-serif" font-weight="700" fill=${a(!0)}>%</text>
      ${x5(v5.wifi,218,V,10,a(C.wifi))}
      ${x5(v5.bucket,234,V,10,e&&C.bucketFull?o:r,C.bucketFull&&e?"blink-slow":"")}
      ${x5(v5.defrost,250,V,10,r)}
      ${x5(v5.timer,266,V,10,r)}
      ${x5(v5.lock,282,V,10,r)}
      ${x5(v5.pump,298,V,10,e&&C.pump?C.pumpFault?o:t:r,C.pumpFault&&e?"blink-slow":"")}
    </g>
    ${[["fan",92],["mode",124],["minus",156],["power",190],["plus",224],["timer",256],["lock",288]].map(([L,l])=>g`<g>
        <circle cx=${l} cy="44" r="8.5" fill="none" stroke="rgba(70,76,86,0.42)" stroke-width="1" />
        ${x5(v5[L],Number(l),44,10,"rgba(70,76,86,0.6)")}
      </g>`)}
  `}var d6=2*E1.front-E1.corner;function v7(C,i=0,e=1,t=12){let r=Q.l+14+10*C,o=Q.r-14-10*C,a=E1.corner-2-(E1.corner-E1.back-6)*C,H=(E1.front-E1.corner)*(1-C)+1.5*C,n=[];for(let V=0;V<=t;V++){let s=i+(e-i)*V/t;n.push([r+(o-r)*s,a+4*H*s*(1-s)])}return n}var GC=C=>C.map(([i,e],t)=>`${t?"L":"M"}${i.toFixed(1)} ${e.toFixed(2)}`).join(""),qs=Array.from({length:9},(C,i)=>.05+.71*Math.pow(i/8,1.12)),v0={t0:.18,t1:.52,u0:.17,u1:.83};function jC(C,i){let e=l=>`${i}-${l}`,t=l=>`url(#${e(l)})`,r=Math.max(0,Math.min(1,C.bucketFull?1:C.bucket)),o=Z1.y+Z1.h*(1-r),a=`M${Q.l} ${E1.corner} Q${H3} ${d6} ${Q.r} ${E1.corner}
    V${Q.bot-24} Q${Q.r} ${Q.bot} ${Q.r-26} ${Q.bot} H${Q.l+26} Q${Q.l} ${Q.bot} ${Q.l} ${Q.bot-24} Z`,H=`M${Q.l} ${E1.corner} C${Q.l} ${E1.back+16} ${Q.l+7} ${E1.back} ${Q.l+32} ${E1.back}
    H${Q.r-32} C${Q.r-7} ${E1.back} ${Q.r} ${E1.back+16} ${Q.r} ${E1.corner} Q${H3} ${d6} ${Q.l} ${E1.corner} Z`,n=v7(v0.t0,v0.u0,v0.u1),V=v7(v0.t1,v0.u0+.01,v0.u1-.01),s=`${GC(n)}L${V.slice().reverse().map(([l,d])=>`${l.toFixed(1)} ${d.toFixed(2)}`).join("L")}Z`,L=g`
    <ellipse cx=${H3} cy=${Q.bot+18} rx="250" ry="18" fill=${t("shadow")} />
    <!-- casters -->
    ${[118,377].map(l=>g`<g>
        <rect x=${l-26} y=${Q.bot-8} width="52" height="20" rx="5" fill="#26292d" />
        <rect x=${l-18} y=${Q.bot+6} width="36" height="17" rx="7" fill="#1b1d20" />
        <rect x=${l-14} y=${Q.bot+8} width="14" height="4" rx="2" fill="#4f555d" opacity="0.7" />
      </g>`)}

    <!-- front shell -->
    <path d=${a} fill=${t("bodyH")} />
    <path d=${a} fill=${t("bodyV")} />
    <!-- handle recesses glimpsed at the sides -->
    <path d=${`M${Q.l+1.5} 118 v62`} stroke="#9aa1a9" stroke-width="3.5" stroke-linecap="round" opacity="0.65" />
    <path d=${`M${Q.r-1.5} 118 v62`} stroke="#8d949c" stroke-width="3.5" stroke-linecap="round" opacity="0.75" />
    <!-- logo -->
    <text x=${H3-8} y="151" text-anchor="middle" font-family="'Avenir Next','Futura','Montserrat','Helvetica Neue',Arial,sans-serif"
      font-size="14.5" font-weight="500" fill="#6b6f75" letter-spacing="0.3">GoveeLife</text>

    <!-- bucket: seam, darker lower edge, level window and caution label -->
    <path d=${`M${Q.l+1} ${DC} H${Q.r-1}`} stroke="#000" stroke-opacity="0.2" stroke-width="1.6" />
    <path d=${`M${Q.l+2} ${DC+2} H${Q.r-2}`} stroke="#ffffff" stroke-opacity="0.95" stroke-width="1.6" />
    <path d=${`M${Q.l+30} ${Q.bot-2} H${Q.r-30}`} stroke="#000" stroke-opacity="0.12" stroke-width="4" stroke-linecap="round" />
    <g>
      <rect x=${Z1.x-2.5} y=${Z1.y-2.5} width=${Z1.w+5} height=${Z1.h+5} rx="8" fill="#e8eaed" />
      <rect x=${Z1.x} y=${Z1.y} width=${Z1.w} height=${Z1.h} rx="6" fill=${t("win")} />
      <g clip-path=${t("winClip")}>
        <rect x=${Z1.x} y=${o} width=${Z1.w} height=${Z1.y+Z1.h-o} fill=${t("water")} style="transition: y 1.5s ease, height 1.5s ease" />
        <rect x=${Z1.x} y=${o} width=${Z1.w} height="2" fill="#e6f3ff" opacity="0.9" />
      </g>
      <rect x=${Z1.x+2} y=${Z1.y+6} width="2.4" height=${Z1.h-12} rx="1.2" fill="#fff" opacity="0.35" />
    </g>
    <g opacity="0.8">
      <text x="326" y="459" font-family="Helvetica, Arial, sans-serif" font-size="5.2" font-weight="700" fill="#4b4f55">Caution</text>
      ${[0,1,2,3].map(l=>g`<rect x="326" y=${463+l*4} width=${l===3?34:58} height="1.6" fill="#8b9096" />`)}
    </g>

    <!-- top, seen from just above: louvered outlet nearest, vent opening under it, touch panel at the back -->
    <path d=${H} fill=${t("top")} />
    <g clip-path=${t("topClip")}>
      <path d=${s} fill="#7d858f" opacity="0.2" />
      ${[.3,.44,.56,.7].map(l=>{let d=v7(v0.t0,l,l,1)[0],p=v7(v0.t1,l,l,1)[0];return g`<path d=${`M${d[0].toFixed(1)} ${d[1].toFixed(2)}L${p[0].toFixed(1)} ${p[1].toFixed(2)}`} stroke="#fbfcfd" stroke-width="1.1" opacity="0.9" />`})}
      ${qs.map(l=>g`<path d=${GC(v7(l))} fill="none" stroke="#aeb5be" stroke-opacity=${(.75-.3*l).toFixed(2)} stroke-width="1.1" />`)}
      <!-- touch panel along the back edge, foreshortened -->
      <g transform=${`translate(${H3-190*.56} ${E1.back+4}) scale(0.56 ${9/60})`}>${Us(C,i)}</g>
    </g>
    <path d=${H} fill="none" stroke="#ffffff" stroke-width="1.2" />
    <!-- crease where the top rolls over into the front -->
    <path d=${`M${Q.l+2} ${E1.corner} Q${H3} ${d6} ${Q.r-2} ${E1.corner}`} fill="none" stroke="#a9b2bf" stroke-opacity="0.75" stroke-width="1.6" />
    <path d=${`M${Q.l+4} ${E1.corner+2.6} Q${H3} ${d6+2.6} ${Q.r-4} ${E1.corner+2.6}`} fill="none" stroke="#ffffff" stroke-width="3" />
  `;return v`<svg viewBox=${C.trace?`0 0 ${EC.w} ${EC.h}`:`0 0 ${e4[0]} ${e4[1]}`}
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
        <stop offset="0" stop-color="#000" stop-opacity=${C.dark?.6:.32} />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
      <filter id=${e("led")} x="-10%" y="-40%" width="120%" height="180%">
        <feGaussianBlur stdDeviation="0.9" result="b" />
        <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
      <clipPath id=${e("topClip")}><path d=${H} /></clipPath>
      <clipPath id=${e("winClip")}><rect x=${Z1.x} y=${Z1.y} width=${Z1.w} height=${Z1.h} rx="6" /></clipPath>
    </defs>
    ${C.trace?L:g`
        ${C.pump?g`<g>
              <path d=${M6} fill="none" stroke="#000" stroke-opacity="0.18" stroke-width="7" transform="translate(0 4)" />
              <path d=${M6} fill="none" stroke="#d7dde4" stroke-width="6" stroke-linecap="round" />
              <path d=${M6} fill="none" stroke="#fff" stroke-opacity="0.8" stroke-width="1.4" transform="translate(0 -1.5)" />
              <path class=${C.pumping?"hose-flow":"hose-flow idle"} d=${M6} fill="none" stroke="#5aa9ff"
                stroke-width="3.2" stroke-linecap="round" stroke-dasharray="14 60" opacity=${C.pumping?.9:0} />
            </g>`:null}
        <g transform=${`translate(${UC} ${qC}) scale(${x7})`}>${L}</g>`}
  </svg>`}var KC=`
  .hose-flow { animation: aa-hose 1.6s linear infinite; }
  .hose-flow.idle { animation: none; }
  @keyframes aa-hose { from { stroke-dashoffset: 74; } to { stroke-dashoffset: 0; } }
  .blink { animation: aa-blink 1s steps(2, start) infinite; }
  .blink-slow { animation: aa-blink 1.6s steps(2, start) infinite; }
  @keyframes aa-blink { to { opacity: 0.2; } }
`;function QC(){let C="demo_govee_h7152",i="basement_dehumidifier",e=0;return{platform:"govee",device:i1(C,"Govee","H7152","Basement Dehumidifier"),entities:[{entity_id:`humidifier.${i}`,state:"on",attributes:{friendly_name:"Basement Dehumidifier",device_class:"dehumidifier",available_modes:["low","medium","high","auto","dryer"],min_humidity:30,max_humidity:80,humidity:45,mode:"auto",supported_features:1},reg:{translation_key:"govee_humidifier"}},{entity_id:`sensor.${i}_humidity`,state:"58.4",attributes:{friendly_name:"Basement Dehumidifier Humidity",device_class:"humidity",unit_of_measurement:"%",state_class:"measurement"},reg:{translation_key:"sensor_humidity"}},{entity_id:`sensor.${i}_temperature`,state:"64.2",attributes:{friendly_name:"Basement Dehumidifier Temperature",device_class:"temperature",unit_of_measurement:"\xB0F",state_class:"measurement"},reg:{translation_key:"sensor_temperature"}},{entity_id:`sensor.${i}_mode`,state:"pump",attributes:{friendly_name:"Basement Dehumidifier Mode",device_class:"enum",options:["pump","tank"]},reg:{translation_key:"govee_dehumidifier_mode"}},{entity_id:`binary_sensor.${i}_pump_state`,state:"off",attributes:{friendly_name:"Basement Dehumidifier Pump state",device_class:"problem"},reg:{translation_key:"govee_pump_state"}},{entity_id:`binary_sensor.${i}_water_tank_full`,state:"off",attributes:{friendly_name:"Basement Dehumidifier Water tank full",device_class:"problem"},reg:{translation_key:"govee_water_full"}},{entity_id:`button.${i}_clear_water_alert`,state:"unknown",attributes:{friendly_name:"Basement Dehumidifier Clear water alert"},reg:{translation_key:"clear_water_full"}},{entity_id:`binary_sensor.${i}_connectivity`,state:"on",attributes:{friendly_name:"Basement Dehumidifier Connectivity",device_class:"connectivity"},reg:{translation_key:"device_connectivity",entity_category:"diagnostic"}},{entity_id:`sensor.${i}_power`,state:"512",attributes:{friendly_name:"Basement Dehumidifier Power",device_class:"power",unit_of_measurement:"W",state_class:"measurement"},reg:{device_id:"demo_plug"}},{entity_id:`sensor.${i}_energy`,state:"412.7",attributes:{friendly_name:"Basement Dehumidifier Energy",device_class:"energy",unit_of_measurement:"kWh",state_class:"total_increasing"},reg:{device_id:"demo_plug"}}],service(t,r,o,a){let H=`humidifier.${i}`;return r==="humidifier"&&(o==="turn_on"?t.set(H,"on"):o==="turn_off"?t.set(H,"off"):o==="toggle"?t.set(H,t.get(H)?.state==="on"?"off":"on"):o==="set_mode"?t.set(H,"on",{mode:a.mode}):o==="set_humidity"&&t.set(H,void 0,{humidity:Number(a.humidity)})),r==="button"&&o==="press"&&(t.set(`binary_sensor.${i}_water_tank_full`,"off"),t.set(a.entity_id,new Date().toISOString())),!0},tick(t,r){let o=t.get(`humidifier.${i}`);if(!o)return;let a=t.get(`binary_sensor.${i}_water_tank_full`)?.state==="on",H=Number(t.get(`sensor.${i}_humidity`)?.state??58),n=Number(o.attributes.humidity??45),V=o.attributes.mode,s=o.state==="on"&&!a&&(V!=="auto"||H>n),L=V==="low"?.6:V==="high"||V==="dryer"?1.4:1,l=o2(H,s?30:64,s?.06*L:.03,r);Math.abs(l-H)>=.1&&t.set(`sensor.${i}_humidity`,l.toFixed(1));let d=o.state!=="on"?.8:s?480+L*40+Math.random()*20:46;t.set(`sensor.${i}_power`,d.toFixed(0)),e+=r,e>3600&&(e=0)}}}var De={low:"M5 16h2V8H5zm0 0",medium:"M4 16h2V8H4zm5 0h2V8H9z",high:"M3 16h2V8H3zm5 0h2V8H8zm5 0h2V8h-2z"},g7=class extends v1{constructor(){super(...arguments);this.primaryRole="humidifier";this.viewBox=e4;this.defaultName="Govee H7152 Dehumidifier";this.roleSpecs={humidifier:{domains:["humidifier"],keys:["govee_humidifier"],anyOfDomain:!0},humidity:{domains:["sensor"],keys:["sensor_humidity"],deviceClasses:["humidity"],patterns:[/humidity$/]},temperature:{domains:["sensor"],keys:["sensor_temperature"],deviceClasses:["temperature"]},drain_mode:{domains:["sensor"],keys:["govee_dehumidifier_mode","drain_mode"],filter:e=>!e.state?.attributes.options||e.state.attributes.options.includes("pump")},pump_fault:{domains:["binary_sensor"],keys:["govee_pump_state","pump_fault"],patterns:[/pump_(state|fault)$/]},water_full:{domains:["binary_sensor"],keys:["govee_water_full","water_full"],patterns:[/water_(tank_)?full/]},water_latch:{domains:["binary_sensor"],keys:["govee_water_full"],patterns:[/water_tank_full$/],shared:!0},clear_alert:{domains:["button"],keys:["clear_water_full"],patterns:[/clear_water/]},connectivity:{domains:["binary_sensor"],keys:["device_connectivity"],deviceClasses:["connectivity"]},power:{domains:["sensor"],deviceClasses:["power"],units:["W"],patterns:[/_power$/],nearby:!0},energy:{domains:["sensor"],deviceClasses:["energy"],units:["kWh"],patterns:[/_energy$/],nearby:!0}}}static getConfigElement(){return document.createElement("govee-h7152-card-editor")}static getStubConfig(e){return P1(e,["govee","goveelife","mqtt"],t=>t.model.includes("h7152")||t.model.includes("h715"))}demoFixture(){return QC()}mode(){return String(this.pending("mode",this.attr("humidifier","mode")??"auto")).toLowerCase()}target(){return this.pending("target",this.num("humidifier","humidity"))}current(){return this.num("humidity")??this.num("humidifier","current_humidity")}full(){return this.isTrue("water_full")}latched(){return this.isTrue("water_latch")}flaggedFor(){let e=this.latched()?this.ent("water_latch"):this.full()?this.ent("water_full"):void 0;if(!e)return;let t=[Date.parse(String(e.attributes.changed_at??"")),Date.parse(e.last_changed)].filter(H=>Number.isFinite(H));if(!t.length)return;let r=Date.now()-Math.min(...t),o=Math.floor(r/864e5);if(o>=1)return`${o} day${o===1?"":"s"}`;let a=Math.floor(r/36e5);return a>=1?`${a} h`:"under an hour"}pumpMode(){return this.st("drain_mode")==="pump"}compressor(){if(!this.pending("power",this.isOn())||this.full())return!1;let t=this.num("power");if(t!==void 0)return t>=(this._config?.compressor_watts??150);if(this.mode()==="auto"){let r=this.current(),o=this.target();if(r!==void 0&&o!==void 0&&r<=o)return!1}return!0}fanLevel(){if(!this.pending("power",this.isOn()))return 0;let e=this.mode();return e==="low"?1:e==="medium"?2:e==="high"||e==="dryer"?3:this.compressor()?2:this.num("power")!==void 0&&(this.num("power")??0)>15?1:0}statusText(){let e=this.ent("humidifier");if(!e||e.state==="unavailable")return"Offline";if(!this.pending("power",this.isOn()))return"Off";if(this.full()){let H=this.flaggedFor();return`Bucket full${H?` for ${H}`:""} \xB7 stopped`}let t=this.mode(),r=this.target(),o=this.compressor();return t==="auto"?o?`Auto \xB7 Drying to ${this.fmt(r)}%`:`Auto \xB7 ${this.fmt(r)}% reached, idle`:t==="dryer"?"Laundry drying \xB7 High speed":`Continuous \xB7 ${t==="low"?"Low":t==="medium"?"Medium":"High"} speed`}alerts(){let e=[],t=this.flaggedFor(),r=t?` Flagged ${t} ago.`:"";return this.full()?e.push({icon:J5,text:this.pumpMode()?`Bucket full or removed.${r} Check the drain hose and pump.`:`Bucket full or removed.${r} Empty it, then clear the alert.`,tone:"warn"}):this.latched()&&e.push({icon:J5,text:`Govee still flags the bucket full.${r} If it has been emptied, clear the alert.`,tone:"info"}),this.isTrue("pump_fault")&&e.push({icon:b1,text:"Pump malfunction reported. Check the hose for kinks or blockage.",tone:"error"}),e}stats(){let e=[],t=this.ent("temperature");t&&e.push({key:"t",icon:f2,label:"Temperature",value:this.fmt(this.num("temperature"),1),unit:t.attributes.unit_of_measurement,entity:t.entity_id});let r=this.num("power");return this.ent("power")&&e.push({key:"p",icon:t3,label:"Power",value:this.fmt(r),unit:"W",sub:this.compressor()?"Compressor on":(r??0)>15?"Fan only":"Standby",entity:this.eid("power")}),e.push({key:"drain",icon:this.pumpMode()?Be:a6,label:"Drain",value:this.pumpMode()?"Pump":this.ent("drain_mode")?"Bucket":"\u2014",sub:this.full()?`Full${this.flaggedFor()?` \xB7 ${this.flaggedFor()}`:"!"}`:this.isTrue("pump_fault")?"Pump fault":this.latched()?"Alert latched":void 0,tone:this.full()||this.isTrue("pump_fault")?"warn":void 0,entity:this.eid("drain_mode")}),e}view(){let e=this.pending("power",this.isOn()),t=this.pending("showTarget",!1);return{on:e,mode:this.mode(),displayValue:t?this.target():this.current(),displayBlink:t,bucket:this.pumpMode()?.12:.45,bucketFull:this.full(),pump:this.pumpMode(),pumpFault:this.isTrue("pump_fault"),pumping:this.pumpMode()&&this.compressor(),wifi:this.st("connectivity")!=="off",dark:this.dark}}renderStage(){return jC(this.view(),this.uid)}renderOverlay(){let e=this.current();if(e===void 0)return b;let t=this.target();return v`<div class="hero left">
      <div class="big">${this.fmt(e,e%1?1:0)}<span class="u">%</span></div>
      <div class="cap">Room humidity</div>
      ${t!==void 0?v`<div class="cap2">${this.mode()==="auto"?"Target":"Auto target"} ${this.fmt(t)}%</div>`:b}
    </div>`}syncEffects(e){let t=this.fanLevel(),r=this.compressor(),o=this.dark;if(t>0){e.set("exhaust",{kind:"streak",x:(t0.x0+t0.x1)/2,y:t0.y-4,spreadX:(t0.x1-t0.x0)/2-10,spreadY:3,rate:7+t*6,angle:-Math.PI/2,cone:.12,speed:[70+t*25,100+t*30],life:[.8,1.2],size:[1.6,.6],alpha:r?o?.22:.26:o?.14:.16,color:r?o?"255,214,176":"214,138,80":o?"215,225,240":"130,140,155",drag:.6,turbulence:5,fadeIn:.25}),e.set("heat",{kind:"puff",x:(t0.x0+t0.x1)/2,y:t0.y-8,spreadX:60,spreadY:4,rate:r?6+t*2:0,angle:-Math.PI/2,cone:.3,speed:[30,55],life:[1.2,1.8],size:[10,34],alpha:o?.05:.06,color:o?"255,190,130":"240,150,80",drag:.6,turbulence:10});for(let a of[-1,1]){let H=a<0?Ee.x0:Ee.x1;e.set(`intake${a}`,{kind:"streak",x:H+a*58,y:255,spreadX:14,spreadY:80,rate:2+t*2,angle:a<0?0:Math.PI,cone:.12,speed:[26+t*8,38+t*10],life:[1.3,1.7],size:[1.3,.5],alpha:o?.3:.28,color:o?"130,190,255":"70,135,215",drag:.15,turbulence:3,fadeIn:.35,clip:a<0?[0,150,H-2,260]:[H+2,150,e4[0]-H,260]})}}else for(let a of["exhaust","heat","intake-1","intake1"])e.set(a,null);r&&!this.pumpMode()&&!this.full()?e.set("drip",{kind:"drop",x:g5.x+g5.w/2,y:g5.y+2,spreadX:1,rate:1.2,angle:Math.PI/2,speed:[10,20],life:[.9,1.1],size:[1.1,1.1],alpha:.9,color:"170,215,255",gravity:[0,90],clip:[g5.x,g5.y,g5.w,g5.h],floorY:g5.y+g5.h*.55}):e.set("drip",null)}renderControls(){let e=this.pending("power",this.isOn()),t=(this.attr("humidifier","available_modes")??["low","medium","high","auto","dryer"]).map(L=>L.toLowerCase()),r={auto:["Auto",e3],low:["Low",De.low],medium:["Med",De.medium],high:["High",De.high],dryer:["Dryer",Oe]},a=["auto","low","medium","high","dryer"].filter(L=>t.includes(L)).map(L=>({value:L,label:r[L][0],icon:r[L][1]})),H=this.num("humidifier","min_humidity")??30,n=this.num("humidifier","max_humidity")??80,V=this.target(),s=this.mode()==="auto";return v`
      <aa-segmented
        .options=${a}
        .value=${e?this.mode():""}
        label="Mode"
        @value-changed=${L=>this.setMode(L.detail.value)}
      ></aa-segmented>
      <div class="row">
        <div class="row-head">
          <span>Target humidity${s?"":" \xB7 switches to Auto"}</span><span class="val">${this.fmt(V)}%</span>
        </div>
        <aa-slider
          novalue
          label="Target humidity"
          unit="%"
          .min=${H}
          .max=${n}
          .step=${5}
          .value=${V??45}
          .marker=${this.current()}
          @value-changing=${()=>this.setPending("showTarget",!0,4e3)}
          @value-changed=${L=>this.setTarget(L.detail.value)}
        ></aa-slider>
      </div>
      ${(this.full()||this.latched())&&this.ent("clear_alert")?v`<div class="chips">
            <button class="chip" @click=${()=>this.clearAlert()}>
              ${R(a6)} Bucket emptied · clear alert
            </button>
          </div>`:b}
      ${this.has("humidity")?b:v`<div class="row-head"><span>Room humidity needs the Govee account login in the integration options.</span></div>`}
    `}setMode(e){let t=this.eid("humidifier");t&&(this.setPending("mode",e),this.setPending("power",!0),this.call("humidifier","set_mode",{entity_id:t,mode:e}))}setTarget(e){let t=this.eid("humidifier");t&&(this.setPending("target",e,9e4),this.setPending("showTarget",!0,4e3),this.call("humidifier","set_humidity",{entity_id:t,humidity:e}),this.mode()!=="auto"&&(this.attr("humidifier","available_modes")??[]).includes("auto")&&this.setMode("auto"))}clearAlert(){let e=this.eid("clear_alert");e&&this.call("button","press",{entity_id:e})}};g7.styles=[_1,k1,U`${R1(KC)}`,U`:host { --aa-accent: #e0892e; }`];var js=[[0,9,0,50],[9.1,35.4,51,100],[35.5,55.4,101,150],[55.5,125.4,151,200],[125.5,225.4,201,300],[225.5,325.4,301,500]],Ks=[[0,54,0,50],[55,154,51,100],[155,254,101,150],[255,354,151,200],[355,424,201,300],[425,604,301,500]];function YC(C,i,e){let t=10**e,r=Math.floor(Math.max(0,C)*t)/t;for(let[o,a,H,n]of i)if(r<=a)return Math.round((n-H)/(a-o)*(Math.max(r,o)-o)+H);return 500}function XC(C,i){let e=C!==void 0&&Number.isFinite(C)?YC(C,js,1):void 0,t=i!==void 0&&Number.isFinite(i)?YC(i,Ks,0):void 0;if(e===void 0&&t===void 0)return;let r=Math.max(e??0,t??0);return{value:r,category:c6(r),pollutant:t!==void 0&&(e===void 0||t>e)?"PM10":"PM2.5"}}function c6(C){return C<=50?"Good":C<=100?"Moderate":C<=150?"Sensitive groups":C<=200?"Unhealthy":C<=300?"Very unhealthy":"Hazardous"}function JC(C){return["Good","Fair","Moderate","Poor","Very poor"][Math.min(5,Math.max(1,Math.round(C)))-1]}var Qs={pm25:"PM2.5",pm10:"PM10",o3:"O\u2083",ozone:"O\u2083",no2:"NO\u2082",nitrogendioxide:"NO\u2082",so2:"SO\u2082",sulfurdioxide:"SO\u2082",sulphurdioxide:"SO\u2082",co:"CO",carbonmonoxide:"CO",co2:"CO\u2082",carbondioxide:"CO\u2082",voc:"VOC",hcho:"HCHO",formaldehyde:"HCHO"};function ze(C){if(C.includes(","))return C.split(",").map(e=>ze(e.trim())).filter(Boolean).join(", ");let i=C.toLowerCase().replace(/[^a-z0-9]/g,"");return Qs[i]??C.charAt(0).toUpperCase()+C.slice(1).replace(/_/g," ")}function V3(C,i,e=1,t="Daily usage"){if(!C.length)return v``;let r=300,o=86,a=14,H=16,n=Math.max(...C.map(d=>d.value),.001),V=3,s=(r-V*(C.length-1))/C.length,L=C.filter(d=>!d.partial).reduce((d,p)=>d+p.value,0)/Math.max(1,C.filter(d=>!d.partial).length),l=d=>a+(o-a-H)*(1-d/n);return v`<svg class="chart" viewBox="0 0 ${r} ${o}" preserveAspectRatio="none" role="img" aria-label=${t}>
    ${L>0?g`<line x1="0" x2=${r} y1=${l(L)} y2=${l(L)} class="avg" />
          <text x=${r} y=${l(L)-3} class="avg-t" text-anchor="end">avg ${L.toFixed(e)} ${i}</text>`:null}
    ${C.map((d,p)=>{let c=p*(s+V),m=Math.max(1.5,o-H-l(d.value));return g`<g>
        <title>${d.title??`${d.label}: ${d.value.toFixed(e)} ${i}`}</title>
        <rect x=${c} y=${o-H-m} width=${s} height=${m} rx=${Math.min(3,s/3)}
          class=${`bar ${d.highlight?"hl":""} ${d.partial?"partial":""}`} />
        ${C.length<=16||p%2===0?g`<text x=${c+s/2} y=${o-4} class="lbl" text-anchor="middle">${d.label}</text>`:null}
      </g>`})}
  </svg>`}function p6(C,i){let e=C.slice(-12),t=o=>o.toLocaleDateString(void 0,{month:"short",day:"numeric"}),r=e.map((o,a)=>{let H=new Date(o.to);return H.setDate(H.getDate()+1),{label:H.toLocaleDateString(void 0,{month:"short"}),value:o.value,highlight:a===e.length-1,title:`${t(o.from)} \u2013 ${t(o.to)}: ${Math.round(o.value)} ${i} over ${o.days} days`}});return v`<div>
    <div class="section-title">
      <span>Last ${e.length} ${e.length===1?"bill":"bills"}</span><span class="aside">${i} · National Grid bills</span>
    </div>
    ${V3(r,i,0,"Usage per bill")}
  </div>`}var t4=U`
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
`;var eo=new Map;async function j2(C,i,e,t,r=["change","sum"],o=600*1e3,a){let H=JSON.stringify([i,e.toISOString().slice(0,13),t,r,a]),n=eo.get(H);if(n&&Date.now()-n.at<o)return n.rows;let V=await C.callWS({type:"recorder/statistics_during_period",start_time:e.toISOString(),statistic_ids:i,period:t,types:r,...a?{units:a}:{}});return eo.set(H,{at:Date.now(),rows:V??{}}),V??{}}function Z2(C=0){let i=new Date;return i.setHours(0,0,0,0),i.setDate(i.getDate()-C),i}var to=new Map;function x0(C,i){let e=i?to.get(i):null;if(i&&e===void 0){try{e=new Intl.DateTimeFormat("en-US",{timeZone:i,year:"numeric",month:"numeric",day:"numeric"})}catch{e=null}to.set(i,e)}if(e){let r=e.formatToParts(C),o=a=>Number(r.find(H=>H.type===a)?.value);return new Date(o("year"),o("month")-1,o("day"))}let t=new Date(C);return t.setHours(0,0,0,0),t}function r4(C,i,e){let t=[];for(let o=i-1;o>=0;o--)t.push({day:Z2(o),value:0});let r=new Map(t.map((o,a)=>[o.day.toDateString(),a]));for(let o of C)for(let a of o){let H=x0(a.start,e).toDateString(),n=r.get(H);n!==void 0&&typeof a.change=="number"&&(t[n].value+=a.change)}return t}function m6(C,i){let e=[],t=0;for(let r of C){if(typeof r.change!="number")continue;let o=x0(r.start,i),a=e.at(-1),H=a?new Date(a.to):void 0;H?.setDate(H.getDate()+1),a&&H?.getTime()===o.getTime()&&Math.abs(r.change-t)<=1e-6*Math.max(1,Math.abs(t))?(a.to=o,a.days++,a.value+=r.change):(e.push({from:o,to:o,days:1,value:r.change}),t=r.change)}return e.slice(1)}function b7(C){if(C?.length){for(let i=C.length-1;i>=0;i--)if(typeof C[i].sum=="number")return C[i].sum}}function Ys(C,i){let e=new Date(i);return e.setHours(0,0,0,0),C.filter(t=>t.day.getTime()>e.getTime()).reduce((t,r)=>t+r.value,0)}function y7(C){if(!C)return;if(C instanceof Date)return Number.isNaN(C.getTime())?void 0:new Date(C.getUTCFullYear(),C.getUTCMonth(),C.getUTCDate());let i=/^(\d{4})-(\d{2})-(\d{2})/.exec(String(C));if(i)return new Date(Number(i[1]),Number(i[2])-1,Number(i[3]))}function u6(C){let i=Z2(0).getTime(),e=new Date(C);return e.setHours(0,0,0,0),Math.max(0,Math.round((i-e.getTime())/864e5))}function S7(C,i,e,t,r=0){let o=y7(t);if(e==null||!o)return C===void 0?void 0:C+r;let a=Ys(i,o);if(C===void 0)return e+a+r;let H=e-(C-a);return C+H+r}var ro={w:800,h:1200},_7=[400,520],g0=.565,I=399,Vo=262-I*g0,so=501-990*g0,Lo=C=>Vo+C*g0,L3=C=>so+C*g0,N1={w:82,top:137,bot:727},K2={w:52.5,top:161,bot:700},je=104,Ie={d:1280,y:302},Ne={yc:645,r:82.5},i5={top:680,bot:758,r0:73.5,r1:87},C1={r:87,top:758,perfTop:771,perfBot:942,footTop:950,bot:990},Ue={y:748,r:85.5},F2={x:77.5,top:227,bot:635},Xs=[250,274.5,291,297,319,340,358,378,397,414,429,446,461,475,489,499,514,526,537,548,558,566,577,586,594,603,610,618,625],C4=Lo(I),Z7=C1.r*g0,Im={top:L3(N1.top),outerHalfW:N1.w*g0,inner:{halfW:K2.w*g0,top:L3(K2.top),bottom:L3(K2.bot)}},C5={top:L3(C1.perfTop),bottom:L3(C1.perfBot)},io={white_silver:{face:"#f3f6f9",faceHi:"#ffffff",edge:"#cbd0d4",lip:"#c9ced4",slot:"#2b2f35",side:["#b3b9c0","#eef1f4","#d3d8dd"],tunnel:["#868b92","#cfd3d8","#f0f2f5"],cone:[[0,"#dcdcde"],[.05,"#b4b2b6"],[.13,"#555256"],[.22,"#29272a"],[.33,"#333134"],[.43,"#7a7a7d"],[.51,"#b3b4b6"],[.58,"#c6c7c8"],[.66,"#8c8b8e"],[.75,"#3c3a3d"],[.85,"#242125"],[.93,"#4d4a4c"],[.98,"#a9a6a9"],[1,"#c3c0c4"]],metal:[[0,"#a9b0b8"],[.06,"#c3c9d0"],[.16,"#7f878f"],[.34,"#e3e8f0"],[.47,"#ffffff"],[.6,"#c6cdd4"],[.84,"#81888f"],[.95,"#b9c0c7"],[1,"#a1a8af"]],holes:"#07090c",foot:[[0,"#dfe2e7"],[.08,"#cdd1d9"],[.3,"#ececf2"],[.46,"#ffffff"],[.62,"#fbfcfe"],[.8,"#dfe1e6"],[.92,"#c9ccd4"],[1,"#dadde2"]]},iron_blue:{face:"#a2a5ae",faceHi:"#c4c6ce",edge:"#7b7f86",lip:"#5c6067",slot:"#24272c",side:["#6c7078","#b9bcc4","#8f939b"],tunnel:["#55585e","#8d9199","#b8bbc3"],cone:[[0,"#cac9cc"],[.06,"#aca9ac"],[.14,"#46424a"],[.2,"#5a5b5f"],[.28,"#d0d1d4"],[.36,"#76797e"],[.5,"#afafb8"],[.64,"#9b9ca5"],[.76,"#4a4d51"],[.84,"#585c5e"],[.9,"#3b3d40"],[.96,"#858284"],[1,"#c9c7ca"]],metal:[[0,"#0479c4"],[.06,"#0a8ad6"],[.16,"#2d4482"],[.34,"#0a8fe0"],[.47,"#22bcff"],[.6,"#0878c9"],[.84,"#2a4786"],[.95,"#0a86d2"],[1,"#0470b8"]],holes:"#0b0e18",foot:[[0,"#a6a7ae"],[.08,"#5d5f67"],[.18,"#3b3d42"],[.35,"#595a63"],[.5,"#9b9ea9"],[.6,"#b2b5bf"],[.75,"#91949e"],[.86,"#4d4e56"],[.94,"#3b3d42"],[1,"#6e7079"]]},black_nickel:{face:"#555a61",faceHi:"#8d939c",edge:"#3e4248",lip:"#2a2d31",slot:"#141518",side:["#26292d","#5f636a","#3f4349"],tunnel:["#1f2124","#3b3f44","#5d6268"],cone:[[0,"#cac9cc"],[.06,"#abaaad"],[.14,"#4a4147"],[.2,"#2b2d30"],[.28,"#b9bdc3"],[.36,"#484d53"],[.5,"#727984"],[.64,"#5a5e66"],[.76,"#1f1f24"],[.84,"#2f2f33"],[.9,"#141517"],[.96,"#878084"],[1,"#c9c7ca"]],metal:[[0,"#cfcccf"],[.06,"#a9a5a8"],[.16,"#565153"],[.34,"#a9a7aa"],[.47,"#e2e0e2"],[.6,"#7a777a"],[.84,"#5b5759"],[.95,"#c4c0c3"],[1,"#aeaaad"]],holes:"#000000",foot:[[0,"#939499"],[.08,"#474448"],[.18,"#222023"],[.35,"#3a3b40"],[.5,"#6a6f78"],[.6,"#7b7e88"],[.75,"#61656c"],[.86,"#333237"],[.94,"#201d1f"],[1,"#5d5c60"]]}};function s3(C,i,e){return`M${I-C} ${i+C} A${C} ${C} 0 0 1 ${I+C} ${i+C} V${e-C} A${C} ${C} 0 0 1 ${I-C} ${e-C} Z`}function Js(C,i,e,t=16){let r=[];for(let o=0;o<=t;o++){let a=Math.PI+Math.PI*o/t;r.push([I+C*Math.cos(a),i+C+C*Math.sin(a)])}for(let o=0;o<=t;o++){let a=Math.PI*o/t;r.push([I+C*Math.cos(a),e-C+C*Math.sin(a)])}return r}var lo=s3(N1.w,N1.top,N1.bot),i4=s3(K2.w,K2.top,K2.bot),Co=`${lo} ${i4}`,eL=Js(N1.w,N1.top,N1.bot);function qe(C,i,e){let t=(Ie.d-je/2)/(Ie.d-C*i),r=1-(1-t)*.35;return{a:r*i,k:t,e:I+r*C*e-r*i*I,f:Ie.y*(1-t)}}var oo=C=>`matrix(${C.a.toFixed(5)} 0 0 ${C.k.toFixed(5)} ${C.e.toFixed(3)} ${C.f.toFixed(3)})`,ao=C=>C.a*(I-Math.sign(C.a||1)*N1.w)+C.e,Ho=C=>C.a*(I+Math.sign(C.a||1)*N1.w)+C.e;function no(C,i,e){return(i[0]-C[0])*(e[1]-C[1])-(i[1]-C[1])*(e[0]-C[0])}function tL(C,i){let e=[];for(let[a,H]of eL)e.push([C.a*a+C.e,C.k*H+C.f]),e.push([i.a*a+i.e,i.k*H+i.f]);e.sort((a,H)=>a[0]-H[0]||a[1]-H[1]);let t=[];for(let a of e){for(;t.length>=2&&no(t[t.length-2],t[t.length-1],a)<=0;)t.pop();t.push(a)}let r=[];for(let a=e.length-1;a>=0;a--){let H=e[a];for(;r.length>=2&&no(r[r.length-2],r[r.length-1],H)<=0;)r.pop();r.push(H)}return`M${t.slice(0,-1).concat(r.slice(0,-1)).map(([a,H])=>`${a.toFixed(2)} ${H.toFixed(2)}`).join("L")}Z`}var Mo=C=>i5.r0+(C-i5.top)*(i5.r1-i5.r0)/(i5.bot-i5.top);function rL(C){let i=Math.sin(C),e=700;for(let t=0;t<4;t++){let r=Mo(e);e=Ne.yc+Math.sqrt(Math.max(0,Ne.r*Ne.r-r*r*i*i))}return e}function iL(C){let i=[];for(let e=0;e<=28;e++){let t=-Math.PI/2+Math.PI*e/28,r=rL(t-C);i.push([I+Mo(r)*Math.sin(t),r])}return i}function co(C){let e=`M${iL(C).map(([r,o])=>`${r.toFixed(2)} ${o.toFixed(2)}`).join("L")}`;return{body:`${e}L${I+i5.r1} ${i5.bot+1}Q${I} ${i5.bot+5} ${I-i5.r1} ${i5.bot+1}Z`,edge:e}}var We=co(0),Ge=C=>C.map(([i,e])=>g`<stop offset=${i} stop-color=${e} />`);function CL(C,i){let e=C.on,t=C.night?.45:1,r=C.lcdValue.length>3?8.2:10.5;return g`
    <circle r="16.9" fill="#9aa0a7" />
    <circle r="16.2" fill="#0b0c0e" />
    <circle r="16.2" fill=${`url(#${i})`} opacity="0.5" />
    <g opacity=${e?t:0} style="transition: opacity .6s">
      <!-- level bar -->
      <rect x="-11.5" y="-6.5" width="1.4" height="12" rx="0.7" fill="#2a2e34" />
      <rect x="-11.5" y=${5.5-12*C.aqLevel} width="1.4" height=${12*C.aqLevel} rx="0.7" fill=${C.aqColor} />
      <path d="M-12.4 6.6 l1.3 1.1 l1.3 -1.1" fill="none" stroke=${C.aqColor} stroke-width="0.6" />
      <!-- mode line -->
      <g fill="#f2f5f8" font-family="Helvetica, Arial, sans-serif">
        ${C.auto?g`<text x="-3.8" y="-7.6" font-size="3.6" font-weight="600" letter-spacing="0.1">AUTO</text>
              <path d="M-7.6 -9.6 q1 -1.2 2 0 t2 0" fill="none" stroke="#f2f5f8" stroke-width="0.5" />`:g`<g>${Array.from({length:10},(o,a)=>g`<rect x=${-6+a*1.3} y=${-7.4-(a+1)*.35} width="0.8" height=${(a+1)*.35+.5}
              fill=${a<C.speed?"#f2f5f8":"#3a3f46"} />`)}</g>`}
        <text x="3" y="4.4" font-size=${r} font-weight="300" text-anchor="end">${C.lcdValue}</text>
        <text x="4" y="-0.6" font-size="2.6">${C.lcdUnit}</text>
        <text x="-3.8" y="9.6" font-size="2.5" letter-spacing="0.1" fill="#b8c0c8">${C.lcdLabel}</text>
      </g>
    </g>`}function oL(C){let e=Math.floor(Math.PI/2*C1.r/4.2),t=[];for(let r=-e;r<=e;r++){let o=r*4.2/C1.r,a=Math.cos(o);if(a<.1)continue;let H=I+C1.r*Math.sin(o);t.push(g`<line x1=${H.toFixed(2)} y1=${C1.perfTop} x2=${H.toFixed(2)} y2=${C1.perfBot}
      stroke-dashoffset=${r%2?1.82:0} opacity=${(.45+.55*a).toFixed(2)}
      transform=${`translate(${H.toFixed(2)} 0) scale(${a.toFixed(3)} 1) translate(${(-H).toFixed(2)} 0)`} />`)}return g`<g stroke=${C} stroke-width="2.75" stroke-linecap="round" stroke-dasharray="0 3.64">${t}</g>`}function po(C,i){let e=H=>`${i}-${H}`,t=H=>`url(#${e(H)})`,r=io[C.finish]??io.white_silver,o=Xs.map(H=>`M${I-F2.x-1.7} ${H}h3.4M${I+F2.x-1.7} ${H}h3.4`).join(""),a=g`
    <ellipse cx=${I} cy="993" rx="128" ry="11" fill=${t("shadow")} />

    <!-- LOOP -->
    <g mask=${t("see")}>
      <path class="l-hull" d=${lo} fill=${t("side")} stroke="#000" stroke-opacity="0.1" stroke-width="1" />
      <line class="l-seam-l" x1="0" y1="0" x2="0" y2="0" stroke=${r.slot} stroke-width="1.8" opacity="0" />
      <line class="l-seam-r" x1="0" y1="0" x2="0" y2="0" stroke=${r.slot} stroke-width="1.8" opacity="0" />
      <path class="l-tunnel" d=${i4} fill=${t("tunnel")} />
      <!-- back lip of the aperture, seen through the front one -->
      <g clip-path=${t("nh")}><path class="l-far-edge" d=${i4} fill="none" stroke="#000" stroke-opacity="0.2" stroke-width="1.4" /></g>
      <g class="l-near">
        <path d=${Co} fill-rule="evenodd" fill=${r.face} />
        <!-- rounded rim: soft grey outer band, bright crown, grey lip rolling into the aperture -->
        <path d=${s3(N1.w-4.5,N1.top+4.5,N1.bot-4.5)} fill="none" stroke=${r.edge} stroke-width="9" opacity="0.75" />
        <path d=${s3(N1.w-1,N1.top+1,N1.bot-1)} fill="none" stroke=${r.edge} stroke-width="2" />
        <path d=${s3(N1.w-15,N1.top+13,N1.bot-15)} fill="none" stroke=${r.faceHi} stroke-width="9" opacity="0.9" />
        <path d=${s3(K2.w+3.6,K2.top-3.6,K2.bot+3.6)} fill="none" stroke=${r.lip} stroke-width="7.2" />
        <path d=${s3(K2.w+.7,K2.top-.7,K2.bot+.7)} fill="none" stroke="#fff" stroke-width="1.4" opacity="0.6" />
        <!-- air slots along the outer edge, broken by internal ribs -->
        <path d=${`M${I-F2.x} ${F2.top}V${F2.bot}M${I+F2.x} ${F2.top}V${F2.bot}`} stroke=${r.slot} stroke-width="2.3" />
        <path d=${o} stroke=${r.edge} stroke-width="1.6" />
        <path class="l-turn" d=${Co} fill-rule="evenodd" fill="#000" opacity="0" />
      </g>
    </g>

    <!-- CRADLE: polished cone, cut to hold the loop -->
    <path class="cone" d=${We.body} fill=${t("cone")} />
    <path class="cone-shade" d=${We.body} fill=${t("coneV")} />
    <path class="cone-edge" d=${We.edge} fill="none" stroke="#141416" stroke-opacity="0.55" stroke-width="1.6" />
    <g class="lcd" transform=${`translate(${I} ${Ue.y})`}>${CL(C,e("glass"))}</g>

    <!-- FILTER SHROUD: solid lip, micro-perforated band, solid lip -->
    <path d=${`M${I-C1.r} ${C1.top}Q${I} ${C1.top+4} ${I+C1.r} ${C1.top}V950H${I-C1.r}Z`} fill=${t("metal")} />
    ${oL(r.holes)}
    <path d=${`M${I-C1.r} ${C1.top}Q${I} ${C1.top+4} ${I+C1.r} ${C1.top}`} fill="none" stroke="#121315" stroke-opacity="0.7" stroke-width="1.8" />
    <path d=${`M${I-C1.r} ${C1.top+2.4}Q${I} ${C1.top+6.4} ${I+C1.r} ${C1.top+2.4}`} fill="none" stroke="#fff" stroke-opacity="0.45" stroke-width="1.2" />
    <path d=${`M${I-C1.r} ${C1.perfTop-2}Q${I} ${C1.perfTop+2} ${I+C1.r} ${C1.perfTop-2}`} fill="none" stroke="#000" stroke-opacity="0.12" stroke-width="1" />

    <!-- FOOT: solid band at the bottom, no vents -->
    <path d=${`M${I-88} ${C1.footTop-1}Q${I} ${C1.footTop+5} ${I+88} ${C1.footTop-1}V978Q${I+88} 988 ${I+76} 989Q${I} 994 ${I-76} 989Q${I-88} 988 ${I-88} 978Z`}
      fill=${t("foot")} />
    <path d=${`M${I-88} ${C1.footTop-2.5}Q${I} ${C1.footTop+3.5} ${I+88} ${C1.footTop-2.5}`} fill="none" stroke="#15171a" stroke-opacity="0.85" stroke-width="2.4" />
    <path d=${`M${I-88} ${C1.footTop+.8}Q${I} ${C1.footTop+6.8} ${I+88} ${C1.footTop+.8}`} fill="none" stroke="#fff" stroke-opacity="0.5" stroke-width="1.2" />
    <path d=${`M${I-88} 957Q${I} 963 ${I+88} 957`} fill="none" stroke="#000" stroke-opacity="0.16" stroke-width="1" />
  `;return v`<svg viewBox=${C.trace?`0 0 ${ro.w} ${ro.h}`:`0 0 ${_7[0]} ${_7[1]}`}
    preserveAspectRatio="xMidYMid meet" role="img" aria-label="Dyson Pure Cool tower fan">
    <defs>
      <!-- spans the visible outer side surface; endpoints are moved every frame -->
      <linearGradient id=${e("side")} class="g-side" gradientUnits="userSpaceOnUse" x1=${I-N1.w} x2=${I+N1.w} y1="0" y2="0">
        <stop offset="0" stop-color=${r.side[0]} />
        <stop offset="0.42" stop-color=${r.side[1]} />
        <stop offset="0.75" stop-color=${r.side[1]} />
        <stop offset="1" stop-color=${r.side[2]} />
      </linearGradient>
      <linearGradient id=${e("tunnel")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color=${r.tunnel[0]} />
        <stop offset="0.025" stop-color=${r.tunnel[0]} />
        <stop offset="0.06" stop-color=${r.tunnel[1]} />
        <stop offset="0.55" stop-color=${r.tunnel[1]} />
        <stop offset="0.93" stop-color=${r.tunnel[2]} />
        <stop offset="1" stop-color=${r.tunnel[2]} />
      </linearGradient>
      <linearGradient id=${e("cone")} gradientUnits="userSpaceOnUse" x1=${I-C1.r} x2=${I+C1.r} y1="0" y2="0">
        ${Ge(r.cone)}
      </linearGradient>
      <linearGradient id=${e("coneV")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#000" stop-opacity="0.3" />
        <stop offset="0.35" stop-color="#000" stop-opacity="0" />
        <stop offset="0.85" stop-color="#fff" stop-opacity="0" />
        <stop offset="1" stop-color="#fff" stop-opacity="0.12" />
      </linearGradient>
      <linearGradient id=${e("metal")} gradientUnits="userSpaceOnUse" x1=${I-C1.r} x2=${I+C1.r} y1="0" y2="0">
        ${Ge(r.metal)}
      </linearGradient>
      <linearGradient id=${e("foot")} gradientUnits="userSpaceOnUse" x1=${I-88} x2=${I+88} y1="0" y2="0">
        ${Ge(r.foot)}
      </linearGradient>
      <radialGradient id=${e("glass")} cx="0.35" cy="0.25" r="0.8">
        <stop offset="0" stop-color="#fff" stop-opacity="0.35" />
        <stop offset="0.4" stop-color="#fff" stop-opacity="0.04" />
        <stop offset="1" stop-color="#fff" stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${e("shadow")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#000" stop-opacity=${C.dark?.6:.3} />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
      <clipPath id=${e("fh")}><path class="c-far-hole" d=${i4} /></clipPath>
      <clipPath id=${e("nh")}><path class="c-near-hole" d=${i4} /></clipPath>
      <!-- what can be seen straight through the loop: inside both the front and back apertures -->
      <mask id=${e("see")} maskUnits="userSpaceOnUse" x="-400" y="-400" width="1600" height="2000">
        <rect x="-400" y="-400" width="1600" height="2000" fill="#fff" />
        <g clip-path=${t("fh")}><path class="m-near-hole" d=${i4} fill="#000" /></g>
      </mask>
    </defs>
    ${C.trace?a:g`<g transform=${`translate(${Vo.toFixed(3)} ${so.toFixed(3)}) scale(${g0})`}>${a}</g>`}
  </svg>`}function Ke(C,i){let e=i*Math.PI/180,t=Math.cos(e),r=Math.sin(e),o=(t>=0?1:-1)*(je/2),a=qe(o,t,r),H=qe(-o,t,r),n=oo(a),V=oo(H),s=h=>C.querySelector(h);for(let h of[".l-near",".l-tunnel",".m-near-hole",".c-near-hole"])s(h)?.setAttribute("transform",n);for(let h of[".c-far-hole",".l-far-edge"])s(h)?.setAttribute("transform",V);s(".l-hull")?.setAttribute("d",tL(a,H)),s(".l-turn")?.setAttribute("opacity",(.22*Math.abs(r)).toFixed(3));let L=(a.k+H.k)/2,l=(a.f+H.f)/2,d=(h,y,_)=>{let w=s(h);if(!w)return;let Z=Math.max(0,Math.min(1,(Math.abs(y-_)-2)/10));w.setAttribute("x1",((y+_)/2).toFixed(2)),w.setAttribute("x2",((y+_)/2).toFixed(2)),w.setAttribute("y1",(L*F2.top+l).toFixed(2)),w.setAttribute("y2",(L*F2.bot+l).toFixed(2)),w.setAttribute("opacity",(.85*Z).toFixed(3))},p=ao(a),c=ao(H),m=Ho(a),f=Ho(H);d(".l-seam-l",c<p?c:p,p),d(".l-seam-r",f>m?f:m,m);let u=s(".g-side");if(u){let[h,y]=p-c>=f-m?[c,p]:[f,m];u.setAttribute("x1",h.toFixed(2)),u.setAttribute("x2",(Math.abs(y-h)<1?h+1:y).toFixed(2))}let x=co(e);s(".cone")?.setAttribute("d",x.body),s(".cone-shade")?.setAttribute("d",x.body),s(".cone-edge")?.setAttribute("d",x.edge);let A=s(".lcd");if(A){let h=I+Ue.r*r;A.setAttribute("transform",`translate(${h.toFixed(2)} ${Ue.y}) scale(${Math.max(.02,t).toFixed(4)} 1)`),A.setAttribute("opacity",t>.15?Math.min(1,(t-.15)*4).toFixed(3):"0")}}function mo(C){let i=C*Math.PI/180,e=Math.cos(i),t=qe((e>=0?1:-1)*(je/2),e,Math.sin(i));return[-1,1].map(r=>({x:Lo(t.a*(I+r*F2.x)+t.e),top:L3(t.k*F2.top+t.f),bottom:L3(t.k*F2.bot+t.f)}))}function aL(C,i){let e=[];for(let t=0;t<C;t++){let r=i+t*36e5,o=new Date(r).getHours(),a=(n,V,s)=>V*Math.exp(-(((o-n+24)%24)**2)/(2*s*s)),H=4+a(7.5,9,1.2)+a(18.5,22,1.4)+1.5*Math.sin(r/5e6);e.push({start:r,end:r+36e5,mean:Math.max(1.5,H)})}return e}function uo(C={}){let i="living_room_purifier",e=`fan.${i}`,t={"45\xB0":45,"90\xB0":90,"180\xB0":180,"350\xB0":350},r=18,o=[{entity_id:"sensor.neighbourhood_air_quality_index",state:"42",attributes:{friendly_name:"Neighbourhood Air quality index",device_class:"aqi",state_class:"measurement"},reg:{device_id:"demo_waqi_station",platform:"waqi",translation_key:"air_quality"}},{entity_id:"sensor.neighbourhood_dominant_pollutant",state:"o3",attributes:{friendly_name:"Neighbourhood Dominant pollutant",device_class:"enum",options:["co","no2","o3","so2","pm10","pm25"]},reg:{device_id:"demo_waqi_station",platform:"waqi",translation_key:"dominant_pollutant"}}],a=[{entity_id:`sensor.${i}_air_quality_index`,state:"62",attributes:{friendly_name:"Living Room Purifier Air Quality Index",device_class:"aqi",state_class:"measurement",category:"Fair",dominant_pollutants:["VOC"]},reg:{translation_key:"aqi"}},{entity_id:`sensor.${i}_dominant_pollutant`,state:"VOC",attributes:{friendly_name:"Living Room Purifier Dominant Pollutant"},reg:{translation_key:"dominant_pollutant"}},{entity_id:`sensor.${i}_outdoor_aqi`,state:"38",attributes:{friendly_name:"Living Room Purifier Outdoor AQI",device_class:"aqi",state_class:"measurement",aqi_name:"Good",aqi_description:"Air quality is good",pm2_5:6,pm10:11,no2:9,location:"Springfield"},reg:{translation_key:"outdoor_aqi"}}];return{platform:"hass_dyson",device:i1("demo_dyson_tp04","Dyson","438","Living Room Purifier",{sw_version:"0.21.0"}),extraDevices:C.cloud?[]:[i1("demo_waqi_station","World Air Quality Index Project","Station","Neighbourhood air quality")],entities:[...C.cloud?a:o,{entity_id:e,state:"on",attributes:{friendly_name:"Living Room Purifier",percentage:40,percentage_step:10,preset_mode:"auto",preset_modes:["auto","manual"],oscillating:!0,direction:"forward",supported_features:63,angle_low:135,angle_high:225,oscillation_span:90,night_mode:!1,auto_mode:!0,sleep_timer:0,fan_speed_setting:"AUTO"},reg:{translation_key:"dyson_fan"}},...[["pm25","pm2_5","12","\xB5g/m\xB3","pm25"],["pm10","pm10","16","\xB5g/m\xB3","pm10"],["voc","voc","0.18","mg/m\xB3","volatile_organic_compounds"],["no2","no2","3","\xB5g/m\xB3","nitrogen_dioxide"],["temperature","temperature","71.2","\xB0F","temperature"],["humidity","humidity","41","%","humidity"]].map(([H,n,V,s,L])=>({entity_id:`sensor.${i}_${n}`,state:V,attributes:{friendly_name:`Living Room Purifier ${H}`,unit_of_measurement:s,device_class:L,state_class:"measurement"},reg:{translation_key:H}})),{entity_id:`sensor.${i}_air_quality_category`,state:"Good",attributes:{friendly_name:"Living Room Purifier Air quality category"},reg:{translation_key:"aqi_category"}},{entity_id:`sensor.${i}_hepa_filter_life`,state:"78",attributes:{friendly_name:"Living Room Purifier HEPA filter life",unit_of_measurement:"%"},reg:{translation_key:"hepa_filter_life",entity_category:"diagnostic"}},{entity_id:`sensor.${i}_carbon_filter_life`,state:"64",attributes:{friendly_name:"Living Room Purifier Carbon filter life",unit_of_measurement:"%"},reg:{translation_key:"carbon_filter_life",entity_category:"diagnostic"}},{entity_id:`switch.${i}_night_mode`,state:"off",attributes:{friendly_name:"Living Room Purifier Night mode"},reg:{translation_key:"night_mode"}},{entity_id:`switch.${i}_continuous_monitoring`,state:"on",attributes:{friendly_name:"Living Room Purifier Continuous monitoring"},reg:{translation_key:"continuous_monitoring",entity_category:"config"}},{entity_id:`select.${i}_oscillation`,state:"90\xB0",attributes:{friendly_name:"Living Room Purifier Oscillation",options:["45\xB0","90\xB0","180\xB0","350\xB0","Custom"]},reg:{translation_key:"oscillation_mode"}},{entity_id:`number.${i}_sleep_timer`,state:"0",attributes:{friendly_name:"Living Room Purifier Sleep timer",min:0,max:540,step:15,unit_of_measurement:"min"},reg:{translation_key:"sleep_timer"}},{entity_id:`binary_sensor.${i}_filter_replacement`,state:"off",attributes:{friendly_name:"Living Room Purifier Filter replacement",device_class:"problem"},reg:{translation_key:"filter_replacement"}}],service(H,n,V,s){let L=s.entity_id;if(n==="fan"){let l=H.get(e)?.attributes??{};V==="turn_on"?H.set(e,"on",s.percentage?{percentage:s.percentage}:void 0):V==="turn_off"?H.set(e,"off"):V==="toggle"?H.set(e,H.get(e)?.state==="on"?"off":"on"):V==="set_percentage"?Number(s.percentage)===0?H.set(e,"off"):H.set(e,"on",{percentage:Number(s.percentage),preset_mode:"manual",auto_mode:!1,fan_speed_setting:String(Math.round(Number(s.percentage)/10)).padStart(4,"0")}):V==="set_preset_mode"?H.set(e,"on",{preset_mode:s.preset_mode,auto_mode:s.preset_mode==="auto"}):V==="oscillate"?H.set(e,void 0,{oscillating:!!s.oscillating}):V==="set_direction"&&H.set(e,void 0,{direction:s.direction})}if(n==="select"&&V==="select_option"){H.set(L,String(s.option));let l=t[s.option];l&&H.set(e,void 0,{oscillating:!0,oscillation_span:l,angle_low:180-l/2,angle_high:180+l/2})}if(n==="switch"){let l=V==="turn_on"?"on":V==="turn_off"||H.get(L)?.state==="on"?"off":"on";H.set(L,l),L.endsWith("night_mode")&&H.set(e,void 0,{night_mode:l==="on"})}return n==="number"&&V==="set_value"&&(H.set(L,String(s.value)),L.endsWith("sleep_timer")&&H.set(e,void 0,{sleep_timer:Number(s.value)})),!0},ws(H,n){if(n.type!=="recorder/statistics_during_period")return;let V=`sensor.${i}_pm2_5`;if(!n.statistic_ids.includes(V))return;let s=new Date(n.start_time).getTime(),L=Math.max(0,Math.floor((Date.now()-s)/36e5));return{[V]:aL(L,s)}},tick(H,n){let V=H.get(e);if(!V)return;let s=V.state==="on",L=V.attributes.preset_mode==="auto",l=Number(V.attributes.percentage??40),d=s?l/100:0;r=o2(r,s?2+(1-d)*6:28,s?.12+d*.5:.05,n),H.set(`sensor.${i}_pm2_5`,String(Math.round(r))),H.set(`sensor.${i}_pm10`,String(Math.round(r*1.4)));let p=r<=35?"Good":r<=53?"Fair":r<=70?"Poor":"Very Poor";if(H.set(`sensor.${i}_air_quality_category`,p),s&&L){let c=Math.min(100,Math.max(10,Math.round(r/5)*10+10));c!==l&&H.set(e,void 0,{percentage:c})}}}}var h6=[[35,"Good","#3fc06b"],[53,"Fair","#f4c430"],[70,"Poor","#f08a24"],[150,"Very poor","#e5484d"],[250,"Extremely poor","#b6337a"],[1/0,"Severe","#7a1f3d"]],Qe={good:"#3fc06b",fair:"#f4c430",poor:"#f08a24","very poor":"#e5484d","extremely poor":"#b6337a",severe:"#7a1f3d"},ho=[0,30,60,120,240,480],Ao=()=>!1,fo=["airnow","waqi","airvisual","google_air_quality","openweathermap","purpleair","iqair","open_meteo","accuweather","ambee","airly","gios","luftdaten","sensor_community","nam"],HL=/outdoor|outside|airnow|waqi|airvisual|iqair|google|purpleair|openweathermap|open_meteo/,nL=(C,i)=>i==="outdoor_aqi"||/(^|_)(outdoor|outside)_aqi$/.test(C),vo=/outdoor|outside/;function VL(C,i){let e,t=0;for(let[r,o]of Object.entries(C.states)){if(!r.startsWith("sensor."))continue;let a=C.entities?.[r],H=r.slice(7),n;if(i&&a?.device_id===i){if(!nL(H,a.translation_key))continue;n=7}else{if(!(o.attributes.device_class==="aqi"||/(^|_)(us_)?aqi($|_)|air_quality_index/.test(H))||/category|level|pollutant/.test(H))continue;let s=a?.platform??"";if(!(fo.includes(s)||HL.test(`${H} ${String(o.attributes.friendly_name??"").toLowerCase()}`)))continue;n=1,fo.includes(s)&&(n+=2),o.attributes.device_class==="aqi"&&(n+=2),/(^|_)us_aqi|universal/.test(H)&&(n-=1)}a?.hidden&&(n-=2),n>t&&(e=r,t=n)}return e}var Ye=C=>C>150?"error":C>100?"warn":void 0;function xo(C){let i=C.toLowerCase();if(/very poor|extremely|severe|hazard|very unhealthy|^unhealthy$/.test(i))return"error";if(/poor|sensitive|unhealthy/.test(i))return"warn"}function w7(C){if(Array.isArray(C))return w7(C.join(", "));if(typeof C!="string")return;let i=C.trim();if(!(!i||["unknown","unavailable","none"].includes(i.toLowerCase())))return ze(i)}var $7=class extends v1{constructor(){super(...arguments);this.primaryRole="fan";this.viewBox=_7;this.defaultName="Dyson Pure Cool";this.roleSpecs={fan:{domains:["fan"],keys:["dyson_fan"],anyOfDomain:!0},pm25:{domains:["sensor"],keys:["pm25"],deviceClasses:["pm25"],patterns:[/pm2_?5$/]},pm10:{domains:["sensor"],keys:["pm10"],deviceClasses:["pm10"],patterns:[/pm10$/]},voc:{domains:["sensor"],keys:["voc"],deviceClasses:["volatile_organic_compounds","volatile_organic_compounds_parts"],patterns:[/_voc$/]},no2:{domains:["sensor"],keys:["no2"],deviceClasses:["nitrogen_dioxide"],patterns:[/_no2$/]},co2:{domains:["sensor"],keys:["co2"],deviceClasses:["carbon_dioxide"]},hcho:{domains:["sensor"],keys:["hcho"],patterns:[/_hcho$|formaldehyde/]},temperature:{domains:["sensor"],keys:["temperature"],deviceClasses:["temperature"]},humidity:{domains:["sensor"],keys:["humidity"],deviceClasses:["humidity"]},aqi_category:{domains:["sensor"],keys:["aqi_category"],patterns:[/air_quality_category$/]},hepa:{domains:["sensor"],keys:["hepa_filter_life"],patterns:[/hepa_filter_life$/]},carbon:{domains:["sensor"],keys:["carbon_filter_life"],patterns:[/carbon_filter_life$/]},night_mode:{domains:["switch"],keys:["night_mode"],patterns:[/night_mode$/]},monitoring:{domains:["switch"],keys:["continuous_monitoring"],patterns:[/continuous_monitoring$/]},oscillation:{domains:["select"],keys:["oscillation_mode"],patterns:[/_oscillation$/]},sleep_timer:{domains:["number"],keys:["sleep_timer"],patterns:[/sleep_timer$/]},filter_replace:{domains:["binary_sensor"],keys:["filter_replacement"],patterns:[/filter_replacement$/]},aqi:{domains:["sensor"],keys:["aqi","air_quality_index"],deviceClasses:["aqi"],patterns:[/(^|_)aqi$|air_quality_index$/],filter:e=>!vo.test(e.objectId)&&e.reg?.translation_key!=="outdoor_aqi"},dominant_pollutant:{domains:["sensor"],keys:["dominant_pollutant"],patterns:[/dominant_?pollutants?$/],filter:e=>!vo.test(e.objectId)},outdoor_aqi:{domains:["sensor"],filter:Ao},outdoor_pollutant:{domains:["sensor"],filter:Ao}};this.pose=new K9(0,2.5);this.phase=0}static getConfigElement(){return document.createElement("dyson-pure-cool-card-editor")}static getStubConfig(e){return P1(e,["hass_dyson","dyson_local","dyson"],t=>t.manufacturer.includes("dyson"))}demoFixture(){return uo()}connectedCallback(){super.connectedCallback(),this.lcdTimer=setInterval(()=>this._visible&&this.bump(),6e3)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.lcdTimer)}on(){return this.pending("power",this.isOn())}auto(){let e=this.pending("preset",this.attr("fan","preset_mode"));return e==="auto"||e==null&&this.attr("fan","auto_mode")===!0}speed(){let e=this.pending("pct",this.num("fan","percentage")??0);return Math.max(1,Math.min(10,Math.round(e/10)))}oscillating(){return!!this.pending("osc",this.attr("fan","oscillating"))}span(){let t=this.pending("oscMode",this.st("oscillation"))?.match(/(\d+)/);if(t)return Number(t[1]);let r=this.num("fan","oscillation_span");if(r)return r;let o=this.num("fan","angle_low"),a=this.num("fan","angle_high");return o!==void 0&&a!==void 0?Math.abs(a-o):90}back(){return this.pending("dir",this.attr("fan","direction"))==="reverse"}night(){return this.pending("night",this.st("night_mode"))==="on"||this.attr("fan","night_mode")===!0}afterResolve(e){if(!this.roles.outdoor_aqi){let r=VL(e,this.deviceId);r&&(this.roles.outdoor_aqi=r)}let t=this.roles.outdoor_aqi;if(t&&!this.roles.outdoor_pollutant){let r=e.entities?.[t]?.device_id,o=r&&r!==this.deviceId?Object.values(e.entities??{}).find(a=>a.device_id===r&&a.entity_id.startsWith("sensor.")&&/dominant_?pollutant|main_?pollutant|dominentpol/.test(a.entity_id)&&e.states[a.entity_id]):void 0;o&&(this.roles.outdoor_pollutant=o.entity_id)}}willUpdate(e){super.willUpdate(e),this.fetchHistory()}historyHours(){let e=Number(this._config?.history_hours??24);return Number.isFinite(e)?Math.max(0,Math.min(72,Math.round(e))):24}async fetchHistory(){let e=this.h,t=this.eid("pm25"),r=this.historyHours();if(!e||!t||!r)return;let o=`${t}|${r}`;if(!(this.hist&&this.hist.key===o&&Date.now()-this.hist.at<600*1e3)){this.hist={at:Date.now(),key:o,bars:this.hist?.key===o?this.hist.bars:[]};try{let a=new Date(Math.floor(Date.now()/36e5)*36e5),H=new Date(a.getTime()-r*36e5),n=(await j2(e,[t],H,"hour",["mean"]))[t]??[],V=new Map(n.map(d=>[new Date(d.start).getTime(),d.mean])),s=this.h?.locale?.language||void 0,L=d=>{try{return new Intl.DateTimeFormat(s,{hour:"numeric"}).format(d)}catch{return String(d.getHours())}},l=[];for(let d=0;d<r;d++){let p=new Date(H.getTime()+d*36e5),c=V.get(p.getTime());typeof c=="number"&&l.push({label:p.getHours()%6===0?L(p):"",value:c,title:`${L(p)}: ${c.toFixed(1)} \xB5g/m\xB3`})}this.hist={at:Date.now(),key:o,bars:l},this.requestUpdate()}catch(a){console.debug("[animated-appliances] statistics unavailable",a)}}}pm25(){return this.num("pm25")}indoorAqi(){let e=this.num("aqi");if(e===void 0){let o=XC(this.pm25(),this.num("pm10"));return o&&{...o,tone:Ye(o.value)}}let t=this.attr("aqi","category"),r=typeof t=="string"&&t.trim()!=="";return{value:e,category:r?t:c6(e),pollutant:w7(this.st("dominant_pollutant"))??w7(this.attr("aqi","dominant_pollutants")),tone:r?xo(t):Ye(e)}}outdoorAqi(){let e=this.num("outdoor_aqi");if(e===void 0)return;let t=this.eid("outdoor_aqi"),r=this.attr("outdoor_aqi","aqi_name");if(typeof r=="string"&&r.trim())return{value:e,category:r,pollutant:w7(this.st("outdoor_pollutant")),tone:xo(r)};let o=!!t&&this.h?.entities?.[t]?.platform==="openweathermap";return{value:e,category:o?JC(e):c6(e),pollutant:w7(this.st("outdoor_pollutant")),tone:o?e>=4?"warn":void 0:Ye(e)}}band(){let e=this.st("aqi_category"),t=this.pm25();if(e&&Qe[e.toLowerCase()]){let o=Object.keys(Qe).indexOf(e.toLowerCase());return{label:e,color:Qe[e.toLowerCase()],level:(o+1)/6}}if(t===void 0)return{label:"\u2014",color:"#8a9099",level:0};let r=h6.findIndex(([o])=>t<=o);return{label:h6[r][1],color:h6[r][2],level:(r+1)/h6.length}}lcdScreens(){let e=[],t=(r,o,a=0)=>{let H=this.num(r);H!==void 0&&e.push({value:this.fmt(H,a),unit:this.attr(r,"unit_of_measurement")??"",label:o})};return t("pm25","PM 2.5"),t("pm10","PM 10"),t("voc","VOC",2),t("no2","NO2"),t("temperature","TEMP"),t("humidity","HUMIDITY"),e}statusText(){let e=this.ent("fan");if(!e||e.state==="unavailable")return"Offline";if(!this.on())return this.st("monitoring")==="on"?"Off \xB7 monitoring air":"Off";let t=[this.auto()?`Auto \xB7 speed ${this.speed()}`:`Speed ${this.speed()}`];return this.oscillating()&&t.push(`oscillating ${this.span()}\xB0`),this.back()&&t.push("diffused"),this.night()&&t.push("night"),t.join(" \xB7 ")}alerts(){let e=[];this.isTrue("filter_replace")&&e.push({icon:Y9,text:"Filter life is low. Order a replacement filter soon."});let t=Object.values(this.h?.entities??{}).filter(r=>r.device_id===this.deviceId&&/_fault_/.test(r.entity_id)&&this.h?.states[r.entity_id]?.state==="on");for(let r of t)e.push({icon:b1,text:`${this.h?.states[r.entity_id]?.attributes.friendly_name??"Fault"} reported`,tone:"error"});return e}stats(){let e=[],t=(a,H,n,V=0)=>{let s=this.ent(a);s&&e.push({key:a,icon:n,label:H,value:this.fmt(this.num(a),V),unit:s.attributes.unit_of_measurement,entity:s.entity_id})},r=this.indoorAqi();r&&e.push({key:"aqi",icon:Y9,label:"AQI",value:this.fmt(r.value),sub:[r.category,r.pollutant].filter(Boolean).join(" \xB7 "),tone:r.tone,entity:this.eid("aqi")??this.eid("pm25")});let o=this.outdoorAqi();return o&&e.push({key:"outdoor",icon:C3,label:"Outdoor AQI",value:this.fmt(o.value),sub:[o.category,o.pollutant].filter(Boolean).join(" \xB7 "),tone:o.tone,entity:this.eid("outdoor_aqi")}),t("pm25","PM2.5",C3),t("pm10","PM10",C3),t("voc","VOC",Q3,2),t("no2","NO\u2082",Q3),t("co2","CO\u2082",Q3),t("hcho","HCHO",Q3,3),t("temperature","Temp",f2,1),t("humidity","Humidity",X5),e}view(){let e=this.lcdScreens(),t=e.length?e[Math.floor(Date.now()/6e3)%e.length]:{value:"--",unit:"",label:""},r=this.band();return{on:this.on(),auto:this.auto(),speed:this.speed(),night:this.night(),lcdValue:t.value,lcdUnit:t.unit,lcdLabel:t.label,aqColor:r.color,aqLevel:Math.max(.12,r.level),dark:this.dark,finish:this._config?.finish??"white_silver"}}renderStage(){return po(this.view(),this.uid)}renderOverlay(){let e=this.band(),t=this.pm25();return v`<div class="hero left">
      <div class="big" style="font-size:clamp(1.5rem, 7cqi, 2.3rem)">
        <span class="aq-dot" style="background:${e.color};color:${e.color}"></span>${e.label}
      </div>
      <div class="cap">Indoor air quality</div>
      ${t!==void 0?v`<div class="cap2">PM2.5 · ${this.fmt(t)} µg/m³</div>`:b}
    </div>`}wantsAnimation(){return this.on()||Math.abs(this.pose.value)>.5}onFrame(e){let t=this.on(),r=Math.min(350,this.span());if(t&&this.oscillating()){let o=11/Math.max(12,r/2);this.phase+=o*e,this.pose.value=r/2*Math.sin(this.phase)}else this.pose.step(0,e);Ke(this.renderRoot,this.pose.value),this.field&&this.updateAir(this.field,this.pose.value)}updated(e){super.updated(e),Ke(this.renderRoot,this.pose.value)}syncEffects(e){this.updateAir(e,this.pose.value);let t=this.pm25()??10,r=this.on(),o=this.dark,a=r?Math.min(9,.6+t/7)*(.5+this.speed()/12):0,H=(C5.top+C5.bottom)/2,n=(C5.bottom-C5.top)/2;for(let V of[-1,1])e.set(`dust${V}`,{kind:"dot",x:C4+V*(Z7+70),y:H,spreadX:40,spreadY:n-4,rate:a,angle:V<0?0:Math.PI,cone:.3,speed:[16,30],life:[2.4,3.6],size:[1.3,.7],alpha:o?.6:.5,color:o?"196,184,166":"128,114,96",turbulence:5,fadeIn:.3,clip:V<0?[0,C5.top,C4-Z7-1,C5.bottom-C5.top]:[C4+Z7+1,C5.top,_7[0]-C4-Z7,C5.bottom-C5.top]})}updateAir(e,t){let r=this.on(),o=t*Math.PI/180,a=Math.cos(o),H=Math.sin(o),n=this.speed(),V=this.back(),s=this.dark;mo(t).forEach((L,l)=>{let d=`air${l}`;if(!r){e.set(d,null);return}let p=L.x<C4?-1:1,c=p*.6*Math.abs(a)+H*(V?-.45:1),m=Math.min(1.2,Math.max(.15,Math.abs(c)));e.set(d,{kind:"streak",x:L.x+p*2,y:(L.top+L.bottom)/2,spreadX:1.5,spreadY:(L.bottom-L.top)/2,rate:(2.5+n*1.5)*Math.min(1.4,Math.max(.25,Math.abs(c)/.6))*(V?.45:1),angle:c>=0?0:Math.PI,cone:.16,speed:[(38+n*8)*m,(58+n*11)*m],life:[.55,.95],size:[1.1,.4],alpha:(s?.2:.17)*(V?.6:1),color:s?"205,225,255":"92,124,176",drag:.5,turbulence:4,fadeIn:.3})})}renderControls(){let e=this.on(),t=(this.attr("fan","preset_modes")??["auto","manual"]).map(d=>d.toLowerCase()),r=[{value:"auto",label:"Auto",icon:e3},{value:"manual",label:"Manual",icon:n7}].filter(d=>t.includes(d.value)),o=this.num("fan","supported_features")??63,a=(o&2)===2,H=(o&4)===4,n=(this.attr("oscillation","options")??[]).filter(d=>/\d/.test(d)),V=this.pending("oscMode",this.st("oscillation")),s=this.night(),L=Number(this.pending("sleep",this.st("sleep_timer"))??0),l=this.st("monitoring")==="on";return v`
      ${r.length>1?v`<aa-segmented
            .options=${r}
            .value=${e?this.auto()?"auto":"manual":""}
            label="Mode"
            @value-changed=${d=>this.setPreset(d.detail.value)}
          ></aa-segmented>`:b}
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
      ${a?v`<div class="row">
            <div class="row-head"><span>Oscillation</span><span class="val">${this.oscillating()?`${this.span()}\xB0`:"Off"}</span></div>
            <aa-segmented
              .options=${[{value:"off",label:"Off"},...n.map(d=>({value:d,label:d}))]}
              .value=${this.oscillating()?V??"":"off"}
              label="Oscillation"
              @value-changed=${d=>this.setOsc(d.detail.value)}
            ></aa-segmented>
          </div>`:b}
      <div class="chips">
        ${H?v`<button class="chip ${this.back()?"on":""}" @click=${()=>this.toggleDir()}
              title="Front airflow cools you; diffused airflow purifies without a breeze">
              ${R(this.back()?i7:d7)} Airflow
              <span class="state">${this.back()?"Diffused":"Front"}</span>
            </button>`:b}
        ${this.ent("night_mode")?v`<button class="chip ${s?"on":""}" @click=${()=>this.toggle("night_mode","night",s)}>
              ${R(m7)} Night mode <span class="state">${s?"On":"Off"}</span>
            </button>`:b}
        ${this.ent("sleep_timer")?v`<button class="chip ${L>0?"on":""}" @click=${()=>this.cycleSleep(L)} title="Tap to cycle">
              ${R(A0)} Sleep timer
              <span class="state">${L>0?L>=60?`${+(L/60).toFixed(1)} h`:`${L} min`:"Off"}</span>
            </button>`:b}
        ${this.ent("monitoring")?v`<button class="chip ${l?"on":""}" @click=${()=>this.toggle("monitoring","mon",l)}
              title="Keep sensing air quality while the fan is off">
              ${R(Se)} Monitoring <span class="state">${l?"On":"Off"}</span>
            </button>`:b}
      </div>
      ${this.renderFilters()} ${this.renderHistory()}
    `}renderHistory(){let e=this.hist?.bars??[];if(!this.historyHours()||e.length<3)return b;let t=this.pm25();return v`<div class="history" @click=${()=>this.moreInfo(this.eid("pm25"))}>
      <div class="section-title">
        <span>PM2.5 · last ${this.historyHours()} h</span>
        ${t!==void 0?v`<span class="aside">now ${this.fmt(t)} µg/m³</span>`:b}
      </div>
      ${V3(e,"\xB5g/m\xB3",1)}
    </div>`}renderFilters(){let e=[["hepa","HEPA"],["carbon","Carbon"]].filter(([t])=>this.num(t)!==void 0);return e.length?v`<div class="filters">
      ${e.map(([t,r])=>{let o=this.num(t)??0;return v`<div class="filter" @click=${()=>this.moreInfo(this.eid(t))}>
          <span>${r} filter</span>
          <div class="bar"><i class=${o<=15?"low":""} style="width:${Math.max(2,Math.min(100,o))}%"></i></div>
          <b>${this.fmt(o)}%</b>
        </div>`})}
    </div>`:b}fanId(){return this.eid("fan")}setPreset(e){let t=this.fanId();t&&(this.setPending("preset",e),this.setPending("power",!0),this.call("fan","set_preset_mode",{entity_id:t,preset_mode:e}))}setSpeed(e){let t=this.fanId();if(!t)return;let r=e*10;this.setPending("pct",r),this.setPending("preset","manual"),this.setPending("power",!0),this.call("fan","set_percentage",{entity_id:t,percentage:r})}setOsc(e){let t=this.fanId();if(!t)return;if(e==="off"){this.setPending("osc",!1),this.call("fan","oscillate",{entity_id:t,oscillating:!1});return}this.setPending("osc",!0),this.setPending("oscMode",e);let r=this.eid("oscillation");r?this.call("select","select_option",{entity_id:r,option:e}):this.call("fan","oscillate",{entity_id:t,oscillating:!0})}toggleDir(){let e=this.fanId();if(!e)return;let t=this.back()?"forward":"reverse";this.setPending("dir",t),this.call("fan","set_direction",{entity_id:e,direction:t})}toggle(e,t,r){let o=this.eid(e);o&&(this.setPending(t,r?"off":"on"),this.call("switch",r?"turn_off":"turn_on",{entity_id:o}))}cycleSleep(e){let t=this.eid("sleep_timer");if(!t)return;let r=ho.findIndex(a=>a>e),o=r<0?0:ho[r];this.setPending("sleep",String(o)),this.call("number","set_value",{entity_id:t,value:o})}};$7.styles=[_1,k1,t4,U`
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
    `];var sL="(?:_\\d+)?$",LL=C=>new RegExp(`_${C}${sL}`);function Xe(C,i){return Object.values(C.entities??{}).filter(e=>e.device_id===i&&C.states[e.entity_id]).map(e=>e.entity_id)}function r0(C,i,e){let t=LL(e);return C.find(r=>r.startsWith(`${i}.`)&&t.test(r))}function Je(C){let i=new Set;for(let e of Object.values(C.entities??{}))e.platform==="ldata"&&e.device_id&&i.add(e.device_id);return[...i].filter(e=>{let t=C.devices?.[e];return!t||t.via_device_id?!1:Xe(C,e).some(o=>/_frequency_leg_1(?:_\d+)?$/.test(o)||/_cloud_connected(?:_\d+)?$/.test(o))})}function go(C,i){let e=C.devices?.[i],t=Xe(C,i),r={deviceId:i,name:e?.name_by_user||e?.name||"Panel",powerSource:"none",breakers:[],daily:r0(t,"sensor","daily_consumption"),volts1:r0(t,"sensor","volts_leg_1"),volts2:r0(t,"sensor","volts_leg_2"),freq:r0(t,"sensor","frequency_leg_1"),watts1:r0(t,"sensor","watts_leg_1"),watts2:r0(t,"sensor","watts_leg_2")},o=t.find(a=>a.startsWith("sensor.")&&/_watts(?:_\d+)?$/.test(a)&&!/_leg_\d/.test(a));o&&(r.power=o,r.powerSource="panel");for(let a of Object.values(C.devices??{})){if(a.via_device_id!==i)continue;let H=Xe(C,a.id),n=r0(H,"binary_sensor","status"),V=H.find(L=>L.startsWith("sensor.")&&/_watts(?:_\d+)?$/.test(L)),s=a.name_by_user||a.name||"";if(n){let L=C.states[n]?.attributes??{};r.breakers.push({deviceId:a.id,name:s,power:V,daily:r0(H,"sensor","daily_consumption"),status:n,state:r0(H,"sensor","breaker_state"),position:Number(L.position)||void 0,poles:Number(L.poles)||void 0,rating:Number(L.rating)||void 0})}else V&&/grid/i.test(s)&&(r.power=V,r.powerSource="ct",r.gridConsumption=H.find(L=>L.startsWith("sensor.")&&/_consumption(?:_\d+)?$/.test(L)&&!/daily/.test(L)))}return r}function o4(C,i){let e=new Set;for(let t of Object.values(C.entities??{}))t.platform==="national_grid_us"&&t.device_id&&e.add(t.device_id);return[...e].filter(t=>{let r=C.devices?.[t],o=`${r?.model??""} ${r?.name??""}`.toLowerCase();return!!r&&o.includes(i)&&o.includes("meter")})}function A6(C,i){return C.devices?.[i]?.identifiers?.find(([t])=>t==="national_grid_us")?.[1]}function l3(C,i){return`national_grid_us:${C}_${i}`.toLowerCase()}function f6(C,i){return C.devices?.[i]?.via_device_id??void 0}function v6(C){let i=/^(\d{4})-(\d{2})-(\d{2})/.exec(C??"");return i?`Read monthly \xB7 next read ${new Date(Number(i[1]),Number(i[2])-1,Number(i[3])).toLocaleDateString(void 0,{month:"short",day:"numeric"})}`:"Read monthly \xB7 usage from bills"}var x6=[460,300],rt={x:150,y:151},F1=128,et=114;function k7(C,i,e=6){if(C===void 0||!Number.isFinite(C))return" ".repeat(e-1)+"-";let t=Math.abs(C).toFixed(i);t.replace(".","").length>e&&(t=Math.round(Math.abs(C)).toString().slice(-e));let o=t.replace(".","").length;return" ".repeat(Math.max(0,e-o))+t}function tt(C,i,e,t,r){let o=[],a=C,H=0;for(let n of(r+"X9Z2Q7").repeat(6)){let V=n.charCodeAt(0)+H++,s=.35+V%3*.32,L=.3+(V>>2)%3*.28;if(a+s>C+e)break;o.push(g`<rect x=${a.toFixed(2)} y=${i} width=${s.toFixed(2)} height=${t} />`),a+=s+L}return g`<g fill="#202224">${o}</g>`}function lL(C,i){let e=rt.x-60,t=rt.y-66,r=108,o=32,a="#1b1e19",H="rgba(20,24,18,0.07)";return g`
    <!-- raised bezel -->
    <rect x=${e-7} y=${t-6} width=${r+14} height=${o+12} rx="3" fill="#e9e9e5" />
    <rect x=${e-7} y=${t-6} width=${r+14} height=${o+12} rx="3" fill="none" stroke="#9c9e98" stroke-width="0.8" />
    <rect x=${e-5} y=${t+o+3.4} width=${r+10} height="1.6" fill="#000" opacity="0.08" />
    <rect x=${e-1.2} y=${t-1.2} width=${r+2.4} height=${o+2.4} rx="1.2" fill="#7c8077" />
    <rect x=${e} y=${t} width=${r} height=${o} rx="0.8" fill=${`url(#${i}-lcd)`} />
    <!-- item id -->
    ${e0(C.lcdId,e+4,t+4.5,4.2,7.6,{on:a,off:H,weight:.22,slant:.06},.35)}
    <!-- main register -->
    ${e0(C.lcdMain,e+17,t+4.5,9.4,17.5,{on:a,off:H,weight:.2,slant:.07},.3)}
    <text x=${e+92.5} y=${t+21.5} font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="5.6" fill=${a}>${C.lcdUnit}</text>
    <!-- energy-flow (virtual disk) indicator; segments lit per frame -->
    <g class="disk" transform=${`translate(${e+17} ${t+25.2})`}>
      ${Array.from({length:6},(n,V)=>g`<path class="dseg" d=${C.reverse?`M${V*6+4} 0 L${V*6} 1.8 L${V*6+4} 3.6 Z`:`M${V*6} 0 L${V*6+4} 1.8 L${V*6} 3.6 Z`}
        fill=${a} opacity="0.1" />`)}
    </g>
    <text x=${e+58} y=${t+28.6} font-family="Helvetica, Arial, sans-serif" font-size="3.4" font-weight="700" fill=${a} opacity=${C.reverse?1:.12}>REC</text>
    <text x=${e+67} y=${t+28.6} font-family="Helvetica, Arial, sans-serif" font-size="3.4" font-weight="700" fill=${a} opacity=${C.reverse?.12:1}>DEL</text>
    <!-- network signal -->
    <g transform=${`translate(${e+96} ${t+25})`} fill=${a}>
      <rect x="0" y="2.6" width="1.4" height="1.4" /><rect x="2.2" y="1.4" width="1.4" height="2.6" /><rect x="4.4" y="0" width="1.4" height="4" />
    </g>
    <!-- glass glare -->
    <path d=${`M${e} ${t} H${e+r} V${t+9} Q${e+r*.5} ${t+13} ${e} ${t+8} Z`} fill="#fff" opacity="0.13" />`}function bo(C,i){let e=H=>`${i}-${H}`,t=H=>`url(#${e(H)})`,{x:r,y:o}=rt,a="Helvetica, Arial, sans-serif";return v`<svg viewBox="0 0 ${x6[0]} ${x6[1]}" preserveAspectRatio="xMidYMid meet" role="img"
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
        <stop offset="0.7" stop-color="#000" stop-opacity=${C.dark?.55:.28} />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${e("led")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#ff5a3c" stop-opacity="1" />
        <stop offset="1" stop-color="#ff2d1a" stop-opacity="0" />
      </radialGradient>
    </defs>

    <!-- soft drop shadow -->
    <circle cx=${r+6} cy=${o+9} r=${F1+14} fill=${t("shadow")} />
    <!-- socket sealing ring -->
    <circle cx=${r} cy=${o} r=${F1+7} fill="none" stroke=${t("ring")} stroke-width="9" />
    <circle cx=${r} cy=${o} r=${F1+2.4} fill="#2a2d31" />
    <!-- clear cover: side wall seen towards the lower right -->
    <circle cx=${r+4} cy=${o+6} r=${F1-1} fill=${t("side")} />
    <!-- face plate -->
    <circle cx=${r} cy=${o} r=${et+5} fill="#bfc0ba" />
    <circle cx=${r} cy=${o} r=${et} fill=${t("face")} />
    <circle cx=${r} cy=${o} r=${et-1} fill="none" stroke="#fff" stroke-opacity="0.6" stroke-width="1" />
    <!-- molded side ribs and mounting notches -->
    ${[-1,1].map(H=>g`<path d=${`M${r+H*96} ${o-50} Q${r+H*106} ${o} ${r+H*96} ${o+50}`} fill="none" stroke="#b9bab4" stroke-width="5" opacity="0.7" />`)}
    ${[[-62,-86],[62,-86],[-64,88],[66,86]].map(([H,n])=>g`<rect x=${r+H-3} y=${o+n-2} width="6" height="4" rx="1" fill="#2b2d30" opacity="0.75" transform=${`rotate(${Math.atan2(n,H)*57.3+90} ${r+H} ${o+n})`} />`)}
    <circle cx=${r-100} cy=${o-44} r="2" fill="#a9aaa4" />
    <circle cx=${r+101} cy=${o-43} r="2" fill="#a9aaa4" />
    <circle cx=${r} cy=${o+111} r="2" fill="#a9aaa4" />
    <g fill="#55585c"><rect x=${r-74} y=${o-84} width="1.3" height="5" /><rect x=${r-71} y=${o-84} width="1.3" height="5" /><rect x=${r-68} y=${o-84} width="1.3" height="5" /></g>

    <!-- nameplate label -->
    <g transform=${`translate(${r-45} ${o-97})`}>
      <rect width="90" height="17" rx="1.5" fill="#d6d7d3" stroke="#8b8d88" stroke-width="0.5" />
      <rect x="2.5" y="2.4" width="34" height="7.4" rx="0.8" fill="#1b1c1e" />
      <text x="19.5" y="8.4" text-anchor="middle" font-family=${a} font-weight="700" font-size="5.6" fill="#f4f4f2">Landis+Gyr</text>
      <text x="40" y="6.6" font-family=${a} font-weight="700" font-size="4" fill="#1b1c1e">REVELO® LTE-M</text>
      <text x="44" y="11.2" font-family=${a} font-size="3.6" fill="#1b1c1e">${C.meterNumber.slice(-8)}</text>
      ${tt(40,12.4,34,3,C.meterNumber)}
      <rect x="77" y="3" width="10" height="8" rx="1.6" fill="none" stroke="#1b1c1e" stroke-width="0.5" />
      <text x="82" y="8.6" text-anchor="middle" font-family=${a} font-weight="700" font-size="3.4" fill="#1b1c1e">Wi‑Fi</text>
      ${[0,1,2,3].map(H=>g`<rect x="3" y=${11.6+H*1.3} width=${H%2?26:31} height="0.5" fill="#3a3c3f" />`)}
    </g>

    ${lL(C,i)}

    <!-- tab slides -->
    ${[-1,1].map(H=>{let n=r+(H<0?-62:6),V=o-4;return g`<g>
        <path d=${`M${n} ${V-2.2} H${n+38} M${n} ${V+2.2} H${n+38}`} stroke="#6b6d6a" stroke-width="1.6" stroke-linecap="round" />
        <circle cx=${H<0?n+2:n+36} cy=${V} r="5.2" fill="#cfd0cb" stroke="#7d7f7b" stroke-width="0.8" />
        <circle cx=${H<0?n+1.4:n+35.4} cy=${V-1} r="2" fill="#fff" opacity="0.5" />
      </g>`})}
    <!-- optical port -->
    <g transform=${`translate(${r+52} ${o-10})`}>
      <rect x="-16" y="-15" width="32" height="30" rx="7" fill=${t("port")} stroke="#7b8188" stroke-width="0.8" />
      <rect x="-11" y="-6" width="22" height="12" rx="6" fill="#2d3034" />
      <rect x="-9" y="-4" width="18" height="8" rx="4" fill="#8e959c" />
      <rect x="-1" y="-4" width="2" height="8" fill="#3a3e43" />
      ${[[-12.5,-11.5],[12.5,-11.5],[-12.5,11.5],[12.5,11.5]].map(([H,n])=>g`<circle cx=${H} cy=${n} r="1.3" fill="#5a6066" />`)}
    </g>
    <!-- test LED and demand-reset button -->
    <g transform=${`translate(${r+84} ${o-18})`}>
      <circle r="6.4" fill="#d9dad5" stroke="#8a8c87" stroke-width="0.8" />
      <circle r="3.2" fill="#3b1a16" />
      <circle class="test-led" r="3.2" fill="#ff3b23" opacity="0" />
      <circle class="test-glow" r="11" fill=${t("led")} opacity="0" />
    </g>
    <circle cx=${r+88} cy=${o+8} r="6.6" fill="#d3d4cf" stroke="#8a8c87" stroke-width="0.8" />
    <circle cx=${r+87} cy=${o+6.6} r="3" fill="#fff" opacity="0.45" />

    <!-- type / rating text and meter id -->
    <g font-family=${a} fill="#1b1c1e">
      <text x=${r-52} y=${o+15} font-size="4.6" font-weight="700">Type E360</text>
      <text x=${r-22} y=${o+15.4} font-size="6.4" font-weight="700" letter-spacing="2.6">REVELO</text>
      <text x=${r+22} y=${o+15.4} font-size="6.4" font-weight="700">®-SD</text>
      <text x=${r-50} y=${o+23.5} font-size="4.6" font-weight="700" textLength="100" lengthAdjust="spacingAndGlyphs">${C.formLine}</text>
      ${tt(r-50,o+26,100,6,C.meterNumber+"A")}
      <text x=${r} y=${o+36} font-size="3.2" text-anchor="middle">*${C.meterNumber.padStart(10,"0")}000*</text>
      <text x=${r} y=${o+47.5} font-size="12" font-weight="700" text-anchor="middle" letter-spacing="0.4">${C.meterNumber}</text>
      <text x=${r} y=${o+56} font-size="5" font-weight="700" text-anchor="middle">Landis+Gyr</text>
      <text x=${r-50} y=${o+58} font-size="3.6">-412</text>
      <text x=${r-50} y=${o+62.5} font-size="3.6">0624</text>
      ${tt(r-34,o+58.5,66,4,C.meterNumber+"B")}
      <text x=${r} y=${o+68} font-size="4.2" text-anchor="middle" letter-spacing="0.6">${C.meterNumber.split("").reverse().join("").slice(0,9).replace(/(\d{3})(?=\d)/g,"$1 ")}</text>
    </g>

    <!-- clear polycarbonate cover -->
    <circle cx=${r} cy=${o} r=${F1} fill=${t("cover")} />
    <circle cx=${r} cy=${o} r=${F1} fill="none" stroke="#fff" stroke-opacity="0.55" stroke-width="1.4" />
    <circle cx=${r} cy=${o} r=${F1-6} fill="none" stroke="#fff" stroke-opacity="0.18" stroke-width="1" />
    <path d=${`M${r-F1*.86} ${o-F1*.32} A${F1} ${F1} 0 0 1 ${r+F1*.2} ${o-F1*.97}
      A${F1*.8} ${F1*.8} 0 0 0 ${r-F1*.86} ${o-F1*.32} Z`} fill=${t("glare")} />
    <path d=${`M${r+F1*.62} ${o+F1*.62} A${F1} ${F1} 0 0 1 ${r+F1*.12} ${o+F1*.93}`}
      fill="none" stroke="#fff" stroke-opacity="0.4" stroke-width="2.4" stroke-linecap="round" />
  </svg>`}function it(C,i,e){let t=C.querySelectorAll(".dseg"),r=Math.floor(i*t.length)%Math.max(1,t.length);t.forEach((o,a)=>o.setAttribute("opacity",a===r?"1":a===(r+t.length-1)%t.length?"0.35":"0.1")),C.querySelector(".test-led")?.setAttribute("opacity",e.toFixed(3)),C.querySelector(".test-glow")?.setAttribute("opacity",(e*.9).toFixed(3))}var b5="1234567890",yo="demo_ng_electric",So="demo_ng_gas",O7="demo_ng_account",g6="demo_ldata_panel",_o=.2911,b6=[["Furnace Blower",1,1,15,420],["Kitchen Fridge",2,1,20,150],["Heat Pump",3,2,40,1850],["Dishwasher",4,1,20,0],["Office",6,1,15,210],["Living Room",8,1,15,95],["Clothes Dryer",9,2,30,0],["Water Heater",10,2,30,0],["Basement Outlets",12,1,20,530]],Ct=C=>C.toLowerCase().replace(/[^a-z0-9]+/g,"_");function y6(C="electric",i={}){let e=i.ami??!0,t=i.ldata??!0,r=i.vicare??"full",o=e?"AMI Smart Meter":"Standard Meter",a=i1(O7,"National Grid","",`National Grid ${b5}`,{model:null,entry_type:"service",identifiers:[["national_grid_us",b5]]}),H=i1(yo,"National Grid",`Electric ${o}`,`Electric Meter ${b5}-100`,{serial_number:"58213907",via_device_id:O7,identifiers:[["national_grid_us",`${b5}_100`]]}),n=i1(So,"National Grid",`Gas ${o}`,`Gas Meter ${b5}-200`,{serial_number:"03017744",via_device_id:O7,identifiers:[["national_grid_us",`${b5}_200`]]}),V=i1(g6,"Leviton","DAU","Main Panel",{hw_version:"LDATA"}),s=i1("demo_vicare","Viessmann","E3 Vitodens 100 0421","Vitodens 100",{serial_number:"7735400000000000"}),L=[{entity_id:"binary_sensor.vitodens_100_burner",state:"on",attributes:{friendly_name:"Vitodens 100 Burner",device_class:"running"},reg:{device_id:"demo_vicare",platform:"vicare",translation_key:"burner"}},{entity_id:"sensor.vitodens_100_burner_modulation",state:"46",attributes:{friendly_name:"Vitodens 100 Burner modulation",unit_of_measurement:"%",state_class:"measurement"},reg:{device_id:"demo_vicare",platform:"vicare",translation_key:"burner_modulation"}},{entity_id:"binary_sensor.vitodens_100_dhw_charging",state:"off",attributes:{friendly_name:"Vitodens 100 DHW charging",device_class:"running"},reg:{device_id:"demo_vicare",platform:"vicare",translation_key:"domestic_hot_water_charging"}},{entity_id:"sensor.vitodens_100_heating_gas_consumption_today",state:"4.6",attributes:{friendly_name:"Vitodens 100 Heating gas consumption today",unit_of_measurement:"m\xB3",device_class:"gas",state_class:"total_increasing"},reg:{device_id:"demo_vicare",platform:"vicare",translation_key:"gas_consumption_heating_today"}},{entity_id:"sensor.vitodens_100_dhw_gas_consumption_today",state:"0.8",attributes:{friendly_name:"Vitodens 100 DHW gas consumption today",unit_of_measurement:"m\xB3",device_class:"gas",state_class:"total_increasing"},reg:{device_id:"demo_vicare",platform:"vicare",translation_key:"hotwater_gas_consumption_today"}}],l=r==="none"?[]:r==="burner"?L.filter(A=>!A.entity_id.includes("gas_consumption")):L,d=b6.map(([A,h])=>i1(`demo_breaker_${h}`,"Leviton","LB120-ST",A,{via_device_id:g6})),p=(A,h,y)=>{let _=y==="electric"?"kWh":"thm",w=y==="electric"?"742":"78",Z=y==="electric"?"213.48":"121.06",$=y==="electric"?"0.2877":"1.5521",T=y==="electric"?"23.9":"2.5";return[{entity_id:`sensor.${h}_last_billing_usage`,state:w,attributes:{unit_of_measurement:_,device_class:"energy",friendly_name:"Last Billing Usage"},reg:{device_id:A,translation_key:"energy_usage"}},{entity_id:`sensor.${h}_last_billing_cost`,state:Z,attributes:{unit_of_measurement:"USD",device_class:"monetary",friendly_name:"Last Billing Cost"},reg:{device_id:A,translation_key:"energy_cost"}},{entity_id:`sensor.${h}_avg_cost_per_unit`,state:$,attributes:{unit_of_measurement:`USD/${_}`,friendly_name:"Avg Cost per Unit"},reg:{device_id:A,translation_key:"cost_per_unit"}},{entity_id:`sensor.${h}_last_bill_avg_daily_usage`,state:T,attributes:{unit_of_measurement:_,device_class:"energy",friendly_name:"Last Bill Avg Daily Usage"},reg:{device_id:A,translation_key:"last_bill_avg_daily_usage"}},{entity_id:`binary_sensor.${h}_smart_meter`,state:e?"on":"off",attributes:{friendly_name:"Smart Meter"},reg:{device_id:A,translation_key:"has_smart_meter",entity_category:"diagnostic"}}]},c=[["watts","0","W","power"],["amps","0","A","current"],["watts_leg_1","0","W","power"],["watts_leg_2","0","W","power"],["volts_leg_1","121.4","V","voltage"],["volts_leg_2","120.9","V","voltage"],["frequency_leg_1","60.00","Hz","frequency"],["frequency_leg_2","60.00","Hz","frequency"],["daily_consumption","14.62","kWh","energy"]].map(([A,h,y,_])=>({entity_id:`sensor.main_panel_${A}`,state:h,attributes:{unit_of_measurement:y,device_class:_,friendly_name:`Main Panel ${A.replace(/_/g," ")}`},reg:{device_id:g6,translation_key:void 0}}));c.push({entity_id:"binary_sensor.main_panel_cloud_connected",state:"on",attributes:{device_class:"connectivity"},reg:{device_id:g6}}),c.push({entity_id:"sensor.main_panel_daily_consumption_cost",state:(14.62*_o).toFixed(2),attributes:{unit_of_measurement:"USD",device_class:"monetary",state_class:"total",friendly_name:"Main Panel daily consumption cost"},reg:{device_id:void 0,platform:"energy"}});for(let[A,h,y,_,w]of b6){let Z=Ct(A),$=`demo_breaker_${h}`;c.push({entity_id:`binary_sensor.${Z}_status`,state:"on",attributes:{friendly_name:`${A} Status`,position:h,poles:y,rating:_,model:"LB120-ST",leg:String(1+Math.floor((h-1)/2)%2)},reg:{device_id:$,entity_category:"diagnostic"}},{entity_id:`sensor.${Z}_watts`,state:String(w),attributes:{friendly_name:`${A} Watts`,unit_of_measurement:"W",device_class:"power"},reg:{device_id:$}},{entity_id:`sensor.${Z}_daily_consumption`,state:(w/400).toFixed(2),attributes:{friendly_name:`${A} Daily consumption`,unit_of_measurement:"kWh",device_class:"energy"},reg:{device_id:$}})}let m=[{entity_id:`sensor.national_grid_${b5}_current_bill`,state:"334.54",attributes:{unit_of_measurement:"USD",device_class:"monetary",due_date:ot(13),statement_date:ot(-8),status:"UNPAID",total_due:334.54},reg:{device_id:O7,translation_key:"current_bill_amount"}},{entity_id:`sensor.national_grid_${b5}_next_reading_date`,state:ot(21),attributes:{device_class:"date"},reg:{device_id:O7,translation_key:"next_reading_date",entity_category:"diagnostic"}}],u=[{entity_id:"climate.hallway_thermostat",state:"heat",attributes:{friendly_name:"Furnace",hvac_action:"heating",current_temperature:67.5,temperature:69,hvac_modes:["off","heat"]},reg:{device_id:"demo_thermostat",platform:"ecobee"}},...l,...p(yo,`electric_meter_${b5}_100`,"electric"),...p(So,`gas_meter_${b5}_200`,"gas"),...m,...t?c:[]].map(A=>({...A,reg:{...A.reg}})),x=0;return{platform:"national_grid_us",device:C==="electric"?H:n,extraDevices:[a,C==="electric"?n:H,...t?[V,...d]:[],...r==="none"?[]:[s]],entities:u.map(A=>({...A,reg:{...A.reg,platform:A.reg?.platform??(A.entity_id.includes("main_panel")||b6.some(([h])=>A.entity_id.includes(Ct(h)))?"ldata":"national_grid_us")}})),tick(A,h){x+=h;let y=x%65<40;A.set("climate.hallway_thermostat",void 0,{hvac_action:y?"heating":"idle"});let _=x%180>150,w=y||_,Z=w?_?78:30+18*Math.sin(x/11)+8:0;if(A.set("binary_sensor.vitodens_100_burner",w?"on":"off"),A.set("binary_sensor.vitodens_100_dhw_charging",_?"on":"off"),A.set("sensor.vitodens_100_burner_modulation",Z.toFixed(0)),w){let X=12e4*(Z/100)/1037/35.3147/3600*h,j=_?"sensor.vitodens_100_dhw_gas_consumption_today":"sensor.vitodens_100_heating_gas_consumption_today";A.set(j,(Number(A.get(j)?.state??0)+X).toFixed(3))}let $=0,T=0,z=0;for(let[X,j,d1,,P]of b6){let K=Ct(X),E=P;X==="Heat Pump"&&(E=Math.sin(x/50)>-.2?1700+Math.sin(x/3)*120:0),X==="Kitchen Fridge"&&(E=Math.sin(x/23)>0?145+Math.random()*10:4),X==="Clothes Dryer"&&(E=Math.sin(x/37)>.55?5200+Math.random()*80:0),X==="Dishwasher"&&(E=Math.sin(x/29+1)>.7?1150:2),X==="Furnace Blower"&&(E=380+Math.sin(x/5)*30),X==="Office"&&(E=190+Math.random()*40),A.set(`sensor.${K}_watts`,E.toFixed(0)),$+=E,d1===2?(T+=E/2,z+=E/2):Math.floor((j-1)/2)%2===0?T+=E:z+=E}A.set("sensor.main_panel_watts",$.toFixed(0)),A.set("sensor.main_panel_watts_leg_1",T.toFixed(0)),A.set("sensor.main_panel_watts_leg_2",z.toFixed(0)),A.set("sensor.main_panel_amps",($/240).toFixed(1)),A.set("sensor.main_panel_volts_leg_1",(121.2+Math.sin(x/7)*.4).toFixed(1)),A.set("sensor.main_panel_volts_leg_2",(120.8+Math.cos(x/9)*.4).toFixed(1));let D=Number(A.get("sensor.main_panel_daily_consumption")?.state??0)+$*h/36e5;A.set("sensor.main_panel_daily_consumption",D.toFixed(2)),A.set("sensor.main_panel_daily_consumption_cost",(D*_o).toFixed(2))},ws(A,h){if(h.type!=="recorder/statistics_during_period")return;let y={},_=new Date(h.start_time).getTime(),w=Math.max(1,Math.round((Date.now()-_)/864e5));for(let Z of h.statistic_ids)Z.startsWith("national_grid_us:")&&e===Z.includes("_billed_")?y[Z]=[]:Z.includes("_billed_")?y[Z]=ML(Z,_):y[Z]=dL(Z,_,w);return y}}}function ot(C){return new Date(Date.now()+C*864e5).toISOString().slice(0,10)}function ML(C,i){let e=C.includes("gas"),t=C.endsWith("_cost"),r=[],o=new Date;o.setHours(0,0,0,0),o.setDate(o.getDate()-9);for(let n=0;n<16;n++)r.unshift(new Date(o)),o=new Date(o),o.setDate(o.getDate()-[30,29,32,31][n%4]);let a=[],H=e?3810:41260;for(let n=0;n+1<r.length;n++){let V=r[n],s=r[n+1],L=Math.round((s.getTime()-V.getTime())/864e5),l=new Date((V.getTime()+s.getTime())/2),d=(1+Math.cos((l.getMonth()+l.getDate()/31-.5)/12*2*Math.PI))/2,p=e?.7+5.4*d:19+7*(1-d)*(1-d)+3*d,c=t?p*(e?1.55:.288):p;for(let m=0;m<L;m++){let f=new Date(V);f.setDate(f.getDate()+m),H+=c,f.getTime()>=i&&a.push({start:f.getTime(),end:f.getTime()+864e5,change:c,sum:H})}}return a}function dL(C,i,e){let t=[];if(C.startsWith("sensor.vitodens_100_")){let n=C.includes("dhw"),V=new Date(i);V.setHours(0,0,0,0);let s=0;for(let L=0;L<e+1;L++){let l=new Date(V.getTime()+L*864e5);if(l.getTime()>Date.now())break;let d=Math.sin(l.getDate()*7.13)*4375.5453,p=d-Math.floor(d),c=n?.6+p*.7:4.2+p*7.5;l.toDateString()===new Date().toDateString()&&(c*=(new Date().getHours()+1)/24),s+=c,t.push({start:l.getTime(),end:l.getTime()+864e5,change:c,sum:s})}return t}let r=C.includes("gas"),o=C.includes("interval"),a=o?0:r?4122:45210,H=new Date(i);H.setHours(0,0,0,0);for(let n=0;n<e+1;n++){let V=new Date(H.getTime()+n*864e5),s=Math.floor((Date.now()-V.getTime())/864e5),L=s<2;if(o!==L||r&&L)continue;let l=Math.sin(V.getDate()*12.9898)*43758.5453,d=l-Math.floor(l),p=r?1.6+d*3.4+(V.getDay()%6===0?1:0):17+d*13+(V.getDay()%6===0?5:0);s===0&&(p*=(new Date().getHours()+new Date().getMinutes()/60)/24),a+=p,t.push({start:V.getTime(),end:V.getTime()+864e5,change:p,sum:a})}return t}var S6=()=>!1,M3=["national_grid_us"],T7=class extends v1{constructor(){super(...arguments);this.primaryRole="usage_bill";this.viewBox=x6;this.defaultName="Electric Meter";this.roleSpecs={usage_bill:{domains:["sensor"],keys:["energy_usage"],platforms:M3},cost_bill:{domains:["sensor"],keys:["energy_cost"],platforms:M3},rate:{domains:["sensor"],keys:["cost_per_unit"],platforms:M3},avg_daily:{domains:["sensor"],keys:["last_bill_avg_daily_usage"],platforms:M3},smart:{domains:["binary_sensor"],keys:["has_smart_meter"],platforms:M3},bill_amount:{domains:["sensor"],keys:["current_bill_amount"],platforms:M3},next_read:{domains:["sensor"],keys:["next_reading_date"],platforms:M3},power:{domains:["sensor"],filter:S6},daily:{domains:["sensor"],filter:S6},reading:{domains:["sensor"],filter:S6},cost_today:{domains:["sensor"],filter:S6}};this.statsAt=0;this.statsKey="";this.wh=0;this.pulseAt=0}static getConfigElement(){return document.createElement("revelo-meter-card-editor")}static getStubConfig(e){return e?.entities&&(o4(e,"electric").length||Je(e).length)?{}:{demo:!0}}getCardSize(){return 9}demoFixture(){return y6("electric")}hasPower(){return!1}defaultDevice(e){return o4(e,"electric")[0]}extraCandidates(e){let t=this.deviceId?f6(e,this.deviceId):void 0;return t?G2(e,t):[]}afterResolve(e){let t=this._config?.panel??Je(e)[0];if(this.panel=t?go(e,t):void 0,!this.roles.cost_today){let r=this.eid("daily")??this.panel?.daily;r&&e.states[`${r}_cost`]&&(this.roles.cost_today=`${r}_cost`)}}isFound(){return!!(this.eid("usage_bill")||this.powerId()||this.eid("reading"))}extraWatched(){let e=this.panel;if(!e)return[];let t=[e.power,e.daily,e.volts1,e.volts2,e.freq,e.watts1,e.watts2,e.gridConsumption];for(let r of e.breakers)t.push(r.power);return t.filter(r=>!!r)}powerId(){return this.eid("power")??this.panel?.power}watts(e){if(!e)return;let t=this.h?.states[e];if(!t)return;let r=parseFloat(t.state);if(Number.isFinite(r))return t.attributes.unit_of_measurement==="kW"?r*1e3:r}val(e){if(!e)return;let t=parseFloat(this.h?.states[e]?.state??"");return Number.isFinite(t)?t:void 0}livePower(){return this.watts(this.powerId())}todayKwh(){return this.val(this.eid("daily")??this.panel?.daily)??this.usage?.days.at(-1)?.value}volts(){let e=this.val(this.panel?.volts1),t=this.val(this.panel?.volts2);return e!==void 0&&t!==void 0?e+t:e}liveDays(){let e=[...this.usage?.days??[]],t=this.val(this.eid("daily")??this.panel?.daily),r=e.findIndex(o=>o.day.toDateString()===new Date().toDateString());return t!==void 0&&r>=0&&this.usage?.source==="panel"&&(e[r]={...e[r],value:t}),e}register(){let e=this._config?.reading_offset??0,t=this.val(this.eid("reading"));if(t!==void 0)return t+e;let r=this._config?.meter_reading,o=this._config?.meter_reading_date,a=this.liveDays(),H=this.val(this.panel?.gridConsumption);return H!==void 0?S7(H,a,r,o,e):S7(this.usage?.register,a,r,o,e)}rate(){return this.num("rate")}money(e,t=2){if(e===void 0)return"\u2014";let r=this.h?.config.currency??"USD";try{return new Intl.NumberFormat(this.h?.locale?.language,{style:"currency",currency:r,maximumFractionDigits:t}).format(e)}catch{return`$${e.toFixed(t)}`}}willUpdate(e){super.willUpdate(e),this.maybeFetchStats()}async maybeFetchStats(){let e=this.h;if(!e)return;let t=y7(this._config?.meter_reading_date),r=Math.min(400,Math.max(this._config?.history_days??14,t?u6(t)+2:0,2)),o=this.deviceId?A6(e,this.deviceId):void 0,a=o?[l3(o,"electric_hourly_usage"),l3(o,"electric_interval_usage")]:[],H=o?l3(o,"electric_billed_usage"):void 0,n=this.panel?.daily,V=`${a.join()}|${n}|${r}`;if(V===this.statsKey&&Date.now()-this.statsAt<600*1e3)return;this.statsKey=V,this.statsAt=Date.now();let s=e.config.time_zone;try{if(a.length){let L=await j2(e,a,Z2(r),"day",["change","sum"]);if(V!==this.statsKey)return;let l=a.map(d=>L[d]??[]);if(l.some(d=>d.length)){let d=(b7(l[0])??0)+(b7(l[1])??0);this.usage={days:r4(l,r,s),register:d||void 0,source:"National Grid"},this.bills=void 0,this.requestUpdate();return}}if(H){let L=await j2(e,[H],Z2(399),"day",["change"]);if(V!==this.statsKey)return;let l=m6(L[H]??[],s);this.bills=l.length?l:void 0,this.requestUpdate()}if(n){let L=await j2(e,[n],Z2(r),"day",["change"]);if(V!==this.statsKey)return;this.usage={days:r4([L[n]??[]],r,s),source:"panel"},this.requestUpdate()}}catch(L){console.debug("[animated-appliances] statistics unavailable",L)}}isOn(){return(this.livePower()??0)>0}standardMeter(){return this.st("smart")==="off"||!!this.bills&&this.usage?.source!=="National Grid"}statusText(){let e=this.livePower(),t=this.todayKwh(),r=[];return e!==void 0&&r.push(e<0?`Exporting ${this.fmt(-e/1e3,2)} kW`:`Using ${this.fmt(e/1e3,2)} kW now`),t!==void 0&&r.push(`${this.fmt(t,1)} kWh today`),r.length?r.join(" \xB7 "):this.standardMeter()?v6(this.st("next_read")):this.usage?`Usage via ${this.usage.source}`:"Waiting for data"}stats(){let e=[],t=this.todayKwh(),r=this.rate(),o=this.num("cost_today");if(t!==void 0)e.push({key:"today",icon:K5,label:"Today",value:this.fmt(t,1),unit:"kWh",sub:o!==void 0?this.money(o):r!==void 0?`\u2248 ${this.money(t*r)}`:void 0,entity:this.eid("daily")??this.panel?.daily});else if(this.standardMeter()){let n=this.num("avg_daily")??(this.bills?.at(-1)?this.bills.at(-1).value/this.bills.at(-1).days:void 0);n!==void 0&&n>0&&e.push({key:"avg",icon:K5,label:"Average day",value:this.fmt(n,1),unit:"kWh",sub:r!==void 0?`\u2248 ${this.money(n*r)} \xB7 last bill`:"Last bill",entity:this.eid("avg_daily")})}let a=this.ent("bill_amount");if(a){let n=a.attributes.due_date?new Date(`${a.attributes.due_date}T12:00:00`):void 0;e.push({key:"bill",icon:o7,label:"Current bill",value:this.money(this.num("bill_amount"),0),sub:n?`${a.attributes.status==="PAID"?"Paid":"Due"} ${n.toLocaleDateString(void 0,{month:"short",day:"numeric"})}`:void 0,entity:a.entity_id})}this.ent("usage_bill")&&e.push({key:"last",icon:C7,label:"Last bill",value:this.fmt(this.num("usage_bill")),unit:"kWh",sub:this.ent("cost_bill")?this.money(this.num("cost_bill")):void 0,entity:this.eid("usage_bill")}),r!==void 0&&e.push({key:"rate",icon:t3,label:"Rate",value:`${this.fmt(r*100,1)}\xA2`,unit:"/kWh",entity:this.eid("rate")});let H=this.volts();return H!==void 0&&e.length<4&&e.push({key:"v",icon:c7,label:"Service",value:this.fmt(H,0),unit:"V",sub:this.panel?.freq?`${this.fmt(this.val(this.panel.freq),2)} Hz`:void 0}),e}lcdScreens(){let e=[],t=this.register();t!==void 0&&e.push({id:"01",main:k7(Math.floor(t),0),unit:"kWh"});let r=this.livePower();r!==void 0&&e.push({id:"02",main:k7(Math.abs(r)/1e3,3),unit:"kW"});let o=this.volts();o!==void 0&&e.push({id:"03",main:k7(o,1),unit:"V"});let a=this.val(this.panel?.freq);return a!==void 0&&e.push({id:"04",main:k7(a,2),unit:"Hz"}),e.length||e.push({id:"88",main:"888888",unit:""}),e}view(){let e=this.lcdScreens(),t=e[Math.floor(Date.now()/5e3)%e.length],r=this.deviceId?this.h?.devices?.[this.deviceId]?.serial_number:void 0;return{lcdMain:t.main,lcdId:t.id,lcdUnit:t.unit,reverse:(this.livePower()??0)<0,meterNumber:(r??"00000000").replace(/\D/g,"").slice(-8).padStart(8,"0"),formLine:"CL200 FORM 2S 240V 3W 60Hz TA=30 Kh 1.0 Kt 1",dark:this.dark}}renderStage(){return bo(this.view(),this.uid)}renderOverlay(){let e=this.livePower(),t=this.watts(this.panel?.watts1),r=this.watts(this.panel?.watts2),o=(t??0)+(r??0);return v`<div class="hero right" style="top:24%;max-width:34%">
      <div class="big">${e!==void 0?this.fmt(Math.abs(e)/1e3,2):"\u2014"}<span class="u">kW</span></div>
      <div class="cap">${e!==void 0&&e<0?"Exporting now":"Live demand"}</div>
      ${t!==void 0&&r!==void 0&&o>0?v`<div class="cap2">L1 ${this.fmt(t/1e3,2)} · L2 ${this.fmt(r/1e3,2)}</div>
            <div class="legs" style="width:120px" title="Leg balance">
              <div class="l" style="flex-grow:${t}"></div><div class="l l2" style="flex-grow:${r}"></div>
            </div>`:b}
    </div>`}wantsAnimation(){return Math.abs(this.livePower()??0)>.5}onFrame(e,t){let r=this._config?.kh??1,o=Math.abs(this.livePower()??0);for(this.wh+=o*e/3600;this.wh>=r;)this.wh-=r,this.pulseAt=t;let a=Math.max(0,1-(t-this.pulseAt)/110);it(this.renderRoot,this.wh/r,a)}updated(e){super.updated(e),it(this.renderRoot,this.wh/(this._config?.kh??1),0)}connectedCallback(){super.connectedCallback(),this.lcdTimer??=setInterval(()=>this._visible&&this.bump(),5e3)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.lcdTimer),this.lcdTimer=void 0}renderControls(){return v`${this.renderCircuits()}${this.renderHistory()}`}renderCircuits(){let e=this._config?.circuits??6,t=this.panel;if(!t||!e)return b;let r=t.breakers.map(H=>({b:H,w:this.watts(H.power)??0})).filter(H=>H.b.power).sort((H,n)=>Math.abs(n.w)-Math.abs(H.w)).slice(0,e);if(!r.length)return b;let o=Math.max(...r.map(H=>Math.abs(H.w)),1),a=this.volts();return v`<div>
      <div class="section-title">
        <span>Circuits now</span>
        <span class="aside">${t.name}${a!==void 0?` \xB7 ${this.fmt(a,0)} V`:""}</span>
      </div>
      <div class="circuits">
        ${r.map(({b:H,w:n})=>v`<div class="circuit" @click=${()=>this.moreInfo(H.power)} title=${H.name}>
            <span class="n">${H.name}${H.position?v`<small>#${H.position}${H.poles===2?`/${H.position+2}`:""}</small>`:b}</span>
            <div class="track"><i style="width:${(Math.abs(n)/o*100).toFixed(1)}%"></i></div>
            <span class="w">${Math.abs(n)>=1e3?`${this.fmt(n/1e3,2)} kW`:`${this.fmt(n)} W`}</span>
          </div>`)}
      </div>
    </div>`}renderHistory(){let e=this._config?.history_days??14;if(!e)return b;if(!this.usage?.days.length)return this.bills?p6(this.bills,"kWh"):b;let t=new Date().toDateString(),r=this.val(this.eid("daily")??this.panel?.daily),o=this.usage.days.slice(-e).map(a=>{let H=a.day.toDateString()===t,n=H&&r!==void 0?r:a.value;return{label:a.day.toLocaleDateString(void 0,{weekday:"narrow"}),value:n,highlight:H,partial:H,title:`${a.day.toLocaleDateString(void 0,{weekday:"short",month:"short",day:"numeric"})}: ${n.toFixed(1)} kWh`}});return v`<div>
      <div class="section-title"><span>Last ${e} days</span><span class="aside">kWh · ${this.usage.source}</span></div>
      ${V3(o,"kWh")}
    </div>`}};T7.styles=[_1,k1,t4,U`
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
    `];var Zo={w:2214,h:1652},_6=[460,340],at=.19,cL=160-1120*at,pL=325-1600*at,ko=612,y5=33,Oo=[990,1065,1140,1213],mL=[1e5,1e4,1e3,100],To=[!1,!0,!1,!0],Ro=(C,i)=>(To[i]?1:-1)*(C/mL[i]%10)*36,b0={half:{x:968,y:708},two:{x:1050,y:708}},d3=30,w2="Helvetica, Arial, sans-serif";function uL(C,i,e,t,r,o){let a=[];for(let n=0;n<10;n++){let V=((r?n:-n)*36-90)*(Math.PI/180),s=i+Math.cos(V)*(y5-9.5),L=e+Math.sin(V)*(y5-9.5);a.push(g`<text x=${s.toFixed(1)} y=${(L+4).toFixed(1)} font-size="11" text-anchor="middle" fill="#2a2d30" font-family=${w2}>${n}</text>`),a.push(g`<line x1=${(i+Math.cos(V)*(y5-3.5)).toFixed(1)} y1=${(e+Math.sin(V)*(y5-3.5)).toFixed(1)}
      x2=${(i+Math.cos(V)*y5).toFixed(1)} y2=${(e+Math.sin(V)*y5).toFixed(1)} stroke="#2a2d30" stroke-width="1.4" />`)}let H=t===void 0?0:Ro(t,C);return g`<g>
    <circle cx=${i} cy=${e} r=${y5} fill="none" stroke="#2a2d30" stroke-opacity="0.45" stroke-width="1.6" />
    ${a}
    <g class=${`hand-d${C}`} transform=${`rotate(${H.toFixed(2)} ${i} ${e})`}>
      <path d=${`M${i-4} ${e+7} L${i-1.2} ${e-y5+7} L${i+1.2} ${e-y5+7} L${i+4} ${e+7} Z`} fill="#111315" />
    </g>
    <circle cx=${i} cy=${e} r="6.5" fill="#111315" />
    <text x=${i} y=${e-y5-8} font-size="11.5" text-anchor="middle" fill="#2a2d30" font-family=${w2} letter-spacing="0.3">${o}</text>
  </g>`}function wo(C,i,e,t){let r=[];for(let o=0;o<20;o++){let a=(o*18-90)*(Math.PI/180),H=o%5===0;r.push(g`<line x1=${(C+Math.cos(a)*(d3-(H?9:5))).toFixed(1)} y1=${(i+Math.sin(a)*(d3-(H?9:5))).toFixed(1)}
      x2=${(C+Math.cos(a)*d3).toFixed(1)} y2=${(i+Math.sin(a)*d3).toFixed(1)} stroke="#2a2d30" stroke-width="1.3" />`)}return g`<g>
    <circle cx=${C} cy=${i} r=${d3} fill="none" stroke="#2a2d30" stroke-opacity="0.5" stroke-width="1.4" />
    ${r}
    <g class=${e} transform=${`rotate(0 ${C} ${i})`}>
      <path d=${`M${C-3.4} ${i+6} L${C} ${i-d3+6} L${C+3.4} ${i+6} Z`} fill="#111315" />
    </g>
    <circle cx=${C} cy=${i} r="5" fill="#111315" />
    <text x=${C} y=${i+d3+14} font-size="10" text-anchor="middle" fill="#2a2d30" font-family=${w2}>${t}</text>
  </g>`}function c3(C,i,e=15){return g`<g>
    <circle cx=${C} cy=${i} r=${e} fill="#2f3638" />
    <circle cx=${C-e*.25} cy=${i-e*.25} r=${e*.8} fill="#4a5457" />
    <path d=${`M${C-e*.55} ${i} H${C+e*.55} M${C} ${i-e*.55} V${i+e*.55}`} stroke="#1c2122" stroke-width=${e*.22} stroke-linecap="round" />
  </g>`}function $o(C,i){let e=t=>`url(#${i}-${t})`;return g`<g>
    <!-- service pipe and swivel nut -->
    <rect x=${C-42} y="-220" width="84" height="370" fill=${e("pipe")} />
    <rect x=${C-42} y="-40" width="84" height="10" fill="#000" opacity="0.25" />
    <path d=${`M${C-70} 150 H${C+70} L${C+80} 180 L${C+70} 210 H${C-70} L${C-80} 180 Z`} fill=${e("nut")} stroke="#4c5357" stroke-width="2" />
    <path d=${`M${C-28} 150 V210 M${C+28} 150 V210`} stroke="#ffffff" stroke-opacity="0.35" stroke-width="3" />
    <!-- threaded spud on top of the hub boss -->
    <rect x=${C-54} y="210" width="108" height="36" fill=${e("nut")} />
    ${[0,1,2].map(t=>g`<rect x=${C-54} y=${216+t*9} width="108" height="3" fill="#000" opacity="0.18" />`)}
    <!-- hub boss, cast as part of the top cover's side lobe -->
    <path d=${`M${C-88} 252 H${C+88} V320 H${C-88} Z`} fill=${e("paintH")} />
    <ellipse cx=${C} cy="252" rx="88" ry="11" fill="#86939a" />
    <ellipse cx=${C} cy="250" rx="56" ry="7" fill="#000" opacity="0.2" />
  </g>`}function Po(C,i){let e=s=>`${i}-${s}`,t=s=>`url(#${e(s)})`,r=C.cubicFeet,o=["1,000,000","100,000","10,000","1,000"],a=`M780 800 Q728 800 718 852 C700 950 690 1150 692 1300 C694 1450 722 1562 832 1594
    H1410 C1522 1562 1548 1450 1550 1300 C1552 1150 1542 950 1524 852 Q1512 800 1462 800 Z`,H=`M770 788 Q714 788 704 846 C684 950 674 1150 676 1302 C678 1462 708 1578 828 1610
    H1414 C1536 1578 1564 1462 1566 1302 C1568 1150 1558 950 1538 846 Q1526 788 1472 788 Z`,n="M776 490 V372 Q776 296 852 296 H1414 Q1490 296 1490 372 V490 Z",V=g`
    <ellipse cx="1120" cy="1618" rx="560" ry="40" fill=${t("shadow")} />
    ${$o(848,i)} ${$o(1392,i)}

    <!-- top cover: three rounded lobes split by two shallow grooves -->
    <path d=${n} fill=${t("paintH")} />
    <path d=${n} fill=${t("paintV")} />
    <path d=${n} fill=${t("lobes")} />
    <path d="M938 316 Q946 306 954 316 V488 H938 Z" fill="#000" opacity="0.22" />
    <path d="M1284 316 Q1292 306 1300 316 V488 H1284 Z" fill="#000" opacity="0.22" />
    <path d="M956 318 V486 M1302 318 V486" stroke="#fff" stroke-opacity="0.18" stroke-width="4" />
    <path d="M820 308 Q846 298 900 300 M990 300 H1250 M1338 300 Q1390 298 1440 308" stroke="#fff" stroke-opacity="0.4" stroke-width="5" stroke-linecap="round" />

    <!-- flange where the top cover bolts to the case -->
    <rect x="742" y="470" width="756" height="36" rx="8" fill=${t("paintH")} />
    <path d="M748 474 H1492" stroke="#fff" stroke-opacity="0.25" stroke-width="3" />
    <path d="M748 504 H1492" stroke="#000" stroke-opacity="0.3" stroke-width="3" />
    ${c3(975,462,12)} ${c3(1278,462,12)}

    <!-- waist holding the index -->
    <path d="M772 506 H1478 V800 H772 Z" fill=${t("paintH")} />
    <path d="M772 506 H1478 V800 H772 Z" fill="#000" opacity="0.08" />
    <path d="M820 540 H886 V760 H820 Q808 650 820 540 Z" fill="#000" opacity="0.12" />
    <path d="M1314 540 H1380 Q1392 650 1380 760 H1314 Z" fill="#000" opacity="0.12" />

    <!-- case lip and front cover -->
    <path d=${H} fill="#3b4447" />
    <path d=${a} fill=${t("paintH")} />
    <path d=${a} fill=${t("paintV")} />
    <path d=${a} fill=${t("gloss")} />
    ${[[930,802],[1310,802],[722,1016],[1517,1016],[702,1380],[1532,1380],[936,1556],[1302,1556]].map(([s,L])=>c3(s,L))}

    <!-- raised badge with the nameplate -->
    <rect x="815" y="885" width="312" height="338" rx="26" fill="#fff" opacity="0.06" />
    <rect x="815" y="885" width="312" height="338" rx="26" fill="none" stroke="#000" stroke-opacity="0.25" stroke-width="3" />
    <path d="M840 888 H1100" stroke="#fff" stroke-opacity="0.2" stroke-width="3" />
    <circle cx="848" cy="1128" r="5" fill="#1d2224" /><circle cx="1100" cy="1128" r="5" fill="#1d2224" />
    <g>
      <rect x="830" y="904" width="286" height="146" rx="10" fill="#c4cac9" />
      <path d="M840 904 H1106 Q1116 904 1116 914 V986 H830 V914 Q830 904 840 904 Z" fill="#203f8c" />
      <text x="846" y="944" font-family=${w2} font-weight="800" font-size="30" fill="#f2f5fa">AC-250</text>
      <text x="972" y="944" font-family=${w2} font-weight="800" font-size="25" fill="#f2f5fa">MAOP 5 PSI</text>
      <text x="972" y="964" font-family=${w2} font-weight="700" font-size="11" fill="#dfe6f2">250 C.F.H. @ 1/2" DIFF.</text>
      <text x="972" y="980" font-family=${w2} font-weight="700" font-size="11" fill="#dfe6f2">ANSI CLASS 250</text>
      <text x="846" y="976" font-family=${w2} font-weight="700" font-size="13" fill="#dfe6f2">American Meter</text>
      <circle cx="846" cy="1002" r="6" fill="#8d9493" /><circle cx="1100" cy="1002" r="6" fill="#8d9493" />
      <text x="973" y="1036" text-anchor="middle" font-family=${w2} font-weight="700" font-size="34" letter-spacing="3"
        fill="#aab1b0" stroke="#7f8786" stroke-width="0.8">${C.serial}</text>
    </g>

    <!-- index: chrome frame, dial face and clear cover -->
    ${C.ert?g`<g>
          <rect x="866" y="494" width="468" height="300" rx="26" fill="#40474c" />
          <rect x="866" y="494" width="468" height="300" rx="26" fill="none" stroke="#5f686e" stroke-width="3" />
          <rect x="1010" y="772" width="180" height="18" rx="3" fill="#eceeed" />
          <text x="1018" y="786" font-family=${w2} font-weight="800" font-size="13" fill="#1d2023">ERT</text>
          <g fill="#1d2023">${Array.from({length:26},(s,L)=>g`<rect x=${1052+L*5} y="775" width=${L%3?2:3} height="12" />`)}</g>
        </g>`:null}
    <rect x="885" y="510" width="430" height="262" rx="16" fill=${t("chrome")} />
    <rect x="885" y="510" width="430" height="262" rx="16" fill="none" stroke="#6e7472" stroke-width="2" />
    <rect x="905" y="530" width="395" height="222" rx="6" fill="#e3e8e7" />
    <text x="924" y="552" font-family=${w2} font-size="10" fill="#555b5a">8424</text>
    <text x="1288" y="552" text-anchor="end" font-family=${w2} font-size="10" fill="#555b5a">CU FT PER REV</text>
    ${Oo.map((s,L)=>uL(L,s,ko,r,To[L],o[L]))}
    ${wo(b0.half.x,b0.half.y,"hand-half","\xBD CU FT")}
    ${wo(b0.two.x,b0.two.y,"hand-two","2 CU FT")}
    <text x="1182" y="702" text-anchor="middle" font-family=${w2} font-size="27" fill="#3a3f42">CUBIC</text>
    <text x="1182" y="731" text-anchor="middle" font-family=${w2} font-size="27" fill="#3a3f42">FEET</text>
    ${c3(927,690,8)} ${c3(1285,690,8)}
    <rect x="905" y="530" width="395" height="222" rx="6" fill=${t("glass")} />
    <rect x="890" y="514" width="420" height="254" rx="14" fill="none" stroke="#ffffff" stroke-opacity="0.55" stroke-width="3" />

    <!-- tamper seals -->
    <circle cx="845" cy="695" r="23" fill="#b3261e" /><circle cx="838" cy="688" r="9" fill="#ff8a80" opacity="0.55" />
    <circle cx="1355" cy="576" r="23" fill="#b3261e" /><circle cx="1348" cy="569" r="9" fill="#ff8a80" opacity="0.55" />
    ${c3(845,585,10)} ${c3(1355,690,10)}
  `;return v`<svg viewBox=${C.trace?`0 0 ${Zo.w} ${Zo.h}`:`0 0 ${_6[0]} ${_6[1]}`}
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
        <stop offset="0" stop-color="#000" stop-opacity=${C.dark?.6:.3} />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
    </defs>
    ${C.trace?V:g`<g transform=${`translate(${cL} ${pL}) scale(${at})`}>${V}</g>`}
  </svg>`}function Ht(C,i,e=1){for(let t=0;t<4;t++){let r=C.querySelector(`.hand-d${t}`);r&&(r.setAttribute("transform",`rotate(${Ro(i,t).toFixed(2)} ${Oo[t]} ${ko})`),r.setAttribute("opacity",e.toFixed(3)))}}function nt(C,i,e){C.querySelector(".hand-half")?.setAttribute("transform",`rotate(${i.toFixed(2)} ${b0.half.x} ${b0.half.y})`),C.querySelector(".hand-two")?.setAttribute("transform",`rotate(${e.toFixed(2)} ${b0.two.x} ${b0.two.y})`)}var hL=6e4,a4=280,p3=["national_grid_us"],H4=["vicare"],Fo=()=>!1,AL=29.3071,Bo=35.3147,R7=class extends v1{constructor(){super(...arguments);this.primaryRole="usage_bill";this.viewBox=_6;this.defaultName="Gas Meter";this.roleSpecs={usage_bill:{domains:["sensor"],keys:["energy_usage"],platforms:p3},cost_bill:{domains:["sensor"],keys:["energy_cost"],platforms:p3},rate:{domains:["sensor"],keys:["cost_per_unit"],platforms:p3},avg_daily:{domains:["sensor"],keys:["last_bill_avg_daily_usage"],platforms:p3},smart:{domains:["binary_sensor"],keys:["has_smart_meter"],platforms:p3},bill_amount:{domains:["sensor"],keys:["current_bill_amount"],platforms:p3},next_read:{domains:["sensor"],keys:["next_reading_date"],platforms:p3},reading:{domains:["sensor"],filter:Fo},flow:{domains:["sensor"],filter:Fo},burner:{domains:["binary_sensor"],keys:["burner"],platforms:H4},modulation:{domains:["sensor"],keys:["burner_modulation"],platforms:H4},dhw_charging:{domains:["binary_sensor"],keys:["domestic_hot_water_charging"],platforms:H4},gas_total_today:{domains:["sensor"],keys:["gas_consumption_total_today"],platforms:H4},gas_heating_today:{domains:["sensor"],keys:["gas_summary_consumption_heating_currentday","gas_consumption_heating_today"],platforms:H4},gas_dhw_today:{domains:["sensor"],keys:["hotwater_gas_summary_consumption_heating_currentday","hotwater_gas_consumption_today"],platforms:H4}};this.statsKey="";this.statsAt=0;this.halfDeg=0;this.twoDeg=0;this.baseAt=0;this.replayDue=!1;this.replayedOnce=!1;this.replayLabel=""}static getConfigElement(){return document.createElement("ac250-gas-meter-card-editor")}static getStubConfig(e){return e?.entities&&(o4(e,"gas").length||Eo(e).length)?{}:{demo:!0}}getCardSize(){return 8}demoFixture(){return y6("gas")}hasPower(){return!1}defaultDevice(e){return o4(e,"gas")[0]}extraCandidates(e){let t=[],r=this.deviceId?f6(e,this.deviceId):void 0;r&&t.push(...G2(e,r));let o=this._config?.boiler??Eo(e)[0];return o&&o!==this.deviceId&&t.push(...G2(e,o)),t}isFound(){return!!(this.eid("usage_bill")||this.eid("reading")||this.eid("burner")||this.todayEntities().length||this.days)}extraWatched(){return this._config?.burners??[]}factor(){return this._config?.therm_factor??1.037}toTherms(e,t){let r=String(t??"").toLowerCase();return r.includes("kwh")?e/AL:r.includes("m\xB3")||r.includes("m3")?e*Bo/100*this.factor():r.includes("ccf")?e*this.factor():r.includes("ft")?e/100*this.factor():e}todayEntities(){let e=this.ent("gas_total_today");return e?[e]:[this.ent("gas_heating_today"),this.ent("gas_dhw_today")].filter(t=>!!t)}boilerToday(){let e=this.todayEntities().filter(o=>Number.isFinite(parseFloat(o.state)));if(!e.length)return;let t=String(e[0].attributes.unit_of_measurement??"m\xB3"),r=e.reduce((o,a)=>o+parseFloat(a.state),0);return{therms:e.reduce((o,a)=>o+this.toTherms(parseFloat(a.state),a.attributes.unit_of_measurement),0),native:r,unit:t}}cubicFeet(){let e=this.ent("reading"),t=this._config?.reading_offset??0;if(e){let n=parseFloat(e.state);return Number.isFinite(n)?(this.toTherms(n,e.attributes.unit_of_measurement)/this.factor()+t)*100:void 0}let r=this.liveDays(),o=r.map(n=>({day:n.day,value:n.value/this.factor()})),a;if(this.ngTherms!==void 0){let n=r.filter(V=>this.ngLastDay&&V.day>this.ngLastDay&&V.source==="vicare").reduce((V,s)=>V+s.value,0);a=(this.ngTherms+n)/this.factor()}let H=S7(a,o,this._config?.meter_reading,this._config?.meter_reading_date,t);return H===void 0?void 0:H*100}burning(){let e=this.h;return e?(this._config?.burners??[]).map(t=>e.states[t]).filter(t=>{if(!t)return!1;let r=t.entity_id.split(".")[0];return r==="climate"?["heating","preheating"].includes(String(t.attributes.hvac_action)):r==="water_heater"?/heat/.test(String(t.attributes.current_operation??t.state)):t.state==="on"||t.state==="heating"}):[]}flow(){let e=this.ent("flow");if(e){let r=parseFloat(e.state);if(Number.isFinite(r)){let o=String(e.attributes.unit_of_measurement??"").toLowerCase();return{cfh:o.includes("m\xB3")||o.includes("m3")?r*Bo:r,source:"sensor"}}}if(this.ent("burner")){let r=this.isTrue("burner"),o=this.num("modulation"),a=(this._config?.boiler_input??12e4)/(this.factor()*1e3);return{cfh:r?a*(o!==void 0?Math.max(o,8)/100:.6):0,source:"boiler",modulation:r?o:0}}if(this._config?.burners?.length)return{cfh:this.burning().length*(this._config.burner_cfh??60),source:"burner"};let t=this.lastCompleteDay()?.value??this.averageDay();return t?{cfh:t/this.factor()*100/24,source:"average"}:{cfh:0,source:"none"}}lastCompleteDay(){let e=new Date().toDateString();return(this.days??[]).filter(t=>(t.source==="ng"||t.source==="vicare")&&t.day.toDateString()!==e).at(-1)}standardMeter(){return this.st("smart")==="off"||!!this.bills&&!this.days?.some(e=>e.source==="ng")}averageDay(){let e=this.num("avg_daily");if(e!==void 0&&e>0)return this.toTherms(e,this.attr("avg_daily","unit_of_measurement"));let t=this.bills?.at(-1);return t&&t.days?t.value/t.days:void 0}money(e){if(e===void 0)return"\u2014";try{return new Intl.NumberFormat(this.h?.locale?.language,{style:"currency",currency:this.h?.config.currency??"USD"}).format(e)}catch{return`$${e.toFixed(2)}`}}willUpdate(e){super.willUpdate(e),this.maybeFetch()}async maybeFetch(){let e=this.h;if(!e)return;let t=this.deviceId?A6(e,this.deviceId):void 0,r=t?[l3(t,"gas_hourly_usage"),l3(t,"gas_billed_usage")]:[],o=this.todayEntities().map(V=>V.entity_id);if(!r.length&&!o.length)return;let a=y7(this._config?.meter_reading_date),H=Math.min(400,Math.max(this._config?.history_days??14,a?u6(a)+2:0,3,this.st("smart")==="off"?70:0)),n=`${r.join()}|${o.join()}|${H}`;if(!(n===this.statsKey&&Date.now()-this.statsAt<900*1e3)){this.statsKey=n,this.statsAt=Date.now();try{let V=await j2(e,[...r,...o],Z2(H),"day",["change","sum"]);if(n!==this.statsKey)return;let s=e.config.time_zone,L=r.length?V[r[0]]??[]:[],l=L.length?L:r.length?V[r[1]]??[]:[],d=L.length?"ng":"bill";if(!L.length&&r.length){let x=await j2(e,[r[1]],Z2(399),"day",["change"]);if(n!==this.statsKey)return;let A=m6(x[r[1]]??[],s);this.bills=A.length?A:void 0}else this.bills=void 0;let p=r4([l],H,s),c=new Set(l.map(x=>x0(x.start,s).toDateString())),m=o.map(x=>{let A=e.states[x]?.attributes.unit_of_measurement;return r4([V[x]??[]],H,s).map(h=>({day:h.day,value:this.toTherms(h.value,A)}))}),f=new Set(o.flatMap(x=>(V[x]??[]).map(A=>x0(A.start,s).toDateString())));this.days=p.map((x,A)=>{let h=x.day.toDateString();return c.has(h)?{day:x.day,value:x.value,source:d}:f.has(h)?{day:x.day,value:m.reduce((y,_)=>y+_[A].value,0),source:"vicare"}:{day:x.day,value:0,source:"none"}}),this.ngTherms=b7(l);let u=l.at(-1);this.ngLastDay=u?x0(u.start,s):void 0,this.requestUpdate()}catch(V){console.debug("[animated-appliances] gas statistics unavailable",V)}}}liveDays(){let e=[...this.days??[]],t=this.boilerToday(),r=new Date().toDateString(),o=e.findIndex(a=>a.day.toDateString()===r);return t&&o>=0&&e[o].source!=="ng"&&(e[o]={...e[o],value:t.therms,source:"vicare"}),e}isOn(){let e=this.flow();return e.cfh>0&&e.source!=="average"}statusText(){let e=this.flow();if(e.source==="boiler")return e.cfh?`${this.isTrue("dhw_charging")?"Heating water":"Heating"} \xB7 burner ${e.modulation!==void 0?`${this.fmt(e.modulation)}%`:"on"}`:"Boiler idle";if(e.source==="burner"||e.source==="sensor")return e.cfh>0?`Gas flowing \xB7 ~${this.fmt(e.cfh)} ft\xB3/h`:"No burners running";let t=this.lastCompleteDay();return t?`${this.fmt(t.value,1)} thm on ${t.day.toLocaleDateString(void 0,{weekday:"long"})}`:this.standardMeter()?v6(this.st("next_read")):this.ent("usage_bill")?"Billing data from National Grid":"Waiting for data"}stats(){let e=[],t=this.num("rate"),r=this.boilerToday();if(r){let a=/kwh/i.test(r.unit)?"kWh":"m\xB3";e.push({key:"today",icon:j5,label:"Today",value:this.fmt(r.therms,2),unit:"thm",sub:`${this.fmt(r.native,1)} ${a}${t!==void 0?` \xB7 \u2248 ${this.money(r.therms*t)}`:""}`,entity:this.todayEntities()[0]?.entity_id})}else{let a=this.lastCompleteDay(),H=a?void 0:this.averageDay();a?e.push({key:"day",icon:j5,label:a.day.toLocaleDateString(void 0,{weekday:"short"}),value:this.fmt(a.value,1),unit:"thm",sub:t!==void 0?`\u2248 ${this.money(a.value*t)}`:void 0}):H!==void 0&&e.push({key:"day",icon:j5,label:"Average day",value:this.fmt(H,1),unit:"thm",sub:t!==void 0?`\u2248 ${this.money(H*t)} \xB7 last bill`:"Last bill",entity:this.eid("avg_daily")})}this.ent("usage_bill")&&e.push({key:"bill",icon:C7,label:"Last bill",value:this.fmt(this.num("usage_bill")),unit:"thm",sub:this.ent("cost_bill")?this.money(this.num("cost_bill")):void 0,entity:this.eid("usage_bill")}),t!==void 0&&e.push({key:"rate",icon:o7,label:"Rate",value:this.money(t),unit:"/thm",entity:this.eid("rate")});let o=this.cubicFeet();return o!==void 0&&e.push({key:"reg",icon:ue,label:"Register",value:String(Math.floor(o/100)).padStart(4,"0"),unit:"CCF",sub:this._config?.meter_reading?"Calibrated to your meter":"Set your reading to match"}),e}view(){let e=this.deviceId?this.h?.devices?.[this.deviceId]?.serial_number:void 0;return{cubicFeet:this.cubicFeet(),ert:this._config?.ert??!1,serial:(e??"00000000").replace(/\s/g,"").slice(-8),dark:this.dark}}renderStage(){return Po(this.view(),this.uid)}renderOverlay(){let e=this.replay;return v`${this.renderHero()}
      <div class="replay-note ${e?"on":""}" aria-hidden="true">${this.replayLabel?`Dials replaying ${this.replayLabel}`:b}</div>`}renderHero(){let e=this.flow(),t=e.source!=="average"&&e.source!=="none",r=this.boilerToday();return e.source==="boiler"?v`<div class="hero right" style="top:24%;max-width:36%">
        ${e.cfh>0?v`<div class="big"><span class="flame"></span>${e.modulation!==void 0?v`${this.fmt(e.modulation)}<span class="u">%</span>`:"On"}</div>
              <div class="cap">${this.isTrue("dhw_charging")?"Burner \xB7 hot water":"Burner firing"}</div>
              <div class="cap2">≈ ${this.fmt(e.cfh)} ft³/h</div>`:r?v`<div class="big">${this.fmt(r.therms,2)}<span class="u">thm</span></div>
                <div class="cap">Today · burner idle</div>
                <div class="cap2">${this.fmt(r.native,1)} ${/kwh/i.test(r.unit)?"kWh":"m\xB3"} measured by the boiler</div>`:this.restingReadout("burner idle")}
      </div>`:v`<div class="hero right" style="top:26%;max-width:36%">
      ${t?v`<div class="big">${e.cfh>0?v`<span class="flame"></span>`:b}${this.fmt(e.cfh)}<span class="u">ft³/h</span></div>
            <div class="cap">${e.cfh>0?"Gas flowing":"Burners idle"}</div>
            ${this.burning().length?v`<div class="cap2">${this.burning().map(o=>o.attributes.friendly_name??o.entity_id).join(", ")}</div>`:b}`:this.restingReadout()}
    </div>`}restingReadout(e){let t=this.lastCompleteDay(),r=t?void 0:this.averageDay(),o=t?.value??r;if(o===void 0)return v`<div class="big">—</div><div class="cap">${e?`No data \xB7 ${e}`:"Waiting for data"}</div>`;let a=t?t.day.toLocaleDateString(void 0,{weekday:"long"}):"Average day",H=o/this.factor()*100/24;return v`<div class="big">${this.fmt(o,1)}<span class="u">thm</span></div>
      <div class="cap">${e?`${a} \xB7 ${e}`:a}</div>
      <div class="cap2">${t?"":"Last bill \xB7 "}≈ ${this.fmt(H)} ft³/h average</div>`}connectedCallback(){super.connectedCallback(),this.replayTimer=setInterval(()=>{this._visible&&this.animationsEnabled&&this.dialMode()==="replay"&&!this.replay&&(this.replayDue=!0,this.bump())},hL)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.replayTimer)}dialMode(){return this._config?.dial_animation==="live"?"live":"replay"}replayAmount(){let e=new Date().toDateString(),t=this.boilerToday()?.therms??this.liveDays().find(H=>H.day.toDateString()===e)?.value,r=H=>H/this.factor()*100;if(t!==void 0&&r(t)>=3)return{cf:r(t),label:"today"};let o=this.lastCompleteDay();if(o&&r(o.value)>=3)return{cf:r(o.value),label:o.day.toLocaleDateString(void 0,{weekday:"long"})};let a=o?void 0:this.averageDay();if(a!==void 0&&r(a)>=3)return{cf:r(a),label:"an average day"}}target(e){let t=this.cubicFeet();if(t===void 0)return;t!==this.base&&(this.base=t,this.baseAt=e);let r=this.flow(),o=r.source==="boiler"||r.source==="sensor"||r.source==="burner";return t+(o?r.cfh*Math.max(0,e-this.baseAt)/36e5:0)}advance(e,t){let r=this.target(e);if(r===void 0)return;if(this.shown===void 0){this.shown=r;return}let o=r-this.shown;Math.abs(o)>50?(this.shown=r,this.replay&&(this.replay.from+=o)):o>0&&(this.shown+=o*(1-Math.exp(-t*1.5)))}startReplay(e,t){let r=this.replayAmount();if(this.shown===void 0||!r)return;let o=Math.min(9e3,Math.max(4500,3500+r.cf/1e3*7e3));this.replay={t0:e,from:this.shown-r.cf,dur:o,fade:t},this.replayLabel=`${r.label}\u2019s ${this.fmt(r.cf/100,1)} CCF`.replace(/ /g,"\xA0"),this.bump()}dialFrame(e){let t=this.shown;if(t===void 0)return;let r=this.replay;if(!r)return{cf:t,alpha:1};let o=e-r.t0;if(r.fade){if(o<a4)return{cf:t,alpha:1-o/a4};if(o-=a4,o<a4)return{cf:r.from,alpha:o/a4};o-=a4}if(o>=r.dur)return this.replay=void 0,this.bump(),{cf:t,alpha:1};let a=.5-.5*Math.cos(Math.PI*o/r.dur);return{cf:r.from+(t-r.from)*a,alpha:1}}wantsAnimation(){return this.flow().cfh>0||this.replay||this.replayDue?!0:this.shown!==void 0&&this.base!==void 0&&this.base-this.shown>.05}onFrame(e,t){let r=this.flow().cfh/3600;this.halfDeg=(this.halfDeg+r/.5*360*e)%360,this.twoDeg=(this.twoDeg+r/2*360*e)%360,nt(this.renderRoot,this.halfDeg,this.twoDeg),this.advance(t,e),this.replayDue&&(this.replayDue=!1,this.startReplay(t,!0));let o=this.dialFrame(t);o&&Ht(this.renderRoot,o.cf,o.alpha)}updated(e){let t=performance.now();this.advance(t,0),!this.replayedOnce&&this.shown!==void 0&&this._visible&&this.animationsEnabled&&this.dialMode()==="replay"&&(this.replayedOnce=!0,this.startReplay(t,!1)),super.updated(e),nt(this.renderRoot,this.halfDeg,this.twoDeg);let r=this.animationsEnabled?this.dialFrame(t):void 0;r&&Ht(this.renderRoot,r.cf,r.alpha)}renderControls(){let e=this._config?.history_days??14;if(!e)return b;if(this.bills&&this.standardMeter())return p6(this.bills,"thm");let t=this.liveDays().slice(-e);if(!t.some(V=>V.source!=="none"))return b;let r=new Date().toDateString(),o=t.some(V=>V.source==="vicare"),a=t.some(V=>V.source==="ng"),H=t.map(V=>({label:V.day.toLocaleDateString(void 0,{weekday:"narrow"}),value:V.value,partial:V.source!=="ng",highlight:V.day.toDateString()===r,title:V.source==="none"?`${V.day.toLocaleDateString(void 0,{month:"short",day:"numeric"})}: not reported yet`:`${V.day.toLocaleDateString(void 0,{weekday:"short",month:"short",day:"numeric"})}: ${V.value.toFixed(2)} thm${V.source==="vicare"?" (boiler)":V.source==="bill"?" (the bill, spread over its days)":""}`}));return v`<div>
      <div class="section-title"><span>Last ${e} days</span><span class="aside">${a&&o?"therms \xB7 lighter = boiler":a?"therms \xB7 ~1 day behind":"therms \xB7 boiler"}</span></div>
      ${V3(H,"thm",2)}
    </div>`}};R7.styles=[_1,k1,t4,U`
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
    `];function Eo(C){let i=new Set;for(let e of Object.values(C.entities??{}))e.platform==="vicare"&&e.device_id&&(e.translation_key==="burner"||/gas_consumption/.test(e.translation_key??""))&&i.add(e.device_id);return[...i]}var Do={w:1920,h:1280},Vt={x:85,y:75.5,w:1749.5},U1=[600,396],o5=300,y0=30,n4=570,i0=26,V4=335.6,S0={x:33.6,y:29.1,w:532.8,h:300.3},st=S0.y+S0.h/2,zo={55:1224.3,65:1444.3},m3="'Samsung Sharp Sans', 'SamsungOne', 'Helvetica Neue', Helvetica, Arial, sans-serif",fL=[[.22,.62,.55,.62,"a","b1"],[.62,.32,.5,.58,"b","b2"],[.82,.78,.42,.5,"c","b3"],[.42,.18,.36,.4,"d","b4"],[.6,.72,.3,.36,"e","b5"]];function Io(C){let{x:i,y:e,w:t,h:r}=S0;return fL.map(([o,a,H,n,V,s])=>g`<ellipse class=${`blob ${s}`} cx=${i+t*o} cy=${e+r*a} rx=${t*H} ry=${r*n}
      fill=${`url(#${C}-${V})`} style="mix-blend-mode:screen" />`)}function vL(C){let{x:i,y:e,w:t,h:r}=S0;return g`<g class="aurora">
    <rect x=${i} y=${e} width=${t} height=${r} fill="#06121f" />
    ${Io(C)}
    <path class="ribbon" d=${`M${i-20} ${e+r*.78} C${i+t*.25} ${e+r*.45} ${i+t*.55} ${e+r*1} ${i+t+20} ${e+r*.42}`}
      fill="none" stroke="#e8fbff" stroke-opacity="0.55" stroke-width="1.4" />
    <path class="ribbon r2" d=${`M${i-20} ${e+r*.66} C${i+t*.3} ${e+r*.35} ${i+t*.6} ${e+r*.92} ${i+t+20} ${e+r*.3}`}
      fill="none" stroke="#bff6ff" stroke-opacity="0.35" stroke-width="0.9" />
  </g>`}function xL(C,i){let e=o=>`url(#${i}-${o})`,t=C.on?C.dark?.62:.3:0,r=C.scene.kind==="app"?g`<rect width=${U1[0]} height=${U1[1]} fill=${e("wall")} />`:g`<g transform=${`translate(${o5} ${st}) scale(1.14 1.24) translate(${-o5} ${-st})`}>${Io(i)}</g>`;return g`<g mask=${e("fade-x")}><g mask=${e("fade-y")}>
    <g class="wall-glow" opacity=${t} style="transition: opacity 1.2s ease">${r}</g>
  </g></g>`}function gL(C,i){let{x:e,y:t,w:r,h:o}=S0;return g`<g>
    <rect x=${e} y=${t} width=${r} height=${o} fill=${`url(#${i}-appbg)`} />
    <rect x=${e} y=${t} width=${r} height=${o} fill=${`url(#${i}-vignette)`} />
    ${C.image?g`<image href=${C.image} x=${e+r/2-70} y=${t+o/2-52} width="140" height="80" preserveAspectRatio="xMidYMid meet" />`:g`<text x=${e+r/2} y=${t+o/2+4} text-anchor="middle" font-family=${m3} font-weight="800" font-size="40"
          letter-spacing="1" fill=${C.accent}>${C.title??""}</text>`}
    ${C.subtitle?g`<text x=${e+r/2} y=${t+o/2+34} text-anchor="middle" font-family=${m3} font-size="13" fill="#fff" fill-opacity="0.75">${C.subtitle}</text>`:null}
  </g>`}function bL(C){if(C.kind!=="live"||!C.title)return null;let{x:i,y:e,h:t}=S0;return g`<g>
    <rect x=${i+24} y=${e+t-58} width=${Math.min(320,16+C.title.length*9.5)} height="38" rx="6" fill="#000" fill-opacity="0.55" />
    <text x=${i+38} y=${e+t-34} font-family=${m3} font-weight="700" font-size="15" fill="#fff">${C.title}</text>
    ${C.subtitle?g`<text x=${i+38} y=${e+t-22} font-family=${m3} font-size="9" fill="#fff" fill-opacity="0.75">${C.subtitle}</text>`:null}
  </g>`}function yL(C){if(!C.showVolume||C.volume===void 0)return null;let{x:i,y:e,w:t,h:r}=S0,o=Math.round(C.volume*100),a=150,H=i+t/2-110,n=e+r-46;return g`<g class="osd">
    <rect x=${H} y=${n} width="220" height="28" rx="14" fill="#16181c" fill-opacity="0.86" />
    <path d=${`M${H+14} ${n+11} h4 l5 -4 v14 l-5 -4 h-4 z`} fill="#fff" />
    ${C.muted?g`<path d=${`M${H+27} ${n+10} l7 8 m0 -8 l-7 8`} stroke="#fff" stroke-width="1.6" />`:g`<path d=${`M${H+27} ${n+10} q3 4 0 8`} fill="none" stroke="#fff" stroke-width="1.4" />`}
    <rect x=${H+42} y=${n+12.5} width=${a} height="3" rx="1.5" fill="#fff" fill-opacity="0.25" />
    <rect x=${H+42} y=${n+12.5} width=${a*o/100} height="3" rx="1.5" fill="#fff" />
    <text x=${H+204} y=${n+18} text-anchor="end" font-family=${m3} font-size="11" font-weight="700" fill="#fff">${C.muted?"0":o}</text>
  </g>`}function SL(C,i){let e=o=>`url(#${i}-${o})`,t="M-75.3 12 H75.3 V17 L81.1 33.2 Q81.6 34.8 80 34.8 H-80 Q-81.6 34.8 -81.1 33.2 L-75.3 17 Z",r="M-75.2 0 H75.2 V12.7 L48 15.6 H-48 L-75.2 12.7 Z";return g`<g transform=${`translate(${o5} ${V4}) scale(${C})`}>
    <ellipse cx="0" cy="39.2" rx="100" ry="4.4" fill=${e("shadow")} />
    <path d=${t} fill=${e("foot")} />
    <path d=${t} fill=${e("foot-sheen")} />
    <path d=${t} fill=${e("foot-shade")} />
    <path d="M-81.6 35.1 H81.6 C81.6 37.6 79.8 38.7 76 38.7 H-76 C-79.8 38.7 -81.6 37.6 -81.6 35.1 Z" fill=${e("lip")} />
    <path d="M-80.4 35.1 H80.4" stroke="#97969a" stroke-width="0.55" />
    <path d=${r} fill=${e("ribs")} />
    <path d=${r} fill=${e("neck-shade")} />
    <path d="M-75.2 12.7 L-48 15.6 H48 L75.2 12.7" fill="none" stroke="#000" stroke-opacity="0.55" stroke-width="0.6" />
    <!-- sensor housing just under the bottom edge -->
    <rect x="-19.8" y="-0.3" width="39.6" height="1.5" rx="0.7" fill="#0a0a0c" />
    <rect x="-6.5" y="0.15" width="13" height="0.6" rx="0.3" fill="#5a5c61" opacity="0.75" />
  </g>`}function _L(C,i){let e=4.06*C,t=i0-4.85*C;return g`<g>
    <rect x=${o5-2.98*C} y=${t} width=${5.96*C} height=${i0-t+.4} fill="#121315" />
    <circle cx=${o5} cy=${t} r=${e} fill=${`url(#${i}-cam)`} stroke="#3b3d42" stroke-width=${.22*C} />
    <circle cx=${o5} cy=${t-.2*C} r=${2.45*C} fill="#17181b" stroke="#4a4d53" stroke-width=${.3*C} />
    <circle cx=${o5} cy=${t-.2*C} r=${1.5*C} fill="#0b0b0d" />
    <circle cx=${o5} cy=${t-.2*C} r=${.95*C} fill=${`url(#${i}-lens)`} />
    <circle cx=${o5-.32*C} cy=${t-.55*C} r=${.26*C} fill="#fff" fill-opacity="0.55" />
    <circle cx=${o5} cy=${t+3.05*C} r=${.34*C} fill="#2a2c30" />
  </g>`}function ZL(C,i){let e=11.3*C,t=n4-41.9*C-e;return g`<g>
    <rect x=${t} y=${V4-.8} width=${e} height=${.8+1.25*C} rx=${.75*C} fill=${`url(#${i}-badge)`} />
    <text x=${t+e/2} y=${V4+.85*C} text-anchor="middle" font-family=${m3} font-weight="800" font-size=${1.05*C}
      letter-spacing=${.08*C} fill="#17181b">SAMSUNG</text>
  </g>`}function No(C,i){let e=l=>`${i}-${l}`,t=l=>`url(#${e(l)})`,r=C.scene,{x:o,y:a,w:H,h:n}=S0,V=zo[55]/zo[C.size],s=(n4-y0)/Vt.w,L=C.trace?`${y0-Vt.x*s} ${i0-Vt.y*s} ${Do.w*s} ${Do.h*s}`:`0 0 ${U1[0]} ${U1[1]}`;return v`<svg viewBox=${L} preserveAspectRatio="xMidYMid meet" role="img"
    class=${C.on?"tv-on":"tv-off"} aria-label="Samsung S95B OLED TV">
    <defs>
      <radialGradient id=${e("a")}><stop offset="0" stop-color="#ff2d9b" stop-opacity="0.95" /><stop offset="1" stop-color="#ff2d9b" stop-opacity="0" /></radialGradient>
      <radialGradient id=${e("b")}><stop offset="0" stop-color="#00e5ff" stop-opacity="0.95" /><stop offset="1" stop-color="#00e5ff" stop-opacity="0" /></radialGradient>
      <radialGradient id=${e("c")}><stop offset="0" stop-color="#9dff2f" stop-opacity="0.85" /><stop offset="1" stop-color="#9dff2f" stop-opacity="0" /></radialGradient>
      <radialGradient id=${e("d")}><stop offset="0" stop-color="#3b5bff" stop-opacity="0.9" /><stop offset="1" stop-color="#3b5bff" stop-opacity="0" /></radialGradient>
      <radialGradient id=${e("e")}><stop offset="0" stop-color="#ffcf3a" stop-opacity="0.7" /><stop offset="1" stop-color="#ffcf3a" stop-opacity="0" /></radialGradient>
      <linearGradient id=${e("appbg")} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color=${r.bg[0]} /><stop offset="1" stop-color=${r.bg[1]} />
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
        <stop offset="0.6" stop-color=${r.glow[0]} stop-opacity="0.75" />
        <stop offset="1" stop-color=${r.glow[1]} stop-opacity="0.55" />
      </radialGradient>
      <radialGradient id=${e("shadow")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#000" stop-opacity=${C.dark?.7:.35} /><stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
      <!-- the wall glow fades out before the edge of the drawing -->
      <linearGradient id=${e("fx")} x1="0" x2=${U1[0]} gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#000" /><stop offset=${y0/U1[0]} stop-color="#fff" />
        <stop offset=${n4/U1[0]} stop-color="#fff" /><stop offset="1" stop-color="#000" />
      </linearGradient>
      <linearGradient id=${e("fy")} x1="0" x2="0" y1="0" y2=${U1[1]} gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#000" /><stop offset=${i0/U1[1]} stop-color="#fff" />
        <stop offset=${V4/U1[1]} stop-color="#fff" /><stop offset="1" stop-color="#000" />
      </linearGradient>
      <mask id=${e("fade-x")} maskUnits="userSpaceOnUse" x="0" y="0" width=${U1[0]} height=${U1[1]}>
        <rect width=${U1[0]} height=${U1[1]} fill=${t("fx")} />
      </mask>
      <mask id=${e("fade-y")} maskUnits="userSpaceOnUse" x="0" y="0" width=${U1[0]} height=${U1[1]}>
        <rect width=${U1[0]} height=${U1[1]} fill=${t("fy")} />
      </mask>
      <clipPath id=${e("screen")}><rect x=${o} y=${a} width=${H} height=${n} /></clipPath>
    </defs>

    ${C.trace?null:xL(C,i)}
    ${SL(V,i)}

    <!-- panel: black bezel inside a thin silver edge, with a deeper bottom strip -->
    <rect x=${y0} y=${i0} width=${n4-y0} height=${V4-i0} rx="1.4" fill="#0b0b0d" />
    <path d=${`M${o} ${a+n+1.7} H${o+H}`} stroke="#1f1f22" stroke-width="0.45" />
    <rect x=${y0+.45} y=${i0+.45} width=${n4-y0-.9} height=${V4-i0-.9} rx="1.1" fill="none" stroke=${t("edge")}
      stroke-width="0.9" opacity=${C.dark?.75:1} />
    <path d=${`M${y0+3} ${i0+.4} H${n4-3}`} stroke="#fff" stroke-opacity=${C.dark?.18:.45} stroke-width="0.5" />
    ${ZL(V,i)}
    ${C.camera?_L(V,i):null}

    <g clip-path=${t("screen")}>
      <rect x=${o} y=${a} width=${H} height=${n} fill=${t("offscreen")} />
      <g class=${`content ${C.on?"is-on":"is-off"} ${C.booting?"booting":""}`}>
        ${r.kind==="app"?gL(r,i):vL(i)}
        ${bL(r)}
        ${C.banner?g`<g class="banner">
              <rect x=${o+22} y=${a+20} width=${Math.max(90,24+C.banner.length*8)} height="30" rx="15" fill="#16181c" fill-opacity="0.82" />
              <text x=${o+37} y=${a+39.5} font-family=${m3} font-weight="700" font-size="13" fill="#fff">${C.banner}</text>
            </g>`:null}
        ${yL(C)}
      </g>
      <!-- glossy anti-glare film catching the room light -->
      <rect x=${o} y=${a} width=${H} height=${n} fill=${t("glass")} opacity=${C.on?.35:1} />
    </g>
  </svg>`}var Wo=`
  .content { transition: opacity .45s ease; transform-origin: ${o5}px ${st}px; }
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
`;var Go=[{name:"Netflix",ids:["11101200001","3201907018807","RN1MCdNq8t.Netflix","org.tizen.netflix-app"],bg:["#0a0a0a","#1c0507"],accent:"#e50914",glow:["#b0060f","#40080b"]},{name:"YouTube",ids:["111299001912","9Ur5IzDKqV.TizenYouTube"],bg:["#0f0f0f","#1b1b1b"],accent:"#ff3d3d",glow:["#c4161c","#3a0f10"]},{name:"Prime Video",ids:["3201512006785","3201910019365","org.tizen.ignition","evKhCgZelL.AmazonIgnitionLauncher2"],bg:["#0f171e","#13324a"],accent:"#1aa9e8",glow:["#1679b0","#0c2738"]},{name:"Disney+",ids:["3201901017640","3202009021709","3202204027038","MCmYXNxgcu.DisneyPlus"],bg:["#0a1440","#1d3e8f"],accent:"#ffffff",glow:["#2a55c9","#0d1b52"]},{name:"Paramount+",ids:["3201710014981","3202110025305","rJyOSqC6Up.PPlusIntl"],bg:["#0047d6","#00185a"],accent:"#ffffff",glow:["#0b5cff","#001b63"]},{name:"Spotify",ids:["3201606009684","rJeHak5zRg.Spotify"],bg:["#121212","#0d2b18"],accent:"#1ed760",glow:["#139c45","#0b2a16"]},{name:"Plex",ids:["3201512006963","kIciSQlYEM.plex"],bg:["#1f1f1f","#2b2210"],accent:"#e5a00d",glow:["#b67b06","#2e2208"]},{name:"Apple TV",ids:["3201807016597"],bg:["#000000","#1a1a1a"],accent:"#f5f5f7",glow:["#8f9399","#1d1e20"]},{name:"Max",ids:["3202301029760","3201601007230","gDhibXvFya.HBOGO"],bg:["#00169e","#000000"],accent:"#ffffff",glow:["#1b3dff","#020a3d"]},{name:"Hulu",ids:["3201601007625"],bg:["#0b0c0f","#0c2a1b"],accent:"#1ce783",glow:["#13a35d","#0a2617"]},{name:"YouTube TV",ids:["3201707014489"],bg:["#0f0f0f","#1d1d1d"],accent:"#ff3d3d",glow:["#c4161c","#3a0f10"]},{name:"Peacock",ids:["3202006020991"],bg:["#000000","#151515"],accent:"#ffffff",glow:["#5b4bff","#1a1a1a"]},{name:"Tubi",ids:["3201504001965"],bg:["#1c0a3d","#3c0d6e"],accent:"#fff23c",glow:["#6d1bd1","#22083f"]},{name:"Pluto TV",ids:["3201808016802"],bg:["#000000","#1f1f1f"],accent:"#fff200",glow:["#5a5a5a","#141414"]},{name:"Twitch",ids:["3202203026841"],bg:["#18081f","#3a1a6b"],accent:"#a970ff",glow:["#6d35d6","#1f0d36"]},{name:"Apple Music",ids:["3201908019041"],bg:["#1a0b10","#4a0f20"],accent:"#ff4e6b",glow:["#c4223e","#2e0a13"]},{name:"Xbox",ids:["3202203026799"],bg:["#0b0b0b","#0f3d10"],accent:"#7fd53b",glow:["#2e8b1e","#0c240c"]},{name:"DAZN",ids:["3201806016390","yu1NM3vHsU.DAZN"],bg:["#0c0c0c","#1f1f1f"],accent:"#f8fc00",glow:["#6b6d00","#161600"]},{name:"Internet",ids:["org.tizen.browser","3201907018784","3202010022079"],bg:["#16202e","#0f1520"],accent:"#5aa9ff",glow:["#2f6db6","#0e1724"]},{name:"TuneIn",ids:["121299000101","tisT7SVUug.tunein"],bg:["#0f2b33","#0a161a"],accent:"#14d8cc",glow:["#0f9b92","#082221"]},{name:"Deezer",ids:["3201608010191","cexr1qp97S.Deezer"],bg:["#120f1f","#2a1b46"],accent:"#a238ff",glow:["#6d25c9","#1b1030"]},{name:"Facebook Watch",ids:["11091000000","4ovn894vo9.Facebook"],bg:["#0b1a36","#16305f"],accent:"#4f8cff",glow:["#2a5bd1","#0c1a38"]}],Uo=new Map,_0=new Map;for(let C of Go){for(let i of C.ids)Uo.set(i.toLowerCase(),C);_0.set(C.name.toLowerCase(),C)}_0.set("hbo max",_0.get("max"));_0.set("amazon prime video",_0.get("prime video"));_0.set("disney plus",_0.get("disney+"));function B2(C){if(!C)return;let i=String(C).toLowerCase().trim();return Uo.get(i)??_0.get(i)??Go.find(e=>i.includes(e.name.toLowerCase())||e.ids.some(t=>i.includes(t.toLowerCase())))}function Z6(C){if(!C)return;let i=/^hdmi\s*(\d)$/i.exec(C.replace(/[_-]/g,""));return i?`HDMI ${i[1]}`:/^(digital_?tv|dtv|tv|live ?tv)$/i.test(C)?"Live TV":/^usb$/i.test(C)?"USB":C}function qo(){let C="media_player.bedroom_tv",i=["TV","HDMI 1","HDMI 2","Netflix","YouTube","Prime Video","Disney+","Plex","Spotify"];return{platform:"samsungtv_smart",device:i1("demo_s95b","Samsung Electronics","QN55S95BAFXZA ([TV] Samsung S95BA 55 TV)","Bedroom TV",{sw_version:"Tizen",identifiers:[["samsungtv_smart","demo-uuid"]]}),entities:[{entity_id:C,state:"on",attributes:{friendly_name:"Bedroom TV",device_class:"tv",supported_features:221117,source_list:i,source:"Netflix",app_id:"3201907018807",media_title:"Netflix",media_content_type:"app",volume_level:.18,is_volume_muted:!1,sound_mode:"Standard",sound_mode_list:["Standard","Optimized","Amplify","Adaptive Sound"],picture_mode:"Movie",picture_mode_list:["Dynamic","Standard","Movie","FILMMAKER MODE"]}},{entity_id:"remote.bedroom_tv",state:"unknown",attributes:{friendly_name:"Bedroom TV"}}],service(e,t,r,o){let a=e.get(C);if(!a)return!0;if(t==="media_player")if(r==="turn_on")e.set(C,"on");else if(r==="turn_off")e.set(C,"off");else if(r==="select_source"||r==="play_media"&&o.media_content_type==="app"){let H=String(o.source??B2(o.media_content_id)?.name??o.media_content_id),n=B2(H);e.set(C,"on",{source:H,app_id:n?n.ids[0]:"TV/HDMI",media_title:n?n.name:H,media_content_type:n?"app":"video"})}else r==="volume_set"?e.set(C,void 0,{volume_level:Number(o.volume_level),is_volume_muted:!1}):r==="volume_up"?e.set(C,void 0,{volume_level:Math.min(1,Number(a.attributes.volume_level??0)+.01)}):r==="volume_down"?e.set(C,void 0,{volume_level:Math.max(0,Number(a.attributes.volume_level??0)-.01)}):r==="volume_mute"?e.set(C,void 0,{is_volume_muted:!!o.is_volume_muted}):r==="media_play_pause"?e.set(C,a.state==="playing"?"paused":"playing"):r==="select_sound_mode"&&e.set(C,void 0,{sound_mode:o.sound_mode});return t==="samsungtv_smart"&&r==="select_picture_mode"&&e.set(C,void 0,{picture_mode:o.picture_mode}),!0}}}var jo=["samsungtv","samsungtv_smart","smartthings"],v2={PAUSE:1,VOLUME_SET:4,VOLUME_MUTE:8,PREVIOUS:16,NEXT:32,TURN_ON:128,VOLUME_STEP:1024,SELECT_SOURCE:2048,PLAY:16384,SELECT_SOUND_MODE:65536},wL=[{name:"Netflix",id:"3201907018807"},{name:"YouTube",id:"111299001912"},{name:"Prime Video",id:"3201910019365"},{name:"Disney+",id:"3201901017640"},{name:"Max",id:"3202301029760"},{name:"Hulu",id:"3201601007625"},{name:"Apple TV",id:"3201807016597"},{name:"Plex",id:"3201512006963"},{name:"Spotify",id:"3201606009684"}],Lt={kind:"art",bg:["#06121f","#06121f"],accent:"#fff",glow:["#2fd4ff","#ff3d9e"]};function lt(C){return String(C?.model_id||C?.model||"").split(" (")[0].trim().toUpperCase()}var P7=class extends v1{constructor(){super(...arguments);this.primaryRole="media";this.viewBox=U1;this.defaultName="Samsung S95B";this.roleSpecs={media:{domains:["media_player"],keys:["media_player"],anyOfDomain:!0,filter:e=>!this.deviceId||e.reg?.device_id===this.deviceId},remote:{domains:["remote"],anyOfDomain:!0,nearby:!0},picture_mode:{domains:["select"],keys:["picture_mode"],patterns:[/picture_mode$/]},channel:{domains:["sensor"],keys:["tv_channel"]},channel_name:{domains:["sensor"],keys:["tv_channel_name"]},st_media:{domains:["media_player"],platforms:["smartthings"],anyOfDomain:!0},power_sensor:{domains:["sensor"],deviceClasses:["power"],platforms:["smartthings"]}};this.showRemote=!1}static getConfigElement(){return document.createElement("samsung-s95b-card-editor")}static getStubConfig(e){return P1(e,jo,t=>/s95b/.test(t.model)||/s95b/.test(t.modelId)||/s95b/.test(t.name))}getCardSize(){return 9}cardTitle(){let e=super.cardTitle();return this._config?.name?e:e.replace(/\s*\((?:[A-Z]{2}\d{2}[A-Z0-9]+)\)\s*$/,"")||e}demoFixture(){return qo()}extraCandidates(e){if(!this.deviceId)return[];let t=e.devices?.[this.deviceId],r=lt(t),o=new Set((t?.connections??[]).filter(H=>H[0]==="mac").map(H=>H[1].toLowerCase())),a=new Set;for(let H of Object.values(e.entities??{})){if(!H.device_id||H.device_id===this.deviceId||!H.platform||!jo.includes(H.platform))continue;let n=e.devices?.[H.device_id],V=(n?.connections??[]).filter(s=>s[0]==="mac").map(s=>s[1].toLowerCase());(r&&lt(n)===r||V.some(s=>o.has(s)))&&a.add(H.device_id)}return[...a].flatMap(H=>G2(e,H))}media(){return this.ent("media")}features(){return Number(this.media()?.attributes.supported_features??0)}on(){return this.pending("power",this.isOn())}isOn(){let e=this.st("media");return!!e&&!["off","unavailable","unknown","standby"].includes(e)}platform(){let e=this.eid("media");return e?this.h?.entities?.[e]?.platform:void 0}source(){return this.pending("source",this.attr("media","source")??this.ent("st_media")?.attributes.source)}volume(){let e=this.pending("vol",this.num("media","volume_level")??this.ent("st_media")?.attributes.volume_level);return e==null?void 0:Number(e)}muted(){return!!this.pending("mute",this.attr("media","is_volume_muted"))}scene(){let e=this.media()?.attributes??{},t=this.st("channel"),r=this.st("channel_name"),o=B2(e.app_id&&e.app_id!=="TV/HDMI"?e.app_id:void 0)??B2(e.app_name)??B2(this.source())??B2(this.pending("launched",void 0));if(!o&&r&&!t&&(o=B2(r)),o){let a=e.media_title&&e.media_title!==o.name?e.media_title:void 0,H=e.entity_picture;return{kind:"app",title:o.name,subtitle:a,bg:o.bg,accent:o.accent,image:H,glow:o.glow}}return t&&t!=="unknown"?{...Lt,kind:"live",title:`${t}${r&&r!=="unknown"?` \xB7 ${r}`:""}`,subtitle:e.media_title}:e.media_content_type==="channel"&&e.media_title?{...Lt,kind:"live",title:e.media_title}:Lt}willUpdate(e){super.willUpdate(e);let t=this.isOn();this.lastOn===!1&&t&&this.setPending("boot",!0,1200),this.lastOn=t;let r=this.attr("media","source");t&&r&&r!==this.lastSource&&(this.lastSource!==void 0&&this.setPending("banner",!0,3500),this.lastSource=r);let o=`${this.attr("media","volume_level")}|${this.attr("media","is_volume_muted")}`;this.lastVol!==void 0&&o!==this.lastVol&&t&&this.setPending("osd",!0,2500),this.lastVol=o}statusText(){let e=this.media();if(!e||e.state==="unavailable")return"Unavailable";if(!this.on())return"Off";let t=this.scene(),r=t.kind==="app"||t.kind==="live"?t.title:Z6(this.source())??"On",o=e.state==="playing"?"Playing":e.state==="paused"?"Paused":void 0;return[r,o].filter(Boolean).join(" \xB7 ")}alerts(){return this.on()||this.canTurnOn()?[]:[{icon:J1,tone:"info",text:'To power the TV on, add the Wake on LAN integration (the card then wakes the TV itself) or a "samsungtv.turn_on" automation. On the TV, enable Settings \u203A General \u203A Network \u203A Expert Settings \u203A Power On with Mobile.'}]}stats(){let e=this.num("power_sensor");return e!==void 0&&e>0?[{key:"p",label:"Power",value:this.fmt(e),unit:"W",entity:this.eid("power_sensor")}]:[]}view(){let e=this.on(),t=this.source(),r=this.pending("banner",!1),o=lt(this.deviceId?this.h?.devices?.[this.deviceId]:void 0),a=this._config?.model??(/s95bd/i.test(o)?"S95BD":"S95BA"),n=Number(this._config?.size??/^[A-Z]{2}(55|65)S95B/.exec(o)?.[1])===55?55:65;return{on:e,booting:!!this.pending("boot",!1),scene:this.scene(),volume:this.volume(),muted:this.muted(),showVolume:!!this.pending("osd",!1),banner:r?Z6(t):void 0,camera:this._config?.show_camera??a==="S95BD",size:n,dark:this.dark}}renderStage(){return No(this.view(),this.uid)}canTurnOn(){return(this.features()&v2.TURN_ON)===v2.TURN_ON||!!this.wolMac()}wolMac(){return this._config?.mac?this._config.mac:this.h?.services?.wake_on_lan?(this.deviceId?this.h?.devices?.[this.deviceId]:void 0)?.connections?.find(t=>t[0]==="mac")?.[1]:void 0}togglePower(){let e=this.eid("media");if(e){if(this.on()){this.setPending("power",!1,2e4),this.call("media_player","turn_off",{entity_id:e});return}if(this.setPending("power",!0,2e4),(this.features()&v2.TURN_ON)===v2.TURN_ON)this.call("media_player","turn_on",{entity_id:e});else{let t=this.wolMac();t?this.call("wake_on_lan","send_magic_packet",{mac:t}):this.clearPending("power")}}}send(e){let t=this.eid("remote"),r=this.eid("media");t?this.call("remote","send_command",{entity_id:t,command:e}):r&&this.platform()==="samsungtv_smart"&&this.call("media_player","play_media",{entity_id:r,media_content_type:"send_key",media_content_id:e})}canSendKeys(){return!!this.eid("remote")||this.platform()==="samsungtv_smart"}selectSource(e){let t=this.eid("media");t&&(this.setPending("source",e,15e3),this.setPending("banner",!0,3500),this.call("media_player","select_source",{entity_id:t,source:e}))}apps(){if(this._config?.apps)return this._config.apps;if(this.platform()!=="samsungtv")return[];let e=this.attr("media","source_list")??[];return wL.filter(t=>!e.some(r=>B2(r)?.name===t.name))}launchApp(e){let t=this.eid("media");t&&(this.setPending("source",e.name,15e3),this.setPending("launched",e.name,12e3),this.call("media_player","play_media",{entity_id:t,media_content_type:"app",media_content_id:e.id}))}setVolume(e){let t=this.eid("media");t&&(this.setPending("vol",e/100),this.setPending("osd",!0,2500),this.call("media_player","volume_set",{entity_id:t,volume_level:e/100}))}stepVolume(e){let t=this.eid("media");t&&(this.setPending("osd",!0,2500),this.call("media_player",e?"volume_up":"volume_down",{entity_id:t}))}toggleMute(){let e=this.eid("media");if(!e)return;let t=!this.muted();this.setPending("mute",t),this.setPending("osd",!0,2500),this.call("media_player","volume_mute",{entity_id:e,is_volume_muted:t})}transportPlayer(){let e=this.eid("media"),t=this.features();if(e&&(t&(v2.PAUSE|v2.PLAY))!==0)return{id:e,f:t};let r=this.ent("st_media"),o=Number(r?.attributes.supported_features??0);if(r&&(o&(v2.PAUSE|v2.PLAY))!==0)return{id:r.entity_id,f:o}}transport(e){let t=this.transportPlayer();if(t)this.call("media_player",e,{entity_id:t.id});else if(e==="media_play_pause"&&this.canSendKeys()){let r=!!this.pending("keyPaused",!1);this.send(r?"KEY_PLAY":"KEY_PAUSE"),this.setPending("keyPaused",!r,1800*1e3)}}setPictureMode(e){let t=this.eid("picture_mode"),r=this.eid("media");t?this.call("select","select_option",{entity_id:t,option:e}):r&&this.platform()==="samsungtv_smart"&&this.call("samsungtv_smart","select_picture_mode",{entity_id:r,picture_mode:e})}setSoundMode(e){let t=(this.attr("media","sound_mode_list")?this.eid("media"):this.eid("st_media"))??this.eid("media");t&&this.call("media_player","select_sound_mode",{entity_id:t,sound_mode:e})}renderControls(){let e=this.on(),t=this.media()?.attributes??{},r=this.features(),o=t.source_list??this.ent("st_media")?.attributes.source_list??[],a=this.source(),H=this.apps(),n=this.volume(),V=this.ent("picture_mode")?.attributes.options??t.picture_mode_list??[],s=this.st("picture_mode")??t.picture_mode,L=t.sound_mode_list??this.ent("st_media")?.attributes.sound_mode_list??[],l=t.sound_mode??this.ent("st_media")?.attributes.sound_mode,d=this.transportPlayer(),p=d?.f??0,c=!!d||this.canSendKeys(),m=d?this.h?.states[d.id]?.state:void 0,f=m==="playing"?U2:m==="paused"?q2:xe,u=m==="playing"?"Pause":m==="paused"?"Play":"Play / pause",x=A=>{let h=this.media();return h&&this.h?.formatEntityAttributeValue?.(h,"source",A)||Z6(A)||A};return v`
      ${o.length||H.length?v`<div class="sources" role="listbox" aria-label="Inputs and apps">
            ${o.map(A=>{let h=B2(A),y=e&&a===A;return v`<button class="chip ${y?"on":""}" role="option" aria-selected=${y} @click=${()=>this.selectSource(A)}>
                ${h?v`<span class="app-dot" style="background:${h.accent==="#ffffff"?h.bg[1]:h.accent}"></span>`:R(/hdmi/i.test(A)?Re:/tv/i.test(A)?$e:X9)}
                ${x(A)}
              </button>`})}
            ${H.map(A=>{let h=B2(A.id)??B2(A.name);return v`<button class="chip ${e&&a===A.name?"on":""}" @click=${()=>this.launchApp(A)}>
                ${h?v`<span class="app-dot" style="background:${h.accent==="#ffffff"?h.bg[1]:h.accent}"></span>`:R(X9)}
                ${A.name}
              </button>`})}
          </div>`:b}
      ${(r&v2.VOLUME_SET)===v2.VOLUME_SET&&n!==void 0?v`<div class="vol">
            <button class="round ${this.muted()?"on":""}" title="Mute" @click=${()=>this.toggleMute()} ?disabled=${!e}>
              ${R(this.muted()?f0:Y5)}
            </button>
            <aa-slider
              label="Volume"
              .min=${0}
              .max=${100}
              .step=${1}
              .value=${Math.round(n*100)}
              ?disabled=${!e}
              @value-changing=${()=>this.setPending("osd",!0,2500)}
              @value-changed=${A=>this.setVolume(A.detail.value)}
            ></aa-slider>
          </div>`:(r&v2.VOLUME_STEP)===v2.VOLUME_STEP?v`<div class="vol steps">
              <button class="round ${this.muted()?"on":""}" title="Mute" @click=${()=>this.toggleMute()}>${R(this.muted()?f0:Y5)}</button>
              <button class="round" title="Volume down" @click=${()=>this.stepVolume(!1)}>${R(Pe)}</button>
              <button class="round" title="Volume up" @click=${()=>this.stepVolume(!0)}>${R(Fe)}</button>
            </div>`:b}
      ${c?v`<div class="transport" role="group" aria-label="Playback">
            ${(p&v2.PREVIOUS)===v2.PREVIOUS?v`<button class="round" title="Previous" aria-label="Previous" ?disabled=${!e} @click=${()=>this.transport("media_previous_track")}>${R(ye)}</button>`:b}
            <button class="round" title=${u} aria-label=${u} ?disabled=${!e} @click=${()=>this.transport("media_play_pause")}>${R(f)}</button>
            ${(p&v2.NEXT)===v2.NEXT?v`<button class="round" title="Next" aria-label="Next" ?disabled=${!e} @click=${()=>this.transport("media_next_track")}>${R(be)}</button>`:b}
          </div>`:b}
      <div class="chips">
        ${this.canSendKeys()?v`<button class="chip ${this.showRemote?"on":""}" @click=${()=>{this.showRemote=!this.showRemote,this.requestUpdate()}}>${R(ge)} Remote</button>`:b}
        ${V.length?v`<select class="chip" title="Picture mode" .value=${s??""} @change=${A=>this.setPictureMode(A.target.value)}>
              ${V.map(A=>v`<option value=${A} ?selected=${A===s}>Picture: ${A}</option>`)}
            </select>`:b}
        ${L.length?v`<select class="chip" title="Sound mode" .value=${l??""} @change=${A=>this.setSoundMode(A.target.value)}>
              ${L.map(A=>v`<option value=${A} ?selected=${A===l}>Sound: ${A}</option>`)}
            </select>`:b}
      </div>
      ${this.showRemote&&this.canSendKeys()?this.renderRemote():b}
    `}renderRemote(){let e=t=>()=>this.send(t);return v`<div class="remote">
      <div class="side">
        <button class="round" title="Back" @click=${e("KEY_RETURN")}>${R(i7)}</button>
        <button class="round" title="Home" @click=${e("KEY_HOME")}>${R(Ae)}</button>
        <button class="round" title="Menu" @click=${e("KEY_MENU")}>${R(fe)}</button>
      </div>
      <div class="dpad">
        <button class="u" title="Up" @click=${e("KEY_UP")}>${R(j3)}</button>
        <button class="l" title="Left" @click=${e("KEY_LEFT")}>${R(a7)}</button>
        <button class="ok" title="OK" @click=${e("KEY_ENTER")}>OK</button>
        <button class="r" title="Right" @click=${e("KEY_RIGHT")}>${R(H7)}</button>
        <button class="d" title="Down" @click=${e("KEY_DOWN")}>${R(q3)}</button>
      </div>
      <div class="side">
        <div class="rocker">
          <button title="Channel up" @click=${e("KEY_CHUP")}>${R(j3)}</button>
          <span>CH</span>
          <button title="Channel down" @click=${e("KEY_CHDOWN")}>${R(q3)}</button>
        </div>
        <button class="round" title="Info" @click=${e("KEY_INFO")}>${R(s7)}</button>
        <button class="round" title="Tools" @click=${e("KEY_TOOLS")}>${R(pe)}</button>
      </div>
    </div>`}};P7.styles=[_1,U`${R1(Wo)}`,U`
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
    `];var Ko={w:3e3,h:3e3},$L=1474,kL=1646.1,OL=937.9/63.5,TL=-.7,RL=-.31,u3=[440,320],PL=1.8,Qo=258,Yo=162,B7=63.5,FL=61.1,BL={r:64.3,a0:66.5,a1:113.5},w6=71,ia={r:27.64,half:18.25,bevel:1.46},EL={x:0,y:-46.4},DL={x:0,y:-19.9},zL=[{x:-42.2,y0:-8.37,y1:.23},{x:-39.1,y0:-10.45,y1:2.4},{x:-36,y0:-10.5,y1:2.36},{x:-32.9,y0:-8.4,y1:.2}],Q2={x:7.2,y0:5.6,y1:36.9,tip0:8.3,tip1:34.2,tipX:6.2,spine:2,row0:10.35,pitch:5,rowH:2.9},q1={x:-3.1,y:17.4},Mt=55.6,Xo=3.05,Jo=51.45,ea=2.15,F7=59.2,IL="Helvetica, Arial, 'Liberation Sans', sans-serif",NL="'Arial Narrow', 'Helvetica Neue Condensed', 'Roboto Condensed', 'Liberation Sans Narrow', Arial, sans-serif",WL="'Arial Rounded MT Bold', 'Helvetica Rounded', 'Nunito', Arial, sans-serif",ta=C=>C*Math.PI/180,C0=(C,i)=>`${(C*Math.cos(ta(i))).toFixed(3)} ${(C*Math.sin(ta(i))).toFixed(3)}`;function dt(C,i,e){let t=e>i?1:0,r=Math.abs(e-i)>180?1:0;return`M${C0(C,i)} A${C} ${C} 0 ${r} ${t} ${C0(C,e)}`}function GL(){let{r:C,a0:i,a1:e}=BL;return`M${C0(B7,e)} A${B7} ${B7} 0 1 1 ${C0(B7,i)} L${C0(C,i+.6)} A${C} ${C} 0 0 1 ${C0(C,e-.6)} Z`}function UL(){let{r:C,half:i}=ia,e=Math.sqrt(C*C-i*i),t=Math.sqrt((B7-.6)**2-i*i);return`M${-i} ${t.toFixed(3)} V${e.toFixed(3)} A${C} ${C} 0 1 1 ${i} ${e.toFixed(3)} V${t.toFixed(3)}`}function Z0(C,i,e,t,r){let o=`${C}-tp-${i}`,a=t.r,H=Math.abs(t.a1-t.a0)*Math.PI*a/180,n=t.cap/.716,V=(s,L,l,d)=>g`<text transform=${`translate(${s} ${L})`}
      font-family=${t.font} font-weight=${t.weight} font-size=${n.toFixed(3)} fill=${l} fill-opacity=${d}>
      <textPath href=${`#${o}`} textLength=${H.toFixed(2)} lengthAdjust="spacingAndGlyphs">${e}</textPath></text>`;return g`<path id=${o} d=${dt(a,t.a0,t.a1)} fill="none" />
    ${V(.13,.13,r.embossShadow,r.embossShadowOp)}
    ${V(-.09,-.09,"#ffffff",r.embossLightOp)}
    ${V(0,0,r.emboss,1)}`}function ra(C,i,e,t,r){let o=t===i?-1:1,a=t,H=t-o*(1.5/C*(180/Math.PI)),n=t===i?dt(C,H,e):dt(C,i,H),V=C0(C,a),s=C0(C+.75,H),L=C0(C-.75,H),l=(d,p,c,m)=>g`<g transform=${`translate(${d} ${p})`} opacity=${m}>
      <path d=${n} fill="none" stroke=${c} stroke-width="0.42" />
      <path d=${`M${V} L${s} L${L} Z`} fill=${c} />
    </g>`;return g`${l(.12,.12,r.embossShadow,r.embossShadowOp)}${l(-.08,-.08,"#ffffff",r.embossLightOp)}${l(0,0,r.emboss,1)}`}function qL(C){return C?{face0:"#ecece8",face1:"#dfdfda",face2:"#cbcbc5",emboss:"#e4e4df",embossShadow:"#000000",embossShadowOp:.3,embossLightOp:.55,cage:"#f2f2ef",cageSlope:"#d6d6d0",flange:"#d9d9d4",shadowOp:.55,bloom:1}:{face0:"#f8f8f5",face1:"#efefeb",face2:"#dededa",emboss:"#f2f2ee",embossShadow:"#000000",embossShadowOp:.22,embossLightOp:.95,cage:"#fcfcfa",cageSlope:"#e3e3de",flange:"#ebebe7",shadowOp:.26,bloom:.62}}function jL(C){return g`${zL.map(({x:i,y0:e,y1:t})=>g`<g>
      <rect x=${i-2/2-.12} y=${e-.12} width=${2+.24} height=${t-e+.24} rx=${2/2+.12} fill="#000" opacity="0.08" />
      <rect x=${i-2/2} y=${e} width=${2} height=${t-e} rx=${2/2} fill="#2b2521" />
      <rect x=${i-2/2} y=${e} width=${2} height=${t-e} rx=${2/2} fill=${`url(#${C}-slot)`} />
      <path d=${`M${i+2/2-.05} ${e+1} V${t-1}`} stroke="#fff" stroke-opacity="0.55" stroke-width="0.22" />
    </g>`)}`}function KL(C,i){let e=c=>`url(#${C}-${c})`,{x:t,y0:r,y1:o,tip0:a,tip1:H,tipX:n,spine:V,row0:s,pitch:L,rowH:l}=Q2,d=[0,1,2,3,4].map(c=>s+c*L),p=.95;return g`
    <!-- soft shadow the guard throws across the face, away from the light -->
    <rect x=${-t+2.6} y=${r+1.4} width=${2*t} height=${o-r} rx="1.2" fill="#000" opacity=${i.shadowOp*.55} filter=${e("soft")} />
    <!-- footprint: the dark line where the guard stands on the face -->
    <rect x=${-t-.15} y=${r-.15} width=${2*t+.3} height=${o-r+.3} rx="0.9" fill="#3b3e3b" opacity="0.75" />
    <!-- looking down into the guard: dark round the walls, the circuit board's grey-green further in -->
    <rect x=${-t} y=${r} width=${2*t} height=${o-r} rx="0.8" fill="#1d2319" />
    ${d.map(c=>g`<rect x=${-t+.2} y=${c} width=${t-V-.2} height=${l} fill=${e("winL")} />
        <rect x=${V} y=${c} width=${t-V-.2} height=${l} fill=${e("winR")} />`)}
    <!-- thermistor: orange-red glass bead on two white leads, seen through the second and third windows -->
    <g clip-path=${e("winClip")}>
      <path d=${`M${q1.x-.25} ${q1.y+.8} C${q1.x-.45} ${q1.y+3.5} ${q1.x-.9} ${q1.y+5} ${q1.x-.55} ${q1.y+7.5}`}
        fill="none" stroke="#efeeea" stroke-opacity=${p} stroke-width="0.5" />
      <path d=${`M${q1.x+.25} ${q1.y+.8} C${q1.x+.5} ${q1.y+3.2} ${q1.x+.1} ${q1.y+5.2} ${q1.x+.45} ${q1.y+7.5}`}
        fill="none" stroke="#e2e1dc" stroke-opacity=${p} stroke-width="0.5" />
      <ellipse cx=${q1.x} cy=${q1.y} rx="0.78" ry="1.2" fill=${e("bead")} />
      <ellipse cx=${q1.x-.25} cy=${q1.y-.45} rx="0.22" ry="0.32" fill="#fff" opacity="0.7" />
    </g>
    <!-- the tip: a ladder of bars on a central spine, with sloped ends -->
    <path d=${`M${-t} ${r+.8} Q${-t} ${r} ${-t+.8} ${r} H${t-.8} Q${t} ${r} ${t} ${r+.8} V${a} H${-t} Z`} fill=${e("slopeTop")} />
    <path d=${`M${-t} ${H} H${t} V${o-.8} Q${t} ${o} ${t-.8} ${o} H${-t+.8} Q${-t} ${o} ${-t} ${o-.8} Z`} fill=${e("slopeBot")} />
    <!-- slots through the sloped ends -->
    <rect x="-2.9" y=${r+.4} width="5.7" height=${a-r-.3} rx="0.35" fill="#262826" />
    <rect x="-2.6" y=${r+1.6} width="5.1" height=${a-r-1.5} rx="0.25" fill="#7d8580" opacity="0.6" />
    <rect x="-2.7" y=${H+.8} width="5.3" height=${o-H-1.1} rx="0.35" fill="#262826" />
    <rect x="-2.4" y=${H+.8} width="4.7" height="0.9" rx="0.25" fill="#9aa19c" opacity="0.55" />
    <rect x=${-V} y=${a} width=${2*V} height=${H-a} fill=${e("tip")} />
    ${[0,1,2,3,4,5].map(c=>{let m=c===0?a:d[c-1]+l,f=c===5?H:d[c];return g`<rect x=${-n} y=${m} width=${2*n} height=${f-m} fill=${e("tip")} />
        <rect x=${-t} y=${m+.25} width=${t-n} height=${Math.max(0,f-m-.5)} fill=${i.cageSlope} />
        <rect x=${n} y=${m+.25} width=${t-n} height=${Math.max(0,f-m-.5)} fill=${i.cageSlope} opacity="0.8" />
        <rect x=${-n} y=${f-.32} width=${2*n} height="0.32" fill="#000" opacity="0.1" />`})}
    <!-- light catching the left edge of the spine and the bars -->
    <path d=${`M${-V+.15} ${a} V${H}`} stroke="#fff" stroke-width="0.3" />
    <path d=${`M${V-.1} ${a} V${H}`} stroke="#000" stroke-opacity="0.08" stroke-width="0.3" />
    <path d=${`M${-t+.1} ${r+.8} V${o-.8}`} stroke="#fff" stroke-opacity="0.65" stroke-width="0.25" />
  `}function QL(C,i,e){let t=a=>`url(#${C}-${a})`,{x:r,y:o}=EL;return g`<g transform=${`translate(${r} ${o})`}>
    <!-- the button stands 1.2 mm proud: a small shadow below-right -->
    <circle cx="0.35" cy="0.4" r="4.25" fill="#000" opacity=${i.shadowOp*.45} filter=${t("soft2")} />
    <circle r="4.12" fill="#5f5b57" />
    <circle r="3.92" fill=${t("dome")} />
    <circle r="3.45" fill="none" stroke="#4a4744" stroke-opacity="0.65" stroke-width="0.16" />
    <circle r="2.75" fill=${t("redCore")} />
    <!-- red LED under the lens -->
    ${e.red==="off"?b:g`<g class=${`kd-led kd-red ${e.red}`} opacity=${e.red==="rapid"?1:0} style=${e.red==="standby"?`animation-duration:${e.period.toFixed(1)}s;animation-delay:${(-e.phase).toFixed(2)}s`:""}>
          <circle r=${e.trace?0:9.5} fill=${t("redBloom")} opacity=${i.bloom} />
          <circle r="2.6" fill=${t("redOn")} />
        </g>`}
    <!-- glints on the clear dome -->
    <path d="M-2.9 -1.6 A3.3 3.3 0 0 1 -0.6 -3.3" fill="none" stroke="#fff" stroke-opacity="0.9" stroke-width="0.55" stroke-linecap="round" />
    <ellipse cx="-1.1" cy="-1.5" rx="0.55" ry="0.35" fill="#fff" opacity="0.55" transform="rotate(-35 -1.1 -1.5)" />
    <path d="M1.4 3.2 A3.5 3.5 0 0 0 3.2 1.4" fill="none" stroke="#fff" stroke-opacity="0.35" stroke-width="0.3" stroke-linecap="round" />
    ${e.cueTest&&!e.trace?g`<circle class="kd-cue" r="6.2" fill="none" style="stroke: var(--aa-accent, #43a047)" stroke-width="0.7" />`:b}
  </g>`}function YL(C,i,e){let t=a=>`url(#${C}-${a})`,{x:r,y:o}=DL;return g`<g transform=${`translate(${r} ${o})`}>
    <circle r="4.12" fill="#55524f" />
    <circle r="3.92" fill=${t("flushLens")} />
    <circle r="2.95" fill="none" stroke="#b9bbb9" stroke-opacity="0.55" stroke-width="0.22" />
    <circle r="2.7" fill=${t("greenCore")} />
    ${e.ac?g`<g class="kd-led kd-green">
          <circle r=${e.trace?0:8.5} fill=${t("greenBloom")} opacity=${i.bloom} />
          <circle r="2.65" fill=${t("greenOn")} />
        </g>`:b}
    <path d="M-2.6 -2.2 A3.4 3.4 0 0 1 -0.4 -3.35" fill="none" stroke="#fff" stroke-opacity="0.75" stroke-width="0.4" stroke-linecap="round" />
  </g>`}function XL(C,i){let e={font:IL,weight:400},t={font:NL,weight:700};return g`
    ${Z0(C,"paint","DO NOT PAINT",{r:Mt,a0:178.2,a1:209.6,cap:3,...e},i)}
    ${Z0(C,"imp","IMPORTANT:",{r:Mt,a0:211.4,a1:234.3,cap:Xo,...e},i)}
    ${Z0(C,"see","SEE OWNER\u2019S MANUAL FOR COMPLETE OPERATING INSTRUCTIONS, ADDITIONAL MARKINGS ON BACK, DISCONNECT POWER.",{r:Mt,a0:239.8,a1:416.1,cap:Xo,...t},i)}
    ${Z0(C,"hush","PUSH TO HUSH",{r:Jo,a0:236.4,a1:260,cap:ea,...t},i)}
    ${Z0(C,"hold","PUSH AND HOLD TO TEST",{r:Jo,a0:277.8,a1:317.8,cap:ea,...t},i)}
    <!-- read from below, these run anticlockwise with their tops toward the centre -->
    ${Z0(C,"off","OFF",{r:F7,a0:163.6,a1:156.1,cap:3,...e},i)}
    ${Z0(C,"twist","TWIST",{r:F7,a0:152.8,a1:141.1,cap:3,...e},i)}
    ${Z0(C,"on","ON",{r:F7,a0:137.5,a1:131.4,cap:3,...e},i)}
    ${ra(F7-1.5,165.7,172.1,172.1,i)}
    ${ra(F7-1.5,123.6,130,123.6,i)}
    <!-- TEST WEEKLY, straight, under the button -->
    ${[[.12,.12,i.embossShadow,i.embossShadowOp],[-.08,-.08,"#ffffff",i.embossLightOp],[0,0,i.emboss,1]].map(([r,o,a,H])=>g`<text x=${Number(r)} y=${-38.24+Number(o)} text-anchor="middle" font-family=${WL} font-weight="700"
        font-size=${(2.03/.716).toFixed(3)} textLength="19.1" lengthAdjust="spacingAndGlyphs" fill=${String(a)} fill-opacity=${Number(H)}>TEST WEEKLY</text>`)}`}var JL=[{cx:70,cy:70,rx:190,ry:92,dur:9.5,delay:0},{cx:250,cy:250,rx:220,ry:105,dur:11,delay:-3.1},{cx:380,cy:120,rx:170,ry:80,dur:8.2,delay:-5.6},{cx:150,cy:190,rx:240,ry:120,dur:12.5,delay:-8.4},{cx:320,cy:30,rx:200,ry:70,dur:10.2,delay:-1.7},{cx:20,cy:290,rx:200,ry:80,dur:9,delay:-6.9}];function el(C,i){return g`<g class="kd-haze" opacity=${Math.min(1,i).toFixed(3)} style="transition: opacity 3s ease">
    ${JL.map(e=>g`<ellipse class="kd-puff" cx=${e.cx} cy=${e.cy} rx=${e.rx} ry=${e.ry} fill=${`url(#${C}-haze)`}
        style=${`--a:${-320-e.cx}px;--b:${u3[0]+320-e.cx}px;animation-duration:${e.dur}s;animation-delay:${e.delay}s`} />`)}
  </g>`}function Ca(C,i){let e=n=>`${i}-${n}`,t=n=>`url(#${e(n)})`,r=qL(C.dark),o=GL(),a=g`
    <!-- FACE -->
    <path d=${o} fill=${t("face")} />
    <!-- the rounded edge: catches the light along the upper left, falls into shade at the lower right -->
    <path d=${o} fill="none" stroke=${t("rim")} stroke-width="2.4" transform="scale(0.9811)" />
    <path d=${o} fill="none" stroke="#000" stroke-opacity="0.22" stroke-width="0.35" />
    <circle r=${FL+.2} fill="none" stroke="#fff" stroke-opacity="0.5" stroke-width="0.3" />
    <!-- keyhole panel: very slightly raised, its 1.5 mm bevel lit on the left -->
    <path d=${UL()} fill="none" stroke=${t("bevel")} stroke-width=${ia.bevel} />
    ${XL(i,r)}
    ${jL(i)}
    ${YL(i,r,C)}
    ${QL(i,r,C)}
    ${KL(i,r)}
  `,H=g`
    <defs>
      <radialGradient id=${e("face")} gradientUnits="userSpaceOnUse" cx="-22" cy="-26" r="98">
        <stop offset="0" stop-color=${r.face0} />
        <stop offset="0.62" stop-color=${r.face1} />
        <stop offset="1" stop-color=${r.face2} />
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
      <radialGradient id=${e("flange")} gradientUnits="userSpaceOnUse" cx="0" cy="0" r=${w6}>
        <stop offset="0.88" stop-color="#9c9c97" />
        <stop offset="0.915" stop-color=${r.flange} stop-opacity="1" />
        <stop offset="0.965" stop-color=${r.flange} />
        <stop offset="0.99" stop-color="#ffffff" />
        <stop offset="1" stop-color="#c9c9c3" />
      </radialGradient>
      <linearGradient id=${e("lip")} gradientUnits="userSpaceOnUse" x1="-52" y1="-52" x2="52" y2="52">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0.9" />
        <stop offset="0.5" stop-color="#ffffff" stop-opacity="0.15" />
        <stop offset="1" stop-color="#000000" stop-opacity="0.18" />
      </linearGradient>
      <radialGradient id=${e("bodyShadow")} gradientUnits="userSpaceOnUse" cx="2.6" cy="3.4" r="69">
        <stop offset="0.86" stop-color="#000" stop-opacity=${r.shadowOp*1.1} />
        <stop offset="0.93" stop-color="#000" stop-opacity=${r.shadowOp*.35} />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${e("ceiling")} gradientUnits="userSpaceOnUse" cx="3" cy="5" r="96">
        <stop offset="0.66" stop-color="#000" stop-opacity=${r.shadowOp*.6} />
        <stop offset="0.8" stop-color="#000" stop-opacity=${r.shadowOp*.18} />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
      <linearGradient id=${e("slopeTop")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color=${r.cageSlope} />
        <stop offset="1" stop-color=${r.cage} />
      </linearGradient>
      <linearGradient id=${e("slopeBot")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color=${r.cage} />
        <stop offset="1" stop-color="#c8c9c4" />
      </linearGradient>
      <linearGradient id=${e("tip")} gradientUnits="userSpaceOnUse" x1=${-Q2.x} y1="0" x2=${Q2.x} y2="0">
        <stop offset="0" stop-color="#ffffff" />
        <stop offset="0.6" stop-color=${r.cage} />
        <stop offset="1" stop-color=${r.cageSlope} />
      </linearGradient>
      <linearGradient id=${e("winL")} gradientUnits="userSpaceOnUse" x1=${-Q2.x} y1="0" x2=${-Q2.spine} y2="0">
        <stop offset="0" stop-color="#121710" />
        <stop offset="0.24" stop-color="#1f271d" />
        <stop offset="0.36" stop-color="#5f6c65" />
        <stop offset="1" stop-color="#8e9b95" />
      </linearGradient>
      <linearGradient id=${e("winR")} gradientUnits="userSpaceOnUse" x1=${Q2.spine} y1="0" x2=${Q2.x} y2="0">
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
        ${[0,1,2,3,4].map(n=>g`<rect x=${-Q2.x} y=${Q2.row0+n*Q2.pitch} width=${2*Q2.x} height=${Q2.rowH} />`)}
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
        <stop offset="0" stop-color=${C.dark?"#ffb27a":"#c98a5e"} stop-opacity=${C.dark?.2:.17} />
        <stop offset="0.45" stop-color=${C.dark?"#ffa266":"#c4835a"} stop-opacity=${C.dark?.1:.085} />
        <stop offset="1" stop-color=${C.dark?"#ff9a5c":"#c07e56"} stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${e("warm")} gradientUnits="userSpaceOnUse" cx=${Qo-120} cy=${Yo} r="330">
        <stop offset="0" stop-color="#ff9a52" stop-opacity="0.22" />
        <stop offset="1" stop-color="#ff9a52" stop-opacity="0" />
      </radialGradient>
      <filter id=${e("soft")} x="-30%" y="-20%" width="160%" height="140%"><feGaussianBlur stdDeviation="1.3" /></filter>
      <filter id=${e("soft2")} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.35" /></filter>
    </defs>`;return C.trace?v`<svg viewBox=${`0 0 ${Ko.w} ${Ko.h}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label="Kidde HD135F heat alarm">
      ${H}
      <g transform=${`translate(${$L} ${kL}) scale(${OL}) rotate(${TL}) translate(${RL} 0)`}>${a}</g>
    </svg>`:v`<svg viewBox=${`0 0 ${u3[0]} ${u3[1]}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label="Kidde HD135F heat alarm on the ceiling">
    ${H}
    <!-- warm cast over the ceiling while hot gas flows along it -->
    <rect x="0" y="0" width=${u3[0]} height=${u3[1]} fill=${t("warm")} opacity=${Math.min(1,C.heat).toFixed(3)}
      style="transition: opacity 2.5s ease" />
    <g transform=${`translate(${Qo} ${Yo}) scale(${PL})`}>
      <!-- light the unit blocks from the ceiling around it -->
      <circle cx="3" cy="5" r="96" fill=${t("ceiling")} />
      <!-- TRIM RING flange at the ceiling, in the shade of the body near its edge -->
      <circle r=${w6} fill=${t("flange")} />
      <circle r=${w6-.75} fill="none" stroke=${t("lip")} stroke-width="1.3" />
      <circle r=${w6} fill="none" stroke="#000" stroke-opacity="0.18" stroke-width="0.3" />
      <circle r="69" fill=${t("bodyShadow")} />
      ${a}
    </g>
    ${C.heat>.01?el(i,C.heat):b}
  </svg>`}var oa=`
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
`;var tl=135;function aa(){let C="demo_kidde_zen17",i="demo_garage_zse44",e="garage_heat_alarm",t="garage_sensor",r=`binary_sensor.${e}_overheat_detected`,o=`sensor.${t}_air_temperature`,a=0,H="idle",n=0,V=30,s=130,L=!1,l=NaN,d="";return{platform:"zwave_js",device:i1(C,"Zooz","ZEN17","Garage Heat Alarm",{model_id:"ZEN17",sw_version:"1.30",hw_version:"2",area_id:"garage"}),extraDevices:[i1(i,"Zooz","ZSE44","Garage Sensor",{model_id:"ZSE44",sw_version:"1.20",area_id:"garage"})],entities:[{entity_id:r,state:"off",attributes:{friendly_name:"Garage Heat Alarm Overheat detected",device_class:"heat"},reg:{entity_category:"diagnostic"}},{entity_id:`switch.${e}`,state:"off",attributes:{friendly_name:"Garage Heat Alarm"}},{entity_id:`switch.${e}_2`,state:"off",attributes:{friendly_name:"Garage Heat Alarm (2)"}},{entity_id:`sensor.${e}_node_status`,state:"alive",attributes:{friendly_name:"Garage Heat Alarm Node status",device_class:"enum",options:["alive","asleep","awake","dead","unknown"]},reg:{translation_key:"node_status",entity_category:"diagnostic"}},{entity_id:`button.${e}_ping`,state:"unknown",attributes:{friendly_name:"Garage Heat Alarm Ping"},reg:{translation_key:"ping",entity_category:"diagnostic"}},{entity_id:o,state:"68.9",attributes:{friendly_name:"Garage Sensor Air temperature",device_class:"temperature",unit_of_measurement:"\xB0F",state_class:"measurement"},reg:{device_id:i}},{entity_id:`sensor.${t}_humidity`,state:"47",attributes:{friendly_name:"Garage Sensor Humidity",device_class:"humidity",unit_of_measurement:"%",state_class:"measurement"},reg:{device_id:i}},{entity_id:`sensor.${t}_battery_level`,state:"92",attributes:{friendly_name:"Garage Sensor Battery level",device_class:"battery",unit_of_measurement:"%",state_class:"measurement"},reg:{device_id:i,entity_category:"diagnostic"}}],service(p,c,m,f){let u=String(f.entity_id??"");if(c==="switch"){let x=p.get(u)?.state==="on";p.set(u,m==="turn_on"?"on":m==="turn_off"||x?"off":"on")}else c==="button"&&m==="press"&&p.set(u,new Date().toISOString());return!0},tick(p,c){a+=c;let m=p.get(o)?.state??"69";if((m!==d||!Number.isFinite(l))&&(l=Number(m)),!Number.isFinite(l))return;let f=l,u=69+1.5*Math.sin(a/140),x=h=>1-Math.exp(-c/h),A=f;switch(H){case"idle":A=f+(u-f)*x(60),a>=s?(H="rise",n=a+85):a>=V&&(H="test",n=a+7,L=!0,p.set(r,"on"));break;case"test":a>=n&&(H="idle",V=a+110,L=!1,p.set(r,"off"));break;case"rise":A=f+(158-f)*x(26),a>=n&&(H="fall");break;case"fall":A=f+(u-f)*x(38),A<u+2&&(H="idle",s=a+480,V=Math.max(V,a+60));break}if(l=A,d=A.toFixed(1),d!==m&&p.set(o,d),H==="rise"||H==="fall"){let h=A>=tl;h!==L&&(L=h,p.set(r,h?"on":"off"))}}}}var s4=135,ct=100,rl=120,Ha=12e4,pt=6e4,E7=2e4,il=/battery|tamper|cover|online|offline|connect|node_status|firmware|update|end_of_life|eol|replace|fault|malfunction|idle|power|test|hush|identif|locate|lost|reset|signal|ping|co_alarm|hardwire_co|carbon_monoxide|water|freeze|leak|motion|occupancy/,Cl=["battery","battery_charging","tamper","connectivity","update","power","plug","running","moving","light","carbon_monoxide","moisture","cold","motion","occupancy","presence","vibration"],na=new RegExp(["cpu|chip|soc|processor|board|internal|battery|device_temp|mcu|pcb|heat_?sink","freezer|fridge|refrigerator|oven|cooler|probe","water|pool|hot_?tub|dhw|boiler(?!_room)|furnace(?!_room)|supply|return|exhaust|extract|flue|buffer|solar_|collector","compressor|condenser|evaporator|inverter|charger|connector|evse|wallbox","outdoor|outside|dew|feels|apparent|forecast|setpoint|setting|target","(^|_)(spa|heaters?|handle)(_|\\d|$)"].join("|")),mt=["kidde","kidde_homesafe"],ol=new Set(["zooz","zen16","zen17","zen55","kidde","ecolink","ring","relay","universal","smoke","heat","alarm","listener","detector","sensor","node","input","firefighter","homesafe","the","module","contact","zwave","wave","signal"]),al=/zen\s*55|ff-?zwave|firefighter/i,Hl=/zen\s*1[67]\b|multi\s*relay|universal relay/i,nl=/\bheat\s*(alarm|detector|sensor)|\bhd135/i,Vl=new Set(["basement","cellar","crawlspace","crawl","utility","mechanical","boiler","furnace","attic","loft","kitchen","pantry","bedroom","nursery","office","study","den","living","lounge","family","dining","hall","hallway","landing","stairs","stairway","upstairs","downstairs","bathroom","laundry","mudroom","foyer","entry","entryway","porch","deck","patio","yard","garden","shed","workshop","barn","garage","closet","playroom","gym","sunroom","library","outdoor","outside"]),D7=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"],ut=C=>C.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"");function sl(C,i){return i==="\xB0C"?C*1.8+32:i==="K"?(C-273.15)*1.8+32:C}function Ll(C){if(C==null||C==="")return;if(C instanceof Date)return Number.isNaN(C.getTime())?void 0:new Date(C.getUTCFullYear(),C.getUTCMonth(),C.getUTCDate());let i=String(C).trim(),e=/^(\d{4})-(\d{1,2})(?:-(\d{1,2}))?/.exec(i);if(e)return new Date(Number(e[1]),Number(e[2])-1,Number(e[3]??1));if(e=/^(\d{4})[\s/.,-]*([a-z]{3})[a-z]*\.?(?:[\s/.,-]*(\d{1,2}))?$/i.exec(i),e&&D7.includes(e[2].toLowerCase()))return new Date(Number(e[1]),D7.indexOf(e[2].toLowerCase()),Number(e[3]??1));if(e=/^([a-z]{3})[a-z]*\.?[\s/.,-]*(?:(\d{1,2})[\s/.,-]+)?(\d{4})$/i.exec(i),e&&D7.includes(e[1].toLowerCase()))return new Date(Number(e[3]),D7.indexOf(e[1].toLowerCase()),Number(e[2]??1));if(e=/^(\d{1,2})[/.-](\d{4})$/.exec(i),e)return new Date(Number(e[2]),Number(e[1])-1,1);if(e=/^(\d{4})$/.exec(i),e)return new Date(Number(e[1]),0,1)}function Va(C){let i=new Map;for(let e of Object.values(C.entities??{})){if(!e.device_id||!e.entity_id.startsWith("binary_sensor."))continue;let t=C.states[e.entity_id];if(!t)continue;let r=e.entity_id.slice(14),o=t.attributes.device_class,a=C.devices?.[e.device_id],H=`${a?.model??""} ${a?.model_id??""}`,n=0;/overheat_detected$|heat_alarm|heat_detected/.test(r)||o==="heat"?n=Hl.test(H)?3:1:/hardwire_?smoke/.test(r)?n=2:(o==="smoke"||/smoke_detected$/.test(r))&&(n=1),n&&(al.test(H)&&(n+=1),nl.test(`${a?.name_by_user??""} ${a?.name??""}`)&&(n+=2),i.set(e.device_id,Math.max(i.get(e.device_id)??0,n)))}return[...i.entries()].filter(([,e])=>e>=2).sort((e,t)=>t[1]-e[1]).map(([e])=>e)}var z7=class extends v1{constructor(){super(...arguments);this.primaryRole="alarm";this.viewBox=u3;this.defaultName="Kidde HD135F Heat Alarm";this.roleSpecs={alarm:{domains:["binary_sensor"],patterns:[/overheat_detected$/,/heat_(alarm|detected)/,/hardwire_?smoke/,/(^|_)interconnect/,/smoke_detected$/,/smoke_alarm$/],names:[/heat|hardwire|interconnect|hd135/i],deviceClasses:["heat","smoke","safety","sound","problem","door","opening","window","garage_door"],filter:e=>!il.test(e.objectId)&&!Cl.includes(String(e.state?.attributes.device_class??"")),anyOfDomain:!0},test:{domains:["button"],keys:["test"],patterns:[/(^|_)test$/],names:[/\btest\b/i],filter:e=>!/ping|identify|idle|reset|restart|reboot|clear/.test(e.objectId)},hush:{domains:["button"],keys:["hush"],patterns:[/(^|_)(hush|silence)$/],names:[/hush|silence/i]},battery:{domains:["sensor","binary_sensor"],deviceClasses:["battery"],units:["%"],patterns:[/battery(_level)?$/,/battery_state$/]},battery_low:{domains:["binary_sensor"],deviceClasses:["battery"],patterns:[/low_battery|battery_low|replace_battery/]},problem:{domains:["binary_sensor"],deviceClasses:["problem"],patterns:[/fault|problem|end_of_life|malfunction/],filter:e=>!/battery|test/.test(e.objectId)},tamper:{domains:["binary_sensor"],deviceClasses:["tamper"],patterns:[/tamper|cover_removed/]},connectivity:{domains:["binary_sensor","sensor"],keys:["node_status"],deviceClasses:["connectivity"],patterns:[/node_status$/,/(^|_)online$/,/connectivity$/]},power:{domains:["binary_sensor"],deviceClasses:["power","plug"],patterns:[/ac_power|mains|ac_present|power_status/],names:[/\bac\b|mains/i],filter:e=>!/disconnect|lost|fail|outage|off$/.test(e.objectId)},temperature:{domains:["sensor"],deviceClasses:["temperature"],units:["\xB0F","\xB0C","K"],patterns:[/temperature$/,/_temp$/],filter:e=>!na.test(e.objectId)&&e.reg?.entity_category!=="diagnostic"&&!mt.includes(e.reg?.platform??"")}};this.period=30+Math.random()*10;this.phase=Math.random()*this.period;this.tempNearby=!1;this.confirmUntil=0;this.timers=new Set}static getConfigElement(){return document.createElement("kidde-hd135f-card-editor")}static getStubConfig(e){try{let t=e?.entities?Va(e):[];if(t.length)return{device:t[0]}}catch{}return{demo:!0}}getCardSize(){return 7}demoFixture(){return aa()}hasPower(){return!1}isOn(){return this.mode()!=="offline"}defaultDevice(e){return Va(e)[0]}afterResolve(e){if(this.tempNearby=!1,this.roles.temperature)return;let t=this.roles.alarm;if(t&&mt.includes(e.entities?.[t]?.platform??""))return;let r=this.nearbyTemperature(e);r&&(this.roles.temperature=r,this.tempNearby=!0)}nearbyTemperature(e){let t=this.roles.alarm,r=t?e.entities?.[t]:void 0,o=r?.device_id??this.deviceId,a=o?e.devices?.[o]:void 0,H=r?.area_id??a?.area_id??void 0,n=a?.name_by_user||a?.name||String(this.ent("alarm")?.attributes.friendly_name??""),V=ut(n).split("_").find(d=>d.length>=4&&!ol.has(d)),s=new Set(ut(`${n} ${H&&e.areas?.[H]?.name||""}`).split("_")),L,l=0;for(let[d,p]of Object.entries(e.states)){if(!d.startsWith("sensor.")||p.attributes.device_class!=="temperature"||!["\xB0F","\xB0C","K"].includes(String(p.attributes.unit_of_measurement)))continue;let c=d.slice(7);if(na.test(c))continue;let m=e.entities?.[d];if(m?.entity_category==="diagnostic"||o&&m?.device_id===o||mt.includes(m?.platform??"")||ut(`${c} ${String(p.attributes.friendly_name??"")}`).split("_").some(A=>Vl.has(A)&&!s.has(A)))continue;let u=m?.area_id??(m?.device_id?e.devices?.[m.device_id]?.area_id:void 0),x=0;H&&u===H&&(x+=10),V&&c.startsWith(`${V}_`)&&(x+=6),x&&(m?.hidden&&(x-=2),/(^|_)(air|room|ambient|ceiling)(_|$)/.test(c)&&(x+=1),x>l&&(L=d,l=x))}return l>=6?L:void 0}later(e){let t=setTimeout(()=>{this.timers.delete(t),this.bump()},e);this.timers.add(t)}disconnectedCallback(){super.disconnectedCallback();for(let e of this.timers)clearTimeout(e);this.timers.clear()}willUpdate(e){super.willUpdate(e),this.trackGuidedTest();let t=this.ent("test")?.state,r=this.remoteTestAge();t&&t!==this.testSeen&&r!==void 0&&r>=0&&r<E7&&(this.testSeen=t,this.later(E7-r+200))}trackGuidedTest(){let e=this.guided;if(!e)return;let t=Date.now();if(e.done){t-(e.at??t)>pt&&(this.guided=void 0);return}let r=this.st("alarm")==="on";r&&!e.on&&(e.on=t),!r&&e.on?(e.off=t,e.done="pass",e.at=t,this.later(pt+100)):!e.on&&t-e.start>Ha&&(e.done="timeout",e.at=t,this.later(pt+100))}guidedRunning(){return!!this.guided&&!this.guided.done}remoteTestAge(){let e=this.ent("test"),t=e?Date.parse(e.state):NaN;return this.pending("test",!1)?0:Number.isFinite(t)?Date.now()-t:void 0}remoteTesting(){let e=this.remoteTestAge();return e!==void 0&&e>=-5e3&&e<E7}userUnit(){return this.h?.config?.unit_system?.temperature==="\xB0C"?"\xB0C":"\xB0F"}tempF(){let e=this.ent("temperature");if(!G(e))return;let t=parseFloat(e.state);if(Number.isFinite(t))return sl(t,e.attributes.unit_of_measurement??this.userUnit())}inUnit(e){return this.userUnit()==="\xB0C"?(e-32)/1.8:e}fmtTemp(e){let t=this.inUnit(e);return this.fmt(t,Math.abs(t)<100&&this.userUnit()==="\xB0C"?1:0)}tripText(){return this.userUnit()==="\xB0C"?"57\xA0\xB0C":`${s4}\xA0\xB0F`}acPower(){let e=this.ent("power");return G(e)?e.state==="on":!0}bridgeOffline(){let e=this.ent("alarm");if(!G(e))return!0;let t=this.ent("connectivity");return t?t.entity_id.startsWith("sensor.")?t.state==="dead":t.state==="off":!1}mode(){let e=this.ent("alarm");if(!e||this.bridgeOffline())return"offline";let t=this.tempF();return e.state==="on"?t!==void 0&&t>=rl?"alarm":this.guidedRunning()||this.remoteTesting()?"test":t===void 0?"alarm":"sounding":this.remoteTesting()?"test":"standby"}heat(){let e=this.tempF();return e===void 0||e<=95?0:Math.min(1,(e-95)/55)}bridgeName(){let e=this.h,t=this.eid("alarm"),r=t?e?.entities?.[t]:void 0,o=r?.device_id?e?.devices?.[r.device_id]:void 0,a=o?.model&&o?.manufacturer?`${o.manufacturer} ${o.model}`.replace(/\s*\(.*\)$/,""):"";if(a&&a.length<=20)return a;let H=o?.model_id&&o.model_id.length<=12?o.model_id:void 0;return H&&o?.manufacturer?`${o.manufacturer} ${H}`:o?.name_by_user||o?.name||a||"the bridge"}replaceBy(){let e=Ll(this._config?.date_code);if(!(!e||Number.isNaN(e.getTime())))return new Date(e.getFullYear()+10,e.getMonth(),e.getDate())}monthYear(e){try{return e.toLocaleDateString(this.h?.locale?.language||void 0,{month:"short",year:"numeric"})}catch{return`${D7[e.getMonth()]} ${e.getFullYear()}`}}clock(e){try{return new Date(e).toLocaleTimeString(this.h?.locale?.language||void 0,{hour:"numeric",minute:"2-digit"})}catch{return new Date(e).toTimeString().slice(0,5)}}batteryInfo(){let e=this.ent("battery"),t=this.isTrue("battery_low");if(!G(e))return{low:t};if(e.entity_id.startsWith("binary_sensor."))return{low:t||e.state==="on",entity:e};let r=parseFloat(e.state);return{pct:Number.isFinite(r)?r:void 0,low:t||Number.isFinite(r)&&r<=20,entity:e}}where(){let e=this.ent("temperature");if(!e)return"";let t=this.h,r=t?.entities?.[e.entity_id],o=r?.device_id?t?.devices?.[r.device_id]:void 0,a=r?.area_id??o?.area_id;return(a?t?.areas?.[a]?.name:void 0)||o?.name_by_user||o?.name||"Nearby"}statusText(){let e=this.ent("alarm");if(!e)return"Not found";let t=this.mode(),r=this.tempF();switch(t){case"offline":return e.state==="unknown"?"Waiting for the first report":"No signal from the bridge";case"alarm":return r!==void 0?`Heat alarm \xB7 ${this.fmtTemp(r)}\xA0${this.userUnit()} nearby`:"Alarm sounding";case"sounding":return"Sounding \xB7 set off on the interconnect";case"test":return"Test \xB7 alarms sounding"}return this.guidedRunning()?"Test \xB7 waiting for the alarm":["Standby",this.acPower()?"AC power":"battery backup"].join(" \xB7 ")}alerts(){let e=[];if(!this.ent("alarm"))return e;let r=this.mode(),o=this.tempF(),a=this.bridgeName();r==="alarm"?e.push({icon:MC,tone:"error",text:o!==void 0?`Heat alarm: the air at the alarm is above ${this.tripText()}. Check for fire; if there is one, get out and call the fire department.`:"The alarm is sounding. Check for fire; if there is one, get out and call the fire department."}):r==="sounding"?e.push({icon:Le,tone:"error",text:`Every alarm on the interconnect is sounding, but ${this.where().toLowerCase()==="nearby"?"the air here":this.where()} reads ${this.fmtTemp(o??0)}\xA0${this.userUnit()}, so another alarm (or a test) probably set it off. Check the other alarms.`}):r==="test"?e.push({icon:J1,tone:"info",text:this.guidedRunning()?"Test received: the alarm reached Home Assistant. Let go of TEST; the horns stop a few seconds later.":"Test running: every alarm on the interconnect sounds for a few seconds."}):r==="offline"&&e.push({icon:b1,tone:"warn",text:`${a} isn't reporting, so this card can't see the alarm. The alarm itself still works on its own.`});let H=this.guided;if(H&&r!=="test"&&r!=="alarm")if(!H.done)e.push({icon:t6,tone:"info",text:"Press and hold TEST on the alarm for 5\xA0seconds. Every alarm on the interconnect sounds; the card waits up to 2\xA0minutes for it to arrive."});else if(H.done==="pass"){let s=H.on!==void 0&&H.off!==void 0?Math.round((H.off-H.on)/1e3):void 0;e.push({icon:J1,tone:"info",text:`Test passed at ${this.clock(H.off??Date.now())}: the alarm reached Home Assistant${s?`, sounded for ${s}\xA0s`:""} and reset.`})}else e.push({icon:b1,tone:"warn",text:`No alarm reached Home Assistant. If the horn sounded, check the relay module and ${a}; if it didn't, check the alarm's power and battery.`});this.acPower()||e.push({icon:Y3,tone:"warn",text:"No AC power: the alarm is running on its 9\xA0V backup battery."}),r!=="alarm"&&o!==void 0&&o>ct&&o<s4&&e.push({icon:f2,tone:"warn",text:`${this.fmtTemp(o)}\xA0${this.userUnit()} here is above the ${this.userUnit()==="\xB0C"?"38\xA0\xB0C":"100\xA0\xB0F"} the alarm is rated for at the ceiling, so it may sound.`}),o!==void 0&&o<32&&r==="standby"&&e.push({icon:J1,tone:"info",text:"Below freezing the TEST button may not set the alarm off. Test with a hair dryer about 1\xA0ft from the sensor instead."});let n=this.batteryInfo();if(n.low&&e.push({icon:r5,tone:"warn",text:`${a} battery is low${n.pct!==void 0?` (${this.fmt(n.pct)}\xA0%)`:""}. Replace it so alarms keep reaching Home Assistant.`}),this.isTrue("problem")){let s=String(this.ent("problem")?.attributes.friendly_name??"The bridge");e.push({icon:b1,tone:"warn",text:`${s}: problem reported.`})}this.isTrue("tamper")&&e.push({icon:b1,tone:"warn",text:`${a}: cover removed or tampered with.`});let V=this.replaceBy();if(V){let s=(V.getTime()-Date.now())/864e5;s<0?e.push({icon:h0,tone:"error",text:`Past its 10-year life (${this.monthYear(V)}). Replace the alarm.`}):s<365&&e.push({icon:h0,tone:"warn",text:`Replace the alarm by ${this.monthYear(V)}, 10 years after its date code.`})}return e}stats(){let e=[],t=this.mode(),r=this.tempF(),o=this.ent("temperature");o&&e.push({key:"temp",icon:f2,label:this.tempNearby?this.where():"Temperature",value:r===void 0?"\u2014":this.fmtTemp(r),unit:r===void 0?void 0:this.userUnit(),sub:`Alarm at ${this.tripText()}`,tone:r===void 0?void 0:r>=s4?"error":r>ct?"warn":void 0,entity:o.entity_id});let a={offline:"No signal",standby:"Quiet",alarm:"Sounding",sounding:"Sounding",test:"Test"};if(e.push({key:"alarm",icon:t==="standby"?Le:Y5,label:"Alarm",value:a[t],sub:`via ${this.bridgeName()}`,tone:t==="standby"?"good":t==="alarm"||t==="sounding"?"error":t==="offline"?"warn":void 0,entity:this.eid("alarm")}),this.ent("power")){let V=this.acPower();e.push({key:"ac",icon:V?Q5:Y3,label:"Power",value:V?"AC":"Battery",sub:V?"Green LED on":"9\xA0V backup",tone:V?void 0:"warn",entity:this.eid("power")})}let H=this.batteryInfo();H.entity&&e.push({key:"bat",icon:H.low?r5:U3,label:"Battery",value:H.pct!==void 0?this.fmt(H.pct):H.low?"Low":"OK",unit:H.pct!==void 0?"%":void 0,sub:this.bridgeName(),tone:H.low?"warn":void 0,entity:H.entity.entity_id});let n=this.replaceBy();if(n){let V=(n.getTime()-Date.now())/864e5;e.push({key:"life",icon:h0,label:"Replace by",value:this.monthYear(n),sub:"10 years from date code",tone:V<0?"error":V<365?"warn":void 0})}return e}view(){let e=this.mode(),t=this.guided,r=e==="alarm"||e==="test"&&this.guidedRunning();return{ac:this.acPower(),red:r?"rapid":"standby",heat:this.heat(),cueTest:!!t&&!t.done&&!t.on,period:this.period,phase:this.phase,dark:this.dark}}renderStage(){return Ca(this.view(),this.uid)}renderOverlay(){let e=this.mode(),t=this.tempF(),r=!!this.ent("temperature"),o=e==="alarm"||e==="sounding"||e==="test",a=32,H=150,n=V=>`${(Math.max(0,Math.min(1,(V-a)/(H-a)))*100).toFixed(1)}%`;return v`${r?v`<div class="hero left">
          <div class="big ${t!==void 0&&t>=s4?"hot":""}">
            ${t===void 0?"\u2014":this.fmtTemp(t)}<span class="u">${this.userUnit()}</span>
          </div>
          <div class="cap">${this.where()}</div>
          <div class="kd-gauge" title=${`Alarm at ${this.tripText()}`}>
            <div class="fill ${t!==void 0&&t>=s4?"hot":t!==void 0&&t>ct?"warm":""}" style=${`width:${t===void 0?"0%":n(t)}`}></div>
            <div class="trip" style=${`left:${n(s4)}`}></div>
          </div>
          <div class="cap2">Alarm at ${this.tripText()}</div>
        </div>`:b}
    ${o?v`<div class="kd-horn ${e==="test"?"test":""}">${R(Y5)}<span>Horn sounding · 85\u00a0dB</span></div>`:b}`}renderControls(){let e=this.mode(),t=this.eid("test"),r=Date.now()<this.confirmUntil,o=this.guided,a=e==="alarm"||e==="sounding"||e==="test",H;if(t)H=v`<button
        class="chip ${r?"confirm":""}"
        title="Sounds every alarm on the interconnect"
        @click=${()=>this.pressTest()}
      >
        ${R(t6)} ${r?"Sound every alarm? Tap again":"Test"}
      </button>`;else{let s=!!o&&!o.done;H=v`<button
        class="chip ${s?"on":""}"
        title="Watch for the alarm while you press TEST on it"
        @click=${()=>this.guidedTest()}
      >
        ${R(t6)} ${s?"Cancel test":"Test"}
        ${s?v`<span class="state">${o?.on?"Received":"Waiting"}</span>`:b}
      </button>`}let n=this.eid("hush")&&a?v`<button class="chip" title="Hush the smart alarm (the HD135F has no hush)" @click=${()=>this.press("hush")}>
            ${R(f0)} Hush
          </button>`:b;return v`<div class="chips">${H}${n}</div>
      <div class="hint">${t?"Test sounds every alarm on the interconnect for a few seconds.":"Test weekly: press and hold TEST on the alarm for 5\xA0seconds. Every alarm on the interconnect sounds."}</div>`}pressTest(){let e=this.eid("test");e&&(Date.now()<this.confirmUntil?(this.confirmUntil=0,this.setPending("test",!0,E7),this.later(E7+200),this.call("button","press",{entity_id:e})):(this.confirmUntil=Date.now()+4e3,this.later(4100),this.bump()))}guidedTest(){this.guided&&!this.guided.done?this.guided=void 0:(this.guided={start:Date.now()},this.later(Ha+200)),this.bump()}press(e){let t=this.eid(e);t&&this.call("button","press",{entity_id:t})}};z7.styles=[_1,k1,U`${R1(oa)}`,U`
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
    `];var $0=.4765625,L4=41/64,k0=class{constructor(i,e){this.w=i;this.h=e;this.d=new Uint8Array(i*e)}get(i,e){return i>=0&&e>=0&&i<this.w&&e<this.h?this.d[e*this.w+i]:0}set(i,e,t=1){i=Math.round(i),e=Math.round(e),i>=0&&e>=0&&i<this.w&&e<this.h&&(this.d[e*this.w+i]=t)}rect(i,e,t,r,o=1){for(let a=0;a<r;a++)for(let H=0;H<t;H++)this.set(i+H,e+a,o)}blit(i,e,t){for(let r=0;r<i.h;r++)for(let o=0;o<i.w;o++)i.d[r*i.w+o]&&this.set(e+o,t+r)}clear(){this.d.fill(0)}},$6=class extends k0{constructor(){super(128,64)}};function vt(C){let i=Math.max(...C.map(t=>t.length)),e=new k0(i,C.length);return C.forEach((t,r)=>{for(let o=0;o<t.length;o++)t[o]==="#"&&e.set(o,r)}),e}var pa={w:18,h:24,v:5,b:4,mid:9,gap:4,flag:4},ma={w:12,h:16,v:3,b:3,mid:6,gap:3,flag:2};function ll(C,i){let{w:e,h:t,v:r,b:o,mid:a}=C,H=[0,0,e,o],n=[0,a,e,o],V=[0,t-o,e,o],s=[0,0,r,t],L=[e-r,0,r,t],l=[0,0,r,a+o],d=[e-r,0,r,a+o],p=[0,a,r,t-a],c=[e-r,a,r,t-a],m=e,f;switch(i){case"0":f=[H,V,s,L];break;case"1":m=C.flag+r,f=[[C.flag,0,r,t],[0,0,C.flag,o]];break;case"2":f=[H,d,n,p,V];break;case"3":f=[H,L,[r,a,e-r,o],V];break;case"4":f=[l,n,[e-r,o,r,t-o]];break;case"5":f=[H,l,n,c,V];break;case"6":f=[H,s,n,c,V];break;case"7":f=[H,L,[0,0,r,a]];break;case"8":f=[H,n,V,s,L];break;case"9":f=[H,l,L,n,V];break;case".":m=r,f=[[0,t-o,r,o]];break;case":":m=r-1,f=[[0,a-o-1,r-1,o],[0,t-o*2-1,r-1,o]];break;case"-":m=Math.round(e*.72),f=[[0,a,m,o]];break;case"+":{m=Math.round(e*.72);let x=Math.round((m-r)/2);f=[[0,a,m,o],[x,a-o,r,o*3]];break}case" ":f=[];break;case"\xB0":return vt([".#######.","#########","#########","###...###","###...###","#########","#########",".#######."]);default:return}let u=new k0(m,t);for(let[x,A,h,y]of f)u.rect(x,A,h,y);return u}var Ml={a:"3:.#####.|.....##*2|.######|##...##*2|.######",b:"0:##.....*3|######.|##...##*5|######.",c:"3:.#####|##....*5|.#####",d:"0:.....##*3|.######|##...##*5|.######",e:"3:.#####.|##...##*2|#######|##.....*2|.######",f:"0:..####|.##...*2|#####.|.##...*6",g:"3:.######|##...##*5|.######|.....##*2|.#####.",h:"0:##.....*3|######.|##...##*6",i:"1:##|..|##*7",j:"1:..##|....|..##*9|###.",k:"0:##.....*3|##...##|##..##.|##.##..|####...|##.##..|##..##.|##...##",l:"0:##*10",m:"3:#########.|##..##..##*6",n:"3:######.|##...##*6",o:"3:.#####.|##...##*5|.#####.",p:"3:######.|##...##*5|######.|##.....*3",q:"3:.######|##...##*5|.######|.....##*3",r:"3:######|##..##|##....*5",s:"3:.######|##.....*2|.#####.|.....##*2|######.",t:"0:.##...*3|#####.|.##...*5|..####",u:"3:##...##*6|.######",v:"3:##...##*4|.##.##.*2|..###..",w:"3:##......##*2|##..##..##*4|.########.",x:"3:##...##*2|.##.##.|..###..|.##.##.|##...##*2",y:"3:##...##*6|.######|.....##*2|.#####.",z:"3:#######|.....##|....##.|..###..|.##....|##.....|#######",A:"0:.#####.|##...##*3|#######|##...##*5",B:"0:######.|##...##*3|######.|##...##*4|######.",C:"0:.######|##.....*8|.######",D:"0:######.|##...##*8|######.",E:"0:#######|##.....*3|######.|##.....*4|#######",F:"0:#######|##.....*3|######.|##.....*5",G:"0:.######|##.....*3|##..###|##...##*4|.######",H:"0:##...##*4|#######|##...##*5",I:"0:######|..##..*8|######",J:"0:.....##*8|##...##|.#####.",K:"0:##...##|##..##.|##.##..|####...|###....|####...|##.##..|##..##.|##...##*2",L:"0:##.....*9|#######",M:"0:###....###|####..####|##.####.##|##..##..##|##......##*6",N:"0:##....##|###...##|####..##|##.##.##|##..####|##...###|##....##*4",O:"0:.#####.|##...##*8|.#####.",P:"0:######.|##...##*3|######.|##.....*5",Q:"0:.#####.|##...##*6|##.#.##|##..##.|.###.##",R:"0:######.|##...##*3|######.|##.##..|##..##.|##...##*3",S:"0:.######|##.....*3|.#####.|.....##*4|######.",T:"0:########|...##...*9",U:"0:##...##*9|.#####.",V:"0:##...##*6|.##.##.*2|..###..*2",W:"0:##......##*4|##..##..##*4|##.####.##|.###..###.",X:"0:##...##*2|.##.##.*2|..###..*2|.##.##.*2|##...##*2",Y:"0:##....##*2|.##..##.*2|..####..|...##...*5",Z:"0:#######|.....##|....##.*2|...##..|..##...|.##....*2|##.....|#######","(":"0:.##|##.*10|.##",")":"0:##.|.##*10|##.","%":"0:###....##|#.#...##.|###...##.|.....##..|....##...|...##....|..##.....|.##...###|.##...#.#|##....###",".":"8:##*2",":":"3:##*2|..*3|##*2","-":"6:#####","+":"4:..##..*2|######|..##..*2","/":"0:....##*2|...##.*2|..##..*2|.##...*2|##....*2"," ":"0:...."},dl=13,ht=new Map;function sa(C){if(ht.has(C))return ht.get(C);let i=Ml[C],e;if(i){let[t,r]=i.split(":"),o=[];for(let H of r.split("|")){let[n,V]=H.split("*");for(let s=0;s<Number(V??1);s++)o.push(n)}let a=o[0].length;e=new k0(a,dl),o.forEach((H,n)=>{for(let V=0;V<H.length;V++)H[V]==="#"&&e.set(V,Number(t)+n)})}return ht.set(C,e),e}var At=new Map;function ua(C,i){if(C==="small")return sa(i)??sa(i.toLowerCase());let e=`${C}${i}`;return At.has(e)||At.set(e,ll(C==="big"?pa:ma,i)),At.get(e)}function ha(C){return C==="big"?pa.gap:C==="med"?ma.gap:2}function ft(C,i){let e=0,t=0;for(let r of i){let o=ua(C,r);o&&(e+=o.w,t++)}return t?e+ha(C)*(t-1):0}function Aa(C,i,e,t,r){let o=ha(i),a=t;for(let H of e){let n=ua(i,H);n&&(C.blit(n,a,r),a+=n.w+o)}return a-o}function w0(C,i,e,t,r,o){let a=ft(i,e),H=o==="left"?t:o==="center"?Math.round(t-a/2):t-a;Aa(C,i,e,H,r)}function I7(C,i,e,t=C/2,r=i/2){let o=new k0(C,i);for(let a=0;a<i;a++)for(let H=0;H<C;H++){let n=(H+.5-t)*$0,V=(a+.5-r)*L4;e(n,V)&&o.set(H,a)}return o}function cl(C,i,e,t,r,o){let a=r-e,H=o-t,n=Math.max(0,Math.min(1,((C-e)*a+(i-t)*H)/(a*a+H*H)));return Math.hypot(C-e-n*a,i-t-n*H)}function La(C,i,e,t){return(r,o)=>{let a=Math.hypot(r,o);if(a<=C)return!0;if(a<i||a>e)return!1;for(let H=0;H<8;H++){let n=H*Math.PI/4,V=Math.cos(n),s=Math.sin(n);if(cl(r,o,V*i,s*i,V*e,s*e)<=t/2)return!0}return!1}}function pl(C=1){let i=[[-.6,-1.9,5],[-5.7,1.1,3],[4.5,.2,3.9]];return(e,t,r=0)=>{if(e/=C,t/=C,t>4.1+r)return!1;for(let[o,a,H]of i)if(Math.hypot(e-o,t-a)<=H+r)return!0;return t>=.9-r&&e>=-5.7&&e<=4.5}}var N7=50,W7=40,la=new Map;function ml(C){let i=la.get(C);if(i)return i;let e=pl(),t;switch(C){case"clear":t=I7(N7,W7,La(4.1,6.1,8.9,1.15),25,18);break;case"partly":{let r=La(3.4,5,7.3,1);t=I7(N7,W7,(o,a)=>{let H=o-2.9,n=a-3.6;return e(H,n)?!0:e(H,n,.9)?!1:r(o+4.6,a+3.5)},25,17);break}case"cloudy":t=I7(N7,W7,(r,o)=>e(r,o),25,20);break;case"rain":case"thunder":case"snow":{if(t=I7(N7,W7,(r,o)=>e(r,o),25,13),C==="rain"||C==="thunder"){let r=C==="rain"?[-7,-2.5,2,6.5]:[-8,6.5];for(let o of r)for(let a=0;a<5;a++){let H=22+a*3+(o>0?1:0),n=25+o/$0-a*1.4;t.set(n,H),t.set(n-.6,H+1)}}if(C==="thunder"){let r=[[-.2,-.8],[2.6,-.8],[1,2.9],[3,2.9],[-2.4,9.6],[-.9,4.6],[-2.8,4.6]],o=(a,H)=>{let n=!1;for(let V=0,s=r.length-1;V<r.length;s=V++){let[L,l]=r[V],[d,p]=r[s];l>H!=p>H&&a<(d-L)*(H-l)/(p-l)+L&&(n=!n)}return n};t.blit(I7(N7,W7,o,25,20),0,0)}if(C==="snow"){let r=[[13,25],[24,24],[35,25],[18,31],[30,32],[12,36],[23,37],[36,36]];for(let[o,a]of r)t.set(o,a),t.set(o-1,a),t.set(o+1,a),t.set(o,a-1),t.set(o,a+1)}break}}return la.set(C,t),t}var Ma=vt(["...#########...##...",".############.####..","#############.#####.","#############..####.",".###.....####.####..","..........###..##..."]);function ul(C){let i=new k0(C.w,C.h);for(let e=0;e<C.h;e++)for(let t=0;t<C.w;t++)C.get(t,e)&&i.set(t,C.h-1-e);return i}var da=vt(["##############..","##..........##..","##..........####","##..........####","##..........##..","##############.."]);function k6(C,i){if(i==="kg")return(Math.round(C*10)/10).toFixed(1);let e=i==="st"?C*14:C,t=Math.round(e*5)/5;if(i==="lb")return t.toFixed(1);let r=Math.floor(t/14+1e-6),o=t-r*14;return`${r}:${o<9.95?" ":""}${o.toFixed(1)}`}var ca=C=>C==="st"?"st lb":C;function xt(C,i){switch(C.clear(),i.kind){case"weight":{i.name&&Aa(C,"small",i.name,1,2),w0(C,"small",ca(i.unit),64,2,"center"),i.digits!==void 0&&w0(C,"big",i.digits,ft("big",i.digits)>110?127:111,23,"right"),i.battery==="low"?C.blit(da,1,55):i.battery==="low-off"&&(C.blit(da,1,55),C.rect(4,57,3,2));break}case"value":w0(C,"small",i.label,64,2,"center"),w0(C,"big",i.value??"--.-",64,23,"center");break;case"trend":w0(C,"small",ca(i.unit),64,2,"center"),i.delta&&w0(C,"med",i.delta,126,17,"right"),hl(C,i.points,i.unit);break;case"steps":{C.blit(Ma,62,2),C.blit(ul(Ma),46,10);let e=i.steps===void 0?"----":String(Math.max(0,Math.round(i.steps))),t=ft("big",e)<=124;w0(C,t?"big":"med",e,64,t?23:27,"center");let r=22,o=84,a=i.steps===void 0?0:Math.max(0,Math.min(1,i.steps/Math.max(1,i.goal))),H=Math.round(o*a);C.rect(r,54,o,1),C.rect(r,52,H,5);break}case"weather":i.slots.forEach((e,t)=>{let r=t===0?32:96;C.blit(ml(e.icon),r-25,0),e.temp!==void 0&&w0(C,"med",`${Math.round(e.temp)}\xB0`,r,46,"center")});break}}function hl(C,i,e){let t=i.length;if(!t)return;let r=35,o=56,a=Math.min(...i),H=Math.max(...i),n=e==="kg"?1:2;if(H-a<n){let l=(H+a)/2;a=l-n/2,H=l+n/2}let V=t>1?119/(t-1):0,s=i.map((l,d)=>Math.round(t>1?1+d*V:61)),L=i.map(l=>Math.round(o-(l-a)/(H-a)*(o-r)));for(let l=0;l+1<t;l++){let d=(s[l]+3)*$0,p=(L[l]+2)*L4,c=(s[l+1]+3)*$0,m=(L[l+1]+2)*L4,f=Math.hypot(c-d,m-p),u=Math.max(1,Math.round(f/1.3));for(let x=1;x<u;x++){let A=Math.round((d+(c-d)*x/u)/$0-.5),h=Math.round((p+(m-p)*x/u)/L4-.5),y=(_,w)=>A>=_-1&&A<=_+6&&h>=w-1&&h<=w+4;y(s[l],L[l])||y(s[l+1],L[l+1])||C.set(A,h)}}for(let l=0;l<t;l++)C.rect(s[l],L[l],6,4)}function fa(C,i,e){let t="";for(let r=0;r<64;r++){let o=0;for(;o<128;){let a=C[r*128+o];if(a>i&&a<=e){let H=o+1;for(;H<128;){let n=C[r*128+H];if(!(n>i&&n<=e))break;H++}t+=`M${o} ${r}h${H-o}v1h${o-H}z`,o=H}else o++}}return t}var va={w:1247,h:1123},M4=[560,400],A3=325,Al=15,D1=A3/2,xa={w:4.3},ga={y:152.5,h:20},l4={r:46.5/2},h3={x:D1-66.5/2,y:16.3,w:66.5,h:44,r:2},ba={x:D1-61/2,y:h3.y+(h3.h-41)/2},gt={y:308.3,w:27.5,size:7},Sa=360/A3,fl=M4[0]-360-16,vl=20,ya={black:{glass:[[0,"#55627a"],[.42,"#4b5668"],[.6,"#3f4858"],[.8,"#2f3542"],[1,"#1d212a"]],strip:["#000",.55],window:"#0b0c0e",logo:"#7f848d",rim:"#14171b",hairline:["rgba(235,240,246,0.85)","rgba(200,208,218,0.35)"],sheen:1},white:{glass:[[0,"#f0f1f3"],[.5,"#eaebed"],[1,"#dfe0e3"]],strip:["#fff",.5],window:"#060606",logo:"#9d9d9d",rim:"#b4b8bd",hairline:["rgba(255,255,255,0.95)","rgba(255,255,255,0.6)"],sheen:.55}},O6=(C=0)=>{let i=Al-C,e=C,t=A3-C;return`M${e+i} ${e}H${t-i}A${i} ${i} 0 0 1 ${t} ${e+i}V${t-i}A${i} ${i} 0 0 1 ${t-i} ${t}H${e+i}A${i} ${i} 0 0 1 ${e} ${t-i}V${e+i}A${i} ${i} 0 0 1 ${e+i} ${e}Z`};function xl(){let C=[],e=l4.r+.2;for(let t=0;t<120;t++){let r=t/120*Math.PI*2,o=(t+1.6)/120*Math.PI*2,a=(r+o)/2,H=166+50*Math.cos(3*(a-15*Math.PI/180))+6*Math.cos(a-.9),n=Math.round(Math.max(0,Math.min(255,H))),V=`M${D1} ${D1}L${(D1+e*Math.cos(r)).toFixed(2)} ${(D1+e*Math.sin(r)).toFixed(2)}A${e} ${e} 0 0 1 ${(D1+e*Math.cos(o)).toFixed(2)} ${(D1+e*Math.sin(o)).toFixed(2)}Z`;C.push([V,`rgb(${n},${n},${Math.max(0,n-3)})`])}return C}var gl=xl(),bl=Array.from({length:46},(C,i)=>{let e=1.2+i*.48,t=Math.sin(i*12.9898)*43758.5453,r=t-Math.floor(t);return{r:e,light:r>.5,o:.03+r*.05}});function yl(C){let i=e=>`url(#${C(e)})`;return g`
    <!-- the disc stands a little proud of the glass -->
    <circle cx=${D1+.5} cy=${D1+1.3} r=${l4.r+.4} fill="#000" opacity="0.45" filter=${i("discShadow")} />
    <g clip-path=${i("discClip")}>
      ${gl.map(([e,t])=>g`<path d=${e} fill=${t} />`)}
      ${bl.map(e=>g`<circle cx=${D1} cy=${D1} r=${e.r} fill="none" stroke=${e.light?"#fff":"#000"} stroke-opacity=${e.o.toFixed(3)} stroke-width="0.22" />`)}
      <circle cx=${D1} cy=${D1} r=${l4.r} fill=${i("discDome")} />
    </g>
    <!-- turned edge: dark where it faces away from the light, bright where it catches it -->
    <circle cx=${D1} cy=${D1} r=${l4.r-.3} fill="none" stroke=${i("discRim")} stroke-width="0.7" />
    <circle cx=${D1} cy=${D1} r=${l4.r-.05} fill="none" stroke="#2a2d31" stroke-opacity="0.55" stroke-width="0.18" />`}function Sl(C,i){let e=o=>`url(#${i(o)})`,t=C.lcdStyle==="render",r=t?"#ffffff":"#eef5ff";return g`
    <g class="lcd" transform=${`translate(${ba.x} ${ba.y}) scale(${$0} ${L4})`}>
      <!-- the panel itself, dark without its backlight -->
      <rect width=${128} height=${64} fill=${t?"#0d0d0d":"#0e1014"} />
      <g class="lcd-bl" opacity="0">
        ${t?null:g`<rect width=${128} height=${64} fill=${e("backlight")} />`}
        <g filter=${t?"none":e("glow")}>
          <path class="lcd-l1" d="" fill=${r} fill-opacity="0.18" />
          <path class="lcd-l2" d="" fill=${r} fill-opacity="0.45" />
          <path class="lcd-l3" d="" fill=${r} fill-opacity="0.72" />
          <path class="lcd-l4" d="" fill=${r} />
        </g>
        ${t?null:g`<rect class="lcd-grid" width=${128} height=${64} fill=${e("grid")} opacity="0" />`}
      </g>
    </g>`}function _a(C,i){let e=V=>`${i}-${V}`,t=V=>`url(#${e(V)})`,r=ya[C.finish]??ya.black,o=O6(),a=C.dark?.62:.34,H=g`
    ${C.trace?null:g`
        <!-- floor shadow: a wide soft one and a tight contact line under the bevel -->
        <path d=${O6(-1)} transform="translate(0 7)" fill="#000" opacity=${a} filter=${t("shadowWide")} />
        <path d=${o} transform="translate(0 1.6)" fill="#000" opacity=${a+.1} filter=${t("shadowTight")} />`}

    <!-- tempered glass -->
    <path d=${o} fill=${t("glass")} />
    <path d=${o} fill=${t("falloff")} />
    <g clip-path=${t("glassClip")}>
      <!-- matte strips printed under the glass -->
      <rect x=${D1-xa.w/2} y="0" width=${xa.w} height=${A3} fill=${r.strip[0]} opacity=${r.strip[1]} />
      <rect x="0" y=${ga.y} width=${A3} height=${ga.h} fill=${r.strip[0]} opacity=${r.strip[1]} />
    </g>

    <!-- display window -->
    <rect x=${h3.x} y=${h3.y} width=${h3.w} height=${h3.h} rx=${h3.r} fill=${r.window} />
    ${Sl(C,e)}

    <!-- logotype, printed over the strip -->
    <text x=${D1} y=${gt.y} text-anchor="middle" textLength=${gt.w} lengthAdjust="spacingAndGlyphs"
      font-family="'Montserrat','Avenir Next','Avenir','Century Gothic','Helvetica Neue',Arial,sans-serif"
      font-size=${gt.size} font-weight="400" fill=${r.logo}>withings</text>

    ${yl(e)}

    <!-- the glass surface: a restrained sheen over everything under it -->
    <path d=${o} fill=${t("sheen")} opacity=${r.sheen} />
    <!-- polished bevel: a dark outer rim and a light hairline just inside it -->
    <path d=${O6(.35)} fill="none" stroke=${r.rim} stroke-width="0.7" />
    <path d=${O6(1.05)} fill="none" stroke=${t("hairline")} stroke-width="0.55" />`,n=`translate(141 146) scale(${967.5/A3} ${957.5/A3})`;return v`<svg viewBox=${C.trace?`0 0 ${va.w} ${va.h}`:`0 0 ${M4[0]} ${M4[1]}`}
    preserveAspectRatio="xMidYMid meet" role="img" aria-label="Withings Body+ scale, seen from above">
    <defs>
      <linearGradient id=${e("glass")} x1="0" x2="0" y1="0" y2="1">
        ${r.glass.map(([V,s])=>g`<stop offset=${V} stop-color=${s} />`)}
      </linearGradient>
      <!-- slightly darker towards the sides, as under a broad overhead light -->
      <radialGradient id=${e("falloff")} cx="0.5" cy="0.3" r="0.85">
        <stop offset="0.55" stop-color="#000" stop-opacity="0" />
        <stop offset="1" stop-color="#000" stop-opacity=${C.finish==="white"?.05:.18} />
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
        <stop offset="0" stop-color=${r.hairline[0]} />
        <stop offset="1" stop-color=${r.hairline[1]} />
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
      <clipPath id=${e("glassClip")}><path d=${o} /></clipPath>
      <clipPath id=${e("discClip")}><circle cx=${D1} cy=${D1} r=${l4.r} /></clipPath>
    </defs>
    <g transform=${C.trace?n:`translate(${fl} ${vl}) scale(${Sa})`}>${H}</g>
  </svg>`}function Za(C,i){let e=t=>C.querySelector(t);e(".lcd-bl")?.setAttribute("opacity",i.backlight.toFixed(3)),e(".lcd-grid")?.setAttribute("opacity",i.grid.toFixed(2)),i.paths.forEach((t,r)=>e(`.lcd-l${r+1}`)?.setAttribute("d",t))}function wa(C){let i=C.querySelector(".stage > svg");if(!i)return 0;let e=i.getBoundingClientRect().width,t=typeof devicePixelRatio=="number"?devicePixelRatio:1;return e/M4[0]*Sa*$0*t}var f3="demo_withings_account",$a="demo_withings_bodyplus",ka="demo_met_home",_l="weather.forecast_home",x2="sensor.withings_",Zl=`${x2}weight`,wl="sensor.body_battery",Oa=.45359237;function a0(C){let i=Math.sin(C*12.9898+78.233)*43758.5453;return i-Math.floor(i)}var o0=C=>(Math.round(C*100)/100).toFixed(2);function Ta(C,i){let e=C*i/100,t=C-e,r=.049*t;return{fat:e,lean:t,bone:r,muscle:t-r,water:.728*t}}function $l(C){let i=[],e=new Date(C);e.setHours(0,0,0,0);for(let t=60;t>=0;t--){if(t>0&&a0(t*3.1)<.16)continue;let r=e.getTime()-t*864e5+(6.5+a0(t*7.7)*1.4)*36e5;if(r>C-15*6e4)continue;let o=72.43+t*.03+(a0(t*1.37)-.5)*.55+Math.sin(t/6)*.18;i.push({t:r,kg:Math.round(o*100)/100})}return i}function kl(C,i,e,t){let r=[],o=Math.ceil(i/36e5)*36e5,a=0,H;for(let n=o;n+36e5<=e;n+=36e5){for(;a<C.length&&C[a].t<=n;)H=C[a++].kg;if(H===void 0)continue;let V=H,s=H,L=0,l=n,d=H;for(;a<C.length&&C[a].t<n+36e5;)L+=d*(C[a].t-l),l=C[a].t,d=C[a].kg,V=Math.min(V,d),s=Math.max(s,d),a++;L+=d*(n+36e5-l),H=d,r.push({start:n,end:n+36e5,mean:t(L/36e5),min:t(V),max:t(s)})}return r}function Ol(C){let i=[],e=Math.floor(C/36e5)*36e5;for(let t=0;t<48;t++){let r=new Date(e+t*36e5),o=r.getHours(),a=52+9*Math.sin((o-9)/24*2*Math.PI)+(a0(t)-.5)*2,H=o>=6&&o<12?o<9?"cloudy":"partlycloudy":o>=12&&o<19?"sunny":"clear-night";i.push({datetime:r.toISOString(),condition:H,temperature:Math.round(a),precipitation_probability:5,humidity:60})}return i}function Ra(C={}){let i=C.unit??"kg",e=f=>i==="lb"?f/Oa:f,t=Date.now(),r=$l(t),o=r[r.length-1].kg,a=19.2,H=Ta(o,a),n=i1(f3,"Withings","","Withings",{model:null,identifiers:[["withings","12345678"]]}),V=i1($a,"Withings","Body+","Body+",{via_device_id:f3,identifiers:[["withings","f998be4b9ccc9e136fd8cd8e8e344c31ec3b271d"]]}),s=i1(ka,"Met.no","Forecast","Forecast Home",{entry_type:"service"}),L=(f,u,x,A,h={})=>({entity_id:`${x2}${f}`,state:o0(e(x)),attributes:{friendly_name:`Withings ${u}`,unit_of_measurement:i,device_class:"weight",state_class:"measurement",...h},reg:{device_id:f3,translation_key:A}}),l=[L("weight","Weight",o),L("fat_mass","Fat mass",H.fat,"fat_mass"),L("fat_free_mass","Fat free mass",H.lean,"fat_free_mass"),L("muscle_mass","Muscle mass",H.muscle,"muscle_mass"),L("bone_mass","Bone mass",H.bone,"bone_mass"),L("hydration","Hydration",H.water,"hydration"),L("weight_goal","Weight goal",70,"weight_goal"),{entity_id:`${x2}fat_ratio`,state:o0(a),attributes:{friendly_name:"Withings Fat ratio",unit_of_measurement:"%",state_class:"measurement"},reg:{device_id:f3,translation_key:"fat_ratio"}},{entity_id:`${x2}height`,state:"1.78",attributes:{friendly_name:"Withings Height",unit_of_measurement:"m",device_class:"distance",state_class:"measurement"},reg:{device_id:f3,translation_key:"height"}},{entity_id:`${x2}steps_today`,state:"6412",attributes:{friendly_name:"Withings Steps today",unit_of_measurement:"steps",state_class:"total"},reg:{device_id:f3,translation_key:"activity_steps_today"}},{entity_id:`${x2}step_goal`,state:"10000",attributes:{friendly_name:"Withings Step goal",unit_of_measurement:"steps",state_class:"measurement"},reg:{device_id:f3,translation_key:"step_goal"}},{entity_id:wl,state:"high",attributes:{friendly_name:"Body+ Battery",device_class:"enum",options:["low","medium","high"]},reg:{device_id:$a,translation_key:"battery"}},{entity_id:_l,state:"partlycloudy",attributes:{friendly_name:"Forecast Home",temperature:51,temperature_unit:"\xB0F",humidity:62,supported_features:3},reg:{device_id:ka,platform:"met"}}],d=0,p=C.firstWeighIn??6,c=6412,m=0;return{platform:"withings",device:V,extraDevices:[n,s],entities:l,tick(f,u){d+=u,c+=u*(.6+a0(Math.floor(d))*1.6),f.set(`${x2}steps_today`,String(Math.round(c))),p>0&&d>=p&&(p=d+70+a0(++m)*30,o=Math.round((o-.04+(a0(m*5.3)-.5)*.5)*100)/100,a=Math.round((a-.03+(a0(m*9.1)-.5)*.4)*100)/100,Tl((x,A)=>f.set(x,A),o,a,e),r.push({t:Date.now(),kg:o}))},ws(f,u){if(u.type==="recorder/statistics_during_period"){let x=new Date(u.start_time).getTime(),A={};for(let h of u.statistic_ids)if(h===Zl){let y=u.units?.mass==="lb"?_=>_/Oa:_=>_;A[h]=kl(r,x,Date.now(),y)}else if(h===`${x2}steps_today`){let y=[],_=new Date(x);_.setHours(0,0,0,0);for(let w=_.getTime();w<Date.now();w+=864e5){let Z=w+864e5>Date.now();y.push({start:w,end:w+864e5,change:Z?c:Math.round(6200+a0(w/864e5)*5200)})}A[h]=y}return Object.keys(A).length?A:void 0}if(u.type==="call_service"&&u.domain==="weather"&&u.service==="get_forecasts"){if(u.service_data?.type!=="hourly")throw new Error("not supported");let x=[].concat(u.target?.entity_id??[])[0];return{context:{id:"demo"},response:{[x]:{forecast:Ol(Date.now())}}}}}}}function Tl(C,i,e,t){let r=Ta(i,e);C(`${x2}weight`,o0(t(i))),C(`${x2}fat_ratio`,o0(e)),C(`${x2}fat_mass`,o0(t(r.fat))),C(`${x2}fat_free_mass`,o0(t(r.lean))),C(`${x2}muscle_mass`,o0(t(r.muscle))),C(`${x2}bone_mass`,o0(t(r.bone))),C(`${x2}hydration`,o0(t(r.water)))}var Rl=["fat","water","bone","muscle","weather","trend","steps"],M2={on:.35,settle:1.55,blink:1.8,blinkLen:.22,weight:4.6,screen:2.6,off:.9},Pl=.035,Fl=.06,bt=[.52,.48],Bl="\xA0",v3={kg:1,g:.001,lb:.45359237,oz:.028349523,st:6.35029318},Pa={m:1,cm:.01,mm:.001,in:.0254,ft:.3048},yt={sunny:"clear","clear-night":"clear",partlycloudy:"partly",cloudy:"cloudy",fog:"cloudy",windy:"cloudy","windy-variant":"cloudy",exceptional:"cloudy",rainy:"rain",pouring:"rain",hail:"rain",lightning:"thunder","lightning-rainy":"thunder",snowy:"snow","snowy-rainy":"snow"},El={clear:1,partly:1.1,cloudy:1.2,rain:1.6,snow:1.7,thunder:2},d4=["withings"],S5=(C,i)=>({domains:["sensor"],platforms:d4,keys:C,patterns:[i]});function Dl(C){let i=Math.sin(C*12.9898+78.233)*43758.5453;return i-Math.floor(i)}var zl=C=>1-Math.pow(1-Math.max(0,Math.min(1,C)),3),Il=C=>{let i=Math.max(0,Math.min(1,C));return i*i*(3-2*i)},R6=class R6 extends v1{constructor(){super(...arguments);this.primaryRole="weight";this.viewBox=M4;this.defaultName="Withings Body+";this.roleSpecs={fat_ratio:{...S5(["fat_ratio"],/fat_ratio$/),units:["%"]},fat_mass:S5(["fat_mass"],/(^|_)fat_mass$/),fat_free_mass:S5(["fat_free_mass"],/fat_free_mass$/),muscle_mass:S5(["muscle_mass"],/(^|_)muscle_mass$/),bone_mass:S5(["bone_mass"],/bone_mass$/),hydration:S5(["hydration"],/hydration$/),height:S5(["height"],/(^|_)height$/),steps:S5(["activity_steps_today"],/steps_today$/),step_goal:S5(["step_goal"],/step_goal$/),weight_goal:S5(["weight_goal"],/weight_goal$/),battery:{domains:["sensor"],platforms:d4,keys:["battery"],patterns:[/battery$/]},weight:{domains:["sensor"],platforms:d4,deviceClasses:["weight"],patterns:[/(^|_)weight$/],names:[/\bweight$/i],units:Object.keys(v3),filter:e=>!e.reg?.translation_key}};this.statsAt=0;this.statsSig="";this.session=[];this.target=new $6;this.level=new Float32Array(8192);this.backlight=0;this.paths=["","","",""];this.grid=0;this.settling=!1;this.screenKey=""}static getConfigElement(){return document.createElement("withings-body-plus-card-editor")}static getStubConfig(e){return P1(e,d4,t=>t.model==="body+"||/\bbody\+/.test(t.name))}getCardSize(){return 8}demoFixture(){return Ra()}hasPower(){return!1}isOn(){return!!this.seq}defaultDevice(e){let t=X1(e,d4,o=>o.model==="body+")[0];return t||Object.values(e.entities??{}).find(o=>o.platform==="withings"&&o.entity_id.startsWith("sensor.")&&/_weight$/.test(o.entity_id)&&!o.translation_key)?.device_id}extraCandidates(e){let t=this.deviceId?e.devices?.[this.deviceId]:void 0;if(!t)return[];if(t.via_device_id&&e.devices?.[t.via_device_id])return G2(e,t.via_device_id);let r=this.scaleFor(e,t.id);return r?G2(e,r):[]}scaleFor(e,t){let r=X1(e,d4,()=>!0),o=r.filter(H=>e.devices?.[H]?.via_device_id===t),a=H=>/^body/i.test(e.devices?.[H]?.model??"");return o.find(a)??r.find(H=>(e.devices?.[H]?.model??"").toLowerCase()==="body+")}accountDevice(){let e=this.eid("weight");return e?this.h?.entities?.[e]?.device_id:void 0}weatherId(){return this._config?.weather||this._config?.entities?.weather||void 0}unitOf(e){return this.ent(e)?.attributes.unit_of_measurement}massUnit(){let e=this.unitOf("weight");return e&&v3[e]?e:"kg"}lcdUnit(){let e=this.massUnit();return e==="lb"||e==="st"?e:"kg"}toLcd(e,t=this.lcdUnit()){return e*v3[this.massUnit()]/v3[t]}weight(){return this.num("weight")}mass(e){let t=this.num(e),r=v3[this.unitOf(e)??"kg"],o=v3[this.massUnit()];return t===void 0||!r||!o?void 0:t*r/o}fatPct(){let e=this.num("fat_ratio");if(e!==void 0)return e;let t=this.mass("fat_mass"),r=this.weight();return t!==void 0&&r?t/r*100:void 0}waterPct(){let e=this.mass("hydration"),t=this.weight();return e!==void 0&&t?e/t*100:void 0}bmi(){let e=this.weight(),t=this.num("height"),r=Pa[this.unitOf("height")??"m"];if(e===void 0||t===void 0||!r)return;let o=t*r;return o>.5?e*v3[this.massUnit()]/(o*o):void 0}stepGoal(){return this.num("step_goal")??1e4}batteryLow(){return this.st("battery")==="low"}shortname(){let e=this._config?.shortname?.trim();if(e)return e.slice(0,3);let t=this.accountDevice(),r=t?this.h?.devices?.[t]:void 0,o=(r?.name_by_user||r?.name||"").trim(),a=o&&!/^withings\b/i.test(o)?o:this.h?.user?.name;if(!a)return;let H=a.normalize("NFD").replace(new RegExp("\\p{M}","gu"),"").replace(/[^A-Za-z ]+/g," ").trim().split(/\s+/).filter(Boolean);if(!H.length)return;let n=H.length>1?H[0][0]+H[H.length-1].slice(0,2):H[0].slice(0,3);return n.charAt(0).toUpperCase()+n.slice(1).toLowerCase()}static levelsFrom(e){let t=[],r,o;for(let a of e){let H=typeof a.mean=="number"?a.mean:void 0;if(H===void 0)continue;let n=typeof a.min=="number"?a.min:H;if((typeof a.max=="number"?a.max:H)-n>.001){o??=a.start;continue}(r===void 0||Math.abs(H-r)>.001)&&(t.push({t:o??a.start,v:H,precise:!1}),r=H),o=void 0}return t}history(){let e=[...this.levels??[]],t=.004;for(let a of this.session){let H=e[e.length-1];(!H||a.t>H.t&&(Math.abs(a.v-H.v)>t||a.t-H.t>36e5))&&e.push(a)}let r=this.weight(),o=this.ent("weight");if(r!==void 0&&o){let a=Date.parse(o.last_changed),H=e[e.length-1];!H||Math.abs(H.v-r)>t?e.push({t:Number.isFinite(a)?a:Date.now(),v:r,precise:!0}):!H.precise&&Number.isFinite(a)&&a>=H.t&&a<H.t+36e5&&(e[e.length-1]={...H,t:a,precise:!0})}return e}latest(){let e=this.history();return{at:e[e.length-1],prev:e[e.length-2]}}whenText(e){let t=this.h?.locale?.language||void 0,r=new Date(e.t),o=new Date(e.t);o.setHours(0,0,0,0);let a=Math.round((Z2(0).getTime()-o.getTime())/864e5),H;try{H=e.precise?r.toLocaleTimeString(t,{hour:"numeric",minute:"2-digit"}):`~${r.toLocaleTimeString(t,{hour:"numeric"})}`}catch{H=`${r.getHours()}:${String(r.getMinutes()).padStart(2,"0")}`}if(H=H.replace(/\s/g,Bl),a<=0)return`Today, ${H}`;if(a===1)return`Yesterday, ${H}`;try{return a<7?`${r.toLocaleDateString(t,{weekday:"long"})}, ${H}`:r.toLocaleDateString(t,{day:"numeric",month:"short",year:a>300?"numeric":void 0})}catch{return r.toDateString()}}signed(e,t=1){let r=this.fmt(Math.abs(e),t);return e>0?`+${r}`:e<0?`\u2212${r}`:r}willUpdate(e){super.willUpdate(e),this.detectWeighIn(),this.maybeFetchStats()}async maybeFetchStats(){let e=this.h,t=this.eid("weight");if(!e||!t||!e.states[t])return;let r=this.massUnit(),o=this.eid("steps"),a=`${t}|${r}|${o}`;if(!(a===this.statsSig&&Date.now()-this.statsAt<30*6e4)){this.statsSig=a,this.statsAt=Date.now();try{let H=new Date(Date.now()-5184e6),n=await j2(e,[t],H,"hour",["mean","min","max"],30*6e4,{mass:r});if(a!==this.statsSig)return;if(this.levels=R6.levelsFrom(n[t]??[]),o){let V=await j2(e,[o],Z2(2),"day",["change"],18e5);if(a!==this.statsSig)return;let s=Z2(1).toDateString(),L=(V[o]??[]).find(l=>x0(l.start,e.config.time_zone).toDateString()===s);this.stepsYesterday=typeof L?.change=="number"?L.change:void 0}this.bump()}catch(H){console.debug("[animated-appliances] withings statistics unavailable",H)}}}async fetchForecast(){let e=this.h,t=this.weatherId();if(!(!e||!t||!e.states[t])&&!(this.forecast?.id===t&&Date.now()-this.forecast.at<30*6e4)){for(let r of["hourly","twice_daily","daily"])try{let a=(await e.callWS({type:"call_service",domain:"weather",service:"get_forecasts",service_data:{type:r},target:{entity_id:t},return_response:!0}))?.response?.[t]?.forecast;if(Array.isArray(a)&&a.length){this.forecast={id:t,at:Date.now(),kind:r,list:a};return}}catch{}this.forecast={id:t,at:Date.now(),kind:"none",list:[]}}}weatherSlots(){let e=this.weatherId(),t=e?this.h?.states[e]:void 0;if(!t||!G(t))return;let o=Z2(new Date().getHours()>=19?-1:0),a=o.getTime()+864e5,H=this.forecast?.id===e?this.forecast:void 0,n=L=>{let l=new Map;for(let d of L){let p=yt[d]??"cloudy";l.set(p,(l.get(p)??0)+El[p])}return[...l.entries()].sort((d,p)=>p[1]-d[1])[0]?.[0]??"cloudy"},V=L=>Number.isFinite(Number(L))&&L!==null&&L!==""?Number(L):void 0,s=()=>({icon:yt[t.state]??"cloudy",temp:V(t.attributes.temperature)});if(H?.kind==="hourly"){let L=(p,c)=>{let m=H.list.filter(u=>{let x=new Date(u.datetime);return x.getTime()>=o.getTime()&&x.getTime()<a&&x.getHours()>=p&&x.getHours()<c});if(!m.length)return;let f=m.map(u=>V(u.temperature)).filter(u=>u!==void 0);return{icon:n(m.map(u=>u.condition)),temp:f.length?f.reduce((u,x)=>u+x,0)/f.length:void 0}},l=L(6,12)??s(),d=L(12,21)??l;return[l,d]}if(H&&H.list.length){let L=H.list.find(c=>{let m=new Date(c.datetime).getTime();return m>=o.getTime()&&m<a&&c.is_daytime!==!1})??H.list[0],l=V(L.temperature),d=V(L.templow),p=yt[L.condition]??"cloudy";return l!==void 0&&d!==void 0?[{icon:p,temp:d+(l-d)*.45},{icon:p,temp:d+(l-d)*.9}]:[{icon:p,temp:l},{icon:p,temp:l}]}}detectWeighIn(){let e=this.h;if(!e)return;let t=["weight","fat_ratio","fat_mass","muscle_mass","bone_mass","hydration"],r=new Map;for(let n of t){let V=this.eid(n);V&&r.set(V,e.states[V])}let o=this.prevSnap;if(this.prevSnap=r,!o)return;let a=!1;for(let[n,V]of r){let s=o.get(n);if(!V||!s||V===s||!G(V)||!G(s)||V.state===s.state||V.attributes.unit_of_measurement!==s.attributes.unit_of_measurement)continue;let L=Date.parse(V.last_changed);Number.isFinite(L)&&Math.abs(Date.now()-L)>30*6e4||(a=!0)}if(!a)return;let H=this.weight();H!==void 0&&(this.session=[...this.session.slice(-7),{t:Date.now(),v:H,precise:!0}]),clearTimeout(this.startTimer),this.startTimer=setTimeout(()=>this.play(!1),900)}screenList(){let e=this._config?.screens;return Array.isArray(e)?e.filter(t=>typeof t=="string"):Rl}buildScreens(e){let t=[],r=e==="st"?"lb":e,o=H=>(Math.round(H*10)/10).toFixed(1),a=H=>{let n=this.mass(H);return n===void 0?void 0:this.toLcd(n,r)};for(let H of this.screenList())switch(H){case"fat":{let n=this.fatPct();n!==void 0&&t.push({kind:"value",label:"fat (%)",value:o(n)});break}case"water":{let n=this.waterPct();n!==void 0&&t.push({kind:"value",label:"water (%)",value:o(n)});break}case"bone":{let n=a("bone_mass");n!==void 0&&t.push({kind:"value",label:`bone (${r})`,value:o(n)});break}case"muscle":{let n=a("muscle_mass");n!==void 0&&t.push({kind:"value",label:`muscle (${r})`,value:o(n)});break}case"bmi":{let n=this.bmi();n!==void 0&&t.push({kind:"value",label:"BMI",value:o(n)});break}case"weather":{let n=this.weatherId();n&&G(this.h?.states[n])&&t.push("weather");break}case"trend":{let n=this.history().slice(-8);if(n.length>=2){let V=e==="kg"?.1:.2,s=d=>e==="st"?this.toLcd(d,"lb"):this.toLcd(d,e),L=Math.round((s(n[n.length-1].v)-s(n[n.length-2].v))/V)*V,l=Math.abs(L)<1e-6?"0.0":`${L>0?"+":"-"}${Math.abs(L).toFixed(1)}`;t.push({kind:"trend",unit:e,points:n.map(d=>s(d.v)),delta:l})}break}case"steps":{let n=this.stepsYesterday??this.num("steps");n!==void 0&&t.push({kind:"steps",steps:n,goal:this.stepGoal()});break}}return t}play(e){if(clearTimeout(this.startTimer),!this.animationsEnabled||!this.h)return;let t=this.lcdUnit(),r=this.buildScreens(t);r.includes("weather")&&this.fetchForecast(),this.grid=this.gridFor(),this.level.fill(0),this.screenKey="";let o=this.weight();this.seq={t0:performance.now(),seed:Math.floor(Math.random()*1e6),unit:t,weight:o===void 0?void 0:this.toLcd(o,t),name:this.shortname(),lowBattery:this.batteryLow(),replay:e,screens:r,total:M2.weight+r.length*M2.screen+M2.off},this.bump()}handleStageTap(){let e=this._config?.stage_tap;return e==="more-info"||e==="none"||!this.animationsEnabled?!1:(this.play(!0),!0)}settleDigits(e,t){let r=e.weight;if(r===void 0)return;if(t>=M2.settle)return k6(r,e.unit);let o=Math.floor(t/.125),a=o*.125,H=e.unit==="kg"?.8:e.unit==="lb"?1.8:.13,n=-H*Math.exp(-a/.2),V=(Dl(e.seed+o)*2-1)*H*.6*Math.exp(-a/.42);return k6(Math.max(0,r+n+V),e.unit)}screenAt(e,t){if(t<M2.weight){let H=t>=M2.blink&&t<M2.blink+M2.blinkLen,n;return e.lowBattery&&(n=t%(bt[0]+bt[1])<bt[0]?"low-off":"low"),{kind:"weight",unit:e.unit,digits:H?"":this.settleDigits(e,t)??"--.-",name:t>=M2.blink+M2.blinkLen?e.name:void 0,battery:n}}if(!e.screens.length)return this.screenAt(e,M2.weight-.01);let r=Math.min(e.screens.length-1,Math.floor((t-M2.weight)/M2.screen)),o=e.screens[r];if(o!=="weather")return o;let a=this.weatherSlots();return a?{kind:"weather",slots:a}:{kind:"weather",slots:[{icon:"cloudy"},{icon:"cloudy"}]}}backlightAt(e,t){if(t<M2.on)return zl(t/M2.on);let r=e.total-M2.off;return t>r?1-Il((t-r)/M2.off):1}stillScreen(){let e=this.weight();if(e===void 0)return;let t=this.lcdUnit();return{kind:"weight",unit:t,digits:k6(this.toLcd(e,t),t),name:this.shortname(),battery:this.batteryLow()?"low":void 0}}gridFor(){let e=wa(this.renderRoot);return Math.max(0,Math.min(1,(e-2.2)/2))}renderPaths(){let e=[[.06,.32],[.32,.58],[.58,.86],[.86,1]];this.paths=e.map(([t,r])=>fa(this.level,t,r))}paint(){Za(this.renderRoot,{backlight:this.backlight,paths:this.paths,grid:this.grid})}stepPixels(e){let t=1-Math.exp(-e/Pl),r=1-Math.exp(-e/Fl),o=this.target.d,a=this.level,H=!1;for(let n=0;n<a.length;n++){let V=o[n],s=a[n];if(s===V)continue;let L=s+(V-s)*(V>s?t:r);Math.abs(V-L)<.03&&(L=V),a[n]=L,H=!0}return H}wantsAnimation(){return!!this.seq||this.settling}onFrame(e,t){let r=this.seq,o=this.backlight;if(r){let H=(t-r.t0)/1e3;if(H>=r.total){this.seq=void 0,this.backlight=0,this.settling=!1,this.paint(),this.bump();return}let n=this.screenAt(r,H),V=n?JSON.stringify(n):"";V!==this.screenKey&&(this.screenKey=V,n?xt(this.target,n):this.target.clear()),this.backlight=this.backlightAt(r,H)}let a=this.stepPixels(e);this.settling=a,a&&this.renderPaths(),(a||this.backlight!==o)&&this.paint()}updated(e){if(super.updated(e),!this.animationsEnabled){this.seq=void 0;let t=this.stillScreen();t?xt(this.target,t):this.target.clear(),this.level.set(this.target.d),this.backlight=t?1:0,this.renderPaths()}this.grid=this.gridFor(),this.paint()}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.startTimer)}statusText(){let e=this.ent("weight");if(!e)return"Not found";if(e.state==="unavailable")return"Withings unavailable";if(e.state==="unknown")return"No recent weigh-in";if(this.seq)return this.seq.replay?"Replaying the last weigh-in":"New weigh-in";let{at:t}=this.latest(),r=!!this.levels?.length||this.session.length>0,o=t?this.whenText(t).replace(/^(Today|Yesterday)/,H=>H.toLowerCase()):"",a=[t?`${r?"Weighed":"Updated"} ${o}`:"Waiting for a weigh-in"];return this.batteryLow()&&a.push("battery low"),a.join(" \xB7 ")}alerts(){let e=[];return this.batteryLow()&&e.push({icon:r5,text:"The scale\u2019s batteries are low. Replace the four AAA cells soon."}),this.st("weight")==="unknown"&&e.push({tone:"info",text:"No weigh-in in the last 14 days, so Withings reports no weight."}),e}stats(){let e=this.massUnit(),t=[],r=this.weight(),o=this.fatPct();if(o!==void 0){let l=this.mass("fat_mass");t.push({key:"fat",icon:tC,label:"Body fat",value:this.fmt(o,1),unit:"%",sub:l!==void 0?`${this.fmt(l,1)} ${e} fat mass`:void 0,entity:this.eid("fat_ratio")??this.eid("fat_mass")})}let a=this.mass("muscle_mass");a!==void 0&&t.push({key:"muscle",icon:ki,label:"Muscle",value:this.fmt(a,1),unit:e,sub:r?`${this.fmt(a/r*100,0)} % of weight`:void 0,entity:this.eid("muscle_mass")});let H=this.waterPct();H!==void 0&&t.push({key:"water",icon:X5,label:"Water",value:this.fmt(H,1),unit:"%",sub:`${this.fmt(this.mass("hydration"),1)} ${e}`,entity:this.eid("hydration")});let n=this.mass("bone_mass");n!==void 0&&t.push({key:"bone",icon:Bi,label:"Bone",value:this.fmt(n,1),unit:e,entity:this.eid("bone_mass")});let V=this.bmi();if(V!==void 0){let l=(this.num("height")??0)*(Pa[this.unitOf("height")??"m"]??1);t.push({key:"bmi",icon:Ki,label:"BMI",value:this.fmt(V,1),sub:`Height ${this.fmt(l,2)} m`,entity:this.eid("height")})}let s=this.mass("weight_goal");if(s!==void 0&&t.length<6){let l=r!==void 0?r-s:void 0;t.push({key:"goal",icon:lC,label:"Goal",value:this.fmt(s,1),unit:e,sub:l===void 0?void 0:Math.abs(l)<.05?"Reached":`${this.fmt(Math.abs(l),1)} ${e} to ${l>0?"lose":"gain"}`,entity:this.eid("weight_goal")})}let L=this.num("steps");return L!==void 0&&t.length<6&&t.push({key:"steps",icon:VC,label:"Steps today",value:this.fmt(L,0),sub:`Goal ${this.fmt(this.stepGoal(),0)}`,entity:this.eid("steps")}),t}renderStage(){let e=this._config?.finish==="white"?"white":"black";return _a({finish:e,dark:this.dark},this.uid)}renderOverlay(){if(!this.ent("weight"))return b;let t=this.weight(),{at:r,prev:o}=this.latest(),a=t!==void 0&&o?t-o.v:void 0;return v`<div class="hero left" style="max-width:31%">
      <div class="big">${t!==void 0?v`${this.fmt(t,1)}<span class="u">${this.massUnit()}</span>`:"\u2014"}</div>
      ${r&&t!==void 0?v`<div class="cap">${this.whenText(r)}</div>`:b}
      ${a!==void 0?v`<div class="cap2">${Math.abs(a)<.05?"Same as last time":`${this.signed(a)} ${this.massUnit()} since last`}</div>`:b}
    </div>`}};R6.styles=[_1,k1,U`
      :host {
        --aa-accent: #3f63d6;
      }
    `];var T6=R6;var x3=40,c4=class{constructor(i){this.spec=i;this.level=0;this.t=0;this.drying=0;let e=i.seed??1;this.harmonics=[[2,.13,e*1.7],[3,.09,e*2.9],[5,.05,e*4.1],[7,.028,e*.6],[11,.012,e*3.3]]}step(i,e){this.t+=i,this.drying=Math.max(0,Math.min(1,this.drying+(e?-i:i)/.8));let t=this.level;if(e){let r=this.spec.spread??16,o=(1-this.level)*(1/r)*2.4;this.level=Math.min(1,this.level+Math.max(o,.004)*i)}else this.level=Math.max(0,this.level-i/(this.spec.dry??9));return this.level!==t||e&&this.level>0}settle(i){this.level=i?1:0,this.drying=i?0:1}get wet(){return this.level>.002}radius(i){let e=this.level<1?.03:.008,t=1;for(let[a,H,n]of this.harmonics)t+=H*Math.sin(a*i+n);let r=i/(Math.PI*2),o=this.spec.seed??1;return t+=e*((1-r)*q5(i*1.7+this.t*.35,o)+r*q5((i-Math.PI*2)*1.7+this.t*.35,o)),.55+(t-.55)*(.6+.4*this.level)}centre(){let{cx:i,cy:e,from:t}=this.spec;if(!t)return[i,e];let r=this.level*this.level*(3-2*this.level),o=Math.pow(r,1+((this.spec.recede??1)-1)*this.drying);return[t[0]+(i-t[0])*o,t[1]+(e-t[1])*o]}points(i=1){let{rx:e,squash:t,project:r}=this.spec,[o,a]=this.centre(),H=e*Math.sqrt(this.level)*i,n=[];for(let V=0;V<x3;V++){let s=V/x3*Math.PI*2,L=this.radius(s)*H;n.push(r?r(o+Math.cos(s)*L,a+Math.sin(s)*L):[o+Math.cos(s)*L,a+Math.sin(s)*L*t])}return n}outline(i=1){if(!this.wet)return"M0 0Z";let e=this.points(i),t=o=>o.toFixed(2),r=`M${t(e[0][0])} ${t(e[0][1])}`;for(let o=0;o<x3;o++){let a=e[(o-1+x3)%x3],H=e[o],n=e[(o+1)%x3],V=e[(o+2)%x3],s=H[0]+(n[0]-a[0])/6,L=H[1]+(n[1]-a[1])/6,l=n[0]-(V[0]-H[0])/6,d=n[1]-(V[1]-H[1])/6;r+=` C${t(s)} ${t(L)} ${t(l)} ${t(d)} ${t(n[0])} ${t(n[1])}`}return`${r}Z`}path2d(){return this.wet&&typeof Path2D<"u"?new Path2D(this.outline(.98)):void 0}sample(i=.5){let{rx:e,squash:t,project:r}=this.spec,[o,a]=this.centre(),H=Math.random()*Math.PI*2,n=Math.sqrt(Math.random())*e*Math.sqrt(this.level)*i;return r?r(o+Math.cos(H)*n,a+Math.sin(H)*n):[o+Math.cos(H)*n,a+Math.sin(H)*n*t]}};function P6(C,i){let e=t=>`${C}-pd-${t}`;return g`
    <!-- far water reflects the room (Fresnel), near water shows the darkened floor through it -->
    <linearGradient id=${e("water")} x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stop-color=${i?"#8fa6bd":"#e9f1f8"} stop-opacity=${i?.3:.62} />
      <stop offset="0.45" stop-color=${i?"#55687c":"#b9c9d8"} stop-opacity=${i?.2:.3} />
      <stop offset="1" stop-color=${i?"#1c2630":"#7f93a6"} stop-opacity=${i?.3:.22} />
    </linearGradient>
    <radialGradient id=${e("wet")} cx="0.5" cy="0.5" r="0.5">
      <stop offset="0.7" stop-color="#000" stop-opacity=${i?.32:.16} />
      <stop offset="1" stop-color="#000" stop-opacity="0" />
    </radialGradient>
    <radialGradient id=${e("glint")} cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#fff" stop-opacity=${i?.32:.75} />
      <stop offset="1" stop-color="#fff" stop-opacity="0" />
    </radialGradient>
  `}function F6(C,i,e,t){let r=o=>`${C}-pd-${o}`;return g`<g class=${i}>
    <clipPath id=${r(`clip-${i}`)}><path class="pd-clip" d="M0 0Z" /></clipPath>
    <path class="pd-wet" d="M0 0Z" fill=${`url(#${r("wet")})`} />
    <path class="pd-water" d="M0 0Z" fill=${`url(#${r("water")})`} />
    <g clip-path=${`url(#${r(`clip-${i}`)})`}>
      ${t}
      <ellipse class="pd-glint" cx=${e.x} cy=${e.y} rx=${e.rx} ry=${e.ry} fill=${`url(#${r("glint")})`} />
    </g>
    <path class="pd-edge" d="M0 0Z" fill="none" stroke="#fff" stroke-opacity="0.55" stroke-width="0.7" />
    <path class="pd-rim" d="M0 0Z" fill="none" stroke="#000" stroke-opacity="0.18" stroke-width="0.9" />
  </g>`}function p4(C,i,e,t=.5){let r=C.querySelector(`.${i}`);if(!r)return;let o=e.outline();for(let n of[".pd-water",".pd-clip",".pd-edge",".pd-rim"])r.querySelector(n)?.setAttribute("d",o);r.querySelector(".pd-wet")?.setAttribute("d",e.outline(1.07)),r.querySelector(".pd-glint")?.setAttribute("opacity",(.7+.3*t).toFixed(3)),r.style.opacity=e.wet?String(Math.min(1,e.level*4)):"0";let a=r.querySelector(".pd-edge"),H=r.querySelector(".pd-rim");a&&(a.style.clipPath=`inset(0 0 ${52 .toFixed(0)}% 0)`),H&&(H.style.clipPath="inset(48% 0 0 0)")}var e1={r:25,height:15.02,rimTop:5.36,capBottom:2.2,lipInner:23.5,footR:19.2,footWallR:19.95,footWallTop:1.3,footFilletR:22.4,probeX:18.3,probeR:2.1,probeBottom:.3,probeTop:1.7},Nl=[[0,0],[4,.04],[8,.21],[11,.44],[14,.84],[16.6,1.34],[18.5,1.88],[19.61,2.3],[20.57,2.76],[21.36,3.22],[22.01,3.68],[22.56,4.14],[23.02,4.6],[23.41,5.06],[23.74,5.52],[24.01,5.98],[24.24,6.44],[24.44,6.9],[24.6,7.36],[24.72,7.82],[24.82,8.28],[24.89,8.74],[24.95,9.2],[25,9.66]];function Wl(C,i,e,t,r){let o=(f,u,x)=>f+Math.sqrt(Math.max(1e-9,Math.hypot(x[0]-u[0],x[1]-u[1]))),H=o(0,C,i),n=o(H,i,e),V=o(n,e,t),s=H+(n-H)*r,L=(f,u,x,A)=>[((A-s)*f[0]+(s-x)*u[0])/(A-x),((A-s)*f[1]+(s-x)*u[1])/(A-x)],l=L(C,i,0,H),d=L(i,e,H,n),p=L(e,t,n,V),c=L(l,d,0,n),m=L(d,p,H,V);return L(c,m,H,n)}function Gl(){let C=e1.height,i=Nl.map(([u,x])=>[u,C-x]),e=[[-i[1][0],i[1][1]],...i,[e1.r,i[i.length-1][1]-.46]],t=[];for(let u=1;u<e.length-2;u++)for(let x=0;x<40;x++)t.push(Wl(e[u-1],e[u],e[u+1],e[u+2],x/40));t.push(i[i.length-1]);let r=[0];for(let u=1;u<t.length;u++)r.push(r[u-1]+Math.hypot(t[u][0]-t[u-1][0],t[u][1]-t[u-1][1]));let o=r[r.length-1],a=400,H=o/a,n=new Float64Array(a+1),V=0;for(let u=0;u<=a;u++){let x=u*H;for(;V<r.length-2&&r[V+1]<x;)V++;let A=t[Math.max(0,V-1)],h=t[Math.min(t.length-1,V+1)];n[u]=Math.atan2(-(h[1]-A[1]),h[0]-A[0])}n[0]=0,n[a]=Math.PI/2;let s=.7,L=Math.ceil(3*s/H),l=new Float64Array(a+1);for(let u=0;u<=a;u++){let x=0,A=0;for(let h=-L;h<=L;h++){let y=u+h,_=y<0?-n[-y]:y>a?Math.PI-n[2*a-y]:n[y],w=Math.exp(-.5*(h*H/s)**2);x+=w*_,A+=w}l[u]=x/A}let d=new Float64Array(a+1),p=new Float64Array(a+1);for(let u=0;u<a;u++){let x=(l[u]+l[u+1])/2;d[u+1]=d[u]+Math.cos(x)*H,p[u+1]=p[u]+Math.sin(x)*H}let c=e1.r/d[a],m=(e1.height-e1.rimTop)/p[a],f=new Float64Array(a+1);for(let u=0;u<=a;u++)d[u]*=c,f[u]=e1.height-p[u]*m;return{rs:d,hs:f,phis:l}}var E2=Gl(),_5=4e3,q7=new Float64Array(_5+1),j7=new Float64Array(_5+1);(()=>{let C=0;for(let i=0;i<=_5;i++){let e=i/_5*e1.r;for(;C<E2.rs.length-2&&E2.rs[C+1]<e;)C++;let t=E2.rs[C],r=E2.rs[C+1],o=r>t?Math.min(1,Math.max(0,(e-t)/(r-t))):0;q7[i]=E2.hs[C]+(E2.hs[C+1]-E2.hs[C])*o,j7[i]=E2.phis[C]+(E2.phis[C+1]-E2.phis[C])*o}q7[_5]=e1.rimTop,j7[_5]=Math.PI/2})();function B6(C){let i=Math.min(e1.r,Math.max(0,C))/e1.r*_5,e=Math.min(_5-1,i|0),t=i-e;return q7[e]+(q7[e+1]-q7[e])*t}function Ba(C){let i=Math.min(e1.r,Math.max(0,C))/e1.r*_5,e=Math.min(_5-1,i|0),t=i-e;return j7[e]+(j7[e+1]-j7[e])*t}function Ea(C=4){let i=[];for(let e=0;e<E2.rs.length;e+=C)i.push([E2.rs[e],E2.hs[e]]);return i.push([e1.r,e1.rimTop]),i}function Q7(C){let i=e1;if(C<=i.footR)return 0;if(C<=i.footWallR)return(C-i.footR)/(i.footWallR-i.footR)*.5;if(C<=i.footWallR+.05)return .5+(C-i.footWallR)/.05*(i.footWallTop-.5);if(C<i.footFilletR){let e=(i.footFilletR-C)/(i.footFilletR-i.footWallR-.05);return i.footWallTop+(i.capBottom-i.footWallTop)*Math.sqrt(Math.max(0,1-e*e))}return i.capBottom}function Da(C){return(Q7(C+.01)-Q7(C-.01))/(2*.01)}var Fa=[0,.0235,.0453,.0671,.0872,.1091,.1275,.146,.1644,.1829,.1997,.2164,.2315,.2466,.2601,.2718,.2836,.2936,.302,.3087,.3104,.3104,.3087,.302,.2919,.2785,.2584,.2349,.198,.1409,0],K7={height:10.96,cutScale:.476,cutDrop:1.65,tipZ:-5.48};function za(C,i){let e=Fa.length-1,t=K7.height*C,r=.688,o=.3104,a=[];for(let V=0;V/e<r;V++)a.push([Fa[V]*t,i+V/e*t]);let H=2.15;for(let V=0;V<=24;V++){let s=V/24*(Math.PI/2),L=o*Math.pow(Math.cos(s),2/H),l=Math.pow(Math.sin(s),2/H);a.push([L*t,i+(r+l*(1-r))*t])}let n=a.slice(1,-1).reverse().map(([V,s])=>[-V,s]);return[...a,...n]}var Ia=za(1,K7.tipZ),Na=za(K7.cutScale,K7.tipZ+K7.cutDrop);function _t(C,i,e){let t=1/0,r=!1;for(let o=0,a=C.length-1;o<C.length;a=o++){let[H,n]=C[o],[V,s]=C[a];n>e!=s>e&&i<(V-H)*(e-n)/(s-n)+H&&(r=!r);let L=V-H,l=s-n,d=Math.max(0,Math.min(1,((i-H)*L+(e-n)*l)/(L*L+l*l))),p=i-(H+L*d),c=e-(n+l*d);t=Math.min(t,p*p+c*c)}return(r?-1:1)*Math.sqrt(t)}var m4=[0,B6(6.8),6.8];function Y7(C){let i=C.elevation*Math.PI/180,e=[0,-Math.sin(i),-Math.cos(i)],t=[0,Math.cos(i),-Math.sin(i)],r=[1,0,0],o=Number.isFinite(C.distance),a=o?C.distance:5e3;return{o:[C.target[0]-e[0]*a,C.target[1]-e[1]*a,C.target[2]-e[2]*a],right:r,up:t,fwd:e,focal:o?C.scale*C.distance:0,scale:C.scale,cx:C.at[0],cy:C.at[1]}}var St=(C,i)=>C[0]*i[0]+C[1]*i[1]+C[2]*i[2];function E6(C,i){let e=[i[0]-C.o[0],i[1]-C.o[1],i[2]-C.o[2]],t=St(e,C.fwd),r=St(e,C.right),o=St(e,C.up);return C.focal?[C.cx+C.focal*r/t,C.cy-C.focal*o/t,t]:[C.cx+C.scale*r,C.cy-C.scale*o,t]}function Zt(C,i,e){if(C.focal){let o=(i-C.cx)/C.focal,a=-(e-C.cy)/C.focal,H=[C.fwd[0]+o*C.right[0]+a*C.up[0],C.fwd[1]+o*C.right[1]+a*C.up[1],C.fwd[2]+o*C.right[2]+a*C.up[2]],n=Math.hypot(H[0],H[1],H[2]);return{o:C.o,d:[H[0]/n,H[1]/n,H[2]/n]}}let t=(i-C.cx)/C.scale,r=-(e-C.cy)/C.scale;return{o:[C.o[0]+t*C.right[0]+r*C.up[0],C.o[1]+t*C.right[1]+r*C.up[1],C.o[2]+t*C.right[2]+r*C.up[2]],d:C.fwd}}function Wa(C,i){let e=1/0,t=1/0,r=-1/0,o=-1/0,a=[...Ea(8),[e1.r,e1.capBottom],[e1.footR,0]];for(let[H,n]of a){let V=i===void 0?n:2*i-n;for(let s=0;s<96;s++){let L=s/96*Math.PI*2,[l,d]=E6(C,[H*Math.cos(L),V,H*Math.sin(L)]);e=Math.min(e,l),t=Math.min(t,d),r=Math.max(r,l),o=Math.max(o,d)}}return{x:e,y:t,w:r-e,h:o-t}}function Ga(C,i=0){let e=[];for(let[t,r]of[...Ea(10),[e1.r,e1.capBottom]])for(let o=0;o<120;o++){let a=o/120*Math.PI*2,H=E6(C,[(t+i)*Math.cos(a),r,(t+i)*Math.sin(a)]);e.push([H[0],H[1]])}return Ul(e)}function Ul(C){let i=[...C].sort((o,a)=>o[0]-a[0]||o[1]-a[1]),e=(o,a,H)=>(a[0]-o[0])*(H[1]-o[1])-(a[1]-o[1])*(H[0]-o[0]),t=[];for(let o of i){for(;t.length>=2&&e(t[t.length-2],t[t.length-1],o)<=0;)t.pop();t.push(o)}let r=[];for(let o=i.length-1;o>=0;o--){let a=i[o];for(;r.length>=2&&e(r[r.length-2],r[r.length-1],a)<=0;)r.pop();r.push(a)}return[...t.slice(0,-1),...r.slice(0,-1)]}function ja(C,i){let e=C*Math.PI/180,t=i*Math.PI/180;return[Math.sin(e)*Math.cos(t),Math.sin(t),Math.cos(e)*Math.cos(t)]}function b3(C,i,e,t){let r=e*Math.PI/180;return{d:ja(C,i),cosIn:Math.cos(r*.55),cosOut:Math.cos(r*1.25),L:t,omega:2*Math.PI*(1-Math.cos(r))}}function ql(C,i,e,t,r){let a=Math.max(e,t)*1.3*Math.PI/180;return{d:ja(C,i),cosIn:Math.cos(a),cosOut:Math.cos(a),L:r,omega:4*e*t/32400*Math.PI*Math.PI*Math.cos(i*Math.PI/180),rect:{az:C,el:i,hw:e,hh:t}}}var Ka={zenith:[.98,.98,1],horizon:[.5,.5,.52],ground:[.34,.27,.2],lights:[b3(-38,42,17,[4.4,4.4,4.5]),b3(170,64,24,[2,2,2]),b3(108,14,8,[2.8,2.8,2.9]),ql(174.5,28.5,4.5,3.2,[12,12,12.4])],exposure:1},Qa={zenith:[.42,.42,.45],horizon:[.11,.11,.125],ground:[.09,.07,.05],lights:[b3(-38,42,17,[4.6,4.35,4.05]),b3(170,64,24,[1,.97,.93]),b3(108,14,8,[1.9,1.85,1.8]),b3(171.3,28,2.2,[6.4,5,3.5])],exposure:1},d2=(C,i,e)=>{let t=Math.min(1,Math.max(0,(e-C)/(i-C)));return t*t*(3-2*t)};function Tt(C,i,e,t=!0){let r=i[1],o=d2(.57,.94,r),a=.8+.2*d2(0,.2,r),H=d2(-.07,.07,r),n=.55+.45*Math.min(1,1+r);for(let V=0;V<3;V++){let s=C.horizon[V]*a+(C.zenith[V]-C.horizon[V]*a)*o;e[V]=C.ground[V]*n*(1-H)+s*H}if(!t)return e;for(let V of C.lights){let s=i[0]*V.d[0]+i[1]*V.d[1]+i[2]*V.d[2];if(s<=V.cosOut&&!V.rect)continue;let L;if(V.rect){if(s<V.cosOut)continue;let l=Math.atan2(i[0],i[2])*180/Math.PI,d=Math.asin(Math.max(-1,Math.min(1,r)))*180/Math.PI,p=l-V.rect.az;p-=360*Math.round(p/360);let c=d-V.rect.el,m=.35;if(L=d2(V.rect.hw+m,V.rect.hw-m,Math.abs(p))*d2(V.rect.hh+m,V.rect.hh-m,Math.abs(c)),L*=1-.9*(1-d2(.18,.32,Math.abs(p)))-.9*(1-d2(.16,.3,Math.abs(c))),L<=0)continue}else L=d2(V.cosOut,V.cosIn,s);e[0]+=V.L[0]*L,e[1]+=V.L[1]*L,e[2]+=V.L[2]*L}return e}function Ya(C,i,e,t){let r=.5+.5*i[1];for(let o=0;o<3;o++){let a=.62*C.zenith[o]+.38*C.horizon[o];t[o]=Math.PI*(a*r+C.ground[o]*e*(1-r))}for(let o of C.lights){let a=(i[0]*o.d[0]+i[1]*o.d[1]+i[2]*o.d[2]+.12)/1.12;a<=0||(t[0]+=o.L[0]*o.omega*a,t[1]+=o.L[1]*o.omega*a,t[2]+=o.L[2]*o.omega*a)}return t}var T0=C=>{let i=C<.78?C:.78+.22*(1-Math.exp(-(C-.78)/.22)),e=i<=.0031308?12.92*i:1.055*Math.pow(i,1/2.4)-.055;return Math.max(0,Math.min(255,Math.round(e*255)))},wt=0,Xa=2;function $t(C,i,e){if(i<0||i>e1.height)return wt;let t=C*C+e*e;if(t>e1.r*e1.r)return wt;if(i>=e1.probeBottom&&i<=e1.probeTop){let o=e1.probeR*e1.probeR,a=e*e;if((C-e1.probeX)**2+a<=o||(C+e1.probeX)**2+a<=o)return Xa}let r=Math.sqrt(t);return i>B6(r)||i<Q7(r)?wt:1}var R0={Dome:1,Skirt:2,Under:3,Probe:4};function Ja(C,i){let e=0,t=1/0;if(Math.abs(i[1])<1e-9){if(C[1]<0||C[1]>e1.height)return}else{let Z=(0-C[1])/i[1],$=(e1.height-C[1])/i[1];e=Math.max(e,Math.min(Z,$)),t=Math.min(t,Math.max(Z,$))}let r=i[0]*i[0]+i[2]*i[2],o=2*(C[0]*i[0]+C[2]*i[2]),a=C[0]*C[0]+C[2]*C[2]-e1.r*e1.r;if(r<1e-12){if(a>0)return}else{let Z=o*o-4*r*a;if(Z<0)return;let $=Math.sqrt(Z);e=Math.max(e,(-o-$)/(2*r)),t=Math.min(t,(-o+$)/(2*r))}if(e>=t)return;let H=C[0],n=C[1],V=C[2],s=i[0],L=i[1],l=i[2],d=e,p=-1,c=$t(H+s*e,n+L*e,V+l*e);if(c)p=e;else{for(let $=e+.3;;$+=.3){let T=Math.min($,t);if(c=$t(H+s*T,n+L*T,V+l*T),c){p=T;break}if(d=T,T>=t)return}for(let $=0;$<14;$++){let T=(d+p)/2,z=$t(H+s*T,n+L*T,V+l*T);z?(p=T,c=z):d=T}}let m=[H+s*p,n+L*p,V+l*p],f=Math.hypot(m[0],m[2]),u=f>1e-6?m[0]/f:0,x=f>1e-6?m[2]/f:0;if(c===Xa){let Z=m[0]>0?e1.probeX:-e1.probeX,$=m[0]-Z,T=Math.hypot($,m[2])||1;return m[1]-e1.probeBottom<.03?{t:p,p:m,n:[0,-1,0],surf:R0.Probe}:{t:p,p:m,n:[$/T,0,m[2]/T],surf:R0.Probe}}let A=B6(f)-m[1],h=m[1]-Q7(f),y=m[1]>=e1.capBottom&&m[1]<=e1.rimTop?e1.r-f:1/0;if(y<=A&&y<=h)return{t:p,p:m,n:[u,0,x],surf:R0.Skirt};if(A<=h){let Z=Ba(f),$=Math.sin(Z);return{t:p,p:m,n:[$*u,Math.cos(Z),$*x],surf:R0.Dome}}let _=Da(f),w=Math.hypot(_,1);return{t:p,p:m,n:[_*u/w,-1/w,_*x/w],surf:R0.Under}}var O0=[.8,.8,.81],kt=[.355,.37,.385],jl=[.5,.52,.55],Kl=[0,0,0],Ql=[0,0,0];function eH(C,i,e,t,r){let{env:o}=t,a=C.n,H=O0,n=.045,V=1,s=1,L=C.p[1];if(C.surf===R0.Dome){if(Math.hypot(C.p[0],C.p[2])<7.2){let x=_t(Ia,C.p[0],C.p[2]);if(x<e){let A=_t(Na,C.p[0],C.p[2]),h=Math.min(1,Math.max(0,.5-x/e))*(1-Math.min(1,Math.max(0,.5-A/e)));h>0&&(H=[O0[0]+(kt[0]-O0[0])*h,O0[1]+(kt[1]-O0[1])*h,O0[2]+(kt[2]-O0[2])*h],V=1-.25*h)}}s=.55+.45*d2(e1.capBottom,9,L)}else C.surf===R0.Skirt?s=.35+.3*d2(e1.capBottom,e1.rimTop,L):C.surf===R0.Under?(H=Math.hypot(C.p[0],C.p[2])>e1.lipInner?O0:jl,n=.035,V=.5,s=.25):(H=[.2,.2,.21],n=.6,V=1,s=.3);let l=Ya(o,a,s,Kl),d=Math.max(0,a[0]*i[0]+a[1]*i[1]+a[2]*i[2]),p=n+(1-n)*Math.pow(1-d,5),c=[2*d*a[0]-i[0],2*d*a[1]-i[1],2*d*a[2]-i[2]],m=Tt(o,c,Ql),f=c[1]<0?s:1;for(let u=0;u<3;u++){let x=H[u]/Math.PI*l[u]*(1-p);r[u]=(x+p*m[u]*V*f)*o.exposure*(t.tint?t.tint[u]:1)}return r}var u4=new Map,J7=new Map,Ot=!1;function tH(C){for(;;){let i=C.next();if(i.done)return i.value}}function Yl(){if(Ot)return;Ot=!0;let C=()=>{let i=performance.now();for(let[e,t]of J7){for(;performance.now()-i<8;){let r=t.gen.next();if(r.done){u4.set(e,r.value),J7.delete(e);for(let o of t.ready)o();break}}if(performance.now()-i>=8)break}J7.size?setTimeout(C,0):Ot=!1};setTimeout(C,0)}function Ua(C,i,e,t){let r=u4.get(C);if(r)return r;let o=J7.get(C);o||(o={gen:i(),ready:new Set},J7.set(C,o),Yl()),o.ready.add(t);let a=`${C}|quick`,H=u4.get(a);return H||(H=tH(e()),u4.set(a,H)),H}function Rt(C,i){if(typeof document>"u")return;let e=document.createElement("canvas");e.width=C,e.height=i;let t=e.getContext("2d");if(t)return{c:e,g:t,img:t.createImageData(C,i)}}function*Pt(C,i,e,t){let r=Wa(C),o=2/e,a=Math.floor((r.x-o)*e)/e,H=Math.floor((r.y-o)*e)/e,n=Math.ceil((r.w+2*o)*e)+1,V=Math.ceil((r.h+2*o)*e)+1,s=Rt(n,V);if(!s)return{};let L={env:i?Qa:Ka,tint:t},l=s.img.data,d=new Uint8Array(n*V),p=new Float32Array(n*V*3),c=[0,0,0],m=x=>C.focal?x/(C.focal*e):1/(C.scale*e),f=(x,A,h)=>{let y=Zt(C,x,A),_=Ja(y.o,y.d);if(!_)return!1;let w=[-y.d[0],-y.d[1],-y.d[2]],Z=Math.max(.15,_.n[0]*w[0]+_.n[1]*w[1]+_.n[2]*w[2]);return eH(_,w,m(_.t)/Math.sqrt(Z),L,h),!0};for(let x=0;x<V;x++){for(let A=0;A<n;A++){let h=x*n+A;f(a+(A+.5)/e,H+(x+.5)/e,c)&&(d[h]=1,p[h*3]=c[0],p[h*3+1]=c[1],p[h*3+2]=c[2])}yield}let u=4;for(let x=0;x<V;x++){for(let A=0;A<n;A++){let h=x*n+A,y=d[h],_=!1;for(let D=-1;D<=1&&!_;D++)for(let X=-1;X<=1;X++){let j=A+X,d1=x+D;if(!(j<0||d1<0||j>=n||d1>=V)&&d[d1*n+j]!==y){_=!0;break}}let w=h*4;if(!_){y&&(l[w]=T0(p[h*3]),l[w+1]=T0(p[h*3+1]),l[w+2]=T0(p[h*3+2]),l[w+3]=255);continue}let Z=0,$=0,T=0,z=0;for(let D=0;D<u;D++)for(let X=0;X<u;X++)f(a+(A+(X+.5)/u)/e,H+(x+(D+.5)/u)/e,c)&&(Z++,$+=c[0],T+=c[1],z+=c[2]);Z&&(l[w]=T0($/Z),l[w+1]=T0(T/Z),l[w+2]=T0(z/Z),l[w+3]=Math.round(255*Z/(u*u)))}yield}return s.g.putImageData(s.img,0,0),{puck:{url:s.c.toDataURL("image/png"),x:a,y:H,w:n/e,h:V/e}}}function*qa(C,i,e,t,r,o,a){let H=Math.round(t*e),n=Math.round(r*e),V=Rt(H,n),s=Rt(H,n);if(!V||!s)return{};let L=i?Qa:Ka,l={env:L},d=V.img.data,p=s.img.data,c=[0,0,0],m=[0,0,0],f=[0,0,0],u=Ya(L,[0,1,0],1,[0,0,0]),x=L.lights[L.lights.length-1];for(let A=0;A<n;A++){for(let h=0;h<H;h++){let y=(h+.5)/e,_=(A+.5)/e,w=Zt(C,y,_);if(w.d[1]>=0)continue;let Z=(A*H+h)*4,$=(0-w.o[1])/w.d[1],T=w.o[0]+w.d[0]*$,z=w.o[2]+w.d[2]*$,D=Math.max(.05,-w.d[1]),X=(C.focal?$/(C.focal*e):1/(C.scale*e))/Math.sqrt(D);Jl(T,z,X,i,c);let j=.9+.1*Math.exp(-((T+30)**2+(z-10)**2)/(280*140)),d1=Xl(T,z),P=[w.d[0],-w.d[1],w.d[2]];Tt(L,P,m,!1);let K=P[0]*x.d[0]+P[1]*x.d[1]+P[2]*x.d[2],E=(i?.03:.1)*Math.exp(-(1-K)/.02),O=(.04+.96*Math.pow(1-D,5))*.55,F=(o-w.o[1])/w.d[1],J=[w.o[0]+w.d[0]*F,o,w.o[2]+w.d[2]*F],q=Ja(J,P);q?eH(q,[-P[0],-P[1],-P[2]],.25,l,f):Tt(L,P,f);let V1=Math.min(1,(.02+.98*Math.pow(1-D,5))*(q?a:1));for(let N=0;N<3;N++){let p1=c[N]/Math.PI*u[N]*j*d1;d[Z+N]=T0((p1*(1-O)+O*Math.min(m[N]+x.L[N]*E,2.2))*L.exposure);let A1=Math.pow(c[N],1.65)*u[N]*j*d1/Math.PI;p[Z+N]=T0((A1*(1-V1)+V1*f[N])*L.exposure)}d[Z+3]=255,p[Z+3]=255}yield}return V.g.putImageData(V.img,0,0),s.g.putImageData(s.img,0,0),{dry:{url:V.c.toDataURL("image/jpeg",.9),x:0,y:0,w:t,h:r},wet:{url:s.c.toDataURL("image/jpeg",.9),x:0,y:0,w:t,h:r}}}function Xl(C,i){let e=Math.hypot(C,i);if(e<=e1.r)return .1+.1*d2(e1.footR,e1.r,e);let t=e-e1.r;return 1-.8*(.75*Math.exp(-t/3)+.25*Math.exp(-t/15))}function rH(C,i,e,t){let r=Math.min(1.6,e.density),o=Ua(`floor|${i}|${e.dark}|${r}`,()=>qa(C,e.dark,r,e.w,e.h,e.water,e.boost),()=>qa(C,e.dark,.5,e.w,e.h,e.water,e.boost),t),a=Ua(`puck|${i}|${e.dark}|${e.density}`,()=>Pt(C,e.dark,e.density),()=>Pt(C,e.dark,1),t);return{floor:o.dry,wet:o.wet,puck:a.puck}}function iH(C,i,e,t){let r=`trace|${i}|${e}|${t??""}`,o=u4.get(r);return o||(o=tH(Pt(C,!1,e,t)),u4.set(r,o)),o.puck}function y3(C,i){let e=C*374761393+i*668265263|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967295}function X7(C,i){let e=Math.floor(C),t=Math.floor(i),r=C-e,o=i-t,a=r*r*(3-2*r),H=o*o*(3-2*o),n=y3(e,t),V=y3(e+1,t),s=y3(e,t+1),L=y3(e+1,t+1);return(n+(V-n)*a+(s-n)*H+(n-V-s+L)*a*H)*2-1}var g3={angle:-14,width:132,length:1180};function Jl(C,i,e,t,r){let o=g3.angle*Math.PI/180,a=C*Math.cos(o)+i*Math.sin(o),H=-C*Math.sin(o)+i*Math.cos(o)+41,n=Math.floor(H/g3.width),V=H-n*g3.width,s=Math.floor((a+n*377)/g3.length),L=y3(n,s),l=y3(s+17,n-5),d=y3(n*7+3,s*13+1),p=(L-.5)*.9*g3.width,c=8+48*l+.11*(d-.5)*a+3*X7(a*.004+L*40,n),m=V-g3.width/2-p,f=Math.sqrt(m*m+c*c)+1.5*X7(a*.015+l*70,V*.05+n),u=2.4+1.6*d,x=f/u+.45*X7(f*.22,L*9+n),A=x-Math.floor(x),h=u/Math.max(.04,Math.abs(m)/Math.max(1,f)),y=(1-d2(.18,.45,e/h))*(.55+.45*l),_=(d2(.42,.72,A)-d2(.8,1,A))*y,w=(1-d2(.12,.3,e))*(1-d2(.25,.45,A))*y,Z=w>0?Math.max(0,X7(a*.6+d*31,V*4.5)-.35)*w:0,$=X7(a*.003+d*13,V*.05+n*7),T=Math.min(V,g3.width-V),z=1-.5*(1-d2(.1,.4+e,T)),D=(.93+.14*(L-.5))*(1+.07*$)*(1-.085*_-.3*Z)*z,X=t?[.2,.13,.08]:[.55,.4,.245];return r[0]=X[0]*D,r[1]=X[1]*D*(1-.04*_),r[2]=X[2]*D*(1-.08*_),r}var P0=[400,300],Ft=1.5,Bt=Y7({elevation:32,distance:380,target:[0,0,0],at:[200,200],scale:3.9});function a5(C,i,e=0){let t=E6(Bt,[C,e,i]);return[t[0],t[1]]}var Z5=[38,-36],Et=250,CH={cx:6,cy:-6,rx:63,squash:1,seed:2.3,spread:12,dry:10,recede:6,from:Z5,project:(C,i)=>a5(C,i,.4)};function Dt(C,i){let e=a5(C-1,i),t=a5(C+1,i),r=a5(C,i-1),o=a5(C,i+1),a=Math.hypot(t[0]-e[0],t[1]-e[1])/2,H=Math.hypot(o[0]-r[0],o[1]-r[1])/2;return{scale:a,squash:H/a}}var oH=`M${Ga(Bt,.3).map(([i,e])=>`${i.toFixed(2)} ${e.toFixed(2)}`).join(" L")}Z`,eM=a5(m4[0],m4[2],m4[1]),tM={side:{w:2072,h:663,cam:Y7({elevation:0,distance:1/0,target:[0,0,0],at:[1050,488],scale:26.1})},top:{w:2e3,h:2e3,cam:Y7({elevation:90,distance:1/0,target:[0,0,0],at:[998,994],scale:27.2})},"3q":{w:1500,h:1500,cam:Y7({elevation:42,distance:820,target:[0,0,0],at:[762,832],scale:19.55})}};function D6(C,i=""){return C?g`<image href=${C.url} x=${C.x} y=${C.y} width=${C.w} height=${C.h} preserveAspectRatio="none" class=${i} />`:g``}function aH(C,i){let e=s=>`${i}-${s}`,t=s=>`url(#${e(s)})`;if(C.trace){let s=tM[C.trace],L=iH(s.cam,C.trace,1,[1,.62,.55]);return v`<svg viewBox="0 0 ${s.w} ${s.h}" width=${s.w} height=${s.h} role="img" aria-label="Aqara water leak sensor">
      ${D6(L)}
    </svg>`}let r=C.dark,o=C.density,a=rH(Bt,"stage",{dark:r,density:o,w:P0[0],h:P0[1],water:Ft,boost:2.6},C.ready??(()=>{})),H=a5(-30,-48,0),n=eM,V=Dt(m4[0],m4[2]);return v`<svg class=${C.muted?"aq-muted":""} viewBox="0 0 ${P0[0]} ${P0[1]}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Aqara water leak sensor on the floor">
    <defs>
      ${P6(i,r)}
      <radialGradient id=${e("led")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#e9f4ff" stop-opacity="0.95" />
        <stop offset="0.22" stop-color="#5aa9ff" stop-opacity="0.75" />
        <stop offset="0.6" stop-color="#2f7fff" stop-opacity="0.22" />
        <stop offset="1" stop-color="#2f7fff" stop-opacity="0" />
      </radialGradient>
    </defs>
    ${D6(a.floor)}
    <g class=${r?"aq-dark":"aq-light"}>${F6(i,"aq-water",{x:H[0],y:H[1],rx:70,ry:9},D6(a.wet))}</g>
    ${D6(a.puck)}
    <g class="aq-led" opacity="0">
      <ellipse cx=${n[0]} cy=${n[1]} rx=${V.scale*4.2} ry=${V.scale*4.2*.5} fill=${t("led")} />
      <ellipse cx=${n[0]} cy=${n[1]} rx=${V.scale*9} ry=${V.scale*9*.45} fill=${t("led")} opacity="0.45" />
    </g>
  </svg>`}function zt(C,i){let e=C.querySelector(".aq-led");e&&e.setAttribute("opacity",i.toFixed(3))}var HH=`
  .aq-water .pd-water { display: none; }
  .aq-water .pd-wet { opacity: 0.3; }
  .aq-water .pd-edge { stroke-opacity: 0.32; stroke-width: 0.45; }
  .aq-water .pd-rim { stroke-opacity: 0.16; stroke-width: 0.6; }
  .aq-water .pd-glint { display: none; }
  .aq-muted { filter: saturate(0.2); opacity: 0.55; transition: opacity 0.6s, filter 0.6s; }
  .aq-dark .aq-water .pd-edge { stroke-opacity: 0.16; }
  .aq-dark .aq-water .pd-rim { stroke-opacity: 0.3; }
`;function nH(){let C="demo_aqara_leak_zha",i="kitchen_sink_leak_sensor",e="Kitchen Sink Leak Sensor";return{platform:"zha",device:i1(C,"LUMI","lumi.sensor_wleak.aq1","LUMI lumi.sensor_wleak.aq1",{name_by_user:e,sw_version:"0x00000005",identifiers:[["zha","00:15:8d:00:02:4a:7b:19"]]}),entities:[{entity_id:`binary_sensor.${i}`,state:"off",attributes:{friendly_name:e,device_class:"moisture"},reg:{name:null}},{entity_id:`sensor.${i}_battery`,state:"77",attributes:{friendly_name:`${e} Battery`,device_class:"battery",unit_of_measurement:"%",state_class:"measurement",battery_size:"CR2032",battery_quantity:1,battery_voltage:3.035},reg:{entity_category:"diagnostic"}},{entity_id:`sensor.${i}_device_temperature`,state:"70",attributes:{friendly_name:`${e} Device temperature`,device_class:"temperature",unit_of_measurement:"\xB0F",state_class:"measurement"},reg:{translation_key:"device_temperature",entity_category:"diagnostic"}},{entity_id:`button.${i}_identify`,state:"unknown",attributes:{friendly_name:`${e} Identify`,device_class:"identify"},reg:{entity_category:"diagnostic"}},{entity_id:`update.${i}_firmware`,state:"off",attributes:{friendly_name:`${e} Firmware`,device_class:"firmware",installed_version:"0x00000005",latest_version:"0x00000005"},reg:{entity_category:"config"}}],service:(t,r,o,a)=>rM(t,r,o,a),tick:iM({leak:`binary_sensor.${i}`,wetFrom:22,wetFor:46,period:110,checkIn:(t,r)=>{let o=3.035-.004*Math.sin(r/40);t.set(`sensor.${i}_battery`,String(Math.round((o-2.82)/.28*100)),{battery_voltage:Math.round(o*1e3)/1e3}),t.set(`sensor.${i}_device_temperature`,String(Math.round(70+Math.sin(r/90))))}})}}function rM(C,i,e,t){return i==="button"&&e==="press"&&C.set(t.entity_id,new Date().toISOString()),!0}function iM(C){let i=0,e=0;return(t,r)=>{i+=r;let o=i%C.period,a=o>=C.wetFrom&&o<C.wetFrom+C.wetFor,H=t.get(C.leak)?.state;if(H==="on"||H==="off"){let n=a?"on":"off";n!==H&&(t.set(C.leak,n),C.onReport?.(t))}e+=r,e>=60&&(e=0,C.checkIn?.(t,i))}}var VH=/sensor_wleak|flood\.agl02|flood\.acn001|sjcgq1[123]lm|wls-s01|wl-s02d|as010|water leak sensor/,CM=6,oM=60,aM=15,HM=2.85,e9=5e3,nM=1e3,H0=class H0 extends v1{constructor(){super(...arguments);this.primaryRole="leak";this.viewBox=P0;this.defaultName="Aqara Water Leak Sensor";this.roleSpecs={leak:{domains:["binary_sensor"],keys:["water_leak","moisture","ias_zone","leak"],deviceClasses:["moisture"],patterns:[/_water_leak$/,/_moisture$/,/_ias_?zone$/,/_leak$/,/_flood$/],filter:e=>!["battery","connectivity","tamper","problem","update","safety"].includes(e.state?.attributes.device_class??""),anyOfDomain:!0},battery_low:{domains:["binary_sensor"],keys:["battery_low"],deviceClasses:["battery"],patterns:[/_battery_low$/]},battery:{domains:["sensor"],keys:["battery"],deviceClasses:["battery"],units:["%"],patterns:[/_battery$/]},voltage:{domains:["sensor"],keys:["voltage","battery_voltage"],deviceClasses:["voltage"],units:["mV","V"],patterns:[/_voltage$/]},temperature:{domains:["sensor"],keys:["device_temperature"],deviceClasses:["temperature"],patterns:[/_device_temperature$/,/_temperature$/]},linkquality:{domains:["sensor"],keys:["lqi","linkquality"],units:["lqi"],patterns:[/_linkquality$/,/_lqi$/]},rssi:{domains:["sensor"],keys:["rssi"],deviceClasses:["signal_strength"],units:["dBm"],patterns:[/_rssi$/]},last_seen:{domains:["sensor"],keys:["last_seen"],deviceClasses:["timestamp"],patterns:[/_last_seen$/]},identify:{domains:["button"],keys:["identify"],deviceClasses:["identify"],patterns:[/_identify$/]}};this.puddle=new c4(CH);this.clock=0;this.dripIn=.4;this.landings=[];this.ledFrom=-1;this.density=H0.densityFor(420);this.imagesReady=()=>this.bump()}static getConfigElement(){return document.createElement("aqara-water-leak-card-editor")}static getStubConfig(e){return P1(e,["zha","mqtt","homekit_controller","matter"],t=>VH.test(`${t.model} ${t.modelId}`))}defaultDevice(e){return X1(e,["zha","mqtt","homekit_controller","matter"],t=>VH.test(`${t.model} ${t.modelId}`))[0]}demoFixture(){return nH()}getCardSize(){return 6}connectedCallback(){super.connectedCallback(),this.sinceTimer??=setInterval(()=>this._visible&&this.bump(),3e4)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.sinceTimer),this.sinceTimer=void 0}leak(){let e=this.ent("leak");if(!e)return"missing";if(e.state==="unavailable")return"unavailable";if(e.state!=="on"&&e.state!=="off")return"unknown";let t=e.state==="on";return(this._config?.invert?!t:t)?"wet":"dry"}reading(){let e=this.leak();return e==="wet"?!0:e==="dry"?!1:void 0}isOn(){let e=this.leak();return e==="wet"||e==="dry"}hasPower(){return!1}batteryPct(){return this.num("battery")}volts(){let e=this.num("voltage");return e!==void 0?this.attr("voltage","unit_of_measurement")==="mV"||e>100?e/1e3:e:this.num("battery","battery_voltage")}batteryLow(){if(this.isTrue("battery_low"))return!0;let e=this.batteryPct();if(e!==void 0&&e<=aM)return!0;let t=this.volts();return t!==void 0&&t<=HM}lastSeen(){let e=this.ent("last_seen");if(e&&e.state&&!["unknown","unavailable"].includes(e.state)){let r=Date.parse(e.state);if(Number.isFinite(r))return{at:r,exact:!0}}let t=0;for(let r of["leak","battery","voltage","temperature","linkquality","rssi","battery_low"]){let o=this.ent(r);if(!o||o.state==="unavailable")continue;let a=Date.parse((o.last_reported??o.last_updated)||"");Number.isFinite(a)&&(t=Math.max(t,a))}return t?{at:t,exact:!1}:void 0}since(){let e=this.ent("leak"),t=e?Date.parse(e.last_changed):NaN;return Number.isFinite(t)?t:void 0}span(e){let t=Math.max(0,Math.round(e/1e3));if(t<45)return;let r=Math.round(t/60);if(r<60)return{n:String(r),unit:"min"};let o=Math.floor(r/60);if(o<24)return r%60&&o<6?{n:`${o} h ${r%60}`,unit:"min"}:{n:String(o),unit:"h"};let a=Math.floor(o/24);return{n:String(a),unit:a===1?"day":"days"}}ago(e){let t=this.span(e);return t?`${t.n} ${t.unit}`:"under a minute"}agoText(e){let t=this.span(e);return t?`${t.n} ${t.unit} ago`:"just now"}clockTime(e){let t=new Date(e),r=this.h?.locale?.language||void 0,o=new Date().toDateString()===t.toDateString();try{return o?t.toLocaleTimeString(r,{hour:"numeric",minute:"2-digit"}):t.toLocaleString(r,{weekday:"short",hour:"numeric",minute:"2-digit"})}catch{return t.toISOString().slice(11,16)}}statusText(){let e=this.leak(),t=this.since();switch(e){case"missing":return"Not found";case"unavailable":return"Offline \xB7 no data";case"unknown":return"Waiting for the first report";case"wet":return t?`Leak detected \xB7 ${this.span(Date.now()-t)?this.ago(Date.now()-t):"just now"}`:"Leak detected";default:return t&&Date.now()-t<864e5?`Dry \xB7 since ${this.clockTime(t)}`:"Dry"}}alerts(){let e=[],t=this.leak(),r=this.since();if(t==="wet"?e.push({icon:X3,text:r?`Water at the sensor since ${this.clockTime(r)}${this.span(Date.now()-r)?` (${this.ago(Date.now()-r)})`:""}. Find the source and shut off the supply if needed.`:"Water at the sensor. Find the source and shut off the supply if needed.",tone:"error"}):t==="unavailable"?e.push({icon:p7,text:`No reports from the sensor, so a leak would go unnoticed. Zigbee marks a silent battery sensor unavailable (after ${CM} h in ZHA). Check the CR2032 and the distance to the nearest router.`,tone:"warn"}):t==="unknown"&&e.push({icon:J1,text:"No leak state yet. It appears with the sensor\u2019s next report.",tone:"info"}),this.batteryLow()&&t!=="unavailable"){let a=this.batteryPct(),H=this.volts(),n=[a!==void 0?`${this.fmt(a)} %`:"",H!==void 0?`${this.fmt(H,2)} V`:""].filter(Boolean).join(" \xB7 ");e.push({icon:r5,text:`Battery low${n?` (${n})`:""}. Replace the CR2032 under the screw-in bottom cap.`,tone:"warn"})}let o=this.lastSeen();return t==="dry"&&o?.exact&&Date.now()-o.at>2.5*oM*6e4&&e.push({icon:b1,text:`Not heard from for ${this.ago(Date.now()-o.at)}. It normally checks in about once an hour.`,tone:"warn"}),e}stats(){let e=[],t=this.leak(),r=this.since();if(e.push({key:"water",icon:t==="wet"?X3:i3,label:"Water",value:t==="wet"?"Wet":t==="dry"?"Dry":"\u2014",sub:t==="wet"||t==="dry"?r?`since ${this.clockTime(r)}`:void 0:t==="unavailable"?"Unavailable":"No data",tone:t==="wet"?"error":t==="dry"?"good":void 0,entity:this.eid("leak")}),this.ent("battery")||this.ent("voltage")){let s=this.batteryPct(),L=this.volts(),l=this.batteryLow();e.push({key:"battery",icon:l?r5:U3,label:"Battery",value:s!==void 0?this.fmt(s):L!==void 0?this.fmt(L,2):"\u2014",unit:s!==void 0?"%":L!==void 0?"V":void 0,sub:[s!==void 0&&L!==void 0?`${this.fmt(L,2)} V`:"",l?"low":"CR2032"].filter(Boolean).join(" \xB7 "),tone:l?"warn":void 0,entity:this.eid("battery")??this.eid("voltage")})}let o=this.ent("temperature");o&&e.push({key:"temp",icon:f2,label:"Sensor temp",value:this.fmt(this.num("temperature")),unit:o.attributes.unit_of_measurement,sub:"inside the sensor",entity:o.entity_id});let a=this.num("linkquality"),H=this.num("rssi");(this.ent("linkquality")||this.ent("rssi"))&&e.push({key:"signal",icon:sC,label:"Signal",value:a!==void 0?this.fmt(a):H!==void 0?this.fmt(H):"\u2014",unit:a!==void 0?"LQI":H!==void 0?"dBm":void 0,sub:a!==void 0?sH(a/255):H!==void 0?sH((H+95)/40):void 0,entity:this.eid("linkquality")??this.eid("rssi")});let n=this.lastSeen(),V=n?this.span(Date.now()-n.at):void 0;return e.push({key:"seen",icon:Me,label:"Last seen",value:n?V?V.n:"Now":"\u2014",unit:V?.unit,sub:n?`${V?"ago \xB7 ":""}${this.clockTime(n.at)}`:void 0,entity:this.eid("last_seen")}),e}static densityFor(e){let t=typeof window<"u"?Math.min(3,window.devicePixelRatio||1):1,r=e*t/P0[0];return Math.max(1,Math.min(4,Math.ceil(r*2)/2))}renderStage(){return aH({dark:this.dark,density:this.density,ready:this.imagesReady,muted:this.reading()===void 0},this.uid)}renderOverlay(){let e=this.leak();if(e==="missing")return b;let t=this.since(),r=e==="wet"?"Wet":e==="dry"?"Dry":e==="unavailable"?"Offline":"\u2014",o=e==="wet"?"Water at the probes":e==="dry"?"No water detected":e==="unavailable"?"No data":"Waiting for a report",a=this.lastSeen(),H=t?this.span(Date.now()-t):void 0,n=(e==="wet"||e==="dry")&&t?e==="wet"?`since ${this.clockTime(t)}${H?` \xB7 ${H.n} ${H.unit}`:""}`:H?`for ${H.n} ${H.unit}`:`since ${this.clockTime(t)}`:a?`last seen ${this.agoText(Date.now()-a.at)}`:"";return v`<div class="hero left">
      <div class="big ${e==="wet"?"wet":e==="dry"?"":"dim"}">${r}</div>
      <div class="cap">${o}</div>
      ${n?v`<div class="cap2">${n}</div>`:b}
    </div>`}renderControls(){if(!this.eid("identify")||!this.ent("identify")||this.st("identify")==="unavailable")return b;let t=this.ledFrom>=0&&performance.now()-this.ledFrom<e9;return v`<div class="chips">
      <button class="chip ${t?"on blinking":""}" title="Blink the sensor’s blue LED to find it" @click=${()=>this.identify()}>
        ${R(K3)} Identify <span class="state">${t?"Blinking":"Blink LED"}</span>
      </button>
    </div>`}identify(){let e=this.eid("identify");e&&(this.ledFrom=performance.now(),this.bump(),this.call("button","press",{entity_id:e}),setTimeout(()=>this.bump(),e9+50))}ledLevel(e){if(this.ledFrom<0)return 0;let t=e-this.ledFrom;if(t<0||t>e9)return 0;let r=t%nM;return r<30?r/30:r<230?1:r<330?1-(r-230)/100:0}wantsAnimation(){let e=this.reading();return e===!0||e===!1&&this.puddle.level>0||this.ledFrom>=0&&performance.now()-this.ledFrom<e9+100}onFrame(e,t){this.clock+=e;let r=this.reading(),o=r===!0;r!==void 0&&this.puddle.step(e,o),p4(this.renderRoot,"aq-water",this.puddle,.5+.5*Math.sin(this.clock*.6));let a=this.field;if(a)for(this.puddle.wet&&this.syncRipples(a),o&&(this.dripIn-=e,this.dripIn<=0&&(this.dripIn=1.1+Math.random()*.6,a.burst("fall",1),this.landings.push(this.clock+H0.FALL.seconds)));this.landings.length&&this.landings[0]<=this.clock;)this.landings.shift(),this.puddle.wet&&a.burst("ripple",3);zt(this.renderRoot,this.ledLevel(t))}updated(e){let t=this.reading(),r=this.animationsEnabled;t!==void 0&&(this.wetApplied===void 0||!r)&&this.puddle.settle(t),t!==void 0&&(this.wetApplied=t);let o=this.st("identify");if(o&&o!==this.lastIdentify){let H=Date.parse(o);this.lastIdentify!==void 0&&Number.isFinite(H)&&Date.now()-H<4e3&&performance.now()-this.ledFrom>e9&&(this.ledFrom=performance.now()-Math.max(0,Date.now()-H)),this.lastIdentify=o}super.updated(e),p4(this.renderRoot,"aq-water",this.puddle,.5),zt(this.renderRoot,r?this.ledLevel(performance.now()):0);let a=this.renderRoot.querySelector(".stage");if(a&&a.clientWidth>0){let H=H0.densityFor(a.clientWidth);H!==this.density&&(this.density=H,this.bump())}}syncRipples(e){let t=Dt(Z5[0],Z5[1]),r=H0.FALL.land;this.silhouette??=typeof Path2D<"u"?new Path2D(oH):void 0;let o=this.dark;e.set("ripple",{kind:"ring",x:r[0],y:r[1],rate:this.animationsEnabled?0:1.4,angle:0,speed:[0,0],life:[.35,.95],size:[.8*t.scale,21*t.scale],alpha:o?.3:.38,color:o?"214,226,238":"255,255,255",width:.6,squash:t.squash,fadeIn:.06,clipPath:this.puddle.path2d(),clipOut:this.silhouette})}syncEffects(e){let t=H0.FALL,r=this.dark;e.set("fall",{kind:"streak",x:t.enter[0],y:t.enter[1],rate:0,angle:t.angle,speed:[t.speed,t.speed],life:[t.seconds+1/60,t.seconds+1/60],size:[1.1,1.1],alpha:r?.5:.75,color:r?"220,232,245":"255,255,255",fadeIn:0,trail:1/60,clip:[0,-20,P0[0],t.land[1]+20]}),this.puddle.wet?this.syncRipples(e):e.set("ripple",null)}};H0.styles=[_1,k1,U`
      ${R1(HH)}
    `,U`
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
    `],H0.FALL=(()=>{let e=a5(Z5[0],Z5[1],Ft),t=0,r=Et;for(let L=0;L<30;L++){let l=(t+r)/2;a5(Z5[0],Z5[1],l)[1]>-4?t=l:r=l}let o=a5(Z5[0],Z5[1],t),H=Math.sqrt(2*9810*(Et-t/2)),V=t/H,s=Math.hypot(e[0]-o[0],e[1]-o[1]);return{land:e,enter:o,speed:s/V,seconds:V,angle:Math.atan2(e[1]-o[1],e[0]-o[0])}})();var z6=H0;function sH(C){return C>=.6?"strong":C>=.35?"good":C>=.18?"fair":"weak"}var It=Math.PI/180,LH=(C,i)=>[C[0]-i[0],C[1]-i[1],C[2]-i[2]],I6=(C,i)=>C[0]*i[0]+C[1]*i[1]+C[2]*i[2],VM=(C,i)=>[C[1]*i[2]-C[2]*i[1],C[2]*i[0]-C[0]*i[2],C[0]*i[1]-C[1]*i[0]];function T1(C){let i=C.azimuth*It,e=C.elevation*It,t=[Math.sin(i)*Math.cos(e),Math.sin(e),Math.cos(i)*Math.cos(e)],r=[Math.cos(i),0,-Math.sin(i)],o=VM(t,r);if(C.roll){let n=C.roll*It,V=Math.cos(n),s=Math.sin(n),L=[r[0]*V+o[0]*s,r[1]*V+o[1]*s,r[2]*V+o[2]*s];o=[o[0]*V-r[0]*s,o[1]*V-r[1]*s,o[2]*V-r[2]*s],r=L}let a=!Number.isFinite(C.distance),H=a?1200:C.distance;return{eye:[C.target[0]+t[0]*H,C.target[1]+t[1]*H,C.target[2]+t[2]*H],right:r,up:o,back:t,focal:a?0:C.scale*C.distance,scale:C.scale,cx:C.at[0],cy:C.at[1]}}function W1(C,i){let e=LH(i,C.eye),t=I6(e,C.right),r=I6(e,C.up),o=-I6(e,C.back);return C.focal>0?[C.cx+C.focal*t/o,C.cy-C.focal*r/o,o]:[C.cx+C.scale*t,C.cy-C.scale*r,o]}function $2(C,i){if(C.focal<=0)return C.scale;let e=-I6(LH(i,C.eye),C.back);return C.focal/e}var M=C=>{let i=C.toFixed(4).replace(/0+$/,"");return i.endsWith(".")?`${i}0`:i},H2=C=>`vec3(${M(C[0])}, ${M(C[1])}, ${M(C[2])})`,n0=(C,i)=>[C[0]-i[0],C[1]-i[1],C[2]-i[2]],t9=C=>Math.hypot(C[0],C[1],C[2]);function sM(C,i=-1/0){let e=C.length,t=(a,H,n,V,s)=>{let L=(s-n)/(V-n);return[a[0]+(H[0]-a[0])*L,a[1]+(H[1]-a[1])*L,a[2]+(H[2]-a[2])*L]},r=a=>a<0?n0(C[0],n0(C[1],C[0])):a>=e?n0(C[e-1],n0(C[e-2],C[e-1])):C[a],o=[];for(let a=0;a<e-1;a++){let[H,n,V,s]=[r(a-1),r(a),r(a+1),r(a+2)],L=0,l=L+Math.sqrt(t9(n0(n,H))),d=l+Math.sqrt(t9(n0(V,n))),p=d+Math.sqrt(t9(n0(s,V))),c=Math.max(8,Math.ceil(t9(n0(V,n))/.4));for(let m=0;m<c;m++){let f=l+(d-l)*m/c,u=t(H,n,L,l,f),x=t(n,V,l,d,f),A=t(V,s,d,p,f),h=t(t(u,x,L,d,f),t(x,A,l,p,f),l,d,f);o.push([h[0],Math.max(h[1],i),h[2]])}}return o.push(C[e-1]),o}function S3(C,i=-1/0,e=3){let t=sM(C,i),r=(n,V)=>{let s=n0(V,n),L=t9(s)||1;return[s[0]/L,s[1]/L,s[2]/L]},o=Math.cos(e*Math.PI/180),a=[t[0]],H=r(t[0],t[1]);for(let n=1;n<t.length-1;n++){let V=r(t[n],t[n+1]);V[0]*H[0]+V[1]*H[1]+V[2]*H[2]<o&&(a.push(t[n]),H=V)}return a.push(t[t.length-1]),a}function h4(C,i,e){let t=a=>{let H=[1/0,1/0,1/0],n=[-1/0,-1/0,-1/0];for(let V of a)for(let s=0;s<3;s++)H[s]=Math.min(H[s],V[s]),n[s]=Math.max(n[s],V[s]);return{c:H.map((V,s)=>(V+n[s])/2),h:H.map((V,s)=>(n[s]-V)/2)}},r=t(i),o=[];for(let a=0;a<i.length-1;a+=8){let H=i.slice(a,Math.min(i.length,a+9)),n=t(H),V=H.slice(1).map((s,L)=>`    d = min(d, sdSeg(p, ${H2(H[L])}, ${H2(s)}));`).join(`
`);o.push(`  if (sdBox(p - ${H2(n.c)}, ${H2(n.h)}) < d) {
${V}
  }`)}return`float ${C}Box(vec3 p) { return sdBox(p - ${H2(r.c)}, ${H2(r.h.map(a=>a+e+1))}); }
float ${C}(vec3 p) {
  float d = 1e5;
${o.join(`
`)}
  return d - ${M(e)};
}`}var N6=11.11,w1=-80,W6=-62,lH={barrelR:17.5,barrelX:[-20,14],cupR:14,cupEnd:40,ringX:[14,21],ringApothem:16.6,taperX:[-24,-20],bossR:9.5,bossTop:23,nutApothem:9.2,nutTop:27,drain:{x:-10,y:-5,r:6,z:23}},MH={flat:{u0:-8,u1:27,w:7.2,y0:27.3,y1:29.7},riser:{a:[26.5,28.6],b:[39,43.6],w:6.2,t:1.25},grip:{u0:38,u1:101,w:9,y:44,t:2.8}},Nt=7,H5={x:43,z:-4,r:8},A4={zc:.5,a:70.3,b:29.5,n:3,crown:105.5,domeX:3,domeZ:1.2,bottom:66,seam:81};function G6(C,i){let e=C/60,t=(i-A4.zc)/29;return A4.crown-A4.domeX*e*e-A4.domeZ*t*t}var n2=[-36.4,-N6-.9,0],l1={x:4,z:18,w:26,h:31,d:8,heading:188},dH=16,Wt=(()=>{let C=l1.heading*Math.PI/180,i=[Math.cos(C),Math.sin(C)];return{along:i,across:[-i[1],i[0]],mid:dH}})();function r9(C,i,e){let{along:t,across:r}=Wt,o=i-dH;return[l1.x+r[0]*C+t[0]*o,w1+l1.d/2+e,l1.z+r[1]*C+t[1]*o]}var i9=[-8,12],j1=[400,360],_3=T1({target:[0,12,0],azimuth:32,elevation:24,distance:700,scale:1.28,at:[252,210]}),HA={lr:{w:1067,h:1067,cam:T1({target:[0,0,0],azimuth:.8,elevation:1.7,distance:1500,scale:3.38,at:[541.5,425.9],roll:-.4})},video:{w:1280,h:720,cam:T1({target:[0,0,0],azimuth:0,elevation:12,distance:900,scale:3.71,at:[655,518]})},semi:{w:1e3,h:1e3,cam:T1({target:[0,40,0],azimuth:31.7,elevation:24.2,distance:1500,scale:5.73,at:[517.5,473.9],roll:-3.4})},bottom:{w:667,h:667,cam:T1({target:[0,0,0],azimuth:180,elevation:-90,distance:1/0,scale:4.26,at:[334,300]})},top:{w:1e3,h:640,cam:T1({target:[0,0,0],azimuth:0,elevation:90,distance:1/0,scale:6,at:[500,330]})}};var n5=C=>W1(_3,C),U6=$2(_3,n2),cH=n5(n2),pH=n5([n2[0],w1+.4,n2[2]]),g2={x:cH[0],y:cH[1],floor:pH[1],landX:pH[0]},Ut=(()=>{let C=n5([n2[0]-5,w1,n2[2]]),i=n5([n2[0]+5,w1,n2[2]]),e=n5([n2[0],w1,n2[2]-5]),t=n5([n2[0],w1,n2[2]+5]);return Math.hypot(t[0]-e[0],t[1]-e[1])/Math.hypot(i[0]-C[0],i[1]-C[1])})();function q6(C,i,e=.3){let t=n5([C,w1+e,i]);return[t[0],t[1]]}var V0={cx:i9[0],cy:i9[1],rx:58,squash:1,seed:3,spread:12,dry:10,recede:4,from:[n2[0],n2[2]],project:(C,i)=>q6(C,i)},uH=(()=>{let C=[[13,0],[15.5,18],[15.5,26],[3,l1.h+4]],i=[];for(let[a,H]of C)for(let n of[-1,1])for(let V of[-l1.d/2,l1.d/2]){let s=n5(r9(n*a,H,V));i.push([s[0],s[1]])}i.sort((a,H)=>a[0]-H[0]||a[1]-H[1]);let e=(a,H,n)=>(H[0]-a[0])*(n[1]-a[1])-(H[1]-a[1])*(n[0]-a[0]),t=a=>{let H=[];for(let n of a){for(;H.length>=2&&e(H[H.length-2],H[H.length-1],n)<=0;)H.pop();H.push(n)}return H.slice(0,-1)},r=[...t(i),...t([...i].reverse())],o=0;return r.forEach((a,H)=>{let n=r[(H+1)%r.length];o+=a[0]*n[1]-n[0]*a[1]}),o>0&&r.reverse(),`M${r.map(([a,H])=>`${a.toFixed(2)} ${H.toFixed(2)}`).join(" L")}Z`})(),f4=(()=>{let C=[H5.x,G6(H5.x,H5.z)+.2,H5.z],i=n5(C),e=6.2,t=n5([C[0]+e,G6(C[0]+e,C[2])+.2,C[2]]),r=n5([C[0],G6(C[0],C[2]+e)+.2,C[2]+e]);return{cx:i[0],cy:i[1],a:[t[0]-i[0],t[1]-i[1]],b:[r[0]-i[0],r[1]-i[1]]}})(),v4=C=>C.toFixed(3),Gt=C=>`matrix(${v4(f4.a[0]*C)} ${v4(f4.a[1]*C)} ${v4(f4.b[0]*C)} ${v4(f4.b[1]*C)} ${v4(f4.cx)} ${v4(f4.cy)})`,LM={idle:["#eafff0","#3ddc7a"],opening:["#eafff0","#3ddc7a"],closing:["#fff8de","#ffc23d"],alarm:["#ffe9e6","#ff3b30"]},mH=q6(i9[0]-8,i9[1]-30);function hH(C,i,e){let t=n=>`${i}-${n}`,r=n=>`url(#${t(n)})`,o=C.led==="off"||C.ledLevel<=0?void 0:LM[C.led],a=Math.max(.25,C.ledLevel),H=`0 0 ${j1[0]} ${j1[1]}`;return v`<canvas class="vz-back"></canvas>
    <svg class="vz-mid ${C.dark?"vz-dark":""}" viewBox=${H} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs>${P6(i,C.dark)}</defs>
      ${F6(i,"vz-pd",{x:mH[0],y:mH[1],rx:26,ry:26*Ut})}
    </svg>
    <canvas class="vz-obj"></canvas>
    <svg class="vz-top" viewBox=${H} preserveAspectRatio="xMidYMid meet" role="img"
      aria-label="Zooz Titan valve actuator clamped over a ball valve on a copper water line">
      <defs>
        ${o?g`<radialGradient id=${t("led")} cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stop-color=${o[0]} stop-opacity="1" />
              <stop offset="0.35" stop-color=${o[1]} stop-opacity="0.9" />
              <stop offset="1" stop-color=${o[1]} stop-opacity="0" />
            </radialGradient>
            <radialGradient id=${t("halo")} cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stop-color=${o[1]} stop-opacity=${C.dark?.55:.4} />
              <stop offset="0.5" stop-color=${o[1]} stop-opacity=${C.dark?.16:.1} />
              <stop offset="1" stop-color=${o[1]} stop-opacity="0" />
            </radialGradient>
            <radialGradient id=${t("core")} cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stop-color=${o[1]} stop-opacity="0.95" />
              <stop offset="0.55" stop-color=${o[1]} stop-opacity="0.75" />
              <stop offset="1" stop-color=${o[1]} stop-opacity="0" />
            </radialGradient>`:g``}
        <radialGradient id=${t("bead")} cx="0.36" cy="0.3" r="0.78">
          <stop offset="0" stop-color="#ffffff" stop-opacity="0.95" />
          <stop offset="0.16" stop-color="#ffffff" stop-opacity="0.7" />
          <stop offset="0.32" stop-color="#dce8f3" stop-opacity="0.22" />
          <stop offset="0.78" stop-color="#9db2c6" stop-opacity="0.24" />
          <stop offset="1" stop-color="#3e5468" stop-opacity="0.7" />
        </radialGradient>
      </defs>
      ${o?g`<g class="vz-led ${C.led}" style=${`--vz-led:${(.35+.65*a).toFixed(3)}`}>
            <circle r="1" transform=${Gt(2.6)} fill=${r("halo")} />
            <circle r="1" transform=${Gt(.95)} fill=${r("core")} />
            <circle class="vz-led-hot" r="1" transform=${Gt(.7)} fill=${r("led")} />
          </g>`:g``}
      <ellipse class="vz-bead" cx=${g2.x} cy=${g2.y} rx="0" ry="0" fill=${r("bead")} />
      ${e?g``:g`<text x=${j1[0]/2} y=${j1[1]/2} text-anchor="middle" font-size="12" fill="currentColor" opacity="0.6">3D view needs WebGL</text>`}
    </svg>`}var AH=`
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
`;var F0=2.3,lM=S3([[-47,58,-23],[-49,53,-29.5],[-58,44,-32],[-71,26,-32],[-78,-6,-30],[-81,-44,-26],[-82.5,w1+14,-20.5],[-84.5,w1+6.5,-14.5],[-87.5,w1+3.4,-10],[-92,w1+F0+.25,-6],[-98,w1+F0+.02,-2.5],[-120,w1+F0,2],[-200,w1+F0,8],[-340,w1+F0,11],[-560,w1+F0,12]],w1+F0),B0=1.1,MM=S3([...[[3.2,4],[6,3.95],[10,3.6],[14,2.95],[18,2.2],[22,1.6],[26,1.25],[30,1.1]].map(([C,i])=>r9(0,l1.h+C,i-l1.d/2)),[l1.x-61,w1+B0,l1.z-4.5],[l1.x-84,w1+B0,l1.z-2],[l1.x-118,w1+B0,l1.z+3],[l1.x-184,w1+B0,l1.z+9],[l1.x-334,w1+B0,l1.z+15],[-640,w1+B0,l1.z+16]],w1+B0),fH=(()=>{let C=[1/0,1/0,1/0],i=[-1/0,-1/0,-1/0];for(let e of[-l1.w/2-3,l1.w/2+3])for(let t of[-1,l1.h+4.5])for(let r of[-l1.d/2-.5,l1.d/2+1]){let o=r9(e,t,r);for(let a=0;a<3;a++)C[a]=Math.min(C[a],o[a]),i[a]=Math.max(i[a],o[a])}return{c:C.map((e,t)=>(e+i[t])/2),h:C.map((e,t)=>(i[t]-e)/2)}})(),{along:vH,across:xH,mid:dM}=Wt,C9=.22,s0=A4,t1=lH,B1=MH,Z3=(()=>{let[C,i]=B1.riser.a,[e,t]=B1.riser.b,r=Math.hypot(e-C,t-i);return{cu:(C+e)/2,cy:(i+t)/2,ca:(e-C)/r,sa:(t-i)/r,hl:r/2}})(),cM=`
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
  float barrel = sdCyl(r, p.x - ${M((t1.barrelX[0]+t1.barrelX[1])/2)}, ${M(t1.barrelR)}, ${M((t1.barrelX[1]-t1.barrelX[0])/2)}, 3.0);
  float taper = max(r - mix(${M(t1.barrelR-1.5)}, ${M(t1.cupR)}, clamp((${M(t1.barrelX[0])} - p.x) / ${M(t1.taperX[1]-t1.taperX[0])}, 0.0, 1.0)), abs(p.x - ${M((t1.taperX[0]+t1.taperX[1])/2)}) - ${M((t1.taperX[1]-t1.taperX[0])/2+.6)});
  float ring = max(sdHex(p.yz, ${M(t1.ringApothem)}) - 0.6, abs(p.x - ${M((t1.ringX[0]+t1.ringX[1])/2)}) - ${M((t1.ringX[1]-t1.ringX[0])/2)});
  // sweat cups, with a small bead at each mouth
  float cupL = sdCyl(r, p.x - ${M((t1.taperX[0]-t1.cupEnd)/2)}, ${M(t1.cupR)}, ${M((t1.cupEnd+t1.taperX[0])/2)}, 1.0);
  float cupR = sdCyl(r, p.x - ${M((t1.ringX[1]+t1.cupEnd)/2)}, ${M(t1.cupR)}, ${M((t1.cupEnd-t1.ringX[1])/2)}, 1.0);
  float body = smin(barrel, min(taper, cupL), 2.0);
  body = min(body, min(ring, cupR));
  // stem neck and hex packing nut
  float boss = sdCyl(length(p.xz), p.y - ${M(t1.bossTop-6)}, ${M(t1.bossR)}, 6.0, 1.4);
  body = smin(body, boss, 3.0);
  float nut = max(sdHex(p.xz, ${M(t1.nutApothem)}) - 0.4, abs(p.y - ${M((t1.bossTop+t1.nutTop)/2)}) - ${M((t1.nutTop-t1.bossTop)/2)});
  body = min(body, nut);
  // drain cap on the front, low on the barrel
  vec2 dc = p.xy - vec2(${M(t1.drain.x)}, ${M(t1.drain.y)});
  float cap = sdCyl(length(dc), p.z - ${M(t1.drain.z-5)}, ${M(t1.drain.r)}, 5.0, 0.9);
  body = smin(body, cap, 1.4);
  vec2 res = vec2(body, M_BRASS);
  // solder fillets where the pipe enters the cups
  float solder = length(vec2(r - ${M(N6+.3)}, ax - ${M(t1.cupEnd+.15)})) - 1.0;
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
  float sleeveBot = uBare > 0.5 ? 36.0 : ${M(36+Nt)};
  float sleeve = sdCyl(pr, q.y - 0.5 * (sleeveBot + 57.1), 12.6, 0.5 * (57.1 - sleeveBot), 0.9);
  // fork (grey Delrin, as on the LR): a U round the foot of the sleeve, rounded behind and open in
  // front, its two prongs reaching forward either side of the handle with a short tooth at each tip
  // (the underside, straight-on and parts shots). Installed, it rides on the handle FORK_LIFT higher
  // than it hangs in the product shots, which are rendered with uBare.
  vec3 qf0 = q - vec3(0.0, uBare > 0.5 ? 0.0 : ${M(Nt)}, 0.0);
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
  float flatEnd = sdRBox(q - vec3(0.0, ${M((B1.flat.y0+B1.flat.y1)/2)}, ${M((B1.flat.u0+B1.flat.u1)/2)}), vec3(${M(B1.flat.w)}, ${M((B1.flat.y1-B1.flat.y0)/2)}, ${M((B1.flat.u1-B1.flat.u0)/2)}), 0.8);
  vec2 rl = vec2(q.z - ${M(Z3.cu)}, q.y - ${M(Z3.cy)});
  rl = vec2(${M(Z3.ca)} * rl.x + ${M(Z3.sa)} * rl.y, -${M(Z3.sa)} * rl.x + ${M(Z3.ca)} * rl.y);
  float ris = sdRBox(vec3(q.x, rl.y, rl.x), vec3(${M(B1.riser.w)}, ${M(B1.riser.t)}, ${M(Z3.hl+1.2)}), 0.6);
  float metal = min(flatEnd, ris);
  float stem = sdCyl(pr, q.y - ${M((t1.nutTop+B1.flat.y0)/2)}, 3.6, ${M((B1.flat.y0-t1.nutTop)/2+.4)}, 0.3);
  float lnut = max(sdHex(q.xz, 5.0) - 0.3, abs(q.y - ${M(B1.flat.y1+1.75)}) - 1.75);
  metal = min(metal, min(stem, lnut));
  if (uBare > 0.5) return res;
  res = opU(res, vec2(metal, M_STEEL));
  float gl2 = sdRect(vec2(q.x, q.z - ${M((B1.grip.u0+B1.grip.u1)/2)}), vec2(${M(B1.grip.w)}, ${M((B1.grip.u1-B1.grip.u0)/2)}), 5.0);
  vec2 gw = vec2(gl2 + 2.4, abs(q.y - ${M(B1.grip.y)}) - ${M(B1.grip.t)} + 2.4);
  float grip = min(max(gw.x, gw.y), 0.0) + length(max(gw, 0.0)) - 2.4;
  res = opU(res, vec2(grip, M_GRIP));
  return res;
}

// ---- housing, legs and collar --------------------------------------------------------------------
/** Plan of the housing: a superellipse, squarer behind (where the legs come down) than in front. */
float sdPlan(vec2 q) {
  vec2 ab = vec2(${M(s0.a)}, ${M(s0.b)});
  float n = q.y < 0.0 ? 3.4 : ${M(s0.n)};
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
  vec2 q = vec2(p.x, p.z - ${M(s0.zc)});
  float dp = sdPlan(q);
  float top = ${M(s0.crown)} - ${M(s0.domeX)} * (q.x / 60.0) * (q.x / 60.0) - ${M(s0.domeZ)} * (q.y / 29.0) * (q.y / 29.0);
  // the underside is about 3 mm higher at the right end of the arch than the left (LR shot)
  float bot = ${M(s0.bottom)} + 0.6 + 1.5 * clamp(p.x / 30.0, -1.0, 1.0);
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
${h4("powerCable",lM,F0)}
${h4("probeLead",MM,B0)}
/**
 * The leak probe, lying flat. In its own frame x runs across its face, y along it from the feet to the
 * peak and z out of its face, which looks up.
 */
vec2 mapProbe(vec3 p) {
  vec3 q0 = p - vec3(${M(l1.x)}, ${M(w1+l1.d/2)}, ${M(l1.z)});
  vec3 q = vec3(dot(q0.xz, vec2(${M(xH[0])}, ${M(xH[1])})), dot(q0.xz, vec2(${M(vH[0])}, ${M(vH[1])})) + ${M(dM)}, q0.y);
  float ux = abs(q.x);
  float wz = abs(q.z);
  // outline of the tab: square sides, a low roof up to the peak, two feet with a notch between them
  float outline = max(max(ux - ${M(l1.w/2)}, (q.y + 0.54 * ux - ${M(l1.h)}) * 0.88), -q.y);
  outline = max(outline, -max(ux - 7.5, (q.y + 0.47 * ux - 6.0) * 0.905));
  // its faces: flat below a shallow V across them, bevelled back above it toward the peak
  float faces = max(wz - ${M(l1.d/2)}, (wz + ${M(C9)} * q.y - ${M(C9*.35)} * ux - ${M(l1.d/2+C9*17.7)}) * ${M(1/Math.hypot(1,C9,C9*.35))});
  float d = rinter(outline, faces, 0.8);
  // a mounting ear at each shoulder: a short tube through the tab
  vec2 ec = vec2(ux - 11.0, q.y - 22.0);
  d = smin(d, sdCyl(length(ec), q.z, 4.0, ${M(l1.d/2)}, 0.7), 1.2);
  d = max(d, 1.8 - length(ec));
  // strain relief at the peak, with a ring round its top
  float rr = length(q.xz);
  d = smin(d, sdCyl(rr, q.y - ${M(l1.h+.8)}, 2.3, 2.6, 0.5), 1.0);
  d = min(d, sdCyl(rr, q.y - ${M(l1.h+2.6)}, 2.8, 0.45, 0.3));
  vec2 res = vec2(d, M_PROBE);
  // the two pins: metal strips showing in a window on the face, and their ends in the notch between the feet
  float strips = sdRBox(vec3(ux - 1.8, q.y - 10.5, q.z - ${M(l1.d/2-.1)}), vec3(0.75, 3.6, 0.4), 0.2);
  float pins = sdRBox(vec3(ux - 1.8, q.y - 3.3, q.z), vec3(0.7, 2.6, 0.45), 0.2);
  return opU(res, vec2(min(strips, pins), M_CONTACT));
}

vec2 mapObj(vec3 p) {
  vec2 res = vec2(max(length(p.yz) - ${M(N6)}, abs(p.x) - 900.0), M_COPPER);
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
  if (sdBox(p - ${H2(fH.c)}, ${H2(fH.h)}) < res.x) res = opU(res, mapProbe(p));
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
      float sg = 1.0 - smoothstep(0.18, 0.55, abs(p.y - ${M(s0.seam)}));
      mt.alb *= 1.0 - 0.55 * sg * step(abs(n.y), 0.85);
      aoK *= 1.0 - 0.35 * sg;
      if (n.y > 0.8) {
        vec2 lp = vec2(p.x + 41.0, -(p.z + 5.0));
        float lg = sdLogo(lp);
        float cov = 1.0 - smoothstep(-0.25, 0.25, lg);
        mt.alb = mix(mt.alb, vec3(0.42, 0.43, 0.45), cov * 0.85);
        vec2 bp = p.xz - vec2(${M(H5.x)}, ${M(H5.z)});
        float br = length(bp);
        float ring = 1.0 - smoothstep(0.12, 0.45, abs(br - ${M(H5.r)}));
        mt.alb *= 1.0 - 0.16 * ring;
        float inside = 1.0 - smoothstep(${M(H5.r-.4)}, ${M(H5.r)}, br);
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
    float machined = step(${M(t1.ringX[1])}, abs(p.x)) + step(${M(t1.bossTop)}, p.y);
    mt.rough = mix(mt.rough, 0.24, clamp(machined, 0.0, 1.0));
    n = normalize(n + 0.06 * (vec3(vnoise3(p * 4.0), vnoise3(p * 4.0 + 7.0), vnoise3(p * 4.0 + 13.0)) - 0.5));
    frostable = 1.0;
    wetK = 1.0;
  } else if (m == M_COPPER) {
    mt.metal = 1.0;
    float ox = fbm2(vec2(p.x * 0.018, atan(p.y, p.z) * 0.9));
    float streak = vnoise(vec2(p.x * 0.004, atan(p.y, p.z) * 9.0));
    float nearJoint = 1.0 - smoothstep(${M(t1.cupEnd+1)}, ${M(t1.cupEnd+9)}, abs(p.x));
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
    float dj = length(vec2(p.x - ${M(n2[0])}, max(p.y - ${M(n2[1]+3)}, 0.0)));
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
  float tF = rd.y < 0.0 ? (${M(w1)} - ro.y) / rd.y : 1e9;
  float tW = rd.z < 0.0 ? (${M(W6)} - ro.z) / rd.z : 1e9;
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
  float corner = isFloor > 0.5 ? p.z - ${M(W6)} : p.y - ${M(w1)};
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
        float tw2 = r.z < 0.0 ? (${M(W6)} - p.z) / r.z : 1e9;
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
`,pM=`
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`,mM=["uOrigin","uStep","uH","uEye","uRight","uUp","uBack","uFocal","uScale","uCenter","uAngle","uFrost","uWet","uDark","uLayer","uWater","uTint","uBare"],w5,gH=!1,qt=new Set;function SH(C){return qt.add(C),()=>qt.delete(C)}function bH(C,i,e){let t=C.createShader(i);if(C.shaderSource(t,e),C.compileShader(t),!C.getShaderParameter(t,C.COMPILE_STATUS)&&!C.isContextLost()){let r=C.getShaderInfoLog(t);throw new Error(`zooz shader: ${r}`)}return t}function yH(C){let i=C.getContext("webgl",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,preserveDrawingBuffer:!1,powerPreference:"default"});if(!i)return;let e=i.createProgram();if(i.attachShader(e,bH(i,i.VERTEX_SHADER,pM)),i.attachShader(e,bH(i,i.FRAGMENT_SHADER,cM)),i.bindAttribLocation(e,0,"aPos"),i.linkProgram(e),!i.getProgramParameter(e,i.LINK_STATUS)&&!i.isContextLost())throw new Error(`zooz shader link: ${i.getProgramInfoLog(e)}`);i.useProgram(e);let t=i.createBuffer();i.bindBuffer(i.ARRAY_BUFFER,t),i.bufferData(i.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),i.STATIC_DRAW),i.enableVertexAttribArray(0),i.vertexAttribPointer(0,2,i.FLOAT,!1,0,0);let r={};for(let o of mM)r[o]=i.getUniformLocation(e,o);return{gl:i,canvas:C,prog:e,u:r}}function _H(){if(w5||gH)return w5;if(typeof document>"u")return;let C=document.createElement("canvas");C.width=64,C.height=64;try{w5=yH(C)}catch(i){console.warn(i),w5=void 0}if(!w5){gH=!0;return}return C.addEventListener("webglcontextlost",i=>{i.preventDefault(),w5=void 0}),C.addEventListener("webglcontextrestored",()=>{try{w5=yH(C)}catch{w5=void 0}if(w5)for(let i of qt)i()}),w5}function j6(){return!!_H()}function K6(C,i,e,t,r,o,a,H=[1,.55,.45],n=!0){let V=_H();if(!V)return!1;let{gl:s,canvas:L,u:l}=V;if(s.isContextLost())return!1;let d=Math.max(1,Math.round(t.w*r)),p=Math.max(1,Math.round(t.h*r));return(L.width<d||L.height<p)&&(L.width=Math.max(L.width,d),L.height=Math.max(L.height,p)),s.viewport(0,0,d,p),s.disable(s.SCISSOR_TEST),s.uniform2f(l.uOrigin,t.x,t.y),s.uniform2f(l.uStep,t.w/d,t.h/p),s.uniform1f(l.uH,p),s.uniform3fv(l.uEye,C.eye),s.uniform3fv(l.uRight,C.right),s.uniform3fv(l.uUp,C.up),s.uniform3fv(l.uBack,C.back),s.uniform1f(l.uFocal,C.focal),s.uniform1f(l.uScale,C.scale),s.uniform2f(l.uCenter,C.cx,C.cy),s.uniform1f(l.uAngle,i.angle*Math.PI/180),s.uniform1f(l.uFrost,i.frost),s.uniform1f(l.uWet,i.wet),s.uniform1f(l.uDark,i.dark?1:0),s.uniform1f(l.uLayer,e==="backdrop"||e==="water"?0:e==="objects"?1:2),s.uniform1f(l.uWater,e==="water"?1:0),s.uniform3fv(l.uTint,H),s.uniform1f(l.uBare,i.bare?1:0),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.drawArrays(s.TRIANGLES,0,3),o.save(),o.imageSmoothingEnabled=!0,o.imageSmoothingQuality="high",n&&o.clearRect(a.x,a.y,a.w,a.h),o.drawImage(L,0,L.height-p,d,p,a.x,a.y,a.w,a.h),o.restore(),!0}var ZH=(()=>{let C=[],i=[],e=V0.rx*1.4;for(let[H,n]of[[V0.cx,V0.cy],V0.from??[V0.cx,V0.cy]])for(let V=0;V<24;V++){let s=V/24*Math.PI*2,L=q6(H+Math.cos(s)*e,n+Math.sin(s)*e);C.push(L[0]),i.push(L[1])}let t=Math.max(0,Math.floor(Math.min(...C))-2),r=Math.max(0,Math.floor(Math.min(...i))-2),o=Math.min(j1[0],Math.ceil(Math.max(...C))+2),a=Math.min(j1[1],Math.ceil(Math.max(...i))+2);return{x:t,y:r,w:o-t,h:a-r}})(),Q6=C=>C.getContext("2d"),Y6=class{constructor(i){this.root=i;this.dry=document.createElement("canvas");this.wet=document.createElement("canvas");this.keys={back:"",wet:"",obj:""};this.slow=!1}reset(){this.keys={back:"",wet:"",obj:""}}canvases(){let i=this.root.querySelector("canvas.vz-back"),e=this.root.querySelector("canvas.vz-obj");return i&&e?[i,e]:void 0}density(i){let e=i.clientWidth;if(!e)return 0;let t=typeof window<"u"?Math.min(2.5,window.devicePixelRatio||1):1;return Math.max(.5,Math.min(3,e*t/j1[0]))}paint(i,e,t){if(!j6())return!1;let r=this.canvases();if(!r)return!0;let[o,a]=r,H=this.density(a);if(!H)return!0;let n=Math.round(j1[0]*H),V=Math.round(j1[1]*H);(a.width!==n||a.height!==V)&&(a.width=o.width=n,a.height=o.height=V,this.reset());let s=t==="final",L=Math.round(i.angle*10)/10,l=!1,d=`${n}|${i.dark}|${L}|${t}`;if(d!==this.keys.back){let c=H*(s?.65:.4);this.dry.width=Math.max(1,Math.round(j1[0]*c)),this.dry.height=Math.max(1,Math.round(j1[1]*c));let m=Q6(this.dry);if(!m)return!0;K6(_3,i,"backdrop",{x:0,y:0,w:j1[0],h:j1[1]},c,m,{x:0,y:0,w:this.dry.width,h:this.dry.height}),this.keys.back=d,this.keys.wet="",l=!0}if(e.wet&&this.keys.wet!==d){let c=ZH,m=H*(s?.75:.45);this.wet.width=Math.max(1,Math.round(c.w*m)),this.wet.height=Math.max(1,Math.round(c.h*m));let f=Q6(this.wet);f&&K6(_3,i,"water",c,m,f,{x:0,y:0,w:this.wet.width,h:this.wet.height}),this.keys.wet=d,l=!0}l&&this.composite(e);let p=`${n}|${i.dark}|${L}|${i.frost.toFixed(2)}|${i.wet.toFixed(2)}|${t}`;if(p!==this.keys.obj){let c=Q6(a);if(!c)return!0;let m=s&&!this.slow?Math.min(2,Math.sqrt(24e5/(n*V))):Math.min(1,1.6/H),f=performance.now();K6(_3,i,"objects",{x:0,y:0,w:j1[0],h:j1[1]},H*m,c,{x:0,y:0,w:n,h:V}),s&&performance.now()-f>400&&(this.slow=!0),this.keys.obj=p}return!0}composite(i){let e=this.canvases();if(!e||!this.keys.back)return;let[t]=e,r=Q6(t);if(!r||(r.setTransform(1,0,0,1,0,0),r.imageSmoothingEnabled=!0,r.imageSmoothingQuality="high",r.clearRect(0,0,t.width,t.height),r.drawImage(this.dry,0,0,t.width,t.height),!i.wet||!this.keys.wet||typeof Path2D>"u"))return;let o=t.width/j1[0],a=ZH;r.save(),r.setTransform(o,0,0,o,0,0),r.clip(new Path2D(i.outline())),r.setTransform(1,0,0,1,0,0),r.drawImage(this.wet,0,0,this.wet.width,this.wet.height,a.x*o,a.y*o,a.w*o,a.h*o),r.restore()}};var X6=6;function wH(C={}){let i="demo_zooz_zac36",e="main_water_valve",t={sw:`switch.${e}`,open:`binary_sensor.${e}_on_open`,leak:`binary_sensor.${e}_water_leak_detected`,temp:`sensor.${e}_air_temperature`,over:`binary_sensor.${e}_overheat_detected`,under:`binary_sensor.${e}_underheat_detected`,jam:`binary_sensor.${e}_valve_jammed`,mains:`binary_sensor.${e}_ac_mains_re_connected`,mainsLost:`binary_sensor.${e}_ac_mains_disconnected`,batLow:`binary_sensor.${e}_back_up_battery_is_low`,batGone:`binary_sensor.${e}_back_up_battery_disconnected`,bat:`sensor.${e}_battery_level`,invert:`select.${e}_invert_water_valve_report`,autoClose:`select.${e}_allow_valve_control_water_leak_detected`,led:`number.${e}_led_brightness_level`},r=!!C.battery,o=h=>`Main Water Valve ${h}`,a={entity_category:"diagnostic"},H={entity_category:"config"},n=["Disable","Enable"],V=[{entity_id:t.sw,state:"on",attributes:{friendly_name:"Main Water Valve"}},{entity_id:t.open,state:"on",attributes:{friendly_name:o("On / Open")}},{entity_id:t.leak,state:"off",attributes:{friendly_name:o("Water leak detected"),device_class:"moisture"}},{entity_id:t.temp,state:"61.4",attributes:{friendly_name:o("Air temperature"),device_class:"temperature",state_class:"measurement",unit_of_measurement:"\xB0F"}},{entity_id:t.over,state:"off",attributes:{friendly_name:o("Overheat detected"),device_class:"heat"},reg:a},{entity_id:t.under,state:"off",attributes:{friendly_name:o("Underheat detected"),device_class:"heat"},reg:a},{entity_id:t.jam,state:"off",attributes:{friendly_name:o("Valve jammed"),device_class:"problem"},reg:a},{entity_id:t.mains,state:"on",attributes:{friendly_name:o("AC mains re-connected"),device_class:"plug"},reg:a},{entity_id:t.mainsLost,state:"off",attributes:{friendly_name:o("AC mains disconnected")},reg:a},{entity_id:`binary_sensor.${e}_power_has_been_applied`,state:"off",attributes:{friendly_name:o("Power has been applied")},reg:a},{entity_id:t.batLow,state:"off",attributes:{friendly_name:o("Back-up battery is low")},reg:a},{entity_id:t.batGone,state:r?"off":"on",attributes:{friendly_name:o("Back-up battery disconnected")},reg:a},{entity_id:t.bat,state:r?"100":"0",attributes:{friendly_name:o("Battery level"),device_class:"battery",state_class:"measurement",unit_of_measurement:"%"},reg:a},{entity_id:`binary_sensor.${e}_low_battery_level`,state:"off",attributes:{friendly_name:o("Low battery level"),device_class:"battery"},reg:a},{entity_id:`button.${e}_identify`,state:"unknown",attributes:{friendly_name:o("Identify")},reg:H},{entity_id:`button.${e}_ping`,state:"unknown",attributes:{friendly_name:o("Ping")},reg:{...H,translation_key:"ping"}},{entity_id:`sensor.${e}_node_status`,state:"alive",attributes:{friendly_name:o("Node status"),device_class:"enum",options:["alive","dead","unknown","asleep","awake"]},reg:{...a,translation_key:"node_status"}},{entity_id:`update.${e}_firmware`,state:"off",attributes:{friendly_name:o("Firmware"),installed_version:"2.10.0",latest_version:"2.10.0"},reg:H},{entity_id:t.invert,state:"Disable",attributes:{friendly_name:o("Invert Water Valve Report"),options:n},reg:H},{entity_id:t.autoClose,state:"Enable",attributes:{friendly_name:o("Allow Valve Control - Water Leak Detected"),options:n},reg:H},{entity_id:t.led,state:"80",attributes:{friendly_name:o("LED Brightness Level"),min:0,max:99,step:1,mode:"slider",unit_of_measurement:"%"},reg:H}],s=0,L,l=C.leaks===!1?1/0:24,d=1/0,p=1/0,c=(h,y)=>h.get(y)?.state,m=h=>c(h,t.invert)==="Enable",f=h=>c(h,t.open)==="on",u=(h,y)=>{h.set(t.sw,y!==m(h)?"on":"off"),h.set(t.open,y?"on":"off")},x=h=>c(h,t.leak)==="on"&&c(h,t.autoClose)!=="Disable",A=(h,y)=>{if(L?.open===y)return;if(!L&&f(h)===y){u(h,y);return}let _=L?X6-Math.max(0,L.at-s):X6;L={open:y,at:s+Math.max(.5,_)}};return{platform:"zwave_js",device:i1(i,"Zooz","ZAC36","Titan Water Valve Actuator",{name_by_user:"Main Water Valve",sw_version:"2.10.0"}),entities:V,service(h,y,_,w){let Z=w.entity_id;if(Z===t.sw&&y==="switch"){if(x(h))return!0;let $=_==="turn_on"?!0:_==="turn_off"?!1:c(h,t.sw)!=="on";return A(h,$!==m(h)),!0}if(y==="select"&&_==="select_option"){let $=String(w.option);return h.set(Z,$),Z===t.invert&&u(h,f(h)),!0}return y==="number"&&_==="set_value"?(h.set(Z,String(Math.round(Number(w.value)))),!0):y==="button"&&_==="press"?(h.set(Z,new Date().toISOString()),!0):!1},tick(h,y){s+=y;let _=61.4+1.6*Math.sin(s/420*Math.PI*2)+.35*Math.sin(s/37),w=Number(c(h,t.temp));(!Number.isFinite(w)||Math.abs(w-_)>=.1)&&h.set(t.temp,_.toFixed(1)),L&&s>=L.at&&(u(h,L.open),L=void 0),s>=l&&(l=1/0,h.set(t.leak,"on"),c(h,t.autoClose)!=="Disable"&&A(h,!1),d=s+34),s>=d&&(d=1/0,h.set(t.leak,"off"),p=s+14),s>=p&&(p=1/0,(!f(h)||L?.open===!1)&&A(h,!0),l=s+150)}}}var $H=32,uM=104,kH=20,jt=9810*U6,hM=4,AM=8,OH=(C,i,e)=>C<i?Math.min(i,C+e):Math.max(i,C-e),PH=C=>`${C.objectId} ${String(C.reg?.name??C.state?.attributes.friendly_name??"").toLowerCase().replace(/[^a-z0-9]+/g,"_")}`,D2=C=>i=>C.test(PH(i)),TH=C=>C.manufacturer.includes("zooz")&&/zac36|titan/.test(C.model);function RH(C,i){let e=(i-C.t0)/1e3;if(e<=0||C.dur<=0)return e<=0?C.from:C.to;if(e>=C.dur)return C.to;let t=Math.min(.25,C.dur/2),r=1/(C.dur-t),o;return e<t?o=.5*r*e*e/t:e>C.dur-t?o=1-.5*r*(C.dur-e)**2/t:o=.5*r*t+r*(e-t),C.from+(C.to-C.from)*o}var o9=class extends v1{constructor(){super(...arguments);this.primaryRole="valve";this.viewBox=j1;this.defaultName="Zooz Titan Valve Actuator";this.roleSpecs={valve:{domains:["valve","switch"],deviceClasses:["water"],patterns:[/valve|titan|water|zac36/],filter:e=>!e.reg?.entity_category,anyOfDomain:!0},position:{domains:["binary_sensor"],patterns:[/_on_open(_\d+)?$/],names:[/on\s*\/\s*open/i],filter:D2(/on_open|valve_operation|valve_position/)},leak:{domains:["binary_sensor"],deviceClasses:["moisture"],patterns:[/water_leak/],filter:e=>e.state?.attributes.device_class==="moisture"||D2(/leak/)(e)},temperature:{domains:["sensor"],deviceClasses:["temperature"],patterns:[/air_temperature$/],filter:e=>!/battery/.test(e.objectId)},freeze:{domains:["binary_sensor"],deviceClasses:["heat","cold"],patterns:[/underheat/],filter:D2(/underheat|freez/)},overheat:{domains:["binary_sensor"],deviceClasses:["heat"],patterns:[/overheat/],filter:D2(/overheat/)},jammed:{domains:["binary_sensor"],deviceClasses:["problem"],patterns:[/valve_jammed$/],filter:D2(/jam/)},mains:{domains:["binary_sensor"],deviceClasses:["plug","power"],patterns:[/ac_mains_re_connected$/],filter:D2(/mains_re_?connected|mains_connected/)},mains_lost:{domains:["binary_sensor"],patterns:[/ac_mains_disconnected$/],filter:D2(/mains_disconnected/)},battery:{domains:["sensor"],deviceClasses:["battery"],units:["%"],patterns:[/battery_level$/],filter:D2(/battery/)},battery_low:{domains:["binary_sensor"],patterns:[/back_up_battery_is_low$/],filter:D2(/back_?up_battery_is_low|backup_battery_low/)},battery_missing:{domains:["binary_sensor"],patterns:[/back_up_battery_disconnected$/],filter:D2(/back_?up_battery_disconnected/)},led:{domains:["number"],patterns:[/led_brightness/],names:[/led brightness/i],filter:D2(/led/)},invert_report:{domains:["select","switch"],patterns:[/invert_water_valve_report$/],filter:D2(/invert/)},leak_close:{domains:["select","switch"],patterns:[/allow_valve_control_water_leak_detected$/],filter:e=>D2(/allow_valve_control_water_leak/)(e)&&!/freeze/.test(PH(e))}};this.leakCleared=!1;this.puddle=new c4(V0);this.puddleReady=!1;this.frostShown=0;this.wetShown=0;this.drip={phase:0,interval:1.2,left:0,t:0};this.impacts=[]}static getConfigElement(){return document.createElement("zooz-zac36-card-editor")}static getStubConfig(e){return P1(e,["zwave_js"],TH)}demoFixture(){return wH()}defaultDevice(e){return X1(e,["zwave_js"],TH)[0]}afterResolve(e){let t=this.roles.valve;if(this._config?.entities?.valve||!t?.startsWith("switch.")||!this.deviceId)return;let r=Object.values(e.entities??{}).find(o=>o.device_id===this.deviceId&&o.entity_id.startsWith("valve.")&&e.states[o.entity_id]);r&&(this.roles.valve=r.entity_id)}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.intentTimer),clearTimeout(this.finalTimer),this.unRestore?.(),this.unRestore=void 0,this.ro?.disconnect(),this.ro=void 0,this.stage=void 0}valveDomain(){return!!this.eid("valve")?.startsWith("valve.")}switchOnIsOpen(){let e=this._config?.invert;if(e===!0||e==="on")return!1;if(e===!1||e==="off")return!0;let t=this.ent("invert_report");if(G(t)){let r=t.state.toLowerCase();if(["enable","enabled","on","1"].includes(r))return!1;if(["disable","disabled","off","0"].includes(r))return!0}return this.polarity??!0}reportedOpen(){let e=this.ent("position");if(G(e))return e.state==="on";let t=this.ent("valve");if(G(t)){if(this.valveDomain())return t.state==="open"||t.state==="closing"?!0:t.state==="closed"||t.state==="opening"?!1:void 0;if(t.state==="on"||t.state==="off")return t.state==="on"===this.switchOnIsOpen()}}targetOpen(){let e=this.ent("valve"),t=this.reportedOpen();if(this.valveDomain()&&(e?.state==="opening"||e?.state==="closing")&&(t=e.state==="opening"),!this.valveDomain()&&e?.state==="unknown"&&this.lastSwitch&&Date.now()-Date.parse(e.last_changed)<2e4){let o=this.ent("position");G(o)&&(t=o.state!=="on")}let r=this.intent;if(r)if(Date.now()>r.until||t===r.open)this.intent=void 0;else return r.open;return t}online(){return this.has("valve")||this.has("position")}moving(){let e=this.motion;return e?e.to>e.from?"opening":"closing":void 0}leakOn(){return this.isTrue("leak")}autoClose(){let e=this.ent("leak_close");if(G(e))return!["disable","disabled","off","0"].includes(e.state.toLowerCase())}alarmLatched(){return this.leakOn()&&this.autoClose()!==!1}tempUnit(){return this.attr("temperature","unit_of_measurement")??this.h?.config.unit_system.temperature??"\xB0F"}fromF(e){return this.tempUnit()==="\xB0C"?(e-32)/1.8:e}temperature(){return this.num("temperature")}freezing(){if(this.ent("freeze")&&this.has("freeze"))return this.isTrue("freeze");let e=this.temperature();return e!==void 0&&e<=this.fromF($H)}warnTemp(){let e=this._config?.freeze_temp,t=e==null||e===""?NaN:Number(e);return Number.isFinite(t)?t:void 0}nearFreezing(){let e=this.warnTemp(),t=this.temperature();return e!==void 0&&t!==void 0&&t<=e&&!this.freezing()}overheated(){if(this.ent("overheat")&&this.has("overheat"))return this.isTrue("overheat");let e=this.temperature();return e!==void 0&&e>=this.fromF(uM)}onMains(){if(this.has("mains"))return this.isTrue("mains");if(this.has("mains_lost"))return!this.isTrue("mains_lost");if(!(!this.ent("mains")&&!this.ent("mains_lost")))return this.online()?!0:void 0}backup(){let e=this.num("battery");return this.isTrue("battery_missing")?{state:"none"}:this.isTrue("battery_low")?{state:"low",level:e}:e!==void 0&&e>0?{state:"ok",level:e}:{state:e===0?"none":"unknown"}}ledLevel(){let e=this.pending("led",this.num("led"));return e===void 0?.8:Math.max(0,Math.min(99,Number(e)))/100}ledMode(){return this.online()?this.leakOn()?"alarm":this.moving()??"idle":"off"}willUpdate(e){super.willUpdate(e);let t=Date.now(),r=this.ent("valve");r&&(r.state==="on"||r.state==="off")&&(this.lastSwitch=r.state),this.learnPolarity(t);let o=this.leakOn();o&&this.prevLeak===!1&&this.autoClose()!==!1&&this.reportedOpen()===!0&&this.trust(!1),!o&&this.prevLeak===!0&&this.reportedOpen()===!1&&(this.leakCleared=!0),(o||this.reportedOpen()===!0)&&(this.leakCleared=!1),this.ent("leak")&&(this.prevLeak=o),this.syncMotion(t)}learnPolarity(e){let t=this.ent("valve"),r=this.ent("position");if(!t||!r||this.valveDomain()||this.motion||!["on","off"].includes(t.state)||!["on","off"].includes(r.state))return;let o=a=>e-Date.parse(a.last_changed)>2e4;o(t)&&o(r)&&(this.polarity=t.state==="on"==(r.state==="on"))}trust(e){this.intent={open:e,until:Date.now()+kH*1e3},clearTimeout(this.intentTimer),this.intentTimer=setTimeout(()=>this.bump(),kH*1e3+60)}currentAngle(e){return this.motion?RH(this.motion,e):this.angle}syncMotion(e){let t=this.targetOpen();if(t===void 0)return;let r=t?90:0,o=this.currentAngle(e);if(o===void 0||!this.animationsEnabled){this.angle=r,this.motion=void 0;return}(this.motion?this.motion.to:o)!==r&&(this.motion={from:o,to:r,t0:e,dur:Math.abs(r-o)/90*X6}),this.angle=o}isOn(){return this.targetOpen()===!0}hasPower(){return!1}statusText(){if(!this.ent("valve"))return"Not found";if(!this.online())return"Offline";let e=this.temperature(),t=this.tempUnit(),r=this.targetOpen(),o=this.moving(),a=[];return this.leakOn()?(a.push("Water leak detected"),a.push(o==="closing"?"closing the valve":r===!1?"valve closed":"valve still open")):this.isTrue("jammed")?a.push("Valve jammed"):o?a.push(o==="opening"?"Opening\u2026":"Closing\u2026"):a.push(r===void 0?"Position unknown":r?"Open \xB7 water on":"Closed \xB7 water off"),this.freezing()?a.push(`freeze alarm${e!==void 0?` ${this.fmt(e,1)} ${t}`:""}`):this.nearFreezing()?a.push(`near freezing ${this.fmt(e,1)} ${t}`):this.overheated()&&a.push(`overheat alarm${e!==void 0?` ${this.fmt(e,1)} ${t}`:""}`),this.onMains()===!1&&a.push("on backup battery"),a.join(" \xB7 ")}sinceText(){let e=this.ent("position")??this.ent("valve"),t=e?Date.parse(e.last_changed):NaN;if(!Number.isFinite(t))return;let r=new Date(t),o=this.h?.locale?.language||void 0;try{let a=r.toDateString()===new Date().toDateString();return`since ${new Intl.DateTimeFormat(o,a?{hour:"numeric",minute:"2-digit"}:{month:"short",day:"numeric"}).format(r)}`}catch{return}}renderOverlay(){if(!this.ent("valve"))return b;let e=this.targetOpen(),t=this.moving(),r=this.online()?t?t==="opening"?"Opening":"Closing":e===void 0?"\u2014":e?"Open":"Closed":"Offline",o=!this.online()||e===void 0?"Water valve":t?"Turning the valve":e?"Water on":"Water off",a=t||!this.online()?void 0:this.sinceText();return v`<div class="hero left">
      <div class="big">${r}</div>
      <div class="cap">${o}</div>
      ${a?v`<div class="cap2">${a}</div>`:b}
    </div>`}alerts(){let e=[];if(!this.online())return e;let t=this.targetOpen(),r=this.tempUnit(),o=this.temperature();if(this.leakOn()){let H=this.autoClose(),n=t===!1?`Water leak at the probe. The valve ${this.moving()==="closing"?"is closing":"closed"}${H===!1?"":" automatically"} and stays shut until the alarm is reset at the valve.`:H===!1?"Water leak at the probe, and leak shut-off (setting 51) is disabled. Close the valve.":"Water leak at the probe. The valve should be closing; check it if it does not.";e.push({icon:J5,text:n,tone:"error"})}else t===!1&&this.leakCleared&&e.push({icon:J1,text:"The probe is dry again. If the valve will not open, hold its button until it beeps twice to reset the leak alarm.",tone:"info"});this.isTrue("jammed")&&e.push({icon:b1,text:"The valve jammed: the motor stalled before reaching its stop. Check that the handle turns freely and the clamps are tight.",tone:"error"}),this.freezing()?e.push({icon:C6,text:`Freeze alarm${o!==void 0?`: ${this.fmt(o,1)} ${r} at the valve`:""}. Insulate or heat the pipe before it bursts.`,tone:"error"}):this.nearFreezing()?e.push({icon:C6,text:`Near freezing: ${this.fmt(o,1)} ${r} at the valve (warning at ${this.fmt(this.warnTemp())} ${r}). Insulate or heat the pipe before it freezes.`,tone:"warn"}):this.overheated()&&e.push({icon:V7,text:`Overheat alarm${o!==void 0?`: ${this.fmt(o,1)} ${r} at the valve`:""}.`,tone:"warn"});let a=this.backup();return this.onMains()===!1?e.push({icon:Q5,text:a.state==="none"?"Mains power is out and no backup battery is fitted.":`Mains power is out: running on the ZAC92 backup battery${a.level!==void 0?` (${this.fmt(a.level)} %)`:""}. It closes the valve if the battery runs low.`,tone:"warn"}):a.state==="low"&&e.push({icon:Q5,text:"The backup battery is low. Recharge or replace the ZAC92.",tone:"warn"}),e}stats(){let e=[],t=this.ent("temperature");if(t){let a=this.freezing(),H=this.nearFreezing(),n=this.overheated(),V=this.warnTemp();e.push({key:"temp",icon:f2,label:"Temp",value:this.fmt(this.temperature(),1),unit:this.tempUnit(),sub:a?"Freeze alarm":H?"Near freezing":n?"Overheat alarm":V!==void 0?`Warn at ${this.fmt(V)}\xB0`:`Freeze at ${this.fmt(this.fromF($H))}\xB0`,tone:a?"error":H||n?"warn":void 0,entity:t.entity_id})}if(this.ent("leak")){let a=this.leakOn(),H=this.autoClose();e.push({key:"leak",icon:J5,label:"Leak",value:this.has("leak")?a?"Wet":"Dry":"\u2014",sub:H===!1?"Shut-off off":"Shut-off on",tone:a?"error":this.has("leak")?"good":void 0,entity:this.eid("leak")})}let r=this.onMains(),o=this.backup();return(this.ent("mains")||this.ent("mains_lost")||this.ent("battery")||this.ent("battery_missing"))&&e.push({key:"power",icon:Q5,label:"Power",value:r===!1?"Battery":r?"Mains":"\u2014",sub:o.state==="none"?"No backup":o.state==="low"?"Backup low":o.level!==void 0?`Backup ${this.fmt(o.level)} %`:void 0,tone:r===!1||o.state==="low"?"warn":void 0,entity:this.eid("mains")??this.eid("battery")}),e}view(){return{led:this.ledMode(),ledLevel:this.ledLevel(),dark:this.dark}}renderStage(){return hH(this.view(),this.uid,j6())}frostTarget(){return this.online()&&this.freezing()?1:0}wetTarget(){return this.dripping()?1:0}busy(){return!!this.motion||this.frostShown!==this.frostTarget()||this.wetShown!==this.wetTarget()}paint(e){if(!this.stage)return;let t=this.targetOpen();this.stage.paint({angle:this.currentAngle(Date.now())??(t?90:0),frost:this.frostShown,wet:this.wetShown,dark:this.dark},this.puddle,e),e==="draft"&&(clearTimeout(this.finalTimer),this.finalTimer=setTimeout(()=>{this.busy()||this.paint("final")},160))}updated(e){if(super.updated(e),!this.stage){this.stage=new Y6(this.renderRoot),this.unRestore=SH(()=>{this.stage?.reset(),this.paint("final")});let r=this.renderRoot.querySelector("canvas.vz-obj");r&&typeof ResizeObserver<"u"&&(this.ro=new ResizeObserver(()=>this.paint(this.busy()?"draft":"final")),this.ro.observe(r))}let t=this.leakOn();(!this.puddleReady||!this.animationsEnabled)&&(this.puddle.settle(t),t&&!this.dripping()&&(this.puddle.level=.62),this.frostShown=this.frostTarget(),this.wetShown=this.wetTarget(),this.puddleReady=!0),this.animationsEnabled||this.setBead(this.dripping()?.6:-1),p4(this.renderRoot,"vz-pd",this.puddle,.5),this.paint(this.busy()&&this.animationsEnabled?"draft":"final")}dripping(){return this.leakOn()&&((this.currentAngle(Date.now())??0)>12||this.drip.left>0)}puddleBusy(){let e=this.puddle.level;return this.leakOn()?this.dripping()||e<.45:e>0}wantsAnimation(){return this.busy()||this.dripping()||this.drip.phase>.01||this.impacts.length>0||this.puddleBusy()}onFrame(e){let t=Date.now(),r=!1;if(this.motion){let s=t>=this.motion.t0+this.motion.dur*1e3;this.angle=s?this.motion.to:RH(this.motion,t),s&&(this.motion=void 0,this.bump()),r=!0}let o=this.frostTarget();this.frostShown!==o&&(this.frostShown=OH(this.frostShown,o,e/hM),r=!0);let a=this.wetTarget();this.wetShown!==a&&(this.wetShown=OH(this.wetShown,a,e/(a>this.wetShown?1.5:AM)),r=!0),this.dripFrame(e,t);let H=this.leakOn(),n=this.puddle.wet,V=this.puddle.level;H?(this.dripping()||this.puddle.level<.45)&&this.puddle.step(e,!0):this.puddle.level>0&&this.puddle.step(e,!1),p4(this.renderRoot,"vz-pd",this.puddle,.5+.5*q5(t/3e3,4)),(r||this.puddle.wet!==n)&&this.paint("draft"),this.puddle.level!==V&&this.stage?.composite(this.puddle)}dripFrame(e,t){let r=this.drip,o=this.leakOn(),a=(this.currentAngle(t)??0)>12;o&&a?r.left=1/0:o&&r.left===1/0?r.left=3:o||(r.left=0),r.t+=e;let H=this.field;if(r.left>0){let n=r.left===1/0?1:1+(4-r.left)*.9;if(r.phase+=e/(r.interval*n),r.phase>=1&&(r.phase=0,r.interval=1.05+.3*(.5+.5*q5(r.t*.7,9)),r.left!==1/0&&(r.left-=1),H)){let V=2.6*U6;H.burst("vz-drop",1,{x:g2.x,y:g2.y+V});let s=g2.floor-g2.y-V,L=10,l=(-L+Math.sqrt(L*L+2*jt*s))/jt;this.impacts.push(t+l*1e3)}}else r.phase=Math.max(0,r.phase-e*.8);for(this.setBead(r.left>0||r.phase>0?r.phase:-1);this.impacts.length&&this.impacts[0]<=t;)this.impacts.shift(),H&&this.puddle.level>.04&&(H.set("vz-ring",this.ringConfig()),H.burst("vz-ring",1+Math.round(Math.random()),{x:g2.landX+(Math.random()-.5)*1.5,y:g2.floor}))}setBead(e){let t=this.renderRoot.querySelector(".vz-bead");if(!t)return;let r=(e<0?0:.55+1.9*Math.pow(e,.7))*U6,o=1+.35*Math.max(0,(e-.75)/.25);t.setAttribute("rx",(r/Math.sqrt(o)).toFixed(2)),t.setAttribute("ry",(r*o).toFixed(2)),t.setAttribute("cy",(g2.y+r*o*.92).toFixed(2))}ringClip(){if(!(!this.puddle.wet||typeof Path2D>"u"))return new Path2D(`${this.puddle.outline(.98)} ${uH}`)}ringConfig(){let e=this.dark,t=!this.animationsEnabled;return{kind:"ring",x:g2.landX,y:g2.floor,spreadX:t?10:.8,spreadY:t?2.5:.2,rate:t&&this.leakOn()&&this.dripping()?1.2:0,angle:0,speed:[0,0],life:[.7,1.15],size:[.6,40],alpha:e?.42:.6,color:e?"214,230,246":"255,255,255",squash:Ut,width:.75,fadeIn:.04,clipPath:this.ringClip()}}syncEffects(e){let t=this.dark;e.set("vz-drop",{kind:"drop",x:g2.x,y:g2.y,rate:0,angle:Math.PI/2,speed:[9,11],life:[.6,.6],size:[1.9,1.9],alpha:t?.75:.9,color:t?"190,212,232":"160,190,218",gravity:[0,jt],floorY:g2.floor-.5}),e.set("vz-ring",this.ringConfig())}renderControls(){let e=this.targetOpen(),t=this.has("valve"),r=this.alarmLatched(),o=[{value:"open",label:"Open",icon:i3,disabled:r},{value:"closed",label:"Close",icon:p7}],a=this.ent("led"),H=Math.round(this.ledLevel()*100),n=this.moving();return v`
      <div class="row">
        <div class="row-head">
          <span>Main water</span>
          <span class="val">${n?n==="opening"?"Opening\u2026":"Closing\u2026":e===void 0?"\u2014":e?"On":"Off"}</span>
        </div>
        <aa-segmented
          .options=${o}
          .value=${e===void 0?"":e?"open":"closed"}
          ?disabled=${!t}
          label="Water valve"
          @value-changed=${V=>this.command(V.detail.value==="open")}
        ></aa-segmented>
        ${r?v`<div class="hint">Opening is blocked while the leak alarm is on. Dry the probe, then hold the Titan's button until it beeps twice.</div>`:b}
      </div>
      ${a?v`<div class="row">
            <div class="row-head"><span>Status LED</span><span class="val">${H?`${H} %`:"Off"}</span></div>
            <aa-slider
              novalue
              label="Status LED brightness"
              unit="%"
              .min=${0}
              .max=${99}
              .step=${1}
              .value=${H}
              ?disabled=${!G(a)}
              @value-changed=${V=>this.setLed(V.detail.value)}
            ></aa-slider>
          </div>`:b}
    `}command(e){let t=this.eid("valve");if(!t||!this.h)return;this.trust(e),this.bump();let[r,o]=this.valveDomain()?["valve",e?"open_valve":"close_valve"]:["switch",e===this.switchOnIsOpen()?"turn_on":"turn_off"];this.h.callService(r,o,{entity_id:t}).catch(a=>{this.intent=void 0,this.bump();let H=`${r}.${o} failed: ${a?.message??a}`;this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:H},bubbles:!0,composed:!0}))})}setLed(e){let t=this.eid("led");t&&(this.setPending("led",e),this.call("number","set_value",{entity_id:t,value:e}))}};o9.styles=[_1,k1,U`${R1(AH)}`,U`
      :host {
        --aa-accent: #2f7dd1;
      }
      .hint {
        font-size: 0.78rem;
        color: var(--aa-fg2);
        line-height: 1.35;
      }
    `];var FH={w:2400,h:2400},fM=1197.19,vM=1199.45,xM=7.819,Kt={dx:-.31,dy:-.09,rot:.067},n9=[440,320],gM=1.62,bM=300,yM=160,w3=67.3,Qt=34,x4=27,z1={r0:27.18,r1:30.37},E0={baseline:29.24,cap:1.13,a0:-86.1,a1:266.2},Y2={r0:32.587,pitch:2.0008,perRing:80,d0:1.42,grow:.01996,margin:.91,edgeLine:1.8,clear:.45,dMin:1.25},SM="SMOKE AND CARBON MONOXIDE ALARM. PUSH ONCE TO HUSH. TWICE TO TEST. AVERTISSEUR DE FUM\xC9E ET MONOXYDE DE CARBONE. APPUYER UNE FOIS : SILENCE. DEUX FOIS : TEST.";function BH(C,i){let e=w3-Qt,t=Math.abs(C)-e,r=Math.abs(i)-e;return Math.hypot(Math.max(t,0),Math.max(r,0))+Math.min(Math.max(t,r),0)-Qt}function a9(C=0){let i=w3-C,e=Qt-C,t=i-e;return`M${-t} ${-i} H${t} A${e} ${e} 0 0 1 ${i} ${-t} V${t} A${e} ${e} 0 0 1 ${t} ${i} H${-t} A${e} ${e} 0 0 1 ${-i} ${t} V${-t} A${e} ${e} 0 0 1 ${-t} ${-i} Z`}var e8=(C,i,e)=>{let t=r=>String(Math.round(r*100)/100);return`M${t(C-e)} ${t(i)}a${t(e)} ${t(e)} 0 1 0 ${t(2*e)} 0a${t(e)} ${t(e)} 0 1 0 ${t(-2*e)} 0`},IH=(()=>{let C=[],i=new Set;for(let e=0;;e++){let t=Y2.r0+e*Y2.pitch;if(t>w3*Math.SQRT2+2)break;let r=e%2===0?2.25:0,o=Y2.d0+(t-Y2.r0)*Y2.grow;for(let a=0;a<Y2.perRing;a++){let H=r+a*4.5,n=Math.round(H*100);if(i.has(n))continue;let V=H*Math.PI/180,s=Math.cos(V),L=Math.sin(V);if(-BH(t*s,t*L)>=Y2.margin+o/2){C.push({x:t*s,y:t*L,r:o/2});continue}i.add(n);let l=t-8,d=t;for(let f=0;f<32;f++){let u=(l+d)/2;-BH(u*s,u*L)>Y2.edgeLine?l=u:d=u}let p=l*s,c=l*L,m=Math.min(o,2*(Y2.edgeLine-Y2.margin));for(let f=Math.max(0,C.length-400);f<C.length;f++){let u=C[f];m=Math.min(m,2*(Math.hypot(u.x-p,u.y-c)-u.r-Y2.clear))}m>=Y2.dMin&&C.push({x:p,y:c,r:m/2})}}return C})(),EH=(()=>{let C=[],i=[];for(let e of IH){C.push(e8(e.x,e.y,e.r));let t=e.r*.74,r=e.r*.17;i.push(e8(e.x+r,e.y+r,t))}return{bore:C.join(""),mesh:i.join("")}})(),EA=IH.length,J6={blue:{core:"#7ff6ff",glow:"#38dcf3",spill:"56, 205, 245"},green:{core:"#b4f58e",glow:"#70d64b",spill:"112, 214, 75"},yellow:{core:"#ffe45c",glow:"#ffcd00",spill:"255, 205, 0"},red:{core:"#ff5a3e",glow:"#ff1a08",spill:"255, 30, 10"},white:{core:"#ffffff",glow:"#f4f8ff",spill:"255, 252, 245"}};function _M(C){return C?{face0:"#ededeb",face1:"#e0e0dd",face2:"#c9c9c5",button0:"#dddddb",button1:"#c9c9c6",lens:"#d3d6d7",ink:"#8f9395",bore:"#38393b",mark:"#f3f3f1",mesh0:"#909193",mesh1:"#737476",shadowOp:.55,bloom:1}:{face0:"#f7f7f5",face1:"#eaeae7",face2:"#d9d9d5",button0:"#e1e1df",button1:"#d4d4d1",lens:"#e3e5e6",ink:"#9a9ea0",bore:"#4b4c4e",mark:"#fbfbfa",mesh0:"#a3a4a6",mesh1:"#88898b",shadowOp:.26,bloom:.7}}var Yt=C=>C*Math.PI/180,H9=(C,i)=>`${(C*Math.cos(Yt(i))).toFixed(3)} ${(C*Math.sin(Yt(i))).toFixed(3)}`;function ZM(C,i,e){let t=e-i;if(Math.abs(t)<=180)return`M${H9(C,i)} A${C} ${C} 0 0 ${t>0?1:0} ${H9(C,e)}`;let r=i+t/2;return`M${H9(C,i)} A${C} ${C} 0 0 ${t>0?1:0} ${H9(C,r)} A${C} ${C} 0 0 ${t>0?1:0} ${H9(C,e)}`}var DH=(C,i)=>`${e8(0,0,i)}${e8(0,0,C)}`,wM="'Helvetica Neue Condensed', 'Arial Narrow', 'Roboto Condensed', 'Liberation Sans Narrow', Arial, sans-serif";function $M(C,i){let e=`${C}-np-warn`,t=(Yt(E0.a1-E0.a0)*E0.baseline).toFixed(2);return g`<path id=${e} d=${ZM(E0.baseline,E0.a0,E0.a1)} fill="none" />
    <text font-family=${wM} font-size=${(E0.cap/.716).toFixed(3)} font-weight="400" fill=${i.ink} fill-opacity="0.92">
      <textPath href=${`#${e}`} textLength=${t} lengthAdjust="spacingAndGlyphs">${SM}</textPath>
    </text>`}var kM="M-13.375 5.1V-0.87A3.25 3.25 0 0 1-6.875-0.87V5.1M2.95-0.5H-4.3M2.83-0.86A4.11 4.11 0 1 0 0.93 3.47M13.95-4.15H6C4.75-4.15 3.95-3.35 3.95-2.15C3.95-0.75 5-0.25 6.3 0.2C7.75 0.7 8.25 1.5 8.25 2.55C8.25 3.6 7.45 4.05 6.2 4.05H3.3C2.35 4.05 1.55 3.8 0.85 3.25M11.4-7.4V2.45A1.6 1.6 0 0 0 13 4.05H13.95",OM=2.05;function TM(C){let i=(e,t,r,o,a=0)=>g`<path d=${kM} transform=${e||t?`translate(${e} ${t})`:""} fill="none" stroke=${r}
      stroke-opacity=${o} stroke-width=${OM+a} stroke-linejoin="round" />`;return g`<g class="np-mark">
    ${i(.16,.2,"#000000",.1,.25)}
    ${i(-.1,-.12,"#ffffff",.95,.2)}
    ${i(0,0,"#a9aaa7",.55,.22)}
    ${i(0,0,C.mark,1)}
  </g>`}function RM(C,i,e){let t=H=>`url(#${C}-${H})`,r=e.ring,o=r.pattern!=="off",a=J6[r.color];return g`
    <!-- the lens: frosted, slightly greyer than the face -->
    <path d=${DH(z1.r0,z1.r1)} fill-rule="evenodd" fill=${t("lens")} />
    ${o?Xt(r,g`<!-- light thrown on the face and the button around the lens -->
          <circle r=${(z1.r0+z1.r1)/2} fill="none" stroke=${`rgba(${a.spill}, ${(.4*i.bloom).toFixed(2)})`}
            stroke-width=${e.trace?0:4} filter=${t("bloom")} />
          <!-- the lit lens, brightest at its inner edge -->
          <path d=${DH(z1.r0,z1.r1)} fill-rule="evenodd" fill=${t(`lit-${r.color}`)} />
          <circle r=${z1.r0+.3} fill="none" stroke=${a.core} stroke-width="0.6" stroke-opacity="0.9" />`):b}
    ${$M(C,i)}
    ${PM(C,e)}
  `}function Xt(C,i,e=C.level??1){return g`<g opacity=${e.toFixed(2)}><g class=${`np-ring ${C.pattern}`} style=${`--np-period:${C.period??2}s`}>${i}</g></g>`}function PM(C,i){if(!i.power)return g``;let e=r=>`url(#${C}-${r})`,t=-(E0.baseline+.5);return g`<g transform=${`translate(0 ${t})`}>
    <circle r="0.62" fill="#7d8a80" fill-opacity="0.55" />
    <g class=${`np-power ${i.power}`}>
      <circle r=${i.trace?0:2.4} fill=${e("power-bloom")} />
      <circle r="0.55" fill="#b9f78a" />
    </g>
  </g>`}function FM(C,i){let e=t=>`url(#${C}-${t})`;return g`
    <path d=${EH.bore} fill=${i.bore} />
    <path d=${EH.mesh} fill=${e("mesh")} />`}var BM=[{cx:60,cy:80,rx:200,ry:95,dur:10.5,delay:0},{cx:260,cy:240,rx:230,ry:110,dur:12,delay:-3.4},{cx:380,cy:110,rx:180,ry:85,dur:9.2,delay:-5.9},{cx:150,cy:180,rx:250,ry:125,dur:13.5,delay:-8.1},{cx:320,cy:30,rx:210,ry:75,dur:11.2,delay:-1.2},{cx:30,cy:290,rx:210,ry:85,dur:10,delay:-7.3}];function zH(C,i,e){return g`<g class="np-haze" opacity=${Math.min(1,i).toFixed(3)} style="transition: opacity 3s ease">
    ${BM.map(t=>g`<ellipse class="np-puff" cx=${t.cx} cy=${t.cy} rx=${t.rx} ry=${t.ry} fill=${`url(#${C}-${e})`}
        style=${`--a:${-320-t.cx}px;--b:${n9[0]+320-t.cx}px;animation-duration:${t.dur}s;animation-delay:${t.delay}s`} />`)}
  </g>`}function NH(C,i){let e=L=>`${i}-${L}`,t=L=>`url(#${e(L)})`,r=_M(C.dark),o=C.ring.pattern!=="off",a=J6[C.ring.color],H=C.trace?`translate(${Kt.dx} ${Kt.dy}) rotate(${Kt.rot})`:"",n=g`
    <!-- FACE: matte white, lit from the upper left -->
    <path d=${a9()} fill=${t("face-fill")} />
    <g clip-path=${t("face")}><g transform=${H}>${FM(i,r)}</g></g>
    <!-- the rounded rim: catches the light along the upper left, falls into shade at the lower right -->
    <path d=${a9(.45)} fill="none" stroke=${t("rim")} stroke-width="0.9" />
    <path d=${a9()} fill="none" stroke="#000" stroke-opacity="0.2" stroke-width="0.3" />
    <g transform=${H}>
      <!-- the flat band between the lens and the first ring of holes -->
      <circle r=${z1.r1+.9} fill="none" stroke=${r.face0} stroke-width="1.8" stroke-opacity="0.6" />
      ${RM(i,r,C)}
      <!-- the button: Ø 54 mm, gently domed, a hairline gap to the lens -->
      <circle r=${x4+.18} fill="#8d9092" fill-opacity="0.55" />
      <circle cx="0.3" cy="0.4" r=${x4} fill="#000" fill-opacity=${(r.shadowOp*.25).toFixed(3)} filter=${t("soft")} />
      <circle r=${x4} fill=${t("button")} />
      <circle r=${x4-.35} fill="none" stroke=${t("button-edge")} stroke-width="0.7" />
      ${o?Xt(C.ring,g`<circle r=${x4} fill=${t(`edge-${C.ring.color}`)} />`):b}
      ${TM(r)}
    </g>
  `,V=Object.keys(J6).map(L=>{let l=J6[L];return g`<radialGradient id=${e(`lit-${L}`)} gradientUnits="userSpaceOnUse" cx="0" cy="0" r=${z1.r1}>
        <stop offset=${(z1.r0/z1.r1).toFixed(4)} stop-color=${l.core} />
        <stop offset=${((z1.r0+.45)/z1.r1).toFixed(4)} stop-color=${l.glow} />
        <stop offset=${((z1.r0+1.6)/z1.r1).toFixed(4)} stop-color=${l.glow} stop-opacity="0.95" />
        <stop offset=${((z1.r0+2.6)/z1.r1).toFixed(4)} stop-color=${l.glow} stop-opacity="0.6" />
        <stop offset="1" stop-color=${l.glow} stop-opacity="0.2" />
      </radialGradient>
      <radialGradient id=${e(`edge-${L}`)} gradientUnits="userSpaceOnUse" cx="0" cy="0" r=${x4}>
        <stop offset="0.93" stop-color=${l.glow} stop-opacity="0" />
        <stop offset="0.985" stop-color=${l.glow} stop-opacity="0.2" />
        <stop offset="1" stop-color=${l.core} stop-opacity="0.5" />
      </radialGradient>`}),s=g`
    <defs>
      <clipPath id=${e("face")}><path d=${a9(.2)} /></clipPath>
      <radialGradient id=${e("face-fill")} gradientUnits="userSpaceOnUse" cx="-26" cy="-30" r="118">
        <stop offset="0" stop-color=${r.face0} />
        <stop offset="0.6" stop-color=${r.face1} />
        <stop offset="1" stop-color=${r.face2} />
      </radialGradient>
      <linearGradient id=${e("rim")} gradientUnits="userSpaceOnUse" x1="-60" y1="-60" x2="60" y2="60">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0.95" />
        <stop offset="0.45" stop-color="#ffffff" stop-opacity="0.3" />
        <stop offset="0.62" stop-color="#000000" stop-opacity="0.04" />
        <stop offset="1" stop-color="#000000" stop-opacity="0.08" />
      </linearGradient>
      <radialGradient id=${e("mesh")} gradientUnits="userSpaceOnUse" cx="-20" cy="-24" r="110">
        <stop offset="0" stop-color=${r.mesh0} />
        <stop offset="1" stop-color=${r.mesh1} />
      </radialGradient>
      <radialGradient id=${e("lens")} gradientUnits="userSpaceOnUse" cx="0" cy="0" r=${z1.r1}>
        <stop offset=${(z1.r0/z1.r1).toFixed(4)} stop-color="#c3c7c9" />
        <stop offset=${((z1.r0+.8)/z1.r1).toFixed(4)} stop-color=${r.lens} />
        <stop offset="1" stop-color=${r.face0} />
      </radialGradient>
      <radialGradient id=${e("button")} gradientUnits="userSpaceOnUse" cx="-9" cy="-11" r="42">
        <stop offset="0" stop-color=${r.button0} />
        <stop offset="0.7" stop-color=${r.button1} />
        <stop offset="1" stop-color=${r.button1} />
      </radialGradient>
      <linearGradient id=${e("button-edge")} gradientUnits="userSpaceOnUse" x1="-24" y1="-24" x2="24" y2="24">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0.9" />
        <stop offset="0.5" stop-color="#ffffff" stop-opacity="0.15" />
        <stop offset="1" stop-color="#000000" stop-opacity="0.12" />
      </linearGradient>
      ${V}
      <radialGradient id=${e("ceiling")} gradientUnits="userSpaceOnUse" cx="3" cy="5" r="112">
        <stop offset="0.62" stop-color="#000" stop-opacity=${(r.shadowOp*.6).toFixed(3)} />
        <stop offset="0.8" stop-color="#000" stop-opacity=${(r.shadowOp*.18).toFixed(3)} />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${e("cast")} gradientUnits="userSpaceOnUse" cx="0" cy="0" r="150">
        <stop offset="0.3" stop-color=${`rgb(${a.spill})`} stop-opacity="0.32" />
        <stop offset="0.6" stop-color=${`rgb(${a.spill})`} stop-opacity="0.1" />
        <stop offset="1" stop-color=${`rgb(${a.spill})`} stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${e("smoke")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color=${C.dark?"#b9b6b2":"#77736e"} stop-opacity=${C.dark?.32:.26} />
        <stop offset="0.5" stop-color=${C.dark?"#a9a6a2":"#7d7974"} stop-opacity=${C.dark?.15:.13} />
        <stop offset="1" stop-color=${C.dark?"#a9a6a2":"#7d7974"} stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${e("heat")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color=${C.dark?"#ffb27a":"#c98a5e"} stop-opacity=${C.dark?.2:.17} />
        <stop offset="0.45" stop-color=${C.dark?"#ffa266":"#c4835a"} stop-opacity=${C.dark?.1:.085} />
        <stop offset="1" stop-color=${C.dark?"#ff9a5c":"#c07e56"} stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${e("power-bloom")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#a6f06a" stop-opacity="0.75" />
        <stop offset="0.4" stop-color="#8fe256" stop-opacity="0.22" />
        <stop offset="1" stop-color="#8fe256" stop-opacity="0" />
      </radialGradient>
      <filter id=${e("bloom")} x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="3.2" /></filter>
      <filter id=${e("soft")} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="0.6" /></filter>
      <filter id=${e("shadow")} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4" /></filter>
    </defs>`;return C.trace?v`<svg viewBox=${`0 0 ${FH.w} ${FH.h}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label="Nest Protect">
      ${s}
      <g transform=${`translate(${fM} ${vM}) scale(${xM})`}>${n}</g>
    </svg>`:v`<svg viewBox=${`0 0 ${n9[0]} ${n9[1]}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label="Nest Protect on the ceiling">
    ${s}
    <g transform=${`translate(${bM} ${yM}) scale(${gM})`}>
      <!-- the device blocks some of the room's light from the ceiling around it -->
      <rect x=${-w3-40} y=${-w3-40} width=${2*w3+80} height=${2*w3+80} fill=${t("ceiling")} />
      <path d=${a9()} transform="translate(2.6 3.6)" fill="#000" fill-opacity=${(r.shadowOp*.9).toFixed(3)} filter=${t("shadow")} />
      <!-- the light ring lights the ceiling around the Protect -->
      ${o?Xt(C.ring,g`<circle r="150" fill=${t("cast")} />`,(C.ring.level??1)*r.bloom):b}
      ${n}
    </g>
    ${C.heat>.01?zH(i,C.heat,"heat"):b}
    ${C.smoke>.01?zH(i,C.smoke,"smoke"):b}
  </svg>`}var WH=`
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
`;var EM=(C="Hallway")=>{let i=`nest_protect_${C.toLowerCase().replace(/[^a-z0-9]+/g,"_")}`;return{smoke:`binary_sensor.${i}_smoke_status`,co:`binary_sensor.${i}_co_status`,heat:`binary_sensor.${i}_heat_status`,hushed:`binary_sensor.${i}_alarm_hushed`,batteryHealth:`binary_sensor.${i}_battery_health`,online:`binary_sensor.${i}_online`,occupancy:`binary_sensor.${i}_occupancy`,linePower:`binary_sensor.${i}_line_power`,battery:`sensor.${i}_battery_level`,replaceBy:`sensor.${i}_replace_by`,smokeState:`sensor.${i}_smoke_alarm_state`,coState:`sensor.${i}_co_alarm_state`,coPeak:`sensor.${i}_co_previous_peak`,pathlight:`switch.${i}_pathlight`,pathlightAlways:`switch.${i}_pathlight_always_on`,nightlyPromise:`switch.${i}_nightly_promise`,headsUp:`switch.${i}_heads_up`,steamCheck:`switch.${i}_steam_check`,brightness:`select.${i}_night_light_brightness`}},GH=["ok","testing","warning","emergency"];function UH(C={}){let i=C.wired??!0,e=C.room??"Hallway",t=EM(e),r=`demo_nest_protect_${e.toLowerCase()}`,o=`Nest Protect (${e})`,a=m=>`${o} ${m}`,n=[{entity_id:t.co,state:"off",attributes:{friendly_name:a("CO status"),device_class:"carbon_monoxide"},reg:{translation_key:"co_status"}},{entity_id:t.smoke,state:"off",attributes:{friendly_name:a("Smoke status"),device_class:"smoke"},reg:{translation_key:"smoke_status"}},{entity_id:t.heat,state:"off",attributes:{friendly_name:a("Heat status"),device_class:"heat"},reg:{translation_key:"heat_status"}},{entity_id:t.hushed,state:"off",attributes:{friendly_name:a("Alarm hushed"),icon:"mdi:bell-sleep"},reg:{translation_key:"hushed_state"}},{entity_id:t.batteryHealth,state:"off",attributes:{friendly_name:a("Battery health"),device_class:"battery"},reg:{translation_key:"battery_health_state",entity_category:"diagnostic"}},{entity_id:t.online,state:"on",attributes:{friendly_name:a("Online"),device_class:"connectivity"},reg:{translation_key:"is_online",entity_category:"diagnostic"}},{entity_id:t.battery,state:i?"100":"87",attributes:{friendly_name:a("Battery level"),device_class:"battery",unit_of_measurement:"%",state_class:"measurement"},reg:{translation_key:"battery_level",entity_category:"diagnostic"}},{entity_id:t.replaceBy,state:"2031-03-14",attributes:{friendly_name:a("Replace by"),device_class:"date"},reg:{translation_key:"replace_by_date_utc_secs",entity_category:"diagnostic"}},{entity_id:t.smokeState,state:"ok",attributes:{friendly_name:a("Smoke alarm state"),device_class:"enum",options:GH,icon:"mdi:smoke"},reg:{translation_key:"smoke_status_sensor"}},{entity_id:t.coState,state:"ok",attributes:{friendly_name:a("CO alarm state"),device_class:"enum",options:GH,icon:"mdi:molecule-co"},reg:{translation_key:"co_status_sensor"}},{entity_id:t.coPeak,state:"0",attributes:{friendly_name:a("CO previous peak"),device_class:"carbon_monoxide",unit_of_measurement:"ppm"},reg:{translation_key:"co_previous_peak",entity_category:"diagnostic"}},{entity_id:t.pathlight,state:"on",attributes:{friendly_name:a("Pathlight"),icon:"mdi:weather-night"},reg:{translation_key:"night_light_enable",entity_category:"config"}},{entity_id:t.pathlightAlways,state:"off",attributes:{friendly_name:a("Pathlight always on"),icon:"mdi:lightbulb-night"},reg:{translation_key:"night_light_continuous",entity_category:"config"}},{entity_id:t.nightlyPromise,state:"on",attributes:{friendly_name:a("Nightly promise"),icon:"mdi:led-off"},reg:{translation_key:"ntp_green_led_enable",entity_category:"config"}},{entity_id:t.headsUp,state:"on",attributes:{friendly_name:a("Heads-Up"),icon:"mdi:exclamation-thick"},reg:{translation_key:"heads_up_enable",entity_category:"config"}},{entity_id:t.steamCheck,state:"on",attributes:{friendly_name:a("Steam check"),icon:"mdi:pot-steam"},reg:{translation_key:"steam_detection_enable",entity_category:"config"}},{entity_id:t.brightness,state:"medium",attributes:{friendly_name:a("Night light brightness"),options:["low","medium","high"],icon:"mdi:lightbulb-on"},reg:{translation_key:"night_light_brightness",entity_category:"config"}}];i&&n.push({entity_id:t.occupancy,state:"off",attributes:{friendly_name:a("Occupancy"),device_class:"occupancy"},reg:{translation_key:"auto_away"}},{entity_id:t.linePower,state:"on",attributes:{friendly_name:a("Line power"),device_class:"power"},reg:{translation_key:"line_power_present",entity_category:"diagnostic"}});let V={headsUp:[{at:0,smoke:"warning"},{at:9,hushed:!0},{at:22,smoke:"ok",hushed:!1}],smoke:[{at:0,smoke:"warning"},{at:8,smoke:"emergency"},{at:40,smoke:"ok"}],co:[{at:0,co:"warning"},{at:10,co:"emergency",peak:"128"},{at:42,co:"ok"}],test:[{at:0,smoke:"testing",co:"testing"},{at:9,smoke:"ok",co:"ok"}]},s=["test","headsUp","smoke","test","co"],L=0,l=35,d=0,p,c=(m,f)=>{f.smoke&&(m.set(t.smokeState,f.smoke),m.set(t.smoke,f.smoke==="ok"?"off":"on")),f.co&&(m.set(t.coState,f.co),m.set(t.co,f.co==="ok"?"off":"on")),f.hushed!==void 0&&m.set(t.hushed,f.hushed?"on":"off"),f.peak&&m.set(t.coPeak,f.peak)};return{platform:"nest_protect",device:i1(r,"Google","Topaz-2.7",o,{hw_version:i?"Wired":"Battery",sw_version:"3.6rc8",area_id:e.toLowerCase()}),entities:n,service(m,f,u,x){let A=String(x.entity_id??"");if(f==="switch"){let h=u==="turn_on"?!0:u==="turn_off"?!1:m.get(A)?.state!=="on";return m.set(A,h?"on":"off"),A===t.pathlightAlways&&h&&m.set(t.pathlight,"on"),!0}return f==="select"&&u==="select_option"?(m.set(A,String(x.option??"")),!0):!1},tick(m,f){if(C.simulate&&(L+=f,!p&&L>=l&&(p={name:s[d%s.length],start:L,step:0},d++),p)){let u=V[p.name];for(;p&&p.step<u.length&&L-p.start>=u[p.step].at;)c(m,u[p.step]),p.step++;p.step>=u.length&&(p=void 0,l=L+70)}}}}var DM=["ok","testing","warning","emergency"],zM={ok:0,testing:1,warning:2,emergency:3},QH=["nest_protect","starling_home_hub","homekit_controller"],YH=/topaz|nest protect/,qH=12e4,Jt=6e4,IM={component_smoke_test_passed:"smoke sensor",component_co_test_passed:"CO sensor",component_speaker_test_passed:"speaker",component_buzzer_test_passed:"horn",component_wifi_test_passed:"Wi-Fi",component_led_test_passed:"light ring",component_pir_test_passed:"motion sensor",component_hum_test_passed:"humidity sensor",component_als_test_passed:"light sensor",component_temp_test_passed:"temperature sensor"},jH=2e4,er=92,KH=48*36e5,NM=new Set(["attic","backyard","basement","bedroom","den","dining room","downstairs","entryway","family room","front yard","garage","guest house","guest room","hallway","kids room","kitchen","living room","master bedroom","office","outside","patio","upstairs","bathroom","laundry room","playroom","study","nursery","mudroom"]);function WM(C){return X1(C,QH,i=>YH.test(`${i.model} ${i.modelId} ${i.name}`))}var V9=class extends v1{constructor(){super(...arguments);this.primaryRole="smoke";this.viewBox=n9;this.defaultName="Nest Protect";this.roleSpecs={smoke:{domains:["binary_sensor"],keys:["smoke_status"],deviceClasses:["smoke"],patterns:[/smoke_status$/,/_smoke(_detected)?$/],filter:e=>!/test|hush/.test(e.objectId),anyOfDomain:!1},co:{domains:["binary_sensor"],keys:["co_status"],deviceClasses:["carbon_monoxide","gas"],patterns:[/co_status$/,/carbon_monoxide/],filter:e=>!/test/.test(e.objectId)},heat:{domains:["binary_sensor"],keys:["heat_status"],deviceClasses:["heat"],patterns:[/heat_status$/]},smoke_state:{domains:["sensor"],keys:["smoke_status_sensor"],patterns:[/smoke_alarm_state$/]},co_state:{domains:["sensor"],keys:["co_status_sensor"],patterns:[/co_alarm_state$/]},hushed:{domains:["binary_sensor"],keys:["hushed_state"],patterns:[/alarm_hushed$/,/hushed/,/alarm_silenced$/],names:[/hush/i,/silenced/i]},online:{domains:["binary_sensor"],keys:["is_online"],deviceClasses:["connectivity"],patterns:[/_online$/]},battery:{domains:["sensor"],keys:["battery_level"],deviceClasses:["battery"],units:["%"],patterns:[/battery(_level)?$/]},battery_health:{domains:["binary_sensor"],keys:["battery_health_state"],deviceClasses:["battery"],patterns:[/battery_health$/,/battery_low$/,/low_battery$/]},line_power:{domains:["binary_sensor"],keys:["line_power_present"],deviceClasses:["power","plug"],patterns:[/line_power$/]},replace_by:{domains:["sensor"],keys:["replace_by_date_utc_secs"],deviceClasses:["date"],patterns:[/replace_by$/]},co_peak:{domains:["sensor"],keys:["co_previous_peak"],units:["ppm"],patterns:[/co_previous_peak$/,/_peak$/],names:[/peak/i]},co_level:{domains:["sensor"],deviceClasses:["carbon_monoxide"],units:["ppm"],patterns:[/carbon_monoxide_concentration$/,/co_level$/],filter:e=>!/peak/.test(e.objectId)&&e.reg?.translation_key!=="co_previous_peak"},manual_test:{domains:["sensor"],keys:["latest_manual_test_end_utc_secs"],patterns:[/last_manual_test$/]},removed:{domains:["binary_sensor"],keys:["removed_from_base"],patterns:[/removed_from_base$/]},pathlight:{domains:["switch"],keys:["night_light_enable"],patterns:[/_pathlight$/]},pathlight_always:{domains:["switch"],keys:["night_light_continuous"],patterns:[/pathlight_always_on$/]},nightly_promise:{domains:["switch"],keys:["ntp_green_led_enable"],patterns:[/nightly_promise$/]},heads_up:{domains:["switch"],keys:["heads_up_enable"],patterns:[/_heads_up$/]},steam_check:{domains:["switch"],keys:["steam_detection_enable"],patterns:[/steam_check$/]},brightness:{domains:["select"],keys:["night_light_brightness"],patterns:[/night_light_brightness$/]}};this.componentTests=[];this.timers=new Set}static getConfigElement(){return document.createElement("nest-protect-card-editor")}static getStubConfig(e){return P1(e,QH,t=>YH.test(`${t.model} ${t.modelId} ${t.name}`))}getCardSize(){return 7}demoFixture(){return UH({simulate:!0})}hasPower(){return!1}isOn(){return this.mode()!=="offline"}defaultDevice(e){return WM(e)[0]}afterResolve(e){if(this.componentTests=[],!!this.deviceId)for(let t of Object.values(e.entities??{})){if(t.device_id!==this.deviceId||!t.translation_key||!e.states[t.entity_id])continue;let r=IM[t.translation_key];r&&this.componentTests.push({id:t.entity_id,what:r})}}extraWatched(){return this.componentTests.map(e=>e.id)}disconnectedCallback(){super.disconnectedCallback();for(let e of this.timers)clearTimeout(e);this.timers.clear()}later(e){let t=setTimeout(()=>{this.timers.delete(t),this.bump()},e);this.timers.add(t)}willUpdate(e){super.willUpdate(e),this.trackGuidedTest(),this.trackClearing(),this.trackOffline()}trackOffline(){let e=this.offlineSince(),t=e===void 0?void 0:e+KH;t!==this.offlineDue&&(this.offlineDue=t,t!==void 0&&t>Date.now()&&this.later(t-Date.now()+100))}trackClearing(){if(!this.ent("smoke")||this.offline()){this.lastTop=void 0;return}let e=this.mode(),t=e==="emergency"?"emergency":e==="heads_up"?"warning":e==="testing"?"testing":"ok",r=this.lastTop;this.lastTop={level:t,hazard:this.hazards()[0]},r&&(r.level==="emergency"||r.level==="warning")&&t==="ok"&&r.hazard?(this.cleared={hazard:r.hazard,level:r.level,until:Date.now()+jH},this.later(jH+100)):t!=="ok"&&(this.cleared=void 0)}clearing(){let e=this.cleared;return e&&Date.now()<e.until?e:void 0}level(e){let t=this.st(e==="smoke"?"smoke_state":"co_state");return t&&DM.includes(t)?t:this.st(e)==="on"?"emergency":"ok"}levels(){return{smoke:this.level("smoke"),co:this.level("co"),heat:this.st("heat")==="on"?"emergency":"ok"}}offline(){let e=this.ent("smoke");return G(e)?this.st("online")==="off":!0}offlineSince(){if(!G(this.ent("smoke"))||this.st("online")!=="off")return;let e=Date.parse(this.ent("online")?.last_changed??"");return Number.isFinite(e)?e:void 0}mode(){if(!this.ent("smoke")||this.offline())return"offline";let e=Math.max(...Object.values(this.levels()).map(t=>zM[t]));return e===3?"emergency":e===2?"heads_up":e===1?"testing":"standby"}hazards(){let e=this.levels(),t=this.mode(),r=t==="emergency"?"emergency":t==="heads_up"?"warning":t==="testing"?"testing":void 0;return r?["co","smoke","heat"].filter(o=>e[o]===r):[]}hushed(){return this.st("hushed")==="on"}wired(){let e=this.deviceId?this.h?.devices?.[this.deviceId]:void 0;return e?.hw_version?e.hw_version.toLowerCase()==="wired":!!this.ent("line_power")}batteryLow(){if(this.st("battery_health")==="on")return!0;let e=this.num("battery");return e!==void 0&&e<=15}replaceBy(){let e=this.st("replace_by");if(!e||!/^\d{4}-\d{2}-\d{2}/.test(e))return;let[t,r,o]=e.slice(0,10).split("-").map(Number);return new Date(t,r-1,o)}failedTests(){let e=this.h;return this.componentTests.filter(t=>e?.states[t.id]?.state==="on").map(t=>t.what)}needsAttention(){if(this.batteryLow()||this.failedTests().length)return!0;let e=this.replaceBy();if(e&&e.getTime()-Date.now()<er*864e5)return!0;let t=this.offlineSince();return t!==void 0&&Date.now()-t>=KH}deviceNames(){let e=this.h,t=this.deviceId?e?.devices?.[this.deviceId]:void 0,r=t?.name_by_user||t?.name||"",o=/^(.*?)\s*\(([^)]+)\)\s*$/.exec(r);return o?{label:o[2].trim(),before:o[1].trim()}:{label:(t?.area_id?e?.areas?.[t.area_id]?.name:void 0)||r.replace(/nest protect/i,"").trim()||"here"}}room(){return this.deviceNames().label}spokenRoom(){let e=this.deviceNames();return e.before&&!/nest protect/i.test(e.before)?e.before:e.label}hazardName(e,t=!1){return e==="co"?t?"carbon monoxide":"CO":e==="smoke"?"smoke":"heat"}monthYear(e){try{return e.toLocaleDateString(this.h?.locale?.language||void 0,{month:"short",year:"numeric"})}catch{return`${e.getMonth()+1}/${e.getFullYear()}`}}clock(e){try{return new Date(e).toLocaleTimeString(this.h?.locale?.language||void 0,{hour:"numeric",minute:"2-digit"})}catch{return new Date(e).toTimeString().slice(0,5)}}trackGuidedTest(){let e=this.guided;if(!e)return;let t=Date.now();if(e.done){t-(e.at??t)>Jt&&(this.guided=void 0);return}let r=Object.values(this.levels()).includes("testing"),o=this.st("manual_test");r&&!e.seen&&(e.seen=t),e.seen&&!r||o&&this.testMark!==void 0&&o!==this.testMark&&Date.parse(o)>e.start?(e.done="pass",e.at=t,this.later(Jt+100)):!e.seen&&t-e.start>qH&&(e.done="timeout",e.at=t,this.later(Jt+100))}guidedRunning(){return!!this.guided&&!this.guided.done}guidedTest(){this.guidedRunning()?this.guided=void 0:(this.guided={start:Date.now()},this.testMark=this.st("manual_test")??"",this.later(qH+200)),this.bump()}ring(){let e=this.mode();return e==="emergency"?{color:"red",pattern:"pulse",period:1.6}:e==="heads_up"?{color:"yellow",pattern:"pulse",period:2.4}:e==="testing"?{color:"blue",pattern:"pulse",period:2}:e==="standby"&&this.clearing()?{color:"green",pattern:"pulse",period:2.4}:(e==="standby"||this.offlineSince()!==void 0)&&this.needsAttention()?{color:"yellow",pattern:"pulse",period:4,level:.85}:{color:"white",pattern:"off"}}statusText(){if(!this.ent("smoke"))return"Not found";let e=this.mode(),r=this.hazards().map(a=>this.hazardName(a)).join(" and ");switch(e){case"offline":return this.st("smoke")==="unknown"?"Waiting for the first report":"Offline";case"emergency":return`Emergency \xB7 ${r}${this.hushed()?" \xB7 hushed":""}`;case"heads_up":return`Heads-Up \xB7 ${r}${this.hushed()?" \xB7 hushed":""}`;case"testing":return"Testing"}if(this.guidedRunning())return"Test \xB7 waiting for the Protect";let o=[this.needsAttention()?"Needs attention":"All clear"];return this.ent("line_power")&&o.push(this.st("line_power")==="off"?"on batteries":"wired"),o.join(" \xB7 ")}alerts(){let e=[];if(!this.ent("smoke"))return e;let t=this.mode(),r=this.room(),o=this.hazards(),a=this.num("co_peak"),H=this.num("co_level"),n=a?` (peak ${this.fmt(a)}\xA0ppm)`:H?` (${this.fmt(H)}\xA0ppm now)`:"";t==="emergency"?(o.includes("co")&&e.push({icon:r6,tone:"error",text:`Emergency: carbon monoxide in the ${r}${n}. Get everyone into fresh air and call the fire department; don't go back in until it's checked.`}),(o.includes("smoke")||o.includes("heat"))&&e.push({icon:o.includes("smoke")?Ze:j5,tone:"error",text:`Emergency: ${o.includes("smoke")?"smoke":"heat"} in the ${r}. If there's a fire, get everyone out and call the fire department from outside.`})):t==="heads_up"?e.push({icon:o.includes("co")?r6:Ze,tone:"warn",text:o.includes("co")?`Heads-Up: carbon monoxide is building up in the ${r}. Open windows, turn off fuel-burning appliances and get fresh air.`:`Heads-Up: there's smoke in the ${r}, not yet at alarm level. Find what's causing it. Pressing the Protect's button hushes a Heads-Up.`}):t==="testing"?e.push({icon:J1,tone:"info",text:this.guidedRunning()?"Test received: the Protect is running its Safety Checkup. The horn sounds, and every Protect in the home speaks.":"The Protect is running a manual test (Safety Checkup)."}):t==="offline"&&e.push({icon:f5,tone:"warn",text:"The Protect isn't reporting to Nest, so this card can't see it. It still detects and sounds on its own; after 48 hours without the internet it glows yellow."}),this.hushed()&&(t==="emergency"||t==="heads_up")&&e.push({icon:f0,tone:"info",text:t==="emergency"?"Hushed: the horn is silenced and the ring keeps pulsing red. It sounds again if the smoke or CO gets worse.":"Hushed: the Heads-Up is silenced and the ring keeps pulsing yellow. The alarm still sounds if levels reach an emergency."});let V=this.guided;if(V&&t!=="testing"&&t!=="emergency"&&(V.done?V.done==="pass"?e.push({icon:J1,tone:"info",text:`Test passed at ${this.clock(V.at??Date.now())}: the Protect reported its test to Home Assistant.`}):e.push({icon:b1,tone:"warn",text:"No test reached Home Assistant. If the Protect tested, check its Wi-Fi; if it didn't, check its batteries and power."}):e.push({icon:he,tone:"info",text:'Press the button on the Protect, and press it again when it says "Press to test". The card waits up to 2\xA0minutes for the test.'})),this.wired()&&this.st("line_power")==="off"&&e.push({icon:Y3,tone:"warn",text:"No line power: the Protect is running on its backup batteries."}),this.batteryLow()){let l=this.num("battery");e.push({icon:r5,tone:"warn",text:`Batteries low${l!==void 0?` (${this.fmt(l)}\xA0%)`:""}. Replace them soon with ${this.wired()?"3":"6"} Energizer Ultimate Lithium AA (L91), the only ones Google approves.`})}this.st("removed")==="on"&&e.push({icon:b1,tone:"warn",text:"The Protect is off its mounting plate."});let s=this.failedTests();s.length&&e.push({icon:b1,tone:"warn",text:`Self-test problem: ${s.join(", ")}.`});let L=this.replaceBy();if(L){let l=(L.getTime()-Date.now())/864e5;l<0?e.push({icon:h0,tone:"error",text:`Expired ${this.monthYear(L)}, 10 years after it was made. It chirps twice a minute until you replace it.`}):l<er&&e.push({icon:h0,tone:"warn",text:`Replace the Protect by ${this.monthYear(L)}, 10 years after it was made.`})}return e}stats(){let e=[],t=this.levels(),r=this.mode()==="offline",o={ok:"OK",testing:"Testing",warning:"Heads-Up",emergency:"Emergency"},a=n=>n==="emergency"?"error":n==="warning"?"warn":n==="ok"?"good":void 0;if(e.push({key:"smoke",icon:_e,label:"Smoke",value:r?"\u2014":o[t.smoke],sub:this.ent("steam_check")?`Steam Check ${this.st("steam_check")==="on"?"on":"off"}`:void 0,tone:r?void 0:a(t.smoke),entity:this.eid("smoke_state")??this.eid("smoke")}),this.ent("co")){let n=this.num("co_peak"),V=this.num("co_level"),s=[V!==void 0?`${this.fmt(V)}\xA0ppm now`:"",n!==void 0?`Peak ${this.fmt(n)}\xA0ppm`:""].filter(Boolean);e.push({key:"co",icon:r6,label:"CO",value:r?"\u2014":o[t.co],sub:s.length?s.join(" \xB7 "):void 0,tone:r?void 0:a(t.co),entity:this.eid("co_state")??this.eid("co")})}if(this.ent("battery")||this.ent("battery_health")){let n=this.num("battery"),V=this.batteryLow();e.push({key:"battery",icon:V?r5:U3,label:"Battery",value:n!==void 0?this.fmt(n):V?"Low":"OK",unit:n!==void 0?"%":void 0,sub:this.st("battery_health")==="on"?"Replace soon":this.wired()?"3 \xD7 AA backup":"6 \xD7 AA",tone:V?"warn":void 0,entity:this.eid("battery")??this.eid("battery_health")})}if(this.ent("line_power")){let n=this.st("line_power")!=="off";e.push({key:"power",icon:n?Q5:Y3,label:"Power",value:n?"Wired":"Batteries",sub:n?"120\xA0V":"No line power",tone:n?void 0:"warn",entity:this.eid("line_power")})}let H=this.replaceBy();if(H){let n=(H.getTime()-Date.now())/864e5;e.push({key:"life",icon:h0,label:"Replace by",value:this.monthYear(H),sub:"10-year life",tone:n<0?"error":n<er?"warn":void 0,entity:this.eid("replace_by")})}return e}view(){let e=this.mode(),t=this.levels(),r=e==="offline"?0:t.smoke==="emergency"?1:t.smoke==="warning"?.45:0,o=!this.wired()||e==="offline"?void 0:this.st("line_power")==="off"?"battery":"on";return{ring:this.ring(),power:o,smoke:r,heat:t.heat==="emergency"?1:0,dark:this.dark}}renderStage(){return NH(this.view(),this.uid)}renderOverlay(){if(!this.ent("smoke"))return b;let e=this.mode(),t=this.hazards(),r=this.levels(),o=this.room(),a=e==="standby"&&this.needsAttention(),H=e==="emergency"?"Emergency":e==="heads_up"?"Heads-Up":e==="testing"?"Testing":e==="offline"?"Offline":a?"Needs attention":"All clear",n=e==="emergency"?"alarm":e==="heads_up"||a?"warn":e==="offline"?"dim":"",V={ok:"OK",testing:"testing",warning:"Heads-Up",emergency:"alarm"},s=e==="offline"?"No reports":`Smoke ${V[r.smoke]} \xB7 CO ${V[r.co]}`,L=this.spokenRoom().toLowerCase(),l=NM.has(L)?` in the ${L}`:"",d=u=>u==="co"?"carbon monoxide":u==="smoke"?"smoke":"heat",p=e==="standby"?this.clearing():void 0,c,m;(e==="emergency"||e==="heads_up")&&this.hushed()?c=`${t[0]==="co"?"Carbon monoxide":"Smoke"} alarm silenced.`:e==="emergency"?c=`Emergency. There's ${d(t[0])}${l}.${t[0]==="co"?" Move to fresh air.":""}`:e==="heads_up"?c=`Heads-Up. There's ${d(t[0])}${l}.${t[0]==="smoke"?" The alarm may sound.":""}`:e==="testing"?m="Safety Checkup \xB7 the horn sounds":p?.level==="emergency"&&(c=`The ${p.hazard==="co"?"carbon monoxide":"smoke"} alarm is over${l}.`);let f=e==="emergency"&&!this.hushed()||e==="testing";return v`<div class="hero left">
        <div class="big ${n}">${H}</div>
        <div class="cap">${o}</div>
        <div class="cap2">${s}</div>
      </div>
      ${c||m?v`<div class="np-voice ${f?"alarm":""} ${t[0]==="co"?"co":""}">
            ${R(f?Y5:$i)}<span
              >${c?v`<q>${c}</q>`:m}${e==="emergency"&&f?v`<br />Horn · 85 dB`:b}</span
            >
          </div>`:b}`}renderControls(){let e=(a,H,n,V)=>{let s=this.ent(a);if(!s)return b;let L=this.pending(a,s.state==="on");return v`<button class="chip ${L?"on":""}" title=${V} ?disabled=${!G(s)} @click=${()=>this.toggle(a,!L)}>
        ${R(n)} ${H} <span class="state">${L?"On":"Off"}</span>
      </button>`},t=this.guidedRunning(),r=this.st("pathlight")==="on",o=[{value:"low",label:"Low"},{value:"medium",label:"Medium"},{value:"high",label:"High"}];return v`<div class="chips">
        ${e("pathlight","Pathlight",Qi,"A soft white light when you walk under the Protect in the dark (for 5 s, or 10 s on a wired Protect)")}
        ${r?e("pathlight_always","Always on",L7,"Wired Protects: keep the Pathlight on whenever the room is dark"):b}
        ${e("nightly_promise","Nightly Promise",K3,"A brief green glow when you turn the lights off: batteries, sensors and Wi-Fi are fine (yellow if something needs attention)")}
        ${e("heads_up","Heads-Up",_e,"A spoken early warning when smoke or CO starts to rise, before the alarm")}
        ${e("steam_check","Steam Check",rC,"Uses the humidity sensor to tell steam from smoke")}
        <button class="chip ${t?"on":""}" title="Watch for the Protect's test while you press its button twice" @click=${()=>this.guidedTest()}>
          ${R(he)} ${t?"Cancel test":"Test"}
          ${t?v`<span class="state">${this.guided?.seen?"Testing":"Waiting"}</span>`:b}
        </button>
      </div>
      ${this.ent("brightness")&&r?v`<div class="row">
            <div class="row-head"><span>Pathlight brightness</span></div>
            <aa-segmented
              .options=${o}
              .value=${this.pending("brightness",this.st("brightness")??"")}
              label="Pathlight brightness"
              @value-changed=${a=>this.setBrightness(a.detail.value)}
            ></aa-segmented>
          </div>`:b}`}toggle(e,t){let r=this.eid(e);r&&(this.setPending(e,t),this.call("switch",t?"turn_on":"turn_off",{entity_id:r}))}setBrightness(e){let t=this.eid("brightness");t&&(this.setPending("brightness",e),this.call("select","select_option",{entity_id:t,option:e}))}};V9.styles=[_1,k1,U`${R1(WH)}`,U`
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
    `];var l9=345.4/2,XH={w:[77.0377,.0378772,-761503e-9,-968379e-12,610956e-14],ct:.00134897,cb1:.233351,cb2:482195e-9,e:7.84395,rt:12.98,rb:13.02};var D0=[149.6066,-.8511,-8.9439,-.5739,.1796],t8=[134.886,9.8642,-14.6397,-1.5155,1.1696];function JH(C){let i=C/100;return D0[0]+i*(D0[1]+i*(D0[2]+i*(D0[3]+i*D0[4])))}var $5={x0:1.5,slope:.53,y0:-32,soft:8,fold:.65};var tr={white:{name:"White glass",rgb:[.87,.875,.885],metal:0},midnight_silver:{name:"Midnight Silver Metallic",rgb:[.06,.06,.072],metal:.7},deep_blue:{name:"Deep Blue Metallic",rgb:[.005,.034,.17],metal:.6},red:{name:"Red Multi-Coat",rgb:[.43,.009,.016],metal:.15},black:{name:"Solid Black",rgb:[.017,.017,.02],metal:0}};function en(C){let i=String(C??"").toLowerCase().replace(/[^a-z]+/g,"");if(!i)return"white";for(let[e,t]of Object.entries(tr))if(i===e.replace(/_/g,"")||i===t.name.toLowerCase().replace(/[^a-z]+/g,""))return e;return/silver|grey|gray/.test(i)?"midnight_silver":/blue/.test(i)?"deep_blue":/red/.test(i)?"red":/black/.test(i)?"black":"white"}var r8={t:4.5,rim:2.4},L9={halfW:62,inset:2.5,sy:140.4,sa:108,sb:56.5,bot0:-145.26,botK:-.1903},k5={y:-77,z:60,ry:46,rz:27.5,egg:.16,depth:70},rr={y:-92,z:60},ir={y:-50,z:60},O5={x:1,top:-42.9,bottom:-136.1,w:1.5,leds:[-50.2,-71.5,-91.4,-111.3,-131.1]},V5={y:90.4,x:[-33.96,-16.56,0,16.9,33.63],w:7.7,h:7.1,stroke:1.45},Cr=6.7,tn=[0,L9.bot0+L9.botK*108,108],or=0,ar=-l9-1143,s9=C=>{let i=Math.hypot(C[0],C[1],C[2]);return[C[0]/i,C[1]/i,C[2]/i]},M1=(()=>{let C=(h,y,_)=>[h[0]+y[0]*_,h[1]+y[1]*_,h[2]+y[2]*_],i=[L9.halfW,-97.7,50],e=s9([.8345,-.545,-.0815]),t=[-.5511,-.8256,-.1212],r=t[0]*e[0]+t[1]*e[1]+t[2]*e[2],o=s9(C(t,e,-r)),a=[e[1]*o[2]-e[2]*o[1],e[2]*o[0]-e[0]*o[2],e[0]*o[1]-e[1]*o[0]],H=48.8,n=.0094,V=95.4,s=5,L=25.5,l=20.1,d=17,p=.847,c=10.2,m={p:i,t:e,n:o},f={p:C(i,e,H),t:e,n:o},u=h=>{let y=n*h,_=Math.cos(y),w=Math.sin(y);return{p:C(C(f.p,f.t,w/n),f.n,(1-_)/n),t:s9(C([f.t[0]*_,f.t[1]*_,f.t[2]*_],f.n,w)),n:s9(C([f.n[0]*_,f.n[1]*_,f.n[2]*_],f.t,-w))}},x=u(V-H),A=h=>h<=H?{p:C(i,e,h),t:e,n:o}:h<=V?u(h-H):{p:C(x.p,x.t,h-V),t:x.t,n:x.n};return{p0:i,t:e,n:o,b:a,k:n,bendAt:H,start:m,bend:f,seam:x,body:V,shoulder:s,boot:L,end:V+s+L,r0:l,r1:d,shoulderIn:p,bootEnd:c,at:A}})(),GM=(()=>{let C=M1.at(M1.end-8),i=C.p,e=C.t,t=[i];for(let r=1;i[1]>-640;r++)e=s9([e[0]*(1-7e-4),e[1]*(1-7e-4)-7e-4,e[2]*(1-7e-4)]),i=[i[0]+e[0],i[1]+e[1],i[2]+e[2]],r%25===0&&t.push(i);return t.push(i),t})(),Hr=[S3([tn,[0,-260,110],[-2,-420,108],[-6,-640,104]]),S3(GM)],nr=[S3([tn,[0,-220,112],[6,-330,130],[30,-470,190],[80,-620,300],[150,-760,470]])],b2=[440,360],M9=T1({target:[55,-75,75],azimuth:0,elevation:2,distance:2200,scale:.62,at:[300,170]}),rf={front:{w:600,h:1102,cam:T1({target:[0,0,0],azimuth:0,elevation:0,distance:1/0,scale:2.966,at:[316,548.5]})},cover:{w:1872,h:1500,cam:T1({target:[0,-20,75],azimuth:35.01,elevation:-1.32,roll:.1,distance:790,scale:1.908,at:[913.2,423.4]})}};var UM=C=>W1(M9,C),s5=C=>C.toFixed(2),qM=O5.leds.map(C=>{let i=a=>UM([O5.x,a,JH(a)+.4]),e=i(C),t=i(C+5),r=i(C-5),o=Math.hypot(t[0]-r[0],t[1]-r[1]);return{x:e[0],y:e[1],angle:Math.atan2(r[1]-t[1],r[0]-t[0])*180/Math.PI,perMm:o/10}}),g4={g:["#eafff0","#3cff8a"],b:["#e8f0ff","#4d7dff"],r:["#ffe9e4","#ff3d2e"]};function jM(C){switch(C){case"standby":return[[0,"g"]];case"charging":return[0,1,2,3,4].map(i=>[i,"g"]);case"waiting":case"connecting":return[[2,"b"]];case"fault":return[[0,"r"]];case"startup":return[[0,"r"],[1,"g"],[2,"b"],[3,"g"],[4,"g"]];default:return[]}}function rn(C,i,e){let t=n=>`${i}-${n}`,r=n=>`url(#${t(n)})`,o=`0 0 ${b2[0]} ${b2[1]}`,a=jM(C.light),H=C.dark?1:.7;return v`<canvas class="wc-back"></canvas>
    <canvas class="wc-obj"></canvas>
    <canvas class="wc-prev" style="opacity:0"></canvas>
    <svg class="wc-top ${C.dark?"wc-dark":""}" viewBox=${o} preserveAspectRatio="xMidYMid meet" role="img"
      aria-label="Tesla Universal Wall Connector on a garage wall">
      <defs>
        ${Object.keys(g4).map(n=>g`<radialGradient id=${t(`glow-${n}`)} cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stop-color=${g4[n][1]} stop-opacity=${(.85*H).toFixed(2)} />
              <stop offset="0.35" stop-color=${g4[n][1]} stop-opacity=${(.32*H).toFixed(2)} />
              <stop offset="1" stop-color=${g4[n][1]} stop-opacity="0" />
            </radialGradient>`)}
      </defs>
      <g class="wc-bar wc-${C.light}">
        ${a.map(([n,V])=>{let s=qM[n],L=(n===0?7:5)*s.perMm;return g`<g class="wc-led" style=${`--wc-i:${n}`} transform=${`translate(${s5(s.x)} ${s5(s.y)}) rotate(${s5(s.angle)})`}>
            <ellipse rx=${s5(L*2.6)} ry=${s5(7.5*s.perMm)} fill=${r(`glow-${V}`)} />
            <line x1=${s5(-L)} x2=${s5(L)} stroke=${g4[V][1]} stroke-width=${s5(2.2*s.perMm)} stroke-linecap="round" opacity="0.9" />
            <line x1=${s5(-L*.92)} x2=${s5(L*.92)} stroke=${g4[V][0]} stroke-width=${s5(.9*s.perMm)} stroke-linecap="round" />
          </g>`})}
      </g>
      ${e?g``:g`<text x=${b2[0]/2} y=${b2[1]/2} text-anchor="middle" font-size="12" fill="currentColor" opacity="0.6">3D view needs WebGL</text>`}
    </svg>`}var Cn=`
  /* Drawn over the glass as it is (not screened): on the white face the LED tints it, as in photos. */
  /* Charging streams upward: each green brightens in turn from the bottom (position 4) to the top (0). */
  .wc-charging .wc-led { animation: wc-stream 1.8s linear infinite; animation-delay: calc((var(--wc-i) + 1) * -0.36s); }
  .wc-connecting .wc-led { animation: wc-breathe 3s ease-in-out infinite; }
  @keyframes wc-stream { 0%, 100% { opacity: 0.35; } 20% { opacity: 1; } 55% { opacity: 0.35; } }
  @keyframes wc-breathe { 0%, 100% { opacity: 0.15; } 50% { opacity: 1; } }
`;var KM=["uOrigin","uStep","uH","uEye","uRight","uUp","uBack","uFocal","uScale","uCenter"],z0=`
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

void rayFor(vec2 frag, out vec3 ro, out vec3 rd, out float pix) {
  vec2 s = vec2(uOrigin.x + frag.x * uStep.x, uOrigin.y + (uH - frag.y) * uStep.y);
  vec2 d = vec2(s.x - uCenter.x, uCenter.y - s.y);
  if (uFocal > 0.0) {
    ro = uEye;
    rd = normalize(uRight * d.x + uUp * d.y - uBack * uFocal);
    pix = 0.6 * uStep.x / uFocal;
  } else {
    ro = uEye + (uRight * d.x + uUp * d.y) / uScale;
    rd = -uBack;
    pix = 0.0;
  }
}
`,QM=`
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`,T5=class{constructor(i,e,t){this.name=i;this.frag=e;this.uniforms=t;this.broken=!1;this.listeners=new Set}onRestore(i){return this.listeners.add(i),()=>this.listeners.delete(i)}available(){return!!this.context()}compile(i,e,t){let r=i.createShader(e);if(i.shaderSource(r,t),i.compileShader(r),!i.getShaderParameter(r,i.COMPILE_STATUS)&&!i.isContextLost())throw new Error(`${this.name} shader: ${i.getShaderInfoLog(r)}`);return r}setup(i){let e=i.getContext("webgl",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,preserveDrawingBuffer:!1,powerPreference:"default"});if(!e)return;let t=e.createProgram();if(e.attachShader(t,this.compile(e,e.VERTEX_SHADER,QM)),e.attachShader(t,this.compile(e,e.FRAGMENT_SHADER,this.frag())),e.bindAttribLocation(t,0,"aPos"),e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS)&&!e.isContextLost())throw new Error(`${this.name} shader link: ${e.getProgramInfoLog(t)}`);e.useProgram(t);let r=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let o={};for(let a of[...KM,...this.uniforms])o[a]=e.getUniformLocation(t,a);return{gl:e,canvas:i,u:o}}context(){if(this.ctx||this.broken)return this.ctx;if(typeof document>"u")return;let i=document.createElement("canvas");i.width=64,i.height=64;try{this.ctx=this.setup(i)}catch(e){console.warn(e),this.ctx=void 0}if(!this.ctx){this.broken=!0;return}return i.addEventListener("webglcontextlost",e=>{e.preventDefault(),this.ctx=void 0}),i.addEventListener("webglcontextrestored",()=>{try{this.ctx=this.setup(i)}catch{this.ctx=void 0}if(this.ctx)for(let e of this.listeners)e()}),this.ctx}draw(i,e,t,r,o,a,H=!0){let n=this.context();if(!n)return!1;let{gl:V,canvas:s,u:L}=n;if(V.isContextLost())return!1;let l=Math.max(1,Math.round(t.w*r)),d=Math.max(1,Math.round(t.h*r));return(s.width<l||s.height<d)&&(s.width=Math.max(s.width,l),s.height=Math.max(s.height,d)),V.viewport(0,0,l,d),V.uniform2f(L.uOrigin,t.x,t.y),V.uniform2f(L.uStep,t.w/l,t.h/d),V.uniform1f(L.uH,d),V.uniform3fv(L.uEye,i.eye),V.uniform3fv(L.uRight,i.right),V.uniform3fv(L.uUp,i.up),V.uniform3fv(L.uBack,i.back),V.uniform1f(L.uFocal,i.focal),V.uniform1f(L.uScale,i.scale),V.uniform2f(L.uCenter,i.cx,i.cy),e(V,L),V.clearColor(0,0,0,0),V.clear(V.COLOR_BUFFER_BIT),V.drawArrays(V.TRIANGLES,0,3),o.save(),o.imageSmoothingEnabled=!0,o.imageSmoothingQuality="high",H&&o.clearRect(a.x,a.y,a.w,a.h),o.drawImage(s,0,s.height-d,l,d,a.x,a.y,a.w,a.h),o.restore(),!0}};var I2=XH,z2=L9,d9=(C,i)=>C.reduceRight((e,t,r)=>r===C.length-1?M(t):`(${M(t)} + ${i} * ${e})`,""),Vr=(C,i)=>d9(C.slice(1).map((e,t)=>e*(t+1)),i),on=I2.w.map((C,i)=>C*100**i),YM=()=>`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
${z0}
uniform float uDark;
uniform float uLayer;
uniform float uPlugged;
uniform float uBare;
// the faceplate's paint: base colour (linear) and how metallic
uniform vec3 uFace;
uniform float uFaceMetal;

#define M_FACE 1.0
#define M_BODY 2.0
#define M_HANDLE 3.0
#define M_ADAPTER 4.0
#define M_CABLE 5.0
#define M_RELIEF 6.0
#define M_BUTTON 7.0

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
float sdBox2(vec2 p, vec2 b) {
  vec2 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
}
float sdSeg(vec3 p, vec3 a, vec3 b) {
  vec3 pa = p - a;
  vec3 ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h);
}
/** Ellipse, approximate distance (exact on the curve). */
float sdEll(vec2 p, vec2 r) {
  float k0 = length(p / r);
  float k1 = length(p / (r * r));
  return k0 * (k0 - 1.0) / max(k1, 1e-5);
}
/** A cone with rounded ends: radius r1 at a, r2 at b. */
float sdRoundCone(vec3 p, vec3 a, vec3 b, float r1, float r2) {
  vec3 ba = b - a;
  float l2 = dot(ba, ba);
  float rr = r1 - r2;
  float a2 = l2 - rr * rr;
  float il2 = 1.0 / l2;
  vec3 pa = p - a;
  float y = dot(pa, ba);
  float z = y - l2;
  vec3 xv = pa * l2 - ba * y;
  float x2 = dot(xv, xv);
  float y2 = y * y * l2;
  float z2 = z * z * l2;
  float k = sign(rr) * rr * rr * x2;
  if (sign(z) * a2 * z2 > k) return sqrt(x2 + z2) * il2 - r2;
  if (sign(y) * a2 * y2 < k) return sqrt(x2 + y2) * il2 - r1;
  return (sqrt(x2 * a2 * il2) + y * rr) * il2 - r1;
}
float smin(float a, float b, float k) {
  float h = max(k - abs(a - b), 0.0) / k;
  return min(a, b) - h * h * k * 0.25;
}
float smax(float a, float b, float k) {
  return -smin(-a, -b, k);
}
/** Intersection with the edge rounded to radius r. */
float rinter(float a, float b, float r) {
  vec2 u = max(vec2(r + a, r + b), vec2(0.0));
  return min(-r, max(a, b)) + length(u);
}
vec2 opU(vec2 a, vec2 b) {
  return a.x < b.x ? a : b;
}

// ---- the faceplate ---------------------------------------------------------------------------------
float halfW(float y) {
  float t = y * 0.01;
  return ${d9(on,"t")};
}
float halfWd(float y) {
  float t = y * 0.01;
  return (${Vr(on,"t")}) * 0.01;
}
/** Distance to the faceplate's outline seen from the front (negative inside). */
float outline2(vec2 p) {
  float ax = abs(p.x);
  float w = halfW(p.y);
  float dw = halfWd(p.y);
  float ds = (ax - w) / sqrt(1.0 + dw * dw);
  float dt = (p.y - (${M(l9)} - ${M(I2.ct)} * p.x * p.x)) / sqrt(1.0 + ${M(4*I2.ct*I2.ct)} * p.x * p.x);
  float q = sqrt(p.x * p.x + ${M(I2.e*I2.e)});
  float yb = ${M(-l9)} + ${M(I2.cb1)} * (q - ${M(I2.e)}) + ${M(I2.cb2)} * p.x * p.x;
  float sb = ${M(I2.cb1)} * p.x / q + ${M(2*I2.cb2)} * p.x;
  float db = (yb - p.y) / sqrt(1.0 + sb * sb);
  return rinter(rinter(ds, dt, ${M(I2.rt)}), db, ${M(I2.rb)});
}
float creaseX(float y) {
  float s = y - ${M($5.y0)};
  return ${M($5.x0)} + ${M($5.slope/2)} * (s + sqrt(s * s + ${M($5.soft*$5.soft)}));
}
/**
 * The front surface: (z, dz/dx, dz/dy). Down the middle it follows the side
 * view; across, it is flat and rolls back toward the edges (u\u2074) to where the
 * faceplate meets the body; right of the crease it turns back sooner.
 */
vec3 front(vec2 p) {
  float t = p.y * 0.01;
  float zc = ${d9(D0,"t")};
  float dzc = (${Vr(D0,"t")}) * 0.01;
  float zb = ${d9(t8,"t")};
  float dzb = (${Vr(t8,"t")}) * 0.01;
  float D = max(zc - zb, 2.0);
  float dD = dzc - dzb;
  float w = max(halfW(p.y), 30.0);
  float u = clamp(p.x / w, -1.15, 1.15);
  float g = u * u * u * u;
  float dg = 4.0 * u * u * u / w;
  float xc = creaseX(p.y);
  if (p.x > xc - 2.5 && xc < w - 3.0) {
    float uc = xc / w;
    float gc = uc * uc * uc * uc;
    float s = clamp((p.x - xc) / (w - xc), 0.0, 1.15);
    float fa = gc + (1.0 - gc) * (${M($5.fold)} * s + ${M(1-$5.fold)} * s * s);
    float dfa = (1.0 - gc) * (${M($5.fold)} + ${M(2*(1-$5.fold))} * s) / (w - xc);
    float k = smoothstep(xc - 2.5, xc + 2.5, p.x);
    g = mix(g, fa, k);
    dg = mix(dg, dfa, k);
  }
  return vec3(zc - D * g, -D * dg, dzc - dD * g);
}
/** The faceplate: a solid cap from its front back to where it meets the body (thin at the edges, thick in the middle). */
float mapFace(vec3 p, vec3 fr) {
  float dO = outline2(p.xy);
  float n = sqrt(1.0 + fr.y * fr.y + fr.z * fr.z);
  float dF = (p.z - fr.x) / n;
  float t = p.y * 0.01;
  float zb = ${d9(t8,"t")};
  float dBk = (zb - ${M(r8.t)} - p.z) * 0.95;
  return max(rinter(dO, dF, ${M(r8.rim)}), dBk);
}

/** The dock's egg-shaped opening in its (z, y) plane, grown by grow mm. */
float dockEgg(vec2 zy, float grow) {
  float dy = zy.y - ${M(k5.y)};
  float rz = ${M(k5.rz)} * (1.0 - ${M(k5.egg)} * clamp(dy / ${M(k5.ry)}, -1.0, 1.0)) + grow;
  return sdEll(vec2(zy.x - ${M(k5.z)}, dy), vec2(rz, ${M(k5.ry)} + grow));
}
// ---- the body --------------------------------------------------------------------------------------
float mapBody(vec3 p, vec3 fr) {
  float n = sqrt(1.0 + fr.y * fr.y + fr.z * fr.z);
  float dF = (p.z - (fr.x - ${M(r8.t-.6)})) / n;
  float dO = max(outline2(p.xy) + ${M(z2.inset)}, abs(p.x) - ${M(z2.halfW)});
  float dBot = (${M(z2.bot0)} + ${M(z2.botK)} * p.z - p.y) / ${M(Math.hypot(1,z2.botK))};
  float d = max(max(dO, dF), max(-p.z, dBot));
  // the scooped top: outside the ellipse round the cable's saddle
  d = rinter(d, -sdEll(vec2(p.z, p.y - ${M(z2.sy)}), vec2(${M(z2.sa)}, ${M(z2.sb)})), 4.0);
  // the dock: an egg-shaped tunnel into the right side, wider below its middle
  float dock = max(dockEgg(p.zy, 0.0), ${M(z2.halfW-k5.depth)} - p.x);
  return smax(d, -dock, 3.0);
}

// ---- the handle (docked) and the J1772 adapter ------------------------------------------------------
const vec3 H_P0 = ${H2(M1.p0)};
const vec3 H_T = ${H2(M1.t)};
const vec3 H_N = ${H2(M1.n)};
const vec3 H_B = ${H2(M1.b)};
const vec3 H_PJ = ${H2(M1.bend.p)};
const vec3 H_PS = ${H2(M1.seam.p)};
const vec3 H_TS = ${H2(M1.seam.t)};
const vec3 H_NS = ${H2(M1.seam.n)};
/**
 * Where p is along the handle (see model.ts): (s, up, across). s is the distance along the centre
 * line from where it leaves the side of the unit (negative inside the dock); up is toward the top,
 * the outside of the bend. Exact along each piece: straight from the nose to the bend, the bend
 * (an arc), and the boot.
 */
vec3 handleAt(vec3 p) {
  float across = dot(p - H_P0, H_B);
  vec3 q = p - H_PS;
  if (dot(q, H_TS) > 0.0) return vec3(${M(M1.body)} + dot(q, H_TS), -dot(q, H_NS), across);
  q = p - H_PJ;
  if (dot(q, H_T) > 0.0) {
    float qt = dot(q, H_T);
    float qn = dot(q, H_N) - ${M(1/M1.k)};
    return vec3(${M(M1.bendAt)} + atan(qt, -qn) * ${M(1/M1.k)}, length(vec2(qt, qn)) - ${M(1/M1.k)}, across);
  }
  q = p - H_P0;
  return vec3(dot(q, H_T), -dot(q, H_N), across);
}
/**
 * The handle's half-depth (top to bottom) and half-width at s: deepest at the nose, slimming to the
 * tail; past the seam its end rounds over a shoulder, then the boot (the strain relief) tapers
 * toward the cable, leaving the shoulder at a slope and ending a little wider than the cable, in a
 * step down to it.
 */
vec2 handleHalf(float s) {
  float r = ${M(M1.r0)} + ${M((M1.r1-M1.r0)/M1.body)} * clamp(s, 0.0, ${M(M1.body)});
  float u = clamp((s - ${M(M1.body)}) / ${M(M1.shoulder)}, 0.0, 1.0);
  r *= 1.0 - ${M(1-M1.shoulderIn)} * (1.0 - cos(u * 1.5708));
  float v = clamp((s - ${M(M1.body+M1.shoulder)}) / ${M(M1.boot)}, 0.0, 1.0);
  float e = ((-1.1 * v + 1.5) * v + 0.6) * v;
  r = mix(r, ${M(M1.bootEnd)}, e);
  return vec2(r, r * mix(0.95, 1.0, v));
}
/** The glossy panel along the top, in (s, distance across the surface from the top's middle line): negative inside. */
float handlePanel(float s, float w) {
  return sdBox2(vec2(s - ${M((M1.body-7-12)/2)}, w), vec2(${M((M1.body-7+12)/2-9)}, 3.5)) - 9.0;
}
/** Round the section from the top's middle line: the angle, and the distance across the surface. */
vec2 handleRound(vec3 h, vec2 r) {
  float ang = atan(h.z / r.y, h.y / r.x);
  return vec2(ang, ang * 0.5 * (r.x + r.y));
}
float sdHandle(vec3 h) {
  vec2 r = handleHalf(h.x);
  float d = sdEll(h.yz, r);
  // the panel is set 0.4 mm into the top, inside a satin rim
  vec2 a = handleRound(h, r);
  d += 0.4 * (1.0 - smoothstep(-1.0, 1.0, handlePanel(h.x, a.y)));
  // the boot's end, its edge softened; the nose ends deep in the dock
  return max(rinter(d, h.x - ${M(M1.end)}, 0.8), -70.0 - h.x);
}
/**
 * The J1772 adapter, latched in the dock (Tesla's renders and studio photos): it fills the
 * egg-shaped tunnel, its back face set 7 mm into the opening (the hairline round it is drawn in its
 * shading), with its release button near the top. With the handle docked, the handle's nose goes in
 * through a collar standing a little proud of that face; with the handle out, the face shows the
 * NACS socket.
 */
float sdAdapterBody(vec3 p) {
  vec2 q = vec2(dockEgg(p.zy, 0.0), abs(p.x - ${M((z2.halfW-7+z2.halfW-k5.depth)/2)}) - ${M((k5.depth-7)/2)});
  return min(max(q.x, q.y), 0.0) + length(max(q + 2.0, 0.0)) - 2.0;
}
float sdAdapterButton(vec3 p) {
  return sdBox(p - vec3(${M(z2.halfW-6.6)}, ${M(ir.y)}, ${M(ir.z)}), vec3(0.4, 5.0, 10.0)) - 2.2;
}
float sdCollar(vec3 p, vec3 h) {
  float d = sdEll(h.yz, vec2(${M(M1.r0+2)}, ${M(M1.r0*.95+2)}));
  return max(rinter(d, p.x - ${M(z2.halfW-3.5)}, 1.0), -40.0 - h.x);
}
vec2 mapAdapter(vec3 p) {
  vec2 res = vec2(sdAdapterBody(p), M_ADAPTER);
  return opU(res, vec2(sdAdapterButton(p), M_BUTTON));
}
vec2 mapHandle(vec3 p) {
  vec3 h = handleAt(p);
  vec2 res = vec2(sdHandle(h), h.x > ${M(M1.body+M1.shoulder)} ? M_RELIEF : M_HANDLE);
  return opU(res, vec2(sdCollar(p, h), M_ADAPTER));
}

// ---- the cable --------------------------------------------------------------------------------------
${Hr.map((C,i)=>h4(`cableW${i}`,C,Cr)).join(`
`)}
${nr.map((C,i)=>h4(`cableP${i}`,C,Cr)).join(`
`)}

float mapCable(vec3 p) {
  float d = 1e5;
  if (uPlugged > 0.5) {
${nr.map((C,i)=>`    if (cableP${i}Box(p) < d) d = min(d, cableP${i}(p));`).join(`
`)}
  } else {
${Hr.map((C,i)=>`    if (cableW${i}Box(p) < d) d = min(d, cableW${i}(p));`).join(`
`)}
  }
  return d;
}

vec2 mapObj(vec3 p) {
  vec2 res = vec2(1e5, 0.0);
  float bb = sdBox(p - vec3(0.0, 0.0, 76.0), vec3(82.0, ${M(l9+3)}, 78.0));
  if (bb < 120.0) {
    vec3 fr = front(p.xy);
    res = vec2(mapFace(p, fr), M_FACE);
    res = opU(res, vec2(mapBody(p, fr), M_BODY));
  } else {
    res.x = bb;
  }
  // The handle and the adapter are cheap: always measured, as a bounding box's distance would read
  // as a false soft shadow on the wall.
  if (uPlugged < 0.5) res = opU(res, mapHandle(p));
  res = opU(res, mapAdapter(p));
  if (uBare > 0.5) return res;
  float c = mapCable(p);
  if (c < res.x) res = vec2(c, M_CABLE);
  return res;
}

vec3 calcNormal(vec3 p, float e) {
  const vec2 k = vec2(1.0, -1.0);
  return normalize(k.xyy * mapObj(p + k.xyy * e).x + k.yyx * mapObj(p + k.yyx * e).x + k.yxy * mapObj(p + k.yxy * e).x + k.xxx * mapObj(p + k.xxx * e).x);
}

/** Ray march; returns (t, material), material 0 for a miss. */
vec2 march(vec3 ro, vec3 rd, float tmin, float tmax, float pix) {
  float t = tmin;
  vec2 h = vec2(1e5, 0.0);
  for (int i = 0; i < 200; i++) {
    vec3 p = ro + rd * t;
    h = mapObj(p);
    float eps = max(0.02, pix * t);
    if (abs(h.x) < eps && h.y > 0.0) return vec2(t, h.y);
    // step on, or back out when the estimate overshot into a part
    t += h.x > 0.0 ? max(h.x * 0.8, eps * 0.5) : h.x * 0.9;
    if (t > tmax) return vec2(-1.0, 0.0);
  }
  // out of steps while creeping along a surface (a narrow gap): count it as a hit
  return h.x < 3.0 && h.x > -0.5 && h.y > 0.0 ? vec2(t, h.y) : vec2(-1.0, 0.0);
}

float softShadow(vec3 ro, vec3 rd, float k) {
  // The plain penumbra estimate (nearest miss over distance): steadier than the two-sample one
  // round the thin cable, where that one draws hairlines.
  float res = 1.0;
  float t = 0.8;
  for (int i = 0; i < 140; i++) {
    float h = mapObj(ro + rd * t).x;
    res = min(res, k * h / t);
    if (res < 0.002) return 0.0;
    t += clamp(h, 0.35, 30.0);
    if (t > 1500.0) break;
  }
  res = clamp(res, 0.0, 1.0);
  return res * res * (3.0 - 2.0 * res);
}

float calcAO(vec3 p, vec3 n) {
  float occ = 0.0;
  float sca = 1.0;
  for (int i = 0; i < 5; i++) {
    float hh = 0.8 + 6.0 * float(i);
    float d = mapObj(p + n * hh).x;
    occ += (hh - d) * sca;
    sca *= 0.72;
  }
  return clamp(1.0 - 0.035 * occ, 0.0, 1.0);
}

// ---- the garage ------------------------------------------------------------------------------------
vec3 gKeyDir;
float gKeyAtt;
const vec3 LAMP = vec3(380.0, 1000.0, 1700.0);
const vec3 LAMP_AIM = vec3(0.0, -150.0, 0.0);
void setKey(vec3 p) {
  if (uDark > 0.5) {
    vec3 d = LAMP - p;
    float r = length(d);
    gKeyDir = d / r;
    float c = dot(-gKeyDir, normalize(LAMP_AIM - LAMP));
    float r0 = length(LAMP - LAMP_AIM);
    gKeyAtt = smoothstep(0.72, 0.96, c) * (r0 * r0) / (r * r);
  } else {
    // a soft window up to the left and in front, like a studio light: the shadow falls close behind the unit
    gKeyDir = normalize(vec3(-0.34, 0.6, 0.72));
    gKeyAtt = 1.0;
  }
}
vec3 keyDir() {
  return gKeyDir;
}
vec3 keyCol() {
  return (uDark > 0.5 ? vec3(2.3, 2.08, 1.82) : vec3(2.5, 2.47, 2.4)) * gKeyAtt;
}
const float KEY_COS = 0.982;
vec3 fillDir() {
  return uDark > 0.5 ? normalize(vec3(-0.7, 0.35, 0.6)) : normalize(vec3(0.8, 0.2, 0.56));
}
vec3 fillCol() {
  return uDark > 0.5 ? vec3(0.07, 0.085, 0.12) : vec3(0.5, 0.51, 0.53);
}
/** Light arriving from direction d (the room seen in a reflection); rough blurs it. */
vec3 envRad(vec3 d, float rough) {
  float y = d.y;
  vec3 ceilC = uDark > 0.5 ? vec3(0.035, 0.038, 0.05) : vec3(0.93, 0.93, 0.95);
  vec3 wall = uDark > 0.5 ? vec3(0.028, 0.027, 0.028) : vec3(0.48, 0.47, 0.45);
  vec3 flr = uDark > 0.5 ? vec3(0.015, 0.014, 0.013) : vec3(0.2, 0.19, 0.18);
  float sky = smoothstep(0.2 - 0.3 * rough, 0.85 + 0.1 * rough, y);
  float gnd = smoothstep(0.05 + 0.2 * rough, -0.15 - 0.3 * rough, y);
  vec3 c = mix(mix(wall, ceilC, sky), flr, gnd);
  // the window: a soft bright rectangle up to the left
  float kc = dot(d, keyDir());
  float w = 0.012 + 0.35 * rough * rough;
  c += keyCol() * smoothstep(KEY_COS - w * 1.2, KEY_COS + 0.004, kc) * (1.0 / (1.0 + 40.0 * rough * rough)) * 8.0;
  c += fillCol() * smoothstep(0.7 - 0.3 * rough, 0.95, dot(d, fillDir())) * 2.0;
  return c;
}
vec3 irradiance(vec3 n, float ao, float sh) {
  vec3 ceilC = uDark > 0.5 ? vec3(0.03, 0.035, 0.048) : vec3(0.76, 0.76, 0.78);
  vec3 grnd = uDark > 0.5 ? vec3(0.015, 0.014, 0.013) : vec3(0.2, 0.19, 0.18);
  float up = 0.5 + 0.5 * n.y;
  vec3 e = (ceilC * up + grnd * (1.0 - up)) * ao;
  e += keyCol() * max((dot(n, keyDir()) + 0.06) / 1.06, 0.0) * sh;
  e += fillCol() * max(dot(n, fillDir()), 0.0) * (0.5 + 0.5 * ao);
  return e;
}
/** GGX highlight from the key light (an area light: roughness widened by its size). */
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

// ---- printing on the face ---------------------------------------------------------------------------
/** TESLA, in the wordmark's bar letters: distance to the ink (negative inside). */
float sdWordmark(vec2 p) {
  const float HW = ${M(V5.w/2)};
  const float HH = ${M(V5.h/2)};
  const float S = ${M(V5.stroke/2)};
  p.y -= ${M(V5.y)};
  float d = 1e5;
  vec2 q;
  // T: a top bar and a stem
  q = p - vec2(${M(V5.x[0])}, 0.0);
  d = min(d, sdBox2(q - vec2(0.0, HH - S), vec2(HW, S)));
  d = min(d, sdBox2(q - vec2(0.0, -S), vec2(S * 0.75, HH - S)));
  // E: three bars
  q = p - vec2(${M(V5.x[1])}, 0.0);
  d = min(d, sdBox2(q - vec2(0.0, HH - S), vec2(HW, S)));
  d = min(d, sdBox2(q, vec2(HW, S)));
  d = min(d, sdBox2(q + vec2(0.0, HH - S), vec2(HW, S)));
  // S: top bar, left drop, middle bar, right drop, bottom bar
  q = p - vec2(${M(V5.x[2])}, 0.0);
  d = min(d, sdBox2(q - vec2(0.0, HH - S), vec2(HW, S)));
  d = min(d, sdBox2(q - vec2(-HW + S, HH * 0.5), vec2(S, HH * 0.5)));
  d = min(d, sdBox2(q, vec2(HW, S)));
  d = min(d, sdBox2(q - vec2(HW - S, -HH * 0.5), vec2(S, HH * 0.5)));
  d = min(d, sdBox2(q + vec2(0.0, HH - S), vec2(HW, S)));
  // L: a stem and a foot
  q = p - vec2(${M(V5.x[3])}, 0.0);
  d = min(d, sdBox2(q - vec2(-HW + S, 0.0), vec2(S, HH)));
  d = min(d, sdBox2(q + vec2(0.0, HH - S), vec2(HW, S)));
  // A: a top bar over an arch (crossbar and two legs)
  q = p - vec2(${M(V5.x[4])}, 0.0);
  d = min(d, sdBox2(q - vec2(0.0, HH - S), vec2(HW, S)));
  d = min(d, sdBox2(q - vec2(0.0, -0.1), vec2(HW, S)));
  d = min(d, sdBox2(q - vec2(-HW + S, -HH * 0.5), vec2(S, HH * 0.5)));
  d = min(d, sdBox2(q - vec2(HW - S, -HH * 0.5), vec2(S, HH * 0.5)));
  return d;
}

struct Mat {
  vec3 alb;
  vec3 f0;
  float rough;
  float metal;
};

vec3 shadeObj(vec3 p, vec3 n, vec3 rd, float m, float pix) {
  setKey(p);
  vec3 v = -rd;
  Mat mt;
  mt.alb = vec3(0.05);
  mt.f0 = vec3(0.04);
  mt.rough = 0.45;
  mt.metal = 0.0;
  float aoK = 1.0;
  float glow = 0.0;
  float ink = 0.0;
  if (m == M_FACE) {
    // glass over the faceplate's colour: a glossy clear coat on the paint, a clearer rim at the edge
    mt.alb = uFace;
    mt.f0 = vec3(0.045);
    mt.rough = 0.1;
    float edge = outline2(p.xy);
    float rim = smoothstep(-3.6, -1.2, edge);
    mt.alb = mix(mt.alb, mix(uFace, vec3(0.78, 0.82, 0.84), 0.55), rim);
    mt.rough = mix(mt.rough, 0.05, rim);
    mt.f0 = mix(mt.f0, vec3(0.07), rim);
    if (n.z > 0.2) {
      float aa = max(0.12, pix * length(p - uEye) * 1.2);
      ink = (1.0 - smoothstep(-aa, aa, sdWordmark(p.xy))) * (1.0 - rim);
      // the light bar's slot: a thin dark line set into the crease
      float slot = sdBox2(p.xy - vec2(${M(O5.x)}, ${M((O5.top+O5.bottom)/2)}), vec2(${M(O5.w/2)}, ${M((O5.top-O5.bottom)/2)})) - 0.4;
      float s = 1.0 - smoothstep(-aa, aa, slot);
      mt.alb = mix(mt.alb, mix(vec3(0.5, 0.51, 0.52), uFace * 0.5, step(0.5, 1.0 - uFace.g)), s);
      mt.rough = mix(mt.rough, 0.35, s);
      aoK *= 1.0 - 0.35 * s;
    }
  } else if (m == M_BODY) {
    // near-black, matte (Tesla's studio photos)
    mt.alb = vec3(0.032, 0.033, 0.035);
    mt.rough = 0.55;
    // a faint grain in the moulding
    mt.alb *= 0.93 + 0.1 * vnoise(p.yz * 0.9 + p.x * 0.3);
  } else if (m == M_HANDLE || m == M_RELIEF) {
    // satin black moulding (Tesla's renders and product photos)
    mt.alb = vec3(0.034, 0.035, 0.037);
    mt.f0 = vec3(0.04);
    mt.rough = 0.5;
    vec3 h = handleAt(p);
    vec2 r = handleHalf(h.x);
    vec2 a = handleRound(h, r);
    float w = a.y;
    // a pixel's footprint on the handle (mm)
    float aa = max(0.06, pix * length(p - uEye) * 1.2);
    if (m == M_HANDLE) {
      // the glossy black panel along the top
      float panel = handlePanel(h.x, w);
      float inP = 1.0 - smoothstep(-aa, aa, panel + 0.3);
      mt.alb = mix(mt.alb, vec3(0.008, 0.008, 0.009), inP);
      mt.rough = mix(mt.rough, 0.09, inP);
      mt.f0 = mix(mt.f0, vec3(0.05), inP);
      // the button near the dock: a pale dot in a dark ring
      float bd = length(vec2(h.x - 9.0, w));
      mt.alb = mix(mt.alb, vec3(0.55, 0.56, 0.57), (1.0 - smoothstep(1.5 - aa, 1.5 + aa, bd)) * inP);
      // TESLA along the panel in pale grey, reading from the nose (at half the faceplate's size)
      float word = sdWordmark(vec2((h.x - 44.0) * 2.0, w * 2.0 + ${M(V5.y)})) * 0.5;
      float ink2 = (1.0 - smoothstep(-aa, aa, word)) * inP;
      mt.alb = mix(mt.alb, vec3(0.42, 0.43, 0.44), ink2);
      mt.rough = mix(mt.rough, 0.4, ink2);
      // a fine groove along each side, low down
      float groove = (1.0 - smoothstep(0.2, 0.2 + aa, abs(abs(a.x) - 1.95) * r.x)) * step(6.0, h.x) * (1.0 - step(${M(M1.body-10)}, h.x));
      mt.alb *= 1.0 - 0.6 * groove;
      aoK *= 1.0 - 0.5 * groove;
      // fine ribs under the grip near the dock, fading out where a pixel spans them
      float under = smoothstep(2.3, 2.5, abs(a.x)) * (1.0 - smoothstep(50.0, 56.0, h.x)) * step(1.0, h.x);
      float rib = 0.5 + 0.5 * cos(h.x * 5.24);
      float fine = 1.0 - smoothstep(0.25, 0.6, aa);
      mt.alb *= 1.0 - under * (0.08 + fine * 0.3 * rib);
      aoK *= 1.0 - under * fine * 0.25 * rib;
    } else {
      // the boot: the same black, a little glossier
      mt.alb = vec3(0.024, 0.025, 0.027);
      mt.rough = 0.36;
    }
    // the seam where the shoulder meets the boot
    float cs = 1.0 - smoothstep(0.2, 0.5 + aa, abs(h.x - ${M(M1.body+M1.shoulder)}));
    mt.alb *= 1.0 - 0.5 * cs;
    aoK *= 1.0 - 0.5 * cs;
  } else if (m == M_BUTTON) {
    // the adapter's release button: dark grey, a little glossier than the adapter round it
    mt.alb = vec3(0.085, 0.087, 0.09);
    mt.rough = 0.3;
  } else if (m == M_ADAPTER) {
    mt.alb = vec3(0.075, 0.077, 0.08);
    mt.rough = 0.42;
    if (n.x > 0.6) {
      // its face, set into the dock: the hairline between it and the dock
      float gap = -dockEgg(p.zy, 0.0);
      mt.alb *= smoothstep(0.6, 2.6, gap);
      aoK *= 0.75;
      if (uPlugged > 0.5) {
        // the NACS socket the Tesla handle plugs into (Tesla's photo): a wide opening filling most of
        // the lower half of the face, its top nearly straight and its bottom round, the two power
        // pins' small bright rings in its top corners, a dark divider between them and a small
        // signal pin in the middle
        vec2 s = vec2(p.z - ${M(rr.z)}, p.y - ${M(rr.y)});
        float hw = mix(16.5, 21.0, smoothstep(-22.0, 10.0, s.y));
        float hole = sdBox2(vec2(s.x * 21.0 / hw, s.y), vec2(21.0 - 13.0, 21.0 - 13.0)) - 13.0;
        hole = max(hole, s.y - 17.0);
        float inside = 1.0 - smoothstep(-0.5, 0.5, hole);
        mt.alb = mix(mt.alb, vec3(0.006), inside);
        // its edge, rounded over, catches a little light
        mt.alb += vec3(0.035) * (1.0 - smoothstep(0.0, 1.4, abs(hole + 0.6)));
        aoK *= 1.0 - 0.5 * inside;
        float fin = min(sdSeg(vec3(s, 0.0), vec3(0.0, 4.0, 0.0), vec3(0.0, 17.0, 0.0)), min(sdSeg(vec3(s, 0.0), vec3(0.0, 4.0, 0.0), vec3(-9.0, -5.0, 0.0)), sdSeg(vec3(s, 0.0), vec3(0.0, 4.0, 0.0), vec3(9.0, -5.0, 0.0)))) - 1.3;
        mt.alb = mix(mt.alb, vec3(0.025), (1.0 - smoothstep(-0.3, 0.3, fin)) * inside);
        float pins = min(abs(length(s - vec2(-12.0, 11.5)) - 2.2), abs(length(s - vec2(12.0, 11.5)) - 2.2));
        pins = min(pins, length(s - vec2(0.0, 0.5)) - 0.6);
        float ring = 1.0 - smoothstep(0.35, 0.7, pins);
        mt.alb = mix(mt.alb, vec3(0.55, 0.52, 0.45), ring);
        mt.rough = mix(mt.rough, 0.25, ring);
        mt.f0 = mix(mt.f0, vec3(0.5, 0.47, 0.4), ring);
      }
    }
  } else if (m == M_CABLE) {
    mt.alb = vec3(0.034, 0.035, 0.037);
    mt.rough = 0.46;
  }

  float ao = calcAO(p, n) * aoK;
  vec3 l = keyDir();
  float sh = dot(n, l) > -0.1 && gKeyAtt > 0.001 ? softShadow(p + n * 0.5, l, uDark > 0.5 ? 14.0 : 9.0) : 0.0;
  vec3 r = reflect(rd, n);
  float nv = max(dot(n, v), 1e-3);
  // Fresnel, grazing reflections held down on rough surfaces (a matte edge doesn't turn into a mirror)
  vec3 F = mt.f0 + (max(vec3(1.0 - mt.rough), mt.f0) - mt.f0) * pow(clamp(1.0 - nv, 0.0, 1.0), 5.0);
  vec3 E = irradiance(n, ao, sh);
  float metal = m == M_FACE ? uFaceMetal : 0.0;
  // a metallic paint sends less light back diffusely: its flakes mirror it instead, tinted by the paint
  vec3 col = mt.alb * (1.0 - 0.45 * metal) / 3.14159 * E * (1.0 - F);
  // reflections of the room, dimmed where nearby parts hide it
  col += F * envRad(r, mt.rough) * clamp(ao * 1.2, 0.0, 1.0) * (0.35 + 0.65 * (1.0 - mt.rough));
  col += keySpec(n, v, mt.rough, mt.f0) * keyCol() * max(dot(n, l), 0.0) * sh;
  if (metal > 0.0) {
    vec3 flake = uFace * 1.3 * metal;
    col += keySpec(n, v, 0.45, flake) * keyCol() * max(dot(n, l), 0.0) * sh;
    col += flake * envRad(r, 0.6) * 0.22 * clamp(ao * 1.2, 0.0, 1.0);
    // single flakes catching the key light
    float spark = step(0.985, hash13(floor(p * 2.4)));
    col += spark * metal * 0.4 * keyCol() * uFace * 6.0 * pow(max(dot(reflect(-l, n), v), 0.0), 24.0) * sh;
  }
  if (ink > 0.0) {
    // the TESLA wordmark: on the white glass, printed in mid grey under the glass (as in Tesla's
    // renders); on the darker paints, satin silver mirroring the room
    vec3 F0i = vec3(0.42, 0.43, 0.45);
    vec3 Fi = F0i + (1.0 - F0i) * pow(clamp(1.0 - nv, 0.0, 1.0), 5.0);
    vec3 silver = Fi * envRad(r, 0.36) * clamp(ao * 1.15, 0.0, 1.0);
    silver += keySpec(n, v, 0.36, F0i) * keyCol() * max(dot(n, l), 0.0) * sh;
    vec3 printed = col - (mt.alb - vec3(0.15, 0.152, 0.156)) / 3.14159 * E * (1.0 - F);
    float light = smoothstep(0.25, 0.6, dot(uFace, vec3(0.2126, 0.7152, 0.0722)));
    col = mix(col, mix(silver, printed, light), ink);
  }
  return col;
}

vec3 wallAlbedo(vec2 xy) {
  float m = fbm2(xy * 0.0025);
  float orange = vnoise(xy * 0.35) * 0.6 + vnoise(xy * 1.1) * 0.4;
  vec3 base = uDark > 0.5 ? vec3(0.2, 0.2, 0.205) : vec3(0.7, 0.69, 0.665);
  return base * (0.94 + 0.07 * m + 0.025 * orange);
}
vec3 floorAlbedo(vec2 xz) {
  float m1 = fbm2(xz * 0.004);
  float speck = vnoise(xz * 0.9);
  vec3 base = uDark > 0.5 ? vec3(0.15, 0.145, 0.14) : vec3(0.36, 0.35, 0.335);
  return base * (0.86 + 0.2 * m1 + 0.05 * speck);
}

vec3 shadeBackdrop(vec3 ro, vec3 rd) {
  float tF = rd.y < 0.0 ? (${M(ar)} - ro.y) / rd.y : 1e9;
  float tW = rd.z < 0.0 ? (${M(or)} - ro.z) / rd.z : 1e9;
  if (tF > 1e8 && tW > 1e8) return envRad(rd, 0.3);
  float t = min(tF, tW);
  vec3 p = ro + rd * t;
  vec3 n;
  vec3 alb;
  bool isFloor = tF < tW;
  if (isFloor) {
    n = vec3(0.0, 1.0, 0.0);
    alb = floorAlbedo(p.xz);
  } else {
    n = vec3(0.0, 0.0, 1.0);
    alb = wallAlbedo(p.xy);
  }
  setKey(p);
  float corner = isFloor ? p.z - ${M(or)} : p.y - ${M(ar)};
  float cao = 0.6 + 0.4 * smoothstep(0.0, 160.0, corner);
  float ao = calcAO(p, n) * cao;
  vec3 l = keyDir();
  float sh = gKeyAtt > 0.001 ? softShadow(p + n * 0.5, l, uDark > 0.5 ? 7.0 : 4.5) : 0.0;
  vec3 col = alb / 3.14159 * irradiance(n, ao, sh);
  if (isFloor) {
    float nv = max(-rd.y, 1e-3);
    float Fs = 0.03 + 0.97 * pow(clamp(1.0 - nv, 0.0, 1.0), 5.0);
    col += Fs * 0.35 * envRad(reflect(rd, n), 0.6) * ao;
  }
  return col;
}

vec3 tonemap(vec3 x) {
  x *= uDark > 0.5 ? 1.2 : 1.32;
  vec3 c = (x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14);
  return pow(clamp(c, 0.0, 1.0), vec3(1.0 / 2.2));
}

void main() {
  vec3 ro;
  vec3 rd;
  float pix;
  rayFor(gl_FragCoord.xy, ro, rd, pix);
  if (uLayer < 0.5) {
    gl_FragColor = vec4(tonemap(shadeBackdrop(ro, rd)), 1.0);
    return;
  }
  vec2 h = march(ro, rd, 1.0, 6000.0, pix);
  if (h.y <= 0.0) {
    gl_FragColor = vec4(0.0);
    return;
  }
  vec3 p = ro + rd * h.x;
  vec3 n = calcNormal(p, max(0.02, pix * h.x * 0.5));
  vec3 c = tonemap(shadeObj(p, n, rd, h.y, pix));
  // trace layer: tinted, for laying over the reference photos
  if (uLayer > 1.5) c = mix(c, vec3(1.0, 0.45, 0.35), 0.35);
  gl_FragColor = vec4(c, 1.0);
}
`,sr=new T5("tesla",YM,["uDark","uLayer","uPlugged","uBare","uFace","uFaceMetal"]),i8=()=>sr.available(),an=C=>sr.onRestore(C);function Lr(C,i,e,t,r,o,a,H=!0){return sr.draw(C,(n,V)=>{n.uniform1f(V.uDark,i.dark?1:0),n.uniform1f(V.uLayer,e==="backdrop"?0:e==="objects"?1:2),n.uniform1f(V.uPlugged,i.plugged?1:0),n.uniform1f(V.uBare,i.bare?1:0);let s=tr[i.faceplate??"white"];n.uniform3fv(V.uFace,s.rgb),n.uniform1f(V.uFaceMetal,s.metal)},t,r,o,a,H)}var lr=C=>C.getContext("2d"),C8=class{constructor(i){this.root=i;this.keys={back:"",obj:""};this.slow=!1}reset(){this.keys={back:"",obj:""}}canvases(){let i=this.root.querySelector("canvas.wc-back"),e=this.root.querySelector("canvas.wc-obj");return i&&e?[i,e]:void 0}density(i){let e=i.clientWidth;if(!e)return 0;let t=typeof window<"u"?Math.min(2.5,window.devicePixelRatio||1):1;return Math.max(.5,Math.min(3,e*t/b2[0]))}crossFade(i,e){let t=this.root.querySelector("canvas.wc-prev"),r=t&&lr(t);!t||!r||(t.width=e.width,t.height=e.height,r.drawImage(i,0,0),r.drawImage(e,0,0),t.style.transition="none",t.style.opacity="1",t.offsetWidth,t.style.transition="opacity 0.7s ease",t.style.opacity="0")}paint(i,e,t=!1){if(!i8())return!1;let r=this.canvases();if(!r)return!0;let[o,a]=r,H=this.density(a);if(!H)return!0;let n=Math.round(b2[0]*H),V=Math.round(b2[1]*H);(a.width!==n||a.height!==V)&&(a.width=o.width=n,a.height=o.height=V,this.reset());let s=e==="final",L=i.plugged?1:0;t&&this.pose!==void 0&&L!==this.pose&&this.keys.obj&&this.crossFade(o,a),this.pose=L;let l=`${n}|${i.dark}|${L}|${e}`;if(l!==this.keys.back){let p=lr(o);if(!p)return!0;let c=H*(s?.6:.4);Lr(M9,i,"backdrop",{x:0,y:0,w:b2[0],h:b2[1]},c,p,{x:0,y:0,w:n,h:V}),this.keys.back=l}let d=`${n}|${i.dark}|${L}|${i.faceplate??"white"}|${e}`;if(d!==this.keys.obj){let p=lr(a);if(!p)return!0;let c=s&&!this.slow?Math.min(2,Math.sqrt(24e5/(n*V))):Math.min(1,1.6/H),m=performance.now();Lr(M9,i,"objects",{x:0,y:0,w:b2[0],h:b2[1]},H*c,p,{x:0,y:0,w:n,h:V}),s&&performance.now()-m>400&&(this.slow=!0),this.keys.obj=d}return!0}};var XM="1734412-52-F",JM=(C="tesla_wall_connector")=>({status:`sensor.${C}_status`,connected:`binary_sensor.${C}_vehicle_connected`,contactor:`binary_sensor.${C}_contactor_closed`,power:`sensor.${C}_total_power`,session:`sensor.${C}_session_energy`,lifetime:`sensor.${C}_energy`,current:`sensor.${C}_vehicle_current`,gridV:`sensor.${C}_grid_voltage`,gridHz:`sensor.${C}_grid_frequency`,handleT:`sensor.${C}_handle_temperature`,pcbT:`sensor.${C}_pcb_temperature`,mcuT:`sensor.${C}_mcu_temperature`,ia:`sensor.${C}_phase_a_current`,ib:`sensor.${C}_phase_b_current`,ic:`sensor.${C}_phase_c_current`,va:`sensor.${C}_phase_a_voltage`,vb:`sensor.${C}_phase_b_voltage`,vc:`sensor.${C}_phase_c_voltage`,rssi:`sensor.${C}_wifi_rssi`}),ed=["booting","not_connected","connected","ready","negotiating","error","charging_finished","waiting_car","charging_reduced","charging"];function Hn(C={}){let i=JM(),e=x=>`Tesla Wall Connector ${x}`,t={entity_category:"diagnostic"},r={state_class:"measurement"},o=(x,A,h,y,_,w=!0)=>({entity_id:x,state:y,attributes:{friendly_name:e(h),..._},reg:{translation_key:A,...w?t:{}}}),a={device_class:"temperature",unit_of_measurement:"\xB0F",...r},H={device_class:"current",unit_of_measurement:"A",...r},n={device_class:"voltage",unit_of_measurement:"V",...r},V=[o(i.status,"status","Status","not_connected",{device_class:"enum",options:ed},!1),{entity_id:i.connected,state:"off",attributes:{friendly_name:e("Vehicle connected"),device_class:"plug"},reg:{translation_key:"vehicle_connected",...t}},{entity_id:i.contactor,state:"off",attributes:{friendly_name:e("Contactor closed"),device_class:"battery_charging"},reg:{translation_key:"contactor_closed",...t}},o(i.power,"total_power_w","Total power","0.0",{device_class:"power",unit_of_measurement:"kW",...r},!1),o(i.session,"session_energy_wh","Session energy","18.62",{device_class:"energy",unit_of_measurement:"kWh",state_class:"total_increasing"},!1),o(i.lifetime,"energy_kwh","Lifetime energy","6417.85",{device_class:"energy",unit_of_measurement:"kWh",state_class:"total_increasing"},!1),o(i.current,"vehicle_current_a","Vehicle current","0.0",H),o(i.gridV,"grid_v","Grid voltage","242.1",n),o(i.gridHz,"grid_hz","Grid frequency","59.996",{device_class:"frequency",unit_of_measurement:"Hz",...r}),o(i.handleT,"handle_temp_c","Handle temperature","64.9",a),o(i.pcbT,"pcba_temp_c","PCB temperature","78.3",a),o(i.mcuT,"mcu_temp_c","MCU temperature","86.5",a),o(i.ia,"current_a_a","Phase A current","0.0",H),o(i.ib,"current_b_a","Phase B current","0.0",H),o(i.ic,"current_c_a","Phase C current","0.0",H),o(i.va,"voltage_a_v","Phase A voltage","121.2",n),o(i.vb,"voltage_b_v","Phase B voltage","120.9",n),o(i.vc,"voltage_c_v","Phase C voltage","0.0",n),o(i.rssi,"wifi_rssi","Wi-Fi RSSI","-58",{device_class:"signal_strength",unit_of_measurement:"dBm",...r})],s=[{dur:26,status:"not_connected",plugged:!1,amps:0},{dur:3,status:"connected",plugged:!0,amps:0},{dur:3,status:"negotiating",plugged:!0,amps:0},{dur:40,status:"charging",plugged:!0,amps:48},{dur:14,status:"charging_reduced",plugged:!0,amps:24},{dur:22,status:"charging_finished",plugged:!0,amps:0}],L=0,l=s[0].dur,d=0,p=18.62,c=6417.85,m=64.9,f=78.3,u=(x,A)=>{x.set(i.status,A.status),x.set(i.connected,A.plugged?"on":"off"),A.status==="connected"&&(p=0,x.set(i.session,"0.00"))};return{platform:"tesla_wall_connector",device:i1("demo_tesla_wall_connector","Tesla","Wall Connector","Tesla Wall Connector",{model_id:C.partNumber??XM,serial_number:"PGT23000000001",sw_version:"26.34.0",area_id:"garage"}),entities:V,tick(x,A){if(!C.simulate)return;l-=A,l<=0&&(L=(L+1)%s.length,l=s[L].dur,u(x,s[L]));let h=s[L];d+=Math.max(-8*A,Math.min(8*A,h.amps-d)),h.amps===0&&d<.4&&(d=0);let y=d>.05;x.set(i.contactor,y?"on":"off");let _=241.6+Math.sin(x.time/7)*.6-d*.035,w=_*d/1e3;x.set(i.current,d.toFixed(1)),x.set(i.ia,d.toFixed(1)),x.set(i.ib,d.toFixed(1)),x.set(i.gridV,_.toFixed(1)),x.set(i.va,(_/2+.2).toFixed(1)),x.set(i.vb,(_/2-.2).toFixed(1)),x.set(i.power,w.toFixed(2));let Z=w*A*60/3600;p+=Z,c+=Z,y&&(x.set(i.session,p.toFixed(2)),x.set(i.lifetime,c.toFixed(2)));let $=64.9+(d/48)**2*41;m+=($-m)*Math.min(1,A/18);let T=78.3+(d/48)**2*30;f+=(T-f)*Math.min(1,A/25),x.set(i.handleT,m.toFixed(1)),x.set(i.pcbT,f.toFixed(1)),x.set(i.mcuT,(f+8.2).toFixed(1))}}}var td={booting:"booting",not_connected:"idle",connected:"connecting",ready:"plugged",negotiating:"connecting",error:"fault",charging_finished:"complete",waiting_car:"waiting",charging_reduced:"reduced",charging:"charging"},rd={booting:"Booting",charging:"Charging",charging_finished:"Charging finished",charging_reduced:"Charging (reduced)",connected:"Vehicle connected",error:"Error",negotiating:"Negotiating connection",not_connected:"Vehicle not connected",ready:"Ready to charge",waiting_car:"Waiting for car"},nn=["tesla_wall_connector"],o8=["handle_temp","pcb_temp","mcu_temp"],I0={handle_temp:{hot:78,clear:58,name:"handle"},pcb_temp:{hot:100,clear:80,name:"PCB"},mcu_temp:{hot:85,clear:65,name:"MCU"}};function id(C){return C>=-60?{word:"strong",icon:gC,weak:!1}:C>=-70?{word:"good",icon:xC,weak:!1}:C>=-80?{word:"fair",icon:vC,weak:!1}:{word:"weak",icon:fC,weak:!0}}var Vn=C=>C.charAt(0).toUpperCase()+C.slice(1);function sn(C){return/tesla/.test(C.manufacturer)||/wall connector/.test(`${C.model} ${C.name}`)||/^\d{7}-\d{2}-[a-z0-9]$/.test(C.modelId||C.model)}var c9=class extends v1{constructor(){super(...arguments);this.primaryRole="status";this.viewBox=b2;this.defaultName="Tesla Universal Wall Connector";this.roleSpecs={status:{domains:["sensor"],keys:["status"],deviceClasses:["enum"],patterns:[/_status$/],filter:e=>!/code/.test(e.objectId)},connected:{domains:["binary_sensor"],keys:["vehicle_connected"],deviceClasses:["plug"],patterns:[/vehicle_connected$/]},contactor:{domains:["binary_sensor"],keys:["contactor_closed"],deviceClasses:["battery_charging"],patterns:[/contactor_closed$/]},power:{domains:["sensor"],keys:["total_power_w"],deviceClasses:["power"],units:["W","kW"],patterns:[/total_power$/,/_power$/]},session:{domains:["sensor"],keys:["session_energy_wh"],deviceClasses:["energy"],patterns:[/session_energy$/]},lifetime:{domains:["sensor"],keys:["energy_kwh"],deviceClasses:["energy"],patterns:[/_energy$/,/lifetime_energy$/],filter:e=>!/session/.test(e.objectId)},current:{domains:["sensor"],keys:["vehicle_current_a"],deviceClasses:["current"],units:["A"],patterns:[/vehicle_current$/]},grid_v:{domains:["sensor"],keys:["grid_v"],deviceClasses:["voltage"],units:["V"],patterns:[/grid_voltage$/]},grid_hz:{domains:["sensor"],keys:["grid_hz"],deviceClasses:["frequency"],patterns:[/grid_frequency$/]},handle_temp:{domains:["sensor"],keys:["handle_temp_c"],deviceClasses:["temperature"],patterns:[/handle_temperature$/]},pcb_temp:{domains:["sensor"],keys:["pcba_temp_c"],deviceClasses:["temperature"],patterns:[/pcb_temperature$/]},mcu_temp:{domains:["sensor"],keys:["mcu_temp_c"],deviceClasses:["temperature"],patterns:[/mcu_temperature$/]},rssi:{domains:["sensor"],keys:["wifi_rssi"],deviceClasses:["signal_strength"],patterns:[/wifi_rssi$/]}}}static getConfigElement(){return document.createElement("tesla-wall-connector-card-editor")}static getStubConfig(e){return P1(e,nn,sn)}getCardSize(){return 7}demoFixture(){return Hn({simulate:!0})}hasPower(){return!1}isOn(){let e=this.mode();return e==="charging"||e==="reduced"}defaultDevice(e){return X1(e,nn,sn)[0]}disconnectedCallback(){super.disconnectedCallback(),this.unRestore?.(),this.unRestore=void 0,this.ro?.disconnect(),this.ro=void 0,this.stage=void 0}mode(){let e=this.ent("status");if(!e||e.state==="unavailable")return"offline";let t=td[e.state];return t||(this.st("contactor")==="on"?"charging":this.st("connected")==="on"?"plugged":"idle")}plugged(){return this.st("connected")==="on"?!0:this.st("connected")==="off"?!1:["connecting","plugged","waiting","charging","reduced","complete"].includes(this.mode())}kw(){let e=this.num("power");if(e!==void 0)return this.ent("power")?.attributes.unit_of_measurement==="W"?e/1e3:e}kwh(e){let t=this.num(e);if(t===void 0)return;let r=this.ent(e)?.attributes.unit_of_measurement;return r==="Wh"?t/1e3:r==="MWh"?t*1e3:t}tempUnit(e){return this.ent(e)?.attributes.unit_of_measurement??"\xB0C"}toC(e,t){return/F/.test(t)?(e-32)*5/9:t==="K"?e-273.15:e}fromC(e,t){return/F/.test(t)?e*9/5+32:t==="K"?e+273.15:e}readings(){let e=[];for(let t of o8){let r=this.num(t);if(r===void 0)continue;let o=this.toC(r,this.tempUnit(t)),{hot:a,clear:H}=I0[t];e.push({role:t,heat:o>=a?"hot":o>=H?"warm":"cool",margin:a-o})}return e.sort((t,r)=>t.margin-r.margin)}tempText(e){return`${this.fmt(this.num(e),0)} ${this.tempUnit(e)}`}clearText(e){let t=this.tempUnit(e);return`${this.fmt(this.fromC(I0[e].clear,t),0)} ${t}`}light(){switch(this.mode()){case"offline":return"off";case"booting":return"startup";case"idle":return"standby";case"connecting":return"connecting";case"charging":case"reduced":return"charging";case"fault":return"fault";default:return"waiting"}}statusText(){let e=this.ent("status");if(!e)return"Not found";let t=this.mode();if(t==="offline")return"Offline";let r=this.h?.formatEntityState?.(e),o=r&&r!==e.state?r:rd[e.state]??e.state;if(t==="charging"||t==="reduced"){let a=this.kw();return a!==void 0?`${o} \xB7 ${this.fmt(a,1)} kW`:o}return o}alerts(){let e=[];switch(this.mode()){case"offline":e.push({icon:f5,tone:"warn",text:"Home Assistant can't reach the Wall Connector over Wi-Fi. It still charges on its own."});break;case"fault":{let t="Fault: charging has stopped. The light bar on the unit says why: solid red is an internal fault (turn the breaker off for 5 s); red blinks count the fault: 1 ground fault, 2 poor ground, 3 too hot, 6 overvoltage, 7 car overcurrent.",r=this.readings()[0];if(r&&r.heat!=="cool"){let{name:o}=I0[r.role];t+=r.heat==="hot"?` The ${o} is at ${this.tempText(r.role)}, so it's most likely 3 blinks, too hot. It starts again once the ${o} is below ${this.clearText(r.role)}.`:` The ${o} is still warm (${this.tempText(r.role)}), so it may be 3 blinks, too hot. If so, it starts again once the ${o} is below ${this.clearText(r.role)}.`}e.push({icon:b1,tone:"error",text:t});break}case"reduced":{let t=this.readings(),r=t[0],o;if(!r)o="Charging at reduced current: the Wall Connector is holding the current down, for example because it or the handle is hot, or it is sharing the circuit with another Wall Connector.";else if(r.heat==="hot"){let{name:H}=I0[r.role];o=`Charging at reduced current because it's hot: the ${H} is at ${this.tempText(r.role)}. It holds the current down until the ${H} is below ${this.clearText(r.role)}, then goes back to full.`}else if(r.heat==="warm"){let{name:H}=I0[r.role];o=`Charging at reduced current, probably from heat: the ${H} is at ${this.tempText(r.role)}. After cutting back for heat, it waits for the ${H} to cool below ${this.clearText(r.role)}.`}else o=`Charging at reduced current, but not from heat (${o8.filter(n=>t.some(V=>V.role===n)).map(n=>`${I0[n].name} ${this.tempText(n)}`).join(", ")}). It is more likely sharing the circuit with another Wall Connector.`;let a=r?.heat==="hot";e.push({icon:a?b1:J1,tone:a?"warn":"info",text:o});break}case"waiting":e.push({icon:J1,tone:"info",text:"Plugged in, but the car isn't asking for power, for example while it waits for a scheduled charge."});break;case"booting":e.push({icon:J1,tone:"info",text:"Starting up: every LED lights for a few seconds, then the green ones show the size of its breaker."});break}return e}stats(){let e=[],t=this.kw(),r=this.num("current");if(this.ent("power")&&e.push({key:"power",label:"Power",icon:t3,value:this.fmt(t,t!==void 0&&t<10?2:1),unit:"kW",sub:r!==void 0?`${this.fmt(r,0)} A`:void 0,entity:this.eid("power")}),this.ent("session")&&e.push({key:"session",label:"Session",icon:K5,value:this.fmt(this.kwh("session"),1),unit:"kWh",sub:this.plugged()?"since plugged in":"last session",entity:this.eid("session")}),this.ent("lifetime")){let H=this.kwh("lifetime"),n=H!==void 0&&H>=1e4;e.push({key:"lifetime",label:"Lifetime",icon:Ei,value:this.fmt(n?H/1e3:H,n?1:0),unit:n?"MWh":"kWh",entity:this.eid("lifetime")})}let o=this.readings()[0],a=o&&o.heat!=="cool"?o.role:o8.find(H=>this.ent(H));if(a){let H=o8.filter(n=>n!==a&&this.num(n)!==void 0);e.push({key:"temperature",label:Vn(I0[a].name),icon:f2,value:this.fmt(this.num(a),0),unit:this.tempUnit(a),sub:H.length?H.map(n=>`${Vn(I0[n].name)} ${this.fmt(this.num(n),0)}\xB0`).join(" \xB7 "):void 0,tone:o?.role===a?o.heat==="hot"?"error":o.heat==="warm"?"warn":void 0:void 0,entity:this.eid(a)})}if(this.ent("grid_v")||this.ent("grid_hz")){let H=this.num("grid_v"),n=this.num("grid_hz"),V=H!==void 0||n===void 0?!!this.ent("grid_v"):!1;e.push({key:"grid",label:"Grid",icon:c7,value:V?this.fmt(H,0):this.fmt(n,2),unit:V?"V":"Hz",sub:V&&n!==void 0?`${this.fmt(n,2)} Hz`:void 0,entity:this.eid(V?"grid_v":"grid_hz")})}if(this.ent("rssi")){let H=this.num("rssi"),n=H!==void 0?id(H):void 0;e.push({key:"wifi",label:"Wi-Fi",icon:n?.icon??f5,value:this.fmt(H,0),unit:this.ent("rssi")?.attributes.unit_of_measurement??"dBm",sub:n?.word,tone:n?.weak?"warn":void 0,entity:this.eid("rssi")})}return e}view(){return{light:this.light(),dark:this.dark}}renderStage(){return rn(this.view(),this.uid,i8())}renderOverlay(){if(!this.ent("status"))return b;let e=this.mode(),t=this.kw(),r=this.num("current"),o=this.kwh("session"),a=(L,l)=>L!==void 0?`${this.fmt(L,1)} kWh ${l}`:void 0,H,n="",V=this.statusText(),s;switch(e){case"charging":case"reduced":H=v`${this.fmt(t,1)}<span class="u">kW</span>`,V=e==="reduced"?"Charging \xB7 reduced":"Charging",s=[r!==void 0?`${this.fmt(r,0)} A`:"",o!==void 0?`${this.fmt(o,1)} kWh`:""].filter(Boolean).join(" \xB7 ")||void 0;break;case"complete":H="Charged",s=a(o,"added");break;case"plugged":case"waiting":case"connecting":H="Plugged in";break;case"fault":H="Fault",n="fault";break;case"booting":H="Starting";break;case"offline":H="Offline",n="dim",V="No reports";break;default:H="Standby",s=o!==void 0?`Last ${this.fmt(o,1)} kWh`:void 0}return v`<div class="hero left">
      <div class="big ${n}">${H}</div>
      <div class="cap">${V}</div>
      ${s?v`<div class="cap2">${s}</div>`:b}
    </div>`}paint(e){this.stage?.paint({plugged:this.plugged(),dark:this.dark,faceplate:en(this._config?.faceplate)},e,this.animationsEnabled)}updated(e){if(super.updated(e),!this.stage){this.stage=new C8(this.renderRoot),this.unRestore=an(()=>{this.stage?.reset(),this.paint("final")});let t=this.renderRoot.querySelector("canvas.wc-obj");t&&typeof ResizeObserver<"u"&&(this.ro=new ResizeObserver(()=>this.paint("final")),this.ro.observe(t))}this.paint("final")}};c9.styles=[_1,k1,U`${R1(Cn)}`,U`
      :host {
        --aa-accent: #3e6ae1;
      }
      .hero .big.charging {
        color: var(--aa-fg);
      }
      .hero .big.fault {
        color: var(--aa-error);
      }
      .hero .big.dim {
        color: var(--aa-fg2);
      }
    `];var V2={x0:-528.5,x1:528.5,side:244},Y={x0:-494,x1:468,halfW:203,top:127,front:{x:468,y:97,r:30},rear:{x:-494,y:108,r:19}},r2={x0:-458,x1:412,zi:207,zo:244,top:132,bot:118,r:3.5},c2={slotTop:118,slotBot:93,memberBot:61,zi:234,zo:244,x0:-458,x1:252,posts:[-244,-32],postHalf:8},X2={x0:-528.5,x1:-458,zi:204,zo:244,top:133,bot:54,r:9},J2={x:-492,y:100,rx:26,ry:23,cr:12,hole:3.2,proud:4},b4={x0:-522,x1:-508,top:89,bot:76,r:4},N2={x0:252,x1:528.5,bot:16,body:66,sideTop:118,wallX:503,wallTop:116},I1={x0:410,x1:528.5,zi:196,zo:247,top:174,bot:58,r:11},a8={x:428,z:236,r:3.2},t2={x0:438,x1:514,z0:205,z1:240,r:3},N0={x:469,y:118,r:15,len:17},y1={x0:214,x1:466,y0:70,y1:122,proud:12,grille:{x0:352,x1:446,y0:84,y1:108,pitch:4.2,r:.95}},L0={x0:254,x1:346,y:96,r:9,proud:5},L5={x0:362,x1:500,y0:24,y1:52,pitch:9,w:3.4},l5={x:-415,z:226,r:30,disc:10,stemR:7.5,top:61},e2={pivot:[324,40],arm:180,armHalf:190,tubeR:10,wheelR:24,wheelW:20,wheelZ:214},$3=[l5.x,0],Mr=15,Ln=C=>Math.atan(Math.max(0,Math.min(25,C))/100);function ln(C,i){let e=Math.cos(i),t=Math.sin(i),r=C[0]-$3[0],o=C[1]-$3[1];return[$3[0]+r*e-o*t,$3[1]+r*t+o*e,C[2]]}function Mn(C){let i=ln([e2.pivot[0],e2.pivot[1],0],C),e=Math.max(-e2.arm,Math.min(e2.arm,e2.wheelR-i[1])),t=Math.asin(e/e2.arm);return{hinge:[i[0],i[1]],wheel:[i[0]+e2.arm*Math.cos(t),i[1]+e2.arm*Math.sin(t)]}}var y2=[600,400],R5=T1({target:[8,60,0],azimuth:0,elevation:56,distance:1/0,scale:.488,at:[303,255]}),p9=(C,i,e)=>W1(C,ln(i,e));function dr(C,i,e,t,r){let o=p9(C,i,r),a=p9(C,[i[0]+e[0],i[1]+e[1],i[2]+e[2]],r),H=p9(C,[i[0]+t[0],i[1]+t[1],i[2]+t[2]],r);return{o:[o[0],o[1]],u:[a[0]-o[0],a[1]-o[1]],v:[H[0]-o[0],H[1]-o[1]]}}var dn=(C,i)=>dr(C,[0,Y.top,0],[1,0,0],[0,0,1],i),cr=(C,i)=>dr(C,[t2.x0,I1.top,t2.z0],[1,0,0],[0,0,1],i),pr=(C,i)=>dr(C,[c2.x0,c2.slotBot,c2.zo+.2],[1,0,0],[0,-1,0],i),e5=2*(Y.x1-Y.x0)+Math.PI*(Y.front.r+Y.rear.r),Of={desk:{w:2e3,h:2e3,cam:T1({target:[0,90,0],azimuth:-49.98,elevation:14.26,distance:1857.5,scale:1.044,at:[1220.4,1647.6],roll:-3.76})}};var pn=["speed","time","distance","calories","steps"],y4=C=>C.toFixed(3),H8=C=>`matrix(${y4(C.u[0])} ${y4(C.u[1])} ${y4(C.v[0])} ${y4(C.v[1])} ${y4(C.o[0])} ${y4(C.o[1])})`,Cd={w:t2.x1-t2.x0,h:t2.z1-t2.z0},m9={w:6.2,h:12.5,x:31,y:9},od=27.5,cn={speed:"#7fc8ff",time:"#b79cff",distance:"#7fffd0",calories:"#ff8fb8",steps:"#ffd27f"};function mn(C,i,e){let t=n=>`${i}-${n}`,r=`0 0 ${y2[0]} ${y2[1]}`,o=C.digits??"",a=yC(o,m9.w,.3),H=m9.x-a/2;return v`<canvas class="vw-back"></canvas>
    <canvas class="vw-obj"></canvas>
    <canvas class="vw-belt"></canvas>
    <svg class="vw-top ${C.dark?"vw-dark":""}" viewBox=${r} preserveAspectRatio="xMidYMid meet" role="img"
      aria-label="VitalWalk Apollo 11 Vibe walking pad">
      <defs>
        <filter id=${t("led")} x="-30%" y="-60%" width="160%" height="220%">
          <feGaussianBlur stdDeviation="0.9" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      ${e?g`<g class="vw-console" transform=${H8(cr(R5,C.tilt))}>
            ${C.digits!==void 0?g`<g class="vw-digits ${C.blink?"blink":""}">
                  ${e0(o,H,m9.y,m9.w,m9.h,{on:"#f4f8ff",off:"rgba(255,255,255,0.045)",weight:.2,slant:.06,glow:t("led")},.3)}
                </g>
                ${Object.keys(cn).map((n,V)=>{let s=n===C.item;return g`<circle cx=${(10+V*9.5).toFixed(1)} cy=${od} r="1.5" fill=${cn[n]} opacity=${s?1:.12}
                    filter=${s?`url(#${t("led")})`:""} />`})}
                <g class="vw-link ${C.link?"on":""}" transform=${`translate(${Cd.w-8} 9)`}>
                  <path d="M-1.6 -2.6 L1.6 0.6 L0 2.2 L0 -2.2 L1.6 -0.6 L-1.6 2.6" fill="none" stroke="#6fb6ff" stroke-width="0.7"
                    stroke-linejoin="round" stroke-linecap="round" />
                </g>`:g``}
          </g>
          <g class="vw-letters" transform=${H8(pr(R5,C.tilt))}>
            <text x="14" y="21.5" font-size="14.5" letter-spacing="0.6" textLength="148" lengthAdjust="spacingAndGlyphs"
              font-family="Futura, 'Century Gothic', 'Avenir Next', 'Segoe UI', Roboto, sans-serif" font-weight="400">Apollo 11 - Vibe</text>
          </g>`:g`<text x=${y2[0]/2} y=${y2[1]/2} text-anchor="middle" font-size="12" fill="currentColor" opacity="0.6">3D view needs WebGL</text>`}
    </svg>`}function un(C,i){C.querySelector(".vw-console")?.setAttribute("transform",H8(cr(R5,i))),C.querySelector(".vw-letters")?.setAttribute("transform",H8(pr(R5,i)))}var hn=`
  .vw-letters text { fill: #d9dbde; opacity: 0.82; }
  .vw-dark .vw-letters text { opacity: 0.7; }
  .vw-digits.blink { animation: vw-blink 1.2s steps(1, end) infinite; }
  .vw-link { opacity: 0.12; }
  .vw-link.on { opacity: 1; }
  @keyframes vw-blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.08; } }
`;var P5=(C,i)=>{let e=C.map((r,o)=>(r+i[o])/2),t=C.map((r,o)=>Math.abs(i[o]-r)/2);return`vec3(${e.map(M).join(", ")}), vec3(${t.map(M).join(", ")})`},ad=()=>`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
${z0}
uniform float uDark;
uniform float uLayer;
uniform vec2 uTilt;   // cos, sin of the deck's tilt
uniform vec2 uHinge;  // the lift bar's hinge (x, y), in the room
uniform vec2 uWheel;  // its wheels' centre (x, y), in the room

#define M_BELT 1.0
#define M_RAIL 2.0
#define M_FRAME 3.0
#define M_ORANGE 4.0
#define M_BLACK 5.0
#define M_CASE 6.0
#define M_CAP 7.0
#define M_STEEL 8.0
#define M_WRENCH 9.0

const vec2 PIVOT = vec2(${M($3[0])}, ${M($3[1])});

// ---- noise -----------------------------------------------------------------------------------------
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 u = fract(p);
  u = u * u * (3.0 - 2.0 * u);
  return mix(mix(hash12(i), hash12(i + vec2(1.0, 0.0)), u.x), mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x), u.y);
}

// ---- distance primitives ---------------------------------------------------------------------------
float sdBox(vec3 p, vec3 b) {
  vec3 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0);
}
/** A box between two corners (given as centre, half-size) with every edge rounded to r. */
float rbox(vec3 p, vec3 c, vec3 h, float r) {
  return sdBox(p - c, h - r) - r;
}
float sdBox2(vec2 p, vec2 b) {
  vec2 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
}
float sdSeg2(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h);
}
float sdSeg(vec3 p, vec3 a, vec3 b) {
  vec3 pa = p - a;
  vec3 ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h);
}
/** Ellipse, approximate distance (exact on the curve). */
float sdEll(vec2 p, vec2 r) {
  float k0 = length(p / r);
  float k1 = length(p / (r * r));
  return k0 * (k0 - 1.0) / max(k1, 1e-5);
}
/** The hull of two circles (the belt round its two rollers), seen from the side: Qu\xEDlez's uneven capsule. */
float sdHull(vec2 p, vec2 pa, float ra, vec2 pb, float rb) {
  p -= pa;
  pb -= pa;
  float h = dot(pb, pb);
  vec2 q = vec2(dot(p, vec2(pb.y, -pb.x)), dot(p, pb)) / h;
  q.x = abs(q.x);
  float b = ra - rb;
  vec2 c = vec2(sqrt(h - b * b), b);
  float k = c.x * q.y - c.y * q.x;
  float m = dot(c, q);
  float n = dot(q, q);
  if (k < 0.0) return sqrt(h * n) - ra;
  if (k > c.x) return sqrt(h * (n + 1.0 - 2.0 * q.y)) - rb;
  return m - ra;
}
/** A 2D profile pushed out along z between z0 and z1, its edges rounded to r. */
float extrude(float d2, float z, float z0, float z1, float r) {
  vec2 w = vec2(d2 + r, abs(z - (z0 + z1) * 0.5) - (z1 - z0) * 0.5 + r);
  return min(max(w.x, w.y), 0.0) + length(max(w, 0.0)) - r;
}
vec2 opU(vec2 a, vec2 b) {
  return a.x < b.x ? a : b;
}

// ---- the deck --------------------------------------------------------------------------------------
/** A point in the room, in the deck's own frame (undoing the tilt about the rear feet). */
vec3 toDeck(vec3 p) {
  vec2 q = p.xy - PIVOT;
  return vec3(PIVOT + vec2(q.x * uTilt.x + q.y * uTilt.y, -q.x * uTilt.y + q.y * uTilt.x), p.z);
}

float sdBelt(vec3 q) {
  float d2 = sdHull(q.xy, vec2(${M(Y.rear.x)}, ${M(Y.rear.y)}), ${M(Y.rear.r)}, vec2(${M(Y.front.x)}, ${M(Y.front.y)}), ${M(Y.front.r)});
  return extrude(d2, q.z, ${M(-Y.halfW)}, ${M(Y.halfW)}, 1.2);
}

/** Everything on one side (z \u2265 0; the other side is its mirror), in deck space with |z|. */
vec2 mapSide(vec3 a) {
  vec2 res = vec2(1e5, 0.0);
  // the foot rail: a flat-topped extrusion, its edges eased; an inner lip down beside the belt
  res = opU(res, vec2(rbox(a, ${P5([r2.x0,r2.bot,r2.zi],[r2.x1,r2.top,r2.zo])}, ${M(r2.r)}), M_RAIL));
  res = opU(res, vec2(rbox(a, ${P5([r2.x0,100,r2.zi-3],[r2.x1,r2.top-2,r2.zi+5])}, 1.5), M_FRAME));
  // the lower member, the posts between it and the rail
  res = opU(res, vec2(rbox(a, ${P5([c2.x0,c2.memberBot,c2.zi],[c2.x1,c2.slotBot,c2.zo])}, 2.0), M_FRAME));
${c2.posts.map(C=>`  res = opU(res, vec2(rbox(a, ${P5([C-c2.postHalf,c2.slotBot-2,c2.zi],[C+c2.postHalf,c2.slotTop+2,c2.zo-1.5])}, 1.5), M_FRAME));`).join(`
`)}
  // the rear corner block and its orange oval
  res = opU(res, vec2(rbox(a, ${P5([X2.x0,X2.bot,X2.zi],[X2.x1,X2.top,X2.zo])}, ${M(X2.r)}), M_FRAME));
  float ov = sdBox2(a.xy - vec2(${M(J2.x)}, ${M(J2.y)}), vec2(${M(J2.rx-J2.cr)}, ${M(J2.ry-J2.cr)})) - ${M(J2.cr)};
  float ovh = length(a.xy - vec2(${M(J2.x)}, ${M(J2.y)})) - ${M(J2.hole)};
  res = opU(res, vec2(max(extrude(ov, a.z, ${M(X2.zo-3)}, ${M(X2.zo+J2.proud)}, 2.2), -ovh), M_ORANGE));
  // the floor stabiliser: a rubber disc and a threaded stem
  vec2 fr = a.xz - vec2(${M(l5.x)}, ${M(l5.z)});
  float disc = extrude(length(fr) - ${M(l5.r)}, a.y, 0.0, ${M(l5.disc)}, 2.5);
  res = opU(res, vec2(disc, M_BLACK));
  float stem = max(length(fr) - ${M(l5.stemR)}, abs(a.y - ${M((l5.disc+l5.top)/2)}) - ${M((l5.top-l5.disc)/2)});
  res = opU(res, vec2(stem, M_STEEL));
  // the motor case's side wall, and the corner cap over it
  res = opU(res, vec2(rbox(a, ${P5([N2.x0,N2.bot,r2.zi],[N2.x1,N2.sideTop,V2.side])}, 6.0), M_CASE));
  res = opU(res, vec2(rbox(a, ${P5([I1.x0,I1.bot,I1.zi],[I1.x1,I1.top,I1.zo])}, ${M(I1.r)}), M_CAP));
  // the knob on the cap's outer face
  float kn = length(a.xy - vec2(${M(N0.x)}, ${M(N0.y)})) - ${M(N0.r)};
  res = opU(res, vec2(extrude(kn, a.z, ${M(I1.zo-2)}, ${M(I1.zo+N0.len)}, 4.5), M_BLACK));
  // the speaker bar, gently domed, and the wrench clipped into it
  float sp = sdSeg2(a.xy, vec2(${M(y1.x0+(y1.y1-y1.y0)/2)}, ${M((y1.y0+y1.y1)/2)}), vec2(${M(y1.x1-(y1.y1-y1.y0)/2)}, ${M((y1.y0+y1.y1)/2)})) - ${M((y1.y1-y1.y0)/2)};
  float dome = 2.0 * clamp(-sp / 14.0, 0.0, 1.0);
  res = opU(res, vec2(extrude(sp, a.z, ${M(V2.side-2)}, ${M(V2.side+y1.proud)} + dome, 3.5), M_ORANGE));
  float wr = sdSeg2(a.xy, vec2(${M(L0.x0+L0.r)}, ${M(L0.y)}), vec2(${M(L0.x1-L0.r)}, ${M(L0.y)})) - ${M(L0.r)};
  res = opU(res, vec2(extrude(wr, a.z, ${M(V2.side+y1.proud)}, ${M(V2.side+y1.proud+2+L0.proud)}, 2.6), M_WRENCH));
  return res;
}

/**
 * The deck, in its own frame. Away from the sides, the distance to the box round them stands in for
 * them once it is over thr (mm): a true lower bound, so marching stays safe. Anything that reads
 * distances rather than hits (occlusion, soft shadows) must sample nearer than thr, or it sees the
 * switch: the floor's occlusion, which looks up to 164 mm, asks for 170.
 */
vec2 mapDeck(vec3 q, float thr) {
  vec3 a = vec3(q.x, q.y, abs(q.z));
  vec2 res = vec2(sdBelt(q), M_BELT);
  // each side only near it: away from the box round everything of a side, that box's distance stands
  // in (a true lower bound, so the soft shadows don't see a wall where there is none)
  float toSide = sdBox(a - vec3(0.0, 90.0, ${M((I1.zi-4+V2.side+N0.len+4)/2)}), vec3(${M(V2.x1+4)}, 90.0, ${M((V2.side+N0.len+4-I1.zi+4)/2)}));
  if (toSide < thr) res = opU(res, mapSide(a));
  else res.x = min(res.x, toSide);
  // the guard over the rear roller, between the rear blocks
  res = opU(res, vec2(rbox(q, ${P5([b4.x0,b4.bot,-X2.zi-2],[b4.x1,b4.top,X2.zi+2])}, ${M(b4.r)}), M_FRAME));
  // the motor case: its body under the front roller and the front wall ahead of it
  res = opU(res, vec2(rbox(q, ${P5([N2.x0,N2.bot,-V2.side],[N2.x1,N2.body,V2.side])}, 8.0), M_CASE));
  res = opU(res, vec2(rbox(q, ${P5([N2.wallX,N2.bot,-I1.zi-4],[N2.x1,N2.wallTop,I1.zi+4])}, 9.0), M_CASE));
  return res;
}

/** The lift bar, in the room: two arms from the hinge to the wheels, the cross tube and the wheels. */
vec2 mapLift(vec3 p) {
  float bb = sdBox(p - vec3((uHinge.x + uWheel.x) * 0.5, (uHinge.y + uWheel.y) * 0.5, 0.0), vec3(abs(uWheel.x - uHinge.x) * 0.5 + 40.0, abs(uWheel.y - uHinge.y) * 0.5 + 40.0, ${M(e2.wheelZ+e2.wheelW+6)}));
  if (bb > 170.0) return vec2(bb, 0.0);
  float az = abs(p.z);
  float arm = sdSeg(vec3(p.xy, az), vec3(uHinge, ${M(e2.armHalf)}), vec3(uWheel, ${M(e2.armHalf)})) - 8.0;
  float tube = max(length(p.xy - uWheel) - ${M(e2.tubeR)}, az - ${M(e2.wheelZ)});
  float wheel = extrude(length(p.xy - uWheel) - ${M(e2.wheelR)}, az, ${M(e2.wheelZ)}, ${M(e2.wheelZ+e2.wheelW)}, 4.0);
  return vec2(min(min(arm, tube), wheel), M_BLACK);
}

vec2 mapObjT(vec3 p, float thr) {
  vec3 q = toDeck(p);
  // Far from the deck, its bounding box's distance stands in; far enough that the floor's occlusion
  // and the soft shadows (which read distances, not just hits) never see the switch.
  float bb = sdBox(q - vec3(0.0, 95.0, 0.0), vec3(${M(V2.x1+8)}, 100.0, ${M(V2.side+N0.len+8)}));
  vec2 res = bb > 170.0 ? vec2(bb, 0.0) : mapDeck(q, thr);
  return opU(res, mapLift(p));
}

/** The scene: what the rays and the parts' own occlusion and shadows see (they look no further than 30 mm). */
vec2 mapObj(vec3 p) {
  return mapObjT(p, 30.0);
}

vec3 calcNormal(vec3 p, float e) {
  const vec2 k = vec2(1.0, -1.0);
  return normalize(k.xyy * mapObj(p + k.xyy * e).x + k.yyx * mapObj(p + k.yyx * e).x + k.yxy * mapObj(p + k.yxy * e).x + k.xxx * mapObj(p + k.xxx * e).x);
}

/** Ray march; returns (t, material), material 0 for a miss. */
vec2 march(vec3 ro, vec3 rd, float tmin, float tmax, float pix) {
  float t = tmin;
  vec2 h = vec2(1e5, 0.0);
  for (int i = 0; i < 180; i++) {
    vec3 p = ro + rd * t;
    h = mapObj(p);
    float eps = max(0.03, pix * t);
    if (abs(h.x) < eps && h.y > 0.0) return vec2(t, h.y);
    t += h.x > 0.0 ? max(h.x * 0.85, eps * 0.5) : h.x * 0.9;
    if (t > tmax) return vec2(-1.0, 0.0);
  }
  return h.x < 3.0 && h.x > -0.5 && h.y > 0.0 ? vec2(t, h.y) : vec2(-1.0, 0.0);
}

float softShadow(vec3 ro, vec3 rd, float k) {
  float res = 1.0;
  float t = 0.6;
  for (int i = 0; i < 96; i++) {
    float h = mapObj(ro + rd * t).x;
    res = min(res, k * h / t);
    if (res < 0.002) return 0.0;
    t += clamp(h, 0.5, 40.0);
    if (t > 900.0) break;
  }
  res = clamp(res, 0.0, 1.0);
  return res * res * (3.0 - 2.0 * res);
}

float calcAO(vec3 p, vec3 n) {
  float occ = 0.0;
  float sca = 1.0;
  for (int i = 0; i < 5; i++) {
    float hh = 0.8 + 7.0 * float(i);
    float d = mapObj(p + n * hh).x;
    occ += (hh - d) * sca;
    sca *= 0.7;
  }
  return clamp(1.0 - 0.03 * occ, 0.0, 1.0);
}

// ---- the studio ------------------------------------------------------------------------------------
// A large soft box up and behind to the left (its shadow falls forward and toward the viewer), a broad
// fill from the front right, a pale ceiling.
const vec3 KEY = vec3(${M(-.42/1)}, 0.84, -0.36);
vec3 keyDir() {
  return normalize(KEY);
}
vec3 keyCol() {
  return vec3(2.45, 2.42, 2.36);
}
const float KEY_COS = 0.955;
vec3 fillDir() {
  return normalize(vec3(0.55, 0.5, 0.67));
}
vec3 fillCol() {
  return vec3(0.42, 0.43, 0.45);
}
/** Light arriving from direction d (the studio seen in a reflection); rough blurs it. */
vec3 envRad(vec3 d, float rough) {
  float y = d.y;
  vec3 ceilC = vec3(0.86, 0.87, 0.9);
  vec3 wall = vec3(0.36, 0.36, 0.37);
  vec3 flr = vec3(0.16, 0.155, 0.15);
  float sky = smoothstep(0.15 - 0.3 * rough, 0.8 + 0.1 * rough, y);
  float gnd = smoothstep(0.05 + 0.2 * rough, -0.15 - 0.3 * rough, y);
  vec3 c = mix(mix(wall, ceilC, sky), flr, gnd);
  // the soft box: a bright rectangle up to the left and behind
  float kc = dot(d, keyDir());
  float w = 0.02 + 0.35 * rough * rough;
  c += keyCol() * smoothstep(KEY_COS - w * 1.2, KEY_COS + 0.006, kc) * (1.0 / (1.0 + 30.0 * rough * rough)) * 5.0;
  c += fillCol() * smoothstep(0.75 - 0.3 * rough, 0.96, dot(d, fillDir())) * 2.0;
  return c;
}
vec3 irradiance(vec3 n, float ao, float sh) {
  vec3 ceilC = vec3(0.74, 0.75, 0.77);
  vec3 grnd = vec3(0.17, 0.165, 0.16);
  float up = 0.5 + 0.5 * n.y;
  vec3 e = (ceilC * up + grnd * (1.0 - up)) * ao;
  e += keyCol() * max((dot(n, keyDir()) + 0.05) / 1.05, 0.0) * sh;
  e += fillCol() * max(dot(n, fillDir()), 0.0) * (0.5 + 0.5 * ao);
  return e;
}
/** GGX highlight from the key light (an area light: roughness widened by its size). */
vec3 keySpec(vec3 n, vec3 v, float rough, vec3 F0) {
  vec3 l = keyDir();
  vec3 hv = normalize(l + v);
  float nl = max(dot(n, l), 0.0);
  float nv = max(dot(n, v), 1e-3);
  float nh = max(dot(n, hv), 0.0);
  float a = max(rough * rough, 0.012) + 0.04;
  float a2 = a * a;
  float dd = nh * nh * (a2 - 1.0) + 1.0;
  float D = a2 / (3.14159 * dd * dd);
  float kk = a * 0.5;
  float G = (nl / (nl * (1.0 - kk) + kk)) * (nv / (nv * (1.0 - kk) + kk));
  vec3 F = F0 + (1.0 - F0) * pow(clamp(1.0 - dot(hv, v), 0.0, 1.0), 5.0);
  return F * (D * G / (4.0 * nv + 1e-3));
}

struct Mat {
  vec3 alb;
  vec3 f0;
  float rough;
  float metal;
};

/** Anti-aliased "inside" for a signed distance d (mm) and a pixel's footprint aa (mm). */
float inside(float d, float aa) {
  return 1.0 - smoothstep(-aa, aa, d);
}

vec3 shadeObj(vec3 p, vec3 n, vec3 rd, float m, float pix) {
  vec3 v = -rd;
  vec3 q = toDeck(p);
  // the normal in the deck's frame (to know which face of a part this is)
  vec3 nq = vec3(n.x * uTilt.x + n.y * uTilt.y, -n.x * uTilt.y + n.y * uTilt.x, n.z);
  float aa = max(0.15, pix * length(p - uEye) * 1.2);
  if (pix <= 0.0) aa = max(0.15, uStep.x / uScale * 0.9);
  Mat mt;
  mt.alb = vec3(0.05);
  mt.f0 = vec3(0.04);
  mt.rough = 0.45;
  mt.metal = 0.0;
  float aoK = 1.0;
  if (m == M_BELT) {
    // black PVC belt, matte with a soft sheen (its grain is painted over it as it runs)
    mt.alb = vec3(0.026, 0.027, 0.029);
    mt.rough = 0.72;
    mt.f0 = vec3(0.026);
  } else if (m == M_RAIL) {
    // anodised aluminium, dark grey and satin, finely brushed along its length
    mt.metal = 1.0;
    float brush = vnoise(vec2(q.x * 0.02, q.z * 2.6)) * 0.6 + vnoise(vec2(q.x * 0.004, q.z * 7.0)) * 0.4;
    mt.f0 = vec3(0.085, 0.088, 0.094) * (0.92 + 0.12 * brush);
    mt.alb = mt.f0;
    mt.rough = 0.36 + 0.06 * brush;
  } else if (m == M_FRAME || m == M_CASE || m == M_CAP) {
    // gunmetal: a satin metallic coat on the frame, moulded plastic on the case and caps
    mt.alb = vec3(0.05, 0.052, 0.056);
    mt.rough = m == M_FRAME ? 0.4 : 0.48;
    mt.f0 = m == M_FRAME ? vec3(0.075) : vec3(0.045);
    mt.alb *= 0.95 + 0.08 * vnoise(q.xz * 0.6 + q.y * 0.3);
    if (m == M_CASE && nq.z > 0.7 && abs(q.z) > ${M(V2.side-3)}) {
      // vents in the case's sides, under the speaker bar
      float vx = mod(q.x - ${M(L5.x0)}, ${M(L5.pitch)}) - ${M(L5.pitch/2)};
      float vent = max(sdBox2(vec2(vx, q.y - ${M((L5.y0+L5.y1)/2)}), vec2(${M(L5.w/2)}, ${M((L5.y1-L5.y0)/2)})) - 1.2, max(${M(L5.x0)} - q.x, q.x - ${M(L5.x1)}));
      float vi = inside(vent, aa);
      mt.alb = mix(mt.alb, vec3(0.006), vi);
      aoK *= 1.0 - 0.6 * vi;
    }
    if (m == M_CAP && nq.y > 0.8) {
      // on top: the round aperture, and on the right cap the display window, flush dark glass
      float ap = length(vec2(q.x - ${M(a8.x)}, abs(q.z) - ${M(a8.z)})) - ${M(a8.r)};
      float ai = inside(ap, aa);
      mt.alb = mix(mt.alb, vec3(0.004), ai);
      aoK *= 1.0 - 0.7 * ai;
      if (q.z > 0.0) {
        float dw = sdBox2(vec2(q.x - ${M((t2.x0+t2.x1)/2)}, q.z - ${M((t2.z0+t2.z1)/2)}), vec2(${M((t2.x1-t2.x0)/2-t2.r)}, ${M((t2.z1-t2.z0)/2-t2.r)})) - ${M(t2.r)};
        float gi = inside(dw, aa);
        mt.alb = mix(mt.alb, vec3(0.006, 0.0062, 0.007), gi);
        mt.rough = mix(mt.rough, 0.07, gi);
        mt.f0 = mix(mt.f0, vec3(0.045), gi);
        // the glass's edge, a hairline of light
        mt.alb += vec3(0.05) * (1.0 - smoothstep(0.0, 0.5 + aa, abs(dw + 0.3)));
      }
    }
  } else if (m == M_ORANGE) {
    // VitalWalk's orange: satin moulded plastic
    mt.alb = vec3(0.86, 0.185, 0.018);
    mt.rough = 0.42;
    if (nq.z > 0.5 && abs(q.z) > ${M(V2.side+2)} && q.x > ${M(y1.x0)}) {
      // the speaker grille: rows of small holes, staggered
      vec2 g = vec2(q.x - ${M(y1.grille.x0)}, q.y - ${M(y1.grille.y0)});
      float row = floor(g.y / ${M(y1.grille.pitch*.866)} + 0.5);
      vec2 c = vec2(g.x + mod(row, 2.0) * ${M(y1.grille.pitch/2)}, g.y);
      vec2 cell = vec2(mod(c.x, ${M(y1.grille.pitch)}) - ${M(y1.grille.pitch/2)}, c.y - row * ${M(y1.grille.pitch*.866)});
      float hole = length(cell) - ${M(y1.grille.r)};
      float field = sdBox2(vec2(q.x - ${M((y1.grille.x0+y1.grille.x1)/2)}, q.y - ${M((y1.grille.y0+y1.grille.y1)/2)}), vec2(${M((y1.grille.x1-y1.grille.x0)/2)}, ${M((y1.grille.y1-y1.grille.y0)/2)}));
      // too fine to resolve: the holes average out to a darker orange
      float fine = smoothstep(0.35, 0.9, aa);
      float hi = mix(inside(hole, aa * 0.8), 0.18, fine) * inside(field, aa);
      mt.alb = mix(mt.alb, vec3(0.012, 0.006, 0.003), hi);
      aoK *= 1.0 - 0.4 * hi;
    }
  } else if (m == M_BLACK) {
    mt.alb = vec3(0.022, 0.022, 0.024);
    mt.rough = 0.38;
  } else if (m == M_WRENCH) {
    // the magnetic wrench: black, a little glossier
    mt.alb = vec3(0.018, 0.018, 0.02);
    mt.rough = 0.28;
  } else if (m == M_STEEL) {
    // the stabiliser's stem: blackened steel
    mt.metal = 1.0;
    mt.f0 = vec3(0.1, 0.1, 0.105);
    mt.alb = mt.f0;
    mt.rough = 0.36;
    // the thread
    mt.f0 *= 0.85 + 0.15 * step(0.5, fract(q.y * 0.55));
  }

  float ao = calcAO(p, n) * aoK;
  vec3 l = keyDir();
  float sh = dot(n, l) > -0.1 ? softShadow(p + n * 0.6, l, 10.0) : 0.0;
  vec3 r = reflect(rd, n);
  float nv = max(dot(n, v), 1e-3);
  vec3 F0 = mt.f0;
  vec3 F = F0 + (max(vec3(1.0 - mt.rough), F0) - F0) * pow(clamp(1.0 - nv, 0.0, 1.0), 5.0);
  vec3 E = irradiance(n, ao, sh);
  vec3 col = mt.metal > 0.5 ? vec3(0.0) : mt.alb / 3.14159 * E * (1.0 - F);
  col += F * envRad(r, mt.rough) * clamp(ao * 1.2, 0.0, 1.0) * (0.3 + 0.7 * (1.0 - mt.rough));
  col += keySpec(n, v, mt.rough, F0) * keyCol() * max(dot(n, l), 0.0) * sh;
  return col;
}

/** The floor: only the pad's shadow and the darkening under it, as alpha. */
float floorShade(vec3 ro, vec3 rd) {
  if (rd.y >= 0.0) return 0.0;
  float t = -ro.y / rd.y;
  vec3 p = ro + rd * t;
  vec3 n = vec3(0.0, 1.0, 0.0);
  float sh = softShadow(p + n * 0.5, keyDir(), 6.0);
  // occlusion from above: what hangs over this point of the floor, near and far
  float occ = 0.0;
  for (int i = 0; i < 6; i++) {
    float hh = 4.0 + 12.0 * float(i) + 4.0 * float(i) * float(i);
    float d = mapObjT(p + n * hh, 170.0).x;
    occ += clamp((hh - d) / hh, 0.0, 1.0) * (1.0 - 0.1 * float(i));
  }
  occ = clamp(occ / 4.2, 0.0, 1.0);
  return clamp(0.5 * (1.0 - sh) + 0.55 * occ, 0.0, 1.0);
}

vec3 tonemap(vec3 x) {
  x *= uDark > 0.5 ? 1.12 : 1.3;
  vec3 c = (x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14);
  return pow(clamp(c, 0.0, 1.0), vec3(1.0 / 2.2));
}

void main() {
  vec3 ro;
  vec3 rd;
  float pix;
  rayFor(gl_FragCoord.xy, ro, rd, pix);
  if (uLayer < 0.5) {
    float a = floorShade(ro, rd) * (uDark > 0.5 ? 0.85 : 0.62);
    gl_FragColor = vec4(0.0, 0.0, 0.0, a);
    return;
  }
  vec2 h = march(ro, rd, 1.0, 9000.0, pix);
  if (h.y <= 0.0) {
    gl_FragColor = vec4(0.0);
    return;
  }
  vec3 p = ro + rd * h.x;
  vec3 n = calcNormal(p, max(0.03, pix * h.x * 0.5));
  vec3 c = tonemap(shadeObj(p, n, rd, h.y, pix));
  if (uLayer > 1.5) c = mix(c, vec3(1.0, 0.45, 0.35), 0.35);
  gl_FragColor = vec4(c, 1.0);
}
`,mr=new T5("vitalwalk",ad,["uDark","uLayer","uTilt","uHinge","uWheel"]),u9=()=>mr.available(),An=C=>mr.onRestore(C);function ur(C,i,e,t,r,o,a,H=!0){let n=Mn(i.tilt);return mr.draw(C,(V,s)=>{V.uniform1f(s.uDark,i.dark?1:0),V.uniform1f(s.uLayer,e==="floor"?0:e==="objects"?1:2),V.uniform2f(s.uTilt,Math.cos(i.tilt),Math.sin(i.tilt)),V.uniform2f(s.uHinge,n.hinge[0],n.hinge[1]),V.uniform2f(s.uWheel,n.wheel[0],n.wheel[1])},t,r,o,a,H)}var A9=C=>C.getContext("2d");function vn(C){let i=C>>>0;return()=>{i=i+1831565813>>>0;let e=i;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var W2=256,h9=[0,5,14,28];function Hd(){let C=document.createElement("canvas");C.width=C.height=W2;let i=A9(C);if(!i)return[];let e=vn(11);for(let t=0;t<90;t++){let r=e()*W2,o=e()*W2,a=6+e()*10,H=.006+e()*.01;for(let[n,V]of[[0,0],[W2,0],[-W2,0],[0,W2],[0,-W2]]){let s=i.createRadialGradient(r+n,o+V,0,r+n,o+V,a);s.addColorStop(0,`rgba(255,255,255,${H})`),s.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=s,i.fillRect(r+n-a,o+V-a,a*2,a*2)}}for(let t=0;t<3600;t++){let r=e()<.5;i.fillStyle=r?`rgba(255,255,255,${.025+e()*.035})`:`rgba(0,0,0,${.04+e()*.07})`,i.fillRect(Math.floor(e()*W2),Math.floor(e()*W2),1,1)}return h9.map(t=>{if(!t)return C;let r=document.createElement("canvas");r.width=r.height=W2;let o=A9(r);if(!o)return C;let a=Math.min(16,Math.max(4,Math.round(t/2)));o.globalAlpha=1/a*1.3;for(let H=0;H<a;H++){let n=(H/(a-1)-.5)*t;for(let V of[-W2,0,W2])o.drawImage(C,n+V,0)}return r})}var nd=(()=>{let C=vn(5);return Array.from({length:9},()=>({s:C()*e5,z:(C()-.5)*250,len:40+C()*90,w:18+C()*40,a:.03+C()*.04}))})(),F5={s:508,z:146,tips:[55,27,-27,-55],h:22,d:20,w:9},fn=.1,n8=class{constructor(i){this.root=i;this.keys={back:"",obj:""};this.slow=!1;this.beltKey="";this.dark=!1}reset(){this.keys={back:"",obj:""},this.beltKey=""}canvas(i){return this.root.querySelector(`canvas.${i}`)}density(i){let e=i.clientWidth;if(!e)return 0;let t=typeof window<"u"?Math.min(2.5,window.devicePixelRatio||1):1;return Math.max(.5,Math.min(3,e*t/y2[0]))}fit(){let i=this.canvas("vw-back"),e=this.canvas("vw-obj"),t=this.canvas("vw-belt");if(!i||!e||!t)return;let r=this.density(e);if(!r)return;let o=Math.round(y2[0]*r),a=Math.round(y2[1]*r);return(e.width!==o||e.height!==a)&&(e.width=i.width=t.width=o,e.height=i.height=t.height=a,this.reset()),[o,a,r]}paint(i,e){if(!u9())return!1;let t=this.fit();if(!t)return!0;let[r,o,a]=t,H=this.canvas("vw-back"),n=this.canvas("vw-obj"),V=e==="final",s=i.tilt.toFixed(4);this.dark=i.dark;let L=`${r}|${i.dark}|${s}|${e}`;if(L!==this.keys.back){let d=A9(H);if(!d)return!0;ur(R5,i,"floor",{x:0,y:0,w:y2[0],h:y2[1]},a*(V?.5:.3),d,{x:0,y:0,w:r,h:o}),this.keys.back=L}let l=`${r}|${i.dark}|${s}|${e}`;if(l!==this.keys.obj){let d=A9(n);if(!d)return!0;let p=V&&!this.slow?Math.min(2,Math.sqrt(24e5/(r*o))):Math.min(1,1.4/a),c=performance.now();ur(R5,i,"objects",{x:0,y:0,w:y2[0],h:y2[1]},a*p,d,{x:0,y:0,w:r,h:o}),V&&performance.now()-c>400&&(this.slow=!0),this.keys.obj=l}return!0}belt(i,e,t){if(!u9())return;let r=this.fit();if(!r)return;let[o,a,H]=r,n=this.canvas("vw-belt"),V=A9(n);if(!V)return;let s=Math.min(h9[h9.length-1],e/60),L=`${o}|${t.toFixed(4)}|${((i%e5+e5)%e5).toFixed(1)}|${s.toFixed(1)}|${this.dark}`;if(L===this.beltKey||(this.beltKey=L,this.tiles??=Hd(),V.setTransform(1,0,0,1,0,0),V.clearRect(0,0,o,a),!this.tiles.length))return;let l=dn(R5,t);V.save(),this.clip(V,t,H),V.setTransform(l.u[0]*H,l.u[1]*H,l.v[0]*H,l.v[1]*H,l.o[0]*H,l.o[1]*H);let d=(i%e5+e5)%e5,p=0;for(;p<h9.length-1&&h9[p+1]<=s+1;)p++;let c=V.createPattern(this.tiles[p],"repeat");c&&(c.setTransform(new DOMMatrix().translate(-(d%W2),0)),V.fillStyle=c,V.fillRect(Y.x0,-Y.halfW,Y.x1-Y.x0,Y.halfW*2));let m=h=>{let y=Y.x1-((h+d)%e5+e5)%e5;return y<Y.x0-200&&(y+=e5),y},f=Math.max(0,s);for(let h of nd){let y=m(h.s);if(y<Y.x0-h.len||y>Y.x1+h.len)continue;let _=h.len/2+f/2,w=V.createRadialGradient(0,0,0,0,0,1),Z=h.a*(h.len/(h.len+f));w.addColorStop(0,`rgba(255,255,255,${Z.toFixed(4)})`),w.addColorStop(1,"rgba(255,255,255,0)"),V.save(),V.translate(y,h.z),V.scale(_,h.w/2),V.fillStyle=w,V.beginPath(),V.arc(0,0,1,0,Math.PI*2),V.fill(),V.restore()}let u=m(0);if(u>Y.x0-60&&u<Y.x1+60){let h=2.2+f,y=2.2/h,_=(w,Z,$)=>{V.strokeStyle=Z,V.lineWidth=$,V.beginPath(),V.moveTo(u+w-fn*Y.halfW,-Y.halfW),V.lineTo(u+w+fn*Y.halfW,Y.halfW),V.stroke()};_(0,`rgba(255,255,255,${(.1*y).toFixed(3)})`,h),_(h/2+.9,`rgba(0,0,0,${(.28*y).toFixed(3)})`,1.6+f*.5)}let x=m(F5.s);if(x>Y.x0-120&&x<Y.x1+120){let h=f*.5,y=Math.max(1,Math.min(6,Math.round(h/2.5))),_=1-Math.pow(1-.86,1/y);V.strokeStyle=this.dark?`rgba(206,208,211,${_.toFixed(3)})`:`rgba(228,230,232,${_.toFixed(3)})`,V.lineWidth=F5.w,V.lineCap="round",V.lineJoin="round";for(let w=0;w<y;w++){let Z=y>1?(w/(y-1)-.5)*h:0;V.beginPath();for(let $ of F5.tips){let T=x+$+Z;V.moveTo(T+F5.d,F5.z-F5.h),V.lineTo(T,F5.z),V.lineTo(T+F5.d,F5.z+F5.h)}V.stroke()}}V.globalCompositeOperation="destination-out";let A=(h,y,_)=>{let w=V.createLinearGradient(h,0,y,0);w.addColorStop(0,"rgba(0,0,0,0)"),w.addColorStop(1,"rgba(0,0,0,1)"),V.fillStyle=w,V.fillRect(Math.min(h,_),-Y.halfW-2,Math.abs(_-h),Y.halfW*2+4)};A(Y.x0+22,Y.x0-6,Y.x0-60),A(Y.x1-22,Y.x1+6,Y.x1+60),V.restore()}clip(i,e,t){let r=n=>{let V=p9(R5,n,e);return[V[0]*t,V[1]*t]},o=n=>{i.moveTo(n[0][0],n[0][1]);for(let V of n.slice(1))i.lineTo(V[0],V[1]);i.closePath()};i.beginPath();let a=Y.top;o([r([Y.x0-30,a,-Y.halfW]),r([Y.x1+30,a,-Y.halfW]),r([Y.x1+30,a,Y.halfW]),r([Y.x0-30,a,Y.halfW])]);let H=[[[V2.x0,r2.bot,r2.zi-3],[r2.x1,r2.top+1,V2.side]],[[I1.x0,I1.bot,I1.zi],[I1.x1,I1.top,I1.zo]]];for(let[n,V]of H){let s=[];for(let L of[n[0],V[0]])for(let l of[n[1],V[1]])for(let d of[n[2],V[2]])s.push(r([L,l,d]));o(Vd(s))}i.clip("evenodd")}};function Vd(C){let i=[...C].sort((o,a)=>o[0]-a[0]||o[1]-a[1]),e=(o,a,H)=>(a[0]-o[0])*(H[1]-o[1])-(a[1]-o[1])*(H[0]-o[0]),t=[];for(let o of i){for(;t.length>=2&&e(t[t.length-2],t[t.length-1],o)<=0;)t.pop();t.push(o)}let r=[];for(let o of i.reverse()){for(;r.length>=2&&e(r[r.length-2],r[r.length-1],o)<=0;)r.pop();r.push(o)}return[...t.slice(0,-1),...r.slice(0,-1)]}var sd=(C="treadmill")=>({speed:`sensor.${C}_speed`,speedAvg:`sensor.${C}_speed_average`,distance:`sensor.${C}_distance_total`,incline:`sensor.${C}_inclination`,elevUp:`sensor.${C}_elevation_gain_positive`,energy:`sensor.${C}_energy_total`,energyH:`sensor.${C}_energy_per_hour`,met:`sensor.${C}_metabolic_equivalent`,elapsed:`sensor.${C}_time_elapsed`,steps:`sensor.${C}_step_count`,targetSpeed:`number.${C}_speed`,targetIncline:`number.${C}_inclination`,start:`button.${C}_start_resume`,pause:`button.${C}_pause`,stop:`button.${C}_stop`,reset:`button.${C}_reset`,connection:`switch.${C}_connection`}),W0={minKmh:1,maxKmh:6.1,stepKmh:.1,maxIncline:15},hr=1.609344,Ar=3.28084;function xn(C={}){let i=sd(),e=P=>`Treadmill ${P}`,t={state_class:"measurement"},r=(P,K,E,S,O)=>({entity_id:P,state:S,attributes:{friendly_name:e(E),...O},reg:{translation_key:K}}),o=(P,K,E)=>({entity_id:P,state:"unknown",attributes:{friendly_name:e(E)},reg:{translation_key:K}}),a=C.simulate?"running":"stopped",H=C.simulate?3.22:0,n=3.22,V=0,s=0,L=C.simulate?1421:0,l=C.simulate?1270:0,d=0,p=C.simulate?79:0,c=C.simulate?2232:0,m=0,f=!0,u=0,x=[r(i.speed,"speed_instant","Speed",(H/hr).toFixed(2),{device_class:"speed",unit_of_measurement:"mph",...t}),r(i.speedAvg,"speed_average","Speed average",(H/hr).toFixed(2),{device_class:"speed",unit_of_measurement:"mph",...t}),r(i.distance,"distance_total","Distance total",(l*Ar).toFixed(0),{device_class:"distance",unit_of_measurement:"ft",state_class:"total"}),r(i.incline,"inclination","Inclination","0.0",{unit_of_measurement:"%",...t}),r(i.elevUp,"elevation_gain_positive","Elevation gain positive","0",{device_class:"distance",unit_of_measurement:"ft",state_class:"total"}),r(i.energy,"energy_total","Energy total",String(p),{device_class:"energy",unit_of_measurement:"kcal",state_class:"total"}),r(i.energyH,"energy_per_hour","Energy per hour","0",{unit_of_measurement:"kcal/h",...t}),r(i.met,"metabolic_equivalent","Metabolic equivalent","0.0",{unit_of_measurement:"MET",...t}),r(i.elapsed,"time_elapsed","Time elapsed",String(L),{device_class:"duration",unit_of_measurement:"s",state_class:"total"}),r(i.steps,"step_count","Step count",String(c),{state_class:"total"}),{entity_id:i.targetSpeed,state:n.toFixed(2),attributes:{friendly_name:e("Speed"),device_class:"speed",unit_of_measurement:"km/h",min:W0.minKmh,max:W0.maxKmh,step:W0.stepKmh,mode:"auto"},reg:{translation_key:"target_speed"}},{entity_id:i.targetIncline,state:"0.0",attributes:{friendly_name:e("Inclination"),unit_of_measurement:"%",min:0,max:W0.maxIncline,step:1,mode:"auto"},reg:{translation_key:"target_inclination"}},o(i.start,"start","Start/resume"),o(i.pause,"pause","Pause"),o(i.stop,"stop","Stop"),o(i.reset,"reset","Reset"),{entity_id:i.connection,state:"on",attributes:{friendly_name:e("Connection"),device_class:"switch"},reg:{translation_key:"connection",entity_category:"config"}}],A=[i.speed,i.speedAvg,i.distance,i.incline,i.elevUp,i.energy,i.energyH,i.met,i.elapsed,i.steps],h=[i.targetSpeed,i.targetIncline,i.start,i.pause,i.stop,i.reset],y=P=>P>.3?78+6.5*P:0,_=(P,K)=>{let E=P*1e3/60;return(3.5+.1*E+1.8*E*(K/100))/3.5},w=75,Z=(P,K)=>P.set(K,new Date().toISOString()),$=P=>{if(!f)return;let K=H/hr,E=a==="running"&&H>.3?_(H,V):0;P.set(i.speed,K.toFixed(2)),P.set(i.speedAvg,(L>0?l/L/.44704:0).toFixed(2)),P.set(i.distance,(l*Ar).toFixed(0)),P.set(i.incline,V.toFixed(1)),P.set(i.elevUp,(d*Ar).toFixed(0)),P.set(i.energy,Math.floor(p).toFixed(0)),P.set(i.energyH,(E*3.5*w/200*60).toFixed(0)),P.set(i.met,E.toFixed(1)),P.set(i.elapsed,Math.floor(L).toFixed(0)),P.set(i.steps,Math.floor(c).toFixed(0))},T=(P,K)=>{f=K,P.set(i.connection,K?"on":"off");for(let E of[...A,...h])P.set(E,K?E.startsWith("button.")?"unknown":"0":"unavailable");K?(P.set(i.targetSpeed,n.toFixed(2)),P.set(i.targetIncline,s.toFixed(1)),$(P)):(a="stopped",H=0)},z=()=>{a==="running"||a==="starting"||(a==="stopped"&&(L=0,l=0,d=0,p=0,c=0),a="starting",m=3)},D=[{at:8,act:()=>n=4.02},{at:20,act:()=>s=6},{at:34,act:()=>s=12},{at:50,act:()=>n=4.83},{at:62,act:()=>s=0},{at:78,act:()=>a="paused"},{at:86,act:z},{at:96,act:()=>n=3.22}],X=110,j=0,d1=0;return{platform:"ftms",device:i1("demo_vitalwalk_vibe","VitalWalk","TM12GY","Treadmill",{serial_number:"TM12GY2508001462",sw_version:"1.0.6",hw_version:"V2.1",area_id:"office"}),entities:x,service(P,K,E,S){let O=S.entity_id;if(u=45,K==="switch"&&O===i.connection)return T(P,E==="turn_on"||E==="toggle"&&!f),!0;if(!f)return!0;if(K==="button"&&E==="press")return Z(P,O),O===i.start?z():O===i.pause&&(a==="running"||a==="starting")?a="paused":O===i.stop?a="stopped":O===i.reset&&(a="stopped",L=l=d=p=c=0,n=W0.minKmh,s=0,P.set(i.targetSpeed,n.toFixed(2)),P.set(i.targetIncline,"0.0")),$(P),!0;if(K==="number"&&E==="set_value"){let F=Number(S.value);return Number.isFinite(F)&&(O===i.targetSpeed?(n=Math.min(W0.maxKmh,Math.max(W0.minKmh,Math.round(Math.floor(F*100)/10)/10)),P.set(i.targetSpeed,(Math.floor(F*100)/100).toFixed(2))):O===i.targetIncline&&(s=Math.min(W0.maxIncline,Math.max(0,Math.round(Math.floor(F*10)/10))),P.set(i.targetIncline,(Math.floor(F*10)/10).toFixed(1)))),!0}return!1},tick(P,K){if(C.simulate&&f)if(u>0)u-=K;else{for(j+=K;d1<D.length&&j>=D[d1].at;)D[d1++].act(),P.set(i.targetSpeed,n.toFixed(2)),P.set(i.targetIncline,s.toFixed(1));j>=X&&(j=0,d1=0)}if(!f)return;if(a==="starting"&&(m-=K,m<=0&&(a="running")),H=o2(H,a==="running"?n:0,a==="running"?.5:1.2,K),H<.05&&(H=0),V=o2(V,s,.6,K),a==="running"||a==="paused"&&H>0){let S=H*1e3/3600;a==="running"&&(L+=K),l+=S*K,d+=S*K*(V/100),c+=y(H)/60*K,p+=_(H,V)*3.5*w/200/60*K}$(P)}}}var gn=["time","distance","energy","steps","heart_rate","pace","speed_avg","elevation","incline","met","power","remaining"],bn=["ftms"];function yn(C){return/treadmill|walk|vitalwalk|apollo|tm1\dgy/.test(`${C.manufacturer} ${C.model} ${C.name} ${C.modelId}`)}var Sn={"km/h":1,mph:1.609344,"m/s":3.6,"ft/s":1.09728,kn:1.852,"mm/s":.0036},Ld={m:1,km:1e3,ft:.3048,mi:1609.344,yd:.9144,in:.0254,cm:.01,mm:.001},ld={kcal:1,cal:.001,Mcal:1e3,kJ:.239006,J:239006e-9,MJ:239.006,Wh:.859845,kWh:859.845},Md={s:1,ms:.001,min:60,h:3600,d:86400},fr=1.609344;function G0(C){let i=Math.max(0,Math.floor(C)),e=Math.floor(i/3600),t=Math.floor(i%3600/60),r=String(i%60).padStart(2,"0");return e?`${e}:${String(t).padStart(2,"0")}:${r}`:`${t}:${r}`}var f9=class extends v1{constructor(){super(...arguments);this.primaryRole="speed";this.viewBox=y2;this.defaultName="VitalWalk Apollo 11 Vibe";this.roleSpecs={speed:{domains:["sensor"],keys:["speed_instant"],deviceClasses:["speed"],patterns:[/_speed$/,/speed_instant$/],filter:e=>!/average|target/.test(e.objectId)},speed_avg:{domains:["sensor"],keys:["speed_average"],patterns:[/speed_average$/]},incline:{domains:["sensor"],keys:["inclination"],units:["%"],patterns:[/_inclination$/,/_incline$/]},ramp:{domains:["sensor"],keys:["ramp_angle"],patterns:[/ramp_angle$/]},distance:{domains:["sensor"],keys:["distance_total"],deviceClasses:["distance"],patterns:[/distance_total$/,/_distance$/],filter:e=>!/elevation/.test(e.objectId)},elev_up:{domains:["sensor"],keys:["elevation_gain_positive"],patterns:[/elevation_gain_positive$/]},elev_down:{domains:["sensor"],keys:["elevation_gain_negative"],patterns:[/elevation_gain_negative$/]},energy:{domains:["sensor"],keys:["energy_total"],patterns:[/energy_total$/,/_calories$/]},energy_hour:{domains:["sensor"],keys:["energy_per_hour"],patterns:[/energy_per_hour$/]},energy_minute:{domains:["sensor"],keys:["energy_per_minute"],patterns:[/energy_per_minute$/]},heart_rate:{domains:["sensor"],keys:["heart_rate"],patterns:[/heart_rate$/]},met:{domains:["sensor"],keys:["metabolic_equivalent"],patterns:[/metabolic_equivalent$/]},elapsed:{domains:["sensor"],keys:["time_elapsed"],patterns:[/time_elapsed$/,/elapsed_time$/]},remaining:{domains:["sensor"],keys:["time_remaining"],patterns:[/time_remaining$/]},steps:{domains:["sensor"],keys:["step_count"],patterns:[/step_count$/,/_steps$/]},force:{domains:["sensor"],keys:["force_on_belt"],patterns:[/force_on_belt$/]},power:{domains:["sensor"],keys:["power_output"],patterns:[/power_output$/]},status:{domains:["sensor"],keys:["training_status"],deviceClasses:["enum"],patterns:[/_status$/,/training_status$/]},target_speed:{domains:["number"],keys:["target_speed"],patterns:[/_speed$/]},target_incline:{domains:["number"],keys:["target_inclination"],patterns:[/_inclination$/,/_incline$/]},start:{domains:["button"],keys:["start"],patterns:[/_start_resume$/,/_start$/]},pause:{domains:["button"],keys:["pause"],patterns:[/_pause$/]},stop:{domains:["button"],keys:["stop"],patterns:[/_stop$/]},reset:{domains:["button"],keys:["reset"],patterns:[/_reset$/]},connection:{domains:["switch"],keys:["connection"],patterns:[/_connection$/]}};this.beltPos=0;this.beltV=0;this.lastDraft=0;this.scan=0;this.scanAt=0}static getConfigElement(){return document.createElement("vitalwalk-apollo-11-card-editor")}static getStubConfig(e){return P1(e,bn,yn)}getCardSize(){return 7}demoFixture(){return xn({simulate:!0})}defaultDevice(e){return X1(e,bn,yn)[0]}disconnectedCallback(){super.disconnectedCallback(),this.unRestore?.(),this.unRestore=void 0,this.ro?.disconnect(),this.ro=void 0,this.stage=void 0}conv(e,t,r){let o=this.num(e);if(o===void 0)return;let a=this.ent(e)?.attributes.unit_of_measurement??r;return o*(t[a]??1)}kmh(e="speed"){return this.conv(e,Sn,"km/h")}meters(e){return this.conv(e,Ld,"m")}kcal(){return this.conv("energy",ld,"kcal")}seconds(e){return this.conv(e,Md,"s")}incline(){let e=this.num("incline");if(e!==void 0)return e;let t=this.num("ramp");return t!==void 0?Math.tan(t*Math.PI/180)*100:void 0}imperial(){let e=this._config?.units??"auto";if(e!=="auto")return e==="imperial";let t=this.ent("speed")?.attributes.unit_of_measurement;return t?t==="mph"||t==="ft/s":this.h?.config?.unit_system?.length==="mi"}speedUnit(){return this.imperial()?"mph":"km/h"}toShown(e){return this.imperial()?e/fr:e}fromShown(e){return this.imperial()?e*fr:e}distText(e){return e===void 0?["\u2014",this.imperial()?"mi":"km"]:this.imperial()?[this.fmt(e/1609.344,2),"mi"]:e<1e3?[this.fmt(e,0),"m"]:[this.fmt(e/1e3,2),"km"]}paceText(e){if(!e||e<.3)return"\u2014";let t=this.imperial()?60/(e/fr):60/e;return G0(t*60)}phase(){if(!this.ent("speed"))return"missing";if(this.st("connection")==="off")return"released";if(!this.has("speed"))return"offline";let e=(this.kmh()??0)>.05,t=this.hold,r=t?Date.now()-t.at:1/0;if(e)return t&&(t.cmd==="pause"||t.cmd==="stop")&&r<8e3?t.cmd==="pause"?"paused":"stopped":"running";if(t?.cmd==="start"&&r<9e3)return"starting";if(t?.cmd==="pause")return"paused";if(t?.cmd==="stop"||t?.cmd==="reset")return"stopped";let o=this.st("status");return o&&["idle","pre_workout","post_workout"].includes(o)?"stopped":(this.seconds("elapsed")??0)>0?"paused":"stopped"}reachable(){let e=this.phase();return e!=="missing"&&e!=="released"&&e!=="offline"}settleHold(){let e=this.hold;if(!e)return;let t=Date.now()-e.at,r=(this.kmh()??0)>.05;e.cmd==="start"&&(r||t>9e3)?this.hold=void 0:(e.cmd==="pause"||e.cmd==="stop"||e.cmd==="reset")&&r&&t>8e3&&(this.hold=void 0)}send(e){let t=this.eid(e);t&&(this.hold={cmd:e,at:Date.now()},this.requestUpdate(),this.call("button","press",{entity_id:t}))}hasPower(){return!!(this.eid("start")&&(this.eid("pause")||this.eid("stop")))}isOn(){let e=this.phase();return e==="running"||e==="starting"}powerIcon(e){return e?U2:q2}powerLabel(e){return e?this.eid("pause")?"Pause":"Stop":this.phase()==="paused"?"Resume":"Start"}togglePower(){this.reachable()&&(this.isOn()?this.send(this.eid("pause")?"pause":"stop"):this.send("start"))}statusText(){switch(this.phase()){case"missing":return"Not found";case"released":return"Bluetooth released";case"offline":return"Out of reach";case"starting":return"Starting\u2026";case"running":{let t=this.kmh();return t!==void 0?`Walking \xB7 ${this.fmt(this.toShown(t),1)} ${this.speedUnit()}`:"Walking"}case"paused":return"Paused";default:return(this.seconds("elapsed")??0)>0?"Stopped":"Ready"}}alerts(){let e=[];switch(this.phase()){case"released":e.push({icon:le,tone:"info",text:"Home Assistant has let go of the treadmill (its Connection switch is off), so an app or another device can connect to it. Turn Connection on to see and control it here."});break;case"offline":e.push({icon:b1,tone:"warn",text:"Home Assistant can't reach the treadmill over Bluetooth: it's off or asleep, out of range of the adapter or proxy, or another app (FitShow, Zwift, Kinomap) has the connection; it takes one at a time. It reconnects once it's free."});break}let t=this.st("status");return(t==="speed_too_low"||t==="speed_too_high")&&e.push({icon:J1,tone:"info",text:`The treadmill says the speed is too ${t==="speed_too_low"?"low":"high"} for its programme.`}),e}readouts(){let e=this._config?.readouts;if(Array.isArray(e)&&e.length)return e.filter(r=>gn.includes(r));let t=[];for(let r of gn){if(t.length>=6)break;r==="heart_rate"&&!((this.num("heart_rate")??0)>0)||r==="incline"||r==="power"||r==="remaining"||r==="speed_avg"||this.readoutAvailable(r)&&t.push(r)}return t}readoutAvailable(e){switch(e){case"time":return!!this.ent("elapsed");case"distance":return!!this.ent("distance");case"energy":return!!this.ent("energy");case"steps":return!!this.ent("steps");case"heart_rate":return!!this.ent("heart_rate");case"pace":return!!this.ent("speed");case"speed_avg":return!!this.ent("speed_avg");case"elevation":return!!this.ent("elev_up");case"incline":return!!(this.ent("incline")||this.ent("ramp"));case"met":return!!this.ent("met");case"power":return!!(this.ent("power")||this.ent("force"));case"remaining":return!!this.ent("remaining")}}stats(){let e=[];for(let t of this.readouts()){let r=this.readout(t);r&&e.push(r)}return e}readout(e){switch(e){case"time":{if(!this.ent("elapsed"))return;let t=this.seconds("elapsed"),r=this.seconds("remaining");return{key:e,label:"Time",icon:A0,value:t!==void 0?G0(t):"\u2014",sub:r?`${G0(r)} to go`:void 0,entity:this.eid("elapsed")}}case"distance":{if(!this.ent("distance"))return;let[t,r]=this.distText(this.meters("distance"));return{key:e,label:"Distance",icon:Ji,value:t,unit:r,entity:this.eid("distance")}}case"energy":{if(!this.ent("energy"))return;let t=this.num("energy_hour")??(this.num("energy_minute")!==void 0?this.num("energy_minute")*60:void 0);return{key:e,label:"Burned",icon:j5,value:this.fmt(this.kcal(),0),unit:"kcal",sub:t&&this.phase()==="running"?`${this.fmt(t,0)} kcal/h`:void 0,entity:this.eid("energy")}}case"steps":return this.ent("steps")?{key:e,label:"Steps",icon:Gi,value:this.fmt(this.num("steps"),0),entity:this.eid("steps")}:void 0;case"heart_rate":{if(!this.ent("heart_rate"))return;let t=this.num("heart_rate");return{key:e,label:"Heart rate",icon:Ui,value:t?this.fmt(t,0):"\u2014",unit:"bpm",entity:this.eid("heart_rate")}}case"pace":{let t=this.kmh("speed_avg");return{key:e,label:"Pace",icon:HC,value:this.paceText(this.kmh()),unit:this.imperial()?"/mi":"/km",sub:t?`avg ${this.paceText(t)}`:void 0,entity:this.eid("speed")}}case"speed_avg":{let t=this.kmh("speed_avg");return this.ent("speed_avg")?{key:e,label:"Avg speed",icon:we,value:t!==void 0?this.fmt(this.toShown(t),1):"\u2014",unit:this.speedUnit(),entity:this.eid("speed_avg")}:void 0}case"elevation":{if(!this.ent("elev_up"))return;let t=this.meters("elev_up"),r=this.meters("elev_down"),o=this.imperial(),a=H=>H===void 0?"\u2014":this.fmt(o?H/.3048:H,0);return{key:e,label:"Climbed",icon:ke,value:a(t),unit:o?"ft":"m",sub:r?`${a(r)} ${o?"ft":"m"} down`:void 0,entity:this.eid("elev_up")}}case"incline":{let t=this.incline();return t===void 0&&!this.ent("incline")&&!this.ent("ramp")?void 0:{key:e,label:"Incline",icon:ke,value:this.fmt(t,0),unit:"%",entity:this.eid("incline")??this.eid("ramp")}}case"met":return this.ent("met")?{key:e,label:"Effort",icon:AC,value:this.fmt(this.num("met"),1),unit:"MET",entity:this.eid("met")}:void 0;case"power":{let t=this.num("power"),r=this.num("force");return!this.ent("power")&&!this.ent("force")?void 0:t!==void 0||!this.ent("force")?{key:e,label:"Power",icon:K5,value:this.fmt(t,0),unit:"W",sub:r!==void 0?`${this.fmt(r,0)} N on the belt`:void 0,entity:this.eid("power")}:{key:e,label:"Force",icon:K5,value:this.fmt(r,0),unit:"N",entity:this.eid("force")}}case"remaining":{if(!this.ent("remaining"))return;let t=this.seconds("remaining");return{key:e,label:"Remaining",icon:A0,value:t!==void 0?G0(t):"\u2014",entity:this.eid("remaining")}}}}range(e,t,r,o){let a=this.ent(e)?.attributes??{},H=(n,V)=>typeof n=="number"&&Number.isFinite(n)?n:V;return{min:H(a.min,t),max:H(a.max,r),step:H(a.step,o)||o}}speedSlider(){let e=this.range("target_speed",1,6.1,.1),t=this.ent("target_speed")?.attributes.unit_of_measurement??"km/h",r=Sn[t]??1,o=this.imperial()?.1:Math.max(.1,e.step*r),a=s=>Math.round(s/o)*o,H=Math.max(o,a(this.toShown(e.min*r)+o*.49)),n=a(this.toShown(e.max*r)+o*.01),V=this.kmh("target_speed");return{min:H,max:n,step:o,value:V!==void 0?a(this.toShown(V)):H,toKmh:r,unit:t,r:e}}setSpeed(e){let t=this.speedSlider(),r=this.fromShown(e),o=Math.min(t.r.max,Math.max(t.r.min,r/t.toKmh+.005/t.toKmh));this.setPending("target_speed",e),this.call("number","set_value",{entity_id:this.eid("target_speed"),value:Math.round(o*1e3)/1e3})}setIncline(e){let t=this.range("target_incline",0,Mr,1),r=Math.min(t.max,Math.max(t.min,e+.05));this.setPending("target_incline",e),this.call("number","set_value",{entity_id:this.eid("target_incline"),value:Math.round(r*100)/100})}renderControls(){let e=this.phase(),t=this.reachable(),r=e==="running"||e==="starting"?"run":e==="paused"?"pause":"stop",o=[];this.eid("stop")&&o.push({value:"stop",label:"Stop",icon:r3}),this.eid("pause")&&o.push({value:"pause",label:"Pause",icon:U2,disabled:!(e==="running"||e==="starting")}),this.eid("start")&&o.push({value:"run",label:e==="paused"?"Resume":"Start",icon:q2});let a=this.ent("target_speed")?this.speedSlider():void 0,H=this.kmh(),n=this.ent("target_incline")?this.range("target_incline",0,Mr,1):void 0,V=this.num("target_incline"),s=this.incline(),L=this.ent("connection"),l=L?.state==="on";return v`
      ${o.length?v`<aa-segmented
            .options=${o}
            .value=${this.pending("transport",r)}
            label="Belt"
            ?disabled=${!t}
            @value-changed=${d=>{let p=d.detail.value;this.setPending("transport",p,6e3),this.send(p==="run"?"start":p)}}
          ></aa-segmented>`:b}
      ${a?v`<div class="row">
            <div class="row-head">
              <span>Speed${H!==void 0&&e==="running"?v` · now ${this.fmt(this.toShown(H),1)}`:b}</span>
              <span class="val">${this.fmt(this.pending("target_speed",a.value),1)} ${this.speedUnit()}</span>
            </div>
            <aa-slider
              novalue
              label="Speed"
              unit=${this.speedUnit()}
              ?disabled=${!t}
              .min=${a.min}
              .max=${a.max}
              .step=${a.step}
              .value=${this.pending("target_speed",a.value)}
              .marker=${H!==void 0&&H>.05?this.toShown(H):void 0}
              @value-changed=${d=>this.setSpeed(d.detail.value)}
            ></aa-slider>
          </div>`:b}
      ${n?v`<div class="row">
            <div class="row-head">
              <span>Incline${s!==void 0&&V!==void 0&&Math.abs(s-V)>=.5?v` · now ${this.fmt(s,0)} %`:b}</span>
              <span class="val">${this.fmt(this.pending("target_incline",V??s??0),0)} %</span>
            </div>
            <aa-slider
              novalue
              label="Incline"
              unit="%"
              ?disabled=${!t}
              .min=${n.min}
              .max=${n.max}
              .step=${n.step}
              .value=${this.pending("target_incline",V??s??0)}
              .marker=${s}
              @value-changed=${d=>this.setIncline(d.detail.value)}
            ></aa-slider>
          </div>`:b}
      ${L||this.eid("reset")?v`<div class="chips">
            ${L?v`<button
                  class="chip ${l?"on":""}"
                  title=${l?"Let go of the treadmill, so an app can connect":"Connect Home Assistant to the treadmill"}
                  @click=${()=>{this.setPending("connection",!l),this.call("switch",l?"turn_off":"turn_on",{entity_id:this.eid("connection")})}}
                >
                  ${R(l?Fi:le)} Connection
                  <span class="state">${this.pending("connection",l)?"On":"Off"}</span>
                </button>`:b}
            ${this.eid("reset")?v`<button class="chip" ?disabled=${!t||e==="running"} title="Reset the walk's time, distance and counters" @click=${()=>this.send("reset")}>
                  ${R(aC)} Reset
                </button>`:b}
          </div>`:b}
    `}console(){let e=this.phase();if(!this.reachable())return{blink:!1};let t=pn.filter(o=>this.consoleValue(o)!==void 0);if(e==="paused")return{digits:this.consoleValue("time")??"0:00",item:"time",blink:!0};if(e!=="running"||!t.length)return{digits:this.consoleValue("speed")??"0.0",item:"speed",blink:!1};let r=t[this.scan%t.length];return{digits:this.consoleValue(r),item:r,blink:!1}}consoleValue(e){switch(e){case"speed":{let t=this.kmh();return t===void 0?void 0:this.toShown(t).toFixed(1)}case"time":{let t=this.seconds("elapsed");return t===void 0?void 0:t<3600?G0(t).padStart(5," "):`${Math.floor(t/3600)}:${String(Math.floor(t%3600/60)).padStart(2,"0")}`}case"distance":{let t=this.meters("distance");if(t===void 0)return;let r=this.imperial()?t/1609.344:t/1e3;return r<10?r.toFixed(2):r.toFixed(1)}case"calories":{let t=this.kcal();return t===void 0?void 0:String(Math.min(9999,Math.round(t)))}case"steps":{let t=this.num("steps");return t===void 0?void 0:String(Math.min(9999,Math.round(t)))}}}view(){return{...this.console(),link:this.reachable(),dark:this.dark,tilt:this.tilt??this.tiltTarget()}}renderStage(){return mn(this.view(),this.uid,u9())}renderOverlay(){if(!this.ent("speed"))return b;let e=this.phase(),t=this.kmh(),r=this.seconds("elapsed"),[o,a]=this.distText(this.meters("distance")),H=this.ent("distance")?`${o} ${a}`:"",n=this.kcal(),V=this.incline(),s,L="",l="",d;switch(e){case"running":case"starting":s=v`${e==="starting"&&!t?"0.0":this.fmt(this.toShown(t??0),1)}<span class="u">${this.speedUnit()}</span>`,l=e==="starting"?"Starting":V!==void 0&&V>=.5?`Walking \xB7 ${this.fmt(V,0)} % incline`:"Walking",d=[r!==void 0?G0(r):"",H].filter(Boolean).join(" \xB7 ")||void 0;break;case"paused":s=r!==void 0?G0(r):"Paused",l="Paused",d=[H,n!==void 0?`${this.fmt(n,0)} kcal`:""].filter(Boolean).join(" \xB7 ")||void 0;break;case"stopped":(r??0)>0?(s=G0(r),l="Walk ended",d=[H,n!==void 0?`${this.fmt(n,0)} kcal`:""].filter(Boolean).join(" \xB7 ")||void 0):(s="Ready",l=V!==void 0&&V>=.5?`${this.fmt(V,0)} % incline`:"Stopped");break;case"released":s="Released",L="dim",l="Connection off";break;default:s="Offline",L="dim",l="Out of reach"}return v`<div class="hero left">
      <div class="big ${L}">${s}</div>
      <div class="cap">${l}</div>
      ${d?v`<div class="cap2">${d}</div>`:b}
    </div>`}tiltTarget(){return Ln(this.incline()??0)}beltTarget(){return this.reachable()?(this.kmh()??0)*1e3/3.6:0}wantsAnimation(){let e=this.tilt!==void 0&&Math.abs(this.tilt-this.tiltTarget())>1e-4;return this.beltV>.5||this.beltTarget()>.5||e||this.phase()==="running"}onFrame(e,t){this.beltV=o2(this.beltV,this.beltTarget(),420,e),this.beltV<.5&&this.beltTarget()===0&&(this.beltV=0),this.beltPos+=this.beltV*e;let r=this.tiltTarget();if(this.tilt=o2(this.tilt??r,r,.03,e),this.tilt!==this.tiltDrawn){let o=Math.abs(this.tilt-r)<1e-6;(o||t-this.lastDraft>70)&&(this.lastDraft=t,this.paint(o?"final":"draft"))}this.stage?.belt(this.beltPos,this.beltV,this.tilt),this.phase()==="running"&&t-this.scanAt>4e3&&(this.scanAt=t,this.scan++,this.bump())}paint(e){let t=this.tilt??this.tiltTarget();this.stage&&(this.stage.paint({tilt:t,dark:this.dark},e),this.tiltDrawn=t,un(this.renderRoot,t))}willUpdate(e){super.willUpdate(e),this.settleHold(),(!this.animationsEnabled||this.tilt===void 0)&&(this.tilt=this.tiltTarget())}updated(e){if(super.updated(e),!this.stage){this.stage=new n8(this.renderRoot),this.unRestore=An(()=>{this.stage?.reset(),this.paint("final"),this.stage?.belt(this.beltPos,0,this.tilt??this.tiltTarget())});let r=this.renderRoot.querySelector("canvas.vw-obj");r&&typeof ResizeObserver<"u"&&(this.ro=new ResizeObserver(()=>{this.paint("final"),this.stage?.belt(this.beltPos,this.beltV,this.tilt??this.tiltTarget())}),this.ro.observe(r))}this.tilt!==void 0&&Math.abs(this.tilt-this.tiltTarget())>1e-6&&this.animationsEnabled||this.paint("final"),this.stage.belt(this.beltPos,this.beltV,this.tilt??this.tiltTarget())}};f9.styles=[_1,k1,U`${R1(hn)}`,U`
      :host {
        --aa-accent: #f26b1d;
      }
      .hero .big.dim {
        color: var(--aa-fg2);
      }
      .hero .big .sep {
        color: var(--aa-fg2);
        font-weight: 300;
      }
    `];var V8=U`
  .hint {
    font-size: 0.78rem;
    color: var(--aa-fg2);
    line-height: 1.35;
  }
  .facts {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(128px, 1fr));
    gap: 6px;
  }
  .fact {
    display: grid;
    gap: 1px;
    min-width: 0;
    padding: 7px 10px;
    border-radius: 10px;
    border: none;
    background: var(--aa-surface);
    font: inherit;
    color: inherit;
    text-align: left;
  }
  button.fact {
    cursor: pointer;
  }
  button.fact:hover {
    background: var(--aa-surface-strong);
  }
  .fact .k {
    font-size: 0.7rem;
    color: var(--aa-fg2);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .fact .v {
    font-size: 0.82rem;
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    font-variant-numeric: tabular-nums;
  }
  /* wider tiles, so that a serial number fits on a line where there's room, and wraps where there isn't */
  .facts.wrap {
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  }
  .facts.wrap .v {
    white-space: normal;
    overflow-wrap: anywhere;
  }
`;function v9(C,i,e="Details",t=!1){return C.length?v`<div class="row">
    ${e?v`<div class="row-head"><span>${e}</span></div>`:b}
    <div class="facts ${t?"wrap":""}">
      ${C.map(r=>{let o=v`<span class="k">${r.k}</span><span class="v" title=${r.title??r.v}>${r.v}</span>`,a=r.id;return a&&i?v`<button class="fact" @click=${()=>i(a)}>${o}</button>`:v`<div class="fact">${o}</div>`})}
    </div>
  </div>`:b}function B5(C){let i=Math.max(0,Math.round(C)),e=Math.floor(i/60);return e?i%60?`${e} h ${i%60} min`:`${e} h`:`${i} min`}function s8(C){let i=Math.max(0,Math.round(C)),e=Math.floor(i/60);return e?`${e}h${String(i%60).padStart(2,"0")}m`:`${i}m`}var M5=C=>C.replace(/_/g," ").replace(/^./,i=>i.toUpperCase()),_n={\u03BCs:1/6e7,\u00B5s:1/6e7,ms:1/6e4,s:1/60,min:1,h:60,d:1440,w:10080};function S4(C){if(!C||!G(C))return;let i=parseFloat(C.state);if(!Number.isFinite(i))return;let e=String(C.attributes.unit_of_measurement??"min");return i*(_n[e]??_n[e.toLowerCase()]??1)}function _4(C,i,e){if(!C||!G(C))return;let t=parseFloat(C.state);if(!Number.isFinite(t))return;let r=String(C.attributes.unit_of_measurement??"");return{value:t,unit:r,digits:i[r]??e}}function L8(C){if(!C||!G(C))return;let i=new Date(C.state);return Number.isNaN(i.getTime())?void 0:i}function l8(C,i,e=!1){if(!i)return;let t=C?.locale?.language||void 0,r=C?.config?.time_zone,o=r?{timeZone:r}:{};try{let a=i.toLocaleTimeString(t,{hour:"numeric",minute:"2-digit",...o});if(!e)return a;let H=n=>n.toLocaleDateString("en-CA",o);return H(i)===H(new Date)?a:`${i.toLocaleDateString(t,{weekday:"short",...o})} ${a}`}catch{return i.toLocaleTimeString()}}var g1={hw:194.5,hd:194.5,h:457,r:30,foot:4},k2=g1.hd,H1={x0:-161,x1:161,y0:38,y1:395.5,r:5,depth:12},U0={inset:3,frit:13,hinges:[[-140,387.6],[-115.2,387.6],[-140,45.3],[-115.2,45.3]],hingeR:4.6},Z4={x:148.5,y:231.5,w:44,h:15,proud:9},r1={x0:-143.6,x1:-16.4,y0:409,y1:481,proud:5,thick:12,tilt:6,r:7,bezel:4.5},g9={x:-.5,z:160,r:16,h:11},l0={x0:51,x1:143.5,y0:439.8,y1:447},G1={x:170,y0:32,y1:402,z0:-170},O2=312,T2={half:128.5,t:1.2,tab:13},wn=160,b9=256,vr=[[-150,118],[150,118],[0,-150]],w4={rods:[359,386],belts:[372,395],z:0,half:166},n1={hw:35,y0:343,y1:404,z0:-25,z1:32,fan:{y:371,r:15},duct:{hw:24,y0:318},lidar:{x0:33,x1:49,y0:322,y1:341}};var d5={x0:-150,x1:-60,y:393,z:158},k={hw:184,hd:141.5,y0:g1.h,base:112,rim:6,r:22,wall:3,dome:106,slots:[-123,-41,41,123],spool:{r:100,hw:33.75,hub:38,full:94,flange:2.5}},$n=k.y0+k.base+k.rim+k.dome,kn=k.y0+k.base+5,dd=35,p2={x:-g1.hw-dd-k.spool.hw,y:287,z:-90},m1={top:p2.y+k.spool.hub-5,hh:9,ht:4,tip:p2.x-k.spool.hw-16,lip:9,mount:{t:14,hh:26,hd:24}},On=C=>k.spool.hub+2+(k.spool.full-k.spool.hub-2)*Math.max(0,Math.min(1,C)),S2=[600,460],d8=3200,cd=168;function pd(C){let i=C?400:370,e=T1({target:[0,i,0],azimuth:0,elevation:0,distance:d8,scale:1,at:[0,0]}),t=d=>{let p=1/0,c=-1/0,m=1/0,f=-1/0;for(let u of d){let[x,A]=W1(e,u);p=Math.min(p,x),c=Math.max(c,x),m=Math.min(m,A),f=Math.max(f,A)}return{u0:p,u1:c,v0:m,v1:f}},r=[],o=(d,p,c,m,f,u)=>{for(let x of[d,p])for(let A of[c,m])for(let h of[f,u])r.push([x,A,h])};o(-g1.hw,g1.hw,0,g1.h,-g1.hd,g1.hd),o(r1.x0,r1.x1,r1.y0,r1.y1,k2,k2+r1.thick),C&&o(-k.hw,k.hw,k.y0,$n,-k.hd,k.hd);let a=t(r),H=[];for(let d=0;d<48;d++){let p=d/48*Math.PI*2;for(let c of[p2.x-k.spool.hw,p2.x+k.spool.hw])H.push([c,p2.y+k.spool.r*Math.sin(p),p2.z+k.spool.r*Math.cos(p)])}for(let d of[m1.top-2*m1.hh,m1.top+m1.lip])for(let p of[p2.z-m1.ht,p2.z+m1.ht])H.push([m1.tip,d,p]);let n=t(H),V=S2[0]-30,s=S2[1]-12,l=Math.min((s-(C?14:30))/(a.v1-a.v0),(V-S2[0]*.44)/(a.u1-a.u0),(V-12)/(a.u1-n.u0),(s-cd)/(a.v1-n.v0));return T1({target:[0,i,0],azimuth:0,elevation:0,distance:d8,scale:l,at:[V-l*a.u1,s-l*a.v1]})}var Zn=new Map;function Tn(C){let i=Zn.get(C);return i||Zn.set(C,i=pd(C)),i}var m2=[400,256],M8;function c8(){if(M8)return M8;let C=[0,k.y0+k.base/2,0],i=T1({target:C,azimuth:0,elevation:0,distance:d8,scale:1,at:[0,0]}),e=1/0,t=-1/0,r=1/0,o=-1/0;for(let H of[-k.hw,k.hw])for(let n of[k.y0,$n])for(let V of[-k.hd,k.hd]){let[s,L]=W1(i,[H,n,V]);e=Math.min(e,s),t=Math.max(t,s),r=Math.min(r,L),o=Math.max(o,L)}let a=Math.min((m2[0]-16)/(t-e),(m2[1]-22)/(o-r));return M8=T1({target:C,azimuth:0,elevation:0,distance:d8,scale:a,at:[m2[0]/2-a*(e+t)/2,m2[1]-14-a*o]}),M8}var p8=C=>[k.slots[C]+8,k.y0+86,126],x9=(C,i)=>{let e=W1(C,i);return[e[0],e[1]]};function xr(C,i,e,t){let r=x9(C,i),o=x9(C,[i[0]+e[0],i[1]+e[1],i[2]+e[2]]),a=x9(C,[i[0]+t[0],i[1]+t[1],i[2]+t[2]]);return{o:r,u:[o[0]-r[0],o[1]-r[1]],v:[a[0]-r[0],a[1]-r[1]]}}function Rn(C){let i=r1.tilt*Math.PI/180,e=r1.y1-r1.y0,t=k2+r1.proud,r=[r1.x0,r1.y0+e*Math.cos(i)+r1.thick*Math.sin(i),t-e*Math.sin(i)+r1.thick*Math.cos(i)];return xr(C,r,[1,0,0],[0,-Math.cos(i),Math.sin(i)])}var Pn=C=>xr(C,[0,0,k2+.2],[1,0,0],[0,-1,0]),Fn=C=>xr(C,[0,0,k.hd+.2],[1,0,0],[0,-1,0]),Mv={front:{w:960,h:960,cam:T1({target:[0,300,0],azimuth:0,elevation:0,distance:3e3,scale:1.29843,at:[475.26,401.25]})}};var $4=C=>C.toFixed(3),gr=C=>`matrix(${$4(C.u[0])} ${$4(C.u[1])} ${$4(C.v[0])} ${$4(C.v[1])} ${$4(C.o[0])} ${$4(C.o[1])})`,Bn="#00ae42",Dn="'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",md=r1.x1-r1.x0,ud=r1.y1-r1.y0,m8=r1.bezel;function En(C,i){return C.length>i?`${C.slice(0,i-1)}\u2026`:C}function hd(C,i,e,t,r){let o=i+t/2,a=e+r*.86,H=e+r*.2;return g`<rect x=${i} y=${e} width=${t} height=${r} rx="1.6" fill="#2a2d31" />
    <ellipse cx=${o} cy=${a+.6} rx=${t*.36} ry="1.4" fill="#1c1e21" />
    <path d=${`M ${o-t*.2} ${a} C ${o-t*.3} ${a-r*.25}, ${o-t*.28} ${H+r*.2}, ${o-t*.17} ${H} L ${o+t*.17} ${H} C ${o+t*.28} ${H+r*.2}, ${o+t*.3} ${a-r*.25}, ${o+t*.2} ${a} Z`}
      fill=${C} />
    <path d=${`M ${o-t*.1} ${H+1} C ${o-t*.17} ${H+r*.25}, ${o-t*.17} ${a-r*.2}, ${o-t*.12} ${a-1}`} stroke="rgba(255,255,255,0.25)"
      stroke-width="0.8" fill="none" />`}function Ad(C,i){let e=m8,t=m8,r=md-2*m8,o=ud-2*m8,a=12.5,H=e+a+3.5,n=27,V=H,s=t+4,L=V+n+4,l=Math.max(0,Math.min(100,C.pct??0)),d=H,p=e+r-3.5-d,c=C.mode==="paused"?"#f2a33a":C.mode==="failed"?"#e5484d":Bn,m=C.mode==="idle"?"Ready":C.mode==="preparing"?"Preparing":C.mode==="done"?"100%":`${Math.round(l)}%`,f=C.mode==="idle"?"":C.stage??(C.layer?`Layer: ${C.layer}`:"");return g`<g class="bl-ui">
    <rect x=${e} y=${t} width=${r} height=${o} rx="1.2" fill="#17191c" />
    <rect x=${e} y=${t} width=${a} height=${o} fill="#202327" />
    ${[0,1,2,3].map(u=>{let x=t+9+u*12.5,A=u===0;return g`<rect x=${e+a/2-2.6} y=${x-2.6} width="5.2" height="5.2" rx="1.3" fill=${A?Bn:"#5b6067"} opacity=${A?1:.8} />`})}
    ${C.mode==="idle"?g`<rect x=${V} y=${s} width=${n} height=${n} rx="1.6" fill="#24272b" />
          <path d=${`M ${V+7} ${s+n-7} h ${n-14} M ${V+n/2} ${s+7} v ${n-14}`} stroke="#3b4046" stroke-width="1.2" />`:C.cover?g`<rect x=${V} y=${s} width=${n} height=${n} rx="1.6" fill="#2a2d31" />
            <clipPath id=${`${i}-thumb`}><rect x=${V} y=${s} width=${n} height=${n} rx="1.6" /></clipPath>
            <image href=${C.cover} x=${V} y=${s} width=${n} height=${n} preserveAspectRatio="xMidYMid meet" clip-path=${`url(#${i}-thumb)`} />`:hd(C.color,V,s,n,n)}
    ${C.task&&C.mode!=="idle"?g`<text x=${L} y=${s+3.6} font-size="3.4" fill="#c9ccd1">${En(C.task,22)}</text>`:b}
    <text x=${L} y=${s+15.5} font-size=${C.mode==="idle"||C.mode==="preparing"?8:10} font-weight="600" fill=${C.mode==="idle"?"#e9ebee":"#fff"}>${m}</text>
    ${f?g`<text x=${L} y=${s+21.5} font-size="3.2" fill=${C.mode==="paused"||C.mode==="failed"?c:"#9aa0a8"}>${En(f,26)}</text>`:b}
    ${C.left&&(C.mode==="printing"||C.mode==="paused")?g`<text x=${e+r-3.5} y=${s+21.5} font-size="3.2" fill="#c9ccd1" text-anchor="end">${C.left}</text>`:b}
    ${C.mode!=="idle"?g`<rect x=${d} y=${s+n+3.5} width=${p} height="2.4" rx="1.2" fill="#33373c" />
          <rect x=${d} y=${s+n+3.5} width=${p*(C.mode==="done"?100:l)/100} height="2.4" rx="1.2" fill=${c} />`:b}
    <g font-size="3.1" fill="#b6bbc2">
      ${[C.nozzle,C.bed,C.chamber].map((u,x)=>u?g`<g transform=${`translate(${H+x*26} ${t+o-3.2})`}>
          <circle cx="1.3" cy="-1.1" r="1.3" fill=${x===0?"#ff8a3d":x===1?"#ffb347":"#7fb2ff"} opacity="0.9" />
          <text x="3.8" y="0">${u}</text></g>`:b)}
    </g>
  </g>`}var zn=C=>g`<g class="bl-ams-logo" transform=${gr(Fn(C))}>
    <text x="88" y=${-(k.y0+k.base-27.5)} font-size="3.8" font-weight="700">Bambu</text>
    <text x="89.2" y=${-(k.y0+k.base-31.6)} font-size="3.8" font-weight="700">Lab</text>
    <text x="109" y=${-(k.y0+k.base-32.2)} font-size="11" font-weight="500" letter-spacing="1.6" textLength="44"
      lengthAdjust="spacingAndGlyphs">AMS</text>
  </g>`,In=(C,i,e,t)=>{let r=p8(i),o=x9(C,r),a=$2(C,r);return g`<g class="bl-slot ${e?"busy":""}">
    <circle cx=${o[0]} cy=${o[1]} r=${4.3*a} fill="#fff" filter=${`url(#${t}-glow)`} opacity="0.55" />
    <circle cx=${o[0]} cy=${o[1]} r=${1.15*a} fill="#fff" opacity="0.8" />
  </g>`},Nn=(C,i)=>g`<filter id=${`${C}-glow`} x="-100%" y="-100%" width="300%" height="300%">
    <feGaussianBlur stdDeviation=${(2.3*i).toFixed(2)} />
  </filter>`;function Wn(C,i,e){let[t,r]=C.size??S2,o=`0 0 ${t} ${r}`,a=C.cam;return v`<canvas class="bl-floor"></canvas>
    <canvas class="bl-chamber"></canvas>
    <canvas class="bl-head"></canvas>
    <canvas class="bl-obj"></canvas>
    <canvas class="bl-door"></canvas>
    <svg class="bl-top ${C.dark?"bl-dark":""}" viewBox=${o} preserveAspectRatio="xMidYMid meet" role="img"
      aria-label="Bambu Lab X1-Carbon 3D printer${C.ams?" with AMS":""}" font-family=${Dn}>
      <defs>${Nn(i,$2(a,p8(0)))}</defs>
      ${e?g`
          <g class="bl-logo" transform=${gr(Pn(a))}>
            <text x=${l0.x0} y=${-(l0.y1-3)} font-size="3.6" font-weight="700" textLength="24" lengthAdjust="spacingAndGlyphs">Bambu</text>
            <text x=${l0.x0} y=${-(l0.y0+.3)} font-size="3.6" font-weight="700" textLength="12" lengthAdjust="spacingAndGlyphs">Lab</text>
            <text x=${l0.x0+30.3} y=${-l0.y0} font-size="10" font-weight="500"
              textLength=${l0.x1-l0.x0-30.3} lengthAdjust="spacingAndGlyphs">X1-Carbon</text>
          </g>
          ${C.ams?zn(a):b}
          ${C.ams&&C.activeSlot!==void 0?In(a,C.activeSlot,!!C.slotBusy,i):b}
          ${C.screen?g`<g class="bl-screen" transform=${gr(Rn(a))}>${Ad(C.screen,i)}</g>`:b}`:g`<text x=${t/2} y=${r/2} text-anchor="middle" font-size="12" fill="currentColor" opacity="0.6">3D view needs WebGL</text>`}
    </svg>`}function Gn(C,i,e,t,r,o){let a=c8(),H=`${r}-a${C}`;return v`<div class="bl-amspic">
    <canvas class="bl-ams" data-unit=${C}></canvas>
    <svg viewBox=${`0 0 ${m2[0]} ${m2[1]}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label=${i} font-family=${Dn}>
      <defs>${Nn(H,$2(a,p8(0)))}</defs>
      ${o?g`${zn(a)}${e!==void 0?In(a,e,t,H):b}`:g`<rect x="8" y="8" width=${m2[0]-16} height=${m2[1]-24} rx="16" fill="currentColor" opacity="0.08" />`}
    </svg>
  </div>`}var Un=`
  .bl-logo text { fill: #2f3134; opacity: 0.85; }
  .bl-ams-logo text { fill: #e8eaec; opacity: 0.78; }
  .bl-slot.busy { animation: bl-blink 0.9s steps(1, end) infinite; }
  .bl-amspic { position: relative; width: 100%; aspect-ratio: ${m2[0]} / ${m2[1]}; }
  .bl-amspic canvas, .bl-amspic svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
  @keyframes bl-blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.15; } }
`;var c1=(C,i,e)=>`vec3(${M(C)}, ${M(i)}, ${M(e)})`,br=(C,i,e)=>`
vec2 ${C}(vec3 ro, vec3 rd, float tmin, float tmax, float pix) {
  float t = tmin;
  vec2 h = vec2(1e5, 0.0);
  for (int i = 0; i < ${e}; i++) {
    vec3 p = ro + rd * t;
    h = ${i}(p);
    float eps = max(0.02, pix * t);
    if (abs(h.x) < eps && h.y > 0.0) return vec2(t, h.y);
    t += h.x > 0.0 ? max(h.x * 0.9, eps * 0.5) : h.x * 0.9;
    if (t > tmax) return vec2(-1.0, 0.0);
  }
  return h.x < 2.0 && h.x > -0.5 && h.y > 0.0 ? vec2(t, h.y) : vec2(-1.0, 0.0);
}
vec3 ${C}N(vec3 p, float e) {
  const vec2 k = vec2(1.0, -1.0);
  return normalize(k.xyy * ${i}(p + k.xyy * e).x + k.yyx * ${i}(p + k.yyx * e).x + k.yxy * ${i}(p + k.yxy * e).x + k.xxx * ${i}(p + k.xxx * e).x);
}
float ${C}AO(vec3 p, vec3 n) {
  float occ = 0.0;
  float sca = 1.0;
  for (int i = 0; i < 5; i++) {
    float hh = 0.8 + 6.0 * float(i);
    float d = ${i}(p + n * hh).x;
    occ += (hh - d) * sca;
    sca *= 0.7;
  }
  return clamp(1.0 - 0.035 * occ, 0.0, 1.0);
}
float ${C}Shadow(vec3 ro, vec3 rd, float tmax, float k) {
  // soft shadow, estimating the ray's closest approach between samples (so it doesn't band)
  float res = 1.0;
  // a different start for each pixel, so what banding is left is fine noise that supersampling smooths
  float t = 0.6 + 3.0 * hash12(gl_FragCoord.xy);
  float ph = 1e10;
  for (int i = 0; i < 128; i++) {
    float h = ${i}(ro + rd * t).x;
    float y = h * h / (2.0 * ph);
    float d = sqrt(max(h * h - y * y, 0.0));
    // (the light's own housing and the wall it's on don't shadow it: nothing within 24 mm of it counts)
    if (t < tmax - 24.0) res = min(res, k * d / max(t - y, 1e-3));
    if (res < 0.002) return 0.0;
    ph = h;
    t += clamp(h, 0.5, 7.0);
    if (t > tmax) break;
  }
  res = clamp(res, 0.0, 1.0);
  return res * res * (3.0 - 2.0 * res);
}
`,fd=()=>`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
${z0}
uniform float uDark;
uniform float uLayer;   // 0 floor, 1 chamber, 2 toolhead, 3 body, 4 body tinted (trace), 5 an AMS alone
uniform float uBedY;    // the plate's top
uniform vec3 uPrint;    // printed height, the print's full height, 1 when there is a print on the plate
uniform vec3 uPrintCol;
uniform float uLight;   // the chamber light
uniform float uAms;     // 1 with the AMS on top
uniform vec3 uS0;       // the AMS's four spools' colours
uniform vec3 uS1;
uniform vec3 uS2;
uniform vec3 uS3;
uniform vec4 uSpoolR;   // each spool's filament radius (0: an empty slot)
uniform vec4 uExt;      // the external spool's colour and filament radius (0: none)

// ---- materials ---------------------------------------------------------------------------------------
// the body
#define M_ALU 1.0
#define M_FOOT 2.0
#define M_BEZEL 3.0
#define M_COUPLER 4.0
#define M_SMOKE 5.0
#define M_CLEAR 6.0
#define M_FLANGE 7.0
#define M_HUB 8.0
#define M_FEEDER 9.0
#define M_FEEDTOP 10.0
#define M_BRASS 11.0
#define M_PUCK 12.0
#define M_PAD 13.0
#define M_ROD 14.0
#define M_EXTFLANGE 15.0
#define M_FIL0 20.0
#define M_FIL1 21.0
#define M_FIL2 22.0
#define M_FIL3 23.0
#define M_EXTFIL 24.0
// the chamber
#define M_WALL 30.0
#define M_WALL2 31.0
#define M_STEEL 32.0
#define M_CARBON 33.0
#define M_BELT 34.0
#define M_BLACK 35.0
#define M_PLATE 36.0
#define M_TAB 37.0
#define M_HEATBED 38.0
#define M_PRINT 39.0
#define M_LED 40.0
#define M_LENS 41.0
// the toolhead
#define M_HGRAY 50.0
#define M_HBLACK 51.0
#define M_FAN 52.0
#define M_NOZZLE 53.0
#define M_LIDAR 54.0

// ---- noise -----------------------------------------------------------------------------------------
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 u = fract(p);
  u = u * u * (3.0 - 2.0 * u);
  return mix(mix(hash12(i), hash12(i + vec2(1.0, 0.0)), u.x), mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x), u.y);
}

// ---- distance primitives ---------------------------------------------------------------------------
float sdBox(vec3 p, vec3 b) {
  vec3 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0);
}
float rbox(vec3 p, vec3 c, vec3 h, float r) {
  return sdBox(p - c, h - r) - r;
}
float sdBox2(vec2 p, vec2 b) {
  vec2 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
}
/** A rounded rectangle (half-size b, corner radius r). */
float sdRRect(vec2 p, vec2 b, float r) {
  return sdBox2(p, b - r) - r;
}
/** A 2D profile pushed out along an axis between a0 and a1, its edges rounded to r. */
float extrude(float d2, float a, float a0, float a1, float r) {
  vec2 w = vec2(d2 + r, abs(a - (a0 + a1) * 0.5) - (a1 - a0) * 0.5 + r);
  return min(max(w.x, w.y), 0.0) + length(max(w, 0.0)) - r;
}
float smax(float a, float b, float k) {
  float h = max(k - abs(a - b), 0.0);
  return max(a, b) + h * h * 0.25 / k;
}
float sdHex(vec2 p, float r) {
  const vec3 k = vec3(-0.866025404, 0.5, 0.577350269);
  p = abs(p);
  p -= 2.0 * min(dot(k.xy, p), 0.0) * k.xy;
  p -= vec2(clamp(p.x, -k.z * r, k.z * r), r);
  return length(p) * sign(p.y);
}
vec2 opU(vec2 a, vec2 b) {
  return a.x < b.x ? a : b;
}
/** Anti-aliased "inside" for a signed distance d and a footprint aa. */
float inside(float d, float aa) {
  return 1.0 - smoothstep(-aa, aa, d);
}

// ---- the body ----------------------------------------------------------------------------------------
float sdCavity(vec3 p) {
  // the opening through the front frame, and the chamber behind it
  float op = sdBox(p - ${c1(0,(H1.y0+H1.y1)/2,k2-10)}, ${c1(H1.x1,(H1.y1-H1.y0)/2,14)});
  float ch = sdBox(p - ${c1(0,(G1.y0+G1.y1)/2,(G1.z0+k2-H1.depth)/2)}, ${c1(G1.x,(G1.y1-G1.y0)/2,(k2-H1.depth-G1.z0)/2)});
  return min(op, ch);
}

float sdShell(vec3 p) {
  float d2 = sdRRect(p.xz, vec2(${M(g1.hw)}, ${M(g1.hd)}), ${M(g1.r)});
  float outer = extrude(d2, p.y, ${M(g1.foot)}, ${M(g1.h)}, 4.0);
  return smax(outer, -sdCavity(p), ${M(H1.r)});
}

/** The touchscreen unit, in its own frame: x across, v up its face, w out of it. */
vec3 toScreen(vec3 p) {
  const float c = ${M(Math.cos(r1.tilt*Math.PI/180))};
  const float s = ${M(Math.sin(r1.tilt*Math.PI/180))};
  vec3 q = p - ${c1(0,r1.y0,k2+r1.proud)};
  return vec3(q.x, q.y * c - q.z * s, q.y * s + q.z * c);
}
float sdScreen(vec3 p) {
  vec3 q = toScreen(p);
  float d2 = sdRRect(vec2(q.x - ${M((r1.x0+r1.x1)/2)}, q.y - ${M((r1.y1-r1.y0)/2)}), ${`vec2(${M((r1.x1-r1.x0)/2)}, ${M((r1.y1-r1.y0)/2)})`}, ${M(r1.r)});
  return extrude(d2, q.z, 0.0, ${M(r1.thick)}, 2.2) * 0.98;
}

float slotX(int i) {
  return i == 0 ? ${M(k.slots[0])} : i == 1 ? ${M(k.slots[1])} : i == 2 ? ${M(k.slots[2])} : ${M(k.slots[3])};
}
float slotR(int i) {
  return i == 0 ? uSpoolR.x : i == 1 ? uSpoolR.y : i == 2 ? uSpoolR.z : uSpoolR.w;
}

/** A spool, axis along x, in its own frame (centre at the origin): flanges (mfl), hub and filament (mf) wound to rf. */
vec2 spoolX(vec3 s, float rf, float mf, float mfl) {
  float rr = length(s.yz);
  float ax = abs(s.x);
  vec2 res = vec2(extrude(rr - ${M(k.spool.r)}, ax, ${M(k.spool.hw-k.spool.flange)}, ${M(k.spool.hw)}, 0.8), mfl);
  res = opU(res, vec2(max(max(rr - ${M(k.spool.hub)}, ${M(k.spool.hub-5)} - rr), ax - ${M(k.spool.hw-1)}), M_HUB));
  if (rf > ${M(k.spool.hub)}) res = opU(res, vec2(max(rr - rf, ax - ${M(k.spool.hw-k.spool.flange-.3)}) * 0.95, mf));
  return res;
}

vec2 mapAms(vec3 p) {
  vec3 q = p - ${c1(0,k.y0,0)};
  float bb = sdBox(q - ${c1(0,(k.base+k.rim+k.dome)/2,0)}, ${c1(k.hw+3,(k.base+k.rim+k.dome)/2+3,k.hd+3)});
  if (bb > 12.0) return vec2(bb, 0.0);
  float plan = sdRRect(q.xz, vec2(${M(k.hw)}, ${M(k.hd)}), ${M(k.r)});
  // the base: smoked plastic walls, open at the top where the lid sits
  float outer = extrude(plan, q.y, 0.0, ${M(k.base)}, 5.0);
  float shell = max(abs(outer + ${M(k.wall/2)}) - ${M(k.wall/2)}, q.y - ${M(k.base)});
  vec2 res = vec2(shell, M_SMOKE);
  // the lid's flat rim round the dome
  float lid = extrude(plan, q.y, ${M(k.base)}, ${M(k.base+k.rim)}, 2.0);
  lid = max(lid, -sdBox2(q.xz, vec2(${M(k.hw-12)}, ${M(k.dome)})));
  res = opU(res, vec2(lid, M_SMOKE));
  // the clear dome: half a cylinder about x, closed at its ends
  vec2 dz = vec2(q.y - ${M(k.base+k.rim)}, q.z);
  float up = -dz.x;
  float cyl = max(max(abs(length(dz) - ${M(k.dome-1.25)}) - 1.25, up), abs(q.x) - ${M(k.hw-12)});
  float cap = max(max(length(dz) - ${M(k.dome)}, up), abs(abs(q.x) - ${M(k.hw-13.25)}) - 1.25);
  res = opU(res, vec2(min(cyl, cap), M_CLEAR));
  // the four slots: a spool on its rollers, the feeder in front of it, the filament's inlet
  for (int i = 0; i < 4; i++) {
    float sx = slotX(i);
    vec3 s = q - vec3(sx, 0.0, 0.0);
    if (abs(s.x) > 45.0) continue;
    float rf = slotR(i);
    if (rf > 0.0) res = opU(res, spoolX(s - ${c1(0,kn-k.y0,0)}, rf, M_FIL0 + float(i), M_FLANGE));
    // the feeder: a white cup with its motor block and brass gears on top
    float cup = extrude(length(s.xz - vec2(0.0, 110.0)) - 16.0, s.y, 18.0, 64.0, 3.0);
    res = opU(res, vec2(cup, M_FEEDER));
    res = opU(res, vec2(rbox(s, vec3(0.0, 77.0, 110.0), vec3(14.0, 13.0, 15.0), 2.5), M_FEEDTOP));
    float gear = extrude(length(s.yz - vec2(82.0, 124.0)) - 6.5, s.x, 3.0, 8.0, 0.8);
    res = opU(res, vec2(gear, M_BRASS));
    // the inlet, a white ring at the front of the slot
    float ring = extrude(length(s.xz - vec2(0.0, 101.0)) - 5.0, s.y, ${M(k.base+k.rim-1)}, ${M(k.base+k.rim+3)}, 1.0);
    res = opU(res, vec2(ring, M_FEEDER));
  }
  // the round latch on the rim's front, and the rubber pads at its corners
  float puck = extrude(length(q.xz - vec2(0.0, 124.0)) - 14.0, q.y, ${M(k.base+k.rim-1)}, ${M(k.base+k.rim+6)}, 2.0);
  res = opU(res, vec2(puck, M_PUCK));
  vec3 pd = vec3(abs(q.x) - ${M(k.hw-16)}, q.y - ${M(k.base+k.rim+1)}, q.z - 128.0);
  res = opU(res, vec2(rbox(pd, vec3(0.0), vec3(4.0, 2.5, 9.0), 2.4), M_PAD));
  return res;
}

/**
 * The external spool on its holder at the left side: edge-on, its axis across, black flanges; hung by its
 * hub on a black arm that stands out of a mount on the side panel, a slot along the arm and its tip turned up.
 */
vec2 mapExt(vec3 p) {
  float bb = sdBox(p - ${c1((m1.tip-2-g1.hw+1)/2,p2.y,p2.z)}, ${c1((-g1.hw+1-(m1.tip-2))/2,k.spool.r+2,k.spool.r+2)});
  if (bb > 12.0) return vec2(bb, 0.0);
  vec2 res = spoolX(p - ${c1(p2.x,p2.y,p2.z)}, uExt.w, M_EXTFIL, M_EXTFLANGE);
  // the arm, its ends rounded, from inside the mount out past the spool; its tip standing up; the slot
  vec2 q = p.xy - vec2(0.0, ${M(m1.top-m1.hh)});
  float arm = sdRRect(q - vec2(${M((m1.tip-g1.hw-m1.mount.t+2)/2)}, 0.0), ${`vec2(${M((-g1.hw-m1.mount.t+2-m1.tip)/2)}, ${M(m1.hh)})`}, ${M(m1.hh-.5)});
  float lip = sdRRect(q - vec2(${M(m1.tip+4)}, ${M((m1.hh+m1.lip)/2)}), ${`vec2(4.0, ${M((m1.hh+m1.lip)/2)})`}, 3.5);
  float slot = sdRRect(q - vec2(${M((m1.tip+22-g1.hw-m1.mount.t-12)/2)}, 0.0), ${`vec2(${M((-g1.hw-m1.mount.t-12-m1.tip-22)/2)}, 2.6)`}, 2.6);
  float holder = extrude(max(min(arm, lip), -slot), p.z, ${M(p2.z-m1.ht)}, ${M(p2.z+m1.ht)}, 1.0);
  // the mount, screwed to the side panel
  holder = min(holder, rbox(p, ${c1(-g1.hw-m1.mount.t/2+.5,m1.top-m1.hh-6,p2.z)}, ${c1(m1.mount.t/2+.5,m1.mount.hh,m1.mount.hd)}, 3.0));
  return opU(res, vec2(holder, M_ROD));
}

vec2 mapBody(vec3 p) {
  if (uLayer > 4.5) return mapAms(p);
  // the external spool at the side (bounded on its own)
  vec2 res = uExt.w > 0.0 ? mapExt(p) : vec2(1e5, 0.0);
  float bb = sdBox(p - ${c1(0,260,-40)}, vec3(280.0, 440.0, 260.0));
  if (bb > 20.0) return opU(res, vec2(bb, 0.0));
  float near = sdBox(p - vec3(0.0, 245.0, 15.0), ${c1(g1.hw+4,250,g1.hd+30)});
  if (near < 20.0) {
    res = opU(res, vec2(sdShell(p), M_ALU));
    // the feet
    vec3 ft = vec3(abs(p.x) - 176.0, p.y, abs(p.z) - 164.0);
    res = opU(res, vec2(rbox(ft, ${c1(0,g1.foot/2+.5,0)}, ${c1(12,g1.foot/2+.5,12)}, 2.0), M_FOOT));
    // the screen
    res = opU(res, vec2(sdScreen(p), M_BEZEL));
    // the coupler on top
    float cp = extrude(length(p.xz - vec2(${M(g9.x)}, ${M(g9.z)})) - ${M(g9.r)}, p.y, ${M(g1.h-2)}, ${M(g1.h+g9.h)}, 3.0);
    res = opU(res, vec2(cp, M_COUPLER));
  } else res = opU(res, vec2(near, 0.0));
  if (uAms > 0.5) res = opU(res, mapAms(p));
  return res;
}

// ---- the chamber -------------------------------------------------------------------------------------
float sdPrint(vec3 p) {
  vec3 q = p - vec3(0.0, uBedY, 0.0);
  float H = max(uPrint.y, 1.0);
  float h = uPrint.x;
  if (uPrint.z < 0.5 || h <= 0.05) return 1e5;
  float bb = sdBox(q - vec3(0.0, h * 0.5, 0.0), vec3(70.0, h * 0.5 + 1.0, 70.0));
  if (bb > 8.0) return bb;
  float t = clamp(q.y / H, 0.0, 1.0);
  // a vase: six-sided, twisting as it rises, swelling and narrowing again (squat prints come out broader)
  float a = t * 1.1;
  float c = cos(a);
  float s = sin(a);
  vec2 xz = vec2(c * q.x - s * q.z, s * q.x + c * q.z);
  float r0 = mix(56.0, 36.0, smoothstep(12.0, 70.0, H));
  float r = r0 * (0.8 + 0.3 * sin(3.14159 * min(t * 1.08, 1.0)) - 0.1 * t);
  float side = (sdHex(xz, r - 5.0) - 5.0) * 0.85;
  return max(side, max(-q.y, q.y - h));
}

vec2 mapChamber(vec3 p) {
  // the walls, from inside
  vec2 res = vec2(-sdCavity(p), M_WALL);
  // the waste chute down the back wall, and the auxiliary fan on the left wall
  float chute = rbox(p, vec3(-76.5, 245.0, ${M(G1.z0+8)}), vec3(29.5, 68.0, 10.0), 3.0);
  // its lower left corner cut away on the slant, leaving the spout at its right
  chute = max(chute, min(dot(p.xy - vec2(-105.8, 226.3), vec2(-0.554, -0.832)), -(p.x + 69.3)));
  res = opU(res, vec2(chute, M_WALL2));
  // the dark channel up the back wall behind the middle lead screw
  res = opU(res, vec2(sdBox(p - vec3(0.0, ${M((G1.y0+311)/2)}, ${M(G1.z0+3)}), vec3(19.0, ${M((311-G1.y0)/2)}, 3.0)), M_WALL2));
  res = opU(res, vec2(rbox(p, vec3(-150.0, 242.0, -20.0), vec3(24.0, 67.0, 60.0), 6.0), M_WALL2));
  // the lead screws, with their mounts top and bottom
${vr.map(([C,i])=>`  {
    vec2 d = p.xz - vec2(${M(C)}, ${M(i)});
    res = opU(res, vec2(max(length(d) - 4.0, abs(p.y - ${M((G1.y0+G1.y1)/2)}) - ${M((G1.y1-G1.y0)/2)}), M_STEEL));
    res = opU(res, vec2(extrude(length(d) - 10.0, p.y, ${M(G1.y1-14)}, ${M(G1.y1)}, 2.0), M_BLACK));
    res = opU(res, vec2(extrude(length(d) - 11.0, p.y, ${M(G1.y0)}, ${M(G1.y0+12)}, 2.0), M_BLACK));
  }`).join(`
`)}
  // the X axis: two carbon rods, the belts, a carriage at each end
${w4.rods.map(C=>`  res = opU(res, vec2(max(length(p.yz - vec2(${M(C)}, ${M(w4.z)})) - 4.2, abs(p.x) - ${M(w4.half)}), M_CARBON));`).join(`
`)}
${w4.belts.map(C=>`  res = opU(res, vec2(sdBox(p - vec3(0.0, ${M(C)}, 13.0), vec3(${M(w4.half-6)}, 4.5, 1.0)), M_BELT));`).join(`
`)}
  res = opU(res, vec2(rbox(vec3(abs(p.x), p.y, p.z), vec3(158.0, 364.0, 0.0), vec3(12.0, 30.0, 26.0), 3.0), M_BLACK));
  // the chamber light, under the top at the front left, and the chamber camera in the corner
  res = opU(res, vec2(rbox(p, ${c1((d5.x0+d5.x1)/2,d5.y,d5.z)}, ${c1((d5.x1-d5.x0)/2,3.5,8)}, 1.5), M_LED));
  res = opU(res, vec2(rbox(p, vec3(-157.0, 386.0, 160.0), vec3(7.0, 7.0, 8.0), 2.0), M_BLACK));
  res = opU(res, vec2(extrude(length(p.xy - vec2(-157.0, 385.0)) - 2.6, p.z, 166.0, 169.0, 0.6), M_LENS));
  // the bed: the plate (and its white front tab) on the heated bed, the frame under it, its nuts on the screws
  vec3 b = p - vec3(0.0, uBedY, 0.0);
  float bed = sdBox(b - vec3(0.0, -14.0, 0.0), vec3(160.0, 20.0, 155.0));
  if (bed < 6.0) {
    res = opU(res, vec2(rbox(b, ${c1(0,-T2.t/2,0)}, ${c1(T2.half,T2.t/2,T2.half)}, 0.5), M_PLATE));
    res = opU(res, vec2(rbox(b, ${c1(0,-T2.t/2,T2.half+T2.tab/2-1)}, ${c1(T2.half,T2.t/2,T2.tab/2+1)}, 0.5), M_TAB));
    res = opU(res, vec2(rbox(b, ${c1(0,-T2.t-4,-2)}, ${c1(126,4,126)}, 1.5), M_HEATBED));
    // the bed's frame: an arm out to each front lead screw (and one to the back one)
    res = opU(res, vec2(rbox(vec3(abs(b.x), b.y, b.z), vec3(137.0, -14.0, 118.0), vec3(17.0, 6.0, 9.0), 2.0), M_BLACK));
    res = opU(res, vec2(rbox(b, vec3(0.0, -18.0, -105.0), vec3(9.0, 7.0, 45.0), 2.0), M_BLACK));
${vr.map(([C,i])=>`    res = opU(res, vec2(extrude(length(b.xz - vec2(${M(C)}, ${M(i)})) - 11.0, b.y, -30.0, -6.0, 2.0), M_BLACK));`).join(`
`)}
  } else res.x = min(res.x, bed);
  res = opU(res, vec2(sdPrint(p), M_PRINT));
  return res;
}

// ---- the toolhead ----------------------------------------------------------------------------------
vec2 mapHead(vec3 p) {
  float bb = sdBox(p - vec3(10.0, 360.0, 4.0), vec3(48.0, 50.0, 34.0));
  if (bb > 10.0) return vec2(bb, 0.0);
  // the gray housing, its round fan set into the face
  float hous = rbox(p, ${c1(0,(n1.y0+n1.y1)/2,(n1.z0+n1.z1)/2)}, ${c1(n1.hw,(n1.y1-n1.y0)/2,(n1.z1-n1.z0)/2)}, 5.0);
  float hole = max(length(p.xy - vec2(0.0, ${M(n1.fan.y)})) - ${M(n1.fan.r)}, ${M(n1.z1-6)} - p.z);
  vec2 res = vec2(max(hous, -hole), M_HGRAY);
  res = opU(res, vec2(max(length(p.xy - vec2(0.0, ${M(n1.fan.y)})) - ${M(n1.fan.r-.5)}, abs(p.z - ${M(n1.z1-7)}) - 1.0), M_FAN));
  // the black ducts under it, two of them reaching down beside the nozzle
  res = opU(res, vec2(rbox(p, ${c1(0,(n1.duct.y0+n1.y0)/2+1,4)}, ${c1(n1.duct.hw,(n1.y0-n1.duct.y0)/2+1,24)}, 3.0), M_HBLACK));
  res = opU(res, vec2(rbox(vec3(abs(p.x), p.y, p.z), vec3(13.0, ${M(n1.duct.y0-1)}, 10.0), vec3(6.0, 4.5, 8.0), 2.0), M_HBLACK));
  // the nozzle
  float k = clamp((p.y - ${M(O2)}) / 7.0, 0.0, 1.0);
  float noz = max(length(p.xz - vec2(0.0, 6.0)) - mix(0.8, 4.2, k), abs(p.y - ${M(O2+4)}) - 4.0);
  res = opU(res, vec2(noz * 0.8, M_NOZZLE));
  // the micro lidar beside the ducts
  res = opU(res, vec2(rbox(p, ${c1((n1.lidar.x0+n1.lidar.x1)/2,(n1.lidar.y0+n1.lidar.y1)/2,14)}, ${c1((n1.lidar.x1-n1.lidar.x0)/2,(n1.lidar.y1-n1.lidar.y0)/2,14)}, 2.0), M_LIDAR));
  return res;
}

${br("mBody","mapBody",220)}
${br("mIn","mapChamber",180)}
${br("mHead","mapHead",120)}

// ---- the studio (outside) --------------------------------------------------------------------------
// A large soft box up and to the left in front, a broad fill from the right, a pale ceiling and walls.
vec3 keyDir() {
  return normalize(vec3(-0.5, 0.62, 0.6));
}
vec3 keyCol() {
  return vec3(2.3, 2.28, 2.22);
}
const float KEY_COS = 0.95;
vec3 fillDir() {
  return normalize(vec3(0.75, 0.25, 0.6));
}
vec3 fillCol() {
  return vec3(0.5, 0.51, 0.53);
}
vec3 envRad(vec3 d, float rough) {
  float y = d.y;
  vec3 ceilC = vec3(0.9, 0.91, 0.93);
  // the studio's walls: pale behind the camera, dimmer behind the printer
  vec3 wall = vec3(0.45, 0.455, 0.465) * (0.55 + 0.45 * smoothstep(-0.6, 0.6, d.z));
  vec3 flr = vec3(0.2, 0.195, 0.19);
  float sky = smoothstep(0.1 - 0.3 * rough, 0.75 + 0.1 * rough, y);
  float gnd = smoothstep(0.0 + 0.2 * rough, -0.2 - 0.3 * rough, y);
  vec3 c = mix(mix(wall, ceilC, sky), flr, gnd);
  // two tall strip lights, one each side and a little in front, that run down the rounded corners
  float az = abs(atan(d.x, d.z));
  c += vec3(0.62) * smoothstep(0.3 + 0.25 * rough, 0.0, abs(az - 1.2)) * smoothstep(0.75, 0.35, abs(y - 0.05));
  float kc = dot(d, keyDir());
  float w = 0.02 + 0.35 * rough * rough;
  c += keyCol() * smoothstep(KEY_COS - w * 1.2, KEY_COS + 0.006, kc) * (1.0 / (1.0 + 30.0 * rough * rough)) * 4.0;
  c += fillCol() * smoothstep(0.78 - 0.3 * rough, 0.97, dot(d, fillDir())) * 0.8;
  return c;
}
vec3 irradiance(vec3 n, float ao, float sh) {
  vec3 ceilC = vec3(0.74, 0.75, 0.77);
  vec3 grnd = vec3(0.2, 0.195, 0.19);
  float up = 0.5 + 0.5 * n.y;
  vec3 e = (ceilC * up + grnd * (1.0 - up)) * ao;
  e += keyCol() * max((dot(n, keyDir()) + 0.05) / 1.05, 0.0) * sh;
  e += fillCol() * max(dot(n, fillDir()), 0.0) * (0.5 + 0.5 * ao);
  return e;
}
vec3 ggx(vec3 n, vec3 v, vec3 l, float rough, vec3 F0) {
  vec3 hv = normalize(l + v);
  float nl = max(dot(n, l), 0.0);
  float nv = max(dot(n, v), 1e-3);
  float nh = max(dot(n, hv), 0.0);
  float a = max(rough * rough, 0.012) + 0.04;
  float a2 = a * a;
  float dd = nh * nh * (a2 - 1.0) + 1.0;
  float D = a2 / (3.14159 * dd * dd);
  float kk = a * 0.5;
  float G = (nl / (nl * (1.0 - kk) + kk)) * (nv / (nv * (1.0 - kk) + kk));
  vec3 F = F0 + (1.0 - F0) * pow(clamp(1.0 - dot(hv, v), 0.0, 1.0), 5.0);
  return F * (D * G / (4.0 * nv + 1e-3));
}

struct Mat {
  vec3 alb;
  vec3 f0;
  float rough;
  float metal;
  vec3 emit;
};

Mat matDefault() {
  Mat mt;
  mt.alb = vec3(0.05);
  mt.f0 = vec3(0.04);
  mt.rough = 0.45;
  mt.metal = 0.0;
  mt.emit = vec3(0.0);
  return mt;
}

/** Filament: satin plastic in its colour, the windings a fine ribbing across the spool. */
Mat filament(vec3 col, float x) {
  Mat mt = matDefault();
  mt.alb = col * (0.9 + 0.1 * vnoise(vec2(x * 1.3, 0.5)));
  mt.rough = 0.38;
  mt.f0 = vec3(0.045);
  return mt;
}

vec3 spoolCol(float m) {
  if (m == M_FIL0) return uS0;
  if (m == M_FIL1) return uS1;
  if (m == M_FIL2) return uS2;
  if (m == M_FIL3) return uS3;
  return uExt.rgb;
}

/** Shade an opaque point of the body (outside, in the studio). */
vec3 shadeBody(vec3 p, vec3 n, vec3 rd, float m, float pix) {
  vec3 vv = -rd;
  Mat mt = matDefault();
  float aa = max(0.15, pix * length(p - uEye) * 1.2);
  if (m == M_ALU) {
    // the frame: bead-blasted, anodised aluminium, silver
    mt.metal = 1.0;
    mt.f0 = vec3(0.72, 0.73, 0.745) * (0.97 + 0.03 * vnoise(p.xy * 0.9));
    mt.alb = mt.f0;
    mt.rough = 0.38;
  } else if (m == M_FOOT || m == M_PAD) {
    mt.alb = vec3(0.025);
    mt.rough = 0.7;
  } else if (m == M_BEZEL) {
    // the screen: glossy black, its display flush under the glass
    mt.alb = vec3(0.012, 0.013, 0.015);
    mt.rough = 0.08;
    mt.f0 = vec3(0.05);
    vec3 q = toScreen(p);
    if (q.z > ${M(r1.thick-.5)}) {
      float dw = sdRRect(vec2(q.x - ${M((r1.x0+r1.x1)/2)}, q.y - ${M((r1.y1-r1.y0)/2)}), vec2(${M((r1.x1-r1.x0)/2-r1.bezel)}, ${M((r1.y1-r1.y0)/2-r1.bezel)}), 2.0);
      mt.alb = mix(mt.alb, vec3(0.004, 0.005, 0.006), inside(dw, aa));
    }
  } else if (m == M_COUPLER || m == M_FEEDER) {
    mt.alb = vec3(0.78, 0.785, 0.79);
    mt.rough = 0.5;
  } else if (m == M_HUB) {
    mt.alb = vec3(0.06, 0.062, 0.066);
    mt.rough = 0.4;
  } else if (m == M_FEEDTOP || m == M_ROD) {
    mt.alb = vec3(0.03);
    mt.rough = 0.45;
  } else if (m == M_EXTFLANGE) {
    // the external spool's flanges: black plastic, satin
    mt.alb = vec3(0.025, 0.026, 0.028);
    mt.rough = 0.3;
  } else if (m == M_BRASS) {
    mt.metal = 1.0;
    mt.f0 = vec3(0.86, 0.64, 0.3);
    mt.alb = mt.f0;
    mt.rough = 0.35;
  } else if (m == M_PUCK) {
    mt.metal = 1.0;
    mt.f0 = vec3(0.8, 0.81, 0.83);
    mt.alb = mt.f0;
    mt.rough = 0.3;
  } else if (m >= M_FIL0 && m <= M_EXTFIL) {
    mt = filament(spoolCol(m), p.x);
  }
  float ao = mBodyAO(p, n);
  vec3 l = keyDir();
  float sh = dot(n, l) > -0.1 ? mBodyShadow(p + n * 0.6, l, 900.0, 10.0) : 0.0;
  vec3 r = reflect(rd, n);
  // The opening's rounded edges, as on the front picture (its studio lit from below and in front): the
  // bottom and the sides darken into the gap round the door over their last 4 mm or so, and the top stays
  // as light as the face. (The door isn't in the body's distance field, so their reflections can't see it.)
  float seen = 1.0;
  if (m == M_ALU && p.z > ${M(k2-8)}) {
    float e = sdBox2(p.xy - vec2(0.0, ${M((H1.y0+H1.y1)/2)}), vec2(${M(H1.x1)}, ${M((H1.y1-H1.y0)/2)}));
    if (e < 6.0) seen = p.y > ${M(H1.y1-1)} && abs(p.x) < ${M(H1.x1+1)} ? mix(3.0, 1.0, smoothstep(2.0, 5.6, e)) : mix(0.3, 1.0, smoothstep(0.8, 5.2, e));
  }
  float nv = max(dot(n, vv), 1e-3);
  vec3 F0 = mt.f0;
  vec3 F = F0 + (max(vec3(1.0 - mt.rough), F0) - F0) * pow(clamp(1.0 - nv, 0.0, 1.0), 5.0);
  vec3 E = irradiance(n, ao, sh);
  vec3 col = mt.metal > 0.5 ? vec3(0.0) : mt.alb / 3.14159 * E * (1.0 - F);
  col += F * envRad(r, mt.rough) * clamp(ao * 1.2, 0.0, 1.0) * (0.3 + 0.7 * (1.0 - mt.rough)) * seen;
  col += ggx(n, vv, l, mt.rough, F0) * keyCol() * max(dot(n, l), 0.0) * sh * min(seen * seen, 1.0);
  return col;
}

/** A see-through surface's own light (its reflection and haze) and how much it lets through. */
vec4 shadeClear(vec3 p, vec3 n, vec3 rd, float m) {
  vec3 vv = -rd;
  float nv = abs(dot(n, vv));
  if (dot(n, vv) < 0.0) n = -n;
  float f0 = 0.045;
  float rough = m == M_SMOKE ? 0.14 : m == M_FLANGE ? 0.3 : 0.05;
  float F = f0 + (1.0 - f0) * pow(1.0 - nv, 5.0);
  vec3 refl = F * envRad(reflect(rd, n), rough);
  refl += F * ggx(n, vv, keyDir(), rough, vec3(f0)) * keyCol() * max(dot(n, keyDir()), 0.0);
  // the base's smoked plastic is dark gray, the dome's a lighter smoke; the flanges are frosted
  float T0 = m == M_SMOKE ? 0.42 : m == M_FLANGE ? 0.78 : 0.72;
  vec3 haze = m == M_SMOKE ? vec3(0.03, 0.031, 0.034) : m == M_FLANGE ? vec3(0.14) : vec3(0.022, 0.023, 0.026);
  float T = pow(T0, 1.0 / max(nv, 0.25)) * (1.0 - F);
  refl += haze * irradiance(n, 1.0, 1.0) / 3.14159 * (1.0 - T);
  return vec4(refl, T);
}

// ---- the chamber's light -----------------------------------------------------------------------------
const vec3 LED_P = ${c1((d5.x0+d5.x1)/2,d5.y-6,d5.z)};

/** Shade a point inside: lit by the chamber light when it's on, and dimly by the room through the glass. */
vec3 shadeIn(vec3 p, vec3 n, vec3 rd, float m, float pix, bool head) {
  vec3 vv = -rd;
  Mat mt = matDefault();
  float aa = max(0.15, pix * length(p - uEye) * 1.2);
  if (m == M_WALL || m == M_WALL2 || m == M_BLACK || m == M_HBLACK || m == M_LIDAR) {
    mt.alb = m == M_WALL ? vec3(0.04, 0.041, 0.044) : vec3(0.05, 0.051, 0.055);
    mt.rough = 0.55;
    if (m == M_WALL && p.z < ${M(G1.z0+1)} && n.z > 0.5) {
      // the chamber fan's grille in the back wall, at the right
      vec2 g = p.xy - vec2(95.0, 130.0);
      float field = sdBox2(g, vec2(55.0, 70.0));
      vec2 cell = mod(g, 6.0) - 3.0;
      float hole = mix(inside(length(cell) - 1.6, aa), 0.25, smoothstep(0.6, 1.4, aa));
      mt.alb *= 1.0 - 0.45 * hole * inside(field, aa);
    }
    if (m == M_LIDAR && n.z > 0.5) {
      // the lidar's window: a small green glint
      float win = length(p.xy - vec2(${M(n1.lidar.x1-5)}, ${M(n1.lidar.y0+6)})) - 1.8;
      mt.emit = vec3(0.05, 0.5, 0.18) * 0.5 * inside(win, aa);
    }
  } else if (m == M_STEEL) {
    mt.metal = 1.0;
    mt.f0 = vec3(0.62, 0.63, 0.64) * (0.8 + 0.2 * step(0.5, fract(p.y * 0.5)));
    mt.alb = mt.f0;
    mt.rough = 0.3;
  } else if (m == M_CARBON) {
    mt.alb = vec3(0.03, 0.031, 0.034);
    mt.rough = 0.25;
    mt.f0 = vec3(0.06);
  } else if (m == M_BELT) {
    mt.alb = vec3(0.022);
    mt.rough = 0.7;
  } else if (m == M_PLATE) {
    // the build plate: light gray, matte and fine-grained, as in Bambu Lab's straight-on picture
    mt.alb = vec3(0.72, 0.725, 0.73) * (0.92 + 0.16 * vnoise(p.xz * 2.0));
    mt.rough = 0.5;
  } else if (m == M_TAB) {
    mt.alb = vec3(0.72, 0.73, 0.74);
    mt.rough = 0.45;
    if (n.y > 0.5 || n.z > 0.5) {
      // its printing, too small to read: a faint line of it
      float pr = sdBox2(vec2(p.x + 40.0, p.z - ${M(T2.half+T2.tab/2)}), vec2(80.0, 2.2));
      mt.alb *= 1.0 - 0.35 * inside(pr, aa) * (0.6 + 0.4 * vnoise(vec2(p.x * 0.8, 1.0)));
    }
  } else if (m == M_HEATBED) {
    // the heated bed: an aluminium plate, its edges bare (satin, so lit like a light gray)
    mt.alb = vec3(0.62, 0.625, 0.63);
    mt.f0 = vec3(0.3);
    mt.rough = 0.45;
  } else if (m == M_PRINT) {
    mt.alb = uPrintCol * (0.94 + 0.06 * sin(p.y * 7.85));
    mt.rough = 0.42;
  } else if (m == M_LED) {
    mt.alb = vec3(0.7);
    mt.rough = 0.5;
    if (uLight > 0.5 && n.y < -0.5) mt.emit = vec3(5.5, 5.3, 5.0);
    else if (uLight > 0.5) mt.emit = vec3(1.2);
  } else if (m == M_LENS) {
    mt.alb = vec3(0.004);
    mt.rough = 0.05;
    mt.f0 = vec3(0.06);
  } else if (m == M_HGRAY) {
    // the toolhead's housing: near-white plastic, matte
    mt.alb = vec3(0.6, 0.605, 0.61);
    mt.rough = 0.55;
  } else if (m == M_FAN) {
    vec2 f = p.xy - vec2(0.0, ${M(n1.fan.y)});
    float ang = atan(f.y, f.x);
    float blades = 0.5 + 0.5 * sin(ang * 9.0 + length(f) * 0.35);
    mt.alb = vec3(0.012) + vec3(0.02) * blades * smoothstep(5.0, 7.0, length(f));
    mt.rough = 0.5;
  } else if (m == M_NOZZLE) {
    mt.metal = 1.0;
    mt.f0 = vec3(0.55, 0.53, 0.5);
    mt.alb = mt.f0;
    mt.rough = 0.35;
  }
  float ao = head ? mHeadAO(p, n) : mInAO(p, n);
  // the room's light through the door: from the front, a little from above
  vec3 lr = normalize(vec3(0.15, 0.75, 1.0));
  float room = uLight > 0.5 ? 0.7 : 1.6;
  vec3 E = vec3(0.28, 0.285, 0.3) * room * (0.35 + 0.65 * max(dot(n, lr), 0.0)) * ao;
  E += vec3(0.06) * ao;
  vec3 spec = vec3(0.0);
  vec3 F0 = mt.f0;
  if (uLight > 0.5) {
    vec3 l = LED_P - p;
    float dist = length(l);
    l /= dist;
    float sh = dot(n, l) > -0.05 ? (head ? mHeadShadow(p + n * 0.6, l, dist - 6.0, 9.0) : mInShadow(p + n * 0.6, l, dist - 6.0, 9.0)) : 0.0;
    float fall = 1.0 / (1.0 + pow(dist / 240.0, 2.0));
    vec3 lc = vec3(3.6, 3.5, 3.3) * fall;
    E += lc * max(dot(n, l), 0.0) * sh;
    // light bouncing round the black chamber
    E += vec3(0.14) * ao;
    spec += ggx(n, vv, l, mt.rough, F0) * lc * max(dot(n, l), 0.0) * sh;
  }
  float nv = max(dot(n, vv), 1e-3);
  vec3 F = F0 + (max(vec3(1.0 - mt.rough), F0) - F0) * pow(clamp(1.0 - nv, 0.0, 1.0), 5.0);
  vec3 col = mt.metal > 0.5 ? mt.f0 * E * 0.35 : mt.alb * E * (1.0 - F);
  // a dim reflection of the room through the door
  col += F * vec3(0.12) * room * ao * (1.0 - mt.rough);
  col += spec + mt.emit;
  return col;
}

// ---- the floor ---------------------------------------------------------------------------------------
float mapOcc(vec3 p) {
  float d = rbox(p, ${c1(0,g1.h/2,0)}, ${c1(g1.hw,g1.h/2-2,g1.hd)}, ${M(g1.r)});
  if (uAms > 0.5) d = min(d, rbox(p, ${c1(0,k.y0+(k.base+k.rim+k.dome)/2,0)}, ${c1(k.hw,(k.base+k.rim+k.dome)/2,k.hd)}, 20.0));
  return d;
}
float floorShade(vec3 ro, vec3 rd) {
  if (rd.y >= 0.0) return 0.0;
  float t = -ro.y / rd.y;
  vec3 p = ro + rd * t;
  // soft shadow toward the key light
  float res = 1.0;
  float tt = 1.0;
  vec3 l = keyDir();
  for (int i = 0; i < 48; i++) {
    float h = mapOcc(p + l * tt);
    res = min(res, 8.0 * h / tt);
    if (res < 0.002) break;
    tt += clamp(h, 1.0, 60.0);
    if (tt > 900.0) break;
  }
  float sh = clamp(res, 0.0, 1.0);
  float occ = 0.0;
  for (int i = 0; i < 5; i++) {
    float hh = 3.0 + 14.0 * float(i) + 4.0 * float(i) * float(i);
    float d = mapOcc(p + vec3(0.0, hh, 0.0));
    occ += clamp((hh - d) / hh, 0.0, 1.0) * (1.0 - 0.12 * float(i));
  }
  occ = clamp(occ / 3.4, 0.0, 1.0);
  // the long shadow the key light throws fades out near the printer, before the stage's edge
  float far = sdBox2(p.xz, vec2(${M(g1.hw)}, ${M(g1.hd)}));
  return clamp(0.45 * (1.0 - sh) * smoothstep(150.0, 20.0, far) + 0.6 * occ, 0.0, 1.0);
}

vec3 tonemap(vec3 x) {
  x *= uDark > 0.5 ? 1.08 : 1.25;
  vec3 c = (x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14);
  return pow(clamp(c, 0.0, 1.0), vec3(1.0 / 2.2));
}

void main() {
  vec3 ro;
  vec3 rd;
  float pix;
  rayFor(gl_FragCoord.xy, ro, rd, pix);
  if (uLayer < 0.5) {
    gl_FragColor = vec4(0.0, 0.0, 0.0, floorShade(ro, rd) * (uDark > 0.5 ? 0.8 : 0.55));
    return;
  }
  if (uLayer < 1.5) {
    // the chamber: only what shows through the door's glass
    float zg = ${M(k2-U0.inset)};
    if (rd.z >= 0.0) {
      gl_FragColor = vec4(0.0);
      return;
    }
    float t0 = (zg - ro.z) / rd.z;
    vec3 g = ro + rd * t0;
    if (abs(g.x) > ${M(H1.x1+1)} || g.y < ${M(H1.y0-1)} || g.y > ${M(H1.y1+1)}) {
      gl_FragColor = vec4(0.0);
      return;
    }
    vec2 h = mIn(ro, rd, t0, t0 + 900.0, pix);
    if (h.y <= 0.0) {
      gl_FragColor = vec4(vec3(0.01), 1.0);
      return;
    }
    vec3 p = ro + rd * h.x;
    vec3 n = mInN(p, max(0.02, pix * h.x * 0.5));
    gl_FragColor = vec4(tonemap(shadeIn(p, n, rd, h.y, pix, false)), 1.0);
    return;
  }
  if (uLayer < 2.5) {
    vec2 h = mHead(ro, rd, 1.0, 9000.0, pix);
    if (h.y <= 0.0) {
      gl_FragColor = vec4(0.0);
      return;
    }
    vec3 p = ro + rd * h.x;
    vec3 n = mHeadN(p, max(0.02, pix * h.x * 0.5));
    gl_FragColor = vec4(tonemap(shadeIn(p, n, rd, h.y, pix, true)), 1.0);
    return;
  }
  // the body, seeing through the AMS's smoked base, its dome and the spools' flanges
  vec3 acc = vec3(0.0);
  float trans = 1.0;
  float t = 1.0;
  for (int k = 0; k < 5; k++) {
    vec2 h = mBody(ro, rd, t, 9000.0, pix);
    if (h.y <= 0.0) break;
    vec3 p = ro + rd * h.x;
    // anything inside the door's opening is the chamber's
    if (p.z < ${M(k2-U0.inset-.5)} && abs(p.x) < ${M(H1.x1+.5)} && p.y > ${M(H1.y0-.5)} && p.y < ${M(H1.y1+.5)}) break;
    vec3 n = mBodyN(p, max(0.02, pix * h.x * 0.5));
    if (h.y == M_SMOKE || h.y == M_CLEAR || h.y == M_FLANGE) {
      vec4 c = shadeClear(p, n, rd, h.y);
      acc += trans * c.rgb;
      trans *= c.a;
      if (trans < 0.02) break;
      t = h.x + min(30.0, 3.6 / max(0.12, abs(dot(rd, n))));
    } else {
      acc += trans * shadeBody(p, n, rd, h.y, pix);
      trans = 0.0;
      break;
    }
  }
  float a = 1.0 - trans;
  if (a <= 0.001) {
    gl_FragColor = vec4(0.0);
    return;
  }
  // premultiplied: what lies behind (the card) shows through what's left
  vec3 c = tonemap(acc / a) * a;
  if (uLayer > 3.5 && uLayer < 4.5) c = mix(c, vec3(1.0, 0.45, 0.35) * a, 0.35);
  gl_FragColor = vec4(c, a);
}
`,vd={floor:0,chamber:1,head:2,body:3,trace:4,ams:5},yr=new T5("bambu",fd,["uDark","uLayer","uBedY","uPrint","uPrintCol","uLight","uAms","uS0","uS1","uS2","uS3","uSpoolR","uExt"]),k4=()=>yr.available(),qn=C=>yr.onRestore(C);function O4(C,i,e,t,r,o,a,H=!0){return yr.draw(C,(n,V)=>{n.uniform1f(V.uDark,i.dark?1:0),n.uniform1f(V.uLayer,vd[e]),n.uniform1f(V.uBedY,i.bedY),n.uniform3f(V.uPrint,i.printH,i.printTotal,i.print?1:0),n.uniform3f(V.uPrintCol,...i.printCol),n.uniform1f(V.uLight,i.light?1:0),n.uniform1f(V.uAms,i.ams?1:0);let s=L=>i.spools[L]??{col:[.5,.5,.5],r:0};n.uniform3f(V.uS0,...s(0).col),n.uniform3f(V.uS1,...s(1).col),n.uniform3f(V.uS2,...s(2).col),n.uniform3f(V.uS3,...s(3).col),n.uniform4f(V.uSpoolR,s(0).r,s(1).r,s(2).r,s(3).r),n.uniform4f(V.uExt,...i.ext.col,i.ext.r)},t,r,o,a,H)}function Sr(C,i=[.5,.5,.5]){let e=/^#?([0-9a-f]{6})/i.exec(C??"");if(!e)return i;let t=parseInt(e[1],16),r=o=>{let a=o/255;return a<=.04045?a/12.92:Math.pow((a+.055)/1.055,2.4)};return[r(t>>16&255),r(t>>8&255),r(t&255)]}var k3=C=>C.getContext("2d");function xd(C){let i=1/0,e=-1/0,t=1/0,r=-1/0;for(let o of[-n1.hw-2,n1.lidar.x1+2])for(let a of[O2-2,n1.y1+2])for(let H of[n1.z0-2,n1.z1+2]){let[n,V]=W1(C,[o,a,H]);i=Math.min(i,n),e=Math.max(e,n),t=Math.min(t,V),r=Math.max(r,V)}return{x:Math.floor(i-2),y:Math.floor(t-2),w:Math.ceil(e-i+4),h:Math.ceil(r-t+4)}}var gd=C=>$2(C,[0,(n1.y0+n1.y1)/2,0]);function bd(C,i,e,t){let r=Math.max(0,Math.min(100,e))*Math.PI/180,o=k2-U0.inset,a=H1.x1-H1.x0,H=(w,Z,$=0)=>{let T=[H1.x0+w*Math.cos(r)-$*Math.sin(r),Z,o+w*Math.sin(r)+$*Math.cos(r)],z=W1(i,T);return[z[0],z[1]]},n=(w,Z,$,T)=>{let z=[H(w,$),H(Z,$),H(Z,T),H(w,T)];C.moveTo(z[0][0],z[0][1]);for(let D of z.slice(1))C.lineTo(D[0],D[1]);C.closePath()},V=H(0,H1.y1),s=H(0,H1.y0),L=U0.frit,l=Math.sin(r);C.save(),C.beginPath(),n(L,a-L,H1.y0+L,H1.y1-L),C.fillStyle=`rgba(9, 10, 12, ${(.42+.4*l).toFixed(3)})`,C.fill(),C.beginPath(),n(0,a,H1.y0,H1.y1),n(L,a-L,H1.y0+L,H1.y1-L),C.fillStyle="#0d0e10",C.fill("evenodd"),C.beginPath(),n(0,a,H1.y0,H1.y1),C.clip();let d=t?.55:1,p=C.createLinearGradient(0,V[1],0,s[1]);p.addColorStop(0,`rgba(255,255,255,${((.13+.12*l)*d).toFixed(3)})`),p.addColorStop(.45,`rgba(255,255,255,${((.05+.1*l)*d).toFixed(3)})`),p.addColorStop(1,`rgba(255,255,255,${((.025+.08*l)*d).toFixed(3)})`),C.fillStyle=p,C.fillRect(V[0]-400,V[1]-10,1200,s[1]-V[1]+20);let c=H(a*.3,H1.y1),m=H(a*.75,H1.y0),f=C.createLinearGradient(c[0],c[1],m[0],m[1]);f.addColorStop(0,"rgba(255,255,255,0)"),f.addColorStop(.42,"rgba(255,255,255,0)"),f.addColorStop(.5,`rgba(255,255,255,${(.045*d).toFixed(3)})`),f.addColorStop(.62,"rgba(255,255,255,0)"),f.addColorStop(1,"rgba(255,255,255,0)"),C.fillStyle=f,C.fillRect(V[0]-400,V[1]-10,1200,s[1]-V[1]+20),C.restore();let u=$2(i,[H1.x0,200,o]);for(let[w,Z]of U0.hinges){let $=H(w-H1.x0,Z,.5),T=U0.hingeR*u;C.beginPath(),C.ellipse($[0],$[1],Math.max(.3,T*Math.cos(r)),T,0,0,Math.PI*2),C.fillStyle="#060607",C.fill(),C.beginPath(),C.ellipse($[0]-T*.25*Math.cos(r),$[1]-T*.3,Math.max(.2,T*.45*Math.cos(r)),T*.3,0,0,Math.PI*2),C.fillStyle="rgba(255,255,255,0.12)",C.fill()}let x=Z4.x-H1.x0,A=H(x,Z4.y,Z4.proud*.6),h=Z4.w/2*u*Math.max(.12,Math.cos(r)),y=Z4.h/2*u;C.save(),C.shadowColor="rgba(0,0,0,0.35)",C.shadowBlur=2.5*u,C.shadowOffsetY=1.2*u,C.beginPath(),C.roundRect(A[0]-h,A[1]-y,h*2,y*2,Math.min(y,h));let _=C.createLinearGradient(0,A[1]-y,0,A[1]+y);_.addColorStop(0,"#b0b1b4"),_.addColorStop(.45,"#a6a8ab"),_.addColorStop(1,"#888a8e"),C.fillStyle=_,C.fill(),C.restore(),r<.6&&(C.fillStyle="rgba(34,36,40,0.85)",C.font=`600 ${(4.2*u).toFixed(2)}px "Segoe UI", Roboto, Helvetica, Arial, sans-serif`,C.textAlign="center",C.textBaseline="middle",C.fillText("Bambu Lab",A[0],A[1]+.2*u))}var h8=class h8{constructor(i){this.root=i;this.keys={floor:"",chamber:"",body:"",head:"",door:""};this.slow=!1;this.headAt="";this.amsKeys=new WeakMap;this.generation=0}reset(){this.keys={floor:"",chamber:"",body:"",head:"",door:""},this.headAt="",this.generation++}canvas(i){return this.root.querySelector(`canvas.${i}`)}density(i){let e=i.clientWidth;if(!e)return 0;let t=typeof window<"u"?Math.min(2.5,window.devicePixelRatio||1):1;return Math.max(.5,Math.min(3,e*t/S2[0]))}fit(){let i=h8.LAYERS.map(a=>this.canvas(a));if(i.some(a=>!a))return;let e=this.canvas("bl-obj"),t=this.density(e);if(!t)return;let r=Math.round(S2[0]*t),o=Math.round(S2[1]*t);if(e.width!==r||e.height!==o){for(let a of i)a.width=r,a.height=o;this.reset()}return[r,o,t]}ss(i,e,t,r){return i==="final"&&!this.slow?Math.min(2,Math.sqrt(22e5/(e*t))):Math.min(1,1.4/r)}paint(i,e,t){if(!k4())return!1;let r=this.fit();if(!r)return!0;let[o,a,H]=r,n={x:0,y:0,w:S2[0],h:S2[1]},V={x:0,y:0,w:o,h:a},s=t==="final",L=`${i.scale.toFixed(5)}|${i.cx.toFixed(2)}|${i.cy.toFixed(2)}`,l=`${o}|${e.dark}|${L}`,d=`${l}|${e.ams}|${t}`;if(d!==this.keys.floor){let u=k3(this.canvas("bl-floor"));if(!u)return!0;O4(i,e,"floor",n,H*(s?.5:.3),u,V),this.keys.floor=d}let p=u=>u.map(x=>x.toFixed(3)).join(","),c=`${l}|${e.ams}|${e.spools.map(u=>`${p(u.col)}:${u.r.toFixed(1)}`).join(";")}|${p(e.ext.col)}:${e.ext.r.toFixed(1)}|${t}`;if(c!==this.keys.body){let u=k3(this.canvas("bl-obj"));if(!u)return!0;let x=this.ss(t,o,a,H),A=performance.now();u.clearRect(0,0,o,a);let h=s?4:1,y=S2[1]/a;for(let _=0;_<h;_++){let w=Math.round(a*_/h),Z=Math.round(a*(_+1)/h),$=_>0?w-2:w,T=_<h-1?Z+2:Z;u.save(),u.beginPath(),u.rect(0,w,o,Z-w),u.clip(),O4(i,e,"body",{x:0,y:$*y,w:S2[0],h:(T-$)*y},H*x,u,{x:0,y:$,w:o,h:T-$},!1),u.restore()}s&&performance.now()-A>500&&(this.slow=!0),this.keys.body=c}let m=`${l}|${e.bedY.toFixed(1)}|${e.print?`${e.printH.toFixed(1)}/${e.printTotal.toFixed(1)}:${p(e.printCol)}`:"-"}|${e.light}|${t}`;if(m!==this.keys.chamber){let u=k3(this.canvas("bl-chamber"));if(!u)return!0;let x=performance.now();O4(i,e,"chamber",n,H*this.ss(t,o,a,H),u,V),s&&performance.now()-x>400&&(this.slow=!0),this.keys.chamber=m}let f=`${l}|${e.light}`;if(f!==this.keys.head){let u=xd(i),x=this.sprite??document.createElement("canvas"),A=H*Math.min(2,Math.max(1,2/H));x.width=Math.max(1,Math.round(u.w*A)),x.height=Math.max(1,Math.round(u.h*A));let h=k3(x);if(!h)return!0;O4(i,e,"head",u,A,h,{x:0,y:0,w:x.width,h:x.height}),this.sprite=x,this.spriteRegion=u,this.keys.head=f,this.headAt=""}return!0}paintAms(i,e){if(!k4())return;let t=i.clientWidth;if(!t)return;let r=typeof window<"u"?Math.min(2.5,window.devicePixelRatio||1):1,o=Math.max(.3,Math.min(3,t*r/m2[0])),a=Math.round(m2[0]*o),H=Math.round(m2[1]*o),n=x=>x.map(A=>A.toFixed(3)).join(","),V=`${this.generation}|${a}|${e.dark}|${e.spools.map(x=>`${n(x.col)}:${x.r.toFixed(1)}`).join(";")}`;if(i.width===a&&i.height===H&&this.amsKeys.get(i)===V)return;i.width=a,i.height=H;let s=k3(i);if(!s)return;let L=c8();s.clearRect(0,0,a,H);let[l]=W1(L,[-k.hw,k.y0,k.hd]),[d,p]=W1(L,[k.hw,k.y0,k.hd]);s.save(),s.setTransform(o,0,0,o,0,0);let c=(l+d)/2,m=(d-l)/2,f=s.createRadialGradient(c,p,0,c,p,m);f.addColorStop(0,`rgba(0,0,0,${e.dark?.5:.28})`),f.addColorStop(.75,`rgba(0,0,0,${e.dark?.28:.14})`),f.addColorStop(1,"rgba(0,0,0,0)"),s.translate(c,p-1),s.scale(1,.07),s.translate(-c,-(p-1)),s.fillStyle=f,s.fillRect(c-m,p-1-m,m*2,m*2),s.restore();let u=this.slow?1:Math.min(2,Math.sqrt(12e5/(a*H)));O4(L,e,"ams",{x:0,y:0,w:m2[0],h:m2[1]},o*u,s,{x:0,y:0,w:a,h:H},!1),this.amsKeys.set(i,V)}head(i,e){let t=this.fit();if(!t||!this.sprite||!this.spriteRegion)return;let[r,o,a]=t,H=`${r}|${e.toFixed(2)}|${this.keys.head}`;if(H===this.headAt)return;this.headAt=H;let n=k3(this.canvas("bl-head"));if(!n)return;n.clearRect(0,0,r,o);let V=this.spriteRegion,s=e*gd(i);n.imageSmoothingEnabled=!0,n.drawImage(this.sprite,(V.x+s)*a,V.y*a,V.w*a,V.h*a)}door(i,e,t){let r=this.fit();if(!r)return;let[o,a,H]=r,n=`${o}|${e.toFixed(2)}|${t}|${i.scale.toFixed(5)}|${i.cx.toFixed(2)}`;if(n===this.keys.door)return;this.keys.door=n;let V=k3(this.canvas("bl-door"));V&&(V.setTransform(1,0,0,1,0,0),V.clearRect(0,0,o,a),V.setTransform(H,0,0,H,0,0),bd(V,i,e,t),V.setTransform(1,0,0,1,0,0))}};h8.LAYERS=["bl-floor","bl-chamber","bl-head","bl-obj","bl-door"];var u8=h8;var R4="00M09A350100123",W=`x1c_${R4.toLowerCase()}`,jn=`${W}_externalspool`,_r={"AMS 2 Pro":65,"AMS HT":85,"AMS 3H":65},M0=C=>{let i=`${W}_ams_${C}`;return{trays:[1,2,3,4].map(e=>`sensor.${i}_tray_${e}`),humidityIndex:`sensor.${i}_humidity_index`,humidity:`sensor.${i}_humidity`,temp:`sensor.${i}_temperature`,status:`sensor.${i}_status`,active:`binary_sensor.${i}_active`,drying:`binary_sensor.${i}_drying`,dryLeft:`sensor.${i}_remaining_drying_time`}},yd=C=>`006E0B2A160044${C}`,T4=M0(1),Sd=()=>({status:`sensor.${W}_print_status`,stage:`sensor.${W}_current_stage`,progress:`sensor.${W}_print_progress`,remaining:`sensor.${W}_remaining_time`,start:`sensor.${W}_start_time`,end:`sensor.${W}_end_time`,layer:`sensor.${W}_current_layer`,layers:`sensor.${W}_total_layer_count`,nozzle:`sensor.${W}_nozzle_temperature`,nozzleT:`sensor.${W}_nozzle_target_temperature`,bed:`sensor.${W}_bed_temperature`,bedT:`sensor.${W}_bed_target_temperature`,chamber:`sensor.${W}_chamber_temperature`,speed:`sensor.${W}_speed_profile`,speedSel:`select.${W}_printing_speed`,task:`sensor.${W}_task_name`,file:`sensor.${W}_gcode_filename`,weight:`sensor.${W}_print_weight`,length:`sensor.${W}_print_length`,activeTray:`sensor.${W}_active_tray`,coolingFan:`fan.${W}_cooling_fan`,auxFan:`fan.${W}_aux_fan`,chamberFan:`fan.${W}_chamber_fan`,light:`light.${W}_chamber_light`,pause:`button.${W}_pause`,resume:`button.${W}_resume`,stop:`button.${W}_stop`,door:`binary_sensor.${W}_door`,hms:`binary_sensor.${W}_hms_errors`,error:`binary_sensor.${W}_print_error`,online:`binary_sensor.${W}_online`,firmware:`binary_sensor.${W}_firmware`,cover:`image.${W}_cover_image`,camera:`camera.${W}_camera`,nozzleSet:`number.${W}_nozzle_target_temperature`,bedSet:`number.${W}_bed_target_temperature`,cameraSwitch:`switch.${W}_camera`,download:`sensor.${W}_model_download`,objects:`sensor.${W}_printable_objects`,skipped:`sensor.${W}_skipped_objects`,nozzleType:`sensor.${W}_nozzle_type`,nozzleSize:`sensor.${W}_nozzle_diameter`,plate:`sensor.${W}_print_bed_type`,extruder:`binary_sensor.${W}_extruder_filament`,heatbreak:`sensor.${W}_heatbreak_fan_speed`,timelapse:`binary_sensor.${W}_timelapse`,usage:`sensor.${W}_total_usage`,printerName:`sensor.${W}_printer_name`,printType:`sensor.${W}_print_type`,downloaded:`sensor.${W}_gcode_file_downloaded`,pick:`image.${W}_pick_image`,serial:`sensor.${W}_serial_number`,ip:`sensor.${W}_ip_address`,wifi:`sensor.${W}_wi_fi_signal`,lanMode:`binary_sensor.${W}_developer_lan_mode`,mqttEncryption:`binary_sensor.${W}_mqtt_encryption`,mqttMode:`sensor.${W}_mqtt_connection_mode`,sdcard:`sensor.${W}_sd_card_status`,refresh:`button.${W}_force_refresh`,trays:T4.trays,humidityIndex:T4.humidityIndex,humidity:T4.humidity,amsTemp:T4.temp,amsStatus:T4.status,amsActive:T4.active,ext:`sensor.${jn}_external_spool`,extActive:`binary_sensor.${jn}_active`}),_d=[{name:"Bambu PLA Basic",type:"PLA",color:"#FFFFFFFF",colorName:"Jade White",remain:82},{name:"Bambu PLA Basic",type:"PLA",color:"#00AE42FF",colorName:"Bambu Green",remain:64},{name:"Bambu PLA Matte",type:"PLA",color:"#0A2989FF",colorName:"Marine Blue",remain:35},{name:"Bambu PETG HF",type:"PETG",color:"#C12E1FFF",colorName:"Red",remain:96}],Zd=[[{name:"Bambu PLA Basic",type:"PLA",color:"#000000FF",colorName:"Black",remain:71},{name:"Bambu PLA Silk+",type:"PLA",color:"#E4BD68FF",colorName:"Gold",remain:48},{name:"Bambu PETG Translucent",type:"PETG",color:"#8FB4CCFF",colorName:"Translucent Light Blue",remain:88},void 0],[{name:"Bambu PLA Matte",type:"PLA",color:"#9D432CFF",colorName:"Terracotta",remain:57},{name:"Bambu PLA Matte",type:"PLA",color:"#61C680FF",colorName:"Grass Green",remain:22},{name:"Bambu PLA Basic",type:"PLA",color:"#F4EE2AFF",colorName:"Yellow",remain:90},{name:"Bambu PLA Basic",type:"PLA",color:"#8E9089FF",colorName:"Gray",remain:64}],[{name:"Bambu ABS",type:"ABS",color:"#FFFFFFFF",colorName:"White",remain:79},{name:"Bambu ABS",type:"ABS",color:"#000000FF",colorName:"Black",remain:33},void 0,void 0]],wd=C=>[_d,...Zd].slice(0,Math.max(0,Math.min(4,C))),Zr={name:"Generic TPU",type:"TPU",color:"#FF6A13FF",colorName:"Orange",remain:-1},y9={409:"Twisted hex vase"};function $d(C){let i=[...C].sort((r,o)=>r[0]-o[0]||r[1]-o[1]),e=(r,o,a)=>(o[0]-r[0])*(a[1]-r[1])-(o[1]-r[1])*(a[0]-r[0]),t=r=>{let o=[];for(let a of r){for(;o.length>=2&&e(o[o.length-2],o[o.length-1],a)<=0;)o.pop();o.push(a)}return o.slice(0,-1)};return[...t(i),...t([...i].reverse())]}function kd(C){if(typeof document>"u")return;let i=Object.entries(C).map(([L,l])=>({id:Number(L),vase:/vase/i.test(l)})).filter(L=>Number.isInteger(L.id)&&L.id>0);if(!i.length)return;let e=256,t=document.createElement("canvas");t.width=t.height=e;let r=t.getContext("2d");if(!r)return;let o=r.createImageData(e,e),a=[...i].sort((L,l)=>Number(l.vase)-Number(L.vase)),H=a.length<=2?a.length:a.length<=4?2:3,n=Math.ceil(a.length/H),V=1.4,s=(L,l,d)=>[e/2+L*V,e*.6-l*V*.42-d*V*.82];return a.forEach((L,l)=>{let d=Math.floor(l/H),p=Math.min(H,a.length-d*H),c=(l%H-(p-1)/2)*62,m=((n-1)/2-d)*70,f=[];if(L.vase)for(let h=0;h<6;h++){let y=h*Math.PI/3,_=y+Math.PI/6;f.push(s(c+22*Math.cos(y),m+22*Math.sin(y),0),s(c+22*Math.cos(_),m+22*Math.sin(_),64))}else for(let[h,y,_]of[[-17,-6,0],[17,-6,0],[17,6,0],[-17,6,0],[-17,-6,10],[17,-6,10],[17,6,10],[-17,6,10]])f.push(s(c+h,m+y,_));let u=$d(f),x=u.map(h=>h[0]),A=u.map(h=>h[1]);for(let h=Math.max(0,Math.floor(Math.min(...A)));h<Math.min(e,Math.ceil(Math.max(...A)));h++)for(let y=Math.max(0,Math.floor(Math.min(...x)));y<Math.min(e,Math.ceil(Math.max(...x)));y++){let _=y+.5,w=h+.5,Z=u.map((T,z)=>{let D=u[(z+1)%u.length];return(D[0]-T[0])*(w-T[1])-(D[1]-T[1])*(_-T[0])});if(!Z.every(T=>T>=0)&&!Z.every(T=>T<=0))continue;let $=(h*e+y)*4;o.data[$]=L.id&255,o.data[$+1]=L.id>>8&255,o.data[$+2]=L.id>>16&255,o.data[$+3]=255}}),r.putImageData(o,0,0),t.toDataURL("image/png")}var Od={name:"Empty",type:"Empty",color:"#00000000",remain:-1};function Kn(C,i,e){let t=i??Od;return{slot:C,active:e,empty:!i,color:t.color,color_name:i?.colorName??"",name:t.name,type:t.type,remain:t.remain,remain_enabled:!0,remaining_weight_g:i&&i.remain>=0?Math.round(i.remain*10):null,tray_weight:i?1e3:0,nozzle_temp_min:i?i.type==="PETG"?230:190:0,nozzle_temp_max:i?i.type==="PETG"?260:230:0,filament_diameter:1.75}}var wr=[["heatbed_preheating",6],["auto_bed_leveling",9],["heating_hotend",5],["changing_filament",6]],Qn={silent:.5,standard:1,sport:1.24,ludicrous:1.66};function Yn(C={}){let i=Sd(),e=`X1C_${R4}`,t=S=>`${e} ${S}`,r=(S,O={})=>({translation_key:S,...O}),o={entity_category:"diagnostic"},a=(S,O,F={})=>({translation_key:O,device_id:`demo_bambu_ams${S}`,...F}),H=S=>({translation_key:S,device_id:"demo_bambu_ext"}),n=wd(C.ams??1),V=n.map((S,O)=>C.amsModels?.[O]??"AMS"),s=n.map(()=>0),L=n.map(()=>0),l=[27.4,26.8,27.9,26.5],d=n.map(()=>0),p=432,c=C.simulate?"printing":"idle",m=C.simulate?187:0,f=0,u=0,x=0,A="standard",h=1,y=!0,_=C.simulate?220:27,w=C.simulate?55:25,Z=()=>Math.max(0,Math.round((p-m)*11.6/60/(Qn[A]??1))),$=[{entity_id:i.status,state:c==="printing"?"running":"idle",attributes:{friendly_name:t("Print status"),icon:"mdi:list-status"},reg:r("print_status")},{entity_id:i.stage,state:c==="printing"?"printing":"idle",attributes:{friendly_name:t("Current stage"),device_class:"enum",icon:"mdi:file-tree"},reg:r("stage")},{entity_id:i.progress,state:String(Math.round(m/p*100)),attributes:{friendly_name:t("Print progress"),unit_of_measurement:"%",state_class:"measurement"},reg:r("print_progress")},{entity_id:i.remaining,state:String(Z()),attributes:{friendly_name:t("Remaining time"),device_class:"duration",unit_of_measurement:"min"},reg:r("remaining_time")},{entity_id:i.start,state:new Date(Date.now()-52*6e4).toISOString(),attributes:{friendly_name:t("Start time"),device_class:"timestamp"},reg:r("start_time")},{entity_id:i.end,state:new Date(Date.now()+Z()*6e4).toISOString(),attributes:{friendly_name:t("End time"),device_class:"timestamp"},reg:r("end_time")},{entity_id:i.layer,state:String(m),attributes:{friendly_name:t("Current layer"),state_class:"measurement"},reg:r("current_layer")},{entity_id:i.layers,state:String(p),attributes:{friendly_name:t("Total layer count"),state_class:"measurement"},reg:r("total_layers")},...[[i.nozzle,"nozzle_temp","Nozzle temperature",_],[i.nozzleT,"target_nozzle_temp","Nozzle target temperature",C.simulate?220:0],[i.bed,"bed_temp","Bed temperature",w],[i.bedT,"target_bed_temp","Bed target temperature",C.simulate?55:0],[i.chamber,"chamber_temp","Chamber temperature",C.simulate?34:24]].map(([S,O,F,J])=>({entity_id:S,state:String(J),attributes:{friendly_name:t(F),device_class:"temperature",unit_of_measurement:"\xB0C",state_class:"measurement"},reg:r(O)})),{entity_id:i.speed,state:A,attributes:{friendly_name:t("Speed profile"),device_class:"enum",options:["silent","standard","sport","ludicrous"]},reg:r("speed_profile")},{entity_id:i.speedSel,state:C.simulate?A:"unavailable",attributes:{friendly_name:t("Printing speed"),options:["silent","standard","sport","ludicrous"],icon:"mdi:speedometer"},reg:r("printing_speed")},{entity_id:i.task,state:C.simulate?"Twisted hex vase":"",attributes:{friendly_name:t("Task name")},reg:r("subtask_name")},{entity_id:i.file,state:C.simulate?"/data/Metadata/plate_1.gcode":"",attributes:{friendly_name:t("Gcode filename")},reg:r("gcode_file")},{entity_id:i.weight,state:"86.4",attributes:{friendly_name:t("Print weight"),device_class:"weight",unit_of_measurement:"g",state_class:"measurement"},reg:r("print_weight")},{entity_id:i.length,state:"28.94",attributes:{friendly_name:t("Print length"),device_class:"distance",unit_of_measurement:"m",state_class:"measurement"},reg:r("print_length")},{entity_id:i.activeTray,state:"none",attributes:{friendly_name:t("Active tray")},reg:r("active_tray")},{entity_id:i.coolingFan,state:C.simulate?"on":"off",attributes:{friendly_name:t("Cooling fan"),percentage:C.simulate?100:0,percentage_step:10},reg:r("cooling_fan")},{entity_id:i.auxFan,state:C.simulate?"on":"off",attributes:{friendly_name:t("Aux fan"),percentage:C.simulate?70:0,percentage_step:10},reg:r("aux_fan")},{entity_id:i.chamberFan,state:C.simulate?"on":"off",attributes:{friendly_name:t("Chamber fan"),percentage:C.simulate?30:0,percentage_step:10},reg:r("chamber_fan")},{entity_id:i.light,state:"on",attributes:{friendly_name:t("Chamber light"),color_mode:"onoff",supported_color_modes:["onoff"]},reg:r("chamber_light")},{entity_id:i.pause,state:C.simulate?"unknown":"unavailable",attributes:{friendly_name:t("Pause"),icon:"mdi:pause"},reg:r("pause")},{entity_id:i.resume,state:"unavailable",attributes:{friendly_name:t("Resume"),icon:"mdi:play"},reg:r("resume")},{entity_id:i.stop,state:C.simulate?"unknown":"unavailable",attributes:{friendly_name:t("Stop"),icon:"mdi:stop"},reg:r("stop")},{entity_id:i.door,state:"off",attributes:{friendly_name:t("Door"),device_class:"door"},reg:r("door_open",o)},{entity_id:i.hms,state:"off",attributes:{friendly_name:t("HMS errors"),device_class:"problem",Count:0},reg:r("hms_errors",o)},{entity_id:i.error,state:"off",attributes:{friendly_name:t("Print error"),device_class:"problem"},reg:r("print_error",o)},{entity_id:i.online,state:"on",attributes:{friendly_name:t("Online"),device_class:"running"},reg:r("online",o)},{entity_id:i.firmware,state:"off",attributes:{friendly_name:t("Firmware"),device_class:"update"},reg:r("firmware_update",o)},{entity_id:i.cover,state:new Date().toISOString(),attributes:{friendly_name:t("Cover image")},reg:r("cover_image")},{entity_id:i.camera,state:"idle",attributes:{friendly_name:t("Camera"),frontend_stream_type:"web_rtc"},reg:r("camera")},{entity_id:i.nozzleSet,state:C.simulate?"220":"0",attributes:{friendly_name:t("Nozzle target temperature"),min:0,max:320,step:1,mode:"box",unit_of_measurement:"\xB0C",device_class:"temperature"},reg:r("target_nozzle_temperature")},{entity_id:i.bedSet,state:C.simulate?"55":"0",attributes:{friendly_name:t("Bed target temperature"),min:0,max:120,step:1,mode:"box",unit_of_measurement:"\xB0C",device_class:"temperature"},reg:r("target_bed_temperature")},{entity_id:i.cameraSwitch,state:"on",attributes:{friendly_name:t("Camera"),icon:"mdi:video"},reg:r("camera",{entity_category:"config"})},{entity_id:i.download,state:"100",attributes:{friendly_name:t("Model download"),unit_of_measurement:"%",state_class:"measurement",icon:"mdi:percent"},reg:r("model_download_percentage")},{entity_id:i.objects,state:String(C.simulate?Object.keys(y9).length:0),attributes:{friendly_name:t("Printable objects"),state_class:"measurement",icon:"mdi:cube-unfolded",objects:C.simulate?{...y9}:{}},reg:r("printable_objects")},{entity_id:i.skipped,state:"0",attributes:{friendly_name:t("Skipped objects"),state_class:"measurement",icon:"mdi:cube-unfolded",objects:[]},reg:r("skipped_objects")},{entity_id:i.nozzleType,state:"hardened_steel",attributes:{friendly_name:t("Nozzle type"),icon:"mdi:printer-3d-nozzle"},reg:r("nozzle_type")},{entity_id:i.nozzleSize,state:"0.4",attributes:{friendly_name:t("Nozzle diameter"),device_class:"distance",unit_of_measurement:"mm",icon:"mdi:printer-3d-nozzle"},reg:r("nozzle_diameter")},{entity_id:i.plate,state:"textured_plate",attributes:{friendly_name:t("Print bed type"),icon:"mdi:file"},reg:r("print_bed_type")},{entity_id:i.extruder,state:C.simulate?"on":"off",attributes:{friendly_name:t("Extruder filament")},reg:r("extruder_filament_state")},{entity_id:i.heatbreak,state:C.simulate?"100":"0",attributes:{friendly_name:t("Heatbreak fan speed"),unit_of_measurement:"%",state_class:"measurement",icon:"mdi:fan"},reg:r("heatbreak_fan_speed")},{entity_id:i.timelapse,state:"off",attributes:{friendly_name:t("Timelapse"),device_class:"running",icon:"mdi:camera"},reg:r("timelapse")},{entity_id:i.usage,state:"1286",attributes:{friendly_name:t("Total usage"),device_class:"duration",unit_of_measurement:"h",state_class:"total_increasing",icon:"mdi:clock"},reg:r("total_usage_hours",o)},{entity_id:i.printType,state:C.simulate?"local":"idle",attributes:{friendly_name:t("Print type"),device_class:"enum",options:["cloud","local","idle","unknown"],icon:"mdi:file"},reg:r("print_type")},{entity_id:i.downloaded,state:"Twisted hex vase.gcode",attributes:{friendly_name:t("Gcode file downloaded"),icon:"mdi:file"},reg:r("gcode_file_downloaded")},{entity_id:i.pick,state:C.simulate?new Date().toISOString():"unavailable",attributes:{friendly_name:t("Pick image"),access_token:"demo",entity_picture:C.simulate?kd(y9):void 0},reg:r("pick_image")},{entity_id:i.serial,state:R4,attributes:{friendly_name:t("Serial number"),icon:"mdi:barcode"},reg:r("serial",o)},{entity_id:i.ip,state:"192.168.1.47",attributes:{friendly_name:t("IP address"),icon:"mdi:ip-network"},reg:r("ip_address",o)},{entity_id:i.wifi,state:"-54",attributes:{friendly_name:t("Wi-Fi signal"),device_class:"signal_strength",unit_of_measurement:"dBm",state_class:"measurement"},reg:r("wifi_signal",o)},{entity_id:i.lanMode,state:C.signed?"off":"on",attributes:{friendly_name:t("Developer LAN mode"),device_class:"running"},reg:r("developer_lan_mode",o)},{entity_id:i.mqttEncryption,state:"on",attributes:{friendly_name:t("MQTT encryption"),device_class:"running"},reg:r("mqtt_encryption",o)},{entity_id:i.mqttMode,state:"local",attributes:{friendly_name:t("MQTT connection mode"),device_class:"enum",options:["bambu_cloud","local"]},reg:r("mqtt_mode",o)},{entity_id:i.sdcard,state:"normal",attributes:{friendly_name:t("SD card status"),device_class:"enum",options:["missing","normal","abnormal","readonly","not_applicable"],icon:"mdi:sd"},reg:r("sdcard_status",o)},{entity_id:i.refresh,state:"unknown",attributes:{friendly_name:t("Force refresh"),icon:"mdi:refresh"},reg:r("refresh",o)},...C.printerName?[{entity_id:i.printerName,state:C.printerName,attributes:{friendly_name:t("Printer name")},reg:r("printer_name")}]:[],...n.flatMap((S,O)=>{let F=O+1,J=M0(F),q=`${e}_AMS_${F}`;return[...S.map((V1,N)=>({entity_id:J.trays[N],state:V1?V1.name:"Empty",attributes:{friendly_name:`${q} Tray ${N+1}`,icon:"mdi:printer-3d-nozzle",...Kn(N+1,V1,C.simulate===!0&&O*4+N===h)},reg:a(F,"tray",{translation_placeholders:{tray_number:String(N+1)}})})),{entity_id:J.humidityIndex,state:String([2,1,3,2][O]),attributes:{friendly_name:`${q} Humidity index`,state_class:"measurement"},reg:a(F,"humidity_index")},{entity_id:J.humidity,state:String([23,17,31,26][O]),attributes:{friendly_name:`${q} Humidity`,device_class:"humidity",unit_of_measurement:"%",state_class:"measurement"},reg:a(F,"humidity")},{entity_id:J.temp,state:String(l[O]),attributes:{friendly_name:`${q} Temperature`,device_class:"temperature",unit_of_measurement:"\xB0C",state_class:"measurement"},reg:a(F,"ams_temp")},{entity_id:J.status,state:C.simulate&&Math.floor(h/4)===O?"filament_loaded":"idle",attributes:{friendly_name:`${q} Status`,device_class:"enum",icon:"mdi:swap-horizontal"},reg:a(F,"ams_status")},{entity_id:J.active,state:C.simulate&&Math.floor(h/4)===O?"on":"off",attributes:{friendly_name:`${q} Active`,device_class:"running"},reg:a(F,"active_ams")},..._r[V[O]]?[{entity_id:J.drying,state:"off",attributes:{friendly_name:`${q} Drying`,device_class:"running",icon:"mdi:heat-wave"},reg:a(F,"drying")},{entity_id:J.dryLeft,state:"0.000",attributes:{friendly_name:`${q} Remaining drying time`,device_class:"duration",unit_of_measurement:"h",icon:"mdi:fan-clock"},reg:a(F,"remaining_drying_time")}]:[]]}),{entity_id:i.ext,state:Zr.name,attributes:{friendly_name:`${e}_ExternalSpool External spool`,icon:"mdi:printer-3d-nozzle",...Kn(0,Zr,!1)},reg:H("external_spool")},{entity_id:i.extActive,state:"off",attributes:{friendly_name:`${e}_ExternalSpool Active`,device_class:"running"},reg:H("active_ams")}],T=new Set([i.coolingFan,i.auxFan,i.chamberFan,i.pause,i.resume,i.stop,i.refresh,i.nozzleSet,i.bedSet,i.speedSel]),z=n.map(S=>S.map(O=>O?{...O}:void 0)),D=z.flatMap((S,O)=>S.map((F,J)=>F?O*4+J:-1)).filter(S=>S>=0),X=S=>{let O=c==="printing"||c==="prepare";S.set(i.pause,O?"unknown":"unavailable"),S.set(i.resume,c==="paused"?"unknown":"unavailable"),S.set(i.stop,O||c==="paused"?"unknown":"unavailable"),S.set(i.speedSel,O?A:"unavailable")},j=(S,O)=>{z.forEach((J,q)=>{let V1=M0(q+1),N=typeof O=="number"&&Math.floor(O/4)===q;J.forEach((p1,A1)=>S.set(V1.trays[A1],void 0,{active:O===q*4+A1})),S.set(V1.active,N?"on":"off"),S.set(V1.status,N?"filament_loaded":"idle")}),S.set(i.ext,void 0,{active:O==="ext"}),S.set(i.extActive,O==="ext"?"on":"off");let F=O==="ext"?Zr:O!==void 0?z[Math.floor(O/4)]?.[O%4]:void 0;if(F&&O!==void 0){let[J,q]=O==="ext"?[255,0]:[Math.floor(O/4),O%4];S.set(i.activeTray,F.name,{ams_index:J,tray_index:q,color:F.color,name:F.name,type:F.type,remain:F.remain,color_name:F.colorName})}else S.set(i.activeTray,"none",{ams_index:void 0,tray_index:void 0,color:void 0,name:void 0,type:void 0,remain:void 0});S.set(i.extruder,F?"on":"off")},d1=S=>{let O=c==="printing"?"running":c==="paused"?"pause":c==="prepare"?"prepare":c;S.set(i.status,O);let F=c==="printing"?"printing":c==="prepare"?wr[f][0]:c==="paused"?"paused_user":"idle";S.set(i.stage,F),S.set(i.layer,String(m)),S.set(i.progress,String(c==="finish"?100:Math.floor(m/p*100)));let J=c==="finish"||c==="idle"?0:Z();S.set(i.remaining,String(J)),(c==="printing"||c==="prepare")&&S.set(i.end,new Date(Date.now()+J*6e4).toISOString()),S.set(i.nozzle,_.toFixed(0)),S.set(i.bed,w.toFixed(0)),S.set(i.speed,A),X(S)},P=S=>{c="prepare",f=0,u=0,m=0,S.set(i.task,"Twisted hex vase"),S.set(i.file,"/data/Metadata/plate_1.gcode"),S.set(i.printType,"local"),S.set(i.start,new Date().toISOString()),S.set(i.objects,String(Object.keys(y9).length),{objects:{...y9}}),S.set(i.skipped,"0",{objects:[]}),S.set(i.nozzleT,"220"),S.set(i.bedT,"55"),S.set(i.nozzleSet,"220"),S.set(i.bedSet,"55"),S.set(i.coolingFan,"off",{percentage:0}),j(S,void 0)},K=(S,O)=>{c=O,x=0,S.set(i.nozzleT,"0"),S.set(i.bedT,"0"),S.set(i.nozzleSet,"0"),S.set(i.bedSet,"0"),S.set(i.coolingFan,"off",{percentage:0}),S.set(i.auxFan,"off",{percentage:0}),j(S,void 0)},E=(S,O)=>{if(!_r[V[O]])return;let F=M0(O+1);S.set(F.drying,s[O]>0?"on":"off"),S.set(F.dryLeft,(s[O]/60).toFixed(3)),S.set(F.temp,String(s[O]>0?d[O]:l[O]))};return{platform:"bambu_lab",device:i1("demo_bambu_x1c","Bambu Lab","X1C",e,{sw_version:"01.09.00.00",hw_version:"AP05",area_id:"workshop",serial_number:R4,identifiers:[["bambu_lab",R4]]}),extraDevices:[...n.map((S,O)=>i1(`demo_bambu_ams${O+1}`,"Bambu Lab",V[O],`${e}_AMS_${O+1}`,{sw_version:"00.00.06.49",hw_version:"AMS08",via_device_id:"demo_bambu_x1c",identifiers:[["bambu_lab",yd(O+1)]]})),i1("demo_bambu_ext","Bambu Lab","External Spool",`${e}_ExternalSpool`,{via_device_id:"demo_bambu_x1c",identifiers:[["bambu_lab",`${R4}_ExternalSpool`]]}),i1("demo_bambu_inventory","Bambu Lab","Filament Manager","Filament Inventory",{identifiers:[["bambu_lab","filament_inventory_demo"]]})],entities:C.signed?$.filter(S=>!T.has(S.entity_id)):$,service(S,O,F,J){let q=J.entity_id;if(x=Math.max(x,0),O==="button"&&F==="press"&&q===i.refresh)return!0;if(O==="button"&&F==="press")return q===i.pause&&(c==="printing"||c==="prepare")?c="paused":q===i.resume&&c==="paused"?c=m>0?"printing":"prepare":q===i.stop&&(c==="printing"||c==="paused"||c==="prepare")&&K(S,"failed"),d1(S),!0;if(O==="select"&&q===i.speedSel&&F==="select_option")return c!=="printing"||(A=String(J.option),d1(S)),!0;if(O==="light"&&q===i.light)return y=F==="turn_on"||F==="toggle"&&!y,S.set(i.light,y?"on":"off"),!0;if(O==="fan"){let V1=F==="set_percentage"?Number(J.percentage):F==="turn_on"?Number(J.percentage??100):0;return S.set(q,V1>0?"on":"off",{percentage:V1}),!0}if(O==="switch"&&q===i.cameraSwitch){let V1=F==="turn_on"||F==="toggle"&&S.get(i.cameraSwitch)?.state!=="on";return S.set(i.cameraSwitch,V1?"on":"off"),!0}if(O==="bambu_lab"){if(C.signed&&!["force_filament_sync","get_filament_data","clear_file_cache","delete_cached_file"].includes(F))return!0;let V1=c==="idle"||c==="finish"||c==="failed";if(F==="load_filament"&&V1){if(q===i.ext)j(S,"ext");else{let N=z.findIndex((A1,f1)=>M0(f1+1).trays.includes(q)),p1=N>=0?M0(N+1).trays.indexOf(q):-1;N>=0&&z[N][p1]&&j(S,N*4+p1)}return!0}if(F==="unload_filament"&&V1)return j(S,void 0),!0;if(F==="skip_objects"&&(c==="printing"||c==="paused")){let N=S.get(i.skipped)?.attributes.objects??[],p1=String(J.objects??"").split(",").map(f1=>Number(f1.trim())).filter(f1=>Number.isFinite(f1)&&f1>0),A1=[...new Set([...N,...p1])];return S.set(i.skipped,String(A1.length),{objects:A1}),!0}if(["move_axis","send_command","clear_file_cache","force_filament_sync"].includes(F))return!0;if(F==="extrude_retract")return{response:_>=170||J.force===!0?{Success:!0}:{Success:!1,Error:`Nozzle temperature too low to perform extrusion: ${Math.round(_)}\xBAC`}};if(F==="read_rfid"){let N=z.findIndex((p1,A1)=>M0(A1+1).trays.includes(q));return N>=0&&(L[N]=S.time+4,S.set(M0(N+1).status,"rfid_identifying")),!0}if(F==="start_filament_drying"||F==="stop_filament_drying"){let N=Number(/^demo_bambu_ams(\d+)$/.exec(String(J.device_id))?.[1])-1,p1=_r[V[N]];if(!p1)throw new Error("Select the AMS 2 Pro, AMS 3H or AMS HT device to dry, not the printer or another AMS.");if(F==="start_filament_drying"){let A1=Number(J.temp),f1=Number(J.duration);if(!(A1>=45&&A1<=p1)||!(f1>=1&&f1<=24))return!1;s[N]=f1*60,d[N]=A1}else s[N]=0;return E(S,N),!0}return!1}if(O==="number"&&F==="set_value"){let V1=Number(J.value);return q===i.nozzleSet?(S.set(i.nozzleSet,String(V1)),S.set(i.nozzleT,String(V1))):q===i.bedSet&&(S.set(i.bedSet,String(V1)),S.set(i.bedT,String(V1))),!0}return!1},tick(S,O){s.forEach((N,p1)=>{N<=0||(s[p1]=Math.max(0,N-O/60),E(S,p1))}),L.forEach((N,p1)=>{if(!N||S.time<N)return;L[p1]=0;let A1=c==="printing"&&Math.floor(h/4)===p1;S.set(M0(p1+1).status,A1?"filament_loaded":"idle")});let F=Number(S.get(i.nozzleT)?.state)||0,J=Number(S.get(i.bedT)?.state)||0;if(_+=Math.max(-1.5*O,Math.min(9*O,(Math.max(F,25)-_)*.5)),w+=Math.max(-.5*O,Math.min(1.8*O,(Math.max(J,24)-w)*.4)),S.set(i.heatbreak,_>50?"100":"0"),!C.simulate){S.set(i.nozzle,_.toFixed(0)),S.set(i.bed,w.toFixed(0));return}x+=O,c==="prepare"?(u+=O,u>=wr[f][1]&&(u=0,f++,f===3&&j(S,h),f>=wr.length&&(c="printing",m=1,S.set(i.coolingFan,"on",{percentage:100}),S.set(i.auxFan,"on",{percentage:70})))):c==="printing"?(S.get(i.activeTray)?.state==="none"&&j(S,h),m=Math.min(p,m+1.25*O*(Qn[A]??1)),m>=p&&(m=p,K(S,"finish"))):c==="finish"&&x>16||c==="failed"&&x>12?(c="idle",x=0,S.set(i.printType,"idle")):c==="idle"&&x>8&&(D.length&&(h=D[(D.indexOf(h)+1)%D.length]),P(S)),m=Math.round(m*100)/100;let q=Math.floor(m),V1=m;m=q,d1(S),m=V1}}}var Xn=["bambu_lab"];function Jn(C){return/bambu/.test(C.manufacturer)&&!/ams|external spool|hotend|purifier|rack|filament manager/.test(C.model)}var Td=/bed_level|auto_bed_leveling|scanning_bed_surface|measuring_surface|inspecting_first_layer|calibrating_micro_lidar|identifying_build_plate|check_plaform|calibrating_live_view/,Rd=/changing_filament|filament_loading|filament_unloading|cleaning_nozzle_tip|calibrating_extrusion|check_material|calibrating_cutter/,Pd={silent:.5,standard:1,sport:1.24,ludicrous:1.66},$r=["silent","standard","sport","ludicrous"],Fd={g:1,mg:0,kg:3,oz:2,lb:3},Bd={m:2,ft:1,yd:1,cm:0,mm:0,in:0,km:3,mi:3},Ed=300,Dd=110,zd=new Set(["idle","unknown","unavailable",""]),Id={rfid_identifying:"Identifying RFID",pulling_back_filament:"Pulling back current filament",checking_position:"Checking filament position"},eV={"AMS 2 Pro":65,"AMS HT":85,"AMS 3H":65},kr=170,tV=new Map;function rV(C){let i=tV.get(C);if(i)return i;i=[128,128,128];let e=document.createElement("canvas");e.width=e.height=1;let t=e.getContext("2d",{willReadFrequently:!0});if(t){t.fillStyle="#808080",t.fillStyle=C,t.fillRect(0,0,1,1);let r=t.getImageData(0,0,1,1).data;i=[r[0],r[1],r[2]]}return tV.set(C,i),i}function iV(C){if(C==="paused_user")return"Paused by user";let i=/^paused_(.+)$/.exec(C);return i?`Paused: ${i[1].replace(/_/g," ")}`:M5(C)}var S9=class extends v1{constructor(){super(...arguments);this.primaryRole="status";this.viewBox=S2;this.defaultName="Bambu Lab X1-Carbon";this.roleSpecs={status:{domains:["sensor"],keys:["print_status"],patterns:[/_print_status$/]},stage:{domains:["sensor"],keys:["stage"],patterns:[/_current_stage$/,/_stage$/]},progress:{domains:["sensor"],keys:["print_progress"],patterns:[/_print_progress$/]},remaining:{domains:["sensor"],keys:["remaining_time"],patterns:[/_remaining_time$/]},end_time:{domains:["sensor"],keys:["end_time"],patterns:[/_end_time$/]},layer:{domains:["sensor"],keys:["current_layer"],patterns:[/_current_layer$/]},total_layers:{domains:["sensor"],keys:["total_layers"],patterns:[/_total_layer_count$/,/_total_layers$/]},nozzle_target:{domains:["sensor"],keys:["target_nozzle_temp"],patterns:[/_nozzle_target_temperature$/]},nozzle:{domains:["sensor"],keys:["nozzle_temp"],patterns:[/_nozzle_temperature$/]},bed_target:{domains:["sensor"],keys:["target_bed_temp"],patterns:[/_bed_target_temperature$/]},bed:{domains:["sensor"],keys:["bed_temp"],patterns:[/_bed_temperature$/]},chamber:{domains:["sensor"],keys:["chamber_temp"],patterns:[/_chamber_temperature$/]},speed:{domains:["sensor"],keys:["speed_profile"],patterns:[/_speed_profile$/]},speed_select:{domains:["select"],keys:["printing_speed"],patterns:[/_printing_speed$/]},task:{domains:["sensor"],keys:["subtask_name"],patterns:[/_task_name$/]},weight:{domains:["sensor"],keys:["print_weight"],patterns:[/_print_weight$/]},length:{domains:["sensor"],keys:["print_length"],patterns:[/_print_length$/]},active_tray:{domains:["sensor"],keys:["active_tray"],patterns:[/_active_tray$/]},cooling_fan:{domains:["fan"],keys:["cooling_fan"],patterns:[/_cooling_fan$/]},aux_fan:{domains:["fan"],keys:["aux_fan"],patterns:[/_aux_fan$/]},chamber_fan:{domains:["fan"],keys:["chamber_fan"],patterns:[/_chamber_fan$/]},light:{domains:["light"],keys:["chamber_light"],patterns:[/_chamber_light$/]},pause:{domains:["button"],keys:["pause"],patterns:[/_pause$/]},resume:{domains:["button"],keys:["resume"],patterns:[/_resume$/]},stop:{domains:["button"],keys:["stop"],patterns:[/_stop$/]},door:{domains:["binary_sensor"],keys:["door_open"],deviceClasses:["door"],patterns:[/_door$/]},hms:{domains:["binary_sensor"],keys:["hms_errors"],patterns:[/_hms_errors$/]},error:{domains:["binary_sensor"],keys:["print_error"],patterns:[/_print_error$/]},online:{domains:["binary_sensor"],keys:["online"],patterns:[/_online$/]},firmware:{domains:["binary_sensor"],keys:["firmware_update"],patterns:[/_firmware$/]},cover:{domains:["image"],keys:["cover_image"],patterns:[/_cover_image$/]},camera:{domains:["camera"],keys:["camera"],patterns:[/_camera$/]},camera_switch:{domains:["switch"],keys:["camera"],patterns:[/^(?!.*image_sensor).*_camera$/]},nozzle_set:{domains:["number"],keys:["target_nozzle_temperature"],patterns:[/_nozzle_target_temperature$/]},bed_set:{domains:["number"],keys:["target_bed_temperature"],patterns:[/_bed_target_temperature$/]},start_time:{domains:["sensor"],keys:["start_time"],patterns:[/_start_time$/],deviceClasses:["timestamp"]},download:{domains:["sensor"],keys:["model_download_percentage"],patterns:[/_model_download(_percentage)?$/]},objects:{domains:["sensor"],keys:["printable_objects"],patterns:[/_printable_objects$/]},skipped:{domains:["sensor"],keys:["skipped_objects"],patterns:[/_skipped_objects$/]},nozzle_type:{domains:["sensor"],keys:["nozzle_type"],patterns:[/^(?!.*(left|right)_).*_nozzle_type$/]},nozzle_size:{domains:["sensor"],keys:["nozzle_diameter"],patterns:[/^(?!.*(left|right)_).*_nozzle_(diameter|size)$/]},plate:{domains:["sensor"],keys:["print_bed_type"],patterns:[/_print_bed_type$/]},extruder:{domains:["binary_sensor"],keys:["extruder_filament_state"],patterns:[/^(?!.*(left|right)_).*_extruder_filament(_state)?$/]},heatbreak_fan:{domains:["sensor"],keys:["heatbreak_fan_speed"],patterns:[/_heatbreak_fan(_speed)?$/]},timelapse:{domains:["binary_sensor"],keys:["timelapse"],patterns:[/_timelapse$/]},usage:{domains:["sensor"],keys:["total_usage_hours"],patterns:[/_total_usage(_hours)?$/]},printer_name:{domains:["sensor"],keys:["printer_name"],patterns:[/_printer_name$/]},print_type:{domains:["sensor"],keys:["print_type"],patterns:[/_print_type$/]},gcode_file:{domains:["sensor"],keys:["gcode_file"],patterns:[/_gcode_file(name)?$/]},gcode_downloaded:{domains:["sensor"],keys:["gcode_file_downloaded"],patterns:[/_gcode_file_downloaded$/]},pick_image:{domains:["image"],keys:["pick_image"],patterns:[/_pick_image$/]},serial:{domains:["sensor"],keys:["serial"],patterns:[/_serial(_number)?$/]},ip:{domains:["sensor"],keys:["ip_address"],patterns:[/_ip_address$/]},wifi:{domains:["sensor"],keys:["wifi_signal"],patterns:[/_wi_?fi_signal$/]},lan_mode:{domains:["binary_sensor"],keys:["developer_lan_mode"],patterns:[/_developer_lan_mode$/]},mqtt_encryption:{domains:["binary_sensor"],keys:["mqtt_encryption"],patterns:[/_mqtt_encryption$/]},mqtt_mode:{domains:["sensor"],keys:["mqtt_mode"],patterns:[/_mqtt_(connection_)?mode$/]},sdcard:{domains:["sensor"],keys:["sdcard_status"],patterns:[/_sd_?card(_status)?$/]},refresh:{domains:["button"],keys:["refresh"],patterns:[/_force_refresh$/]}};this.amsUnits=[];this.picking=!1;this.unloadArmed=0;this.skipOpen=!1;this.skipSel=new Set;this.skipArmed=0;this.lastDraft=0;this.headX=0;this.headTo=0;this.headV=120;this.headWait=0;this.moves=[];this.probeI=0;this.stopArmed=0;this.moveStep=10;this.drySet=new Map;this.gcode="";this.gcodeArmed=0;this.cacheType="all";this.cacheArmed=0;this.inventory=!1}static getConfigElement(){return document.createElement("bambu-x1-carbon-card-editor")}static getStubConfig(e){return P1(e,Xn,Jn)}getCardSize(){return 10+Math.ceil(this.rowUnits().length/2)*3}demoFixture(){return Yn({simulate:!0})}defaultDevice(e){let t=X1(e,Xn,Jn);return t.find(r=>/x1c|x1-carbon|x1 carbon/i.test(`${e.devices?.[r]?.model??""}`))??t[0]}disconnectedCallback(){super.disconnectedCallback(),this.unRestore?.(),this.unRestore=void 0,this.ro?.disconnect(),this.ro=void 0,this.stage=void 0}afterResolve(e){this.amsUnits=[],this.extId=void 0,this.extDevice=void 0,this.inventory=Object.values(e.devices??{}).some(H=>(H.identifiers??[]).some(([n,V])=>n==="bambu_lab"&&String(V).startsWith("filament_inventory_"))||H.model==="Filament Manager"&&/bambu/i.test(H.manufacturer??""));let t=this.deviceId?e.devices?.[this.deviceId]:void 0;if(!t)return;let r=t.name??"",o=Object.values(e.devices??{}).filter(H=>H.id!==t.id&&(H.via_device_id===t.id||!!r&&(H.name??"").startsWith(`${r}_`))),a=new Map;for(let H of Object.values(e.entities??{})){if(!H.device_id||!e.states[H.entity_id])continue;let n=a.get(H.device_id)??[];n.push({id:H.entity_id,key:H.translation_key,obj:H.entity_id.split(".")[1]??""}),a.set(H.device_id,n)}for(let H of o){let n=a.get(H.id)??[],V=H.model??"";if(/external spool/i.test(V)||/_externalspool/i.test(H.name??"")){let c=n.find(m=>m.id.startsWith("sensor.")&&(m.key==="external_spool"||/_external_spool$/.test(m.obj)))?.id;c&&!this.extId&&(this.extId=c,this.extDevice=H.id);continue}if(!/^ams/i.test(V)&&!/_ams_\d+$/i.test(H.name??""))continue;let s=n.filter(c=>c.id.startsWith("sensor.")&&(c.key==="tray"||/_tray_\d+$/.test(c.obj))).map(c=>({id:c.id,slot:Number(e.states[c.id]?.attributes.slot??/_tray_(\d+)$/.exec(c.obj)?.[1]??0)})).sort((c,m)=>c.slot-m.slot).map(c=>c.id),L=n.filter(c=>c.id.startsWith("sensor.")),l=(c,m)=>(L.find(f=>f.key===c)??L.find(f=>m.test(f.obj)))?.id,d=Number(/_ams_(\d+)$/i.exec(H.name??"")?.[1]??this.amsUnits.length+1),p=n.filter(c=>c.id.startsWith("binary_sensor."));this.amsUnits.push({device:H.id,index:d,model:V,trays:s,humidityIndex:l("humidity_index",/_humidity_index$/),humidity:l("humidity",/_humidity$/),temp:l("ams_temp",/_temperature$/),status:l("ams_status",/_status$/),serial:H.serial_number||H.identifiers?.find(([c])=>c==="bambu_lab")?.[1]||void 0,drying:(p.find(c=>c.key==="drying")??p.find(c=>/_drying$/.test(c.obj)))?.id,dryLeft:l("remaining_drying_time",/_remaining_drying_time$/)})}this.amsUnits.sort((H,n)=>H.index-n.index)}extraWatched(){let e=[];for(let t of this.amsUnits)e.push(...t.trays,...[t.humidityIndex,t.humidity,t.temp,t.status,t.drying,t.dryLeft].filter(r=>!!r));return this.extId&&e.push(this.extId),e}unitName(e){return`${e.model&&e.model!=="AMS"?e.model:"AMS"} ${e.index}`}unitReading(e,t=0){let r=e?this.h?.states[e]:void 0,o=r&&G(r)?parseFloat(r.state):NaN;if(!r||!Number.isFinite(o))return;let a=r.attributes.unit_of_measurement??"";return`${this.fmt(o,t)}${a?` ${a}`:""}`}unitStatus(e,t=!1){let r=e.status?this.h?.states[e.status]:void 0,o;if(r&&!zd.has(r.state)&&(t||r.state!=="filament_loaded")){let n=this.h?.formatEntityState?.(r);o=n&&n!==r.state?n:Id[r.state]??M5(r.state)}let a=this.unitDrying(e),H=a.on?a.left?`Drying, ${B5(a.left)} left`:"Drying":void 0;return[o,H].filter(Boolean).join(" \xB7 ")||void 0}unitDrying(e){let t=e.dryLeft?S4(this.h?.states[e.dryLeft]):void 0;return{on:e.drying?this.h?.states[e.drying]?.state==="on":(t??0)>0,left:t}}spool(e,t){let r=this.h?.states[e],o=r?.attributes??{},a=typeof o.color=="string"?o.color:void 0,H=!r||!G(r)||o.empty===!0||r.state==="Empty"||/^#?[0-9a-f]{6}00$/i.test(a??""),n=typeof o.remain=="number"&&o.remain>=0?o.remain:void 0;return{id:e,label:t,color:a?`#${a.replace("#","").slice(0,6)}`:void 0,type:o.type,name:o.name??r?.state,remain:n,active:o.active===!0,empty:H}}ams1(){let e=this.amsUnits[0];return e?e.trays.map((t,r)=>this.spool(t,`AMS ${e.index} \xB7 ${r+1}`)):[]}ext(){return this.extId?this.spool(this.extId,"External"):void 0}drawable(e){return e.trays.length>1}amsLayout(){let e=this._config?.ams_layout??"auto";if(e==="top"||e==="row"||e==="none")return e;let t=this.amsUnits.filter(r=>this.drawable(r)).length;return t===1&&this.drawable(this.amsUnits[0])?"top":t>0?"row":"none"}showAms(){return this.amsLayout()==="top"&&this.amsUnits.length>0&&this.drawable(this.amsUnits[0])}rowUnits(){return this.amsLayout()==="none"?[]:this.amsUnits.filter((t,r)=>this.drawable(t)&&!(r===0&&this.showAms()))}printColor(){let e=this.ent("active_tray"),t=e&&e.state!=="none"?e.attributes.color:void 0;if(t&&/^#?[0-9a-f]{6}/i.test(t))return`#${t.replace("#","").slice(0,6)}`;for(let o of this.amsUnits)for(let a of o.trays){let H=this.spool(a,"");if(H.active&&H.color)return H.color}let r=this.ext();if(r?.active&&r.color)return r.color}canSwap(){let e=this.phase();return e!=="idle"&&e!=="finished"&&e!=="failed"||this.blocked()?!1:!/changing_filament|filament_loading|filament_unloading/.test(this.st("stage")??"")}loadedDevice(){let e=this.ent("extruder");if(e&&G(e)&&e.state==="off")return;let t=this.ent("active_tray"),r=Number(t?.attributes.ams_index);return t&&G(t)&&t.state!=="none"&&Number.isFinite(r)?r>=254?this.extDevice:(this.amsUnits.find(o=>o.index===r+1)??this.amsUnits[0])?.device:e?.state==="on"?this.extDevice??this.amsUnits[0]?.device:void 0}filamentBusy(){let e=this.pending("filament",void 0);if(!e)return;let t=this.loadedDevice(),r=[...this.amsUnits.flatMap(a=>a.trays.map(H=>this.spool(H,""))),...this.extId?[this.spool(this.extId,"")]:[]];if(e==="unload"?!t:!!t&&r.some(a=>a.active&&`load:${a.id}`===e)){this.clearPending("filament");return}return e==="unload"?"unload":"load"}load(e){this.picking=!1,this.setPending("filament",`load:${e.id}`,8e3),this.call("bambu_lab","load_filament",{entity_id:e.id})}unload(){this.unloadArmed=0;let e=this.loadedDevice();e&&(this.setPending("filament","unload",8e3),this.call("bambu_lab","unload_filament",{device_id:e}))}left(){return S4(this.ent("remaining"))}downloading(){let e=this.num("download");return e!==void 0&&e>=0&&e<100?e:void 0}plateObjects(){let e=this.attr("objects","objects"),t=e&&typeof e=="object"&&!Array.isArray(e)?Object.entries(e):[],r=t.map(([s,L])=>typeof L=="string"&&L.trim()?L.trim():`Object ${s}`),o=new Map;for(let s of r)o.set(s,(o.get(s)??0)+1);let a=new Map,H=t.map(([s],L)=>{let l=r[L];if((o.get(l)??0)<2)return{id:s,name:l};let d=(a.get(l)??0)+1;return a.set(l,d),{id:s,name:l,n:d}}),n=this.attr("skipped","objects"),V=new Set(Array.isArray(n)?n.map(s=>String(s)):[]);for(let s of(this.pending("skip","")||"").split(","))s&&V.add(s);return{all:H,skipped:V}}toggleSkip(e){let t=new Set(this.skipSel);t.has(e)?t.delete(e):t.add(e),this.skipSel=t,this.skipArmed=0,this.requestUpdate()}skip(){let e=[...this.skipSel];this.skipArmed=0,!(!e.length||!this.deviceId)&&(this.skipSel=new Set,this.skipOpen=!1,this.setPending("skip",e.join(","),15e3),this.call("bambu_lab","skip_objects",{device_id:this.deviceId,objects:e.join(",")}))}enumText(e){let t=this.ent(e);if(!t||!G(t)||!t.state||t.state==="unknown"||t.state==="none"||t.state==="null")return;let r=this.h?.formatEntityState?.(t);return r&&r!==t.state?r:M5(t.state)}phase(){let e=this.st("status");if(e===void 0)return"missing";if(!this.has("status")||e==="offline"||this.st("online")==="off"||this.st("stage")==="offline")return"offline";switch(e){case"running":return(this.num("layer")??0)>0||this.st("stage")==="printing"?"printing":"preparing";case"pause":return"paused";case"prepare":case"slicing":case"init":return"preparing";case"finish":return"finished";case"failed":return"failed";default:return"idle"}}stageName(){let e=this.ent("stage");if(!e||!G(e)||e.state==="idle"||e.state==="printing"||e.state==="offline")return;let t=this.h?.formatEntityState?.(e);return t&&t!==e.state?t:iV(e.state)}activity(){let e=this.phase(),t=this.st("stage")??"";return e==="printing"||e==="preparing"?Td.test(t)?"probe":Rd.test(t)?"purge":e==="preparing"?"park":"print":e==="paused"?"park":"home"}layerH(){let e=Number(this._config?.layer_height);return Number.isFinite(e)&&e>.02&&e<1.2?e:.2}heights(){let e=this.num("total_layers")??0,t=this.layerH();e*t>b9-6&&(t=(b9-6)/e);let r=e>0?e*t:90;if(this.phase()==="finished")return{full:r,done:r};let a=this.num("layer");if(a!==void 0)return{full:r,done:Math.min(r,a*t)};let H=this.num("progress")??0;return{full:r,done:r*H/100}}bedTarget(){let e=this.phase(),{full:t,done:r}=this.heights();switch(e){case"printing":case"paused":return r>.05?{y:O2-r,print:!0}:{y:O2-.3,print:!1};case"preparing":return{y:this.activity()==="probe"?O2-3:O2-10,print:!1};case"finished":return{y:Math.max(O2-b9+4,O2-t-40),print:!0};case"failed":return{y:Math.max(O2-b9+4,O2-r-12),print:r>.05};default:return{y:wn,print:!1}}}speedName(){let e=this.st("speed_select");if(e&&$r.includes(e))return e;let t=this.st("speed");return t&&$r.includes(t)?t:"standard"}hasPower(){let e=this.phase();return e==="printing"||e==="preparing"?!!this.eid("pause"):e==="paused"?!!this.eid("resume"):!1}isOn(){let e=this.phase();return e==="printing"||e==="preparing"}powerIcon(e){return e?U2:q2}powerLabel(e){return e?"Pause print":"Resume print"}togglePower(){this.press(this.isOn()?"pause":"resume")}pressable(e){let t=this.st(e);return t!==void 0&&t!=="unavailable"}press(e){let t=this.eid(e);t&&(this.setPending("job",e,8e3),this.call("button","press",{entity_id:t}))}cardTitle(){let e=super.cardTitle();if(this._config?.name||!/^[A-Z0-9]{2,8}_[0-9A-Z]{10,}$/i.test(e))return e;let t=this.ownName();if(t)return t;let r=`${this.deviceId&&this.h?.devices?.[this.deviceId]?.model||e.split("_")[0]}`.toUpperCase(),o={X1C:"X1-Carbon",X1:"X1",X1E:"X1E",P1S:"P1S",P1P:"P1P",A1:"A1",A1MINI:"A1 mini",H2D:"H2D"};return o[r]?`Bambu Lab ${o[r]}`:this.defaultName}statusText(){let e=this.phase(),t=this.num("progress");switch(e){case"missing":return"Not found";case"offline":return"Offline";case"printing":{let r=this.stageName();return`Printing${t!==void 0?` \xB7 ${this.fmt(t)} %`:""}${r?` \xB7 ${r}`:""}`}case"preparing":return this.stageName()??"Preparing";case"paused":return this.stageName()??"Paused";case"finished":return"Finished";case"failed":return"Failed";default:return"Idle"}}alerts(){let e=[],t=this.phase();if(t==="offline")return e.push({icon:f5,tone:"warn",text:"Home Assistant can't reach the printer: it's switched off, asleep or off the network."}),e;let r=this.ent("hms");if(r?.state==="on"){let a=r.attributes,H=Number(a.Count??0)||0;for(let n=1;n<=Math.min(3,Math.max(H,1));n++){let V=a[`${n}-Error`];if(!V)continue;let s=String(a[`${n}-Severity`]??"").toLowerCase();e.push({icon:b1,tone:/fatal|serious/.test(s)?"error":"warn",text:V})}e.length||e.push({icon:b1,tone:"warn",text:"The printer reports a problem (HMS). Check its screen or Bambu Handy."})}let o=this.ent("error");if(o?.state==="on"){let a=o.attributes.error;e.push({icon:b1,tone:"error",text:a?`Print error: ${a}`:"The printer reports a print error."})}if(t==="paused"){let a=this.st("stage")??"";a==="paused_filament_runout"?e.push({icon:b1,tone:"warn",text:"Paused: the filament ran out. Load more, then resume."}):a&&a!=="paused_user"&&a.startsWith("paused_")&&e.push({icon:b1,tone:"warn",text:`${this.stageName()??iV(a)}.`})}t==="failed"&&o?.state!=="on"&&e.push({icon:b1,tone:"warn",text:"The last print failed or was stopped."}),this.isTrue("door")&&(t==="printing"||t==="preparing")&&e.push({icon:Wi,tone:"info",text:"The door is open."});for(let a of this.amsUnits){let H=a.humidityIndex?Number(this.h?.states[a.humidityIndex]?.state):NaN;H>=4&&e.push({icon:X5,tone:"warn",text:`AMS ${a.index} is damp (humidity ${H} of 5): dry or change its desiccant.`})}return this.blocked()&&e.push({icon:Xi,tone:"info",text:"MQTT encryption is on and developer LAN mode is off, so Home Assistant can only switch the light. Turn on developer LAN mode on the printer to control it."}),this.st("firmware")==="on"&&e.push({icon:o6,tone:"info",text:"A firmware update is available for the printer."}),e}temp(e){let t=this.num(e),r=this.ent(e)?.attributes.unit_of_measurement??"\xB0C";return[this.fmt(t,0),r]}isOff(e,t){return(t==="\xB0F"?(e-32)*5/9:t==="K"?e-273.15:e)<1}targetText(e,t){let r=this.num(e);if(r!==void 0)return this.isOff(r,t)?"Off":`Target ${this.fmt(r,0)} ${t}`}endClock(){let e=this.ent("end_time");if(!e||!G(e))return;let t=new Date(e.state);if(Number.isNaN(t.getTime()))return;let r=this.h?.locale?.language||void 0,o=this.h?.config?.time_zone;try{return t.toLocaleTimeString(r,{hour:"numeric",minute:"2-digit",...o?{timeZone:o}:{}})}catch{return t.toLocaleTimeString()}}stats(){let e=[],t=this.phase(),r=t==="printing"||t==="paused"||t==="preparing";if(this.ent("progress")){let o=this.num("layer"),a=this.num("total_layers");e.push({key:"progress",label:"Progress",icon:i6,value:t==="idle"?"\u2014":this.fmt(t==="finished"?100:this.num("progress"),0),unit:t==="idle"?void 0:"%",sub:a&&(r||t==="finished"||t==="failed")?`Layer ${this.fmt(o,0)} of ${this.fmt(a,0)}`:void 0,entity:this.eid("progress")})}if(this.ent("remaining")){let o=this.left(),a=this.endClock();e.push({key:"remaining",label:"Time left",icon:e6,value:r&&o!==void 0?B5(o):"\u2014",sub:r&&a?`Done at ${a}`:t==="finished"&&a?`Finished ${a}`:void 0,entity:this.eid("remaining")})}if(this.ent("nozzle")){let[o,a]=this.temp("nozzle");e.push({key:"nozzle",label:"Nozzle",icon:iC,value:o,unit:a,sub:this.targetText("nozzle_target",a),entity:this.eid("nozzle")})}if(this.ent("bed")){let[o,a]=this.temp("bed");e.push({key:"bed",label:"Bed",icon:CC,value:o,unit:a,sub:this.targetText("bed_target",a),entity:this.eid("bed")})}if(this.ent("chamber")){let[o,a]=this.temp("chamber");e.push({key:"chamber",label:"Chamber",icon:ji,value:o,unit:a,entity:this.eid("chamber")})}if(this.ent("weight")){let o=_4(this.ent("weight"),Fd,1),a=_4(this.ent("length"),Bd,2),H=t!=="idle"&&!!o;e.push({key:"weight",label:"Filament",icon:hC,value:H?this.fmt(o.value,o.digits):"\u2014",unit:H?o.unit||"g":void 0,sub:t!=="idle"&&a&&a.value?`${this.fmt(a.value,a.digits)} ${a.unit||"m"}`:void 0,entity:this.eid("weight")})}return e}fanChip(e,t){let r=this.ent(e);if(!r)return b;let o=r.state==="on",a=r.attributes.percentage;return v`<button class="chip ${o?"on":""}" ?disabled=${!G(r)} title=${`${t} fan`} @click=${()=>this.moreInfo(r.entity_id)}>
      ${R(n7)} ${t} <span class="state">${o?a!==void 0?`${this.fmt(a,0)} %`:"On":"Off"}</span>
    </button>`}trayButton(e,t){let r=e.remain,o=e.empty||!e.color?"":r!==void 0?`background: conic-gradient(${e.color} ${r*3.6}deg, color-mix(in srgb, ${e.color} 28%, transparent) 0)`:`background: ${e.color}`,a=e.active&&!!this.loadedDevice(),H=t&&(e.empty||a),n=e.empty?`${e.label}: empty`:t?a?`${e.label}: already loaded`:`Load ${e.name??e.type??e.label}`:`${e.label}: ${e.name??""}`;return v`<button
      class="tray ${e.active?"active":""} ${e.empty?"empty":""}"
      ?disabled=${H}
      title=${n}
      @click=${()=>t?this.load(e):this.moreInfo(e.id)}
    >
      <span class="sw" style=${o}></span>
      <span>
        <div class="t">${e.empty?"Empty":e.type||e.name||"\u2014"}</div>
        <div class="s">${e.empty?e.label:r!==void 0?`${this.fmt(r,0)} %`:e.label}</div>
      </span>
    </button>`}unitHead(e){let t=e.humidityIndex?this.h?.states[e.humidityIndex]?.state:void 0,r=e.humidity?this.h?.states[e.humidity]?.state:void 0,o=[r&&isFinite(Number(r))?`${this.fmt(Number(r),0)} % RH`:"",t&&isFinite(Number(t))?`humidity ${t}/5`:"",this.unitReading(e.temp)??""].filter(Boolean),a=this.unitStatus(e,!0);return v`<div class="row-head unit">
      <span>${this.unitName(e)}${a?v` · <span class="val">${a}</span>`:b}</span>
      <span>${o.join(" \xB7 ")}</span>
    </div>`}unitTrays(e,t){return v`<div class="trays ${e.trays.length===1?"one":""} ${t?"picking":""}">
      ${e.trays.map((r,o)=>this.trayButton(this.spool(r,e.trays.length===1?`AMS ${e.index}`:`Slot ${o+1}`),t))}
    </div>`}renderFilament(){let e=this.amsUnits.filter(s=>s.trays.length),t=this.ext();if(!e.length&&!t)return b;let r=this.canSwap(),o=this.picking&&r,a=this.filamentBusy(),H=this.loadedDevice(),n=[...e.flatMap(s=>s.trays.map(L=>this.spool(L,""))),...t?[t]:[]].some(s=>!s.empty&&!(s.active&&H)),V=Date.now()-this.unloadArmed<4e3;return v`<div class="filament">
      ${e.map(s=>v`<div class="row">${this.unitHead(s)}${this.unitTrays(s,o)}</div>`)}
      ${t?v`<div class="row">
            <div class="row-head"><span>External spool</span></div>
            <div class="trays one ${o?"picking":""}">${this.trayButton(t,o)}</div>
          </div>`:b}
      ${r&&this.deviceId?v`<div class="chips">
              ${o?v`<button
                    class="chip on"
                    @click=${()=>{this.picking=!1,this.requestUpdate()}}
                  >
                    ${R(de)} Cancel
                  </button>`:v`<button
                      class="chip"
                      ?disabled=${!n||!!a}
                      title="Load a spool into the extruder"
                      @click=${()=>{this.picking=!0,this.unloadArmed=0,this.requestUpdate()}}
                    >
                      ${R(cC)} Load
                    </button>
                    <button
                      class="chip ${V?"confirm":""}"
                      ?disabled=${!H||!!a}
                      title="Unload the filament in the extruder"
                      @click=${()=>{Date.now()-this.unloadArmed<4e3?this.unload():(this.unloadArmed=Date.now(),setTimeout(()=>this.requestUpdate(),4100)),this.requestUpdate()}}
                    >
                      ${R(pC)} ${V?"Tap again to unload":"Unload"}
                    </button>`}
            </div>
            ${o?v`<div class="hint">Tap the spool to load. The printer heats the nozzle for it, and unloads the filament in the extruder first.</div>`:a?v`<div class="hint">${a==="load"?"Loading":"Unloading"}: the printer heats the nozzle first.</div>`:b}`:b}
    </div>`}renderUnderStage(){let e=this.rowUnits();if(!e.length)return b;let t=/filament_loading|filament_unloading|changing_filament/.test(this.st("stage")??""),r=this.phase()==="offline";return v`<div class="amsrow ${e.length===1?"one":e.length>2?"many":""}" style=${`--n: ${e.length}`}>
      ${e.map(o=>{let a=o.trays.findIndex(L=>this.spool(L,"").active),H=this.unitName(o),n=o.humidity?Number(this.h?.states[o.humidity]?.state):NaN,V=this.unitStatus(o),s=V?[V]:[Number.isFinite(n)?`${this.fmt(n,0)} % RH`:"",this.unitReading(o.temp)??""].filter(Boolean);return v`<div class="amsunit">
          ${Gn(this.amsUnits.indexOf(o),H,a>=0&&!r?a:void 0,t,this.uid,k4())}
          <div class="amscap">${[H,...s].map((L,l)=>v`${l?"\xA0\xB7 ":""}<span>${L}</span>`)}</div>
        </div>`})}
    </div>`}renderControls(){let e=this.phase(),t=e==="printing"||e==="preparing"||e==="paused",r=this.pending("job",void 0),o=this.has("speed_select")&&e==="printing",a=this.pending("speed",this.speedName()),H=$r.map(p=>({value:p,label:M5(p)})),n=this.ent("light"),V=this.pending("light",n?.state==="on"),s=Date.now()-this.stopArmed<4e3,L=this.plateObjects(),l=(e==="printing"||e==="paused")&&!!this.deviceId&&!this.blocked()&&L.all.length-L.skipped.size>=2,d=this.skipOpen&&l;return v`
      ${t&&(this.eid("pause")||this.eid("resume")||this.eid("stop")||l)?v`<div class="chips">
            ${e==="paused"?this.eid("resume")?v`<button class="chip on" ?disabled=${!this.pressable("resume")||r==="resume"} @click=${()=>this.press("resume")}>${R(q2)} Resume</button>`:b:this.eid("pause")?v`<button class="chip" ?disabled=${!this.pressable("pause")||r==="pause"} @click=${()=>this.press("pause")}>${R(U2)} Pause</button>`:b}
            ${this.eid("stop")?v`<button
                  class="chip ${s?"confirm":""}"
                  ?disabled=${!this.pressable("stop")}
                  title="Stop the print (it can't be resumed)"
                  @click=${()=>{Date.now()-this.stopArmed<4e3?(this.stopArmed=0,this.press("stop")):(this.stopArmed=Date.now(),this.requestUpdate(),setTimeout(()=>this.requestUpdate(),4100))}}
                >
                  ${R(r3)} ${s?"Tap again to stop":"Stop"}
                </button>`:b}
            ${l?v`<button
                  class="chip ${d?"on":""}"
                  title="Pick objects on the plate to stop printing"
                  @click=${()=>{this.skipOpen=!d,this.skipSel=new Set,this.skipArmed=0,this.requestUpdate()}}
                >
                  ${R(ce)} Skip objects
                </button>`:b}
          </div>`:b}
      ${d?this.renderSkip(L):b}
      ${this.renderTargets()}
      ${this.ent("speed_select")||this.ent("speed")?v`<div class="row">
            <div class="row-head">
              <span>Speed</span>
              <span class="val">${e==="printing"||!this.ent("speed_select")||this.blocked()?M5(a):"While printing"}</span>
            </div>
            <aa-segmented
              .options=${H}
              .value=${a}
              label="Printing speed"
              ?disabled=${!o}
              @value-changed=${p=>{let c=p.detail.value;this.setPending("speed",c,8e3),this.call("select","select_option",{entity_id:this.eid("speed_select"),option:c})}}
            ></aa-segmented>
          </div>`:b}
      <div class="chips">
        ${n?v`<button
              class="chip ${V?"on":""}"
              ?disabled=${!G(n)}
              @click=${()=>{this.setPending("light",!V),this.call("light",V?"turn_off":"turn_on",{entity_id:n.entity_id})}}
            >
              ${R(V?Yi:l7)} Light <span class="state">${V?"On":"Off"}</span>
            </button>`:b}
        ${this.fanChip("cooling_fan","Part")}${this.fanChip("aux_fan","Aux")}${this.fanChip("chamber_fan","Chamber")}
        ${this.cameraChips()}
      </div>
      ${this.renderFilament()}
      ${this.renderFacts()}
      ${this.renderMenus()}
    `}cameraChips(){let e=this.eid("camera"),t=a=>e&&!this._config?.demo?v`<button class="chip" @click=${()=>this.moreInfo(e)}>${R(J9)} ${a}</button>`:b,r=this.ent("camera_switch");if(!r)return t("Camera");let o=this.pending("camera_switch",r.state==="on");return v`<button
        class="chip ${o?"on":""}"
        ?disabled=${!G(r)}
        title="Turn the camera's feed into Home Assistant on or off"
        @click=${()=>{this.setPending("camera_switch",!o),this.call("switch",o?"turn_off":"turn_on",{entity_id:r.entity_id})}}
      >
        ${R(o?mC:uC)} Camera <span class="state">${o?"On":"Off"}</span>
      </button>
      ${o?t("Live view"):b}`}renderTargets(){let e=[this.targetSlider("nozzle_set","Nozzle target",Ed,"nozzle"),this.targetSlider("bed_set","Bed target",Dd,"bed")].filter(t=>t!==b);return e.length?v`<div class="targets">${e}</div>`:b}targetSlider(e,t,r,o){let a=this.ent(e);if(!a)return b;let H=a.attributes.unit_of_measurement??"\xB0C",n=H==="\xB0F",V=n?r*9/5+32:r,s=Number(a.attributes.min),L=Number(a.attributes.max),l=Number.isFinite(s)?s:n?32:0,d=Math.min(Number.isFinite(L)&&L>l?L:V,V),p=this.pending(e,this.num(e)??l),c=G(a)&&this.phase()!=="offline";return v`<div class="row">
      <div class="row-head"><span>${t}</span><span class="val">${this.isOff(p,H)?"Off":`${this.fmt(p,0)} ${H}`}</span></div>
      <aa-slider
        novalue
        label=${t}
        unit=${` ${H}`}
        .min=${l}
        .max=${d}
        .step=${5}
        .value=${Math.min(d,Math.max(l,p))}
        .marker=${this.num(o)}
        ?disabled=${!c}
        @value-changed=${m=>{let f=Number(m.detail.value);this.setPending(e,f,1e4),this.call("number","set_value",{entity_id:a.entity_id,value:f})}}
      ></aa-slider>
    </div>`}renderSkip(e){let t=e.all.filter(n=>!e.skipped.has(n.id)).length,r=this.skipSel.size,o=Date.now()-this.skipArmed<4e3,a=r>0&&r>=t,H=this.renderPick(e);return v`<div class="row">
      <div class="row-head">
        <span>Skip objects</span>
        <span class="val">${e.skipped.size?`${this.fmt(e.skipped.size,0)} of ${this.fmt(e.all.length,0)} skipped`:`${this.fmt(e.all.length,0)} on the plate`}</span>
      </div>
      ${H}
      <div class="objects">
        ${e.all.map(({id:n,name:V,n:s})=>{let L=e.skipped.has(n),l=this.skipSel.has(n),d=s?`${V} ${s}`:V;return v`<button
            class="object ${l?"sel":""}"
            ?disabled=${L}
            title=${L?`${d}: skipped`:d}
            aria-label=${L?`${d}: skipped`:d}
            aria-pressed=${l?"true":"false"}
            @click=${()=>this.toggleSkip(n)}
          >
            ${R(l?zi:Di)}<span class="nm">${V}</span>${s?v` <span class="no">${s}</span>`:b}
          </button>`})}
      </div>
      <div class="chips">
        <button
          class="chip ${o?"confirm":""}"
          ?disabled=${!r||a}
          @click=${()=>{Date.now()-this.skipArmed<4e3?this.skip():(this.skipArmed=Date.now(),setTimeout(()=>this.requestUpdate(),4100)),this.requestUpdate()}}
        >
          ${R(ce)} ${o?`Tap again to skip ${r}`:r?`Skip ${r}`:"Skip"}
        </button>
        <button
          class="chip"
          @click=${()=>{this.skipOpen=!1,this.skipSel=new Set,this.skipArmed=0,this.requestUpdate()}}
        >
          ${R(de)} Cancel
        </button>
      </div>
      <div class="hint">
        ${a?"Leave at least one object to print: to skip them all, stop the print.":`The printer stops printing the objects you pick${H===b?"":", in the picture or the list"}, for the rest of the print. It can't print them again.`}
      </div>
    </div>`}renderFacts(){let e=this.phase(),t=e==="printing"||e==="paused"||e==="preparing",r=[],o=(l,d,p,c)=>d&&r.push({k:l,v:d,id:p,title:c});if(t||e==="finished"||e==="failed"){o("Started",l8(this.h,L8(this.ent("start_time")),!0),this.eid("start_time"));let l=this.downloading();t&&l!==void 0&&o("Model download",`${this.fmt(l,0)} %`,this.eid("download"));let{all:d,skipped:p}=this.plateObjects();d.length&&o("Objects",p.size?`${this.fmt(d.length,0)} \xB7 ${this.fmt(p.size,0)} skipped`:this.fmt(d.length,0),this.eid("objects"));let c=this.st("print_type");(c==="local"||c==="cloud")&&o("Print type",this.enumText("print_type"),this.eid("print_type"));let m=this.fileText("gcode_file");m&&o("G-code file",m.name,this.eid("gcode_file"),m.full)}o("Plate",this.enumText("plate"),this.eid("plate"));let a=_4(this.ent("nozzle_size"),{mm:1},2);if(a&&a.value>0){let l=a.unit==="in"?a.value*25.4:a.unit==="cm"?a.value*10:!a.unit||a.unit==="mm"?a.value:void 0;o("Nozzle",l!==void 0?`${this.fmt(l,1)} mm`:`${this.fmt(a.value,a.digits)} ${a.unit}`,this.eid("nozzle_size"))}o("Nozzle type",this.enumText("nozzle_type"),this.eid("nozzle_type"));let H=this.ent("extruder");H&&G(H)&&o("Extruder",H.state==="on"?"Filament in":"No filament",H.entity_id);let n=this.num("heatbreak_fan");n!==void 0&&o("Heatbreak fan",n>0?`${this.fmt(n,0)} %`:"Off",this.eid("heatbreak_fan"));let V=this.ent("timelapse");V&&G(V)&&o("Timelapse",V.state==="on"?e==="printing"?"Recording":"On":"Off",V.entity_id);let s=S4(this.ent("usage"));s!==void 0&&o("Total usage",`${this.fmt(s/60,0)} h`,this.eid("usage"));let L=this.deviceId?this.h?.devices?.[this.deviceId]?.sw_version:void 0;return L&&o("Firmware",L,this.eid("firmware")),v9(r,this._config?.demo?void 0:l=>this.moreInfo(l))}blocked(){return this.st("mqtt_encryption")==="on"&&this.st("lan_mode")==="off"}text(e){let t=this.ent(e),r=t&&G(t)?t.state.trim():"";return r&&r!=="none"&&r!=="null"?r:void 0}fileText(e){let t=this.text(e);if(t)return t==="ERROR"?{name:"Failed",full:"The integration couldn't extract the G-code from the model file"}:{name:t.split(/[\\/]/).pop()||t,full:t}}onOff(e){let t=this.ent(e);return t&&G(t)?t.state==="on"?"On":"Off":void 0}ownName(){return this.text("printer_name")}printerSerial(){let e=this.deviceId?this.h?.devices?.[this.deviceId]:void 0;return this.text("serial")??(e?.serial_number||e?.identifiers?.find(([t])=>t==="bambu_lab")?.[1]||void 0)}nozzleC(){let e=this.num("nozzle");if(e===void 0)return;let t=this.ent("nozzle")?.attributes.unit_of_measurement;return t==="\xB0F"?(e-32)*5/9:t==="K"?e-273.15:e}showNote(e,t,r,o=6e3){this.note={key:e,text:t,tone:r,until:Date.now()+o},setTimeout(()=>this.requestUpdate(),o+50),this.requestUpdate()}noteFor(e){let t=this.note;return t&&t.key===e&&Date.now()<t.until?v`<div class="hint ${t.tone}" role="status">${t.text}</div>`:void 0}diagnostics(){let e=[],t=(H,n,V,s)=>n&&e.push({k:H,v:n,id:V,title:s}),r=this.ownName();r&&r!==this.cardTitle()&&t("Printer name",r,this.eid("printer_name")),t("Serial number",this.printerSerial(),this.eid("serial"));for(let H of this.amsUnits)t(`${this.unitName(H)} serial`,H.serial);t("IP address",this.text("ip"),this.eid("ip"));let o=this.num("wifi");if(o!==void 0){let H=this.ent("wifi")?.attributes.unit_of_measurement??"dBm",n=H!=="dBm"?"":o>=-50?" \xB7 excellent":o>=-60?" \xB7 good":o>=-70?" \xB7 fair":" \xB7 weak";t("Wi-Fi signal",`${this.fmt(o,0)} ${H}${n}`,this.eid("wifi"))}t("Developer LAN mode",this.onOff("lan_mode"),this.eid("lan_mode")),t("MQTT encryption",this.onOff("mqtt_encryption"),this.eid("mqtt_encryption")),t("MQTT connection",this.enumText("mqtt_mode"),this.eid("mqtt_mode")),t("SD card",this.enumText("sdcard"),this.eid("sdcard"));let a=this.fileText("gcode_downloaded");return a&&t("Last download",a.name,this.eid("gcode_downloaded"),a.full),e}renderMenus(){let e=!!this.deviceId,t=!!this.ent("refresh")||this.diagnostics().length>0;if(!e&&!t)return b;let r=this.openMenu,o=(a,H,n,V)=>v`<button
        class="chip ${r===a?"on":""}"
        aria-expanded=${r===a?"true":"false"}
        title=${V}
        @click=${()=>{this.openMenu=r===a?void 0:a,this.requestUpdate()}}
      >
        ${R(H)} ${n}
      </button>`;return v`<div class="chips">
        ${e?o("actions",dC,"Actions","Move the toolhead and the bed, extrude, the AMS, G-code and the file cache"):b}
        ${t?o("diagnostics",LC,"Diagnostics","Serial numbers, the network and the connection"):b}
      </div>
      ${r==="actions"&&e?this.renderActions():r==="diagnostics"&&t?this.renderDiagnostics():b}`}renderDiagnostics(){let e=this.ent("refresh"),t=this.pending("refresh",!1);return v`<div class="menu">
      ${v9(this.diagnostics(),this._config?.demo?void 0:r=>this.moreInfo(r),"",!0)}
      ${e?v`<div class="chips">
            <button
              class="chip"
              ?disabled=${e.state==="unavailable"||t}
              title="Ask the printer to report everything again now"
              @click=${()=>{this.setPending("refresh",!0,4e3),this.call("button","press",{entity_id:e.entity_id})}}
            >
              ${R(oC)} ${t?"Refreshing\u2026":"Force refresh"}
            </button>
          </div>`:b}
    </div>`}renderActions(){let e=this.phase(),t=e==="offline"||e==="missing",r=this.blocked(),o=e==="printing"||e==="preparing"||e==="paused";return v`<div class="menu">
      ${r?v`<div class="hint warn">
            MQTT encryption is on and developer LAN mode is off, so the integration refuses everything here but
            ${this.inventory?"the filament sync and the file cache":"the file cache"}. Turn on developer LAN mode on the printer to use the rest.
          </div>`:t?v`<div class="hint warn">The printer is out of reach.</div>`:b}
      ${this.renderMove(t||r||o,o)} ${this.renderExtruder(t||r||o,o)}
      ${this.amsUnits.filter(a=>a.trays.length).map(a=>this.renderUnitTools(a,t||r,o))}
      ${this.inventory?this.renderInventory():b} ${this.renderGcode(t||r)} ${this.renderCache()}
    </div>`}renderMove(e,t){let r=this.moveStep,o=(H,n,V,s,L="")=>v`<button class="pad ${L}" ?disabled=${e} title=${H} aria-label=${H} @click=${()=>this.move(V,s)}>${R(n)}</button>`,a=[1,10].map(H=>({value:String(H),label:`${H} mm`}));return v`<div class="row">
      <div class="row-head"><span>Move</span><span class="val">${t?"While not printing":`${r} mm a tap`}</span></div>
      <div class="move">
        <div class="dpad" role="group" aria-label="Toolhead">
          <span></span>${o(`Toolhead back ${r} mm`,j3,"Y",r)}<span></span>
          ${o(`Toolhead left ${r} mm`,a7,"X",-r)}${o("Home every axis",qi,"Home",0,"home")}${o(`Toolhead right ${r} mm`,H7,"X",r)}
          <span></span>${o(`Toolhead forward ${r} mm`,q3,"Y",-r)}<span></span>
        </div>
        <div class="zpad" role="group" aria-label="Bed">
          ${o(`Bed up ${r} mm`,Pi,"Z",-r)}
          <span class="zl">Bed</span>
          ${o(`Bed down ${r} mm`,Oi,"Z",r)}
        </div>
      </div>
      <aa-segmented
        class="steps"
        .options=${a}
        .value=${String(r)}
        label="How far each tap moves"
        ?disabled=${e}
        @value-changed=${H=>{this.moveStep=Number(H.detail.value)||10,this.requestUpdate()}}
      ></aa-segmented>
    </div>`}move(e,t){this.deviceId&&this.call("bambu_lab","move_axis",e==="Home"?{device_id:this.deviceId,axis:e}:{device_id:this.deviceId,axis:e,distance:t})}renderExtruder(e,t){let r=this.nozzleC(),o=r!==void 0&&r>=kr,a=this.pending("extrude",void 0),n=this.ent("nozzle")?.attributes.unit_of_measurement==="\xB0F"?`${this.fmt(kr*9/5+32,0)} \xB0F`:`${kr} \xB0C`,V=(s,L,l)=>v`<button class="chip" ?disabled=${e||!o||!!a} title=${l} @click=${()=>{this.extrude(s)}}>
        ${R(L)} ${a===s?`${s==="Extrude"?"Extruding":"Retracting"}\u2026`:s}
      </button>`;return v`<div class="row">
      <div class="row-head"><span>Extruder</span><span class="val">${t?"While not printing":o?"10 mm a tap":`From ${n}`}</span></div>
      <div class="chips">
        ${V("Extrude",Ti,"Push 10 mm of filament through the nozzle")}
        ${V("Retract",Ri,"Pull the filament back 10 mm")}
      </div>
      ${this.noteFor("extrude")??(!o&&!e?v`<div class="hint">Heat the nozzle to ${n} first: set its target above.</div>`:b)}
    </div>`}async extrude(e){if(!this.deviceId)return;this.setPending("extrude",e,1e4);let t=await this.call("bambu_lab","extrude_retract",{device_id:this.deviceId,type:e},{response:!0});this.clearPending("extrude");let r=t.response;r?.Success?this.showNote("extrude",e==="Extrude"?"Extruded 10 mm.":"Retracted 10 mm.","ok"):t.ok?this.showNote("extrude",r?.Error?r.Error.replace(/\.?$/,"."):`The printer didn't ${e.toLowerCase()}.`,"warn"):this.requestUpdate()}renderUnitTools(e,t,r){let o=this.unitName(e);return v`<div class="row">
        <div class="row-head"><span>${o} · RFID</span><span class="val">${r?"While not printing":"Read a tag again"}</span></div>
        <div class="chips">
          ${e.trays.map((a,H)=>{let n=this.spool(a,""),V=this.pending(`rfid:${a}`,!1);return v`<button
              class="chip"
              ?disabled=${t||r||n.empty||V}
              title=${n.empty?`Slot ${H+1}: empty`:`Read the RFID tag on slot ${H+1}'s spool again`}
              @click=${()=>{this.setPending(`rfid:${a}`,!0,6e3),this.call("bambu_lab","read_rfid",{entity_id:a})}}
            >
              ${R(eC)} ${V?"Reading\u2026":`Slot ${H+1}`}
            </button>`})}
        </div>
      </div>
      ${eV[e.model]&&(e.drying||e.dryLeft)?this.renderDrying(e,t):b}`}renderDrying(e,t){let{on:r,left:o}=this.unitDrying(e),a=this.pending(`dry:${e.device}`,r),H=this.drySettings(e),n=V=>{this.drySet.set(e.device,{...H,...V}),this.requestUpdate()};return v`<div class="row">
      <div class="row-head">
        <span>${this.unitName(e)} · Drying</span><span class="val">${a?o?`${B5(o)} left`:"Drying":"Off"}</span>
      </div>
      ${a?v`<div class="chips">
            <button class="chip" ?disabled=${t} @click=${()=>this.dry(e,!1)}>${R(r3)} Stop drying</button>
          </div>`:v`<div class="targets">
              <aa-slider
                inline
                label="Temperature"
                unit=" °C"
                .min=${45}
                .max=${eV[e.model]??65}
                .step=${5}
                .value=${H.temp}
                ?disabled=${t}
                @value-changed=${V=>n({temp:Number(V.detail.value)})}
              ></aa-slider>
              <aa-slider
                inline
                label="Time"
                unit=" h"
                .min=${1}
                .max=${24}
                .step=${1}
                .value=${H.hours}
                ?disabled=${t}
                @value-changed=${V=>n({hours:Number(V.detail.value)})}
              ></aa-slider>
            </div>
            <div class="chips">
              <button
                class="chip ${H.rotate?"on":""}"
                ?disabled=${t}
                aria-pressed=${H.rotate?"true":"false"}
                title="Turn the spools while drying, so they dry evenly"
                @click=${()=>n({rotate:!H.rotate})}
              >
                ${R(d7)} Turn spools <span class="state">${H.rotate?"On":"Off"}</span>
              </button>
              <button class="chip" ?disabled=${t} @click=${()=>this.dry(e,!0)}>${R(V7)} Start drying</button>
            </div>`}
    </div>`}drySettings(e){return this.drySet.get(e.device)??{temp:55,hours:8,rotate:!1}}dry(e,t){let r=this.drySettings(e);this.setPending(`dry:${e.device}`,t,15e3),this.call("bambu_lab",t?"start_filament_drying":"stop_filament_drying",t?{device_id:e.device,temp:r.temp,duration:r.hours,rotate_tray:r.rotate}:{device_id:e.device})}renderInventory(){let e=this.pending("sync",!1);return v`<div class="row">
      <div class="row-head"><span>Filament inventory</span><span class="val">Bambu Cloud</span></div>
      <div class="chips">
        <button
          class="chip"
          ?disabled=${e}
          title="Fetch your filament inventory from Bambu Cloud now, not at the next scheduled poll"
          @click=${()=>{this.setPending("sync",!0,5e3),this.call("bambu_lab","force_filament_sync",{device_id:this.deviceId})}}
        >
          ${R(Ii)} ${e?"Syncing\u2026":"Sync now"}
        </button>
      </div>
    </div>`}renderGcode(e){let t=Date.now()-this.gcodeArmed<4e3,r=this.gcode.trim(),o=async()=>{if(e||!r||!this.deviceId)return;if(Date.now()-this.gcodeArmed>=4e3){this.gcodeArmed=Date.now(),setTimeout(()=>this.requestUpdate(),4100),this.requestUpdate();return}this.gcodeArmed=0,this.requestUpdate(),(await this.call("bambu_lab","send_command",{device_id:this.deviceId,command:r})).ok&&(this.gcode.trim()===r&&(this.gcode=""),this.showNote("gcode",`Sent to the printer: ${r}`,"ok"))};return v`<div class="row">
      <div class="row-head"><span>G-code</span></div>
      <div class="gcode">
        <input
          type="text"
          .value=${this.gcode}
          placeholder="M104 S200"
          spellcheck="false"
          autocomplete="off"
          aria-label="G-code to send"
          ?disabled=${e}
          @input=${a=>{this.gcode=a.target.value,this.gcodeArmed=0,this.requestUpdate()}}
          @keydown=${a=>{a.key==="Enter"&&o()}}
        />
        <button class="chip ${t?"confirm":""}" ?disabled=${e||!r} @click=${()=>{o()}}>
          ${R(nC)} ${t?"Tap again to send":"Send"}
        </button>
      </div>
      ${this.noteFor("gcode")??v`<div class="hint">The printer runs it as typed, even mid-print: check it before the second tap.</div>`}
    </div>`}renderCache(){let e=Date.now()-this.cacheArmed<4e3,t=[{value:"all",label:"All"},{value:"prints",label:"Prints"},{value:"timelapse",label:"Timelapses"}],r={all:"the print history (its models and pictures) and the timelapses",prints:"the print history (its models and pictures)",timelapse:"the timelapses"},o=this.cacheType;return v`<div class="row">
      <div class="row-head"><span>File cache</span><span class="val">In Home Assistant</span></div>
      <aa-segmented
        .options=${t}
        .value=${o}
        label="What to clear"
        @value-changed=${a=>{this.cacheType=String(a.detail.value),this.cacheArmed=0,this.requestUpdate()}}
      ></aa-segmented>
      <div class="chips">
        <button
          class="chip ${e?"confirm":""}"
          @click=${async()=>{if(Date.now()-this.cacheArmed>=4e3){this.cacheArmed=Date.now(),setTimeout(()=>this.requestUpdate(),4100),this.requestUpdate();return}this.cacheArmed=0,this.requestUpdate(),(await this.call("bambu_lab","clear_file_cache",{device_id:this.deviceId,file_type:o})).ok&&this.showNote("cache",`Cleared ${r[o]??"the cache"}.`,"ok")}}
        >
          ${R(Ni)} ${e?"Tap again to clear":"Clear"}
        </button>
      </div>
      ${this.noteFor("cache")??v`<div class="hint">Deletes ${r[o]??"the files"} the integration keeps in Home Assistant. Nothing on the printer is deleted.</div>`}
    </div>`}pickImage(){let e=this.ent("pick_image"),t=e&&G(e)?e.attributes.entity_picture:void 0;if(!e||!t)return;let r=`${e.entity_id}|${e.state}|${t.startsWith("data:")?t.length:t.replace(/([?&])token=[^&]*/,"$1")}`;return this.pick?.key!==r&&(this.pick={key:r,state:"loading",w:0,h:0},this.loadPick(r,t)),this.pick}async loadPick(e,t){let r={key:e,state:"failed",w:0,h:0};try{let o=await fetch(t,{credentials:"same-origin"});if(!o.ok)throw new Error(`HTTP ${o.status}`);let a=await createImageBitmap(await o.blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),H=a.width,n=a.height,V=document.createElement("canvas");V.width=H,V.height=n;let s=H&&n&&H*n<=4e6?V.getContext("2d",{willReadFrequently:!0}):null;if(s){s.drawImage(a,0,0);let L=s.getImageData(0,0,H,n).data,l=H,d=n,p=-1,c=-1;for(let m=0;m<n;m++)for(let f=0;f<H;f++)L[(m*H+f)*4+3]&&(f<l&&(l=f),f>p&&(p=f),m<d&&(d=m),m>c&&(c=m));if(p>=0){let m=Math.round(Math.max(p-l,c-d)*.05)+2;l=Math.max(0,l-m),d=Math.max(0,d-m),p=Math.min(H-1,p+m),c=Math.min(n-1,c+m);let f=p-l+1,u=c-d+1,x=new Int32Array(f*u).fill(-1),A=new Uint8ClampedArray(f*u),h=new Set;for(let y=0;y<u;y++)for(let _=0;_<f;_++){let w=((y+d)*H+_+l)*4,Z=L[w+3];if(!Z)continue;let $=L[w+2]<<16|L[w+1]<<8|L[w];x[y*f+_]=$,A[y*f+_]=Z,h.add($)}r={key:e,state:"ready",w:f,h:u,ids:x,alpha:A,present:h}}}a.close()}catch{}this.pick?.key===e&&(this.pick=r,this.requestUpdate())}renderPick(e){let t=this.pickImage();return t?.state!=="ready"||!e.all.some(r=>t.present?.has(Number(r.id)))?b:v`<canvas
      class="pick"
      width=${t.w}
      height=${t.h}
      role="img"
      aria-label="The plate's objects as the slicer drew them: tap one to pick it"
      @click=${r=>this.pickAt(r,e)}
    ></canvas>`}pickColors(){let e=getComputedStyle(this),t=e.getPropertyValue("--aa-fg").trim()||"#1c1c1e",r=e.getPropertyValue("--aa-error").trim()||"#e5484d",o=rV(t),a=rV(r);return{key:`${t}|${r}`,base:[...o,.55],sel:[...a,1],skip:[...o,.14],other:[...o,.3]}}paintPick(){let e=this.renderRoot.querySelector("canvas.pick"),t=this.pick;if(!e||!t?.ids||!t.alpha)return;let{all:r,skipped:o}=this.plateObjects(),a=this.pickColors(),H=`${t.key}|${[...this.skipSel].sort().join(",")}|${[...o].sort().join(",")}|${a.key}`;if(e.dataset.painted===H)return;let n=e.getContext("2d");if(!n)return;let V=new Map;for(let l of r)V.set(Number(l.id),this.skipSel.has(l.id)?a.sel:o.has(l.id)?a.skip:a.base);let s=n.createImageData(t.w,t.h),L=s.data;for(let l=0;l<t.ids.length;l++){let d=t.ids[l];if(d<0)continue;let p=V.get(d)??a.other,c=l*4;L[c]=p[0],L[c+1]=p[1],L[c+2]=p[2],L[c+3]=Math.round(p[3]*t.alpha[l])}n.putImageData(s,0,0),e.dataset.painted=H}pickAt(e,t){let r=this.pick,o=e.currentTarget.getBoundingClientRect();if(!r?.ids||!o.width||!o.height)return;let a=r.w/o.width,H=(e.clientX-o.left)*a,n=(e.clientY-o.top)*(r.h/o.height),V=new Set(t.all.map(c=>Number(c.id))),s=new Set(t.all.filter(c=>!t.skipped.has(c.id)).map(c=>Number(c.id))),L=r.ids[Math.min(r.h-1,Math.floor(n))*r.w+Math.min(r.w-1,Math.floor(H))];if(V.has(L)){s.has(L)&&this.toggleSkip(String(L));return}let l=Math.max(1,Math.round(12*a)),d=-1,p=l*l;for(let c=Math.max(0,Math.floor(n-l));c<=Math.min(r.h-1,Math.ceil(n+l));c++)for(let m=Math.max(0,Math.floor(H-l));m<=Math.min(r.w-1,Math.ceil(H+l));m++){let f=r.ids[c*r.w+m];if(!s.has(f))continue;let u=(m+.5-H)**2+(c+.5-n)**2;u<=p&&(p=u,d=f)}d>=0&&this.toggleSkip(String(d))}cam(){return Tn(this.showAms())}screen(){let e=this.phase();if(e==="missing"||e==="offline")return;let[t,r]=this.temp("nozzle"),[o]=this.temp("bed"),[a]=this.temp("chamber"),H=this.left(),n=this.num("layer"),V=this.num("total_layers"),s=this.ent("cover"),L=s&&G(s)?s.attributes.entity_picture:void 0,l=e==="printing"?"printing":e==="preparing"?"preparing":e==="paused"?"paused":e==="finished"?"done":e==="failed"?"failed":"idle",d=r.replace("\xB0","");return{mode:l,pct:this.num("progress"),layer:V?`${this.fmt(n,0)}/${this.fmt(V,0)}`:void 0,left:H!==void 0?`-${s8(H)}`:void 0,task:this.st("task")||void 0,stage:e==="preparing"||e==="paused"||e==="failed"?this.stageName()??(e==="failed"?"Failed":void 0):void 0,cover:L,color:this.lastColor??this.printColor()??"#9aa0a6",nozzle:this.ent("nozzle")?`${t}\xB0${d}`:void 0,bed:this.ent("bed")?`${o}\xB0${d}`:void 0,chamber:this.ent("chamber")?`${a}\xB0${d}`:void 0}}view(){let t=this.ams1().findIndex(o=>o.active),r=this.st("stage")??"";return{cam:this.cam(),ams:this.showAms(),dark:this.dark,screen:this.screen(),activeSlot:t>=0&&this.phase()!=="offline"?t:void 0,slotBusy:/filament_loading|filament_unloading|changing_filament/.test(r)}}renderStage(){return Wn(this.view(),this.uid,k4())}renderOverlay(){if(!this.ent("status"))return b;let e=this.phase(),t=this.num("progress"),r=this.left(),o=this.endClock(),a=this.num("layer"),H=this.num("total_layers"),n=this.st("task"),V,s="",L="",l=[];switch(e){case"printing":V=v`${this.fmt(t,0)}<span class="u">%</span>`,L=H?`Layer ${this.fmt(a,0)} of ${this.fmt(H,0)}`:"Printing",l=[r!==void 0?`${B5(r)} left`:"",o?`done ${o}`:""].filter(Boolean);break;case"preparing":V="Preparing",L=this.stageName()??"Getting ready";break;case"paused":V="Paused",L=t!==void 0?`${this.fmt(t,0)} %${H?` \xB7 layer ${this.fmt(a,0)} of ${this.fmt(H,0)}`:""}`:"Paused";break;case"finished":V="Done",L=o?`Finished ${o}`:"Finished";break;case"failed":V="Failed",s="dim",L=t!==void 0?`Stopped at ${this.fmt(t,0)} %`:"Stopped";break;case"offline":V="Offline",s="dim",L="Out of reach";break;default:{V="Idle";let[p,c]=this.temp("nozzle"),[m]=this.temp("bed");L="Ready to print",l=this.ent("nozzle")?[`Nozzle ${p} ${c}`,`bed ${m} ${c}`]:[]}}let d=e!=="printing"&&e!=="idle"&&e!=="offline"&&n?n:void 0;return v`<div class="hero left">
      <div class="big ${s}">${V}</div>
      <div class="cap">${L}</div>
      ${d?v`<div class="cap2 name">${d}</div>`:l.length?v`<div class="cap2">${l.map((p,c)=>v`${c?v`<span class="sep"> · </span>`:b}<span class="part">${p}</span>`)}</div>`:b}
    </div>`}handleStageTap(){return(this._config?.stage_tap??"more-info")!=="more-info"||!this.eid("camera")?!1:(this.moreInfo(this.eid("camera")),!0)}toSpool(e){return!e||e.empty?{col:[.5,.5,.5],r:0}:{col:Sr(e.color,[.6,.6,.6]),r:On(e.remain!==void 0?e.remain/100:.78)}}sceneState(){let{full:e,done:t}=this.heights(),r=this.bedTarget(),o=n=>this.toSpool(n),a=this.ams1(),H=this.ext();return{dark:this.dark,bedY:this.bedY??r.y,printH:r.print?t:0,printTotal:e,print:r.print,printCol:Sr(this.lastColor??this.printColor(),[.45,.47,.5]),light:this.st("light")==="on",ams:this.showAms(),spools:[0,1,2,3].map(n=>o(a[n])),ext:o(H)}}nextMove(e,t){let{done:r,full:o}=this.heights(),a=Math.min(1,r/Math.max(1,o)),n=(o<12?56:o>70?36:56-(o-12)/58*20)*(.8+.3*Math.sin(Math.PI*Math.min(a*1.08,1))-.1*a),V=(s,L)=>s+Math.random()*(L-s);switch(e){case"print":{let s=[-n,n,-n*.94,n*.94];for(let L of s)this.moves.push([L,150*t]);for(let L=0;L<6;L++)this.moves.push([V(-n*.85,n*.85),260*t]);break}case"probe":{let s=[-90,-60,-30,0,30,60,90],L=s[this.probeI%s.length];this.probeI++,this.moves.push([L,160]),this.headWait=.35;break}case"purge":{this.moves.push([-108+V(-6,6),90]);break}case"park":this.moves.push([this.phase()==="paused"?-108:0,140]);break;default:this.moves.push([0,140])}}moveHead(e){let t=this.activity(),r=t==="print"||t==="probe"||t==="purge",o=Pd[this.speedName()]??1;if(this.headWait>0){this.headWait-=e;return}if(Math.abs(this.headX-this.headTo)<.01){if(!this.moves.length){if(!r&&Math.abs(this.headX-(t==="park"&&this.phase()==="paused"?-108:0))<.01)return;this.nextMove(t,o)}let a=this.moves.shift();a&&(this.headTo=Math.max(-115,Math.min(90,a[0])),this.headV=a[1])}this.headX=o2(this.headX,this.headTo,this.headV,e)}wantsAnimation(){let e=this.activity(),t=this.bedTarget().y,r=this.isTrue("door")?92:0;return e==="print"||e==="probe"||e==="purge"||Math.abs(this.headX-this.headTo)>.01||this.moves.length>0||this.bedY!==void 0&&Math.abs(this.bedY-t)>.01||this.doorA!==void 0&&Math.abs(this.doorA-r)>.01||this.headWantsHome()}headWantsHome(){let e=this.activity(),t=e==="park"&&this.phase()==="paused"?-108:0;return(e==="park"||e==="home")&&Math.abs(this.headX-t)>.01}onFrame(e,t){let r=this.cam(),o=this.isTrue("door")?92:0;this.doorA=o2(this.doorA??o,o,190,e),this.stage?.door(r,this.doorA,this.dark);let a=this.bedTarget().y;this.bedY=o2(this.bedY??a,a,30,e);let H=Math.abs(this.bedY-a)<.001;(this.bedDrawn===void 0||Math.abs(this.bedY-this.bedDrawn)>=.25||H&&this.bedY!==this.bedDrawn)&&(H||t-this.lastDraft>80)&&(this.lastDraft=t,this.paint(H?"final":"draft")),this.moveHead(e),this.stage?.head(r,this.headX)}paint(e){if(!this.stage)return;let t=this.sceneState();this.stage.paint(this.cam(),t,e),this.bedDrawn=t.bedY}paintAmsRow(){if(!this.stage)return;let e=this.sceneState();for(let t of this.renderRoot.querySelectorAll("canvas.bl-ams")){let r=this.amsUnits[Number(t.dataset.unit)];if(!r)continue;let o=[0,1,2,3].map(a=>this.toSpool(r.trays[a]?this.spool(r.trays[a],""):void 0));this.stage.paintAms(t,{...e,spools:o})}}willUpdate(e){super.willUpdate(e);let t=this.phase();if(t==="printing"||t==="preparing"||t==="paused"){let r=this.printColor();r&&(this.lastColor=r)}else(t==="idle"||t==="offline")&&(this.lastColor=void 0);if((!this.animationsEnabled||this.bedY===void 0)&&(this.bedY=this.bedTarget().y),(!this.animationsEnabled||this.doorA===void 0)&&(this.doorA=this.isTrue("door")?92:0),!this.animationsEnabled){let r=this.activity();this.headX=r==="park"&&t==="paused"?-108:0,this.headTo=this.headX,this.moves=[]}}updated(e){super.updated(e);let t=this.cam();if(!this.stage){this.stage=new u8(this.renderRoot),this.unRestore=qn(()=>{this.stage?.reset(),this.paint("final"),this.paintAmsRow(),this.stage?.door(this.cam(),this.doorA??0,this.dark),this.stage?.head(this.cam(),this.headX)});let o=this.renderRoot.querySelector("canvas.bl-obj");o&&typeof ResizeObserver<"u"&&(this.ro=new ResizeObserver(()=>{this.paint("final"),this.paintAmsRow(),this.stage?.door(this.cam(),this.doorA??0,this.dark),this.stage?.head(this.cam(),this.headX)}),this.ro.observe(o))}this.bedY!==void 0&&Math.abs(this.bedY-this.bedTarget().y)>.001&&this.animationsEnabled||this.paint("final"),this.paintAmsRow(),this.stage.door(t,this.doorA??0,this.dark),this.stage.head(t,this.headX),this.paintPick()}};S9.styles=[_1,k1,U`${R1(Un)}`,U`
      :host {
        --aa-accent: #00ae42;
      }
      .hero .big.dim {
        color: var(--aa-fg2);
      }
      .hero .cap2 .part {
        white-space: nowrap;
      }
      .hero .cap2.name {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      @container (max-width: 400px) {
        .hero .cap2 .part {
          display: block;
        }
        .hero .cap2 .part::first-letter {
          text-transform: uppercase;
        }
        .hero .cap2 .sep {
          display: none;
        }
      }
      .filament {
        display: grid;
        gap: 8px;
      }
      .trays {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 6px;
      }
      .tray {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr);
        align-items: center;
        gap: 8px;
        padding: 7px 8px;
        border-radius: 12px;
        border: 1.5px solid transparent;
        background: var(--aa-surface);
        font: inherit;
        color: inherit;
        text-align: left;
        cursor: pointer;
        min-width: 0;
      }
      .tray:hover {
        background: var(--aa-surface-strong);
      }
      .tray.active {
        border-color: var(--aa-accent);
      }
      .tray .sw {
        width: 22px;
        height: 22px;
        border-radius: 50%;
        box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--aa-fg) 22%, transparent);
        position: relative;
      }
      .tray.empty .sw {
        background: repeating-linear-gradient(45deg, transparent 0 3px, color-mix(in srgb, var(--aa-fg) 14%, transparent) 3px 5px);
      }
      .tray .t {
        font-size: 0.8rem;
        font-weight: 600;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .tray .s {
        font-size: 0.7rem;
        color: var(--aa-fg2);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        font-variant-numeric: tabular-nums;
      }
      .trays.one {
        grid-template-columns: minmax(0, 1fr);
        max-width: 50%;
      }
      /* AMS units standing beside the printer, in a row under it on the stage's backdrop */
      .amsrow {
        display: grid;
        grid-template-columns: repeat(var(--n), minmax(0, 1fr));
        gap: 4px 10px;
        padding: 0 12px 10px;
      }
      .amsrow.one {
        grid-template-columns: minmax(0, 0.56fr);
        justify-content: center;
      }
      .amsunit {
        display: grid;
        gap: 2px;
        min-width: 0;
      }
      .amsunit .amscap {
        font-size: 0.72rem;
        line-height: 1.3;
        color: var(--aa-fg2);
        text-align: center;
        font-variant-numeric: tabular-nums;
      }
      .amsunit .amscap span {
        display: inline-block;
        max-width: 100%;
        vertical-align: top;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      @container (max-width: 480px) {
        .amsrow.many {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }
      @container (max-width: 380px) {
        .trays {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
        .trays.one {
          max-width: none;
        }
      }
      .chip.confirm {
        background: color-mix(in srgb, var(--aa-error) 18%, transparent);
      }
      /* the nozzle's and the plate's targets, side by side when there's room */
      .targets {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 8px 14px;
      }
      @container (max-width: 380px) {
        .targets {
          grid-template-columns: minmax(0, 1fr);
        }
      }
      /* picking a spool to load: the trays that can load stand out */
      .trays.picking .tray:not([disabled]) {
        border-color: color-mix(in srgb, var(--aa-accent) 55%, transparent);
      }
      .tray[disabled] {
        opacity: 0.45;
        cursor: default;
      }
      /* the plate's objects, to pick which to skip */
      .row-head.unit {
        flex-wrap: wrap;
        row-gap: 2px;
      }
      .row-head.unit > span {
        min-width: 0;
        max-width: 100%;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .row-head.unit > span:last-child {
        margin-left: auto;
      }
      .objects {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
        gap: 6px;
        max-height: 196px;
        overflow-y: auto;
      }
      .object {
        display: flex;
        align-items: center;
        gap: 7px;
        min-width: 0;
        padding: 7px 9px;
        border-radius: 10px;
        border: 1.5px solid transparent;
        background: var(--aa-surface);
        font: inherit;
        font-size: 0.8rem;
        color: inherit;
        text-align: left;
        cursor: pointer;
      }
      .object .nm {
        min-width: 0;
        overflow: hidden;
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 2;
        line-height: 1.25;
        overflow-wrap: anywhere;
      }
      .object .no {
        flex: none;
        margin-left: auto;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }
      .object svg {
        flex: none;
        width: 18px;
        height: 18px;
        color: var(--aa-fg2);
      }
      .object.sel {
        border-color: var(--aa-error);
      }
      .object.sel svg {
        color: var(--aa-error);
      }
      .object[disabled] {
        cursor: default;
        color: var(--aa-fg2);
        text-decoration: line-through;
      }
      /* the plate's pick image: its objects, recoloured, to tap */
      canvas.pick {
        display: block;
        margin: 0 auto;
        max-width: 100%;
        max-height: 180px;
        cursor: pointer;
      }
      /* the menus under the controls: the integration's actions, the printer's diagnostics */
      .menu {
        display: grid;
        gap: 14px;
        padding: 12px;
        border-radius: 14px;
        border: 1px solid var(--aa-hairline);
      }
      .hint.ok,
      .hint.warn {
        color: var(--aa-fg);
        padding-left: 8px;
        border-left: 3px solid var(--aa-ok);
      }
      .hint.warn {
        border-left-color: var(--aa-warn);
      }
      /* Move: the toolhead's pad, and the bed's up and down */
      .move {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: center;
        gap: 10px 28px;
      }
      .dpad {
        display: grid;
        grid-template-columns: repeat(3, 44px);
        grid-auto-rows: 44px;
        gap: 4px;
      }
      .zpad {
        display: grid;
        grid-template-rows: 44px auto 44px;
        justify-items: center;
        align-items: center;
        gap: 4px;
      }
      .zpad .zl {
        font-size: 0.75rem;
        color: var(--aa-fg2);
      }
      .pad {
        display: grid;
        place-items: center;
        width: 44px;
        height: 44px;
        padding: 0;
        border: none;
        border-radius: 12px;
        background: var(--aa-surface);
        color: var(--aa-fg);
        cursor: pointer;
      }
      .pad:hover {
        background: var(--aa-surface-strong);
      }
      .pad svg {
        width: 22px;
        height: 22px;
      }
      .pad.home svg {
        color: var(--aa-accent);
      }
      .pad[disabled] {
        opacity: 0.45;
        cursor: default;
      }
      .steps {
        justify-self: center;
        width: 100%;
        max-width: 240px;
      }
      /* a line of G-code to send */
      .gcode {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .gcode input {
        flex: 1;
        /* its 20 characters' worth would otherwise set the row's least width, wider than a narrow card */
        width: 0;
        min-width: 0;
        height: 36px;
        box-sizing: border-box;
        padding: 0 12px;
        border-radius: 12px;
        border: 1px solid var(--aa-hairline);
        background: var(--aa-surface);
        color: var(--aa-fg);
        font: inherit;
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
        font-size: 0.84rem;
      }
      .gcode input:focus {
        outline: 2px solid color-mix(in srgb, var(--aa-accent) 60%, transparent);
        outline-offset: 1px;
      }
      .gcode input[disabled] {
        opacity: 0.45;
      }
    `,V8];var s1={hw:163.7,hd:164.6,h:548,foot:11.5},c5=s1.hd,E5={x:-56.6,angle:20},Nd=C=>Math.max(0,E5.x-C)*Math.tan(E5.angle*Math.PI/180),$1={y0:5,y1:182,lip:7.5,seam:174},A8={x:120,z:150,r:12},p5={x0:-29.6,x1:-7.5,depth:9,bevel:-56.6,step:-38.4,stepDepth:7},R2={L1:[[-163.7,24.4],[-29.6,64.8]],L2:[[-163.7,11],[-29.6,49.2]],R1:[[-7.5,86.4],[163.7,25.3]],R2:[[-29.6,62.6],[163.7,22]],R3:[[-29.6,48.5],[163.7,9.8]],tilt:{wedge:18,band:45,under:62}},O3=[[-29.6,63],[-7.5,86.4]],K1={x0:79,x1:148,y1:169.6,foot:[[79,64],[148,39.2]],r:5,proud:1.2,display:{x0:84.5,x1:143.5,y0:67,y1:163.5}};var s2={y0:$1.y1,wall:3,chamfer:13,visor:{left:[-143.1,543],right:[145.6,542],apex:[-33,495],tilt:45},grip:{y:409,z:60,r:17,out:3.5}},Or=189.5,L1={hw:141,hd:86,z:8,y0:186.5,y1:233,wall:4,flange:5,resin:26,r:10},T3={x:145.7,r:11.5,y0:239.5,y1:250.5,post:3.6},i2={hw:114,hd:64,t:6.6,z:8},Q1={posts:[[-96,28],[-57,-28],[57,-28],[96,28]],postR:3.4,gap:28,cap:{hwTop:120,hwBottom:116,h:23,hd:30},arm:{hw:20,h:16}},f8=220,R3=5,Tr=152,P4=C=>Or+C,u1={z:-138,rails:[-31,31],railHw:6.7,screw:{x:-1.5,r:4.2},top:535,towerHw:38,bolts:{y:503.7,step:61},carriage:{hw:40,h:62,y:30}},u2={x0:-152,x1:-56.6,y0:228,y1:330,z:-150,ring:{x:-110,y:280.5,r:33.5},screws:{x:-110,dx:33.4,y:[242.2,309.3]}},o1={body:{x0:103,x1:124,y0:233,y1:271,z0:118,z1:150},lens:{x:111.9,y:253.2,r:7.6},box:{x0:118.8,x1:140.9,y0:272.6,y1:311,z0:124,z1:150},window:{x0:127.5,x1:134.5,y0:283.3,y1:301}},_2=[600,460],CV=3200,oV=330;function Wd(){let C=[];for(let s of[-s1.hw-s2.grip.out,s1.hw+s2.grip.out])for(let L of[0,s1.h])for(let l of[-s1.hd,s1.hd])C.push([s,L,l]);let i=T1({target:[0,oV,0],azimuth:0,elevation:0,distance:CV,scale:1,at:[0,0]}),e=1/0,t=-1/0,r=1/0,o=-1/0;for(let s of C){let[L,l]=W1(i,s);e=Math.min(e,L),t=Math.max(t,L),r=Math.min(r,l),o=Math.max(o,l)}let a=_2[0]-34,H=_2[1]-12,V=Math.min((H-12)/(o-r),(a-_2[0]*.44)/(t-e));return T1({target:[0,oV,0],azimuth:0,elevation:0,distance:CV,scale:V,at:[a-V*t,H-V*o]})}var Gd;function Z9(){return Gd??=Wd()}var _9=(C,i)=>{let e=W1(C,i);return[e[0],e[1]]};function Rr(C,i,e,t){let r=_9(C,i),o=_9(C,[i[0]+e[0],i[1]+e[1],i[2]+e[2]]),a=_9(C,[i[0]+t[0],i[1]+t[1],i[2]+t[2]]);return{o:r,u:[o[0]-r[0],o[1]-r[1]],v:[a[0]-r[0],a[1]-r[1]]}}var aV=(C,i=.2)=>Rr(C,[0,0,c5+i],[1,0,0],[0,-1,0]),Pr=(C,i,e=.3)=>Rr(C,[i,0,c5-Nd(i)+e],[1,0,Math.tan(E5.angle*Math.PI/180)],[0,-1,0]),HV=C=>Rr(C,[K1.display.x0,K1.display.y1,c5+K1.proud+.15],[1,0,0],[0,-1,0]),w9=(C,i)=>C[0][1]+(C[1][1]-C[0][1])*(i-C[0][0])/(C[1][0]-C[0][0]),qv={front:{w:1024,h:1024,cam:T1({target:[0,300,c5],azimuth:0,elevation:0,distance:3e3,scale:1.81,at:[469.5,1011-300*1.81]})}};var q0=C=>C.toFixed(3),nV=C=>`matrix(${q0(C.u[0])} ${q0(C.u[1])} ${q0(C.v[0])} ${q0(C.v[1])} ${q0(C.o[0])} ${q0(C.o[1])})`,Ud="'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",Fr=(C,i)=>`${nV(C)} scale(${q0(1/1.81)}) translate(${q0(-(469.5+1.81*i))} -1011)`,qd=C=>C.map(([i,e])=>`${i},${e}`).join(" ");function Br(C,i,e,t,r,o,a,H,n){let V=[],s=n*(t-e);for(let L=r;L<o+a-s;L+=a)V.push(`M${e} ${L.toFixed(2)}L${t} ${(L+s).toFixed(2)}V${(L+s+H).toFixed(2)}L${e} ${(L+H).toFixed(2)}Z`);return g`<clipPath id=${C}><polygon points=${qd(i)} /></clipPath><path d=${V.join("")} clip-path=${`url(#${C})`} />`}var jd=C=>g`
  <circle cx="211" cy="88.5" r="2.9" />
  <path class="ln" d="M211 88.5L330 176L352.6 198.5V345L323.4 373.5V598.5L352.7 628V648" />
  <polygon points="322.4,397 328.6,404 328.6,561 322.4,568" />
  <circle cx="352.7" cy="648.5" r="2.9" />
  <polygon points="347,177.4 358,177.4 353.6,186.6" />
  ${Br(`${C}-hl`,[[320,195],[343.3,195],[348.7,200.7],[348.7,326],[322,363],[320,363]],319,350,185.25,363,19,5.6,-.75)}`,Kd=C=>g`
  <circle cx="734" cy="76.5" r="3.1" />
  <path class="ln" d="M734 76.5L504 186L480.3 216.5V326.7L505.2 351V465L479.6 490.5V648" />
  <circle cx="479.6" cy="650.3" r="2.9" />
  <polygon points="510,166 527,155 531,155 531,216 510,216" />
  <polygon points="471,193.4 481,193.4 474.6,202.6" />
  <path d="M491 218H529V228.5H491Z
    M491 234H529V240H491Z M491 234H499.5V263H491Z M506.5 234H514.5V263H506.5Z M520 234H529V263H520Z M491 254H514.5V263H491Z
    M491 270H529V275.5H491Z M512 275.5L521 275.5L530 289V297.5H524Z M503 275.5L512 275.5L497.5 299H490V294.5Z" />
  ${Br(`${C}-hr`,[[485,489],[511,463],[513.3,463],[513.3,641.7],[485,641.7]],484,514,476.4,642,19.1,6,-.8)}`,Qd=C=>g`
  <g class="frame">
    <polygon points="197,707 257,707 257,895 245,895 245,712.5 203,712.5 203,736 197,736" />
    <polygon points="196,926.5 242,895 257,895 257,897.5 211,929 201,935 196,935" />
    ${Br(`${C}-hg`,[[196,738],[204,738],[204,905],[196,912]],195,205,741,912,17.6,4.2,-1.45)}
  </g>
  <text class="name" transform="translate(209.5 728) rotate(90)" font-size="41" font-weight="700" textLength="165" lengthAdjust="spacingAndGlyphs">ELEGOO</text>
  <text class="slogan" transform="translate(248.2 729) rotate(90)" font-size="8.2" font-weight="600" textLength="163" lengthAdjust="spacingAndGlyphs">Create The Future · Innovation At Your Fingertips</text>`,m5=K1.display.x1-K1.display.x0,VV=K1.display.y1-K1.display.y0,$9="#3fbf5a";function Yd(C,i){return C.length>i?`${C.slice(0,i-1)}\u2026`:C}var sV=C=>g`
  <rect x="5" y="5.6" width="1.6" height="3.4" rx="0.7" fill=${$9} />
  <circle cx="5.8" cy="9.3" r="1.1" fill=${$9} />
  ${C.temp?g`<text x="8.6" y="9.6" font-size="2.7" fill="#e6e7e9">${C.temp}</text>`:b}
  <path d="M50.4 9.6 l1.6 -1.7 a2.4 2.4 0 0 0 -3.2 0 z M47.6 6.9 a4.2 4.2 0 0 1 4.8 0" fill="#c9ccd1" stroke="#c9ccd1" stroke-width="0.35" />
  <rect x="43" y="7" width="3" height="2.4" rx="0.5" fill="none" stroke="#c9ccd1" stroke-width="0.4" />`;function v8(C,i,e,t){return g`<rect x=${C} y=${i} width="26.6" height="37.4" rx="2" fill="#26282b" stroke="#34373b" stroke-width="0.25" />
    <g transform=${`translate(${C+13.3} ${i+15.5})`}>${t}</g>
    <text x=${C+13.3} y=${i+29.3} font-size="2.6" fill="#e9eaec" text-anchor="middle">${e}</text>`}var Xd=g`<g fill="none" stroke="#9ea3a9" stroke-width="0.5">
    <rect x="-6" y="-4.6" width="12" height="3.6" rx="0.6" />
    <path d="M-4.2 -4.6 v-1.6 h8.4 v1.6 M-8 3.2 h16 M-6.6 3.2 v-1.8 M6.6 3.2 v-1.8 M-3.5 3.2 v-1.2 M0 3.2 v-1.2 M3.5 3.2 v-1.2" />
  </g>`,Jd=g`<g transform="rotate(45)">
    <rect x="-1" y="-8" width="2" height="12" rx="0.6" fill="#d9dce0" />
    <rect x="-1.5" y="1.5" width="3" height="6.5" rx="1" fill=${$9} />
  </g>
  <g transform="rotate(-45)">
    <rect x="-1" y="-5" width="2" height="12.5" rx="0.6" fill="#d9dce0" />
    <path d="M-3 -5.5 a3 3 0 1 1 6 0 l-1.4 0.2 v-2.2 h-3.2 v2.2 z" fill="#d9dce0" />
  </g>`,ec=g`<circle r="4.4" fill="none" stroke="#c6c9cd" stroke-width="2.6" stroke-dasharray="1.7 1.75" />
  <circle r="3.6" fill="#c6c9cd" /><circle r="1.6" fill="#26282b" />`,tc=g`<rect x="-6" y="-4.4" width="12" height="2.6" rx="1.3" fill="none" stroke="#9ea3a9" stroke-width="0.45" />
  <circle cx="-4.4" cy="-3.1" r="2" fill="#d9dce0" />
  <rect x="-6" y="1.8" width="12" height="2.6" rx="1.3" fill=${$9} />
  <circle cx="4.4" cy="3.1" r="2" fill="#f2f3f4" />`,rc=C=>g`${sV(C)}
  ${v8(2,16,"Print",Xd)}${v8(30.9,16,"Tool",Jd)}
  ${v8(2,55.8,"Settings",ec)}${v8(30.9,55.8,"Device info",tc)}`;function ic(C,i,e,t,r){let o=i+t/2,a=e+r*.16,H=e+r*.86;return g`<rect x=${i} y=${e} width=${t} height=${r} rx="2" fill="#26282b" />
    <rect x=${o-t*.3} y=${a-1.6} width=${t*.6} height="1.6" rx="0.4" fill="#8d9298" />
    <path d=${`M ${o-t*.13} ${a} L ${o+t*.13} ${a} C ${o+t*.2} ${a+r*.25}, ${o+t*.06} ${H-r*.2}, ${o+t*.11} ${H} L ${o-t*.11} ${H} C ${o-t*.06} ${H-r*.2}, ${o-t*.2} ${a+r*.25}, ${o-t*.13} ${a} Z`}
      fill=${C} opacity="0.92" />`}function Cc(C,i){let e=Math.max(0,Math.min(100,C.mode==="done"?100:C.pct??0)),t=C.mode==="paused"?"#f2a33a":C.mode==="stopped"?"#e5484d":$9,r=C.mode==="preparing"?"Preparing":C.mode==="done"?"Completed":C.mode==="stopped"?"Stopped":C.mode==="paused"?"Paused":`${Math.round(e)}%`,o=C.mode==="printing"?8:5.2,a=14,H=30;return g`${sV(C)}
    ${C.cover?g`<rect x="2" y=${a} width=${m5-4} height=${H} rx="2" fill="#26282b" />
          <clipPath id=${`${i}-thumb`}><rect x="2" y=${a} width=${m5-4} height=${H} rx="2" /></clipPath>
          <image href=${C.cover} x="2" y=${a} width=${m5-4} height=${H} preserveAspectRatio="xMidYMid meet" clip-path=${`url(#${i}-thumb)`} />`:ic(C.resin,2,a,m5-4,H)}
    ${C.file?g`<text x="3" y="50" font-size="2.6" fill="#c9ccd1">${Yd(C.file,26)}</text>`:b}
    <text x="3" y="60" font-size=${o} font-weight="600" fill=${C.mode==="printing"?"#fff":t}>${r}</text>
    ${C.left&&(C.mode==="printing"||C.mode==="paused")?g`<text x=${m5-3} y="60" font-size="2.8" fill="#c9ccd1" text-anchor="end">${C.left}</text>`:b}
    <rect x="3" y="63" width=${m5-6} height="1.8" rx="0.9" fill="#33373c" />
    <rect x="3" y="63" width=${(m5-6)*e/100} height="1.8" rx="0.9" fill=${t} />
    <text x="3" y="70" font-size="2.6" fill="#9aa0a8">${C.mode==="preparing"?C.stage??"Getting ready":C.layer?`Layer ${C.layer}`:""}</text>
    ${C.mode==="printing"||C.mode==="paused"||C.mode==="preparing"?g`<rect x="2" y="76" width="26.6" height="16.4" rx="2" fill="#26282b" />
          <rect x="30.9" y="76" width="26.6" height="16.4" rx="2" fill="#26282b" />
          ${C.mode==="paused"?g`<path d="M13.3 81 l4.6 3.2 l-4.6 3.2 z" fill="#e9eaec" />`:g`<rect x="12.6" y="81" width="1.5" height="6.4" fill="#e9eaec" /><rect x="16" y="81" width="1.5" height="6.4" fill="#e9eaec" />`}
          <rect x="41.8" y="81.8" width="4.8" height="4.8" rx="0.5" fill="#e5484d" />`:g`<rect x="2" y="76" width=${m5-4} height="16.4" rx="2" fill="#26282b" />
          <text x=${m5/2} y="85.6" font-size="2.8" fill="#e9eaec" text-anchor="middle">Back to home</text>`}`}function oc(C,i){return g`<g class="el-ui">
    <rect x="0" y="0" width=${m5} height=${VV} rx="0.6" fill="#0b0c0e" />
    ${C.mode==="home"?rc(C):Cc(C,i)}
  </g>`}function ac(C){return g`<defs>
      <linearGradient id=${`${C}-glare`} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stop-color="#fff" stop-opacity="0.1" />
        <stop offset="0.15" stop-color="#fff" stop-opacity="0.16" />
        <stop offset="0.35" stop-color="#fff" stop-opacity="0.13" />
        <stop offset="0.48" stop-color="#fff" stop-opacity="0.05" />
        <stop offset="1" stop-color="#fff" stop-opacity="0.01" />
      </linearGradient>
    </defs>
    <rect class="el-glare" x="0" y="0" width=${m5} height=${VV} rx="0.6" fill=${`url(#${C}-glare)`} />`}var Hc=g`<path class="el-mark" d="M58.4 121.4 c-1.1 -1.35 -2.8 -1.35 -2.8 0 s1.7 1.35 2.8 0 s2.8 -1.35 2.8 0 s-1.7 1.35 -2.8 0 z" fill="none" stroke-width="0.55" />`;function nc(C,i,e){let t=_9(C,[0,L1.y1,L1.z+L1.hd]),r=$2(C,[0,L1.y1,L1.z]);return g`<svg class="el-glow" viewBox=${`0 0 ${e[0]} ${e[1]}`} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs>
      <radialGradient id=${`${i}-uv`}>
        <stop offset="0" stop-color="#b07cff" stop-opacity="0.95" />
        <stop offset="0.45" stop-color="#7d4dff" stop-opacity="0.5" />
        <stop offset="1" stop-color="#5a2cff" stop-opacity="0" />
      </radialGradient>
      <clipPath id=${`${i}-rim`}><rect x="0" y="0" width=${e[0]} height=${t[1]} /></clipPath>
    </defs>
    <ellipse cx=${t[0]} cy=${t[1]} rx=${(L1.hw+14)*r} ry=${78*r} fill=${`url(#${i}-uv)`} clip-path=${`url(#${i}-rim)`} />
  </svg>`}function LV(C,i,e){let[t,r]=C.size??_2,o=C.cam;return v`<canvas class="el-floor"></canvas>
    <canvas class="el-inside"></canvas>
    <canvas class="el-plate"></canvas>
    <canvas class="el-near"></canvas>
    ${e?nc(o,i,[t,r]):b}
    <canvas class="el-obj"></canvas>
    <svg class="el-top ${C.dark?"el-dark":""}" viewBox=${`0 0 ${t} ${r}`} preserveAspectRatio="xMidYMid meet" role="img"
      aria-label="ELEGOO Saturn 4 Ultra 16K resin 3D printer" font-family=${Ud}>
      ${e?g`
          <g class="el-print" transform=${Fr(Pr(o,-100,.4),-100)}>${jd(i)}</g>
          <g class="el-print" transform=${Fr(aV(o,.4),0)}>${Kd(i)}</g>
          <g class="el-logo" transform=${Fr(Pr(o,-134,.3),-134)}>${Qd(i)}</g>
          <g class="el-screen" transform=${nV(HV(o))}>
            ${C.screen?oc(C.screen,i):b}
            ${ac(i)}
            ${Hc}
          </g>`:g`<text x=${t/2} y=${r/2} text-anchor="middle" font-size="12" fill="currentColor" opacity="0.6">3D view needs WebGL</text>`}
    </svg>`}var lV=`
  .el-print { fill: #fff; opacity: 0.93; }
  .el-print .ln { fill: none; stroke: #fff; stroke-width: 2.4; stroke-linejoin: miter; }
  .el-logo .frame { fill: #f4f5f6; }
  .el-logo .name { fill: #121314; }
  .el-logo .slogan { fill: #1b1c1e; }
  .el-mark { stroke: #c9ccd1; opacity: 0.85; }
  .el-glare { pointer-events: none; }
  .el-dark .el-glare { opacity: 0.5; }
  .el-glow { mix-blend-mode: screen; opacity: 0; pointer-events: none; }
`;var S1=(C,i,e)=>`vec3(${M(C)}, ${M(i)}, ${M(e)})`,Vc=(C,i)=>[C[0]-i[0],C[1]-i[1],C[2]-i[2]],sc=(C,i)=>C[0]*i[0]+C[1]*i[1]+C[2]*i[2],Lc=(C,i)=>[C[1]*i[2]-C[2]*i[1],C[2]*i[0]-C[0]*i[2],C[0]*i[1]-C[1]*i[0]],F3=C=>{let i=Math.hypot(C[0],C[1],C[2])||1;return[C[0]/i,C[1]/i,C[2]/i]},O9=(C,i)=>[C[0],C[1],C[2],sc(C,i)],MV=(C,i,e)=>(C[3]-C[0]*i-C[1]*e)/C[2];function T9(C,i,e){let t=F3(Vc(i,C)),r=F3([-t[2],0,t[0]]);r[2]<0&&(r=[-r[0],-r[1],-r[2]]);let o=F3(Lc(t,r));o[1]>0&&(o=[-o[0],-o[1],-o[2]]);let a=e*Math.PI/180;return O9(F3([r[0]*Math.cos(a)+o[0]*Math.sin(a),r[1]*Math.cos(a)+o[1]*Math.sin(a),r[2]*Math.cos(a)+o[2]*Math.sin(a)]),C)}var g8=E5.angle*Math.PI/180,xV=O9([-Math.sin(g8),0,Math.cos(g8)],[E5.x,0,c5]),lc=O9(F3([p5.stepDepth,0,p5.step-p5.bevel]),[p5.bevel,0,c5]),R9=(C,i,e=C[0][0],t=C[1][0])=>[[e,w9(C,e),MV(i,e,w9(C,e))],[t,w9(C,t),MV(i,t,w9(C,t))]],Mc=[0,0,1,c5],dV=R9(R2.L1,xV,R2.L1[0][0],E5.x),gV=T9(dV[0],dV[1],R2.tilt.band),cV=R9(R2.L2,gV),dc=T9(cV[0],cV[1],R2.tilt.under),pV=R9(R2.R1,Mc),bV=T9(pV[0],pV[1],R2.tilt.wedge),mV=R9(R2.R2,bV),yV=T9(mV[0],mV[1],R2.tilt.band),uV=R9(R2.R3,yV),cc=T9(uV[0],uV[1],R2.tilt.under),hV=(()=>{let C=(O3[1][1]-O3[0][1])/(O3[1][0]-O3[0][0]);return O9(F3([C,-1,0]),[O3[0][0],O3[0][1],0])})(),pc=(()=>{let[[C,i],[e,t]]=K1.foot;return O9(F3([(t-i)/(e-C),-1,0]),[C,i,0])})(),[AV,fV,d0]=[s2.visor.left,s2.visor.right,s2.visor.apex],SV=(fV[1]-d0[1])/(fV[0]-d0[0]),_V=(AV[1]-d0[1])/(d0[0]-AV[0]),Er=1/Math.tan(s2.visor.tilt*Math.PI/180),mc=1/Math.hypot(1,Er,Math.max(_V,SV)+Math.tan(g8)*Er),D5=C=>`vec4(${C.map(M).join(", ")})`,vV=C=>`(${M(C[0][1])} + (p.x - ${M(C[0][0])}) * ${M((C[1][1]-C[0][1])/(C[1][0]-C[0][0]))})`,x8=150,P3={apex:[-8,459],slopeR:(525.4-459)/155,slopeL:66/138},uc=i2.z+i2.hd+4,k9=(C,i,e)=>`
vec2 ${C}(vec3 ro, vec3 rd, float tmin, float tmax, float pix) {
  float t = tmin;
  vec2 h = vec2(1e5, 0.0);
  for (int i = 0; i < ${e}; i++) {
    vec3 p = ro + rd * t;
    h = ${i}(p);
    float eps = max(0.02, pix * t);
    if (abs(h.x) < eps && h.y > 0.0) return vec2(t, h.y);
    t += h.x > 0.0 ? max(h.x * 0.9, eps * 0.5) : h.x * 0.9;
    if (t > tmax) return vec2(-1.0, 0.0);
  }
  return h.x < 2.0 && h.x > -0.5 && h.y > 0.0 ? vec2(t, h.y) : vec2(-1.0, 0.0);
}
vec3 ${C}N(vec3 p, float e) {
  const vec2 k = vec2(1.0, -1.0);
  return normalize(k.xyy * ${i}(p + k.xyy * e).x + k.yyx * ${i}(p + k.yyx * e).x + k.yxy * ${i}(p + k.yxy * e).x + k.xxx * ${i}(p + k.xxx * e).x);
}
float ${C}AO(vec3 p, vec3 n) {
  float occ = 0.0;
  float sca = 1.0;
  for (int i = 0; i < 5; i++) {
    float hh = 0.8 + 6.0 * float(i);
    float d = ${i}(p + n * hh).x;
    occ += (hh - d) * sca;
    sca *= 0.7;
  }
  return clamp(1.0 - 0.035 * occ, 0.0, 1.0);
}
float ${C}Shadow(vec3 ro, vec3 rd, float tmax, float k) {
  float res = 1.0;
  float t = 1.0;
  for (int i = 0; i < 96; i++) {
    float h = ${i}(ro + rd * t).x;
    res = min(res, k * h / t);
    if (res < 0.002) return 0.0;
    t += clamp(h, 0.5, 9.0);
    if (t > tmax) break;
  }
  res = clamp(res, 0.0, 1.0);
  return res * res * (3.0 - 2.0 * res);
}
`,hc=()=>`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
${z0}
uniform float uDark;
uniform float uLayer;   // 0 floor, 1 inside, 2 platform, 3 the vat's front, 4 body, 5 body tinted (trace)
uniform float uPlateY;  // the plate's underside (mm above the floor)
uniform vec3 uPrint;    // printed height, the print's full height, 1 when there's a print on the plate
uniform vec3 uResin;    // the resin's colour (linear)

// ---- materials ---------------------------------------------------------------------------------------
#define M_BASE 1.0
#define M_FOOT 2.0
#define M_SCREEN 3.0
#define M_GRIP 4.0
#define M_SMOKE 5.0
#define M_WALL 10.0
#define M_DECK 11.0
#define M_VAT 12.0
#define M_KNOB 13.0
#define M_RAIL 14.0
#define M_SCREW 15.0
#define M_BLACK 16.0
#define M_PANEL 17.0
#define M_CAM 18.0
#define M_LENS 19.0
#define M_CAMBOX 20.0
#define M_PLATE 30.0
#define M_POST 31.0
#define M_CAP 32.0
#define M_PRINT 33.0

/** Fine detail (the lead screw's thread) only where it's seen: shadows and occlusion go without. */
bool gFine = true;

// ---- noise -----------------------------------------------------------------------------------------
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 u = fract(p);
  u = u * u * (3.0 - 2.0 * u);
  return mix(mix(hash12(i), hash12(i + vec2(1.0, 0.0)), u.x), mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x), u.y);
}

// ---- distance primitives ---------------------------------------------------------------------------
float sdBox(vec3 p, vec3 b) {
  vec3 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0);
}
float rbox(vec3 p, vec3 c, vec3 h, float r) {
  return sdBox(p - c, h - r) - r;
}
float sdBox2(vec2 p, vec2 b) {
  vec2 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
}
float sdRRect(vec2 p, vec2 b, float r) {
  return sdBox2(p, b - r) - r;
}
/** A 2D profile pushed out along an axis between a0 and a1, its edges rounded to r. */
float extrude(float d2, float a, float a0, float a1, float r) {
  vec2 w = vec2(d2 + r, abs(a - (a0 + a1) * 0.5) - (a1 - a0) * 0.5 + r);
  return min(max(w.x, w.y), 0.0) + length(max(w, 0.0)) - r;
}
float sdHex(vec2 p, float r) {
  const vec3 k = vec3(-0.866025404, 0.5, 0.577350269);
  p = abs(p);
  p -= 2.0 * min(dot(k.xy, p), 0.0) * k.xy;
  p -= vec2(clamp(p.x, -k.z * r, k.z * r), r);
  return length(p) * sign(p.y);
}
vec2 opU(vec2 a, vec2 b) {
  return a.x < b.x ? a : b;
}
float pl(vec3 p, vec4 q) {
  return dot(p, q.xyz) - q.w;
}
float inside(float d, float aa) {
  return 1.0 - smoothstep(-aa, aa, d);
}

// ---- the front: two parts and the spine between them -----------------------------------------------
const float X0 = ${M(p5.x0)};
const float X1 = ${M(p5.x1)};
const float FRONT = ${M(c5)};

/** The front's surfaces, as solid (negative inside): square on the right, turned back on the left. */
float frontR(vec3 p) {
  return p.z - FRONT;
}
float frontL(vec3 p) {
  return max(p.z - FRONT, pl(p, ${D5(xV)}));
}
/** The visor's V on the front, as on the front picture: its height at x. */
float visorLine(float x) {
  return x > ${M(d0[0])} ? ${M(d0[1])} + (x - ${M(d0[0])}) * ${M(SV)} : ${M(d0[1])} + (${M(d0[0])} - x) * ${M(_V)};
}
/**
 * How far above the visor a point is (positive: cut away). It meets the
 * front's two faces along the V exactly, and leans back from there; over the
 * spine it's whole (the recesses stop at the V).
 */
float visorAt(vec3 p) {
  float zf = FRONT - max(0.0, ${M(E5.x)} - p.x) * ${M(Math.tan(g8))};
  return (p.y - visorLine(p.x) - (zf - p.z) * ${M(Er)}) * ${M(mc)};
}
/**
 * The recess left of the channel, to cut away: the bevel, then the step
 * (under the visor's V). It's what's in front of both the bevel's plane and
 * the step's (the bevel is the shallower left of the step, the step right of
 * it): one convex piece, so no seam where they meet.
 */
float cutLeft(vec3 p) {
  return max(max(-pl(p, ${D5(lc)}), ${M(c5-p5.stepDepth)} - p.z), p.y - visorLine(p.x));
}
/** The spine's channel, to cut away (on the base it ends on a slant near the bottom; on the cover, at the visor's V). */
float cutChannel(vec3 p, bool foot) {
  float c = max(max(max(X0 - p.x, p.x - X1), ${M(c5-p5.depth)} - p.z), p.y - visorLine(p.x));
  return foot ? max(c, pl(p, ${D5(hV)})) : c;
}
/** A solid with this front, split at the channel's left edge. */
float withFront(float box, vec3 p, bool base) {
  float l = max(max(box, frontL(p)), -cutLeft(p));
  float r = max(max(box, frontR(p)), -cutChannel(p, base));
  if (base) {
    l = max(l, max(pl(p, ${D5(gV)}), pl(p, ${D5(dc)})));
    r = max(r, max(pl(p, ${D5(bV)}), max(pl(p, ${D5(yV)}), pl(p, ${D5(cc)}))));
  }
  return min(max(l, p.x - X0), max(r, X0 - p.x));
}

// ---- the body ----------------------------------------------------------------------------------------
float sdBase(vec3 p) {
  float box = rbox(p, ${S1(0,($1.y0+$1.y1)/2,0)}, ${S1(s1.hw,($1.y1-$1.y0)/2,s1.hd)}, 2.0);
  // (its lip, the seam under it and the crevice under the cover are shading: see shadeBody)
  return withFront(box, p, true);
}

/** The cover as a solid (its walls are the outer 3 mm of it). */
float sdCoverSolid(vec3 p) {
  float box = sdBox(p - ${S1(0,(x8+s1.h)/2,0)}, ${S1(s1.hw,(s1.h-x8)/2,s1.hd)});
  float d = withFront(box, p, false);
  d = max(d, (abs(p.x) - ${M(s1.hw-s2.chamfer)} + p.y - ${M(s1.h)}) * 0.7071);
  return max(d, visorAt(p));
}
/**
 * The same solid for points inside it: each side of the spine's left edge
 * with its own front. (sdCoverSolid's union of the two sides keeps every
 * point near the split within a few mm of "the surface", so its walls' inner
 * face would vanish there.)
 */
float sdCoverIn(vec3 p) {
  float box = sdBox(p - ${S1(0,(x8+s1.h)/2,0)}, ${S1(s1.hw,(s1.h-x8)/2,s1.hd)});
  float d = p.x < X0 ? max(max(box, frontL(p)), -cutLeft(p)) : max(max(box, frontR(p)), -cutChannel(p, false));
  d = max(d, (abs(p.x) - ${M(s1.hw-s2.chamfer)} + p.y - ${M(s1.h)}) * 0.7071);
  return max(d, visorAt(p));
}
/** The cover's walls, open at the bottom where it stands on the base. */
float sdCover(vec3 p) {
  return max(abs(sdCoverSolid(p) + ${M(s2.wall/2)}) - ${M(s2.wall/2)}, ${M($1.y1-1)} - p.y);
}

float sdScreen(vec3 p) {
  vec2 c = vec2(${M((K1.x0+K1.x1)/2)}, ${M((K1.foot[1][1]-4+K1.y1)/2)});
  float d2 = sdRRect(p.xy - c, vec2(${M((K1.x1-K1.x0)/2)}, ${M((K1.y1-K1.foot[1][1]+4)/2)}), ${M(K1.r)});
  d2 = max(d2, pl(vec3(p.xy, 0.0), ${D5(pc)}));
  return extrude(d2, p.z, FRONT - 1.0, FRONT + ${M(K1.proud)}, 0.6);
}

vec2 mapBody(vec3 p) {
  float bb = sdBox(p - ${S1(0,s1.h/2,0)}, ${S1(s1.hw+8,s1.h/2+4,s1.hd+6)});
  if (bb > 10.0) return vec2(bb, 0.0);
  vec2 res = vec2(1e5, 0.0);
  if (p.y < ${M($1.y1+6)}) {
    res = vec2(sdBase(p), M_BASE);
    vec3 ft = vec3(abs(p.x) - ${M(A8.x)}, p.y, abs(p.z) - ${M(A8.z)});
    res = opU(res, vec2(extrude(length(ft.xz) - ${M(A8.r)}, ft.y, 0.0, ${M(s1.foot+2)}, 2.0), M_FOOT));
    res = opU(res, vec2(sdScreen(p), M_SCREEN));
  }
  if (p.y > ${M($1.y1-8)}) {
    res = opU(res, vec2(sdCover(p), M_SMOKE));
    // the pivots the cover lifts on, one each side
    float gp = extrude(length(p.yz - vec2(${M(s2.grip.y)}, ${M(s2.grip.z)})) - ${M(s2.grip.r)}, abs(p.x), ${M(s1.hw-2)}, ${M(s1.hw+s2.grip.out)}, 1.5);
    res = opU(res, vec2(gp, M_GRIP));
  }
  return res;
}

/** Where a ray gets inside the cover (past its front's wall), or -1 if it misses the cover or goes into the base. */
float coverEntry(vec3 ro, vec3 rd) {
  float t = 1.0;
  bool hit = false;
  for (int i = 0; i < 90; i++) {
    float d = sdCoverSolid(ro + rd * t);
    if (d < 0.05) {
      hit = true;
      break;
    }
    t += d;
    if (t > 9000.0) break;
  }
  if (!hit || (ro + rd * t).y < ${M($1.y1-.5)}) return -1.0;
  // (well past it: start any nearer the wall's inner face and the far
  // walls' distance there is within a pixel's, a hit)
  for (int i = 0; i < 16; i++) {
    float d = sdCoverIn(ro + rd * t) + ${M(s2.wall+1.5)};
    if (d < 0.0) break;
    t += max(d, 0.4);
  }
  return t;
}

// ---- inside --------------------------------------------------------------------------------------------
/** What stands inside the cover (not the cover itself: it lets the room's light in). */
vec2 mapInner(vec3 p) {
  // the deck: the base's top under the cover, the LCD's frame round the vat
  vec2 res = vec2(sdBox(p - ${S1(0,$1.y1-6,0)}, ${S1(s1.hw-3,6,s1.hd-3)}), M_DECK);
  // the vat: its walls, the release film for a floor, a flange round its top
  vec3 q = p - ${S1(0,0,L1.z)};
  float vb = sdBox(q - ${S1(0,(L1.y0+L1.y1)/2,0)}, ${S1(L1.hw+L1.flange+2,(L1.y1-L1.y0)/2+2,L1.hd+L1.flange+2)});
  if (vb < 6.0) {
    float inner = extrude(sdRRect(q.xz, ${`vec2(${M(L1.hw-L1.wall)}, ${M(L1.hd-L1.wall)})`}, ${M(L1.r-L1.wall)}), q.y, ${M(Or)}, ${M(L1.y1+20)}, 0.5);
    float vat = max(extrude(sdRRect(q.xz, ${`vec2(${M(L1.hw)}, ${M(L1.hd)})`}, ${M(L1.r)}), q.y, ${M(L1.y0)}, ${M(L1.y1)}, 1.2), -inner);
    float fl = max(extrude(sdRRect(q.xz, ${`vec2(${M(L1.hw+L1.flange)}, ${M(L1.hd+L1.flange)})`}, ${M(L1.r+L1.flange)}), q.y, ${M(L1.y1-3)}, ${M(L1.y1)}, 0.8), -inner);
    res = opU(res, vec2(min(vat, fl), M_VAT));
  } else res.x = min(res.x, vb);
  // the knurled knobs that hold it down, on their posts
  vec3 kq = vec3(abs(p.x) - ${M(T3.x)}, p.y, p.z - ${M(L1.z)});
  float ka = atan(kq.z, kq.x);
  float knurl = ${M(T3.r)} - 0.7 * smoothstep(0.2, 0.8, 0.5 + 0.5 * cos(ka * 22.0));
  res = opU(res, vec2(extrude(length(kq.xz) - knurl, kq.y, ${M(T3.y0)}, ${M(T3.y1)}, 1.2) * 0.6, M_KNOB));
  res = opU(res, vec2(extrude(length(kq.xz) - ${M(T3.post)}, kq.y, ${M(L1.y1-1)}, ${M(T3.y0+1)}, 0.5), M_RAIL));
  // the Z axis at the back: the black tower, two rails on it, the lead screw between them
  float zt = sdBox(p - ${S1(0,($1.y1+u1.top)/2,u1.z-12)}, ${S1(u1.towerHw+6,(u1.top-$1.y1)/2+6,22)});
  if (zt < 4.0) {
    res = opU(res, vec2(rbox(p, ${S1(0,($1.y1+u1.top+2)/2,u1.z-14)}, ${S1(u1.towerHw,(u1.top+2-$1.y1)/2,6)}, 1.5), M_BLACK));
${u1.rails.map(C=>`    res = opU(res, vec2(rbox(p, ${S1(C,($1.y1+u1.top)/2,u1.z-4)}, ${S1(u1.railHw,(u1.top-$1.y1)/2,5)}, 1.0), M_RAIL));`).join(`
`)}
    vec2 sc = p.xz - vec2(${M(u1.screw.x)}, ${M(u1.z+4)});
    float thread = ${M(u1.screw.r)} - (gFine ? 0.55 * (0.5 + 0.5 * sin(p.y * 3.1416)) : 0.275);
    res = opU(res, vec2(max(length(sc) - thread, abs(p.y - ${M(($1.y1+u1.top+2)/2)}) - ${M((u1.top+2-$1.y1)/2)}) * 0.5, M_SCREW));
  } else res.x = min(res.x, zt);
  // the panel on the back wall, at the left
  res = opU(res, vec2(rbox(p, ${S1((u2.x0+u2.x1)/2,(u2.y0+u2.y1)/2,u2.z-4)}, ${S1((u2.x1-u2.x0)/2,(u2.y1-u2.y0)/2,4)}, 2.0), M_PANEL));
  // the AI camera, low at the front right, and the box above it
  res = opU(res, vec2(rbox(p, ${S1((o1.body.x0+o1.body.x1)/2,(o1.body.y0+o1.body.y1)/2,(o1.body.z0+o1.body.z1)/2)}, ${S1((o1.body.x1-o1.body.x0)/2,(o1.body.y1-o1.body.y0)/2,(o1.body.z1-o1.body.z0)/2)}, 2.5), M_CAM));
  res = opU(res, vec2(extrude(length(p.xy - vec2(${M(o1.lens.x)}, ${M(o1.lens.y)})) - ${M(o1.lens.r)}, p.z, ${M(o1.body.z1-2)}, ${M(o1.body.z1+2.5)}, 1.0), M_LENS));
  res = opU(res, vec2(rbox(p, ${S1((o1.box.x0+o1.box.x1)/2,(o1.box.y0+o1.box.y1)/2,(o1.box.z0+o1.box.z1)/2)}, ${S1((o1.box.x1-o1.box.x0)/2,(o1.box.y1-o1.box.y0)/2,(o1.box.z1-o1.box.z0)/2)}, 2.0), M_CAMBOX));
  return res;
}

/** The above, and the cover's walls seen from inside. */
vec2 mapIn(vec3 p) {
  return opU(vec2(-(sdCoverIn(p) + ${M(s2.wall)}), M_WALL), mapInner(p));
}

/** Only what's nearer than the platform (the vat's front, the camera), to draw over it. */
vec2 mapNear(vec3 p) {
  vec2 r = mapInner(p);
  return vec2(max(r.x, ${M(uc)} - p.z), r.y);
}

// ---- the platform ----------------------------------------------------------------------------------
/** The print, hanging upside down under the plate: a raft, its supports, then the model. */
float sdPrint(vec3 p) {
  float h = uPrint.x;
  if (uPrint.z < 0.5 || h <= 0.05) return 1e5;
  vec3 q = p - vec3(0.0, uPlateY, ${M(i2.z)});
  float s = -q.y;
  float H = max(uPrint.y, 12.0);
  float bb = sdBox(q - vec3(0.0, -h * 0.5, 0.0), vec3(48.0, h * 0.5 + 1.0, 34.0));
  if (bb > 6.0) return bb;
  // the raft, then the supports under it, then the model
  float raft = max(sdRRect(q.xz, vec2(44.0, 30.0), 6.0), abs(s - 0.9) - 0.9);
  vec2 g = mod(q.xz + vec2(6.0), 12.0) - 6.0;
  float sup = max(max(length(g) - 0.9, sdRRect(q.xz, vec2(34.0, 22.0), 4.0)), abs(s - 5.0) - 3.4);
  // a vase, upside down: its foot on the supports, its lip at the film
  float t = clamp((s - 8.0) / max(H - 8.0, 1.0), 0.0, 1.0);
  float a = t * 1.3;
  vec2 xz = vec2(cos(a) * q.x - sin(a) * q.z, sin(a) * q.x + cos(a) * q.z);
  float r = mix(14.0, 26.0, smoothstep(0.0, 0.45, t)) - 11.0 * smoothstep(0.55, 0.88, t) + 6.0 * smoothstep(0.88, 1.0, t);
  float vase = max((sdHex(xz, r - 3.0) - 3.0) * 0.85, abs(s - (8.0 + H) * 0.5) - (H - 8.0) * 0.5);
  float d = min(min(raft, sup), vase);
  return max(d, s - h);
}

vec2 mapPlate(vec3 p) {
  vec3 q = p - vec3(0.0, uPlateY, 0.0);
  float bb = sdBox(q - vec3(0.0, 40.0, -60.0), vec3(126.0, 110.0, 150.0));
  if (bb > 10.0) return vec2(bb, 0.0);
  // the plate
  vec2 res = vec2(rbox(q, ${S1(0,i2.t/2,i2.z)}, ${S1(i2.hw,i2.t/2,i2.hd)}, 1.2), M_PLATE);
  // its four posts up to the head
${Q1.posts.map(([C,i])=>`  res = opU(res, vec2(max(length(q.xz - vec2(${M(C)}, ${M(i)})) - ${M(Q1.postR)}, abs(q.y - ${M(i2.t+Q1.gap/2)}) - ${M(Q1.gap/2)}), M_POST));`).join(`
`)}
  // the head: wider at its top than its foot
  float hy = q.y - ${M(i2.t+Q1.gap)};
  float hw = mix(${M(Q1.cap.hwBottom)}, ${M(Q1.cap.hwTop)}, clamp(hy / ${M(Q1.cap.h)}, 0.0, 1.0));
  float cap = max(max(abs(q.x) - hw, abs(hy - ${M(Q1.cap.h/2)}) - ${M(Q1.cap.h/2)}), abs(q.z) - ${M(Q1.cap.hd)});
  res = opU(res, vec2(cap * 0.95, M_CAP));
  // the arm back to the carriage on the Z axis
  res = opU(res, vec2(rbox(q, ${S1(0,i2.t+Q1.gap+Q1.cap.h/2,(-Q1.cap.hd+u1.z+8)/2)}, ${S1(Q1.arm.hw,Q1.arm.h/2,(Q1.cap.hd+u1.z+8)/-2+1)}, 2.0), M_CAP));
  res = opU(res, vec2(rbox(q, ${S1(0,i2.t+u1.carriage.y+u1.carriage.h/2,u1.z+4)}, ${S1(u1.carriage.hw,u1.carriage.h/2,8)}, 2.0), M_BLACK));
  res = opU(res, vec2(sdPrint(p), M_PRINT));
  return res;
}

${k9("mBody","mapBody",200)}
${k9("mIn","mapIn",160)}
${k9("mInr","mapInner",100)}
${k9("mNear","mapNear",100)}
${k9("mPl","mapPlate",140)}

// ---- the studio --------------------------------------------------------------------------------------
vec3 keyDir() {
  return normalize(vec3(-0.5, 0.62, 0.6));
}
vec3 keyCol() {
  return vec3(2.3, 2.28, 2.22);
}
const float KEY_COS = 0.95;
vec3 fillDir() {
  return normalize(vec3(0.75, 0.25, 0.6));
}
vec3 fillCol() {
  return vec3(0.5, 0.51, 0.53);
}
vec3 envRad(vec3 d, float rough) {
  float y = d.y;
  vec3 ceilC = vec3(0.9, 0.91, 0.93);
  vec3 wall = vec3(0.45, 0.455, 0.465) * (0.55 + 0.45 * smoothstep(-0.6, 0.6, d.z));
  vec3 flr = vec3(0.2, 0.195, 0.19);
  float sky = smoothstep(0.1 - 0.3 * rough, 0.75 + 0.1 * rough, y);
  float gnd = smoothstep(0.0 + 0.2 * rough, -0.2 - 0.3 * rough, y);
  vec3 c = mix(mix(wall, ceilC, sky), flr, gnd);
  float az = abs(atan(d.x, d.z));
  c += vec3(0.62) * smoothstep(0.3 + 0.25 * rough, 0.0, abs(az - 1.2)) * smoothstep(0.75, 0.35, abs(y - 0.05));
  float kc = dot(d, keyDir());
  float w = 0.02 + 0.35 * rough * rough;
  c += keyCol() * smoothstep(KEY_COS - w * 1.2, KEY_COS + 0.006, kc) * (1.0 / (1.0 + 30.0 * rough * rough)) * 4.0;
  c += fillCol() * smoothstep(0.78 - 0.3 * rough, 0.97, dot(d, fillDir())) * 0.8;
  return c;
}
vec3 irradiance(vec3 n, float ao, float sh) {
  vec3 ceilC = vec3(0.74, 0.75, 0.77);
  vec3 grnd = vec3(0.2, 0.195, 0.19);
  float up = 0.5 + 0.5 * n.y;
  vec3 e = (ceilC * up + grnd * (1.0 - up)) * ao;
  e += keyCol() * max((dot(n, keyDir()) + 0.05) / 1.05, 0.0) * sh;
  e += fillCol() * max(dot(n, fillDir()), 0.0) * (0.5 + 0.5 * ao);
  return e;
}
vec3 ggx(vec3 n, vec3 v, vec3 l, float rough, vec3 F0) {
  vec3 hv = normalize(l + v);
  float nl = max(dot(n, l), 0.0);
  float nv = max(dot(n, v), 1e-3);
  float nh = max(dot(n, hv), 0.0);
  float a = max(rough * rough, 0.012) + 0.04;
  float a2 = a * a;
  float dd = nh * nh * (a2 - 1.0) + 1.0;
  float D = a2 / (3.14159 * dd * dd);
  float kk = a * 0.5;
  float G = (nl / (nl * (1.0 - kk) + kk)) * (nv / (nv * (1.0 - kk) + kk));
  vec3 F = F0 + (1.0 - F0) * pow(clamp(1.0 - dot(hv, v), 0.0, 1.0), 5.0);
  return F * (D * G / (4.0 * nv + 1e-3));
}

struct Mat {
  vec3 alb;
  vec3 f0;
  float rough;
  float metal;
};

Mat matDefault() {
  Mat mt;
  mt.alb = vec3(0.05);
  mt.f0 = vec3(0.04);
  mt.rough = 0.45;
  mt.metal = 0.0;
  return mt;
}

/**
 * Shade an opaque point of the body (outside, in the studio): its light
 * (linear) and a factor for it once tonemapped (the lip, the seam and the
 * crevice, which ELEGOO's front picture shows that much darker than the face
 * around them). pix is about half a pixel there, in mm.
 */
vec4 shadeBody(vec3 p, vec3 n, vec3 rd, float m, float pix) {
  vec3 vv = -rd;
  Mat mt = matDefault();
  float gain = 1.0;
  float band = 1.0;
  if (m == M_BASE) {
    // bead-blasted, dark gray aluminium; the spine's channel black and glossy
    bool spine = p.x > X0 - 0.3 && p.x < X1 + 0.3 && p.z < FRONT - 0.4 && pl(p, ${D5(hV)}) < 0.5;
    // the black skirt under the chevron's band (the same plastic as the spine)
    float skirtTop = p.x < X0 ? ${vV(R2.L2)} : ${vV(R2.R3)};
    spine = spine || (p.y < skirtTop - 0.3 && n.y < 0.5);
    if (!spine && n.z > 0.9 && n.y > -0.2) {
      // the softboxes it mirrors, as measured on that picture: brightest
      // beside the spine, fading out toward the right; on the left part,
      // brighter toward the spine
      float u = clamp(1.0 - (p.x - X1) / 137.5, 0.0, 1.0);
      float t = clamp((p.x + 154.0) / 91.0, 0.0, 1.0);
      gain = p.x > X1 ? 0.14 + 3.85 * pow(u, 1.8) + 0.13 * smoothstep(70.0, 115.0, p.x) * (1.0 - smoothstep(125.0, 160.0, p.x))
        : p.x < ${M(E5.x)} ? 0.37 + 2.43 * pow(t, 2.7)
        : p.x < ${M(p5.step)} ? 0.85 : 2.4;
      gain = mix(1.0, gain, uDark > 0.5 ? 0.7 : 1.0);
    }
    if (!spine && n.z > 0.3) {
      // the lip (it mirrors the dim ceiling, not the softboxes), the seam under it, the crevice under the cover
      float aa = max(pix, 0.2);
      float lip = smoothstep(${M($1.y1-$1.lip)} - aa, ${M($1.y1-$1.lip)} + aa, p.y);
      float seam = 1.0 - smoothstep(0.5 - aa, 0.5 + aa, abs(p.y - ${M($1.seam)}));
      // (the top edge's rounding faces up into the cover's foot: in its shadow)
      float crev = max(smoothstep(${M($1.y1-.8)} - aa, ${M($1.y1-.8)} + aa, p.y), smoothstep(0.15, 0.4, n.y));
      band = mix(1.0, 0.68, lip) * mix(1.0, 0.4, seam) * mix(1.0, 0.59, crev);
    }
    // the chevron's band, facing the floor: a little darker on the front picture than the floor's light makes it
    if (!spine && n.y < -0.5 && n.y > -0.85) band = 0.8;
    if (spine) {
      mt.alb = vec3(0.012, 0.012, 0.014);
      mt.rough = 0.18;
      mt.f0 = vec3(0.05);
    } else {
      mt.metal = 1.0;
      mt.f0 = vec3(0.4, 0.405, 0.42) * (0.96 + 0.04 * vnoise(p.xy * 1.3));
      mt.alb = mt.f0;
      mt.rough = 0.42;
    }
  } else if (m == M_FOOT || m == M_GRIP) {
    mt.alb = vec3(0.03);
    mt.rough = 0.6;
  } else if (m == M_SCREEN) {
    mt.alb = vec3(0.008, 0.009, 0.011);
    mt.rough = 0.06;
    mt.f0 = vec3(0.05);
  }
  float ao = mBodyAO(p, n);
  vec3 l = keyDir();
  float sh = dot(n, l) > -0.1 ? mBodyShadow(p + n * 0.6, l, 900.0, 10.0) : 0.0;
  vec3 r = reflect(rd, n);
  float nv = max(dot(n, vv), 1e-3);
  vec3 F0 = mt.f0;
  vec3 F = F0 + (max(vec3(1.0 - mt.rough), F0) - F0) * pow(clamp(1.0 - nv, 0.0, 1.0), 5.0);
  vec3 E = irradiance(n, ao, sh);
  vec3 col = mt.metal > 0.5 ? vec3(0.0) : mt.alb / 3.14159 * E * (1.0 - F);
  col += F * envRad(r, mt.rough) * clamp(ao * 1.2, 0.0, 1.0) * (0.3 + 0.7 * (1.0 - mt.rough)) * gain;
  col += ggx(n, vv, l, mt.rough, F0) * keyCol() * max(dot(n, l), 0.0) * sh;
  return vec4(col, band);
}

/** The smoked cover's own light (its reflection and haze) and how much it lets through. */
vec4 shadeSmoke(vec3 p, vec3 n, vec3 rd, float T0) {
  vec3 vv = -rd;
  if (dot(n, vv) < 0.0) n = -n;
  float nv = abs(dot(n, vv));
  float f0 = 0.045;
  float rough = 0.12;
  float F = f0 + (1.0 - f0) * pow(1.0 - nv, 5.0);
  vec3 refl = F * envRad(reflect(rd, n), rough);
  refl += F * ggx(n, vv, keyDir(), rough, vec3(f0)) * keyCol() * max(dot(n, keyDir()), 0.0);
  float T = pow(T0, 1.0 / max(nv, 0.25)) * (1.0 - F);
  refl += vec3(0.035, 0.036, 0.04) * irradiance(n, 1.0, 1.0) / 3.14159 * (1.0 - T);
  return vec4(refl, T);
}

/**
 * How much of the studio's light the cover's front mirrors, as a pale veil
 * (0\u20131), as on ELEGOO's front picture: a tall softbox in its right part, from
 * the spine fading out toward the right, under a V from the spine's edge up
 * to the top corners; a weaker one in its left part, toward the spine; a
 * band just under the visor's V, toward the middle; a little on the visor.
 */
float veil(vec3 p, vec3 n, bool strip) {
  if (strip || n.z < 0.3) return 0.0;
  if (visorAt(p) > -0.5) return 0.08 + 0.17 * smoothstep(-80.0, 0.0, p.x);
  float vy = p.x > ${M(P3.apex[0])} ? ${M(P3.apex[1])} + (p.x - ${M(P3.apex[0])}) * ${M(P3.slopeR)} : ${M(P3.apex[1])} + (${M(P3.apex[0])} - p.x) * ${M(P3.slopeL)};
  float below = smoothstep(1.5, -1.5, p.y - vy);
  float l = smoothstep(-135.0, -62.0, p.x);
  // (the step beside the channel catches it too: a bright strip)
  float r = p.x > X1 ? 0.62 * (1.0 - smoothstep(-10.0, 130.0, p.x)) : p.x < ${M(E5.x)} ? 0.3 * l * l : p.x > ${M(p5.step+.3)} && p.x < X0 && n.z > 0.9 ? 0.4 : 0.0;
  // and a band along the visor's V, under it, toward the middle
  float dv = visorLine(p.x) - p.y;
  float band = smoothstep(-0.5, 1.0, dv) * (1.0 - smoothstep(14.5, 17.0, dv)) * smoothstep(-110.0, -60.0, p.x) * (1.0 - smoothstep(20.0, 70.0, p.x));
  return max(r * below, mix(0.3, 0.23, smoothstep(-40.0, -20.0, p.x)) * band);
}

// ---- inside: lit by the room, through the smoke --------------------------------------------------
vec3 shadeIn(vec3 p, vec3 n, vec3 rd, float m, float pix, bool plate) {
  vec3 vv = -rd;
  Mat mt = matDefault();
  if (m == M_DECK || m == M_PANEL || m == M_CAMBOX) {
    mt.alb = m == M_DECK ? vec3(0.06, 0.061, 0.066) : m == M_PANEL ? vec3(0.05, 0.051, 0.055) : vec3(0.035);
    mt.rough = 0.55;
    if (m == M_PANEL && n.z > 0.5) {
      // the ring pressed into it, and its four screws
      vec2 c = p.xy - vec2(${M(u2.ring.x)}, ${M(u2.ring.y)});
      float aa = max(0.2, pix * length(p - uEye));
      mt.alb *= 1.0 - 0.35 * inside(abs(length(c) - ${M(u2.ring.r)}) - 0.8, aa);
      vec2 sq = vec2(abs(p.x - ${M(u2.screws.x)}) - ${M(u2.screws.dx)}, min(abs(p.y - ${M(u2.screws.y[0])}), abs(p.y - ${M(u2.screws.y[1])})));
      mt.alb *= 1.0 - 0.6 * inside(abs(length(sq) - 2.6) - 0.9, aa);
    }
    if (m == M_CAMBOX && n.z > 0.5) {
      float aa = max(0.2, pix * length(p - uEye));
      float win = sdBox2(p.xy - vec2(${M((o1.window.x0+o1.window.x1)/2)}, ${M((o1.window.y0+o1.window.y1)/2)}), vec2(${M((o1.window.x1-o1.window.x0)/2)}, ${M((o1.window.y1-o1.window.y0)/2)}));
      mt.alb = mix(mt.alb, vec3(0.11, 0.115, 0.125), inside(win, aa));
    }
  } else if (m == M_VAT) {
    // dark gray anodised aluminium
    mt.alb = vec3(0.05, 0.051, 0.055);
    mt.rough = 0.45;
    mt.f0 = vec3(0.05);
  } else if (m == M_KNOB || m == M_CAP) {
    mt.alb = vec3(0.05, 0.051, 0.055);
    mt.rough = 0.45;
  } else if (m == M_BLACK) {
    // the Z axis's tower and the carriage: black anodised
    mt.alb = vec3(0.008, 0.008, 0.009);
    mt.rough = 0.4;
  } else if (m == M_RAIL || m == M_POST) {
    mt.metal = 1.0;
    mt.f0 = vec3(0.9, 0.905, 0.91);
    if (m == M_RAIL && n.z > 0.5 && abs(p.x) < 45.0) {
      // the rails' bolts, in counterbores
      float aa = max(0.2, pix * length(p - uEye));
      vec2 b = vec2(abs(p.x) - ${M(u1.rails[1])}, mod(p.y - ${M(u1.bolts.y-u1.bolts.step/2)}, ${M(u1.bolts.step)}) - ${M(u1.bolts.step/2)});
      mt.f0 *= 1.0 - 0.75 * inside(abs(length(b) - 2.9) - 0.7, aa) - 0.35 * inside(length(b) - 2.2, aa);
    }
    mt.alb = mt.f0;
    mt.rough = 0.3;
  } else if (m == M_SCREW) {
    mt.metal = 1.0;
    mt.f0 = vec3(0.85, 0.855, 0.86);
    mt.alb = mt.f0;
    mt.rough = 0.35;
  } else if (m == M_CAM) {
    mt.metal = 1.0;
    mt.f0 = vec3(0.32, 0.323, 0.33);
    mt.alb = mt.f0;
    mt.rough = 0.4;
  } else if (m == M_LENS) {
    mt.alb = vec3(0.01);
    mt.rough = 0.05;
    mt.f0 = vec3(0.06);
    // a bright bezel round the glass, its outer edge dark
    float rr = length(p.xy - vec2(${M(o1.lens.x)}, ${M(o1.lens.y)}));
    if (rr > ${M(o1.lens.r-2.6)}) {
      mt.metal = 1.0;
      mt.f0 = vec3(rr > ${M(o1.lens.r-.9)} ? 0.12 : 0.55);
      mt.alb = mt.f0;
      mt.rough = 0.3;
    }
  } else if (m == M_PLATE) {
    // the build plate: anodised aluminium, sandblasted (its edges show
    // little: on the front picture they're barely lighter than what's behind)
    mt.metal = 1.0;
    mt.f0 = vec3(0.45, 0.455, 0.465) * (0.94 + 0.06 * vnoise(p.xz * 1.7)) * (abs(n.y) < 0.7 ? 0.3 : 1.0);
    mt.alb = mt.f0;
    mt.rough = 0.5;
  } else if (m == M_PRINT) {
    // cured resin: satin, its layers a fine ribbing
    mt.alb = uResin * (0.95 + 0.05 * sin(p.y * 20.0));
    mt.rough = 0.32;
    mt.f0 = vec3(0.05);
  }
  gFine = false;
  float ao = plate ? mPlAO(p, n) : mInrAO(p, n);
  // the room's light through the smoked cover: mostly from the front, a little from above
  vec3 lr = normalize(vec3(-0.35, 0.7, 0.8));
  float sh = dot(n, lr) > -0.05 ? (plate ? mPlShadow(p + n * 0.6, lr, 600.0, 8.0) : mInrShadow(p + n * 0.6, lr, 600.0, 8.0)) : 0.0;
  gFine = true;
  vec3 lc = vec3(1.0, 0.995, 0.98);
  vec3 E = lc * max(dot(n, lr), 0.0) * sh + vec3(0.35, 0.354, 0.366) * (0.55 + 0.45 * n.y) * ao;
  vec3 F0 = mt.f0;
  float nv = max(dot(n, vv), 1e-3);
  vec3 F = F0 + (max(vec3(1.0 - mt.rough), F0) - F0) * pow(clamp(1.0 - nv, 0.0, 1.0), 5.0);
  vec3 col = mt.metal > 0.5 ? vec3(0.0) : mt.alb * E * (1.0 - F);
  // metals reflect the bright room in front, through the cover
  vec3 rr = reflect(rd, n);
  // (behind, the dark inside of the cover: little to mirror)
  vec3 room = vec3(1.3, 1.305, 1.33) * (0.04 + 0.96 * smoothstep(-0.3, 0.6, rr.z)) * (0.6 + 0.4 * smoothstep(-0.2, 0.5, rr.y));
  col += F * room * ao * (0.25 + 0.75 * (1.0 - mt.rough));
  col += ggx(n, vv, lr, mt.rough, F0) * lc * max(dot(n, lr), 0.0) * sh;
  return col;
}

// ---- the floor ---------------------------------------------------------------------------------------
float mapOcc(vec3 p) {
  return rbox(p, ${S1(0,s1.h/2,0)}, ${S1(s1.hw,s1.h/2-2,s1.hd)}, 6.0);
}
float floorShade(vec3 ro, vec3 rd) {
  if (rd.y >= 0.0) return 0.0;
  float t = -ro.y / rd.y;
  vec3 p = ro + rd * t;
  float res = 1.0;
  float tt = 1.0;
  vec3 l = keyDir();
  for (int i = 0; i < 48; i++) {
    float h = mapOcc(p + l * tt);
    res = min(res, 8.0 * h / tt);
    if (res < 0.002) break;
    tt += clamp(h, 1.0, 60.0);
    if (tt > 900.0) break;
  }
  float sh = clamp(res, 0.0, 1.0);
  float occ = 0.0;
  for (int i = 0; i < 5; i++) {
    float hh = 3.0 + 14.0 * float(i) + 4.0 * float(i) * float(i);
    float d = mapOcc(p + vec3(0.0, hh, 0.0));
    occ += clamp((hh - d) / hh, 0.0, 1.0) * (1.0 - 0.12 * float(i));
  }
  occ = clamp(occ / 3.4, 0.0, 1.0);
  float far = sdBox2(p.xz, vec2(${M(s1.hw)}, ${M(s1.hd)}));
  return clamp(0.45 * (1.0 - sh) * smoothstep(150.0, 20.0, far) + 0.6 * occ, 0.0, 1.0);
}

vec3 tonemap(vec3 x) {
  x *= uDark > 0.5 ? 1.08 : 1.25;
  vec3 c = (x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14);
  return pow(clamp(c, 0.0, 1.0), vec3(1.0 / 2.2));
}

void main() {
  vec3 ro;
  vec3 rd;
  float pix;
  rayFor(gl_FragCoord.xy, ro, rd, pix);
  if (uLayer < 0.5) {
    gl_FragColor = vec4(0.0, 0.0, 0.0, floorShade(ro, rd) * (uDark > 0.5 ? 0.8 : 0.55));
    return;
  }
  if (uLayer < 1.5 || (uLayer > 2.5 && uLayer < 3.5)) {
    // what's inside the cover, past its front's wall
    float t0 = coverEntry(ro, rd);
    if (t0 < 0.0) {
      gl_FragColor = vec4(0.0);
      return;
    }
    bool near = uLayer > 2.5;
    vec2 h = near ? mNear(ro, rd, t0, t0 + 900.0, pix) : mIn(ro, rd, t0, t0 + 900.0, pix);
    if (h.y <= 0.0) {
      gl_FragColor = vec4(0.0);
      return;
    }
    vec3 p = ro + rd * h.x;
    vec3 n = mInN(p, max(0.02, pix * h.x * 0.5));
    if (h.y == M_WALL) {
      // the cover's far walls, from inside: the dim room behind them, a little lighter higher up
      float g = 0.047 * (0.85 + 0.3 * smoothstep(${M($1.y1)}, ${M(s1.h)}, p.y)) * (uDark > 0.5 ? 0.7 : 1.0);
      // seen edge on (the sides, past the front's corners), the smoke is thicker
      g *= 0.3 + 0.7 * smoothstep(0.08, 0.5, abs(dot(n, rd)));
      gl_FragColor = vec4(tonemap(vec3(g, g * 1.0, g * 1.05)) * 0.9, 0.9);
      return;
    }
    gl_FragColor = vec4(tonemap(shadeIn(p, n, rd, h.y, pix, false)), 1.0);
    return;
  }
  if (uLayer < 2.5) {
    vec2 h = mPl(ro, rd, 1.0, 9000.0, pix);
    if (h.y <= 0.0) {
      gl_FragColor = vec4(0.0);
      return;
    }
    vec3 p = ro + rd * h.x;
    vec3 n = mPlN(p, max(0.02, pix * h.x * 0.5));
    gl_FragColor = vec4(tonemap(shadeIn(p, n, rd, h.y, pix, true)), 1.0);
    return;
  }
  // the body, and the cover's front sheet over what's inside
  vec2 h = mBody(ro, rd, 1.0, 9000.0, pix);
  if (h.y <= 0.0) {
    gl_FragColor = vec4(0.0);
    return;
  }
  vec3 p = ro + rd * h.x;
  vec3 n = mBodyN(p, max(0.02, pix * h.x * 0.5));
  vec3 c;
  float a = 1.0;
  if (h.y == M_SMOKE) {
    // the spine's strip down the cover is darker than the rest
    bool strip = p.x > X0 - 0.3 && p.x < X1 + 0.3 && p.z < FRONT - 0.4 && visorAt(p) < -0.5;
    vec4 s = shadeSmoke(p, n, rd, strip ? 0.43 : 0.66);
    // its own light is faint: on ELEGOO's picture the inside shows through it barely lifted
    s.rgb *= 0.3;
    a = 1.0 - s.a;
    c = tonemap(s.rgb / max(a, 1e-3)) * a;
    // the studio's softboxes, mirrored in it: a pale veil over what shows through
    float rho = veil(p, n, strip) * (uDark > 0.5 ? 0.55 : 1.0);
    c = rho * vec3(uDark > 0.5 ? 0.8 : 1.0) + (1.0 - rho) * c;
    a = rho + (1.0 - rho) * a;
    // its walls seen edge on (the sides' and the top's front edges): a long
    // way through the smoke, nothing shows through; mid gray, as on the front picture
    if ((abs(p.x) > ${M(s1.hw-10)} || p.y > ${M(s1.h-10)}) && sdCoverIn(p + rd * 6.0) > ${M(-s2.wall-.3)}) {
      c = vec3(uDark > 0.5 ? 0.15 : 0.36);
      a = 1.0;
    }
    // where it stands on the base: a dark crevice, as on the front picture
    // (and nothing of the inside shows through its foot: rays there graze the deck)
    float aa = max(pix * h.x, 0.2);
    float foot = 1.0 - smoothstep(${M($1.y1+.6)} - aa, ${M($1.y1+.6)} + aa, p.y);
    c = mix(c, vec3(uDark > 0.5 ? 0.1 : 0.22), foot);
    a = mix(a, 1.0, foot);
  } else {
    vec4 b = shadeBody(p, n, rd, h.y, pix * h.x);
    c = tonemap(b.rgb) * b.a;
  }
  if (uLayer > 4.5) c = mix(c, vec3(1.0, 0.45, 0.35) * a, 0.35);
  gl_FragColor = vec4(c, a);
}
`,Ac={floor:0,inside:1,plate:2,near:3,body:4,trace:5},Dr=new T5("elegoo",hc,["uDark","uLayer","uPlateY","uPrint","uResin"]),b8=()=>Dr.available(),ZV=C=>Dr.onRestore(C);function y8(C,i,e,t,r,o,a,H=!0){return Dr.draw(C,(n,V)=>{n.uniform1f(V.uDark,i.dark?1:0),n.uniform1f(V.uLayer,Ac[e]),n.uniform1f(V.uPlateY,i.plateY),n.uniform3f(V.uPrint,i.printH,i.printTotal,i.print?1:0),n.uniform3f(V.uResin,...i.resin)},t,r,o,a,H)}function wV(C,i=[.5,.5,.5]){let e=/^#?([0-9a-f]{6})/i.exec(C??"");if(!e)return i;let t=parseInt(e[1],16),r=o=>{let a=o/255;return a<=.04045?a/12.92:Math.pow((a+.055)/1.055,2.4)};return[r(t>>16&255),r(t>>8&255),r(t&255)]}var S8=C=>C.getContext("2d"),fc=i2.t+u1.carriage.y+u1.carriage.h+2;function vc(C,i,e){let t=1/0,r=-1/0,o=1/0,a=-1/0,H=Math.max(i2.hw,Q1.cap.hwTop)+2;for(let n of[-H,H])for(let V of[i-e-2,i+fc])for(let s of[u1.z-14,i2.z+i2.hd+2]){let[L,l]=W1(C,[n,V,s]);t=Math.min(t,L),r=Math.max(r,L),o=Math.min(o,l),a=Math.max(a,l)}return{x:Math.floor(t-2),y:Math.floor(o-2),w:Math.ceil(r-t+4),h:Math.ceil(a-o+4)}}var xc=(C,i)=>$2(C,[0,i,i2.z]),Z8=class Z8{constructor(i){this.root=i;this.keys={floor:"",inside:"",near:"",body:"",plate:""};this.slow=!1;this.spriteY=0;this.plateAt=""}reset(){this.keys={floor:"",inside:"",near:"",body:"",plate:""},this.plateAt=""}canvas(i){return this.root.querySelector(`canvas.${i}`)}density(i){let e=i.clientWidth;if(!e)return 0;let t=typeof window<"u"?Math.min(2.5,window.devicePixelRatio||1):1;return Math.max(.5,Math.min(3,e*t/_2[0]))}fit(){let i=Z8.LAYERS.map(a=>this.canvas(a));if(i.some(a=>!a))return;let e=this.canvas("el-obj"),t=this.density(e);if(!t)return;let r=Math.round(_2[0]*t),o=Math.round(_2[1]*t);if(e.width!==r||e.height!==o){for(let a of i)a.width=r,a.height=o;this.reset()}return[r,o,t]}ss(i,e,t,r){return i==="final"&&!this.slow?Math.min(2,Math.sqrt(22e5/(e*t))):Math.min(1,1.4/r)}banded(i,e,t,r,o,a,H,n){r.clearRect(0,0,o,a);let V=_2[1]/a;for(let s=0;s<n;s++){let L=Math.round(a*s/n),l=Math.round(a*(s+1)/n),d=s>0?L-2:L,p=s<n-1?l+2:l;r.save(),r.beginPath(),r.rect(0,L,o,l-L),r.clip(),y8(i,e,t,{x:0,y:d*V,w:_2[0],h:(p-d)*V},H,r,{x:0,y:d,w:o,h:p-d},!1),r.restore()}}paint(i,e,t="final"){if(!b8())return!1;let r=this.fit();if(!r)return!0;let[o,a,H]=r,n={x:0,y:0,w:_2[0],h:_2[1]},V={x:0,y:0,w:o,h:a},s=t==="final",L=`${i.scale.toFixed(5)}|${i.cx.toFixed(2)}|${i.cy.toFixed(2)}`,l=`${o}|${e.dark}|${L}`,d=this.ss(t,o,a,H),p=`${l}|${t}`;if(p!==this.keys.floor){let u=S8(this.canvas("el-floor"));if(!u)return!0;y8(i,e,"floor",n,H*(s?.5:.3),u,V),this.keys.floor=p}let c=performance.now();for(let[u,x]of[["body","el-obj"],["inside","el-inside"],["near","el-near"]]){let A=`${l}|${t}`;if(A===this.keys[u])continue;let h=S8(this.canvas(x));if(!h)return!0;this.banded(i,e,u,h,o,a,H*d,s?4:1),this.keys[u]=A}s&&performance.now()-c>1200&&(this.slow=!0);let m=e.resin.map(u=>u.toFixed(3)).join(","),f=`${l}|${e.print?`${e.printH.toFixed(1)}/${e.printTotal.toFixed(1)}:${m}`:"-"}`;if(f!==this.keys.plate||Math.abs(e.plateY-this.spriteY)>12){let u=e.print?e.printH:0,x=vc(i,e.plateY,u),A=this.sprite??document.createElement("canvas"),h=H*Math.min(2,Math.max(1,2/H));A.width=Math.max(1,Math.round(x.w*h)),A.height=Math.max(1,Math.round(x.h*h));let y=S8(A);if(!y)return!0;y8(i,e,"plate",x,h,y,{x:0,y:0,w:A.width,h:A.height}),this.sprite=A,this.spriteRegion=x,this.spriteY=e.plateY,this.keys.plate=f,this.plateAt=""}return!0}plate(i,e){let t=this.fit();if(!t||!this.sprite||!this.spriteRegion)return;let[r,o,a]=t,H=`${r}|${e.toFixed(2)}|${this.keys.plate}|${this.spriteY.toFixed(2)}`;if(H===this.plateAt)return;this.plateAt=H;let n=S8(this.canvas("el-plate"));if(!n)return;n.clearRect(0,0,r,o);let V=this.spriteRegion,s=-(e-this.spriteY)*xc(i,this.spriteY);n.imageSmoothingEnabled=!0,n.drawImage(this.sprite,V.x*a,(V.y+s)*a,V.w*a,V.h*a)}};Z8.LAYERS=["el-floor","el-inside","el-plate","el-near","el-obj"];var _8=Z8;var h1="saturn_4_ultra_16k",gc=()=>({status:`sensor.${h1}_print_status`,machine:`sensor.${h1}_current_status`,total:`sensor.${h1}_total_print_time`,elapsed:`sensor.${h1}_current_print_time`,remaining:`sensor.${h1}_remaining_print_time`,end:`sensor.${h1}_end_time`,begin:`sensor.${h1}_begin_time`,layers:`sensor.${h1}_total_layers`,layer:`sensor.${h1}_current_layer`,layersLeft:`sensor.${h1}_remaining_layers`,progress:`sensor.${h1}_percent_complete`,file:`sensor.${h1}_file_name`,task:`sensor.${h1}_task_id`,error:`sensor.${h1}_print_error`,reason:`sensor.${h1}_error_status_reason`,uv:`sensor.${h1}_uv_led_temp`,film:`sensor.${h1}_release_film`,filmMax:`sensor.${h1}_release_film_max`,vat:`sensor.${h1}_vat_temp`,vatT:`sensor.${h1}_target_vat_temp`,heating:`binary_sensor.${h1}_vat_heating`,usb:`binary_sensor.${h1}_usb_disk_status`,firmware:`binary_sensor.${h1}_firmware_update_available`,pause:`button.${h1}_pause_print`,resume:`button.${h1}_resume_print`,stop:`button.${h1}_stop_print`,camera:`camera.${h1}_chamber_camera`,cover:`image.${h1}_cover_image`,memory:`sensor.${h1}_remaining_memory`,sdcp:`binary_sensor.${h1}_sdcp_status`,videoConn:`sensor.${h1}_video_stream_connected`,videoMax:`sensor.${h1}_video_stream_max`,cloudConn:`sensor.${h1}_cloud_services_connected`,cloudMax:`sensor.${h1}_max_cloud_services`,ip:`sensor.${h1}_ip_address`}),u5=1800,$V="Twisted_hex_vase.goo",w8=3.1,c0=[["file_checking",3],["preheating",7],["homing",3],["dropping",8]];function kV(C={}){let i=gc(),e="Saturn 4 Ultra 16K",t=Z=>`${e} ${Z}`,r=(Z,$={})=>({translation_key:Z,...$}),o={entity_category:"diagnostic"},a=Z=>(Z/6e4).toFixed(3),H=C.simulate?"printing":"idle",n=C.simulate?1100:0,V=0,s=0,L=0,l=12480,d=C.simulate?30.2:23.5,p=C.simulate?41:27,c=Date.now()-n*w8*1e3,m=()=>(u5-n)*w8*1e3,f=()=>H==="printing"||H==="paused"||H==="pausing"||c0.some(([Z])=>Z===H),u=(Z,$,T)=>({entity_id:Z,state:a(T),attributes:{friendly_name:t($),device_class:"duration",unit_of_measurement:"min",state_class:"measurement"}}),x=(Z,$,T)=>({entity_id:Z,state:T.toFixed(1),attributes:{friendly_name:t($),device_class:"temperature",unit_of_measurement:"\xB0C",state_class:"measurement"}}),A=[{entity_id:i.status,state:H,attributes:{friendly_name:t("Print Status"),device_class:"enum",icon:"mdi:file"},reg:r("print_status")},{entity_id:i.machine,state:C.simulate?"printing":"idle",attributes:{friendly_name:t("Current Status"),device_class:"enum",icon:"mdi:file"},reg:r("current_status")},u(i.total,"Total Print Time",u5*w8*1e3),u(i.elapsed,"Current Print Time",n*w8*1e3),u(i.remaining,"Remaining Print Time",C.simulate?m():0),{entity_id:i.end,state:new Date(Date.now()+m()).toISOString(),attributes:{friendly_name:t("End Time"),device_class:"timestamp",icon:"mdi:clock"}},{entity_id:i.begin,state:new Date(c).toISOString(),attributes:{friendly_name:t("Begin Time"),device_class:"timestamp",icon:"mdi:clock-start"}},{entity_id:i.layers,state:String(C.simulate?u5:0),attributes:{friendly_name:t("Total Layers"),state_class:"measurement",icon:"mdi:eye"}},{entity_id:i.layer,state:String(n),attributes:{friendly_name:t("Current Layer"),state_class:"measurement",icon:"mdi:eye"}},{entity_id:i.layersLeft,state:String(C.simulate?u5-n:0),attributes:{friendly_name:t("Remaining Layers"),state_class:"measurement",icon:"mdi:eye"}},{entity_id:i.progress,state:(n/u5*100).toFixed(2),attributes:{friendly_name:t("Percent Complete"),unit_of_measurement:"%",state_class:"measurement",icon:"mdi:percent"}},{entity_id:i.file,state:C.simulate?$V:"unknown",attributes:{friendly_name:t("File Name"),icon:"mdi:file"}},{entity_id:i.task,state:C.simulate?"8e1f0c2a-5d3b-4f7e-9a61-2c4b7d9e0f13":"unknown",attributes:{friendly_name:t("Task ID"),icon:"mdi:identifier"},reg:o},{entity_id:i.error,state:"none",attributes:{friendly_name:t("Print Error"),device_class:"enum",icon:"mdi:file"},reg:r("print_error",o)},{entity_id:i.reason,state:"ok",attributes:{friendly_name:t("Error Status Reason"),device_class:"enum",icon:"mdi:file"},reg:r("error_status_reason",o)},x(i.uv,"UV LED Temp",p),{entity_id:i.film,state:String(l),attributes:{friendly_name:t("Release Film"),state_class:"measurement",icon:"mdi:film"}},{entity_id:i.filmMax,state:"60000",attributes:{friendly_name:t("Release Film Max"),state_class:"measurement",icon:"mdi:film"},reg:o},x(i.vat,"Vat Temp",d),x(i.vatT,"Target Vat Temp",C.simulate?30:0),{entity_id:i.heating,state:"off",attributes:{friendly_name:t("Vat Heating"),device_class:"running",icon:"mdi:heat-wave"}},{entity_id:i.usb,state:"off",attributes:{friendly_name:t("USB Disk Status")},reg:o},{entity_id:i.firmware,state:"off",attributes:{friendly_name:t("Firmware Update Available"),device_class:"update",current_version:"V1.1.6",latest_version:"V1.1.6"},reg:o},{entity_id:i.sdcp,state:"on",attributes:{friendly_name:t("SDCP Status"),icon:"mdi:lan-connect"},reg:o},{entity_id:i.videoConn,state:"0",attributes:{friendly_name:t("Video Stream Connected"),state_class:"measurement",icon:"mdi:camera"},reg:o},{entity_id:i.videoMax,state:"1",attributes:{friendly_name:t("Video Stream Max"),state_class:"measurement",icon:"mdi:camera"},reg:o},{entity_id:i.cloudConn,state:"0",attributes:{friendly_name:t("Cloud Services Connected"),state_class:"measurement",icon:"mdi:cloud-check"},reg:o},{entity_id:i.cloudMax,state:"1",attributes:{friendly_name:t("Max Cloud Services"),state_class:"measurement",icon:"mdi:cloud-lock"},reg:o},{entity_id:i.ip,state:"192.168.1.62",attributes:{friendly_name:t("IP Address"),icon:"mdi:ip-network"},reg:o},{entity_id:i.pause,state:C.simulate?"unknown":"unavailable",attributes:{friendly_name:t("Pause Print"),icon:"mdi:pause"}},{entity_id:i.resume,state:"unavailable",attributes:{friendly_name:t("Resume Print"),icon:"mdi:play"}},{entity_id:i.stop,state:C.simulate?"unknown":"unavailable",attributes:{friendly_name:t("Stop Print"),icon:"mdi:stop"}},{entity_id:i.camera,state:"idle",attributes:{friendly_name:t("Chamber Camera"),frontend_stream_type:"hls"}},{entity_id:i.cover,state:new Date().toISOString(),attributes:{friendly_name:t("Cover Image")}},{entity_id:i.memory,state:"5132.4",attributes:{friendly_name:t("Remaining Memory"),device_class:"data_size",unit_of_measurement:"MB",state_class:"measurement"},reg:o}],h=Z=>{let $=H==="printing"||c0.some(([T])=>T===H);Z.set(i.pause,$?"unknown":"unavailable"),Z.set(i.resume,H==="paused"?"unknown":"unavailable"),Z.set(i.stop,$||H==="paused"?"unknown":"unavailable")},y=Z=>{Z.set(i.status,H),Z.set(i.machine,H==="stopping"?"stopping":f()?"printing":"idle");let $=Math.floor(n);Z.set(i.layer,String($)),Z.set(i.layersLeft,String(Math.max(0,u5-$))),Z.set(i.progress,(H==="complete"?100:$/u5*100).toFixed(2)),Z.set(i.remaining,a(f()?m():0)),Z.set(i.elapsed,a(f()||H==="complete"?Date.now()-c:0)),H==="printing"&&Z.set(i.end,new Date(Date.now()+m()).toISOString()),Z.set(i.film,String(Math.floor(l))),Z.set(i.vat,d.toFixed(1)),Z.set(i.uv,p.toFixed(1));let T=Number(Z.get(i.vatT)?.state)||0;Z.set(i.heating,T>0&&d<T-.3?"on":"off"),h(Z)},_=Z=>{H=c0[0][0],V=0,s=0,n=0,c=Date.now(),Z.set(i.file,$V),Z.set(i.layers,String(u5)),Z.set(i.begin,new Date(c).toISOString()),Z.set(i.vatT,"30")},w=(Z,$)=>{H=$,L=0,Z.set(i.vatT,"0")};return{platform:"elegoo_printer",device:i1("demo_elegoo_s4u","ELEGOO","Saturn 4 Ultra 16K",e,{sw_version:"V1.1.6",area_id:"workshop"}),entities:A,service(Z,$,T,z){let D=z.entity_id;return $==="button"&&T==="press"?(D===i.pause&&(H==="printing"||c0.some(([X])=>X===H))?(H="pausing",L=0):D===i.resume&&H==="paused"?H=n>0?"printing":c0[0][0]:D===i.stop&&(f()||H==="paused")&&w(Z,"stopping"),y(Z),!0):!1},tick(Z,$){let T=Number(Z.get(i.vatT)?.state)||0;if(d+=T>0?Math.min(.6*$,Math.max(0,T-d)*.25*$):Math.max(-.08*$,(23.5-d)*.02*$),p+=((H==="printing"?42:27)-p)*Math.min(1,.03*$),!C.simulate){Z.set(i.vat,d.toFixed(1)),Z.set(i.uv,p.toFixed(1)),Z.set(i.heating,T>0&&d<T-.3?"on":"off");return}L+=$;let z=c0.findIndex(([D])=>D===H);if(z>=0){s+=$;let D=H!=="preheating"||d>=29.5;s>=c0[z][1]&&D&&(s=0,V=z+1,V>=c0.length?(H="printing",n=1):H=c0[V][0])}else if(H==="printing"){let D=Math.floor(n);n=Math.min(u5,n+5*$),l+=Math.floor(n)-D,n>=u5&&(n=u5,w(Z,"complete"))}else H==="pausing"&&L>1.2?H="paused":H==="stopping"&&L>2.5?(H="stopped",L=0):H==="complete"&&L>16||H==="stopped"&&L>12?(H="idle",L=0,n=0,Z.set(i.file,"unknown"),Z.set(i.layers,"0")):H==="idle"&&L>8&&_(Z);y(Z)}}}var zr=["elegoo_printer"];function OV(C){return/elegoo/.test(C.manufacturer)&&/saturn|mars|jupiter/.test(`${C.model} ${C.name}`)}var bc="#8a8f96",L2={expose:1.7,lift:.9,hold:.25,drop:.9,settle:.25},yc=L2.expose+L2.lift+L2.hold+L2.drop+L2.settle,Sc=18,_c={check:"The print file failed its checksum: it may be corrupt. Send it again.",fileio:"The printer couldn't read the print file.",invalid_resolution:"The print file's resolution doesn't match this printer's screen: slice it for the Saturn 4 Ultra 16K.",unknown_format:"The printer doesn't recognise the print file's format.",unknown_model:"The print file was sliced for another printer."},TV=C=>C<=0?0:C>=1?1:C*C*(3-2*C),P9=class extends v1{constructor(){super(...arguments);this.primaryRole="status";this.viewBox=_2;this.defaultName="Saturn 4 Ultra 16K";this.roleSpecs={status:{domains:["sensor"],keys:["print_status"],patterns:[/_print_status$/],platforms:zr},machine:{domains:["sensor"],keys:["current_status"],patterns:[/_current_status$/]},progress:{domains:["sensor"],patterns:[/_percent_complete$/],names:[/percent complete$/i]},remaining:{domains:["sensor"],patterns:[/_remaining_print_time$/],names:[/remaining print time$/i]},elapsed:{domains:["sensor"],patterns:[/_current_print_time$/],names:[/current print time$/i]},end_time:{domains:["sensor"],patterns:[/_end_time$/],deviceClasses:["timestamp"]},layer:{domains:["sensor"],patterns:[/_current_layer$/],names:[/current layer$/i]},total_layers:{domains:["sensor"],patterns:[/_total_layers$/],names:[/total layers$/i]},file:{domains:["sensor"],patterns:[/_file_name$/],names:[/file name$/i]},error:{domains:["sensor"],keys:["print_error"],patterns:[/_print_error$/]},error_reason:{domains:["sensor"],keys:["error_status_reason"],patterns:[/_error_status_reason$/,/_print_error_reason$/]},uv_temp:{domains:["sensor"],patterns:[/_uv_led_temp$/],names:[/uv led temp$/i]},vat_target:{domains:["sensor"],patterns:[/_target_vat_temp$/],names:[/target vat temp$/i]},vat_temp:{domains:["sensor"],patterns:[/_vat_temp$/],names:[/vat temp$/i],deviceClasses:["temperature"]},vat_heating:{domains:["binary_sensor"],patterns:[/_vat_heating$/],names:[/vat heating$/i]},film_max:{domains:["sensor"],patterns:[/_release_film_max$/],names:[/release film max$/i]},film:{domains:["sensor"],patterns:[/_release_film$/],names:[/release film$/i]},pause:{domains:["button"],patterns:[/_pause_print$/]},resume:{domains:["button"],patterns:[/_resume_print$/]},stop:{domains:["button"],patterns:[/_stop_print$/]},firmware:{domains:["binary_sensor","update"],patterns:[/_firmware_update_available$/,/_firmware$/],deviceClasses:["update","firmware"]},cover:{domains:["image"],patterns:[/_cover_image$/]},camera:{domains:["camera"],patterns:[/_chamber_camera$/,/_camera$/]},begin_time:{domains:["sensor"],patterns:[/_begin_time$/],names:[/begin time$/i],deviceClasses:["timestamp"]},total_time:{domains:["sensor"],patterns:[/_total_print_time$/],names:[/total print time$/i]},memory:{domains:["sensor"],patterns:[/_remaining_memory$/],names:[/remaining memory$/i]},usb:{domains:["binary_sensor"],patterns:[/_usb_disk_status$/],names:[/usb disk status$/i]},sdcp:{domains:["binary_sensor"],patterns:[/_sdcp_status$/],names:[/sdcp status$/i]},video_conn:{domains:["sensor"],patterns:[/_video_stream_connected$/],names:[/video stream connected$/i]},video_max:{domains:["sensor"],patterns:[/_video_stream_max$/],names:[/video stream max$/i]},cloud_conn:{domains:["sensor"],patterns:[/_cloud_services_connected$/],names:[/cloud services connected$/i]},cloud_max:{domains:["sensor"],patterns:[/_max_cloud_services$/],names:[/max cloud services$/i]},ip:{domains:["sensor"],patterns:[/_ip_address$/],names:[/ip address$/i]}};this.lastDraft=0;this.cycle=0;this.glowAt=-1;this.stopArmed=0}static getConfigElement(){return document.createElement("elegoo-saturn-4-ultra-card-editor")}static getStubConfig(e){return P1(e,zr,OV)}getCardSize(){return 9}demoFixture(){return kV({simulate:!0})}defaultDevice(e){let t=X1(e,zr,OV);return t.find(r=>/saturn 4 ultra/i.test(`${e.devices?.[r]?.model??""}`))??t[0]}disconnectedCallback(){super.disconnectedCallback(),this.unRestore?.(),this.unRestore=void 0,this.ro?.disconnect(),this.ro=void 0,this.stage=void 0}phase(){let e=this.ent("status");if(!e)return"missing";if(!G(e))return"offline";let t=this.num("layer")??0;switch(e.state){case"printing":case"lifting":case"printing_recovery":return"printing";case"dropping":return t>0?"printing":"preparing";case"homing":case"file_checking":case"loading":case"preheating":case"leveling":case"recovery":return"preparing";case"pausing":case"paused":return"paused";case"stopping":return"stopping";case"stopped":return"stopped";case"complete":return"finished";default:return"idle"}}stageName(){let e=this.ent("status");if(!e||!G(e))return;let t=this.h?.formatEntityState?.(e);return t&&t!==e.state?t:M5(e.state)}machineTask(){let e=this.ent("machine");if(!e||!G(e)||e.state==="idle"||e.state==="printing"||e.state==="stopped")return;let t=this.h?.formatEntityState?.(e);return t&&t!==e.state?t:M5(e.state)}layerH(){let e=Number(this._config?.layer_height);return Number.isFinite(e)&&e>.005&&e<.5?e:.05}heights(){let e=this.num("total_layers")??0,t=this.layerH();e*t>f8-30&&(t=(f8-30)/e);let r=e>0?e*t:60;if(this.phase()==="finished")return{full:r,done:r};let a=this.num("layer");if(a!==void 0)return{full:r,done:Math.min(r,a*t)};let H=this.num("progress")??0;return{full:r,done:r*H/100}}plateTarget(){let e=this.phase(),{done:t}=this.heights(),r=P4(f8-4);switch(e){case"printing":return{y:P4(t),print:t>.05};case"preparing":{let o=this.st("status");return{y:o==="preheating"||o==="file_checking"||o==="loading"?P4(Tr):P4(0),print:!1}}case"paused":case"stopping":case"stopped":return{y:r,print:t>.05};case"finished":return{y:r,print:!0};default:return{y:P4(Tr),print:!1}}}layerState(){if(this.phase()!=="printing"||!this.animationsEnabled)return{lift:0,uv:0};let e=this.cycle;return e<L2.expose?{lift:0,uv:Math.min(1,e/.12,(L2.expose-e)/.12)}:(e-=L2.expose,e<L2.lift?{lift:R3*TV(e/L2.lift),uv:0}:(e-=L2.lift,e<L2.hold?{lift:R3,uv:0}:(e-=L2.hold,e<L2.drop?{lift:R3*(1-TV(e/L2.drop)),uv:0}:{lift:0,uv:0})))}resinColor(){let e=this._config?.resin_color;return Array.isArray(e)&&e.length===3&&e.every(t=>Number.isFinite(Number(t)))?`#${e.map(t=>Math.max(0,Math.min(255,Math.round(Number(t)))).toString(16).padStart(2,"0")).join("")}`:typeof e=="string"&&/^#?[0-9a-f]{6}$/i.test(e.trim())?`#${e.trim().replace("#","")}`:bc}minutes(e){return S4(this.ent(e))}hasPower(){let e=this.phase();return e==="printing"||e==="preparing"?this.pressable("pause"):e==="paused"?this.pressable("resume"):!1}isOn(){let e=this.phase();return e==="printing"||e==="preparing"}powerIcon(e){return e?U2:q2}powerLabel(e){return e?"Pause print":"Resume print"}togglePower(){this.press(this.isOn()?"pause":"resume")}pressable(e){let t=this.st(e);return t!==void 0&&t!=="unavailable"}press(e){let t=this.eid(e);t&&(this.setPending("job",e,8e3),this.call("button","press",{entity_id:t}))}statusText(){let e=this.phase(),t=this.num("progress");switch(e){case"missing":return"Not found";case"offline":return"Offline";case"printing":return`Printing${t!==void 0?` \xB7 ${this.fmt(t,0)} %`:""}`;case"preparing":return this.stageName()??"Preparing";case"paused":return this.stageName()??"Paused";case"stopping":return"Stopping";case"stopped":return"Stopped";case"finished":return"Finished";default:return this.machineTask()??"Idle"}}alerts(){let e=[];if(this.phase()==="offline")return e.push({icon:f5,tone:"warn",text:"Home Assistant can't reach the printer: it's switched off or off the network."}),e;let r=this.st("error");r&&r!=="none"&&r!=="unknown"&&r!=="unavailable"&&e.push({icon:b1,tone:"error",text:_c[r]??`Print error: ${M5(r)}.`});let o=this.ent("error_reason");if(o&&G(o)&&o.state!=="ok"&&o.state!=="unknown"){let n=this.h?.formatEntityState?.(o);e.push({icon:b1,tone:"warn",text:`${n&&n!==o.state?n:M5(o.state)}.`})}let a=this.num("film"),H=this.num("film_max");if(a!==void 0&&H&&a>=H*.9&&e.push({icon:me,tone:a>=H?"warn":"info",text:`The release film has made ${this.fmt(a)} of its ${this.fmt(H)} layers: ${a>=H?"replace it":"have a new one ready"}.`}),this.isTrue("firmware")){let n=this.firmware();e.push({icon:o6,tone:"info",text:n.next?`Firmware ${n.next} is available for the printer${n.now?` (it has ${n.now})`:""}.`:"A firmware update is available for the printer."})}return e}temp(e){let t=this.num(e),r=this.attr(e,"unit_of_measurement")??"\xB0C";return[this.fmt(t,0),r]}endClock(){let e=this.ent("end_time");if(!e||!G(e))return;let t=new Date(e.state);if(Number.isNaN(t.getTime()))return;let r=this.h?.locale?.language||void 0,o=this.h?.config?.time_zone;try{return t.toLocaleTimeString(r,{hour:"numeric",minute:"2-digit",...o?{timeZone:o}:{}})}catch{return t.toLocaleTimeString()}}stats(){let e=[],t=this.phase(),r=t==="printing"||t==="paused"||t==="preparing";if(this.ent("progress")){let o=this.num("layer"),a=this.num("total_layers");e.push({key:"progress",label:"Progress",icon:i6,value:t==="idle"?"\u2014":this.fmt(t==="finished"?100:this.num("progress"),0),unit:t==="idle"?void 0:"%",sub:a&&t!=="idle"?`Layer ${this.fmt(o,0)}${a>=1e3?"/":" of "}${this.fmt(a,0)}`:void 0,entity:this.eid("progress")})}if(this.ent("remaining")){let o=this.minutes("remaining"),a=this.endClock();e.push({key:"remaining",label:"Time left",icon:e6,value:r&&o!==void 0?B5(o):"\u2014",sub:r&&a?`Done at ${a}`:t==="finished"&&a?`Finished ${a}`:void 0,entity:this.eid("remaining")})}if(this.ent("vat_temp")){let[o,a]=this.temp("vat_temp"),H=this.num("vat_target");e.push({key:"vat",label:"Vat",icon:f2,value:o,unit:a,sub:this.isTrue("vat_heating")?`Heating${H?` to ${this.fmt(H,0)} ${a}`:""}`:H?`Target ${this.fmt(H,0)} ${a}`:void 0,entity:this.eid("vat_temp")})}if(this.ent("uv_temp")){let[o,a]=this.temp("uv_temp");e.push({key:"uv",label:"UV light",icon:K3,value:o,unit:a,entity:this.eid("uv_temp")})}if(this.ent("film")){let o=this.num("film"),a=this.num("film_max");e.push({key:"film",label:"Release film",icon:me,value:a&&o!==void 0?this.fmt(Math.min(100,o/a*100),0):this.fmt(o,0),unit:a&&o!==void 0?"% used":"layers",sub:a&&o!==void 0?`${this.fmt(o,0)} of ${this.fmt(a,0)}`:void 0,entity:this.eid("film")})}return e}renderControls(){let e=this.phase(),t=e==="printing"||e==="preparing"||e==="paused",r=this.pending("job",void 0),o=Date.now()-this.stopArmed<4e3,a=this.eid("camera")&&!this._config?.demo,H=t&&(this.eid("pause")||this.eid("resume")||this.eid("stop"))||a;return v`${H?this.renderChips(e,t,r,o,!!a):b}${this.renderFacts()}`}renderChips(e,t,r,o,a){return v`<div class="chips">
      ${t?v`${e==="paused"?this.eid("resume")?v`<button class="chip on" ?disabled=${!this.pressable("resume")||r==="resume"} @click=${()=>this.press("resume")}>${R(q2)} Resume</button>`:b:this.eid("pause")?v`<button class="chip" ?disabled=${!this.pressable("pause")||r==="pause"} @click=${()=>this.press("pause")}>${R(U2)} Pause</button>`:b}
          ${this.eid("stop")?v`<button
                class="chip ${o?"confirm":""}"
                ?disabled=${!this.pressable("stop")}
                title="Stop the print (it can't be resumed)"
                @click=${()=>{Date.now()-this.stopArmed<4e3?(this.stopArmed=0,this.press("stop")):(this.stopArmed=Date.now(),this.requestUpdate(),setTimeout(()=>this.requestUpdate(),4100))}}
              >
                ${R(r3)} ${o?"Tap again to stop":"Stop"}
              </button>`:b}`:b}
      ${a?v`<button class="chip" @click=${()=>this.moreInfo(this.eid("camera"))}>${R(J9)} Camera</button>`:b}
    </div>`}firmware(){let e=this.ent("firmware")?.attributes??{},t=a=>typeof a=="string"&&a.trim()&&a!=="unknown"?a.trim():void 0,r=t(e.installed_version)??t(e.current_version)??(this.deviceId?t(this.h?.devices?.[this.deviceId]?.sw_version):void 0),o=t(e.latest_version);return{now:r,next:o&&o!==r?o:void 0}}ofMax(e,t){let r=this.num(e);if(r===void 0)return;let o=this.num(t);return o!==void 0&&o>0?`${this.fmt(r,0)} of ${this.fmt(o,0)}`:this.fmt(r,0)}renderFacts(){let e=this.phase(),t=[],r=(V,s,L)=>s&&t.push({k:V,v:s,id:L});if(e==="printing"||e==="paused"||e==="preparing"||e==="finished"||e==="stopping"||e==="stopped"){r("Started",l8(this.h,L8(this.ent("begin_time")),!0),this.eid("begin_time"));let V=this.minutes("elapsed");V!==void 0&&V>0&&r("Elapsed",B5(V),this.eid("elapsed"));let s=this.minutes("total_time");s!==void 0&&s>0&&r("Total print time",B5(s),this.eid("total_time"))}r("Firmware",this.firmware().now,this.eid("firmware"));let o=_4(this.ent("memory"),{},1);o&&r("Free storage",`${this.fmt(o.value,o.value>=100?0:1)}${o.unit?` ${o.unit}`:""}`,this.eid("memory"));let a=this.ent("usb");a&&G(a)&&r("USB drive",a.state==="on"?"Plugged in":"None",a.entity_id);let H=this.ent("sdcp");H&&G(H)&&r("SDCP",H.state==="on"?"Connected":"Not connected",H.entity_id),r("Camera viewers",this.ofMax("video_conn","video_max"),this.eid("video_conn")),r("Cloud connections",this.ofMax("cloud_conn","cloud_max"),this.eid("cloud_conn"));let n=this.ent("ip");return n&&G(n)&&n.state&&n.state!=="unknown"&&r("IP address",n.state,n.entity_id),v9(t,this._config?.demo?void 0:V=>this.moreInfo(V))}screen(){let e=this.phase();if(e==="missing"||e==="offline")return;let t=this.minutes("remaining"),r=this.num("layer"),o=this.num("total_layers"),a=this.ent("cover"),H=a&&G(a)?a.attributes.entity_picture:void 0,[n,V]=this.temp("vat_temp");return{mode:e==="printing"?"printing":e==="preparing"?"preparing":e==="paused"?"paused":e==="finished"?"done":e==="stopped"||e==="stopping"?"stopped":"home",pct:this.num("progress"),layer:o?`${this.fmt(r,0)}/${this.fmt(o,0)}`:void 0,left:t!==void 0?s8(t):void 0,file:this.st("file")||void 0,stage:e==="preparing"?this.stageName():void 0,cover:H,resin:this.resinColor(),temp:this.ent("vat_temp")&&n!=="\u2014"?`${n}${V}`:void 0}}view(){return{cam:Z9(),dark:this.dark,screen:this.screen()}}renderStage(){return LV(this.view(),this.uid,b8())}renderOverlay(){if(!this.ent("status"))return b;let e=this.phase(),t=this.num("progress"),r=this.minutes("remaining"),o=this.endClock(),a=this.num("layer"),H=this.num("total_layers"),n=this.st("file"),V,s="",L="",l=[];switch(e){case"printing":V=v`${this.fmt(t,0)}<span class="u">%</span>`,L=H?`Layer ${this.fmt(a,0)} of ${this.fmt(H,0)}`:"Printing",l=[r!==void 0?`${B5(r)} left`:"",o?`done ${o}`:""].filter(Boolean);break;case"preparing":V="Preparing",L=this.stageName()??"Getting ready";break;case"paused":V="Paused",L=t!==void 0?`${this.fmt(t,0)} %${H?` \xB7 layer ${this.fmt(a,0)} of ${this.fmt(H,0)}`:""}`:"Paused";break;case"stopping":case"stopped":V=e==="stopping"?"Stopping":"Stopped",s="dim",L=t!==void 0?`At ${this.fmt(t,0)} %`:"Stopped";break;case"finished":V="Done",L=o?`Finished ${o}`:"Finished";break;case"offline":V="Offline",s="dim",L="Out of reach";break;default:{V="Idle",L=this.machineTask()??"Ready to print";let[c,m]=this.temp("vat_temp");l=this.ent("vat_temp")&&c!=="\u2014"?[`Vat ${c} ${m}`]:[]}}let d=e!=="printing"&&e!=="idle"&&e!=="offline"&&n?n:void 0;return v`<div class="hero left">
      <div class="big ${s}">${V}</div>
      <div class="cap">${L}</div>
      ${d?v`<div class="cap2 name">${d}</div>`:l.length?v`<div class="cap2">${l.map((p,c)=>v`${c?v`<span class="sep"> · </span>`:b}<span class="part">${p}</span>`)}</div>`:b}
    </div>`}handleStageTap(){return(this._config?.stage_tap??"more-info")!=="more-info"||!this.eid("camera")?!1:(this.moreInfo(this.eid("camera")),!0)}sceneState(){let{full:e,done:t}=this.heights(),r=this.plateTarget(),o=r.print?Math.max(.4,Math.round(t/.4)*.4):0;return{dark:this.dark,plateY:this.plate??r.y,printH:o,printTotal:e,print:r.print,resin:wV(this.resinColor(),[.26,.28,.3])}}wantsAnimation(){let e=this.plateTarget().y;return this.phase()==="printing"||this.plate!==void 0&&Math.abs(this.plate-e)>.01||this.glowAt>0}onFrame(e,t){let r=Z9(),o=this.plateTarget().y,a=this.phase()==="printing",H=0;a&&(this.cycle=(this.cycle+e)%yc);let n=this.plate??o;if(a&&Math.abs(n-o)<R3+1.5){let V=this.layerState();this.plate=o+V.lift,H=V.uv}else this.plate=o2(n,o,Sc,e),a&&Math.abs(this.plate-o)<R3+1.5&&(this.cycle=L2.expose+L2.lift+L2.hold);Math.abs(this.plate-o)>R3+1.5&&t-this.lastDraft>100&&(this.lastDraft=t,this.paint()),this.stage?.plate(r,this.plate),this.setGlow(H)}setGlow(e){let t=Math.round(e*100)/100;if(t===this.glowAt)return;this.glowAt=t;let r=this.renderRoot.querySelector("svg.el-glow");r&&(r.style.opacity=String(t*(this.dark?.75:.62)))}paint(){this.stage?.paint(Z9(),this.sceneState())}willUpdate(e){super.willUpdate(e),(!this.animationsEnabled||this.plate===void 0)&&(this.plate=this.plateTarget().y),this.phase()!=="printing"&&(this.cycle=0)}updated(e){super.updated(e);let t=()=>{this.paint(),this.stage?.plate(Z9(),this.plate??this.plateTarget().y),this.glowAt=-1,this.setGlow(this.layerState().uv)};if(!this.stage){this.stage=new _8(this.renderRoot),this.unRestore=ZV(()=>{this.stage?.reset(),t()});let r=this.renderRoot.querySelector("canvas.el-obj");r&&typeof ResizeObserver<"u"&&(this.ro=new ResizeObserver(()=>t()),this.ro.observe(r))}t()}};P9.styles=[_1,k1,U`${R1(lV)}`,U`
      :host {
        --aa-accent: #7b5cff;
      }
      .hero .big.dim {
        color: var(--aa-fg2);
      }
      .hero .cap2 .part {
        white-space: nowrap;
      }
      .hero .cap2.name {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      @container (max-width: 400px) {
        .hero .cap2 .part {
          display: block;
        }
        .hero .cap2 .part::first-letter {
          text-transform: uppercase;
        }
        .hero .cap2 .sep {
          display: none;
        }
      }
      .chip.confirm {
        background: color-mix(in srgb, var(--aa-error) 18%, transparent);
      }
    `,V8];var I3={matte_black:{label:"Matte black",alb:[.019,.0193,.0205],f0:[.04,.04,.043],rough:.46,grain:.05,coat:.006},satin_nickel:{label:"Satin nickel",f0:[.64,.6,.53],rough:.4,brush:.75,grain:.1},satin_chrome:{label:"Satin chrome",f0:[.6,.62,.65],rough:.34,brush:.75,grain:.09},bright_chrome:{label:"Bright chrome",f0:[.8,.81,.83],rough:.05},aged_bronze:{label:"Aged bronze",f0:[.07,.042,.028],rough:.42,brush:.2,grain:.07,wear:[.42,.21,.09],coat:.012},polished_brass:{label:"Polished brass",f0:[.93,.7,.3],rough:.06},satin_brass:{label:"Satin brass",f0:[.8,.62,.32],rough:.4,brush:.75,grain:.1},black_stainless:{label:"Black stainless",f0:[.115,.115,.125],rough:.3,brush:.85,grain:.1},white:{label:"White",alb:[.6,.6,.59],f0:[.045,.045,.045],rough:.3,coat:.05}};function N4(C){return C==="level_lock_plus"?"level_lock_pro":C}var RV={label:"Level Lock Pro",styles:{round:"Round"},finish:"matte_black",view:"interior"},z5={level_lock_pro:RV,level_lock_plus:{...RV,label:"Level Lock+"},schlage_encode_plus:{label:"Schlage Encode Plus",styles:{century:"Century (modern)",camelot:"Camelot (traditional)"},finish:"matte_black",view:"exterior"},deadbolt:{label:"Generic deadbolt",styles:{round:"Round rose",square:"Square rose"},finish:"satin_nickel",view:"interior"}},Zc={level:"level_lock_pro",level_lock:"level_lock_pro",level_pro:"level_lock_pro",level_plus:"level_lock_plus",schlage:"schlage_encode_plus",schlage_encode:"schlage_encode_plus",encode:"schlage_encode_plus",encode_plus:"schlage_encode_plus",generic:"deadbolt"};function N3(C){let i=String(C||"").toLowerCase().replace(/\+/g,"_plus").replace(/[\s_-]+/g,"_");return i in z5?i:Zc[i]||null}var t5=220,O1=t5/2,R8=C=>C<0?0:C>1?1:C,h2=C=>(C=C<0?0:C>1?1:C,C*C*(3-2*C)),D9=(C,i,e)=>Math.sqrt(C*C+i*i)-e,B9=(C,i,e,t,r)=>{let o=Math.abs(C)-e+r,a=Math.abs(i)-t+r,H=o>0?o:0,n=a>0?a:0;return Math.sqrt(H*H+n*n)+Math.min(Math.max(o,a),0)-r},wc=(C,i,e,t)=>{let r=i-(i<-e?-e:i>e?e:i);return Math.sqrt(C*C+r*r)-t};function j0(C,i){let e=C.length,t=Float64Array.from(C,o=>o[0]),r=Float64Array.from(C,o=>o[1]);return(o,a)=>{o=Math.abs(o);let H=1e9,n=!1;for(let V=1;V<e;V++){let s=t[V-1],L=r[V-1],l=t[V],d=r[V];d>a!=L>a&&o<(s-l)*(a-d)/(L-d)+l&&(n=!n);let p=l-s,c=d-L,m=o-s,f=a-L,u=p*p+c*c,x=u>0?R8((m*p+f*c)/u):0,A=m-p*x,h=f-c*x,y=A*A+h*h;y<H&&(H=y)}return(n?-1:1)*Math.sqrt(H)-i}}var GV=(C,i,e)=>{let t=C+e,r=i+e;return Math.min(Math.max(t,r),0)+Math.sqrt((t>0?t*t:0)+(r>0?r*r:0))-e},UV=(C,i,e)=>C>=0?-3*C:C<=-i?e:-C/i*e,Y1=(C,i,e)=>{if(C>=0)return-3*C;if(C<=-i)return e;let t=1+C/i;return e*Math.sqrt(1-t*t)},PV=(C,i,e,t)=>{if(i<=0)return t;let r=-C/(i-C);return e+(t-e)*(r+.28*r*(1-r))},F9=(C,i)=>{let e=Math.imul(C,374761393)+Math.imul(i,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},jr=(C,i)=>{let e=Math.floor(C),t=Math.floor(i),r=C-e,o=i-t,a=r*r*(3-2*r),H=o*o*(3-2*o),n=F9(e,t),V=F9(e+1,t),s=F9(e,t+1),L=F9(e+1,t+1);return n+(V-n)*a+(s-n)*H+(n-V-s+L)*a*H},P8=(C,i)=>(jr(C*2.3,i*.045)*.6+jr(C*.8+17.3,i*.02+5.1)*.4)*2-1,z4=(C,i)=>jr(C*2.9,i*2.9)*2-1,$c=C=>(C/=255,C<=.04045?C/12.92:Math.pow((C+.055)/1.055,2.4));function F4(C){let i=C.rough,e=C.f0,t=C.alb||[0,0,0],r=Math.max(e[0],e[1],e[2],.001),o=!C.alb;return{ar:t[0],ag:t[1],ab:t[2],fr:e[0],fg:e[1],fb:e[2],r2:i*i*.9,ihw:.5/(.2+i*.85),fmax:1-i*.75,k:C.brush||0,iat2:1/Math.pow(.07+i*.14,2),iab2:1/(.62*.62),grain:C.grain||0,coat:C.coat||0,wear:C.wear?1:0,wr:C.wear?C.wear[0]:0,wg:C.wear?C.wear[1]:0,wb:C.wear?C.wear[2]:0,pe:i<.12?6:i<.37?4:3,pk:C.torch!==void 0?C.torch:i<.12?.9:o?.55:.3,pr:o?e[0]/r:1,pg:o?e[1]/r:1,pb:o?e[2]/r:1}}var kc={body:1,trim:2,glass:3,gloss:4,cover:5,screen:6},Ir=.004,Nr=[.3,.17,.045];function qV(C){let i=F4(C),e=F4({...C,rough:C.rough*.88}),t=F4({alb:[.003,.0032,.004],f0:[.026,.028,.033],rough:.05,torch:.34}),r=F4({alb:[.006,.006,.007],f0:[.05,.051,.055],rough:.14,torch:.5}),o=F4({alb:[.019,.0193,.0205],f0:[.04,.04,.043],rough:.46,grain:.05,coat:.006}),a=F4({alb:[.0042,.0044,.005],f0:[.02,.021,.024],rough:.24,torch:.3});return{body:i,trim:e,glass:t,gloss:r,cover:o,screen:a,list:[null,i,e,t,r,o,a]}}var jV=C=>({f0:C.map($c).map(e=>e*.86+.035),rough:.36,brush:.6,grain:.08}),FV=(C,i,e)=>{let t=Math.hypot(C,i,e);return[C/t,i/t,e/t]},BV=[{at:[-.52,-.64,.57],c:[4.3,4.25,4.15],size:.045,diff:.62,aniso:.5},{at:[.88,-.1,.46],c:[1.3,1.42,1.6],size:.02,diff:.18,aniso:.6},{at:[.05,-.93,.36],c:[2.3,2.3,2.35],size:.07,diff:.12,aniso:.3},{at:[-.2,.86,.47],c:[.26,.25,.25],size:.2,diff:.08,aniso:.3}].map(C=>{let i=FV(C.at[0],C.at[1],C.at[2]),e=FV(i[0],i[1],i[2]+1);return{x:i[0],y:i[1],z:i[2],hx:e[0],hy:e[1],hz:e[2],r:C.c[0],g:C.c[1],b:C.c[2],size:C.size,diff:C.diff,aniso:C.aniso}}),Wr=[.3,.31,.33],B4=[.04,.04,.041],Gr=.1,EV=.2/O1,O8=.32,T8=.55,Ur=58,F8=0,B8=0,E8=0;function KV(C,i,e,t,r,o,a,H){i+=r*EV,e+=o*EV;let n=1/Math.sqrt(i*i+e*e+t*t);i*=n,e*=n,t*=n;let V=2*t*i,s=2*t*e,L=2*t*t-1,l=.5-s*C.ihw;l=l<0?0:l>1?1:l,l=l*l*(3-2*l);let d=L>=0?1:.3+.7*h2(1+L*1.1),p=(B4[0]+(Wr[0]-B4[0])*l)*d,c=(B4[1]+(Wr[1]-B4[1])*l)*d,m=(B4[2]+(Wr[2]-B4[2])*l)*d,f=Gr,u=Gr,x=Gr,A=C.coat,h=0,y=0,_=0,w=a!==0||H!==0?C.k:0,Z=0,$=0,T=0,z=0,D=0,X=0;if(w>0){let E=a*i+H*e;Z=a-i*E,$=H-e*E,T=-t*E;let S=1/Math.sqrt(Z*Z+$*$+T*T);Z*=S,$*=S,T*=S,z=e*T-t*$,D=t*Z-i*T,X=i*$-e*Z}for(let E=0;E<BV.length;E++){let S=BV[E],O=S.size+C.r2,F=Math.exp((V*S.x+s*S.y+L*S.z-1)/O)*Math.sqrt(S.size/O);if(w>0){let q=i*S.hx+e*S.hy+t*S.hz;if(q>.05){let V1=Z*S.hx+$*S.hy+T*S.hz,N=z*S.hx+D*S.hy+X*S.hz;F+=(Math.exp(-(V1*V1*C.iat2+N*N*C.iab2)/(q*q))*S.aniso-F)*w}else F*=1-w}if(p+=S.r*F,c+=S.g*F,m+=S.b*F,A>0){let q=Math.exp((V*S.x+s*S.y+L*S.z-1)/(S.size+.02))*A;h+=S.r*q,y+=S.g*q,_+=S.b*q}let J=i*S.x+e*S.y+t*S.z;J>0&&(f+=S.r*J*S.diff,u+=S.g*J*S.diff,x+=S.b*J*S.diff)}let j=1-t;j=j*j*j*j*j*C.fmax;let d1=C.fr,P=C.fg,K=C.fb;if(C.wear){let E=(1-t)*2.4;E=E>1?1:E,E*=E,d1+=(C.wr-d1)*E,P+=(C.wg-P)*E,K+=(C.wb-K)*E}F8=C.ar*f+(d1+(1-d1)*j)*p+h,B8=C.ag*u+(P+(1-P)*j)*c+y,E8=C.ab*x+(K+(1-K)*j)*m+_}function QV(C,i,e,t,r,o,a){let H=a.x-r,n=a.y-o,V=1/Math.sqrt(H*H+n*n+Ur*Ur),s=Ur*V,L=2*t*((i*H+e*n)*V+t*s)-s;if(L<=0)return 0;for(let l=C.pe;l>0;l--)L*=L;return L*s*C.pk*a.k}var Oc=(()=>{let C=new Float32Array(4097);for(let i=0;i<=4096;i++){let e=Math.pow(i/2048,2);e>.6&&(e=.6+.4*(1-Math.exp(-(e-.6)/.4))),C[i]=255*(e<=.0031308?e*12.92:1.055*Math.pow(e,1/2.4)-.055)}return C})(),I4=C=>Oc[C<=0?0:C>=4?4096:Math.sqrt(C)*2048|0],D8=new Float32Array(0),Qr=new Float32Array(0),YV=C=>{D8.length<C&&(D8=new Float32Array(C),Qr=new Float32Array(C))};function XV(C,i,e){let t=e*e,r=e/t5,o=t5/e,a=new Float32Array(t*3),H=new Float32Array(t),n=new Int8Array(t*3),V=new Uint8Array(t),s=C.layers;for(let d=s.length-1;d>=0;d--){let p=s[d],c=i[p.mat],m=kc[p.mat],f=p.brush,u=Math.max(1,Math.floor((p.box[0]+O1)*r)-1),x=Math.max(1,Math.floor((p.box[1]+O1)*r)-1),A=Math.min(e-2,Math.ceil((p.box[2]+O1)*r)+1),h=Math.min(e-2,Math.ceil((p.box[3]+O1)*r)+1),y=A-u+3,_=h-x+3;YV(y*_);let w=D8,Z=Qr;for(let $=0,T=0;$<_;$++){let z=(x-1+$+.5)*o-O1;for(let D=0;D<y;D++,T++){let X=(u-1+D+.5)*o-O1,j=p.sdf(X,z);Z[T]=j,w[T]=p.h(X,z,j)}}for(let $=1;$<_-1;$++){let T=x-1+$,z=(T+.5)*o-O1;for(let D=1;D<y-1;D++){let X=$*y+D,j=Z[X],d1=.5-j*r;if(d1<=0)continue;d1>1&&(d1=1);let P=T*e+u-1+D,K=1-H[P];if(K<.004)continue;let E=(u-1+D+.5)*o-O1,S=(w[X-1]-w[X+1])*.5*r,O=(w[X-y]-w[X+y])*.5*r,F=1/Math.sqrt(S*S+O*O+1);S*=F,O*=F;let J=p.occ?p.occ(E,z,j):1;for(let f1=d+1;f1<s.length;f1++){let C2=s[f1],A2=C2.z-p.z;if(A2<=0)continue;let m0=A2*1.2+5;if(E<C2.box[0]-m0||E>C2.box[2]+m0||z<C2.box[1]-m0||z>C2.box[3]+m0)continue;let U4=.6+A2*.5;J*=1-.5*h2(.5-C2.sdf(E-O8*A2,z-T8*A2)/(2*U4));let K0=C2.sdf(E,z);K0>0&&(J*=1-.34*Math.exp(-K0/(.6+A2*.2)))}let q=0,V1=0,N=0;if(f)if(f.r){let f1=E-f.x,C2=z-f.y,A2=Math.sqrt(f1*f1+C2*C2)+1e-6;q=-C2/A2,V1=f1/A2,c.grain&&(N=c.k?P8(A2,(f1*13+C2*7)/A2):z4(E,z))}else q=f.x,V1=f.y,c.grain&&(N=c.k?P8(E*V1-z*q,E*q+z*V1):z4(E,z));else c.grain&&(N=z4(E,z));if(KV(c,S,O,F,E,z,q,V1),p.glare){let f1=p.glare(E,z);F8+=f1,B8+=f1,E8+=f1*1.05}let p1=J*(1+N*c.grain),A1=K*d1;a[P*3]+=F8*p1*A1,a[P*3+1]+=B8*p1*A1,a[P*3+2]+=E8*p1*A1,H[P]+=A1,!V[P]&&d1>.5&&(V[P]=m,n[P*3]=S*127,n[P*3+1]=O*127,n[P*3+2]=F*127)}}}let L=new Uint8ClampedArray(t*4),l=C.outline||s[0].sdf;for(let d=0,p=0;d<e;d++){let c=(d+.5)*o-O1;for(let m=0;m<e;m++,p++){let f=H[p],u=f;if(f<.996){let h=(m+.5)*o-O1,y=.3*h2(.5-l(h-2.5,c-5.5)/22),_=.34*h2(.5-l(h-.7,c-1.5)/4.4);u=f+(1-f)*(y+_-y*_)}if(u<.003)continue;let x=p*4,A=F9(m,d)-.5;L[x]=I4(a[p*3]/u)+A,L[x+1]=I4(a[p*3+1]/u)+A,L[x+2]=I4(a[p*3+2]/u)+A,L[x+3]=u*255}}return{px:e,rgba:L,nrm:n,mid:V}}function Yr(C,i,e,t,r,o,a){let H=t.turn,n=e.px,V=n/t5,s=t5/n,L=r[H.mat],l=H.brush,d=Math.cos(o),p=Math.sin(o),c=O8*H.lift,m=T8*H.lift,f=O8*d+T8*p,u=T8*d-O8*p,x=.6+H.lift*.5,A=H.rad+2,h=Math.max(1,Math.floor((H.cx-A+O1)*V)),y=Math.max(1,Math.floor((H.cy-A+O1)*V)),_=Math.min(n-2,Math.ceil((H.cx+A+c+x+O1)*V)),w=Math.min(n-2,Math.ceil((H.cy+A+m+x+O1)*V)),Z=_-h+3,$=w-y+3;YV(Z*$);let T=D8,z=Qr;for(let D=0,X=0;D<$;D++){let j=(y-1+D+.5)*s-O1-H.cy;for(let d1=0;d1<Z;d1++,X++){let P=(h-1+d1+.5)*s-O1-H.cx,K=P*d+j*p,E=j*d-P*p,S=H.sdf(K,E);z[X]=S,T[X]=H.h(K,E,S)}}for(let D=1;D<$-1;D++){let X=y-1+D,j=(X+.5)*s-O1-H.cy;for(let d1=1;d1<Z-1;d1++){let P=D*Z+d1,K=h-1+d1,E=(X*n+K)*4,S=(K+.5)*s-O1-H.cx,O=z[P],F=i[E],J=i[E+1],q=i[E+2],V1=i[E+3];if(H.lift>0&&V1>0&&O>-1){let p1=S-c,A1=j-m,f1=1-.36*h2(.5-H.sdf(p1*d+A1*p,A1*d-p1*p)/(2*x));O>0&&(f1*=1-.2*Math.exp(-O/1.5)),F*=f1,J*=f1,q*=f1}let N=.5-O*V;if(N>0){N>1&&(N=1);let p1=S*d+j*p,A1=j*d-S*p,f1=(T[P-1]-T[P+1])*.5*V,C2=(T[P-Z]-T[P+Z])*.5*V,A2=1/Math.sqrt(f1*f1+C2*C2+1);f1*=A2,C2*=A2;let m0=0,U4=0,K0=0;if(l)if(l.r){let l2=Math.sqrt(S*S+j*j)+1e-6;m0=-j/l2,U4=S/l2,L.grain&&(K0=L.k?P8(l2,(p1*13+A1*7)/l2):z4(p1,A1))}else m0=l.x*d-l.y*p,U4=l.x*p+l.y*d,L.grain&&(K0=L.k?P8(p1*l.y-A1*l.x,p1*l.x+A1*l.y):z4(p1,A1));else L.grain&&(K0=z4(p1,A1));KV(L,f1,C2,A2,S+H.cx,j+H.cy,m0,U4);let q8=(H.occ?H.occ(p1,A1,O,f,u):1)*(1+K0*L.grain),N5=F8*q8,W5=B8*q8,G5=E8*q8;if(H.ink){let l2=H.ink(p1,A1,V);N5+=(Ir-N5)*l2,W5+=(Ir-W5)*l2,G5+=(Ir-G5)*l2}if(H.pin){let l2=H.pin(p1,A1,V);N5+=(Nr[0]-N5)*l2,W5+=(Nr[1]-W5)*l2,G5+=(Nr[2]-G5)*l2}if(N5=I4(N5),W5=I4(W5),G5=I4(G5),a){let l2=QV(L,f1,C2,A2,S+H.cx,j+H.cy,a);l2>0&&(N5+=(255-N5)*Math.min(1,l2*L.pr),W5+=(255-W5)*Math.min(1,l2*L.pg),G5+=(255-G5)*Math.min(1,l2*L.pb))}F+=(N5-F)*N,J+=(W5-J)*N,q+=(G5-q)*N,N*255>V1&&(V1=N*255)}C[E]=F,C[E+1]=J,C[E+2]=q,C[E+3]=V1}}return[h,y,_-h+1,w-y+1]}function JV(C,i,e,t){let{px:r,rgba:o,nrm:a,mid:H}=i,n=t5/r,V=e.list;C.set(o);for(let s=0,L=0;s<r;s++){let l=(s+.5)*n-O1;for(let d=0;d<r;d++,L++){let p=H[L];if(!p)continue;let c=V[p],m=QV(c,a[L*3]/127,a[L*3+1]/127,a[L*3+2]/127,(d+.5)*n-O1,l,t);if(m<=.004)continue;let f=L*4;C[f]+=(255-C[f])*Math.min(1,m*c.pr),C[f+1]+=(255-C[f+1])*Math.min(1,m*c.pg),C[f+2]+=(255-C[f+2])*Math.min(1,m*c.pb)}}}var p0=(C,i,e)=>({box:[C-e,i-e,C+e,i+e],sdf:(t,r)=>D9(t-C,r-i,e)}),DV=(C,i)=>({box:[-i,-i,i,i],sdf:(e,t)=>{let r=Math.sqrt(e*e+t*t);return Math.max(r-i,C-r)}}),qr=(C,i,e,t,r)=>({box:[C-e,i-t,C+e,i+t],sdf:(o,a)=>B9(o-C,a-i,e,t,r)}),B3=(C,i)=>({r:1,x:C,y:i}),E3={r:0,x:0,y:1},Kr=(C,i,e,t,r)=>[[0,C+r],[i-r,C+r],[t-r,e-r],[0,e-r]],D3=Math.PI/2,z3=(C,i,e,t,r,o,a)=>Array.from({length:a+1},(H,n)=>{let V=r+(o-r)*n/a;return[C+e*Math.cos(V),i+t*Math.sin(V)]}),Xr=C=>(C[0][0]=0,C[C.length-1][0]=0,C);function $8(C,i,e,t,r,o,a){return Xr([...z3(0,e-3.2,t,e-3.2-i,-D3,0,16),...z3(t+3.2,e-3.2,3.2,3.2,Math.PI,D3,4),[C,e],[C,r],...z3(a+3.2,r+3.2,3.2,3.2,-D3,-Math.PI,4),...z3(0,r+3.2,a,o-r-3.2,0,D3,16)])}var Tc=(C,i,e,t,r,o)=>Xr([...z3(0,e,C,e-i,-D3,0,14),...z3(0,r,t,o-r,0,D3,14)]),zV=C=>{let i=r=>+r.toFixed(2),e=C.map(r=>`${i(r[0])} ${i(r[1])}`),t=C.slice(1,-1).reverse().map(r=>`${i(-r[0])} ${i(r[1])}`);return`<path d="M ${e.concat(t).join(" L ")} Z"/>`},k8=(C,i,e,t)=>({cx:C,cy:i,lift:0,rad:e,mat:"body",brush:B3(0,0),sdf:(r,o)=>D9(r,o,e),h:(r,o,a)=>Y1(a,1.1,.7)+1.6*(1-(r*r+o*o)/(e*e)),occ:(r,o,a)=>1-.72*h2((a+1)/.8),ink:(r,o,a)=>{let H=B9(r,o+.1*e,.085*e,.42*e,.04*e);return H=Math.min(H,D9(r,o-.3*e,.2*e)),H=Math.min(H,B9(r+.13*e,o-.1*e,.1*e,.085*e,.04*e)),R8(.5-H*a)},pin:t?(r,o,a)=>R8(.5-B9(r,o-.66*e,.15*e,.13*e,.03*e)*a):null}),Rc=(C,i,e,t,r)=>({cx:C,cy:i,lift:r,rad:e+t,mat:"trim",brush:E3,sdf:(o,a)=>wc(o,a,e,t),h:(o,a,H)=>Y1(H,t*.5,t*.42)}),Pc=C=>{let i=.14*C,e=2.2,t=(r,o)=>GV(o+e,i-Math.abs(r),6);return{cx:0,cy:0,lift:8,rad:C,mat:"body",brush:E3,sdf:(r,o)=>D9(r,o,C),h:(r,o,a)=>{if(a>=0)return-3*a;let H=Math.abs(r),n=Y1(a,1.6,1.4),V=t(r,a);if(V<0){let L=V>-2.6?2.4*(1-Math.sqrt(1-Math.pow(1+V/2.6,2))):0;return n+L-.44*(H-i)}let s=H<i?Y1(H-i,i*.8,7.5)*h2(-a/7):0;return n+2.4+s},occ:(r,o,a,H)=>{let n=t(r,a);if(n>=0)return 1;let V=h2(1-(Math.abs(r)-i)/(75*Math.abs(H)+1));return(r*H>0?1-.5*V:1+.3*Math.min(1,Math.abs(H)*3)*V)*(1-.3*Math.exp(n/2))}}},Fc=(C,i)=>{let e=j0(Kr(-36.5,10.4,36,13.8,2),2),t=j0(Kr(-33,7.9,32,11,1.4),1.4);return{cx:C,cy:i,lift:6,rad:39,mat:"trim",brush:E3,sdf:e,h:(r,o,a)=>{if(a>=0)return-3*a;let H=t(r,o);return H>=0?Y1(a,1.5,1.3):1.3+UV(H,3.6,7)+(1.3*(1-r*r/121)-.07*r-.03*o)*h2(-H/3.6)}}};function IV(C,i){let e=(n,V,s,L)=>`<g class="key" style="--i:${n}" transform="translate(${V} ${s})">${L}</g>`,t=(n,V,s,L)=>e(V,s,L,`<text>${n}</text>`),r=(n,V="")=>`<path class="rim ${V}" d="${n}"/><path class="core" d="${n}"/>`,o='<path class="wave" d="M -8.4 -4.4 A 6.2 6.2 0 0 0 -8.4 4.4 M -11.6 -6.4 A 9 9 0 0 0 -11.6 6.4 M 8.4 -4.4 A 6.2 6.2 0 0 1 8.4 4.4 M 11.6 -6.4 A 9 9 0 0 1 11.6 6.4"/>',a=r("M -7.2 0 L 0 -6.4 L 7.2 0 M -5.3 -1.5 V 6 H 5.3 V -1.5"),H=`<g class="shackle">${r("M -3.5 -0.4 V -2.6 A 3.5 3.5 0 0 1 3.5 -2.6 V -0.4","state")}</g>${r("M -5.8 -0.4 H 5.8 V 6 H -5.8 Z","state")}`;return`<g class="keys">
        ${[1,2,3,4,5,6,7,8,9].map((n,V)=>t(n,V,(V%3-1)*C,i[Math.floor(V/3)])).join("")}
        ${e(4,0,i[1],o)}
        ${e(9,-C,i[3],a)}
        ${t(0,10,0,i[3])}
        <g class="padlock">${e(11,C,i[3],H)}</g>
      </g>`}var NV={level_lock_pro(C,i){let r={...DV(61.74,84),mat:"body",z:11,brush:B3(0,0),h:(V,s)=>{let L=Math.sqrt(V*V+s*s),l=Math.min(1,(84-L)/(84-61.74));return Y1(L-84,3,2.6)+11*Math.sin(l*1.5708)+Y1(61.74-L,1.8,1.8)-1.8}},o={...DV(.692*84,61.74+.5),mat:"trim",z:6.3,brush:B3(0,0),h:(V,s,L)=>Y1(L,.9,.6)+.45*(Math.sqrt(V*V+s*s)-.692*84)},a={outline:(V,s)=>D9(V,s,84),halo:[108,108],ring:'<circle r="90"/>'};if(i==="exterior"){let V=58.29599999999999,s=.355*84,L=.132*84,l={...p0(0,0,V),mat:"glass",z:5.6,h:(p,c)=>-.5*Math.exp(-Math.pow((c-s)/.4,2)),occ:(p,c)=>1-.6*Math.exp(-Math.pow((c-s)/.32,2)),glare:(p,c)=>{let m=c>s,f=m?(p-.3*V)*.93+(c-.54*V)*.36:(p-.28*V)*.93+(c+V)*.36,u=1-.5*R8((c+V)/(1.9*V));return(m?.065:.13)*u*h2(-f/2.6)}},d={...p0(0,L,.283*84),mat:"gloss",z:7.4,h:(p,c,m)=>Y1(m,2.2,1.8)-1.3*h2((-m-2.5)/1)};return{...a,layers:[l,o,d,r],turn:k8(0,L,.238*84,!0),fx:""}}let H={...p0(0,0,.7*84),mat:"body",z:5.6,h:()=>0,occ:()=>.55},n={...p0(0,.668*84,1.5),mat:"gloss",z:5.9,h:(V,s,L)=>Y1(L,1.5,.8)};return{...a,layers:[H,n,o,r],turn:Pc(.638*84),fx:`<circle class="led-dot" cy="${(.668*84).toFixed(1)}" r="0.75"/>`}},schlage_encode_plus(C,i){let e=C==="camelot";if(i==="interior"){let p=e?$8(52,-100,-86,40.5,80,100,45):null,c=p?j0(p,0):(A,h)=>B9(A,h,52,100,2.4),m=e?j0(Xr([[0,17],[52.5,17],...z3(0,75,41,9.5,0,D3,12)]),0):j0(Kr(17,52.5,86,46,2),2),f={box:[-52,-100,52,100],sdf:c,mat:"body",z:10,brush:E3,h:(A,h,y)=>y>=0?-3*y:PV(y,m(A,h),Y1(y,1.2,1),5)},u=e?A=>21+11*(1-A*A/2704):()=>21;return{layers:[f,{box:[-52,-100,52,33],sdf:(A,h)=>GV(c(A,h),h-u(A),.5),mat:"cover",z:11.6,h:(A,h,y)=>Y1(y,1.5,1.3)+(e?3.4:1.2)*(1-A*A/2704)}],outline:c,turn:Fc(0,21),halo:[82,112],ring:e?zV($8(58,-106,-92,44,86,106,48.5)):'<rect x="-58" y="-106" width="116" height="212" rx="7"/>',fx:""}}let t=57,r=[-49.8,-31.5,-13.3,4.9],o=57;if(e){let L=$8(t,-96,-75.5,47.5,68.8,96,46),l=j0(L,0),d=j0(Tc(43.8,-73.4,-60.8,43.8,12.3,21),2),p=(u,x)=>Math.min(d(u,x)-2.4,d(u,x-5.6)-2),c={box:[-t,-96,t,96],sdf:l,mat:"body",z:8,brush:E3,h:(u,x,A)=>{if(A>=0)return-3*A;let h=Math.min(1,-A/(7.5+8.5*h2((x-52)/34))),y=6*(h+.28*h*(1-h)),_=p(u,x);if(_>=0)return y;let w=Math.max(0,d(u,x));return y-2*(1-w/(w-_))}},m={box:[-46,-76,46,24],sdf:d,mat:"screen",z:8.2,h:(u,x,A)=>Y1(A,.8,.4),occ:(u,x,A)=>1-.35*Math.exp(A/1.6)},f={...p0(0,o,12.2),mat:"trim",z:10.6,brush:B3(0,o),h:(u,x,A)=>Y1(A,2,1.7)-1.1*h2((-A-2.1)/.9)};return{layers:[c,m,f],outline:l,turn:k8(0,o,9.6),halo:[t+30,110],ring:zV($8(t+6,-102,-81.5,50.5,74.8,102,49)),fx:IV(29,r)}}let a=95,H=j0([[0,-85.5],[48,-85.5],[48,20.4],[42.5,77.5],[0,77.5]],1.5),n={...qr(0,0,t,a,2.6),mat:"body",z:8,brush:E3,h:(L,l,d)=>d>=0?-3*d:PV(d,H(L,l),Y1(d,1.2,1),6)},V={...qr(0,-29.6,45.5,50,2.7),mat:"screen",z:8.3,h:(L,l,d)=>Y1(d,.8,.4),occ:(L,l,d)=>1-.3*Math.exp(d/1.6)},s={...p0(0,o,12.5),mat:"gloss",z:9.6,h:(L,l,d)=>Y1(d,2,1.6)-1.1*h2((-d-2.2)/.9)};return{layers:[n,V,s],turn:k8(0,o,9.9),halo:[t+30,a+14],ring:`<rect x="${-t-6}" y="${-a-6}" width="${t*2+12}" height="${a*2+12}" rx="7.5"/>`,fx:IV(29,r)}},deadbolt(C,i){let e=C==="square",t=e?64:70,r=e?{...qr(0,0,t,t,13),mat:"body",z:9,brush:E3,h:(H,n,V)=>UV(V,5.5,4.4)+1.5*h2((-V-11)/2.4)}:{...p0(0,0,t),mat:"body",z:9,brush:B3(0,0),h:(H,n,V)=>Y1(V,8.5,6.5)+1.8*h2((-V-14)/2.6)+1.2*(1-(H*H+n*n)/(t*t))},o={halo:[t+32,t+32],ring:e?`<rect x="${-t-7}" y="${-t-7}" width="${t*2+14}" height="${t*2+14}" rx="20"/>`:`<circle r="${t+7}"/>`,fx:""};if(i==="exterior"){let H={...p0(0,0,30),mat:"trim",z:13,brush:B3(0,0),h:(n,V,s)=>Y1(s,8,5)-1.2*h2((-s-7.4)/1.6)};return{...o,layers:[r,H],turn:k8(0,0,19)}}let a={...p0(0,0,20),mat:"trim",z:11.2,brush:B3(0,0),h:(H,n,V)=>Y1(V,3.4,2.4)};return{...o,layers:[r,a],turn:Rc(0,0,22,11,9)}}},WV=new Map;function es(C,i,e){let t=N4(C),r=`${t}|${i}|${e}`,o=WV.get(r);return o||(o=(NV[t]||NV.deadbolt)(i,e),WV.set(r,o)),o}var E4=new Map;function ts(C,i){let e=E4.get(C);return e?E4.delete(C):e=i(),E4.set(C,e),E4.size>16&&E4.delete(E4.keys().next().value),e}var E9=[],z8=0;function I8(C){E9.includes(C)||E9.push(C),z8||(z8=requestAnimationFrame(rs))}function rs(){z8=0;let C=performance.now();for(;E9.length&&performance.now()-C<8;)E9.shift().renderArt();E9.length&&(z8=requestAnimationFrame(rs))}var D4=Math.PI/180,is={unlocked:0,locked:90*D4,locking:62*D4,unlocking:28*D4,jammed:44*D4,open:-22*D4,opening:-22*D4,unknown:0};function Cs(C,i){let e=t=>`${(t/t5*100).toFixed(1)}%`;return`<div class="art" style="--dlc-halo:${e(C.halo[0])} ${e(C.halo[1])}">
      <div class="halo"></div>
      <div class="shake">
        <canvas class="lock"></canvas>
        <svg class="fx" viewBox="${-O1} ${-O1} ${t5} ${t5}" aria-hidden="true" focusable="false">
          ${C.fx}
          ${i?`<g class="ring">${C.ring}</g>`:""}
          <g class="burst">${C.ring}</g>
        </svg>
      </div>
    </div>`}var os={lock:"locked",unlock:"unlocked",open:"open"},Bc={lock:"locking",unlock:"unlocking",open:"opening"};function Jr(C,i){return(e,t,r,o)=>{let a=String(o.entity_id??"");return t==="lock"&&a===C&&os[r]?(i.transitional&&setTimeout(()=>e.set(a,Bc[r]),250),setTimeout(()=>{let H=i.by?.(r);e.set(a,os[r],H===void 0?void 0:{changed_by:H})},i.delay),!0):t==="switch"?(e.set(a,r==="turn_on"?"on":r==="turn_off"||e.get(a)?.state==="on"?"off":"on"),!0):t==="select"&&r==="select_option"?(e.set(a,String(o.option??"")),!0):!1}}function Ec(){let C="demo_level_lock",i="lock.front_door";return{platform:"matter",device:i1(C,"Level Home Inc.","Level Lock Pro","Front Door",{sw_version:"1.6.0",area_id:"entry"}),entities:[{entity_id:i,state:"locked",attributes:{friendly_name:"Front Door",supported_features:0}},{entity_id:"sensor.front_door_battery",state:"86",attributes:{friendly_name:"Front Door Battery",device_class:"battery",unit_of_measurement:"%",state_class:"measurement"},reg:{entity_category:"diagnostic"}},{entity_id:"sensor.front_door_battery_voltage",state:"3.06",attributes:{friendly_name:"Front Door Battery voltage",device_class:"voltage",unit_of_measurement:"V",state_class:"measurement"},reg:{entity_category:"diagnostic",translation_key:"battery_voltage"}}],service:Jr(i,{transitional:!0,delay:1600})}}function Dc(){let C="demo_schlage_lock",i="lock.back_door",e="back_door";return{platform:"schlage",device:i1(C,"Schlage","BE499WB","Back Door",{sw_version:"10.00.00264744",area_id:"kitchen"}),entities:[{entity_id:i,state:"unlocked",attributes:{friendly_name:"Back Door",supported_features:0,changed_by:"keypad - Guest"}},{entity_id:`sensor.${e}_battery`,state:"34",attributes:{friendly_name:"Back Door Battery",device_class:"battery",unit_of_measurement:"%",state_class:"measurement"},reg:{entity_category:"diagnostic"}},{entity_id:`binary_sensor.${e}_keypad_disabled`,state:"off",attributes:{friendly_name:"Back Door Keypad disabled",device_class:"problem"},reg:{entity_category:"diagnostic",translation_key:"keypad_disabled"}},{entity_id:`switch.${e}_beeper`,state:"on",attributes:{friendly_name:"Back Door Keypress Beep",device_class:"switch"},reg:{entity_category:"config",translation_key:"beeper"}},{entity_id:`switch.${e}_1_touch_locking`,state:"on",attributes:{friendly_name:"Back Door 1-Touch Locking",device_class:"switch"},reg:{entity_category:"config",translation_key:"lock_and_leave"}},{entity_id:`select.${e}_auto_lock_time`,state:"0",attributes:{friendly_name:"Back Door Auto-lock time",options:["0","15","30","60","120","240","300"]},reg:{entity_category:"config",translation_key:"auto_lock_time"}}],service:Jr(i,{transitional:!1,delay:2600,by:()=>"mobile device - Guest"})}}function zc(){let C="demo_zwave_deadbolt",i="lock.side_door";return{platform:"zwave_js",device:i1(C,"Yale","Assure Lock SL, Touchscreen Deadbolt","Side Door",{model_id:"YRD256",sw_version:"1.2",area_id:"mudroom"}),entities:[{entity_id:i,state:"locked",attributes:{friendly_name:"Side Door",supported_features:0}},{entity_id:"sensor.side_door_battery_level",state:"58",attributes:{friendly_name:"Side Door Battery level",device_class:"battery",unit_of_measurement:"%",state_class:"measurement"},reg:{entity_category:"diagnostic"}}],service:Jr(i,{transitional:!1,delay:1200})}}function as(C){return C==="schlage"?Dc():C==="deadbolt"?zc():Ec()}function Hs(C){return C.entities.find(i=>i.entity_id.startsWith("lock."))?.entity_id??"lock.front_door"}var Ic="door-lock-card-editor",ns={locked:{pose:"locked",tone:"locked",label:"Locked"},unlocked:{pose:"unlocked",tone:"unlocked",label:"Unlocked"},locking:{pose:"locking",tone:"pending",label:"Locking\u2026",pending:!0},unlocking:{pose:"unlocking",tone:"pending",label:"Unlocking\u2026",pending:!0},opening:{pose:"opening",tone:"pending",label:"Opening\u2026",pending:!0},open:{pose:"open",tone:"unlocked",label:"Open"},jammed:{pose:"jammed",tone:"jammed",label:"Jammed"},unavailable:{pose:"unknown",tone:"unavailable",label:"Unavailable"},unknown:{pose:"unknown",tone:"unavailable",label:"Unknown"}},Vs={locked:["locked"],unlocked:["unlocked"],locking:["locking","locked"],unlocking:["unlocking","unlocked"],opening:["opening","open","unlocking","unlocked"],open:["open","unlocked"],jammed:["jammed","unlocked","locked"],unavailable:["unavailable","unknown","locked","unlocked"],unknown:["unknown","unavailable","locked","unlocked"]},ei=["locked","unlocked","locking","unlocking","jammed","open","opening","unavailable"],G8={vertical:190,horizontal:150,compact:60},Nc=1,I5={layout:"vertical",show_name:!0,show_status:!0,show_battery:!0,show_last_changed:!0,last_changed_format:"relative",show_changed_by:!0,show_buttons:!1,show_indicator:!0,confirm:"none",animation_duration:700,battery_low_threshold:20,image_transition:"fade",image_fit:"contain"},G4=C=>Array.isArray(C)&&C.length>=3?`rgb(${C.slice(0,3).map(Number).join(", ")})`:typeof C=="string"&&C.trim()?C.trim():null,W4=(C,i,e)=>{C.dispatchEvent(new CustomEvent(i,{detail:e,bubbles:!0,composed:!0}))},Wc=C=>/\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(C||""),Gc=(C,i,e)=>{try{return C?.localize?.(i)||e}catch{return e}},h5={locked:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 10.5V8a4.5 4.5 0 0 1 9 0v2.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="currentColor"/></svg>',unlocked:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 10.5V8a4.5 4.5 0 0 1 8.7-1.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="currentColor"/></svg>',open:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V4.5A1.5 1.5 0 0 1 6.5 3H15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M9 4.2 17.6 2.6A1 1 0 0 1 18.8 3.6V20.4a1 1 0 0 1-1.2 1L9 19.8Z" fill="currentColor"/><path d="M3 21h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',clock:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',alert:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2.5 20h19Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 9.5v5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="17.3" r="1.1" fill="currentColor"/></svg>',battery:'<svg class="batt-icon" viewBox="0 0 26 12" aria-hidden="true"><rect x="0.8" y="0.8" width="21.4" height="10.4" rx="2.6" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="23.2" y="3.6" width="2.2" height="4.8" rx="1" fill="currentColor"/><rect class="batt-fill" x="2.9" y="2.9" width="17.2" height="6.2" rx="1.2" fill="currentColor"/></svg>'},ss=typeof window<"u"&&window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)"):{matches:!1};function N8(C,i){try{let e=i?C?.entities?.[i]:void 0,t=e?.device_id?C?.devices?.[e.device_id]:void 0,r=[t?.manufacturer,t?.model,t?.name,e?.platform].filter(Boolean).join(" ").toLowerCase();if(/\blevel\b/.test(r))return/\+|\bplus\b/.test(r)&&!/\bpro\b/.test(r)?"level_lock_plus":"level_lock_pro";if(/schlage|allegion|encode/.test(r))return"schlage_encode_plus"}catch{}return"deadbolt"}function ti(C,i){if(!(!C?.entities||!i)){for(let e of Object.values(C.entities))if(e.device_id===i&&e.entity_id.startsWith("lock.")&&C.states[e.entity_id])return e.entity_id}}var Uc=C=>{let i=N3(C);return i==="schlage_encode_plus"?"schlage":i==="deadbolt"?"deadbolt":"level"},Ls=`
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
  `,W8=class extends HTMLElement{constructor(){super();this._entity="";this._demoLock="";this._pending=null;this._armed=null;this._error=null;this._displayState=null;this._sig=null;this._buildKey=null;this._quiet=!1;this._held=!1;this._batCache=null;this._imgLayer=null;this._imgSrc=null;this._turn={angle:0,vel:0,target:0,pending:!1,still:!1,wobble:0,cheer:0,rate:8,last:0};this._torch={x:0,y:0,k:0,goalX:0,goalY:0,goal:0};this._sweep=0;this._model=null;this._base=null;this._baseKey=null;this._ctx=null;this._lit=!1;this._raf=0;this._onResize=()=>{this._el?.canvas&&I8(this)};this._frame=e=>{if(this._raf=0,!this._el||!this._model)return;let t=this._turn,r=this._torch,o=t.last?Math.min(.05,(e-t.last)/1e3):.016;t.last=e;let a=!1,H=t.rate,n=Math.ceil(o/.004),V=o/n;for(let d=0;d<n;d++)t.vel+=(-H*H*(t.angle-t.target)-2*.74*H*t.vel)*V,t.angle+=t.vel*V;let s=Math.abs(t.angle-t.target);if(s<.002&&Math.abs(t.vel)<.03?(t.angle=t.target,t.vel=0):a=!0,t.cheer&&s<.07){let d=t.cheer;t.cheer=0,this._arrive(d)}let L=ss.matches||t.still;t.wobble=t.pending&&!L?Math.min(1,t.wobble+o*2.5):Math.max(0,t.wobble-o*5),t.wobble>0&&(a=!0);let l=t.angle+Math.sin(e/150)*.055*t.wobble;if(this._sweep){let d=(e-this._sweep)/650;d>=1||r.goal>0?(this._sweep=0,r.goal||(r.k=0)):d>=0&&(r.x=-100+200*d,r.y=-55+50*d,r.k=Math.sin(Math.PI*d)*.8),a=!0}else{let d=1-Math.exp(-o*14);r.x+=(r.goalX-r.x)*d,r.y+=(r.goalY-r.y)*d,r.k+=(r.goal-r.k)*(1-Math.exp(-o*9)),Math.abs(r.goal-r.k)<.004?r.k=r.goal:a=!0,r.k>0&&Math.abs(r.goalX-r.x)+Math.abs(r.goalY-r.y)>.3&&(a=!0)}this._paint(l),a&&(this._raf=requestAnimationFrame(this._frame))};this.attachShadow({mode:"open"})}static getConfigElement(){return document.createElement(Ic)}static getStubConfig(e){let t=Object.keys(e?.states??{}).filter(r=>r.startsWith("lock."));return t.length?{entity:t[0],lock_type:N8(e,t[0])}:{demo:!0}}setConfig(e){if(!e||typeof e!="object")throw new Error("Invalid configuration");if(!e.entity&&!e.device&&!e.demo)throw new Error("Please set a lock entity, e.g. entity: lock.front_door");if(e.entity&&String(e.entity).split(".")[0]!=="lock")throw new Error(`"${e.entity}" is not a lock entity (expected lock.*)`);if(e.lock_type&&!N3(e.lock_type))throw new Error(`Unknown lock_type "${e.lock_type}". Use one of: ${Object.keys(z5).join(", ")}`);let t=this._config;t&&(t.entity!==e.entity||t.device!==e.device||!!t.demo!=!!e.demo)&&(this._pending=null,this._displayState=null),this._config={...e},this._buildKey=null,this._sig=null,this._batCache=null,this._setupDemo(),this._render()}set hass(e){this._liveHass=e,!this._demo&&(this._hass=e,this._render())}get hass(){return this._liveHass}connectedCallback(){this._timer=setInterval(()=>this._updateChanged(),3e4),window.addEventListener("resize",this._onResize),this._demo&&!this._demoUnsub&&this._subscribeDemo(),this._sig=null,this._render(),this._watchArt(),this._model&&this._wake()}disconnectedCallback(){clearInterval(this._timer),clearTimeout(this._pendingTimer),clearTimeout(this._armTimer),clearTimeout(this._errorTimer),clearTimeout(this._holdTimer),clearTimeout(this._dblTimer),window.removeEventListener("resize",this._onResize),this._resizeObserver?.disconnect(),cancelAnimationFrame(this._raf),this._raf=0,this._demoUnsub?.(),this._demoUnsub=void 0}getCardSize(){let e=this._config?this._resolve():null;return e?e.layout==="compact"?e.showButtons?2:1:e.layout==="horizontal"?Math.max(3,Math.ceil(e.artSize/50)):2+Math.ceil(e.artSize/50)+(e.showButtons?1:0):5}getGridOptions(){let e=this._config?.layout||I5.layout;return e==="compact"?{columns:6,min_columns:4,rows:"auto"}:e==="horizontal"?{columns:12,min_columns:6,rows:"auto"}:{columns:6,min_columns:4,rows:"auto"}}_setupDemo(){let e=!!this._config?.demo,t=Uc(this._config?.lock_type);if(e&&this._demo&&this._demoKind===t)return;if(this._demoUnsub?.(),this._demoUnsub=void 0,this._demo=void 0,!e){this._hass=this._liveHass;return}let r=as(t);this._demo=new J3().add(r),this._demoKind=t,this._demoLock=Hs(r),this._hass=this._demo.snapshot(),this.isConnected&&this._subscribeDemo()}_subscribeDemo(){let e=this._demo;e&&(this._demoUnsub=e.subscribe(t=>{this._demo===e&&(this._hass=t,this._render())}))}_entityId(){let e=this._config;return e?this._demo?this._demoLock:e.entity?e.entity:ti(this._hass,e.device)??"":""}_resolve(){let e=this._config,t=c=>e[c]!==void 0&&e[c]!==null&&e[c]!==""?e[c]:I5[c],r=N3(e.lock_type)||N8(this._hass,this._entity||this._entityId()),o=z5[r],a=e.lock_style&&o.styles[e.lock_style]?e.lock_style:Object.keys(o.styles)[0],H=e.view==="exterior"||e.view==="interior"?e.view:o.view,n=e.layout==="vertical"||e.layout==="horizontal"||e.layout==="compact"?e.layout:I5.layout,V=G4(e.color),s=e.finish||(V?"custom":o.finish);s!=="custom"&&!I3[s]&&(s=o.finish);let L=e.images&&typeof e.images=="object"?e.images:{},l=ei.some(c=>typeof L[c]=="string"&&L[c].trim()),d=Number(e.art_size)>0?Number(e.art_size):G8[n],p=e.animations===!1;return{type:r,style:a,view:H,layout:n,finish:s,customColor:V,images:L,hasImages:l,artSize:d,showIndicator:!!t("show_indicator"),showName:!!t("show_name"),showStatus:!!t("show_status"),showBattery:!!t("show_battery"),showChanged:!!t("show_last_changed"),showChangedBy:!!t("show_changed_by"),showButtons:!!t("show_buttons"),changedFormat:e.last_changed_format==="absolute"||e.last_changed_format==="both"?e.last_changed_format:"relative",confirm:e.confirm===!0?"unlock":["none","unlock","lock","both"].includes(e.confirm)?e.confirm:I5.confirm,duration:p?0:Math.max(0,Number(t("animation_duration"))||0),lowBattery:Number(t("battery_low_threshold"))||20,transition:["fade","slide","zoom","flip","none"].includes(e.image_transition)?e.image_transition:I5.image_transition,imageFit:["contain","cover","fill","scale-down"].includes(e.image_fit)?e.image_fit:I5.image_fit,still:p}}_finish(e){if(e.finish==="custom"&&e.customColor){let r=this._resolveColor(e.customColor);if(r)return{key:`rgb${r.join(",")}`,spec:jV(r)}}let t=I3[e.finish]?e.finish:z5[e.type].finish;return{key:t,spec:I3[t]}}_resolveColor(e){try{let t=document.createElement("span");if(t.style.color=e,!t.style.color)return null;this.shadowRoot.appendChild(t);let r=getComputedStyle(t).color||e;t.remove();let o=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});return o?(o.fillStyle="#000",o.fillStyle=r,o.fillRect(0,0,1,1),[...o.getImageData(0,0,1,1).data.slice(0,3)]):null}catch{return null}}_render(){if(!this._config||!this._hass)return;let e=this._entityId();e!==this._entity&&(this._entity=e,this._batCache=null,this._sig=null);let t=e?this._hass.states[e]:void 0;if(!t){this._renderWarning(e?`Entity not available: ${e}`:"No lock found on this device. Set entity: lock.\u2026 instead.");return}let r=this._resolve(),o=JSON.stringify([r,this._config.name]);o!==this._buildKey&&(this._build(r),this._buildKey=o,this._r=r),this._update(t)}_renderWarning(e){this._buildKey=null,this._sig=null,this._el=void 0,this._model=null;let t=this.shadowRoot;t.innerHTML=`<style>${Ls}</style><ha-card><div class="warning">${h5.alert}<span></span></div></ha-card>`,t.querySelector(".warning span").textContent=e}_build(e){let t=this.shadowRoot;this._model=e.hasImages?null:es(e.type,e.style,e.view);let r=this._model?Cs(this._model,e.showIndicator):`<div class="images t-${e.transition}"></div>`;t.innerHTML=`<style>${Ls}</style>
        <ha-card class="layout-${e.layout}${e.showButtons?" has-actions":""}${e.still?" still":""} no-anim">
          <div class="header"${e.showName?"":" hidden"}>
            <div class="name"${e.showName?"":" hidden"}></div>
            <button class="battery" type="button" hidden>${h5.battery}<span class="batt-text"></span></button>
          </div>
          <div class="stage${e.hasImages?" has-images":""}" role="button" tabindex="0">${r}<div class="hint"></div></div>
          <div class="info">
            <div class="status"${e.showStatus?"":" hidden"}><span class="status-icon"></span><span class="status-text"></span></div>
            <div class="changed" hidden>${h5.clock}<span class="changed-text"></span></div>
            <div class="error" hidden>${h5.alert}<span class="error-text"></span></div>
          </div>
          <div class="actions"${e.showButtons?"":" hidden"}>
            <button class="btn" type="button" data-service="lock">${h5.locked}<span></span></button>
            <button class="btn" type="button" data-service="unlock">${h5.unlocked}<span></span></button>
            <button class="btn" type="button" data-service="open" hidden>${h5.open}<span></span></button>
          </div>
        </ha-card>`;let o=V=>t.querySelector(V);this._el={card:o("ha-card"),header:o(".header"),name:o(".name"),battery:o(".battery"),battText:o(".batt-text"),battFill:o(".batt-fill"),stage:o(".stage"),images:o(".images"),art:o(".art"),shake:o(".shake"),canvas:o(".lock"),hint:o(".hint"),status:o(".status"),statusIcon:o(".status-icon"),statusText:o(".status-text"),changed:o(".changed"),changedText:o(".changed-text"),error:o(".error"),errorText:o(".error-text"),keys:o(".keys"),burst:o(".burst"),buttons:[...t.querySelectorAll(".btn")]},this._imgLayer=null,this._imgSrc=null,this._displayState=null,this._sig=null,this._base=null,this._baseKey=null,this._ctx=null,this._torch.k=this._torch.goal=0,this._sweep=0,this._turn.cheer=0;let a=this.style,H=this._config;H.animation_duration!==void 0&&H.animation_duration!==""||e.still?a.setProperty("--dlc-duration",`${e.duration}ms`):a.removeProperty("--dlc-duration"),a.setProperty("--dlc-art-size",`${e.artSize}px`),a.setProperty("--dlc-image-fit",e.imageFit);let n={locked_color:"--dlc-locked",unlocked_color:"--dlc-unlocked",jammed_color:"--dlc-jammed",pending_color:"--dlc-pending",unavailable_color:"--dlc-unavailable"};for(let[V,s]of Object.entries(n)){let L=G4(H[V]);L?a.setProperty(s,L):a.removeProperty(s)}this._bindEvents(),this._watchArt(),requestAnimationFrame(()=>requestAnimationFrame(()=>this._el?.card.classList.remove("no-anim")))}_watchArt(){this._resizeObserver?.disconnect();let e=this._el?.art;!e||!this.isConnected||(window.ResizeObserver&&(this._resizeObserver=new ResizeObserver(()=>I8(this)),this._resizeObserver.observe(e)),I8(this))}renderArt(){let e=this._el,t=this._r;if(!e||!e.canvas||!e.art||!t||!this._model||!this.isConnected)return;let r=e.art.clientHeight;if(!r)return;let o=Math.max(48,Math.min(640,Math.round(r*Math.min(window.devicePixelRatio||1,2.5)))),a=this._finish(t),H=[N4(t.type),t.style,t.view,a.key,o].join("|");if(H===this._baseKey)return;this._baseKey=H;let n=qV(a.spec),V=this._model;this._mats=n,this._base=ts(H,()=>XV(V,n,o)),e.canvas.width=e.canvas.height=o,this._ctx=e.canvas.getContext("2d"),this._ctx&&(this._img=this._ctx.createImageData(o,o),this._lit=!0,this._paint(),e.canvas.classList.add("ready"))}_paint(e){let t=this._base;if(!t||!this._ctx||!this._img||!this._model||!this._mats)return;e===void 0&&(e=this._turn.angle);let r=this._img.data,o=this._torch.k>.004?this._torch:null;if(o||this._lit){o?JV(r,t,this._mats,o):r.set(t.rgba),Yr(r,r,t,this._model,this._mats,e,o),this._ctx.putImageData(this._img,0,0),this._lit=!!o;return}let[a,H,n,V]=Yr(r,t.rgba,t,this._model,this._mats,e,null);this._ctx.putImageData(this._img,0,0,a,H,n,V)}_setPose(e,t,r){if(!this._model){r&&this._celebrate();return}let o=this._turn;o.target=is[e]||0,o.pending=t,o.cheer=r||0;let a=this._duration();o.still=a<=0,o.rate=4/(.74*Math.max(.12,a/1e3)),(o.still||this._el.card.classList.contains("no-anim"))&&(o.angle=o.target,o.vel=0,o.cheer=0,r&&this._arrive(r),this._paint()),this._wake()}_duration(){if(this._r?.still)return 0;let e=getComputedStyle(this).getPropertyValue("--dlc-duration").trim(),t=parseFloat(e);return Number.isNaN(t)?this._r?.duration??I5.animation_duration:/ms$/.test(e)?t:t*1e3}_wake(){!this._raf&&this.isConnected&&(this._turn.last=0,this._raf=requestAnimationFrame(this._frame))}_arrive(e){this._celebrate();let t=this._el;if(ss.matches||this._turn.still||t.card.classList.contains("no-anim")||e!==2||!t.shake)return;let o=t.shake;o.classList.remove("thunk"),o.getBoundingClientRect(),o.classList.add("thunk"),this._torch.goal||(this._sweep=performance.now())}_aim(e){let t=this._el?.canvas;if(!t)return;let r=this._torch;if(!e)r.goal=0;else{let o=t.getBoundingClientRect();if(!o.width)return;r.goalX=(e.clientX-o.left)/o.width*t5-O1,r.goalY=(e.clientY-o.top)/o.height*t5-O1,!r.goal&&r.k<.01&&(r.x=r.goalX,r.y=r.goalY),r.goal=1}this._wake()}_bindEvents(){let{stage:e,battery:t,buttons:r}=this._el,o=()=>{let H=this._actionConfig("double_tap");return!!H.action&&H.action!=="none"};e.addEventListener("click",H=>{if(H.stopPropagation(),this._held){this._held=!1;return}if(o()){this._dblTimer?(clearTimeout(this._dblTimer),this._dblTimer=void 0,this._runAction("double_tap")):this._dblTimer=setTimeout(()=>{this._dblTimer=void 0,this._runAction("tap")},250);return}this._runAction("tap")}),e.addEventListener("keydown",H=>{(H.key==="Enter"||H.key===" ")&&(H.preventDefault(),this._runAction("tap"))});let a=()=>clearTimeout(this._holdTimer);e.addEventListener("pointerdown",H=>{H.button!==void 0&&H.button!==0||(this._held=!1,a(),this._holdTimer=setTimeout(()=>{this._held=!0,this._runAction("hold")},500),e.classList.add("pressed"),this._aim(H))}),e.addEventListener("pointermove",H=>{(H.pointerType!=="touch"||e.classList.contains("pressed"))&&this._aim(H)});for(let H of["pointerup","pointerleave","pointercancel"])e.addEventListener(H,n=>{a(),e.classList.remove("pressed"),(H!=="pointerup"||n.pointerType!=="mouse")&&this._aim(null)});e.addEventListener("contextmenu",H=>H.preventDefault()),t.addEventListener("click",H=>{if(H.stopPropagation(),this._demo)return;let n=this._batteryEntityId();W4(this,"hass-more-info",{entityId:n||this._entity})});for(let H of r)H.addEventListener("click",n=>{n.stopPropagation(),this._request(H.dataset.service??"","button")})}_update(e){let t=this._r,r=this._el;if(!r)return;let o=this._hass;this._pending&&(e.state!==this._pending.from||e.last_changed!==this._pending.changed)&&this._clearPending();let a=this._pending?this._pending.state:e.state,H=ns[a]||ns.unknown,n=t.showBattery?this._batteryInfo(e):null,V=((e.attributes.supported_features||0)&Nc)!==0,s=JSON.stringify([a,e.last_changed,e.attributes.friendly_name,e.attributes.changed_by,n,this._armed?.service,this._error,V,o.locale?.language]);if(s===this._sig)return;this._sig=s;let L=r.card;for(let y of[...L.classList])(y.startsWith("pose-")||y.startsWith("tone-"))&&L.classList.remove(y);L.classList.add(`pose-${H.pose}`,`tone-${H.tone}`),L.classList.toggle("pending",!!H.pending),H.pending&&r.keys&&r.keys.classList.remove("flash");let l=this._displayState;if(this._displayState=a,l!==a){let y=!!l&&!H.pending&&!this._quiet,_=H.tone==="locked"||H.tone==="unlocked";this._quiet=!1,this._setPose(H.pose,!!H.pending,y?_?2:1:0)}t.hasImages&&this._setImage(a,!!H.pending);let d=this._config.name||e.attributes.friendly_name||this._entity;r.name.textContent=d,this._renderBattery(n);let p=this._stateLabel(e,a,H);r.statusText.textContent=p,r.statusIcon.innerHTML=H.pose==="locked"||H.pose==="locking"?h5.locked:H.pose==="jammed"||H.pose==="unknown"?h5.alert:H.pose==="open"||H.pose==="opening"?h5.open:h5.unlocked,this._updateChanged(e),r.error.hidden=!this._error,r.errorText.textContent=this._error||"";let c=this._armed&&this._armed.source==="stage";r.stage.classList.toggle("armed-stage",!!c),c&&(r.hint.textContent=this._confirmText(this._armed.service),r.hint.classList.toggle("lock",this._armed.service==="lock"));let m=a==="locked"||a==="locking",f=a==="unlocked"||a==="unlocking",u=a==="open"||a==="opening",x=e.state==="unavailable";for(let y of r.buttons){let _=y.dataset.service??"";_==="open"&&(y.hidden=!V);let w=this._armed&&this._armed.source==="button"&&this._armed.service===_;y.classList.toggle("armed",!!w),y.classList.toggle("active",_==="lock"?m:_==="unlock"?f:u),y.disabled=x,y.querySelector("span").textContent=w?this._confirmText(_,!0):this._serviceLabel(_)}let A=this._actionConfig("tap");r.stage.classList.toggle("no-tap",!A||A.action==="none");let h=this._toggleService(e.state);r.stage.setAttribute("aria-label",`${d}: ${p}.`+(A&&A.action==="toggle"&&h?` Activate to ${this._serviceLabel(h).toLowerCase()}.`:""))}_celebrate(){let e=this._el;if(!e||e.card.classList.contains("no-anim")||this._r?.still)return;let t=(r,o)=>{r&&(r.classList.remove(o),r.getBoundingClientRect(),r.classList.add(o))};t(e.burst,"go"),t(e.keys,"flash")}_stateLabel(e,t,r){let o=this._hass;try{if(o?.formatEntityState){let a=t===e.state?o.formatEntityState(e):o.formatEntityState(e,t);if(a&&a!==t)return a}}catch{}return r.label}_serviceLabel(e){let t={lock:"Lock",unlock:"Unlock",open:"Open"}[e]||e;return Gc(this._hass,`ui.card.lock.${e}`,t)}_confirmText(e,t){let r=this._serviceLabel(e).toLowerCase();return t?`Confirm ${r}?`:`Tap again to ${r}`}_updateChanged(e){let t=this._el,r=this._r;if(!t||!r||!this._hass)return;if(e=e||this._hass.states[this._entity],!e||!r.showChanged){t.changed.hidden=!0;return}let o=new Date(e.last_changed);if(Number.isNaN(o.getTime())){t.changed.hidden=!0;return}let a=[];r.changedFormat!=="absolute"&&a.push(this._relative(o)),r.changedFormat!=="relative"&&a.push(this._absolute(o));let H=r.showChangedBy?String(e.attributes.changed_by??"").trim():"",n=a.join(" \xB7 ");H&&!/^(unknown|unavailable|none|null|undefined|n\/a)$/i.test(H)&&(n+=` \xB7 ${H}`),t.changed.hidden=!1,t.changedText.textContent=n,t.changed.title=this._absolute(o,!0)}_lang(){let e=this._hass;return e?.locale?.language||e?.language||navigator.language||"en"}_relative(e){let t=this._lang(),r=(e.getTime()-Date.now())/1e3,o=Math.abs(r),a;try{a=new Intl.RelativeTimeFormat(t,{numeric:"auto"})}catch{a=new Intl.RelativeTimeFormat("en",{numeric:"auto"})}if(o<45)return t.startsWith("en")?"Just now":a.format(0,"second");let H=[[60,"second",1],[3600,"minute",60],[86400,"hour",3600],[604800,"day",86400],[2629800,"week",604800],[31557600,"month",2629800],[1/0,"year",31557600]];for(let[n,V,s]of H)if(o<n){let L=a.format(Math.round(r/s),V);return L.charAt(0).toLocaleUpperCase(t)+L.slice(1)}return""}_absolute(e,t){let r=this._hass,o=r?.locale,a={};o?.time_format==="12"&&(a.hour12=!0),o?.time_format==="24"&&(a.hour12=!1),o?.time_zone==="server"&&r?.config?.time_zone&&(a.timeZone=r.config.time_zone);let H=new Date().toDateString()===e.toDateString(),n=t?{dateStyle:"full",timeStyle:"medium"}:H?{hour:"numeric",minute:"2-digit"}:{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"};try{return new Intl.DateTimeFormat(this._lang(),{...n,...a}).format(e)}catch{return e.toLocaleString()}}_batteryEntityId(){let e=this._config,t=this._hass;if(e.battery_entity)return e.battery_entity;if(!t)return null;let r=this._entity;if(!this._batCache||this._batCache.entities!==t.entities){let a=null,H=t.entities?.[r];if(H?.device_id){let n=Object.values(t.entities).filter(L=>L.device_id===H.device_id&&L.entity_id!==r).map(L=>t.states[L.entity_id]).filter(Boolean),V=L=>n.find(l=>l.entity_id.startsWith(L+".")&&l.attributes.device_class==="battery"),s=V("sensor")||V("binary_sensor");a=s?s.entity_id:null}this._batCache={entities:t.entities,id:a}}if(this._batCache.id)return this._batCache.id;let o=r.split(".")[1];return[`sensor.${o}_battery`,`sensor.${o}_battery_level`].find(a=>t.states[a])||null}_batteryInfo(e){let t=this._hass,r=this._batteryEntityId();if(r){let H=t.states[r];if(!H||H.state==="unavailable"||H.state==="unknown")return null;if(r.startsWith("binary_sensor."))return{low:H.state==="on",binary:!0};let n=parseFloat(H.state);return Number.isNaN(n)?null:{level:n}}let o=e.attributes.battery_level??e.attributes.battery,a=parseFloat(o);return Number.isNaN(a)?null:{level:a}}_renderBattery(e){let{battery:t,battText:r,battFill:o,header:a}=this._el,H=this._r;if(a.hidden=!H.showName&&!e,!e){t.hidden=!0;return}t.hidden=!1;let n=H.lowBattery,V;e.binary?(V=e.low?12:100,r.textContent=e.low?"Low":"OK"):(V=Math.max(0,Math.min(100,e.level??0)),r.textContent=`${Math.round(V)}%`);let s=e.binary?e.low:V<=n,L=!e.binary&&!s&&V<=n*2;t.classList.toggle("low",!!s),t.classList.toggle("warn",!!L),o&&o.setAttribute("width",String(Math.max(1.2,17.2*V/100))),t.title=`Battery: ${r.textContent}`,t.setAttribute("aria-label",t.title)}_imageFor(e){let t=this._r.images;for(let r of Vs[e]||Vs.unknown){let o=t[r];if(typeof o=="string"&&o.trim())return{src:o.trim(),exact:r===e}}return null}_setImage(e,t){let r=this._el?.images;if(!r)return;let o=this._imageFor(e);if(r.classList.toggle("pulse",!!(t&&o&&!o.exact)),!o||o.src===this._imgSrc){this._imgLayer instanceof HTMLVideoElement&&(this._imgLayer.loop=t);return}let a=Wc(o.src),H;if(a){let s=document.createElement("video");Object.assign(s,{muted:!0,autoplay:!0,playsInline:!0,loop:t}),s.setAttribute("muted",""),s.setAttribute("playsinline",""),H=s}else{let s=document.createElement("img");s.alt="",s.decoding="async",H=s}H.className="layer",H.src=o.src;let n=this._imgLayer;this._imgLayer=H,this._imgSrc=o.src;let V=!!n&&this._r.transition!=="none"&&!this._el.card.classList.contains("no-anim");if(V&&H.classList.add("enter"),r.appendChild(H),H instanceof HTMLVideoElement&&H.play?.()?.catch(()=>{}),!!n){if(!V){n.remove();return}requestAnimationFrame(()=>requestAnimationFrame(()=>{H.classList.remove("enter"),n.classList.add("leave")})),setTimeout(()=>n.remove(),this._r.duration+100)}}_actionConfig(e){let r=this._config[`${e}_action`];return r&&typeof r=="object"?r:typeof r=="string"?{action:r}:{action:e==="tap"?"toggle":e==="hold"?"more-info":"none"}}_toggleService(e){return e==="locked"||e==="jammed"||e==="locking"?"unlock":e==="unlocked"||e==="open"||e==="unknown"||e==="unlocking"?"lock":null}_runAction(e){let t=this._actionConfig(e),r=this._hass;if(!t||!r)return;let o=t.entity||this._entity,a=()=>{if(!t.confirmation)return!0;let H=typeof t.confirmation=="object"&&t.confirmation.text||"Are you sure?";return window.confirm(H)};switch(t.action){case"toggle":{if(this._pending)return;let H=r.states[this._entity],n=H&&this._toggleService(H.state);n&&this._request(n,"stage");return}case"lock":case"unlock":case"open":this._request(t.action,"stage");return;case"more-info":this._demo||W4(this,"hass-more-info",{entityId:o});return;case"navigate":if(!t.navigation_path||!a())return;t.navigation_replace?history.replaceState(null,"",t.navigation_path):history.pushState(null,"",t.navigation_path),W4(window,"location-changed",{replace:!!t.navigation_replace});return;case"url":t.url_path&&a()&&window.open(t.url_path,"_blank","noopener");return;case"perform-action":case"call-service":{let H=t.perform_action||t.service;if(!H||!a())return;let[n,V]=H.split(".",2);r.callService(n,V,t.data||t.service_data||{},t.target);return}case"none":return;default:W4(this,"hass-action",{config:{entity:o,[`${e}_action`]:t},action:e})}}_needsConfirm(e){let t=this._r.confirm;return t==="both"?!0:t==="unlock"?e==="unlock"||e==="open":t==="lock"?e==="lock":!1}_request(e,t){if(this._needsConfirm(e)&&!(this._armed&&this._armed.service===e&&this._armed.source===t)){this._armed={service:e,source:t},clearTimeout(this._armTimer),this._armTimer=setTimeout(()=>{this._armed=null,this._sig=null,this._render()},4e3),this._sig=null,this._render();return}clearTimeout(this._armTimer),this._armed=null,this._callLock(e)}_callLock(e){let t=this._hass,r=this._entity,o=t?.states[r];if(!t||!o)return;let a={lock:"locked",unlock:"unlocked",open:"open"}[e];o.state!==a&&(this._pending={state:{lock:"locking",unlock:"unlocking",open:"opening"}[e],from:o.state,changed:o.last_changed},clearTimeout(this._pendingTimer),this._pendingTimer=setTimeout(()=>{this._clearPending(),this._quiet=!0,this._sig=null,this._render()},e==="open"?1e4:3e4)),this._setError(null),this._sig=null,this._render();let H={entity_id:r};this._config.code&&(H.code=String(this._config.code)),Promise.resolve(t.callService("lock",e,H)).catch(n=>{this._pending&&(this._quiet=!0),this._clearPending(),this._setError(n?.message||`Could not ${e}`)})}_clearPending(){this._pending=null,clearTimeout(this._pendingTimer)}_setError(e){this._error=e,clearTimeout(this._errorTimer),e&&(this._errorTimer=setTimeout(()=>this._setError(null),6e3)),this._sig=null,this._render()}};window.DoorLockCardInfo={version:"1.12",finishes:I3,lockTypes:z5};var qc={entity:"Lock entity",name:"Name",lock_type:"Lock model",lock_style:"Style",view:"View",finish:"Finish",color:"Custom finish color",layout:"Layout",art_size:"Lock height (px)",show_indicator:"Show status ring",show_name:"Show name",show_status:"Show lock status",show_battery:"Show battery level",battery_entity:"Battery entity (auto-detected if empty)",battery_low_threshold:"Low battery threshold (%)",show_last_changed:"Show last changed",last_changed_format:"Last changed format",show_changed_by:"Show who/what changed it",show_buttons:"Show lock / unlock buttons",confirm:"Require confirmation",animation_duration:"Animation duration (ms)",animations:"Animations",tap_action:"Tap action",hold_action:"Hold action",double_tap_action:"Double tap action",locked_color:"Locked color",unlocked_color:"Unlocked color",pending_color:"Locking / unlocking color",jammed_color:"Jammed color",image_transition:"Image transition",image_fit:"Image fit",locked:"Locked image",unlocked:"Unlocked image",locking:"Locking image (optional)",unlocking:"Unlocking image (optional)",jammed:"Jammed image (optional)",open:"Open image (optional)",opening:"Opening image (optional)",unavailable:"Unavailable image (optional)",demo:"Demo mode (simulated lock)"},jc={images:"Use your own pictures instead of the built-in lock. Enter a URL or a /local/\u2026 path (files in config/www). PNG, JPG, SVG, WebP, animated GIF, MP4 and WebM all work. Missing states fall back to the locked/unlocked image.",battery_entity:"Leave empty to find the battery sensor on the lock's device automatically.",art_size:"Defaults: 190 vertical, 150 horizontal, 60 compact.",animations:"Off draws a still picture: the lock turns at once and nothing pulses or shakes."},Kc=["color","locked_color","unlocked_color","pending_color","jammed_color"],Qc=C=>{let i=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(C).trim());if(!i)return null;let e=i[1].length===3?i[1].replace(/./g,"$&$&"):i[1];return[0,2,4].map(t=>parseInt(e.slice(t,t+2),16))},ri=C=>Object.entries(C).map(([i,e])=>({value:i,label:typeof e=="string"?e:e.label}));function ii(C,i){let e=N3(C.lock_type);return e||(C.demo?"level_lock_pro":N8(i,C.entity||ti(i,C.device)))}function Yc(C,i){let e=z5[ii(C,i)],t=ri(e.styles),r=(C.finish||(G4(C.color)?"custom":e.finish))==="custom",o=n=>({select:{mode:"dropdown",options:n}}),a={boolean:{}},H=Object.fromEntries(Object.entries(I3).map(([n,V])=>[n,V.label??n]));return[{name:"entity",required:!C.demo&&!C.device,selector:{entity:{domain:"lock"}}},{name:"name",selector:{text:{}}},{name:"appearance",type:"expandable",flatten:!0,expanded:!0,title:"Lock appearance",icon:"mdi:lock-smart",schema:[{name:"",type:"grid",schema:[{name:"lock_type",selector:o(ri(z5))},...t.length>1?[{name:"lock_style",selector:o(t)}]:[],{name:"view",selector:o([{value:"exterior",label:"Exterior (outside)"},{value:"interior",label:"Interior (inside)"}])},{name:"finish",selector:o([...ri(H),{value:"custom",label:"Custom color\u2026"}])}]},...r?[{name:"color",selector:{color_rgb:{}}}]:[],{name:"show_indicator",selector:a}]},{name:"layout_section",type:"expandable",flatten:!0,title:"Layout & information",icon:"mdi:view-dashboard-outline",schema:[{name:"",type:"grid",schema:[{name:"layout",selector:o([{value:"vertical",label:"Vertical"},{value:"horizontal",label:"Horizontal"},{value:"compact",label:"Compact"}])},{name:"art_size",selector:{number:{min:40,max:400,step:5,mode:"box",unit_of_measurement:"px"}}},{name:"show_name",selector:a},{name:"show_status",selector:a},{name:"show_last_changed",selector:a},{name:"show_changed_by",selector:a},{name:"last_changed_format",selector:o([{value:"relative",label:"Relative (5 minutes ago)"},{value:"absolute",label:"Time (3:42 PM)"},{value:"both",label:"Both"}])},{name:"show_buttons",selector:a},{name:"show_battery",selector:a},{name:"battery_low_threshold",selector:{number:{min:1,max:99,mode:"box",unit_of_measurement:"%"}}}]},{name:"battery_entity",selector:{entity:{domain:["sensor","binary_sensor"],device_class:"battery"}}}]},{name:"colors_section",type:"expandable",flatten:!0,title:"Status colors",icon:"mdi:palette-outline",schema:[{name:"",type:"grid",schema:[{name:"locked_color",selector:{color_rgb:{}}},{name:"unlocked_color",selector:{color_rgb:{}}},{name:"pending_color",selector:{color_rgb:{}}},{name:"jammed_color",selector:{color_rgb:{}}}]}]},{name:"behavior_section",type:"expandable",flatten:!0,title:"Interactions & animation",icon:"mdi:gesture-tap",schema:[{name:"",type:"grid",schema:[{name:"confirm",selector:o([{value:"none",label:"Never"},{value:"unlock",label:"Before unlocking"},{value:"lock",label:"Before locking"},{value:"both",label:"Always"}])},{name:"animation_duration",selector:{number:{min:0,max:3e3,step:50,mode:"box",unit_of_measurement:"ms"}}},{name:"animations",selector:a}]},{name:"tap_action",selector:{ui_action:{default_action:"toggle"}}},{name:"hold_action",selector:{ui_action:{default_action:"more-info"}}},{name:"double_tap_action",selector:{ui_action:{default_action:"none"}}}]},{name:"images_section",type:"expandable",flatten:!0,title:"Custom images",icon:"mdi:image-multiple-outline",schema:[{name:"images",type:"expandable",expanded:!0,title:"Image per state",schema:ei.map(n=>({name:n,selector:{text:{}}}))},{name:"",type:"grid",schema:[{name:"image_transition",selector:o([{value:"fade",label:"Cross-fade"},{value:"slide",label:"Slide"},{value:"zoom",label:"Zoom"},{value:"flip",label:"Flip"},{value:"none",label:"None"}])},{name:"image_fit",selector:o([{value:"contain",label:"Contain"},{value:"cover",label:"Cover"},{value:"fill",label:"Stretch"},{value:"scale-down",label:"Scale down"}])}]}]},{name:"demo",selector:a}]}function ls(C,i){let e=ii(C,i),t=z5[e],r=C.layout||I5.layout;return{...I5,animations:!0,demo:!1,lock_type:e,lock_style:Object.keys(t.styles)[0],view:t.view,finish:G4(C.color)?"custom":t.finish,art_size:G8[r]||G8.vertical}}var U8=class extends HTMLElement{constructor(){super(...arguments);this._loading=!1}setConfig(e){this._config={...e},this._render()}set hass(e){this._hass=e,this._form?this._form.hass=e:this._render()}connectedCallback(){this._render()}async _loadForm(){if(!(customElements.get("ha-form")||this._loading)){this._loading=!0;try{await(await(await window.loadCardHelpers?.())?.createCardElement({type:"tile",entity:"sun.sun"}))?.constructor?.getConfigElement?.()}catch{}await Promise.race([customElements.whenDefined("ha-form"),new Promise(e=>setTimeout(e,5e3))]),this._loading=!1,this._render()}}_render(){if(!this._config||!this._hass)return;if(!customElements.get("ha-form")){this._loadForm();return}if(!this._form){let r=document.createElement("ha-form");r.computeLabel=o=>qc[o.name]||o.title||o.name,r.computeHelper=o=>jc[o.name],r.addEventListener("value-changed",o=>this._changed(o)),this.appendChild(r),this._form=r}let t={...ls(this._config,this._hass),...this._config};for(let r of Kc)if(typeof t[r]=="string"){let o=Qc(t[r]);o?t[r]=o:delete t[r]}this._form.hass=this._hass,this._form.data=t,this._form.schema=Yc(this._config,this._hass)}_changed(e){e.stopPropagation();let t=this._config,r={...t,...e.detail.value};r.demo&&r.entity&&r.entity!==t.entity&&delete r.demo;let o=ii(t,this._hass),a=N3(r.lock_type)||o;N4(a)!==N4(o)&&(delete r.lock_style,delete r.view,G4(r.color)||delete r.finish),r.finish&&r.finish!=="custom"&&delete r.color;let H=ls({...r,lock_type:a},this._hass),n=new Set(["type","entity","lock_type"]);for(let[V,s]of Object.entries(r)){if(n.has(V))continue;(s==null||s===""||Array.isArray(s)&&!s.length||V in H&&H[V]===s&&!(V in t&&t[V]===s))&&delete r[V]}if(r.images&&typeof r.images=="object"){let V=Object.fromEntries(Object.entries(r.images).filter(([,s])=>typeof s=="string"&&s.trim()));Object.keys(V).length?r.images=V:delete r.images}this._config=r,W4(this,"config-changed",{config:r}),this._render()}};var Ms=[{type:"levoit-classic-300s-card",ctor:f7,name:"Levoit Classic 300S",description:"Animated Levoit Classic 300S humidifier (VeSync integration): live mist, night light, LED display.",editor:{integrations:["vesync"],roles:[{name:"humidifier",label:"Humidifier",domain:["humidifier"]},{name:"humidity",label:"Humidity sensor",domain:["sensor"]},{name:"mist_level",label:"Mist level",domain:["number"]},{name:"night_light",label:"Night light",domain:["select","light","number"]},{name:"display",label:"Display switch",domain:["switch"]},{name:"auto_off",label:"Auto off switch",domain:["switch"]},{name:"water_lacks",label:"Low water sensor",domain:["binary_sensor"]},{name:"tank_lifted",label:"Tank lifted sensor",domain:["binary_sensor"]}]}},{type:"govee-h7152-card",ctor:g7,name:"Govee H7152 Dehumidifier",description:"Animated GoveeLife Smart Dehumidifier Max with pump (Govee cloud integration): airflow, bucket, drain pump.",editor:{integrations:["govee","goveelife","mqtt"],roles:[{name:"humidifier",label:"Dehumidifier",domain:["humidifier"]},{name:"humidity",label:"Room humidity sensor",domain:["sensor"]},{name:"temperature",label:"Temperature sensor",domain:["sensor"]},{name:"drain_mode",label:"Drain mode sensor (pump/tank)",domain:["sensor"]},{name:"water_full",label:"Water tank full sensor",domain:["binary_sensor"]},{name:"clear_alert",label:"Clear water alert button",domain:["button"]},{name:"pump_fault",label:"Pump state (fault) sensor",domain:["binary_sensor"]},{name:"power",label:"Power sensor (smart plug, optional)",domain:["sensor"]},{name:"energy",label:"Energy sensor (smart plug, optional)",domain:["sensor"]}],extra:[{name:"compressor_watts",selector:{number:{min:20,max:600,step:10,unit_of_measurement:"W",mode:"box"}}}],labels:{compressor_watts:"Compressor threshold (plug watts)"},helpers:{compressor_watts:"Power draw above this means the compressor is running. Default 150 W."}}},{type:"dyson-pure-cool-card",ctor:$7,name:"Dyson Pure Cool Tower (TP04)",description:"Animated Dyson Pure Cool tower purifier fan (hass-dyson): oscillating loop, airflow, live LCD, filters.",editor:{integrations:["hass_dyson"],roles:[{name:"fan",label:"Fan",domain:["fan"]},{name:"pm25",label:"PM2.5 sensor",domain:["sensor"]},{name:"pm10",label:"PM10 sensor",domain:["sensor"]},{name:"voc",label:"VOC sensor",domain:["sensor"]},{name:"no2",label:"NO\u2082 sensor",domain:["sensor"]},{name:"temperature",label:"Temperature sensor",domain:["sensor"]},{name:"humidity",label:"Humidity sensor",domain:["sensor"]},{name:"aqi_category",label:"Air quality category sensor",domain:["sensor"]},{name:"hepa",label:"HEPA filter life",domain:["sensor"]},{name:"carbon",label:"Carbon filter life",domain:["sensor"]},{name:"night_mode",label:"Night mode switch",domain:["switch"]},{name:"monitoring",label:"Continuous monitoring switch",domain:["switch"]},{name:"oscillation",label:"Oscillation select",domain:["select"]},{name:"sleep_timer",label:"Sleep timer",domain:["number"]},{name:"filter_replace",label:"Filter replacement sensor",domain:["binary_sensor"]},{name:"aqi",label:"Air quality index (default: the purifier's own, else worked out from PM2.5 and PM10)",domain:["sensor"]},{name:"dominant_pollutant",label:"Dominant pollutant (the purifier's own)",domain:["sensor"]},{name:"outdoor_aqi",label:"Outdoor air quality index (default: the purifier's own outdoor reading, else AirNow, WAQI, AirVisual\u2026)",domain:["sensor"]},{name:"outdoor_pollutant",label:"Outdoor dominant pollutant",domain:["sensor"]}],extra:[{name:"finish",selector:{select:{mode:"dropdown",options:[{value:"white_silver",label:"White / Silver"},{value:"iron_blue",label:"Iron / Blue"},{value:"black_nickel",label:"Black / Nickel"}]}}},{name:"history_hours",selector:{number:{min:0,max:72,mode:"box",unit_of_measurement:"h"}}}],labels:{finish:"Colour",history_hours:"Particulate history"},helpers:{finish:"Match the finish of your tower.",history_hours:"Hours of PM2.5 in the chart (24 by default, 0 hides it)."}}},{type:"revelo-meter-card",ctor:T7,name:"Landis+Gyr Revelo Electric Meter",description:"Animated Revelo smart meter: National Grid usage and billing, live demand and circuits from a Leviton LDATA panel.",editor:{integrations:["national_grid_us"],roles:[{name:"power",label:"Live power sensor (default: LDATA grid CT or panel total)",domain:["sensor"]},{name:"daily",label:"Energy today sensor (default: LDATA daily consumption)",domain:["sensor"]},{name:"reading",label:"Meter register / lifetime kWh sensor",domain:["sensor"]},{name:"cost_today",label:"Cost today sensor (default: the Energy dashboard's cost for the energy today sensor)",domain:["sensor"]},{name:"usage_bill",label:"Last billing usage",domain:["sensor"]},{name:"cost_bill",label:"Last billing cost",domain:["sensor"]},{name:"rate",label:"Average cost per kWh",domain:["sensor"]},{name:"bill_amount",label:"Current bill amount",domain:["sensor"]}],extra:[{name:"panel",selector:{device:{filter:[{integration:"ldata"}]}}},{name:"meter_reading",selector:{number:{mode:"box",step:1,min:0,unit_of_measurement:"kWh"}}},{name:"meter_reading_date",selector:{date:{}}},{name:"reading_offset",selector:{number:{mode:"box",step:.1,unit_of_measurement:"kWh"}}},{name:"circuits",selector:{number:{min:0,max:20,mode:"box"}}},{name:"history_days",selector:{number:{min:0,max:31,mode:"box"}}}],labels:{device:"National Grid electric meter",panel:"Leviton LDATA panel",meter_reading:"Your meter reading (kWh)",meter_reading_date:"Date of that reading",reading_offset:"Fine adjustment",circuits:"Circuits to list",history_days:"Days of history"},helpers:{meter_reading:'The number next to "kWh" on the meter display (or "Present reading" on your bill). The card keeps counting from there.',reading_offset:"Optional kWh added on top, if the display drifts from your meter."}}},{type:"ac250-gas-meter-card",ctor:R7,name:"American Meter AC-250 Gas Meter",description:"Animated Honeywell / American Meter AC-250: turning pointer index, spinning test dials, National Grid usage and cost, live burner data from ViCare.",editor:{integrations:["national_grid_us"],roles:[{name:"burner",label:"Boiler burner sensor (ViCare)",domain:["binary_sensor"]},{name:"modulation",label:"Burner modulation (ViCare)",domain:["sensor"]},{name:"gas_heating_today",label:"Heating gas today (ViCare)",domain:["sensor"]},{name:"gas_dhw_today",label:"Hot water gas today (ViCare)",domain:["sensor"]},{name:"gas_total_today",label:"Total gas today (ViCare)",domain:["sensor"]},{name:"reading",label:"Meter register sensor (ft\xB3, CCF, m\xB3 or therms)",domain:["sensor"]},{name:"flow",label:"Live gas flow sensor (ft\xB3/h)",domain:["sensor"]},{name:"usage_bill",label:"Last billing usage",domain:["sensor"]},{name:"cost_bill",label:"Last billing cost",domain:["sensor"]},{name:"rate",label:"Average cost per therm",domain:["sensor"]}],extra:[{name:"boiler",selector:{device:{filter:[{integration:"vicare"}]}}},{name:"boiler_input",selector:{number:{min:2e4,max:4e5,step:1e3,mode:"box",unit_of_measurement:"BTU/h"}}},{name:"meter_reading",selector:{number:{mode:"box",step:1,min:0,unit_of_measurement:"CCF"}}},{name:"meter_reading_date",selector:{date:{}}},{name:"therm_factor",selector:{number:{min:.9,max:1.2,step:.001,mode:"box"}}},{name:"burners",selector:{entity:{multiple:!0,domain:["climate","water_heater","binary_sensor","switch","input_boolean"]}}},{name:"burner_cfh",selector:{number:{min:5,max:250,mode:"box",unit_of_measurement:"ft\xB3/h"}}},{name:"reading_offset",selector:{number:{mode:"box",step:1,unit_of_measurement:"CCF"}}},{name:"ert",selector:{boolean:{}}},{name:"dial_animation",selector:{select:{mode:"dropdown",options:[{value:"replay",label:"Replay the day\u2019s gas every minute"},{value:"live",label:"Real time only"}]}}},{name:"history_days",selector:{number:{min:0,max:31,mode:"box"}}}],labels:{device:"National Grid gas meter",boiler:"Viessmann boiler (ViCare)",boiler_input:"Boiler input rating",meter_reading:"Your meter reading (the four dials, CCF)",meter_reading_date:"Date of that reading",burners:"Other gas appliances (without ViCare)",burner_cfh:"Flow per running appliance",therm_factor:"Therm factor (therms per CCF, from your bill)",reading_offset:"Fine adjustment",ert:"Show ERT radio module",dial_animation:"Dial animation",history_days:"Days of history"},helpers:{boiler_input:"Full-fire input from the boiler rating plate (e.g. 120,000 for a Vitodens 100-W B1HA 120). Used to estimate flow from burner modulation.",meter_reading:'Read the four large dials left to right (or "Present reading" on your bill). The card keeps counting from there.',burners:"Only needed without ViCare: entities that mean gas is burning, e.g. a thermostat that is heating.",dial_animation:"At real speed the dials barely move (the 1,000 dial turns about 17\xB0 an hour at 50 ft\xB3/h), so by default they replay the day\u2019s gas once a minute."}}},{type:"samsung-s95b-card",ctor:P7,name:"Samsung S95B QD-OLED TV",description:"Animated Samsung S95BA / S95BD TV (samsungtv, SmartThings or samsungtv_smart): live screen, inputs, volume, remote.",editor:{integrations:["samsungtv","samsungtv_smart","smartthings"],roles:[{name:"media",label:"Media player",domain:["media_player"]},{name:"remote",label:"Remote (for the d-pad)",domain:["remote"]},{name:"picture_mode",label:"Picture mode select (SmartThings)",domain:["select"]},{name:"channel",label:"TV channel sensor (SmartThings)",domain:["sensor"]},{name:"channel_name",label:"TV channel / app sensor (SmartThings)",domain:["sensor"]}],extra:[{name:"model",selector:{select:{mode:"dropdown",options:[{value:"S95BA",label:"S95BA"},{value:"S95BD",label:"S95BD (with Slim Fit camera)"}]}}},{name:"size",selector:{select:{mode:"dropdown",options:[{value:"55",label:'55"'},{value:"65",label:'65"'}]}}},{name:"show_camera",selector:{boolean:{}}},{name:"mac",selector:{text:{}}}],labels:{model:"Model",size:"Screen size",show_camera:"Show the Slim Fit camera",mac:"MAC address for Wake-on-LAN (optional)"},helpers:{size:'Read from the model number (QN55\u2026 / QN65\u2026) when left empty. The stand is the same on both sizes, so it looks wider under the 55".',mac:"Only needed if the integration cannot turn the TV on and wake_on_lan is set up."}}},{type:"kidde-hd135f-card",ctor:z7,name:"Kidde HD135F Heat Alarm",description:"Animated Kidde HD135F 135 \xB0F heat alarm, through a relay module and Z-Wave input, a Zooz ZEN55 signal sensor, a sound listener or a Kidde HomeSafe alarm: LEDs at their real cadence, hot air along the ceiling, guided weekly test.",editor:{integrations:["zwave_js","kidde","kidde_homesafe","zha","mqtt","esphome","shelly","konnected"],roles:[{name:"alarm",label:"Alarm signal (on = sounding)",domain:["binary_sensor"]},{name:"temperature",label:"Temperature near the alarm",domain:["sensor"]},{name:"power",label:"AC power sensor (on = powered)",domain:["binary_sensor"]},{name:"battery",label:"Bridge battery",domain:["sensor","binary_sensor"]},{name:"battery_low",label:"Bridge low-battery sensor",domain:["binary_sensor"]},{name:"test",label:"Test button (smart alarm)",domain:["button"]},{name:"hush",label:"Hush button (smart alarm)",domain:["button"]},{name:"problem",label:"Problem sensor",domain:["binary_sensor"]},{name:"tamper",label:"Tamper sensor",domain:["binary_sensor"]},{name:"connectivity",label:"Bridge connectivity or node status",domain:["binary_sensor","sensor"]}],extra:[{name:"date_code",selector:{date:{}}}],labels:{device:"Device that reports the alarm (relay input, ZEN55 signal sensor, listener or smart alarm)",date_code:"Date code (back of the alarm) or install date"},helpers:{date_code:"Kidde says to replace the alarm 10 years after this date. The card shows when that is."}}},{type:"withings-body-plus-card",ctor:T6,name:"Withings Body+ Scale",description:"Animated Withings Body+ (WBS05) smart scale (Withings integration): the dot-matrix display plays each weigh-in, then body composition, trend, steps and weather.",editor:{integrations:["withings"],roles:[{name:"weight",label:"Weight",domain:["sensor"]},{name:"fat_ratio",label:"Fat ratio (%)",domain:["sensor"]},{name:"fat_mass",label:"Fat mass",domain:["sensor"]},{name:"fat_free_mass",label:"Fat-free mass",domain:["sensor"]},{name:"muscle_mass",label:"Muscle mass",domain:["sensor"]},{name:"bone_mass",label:"Bone mass",domain:["sensor"]},{name:"hydration",label:"Hydration (water mass, disabled by default)",domain:["sensor"]},{name:"height",label:"Height (for BMI, disabled by default)",domain:["sensor"]},{name:"steps",label:"Steps today",domain:["sensor"]},{name:"step_goal",label:"Step goal",domain:["sensor"]},{name:"weight_goal",label:"Weight goal",domain:["sensor"]},{name:"battery",label:"Scale battery",domain:["sensor"]}],extra:[{name:"finish",selector:{select:{mode:"dropdown",options:[{value:"black",label:"Black"},{value:"white",label:"White"}]}}},{name:"shortname",selector:{text:{}}},{name:"weather",selector:{entity:{domain:["weather"]}}},{name:"screens",selector:{select:{multiple:!0,mode:"list",options:[{value:"fat",label:"Fat %"},{value:"water",label:"Water % (needs the Hydration sensor)"},{value:"bone",label:"Bone mass"},{value:"muscle",label:"Muscle mass"},{value:"bmi",label:"BMI (needs the Height sensor)"},{value:"weather",label:"Weather (needs a weather entity)"},{value:"trend",label:"Weight trend"},{value:"steps",label:"Steps"}]}}}],labels:{device:"Body+ scale or Withings account",finish:"Colour",shortname:"Name on the display (3 letters)",weather:"Weather entity (for the Weather screen)",screens:"Screens after the weight"},helpers:{device:"Either works: the card finds the other one (the measurements live on the account device).",shortname:"Defaults to the first letter of the first name and two of the last, from the Withings account or your Home Assistant user.",screens:"Leave empty for the scale\u2019s default order: fat, water, bone, muscle, weather, trend, steps.",stage_tap:"On this card a tap replays the last weigh-in on the display. Choose Nothing to turn that off (stage_tap: more-info in YAML opens the weight\u2019s details instead)."}}},{type:"aqara-water-leak-card",ctor:z6,name:"Aqara Water Leak Sensor",description:"Animated Aqara Zigbee water leak sensor (SJCGQ11LM, T1, E1) on ZHA, Zigbee2MQTT, HomeKit or Matter: drips, a spreading puddle that dries back, battery and signal.",editor:{integrations:["zha","mqtt","homekit_controller","matter"],roles:[{name:"leak",label:"Leak sensor (moisture)",domain:["binary_sensor"]},{name:"battery",label:"Battery %",domain:["sensor"]},{name:"battery_low",label:"Battery low sensor",domain:["binary_sensor"]},{name:"voltage",label:"Battery voltage sensor",domain:["sensor"]},{name:"temperature",label:"Device temperature (the sensor\u2019s own)",domain:["sensor"]},{name:"linkquality",label:"Link quality (LQI)",domain:["sensor"]},{name:"rssi",label:"Signal strength (RSSI)",domain:["sensor"]},{name:"last_seen",label:"Last seen sensor",domain:["sensor"]},{name:"identify",label:"Identify button",domain:["button"]}],extra:[{name:"invert",selector:{boolean:{}}}],labels:{invert:"Wet when the sensor reads off / closed"},helpers:{invert:"For a hub bridge that shows the leak sensor as a contact sensor (some Aqara hubs over Matter or HomeKit)."}}},{type:"zooz-zac36-card",ctor:o9,name:"Zooz Titan Valve Actuator",description:"Animated Zooz Titan ZAC36 water valve actuator (Z-Wave JS): the ball-valve lever turning in real time, status LED, leak probe and puddle, freeze frost.",editor:{integrations:["zwave_js"],roles:[{name:"valve",label:"Valve switch (or a valve entity)",domain:["switch","valve"]},{name:"position",label:'Valve position sensor ("On / Open")',domain:["binary_sensor"]},{name:"leak",label:"Water leak sensor (wired probe)",domain:["binary_sensor"]},{name:"temperature",label:"Air temperature",domain:["sensor"]},{name:"freeze",label:"Underheat (freeze) alarm",domain:["binary_sensor"]},{name:"overheat",label:"Overheat alarm",domain:["binary_sensor"]},{name:"jammed",label:"Valve jammed",domain:["binary_sensor"]},{name:"mains",label:"AC mains re-connected",domain:["binary_sensor"]},{name:"mains_lost",label:"AC mains disconnected",domain:["binary_sensor"]},{name:"battery",label:"Backup battery level",domain:["sensor"]},{name:"battery_low",label:"Back-up battery is low",domain:["binary_sensor"]},{name:"battery_missing",label:"Back-up battery disconnected",domain:["binary_sensor"]},{name:"led",label:"LED brightness (setting 66)",domain:["number"]},{name:"invert_report",label:"Invert water valve report (setting 17)",domain:["select","switch"]},{name:"leak_close",label:"Valve control on leak (setting 51)",domain:["select","switch"]}],extra:[{name:"invert",selector:{select:{mode:"dropdown",options:[{value:"auto",label:'Automatic (setting 17, or learn from "On / Open")'},{value:"off",label:"Switch on = open"},{value:"on",label:"Switch on = closed (setting 17 enabled)"}]}}},{name:"freeze_temp",selector:{number:{mode:"box",step:.5}}}],labels:{invert:"Valve switch polarity",freeze_temp:"Early freeze warning at"},helpers:{invert:'Setting 17 (Invert Water Valve Report) flips what the switch reports. Only needed when the "On / Open" sensor is disabled and the card shows the valve the wrong way round.',freeze_temp:"Optional. Warn when the air temperature at the valve drops to this, in its own unit (e.g. 37 for \xB0F), before the Titan's freeze alarm at 32 \xB0F."}}},{type:"nest-protect-card",ctor:V9,name:"Nest Protect",description:"Animated Google Nest Protect (2nd gen) smoke and CO alarm (Nest Protect integration): the light ring pulses red, yellow, blue or green as the Protect does, smoke drifts along the ceiling, and its spoken messages.",editor:{integrations:["nest_protect","starling_home_hub","homekit_controller"],roles:[{name:"smoke",label:"Smoke status",domain:["binary_sensor"]},{name:"co",label:"CO status",domain:["binary_sensor"]},{name:"heat",label:"Heat status",domain:["binary_sensor"]},{name:"smoke_state",label:"Smoke alarm state (ok, testing, warning, emergency)",domain:["sensor"]},{name:"co_state",label:"CO alarm state (ok, testing, warning, emergency)",domain:["sensor"]},{name:"hushed",label:"Alarm hushed",domain:["binary_sensor"]},{name:"online",label:"Online",domain:["binary_sensor"]},{name:"battery",label:"Battery level",domain:["sensor"]},{name:"battery_health",label:"Battery health (on = replace)",domain:["binary_sensor"]},{name:"line_power",label:"Line power (wired Protects)",domain:["binary_sensor"]},{name:"replace_by",label:"Replace by",domain:["sensor"]},{name:"co_peak",label:"CO previous peak",domain:["sensor"]},{name:"co_level",label:"CO level now (ppm)",domain:["sensor"]},{name:"manual_test",label:"Last manual test (disabled by default)",domain:["sensor"]},{name:"removed",label:"Removed from base (disabled by default)",domain:["binary_sensor"]},{name:"pathlight",label:"Pathlight switch",domain:["switch"]},{name:"pathlight_always",label:"Pathlight always on switch",domain:["switch"]},{name:"nightly_promise",label:"Nightly Promise switch",domain:["switch"]},{name:"heads_up",label:"Heads-Up switch",domain:["switch"]},{name:"steam_check",label:"Steam Check switch",domain:["switch"]},{name:"brightness",label:"Night light brightness",domain:["select"]}],labels:{device:"Nest Protect"}}},{type:"tesla-wall-connector-card",ctor:c9,name:"Tesla Universal Wall Connector",description:"Animated Tesla Universal Wall Connector (Tesla Wall Connector integration): a ray-traced 3D model on the garage wall, its light bar, the handle in its dock or out to the car, live power and session energy.",editor:{integrations:["tesla_wall_connector"],roles:[{name:"status",label:"Status",domain:["sensor"]},{name:"connected",label:"Vehicle connected",domain:["binary_sensor"]},{name:"contactor",label:"Contactor closed",domain:["binary_sensor"]},{name:"power",label:"Total power",domain:["sensor"]},{name:"session",label:"Session energy",domain:["sensor"]},{name:"lifetime",label:"Lifetime energy",domain:["sensor"]},{name:"current",label:"Vehicle current",domain:["sensor"]},{name:"grid_v",label:"Grid voltage",domain:["sensor"]},{name:"grid_hz",label:"Grid frequency",domain:["sensor"]},{name:"handle_temp",label:"Handle temperature",domain:["sensor"]},{name:"pcb_temp",label:"PCB temperature",domain:["sensor"]},{name:"mcu_temp",label:"MCU temperature",domain:["sensor"]},{name:"rssi",label:"Wi-Fi RSSI",domain:["sensor"]}],extra:[{name:"faceplate",selector:{select:{mode:"dropdown",options:[{value:"white",label:"White glass (as it comes)"},{value:"midnight_silver",label:"Midnight Silver Metallic"},{value:"deep_blue",label:"Deep Blue Metallic"},{value:"red",label:"Red Multi-Coat"},{value:"black",label:"Solid Black"}]}}}],labels:{device:"Wall Connector",faceplate:"Faceplate"},helpers:{faceplate:"Tesla's colour-matched glass faceplates, or the white one it comes with."}}},{type:"vitalwalk-apollo-11-card",ctor:f9,name:"VitalWalk Apollo 11 Vibe",description:"Animated VitalWalk Apollo 11 Vibe walking pad, or any Bluetooth FTMS treadmill (FTMS integration): a ray-traced 3D model whose belt runs at the live speed and whose deck tilts to the incline, its console, the walk\u2019s readouts, and start, pause, stop, speed and incline controls.",editor:{integrations:["ftms"],roles:[{name:"speed",label:"Speed",domain:["sensor"]},{name:"incline",label:"Inclination",domain:["sensor"]},{name:"distance",label:"Distance total",domain:["sensor"]},{name:"elapsed",label:"Time elapsed",domain:["sensor"]},{name:"remaining",label:"Time remaining",domain:["sensor"]},{name:"energy",label:"Energy total",domain:["sensor"]},{name:"energy_hour",label:"Energy per hour",domain:["sensor"]},{name:"energy_minute",label:"Energy per minute",domain:["sensor"]},{name:"steps",label:"Step count",domain:["sensor"]},{name:"heart_rate",label:"Heart rate",domain:["sensor"]},{name:"speed_avg",label:"Speed average",domain:["sensor"]},{name:"elev_up",label:"Elevation gain positive",domain:["sensor"]},{name:"elev_down",label:"Elevation gain negative",domain:["sensor"]},{name:"ramp",label:"Ramp angle",domain:["sensor"]},{name:"met",label:"Metabolic equivalent",domain:["sensor"]},{name:"power",label:"Power output",domain:["sensor"]},{name:"force",label:"Force on belt",domain:["sensor"]},{name:"status",label:"Status (training status)",domain:["sensor"]},{name:"target_speed",label:"Target speed",domain:["number"]},{name:"target_incline",label:"Target inclination",domain:["number"]},{name:"start",label:"Start/resume button",domain:["button"]},{name:"pause",label:"Pause button",domain:["button"]},{name:"stop",label:"Stop button",domain:["button"]},{name:"reset",label:"Reset button",domain:["button"]},{name:"connection",label:"Connection switch",domain:["switch"]}],extra:[{name:"units",selector:{select:{mode:"dropdown",options:[{value:"auto",label:"As Home Assistant shows the speed"},{value:"imperial",label:"mph, miles"},{value:"metric",label:"km/h, kilometres"}]}}},{name:"readouts",selector:{select:{multiple:!0,mode:"list",options:[{value:"time",label:"Time"},{value:"distance",label:"Distance"},{value:"energy",label:"Calories"},{value:"steps",label:"Steps"},{value:"heart_rate",label:"Heart rate"},{value:"pace",label:"Pace"},{value:"speed_avg",label:"Average speed"},{value:"elevation",label:"Elevation gain"},{value:"incline",label:"Incline"},{value:"met",label:"Effort (MET)"},{value:"power",label:"Power and force"},{value:"remaining",label:"Time remaining"}]}}}],labels:{device:"Treadmill",units:"Units",readouts:"Readouts"},helpers:{units:"Speed and distance units for the card.",readouts:"Which tiles to show, in order. Leave empty for up to six of what the treadmill reports."}}},{type:"bambu-x1-carbon-card",ctor:S9,name:"Bambu Lab X1-Carbon",description:"Animated Bambu Lab X1-Carbon 3D printer with its AMS units and external spool (Bambu Lab integration): a ray-traced 3D model, straight on, whose bed lowers layer by layer as the print grows in the filament\u2019s colour, the toolhead at work, its door, light and touchscreen, one AMS on top or several in a row, the job\u2019s progress, temperatures and trays, and pause, resume, stop, speed and light controls.",editor:{integrations:["bambu_lab"],roles:[{name:"status",label:"Print status",domain:["sensor"]},{name:"stage",label:"Current stage",domain:["sensor"]},{name:"progress",label:"Print progress",domain:["sensor"]},{name:"remaining",label:"Remaining time",domain:["sensor"]},{name:"end_time",label:"End time",domain:["sensor"]},{name:"layer",label:"Current layer",domain:["sensor"]},{name:"total_layers",label:"Total layer count",domain:["sensor"]},{name:"nozzle",label:"Nozzle temperature",domain:["sensor"]},{name:"nozzle_target",label:"Nozzle target temperature",domain:["sensor"]},{name:"bed",label:"Bed temperature",domain:["sensor"]},{name:"bed_target",label:"Bed target temperature",domain:["sensor"]},{name:"chamber",label:"Chamber temperature",domain:["sensor"]},{name:"speed",label:"Speed profile",domain:["sensor"]},{name:"speed_select",label:"Printing speed (select)",domain:["select"]},{name:"task",label:"Task name",domain:["sensor"]},{name:"weight",label:"Print weight",domain:["sensor"]},{name:"length",label:"Print length",domain:["sensor"]},{name:"active_tray",label:"Active tray",domain:["sensor"]},{name:"cooling_fan",label:"Cooling fan",domain:["fan"]},{name:"aux_fan",label:"Aux fan",domain:["fan"]},{name:"chamber_fan",label:"Chamber fan",domain:["fan"]},{name:"light",label:"Chamber light",domain:["light"]},{name:"pause",label:"Pause button",domain:["button"]},{name:"resume",label:"Resume button",domain:["button"]},{name:"stop",label:"Stop button",domain:["button"]},{name:"door",label:"Door",domain:["binary_sensor"]},{name:"hms",label:"HMS errors",domain:["binary_sensor"]},{name:"error",label:"Print error",domain:["binary_sensor"]},{name:"online",label:"Online",domain:["binary_sensor"]},{name:"firmware",label:"Firmware update",domain:["binary_sensor"]},{name:"cover",label:"Cover image",domain:["image"]},{name:"camera",label:"Camera",domain:["camera"]}],extra:[{name:"layer_height",selector:{number:{min:.04,max:1,step:.01,mode:"box",unit_of_measurement:"mm"}}},{name:"ams_layout",selector:{select:{mode:"dropdown",options:[{value:"auto",label:"Automatic: on top with one AMS, in a row with more"},{value:"top",label:"AMS 1 on top of the printer, any others in a row"},{value:"row",label:"In a row under the printer"},{value:"none",label:"Not drawn (trays only)"}]}}}],labels:{device:"Printer",layer_height:"Layer height",ams_layout:"AMS units"},helpers:{layer_height:"What your prints are sliced at, so the print on the plate stands as tall as the real one. 0.2 mm if empty.",ams_layout:"Where the AMS units are drawn. Two or more can\u2019t all sit on the printer, so by default they stand in a row under it, each with its spools and trays."}}},{type:"elegoo-saturn-4-ultra-card",ctor:P9,name:"ELEGOO Saturn 4 Ultra 16K",description:"Animated ELEGOO Saturn 4 Ultra 16K resin 3D printer (Elegoo integration): a ray-traced 3D model, straight on, seen through its smoked cover: the platform rises a layer at a time with the print hanging under it in your resin\u2019s colour, lifting off the film and dropping back as each layer is exposed in violet light; its touchscreen, the job\u2019s progress and time left, the vat\u2019s heating, the UV light\u2019s temperature and the release film\u2019s wear, and pause, resume and stop.",editor:{integrations:["elegoo_printer"],roles:[{name:"status",label:"Print status",domain:["sensor"]},{name:"machine",label:"Current status",domain:["sensor"]},{name:"progress",label:"Percent complete",domain:["sensor"]},{name:"remaining",label:"Remaining print time",domain:["sensor"]},{name:"elapsed",label:"Current print time",domain:["sensor"]},{name:"end_time",label:"End time",domain:["sensor"]},{name:"layer",label:"Current layer",domain:["sensor"]},{name:"total_layers",label:"Total layers",domain:["sensor"]},{name:"file",label:"File name",domain:["sensor"]},{name:"error",label:"Print error",domain:["sensor"]},{name:"error_reason",label:"Error status reason",domain:["sensor"]},{name:"vat_temp",label:"Vat temperature",domain:["sensor"]},{name:"vat_target",label:"Target vat temperature",domain:["sensor"]},{name:"vat_heating",label:"Vat heating",domain:["binary_sensor"]},{name:"uv_temp",label:"UV LED temperature",domain:["sensor"]},{name:"film",label:"Release film",domain:["sensor"]},{name:"film_max",label:"Release film max",domain:["sensor"]},{name:"pause",label:"Pause button",domain:["button"]},{name:"resume",label:"Resume button",domain:["button"]},{name:"stop",label:"Stop button",domain:["button"]},{name:"firmware",label:"Firmware update",domain:["binary_sensor","update"]},{name:"cover",label:"Cover image",domain:["image"]},{name:"camera",label:"Chamber camera",domain:["camera"]}],extra:[{name:"layer_height",selector:{number:{min:.01,max:.2,step:.005,mode:"box",unit_of_measurement:"mm"}}},{name:"resin_color",selector:{color_rgb:{}}}],labels:{device:"Printer",layer_height:"Layer height",resin_color:"Resin colour"},helpers:{layer_height:"What your prints are sliced at, so the print under the plate is as tall as the real one. 0.05 mm if empty.",resin_color:"The colour the print is drawn in. ELEGOO\u2019s standard grey if empty."}}},{type:"door-lock-card",ctor:W8,name:"Door Lock",description:"Animated smart lock: a Level Lock Pro or Lock+, Schlage Encode Plus (Century or Camelot) or generic deadbolt rendered in any finish, outside or inside, or your own pictures for each state.",editor:U8}];for(let C of Ms){let i=customElements.get(C.type);i?i!==C.ctor&&console.warn(`[animated-appliances] custom:${C.type} is already defined by another dashboard resource, so that one is used. Remove it to use the card from Animated Appliances.`):customElements.define(C.type,C.ctor);let e=`${C.type}-editor`;typeof C.editor=="function"?customElements.get(e)||customElements.define(e,C.editor):xi(e,C.editor),window.customCards=window.customCards||[],window.customCards.some(t=>t.type===C.type)||window.customCards.push({type:C.type,name:C.name,description:C.description,preview:!0,documentationURL:"https://github.com/kedube/ha-animated-appliances"})}console.info("%c ANIMATED APPLIANCES %c 1.12 ","color:#fff;background:#3d8bfd;font-weight:700;border-radius:4px 0 0 4px;padding:2px 4px","color:#3d8bfd;background:#eef4ff;border-radius:0 4px 4px 0;padding:2px 4px");
