/*! ha-animated-appliances 1.02 | AGPL-3.0-only | https://github.com/kedube/ha-animated-appliances */
var q0=globalThis,Q0=q0.ShadowRoot&&(q0.ShadyCSS===void 0||q0.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,L7=Symbol(),d9=new WeakMap,E5=class{constructor(t,C,e){if(this._$cssResult$=!0,e!==L7)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=C}get styleSheet(){let t=this.o,C=this.t;if(Q0&&t===void 0){let e=C!==void 0&&C.length===1;e&&(t=d9.get(C)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&d9.set(C,t))}return t}toString(){return this.cssText}},p1=V=>new E5(typeof V=="string"?V:V+"",void 0,L7),D=(V,...t)=>{let C=V.length===1?V[0]:t.reduce((e,H,r)=>e+(L=>{if(L._$cssResult$===!0)return L.cssText;if(typeof L=="number")return L;throw Error("Value passed to 'css' function must be a 'css' function result: "+L+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(H)+V[r+1],V[0]);return new E5(C,V,L7)},l9=(V,t)=>{if(Q0)V.adoptedStyleSheets=t.map(C=>C instanceof CSSStyleSheet?C:C.styleSheet);else for(let C of t){let e=document.createElement("style"),H=q0.litNonce;H!==void 0&&e.setAttribute("nonce",H),e.textContent=C.cssText,V.appendChild(e)}},i7=Q0?V=>V:V=>V instanceof CSSStyleSheet?(t=>{let C="";for(let e of t.cssRules)C+=e.cssText;return p1(C)})(V):V;var{is:le,defineProperty:pe,getOwnPropertyDescriptor:Ae,getOwnPropertyNames:me,getOwnPropertySymbols:ce,getPrototypeOf:ue}=Object,K0=globalThis,p9=K0.trustedTypes,ve=p9?p9.emptyScript:"",xe=K0.reactiveElementPolyfillSupport,I5=(V,t)=>V,o7={toAttribute(V,t){switch(t){case Boolean:V=V?ve:null;break;case Object:case Array:V=V==null?V:JSON.stringify(V)}return V},fromAttribute(V,t){let C=V;switch(t){case Boolean:C=V!==null;break;case Number:C=V===null?null:Number(V);break;case Object:case Array:try{C=JSON.parse(V)}catch{C=null}}return C}},m9=(V,t)=>!le(V,t),A9={attribute:!0,type:String,converter:o7,reflect:!1,useDefault:!1,hasChanged:m9};Symbol.metadata??=Symbol("metadata"),K0.litPropertyMetadata??=new WeakMap;var j1=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,C=A9){if(C.state&&(C.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((C=Object.create(C)).wrapped=!0),this.elementProperties.set(t,C),!C.noAccessor){let e=Symbol(),H=this.getPropertyDescriptor(t,e,C);H!==void 0&&pe(this.prototype,t,H)}}static getPropertyDescriptor(t,C,e){let{get:H,set:r}=Ae(this.prototype,t)??{get(){return this[C]},set(L){this[C]=L}};return{get:H,set(L){let i=H?.call(this);r?.call(this,L),this.requestUpdate(t,i,e)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??A9}static _$Ei(){if(this.hasOwnProperty(I5("elementProperties")))return;let t=ue(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(I5("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(I5("properties"))){let C=this.properties,e=[...me(C),...ce(C)];for(let H of e)this.createProperty(H,C[H])}let t=this[Symbol.metadata];if(t!==null){let C=litPropertyMetadata.get(t);if(C!==void 0)for(let[e,H]of C)this.elementProperties.set(e,H)}this._$Eh=new Map;for(let[C,e]of this.elementProperties){let H=this._$Eu(C,e);H!==void 0&&this._$Eh.set(H,C)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let C=[];if(Array.isArray(t)){let e=new Set(t.flat(1/0).reverse());for(let H of e)C.unshift(i7(H))}else t!==void 0&&C.push(i7(t));return C}static _$Eu(t,C){let e=C.attribute;return e===!1?void 0:typeof e=="string"?e:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,C=this.constructor.elementProperties;for(let e of C.keys())this.hasOwnProperty(e)&&(t.set(e,this[e]),delete this[e]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return l9(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,C,e){this._$AK(t,e)}_$ET(t,C){let e=this.constructor.elementProperties.get(t),H=this.constructor._$Eu(t,e);if(H!==void 0&&e.reflect===!0){let r=(e.converter?.toAttribute!==void 0?e.converter:o7).toAttribute(C,e.type);this._$Em=t,r==null?this.removeAttribute(H):this.setAttribute(H,r),this._$Em=null}}_$AK(t,C){let e=this.constructor,H=e._$Eh.get(t);if(H!==void 0&&this._$Em!==H){let r=e.getPropertyOptions(H),L=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:o7;this._$Em=H;let i=L.fromAttribute(C,r.type);this[H]=i??this._$Ej?.get(H)??i,this._$Em=null}}requestUpdate(t,C,e,H=!1,r){if(t!==void 0){let L=this.constructor;if(H===!1&&(r=this[t]),e??=L.getPropertyOptions(t),!((e.hasChanged??m9)(r,C)||e.useDefault&&e.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(L._$Eu(t,e))))return;this.C(t,C,e)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,C,{useDefault:e,reflect:H,wrapped:r},L){e&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,L??C??this[t]),r!==!0||L!==void 0)||(this._$AL.has(t)||(this.hasUpdated||e||(C=void 0),this._$AL.set(t,C)),H===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(C){Promise.reject(C)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[H,r]of this._$Ep)this[H]=r;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[H,r]of e){let{wrapped:L}=r,i=this[H];L!==!0||this._$AL.has(H)||i===void 0||this.C(H,void 0,r,i)}}let t=!1,C=this._$AL;try{t=this.shouldUpdate(C),t?(this.willUpdate(C),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(C)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(C)}willUpdate(t){}_$AE(t){this._$EO?.forEach(C=>C.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(C=>this._$ET(C,this[C])),this._$EM()}updated(t){}firstUpdated(t){}};j1.elementStyles=[],j1.shadowRootOptions={mode:"open"},j1[I5("elementProperties")]=new Map,j1[I5("finalized")]=new Map,xe?.({ReactiveElement:j1}),(K0.reactiveElementVersions??=[]).push("2.1.2");var p7=globalThis,c9=V=>V,j0=p7.trustedTypes,u9=j0?j0.createPolicy("lit-html",{createHTML:V=>V}):void 0,Z9="$lit$",M2=`lit$${Math.random().toFixed(9).slice(2)}$`,S9="?"+M2,fe=`<${S9}>`,O2=document,G5=()=>O2.createComment(""),W5=V=>V===null||typeof V!="object"&&typeof V!="function",A7=Array.isArray,he=V=>A7(V)||typeof V?.[Symbol.iterator]=="function",a7=`[ 	
\f\r]`,N5=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,v9=/-->/g,x9=/>/g,$2=RegExp(`>|${a7}(?:([^\\s"'>=/]+)(${a7}*=${a7}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),f9=/'/g,h9=/"/g,y9=/^(?:script|style|textarea|title)$/i,m7=V=>(t,...C)=>({_$litType$:V,strings:t,values:C}),c=m7(1),x=m7(2),ZV=m7(3),k2=Symbol.for("lit-noChange"),g=Symbol.for("lit-nothing"),g9=new WeakMap,_2=O2.createTreeWalker(O2,129);function b9(V,t){if(!A7(V)||!V.hasOwnProperty("raw"))throw Error("invalid template strings array");return u9!==void 0?u9.createHTML(t):t}var ge=(V,t)=>{let C=V.length-1,e=[],H,r=t===2?"<svg>":t===3?"<math>":"",L=N5;for(let i=0;i<C;i++){let o=V[i],a,M,n=-1,s=0;for(;s<o.length&&(L.lastIndex=s,M=L.exec(o),M!==null);)s=L.lastIndex,L===N5?M[1]==="!--"?L=v9:M[1]!==void 0?L=x9:M[2]!==void 0?(y9.test(M[2])&&(H=RegExp("</"+M[2],"g")),L=$2):M[3]!==void 0&&(L=$2):L===$2?M[0]===">"?(L=H??N5,n=-1):M[1]===void 0?n=-2:(n=L.lastIndex-M[2].length,a=M[1],L=M[3]===void 0?$2:M[3]==='"'?h9:f9):L===h9||L===f9?L=$2:L===v9||L===x9?L=N5:(L=$2,H=void 0);let d=L===$2&&V[i+1].startsWith("/>")?" ":"";r+=L===N5?o+fe:n>=0?(e.push(a),o.slice(0,n)+Z9+o.slice(n)+M2+d):o+M2+(n===-2?i:d)}return[b9(V,r+(V[C]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),e]},z5=class V{constructor({strings:t,_$litType$:C},e){let H;this.parts=[];let r=0,L=0,i=t.length-1,o=this.parts,[a,M]=ge(t,C);if(this.el=V.createElement(a,e),_2.currentNode=this.el.content,C===2||C===3){let n=this.el.content.firstChild;n.replaceWith(...n.childNodes)}for(;(H=_2.nextNode())!==null&&o.length<i;){if(H.nodeType===1){if(H.hasAttributes())for(let n of H.getAttributeNames())if(n.endsWith(Z9)){let s=M[L++],d=H.getAttribute(n).split(M2),l=/([.?@])?(.*)/.exec(s);o.push({type:1,index:r,name:l[2],strings:d,ctor:l[1]==="."?n7:l[1]==="?"?s7:l[1]==="@"?d7:s5}),H.removeAttribute(n)}else n.startsWith(M2)&&(o.push({type:6,index:r}),H.removeAttribute(n));if(y9.test(H.tagName)){let n=H.textContent.split(M2),s=n.length-1;if(s>0){H.textContent=j0?j0.emptyScript:"";for(let d=0;d<s;d++)H.append(n[d],G5()),_2.nextNode(),o.push({type:2,index:++r});H.append(n[s],G5())}}}else if(H.nodeType===8)if(H.data===S9)o.push({type:2,index:r});else{let n=-1;for(;(n=H.data.indexOf(M2,n+1))!==-1;)o.push({type:7,index:r}),n+=M2.length-1}r++}}static createElement(t,C){let e=O2.createElement("template");return e.innerHTML=t,e}};function n5(V,t,C=V,e){if(t===k2)return t;let H=e!==void 0?C._$Co?.[e]:C._$Cl,r=W5(t)?void 0:t._$litDirective$;return H?.constructor!==r&&(H?._$AO?.(!1),r===void 0?H=void 0:(H=new r(V),H._$AT(V,C,e)),e!==void 0?(C._$Co??=[])[e]=H:C._$Cl=H),H!==void 0&&(t=n5(V,H._$AS(V,t.values),H,e)),t}var M7=class{constructor(t,C){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=C}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:C},parts:e}=this._$AD,H=(t?.creationScope??O2).importNode(C,!0);_2.currentNode=H;let r=_2.nextNode(),L=0,i=0,o=e[0];for(;o!==void 0;){if(L===o.index){let a;o.type===2?a=new U5(r,r.nextSibling,this,t):o.type===1?a=new o.ctor(r,o.name,o.strings,this,t):o.type===6&&(a=new l7(r,this,t)),this._$AV.push(a),o=e[++i]}L!==o?.index&&(r=_2.nextNode(),L++)}return _2.currentNode=O2,H}p(t){let C=0;for(let e of this._$AV)e!==void 0&&(e.strings!==void 0?(e._$AI(t,e,C),C+=e.strings.length-2):e._$AI(t[C])),C++}},U5=class V{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,C,e,H){this.type=2,this._$AH=g,this._$AN=void 0,this._$AA=t,this._$AB=C,this._$AM=e,this.options=H,this._$Cv=H?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,C=this._$AM;return C!==void 0&&t?.nodeType===11&&(t=C.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,C=this){t=n5(this,t,C),W5(t)?t===g||t==null||t===""?(this._$AH!==g&&this._$AR(),this._$AH=g):t!==this._$AH&&t!==k2&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):he(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==g&&W5(this._$AH)?this._$AA.nextSibling.data=t:this.T(O2.createTextNode(t)),this._$AH=t}$(t){let{values:C,_$litType$:e}=t,H=typeof e=="number"?this._$AC(t):(e.el===void 0&&(e.el=z5.createElement(b9(e.h,e.h[0]),this.options)),e);if(this._$AH?._$AD===H)this._$AH.p(C);else{let r=new M7(H,this),L=r.u(this.options);r.p(C),this.T(L),this._$AH=r}}_$AC(t){let C=g9.get(t.strings);return C===void 0&&g9.set(t.strings,C=new z5(t)),C}k(t){A7(this._$AH)||(this._$AH=[],this._$AR());let C=this._$AH,e,H=0;for(let r of t)H===C.length?C.push(e=new V(this.O(G5()),this.O(G5()),this,this.options)):e=C[H],e._$AI(r),H++;H<C.length&&(this._$AR(e&&e._$AB.nextSibling,H),C.length=H)}_$AR(t=this._$AA.nextSibling,C){for(this._$AP?.(!1,!0,C);t!==this._$AB;){let e=c9(t).nextSibling;c9(t).remove(),t=e}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},s5=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,C,e,H,r){this.type=1,this._$AH=g,this._$AN=void 0,this.element=t,this.name=C,this._$AM=H,this.options=r,e.length>2||e[0]!==""||e[1]!==""?(this._$AH=Array(e.length-1).fill(new String),this.strings=e):this._$AH=g}_$AI(t,C=this,e,H){let r=this.strings,L=!1;if(r===void 0)t=n5(this,t,C,0),L=!W5(t)||t!==this._$AH&&t!==k2,L&&(this._$AH=t);else{let i=t,o,a;for(t=r[0],o=0;o<r.length-1;o++)a=n5(this,i[e+o],C,o),a===k2&&(a=this._$AH[o]),L||=!W5(a)||a!==this._$AH[o],a===g?t=g:t!==g&&(t+=(a??"")+r[o+1]),this._$AH[o]=a}L&&!H&&this.j(t)}j(t){t===g?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},n7=class extends s5{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===g?void 0:t}},s7=class extends s5{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==g)}},d7=class extends s5{constructor(t,C,e,H,r){super(t,C,e,H,r),this.type=5}_$AI(t,C=this){if((t=n5(this,t,C,0)??g)===k2)return;let e=this._$AH,H=t===g&&e!==g||t.capture!==e.capture||t.once!==e.once||t.passive!==e.passive,r=t!==g&&(e===g||H);H&&this.element.removeEventListener(this.name,this,e),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},l7=class{constructor(t,C,e){this.element=t,this.type=6,this._$AN=void 0,this._$AM=C,this.options=e}get _$AU(){return this._$AM._$AU}_$AI(t){n5(this,t)}};var Ze=p7.litHtmlPolyfillSupport;Ze?.(z5,U5),(p7.litHtmlVersions??=[]).push("3.3.3");var w9=(V,t,C)=>{let e=C?.renderBefore??t,H=e._$litPart$;if(H===void 0){let r=C?.renderBefore??null;e._$litPart$=H=new U5(t.insertBefore(G5(),r),r,void 0,C??{})}return H._$AI(V),H};var c7=globalThis,v1=class extends j1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let C=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=w9(C,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return k2}};v1._$litElement$=!0,v1.finalized=!0,c7.litElementHydrateSupport?.({LitElement:v1});var Se=c7.litElementPolyfillSupport;Se?.({LitElement:v1});(c7.litElementVersions??=[]).push("4.2.2");function R(V,t="icon"){return c`<svg class=${t} viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d=${V}></path></svg>`}var q5=(V,t,C)=>Math.min(C,Math.max(t,V));function $9(V,t){customElements.get(V)||customElements.define(V,t)}var Q5=class extends v1{constructor(){super();this.onDown=C=>{if(this.disabled)return;let e=C.currentTarget;e.setPointerCapture(C.pointerId);let H=C.clientX,r=C.clientY,L=C.pointerType==="mouse",i=n=>{if(!L){if(Math.abs(n.clientY-r)>8&&Math.abs(n.clientY-r)>Math.abs(n.clientX-H)){a(!1);return}Math.abs(n.clientX-H)>4&&(L=!0)}L&&(this._drag=this.valueAt(n.clientX),this.emit("value-changing",this._drag))},o=n=>{this._drag=this.valueAt(n.clientX),a(!0)},a=n=>{e.removeEventListener("pointermove",i),e.removeEventListener("pointerup",o),e.removeEventListener("pointercancel",M),n&&this._drag!==void 0&&this._drag!==this.value&&(this.value=this._drag,this.emit("value-changed",this._drag)),this._drag=void 0},M=()=>a(!1);e.addEventListener("pointermove",i),e.addEventListener("pointerup",o),e.addEventListener("pointercancel",M),L&&(this._drag=this.valueAt(C.clientX),this.emit("value-changing",this._drag))};this.onKey=C=>{let e=Math.max(this.step,(this.max-this.min)/10),H={ArrowRight:this.step,ArrowUp:this.step,ArrowLeft:-this.step,ArrowDown:-this.step,PageUp:e,PageDown:-e},r;C.key in H?r=this.value+H[C.key]:C.key==="Home"?r=this.min:C.key==="End"&&(r=this.max),r!==void 0&&(C.preventDefault(),r=q5(Math.round(r/this.step)*this.step,this.min,this.max),r!==this.value&&(this.value=r,this.emit("value-changed",r)))};this.min=0,this.max=100,this.step=1,this.value=0,this.segments=!1,this.disabled=!1,this.label="",this.unit="",this.inline=!1,this.novalue=!1,this._drag=void 0}get shown(){return this._drag??this.value}frac(C){return this.max===this.min?0:(q5(C,this.min,this.max)-this.min)/(this.max-this.min)}valueAt(C){let e=this.renderRoot.querySelector(".track").getBoundingClientRect(),H=q5((C-e.left)/e.width,0,1);if(this.segments){let L=Math.round((this.max-this.min)/this.step)+1,i=q5(Math.floor(H*L),0,L-1);return this.min+i*this.step}let r=this.min+H*(this.max-this.min);return q5(Math.round(r/this.step)*this.step,this.min,this.max)}emit(C,e){this.dispatchEvent(new CustomEvent(C,{detail:{value:e},bubbles:!0,composed:!0}))}render(){let C=this.shown,e=this.frac(C),H=r=>this.step<1?r.toFixed(1):String(Math.round(r));if(this.segments){let r=Math.round((this.max-this.min)/this.step)+1,L=Array.from({length:r},(i,o)=>this.min+o*this.step);return c`<div
        class="track seg-track ${this._drag!==void 0?"dragging":""}"
        role="slider"
        tabindex="0"
        aria-label=${this.label}
        aria-valuemin=${this.min}
        aria-valuemax=${this.max}
        aria-valuenow=${C}
        @pointerdown=${this.onDown}
        @keydown=${this.onKey}
      >
        <div class="segs">
          ${L.map(i=>c`<div class="seg ${i<=C?"on":""} ${i===C?"cur":""}"></div>`)}
        </div>
      </div>`}return c`<div
      class="track ${this._drag!==void 0?"dragging":""}"
      role="slider"
      tabindex="0"
      aria-label=${this.label}
      aria-valuemin=${this.min}
      aria-valuemax=${this.max}
      aria-valuenow=${C}
      @pointerdown=${this.onDown}
      @keydown=${this.onKey}
    >
      <div class="fill" style="width:${(e*100).toFixed(2)}%"></div>
      ${this.marker!==void 0&&!Number.isNaN(this.marker)?c`<div class="marker" style="left:${(this.frac(this.marker)*100).toFixed(2)}%"></div>`:g}
      <div class="thumb" style="left:${(e*100).toFixed(2)}%"></div>
      <div class="text">
        <span>${this.inline?this.label:""}</span><span class="v">${this.novalue&&this._drag===void 0?"":`${H(C)}${this.unit}`}</span>
      </div>
    </div>`}willUpdate(C){C.has("value")&&this._drag}};Q5.properties={min:{type:Number},max:{type:Number},step:{type:Number},value:{type:Number},marker:{type:Number},segments:{type:Boolean},disabled:{type:Boolean,reflect:!0},label:{type:String},unit:{type:String},inline:{type:Boolean},novalue:{type:Boolean},_drag:{state:!0}},Q5.styles=D`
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
  `;$9("aa-slider",Q5);var K5=class extends v1{constructor(){super(),this.options=[],this.value="",this.disabled=!1,this.label=""}render(){let t=this.options.length||1,C=this.options.findIndex(e=>e.value===this.value);return c`<div class="wrap" role="radiogroup" aria-label=${this.label}>
      ${C>=0?c`<div
            class="hl"
            style="left:calc(4px + (100% - 8px) * ${C} / ${t});width:calc((100% - 8px) / ${t} - 2px)"
          ></div>`:g}
      ${this.options.map(e=>c`<button
          class=${e.value===this.value?"sel":""}
          role="radio"
          aria-checked=${e.value===this.value?"true":"false"}
          ?disabled=${e.disabled}
          title=${e.label}
          @click=${()=>this.pick(e.value)}
        >
          ${e.icon?x`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d=${e.icon}></path></svg>`:g}
          <span>${e.label}</span>
        </button>`)}
    </div>`}pick(t){t!==this.value&&(this.value=t,this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:t},bubbles:!0,composed:!0})))}};K5.properties={options:{attribute:!1},value:{type:String},disabled:{type:Boolean,reflect:!0},label:{type:String}},K5.styles=D`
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
  `;$9("aa-segmented",K5);var _9;async function ye(){customElements.get("ha-form")||(_9??=(async()=>{try{await(await(await window.loadCardHelpers?.())?.createCardElement({type:"entities",entities:[]}))?.constructor?.getConfigElement?.()}catch{}})(),await _9)}var be={device:"Device",entity:"Primary entity (optional, instead of device)",name:"Name (optional)",show_header:"Show header",show_stats:"Show readouts",show_controls:"Show controls",animations:"Animations",demo:"Demo mode (simulated data)",stage_tap:"Tapping the appliance",layout:"Layout",entities:"Entity overrides"};function O9(V,t){if(customElements.get(V))return;class C extends v1{constructor(){super();this.computeLabel=r=>t.roles.find(i=>i.name===r.name)?.label??t.labels?.[r.name]??be[r.name]??r.title??r.name;this.computeHelper=r=>t.helpers?.[r.name];this.changed=r=>{r.stopPropagation();let L={...r.detail.value},i={show_header:!0,show_stats:!0,show_controls:!0,animations:!0,stage_tap:"more-info",demo:!1};for(let[o,a]of Object.entries(i))L[o]===a&&delete L[o];if(L.entities){let o=Object.fromEntries(Object.entries(L.entities).filter(([,a])=>!!a));Object.keys(o).length?L.entities=o:delete L.entities}L.name||delete L.name,this._config=L,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:L},bubbles:!0,composed:!0}))};this._ready=!!customElements.get("ha-form"),this._ready||ye().then(()=>this._ready=!0)}setConfig(r){this._config=r}schema(){return[{name:"device",selector:{device:{filter:t.integrations.map(L=>({integration:L}))}}},{name:"name",selector:{text:{}}},{type:"grid",name:"",schema:[{name:"show_header",selector:{boolean:{}}},{name:"show_stats",selector:{boolean:{}}},{name:"show_controls",selector:{boolean:{}}},{name:"animations",selector:{boolean:{}}}]},{name:"stage_tap",selector:{select:{mode:"dropdown",options:[{value:"more-info",label:"Open details"},{value:"toggle",label:"Toggle power"},{value:"none",label:"Nothing"}]}}},...t.extra??[],{type:"expandable",name:"entities",title:"Entity overrides (only if auto-detection picks the wrong one)",schema:t.roles.map(L=>({name:L.name,selector:{entity:{domain:L.domain}}}))},{name:"demo",selector:{boolean:{}}}]}render(){if(!this.hass||!this._config)return g;if(!this._ready)return c`<div class="hint">Loading editor…</div>`;let r={show_header:!0,show_stats:!0,show_controls:!0,animations:!0,stage_tap:"more-info",...this._config};return c`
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
      `}}C.properties={hass:{attribute:!1},_config:{state:!0},_ready:{state:!0}},C.styles=D`
      .hint {
        color: var(--secondary-text-color);
        font-size: 0.85rem;
        margin: 4px 0 12px;
      }
    `,customElements.define(V,C)}var we="unavailable",$e="unknown";function C1(V){return!!V&&V.state!==we&&V.state!==$e}function k9(V,t){let[C,e]=t.split(".",2);return{entityId:t,domain:C,objectId:e??"",reg:V.entities?.[t],state:V.states[t]}}function T9(V,t){if(t.device&&V.devices?.[t.device])return t.device;if(t.entity)return V.entities?.[t.entity]?.device_id}function Z1(V,t){let C=[];for(let e of Object.values(V.entities??{}))e.device_id===t&&V.states[e.entity_id]&&C.push(k9(V,e.entity_id));return C}function u7(V,t){let C=t.split(".",2)[1];return C?Object.keys(V.states).filter(e=>e.split(".",2)[1]?.startsWith(C)).map(e=>k9(V,e)):[]}function _e(V,t){if(!t.domains.includes(V.domain)||t.platforms&&V.reg?.platform&&!t.platforms.includes(V.reg.platform)||t.filter&&!t.filter(V))return 0;let C=0,e=V.reg?.translation_key;e&&t.keys?.includes(e)&&(C+=100);let H=V.state?.attributes.device_class;H&&t.deviceClasses?.includes(H)&&(C+=30),t.patterns?.some(i=>i.test(V.objectId))&&(C+=40);let r=V.reg?.name??V.state?.attributes.friendly_name??"";r&&t.names?.some(i=>i.test(r))&&(C+=20);let L=V.state?.attributes.unit_of_measurement;return C>0&&L&&t.units?.includes(L)&&(C+=5),C===0&&t.anyOfDomain&&(C=1),C>0&&V.reg?.hidden&&(C-=2),C}function v7(V,t,C,e={}){let H={},r=new Set;for(let[L,i]of Object.entries(e))i&&(H[L]=i,r.add(i));for(let L of Object.keys(C)){if(H[L])continue;let i=C[L],o,a=0;for(let M of t){if(!i.shared&&r.has(M.entityId))continue;let n=_e(M,i);n>a&&(o=M,a=n)}o&&(H[L]=o.entityId,i.shared||r.add(o.entityId))}return H}function Y1(V,t,C){let e=new Map;for(let r of Object.values(V.entities??{}))!r.device_id||!r.platform||!t.includes(r.platform)||e.set(r.device_id,!0);let H=[];for(let r of e.keys()){let L=V.devices?.[r];if(!L)continue;let i={manufacturer:(L.manufacturer??"").toLowerCase(),model:(L.model??"").toLowerCase(),modelId:(L.model_id??"").toLowerCase(),name:(L.name_by_user??L.name??"").toLowerCase()};C(i)&&H.push(r)}return H}function P9(V,t){if(!t)return;let C=V.devices?.[t];return C&&(C.name_by_user||C.name)||void 0}var X0=new Set,J0=0,Y0=0;function R9(V){let t=Y0?Math.min((V-Y0)/1e3,.1):.016666666666666666;Y0=V;for(let C of X0)try{C(t,V)}catch(e){console.error("[animated-appliances] frame error",e)}J0=X0.size?requestAnimationFrame(R9):0,J0||(Y0=0)}function B9(V){return X0.add(V),J0||(J0=requestAnimationFrame(R9)),()=>{X0.delete(V)}}var F9=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,C3=class{constructor(t,C){this.el=t;this.cb=C;this.inView=!1;this.onDoc=()=>this.emit();this.visible=!1}start(){if(typeof IntersectionObserver>"u"){this.inView=!0,this.emit();return}this.io=new IntersectionObserver(t=>{for(let C of t)this.inView=C.isIntersecting;this.emit()},{rootMargin:"64px"}),this.io.observe(this.el),document.addEventListener("visibilitychange",this.onDoc)}stop(){this.io?.disconnect(),this.io=void 0,document.removeEventListener("visibilitychange",this.onDoc),this.inView=!1,this.emit()}emit(){let t=this.inView&&document.visibilityState!=="hidden";t!==this.visible&&(this.visible=t,this.cb(t))}},e3=class{constructor(t=0,C=6){this.speed=C;this.value=t}step(t,C){let e=1-Math.exp(-this.speed*C);return this.value+=(t-this.value)*e,Math.abs(t-this.value)<1e-4&&(this.value=t),this.value}};function X1(V,t=0){let C=Math.floor(V),e=V-C,H=L=>{let i=Math.sin((L+t*57.13)*127.1)*43758.5453;return i-Math.floor(i)},r=e*e*(3-2*e);return(H(C)*(1-r)+H(C+1)*r)*2-1}var x7=class{constructor(t){this.cfg=t;this.particles=[];this.carry=0}},D9=new Map;function Oe(V,t){let C=`${t}|${V}`,e=D9.get(C);if(e)return e;e=document.createElement("canvas");let H=64;e.width=e.height=H;let r=e.getContext("2d");if(t==="drop"){let L=r.createRadialGradient(H*.42,H*.4,1,H/2,H/2,H/2);L.addColorStop(0,"rgba(255,255,255,0.95)"),L.addColorStop(.25,`rgba(${V},0.9)`),L.addColorStop(.85,`rgba(${V},0.55)`),L.addColorStop(1,`rgba(${V},0)`),r.fillStyle=L,r.beginPath(),r.arc(H/2,H/2,H/2,0,Math.PI*2),r.fill()}else{let L=r.createRadialGradient(H/2,H/2,0,H/2,H/2,H/2),i=t==="puff";L.addColorStop(0,`rgba(${V},1)`),L.addColorStop(i?.35:.5,`rgba(${V},${i?.55:.8})`),L.addColorStop(i?.7:.85,`rgba(${V},${i?.18:.2})`),L.addColorStop(1,`rgba(${V},0)`),r.fillStyle=L,r.fillRect(0,0,H,H)}return D9.set(C,e),e}var D1=(V,t)=>V+Math.random()*(t-V),H3=class{constructor(t,C,e){this.canvas=t;this.vbW=C;this.vbH=e;this.emitters=new Map;this.scale=1;this.dpr=1;this.time=0;this.ctx=t.getContext("2d"),this.resize()}resize(){let t=this.canvas.getBoundingClientRect();this.dpr=Math.min(window.devicePixelRatio||1,2);let C=Math.max(1,Math.round(t.width*this.dpr)),e=Math.max(1,Math.round(t.height*this.dpr));this.canvas.width!==C&&(this.canvas.width=C),this.canvas.height!==e&&(this.canvas.height=e),this.scale=C/this.vbW,this.vbH}set(t,C){let e=this.emitters.get(t);if(!C){e&&(e.cfg={...e.cfg,rate:0});return}e?e.cfg=C:this.emitters.set(t,new x7(C))}get active(){for(let t of this.emitters.values())if(t.cfg.rate>0||t.particles.length)return!0;return!1}clear(){for(let t of this.emitters.values())t.particles.length=0;this.draw()}burst(t,C=1,e){let H=this.emitters.get(t);if(!H)return;let r=H.cfg;for(let L=0;L<C;L++){let i=r.angle+D1(-(r.cone??0),r.cone??0),o=D1(r.speed[0],r.speed[1]);H.particles.push({x:(e?.x??r.x)+D1(-(r.spreadX??0),r.spreadX??0),y:(e?.y??r.y)+D1(-(r.spreadY??0),r.spreadY??0),vx:Math.cos(i)*o,vy:Math.sin(i)*o,age:0,life:D1(r.life[0],r.life[1]),seed:Math.random()*1e3})}}prewarm(t,C=1/30){for(let e=0;e<t;e+=C)this.update(C)}update(t){this.time+=t;for(let C of this.emitters.values()){let e=C.cfg;for(C.carry+=e.rate*t;C.carry>=1;){C.carry-=1;let a=e.angle+D1(-(e.cone??0),e.cone??0),M=D1(e.speed[0],e.speed[1]);C.particles.push({x:e.x+D1(-(e.spreadX??0),e.spreadX??0),y:e.y+D1(-(e.spreadY??0),e.spreadY??0),vx:Math.cos(a)*M,vy:Math.sin(a)*M,age:0,life:D1(e.life[0],e.life[1]),seed:Math.random()*1e3})}let H=e.drag??0,r=e.gravity?.[0]??0,L=e.gravity?.[1]??0,i=e.turbulence??0,o=[];for(let a of C.particles){if(a.age+=t,a.age>=a.life)continue;let M=Math.max(0,1-H*t);a.vx=a.vx*M+r*t,a.vy=a.vy*M+L*t,i&&(a.vx+=X1(this.time*.9+a.seed,1)*i*t*4,a.vy+=X1(this.time*.7+a.seed,2)*i*t*1.5),a.x+=a.vx*t,a.y+=a.vy*t,!(e.floorY!==void 0&&a.y>e.floorY)&&o.push(a)}C.particles=o}}draw(){let t=this.ctx;if(!t)return;t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,this.canvas.width,this.canvas.height);let C=this.scale;for(let e of this.emitters.values()){let H=e.cfg;if(!e.particles.length)continue;if(t.save(),H.clip&&(t.beginPath(),t.rect(H.clip[0]*C,H.clip[1]*C,H.clip[2]*C,H.clip[3]*C),t.clip()),H.clipPath&&(t.setTransform(C,0,0,C,0,0),t.clip(H.clipPath),t.setTransform(1,0,0,1,0,0)),H.clipOut){let L=new Path2D;L.rect(-1e5,-1e5,2e5,2e5),L.addPath(H.clipOut),t.setTransform(C,0,0,C,0,0),t.clip(L,"evenodd"),t.setTransform(1,0,0,1,0,0)}t.globalCompositeOperation=H.blend??"source-over";let r=H.fadeIn??.15;if(H.kind==="ring"){let L=H.squash??1,i=(H.width??.8)*C;for(let o of e.particles){let a=o.age/o.life,M=H.alpha*(a<r?a/r:Math.pow(1-(a-r)/(1-r),1.6));if(M<=.004)continue;let n=(H.size[0]+(H.size[1]-H.size[0])*(1-Math.pow(1-a,2)))*C;t.lineWidth=i,t.strokeStyle=`rgba(${H.color},${Math.min(1,M).toFixed(3)})`,t.beginPath(),t.ellipse(o.x*C,o.y*C,n,n*L,0,0,Math.PI*2),t.stroke(),n>i*3&&(t.strokeStyle=`rgba(0,0,0,${Math.min(1,M*.35).toFixed(3)})`,t.beginPath(),t.ellipse(o.x*C,o.y*C,n-i*1.6,(n-i*1.6)*L,0,0,Math.PI*2),t.stroke())}}else if(H.kind==="streak"){t.lineCap="round";for(let L of e.particles){let i=L.age/L.life,o=H.alpha*(i<r?i/r:1-(i-r)/(1-r));if(o<=.004)continue;let a=H.trail??.11,M=(H.size[0]+(H.size[1]-H.size[0])*i)*C,n=L.x*C,s=L.y*C,d=(L.x-L.vx*a)*C,l=(L.y-L.vy*a)*C,A=t.createLinearGradient(d,l,n,s);A.addColorStop(0,`rgba(${H.color},0)`),A.addColorStop(1,`rgba(${H.color},${Math.min(1,o).toFixed(3)})`),t.strokeStyle=A,t.lineWidth=Math.max(.6,M),t.beginPath(),t.moveTo(d,l),t.lineTo(n,s),t.stroke()}}else{let L=Oe(H.color,H.kind);for(let i of e.particles){let o=i.age/i.life,a=H.alpha*(o<r?o/r:Math.pow(1-(o-r)/(1-r),1.2));if(a<=.003)continue;let M=(H.size[0]+(H.size[1]-H.size[0])*Math.sqrt(o))*C;if(t.globalAlpha=Math.min(1,a),H.kind==="drop"){let n=Math.min(1.8,1+Math.abs(i.vy)/260);t.drawImage(L,i.x*C-M,i.y*C-M*n,M*2,M*2*n)}else t.drawImage(L,i.x*C-M,i.y*C-M,M*2,M*2)}t.globalAlpha=1}t.restore()}}};var j=D`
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
`;var t3="M19,18.31V20A2,2 0 0,1 17,22H7A2,2 0 0,1 5,20V16.3C4.54,16.12 3.95,16 3,16A1,1 0 0,1 2,15A1,1 0 0,1 3,14C3.82,14 4.47,14.08 5,14.21V12.3C4.54,12.12 3.95,12 3,12A1,1 0 0,1 2,11A1,1 0 0,1 3,10C3.82,10 4.47,10.08 5,10.21V8.3C4.54,8.12 3.95,8 3,8A1,1 0 0,1 2,7A1,1 0 0,1 3,6C3.82,6 4.47,6.08 5,6.21V4A2,2 0 0,1 7,2H17A2,2 0 0,1 19,4V6.16C20.78,6.47 21.54,7.13 21.71,7.29C22.1,7.68 22.1,8.32 21.71,8.71C21.32,9.1 20.8,9.09 20.29,8.71V8.71C20.29,8.71 19.25,8 17,8C15.74,8 14.91,8.41 13.95,8.9C12.91,9.41 11.74,10 10,10C9.64,10 9.31,10 9,9.96V7.95C9.3,8 9.63,8 10,8C11.26,8 12.09,7.59 13.05,7.11C14.09,6.59 15.27,6 17,6V4H7V20H17V18C18.5,18 18.97,18.29 19,18.31M17,10C15.27,10 14.09,10.59 13.05,11.11C12.09,11.59 11.26,12 10,12C9.63,12 9.3,12 9,11.95V13.96C9.31,14 9.64,14 10,14C11.74,14 12.91,13.41 13.95,12.9C14.91,12.42 15.74,12 17,12C19.25,12 20.29,12.71 20.29,12.71V12.71C20.8,13.1 21.32,13.1 21.71,12.71C22.1,12.32 22.1,11.69 21.71,11.29C21.5,11.08 20.25,10 17,10M17,14C15.27,14 14.09,14.59 13.05,15.11C12.09,15.59 11.26,16 10,16C9.63,16 9.3,16 9,15.95V17.96C9.31,18 9.64,18 10,18C11.74,18 12.91,17.41 13.95,16.9C14.91,16.42 15.74,16 17,16C19.25,16 20.29,16.71 20.29,16.71V16.71C20.8,17.1 21.32,17.1 21.71,16.71C22.1,16.32 22.1,15.69 21.71,15.29C21.5,15.08 20.25,14 17,14Z";var f7="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z";var V3="M16,20H20V16H16M16,14H20V10H16M10,8H14V4H10M16,8H20V4H16M10,14H14V10H10M4,14H8V10H4M4,20H8V16H4M10,20H14V16H10M4,8H8V4H4V8Z";var E9="M7 7.76V16.25H11.08L11.68 15.34C12.84 13.55 14.93 12.75 16.47 12.75C17 12.75 17.45 12.84 17.79 13C18.7 13.41 18.95 14.18 19 14.74C19.08 15.87 18.5 17.03 17.5 17.71C16.6 18.33 14.44 19 11.87 19C10.12 19 7.61 18.69 5.12 17.3C5.41 14.85 6 10.88 7 7.76M7 3C4 7.09 3 18.34 3 18.34C5.9 20.31 9.08 21 11.87 21C14.86 21 17.39 20.21 18.64 19.36C21.64 17.32 21.94 12.71 18.64 11.18C18 10.89 17.26 10.75 16.47 10.75C14.17 10.75 11.5 11.96 10 14.25H9V7.09H11L12 4L7 3Z";var j5="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z";var T2="M12,6V9L16,5L12,1V4A8,8 0 0,0 4,12C4,13.57 4.46,15.03 5.24,16.26L6.7,14.8C6.25,13.97 6,13 6,12A6,6 0 0,1 12,6M18.76,7.74L17.3,9.2C17.74,10.04 18,11 18,12A6,6 0 0,1 12,18V15L8,19L12,23V20A8,8 0 0,0 20,12C20,10.43 19.54,8.97 18.76,7.74Z";var r3="M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.67C6,21.4 6.6,22 7.33,22H16.67A1.33,1.33 0 0,0 18,20.67V5.33C18,4.6 17.4,4 16.67,4Z";var n2="M14 20H6V6H14M14.67 4H13V2H7V4H5.33C4.6 4 4 4.6 4 5.33V20.67C4 21.4 4.6 22 5.33 22H14.67C15.4 22 16 21.4 16 20.67V5.33C16 4.6 15.4 4 14.67 4M21 7H19V13H21V8M21 15H19V17H21V15Z";var h7="M10,21H14A2,2 0 0,1 12,23A2,2 0 0,1 10,21M21,19V20H3V19L5,17V11C5,7.9 7.03,5.17 10,4.29C10,4.19 10,4.1 10,4A2,2 0 0,1 12,2A2,2 0 0,1 14,4C14,4.1 14,4.19 14,4.29C16.97,5.17 19,7.9 19,11V17L21,19M17,11A5,5 0 0,0 12,6A5,5 0 0,0 7,11V18H17V11M19.75,3.19L18.33,4.61C20.04,6.3 21,8.6 21,11H23C23,8.07 21.84,5.25 19.75,3.19M1,11H3C3,8.6 3.96,6.3 5.67,4.61L4.25,3.19C2.16,5.25 1,8.07 1,11Z";var I9="M8,14A3,3 0 0,1 5,17A3,3 0 0,1 2,14C2,13.23 2.29,12.53 2.76,12C2.29,11.47 2,10.77 2,10A3,3 0 0,1 5,7A3,3 0 0,1 8,10C9.33,10.08 10.67,10.17 12,10.17C13.33,10.17 14.67,10.08 16,10A3,3 0 0,1 19,7A3,3 0 0,1 22,10C22,10.77 21.71,11.47 21.24,12C21.71,12.53 22,13.23 22,14A3,3 0 0,1 19,17A3,3 0 0,1 16,14C14.67,13.92 13.33,13.83 12,13.83C10.67,13.83 9.33,13.92 8,14Z";var L3="M15,13H16.5V15.82L18.94,17.23L18.19,18.53L15,16.69V13M19,8H5V19H9.67C9.24,18.09 9,17.07 9,16A7,7 0 0,1 16,9C17.07,9 18.09,9.24 19,9.67V8M5,21C3.89,21 3,20.1 3,19V5C3,3.89 3.89,3 5,3H6V1H8V3H16V1H18V3H19A2,2 0 0,1 21,5V11.1C22.24,12.36 23,14.09 23,16A7,7 0 0,1 16,23C14.09,23 12.36,22.24 11.1,21H5M16,11.15A4.85,4.85 0 0,0 11.15,16C11.15,18.68 13.32,20.85 16,20.85A4.85,4.85 0 0,0 20.85,16C20.85,13.32 18.68,11.15 16,11.15Z";var Y5="M9,10V12H7V10H9M13,10V12H11V10H13M17,10V12H15V10H17M19,3A2,2 0 0,1 21,5V19A2,2 0 0,1 19,21H5C3.89,21 3,20.1 3,19V5A2,2 0 0,1 5,3H6V1H8V3H16V1H18V3H19M19,19V8H5V19H19M9,14V16H7V14H9M13,14V16H11V14H13M17,14V16H15V14H17Z";var X5="M3,6H21V18H3V6M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9M7,8A2,2 0 0,1 5,10V14A2,2 0 0,1 7,16H17A2,2 0 0,1 19,14V10A2,2 0 0,1 17,8H7Z";var i3="M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z";var g7="M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z";var Z7="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z";var o3="M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z";var S7="M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z";var y7="M16,12A2,2 0 0,1 18,10A2,2 0 0,1 20,12A2,2 0 0,1 18,14A2,2 0 0,1 16,12M10,12A2,2 0 0,1 12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12M4,12A2,2 0 0,1 6,10A2,2 0 0,1 8,12A2,2 0 0,1 6,14A2,2 0 0,1 4,12Z";var b7="M12,11A1,1 0 0,0 11,12A1,1 0 0,0 12,13A1,1 0 0,0 13,12A1,1 0 0,0 12,11M12.5,2C17,2 17.11,5.57 14.75,6.75C13.76,7.24 13.32,8.29 13.13,9.22C13.61,9.42 14.03,9.73 14.35,10.13C18.05,8.13 22.03,8.92 22.03,12.5C22.03,17 18.46,17.1 17.28,14.73C16.78,13.74 15.72,13.3 14.79,13.11C14.59,13.59 14.28,14 13.88,14.34C15.87,18.03 15.08,22 11.5,22C7,22 6.91,18.42 9.27,17.24C10.25,16.75 10.69,15.71 10.89,14.79C10.4,14.59 9.97,14.27 9.65,13.87C5.96,15.85 2,15.07 2,11.5C2,7 5.56,6.89 6.74,9.26C7.24,10.25 8.29,10.68 9.22,10.87C9.41,10.39 9.73,9.97 10.14,9.65C8.15,5.96 8.94,2 12.5,2Z";var J5="M17.66 11.2C17.43 10.9 17.15 10.64 16.89 10.38C16.22 9.78 15.46 9.35 14.82 8.72C13.33 7.26 13 4.85 13.95 3C13 3.23 12.17 3.75 11.46 4.32C8.87 6.4 7.85 10.07 9.07 13.22C9.11 13.32 9.15 13.42 9.15 13.55C9.15 13.77 9 13.97 8.8 14.05C8.57 14.15 8.33 14.09 8.14 13.93C8.08 13.88 8.04 13.83 8 13.76C6.87 12.33 6.69 10.28 7.45 8.64C5.78 10 4.87 12.3 5 14.47C5.06 14.97 5.12 15.47 5.29 15.97C5.43 16.57 5.7 17.17 6 17.7C7.08 19.43 8.95 20.67 10.96 20.92C13.1 21.19 15.39 20.8 17.03 19.32C18.86 17.66 19.5 15 18.56 12.72L18.43 12.46C18.22 12 17.66 11.2 17.66 11.2M14.5 17.5C14.22 17.74 13.76 18 13.4 18.1C12.28 18.5 11.16 17.94 10.5 17.28C11.69 17 12.4 16.12 12.61 15.23C12.78 14.43 12.46 13.77 12.33 13C12.21 12.26 12.23 11.63 12.5 10.94C12.69 11.32 12.89 11.7 13.13 12C13.9 13 15.11 13.44 15.37 14.8C15.41 14.94 15.43 15.08 15.43 15.23C15.46 16.05 15.1 16.95 14.5 17.5H14.5Z";var C0="M7,2V13H10V22L17,10H13L17,2H7Z";var w7="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12C20,14.4 19,16.5 17.3,18C15.9,16.7 14,16 12,16C10,16 8.2,16.7 6.7,18C5,16.5 4,14.4 4,12A8,8 0 0,1 12,4M14,5.89C13.62,5.9 13.26,6.15 13.1,6.54L11.81,9.77L11.71,10C11,10.13 10.41,10.6 10.14,11.26C9.73,12.29 10.23,13.45 11.26,13.86C12.29,14.27 13.45,13.77 13.86,12.74C14.12,12.08 14,11.32 13.57,10.76L13.67,10.5L14.96,7.29L14.97,7.26C15.17,6.75 14.92,6.17 14.41,5.96C14.28,5.91 14.15,5.89 14,5.89M10,6A1,1 0 0,0 9,7A1,1 0 0,0 10,8A1,1 0 0,0 11,7A1,1 0 0,0 10,6M7,9A1,1 0 0,0 6,10A1,1 0 0,0 7,11A1,1 0 0,0 8,10A1,1 0 0,0 7,9M17,9A1,1 0 0,0 16,10A1,1 0 0,0 17,11A1,1 0 0,0 18,10A1,1 0 0,0 17,9Z";var a3="M10,9A1,1 0 0,1 11,8A1,1 0 0,1 12,9V13.47L13.21,13.6L18.15,15.79C18.68,16.03 19,16.56 19,17.14V21.5C18.97,22.32 18.32,22.97 17.5,23H11C10.62,23 10.26,22.85 10,22.57L5.1,18.37L5.84,17.6C6.03,17.39 6.3,17.28 6.58,17.28H6.8L10,19V9M9,12.44V9A2,2 0 0,1 11,7A2,2 0 0,1 13,9V12.44C14.19,11.75 15,10.47 15,9A4,4 0 0,0 11,5A4,4 0 0,0 7,9C7,10.47 7.81,11.75 9,12.44Z";var $7="M8.5 4.5L5.4 9.5L8.5 14.7L5.2 20.5L3.4 19.6L6.1 14.7L3 9.5L6.7 3.6L8.5 4.5M14.7 4.4L11.6 9.5L14.7 14.5L11.4 20.3L9.6 19.4L12.3 14.5L9.2 9.5L12.9 3.5L14.7 4.4M21 4.4L17.9 9.5L21 14.5L17.7 20.3L15.9 19.4L18.6 14.5L15.5 9.5L19.2 3.5L21 4.4";var _7="M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z";var N9="M7,2C8.78,2 9.67,4.16 8.42,5.42C7.16,6.67 5,5.78 5,4A2,2 0 0,1 7,2M5.5,7H8.5A2,2 0 0,1 10.5,9V14.5H9V22H5V14.5H3.5V9A2,2 0 0,1 5.5,7M19,8H21L18,4L15,8H17V16H15L18,20L21,16H19M22,2H14V4H22M22,20H14V22H22";var e0="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z";var G9="M11,0V4H13V0H11M18.3,2.29L15.24,5.29L16.64,6.71L19.7,3.71L18.3,2.29M5.71,2.29L4.29,3.71L7.29,6.71L8.71,5.29L5.71,2.29M12,6A4,4 0 0,0 8,10V16H6V18H9V23H11V18H13V23H15V18H18V16H16V10A4,4 0 0,0 12,6M2,9V11H6V9H2M18,9V11H22V9H18Z";var O7="M20,11H23V13H20V11M1,11H4V13H1V11M13,1V4H11V1H13M4.92,3.5L7.05,5.64L5.63,7.05L3.5,4.93L4.92,3.5M16.95,5.63L19.07,3.5L20.5,4.93L18.37,7.05L16.95,5.63M12,6A6,6 0 0,1 18,12C18,14.22 16.79,16.16 15,17.2V19A1,1 0 0,1 14,20H10A1,1 0 0,1 9,19V17.2C7.21,16.16 6,14.22 6,12A6,6 0 0,1 12,6M14,21V22A1,1 0 0,1 13,23H11A1,1 0 0,1 10,22V21H14M11,18H13V15.87C14.73,15.43 16,13.86 16,12A4,4 0 0,0 12,8A4,4 0 0,0 8,12C8,13.86 9.27,15.43 11,15.87V18Z",k7="M12,2A7,7 0 0,1 19,9C19,11.38 17.81,13.47 16,14.74V17A1,1 0 0,1 15,18H9A1,1 0 0,1 8,17V14.74C6.19,13.47 5,11.38 5,9A7,7 0 0,1 12,2M9,21V20H15V21A1,1 0 0,1 14,22H10A1,1 0 0,1 9,21M12,4A5,5 0 0,0 7,9C7,11.05 8.23,12.81 10,13.58V16H14V13.58C15.77,12.81 17,11.05 17,9A5,5 0 0,0 12,4Z";var M3="M11 15H6L13 1V9H18L11 23V15Z";var T7="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z";var d5="M5,7A2,2 0 0,0 3,9V15A2,2 0 0,0 5,17H8V15H5V9H8V7H5M11,7A2,2 0 0,0 9,9V15A2,2 0 0,0 11,17H13A2,2 0 0,0 15,15V9A2,2 0 0,0 13,7H11M11,9H13V15H11V9M16,10.5V12H19V13.5H17.5A1.5,1.5 0 0,0 16,15V18H20.5V16.5H17.5V15H19A1.5,1.5 0 0,0 20.5,13.5V12A1.5,1.5 0 0,0 19,10.5H16Z",P7="M21,16H3V4H21M21,2H3C1.89,2 1,2.89 1,4V16A2,2 0 0,0 3,18H10V20H8V22H16V20H14V18H21A2,2 0 0,0 23,16V4C23,2.89 22.1,2 21,2Z";var R7="M14,19H18V5H14M6,19H10V5H6V19Z";var W9="M18.5 3.5L20.5 5.5L5.5 20.5L3.5 18.5L18.5 3.5M7 4C8.66 4 10 5.34 10 7C10 8.66 8.66 10 7 10C5.34 10 4 8.66 4 7C4 5.34 5.34 4 7 4M17 14C18.66 14 20 15.34 20 17C20 18.66 18.66 20 17 20C15.34 20 14 18.66 14 17C14 15.34 15.34 14 17 14M7 6C6.45 6 6 6.45 6 7C6 7.55 6.45 8 7 8C7.55 8 8 7.55 8 7C8 6.45 7.55 6 7 6M17 16C16.45 16 16 16.45 16 17C16 17.55 16.45 18 17 18C17.55 18 18 17.55 18 17C18 16.45 17.55 16 17 16Z";var B7="M8,5.14V19.14L19,12.14L8,5.14Z";var F7="M3,5V19L11,12M13,19H16V5H13M18,5V19H21V5";var H0="M16.56,5.44L15.11,6.89C16.84,7.94 18,9.83 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12C6,9.83 7.16,7.94 8.88,6.88L7.44,5.44C5.36,6.88 4,9.28 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,9.28 18.64,6.88 16.56,5.44M13,3H11V13H13";var P2="M16,7V3H14V7H10V3H8V7H8C7,7 6,8 6,9V14.5L9.5,18V21H14.5V18L18,14.5V9C18,8 17,7 16,7Z";var D7="M20.84 22.73L15.31 17.2L14.5 18V21H9.5V18L6 14.5V9C6 8.7 6.1 8.41 6.25 8.14L1.11 3L2.39 1.73L22.11 21.46L20.84 22.73M18 14.5V9C18 8 17 7 16 7V3H14V7H10.2L17.85 14.65L18 14.5M10 3H8V4.8L10 6.8V3Z";var E7="M12,0C8.96,0 6.21,1.23 4.22,3.22L5.63,4.63C7.26,3 9.5,2 12,2C14.5,2 16.74,3 18.36,4.64L19.77,3.23C17.79,1.23 15.04,0 12,0M7.05,6.05L8.46,7.46C9.37,6.56 10.62,6 12,6C13.38,6 14.63,6.56 15.54,7.46L16.95,6.05C15.68,4.78 13.93,4 12,4C10.07,4 8.32,4.78 7.05,6.05M12,15A2,2 0 0,1 10,13A2,2 0 0,1 12,11A2,2 0 0,1 14,13A2,2 0 0,1 12,15M15,9H9A1,1 0 0,0 8,10V22A1,1 0 0,0 9,23H15A1,1 0 0,0 16,22V10A1,1 0 0,0 15,9Z";var I7="M12,5C16.97,5 21,7.69 21,11C21,12.68 19.96,14.2 18.29,15.29C19.36,14.42 20,13.32 20,12.13C20,9.29 16.42,7 12,7V10L8,6L12,2V5M12,19C7.03,19 3,16.31 3,13C3,11.32 4.04,9.8 5.71,8.71C4.64,9.58 4,10.68 4,11.88C4,14.71 7.58,17 12,17V14L16,18L12,22V19Z";var z9="M10.74,11.72C11.21,12.95 11.16,14.23 9.75,14.74C6.85,15.81 6.2,13 6.16,12.86L10.74,11.72M5.71,10.91L10.03,9.84C9.84,8.79 10.13,7.74 10.13,6.5C10.13,4.82 8.8,1.53 6.68,2.06C4.26,2.66 3.91,5.35 4,6.65C4.12,7.95 5.64,10.73 5.71,10.91M17.85,19.85C17.82,20 17.16,22.8 14.26,21.74C12.86,21.22 12.8,19.94 13.27,18.71L17.85,19.85M20,13.65C20.1,12.35 19.76,9.65 17.33,9.05C15.22,8.5 13.89,11.81 13.89,13.5C13.89,14.73 14.17,15.78 14,16.83L18.3,17.9C18.38,17.72 19.89,14.94 20,13.65Z";var U9="M3,21H6V18H3M8,21H11V14H8M13,21H16V9H13M18,21H21V3H18V21Z";var N7="M16.5,21C13.5,21 12.31,16.76 11.05,12.28C10.14,9.04 9,5 7.5,5C4.11,5 4,11.93 4,12H2C2,11.63 2.06,3 7.5,3C10.5,3 11.71,7.25 12.97,11.74C13.83,14.8 15,19 16.5,19C19.94,19 20.03,12.07 20.03,12H22.03C22.03,12.37 21.97,21 16.5,21Z";var G7="M16,18H18V6H16M6,18L14.5,12L6,6V18Z";var W7="M6,18V6H8V18H6M9.5,12L18,6V18L9.5,12Z";var z7="M23,12H17V10L20.39,6H17V4H23V6L19.62,10H23V12M15,16H9V14L12.39,10H9V8H15V10L11.62,14H15V16M7,20H1V18L4.39,14H1V12H7V14L3.62,18H7V20Z";var n3="M8 17.85C8 19.04 7.11 20 6 20S4 19.04 4 17.85C4 16.42 6 14 6 14S8 16.42 8 17.85M16.46 12V10.56L18.46 9.43L20.79 10.05L21.31 8.12L19.54 7.65L20 5.88L18.07 5.36L17.45 7.69L15.45 8.82L13 7.38V5.12L14.71 3.41L13.29 2L12 3.29L10.71 2L9.29 3.41L11 5.12V7.38L8.5 8.82L6.5 7.69L5.92 5.36L4 5.88L4.47 7.65L2.7 8.12L3.22 10.05L5.55 9.43L7.55 10.56V12H2V13H22V12H16.46M9.5 12V10.56L12 9.11L14.5 10.56V12H9.5M20 17.85C20 19.04 19.11 20 18 20S16 19.04 16 17.85C16 16.42 18 14 18 14S20 16.42 20 17.85M14 20.85C14 22.04 13.11 23 12 23S10 22.04 10 20.85C10 19.42 12 17 12 17S14 19.42 14 20.85Z";var q9="M11,2V4.07C7.38,4.53 4.53,7.38 4.07,11H2V13H4.07C4.53,16.62 7.38,19.47 11,19.93V22H13V19.93C16.62,19.47 19.47,16.62 19.93,13H22V11H19.93C19.47,7.38 16.62,4.53 13,4.07V2M11,6.08V8H13V6.09C15.5,6.5 17.5,8.5 17.92,11H16V13H17.91C17.5,15.5 15.5,17.5 13,17.92V16H11V17.91C8.5,17.5 6.5,15.5 6.08,13H8V11H6.09C6.5,8.5 8.5,6.5 11,6.08M12,11A1,1 0 0,0 11,12A1,1 0 0,0 12,13A1,1 0 0,0 13,12A1,1 0 0,0 12,11Z";var U7="M8.16,3L6.75,4.41L9.34,7H4C2.89,7 2,7.89 2,9V19C2,20.11 2.89,21 4,21H20C21.11,21 22,20.11 22,19V9C22,7.89 21.11,7 20,7H14.66L17.25,4.41L15.84,3L12,6.84L8.16,3M4,9H17V19H4V9M19.5,9A1,1 0 0,1 20.5,10A1,1 0 0,1 19.5,11A1,1 0 0,1 18.5,10A1,1 0 0,1 19.5,9M19.5,12A1,1 0 0,1 20.5,13A1,1 0 0,1 19.5,14A1,1 0 0,1 18.5,13A1,1 0 0,1 19.5,12Z";var S1="M15 13V5A3 3 0 0 0 9 5V13A5 5 0 1 0 15 13M12 4A1 1 0 0 1 13 5V8H11V5A1 1 0 0 1 12 4Z",Q9="M17 13V7H19V13H17M17 17V15H19V17H17M13 13V5C13 3.3 11.7 2 10 2S7 3.3 7 5V13C4.8 14.7 4.3 17.8 6 20S10.8 22.7 13 21 15.7 16.2 14 14C13.7 13.6 13.4 13.3 13 13M10 4C10.6 4 11 4.4 11 5V8H9V5C9 4.4 9.4 4 10 4Z";var t0="M12,20A7,7 0 0,1 5,13A7,7 0 0,1 12,6A7,7 0 0,1 19,13A7,7 0 0,1 12,20M19.03,7.39L20.45,5.97C20,5.46 19.55,5 19.04,4.56L17.62,6C16.07,4.74 14.12,4 12,4A9,9 0 0,0 3,13A9,9 0 0,0 12,22C17,22 21,17.97 21,13C21,10.88 20.26,8.93 19.03,7.39M11,14H13V8H11M15,1H9V3H15V1Z";var q7="M16,21H8A1,1 0 0,1 7,20V12.07L5.7,13.12C5.31,13.5 4.68,13.5 4.29,13.12L1.46,10.29C1.07,9.9 1.07,9.27 1.46,8.88L7.34,3H9C9,4.1 10.34,5 12,5C13.66,5 15,4.1 15,3H16.66L22.54,8.88C22.93,9.27 22.93,9.9 22.54,10.29L19.71,13.12C19.32,13.5 18.69,13.5 18.3,13.12L17,12.07V20A1,1 0 0,1 16,21M20.42,9.58L16.11,5.28C15.8,5.63 15.43,5.94 15,6.2C14.16,6.7 13.13,7 12,7C10.3,7 8.79,6.32 7.89,5.28L3.58,9.58L5,11L8,9H9V19H15V9H16L19,11L20.42,9.58Z";var Q7="M3,17V19H9V17H3M3,5V7H13V5H3M13,21V19H21V17H13V15H11V21H13M7,9V11H3V13H7V15H9V9H7M21,13V11H11V13H21M15,9H17V7H21V5H17V3H15V9Z";var K7="M18,7V4A2,2 0 0,0 16,2H8A2,2 0 0,0 6,4V7H5V13L8,19V22H16V19L19,13V7H18M8,4H16V7H14V5H13V7H11V5H10V7H8V4Z";var R2="M14,3.23V5.29C16.89,6.15 19,8.83 19,12C19,15.17 16.89,17.84 14,18.7V20.77C18,19.86 21,16.28 21,12C21,7.72 18,4.14 14,3.23M16.5,12C16.5,10.23 15.5,8.71 14,7.97V16C15.5,15.29 16.5,13.76 16.5,12M3,9V15H7L12,20V4L7,9H3Z";var j7="M3,9H7L12,4V20L7,15H3V9M14,11H22V13H14V11Z";var l5="M12,4L9.91,6.09L12,8.18M4.27,3L3,4.27L7.73,9H3V15H7L12,20V13.27L16.25,17.53C15.58,18.04 14.83,18.46 14,18.7V20.77C15.38,20.45 16.63,19.82 17.68,18.96L19.73,21L21,19.73L12,10.73M19,12C19,12.94 18.8,13.82 18.46,14.64L19.97,16.15C20.62,14.91 21,13.5 21,12C21,7.72 18,4.14 14,3.23V5.29C16.89,6.15 19,8.83 19,12M16.5,12C16.5,10.23 15.5,8.71 14,7.97V10.18L16.45,12.63C16.5,12.43 16.5,12.21 16.5,12Z",Y7="M3,9H7L12,4V20L7,15H3V9M14,11H17V8H19V11H22V13H19V16H17V13H14V11Z";var B2="M12,20A6,6 0 0,1 6,14C6,10 12,3.25 12,3.25C12,3.25 18,10 18,14A6,6 0 0,1 12,20Z",p5="M10 3.25C10 3.25 16 10 16 14C16 17.31 13.31 20 10 20S4 17.31 4 14C4 10 10 3.25 10 3.25M20 7V13H18V7H20M18 17H20V15H18V17Z";var s3="M21.75 16.25L17 21L14.25 18L15.41 16.84L17 18.43L20.59 14.84L21.75 16.25M17.62 12C16.31 8.1 12 3.25 12 3.25S6 10 6 14C6 17.31 8.69 20 12 20H12.34C12.12 19.36 12 18.7 12 18C12 14.82 14.5 12.22 17.62 12Z";var V0="M20.84 22.73L16.29 18.18C15.2 19.3 13.69 20 12 20C8.69 20 6 17.31 6 14C6 12.67 6.67 11.03 7.55 9.44L1.11 3L2.39 1.73L22.11 21.46L20.84 22.73M18 14C18 10 12 3.25 12 3.25S10.84 4.55 9.55 6.35L17.95 14.75C18 14.5 18 14.25 18 14Z";var F2="M12,3.25C12,3.25 6,10 6,14C6,17.32 8.69,20 12,20A6,6 0 0,0 18,14C18,10 12,3.25 12,3.25M14.47,9.97L15.53,11.03L9.53,17.03L8.47,15.97M9.75,10A1.25,1.25 0 0,1 11,11.25A1.25,1.25 0 0,1 9.75,12.5A1.25,1.25 0 0,1 8.5,11.25A1.25,1.25 0 0,1 9.75,10M14.25,14.5A1.25,1.25 0 0,1 15.5,15.75A1.25,1.25 0 0,1 14.25,17A1.25,1.25 0 0,1 13,15.75A1.25,1.25 0 0,1 14.25,14.5Z";var X7="M19,14.5C19,14.5 21,16.67 21,18A2,2 0 0,1 19,20A2,2 0 0,1 17,18C17,16.67 19,14.5 19,14.5M5,18V9A2,2 0 0,1 3,7A2,2 0 0,1 5,5V4A2,2 0 0,1 7,2H9A2,2 0 0,1 11,4V5H19A2,2 0 0,1 21,7V9L21,11A1,1 0 0,1 22,12A1,1 0 0,1 21,13H17A1,1 0 0,1 16,12A1,1 0 0,1 17,11V9H11V18H12A2,2 0 0,1 14,20V22H2V20A2,2 0 0,1 4,18H5Z";var r0="M17.75,4.09L15.22,6.03L16.13,9.09L13.5,7.28L10.87,9.09L11.78,6.03L9.25,4.09L12.44,4L13.5,1L14.56,4L17.75,4.09M21.25,11L19.61,12.25L20.2,14.23L18.5,13.06L16.8,14.23L17.39,12.25L15.75,11L17.81,10.95L18.5,9L19.19,10.95L21.25,11M18.97,15.95C19.8,15.87 20.69,17.05 20.16,17.8C19.84,18.25 19.5,18.67 19.08,19.07C15.17,23 8.84,23 4.94,19.07C1.03,15.17 1.03,8.83 4.94,4.93C5.34,4.53 5.76,4.17 6.21,3.85C6.96,3.32 8.14,4.21 8.06,5.04C7.79,7.9 8.75,10.87 10.95,13.06C13.14,15.26 16.1,16.22 18.97,15.95M17.33,17.97C14.5,17.81 11.7,16.64 9.53,14.5C7.36,12.31 6.2,9.5 6.04,6.68C3.23,9.82 3.34,14.64 6.35,17.66C9.37,20.67 14.19,20.78 17.33,17.97Z";var D2="M4,10A1,1 0 0,1 3,9A1,1 0 0,1 4,8H12A2,2 0 0,0 14,6A2,2 0 0,0 12,4C11.45,4 10.95,4.22 10.59,4.59C10.2,5 9.56,5 9.17,4.59C8.78,4.2 8.78,3.56 9.17,3.17C9.9,2.45 10.9,2 12,2A4,4 0 0,1 16,6A4,4 0 0,1 12,10H4M19,12A1,1 0 0,0 20,11A1,1 0 0,0 19,10C18.72,10 18.47,10.11 18.29,10.29C17.9,10.68 17.27,10.68 16.88,10.29C16.5,9.9 16.5,9.27 16.88,8.88C17.42,8.34 18.17,8 19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14H5A1,1 0 0,1 4,13A1,1 0 0,1 5,12H19M18,18H4A1,1 0 0,1 3,17A1,1 0 0,1 4,16H18A3,3 0 0,1 21,19A3,3 0 0,1 18,22C17.17,22 16.42,21.66 15.88,21.12C15.5,20.73 15.5,20.1 15.88,19.71C16.27,19.32 16.9,19.32 17.29,19.71C17.47,19.89 17.72,20 18,20A1,1 0 0,0 19,19A1,1 0 0,0 18,18Z";var d3=class{constructor(){this.states={};this.entities={};this.devices={};this.darkMode=!1;this.fixtures=[];this.owners=new Map;this.listeners=new Set;this.t0=Date.now();this.emitQueued=!1;this.frozen=!1}add(t){this.fixtures.push(t),this.devices={...this.devices,[t.device.id]:t.device};for(let r of t.extraDevices??[])this.devices[r.id]=r;let C={...this.entities},e={...this.states},H=new Date().toISOString();for(let r of t.entities)C[r.entity_id]={entity_id:r.entity_id,device_id:t.device.id,platform:t.platform,has_entity_name:!0,...r.reg},e[r.entity_id]={entity_id:r.entity_id,state:r.state,attributes:r.attributes??{},last_changed:H,last_updated:H},this.owners.set(r.entity_id,t);return this.entities=C,this.states=e,this.snap=void 0,this}ctx(){return{get:t=>this.states[t],set:(t,C,e)=>this.set(t,C,e),time:(Date.now()-this.t0)/1e3}}set(t,C,e){let H=this.states[t];if(!H)return;let r=C??H.state,L=e?{...H.attributes,...e}:H.attributes;if(r===H.state&&L===H.attributes)return;let i=new Date().toISOString();this.states={...this.states,[t]:{...H,state:r,attributes:L,last_updated:i,last_changed:r!==H.state?i:H.last_changed}},this.snap=void 0,this.queueEmit()}queueEmit(){this.emitQueued||(this.emitQueued=!0,queueMicrotask(()=>{this.emitQueued=!1;let t=this.snapshot();for(let C of this.listeners)C(t)}))}setDarkMode(t){this.darkMode=t,this.snap=void 0,this.queueEmit()}snapshot(){return this.snap?this.snap:(this.snap={states:this.states,entities:this.entities,devices:this.devices,config:{unit_system:{temperature:"\xB0F",length:"mi",volume:"gal",mass:"lb"},currency:"USD",time_zone:Intl.DateTimeFormat().resolvedOptions().timeZone,version:"demo"},locale:{language:navigator.language||"en-US"},language:"en",themes:{darkMode:this.darkMode},callService:(t,C,e={},H)=>this.callService(t,C,e,H),callWS:t=>this.callWS(t)},this.snap)}async callService(t,C,e={},H){let r=[].concat(e.entity_id??H?.entity_id??[]),L=new Set;for(let i of r){let o=this.owners.get(i);!o||L.has(o)||(L.add(o),await new Promise(a=>setTimeout(a,120)),o.service?.(this.ctx(),t,C,{...e,entity_id:i}))}}async callWS(t){for(let C of this.fixtures){let e=C.ws?.(this.ctx(),t);if(e!==void 0)return e}return{}}step(t=1){let C=this.ctx();for(let e of this.fixtures)e.tick?.(C,t)}subscribe(t){if(this.listeners.add(t),!this.timer){let C=Date.now();this.timer=setInterval(()=>{let e=Date.now(),H=(e-C)/1e3;C=e,this.frozen||this.step(H)},1e3)}return t(this.snapshot()),()=>{this.listeners.delete(t),!this.listeners.size&&this.timer&&(clearInterval(this.timer),this.timer=void 0)}}};function W(V,t,C,e,H={}){return{id:V,name:e,name_by_user:null,manufacturer:t,model:C,model_id:null,sw_version:null,hw_version:null,serial_number:null,area_id:null,via_device_id:null,...H}}function A5(V,t,C,e){let H=t-V,r=C*e;return Math.abs(H)<=r?t:V+Math.sign(H)*r}var A1=f7,E1=e0,J1=p5,ke=0,U=class extends v1{constructor(){super();this.uid=`aa${(++ke).toString(36)}`;this.roles={};this._seen=new Map;this._pending=new Map;this._pendingTimers=new Map;this._forced=!1;this._visible=!1,this._nonce=0}renderOverlay(){return g}renderControls(){return g}stats(){return[]}alerts(){return[]}statusText(){let C=this.ent(this.primaryRole);return C?this.h?.formatEntityState?.(C)??C.state:"Not found"}isOn(){let C=this.ent(this.primaryRole);return!!C&&!["off","unavailable","unknown","standby"].includes(C.state)}hasPower(){return!0}togglePower(){let C=this.roles[this.primaryRole];if(!C)return;let e=C.split(".")[0],H=this.isOn();this.setPending("power",!H),this.call(e,H?"turn_off":"turn_on",{entity_id:C})}wantsAnimation(){return!1}onFrame(C,e){}syncEffects(C){}demoFixture(){}extraWatched(){return[]}extraCandidates(C){return[]}isFound(){let C=this.roles[this.primaryRole];return!!C&&!!this.h?.states[C]}defaultDevice(C){}afterResolve(C){}handleStageTap(){return!1}setConfig(C){if(!C)throw new Error("Invalid configuration");if(C.entities&&typeof C.entities!="object")throw new Error("`entities` must be a mapping of role: entity_id");this._config=C,this._rolesFor=void 0,this.setupDemo()}getCardSize(){return 8}getGridOptions(){return{columns:12,rows:"auto",min_columns:6}}get h(){return this._config?.demo?this._demoSnap:this.hass}get dark(){return!!this.h?.themes?.darkMode}get animationsEnabled(){return this._config?.animations!==!1&&!F9()}ent(C){let e=this.roles[C];return e?this.h?.states[e]:void 0}has(C){return C1(this.ent(C))}st(C){return this.ent(C)?.state}num(C,e){let H=this.ent(C);if(!C1(H))return;let r=e?H.attributes[e]:H.state,L=typeof r=="number"?r:parseFloat(r);return Number.isFinite(L)?L:void 0}attr(C,e){return this.ent(C)?.attributes[e]}isTrue(C){let e=this.st(C);return e==="on"||e==="true"||e==="open"||e==="problem"}eid(C){return this.roles[C]}fmt(C,e=0){if(C===void 0||Number.isNaN(C))return"\u2014";let H=this.h?.locale?.language||void 0;try{return new Intl.NumberFormat(H,{maximumFractionDigits:e,minimumFractionDigits:e}).format(C)}catch{return C.toFixed(e)}}setPending(C,e,H=1e4){this._pending.set(C,{value:e,until:Date.now()+H}),clearTimeout(this._pendingTimers.get(C)),this._pendingTimers.set(C,setTimeout(()=>{this._pendingTimers.delete(C),this.requestUpdate()},H+50)),this.requestUpdate()}pending(C,e){let H=this._pending.get(C);return H?Date.now()>H.until||H.value===e?(this._pending.delete(C),e):H.value:e}clearPending(C){this._pending.delete(C)}async call(C,e,H){let r=this.h;if(r)try{await r.callService(C,e,H)}catch(L){this._pending.clear(),this.requestUpdate();let i=`${C}.${e} failed: ${L?.message??L}`;this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:i},bubbles:!0,composed:!0})),console.warn("[animated-appliances]",i)}}moreInfo(C){!C||this._config?.demo||this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:C},bubbles:!0,composed:!0}))}setupDemo(){let C=!!this._config?.demo;if(C&&!this._demo){let e=this.demoFixture();e&&(this._demo=new d3().add(e),this._demo.darkMode=!!this.hass?.themes?.darkMode,this.isConnected&&(this._demoUnsub=this._demo.subscribe(H=>this._demoSnap=H)))}else!C&&this._demo&&(this._demoUnsub?.(),this._demoUnsub=void 0,this._demo=void 0,this._demoSnap=void 0)}resolve(){let C=this.h,e=this._config;if(!C||!e)return;let H=Object.keys(C.states).length,r=this._rolesFor;if(r&&r.entities===C.entities&&r.devices===C.devices&&r.config===e&&r.count===H)return;this._rolesFor={entities:C.entities,devices:C.devices,config:e,count:H};let L=this._config?.demo?e.device&&C.devices?.[e.device]?e.device:Object.keys(C.devices??{})[0]:void 0;this.deviceId=L??T9(C,e)??(e.entity?void 0:this.defaultDevice(C));let i=this.deviceId?Z1(C,this.deviceId):[];!i.length&&e.entity&&(i=u7(C,e.entity)),i=[...i,...this.extraCandidates(C)];let o={...e.entities??{}};e.entity&&!o[this.primaryRole]&&C.states[e.entity]&&(o[this.primaryRole]=e.entity),this.roles=v7(C,i,this.roleSpecs,o);let a=this.roles[this.primaryRole],M=Object.keys(this.roleSpecs).filter(n=>!this.roles[n]&&this.roleSpecs[n].nearby);if(a&&M.length){let n=new Set(Object.values(this.roles)),s=u7(C,a).filter(l=>!n.has(l.entityId)),d=Object.fromEntries(M.map(l=>[l,this.roleSpecs[l]]));Object.assign(this.roles,v7(C,s,d))}this.afterResolve(C)}watchedIds(){return[...Object.values(this.roles),...this.extraWatched()]}requestUpdate(...C){C[0]===void 0&&(this._forced=!0),super.requestUpdate(...C)}shouldUpdate(C){if(!this._config)return!1;if(this._forced)return this._forced=!1,!0;for(let H of C.keys())if(H!=="hass"&&H!=="_demoSnap")return!0;let e=this.h;if(!e)return!1;if(!this._rolesFor||this._rolesFor.entities!==e.entities||this._rolesFor.devices!==e.devices||Object.keys(e.states).length!==this._rolesFor.count||!!e.themes?.darkMode!==this._seenDark)return!0;for(let H of this.watchedIds())if(e.states[H]!==this._seen.get(H))return!0;return!1}willUpdate(C){if(super.willUpdate(C),C.has("hass")&&this._demo&&this.hass){let H=!!this.hass.themes?.darkMode;H!==this._demo.darkMode&&this._demo.setDarkMode(H)}this.resolve();let e=this.h;if(this._seen.clear(),e)for(let H of this.watchedIds())this._seen.set(H,e.states[H]);this._seenDark=!!e?.themes?.darkMode}connectedCallback(){super.connectedCallback(),this._demo&&!this._demoUnsub&&(this._demoUnsub=this._demo.subscribe(C=>this._demoSnap=C)),this._watcher=new C3(this,C=>{this._visible=C,this.ensureLoop()}),this._watcher.start()}disconnectedCallback(){super.disconnectedCallback(),this._watcher?.stop(),this._watcher=void 0,this._unsubFrame?.(),this._unsubFrame=void 0,this._ro?.disconnect(),this._ro=void 0,this._demoUnsub?.(),this._demoUnsub=void 0}updated(C){super.updated(C);let e=this.renderRoot.querySelector("canvas.fx")??void 0;e!==this._canvas&&(this._canvas=e,this._ro?.disconnect(),e?(this.field=new H3(e,this.viewBox[0],this.viewBox[1]),this._ro=new ResizeObserver(()=>{this.field?.resize(),this.field?.draw()}),this._ro.observe(e)):this.field=void 0),this.field&&(this.syncEffects(this.field),this.animationsEnabled||(this.field.clear(),this.field.prewarm(3),this.field.draw())),this.ensureLoop()}ensureLoop(){let C=this._visible&&this.animationsEnabled&&(this.wantsAnimation()||(this.field?.active??!1));C&&!this._unsubFrame?this._unsubFrame=B9((e,H)=>this.frame(e,H)):!C&&this._unsubFrame&&(this._unsubFrame(),this._unsubFrame=void 0)}frame(C,e){this.onFrame(C,e),this.field&&(this.field.update(C),this.field.draw()),!this.wantsAnimation()&&!(this.field?.active??!1)&&(this._unsubFrame?.(),this._unsubFrame=void 0)}onStageTap(){if(this.handleStageTap())return;let C=this._config?.stage_tap??"more-info";C==="toggle"&&this.hasPower()?this.togglePower():C==="more-info"&&this.moreInfo(this.roles[this.primaryRole])}cardTitle(){let C=this.h;if(this._config?.name)return this._config.name;let e=C&&this.deviceId?P9(C,this.deviceId):void 0;return e||this.ent(this.primaryRole)?.attributes.friendly_name||this.defaultName}renderHeader(){if(this._config?.show_header===!1)return g;let C=this.pending("power",this.isOn()),e=this.has(this.primaryRole),H=this.alerts(),r=e?H.some(L=>L.tone!=="info")?"warn":C?"on":"":"";return c`<div class="header">
      <div class="titles">
        <div class="title">${this.cardTitle()}</div>
        <div class="subtitle"><span class="dot ${r}"></span><span>${this.statusText()}</span></div>
      </div>
      ${this.hasPower()&&e?c`<button
            class="power ${C?"on":""}"
            title=${C?"Turn off":"Turn on"}
            aria-label=${C?"Turn off":"Turn on"}
            aria-pressed=${C?"true":"false"}
            @click=${()=>this.togglePower()}
          >
            ${R(H0)}
          </button>`:g}
    </div>`}renderStats(){if(this._config?.show_stats===!1)return g;let C=this.stats();if(!C.length)return g;let e=C.length,H=e<=4?e:3,r=e===4?2:Math.min(e,3),L=e<=3?e:e===4?2:3;return c`<div class="stats" style="--cols-stacked:${H};--cols-narrow:${r};--cols-split:${L}">
      ${C.map(i=>{let o=c`<div class="label">${i.icon?R(i.icon):g}<span>${i.label}</span></div>
          <div class="value">${i.value}${i.unit?c`<span class="unit">${i.unit}</span>`:g}</div>
          ${i.sub?c`<div class="sub">${i.sub}</div>`:g}`;return i.entity&&!this._config?.demo?c`<button class="stat ${i.tone??""}" @click=${()=>this.moreInfo(i.entity)}>${o}</button>`:c`<div class="stat ${i.tone??""}">${o}</div>`})}
    </div>`}renderAlerts(){let C=this.alerts();return C.length?c`<div class="alerts" role="status">
      ${C.map(e=>c`<div class="alert ${e.tone??"warn"}">${R(e.icon??A1)}<span>${e.text}</span></div>`)}
    </div>`:g}renderMissing(){return c`<div class="unavailable">
      <b>${this.defaultName}</b> not found.<br />
      Pick the device in the card editor, or set <code>entity:</code> / <code>entities:</code> in YAML.
      Add <code>demo: true</code> to preview the card with simulated data.
    </div>`}render(){if(!this._config)return g;let e=!!this.h&&this.isFound(),[H,r]=this.viewBox,L=(this._config.layout??"auto")==="auto",i=this._config.show_controls!==!1;return c`<ha-card>
      <div class="shell ${L?"split":""}">
        ${this.renderHeader()}
        <div class="stage-wrap">
          <div
            class="stage ${this._visible?"":"paused"} ${this.animationsEnabled?"":"still"}"
            style="aspect-ratio:${H} / ${r}"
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
          ${e?c`${this.renderAlerts()}${this.renderStats()}${i?c`<div class="controls">${this.renderControls()}</div>`:g}`:this.renderMissing()}
        </div>
      </div>
    </ha-card>`}bump(){this._nonce++}};U.styles=j,U.properties={hass:{attribute:!1},_config:{state:!0},_visible:{state:!0},_demoSnap:{state:!0},_nonce:{state:!0}};var L1=D`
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
`;var Te={0:"abcdef",1:"bc",2:"abdeg",3:"abcdg",4:"bcfg",5:"acdfg",6:"acdefg",7:"abc",8:"abcdefg",9:"abcdfg","-":"g",_:"d"," ":"",A:"abcefg",b:"cdefg",C:"adef",c:"deg",d:"bcdeg",E:"adefg",F:"aefg",H:"bcefg",h:"cefg",L:"def",n:"ceg",o:"cdeg",P:"abefg",r:"eg",t:"defg",U:"bcdef",u:"cde",y:"bcdfg"};function Pe(V,t,C){let e=C*.22,H=t/2,r=C/2,L=o=>[[e+r*.3,o],[e+C*.75,o-r],[V-e-C*.75,o-r],[V-e-r*.3,o],[V-e-C*.75,o+r],[e+C*.75,o+r]],i=(o,a,M)=>[[o,a+e+r*.3],[o+r,a+e+C*.75],[o+r,M-e-C*.75],[o,M-e-r*.3],[o-r,M-e-C*.75],[o-r,a+e+C*.75]];return{a:L(r),g:L(H),d:L(t-r),f:i(r,r,H),b:i(V-r,r,H),e:i(r,H,t-r),c:i(V-r,H,t-r)}}var K9=new Map;function Re(V,t,C,e){let H=`${V}|${t}|${C}|${e}`,r=K9.get(H);if(r)return r;let L=Pe(V,t,C);r={};for(let[i,o]of Object.entries(L))r[i]=o.map(([a,M])=>`${(a+(t-M)*e).toFixed(2)},${M.toFixed(2)}`).join(" ");return K9.set(H,r),r}function E2(V,t,C,e,H,r,L=.28){let i=e*(r.weight??.18),o=Re(e,H,i,r.slant??.08),a=[...V],M=t,n=[];for(let s of a){if(s==="."||s===":"){let l=i*.55;s==="."?n.push(x`<circle cx=${M-e*L*.5} cy=${C+H-l} r=${l} fill=${r.on} />`):(n.push(x`<circle cx=${M-e*L*.5} cy=${C+H*.3} r=${l} fill=${r.on} />`),n.push(x`<circle cx=${M-e*L*.5} cy=${C+H*.7} r=${l} fill=${r.on} />`));continue}let d=Te[s]??"";n.push(x`<g transform="translate(${M.toFixed(2)} ${C.toFixed(2)})">
      ${"abcdefg".split("").map(l=>{let A=d.includes(l);return x`<polygon points=${o[l]} fill=${A?r.on:r.off} />`})}
    </g>`),M+=e*(1+L)}return r.glow?x`<g filter=${`url(#${r.glow})`}>${n}</g>`:x`<g>${n}</g>`}var j9={w:1890,h:1420},A3=[400,400],i0=.27,C6=200-1055*i0,e6=382-1245*i0,m3=(V,t)=>({x:C6+V*i0,y:e6+t*i0}),b={top:212,bot:892,lt:675,rt:1435,lb:675,rb:1435},F={top:893,bot:1222,lt:675,rt:1435,lb:675,rb:1435},i1={top:170,face:196,bot:214,l:671,r:1439},I={top:290,bot:752,tl:845,tr:990,bl:862,br:964},H6={back:740,front:884},I2={cx:914,rx:100,ry:5,base:183,rim:166,crown:137,spoutAt:.37,spoutH:8},L0={w:88,ledge:262,floor:410,r:14,floorBand:12},o0=m3(I2.cx+I2.spoutAt*I2.rx,I2.crown-I2.spoutH+2),c3=-Math.PI/2+.3,l3=m3(b.lt+20,b.top+10),Y9=m3(b.rb-20,H6.back+40),N2={x:l3.x,y:l3.y,w:Y9.x-l3.x,h:Y9.y-l3.y},Be=b.top+70;function t6(V){let t=H6.back;return t-Math.max(0,Math.min(1,V))*(t-Be)}function V6(V){return m3(0,t6(V)).y}var Fe="M7 3c-1.4 1.6-1.4 3.4 0 5s1.4 3.4 0 5-1.4 3.4 0 5 M12 3c-1.4 1.6-1.4 3.4 0 5s1.4 3.4 0 5-1.4 3.4 0 5 M17 3c-1.4 1.6-1.4 3.4 0 5s1.4 3.4 0 5-1.4 3.4 0 5",De="M14.5 4.2a8 8 0 1 0 5.3 11.6A7 7 0 0 1 14.5 4.2z M18 3.5l.5 1.3 1.3.5-1.3.5-.5 1.3-.5-1.3-1.3-.5 1.3-.5z",Ee="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V17h5.2v-1.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z M9.6 19.2h4.8 M10.4 21.2h3.2";function p3(V,t,C,e){let r="#8f969f";return x`<g transform="translate(${V} ${t})">
    <circle r="21.5" fill="none" stroke=${r} stroke-width="2" />
    <g transform="translate(${-12*1.15} ${-12*1.15}) scale(${1.15})">
      ${e?x`<path d=${C} fill="none" stroke=${r} stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />`:x`<path d=${C} fill=${r} />`}
    </g>
  </g>`}function Ie(V,t){let L=V.displayOn,i="#eef7ff",o="rgba(255,255,255,0.03)",a="#4fa7ff",M="rgba(255,255,255,0.045)",n=V.displayValue===void 0?"--":String(Math.max(0,Math.min(99,Math.round(V.displayValue)))).padStart(2," "),s=V.mistLevel,d=s>=7?3:s>=4?2:1;return x`
    <g class=${V.displayBlink&&L?"blink":""}>
      <rect x=${957} y=${992} width=${193} height=${106} rx="10" fill="#060708" />
      <rect x=${959} y=${994} width=${189} height=${102} rx="8.5" fill=${`url(#${t}-lcdGloss)`} />
      ${E2(L?n:"  ",1003,1010,36,56,{on:i,off:o,weight:.2,slant:.05,glow:L?`${t}-led`:void 0},.32)}
    </g>
    <g font-family=${"Helvetica, Arial, sans-serif"} font-weight="700">
      <g transform=${"translate(969 1006) scale(0.75)"} fill=${L&&V.wifi?a:M}>
        <path d="M12 21l3.6-4.8a6 6 0 0 0-7.2 0L12 21m0-18C7.9 3 4.2 4.4 1.2 6.6l1.8 2.4C5.5 7.2 8.6 6 12 6s6.5 1.2 9 3l1.8-2.4C19.8 4.4 16.1 3 12 3m0 6c-2.7 0-5.2.9-7.2 2.4l1.8 2.4C8.1 12.7 10 12 12 12s3.9.7 5.4 1.8l1.8-2.4C17.2 9.9 14.7 9 12 9z" />
      </g>
      <g transform=${"translate(969 1036) scale(0.75)"} class=${V.waterLow&&L?"blink-fast":""} fill=${L&&V.waterLow?"#ffb347":M}>
        <path d="M12 3.2s-6 6.8-6 10.8a6 6 0 0 0 12 0C18 10 12 3.2 12 3.2zM3 3l18 18-1.4 1.4L1.6 4.4z" />
      </g>
      <g transform=${"translate(1119 1006) scale(0.72)"} fill="none" stroke=${M} stroke-width="2.4">
        <circle cx="12" cy="13" r="8" /><path d="M12 9v4l2.5 2.5M9 2h6" />
      </g>
      <text x=${1117} y=${1058} font-size="17" fill=${L?i:M}>%</text>
      <text x=${970} y=${1090} font-size="10" letter-spacing="0.4" fill=${L&&V.mode==="auto"?a:M}>AUTO</text>
      ${["LOW","MED","HIGH"].map((A,v)=>{let h=1015+v*38,u=L&&V.mode!=="auto"&&v<d;return x`<rect x=${h} y=${1076} width="26" height="3.4" rx="1.2" fill=${u?a:M} />
          <text x=${h} y=${1090} font-size="10" fill=${u?a:M}>${A}</text>`})}
    </g>`}function X9(V){let t=b.lt,C=b.lt+L0.w,{ledge:e,floor:H,r,floorBand:L}=L0,i=b.top,o="#173563",a=V==="right"?`translate(${b.lt+b.rt} 0) scale(-1 1)`:void 0;return x`<g transform=${a??g}>
    <!-- the finger slot under the lid's edge -->
    <rect x=${t} y=${i} width=${L0.w+4} height=${e-i} fill="#29579f" fill-opacity="0.42" />
    ${[.3,.55,.8].map(M=>x`<path d=${`M${t+L0.w*M} ${i+4} V${e-4}`} stroke=${o} stroke-opacity="0.22" stroke-width="3" />`)}
    <!-- the pocket -->
    <path d=${`M${t} ${e} H${C} V${H-r} Q${C} ${H} ${C-r} ${H} H${t} Z`} fill="#3a6db7" fill-opacity="0.42" />
    <!-- its floor, seen from just above -->
    <path d=${`M${t} ${H-L} H${C-3} Q${C-2} ${H-2} ${C-r} ${H} H${t} Z`} fill="#a9c7ec" fill-opacity="0.4" />
    <!-- a far edge of the moulding, faint through two walls -->
    <path d=${`M${C-18} ${e+12} L${t+26} ${H-L-6}`} stroke="#1d4486" stroke-opacity="0.22" stroke-width="3" />
    <!-- ledge, inner wall and floor edges -->
    <path d=${`M${t} ${e} H${C}`} stroke="#1d4486" stroke-opacity="0.55" stroke-width="3" />
    <path d=${`M${C} ${i} V${H-r} Q${C} ${H} ${C-r} ${H} H${t}`} fill="none" stroke=${o} stroke-opacity="0.75" stroke-width="5" />
    <!-- light caught just inside the inner wall -->
    <path d=${`M${C-8} ${e+8} V${H-r-6}`} stroke="#e6f0fb" stroke-opacity="0.45" stroke-width="3" />
  </g>`}function Ne(){let{cx:V,rx:t,rim:C,crown:e,spoutAt:H,spoutH:r}=I2,L=[],i=60;for(let o=0;o<=i;o++){let a=-1+2*o/i,M=C-(C-e)*Math.pow(Math.max(0,1-Math.pow(Math.abs(a),2.6)),1/1.8),n=Math.min(1,Math.max(0,(.33-Math.abs(a-H))/.14));M-=r*n*n*(3-2*n),L.push(`${(V+a*(t+1.5)).toFixed(1)} ${M.toFixed(1)}`)}return`M${L.join(" L")}`}function Ge(V){let t=A=>`url(#${V}-${A})`,{cx:C,rx:e,ry:H,base:r,rim:L,crown:i,spoutAt:o,spoutH:a}=I2,M=C-e,n=C+e,s=C+o*e,d=i-a,l=Ne();return x`
    <!-- soft shadow on the lid around the cap -->
    <ellipse cx=${C} cy=${r+1} rx=${e+10} ry=${H+4} fill="#000" opacity="0.14" filter=${t("soft")} />
    <!-- skirt -->
    <path d=${`M${M} ${L} V${r} A${e} ${H} 0 0 0 ${n} ${r} V${L} A${e} ${H} 0 0 1 ${M} ${L} Z`} fill=${t("nozSkirt")} />
    <path d=${`M${M+1} ${r} A${e} ${H} 0 0 0 ${n-1} ${r}`} fill="none" stroke="#7f8995" stroke-opacity="0.6" stroke-width="2" />
    <!-- shadow the dome's lip throws on the top of the skirt -->
    <path d=${`M${M} ${L+1} A${e} ${H} 0 0 0 ${n} ${L+1} V${L+6} A${e} ${H} 0 0 1 ${M} ${L+6} Z`} fill="#000" opacity="0.07" />
    <!-- dome and spout -->
    <path d=${`${l} L${n} ${L} A${e} ${H} 0 0 1 ${M} ${L} Z`} fill=${t("nozzle")} />
    <path d=${l} fill="none" stroke="#aab3bd" stroke-opacity="0.7" stroke-width="1.5" />
    <ellipse cx=${C-.32*e} cy=${i+8} rx=${.4*e} ry="5.5" fill="#fff" opacity="0.8" />
    <!-- groove between dome and skirt -->
    <path d=${`M${M} ${L} A${e} ${H} 0 0 0 ${n} ${L}`} fill="none" stroke="#97a1ac" stroke-width="2" />
    <path d=${`M${M+3} ${L+2.4} A${e-3} ${H} 0 0 0 ${n-3} ${L+2.4}`} fill="none" stroke="#fff" stroke-opacity="0.9" stroke-width="1.4" />
    <!-- the curved mist slot on top of the spout, just showing over its front lip -->
    <path d=${`M${s-17} ${d+2.6} Q${s} ${d-.2} ${s+17} ${d+1.8} Q${s} ${d+3.6} ${s-17} ${d+2.6} Z`} fill="#3a424c" />
    <path d=${`M${s-21} ${d+4.4} Q${s} ${d+1.6} ${s+21} ${d+3.6}`} fill="none" stroke="#fff" stroke-width="1.5" />`}function r6(V,t){let C=d=>`${t}-${d}`,e=d=>`url(#${C(d)})`,H=V.tankLifted?-95:0,r=t6(V.waterLevel),L=V.nightLight,i="#ffe2b0",o=V.misting,a=`M${b.lt} ${b.top} L${b.rt} ${b.top} L${b.rb} ${b.bot} L${b.lb} ${b.bot} Z`,M=`M${F.lt} ${F.top+6} Q${F.lt} ${F.top} ${F.lt+8} ${F.top} H${F.rt-8} Q${F.rt} ${F.top} ${F.rt} ${F.top+6}
    L${F.rb} ${F.bot-30} Q${F.rb-2} ${F.bot} ${F.rb-32} ${F.bot} H${F.lb+32} Q${F.lb+2} ${F.bot} ${F.lb} ${F.bot-30} Z`,n=`M${I.tl} ${I.top} L${I.tr} ${I.top} L${I.br} ${I.bot} L${I.bl} ${I.bot} Z`,s=x`
    <!-- contact shadow -->
    <ellipse cx="1055" cy=${F.bot+22} rx="430" ry="26" fill=${e("shadow")} />

    <!-- BASE -->
    <path d=${M} fill=${e("baseH")} />
    <path d=${M} fill=${e("baseV")} />
    <path d=${`M${F.lb+30} ${F.bot-1} H${F.rb-30}`} stroke="#5a6068" stroke-opacity="0.45" stroke-width="5" stroke-linecap="round" />
    <path d=${`M${F.lb+40} ${F.bot+9} H${F.rb-40}`} stroke="#1a1d21" stroke-opacity=${V.dark?.7:.5} stroke-width="16" stroke-linecap="round" />
    <rect x=${F.lt+4} y=${F.top} width=${F.rt-F.lt-8} height="5" fill="#ffffff" />
    <rect x=${F.lt+2} y=${F.top+6} width=${F.rt-F.lt-4} height="3" fill="#000" opacity="0.1" />
    <!-- night light shining up out of the base -->
    <rect x=${F.lt+60} y=${F.top-6} width=${F.rt-F.lt-120} height="8" rx="4" fill=${i}
      opacity=${L*.9} style="transition: opacity .6s" />
    ${p3(898,1012,De,!1)} ${p3(898,1078,Ee,!0)}
    ${p3(1209,1011,Fe,!0)} ${p3(1209,1077,H0,!1)}
    ${Ie(V,t)}

    <!-- TANK, LID and NOZZLE (lift off together) -->
    <g transform="translate(0 ${H})" style="transition: transform .6s cubic-bezier(.3,.7,.2,1)">
      ${V.tankLifted?x`<rect x=${b.lb+20} y=${b.bot} width=${b.rb-b.lb-40} height=${-H} fill="#000" opacity="0.16" filter=${e("soft")} />`:null}
      <g clip-path=${e("tankClip")}>
        <!-- see-through blue plastic (back wall), deeper under the lid -->
        ${V.dark?x`<rect x=${b.lt} y=${b.top} width=${b.rt-b.lt} height=${b.bot-b.top} fill="#9fb4d2" opacity="0.2" />`:null}
        <rect x=${b.lt} y=${b.top} width=${b.rt-b.lt} height=${b.bot-b.top} fill=${e("tankBody")} />
        <rect x=${b.lt} y=${b.top} width=${b.rt-b.lt} height=${b.bot-b.top} fill=${e("tankEdge")} />

        <!-- under the lid: the rim, and the stepped collar the mist tube hangs from (the nozzle sits right above it) -->
        <rect x=${b.lt} y=${b.top} width=${b.rt-b.lt} height="18" fill="#22477f" opacity="0.8" />
        <path d=${`M1022 236 H${b.rt-L0.w}`} stroke="#1d4486" stroke-opacity="0.3" stroke-width="3" />
        <path d="M806 228 H1022 V256 L1012 262 V278 L990 292 H845 L823 278 V262 L806 256 Z" fill=${e("collar")} />
        <path d="M806 230 H1022" stroke="#7da6de" stroke-width="3" />
        <path d="M823 262 H1012" stroke="#1d4486" stroke-opacity="0.6" stroke-width="3" />
        <!-- lift handles, one in each side wall -->
        ${X9("left")} ${X9("right")}

        <!-- mist tube: a tapered cylinder from the collar down into its socket -->
        <path d=${n} fill=${e("tube")} />
        <g clip-path=${e("tubeClip")} opacity=${o?1:0} style="transition: opacity 1s">
          <rect class="tube-mist" x=${I.tl-10} y="0" width="180" height="200" fill=${e("tubeMist")} />
          <rect class="tube-mist d2" x=${I.tl-10} y="0" width="180" height="200" fill=${e("tubeMist")} />
        </g>
        <path d=${`M${I.tl+30} ${I.top+4} L${I.bl+24} ${I.bot-8}`} stroke="#ffffff" stroke-opacity="0.32" stroke-width="10" stroke-linecap="round" />
        <path d=${`M${I.tl+4} ${I.top+2} L${I.bl+3} ${I.bot}`} stroke="#1d4486" stroke-opacity="0.45" stroke-width="4" />
        <path d=${`M${I.tr-4} ${I.top+2} L${I.br-3} ${I.bot}`} stroke="#1d4486" stroke-opacity="0.55" stroke-width="5" />

        <!-- frosted tray moulded into the tank floor -->
        <path d="M728 736 H1392 Q1404 736 1406 750 L1420 872 Q1421 888 1404 888 H708 Q690 888 692 872 L716 750 Q718 736 728 736 Z" fill=${e("tray")} />
        <path d="M728 736 H1392 Q1404 736 1406 750 L1420 872 M692 872 L716 750 Q718 736 728 736" fill="none" stroke="#eef6ff" stroke-opacity="0.55" stroke-width="8" />
        <path d="M716 760 Q718 748 730 748 H1390 Q1400 748 1402 760" fill="none" stroke="#5f87c0" stroke-opacity="0.25" stroke-width="6" />
        <path d="M736 752 H1386" stroke="#7fa3d3" stroke-opacity="0.5" stroke-width="3" />
        <path d="M700 884 H1412" stroke="#ffffff" stroke-opacity="0.6" stroke-width="4" />

        <!-- frosted socket the tube stands in -->
        <path d="M800 712 Q800 698 814 698 H958 Q972 698 972 712 V832 Q972 848 956 848 H816 Q800 848 800 832 Z" fill=${e("frost")} />
        <path d="M800 712 Q800 698 814 698 H860 V848 H816 Q800 848 800 832 Z" fill="#9dbde4" opacity="0.28" />
        <path d="M806 700 H966" stroke="#ffffff" stroke-opacity="0.8" stroke-width="4" />
        <path d=${`M${I.bl-1} 700 V752 Q${(I.bl+I.br)/2} 764 ${I.br+1} 752 V700`} fill="#4a7fc6" opacity="0.38" />

        <!-- night-light lens: a small clear dome -->
        <ellipse cx="1040" cy="880" rx="36" ry="9" fill="#cfe1f5" />
        <path d="M1016 880 A24 26 0 0 1 1064 880 Z" fill=${e("dome")} />
        <ellipse cx="1031" cy="864" rx="7" ry="5" fill="#ffffff" opacity="0.85" />

        <!-- ribbed filter cap in its round recess -->
        <ellipse cx="1210" cy="834" rx="86" ry="22" fill="#a9c6ea" />
        <ellipse cx="1210" cy="834" rx="86" ry="22" fill="none" stroke="#eef5fd" stroke-width="4" />
        <ellipse cx="1210" cy="838" rx="70" ry="15" fill="#86a9d8" opacity="0.7" />
        <path d="M1152 752 Q1152 738 1166 738 H1252 Q1266 738 1266 752 V838 Q1209 852 1152 838 Z" fill=${e("frostCyl")} />
        ${Array.from({length:9},(d,l)=>{let A=1160+l*12.5,v=1-Math.abs((A-1209)/60);return x`<path d=${`M${A} 752 V836`} stroke="#7e9fcc" stroke-opacity=${(.25+.45*(1-v)).toFixed(2)} stroke-width="3.5" />`})}
        <ellipse cx="1209" cy="745" rx="52" ry="8" fill="#eef5fd" opacity="0.85" />

        <!-- water: tints everything below its surface -->
        ${V.waterLevel>0?x`<g>
              <rect x=${b.lt} y=${r} width=${b.rt-b.lt} height=${b.bot-r} fill=${e("water")} />
              <g class=${o?"wave":"wave still"}>
                <path d=${J9(r,b.lt-240,b.rt+240)} fill="none" stroke="#f2f8ff" stroke-opacity="0.85" stroke-width="3" />
                <path d=${J9(r+9,b.lt-240,b.rt+240)} fill="none" stroke="#123a7a" stroke-opacity="0.18" stroke-width="8" />
              </g>
            </g>`:null}

        <!-- front wall of the tank over everything inside -->
        <rect x=${b.lt} y=${b.top} width=${b.rt-b.lt} height=${b.bot-b.top} fill="#3a78cc" opacity="0.1" />
      </g>
      <!-- gloss on the plastic -->
      <path d=${a} fill=${e("sheen")} opacity="0.45" />
      <!-- night light glow through water and plastic -->
      <g clip-path=${e("tankClip")} opacity=${L} style="transition: opacity .8s">
        <rect x=${b.lt} y=${b.top} width=${b.rt-b.lt} height=${b.bot-b.top} fill=${e("nl")} style="mix-blend-mode:screen" />
      </g>
      <path d=${`M${b.lt+5} ${b.top+10} L${b.lb+5} ${b.bot-4}`} stroke="#ffffff" stroke-opacity="0.42" stroke-width="5" />
      <path d=${`M${b.rt-6} ${b.top+10} L${b.rb-6} ${b.bot-4}`} stroke="#ffffff" stroke-opacity="0.28" stroke-width="4" />
      <!-- logo (printed grey on the tank) -->
      <text x="1076" y="374" text-anchor="middle" font-family="'Avenir Next','Montserrat','Helvetica Neue',Arial,sans-serif"
        font-size="74" font-weight="500" fill="#7b8592" fill-opacity="0.9" letter-spacing="-1">lēvoit</text>
      <!-- white lid -->
      <rect x=${i1.l} y=${i1.top} width=${i1.r-i1.l} height=${i1.face-i1.top+2} rx="5" fill=${e("lidTop")} />
      <rect x=${i1.l} y=${i1.face} width=${i1.r-i1.l} height=${i1.bot-i1.face} rx="6" fill=${e("lidFace")} />
      <path d=${`M${i1.l+4} ${i1.face+1} H${i1.r-4}`} stroke="#ffffff" stroke-width="3" />
      <path d=${`M${i1.l+2} ${i1.bot} H${i1.r-2}`} stroke="#25303d" stroke-opacity="0.55" stroke-width="5" />
      <!-- nozzle -->
      ${Ge(t)}
    </g>`;return c`<svg viewBox=${V.trace?`0 0 ${j9.w} ${j9.h}`:`0 0 ${A3[0]} ${A3[1]}`}
    preserveAspectRatio="xMidYMid meet" role="img" aria-label="Levoit Classic 300S humidifier">
    <defs>
      <linearGradient id=${C("baseH")} x1="0" x2="1">
        <stop offset="0" stop-color="#cdd2d8" />
        <stop offset="0.04" stop-color="#e6e9ec" />
        <stop offset="0.18" stop-color="#f7f8f9" />
        <stop offset="0.5" stop-color="#ffffff" />
        <stop offset="0.86" stop-color="#f1f3f5" />
        <stop offset="0.97" stop-color="#d9dde2" />
        <stop offset="1" stop-color="#c4cad1" />
      </linearGradient>
      <linearGradient id=${C("baseV")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#000" stop-opacity="0.12" />
        <stop offset="0.05" stop-color="#000" stop-opacity="0" />
        <stop offset="0.85" stop-color="#000" stop-opacity="0.02" />
        <stop offset="1" stop-color="#000" stop-opacity="0.12" />
      </linearGradient>
      <linearGradient id=${C("tankBody")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#1f4f99" stop-opacity="0.8" />
        <stop offset="0.07" stop-color="#2f69bd" stop-opacity="0.62" />
        <stop offset="0.45" stop-color="#3f7fd0" stop-opacity="0.5" />
        <stop offset="0.75" stop-color="#4b8ad6" stop-opacity="0.46" />
        <stop offset="1" stop-color="#5d9be0" stop-opacity="0.42" />
      </linearGradient>
      <linearGradient id=${C("tankEdge")} x1="0" x2="1">
        <stop offset="0" stop-color="#173a70" stop-opacity="0.45" />
        <stop offset="0.04" stop-color="#173a70" stop-opacity="0.12" />
        <stop offset="0.16" stop-color="#173a70" stop-opacity="0" />
        <stop offset="0.84" stop-color="#173a70" stop-opacity="0" />
        <stop offset="0.96" stop-color="#173a70" stop-opacity="0.14" />
        <stop offset="1" stop-color="#173a70" stop-opacity="0.38" />
      </linearGradient>
      <linearGradient id=${C("water")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#1d5fc4" stop-opacity="0.2" />
        <stop offset="1" stop-color="#103f96" stop-opacity="0.3" />
      </linearGradient>
      <linearGradient id=${C("collar")} x1="0" x2="1">
        <stop offset="0" stop-color="#244f93" />
        <stop offset="0.35" stop-color="#3a6cb6" />
        <stop offset="0.7" stop-color="#2e5fa8" />
        <stop offset="1" stop-color="#1f4787" />
      </linearGradient>
      <linearGradient id=${C("tray")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#a8c8ee" stop-opacity="0.85" />
        <stop offset="0.2" stop-color="#bcd7f4" stop-opacity="0.9" />
        <stop offset="1" stop-color="#d4e7fa" stop-opacity="0.95" />
      </linearGradient>
      <linearGradient id=${C("frost")} x1="0" x2="1">
        <stop offset="0" stop-color="#d3e3f6" />
        <stop offset="0.45" stop-color="#f1f6fc" />
        <stop offset="1" stop-color="#d7e6f7" />
      </linearGradient>
      <linearGradient id=${C("frostCyl")} x1="0" x2="1">
        <stop offset="0" stop-color="#b3cdec" />
        <stop offset="0.3" stop-color="#e8f1fb" />
        <stop offset="0.6" stop-color="#d6e6f8" />
        <stop offset="1" stop-color="#9fbde4" />
      </linearGradient>
      <radialGradient id=${C("dome")} cx="0.4" cy="0.35" r="0.7">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0.95" />
        <stop offset="0.5" stop-color="#cfe2f7" stop-opacity="0.8" />
        <stop offset="1" stop-color="#8fb3e0" stop-opacity="0.85" />
      </radialGradient>
      <linearGradient id=${C("sheen")} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity="0" />
        <stop offset="0.36" stop-color="#fff" stop-opacity="0" />
        <stop offset="0.42" stop-color="#fff" stop-opacity="0.3" />
        <stop offset="0.48" stop-color="#fff" stop-opacity="0.04" />
        <stop offset="0.56" stop-color="#fff" stop-opacity="0.14" />
        <stop offset="0.6" stop-color="#fff" stop-opacity="0" />
        <stop offset="1" stop-color="#fff" stop-opacity="0" />
      </linearGradient>
      <linearGradient id=${C("tube")} x1="0" x2="1">
        <stop offset="0" stop-color="#2a5ea8" />
        <stop offset="0.12" stop-color="#3a70bd" />
        <stop offset="0.32" stop-color="#5b91d6" />
        <stop offset="0.55" stop-color="#4a82cb" />
        <stop offset="0.85" stop-color="#3468b3" />
        <stop offset="1" stop-color="#25579f" />
      </linearGradient>
      <linearGradient id=${C("tubeMist")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity="0" />
        <stop offset="0.5" stop-color="#fff" stop-opacity="0.55" />
        <stop offset="1" stop-color="#fff" stop-opacity="0" />
      </linearGradient>
      <linearGradient id=${C("lidTop")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#e3e6ea" />
        <stop offset="1" stop-color="#f5f6f8" />
      </linearGradient>
      <linearGradient id=${C("lidFace")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#ffffff" />
        <stop offset="1" stop-color="#e4e7eb" />
      </linearGradient>
      <linearGradient id=${C("nozzle")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#ffffff" />
        <stop offset="0.45" stop-color="#f4f6f8" />
        <stop offset="0.8" stop-color="#e2e6ea" />
        <stop offset="1" stop-color="#ccd2d9" />
      </linearGradient>
      <!-- the cap's skirt is a short cylinder, lit from the upper left -->
      <linearGradient id=${C("nozSkirt")} x1="0" x2="1">
        <stop offset="0" stop-color="#c9cfd6" />
        <stop offset="0.12" stop-color="#eceff2" />
        <stop offset="0.38" stop-color="#ffffff" />
        <stop offset="0.75" stop-color="#eef0f3" />
        <stop offset="0.94" stop-color="#d3d8de" />
        <stop offset="1" stop-color="#bfc6ce" />
      </linearGradient>
      <linearGradient id=${C("lcdGloss")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity="0.14" />
        <stop offset="0.42" stop-color="#fff" stop-opacity="0.03" />
        <stop offset="0.43" stop-color="#fff" stop-opacity="0" />
      </linearGradient>
      <radialGradient id=${C("nl")} cx="0.5" cy="1" r="0.9">
        <stop offset="0" stop-color=${i} stop-opacity="0.95" />
        <stop offset="0.45" stop-color=${i} stop-opacity="0.35" />
        <stop offset="1" stop-color=${i} stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${C("room")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color=${i} stop-opacity="0.5" />
        <stop offset="1" stop-color=${i} stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${C("shadow")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#000" stop-opacity=${V.dark?.55:.3} />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
      <filter id=${C("led")} x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="2.6" result="b" />
        <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
      <filter id=${C("soft")} x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="5" /></filter>
      <clipPath id=${C("tankClip")}>
        <path d=${`M${b.lt} ${b.top} L${b.rt} ${b.top} L${b.rb} ${b.bot} L${b.lb} ${b.bot} Z`} />
      </clipPath>
      <clipPath id=${C("tubeClip")}><path d=${`M${I.tl} ${I.top} L${I.tr} ${I.top} L${I.br} ${I.bot} L${I.bl} ${I.bot} Z`} /></clipPath>
    </defs>
    ${V.trace?s:x`
        <!-- light the night light throws into the room -->
        <ellipse cx="200" cy="262" rx="210" ry="175" fill=${e("room")} opacity=${L*(V.dark?.7:.35)} style="transition: opacity .8s" />
        <g transform=${`translate(${C6} ${e6}) scale(${i0})`}>${s}</g>`}
  </svg>`}function J9(V,t,C){let e=`M${t} ${V}`;for(let H=t;H<C;H+=110)e+=" q27.5 -5 55 0 t55 0";return e}var L6=`
  .wave { animation: aa-wave 3.2s linear infinite; }
  .wave.still { animation-duration: 9s; }
  @keyframes aa-wave { from { transform: translateX(0); } to { transform: translateX(-110px); } }
  .tube-mist { animation: aa-rise 2.4s linear infinite; }
  .tube-mist.d2 { animation-delay: -1.2s; }
  @keyframes aa-rise { from { transform: translateY(760px); } to { transform: translateY(80px); } }
  .blink { animation: aa-blink 1s steps(2, start) infinite; }
  .blink-fast { animation: aa-blink .7s steps(2, start) infinite; }
  @keyframes aa-blink { to { opacity: 0.15; } }
`;function i6(){let V="demo_levoit_300s",t="bedroom_humidifier";return{platform:"vesync",device:W(V,"VeSync","Classic300S","Bedroom Humidifier",{sw_version:"1.0.07"}),entities:[{entity_id:`humidifier.${t}`,state:"on",attributes:{friendly_name:"Bedroom Humidifier",available_modes:["auto","normal","sleep"],min_humidity:30,max_humidity:80,current_humidity:41,humidity:50,mode:"auto",supported_features:1,device_class:"humidifier"},reg:{translation_key:"vesync"}},{entity_id:`number.${t}_mist_level`,state:"5",attributes:{friendly_name:"Bedroom Humidifier Mist level",min:1,max:9,step:1,mode:"slider"},reg:{translation_key:"mist_level"}},{entity_id:`select.${t}_night_light_level`,state:"off",attributes:{friendly_name:"Bedroom Humidifier Night light level",options:["bright","dim","off"]},reg:{translation_key:"night_light_level",entity_category:"config"}},{entity_id:`switch.${t}_display`,state:"on",attributes:{friendly_name:"Bedroom Humidifier Display"},reg:{translation_key:"display",entity_category:"config"}},{entity_id:`switch.${t}_auto_off`,state:"off",attributes:{friendly_name:"Bedroom Humidifier Auto Off"},reg:{translation_key:"auto_off_config",entity_category:"config"}},{entity_id:`binary_sensor.${t}_low_water`,state:"off",attributes:{friendly_name:"Bedroom Humidifier Low water",device_class:"problem"},reg:{translation_key:"water_lacks"}},{entity_id:`binary_sensor.${t}_water_tank_lifted`,state:"off",attributes:{friendly_name:"Bedroom Humidifier Water tank lifted",device_class:"problem"},reg:{translation_key:"water_tank_lifted"}},{entity_id:`sensor.${t}_humidity`,state:"41",attributes:{friendly_name:"Bedroom Humidifier Humidity",device_class:"humidity",unit_of_measurement:"%",state_class:"measurement"}}],service(C,e,H,r){let L=r.entity_id,i=`humidifier.${t}`;return e==="humidifier"?(H==="turn_on"?C.set(i,"on"):H==="turn_off"?C.set(i,"off"):H==="toggle"?C.set(i,C.get(i)?.state==="on"?"off":"on"):H==="set_mode"?(C.set(i,"on",{mode:r.mode}),r.mode==="sleep"?C.set(`switch.${t}_display`,"off"):C.set(`switch.${t}_display`,"on")):H==="set_humidity"&&C.set(i,void 0,{humidity:Number(r.humidity)}),!0):(e==="number"&&H==="set_value"&&C.set(L,String(r.value)),e==="select"&&H==="select_option"&&C.set(L,String(r.option)),e==="switch"&&C.set(L,H==="turn_on"?"on":H==="turn_off"||C.get(L)?.state==="on"?"off":"on"),!0)},tick(C,e){let H=C.get(`humidifier.${t}`);if(!H)return;let r=Number(H.attributes.current_humidity??41),L=Number(H.attributes.humidity??50),i=H.state==="on"&&C.get(`binary_sensor.${t}_low_water`)?.state!=="on",o=Number(C.get(`number.${t}_mist_level`)?.state??5),a=i?H.attributes.mode==="auto"?L:38+o*3:36,M=A5(r,a,i?.05+o*.012:.02,e);if(Math.round(M*10)!==Math.round(r*10)){let n=Math.round(M);C.set(`humidifier.${t}`,void 0,{current_humidity:Math.round(M*10)/10}),C.set(`sensor.${t}_humidity`,String(n))}}}}function m1(V,t,C){try{if(V?.entities&&V?.devices){let e=Y1(V,t,C);if(e.length)return{device:e[0]}}}catch{}return{demo:!0}}var We={off:0,dim:.5,bright:1},a0=class extends U{constructor(){super(...arguments);this.primaryRole="humidifier";this.viewBox=A3;this.defaultName="Levoit Classic 300S";this.roleSpecs={humidifier:{domains:["humidifier"],keys:["vesync"],anyOfDomain:!0},mist_level:{domains:["number"],keys:["mist_level"],patterns:[/mist_level$/,/mist/]},night_light:{domains:["select","light","number"],keys:["night_light_level","night_light"],patterns:[/night_light/]},display:{domains:["switch"],keys:["display"],patterns:[/_display$/]},auto_off:{domains:["switch"],keys:["auto_off_config","automatic_stop"],patterns:[/auto_off|automatic_stop/]},water_lacks:{domains:["binary_sensor"],keys:["water_lacks"],patterns:[/low_water|water_lacks|lack/]},tank_lifted:{domains:["binary_sensor"],keys:["water_tank_lifted"],patterns:[/tank_lifted/]},humidity:{domains:["sensor"],deviceClasses:["humidity"],patterns:[/humidity$/]}}}static getConfigElement(){return document.createElement("levoit-classic-300s-card-editor")}static getStubConfig(C){return m1(C,["vesync"],e=>/classic ?300s|luh-a601s/.test(e.model)||/classic ?300s/.test(e.name))}getGridOptions(){return{columns:12,rows:"auto",min_columns:6}}demoFixture(){return i6()}uiMode(){let C=this.pending("mode",this.attr("humidifier","mode"));return C==="sleep"?"sleep":C==="auto"||C==="humidity"?"auto":"manual"}haModeFor(C){let e=this.attr("humidifier","available_modes")??["auto","normal","sleep"];return C==="manual"?e.includes("normal")?"normal":e.includes("manual")?"manual":"normal":C}current(){return this.num("humidifier","current_humidity")??this.num("humidity")}target(){return this.pending("target",this.num("humidifier","humidity"))}mistLevel(){let C=this.pending("mist",this.num("mist_level"));return Math.max(1,Math.min(9,Math.round(C??5)))}nightLevel(){let C=this.ent("night_light");if(!C)return 0;let e=C.entity_id.split(".")[0];if(e==="select")return We[this.pending("night",C.state)]??0;if(e==="light")return C.state==="on"?Number(C.attributes.brightness??255)/255:0;let H=Number(this.pending("night",C.state));return Number.isFinite(H)?H/100:0}waterLow(){return this.isTrue("water_lacks")}tankLifted(){return this.isTrue("tank_lifted")}displayEnabled(){return this.ent("display")?this.pending("display",this.st("display"))==="on":!0}misting(){if(!this.pending("power",this.isOn())||this.waterLow()||this.tankLifted())return!1;if(this.uiMode()==="auto"){let C=this.current(),e=this.target();if(C!==void 0&&e!==void 0&&C>=e+1)return!1}return!0}effectiveLevel(){return this.uiMode()==="sleep"?2:this.mistLevel()}statusText(){let C=this.ent("humidifier");if(!C||C.state==="unavailable")return"Offline";if(!this.pending("power",this.isOn()))return"Off";if(this.tankLifted())return"Water tank removed";if(this.waterLow())return"Out of water";let e=this.uiMode(),H=this.target();return e==="auto"?this.misting()?`Auto \xB7 Humidifying to ${this.fmt(H)}%`:`Auto \xB7 Target ${this.fmt(H)}% reached`:e==="sleep"?"Sleep \xB7 Quiet mist, display off":`Manual \xB7 Mist level ${this.mistLevel()}`}alerts(){let C=[];return this.tankLifted()?C.push({icon:J1,text:"The water tank is off the base. Seat it to resume."}):this.waterLow()&&C.push({icon:J1,text:"Water tank is empty. Refill it to resume misting."}),C}stats(){let C=this.current(),e=this.uiMode(),H=this.pending("power",this.isOn());return[{key:"hum",icon:F2,label:"Humidity",value:this.fmt(C),unit:"%",entity:this.eid("humidity")??this.eid("humidifier")},{key:"mist",icon:D2,label:"Mist",value:H?e==="sleep"?"Quiet":String(this.mistLevel()):"Off",unit:H&&e!=="sleep"?"/9":void 0,sub:e==="auto"&&H?"Auto":void 0,entity:this.eid("mist_level")},{key:"water",icon:B2,label:"Water",value:this.tankLifted()?"Removed":this.waterLow()?"Empty":"OK",tone:this.tankLifted()||this.waterLow()?"warn":"good",entity:this.eid("water_lacks")}]}view(){let C=this.pending("power",this.isOn()),e=this.pending("showTarget",!1),H=this.uiMode();return{on:C,displayOn:C&&this.displayEnabled()&&H!=="sleep",displayValue:e?this.target():this.current(),displayBlink:e,mode:H,mistLevel:this.effectiveLevel(),misting:this.misting(),nightLight:this.nightLevel(),waterLow:this.waterLow(),tankLifted:this.tankLifted(),wifi:this.has("humidifier"),waterLevel:this.waterLow()?.05:.68,dark:this.dark}}renderStage(){return r6(this.view(),this.uid)}renderOverlay(){let C=this.current(),e=this.target();return C===void 0?g:c`<div class="hero left">
      <div class="big">${this.fmt(C)}<span class="u">%</span></div>
      <div class="cap">Relative humidity</div>
      ${e!==void 0?c`<div class="cap2">Target ${this.fmt(e)}%</div>`:g}
    </div>`}syncEffects(C){let e=this.view(),H=e.mistLevel;if(e.misting){let r=e.dark,L=r?"236,244,252":"128,150,180";C.set("jet",{kind:"puff",x:o0.x,y:o0.y-1,spreadX:3.5,spreadY:1,rate:10+H*3,angle:c3,cone:.12,speed:[40+H*6,58+H*8],life:[.7,1.1],size:[3.5,9+H*.6],alpha:r?.12+H*.008:.16+H*.01,color:L,drag:1.1,turbulence:4,fadeIn:.1});let i=Math.cos(c3),o=14+H*1.5;C.set("mist",{kind:"puff",x:o0.x+i*o,y:o0.y-o,spreadX:6,spreadY:4,rate:4+H*2.2,angle:(c3-Math.PI/2)/2,cone:.35,speed:[14+H*2.5,26+H*3.5],life:[2.4,3.4+H*.15],size:[9,26+H*2.4],alpha:r?.07+H*.007:.09+H*.009,color:L,drag:.45,gravity:[0,3],turbulence:13,fadeIn:.2});let a=V6(e.waterLevel);C.set("bubbles",{kind:"dot",x:250,y:N2.y+N2.h-6,spreadX:10,rate:.6+H*.18,angle:-Math.PI/2,cone:.15,speed:[22,40],life:[2.5,4],size:[1.1,1.7],alpha:.75,color:"235,245,255",turbulence:4,clip:[N2.x,a+2,N2.w,N2.y+N2.h-a-2]})}else C.set("jet",null),C.set("mist",null),C.set("bubbles",null)}renderControls(){let C=this.pending("power",this.isOn()),e=this.uiMode(),H=this.attr("humidifier","available_modes")??["auto","normal","sleep"],r=[{value:"auto",label:"Auto",icon:T2},{value:"sleep",label:"Sleep",icon:r0},{value:"manual",label:"Manual",icon:Q7}].filter(d=>d.value==="manual"?H.includes("normal")||H.includes("manual"):H.includes(d.value)),L=this.num("humidifier","min_humidity")??30,i=this.num("humidifier","max_humidity")??80,o=this.target(),a=this.nightLevel(),M=a>=1?"Bright":a>0?"Dim":"Off",n=this.displayEnabled(),s=this.st("auto_off")==="on";return c`
      <aa-segmented
        .options=${r}
        .value=${C?e:""}
        label="Mode"
        @value-changed=${d=>this.setMode(d.detail.value)}
      ></aa-segmented>
      <div class="row">
        <div class="row-head"><span>Target humidity${e==="auto"?"":" \xB7 used in Auto"}</span><span class="val">${this.fmt(o)}%</span></div>
        <aa-slider
          novalue
          label="Target humidity"
          unit="%"
          .min=${L}
          .max=${i}
          .step=${1}
          .value=${o??50}
          .marker=${this.current()}
          @value-changing=${()=>this.setPending("showTarget",!0,4e3)}
          @value-changed=${d=>this.setTarget(d.detail.value)}
        ></aa-slider>
      </div>
      ${this.ent("mist_level")?c`<div class="row">
            <div class="row-head">
              <span>Mist level${e==="auto"?" \xB7 set automatically in Auto":""}</span>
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
          </div>`:g}
      <div class="chips">
        ${this.ent("night_light")?c`<button class="chip ${a>0?"on":""}" @click=${()=>this.cycleNight()} title="Night light">
              ${R(a>0?O7:k7)} Night light
              <span class="state">${M}</span>
            </button>`:g}
        ${this.ent("display")?c`<button
              class="chip ${n?"on":""}"
              ?disabled=${e==="sleep"&&C}
              title=${e==="sleep"&&C?"The display stays off in Sleep mode":"Display"}
              @click=${()=>this.toggleSwitch("display","display",n)}
            >
              ${R(P7)} Display <span class="state">${n?"On":"Off"}</span>
            </button>`:g}
        ${this.ent("auto_off")?c`<button
              class="chip ${s?"on":""}"
              title="Turn off automatically once the target humidity is reached"
              @click=${()=>this.toggleSwitch("auto_off","autooff",s)}
            >
              ${R(t0)} Auto off <span class="state">${s?"On":"Off"}</span>
            </button>`:g}
      </div>
    `}setMode(C){let e=this.eid("humidifier");if(!e)return;let H=this.haModeFor(C);this.setPending("mode",H),this.setPending("power",!0),this.call("humidifier","set_mode",{entity_id:e,mode:H})}setTarget(C){let e=this.eid("humidifier");e&&(this.setPending("target",C,2e5),this.setPending("showTarget",!0,4e3),this.call("humidifier","set_humidity",{entity_id:e,humidity:C}))}setMist(C){let e=this.eid("mist_level");e&&(this.setPending("mist",C),this.call("number","set_value",{entity_id:e,value:C}))}cycleNight(){let C=this.ent("night_light");if(!C)return;let e=C.entity_id.split(".")[0],H=this.nightLevel();if(e==="select"){let r=C.attributes.options??["bright","dim","off"],L=H===0?"dim":H<1?"bright":"off",i=r.includes(L)?L:r[0];this.setPending("night",i),this.call("select","select_option",{entity_id:C.entity_id,option:i})}else if(e==="light")H===0?this.call("light","turn_on",{entity_id:C.entity_id,brightness_pct:50}):H<1?this.call("light","turn_on",{entity_id:C.entity_id,brightness_pct:100}):this.call("light","turn_off",{entity_id:C.entity_id});else{let r=H===0?50:H<1?100:0;this.setPending("night",String(r)),this.call("number","set_value",{entity_id:C.entity_id,value:r})}}toggleSwitch(C,e,H){let r=this.eid(C);r&&(this.setPending(e,H?"off":"on"),this.call("switch",H?"turn_off":"turn_on",{entity_id:r}))}};a0.styles=[j,L1,D`${p1(L6)}`,D`:host { --aa-accent: #3d8bfd; }`];var o6={w:500,h:700},m5=[400,460],n0=.53,p6=250-247.5*n0,A6=432-666*n0,W2=(V,t)=>({x:p6+V*n0,y:A6+t*n0}),O={l:55,r:440,top:72,bot:640},Y={back:26,corner:62,front:72},a6=388,G={x:233,y:456,w:12,h:126},G2=(O.l+O.r)/2,M6=W2(O.l+50,52),ze=W2(O.r-50,52),C2={x0:M6.x,x1:ze.x,y:M6.y},u3=W2(G.x,G.y),n6=W2(G.x+G.w,G.y+G.h),G1={x:u3.x,y:u3.y,w:n6.x-u3.x,h:n6.y-u3.y},s6=W2(O.l,O.top),d6=W2(O.r,O.bot),J7={x0:s6.x,x1:d6.x,top:s6.y,bottom:d6.y},v3=(()=>{let V=W2(O.r-6,600);return`M${V.x} ${V.y} C${V.x+22} ${V.y} ${V.x+26} ${V.y+26} ${V.x+40} ${V.y+32} S ${V.x+60} ${V.y+38} ${m5[0]+10} ${V.y+38}`})(),I1={auto:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm-2.2 12.5L12 8l2.2 7.5M10.4 13.4h3.2",laundry:"M8 4l-4 3 2 3 2-1v11h8V9l2 1 2-3-4-3h-2a2 2 0 0 1-4 0z",plug:"M9 3v5M15 3v5M7 8h10v3a5 5 0 0 1-10 0zM12 16v5",wifi:"M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0M12 19.5v.1",bucket:"M6 6h12l-1.4 13H7.4zM5 6h14M9 3h6",defrost:"M12 3s-5 6-5 10a5 5 0 0 0 10 0c0-4-5-10-5-10zM10 13h4M12 11v4",timer:"M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z",lock:"M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5z",pump:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",fan:"M12 12m-2 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0M12 10C11 5 7 4 6 7s3 4 6 5M14 12c5-1 6 3 3 4s-4-3-5-6M10.3 13.2c-2 4.6 1 7.4 3 5.4s-1-4-3.3-5.4",mode:"M7 17V7l5 6 5-6v10",minus:"M7 12h10",power:"M12 4v8M8 6.5a7 7 0 1 0 8 0",plus:"M7 12h10M12 7v10"};function N1(V,t,C,e,H,r=""){let L=e/24;return x`<g class=${r} transform="translate(${t-e/2} ${C-e/2}) scale(${L})">
    <path d=${V} fill="none" stroke=${H} stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" />
  </g>`}function Ue(V,t){let C=V.on,e="#f2f8ff",H="rgba(70,76,86,0.22)",r="#ff4d4f",L=n=>C&&n?e:H,i=V.mode==="low"?1:V.mode==="medium"?2:V.mode==="high"?3:0,o=V.displayValue===void 0?"--":String(Math.max(0,Math.min(99,Math.round(V.displayValue)))).padStart(2," "),a=18,M=C?`url(#${t}-led)`:void 0;return x`
    <rect x="0" y="0" width="380" height="60" rx="4" fill=${`url(#${t}-panel)`} />
    <g filter=${M??""}>
      ${[1,2,3].map((n,s)=>x`<g fill=${L(i===n||V.mode==="dryer"&&n===3)}>
          ${Array.from({length:n},(d,l)=>x`<rect x=${70+s*14+l*3-(n-1)*1.5} y=${a-5} width="1.6" height="10" rx="0.6" />`)}
        </g>`)}
      ${N1(I1.auto,122,a,10,L(V.mode==="auto"))}
      ${N1(I1.laundry,138,a,10,L(V.mode==="dryer"))}
      ${N1(I1.plug,154,a,10,L(!0))}
      <g class=${V.displayBlink&&C?"blink":""}>
        ${E2(C?o:"  ",170,a-10,11,20,{on:e,off:"rgba(70,76,86,0.08)",weight:.2,slant:.06},.3)}
      </g>
      <text x="200" y=${a+9} font-size="6" font-family="Helvetica, Arial, sans-serif" font-weight="700" fill=${L(!0)}>%</text>
      ${N1(I1.wifi,218,a,10,L(V.wifi))}
      ${N1(I1.bucket,234,a,10,C&&V.bucketFull?r:H,V.bucketFull&&C?"blink-slow":"")}
      ${N1(I1.defrost,250,a,10,H)}
      ${N1(I1.timer,266,a,10,H)}
      ${N1(I1.lock,282,a,10,H)}
      ${N1(I1.pump,298,a,10,C&&V.pump?V.pumpFault?r:e:H,V.pumpFault&&C?"blink-slow":"")}
    </g>
    ${[["fan",92],["mode",124],["minus",156],["power",190],["plus",224],["timer",256],["lock",288]].map(([n,s])=>x`<g>
        <circle cx=${s} cy="44" r="8.5" fill="none" stroke="rgba(70,76,86,0.42)" stroke-width="1" />
        ${N1(I1[n],Number(s),44,10,"rgba(70,76,86,0.6)")}
      </g>`)}
  `}var x3=2*Y.front-Y.corner;function M0(V,t=0,C=1,e=12){let H=O.l+14+10*V,r=O.r-14-10*V,L=Y.corner-2-(Y.corner-Y.back-6)*V,i=(Y.front-Y.corner)*(1-V)+1.5*V,o=[];for(let a=0;a<=e;a++){let M=t+(C-t)*a/e;o.push([H+(r-H)*M,L+4*i*M*(1-M)])}return o}var l6=V=>V.map(([t,C],e)=>`${e?"L":"M"}${t.toFixed(1)} ${C.toFixed(2)}`).join(""),qe=Array.from({length:9},(V,t)=>.05+.71*Math.pow(t/8,1.12)),s2={t0:.18,t1:.52,u0:.17,u1:.83};function m6(V,t){let C=s=>`${t}-${s}`,e=s=>`url(#${C(s)})`,H=Math.max(0,Math.min(1,V.bucketFull?1:V.bucket)),r=G.y+G.h*(1-H),L=`M${O.l} ${Y.corner} Q${G2} ${x3} ${O.r} ${Y.corner}
    V${O.bot-24} Q${O.r} ${O.bot} ${O.r-26} ${O.bot} H${O.l+26} Q${O.l} ${O.bot} ${O.l} ${O.bot-24} Z`,i=`M${O.l} ${Y.corner} C${O.l} ${Y.back+16} ${O.l+7} ${Y.back} ${O.l+32} ${Y.back}
    H${O.r-32} C${O.r-7} ${Y.back} ${O.r} ${Y.back+16} ${O.r} ${Y.corner} Q${G2} ${x3} ${O.l} ${Y.corner} Z`,o=M0(s2.t0,s2.u0,s2.u1),a=M0(s2.t1,s2.u0+.01,s2.u1-.01),M=`${l6(o)}L${a.slice().reverse().map(([s,d])=>`${s.toFixed(1)} ${d.toFixed(2)}`).join("L")}Z`,n=x`
    <ellipse cx=${G2} cy=${O.bot+18} rx="250" ry="18" fill=${e("shadow")} />
    <!-- casters -->
    ${[118,377].map(s=>x`<g>
        <rect x=${s-26} y=${O.bot-8} width="52" height="20" rx="5" fill="#26292d" />
        <rect x=${s-18} y=${O.bot+6} width="36" height="17" rx="7" fill="#1b1d20" />
        <rect x=${s-14} y=${O.bot+8} width="14" height="4" rx="2" fill="#4f555d" opacity="0.7" />
      </g>`)}

    <!-- front shell -->
    <path d=${L} fill=${e("bodyH")} />
    <path d=${L} fill=${e("bodyV")} />
    <!-- handle recesses glimpsed at the sides -->
    <path d=${`M${O.l+1.5} 118 v62`} stroke="#9aa1a9" stroke-width="3.5" stroke-linecap="round" opacity="0.65" />
    <path d=${`M${O.r-1.5} 118 v62`} stroke="#8d949c" stroke-width="3.5" stroke-linecap="round" opacity="0.75" />
    <!-- logo -->
    <text x=${G2-8} y="151" text-anchor="middle" font-family="'Avenir Next','Futura','Montserrat','Helvetica Neue',Arial,sans-serif"
      font-size="14.5" font-weight="500" fill="#6b6f75" letter-spacing="0.3">GoveeLife</text>

    <!-- bucket: seam, darker lower edge, level window and caution label -->
    <path d=${`M${O.l+1} ${a6} H${O.r-1}`} stroke="#000" stroke-opacity="0.2" stroke-width="1.6" />
    <path d=${`M${O.l+2} ${a6+2} H${O.r-2}`} stroke="#ffffff" stroke-opacity="0.95" stroke-width="1.6" />
    <path d=${`M${O.l+30} ${O.bot-2} H${O.r-30}`} stroke="#000" stroke-opacity="0.12" stroke-width="4" stroke-linecap="round" />
    <g>
      <rect x=${G.x-2.5} y=${G.y-2.5} width=${G.w+5} height=${G.h+5} rx="8" fill="#e8eaed" />
      <rect x=${G.x} y=${G.y} width=${G.w} height=${G.h} rx="6" fill=${e("win")} />
      <g clip-path=${e("winClip")}>
        <rect x=${G.x} y=${r} width=${G.w} height=${G.y+G.h-r} fill=${e("water")} style="transition: y 1.5s ease, height 1.5s ease" />
        <rect x=${G.x} y=${r} width=${G.w} height="2" fill="#e6f3ff" opacity="0.9" />
      </g>
      <rect x=${G.x+2} y=${G.y+6} width="2.4" height=${G.h-12} rx="1.2" fill="#fff" opacity="0.35" />
    </g>
    <g opacity="0.8">
      <text x="326" y="459" font-family="Helvetica, Arial, sans-serif" font-size="5.2" font-weight="700" fill="#4b4f55">Caution</text>
      ${[0,1,2,3].map(s=>x`<rect x="326" y=${463+s*4} width=${s===3?34:58} height="1.6" fill="#8b9096" />`)}
    </g>

    <!-- top, seen from just above: louvered outlet nearest, vent opening under it, touch panel at the back -->
    <path d=${i} fill=${e("top")} />
    <g clip-path=${e("topClip")}>
      <path d=${M} fill="#7d858f" opacity="0.2" />
      ${[.3,.44,.56,.7].map(s=>{let d=M0(s2.t0,s,s,1)[0],l=M0(s2.t1,s,s,1)[0];return x`<path d=${`M${d[0].toFixed(1)} ${d[1].toFixed(2)}L${l[0].toFixed(1)} ${l[1].toFixed(2)}`} stroke="#fbfcfd" stroke-width="1.1" opacity="0.9" />`})}
      ${qe.map(s=>x`<path d=${l6(M0(s))} fill="none" stroke="#aeb5be" stroke-opacity=${(.75-.3*s).toFixed(2)} stroke-width="1.1" />`)}
      <!-- touch panel along the back edge, foreshortened -->
      <g transform=${`translate(${G2-190*.56} ${Y.back+4}) scale(0.56 ${9/60})`}>${Ue(V,t)}</g>
    </g>
    <path d=${i} fill="none" stroke="#ffffff" stroke-width="1.2" />
    <!-- crease where the top rolls over into the front -->
    <path d=${`M${O.l+2} ${Y.corner} Q${G2} ${x3} ${O.r-2} ${Y.corner}`} fill="none" stroke="#a9b2bf" stroke-opacity="0.75" stroke-width="1.6" />
    <path d=${`M${O.l+4} ${Y.corner+2.6} Q${G2} ${x3+2.6} ${O.r-4} ${Y.corner+2.6}`} fill="none" stroke="#ffffff" stroke-width="3" />
  `;return c`<svg viewBox=${V.trace?`0 0 ${o6.w} ${o6.h}`:`0 0 ${m5[0]} ${m5[1]}`}
    preserveAspectRatio="xMidYMid meet" role="img" aria-label="Govee H7152 dehumidifier">
    <defs>
      <linearGradient id=${C("bodyH")} x1="0" x2="1">
        <stop offset="0" stop-color="#d0d5db" />
        <stop offset="0.035" stop-color="#eceef1" />
        <stop offset="0.2" stop-color="#fafbfc" />
        <stop offset="0.5" stop-color="#ffffff" />
        <stop offset="0.82" stop-color="#f2f3f5" />
        <stop offset="0.96" stop-color="#dcdfe3" />
        <stop offset="1" stop-color="#c6ccd2" />
      </linearGradient>
      <linearGradient id=${C("bodyV")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity="0.5" />
        <stop offset="0.05" stop-color="#fff" stop-opacity="0" />
        <stop offset="0.75" stop-color="#000" stop-opacity="0" />
        <stop offset="1" stop-color="#000" stop-opacity="0.08" />
      </linearGradient>
      <linearGradient id=${C("top")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#e9ecef" />
        <stop offset="0.3" stop-color="#f1f3f5" />
        <stop offset="1" stop-color="#fafbfc" />
      </linearGradient>
      <linearGradient id=${C("panel")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#eef0f2" />
        <stop offset="1" stop-color="#e2e5e8" />
      </linearGradient>
      <linearGradient id=${C("win")} x1="0" x2="1">
        <stop offset="0" stop-color="#6c727a" />
        <stop offset="0.5" stop-color="#959ba3" />
        <stop offset="1" stop-color="#6a7078" />
      </linearGradient>
      <linearGradient id=${C("water")} x1="0" x2="1">
        <stop offset="0" stop-color="#3b7fd0" />
        <stop offset="0.5" stop-color="#8cc4ff" />
        <stop offset="1" stop-color="#3b7fd0" />
      </linearGradient>
      <radialGradient id=${C("shadow")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#000" stop-opacity=${V.dark?.6:.32} />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
      <filter id=${C("led")} x="-10%" y="-40%" width="120%" height="180%">
        <feGaussianBlur stdDeviation="0.9" result="b" />
        <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
      <clipPath id=${C("topClip")}><path d=${i} /></clipPath>
      <clipPath id=${C("winClip")}><rect x=${G.x} y=${G.y} width=${G.w} height=${G.h} rx="6" /></clipPath>
    </defs>
    ${V.trace?n:x`
        ${V.pump?x`<g>
              <path d=${v3} fill="none" stroke="#000" stroke-opacity="0.18" stroke-width="7" transform="translate(0 4)" />
              <path d=${v3} fill="none" stroke="#d7dde4" stroke-width="6" stroke-linecap="round" />
              <path d=${v3} fill="none" stroke="#fff" stroke-opacity="0.8" stroke-width="1.4" transform="translate(0 -1.5)" />
              <path class=${V.pumping?"hose-flow":"hose-flow idle"} d=${v3} fill="none" stroke="#5aa9ff"
                stroke-width="3.2" stroke-linecap="round" stroke-dasharray="14 60" opacity=${V.pumping?.9:0} />
            </g>`:null}
        <g transform=${`translate(${p6} ${A6}) scale(${n0})`}>${n}</g>`}
  </svg>`}var c6=`
  .hose-flow { animation: aa-hose 1.6s linear infinite; }
  .hose-flow.idle { animation: none; }
  @keyframes aa-hose { from { stroke-dashoffset: 74; } to { stroke-dashoffset: 0; } }
  .blink { animation: aa-blink 1s steps(2, start) infinite; }
  .blink-slow { animation: aa-blink 1.6s steps(2, start) infinite; }
  @keyframes aa-blink { to { opacity: 0.2; } }
`;function u6(){let V="demo_govee_h7152",t="basement_dehumidifier",C=0;return{platform:"govee",device:W(V,"Govee","H7152","Basement Dehumidifier"),entities:[{entity_id:`humidifier.${t}`,state:"on",attributes:{friendly_name:"Basement Dehumidifier",device_class:"dehumidifier",available_modes:["low","medium","high","auto","dryer"],min_humidity:30,max_humidity:80,humidity:45,mode:"auto",supported_features:1},reg:{translation_key:"govee_humidifier"}},{entity_id:`sensor.${t}_humidity`,state:"58.4",attributes:{friendly_name:"Basement Dehumidifier Humidity",device_class:"humidity",unit_of_measurement:"%",state_class:"measurement"},reg:{translation_key:"sensor_humidity"}},{entity_id:`sensor.${t}_temperature`,state:"64.2",attributes:{friendly_name:"Basement Dehumidifier Temperature",device_class:"temperature",unit_of_measurement:"\xB0F",state_class:"measurement"},reg:{translation_key:"sensor_temperature"}},{entity_id:`sensor.${t}_mode`,state:"pump",attributes:{friendly_name:"Basement Dehumidifier Mode",device_class:"enum",options:["pump","tank"]},reg:{translation_key:"govee_dehumidifier_mode"}},{entity_id:`binary_sensor.${t}_pump_state`,state:"off",attributes:{friendly_name:"Basement Dehumidifier Pump state",device_class:"problem"},reg:{translation_key:"govee_pump_state"}},{entity_id:`binary_sensor.${t}_water_tank_full`,state:"off",attributes:{friendly_name:"Basement Dehumidifier Water tank full",device_class:"problem"},reg:{translation_key:"govee_water_full"}},{entity_id:`button.${t}_clear_water_alert`,state:"unknown",attributes:{friendly_name:"Basement Dehumidifier Clear water alert"},reg:{translation_key:"clear_water_full"}},{entity_id:`binary_sensor.${t}_connectivity`,state:"on",attributes:{friendly_name:"Basement Dehumidifier Connectivity",device_class:"connectivity"},reg:{translation_key:"device_connectivity",entity_category:"diagnostic"}},{entity_id:`sensor.${t}_power`,state:"512",attributes:{friendly_name:"Basement Dehumidifier Power",device_class:"power",unit_of_measurement:"W",state_class:"measurement"},reg:{device_id:"demo_plug"}},{entity_id:`sensor.${t}_energy`,state:"412.7",attributes:{friendly_name:"Basement Dehumidifier Energy",device_class:"energy",unit_of_measurement:"kWh",state_class:"total_increasing"},reg:{device_id:"demo_plug"}}],service(e,H,r,L){let i=`humidifier.${t}`;return H==="humidifier"&&(r==="turn_on"?e.set(i,"on"):r==="turn_off"?e.set(i,"off"):r==="toggle"?e.set(i,e.get(i)?.state==="on"?"off":"on"):r==="set_mode"?e.set(i,"on",{mode:L.mode}):r==="set_humidity"&&e.set(i,void 0,{humidity:Number(L.humidity)})),H==="button"&&r==="press"&&(e.set(`binary_sensor.${t}_water_tank_full`,"off"),e.set(L.entity_id,new Date().toISOString())),!0},tick(e,H){let r=e.get(`humidifier.${t}`);if(!r)return;let L=e.get(`binary_sensor.${t}_water_tank_full`)?.state==="on",i=Number(e.get(`sensor.${t}_humidity`)?.state??58),o=Number(r.attributes.humidity??45),a=r.attributes.mode,M=r.state==="on"&&!L&&(a!=="auto"||i>o),n=a==="low"?.6:a==="high"||a==="dryer"?1.4:1,s=A5(i,M?30:64,M?.06*n:.03,H);Math.abs(s-i)>=.1&&e.set(`sensor.${t}_humidity`,s.toFixed(1));let d=r.state!=="on"?.8:M?480+n*40+Math.random()*20:46;e.set(`sensor.${t}_power`,d.toFixed(0)),C+=H,C>3600&&(C=0)}}}var C4={low:"M5 16h2V8H5zm0 0",medium:"M4 16h2V8H4zm5 0h2V8H9z",high:"M3 16h2V8H3zm5 0h2V8H8zm5 0h2V8h-2z"},s0=class extends U{constructor(){super(...arguments);this.primaryRole="humidifier";this.viewBox=m5;this.defaultName="Govee H7152 Dehumidifier";this.roleSpecs={humidifier:{domains:["humidifier"],keys:["govee_humidifier"],anyOfDomain:!0},humidity:{domains:["sensor"],keys:["sensor_humidity"],deviceClasses:["humidity"],patterns:[/humidity$/]},temperature:{domains:["sensor"],keys:["sensor_temperature"],deviceClasses:["temperature"]},drain_mode:{domains:["sensor"],keys:["govee_dehumidifier_mode","drain_mode"],filter:C=>!C.state?.attributes.options||C.state.attributes.options.includes("pump")},pump_fault:{domains:["binary_sensor"],keys:["govee_pump_state","pump_fault"],patterns:[/pump_(state|fault)$/]},water_full:{domains:["binary_sensor"],keys:["govee_water_full","water_full"],patterns:[/water_(tank_)?full/]},water_latch:{domains:["binary_sensor"],keys:["govee_water_full"],patterns:[/water_tank_full$/],shared:!0},clear_alert:{domains:["button"],keys:["clear_water_full"],patterns:[/clear_water/]},connectivity:{domains:["binary_sensor"],keys:["device_connectivity"],deviceClasses:["connectivity"]},power:{domains:["sensor"],deviceClasses:["power"],units:["W"],patterns:[/_power$/],nearby:!0},energy:{domains:["sensor"],deviceClasses:["energy"],units:["kWh"],patterns:[/_energy$/],nearby:!0}}}static getConfigElement(){return document.createElement("govee-h7152-card-editor")}static getStubConfig(C){return m1(C,["govee","goveelife","mqtt"],e=>e.model.includes("h7152")||e.model.includes("h715"))}demoFixture(){return u6()}mode(){return String(this.pending("mode",this.attr("humidifier","mode")??"auto")).toLowerCase()}target(){return this.pending("target",this.num("humidifier","humidity"))}current(){return this.num("humidity")??this.num("humidifier","current_humidity")}full(){return this.isTrue("water_full")}latched(){return this.isTrue("water_latch")}flaggedFor(){let C=this.latched()?this.ent("water_latch"):this.full()?this.ent("water_full"):void 0;if(!C)return;let e=[Date.parse(String(C.attributes.changed_at??"")),Date.parse(C.last_changed)].filter(i=>Number.isFinite(i));if(!e.length)return;let H=Date.now()-Math.min(...e),r=Math.floor(H/864e5);if(r>=1)return`${r} day${r===1?"":"s"}`;let L=Math.floor(H/36e5);return L>=1?`${L} h`:"under an hour"}pumpMode(){return this.st("drain_mode")==="pump"}compressor(){if(!this.pending("power",this.isOn())||this.full())return!1;let e=this.num("power");if(e!==void 0)return e>=(this._config?.compressor_watts??150);if(this.mode()==="auto"){let H=this.current(),r=this.target();if(H!==void 0&&r!==void 0&&H<=r)return!1}return!0}fanLevel(){if(!this.pending("power",this.isOn()))return 0;let C=this.mode();return C==="low"?1:C==="medium"?2:C==="high"||C==="dryer"?3:this.compressor()?2:this.num("power")!==void 0&&(this.num("power")??0)>15?1:0}statusText(){let C=this.ent("humidifier");if(!C||C.state==="unavailable")return"Offline";if(!this.pending("power",this.isOn()))return"Off";if(this.full()){let i=this.flaggedFor();return`Bucket full${i?` for ${i}`:""} \xB7 stopped`}let e=this.mode(),H=this.target(),r=this.compressor();return e==="auto"?r?`Auto \xB7 Drying to ${this.fmt(H)}%`:`Auto \xB7 ${this.fmt(H)}% reached, idle`:e==="dryer"?"Laundry drying \xB7 High speed":`Continuous \xB7 ${e==="low"?"Low":e==="medium"?"Medium":"High"} speed`}alerts(){let C=[],e=this.flaggedFor(),H=e?` Flagged ${e} ago.`:"";return this.full()?C.push({icon:J1,text:this.pumpMode()?`Bucket full or removed.${H} Check the drain hose and pump.`:`Bucket full or removed.${H} Empty it, then clear the alert.`,tone:"warn"}):this.latched()&&C.push({icon:J1,text:`Govee still flags the bucket full.${H} If it has been emptied, clear the alert.`,tone:"info"}),this.isTrue("pump_fault")&&C.push({icon:A1,text:"Pump malfunction reported. Check the hose for kinks or blockage.",tone:"error"}),C}stats(){let C=[],e=this.ent("temperature");e&&C.push({key:"t",icon:S1,label:"Temperature",value:this.fmt(this.num("temperature"),1),unit:e.attributes.unit_of_measurement,entity:e.entity_id});let H=this.num("power");return this.ent("power")&&C.push({key:"p",icon:C0,label:"Power",value:this.fmt(H),unit:"W",sub:this.compressor()?"Compressor on":(H??0)>15?"Fan only":"Standby",entity:this.eid("power")}),C.push({key:"drain",icon:this.pumpMode()?X7:s3,label:"Drain",value:this.pumpMode()?"Pump":this.ent("drain_mode")?"Bucket":"\u2014",sub:this.full()?`Full${this.flaggedFor()?` \xB7 ${this.flaggedFor()}`:"!"}`:this.isTrue("pump_fault")?"Pump fault":this.latched()?"Alert latched":void 0,tone:this.full()||this.isTrue("pump_fault")?"warn":void 0,entity:this.eid("drain_mode")}),C}view(){let C=this.pending("power",this.isOn()),e=this.pending("showTarget",!1);return{on:C,mode:this.mode(),displayValue:e?this.target():this.current(),displayBlink:e,bucket:this.pumpMode()?.12:.45,bucketFull:this.full(),pump:this.pumpMode(),pumpFault:this.isTrue("pump_fault"),pumping:this.pumpMode()&&this.compressor(),wifi:this.st("connectivity")!=="off",dark:this.dark}}renderStage(){return m6(this.view(),this.uid)}renderOverlay(){let C=this.current();if(C===void 0)return g;let e=this.target();return c`<div class="hero left">
      <div class="big">${this.fmt(C,C%1?1:0)}<span class="u">%</span></div>
      <div class="cap">Room humidity</div>
      ${e!==void 0?c`<div class="cap2">${this.mode()==="auto"?"Target":"Auto target"} ${this.fmt(e)}%</div>`:g}
    </div>`}syncEffects(C){let e=this.fanLevel(),H=this.compressor(),r=this.dark;if(e>0){C.set("exhaust",{kind:"streak",x:(C2.x0+C2.x1)/2,y:C2.y-4,spreadX:(C2.x1-C2.x0)/2-10,spreadY:3,rate:7+e*6,angle:-Math.PI/2,cone:.12,speed:[70+e*25,100+e*30],life:[.8,1.2],size:[1.6,.6],alpha:H?r?.22:.26:r?.14:.16,color:H?r?"255,214,176":"214,138,80":r?"215,225,240":"130,140,155",drag:.6,turbulence:5,fadeIn:.25}),C.set("heat",{kind:"puff",x:(C2.x0+C2.x1)/2,y:C2.y-8,spreadX:60,spreadY:4,rate:H?6+e*2:0,angle:-Math.PI/2,cone:.3,speed:[30,55],life:[1.2,1.8],size:[10,34],alpha:r?.05:.06,color:r?"255,190,130":"240,150,80",drag:.6,turbulence:10});for(let L of[-1,1]){let i=L<0?J7.x0:J7.x1;C.set(`intake${L}`,{kind:"streak",x:i+L*58,y:255,spreadX:14,spreadY:80,rate:2+e*2,angle:L<0?0:Math.PI,cone:.12,speed:[26+e*8,38+e*10],life:[1.3,1.7],size:[1.3,.5],alpha:r?.3:.28,color:r?"130,190,255":"70,135,215",drag:.15,turbulence:3,fadeIn:.35,clip:L<0?[0,150,i-2,260]:[i+2,150,m5[0]-i,260]})}}else for(let L of["exhaust","heat","intake-1","intake1"])C.set(L,null);H&&!this.pumpMode()&&!this.full()?C.set("drip",{kind:"drop",x:G1.x+G1.w/2,y:G1.y+2,spreadX:1,rate:1.2,angle:Math.PI/2,speed:[10,20],life:[.9,1.1],size:[1.1,1.1],alpha:.9,color:"170,215,255",gravity:[0,90],clip:[G1.x,G1.y,G1.w,G1.h],floorY:G1.y+G1.h*.55}):C.set("drip",null)}renderControls(){let C=this.pending("power",this.isOn()),e=(this.attr("humidifier","available_modes")??["low","medium","high","auto","dryer"]).map(n=>n.toLowerCase()),H={auto:["Auto",T2],low:["Low",C4.low],medium:["Med",C4.medium],high:["High",C4.high],dryer:["Dryer",q7]},L=["auto","low","medium","high","dryer"].filter(n=>e.includes(n)).map(n=>({value:n,label:H[n][0],icon:H[n][1]})),i=this.num("humidifier","min_humidity")??30,o=this.num("humidifier","max_humidity")??80,a=this.target(),M=this.mode()==="auto";return c`
      <aa-segmented
        .options=${L}
        .value=${C?this.mode():""}
        label="Mode"
        @value-changed=${n=>this.setMode(n.detail.value)}
      ></aa-segmented>
      <div class="row">
        <div class="row-head">
          <span>Target humidity${M?"":" \xB7 switches to Auto"}</span><span class="val">${this.fmt(a)}%</span>
        </div>
        <aa-slider
          novalue
          label="Target humidity"
          unit="%"
          .min=${i}
          .max=${o}
          .step=${5}
          .value=${a??45}
          .marker=${this.current()}
          @value-changing=${()=>this.setPending("showTarget",!0,4e3)}
          @value-changed=${n=>this.setTarget(n.detail.value)}
        ></aa-slider>
      </div>
      ${(this.full()||this.latched())&&this.ent("clear_alert")?c`<div class="chips">
            <button class="chip" @click=${()=>this.clearAlert()}>
              ${R(s3)} Bucket emptied · clear alert
            </button>
          </div>`:g}
      ${this.has("humidity")?g:c`<div class="row-head"><span>Room humidity needs the Govee account login in the integration options.</span></div>`}
    `}setMode(C){let e=this.eid("humidifier");e&&(this.setPending("mode",C),this.setPending("power",!0),this.call("humidifier","set_mode",{entity_id:e,mode:C}))}setTarget(C){let e=this.eid("humidifier");e&&(this.setPending("target",C,9e4),this.setPending("showTarget",!0,4e3),this.call("humidifier","set_humidity",{entity_id:e,humidity:C}),this.mode()!=="auto"&&(this.attr("humidifier","available_modes")??[]).includes("auto")&&this.setMode("auto"))}clearAlert(){let C=this.eid("clear_alert");C&&this.call("button","press",{entity_id:C})}};s0.styles=[j,L1,D`${p1(c6)}`,D`:host { --aa-accent: #e0892e; }`];var Qe=[[0,9,0,50],[9.1,35.4,51,100],[35.5,55.4,101,150],[55.5,125.4,151,200],[125.5,225.4,201,300],[225.5,325.4,301,500]],Ke=[[0,54,0,50],[55,154,51,100],[155,254,101,150],[255,354,151,200],[355,424,201,300],[425,604,301,500]];function v6(V,t,C){let e=10**C,H=Math.floor(Math.max(0,V)*e)/e;for(let[r,L,i,o]of t)if(H<=L)return Math.round((o-i)/(L-r)*(Math.max(H,r)-r)+i);return 500}function x6(V,t){let C=V!==void 0&&Number.isFinite(V)?v6(V,Qe,1):void 0,e=t!==void 0&&Number.isFinite(t)?v6(t,Ke,0):void 0;if(C===void 0&&e===void 0)return;let H=Math.max(C??0,e??0);return{value:H,category:f3(H),pollutant:e!==void 0&&(C===void 0||e>C)?"PM10":"PM2.5"}}function f3(V){return V<=50?"Good":V<=100?"Moderate":V<=150?"Sensitive groups":V<=200?"Unhealthy":V<=300?"Very unhealthy":"Hazardous"}function f6(V){return["Good","Fair","Moderate","Poor","Very poor"][Math.min(5,Math.max(1,Math.round(V)))-1]}var je={pm25:"PM2.5",pm10:"PM10",o3:"O\u2083",ozone:"O\u2083",no2:"NO\u2082",nitrogendioxide:"NO\u2082",so2:"SO\u2082",sulfurdioxide:"SO\u2082",sulphurdioxide:"SO\u2082",co:"CO",carbonmonoxide:"CO",co2:"CO\u2082",carbondioxide:"CO\u2082",voc:"VOC",hcho:"HCHO",formaldehyde:"HCHO"};function e4(V){if(V.includes(","))return V.split(",").map(C=>e4(C.trim())).filter(Boolean).join(", ");let t=V.toLowerCase().replace(/[^a-z0-9]/g,"");return je[t]??V.charAt(0).toUpperCase()+V.slice(1).replace(/_/g," ")}function z2(V,t,C=1,e="Daily usage"){if(!V.length)return c``;let H=300,r=86,L=14,i=16,o=Math.max(...V.map(d=>d.value),.001),a=3,M=(H-a*(V.length-1))/V.length,n=V.filter(d=>!d.partial).reduce((d,l)=>d+l.value,0)/Math.max(1,V.filter(d=>!d.partial).length),s=d=>L+(r-L-i)*(1-d/o);return c`<svg class="chart" viewBox="0 0 ${H} ${r}" preserveAspectRatio="none" role="img" aria-label=${e}>
    ${n>0?x`<line x1="0" x2=${H} y1=${s(n)} y2=${s(n)} class="avg" />
          <text x=${H} y=${s(n)-3} class="avg-t" text-anchor="end">avg ${n.toFixed(C)} ${t}</text>`:null}
    ${V.map((d,l)=>{let A=l*(M+a),v=Math.max(1.5,r-i-s(d.value));return x`<g>
        <title>${d.title??`${d.label}: ${d.value.toFixed(C)} ${t}`}</title>
        <rect x=${A} y=${r-i-v} width=${M} height=${v} rx=${Math.min(3,M/3)}
          class=${`bar ${d.highlight?"hl":""} ${d.partial?"partial":""}`} />
        ${V.length<=16||l%2===0?x`<text x=${A+M/2} y=${r-4} class="lbl" text-anchor="middle">${d.label}</text>`:null}
      </g>`})}
  </svg>`}function h3(V,t){let C=V.slice(-12),e=r=>r.toLocaleDateString(void 0,{month:"short",day:"numeric"}),H=C.map((r,L)=>{let i=new Date(r.to);return i.setDate(i.getDate()+1),{label:i.toLocaleDateString(void 0,{month:"short"}),value:r.value,highlight:L===C.length-1,title:`${e(r.from)} \u2013 ${e(r.to)}: ${Math.round(r.value)} ${t} over ${r.days} days`}});return c`<div>
    <div class="section-title">
      <span>Last ${C.length} ${C.length===1?"bill":"bills"}</span><span class="aside">${t} · National Grid bills</span>
    </div>
    ${z2(H,t,0,"Usage per bill")}
  </div>`}var c5=D`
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
`;var h6=new Map;async function y1(V,t,C,e,H=["change","sum"],r=600*1e3,L){let i=JSON.stringify([t,C.toISOString().slice(0,13),e,H,L]),o=h6.get(i);if(o&&Date.now()-o.at<r)return o.rows;let a=await V.callWS({type:"recorder/statistics_during_period",start_time:C.toISOString(),statistic_ids:t,period:e,types:H,...L?{units:L}:{}});return h6.set(i,{at:Date.now(),rows:a??{}}),a??{}}function c1(V=0){let t=new Date;return t.setHours(0,0,0,0),t.setDate(t.getDate()-V),t}var g6=new Map;function d2(V,t){let C=t?g6.get(t):null;if(t&&C===void 0){try{C=new Intl.DateTimeFormat("en-US",{timeZone:t,year:"numeric",month:"numeric",day:"numeric"})}catch{C=null}g6.set(t,C)}if(C){let H=C.formatToParts(V),r=L=>Number(H.find(i=>i.type===L)?.value);return new Date(r("year"),r("month")-1,r("day"))}let e=new Date(V);return e.setHours(0,0,0,0),e}function u5(V,t,C){let e=[];for(let r=t-1;r>=0;r--)e.push({day:c1(r),value:0});let H=new Map(e.map((r,L)=>[r.day.toDateString(),L]));for(let r of V)for(let L of r){let i=d2(L.start,C).toDateString(),o=H.get(i);o!==void 0&&typeof L.change=="number"&&(e[o].value+=L.change)}return e}function g3(V,t){let C=[],e=0;for(let H of V){if(typeof H.change!="number")continue;let r=d2(H.start,t),L=C.at(-1),i=L?new Date(L.to):void 0;i?.setDate(i.getDate()+1),L&&i?.getTime()===r.getTime()&&Math.abs(H.change-e)<=1e-6*Math.max(1,Math.abs(e))?(L.to=r,L.days++,L.value+=H.change):(C.push({from:r,to:r,days:1,value:H.change}),e=H.change)}return C.slice(1)}function d0(V){if(V?.length){for(let t=V.length-1;t>=0;t--)if(typeof V[t].sum=="number")return V[t].sum}}function Ye(V,t){let C=new Date(t);return C.setHours(0,0,0,0),V.filter(e=>e.day.getTime()>C.getTime()).reduce((e,H)=>e+H.value,0)}function l0(V){if(!V)return;if(V instanceof Date)return Number.isNaN(V.getTime())?void 0:new Date(V.getUTCFullYear(),V.getUTCMonth(),V.getUTCDate());let t=/^(\d{4})-(\d{2})-(\d{2})/.exec(String(V));if(t)return new Date(Number(t[1]),Number(t[2])-1,Number(t[3]))}function Z3(V){let t=c1(0).getTime(),C=new Date(V);return C.setHours(0,0,0,0),Math.max(0,Math.round((t-C.getTime())/864e5))}function p0(V,t,C,e,H=0){let r=l0(e);if(C==null||!r)return V===void 0?void 0:V+H;let L=Ye(t,r);if(V===void 0)return C+L+H;let i=C-(V-L);return V+i+H}var Z6={w:800,h:1200},A0=[400,520],l2=.565,$=399,O6=262-$*l2,k6=501-990*l2,T6=V=>O6+V*l2,q2=V=>k6+V*l2,J={w:82,top:137,bot:727},b1={w:52.5,top:161,bot:700},o4=104,H4={d:1280,y:302},t4={yc:645,r:82.5},k1={top:680,bot:758,r0:73.5,r1:87},B={r:87,top:758,perfTop:771,perfBot:942,footTop:950,bot:990},L4={y:748,r:85.5},x1={x:77.5,top:227,bot:635},Xe=[250,274.5,291,297,319,340,358,378,397,414,429,446,461,475,489,499,514,526,537,548,558,566,577,586,594,603,610,618,625],x5=T6($),m0=B.r*l2,dL={top:q2(J.top),outerHalfW:J.w*l2,inner:{halfW:b1.w*l2,top:q2(b1.top),bottom:q2(b1.bot)}},T1={top:q2(B.perfTop),bottom:q2(B.perfBot)},S6={white_silver:{face:"#f3f6f9",faceHi:"#ffffff",edge:"#cbd0d4",lip:"#c9ced4",slot:"#2b2f35",side:["#b3b9c0","#eef1f4","#d3d8dd"],tunnel:["#868b92","#cfd3d8","#f0f2f5"],cone:[[0,"#dcdcde"],[.05,"#b4b2b6"],[.13,"#555256"],[.22,"#29272a"],[.33,"#333134"],[.43,"#7a7a7d"],[.51,"#b3b4b6"],[.58,"#c6c7c8"],[.66,"#8c8b8e"],[.75,"#3c3a3d"],[.85,"#242125"],[.93,"#4d4a4c"],[.98,"#a9a6a9"],[1,"#c3c0c4"]],metal:[[0,"#a9b0b8"],[.06,"#c3c9d0"],[.16,"#7f878f"],[.34,"#e3e8f0"],[.47,"#ffffff"],[.6,"#c6cdd4"],[.84,"#81888f"],[.95,"#b9c0c7"],[1,"#a1a8af"]],holes:"#07090c",foot:[[0,"#dfe2e7"],[.08,"#cdd1d9"],[.3,"#ececf2"],[.46,"#ffffff"],[.62,"#fbfcfe"],[.8,"#dfe1e6"],[.92,"#c9ccd4"],[1,"#dadde2"]]},iron_blue:{face:"#a2a5ae",faceHi:"#c4c6ce",edge:"#7b7f86",lip:"#5c6067",slot:"#24272c",side:["#6c7078","#b9bcc4","#8f939b"],tunnel:["#55585e","#8d9199","#b8bbc3"],cone:[[0,"#cac9cc"],[.06,"#aca9ac"],[.14,"#46424a"],[.2,"#5a5b5f"],[.28,"#d0d1d4"],[.36,"#76797e"],[.5,"#afafb8"],[.64,"#9b9ca5"],[.76,"#4a4d51"],[.84,"#585c5e"],[.9,"#3b3d40"],[.96,"#858284"],[1,"#c9c7ca"]],metal:[[0,"#0479c4"],[.06,"#0a8ad6"],[.16,"#2d4482"],[.34,"#0a8fe0"],[.47,"#22bcff"],[.6,"#0878c9"],[.84,"#2a4786"],[.95,"#0a86d2"],[1,"#0470b8"]],holes:"#0b0e18",foot:[[0,"#a6a7ae"],[.08,"#5d5f67"],[.18,"#3b3d42"],[.35,"#595a63"],[.5,"#9b9ea9"],[.6,"#b2b5bf"],[.75,"#91949e"],[.86,"#4d4e56"],[.94,"#3b3d42"],[1,"#6e7079"]]},black_nickel:{face:"#555a61",faceHi:"#8d939c",edge:"#3e4248",lip:"#2a2d31",slot:"#141518",side:["#26292d","#5f636a","#3f4349"],tunnel:["#1f2124","#3b3f44","#5d6268"],cone:[[0,"#cac9cc"],[.06,"#abaaad"],[.14,"#4a4147"],[.2,"#2b2d30"],[.28,"#b9bdc3"],[.36,"#484d53"],[.5,"#727984"],[.64,"#5a5e66"],[.76,"#1f1f24"],[.84,"#2f2f33"],[.9,"#141517"],[.96,"#878084"],[1,"#c9c7ca"]],metal:[[0,"#cfcccf"],[.06,"#a9a5a8"],[.16,"#565153"],[.34,"#a9a7aa"],[.47,"#e2e0e2"],[.6,"#7a777a"],[.84,"#5b5759"],[.95,"#c4c0c3"],[1,"#aeaaad"]],holes:"#000000",foot:[[0,"#939499"],[.08,"#474448"],[.18,"#222023"],[.35,"#3a3b40"],[.5,"#6a6f78"],[.6,"#7b7e88"],[.75,"#61656c"],[.86,"#333237"],[.94,"#201d1f"],[1,"#5d5c60"]]}};function U2(V,t,C){return`M${$-V} ${t+V} A${V} ${V} 0 0 1 ${$+V} ${t+V} V${C-V} A${V} ${V} 0 0 1 ${$-V} ${C-V} Z`}function Je(V,t,C,e=16){let H=[];for(let r=0;r<=e;r++){let L=Math.PI+Math.PI*r/e;H.push([$+V*Math.cos(L),t+V+V*Math.sin(L)])}for(let r=0;r<=e;r++){let L=Math.PI*r/e;H.push([$+V*Math.cos(L),C-V+V*Math.sin(L)])}return H}var P6=U2(J.w,J.top,J.bot),v5=U2(b1.w,b1.top,b1.bot),y6=`${P6} ${v5}`,CH=Je(J.w,J.top,J.bot);function i4(V,t,C){let e=(H4.d-o4/2)/(H4.d-V*t),H=1-(1-e)*.35;return{a:H*t,k:e,e:$+H*V*C-H*t*$,f:H4.y*(1-e)}}var b6=V=>`matrix(${V.a.toFixed(5)} 0 0 ${V.k.toFixed(5)} ${V.e.toFixed(3)} ${V.f.toFixed(3)})`,w6=V=>V.a*($-Math.sign(V.a||1)*J.w)+V.e,$6=V=>V.a*($+Math.sign(V.a||1)*J.w)+V.e;function _6(V,t,C){return(t[0]-V[0])*(C[1]-V[1])-(t[1]-V[1])*(C[0]-V[0])}function eH(V,t){let C=[];for(let[L,i]of CH)C.push([V.a*L+V.e,V.k*i+V.f]),C.push([t.a*L+t.e,t.k*i+t.f]);C.sort((L,i)=>L[0]-i[0]||L[1]-i[1]);let e=[];for(let L of C){for(;e.length>=2&&_6(e[e.length-2],e[e.length-1],L)<=0;)e.pop();e.push(L)}let H=[];for(let L=C.length-1;L>=0;L--){let i=C[L];for(;H.length>=2&&_6(H[H.length-2],H[H.length-1],i)<=0;)H.pop();H.push(i)}return`M${e.slice(0,-1).concat(H.slice(0,-1)).map(([L,i])=>`${L.toFixed(2)} ${i.toFixed(2)}`).join("L")}Z`}var R6=V=>k1.r0+(V-k1.top)*(k1.r1-k1.r0)/(k1.bot-k1.top);function HH(V){let t=Math.sin(V),C=700;for(let e=0;e<4;e++){let H=R6(C);C=t4.yc+Math.sqrt(Math.max(0,t4.r*t4.r-H*H*t*t))}return C}function tH(V){let t=[];for(let C=0;C<=28;C++){let e=-Math.PI/2+Math.PI*C/28,H=HH(e-V);t.push([$+R6(H)*Math.sin(e),H])}return t}function B6(V){let C=`M${tH(V).map(([H,r])=>`${H.toFixed(2)} ${r.toFixed(2)}`).join("L")}`;return{body:`${C}L${$+k1.r1} ${k1.bot+1}Q${$} ${k1.bot+5} ${$-k1.r1} ${k1.bot+1}Z`,edge:C}}var V4=B6(0),r4=V=>V.map(([t,C])=>x`<stop offset=${t} stop-color=${C} />`);function VH(V,t){let C=V.on,e=V.night?.45:1,H=V.lcdValue.length>3?8.2:10.5;return x`
    <circle r="16.9" fill="#9aa0a7" />
    <circle r="16.2" fill="#0b0c0e" />
    <circle r="16.2" fill=${`url(#${t})`} opacity="0.5" />
    <g opacity=${C?e:0} style="transition: opacity .6s">
      <!-- level bar -->
      <rect x="-11.5" y="-6.5" width="1.4" height="12" rx="0.7" fill="#2a2e34" />
      <rect x="-11.5" y=${5.5-12*V.aqLevel} width="1.4" height=${12*V.aqLevel} rx="0.7" fill=${V.aqColor} />
      <path d="M-12.4 6.6 l1.3 1.1 l1.3 -1.1" fill="none" stroke=${V.aqColor} stroke-width="0.6" />
      <!-- mode line -->
      <g fill="#f2f5f8" font-family="Helvetica, Arial, sans-serif">
        ${V.auto?x`<text x="-3.8" y="-7.6" font-size="3.6" font-weight="600" letter-spacing="0.1">AUTO</text>
              <path d="M-7.6 -9.6 q1 -1.2 2 0 t2 0" fill="none" stroke="#f2f5f8" stroke-width="0.5" />`:x`<g>${Array.from({length:10},(r,L)=>x`<rect x=${-6+L*1.3} y=${-7.4-(L+1)*.35} width="0.8" height=${(L+1)*.35+.5}
              fill=${L<V.speed?"#f2f5f8":"#3a3f46"} />`)}</g>`}
        <text x="3" y="4.4" font-size=${H} font-weight="300" text-anchor="end">${V.lcdValue}</text>
        <text x="4" y="-0.6" font-size="2.6">${V.lcdUnit}</text>
        <text x="-3.8" y="9.6" font-size="2.5" letter-spacing="0.1" fill="#b8c0c8">${V.lcdLabel}</text>
      </g>
    </g>`}function rH(V){let C=Math.floor(Math.PI/2*B.r/4.2),e=[];for(let H=-C;H<=C;H++){let r=H*4.2/B.r,L=Math.cos(r);if(L<.1)continue;let i=$+B.r*Math.sin(r);e.push(x`<line x1=${i.toFixed(2)} y1=${B.perfTop} x2=${i.toFixed(2)} y2=${B.perfBot}
      stroke-dashoffset=${H%2?1.82:0} opacity=${(.45+.55*L).toFixed(2)}
      transform=${`translate(${i.toFixed(2)} 0) scale(${L.toFixed(3)} 1) translate(${(-i).toFixed(2)} 0)`} />`)}return x`<g stroke=${V} stroke-width="2.75" stroke-linecap="round" stroke-dasharray="0 3.64">${e}</g>`}function F6(V,t){let C=i=>`${t}-${i}`,e=i=>`url(#${C(i)})`,H=S6[V.finish]??S6.white_silver,r=Xe.map(i=>`M${$-x1.x-1.7} ${i}h3.4M${$+x1.x-1.7} ${i}h3.4`).join(""),L=x`
    <ellipse cx=${$} cy="993" rx="128" ry="11" fill=${e("shadow")} />

    <!-- LOOP -->
    <g mask=${e("see")}>
      <path class="l-hull" d=${P6} fill=${e("side")} stroke="#000" stroke-opacity="0.1" stroke-width="1" />
      <line class="l-seam-l" x1="0" y1="0" x2="0" y2="0" stroke=${H.slot} stroke-width="1.8" opacity="0" />
      <line class="l-seam-r" x1="0" y1="0" x2="0" y2="0" stroke=${H.slot} stroke-width="1.8" opacity="0" />
      <path class="l-tunnel" d=${v5} fill=${e("tunnel")} />
      <!-- back lip of the aperture, seen through the front one -->
      <g clip-path=${e("nh")}><path class="l-far-edge" d=${v5} fill="none" stroke="#000" stroke-opacity="0.2" stroke-width="1.4" /></g>
      <g class="l-near">
        <path d=${y6} fill-rule="evenodd" fill=${H.face} />
        <!-- rounded rim: soft grey outer band, bright crown, grey lip rolling into the aperture -->
        <path d=${U2(J.w-4.5,J.top+4.5,J.bot-4.5)} fill="none" stroke=${H.edge} stroke-width="9" opacity="0.75" />
        <path d=${U2(J.w-1,J.top+1,J.bot-1)} fill="none" stroke=${H.edge} stroke-width="2" />
        <path d=${U2(J.w-15,J.top+13,J.bot-15)} fill="none" stroke=${H.faceHi} stroke-width="9" opacity="0.9" />
        <path d=${U2(b1.w+3.6,b1.top-3.6,b1.bot+3.6)} fill="none" stroke=${H.lip} stroke-width="7.2" />
        <path d=${U2(b1.w+.7,b1.top-.7,b1.bot+.7)} fill="none" stroke="#fff" stroke-width="1.4" opacity="0.6" />
        <!-- air slots along the outer edge, broken by internal ribs -->
        <path d=${`M${$-x1.x} ${x1.top}V${x1.bot}M${$+x1.x} ${x1.top}V${x1.bot}`} stroke=${H.slot} stroke-width="2.3" />
        <path d=${r} stroke=${H.edge} stroke-width="1.6" />
        <path class="l-turn" d=${y6} fill-rule="evenodd" fill="#000" opacity="0" />
      </g>
    </g>

    <!-- CRADLE: polished cone, cut to hold the loop -->
    <path class="cone" d=${V4.body} fill=${e("cone")} />
    <path class="cone-shade" d=${V4.body} fill=${e("coneV")} />
    <path class="cone-edge" d=${V4.edge} fill="none" stroke="#141416" stroke-opacity="0.55" stroke-width="1.6" />
    <g class="lcd" transform=${`translate(${$} ${L4.y})`}>${VH(V,C("glass"))}</g>

    <!-- FILTER SHROUD: solid lip, micro-perforated band, solid lip -->
    <path d=${`M${$-B.r} ${B.top}Q${$} ${B.top+4} ${$+B.r} ${B.top}V950H${$-B.r}Z`} fill=${e("metal")} />
    ${rH(H.holes)}
    <path d=${`M${$-B.r} ${B.top}Q${$} ${B.top+4} ${$+B.r} ${B.top}`} fill="none" stroke="#121315" stroke-opacity="0.7" stroke-width="1.8" />
    <path d=${`M${$-B.r} ${B.top+2.4}Q${$} ${B.top+6.4} ${$+B.r} ${B.top+2.4}`} fill="none" stroke="#fff" stroke-opacity="0.45" stroke-width="1.2" />
    <path d=${`M${$-B.r} ${B.perfTop-2}Q${$} ${B.perfTop+2} ${$+B.r} ${B.perfTop-2}`} fill="none" stroke="#000" stroke-opacity="0.12" stroke-width="1" />

    <!-- FOOT: solid band at the bottom, no vents -->
    <path d=${`M${$-88} ${B.footTop-1}Q${$} ${B.footTop+5} ${$+88} ${B.footTop-1}V978Q${$+88} 988 ${$+76} 989Q${$} 994 ${$-76} 989Q${$-88} 988 ${$-88} 978Z`}
      fill=${e("foot")} />
    <path d=${`M${$-88} ${B.footTop-2.5}Q${$} ${B.footTop+3.5} ${$+88} ${B.footTop-2.5}`} fill="none" stroke="#15171a" stroke-opacity="0.85" stroke-width="2.4" />
    <path d=${`M${$-88} ${B.footTop+.8}Q${$} ${B.footTop+6.8} ${$+88} ${B.footTop+.8}`} fill="none" stroke="#fff" stroke-opacity="0.5" stroke-width="1.2" />
    <path d=${`M${$-88} 957Q${$} 963 ${$+88} 957`} fill="none" stroke="#000" stroke-opacity="0.16" stroke-width="1" />
  `;return c`<svg viewBox=${V.trace?`0 0 ${Z6.w} ${Z6.h}`:`0 0 ${A0[0]} ${A0[1]}`}
    preserveAspectRatio="xMidYMid meet" role="img" aria-label="Dyson Pure Cool tower fan">
    <defs>
      <!-- spans the visible outer side surface; endpoints are moved every frame -->
      <linearGradient id=${C("side")} class="g-side" gradientUnits="userSpaceOnUse" x1=${$-J.w} x2=${$+J.w} y1="0" y2="0">
        <stop offset="0" stop-color=${H.side[0]} />
        <stop offset="0.42" stop-color=${H.side[1]} />
        <stop offset="0.75" stop-color=${H.side[1]} />
        <stop offset="1" stop-color=${H.side[2]} />
      </linearGradient>
      <linearGradient id=${C("tunnel")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color=${H.tunnel[0]} />
        <stop offset="0.025" stop-color=${H.tunnel[0]} />
        <stop offset="0.06" stop-color=${H.tunnel[1]} />
        <stop offset="0.55" stop-color=${H.tunnel[1]} />
        <stop offset="0.93" stop-color=${H.tunnel[2]} />
        <stop offset="1" stop-color=${H.tunnel[2]} />
      </linearGradient>
      <linearGradient id=${C("cone")} gradientUnits="userSpaceOnUse" x1=${$-B.r} x2=${$+B.r} y1="0" y2="0">
        ${r4(H.cone)}
      </linearGradient>
      <linearGradient id=${C("coneV")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#000" stop-opacity="0.3" />
        <stop offset="0.35" stop-color="#000" stop-opacity="0" />
        <stop offset="0.85" stop-color="#fff" stop-opacity="0" />
        <stop offset="1" stop-color="#fff" stop-opacity="0.12" />
      </linearGradient>
      <linearGradient id=${C("metal")} gradientUnits="userSpaceOnUse" x1=${$-B.r} x2=${$+B.r} y1="0" y2="0">
        ${r4(H.metal)}
      </linearGradient>
      <linearGradient id=${C("foot")} gradientUnits="userSpaceOnUse" x1=${$-88} x2=${$+88} y1="0" y2="0">
        ${r4(H.foot)}
      </linearGradient>
      <radialGradient id=${C("glass")} cx="0.35" cy="0.25" r="0.8">
        <stop offset="0" stop-color="#fff" stop-opacity="0.35" />
        <stop offset="0.4" stop-color="#fff" stop-opacity="0.04" />
        <stop offset="1" stop-color="#fff" stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${C("shadow")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#000" stop-opacity=${V.dark?.6:.3} />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
      <clipPath id=${C("fh")}><path class="c-far-hole" d=${v5} /></clipPath>
      <clipPath id=${C("nh")}><path class="c-near-hole" d=${v5} /></clipPath>
      <!-- what can be seen straight through the loop: inside both the front and back apertures -->
      <mask id=${C("see")} maskUnits="userSpaceOnUse" x="-400" y="-400" width="1600" height="2000">
        <rect x="-400" y="-400" width="1600" height="2000" fill="#fff" />
        <g clip-path=${e("fh")}><path class="m-near-hole" d=${v5} fill="#000" /></g>
      </mask>
    </defs>
    ${V.trace?L:x`<g transform=${`translate(${O6.toFixed(3)} ${k6.toFixed(3)}) scale(${l2})`}>${L}</g>`}
  </svg>`}function a4(V,t){let C=t*Math.PI/180,e=Math.cos(C),H=Math.sin(C),r=(e>=0?1:-1)*(o4/2),L=i4(r,e,H),i=i4(-r,e,H),o=b6(L),a=b6(i),M=m=>V.querySelector(m);for(let m of[".l-near",".l-tunnel",".m-near-hole",".c-near-hole"])M(m)?.setAttribute("transform",o);for(let m of[".c-far-hole",".l-far-edge"])M(m)?.setAttribute("transform",a);M(".l-hull")?.setAttribute("d",eH(L,i)),M(".l-turn")?.setAttribute("opacity",(.22*Math.abs(H)).toFixed(3));let n=(L.k+i.k)/2,s=(L.f+i.f)/2,d=(m,y,w)=>{let S=M(m);if(!S)return;let _=Math.max(0,Math.min(1,(Math.abs(y-w)-2)/10));S.setAttribute("x1",((y+w)/2).toFixed(2)),S.setAttribute("x2",((y+w)/2).toFixed(2)),S.setAttribute("y1",(n*x1.top+s).toFixed(2)),S.setAttribute("y2",(n*x1.bot+s).toFixed(2)),S.setAttribute("opacity",(.85*_).toFixed(3))},l=w6(L),A=w6(i),v=$6(L),h=$6(i);d(".l-seam-l",A<l?A:l,l),d(".l-seam-r",h>v?h:v,v);let u=M(".g-side");if(u){let[m,y]=l-A>=h-v?[A,l]:[h,v];u.setAttribute("x1",m.toFixed(2)),u.setAttribute("x2",(Math.abs(y-m)<1?m+1:y).toFixed(2))}let f=B6(C);M(".cone")?.setAttribute("d",f.body),M(".cone-shade")?.setAttribute("d",f.body),M(".cone-edge")?.setAttribute("d",f.edge);let p=M(".lcd");if(p){let m=$+L4.r*H;p.setAttribute("transform",`translate(${m.toFixed(2)} ${L4.y}) scale(${Math.max(.02,e).toFixed(4)} 1)`),p.setAttribute("opacity",e>.15?Math.min(1,(e-.15)*4).toFixed(3):"0")}}function D6(V){let t=V*Math.PI/180,C=Math.cos(t),e=i4((C>=0?1:-1)*(o4/2),C,Math.sin(t));return[-1,1].map(H=>({x:T6(e.a*($+H*x1.x)+e.e),top:q2(e.k*x1.top+e.f),bottom:q2(e.k*x1.bot+e.f)}))}function LH(V,t){let C=[];for(let e=0;e<V;e++){let H=t+e*36e5,r=new Date(H).getHours(),L=(o,a,M)=>a*Math.exp(-(((r-o+24)%24)**2)/(2*M*M)),i=4+L(7.5,9,1.2)+L(18.5,22,1.4)+1.5*Math.sin(H/5e6);C.push({start:H,end:H+36e5,mean:Math.max(1.5,i)})}return C}function E6(V={}){let t="living_room_purifier",C=`fan.${t}`,e={"45\xB0":45,"90\xB0":90,"180\xB0":180,"350\xB0":350},H=18,r=[{entity_id:"sensor.neighbourhood_air_quality_index",state:"42",attributes:{friendly_name:"Neighbourhood Air quality index",device_class:"aqi",state_class:"measurement"},reg:{device_id:"demo_waqi_station",platform:"waqi",translation_key:"air_quality"}},{entity_id:"sensor.neighbourhood_dominant_pollutant",state:"o3",attributes:{friendly_name:"Neighbourhood Dominant pollutant",device_class:"enum",options:["co","no2","o3","so2","pm10","pm25"]},reg:{device_id:"demo_waqi_station",platform:"waqi",translation_key:"dominant_pollutant"}}],L=[{entity_id:`sensor.${t}_air_quality_index`,state:"62",attributes:{friendly_name:"Living Room Purifier Air Quality Index",device_class:"aqi",state_class:"measurement",category:"Fair",dominant_pollutants:["VOC"]},reg:{translation_key:"aqi"}},{entity_id:`sensor.${t}_dominant_pollutant`,state:"VOC",attributes:{friendly_name:"Living Room Purifier Dominant Pollutant"},reg:{translation_key:"dominant_pollutant"}},{entity_id:`sensor.${t}_outdoor_aqi`,state:"38",attributes:{friendly_name:"Living Room Purifier Outdoor AQI",device_class:"aqi",state_class:"measurement",aqi_name:"Good",aqi_description:"Air quality is good",pm2_5:6,pm10:11,no2:9,location:"Springfield"},reg:{translation_key:"outdoor_aqi"}}];return{platform:"hass_dyson",device:W("demo_dyson_tp04","Dyson","438","Living Room Purifier",{sw_version:"0.21.0"}),extraDevices:V.cloud?[]:[W("demo_waqi_station","World Air Quality Index Project","Station","Neighbourhood air quality")],entities:[...V.cloud?L:r,{entity_id:C,state:"on",attributes:{friendly_name:"Living Room Purifier",percentage:40,percentage_step:10,preset_mode:"auto",preset_modes:["auto","manual"],oscillating:!0,direction:"forward",supported_features:63,angle_low:135,angle_high:225,oscillation_span:90,night_mode:!1,auto_mode:!0,sleep_timer:0,fan_speed_setting:"AUTO"},reg:{translation_key:"dyson_fan"}},...[["pm25","pm2_5","12","\xB5g/m\xB3","pm25"],["pm10","pm10","16","\xB5g/m\xB3","pm10"],["voc","voc","0.18","mg/m\xB3","volatile_organic_compounds"],["no2","no2","3","\xB5g/m\xB3","nitrogen_dioxide"],["temperature","temperature","71.2","\xB0F","temperature"],["humidity","humidity","41","%","humidity"]].map(([i,o,a,M,n])=>({entity_id:`sensor.${t}_${o}`,state:a,attributes:{friendly_name:`Living Room Purifier ${i}`,unit_of_measurement:M,device_class:n,state_class:"measurement"},reg:{translation_key:i}})),{entity_id:`sensor.${t}_air_quality_category`,state:"Good",attributes:{friendly_name:"Living Room Purifier Air quality category"},reg:{translation_key:"aqi_category"}},{entity_id:`sensor.${t}_hepa_filter_life`,state:"78",attributes:{friendly_name:"Living Room Purifier HEPA filter life",unit_of_measurement:"%"},reg:{translation_key:"hepa_filter_life",entity_category:"diagnostic"}},{entity_id:`sensor.${t}_carbon_filter_life`,state:"64",attributes:{friendly_name:"Living Room Purifier Carbon filter life",unit_of_measurement:"%"},reg:{translation_key:"carbon_filter_life",entity_category:"diagnostic"}},{entity_id:`switch.${t}_night_mode`,state:"off",attributes:{friendly_name:"Living Room Purifier Night mode"},reg:{translation_key:"night_mode"}},{entity_id:`switch.${t}_continuous_monitoring`,state:"on",attributes:{friendly_name:"Living Room Purifier Continuous monitoring"},reg:{translation_key:"continuous_monitoring",entity_category:"config"}},{entity_id:`select.${t}_oscillation`,state:"90\xB0",attributes:{friendly_name:"Living Room Purifier Oscillation",options:["45\xB0","90\xB0","180\xB0","350\xB0","Custom"]},reg:{translation_key:"oscillation_mode"}},{entity_id:`number.${t}_sleep_timer`,state:"0",attributes:{friendly_name:"Living Room Purifier Sleep timer",min:0,max:540,step:15,unit_of_measurement:"min"},reg:{translation_key:"sleep_timer"}},{entity_id:`binary_sensor.${t}_filter_replacement`,state:"off",attributes:{friendly_name:"Living Room Purifier Filter replacement",device_class:"problem"},reg:{translation_key:"filter_replacement"}}],service(i,o,a,M){let n=M.entity_id;if(o==="fan"){let s=i.get(C)?.attributes??{};a==="turn_on"?i.set(C,"on",M.percentage?{percentage:M.percentage}:void 0):a==="turn_off"?i.set(C,"off"):a==="toggle"?i.set(C,i.get(C)?.state==="on"?"off":"on"):a==="set_percentage"?Number(M.percentage)===0?i.set(C,"off"):i.set(C,"on",{percentage:Number(M.percentage),preset_mode:"manual",auto_mode:!1,fan_speed_setting:String(Math.round(Number(M.percentage)/10)).padStart(4,"0")}):a==="set_preset_mode"?i.set(C,"on",{preset_mode:M.preset_mode,auto_mode:M.preset_mode==="auto"}):a==="oscillate"?i.set(C,void 0,{oscillating:!!M.oscillating}):a==="set_direction"&&i.set(C,void 0,{direction:M.direction})}if(o==="select"&&a==="select_option"){i.set(n,String(M.option));let s=e[M.option];s&&i.set(C,void 0,{oscillating:!0,oscillation_span:s,angle_low:180-s/2,angle_high:180+s/2})}if(o==="switch"){let s=a==="turn_on"?"on":a==="turn_off"||i.get(n)?.state==="on"?"off":"on";i.set(n,s),n.endsWith("night_mode")&&i.set(C,void 0,{night_mode:s==="on"})}return o==="number"&&a==="set_value"&&(i.set(n,String(M.value)),n.endsWith("sleep_timer")&&i.set(C,void 0,{sleep_timer:Number(M.value)})),!0},ws(i,o){if(o.type!=="recorder/statistics_during_period")return;let a=`sensor.${t}_pm2_5`;if(!o.statistic_ids.includes(a))return;let M=new Date(o.start_time).getTime(),n=Math.max(0,Math.floor((Date.now()-M)/36e5));return{[a]:LH(n,M)}},tick(i,o){let a=i.get(C);if(!a)return;let M=a.state==="on",n=a.attributes.preset_mode==="auto",s=Number(a.attributes.percentage??40),d=M?s/100:0;H=A5(H,M?2+(1-d)*6:28,M?.12+d*.5:.05,o),i.set(`sensor.${t}_pm2_5`,String(Math.round(H))),i.set(`sensor.${t}_pm10`,String(Math.round(H*1.4)));let l=H<=35?"Good":H<=53?"Fair":H<=70?"Poor":"Very Poor";if(i.set(`sensor.${t}_air_quality_category`,l),M&&n){let A=Math.min(100,Math.max(10,Math.round(H/5)*10+10));A!==s&&i.set(C,void 0,{percentage:A})}}}}var S3=[[35,"Good","#3fc06b"],[53,"Fair","#f4c430"],[70,"Poor","#f08a24"],[150,"Very poor","#e5484d"],[250,"Extremely poor","#b6337a"],[1/0,"Severe","#7a1f3d"]],M4={good:"#3fc06b",fair:"#f4c430",poor:"#f08a24","very poor":"#e5484d","extremely poor":"#b6337a",severe:"#7a1f3d"},I6=[0,30,60,120,240,480],N6=()=>!1,G6=["airnow","waqi","airvisual","google_air_quality","openweathermap","purpleair","iqair","open_meteo","accuweather","ambee","airly","gios","luftdaten","sensor_community","nam"],iH=/outdoor|outside|airnow|waqi|airvisual|iqair|google|purpleair|openweathermap|open_meteo/,oH=(V,t)=>t==="outdoor_aqi"||/(^|_)(outdoor|outside)_aqi$/.test(V),W6=/outdoor|outside/;function aH(V,t){let C,e=0;for(let[H,r]of Object.entries(V.states)){if(!H.startsWith("sensor."))continue;let L=V.entities?.[H],i=H.slice(7),o;if(t&&L?.device_id===t){if(!oH(i,L.translation_key))continue;o=7}else{if(!(r.attributes.device_class==="aqi"||/(^|_)(us_)?aqi($|_)|air_quality_index/.test(i))||/category|level|pollutant/.test(i))continue;let M=L?.platform??"";if(!(G6.includes(M)||iH.test(`${i} ${String(r.attributes.friendly_name??"").toLowerCase()}`)))continue;o=1,G6.includes(M)&&(o+=2),r.attributes.device_class==="aqi"&&(o+=2),/(^|_)us_aqi|universal/.test(i)&&(o-=1)}L?.hidden&&(o-=2),o>e&&(C=H,e=o)}return C}var n4=V=>V>150?"error":V>100?"warn":void 0;function z6(V){let t=V.toLowerCase();if(/very poor|extremely|severe|hazard|very unhealthy|^unhealthy$/.test(t))return"error";if(/poor|sensitive|unhealthy/.test(t))return"warn"}function c0(V){if(Array.isArray(V))return c0(V.join(", "));if(typeof V!="string")return;let t=V.trim();if(!(!t||["unknown","unavailable","none"].includes(t.toLowerCase())))return e4(t)}var u0=class extends U{constructor(){super(...arguments);this.primaryRole="fan";this.viewBox=A0;this.defaultName="Dyson Pure Cool";this.roleSpecs={fan:{domains:["fan"],keys:["dyson_fan"],anyOfDomain:!0},pm25:{domains:["sensor"],keys:["pm25"],deviceClasses:["pm25"],patterns:[/pm2_?5$/]},pm10:{domains:["sensor"],keys:["pm10"],deviceClasses:["pm10"],patterns:[/pm10$/]},voc:{domains:["sensor"],keys:["voc"],deviceClasses:["volatile_organic_compounds","volatile_organic_compounds_parts"],patterns:[/_voc$/]},no2:{domains:["sensor"],keys:["no2"],deviceClasses:["nitrogen_dioxide"],patterns:[/_no2$/]},co2:{domains:["sensor"],keys:["co2"],deviceClasses:["carbon_dioxide"]},hcho:{domains:["sensor"],keys:["hcho"],patterns:[/_hcho$|formaldehyde/]},temperature:{domains:["sensor"],keys:["temperature"],deviceClasses:["temperature"]},humidity:{domains:["sensor"],keys:["humidity"],deviceClasses:["humidity"]},aqi_category:{domains:["sensor"],keys:["aqi_category"],patterns:[/air_quality_category$/]},hepa:{domains:["sensor"],keys:["hepa_filter_life"],patterns:[/hepa_filter_life$/]},carbon:{domains:["sensor"],keys:["carbon_filter_life"],patterns:[/carbon_filter_life$/]},night_mode:{domains:["switch"],keys:["night_mode"],patterns:[/night_mode$/]},monitoring:{domains:["switch"],keys:["continuous_monitoring"],patterns:[/continuous_monitoring$/]},oscillation:{domains:["select"],keys:["oscillation_mode"],patterns:[/_oscillation$/]},sleep_timer:{domains:["number"],keys:["sleep_timer"],patterns:[/sleep_timer$/]},filter_replace:{domains:["binary_sensor"],keys:["filter_replacement"],patterns:[/filter_replacement$/]},aqi:{domains:["sensor"],keys:["aqi","air_quality_index"],deviceClasses:["aqi"],patterns:[/(^|_)aqi$|air_quality_index$/],filter:C=>!W6.test(C.objectId)&&C.reg?.translation_key!=="outdoor_aqi"},dominant_pollutant:{domains:["sensor"],keys:["dominant_pollutant"],patterns:[/dominant_?pollutants?$/],filter:C=>!W6.test(C.objectId)},outdoor_aqi:{domains:["sensor"],filter:N6},outdoor_pollutant:{domains:["sensor"],filter:N6}};this.pose=new e3(0,2.5);this.phase=0}static getConfigElement(){return document.createElement("dyson-pure-cool-card-editor")}static getStubConfig(C){return m1(C,["hass_dyson","dyson_local","dyson"],e=>e.manufacturer.includes("dyson"))}demoFixture(){return E6()}connectedCallback(){super.connectedCallback(),this.lcdTimer=setInterval(()=>this._visible&&this.bump(),6e3)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.lcdTimer)}on(){return this.pending("power",this.isOn())}auto(){let C=this.pending("preset",this.attr("fan","preset_mode"));return C==="auto"||C==null&&this.attr("fan","auto_mode")===!0}speed(){let C=this.pending("pct",this.num("fan","percentage")??0);return Math.max(1,Math.min(10,Math.round(C/10)))}oscillating(){return!!this.pending("osc",this.attr("fan","oscillating"))}span(){let e=this.pending("oscMode",this.st("oscillation"))?.match(/(\d+)/);if(e)return Number(e[1]);let H=this.num("fan","oscillation_span");if(H)return H;let r=this.num("fan","angle_low"),L=this.num("fan","angle_high");return r!==void 0&&L!==void 0?Math.abs(L-r):90}back(){return this.pending("dir",this.attr("fan","direction"))==="reverse"}night(){return this.pending("night",this.st("night_mode"))==="on"||this.attr("fan","night_mode")===!0}afterResolve(C){if(!this.roles.outdoor_aqi){let H=aH(C,this.deviceId);H&&(this.roles.outdoor_aqi=H)}let e=this.roles.outdoor_aqi;if(e&&!this.roles.outdoor_pollutant){let H=C.entities?.[e]?.device_id,r=H&&H!==this.deviceId?Object.values(C.entities??{}).find(L=>L.device_id===H&&L.entity_id.startsWith("sensor.")&&/dominant_?pollutant|main_?pollutant|dominentpol/.test(L.entity_id)&&C.states[L.entity_id]):void 0;r&&(this.roles.outdoor_pollutant=r.entity_id)}}willUpdate(C){super.willUpdate(C),this.fetchHistory()}historyHours(){let C=Number(this._config?.history_hours??24);return Number.isFinite(C)?Math.max(0,Math.min(72,Math.round(C))):24}async fetchHistory(){let C=this.h,e=this.eid("pm25"),H=this.historyHours();if(!C||!e||!H)return;let r=`${e}|${H}`;if(!(this.hist&&this.hist.key===r&&Date.now()-this.hist.at<600*1e3)){this.hist={at:Date.now(),key:r,bars:this.hist?.key===r?this.hist.bars:[]};try{let L=new Date(Math.floor(Date.now()/36e5)*36e5),i=new Date(L.getTime()-H*36e5),o=(await y1(C,[e],i,"hour",["mean"]))[e]??[],a=new Map(o.map(d=>[new Date(d.start).getTime(),d.mean])),M=this.h?.locale?.language||void 0,n=d=>{try{return new Intl.DateTimeFormat(M,{hour:"numeric"}).format(d)}catch{return String(d.getHours())}},s=[];for(let d=0;d<H;d++){let l=new Date(i.getTime()+d*36e5),A=a.get(l.getTime());typeof A=="number"&&s.push({label:l.getHours()%6===0?n(l):"",value:A,title:`${n(l)}: ${A.toFixed(1)} \xB5g/m\xB3`})}this.hist={at:Date.now(),key:r,bars:s},this.requestUpdate()}catch(L){console.debug("[animated-appliances] statistics unavailable",L)}}}pm25(){return this.num("pm25")}indoorAqi(){let C=this.num("aqi");if(C===void 0){let r=x6(this.pm25(),this.num("pm10"));return r&&{...r,tone:n4(r.value)}}let e=this.attr("aqi","category"),H=typeof e=="string"&&e.trim()!=="";return{value:C,category:H?e:f3(C),pollutant:c0(this.st("dominant_pollutant"))??c0(this.attr("aqi","dominant_pollutants")),tone:H?z6(e):n4(C)}}outdoorAqi(){let C=this.num("outdoor_aqi");if(C===void 0)return;let e=this.eid("outdoor_aqi"),H=this.attr("outdoor_aqi","aqi_name");if(typeof H=="string"&&H.trim())return{value:C,category:H,pollutant:c0(this.st("outdoor_pollutant")),tone:z6(H)};let r=!!e&&this.h?.entities?.[e]?.platform==="openweathermap";return{value:C,category:r?f6(C):f3(C),pollutant:c0(this.st("outdoor_pollutant")),tone:r?C>=4?"warn":void 0:n4(C)}}band(){let C=this.st("aqi_category"),e=this.pm25();if(C&&M4[C.toLowerCase()]){let r=Object.keys(M4).indexOf(C.toLowerCase());return{label:C,color:M4[C.toLowerCase()],level:(r+1)/6}}if(e===void 0)return{label:"\u2014",color:"#8a9099",level:0};let H=S3.findIndex(([r])=>e<=r);return{label:S3[H][1],color:S3[H][2],level:(H+1)/S3.length}}lcdScreens(){let C=[],e=(H,r,L=0)=>{let i=this.num(H);i!==void 0&&C.push({value:this.fmt(i,L),unit:this.attr(H,"unit_of_measurement")??"",label:r})};return e("pm25","PM 2.5"),e("pm10","PM 10"),e("voc","VOC",2),e("no2","NO2"),e("temperature","TEMP"),e("humidity","HUMIDITY"),C}statusText(){let C=this.ent("fan");if(!C||C.state==="unavailable")return"Offline";if(!this.on())return this.st("monitoring")==="on"?"Off \xB7 monitoring air":"Off";let e=[this.auto()?`Auto \xB7 speed ${this.speed()}`:`Speed ${this.speed()}`];return this.oscillating()&&e.push(`oscillating ${this.span()}\xB0`),this.back()&&e.push("diffused"),this.night()&&e.push("night"),e.join(" \xB7 ")}alerts(){let C=[];this.isTrue("filter_replace")&&C.push({icon:t3,text:"Filter life is low. Order a replacement filter soon."});let e=Object.values(this.h?.entities??{}).filter(H=>H.device_id===this.deviceId&&/_fault_/.test(H.entity_id)&&this.h?.states[H.entity_id]?.state==="on");for(let H of e)C.push({icon:A1,text:`${this.h?.states[H.entity_id]?.attributes.friendly_name??"Fault"} reported`,tone:"error"});return C}stats(){let C=[],e=(L,i,o,a=0)=>{let M=this.ent(L);M&&C.push({key:L,icon:o,label:i,value:this.fmt(this.num(L),a),unit:M.attributes.unit_of_measurement,entity:M.entity_id})},H=this.indoorAqi();H&&C.push({key:"aqi",icon:t3,label:"AQI",value:this.fmt(H.value),sub:[H.category,H.pollutant].filter(Boolean).join(" \xB7 "),tone:H.tone,entity:this.eid("aqi")??this.eid("pm25")});let r=this.outdoorAqi();return r&&C.push({key:"outdoor",icon:D2,label:"Outdoor AQI",value:this.fmt(r.value),sub:[r.category,r.pollutant].filter(Boolean).join(" \xB7 "),tone:r.tone,entity:this.eid("outdoor_aqi")}),e("pm25","PM2.5",D2),e("pm10","PM10",D2),e("voc","VOC",d5,2),e("no2","NO\u2082",d5),e("co2","CO\u2082",d5),e("hcho","HCHO",d5,3),e("temperature","Temp",S1,1),e("humidity","Humidity",F2),C}view(){let C=this.lcdScreens(),e=C.length?C[Math.floor(Date.now()/6e3)%C.length]:{value:"--",unit:"",label:""},H=this.band();return{on:this.on(),auto:this.auto(),speed:this.speed(),night:this.night(),lcdValue:e.value,lcdUnit:e.unit,lcdLabel:e.label,aqColor:H.color,aqLevel:Math.max(.12,H.level),dark:this.dark,finish:this._config?.finish??"white_silver"}}renderStage(){return F6(this.view(),this.uid)}renderOverlay(){let C=this.band(),e=this.pm25();return c`<div class="hero left">
      <div class="big" style="font-size:clamp(1.5rem, 7cqi, 2.3rem)">
        <span class="aq-dot" style="background:${C.color};color:${C.color}"></span>${C.label}
      </div>
      <div class="cap">Indoor air quality</div>
      ${e!==void 0?c`<div class="cap2">PM2.5 · ${this.fmt(e)} µg/m³</div>`:g}
    </div>`}wantsAnimation(){return this.on()||Math.abs(this.pose.value)>.5}onFrame(C){let e=this.on(),H=Math.min(350,this.span());if(e&&this.oscillating()){let r=11/Math.max(12,H/2);this.phase+=r*C,this.pose.value=H/2*Math.sin(this.phase)}else this.pose.step(0,C);a4(this.renderRoot,this.pose.value),this.field&&this.updateAir(this.field,this.pose.value)}updated(C){super.updated(C),a4(this.renderRoot,this.pose.value)}syncEffects(C){this.updateAir(C,this.pose.value);let e=this.pm25()??10,H=this.on(),r=this.dark,L=H?Math.min(9,.6+e/7)*(.5+this.speed()/12):0,i=(T1.top+T1.bottom)/2,o=(T1.bottom-T1.top)/2;for(let a of[-1,1])C.set(`dust${a}`,{kind:"dot",x:x5+a*(m0+70),y:i,spreadX:40,spreadY:o-4,rate:L,angle:a<0?0:Math.PI,cone:.3,speed:[16,30],life:[2.4,3.6],size:[1.3,.7],alpha:r?.6:.5,color:r?"196,184,166":"128,114,96",turbulence:5,fadeIn:.3,clip:a<0?[0,T1.top,x5-m0-1,T1.bottom-T1.top]:[x5+m0+1,T1.top,A0[0]-x5-m0,T1.bottom-T1.top]})}updateAir(C,e){let H=this.on(),r=e*Math.PI/180,L=Math.cos(r),i=Math.sin(r),o=this.speed(),a=this.back(),M=this.dark;D6(e).forEach((n,s)=>{let d=`air${s}`;if(!H){C.set(d,null);return}let l=n.x<x5?-1:1,A=l*.6*Math.abs(L)+i*(a?-.45:1),v=Math.min(1.2,Math.max(.15,Math.abs(A)));C.set(d,{kind:"streak",x:n.x+l*2,y:(n.top+n.bottom)/2,spreadX:1.5,spreadY:(n.bottom-n.top)/2,rate:(2.5+o*1.5)*Math.min(1.4,Math.max(.25,Math.abs(A)/.6))*(a?.45:1),angle:A>=0?0:Math.PI,cone:.16,speed:[(38+o*8)*v,(58+o*11)*v],life:[.55,.95],size:[1.1,.4],alpha:(M?.2:.17)*(a?.6:1),color:M?"205,225,255":"92,124,176",drag:.5,turbulence:4,fadeIn:.3})})}renderControls(){let C=this.on(),e=(this.attr("fan","preset_modes")??["auto","manual"]).map(d=>d.toLowerCase()),H=[{value:"auto",label:"Auto",icon:T2},{value:"manual",label:"Manual",icon:b7}].filter(d=>e.includes(d.value)),r=this.num("fan","supported_features")??63,L=(r&2)===2,i=(r&4)===4,o=(this.attr("oscillation","options")??[]).filter(d=>/\d/.test(d)),a=this.pending("oscMode",this.st("oscillation")),M=this.night(),n=Number(this.pending("sleep",this.st("sleep_timer"))??0),s=this.st("monitoring")==="on";return c`
      ${H.length>1?c`<aa-segmented
            .options=${H}
            .value=${C?this.auto()?"auto":"manual":""}
            label="Mode"
            @value-changed=${d=>this.setPreset(d.detail.value)}
          ></aa-segmented>`:g}
      <div class="row">
        <div class="row-head">
          <span>Airflow speed${this.auto()?" \xB7 set automatically in Auto":""}</span>
          <span class="val">${C?this.speed():"Off"} / 10</span>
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
      ${L?c`<div class="row">
            <div class="row-head"><span>Oscillation</span><span class="val">${this.oscillating()?`${this.span()}\xB0`:"Off"}</span></div>
            <aa-segmented
              .options=${[{value:"off",label:"Off"},...o.map(d=>({value:d,label:d}))]}
              .value=${this.oscillating()?a??"":"off"}
              label="Oscillation"
              @value-changed=${d=>this.setOsc(d.detail.value)}
            ></aa-segmented>
          </div>`:g}
      <div class="chips">
        ${i?c`<button class="chip ${this.back()?"on":""}" @click=${()=>this.toggleDir()}
              title="Front airflow cools you; diffused airflow purifies without a breeze">
              ${R(this.back()?j5:I7)} Airflow
              <span class="state">${this.back()?"Diffused":"Front"}</span>
            </button>`:g}
        ${this.ent("night_mode")?c`<button class="chip ${M?"on":""}" @click=${()=>this.toggle("night_mode","night",M)}>
              ${R(r0)} Night mode <span class="state">${M?"On":"Off"}</span>
            </button>`:g}
        ${this.ent("sleep_timer")?c`<button class="chip ${n>0?"on":""}" @click=${()=>this.cycleSleep(n)} title="Tap to cycle">
              ${R(t0)} Sleep timer
              <span class="state">${n>0?n>=60?`${+(n/60).toFixed(1)} h`:`${n} min`:"Off"}</span>
            </button>`:g}
        ${this.ent("monitoring")?c`<button class="chip ${s?"on":""}" @click=${()=>this.toggle("monitoring","mon",s)}
              title="Keep sensing air quality while the fan is off">
              ${R(z7)} Monitoring <span class="state">${s?"On":"Off"}</span>
            </button>`:g}
      </div>
      ${this.renderFilters()} ${this.renderHistory()}
    `}renderHistory(){let C=this.hist?.bars??[];if(!this.historyHours()||C.length<3)return g;let e=this.pm25();return c`<div class="history" @click=${()=>this.moreInfo(this.eid("pm25"))}>
      <div class="section-title">
        <span>PM2.5 · last ${this.historyHours()} h</span>
        ${e!==void 0?c`<span class="aside">now ${this.fmt(e)} µg/m³</span>`:g}
      </div>
      ${z2(C,"\xB5g/m\xB3",1)}
    </div>`}renderFilters(){let C=[["hepa","HEPA"],["carbon","Carbon"]].filter(([e])=>this.num(e)!==void 0);return C.length?c`<div class="filters">
      ${C.map(([e,H])=>{let r=this.num(e)??0;return c`<div class="filter" @click=${()=>this.moreInfo(this.eid(e))}>
          <span>${H} filter</span>
          <div class="bar"><i class=${r<=15?"low":""} style="width:${Math.max(2,Math.min(100,r))}%"></i></div>
          <b>${this.fmt(r)}%</b>
        </div>`})}
    </div>`:g}fanId(){return this.eid("fan")}setPreset(C){let e=this.fanId();e&&(this.setPending("preset",C),this.setPending("power",!0),this.call("fan","set_preset_mode",{entity_id:e,preset_mode:C}))}setSpeed(C){let e=this.fanId();if(!e)return;let H=C*10;this.setPending("pct",H),this.setPending("preset","manual"),this.setPending("power",!0),this.call("fan","set_percentage",{entity_id:e,percentage:H})}setOsc(C){let e=this.fanId();if(!e)return;if(C==="off"){this.setPending("osc",!1),this.call("fan","oscillate",{entity_id:e,oscillating:!1});return}this.setPending("osc",!0),this.setPending("oscMode",C);let H=this.eid("oscillation");H?this.call("select","select_option",{entity_id:H,option:C}):this.call("fan","oscillate",{entity_id:e,oscillating:!0})}toggleDir(){let C=this.fanId();if(!C)return;let e=this.back()?"forward":"reverse";this.setPending("dir",e),this.call("fan","set_direction",{entity_id:C,direction:e})}toggle(C,e,H){let r=this.eid(C);r&&(this.setPending(e,H?"off":"on"),this.call("switch",H?"turn_off":"turn_on",{entity_id:r}))}cycleSleep(C){let e=this.eid("sleep_timer");if(!e)return;let H=I6.findIndex(L=>L>C),r=H<0?0:I6[H];this.setPending("sleep",String(r)),this.call("number","set_value",{entity_id:e,value:r})}};u0.styles=[j,L1,c5,D`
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
    `];var MH="(?:_\\d+)?$",nH=V=>new RegExp(`_${V}${MH}`);function s4(V,t){return Object.values(V.entities??{}).filter(C=>C.device_id===t&&V.states[C.entity_id]).map(C=>C.entity_id)}function e2(V,t,C){let e=nH(C);return V.find(H=>H.startsWith(`${t}.`)&&e.test(H))}function d4(V){let t=new Set;for(let C of Object.values(V.entities??{}))C.platform==="ldata"&&C.device_id&&t.add(C.device_id);return[...t].filter(C=>{let e=V.devices?.[C];return!e||e.via_device_id?!1:s4(V,C).some(r=>/_frequency_leg_1(?:_\d+)?$/.test(r)||/_cloud_connected(?:_\d+)?$/.test(r))})}function U6(V,t){let C=V.devices?.[t],e=s4(V,t),H={deviceId:t,name:C?.name_by_user||C?.name||"Panel",powerSource:"none",breakers:[],daily:e2(e,"sensor","daily_consumption"),volts1:e2(e,"sensor","volts_leg_1"),volts2:e2(e,"sensor","volts_leg_2"),freq:e2(e,"sensor","frequency_leg_1"),watts1:e2(e,"sensor","watts_leg_1"),watts2:e2(e,"sensor","watts_leg_2")},r=e.find(L=>L.startsWith("sensor.")&&/_watts(?:_\d+)?$/.test(L)&&!/_leg_\d/.test(L));r&&(H.power=r,H.powerSource="panel");for(let L of Object.values(V.devices??{})){if(L.via_device_id!==t)continue;let i=s4(V,L.id),o=e2(i,"binary_sensor","status"),a=i.find(n=>n.startsWith("sensor.")&&/_watts(?:_\d+)?$/.test(n)),M=L.name_by_user||L.name||"";if(o){let n=V.states[o]?.attributes??{};H.breakers.push({deviceId:L.id,name:M,power:a,daily:e2(i,"sensor","daily_consumption"),status:o,state:e2(i,"sensor","breaker_state"),position:Number(n.position)||void 0,poles:Number(n.poles)||void 0,rating:Number(n.rating)||void 0})}else a&&/grid/i.test(M)&&(H.power=a,H.powerSource="ct",H.gridConsumption=i.find(n=>n.startsWith("sensor.")&&/_consumption(?:_\d+)?$/.test(n)&&!/daily/.test(n)))}return H}function f5(V,t){let C=new Set;for(let e of Object.values(V.entities??{}))e.platform==="national_grid_us"&&e.device_id&&C.add(e.device_id);return[...C].filter(e=>{let H=V.devices?.[e],r=`${H?.model??""} ${H?.name??""}`.toLowerCase();return!!H&&r.includes(t)&&r.includes("meter")})}function y3(V,t){return V.devices?.[t]?.identifiers?.find(([e])=>e==="national_grid_us")?.[1]}function Q2(V,t){return`national_grid_us:${V}_${t}`.toLowerCase()}function b3(V,t){return V.devices?.[t]?.via_device_id??void 0}function w3(V){let t=/^(\d{4})-(\d{2})-(\d{2})/.exec(V??"");return t?`Read monthly \xB7 next read ${new Date(Number(t[1]),Number(t[2])-1,Number(t[3])).toLocaleDateString(void 0,{month:"short",day:"numeric"})}`:"Read monthly \xB7 usage from bills"}var $3=[460,300],A4={x:150,y:151},Q=128,l4=114;function v0(V,t,C=6){if(V===void 0||!Number.isFinite(V))return" ".repeat(C-1)+"-";let e=Math.abs(V).toFixed(t);e.replace(".","").length>C&&(e=Math.round(Math.abs(V)).toString().slice(-C));let r=e.replace(".","").length;return" ".repeat(Math.max(0,C-r))+e}function p4(V,t,C,e,H){let r=[],L=V,i=0;for(let o of(H+"X9Z2Q7").repeat(6)){let a=o.charCodeAt(0)+i++,M=.35+a%3*.32,n=.3+(a>>2)%3*.28;if(L+M>V+C)break;r.push(x`<rect x=${L.toFixed(2)} y=${t} width=${M.toFixed(2)} height=${e} />`),L+=M+n}return x`<g fill="#202224">${r}</g>`}function sH(V,t){let C=A4.x-60,e=A4.y-66,H=108,r=32,L="#1b1e19",i="rgba(20,24,18,0.07)";return x`
    <!-- raised bezel -->
    <rect x=${C-7} y=${e-6} width=${H+14} height=${r+12} rx="3" fill="#e9e9e5" />
    <rect x=${C-7} y=${e-6} width=${H+14} height=${r+12} rx="3" fill="none" stroke="#9c9e98" stroke-width="0.8" />
    <rect x=${C-5} y=${e+r+3.4} width=${H+10} height="1.6" fill="#000" opacity="0.08" />
    <rect x=${C-1.2} y=${e-1.2} width=${H+2.4} height=${r+2.4} rx="1.2" fill="#7c8077" />
    <rect x=${C} y=${e} width=${H} height=${r} rx="0.8" fill=${`url(#${t}-lcd)`} />
    <!-- item id -->
    ${E2(V.lcdId,C+4,e+4.5,4.2,7.6,{on:L,off:i,weight:.22,slant:.06},.35)}
    <!-- main register -->
    ${E2(V.lcdMain,C+17,e+4.5,9.4,17.5,{on:L,off:i,weight:.2,slant:.07},.3)}
    <text x=${C+92.5} y=${e+21.5} font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="5.6" fill=${L}>${V.lcdUnit}</text>
    <!-- energy-flow (virtual disk) indicator; segments lit per frame -->
    <g class="disk" transform=${`translate(${C+17} ${e+25.2})`}>
      ${Array.from({length:6},(o,a)=>x`<path class="dseg" d=${V.reverse?`M${a*6+4} 0 L${a*6} 1.8 L${a*6+4} 3.6 Z`:`M${a*6} 0 L${a*6+4} 1.8 L${a*6} 3.6 Z`}
        fill=${L} opacity="0.1" />`)}
    </g>
    <text x=${C+58} y=${e+28.6} font-family="Helvetica, Arial, sans-serif" font-size="3.4" font-weight="700" fill=${L} opacity=${V.reverse?1:.12}>REC</text>
    <text x=${C+67} y=${e+28.6} font-family="Helvetica, Arial, sans-serif" font-size="3.4" font-weight="700" fill=${L} opacity=${V.reverse?.12:1}>DEL</text>
    <!-- network signal -->
    <g transform=${`translate(${C+96} ${e+25})`} fill=${L}>
      <rect x="0" y="2.6" width="1.4" height="1.4" /><rect x="2.2" y="1.4" width="1.4" height="2.6" /><rect x="4.4" y="0" width="1.4" height="4" />
    </g>
    <!-- glass glare -->
    <path d=${`M${C} ${e} H${C+H} V${e+9} Q${C+H*.5} ${e+13} ${C} ${e+8} Z`} fill="#fff" opacity="0.13" />`}function q6(V,t){let C=i=>`${t}-${i}`,e=i=>`url(#${C(i)})`,{x:H,y:r}=A4,L="Helvetica, Arial, sans-serif";return c`<svg viewBox="0 0 ${$3[0]} ${$3[1]}" preserveAspectRatio="xMidYMid meet" role="img"
    aria-label="Landis+Gyr Revelo electric meter">
    <defs>
      <radialGradient id=${C("face")} cx="0.45" cy="0.4" r="0.65">
        <stop offset="0" stop-color="#e6e6e1" />
        <stop offset="0.75" stop-color="#d8d8d2" />
        <stop offset="1" stop-color="#c3c4bd" />
      </radialGradient>
      <linearGradient id=${C("lcd")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#9ea592" />
        <stop offset="1" stop-color="#b7bda9" />
      </linearGradient>
      <linearGradient id=${C("ring")} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="#f4f6f8" />
        <stop offset="0.35" stop-color="#9aa1a9" />
        <stop offset="0.55" stop-color="#e9edf0" />
        <stop offset="0.8" stop-color="#7c838b" />
        <stop offset="1" stop-color="#c9ced3" />
      </linearGradient>
      <radialGradient id=${C("cover")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0.86" stop-color="#ffffff" stop-opacity="0" />
        <stop offset="0.97" stop-color="#dfe8f0" stop-opacity="0.35" />
        <stop offset="1" stop-color="#ffffff" stop-opacity="0.75" />
      </radialGradient>
      <linearGradient id=${C("glare")} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity="0.5" />
        <stop offset="0.35" stop-color="#fff" stop-opacity="0.06" />
        <stop offset="0.6" stop-color="#fff" stop-opacity="0" />
      </linearGradient>
      <linearGradient id=${C("side")} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="#e8eef3" stop-opacity="0.2" />
        <stop offset="1" stop-color="#5d6772" stop-opacity="0.55" />
      </linearGradient>
      <linearGradient id=${C("port")} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="#f7f8f9" />
        <stop offset="0.5" stop-color="#9ba2a9" />
        <stop offset="1" stop-color="#e3e6e9" />
      </linearGradient>
      <radialGradient id=${C("shadow")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0.7" stop-color="#000" stop-opacity=${V.dark?.55:.28} />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${C("led")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#ff5a3c" stop-opacity="1" />
        <stop offset="1" stop-color="#ff2d1a" stop-opacity="0" />
      </radialGradient>
    </defs>

    <!-- soft drop shadow -->
    <circle cx=${H+6} cy=${r+9} r=${Q+14} fill=${e("shadow")} />
    <!-- socket sealing ring -->
    <circle cx=${H} cy=${r} r=${Q+7} fill="none" stroke=${e("ring")} stroke-width="9" />
    <circle cx=${H} cy=${r} r=${Q+2.4} fill="#2a2d31" />
    <!-- clear cover: side wall seen towards the lower right -->
    <circle cx=${H+4} cy=${r+6} r=${Q-1} fill=${e("side")} />
    <!-- face plate -->
    <circle cx=${H} cy=${r} r=${l4+5} fill="#bfc0ba" />
    <circle cx=${H} cy=${r} r=${l4} fill=${e("face")} />
    <circle cx=${H} cy=${r} r=${l4-1} fill="none" stroke="#fff" stroke-opacity="0.6" stroke-width="1" />
    <!-- molded side ribs and mounting notches -->
    ${[-1,1].map(i=>x`<path d=${`M${H+i*96} ${r-50} Q${H+i*106} ${r} ${H+i*96} ${r+50}`} fill="none" stroke="#b9bab4" stroke-width="5" opacity="0.7" />`)}
    ${[[-62,-86],[62,-86],[-64,88],[66,86]].map(([i,o])=>x`<rect x=${H+i-3} y=${r+o-2} width="6" height="4" rx="1" fill="#2b2d30" opacity="0.75" transform=${`rotate(${Math.atan2(o,i)*57.3+90} ${H+i} ${r+o})`} />`)}
    <circle cx=${H-100} cy=${r-44} r="2" fill="#a9aaa4" />
    <circle cx=${H+101} cy=${r-43} r="2" fill="#a9aaa4" />
    <circle cx=${H} cy=${r+111} r="2" fill="#a9aaa4" />
    <g fill="#55585c"><rect x=${H-74} y=${r-84} width="1.3" height="5" /><rect x=${H-71} y=${r-84} width="1.3" height="5" /><rect x=${H-68} y=${r-84} width="1.3" height="5" /></g>

    <!-- nameplate label -->
    <g transform=${`translate(${H-45} ${r-97})`}>
      <rect width="90" height="17" rx="1.5" fill="#d6d7d3" stroke="#8b8d88" stroke-width="0.5" />
      <rect x="2.5" y="2.4" width="34" height="7.4" rx="0.8" fill="#1b1c1e" />
      <text x="19.5" y="8.4" text-anchor="middle" font-family=${L} font-weight="700" font-size="5.6" fill="#f4f4f2">Landis+Gyr</text>
      <text x="40" y="6.6" font-family=${L} font-weight="700" font-size="4" fill="#1b1c1e">REVELO® LTE-M</text>
      <text x="44" y="11.2" font-family=${L} font-size="3.6" fill="#1b1c1e">${V.meterNumber.slice(-8)}</text>
      ${p4(40,12.4,34,3,V.meterNumber)}
      <rect x="77" y="3" width="10" height="8" rx="1.6" fill="none" stroke="#1b1c1e" stroke-width="0.5" />
      <text x="82" y="8.6" text-anchor="middle" font-family=${L} font-weight="700" font-size="3.4" fill="#1b1c1e">Wi‑Fi</text>
      ${[0,1,2,3].map(i=>x`<rect x="3" y=${11.6+i*1.3} width=${i%2?26:31} height="0.5" fill="#3a3c3f" />`)}
    </g>

    ${sH(V,t)}

    <!-- tab slides -->
    ${[-1,1].map(i=>{let o=H+(i<0?-62:6),a=r-4;return x`<g>
        <path d=${`M${o} ${a-2.2} H${o+38} M${o} ${a+2.2} H${o+38}`} stroke="#6b6d6a" stroke-width="1.6" stroke-linecap="round" />
        <circle cx=${i<0?o+2:o+36} cy=${a} r="5.2" fill="#cfd0cb" stroke="#7d7f7b" stroke-width="0.8" />
        <circle cx=${i<0?o+1.4:o+35.4} cy=${a-1} r="2" fill="#fff" opacity="0.5" />
      </g>`})}
    <!-- optical port -->
    <g transform=${`translate(${H+52} ${r-10})`}>
      <rect x="-16" y="-15" width="32" height="30" rx="7" fill=${e("port")} stroke="#7b8188" stroke-width="0.8" />
      <rect x="-11" y="-6" width="22" height="12" rx="6" fill="#2d3034" />
      <rect x="-9" y="-4" width="18" height="8" rx="4" fill="#8e959c" />
      <rect x="-1" y="-4" width="2" height="8" fill="#3a3e43" />
      ${[[-12.5,-11.5],[12.5,-11.5],[-12.5,11.5],[12.5,11.5]].map(([i,o])=>x`<circle cx=${i} cy=${o} r="1.3" fill="#5a6066" />`)}
    </g>
    <!-- test LED and demand-reset button -->
    <g transform=${`translate(${H+84} ${r-18})`}>
      <circle r="6.4" fill="#d9dad5" stroke="#8a8c87" stroke-width="0.8" />
      <circle r="3.2" fill="#3b1a16" />
      <circle class="test-led" r="3.2" fill="#ff3b23" opacity="0" />
      <circle class="test-glow" r="11" fill=${e("led")} opacity="0" />
    </g>
    <circle cx=${H+88} cy=${r+8} r="6.6" fill="#d3d4cf" stroke="#8a8c87" stroke-width="0.8" />
    <circle cx=${H+87} cy=${r+6.6} r="3" fill="#fff" opacity="0.45" />

    <!-- type / rating text and meter id -->
    <g font-family=${L} fill="#1b1c1e">
      <text x=${H-52} y=${r+15} font-size="4.6" font-weight="700">Type E360</text>
      <text x=${H-22} y=${r+15.4} font-size="6.4" font-weight="700" letter-spacing="2.6">REVELO</text>
      <text x=${H+22} y=${r+15.4} font-size="6.4" font-weight="700">®-SD</text>
      <text x=${H-50} y=${r+23.5} font-size="4.6" font-weight="700" textLength="100" lengthAdjust="spacingAndGlyphs">${V.formLine}</text>
      ${p4(H-50,r+26,100,6,V.meterNumber+"A")}
      <text x=${H} y=${r+36} font-size="3.2" text-anchor="middle">*${V.meterNumber.padStart(10,"0")}000*</text>
      <text x=${H} y=${r+47.5} font-size="12" font-weight="700" text-anchor="middle" letter-spacing="0.4">${V.meterNumber}</text>
      <text x=${H} y=${r+56} font-size="5" font-weight="700" text-anchor="middle">Landis+Gyr</text>
      <text x=${H-50} y=${r+58} font-size="3.6">-412</text>
      <text x=${H-50} y=${r+62.5} font-size="3.6">0624</text>
      ${p4(H-34,r+58.5,66,4,V.meterNumber+"B")}
      <text x=${H} y=${r+68} font-size="4.2" text-anchor="middle" letter-spacing="0.6">${V.meterNumber.split("").reverse().join("").slice(0,9).replace(/(\d{3})(?=\d)/g,"$1 ")}</text>
    </g>

    <!-- clear polycarbonate cover -->
    <circle cx=${H} cy=${r} r=${Q} fill=${e("cover")} />
    <circle cx=${H} cy=${r} r=${Q} fill="none" stroke="#fff" stroke-opacity="0.55" stroke-width="1.4" />
    <circle cx=${H} cy=${r} r=${Q-6} fill="none" stroke="#fff" stroke-opacity="0.18" stroke-width="1" />
    <path d=${`M${H-Q*.86} ${r-Q*.32} A${Q} ${Q} 0 0 1 ${H+Q*.2} ${r-Q*.97}
      A${Q*.8} ${Q*.8} 0 0 0 ${H-Q*.86} ${r-Q*.32} Z`} fill=${e("glare")} />
    <path d=${`M${H+Q*.62} ${r+Q*.62} A${Q} ${Q} 0 0 1 ${H+Q*.12} ${r+Q*.93}`}
      fill="none" stroke="#fff" stroke-opacity="0.4" stroke-width="2.4" stroke-linecap="round" />
  </svg>`}function m4(V,t,C){let e=V.querySelectorAll(".dseg"),H=Math.floor(t*e.length)%Math.max(1,e.length);e.forEach((r,L)=>r.setAttribute("opacity",L===H?"1":L===(H+e.length-1)%e.length?"0.35":"0.1")),V.querySelector(".test-led")?.setAttribute("opacity",C.toFixed(3)),V.querySelector(".test-glow")?.setAttribute("opacity",(C*.9).toFixed(3))}var W1="1234567890",Q6="demo_ng_electric",K6="demo_ng_gas",x0="demo_ng_account",_3="demo_ldata_panel",j6=.2911,O3=[["Furnace Blower",1,1,15,420],["Kitchen Fridge",2,1,20,150],["Heat Pump",3,2,40,1850],["Dishwasher",4,1,20,0],["Office",6,1,15,210],["Living Room",8,1,15,95],["Clothes Dryer",9,2,30,0],["Water Heater",10,2,30,0],["Basement Outlets",12,1,20,530]],c4=V=>V.toLowerCase().replace(/[^a-z0-9]+/g,"_");function k3(V="electric",t={}){let C=t.ami??!0,e=t.ldata??!0,H=t.vicare??"full",r=C?"AMI Smart Meter":"Standard Meter",L=W(x0,"National Grid","",`National Grid ${W1}`,{model:null,entry_type:"service",identifiers:[["national_grid_us",W1]]}),i=W(Q6,"National Grid",`Electric ${r}`,`Electric Meter ${W1}-100`,{serial_number:"58213907",via_device_id:x0,identifiers:[["national_grid_us",`${W1}_100`]]}),o=W(K6,"National Grid",`Gas ${r}`,`Gas Meter ${W1}-200`,{serial_number:"03017744",via_device_id:x0,identifiers:[["national_grid_us",`${W1}_200`]]}),a=W(_3,"Leviton","DAU","Main Panel",{hw_version:"LDATA"}),M=W("demo_vicare","Viessmann","E3 Vitodens 100 0421","Vitodens 100",{serial_number:"7735400000000000"}),n=[{entity_id:"binary_sensor.vitodens_100_burner",state:"on",attributes:{friendly_name:"Vitodens 100 Burner",device_class:"running"},reg:{device_id:"demo_vicare",platform:"vicare",translation_key:"burner"}},{entity_id:"sensor.vitodens_100_burner_modulation",state:"46",attributes:{friendly_name:"Vitodens 100 Burner modulation",unit_of_measurement:"%",state_class:"measurement"},reg:{device_id:"demo_vicare",platform:"vicare",translation_key:"burner_modulation"}},{entity_id:"binary_sensor.vitodens_100_dhw_charging",state:"off",attributes:{friendly_name:"Vitodens 100 DHW charging",device_class:"running"},reg:{device_id:"demo_vicare",platform:"vicare",translation_key:"domestic_hot_water_charging"}},{entity_id:"sensor.vitodens_100_heating_gas_consumption_today",state:"4.6",attributes:{friendly_name:"Vitodens 100 Heating gas consumption today",unit_of_measurement:"m\xB3",device_class:"gas",state_class:"total_increasing"},reg:{device_id:"demo_vicare",platform:"vicare",translation_key:"gas_consumption_heating_today"}},{entity_id:"sensor.vitodens_100_dhw_gas_consumption_today",state:"0.8",attributes:{friendly_name:"Vitodens 100 DHW gas consumption today",unit_of_measurement:"m\xB3",device_class:"gas",state_class:"total_increasing"},reg:{device_id:"demo_vicare",platform:"vicare",translation_key:"hotwater_gas_consumption_today"}}],s=H==="none"?[]:H==="burner"?n.filter(p=>!p.entity_id.includes("gas_consumption")):n,d=O3.map(([p,m])=>W(`demo_breaker_${m}`,"Leviton","LB120-ST",p,{via_device_id:_3})),l=(p,m,y)=>{let w=y==="electric"?"kWh":"thm",S=y==="electric"?"742":"78",_=y==="electric"?"213.48":"121.06",P=y==="electric"?"0.2877":"1.5521",N=y==="electric"?"23.9":"2.5";return[{entity_id:`sensor.${m}_last_billing_usage`,state:S,attributes:{unit_of_measurement:w,device_class:"energy",friendly_name:"Last Billing Usage"},reg:{device_id:p,translation_key:"energy_usage"}},{entity_id:`sensor.${m}_last_billing_cost`,state:_,attributes:{unit_of_measurement:"USD",device_class:"monetary",friendly_name:"Last Billing Cost"},reg:{device_id:p,translation_key:"energy_cost"}},{entity_id:`sensor.${m}_avg_cost_per_unit`,state:P,attributes:{unit_of_measurement:`USD/${w}`,friendly_name:"Avg Cost per Unit"},reg:{device_id:p,translation_key:"cost_per_unit"}},{entity_id:`sensor.${m}_last_bill_avg_daily_usage`,state:N,attributes:{unit_of_measurement:w,device_class:"energy",friendly_name:"Last Bill Avg Daily Usage"},reg:{device_id:p,translation_key:"last_bill_avg_daily_usage"}},{entity_id:`binary_sensor.${m}_smart_meter`,state:C?"on":"off",attributes:{friendly_name:"Smart Meter"},reg:{device_id:p,translation_key:"has_smart_meter",entity_category:"diagnostic"}}]},A=[["watts","0","W","power"],["amps","0","A","current"],["watts_leg_1","0","W","power"],["watts_leg_2","0","W","power"],["volts_leg_1","121.4","V","voltage"],["volts_leg_2","120.9","V","voltage"],["frequency_leg_1","60.00","Hz","frequency"],["frequency_leg_2","60.00","Hz","frequency"],["daily_consumption","14.62","kWh","energy"]].map(([p,m,y,w])=>({entity_id:`sensor.main_panel_${p}`,state:m,attributes:{unit_of_measurement:y,device_class:w,friendly_name:`Main Panel ${p.replace(/_/g," ")}`},reg:{device_id:_3,translation_key:void 0}}));A.push({entity_id:"binary_sensor.main_panel_cloud_connected",state:"on",attributes:{device_class:"connectivity"},reg:{device_id:_3}}),A.push({entity_id:"sensor.main_panel_daily_consumption_cost",state:(14.62*j6).toFixed(2),attributes:{unit_of_measurement:"USD",device_class:"monetary",state_class:"total",friendly_name:"Main Panel daily consumption cost"},reg:{device_id:void 0,platform:"energy"}});for(let[p,m,y,w,S]of O3){let _=c4(p),P=`demo_breaker_${m}`;A.push({entity_id:`binary_sensor.${_}_status`,state:"on",attributes:{friendly_name:`${p} Status`,position:m,poles:y,rating:w,model:"LB120-ST",leg:String(1+Math.floor((m-1)/2)%2)},reg:{device_id:P,entity_category:"diagnostic"}},{entity_id:`sensor.${_}_watts`,state:String(S),attributes:{friendly_name:`${p} Watts`,unit_of_measurement:"W",device_class:"power"},reg:{device_id:P}},{entity_id:`sensor.${_}_daily_consumption`,state:(S/400).toFixed(2),attributes:{friendly_name:`${p} Daily consumption`,unit_of_measurement:"kWh",device_class:"energy"},reg:{device_id:P}})}let v=[{entity_id:`sensor.national_grid_${W1}_current_bill`,state:"334.54",attributes:{unit_of_measurement:"USD",device_class:"monetary",due_date:u4(13),statement_date:u4(-8),status:"UNPAID",total_due:334.54},reg:{device_id:x0,translation_key:"current_bill_amount"}},{entity_id:`sensor.national_grid_${W1}_next_reading_date`,state:u4(21),attributes:{device_class:"date"},reg:{device_id:x0,translation_key:"next_reading_date",entity_category:"diagnostic"}}],u=[{entity_id:"climate.hallway_thermostat",state:"heat",attributes:{friendly_name:"Furnace",hvac_action:"heating",current_temperature:67.5,temperature:69,hvac_modes:["off","heat"]},reg:{device_id:"demo_thermostat",platform:"ecobee"}},...s,...l(Q6,`electric_meter_${W1}_100`,"electric"),...l(K6,`gas_meter_${W1}_200`,"gas"),...v,...e?A:[]].map(p=>({...p,reg:{...p.reg}})),f=0;return{platform:"national_grid_us",device:V==="electric"?i:o,extraDevices:[L,V==="electric"?o:i,...e?[a,...d]:[],...H==="none"?[]:[M]],entities:u.map(p=>({...p,reg:{...p.reg,platform:p.reg?.platform??(p.entity_id.includes("main_panel")||O3.some(([m])=>p.entity_id.includes(c4(m)))?"ldata":"national_grid_us")}})),tick(p,m){f+=m;let y=f%65<40;p.set("climate.hallway_thermostat",void 0,{hvac_action:y?"heating":"idle"});let w=f%180>150,S=y||w,_=S?w?78:30+18*Math.sin(f/11)+8:0;if(p.set("binary_sensor.vitodens_100_burner",S?"on":"off"),p.set("binary_sensor.vitodens_100_dhw_charging",w?"on":"off"),p.set("sensor.vitodens_100_burner_modulation",_.toFixed(0)),S){let q=12e4*(_/100)/1037/35.3147/3600*m,$1=w?"sensor.vitodens_100_dhw_gas_consumption_today":"sensor.vitodens_100_heating_gas_consumption_today";p.set($1,(Number(p.get($1)?.state??0)+q).toFixed(3))}let P=0,N=0,V1=0;for(let[q,$1,a2,,_1]of O3){let V7=c4(q),l1=_1;q==="Heat Pump"&&(l1=Math.sin(f/50)>-.2?1700+Math.sin(f/3)*120:0),q==="Kitchen Fridge"&&(l1=Math.sin(f/23)>0?145+Math.random()*10:4),q==="Clothes Dryer"&&(l1=Math.sin(f/37)>.55?5200+Math.random()*80:0),q==="Dishwasher"&&(l1=Math.sin(f/29+1)>.7?1150:2),q==="Furnace Blower"&&(l1=380+Math.sin(f/5)*30),q==="Office"&&(l1=190+Math.random()*40),p.set(`sensor.${V7}_watts`,l1.toFixed(0)),P+=l1,a2===2?(N+=l1/2,V1+=l1/2):Math.floor(($1-1)/2)%2===0?N+=l1:V1+=l1}p.set("sensor.main_panel_watts",P.toFixed(0)),p.set("sensor.main_panel_watts_leg_1",N.toFixed(0)),p.set("sensor.main_panel_watts_leg_2",V1.toFixed(0)),p.set("sensor.main_panel_amps",(P/240).toFixed(1)),p.set("sensor.main_panel_volts_leg_1",(121.2+Math.sin(f/7)*.4).toFixed(1)),p.set("sensor.main_panel_volts_leg_2",(120.8+Math.cos(f/9)*.4).toFixed(1));let r1=Number(p.get("sensor.main_panel_daily_consumption")?.state??0)+P*m/36e5;p.set("sensor.main_panel_daily_consumption",r1.toFixed(2)),p.set("sensor.main_panel_daily_consumption_cost",(r1*j6).toFixed(2))},ws(p,m){if(m.type!=="recorder/statistics_during_period")return;let y={},w=new Date(m.start_time).getTime(),S=Math.max(1,Math.round((Date.now()-w)/864e5));for(let _ of m.statistic_ids)_.startsWith("national_grid_us:")&&C===_.includes("_billed_")?y[_]=[]:_.includes("_billed_")?y[_]=dH(_,w):y[_]=lH(_,w,S);return y}}}function u4(V){return new Date(Date.now()+V*864e5).toISOString().slice(0,10)}function dH(V,t){let C=V.includes("gas"),e=V.endsWith("_cost"),H=[],r=new Date;r.setHours(0,0,0,0),r.setDate(r.getDate()-9);for(let o=0;o<16;o++)H.unshift(new Date(r)),r=new Date(r),r.setDate(r.getDate()-[30,29,32,31][o%4]);let L=[],i=C?3810:41260;for(let o=0;o+1<H.length;o++){let a=H[o],M=H[o+1],n=Math.round((M.getTime()-a.getTime())/864e5),s=new Date((a.getTime()+M.getTime())/2),d=(1+Math.cos((s.getMonth()+s.getDate()/31-.5)/12*2*Math.PI))/2,l=C?.7+5.4*d:19+7*(1-d)*(1-d)+3*d,A=e?l*(C?1.55:.288):l;for(let v=0;v<n;v++){let h=new Date(a);h.setDate(h.getDate()+v),i+=A,h.getTime()>=t&&L.push({start:h.getTime(),end:h.getTime()+864e5,change:A,sum:i})}}return L}function lH(V,t,C){let e=[];if(V.startsWith("sensor.vitodens_100_")){let o=V.includes("dhw"),a=new Date(t);a.setHours(0,0,0,0);let M=0;for(let n=0;n<C+1;n++){let s=new Date(a.getTime()+n*864e5);if(s.getTime()>Date.now())break;let d=Math.sin(s.getDate()*7.13)*4375.5453,l=d-Math.floor(d),A=o?.6+l*.7:4.2+l*7.5;s.toDateString()===new Date().toDateString()&&(A*=(new Date().getHours()+1)/24),M+=A,e.push({start:s.getTime(),end:s.getTime()+864e5,change:A,sum:M})}return e}let H=V.includes("gas"),r=V.includes("interval"),L=r?0:H?4122:45210,i=new Date(t);i.setHours(0,0,0,0);for(let o=0;o<C+1;o++){let a=new Date(i.getTime()+o*864e5),M=Math.floor((Date.now()-a.getTime())/864e5),n=M<2;if(r!==n||H&&n)continue;let s=Math.sin(a.getDate()*12.9898)*43758.5453,d=s-Math.floor(s),l=H?1.6+d*3.4+(a.getDay()%6===0?1:0):17+d*13+(a.getDay()%6===0?5:0);M===0&&(l*=(new Date().getHours()+new Date().getMinutes()/60)/24),L+=l,e.push({start:a.getTime(),end:a.getTime()+864e5,change:l,sum:L})}return e}var T3=()=>!1,K2=["national_grid_us"],f0=class extends U{constructor(){super(...arguments);this.primaryRole="usage_bill";this.viewBox=$3;this.defaultName="Electric Meter";this.roleSpecs={usage_bill:{domains:["sensor"],keys:["energy_usage"],platforms:K2},cost_bill:{domains:["sensor"],keys:["energy_cost"],platforms:K2},rate:{domains:["sensor"],keys:["cost_per_unit"],platforms:K2},avg_daily:{domains:["sensor"],keys:["last_bill_avg_daily_usage"],platforms:K2},smart:{domains:["binary_sensor"],keys:["has_smart_meter"],platforms:K2},bill_amount:{domains:["sensor"],keys:["current_bill_amount"],platforms:K2},next_read:{domains:["sensor"],keys:["next_reading_date"],platforms:K2},power:{domains:["sensor"],filter:T3},daily:{domains:["sensor"],filter:T3},reading:{domains:["sensor"],filter:T3},cost_today:{domains:["sensor"],filter:T3}};this.statsAt=0;this.statsKey="";this.wh=0;this.pulseAt=0}static getConfigElement(){return document.createElement("revelo-meter-card-editor")}static getStubConfig(C){return C?.entities&&(f5(C,"electric").length||d4(C).length)?{}:{demo:!0}}getCardSize(){return 9}demoFixture(){return k3("electric")}hasPower(){return!1}defaultDevice(C){return f5(C,"electric")[0]}extraCandidates(C){let e=this.deviceId?b3(C,this.deviceId):void 0;return e?Z1(C,e):[]}afterResolve(C){let e=this._config?.panel??d4(C)[0];if(this.panel=e?U6(C,e):void 0,!this.roles.cost_today){let H=this.eid("daily")??this.panel?.daily;H&&C.states[`${H}_cost`]&&(this.roles.cost_today=`${H}_cost`)}}isFound(){return!!(this.eid("usage_bill")||this.powerId()||this.eid("reading"))}extraWatched(){let C=this.panel;if(!C)return[];let e=[C.power,C.daily,C.volts1,C.volts2,C.freq,C.watts1,C.watts2,C.gridConsumption];for(let H of C.breakers)e.push(H.power);return e.filter(H=>!!H)}powerId(){return this.eid("power")??this.panel?.power}watts(C){if(!C)return;let e=this.h?.states[C];if(!e)return;let H=parseFloat(e.state);if(Number.isFinite(H))return e.attributes.unit_of_measurement==="kW"?H*1e3:H}val(C){if(!C)return;let e=parseFloat(this.h?.states[C]?.state??"");return Number.isFinite(e)?e:void 0}livePower(){return this.watts(this.powerId())}todayKwh(){return this.val(this.eid("daily")??this.panel?.daily)??this.usage?.days.at(-1)?.value}volts(){let C=this.val(this.panel?.volts1),e=this.val(this.panel?.volts2);return C!==void 0&&e!==void 0?C+e:C}liveDays(){let C=[...this.usage?.days??[]],e=this.val(this.eid("daily")??this.panel?.daily),H=C.findIndex(r=>r.day.toDateString()===new Date().toDateString());return e!==void 0&&H>=0&&this.usage?.source==="panel"&&(C[H]={...C[H],value:e}),C}register(){let C=this._config?.reading_offset??0,e=this.val(this.eid("reading"));if(e!==void 0)return e+C;let H=this._config?.meter_reading,r=this._config?.meter_reading_date,L=this.liveDays(),i=this.val(this.panel?.gridConsumption);return i!==void 0?p0(i,L,H,r,C):p0(this.usage?.register,L,H,r,C)}rate(){return this.num("rate")}money(C,e=2){if(C===void 0)return"\u2014";let H=this.h?.config.currency??"USD";try{return new Intl.NumberFormat(this.h?.locale?.language,{style:"currency",currency:H,maximumFractionDigits:e}).format(C)}catch{return`$${C.toFixed(e)}`}}willUpdate(C){super.willUpdate(C),this.maybeFetchStats()}async maybeFetchStats(){let C=this.h;if(!C)return;let e=l0(this._config?.meter_reading_date),H=Math.min(400,Math.max(this._config?.history_days??14,e?Z3(e)+2:0,2)),r=this.deviceId?y3(C,this.deviceId):void 0,L=r?[Q2(r,"electric_hourly_usage"),Q2(r,"electric_interval_usage")]:[],i=r?Q2(r,"electric_billed_usage"):void 0,o=this.panel?.daily,a=`${L.join()}|${o}|${H}`;if(a===this.statsKey&&Date.now()-this.statsAt<600*1e3)return;this.statsKey=a,this.statsAt=Date.now();let M=C.config.time_zone;try{if(L.length){let n=await y1(C,L,c1(H),"day",["change","sum"]);if(a!==this.statsKey)return;let s=L.map(d=>n[d]??[]);if(s.some(d=>d.length)){let d=(d0(s[0])??0)+(d0(s[1])??0);this.usage={days:u5(s,H,M),register:d||void 0,source:"National Grid"},this.bills=void 0,this.requestUpdate();return}}if(i){let n=await y1(C,[i],c1(399),"day",["change"]);if(a!==this.statsKey)return;let s=g3(n[i]??[],M);this.bills=s.length?s:void 0,this.requestUpdate()}if(o){let n=await y1(C,[o],c1(H),"day",["change"]);if(a!==this.statsKey)return;this.usage={days:u5([n[o]??[]],H,M),source:"panel"},this.requestUpdate()}}catch(n){console.debug("[animated-appliances] statistics unavailable",n)}}isOn(){return(this.livePower()??0)>0}standardMeter(){return this.st("smart")==="off"||!!this.bills&&this.usage?.source!=="National Grid"}statusText(){let C=this.livePower(),e=this.todayKwh(),H=[];return C!==void 0&&H.push(C<0?`Exporting ${this.fmt(-C/1e3,2)} kW`:`Using ${this.fmt(C/1e3,2)} kW now`),e!==void 0&&H.push(`${this.fmt(e,1)} kWh today`),H.length?H.join(" \xB7 "):this.standardMeter()?w3(this.st("next_read")):this.usage?`Usage via ${this.usage.source}`:"Waiting for data"}stats(){let C=[],e=this.todayKwh(),H=this.rate(),r=this.num("cost_today");if(e!==void 0)C.push({key:"today",icon:M3,label:"Today",value:this.fmt(e,1),unit:"kWh",sub:r!==void 0?this.money(r):H!==void 0?`\u2248 ${this.money(e*H)}`:void 0,entity:this.eid("daily")??this.panel?.daily});else if(this.standardMeter()){let o=this.num("avg_daily")??(this.bills?.at(-1)?this.bills.at(-1).value/this.bills.at(-1).days:void 0);o!==void 0&&o>0&&C.push({key:"avg",icon:M3,label:"Average day",value:this.fmt(o,1),unit:"kWh",sub:H!==void 0?`\u2248 ${this.money(o*H)} \xB7 last bill`:"Last bill",entity:this.eid("avg_daily")})}let L=this.ent("bill_amount");if(L){let o=L.attributes.due_date?new Date(`${L.attributes.due_date}T12:00:00`):void 0;C.push({key:"bill",icon:X5,label:"Current bill",value:this.money(this.num("bill_amount"),0),sub:o?`${L.attributes.status==="PAID"?"Paid":"Due"} ${o.toLocaleDateString(void 0,{month:"short",day:"numeric"})}`:void 0,entity:L.entity_id})}this.ent("usage_bill")&&C.push({key:"last",icon:Y5,label:"Last bill",value:this.fmt(this.num("usage_bill")),unit:"kWh",sub:this.ent("cost_bill")?this.money(this.num("cost_bill")):void 0,entity:this.eid("usage_bill")}),H!==void 0&&C.push({key:"rate",icon:C0,label:"Rate",value:`${this.fmt(H*100,1)}\xA2`,unit:"/kWh",entity:this.eid("rate")});let i=this.volts();return i!==void 0&&C.length<4&&C.push({key:"v",icon:N7,label:"Service",value:this.fmt(i,0),unit:"V",sub:this.panel?.freq?`${this.fmt(this.val(this.panel.freq),2)} Hz`:void 0}),C}lcdScreens(){let C=[],e=this.register();e!==void 0&&C.push({id:"01",main:v0(Math.floor(e),0),unit:"kWh"});let H=this.livePower();H!==void 0&&C.push({id:"02",main:v0(Math.abs(H)/1e3,3),unit:"kW"});let r=this.volts();r!==void 0&&C.push({id:"03",main:v0(r,1),unit:"V"});let L=this.val(this.panel?.freq);return L!==void 0&&C.push({id:"04",main:v0(L,2),unit:"Hz"}),C.length||C.push({id:"88",main:"888888",unit:""}),C}view(){let C=this.lcdScreens(),e=C[Math.floor(Date.now()/5e3)%C.length],H=this.deviceId?this.h?.devices?.[this.deviceId]?.serial_number:void 0;return{lcdMain:e.main,lcdId:e.id,lcdUnit:e.unit,reverse:(this.livePower()??0)<0,meterNumber:(H??"00000000").replace(/\D/g,"").slice(-8).padStart(8,"0"),formLine:"CL200 FORM 2S 240V 3W 60Hz TA=30 Kh 1.0 Kt 1",dark:this.dark}}renderStage(){return q6(this.view(),this.uid)}renderOverlay(){let C=this.livePower(),e=this.watts(this.panel?.watts1),H=this.watts(this.panel?.watts2),r=(e??0)+(H??0);return c`<div class="hero right" style="top:24%;max-width:34%">
      <div class="big">${C!==void 0?this.fmt(Math.abs(C)/1e3,2):"\u2014"}<span class="u">kW</span></div>
      <div class="cap">${C!==void 0&&C<0?"Exporting now":"Live demand"}</div>
      ${e!==void 0&&H!==void 0&&r>0?c`<div class="cap2">L1 ${this.fmt(e/1e3,2)} · L2 ${this.fmt(H/1e3,2)}</div>
            <div class="legs" style="width:120px" title="Leg balance">
              <div class="l" style="flex-grow:${e}"></div><div class="l l2" style="flex-grow:${H}"></div>
            </div>`:g}
    </div>`}wantsAnimation(){return Math.abs(this.livePower()??0)>.5}onFrame(C,e){let H=this._config?.kh??1,r=Math.abs(this.livePower()??0);for(this.wh+=r*C/3600;this.wh>=H;)this.wh-=H,this.pulseAt=e;let L=Math.max(0,1-(e-this.pulseAt)/110);m4(this.renderRoot,this.wh/H,L)}updated(C){super.updated(C),m4(this.renderRoot,this.wh/(this._config?.kh??1),0)}connectedCallback(){super.connectedCallback(),this.lcdTimer??=setInterval(()=>this._visible&&this.bump(),5e3)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.lcdTimer),this.lcdTimer=void 0}renderControls(){return c`${this.renderCircuits()}${this.renderHistory()}`}renderCircuits(){let C=this._config?.circuits??6,e=this.panel;if(!e||!C)return g;let H=e.breakers.map(i=>({b:i,w:this.watts(i.power)??0})).filter(i=>i.b.power).sort((i,o)=>Math.abs(o.w)-Math.abs(i.w)).slice(0,C);if(!H.length)return g;let r=Math.max(...H.map(i=>Math.abs(i.w)),1),L=this.volts();return c`<div>
      <div class="section-title">
        <span>Circuits now</span>
        <span class="aside">${e.name}${L!==void 0?` \xB7 ${this.fmt(L,0)} V`:""}</span>
      </div>
      <div class="circuits">
        ${H.map(({b:i,w:o})=>c`<div class="circuit" @click=${()=>this.moreInfo(i.power)} title=${i.name}>
            <span class="n">${i.name}${i.position?c`<small>#${i.position}${i.poles===2?`/${i.position+2}`:""}</small>`:g}</span>
            <div class="track"><i style="width:${(Math.abs(o)/r*100).toFixed(1)}%"></i></div>
            <span class="w">${Math.abs(o)>=1e3?`${this.fmt(o/1e3,2)} kW`:`${this.fmt(o)} W`}</span>
          </div>`)}
      </div>
    </div>`}renderHistory(){let C=this._config?.history_days??14;if(!C)return g;if(!this.usage?.days.length)return this.bills?h3(this.bills,"kWh"):g;let e=new Date().toDateString(),H=this.val(this.eid("daily")??this.panel?.daily),r=this.usage.days.slice(-C).map(L=>{let i=L.day.toDateString()===e,o=i&&H!==void 0?H:L.value;return{label:L.day.toLocaleDateString(void 0,{weekday:"narrow"}),value:o,highlight:i,partial:i,title:`${L.day.toLocaleDateString(void 0,{weekday:"short",month:"short",day:"numeric"})}: ${o.toFixed(1)} kWh`}});return c`<div>
      <div class="section-title"><span>Last ${C} days</span><span class="aside">kWh · ${this.usage.source}</span></div>
      ${z2(r,"kWh")}
    </div>`}};f0.styles=[j,L1,c5,D`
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
    `];var Y6={w:2214,h:1652},P3=[460,340],v4=.19,pH=160-1120*v4,AH=325-1600*v4,C8=612,z1=33,e8=[990,1065,1140,1213],mH=[1e5,1e4,1e3,100],H8=[!1,!0,!1,!0],t8=(V,t)=>(H8[t]?1:-1)*(V/mH[t]%10)*36,p2={half:{x:968,y:708},two:{x:1050,y:708}},j2=30,u1="Helvetica, Arial, sans-serif";function cH(V,t,C,e,H,r){let L=[];for(let o=0;o<10;o++){let a=((H?o:-o)*36-90)*(Math.PI/180),M=t+Math.cos(a)*(z1-9.5),n=C+Math.sin(a)*(z1-9.5);L.push(x`<text x=${M.toFixed(1)} y=${(n+4).toFixed(1)} font-size="11" text-anchor="middle" fill="#2a2d30" font-family=${u1}>${o}</text>`),L.push(x`<line x1=${(t+Math.cos(a)*(z1-3.5)).toFixed(1)} y1=${(C+Math.sin(a)*(z1-3.5)).toFixed(1)}
      x2=${(t+Math.cos(a)*z1).toFixed(1)} y2=${(C+Math.sin(a)*z1).toFixed(1)} stroke="#2a2d30" stroke-width="1.4" />`)}let i=e===void 0?0:t8(e,V);return x`<g>
    <circle cx=${t} cy=${C} r=${z1} fill="none" stroke="#2a2d30" stroke-opacity="0.45" stroke-width="1.6" />
    ${L}
    <g class=${`hand-d${V}`} transform=${`rotate(${i.toFixed(2)} ${t} ${C})`}>
      <path d=${`M${t-4} ${C+7} L${t-1.2} ${C-z1+7} L${t+1.2} ${C-z1+7} L${t+4} ${C+7} Z`} fill="#111315" />
    </g>
    <circle cx=${t} cy=${C} r="6.5" fill="#111315" />
    <text x=${t} y=${C-z1-8} font-size="11.5" text-anchor="middle" fill="#2a2d30" font-family=${u1} letter-spacing="0.3">${r}</text>
  </g>`}function X6(V,t,C,e){let H=[];for(let r=0;r<20;r++){let L=(r*18-90)*(Math.PI/180),i=r%5===0;H.push(x`<line x1=${(V+Math.cos(L)*(j2-(i?9:5))).toFixed(1)} y1=${(t+Math.sin(L)*(j2-(i?9:5))).toFixed(1)}
      x2=${(V+Math.cos(L)*j2).toFixed(1)} y2=${(t+Math.sin(L)*j2).toFixed(1)} stroke="#2a2d30" stroke-width="1.3" />`)}return x`<g>
    <circle cx=${V} cy=${t} r=${j2} fill="none" stroke="#2a2d30" stroke-opacity="0.5" stroke-width="1.4" />
    ${H}
    <g class=${C} transform=${`rotate(0 ${V} ${t})`}>
      <path d=${`M${V-3.4} ${t+6} L${V} ${t-j2+6} L${V+3.4} ${t+6} Z`} fill="#111315" />
    </g>
    <circle cx=${V} cy=${t} r="5" fill="#111315" />
    <text x=${V} y=${t+j2+14} font-size="10" text-anchor="middle" fill="#2a2d30" font-family=${u1}>${e}</text>
  </g>`}function Y2(V,t,C=15){return x`<g>
    <circle cx=${V} cy=${t} r=${C} fill="#2f3638" />
    <circle cx=${V-C*.25} cy=${t-C*.25} r=${C*.8} fill="#4a5457" />
    <path d=${`M${V-C*.55} ${t} H${V+C*.55} M${V} ${t-C*.55} V${t+C*.55}`} stroke="#1c2122" stroke-width=${C*.22} stroke-linecap="round" />
  </g>`}function J6(V,t){let C=e=>`url(#${t}-${e})`;return x`<g>
    <!-- service pipe and swivel nut -->
    <rect x=${V-42} y="-220" width="84" height="370" fill=${C("pipe")} />
    <rect x=${V-42} y="-40" width="84" height="10" fill="#000" opacity="0.25" />
    <path d=${`M${V-70} 150 H${V+70} L${V+80} 180 L${V+70} 210 H${V-70} L${V-80} 180 Z`} fill=${C("nut")} stroke="#4c5357" stroke-width="2" />
    <path d=${`M${V-28} 150 V210 M${V+28} 150 V210`} stroke="#ffffff" stroke-opacity="0.35" stroke-width="3" />
    <!-- threaded spud on top of the hub boss -->
    <rect x=${V-54} y="210" width="108" height="36" fill=${C("nut")} />
    ${[0,1,2].map(e=>x`<rect x=${V-54} y=${216+e*9} width="108" height="3" fill="#000" opacity="0.18" />`)}
    <!-- hub boss, cast as part of the top cover's side lobe -->
    <path d=${`M${V-88} 252 H${V+88} V320 H${V-88} Z`} fill=${C("paintH")} />
    <ellipse cx=${V} cy="252" rx="88" ry="11" fill="#86939a" />
    <ellipse cx=${V} cy="250" rx="56" ry="7" fill="#000" opacity="0.2" />
  </g>`}function V8(V,t){let C=M=>`${t}-${M}`,e=M=>`url(#${C(M)})`,H=V.cubicFeet,r=["1,000,000","100,000","10,000","1,000"],L=`M780 800 Q728 800 718 852 C700 950 690 1150 692 1300 C694 1450 722 1562 832 1594
    H1410 C1522 1562 1548 1450 1550 1300 C1552 1150 1542 950 1524 852 Q1512 800 1462 800 Z`,i=`M770 788 Q714 788 704 846 C684 950 674 1150 676 1302 C678 1462 708 1578 828 1610
    H1414 C1536 1578 1564 1462 1566 1302 C1568 1150 1558 950 1538 846 Q1526 788 1472 788 Z`,o="M776 490 V372 Q776 296 852 296 H1414 Q1490 296 1490 372 V490 Z",a=x`
    <ellipse cx="1120" cy="1618" rx="560" ry="40" fill=${e("shadow")} />
    ${J6(848,t)} ${J6(1392,t)}

    <!-- top cover: three rounded lobes split by two shallow grooves -->
    <path d=${o} fill=${e("paintH")} />
    <path d=${o} fill=${e("paintV")} />
    <path d=${o} fill=${e("lobes")} />
    <path d="M938 316 Q946 306 954 316 V488 H938 Z" fill="#000" opacity="0.22" />
    <path d="M1284 316 Q1292 306 1300 316 V488 H1284 Z" fill="#000" opacity="0.22" />
    <path d="M956 318 V486 M1302 318 V486" stroke="#fff" stroke-opacity="0.18" stroke-width="4" />
    <path d="M820 308 Q846 298 900 300 M990 300 H1250 M1338 300 Q1390 298 1440 308" stroke="#fff" stroke-opacity="0.4" stroke-width="5" stroke-linecap="round" />

    <!-- flange where the top cover bolts to the case -->
    <rect x="742" y="470" width="756" height="36" rx="8" fill=${e("paintH")} />
    <path d="M748 474 H1492" stroke="#fff" stroke-opacity="0.25" stroke-width="3" />
    <path d="M748 504 H1492" stroke="#000" stroke-opacity="0.3" stroke-width="3" />
    ${Y2(975,462,12)} ${Y2(1278,462,12)}

    <!-- waist holding the index -->
    <path d="M772 506 H1478 V800 H772 Z" fill=${e("paintH")} />
    <path d="M772 506 H1478 V800 H772 Z" fill="#000" opacity="0.08" />
    <path d="M820 540 H886 V760 H820 Q808 650 820 540 Z" fill="#000" opacity="0.12" />
    <path d="M1314 540 H1380 Q1392 650 1380 760 H1314 Z" fill="#000" opacity="0.12" />

    <!-- case lip and front cover -->
    <path d=${i} fill="#3b4447" />
    <path d=${L} fill=${e("paintH")} />
    <path d=${L} fill=${e("paintV")} />
    <path d=${L} fill=${e("gloss")} />
    ${[[930,802],[1310,802],[722,1016],[1517,1016],[702,1380],[1532,1380],[936,1556],[1302,1556]].map(([M,n])=>Y2(M,n))}

    <!-- raised badge with the nameplate -->
    <rect x="815" y="885" width="312" height="338" rx="26" fill="#fff" opacity="0.06" />
    <rect x="815" y="885" width="312" height="338" rx="26" fill="none" stroke="#000" stroke-opacity="0.25" stroke-width="3" />
    <path d="M840 888 H1100" stroke="#fff" stroke-opacity="0.2" stroke-width="3" />
    <circle cx="848" cy="1128" r="5" fill="#1d2224" /><circle cx="1100" cy="1128" r="5" fill="#1d2224" />
    <g>
      <rect x="830" y="904" width="286" height="146" rx="10" fill="#c4cac9" />
      <path d="M840 904 H1106 Q1116 904 1116 914 V986 H830 V914 Q830 904 840 904 Z" fill="#203f8c" />
      <text x="846" y="944" font-family=${u1} font-weight="800" font-size="30" fill="#f2f5fa">AC-250</text>
      <text x="972" y="944" font-family=${u1} font-weight="800" font-size="25" fill="#f2f5fa">MAOP 5 PSI</text>
      <text x="972" y="964" font-family=${u1} font-weight="700" font-size="11" fill="#dfe6f2">250 C.F.H. @ 1/2" DIFF.</text>
      <text x="972" y="980" font-family=${u1} font-weight="700" font-size="11" fill="#dfe6f2">ANSI CLASS 250</text>
      <text x="846" y="976" font-family=${u1} font-weight="700" font-size="13" fill="#dfe6f2">American Meter</text>
      <circle cx="846" cy="1002" r="6" fill="#8d9493" /><circle cx="1100" cy="1002" r="6" fill="#8d9493" />
      <text x="973" y="1036" text-anchor="middle" font-family=${u1} font-weight="700" font-size="34" letter-spacing="3"
        fill="#aab1b0" stroke="#7f8786" stroke-width="0.8">${V.serial}</text>
    </g>

    <!-- index: chrome frame, dial face and clear cover -->
    ${V.ert?x`<g>
          <rect x="866" y="494" width="468" height="300" rx="26" fill="#40474c" />
          <rect x="866" y="494" width="468" height="300" rx="26" fill="none" stroke="#5f686e" stroke-width="3" />
          <rect x="1010" y="772" width="180" height="18" rx="3" fill="#eceeed" />
          <text x="1018" y="786" font-family=${u1} font-weight="800" font-size="13" fill="#1d2023">ERT</text>
          <g fill="#1d2023">${Array.from({length:26},(M,n)=>x`<rect x=${1052+n*5} y="775" width=${n%3?2:3} height="12" />`)}</g>
        </g>`:null}
    <rect x="885" y="510" width="430" height="262" rx="16" fill=${e("chrome")} />
    <rect x="885" y="510" width="430" height="262" rx="16" fill="none" stroke="#6e7472" stroke-width="2" />
    <rect x="905" y="530" width="395" height="222" rx="6" fill="#e3e8e7" />
    <text x="924" y="552" font-family=${u1} font-size="10" fill="#555b5a">8424</text>
    <text x="1288" y="552" text-anchor="end" font-family=${u1} font-size="10" fill="#555b5a">CU FT PER REV</text>
    ${e8.map((M,n)=>cH(n,M,C8,H,H8[n],r[n]))}
    ${X6(p2.half.x,p2.half.y,"hand-half","\xBD CU FT")}
    ${X6(p2.two.x,p2.two.y,"hand-two","2 CU FT")}
    <text x="1182" y="702" text-anchor="middle" font-family=${u1} font-size="27" fill="#3a3f42">CUBIC</text>
    <text x="1182" y="731" text-anchor="middle" font-family=${u1} font-size="27" fill="#3a3f42">FEET</text>
    ${Y2(927,690,8)} ${Y2(1285,690,8)}
    <rect x="905" y="530" width="395" height="222" rx="6" fill=${e("glass")} />
    <rect x="890" y="514" width="420" height="254" rx="14" fill="none" stroke="#ffffff" stroke-opacity="0.55" stroke-width="3" />

    <!-- tamper seals -->
    <circle cx="845" cy="695" r="23" fill="#b3261e" /><circle cx="838" cy="688" r="9" fill="#ff8a80" opacity="0.55" />
    <circle cx="1355" cy="576" r="23" fill="#b3261e" /><circle cx="1348" cy="569" r="9" fill="#ff8a80" opacity="0.55" />
    ${Y2(845,585,10)} ${Y2(1355,690,10)}
  `;return c`<svg viewBox=${V.trace?`0 0 ${Y6.w} ${Y6.h}`:`0 0 ${P3[0]} ${P3[1]}`}
    preserveAspectRatio="xMidYMid meet" role="img" aria-label="American Meter AC-250 gas meter">
    <defs>
      <linearGradient id=${C("paintH")} x1="0" x2="1">
        <stop offset="0" stop-color="#4c575b" />
        <stop offset="0.12" stop-color="#6c787c" />
        <stop offset="0.38" stop-color="#7d898d" />
        <stop offset="0.62" stop-color="#6f7b7f" />
        <stop offset="0.9" stop-color="#535e61" />
        <stop offset="1" stop-color="#40494c" />
      </linearGradient>
      <linearGradient id=${C("paintV")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity="0.14" />
        <stop offset="0.3" stop-color="#fff" stop-opacity="0" />
        <stop offset="1" stop-color="#000" stop-opacity="0.2" />
      </linearGradient>
      <linearGradient id=${C("gloss")} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity="0" />
        <stop offset="0.45" stop-color="#fff" stop-opacity="0" />
        <stop offset="0.55" stop-color="#fff" stop-opacity="0.08" />
        <stop offset="0.62" stop-color="#fff" stop-opacity="0" />
      </linearGradient>
      <linearGradient id=${C("lobes")} x1="776" x2="1490" gradientUnits="userSpaceOnUse">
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
      <linearGradient id=${C("chrome")} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="#f3f5f4" />
        <stop offset="0.4" stop-color="#a9afad" />
        <stop offset="0.6" stop-color="#e2e5e4" />
        <stop offset="1" stop-color="#8f9593" />
      </linearGradient>
      <linearGradient id=${C("glass")} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity="0.4" />
        <stop offset="0.35" stop-color="#fff" stop-opacity="0.05" />
        <stop offset="0.7" stop-color="#fff" stop-opacity="0" />
      </linearGradient>
      <linearGradient id=${C("pipe")} x1="0" x2="1">
        <stop offset="0" stop-color="#2d3135" />
        <stop offset="0.3" stop-color="#6b7177" />
        <stop offset="0.5" stop-color="#8a9096" />
        <stop offset="1" stop-color="#2a2e32" />
      </linearGradient>
      <linearGradient id=${C("nut")} x1="0" x2="1">
        <stop offset="0" stop-color="#6d747a" />
        <stop offset="0.5" stop-color="#c8cdd1" />
        <stop offset="1" stop-color="#5f666c" />
      </linearGradient>
      <radialGradient id=${C("shadow")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#000" stop-opacity=${V.dark?.6:.3} />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
    </defs>
    ${V.trace?a:x`<g transform=${`translate(${pH} ${AH}) scale(${v4})`}>${a}</g>`}
  </svg>`}function x4(V,t,C=1){for(let e=0;e<4;e++){let H=V.querySelector(`.hand-d${e}`);H&&(H.setAttribute("transform",`rotate(${t8(t,e).toFixed(2)} ${e8[e]} ${C8})`),H.setAttribute("opacity",C.toFixed(3)))}}function f4(V,t,C){V.querySelector(".hand-half")?.setAttribute("transform",`rotate(${t.toFixed(2)} ${p2.half.x} ${p2.half.y})`),V.querySelector(".hand-two")?.setAttribute("transform",`rotate(${C.toFixed(2)} ${p2.two.x} ${p2.two.y})`)}var uH=6e4,h5=280,X2=["national_grid_us"],g5=["vicare"],r8=()=>!1,vH=29.3071,L8=35.3147,h0=class extends U{constructor(){super(...arguments);this.primaryRole="usage_bill";this.viewBox=P3;this.defaultName="Gas Meter";this.roleSpecs={usage_bill:{domains:["sensor"],keys:["energy_usage"],platforms:X2},cost_bill:{domains:["sensor"],keys:["energy_cost"],platforms:X2},rate:{domains:["sensor"],keys:["cost_per_unit"],platforms:X2},avg_daily:{domains:["sensor"],keys:["last_bill_avg_daily_usage"],platforms:X2},smart:{domains:["binary_sensor"],keys:["has_smart_meter"],platforms:X2},bill_amount:{domains:["sensor"],keys:["current_bill_amount"],platforms:X2},next_read:{domains:["sensor"],keys:["next_reading_date"],platforms:X2},reading:{domains:["sensor"],filter:r8},flow:{domains:["sensor"],filter:r8},burner:{domains:["binary_sensor"],keys:["burner"],platforms:g5},modulation:{domains:["sensor"],keys:["burner_modulation"],platforms:g5},dhw_charging:{domains:["binary_sensor"],keys:["domestic_hot_water_charging"],platforms:g5},gas_total_today:{domains:["sensor"],keys:["gas_consumption_total_today"],platforms:g5},gas_heating_today:{domains:["sensor"],keys:["gas_summary_consumption_heating_currentday","gas_consumption_heating_today"],platforms:g5},gas_dhw_today:{domains:["sensor"],keys:["hotwater_gas_summary_consumption_heating_currentday","hotwater_gas_consumption_today"],platforms:g5}};this.statsKey="";this.statsAt=0;this.halfDeg=0;this.twoDeg=0;this.baseAt=0;this.replayDue=!1;this.replayedOnce=!1;this.replayLabel=""}static getConfigElement(){return document.createElement("ac250-gas-meter-card-editor")}static getStubConfig(C){return C?.entities&&(f5(C,"gas").length||i8(C).length)?{}:{demo:!0}}getCardSize(){return 8}demoFixture(){return k3("gas")}hasPower(){return!1}defaultDevice(C){return f5(C,"gas")[0]}extraCandidates(C){let e=[],H=this.deviceId?b3(C,this.deviceId):void 0;H&&e.push(...Z1(C,H));let r=this._config?.boiler??i8(C)[0];return r&&r!==this.deviceId&&e.push(...Z1(C,r)),e}isFound(){return!!(this.eid("usage_bill")||this.eid("reading")||this.eid("burner")||this.todayEntities().length||this.days)}extraWatched(){return this._config?.burners??[]}factor(){return this._config?.therm_factor??1.037}toTherms(C,e){let H=String(e??"").toLowerCase();return H.includes("kwh")?C/vH:H.includes("m\xB3")||H.includes("m3")?C*L8/100*this.factor():H.includes("ccf")?C*this.factor():H.includes("ft")?C/100*this.factor():C}todayEntities(){let C=this.ent("gas_total_today");return C?[C]:[this.ent("gas_heating_today"),this.ent("gas_dhw_today")].filter(e=>!!e)}boilerToday(){let C=this.todayEntities().filter(r=>Number.isFinite(parseFloat(r.state)));if(!C.length)return;let e=String(C[0].attributes.unit_of_measurement??"m\xB3"),H=C.reduce((r,L)=>r+parseFloat(L.state),0);return{therms:C.reduce((r,L)=>r+this.toTherms(parseFloat(L.state),L.attributes.unit_of_measurement),0),native:H,unit:e}}cubicFeet(){let C=this.ent("reading"),e=this._config?.reading_offset??0;if(C){let o=parseFloat(C.state);return Number.isFinite(o)?(this.toTherms(o,C.attributes.unit_of_measurement)/this.factor()+e)*100:void 0}let H=this.liveDays(),r=H.map(o=>({day:o.day,value:o.value/this.factor()})),L;if(this.ngTherms!==void 0){let o=H.filter(a=>this.ngLastDay&&a.day>this.ngLastDay&&a.source==="vicare").reduce((a,M)=>a+M.value,0);L=(this.ngTherms+o)/this.factor()}let i=p0(L,r,this._config?.meter_reading,this._config?.meter_reading_date,e);return i===void 0?void 0:i*100}burning(){let C=this.h;return C?(this._config?.burners??[]).map(e=>C.states[e]).filter(e=>{if(!e)return!1;let H=e.entity_id.split(".")[0];return H==="climate"?["heating","preheating"].includes(String(e.attributes.hvac_action)):H==="water_heater"?/heat/.test(String(e.attributes.current_operation??e.state)):e.state==="on"||e.state==="heating"}):[]}flow(){let C=this.ent("flow");if(C){let H=parseFloat(C.state);if(Number.isFinite(H)){let r=String(C.attributes.unit_of_measurement??"").toLowerCase();return{cfh:r.includes("m\xB3")||r.includes("m3")?H*L8:H,source:"sensor"}}}if(this.ent("burner")){let H=this.isTrue("burner"),r=this.num("modulation"),L=(this._config?.boiler_input??12e4)/(this.factor()*1e3);return{cfh:H?L*(r!==void 0?Math.max(r,8)/100:.6):0,source:"boiler",modulation:H?r:0}}if(this._config?.burners?.length)return{cfh:this.burning().length*(this._config.burner_cfh??60),source:"burner"};let e=this.lastCompleteDay()?.value??this.averageDay();return e?{cfh:e/this.factor()*100/24,source:"average"}:{cfh:0,source:"none"}}lastCompleteDay(){let C=new Date().toDateString();return(this.days??[]).filter(e=>(e.source==="ng"||e.source==="vicare")&&e.day.toDateString()!==C).at(-1)}standardMeter(){return this.st("smart")==="off"||!!this.bills&&!this.days?.some(C=>C.source==="ng")}averageDay(){let C=this.num("avg_daily");if(C!==void 0&&C>0)return this.toTherms(C,this.attr("avg_daily","unit_of_measurement"));let e=this.bills?.at(-1);return e&&e.days?e.value/e.days:void 0}money(C){if(C===void 0)return"\u2014";try{return new Intl.NumberFormat(this.h?.locale?.language,{style:"currency",currency:this.h?.config.currency??"USD"}).format(C)}catch{return`$${C.toFixed(2)}`}}willUpdate(C){super.willUpdate(C),this.maybeFetch()}async maybeFetch(){let C=this.h;if(!C)return;let e=this.deviceId?y3(C,this.deviceId):void 0,H=e?[Q2(e,"gas_hourly_usage"),Q2(e,"gas_billed_usage")]:[],r=this.todayEntities().map(a=>a.entity_id);if(!H.length&&!r.length)return;let L=l0(this._config?.meter_reading_date),i=Math.min(400,Math.max(this._config?.history_days??14,L?Z3(L)+2:0,3,this.st("smart")==="off"?70:0)),o=`${H.join()}|${r.join()}|${i}`;if(!(o===this.statsKey&&Date.now()-this.statsAt<900*1e3)){this.statsKey=o,this.statsAt=Date.now();try{let a=await y1(C,[...H,...r],c1(i),"day",["change","sum"]);if(o!==this.statsKey)return;let M=C.config.time_zone,n=H.length?a[H[0]]??[]:[],s=n.length?n:H.length?a[H[1]]??[]:[],d=n.length?"ng":"bill";if(!n.length&&H.length){let f=await y1(C,[H[1]],c1(399),"day",["change"]);if(o!==this.statsKey)return;let p=g3(f[H[1]]??[],M);this.bills=p.length?p:void 0}else this.bills=void 0;let l=u5([s],i,M),A=new Set(s.map(f=>d2(f.start,M).toDateString())),v=r.map(f=>{let p=C.states[f]?.attributes.unit_of_measurement;return u5([a[f]??[]],i,M).map(m=>({day:m.day,value:this.toTherms(m.value,p)}))}),h=new Set(r.flatMap(f=>(a[f]??[]).map(p=>d2(p.start,M).toDateString())));this.days=l.map((f,p)=>{let m=f.day.toDateString();return A.has(m)?{day:f.day,value:f.value,source:d}:h.has(m)?{day:f.day,value:v.reduce((y,w)=>y+w[p].value,0),source:"vicare"}:{day:f.day,value:0,source:"none"}}),this.ngTherms=d0(s);let u=s.at(-1);this.ngLastDay=u?d2(u.start,M):void 0,this.requestUpdate()}catch(a){console.debug("[animated-appliances] gas statistics unavailable",a)}}}liveDays(){let C=[...this.days??[]],e=this.boilerToday(),H=new Date().toDateString(),r=C.findIndex(L=>L.day.toDateString()===H);return e&&r>=0&&C[r].source!=="ng"&&(C[r]={...C[r],value:e.therms,source:"vicare"}),C}isOn(){let C=this.flow();return C.cfh>0&&C.source!=="average"}statusText(){let C=this.flow();if(C.source==="boiler")return C.cfh?`${this.isTrue("dhw_charging")?"Heating water":"Heating"} \xB7 burner ${C.modulation!==void 0?`${this.fmt(C.modulation)}%`:"on"}`:"Boiler idle";if(C.source==="burner"||C.source==="sensor")return C.cfh>0?`Gas flowing \xB7 ~${this.fmt(C.cfh)} ft\xB3/h`:"No burners running";let e=this.lastCompleteDay();return e?`${this.fmt(e.value,1)} thm on ${e.day.toLocaleDateString(void 0,{weekday:"long"})}`:this.standardMeter()?w3(this.st("next_read")):this.ent("usage_bill")?"Billing data from National Grid":"Waiting for data"}stats(){let C=[],e=this.num("rate"),H=this.boilerToday();if(H){let L=/kwh/i.test(H.unit)?"kWh":"m\xB3";C.push({key:"today",icon:J5,label:"Today",value:this.fmt(H.therms,2),unit:"thm",sub:`${this.fmt(H.native,1)} ${L}${e!==void 0?` \xB7 \u2248 ${this.money(H.therms*e)}`:""}`,entity:this.todayEntities()[0]?.entity_id})}else{let L=this.lastCompleteDay(),i=L?void 0:this.averageDay();L?C.push({key:"day",icon:J5,label:L.day.toLocaleDateString(void 0,{weekday:"short"}),value:this.fmt(L.value,1),unit:"thm",sub:e!==void 0?`\u2248 ${this.money(L.value*e)}`:void 0}):i!==void 0&&C.push({key:"day",icon:J5,label:"Average day",value:this.fmt(i,1),unit:"thm",sub:e!==void 0?`\u2248 ${this.money(i*e)} \xB7 last bill`:"Last bill",entity:this.eid("avg_daily")})}this.ent("usage_bill")&&C.push({key:"bill",icon:Y5,label:"Last bill",value:this.fmt(this.num("usage_bill")),unit:"thm",sub:this.ent("cost_bill")?this.money(this.num("cost_bill")):void 0,entity:this.eid("usage_bill")}),e!==void 0&&C.push({key:"rate",icon:X5,label:"Rate",value:this.money(e),unit:"/thm",entity:this.eid("rate")});let r=this.cubicFeet();return r!==void 0&&C.push({key:"reg",icon:w7,label:"Register",value:String(Math.floor(r/100)).padStart(4,"0"),unit:"CCF",sub:this._config?.meter_reading?"Calibrated to your meter":"Set your reading to match"}),C}view(){let C=this.deviceId?this.h?.devices?.[this.deviceId]?.serial_number:void 0;return{cubicFeet:this.cubicFeet(),ert:this._config?.ert??!1,serial:(C??"00000000").replace(/\s/g,"").slice(-8),dark:this.dark}}renderStage(){return V8(this.view(),this.uid)}renderOverlay(){let C=this.replay;return c`${this.renderHero()}
      <div class="replay-note ${C?"on":""}" aria-hidden="true">${this.replayLabel?`Dials replaying ${this.replayLabel}`:g}</div>`}renderHero(){let C=this.flow(),e=C.source!=="average"&&C.source!=="none",H=this.boilerToday();return C.source==="boiler"?c`<div class="hero right" style="top:24%;max-width:36%">
        ${C.cfh>0?c`<div class="big"><span class="flame"></span>${C.modulation!==void 0?c`${this.fmt(C.modulation)}<span class="u">%</span>`:"On"}</div>
              <div class="cap">${this.isTrue("dhw_charging")?"Burner \xB7 hot water":"Burner firing"}</div>
              <div class="cap2">≈ ${this.fmt(C.cfh)} ft³/h</div>`:H?c`<div class="big">${this.fmt(H.therms,2)}<span class="u">thm</span></div>
                <div class="cap">Today · burner idle</div>
                <div class="cap2">${this.fmt(H.native,1)} ${/kwh/i.test(H.unit)?"kWh":"m\xB3"} measured by the boiler</div>`:this.restingReadout("burner idle")}
      </div>`:c`<div class="hero right" style="top:26%;max-width:36%">
      ${e?c`<div class="big">${C.cfh>0?c`<span class="flame"></span>`:g}${this.fmt(C.cfh)}<span class="u">ft³/h</span></div>
            <div class="cap">${C.cfh>0?"Gas flowing":"Burners idle"}</div>
            ${this.burning().length?c`<div class="cap2">${this.burning().map(r=>r.attributes.friendly_name??r.entity_id).join(", ")}</div>`:g}`:this.restingReadout()}
    </div>`}restingReadout(C){let e=this.lastCompleteDay(),H=e?void 0:this.averageDay(),r=e?.value??H;if(r===void 0)return c`<div class="big">—</div><div class="cap">${C?`No data \xB7 ${C}`:"Waiting for data"}</div>`;let L=e?e.day.toLocaleDateString(void 0,{weekday:"long"}):"Average day",i=r/this.factor()*100/24;return c`<div class="big">${this.fmt(r,1)}<span class="u">thm</span></div>
      <div class="cap">${C?`${L} \xB7 ${C}`:L}</div>
      <div class="cap2">${e?"":"Last bill \xB7 "}≈ ${this.fmt(i)} ft³/h average</div>`}connectedCallback(){super.connectedCallback(),this.replayTimer=setInterval(()=>{this._visible&&this.animationsEnabled&&this.dialMode()==="replay"&&!this.replay&&(this.replayDue=!0,this.bump())},uH)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.replayTimer)}dialMode(){return this._config?.dial_animation==="live"?"live":"replay"}replayAmount(){let C=new Date().toDateString(),e=this.boilerToday()?.therms??this.liveDays().find(i=>i.day.toDateString()===C)?.value,H=i=>i/this.factor()*100;if(e!==void 0&&H(e)>=3)return{cf:H(e),label:"today"};let r=this.lastCompleteDay();if(r&&H(r.value)>=3)return{cf:H(r.value),label:r.day.toLocaleDateString(void 0,{weekday:"long"})};let L=r?void 0:this.averageDay();if(L!==void 0&&H(L)>=3)return{cf:H(L),label:"an average day"}}target(C){let e=this.cubicFeet();if(e===void 0)return;e!==this.base&&(this.base=e,this.baseAt=C);let H=this.flow(),r=H.source==="boiler"||H.source==="sensor"||H.source==="burner";return e+(r?H.cfh*Math.max(0,C-this.baseAt)/36e5:0)}advance(C,e){let H=this.target(C);if(H===void 0)return;if(this.shown===void 0){this.shown=H;return}let r=H-this.shown;Math.abs(r)>50?(this.shown=H,this.replay&&(this.replay.from+=r)):r>0&&(this.shown+=r*(1-Math.exp(-e*1.5)))}startReplay(C,e){let H=this.replayAmount();if(this.shown===void 0||!H)return;let r=Math.min(9e3,Math.max(4500,3500+H.cf/1e3*7e3));this.replay={t0:C,from:this.shown-H.cf,dur:r,fade:e},this.replayLabel=`${H.label}\u2019s ${this.fmt(H.cf/100,1)} CCF`.replace(/ /g,"\xA0"),this.bump()}dialFrame(C){let e=this.shown;if(e===void 0)return;let H=this.replay;if(!H)return{cf:e,alpha:1};let r=C-H.t0;if(H.fade){if(r<h5)return{cf:e,alpha:1-r/h5};if(r-=h5,r<h5)return{cf:H.from,alpha:r/h5};r-=h5}if(r>=H.dur)return this.replay=void 0,this.bump(),{cf:e,alpha:1};let L=.5-.5*Math.cos(Math.PI*r/H.dur);return{cf:H.from+(e-H.from)*L,alpha:1}}wantsAnimation(){return this.flow().cfh>0||this.replay||this.replayDue?!0:this.shown!==void 0&&this.base!==void 0&&this.base-this.shown>.05}onFrame(C,e){let H=this.flow().cfh/3600;this.halfDeg=(this.halfDeg+H/.5*360*C)%360,this.twoDeg=(this.twoDeg+H/2*360*C)%360,f4(this.renderRoot,this.halfDeg,this.twoDeg),this.advance(e,C),this.replayDue&&(this.replayDue=!1,this.startReplay(e,!0));let r=this.dialFrame(e);r&&x4(this.renderRoot,r.cf,r.alpha)}updated(C){let e=performance.now();this.advance(e,0),!this.replayedOnce&&this.shown!==void 0&&this._visible&&this.animationsEnabled&&this.dialMode()==="replay"&&(this.replayedOnce=!0,this.startReplay(e,!1)),super.updated(C),f4(this.renderRoot,this.halfDeg,this.twoDeg);let H=this.animationsEnabled?this.dialFrame(e):void 0;H&&x4(this.renderRoot,H.cf,H.alpha)}renderControls(){let C=this._config?.history_days??14;if(!C)return g;if(this.bills&&this.standardMeter())return h3(this.bills,"thm");let e=this.liveDays().slice(-C);if(!e.some(a=>a.source!=="none"))return g;let H=new Date().toDateString(),r=e.some(a=>a.source==="vicare"),L=e.some(a=>a.source==="ng"),i=e.map(a=>({label:a.day.toLocaleDateString(void 0,{weekday:"narrow"}),value:a.value,partial:a.source!=="ng",highlight:a.day.toDateString()===H,title:a.source==="none"?`${a.day.toLocaleDateString(void 0,{month:"short",day:"numeric"})}: not reported yet`:`${a.day.toLocaleDateString(void 0,{weekday:"short",month:"short",day:"numeric"})}: ${a.value.toFixed(2)} thm${a.source==="vicare"?" (boiler)":a.source==="bill"?" (the bill, spread over its days)":""}`}));return c`<div>
      <div class="section-title"><span>Last ${C} days</span><span class="aside">${L&&r?"therms \xB7 lighter = boiler":L?"therms \xB7 ~1 day behind":"therms \xB7 boiler"}</span></div>
      ${z2(i,"thm",2)}
    </div>`}};h0.styles=[j,L1,c5,D`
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
    `];function i8(V){let t=new Set;for(let C of Object.values(V.entities??{}))C.platform==="vicare"&&C.device_id&&(C.translation_key==="burner"||/gas_consumption/.test(C.translation_key??""))&&t.add(C.device_id);return[...t]}var o8={w:1920,h:1280},h4={x:85,y:75.5,w:1749.5},e1=[600,396],P1=300,A2=30,Z5=570,H2=26,S5=335.6,m2={x:33.6,y:29.1,w:532.8,h:300.3},g4=m2.y+m2.h/2,a8={55:1224.3,65:1444.3},J2="'Samsung Sharp Sans', 'SamsungOne', 'Helvetica Neue', Helvetica, Arial, sans-serif",xH=[[.22,.62,.55,.62,"a","b1"],[.62,.32,.5,.58,"b","b2"],[.82,.78,.42,.5,"c","b3"],[.42,.18,.36,.4,"d","b4"],[.6,.72,.3,.36,"e","b5"]];function M8(V){let{x:t,y:C,w:e,h:H}=m2;return xH.map(([r,L,i,o,a,M])=>x`<ellipse class=${`blob ${M}`} cx=${t+e*r} cy=${C+H*L} rx=${e*i} ry=${H*o}
      fill=${`url(#${V}-${a})`} style="mix-blend-mode:screen" />`)}function fH(V){let{x:t,y:C,w:e,h:H}=m2;return x`<g class="aurora">
    <rect x=${t} y=${C} width=${e} height=${H} fill="#06121f" />
    ${M8(V)}
    <path class="ribbon" d=${`M${t-20} ${C+H*.78} C${t+e*.25} ${C+H*.45} ${t+e*.55} ${C+H*1} ${t+e+20} ${C+H*.42}`}
      fill="none" stroke="#e8fbff" stroke-opacity="0.55" stroke-width="1.4" />
    <path class="ribbon r2" d=${`M${t-20} ${C+H*.66} C${t+e*.3} ${C+H*.35} ${t+e*.6} ${C+H*.92} ${t+e+20} ${C+H*.3}`}
      fill="none" stroke="#bff6ff" stroke-opacity="0.35" stroke-width="0.9" />
  </g>`}function hH(V,t){let C=r=>`url(#${t}-${r})`,e=V.on?V.dark?.62:.3:0,H=V.scene.kind==="app"?x`<rect width=${e1[0]} height=${e1[1]} fill=${C("wall")} />`:x`<g transform=${`translate(${P1} ${g4}) scale(1.14 1.24) translate(${-P1} ${-g4})`}>${M8(t)}</g>`;return x`<g mask=${C("fade-x")}><g mask=${C("fade-y")}>
    <g class="wall-glow" opacity=${e} style="transition: opacity 1.2s ease">${H}</g>
  </g></g>`}function gH(V,t){let{x:C,y:e,w:H,h:r}=m2;return x`<g>
    <rect x=${C} y=${e} width=${H} height=${r} fill=${`url(#${t}-appbg)`} />
    <rect x=${C} y=${e} width=${H} height=${r} fill=${`url(#${t}-vignette)`} />
    ${V.image?x`<image href=${V.image} x=${C+H/2-70} y=${e+r/2-52} width="140" height="80" preserveAspectRatio="xMidYMid meet" />`:x`<text x=${C+H/2} y=${e+r/2+4} text-anchor="middle" font-family=${J2} font-weight="800" font-size="40"
          letter-spacing="1" fill=${V.accent}>${V.title??""}</text>`}
    ${V.subtitle?x`<text x=${C+H/2} y=${e+r/2+34} text-anchor="middle" font-family=${J2} font-size="13" fill="#fff" fill-opacity="0.75">${V.subtitle}</text>`:null}
  </g>`}function ZH(V){if(V.kind!=="live"||!V.title)return null;let{x:t,y:C,h:e}=m2;return x`<g>
    <rect x=${t+24} y=${C+e-58} width=${Math.min(320,16+V.title.length*9.5)} height="38" rx="6" fill="#000" fill-opacity="0.55" />
    <text x=${t+38} y=${C+e-34} font-family=${J2} font-weight="700" font-size="15" fill="#fff">${V.title}</text>
    ${V.subtitle?x`<text x=${t+38} y=${C+e-22} font-family=${J2} font-size="9" fill="#fff" fill-opacity="0.75">${V.subtitle}</text>`:null}
  </g>`}function SH(V){if(!V.showVolume||V.volume===void 0)return null;let{x:t,y:C,w:e,h:H}=m2,r=Math.round(V.volume*100),L=150,i=t+e/2-110,o=C+H-46;return x`<g class="osd">
    <rect x=${i} y=${o} width="220" height="28" rx="14" fill="#16181c" fill-opacity="0.86" />
    <path d=${`M${i+14} ${o+11} h4 l5 -4 v14 l-5 -4 h-4 z`} fill="#fff" />
    ${V.muted?x`<path d=${`M${i+27} ${o+10} l7 8 m0 -8 l-7 8`} stroke="#fff" stroke-width="1.6" />`:x`<path d=${`M${i+27} ${o+10} q3 4 0 8`} fill="none" stroke="#fff" stroke-width="1.4" />`}
    <rect x=${i+42} y=${o+12.5} width=${L} height="3" rx="1.5" fill="#fff" fill-opacity="0.25" />
    <rect x=${i+42} y=${o+12.5} width=${L*r/100} height="3" rx="1.5" fill="#fff" />
    <text x=${i+204} y=${o+18} text-anchor="end" font-family=${J2} font-size="11" font-weight="700" fill="#fff">${V.muted?"0":r}</text>
  </g>`}function yH(V,t){let C=r=>`url(#${t}-${r})`,e="M-75.3 12 H75.3 V17 L81.1 33.2 Q81.6 34.8 80 34.8 H-80 Q-81.6 34.8 -81.1 33.2 L-75.3 17 Z",H="M-75.2 0 H75.2 V12.7 L48 15.6 H-48 L-75.2 12.7 Z";return x`<g transform=${`translate(${P1} ${S5}) scale(${V})`}>
    <ellipse cx="0" cy="39.2" rx="100" ry="4.4" fill=${C("shadow")} />
    <path d=${e} fill=${C("foot")} />
    <path d=${e} fill=${C("foot-sheen")} />
    <path d=${e} fill=${C("foot-shade")} />
    <path d="M-81.6 35.1 H81.6 C81.6 37.6 79.8 38.7 76 38.7 H-76 C-79.8 38.7 -81.6 37.6 -81.6 35.1 Z" fill=${C("lip")} />
    <path d="M-80.4 35.1 H80.4" stroke="#97969a" stroke-width="0.55" />
    <path d=${H} fill=${C("ribs")} />
    <path d=${H} fill=${C("neck-shade")} />
    <path d="M-75.2 12.7 L-48 15.6 H48 L75.2 12.7" fill="none" stroke="#000" stroke-opacity="0.55" stroke-width="0.6" />
    <!-- sensor housing just under the bottom edge -->
    <rect x="-19.8" y="-0.3" width="39.6" height="1.5" rx="0.7" fill="#0a0a0c" />
    <rect x="-6.5" y="0.15" width="13" height="0.6" rx="0.3" fill="#5a5c61" opacity="0.75" />
  </g>`}function bH(V,t){let C=4.06*V,e=H2-4.85*V;return x`<g>
    <rect x=${P1-2.98*V} y=${e} width=${5.96*V} height=${H2-e+.4} fill="#121315" />
    <circle cx=${P1} cy=${e} r=${C} fill=${`url(#${t}-cam)`} stroke="#3b3d42" stroke-width=${.22*V} />
    <circle cx=${P1} cy=${e-.2*V} r=${2.45*V} fill="#17181b" stroke="#4a4d53" stroke-width=${.3*V} />
    <circle cx=${P1} cy=${e-.2*V} r=${1.5*V} fill="#0b0b0d" />
    <circle cx=${P1} cy=${e-.2*V} r=${.95*V} fill=${`url(#${t}-lens)`} />
    <circle cx=${P1-.32*V} cy=${e-.55*V} r=${.26*V} fill="#fff" fill-opacity="0.55" />
    <circle cx=${P1} cy=${e+3.05*V} r=${.34*V} fill="#2a2c30" />
  </g>`}function wH(V,t){let C=11.3*V,e=Z5-41.9*V-C;return x`<g>
    <rect x=${e} y=${S5-.8} width=${C} height=${.8+1.25*V} rx=${.75*V} fill=${`url(#${t}-badge)`} />
    <text x=${e+C/2} y=${S5+.85*V} text-anchor="middle" font-family=${J2} font-weight="800" font-size=${1.05*V}
      letter-spacing=${.08*V} fill="#17181b">SAMSUNG</text>
  </g>`}function n8(V,t){let C=s=>`${t}-${s}`,e=s=>`url(#${C(s)})`,H=V.scene,{x:r,y:L,w:i,h:o}=m2,a=a8[55]/a8[V.size],M=(Z5-A2)/h4.w,n=V.trace?`${A2-h4.x*M} ${H2-h4.y*M} ${o8.w*M} ${o8.h*M}`:`0 0 ${e1[0]} ${e1[1]}`;return c`<svg viewBox=${n} preserveAspectRatio="xMidYMid meet" role="img"
    class=${V.on?"tv-on":"tv-off"} aria-label="Samsung S95B OLED TV">
    <defs>
      <radialGradient id=${C("a")}><stop offset="0" stop-color="#ff2d9b" stop-opacity="0.95" /><stop offset="1" stop-color="#ff2d9b" stop-opacity="0" /></radialGradient>
      <radialGradient id=${C("b")}><stop offset="0" stop-color="#00e5ff" stop-opacity="0.95" /><stop offset="1" stop-color="#00e5ff" stop-opacity="0" /></radialGradient>
      <radialGradient id=${C("c")}><stop offset="0" stop-color="#9dff2f" stop-opacity="0.85" /><stop offset="1" stop-color="#9dff2f" stop-opacity="0" /></radialGradient>
      <radialGradient id=${C("d")}><stop offset="0" stop-color="#3b5bff" stop-opacity="0.9" /><stop offset="1" stop-color="#3b5bff" stop-opacity="0" /></radialGradient>
      <radialGradient id=${C("e")}><stop offset="0" stop-color="#ffcf3a" stop-opacity="0.7" /><stop offset="1" stop-color="#ffcf3a" stop-opacity="0" /></radialGradient>
      <linearGradient id=${C("appbg")} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color=${H.bg[0]} /><stop offset="1" stop-color=${H.bg[1]} />
      </linearGradient>
      <radialGradient id=${C("vignette")} cx="0.5" cy="0.5" r="0.75">
        <stop offset="0.55" stop-color="#000" stop-opacity="0" /><stop offset="1" stop-color="#000" stop-opacity="0.55" />
      </radialGradient>
      <linearGradient id=${C("glass")} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity="0.11" />
        <stop offset="0.32" stop-color="#fff" stop-opacity="0.03" />
        <stop offset="0.33" stop-color="#fff" stop-opacity="0" />
        <stop offset="1" stop-color="#fff" stop-opacity="0" />
      </linearGradient>
      <linearGradient id=${C("offscreen")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#16181c" /><stop offset="1" stop-color="#050607" />
      </linearGradient>
      <linearGradient id=${C("edge")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#a3a7ac" /><stop offset="0.5" stop-color="#74787d" /><stop offset="1" stop-color="#8f9398" />
      </linearGradient>
      <!-- stand: dark ribbed neck, satin graphite foot -->
      <pattern id=${C("ribs")} width="8" height="16" patternUnits="userSpaceOnUse">
        <rect width="8" height="16" fill="#141417" />
        <rect x="0" width="0.55" height="16" fill="#2c2c30" />
        <rect x="1.55" width="0.4" height="16" fill="#232326" />
        <rect x="3.3" width="0.65" height="16" fill="#2f2f33" />
        <rect x="4.95" width="0.35" height="16" fill="#202023" />
        <rect x="6.35" width="0.5" height="16" fill="#29292d" />
      </pattern>
      <linearGradient id=${C("neck-shade")} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity="0.06" />
        <stop offset="0.45" stop-color="#000" stop-opacity="0.32" />
        <stop offset="1" stop-color="#000" stop-opacity="0.05" />
      </linearGradient>
      <linearGradient id=${C("foot")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#151417" /><stop offset="0.35" stop-color="#2e2d31" /><stop offset="1" stop-color="#666569" />
      </linearGradient>
      <linearGradient id=${C("foot-sheen")} x1="0" x2="1">
        <stop offset="0" stop-color="#fff" stop-opacity="0.13" />
        <stop offset="0.25" stop-color="#fff" stop-opacity="0" />
        <stop offset="0.75" stop-color="#fff" stop-opacity="0" />
        <stop offset="1" stop-color="#fff" stop-opacity="0.1" />
      </linearGradient>
      <!-- the TV's shadow on the plate, under the neck -->
      <radialGradient id=${C("foot-shade")} cx="0.5" cy="0" r="0.62">
        <stop offset="0" stop-color="#000" stop-opacity="0.3" /><stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
      <linearGradient id=${C("lip")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#47464a" /><stop offset="0.35" stop-color="#323135" /><stop offset="1" stop-color="#121214" />
      </linearGradient>
      <linearGradient id=${C("badge")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#b9bcc0" /><stop offset="1" stop-color="#7d8085" />
      </linearGradient>
      <radialGradient id=${C("cam")} cx="0.45" cy="0.4" r="0.6">
        <stop offset="0" stop-color="#26272b" /><stop offset="0.8" stop-color="#0e0f11" /><stop offset="1" stop-color="#1d1e21" />
      </radialGradient>
      <radialGradient id=${C("lens")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#2a1420" /><stop offset="0.55" stop-color="#151218" /><stop offset="0.82" stop-color="#6e6447" /><stop offset="1" stop-color="#2b2a26" />
      </radialGradient>
      <!-- a still app screen lights the wall evenly in its colours (the masks fade it out) -->
      <radialGradient id=${C("wall")} cx="0.5" cy="0.45" r="0.62">
        <stop offset="0.6" stop-color=${H.glow[0]} stop-opacity="0.75" />
        <stop offset="1" stop-color=${H.glow[1]} stop-opacity="0.55" />
      </radialGradient>
      <radialGradient id=${C("shadow")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#000" stop-opacity=${V.dark?.7:.35} /><stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
      <!-- the wall glow fades out before the edge of the drawing -->
      <linearGradient id=${C("fx")} x1="0" x2=${e1[0]} gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#000" /><stop offset=${A2/e1[0]} stop-color="#fff" />
        <stop offset=${Z5/e1[0]} stop-color="#fff" /><stop offset="1" stop-color="#000" />
      </linearGradient>
      <linearGradient id=${C("fy")} x1="0" x2="0" y1="0" y2=${e1[1]} gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#000" /><stop offset=${H2/e1[1]} stop-color="#fff" />
        <stop offset=${S5/e1[1]} stop-color="#fff" /><stop offset="1" stop-color="#000" />
      </linearGradient>
      <mask id=${C("fade-x")} maskUnits="userSpaceOnUse" x="0" y="0" width=${e1[0]} height=${e1[1]}>
        <rect width=${e1[0]} height=${e1[1]} fill=${e("fx")} />
      </mask>
      <mask id=${C("fade-y")} maskUnits="userSpaceOnUse" x="0" y="0" width=${e1[0]} height=${e1[1]}>
        <rect width=${e1[0]} height=${e1[1]} fill=${e("fy")} />
      </mask>
      <clipPath id=${C("screen")}><rect x=${r} y=${L} width=${i} height=${o} /></clipPath>
    </defs>

    ${V.trace?null:hH(V,t)}
    ${yH(a,t)}

    <!-- panel: black bezel inside a thin silver edge, with a deeper bottom strip -->
    <rect x=${A2} y=${H2} width=${Z5-A2} height=${S5-H2} rx="1.4" fill="#0b0b0d" />
    <path d=${`M${r} ${L+o+1.7} H${r+i}`} stroke="#1f1f22" stroke-width="0.45" />
    <rect x=${A2+.45} y=${H2+.45} width=${Z5-A2-.9} height=${S5-H2-.9} rx="1.1" fill="none" stroke=${e("edge")}
      stroke-width="0.9" opacity=${V.dark?.75:1} />
    <path d=${`M${A2+3} ${H2+.4} H${Z5-3}`} stroke="#fff" stroke-opacity=${V.dark?.18:.45} stroke-width="0.5" />
    ${wH(a,t)}
    ${V.camera?bH(a,t):null}

    <g clip-path=${e("screen")}>
      <rect x=${r} y=${L} width=${i} height=${o} fill=${e("offscreen")} />
      <g class=${`content ${V.on?"is-on":"is-off"} ${V.booting?"booting":""}`}>
        ${H.kind==="app"?gH(H,t):fH(t)}
        ${ZH(H)}
        ${V.banner?x`<g class="banner">
              <rect x=${r+22} y=${L+20} width=${Math.max(90,24+V.banner.length*8)} height="30" rx="15" fill="#16181c" fill-opacity="0.82" />
              <text x=${r+37} y=${L+39.5} font-family=${J2} font-weight="700" font-size="13" fill="#fff">${V.banner}</text>
            </g>`:null}
        ${SH(V)}
      </g>
      <!-- glossy anti-glare film catching the room light -->
      <rect x=${r} y=${L} width=${i} height=${o} fill=${e("glass")} opacity=${V.on?.35:1} />
    </g>
  </svg>`}var s8=`
  .content { transition: opacity .45s ease; transform-origin: ${P1}px ${g4}px; }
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
`;var d8=[{name:"Netflix",ids:["11101200001","3201907018807","RN1MCdNq8t.Netflix","org.tizen.netflix-app"],bg:["#0a0a0a","#1c0507"],accent:"#e50914",glow:["#b0060f","#40080b"]},{name:"YouTube",ids:["111299001912","9Ur5IzDKqV.TizenYouTube"],bg:["#0f0f0f","#1b1b1b"],accent:"#ff3d3d",glow:["#c4161c","#3a0f10"]},{name:"Prime Video",ids:["3201512006785","3201910019365","org.tizen.ignition","evKhCgZelL.AmazonIgnitionLauncher2"],bg:["#0f171e","#13324a"],accent:"#1aa9e8",glow:["#1679b0","#0c2738"]},{name:"Disney+",ids:["3201901017640","3202009021709","3202204027038","MCmYXNxgcu.DisneyPlus"],bg:["#0a1440","#1d3e8f"],accent:"#ffffff",glow:["#2a55c9","#0d1b52"]},{name:"Paramount+",ids:["3201710014981","3202110025305","rJyOSqC6Up.PPlusIntl"],bg:["#0047d6","#00185a"],accent:"#ffffff",glow:["#0b5cff","#001b63"]},{name:"Spotify",ids:["3201606009684","rJeHak5zRg.Spotify"],bg:["#121212","#0d2b18"],accent:"#1ed760",glow:["#139c45","#0b2a16"]},{name:"Plex",ids:["3201512006963","kIciSQlYEM.plex"],bg:["#1f1f1f","#2b2210"],accent:"#e5a00d",glow:["#b67b06","#2e2208"]},{name:"Apple TV",ids:["3201807016597"],bg:["#000000","#1a1a1a"],accent:"#f5f5f7",glow:["#8f9399","#1d1e20"]},{name:"Max",ids:["3202301029760","3201601007230","gDhibXvFya.HBOGO"],bg:["#00169e","#000000"],accent:"#ffffff",glow:["#1b3dff","#020a3d"]},{name:"Hulu",ids:["3201601007625"],bg:["#0b0c0f","#0c2a1b"],accent:"#1ce783",glow:["#13a35d","#0a2617"]},{name:"YouTube TV",ids:["3201707014489"],bg:["#0f0f0f","#1d1d1d"],accent:"#ff3d3d",glow:["#c4161c","#3a0f10"]},{name:"Peacock",ids:["3202006020991"],bg:["#000000","#151515"],accent:"#ffffff",glow:["#5b4bff","#1a1a1a"]},{name:"Tubi",ids:["3201504001965"],bg:["#1c0a3d","#3c0d6e"],accent:"#fff23c",glow:["#6d1bd1","#22083f"]},{name:"Pluto TV",ids:["3201808016802"],bg:["#000000","#1f1f1f"],accent:"#fff200",glow:["#5a5a5a","#141414"]},{name:"Twitch",ids:["3202203026841"],bg:["#18081f","#3a1a6b"],accent:"#a970ff",glow:["#6d35d6","#1f0d36"]},{name:"Apple Music",ids:["3201908019041"],bg:["#1a0b10","#4a0f20"],accent:"#ff4e6b",glow:["#c4223e","#2e0a13"]},{name:"Xbox",ids:["3202203026799"],bg:["#0b0b0b","#0f3d10"],accent:"#7fd53b",glow:["#2e8b1e","#0c240c"]},{name:"DAZN",ids:["3201806016390","yu1NM3vHsU.DAZN"],bg:["#0c0c0c","#1f1f1f"],accent:"#f8fc00",glow:["#6b6d00","#161600"]},{name:"Internet",ids:["org.tizen.browser","3201907018784","3202010022079"],bg:["#16202e","#0f1520"],accent:"#5aa9ff",glow:["#2f6db6","#0e1724"]},{name:"TuneIn",ids:["121299000101","tisT7SVUug.tunein"],bg:["#0f2b33","#0a161a"],accent:"#14d8cc",glow:["#0f9b92","#082221"]},{name:"Deezer",ids:["3201608010191","cexr1qp97S.Deezer"],bg:["#120f1f","#2a1b46"],accent:"#a238ff",glow:["#6d25c9","#1b1030"]},{name:"Facebook Watch",ids:["11091000000","4ovn894vo9.Facebook"],bg:["#0b1a36","#16305f"],accent:"#4f8cff",glow:["#2a5bd1","#0c1a38"]}],l8=new Map,c2=new Map;for(let V of d8){for(let t of V.ids)l8.set(t.toLowerCase(),V);c2.set(V.name.toLowerCase(),V)}c2.set("hbo max",c2.get("max"));c2.set("amazon prime video",c2.get("prime video"));c2.set("disney plus",c2.get("disney+"));function f1(V){if(!V)return;let t=String(V).toLowerCase().trim();return l8.get(t)??c2.get(t)??d8.find(C=>t.includes(C.name.toLowerCase())||C.ids.some(e=>t.includes(e.toLowerCase())))}function R3(V){if(!V)return;let t=/^hdmi\s*(\d)$/i.exec(V.replace(/[_-]/g,""));return t?`HDMI ${t[1]}`:/^(digital_?tv|dtv|tv|live ?tv)$/i.test(V)?"Live TV":/^usb$/i.test(V)?"USB":V}function p8(){let V="media_player.bedroom_tv",t=["TV","HDMI 1","HDMI 2","Netflix","YouTube","Prime Video","Disney+","Plex","Spotify"];return{platform:"samsungtv_smart",device:W("demo_s95b","Samsung Electronics","QN55S95BAFXZA ([TV] Samsung S95BA 55 TV)","Bedroom TV",{sw_version:"Tizen",identifiers:[["samsungtv_smart","demo-uuid"]]}),entities:[{entity_id:V,state:"on",attributes:{friendly_name:"Bedroom TV",device_class:"tv",supported_features:221117,source_list:t,source:"Netflix",app_id:"3201907018807",media_title:"Netflix",media_content_type:"app",volume_level:.18,is_volume_muted:!1,sound_mode:"Standard",sound_mode_list:["Standard","Optimized","Amplify","Adaptive Sound"],picture_mode:"Movie",picture_mode_list:["Dynamic","Standard","Movie","FILMMAKER MODE"]}},{entity_id:"remote.bedroom_tv",state:"unknown",attributes:{friendly_name:"Bedroom TV"}}],service(C,e,H,r){let L=C.get(V);if(!L)return!0;if(e==="media_player")if(H==="turn_on")C.set(V,"on");else if(H==="turn_off")C.set(V,"off");else if(H==="select_source"||H==="play_media"&&r.media_content_type==="app"){let i=String(r.source??f1(r.media_content_id)?.name??r.media_content_id),o=f1(i);C.set(V,"on",{source:i,app_id:o?o.ids[0]:"TV/HDMI",media_title:o?o.name:i,media_content_type:o?"app":"video"})}else H==="volume_set"?C.set(V,void 0,{volume_level:Number(r.volume_level),is_volume_muted:!1}):H==="volume_up"?C.set(V,void 0,{volume_level:Math.min(1,Number(L.attributes.volume_level??0)+.01)}):H==="volume_down"?C.set(V,void 0,{volume_level:Math.max(0,Number(L.attributes.volume_level??0)-.01)}):H==="volume_mute"?C.set(V,void 0,{is_volume_muted:!!r.is_volume_muted}):H==="media_play_pause"?C.set(V,L.state==="playing"?"paused":"playing"):H==="select_sound_mode"&&C.set(V,void 0,{sound_mode:r.sound_mode});return e==="samsungtv_smart"&&H==="select_picture_mode"&&C.set(V,void 0,{picture_mode:r.picture_mode}),!0}}}var A8=["samsungtv","samsungtv_smart","smartthings"],n1={PAUSE:1,VOLUME_SET:4,VOLUME_MUTE:8,PREVIOUS:16,NEXT:32,TURN_ON:128,VOLUME_STEP:1024,SELECT_SOURCE:2048,PLAY:16384,SELECT_SOUND_MODE:65536},$H=[{name:"Netflix",id:"3201907018807"},{name:"YouTube",id:"111299001912"},{name:"Prime Video",id:"3201910019365"},{name:"Disney+",id:"3201901017640"},{name:"Max",id:"3202301029760"},{name:"Hulu",id:"3201601007625"},{name:"Apple TV",id:"3201807016597"},{name:"Plex",id:"3201512006963"},{name:"Spotify",id:"3201606009684"}],Z4={kind:"art",bg:["#06121f","#06121f"],accent:"#fff",glow:["#2fd4ff","#ff3d9e"]};function S4(V){return String(V?.model_id||V?.model||"").split(" (")[0].trim().toUpperCase()}var g0=class extends U{constructor(){super(...arguments);this.primaryRole="media";this.viewBox=e1;this.defaultName="Samsung S95B";this.roleSpecs={media:{domains:["media_player"],keys:["media_player"],anyOfDomain:!0,filter:C=>!this.deviceId||C.reg?.device_id===this.deviceId},remote:{domains:["remote"],anyOfDomain:!0,nearby:!0},picture_mode:{domains:["select"],keys:["picture_mode"],patterns:[/picture_mode$/]},channel:{domains:["sensor"],keys:["tv_channel"]},channel_name:{domains:["sensor"],keys:["tv_channel_name"]},st_media:{domains:["media_player"],platforms:["smartthings"],anyOfDomain:!0},power_sensor:{domains:["sensor"],deviceClasses:["power"],platforms:["smartthings"]}};this.showRemote=!1}static getConfigElement(){return document.createElement("samsung-s95b-card-editor")}static getStubConfig(C){return m1(C,A8,e=>/s95b/.test(e.model)||/s95b/.test(e.modelId)||/s95b/.test(e.name))}getCardSize(){return 9}cardTitle(){let C=super.cardTitle();return this._config?.name?C:C.replace(/\s*\((?:[A-Z]{2}\d{2}[A-Z0-9]+)\)\s*$/,"")||C}demoFixture(){return p8()}extraCandidates(C){if(!this.deviceId)return[];let e=C.devices?.[this.deviceId],H=S4(e),r=new Set((e?.connections??[]).filter(i=>i[0]==="mac").map(i=>i[1].toLowerCase())),L=new Set;for(let i of Object.values(C.entities??{})){if(!i.device_id||i.device_id===this.deviceId||!i.platform||!A8.includes(i.platform))continue;let o=C.devices?.[i.device_id],a=(o?.connections??[]).filter(M=>M[0]==="mac").map(M=>M[1].toLowerCase());(H&&S4(o)===H||a.some(M=>r.has(M)))&&L.add(i.device_id)}return[...L].flatMap(i=>Z1(C,i))}media(){return this.ent("media")}features(){return Number(this.media()?.attributes.supported_features??0)}on(){return this.pending("power",this.isOn())}isOn(){let C=this.st("media");return!!C&&!["off","unavailable","unknown","standby"].includes(C)}platform(){let C=this.eid("media");return C?this.h?.entities?.[C]?.platform:void 0}source(){return this.pending("source",this.attr("media","source")??this.ent("st_media")?.attributes.source)}volume(){let C=this.pending("vol",this.num("media","volume_level")??this.ent("st_media")?.attributes.volume_level);return C==null?void 0:Number(C)}muted(){return!!this.pending("mute",this.attr("media","is_volume_muted"))}scene(){let C=this.media()?.attributes??{},e=this.st("channel"),H=this.st("channel_name"),r=f1(C.app_id&&C.app_id!=="TV/HDMI"?C.app_id:void 0)??f1(C.app_name)??f1(this.source())??f1(this.pending("launched",void 0));if(!r&&H&&!e&&(r=f1(H)),r){let L=C.media_title&&C.media_title!==r.name?C.media_title:void 0,i=C.entity_picture;return{kind:"app",title:r.name,subtitle:L,bg:r.bg,accent:r.accent,image:i,glow:r.glow}}return e&&e!=="unknown"?{...Z4,kind:"live",title:`${e}${H&&H!=="unknown"?` \xB7 ${H}`:""}`,subtitle:C.media_title}:C.media_content_type==="channel"&&C.media_title?{...Z4,kind:"live",title:C.media_title}:Z4}willUpdate(C){super.willUpdate(C);let e=this.isOn();this.lastOn===!1&&e&&this.setPending("boot",!0,1200),this.lastOn=e;let H=this.attr("media","source");e&&H&&H!==this.lastSource&&(this.lastSource!==void 0&&this.setPending("banner",!0,3500),this.lastSource=H);let r=`${this.attr("media","volume_level")}|${this.attr("media","is_volume_muted")}`;this.lastVol!==void 0&&r!==this.lastVol&&e&&this.setPending("osd",!0,2500),this.lastVol=r}statusText(){let C=this.media();if(!C||C.state==="unavailable")return"Unavailable";if(!this.on())return"Off";let e=this.scene(),H=e.kind==="app"||e.kind==="live"?e.title:R3(this.source())??"On",r=C.state==="playing"?"Playing":C.state==="paused"?"Paused":void 0;return[H,r].filter(Boolean).join(" \xB7 ")}alerts(){return this.on()||this.canTurnOn()?[]:[{icon:E1,tone:"info",text:'To power the TV on, add the Wake on LAN integration (the card then wakes the TV itself) or a "samsungtv.turn_on" automation. On the TV, enable Settings \u203A General \u203A Network \u203A Expert Settings \u203A Power On with Mobile.'}]}stats(){let C=this.num("power_sensor");return C!==void 0&&C>0?[{key:"p",label:"Power",value:this.fmt(C),unit:"W",entity:this.eid("power_sensor")}]:[]}view(){let C=this.on(),e=this.source(),H=this.pending("banner",!1),r=S4(this.deviceId?this.h?.devices?.[this.deviceId]:void 0),L=this._config?.model??(/s95bd/i.test(r)?"S95BD":"S95BA"),o=Number(this._config?.size??/^[A-Z]{2}(55|65)S95B/.exec(r)?.[1])===55?55:65;return{on:C,booting:!!this.pending("boot",!1),scene:this.scene(),volume:this.volume(),muted:this.muted(),showVolume:!!this.pending("osd",!1),banner:H?R3(e):void 0,camera:this._config?.show_camera??L==="S95BD",size:o,dark:this.dark}}renderStage(){return n8(this.view(),this.uid)}canTurnOn(){return(this.features()&n1.TURN_ON)===n1.TURN_ON||!!this.wolMac()}wolMac(){return this._config?.mac?this._config.mac:this.h?.services?.wake_on_lan?(this.deviceId?this.h?.devices?.[this.deviceId]:void 0)?.connections?.find(e=>e[0]==="mac")?.[1]:void 0}togglePower(){let C=this.eid("media");if(C){if(this.on()){this.setPending("power",!1,2e4),this.call("media_player","turn_off",{entity_id:C});return}if(this.setPending("power",!0,2e4),(this.features()&n1.TURN_ON)===n1.TURN_ON)this.call("media_player","turn_on",{entity_id:C});else{let e=this.wolMac();e?this.call("wake_on_lan","send_magic_packet",{mac:e}):this.clearPending("power")}}}send(C){let e=this.eid("remote"),H=this.eid("media");e?this.call("remote","send_command",{entity_id:e,command:C}):H&&this.platform()==="samsungtv_smart"&&this.call("media_player","play_media",{entity_id:H,media_content_type:"send_key",media_content_id:C})}canSendKeys(){return!!this.eid("remote")||this.platform()==="samsungtv_smart"}selectSource(C){let e=this.eid("media");e&&(this.setPending("source",C,15e3),this.setPending("banner",!0,3500),this.call("media_player","select_source",{entity_id:e,source:C}))}apps(){if(this._config?.apps)return this._config.apps;if(this.platform()!=="samsungtv")return[];let C=this.attr("media","source_list")??[];return $H.filter(e=>!C.some(H=>f1(H)?.name===e.name))}launchApp(C){let e=this.eid("media");e&&(this.setPending("source",C.name,15e3),this.setPending("launched",C.name,12e3),this.call("media_player","play_media",{entity_id:e,media_content_type:"app",media_content_id:C.id}))}setVolume(C){let e=this.eid("media");e&&(this.setPending("vol",C/100),this.setPending("osd",!0,2500),this.call("media_player","volume_set",{entity_id:e,volume_level:C/100}))}stepVolume(C){let e=this.eid("media");e&&(this.setPending("osd",!0,2500),this.call("media_player",C?"volume_up":"volume_down",{entity_id:e}))}toggleMute(){let C=this.eid("media");if(!C)return;let e=!this.muted();this.setPending("mute",e),this.setPending("osd",!0,2500),this.call("media_player","volume_mute",{entity_id:C,is_volume_muted:e})}transportPlayer(){let C=this.eid("media"),e=this.features();if(C&&(e&(n1.PAUSE|n1.PLAY))!==0)return{id:C,f:e};let H=this.ent("st_media"),r=Number(H?.attributes.supported_features??0);if(H&&(r&(n1.PAUSE|n1.PLAY))!==0)return{id:H.entity_id,f:r}}transport(C){let e=this.transportPlayer();if(e)this.call("media_player",C,{entity_id:e.id});else if(C==="media_play_pause"&&this.canSendKeys()){let H=!!this.pending("keyPaused",!1);this.send(H?"KEY_PLAY":"KEY_PAUSE"),this.setPending("keyPaused",!H,1800*1e3)}}setPictureMode(C){let e=this.eid("picture_mode"),H=this.eid("media");e?this.call("select","select_option",{entity_id:e,option:C}):H&&this.platform()==="samsungtv_smart"&&this.call("samsungtv_smart","select_picture_mode",{entity_id:H,picture_mode:C})}setSoundMode(C){let e=(this.attr("media","sound_mode_list")?this.eid("media"):this.eid("st_media"))??this.eid("media");e&&this.call("media_player","select_sound_mode",{entity_id:e,sound_mode:C})}renderControls(){let C=this.on(),e=this.media()?.attributes??{},H=this.features(),r=e.source_list??this.ent("st_media")?.attributes.source_list??[],L=this.source(),i=this.apps(),o=this.volume(),a=this.ent("picture_mode")?.attributes.options??e.picture_mode_list??[],M=this.st("picture_mode")??e.picture_mode,n=e.sound_mode_list??this.ent("st_media")?.attributes.sound_mode_list??[],s=e.sound_mode??this.ent("st_media")?.attributes.sound_mode,d=this.transportPlayer(),l=d?.f??0,A=!!d||this.canSendKeys(),v=d?this.h?.states[d.id]?.state:void 0,h=v==="playing"?R7:v==="paused"?B7:F7,u=v==="playing"?"Pause":v==="paused"?"Play":"Play / pause",f=p=>{let m=this.media();return m&&this.h?.formatEntityAttributeValue?.(m,"source",p)||R3(p)||p};return c`
      ${r.length||i.length?c`<div class="sources" role="listbox" aria-label="Inputs and apps">
            ${r.map(p=>{let m=f1(p),y=C&&L===p;return c`<button class="chip ${y?"on":""}" role="option" aria-selected=${y} @click=${()=>this.selectSource(p)}>
                ${m?c`<span class="app-dot" style="background:${m.accent==="#ffffff"?m.bg[1]:m.accent}"></span>`:R(/hdmi/i.test(p)?K7:/tv/i.test(p)?U7:V3)}
                ${f(p)}
              </button>`})}
            ${i.map(p=>{let m=f1(p.id)??f1(p.name);return c`<button class="chip ${C&&L===p.name?"on":""}" @click=${()=>this.launchApp(p)}>
                ${m?c`<span class="app-dot" style="background:${m.accent==="#ffffff"?m.bg[1]:m.accent}"></span>`:R(V3)}
                ${p.name}
              </button>`})}
          </div>`:g}
      ${(H&n1.VOLUME_SET)===n1.VOLUME_SET&&o!==void 0?c`<div class="vol">
            <button class="round ${this.muted()?"on":""}" title="Mute" @click=${()=>this.toggleMute()} ?disabled=${!C}>
              ${R(this.muted()?l5:R2)}
            </button>
            <aa-slider
              label="Volume"
              .min=${0}
              .max=${100}
              .step=${1}
              .value=${Math.round(o*100)}
              ?disabled=${!C}
              @value-changing=${()=>this.setPending("osd",!0,2500)}
              @value-changed=${p=>this.setVolume(p.detail.value)}
            ></aa-slider>
          </div>`:(H&n1.VOLUME_STEP)===n1.VOLUME_STEP?c`<div class="vol steps">
              <button class="round ${this.muted()?"on":""}" title="Mute" @click=${()=>this.toggleMute()}>${R(this.muted()?l5:R2)}</button>
              <button class="round" title="Volume down" @click=${()=>this.stepVolume(!1)}>${R(j7)}</button>
              <button class="round" title="Volume up" @click=${()=>this.stepVolume(!0)}>${R(Y7)}</button>
            </div>`:g}
      ${A?c`<div class="transport" role="group" aria-label="Playback">
            ${(l&n1.PREVIOUS)===n1.PREVIOUS?c`<button class="round" title="Previous" aria-label="Previous" ?disabled=${!C} @click=${()=>this.transport("media_previous_track")}>${R(W7)}</button>`:g}
            <button class="round" title=${u} aria-label=${u} ?disabled=${!C} @click=${()=>this.transport("media_play_pause")}>${R(h)}</button>
            ${(l&n1.NEXT)===n1.NEXT?c`<button class="round" title="Next" aria-label="Next" ?disabled=${!C} @click=${()=>this.transport("media_next_track")}>${R(G7)}</button>`:g}
          </div>`:g}
      <div class="chips">
        ${this.canSendKeys()?c`<button class="chip ${this.showRemote?"on":""}" @click=${()=>{this.showRemote=!this.showRemote,this.requestUpdate()}}>${R(E7)} Remote</button>`:g}
        ${a.length?c`<select class="chip" title="Picture mode" .value=${M??""} @change=${p=>this.setPictureMode(p.target.value)}>
              ${a.map(p=>c`<option value=${p} ?selected=${p===M}>Picture: ${p}</option>`)}
            </select>`:g}
        ${n.length?c`<select class="chip" title="Sound mode" .value=${s??""} @change=${p=>this.setSoundMode(p.target.value)}>
              ${n.map(p=>c`<option value=${p} ?selected=${p===s}>Sound: ${p}</option>`)}
            </select>`:g}
      </div>
      ${this.showRemote&&this.canSendKeys()?this.renderRemote():g}
    `}renderRemote(){let C=e=>()=>this.send(e);return c`<div class="remote">
      <div class="side">
        <button class="round" title="Back" @click=${C("KEY_RETURN")}>${R(j5)}</button>
        <button class="round" title="Home" @click=${C("KEY_HOME")}>${R(_7)}</button>
        <button class="round" title="Menu" @click=${C("KEY_MENU")}>${R(T7)}</button>
      </div>
      <div class="dpad">
        <button class="u" title="Up" @click=${C("KEY_UP")}>${R(o3)}</button>
        <button class="l" title="Left" @click=${C("KEY_LEFT")}>${R(g7)}</button>
        <button class="ok" title="OK" @click=${C("KEY_ENTER")}>OK</button>
        <button class="r" title="Right" @click=${C("KEY_RIGHT")}>${R(Z7)}</button>
        <button class="d" title="Down" @click=${C("KEY_DOWN")}>${R(i3)}</button>
      </div>
      <div class="side">
        <div class="rocker">
          <button title="Channel up" @click=${C("KEY_CHUP")}>${R(o3)}</button>
          <span>CH</span>
          <button title="Channel down" @click=${C("KEY_CHDOWN")}>${R(i3)}</button>
        </div>
        <button class="round" title="Info" @click=${C("KEY_INFO")}>${R(e0)}</button>
        <button class="round" title="Tools" @click=${C("KEY_TOOLS")}>${R(y7)}</button>
      </div>
    </div>`}};g0.styles=[j,D`${p1(s8)}`,D`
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
    `];var m8={w:3e3,h:3e3},_H=1474,OH=1646.1,kH=937.9/63.5,TH=-.7,PH=-.31,C5=[440,320],RH=1.8,c8=258,u8=162,S0=63.5,BH=61.1,FH={r:64.3,a0:66.5,a1:113.5},B3=71,Z8={r:27.64,half:18.25,bevel:1.46},DH={x:0,y:-46.4},EH={x:0,y:-19.9},IH=[{x:-42.2,y0:-8.37,y1:.23},{x:-39.1,y0:-10.45,y1:2.4},{x:-36,y0:-10.5,y1:2.36},{x:-32.9,y0:-8.4,y1:.2}],w1={x:7.2,y0:5.6,y1:36.9,tip0:8.3,tip1:34.2,tipX:6.2,spine:2,row0:10.35,pitch:5,rowH:2.9},H1={x:-3.1,y:17.4},y4=55.6,v8=3.05,x8=51.45,f8=2.15,Z0=59.2,NH="Helvetica, Arial, 'Liberation Sans', sans-serif",GH="'Arial Narrow', 'Helvetica Neue Condensed', 'Roboto Condensed', 'Liberation Sans Narrow', Arial, sans-serif",WH="'Arial Rounded MT Bold', 'Helvetica Rounded', 'Nunito', Arial, sans-serif",h8=V=>V*Math.PI/180,t2=(V,t)=>`${(V*Math.cos(h8(t))).toFixed(3)} ${(V*Math.sin(h8(t))).toFixed(3)}`;function b4(V,t,C){let e=C>t?1:0,H=Math.abs(C-t)>180?1:0;return`M${t2(V,t)} A${V} ${V} 0 ${H} ${e} ${t2(V,C)}`}function zH(){let{r:V,a0:t,a1:C}=FH;return`M${t2(S0,C)} A${S0} ${S0} 0 1 1 ${t2(S0,t)} L${t2(V,t+.6)} A${V} ${V} 0 0 1 ${t2(V,C-.6)} Z`}function UH(){let{r:V,half:t}=Z8,C=Math.sqrt(V*V-t*t),e=Math.sqrt((S0-.6)**2-t*t);return`M${-t} ${e.toFixed(3)} V${C.toFixed(3)} A${V} ${V} 0 1 1 ${t} ${C.toFixed(3)} V${e.toFixed(3)}`}function u2(V,t,C,e,H){let r=`${V}-tp-${t}`,L=e.r,i=Math.abs(e.a1-e.a0)*Math.PI*L/180,o=e.cap/.716,a=(M,n,s,d)=>x`<text transform=${`translate(${M} ${n})`}
      font-family=${e.font} font-weight=${e.weight} font-size=${o.toFixed(3)} fill=${s} fill-opacity=${d}>
      <textPath href=${`#${r}`} textLength=${i.toFixed(2)} lengthAdjust="spacingAndGlyphs">${C}</textPath></text>`;return x`<path id=${r} d=${b4(L,e.a0,e.a1)} fill="none" />
    ${a(.13,.13,H.embossShadow,H.embossShadowOp)}
    ${a(-.09,-.09,"#ffffff",H.embossLightOp)}
    ${a(0,0,H.emboss,1)}`}function g8(V,t,C,e,H){let r=e===t?-1:1,L=e,i=e-r*(1.5/V*(180/Math.PI)),o=e===t?b4(V,i,C):b4(V,t,i),a=t2(V,L),M=t2(V+.75,i),n=t2(V-.75,i),s=(d,l,A,v)=>x`<g transform=${`translate(${d} ${l})`} opacity=${v}>
      <path d=${o} fill="none" stroke=${A} stroke-width="0.42" />
      <path d=${`M${a} L${M} L${n} Z`} fill=${A} />
    </g>`;return x`${s(.12,.12,H.embossShadow,H.embossShadowOp)}${s(-.08,-.08,"#ffffff",H.embossLightOp)}${s(0,0,H.emboss,1)}`}function qH(V){return V?{face0:"#ecece8",face1:"#dfdfda",face2:"#cbcbc5",emboss:"#e4e4df",embossShadow:"#000000",embossShadowOp:.3,embossLightOp:.55,cage:"#f2f2ef",cageSlope:"#d6d6d0",flange:"#d9d9d4",shadowOp:.55,bloom:1}:{face0:"#f8f8f5",face1:"#efefeb",face2:"#dededa",emboss:"#f2f2ee",embossShadow:"#000000",embossShadowOp:.22,embossLightOp:.95,cage:"#fcfcfa",cageSlope:"#e3e3de",flange:"#ebebe7",shadowOp:.26,bloom:.62}}function QH(V){return x`${IH.map(({x:t,y0:C,y1:e})=>x`<g>
      <rect x=${t-2/2-.12} y=${C-.12} width=${2+.24} height=${e-C+.24} rx=${2/2+.12} fill="#000" opacity="0.08" />
      <rect x=${t-2/2} y=${C} width=${2} height=${e-C} rx=${2/2} fill="#2b2521" />
      <rect x=${t-2/2} y=${C} width=${2} height=${e-C} rx=${2/2} fill=${`url(#${V}-slot)`} />
      <path d=${`M${t+2/2-.05} ${C+1} V${e-1}`} stroke="#fff" stroke-opacity="0.55" stroke-width="0.22" />
    </g>`)}`}function KH(V,t){let C=A=>`url(#${V}-${A})`,{x:e,y0:H,y1:r,tip0:L,tip1:i,tipX:o,spine:a,row0:M,pitch:n,rowH:s}=w1,d=[0,1,2,3,4].map(A=>M+A*n),l=.95;return x`
    <!-- soft shadow the guard throws across the face, away from the light -->
    <rect x=${-e+2.6} y=${H+1.4} width=${2*e} height=${r-H} rx="1.2" fill="#000" opacity=${t.shadowOp*.55} filter=${C("soft")} />
    <!-- footprint: the dark line where the guard stands on the face -->
    <rect x=${-e-.15} y=${H-.15} width=${2*e+.3} height=${r-H+.3} rx="0.9" fill="#3b3e3b" opacity="0.75" />
    <!-- looking down into the guard: dark round the walls, the circuit board's grey-green further in -->
    <rect x=${-e} y=${H} width=${2*e} height=${r-H} rx="0.8" fill="#1d2319" />
    ${d.map(A=>x`<rect x=${-e+.2} y=${A} width=${e-a-.2} height=${s} fill=${C("winL")} />
        <rect x=${a} y=${A} width=${e-a-.2} height=${s} fill=${C("winR")} />`)}
    <!-- thermistor: orange-red glass bead on two white leads, seen through the second and third windows -->
    <g clip-path=${C("winClip")}>
      <path d=${`M${H1.x-.25} ${H1.y+.8} C${H1.x-.45} ${H1.y+3.5} ${H1.x-.9} ${H1.y+5} ${H1.x-.55} ${H1.y+7.5}`}
        fill="none" stroke="#efeeea" stroke-opacity=${l} stroke-width="0.5" />
      <path d=${`M${H1.x+.25} ${H1.y+.8} C${H1.x+.5} ${H1.y+3.2} ${H1.x+.1} ${H1.y+5.2} ${H1.x+.45} ${H1.y+7.5}`}
        fill="none" stroke="#e2e1dc" stroke-opacity=${l} stroke-width="0.5" />
      <ellipse cx=${H1.x} cy=${H1.y} rx="0.78" ry="1.2" fill=${C("bead")} />
      <ellipse cx=${H1.x-.25} cy=${H1.y-.45} rx="0.22" ry="0.32" fill="#fff" opacity="0.7" />
    </g>
    <!-- the tip: a ladder of bars on a central spine, with sloped ends -->
    <path d=${`M${-e} ${H+.8} Q${-e} ${H} ${-e+.8} ${H} H${e-.8} Q${e} ${H} ${e} ${H+.8} V${L} H${-e} Z`} fill=${C("slopeTop")} />
    <path d=${`M${-e} ${i} H${e} V${r-.8} Q${e} ${r} ${e-.8} ${r} H${-e+.8} Q${-e} ${r} ${-e} ${r-.8} Z`} fill=${C("slopeBot")} />
    <!-- slots through the sloped ends -->
    <rect x="-2.9" y=${H+.4} width="5.7" height=${L-H-.3} rx="0.35" fill="#262826" />
    <rect x="-2.6" y=${H+1.6} width="5.1" height=${L-H-1.5} rx="0.25" fill="#7d8580" opacity="0.6" />
    <rect x="-2.7" y=${i+.8} width="5.3" height=${r-i-1.1} rx="0.35" fill="#262826" />
    <rect x="-2.4" y=${i+.8} width="4.7" height="0.9" rx="0.25" fill="#9aa19c" opacity="0.55" />
    <rect x=${-a} y=${L} width=${2*a} height=${i-L} fill=${C("tip")} />
    ${[0,1,2,3,4,5].map(A=>{let v=A===0?L:d[A-1]+s,h=A===5?i:d[A];return x`<rect x=${-o} y=${v} width=${2*o} height=${h-v} fill=${C("tip")} />
        <rect x=${-e} y=${v+.25} width=${e-o} height=${Math.max(0,h-v-.5)} fill=${t.cageSlope} />
        <rect x=${o} y=${v+.25} width=${e-o} height=${Math.max(0,h-v-.5)} fill=${t.cageSlope} opacity="0.8" />
        <rect x=${-o} y=${h-.32} width=${2*o} height="0.32" fill="#000" opacity="0.1" />`})}
    <!-- light catching the left edge of the spine and the bars -->
    <path d=${`M${-a+.15} ${L} V${i}`} stroke="#fff" stroke-width="0.3" />
    <path d=${`M${a-.1} ${L} V${i}`} stroke="#000" stroke-opacity="0.08" stroke-width="0.3" />
    <path d=${`M${-e+.1} ${H+.8} V${r-.8}`} stroke="#fff" stroke-opacity="0.65" stroke-width="0.25" />
  `}function jH(V,t,C){let e=L=>`url(#${V}-${L})`,{x:H,y:r}=DH;return x`<g transform=${`translate(${H} ${r})`}>
    <!-- the button stands 1.2 mm proud: a small shadow below-right -->
    <circle cx="0.35" cy="0.4" r="4.25" fill="#000" opacity=${t.shadowOp*.45} filter=${e("soft2")} />
    <circle r="4.12" fill="#5f5b57" />
    <circle r="3.92" fill=${e("dome")} />
    <circle r="3.45" fill="none" stroke="#4a4744" stroke-opacity="0.65" stroke-width="0.16" />
    <circle r="2.75" fill=${e("redCore")} />
    <!-- red LED under the lens -->
    ${C.red==="off"?g:x`<g class=${`kd-led kd-red ${C.red}`} opacity=${C.red==="rapid"?1:0} style=${C.red==="standby"?`animation-duration:${C.period.toFixed(1)}s;animation-delay:${(-C.phase).toFixed(2)}s`:""}>
          <circle r=${C.trace?0:9.5} fill=${e("redBloom")} opacity=${t.bloom} />
          <circle r="2.6" fill=${e("redOn")} />
        </g>`}
    <!-- glints on the clear dome -->
    <path d="M-2.9 -1.6 A3.3 3.3 0 0 1 -0.6 -3.3" fill="none" stroke="#fff" stroke-opacity="0.9" stroke-width="0.55" stroke-linecap="round" />
    <ellipse cx="-1.1" cy="-1.5" rx="0.55" ry="0.35" fill="#fff" opacity="0.55" transform="rotate(-35 -1.1 -1.5)" />
    <path d="M1.4 3.2 A3.5 3.5 0 0 0 3.2 1.4" fill="none" stroke="#fff" stroke-opacity="0.35" stroke-width="0.3" stroke-linecap="round" />
    ${C.cueTest&&!C.trace?x`<circle class="kd-cue" r="6.2" fill="none" style="stroke: var(--aa-accent, #43a047)" stroke-width="0.7" />`:g}
  </g>`}function YH(V,t,C){let e=L=>`url(#${V}-${L})`,{x:H,y:r}=EH;return x`<g transform=${`translate(${H} ${r})`}>
    <circle r="4.12" fill="#55524f" />
    <circle r="3.92" fill=${e("flushLens")} />
    <circle r="2.95" fill="none" stroke="#b9bbb9" stroke-opacity="0.55" stroke-width="0.22" />
    <circle r="2.7" fill=${e("greenCore")} />
    ${C.ac?x`<g class="kd-led kd-green">
          <circle r=${C.trace?0:8.5} fill=${e("greenBloom")} opacity=${t.bloom} />
          <circle r="2.65" fill=${e("greenOn")} />
        </g>`:g}
    <path d="M-2.6 -2.2 A3.4 3.4 0 0 1 -0.4 -3.35" fill="none" stroke="#fff" stroke-opacity="0.75" stroke-width="0.4" stroke-linecap="round" />
  </g>`}function XH(V,t){let C={font:NH,weight:400},e={font:GH,weight:700};return x`
    ${u2(V,"paint","DO NOT PAINT",{r:y4,a0:178.2,a1:209.6,cap:3,...C},t)}
    ${u2(V,"imp","IMPORTANT:",{r:y4,a0:211.4,a1:234.3,cap:v8,...C},t)}
    ${u2(V,"see","SEE OWNER\u2019S MANUAL FOR COMPLETE OPERATING INSTRUCTIONS, ADDITIONAL MARKINGS ON BACK, DISCONNECT POWER.",{r:y4,a0:239.8,a1:416.1,cap:v8,...e},t)}
    ${u2(V,"hush","PUSH TO HUSH",{r:x8,a0:236.4,a1:260,cap:f8,...e},t)}
    ${u2(V,"hold","PUSH AND HOLD TO TEST",{r:x8,a0:277.8,a1:317.8,cap:f8,...e},t)}
    <!-- read from below, these run anticlockwise with their tops toward the centre -->
    ${u2(V,"off","OFF",{r:Z0,a0:163.6,a1:156.1,cap:3,...C},t)}
    ${u2(V,"twist","TWIST",{r:Z0,a0:152.8,a1:141.1,cap:3,...C},t)}
    ${u2(V,"on","ON",{r:Z0,a0:137.5,a1:131.4,cap:3,...C},t)}
    ${g8(Z0-1.5,165.7,172.1,172.1,t)}
    ${g8(Z0-1.5,123.6,130,123.6,t)}
    <!-- TEST WEEKLY, straight, under the button -->
    ${[[.12,.12,t.embossShadow,t.embossShadowOp],[-.08,-.08,"#ffffff",t.embossLightOp],[0,0,t.emboss,1]].map(([H,r,L,i])=>x`<text x=${Number(H)} y=${-38.24+Number(r)} text-anchor="middle" font-family=${WH} font-weight="700"
        font-size=${(2.03/.716).toFixed(3)} textLength="19.1" lengthAdjust="spacingAndGlyphs" fill=${String(L)} fill-opacity=${Number(i)}>TEST WEEKLY</text>`)}`}var JH=[{cx:70,cy:70,rx:190,ry:92,dur:9.5,delay:0},{cx:250,cy:250,rx:220,ry:105,dur:11,delay:-3.1},{cx:380,cy:120,rx:170,ry:80,dur:8.2,delay:-5.6},{cx:150,cy:190,rx:240,ry:120,dur:12.5,delay:-8.4},{cx:320,cy:30,rx:200,ry:70,dur:10.2,delay:-1.7},{cx:20,cy:290,rx:200,ry:80,dur:9,delay:-6.9}];function Ct(V,t){return x`<g class="kd-haze" opacity=${Math.min(1,t).toFixed(3)} style="transition: opacity 3s ease">
    ${JH.map(C=>x`<ellipse class="kd-puff" cx=${C.cx} cy=${C.cy} rx=${C.rx} ry=${C.ry} fill=${`url(#${V}-haze)`}
        style=${`--a:${-320-C.cx}px;--b:${C5[0]+320-C.cx}px;animation-duration:${C.dur}s;animation-delay:${C.delay}s`} />`)}
  </g>`}function S8(V,t){let C=o=>`${t}-${o}`,e=o=>`url(#${C(o)})`,H=qH(V.dark),r=zH(),L=x`
    <!-- FACE -->
    <path d=${r} fill=${e("face")} />
    <!-- the rounded edge: catches the light along the upper left, falls into shade at the lower right -->
    <path d=${r} fill="none" stroke=${e("rim")} stroke-width="2.4" transform="scale(0.9811)" />
    <path d=${r} fill="none" stroke="#000" stroke-opacity="0.22" stroke-width="0.35" />
    <circle r=${BH+.2} fill="none" stroke="#fff" stroke-opacity="0.5" stroke-width="0.3" />
    <!-- keyhole panel: very slightly raised, its 1.5 mm bevel lit on the left -->
    <path d=${UH()} fill="none" stroke=${e("bevel")} stroke-width=${Z8.bevel} />
    ${XH(t,H)}
    ${QH(t)}
    ${YH(t,H,V)}
    ${jH(t,H,V)}
    ${KH(t,H)}
  `,i=x`
    <defs>
      <radialGradient id=${C("face")} gradientUnits="userSpaceOnUse" cx="-22" cy="-26" r="98">
        <stop offset="0" stop-color=${H.face0} />
        <stop offset="0.62" stop-color=${H.face1} />
        <stop offset="1" stop-color=${H.face2} />
      </radialGradient>
      <linearGradient id=${C("rim")} gradientUnits="userSpaceOnUse" x1="-48" y1="-48" x2="48" y2="48">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0.95" />
        <stop offset="0.42" stop-color="#ffffff" stop-opacity="0.35" />
        <stop offset="0.6" stop-color="#000000" stop-opacity="0.04" />
        <stop offset="1" stop-color="#000000" stop-opacity="0.2" />
      </linearGradient>
      <linearGradient id=${C("bevel")} gradientUnits="userSpaceOnUse" x1="-29" y1="-6" x2="29" y2="6">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0.95" />
        <stop offset="0.3" stop-color="#ffffff" stop-opacity="0.7" />
        <stop offset="0.5" stop-color="#ffffff" stop-opacity="0.05" />
        <stop offset="0.68" stop-color="#000000" stop-opacity="0.07" />
        <stop offset="1" stop-color="#000000" stop-opacity="0.13" />
      </linearGradient>
      <radialGradient id=${C("flange")} gradientUnits="userSpaceOnUse" cx="0" cy="0" r=${B3}>
        <stop offset="0.88" stop-color="#9c9c97" />
        <stop offset="0.915" stop-color=${H.flange} stop-opacity="1" />
        <stop offset="0.965" stop-color=${H.flange} />
        <stop offset="0.99" stop-color="#ffffff" />
        <stop offset="1" stop-color="#c9c9c3" />
      </radialGradient>
      <linearGradient id=${C("lip")} gradientUnits="userSpaceOnUse" x1="-52" y1="-52" x2="52" y2="52">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0.9" />
        <stop offset="0.5" stop-color="#ffffff" stop-opacity="0.15" />
        <stop offset="1" stop-color="#000000" stop-opacity="0.18" />
      </linearGradient>
      <radialGradient id=${C("bodyShadow")} gradientUnits="userSpaceOnUse" cx="2.6" cy="3.4" r="69">
        <stop offset="0.86" stop-color="#000" stop-opacity=${H.shadowOp*1.1} />
        <stop offset="0.93" stop-color="#000" stop-opacity=${H.shadowOp*.35} />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${C("ceiling")} gradientUnits="userSpaceOnUse" cx="3" cy="5" r="96">
        <stop offset="0.66" stop-color="#000" stop-opacity=${H.shadowOp*.6} />
        <stop offset="0.8" stop-color="#000" stop-opacity=${H.shadowOp*.18} />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
      <linearGradient id=${C("slopeTop")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color=${H.cageSlope} />
        <stop offset="1" stop-color=${H.cage} />
      </linearGradient>
      <linearGradient id=${C("slopeBot")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color=${H.cage} />
        <stop offset="1" stop-color="#c8c9c4" />
      </linearGradient>
      <linearGradient id=${C("tip")} gradientUnits="userSpaceOnUse" x1=${-w1.x} y1="0" x2=${w1.x} y2="0">
        <stop offset="0" stop-color="#ffffff" />
        <stop offset="0.6" stop-color=${H.cage} />
        <stop offset="1" stop-color=${H.cageSlope} />
      </linearGradient>
      <linearGradient id=${C("winL")} gradientUnits="userSpaceOnUse" x1=${-w1.x} y1="0" x2=${-w1.spine} y2="0">
        <stop offset="0" stop-color="#121710" />
        <stop offset="0.24" stop-color="#1f271d" />
        <stop offset="0.36" stop-color="#5f6c65" />
        <stop offset="1" stop-color="#8e9b95" />
      </linearGradient>
      <linearGradient id=${C("winR")} gradientUnits="userSpaceOnUse" x1=${w1.spine} y1="0" x2=${w1.x} y2="0">
        <stop offset="0" stop-color="#9aa6a1" />
        <stop offset="0.66" stop-color="#7e8b85" />
        <stop offset="0.76" stop-color="#26301f" />
        <stop offset="1" stop-color="#141a12" />
      </linearGradient>
      <radialGradient id=${C("bead")} cx="0.4" cy="0.35" r="0.7">
        <stop offset="0" stop-color="#e8875f" />
        <stop offset="0.45" stop-color="#bf5238" />
        <stop offset="1" stop-color="#6d2414" />
      </radialGradient>
      <clipPath id=${C("winClip")}>
        ${[0,1,2,3,4].map(o=>x`<rect x=${-w1.x} y=${w1.row0+o*w1.pitch} width=${2*w1.x} height=${w1.rowH} />`)}
      </clipPath>
      <linearGradient id=${C("slot")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#000" stop-opacity="0.45" />
        <stop offset="0.35" stop-color="#000" stop-opacity="0" />
        <stop offset="1" stop-color="#6b5f55" stop-opacity="0.35" />
      </linearGradient>
      <radialGradient id=${C("dome")} cx="0.36" cy="0.32" r="0.75">
        <stop offset="0" stop-color="#ffffff" />
        <stop offset="0.45" stop-color="#e3e6e4" />
        <stop offset="0.8" stop-color="#a6aba8" />
        <stop offset="1" stop-color="#6c706d" />
      </radialGradient>
      <radialGradient id=${C("flushLens")} cx="0.4" cy="0.36" r="0.72">
        <stop offset="0" stop-color="#8d928f" />
        <stop offset="0.7" stop-color="#5d625f" />
        <stop offset="1" stop-color="#3f4341" />
      </radialGradient>
      <radialGradient id=${C("redCore")} cx="0.45" cy="0.42" r="0.6">
        <stop offset="0" stop-color="#5e1c22" />
        <stop offset="0.65" stop-color="#3a1317" />
        <stop offset="1" stop-color="#4a3a3b" />
      </radialGradient>
      <radialGradient id=${C("redOn")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#fff1e6" />
        <stop offset="0.22" stop-color="#ff6a4a" />
        <stop offset="0.65" stop-color="#ff2414" />
        <stop offset="1" stop-color="#d0140c" stop-opacity="0.85" />
      </radialGradient>
      <radialGradient id=${C("redBloom")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#ff3a26" stop-opacity="0.75" />
        <stop offset="0.3" stop-color="#ff2a18" stop-opacity="0.28" />
        <stop offset="0.65" stop-color="#ff2010" stop-opacity="0.07" />
        <stop offset="1" stop-color="#ff2010" stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${C("greenCore")} cx="0.45" cy="0.42" r="0.6">
        <stop offset="0" stop-color="#0f2e19" />
        <stop offset="1" stop-color="#03130a" />
      </radialGradient>
      <radialGradient id=${C("greenOn")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#f6ffd8" />
        <stop offset="0.3" stop-color="#d4ea62" />
        <stop offset="0.75" stop-color="#a6d23e" />
        <stop offset="1" stop-color="#7fae2c" stop-opacity="0.9" />
      </radialGradient>
      <radialGradient id=${C("greenBloom")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#c2e852" stop-opacity="0.6" />
        <stop offset="0.35" stop-color="#b5e04a" stop-opacity="0.2" />
        <stop offset="1" stop-color="#b5e04a" stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${C("haze")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color=${V.dark?"#ffb27a":"#c98a5e"} stop-opacity=${V.dark?.2:.17} />
        <stop offset="0.45" stop-color=${V.dark?"#ffa266":"#c4835a"} stop-opacity=${V.dark?.1:.085} />
        <stop offset="1" stop-color=${V.dark?"#ff9a5c":"#c07e56"} stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${C("warm")} gradientUnits="userSpaceOnUse" cx=${c8-120} cy=${u8} r="330">
        <stop offset="0" stop-color="#ff9a52" stop-opacity="0.22" />
        <stop offset="1" stop-color="#ff9a52" stop-opacity="0" />
      </radialGradient>
      <filter id=${C("soft")} x="-30%" y="-20%" width="160%" height="140%"><feGaussianBlur stdDeviation="1.3" /></filter>
      <filter id=${C("soft2")} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.35" /></filter>
    </defs>`;return V.trace?c`<svg viewBox=${`0 0 ${m8.w} ${m8.h}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label="Kidde HD135F heat alarm">
      ${i}
      <g transform=${`translate(${_H} ${OH}) scale(${kH}) rotate(${TH}) translate(${PH} 0)`}>${L}</g>
    </svg>`:c`<svg viewBox=${`0 0 ${C5[0]} ${C5[1]}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label="Kidde HD135F heat alarm on the ceiling">
    ${i}
    <!-- warm cast over the ceiling while hot gas flows along it -->
    <rect x="0" y="0" width=${C5[0]} height=${C5[1]} fill=${e("warm")} opacity=${Math.min(1,V.heat).toFixed(3)}
      style="transition: opacity 2.5s ease" />
    <g transform=${`translate(${c8} ${u8}) scale(${RH})`}>
      <!-- light the unit blocks from the ceiling around it -->
      <circle cx="3" cy="5" r="96" fill=${e("ceiling")} />
      <!-- TRIM RING flange at the ceiling, in the shade of the body near its edge -->
      <circle r=${B3} fill=${e("flange")} />
      <circle r=${B3-.75} fill="none" stroke=${e("lip")} stroke-width="1.3" />
      <circle r=${B3} fill="none" stroke="#000" stroke-opacity="0.18" stroke-width="0.3" />
      <circle r="69" fill=${e("bodyShadow")} />
      ${L}
    </g>
    ${V.heat>.01?Ct(t,V.heat):g}
  </svg>`}var y8=`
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
`;var et=135;function b8(){let V="demo_kidde_zen17",t="demo_garage_zse44",C="garage_heat_alarm",e="garage_sensor",H=`binary_sensor.${C}_overheat_detected`,r=`sensor.${e}_air_temperature`,L=0,i="idle",o=0,a=30,M=130,n=!1,s=NaN,d="";return{platform:"zwave_js",device:W(V,"Zooz","ZEN17","Garage Heat Alarm",{model_id:"ZEN17",sw_version:"1.30",hw_version:"2",area_id:"garage"}),extraDevices:[W(t,"Zooz","ZSE44","Garage Sensor",{model_id:"ZSE44",sw_version:"1.20",area_id:"garage"})],entities:[{entity_id:H,state:"off",attributes:{friendly_name:"Garage Heat Alarm Overheat detected",device_class:"heat"},reg:{entity_category:"diagnostic"}},{entity_id:`switch.${C}`,state:"off",attributes:{friendly_name:"Garage Heat Alarm"}},{entity_id:`switch.${C}_2`,state:"off",attributes:{friendly_name:"Garage Heat Alarm (2)"}},{entity_id:`sensor.${C}_node_status`,state:"alive",attributes:{friendly_name:"Garage Heat Alarm Node status",device_class:"enum",options:["alive","asleep","awake","dead","unknown"]},reg:{translation_key:"node_status",entity_category:"diagnostic"}},{entity_id:`button.${C}_ping`,state:"unknown",attributes:{friendly_name:"Garage Heat Alarm Ping"},reg:{translation_key:"ping",entity_category:"diagnostic"}},{entity_id:r,state:"68.9",attributes:{friendly_name:"Garage Sensor Air temperature",device_class:"temperature",unit_of_measurement:"\xB0F",state_class:"measurement"},reg:{device_id:t}},{entity_id:`sensor.${e}_humidity`,state:"47",attributes:{friendly_name:"Garage Sensor Humidity",device_class:"humidity",unit_of_measurement:"%",state_class:"measurement"},reg:{device_id:t}},{entity_id:`sensor.${e}_battery_level`,state:"92",attributes:{friendly_name:"Garage Sensor Battery level",device_class:"battery",unit_of_measurement:"%",state_class:"measurement"},reg:{device_id:t,entity_category:"diagnostic"}}],service(l,A,v,h){let u=String(h.entity_id??"");if(A==="switch"){let f=l.get(u)?.state==="on";l.set(u,v==="turn_on"?"on":v==="turn_off"||f?"off":"on")}else A==="button"&&v==="press"&&l.set(u,new Date().toISOString());return!0},tick(l,A){L+=A;let v=l.get(r)?.state??"69";if((v!==d||!Number.isFinite(s))&&(s=Number(v)),!Number.isFinite(s))return;let h=s,u=69+1.5*Math.sin(L/140),f=m=>1-Math.exp(-A/m),p=h;switch(i){case"idle":p=h+(u-h)*f(60),L>=M?(i="rise",o=L+85):L>=a&&(i="test",o=L+7,n=!0,l.set(H,"on"));break;case"test":L>=o&&(i="idle",a=L+110,n=!1,l.set(H,"off"));break;case"rise":p=h+(158-h)*f(26),L>=o&&(i="fall");break;case"fall":p=h+(u-h)*f(38),p<u+2&&(i="idle",M=L+480,a=Math.max(a,L+60));break}if(s=p,d=p.toFixed(1),d!==v&&l.set(r,d),i==="rise"||i==="fall"){let m=p>=et;m!==n&&(n=m,l.set(H,m?"on":"off"))}}}}var y5=135,w4=100,Ht=120,w8=12e4,$4=6e4,y0=2e4,tt=/battery|tamper|cover|online|offline|connect|node_status|firmware|update|end_of_life|eol|replace|fault|malfunction|idle|power|test|hush|identif|locate|lost|reset|signal|ping|co_alarm|hardwire_co|carbon_monoxide|water|freeze|leak|motion|occupancy/,Vt=["battery","battery_charging","tamper","connectivity","update","power","plug","running","moving","light","carbon_monoxide","moisture","cold","motion","occupancy","presence","vibration"],$8=new RegExp(["cpu|chip|soc|processor|board|internal|battery|device_temp|mcu|pcb|heat_?sink","freezer|fridge|refrigerator|oven|cooler|probe","water|pool|hot_?tub|dhw|boiler(?!_room)|furnace(?!_room)|supply|return|exhaust|extract|flue|buffer|solar_|collector","compressor|condenser|evaporator|inverter|charger|connector|evse|wallbox","outdoor|outside|dew|feels|apparent|forecast|setpoint|setting|target","(^|_)(spa|heaters?|handle)(_|\\d|$)"].join("|")),_4=["kidde","kidde_homesafe"],rt=new Set(["zooz","zen16","zen17","zen55","kidde","ecolink","ring","relay","universal","smoke","heat","alarm","listener","detector","sensor","node","input","firefighter","homesafe","the","module","contact","zwave","wave","signal"]),Lt=/zen\s*55|ff-?zwave|firefighter/i,it=/zen\s*1[67]\b|multi\s*relay|universal relay/i,ot=/\bheat\s*(alarm|detector|sensor)|\bhd135/i,at=new Set(["basement","cellar","crawlspace","crawl","utility","mechanical","boiler","furnace","attic","loft","kitchen","pantry","bedroom","nursery","office","study","den","living","lounge","family","dining","hall","hallway","landing","stairs","stairway","upstairs","downstairs","bathroom","laundry","mudroom","foyer","entry","entryway","porch","deck","patio","yard","garden","shed","workshop","barn","garage","closet","playroom","gym","sunroom","library","outdoor","outside"]),b0=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"],O4=V=>V.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"");function Mt(V,t){return t==="\xB0C"?V*1.8+32:t==="K"?(V-273.15)*1.8+32:V}function nt(V){if(V==null||V==="")return;if(V instanceof Date)return Number.isNaN(V.getTime())?void 0:new Date(V.getUTCFullYear(),V.getUTCMonth(),V.getUTCDate());let t=String(V).trim(),C=/^(\d{4})-(\d{1,2})(?:-(\d{1,2}))?/.exec(t);if(C)return new Date(Number(C[1]),Number(C[2])-1,Number(C[3]??1));if(C=/^(\d{4})[\s/.,-]*([a-z]{3})[a-z]*\.?(?:[\s/.,-]*(\d{1,2}))?$/i.exec(t),C&&b0.includes(C[2].toLowerCase()))return new Date(Number(C[1]),b0.indexOf(C[2].toLowerCase()),Number(C[3]??1));if(C=/^([a-z]{3})[a-z]*\.?[\s/.,-]*(?:(\d{1,2})[\s/.,-]+)?(\d{4})$/i.exec(t),C&&b0.includes(C[1].toLowerCase()))return new Date(Number(C[3]),b0.indexOf(C[1].toLowerCase()),Number(C[2]??1));if(C=/^(\d{1,2})[/.-](\d{4})$/.exec(t),C)return new Date(Number(C[2]),Number(C[1])-1,1);if(C=/^(\d{4})$/.exec(t),C)return new Date(Number(C[1]),0,1)}function _8(V){let t=new Map;for(let C of Object.values(V.entities??{})){if(!C.device_id||!C.entity_id.startsWith("binary_sensor."))continue;let e=V.states[C.entity_id];if(!e)continue;let H=C.entity_id.slice(14),r=e.attributes.device_class,L=V.devices?.[C.device_id],i=`${L?.model??""} ${L?.model_id??""}`,o=0;/overheat_detected$|heat_alarm|heat_detected/.test(H)||r==="heat"?o=it.test(i)?3:1:/hardwire_?smoke/.test(H)?o=2:(r==="smoke"||/smoke_detected$/.test(H))&&(o=1),o&&(Lt.test(i)&&(o+=1),ot.test(`${L?.name_by_user??""} ${L?.name??""}`)&&(o+=2),t.set(C.device_id,Math.max(t.get(C.device_id)??0,o)))}return[...t.entries()].filter(([,C])=>C>=2).sort((C,e)=>e[1]-C[1]).map(([C])=>C)}var w0=class extends U{constructor(){super(...arguments);this.primaryRole="alarm";this.viewBox=C5;this.defaultName="Kidde HD135F Heat Alarm";this.roleSpecs={alarm:{domains:["binary_sensor"],patterns:[/overheat_detected$/,/heat_(alarm|detected)/,/hardwire_?smoke/,/(^|_)interconnect/,/smoke_detected$/,/smoke_alarm$/],names:[/heat|hardwire|interconnect|hd135/i],deviceClasses:["heat","smoke","safety","sound","problem","door","opening","window","garage_door"],filter:C=>!tt.test(C.objectId)&&!Vt.includes(String(C.state?.attributes.device_class??"")),anyOfDomain:!0},test:{domains:["button"],keys:["test"],patterns:[/(^|_)test$/],names:[/\btest\b/i],filter:C=>!/ping|identify|idle|reset|restart|reboot|clear/.test(C.objectId)},hush:{domains:["button"],keys:["hush"],patterns:[/(^|_)(hush|silence)$/],names:[/hush|silence/i]},battery:{domains:["sensor","binary_sensor"],deviceClasses:["battery"],units:["%"],patterns:[/battery(_level)?$/,/battery_state$/]},battery_low:{domains:["binary_sensor"],deviceClasses:["battery"],patterns:[/low_battery|battery_low|replace_battery/]},problem:{domains:["binary_sensor"],deviceClasses:["problem"],patterns:[/fault|problem|end_of_life|malfunction/],filter:C=>!/battery|test/.test(C.objectId)},tamper:{domains:["binary_sensor"],deviceClasses:["tamper"],patterns:[/tamper|cover_removed/]},connectivity:{domains:["binary_sensor","sensor"],keys:["node_status"],deviceClasses:["connectivity"],patterns:[/node_status$/,/(^|_)online$/,/connectivity$/]},power:{domains:["binary_sensor"],deviceClasses:["power","plug"],patterns:[/ac_power|mains|ac_present|power_status/],names:[/\bac\b|mains/i],filter:C=>!/disconnect|lost|fail|outage|off$/.test(C.objectId)},temperature:{domains:["sensor"],deviceClasses:["temperature"],units:["\xB0F","\xB0C","K"],patterns:[/temperature$/,/_temp$/],filter:C=>!$8.test(C.objectId)&&C.reg?.entity_category!=="diagnostic"&&!_4.includes(C.reg?.platform??"")}};this.period=30+Math.random()*10;this.phase=Math.random()*this.period;this.tempNearby=!1;this.confirmUntil=0;this.timers=new Set}static getConfigElement(){return document.createElement("kidde-hd135f-card-editor")}static getStubConfig(C){try{let e=C?.entities?_8(C):[];if(e.length)return{device:e[0]}}catch{}return{demo:!0}}getCardSize(){return 7}demoFixture(){return b8()}hasPower(){return!1}isOn(){return this.mode()!=="offline"}defaultDevice(C){return _8(C)[0]}afterResolve(C){if(this.tempNearby=!1,this.roles.temperature)return;let e=this.roles.alarm;if(e&&_4.includes(C.entities?.[e]?.platform??""))return;let H=this.nearbyTemperature(C);H&&(this.roles.temperature=H,this.tempNearby=!0)}nearbyTemperature(C){let e=this.roles.alarm,H=e?C.entities?.[e]:void 0,r=H?.device_id??this.deviceId,L=r?C.devices?.[r]:void 0,i=H?.area_id??L?.area_id??void 0,o=L?.name_by_user||L?.name||String(this.ent("alarm")?.attributes.friendly_name??""),a=O4(o).split("_").find(d=>d.length>=4&&!rt.has(d)),M=new Set(O4(`${o} ${i&&C.areas?.[i]?.name||""}`).split("_")),n,s=0;for(let[d,l]of Object.entries(C.states)){if(!d.startsWith("sensor.")||l.attributes.device_class!=="temperature"||!["\xB0F","\xB0C","K"].includes(String(l.attributes.unit_of_measurement)))continue;let A=d.slice(7);if($8.test(A))continue;let v=C.entities?.[d];if(v?.entity_category==="diagnostic"||r&&v?.device_id===r||_4.includes(v?.platform??"")||O4(`${A} ${String(l.attributes.friendly_name??"")}`).split("_").some(p=>at.has(p)&&!M.has(p)))continue;let u=v?.area_id??(v?.device_id?C.devices?.[v.device_id]?.area_id:void 0),f=0;i&&u===i&&(f+=10),a&&A.startsWith(`${a}_`)&&(f+=6),f&&(v?.hidden&&(f-=2),/(^|_)(air|room|ambient|ceiling)(_|$)/.test(A)&&(f+=1),f>s&&(n=d,s=f))}return s>=6?n:void 0}later(C){let e=setTimeout(()=>{this.timers.delete(e),this.bump()},C);this.timers.add(e)}disconnectedCallback(){super.disconnectedCallback();for(let C of this.timers)clearTimeout(C);this.timers.clear()}willUpdate(C){super.willUpdate(C),this.trackGuidedTest();let e=this.ent("test")?.state,H=this.remoteTestAge();e&&e!==this.testSeen&&H!==void 0&&H>=0&&H<y0&&(this.testSeen=e,this.later(y0-H+200))}trackGuidedTest(){let C=this.guided;if(!C)return;let e=Date.now();if(C.done){e-(C.at??e)>$4&&(this.guided=void 0);return}let H=this.st("alarm")==="on";H&&!C.on&&(C.on=e),!H&&C.on?(C.off=e,C.done="pass",C.at=e,this.later($4+100)):!C.on&&e-C.start>w8&&(C.done="timeout",C.at=e,this.later($4+100))}guidedRunning(){return!!this.guided&&!this.guided.done}remoteTestAge(){let C=this.ent("test"),e=C?Date.parse(C.state):NaN;return this.pending("test",!1)?0:Number.isFinite(e)?Date.now()-e:void 0}remoteTesting(){let C=this.remoteTestAge();return C!==void 0&&C>=-5e3&&C<y0}userUnit(){return this.h?.config?.unit_system?.temperature==="\xB0C"?"\xB0C":"\xB0F"}tempF(){let C=this.ent("temperature");if(!C1(C))return;let e=parseFloat(C.state);if(Number.isFinite(e))return Mt(e,C.attributes.unit_of_measurement??this.userUnit())}inUnit(C){return this.userUnit()==="\xB0C"?(C-32)/1.8:C}fmtTemp(C){let e=this.inUnit(C);return this.fmt(e,Math.abs(e)<100&&this.userUnit()==="\xB0C"?1:0)}tripText(){return this.userUnit()==="\xB0C"?"57\xA0\xB0C":`${y5}\xA0\xB0F`}acPower(){let C=this.ent("power");return C1(C)?C.state==="on":!0}bridgeOffline(){let C=this.ent("alarm");if(!C1(C))return!0;let e=this.ent("connectivity");return e?e.entity_id.startsWith("sensor.")?e.state==="dead":e.state==="off":!1}mode(){let C=this.ent("alarm");if(!C||this.bridgeOffline())return"offline";let e=this.tempF();return C.state==="on"?e!==void 0&&e>=Ht?"alarm":this.guidedRunning()||this.remoteTesting()?"test":e===void 0?"alarm":"sounding":this.remoteTesting()?"test":"standby"}heat(){let C=this.tempF();return C===void 0||C<=95?0:Math.min(1,(C-95)/55)}bridgeName(){let C=this.h,e=this.eid("alarm"),H=e?C?.entities?.[e]:void 0,r=H?.device_id?C?.devices?.[H.device_id]:void 0,L=r?.model&&r?.manufacturer?`${r.manufacturer} ${r.model}`.replace(/\s*\(.*\)$/,""):"";if(L&&L.length<=20)return L;let i=r?.model_id&&r.model_id.length<=12?r.model_id:void 0;return i&&r?.manufacturer?`${r.manufacturer} ${i}`:r?.name_by_user||r?.name||L||"the bridge"}replaceBy(){let C=nt(this._config?.date_code);if(!(!C||Number.isNaN(C.getTime())))return new Date(C.getFullYear()+10,C.getMonth(),C.getDate())}monthYear(C){try{return C.toLocaleDateString(this.h?.locale?.language||void 0,{month:"short",year:"numeric"})}catch{return`${b0[C.getMonth()]} ${C.getFullYear()}`}}clock(C){try{return new Date(C).toLocaleTimeString(this.h?.locale?.language||void 0,{hour:"numeric",minute:"2-digit"})}catch{return new Date(C).toTimeString().slice(0,5)}}batteryInfo(){let C=this.ent("battery"),e=this.isTrue("battery_low");if(!C1(C))return{low:e};if(C.entity_id.startsWith("binary_sensor."))return{low:e||C.state==="on",entity:C};let H=parseFloat(C.state);return{pct:Number.isFinite(H)?H:void 0,low:e||Number.isFinite(H)&&H<=20,entity:C}}where(){let C=this.ent("temperature");if(!C)return"";let e=this.h,H=e?.entities?.[C.entity_id],r=H?.device_id?e?.devices?.[H.device_id]:void 0,L=H?.area_id??r?.area_id;return(L?e?.areas?.[L]?.name:void 0)||r?.name_by_user||r?.name||"Nearby"}statusText(){let C=this.ent("alarm");if(!C)return"Not found";let e=this.mode(),H=this.tempF();switch(e){case"offline":return C.state==="unknown"?"Waiting for the first report":"No signal from the bridge";case"alarm":return H!==void 0?`Heat alarm \xB7 ${this.fmtTemp(H)}\xA0${this.userUnit()} nearby`:"Alarm sounding";case"sounding":return"Sounding \xB7 set off on the interconnect";case"test":return"Test \xB7 alarms sounding"}return this.guidedRunning()?"Test \xB7 waiting for the alarm":["Standby",this.acPower()?"AC power":"battery backup"].join(" \xB7 ")}alerts(){let C=[];if(!this.ent("alarm"))return C;let H=this.mode(),r=this.tempF(),L=this.bridgeName();H==="alarm"?C.push({icon:Q9,tone:"error",text:r!==void 0?`Heat alarm: the air at the alarm is above ${this.tripText()}. Check for fire; if there is one, get out and call the fire department.`:"The alarm is sounding. Check for fire; if there is one, get out and call the fire department."}):H==="sounding"?C.push({icon:h7,tone:"error",text:`Every alarm on the interconnect is sounding, but ${this.where().toLowerCase()==="nearby"?"the air here":this.where()} reads ${this.fmtTemp(r??0)}\xA0${this.userUnit()}, so another alarm (or a test) probably set it off. Check the other alarms.`}):H==="test"?C.push({icon:E1,tone:"info",text:this.guidedRunning()?"Test received: the alarm reached Home Assistant. Let go of TEST; the horns stop a few seconds later.":"Test running: every alarm on the interconnect sounds for a few seconds."}):H==="offline"&&C.push({icon:A1,tone:"warn",text:`${L} isn't reporting, so this card can't see the alarm. The alarm itself still works on its own.`});let i=this.guided;if(i&&H!=="test"&&H!=="alarm")if(!i.done)C.push({icon:a3,tone:"info",text:"Press and hold TEST on the alarm for 5\xA0seconds. Every alarm on the interconnect sounds; the card waits up to 2\xA0minutes for it to arrive."});else if(i.done==="pass"){let M=i.on!==void 0&&i.off!==void 0?Math.round((i.off-i.on)/1e3):void 0;C.push({icon:E1,tone:"info",text:`Test passed at ${this.clock(i.off??Date.now())}: the alarm reached Home Assistant${M?`, sounded for ${M}\xA0s`:""} and reset.`})}else C.push({icon:A1,tone:"warn",text:`No alarm reached Home Assistant. If the horn sounded, check the relay module and ${L}; if it didn't, check the alarm's power and battery.`});this.acPower()||C.push({icon:D7,tone:"warn",text:"No AC power: the alarm is running on its 9\xA0V backup battery."}),H!=="alarm"&&r!==void 0&&r>w4&&r<y5&&C.push({icon:S1,tone:"warn",text:`${this.fmtTemp(r)}\xA0${this.userUnit()} here is above the ${this.userUnit()==="\xB0C"?"38\xA0\xB0C":"100\xA0\xB0F"} the alarm is rated for at the ceiling, so it may sound.`}),r!==void 0&&r<32&&H==="standby"&&C.push({icon:E1,tone:"info",text:"Below freezing the TEST button may not set the alarm off. Test with a hair dryer about 1\xA0ft from the sensor instead."});let o=this.batteryInfo();if(o.low&&C.push({icon:n2,tone:"warn",text:`${L} battery is low${o.pct!==void 0?` (${this.fmt(o.pct)}\xA0%)`:""}. Replace it so alarms keep reaching Home Assistant.`}),this.isTrue("problem")){let M=String(this.ent("problem")?.attributes.friendly_name??"The bridge");C.push({icon:A1,tone:"warn",text:`${M}: problem reported.`})}this.isTrue("tamper")&&C.push({icon:A1,tone:"warn",text:`${L}: cover removed or tampered with.`});let a=this.replaceBy();if(a){let M=(a.getTime()-Date.now())/864e5;M<0?C.push({icon:L3,tone:"error",text:`Past its 10-year life (${this.monthYear(a)}). Replace the alarm.`}):M<365&&C.push({icon:L3,tone:"warn",text:`Replace the alarm by ${this.monthYear(a)}, 10 years after its date code.`})}return C}stats(){let C=[],e=this.mode(),H=this.tempF(),r=this.ent("temperature");r&&C.push({key:"temp",icon:S1,label:this.tempNearby?this.where():"Temperature",value:H===void 0?"\u2014":this.fmtTemp(H),unit:H===void 0?void 0:this.userUnit(),sub:`Alarm at ${this.tripText()}`,tone:H===void 0?void 0:H>=y5?"error":H>w4?"warn":void 0,entity:r.entity_id});let L={offline:"No signal",standby:"Quiet",alarm:"Sounding",sounding:"Sounding",test:"Test"};if(C.push({key:"alarm",icon:e==="standby"?h7:R2,label:"Alarm",value:L[e],sub:`via ${this.bridgeName()}`,tone:e==="standby"?"good":e==="alarm"||e==="sounding"?"error":e==="offline"?"warn":void 0,entity:this.eid("alarm")}),this.ent("power")){let a=this.acPower();C.push({key:"ac",icon:a?P2:D7,label:"Power",value:a?"AC":"Battery",sub:a?"Green LED on":"9\xA0V backup",tone:a?void 0:"warn",entity:this.eid("power")})}let i=this.batteryInfo();i.entity&&C.push({key:"bat",icon:i.low?n2:r3,label:"Battery",value:i.pct!==void 0?this.fmt(i.pct):i.low?"Low":"OK",unit:i.pct!==void 0?"%":void 0,sub:this.bridgeName(),tone:i.low?"warn":void 0,entity:i.entity.entity_id});let o=this.replaceBy();if(o){let a=(o.getTime()-Date.now())/864e5;C.push({key:"life",icon:L3,label:"Replace by",value:this.monthYear(o),sub:"10 years from date code",tone:a<0?"error":a<365?"warn":void 0})}return C}view(){let C=this.mode(),e=this.guided,H=C==="alarm"||C==="test"&&this.guidedRunning();return{ac:this.acPower(),red:H?"rapid":"standby",heat:this.heat(),cueTest:!!e&&!e.done&&!e.on,period:this.period,phase:this.phase,dark:this.dark}}renderStage(){return S8(this.view(),this.uid)}renderOverlay(){let C=this.mode(),e=this.tempF(),H=!!this.ent("temperature"),r=C==="alarm"||C==="sounding"||C==="test",L=32,i=150,o=a=>`${(Math.max(0,Math.min(1,(a-L)/(i-L)))*100).toFixed(1)}%`;return c`${H?c`<div class="hero left">
          <div class="big ${e!==void 0&&e>=y5?"hot":""}">
            ${e===void 0?"\u2014":this.fmtTemp(e)}<span class="u">${this.userUnit()}</span>
          </div>
          <div class="cap">${this.where()}</div>
          <div class="kd-gauge" title=${`Alarm at ${this.tripText()}`}>
            <div class="fill ${e!==void 0&&e>=y5?"hot":e!==void 0&&e>w4?"warm":""}" style=${`width:${e===void 0?"0%":o(e)}`}></div>
            <div class="trip" style=${`left:${o(y5)}`}></div>
          </div>
          <div class="cap2">Alarm at ${this.tripText()}</div>
        </div>`:g}
    ${r?c`<div class="kd-horn ${C==="test"?"test":""}">${R(R2)}<span>Horn sounding · 85\u00a0dB</span></div>`:g}`}renderControls(){let C=this.mode(),e=this.eid("test"),H=Date.now()<this.confirmUntil,r=this.guided,L=C==="alarm"||C==="sounding"||C==="test",i;if(e)i=c`<button
        class="chip ${H?"confirm":""}"
        title="Sounds every alarm on the interconnect"
        @click=${()=>this.pressTest()}
      >
        ${R(a3)} ${H?"Sound every alarm? Tap again":"Test"}
      </button>`;else{let M=!!r&&!r.done;i=c`<button
        class="chip ${M?"on":""}"
        title="Watch for the alarm while you press TEST on it"
        @click=${()=>this.guidedTest()}
      >
        ${R(a3)} ${M?"Cancel test":"Test"}
        ${M?c`<span class="state">${r?.on?"Received":"Waiting"}</span>`:g}
      </button>`}let o=this.eid("hush")&&L?c`<button class="chip" title="Hush the smart alarm (the HD135F has no hush)" @click=${()=>this.press("hush")}>
            ${R(l5)} Hush
          </button>`:g;return c`<div class="chips">${i}${o}</div>
      <div class="hint">${e?"Test sounds every alarm on the interconnect for a few seconds.":"Test weekly: press and hold TEST on the alarm for 5\xA0seconds. Every alarm on the interconnect sounds."}</div>`}pressTest(){let C=this.eid("test");C&&(Date.now()<this.confirmUntil?(this.confirmUntil=0,this.setPending("test",!0,y0),this.later(y0+200),this.call("button","press",{entity_id:C})):(this.confirmUntil=Date.now()+4e3,this.later(4100),this.bump()))}guidedTest(){this.guided&&!this.guided.done?this.guided=void 0:(this.guided={start:Date.now()},this.later(w8+200)),this.bump()}press(C){let e=this.eid(C);e&&this.call("button","press",{entity_id:e})}};w0.styles=[j,L1,D`${p1(y8)}`,D`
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
    `];var x2=.4765625,b5=41/64,f2=class{constructor(t,C){this.w=t;this.h=C;this.d=new Uint8Array(t*C)}get(t,C){return t>=0&&C>=0&&t<this.w&&C<this.h?this.d[C*this.w+t]:0}set(t,C,e=1){t=Math.round(t),C=Math.round(C),t>=0&&C>=0&&t<this.w&&C<this.h&&(this.d[C*this.w+t]=e)}rect(t,C,e,H,r=1){for(let L=0;L<H;L++)for(let i=0;i<e;i++)this.set(t+i,C+L,r)}blit(t,C,e){for(let H=0;H<t.h;H++)for(let r=0;r<t.w;r++)t.d[H*t.w+r]&&this.set(C+r,e+H)}clear(){this.d.fill(0)}},F3=class extends f2{constructor(){super(128,64)}};function R4(V){let t=Math.max(...V.map(e=>e.length)),C=new f2(t,V.length);return V.forEach((e,H)=>{for(let r=0;r<e.length;r++)e[r]==="#"&&C.set(r,H)}),C}var F8={w:18,h:24,v:5,b:4,mid:9,gap:4,flag:4},D8={w:12,h:16,v:3,b:3,mid:6,gap:3,flag:2};function st(V,t){let{w:C,h:e,v:H,b:r,mid:L}=V,i=[0,0,C,r],o=[0,L,C,r],a=[0,e-r,C,r],M=[0,0,H,e],n=[C-H,0,H,e],s=[0,0,H,L+r],d=[C-H,0,H,L+r],l=[0,L,H,e-L],A=[C-H,L,H,e-L],v=C,h;switch(t){case"0":h=[i,a,M,n];break;case"1":v=V.flag+H,h=[[V.flag,0,H,e],[0,0,V.flag,r]];break;case"2":h=[i,d,o,l,a];break;case"3":h=[i,n,[H,L,C-H,r],a];break;case"4":h=[s,o,[C-H,r,H,e-r]];break;case"5":h=[i,s,o,A,a];break;case"6":h=[i,M,o,A,a];break;case"7":h=[i,n,[0,0,H,L]];break;case"8":h=[i,o,a,M,n];break;case"9":h=[i,s,n,o,a];break;case".":v=H,h=[[0,e-r,H,r]];break;case":":v=H-1,h=[[0,L-r-1,H-1,r],[0,e-r*2-1,H-1,r]];break;case"-":v=Math.round(C*.72),h=[[0,L,v,r]];break;case"+":{v=Math.round(C*.72);let f=Math.round((v-H)/2);h=[[0,L,v,r],[f,L-r,H,r*3]];break}case" ":h=[];break;case"\xB0":return R4([".#######.","#########","#########","###...###","###...###","#########","#########",".#######."]);default:return}let u=new f2(v,e);for(let[f,p,m,y]of h)u.rect(f,p,m,y);return u}var dt={a:"3:.#####.|.....##*2|.######|##...##*2|.######",b:"0:##.....*3|######.|##...##*5|######.",c:"3:.#####|##....*5|.#####",d:"0:.....##*3|.######|##...##*5|.######",e:"3:.#####.|##...##*2|#######|##.....*2|.######",f:"0:..####|.##...*2|#####.|.##...*6",g:"3:.######|##...##*5|.######|.....##*2|.#####.",h:"0:##.....*3|######.|##...##*6",i:"1:##|..|##*7",j:"1:..##|....|..##*9|###.",k:"0:##.....*3|##...##|##..##.|##.##..|####...|##.##..|##..##.|##...##",l:"0:##*10",m:"3:#########.|##..##..##*6",n:"3:######.|##...##*6",o:"3:.#####.|##...##*5|.#####.",p:"3:######.|##...##*5|######.|##.....*3",q:"3:.######|##...##*5|.######|.....##*3",r:"3:######|##..##|##....*5",s:"3:.######|##.....*2|.#####.|.....##*2|######.",t:"0:.##...*3|#####.|.##...*5|..####",u:"3:##...##*6|.######",v:"3:##...##*4|.##.##.*2|..###..",w:"3:##......##*2|##..##..##*4|.########.",x:"3:##...##*2|.##.##.|..###..|.##.##.|##...##*2",y:"3:##...##*6|.######|.....##*2|.#####.",z:"3:#######|.....##|....##.|..###..|.##....|##.....|#######",A:"0:.#####.|##...##*3|#######|##...##*5",B:"0:######.|##...##*3|######.|##...##*4|######.",C:"0:.######|##.....*8|.######",D:"0:######.|##...##*8|######.",E:"0:#######|##.....*3|######.|##.....*4|#######",F:"0:#######|##.....*3|######.|##.....*5",G:"0:.######|##.....*3|##..###|##...##*4|.######",H:"0:##...##*4|#######|##...##*5",I:"0:######|..##..*8|######",J:"0:.....##*8|##...##|.#####.",K:"0:##...##|##..##.|##.##..|####...|###....|####...|##.##..|##..##.|##...##*2",L:"0:##.....*9|#######",M:"0:###....###|####..####|##.####.##|##..##..##|##......##*6",N:"0:##....##|###...##|####..##|##.##.##|##..####|##...###|##....##*4",O:"0:.#####.|##...##*8|.#####.",P:"0:######.|##...##*3|######.|##.....*5",Q:"0:.#####.|##...##*6|##.#.##|##..##.|.###.##",R:"0:######.|##...##*3|######.|##.##..|##..##.|##...##*3",S:"0:.######|##.....*3|.#####.|.....##*4|######.",T:"0:########|...##...*9",U:"0:##...##*9|.#####.",V:"0:##...##*6|.##.##.*2|..###..*2",W:"0:##......##*4|##..##..##*4|##.####.##|.###..###.",X:"0:##...##*2|.##.##.*2|..###..*2|.##.##.*2|##...##*2",Y:"0:##....##*2|.##..##.*2|..####..|...##...*5",Z:"0:#######|.....##|....##.*2|...##..|..##...|.##....*2|##.....|#######","(":"0:.##|##.*10|.##",")":"0:##.|.##*10|##.","%":"0:###....##|#.#...##.|###...##.|.....##..|....##...|...##....|..##.....|.##...###|.##...#.#|##....###",".":"8:##*2",":":"3:##*2|..*3|##*2","-":"6:#####","+":"4:..##..*2|######|..##..*2","/":"0:....##*2|...##.*2|..##..*2|.##...*2|##....*2"," ":"0:...."},lt=13,k4=new Map;function O8(V){if(k4.has(V))return k4.get(V);let t=dt[V],C;if(t){let[e,H]=t.split(":"),r=[];for(let i of H.split("|")){let[o,a]=i.split("*");for(let M=0;M<Number(a??1);M++)r.push(o)}let L=r[0].length;C=new f2(L,lt),r.forEach((i,o)=>{for(let a=0;a<i.length;a++)i[a]==="#"&&C.set(a,Number(e)+o)})}return k4.set(V,C),C}var T4=new Map;function E8(V,t){if(V==="small")return O8(t)??O8(t.toLowerCase());let C=`${V}${t}`;return T4.has(C)||T4.set(C,st(V==="big"?F8:D8,t)),T4.get(C)}function I8(V){return V==="big"?F8.gap:V==="med"?D8.gap:2}function P4(V,t){let C=0,e=0;for(let H of t){let r=E8(V,H);r&&(C+=r.w,e++)}return e?C+I8(V)*(e-1):0}function N8(V,t,C,e,H){let r=I8(t),L=e;for(let i of C){let o=E8(t,i);o&&(V.blit(o,L,H),L+=o.w+r)}return L-r}function v2(V,t,C,e,H,r){let L=P4(t,C),i=r==="left"?e:r==="center"?Math.round(e-L/2):e-L;N8(V,t,C,i,H)}function $0(V,t,C,e=V/2,H=t/2){let r=new f2(V,t);for(let L=0;L<t;L++)for(let i=0;i<V;i++){let o=(i+.5-e)*x2,a=(L+.5-H)*b5;C(o,a)&&r.set(i,L)}return r}function pt(V,t,C,e,H,r){let L=H-C,i=r-e,o=Math.max(0,Math.min(1,((V-C)*L+(t-e)*i)/(L*L+i*i)));return Math.hypot(V-C-o*L,t-e-o*i)}function k8(V,t,C,e){return(H,r)=>{let L=Math.hypot(H,r);if(L<=V)return!0;if(L<t||L>C)return!1;for(let i=0;i<8;i++){let o=i*Math.PI/4,a=Math.cos(o),M=Math.sin(o);if(pt(H,r,a*t,M*t,a*C,M*C)<=e/2)return!0}return!1}}function At(V=1){let t=[[-.6,-1.9,5],[-5.7,1.1,3],[4.5,.2,3.9]];return(C,e,H=0)=>{if(C/=V,e/=V,e>4.1+H)return!1;for(let[r,L,i]of t)if(Math.hypot(C-r,e-L)<=i+H)return!0;return e>=.9-H&&C>=-5.7&&C<=4.5}}var _0=50,O0=40,T8=new Map;function mt(V){let t=T8.get(V);if(t)return t;let C=At(),e;switch(V){case"clear":e=$0(_0,O0,k8(4.1,6.1,8.9,1.15),25,18);break;case"partly":{let H=k8(3.4,5,7.3,1);e=$0(_0,O0,(r,L)=>{let i=r-2.9,o=L-3.6;return C(i,o)?!0:C(i,o,.9)?!1:H(r+4.6,L+3.5)},25,17);break}case"cloudy":e=$0(_0,O0,(H,r)=>C(H,r),25,20);break;case"rain":case"thunder":case"snow":{if(e=$0(_0,O0,(H,r)=>C(H,r),25,13),V==="rain"||V==="thunder"){let H=V==="rain"?[-7,-2.5,2,6.5]:[-8,6.5];for(let r of H)for(let L=0;L<5;L++){let i=22+L*3+(r>0?1:0),o=25+r/x2-L*1.4;e.set(o,i),e.set(o-.6,i+1)}}if(V==="thunder"){let H=[[-.2,-.8],[2.6,-.8],[1,2.9],[3,2.9],[-2.4,9.6],[-.9,4.6],[-2.8,4.6]],r=(L,i)=>{let o=!1;for(let a=0,M=H.length-1;a<H.length;M=a++){let[n,s]=H[a],[d,l]=H[M];s>i!=l>i&&L<(d-n)*(i-s)/(l-s)+n&&(o=!o)}return o};e.blit($0(_0,O0,r,25,20),0,0)}if(V==="snow"){let H=[[13,25],[24,24],[35,25],[18,31],[30,32],[12,36],[23,37],[36,36]];for(let[r,L]of H)e.set(r,L),e.set(r-1,L),e.set(r+1,L),e.set(r,L-1),e.set(r,L+1)}break}}return T8.set(V,e),e}var P8=R4(["...#########...##...",".############.####..","#############.#####.","#############..####.",".###.....####.####..","..........###..##..."]);function ct(V){let t=new f2(V.w,V.h);for(let C=0;C<V.h;C++)for(let e=0;e<V.w;e++)V.get(e,C)&&t.set(e,V.h-1-C);return t}var R8=R4(["##############..","##..........##..","##..........####","##..........####","##..........##..","##############.."]);function D3(V,t){if(t==="kg")return(Math.round(V*10)/10).toFixed(1);let C=t==="st"?V*14:V,e=Math.round(C*5)/5;if(t==="lb")return e.toFixed(1);let H=Math.floor(e/14+1e-6),r=e-H*14;return`${H}:${r<9.95?" ":""}${r.toFixed(1)}`}var B8=V=>V==="st"?"st lb":V;function B4(V,t){switch(V.clear(),t.kind){case"weight":{t.name&&N8(V,"small",t.name,1,2),v2(V,"small",B8(t.unit),64,2,"center"),t.digits!==void 0&&v2(V,"big",t.digits,P4("big",t.digits)>110?127:111,23,"right"),t.battery==="low"?V.blit(R8,1,55):t.battery==="low-off"&&(V.blit(R8,1,55),V.rect(4,57,3,2));break}case"value":v2(V,"small",t.label,64,2,"center"),v2(V,"big",t.value??"--.-",64,23,"center");break;case"trend":v2(V,"small",B8(t.unit),64,2,"center"),t.delta&&v2(V,"med",t.delta,126,17,"right"),ut(V,t.points,t.unit);break;case"steps":{V.blit(P8,62,2),V.blit(ct(P8),46,10);let C=t.steps===void 0?"----":String(Math.max(0,Math.round(t.steps))),e=P4("big",C)<=124;v2(V,e?"big":"med",C,64,e?23:27,"center");let H=22,r=84,L=t.steps===void 0?0:Math.max(0,Math.min(1,t.steps/Math.max(1,t.goal))),i=Math.round(r*L);V.rect(H,54,r,1),V.rect(H,52,i,5);break}case"weather":t.slots.forEach((C,e)=>{let H=e===0?32:96;V.blit(mt(C.icon),H-25,0),C.temp!==void 0&&v2(V,"med",`${Math.round(C.temp)}\xB0`,H,46,"center")});break}}function ut(V,t,C){let e=t.length;if(!e)return;let H=35,r=56,L=Math.min(...t),i=Math.max(...t),o=C==="kg"?1:2;if(i-L<o){let s=(i+L)/2;L=s-o/2,i=s+o/2}let a=e>1?119/(e-1):0,M=t.map((s,d)=>Math.round(e>1?1+d*a:61)),n=t.map(s=>Math.round(r-(s-L)/(i-L)*(r-H)));for(let s=0;s+1<e;s++){let d=(M[s]+3)*x2,l=(n[s]+2)*b5,A=(M[s+1]+3)*x2,v=(n[s+1]+2)*b5,h=Math.hypot(A-d,v-l),u=Math.max(1,Math.round(h/1.3));for(let f=1;f<u;f++){let p=Math.round((d+(A-d)*f/u)/x2-.5),m=Math.round((l+(v-l)*f/u)/b5-.5),y=(w,S)=>p>=w-1&&p<=w+6&&m>=S-1&&m<=S+4;y(M[s],n[s])||y(M[s+1],n[s+1])||V.set(p,m)}}for(let s=0;s<e;s++)V.rect(M[s],n[s],6,4)}function G8(V,t,C){let e="";for(let H=0;H<64;H++){let r=0;for(;r<128;){let L=V[H*128+r];if(L>t&&L<=C){let i=r+1;for(;i<128;){let o=V[H*128+i];if(!(o>t&&o<=C))break;i++}e+=`M${r} ${H}h${i-r}v1h${r-i}z`,r=i}else r++}}return e}var W8={w:1247,h:1123},$5=[560,400],H5=325,vt=15,X=H5/2,z8={w:4.3},U8={y:152.5,h:20},w5={r:46.5/2},e5={x:X-66.5/2,y:16.3,w:66.5,h:44,r:2},q8={x:X-61/2,y:e5.y+(e5.h-41)/2},F4={y:308.3,w:27.5,size:7},K8=360/H5,xt=$5[0]-360-16,ft=20,Q8={black:{glass:[[0,"#55627a"],[.42,"#4b5668"],[.6,"#3f4858"],[.8,"#2f3542"],[1,"#1d212a"]],strip:["#000",.55],window:"#0b0c0e",logo:"#7f848d",rim:"#14171b",hairline:["rgba(235,240,246,0.85)","rgba(200,208,218,0.35)"],sheen:1},white:{glass:[[0,"#f0f1f3"],[.5,"#eaebed"],[1,"#dfe0e3"]],strip:["#fff",.5],window:"#060606",logo:"#9d9d9d",rim:"#b4b8bd",hairline:["rgba(255,255,255,0.95)","rgba(255,255,255,0.6)"],sheen:.55}},E3=(V=0)=>{let t=vt-V,C=V,e=H5-V;return`M${C+t} ${C}H${e-t}A${t} ${t} 0 0 1 ${e} ${C+t}V${e-t}A${t} ${t} 0 0 1 ${e-t} ${e}H${C+t}A${t} ${t} 0 0 1 ${C} ${e-t}V${C+t}A${t} ${t} 0 0 1 ${C+t} ${C}Z`};function ht(){let V=[],C=w5.r+.2;for(let e=0;e<120;e++){let H=e/120*Math.PI*2,r=(e+1.6)/120*Math.PI*2,L=(H+r)/2,i=166+50*Math.cos(3*(L-15*Math.PI/180))+6*Math.cos(L-.9),o=Math.round(Math.max(0,Math.min(255,i))),a=`M${X} ${X}L${(X+C*Math.cos(H)).toFixed(2)} ${(X+C*Math.sin(H)).toFixed(2)}A${C} ${C} 0 0 1 ${(X+C*Math.cos(r)).toFixed(2)} ${(X+C*Math.sin(r)).toFixed(2)}Z`;V.push([a,`rgb(${o},${o},${Math.max(0,o-3)})`])}return V}var gt=ht(),Zt=Array.from({length:46},(V,t)=>{let C=1.2+t*.48,e=Math.sin(t*12.9898)*43758.5453,H=e-Math.floor(e);return{r:C,light:H>.5,o:.03+H*.05}});function St(V){let t=C=>`url(#${V(C)})`;return x`
    <!-- the disc stands a little proud of the glass -->
    <circle cx=${X+.5} cy=${X+1.3} r=${w5.r+.4} fill="#000" opacity="0.45" filter=${t("discShadow")} />
    <g clip-path=${t("discClip")}>
      ${gt.map(([C,e])=>x`<path d=${C} fill=${e} />`)}
      ${Zt.map(C=>x`<circle cx=${X} cy=${X} r=${C.r} fill="none" stroke=${C.light?"#fff":"#000"} stroke-opacity=${C.o.toFixed(3)} stroke-width="0.22" />`)}
      <circle cx=${X} cy=${X} r=${w5.r} fill=${t("discDome")} />
    </g>
    <!-- turned edge: dark where it faces away from the light, bright where it catches it -->
    <circle cx=${X} cy=${X} r=${w5.r-.3} fill="none" stroke=${t("discRim")} stroke-width="0.7" />
    <circle cx=${X} cy=${X} r=${w5.r-.05} fill="none" stroke="#2a2d31" stroke-opacity="0.55" stroke-width="0.18" />`}function yt(V,t){let C=r=>`url(#${t(r)})`,e=V.lcdStyle==="render",H=e?"#ffffff":"#eef5ff";return x`
    <g class="lcd" transform=${`translate(${q8.x} ${q8.y}) scale(${x2} ${b5})`}>
      <!-- the panel itself, dark without its backlight -->
      <rect width=${128} height=${64} fill=${e?"#0d0d0d":"#0e1014"} />
      <g class="lcd-bl" opacity="0">
        ${e?null:x`<rect width=${128} height=${64} fill=${C("backlight")} />`}
        <g filter=${e?"none":C("glow")}>
          <path class="lcd-l1" d="" fill=${H} fill-opacity="0.18" />
          <path class="lcd-l2" d="" fill=${H} fill-opacity="0.45" />
          <path class="lcd-l3" d="" fill=${H} fill-opacity="0.72" />
          <path class="lcd-l4" d="" fill=${H} />
        </g>
        ${e?null:x`<rect class="lcd-grid" width=${128} height=${64} fill=${C("grid")} opacity="0" />`}
      </g>
    </g>`}function j8(V,t){let C=a=>`${t}-${a}`,e=a=>`url(#${C(a)})`,H=Q8[V.finish]??Q8.black,r=E3(),L=V.dark?.62:.34,i=x`
    ${V.trace?null:x`
        <!-- floor shadow: a wide soft one and a tight contact line under the bevel -->
        <path d=${E3(-1)} transform="translate(0 7)" fill="#000" opacity=${L} filter=${e("shadowWide")} />
        <path d=${r} transform="translate(0 1.6)" fill="#000" opacity=${L+.1} filter=${e("shadowTight")} />`}

    <!-- tempered glass -->
    <path d=${r} fill=${e("glass")} />
    <path d=${r} fill=${e("falloff")} />
    <g clip-path=${e("glassClip")}>
      <!-- matte strips printed under the glass -->
      <rect x=${X-z8.w/2} y="0" width=${z8.w} height=${H5} fill=${H.strip[0]} opacity=${H.strip[1]} />
      <rect x="0" y=${U8.y} width=${H5} height=${U8.h} fill=${H.strip[0]} opacity=${H.strip[1]} />
    </g>

    <!-- display window -->
    <rect x=${e5.x} y=${e5.y} width=${e5.w} height=${e5.h} rx=${e5.r} fill=${H.window} />
    ${yt(V,C)}

    <!-- logotype, printed over the strip -->
    <text x=${X} y=${F4.y} text-anchor="middle" textLength=${F4.w} lengthAdjust="spacingAndGlyphs"
      font-family="'Montserrat','Avenir Next','Avenir','Century Gothic','Helvetica Neue',Arial,sans-serif"
      font-size=${F4.size} font-weight="400" fill=${H.logo}>withings</text>

    ${St(C)}

    <!-- the glass surface: a restrained sheen over everything under it -->
    <path d=${r} fill=${e("sheen")} opacity=${H.sheen} />
    <!-- polished bevel: a dark outer rim and a light hairline just inside it -->
    <path d=${E3(.35)} fill="none" stroke=${H.rim} stroke-width="0.7" />
    <path d=${E3(1.05)} fill="none" stroke=${e("hairline")} stroke-width="0.55" />`,o=`translate(141 146) scale(${967.5/H5} ${957.5/H5})`;return c`<svg viewBox=${V.trace?`0 0 ${W8.w} ${W8.h}`:`0 0 ${$5[0]} ${$5[1]}`}
    preserveAspectRatio="xMidYMid meet" role="img" aria-label="Withings Body+ scale, seen from above">
    <defs>
      <linearGradient id=${C("glass")} x1="0" x2="0" y1="0" y2="1">
        ${H.glass.map(([a,M])=>x`<stop offset=${a} stop-color=${M} />`)}
      </linearGradient>
      <!-- slightly darker towards the sides, as under a broad overhead light -->
      <radialGradient id=${C("falloff")} cx="0.5" cy="0.3" r="0.85">
        <stop offset="0.55" stop-color="#000" stop-opacity="0" />
        <stop offset="1" stop-color="#000" stop-opacity=${V.finish==="white"?.05:.18} />
      </radialGradient>
      <linearGradient id=${C("sheen")} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity="0.12" />
        <stop offset="0.22" stop-color="#fff" stop-opacity="0.05" />
        <stop offset="0.3" stop-color="#fff" stop-opacity="0.02" />
        <stop offset="0.34" stop-color="#fff" stop-opacity="0.06" />
        <stop offset="0.4" stop-color="#fff" stop-opacity="0" />
        <stop offset="1" stop-color="#fff" stop-opacity="0" />
      </linearGradient>
      <linearGradient id=${C("hairline")} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color=${H.hairline[0]} />
        <stop offset="1" stop-color=${H.hairline[1]} />
      </linearGradient>
      <radialGradient id=${C("discDome")} cx="0.42" cy="0.38" r="0.7">
        <stop offset="0" stop-color="#fff" stop-opacity="0.1" />
        <stop offset="0.7" stop-color="#fff" stop-opacity="0" />
        <stop offset="1" stop-color="#000" stop-opacity="0.08" />
      </radialGradient>
      <linearGradient id=${C("discRim")} x1="0.15" y1="0.1" x2="0.85" y2="0.9">
        <stop offset="0" stop-color="#7d8186" />
        <stop offset="0.5" stop-color="#b9bdc2" />
        <stop offset="1" stop-color="#f2f4f6" />
      </linearGradient>
      <!-- LED edge-lit backlight: a little brighter below centre, indigo towards the edges -->
      <radialGradient id=${C("backlight")} cx="0.5" cy="0.62" r="0.78">
        <stop offset="0" stop-color="#4f74e4" />
        <stop offset="0.65" stop-color="#4463d4" />
        <stop offset="1" stop-color="#3a4cb2" />
      </radialGradient>
      <!-- the gaps between dots, visible once the dots are big enough to resolve -->
      <pattern id=${C("grid")} width="1" height="1" patternUnits="userSpaceOnUse">
        <rect width="1" height="0.13" fill="#17206a" fill-opacity="0.55" />
        <rect width="0.13" height="1" fill="#17206a" fill-opacity="0.55" />
      </pattern>
      <filter id=${C("glow")} x="-10%" y="-20%" width="120%" height="140%">
        <feGaussianBlur stdDeviation="0.45 0.35" result="b" />
        <feComponentTransfer in="b" result="bb"><feFuncA type="linear" slope="0.8" /></feComponentTransfer>
        <feMerge><feMergeNode in="bb" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
      <filter id=${C("shadowWide")} x="-15%" y="-15%" width="130%" height="130%"><feGaussianBlur stdDeviation="7" /></filter>
      <filter id=${C("shadowTight")} x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="1.6" /></filter>
      <filter id=${C("discShadow")} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="0.9" /></filter>
      <clipPath id=${C("glassClip")}><path d=${r} /></clipPath>
      <clipPath id=${C("discClip")}><circle cx=${X} cy=${X} r=${w5.r} /></clipPath>
    </defs>
    <g transform=${V.trace?o:`translate(${xt} ${ft}) scale(${K8})`}>${i}</g>
  </svg>`}function Y8(V,t){let C=e=>V.querySelector(e);C(".lcd-bl")?.setAttribute("opacity",t.backlight.toFixed(3)),C(".lcd-grid")?.setAttribute("opacity",t.grid.toFixed(2)),t.paths.forEach((e,H)=>C(`.lcd-l${H+1}`)?.setAttribute("d",e))}function X8(V){let t=V.querySelector(".stage > svg");if(!t)return 0;let C=t.getBoundingClientRect().width,e=typeof devicePixelRatio=="number"?devicePixelRatio:1;return C/$5[0]*K8*x2*e}var t5="demo_withings_account",J8="demo_withings_bodyplus",CC="demo_met_home",bt="weather.forecast_home",s1="sensor.withings_",wt=`${s1}weight`,$t="sensor.body_battery",eC=.45359237;function r2(V){let t=Math.sin(V*12.9898+78.233)*43758.5453;return t-Math.floor(t)}var V2=V=>(Math.round(V*100)/100).toFixed(2);function HC(V,t){let C=V*t/100,e=V-C,H=.049*e;return{fat:C,lean:e,bone:H,muscle:e-H,water:.728*e}}function _t(V){let t=[],C=new Date(V);C.setHours(0,0,0,0);for(let e=60;e>=0;e--){if(e>0&&r2(e*3.1)<.16)continue;let H=C.getTime()-e*864e5+(6.5+r2(e*7.7)*1.4)*36e5;if(H>V-15*6e4)continue;let r=72.43+e*.03+(r2(e*1.37)-.5)*.55+Math.sin(e/6)*.18;t.push({t:H,kg:Math.round(r*100)/100})}return t}function Ot(V,t,C,e){let H=[],r=Math.ceil(t/36e5)*36e5,L=0,i;for(let o=r;o+36e5<=C;o+=36e5){for(;L<V.length&&V[L].t<=o;)i=V[L++].kg;if(i===void 0)continue;let a=i,M=i,n=0,s=o,d=i;for(;L<V.length&&V[L].t<o+36e5;)n+=d*(V[L].t-s),s=V[L].t,d=V[L].kg,a=Math.min(a,d),M=Math.max(M,d),L++;n+=d*(o+36e5-s),i=d,H.push({start:o,end:o+36e5,mean:e(n/36e5),min:e(a),max:e(M)})}return H}function kt(V){let t=[],C=Math.floor(V/36e5)*36e5;for(let e=0;e<48;e++){let H=new Date(C+e*36e5),r=H.getHours(),L=52+9*Math.sin((r-9)/24*2*Math.PI)+(r2(e)-.5)*2,i=r>=6&&r<12?r<9?"cloudy":"partlycloudy":r>=12&&r<19?"sunny":"clear-night";t.push({datetime:H.toISOString(),condition:i,temperature:Math.round(L),precipitation_probability:5,humidity:60})}return t}function tC(V={}){let t=V.unit??"kg",C=h=>t==="lb"?h/eC:h,e=Date.now(),H=_t(e),r=H[H.length-1].kg,L=19.2,i=HC(r,L),o=W(t5,"Withings","","Withings",{model:null,identifiers:[["withings","12345678"]]}),a=W(J8,"Withings","Body+","Body+",{via_device_id:t5,identifiers:[["withings","f998be4b9ccc9e136fd8cd8e8e344c31ec3b271d"]]}),M=W(CC,"Met.no","Forecast","Forecast Home",{entry_type:"service"}),n=(h,u,f,p,m={})=>({entity_id:`${s1}${h}`,state:V2(C(f)),attributes:{friendly_name:`Withings ${u}`,unit_of_measurement:t,device_class:"weight",state_class:"measurement",...m},reg:{device_id:t5,translation_key:p}}),s=[n("weight","Weight",r),n("fat_mass","Fat mass",i.fat,"fat_mass"),n("fat_free_mass","Fat free mass",i.lean,"fat_free_mass"),n("muscle_mass","Muscle mass",i.muscle,"muscle_mass"),n("bone_mass","Bone mass",i.bone,"bone_mass"),n("hydration","Hydration",i.water,"hydration"),n("weight_goal","Weight goal",70,"weight_goal"),{entity_id:`${s1}fat_ratio`,state:V2(L),attributes:{friendly_name:"Withings Fat ratio",unit_of_measurement:"%",state_class:"measurement"},reg:{device_id:t5,translation_key:"fat_ratio"}},{entity_id:`${s1}height`,state:"1.78",attributes:{friendly_name:"Withings Height",unit_of_measurement:"m",device_class:"distance",state_class:"measurement"},reg:{device_id:t5,translation_key:"height"}},{entity_id:`${s1}steps_today`,state:"6412",attributes:{friendly_name:"Withings Steps today",unit_of_measurement:"steps",state_class:"total"},reg:{device_id:t5,translation_key:"activity_steps_today"}},{entity_id:`${s1}step_goal`,state:"10000",attributes:{friendly_name:"Withings Step goal",unit_of_measurement:"steps",state_class:"measurement"},reg:{device_id:t5,translation_key:"step_goal"}},{entity_id:$t,state:"high",attributes:{friendly_name:"Body+ Battery",device_class:"enum",options:["low","medium","high"]},reg:{device_id:J8,translation_key:"battery"}},{entity_id:bt,state:"partlycloudy",attributes:{friendly_name:"Forecast Home",temperature:51,temperature_unit:"\xB0F",humidity:62,supported_features:3},reg:{device_id:CC,platform:"met"}}],d=0,l=V.firstWeighIn??6,A=6412,v=0;return{platform:"withings",device:a,extraDevices:[o,M],entities:s,tick(h,u){d+=u,A+=u*(.6+r2(Math.floor(d))*1.6),h.set(`${s1}steps_today`,String(Math.round(A))),l>0&&d>=l&&(l=d+70+r2(++v)*30,r=Math.round((r-.04+(r2(v*5.3)-.5)*.5)*100)/100,L=Math.round((L-.03+(r2(v*9.1)-.5)*.4)*100)/100,Tt((f,p)=>h.set(f,p),r,L,C),H.push({t:Date.now(),kg:r}))},ws(h,u){if(u.type==="recorder/statistics_during_period"){let f=new Date(u.start_time).getTime(),p={};for(let m of u.statistic_ids)if(m===wt){let y=u.units?.mass==="lb"?w=>w/eC:w=>w;p[m]=Ot(H,f,Date.now(),y)}else if(m===`${s1}steps_today`){let y=[],w=new Date(f);w.setHours(0,0,0,0);for(let S=w.getTime();S<Date.now();S+=864e5){let _=S+864e5>Date.now();y.push({start:S,end:S+864e5,change:_?A:Math.round(6200+r2(S/864e5)*5200)})}p[m]=y}return Object.keys(p).length?p:void 0}if(u.type==="call_service"&&u.domain==="weather"&&u.service==="get_forecasts"){if(u.service_data?.type!=="hourly")throw new Error("not supported");let f=[].concat(u.target?.entity_id??[])[0];return{context:{id:"demo"},response:{[f]:{forecast:kt(Date.now())}}}}}}}function Tt(V,t,C,e){let H=HC(t,C);V(`${s1}weight`,V2(e(t))),V(`${s1}fat_ratio`,V2(C)),V(`${s1}fat_mass`,V2(e(H.fat))),V(`${s1}fat_free_mass`,V2(e(H.lean))),V(`${s1}muscle_mass`,V2(e(H.muscle))),V(`${s1}bone_mass`,V2(e(H.bone))),V(`${s1}hydration`,V2(e(H.water)))}var Pt=["fat","water","bone","muscle","weather","trend","steps"],a1={on:.35,settle:1.55,blink:1.8,blinkLen:.22,weight:4.6,screen:2.6,off:.9},Rt=.035,Bt=.06,D4=[.52,.48],Ft="\xA0",V5={kg:1,g:.001,lb:.45359237,oz:.028349523,st:6.35029318},VC={m:1,cm:.01,mm:.001,in:.0254,ft:.3048},E4={sunny:"clear","clear-night":"clear",partlycloudy:"partly",cloudy:"cloudy",fog:"cloudy",windy:"cloudy","windy-variant":"cloudy",exceptional:"cloudy",rainy:"rain",pouring:"rain",hail:"rain",lightning:"thunder","lightning-rainy":"thunder",snowy:"snow","snowy-rainy":"snow"},Dt={clear:1,partly:1.1,cloudy:1.2,rain:1.6,snow:1.7,thunder:2},_5=["withings"],U1=(V,t)=>({domains:["sensor"],platforms:_5,keys:V,patterns:[t]});function Et(V){let t=Math.sin(V*12.9898+78.233)*43758.5453;return t-Math.floor(t)}var It=V=>1-Math.pow(1-Math.max(0,Math.min(1,V)),3),Nt=V=>{let t=Math.max(0,Math.min(1,V));return t*t*(3-2*t)},N3=class N3 extends U{constructor(){super(...arguments);this.primaryRole="weight";this.viewBox=$5;this.defaultName="Withings Body+";this.roleSpecs={fat_ratio:{...U1(["fat_ratio"],/fat_ratio$/),units:["%"]},fat_mass:U1(["fat_mass"],/(^|_)fat_mass$/),fat_free_mass:U1(["fat_free_mass"],/fat_free_mass$/),muscle_mass:U1(["muscle_mass"],/(^|_)muscle_mass$/),bone_mass:U1(["bone_mass"],/bone_mass$/),hydration:U1(["hydration"],/hydration$/),height:U1(["height"],/(^|_)height$/),steps:U1(["activity_steps_today"],/steps_today$/),step_goal:U1(["step_goal"],/step_goal$/),weight_goal:U1(["weight_goal"],/weight_goal$/),battery:{domains:["sensor"],platforms:_5,keys:["battery"],patterns:[/battery$/]},weight:{domains:["sensor"],platforms:_5,deviceClasses:["weight"],patterns:[/(^|_)weight$/],names:[/\bweight$/i],units:Object.keys(V5),filter:C=>!C.reg?.translation_key}};this.statsAt=0;this.statsSig="";this.session=[];this.target=new F3;this.level=new Float32Array(8192);this.backlight=0;this.paths=["","","",""];this.grid=0;this.settling=!1;this.screenKey=""}static getConfigElement(){return document.createElement("withings-body-plus-card-editor")}static getStubConfig(C){return m1(C,_5,e=>e.model==="body+"||/\bbody\+/.test(e.name))}getCardSize(){return 8}demoFixture(){return tC()}hasPower(){return!1}isOn(){return!!this.seq}defaultDevice(C){let e=Y1(C,_5,r=>r.model==="body+")[0];return e||Object.values(C.entities??{}).find(r=>r.platform==="withings"&&r.entity_id.startsWith("sensor.")&&/_weight$/.test(r.entity_id)&&!r.translation_key)?.device_id}extraCandidates(C){let e=this.deviceId?C.devices?.[this.deviceId]:void 0;if(!e)return[];if(e.via_device_id&&C.devices?.[e.via_device_id])return Z1(C,e.via_device_id);let H=this.scaleFor(C,e.id);return H?Z1(C,H):[]}scaleFor(C,e){let H=Y1(C,_5,()=>!0),r=H.filter(i=>C.devices?.[i]?.via_device_id===e),L=i=>/^body/i.test(C.devices?.[i]?.model??"");return r.find(L)??H.find(i=>(C.devices?.[i]?.model??"").toLowerCase()==="body+")}accountDevice(){let C=this.eid("weight");return C?this.h?.entities?.[C]?.device_id:void 0}weatherId(){return this._config?.weather||this._config?.entities?.weather||void 0}unitOf(C){return this.ent(C)?.attributes.unit_of_measurement}massUnit(){let C=this.unitOf("weight");return C&&V5[C]?C:"kg"}lcdUnit(){let C=this.massUnit();return C==="lb"||C==="st"?C:"kg"}toLcd(C,e=this.lcdUnit()){return C*V5[this.massUnit()]/V5[e]}weight(){return this.num("weight")}mass(C){let e=this.num(C),H=V5[this.unitOf(C)??"kg"],r=V5[this.massUnit()];return e===void 0||!H||!r?void 0:e*H/r}fatPct(){let C=this.num("fat_ratio");if(C!==void 0)return C;let e=this.mass("fat_mass"),H=this.weight();return e!==void 0&&H?e/H*100:void 0}waterPct(){let C=this.mass("hydration"),e=this.weight();return C!==void 0&&e?C/e*100:void 0}bmi(){let C=this.weight(),e=this.num("height"),H=VC[this.unitOf("height")??"m"];if(C===void 0||e===void 0||!H)return;let r=e*H;return r>.5?C*V5[this.massUnit()]/(r*r):void 0}stepGoal(){return this.num("step_goal")??1e4}batteryLow(){return this.st("battery")==="low"}shortname(){let C=this._config?.shortname?.trim();if(C)return C.slice(0,3);let e=this.accountDevice(),H=e?this.h?.devices?.[e]:void 0,r=(H?.name_by_user||H?.name||"").trim(),L=r&&!/^withings\b/i.test(r)?r:this.h?.user?.name;if(!L)return;let i=L.normalize("NFD").replace(new RegExp("\\p{M}","gu"),"").replace(/[^A-Za-z ]+/g," ").trim().split(/\s+/).filter(Boolean);if(!i.length)return;let o=i.length>1?i[0][0]+i[i.length-1].slice(0,2):i[0].slice(0,3);return o.charAt(0).toUpperCase()+o.slice(1).toLowerCase()}static levelsFrom(C){let e=[],H,r;for(let L of C){let i=typeof L.mean=="number"?L.mean:void 0;if(i===void 0)continue;let o=typeof L.min=="number"?L.min:i;if((typeof L.max=="number"?L.max:i)-o>.001){r??=L.start;continue}(H===void 0||Math.abs(i-H)>.001)&&(e.push({t:r??L.start,v:i,precise:!1}),H=i),r=void 0}return e}history(){let C=[...this.levels??[]],e=.004;for(let L of this.session){let i=C[C.length-1];(!i||L.t>i.t&&(Math.abs(L.v-i.v)>e||L.t-i.t>36e5))&&C.push(L)}let H=this.weight(),r=this.ent("weight");if(H!==void 0&&r){let L=Date.parse(r.last_changed),i=C[C.length-1];!i||Math.abs(i.v-H)>e?C.push({t:Number.isFinite(L)?L:Date.now(),v:H,precise:!0}):!i.precise&&Number.isFinite(L)&&L>=i.t&&L<i.t+36e5&&(C[C.length-1]={...i,t:L,precise:!0})}return C}latest(){let C=this.history();return{at:C[C.length-1],prev:C[C.length-2]}}whenText(C){let e=this.h?.locale?.language||void 0,H=new Date(C.t),r=new Date(C.t);r.setHours(0,0,0,0);let L=Math.round((c1(0).getTime()-r.getTime())/864e5),i;try{i=C.precise?H.toLocaleTimeString(e,{hour:"numeric",minute:"2-digit"}):`~${H.toLocaleTimeString(e,{hour:"numeric"})}`}catch{i=`${H.getHours()}:${String(H.getMinutes()).padStart(2,"0")}`}if(i=i.replace(/\s/g,Ft),L<=0)return`Today, ${i}`;if(L===1)return`Yesterday, ${i}`;try{return L<7?`${H.toLocaleDateString(e,{weekday:"long"})}, ${i}`:H.toLocaleDateString(e,{day:"numeric",month:"short",year:L>300?"numeric":void 0})}catch{return H.toDateString()}}signed(C,e=1){let H=this.fmt(Math.abs(C),e);return C>0?`+${H}`:C<0?`\u2212${H}`:H}willUpdate(C){super.willUpdate(C),this.detectWeighIn(),this.maybeFetchStats()}async maybeFetchStats(){let C=this.h,e=this.eid("weight");if(!C||!e||!C.states[e])return;let H=this.massUnit(),r=this.eid("steps"),L=`${e}|${H}|${r}`;if(!(L===this.statsSig&&Date.now()-this.statsAt<30*6e4)){this.statsSig=L,this.statsAt=Date.now();try{let i=new Date(Date.now()-5184e6),o=await y1(C,[e],i,"hour",["mean","min","max"],30*6e4,{mass:H});if(L!==this.statsSig)return;if(this.levels=N3.levelsFrom(o[e]??[]),r){let a=await y1(C,[r],c1(2),"day",["change"],18e5);if(L!==this.statsSig)return;let M=c1(1).toDateString(),n=(a[r]??[]).find(s=>d2(s.start,C.config.time_zone).toDateString()===M);this.stepsYesterday=typeof n?.change=="number"?n.change:void 0}this.bump()}catch(i){console.debug("[animated-appliances] withings statistics unavailable",i)}}}async fetchForecast(){let C=this.h,e=this.weatherId();if(!(!C||!e||!C.states[e])&&!(this.forecast?.id===e&&Date.now()-this.forecast.at<30*6e4)){for(let H of["hourly","twice_daily","daily"])try{let L=(await C.callWS({type:"call_service",domain:"weather",service:"get_forecasts",service_data:{type:H},target:{entity_id:e},return_response:!0}))?.response?.[e]?.forecast;if(Array.isArray(L)&&L.length){this.forecast={id:e,at:Date.now(),kind:H,list:L};return}}catch{}this.forecast={id:e,at:Date.now(),kind:"none",list:[]}}}weatherSlots(){let C=this.weatherId(),e=C?this.h?.states[C]:void 0;if(!e||!C1(e))return;let r=c1(new Date().getHours()>=19?-1:0),L=r.getTime()+864e5,i=this.forecast?.id===C?this.forecast:void 0,o=n=>{let s=new Map;for(let d of n){let l=E4[d]??"cloudy";s.set(l,(s.get(l)??0)+Dt[l])}return[...s.entries()].sort((d,l)=>l[1]-d[1])[0]?.[0]??"cloudy"},a=n=>Number.isFinite(Number(n))&&n!==null&&n!==""?Number(n):void 0,M=()=>({icon:E4[e.state]??"cloudy",temp:a(e.attributes.temperature)});if(i?.kind==="hourly"){let n=(l,A)=>{let v=i.list.filter(u=>{let f=new Date(u.datetime);return f.getTime()>=r.getTime()&&f.getTime()<L&&f.getHours()>=l&&f.getHours()<A});if(!v.length)return;let h=v.map(u=>a(u.temperature)).filter(u=>u!==void 0);return{icon:o(v.map(u=>u.condition)),temp:h.length?h.reduce((u,f)=>u+f,0)/h.length:void 0}},s=n(6,12)??M(),d=n(12,21)??s;return[s,d]}if(i&&i.list.length){let n=i.list.find(A=>{let v=new Date(A.datetime).getTime();return v>=r.getTime()&&v<L&&A.is_daytime!==!1})??i.list[0],s=a(n.temperature),d=a(n.templow),l=E4[n.condition]??"cloudy";return s!==void 0&&d!==void 0?[{icon:l,temp:d+(s-d)*.45},{icon:l,temp:d+(s-d)*.9}]:[{icon:l,temp:s},{icon:l,temp:s}]}}detectWeighIn(){let C=this.h;if(!C)return;let e=["weight","fat_ratio","fat_mass","muscle_mass","bone_mass","hydration"],H=new Map;for(let o of e){let a=this.eid(o);a&&H.set(a,C.states[a])}let r=this.prevSnap;if(this.prevSnap=H,!r)return;let L=!1;for(let[o,a]of H){let M=r.get(o);if(!a||!M||a===M||!C1(a)||!C1(M)||a.state===M.state||a.attributes.unit_of_measurement!==M.attributes.unit_of_measurement)continue;let n=Date.parse(a.last_changed);Number.isFinite(n)&&Math.abs(Date.now()-n)>30*6e4||(L=!0)}if(!L)return;let i=this.weight();i!==void 0&&(this.session=[...this.session.slice(-7),{t:Date.now(),v:i,precise:!0}]),clearTimeout(this.startTimer),this.startTimer=setTimeout(()=>this.play(!1),900)}screenList(){let C=this._config?.screens;return Array.isArray(C)?C.filter(e=>typeof e=="string"):Pt}buildScreens(C){let e=[],H=C==="st"?"lb":C,r=i=>(Math.round(i*10)/10).toFixed(1),L=i=>{let o=this.mass(i);return o===void 0?void 0:this.toLcd(o,H)};for(let i of this.screenList())switch(i){case"fat":{let o=this.fatPct();o!==void 0&&e.push({kind:"value",label:"fat (%)",value:r(o)});break}case"water":{let o=this.waterPct();o!==void 0&&e.push({kind:"value",label:"water (%)",value:r(o)});break}case"bone":{let o=L("bone_mass");o!==void 0&&e.push({kind:"value",label:`bone (${H})`,value:r(o)});break}case"muscle":{let o=L("muscle_mass");o!==void 0&&e.push({kind:"value",label:`muscle (${H})`,value:r(o)});break}case"bmi":{let o=this.bmi();o!==void 0&&e.push({kind:"value",label:"BMI",value:r(o)});break}case"weather":{let o=this.weatherId();o&&C1(this.h?.states[o])&&e.push("weather");break}case"trend":{let o=this.history().slice(-8);if(o.length>=2){let a=C==="kg"?.1:.2,M=d=>C==="st"?this.toLcd(d,"lb"):this.toLcd(d,C),n=Math.round((M(o[o.length-1].v)-M(o[o.length-2].v))/a)*a,s=Math.abs(n)<1e-6?"0.0":`${n>0?"+":"-"}${Math.abs(n).toFixed(1)}`;e.push({kind:"trend",unit:C,points:o.map(d=>M(d.v)),delta:s})}break}case"steps":{let o=this.stepsYesterday??this.num("steps");o!==void 0&&e.push({kind:"steps",steps:o,goal:this.stepGoal()});break}}return e}play(C){if(clearTimeout(this.startTimer),!this.animationsEnabled||!this.h)return;let e=this.lcdUnit(),H=this.buildScreens(e);H.includes("weather")&&this.fetchForecast(),this.grid=this.gridFor(),this.level.fill(0),this.screenKey="";let r=this.weight();this.seq={t0:performance.now(),seed:Math.floor(Math.random()*1e6),unit:e,weight:r===void 0?void 0:this.toLcd(r,e),name:this.shortname(),lowBattery:this.batteryLow(),replay:C,screens:H,total:a1.weight+H.length*a1.screen+a1.off},this.bump()}handleStageTap(){let C=this._config?.stage_tap;return C==="more-info"||C==="none"||!this.animationsEnabled?!1:(this.play(!0),!0)}settleDigits(C,e){let H=C.weight;if(H===void 0)return;if(e>=a1.settle)return D3(H,C.unit);let r=Math.floor(e/.125),L=r*.125,i=C.unit==="kg"?.8:C.unit==="lb"?1.8:.13,o=-i*Math.exp(-L/.2),a=(Et(C.seed+r)*2-1)*i*.6*Math.exp(-L/.42);return D3(Math.max(0,H+o+a),C.unit)}screenAt(C,e){if(e<a1.weight){let i=e>=a1.blink&&e<a1.blink+a1.blinkLen,o;return C.lowBattery&&(o=e%(D4[0]+D4[1])<D4[0]?"low-off":"low"),{kind:"weight",unit:C.unit,digits:i?"":this.settleDigits(C,e)??"--.-",name:e>=a1.blink+a1.blinkLen?C.name:void 0,battery:o}}if(!C.screens.length)return this.screenAt(C,a1.weight-.01);let H=Math.min(C.screens.length-1,Math.floor((e-a1.weight)/a1.screen)),r=C.screens[H];if(r!=="weather")return r;let L=this.weatherSlots();return L?{kind:"weather",slots:L}:{kind:"weather",slots:[{icon:"cloudy"},{icon:"cloudy"}]}}backlightAt(C,e){if(e<a1.on)return It(e/a1.on);let H=C.total-a1.off;return e>H?1-Nt((e-H)/a1.off):1}stillScreen(){let C=this.weight();if(C===void 0)return;let e=this.lcdUnit();return{kind:"weight",unit:e,digits:D3(this.toLcd(C,e),e),name:this.shortname(),battery:this.batteryLow()?"low":void 0}}gridFor(){let C=X8(this.renderRoot);return Math.max(0,Math.min(1,(C-2.2)/2))}renderPaths(){let C=[[.06,.32],[.32,.58],[.58,.86],[.86,1]];this.paths=C.map(([e,H])=>G8(this.level,e,H))}paint(){Y8(this.renderRoot,{backlight:this.backlight,paths:this.paths,grid:this.grid})}stepPixels(C){let e=1-Math.exp(-C/Rt),H=1-Math.exp(-C/Bt),r=this.target.d,L=this.level,i=!1;for(let o=0;o<L.length;o++){let a=r[o],M=L[o];if(M===a)continue;let n=M+(a-M)*(a>M?e:H);Math.abs(a-n)<.03&&(n=a),L[o]=n,i=!0}return i}wantsAnimation(){return!!this.seq||this.settling}onFrame(C,e){let H=this.seq,r=this.backlight;if(H){let i=(e-H.t0)/1e3;if(i>=H.total){this.seq=void 0,this.backlight=0,this.settling=!1,this.paint(),this.bump();return}let o=this.screenAt(H,i),a=o?JSON.stringify(o):"";a!==this.screenKey&&(this.screenKey=a,o?B4(this.target,o):this.target.clear()),this.backlight=this.backlightAt(H,i)}let L=this.stepPixels(C);this.settling=L,L&&this.renderPaths(),(L||this.backlight!==r)&&this.paint()}updated(C){if(super.updated(C),!this.animationsEnabled){this.seq=void 0;let e=this.stillScreen();e?B4(this.target,e):this.target.clear(),this.level.set(this.target.d),this.backlight=e?1:0,this.renderPaths()}this.grid=this.gridFor(),this.paint()}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.startTimer)}statusText(){let C=this.ent("weight");if(!C)return"Not found";if(C.state==="unavailable")return"Withings unavailable";if(C.state==="unknown")return"No recent weigh-in";if(this.seq)return this.seq.replay?"Replaying the last weigh-in":"New weigh-in";let{at:e}=this.latest(),H=!!this.levels?.length||this.session.length>0,r=e?this.whenText(e).replace(/^(Today|Yesterday)/,i=>i.toLowerCase()):"",L=[e?`${H?"Weighed":"Updated"} ${r}`:"Waiting for a weigh-in"];return this.batteryLow()&&L.push("battery low"),L.join(" \xB7 ")}alerts(){let C=[];return this.batteryLow()&&C.push({icon:n2,text:"The scale\u2019s batteries are low. Replace the four AAA cells soon."}),this.st("weight")==="unknown"&&C.push({tone:"info",text:"No weigh-in in the last 14 days, so Withings reports no weight."}),C}stats(){let C=this.massUnit(),e=[],H=this.weight(),r=this.fatPct();if(r!==void 0){let s=this.mass("fat_mass");e.push({key:"fat",icon:W9,label:"Body fat",value:this.fmt(r,1),unit:"%",sub:s!==void 0?`${this.fmt(s,1)} ${C} fat mass`:void 0,entity:this.eid("fat_ratio")??this.eid("fat_mass")})}let L=this.mass("muscle_mass");L!==void 0&&e.push({key:"muscle",icon:E9,label:"Muscle",value:this.fmt(L,1),unit:C,sub:H?`${this.fmt(L/H*100,0)} % of weight`:void 0,entity:this.eid("muscle_mass")});let i=this.waterPct();i!==void 0&&e.push({key:"water",icon:F2,label:"Water",value:this.fmt(i,1),unit:"%",sub:`${this.fmt(this.mass("hydration"),1)} ${C}`,entity:this.eid("hydration")});let o=this.mass("bone_mass");o!==void 0&&e.push({key:"bone",icon:I9,label:"Bone",value:this.fmt(o,1),unit:C,entity:this.eid("bone_mass")});let a=this.bmi();if(a!==void 0){let s=(this.num("height")??0)*(VC[this.unitOf("height")??"m"]??1);e.push({key:"bmi",icon:N9,label:"BMI",value:this.fmt(a,1),sub:`Height ${this.fmt(s,2)} m`,entity:this.eid("height")})}let M=this.mass("weight_goal");if(M!==void 0&&e.length<6){let s=H!==void 0?H-M:void 0;e.push({key:"goal",icon:q9,label:"Goal",value:this.fmt(M,1),unit:C,sub:s===void 0?void 0:Math.abs(s)<.05?"Reached":`${this.fmt(Math.abs(s),1)} ${C} to ${s>0?"lose":"gain"}`,entity:this.eid("weight_goal")})}let n=this.num("steps");return n!==void 0&&e.length<6&&e.push({key:"steps",icon:z9,label:"Steps today",value:this.fmt(n,0),sub:`Goal ${this.fmt(this.stepGoal(),0)}`,entity:this.eid("steps")}),e}renderStage(){let C=this._config?.finish==="white"?"white":"black";return j8({finish:C,dark:this.dark},this.uid)}renderOverlay(){if(!this.ent("weight"))return g;let e=this.weight(),{at:H,prev:r}=this.latest(),L=e!==void 0&&r?e-r.v:void 0;return c`<div class="hero left" style="max-width:31%">
      <div class="big">${e!==void 0?c`${this.fmt(e,1)}<span class="u">${this.massUnit()}</span>`:"\u2014"}</div>
      ${H&&e!==void 0?c`<div class="cap">${this.whenText(H)}</div>`:g}
      ${L!==void 0?c`<div class="cap2">${Math.abs(L)<.05?"Same as last time":`${this.signed(L)} ${this.massUnit()} since last`}</div>`:g}
    </div>`}};N3.styles=[j,L1,D`
      :host {
        --aa-accent: #3f63d6;
      }
    `];var I3=N3;var r5=40,O5=class{constructor(t){this.spec=t;this.level=0;this.t=0;this.drying=0;let C=t.seed??1;this.harmonics=[[2,.13,C*1.7],[3,.09,C*2.9],[5,.05,C*4.1],[7,.028,C*.6],[11,.012,C*3.3]]}step(t,C){this.t+=t,this.drying=Math.max(0,Math.min(1,this.drying+(C?-t:t)/.8));let e=this.level;if(C){let H=this.spec.spread??16,r=(1-this.level)*(1/H)*2.4;this.level=Math.min(1,this.level+Math.max(r,.004)*t)}else this.level=Math.max(0,this.level-t/(this.spec.dry??9));return this.level!==e||C&&this.level>0}settle(t){this.level=t?1:0,this.drying=t?0:1}get wet(){return this.level>.002}radius(t){let C=this.level<1?.03:.008,e=1;for(let[L,i,o]of this.harmonics)e+=i*Math.sin(L*t+o);let H=t/(Math.PI*2),r=this.spec.seed??1;return e+=C*((1-H)*X1(t*1.7+this.t*.35,r)+H*X1((t-Math.PI*2)*1.7+this.t*.35,r)),.55+(e-.55)*(.6+.4*this.level)}centre(){let{cx:t,cy:C,from:e}=this.spec;if(!e)return[t,C];let H=this.level*this.level*(3-2*this.level),r=Math.pow(H,1+((this.spec.recede??1)-1)*this.drying);return[e[0]+(t-e[0])*r,e[1]+(C-e[1])*r]}points(t=1){let{rx:C,squash:e,project:H}=this.spec,[r,L]=this.centre(),i=C*Math.sqrt(this.level)*t,o=[];for(let a=0;a<r5;a++){let M=a/r5*Math.PI*2,n=this.radius(M)*i;o.push(H?H(r+Math.cos(M)*n,L+Math.sin(M)*n):[r+Math.cos(M)*n,L+Math.sin(M)*n*e])}return o}outline(t=1){if(!this.wet)return"M0 0Z";let C=this.points(t),e=r=>r.toFixed(2),H=`M${e(C[0][0])} ${e(C[0][1])}`;for(let r=0;r<r5;r++){let L=C[(r-1+r5)%r5],i=C[r],o=C[(r+1)%r5],a=C[(r+2)%r5],M=i[0]+(o[0]-L[0])/6,n=i[1]+(o[1]-L[1])/6,s=o[0]-(a[0]-i[0])/6,d=o[1]-(a[1]-i[1])/6;H+=` C${e(M)} ${e(n)} ${e(s)} ${e(d)} ${e(o[0])} ${e(o[1])}`}return`${H}Z`}path2d(){return this.wet&&typeof Path2D<"u"?new Path2D(this.outline(.98)):void 0}sample(t=.5){let{rx:C,squash:e,project:H}=this.spec,[r,L]=this.centre(),i=Math.random()*Math.PI*2,o=Math.sqrt(Math.random())*C*Math.sqrt(this.level)*t;return H?H(r+Math.cos(i)*o,L+Math.sin(i)*o):[r+Math.cos(i)*o,L+Math.sin(i)*o*e]}};function G3(V,t){let C=e=>`${V}-pd-${e}`;return x`
    <!-- far water reflects the room (Fresnel), near water shows the darkened floor through it -->
    <linearGradient id=${C("water")} x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stop-color=${t?"#8fa6bd":"#e9f1f8"} stop-opacity=${t?.3:.62} />
      <stop offset="0.45" stop-color=${t?"#55687c":"#b9c9d8"} stop-opacity=${t?.2:.3} />
      <stop offset="1" stop-color=${t?"#1c2630":"#7f93a6"} stop-opacity=${t?.3:.22} />
    </linearGradient>
    <radialGradient id=${C("wet")} cx="0.5" cy="0.5" r="0.5">
      <stop offset="0.7" stop-color="#000" stop-opacity=${t?.32:.16} />
      <stop offset="1" stop-color="#000" stop-opacity="0" />
    </radialGradient>
    <radialGradient id=${C("glint")} cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#fff" stop-opacity=${t?.32:.75} />
      <stop offset="1" stop-color="#fff" stop-opacity="0" />
    </radialGradient>
  `}function W3(V,t,C,e){let H=r=>`${V}-pd-${r}`;return x`<g class=${t}>
    <clipPath id=${H(`clip-${t}`)}><path class="pd-clip" d="M0 0Z" /></clipPath>
    <path class="pd-wet" d="M0 0Z" fill=${`url(#${H("wet")})`} />
    <path class="pd-water" d="M0 0Z" fill=${`url(#${H("water")})`} />
    <g clip-path=${`url(#${H(`clip-${t}`)})`}>
      ${e}
      <ellipse class="pd-glint" cx=${C.x} cy=${C.y} rx=${C.rx} ry=${C.ry} fill=${`url(#${H("glint")})`} />
    </g>
    <path class="pd-edge" d="M0 0Z" fill="none" stroke="#fff" stroke-opacity="0.55" stroke-width="0.7" />
    <path class="pd-rim" d="M0 0Z" fill="none" stroke="#000" stroke-opacity="0.18" stroke-width="0.9" />
  </g>`}function k5(V,t,C,e=.5){let H=V.querySelector(`.${t}`);if(!H)return;let r=C.outline();for(let o of[".pd-water",".pd-clip",".pd-edge",".pd-rim"])H.querySelector(o)?.setAttribute("d",r);H.querySelector(".pd-wet")?.setAttribute("d",C.outline(1.07)),H.querySelector(".pd-glint")?.setAttribute("opacity",(.7+.3*e).toFixed(3)),H.style.opacity=C.wet?String(Math.min(1,C.level*4)):"0";let L=H.querySelector(".pd-edge"),i=H.querySelector(".pd-rim");L&&(L.style.clipPath=`inset(0 0 ${52 .toFixed(0)}% 0)`),i&&(i.style.clipPath="inset(48% 0 0 0)")}var k={r:25,height:15.02,rimTop:5.36,capBottom:2.2,lipInner:23.5,footR:19.2,footWallR:19.95,footWallTop:1.3,footFilletR:22.4,probeX:18.3,probeR:2.1,probeBottom:.3,probeTop:1.7},Gt=[[0,0],[4,.04],[8,.21],[11,.44],[14,.84],[16.6,1.34],[18.5,1.88],[19.61,2.3],[20.57,2.76],[21.36,3.22],[22.01,3.68],[22.56,4.14],[23.02,4.6],[23.41,5.06],[23.74,5.52],[24.01,5.98],[24.24,6.44],[24.44,6.9],[24.6,7.36],[24.72,7.82],[24.82,8.28],[24.89,8.74],[24.95,9.2],[25,9.66]];function Wt(V,t,C,e,H){let r=(h,u,f)=>h+Math.sqrt(Math.max(1e-9,Math.hypot(f[0]-u[0],f[1]-u[1]))),i=r(0,V,t),o=r(i,t,C),a=r(o,C,e),M=i+(o-i)*H,n=(h,u,f,p)=>[((p-M)*h[0]+(M-f)*u[0])/(p-f),((p-M)*h[1]+(M-f)*u[1])/(p-f)],s=n(V,t,0,i),d=n(t,C,i,o),l=n(C,e,o,a),A=n(s,d,0,o),v=n(d,l,i,a);return n(A,v,i,o)}function zt(){let V=k.height,t=Gt.map(([u,f])=>[u,V-f]),C=[[-t[1][0],t[1][1]],...t,[k.r,t[t.length-1][1]-.46]],e=[];for(let u=1;u<C.length-2;u++)for(let f=0;f<40;f++)e.push(Wt(C[u-1],C[u],C[u+1],C[u+2],f/40));e.push(t[t.length-1]);let H=[0];for(let u=1;u<e.length;u++)H.push(H[u-1]+Math.hypot(e[u][0]-e[u-1][0],e[u][1]-e[u-1][1]));let r=H[H.length-1],L=400,i=r/L,o=new Float64Array(L+1),a=0;for(let u=0;u<=L;u++){let f=u*i;for(;a<H.length-2&&H[a+1]<f;)a++;let p=e[Math.max(0,a-1)],m=e[Math.min(e.length-1,a+1)];o[u]=Math.atan2(-(m[1]-p[1]),m[0]-p[0])}o[0]=0,o[L]=Math.PI/2;let M=.7,n=Math.ceil(3*M/i),s=new Float64Array(L+1);for(let u=0;u<=L;u++){let f=0,p=0;for(let m=-n;m<=n;m++){let y=u+m,w=y<0?-o[-y]:y>L?Math.PI-o[2*L-y]:o[y],S=Math.exp(-.5*(m*i/M)**2);f+=S*w,p+=S}s[u]=f/p}let d=new Float64Array(L+1),l=new Float64Array(L+1);for(let u=0;u<L;u++){let f=(s[u]+s[u+1])/2;d[u+1]=d[u]+Math.cos(f)*i,l[u+1]=l[u]+Math.sin(f)*i}let A=k.r/d[L],v=(k.height-k.rimTop)/l[L],h=new Float64Array(L+1);for(let u=0;u<=L;u++)d[u]*=A,h[u]=k.height-l[u]*v;return{rs:d,hs:h,phis:s}}var h1=zt(),q1=4e3,P0=new Float64Array(q1+1),R0=new Float64Array(q1+1);(()=>{let V=0;for(let t=0;t<=q1;t++){let C=t/q1*k.r;for(;V<h1.rs.length-2&&h1.rs[V+1]<C;)V++;let e=h1.rs[V],H=h1.rs[V+1],r=H>e?Math.min(1,Math.max(0,(C-e)/(H-e))):0;P0[t]=h1.hs[V]+(h1.hs[V+1]-h1.hs[V])*r,R0[t]=h1.phis[V]+(h1.phis[V+1]-h1.phis[V])*r}P0[q1]=k.rimTop,R0[q1]=Math.PI/2})();function z3(V){let t=Math.min(k.r,Math.max(0,V))/k.r*q1,C=Math.min(q1-1,t|0),e=t-C;return P0[C]+(P0[C+1]-P0[C])*e}function LC(V){let t=Math.min(k.r,Math.max(0,V))/k.r*q1,C=Math.min(q1-1,t|0),e=t-C;return R0[C]+(R0[C+1]-R0[C])*e}function iC(V=4){let t=[];for(let C=0;C<h1.rs.length;C+=V)t.push([h1.rs[C],h1.hs[C]]);return t.push([k.r,k.rimTop]),t}function F0(V){let t=k;if(V<=t.footR)return 0;if(V<=t.footWallR)return(V-t.footR)/(t.footWallR-t.footR)*.5;if(V<=t.footWallR+.05)return .5+(V-t.footWallR)/.05*(t.footWallTop-.5);if(V<t.footFilletR){let C=(t.footFilletR-V)/(t.footFilletR-t.footWallR-.05);return t.footWallTop+(t.capBottom-t.footWallTop)*Math.sqrt(Math.max(0,1-C*C))}return t.capBottom}function oC(V){return(F0(V+.01)-F0(V-.01))/(2*.01)}var rC=[0,.0235,.0453,.0671,.0872,.1091,.1275,.146,.1644,.1829,.1997,.2164,.2315,.2466,.2601,.2718,.2836,.2936,.302,.3087,.3104,.3104,.3087,.302,.2919,.2785,.2584,.2349,.198,.1409,0],B0={height:10.96,cutScale:.476,cutDrop:1.65,tipZ:-5.48};function aC(V,t){let C=rC.length-1,e=B0.height*V,H=.688,r=.3104,L=[];for(let a=0;a/C<H;a++)L.push([rC[a]*e,t+a/C*e]);let i=2.15;for(let a=0;a<=24;a++){let M=a/24*(Math.PI/2),n=r*Math.pow(Math.cos(M),2/i),s=Math.pow(Math.sin(M),2/i);L.push([n*e,t+(H+s*(1-H))*e])}let o=L.slice(1,-1).reverse().map(([a,M])=>[-a,M]);return[...L,...o]}var MC=aC(1,B0.tipZ),nC=aC(B0.cutScale,B0.tipZ+B0.cutDrop);function N4(V,t,C){let e=1/0,H=!1;for(let r=0,L=V.length-1;r<V.length;L=r++){let[i,o]=V[r],[a,M]=V[L];o>C!=M>C&&t<(a-i)*(C-o)/(M-o)+i&&(H=!H);let n=a-i,s=M-o,d=Math.max(0,Math.min(1,((t-i)*n+(C-o)*s)/(n*n+s*s))),l=t-(i+n*d),A=C-(o+s*d);e=Math.min(e,l*l+A*A)}return(H?-1:1)*Math.sqrt(e)}var T5=[0,z3(6.8),6.8];function D0(V){let t=V.elevation*Math.PI/180,C=[0,-Math.sin(t),-Math.cos(t)],e=[0,Math.cos(t),-Math.sin(t)],H=[1,0,0],r=Number.isFinite(V.distance),L=r?V.distance:5e3;return{o:[V.target[0]-C[0]*L,V.target[1]-C[1]*L,V.target[2]-C[2]*L],right:H,up:e,fwd:C,focal:r?V.scale*V.distance:0,scale:V.scale,cx:V.at[0],cy:V.at[1]}}var I4=(V,t)=>V[0]*t[0]+V[1]*t[1]+V[2]*t[2];function U3(V,t){let C=[t[0]-V.o[0],t[1]-V.o[1],t[2]-V.o[2]],e=I4(C,V.fwd),H=I4(C,V.right),r=I4(C,V.up);return V.focal?[V.cx+V.focal*H/e,V.cy-V.focal*r/e,e]:[V.cx+V.scale*H,V.cy-V.scale*r,e]}function G4(V,t,C){if(V.focal){let r=(t-V.cx)/V.focal,L=-(C-V.cy)/V.focal,i=[V.fwd[0]+r*V.right[0]+L*V.up[0],V.fwd[1]+r*V.right[1]+L*V.up[1],V.fwd[2]+r*V.right[2]+L*V.up[2]],o=Math.hypot(i[0],i[1],i[2]);return{o:V.o,d:[i[0]/o,i[1]/o,i[2]/o]}}let e=(t-V.cx)/V.scale,H=-(C-V.cy)/V.scale;return{o:[V.o[0]+e*V.right[0]+H*V.up[0],V.o[1]+e*V.right[1]+H*V.up[1],V.o[2]+e*V.right[2]+H*V.up[2]],d:V.fwd}}function sC(V,t){let C=1/0,e=1/0,H=-1/0,r=-1/0,L=[...iC(8),[k.r,k.capBottom],[k.footR,0]];for(let[i,o]of L){let a=t===void 0?o:2*t-o;for(let M=0;M<96;M++){let n=M/96*Math.PI*2,[s,d]=U3(V,[i*Math.cos(n),a,i*Math.sin(n)]);C=Math.min(C,s),e=Math.min(e,d),H=Math.max(H,s),r=Math.max(r,d)}}return{x:C,y:e,w:H-C,h:r-e}}function dC(V,t=0){let C=[];for(let[e,H]of[...iC(10),[k.r,k.capBottom]])for(let r=0;r<120;r++){let L=r/120*Math.PI*2,i=U3(V,[(e+t)*Math.cos(L),H,(e+t)*Math.sin(L)]);C.push([i[0],i[1]])}return Ut(C)}function Ut(V){let t=[...V].sort((r,L)=>r[0]-L[0]||r[1]-L[1]),C=(r,L,i)=>(L[0]-r[0])*(i[1]-r[1])-(L[1]-r[1])*(i[0]-r[0]),e=[];for(let r of t){for(;e.length>=2&&C(e[e.length-2],e[e.length-1],r)<=0;)e.pop();e.push(r)}let H=[];for(let r=t.length-1;r>=0;r--){let L=t[r];for(;H.length>=2&&C(H[H.length-2],H[H.length-1],L)<=0;)H.pop();H.push(L)}return[...e.slice(0,-1),...H.slice(0,-1)]}function AC(V,t){let C=V*Math.PI/180,e=t*Math.PI/180;return[Math.sin(C)*Math.cos(e),Math.sin(e),Math.cos(C)*Math.cos(e)]}function i5(V,t,C,e){let H=C*Math.PI/180;return{d:AC(V,t),cosIn:Math.cos(H*.55),cosOut:Math.cos(H*1.25),L:e,omega:2*Math.PI*(1-Math.cos(H))}}function qt(V,t,C,e,H){let L=Math.max(C,e)*1.3*Math.PI/180;return{d:AC(V,t),cosIn:Math.cos(L),cosOut:Math.cos(L),L:H,omega:4*C*e/32400*Math.PI*Math.PI*Math.cos(t*Math.PI/180),rect:{az:V,el:t,hw:C,hh:e}}}var mC={zenith:[.98,.98,1],horizon:[.5,.5,.52],ground:[.34,.27,.2],lights:[i5(-38,42,17,[4.4,4.4,4.5]),i5(170,64,24,[2,2,2]),i5(108,14,8,[2.8,2.8,2.9]),qt(174.5,28.5,4.5,3.2,[12,12,12.4])],exposure:1},cC={zenith:[.42,.42,.45],horizon:[.11,.11,.125],ground:[.09,.07,.05],lights:[i5(-38,42,17,[4.6,4.35,4.05]),i5(170,64,24,[1,.97,.93]),i5(108,14,8,[1.9,1.85,1.8]),i5(171.3,28,2.2,[6.4,5,3.5])],exposure:1},M1=(V,t,C)=>{let e=Math.min(1,Math.max(0,(C-V)/(t-V)));return e*e*(3-2*e)};function Q4(V,t,C,e=!0){let H=t[1],r=M1(.57,.94,H),L=.8+.2*M1(0,.2,H),i=M1(-.07,.07,H),o=.55+.45*Math.min(1,1+H);for(let a=0;a<3;a++){let M=V.horizon[a]*L+(V.zenith[a]-V.horizon[a]*L)*r;C[a]=V.ground[a]*o*(1-i)+M*i}if(!e)return C;for(let a of V.lights){let M=t[0]*a.d[0]+t[1]*a.d[1]+t[2]*a.d[2];if(M<=a.cosOut&&!a.rect)continue;let n;if(a.rect){if(M<a.cosOut)continue;let s=Math.atan2(t[0],t[2])*180/Math.PI,d=Math.asin(Math.max(-1,Math.min(1,H)))*180/Math.PI,l=s-a.rect.az;l-=360*Math.round(l/360);let A=d-a.rect.el,v=.35;if(n=M1(a.rect.hw+v,a.rect.hw-v,Math.abs(l))*M1(a.rect.hh+v,a.rect.hh-v,Math.abs(A)),n*=1-.9*(1-M1(.18,.32,Math.abs(l)))-.9*(1-M1(.16,.3,Math.abs(A))),n<=0)continue}else n=M1(a.cosOut,a.cosIn,M);C[0]+=a.L[0]*n,C[1]+=a.L[1]*n,C[2]+=a.L[2]*n}return C}function uC(V,t,C,e){let H=.5+.5*t[1];for(let r=0;r<3;r++){let L=.62*V.zenith[r]+.38*V.horizon[r];e[r]=Math.PI*(L*H+V.ground[r]*C*(1-H))}for(let r of V.lights){let L=(t[0]*r.d[0]+t[1]*r.d[1]+t[2]*r.d[2]+.12)/1.12;L<=0||(e[0]+=r.L[0]*r.omega*L,e[1]+=r.L[1]*r.omega*L,e[2]+=r.L[2]*r.omega*L)}return e}var g2=V=>{let t=V<.78?V:.78+.22*(1-Math.exp(-(V-.78)/.22)),C=t<=.0031308?12.92*t:1.055*Math.pow(t,1/2.4)-.055;return Math.max(0,Math.min(255,Math.round(C*255)))},W4=0,vC=2;function z4(V,t,C){if(t<0||t>k.height)return W4;let e=V*V+C*C;if(e>k.r*k.r)return W4;if(t>=k.probeBottom&&t<=k.probeTop){let r=k.probeR*k.probeR,L=C*C;if((V-k.probeX)**2+L<=r||(V+k.probeX)**2+L<=r)return vC}let H=Math.sqrt(e);return t>z3(H)||t<F0(H)?W4:1}var Z2={Dome:1,Skirt:2,Under:3,Probe:4};function xC(V,t){let C=0,e=1/0;if(Math.abs(t[1])<1e-9){if(V[1]<0||V[1]>k.height)return}else{let _=(0-V[1])/t[1],P=(k.height-V[1])/t[1];C=Math.max(C,Math.min(_,P)),e=Math.min(e,Math.max(_,P))}let H=t[0]*t[0]+t[2]*t[2],r=2*(V[0]*t[0]+V[2]*t[2]),L=V[0]*V[0]+V[2]*V[2]-k.r*k.r;if(H<1e-12){if(L>0)return}else{let _=r*r-4*H*L;if(_<0)return;let P=Math.sqrt(_);C=Math.max(C,(-r-P)/(2*H)),e=Math.min(e,(-r+P)/(2*H))}if(C>=e)return;let i=V[0],o=V[1],a=V[2],M=t[0],n=t[1],s=t[2],d=C,l=-1,A=z4(i+M*C,o+n*C,a+s*C);if(A)l=C;else{for(let P=C+.3;;P+=.3){let N=Math.min(P,e);if(A=z4(i+M*N,o+n*N,a+s*N),A){l=N;break}if(d=N,N>=e)return}for(let P=0;P<14;P++){let N=(d+l)/2,V1=z4(i+M*N,o+n*N,a+s*N);V1?(l=N,A=V1):d=N}}let v=[i+M*l,o+n*l,a+s*l],h=Math.hypot(v[0],v[2]),u=h>1e-6?v[0]/h:0,f=h>1e-6?v[2]/h:0;if(A===vC){let _=v[0]>0?k.probeX:-k.probeX,P=v[0]-_,N=Math.hypot(P,v[2])||1;return v[1]-k.probeBottom<.03?{t:l,p:v,n:[0,-1,0],surf:Z2.Probe}:{t:l,p:v,n:[P/N,0,v[2]/N],surf:Z2.Probe}}let p=z3(h)-v[1],m=v[1]-F0(h),y=v[1]>=k.capBottom&&v[1]<=k.rimTop?k.r-h:1/0;if(y<=p&&y<=m)return{t:l,p:v,n:[u,0,f],surf:Z2.Skirt};if(p<=m){let _=LC(h),P=Math.sin(_);return{t:l,p:v,n:[P*u,Math.cos(_),P*f],surf:Z2.Dome}}let w=oC(h),S=Math.hypot(w,1);return{t:l,p:v,n:[w*u/S,-1/S,w*f/S],surf:Z2.Under}}var h2=[.8,.8,.81],U4=[.355,.37,.385],Qt=[.5,.52,.55],Kt=[0,0,0],jt=[0,0,0];function fC(V,t,C,e,H){let{env:r}=e,L=V.n,i=h2,o=.045,a=1,M=1,n=V.p[1];if(V.surf===Z2.Dome){if(Math.hypot(V.p[0],V.p[2])<7.2){let f=N4(MC,V.p[0],V.p[2]);if(f<C){let p=N4(nC,V.p[0],V.p[2]),m=Math.min(1,Math.max(0,.5-f/C))*(1-Math.min(1,Math.max(0,.5-p/C)));m>0&&(i=[h2[0]+(U4[0]-h2[0])*m,h2[1]+(U4[1]-h2[1])*m,h2[2]+(U4[2]-h2[2])*m],a=1-.25*m)}}M=.55+.45*M1(k.capBottom,9,n)}else V.surf===Z2.Skirt?M=.35+.3*M1(k.capBottom,k.rimTop,n):V.surf===Z2.Under?(i=Math.hypot(V.p[0],V.p[2])>k.lipInner?h2:Qt,o=.035,a=.5,M=.25):(i=[.2,.2,.21],o=.6,a=1,M=.3);let s=uC(r,L,M,Kt),d=Math.max(0,L[0]*t[0]+L[1]*t[1]+L[2]*t[2]),l=o+(1-o)*Math.pow(1-d,5),A=[2*d*L[0]-t[0],2*d*L[1]-t[1],2*d*L[2]-t[2]],v=Q4(r,A,jt),h=A[1]<0?M:1;for(let u=0;u<3;u++){let f=i[u]/Math.PI*s[u]*(1-l);H[u]=(f+l*v[u]*a*h)*r.exposure*(e.tint?e.tint[u]:1)}return H}var P5=new Map,I0=new Map,q4=!1;function hC(V){for(;;){let t=V.next();if(t.done)return t.value}}function Yt(){if(q4)return;q4=!0;let V=()=>{let t=performance.now();for(let[C,e]of I0){for(;performance.now()-t<8;){let H=e.gen.next();if(H.done){P5.set(C,H.value),I0.delete(C);for(let r of e.ready)r();break}}if(performance.now()-t>=8)break}I0.size?setTimeout(V,0):q4=!1};setTimeout(V,0)}function lC(V,t,C,e){let H=P5.get(V);if(H)return H;let r=I0.get(V);r||(r={gen:t(),ready:new Set},I0.set(V,r),Yt()),r.ready.add(e);let L=`${V}|quick`,i=P5.get(L);return i||(i=hC(C()),P5.set(L,i)),i}function K4(V,t){if(typeof document>"u")return;let C=document.createElement("canvas");C.width=V,C.height=t;let e=C.getContext("2d");if(e)return{c:C,g:e,img:e.createImageData(V,t)}}function*j4(V,t,C,e){let H=sC(V),r=2/C,L=Math.floor((H.x-r)*C)/C,i=Math.floor((H.y-r)*C)/C,o=Math.ceil((H.w+2*r)*C)+1,a=Math.ceil((H.h+2*r)*C)+1,M=K4(o,a);if(!M)return{};let n={env:t?cC:mC,tint:e},s=M.img.data,d=new Uint8Array(o*a),l=new Float32Array(o*a*3),A=[0,0,0],v=f=>V.focal?f/(V.focal*C):1/(V.scale*C),h=(f,p,m)=>{let y=G4(V,f,p),w=xC(y.o,y.d);if(!w)return!1;let S=[-y.d[0],-y.d[1],-y.d[2]],_=Math.max(.15,w.n[0]*S[0]+w.n[1]*S[1]+w.n[2]*S[2]);return fC(w,S,v(w.t)/Math.sqrt(_),n,m),!0};for(let f=0;f<a;f++){for(let p=0;p<o;p++){let m=f*o+p;h(L+(p+.5)/C,i+(f+.5)/C,A)&&(d[m]=1,l[m*3]=A[0],l[m*3+1]=A[1],l[m*3+2]=A[2])}yield}let u=4;for(let f=0;f<a;f++){for(let p=0;p<o;p++){let m=f*o+p,y=d[m],w=!1;for(let r1=-1;r1<=1&&!w;r1++)for(let q=-1;q<=1;q++){let $1=p+q,a2=f+r1;if(!($1<0||a2<0||$1>=o||a2>=a)&&d[a2*o+$1]!==y){w=!0;break}}let S=m*4;if(!w){y&&(s[S]=g2(l[m*3]),s[S+1]=g2(l[m*3+1]),s[S+2]=g2(l[m*3+2]),s[S+3]=255);continue}let _=0,P=0,N=0,V1=0;for(let r1=0;r1<u;r1++)for(let q=0;q<u;q++)h(L+(p+(q+.5)/u)/C,i+(f+(r1+.5)/u)/C,A)&&(_++,P+=A[0],N+=A[1],V1+=A[2]);_&&(s[S]=g2(P/_),s[S+1]=g2(N/_),s[S+2]=g2(V1/_),s[S+3]=Math.round(255*_/(u*u)))}yield}return M.g.putImageData(M.img,0,0),{puck:{url:M.c.toDataURL("image/png"),x:L,y:i,w:o/C,h:a/C}}}function*pC(V,t,C,e,H,r,L){let i=Math.round(e*C),o=Math.round(H*C),a=K4(i,o),M=K4(i,o);if(!a||!M)return{};let n=t?cC:mC,s={env:n},d=a.img.data,l=M.img.data,A=[0,0,0],v=[0,0,0],h=[0,0,0],u=uC(n,[0,1,0],1,[0,0,0]),f=n.lights[n.lights.length-1];for(let p=0;p<o;p++){for(let m=0;m<i;m++){let y=(m+.5)/C,w=(p+.5)/C,S=G4(V,y,w);if(S.d[1]>=0)continue;let _=(p*i+m)*4,P=(0-S.o[1])/S.d[1],N=S.o[0]+S.d[0]*P,V1=S.o[2]+S.d[2]*P,r1=Math.max(.05,-S.d[1]),q=(V.focal?P/(V.focal*C):1/(V.scale*C))/Math.sqrt(r1);Jt(N,V1,q,t,A);let $1=.9+.1*Math.exp(-((N+30)**2+(V1-10)**2)/(280*140)),a2=Xt(N,V1),_1=[S.d[0],-S.d[1],S.d[2]];Q4(n,_1,v,!1);let V7=_1[0]*f.d[0]+_1[1]*f.d[1]+_1[2]*f.d[2],l1=(t?.03:.1)*Math.exp(-(1-V7)/.02),M9=(.04+.96*Math.pow(1-r1,5))*.55,n9=(r-S.o[1])/S.d[1],ne=[S.o[0]+S.d[0]*n9,r,S.o[2]+S.d[2]*n9],r7=xC(ne,_1);r7?fC(r7,[-_1[0],-_1[1],-_1[2]],.25,s,h):Q4(n,_1,h);let s9=Math.min(1,(.02+.98*Math.pow(1-r1,5))*(r7?L:1));for(let O1=0;O1<3;O1++){let se=A[O1]/Math.PI*u[O1]*$1*a2;d[_+O1]=g2((se*(1-M9)+M9*Math.min(v[O1]+f.L[O1]*l1,2.2))*n.exposure);let de=Math.pow(A[O1],1.65)*u[O1]*$1*a2/Math.PI;l[_+O1]=g2((de*(1-s9)+s9*h[O1])*n.exposure)}d[_+3]=255,l[_+3]=255}yield}return a.g.putImageData(a.img,0,0),M.g.putImageData(M.img,0,0),{dry:{url:a.c.toDataURL("image/jpeg",.9),x:0,y:0,w:e,h:H},wet:{url:M.c.toDataURL("image/jpeg",.9),x:0,y:0,w:e,h:H}}}function Xt(V,t){let C=Math.hypot(V,t);if(C<=k.r)return .1+.1*M1(k.footR,k.r,C);let e=C-k.r;return 1-.8*(.75*Math.exp(-e/3)+.25*Math.exp(-e/15))}function gC(V,t,C,e){let H=Math.min(1.6,C.density),r=lC(`floor|${t}|${C.dark}|${H}`,()=>pC(V,C.dark,H,C.w,C.h,C.water,C.boost),()=>pC(V,C.dark,.5,C.w,C.h,C.water,C.boost),e),L=lC(`puck|${t}|${C.dark}|${C.density}`,()=>j4(V,C.dark,C.density),()=>j4(V,C.dark,1),e);return{floor:r.dry,wet:r.wet,puck:L.puck}}function ZC(V,t,C,e){let H=`trace|${t}|${C}|${e??""}`,r=P5.get(H);return r||(r=hC(j4(V,!1,C,e)),P5.set(H,r)),r.puck}function o5(V,t){let C=V*374761393+t*668265263|0;return C=Math.imul(C^C>>>13,1274126177),((C^C>>>16)>>>0)/4294967295}function E0(V,t){let C=Math.floor(V),e=Math.floor(t),H=V-C,r=t-e,L=H*H*(3-2*H),i=r*r*(3-2*r),o=o5(C,e),a=o5(C+1,e),M=o5(C,e+1),n=o5(C+1,e+1);return(o+(a-o)*L+(M-o)*i+(o-a-M+n)*L*i)*2-1}var L5={angle:-14,width:132,length:1180};function Jt(V,t,C,e,H){let r=L5.angle*Math.PI/180,L=V*Math.cos(r)+t*Math.sin(r),i=-V*Math.sin(r)+t*Math.cos(r)+41,o=Math.floor(i/L5.width),a=i-o*L5.width,M=Math.floor((L+o*377)/L5.length),n=o5(o,M),s=o5(M+17,o-5),d=o5(o*7+3,M*13+1),l=(n-.5)*.9*L5.width,A=8+48*s+.11*(d-.5)*L+3*E0(L*.004+n*40,o),v=a-L5.width/2-l,h=Math.sqrt(v*v+A*A)+1.5*E0(L*.015+s*70,a*.05+o),u=2.4+1.6*d,f=h/u+.45*E0(h*.22,n*9+o),p=f-Math.floor(f),m=u/Math.max(.04,Math.abs(v)/Math.max(1,h)),y=(1-M1(.18,.45,C/m))*(.55+.45*s),w=(M1(.42,.72,p)-M1(.8,1,p))*y,S=(1-M1(.12,.3,C))*(1-M1(.25,.45,p))*y,_=S>0?Math.max(0,E0(L*.6+d*31,a*4.5)-.35)*S:0,P=E0(L*.003+d*13,a*.05+o*7),N=Math.min(a,L5.width-a),V1=1-.5*(1-M1(.1,.4+C,N)),r1=(.93+.14*(n-.5))*(1+.07*P)*(1-.085*w-.3*_)*V1,q=e?[.2,.13,.08]:[.55,.4,.245];return H[0]=q[0]*r1,H[1]=q[1]*r1*(1-.04*w),H[2]=q[2]*r1*(1-.08*w),H}var S2=[400,300],Y4=1.5,X4=D0({elevation:32,distance:380,target:[0,0,0],at:[200,200],scale:3.9});function R1(V,t,C=0){let e=U3(X4,[V,C,t]);return[e[0],e[1]]}var Q1=[38,-36],J4=250,SC={cx:6,cy:-6,rx:63,squash:1,seed:2.3,spread:12,dry:10,recede:6,from:Q1,project:(V,t)=>R1(V,t,.4)};function C9(V,t){let C=R1(V-1,t),e=R1(V+1,t),H=R1(V,t-1),r=R1(V,t+1),L=Math.hypot(e[0]-C[0],e[1]-C[1])/2,i=Math.hypot(r[0]-H[0],r[1]-H[1])/2;return{scale:L,squash:i/L}}var yC=`M${dC(X4,.3).map(([t,C])=>`${t.toFixed(2)} ${C.toFixed(2)}`).join(" L")}Z`,CV=R1(T5[0],T5[2],T5[1]),eV={side:{w:2072,h:663,cam:D0({elevation:0,distance:1/0,target:[0,0,0],at:[1050,488],scale:26.1})},top:{w:2e3,h:2e3,cam:D0({elevation:90,distance:1/0,target:[0,0,0],at:[998,994],scale:27.2})},"3q":{w:1500,h:1500,cam:D0({elevation:42,distance:820,target:[0,0,0],at:[762,832],scale:19.55})}};function q3(V,t=""){return V?x`<image href=${V.url} x=${V.x} y=${V.y} width=${V.w} height=${V.h} preserveAspectRatio="none" class=${t} />`:x``}function bC(V,t){let C=M=>`${t}-${M}`,e=M=>`url(#${C(M)})`;if(V.trace){let M=eV[V.trace],n=ZC(M.cam,V.trace,1,[1,.62,.55]);return c`<svg viewBox="0 0 ${M.w} ${M.h}" width=${M.w} height=${M.h} role="img" aria-label="Aqara water leak sensor">
      ${q3(n)}
    </svg>`}let H=V.dark,r=V.density,L=gC(X4,"stage",{dark:H,density:r,w:S2[0],h:S2[1],water:Y4,boost:2.6},V.ready??(()=>{})),i=R1(-30,-48,0),o=CV,a=C9(T5[0],T5[2]);return c`<svg class=${V.muted?"aq-muted":""} viewBox="0 0 ${S2[0]} ${S2[1]}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Aqara water leak sensor on the floor">
    <defs>
      ${G3(t,H)}
      <radialGradient id=${C("led")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#e9f4ff" stop-opacity="0.95" />
        <stop offset="0.22" stop-color="#5aa9ff" stop-opacity="0.75" />
        <stop offset="0.6" stop-color="#2f7fff" stop-opacity="0.22" />
        <stop offset="1" stop-color="#2f7fff" stop-opacity="0" />
      </radialGradient>
    </defs>
    ${q3(L.floor)}
    <g class=${H?"aq-dark":"aq-light"}>${W3(t,"aq-water",{x:i[0],y:i[1],rx:70,ry:9},q3(L.wet))}</g>
    ${q3(L.puck)}
    <g class="aq-led" opacity="0">
      <ellipse cx=${o[0]} cy=${o[1]} rx=${a.scale*4.2} ry=${a.scale*4.2*.5} fill=${e("led")} />
      <ellipse cx=${o[0]} cy=${o[1]} rx=${a.scale*9} ry=${a.scale*9*.45} fill=${e("led")} opacity="0.45" />
    </g>
  </svg>`}function e9(V,t){let C=V.querySelector(".aq-led");C&&C.setAttribute("opacity",t.toFixed(3))}var wC=`
  .aq-water .pd-water { display: none; }
  .aq-water .pd-wet { opacity: 0.3; }
  .aq-water .pd-edge { stroke-opacity: 0.32; stroke-width: 0.45; }
  .aq-water .pd-rim { stroke-opacity: 0.16; stroke-width: 0.6; }
  .aq-water .pd-glint { display: none; }
  .aq-muted { filter: saturate(0.2); opacity: 0.55; transition: opacity 0.6s, filter 0.6s; }
  .aq-dark .aq-water .pd-edge { stroke-opacity: 0.16; }
  .aq-dark .aq-water .pd-rim { stroke-opacity: 0.3; }
`;function $C(){let V="demo_aqara_leak_zha",t="kitchen_sink_leak_sensor",C="Kitchen Sink Leak Sensor";return{platform:"zha",device:W(V,"LUMI","lumi.sensor_wleak.aq1","LUMI lumi.sensor_wleak.aq1",{name_by_user:C,sw_version:"0x00000005",identifiers:[["zha","00:15:8d:00:02:4a:7b:19"]]}),entities:[{entity_id:`binary_sensor.${t}`,state:"off",attributes:{friendly_name:C,device_class:"moisture"},reg:{name:null}},{entity_id:`sensor.${t}_battery`,state:"77",attributes:{friendly_name:`${C} Battery`,device_class:"battery",unit_of_measurement:"%",state_class:"measurement",battery_size:"CR2032",battery_quantity:1,battery_voltage:3.035},reg:{entity_category:"diagnostic"}},{entity_id:`sensor.${t}_device_temperature`,state:"70",attributes:{friendly_name:`${C} Device temperature`,device_class:"temperature",unit_of_measurement:"\xB0F",state_class:"measurement"},reg:{translation_key:"device_temperature",entity_category:"diagnostic"}},{entity_id:`button.${t}_identify`,state:"unknown",attributes:{friendly_name:`${C} Identify`,device_class:"identify"},reg:{entity_category:"diagnostic"}},{entity_id:`update.${t}_firmware`,state:"off",attributes:{friendly_name:`${C} Firmware`,device_class:"firmware",installed_version:"0x00000005",latest_version:"0x00000005"},reg:{entity_category:"config"}}],service:(e,H,r,L)=>HV(e,H,r,L),tick:tV({leak:`binary_sensor.${t}`,wetFrom:22,wetFor:46,period:110,checkIn:(e,H)=>{let r=3.035-.004*Math.sin(H/40);e.set(`sensor.${t}_battery`,String(Math.round((r-2.82)/.28*100)),{battery_voltage:Math.round(r*1e3)/1e3}),e.set(`sensor.${t}_device_temperature`,String(Math.round(70+Math.sin(H/90))))}})}}function HV(V,t,C,e){return t==="button"&&C==="press"&&V.set(e.entity_id,new Date().toISOString()),!0}function tV(V){let t=0,C=0;return(e,H)=>{t+=H;let r=t%V.period,L=r>=V.wetFrom&&r<V.wetFrom+V.wetFor,i=e.get(V.leak)?.state;if(i==="on"||i==="off"){let o=L?"on":"off";o!==i&&(e.set(V.leak,o),V.onReport?.(e))}C+=H,C>=60&&(C=0,V.checkIn?.(e,t))}}var _C=/sensor_wleak|flood\.agl02|flood\.acn001|sjcgq1[123]lm|wls-s01|wl-s02d|as010|water leak sensor/,VV=6,rV=60,LV=15,iV=2.85,N0=5e3,oV=1e3,L2=class L2 extends U{constructor(){super(...arguments);this.primaryRole="leak";this.viewBox=S2;this.defaultName="Aqara Water Leak Sensor";this.roleSpecs={leak:{domains:["binary_sensor"],keys:["water_leak","moisture","ias_zone","leak"],deviceClasses:["moisture"],patterns:[/_water_leak$/,/_moisture$/,/_ias_?zone$/,/_leak$/,/_flood$/],filter:C=>!["battery","connectivity","tamper","problem","update","safety"].includes(C.state?.attributes.device_class??""),anyOfDomain:!0},battery_low:{domains:["binary_sensor"],keys:["battery_low"],deviceClasses:["battery"],patterns:[/_battery_low$/]},battery:{domains:["sensor"],keys:["battery"],deviceClasses:["battery"],units:["%"],patterns:[/_battery$/]},voltage:{domains:["sensor"],keys:["voltage","battery_voltage"],deviceClasses:["voltage"],units:["mV","V"],patterns:[/_voltage$/]},temperature:{domains:["sensor"],keys:["device_temperature"],deviceClasses:["temperature"],patterns:[/_device_temperature$/,/_temperature$/]},linkquality:{domains:["sensor"],keys:["lqi","linkquality"],units:["lqi"],patterns:[/_linkquality$/,/_lqi$/]},rssi:{domains:["sensor"],keys:["rssi"],deviceClasses:["signal_strength"],units:["dBm"],patterns:[/_rssi$/]},last_seen:{domains:["sensor"],keys:["last_seen"],deviceClasses:["timestamp"],patterns:[/_last_seen$/]},identify:{domains:["button"],keys:["identify"],deviceClasses:["identify"],patterns:[/_identify$/]}};this.puddle=new O5(SC);this.clock=0;this.dripIn=.4;this.landings=[];this.ledFrom=-1;this.density=L2.densityFor(420);this.imagesReady=()=>this.bump()}static getConfigElement(){return document.createElement("aqara-water-leak-card-editor")}static getStubConfig(C){return m1(C,["zha","mqtt","homekit_controller","matter"],e=>_C.test(`${e.model} ${e.modelId}`))}defaultDevice(C){return Y1(C,["zha","mqtt","homekit_controller","matter"],e=>_C.test(`${e.model} ${e.modelId}`))[0]}demoFixture(){return $C()}getCardSize(){return 6}connectedCallback(){super.connectedCallback(),this.sinceTimer??=setInterval(()=>this._visible&&this.bump(),3e4)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.sinceTimer),this.sinceTimer=void 0}leak(){let C=this.ent("leak");if(!C)return"missing";if(C.state==="unavailable")return"unavailable";if(C.state!=="on"&&C.state!=="off")return"unknown";let e=C.state==="on";return(this._config?.invert?!e:e)?"wet":"dry"}reading(){let C=this.leak();return C==="wet"?!0:C==="dry"?!1:void 0}isOn(){let C=this.leak();return C==="wet"||C==="dry"}hasPower(){return!1}batteryPct(){return this.num("battery")}volts(){let C=this.num("voltage");return C!==void 0?this.attr("voltage","unit_of_measurement")==="mV"||C>100?C/1e3:C:this.num("battery","battery_voltage")}batteryLow(){if(this.isTrue("battery_low"))return!0;let C=this.batteryPct();if(C!==void 0&&C<=LV)return!0;let e=this.volts();return e!==void 0&&e<=iV}lastSeen(){let C=this.ent("last_seen");if(C&&C.state&&!["unknown","unavailable"].includes(C.state)){let H=Date.parse(C.state);if(Number.isFinite(H))return{at:H,exact:!0}}let e=0;for(let H of["leak","battery","voltage","temperature","linkquality","rssi","battery_low"]){let r=this.ent(H);if(!r||r.state==="unavailable")continue;let L=Date.parse((r.last_reported??r.last_updated)||"");Number.isFinite(L)&&(e=Math.max(e,L))}return e?{at:e,exact:!1}:void 0}since(){let C=this.ent("leak"),e=C?Date.parse(C.last_changed):NaN;return Number.isFinite(e)?e:void 0}span(C){let e=Math.max(0,Math.round(C/1e3));if(e<45)return;let H=Math.round(e/60);if(H<60)return{n:String(H),unit:"min"};let r=Math.floor(H/60);if(r<24)return H%60&&r<6?{n:`${r} h ${H%60}`,unit:"min"}:{n:String(r),unit:"h"};let L=Math.floor(r/24);return{n:String(L),unit:L===1?"day":"days"}}ago(C){let e=this.span(C);return e?`${e.n} ${e.unit}`:"under a minute"}agoText(C){let e=this.span(C);return e?`${e.n} ${e.unit} ago`:"just now"}clockTime(C){let e=new Date(C),H=this.h?.locale?.language||void 0,r=new Date().toDateString()===e.toDateString();try{return r?e.toLocaleTimeString(H,{hour:"numeric",minute:"2-digit"}):e.toLocaleString(H,{weekday:"short",hour:"numeric",minute:"2-digit"})}catch{return e.toISOString().slice(11,16)}}statusText(){let C=this.leak(),e=this.since();switch(C){case"missing":return"Not found";case"unavailable":return"Offline \xB7 no data";case"unknown":return"Waiting for the first report";case"wet":return e?`Leak detected \xB7 ${this.span(Date.now()-e)?this.ago(Date.now()-e):"just now"}`:"Leak detected";default:return e&&Date.now()-e<864e5?`Dry \xB7 since ${this.clockTime(e)}`:"Dry"}}alerts(){let C=[],e=this.leak(),H=this.since();if(e==="wet"?C.push({icon:p5,text:H?`Water at the sensor since ${this.clockTime(H)}${this.span(Date.now()-H)?` (${this.ago(Date.now()-H)})`:""}. Find the source and shut off the supply if needed.`:"Water at the sensor. Find the source and shut off the supply if needed.",tone:"error"}):e==="unavailable"?C.push({icon:V0,text:`No reports from the sensor, so a leak would go unnoticed. Zigbee marks a silent battery sensor unavailable (after ${VV} h in ZHA). Check the CR2032 and the distance to the nearest router.`,tone:"warn"}):e==="unknown"&&C.push({icon:E1,text:"No leak state yet. It appears with the sensor\u2019s next report.",tone:"info"}),this.batteryLow()&&e!=="unavailable"){let L=this.batteryPct(),i=this.volts(),o=[L!==void 0?`${this.fmt(L)} %`:"",i!==void 0?`${this.fmt(i,2)} V`:""].filter(Boolean).join(" \xB7 ");C.push({icon:n2,text:`Battery low${o?` (${o})`:""}. Replace the CR2032 under the screw-in bottom cap.`,tone:"warn"})}let r=this.lastSeen();return e==="dry"&&r?.exact&&Date.now()-r.at>2.5*rV*6e4&&C.push({icon:A1,text:`Not heard from for ${this.ago(Date.now()-r.at)}. It normally checks in about once an hour.`,tone:"warn"}),C}stats(){let C=[],e=this.leak(),H=this.since();if(C.push({key:"water",icon:e==="wet"?p5:B2,label:"Water",value:e==="wet"?"Wet":e==="dry"?"Dry":"\u2014",sub:e==="wet"||e==="dry"?H?`since ${this.clockTime(H)}`:void 0:e==="unavailable"?"Unavailable":"No data",tone:e==="wet"?"error":e==="dry"?"good":void 0,entity:this.eid("leak")}),this.ent("battery")||this.ent("voltage")){let M=this.batteryPct(),n=this.volts(),s=this.batteryLow();C.push({key:"battery",icon:s?n2:r3,label:"Battery",value:M!==void 0?this.fmt(M):n!==void 0?this.fmt(n,2):"\u2014",unit:M!==void 0?"%":n!==void 0?"V":void 0,sub:[M!==void 0&&n!==void 0?`${this.fmt(n,2)} V`:"",s?"low":"CR2032"].filter(Boolean).join(" \xB7 "),tone:s?"warn":void 0,entity:this.eid("battery")??this.eid("voltage")})}let r=this.ent("temperature");r&&C.push({key:"temp",icon:S1,label:"Sensor temp",value:this.fmt(this.num("temperature")),unit:r.attributes.unit_of_measurement,sub:"inside the sensor",entity:r.entity_id});let L=this.num("linkquality"),i=this.num("rssi");(this.ent("linkquality")||this.ent("rssi"))&&C.push({key:"signal",icon:U9,label:"Signal",value:L!==void 0?this.fmt(L):i!==void 0?this.fmt(i):"\u2014",unit:L!==void 0?"LQI":i!==void 0?"dBm":void 0,sub:L!==void 0?OC(L/255):i!==void 0?OC((i+95)/40):void 0,entity:this.eid("linkquality")??this.eid("rssi")});let o=this.lastSeen(),a=o?this.span(Date.now()-o.at):void 0;return C.push({key:"seen",icon:S7,label:"Last seen",value:o?a?a.n:"Now":"\u2014",unit:a?.unit,sub:o?`${a?"ago \xB7 ":""}${this.clockTime(o.at)}`:void 0,entity:this.eid("last_seen")}),C}static densityFor(C){let e=typeof window<"u"?Math.min(3,window.devicePixelRatio||1):1,H=C*e/S2[0];return Math.max(1,Math.min(4,Math.ceil(H*2)/2))}renderStage(){return bC({dark:this.dark,density:this.density,ready:this.imagesReady,muted:this.reading()===void 0},this.uid)}renderOverlay(){let C=this.leak();if(C==="missing")return g;let e=this.since(),H=C==="wet"?"Wet":C==="dry"?"Dry":C==="unavailable"?"Offline":"\u2014",r=C==="wet"?"Water at the probes":C==="dry"?"No water detected":C==="unavailable"?"No data":"Waiting for a report",L=this.lastSeen(),i=e?this.span(Date.now()-e):void 0,o=(C==="wet"||C==="dry")&&e?C==="wet"?`since ${this.clockTime(e)}${i?` \xB7 ${i.n} ${i.unit}`:""}`:i?`for ${i.n} ${i.unit}`:`since ${this.clockTime(e)}`:L?`last seen ${this.agoText(Date.now()-L.at)}`:"";return c`<div class="hero left">
      <div class="big ${C==="wet"?"wet":C==="dry"?"":"dim"}">${H}</div>
      <div class="cap">${r}</div>
      ${o?c`<div class="cap2">${o}</div>`:g}
    </div>`}renderControls(){if(!this.eid("identify")||!this.ent("identify")||this.st("identify")==="unavailable")return g;let e=this.ledFrom>=0&&performance.now()-this.ledFrom<N0;return c`<div class="chips">
      <button class="chip ${e?"on blinking":""}" title="Blink the sensor’s blue LED to find it" @click=${()=>this.identify()}>
        ${R(G9)} Identify <span class="state">${e?"Blinking":"Blink LED"}</span>
      </button>
    </div>`}identify(){let C=this.eid("identify");C&&(this.ledFrom=performance.now(),this.bump(),this.call("button","press",{entity_id:C}),setTimeout(()=>this.bump(),N0+50))}ledLevel(C){if(this.ledFrom<0)return 0;let e=C-this.ledFrom;if(e<0||e>N0)return 0;let H=e%oV;return H<30?H/30:H<230?1:H<330?1-(H-230)/100:0}wantsAnimation(){let C=this.reading();return C===!0||C===!1&&this.puddle.level>0||this.ledFrom>=0&&performance.now()-this.ledFrom<N0+100}onFrame(C,e){this.clock+=C;let H=this.reading(),r=H===!0;H!==void 0&&this.puddle.step(C,r),k5(this.renderRoot,"aq-water",this.puddle,.5+.5*Math.sin(this.clock*.6));let L=this.field;if(L)for(this.puddle.wet&&this.syncRipples(L),r&&(this.dripIn-=C,this.dripIn<=0&&(this.dripIn=1.1+Math.random()*.6,L.burst("fall",1),this.landings.push(this.clock+L2.FALL.seconds)));this.landings.length&&this.landings[0]<=this.clock;)this.landings.shift(),this.puddle.wet&&L.burst("ripple",3);e9(this.renderRoot,this.ledLevel(e))}updated(C){let e=this.reading(),H=this.animationsEnabled;e!==void 0&&(this.wetApplied===void 0||!H)&&this.puddle.settle(e),e!==void 0&&(this.wetApplied=e);let r=this.st("identify");if(r&&r!==this.lastIdentify){let i=Date.parse(r);this.lastIdentify!==void 0&&Number.isFinite(i)&&Date.now()-i<4e3&&performance.now()-this.ledFrom>N0&&(this.ledFrom=performance.now()-Math.max(0,Date.now()-i)),this.lastIdentify=r}super.updated(C),k5(this.renderRoot,"aq-water",this.puddle,.5),e9(this.renderRoot,H?this.ledLevel(performance.now()):0);let L=this.renderRoot.querySelector(".stage");if(L&&L.clientWidth>0){let i=L2.densityFor(L.clientWidth);i!==this.density&&(this.density=i,this.bump())}}syncRipples(C){let e=C9(Q1[0],Q1[1]),H=L2.FALL.land;this.silhouette??=typeof Path2D<"u"?new Path2D(yC):void 0;let r=this.dark;C.set("ripple",{kind:"ring",x:H[0],y:H[1],rate:this.animationsEnabled?0:1.4,angle:0,speed:[0,0],life:[.35,.95],size:[.8*e.scale,21*e.scale],alpha:r?.3:.38,color:r?"214,226,238":"255,255,255",width:.6,squash:e.squash,fadeIn:.06,clipPath:this.puddle.path2d(),clipOut:this.silhouette})}syncEffects(C){let e=L2.FALL,H=this.dark;C.set("fall",{kind:"streak",x:e.enter[0],y:e.enter[1],rate:0,angle:e.angle,speed:[e.speed,e.speed],life:[e.seconds+1/60,e.seconds+1/60],size:[1.1,1.1],alpha:H?.5:.75,color:H?"220,232,245":"255,255,255",fadeIn:0,trail:1/60,clip:[0,-20,S2[0],e.land[1]+20]}),this.puddle.wet?this.syncRipples(C):C.set("ripple",null)}};L2.styles=[j,L1,D`
      ${p1(wC)}
    `,D`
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
    `],L2.FALL=(()=>{let C=R1(Q1[0],Q1[1],Y4),e=0,H=J4;for(let n=0;n<30;n++){let s=(e+H)/2;R1(Q1[0],Q1[1],s)[1]>-4?e=s:H=s}let r=R1(Q1[0],Q1[1],e),i=Math.sqrt(2*9810*(J4-e/2)),a=e/i,M=Math.hypot(C[0]-r[0],C[1]-r[1]);return{land:C,enter:r,speed:M/a,seconds:a,angle:Math.atan2(C[1]-r[1],C[0]-r[0])}})();var Q3=L2;function OC(V){return V>=.6?"strong":V>=.35?"good":V>=.18?"fair":"weak"}var kC={barrelR:17.5,barrelX:[-20,14],cupR:14,cupEnd:40,ringX:[14,21],ringApothem:16.6,taperX:[-24,-20],bossR:9.5,bossTop:23,nutApothem:9.2,nutTop:27,drain:{x:-10,y:-5,r:6,z:23}},TC={flat:{u0:-8,u1:27,w:7.2,y0:27.3,y1:29.7},riser:{a:[26.5,28.6],b:[39,43.6],w:6.2,t:1.25},grip:{u0:38,u1:101,w:9,y:44,t:2.8}},t9=7,B1={x:43,z:-4,r:8},B5={zc:.5,a:70.3,b:29.5,n:3,crown:105.5,domeX:3,domeZ:1.2,bottom:66,seam:81};function j3(V,t){let C=V/60,e=(t-B5.zc)/29;return B5.crown-B5.domeX*C*C-B5.domeZ*e*e}var o1=[-36.4,-11.11-.9,0],E={x:4,z:18,w:26,h:31,d:8,heading:188},PC=16,V9=(()=>{let V=E.heading*Math.PI/180,t=[Math.cos(V),Math.sin(V)];return{along:t,across:[-t[1],t[0]],mid:PC}})();function G0(V,t,C){let{along:e,across:H}=V9,r=t-PC;return[E.x+H[0]*V+e[0]*r,-80+E.d/2+C,E.z+H[1]*V+e[1]*r]}var W0=[-8,12],H9=Math.PI/180,RC=(V,t)=>[V[0]-t[0],V[1]-t[1],V[2]-t[2]],K3=(V,t)=>V[0]*t[0]+V[1]*t[1]+V[2]*t[2],aV=(V,t)=>[V[1]*t[2]-V[2]*t[1],V[2]*t[0]-V[0]*t[2],V[0]*t[1]-V[1]*t[0]];function R5(V){let t=V.azimuth*H9,C=V.elevation*H9,e=[Math.sin(t)*Math.cos(C),Math.sin(C),Math.cos(t)*Math.cos(C)],H=[Math.cos(t),0,-Math.sin(t)],r=aV(e,H);if(V.roll){let o=V.roll*H9,a=Math.cos(o),M=Math.sin(o),n=[H[0]*a+r[0]*M,H[1]*a+r[1]*M,H[2]*a+r[2]*M];r=[r[0]*a-H[0]*M,r[1]*a-H[1]*M,r[2]*a-H[2]*M],H=n}let L=!Number.isFinite(V.distance),i=L?1200:V.distance;return{eye:[V.target[0]+e[0]*i,V.target[1]+e[1]*i,V.target[2]+e[2]*i],right:H,up:r,back:e,focal:L?0:V.scale*V.distance,scale:V.scale,cx:V.at[0],cy:V.at[1]}}function BC(V,t){let C=RC(t,V.eye),e=K3(C,V.right),H=K3(C,V.up),r=-K3(C,V.back);return V.focal>0?[V.cx+V.focal*e/r,V.cy-V.focal*H/r,r]:[V.cx+V.scale*e,V.cy-V.scale*H,r]}function FC(V,t){if(V.focal<=0)return V.scale;let C=-K3(RC(t,V.eye),V.back);return V.focal/C}var t1=[400,360],a5=R5({target:[0,12,0],azimuth:32,elevation:24,distance:700,scale:1.28,at:[252,210]}),_o={lr:{w:1067,h:1067,cam:R5({target:[0,0,0],azimuth:.8,elevation:1.7,distance:1500,scale:3.38,at:[541.5,425.9],roll:-.4})},video:{w:1280,h:720,cam:R5({target:[0,0,0],azimuth:0,elevation:12,distance:900,scale:3.71,at:[655,518]})},semi:{w:1e3,h:1e3,cam:R5({target:[0,40,0],azimuth:31.7,elevation:24.2,distance:1500,scale:5.73,at:[517.5,473.9],roll:-3.4})},bottom:{w:667,h:667,cam:R5({target:[0,0,0],azimuth:180,elevation:-90,distance:1/0,scale:4.26,at:[334,300]})},top:{w:1e3,h:640,cam:R5({target:[0,0,0],azimuth:0,elevation:90,distance:1/0,scale:6,at:[500,330]})}};var F1=V=>BC(a5,V),Y3=FC(a5,o1),DC=F1(o1),EC=F1([o1[0],-80+.4,o1[2]]),d1={x:DC[0],y:DC[1],floor:EC[1],landX:EC[0]},L9=(()=>{let V=F1([o1[0]-5,-80,o1[2]]),t=F1([o1[0]+5,-80,o1[2]]),C=F1([o1[0],-80,o1[2]-5]),e=F1([o1[0],-80,o1[2]+5]);return Math.hypot(e[0]-C[0],e[1]-C[1])/Math.hypot(t[0]-V[0],t[1]-V[1])})();function X3(V,t,C=.3){let e=F1([V,-80+C,t]);return[e[0],e[1]]}var i2={cx:W0[0],cy:W0[1],rx:58,squash:1,seed:3,spread:12,dry:10,recede:4,from:[o1[0],o1[2]],project:(V,t)=>X3(V,t)},NC=(()=>{let V=[[13,0],[15.5,18],[15.5,26],[3,E.h+4]],t=[];for(let[L,i]of V)for(let o of[-1,1])for(let a of[-E.d/2,E.d/2]){let M=F1(G0(o*L,i,a));t.push([M[0],M[1]])}t.sort((L,i)=>L[0]-i[0]||L[1]-i[1]);let C=(L,i,o)=>(i[0]-L[0])*(o[1]-L[1])-(i[1]-L[1])*(o[0]-L[0]),e=L=>{let i=[];for(let o of L){for(;i.length>=2&&C(i[i.length-2],i[i.length-1],o)<=0;)i.pop();i.push(o)}return i.slice(0,-1)},H=[...e(t),...e([...t].reverse())],r=0;return H.forEach((L,i)=>{let o=H[(i+1)%H.length];r+=L[0]*o[1]-o[0]*L[1]}),r>0&&H.reverse(),`M${H.map(([L,i])=>`${L.toFixed(2)} ${i.toFixed(2)}`).join(" L")}Z`})(),F5=(()=>{let V=[B1.x,j3(B1.x,B1.z)+.2,B1.z],t=F1(V),C=6.2,e=F1([V[0]+C,j3(V[0]+C,V[2])+.2,V[2]]),H=F1([V[0],j3(V[0],V[2]+C)+.2,V[2]+C]);return{cx:t[0],cy:t[1],a:[e[0]-t[0],e[1]-t[1]],b:[H[0]-t[0],H[1]-t[1]]}})(),D5=V=>V.toFixed(3),r9=V=>`matrix(${D5(F5.a[0]*V)} ${D5(F5.a[1]*V)} ${D5(F5.b[0]*V)} ${D5(F5.b[1]*V)} ${D5(F5.cx)} ${D5(F5.cy)})`,MV={idle:["#eafff0","#3ddc7a"],opening:["#eafff0","#3ddc7a"],closing:["#fff8de","#ffc23d"],alarm:["#ffe9e6","#ff3b30"]},IC=X3(W0[0]-8,W0[1]-30);function GC(V,t,C){let e=o=>`${t}-${o}`,H=o=>`url(#${e(o)})`,r=V.led==="off"||V.ledLevel<=0?void 0:MV[V.led],L=Math.max(.25,V.ledLevel),i=`0 0 ${t1[0]} ${t1[1]}`;return c`<canvas class="vz-back"></canvas>
    <svg class="vz-mid ${V.dark?"vz-dark":""}" viewBox=${i} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs>${G3(t,V.dark)}</defs>
      ${W3(t,"vz-pd",{x:IC[0],y:IC[1],rx:26,ry:26*L9})}
    </svg>
    <canvas class="vz-obj"></canvas>
    <svg class="vz-top" viewBox=${i} preserveAspectRatio="xMidYMid meet" role="img"
      aria-label="Zooz Titan valve actuator clamped over a ball valve on a copper water line">
      <defs>
        ${r?x`<radialGradient id=${e("led")} cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stop-color=${r[0]} stop-opacity="1" />
              <stop offset="0.35" stop-color=${r[1]} stop-opacity="0.9" />
              <stop offset="1" stop-color=${r[1]} stop-opacity="0" />
            </radialGradient>
            <radialGradient id=${e("halo")} cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stop-color=${r[1]} stop-opacity=${V.dark?.55:.4} />
              <stop offset="0.5" stop-color=${r[1]} stop-opacity=${V.dark?.16:.1} />
              <stop offset="1" stop-color=${r[1]} stop-opacity="0" />
            </radialGradient>
            <radialGradient id=${e("core")} cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stop-color=${r[1]} stop-opacity="0.95" />
              <stop offset="0.55" stop-color=${r[1]} stop-opacity="0.75" />
              <stop offset="1" stop-color=${r[1]} stop-opacity="0" />
            </radialGradient>`:x``}
        <radialGradient id=${e("bead")} cx="0.36" cy="0.3" r="0.78">
          <stop offset="0" stop-color="#ffffff" stop-opacity="0.95" />
          <stop offset="0.16" stop-color="#ffffff" stop-opacity="0.7" />
          <stop offset="0.32" stop-color="#dce8f3" stop-opacity="0.22" />
          <stop offset="0.78" stop-color="#9db2c6" stop-opacity="0.24" />
          <stop offset="1" stop-color="#3e5468" stop-opacity="0.7" />
        </radialGradient>
      </defs>
      ${r?x`<g class="vz-led ${V.led}" style=${`--vz-led:${(.35+.65*L).toFixed(3)}`}>
            <circle r="1" transform=${r9(2.6)} fill=${H("halo")} />
            <circle r="1" transform=${r9(.95)} fill=${H("core")} />
            <circle class="vz-led-hot" r="1" transform=${r9(.7)} fill=${H("led")} />
          </g>`:x``}
      <ellipse class="vz-bead" cx=${d1.x} cy=${d1.y} rx="0" ry="0" fill=${H("bead")} />
      ${C?x``:x`<text x=${t1[0]/2} y=${t1[1]/2} text-anchor="middle" font-size="12" fill="currentColor" opacity="0.6">3D view needs WebGL</text>`}
    </svg>`}var WC=`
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
`;var Z=V=>{let t=V.toFixed(4).replace(/0+$/,"");return t.endsWith(".")?`${t}0`:t},w2=V=>`vec3(${Z(V[0])}, ${Z(V[1])}, ${Z(V[2])})`;function JC(V,t=-1/0,C=3){let e=V.length,H=(d,l)=>[d[0]-l[0],d[1]-l[1],d[2]-l[2]],r=(d,l,A,v,h)=>{let u=(h-A)/(v-A);return[d[0]+(l[0]-d[0])*u,d[1]+(l[1]-d[1])*u,d[2]+(l[2]-d[2])*u]},L=d=>Math.hypot(d[0],d[1],d[2]),i=d=>d<0?H(V[0],H(V[1],V[0])):d>=e?H(V[e-1],H(V[e-2],V[e-1])):V[d],o=[];for(let d=0;d<e-1;d++){let[l,A,v,h]=[i(d-1),i(d),i(d+1),i(d+2)],u=0,f=u+Math.sqrt(L(H(A,l))),p=f+Math.sqrt(L(H(v,A))),m=p+Math.sqrt(L(H(h,v))),y=Math.max(8,Math.ceil(L(H(v,A))/.4));for(let w=0;w<y;w++){let S=f+(p-f)*w/y,_=r(l,A,u,f,S),P=r(A,v,f,p,S),N=r(v,h,p,m,S),V1=r(r(_,P,u,p,S),r(P,N,f,m,S),f,p,S);o.push([V1[0],Math.max(V1[1],t),V1[2]])}}o.push(V[e-1]);let a=(d,l)=>{let A=H(l,d),v=L(A)||1;return[A[0]/v,A[1]/v,A[2]/v]},M=Math.cos(C*Math.PI/180),n=[o[0]],s=a(o[0],o[1]);for(let d=1;d<o.length-1;d++){let l=a(o[d],o[d+1]);l[0]*s[0]+l[1]*s[1]+l[2]*s[2]<M&&(n.push(o[d]),s=l)}return n.push(o[o.length-1]),n}function UC(V,t,C){let e=L=>{let i=[1/0,1/0,1/0],o=[-1/0,-1/0,-1/0];for(let a of L)for(let M=0;M<3;M++)i[M]=Math.min(i[M],a[M]),o[M]=Math.max(o[M],a[M]);return{c:i.map((a,M)=>(a+o[M])/2),h:i.map((a,M)=>(o[M]-a)/2)}},H=e(t),r=[];for(let L=0;L<t.length-1;L+=8){let i=t.slice(L,Math.min(t.length,L+9)),o=e(i),a=i.slice(1).map((M,n)=>`    d = min(d, sdSeg(p, ${w2(i[n])}, ${w2(M)}));`).join(`
`);r.push(`  if (sdBox(p - ${w2(o.c)}, ${w2(o.h)}) < d) {
${a}
  }`)}return`float ${V}Box(vec3 p) { return sdBox(p - ${w2(H.c)}, ${w2(H.h.map(L=>L+C+1))}); }
float ${V}(vec3 p) {
  float d = 1e5;
${r.join(`
`)}
  return d - ${Z(C)};
}`}var y2=2.3,nV=JC([[-47,58,-23],[-49,53,-29.5],[-58,44,-32],[-71,26,-32],[-78,-6,-30],[-81,-44,-26],[-82.5,-66,-20.5],[-84.5,-80+6.5,-14.5],[-87.5,-80+3.4,-10],[-92,-80+y2+.25,-6],[-98,-80+y2+.02,-2.5],[-120,-80+y2,2],[-200,-80+y2,8],[-340,-80+y2,11],[-560,-80+y2,12]],-80+y2),b2=1.1,sV=JC([...[[3.2,4],[6,3.95],[10,3.6],[14,2.95],[18,2.2],[22,1.6],[26,1.25],[30,1.1]].map(([V,t])=>G0(0,E.h+V,t-E.d/2)),[E.x-61,-80+b2,E.z-4.5],[E.x-84,-80+b2,E.z-2],[E.x-118,-80+b2,E.z+3],[E.x-184,-80+b2,E.z+9],[E.x-334,-80+b2,E.z+15],[-640,-80+b2,E.z+16]],-80+b2),qC=(()=>{let V=[1/0,1/0,1/0],t=[-1/0,-1/0,-1/0];for(let C of[-E.w/2-3,E.w/2+3])for(let e of[-1,E.h+4.5])for(let H of[-E.d/2-.5,E.d/2+1]){let r=G0(C,e,H);for(let L=0;L<3;L++)V[L]=Math.min(V[L],r[L]),t[L]=Math.max(t[L],r[L])}return{c:V.map((C,e)=>(C+t[e])/2),h:V.map((C,e)=>(t[e]-C)/2)}})(),{along:QC,across:KC,mid:dV}=V9,z0=.22,o2=B5,T=kC,K=TC,M5=(()=>{let[V,t]=K.riser.a,[C,e]=K.riser.b,H=Math.hypot(C-V,e-t);return{cu:(V+C)/2,cy:(t+e)/2,ca:(C-V)/H,sa:(e-t)/H,hl:H/2}})(),lV=`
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
  float barrel = sdCyl(r, p.x - ${Z((T.barrelX[0]+T.barrelX[1])/2)}, ${Z(T.barrelR)}, ${Z((T.barrelX[1]-T.barrelX[0])/2)}, 3.0);
  float taper = max(r - mix(${Z(T.barrelR-1.5)}, ${Z(T.cupR)}, clamp((${Z(T.barrelX[0])} - p.x) / ${Z(T.taperX[1]-T.taperX[0])}, 0.0, 1.0)), abs(p.x - ${Z((T.taperX[0]+T.taperX[1])/2)}) - ${Z((T.taperX[1]-T.taperX[0])/2+.6)});
  float ring = max(sdHex(p.yz, ${Z(T.ringApothem)}) - 0.6, abs(p.x - ${Z((T.ringX[0]+T.ringX[1])/2)}) - ${Z((T.ringX[1]-T.ringX[0])/2)});
  // sweat cups, with a small bead at each mouth
  float cupL = sdCyl(r, p.x - ${Z((T.taperX[0]-T.cupEnd)/2)}, ${Z(T.cupR)}, ${Z((T.cupEnd+T.taperX[0])/2)}, 1.0);
  float cupR = sdCyl(r, p.x - ${Z((T.ringX[1]+T.cupEnd)/2)}, ${Z(T.cupR)}, ${Z((T.cupEnd-T.ringX[1])/2)}, 1.0);
  float body = smin(barrel, min(taper, cupL), 2.0);
  body = min(body, min(ring, cupR));
  // stem neck and hex packing nut
  float boss = sdCyl(length(p.xz), p.y - ${Z(T.bossTop-6)}, ${Z(T.bossR)}, 6.0, 1.4);
  body = smin(body, boss, 3.0);
  float nut = max(sdHex(p.xz, ${Z(T.nutApothem)}) - 0.4, abs(p.y - ${Z((T.bossTop+T.nutTop)/2)}) - ${Z((T.nutTop-T.bossTop)/2)});
  body = min(body, nut);
  // drain cap on the front, low on the barrel
  vec2 dc = p.xy - vec2(${Z(T.drain.x)}, ${Z(T.drain.y)});
  float cap = sdCyl(length(dc), p.z - ${Z(T.drain.z-5)}, ${Z(T.drain.r)}, 5.0, 0.9);
  body = smin(body, cap, 1.4);
  vec2 res = vec2(body, M_BRASS);
  // solder fillets where the pipe enters the cups
  float solder = length(vec2(r - ${Z(11.11+.3)}, ax - ${Z(T.cupEnd+.15)})) - 1.0;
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
  float sleeveBot = uBare > 0.5 ? 36.0 : ${Z(36+t9)};
  float sleeve = sdCyl(pr, q.y - 0.5 * (sleeveBot + 57.1), 12.6, 0.5 * (57.1 - sleeveBot), 0.9);
  // fork (grey Delrin, as on the LR): a U round the foot of the sleeve, rounded behind and open in
  // front, its two prongs reaching forward either side of the handle with a short tooth at each tip
  // (the underside, straight-on and parts shots). Installed, it rides on the handle FORK_LIFT higher
  // than it hangs in the product shots, which are rendered with uBare.
  vec3 qf0 = q - vec3(0.0, uBare > 0.5 ? 0.0 : ${Z(t9)}, 0.0);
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
  float flatEnd = sdRBox(q - vec3(0.0, ${Z((K.flat.y0+K.flat.y1)/2)}, ${Z((K.flat.u0+K.flat.u1)/2)}), vec3(${Z(K.flat.w)}, ${Z((K.flat.y1-K.flat.y0)/2)}, ${Z((K.flat.u1-K.flat.u0)/2)}), 0.8);
  vec2 rl = vec2(q.z - ${Z(M5.cu)}, q.y - ${Z(M5.cy)});
  rl = vec2(${Z(M5.ca)} * rl.x + ${Z(M5.sa)} * rl.y, -${Z(M5.sa)} * rl.x + ${Z(M5.ca)} * rl.y);
  float ris = sdRBox(vec3(q.x, rl.y, rl.x), vec3(${Z(K.riser.w)}, ${Z(K.riser.t)}, ${Z(M5.hl+1.2)}), 0.6);
  float metal = min(flatEnd, ris);
  float stem = sdCyl(pr, q.y - ${Z((T.nutTop+K.flat.y0)/2)}, 3.6, ${Z((K.flat.y0-T.nutTop)/2+.4)}, 0.3);
  float lnut = max(sdHex(q.xz, 5.0) - 0.3, abs(q.y - ${Z(K.flat.y1+1.75)}) - 1.75);
  metal = min(metal, min(stem, lnut));
  if (uBare > 0.5) return res;
  res = opU(res, vec2(metal, M_STEEL));
  float gl2 = sdRect(vec2(q.x, q.z - ${Z((K.grip.u0+K.grip.u1)/2)}), vec2(${Z(K.grip.w)}, ${Z((K.grip.u1-K.grip.u0)/2)}), 5.0);
  vec2 gw = vec2(gl2 + 2.4, abs(q.y - ${Z(K.grip.y)}) - ${Z(K.grip.t)} + 2.4);
  float grip = min(max(gw.x, gw.y), 0.0) + length(max(gw, 0.0)) - 2.4;
  res = opU(res, vec2(grip, M_GRIP));
  return res;
}

// ---- housing, legs and collar --------------------------------------------------------------------
/** Plan of the housing: a superellipse, squarer behind (where the legs come down) than in front. */
float sdPlan(vec2 q) {
  vec2 ab = vec2(${Z(o2.a)}, ${Z(o2.b)});
  float n = q.y < 0.0 ? 3.4 : ${Z(o2.n)};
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
  vec2 q = vec2(p.x, p.z - ${Z(o2.zc)});
  float dp = sdPlan(q);
  float top = ${Z(o2.crown)} - ${Z(o2.domeX)} * (q.x / 60.0) * (q.x / 60.0) - ${Z(o2.domeZ)} * (q.y / 29.0) * (q.y / 29.0);
  // the underside is about 3 mm higher at the right end of the arch than the left (LR shot)
  float bot = ${Z(o2.bottom)} + 0.6 + 1.5 * clamp(p.x / 30.0, -1.0, 1.0);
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
${UC("powerCable",nV,y2)}
${UC("probeLead",sV,b2)}
/**
 * The leak probe, lying flat. In its own frame x runs across its face, y along it from the feet to the
 * peak and z out of its face, which looks up.
 */
vec2 mapProbe(vec3 p) {
  vec3 q0 = p - vec3(${Z(E.x)}, ${Z(-80+E.d/2)}, ${Z(E.z)});
  vec3 q = vec3(dot(q0.xz, vec2(${Z(KC[0])}, ${Z(KC[1])})), dot(q0.xz, vec2(${Z(QC[0])}, ${Z(QC[1])})) + ${Z(dV)}, q0.y);
  float ux = abs(q.x);
  float wz = abs(q.z);
  // outline of the tab: square sides, a low roof up to the peak, two feet with a notch between them
  float outline = max(max(ux - ${Z(E.w/2)}, (q.y + 0.54 * ux - ${Z(E.h)}) * 0.88), -q.y);
  outline = max(outline, -max(ux - 7.5, (q.y + 0.47 * ux - 6.0) * 0.905));
  // its faces: flat below a shallow V across them, bevelled back above it toward the peak
  float faces = max(wz - ${Z(E.d/2)}, (wz + ${Z(z0)} * q.y - ${Z(z0*.35)} * ux - ${Z(E.d/2+z0*17.7)}) * ${Z(1/Math.hypot(1,z0,z0*.35))});
  float d = rinter(outline, faces, 0.8);
  // a mounting ear at each shoulder: a short tube through the tab
  vec2 ec = vec2(ux - 11.0, q.y - 22.0);
  d = smin(d, sdCyl(length(ec), q.z, 4.0, ${Z(E.d/2)}, 0.7), 1.2);
  d = max(d, 1.8 - length(ec));
  // strain relief at the peak, with a ring round its top
  float rr = length(q.xz);
  d = smin(d, sdCyl(rr, q.y - ${Z(E.h+.8)}, 2.3, 2.6, 0.5), 1.0);
  d = min(d, sdCyl(rr, q.y - ${Z(E.h+2.6)}, 2.8, 0.45, 0.3));
  vec2 res = vec2(d, M_PROBE);
  // the two pins: metal strips showing in a window on the face, and their ends in the notch between the feet
  float strips = sdRBox(vec3(ux - 1.8, q.y - 10.5, q.z - ${Z(E.d/2-.1)}), vec3(0.75, 3.6, 0.4), 0.2);
  float pins = sdRBox(vec3(ux - 1.8, q.y - 3.3, q.z), vec3(0.7, 2.6, 0.45), 0.2);
  return opU(res, vec2(min(strips, pins), M_CONTACT));
}

vec2 mapObj(vec3 p) {
  vec2 res = vec2(max(length(p.yz) - ${Z(11.11)}, abs(p.x) - 900.0), M_COPPER);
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
  if (sdBox(p - ${w2(qC.c)}, ${w2(qC.h)}) < res.x) res = opU(res, mapProbe(p));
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
      float sg = 1.0 - smoothstep(0.18, 0.55, abs(p.y - ${Z(o2.seam)}));
      mt.alb *= 1.0 - 0.55 * sg * step(abs(n.y), 0.85);
      aoK *= 1.0 - 0.35 * sg;
      if (n.y > 0.8) {
        vec2 lp = vec2(p.x + 41.0, -(p.z + 5.0));
        float lg = sdLogo(lp);
        float cov = 1.0 - smoothstep(-0.25, 0.25, lg);
        mt.alb = mix(mt.alb, vec3(0.42, 0.43, 0.45), cov * 0.85);
        vec2 bp = p.xz - vec2(${Z(B1.x)}, ${Z(B1.z)});
        float br = length(bp);
        float ring = 1.0 - smoothstep(0.12, 0.45, abs(br - ${Z(B1.r)}));
        mt.alb *= 1.0 - 0.16 * ring;
        float inside = 1.0 - smoothstep(${Z(B1.r-.4)}, ${Z(B1.r)}, br);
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
    float machined = step(${Z(T.ringX[1])}, abs(p.x)) + step(${Z(T.bossTop)}, p.y);
    mt.rough = mix(mt.rough, 0.24, clamp(machined, 0.0, 1.0));
    n = normalize(n + 0.06 * (vec3(vnoise3(p * 4.0), vnoise3(p * 4.0 + 7.0), vnoise3(p * 4.0 + 13.0)) - 0.5));
    frostable = 1.0;
    wetK = 1.0;
  } else if (m == M_COPPER) {
    mt.metal = 1.0;
    float ox = fbm2(vec2(p.x * 0.018, atan(p.y, p.z) * 0.9));
    float streak = vnoise(vec2(p.x * 0.004, atan(p.y, p.z) * 9.0));
    float nearJoint = 1.0 - smoothstep(${Z(T.cupEnd+1)}, ${Z(T.cupEnd+9)}, abs(p.x));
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
    float dj = length(vec2(p.x - ${Z(o1[0])}, max(p.y - ${Z(o1[1]+3)}, 0.0)));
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
  float tF = rd.y < 0.0 ? (${Z(-80)} - ro.y) / rd.y : 1e9;
  float tW = rd.z < 0.0 ? (${Z(-62)} - ro.z) / rd.z : 1e9;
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
  float corner = isFloor > 0.5 ? p.z - ${Z(-62)} : p.y - ${Z(-80)};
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
        float tw2 = r.z < 0.0 ? (${Z(-62)} - p.z) / r.z : 1e9;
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
`,pV=`
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`,AV=["uOrigin","uStep","uH","uEye","uRight","uUp","uBack","uFocal","uScale","uCenter","uAngle","uFrost","uWet","uDark","uLayer","uWater","uTint","uBare"],K1,jC=!1,o9=new Set;function Ce(V){return o9.add(V),()=>o9.delete(V)}function YC(V,t,C){let e=V.createShader(t);if(V.shaderSource(e,C),V.compileShader(e),!V.getShaderParameter(e,V.COMPILE_STATUS)&&!V.isContextLost()){let H=V.getShaderInfoLog(e);throw new Error(`zooz shader: ${H}`)}return e}function XC(V){let t=V.getContext("webgl",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,preserveDrawingBuffer:!1,powerPreference:"default"});if(!t)return;let C=t.createProgram();if(t.attachShader(C,YC(t,t.VERTEX_SHADER,pV)),t.attachShader(C,YC(t,t.FRAGMENT_SHADER,lV)),t.bindAttribLocation(C,0,"aPos"),t.linkProgram(C),!t.getProgramParameter(C,t.LINK_STATUS)&&!t.isContextLost())throw new Error(`zooz shader link: ${t.getProgramInfoLog(C)}`);t.useProgram(C);let e=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,e),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0);let H={};for(let r of AV)H[r]=t.getUniformLocation(C,r);return{gl:t,canvas:V,prog:C,u:H}}function ee(){if(K1||jC)return K1;if(typeof document>"u")return;let V=document.createElement("canvas");V.width=64,V.height=64;try{K1=XC(V)}catch(t){console.warn(t),K1=void 0}if(!K1){jC=!0;return}return V.addEventListener("webglcontextlost",t=>{t.preventDefault(),K1=void 0}),V.addEventListener("webglcontextrestored",()=>{try{K1=XC(V)}catch{K1=void 0}if(K1)for(let t of o9)t()}),K1}function J3(){return!!ee()}function C7(V,t,C,e,H,r,L,i=[1,.55,.45],o=!0){let a=ee();if(!a)return!1;let{gl:M,canvas:n,u:s}=a;if(M.isContextLost())return!1;let d=Math.max(1,Math.round(e.w*H)),l=Math.max(1,Math.round(e.h*H));return(n.width<d||n.height<l)&&(n.width=Math.max(n.width,d),n.height=Math.max(n.height,l)),M.viewport(0,0,d,l),M.disable(M.SCISSOR_TEST),M.uniform2f(s.uOrigin,e.x,e.y),M.uniform2f(s.uStep,e.w/d,e.h/l),M.uniform1f(s.uH,l),M.uniform3fv(s.uEye,V.eye),M.uniform3fv(s.uRight,V.right),M.uniform3fv(s.uUp,V.up),M.uniform3fv(s.uBack,V.back),M.uniform1f(s.uFocal,V.focal),M.uniform1f(s.uScale,V.scale),M.uniform2f(s.uCenter,V.cx,V.cy),M.uniform1f(s.uAngle,t.angle*Math.PI/180),M.uniform1f(s.uFrost,t.frost),M.uniform1f(s.uWet,t.wet),M.uniform1f(s.uDark,t.dark?1:0),M.uniform1f(s.uLayer,C==="backdrop"||C==="water"?0:C==="objects"?1:2),M.uniform1f(s.uWater,C==="water"?1:0),M.uniform3fv(s.uTint,i),M.uniform1f(s.uBare,t.bare?1:0),M.clearColor(0,0,0,0),M.clear(M.COLOR_BUFFER_BIT),M.drawArrays(M.TRIANGLES,0,3),r.save(),r.imageSmoothingEnabled=!0,r.imageSmoothingQuality="high",o&&r.clearRect(L.x,L.y,L.w,L.h),r.drawImage(n,0,n.height-l,d,l,L.x,L.y,L.w,L.h),r.restore(),!0}var He=(()=>{let V=[],t=[],C=i2.rx*1.4;for(let[i,o]of[[i2.cx,i2.cy],i2.from??[i2.cx,i2.cy]])for(let a=0;a<24;a++){let M=a/24*Math.PI*2,n=X3(i+Math.cos(M)*C,o+Math.sin(M)*C);V.push(n[0]),t.push(n[1])}let e=Math.max(0,Math.floor(Math.min(...V))-2),H=Math.max(0,Math.floor(Math.min(...t))-2),r=Math.min(t1[0],Math.ceil(Math.max(...V))+2),L=Math.min(t1[1],Math.ceil(Math.max(...t))+2);return{x:e,y:H,w:r-e,h:L-H}})(),e7=V=>V.getContext("2d"),H7=class{constructor(t){this.root=t;this.dry=document.createElement("canvas");this.wet=document.createElement("canvas");this.keys={back:"",wet:"",obj:""};this.slow=!1}reset(){this.keys={back:"",wet:"",obj:""}}canvases(){let t=this.root.querySelector("canvas.vz-back"),C=this.root.querySelector("canvas.vz-obj");return t&&C?[t,C]:void 0}density(t){let C=t.clientWidth;if(!C)return 0;let e=typeof window<"u"?Math.min(2.5,window.devicePixelRatio||1):1;return Math.max(.5,Math.min(3,C*e/t1[0]))}paint(t,C,e){if(!J3())return!1;let H=this.canvases();if(!H)return!0;let[r,L]=H,i=this.density(L);if(!i)return!0;let o=Math.round(t1[0]*i),a=Math.round(t1[1]*i);(L.width!==o||L.height!==a)&&(L.width=r.width=o,L.height=r.height=a,this.reset());let M=e==="final",n=Math.round(t.angle*10)/10,s=!1,d=`${o}|${t.dark}|${n}|${e}`;if(d!==this.keys.back){let A=i*(M?.65:.4);this.dry.width=Math.max(1,Math.round(t1[0]*A)),this.dry.height=Math.max(1,Math.round(t1[1]*A));let v=e7(this.dry);if(!v)return!0;C7(a5,t,"backdrop",{x:0,y:0,w:t1[0],h:t1[1]},A,v,{x:0,y:0,w:this.dry.width,h:this.dry.height}),this.keys.back=d,this.keys.wet="",s=!0}if(C.wet&&this.keys.wet!==d){let A=He,v=i*(M?.75:.45);this.wet.width=Math.max(1,Math.round(A.w*v)),this.wet.height=Math.max(1,Math.round(A.h*v));let h=e7(this.wet);h&&C7(a5,t,"water",A,v,h,{x:0,y:0,w:this.wet.width,h:this.wet.height}),this.keys.wet=d,s=!0}s&&this.composite(C);let l=`${o}|${t.dark}|${n}|${t.frost.toFixed(2)}|${t.wet.toFixed(2)}|${e}`;if(l!==this.keys.obj){let A=e7(L);if(!A)return!0;let v=M&&!this.slow?Math.min(2,Math.sqrt(24e5/(o*a))):Math.min(1,1.6/i),h=performance.now();C7(a5,t,"objects",{x:0,y:0,w:t1[0],h:t1[1]},i*v,A,{x:0,y:0,w:o,h:a}),M&&performance.now()-h>400&&(this.slow=!0),this.keys.obj=l}return!0}composite(t){let C=this.canvases();if(!C||!this.keys.back)return;let[e]=C,H=e7(e);if(!H||(H.setTransform(1,0,0,1,0,0),H.imageSmoothingEnabled=!0,H.imageSmoothingQuality="high",H.clearRect(0,0,e.width,e.height),H.drawImage(this.dry,0,0,e.width,e.height),!t.wet||!this.keys.wet||typeof Path2D>"u"))return;let r=e.width/t1[0],L=He;H.save(),H.setTransform(r,0,0,r,0,0),H.clip(new Path2D(t.outline())),H.setTransform(1,0,0,1,0,0),H.drawImage(this.wet,0,0,this.wet.width,this.wet.height,L.x*r,L.y*r,L.w*r,L.h*r),H.restore()}};var t7=6;function te(V={}){let t="demo_zooz_zac36",C="main_water_valve",e={sw:`switch.${C}`,open:`binary_sensor.${C}_on_open`,leak:`binary_sensor.${C}_water_leak_detected`,temp:`sensor.${C}_air_temperature`,over:`binary_sensor.${C}_overheat_detected`,under:`binary_sensor.${C}_underheat_detected`,jam:`binary_sensor.${C}_valve_jammed`,mains:`binary_sensor.${C}_ac_mains_re_connected`,mainsLost:`binary_sensor.${C}_ac_mains_disconnected`,batLow:`binary_sensor.${C}_back_up_battery_is_low`,batGone:`binary_sensor.${C}_back_up_battery_disconnected`,bat:`sensor.${C}_battery_level`,invert:`select.${C}_invert_water_valve_report`,autoClose:`select.${C}_allow_valve_control_water_leak_detected`,led:`number.${C}_led_brightness_level`},H=!!V.battery,r=m=>`Main Water Valve ${m}`,L={entity_category:"diagnostic"},i={entity_category:"config"},o=["Disable","Enable"],a=[{entity_id:e.sw,state:"on",attributes:{friendly_name:"Main Water Valve"}},{entity_id:e.open,state:"on",attributes:{friendly_name:r("On / Open")}},{entity_id:e.leak,state:"off",attributes:{friendly_name:r("Water leak detected"),device_class:"moisture"}},{entity_id:e.temp,state:"61.4",attributes:{friendly_name:r("Air temperature"),device_class:"temperature",state_class:"measurement",unit_of_measurement:"\xB0F"}},{entity_id:e.over,state:"off",attributes:{friendly_name:r("Overheat detected"),device_class:"heat"},reg:L},{entity_id:e.under,state:"off",attributes:{friendly_name:r("Underheat detected"),device_class:"heat"},reg:L},{entity_id:e.jam,state:"off",attributes:{friendly_name:r("Valve jammed"),device_class:"problem"},reg:L},{entity_id:e.mains,state:"on",attributes:{friendly_name:r("AC mains re-connected"),device_class:"plug"},reg:L},{entity_id:e.mainsLost,state:"off",attributes:{friendly_name:r("AC mains disconnected")},reg:L},{entity_id:`binary_sensor.${C}_power_has_been_applied`,state:"off",attributes:{friendly_name:r("Power has been applied")},reg:L},{entity_id:e.batLow,state:"off",attributes:{friendly_name:r("Back-up battery is low")},reg:L},{entity_id:e.batGone,state:H?"off":"on",attributes:{friendly_name:r("Back-up battery disconnected")},reg:L},{entity_id:e.bat,state:H?"100":"0",attributes:{friendly_name:r("Battery level"),device_class:"battery",state_class:"measurement",unit_of_measurement:"%"},reg:L},{entity_id:`binary_sensor.${C}_low_battery_level`,state:"off",attributes:{friendly_name:r("Low battery level"),device_class:"battery"},reg:L},{entity_id:`button.${C}_identify`,state:"unknown",attributes:{friendly_name:r("Identify")},reg:i},{entity_id:`button.${C}_ping`,state:"unknown",attributes:{friendly_name:r("Ping")},reg:{...i,translation_key:"ping"}},{entity_id:`sensor.${C}_node_status`,state:"alive",attributes:{friendly_name:r("Node status"),device_class:"enum",options:["alive","dead","unknown","asleep","awake"]},reg:{...L,translation_key:"node_status"}},{entity_id:`update.${C}_firmware`,state:"off",attributes:{friendly_name:r("Firmware"),installed_version:"2.10.0",latest_version:"2.10.0"},reg:i},{entity_id:e.invert,state:"Disable",attributes:{friendly_name:r("Invert Water Valve Report"),options:o},reg:i},{entity_id:e.autoClose,state:"Enable",attributes:{friendly_name:r("Allow Valve Control - Water Leak Detected"),options:o},reg:i},{entity_id:e.led,state:"80",attributes:{friendly_name:r("LED Brightness Level"),min:0,max:99,step:1,mode:"slider",unit_of_measurement:"%"},reg:i}],M=0,n,s=V.leaks===!1?1/0:24,d=1/0,l=1/0,A=(m,y)=>m.get(y)?.state,v=m=>A(m,e.invert)==="Enable",h=m=>A(m,e.open)==="on",u=(m,y)=>{m.set(e.sw,y!==v(m)?"on":"off"),m.set(e.open,y?"on":"off")},f=m=>A(m,e.leak)==="on"&&A(m,e.autoClose)!=="Disable",p=(m,y)=>{if(n?.open===y)return;if(!n&&h(m)===y){u(m,y);return}let w=n?t7-Math.max(0,n.at-M):t7;n={open:y,at:M+Math.max(.5,w)}};return{platform:"zwave_js",device:W(t,"Zooz","ZAC36","Titan Water Valve Actuator",{name_by_user:"Main Water Valve",sw_version:"2.10.0"}),entities:a,service(m,y,w,S){let _=S.entity_id;if(_===e.sw&&y==="switch"){if(f(m))return!0;let P=w==="turn_on"?!0:w==="turn_off"?!1:A(m,e.sw)!=="on";return p(m,P!==v(m)),!0}if(y==="select"&&w==="select_option"){let P=String(S.option);return m.set(_,P),_===e.invert&&u(m,h(m)),!0}return y==="number"&&w==="set_value"?(m.set(_,String(Math.round(Number(S.value)))),!0):y==="button"&&w==="press"?(m.set(_,new Date().toISOString()),!0):!1},tick(m,y){M+=y;let w=61.4+1.6*Math.sin(M/420*Math.PI*2)+.35*Math.sin(M/37),S=Number(A(m,e.temp));(!Number.isFinite(S)||Math.abs(S-w)>=.1)&&m.set(e.temp,w.toFixed(1)),n&&M>=n.at&&(u(m,n.open),n=void 0),M>=s&&(s=1/0,m.set(e.leak,"on"),A(m,e.autoClose)!=="Disable"&&p(m,!1),d=M+34),M>=d&&(d=1/0,m.set(e.leak,"off"),l=M+14),M>=l&&(l=1/0,(!h(m)||n?.open===!1)&&p(m,!0),s=M+150)}}}var Ve=32,mV=104,re=20,a9=9810*Y3,cV=4,uV=8,Le=(V,t,C)=>V<t?Math.min(t,V+C):Math.max(t,V-C),ae=V=>`${V.objectId} ${String(V.reg?.name??V.state?.attributes.friendly_name??"").toLowerCase().replace(/[^a-z0-9]+/g,"_")}`,g1=V=>t=>V.test(ae(t)),ie=V=>V.manufacturer.includes("zooz")&&/zac36|titan/.test(V.model);function oe(V,t){let C=(t-V.t0)/1e3;if(C<=0||V.dur<=0)return C<=0?V.from:V.to;if(C>=V.dur)return V.to;let e=Math.min(.25,V.dur/2),H=1/(V.dur-e),r;return C<e?r=.5*H*C*C/e:C>V.dur-e?r=1-.5*H*(V.dur-C)**2/e:r=.5*H*e+H*(C-e),V.from+(V.to-V.from)*r}var U0=class extends U{constructor(){super(...arguments);this.primaryRole="valve";this.viewBox=t1;this.defaultName="Zooz Titan Valve Actuator";this.roleSpecs={valve:{domains:["valve","switch"],deviceClasses:["water"],patterns:[/valve|titan|water|zac36/],filter:C=>!C.reg?.entity_category,anyOfDomain:!0},position:{domains:["binary_sensor"],patterns:[/_on_open(_\d+)?$/],names:[/on\s*\/\s*open/i],filter:g1(/on_open|valve_operation|valve_position/)},leak:{domains:["binary_sensor"],deviceClasses:["moisture"],patterns:[/water_leak/],filter:C=>C.state?.attributes.device_class==="moisture"||g1(/leak/)(C)},temperature:{domains:["sensor"],deviceClasses:["temperature"],patterns:[/air_temperature$/],filter:C=>!/battery/.test(C.objectId)},freeze:{domains:["binary_sensor"],deviceClasses:["heat","cold"],patterns:[/underheat/],filter:g1(/underheat|freez/)},overheat:{domains:["binary_sensor"],deviceClasses:["heat"],patterns:[/overheat/],filter:g1(/overheat/)},jammed:{domains:["binary_sensor"],deviceClasses:["problem"],patterns:[/valve_jammed$/],filter:g1(/jam/)},mains:{domains:["binary_sensor"],deviceClasses:["plug","power"],patterns:[/ac_mains_re_connected$/],filter:g1(/mains_re_?connected|mains_connected/)},mains_lost:{domains:["binary_sensor"],patterns:[/ac_mains_disconnected$/],filter:g1(/mains_disconnected/)},battery:{domains:["sensor"],deviceClasses:["battery"],units:["%"],patterns:[/battery_level$/],filter:g1(/battery/)},battery_low:{domains:["binary_sensor"],patterns:[/back_up_battery_is_low$/],filter:g1(/back_?up_battery_is_low|backup_battery_low/)},battery_missing:{domains:["binary_sensor"],patterns:[/back_up_battery_disconnected$/],filter:g1(/back_?up_battery_disconnected/)},led:{domains:["number"],patterns:[/led_brightness/],names:[/led brightness/i],filter:g1(/led/)},invert_report:{domains:["select","switch"],patterns:[/invert_water_valve_report$/],filter:g1(/invert/)},leak_close:{domains:["select","switch"],patterns:[/allow_valve_control_water_leak_detected$/],filter:C=>g1(/allow_valve_control_water_leak/)(C)&&!/freeze/.test(ae(C))}};this.leakCleared=!1;this.puddle=new O5(i2);this.puddleReady=!1;this.frostShown=0;this.wetShown=0;this.drip={phase:0,interval:1.2,left:0,t:0};this.impacts=[]}static getConfigElement(){return document.createElement("zooz-zac36-card-editor")}static getStubConfig(C){return m1(C,["zwave_js"],ie)}demoFixture(){return te()}defaultDevice(C){return Y1(C,["zwave_js"],ie)[0]}afterResolve(C){let e=this.roles.valve;if(this._config?.entities?.valve||!e?.startsWith("switch.")||!this.deviceId)return;let H=Object.values(C.entities??{}).find(r=>r.device_id===this.deviceId&&r.entity_id.startsWith("valve.")&&C.states[r.entity_id]);H&&(this.roles.valve=H.entity_id)}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.intentTimer),clearTimeout(this.finalTimer),this.unRestore?.(),this.unRestore=void 0,this.ro?.disconnect(),this.ro=void 0,this.stage=void 0}valveDomain(){return!!this.eid("valve")?.startsWith("valve.")}switchOnIsOpen(){let C=this._config?.invert;if(C===!0||C==="on")return!1;if(C===!1||C==="off")return!0;let e=this.ent("invert_report");if(C1(e)){let H=e.state.toLowerCase();if(["enable","enabled","on","1"].includes(H))return!1;if(["disable","disabled","off","0"].includes(H))return!0}return this.polarity??!0}reportedOpen(){let C=this.ent("position");if(C1(C))return C.state==="on";let e=this.ent("valve");if(C1(e)){if(this.valveDomain())return e.state==="open"||e.state==="closing"?!0:e.state==="closed"||e.state==="opening"?!1:void 0;if(e.state==="on"||e.state==="off")return e.state==="on"===this.switchOnIsOpen()}}targetOpen(){let C=this.ent("valve"),e=this.reportedOpen();if(this.valveDomain()&&(C?.state==="opening"||C?.state==="closing")&&(e=C.state==="opening"),!this.valveDomain()&&C?.state==="unknown"&&this.lastSwitch&&Date.now()-Date.parse(C.last_changed)<2e4){let r=this.ent("position");C1(r)&&(e=r.state!=="on")}let H=this.intent;if(H)if(Date.now()>H.until||e===H.open)this.intent=void 0;else return H.open;return e}online(){return this.has("valve")||this.has("position")}moving(){let C=this.motion;return C?C.to>C.from?"opening":"closing":void 0}leakOn(){return this.isTrue("leak")}autoClose(){let C=this.ent("leak_close");if(C1(C))return!["disable","disabled","off","0"].includes(C.state.toLowerCase())}alarmLatched(){return this.leakOn()&&this.autoClose()!==!1}tempUnit(){return this.attr("temperature","unit_of_measurement")??this.h?.config.unit_system.temperature??"\xB0F"}fromF(C){return this.tempUnit()==="\xB0C"?(C-32)/1.8:C}temperature(){return this.num("temperature")}freezing(){if(this.ent("freeze")&&this.has("freeze"))return this.isTrue("freeze");let C=this.temperature();return C!==void 0&&C<=this.fromF(Ve)}warnTemp(){let C=this._config?.freeze_temp,e=C==null||C===""?NaN:Number(C);return Number.isFinite(e)?e:void 0}nearFreezing(){let C=this.warnTemp(),e=this.temperature();return C!==void 0&&e!==void 0&&e<=C&&!this.freezing()}overheated(){if(this.ent("overheat")&&this.has("overheat"))return this.isTrue("overheat");let C=this.temperature();return C!==void 0&&C>=this.fromF(mV)}onMains(){if(this.has("mains"))return this.isTrue("mains");if(this.has("mains_lost"))return!this.isTrue("mains_lost");if(!(!this.ent("mains")&&!this.ent("mains_lost")))return this.online()?!0:void 0}backup(){let C=this.num("battery");return this.isTrue("battery_missing")?{state:"none"}:this.isTrue("battery_low")?{state:"low",level:C}:C!==void 0&&C>0?{state:"ok",level:C}:{state:C===0?"none":"unknown"}}ledLevel(){let C=this.pending("led",this.num("led"));return C===void 0?.8:Math.max(0,Math.min(99,Number(C)))/100}ledMode(){return this.online()?this.leakOn()?"alarm":this.moving()??"idle":"off"}willUpdate(C){super.willUpdate(C);let e=Date.now(),H=this.ent("valve");H&&(H.state==="on"||H.state==="off")&&(this.lastSwitch=H.state),this.learnPolarity(e);let r=this.leakOn();r&&this.prevLeak===!1&&this.autoClose()!==!1&&this.reportedOpen()===!0&&this.trust(!1),!r&&this.prevLeak===!0&&this.reportedOpen()===!1&&(this.leakCleared=!0),(r||this.reportedOpen()===!0)&&(this.leakCleared=!1),this.ent("leak")&&(this.prevLeak=r),this.syncMotion(e)}learnPolarity(C){let e=this.ent("valve"),H=this.ent("position");if(!e||!H||this.valveDomain()||this.motion||!["on","off"].includes(e.state)||!["on","off"].includes(H.state))return;let r=L=>C-Date.parse(L.last_changed)>2e4;r(e)&&r(H)&&(this.polarity=e.state==="on"==(H.state==="on"))}trust(C){this.intent={open:C,until:Date.now()+re*1e3},clearTimeout(this.intentTimer),this.intentTimer=setTimeout(()=>this.bump(),re*1e3+60)}currentAngle(C){return this.motion?oe(this.motion,C):this.angle}syncMotion(C){let e=this.targetOpen();if(e===void 0)return;let H=e?90:0,r=this.currentAngle(C);if(r===void 0||!this.animationsEnabled){this.angle=H,this.motion=void 0;return}(this.motion?this.motion.to:r)!==H&&(this.motion={from:r,to:H,t0:C,dur:Math.abs(H-r)/90*t7}),this.angle=r}isOn(){return this.targetOpen()===!0}hasPower(){return!1}statusText(){if(!this.ent("valve"))return"Not found";if(!this.online())return"Offline";let C=this.temperature(),e=this.tempUnit(),H=this.targetOpen(),r=this.moving(),L=[];return this.leakOn()?(L.push("Water leak detected"),L.push(r==="closing"?"closing the valve":H===!1?"valve closed":"valve still open")):this.isTrue("jammed")?L.push("Valve jammed"):r?L.push(r==="opening"?"Opening\u2026":"Closing\u2026"):L.push(H===void 0?"Position unknown":H?"Open \xB7 water on":"Closed \xB7 water off"),this.freezing()?L.push(`freeze alarm${C!==void 0?` ${this.fmt(C,1)} ${e}`:""}`):this.nearFreezing()?L.push(`near freezing ${this.fmt(C,1)} ${e}`):this.overheated()&&L.push(`overheat alarm${C!==void 0?` ${this.fmt(C,1)} ${e}`:""}`),this.onMains()===!1&&L.push("on backup battery"),L.join(" \xB7 ")}sinceText(){let C=this.ent("position")??this.ent("valve"),e=C?Date.parse(C.last_changed):NaN;if(!Number.isFinite(e))return;let H=new Date(e),r=this.h?.locale?.language||void 0;try{let L=H.toDateString()===new Date().toDateString();return`since ${new Intl.DateTimeFormat(r,L?{hour:"numeric",minute:"2-digit"}:{month:"short",day:"numeric"}).format(H)}`}catch{return}}renderOverlay(){if(!this.ent("valve"))return g;let C=this.targetOpen(),e=this.moving(),H=this.online()?e?e==="opening"?"Opening":"Closing":C===void 0?"\u2014":C?"Open":"Closed":"Offline",r=!this.online()||C===void 0?"Water valve":e?"Turning the valve":C?"Water on":"Water off",L=e||!this.online()?void 0:this.sinceText();return c`<div class="hero left">
      <div class="big">${H}</div>
      <div class="cap">${r}</div>
      ${L?c`<div class="cap2">${L}</div>`:g}
    </div>`}alerts(){let C=[];if(!this.online())return C;let e=this.targetOpen(),H=this.tempUnit(),r=this.temperature();if(this.leakOn()){let i=this.autoClose(),o=e===!1?`Water leak at the probe. The valve ${this.moving()==="closing"?"is closing":"closed"}${i===!1?"":" automatically"} and stays shut until the alarm is reset at the valve.`:i===!1?"Water leak at the probe, and leak shut-off (setting 51) is disabled. Close the valve.":"Water leak at the probe. The valve should be closing; check it if it does not.";C.push({icon:J1,text:o,tone:"error"})}else e===!1&&this.leakCleared&&C.push({icon:E1,text:"The probe is dry again. If the valve will not open, hold its button until it beeps twice to reset the leak alarm.",tone:"info"});this.isTrue("jammed")&&C.push({icon:A1,text:"The valve jammed: the motor stalled before reaching its stop. Check that the handle turns freely and the clamps are tight.",tone:"error"}),this.freezing()?C.push({icon:n3,text:`Freeze alarm${r!==void 0?`: ${this.fmt(r,1)} ${H} at the valve`:""}. Insulate or heat the pipe before it bursts.`,tone:"error"}):this.nearFreezing()?C.push({icon:n3,text:`Near freezing: ${this.fmt(r,1)} ${H} at the valve (warning at ${this.fmt(this.warnTemp())} ${H}). Insulate or heat the pipe before it freezes.`,tone:"warn"}):this.overheated()&&C.push({icon:$7,text:`Overheat alarm${r!==void 0?`: ${this.fmt(r,1)} ${H} at the valve`:""}.`,tone:"warn"});let L=this.backup();return this.onMains()===!1?C.push({icon:P2,text:L.state==="none"?"Mains power is out and no backup battery is fitted.":`Mains power is out: running on the ZAC92 backup battery${L.level!==void 0?` (${this.fmt(L.level)} %)`:""}. It closes the valve if the battery runs low.`,tone:"warn"}):L.state==="low"&&C.push({icon:P2,text:"The backup battery is low. Recharge or replace the ZAC92.",tone:"warn"}),C}stats(){let C=[],e=this.ent("temperature");if(e){let L=this.freezing(),i=this.nearFreezing(),o=this.overheated(),a=this.warnTemp();C.push({key:"temp",icon:S1,label:"Temp",value:this.fmt(this.temperature(),1),unit:this.tempUnit(),sub:L?"Freeze alarm":i?"Near freezing":o?"Overheat alarm":a!==void 0?`Warn at ${this.fmt(a)}\xB0`:`Freeze at ${this.fmt(this.fromF(Ve))}\xB0`,tone:L?"error":i||o?"warn":void 0,entity:e.entity_id})}if(this.ent("leak")){let L=this.leakOn(),i=this.autoClose();C.push({key:"leak",icon:J1,label:"Leak",value:this.has("leak")?L?"Wet":"Dry":"\u2014",sub:i===!1?"Shut-off off":"Shut-off on",tone:L?"error":this.has("leak")?"good":void 0,entity:this.eid("leak")})}let H=this.onMains(),r=this.backup();return(this.ent("mains")||this.ent("mains_lost")||this.ent("battery")||this.ent("battery_missing"))&&C.push({key:"power",icon:P2,label:"Power",value:H===!1?"Battery":H?"Mains":"\u2014",sub:r.state==="none"?"No backup":r.state==="low"?"Backup low":r.level!==void 0?`Backup ${this.fmt(r.level)} %`:void 0,tone:H===!1||r.state==="low"?"warn":void 0,entity:this.eid("mains")??this.eid("battery")}),C}view(){return{led:this.ledMode(),ledLevel:this.ledLevel(),dark:this.dark}}renderStage(){return GC(this.view(),this.uid,J3())}frostTarget(){return this.online()&&this.freezing()?1:0}wetTarget(){return this.dripping()?1:0}busy(){return!!this.motion||this.frostShown!==this.frostTarget()||this.wetShown!==this.wetTarget()}paint(C){if(!this.stage)return;let e=this.targetOpen();this.stage.paint({angle:this.currentAngle(Date.now())??(e?90:0),frost:this.frostShown,wet:this.wetShown,dark:this.dark},this.puddle,C),C==="draft"&&(clearTimeout(this.finalTimer),this.finalTimer=setTimeout(()=>{this.busy()||this.paint("final")},160))}updated(C){if(super.updated(C),!this.stage){this.stage=new H7(this.renderRoot),this.unRestore=Ce(()=>{this.stage?.reset(),this.paint("final")});let H=this.renderRoot.querySelector("canvas.vz-obj");H&&typeof ResizeObserver<"u"&&(this.ro=new ResizeObserver(()=>this.paint(this.busy()?"draft":"final")),this.ro.observe(H))}let e=this.leakOn();(!this.puddleReady||!this.animationsEnabled)&&(this.puddle.settle(e),e&&!this.dripping()&&(this.puddle.level=.62),this.frostShown=this.frostTarget(),this.wetShown=this.wetTarget(),this.puddleReady=!0),this.animationsEnabled||this.setBead(this.dripping()?.6:-1),k5(this.renderRoot,"vz-pd",this.puddle,.5),this.paint(this.busy()&&this.animationsEnabled?"draft":"final")}dripping(){return this.leakOn()&&((this.currentAngle(Date.now())??0)>12||this.drip.left>0)}puddleBusy(){let C=this.puddle.level;return this.leakOn()?this.dripping()||C<.45:C>0}wantsAnimation(){return this.busy()||this.dripping()||this.drip.phase>.01||this.impacts.length>0||this.puddleBusy()}onFrame(C){let e=Date.now(),H=!1;if(this.motion){let M=e>=this.motion.t0+this.motion.dur*1e3;this.angle=M?this.motion.to:oe(this.motion,e),M&&(this.motion=void 0,this.bump()),H=!0}let r=this.frostTarget();this.frostShown!==r&&(this.frostShown=Le(this.frostShown,r,C/cV),H=!0);let L=this.wetTarget();this.wetShown!==L&&(this.wetShown=Le(this.wetShown,L,C/(L>this.wetShown?1.5:uV)),H=!0),this.dripFrame(C,e);let i=this.leakOn(),o=this.puddle.wet,a=this.puddle.level;i?(this.dripping()||this.puddle.level<.45)&&this.puddle.step(C,!0):this.puddle.level>0&&this.puddle.step(C,!1),k5(this.renderRoot,"vz-pd",this.puddle,.5+.5*X1(e/3e3,4)),(H||this.puddle.wet!==o)&&this.paint("draft"),this.puddle.level!==a&&this.stage?.composite(this.puddle)}dripFrame(C,e){let H=this.drip,r=this.leakOn(),L=(this.currentAngle(e)??0)>12;r&&L?H.left=1/0:r&&H.left===1/0?H.left=3:r||(H.left=0),H.t+=C;let i=this.field;if(H.left>0){let o=H.left===1/0?1:1+(4-H.left)*.9;if(H.phase+=C/(H.interval*o),H.phase>=1&&(H.phase=0,H.interval=1.05+.3*(.5+.5*X1(H.t*.7,9)),H.left!==1/0&&(H.left-=1),i)){let a=2.6*Y3;i.burst("vz-drop",1,{x:d1.x,y:d1.y+a});let M=d1.floor-d1.y-a,n=10,s=(-n+Math.sqrt(n*n+2*a9*M))/a9;this.impacts.push(e+s*1e3)}}else H.phase=Math.max(0,H.phase-C*.8);for(this.setBead(H.left>0||H.phase>0?H.phase:-1);this.impacts.length&&this.impacts[0]<=e;)this.impacts.shift(),i&&this.puddle.level>.04&&(i.set("vz-ring",this.ringConfig()),i.burst("vz-ring",1+Math.round(Math.random()),{x:d1.landX+(Math.random()-.5)*1.5,y:d1.floor}))}setBead(C){let e=this.renderRoot.querySelector(".vz-bead");if(!e)return;let H=(C<0?0:.55+1.9*Math.pow(C,.7))*Y3,r=1+.35*Math.max(0,(C-.75)/.25);e.setAttribute("rx",(H/Math.sqrt(r)).toFixed(2)),e.setAttribute("ry",(H*r).toFixed(2)),e.setAttribute("cy",(d1.y+H*r*.92).toFixed(2))}ringClip(){if(!(!this.puddle.wet||typeof Path2D>"u"))return new Path2D(`${this.puddle.outline(.98)} ${NC}`)}ringConfig(){let C=this.dark,e=!this.animationsEnabled;return{kind:"ring",x:d1.landX,y:d1.floor,spreadX:e?10:.8,spreadY:e?2.5:.2,rate:e&&this.leakOn()&&this.dripping()?1.2:0,angle:0,speed:[0,0],life:[.7,1.15],size:[.6,40],alpha:C?.42:.6,color:C?"214,230,246":"255,255,255",squash:L9,width:.75,fadeIn:.04,clipPath:this.ringClip()}}syncEffects(C){let e=this.dark;C.set("vz-drop",{kind:"drop",x:d1.x,y:d1.y,rate:0,angle:Math.PI/2,speed:[9,11],life:[.6,.6],size:[1.9,1.9],alpha:e?.75:.9,color:e?"190,212,232":"160,190,218",gravity:[0,a9],floorY:d1.floor-.5}),C.set("vz-ring",this.ringConfig())}renderControls(){let C=this.targetOpen(),e=this.has("valve"),H=this.alarmLatched(),r=[{value:"open",label:"Open",icon:B2,disabled:H},{value:"closed",label:"Close",icon:V0}],L=this.ent("led"),i=Math.round(this.ledLevel()*100),o=this.moving();return c`
      <div class="row">
        <div class="row-head">
          <span>Main water</span>
          <span class="val">${o?o==="opening"?"Opening\u2026":"Closing\u2026":C===void 0?"\u2014":C?"On":"Off"}</span>
        </div>
        <aa-segmented
          .options=${r}
          .value=${C===void 0?"":C?"open":"closed"}
          ?disabled=${!e}
          label="Water valve"
          @value-changed=${a=>this.command(a.detail.value==="open")}
        ></aa-segmented>
        ${H?c`<div class="hint">Opening is blocked while the leak alarm is on. Dry the probe, then hold the Titan's button until it beeps twice.</div>`:g}
      </div>
      ${L?c`<div class="row">
            <div class="row-head"><span>Status LED</span><span class="val">${i?`${i} %`:"Off"}</span></div>
            <aa-slider
              novalue
              label="Status LED brightness"
              unit="%"
              .min=${0}
              .max=${99}
              .step=${1}
              .value=${i}
              ?disabled=${!C1(L)}
              @value-changed=${a=>this.setLed(a.detail.value)}
            ></aa-slider>
          </div>`:g}
    `}command(C){let e=this.eid("valve");if(!e||!this.h)return;this.trust(C),this.bump();let[H,r]=this.valveDomain()?["valve",C?"open_valve":"close_valve"]:["switch",C===this.switchOnIsOpen()?"turn_on":"turn_off"];this.h.callService(H,r,{entity_id:e}).catch(L=>{this.intent=void 0,this.bump();let i=`${H}.${r} failed: ${L?.message??L}`;this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:i},bubbles:!0,composed:!0}))})}setLed(C){let e=this.eid("led");e&&(this.setPending("led",C),this.call("number","set_value",{entity_id:e,value:C}))}};U0.styles=[j,L1,D`${p1(WC)}`,D`
      :host {
        --aa-accent: #2f7dd1;
      }
      .hint {
        font-size: 0.78rem;
        color: var(--aa-fg2);
        line-height: 1.35;
      }
    `];var Me=[{type:"levoit-classic-300s-card",ctor:a0,name:"Levoit Classic 300S",description:"Animated Levoit Classic 300S humidifier (VeSync integration): live mist, night light, LED display.",editor:{integrations:["vesync"],roles:[{name:"humidifier",label:"Humidifier",domain:["humidifier"]},{name:"humidity",label:"Humidity sensor",domain:["sensor"]},{name:"mist_level",label:"Mist level",domain:["number"]},{name:"night_light",label:"Night light",domain:["select","light","number"]},{name:"display",label:"Display switch",domain:["switch"]},{name:"auto_off",label:"Auto off switch",domain:["switch"]},{name:"water_lacks",label:"Low water sensor",domain:["binary_sensor"]},{name:"tank_lifted",label:"Tank lifted sensor",domain:["binary_sensor"]}]}},{type:"govee-h7152-card",ctor:s0,name:"Govee H7152 Dehumidifier",description:"Animated GoveeLife Smart Dehumidifier Max with pump (Govee cloud integration): airflow, bucket, drain pump.",editor:{integrations:["govee","goveelife","mqtt"],roles:[{name:"humidifier",label:"Dehumidifier",domain:["humidifier"]},{name:"humidity",label:"Room humidity sensor",domain:["sensor"]},{name:"temperature",label:"Temperature sensor",domain:["sensor"]},{name:"drain_mode",label:"Drain mode sensor (pump/tank)",domain:["sensor"]},{name:"water_full",label:"Water tank full sensor",domain:["binary_sensor"]},{name:"clear_alert",label:"Clear water alert button",domain:["button"]},{name:"pump_fault",label:"Pump state (fault) sensor",domain:["binary_sensor"]},{name:"power",label:"Power sensor (smart plug, optional)",domain:["sensor"]},{name:"energy",label:"Energy sensor (smart plug, optional)",domain:["sensor"]}],extra:[{name:"compressor_watts",selector:{number:{min:20,max:600,step:10,unit_of_measurement:"W",mode:"box"}}}],labels:{compressor_watts:"Compressor threshold (plug watts)"},helpers:{compressor_watts:"Power draw above this means the compressor is running. Default 150 W."}}},{type:"dyson-pure-cool-card",ctor:u0,name:"Dyson Pure Cool Tower (TP04)",description:"Animated Dyson Pure Cool tower purifier fan (hass-dyson): oscillating loop, airflow, live LCD, filters.",editor:{integrations:["hass_dyson"],roles:[{name:"fan",label:"Fan",domain:["fan"]},{name:"pm25",label:"PM2.5 sensor",domain:["sensor"]},{name:"pm10",label:"PM10 sensor",domain:["sensor"]},{name:"voc",label:"VOC sensor",domain:["sensor"]},{name:"no2",label:"NO\u2082 sensor",domain:["sensor"]},{name:"temperature",label:"Temperature sensor",domain:["sensor"]},{name:"humidity",label:"Humidity sensor",domain:["sensor"]},{name:"aqi_category",label:"Air quality category sensor",domain:["sensor"]},{name:"hepa",label:"HEPA filter life",domain:["sensor"]},{name:"carbon",label:"Carbon filter life",domain:["sensor"]},{name:"night_mode",label:"Night mode switch",domain:["switch"]},{name:"monitoring",label:"Continuous monitoring switch",domain:["switch"]},{name:"oscillation",label:"Oscillation select",domain:["select"]},{name:"sleep_timer",label:"Sleep timer",domain:["number"]},{name:"filter_replace",label:"Filter replacement sensor",domain:["binary_sensor"]},{name:"aqi",label:"Air quality index (default: the purifier's own, else worked out from PM2.5 and PM10)",domain:["sensor"]},{name:"dominant_pollutant",label:"Dominant pollutant (the purifier's own)",domain:["sensor"]},{name:"outdoor_aqi",label:"Outdoor air quality index (default: the purifier's own outdoor reading, else AirNow, WAQI, AirVisual\u2026)",domain:["sensor"]},{name:"outdoor_pollutant",label:"Outdoor dominant pollutant",domain:["sensor"]}],extra:[{name:"finish",selector:{select:{mode:"dropdown",options:[{value:"white_silver",label:"White / Silver"},{value:"iron_blue",label:"Iron / Blue"},{value:"black_nickel",label:"Black / Nickel"}]}}},{name:"history_hours",selector:{number:{min:0,max:72,mode:"box",unit_of_measurement:"h"}}}],labels:{finish:"Colour",history_hours:"Particulate history"},helpers:{finish:"Match the finish of your tower.",history_hours:"Hours of PM2.5 in the chart (24 by default, 0 hides it)."}}},{type:"revelo-meter-card",ctor:f0,name:"Landis+Gyr Revelo Electric Meter",description:"Animated Revelo smart meter: National Grid usage and billing, live demand and circuits from a Leviton LDATA panel.",editor:{integrations:["national_grid_us"],roles:[{name:"power",label:"Live power sensor (default: LDATA grid CT or panel total)",domain:["sensor"]},{name:"daily",label:"Energy today sensor (default: LDATA daily consumption)",domain:["sensor"]},{name:"reading",label:"Meter register / lifetime kWh sensor",domain:["sensor"]},{name:"cost_today",label:"Cost today sensor (default: the Energy dashboard's cost for the energy today sensor)",domain:["sensor"]},{name:"usage_bill",label:"Last billing usage",domain:["sensor"]},{name:"cost_bill",label:"Last billing cost",domain:["sensor"]},{name:"rate",label:"Average cost per kWh",domain:["sensor"]},{name:"bill_amount",label:"Current bill amount",domain:["sensor"]}],extra:[{name:"panel",selector:{device:{filter:[{integration:"ldata"}]}}},{name:"meter_reading",selector:{number:{mode:"box",step:1,min:0,unit_of_measurement:"kWh"}}},{name:"meter_reading_date",selector:{date:{}}},{name:"reading_offset",selector:{number:{mode:"box",step:.1,unit_of_measurement:"kWh"}}},{name:"circuits",selector:{number:{min:0,max:20,mode:"box"}}},{name:"history_days",selector:{number:{min:0,max:31,mode:"box"}}}],labels:{device:"National Grid electric meter",panel:"Leviton LDATA panel",meter_reading:"Your meter reading (kWh)",meter_reading_date:"Date of that reading",reading_offset:"Fine adjustment",circuits:"Circuits to list",history_days:"Days of history"},helpers:{meter_reading:'The number next to "kWh" on the meter display (or "Present reading" on your bill). The card keeps counting from there.',reading_offset:"Optional kWh added on top, if the display drifts from your meter."}}},{type:"ac250-gas-meter-card",ctor:h0,name:"American Meter AC-250 Gas Meter",description:"Animated Honeywell / American Meter AC-250: turning pointer index, spinning test dials, National Grid usage and cost, live burner data from ViCare.",editor:{integrations:["national_grid_us"],roles:[{name:"burner",label:"Boiler burner sensor (ViCare)",domain:["binary_sensor"]},{name:"modulation",label:"Burner modulation (ViCare)",domain:["sensor"]},{name:"gas_heating_today",label:"Heating gas today (ViCare)",domain:["sensor"]},{name:"gas_dhw_today",label:"Hot water gas today (ViCare)",domain:["sensor"]},{name:"gas_total_today",label:"Total gas today (ViCare)",domain:["sensor"]},{name:"reading",label:"Meter register sensor (ft\xB3, CCF, m\xB3 or therms)",domain:["sensor"]},{name:"flow",label:"Live gas flow sensor (ft\xB3/h)",domain:["sensor"]},{name:"usage_bill",label:"Last billing usage",domain:["sensor"]},{name:"cost_bill",label:"Last billing cost",domain:["sensor"]},{name:"rate",label:"Average cost per therm",domain:["sensor"]}],extra:[{name:"boiler",selector:{device:{filter:[{integration:"vicare"}]}}},{name:"boiler_input",selector:{number:{min:2e4,max:4e5,step:1e3,mode:"box",unit_of_measurement:"BTU/h"}}},{name:"meter_reading",selector:{number:{mode:"box",step:1,min:0,unit_of_measurement:"CCF"}}},{name:"meter_reading_date",selector:{date:{}}},{name:"therm_factor",selector:{number:{min:.9,max:1.2,step:.001,mode:"box"}}},{name:"burners",selector:{entity:{multiple:!0,domain:["climate","water_heater","binary_sensor","switch","input_boolean"]}}},{name:"burner_cfh",selector:{number:{min:5,max:250,mode:"box",unit_of_measurement:"ft\xB3/h"}}},{name:"reading_offset",selector:{number:{mode:"box",step:1,unit_of_measurement:"CCF"}}},{name:"ert",selector:{boolean:{}}},{name:"dial_animation",selector:{select:{mode:"dropdown",options:[{value:"replay",label:"Replay the day\u2019s gas every minute"},{value:"live",label:"Real time only"}]}}},{name:"history_days",selector:{number:{min:0,max:31,mode:"box"}}}],labels:{device:"National Grid gas meter",boiler:"Viessmann boiler (ViCare)",boiler_input:"Boiler input rating",meter_reading:"Your meter reading (the four dials, CCF)",meter_reading_date:"Date of that reading",burners:"Other gas appliances (without ViCare)",burner_cfh:"Flow per running appliance",therm_factor:"Therm factor (therms per CCF, from your bill)",reading_offset:"Fine adjustment",ert:"Show ERT radio module",dial_animation:"Dial animation",history_days:"Days of history"},helpers:{boiler_input:"Full-fire input from the boiler rating plate (e.g. 120,000 for a Vitodens 100-W B1HA 120). Used to estimate flow from burner modulation.",meter_reading:'Read the four large dials left to right (or "Present reading" on your bill). The card keeps counting from there.',burners:"Only needed without ViCare: entities that mean gas is burning, e.g. a thermostat that is heating.",dial_animation:"At real speed the dials barely move (the 1,000 dial turns about 17\xB0 an hour at 50 ft\xB3/h), so by default they replay the day\u2019s gas once a minute."}}},{type:"samsung-s95b-card",ctor:g0,name:"Samsung S95B QD-OLED TV",description:"Animated Samsung S95BA / S95BD TV (samsungtv, SmartThings or samsungtv_smart): live screen, inputs, volume, remote.",editor:{integrations:["samsungtv","samsungtv_smart","smartthings"],roles:[{name:"media",label:"Media player",domain:["media_player"]},{name:"remote",label:"Remote (for the d-pad)",domain:["remote"]},{name:"picture_mode",label:"Picture mode select (SmartThings)",domain:["select"]},{name:"channel",label:"TV channel sensor (SmartThings)",domain:["sensor"]},{name:"channel_name",label:"TV channel / app sensor (SmartThings)",domain:["sensor"]}],extra:[{name:"model",selector:{select:{mode:"dropdown",options:[{value:"S95BA",label:"S95BA"},{value:"S95BD",label:"S95BD (with Slim Fit camera)"}]}}},{name:"size",selector:{select:{mode:"dropdown",options:[{value:"55",label:'55"'},{value:"65",label:'65"'}]}}},{name:"show_camera",selector:{boolean:{}}},{name:"mac",selector:{text:{}}}],labels:{model:"Model",size:"Screen size",show_camera:"Show the Slim Fit camera",mac:"MAC address for Wake-on-LAN (optional)"},helpers:{size:'Read from the model number (QN55\u2026 / QN65\u2026) when left empty. The stand is the same on both sizes, so it looks wider under the 55".',mac:"Only needed if the integration cannot turn the TV on and wake_on_lan is set up."}}},{type:"kidde-hd135f-card",ctor:w0,name:"Kidde HD135F Heat Alarm",description:"Animated Kidde HD135F 135 \xB0F heat alarm, through a relay module and Z-Wave input, a Zooz ZEN55 signal sensor, a sound listener or a Kidde HomeSafe alarm: LEDs at their real cadence, hot air along the ceiling, guided weekly test.",editor:{integrations:["zwave_js","kidde","kidde_homesafe","zha","mqtt","esphome","shelly","konnected"],roles:[{name:"alarm",label:"Alarm signal (on = sounding)",domain:["binary_sensor"]},{name:"temperature",label:"Temperature near the alarm",domain:["sensor"]},{name:"power",label:"AC power sensor (on = powered)",domain:["binary_sensor"]},{name:"battery",label:"Bridge battery",domain:["sensor","binary_sensor"]},{name:"battery_low",label:"Bridge low-battery sensor",domain:["binary_sensor"]},{name:"test",label:"Test button (smart alarm)",domain:["button"]},{name:"hush",label:"Hush button (smart alarm)",domain:["button"]},{name:"problem",label:"Problem sensor",domain:["binary_sensor"]},{name:"tamper",label:"Tamper sensor",domain:["binary_sensor"]},{name:"connectivity",label:"Bridge connectivity or node status",domain:["binary_sensor","sensor"]}],extra:[{name:"date_code",selector:{date:{}}}],labels:{device:"Device that reports the alarm (relay input, ZEN55 signal sensor, listener or smart alarm)",date_code:"Date code (back of the alarm) or install date"},helpers:{date_code:"Kidde says to replace the alarm 10 years after this date. The card shows when that is."}}},{type:"withings-body-plus-card",ctor:I3,name:"Withings Body+ Scale",description:"Animated Withings Body+ (WBS05) smart scale (Withings integration): the dot-matrix display plays each weigh-in, then body composition, trend, steps and weather.",editor:{integrations:["withings"],roles:[{name:"weight",label:"Weight",domain:["sensor"]},{name:"fat_ratio",label:"Fat ratio (%)",domain:["sensor"]},{name:"fat_mass",label:"Fat mass",domain:["sensor"]},{name:"fat_free_mass",label:"Fat-free mass",domain:["sensor"]},{name:"muscle_mass",label:"Muscle mass",domain:["sensor"]},{name:"bone_mass",label:"Bone mass",domain:["sensor"]},{name:"hydration",label:"Hydration (water mass, disabled by default)",domain:["sensor"]},{name:"height",label:"Height (for BMI, disabled by default)",domain:["sensor"]},{name:"steps",label:"Steps today",domain:["sensor"]},{name:"step_goal",label:"Step goal",domain:["sensor"]},{name:"weight_goal",label:"Weight goal",domain:["sensor"]},{name:"battery",label:"Scale battery",domain:["sensor"]}],extra:[{name:"finish",selector:{select:{mode:"dropdown",options:[{value:"black",label:"Black"},{value:"white",label:"White"}]}}},{name:"shortname",selector:{text:{}}},{name:"weather",selector:{entity:{domain:["weather"]}}},{name:"screens",selector:{select:{multiple:!0,mode:"list",options:[{value:"fat",label:"Fat %"},{value:"water",label:"Water % (needs the Hydration sensor)"},{value:"bone",label:"Bone mass"},{value:"muscle",label:"Muscle mass"},{value:"bmi",label:"BMI (needs the Height sensor)"},{value:"weather",label:"Weather (needs a weather entity)"},{value:"trend",label:"Weight trend"},{value:"steps",label:"Steps"}]}}}],labels:{device:"Body+ scale or Withings account",finish:"Colour",shortname:"Name on the display (3 letters)",weather:"Weather entity (for the Weather screen)",screens:"Screens after the weight"},helpers:{device:"Either works: the card finds the other one (the measurements live on the account device).",shortname:"Defaults to the first letter of the first name and two of the last, from the Withings account or your Home Assistant user.",screens:"Leave empty for the scale\u2019s default order: fat, water, bone, muscle, weather, trend, steps.",stage_tap:"On this card a tap replays the last weigh-in on the display. Choose Nothing to turn that off (stage_tap: more-info in YAML opens the weight\u2019s details instead)."}}},{type:"aqara-water-leak-card",ctor:Q3,name:"Aqara Water Leak Sensor",description:"Animated Aqara Zigbee water leak sensor (SJCGQ11LM, T1, E1) on ZHA, Zigbee2MQTT, HomeKit or Matter: drips, a spreading puddle that dries back, battery and signal.",editor:{integrations:["zha","mqtt","homekit_controller","matter"],roles:[{name:"leak",label:"Leak sensor (moisture)",domain:["binary_sensor"]},{name:"battery",label:"Battery %",domain:["sensor"]},{name:"battery_low",label:"Battery low sensor",domain:["binary_sensor"]},{name:"voltage",label:"Battery voltage sensor",domain:["sensor"]},{name:"temperature",label:"Device temperature (the sensor\u2019s own)",domain:["sensor"]},{name:"linkquality",label:"Link quality (LQI)",domain:["sensor"]},{name:"rssi",label:"Signal strength (RSSI)",domain:["sensor"]},{name:"last_seen",label:"Last seen sensor",domain:["sensor"]},{name:"identify",label:"Identify button",domain:["button"]}],extra:[{name:"invert",selector:{boolean:{}}}],labels:{invert:"Wet when the sensor reads off / closed"},helpers:{invert:"For a hub bridge that shows the leak sensor as a contact sensor (some Aqara hubs over Matter or HomeKit)."}}},{type:"zooz-zac36-card",ctor:U0,name:"Zooz Titan Valve Actuator",description:"Animated Zooz Titan ZAC36 water valve actuator (Z-Wave JS): the ball-valve lever turning in real time, status LED, leak probe and puddle, freeze frost.",editor:{integrations:["zwave_js"],roles:[{name:"valve",label:"Valve switch (or a valve entity)",domain:["switch","valve"]},{name:"position",label:'Valve position sensor ("On / Open")',domain:["binary_sensor"]},{name:"leak",label:"Water leak sensor (wired probe)",domain:["binary_sensor"]},{name:"temperature",label:"Air temperature",domain:["sensor"]},{name:"freeze",label:"Underheat (freeze) alarm",domain:["binary_sensor"]},{name:"overheat",label:"Overheat alarm",domain:["binary_sensor"]},{name:"jammed",label:"Valve jammed",domain:["binary_sensor"]},{name:"mains",label:"AC mains re-connected",domain:["binary_sensor"]},{name:"mains_lost",label:"AC mains disconnected",domain:["binary_sensor"]},{name:"battery",label:"Backup battery level",domain:["sensor"]},{name:"battery_low",label:"Back-up battery is low",domain:["binary_sensor"]},{name:"battery_missing",label:"Back-up battery disconnected",domain:["binary_sensor"]},{name:"led",label:"LED brightness (setting 66)",domain:["number"]},{name:"invert_report",label:"Invert water valve report (setting 17)",domain:["select","switch"]},{name:"leak_close",label:"Valve control on leak (setting 51)",domain:["select","switch"]}],extra:[{name:"invert",selector:{select:{mode:"dropdown",options:[{value:"auto",label:'Automatic (setting 17, or learn from "On / Open")'},{value:"off",label:"Switch on = open"},{value:"on",label:"Switch on = closed (setting 17 enabled)"}]}}},{name:"freeze_temp",selector:{number:{mode:"box",step:.5}}}],labels:{invert:"Valve switch polarity",freeze_temp:"Early freeze warning at"},helpers:{invert:'Setting 17 (Invert Water Valve Report) flips what the switch reports. Only needed when the "On / Open" sensor is disabled and the card shows the valve the wrong way round.',freeze_temp:"Optional. Warn when the air temperature at the valve drops to this, in its own unit (e.g. 37 for \xB0F), before the Titan's freeze alarm at 32 \xB0F."}}}];for(let V of Me)customElements.get(V.type)||customElements.define(V.type,V.ctor),O9(`${V.type}-editor`,V.editor),window.customCards=window.customCards||[],window.customCards.some(t=>t.type===V.type)||window.customCards.push({type:V.type,name:V.name,description:V.description,preview:!0,documentationURL:"https://github.com/kedube/ha-animated-appliances"});console.info("%c ANIMATED APPLIANCES %c 1.02 ","color:#fff;background:#3d8bfd;font-weight:700;border-radius:4px 0 0 4px;padding:2px 4px","color:#3d8bfd;background:#eef4ff;border-radius:0 4px 4px 0;padding:2px 4px");
