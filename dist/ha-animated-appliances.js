/*! ha-animated-appliances 1.08 | AGPL-3.0-only | https://github.com/kedube/ha-animated-appliances */
var o4=globalThis,a4=o4.ShadowRoot&&(o4.ShadyCSS===void 0||o4.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,U9=Symbol(),Ee=new WeakMap,T3=class{constructor(r,e,t){if(this._$cssResult$=!0,t!==U9)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=r,this.t=e}get styleSheet(){let r=this.o,e=this.t;if(a4&&r===void 0){let t=e!==void 0&&e.length===1;t&&(r=Ee.get(e)),r===void 0&&((this.o=r=new CSSStyleSheet).replaceSync(this.cssText),t&&Ee.set(e,r))}return r}toString(){return this.cssText}},v1=H=>new T3(typeof H=="string"?H:H+"",void 0,U9),z=(H,...r)=>{let e=H.length===1?H[0]:r.reduce((t,C,V)=>t+(i=>{if(i._$cssResult$===!0)return i.cssText;if(typeof i=="number")return i;throw Error("Value passed to 'css' function must be a 'css' function result: "+i+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(C)+H[V+1],H[0]);return new T3(e,H,U9)},Ie=(H,r)=>{if(a4)H.adoptedStyleSheets=r.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of r){let t=document.createElement("style"),C=o4.litNonce;C!==void 0&&t.setAttribute("nonce",C),t.textContent=e.cssText,H.appendChild(t)}},q9=a4?H=>H:H=>H instanceof CSSStyleSheet?(r=>{let e="";for(let t of r.cssRules)e+=t.cssText;return v1(e)})(H):H;var{is:ci,defineProperty:Ai,getOwnPropertyDescriptor:ui,getOwnPropertyNames:hi,getOwnPropertySymbols:fi,getPrototypeOf:vi}=Object,L4=globalThis,ze=L4.trustedTypes,xi=ze?ze.emptyScript:"",gi=L4.reactiveElementPolyfillSupport,R3=(H,r)=>H,K9={toAttribute(H,r){switch(r){case Boolean:H=H?xi:null;break;case Object:case Array:H=H==null?H:JSON.stringify(H)}return H},fromAttribute(H,r){let e=H;switch(r){case Boolean:e=H!==null;break;case Number:e=H===null?null:Number(H);break;case Object:case Array:try{e=JSON.parse(H)}catch{e=null}}return e}},We=(H,r)=>!ci(H,r),Ne={attribute:!0,type:String,converter:K9,reflect:!1,useDefault:!1,hasChanged:We};Symbol.metadata??=Symbol("metadata"),L4.litPropertyMetadata??=new WeakMap;var t5=class extends HTMLElement{static addInitializer(r){this._$Ei(),(this.l??=[]).push(r)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(r,e=Ne){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(r)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(r,e),!e.noAccessor){let t=Symbol(),C=this.getPropertyDescriptor(r,t,e);C!==void 0&&Ai(this.prototype,r,C)}}static getPropertyDescriptor(r,e,t){let{get:C,set:V}=ui(this.prototype,r)??{get(){return this[e]},set(i){this[e]=i}};return{get:C,set(i){let o=C?.call(this);V?.call(this,i),this.requestUpdate(r,o,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(r){return this.elementProperties.get(r)??Ne}static _$Ei(){if(this.hasOwnProperty(R3("elementProperties")))return;let r=vi(this);r.finalize(),r.l!==void 0&&(this.l=[...r.l]),this.elementProperties=new Map(r.elementProperties)}static finalize(){if(this.hasOwnProperty(R3("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(R3("properties"))){let e=this.properties,t=[...hi(e),...fi(e)];for(let C of t)this.createProperty(C,e[C])}let r=this[Symbol.metadata];if(r!==null){let e=litPropertyMetadata.get(r);if(e!==void 0)for(let[t,C]of e)this.elementProperties.set(t,C)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let C=this._$Eu(e,t);C!==void 0&&this._$Eh.set(C,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(r){let e=[];if(Array.isArray(r)){let t=new Set(r.flat(1/0).reverse());for(let C of t)e.unshift(q9(C))}else r!==void 0&&e.push(q9(r));return e}static _$Eu(r,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof r=="string"?r.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(r=>this.enableUpdating=r),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(r=>r(this))}addController(r){(this._$EO??=new Set).add(r),this.renderRoot!==void 0&&this.isConnected&&r.hostConnected?.()}removeController(r){this._$EO?.delete(r)}_$E_(){let r=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(r.set(t,this[t]),delete this[t]);r.size>0&&(this._$Ep=r)}createRenderRoot(){let r=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ie(r,this.constructor.elementStyles),r}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(r=>r.hostConnected?.())}enableUpdating(r){}disconnectedCallback(){this._$EO?.forEach(r=>r.hostDisconnected?.())}attributeChangedCallback(r,e,t){this._$AK(r,t)}_$ET(r,e){let t=this.constructor.elementProperties.get(r),C=this.constructor._$Eu(r,t);if(C!==void 0&&t.reflect===!0){let V=(t.converter?.toAttribute!==void 0?t.converter:K9).toAttribute(e,t.type);this._$Em=r,V==null?this.removeAttribute(C):this.setAttribute(C,V),this._$Em=null}}_$AK(r,e){let t=this.constructor,C=t._$Eh.get(r);if(C!==void 0&&this._$Em!==C){let V=t.getPropertyOptions(C),i=typeof V.converter=="function"?{fromAttribute:V.converter}:V.converter?.fromAttribute!==void 0?V.converter:K9;this._$Em=C;let o=i.fromAttribute(e,V.type);this[C]=o??this._$Ej?.get(C)??o,this._$Em=null}}requestUpdate(r,e,t,C=!1,V){if(r!==void 0){let i=this.constructor;if(C===!1&&(V=this[r]),t??=i.getPropertyOptions(r),!((t.hasChanged??We)(V,e)||t.useDefault&&t.reflect&&V===this._$Ej?.get(r)&&!this.hasAttribute(i._$Eu(r,t))))return;this.C(r,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(r,e,{useDefault:t,reflect:C,wrapped:V},i){t&&!(this._$Ej??=new Map).has(r)&&(this._$Ej.set(r,i??e??this[r]),V!==!0||i!==void 0)||(this._$AL.has(r)||(this.hasUpdated||t||(e=void 0),this._$AL.set(r,e)),C===!0&&this._$Em!==r&&(this._$Eq??=new Set).add(r))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let r=this.scheduleUpdate();return r!=null&&await r,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[C,V]of this._$Ep)this[C]=V;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[C,V]of t){let{wrapped:i}=V,o=this[C];i!==!0||this._$AL.has(C)||o===void 0||this.C(C,void 0,V,o)}}let r=!1,e=this._$AL;try{r=this.shouldUpdate(e),r?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw r=!1,this._$EM(),t}r&&this._$AE(e)}willUpdate(r){}_$AE(r){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(r)),this.updated(r)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(r){return!0}update(r){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(r){}firstUpdated(r){}};t5.elementStyles=[],t5.shadowRootOptions={mode:"open"},t5[R3("elementProperties")]=new Map,t5[R3("finalized")]=new Map,gi?.({ReactiveElement:t5}),(L4.reactiveElementVersions??=[]).push("2.1.2");var t6=globalThis,Ge=H=>H,n4=t6.trustedTypes,Ue=n4?n4.createPolicy("lit-html",{createHTML:H=>H}):void 0,Xe="$lit$",v5=`lit$${Math.random().toFixed(9).slice(2)}$`,Je="?"+v5,bi=`<${Je}>`,J5=document,F3=()=>J5.createComment(""),B3=H=>H===null||typeof H!="object"&&typeof H!="function",C6=Array.isArray,yi=H=>C6(H)||typeof H?.[Symbol.iterator]=="function",j9=`[ 	
\f\r]`,P3=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,qe=/-->/g,Ke=/>/g,Y5=RegExp(`>|${j9}(?:([^\\s"'>=/]+)(${j9}*=${j9}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),je=/'/g,Qe=/"/g,et=/^(?:script|style|textarea|title)$/i,r6=H=>(r,...e)=>({_$litType$:H,strings:r,values:e}),x=r6(1),g=r6(2),Un=r6(3),e0=Symbol.for("lit-noChange"),y=Symbol.for("lit-nothing"),Ye=new WeakMap,X5=J5.createTreeWalker(J5,129);function tt(H,r){if(!C6(H)||!H.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ue!==void 0?Ue.createHTML(r):r}var Si=(H,r)=>{let e=H.length-1,t=[],C,V=r===2?"<svg>":r===3?"<math>":"",i=P3;for(let o=0;o<e;o++){let a=H[o],L,n,s=-1,M=0;for(;M<a.length&&(i.lastIndex=M,n=i.exec(a),n!==null);)M=i.lastIndex,i===P3?n[1]==="!--"?i=qe:n[1]!==void 0?i=Ke:n[2]!==void 0?(et.test(n[2])&&(C=RegExp("</"+n[2],"g")),i=Y5):n[3]!==void 0&&(i=Y5):i===Y5?n[0]===">"?(i=C??P3,s=-1):n[1]===void 0?s=-2:(s=i.lastIndex-n[2].length,L=n[1],i=n[3]===void 0?Y5:n[3]==='"'?Qe:je):i===Qe||i===je?i=Y5:i===qe||i===Ke?i=P3:(i=Y5,C=void 0);let l=i===Y5&&H[o+1].startsWith("/>")?" ":"";V+=i===P3?a+bi:s>=0?(t.push(L),a.slice(0,s)+Xe+a.slice(s)+v5+l):a+v5+(s===-2?o:l)}return[tt(H,V+(H[e]||"<?>")+(r===2?"</svg>":r===3?"</math>":"")),t]},D3=class H{constructor({strings:r,_$litType$:e},t){let C;this.parts=[];let V=0,i=0,o=r.length-1,a=this.parts,[L,n]=Si(r,e);if(this.el=H.createElement(L,t),X5.currentNode=this.el.content,e===2||e===3){let s=this.el.content.firstChild;s.replaceWith(...s.childNodes)}for(;(C=X5.nextNode())!==null&&a.length<o;){if(C.nodeType===1){if(C.hasAttributes())for(let s of C.getAttributeNames())if(s.endsWith(Xe)){let M=n[i++],l=C.getAttribute(s).split(v5),p=/([.?@])?(.*)/.exec(M);a.push({type:1,index:V,name:p[2],strings:l,ctor:p[1]==="."?Y9:p[1]==="?"?X9:p[1]==="@"?J9:I0}),C.removeAttribute(s)}else s.startsWith(v5)&&(a.push({type:6,index:V}),C.removeAttribute(s));if(et.test(C.tagName)){let s=C.textContent.split(v5),M=s.length-1;if(M>0){C.textContent=n4?n4.emptyScript:"";for(let l=0;l<M;l++)C.append(s[l],F3()),X5.nextNode(),a.push({type:2,index:++V});C.append(s[M],F3())}}}else if(C.nodeType===8)if(C.data===Je)a.push({type:2,index:V});else{let s=-1;for(;(s=C.data.indexOf(v5,s+1))!==-1;)a.push({type:7,index:V}),s+=v5.length-1}V++}}static createElement(r,e){let t=J5.createElement("template");return t.innerHTML=r,t}};function E0(H,r,e=H,t){if(r===e0)return r;let C=t!==void 0?e._$Co?.[t]:e._$Cl,V=B3(r)?void 0:r._$litDirective$;return C?.constructor!==V&&(C?._$AO?.(!1),V===void 0?C=void 0:(C=new V(H),C._$AT(H,e,t)),t!==void 0?(e._$Co??=[])[t]=C:e._$Cl=C),C!==void 0&&(r=E0(H,C._$AS(H,r.values),C,t)),r}var Q9=class{constructor(r,e){this._$AV=[],this._$AN=void 0,this._$AD=r,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(r){let{el:{content:e},parts:t}=this._$AD,C=(r?.creationScope??J5).importNode(e,!0);X5.currentNode=C;let V=X5.nextNode(),i=0,o=0,a=t[0];for(;a!==void 0;){if(i===a.index){let L;a.type===2?L=new E3(V,V.nextSibling,this,r):a.type===1?L=new a.ctor(V,a.name,a.strings,this,r):a.type===6&&(L=new e6(V,this,r)),this._$AV.push(L),a=t[++o]}i!==a?.index&&(V=X5.nextNode(),i++)}return X5.currentNode=J5,C}p(r){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(r,t,e),e+=t.strings.length-2):t._$AI(r[e])),e++}},E3=class H{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(r,e,t,C){this.type=2,this._$AH=y,this._$AN=void 0,this._$AA=r,this._$AB=e,this._$AM=t,this.options=C,this._$Cv=C?.isConnected??!0}get parentNode(){let r=this._$AA.parentNode,e=this._$AM;return e!==void 0&&r?.nodeType===11&&(r=e.parentNode),r}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(r,e=this){r=E0(this,r,e),B3(r)?r===y||r==null||r===""?(this._$AH!==y&&this._$AR(),this._$AH=y):r!==this._$AH&&r!==e0&&this._(r):r._$litType$!==void 0?this.$(r):r.nodeType!==void 0?this.T(r):yi(r)?this.k(r):this._(r)}O(r){return this._$AA.parentNode.insertBefore(r,this._$AB)}T(r){this._$AH!==r&&(this._$AR(),this._$AH=this.O(r))}_(r){this._$AH!==y&&B3(this._$AH)?this._$AA.nextSibling.data=r:this.T(J5.createTextNode(r)),this._$AH=r}$(r){let{values:e,_$litType$:t}=r,C=typeof t=="number"?this._$AC(r):(t.el===void 0&&(t.el=D3.createElement(tt(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===C)this._$AH.p(e);else{let V=new Q9(C,this),i=V.u(this.options);V.p(e),this.T(i),this._$AH=V}}_$AC(r){let e=Ye.get(r.strings);return e===void 0&&Ye.set(r.strings,e=new D3(r)),e}k(r){C6(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,C=0;for(let V of r)C===e.length?e.push(t=new H(this.O(F3()),this.O(F3()),this,this.options)):t=e[C],t._$AI(V),C++;C<e.length&&(this._$AR(t&&t._$AB.nextSibling,C),e.length=C)}_$AR(r=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);r!==this._$AB;){let t=Ge(r).nextSibling;Ge(r).remove(),r=t}}setConnected(r){this._$AM===void 0&&(this._$Cv=r,this._$AP?.(r))}},I0=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(r,e,t,C,V){this.type=1,this._$AH=y,this._$AN=void 0,this.element=r,this.name=e,this._$AM=C,this.options=V,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=y}_$AI(r,e=this,t,C){let V=this.strings,i=!1;if(V===void 0)r=E0(this,r,e,0),i=!B3(r)||r!==this._$AH&&r!==e0,i&&(this._$AH=r);else{let o=r,a,L;for(r=V[0],a=0;a<V.length-1;a++)L=E0(this,o[t+a],e,a),L===e0&&(L=this._$AH[a]),i||=!B3(L)||L!==this._$AH[a],L===y?r=y:r!==y&&(r+=(L??"")+V[a+1]),this._$AH[a]=L}i&&!C&&this.j(r)}j(r){r===y?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,r??"")}},Y9=class extends I0{constructor(){super(...arguments),this.type=3}j(r){this.element[this.name]=r===y?void 0:r}},X9=class extends I0{constructor(){super(...arguments),this.type=4}j(r){this.element.toggleAttribute(this.name,!!r&&r!==y)}},J9=class extends I0{constructor(r,e,t,C,V){super(r,e,t,C,V),this.type=5}_$AI(r,e=this){if((r=E0(this,r,e,0)??y)===e0)return;let t=this._$AH,C=r===y&&t!==y||r.capture!==t.capture||r.once!==t.once||r.passive!==t.passive,V=r!==y&&(t===y||C);C&&this.element.removeEventListener(this.name,this,t),V&&this.element.addEventListener(this.name,this,r),this._$AH=r}handleEvent(r){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,r):this._$AH.handleEvent(r)}},e6=class{constructor(r,e,t){this.element=r,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(r){E0(this,r)}};var Zi=t6.litHtmlPolyfillSupport;Zi?.(D3,E3),(t6.litHtmlVersions??=[]).push("3.3.3");var Ct=(H,r,e)=>{let t=e?.renderBefore??r,C=t._$litPart$;if(C===void 0){let V=e?.renderBefore??null;t._$litPart$=C=new E3(r.insertBefore(F3(),V),V,void 0,e??{})}return C._$AI(H),C};var H6=globalThis,r2=class extends t5{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let r=super.createRenderRoot();return this.renderOptions.renderBefore??=r.firstChild,r}update(r){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(r),this._$Do=Ct(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return e0}};r2._$litElement$=!0,r2.finalized=!0,H6.litElementHydrateSupport?.({LitElement:r2});var _i=H6.litElementPolyfillSupport;_i?.({LitElement:r2});(H6.litElementVersions??=[]).push("4.2.2");function F(H,r="icon"){return x`<svg class=${r} viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d=${H}></path></svg>`}var I3=(H,r,e)=>Math.min(e,Math.max(r,H));function rt(H,r){customElements.get(H)||customElements.define(H,r)}var z3=class extends r2{constructor(){super();this.onDown=e=>{if(this.disabled)return;let t=e.currentTarget;t.setPointerCapture(e.pointerId);let C=e.clientX,V=e.clientY,i=e.pointerType==="mouse",o=s=>{if(!i){if(Math.abs(s.clientY-V)>8&&Math.abs(s.clientY-V)>Math.abs(s.clientX-C)){L(!1);return}Math.abs(s.clientX-C)>4&&(i=!0)}i&&(this._drag=this.valueAt(s.clientX),this.emit("value-changing",this._drag))},a=s=>{this._drag=this.valueAt(s.clientX),L(!0)},L=s=>{t.removeEventListener("pointermove",o),t.removeEventListener("pointerup",a),t.removeEventListener("pointercancel",n),s&&this._drag!==void 0&&this._drag!==this.value&&(this.value=this._drag,this.emit("value-changed",this._drag)),this._drag=void 0},n=()=>L(!1);t.addEventListener("pointermove",o),t.addEventListener("pointerup",a),t.addEventListener("pointercancel",n),i&&(this._drag=this.valueAt(e.clientX),this.emit("value-changing",this._drag))};this.onKey=e=>{let t=Math.max(this.step,(this.max-this.min)/10),C={ArrowRight:this.step,ArrowUp:this.step,ArrowLeft:-this.step,ArrowDown:-this.step,PageUp:t,PageDown:-t},V;e.key in C?V=this.value+C[e.key]:e.key==="Home"?V=this.min:e.key==="End"&&(V=this.max),V!==void 0&&(e.preventDefault(),V=I3(Math.round(V/this.step)*this.step,this.min,this.max),V!==this.value&&(this.value=V,this.emit("value-changed",V)))};this.min=0,this.max=100,this.step=1,this.value=0,this.segments=!1,this.disabled=!1,this.label="",this.unit="",this.inline=!1,this.novalue=!1,this._drag=void 0}get shown(){return this._drag??this.value}frac(e){return this.max===this.min?0:(I3(e,this.min,this.max)-this.min)/(this.max-this.min)}valueAt(e){let t=this.renderRoot.querySelector(".track").getBoundingClientRect(),C=I3((e-t.left)/t.width,0,1);if(this.segments){let i=Math.round((this.max-this.min)/this.step)+1,o=I3(Math.floor(C*i),0,i-1);return this.min+o*this.step}let V=this.min+C*(this.max-this.min);return I3(Math.round(V/this.step)*this.step,this.min,this.max)}emit(e,t){this.dispatchEvent(new CustomEvent(e,{detail:{value:t},bubbles:!0,composed:!0}))}render(){let e=this.shown,t=this.frac(e),C=V=>this.step<1?V.toFixed(1):String(Math.round(V));if(this.segments){let V=Math.round((this.max-this.min)/this.step)+1,i=Array.from({length:V},(o,a)=>this.min+a*this.step);return x`<div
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
          ${i.map(o=>x`<div class="seg ${o<=e?"on":""} ${o===e?"cur":""}"></div>`)}
        </div>
      </div>`}return x`<div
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
      ${this.marker!==void 0&&!Number.isNaN(this.marker)?x`<div class="marker" style="left:${(this.frac(this.marker)*100).toFixed(2)}%"></div>`:y}
      <div class="thumb" style="left:${(t*100).toFixed(2)}%"></div>
      <div class="text">
        <span>${this.inline?this.label:""}</span><span class="v">${this.novalue&&this._drag===void 0?"":`${C(e)}${this.unit}`}</span>
      </div>
    </div>`}willUpdate(e){e.has("value")&&this._drag}};z3.properties={min:{type:Number},max:{type:Number},step:{type:Number},value:{type:Number},marker:{type:Number},segments:{type:Boolean},disabled:{type:Boolean,reflect:!0},label:{type:String},unit:{type:String},inline:{type:Boolean},novalue:{type:Boolean},_drag:{state:!0}},z3.styles=z`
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
  `;rt("aa-slider",z3);var N3=class extends r2{constructor(){super(),this.options=[],this.value="",this.disabled=!1,this.label=""}render(){let r=this.options.length||1,e=this.options.findIndex(t=>t.value===this.value);return x`<div class="wrap" role="radiogroup" aria-label=${this.label}>
      ${e>=0?x`<div
            class="hl"
            style="left:calc(4px + (100% - 8px) * ${e} / ${r});width:calc((100% - 8px) / ${r} - 2px)"
          ></div>`:y}
      ${this.options.map(t=>x`<button
          class=${t.value===this.value?"sel":""}
          role="radio"
          aria-checked=${t.value===this.value?"true":"false"}
          ?disabled=${t.disabled}
          title=${t.label}
          @click=${()=>this.pick(t.value)}
        >
          ${t.icon?g`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d=${t.icon}></path></svg>`:y}
          <span>${t.label}</span>
        </button>`)}
    </div>`}pick(r){r!==this.value&&(this.value=r,this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:r},bubbles:!0,composed:!0})))}};N3.properties={options:{attribute:!1},value:{type:String},disabled:{type:Boolean,reflect:!0},label:{type:String}},N3.styles=z`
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
  `;rt("aa-segmented",N3);var Ht;async function wi(){customElements.get("ha-form")||(Ht??=(async()=>{try{await(await(await window.loadCardHelpers?.())?.createCardElement({type:"entities",entities:[]}))?.constructor?.getConfigElement?.()}catch{}})(),await Ht)}var ki={device:"Device",entity:"Primary entity (optional, instead of device)",name:"Name (optional)",show_header:"Show header",show_stats:"Show readouts",show_controls:"Show controls",animations:"Animations",demo:"Demo mode (simulated data)",stage_tap:"Tapping the appliance",layout:"Layout",entities:"Entity overrides"};function Vt(H,r){if(customElements.get(H))return;class e extends r2{constructor(){super();this.computeLabel=V=>r.roles.find(o=>o.name===V.name)?.label??r.labels?.[V.name]??ki[V.name]??V.title??V.name;this.computeHelper=V=>r.helpers?.[V.name];this.changed=V=>{V.stopPropagation();let i={...V.detail.value},o={show_header:!0,show_stats:!0,show_controls:!0,animations:!0,stage_tap:"more-info",demo:!1};for(let[a,L]of Object.entries(o))i[a]===L&&delete i[a];if(i.entities){let a=Object.fromEntries(Object.entries(i.entities).filter(([,L])=>!!L));Object.keys(a).length?i.entities=a:delete i.entities}i.name||delete i.name,this._config=i,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:i},bubbles:!0,composed:!0}))};this._ready=!!customElements.get("ha-form"),this._ready||wi().then(()=>this._ready=!0)}setConfig(V){this._config=V}schema(){return[{name:"device",selector:{device:{filter:r.integrations.map(i=>({integration:i}))}}},{name:"name",selector:{text:{}}},{type:"grid",name:"",schema:[{name:"show_header",selector:{boolean:{}}},{name:"show_stats",selector:{boolean:{}}},{name:"show_controls",selector:{boolean:{}}},{name:"animations",selector:{boolean:{}}}]},{name:"stage_tap",selector:{select:{mode:"dropdown",options:[{value:"more-info",label:"Open details"},{value:"toggle",label:"Toggle power"},{value:"none",label:"Nothing"}]}}},...r.extra??[],{type:"expandable",name:"entities",title:"Entity overrides (only if auto-detection picks the wrong one)",schema:r.roles.map(i=>({name:i.name,selector:{entity:{domain:i.domain}}}))},{name:"demo",selector:{boolean:{}}}]}render(){if(!this.hass||!this._config)return y;if(!this._ready)return x`<div class="hint">Loading editor…</div>`;let V={show_header:!0,show_stats:!0,show_controls:!0,animations:!0,stage_tap:"more-info",...this._config};return x`
        <div class="hint">
          Pick your device and the card finds its entities automatically. Overrides are only needed for renamed or
          template entities.
        </div>
        <ha-form
          .hass=${this.hass}
          .data=${V}
          .schema=${this.schema()}
          .computeLabel=${this.computeLabel}
          .computeHelper=${this.computeHelper}
          @value-changed=${this.changed}
        ></ha-form>
      `}}e.properties={hass:{attribute:!1},_config:{state:!0},_ready:{state:!0}},e.styles=z`
      .hint {
        color: var(--secondary-text-color);
        font-size: 0.85rem;
        margin: 4px 0 12px;
      }
    `,customElements.define(H,e)}var $i="unavailable",Oi="unknown";function n1(H){return!!H&&H.state!==$i&&H.state!==Oi}function it(H,r){let[e,t]=r.split(".",2);return{entityId:r,domain:e,objectId:t??"",reg:H.entities?.[r],state:H.states[r]}}function ot(H,r){if(r.device&&H.devices?.[r.device])return r.device;if(r.entity)return H.entities?.[r.entity]?.device_id}function M2(H,r){let e=[];for(let t of Object.values(H.entities??{}))t.device_id===r&&H.states[t.entity_id]&&e.push(it(H,t.entity_id));return e}function V6(H,r){let e=r.split(".",2)[1];return e?Object.keys(H.states).filter(t=>t.split(".",2)[1]?.startsWith(e)).map(t=>it(H,t)):[]}function Ti(H,r){if(!r.domains.includes(H.domain)||r.platforms&&H.reg?.platform&&!r.platforms.includes(H.reg.platform)||r.filter&&!r.filter(H))return 0;let e=0,t=H.reg?.translation_key;t&&r.keys?.includes(t)&&(e+=100);let C=H.state?.attributes.device_class;C&&r.deviceClasses?.includes(C)&&(e+=30),r.patterns?.some(o=>o.test(H.objectId))&&(e+=40);let V=H.reg?.name??H.state?.attributes.friendly_name??"";V&&r.names?.some(o=>o.test(V))&&(e+=20);let i=H.state?.attributes.unit_of_measurement;return e>0&&i&&r.units?.includes(i)&&(e+=5),e===0&&r.anyOfDomain&&(e=1),e>0&&H.reg?.hidden&&(e-=2),e}function i6(H,r,e,t={}){let C={},V=new Set;for(let[i,o]of Object.entries(t))o&&(C[i]=o,V.add(o));for(let i of Object.keys(e)){if(C[i])continue;let o=e[i],a,L=0;for(let n of r){if(!o.shared&&V.has(n.entityId))continue;let s=Ti(n,o);s>L&&(a=n,L=s)}a&&(C[i]=a.entityId,o.shared||V.add(a.entityId))}return C}function K1(H,r,e){let t=new Map;for(let V of Object.values(H.entities??{}))!V.device_id||!V.platform||!r.includes(V.platform)||t.set(V.device_id,!0);let C=[];for(let V of t.keys()){let i=H.devices?.[V];if(!i)continue;let o={manufacturer:(i.manufacturer??"").toLowerCase(),model:(i.model??"").toLowerCase(),modelId:(i.model_id??"").toLowerCase(),name:(i.name_by_user??i.name??"").toLowerCase()};e(o)&&C.push(V)}return C}function at(H,r){if(!r)return;let e=H.devices?.[r];return e&&(e.name_by_user||e.name)||void 0}var M4=new Set,l4=0,s4=0;function Lt(H){let r=s4?Math.min((H-s4)/1e3,.1):.016666666666666666;s4=H;for(let e of M4)try{e(r,H)}catch(t){console.error("[animated-appliances] frame error",t)}l4=M4.size?requestAnimationFrame(Lt):0,l4||(s4=0)}function nt(H){return M4.add(H),l4||(l4=requestAnimationFrame(Lt)),()=>{M4.delete(H)}}var st=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,d4=class{constructor(r,e){this.el=r;this.cb=e;this.inView=!1;this.onDoc=()=>this.emit();this.visible=!1}start(){if(typeof IntersectionObserver>"u"){this.inView=!0,this.emit();return}this.io=new IntersectionObserver(r=>{for(let e of r)this.inView=e.isIntersecting;this.emit()},{rootMargin:"64px"}),this.io.observe(this.el),document.addEventListener("visibilitychange",this.onDoc)}stop(){this.io?.disconnect(),this.io=void 0,document.removeEventListener("visibilitychange",this.onDoc),this.inView=!1,this.emit()}emit(){let r=this.inView&&document.visibilityState!=="hidden";r!==this.visible&&(this.visible=r,this.cb(r))}},p4=class{constructor(r=0,e=6){this.speed=e;this.value=r}step(r,e){let t=1-Math.exp(-this.speed*e);return this.value+=(r-this.value)*t,Math.abs(r-this.value)<1e-4&&(this.value=r),this.value}};function C5(H,r=0){let e=Math.floor(H),t=H-e,C=i=>{let o=Math.sin((i+r*57.13)*127.1)*43758.5453;return o-Math.floor(o)},V=t*t*(3-2*t);return(C(e)*(1-V)+C(e+1)*V)*2-1}var o6=class{constructor(r){this.cfg=r;this.particles=[];this.carry=0}},Mt=new Map;function Ri(H,r){let e=`${r}|${H}`,t=Mt.get(e);if(t)return t;t=document.createElement("canvas");let C=64;t.width=t.height=C;let V=t.getContext("2d");if(r==="drop"){let i=V.createRadialGradient(C*.42,C*.4,1,C/2,C/2,C/2);i.addColorStop(0,"rgba(255,255,255,0.95)"),i.addColorStop(.25,`rgba(${H},0.9)`),i.addColorStop(.85,`rgba(${H},0.55)`),i.addColorStop(1,`rgba(${H},0)`),V.fillStyle=i,V.beginPath(),V.arc(C/2,C/2,C/2,0,Math.PI*2),V.fill()}else{let i=V.createRadialGradient(C/2,C/2,0,C/2,C/2,C/2),o=r==="puff";i.addColorStop(0,`rgba(${H},1)`),i.addColorStop(o?.35:.5,`rgba(${H},${o?.55:.8})`),i.addColorStop(o?.7:.85,`rgba(${H},${o?.18:.2})`),i.addColorStop(1,`rgba(${H},0)`),V.fillStyle=i,V.fillRect(0,0,C,C)}return Mt.set(e,t),t}var T2=(H,r)=>H+Math.random()*(r-H),m4=class{constructor(r,e,t){this.canvas=r;this.vbW=e;this.vbH=t;this.emitters=new Map;this.scale=1;this.dpr=1;this.time=0;this.ctx=r.getContext("2d"),this.resize()}resize(){let r=this.canvas.getBoundingClientRect();this.dpr=Math.min(window.devicePixelRatio||1,2);let e=Math.max(1,Math.round(r.width*this.dpr)),t=Math.max(1,Math.round(r.height*this.dpr));this.canvas.width!==e&&(this.canvas.width=e),this.canvas.height!==t&&(this.canvas.height=t),this.scale=e/this.vbW,this.vbH}set(r,e){let t=this.emitters.get(r);if(!e){t&&(t.cfg={...t.cfg,rate:0});return}t?t.cfg=e:this.emitters.set(r,new o6(e))}get active(){for(let r of this.emitters.values())if(r.cfg.rate>0||r.particles.length)return!0;return!1}clear(){for(let r of this.emitters.values())r.particles.length=0;this.draw()}burst(r,e=1,t){let C=this.emitters.get(r);if(!C)return;let V=C.cfg;for(let i=0;i<e;i++){let o=V.angle+T2(-(V.cone??0),V.cone??0),a=T2(V.speed[0],V.speed[1]);C.particles.push({x:(t?.x??V.x)+T2(-(V.spreadX??0),V.spreadX??0),y:(t?.y??V.y)+T2(-(V.spreadY??0),V.spreadY??0),vx:Math.cos(o)*a,vy:Math.sin(o)*a,age:0,life:T2(V.life[0],V.life[1]),seed:Math.random()*1e3})}}prewarm(r,e=1/30){for(let t=0;t<r;t+=e)this.update(e)}update(r){this.time+=r;for(let e of this.emitters.values()){let t=e.cfg;for(e.carry+=t.rate*r;e.carry>=1;){e.carry-=1;let L=t.angle+T2(-(t.cone??0),t.cone??0),n=T2(t.speed[0],t.speed[1]);e.particles.push({x:t.x+T2(-(t.spreadX??0),t.spreadX??0),y:t.y+T2(-(t.spreadY??0),t.spreadY??0),vx:Math.cos(L)*n,vy:Math.sin(L)*n,age:0,life:T2(t.life[0],t.life[1]),seed:Math.random()*1e3})}let C=t.drag??0,V=t.gravity?.[0]??0,i=t.gravity?.[1]??0,o=t.turbulence??0,a=[];for(let L of e.particles){if(L.age+=r,L.age>=L.life)continue;let n=Math.max(0,1-C*r);L.vx=L.vx*n+V*r,L.vy=L.vy*n+i*r,o&&(L.vx+=C5(this.time*.9+L.seed,1)*o*r*4,L.vy+=C5(this.time*.7+L.seed,2)*o*r*1.5),L.x+=L.vx*r,L.y+=L.vy*r,!(t.floorY!==void 0&&L.y>t.floorY)&&a.push(L)}e.particles=a}}draw(){let r=this.ctx;if(!r)return;r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,this.canvas.width,this.canvas.height);let e=this.scale;for(let t of this.emitters.values()){let C=t.cfg;if(!t.particles.length)continue;if(r.save(),C.clip&&(r.beginPath(),r.rect(C.clip[0]*e,C.clip[1]*e,C.clip[2]*e,C.clip[3]*e),r.clip()),C.clipPath&&(r.setTransform(e,0,0,e,0,0),r.clip(C.clipPath),r.setTransform(1,0,0,1,0,0)),C.clipOut){let i=new Path2D;i.rect(-1e5,-1e5,2e5,2e5),i.addPath(C.clipOut),r.setTransform(e,0,0,e,0,0),r.clip(i,"evenodd"),r.setTransform(1,0,0,1,0,0)}r.globalCompositeOperation=C.blend??"source-over";let V=C.fadeIn??.15;if(C.kind==="ring"){let i=C.squash??1,o=(C.width??.8)*e;for(let a of t.particles){let L=a.age/a.life,n=C.alpha*(L<V?L/V:Math.pow(1-(L-V)/(1-V),1.6));if(n<=.004)continue;let s=(C.size[0]+(C.size[1]-C.size[0])*(1-Math.pow(1-L,2)))*e;r.lineWidth=o,r.strokeStyle=`rgba(${C.color},${Math.min(1,n).toFixed(3)})`,r.beginPath(),r.ellipse(a.x*e,a.y*e,s,s*i,0,0,Math.PI*2),r.stroke(),s>o*3&&(r.strokeStyle=`rgba(0,0,0,${Math.min(1,n*.35).toFixed(3)})`,r.beginPath(),r.ellipse(a.x*e,a.y*e,s-o*1.6,(s-o*1.6)*i,0,0,Math.PI*2),r.stroke())}}else if(C.kind==="streak"){r.lineCap="round";for(let i of t.particles){let o=i.age/i.life,a=C.alpha*(o<V?o/V:1-(o-V)/(1-V));if(a<=.004)continue;let L=C.trail??.11,n=(C.size[0]+(C.size[1]-C.size[0])*o)*e,s=i.x*e,M=i.y*e,l=(i.x-i.vx*L)*e,p=(i.y-i.vy*L)*e,m=r.createLinearGradient(l,p,s,M);m.addColorStop(0,`rgba(${C.color},0)`),m.addColorStop(1,`rgba(${C.color},${Math.min(1,a).toFixed(3)})`),r.strokeStyle=m,r.lineWidth=Math.max(.6,n),r.beginPath(),r.moveTo(l,p),r.lineTo(s,M),r.stroke()}}else{let i=Ri(C.color,C.kind);for(let o of t.particles){let a=o.age/o.life,L=C.alpha*(a<V?a/V:Math.pow(1-(a-V)/(1-V),1.2));if(L<=.003)continue;let n=(C.size[0]+(C.size[1]-C.size[0])*Math.sqrt(a))*e;if(r.globalAlpha=Math.min(1,L),C.kind==="drop"){let s=Math.min(1.8,1+Math.abs(o.vy)/260);r.drawImage(i,o.x*e-n,o.y*e-n*s,n*2,n*2*s)}else r.drawImage(i,o.x*e-n,o.y*e-n,n*2,n*2)}r.globalAlpha=1}r.restore()}}};var o1=z`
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
`;var lt="M9,5A4,4 0 0,1 13,9A4,4 0 0,1 9,13A4,4 0 0,1 5,9A4,4 0 0,1 9,5M9,15C11.67,15 17,16.34 17,19V21H1V19C1,16.34 6.33,15 9,15M16.76,5.36C18.78,7.56 18.78,10.61 16.76,12.63L15.08,10.94C15.92,9.76 15.92,8.23 15.08,7.05L16.76,5.36M20.07,2C24,6.05 23.97,12.11 20.07,16L18.44,14.37C21.21,11.19 21.21,6.65 18.44,3.63L20.07,2Z";var c4="M19,18.31V20A2,2 0 0,1 17,22H7A2,2 0 0,1 5,20V16.3C4.54,16.12 3.95,16 3,16A1,1 0 0,1 2,15A1,1 0 0,1 3,14C3.82,14 4.47,14.08 5,14.21V12.3C4.54,12.12 3.95,12 3,12A1,1 0 0,1 2,11A1,1 0 0,1 3,10C3.82,10 4.47,10.08 5,10.21V8.3C4.54,8.12 3.95,8 3,8A1,1 0 0,1 2,7A1,1 0 0,1 3,6C3.82,6 4.47,6.08 5,6.21V4A2,2 0 0,1 7,2H17A2,2 0 0,1 19,4V6.16C20.78,6.47 21.54,7.13 21.71,7.29C22.1,7.68 22.1,8.32 21.71,8.71C21.32,9.1 20.8,9.09 20.29,8.71V8.71C20.29,8.71 19.25,8 17,8C15.74,8 14.91,8.41 13.95,8.9C12.91,9.41 11.74,10 10,10C9.64,10 9.31,10 9,9.96V7.95C9.3,8 9.63,8 10,8C11.26,8 12.09,7.59 13.05,7.11C14.09,6.59 15.27,6 17,6V4H7V20H17V18C18.5,18 18.97,18.29 19,18.31M17,10C15.27,10 14.09,10.59 13.05,11.11C12.09,11.59 11.26,12 10,12C9.63,12 9.3,12 9,11.95V13.96C9.31,14 9.64,14 10,14C11.74,14 12.91,13.41 13.95,12.9C14.91,12.42 15.74,12 17,12C19.25,12 20.29,12.71 20.29,12.71V12.71C20.8,13.1 21.32,13.1 21.71,12.71C22.1,12.32 22.1,11.69 21.71,11.29C21.5,11.08 20.25,10 17,10M17,14C15.27,14 14.09,14.59 13.05,15.11C12.09,15.59 11.26,16 10,16C9.63,16 9.3,16 9,15.95V17.96C9.31,18 9.64,18 10,18C11.74,18 12.91,17.41 13.95,16.9C14.91,16.42 15.74,16 17,16C19.25,16 20.29,16.71 20.29,16.71V16.71C20.8,17.1 21.32,17.1 21.71,16.71C22.1,16.32 22.1,15.69 21.71,15.29C21.5,15.08 20.25,14 17,14Z";var a6="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z";var A4="M16,20H20V16H16M16,14H20V10H16M10,8H14V4H10M16,8H20V4H16M10,14H14V10H10M4,14H8V10H4M4,20H8V16H4M10,20H14V16H10M4,8H8V4H4V8Z";var dt="M7 7.76V16.25H11.08L11.68 15.34C12.84 13.55 14.93 12.75 16.47 12.75C17 12.75 17.45 12.84 17.79 13C18.7 13.41 18.95 14.18 19 14.74C19.08 15.87 18.5 17.03 17.5 17.71C16.6 18.33 14.44 19 11.87 19C10.12 19 7.61 18.69 5.12 17.3C5.41 14.85 6 10.88 7 7.76M7 3C4 7.09 3 18.34 3 18.34C5.9 20.31 9.08 21 11.87 21C14.86 21 17.39 20.21 18.64 19.36C21.64 17.32 21.94 12.71 18.64 11.18C18 10.89 17.26 10.75 16.47 10.75C14.17 10.75 11.5 11.96 10 14.25H9V7.09H11L12 4L7 3Z";var W3="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z";var t0="M12,6V9L16,5L12,1V4A8,8 0 0,0 4,12C4,13.57 4.46,15.03 5.24,16.26L6.7,14.8C6.25,13.97 6,13 6,12A6,6 0 0,1 12,6M18.76,7.74L17.3,9.2C17.74,10.04 18,11 18,12A6,6 0 0,1 12,18V15L8,19L12,23V20A8,8 0 0,0 20,12C20,10.43 19.54,8.97 18.76,7.74Z";var z0="M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.67C6,21.4 6.6,22 7.33,22H16.67A1.33,1.33 0 0,0 18,20.67V5.33C18,4.6 17.4,4 16.67,4Z";var v2="M14 20H6V6H14M14.67 4H13V2H7V4H5.33C4.6 4 4 4.6 4 5.33V20.67C4 21.4 4.6 22 5.33 22H14.67C15.4 22 16 21.4 16 20.67V5.33C16 4.6 15.4 4 14.67 4M21 7H19V13H21V8M21 15H19V17H21V15Z";var L6="M10,21H14A2,2 0 0,1 12,23A2,2 0 0,1 10,21M21,19V20H3V19L5,17V11C5,7.9 7.03,5.17 10,4.29C10,4.19 10,4.1 10,4A2,2 0 0,1 12,2A2,2 0 0,1 14,4C14,4.1 14,4.19 14,4.29C16.97,5.17 19,7.9 19,11V17L21,19M17,11A5,5 0 0,0 12,6A5,5 0 0,0 7,11V18H17V11M19.75,3.19L18.33,4.61C20.04,6.3 21,8.6 21,11H23C23,8.07 21.84,5.25 19.75,3.19M1,11H3C3,8.6 3.96,6.3 5.67,4.61L4.25,3.19C2.16,5.25 1,8.07 1,11Z";var pt="M14.88,16.29L13,18.17V14.41M13,5.83L14.88,7.71L13,9.58M17.71,7.71L12,2H11V9.58L6.41,5L5,6.41L10.59,12L5,17.58L6.41,19L11,14.41V22H12L17.71,16.29L13.41,12L17.71,7.71Z";var n6="M13,5.83L14.88,7.71L13.28,9.31L14.69,10.72L17.71,7.7L12,2H11V7.03L13,9.03M5.41,4L4,5.41L10.59,12L5,17.59L6.41,19L11,14.41V22H12L16.29,17.71L18.59,20L20,18.59M13,18.17V14.41L14.88,16.29";var mt="M8,14A3,3 0 0,1 5,17A3,3 0 0,1 2,14C2,13.23 2.29,12.53 2.76,12C2.29,11.47 2,10.77 2,10A3,3 0 0,1 5,7A3,3 0 0,1 8,10C9.33,10.08 10.67,10.17 12,10.17C13.33,10.17 14.67,10.08 16,10A3,3 0 0,1 19,7A3,3 0 0,1 22,10C22,10.77 21.71,11.47 21.24,12C21.71,12.53 22,13.23 22,14A3,3 0 0,1 19,17A3,3 0 0,1 16,14C14.67,13.92 13.33,13.83 12,13.83C10.67,13.83 9.33,13.92 8,14Z";var x5="M15,13H16.5V15.82L18.94,17.23L18.19,18.53L15,16.69V13M19,8H5V19H9.67C9.24,18.09 9,17.07 9,16A7,7 0 0,1 16,9C17.07,9 18.09,9.24 19,9.67V8M5,21C3.89,21 3,20.1 3,19V5C3,3.89 3.89,3 5,3H6V1H8V3H16V1H18V3H19A2,2 0 0,1 21,5V11.1C22.24,12.36 23,14.09 23,16A7,7 0 0,1 16,23C14.09,23 12.36,22.24 11.1,21H5M16,11.15A4.85,4.85 0 0,0 11.15,16C11.15,18.68 13.32,20.85 16,20.85A4.85,4.85 0 0,0 20.85,16C20.85,13.32 18.68,11.15 16,11.15Z";var G3="M9,10V12H7V10H9M13,10V12H11V10H13M17,10V12H15V10H17M19,3A2,2 0 0,1 21,5V19A2,2 0 0,1 19,21H5C3.89,21 3,20.1 3,19V5A2,2 0 0,1 5,3H6V1H8V3H16V1H18V3H19M19,19V8H5V19H19M9,14V16H7V14H9M13,14V16H11V14H13M17,14V16H15V14H17Z";var ct="M18.92 2C18.72 1.42 18.16 1 17.5 1H6.5C5.84 1 5.29 1.42 5.08 2L3 8V16C3 16.55 3.45 17 4 17H5C5.55 17 6 16.55 6 16V15H18V16C18 16.55 18.45 17 19 17H20C20.55 17 21 16.55 21 16V8L18.92 2M6.5 12C5.67 12 5 11.33 5 10.5S5.67 9 6.5 9 8 9.67 8 10.5 7.33 12 6.5 12M17.5 12C16.67 12 16 11.33 16 10.5S16.67 9 17.5 9 19 9.67 19 10.5 18.33 12 17.5 12M5 7L6.5 2.5H17.5L19 7H5M7 20H11V18L17 21H13V23L7 20Z";var U3="M3,6H21V18H3V6M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9M7,8A2,2 0 0,1 5,10V14A2,2 0 0,1 7,16H17A2,2 0 0,1 19,14V10A2,2 0 0,1 17,8H7Z";var u4="M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z";var s6="M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z";var M6="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z";var h4="M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z";var l6="M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z";var d6="M16,12A2,2 0 0,1 18,10A2,2 0 0,1 20,12A2,2 0 0,1 18,14A2,2 0 0,1 16,12M10,12A2,2 0 0,1 12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12M4,12A2,2 0 0,1 6,10A2,2 0 0,1 8,12A2,2 0 0,1 6,14A2,2 0 0,1 4,12Z";var p6="M12,11A1,1 0 0,0 11,12A1,1 0 0,0 12,13A1,1 0 0,0 13,12A1,1 0 0,0 12,11M12.5,2C17,2 17.11,5.57 14.75,6.75C13.76,7.24 13.32,8.29 13.13,9.22C13.61,9.42 14.03,9.73 14.35,10.13C18.05,8.13 22.03,8.92 22.03,12.5C22.03,17 18.46,17.1 17.28,14.73C16.78,13.74 15.72,13.3 14.79,13.11C14.59,13.59 14.28,14 13.88,14.34C15.87,18.03 15.08,22 11.5,22C7,22 6.91,18.42 9.27,17.24C10.25,16.75 10.69,15.71 10.89,14.79C10.4,14.59 9.97,14.27 9.65,13.87C5.96,15.85 2,15.07 2,11.5C2,7 5.56,6.89 6.74,9.26C7.24,10.25 8.29,10.68 9.22,10.87C9.41,10.39 9.73,9.97 10.14,9.65C8.15,5.96 8.94,2 12.5,2Z";var r5="M17.66 11.2C17.43 10.9 17.15 10.64 16.89 10.38C16.22 9.78 15.46 9.35 14.82 8.72C13.33 7.26 13 4.85 13.95 3C13 3.23 12.17 3.75 11.46 4.32C8.87 6.4 7.85 10.07 9.07 13.22C9.11 13.32 9.15 13.42 9.15 13.55C9.15 13.77 9 13.97 8.8 14.05C8.57 14.15 8.33 14.09 8.14 13.93C8.08 13.88 8.04 13.83 8 13.76C6.87 12.33 6.69 10.28 7.45 8.64C5.78 10 4.87 12.3 5 14.47C5.06 14.97 5.12 15.47 5.29 15.97C5.43 16.57 5.7 17.17 6 17.7C7.08 19.43 8.95 20.67 10.96 20.92C13.1 21.19 15.39 20.8 17.03 19.32C18.86 17.66 19.5 15 18.56 12.72L18.43 12.46C18.22 12 17.66 11.2 17.66 11.2M14.5 17.5C14.22 17.74 13.76 18 13.4 18.1C12.28 18.5 11.16 17.94 10.5 17.28C11.69 17 12.4 16.12 12.61 15.23C12.78 14.43 12.46 13.77 12.33 13C12.21 12.26 12.23 11.63 12.5 10.94C12.69 11.32 12.89 11.7 13.13 12C13.9 13 15.11 13.44 15.37 14.8C15.41 14.94 15.43 15.08 15.43 15.23C15.46 16.05 15.1 16.95 14.5 17.5H14.5Z";var C0="M7,2V13H10V22L17,10H13L17,2H7Z";var At="M16 2A2 2 0 1 1 14 4A2 2 0 0 1 16 2M12.04 3A1.5 1.5 0 1 1 10.54 4.5A1.5 1.5 0 0 1 12.04 3M9.09 4.5A1 1 0 1 1 8.09 5.5A1 1 0 0 1 9.09 4.5M7.04 6A1 1 0 1 1 6.04 7A1 1 0 0 1 7.04 6M14.53 12A2.5 2.5 0 0 0 17 9.24A2.6 2.6 0 0 0 14.39 7H11.91A6 6 0 0 0 6.12 11.4A2 2 0 0 0 6.23 12.8A6.8 6.8 0 0 1 6.91 15.76A6.89 6.89 0 0 1 6.22 18.55A1.92 1.92 0 0 0 6.3 20.31A3.62 3.62 0 0 0 10.19 21.91A3.5 3.5 0 0 0 12.36 16.63A2.82 2.82 0 0 1 11.91 15S11.68 12 14.53 12Z";var m6="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12C20,14.4 19,16.5 17.3,18C15.9,16.7 14,16 12,16C10,16 8.2,16.7 6.7,18C5,16.5 4,14.4 4,12A8,8 0 0,1 12,4M14,5.89C13.62,5.9 13.26,6.15 13.1,6.54L11.81,9.77L11.71,10C11,10.13 10.41,10.6 10.14,11.26C9.73,12.29 10.23,13.45 11.26,13.86C12.29,14.27 13.45,13.77 13.86,12.74C14.12,12.08 14,11.32 13.57,10.76L13.67,10.5L14.96,7.29L14.97,7.26C15.17,6.75 14.92,6.17 14.41,5.96C14.28,5.91 14.15,5.89 14,5.89M10,6A1,1 0 0,0 9,7A1,1 0 0,0 10,8A1,1 0 0,0 11,7A1,1 0 0,0 10,6M7,9A1,1 0 0,0 6,10A1,1 0 0,0 7,11A1,1 0 0,0 8,10A1,1 0 0,0 7,9M17,9A1,1 0 0,0 16,10A1,1 0 0,0 17,11A1,1 0 0,0 18,10A1,1 0 0,0 17,9Z";var c6="M13 5C15.21 5 17 6.79 17 9C17 10.5 16.2 11.77 15 12.46V11.24C15.61 10.69 16 9.89 16 9C16 7.34 14.66 6 13 6S10 7.34 10 9C10 9.89 10.39 10.69 11 11.24V12.46C9.8 11.77 9 10.5 9 9C9 6.79 10.79 5 13 5M20 20.5C19.97 21.32 19.32 21.97 18.5 22H13C12.62 22 12.26 21.85 12 21.57L8 17.37L8.74 16.6C8.93 16.39 9.2 16.28 9.5 16.28H9.7L12 18V9C12 8.45 12.45 8 13 8S14 8.45 14 9V13.47L15.21 13.6L19.15 15.79C19.68 16.03 20 16.56 20 17.14V20.5M20 2H4C2.9 2 2 2.9 2 4V12C2 13.11 2.9 14 4 14H8V12L4 12L4 4H20L20 12H18V14H20V13.96L20.04 14C21.13 14 22 13.09 22 12V4C22 2.9 21.11 2 20 2Z",f4="M10,9A1,1 0 0,1 11,8A1,1 0 0,1 12,9V13.47L13.21,13.6L18.15,15.79C18.68,16.03 19,16.56 19,17.14V21.5C18.97,22.32 18.32,22.97 17.5,23H11C10.62,23 10.26,22.85 10,22.57L5.1,18.37L5.84,17.6C6.03,17.39 6.3,17.28 6.58,17.28H6.8L10,19V9M9,12.44V9A2,2 0 0,1 11,7A2,2 0 0,1 13,9V12.44C14.19,11.75 15,10.47 15,9A4,4 0 0,0 11,5A4,4 0 0,0 7,9C7,10.47 7.81,11.75 9,12.44Z";var ut="M7.5,4A5.5,5.5 0 0,0 2,9.5C2,10 2.09,10.5 2.22,11H6.3L7.57,7.63C7.87,6.83 9.05,6.75 9.43,7.63L11.5,13L12.09,11.58C12.22,11.25 12.57,11 13,11H21.78C21.91,10.5 22,10 22,9.5A5.5,5.5 0 0,0 16.5,4C14.64,4 13,4.93 12,6.34C11,4.93 9.36,4 7.5,4V4M3,12.5A1,1 0 0,0 2,13.5A1,1 0 0,0 3,14.5H5.44L11,20C12,20.9 12,20.9 13,20L18.56,14.5H21A1,1 0 0,0 22,13.5A1,1 0 0,0 21,12.5H13.4L12.47,14.8C12.07,15.81 10.92,15.67 10.55,14.83L8.5,9.5L7.54,11.83C7.39,12.21 7.05,12.5 6.6,12.5H3Z";var A6="M8.5 4.5L5.4 9.5L8.5 14.7L5.2 20.5L3.4 19.6L6.1 14.7L3 9.5L6.7 3.6L8.5 4.5M14.7 4.4L11.6 9.5L14.7 14.5L11.4 20.3L9.6 19.4L12.3 14.5L9.2 9.5L12.9 3.5L14.7 4.4M21 4.4L17.9 9.5L21 14.5L17.7 20.3L15.9 19.4L18.6 14.5L15.5 9.5L19.2 3.5L21 4.4";var u6="M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z";var ht="M7,2C8.78,2 9.67,4.16 8.42,5.42C7.16,6.67 5,5.78 5,4A2,2 0 0,1 7,2M5.5,7H8.5A2,2 0 0,1 10.5,9V14.5H9V22H5V14.5H3.5V9A2,2 0 0,1 5.5,7M19,8H21L18,4L15,8H17V16H15L18,20L21,16H19M22,2H14V4H22M22,20H14V22H22";var q3="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z";var v4="M11,0V4H13V0H11M18.3,2.29L15.24,5.29L16.64,6.71L19.7,3.71L18.3,2.29M5.71,2.29L4.29,3.71L7.29,6.71L8.71,5.29L5.71,2.29M12,6A4,4 0 0,0 8,10V16H6V18H9V23H11V18H13V23H15V18H18V16H16V10A4,4 0 0,0 12,6M2,9V11H6V9H2M18,9V11H22V9H18Z";var ft="M6 20H12V21C12 21.55 11.55 22 11 22H7C6.45 22 6 21.55 6 21V20M11 14.89V16H7V13.58C5.23 12.81 4 11.05 4 9C4 6.24 6.24 4 9 4C9.9 4 10.73 4.26 11.46 4.67C12 4.2 12.66 3.81 13.35 3.5C12.16 2.57 10.65 2 9 2C5.13 2 2 5.13 2 9C2 11.38 3.19 13.47 5 14.74V17C5 17.55 5.45 18 6 18H12C12.55 18 13 17.55 13 17V16.32C12.25 15.96 11.57 15.5 11 14.89M20.92 9.94L20.42 8.3L21.72 7.22L20.04 7.18L19.41 5.6L18.85 7.21L17.17 7.32L18.5 8.35L18.1 10L19.5 9.03L20.92 9.94M19.12 12.25C17.79 12.03 16.58 11.24 15.85 9.97C15.12 8.71 15.05 7.25 15.5 5.97C15.64 5.63 15.34 5.29 15 5.34C11.56 6 10 10.13 12.22 12.95C14.03 15.19 17.5 15.27 19.39 13C19.62 12.74 19.47 12.3 19.12 12.25Z";var K3="M20,11H23V13H20V11M1,11H4V13H1V11M13,1V4H11V1H13M4.92,3.5L7.05,5.64L5.63,7.05L3.5,4.93L4.92,3.5M16.95,5.63L19.07,3.5L20.5,4.93L18.37,7.05L16.95,5.63M12,6A6,6 0 0,1 18,12C18,14.22 16.79,16.16 15,17.2V19A1,1 0 0,1 14,20H10A1,1 0 0,1 9,19V17.2C7.21,16.16 6,14.22 6,12A6,6 0 0,1 12,6M14,21V22A1,1 0 0,1 13,23H11A1,1 0 0,1 10,22V21H14M11,18H13V15.87C14.73,15.43 16,13.86 16,12A4,4 0 0,0 12,8A4,4 0 0,0 8,12C8,13.86 9.27,15.43 11,15.87V18Z",h6="M12,2A7,7 0 0,1 19,9C19,11.38 17.81,13.47 16,14.74V17A1,1 0 0,1 15,18H9A1,1 0 0,1 8,17V14.74C6.19,13.47 5,11.38 5,9A7,7 0 0,1 12,2M9,21V20H15V21A1,1 0 0,1 14,22H10A1,1 0 0,1 9,21M12,4A5,5 0 0,0 7,9C7,11.05 8.23,12.81 10,13.58V16H14V13.58C15.77,12.81 17,11.05 17,9A5,5 0 0,0 12,4Z";var H5="M11 15H6L13 1V9H18L11 23V15Z";var vt="M6.5,8.11C5.61,8.11 4.89,7.39 4.89,6.5A1.61,1.61 0 0,1 6.5,4.89C7.39,4.89 8.11,5.61 8.11,6.5V6.5A1.61,1.61 0 0,1 6.5,8.11M6.5,2C4,2 2,4 2,6.5C2,9.87 6.5,14.86 6.5,14.86C6.5,14.86 11,9.87 11,6.5C11,4 9,2 6.5,2M17.5,8.11A1.61,1.61 0 0,1 15.89,6.5C15.89,5.61 16.61,4.89 17.5,4.89C18.39,4.89 19.11,5.61 19.11,6.5A1.61,1.61 0 0,1 17.5,8.11M17.5,2C15,2 13,4 13,6.5C13,9.87 17.5,14.86 17.5,14.86C17.5,14.86 22,9.87 22,6.5C22,4 20,2 17.5,2M17.5,16C16.23,16 15.1,16.8 14.68,18H9.32C8.77,16.44 7.05,15.62 5.5,16.17C3.93,16.72 3.11,18.44 3.66,20C4.22,21.56 5.93,22.38 7.5,21.83C8.35,21.53 9,20.85 9.32,20H14.69C15.24,21.56 16.96,22.38 18.5,21.83C20.08,21.28 20.9,19.56 20.35,18C19.92,16.8 18.78,16 17.5,16V16M17.5,20.5A1.5,1.5 0 0,1 16,19A1.5,1.5 0 0,1 17.5,17.5A1.5,1.5 0 0,1 19,19A1.5,1.5 0 0,1 17.5,20.5Z";var f6="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z";var x4="M8 7C6.9 7 6 7.9 6 9V15C6 16.11 6.9 17 8 17H11V15H8V9H11V7H8M14 7C12.9 7 12 7.9 12 9V15C12 16.11 12.9 17 14 17H16C17.11 17 18 16.11 18 15V9C18 7.9 17.11 7 16 7H14M14 9H16V15H14V9",N0="M5,7A2,2 0 0,0 3,9V15A2,2 0 0,0 5,17H8V15H5V9H8V7H5M11,7A2,2 0 0,0 9,9V15A2,2 0 0,0 11,17H13A2,2 0 0,0 15,15V9A2,2 0 0,0 13,7H11M11,9H13V15H11V9M16,10.5V12H19V13.5H17.5A1.5,1.5 0 0,0 16,15V18H20.5V16.5H17.5V15H19A1.5,1.5 0 0,0 20.5,13.5V12A1.5,1.5 0 0,0 19,10.5H16Z",v6="M21,16H3V4H21M21,2H3C1.89,2 1,2.89 1,4V16A2,2 0 0,0 3,18H10V20H8V22H16V20H14V18H21A2,2 0 0,0 23,16V4C23,2.89 22.1,2 21,2Z";var W0="M14,19H18V5H14M6,19H10V5H6V19Z";var xt="M18.5 3.5L20.5 5.5L5.5 20.5L3.5 18.5L18.5 3.5M7 4C8.66 4 10 5.34 10 7C10 8.66 8.66 10 7 10C5.34 10 4 8.66 4 7C4 5.34 5.34 4 7 4M17 14C18.66 14 20 15.34 20 17C20 18.66 18.66 20 17 20C15.34 20 14 18.66 14 17C14 15.34 15.34 14 17 14M7 6C6.45 6 6 6.45 6 7C6 7.55 6.45 8 7 8C7.55 8 8 7.55 8 7C8 6.45 7.55 6 7 6M17 16C16.45 16 16 16.45 16 17C16 17.55 16.45 18 17 18C17.55 18 18 17.55 18 17C18 16.45 17.55 16 17 16Z";var G0="M8,5.14V19.14L19,12.14L8,5.14Z";var x6="M3,5V19L11,12M13,19H16V5H13M18,5V19H21V5";var gt="M8 1.5C6.15 1.5 4.65 3 4.65 4.85C4.65 6.7 6.15 8.2 8 8.2H9.53C9.92 8.2 10.29 8.3 10.61 8.5H12.63C12.05 7.45 10.86 6.75 9.53 6.75H8C7 6.75 6.15 5.77 6.15 4.75C6.15 3.73 7 3 8 3V1.5M12.85 2C12.85 3 12 3.85 11 3.85V5.35C12.92 5.35 14.5 6.7 14.89 8.5H16.42C16.12 6.67 14.96 5.15 13.35 4.38C13.97 3.77 14.35 2.93 14.35 2H12.85M3 10V12H5V19C5 20.11 5.9 21 7 21H17C18.11 21 19 20.11 19 19V12H21V10H3M7 12H17V19H7V12Z";var j3="M16.56,5.44L15.11,6.89C16.84,7.94 18,9.83 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12C6,9.83 7.16,7.94 8.88,6.88L7.44,5.44C5.36,6.88 4,9.28 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,9.28 18.64,6.88 16.56,5.44M13,3H11V13H13";var V5="M16,7V3H14V7H10V3H8V7H8C7,7 6,8 6,9V14.5L9.5,18V21H14.5V18L18,14.5V9C18,8 17,7 16,7Z";var U0="M20.84 22.73L15.31 17.2L14.5 18V21H9.5V18L6 14.5V9C6 8.7 6.1 8.41 6.25 8.14L1.11 3L2.39 1.73L22.11 21.46L20.84 22.73M18 14.5V9C18 8 17 7 16 7V3H14V7H10.2L17.85 14.65L18 14.5M10 3H8V4.8L10 6.8V3Z";var g6="M12,0C8.96,0 6.21,1.23 4.22,3.22L5.63,4.63C7.26,3 9.5,2 12,2C14.5,2 16.74,3 18.36,4.64L19.77,3.23C17.79,1.23 15.04,0 12,0M7.05,6.05L8.46,7.46C9.37,6.56 10.62,6 12,6C13.38,6 14.63,6.56 15.54,7.46L16.95,6.05C15.68,4.78 13.93,4 12,4C10.07,4 8.32,4.78 7.05,6.05M12,15A2,2 0 0,1 10,13A2,2 0 0,1 12,11A2,2 0 0,1 14,13A2,2 0 0,1 12,15M15,9H9A1,1 0 0,0 8,10V22A1,1 0 0,0 9,23H15A1,1 0 0,0 16,22V10A1,1 0 0,0 15,9Z";var bt="M12,4C14.1,4 16.1,4.8 17.6,6.3C20.7,9.4 20.7,14.5 17.6,17.6C15.8,19.5 13.3,20.2 10.9,19.9L11.4,17.9C13.1,18.1 14.9,17.5 16.2,16.2C18.5,13.9 18.5,10.1 16.2,7.7C15.1,6.6 13.5,6 12,6V10.6L7,5.6L12,0.6V4M6.3,17.6C3.7,15 3.3,11 5.1,7.9L6.6,9.4C5.5,11.6 5.9,14.4 7.8,16.2C8.3,16.7 8.9,17.1 9.6,17.4L9,19.4C8,19 7.1,18.4 6.3,17.6Z";var b6="M12,5C16.97,5 21,7.69 21,11C21,12.68 19.96,14.2 18.29,15.29C19.36,14.42 20,13.32 20,12.13C20,9.29 16.42,7 12,7V10L8,6L12,2V5M12,19C7.03,19 3,16.31 3,13C3,11.32 4.04,9.8 5.71,8.71C4.64,9.58 4,10.68 4,11.88C4,14.71 7.58,17 12,17V14L16,18L12,22V19Z";var yt="M13.5,5.5C14.59,5.5 15.5,4.58 15.5,3.5C15.5,2.38 14.59,1.5 13.5,1.5C12.39,1.5 11.5,2.38 11.5,3.5C11.5,4.58 12.39,5.5 13.5,5.5M9.89,19.38L10.89,15L13,17V23H15V15.5L12.89,13.5L13.5,10.5C14.79,12 16.79,13 19,13V11C17.09,11 15.5,10 14.69,8.58L13.69,7C13.29,6.38 12.69,6 12,6C11.69,6 11.5,6.08 11.19,6.08L6,8.28V13H8V9.58L9.79,8.88L8.19,17L3.29,16L2.89,18L9.89,19.38Z";var St="M10.74,11.72C11.21,12.95 11.16,14.23 9.75,14.74C6.85,15.81 6.2,13 6.16,12.86L10.74,11.72M5.71,10.91L10.03,9.84C9.84,8.79 10.13,7.74 10.13,6.5C10.13,4.82 8.8,1.53 6.68,2.06C4.26,2.66 3.91,5.35 4,6.65C4.12,7.95 5.64,10.73 5.71,10.91M17.85,19.85C17.82,20 17.16,22.8 14.26,21.74C12.86,21.22 12.8,19.94 13.27,18.71L17.85,19.85M20,13.65C20.1,12.35 19.76,9.65 17.33,9.05C15.22,8.5 13.89,11.81 13.89,13.5C13.89,14.73 14.17,15.78 14,16.83L18.3,17.9C18.38,17.72 19.89,14.94 20,13.65Z";var Zt="M3,21H6V18H3M8,21H11V14H8M13,21H16V9H13M18,21H21V3H18V21Z";var Q3="M16.5,21C13.5,21 12.31,16.76 11.05,12.28C10.14,9.04 9,5 7.5,5C4.11,5 4,11.93 4,12H2C2,11.63 2.06,3 7.5,3C10.5,3 11.71,7.25 12.97,11.74C13.83,14.8 15,19 16.5,19C19.94,19 20.03,12.07 20.03,12H22.03C22.03,12.37 21.97,21 16.5,21Z";var y6="M16,18H18V6H16M6,18L14.5,12L6,6V18Z";var S6="M6,18V6H8V18H6M9.5,12L18,6V18L9.5,12Z";var Z6="M23,12H17V10L20.39,6H17V4H23V6L19.62,10H23V12M15,16H9V14L12.39,10H9V8H15V10L11.62,14H15V16M7,20H1V18L4.39,14H1V12H7V14L3.62,18H7V20Z";var _6="M12 4C16.41 4 20 7.59 20 12S16.41 20 12 20 4 16.41 4 12 7.59 4 12 4M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M12 11C11.45 11 11 11.45 11 12S11.45 13 12 13 13 12.55 13 12 12.55 11 12 11M10.72 9.3C11.11 9.11 11.54 9 12 9S12.89 9.11 13.29 9.3L14 8.57C13.43 8.22 12.74 8 12 8S10.58 8.22 10 8.57L10.72 9.3M15 12C15 12.46 14.89 12.89 14.7 13.29L15.43 14C15.79 13.43 16 12.74 16 12S15.79 10.58 15.43 10L14.7 10.72C14.89 11.11 15 11.54 15 12M9 12C9 11.54 9.11 11.11 9.3 10.72L8.57 10C8.22 10.58 8 11.26 8 12S8.22 13.43 8.57 14L9.3 13.29C9.11 12.89 9 12.46 9 12M13.29 14.7C12.89 14.89 12.46 15 12 15S11.11 14.89 10.72 14.7L10 15.43C10.58 15.79 11.26 16 12 16S13.43 15.79 14 15.43L13.29 14.7M16.89 8.53L16.17 9.25C16.69 10.04 17 11 17 12S16.69 13.96 16.17 14.75L16.89 15.47C17.59 14.5 18 13.3 18 12S17.59 9.5 16.89 8.53M9.25 7.83C10.04 7.31 11 7 12 7S13.96 7.31 14.75 7.83L15.47 7.11C14.5 6.42 13.3 6 12 6S9.5 6.42 8.53 7.11L9.25 7.83M14.75 16.17C13.96 16.69 13 17 12 17S10.04 16.69 9.25 16.17L8.53 16.89C9.5 17.59 10.7 18 12 18S14.5 17.59 15.47 16.89L14.75 16.17M7.83 14.75C7.31 13.96 7 13 7 12S7.31 10.04 7.83 9.25L7.11 8.53C6.42 9.5 6 10.7 6 12S6.42 14.5 7.11 15.47L7.83 14.75Z",w6="M10 4C14.4 4 18 7.6 18 12S14.4 20 10 20 2 16.4 2 12 5.6 4 10 4M10 2C4.5 2 0 6.5 0 12S4.5 22 10 22 20 17.5 20 12 15.5 2 10 2M10 11C9.4 11 9 11.4 9 12S9.4 13 10 13 11 12.6 11 12 10.6 11 10 11M8.7 9.3C9.1 9.1 9.5 9 10 9S10.9 9.1 11.3 9.3L12 8.6C11.4 8.2 10.7 8 10 8S8.6 8.2 8 8.6L8.7 9.3M13 12C13 12.5 12.9 12.9 12.7 13.3L13.4 14C13.8 13.4 14 12.7 14 12S13.8 10.6 13.4 10L12.7 10.7C12.9 11.1 13 11.5 13 12M7 12C7 11.5 7.1 11.1 7.3 10.7L6.6 10C6.2 10.6 6 11.3 6 12S6.2 13.4 6.6 14L7.3 13.3C7.1 12.9 7 12.5 7 12M11.3 14.7C10.9 14.9 10.5 15 10 15S9.1 14.9 8.7 14.7L8 15.4C8.6 15.8 9.3 16 10 16S11.4 15.8 12 15.4L11.3 14.7M14.9 8.5L14.2 9.2C14.7 10 15 11 15 12S14.7 14 14.2 14.8L14.9 15.5C15.6 14.5 16 13.3 16 12S15.6 9.5 14.9 8.5M7.2 7.8C8 7.3 9 7 10 7S12 7.3 12.8 7.8L13.5 7.1C12.5 6.4 11.3 6 10 6S7.5 6.4 6.5 7.1L7.2 7.8M12.8 16.2C12 16.7 11 17 10 17S8 16.7 7.2 16.2L6.5 16.9C7.5 17.6 8.7 18 10 18S12.5 17.6 13.5 16.9L12.8 16.2M5.8 14.8C5.3 14 5 13 5 12S5.3 10 5.8 9.2L5.1 8.5C4.4 9.5 4 10.7 4 12S4.4 14.5 5.1 15.5L5.8 14.8M24 7H22V13H24V8M24 15H22V17H24V15Z";var g4="M8 17.85C8 19.04 7.11 20 6 20S4 19.04 4 17.85C4 16.42 6 14 6 14S8 16.42 8 17.85M16.46 12V10.56L18.46 9.43L20.79 10.05L21.31 8.12L19.54 7.65L20 5.88L18.07 5.36L17.45 7.69L15.45 8.82L13 7.38V5.12L14.71 3.41L13.29 2L12 3.29L10.71 2L9.29 3.41L11 5.12V7.38L8.5 8.82L6.5 7.69L5.92 5.36L4 5.88L4.47 7.65L2.7 8.12L3.22 10.05L5.55 9.43L7.55 10.56V12H2V13H22V12H16.46M9.5 12V10.56L12 9.11L14.5 10.56V12H9.5M20 17.85C20 19.04 19.11 20 18 20S16 19.04 16 17.85C16 16.42 18 14 18 14S20 16.42 20 17.85M14 20.85C14 22.04 13.11 23 12 23S10 22.04 10 20.85C10 19.42 12 17 12 17S14 19.42 14 20.85Z";var k6="M12,16A3,3 0 0,1 9,13C9,11.88 9.61,10.9 10.5,10.39L20.21,4.77L14.68,14.35C14.18,15.33 13.17,16 12,16M12,3C13.81,3 15.5,3.5 16.97,4.32L14.87,5.53C14,5.19 13,5 12,5A8,8 0 0,0 4,13C4,15.21 4.89,17.21 6.34,18.65H6.35C6.74,19.04 6.74,19.67 6.35,20.06C5.96,20.45 5.32,20.45 4.93,20.07V20.07C3.12,18.26 2,15.76 2,13A10,10 0 0,1 12,3M22,13C22,15.76 20.88,18.26 19.07,20.07V20.07C18.68,20.45 18.05,20.45 17.66,20.06C17.27,19.67 17.27,19.04 17.66,18.65V18.65C19.11,17.2 20,15.21 20,13C20,12 19.81,11 19.46,10.1L20.67,8C21.5,9.5 22,11.18 22,13Z";var _t="M18,18H6V6H18V18Z";var wt="M11,2V4.07C7.38,4.53 4.53,7.38 4.07,11H2V13H4.07C4.53,16.62 7.38,19.47 11,19.93V22H13V19.93C16.62,19.47 19.47,16.62 19.93,13H22V11H19.93C19.47,7.38 16.62,4.53 13,4.07V2M11,6.08V8H13V6.09C15.5,6.5 17.5,8.5 17.92,11H16V13H17.91C17.5,15.5 15.5,17.5 13,17.92V16H11V17.91C8.5,17.5 6.5,15.5 6.08,13H8V11H6.09C6.5,8.5 8.5,6.5 11,6.08M12,11A1,1 0 0,0 11,12A1,1 0 0,0 12,13A1,1 0 0,0 13,12A1,1 0 0,0 12,11Z";var $6="M8.16,3L6.75,4.41L9.34,7H4C2.89,7 2,7.89 2,9V19C2,20.11 2.89,21 4,21H20C21.11,21 22,20.11 22,19V9C22,7.89 21.11,7 20,7H14.66L17.25,4.41L15.84,3L12,6.84L8.16,3M4,9H17V19H4V9M19.5,9A1,1 0 0,1 20.5,10A1,1 0 0,1 19.5,11A1,1 0 0,1 18.5,10A1,1 0 0,1 19.5,9M19.5,12A1,1 0 0,1 20.5,13A1,1 0 0,1 19.5,14A1,1 0 0,1 18.5,13A1,1 0 0,1 19.5,12Z";var e2="M15 13V5A3 3 0 0 0 9 5V13A5 5 0 1 0 15 13M12 4A1 1 0 0 1 13 5V8H11V5A1 1 0 0 1 12 4Z",kt="M17 13V7H19V13H17M17 17V15H19V17H17M13 13V5C13 3.3 11.7 2 10 2S7 3.3 7 5V13C4.8 14.7 4.3 17.8 6 20S10.8 22.7 13 21 15.7 16.2 14 14C13.7 13.6 13.4 13.3 13 13M10 4C10.6 4 11 4.4 11 5V8H9V5C9 4.4 9.4 4 10 4Z";var g5="M12,20A7,7 0 0,1 5,13A7,7 0 0,1 12,6A7,7 0 0,1 19,13A7,7 0 0,1 12,20M19.03,7.39L20.45,5.97C20,5.46 19.55,5 19.04,4.56L17.62,6C16.07,4.74 14.12,4 12,4A9,9 0 0,0 3,13A9,9 0 0,0 12,22C17,22 21,17.97 21,13C21,10.88 20.26,8.93 19.03,7.39M11,14H13V8H11M15,1H9V3H15V1Z";var O6="M16,6L18.29,8.29L13.41,13.17L9.41,9.17L2,16.59L3.41,18L9.41,12L13.41,16L19.71,9.71L22,12V6H16Z";var T6="M16,21H8A1,1 0 0,1 7,20V12.07L5.7,13.12C5.31,13.5 4.68,13.5 4.29,13.12L1.46,10.29C1.07,9.9 1.07,9.27 1.46,8.88L7.34,3H9C9,4.1 10.34,5 12,5C13.66,5 15,4.1 15,3H16.66L22.54,8.88C22.93,9.27 22.93,9.9 22.54,10.29L19.71,13.12C19.32,13.5 18.69,13.5 18.3,13.12L17,12.07V20A1,1 0 0,1 16,21M20.42,9.58L16.11,5.28C15.8,5.63 15.43,5.94 15,6.2C14.16,6.7 13.13,7 12,7C10.3,7 8.79,6.32 7.89,5.28L3.58,9.58L5,11L8,9H9V19H15V9H16L19,11L20.42,9.58Z";var R6="M3,17V19H9V17H3M3,5V7H13V5H3M13,21V19H21V17H13V15H11V21H13M7,9V11H3V13H7V15H9V9H7M21,13V11H11V13H21M15,9H17V7H21V5H17V3H15V9Z";var P6="M18,7V4A2,2 0 0,0 16,2H8A2,2 0 0,0 6,4V7H5V13L8,19V22H16V19L19,13V7H18M8,4H16V7H14V5H13V7H11V5H10V7H8V4Z";var i5="M14,3.23V5.29C16.89,6.15 19,8.83 19,12C19,15.17 16.89,17.84 14,18.7V20.77C18,19.86 21,16.28 21,12C21,7.72 18,4.14 14,3.23M16.5,12C16.5,10.23 15.5,8.71 14,7.97V16C15.5,15.29 16.5,13.76 16.5,12M3,9V15H7L12,20V4L7,9H3Z";var F6="M3,9H7L12,4V20L7,15H3V9M14,11H22V13H14V11Z";var b5="M12,4L9.91,6.09L12,8.18M4.27,3L3,4.27L7.73,9H3V15H7L12,20V13.27L16.25,17.53C15.58,18.04 14.83,18.46 14,18.7V20.77C15.38,20.45 16.63,19.82 17.68,18.96L19.73,21L21,19.73L12,10.73M19,12C19,12.94 18.8,13.82 18.46,14.64L19.97,16.15C20.62,14.91 21,13.5 21,12C21,7.72 18,4.14 14,3.23V5.29C16.89,6.15 19,8.83 19,12M16.5,12C16.5,10.23 15.5,8.71 14,7.97V10.18L16.45,12.63C16.5,12.43 16.5,12.21 16.5,12Z",B6="M3,9H7L12,4V20L7,15H3V9M14,11H17V8H19V11H22V13H19V16H17V13H14V11Z";var r0="M12,20A6,6 0 0,1 6,14C6,10 12,3.25 12,3.25C12,3.25 18,10 18,14A6,6 0 0,1 12,20Z",q0="M10 3.25C10 3.25 16 10 16 14C16 17.31 13.31 20 10 20S4 17.31 4 14C4 10 10 3.25 10 3.25M20 7V13H18V7H20M18 17H20V15H18V17Z";var b4="M21.75 16.25L17 21L14.25 18L15.41 16.84L17 18.43L20.59 14.84L21.75 16.25M17.62 12C16.31 8.1 12 3.25 12 3.25S6 10 6 14C6 17.31 8.69 20 12 20H12.34C12.12 19.36 12 18.7 12 18C12 14.82 14.5 12.22 17.62 12Z";var Y3="M20.84 22.73L16.29 18.18C15.2 19.3 13.69 20 12 20C8.69 20 6 17.31 6 14C6 12.67 6.67 11.03 7.55 9.44L1.11 3L2.39 1.73L22.11 21.46L20.84 22.73M18 14C18 10 12 3.25 12 3.25S10.84 4.55 9.55 6.35L17.95 14.75C18 14.5 18 14.25 18 14Z";var H0="M12,3.25C12,3.25 6,10 6,14C6,17.32 8.69,20 12,20A6,6 0 0,0 18,14C18,10 12,3.25 12,3.25M14.47,9.97L15.53,11.03L9.53,17.03L8.47,15.97M9.75,10A1.25,1.25 0 0,1 11,11.25A1.25,1.25 0 0,1 9.75,12.5A1.25,1.25 0 0,1 8.5,11.25A1.25,1.25 0 0,1 9.75,10M14.25,14.5A1.25,1.25 0 0,1 15.5,15.75A1.25,1.25 0 0,1 14.25,17A1.25,1.25 0 0,1 13,15.75A1.25,1.25 0 0,1 14.25,14.5Z";var D6="M19,14.5C19,14.5 21,16.67 21,18A2,2 0 0,1 19,20A2,2 0 0,1 17,18C17,16.67 19,14.5 19,14.5M5,18V9A2,2 0 0,1 3,7A2,2 0 0,1 5,5V4A2,2 0 0,1 7,2H9A2,2 0 0,1 11,4V5H19A2,2 0 0,1 21,7V9L21,11A1,1 0 0,1 22,12A1,1 0 0,1 21,13H17A1,1 0 0,1 16,12A1,1 0 0,1 17,11V9H11V18H12A2,2 0 0,1 14,20V22H2V20A2,2 0 0,1 4,18H5Z";var X3="M17.75,4.09L15.22,6.03L16.13,9.09L13.5,7.28L10.87,9.09L11.78,6.03L9.25,4.09L12.44,4L13.5,1L14.56,4L17.75,4.09M21.25,11L19.61,12.25L20.2,14.23L18.5,13.06L16.8,14.23L17.39,12.25L15.75,11L17.81,10.95L18.5,9L19.19,10.95L21.25,11M18.97,15.95C19.8,15.87 20.69,17.05 20.16,17.8C19.84,18.25 19.5,18.67 19.08,19.07C15.17,23 8.84,23 4.94,19.07C1.03,15.17 1.03,8.83 4.94,4.93C5.34,4.53 5.76,4.17 6.21,3.85C6.96,3.32 8.14,4.21 8.06,5.04C7.79,7.9 8.75,10.87 10.95,13.06C13.14,15.26 16.1,16.22 18.97,15.95M17.33,17.97C14.5,17.81 11.7,16.64 9.53,14.5C7.36,12.31 6.2,9.5 6.04,6.68C3.23,9.82 3.34,14.64 6.35,17.66C9.37,20.67 14.19,20.78 17.33,17.97Z";var V0="M4,10A1,1 0 0,1 3,9A1,1 0 0,1 4,8H12A2,2 0 0,0 14,6A2,2 0 0,0 12,4C11.45,4 10.95,4.22 10.59,4.59C10.2,5 9.56,5 9.17,4.59C8.78,4.2 8.78,3.56 9.17,3.17C9.9,2.45 10.9,2 12,2A4,4 0 0,1 16,6A4,4 0 0,1 12,10H4M19,12A1,1 0 0,0 20,11A1,1 0 0,0 19,10C18.72,10 18.47,10.11 18.29,10.29C17.9,10.68 17.27,10.68 16.88,10.29C16.5,9.9 16.5,9.27 16.88,8.88C17.42,8.34 18.17,8 19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14H5A1,1 0 0,1 4,13A1,1 0 0,1 5,12H19M18,18H4A1,1 0 0,1 3,17A1,1 0 0,1 4,16H18A3,3 0 0,1 21,19A3,3 0 0,1 18,22C17.17,22 16.42,21.66 15.88,21.12C15.5,20.73 15.5,20.1 15.88,19.71C16.27,19.32 16.9,19.32 17.29,19.71C17.47,19.89 17.72,20 18,20A1,1 0 0,0 19,19A1,1 0 0,0 18,18Z";var $t="M12 5C10.89 5 10 5.89 10 7S10.89 9 12 9 14 8.11 14 7 13.11 5 12 5M22 1V6H20V4H4V6H2V1H4V3H20V1H22M15 11.26V23H13V18H11V23H9V11.26C6.93 10.17 5.5 8 5.5 5.5L5.5 5H7.5L7.5 5.5C7.5 8 9.5 10 12 10S16.5 8 16.5 5.5L16.5 5H18.5L18.5 5.5C18.5 8 17.07 10.17 15 11.26Z";var K0="M2.28,3L1,4.27L2.47,5.74C2.04,6 1.61,6.29 1.2,6.6L3,9C3.53,8.6 4.08,8.25 4.66,7.93L6.89,10.16C6.15,10.5 5.44,10.91 4.8,11.4L6.6,13.8C7.38,13.22 8.26,12.77 9.2,12.47L11.75,15C10.5,15.07 9.34,15.5 8.4,16.2L12,21L14.46,17.73L17.74,21L19,19.72M12,3C9.85,3 7.8,3.38 5.9,4.07L8.29,6.47C9.5,6.16 10.72,6 12,6C15.38,6 18.5,7.11 21,9L22.8,6.6C19.79,4.34 16.06,3 12,3M12,9C11.62,9 11.25,9 10.88,9.05L14.07,12.25C15.29,12.53 16.43,13.07 17.4,13.8L19.2,11.4C17.2,9.89 14.7,9 12,9Z";var Ot="M12,3C7.79,3 3.7,4.41 0.38,7C4.41,12.06 7.89,16.37 12,21.5C16.08,16.42 20.24,11.24 23.65,7C20.32,4.41 16.22,3 12,3M12,5C15.07,5 18.09,5.86 20.71,7.45L15.61,13.81C14.5,13.28 13.25,13 12,13C10.75,13 9.5,13.28 8.39,13.8L3.27,7.44C5.91,5.85 8.93,5 12,5Z";var Tt="M12,3C7.79,3 3.7,4.41 0.38,7C4.41,12.06 7.89,16.37 12,21.5C16.08,16.42 20.24,11.24 23.65,7C20.32,4.41 16.22,3 12,3M12,5C15.07,5 18.09,5.86 20.71,7.45L17.5,11.43C16.26,10.74 14.37,10 12,10C9.62,10 7.74,10.75 6.5,11.43L3.27,7.44C5.91,5.85 8.93,5 12,5Z";var Rt="M12,3C7.79,3 3.7,4.41 0.38,7C4.41,12.06 7.89,16.37 12,21.5C16.08,16.42 20.24,11.24 23.65,7C20.32,4.41 16.22,3 12,3M12,5C15.07,5 18.09,5.86 20.71,7.45L18.77,9.88C17.26,9 14.88,8 12,8C9,8 6.68,9 5.21,9.84L3.27,7.44C5.91,5.85 8.93,5 12,5Z";var Pt="M12,3C7.79,3 3.7,4.41 0.38,7C4.41,12.06 7.89,16.37 12,21.5C16.08,16.42 20.24,11.24 23.65,7C20.32,4.41 16.22,3 12,3Z";var j0=class{constructor(){this.states={};this.entities={};this.devices={};this.darkMode=!1;this.fixtures=[];this.owners=new Map;this.listeners=new Set;this.t0=Date.now();this.emitQueued=!1;this.frozen=!1}add(r){this.fixtures.push(r),this.devices={...this.devices,[r.device.id]:r.device};for(let V of r.extraDevices??[])this.devices[V.id]=V;let e={...this.entities},t={...this.states},C=new Date().toISOString();for(let V of r.entities)e[V.entity_id]={entity_id:V.entity_id,device_id:r.device.id,platform:r.platform,has_entity_name:!0,...V.reg},t[V.entity_id]={entity_id:V.entity_id,state:V.state,attributes:V.attributes??{},last_changed:C,last_updated:C},this.owners.set(V.entity_id,r);return this.entities=e,this.states=t,this.snap=void 0,this}ctx(){return{get:r=>this.states[r],set:(r,e,t)=>this.set(r,e,t),time:(Date.now()-this.t0)/1e3}}set(r,e,t){let C=this.states[r];if(!C)return;let V=e??C.state,i=t?{...C.attributes,...t}:C.attributes;if(V===C.state&&i===C.attributes)return;let o=new Date().toISOString();this.states={...this.states,[r]:{...C,state:V,attributes:i,last_updated:o,last_changed:V!==C.state?o:C.last_changed}},this.snap=void 0,this.queueEmit()}backdate(r,e){let t=this.states[r];if(!t)return;let C=new Date(Date.now()-e).toISOString();this.states={...this.states,[r]:{...t,last_changed:C,last_updated:C}},this.snap=void 0,this.queueEmit()}queueEmit(){this.emitQueued||(this.emitQueued=!0,queueMicrotask(()=>{this.emitQueued=!1;let r=this.snapshot();for(let e of this.listeners)e(r)}))}setDarkMode(r){this.darkMode=r,this.snap=void 0,this.queueEmit()}snapshot(){return this.snap?this.snap:(this.snap={states:this.states,entities:this.entities,devices:this.devices,config:{unit_system:{temperature:"\xB0F",length:"mi",volume:"gal",mass:"lb"},currency:"USD",time_zone:Intl.DateTimeFormat().resolvedOptions().timeZone,version:"demo"},locale:{language:navigator.language||"en-US"},language:"en",themes:{darkMode:this.darkMode},callService:(r,e,t={},C)=>this.callService(r,e,t,C),callWS:r=>this.callWS(r)},this.snap)}async callService(r,e,t={},C){let V=[].concat(t.entity_id??C?.entity_id??[]),i=new Set;for(let o of V){let a=this.owners.get(o);!a||i.has(a)||(i.add(a),await new Promise(L=>setTimeout(L,120)),a.service?.(this.ctx(),r,e,{...t,entity_id:o}))}}async callWS(r){for(let e of this.fixtures){let t=e.ws?.(this.ctx(),r);if(t!==void 0)return t}return{}}step(r=1){let e=this.ctx();for(let t of this.fixtures)t.tick?.(e,r)}subscribe(r){if(this.listeners.add(r),!this.timer){let e=Date.now();this.timer=setInterval(()=>{let t=Date.now(),C=(t-e)/1e3;e=t,this.frozen||this.step(C)},1e3)}return r(this.snapshot()),()=>{this.listeners.delete(r),!this.listeners.size&&this.timer&&(clearInterval(this.timer),this.timer=void 0)}}};function X(H,r,e,t,C={}){return{id:H,name:t,name_by_user:null,manufacturer:r,model:e,model_id:null,sw_version:null,hw_version:null,serial_number:null,area_id:null,via_device_id:null,...C}}function l2(H,r,e,t){let C=r-H,V=e*t;return Math.abs(C)<=V?r:H+Math.sign(C)*V}var l1=a6,_1=q3,o5=q0,Pi=0,C1=class extends r2{constructor(){super();this.uid=`aa${(++Pi).toString(36)}`;this.roles={};this._seen=new Map;this._pending=new Map;this._pendingTimers=new Map;this._forced=!1;this._visible=!1,this._nonce=0}renderOverlay(){return y}renderControls(){return y}stats(){return[]}alerts(){return[]}statusText(){let e=this.ent(this.primaryRole);return e?this.h?.formatEntityState?.(e)??e.state:"Not found"}isOn(){let e=this.ent(this.primaryRole);return!!e&&!["off","unavailable","unknown","standby"].includes(e.state)}hasPower(){return!0}powerIcon(e){return j3}powerLabel(e){return e?"Turn off":"Turn on"}togglePower(){let e=this.roles[this.primaryRole];if(!e)return;let t=e.split(".")[0],C=this.isOn();this.setPending("power",!C),this.call(t,C?"turn_off":"turn_on",{entity_id:e})}wantsAnimation(){return!1}onFrame(e,t){}syncEffects(e){}demoFixture(){}extraWatched(){return[]}extraCandidates(e){return[]}isFound(){let e=this.roles[this.primaryRole];return!!e&&!!this.h?.states[e]}defaultDevice(e){}afterResolve(e){}handleStageTap(){return!1}setConfig(e){if(!e)throw new Error("Invalid configuration");if(e.entities&&typeof e.entities!="object")throw new Error("`entities` must be a mapping of role: entity_id");this._config=e,this._rolesFor=void 0,this.setupDemo()}getCardSize(){return 8}getGridOptions(){return{columns:12,rows:"auto",min_columns:6}}get h(){return this._config?.demo?this._demoSnap:this.hass}get dark(){return!!this.h?.themes?.darkMode}get animationsEnabled(){return this._config?.animations!==!1&&!st()}ent(e){let t=this.roles[e];return t?this.h?.states[t]:void 0}has(e){return n1(this.ent(e))}st(e){return this.ent(e)?.state}num(e,t){let C=this.ent(e);if(!n1(C))return;let V=t?C.attributes[t]:C.state,i=typeof V=="number"?V:parseFloat(V);return Number.isFinite(i)?i:void 0}attr(e,t){return this.ent(e)?.attributes[t]}isTrue(e){let t=this.st(e);return t==="on"||t==="true"||t==="open"||t==="problem"}eid(e){return this.roles[e]}fmt(e,t=0){if(e===void 0||Number.isNaN(e))return"\u2014";let C=this.h?.locale?.language||void 0;try{return new Intl.NumberFormat(C,{maximumFractionDigits:t,minimumFractionDigits:t}).format(e)}catch{return e.toFixed(t)}}setPending(e,t,C=1e4){this._pending.set(e,{value:t,until:Date.now()+C}),clearTimeout(this._pendingTimers.get(e)),this._pendingTimers.set(e,setTimeout(()=>{this._pendingTimers.delete(e),this.requestUpdate()},C+50)),this.requestUpdate()}pending(e,t){let C=this._pending.get(e);return C?Date.now()>C.until||C.value===t?(this._pending.delete(e),t):C.value:t}clearPending(e){this._pending.delete(e)}async call(e,t,C){let V=this.h;if(V)try{await V.callService(e,t,C)}catch(i){this._pending.clear(),this.requestUpdate();let o=`${e}.${t} failed: ${i?.message??i}`;this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:o},bubbles:!0,composed:!0})),console.warn("[animated-appliances]",o)}}moreInfo(e){!e||this._config?.demo||this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}setupDemo(){let e=!!this._config?.demo;if(e&&!this._demo){let t=this.demoFixture();t&&(this._demo=new j0().add(t),this._demo.darkMode=!!this.hass?.themes?.darkMode,this.isConnected&&(this._demoUnsub=this._demo.subscribe(C=>this._demoSnap=C)))}else!e&&this._demo&&(this._demoUnsub?.(),this._demoUnsub=void 0,this._demo=void 0,this._demoSnap=void 0)}resolve(){let e=this.h,t=this._config;if(!e||!t)return;let C=Object.keys(e.states).length,V=this._rolesFor;if(V&&V.entities===e.entities&&V.devices===e.devices&&V.config===t&&V.count===C)return;this._rolesFor={entities:e.entities,devices:e.devices,config:t,count:C};let i=this._config?.demo?t.device&&e.devices?.[t.device]?t.device:Object.keys(e.devices??{})[0]:void 0;this.deviceId=i??ot(e,t)??(t.entity?void 0:this.defaultDevice(e));let o=this.deviceId?M2(e,this.deviceId):[];!o.length&&t.entity&&(o=V6(e,t.entity)),o=[...o,...this.extraCandidates(e)];let a={...t.entities??{}};t.entity&&!a[this.primaryRole]&&e.states[t.entity]&&(a[this.primaryRole]=t.entity),this.roles=i6(e,o,this.roleSpecs,a);let L=this.roles[this.primaryRole],n=Object.keys(this.roleSpecs).filter(s=>!this.roles[s]&&this.roleSpecs[s].nearby);if(L&&n.length){let s=new Set(Object.values(this.roles)),M=V6(e,L).filter(p=>!s.has(p.entityId)),l=Object.fromEntries(n.map(p=>[p,this.roleSpecs[p]]));Object.assign(this.roles,i6(e,M,l))}this.afterResolve(e)}watchedIds(){return[...Object.values(this.roles),...this.extraWatched()]}requestUpdate(...e){e[0]===void 0&&(this._forced=!0),super.requestUpdate(...e)}shouldUpdate(e){if(!this._config)return!1;if(this._forced)return this._forced=!1,!0;for(let C of e.keys())if(C!=="hass"&&C!=="_demoSnap")return!0;let t=this.h;if(!t)return!1;if(!this._rolesFor||this._rolesFor.entities!==t.entities||this._rolesFor.devices!==t.devices||Object.keys(t.states).length!==this._rolesFor.count||!!t.themes?.darkMode!==this._seenDark)return!0;for(let C of this.watchedIds())if(t.states[C]!==this._seen.get(C))return!0;return!1}willUpdate(e){if(super.willUpdate(e),e.has("hass")&&this._demo&&this.hass){let C=!!this.hass.themes?.darkMode;C!==this._demo.darkMode&&this._demo.setDarkMode(C)}this.resolve();let t=this.h;if(this._seen.clear(),t)for(let C of this.watchedIds())this._seen.set(C,t.states[C]);this._seenDark=!!t?.themes?.darkMode}connectedCallback(){super.connectedCallback(),this._demo&&!this._demoUnsub&&(this._demoUnsub=this._demo.subscribe(e=>this._demoSnap=e)),this._watcher=new d4(this,e=>{this._visible=e,this.ensureLoop()}),this._watcher.start()}disconnectedCallback(){super.disconnectedCallback(),this._watcher?.stop(),this._watcher=void 0,this._unsubFrame?.(),this._unsubFrame=void 0,this._ro?.disconnect(),this._ro=void 0,this._demoUnsub?.(),this._demoUnsub=void 0}updated(e){super.updated(e);let t=this.renderRoot.querySelector("canvas.fx")??void 0;t!==this._canvas&&(this._canvas=t,this._ro?.disconnect(),t?(this.field=new m4(t,this.viewBox[0],this.viewBox[1]),this._ro=new ResizeObserver(()=>{this.field?.resize(),this.field?.draw()}),this._ro.observe(t)):this.field=void 0),this.field&&(this.syncEffects(this.field),this.animationsEnabled||(this.field.clear(),this.field.prewarm(3),this.field.draw())),this.ensureLoop()}ensureLoop(){let e=this._visible&&this.animationsEnabled&&(this.wantsAnimation()||(this.field?.active??!1));e&&!this._unsubFrame?this._unsubFrame=nt((t,C)=>this.frame(t,C)):!e&&this._unsubFrame&&(this._unsubFrame(),this._unsubFrame=void 0)}frame(e,t){this.onFrame(e,t),this.field&&(this.field.update(e),this.field.draw()),!this.wantsAnimation()&&!(this.field?.active??!1)&&(this._unsubFrame?.(),this._unsubFrame=void 0)}onStageTap(){if(this.handleStageTap())return;let e=this._config?.stage_tap??"more-info";e==="toggle"&&this.hasPower()?this.togglePower():e==="more-info"&&this.moreInfo(this.roles[this.primaryRole])}cardTitle(){let e=this.h;if(this._config?.name)return this._config.name;let t=e&&this.deviceId?at(e,this.deviceId):void 0;return t||this.ent(this.primaryRole)?.attributes.friendly_name||this.defaultName}renderHeader(){if(this._config?.show_header===!1)return y;let e=this.pending("power",this.isOn()),t=this.has(this.primaryRole),C=this.alerts(),V=t?C.some(i=>i.tone!=="info")?"warn":e?"on":"":"";return x`<div class="header">
      <div class="titles">
        <div class="title">${this.cardTitle()}</div>
        <div class="subtitle"><span class="dot ${V}"></span><span>${this.statusText()}</span></div>
      </div>
      ${this.hasPower()&&t?x`<button
            class="power ${e?"on":""}"
            title=${this.powerLabel(e)}
            aria-label=${this.powerLabel(e)}
            aria-pressed=${e?"true":"false"}
            @click=${()=>this.togglePower()}
          >
            ${F(this.powerIcon(e))}
          </button>`:y}
    </div>`}renderStats(){if(this._config?.show_stats===!1)return y;let e=this.stats();if(!e.length)return y;let t=e.length,C=t<=4?t:3,V=t===4?2:Math.min(t,3),i=t<=3?t:t===4?2:3;return x`<div class="stats" style="--cols-stacked:${C};--cols-narrow:${V};--cols-split:${i}">
      ${e.map(o=>{let a=x`<div class="label">${o.icon?F(o.icon):y}<span>${o.label}</span></div>
          <div class="value">${o.value}${o.unit?x`<span class="unit">${o.unit}</span>`:y}</div>
          ${o.sub?x`<div class="sub">${o.sub}</div>`:y}`;return o.entity&&!this._config?.demo?x`<button class="stat ${o.tone??""}" @click=${()=>this.moreInfo(o.entity)}>${a}</button>`:x`<div class="stat ${o.tone??""}">${a}</div>`})}
    </div>`}renderAlerts(){let e=this.alerts();return e.length?x`<div class="alerts" role="status">
      ${e.map(t=>x`<div class="alert ${t.tone??"warn"}">${F(t.icon??l1)}<span>${t.text}</span></div>`)}
    </div>`:y}renderMissing(){return x`<div class="unavailable">
      <b>${this.defaultName}</b> not found.<br />
      Pick the device in the card editor, or set <code>entity:</code> / <code>entities:</code> in YAML.
      Add <code>demo: true</code> to preview the card with simulated data.
    </div>`}render(){if(!this._config)return y;let t=!!this.h&&this.isFound(),[C,V]=this.viewBox,i=(this._config.layout??"auto")==="auto",o=this._config.show_controls!==!1;return x`<ha-card>
      <div class="shell ${i?"split":""}">
        ${this.renderHeader()}
        <div class="stage-wrap">
          <div
            class="stage ${this._visible?"":"paused"} ${this.animationsEnabled?"":"still"}"
            style="aspect-ratio:${C} / ${V}"
            role="button"
            tabindex="0"
            aria-label=${`${this.cardTitle()} details`}
            @click=${()=>this.onStageTap()}
            @keydown=${a=>(a.key==="Enter"||a.key===" ")&&this.onStageTap()}
          >
            ${this.renderStage()}
            <canvas class="fx"></canvas>
            <div class="overlay">${this.renderOverlay()}</div>
          </div>
        </div>
        <div class="side">
          ${t?x`${this.renderAlerts()}${this.renderStats()}${o?x`<div class="controls">${this.renderControls()}</div>`:y}`:this.renderMissing()}
        </div>
      </div>
    </ha-card>`}bump(){this._nonce++}};C1.styles=o1,C1.properties={hass:{attribute:!1},_config:{state:!0},_visible:{state:!0},_demoSnap:{state:!0},_nonce:{state:!0}};var s1=z`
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
`;var Fi={0:"abcdef",1:"bc",2:"abdeg",3:"abcdg",4:"bcfg",5:"acdfg",6:"acdefg",7:"abc",8:"abcdefg",9:"abcdfg","-":"g",_:"d"," ":"",A:"abcefg",b:"cdefg",C:"adef",c:"deg",d:"bcdeg",E:"adefg",F:"aefg",H:"bcefg",h:"cefg",L:"def",n:"ceg",o:"cdeg",P:"abefg",r:"eg",t:"defg",U:"bcdef",u:"cde",y:"bcdfg"};function Bi(H,r,e){let t=e*.22,C=r/2,V=e/2,i=a=>[[t+V*.3,a],[t+e*.75,a-V],[H-t-e*.75,a-V],[H-t-V*.3,a],[H-t-e*.75,a+V],[t+e*.75,a+V]],o=(a,L,n)=>[[a,L+t+V*.3],[a+V,L+t+e*.75],[a+V,n-t-e*.75],[a,n-t-V*.3],[a-V,n-t-e*.75],[a-V,L+t+e*.75]];return{a:i(V),g:i(C),d:i(r-V),f:o(V,V,C),b:o(H-V,V,C),e:o(V,C,r-V),c:o(H-V,C,r-V)}}var Ft=new Map;function Di(H,r,e,t){let C=`${H}|${r}|${e}|${t}`,V=Ft.get(C);if(V)return V;let i=Bi(H,r,e);V={};for(let[o,a]of Object.entries(i))V[o]=a.map(([L,n])=>`${(L+(r-n)*t).toFixed(2)},${n.toFixed(2)}`).join(" ");return Ft.set(C,V),V}function a5(H,r,e,t,C,V,i=.28){let o=t*(V.weight??.18),a=Di(t,C,o,V.slant??.08),L=[...H],n=r,s=[];for(let M of L){if(M==="."||M===":"){let p=o*.55;M==="."?s.push(g`<circle cx=${n-t*i*.5} cy=${e+C-p} r=${p} fill=${V.on} />`):(s.push(g`<circle cx=${n-t*i*.5} cy=${e+C*.3} r=${p} fill=${V.on} />`),s.push(g`<circle cx=${n-t*i*.5} cy=${e+C*.7} r=${p} fill=${V.on} />`));continue}let l=Fi[M]??"";s.push(g`<g transform="translate(${n.toFixed(2)} ${e.toFixed(2)})">
      ${"abcdefg".split("").map(p=>{let m=l.includes(p);return g`<polygon points=${a[p]} fill=${m?V.on:V.off} />`})}
    </g>`),n+=t*(1+i)}return V.glow?g`<g filter=${`url(#${V.glow})`}>${s}</g>`:g`<g>${s}</g>`}function Bt(H,r,e=.28){let t=[...H].filter(C=>C!=="."&&C!==":").length;return t?t*r+(t-1)*r*e:0}var Dt={w:1890,h:1420},Z4=[400,400],e7=.27,Nt=200-1055*e7,Wt=382-1245*e7,_4=(H,r)=>({x:Nt+H*e7,y:Wt+r*e7}),w={top:212,bot:892,lt:675,rt:1435,lb:675,rb:1435},j={top:893,bot:1222,lt:675,rt:1435,lb:675,rb:1435},R1={top:170,face:196,bot:214,l:671,r:1439},J={top:290,bot:752,tl:845,tr:990,bl:862,br:964},Gt={back:740,front:884},i0={cx:914,rx:100,ry:5,base:183,rim:166,crown:137,spoutAt:.37,spoutH:8},J3={w:88,ledge:262,floor:410,r:14,floorBand:12},t7=_4(i0.cx+i0.spoutAt*i0.rx,i0.crown-i0.spoutH+2),w4=-Math.PI/2+.3,y4=_4(w.lt+20,w.top+10),Et=_4(w.rb-20,Gt.back+40),o0={x:y4.x,y:y4.y,w:Et.x-y4.x,h:Et.y-y4.y},Ei=w.top+70;function Ut(H){let r=Gt.back;return r-Math.max(0,Math.min(1,H))*(r-Ei)}function qt(H){return _4(0,Ut(H)).y}var Ii="M7 3c-1.4 1.6-1.4 3.4 0 5s1.4 3.4 0 5-1.4 3.4 0 5 M12 3c-1.4 1.6-1.4 3.4 0 5s1.4 3.4 0 5-1.4 3.4 0 5 M17 3c-1.4 1.6-1.4 3.4 0 5s1.4 3.4 0 5-1.4 3.4 0 5",zi="M14.5 4.2a8 8 0 1 0 5.3 11.6A7 7 0 0 1 14.5 4.2z M18 3.5l.5 1.3 1.3.5-1.3.5-.5 1.3-.5-1.3-1.3-.5 1.3-.5z",Ni="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V17h5.2v-1.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z M9.6 19.2h4.8 M10.4 21.2h3.2";function S4(H,r,e,t){let V="#8f969f";return g`<g transform="translate(${H} ${r})">
    <circle r="21.5" fill="none" stroke=${V} stroke-width="2" />
    <g transform="translate(${-12*1.15} ${-12*1.15}) scale(${1.15})">
      ${t?g`<path d=${e} fill="none" stroke=${V} stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />`:g`<path d=${e} fill=${V} />`}
    </g>
  </g>`}function Wi(H,r){let i=H.displayOn,o="#eef7ff",a="rgba(255,255,255,0.03)",L="#4fa7ff",n="rgba(255,255,255,0.045)",s=H.displayValue===void 0?"--":String(Math.max(0,Math.min(99,Math.round(H.displayValue)))).padStart(2," "),M=H.mistLevel,l=M>=7?3:M>=4?2:1;return g`
    <g class=${H.displayBlink&&i?"blink":""}>
      <rect x=${957} y=${992} width=${193} height=${106} rx="10" fill="#060708" />
      <rect x=${959} y=${994} width=${189} height=${102} rx="8.5" fill=${`url(#${r}-lcdGloss)`} />
      ${a5(i?s:"  ",1003,1010,36,56,{on:o,off:a,weight:.2,slant:.05,glow:i?`${r}-led`:void 0},.32)}
    </g>
    <g font-family=${"Helvetica, Arial, sans-serif"} font-weight="700">
      <g transform=${"translate(969 1006) scale(0.75)"} fill=${i&&H.wifi?L:n}>
        <path d="M12 21l3.6-4.8a6 6 0 0 0-7.2 0L12 21m0-18C7.9 3 4.2 4.4 1.2 6.6l1.8 2.4C5.5 7.2 8.6 6 12 6s6.5 1.2 9 3l1.8-2.4C19.8 4.4 16.1 3 12 3m0 6c-2.7 0-5.2.9-7.2 2.4l1.8 2.4C8.1 12.7 10 12 12 12s3.9.7 5.4 1.8l1.8-2.4C17.2 9.9 14.7 9 12 9z" />
      </g>
      <g transform=${"translate(969 1036) scale(0.75)"} class=${H.waterLow&&i?"blink-fast":""} fill=${i&&H.waterLow?"#ffb347":n}>
        <path d="M12 3.2s-6 6.8-6 10.8a6 6 0 0 0 12 0C18 10 12 3.2 12 3.2zM3 3l18 18-1.4 1.4L1.6 4.4z" />
      </g>
      <g transform=${"translate(1119 1006) scale(0.72)"} fill="none" stroke=${n} stroke-width="2.4">
        <circle cx="12" cy="13" r="8" /><path d="M12 9v4l2.5 2.5M9 2h6" />
      </g>
      <text x=${1117} y=${1058} font-size="17" fill=${i?o:n}>%</text>
      <text x=${970} y=${1090} font-size="10" letter-spacing="0.4" fill=${i&&H.mode==="auto"?L:n}>AUTO</text>
      ${["LOW","MED","HIGH"].map((m,u)=>{let f=1015+u*38,h=i&&H.mode!=="auto"&&u<l;return g`<rect x=${f} y=${1076} width="26" height="3.4" rx="1.2" fill=${h?L:n} />
          <text x=${f} y=${1090} font-size="10" fill=${h?L:n}>${m}</text>`})}
    </g>`}function It(H){let r=w.lt,e=w.lt+J3.w,{ledge:t,floor:C,r:V,floorBand:i}=J3,o=w.top,a="#173563",L=H==="right"?`translate(${w.lt+w.rt} 0) scale(-1 1)`:void 0;return g`<g transform=${L??y}>
    <!-- the finger slot under the lid's edge -->
    <rect x=${r} y=${o} width=${J3.w+4} height=${t-o} fill="#29579f" fill-opacity="0.42" />
    ${[.3,.55,.8].map(n=>g`<path d=${`M${r+J3.w*n} ${o+4} V${t-4}`} stroke=${a} stroke-opacity="0.22" stroke-width="3" />`)}
    <!-- the pocket -->
    <path d=${`M${r} ${t} H${e} V${C-V} Q${e} ${C} ${e-V} ${C} H${r} Z`} fill="#3a6db7" fill-opacity="0.42" />
    <!-- its floor, seen from just above -->
    <path d=${`M${r} ${C-i} H${e-3} Q${e-2} ${C-2} ${e-V} ${C} H${r} Z`} fill="#a9c7ec" fill-opacity="0.4" />
    <!-- a far edge of the moulding, faint through two walls -->
    <path d=${`M${e-18} ${t+12} L${r+26} ${C-i-6}`} stroke="#1d4486" stroke-opacity="0.22" stroke-width="3" />
    <!-- ledge, inner wall and floor edges -->
    <path d=${`M${r} ${t} H${e}`} stroke="#1d4486" stroke-opacity="0.55" stroke-width="3" />
    <path d=${`M${e} ${o} V${C-V} Q${e} ${C} ${e-V} ${C} H${r}`} fill="none" stroke=${a} stroke-opacity="0.75" stroke-width="5" />
    <!-- light caught just inside the inner wall -->
    <path d=${`M${e-8} ${t+8} V${C-V-6}`} stroke="#e6f0fb" stroke-opacity="0.45" stroke-width="3" />
  </g>`}function Gi(){let{cx:H,rx:r,rim:e,crown:t,spoutAt:C,spoutH:V}=i0,i=[],o=60;for(let a=0;a<=o;a++){let L=-1+2*a/o,n=e-(e-t)*Math.pow(Math.max(0,1-Math.pow(Math.abs(L),2.6)),1/1.8),s=Math.min(1,Math.max(0,(.33-Math.abs(L-C))/.14));n-=V*s*s*(3-2*s),i.push(`${(H+L*(r+1.5)).toFixed(1)} ${n.toFixed(1)}`)}return`M${i.join(" L")}`}function Ui(H){let r=m=>`url(#${H}-${m})`,{cx:e,rx:t,ry:C,base:V,rim:i,crown:o,spoutAt:a,spoutH:L}=i0,n=e-t,s=e+t,M=e+a*t,l=o-L,p=Gi();return g`
    <!-- soft shadow on the lid around the cap -->
    <ellipse cx=${e} cy=${V+1} rx=${t+10} ry=${C+4} fill="#000" opacity="0.14" filter=${r("soft")} />
    <!-- skirt -->
    <path d=${`M${n} ${i} V${V} A${t} ${C} 0 0 0 ${s} ${V} V${i} A${t} ${C} 0 0 1 ${n} ${i} Z`} fill=${r("nozSkirt")} />
    <path d=${`M${n+1} ${V} A${t} ${C} 0 0 0 ${s-1} ${V}`} fill="none" stroke="#7f8995" stroke-opacity="0.6" stroke-width="2" />
    <!-- shadow the dome's lip throws on the top of the skirt -->
    <path d=${`M${n} ${i+1} A${t} ${C} 0 0 0 ${s} ${i+1} V${i+6} A${t} ${C} 0 0 1 ${n} ${i+6} Z`} fill="#000" opacity="0.07" />
    <!-- dome and spout -->
    <path d=${`${p} L${s} ${i} A${t} ${C} 0 0 1 ${n} ${i} Z`} fill=${r("nozzle")} />
    <path d=${p} fill="none" stroke="#aab3bd" stroke-opacity="0.7" stroke-width="1.5" />
    <ellipse cx=${e-.32*t} cy=${o+8} rx=${.4*t} ry="5.5" fill="#fff" opacity="0.8" />
    <!-- groove between dome and skirt -->
    <path d=${`M${n} ${i} A${t} ${C} 0 0 0 ${s} ${i}`} fill="none" stroke="#97a1ac" stroke-width="2" />
    <path d=${`M${n+3} ${i+2.4} A${t-3} ${C} 0 0 0 ${s-3} ${i+2.4}`} fill="none" stroke="#fff" stroke-opacity="0.9" stroke-width="1.4" />
    <!-- the curved mist slot on top of the spout, just showing over its front lip -->
    <path d=${`M${M-17} ${l+2.6} Q${M} ${l-.2} ${M+17} ${l+1.8} Q${M} ${l+3.6} ${M-17} ${l+2.6} Z`} fill="#3a424c" />
    <path d=${`M${M-21} ${l+4.4} Q${M} ${l+1.6} ${M+21} ${l+3.6}`} fill="none" stroke="#fff" stroke-width="1.5" />`}function Kt(H,r){let e=l=>`${r}-${l}`,t=l=>`url(#${e(l)})`,C=H.tankLifted?-95:0,V=Ut(H.waterLevel),i=H.nightLight,o="#ffe2b0",a=H.misting,L=`M${w.lt} ${w.top} L${w.rt} ${w.top} L${w.rb} ${w.bot} L${w.lb} ${w.bot} Z`,n=`M${j.lt} ${j.top+6} Q${j.lt} ${j.top} ${j.lt+8} ${j.top} H${j.rt-8} Q${j.rt} ${j.top} ${j.rt} ${j.top+6}
    L${j.rb} ${j.bot-30} Q${j.rb-2} ${j.bot} ${j.rb-32} ${j.bot} H${j.lb+32} Q${j.lb+2} ${j.bot} ${j.lb} ${j.bot-30} Z`,s=`M${J.tl} ${J.top} L${J.tr} ${J.top} L${J.br} ${J.bot} L${J.bl} ${J.bot} Z`,M=g`
    <!-- contact shadow -->
    <ellipse cx="1055" cy=${j.bot+22} rx="430" ry="26" fill=${t("shadow")} />

    <!-- BASE -->
    <path d=${n} fill=${t("baseH")} />
    <path d=${n} fill=${t("baseV")} />
    <path d=${`M${j.lb+30} ${j.bot-1} H${j.rb-30}`} stroke="#5a6068" stroke-opacity="0.45" stroke-width="5" stroke-linecap="round" />
    <path d=${`M${j.lb+40} ${j.bot+9} H${j.rb-40}`} stroke="#1a1d21" stroke-opacity=${H.dark?.7:.5} stroke-width="16" stroke-linecap="round" />
    <rect x=${j.lt+4} y=${j.top} width=${j.rt-j.lt-8} height="5" fill="#ffffff" />
    <rect x=${j.lt+2} y=${j.top+6} width=${j.rt-j.lt-4} height="3" fill="#000" opacity="0.1" />
    <!-- night light shining up out of the base -->
    <rect x=${j.lt+60} y=${j.top-6} width=${j.rt-j.lt-120} height="8" rx="4" fill=${o}
      opacity=${i*.9} style="transition: opacity .6s" />
    ${S4(898,1012,zi,!1)} ${S4(898,1078,Ni,!0)}
    ${S4(1209,1011,Ii,!0)} ${S4(1209,1077,j3,!1)}
    ${Wi(H,r)}

    <!-- TANK, LID and NOZZLE (lift off together) -->
    <g transform="translate(0 ${C})" style="transition: transform .6s cubic-bezier(.3,.7,.2,1)">
      ${H.tankLifted?g`<rect x=${w.lb+20} y=${w.bot} width=${w.rb-w.lb-40} height=${-C} fill="#000" opacity="0.16" filter=${t("soft")} />`:null}
      <g clip-path=${t("tankClip")}>
        <!-- see-through blue plastic (back wall), deeper under the lid -->
        ${H.dark?g`<rect x=${w.lt} y=${w.top} width=${w.rt-w.lt} height=${w.bot-w.top} fill="#9fb4d2" opacity="0.2" />`:null}
        <rect x=${w.lt} y=${w.top} width=${w.rt-w.lt} height=${w.bot-w.top} fill=${t("tankBody")} />
        <rect x=${w.lt} y=${w.top} width=${w.rt-w.lt} height=${w.bot-w.top} fill=${t("tankEdge")} />

        <!-- under the lid: the rim, and the stepped collar the mist tube hangs from (the nozzle sits right above it) -->
        <rect x=${w.lt} y=${w.top} width=${w.rt-w.lt} height="18" fill="#22477f" opacity="0.8" />
        <path d=${`M1022 236 H${w.rt-J3.w}`} stroke="#1d4486" stroke-opacity="0.3" stroke-width="3" />
        <path d="M806 228 H1022 V256 L1012 262 V278 L990 292 H845 L823 278 V262 L806 256 Z" fill=${t("collar")} />
        <path d="M806 230 H1022" stroke="#7da6de" stroke-width="3" />
        <path d="M823 262 H1012" stroke="#1d4486" stroke-opacity="0.6" stroke-width="3" />
        <!-- lift handles, one in each side wall -->
        ${It("left")} ${It("right")}

        <!-- mist tube: a tapered cylinder from the collar down into its socket -->
        <path d=${s} fill=${t("tube")} />
        <g clip-path=${t("tubeClip")} opacity=${a?1:0} style="transition: opacity 1s">
          <rect class="tube-mist" x=${J.tl-10} y="0" width="180" height="200" fill=${t("tubeMist")} />
          <rect class="tube-mist d2" x=${J.tl-10} y="0" width="180" height="200" fill=${t("tubeMist")} />
        </g>
        <path d=${`M${J.tl+30} ${J.top+4} L${J.bl+24} ${J.bot-8}`} stroke="#ffffff" stroke-opacity="0.32" stroke-width="10" stroke-linecap="round" />
        <path d=${`M${J.tl+4} ${J.top+2} L${J.bl+3} ${J.bot}`} stroke="#1d4486" stroke-opacity="0.45" stroke-width="4" />
        <path d=${`M${J.tr-4} ${J.top+2} L${J.br-3} ${J.bot}`} stroke="#1d4486" stroke-opacity="0.55" stroke-width="5" />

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
        <path d=${`M${J.bl-1} 700 V752 Q${(J.bl+J.br)/2} 764 ${J.br+1} 752 V700`} fill="#4a7fc6" opacity="0.38" />

        <!-- night-light lens: a small clear dome -->
        <ellipse cx="1040" cy="880" rx="36" ry="9" fill="#cfe1f5" />
        <path d="M1016 880 A24 26 0 0 1 1064 880 Z" fill=${t("dome")} />
        <ellipse cx="1031" cy="864" rx="7" ry="5" fill="#ffffff" opacity="0.85" />

        <!-- ribbed filter cap in its round recess -->
        <ellipse cx="1210" cy="834" rx="86" ry="22" fill="#a9c6ea" />
        <ellipse cx="1210" cy="834" rx="86" ry="22" fill="none" stroke="#eef5fd" stroke-width="4" />
        <ellipse cx="1210" cy="838" rx="70" ry="15" fill="#86a9d8" opacity="0.7" />
        <path d="M1152 752 Q1152 738 1166 738 H1252 Q1266 738 1266 752 V838 Q1209 852 1152 838 Z" fill=${t("frostCyl")} />
        ${Array.from({length:9},(l,p)=>{let m=1160+p*12.5,u=1-Math.abs((m-1209)/60);return g`<path d=${`M${m} 752 V836`} stroke="#7e9fcc" stroke-opacity=${(.25+.45*(1-u)).toFixed(2)} stroke-width="3.5" />`})}
        <ellipse cx="1209" cy="745" rx="52" ry="8" fill="#eef5fd" opacity="0.85" />

        <!-- water: tints everything below its surface -->
        ${H.waterLevel>0?g`<g>
              <rect x=${w.lt} y=${V} width=${w.rt-w.lt} height=${w.bot-V} fill=${t("water")} />
              <g class=${a?"wave":"wave still"}>
                <path d=${zt(V,w.lt-240,w.rt+240)} fill="none" stroke="#f2f8ff" stroke-opacity="0.85" stroke-width="3" />
                <path d=${zt(V+9,w.lt-240,w.rt+240)} fill="none" stroke="#123a7a" stroke-opacity="0.18" stroke-width="8" />
              </g>
            </g>`:null}

        <!-- front wall of the tank over everything inside -->
        <rect x=${w.lt} y=${w.top} width=${w.rt-w.lt} height=${w.bot-w.top} fill="#3a78cc" opacity="0.1" />
      </g>
      <!-- gloss on the plastic -->
      <path d=${L} fill=${t("sheen")} opacity="0.45" />
      <!-- night light glow through water and plastic -->
      <g clip-path=${t("tankClip")} opacity=${i} style="transition: opacity .8s">
        <rect x=${w.lt} y=${w.top} width=${w.rt-w.lt} height=${w.bot-w.top} fill=${t("nl")} style="mix-blend-mode:screen" />
      </g>
      <path d=${`M${w.lt+5} ${w.top+10} L${w.lb+5} ${w.bot-4}`} stroke="#ffffff" stroke-opacity="0.42" stroke-width="5" />
      <path d=${`M${w.rt-6} ${w.top+10} L${w.rb-6} ${w.bot-4}`} stroke="#ffffff" stroke-opacity="0.28" stroke-width="4" />
      <!-- logo (printed grey on the tank) -->
      <text x="1076" y="374" text-anchor="middle" font-family="'Avenir Next','Montserrat','Helvetica Neue',Arial,sans-serif"
        font-size="74" font-weight="500" fill="#7b8592" fill-opacity="0.9" letter-spacing="-1">lēvoit</text>
      <!-- white lid -->
      <rect x=${R1.l} y=${R1.top} width=${R1.r-R1.l} height=${R1.face-R1.top+2} rx="5" fill=${t("lidTop")} />
      <rect x=${R1.l} y=${R1.face} width=${R1.r-R1.l} height=${R1.bot-R1.face} rx="6" fill=${t("lidFace")} />
      <path d=${`M${R1.l+4} ${R1.face+1} H${R1.r-4}`} stroke="#ffffff" stroke-width="3" />
      <path d=${`M${R1.l+2} ${R1.bot} H${R1.r-2}`} stroke="#25303d" stroke-opacity="0.55" stroke-width="5" />
      <!-- nozzle -->
      ${Ui(r)}
    </g>`;return x`<svg viewBox=${H.trace?`0 0 ${Dt.w} ${Dt.h}`:`0 0 ${Z4[0]} ${Z4[1]}`}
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
        <stop offset="0" stop-color=${o} stop-opacity="0.95" />
        <stop offset="0.45" stop-color=${o} stop-opacity="0.35" />
        <stop offset="1" stop-color=${o} stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${e("room")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color=${o} stop-opacity="0.5" />
        <stop offset="1" stop-color=${o} stop-opacity="0" />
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
        <path d=${`M${w.lt} ${w.top} L${w.rt} ${w.top} L${w.rb} ${w.bot} L${w.lb} ${w.bot} Z`} />
      </clipPath>
      <clipPath id=${e("tubeClip")}><path d=${`M${J.tl} ${J.top} L${J.tr} ${J.top} L${J.br} ${J.bot} L${J.bl} ${J.bot} Z`} /></clipPath>
    </defs>
    ${H.trace?M:g`
        <!-- light the night light throws into the room -->
        <ellipse cx="200" cy="262" rx="210" ry="175" fill=${t("room")} opacity=${i*(H.dark?.7:.35)} style="transition: opacity .8s" />
        <g transform=${`translate(${Nt} ${Wt}) scale(${e7})`}>${M}</g>`}
  </svg>`}function zt(H,r,e){let t=`M${r} ${H}`;for(let C=r;C<e;C+=110)t+=" q27.5 -5 55 0 t55 0";return t}var jt=`
  .wave { animation: aa-wave 3.2s linear infinite; }
  .wave.still { animation-duration: 9s; }
  @keyframes aa-wave { from { transform: translateX(0); } to { transform: translateX(-110px); } }
  .tube-mist { animation: aa-rise 2.4s linear infinite; }
  .tube-mist.d2 { animation-delay: -1.2s; }
  @keyframes aa-rise { from { transform: translateY(760px); } to { transform: translateY(80px); } }
  .blink { animation: aa-blink 1s steps(2, start) infinite; }
  .blink-fast { animation: aa-blink .7s steps(2, start) infinite; }
  @keyframes aa-blink { to { opacity: 0.15; } }
`;function Qt(){let H="demo_levoit_300s",r="bedroom_humidifier";return{platform:"vesync",device:X(H,"VeSync","Classic300S","Bedroom Humidifier",{sw_version:"1.0.07"}),entities:[{entity_id:`humidifier.${r}`,state:"on",attributes:{friendly_name:"Bedroom Humidifier",available_modes:["auto","normal","sleep"],min_humidity:30,max_humidity:80,current_humidity:41,humidity:50,mode:"auto",supported_features:1,device_class:"humidifier"},reg:{translation_key:"vesync"}},{entity_id:`number.${r}_mist_level`,state:"5",attributes:{friendly_name:"Bedroom Humidifier Mist level",min:1,max:9,step:1,mode:"slider"},reg:{translation_key:"mist_level"}},{entity_id:`select.${r}_night_light_level`,state:"off",attributes:{friendly_name:"Bedroom Humidifier Night light level",options:["bright","dim","off"]},reg:{translation_key:"night_light_level",entity_category:"config"}},{entity_id:`switch.${r}_display`,state:"on",attributes:{friendly_name:"Bedroom Humidifier Display"},reg:{translation_key:"display",entity_category:"config"}},{entity_id:`switch.${r}_auto_off`,state:"off",attributes:{friendly_name:"Bedroom Humidifier Auto Off"},reg:{translation_key:"auto_off_config",entity_category:"config"}},{entity_id:`binary_sensor.${r}_low_water`,state:"off",attributes:{friendly_name:"Bedroom Humidifier Low water",device_class:"problem"},reg:{translation_key:"water_lacks"}},{entity_id:`binary_sensor.${r}_water_tank_lifted`,state:"off",attributes:{friendly_name:"Bedroom Humidifier Water tank lifted",device_class:"problem"},reg:{translation_key:"water_tank_lifted"}},{entity_id:`sensor.${r}_humidity`,state:"41",attributes:{friendly_name:"Bedroom Humidifier Humidity",device_class:"humidity",unit_of_measurement:"%",state_class:"measurement"}}],service(e,t,C,V){let i=V.entity_id,o=`humidifier.${r}`;return t==="humidifier"?(C==="turn_on"?e.set(o,"on"):C==="turn_off"?e.set(o,"off"):C==="toggle"?e.set(o,e.get(o)?.state==="on"?"off":"on"):C==="set_mode"?(e.set(o,"on",{mode:V.mode}),V.mode==="sleep"?e.set(`switch.${r}_display`,"off"):e.set(`switch.${r}_display`,"on")):C==="set_humidity"&&e.set(o,void 0,{humidity:Number(V.humidity)}),!0):(t==="number"&&C==="set_value"&&e.set(i,String(V.value)),t==="select"&&C==="select_option"&&e.set(i,String(V.option)),t==="switch"&&e.set(i,C==="turn_on"?"on":C==="turn_off"||e.get(i)?.state==="on"?"off":"on"),!0)},tick(e,t){let C=e.get(`humidifier.${r}`);if(!C)return;let V=Number(C.attributes.current_humidity??41),i=Number(C.attributes.humidity??50),o=C.state==="on"&&e.get(`binary_sensor.${r}_low_water`)?.state!=="on",a=Number(e.get(`number.${r}_mist_level`)?.state??5),L=o?C.attributes.mode==="auto"?i:38+a*3:36,n=l2(V,L,o?.05+a*.012:.02,t);if(Math.round(n*10)!==Math.round(V*10)){let s=Math.round(n);e.set(`humidifier.${r}`,void 0,{current_humidity:Math.round(n*10)/10}),e.set(`sensor.${r}_humidity`,String(s))}}}}function x1(H,r,e){try{if(H?.entities&&H?.devices){let t=K1(H,r,e);if(t.length)return{device:t[0]}}}catch{}return{demo:!0}}var qi={off:0,dim:.5,bright:1},C7=class extends C1{constructor(){super(...arguments);this.primaryRole="humidifier";this.viewBox=Z4;this.defaultName="Levoit Classic 300S";this.roleSpecs={humidifier:{domains:["humidifier"],keys:["vesync"],anyOfDomain:!0},mist_level:{domains:["number"],keys:["mist_level"],patterns:[/mist_level$/,/mist/]},night_light:{domains:["select","light","number"],keys:["night_light_level","night_light"],patterns:[/night_light/]},display:{domains:["switch"],keys:["display"],patterns:[/_display$/]},auto_off:{domains:["switch"],keys:["auto_off_config","automatic_stop"],patterns:[/auto_off|automatic_stop/]},water_lacks:{domains:["binary_sensor"],keys:["water_lacks"],patterns:[/low_water|water_lacks|lack/]},tank_lifted:{domains:["binary_sensor"],keys:["water_tank_lifted"],patterns:[/tank_lifted/]},humidity:{domains:["sensor"],deviceClasses:["humidity"],patterns:[/humidity$/]}}}static getConfigElement(){return document.createElement("levoit-classic-300s-card-editor")}static getStubConfig(e){return x1(e,["vesync"],t=>/classic ?300s|luh-a601s/.test(t.model)||/classic ?300s/.test(t.name))}getGridOptions(){return{columns:12,rows:"auto",min_columns:6}}demoFixture(){return Qt()}uiMode(){let e=this.pending("mode",this.attr("humidifier","mode"));return e==="sleep"?"sleep":e==="auto"||e==="humidity"?"auto":"manual"}haModeFor(e){let t=this.attr("humidifier","available_modes")??["auto","normal","sleep"];return e==="manual"?t.includes("normal")?"normal":t.includes("manual")?"manual":"normal":e}current(){return this.num("humidifier","current_humidity")??this.num("humidity")}target(){return this.pending("target",this.num("humidifier","humidity"))}mistLevel(){let e=this.pending("mist",this.num("mist_level"));return Math.max(1,Math.min(9,Math.round(e??5)))}nightLevel(){let e=this.ent("night_light");if(!e)return 0;let t=e.entity_id.split(".")[0];if(t==="select")return qi[this.pending("night",e.state)]??0;if(t==="light")return e.state==="on"?Number(e.attributes.brightness??255)/255:0;let C=Number(this.pending("night",e.state));return Number.isFinite(C)?C/100:0}waterLow(){return this.isTrue("water_lacks")}tankLifted(){return this.isTrue("tank_lifted")}displayEnabled(){return this.ent("display")?this.pending("display",this.st("display"))==="on":!0}misting(){if(!this.pending("power",this.isOn())||this.waterLow()||this.tankLifted())return!1;if(this.uiMode()==="auto"){let e=this.current(),t=this.target();if(e!==void 0&&t!==void 0&&e>=t+1)return!1}return!0}effectiveLevel(){return this.uiMode()==="sleep"?2:this.mistLevel()}statusText(){let e=this.ent("humidifier");if(!e||e.state==="unavailable")return"Offline";if(!this.pending("power",this.isOn()))return"Off";if(this.tankLifted())return"Water tank removed";if(this.waterLow())return"Out of water";let t=this.uiMode(),C=this.target();return t==="auto"?this.misting()?`Auto \xB7 Humidifying to ${this.fmt(C)}%`:`Auto \xB7 Target ${this.fmt(C)}% reached`:t==="sleep"?"Sleep \xB7 Quiet mist, display off":`Manual \xB7 Mist level ${this.mistLevel()}`}alerts(){let e=[];return this.tankLifted()?e.push({icon:o5,text:"The water tank is off the base. Seat it to resume."}):this.waterLow()&&e.push({icon:o5,text:"Water tank is empty. Refill it to resume misting."}),e}stats(){let e=this.current(),t=this.uiMode(),C=this.pending("power",this.isOn());return[{key:"hum",icon:H0,label:"Humidity",value:this.fmt(e),unit:"%",entity:this.eid("humidity")??this.eid("humidifier")},{key:"mist",icon:V0,label:"Mist",value:C?t==="sleep"?"Quiet":String(this.mistLevel()):"Off",unit:C&&t!=="sleep"?"/9":void 0,sub:t==="auto"&&C?"Auto":void 0,entity:this.eid("mist_level")},{key:"water",icon:r0,label:"Water",value:this.tankLifted()?"Removed":this.waterLow()?"Empty":"OK",tone:this.tankLifted()||this.waterLow()?"warn":"good",entity:this.eid("water_lacks")}]}view(){let e=this.pending("power",this.isOn()),t=this.pending("showTarget",!1),C=this.uiMode();return{on:e,displayOn:e&&this.displayEnabled()&&C!=="sleep",displayValue:t?this.target():this.current(),displayBlink:t,mode:C,mistLevel:this.effectiveLevel(),misting:this.misting(),nightLight:this.nightLevel(),waterLow:this.waterLow(),tankLifted:this.tankLifted(),wifi:this.has("humidifier"),waterLevel:this.waterLow()?.05:.68,dark:this.dark}}renderStage(){return Kt(this.view(),this.uid)}renderOverlay(){let e=this.current(),t=this.target();return e===void 0?y:x`<div class="hero left">
      <div class="big">${this.fmt(e)}<span class="u">%</span></div>
      <div class="cap">Relative humidity</div>
      ${t!==void 0?x`<div class="cap2">Target ${this.fmt(t)}%</div>`:y}
    </div>`}syncEffects(e){let t=this.view(),C=t.mistLevel;if(t.misting){let V=t.dark,i=V?"236,244,252":"128,150,180";e.set("jet",{kind:"puff",x:t7.x,y:t7.y-1,spreadX:3.5,spreadY:1,rate:10+C*3,angle:w4,cone:.12,speed:[40+C*6,58+C*8],life:[.7,1.1],size:[3.5,9+C*.6],alpha:V?.12+C*.008:.16+C*.01,color:i,drag:1.1,turbulence:4,fadeIn:.1});let o=Math.cos(w4),a=14+C*1.5;e.set("mist",{kind:"puff",x:t7.x+o*a,y:t7.y-a,spreadX:6,spreadY:4,rate:4+C*2.2,angle:(w4-Math.PI/2)/2,cone:.35,speed:[14+C*2.5,26+C*3.5],life:[2.4,3.4+C*.15],size:[9,26+C*2.4],alpha:V?.07+C*.007:.09+C*.009,color:i,drag:.45,gravity:[0,3],turbulence:13,fadeIn:.2});let L=qt(t.waterLevel);e.set("bubbles",{kind:"dot",x:250,y:o0.y+o0.h-6,spreadX:10,rate:.6+C*.18,angle:-Math.PI/2,cone:.15,speed:[22,40],life:[2.5,4],size:[1.1,1.7],alpha:.75,color:"235,245,255",turbulence:4,clip:[o0.x,L+2,o0.w,o0.y+o0.h-L-2]})}else e.set("jet",null),e.set("mist",null),e.set("bubbles",null)}renderControls(){let e=this.pending("power",this.isOn()),t=this.uiMode(),C=this.attr("humidifier","available_modes")??["auto","normal","sleep"],V=[{value:"auto",label:"Auto",icon:t0},{value:"sleep",label:"Sleep",icon:X3},{value:"manual",label:"Manual",icon:R6}].filter(l=>l.value==="manual"?C.includes("normal")||C.includes("manual"):C.includes(l.value)),i=this.num("humidifier","min_humidity")??30,o=this.num("humidifier","max_humidity")??80,a=this.target(),L=this.nightLevel(),n=L>=1?"Bright":L>0?"Dim":"Off",s=this.displayEnabled(),M=this.st("auto_off")==="on";return x`
      <aa-segmented
        .options=${V}
        .value=${e?t:""}
        label="Mode"
        @value-changed=${l=>this.setMode(l.detail.value)}
      ></aa-segmented>
      <div class="row">
        <div class="row-head"><span>Target humidity${t==="auto"?"":" \xB7 used in Auto"}</span><span class="val">${this.fmt(a)}%</span></div>
        <aa-slider
          novalue
          label="Target humidity"
          unit="%"
          .min=${i}
          .max=${o}
          .step=${1}
          .value=${a??50}
          .marker=${this.current()}
          @value-changing=${()=>this.setPending("showTarget",!0,4e3)}
          @value-changed=${l=>this.setTarget(l.detail.value)}
        ></aa-slider>
      </div>
      ${this.ent("mist_level")?x`<div class="row">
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
              @value-changed=${l=>this.setMist(l.detail.value)}
            ></aa-slider>
          </div>`:y}
      <div class="chips">
        ${this.ent("night_light")?x`<button class="chip ${L>0?"on":""}" @click=${()=>this.cycleNight()} title="Night light">
              ${F(L>0?K3:h6)} Night light
              <span class="state">${n}</span>
            </button>`:y}
        ${this.ent("display")?x`<button
              class="chip ${s?"on":""}"
              ?disabled=${t==="sleep"&&e}
              title=${t==="sleep"&&e?"The display stays off in Sleep mode":"Display"}
              @click=${()=>this.toggleSwitch("display","display",s)}
            >
              ${F(v6)} Display <span class="state">${s?"On":"Off"}</span>
            </button>`:y}
        ${this.ent("auto_off")?x`<button
              class="chip ${M?"on":""}"
              title="Turn off automatically once the target humidity is reached"
              @click=${()=>this.toggleSwitch("auto_off","autooff",M)}
            >
              ${F(g5)} Auto off <span class="state">${M?"On":"Off"}</span>
            </button>`:y}
      </div>
    `}setMode(e){let t=this.eid("humidifier");if(!t)return;let C=this.haModeFor(e);this.setPending("mode",C),this.setPending("power",!0),this.call("humidifier","set_mode",{entity_id:t,mode:C})}setTarget(e){let t=this.eid("humidifier");t&&(this.setPending("target",e,2e5),this.setPending("showTarget",!0,4e3),this.call("humidifier","set_humidity",{entity_id:t,humidity:e}))}setMist(e){let t=this.eid("mist_level");t&&(this.setPending("mist",e),this.call("number","set_value",{entity_id:t,value:e}))}cycleNight(){let e=this.ent("night_light");if(!e)return;let t=e.entity_id.split(".")[0],C=this.nightLevel();if(t==="select"){let V=e.attributes.options??["bright","dim","off"],i=C===0?"dim":C<1?"bright":"off",o=V.includes(i)?i:V[0];this.setPending("night",o),this.call("select","select_option",{entity_id:e.entity_id,option:o})}else if(t==="light")C===0?this.call("light","turn_on",{entity_id:e.entity_id,brightness_pct:50}):C<1?this.call("light","turn_on",{entity_id:e.entity_id,brightness_pct:100}):this.call("light","turn_off",{entity_id:e.entity_id});else{let V=C===0?50:C<1?100:0;this.setPending("night",String(V)),this.call("number","set_value",{entity_id:e.entity_id,value:V})}}toggleSwitch(e,t,C){let V=this.eid(e);V&&(this.setPending(t,C?"off":"on"),this.call("switch",C?"turn_off":"turn_on",{entity_id:V}))}};C7.styles=[o1,s1,z`${v1(jt)}`,z`:host { --aa-accent: #3d8bfd; }`];var Yt={w:500,h:700},Q0=[400,460],H7=.53,HC=250-247.5*H7,VC=432-666*H7,L0=(H,r)=>({x:HC+H*H7,y:VC+r*H7}),B={l:55,r:440,top:72,bot:640},c1={back:26,corner:62,front:72},Xt=388,r1={x:233,y:456,w:12,h:126},a0=(B.l+B.r)/2,Jt=L0(B.l+50,52),Ki=L0(B.r-50,52),L5={x0:Jt.x,x1:Ki.x,y:Jt.y},k4=L0(r1.x,r1.y),eC=L0(r1.x+r1.w,r1.y+r1.h),F2={x:k4.x,y:k4.y,w:eC.x-k4.x,h:eC.y-k4.y},tC=L0(B.l,B.top),CC=L0(B.r,B.bot),E6={x0:tC.x,x1:CC.x,top:tC.y,bottom:CC.y},$4=(()=>{let H=L0(B.r-6,600);return`M${H.x} ${H.y} C${H.x+22} ${H.y} ${H.x+26} ${H.y+26} ${H.x+40} ${H.y+32} S ${H.x+60} ${H.y+38} ${Q0[0]+10} ${H.y+38}`})(),R2={auto:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm-2.2 12.5L12 8l2.2 7.5M10.4 13.4h3.2",laundry:"M8 4l-4 3 2 3 2-1v11h8V9l2 1 2-3-4-3h-2a2 2 0 0 1-4 0z",plug:"M9 3v5M15 3v5M7 8h10v3a5 5 0 0 1-10 0zM12 16v5",wifi:"M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0M12 19.5v.1",bucket:"M6 6h12l-1.4 13H7.4zM5 6h14M9 3h6",defrost:"M12 3s-5 6-5 10a5 5 0 0 0 10 0c0-4-5-10-5-10zM10 13h4M12 11v4",timer:"M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z",lock:"M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5z",pump:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",fan:"M12 12m-2 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0M12 10C11 5 7 4 6 7s3 4 6 5M14 12c5-1 6 3 3 4s-4-3-5-6M10.3 13.2c-2 4.6 1 7.4 3 5.4s-1-4-3.3-5.4",mode:"M7 17V7l5 6 5-6v10",minus:"M7 12h10",power:"M12 4v8M8 6.5a7 7 0 1 0 8 0",plus:"M7 12h10M12 7v10"};function P2(H,r,e,t,C,V=""){let i=t/24;return g`<g class=${V} transform="translate(${r-t/2} ${e-t/2}) scale(${i})">
    <path d=${H} fill="none" stroke=${C} stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" />
  </g>`}function ji(H,r){let e=H.on,t="#f2f8ff",C="rgba(70,76,86,0.22)",V="#ff4d4f",i=s=>e&&s?t:C,o=H.mode==="low"?1:H.mode==="medium"?2:H.mode==="high"?3:0,a=H.displayValue===void 0?"--":String(Math.max(0,Math.min(99,Math.round(H.displayValue)))).padStart(2," "),L=18,n=e?`url(#${r}-led)`:void 0;return g`
    <rect x="0" y="0" width="380" height="60" rx="4" fill=${`url(#${r}-panel)`} />
    <g filter=${n??""}>
      ${[1,2,3].map((s,M)=>g`<g fill=${i(o===s||H.mode==="dryer"&&s===3)}>
          ${Array.from({length:s},(l,p)=>g`<rect x=${70+M*14+p*3-(s-1)*1.5} y=${L-5} width="1.6" height="10" rx="0.6" />`)}
        </g>`)}
      ${P2(R2.auto,122,L,10,i(H.mode==="auto"))}
      ${P2(R2.laundry,138,L,10,i(H.mode==="dryer"))}
      ${P2(R2.plug,154,L,10,i(!0))}
      <g class=${H.displayBlink&&e?"blink":""}>
        ${a5(e?a:"  ",170,L-10,11,20,{on:t,off:"rgba(70,76,86,0.08)",weight:.2,slant:.06},.3)}
      </g>
      <text x="200" y=${L+9} font-size="6" font-family="Helvetica, Arial, sans-serif" font-weight="700" fill=${i(!0)}>%</text>
      ${P2(R2.wifi,218,L,10,i(H.wifi))}
      ${P2(R2.bucket,234,L,10,e&&H.bucketFull?V:C,H.bucketFull&&e?"blink-slow":"")}
      ${P2(R2.defrost,250,L,10,C)}
      ${P2(R2.timer,266,L,10,C)}
      ${P2(R2.lock,282,L,10,C)}
      ${P2(R2.pump,298,L,10,e&&H.pump?H.pumpFault?V:t:C,H.pumpFault&&e?"blink-slow":"")}
    </g>
    ${[["fan",92],["mode",124],["minus",156],["power",190],["plus",224],["timer",256],["lock",288]].map(([s,M])=>g`<g>
        <circle cx=${M} cy="44" r="8.5" fill="none" stroke="rgba(70,76,86,0.42)" stroke-width="1" />
        ${P2(R2[s],Number(M),44,10,"rgba(70,76,86,0.6)")}
      </g>`)}
  `}var O4=2*c1.front-c1.corner;function r7(H,r=0,e=1,t=12){let C=B.l+14+10*H,V=B.r-14-10*H,i=c1.corner-2-(c1.corner-c1.back-6)*H,o=(c1.front-c1.corner)*(1-H)+1.5*H,a=[];for(let L=0;L<=t;L++){let n=r+(e-r)*L/t;a.push([C+(V-C)*n,i+4*o*n*(1-n)])}return a}var rC=H=>H.map(([r,e],t)=>`${t?"L":"M"}${r.toFixed(1)} ${e.toFixed(2)}`).join(""),Qi=Array.from({length:9},(H,r)=>.05+.71*Math.pow(r/8,1.12)),y5={t0:.18,t1:.52,u0:.17,u1:.83};function iC(H,r){let e=M=>`${r}-${M}`,t=M=>`url(#${e(M)})`,C=Math.max(0,Math.min(1,H.bucketFull?1:H.bucket)),V=r1.y+r1.h*(1-C),i=`M${B.l} ${c1.corner} Q${a0} ${O4} ${B.r} ${c1.corner}
    V${B.bot-24} Q${B.r} ${B.bot} ${B.r-26} ${B.bot} H${B.l+26} Q${B.l} ${B.bot} ${B.l} ${B.bot-24} Z`,o=`M${B.l} ${c1.corner} C${B.l} ${c1.back+16} ${B.l+7} ${c1.back} ${B.l+32} ${c1.back}
    H${B.r-32} C${B.r-7} ${c1.back} ${B.r} ${c1.back+16} ${B.r} ${c1.corner} Q${a0} ${O4} ${B.l} ${c1.corner} Z`,a=r7(y5.t0,y5.u0,y5.u1),L=r7(y5.t1,y5.u0+.01,y5.u1-.01),n=`${rC(a)}L${L.slice().reverse().map(([M,l])=>`${M.toFixed(1)} ${l.toFixed(2)}`).join("L")}Z`,s=g`
    <ellipse cx=${a0} cy=${B.bot+18} rx="250" ry="18" fill=${t("shadow")} />
    <!-- casters -->
    ${[118,377].map(M=>g`<g>
        <rect x=${M-26} y=${B.bot-8} width="52" height="20" rx="5" fill="#26292d" />
        <rect x=${M-18} y=${B.bot+6} width="36" height="17" rx="7" fill="#1b1d20" />
        <rect x=${M-14} y=${B.bot+8} width="14" height="4" rx="2" fill="#4f555d" opacity="0.7" />
      </g>`)}

    <!-- front shell -->
    <path d=${i} fill=${t("bodyH")} />
    <path d=${i} fill=${t("bodyV")} />
    <!-- handle recesses glimpsed at the sides -->
    <path d=${`M${B.l+1.5} 118 v62`} stroke="#9aa1a9" stroke-width="3.5" stroke-linecap="round" opacity="0.65" />
    <path d=${`M${B.r-1.5} 118 v62`} stroke="#8d949c" stroke-width="3.5" stroke-linecap="round" opacity="0.75" />
    <!-- logo -->
    <text x=${a0-8} y="151" text-anchor="middle" font-family="'Avenir Next','Futura','Montserrat','Helvetica Neue',Arial,sans-serif"
      font-size="14.5" font-weight="500" fill="#6b6f75" letter-spacing="0.3">GoveeLife</text>

    <!-- bucket: seam, darker lower edge, level window and caution label -->
    <path d=${`M${B.l+1} ${Xt} H${B.r-1}`} stroke="#000" stroke-opacity="0.2" stroke-width="1.6" />
    <path d=${`M${B.l+2} ${Xt+2} H${B.r-2}`} stroke="#ffffff" stroke-opacity="0.95" stroke-width="1.6" />
    <path d=${`M${B.l+30} ${B.bot-2} H${B.r-30}`} stroke="#000" stroke-opacity="0.12" stroke-width="4" stroke-linecap="round" />
    <g>
      <rect x=${r1.x-2.5} y=${r1.y-2.5} width=${r1.w+5} height=${r1.h+5} rx="8" fill="#e8eaed" />
      <rect x=${r1.x} y=${r1.y} width=${r1.w} height=${r1.h} rx="6" fill=${t("win")} />
      <g clip-path=${t("winClip")}>
        <rect x=${r1.x} y=${V} width=${r1.w} height=${r1.y+r1.h-V} fill=${t("water")} style="transition: y 1.5s ease, height 1.5s ease" />
        <rect x=${r1.x} y=${V} width=${r1.w} height="2" fill="#e6f3ff" opacity="0.9" />
      </g>
      <rect x=${r1.x+2} y=${r1.y+6} width="2.4" height=${r1.h-12} rx="1.2" fill="#fff" opacity="0.35" />
    </g>
    <g opacity="0.8">
      <text x="326" y="459" font-family="Helvetica, Arial, sans-serif" font-size="5.2" font-weight="700" fill="#4b4f55">Caution</text>
      ${[0,1,2,3].map(M=>g`<rect x="326" y=${463+M*4} width=${M===3?34:58} height="1.6" fill="#8b9096" />`)}
    </g>

    <!-- top, seen from just above: louvered outlet nearest, vent opening under it, touch panel at the back -->
    <path d=${o} fill=${t("top")} />
    <g clip-path=${t("topClip")}>
      <path d=${n} fill="#7d858f" opacity="0.2" />
      ${[.3,.44,.56,.7].map(M=>{let l=r7(y5.t0,M,M,1)[0],p=r7(y5.t1,M,M,1)[0];return g`<path d=${`M${l[0].toFixed(1)} ${l[1].toFixed(2)}L${p[0].toFixed(1)} ${p[1].toFixed(2)}`} stroke="#fbfcfd" stroke-width="1.1" opacity="0.9" />`})}
      ${Qi.map(M=>g`<path d=${rC(r7(M))} fill="none" stroke="#aeb5be" stroke-opacity=${(.75-.3*M).toFixed(2)} stroke-width="1.1" />`)}
      <!-- touch panel along the back edge, foreshortened -->
      <g transform=${`translate(${a0-190*.56} ${c1.back+4}) scale(0.56 ${9/60})`}>${ji(H,r)}</g>
    </g>
    <path d=${o} fill="none" stroke="#ffffff" stroke-width="1.2" />
    <!-- crease where the top rolls over into the front -->
    <path d=${`M${B.l+2} ${c1.corner} Q${a0} ${O4} ${B.r-2} ${c1.corner}`} fill="none" stroke="#a9b2bf" stroke-opacity="0.75" stroke-width="1.6" />
    <path d=${`M${B.l+4} ${c1.corner+2.6} Q${a0} ${O4+2.6} ${B.r-4} ${c1.corner+2.6}`} fill="none" stroke="#ffffff" stroke-width="3" />
  `;return x`<svg viewBox=${H.trace?`0 0 ${Yt.w} ${Yt.h}`:`0 0 ${Q0[0]} ${Q0[1]}`}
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
      <clipPath id=${e("topClip")}><path d=${o} /></clipPath>
      <clipPath id=${e("winClip")}><rect x=${r1.x} y=${r1.y} width=${r1.w} height=${r1.h} rx="6" /></clipPath>
    </defs>
    ${H.trace?s:g`
        ${H.pump?g`<g>
              <path d=${$4} fill="none" stroke="#000" stroke-opacity="0.18" stroke-width="7" transform="translate(0 4)" />
              <path d=${$4} fill="none" stroke="#d7dde4" stroke-width="6" stroke-linecap="round" />
              <path d=${$4} fill="none" stroke="#fff" stroke-opacity="0.8" stroke-width="1.4" transform="translate(0 -1.5)" />
              <path class=${H.pumping?"hose-flow":"hose-flow idle"} d=${$4} fill="none" stroke="#5aa9ff"
                stroke-width="3.2" stroke-linecap="round" stroke-dasharray="14 60" opacity=${H.pumping?.9:0} />
            </g>`:null}
        <g transform=${`translate(${HC} ${VC}) scale(${H7})`}>${s}</g>`}
  </svg>`}var oC=`
  .hose-flow { animation: aa-hose 1.6s linear infinite; }
  .hose-flow.idle { animation: none; }
  @keyframes aa-hose { from { stroke-dashoffset: 74; } to { stroke-dashoffset: 0; } }
  .blink { animation: aa-blink 1s steps(2, start) infinite; }
  .blink-slow { animation: aa-blink 1.6s steps(2, start) infinite; }
  @keyframes aa-blink { to { opacity: 0.2; } }
`;function aC(){let H="demo_govee_h7152",r="basement_dehumidifier",e=0;return{platform:"govee",device:X(H,"Govee","H7152","Basement Dehumidifier"),entities:[{entity_id:`humidifier.${r}`,state:"on",attributes:{friendly_name:"Basement Dehumidifier",device_class:"dehumidifier",available_modes:["low","medium","high","auto","dryer"],min_humidity:30,max_humidity:80,humidity:45,mode:"auto",supported_features:1},reg:{translation_key:"govee_humidifier"}},{entity_id:`sensor.${r}_humidity`,state:"58.4",attributes:{friendly_name:"Basement Dehumidifier Humidity",device_class:"humidity",unit_of_measurement:"%",state_class:"measurement"},reg:{translation_key:"sensor_humidity"}},{entity_id:`sensor.${r}_temperature`,state:"64.2",attributes:{friendly_name:"Basement Dehumidifier Temperature",device_class:"temperature",unit_of_measurement:"\xB0F",state_class:"measurement"},reg:{translation_key:"sensor_temperature"}},{entity_id:`sensor.${r}_mode`,state:"pump",attributes:{friendly_name:"Basement Dehumidifier Mode",device_class:"enum",options:["pump","tank"]},reg:{translation_key:"govee_dehumidifier_mode"}},{entity_id:`binary_sensor.${r}_pump_state`,state:"off",attributes:{friendly_name:"Basement Dehumidifier Pump state",device_class:"problem"},reg:{translation_key:"govee_pump_state"}},{entity_id:`binary_sensor.${r}_water_tank_full`,state:"off",attributes:{friendly_name:"Basement Dehumidifier Water tank full",device_class:"problem"},reg:{translation_key:"govee_water_full"}},{entity_id:`button.${r}_clear_water_alert`,state:"unknown",attributes:{friendly_name:"Basement Dehumidifier Clear water alert"},reg:{translation_key:"clear_water_full"}},{entity_id:`binary_sensor.${r}_connectivity`,state:"on",attributes:{friendly_name:"Basement Dehumidifier Connectivity",device_class:"connectivity"},reg:{translation_key:"device_connectivity",entity_category:"diagnostic"}},{entity_id:`sensor.${r}_power`,state:"512",attributes:{friendly_name:"Basement Dehumidifier Power",device_class:"power",unit_of_measurement:"W",state_class:"measurement"},reg:{device_id:"demo_plug"}},{entity_id:`sensor.${r}_energy`,state:"412.7",attributes:{friendly_name:"Basement Dehumidifier Energy",device_class:"energy",unit_of_measurement:"kWh",state_class:"total_increasing"},reg:{device_id:"demo_plug"}}],service(t,C,V,i){let o=`humidifier.${r}`;return C==="humidifier"&&(V==="turn_on"?t.set(o,"on"):V==="turn_off"?t.set(o,"off"):V==="toggle"?t.set(o,t.get(o)?.state==="on"?"off":"on"):V==="set_mode"?t.set(o,"on",{mode:i.mode}):V==="set_humidity"&&t.set(o,void 0,{humidity:Number(i.humidity)})),C==="button"&&V==="press"&&(t.set(`binary_sensor.${r}_water_tank_full`,"off"),t.set(i.entity_id,new Date().toISOString())),!0},tick(t,C){let V=t.get(`humidifier.${r}`);if(!V)return;let i=t.get(`binary_sensor.${r}_water_tank_full`)?.state==="on",o=Number(t.get(`sensor.${r}_humidity`)?.state??58),a=Number(V.attributes.humidity??45),L=V.attributes.mode,n=V.state==="on"&&!i&&(L!=="auto"||o>a),s=L==="low"?.6:L==="high"||L==="dryer"?1.4:1,M=l2(o,n?30:64,n?.06*s:.03,C);Math.abs(M-o)>=.1&&t.set(`sensor.${r}_humidity`,M.toFixed(1));let l=V.state!=="on"?.8:n?480+s*40+Math.random()*20:46;t.set(`sensor.${r}_power`,l.toFixed(0)),e+=C,e>3600&&(e=0)}}}var I6={low:"M5 16h2V8H5zm0 0",medium:"M4 16h2V8H4zm5 0h2V8H9z",high:"M3 16h2V8H3zm5 0h2V8H8zm5 0h2V8h-2z"},V7=class extends C1{constructor(){super(...arguments);this.primaryRole="humidifier";this.viewBox=Q0;this.defaultName="Govee H7152 Dehumidifier";this.roleSpecs={humidifier:{domains:["humidifier"],keys:["govee_humidifier"],anyOfDomain:!0},humidity:{domains:["sensor"],keys:["sensor_humidity"],deviceClasses:["humidity"],patterns:[/humidity$/]},temperature:{domains:["sensor"],keys:["sensor_temperature"],deviceClasses:["temperature"]},drain_mode:{domains:["sensor"],keys:["govee_dehumidifier_mode","drain_mode"],filter:e=>!e.state?.attributes.options||e.state.attributes.options.includes("pump")},pump_fault:{domains:["binary_sensor"],keys:["govee_pump_state","pump_fault"],patterns:[/pump_(state|fault)$/]},water_full:{domains:["binary_sensor"],keys:["govee_water_full","water_full"],patterns:[/water_(tank_)?full/]},water_latch:{domains:["binary_sensor"],keys:["govee_water_full"],patterns:[/water_tank_full$/],shared:!0},clear_alert:{domains:["button"],keys:["clear_water_full"],patterns:[/clear_water/]},connectivity:{domains:["binary_sensor"],keys:["device_connectivity"],deviceClasses:["connectivity"]},power:{domains:["sensor"],deviceClasses:["power"],units:["W"],patterns:[/_power$/],nearby:!0},energy:{domains:["sensor"],deviceClasses:["energy"],units:["kWh"],patterns:[/_energy$/],nearby:!0}}}static getConfigElement(){return document.createElement("govee-h7152-card-editor")}static getStubConfig(e){return x1(e,["govee","goveelife","mqtt"],t=>t.model.includes("h7152")||t.model.includes("h715"))}demoFixture(){return aC()}mode(){return String(this.pending("mode",this.attr("humidifier","mode")??"auto")).toLowerCase()}target(){return this.pending("target",this.num("humidifier","humidity"))}current(){return this.num("humidity")??this.num("humidifier","current_humidity")}full(){return this.isTrue("water_full")}latched(){return this.isTrue("water_latch")}flaggedFor(){let e=this.latched()?this.ent("water_latch"):this.full()?this.ent("water_full"):void 0;if(!e)return;let t=[Date.parse(String(e.attributes.changed_at??"")),Date.parse(e.last_changed)].filter(o=>Number.isFinite(o));if(!t.length)return;let C=Date.now()-Math.min(...t),V=Math.floor(C/864e5);if(V>=1)return`${V} day${V===1?"":"s"}`;let i=Math.floor(C/36e5);return i>=1?`${i} h`:"under an hour"}pumpMode(){return this.st("drain_mode")==="pump"}compressor(){if(!this.pending("power",this.isOn())||this.full())return!1;let t=this.num("power");if(t!==void 0)return t>=(this._config?.compressor_watts??150);if(this.mode()==="auto"){let C=this.current(),V=this.target();if(C!==void 0&&V!==void 0&&C<=V)return!1}return!0}fanLevel(){if(!this.pending("power",this.isOn()))return 0;let e=this.mode();return e==="low"?1:e==="medium"?2:e==="high"||e==="dryer"?3:this.compressor()?2:this.num("power")!==void 0&&(this.num("power")??0)>15?1:0}statusText(){let e=this.ent("humidifier");if(!e||e.state==="unavailable")return"Offline";if(!this.pending("power",this.isOn()))return"Off";if(this.full()){let o=this.flaggedFor();return`Bucket full${o?` for ${o}`:""} \xB7 stopped`}let t=this.mode(),C=this.target(),V=this.compressor();return t==="auto"?V?`Auto \xB7 Drying to ${this.fmt(C)}%`:`Auto \xB7 ${this.fmt(C)}% reached, idle`:t==="dryer"?"Laundry drying \xB7 High speed":`Continuous \xB7 ${t==="low"?"Low":t==="medium"?"Medium":"High"} speed`}alerts(){let e=[],t=this.flaggedFor(),C=t?` Flagged ${t} ago.`:"";return this.full()?e.push({icon:o5,text:this.pumpMode()?`Bucket full or removed.${C} Check the drain hose and pump.`:`Bucket full or removed.${C} Empty it, then clear the alert.`,tone:"warn"}):this.latched()&&e.push({icon:o5,text:`Govee still flags the bucket full.${C} If it has been emptied, clear the alert.`,tone:"info"}),this.isTrue("pump_fault")&&e.push({icon:l1,text:"Pump malfunction reported. Check the hose for kinks or blockage.",tone:"error"}),e}stats(){let e=[],t=this.ent("temperature");t&&e.push({key:"t",icon:e2,label:"Temperature",value:this.fmt(this.num("temperature"),1),unit:t.attributes.unit_of_measurement,entity:t.entity_id});let C=this.num("power");return this.ent("power")&&e.push({key:"p",icon:C0,label:"Power",value:this.fmt(C),unit:"W",sub:this.compressor()?"Compressor on":(C??0)>15?"Fan only":"Standby",entity:this.eid("power")}),e.push({key:"drain",icon:this.pumpMode()?D6:b4,label:"Drain",value:this.pumpMode()?"Pump":this.ent("drain_mode")?"Bucket":"\u2014",sub:this.full()?`Full${this.flaggedFor()?` \xB7 ${this.flaggedFor()}`:"!"}`:this.isTrue("pump_fault")?"Pump fault":this.latched()?"Alert latched":void 0,tone:this.full()||this.isTrue("pump_fault")?"warn":void 0,entity:this.eid("drain_mode")}),e}view(){let e=this.pending("power",this.isOn()),t=this.pending("showTarget",!1);return{on:e,mode:this.mode(),displayValue:t?this.target():this.current(),displayBlink:t,bucket:this.pumpMode()?.12:.45,bucketFull:this.full(),pump:this.pumpMode(),pumpFault:this.isTrue("pump_fault"),pumping:this.pumpMode()&&this.compressor(),wifi:this.st("connectivity")!=="off",dark:this.dark}}renderStage(){return iC(this.view(),this.uid)}renderOverlay(){let e=this.current();if(e===void 0)return y;let t=this.target();return x`<div class="hero left">
      <div class="big">${this.fmt(e,e%1?1:0)}<span class="u">%</span></div>
      <div class="cap">Room humidity</div>
      ${t!==void 0?x`<div class="cap2">${this.mode()==="auto"?"Target":"Auto target"} ${this.fmt(t)}%</div>`:y}
    </div>`}syncEffects(e){let t=this.fanLevel(),C=this.compressor(),V=this.dark;if(t>0){e.set("exhaust",{kind:"streak",x:(L5.x0+L5.x1)/2,y:L5.y-4,spreadX:(L5.x1-L5.x0)/2-10,spreadY:3,rate:7+t*6,angle:-Math.PI/2,cone:.12,speed:[70+t*25,100+t*30],life:[.8,1.2],size:[1.6,.6],alpha:C?V?.22:.26:V?.14:.16,color:C?V?"255,214,176":"214,138,80":V?"215,225,240":"130,140,155",drag:.6,turbulence:5,fadeIn:.25}),e.set("heat",{kind:"puff",x:(L5.x0+L5.x1)/2,y:L5.y-8,spreadX:60,spreadY:4,rate:C?6+t*2:0,angle:-Math.PI/2,cone:.3,speed:[30,55],life:[1.2,1.8],size:[10,34],alpha:V?.05:.06,color:V?"255,190,130":"240,150,80",drag:.6,turbulence:10});for(let i of[-1,1]){let o=i<0?E6.x0:E6.x1;e.set(`intake${i}`,{kind:"streak",x:o+i*58,y:255,spreadX:14,spreadY:80,rate:2+t*2,angle:i<0?0:Math.PI,cone:.12,speed:[26+t*8,38+t*10],life:[1.3,1.7],size:[1.3,.5],alpha:V?.3:.28,color:V?"130,190,255":"70,135,215",drag:.15,turbulence:3,fadeIn:.35,clip:i<0?[0,150,o-2,260]:[o+2,150,Q0[0]-o,260]})}}else for(let i of["exhaust","heat","intake-1","intake1"])e.set(i,null);C&&!this.pumpMode()&&!this.full()?e.set("drip",{kind:"drop",x:F2.x+F2.w/2,y:F2.y+2,spreadX:1,rate:1.2,angle:Math.PI/2,speed:[10,20],life:[.9,1.1],size:[1.1,1.1],alpha:.9,color:"170,215,255",gravity:[0,90],clip:[F2.x,F2.y,F2.w,F2.h],floorY:F2.y+F2.h*.55}):e.set("drip",null)}renderControls(){let e=this.pending("power",this.isOn()),t=(this.attr("humidifier","available_modes")??["low","medium","high","auto","dryer"]).map(s=>s.toLowerCase()),C={auto:["Auto",t0],low:["Low",I6.low],medium:["Med",I6.medium],high:["High",I6.high],dryer:["Dryer",T6]},i=["auto","low","medium","high","dryer"].filter(s=>t.includes(s)).map(s=>({value:s,label:C[s][0],icon:C[s][1]})),o=this.num("humidifier","min_humidity")??30,a=this.num("humidifier","max_humidity")??80,L=this.target(),n=this.mode()==="auto";return x`
      <aa-segmented
        .options=${i}
        .value=${e?this.mode():""}
        label="Mode"
        @value-changed=${s=>this.setMode(s.detail.value)}
      ></aa-segmented>
      <div class="row">
        <div class="row-head">
          <span>Target humidity${n?"":" \xB7 switches to Auto"}</span><span class="val">${this.fmt(L)}%</span>
        </div>
        <aa-slider
          novalue
          label="Target humidity"
          unit="%"
          .min=${o}
          .max=${a}
          .step=${5}
          .value=${L??45}
          .marker=${this.current()}
          @value-changing=${()=>this.setPending("showTarget",!0,4e3)}
          @value-changed=${s=>this.setTarget(s.detail.value)}
        ></aa-slider>
      </div>
      ${(this.full()||this.latched())&&this.ent("clear_alert")?x`<div class="chips">
            <button class="chip" @click=${()=>this.clearAlert()}>
              ${F(b4)} Bucket emptied · clear alert
            </button>
          </div>`:y}
      ${this.has("humidity")?y:x`<div class="row-head"><span>Room humidity needs the Govee account login in the integration options.</span></div>`}
    `}setMode(e){let t=this.eid("humidifier");t&&(this.setPending("mode",e),this.setPending("power",!0),this.call("humidifier","set_mode",{entity_id:t,mode:e}))}setTarget(e){let t=this.eid("humidifier");t&&(this.setPending("target",e,9e4),this.setPending("showTarget",!0,4e3),this.call("humidifier","set_humidity",{entity_id:t,humidity:e}),this.mode()!=="auto"&&(this.attr("humidifier","available_modes")??[]).includes("auto")&&this.setMode("auto"))}clearAlert(){let e=this.eid("clear_alert");e&&this.call("button","press",{entity_id:e})}};V7.styles=[o1,s1,z`${v1(oC)}`,z`:host { --aa-accent: #e0892e; }`];var Yi=[[0,9,0,50],[9.1,35.4,51,100],[35.5,55.4,101,150],[55.5,125.4,151,200],[125.5,225.4,201,300],[225.5,325.4,301,500]],Xi=[[0,54,0,50],[55,154,51,100],[155,254,101,150],[255,354,151,200],[355,424,201,300],[425,604,301,500]];function LC(H,r,e){let t=10**e,C=Math.floor(Math.max(0,H)*t)/t;for(let[V,i,o,a]of r)if(C<=i)return Math.round((a-o)/(i-V)*(Math.max(C,V)-V)+o);return 500}function nC(H,r){let e=H!==void 0&&Number.isFinite(H)?LC(H,Yi,1):void 0,t=r!==void 0&&Number.isFinite(r)?LC(r,Xi,0):void 0;if(e===void 0&&t===void 0)return;let C=Math.max(e??0,t??0);return{value:C,category:T4(C),pollutant:t!==void 0&&(e===void 0||t>e)?"PM10":"PM2.5"}}function T4(H){return H<=50?"Good":H<=100?"Moderate":H<=150?"Sensitive groups":H<=200?"Unhealthy":H<=300?"Very unhealthy":"Hazardous"}function sC(H){return["Good","Fair","Moderate","Poor","Very poor"][Math.min(5,Math.max(1,Math.round(H)))-1]}var Ji={pm25:"PM2.5",pm10:"PM10",o3:"O\u2083",ozone:"O\u2083",no2:"NO\u2082",nitrogendioxide:"NO\u2082",so2:"SO\u2082",sulfurdioxide:"SO\u2082",sulphurdioxide:"SO\u2082",co:"CO",carbonmonoxide:"CO",co2:"CO\u2082",carbondioxide:"CO\u2082",voc:"VOC",hcho:"HCHO",formaldehyde:"HCHO"};function z6(H){if(H.includes(","))return H.split(",").map(e=>z6(e.trim())).filter(Boolean).join(", ");let r=H.toLowerCase().replace(/[^a-z0-9]/g,"");return Ji[r]??H.charAt(0).toUpperCase()+H.slice(1).replace(/_/g," ")}function n0(H,r,e=1,t="Daily usage"){if(!H.length)return x``;let C=300,V=86,i=14,o=16,a=Math.max(...H.map(l=>l.value),.001),L=3,n=(C-L*(H.length-1))/H.length,s=H.filter(l=>!l.partial).reduce((l,p)=>l+p.value,0)/Math.max(1,H.filter(l=>!l.partial).length),M=l=>i+(V-i-o)*(1-l/a);return x`<svg class="chart" viewBox="0 0 ${C} ${V}" preserveAspectRatio="none" role="img" aria-label=${t}>
    ${s>0?g`<line x1="0" x2=${C} y1=${M(s)} y2=${M(s)} class="avg" />
          <text x=${C} y=${M(s)-3} class="avg-t" text-anchor="end">avg ${s.toFixed(e)} ${r}</text>`:null}
    ${H.map((l,p)=>{let m=p*(n+L),u=Math.max(1.5,V-o-M(l.value));return g`<g>
        <title>${l.title??`${l.label}: ${l.value.toFixed(e)} ${r}`}</title>
        <rect x=${m} y=${V-o-u} width=${n} height=${u} rx=${Math.min(3,n/3)}
          class=${`bar ${l.highlight?"hl":""} ${l.partial?"partial":""}`} />
        ${H.length<=16||p%2===0?g`<text x=${m+n/2} y=${V-4} class="lbl" text-anchor="middle">${l.label}</text>`:null}
      </g>`})}
  </svg>`}function R4(H,r){let e=H.slice(-12),t=V=>V.toLocaleDateString(void 0,{month:"short",day:"numeric"}),C=e.map((V,i)=>{let o=new Date(V.to);return o.setDate(o.getDate()+1),{label:o.toLocaleDateString(void 0,{month:"short"}),value:V.value,highlight:i===e.length-1,title:`${t(V.from)} \u2013 ${t(V.to)}: ${Math.round(V.value)} ${r} over ${V.days} days`}});return x`<div>
    <div class="section-title">
      <span>Last ${e.length} ${e.length===1?"bill":"bills"}</span><span class="aside">${r} · National Grid bills</span>
    </div>
    ${n0(C,r,0,"Usage per bill")}
  </div>`}var Y0=z`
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
`;var MC=new Map;async function d2(H,r,e,t,C=["change","sum"],V=600*1e3,i){let o=JSON.stringify([r,e.toISOString().slice(0,13),t,C,i]),a=MC.get(o);if(a&&Date.now()-a.at<V)return a.rows;let L=await H.callWS({type:"recorder/statistics_during_period",start_time:e.toISOString(),statistic_ids:r,period:t,types:C,...i?{units:i}:{}});return MC.set(o,{at:Date.now(),rows:L??{}}),L??{}}function t2(H=0){let r=new Date;return r.setHours(0,0,0,0),r.setDate(r.getDate()-H),r}var lC=new Map;function S5(H,r){let e=r?lC.get(r):null;if(r&&e===void 0){try{e=new Intl.DateTimeFormat("en-US",{timeZone:r,year:"numeric",month:"numeric",day:"numeric"})}catch{e=null}lC.set(r,e)}if(e){let C=e.formatToParts(H),V=i=>Number(C.find(o=>o.type===i)?.value);return new Date(V("year"),V("month")-1,V("day"))}let t=new Date(H);return t.setHours(0,0,0,0),t}function X0(H,r,e){let t=[];for(let V=r-1;V>=0;V--)t.push({day:t2(V),value:0});let C=new Map(t.map((V,i)=>[V.day.toDateString(),i]));for(let V of H)for(let i of V){let o=S5(i.start,e).toDateString(),a=C.get(o);a!==void 0&&typeof i.change=="number"&&(t[a].value+=i.change)}return t}function P4(H,r){let e=[],t=0;for(let C of H){if(typeof C.change!="number")continue;let V=S5(C.start,r),i=e.at(-1),o=i?new Date(i.to):void 0;o?.setDate(o.getDate()+1),i&&o?.getTime()===V.getTime()&&Math.abs(C.change-t)<=1e-6*Math.max(1,Math.abs(t))?(i.to=V,i.days++,i.value+=C.change):(e.push({from:V,to:V,days:1,value:C.change}),t=C.change)}return e.slice(1)}function i7(H){if(H?.length){for(let r=H.length-1;r>=0;r--)if(typeof H[r].sum=="number")return H[r].sum}}function eo(H,r){let e=new Date(r);return e.setHours(0,0,0,0),H.filter(t=>t.day.getTime()>e.getTime()).reduce((t,C)=>t+C.value,0)}function o7(H){if(!H)return;if(H instanceof Date)return Number.isNaN(H.getTime())?void 0:new Date(H.getUTCFullYear(),H.getUTCMonth(),H.getUTCDate());let r=/^(\d{4})-(\d{2})-(\d{2})/.exec(String(H));if(r)return new Date(Number(r[1]),Number(r[2])-1,Number(r[3]))}function F4(H){let r=t2(0).getTime(),e=new Date(H);return e.setHours(0,0,0,0),Math.max(0,Math.round((r-e.getTime())/864e5))}function a7(H,r,e,t,C=0){let V=o7(t);if(e==null||!V)return H===void 0?void 0:H+C;let i=eo(r,V);if(H===void 0)return e+i+C;let o=e-(H-i);return H+o+C}var dC={w:800,h:1200},L7=[400,520],Z5=.565,R=399,fC=262-R*Z5,vC=501-990*Z5,xC=H=>fC+H*Z5,M0=H=>vC+H*Z5,f1={w:82,top:137,bot:727},p2={w:52.5,top:161,bot:700},j6=104,N6={d:1280,y:302},W6={yc:645,r:82.5},x2={top:680,bot:758,r0:73.5,r1:87},q={r:87,top:758,perfTop:771,perfBot:942,footTop:950,bot:990},q6={y:748,r:85.5},H2={x:77.5,top:227,bot:635},to=[250,274.5,291,297,319,340,358,378,397,414,429,446,461,475,489,499,514,526,537,548,558,566,577,586,594,603,610,618,625],e3=xC(R),n7=q.r*Z5,$M={top:M0(f1.top),outerHalfW:f1.w*Z5,inner:{halfW:p2.w*Z5,top:M0(p2.top),bottom:M0(p2.bot)}},g2={top:M0(q.perfTop),bottom:M0(q.perfBot)},pC={white_silver:{face:"#f3f6f9",faceHi:"#ffffff",edge:"#cbd0d4",lip:"#c9ced4",slot:"#2b2f35",side:["#b3b9c0","#eef1f4","#d3d8dd"],tunnel:["#868b92","#cfd3d8","#f0f2f5"],cone:[[0,"#dcdcde"],[.05,"#b4b2b6"],[.13,"#555256"],[.22,"#29272a"],[.33,"#333134"],[.43,"#7a7a7d"],[.51,"#b3b4b6"],[.58,"#c6c7c8"],[.66,"#8c8b8e"],[.75,"#3c3a3d"],[.85,"#242125"],[.93,"#4d4a4c"],[.98,"#a9a6a9"],[1,"#c3c0c4"]],metal:[[0,"#a9b0b8"],[.06,"#c3c9d0"],[.16,"#7f878f"],[.34,"#e3e8f0"],[.47,"#ffffff"],[.6,"#c6cdd4"],[.84,"#81888f"],[.95,"#b9c0c7"],[1,"#a1a8af"]],holes:"#07090c",foot:[[0,"#dfe2e7"],[.08,"#cdd1d9"],[.3,"#ececf2"],[.46,"#ffffff"],[.62,"#fbfcfe"],[.8,"#dfe1e6"],[.92,"#c9ccd4"],[1,"#dadde2"]]},iron_blue:{face:"#a2a5ae",faceHi:"#c4c6ce",edge:"#7b7f86",lip:"#5c6067",slot:"#24272c",side:["#6c7078","#b9bcc4","#8f939b"],tunnel:["#55585e","#8d9199","#b8bbc3"],cone:[[0,"#cac9cc"],[.06,"#aca9ac"],[.14,"#46424a"],[.2,"#5a5b5f"],[.28,"#d0d1d4"],[.36,"#76797e"],[.5,"#afafb8"],[.64,"#9b9ca5"],[.76,"#4a4d51"],[.84,"#585c5e"],[.9,"#3b3d40"],[.96,"#858284"],[1,"#c9c7ca"]],metal:[[0,"#0479c4"],[.06,"#0a8ad6"],[.16,"#2d4482"],[.34,"#0a8fe0"],[.47,"#22bcff"],[.6,"#0878c9"],[.84,"#2a4786"],[.95,"#0a86d2"],[1,"#0470b8"]],holes:"#0b0e18",foot:[[0,"#a6a7ae"],[.08,"#5d5f67"],[.18,"#3b3d42"],[.35,"#595a63"],[.5,"#9b9ea9"],[.6,"#b2b5bf"],[.75,"#91949e"],[.86,"#4d4e56"],[.94,"#3b3d42"],[1,"#6e7079"]]},black_nickel:{face:"#555a61",faceHi:"#8d939c",edge:"#3e4248",lip:"#2a2d31",slot:"#141518",side:["#26292d","#5f636a","#3f4349"],tunnel:["#1f2124","#3b3f44","#5d6268"],cone:[[0,"#cac9cc"],[.06,"#abaaad"],[.14,"#4a4147"],[.2,"#2b2d30"],[.28,"#b9bdc3"],[.36,"#484d53"],[.5,"#727984"],[.64,"#5a5e66"],[.76,"#1f1f24"],[.84,"#2f2f33"],[.9,"#141517"],[.96,"#878084"],[1,"#c9c7ca"]],metal:[[0,"#cfcccf"],[.06,"#a9a5a8"],[.16,"#565153"],[.34,"#a9a7aa"],[.47,"#e2e0e2"],[.6,"#7a777a"],[.84,"#5b5759"],[.95,"#c4c0c3"],[1,"#aeaaad"]],holes:"#000000",foot:[[0,"#939499"],[.08,"#474448"],[.18,"#222023"],[.35,"#3a3b40"],[.5,"#6a6f78"],[.6,"#7b7e88"],[.75,"#61656c"],[.86,"#333237"],[.94,"#201d1f"],[1,"#5d5c60"]]}};function s0(H,r,e){return`M${R-H} ${r+H} A${H} ${H} 0 0 1 ${R+H} ${r+H} V${e-H} A${H} ${H} 0 0 1 ${R-H} ${e-H} Z`}function Co(H,r,e,t=16){let C=[];for(let V=0;V<=t;V++){let i=Math.PI+Math.PI*V/t;C.push([R+H*Math.cos(i),r+H+H*Math.sin(i)])}for(let V=0;V<=t;V++){let i=Math.PI*V/t;C.push([R+H*Math.cos(i),e-H+H*Math.sin(i)])}return C}var gC=s0(f1.w,f1.top,f1.bot),J0=s0(p2.w,p2.top,p2.bot),mC=`${gC} ${J0}`,ro=Co(f1.w,f1.top,f1.bot);function K6(H,r,e){let t=(N6.d-j6/2)/(N6.d-H*r),C=1-(1-t)*.35;return{a:C*r,k:t,e:R+C*H*e-C*r*R,f:N6.y*(1-t)}}var cC=H=>`matrix(${H.a.toFixed(5)} 0 0 ${H.k.toFixed(5)} ${H.e.toFixed(3)} ${H.f.toFixed(3)})`,AC=H=>H.a*(R-Math.sign(H.a||1)*f1.w)+H.e,uC=H=>H.a*(R+Math.sign(H.a||1)*f1.w)+H.e;function hC(H,r,e){return(r[0]-H[0])*(e[1]-H[1])-(r[1]-H[1])*(e[0]-H[0])}function Ho(H,r){let e=[];for(let[i,o]of ro)e.push([H.a*i+H.e,H.k*o+H.f]),e.push([r.a*i+r.e,r.k*o+r.f]);e.sort((i,o)=>i[0]-o[0]||i[1]-o[1]);let t=[];for(let i of e){for(;t.length>=2&&hC(t[t.length-2],t[t.length-1],i)<=0;)t.pop();t.push(i)}let C=[];for(let i=e.length-1;i>=0;i--){let o=e[i];for(;C.length>=2&&hC(C[C.length-2],C[C.length-1],o)<=0;)C.pop();C.push(o)}return`M${t.slice(0,-1).concat(C.slice(0,-1)).map(([i,o])=>`${i.toFixed(2)} ${o.toFixed(2)}`).join("L")}Z`}var bC=H=>x2.r0+(H-x2.top)*(x2.r1-x2.r0)/(x2.bot-x2.top);function Vo(H){let r=Math.sin(H),e=700;for(let t=0;t<4;t++){let C=bC(e);e=W6.yc+Math.sqrt(Math.max(0,W6.r*W6.r-C*C*r*r))}return e}function io(H){let r=[];for(let e=0;e<=28;e++){let t=-Math.PI/2+Math.PI*e/28,C=Vo(t-H);r.push([R+bC(C)*Math.sin(t),C])}return r}function yC(H){let e=`M${io(H).map(([C,V])=>`${C.toFixed(2)} ${V.toFixed(2)}`).join("L")}`;return{body:`${e}L${R+x2.r1} ${x2.bot+1}Q${R} ${x2.bot+5} ${R-x2.r1} ${x2.bot+1}Z`,edge:e}}var G6=yC(0),U6=H=>H.map(([r,e])=>g`<stop offset=${r} stop-color=${e} />`);function oo(H,r){let e=H.on,t=H.night?.45:1,C=H.lcdValue.length>3?8.2:10.5;return g`
    <circle r="16.9" fill="#9aa0a7" />
    <circle r="16.2" fill="#0b0c0e" />
    <circle r="16.2" fill=${`url(#${r})`} opacity="0.5" />
    <g opacity=${e?t:0} style="transition: opacity .6s">
      <!-- level bar -->
      <rect x="-11.5" y="-6.5" width="1.4" height="12" rx="0.7" fill="#2a2e34" />
      <rect x="-11.5" y=${5.5-12*H.aqLevel} width="1.4" height=${12*H.aqLevel} rx="0.7" fill=${H.aqColor} />
      <path d="M-12.4 6.6 l1.3 1.1 l1.3 -1.1" fill="none" stroke=${H.aqColor} stroke-width="0.6" />
      <!-- mode line -->
      <g fill="#f2f5f8" font-family="Helvetica, Arial, sans-serif">
        ${H.auto?g`<text x="-3.8" y="-7.6" font-size="3.6" font-weight="600" letter-spacing="0.1">AUTO</text>
              <path d="M-7.6 -9.6 q1 -1.2 2 0 t2 0" fill="none" stroke="#f2f5f8" stroke-width="0.5" />`:g`<g>${Array.from({length:10},(V,i)=>g`<rect x=${-6+i*1.3} y=${-7.4-(i+1)*.35} width="0.8" height=${(i+1)*.35+.5}
              fill=${i<H.speed?"#f2f5f8":"#3a3f46"} />`)}</g>`}
        <text x="3" y="4.4" font-size=${C} font-weight="300" text-anchor="end">${H.lcdValue}</text>
        <text x="4" y="-0.6" font-size="2.6">${H.lcdUnit}</text>
        <text x="-3.8" y="9.6" font-size="2.5" letter-spacing="0.1" fill="#b8c0c8">${H.lcdLabel}</text>
      </g>
    </g>`}function ao(H){let e=Math.floor(Math.PI/2*q.r/4.2),t=[];for(let C=-e;C<=e;C++){let V=C*4.2/q.r,i=Math.cos(V);if(i<.1)continue;let o=R+q.r*Math.sin(V);t.push(g`<line x1=${o.toFixed(2)} y1=${q.perfTop} x2=${o.toFixed(2)} y2=${q.perfBot}
      stroke-dashoffset=${C%2?1.82:0} opacity=${(.45+.55*i).toFixed(2)}
      transform=${`translate(${o.toFixed(2)} 0) scale(${i.toFixed(3)} 1) translate(${(-o).toFixed(2)} 0)`} />`)}return g`<g stroke=${H} stroke-width="2.75" stroke-linecap="round" stroke-dasharray="0 3.64">${t}</g>`}function SC(H,r){let e=o=>`${r}-${o}`,t=o=>`url(#${e(o)})`,C=pC[H.finish]??pC.white_silver,V=to.map(o=>`M${R-H2.x-1.7} ${o}h3.4M${R+H2.x-1.7} ${o}h3.4`).join(""),i=g`
    <ellipse cx=${R} cy="993" rx="128" ry="11" fill=${t("shadow")} />

    <!-- LOOP -->
    <g mask=${t("see")}>
      <path class="l-hull" d=${gC} fill=${t("side")} stroke="#000" stroke-opacity="0.1" stroke-width="1" />
      <line class="l-seam-l" x1="0" y1="0" x2="0" y2="0" stroke=${C.slot} stroke-width="1.8" opacity="0" />
      <line class="l-seam-r" x1="0" y1="0" x2="0" y2="0" stroke=${C.slot} stroke-width="1.8" opacity="0" />
      <path class="l-tunnel" d=${J0} fill=${t("tunnel")} />
      <!-- back lip of the aperture, seen through the front one -->
      <g clip-path=${t("nh")}><path class="l-far-edge" d=${J0} fill="none" stroke="#000" stroke-opacity="0.2" stroke-width="1.4" /></g>
      <g class="l-near">
        <path d=${mC} fill-rule="evenodd" fill=${C.face} />
        <!-- rounded rim: soft grey outer band, bright crown, grey lip rolling into the aperture -->
        <path d=${s0(f1.w-4.5,f1.top+4.5,f1.bot-4.5)} fill="none" stroke=${C.edge} stroke-width="9" opacity="0.75" />
        <path d=${s0(f1.w-1,f1.top+1,f1.bot-1)} fill="none" stroke=${C.edge} stroke-width="2" />
        <path d=${s0(f1.w-15,f1.top+13,f1.bot-15)} fill="none" stroke=${C.faceHi} stroke-width="9" opacity="0.9" />
        <path d=${s0(p2.w+3.6,p2.top-3.6,p2.bot+3.6)} fill="none" stroke=${C.lip} stroke-width="7.2" />
        <path d=${s0(p2.w+.7,p2.top-.7,p2.bot+.7)} fill="none" stroke="#fff" stroke-width="1.4" opacity="0.6" />
        <!-- air slots along the outer edge, broken by internal ribs -->
        <path d=${`M${R-H2.x} ${H2.top}V${H2.bot}M${R+H2.x} ${H2.top}V${H2.bot}`} stroke=${C.slot} stroke-width="2.3" />
        <path d=${V} stroke=${C.edge} stroke-width="1.6" />
        <path class="l-turn" d=${mC} fill-rule="evenodd" fill="#000" opacity="0" />
      </g>
    </g>

    <!-- CRADLE: polished cone, cut to hold the loop -->
    <path class="cone" d=${G6.body} fill=${t("cone")} />
    <path class="cone-shade" d=${G6.body} fill=${t("coneV")} />
    <path class="cone-edge" d=${G6.edge} fill="none" stroke="#141416" stroke-opacity="0.55" stroke-width="1.6" />
    <g class="lcd" transform=${`translate(${R} ${q6.y})`}>${oo(H,e("glass"))}</g>

    <!-- FILTER SHROUD: solid lip, micro-perforated band, solid lip -->
    <path d=${`M${R-q.r} ${q.top}Q${R} ${q.top+4} ${R+q.r} ${q.top}V950H${R-q.r}Z`} fill=${t("metal")} />
    ${ao(C.holes)}
    <path d=${`M${R-q.r} ${q.top}Q${R} ${q.top+4} ${R+q.r} ${q.top}`} fill="none" stroke="#121315" stroke-opacity="0.7" stroke-width="1.8" />
    <path d=${`M${R-q.r} ${q.top+2.4}Q${R} ${q.top+6.4} ${R+q.r} ${q.top+2.4}`} fill="none" stroke="#fff" stroke-opacity="0.45" stroke-width="1.2" />
    <path d=${`M${R-q.r} ${q.perfTop-2}Q${R} ${q.perfTop+2} ${R+q.r} ${q.perfTop-2}`} fill="none" stroke="#000" stroke-opacity="0.12" stroke-width="1" />

    <!-- FOOT: solid band at the bottom, no vents -->
    <path d=${`M${R-88} ${q.footTop-1}Q${R} ${q.footTop+5} ${R+88} ${q.footTop-1}V978Q${R+88} 988 ${R+76} 989Q${R} 994 ${R-76} 989Q${R-88} 988 ${R-88} 978Z`}
      fill=${t("foot")} />
    <path d=${`M${R-88} ${q.footTop-2.5}Q${R} ${q.footTop+3.5} ${R+88} ${q.footTop-2.5}`} fill="none" stroke="#15171a" stroke-opacity="0.85" stroke-width="2.4" />
    <path d=${`M${R-88} ${q.footTop+.8}Q${R} ${q.footTop+6.8} ${R+88} ${q.footTop+.8}`} fill="none" stroke="#fff" stroke-opacity="0.5" stroke-width="1.2" />
    <path d=${`M${R-88} 957Q${R} 963 ${R+88} 957`} fill="none" stroke="#000" stroke-opacity="0.16" stroke-width="1" />
  `;return x`<svg viewBox=${H.trace?`0 0 ${dC.w} ${dC.h}`:`0 0 ${L7[0]} ${L7[1]}`}
    preserveAspectRatio="xMidYMid meet" role="img" aria-label="Dyson Pure Cool tower fan">
    <defs>
      <!-- spans the visible outer side surface; endpoints are moved every frame -->
      <linearGradient id=${e("side")} class="g-side" gradientUnits="userSpaceOnUse" x1=${R-f1.w} x2=${R+f1.w} y1="0" y2="0">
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
      <linearGradient id=${e("cone")} gradientUnits="userSpaceOnUse" x1=${R-q.r} x2=${R+q.r} y1="0" y2="0">
        ${U6(C.cone)}
      </linearGradient>
      <linearGradient id=${e("coneV")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#000" stop-opacity="0.3" />
        <stop offset="0.35" stop-color="#000" stop-opacity="0" />
        <stop offset="0.85" stop-color="#fff" stop-opacity="0" />
        <stop offset="1" stop-color="#fff" stop-opacity="0.12" />
      </linearGradient>
      <linearGradient id=${e("metal")} gradientUnits="userSpaceOnUse" x1=${R-q.r} x2=${R+q.r} y1="0" y2="0">
        ${U6(C.metal)}
      </linearGradient>
      <linearGradient id=${e("foot")} gradientUnits="userSpaceOnUse" x1=${R-88} x2=${R+88} y1="0" y2="0">
        ${U6(C.foot)}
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
      <clipPath id=${e("fh")}><path class="c-far-hole" d=${J0} /></clipPath>
      <clipPath id=${e("nh")}><path class="c-near-hole" d=${J0} /></clipPath>
      <!-- what can be seen straight through the loop: inside both the front and back apertures -->
      <mask id=${e("see")} maskUnits="userSpaceOnUse" x="-400" y="-400" width="1600" height="2000">
        <rect x="-400" y="-400" width="1600" height="2000" fill="#fff" />
        <g clip-path=${t("fh")}><path class="m-near-hole" d=${J0} fill="#000" /></g>
      </mask>
    </defs>
    ${H.trace?i:g`<g transform=${`translate(${fC.toFixed(3)} ${vC.toFixed(3)}) scale(${Z5})`}>${i}</g>`}
  </svg>`}function Q6(H,r){let e=r*Math.PI/180,t=Math.cos(e),C=Math.sin(e),V=(t>=0?1:-1)*(j6/2),i=K6(V,t,C),o=K6(-V,t,C),a=cC(i),L=cC(o),n=c=>H.querySelector(c);for(let c of[".l-near",".l-tunnel",".m-near-hole",".c-near-hole"])n(c)?.setAttribute("transform",a);for(let c of[".c-far-hole",".l-far-edge"])n(c)?.setAttribute("transform",L);n(".l-hull")?.setAttribute("d",Ho(i,o)),n(".l-turn")?.setAttribute("opacity",(.22*Math.abs(C)).toFixed(3));let s=(i.k+o.k)/2,M=(i.f+o.f)/2,l=(c,b,S)=>{let Z=n(c);if(!Z)return;let _=Math.max(0,Math.min(1,(Math.abs(b-S)-2)/10));Z.setAttribute("x1",((b+S)/2).toFixed(2)),Z.setAttribute("x2",((b+S)/2).toFixed(2)),Z.setAttribute("y1",(s*H2.top+M).toFixed(2)),Z.setAttribute("y2",(s*H2.bot+M).toFixed(2)),Z.setAttribute("opacity",(.85*_).toFixed(3))},p=AC(i),m=AC(o),u=uC(i),f=uC(o);l(".l-seam-l",m<p?m:p,p),l(".l-seam-r",f>u?f:u,u);let h=n(".g-side");if(h){let[c,b]=p-m>=f-u?[m,p]:[f,u];h.setAttribute("x1",c.toFixed(2)),h.setAttribute("x2",(Math.abs(b-c)<1?c+1:b).toFixed(2))}let v=yC(e);n(".cone")?.setAttribute("d",v.body),n(".cone-shade")?.setAttribute("d",v.body),n(".cone-edge")?.setAttribute("d",v.edge);let A=n(".lcd");if(A){let c=R+q6.r*C;A.setAttribute("transform",`translate(${c.toFixed(2)} ${q6.y}) scale(${Math.max(.02,t).toFixed(4)} 1)`),A.setAttribute("opacity",t>.15?Math.min(1,(t-.15)*4).toFixed(3):"0")}}function ZC(H){let r=H*Math.PI/180,e=Math.cos(r),t=K6((e>=0?1:-1)*(j6/2),e,Math.sin(r));return[-1,1].map(C=>({x:xC(t.a*(R+C*H2.x)+t.e),top:M0(t.k*H2.top+t.f),bottom:M0(t.k*H2.bot+t.f)}))}function Lo(H,r){let e=[];for(let t=0;t<H;t++){let C=r+t*36e5,V=new Date(C).getHours(),i=(a,L,n)=>L*Math.exp(-(((V-a+24)%24)**2)/(2*n*n)),o=4+i(7.5,9,1.2)+i(18.5,22,1.4)+1.5*Math.sin(C/5e6);e.push({start:C,end:C+36e5,mean:Math.max(1.5,o)})}return e}function _C(H={}){let r="living_room_purifier",e=`fan.${r}`,t={"45\xB0":45,"90\xB0":90,"180\xB0":180,"350\xB0":350},C=18,V=[{entity_id:"sensor.neighbourhood_air_quality_index",state:"42",attributes:{friendly_name:"Neighbourhood Air quality index",device_class:"aqi",state_class:"measurement"},reg:{device_id:"demo_waqi_station",platform:"waqi",translation_key:"air_quality"}},{entity_id:"sensor.neighbourhood_dominant_pollutant",state:"o3",attributes:{friendly_name:"Neighbourhood Dominant pollutant",device_class:"enum",options:["co","no2","o3","so2","pm10","pm25"]},reg:{device_id:"demo_waqi_station",platform:"waqi",translation_key:"dominant_pollutant"}}],i=[{entity_id:`sensor.${r}_air_quality_index`,state:"62",attributes:{friendly_name:"Living Room Purifier Air Quality Index",device_class:"aqi",state_class:"measurement",category:"Fair",dominant_pollutants:["VOC"]},reg:{translation_key:"aqi"}},{entity_id:`sensor.${r}_dominant_pollutant`,state:"VOC",attributes:{friendly_name:"Living Room Purifier Dominant Pollutant"},reg:{translation_key:"dominant_pollutant"}},{entity_id:`sensor.${r}_outdoor_aqi`,state:"38",attributes:{friendly_name:"Living Room Purifier Outdoor AQI",device_class:"aqi",state_class:"measurement",aqi_name:"Good",aqi_description:"Air quality is good",pm2_5:6,pm10:11,no2:9,location:"Springfield"},reg:{translation_key:"outdoor_aqi"}}];return{platform:"hass_dyson",device:X("demo_dyson_tp04","Dyson","438","Living Room Purifier",{sw_version:"0.21.0"}),extraDevices:H.cloud?[]:[X("demo_waqi_station","World Air Quality Index Project","Station","Neighbourhood air quality")],entities:[...H.cloud?i:V,{entity_id:e,state:"on",attributes:{friendly_name:"Living Room Purifier",percentage:40,percentage_step:10,preset_mode:"auto",preset_modes:["auto","manual"],oscillating:!0,direction:"forward",supported_features:63,angle_low:135,angle_high:225,oscillation_span:90,night_mode:!1,auto_mode:!0,sleep_timer:0,fan_speed_setting:"AUTO"},reg:{translation_key:"dyson_fan"}},...[["pm25","pm2_5","12","\xB5g/m\xB3","pm25"],["pm10","pm10","16","\xB5g/m\xB3","pm10"],["voc","voc","0.18","mg/m\xB3","volatile_organic_compounds"],["no2","no2","3","\xB5g/m\xB3","nitrogen_dioxide"],["temperature","temperature","71.2","\xB0F","temperature"],["humidity","humidity","41","%","humidity"]].map(([o,a,L,n,s])=>({entity_id:`sensor.${r}_${a}`,state:L,attributes:{friendly_name:`Living Room Purifier ${o}`,unit_of_measurement:n,device_class:s,state_class:"measurement"},reg:{translation_key:o}})),{entity_id:`sensor.${r}_air_quality_category`,state:"Good",attributes:{friendly_name:"Living Room Purifier Air quality category"},reg:{translation_key:"aqi_category"}},{entity_id:`sensor.${r}_hepa_filter_life`,state:"78",attributes:{friendly_name:"Living Room Purifier HEPA filter life",unit_of_measurement:"%"},reg:{translation_key:"hepa_filter_life",entity_category:"diagnostic"}},{entity_id:`sensor.${r}_carbon_filter_life`,state:"64",attributes:{friendly_name:"Living Room Purifier Carbon filter life",unit_of_measurement:"%"},reg:{translation_key:"carbon_filter_life",entity_category:"diagnostic"}},{entity_id:`switch.${r}_night_mode`,state:"off",attributes:{friendly_name:"Living Room Purifier Night mode"},reg:{translation_key:"night_mode"}},{entity_id:`switch.${r}_continuous_monitoring`,state:"on",attributes:{friendly_name:"Living Room Purifier Continuous monitoring"},reg:{translation_key:"continuous_monitoring",entity_category:"config"}},{entity_id:`select.${r}_oscillation`,state:"90\xB0",attributes:{friendly_name:"Living Room Purifier Oscillation",options:["45\xB0","90\xB0","180\xB0","350\xB0","Custom"]},reg:{translation_key:"oscillation_mode"}},{entity_id:`number.${r}_sleep_timer`,state:"0",attributes:{friendly_name:"Living Room Purifier Sleep timer",min:0,max:540,step:15,unit_of_measurement:"min"},reg:{translation_key:"sleep_timer"}},{entity_id:`binary_sensor.${r}_filter_replacement`,state:"off",attributes:{friendly_name:"Living Room Purifier Filter replacement",device_class:"problem"},reg:{translation_key:"filter_replacement"}}],service(o,a,L,n){let s=n.entity_id;if(a==="fan"){let M=o.get(e)?.attributes??{};L==="turn_on"?o.set(e,"on",n.percentage?{percentage:n.percentage}:void 0):L==="turn_off"?o.set(e,"off"):L==="toggle"?o.set(e,o.get(e)?.state==="on"?"off":"on"):L==="set_percentage"?Number(n.percentage)===0?o.set(e,"off"):o.set(e,"on",{percentage:Number(n.percentage),preset_mode:"manual",auto_mode:!1,fan_speed_setting:String(Math.round(Number(n.percentage)/10)).padStart(4,"0")}):L==="set_preset_mode"?o.set(e,"on",{preset_mode:n.preset_mode,auto_mode:n.preset_mode==="auto"}):L==="oscillate"?o.set(e,void 0,{oscillating:!!n.oscillating}):L==="set_direction"&&o.set(e,void 0,{direction:n.direction})}if(a==="select"&&L==="select_option"){o.set(s,String(n.option));let M=t[n.option];M&&o.set(e,void 0,{oscillating:!0,oscillation_span:M,angle_low:180-M/2,angle_high:180+M/2})}if(a==="switch"){let M=L==="turn_on"?"on":L==="turn_off"||o.get(s)?.state==="on"?"off":"on";o.set(s,M),s.endsWith("night_mode")&&o.set(e,void 0,{night_mode:M==="on"})}return a==="number"&&L==="set_value"&&(o.set(s,String(n.value)),s.endsWith("sleep_timer")&&o.set(e,void 0,{sleep_timer:Number(n.value)})),!0},ws(o,a){if(a.type!=="recorder/statistics_during_period")return;let L=`sensor.${r}_pm2_5`;if(!a.statistic_ids.includes(L))return;let n=new Date(a.start_time).getTime(),s=Math.max(0,Math.floor((Date.now()-n)/36e5));return{[L]:Lo(s,n)}},tick(o,a){let L=o.get(e);if(!L)return;let n=L.state==="on",s=L.attributes.preset_mode==="auto",M=Number(L.attributes.percentage??40),l=n?M/100:0;C=l2(C,n?2+(1-l)*6:28,n?.12+l*.5:.05,a),o.set(`sensor.${r}_pm2_5`,String(Math.round(C))),o.set(`sensor.${r}_pm10`,String(Math.round(C*1.4)));let p=C<=35?"Good":C<=53?"Fair":C<=70?"Poor":"Very Poor";if(o.set(`sensor.${r}_air_quality_category`,p),n&&s){let m=Math.min(100,Math.max(10,Math.round(C/5)*10+10));m!==M&&o.set(e,void 0,{percentage:m})}}}}var B4=[[35,"Good","#3fc06b"],[53,"Fair","#f4c430"],[70,"Poor","#f08a24"],[150,"Very poor","#e5484d"],[250,"Extremely poor","#b6337a"],[1/0,"Severe","#7a1f3d"]],Y6={good:"#3fc06b",fair:"#f4c430",poor:"#f08a24","very poor":"#e5484d","extremely poor":"#b6337a",severe:"#7a1f3d"},wC=[0,30,60,120,240,480],kC=()=>!1,$C=["airnow","waqi","airvisual","google_air_quality","openweathermap","purpleair","iqair","open_meteo","accuweather","ambee","airly","gios","luftdaten","sensor_community","nam"],no=/outdoor|outside|airnow|waqi|airvisual|iqair|google|purpleair|openweathermap|open_meteo/,so=(H,r)=>r==="outdoor_aqi"||/(^|_)(outdoor|outside)_aqi$/.test(H),OC=/outdoor|outside/;function Mo(H,r){let e,t=0;for(let[C,V]of Object.entries(H.states)){if(!C.startsWith("sensor."))continue;let i=H.entities?.[C],o=C.slice(7),a;if(r&&i?.device_id===r){if(!so(o,i.translation_key))continue;a=7}else{if(!(V.attributes.device_class==="aqi"||/(^|_)(us_)?aqi($|_)|air_quality_index/.test(o))||/category|level|pollutant/.test(o))continue;let n=i?.platform??"";if(!($C.includes(n)||no.test(`${o} ${String(V.attributes.friendly_name??"").toLowerCase()}`)))continue;a=1,$C.includes(n)&&(a+=2),V.attributes.device_class==="aqi"&&(a+=2),/(^|_)us_aqi|universal/.test(o)&&(a-=1)}i?.hidden&&(a-=2),a>t&&(e=C,t=a)}return e}var X6=H=>H>150?"error":H>100?"warn":void 0;function TC(H){let r=H.toLowerCase();if(/very poor|extremely|severe|hazard|very unhealthy|^unhealthy$/.test(r))return"error";if(/poor|sensitive|unhealthy/.test(r))return"warn"}function s7(H){if(Array.isArray(H))return s7(H.join(", "));if(typeof H!="string")return;let r=H.trim();if(!(!r||["unknown","unavailable","none"].includes(r.toLowerCase())))return z6(r)}var M7=class extends C1{constructor(){super(...arguments);this.primaryRole="fan";this.viewBox=L7;this.defaultName="Dyson Pure Cool";this.roleSpecs={fan:{domains:["fan"],keys:["dyson_fan"],anyOfDomain:!0},pm25:{domains:["sensor"],keys:["pm25"],deviceClasses:["pm25"],patterns:[/pm2_?5$/]},pm10:{domains:["sensor"],keys:["pm10"],deviceClasses:["pm10"],patterns:[/pm10$/]},voc:{domains:["sensor"],keys:["voc"],deviceClasses:["volatile_organic_compounds","volatile_organic_compounds_parts"],patterns:[/_voc$/]},no2:{domains:["sensor"],keys:["no2"],deviceClasses:["nitrogen_dioxide"],patterns:[/_no2$/]},co2:{domains:["sensor"],keys:["co2"],deviceClasses:["carbon_dioxide"]},hcho:{domains:["sensor"],keys:["hcho"],patterns:[/_hcho$|formaldehyde/]},temperature:{domains:["sensor"],keys:["temperature"],deviceClasses:["temperature"]},humidity:{domains:["sensor"],keys:["humidity"],deviceClasses:["humidity"]},aqi_category:{domains:["sensor"],keys:["aqi_category"],patterns:[/air_quality_category$/]},hepa:{domains:["sensor"],keys:["hepa_filter_life"],patterns:[/hepa_filter_life$/]},carbon:{domains:["sensor"],keys:["carbon_filter_life"],patterns:[/carbon_filter_life$/]},night_mode:{domains:["switch"],keys:["night_mode"],patterns:[/night_mode$/]},monitoring:{domains:["switch"],keys:["continuous_monitoring"],patterns:[/continuous_monitoring$/]},oscillation:{domains:["select"],keys:["oscillation_mode"],patterns:[/_oscillation$/]},sleep_timer:{domains:["number"],keys:["sleep_timer"],patterns:[/sleep_timer$/]},filter_replace:{domains:["binary_sensor"],keys:["filter_replacement"],patterns:[/filter_replacement$/]},aqi:{domains:["sensor"],keys:["aqi","air_quality_index"],deviceClasses:["aqi"],patterns:[/(^|_)aqi$|air_quality_index$/],filter:e=>!OC.test(e.objectId)&&e.reg?.translation_key!=="outdoor_aqi"},dominant_pollutant:{domains:["sensor"],keys:["dominant_pollutant"],patterns:[/dominant_?pollutants?$/],filter:e=>!OC.test(e.objectId)},outdoor_aqi:{domains:["sensor"],filter:kC},outdoor_pollutant:{domains:["sensor"],filter:kC}};this.pose=new p4(0,2.5);this.phase=0}static getConfigElement(){return document.createElement("dyson-pure-cool-card-editor")}static getStubConfig(e){return x1(e,["hass_dyson","dyson_local","dyson"],t=>t.manufacturer.includes("dyson"))}demoFixture(){return _C()}connectedCallback(){super.connectedCallback(),this.lcdTimer=setInterval(()=>this._visible&&this.bump(),6e3)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.lcdTimer)}on(){return this.pending("power",this.isOn())}auto(){let e=this.pending("preset",this.attr("fan","preset_mode"));return e==="auto"||e==null&&this.attr("fan","auto_mode")===!0}speed(){let e=this.pending("pct",this.num("fan","percentage")??0);return Math.max(1,Math.min(10,Math.round(e/10)))}oscillating(){return!!this.pending("osc",this.attr("fan","oscillating"))}span(){let t=this.pending("oscMode",this.st("oscillation"))?.match(/(\d+)/);if(t)return Number(t[1]);let C=this.num("fan","oscillation_span");if(C)return C;let V=this.num("fan","angle_low"),i=this.num("fan","angle_high");return V!==void 0&&i!==void 0?Math.abs(i-V):90}back(){return this.pending("dir",this.attr("fan","direction"))==="reverse"}night(){return this.pending("night",this.st("night_mode"))==="on"||this.attr("fan","night_mode")===!0}afterResolve(e){if(!this.roles.outdoor_aqi){let C=Mo(e,this.deviceId);C&&(this.roles.outdoor_aqi=C)}let t=this.roles.outdoor_aqi;if(t&&!this.roles.outdoor_pollutant){let C=e.entities?.[t]?.device_id,V=C&&C!==this.deviceId?Object.values(e.entities??{}).find(i=>i.device_id===C&&i.entity_id.startsWith("sensor.")&&/dominant_?pollutant|main_?pollutant|dominentpol/.test(i.entity_id)&&e.states[i.entity_id]):void 0;V&&(this.roles.outdoor_pollutant=V.entity_id)}}willUpdate(e){super.willUpdate(e),this.fetchHistory()}historyHours(){let e=Number(this._config?.history_hours??24);return Number.isFinite(e)?Math.max(0,Math.min(72,Math.round(e))):24}async fetchHistory(){let e=this.h,t=this.eid("pm25"),C=this.historyHours();if(!e||!t||!C)return;let V=`${t}|${C}`;if(!(this.hist&&this.hist.key===V&&Date.now()-this.hist.at<600*1e3)){this.hist={at:Date.now(),key:V,bars:this.hist?.key===V?this.hist.bars:[]};try{let i=new Date(Math.floor(Date.now()/36e5)*36e5),o=new Date(i.getTime()-C*36e5),a=(await d2(e,[t],o,"hour",["mean"]))[t]??[],L=new Map(a.map(l=>[new Date(l.start).getTime(),l.mean])),n=this.h?.locale?.language||void 0,s=l=>{try{return new Intl.DateTimeFormat(n,{hour:"numeric"}).format(l)}catch{return String(l.getHours())}},M=[];for(let l=0;l<C;l++){let p=new Date(o.getTime()+l*36e5),m=L.get(p.getTime());typeof m=="number"&&M.push({label:p.getHours()%6===0?s(p):"",value:m,title:`${s(p)}: ${m.toFixed(1)} \xB5g/m\xB3`})}this.hist={at:Date.now(),key:V,bars:M},this.requestUpdate()}catch(i){console.debug("[animated-appliances] statistics unavailable",i)}}}pm25(){return this.num("pm25")}indoorAqi(){let e=this.num("aqi");if(e===void 0){let V=nC(this.pm25(),this.num("pm10"));return V&&{...V,tone:X6(V.value)}}let t=this.attr("aqi","category"),C=typeof t=="string"&&t.trim()!=="";return{value:e,category:C?t:T4(e),pollutant:s7(this.st("dominant_pollutant"))??s7(this.attr("aqi","dominant_pollutants")),tone:C?TC(t):X6(e)}}outdoorAqi(){let e=this.num("outdoor_aqi");if(e===void 0)return;let t=this.eid("outdoor_aqi"),C=this.attr("outdoor_aqi","aqi_name");if(typeof C=="string"&&C.trim())return{value:e,category:C,pollutant:s7(this.st("outdoor_pollutant")),tone:TC(C)};let V=!!t&&this.h?.entities?.[t]?.platform==="openweathermap";return{value:e,category:V?sC(e):T4(e),pollutant:s7(this.st("outdoor_pollutant")),tone:V?e>=4?"warn":void 0:X6(e)}}band(){let e=this.st("aqi_category"),t=this.pm25();if(e&&Y6[e.toLowerCase()]){let V=Object.keys(Y6).indexOf(e.toLowerCase());return{label:e,color:Y6[e.toLowerCase()],level:(V+1)/6}}if(t===void 0)return{label:"\u2014",color:"#8a9099",level:0};let C=B4.findIndex(([V])=>t<=V);return{label:B4[C][1],color:B4[C][2],level:(C+1)/B4.length}}lcdScreens(){let e=[],t=(C,V,i=0)=>{let o=this.num(C);o!==void 0&&e.push({value:this.fmt(o,i),unit:this.attr(C,"unit_of_measurement")??"",label:V})};return t("pm25","PM 2.5"),t("pm10","PM 10"),t("voc","VOC",2),t("no2","NO2"),t("temperature","TEMP"),t("humidity","HUMIDITY"),e}statusText(){let e=this.ent("fan");if(!e||e.state==="unavailable")return"Offline";if(!this.on())return this.st("monitoring")==="on"?"Off \xB7 monitoring air":"Off";let t=[this.auto()?`Auto \xB7 speed ${this.speed()}`:`Speed ${this.speed()}`];return this.oscillating()&&t.push(`oscillating ${this.span()}\xB0`),this.back()&&t.push("diffused"),this.night()&&t.push("night"),t.join(" \xB7 ")}alerts(){let e=[];this.isTrue("filter_replace")&&e.push({icon:c4,text:"Filter life is low. Order a replacement filter soon."});let t=Object.values(this.h?.entities??{}).filter(C=>C.device_id===this.deviceId&&/_fault_/.test(C.entity_id)&&this.h?.states[C.entity_id]?.state==="on");for(let C of t)e.push({icon:l1,text:`${this.h?.states[C.entity_id]?.attributes.friendly_name??"Fault"} reported`,tone:"error"});return e}stats(){let e=[],t=(i,o,a,L=0)=>{let n=this.ent(i);n&&e.push({key:i,icon:a,label:o,value:this.fmt(this.num(i),L),unit:n.attributes.unit_of_measurement,entity:n.entity_id})},C=this.indoorAqi();C&&e.push({key:"aqi",icon:c4,label:"AQI",value:this.fmt(C.value),sub:[C.category,C.pollutant].filter(Boolean).join(" \xB7 "),tone:C.tone,entity:this.eid("aqi")??this.eid("pm25")});let V=this.outdoorAqi();return V&&e.push({key:"outdoor",icon:V0,label:"Outdoor AQI",value:this.fmt(V.value),sub:[V.category,V.pollutant].filter(Boolean).join(" \xB7 "),tone:V.tone,entity:this.eid("outdoor_aqi")}),t("pm25","PM2.5",V0),t("pm10","PM10",V0),t("voc","VOC",N0,2),t("no2","NO\u2082",N0),t("co2","CO\u2082",N0),t("hcho","HCHO",N0,3),t("temperature","Temp",e2,1),t("humidity","Humidity",H0),e}view(){let e=this.lcdScreens(),t=e.length?e[Math.floor(Date.now()/6e3)%e.length]:{value:"--",unit:"",label:""},C=this.band();return{on:this.on(),auto:this.auto(),speed:this.speed(),night:this.night(),lcdValue:t.value,lcdUnit:t.unit,lcdLabel:t.label,aqColor:C.color,aqLevel:Math.max(.12,C.level),dark:this.dark,finish:this._config?.finish??"white_silver"}}renderStage(){return SC(this.view(),this.uid)}renderOverlay(){let e=this.band(),t=this.pm25();return x`<div class="hero left">
      <div class="big" style="font-size:clamp(1.5rem, 7cqi, 2.3rem)">
        <span class="aq-dot" style="background:${e.color};color:${e.color}"></span>${e.label}
      </div>
      <div class="cap">Indoor air quality</div>
      ${t!==void 0?x`<div class="cap2">PM2.5 · ${this.fmt(t)} µg/m³</div>`:y}
    </div>`}wantsAnimation(){return this.on()||Math.abs(this.pose.value)>.5}onFrame(e){let t=this.on(),C=Math.min(350,this.span());if(t&&this.oscillating()){let V=11/Math.max(12,C/2);this.phase+=V*e,this.pose.value=C/2*Math.sin(this.phase)}else this.pose.step(0,e);Q6(this.renderRoot,this.pose.value),this.field&&this.updateAir(this.field,this.pose.value)}updated(e){super.updated(e),Q6(this.renderRoot,this.pose.value)}syncEffects(e){this.updateAir(e,this.pose.value);let t=this.pm25()??10,C=this.on(),V=this.dark,i=C?Math.min(9,.6+t/7)*(.5+this.speed()/12):0,o=(g2.top+g2.bottom)/2,a=(g2.bottom-g2.top)/2;for(let L of[-1,1])e.set(`dust${L}`,{kind:"dot",x:e3+L*(n7+70),y:o,spreadX:40,spreadY:a-4,rate:i,angle:L<0?0:Math.PI,cone:.3,speed:[16,30],life:[2.4,3.6],size:[1.3,.7],alpha:V?.6:.5,color:V?"196,184,166":"128,114,96",turbulence:5,fadeIn:.3,clip:L<0?[0,g2.top,e3-n7-1,g2.bottom-g2.top]:[e3+n7+1,g2.top,L7[0]-e3-n7,g2.bottom-g2.top]})}updateAir(e,t){let C=this.on(),V=t*Math.PI/180,i=Math.cos(V),o=Math.sin(V),a=this.speed(),L=this.back(),n=this.dark;ZC(t).forEach((s,M)=>{let l=`air${M}`;if(!C){e.set(l,null);return}let p=s.x<e3?-1:1,m=p*.6*Math.abs(i)+o*(L?-.45:1),u=Math.min(1.2,Math.max(.15,Math.abs(m)));e.set(l,{kind:"streak",x:s.x+p*2,y:(s.top+s.bottom)/2,spreadX:1.5,spreadY:(s.bottom-s.top)/2,rate:(2.5+a*1.5)*Math.min(1.4,Math.max(.25,Math.abs(m)/.6))*(L?.45:1),angle:m>=0?0:Math.PI,cone:.16,speed:[(38+a*8)*u,(58+a*11)*u],life:[.55,.95],size:[1.1,.4],alpha:(n?.2:.17)*(L?.6:1),color:n?"205,225,255":"92,124,176",drag:.5,turbulence:4,fadeIn:.3})})}renderControls(){let e=this.on(),t=(this.attr("fan","preset_modes")??["auto","manual"]).map(l=>l.toLowerCase()),C=[{value:"auto",label:"Auto",icon:t0},{value:"manual",label:"Manual",icon:p6}].filter(l=>t.includes(l.value)),V=this.num("fan","supported_features")??63,i=(V&2)===2,o=(V&4)===4,a=(this.attr("oscillation","options")??[]).filter(l=>/\d/.test(l)),L=this.pending("oscMode",this.st("oscillation")),n=this.night(),s=Number(this.pending("sleep",this.st("sleep_timer"))??0),M=this.st("monitoring")==="on";return x`
      ${C.length>1?x`<aa-segmented
            .options=${C}
            .value=${e?this.auto()?"auto":"manual":""}
            label="Mode"
            @value-changed=${l=>this.setPreset(l.detail.value)}
          ></aa-segmented>`:y}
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
          @value-changed=${l=>this.setSpeed(l.detail.value)}
        ></aa-slider>
      </div>
      ${i?x`<div class="row">
            <div class="row-head"><span>Oscillation</span><span class="val">${this.oscillating()?`${this.span()}\xB0`:"Off"}</span></div>
            <aa-segmented
              .options=${[{value:"off",label:"Off"},...a.map(l=>({value:l,label:l}))]}
              .value=${this.oscillating()?L??"":"off"}
              label="Oscillation"
              @value-changed=${l=>this.setOsc(l.detail.value)}
            ></aa-segmented>
          </div>`:y}
      <div class="chips">
        ${o?x`<button class="chip ${this.back()?"on":""}" @click=${()=>this.toggleDir()}
              title="Front airflow cools you; diffused airflow purifies without a breeze">
              ${F(this.back()?W3:b6)} Airflow
              <span class="state">${this.back()?"Diffused":"Front"}</span>
            </button>`:y}
        ${this.ent("night_mode")?x`<button class="chip ${n?"on":""}" @click=${()=>this.toggle("night_mode","night",n)}>
              ${F(X3)} Night mode <span class="state">${n?"On":"Off"}</span>
            </button>`:y}
        ${this.ent("sleep_timer")?x`<button class="chip ${s>0?"on":""}" @click=${()=>this.cycleSleep(s)} title="Tap to cycle">
              ${F(g5)} Sleep timer
              <span class="state">${s>0?s>=60?`${+(s/60).toFixed(1)} h`:`${s} min`:"Off"}</span>
            </button>`:y}
        ${this.ent("monitoring")?x`<button class="chip ${M?"on":""}" @click=${()=>this.toggle("monitoring","mon",M)}
              title="Keep sensing air quality while the fan is off">
              ${F(Z6)} Monitoring <span class="state">${M?"On":"Off"}</span>
            </button>`:y}
      </div>
      ${this.renderFilters()} ${this.renderHistory()}
    `}renderHistory(){let e=this.hist?.bars??[];if(!this.historyHours()||e.length<3)return y;let t=this.pm25();return x`<div class="history" @click=${()=>this.moreInfo(this.eid("pm25"))}>
      <div class="section-title">
        <span>PM2.5 · last ${this.historyHours()} h</span>
        ${t!==void 0?x`<span class="aside">now ${this.fmt(t)} µg/m³</span>`:y}
      </div>
      ${n0(e,"\xB5g/m\xB3",1)}
    </div>`}renderFilters(){let e=[["hepa","HEPA"],["carbon","Carbon"]].filter(([t])=>this.num(t)!==void 0);return e.length?x`<div class="filters">
      ${e.map(([t,C])=>{let V=this.num(t)??0;return x`<div class="filter" @click=${()=>this.moreInfo(this.eid(t))}>
          <span>${C} filter</span>
          <div class="bar"><i class=${V<=15?"low":""} style="width:${Math.max(2,Math.min(100,V))}%"></i></div>
          <b>${this.fmt(V)}%</b>
        </div>`})}
    </div>`:y}fanId(){return this.eid("fan")}setPreset(e){let t=this.fanId();t&&(this.setPending("preset",e),this.setPending("power",!0),this.call("fan","set_preset_mode",{entity_id:t,preset_mode:e}))}setSpeed(e){let t=this.fanId();if(!t)return;let C=e*10;this.setPending("pct",C),this.setPending("preset","manual"),this.setPending("power",!0),this.call("fan","set_percentage",{entity_id:t,percentage:C})}setOsc(e){let t=this.fanId();if(!t)return;if(e==="off"){this.setPending("osc",!1),this.call("fan","oscillate",{entity_id:t,oscillating:!1});return}this.setPending("osc",!0),this.setPending("oscMode",e);let C=this.eid("oscillation");C?this.call("select","select_option",{entity_id:C,option:e}):this.call("fan","oscillate",{entity_id:t,oscillating:!0})}toggleDir(){let e=this.fanId();if(!e)return;let t=this.back()?"forward":"reverse";this.setPending("dir",t),this.call("fan","set_direction",{entity_id:e,direction:t})}toggle(e,t,C){let V=this.eid(e);V&&(this.setPending(t,C?"off":"on"),this.call("switch",C?"turn_off":"turn_on",{entity_id:V}))}cycleSleep(e){let t=this.eid("sleep_timer");if(!t)return;let C=wC.findIndex(i=>i>e),V=C<0?0:wC[C];this.setPending("sleep",String(V)),this.call("number","set_value",{entity_id:t,value:V})}};M7.styles=[o1,s1,Y0,z`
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
    `];var lo="(?:_\\d+)?$",po=H=>new RegExp(`_${H}${lo}`);function J6(H,r){return Object.values(H.entities??{}).filter(e=>e.device_id===r&&H.states[e.entity_id]).map(e=>e.entity_id)}function n5(H,r,e){let t=po(e);return H.find(C=>C.startsWith(`${r}.`)&&t.test(C))}function e8(H){let r=new Set;for(let e of Object.values(H.entities??{}))e.platform==="ldata"&&e.device_id&&r.add(e.device_id);return[...r].filter(e=>{let t=H.devices?.[e];return!t||t.via_device_id?!1:J6(H,e).some(V=>/_frequency_leg_1(?:_\d+)?$/.test(V)||/_cloud_connected(?:_\d+)?$/.test(V))})}function RC(H,r){let e=H.devices?.[r],t=J6(H,r),C={deviceId:r,name:e?.name_by_user||e?.name||"Panel",powerSource:"none",breakers:[],daily:n5(t,"sensor","daily_consumption"),volts1:n5(t,"sensor","volts_leg_1"),volts2:n5(t,"sensor","volts_leg_2"),freq:n5(t,"sensor","frequency_leg_1"),watts1:n5(t,"sensor","watts_leg_1"),watts2:n5(t,"sensor","watts_leg_2")},V=t.find(i=>i.startsWith("sensor.")&&/_watts(?:_\d+)?$/.test(i)&&!/_leg_\d/.test(i));V&&(C.power=V,C.powerSource="panel");for(let i of Object.values(H.devices??{})){if(i.via_device_id!==r)continue;let o=J6(H,i.id),a=n5(o,"binary_sensor","status"),L=o.find(s=>s.startsWith("sensor.")&&/_watts(?:_\d+)?$/.test(s)),n=i.name_by_user||i.name||"";if(a){let s=H.states[a]?.attributes??{};C.breakers.push({deviceId:i.id,name:n,power:L,daily:n5(o,"sensor","daily_consumption"),status:a,state:n5(o,"sensor","breaker_state"),position:Number(s.position)||void 0,poles:Number(s.poles)||void 0,rating:Number(s.rating)||void 0})}else L&&/grid/i.test(n)&&(C.power=L,C.powerSource="ct",C.gridConsumption=o.find(s=>s.startsWith("sensor.")&&/_consumption(?:_\d+)?$/.test(s)&&!/daily/.test(s)))}return C}function t3(H,r){let e=new Set;for(let t of Object.values(H.entities??{}))t.platform==="national_grid_us"&&t.device_id&&e.add(t.device_id);return[...e].filter(t=>{let C=H.devices?.[t],V=`${C?.model??""} ${C?.name??""}`.toLowerCase();return!!C&&V.includes(r)&&V.includes("meter")})}function D4(H,r){return H.devices?.[r]?.identifiers?.find(([t])=>t==="national_grid_us")?.[1]}function l0(H,r){return`national_grid_us:${H}_${r}`.toLowerCase()}function E4(H,r){return H.devices?.[r]?.via_device_id??void 0}function I4(H){let r=/^(\d{4})-(\d{2})-(\d{2})/.exec(H??"");return r?`Read monthly \xB7 next read ${new Date(Number(r[1]),Number(r[2])-1,Number(r[3])).toLocaleDateString(void 0,{month:"short",day:"numeric"})}`:"Read monthly \xB7 usage from bills"}var z4=[460,300],r8={x:150,y:151},d1=128,t8=114;function l7(H,r,e=6){if(H===void 0||!Number.isFinite(H))return" ".repeat(e-1)+"-";let t=Math.abs(H).toFixed(r);t.replace(".","").length>e&&(t=Math.round(Math.abs(H)).toString().slice(-e));let V=t.replace(".","").length;return" ".repeat(Math.max(0,e-V))+t}function C8(H,r,e,t,C){let V=[],i=H,o=0;for(let a of(C+"X9Z2Q7").repeat(6)){let L=a.charCodeAt(0)+o++,n=.35+L%3*.32,s=.3+(L>>2)%3*.28;if(i+n>H+e)break;V.push(g`<rect x=${i.toFixed(2)} y=${r} width=${n.toFixed(2)} height=${t} />`),i+=n+s}return g`<g fill="#202224">${V}</g>`}function mo(H,r){let e=r8.x-60,t=r8.y-66,C=108,V=32,i="#1b1e19",o="rgba(20,24,18,0.07)";return g`
    <!-- raised bezel -->
    <rect x=${e-7} y=${t-6} width=${C+14} height=${V+12} rx="3" fill="#e9e9e5" />
    <rect x=${e-7} y=${t-6} width=${C+14} height=${V+12} rx="3" fill="none" stroke="#9c9e98" stroke-width="0.8" />
    <rect x=${e-5} y=${t+V+3.4} width=${C+10} height="1.6" fill="#000" opacity="0.08" />
    <rect x=${e-1.2} y=${t-1.2} width=${C+2.4} height=${V+2.4} rx="1.2" fill="#7c8077" />
    <rect x=${e} y=${t} width=${C} height=${V} rx="0.8" fill=${`url(#${r}-lcd)`} />
    <!-- item id -->
    ${a5(H.lcdId,e+4,t+4.5,4.2,7.6,{on:i,off:o,weight:.22,slant:.06},.35)}
    <!-- main register -->
    ${a5(H.lcdMain,e+17,t+4.5,9.4,17.5,{on:i,off:o,weight:.2,slant:.07},.3)}
    <text x=${e+92.5} y=${t+21.5} font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="5.6" fill=${i}>${H.lcdUnit}</text>
    <!-- energy-flow (virtual disk) indicator; segments lit per frame -->
    <g class="disk" transform=${`translate(${e+17} ${t+25.2})`}>
      ${Array.from({length:6},(a,L)=>g`<path class="dseg" d=${H.reverse?`M${L*6+4} 0 L${L*6} 1.8 L${L*6+4} 3.6 Z`:`M${L*6} 0 L${L*6+4} 1.8 L${L*6} 3.6 Z`}
        fill=${i} opacity="0.1" />`)}
    </g>
    <text x=${e+58} y=${t+28.6} font-family="Helvetica, Arial, sans-serif" font-size="3.4" font-weight="700" fill=${i} opacity=${H.reverse?1:.12}>REC</text>
    <text x=${e+67} y=${t+28.6} font-family="Helvetica, Arial, sans-serif" font-size="3.4" font-weight="700" fill=${i} opacity=${H.reverse?.12:1}>DEL</text>
    <!-- network signal -->
    <g transform=${`translate(${e+96} ${t+25})`} fill=${i}>
      <rect x="0" y="2.6" width="1.4" height="1.4" /><rect x="2.2" y="1.4" width="1.4" height="2.6" /><rect x="4.4" y="0" width="1.4" height="4" />
    </g>
    <!-- glass glare -->
    <path d=${`M${e} ${t} H${e+C} V${t+9} Q${e+C*.5} ${t+13} ${e} ${t+8} Z`} fill="#fff" opacity="0.13" />`}function PC(H,r){let e=o=>`${r}-${o}`,t=o=>`url(#${e(o)})`,{x:C,y:V}=r8,i="Helvetica, Arial, sans-serif";return x`<svg viewBox="0 0 ${z4[0]} ${z4[1]}" preserveAspectRatio="xMidYMid meet" role="img"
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
    <circle cx=${C+6} cy=${V+9} r=${d1+14} fill=${t("shadow")} />
    <!-- socket sealing ring -->
    <circle cx=${C} cy=${V} r=${d1+7} fill="none" stroke=${t("ring")} stroke-width="9" />
    <circle cx=${C} cy=${V} r=${d1+2.4} fill="#2a2d31" />
    <!-- clear cover: side wall seen towards the lower right -->
    <circle cx=${C+4} cy=${V+6} r=${d1-1} fill=${t("side")} />
    <!-- face plate -->
    <circle cx=${C} cy=${V} r=${t8+5} fill="#bfc0ba" />
    <circle cx=${C} cy=${V} r=${t8} fill=${t("face")} />
    <circle cx=${C} cy=${V} r=${t8-1} fill="none" stroke="#fff" stroke-opacity="0.6" stroke-width="1" />
    <!-- molded side ribs and mounting notches -->
    ${[-1,1].map(o=>g`<path d=${`M${C+o*96} ${V-50} Q${C+o*106} ${V} ${C+o*96} ${V+50}`} fill="none" stroke="#b9bab4" stroke-width="5" opacity="0.7" />`)}
    ${[[-62,-86],[62,-86],[-64,88],[66,86]].map(([o,a])=>g`<rect x=${C+o-3} y=${V+a-2} width="6" height="4" rx="1" fill="#2b2d30" opacity="0.75" transform=${`rotate(${Math.atan2(a,o)*57.3+90} ${C+o} ${V+a})`} />`)}
    <circle cx=${C-100} cy=${V-44} r="2" fill="#a9aaa4" />
    <circle cx=${C+101} cy=${V-43} r="2" fill="#a9aaa4" />
    <circle cx=${C} cy=${V+111} r="2" fill="#a9aaa4" />
    <g fill="#55585c"><rect x=${C-74} y=${V-84} width="1.3" height="5" /><rect x=${C-71} y=${V-84} width="1.3" height="5" /><rect x=${C-68} y=${V-84} width="1.3" height="5" /></g>

    <!-- nameplate label -->
    <g transform=${`translate(${C-45} ${V-97})`}>
      <rect width="90" height="17" rx="1.5" fill="#d6d7d3" stroke="#8b8d88" stroke-width="0.5" />
      <rect x="2.5" y="2.4" width="34" height="7.4" rx="0.8" fill="#1b1c1e" />
      <text x="19.5" y="8.4" text-anchor="middle" font-family=${i} font-weight="700" font-size="5.6" fill="#f4f4f2">Landis+Gyr</text>
      <text x="40" y="6.6" font-family=${i} font-weight="700" font-size="4" fill="#1b1c1e">REVELO® LTE-M</text>
      <text x="44" y="11.2" font-family=${i} font-size="3.6" fill="#1b1c1e">${H.meterNumber.slice(-8)}</text>
      ${C8(40,12.4,34,3,H.meterNumber)}
      <rect x="77" y="3" width="10" height="8" rx="1.6" fill="none" stroke="#1b1c1e" stroke-width="0.5" />
      <text x="82" y="8.6" text-anchor="middle" font-family=${i} font-weight="700" font-size="3.4" fill="#1b1c1e">Wi‑Fi</text>
      ${[0,1,2,3].map(o=>g`<rect x="3" y=${11.6+o*1.3} width=${o%2?26:31} height="0.5" fill="#3a3c3f" />`)}
    </g>

    ${mo(H,r)}

    <!-- tab slides -->
    ${[-1,1].map(o=>{let a=C+(o<0?-62:6),L=V-4;return g`<g>
        <path d=${`M${a} ${L-2.2} H${a+38} M${a} ${L+2.2} H${a+38}`} stroke="#6b6d6a" stroke-width="1.6" stroke-linecap="round" />
        <circle cx=${o<0?a+2:a+36} cy=${L} r="5.2" fill="#cfd0cb" stroke="#7d7f7b" stroke-width="0.8" />
        <circle cx=${o<0?a+1.4:a+35.4} cy=${L-1} r="2" fill="#fff" opacity="0.5" />
      </g>`})}
    <!-- optical port -->
    <g transform=${`translate(${C+52} ${V-10})`}>
      <rect x="-16" y="-15" width="32" height="30" rx="7" fill=${t("port")} stroke="#7b8188" stroke-width="0.8" />
      <rect x="-11" y="-6" width="22" height="12" rx="6" fill="#2d3034" />
      <rect x="-9" y="-4" width="18" height="8" rx="4" fill="#8e959c" />
      <rect x="-1" y="-4" width="2" height="8" fill="#3a3e43" />
      ${[[-12.5,-11.5],[12.5,-11.5],[-12.5,11.5],[12.5,11.5]].map(([o,a])=>g`<circle cx=${o} cy=${a} r="1.3" fill="#5a6066" />`)}
    </g>
    <!-- test LED and demand-reset button -->
    <g transform=${`translate(${C+84} ${V-18})`}>
      <circle r="6.4" fill="#d9dad5" stroke="#8a8c87" stroke-width="0.8" />
      <circle r="3.2" fill="#3b1a16" />
      <circle class="test-led" r="3.2" fill="#ff3b23" opacity="0" />
      <circle class="test-glow" r="11" fill=${t("led")} opacity="0" />
    </g>
    <circle cx=${C+88} cy=${V+8} r="6.6" fill="#d3d4cf" stroke="#8a8c87" stroke-width="0.8" />
    <circle cx=${C+87} cy=${V+6.6} r="3" fill="#fff" opacity="0.45" />

    <!-- type / rating text and meter id -->
    <g font-family=${i} fill="#1b1c1e">
      <text x=${C-52} y=${V+15} font-size="4.6" font-weight="700">Type E360</text>
      <text x=${C-22} y=${V+15.4} font-size="6.4" font-weight="700" letter-spacing="2.6">REVELO</text>
      <text x=${C+22} y=${V+15.4} font-size="6.4" font-weight="700">®-SD</text>
      <text x=${C-50} y=${V+23.5} font-size="4.6" font-weight="700" textLength="100" lengthAdjust="spacingAndGlyphs">${H.formLine}</text>
      ${C8(C-50,V+26,100,6,H.meterNumber+"A")}
      <text x=${C} y=${V+36} font-size="3.2" text-anchor="middle">*${H.meterNumber.padStart(10,"0")}000*</text>
      <text x=${C} y=${V+47.5} font-size="12" font-weight="700" text-anchor="middle" letter-spacing="0.4">${H.meterNumber}</text>
      <text x=${C} y=${V+56} font-size="5" font-weight="700" text-anchor="middle">Landis+Gyr</text>
      <text x=${C-50} y=${V+58} font-size="3.6">-412</text>
      <text x=${C-50} y=${V+62.5} font-size="3.6">0624</text>
      ${C8(C-34,V+58.5,66,4,H.meterNumber+"B")}
      <text x=${C} y=${V+68} font-size="4.2" text-anchor="middle" letter-spacing="0.6">${H.meterNumber.split("").reverse().join("").slice(0,9).replace(/(\d{3})(?=\d)/g,"$1 ")}</text>
    </g>

    <!-- clear polycarbonate cover -->
    <circle cx=${C} cy=${V} r=${d1} fill=${t("cover")} />
    <circle cx=${C} cy=${V} r=${d1} fill="none" stroke="#fff" stroke-opacity="0.55" stroke-width="1.4" />
    <circle cx=${C} cy=${V} r=${d1-6} fill="none" stroke="#fff" stroke-opacity="0.18" stroke-width="1" />
    <path d=${`M${C-d1*.86} ${V-d1*.32} A${d1} ${d1} 0 0 1 ${C+d1*.2} ${V-d1*.97}
      A${d1*.8} ${d1*.8} 0 0 0 ${C-d1*.86} ${V-d1*.32} Z`} fill=${t("glare")} />
    <path d=${`M${C+d1*.62} ${V+d1*.62} A${d1} ${d1} 0 0 1 ${C+d1*.12} ${V+d1*.93}`}
      fill="none" stroke="#fff" stroke-opacity="0.4" stroke-width="2.4" stroke-linecap="round" />
  </svg>`}function H8(H,r,e){let t=H.querySelectorAll(".dseg"),C=Math.floor(r*t.length)%Math.max(1,t.length);t.forEach((V,i)=>V.setAttribute("opacity",i===C?"1":i===(C+t.length-1)%t.length?"0.35":"0.1")),H.querySelector(".test-led")?.setAttribute("opacity",e.toFixed(3)),H.querySelector(".test-glow")?.setAttribute("opacity",(e*.9).toFixed(3))}var B2="1234567890",FC="demo_ng_electric",BC="demo_ng_gas",d7="demo_ng_account",N4="demo_ldata_panel",DC=.2911,W4=[["Furnace Blower",1,1,15,420],["Kitchen Fridge",2,1,20,150],["Heat Pump",3,2,40,1850],["Dishwasher",4,1,20,0],["Office",6,1,15,210],["Living Room",8,1,15,95],["Clothes Dryer",9,2,30,0],["Water Heater",10,2,30,0],["Basement Outlets",12,1,20,530]],V8=H=>H.toLowerCase().replace(/[^a-z0-9]+/g,"_");function G4(H="electric",r={}){let e=r.ami??!0,t=r.ldata??!0,C=r.vicare??"full",V=e?"AMI Smart Meter":"Standard Meter",i=X(d7,"National Grid","",`National Grid ${B2}`,{model:null,entry_type:"service",identifiers:[["national_grid_us",B2]]}),o=X(FC,"National Grid",`Electric ${V}`,`Electric Meter ${B2}-100`,{serial_number:"58213907",via_device_id:d7,identifiers:[["national_grid_us",`${B2}_100`]]}),a=X(BC,"National Grid",`Gas ${V}`,`Gas Meter ${B2}-200`,{serial_number:"03017744",via_device_id:d7,identifiers:[["national_grid_us",`${B2}_200`]]}),L=X(N4,"Leviton","DAU","Main Panel",{hw_version:"LDATA"}),n=X("demo_vicare","Viessmann","E3 Vitodens 100 0421","Vitodens 100",{serial_number:"7735400000000000"}),s=[{entity_id:"binary_sensor.vitodens_100_burner",state:"on",attributes:{friendly_name:"Vitodens 100 Burner",device_class:"running"},reg:{device_id:"demo_vicare",platform:"vicare",translation_key:"burner"}},{entity_id:"sensor.vitodens_100_burner_modulation",state:"46",attributes:{friendly_name:"Vitodens 100 Burner modulation",unit_of_measurement:"%",state_class:"measurement"},reg:{device_id:"demo_vicare",platform:"vicare",translation_key:"burner_modulation"}},{entity_id:"binary_sensor.vitodens_100_dhw_charging",state:"off",attributes:{friendly_name:"Vitodens 100 DHW charging",device_class:"running"},reg:{device_id:"demo_vicare",platform:"vicare",translation_key:"domestic_hot_water_charging"}},{entity_id:"sensor.vitodens_100_heating_gas_consumption_today",state:"4.6",attributes:{friendly_name:"Vitodens 100 Heating gas consumption today",unit_of_measurement:"m\xB3",device_class:"gas",state_class:"total_increasing"},reg:{device_id:"demo_vicare",platform:"vicare",translation_key:"gas_consumption_heating_today"}},{entity_id:"sensor.vitodens_100_dhw_gas_consumption_today",state:"0.8",attributes:{friendly_name:"Vitodens 100 DHW gas consumption today",unit_of_measurement:"m\xB3",device_class:"gas",state_class:"total_increasing"},reg:{device_id:"demo_vicare",platform:"vicare",translation_key:"hotwater_gas_consumption_today"}}],M=C==="none"?[]:C==="burner"?s.filter(A=>!A.entity_id.includes("gas_consumption")):s,l=W4.map(([A,c])=>X(`demo_breaker_${c}`,"Leviton","LB120-ST",A,{via_device_id:N4})),p=(A,c,b)=>{let S=b==="electric"?"kWh":"thm",Z=b==="electric"?"742":"78",_=b==="electric"?"213.48":"121.06",O=b==="electric"?"0.2877":"1.5521",P=b==="electric"?"23.9":"2.5";return[{entity_id:`sensor.${c}_last_billing_usage`,state:Z,attributes:{unit_of_measurement:S,device_class:"energy",friendly_name:"Last Billing Usage"},reg:{device_id:A,translation_key:"energy_usage"}},{entity_id:`sensor.${c}_last_billing_cost`,state:_,attributes:{unit_of_measurement:"USD",device_class:"monetary",friendly_name:"Last Billing Cost"},reg:{device_id:A,translation_key:"energy_cost"}},{entity_id:`sensor.${c}_avg_cost_per_unit`,state:O,attributes:{unit_of_measurement:`USD/${S}`,friendly_name:"Avg Cost per Unit"},reg:{device_id:A,translation_key:"cost_per_unit"}},{entity_id:`sensor.${c}_last_bill_avg_daily_usage`,state:P,attributes:{unit_of_measurement:S,device_class:"energy",friendly_name:"Last Bill Avg Daily Usage"},reg:{device_id:A,translation_key:"last_bill_avg_daily_usage"}},{entity_id:`binary_sensor.${c}_smart_meter`,state:e?"on":"off",attributes:{friendly_name:"Smart Meter"},reg:{device_id:A,translation_key:"has_smart_meter",entity_category:"diagnostic"}}]},m=[["watts","0","W","power"],["amps","0","A","current"],["watts_leg_1","0","W","power"],["watts_leg_2","0","W","power"],["volts_leg_1","121.4","V","voltage"],["volts_leg_2","120.9","V","voltage"],["frequency_leg_1","60.00","Hz","frequency"],["frequency_leg_2","60.00","Hz","frequency"],["daily_consumption","14.62","kWh","energy"]].map(([A,c,b,S])=>({entity_id:`sensor.main_panel_${A}`,state:c,attributes:{unit_of_measurement:b,device_class:S,friendly_name:`Main Panel ${A.replace(/_/g," ")}`},reg:{device_id:N4,translation_key:void 0}}));m.push({entity_id:"binary_sensor.main_panel_cloud_connected",state:"on",attributes:{device_class:"connectivity"},reg:{device_id:N4}}),m.push({entity_id:"sensor.main_panel_daily_consumption_cost",state:(14.62*DC).toFixed(2),attributes:{unit_of_measurement:"USD",device_class:"monetary",state_class:"total",friendly_name:"Main Panel daily consumption cost"},reg:{device_id:void 0,platform:"energy"}});for(let[A,c,b,S,Z]of W4){let _=V8(A),O=`demo_breaker_${c}`;m.push({entity_id:`binary_sensor.${_}_status`,state:"on",attributes:{friendly_name:`${A} Status`,position:c,poles:b,rating:S,model:"LB120-ST",leg:String(1+Math.floor((c-1)/2)%2)},reg:{device_id:O,entity_category:"diagnostic"}},{entity_id:`sensor.${_}_watts`,state:String(Z),attributes:{friendly_name:`${A} Watts`,unit_of_measurement:"W",device_class:"power"},reg:{device_id:O}},{entity_id:`sensor.${_}_daily_consumption`,state:(Z/400).toFixed(2),attributes:{friendly_name:`${A} Daily consumption`,unit_of_measurement:"kWh",device_class:"energy"},reg:{device_id:O}})}let u=[{entity_id:`sensor.national_grid_${B2}_current_bill`,state:"334.54",attributes:{unit_of_measurement:"USD",device_class:"monetary",due_date:i8(13),statement_date:i8(-8),status:"UNPAID",total_due:334.54},reg:{device_id:d7,translation_key:"current_bill_amount"}},{entity_id:`sensor.national_grid_${B2}_next_reading_date`,state:i8(21),attributes:{device_class:"date"},reg:{device_id:d7,translation_key:"next_reading_date",entity_category:"diagnostic"}}],h=[{entity_id:"climate.hallway_thermostat",state:"heat",attributes:{friendly_name:"Furnace",hvac_action:"heating",current_temperature:67.5,temperature:69,hvac_modes:["off","heat"]},reg:{device_id:"demo_thermostat",platform:"ecobee"}},...M,...p(FC,`electric_meter_${B2}_100`,"electric"),...p(BC,`gas_meter_${B2}_200`,"gas"),...u,...t?m:[]].map(A=>({...A,reg:{...A.reg}})),v=0;return{platform:"national_grid_us",device:H==="electric"?o:a,extraDevices:[i,H==="electric"?a:o,...t?[L,...l]:[],...C==="none"?[]:[n]],entities:h.map(A=>({...A,reg:{...A.reg,platform:A.reg?.platform??(A.entity_id.includes("main_panel")||W4.some(([c])=>A.entity_id.includes(V8(c)))?"ldata":"national_grid_us")}})),tick(A,c){v+=c;let b=v%65<40;A.set("climate.hallway_thermostat",void 0,{hvac_action:b?"heating":"idle"});let S=v%180>150,Z=b||S,_=Z?S?78:30+18*Math.sin(v/11)+8:0;if(A.set("binary_sensor.vitodens_100_burner",Z?"on":"off"),A.set("binary_sensor.vitodens_100_dhw_charging",S?"on":"off"),A.set("sensor.vitodens_100_burner_modulation",_.toFixed(0)),Z){let G=12e4*(_/100)/1037/35.3147/3600*c,U=S?"sensor.vitodens_100_dhw_gas_consumption_today":"sensor.vitodens_100_heating_gas_consumption_today";A.set(U,(Number(A.get(U)?.state??0)+G).toFixed(3))}let O=0,P=0,K=0;for(let[G,U,e1,,k]of W4){let I=V8(G),$=k;G==="Heat Pump"&&($=Math.sin(v/50)>-.2?1700+Math.sin(v/3)*120:0),G==="Kitchen Fridge"&&($=Math.sin(v/23)>0?145+Math.random()*10:4),G==="Clothes Dryer"&&($=Math.sin(v/37)>.55?5200+Math.random()*80:0),G==="Dishwasher"&&($=Math.sin(v/29+1)>.7?1150:2),G==="Furnace Blower"&&($=380+Math.sin(v/5)*30),G==="Office"&&($=190+Math.random()*40),A.set(`sensor.${I}_watts`,$.toFixed(0)),O+=$,e1===2?(P+=$/2,K+=$/2):Math.floor((U-1)/2)%2===0?P+=$:K+=$}A.set("sensor.main_panel_watts",O.toFixed(0)),A.set("sensor.main_panel_watts_leg_1",P.toFixed(0)),A.set("sensor.main_panel_watts_leg_2",K.toFixed(0)),A.set("sensor.main_panel_amps",(O/240).toFixed(1)),A.set("sensor.main_panel_volts_leg_1",(121.2+Math.sin(v/7)*.4).toFixed(1)),A.set("sensor.main_panel_volts_leg_2",(120.8+Math.cos(v/9)*.4).toFixed(1));let W=Number(A.get("sensor.main_panel_daily_consumption")?.state??0)+O*c/36e5;A.set("sensor.main_panel_daily_consumption",W.toFixed(2)),A.set("sensor.main_panel_daily_consumption_cost",(W*DC).toFixed(2))},ws(A,c){if(c.type!=="recorder/statistics_during_period")return;let b={},S=new Date(c.start_time).getTime(),Z=Math.max(1,Math.round((Date.now()-S)/864e5));for(let _ of c.statistic_ids)_.startsWith("national_grid_us:")&&e===_.includes("_billed_")?b[_]=[]:_.includes("_billed_")?b[_]=co(_,S):b[_]=Ao(_,S,Z);return b}}}function i8(H){return new Date(Date.now()+H*864e5).toISOString().slice(0,10)}function co(H,r){let e=H.includes("gas"),t=H.endsWith("_cost"),C=[],V=new Date;V.setHours(0,0,0,0),V.setDate(V.getDate()-9);for(let a=0;a<16;a++)C.unshift(new Date(V)),V=new Date(V),V.setDate(V.getDate()-[30,29,32,31][a%4]);let i=[],o=e?3810:41260;for(let a=0;a+1<C.length;a++){let L=C[a],n=C[a+1],s=Math.round((n.getTime()-L.getTime())/864e5),M=new Date((L.getTime()+n.getTime())/2),l=(1+Math.cos((M.getMonth()+M.getDate()/31-.5)/12*2*Math.PI))/2,p=e?.7+5.4*l:19+7*(1-l)*(1-l)+3*l,m=t?p*(e?1.55:.288):p;for(let u=0;u<s;u++){let f=new Date(L);f.setDate(f.getDate()+u),o+=m,f.getTime()>=r&&i.push({start:f.getTime(),end:f.getTime()+864e5,change:m,sum:o})}}return i}function Ao(H,r,e){let t=[];if(H.startsWith("sensor.vitodens_100_")){let a=H.includes("dhw"),L=new Date(r);L.setHours(0,0,0,0);let n=0;for(let s=0;s<e+1;s++){let M=new Date(L.getTime()+s*864e5);if(M.getTime()>Date.now())break;let l=Math.sin(M.getDate()*7.13)*4375.5453,p=l-Math.floor(l),m=a?.6+p*.7:4.2+p*7.5;M.toDateString()===new Date().toDateString()&&(m*=(new Date().getHours()+1)/24),n+=m,t.push({start:M.getTime(),end:M.getTime()+864e5,change:m,sum:n})}return t}let C=H.includes("gas"),V=H.includes("interval"),i=V?0:C?4122:45210,o=new Date(r);o.setHours(0,0,0,0);for(let a=0;a<e+1;a++){let L=new Date(o.getTime()+a*864e5),n=Math.floor((Date.now()-L.getTime())/864e5),s=n<2;if(V!==s||C&&s)continue;let M=Math.sin(L.getDate()*12.9898)*43758.5453,l=M-Math.floor(M),p=C?1.6+l*3.4+(L.getDay()%6===0?1:0):17+l*13+(L.getDay()%6===0?5:0);n===0&&(p*=(new Date().getHours()+new Date().getMinutes()/60)/24),i+=p,t.push({start:L.getTime(),end:L.getTime()+864e5,change:p,sum:i})}return t}var U4=()=>!1,d0=["national_grid_us"],p7=class extends C1{constructor(){super(...arguments);this.primaryRole="usage_bill";this.viewBox=z4;this.defaultName="Electric Meter";this.roleSpecs={usage_bill:{domains:["sensor"],keys:["energy_usage"],platforms:d0},cost_bill:{domains:["sensor"],keys:["energy_cost"],platforms:d0},rate:{domains:["sensor"],keys:["cost_per_unit"],platforms:d0},avg_daily:{domains:["sensor"],keys:["last_bill_avg_daily_usage"],platforms:d0},smart:{domains:["binary_sensor"],keys:["has_smart_meter"],platforms:d0},bill_amount:{domains:["sensor"],keys:["current_bill_amount"],platforms:d0},next_read:{domains:["sensor"],keys:["next_reading_date"],platforms:d0},power:{domains:["sensor"],filter:U4},daily:{domains:["sensor"],filter:U4},reading:{domains:["sensor"],filter:U4},cost_today:{domains:["sensor"],filter:U4}};this.statsAt=0;this.statsKey="";this.wh=0;this.pulseAt=0}static getConfigElement(){return document.createElement("revelo-meter-card-editor")}static getStubConfig(e){return e?.entities&&(t3(e,"electric").length||e8(e).length)?{}:{demo:!0}}getCardSize(){return 9}demoFixture(){return G4("electric")}hasPower(){return!1}defaultDevice(e){return t3(e,"electric")[0]}extraCandidates(e){let t=this.deviceId?E4(e,this.deviceId):void 0;return t?M2(e,t):[]}afterResolve(e){let t=this._config?.panel??e8(e)[0];if(this.panel=t?RC(e,t):void 0,!this.roles.cost_today){let C=this.eid("daily")??this.panel?.daily;C&&e.states[`${C}_cost`]&&(this.roles.cost_today=`${C}_cost`)}}isFound(){return!!(this.eid("usage_bill")||this.powerId()||this.eid("reading"))}extraWatched(){let e=this.panel;if(!e)return[];let t=[e.power,e.daily,e.volts1,e.volts2,e.freq,e.watts1,e.watts2,e.gridConsumption];for(let C of e.breakers)t.push(C.power);return t.filter(C=>!!C)}powerId(){return this.eid("power")??this.panel?.power}watts(e){if(!e)return;let t=this.h?.states[e];if(!t)return;let C=parseFloat(t.state);if(Number.isFinite(C))return t.attributes.unit_of_measurement==="kW"?C*1e3:C}val(e){if(!e)return;let t=parseFloat(this.h?.states[e]?.state??"");return Number.isFinite(t)?t:void 0}livePower(){return this.watts(this.powerId())}todayKwh(){return this.val(this.eid("daily")??this.panel?.daily)??this.usage?.days.at(-1)?.value}volts(){let e=this.val(this.panel?.volts1),t=this.val(this.panel?.volts2);return e!==void 0&&t!==void 0?e+t:e}liveDays(){let e=[...this.usage?.days??[]],t=this.val(this.eid("daily")??this.panel?.daily),C=e.findIndex(V=>V.day.toDateString()===new Date().toDateString());return t!==void 0&&C>=0&&this.usage?.source==="panel"&&(e[C]={...e[C],value:t}),e}register(){let e=this._config?.reading_offset??0,t=this.val(this.eid("reading"));if(t!==void 0)return t+e;let C=this._config?.meter_reading,V=this._config?.meter_reading_date,i=this.liveDays(),o=this.val(this.panel?.gridConsumption);return o!==void 0?a7(o,i,C,V,e):a7(this.usage?.register,i,C,V,e)}rate(){return this.num("rate")}money(e,t=2){if(e===void 0)return"\u2014";let C=this.h?.config.currency??"USD";try{return new Intl.NumberFormat(this.h?.locale?.language,{style:"currency",currency:C,maximumFractionDigits:t}).format(e)}catch{return`$${e.toFixed(t)}`}}willUpdate(e){super.willUpdate(e),this.maybeFetchStats()}async maybeFetchStats(){let e=this.h;if(!e)return;let t=o7(this._config?.meter_reading_date),C=Math.min(400,Math.max(this._config?.history_days??14,t?F4(t)+2:0,2)),V=this.deviceId?D4(e,this.deviceId):void 0,i=V?[l0(V,"electric_hourly_usage"),l0(V,"electric_interval_usage")]:[],o=V?l0(V,"electric_billed_usage"):void 0,a=this.panel?.daily,L=`${i.join()}|${a}|${C}`;if(L===this.statsKey&&Date.now()-this.statsAt<600*1e3)return;this.statsKey=L,this.statsAt=Date.now();let n=e.config.time_zone;try{if(i.length){let s=await d2(e,i,t2(C),"day",["change","sum"]);if(L!==this.statsKey)return;let M=i.map(l=>s[l]??[]);if(M.some(l=>l.length)){let l=(i7(M[0])??0)+(i7(M[1])??0);this.usage={days:X0(M,C,n),register:l||void 0,source:"National Grid"},this.bills=void 0,this.requestUpdate();return}}if(o){let s=await d2(e,[o],t2(399),"day",["change"]);if(L!==this.statsKey)return;let M=P4(s[o]??[],n);this.bills=M.length?M:void 0,this.requestUpdate()}if(a){let s=await d2(e,[a],t2(C),"day",["change"]);if(L!==this.statsKey)return;this.usage={days:X0([s[a]??[]],C,n),source:"panel"},this.requestUpdate()}}catch(s){console.debug("[animated-appliances] statistics unavailable",s)}}isOn(){return(this.livePower()??0)>0}standardMeter(){return this.st("smart")==="off"||!!this.bills&&this.usage?.source!=="National Grid"}statusText(){let e=this.livePower(),t=this.todayKwh(),C=[];return e!==void 0&&C.push(e<0?`Exporting ${this.fmt(-e/1e3,2)} kW`:`Using ${this.fmt(e/1e3,2)} kW now`),t!==void 0&&C.push(`${this.fmt(t,1)} kWh today`),C.length?C.join(" \xB7 "):this.standardMeter()?I4(this.st("next_read")):this.usage?`Usage via ${this.usage.source}`:"Waiting for data"}stats(){let e=[],t=this.todayKwh(),C=this.rate(),V=this.num("cost_today");if(t!==void 0)e.push({key:"today",icon:H5,label:"Today",value:this.fmt(t,1),unit:"kWh",sub:V!==void 0?this.money(V):C!==void 0?`\u2248 ${this.money(t*C)}`:void 0,entity:this.eid("daily")??this.panel?.daily});else if(this.standardMeter()){let a=this.num("avg_daily")??(this.bills?.at(-1)?this.bills.at(-1).value/this.bills.at(-1).days:void 0);a!==void 0&&a>0&&e.push({key:"avg",icon:H5,label:"Average day",value:this.fmt(a,1),unit:"kWh",sub:C!==void 0?`\u2248 ${this.money(a*C)} \xB7 last bill`:"Last bill",entity:this.eid("avg_daily")})}let i=this.ent("bill_amount");if(i){let a=i.attributes.due_date?new Date(`${i.attributes.due_date}T12:00:00`):void 0;e.push({key:"bill",icon:U3,label:"Current bill",value:this.money(this.num("bill_amount"),0),sub:a?`${i.attributes.status==="PAID"?"Paid":"Due"} ${a.toLocaleDateString(void 0,{month:"short",day:"numeric"})}`:void 0,entity:i.entity_id})}this.ent("usage_bill")&&e.push({key:"last",icon:G3,label:"Last bill",value:this.fmt(this.num("usage_bill")),unit:"kWh",sub:this.ent("cost_bill")?this.money(this.num("cost_bill")):void 0,entity:this.eid("usage_bill")}),C!==void 0&&e.push({key:"rate",icon:C0,label:"Rate",value:`${this.fmt(C*100,1)}\xA2`,unit:"/kWh",entity:this.eid("rate")});let o=this.volts();return o!==void 0&&e.length<4&&e.push({key:"v",icon:Q3,label:"Service",value:this.fmt(o,0),unit:"V",sub:this.panel?.freq?`${this.fmt(this.val(this.panel.freq),2)} Hz`:void 0}),e}lcdScreens(){let e=[],t=this.register();t!==void 0&&e.push({id:"01",main:l7(Math.floor(t),0),unit:"kWh"});let C=this.livePower();C!==void 0&&e.push({id:"02",main:l7(Math.abs(C)/1e3,3),unit:"kW"});let V=this.volts();V!==void 0&&e.push({id:"03",main:l7(V,1),unit:"V"});let i=this.val(this.panel?.freq);return i!==void 0&&e.push({id:"04",main:l7(i,2),unit:"Hz"}),e.length||e.push({id:"88",main:"888888",unit:""}),e}view(){let e=this.lcdScreens(),t=e[Math.floor(Date.now()/5e3)%e.length],C=this.deviceId?this.h?.devices?.[this.deviceId]?.serial_number:void 0;return{lcdMain:t.main,lcdId:t.id,lcdUnit:t.unit,reverse:(this.livePower()??0)<0,meterNumber:(C??"00000000").replace(/\D/g,"").slice(-8).padStart(8,"0"),formLine:"CL200 FORM 2S 240V 3W 60Hz TA=30 Kh 1.0 Kt 1",dark:this.dark}}renderStage(){return PC(this.view(),this.uid)}renderOverlay(){let e=this.livePower(),t=this.watts(this.panel?.watts1),C=this.watts(this.panel?.watts2),V=(t??0)+(C??0);return x`<div class="hero right" style="top:24%;max-width:34%">
      <div class="big">${e!==void 0?this.fmt(Math.abs(e)/1e3,2):"\u2014"}<span class="u">kW</span></div>
      <div class="cap">${e!==void 0&&e<0?"Exporting now":"Live demand"}</div>
      ${t!==void 0&&C!==void 0&&V>0?x`<div class="cap2">L1 ${this.fmt(t/1e3,2)} · L2 ${this.fmt(C/1e3,2)}</div>
            <div class="legs" style="width:120px" title="Leg balance">
              <div class="l" style="flex-grow:${t}"></div><div class="l l2" style="flex-grow:${C}"></div>
            </div>`:y}
    </div>`}wantsAnimation(){return Math.abs(this.livePower()??0)>.5}onFrame(e,t){let C=this._config?.kh??1,V=Math.abs(this.livePower()??0);for(this.wh+=V*e/3600;this.wh>=C;)this.wh-=C,this.pulseAt=t;let i=Math.max(0,1-(t-this.pulseAt)/110);H8(this.renderRoot,this.wh/C,i)}updated(e){super.updated(e),H8(this.renderRoot,this.wh/(this._config?.kh??1),0)}connectedCallback(){super.connectedCallback(),this.lcdTimer??=setInterval(()=>this._visible&&this.bump(),5e3)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.lcdTimer),this.lcdTimer=void 0}renderControls(){return x`${this.renderCircuits()}${this.renderHistory()}`}renderCircuits(){let e=this._config?.circuits??6,t=this.panel;if(!t||!e)return y;let C=t.breakers.map(o=>({b:o,w:this.watts(o.power)??0})).filter(o=>o.b.power).sort((o,a)=>Math.abs(a.w)-Math.abs(o.w)).slice(0,e);if(!C.length)return y;let V=Math.max(...C.map(o=>Math.abs(o.w)),1),i=this.volts();return x`<div>
      <div class="section-title">
        <span>Circuits now</span>
        <span class="aside">${t.name}${i!==void 0?` \xB7 ${this.fmt(i,0)} V`:""}</span>
      </div>
      <div class="circuits">
        ${C.map(({b:o,w:a})=>x`<div class="circuit" @click=${()=>this.moreInfo(o.power)} title=${o.name}>
            <span class="n">${o.name}${o.position?x`<small>#${o.position}${o.poles===2?`/${o.position+2}`:""}</small>`:y}</span>
            <div class="track"><i style="width:${(Math.abs(a)/V*100).toFixed(1)}%"></i></div>
            <span class="w">${Math.abs(a)>=1e3?`${this.fmt(a/1e3,2)} kW`:`${this.fmt(a)} W`}</span>
          </div>`)}
      </div>
    </div>`}renderHistory(){let e=this._config?.history_days??14;if(!e)return y;if(!this.usage?.days.length)return this.bills?R4(this.bills,"kWh"):y;let t=new Date().toDateString(),C=this.val(this.eid("daily")??this.panel?.daily),V=this.usage.days.slice(-e).map(i=>{let o=i.day.toDateString()===t,a=o&&C!==void 0?C:i.value;return{label:i.day.toLocaleDateString(void 0,{weekday:"narrow"}),value:a,highlight:o,partial:o,title:`${i.day.toLocaleDateString(void 0,{weekday:"short",month:"short",day:"numeric"})}: ${a.toFixed(1)} kWh`}});return x`<div>
      <div class="section-title"><span>Last ${e} days</span><span class="aside">kWh · ${this.usage.source}</span></div>
      ${n0(V,"kWh")}
    </div>`}};p7.styles=[o1,s1,Y0,z`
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
    `];var EC={w:2214,h:1652},q4=[460,340],o8=.19,uo=160-1120*o8,ho=325-1600*o8,NC=612,D2=33,WC=[990,1065,1140,1213],fo=[1e5,1e4,1e3,100],GC=[!1,!0,!1,!0],UC=(H,r)=>(GC[r]?1:-1)*(H/fo[r]%10)*36,_5={half:{x:968,y:708},two:{x:1050,y:708}},p0=30,C2="Helvetica, Arial, sans-serif";function vo(H,r,e,t,C,V){let i=[];for(let a=0;a<10;a++){let L=((C?a:-a)*36-90)*(Math.PI/180),n=r+Math.cos(L)*(D2-9.5),s=e+Math.sin(L)*(D2-9.5);i.push(g`<text x=${n.toFixed(1)} y=${(s+4).toFixed(1)} font-size="11" text-anchor="middle" fill="#2a2d30" font-family=${C2}>${a}</text>`),i.push(g`<line x1=${(r+Math.cos(L)*(D2-3.5)).toFixed(1)} y1=${(e+Math.sin(L)*(D2-3.5)).toFixed(1)}
      x2=${(r+Math.cos(L)*D2).toFixed(1)} y2=${(e+Math.sin(L)*D2).toFixed(1)} stroke="#2a2d30" stroke-width="1.4" />`)}let o=t===void 0?0:UC(t,H);return g`<g>
    <circle cx=${r} cy=${e} r=${D2} fill="none" stroke="#2a2d30" stroke-opacity="0.45" stroke-width="1.6" />
    ${i}
    <g class=${`hand-d${H}`} transform=${`rotate(${o.toFixed(2)} ${r} ${e})`}>
      <path d=${`M${r-4} ${e+7} L${r-1.2} ${e-D2+7} L${r+1.2} ${e-D2+7} L${r+4} ${e+7} Z`} fill="#111315" />
    </g>
    <circle cx=${r} cy=${e} r="6.5" fill="#111315" />
    <text x=${r} y=${e-D2-8} font-size="11.5" text-anchor="middle" fill="#2a2d30" font-family=${C2} letter-spacing="0.3">${V}</text>
  </g>`}function IC(H,r,e,t){let C=[];for(let V=0;V<20;V++){let i=(V*18-90)*(Math.PI/180),o=V%5===0;C.push(g`<line x1=${(H+Math.cos(i)*(p0-(o?9:5))).toFixed(1)} y1=${(r+Math.sin(i)*(p0-(o?9:5))).toFixed(1)}
      x2=${(H+Math.cos(i)*p0).toFixed(1)} y2=${(r+Math.sin(i)*p0).toFixed(1)} stroke="#2a2d30" stroke-width="1.3" />`)}return g`<g>
    <circle cx=${H} cy=${r} r=${p0} fill="none" stroke="#2a2d30" stroke-opacity="0.5" stroke-width="1.4" />
    ${C}
    <g class=${e} transform=${`rotate(0 ${H} ${r})`}>
      <path d=${`M${H-3.4} ${r+6} L${H} ${r-p0+6} L${H+3.4} ${r+6} Z`} fill="#111315" />
    </g>
    <circle cx=${H} cy=${r} r="5" fill="#111315" />
    <text x=${H} y=${r+p0+14} font-size="10" text-anchor="middle" fill="#2a2d30" font-family=${C2}>${t}</text>
  </g>`}function m0(H,r,e=15){return g`<g>
    <circle cx=${H} cy=${r} r=${e} fill="#2f3638" />
    <circle cx=${H-e*.25} cy=${r-e*.25} r=${e*.8} fill="#4a5457" />
    <path d=${`M${H-e*.55} ${r} H${H+e*.55} M${H} ${r-e*.55} V${r+e*.55}`} stroke="#1c2122" stroke-width=${e*.22} stroke-linecap="round" />
  </g>`}function zC(H,r){let e=t=>`url(#${r}-${t})`;return g`<g>
    <!-- service pipe and swivel nut -->
    <rect x=${H-42} y="-220" width="84" height="370" fill=${e("pipe")} />
    <rect x=${H-42} y="-40" width="84" height="10" fill="#000" opacity="0.25" />
    <path d=${`M${H-70} 150 H${H+70} L${H+80} 180 L${H+70} 210 H${H-70} L${H-80} 180 Z`} fill=${e("nut")} stroke="#4c5357" stroke-width="2" />
    <path d=${`M${H-28} 150 V210 M${H+28} 150 V210`} stroke="#ffffff" stroke-opacity="0.35" stroke-width="3" />
    <!-- threaded spud on top of the hub boss -->
    <rect x=${H-54} y="210" width="108" height="36" fill=${e("nut")} />
    ${[0,1,2].map(t=>g`<rect x=${H-54} y=${216+t*9} width="108" height="3" fill="#000" opacity="0.18" />`)}
    <!-- hub boss, cast as part of the top cover's side lobe -->
    <path d=${`M${H-88} 252 H${H+88} V320 H${H-88} Z`} fill=${e("paintH")} />
    <ellipse cx=${H} cy="252" rx="88" ry="11" fill="#86939a" />
    <ellipse cx=${H} cy="250" rx="56" ry="7" fill="#000" opacity="0.2" />
  </g>`}function qC(H,r){let e=n=>`${r}-${n}`,t=n=>`url(#${e(n)})`,C=H.cubicFeet,V=["1,000,000","100,000","10,000","1,000"],i=`M780 800 Q728 800 718 852 C700 950 690 1150 692 1300 C694 1450 722 1562 832 1594
    H1410 C1522 1562 1548 1450 1550 1300 C1552 1150 1542 950 1524 852 Q1512 800 1462 800 Z`,o=`M770 788 Q714 788 704 846 C684 950 674 1150 676 1302 C678 1462 708 1578 828 1610
    H1414 C1536 1578 1564 1462 1566 1302 C1568 1150 1558 950 1538 846 Q1526 788 1472 788 Z`,a="M776 490 V372 Q776 296 852 296 H1414 Q1490 296 1490 372 V490 Z",L=g`
    <ellipse cx="1120" cy="1618" rx="560" ry="40" fill=${t("shadow")} />
    ${zC(848,r)} ${zC(1392,r)}

    <!-- top cover: three rounded lobes split by two shallow grooves -->
    <path d=${a} fill=${t("paintH")} />
    <path d=${a} fill=${t("paintV")} />
    <path d=${a} fill=${t("lobes")} />
    <path d="M938 316 Q946 306 954 316 V488 H938 Z" fill="#000" opacity="0.22" />
    <path d="M1284 316 Q1292 306 1300 316 V488 H1284 Z" fill="#000" opacity="0.22" />
    <path d="M956 318 V486 M1302 318 V486" stroke="#fff" stroke-opacity="0.18" stroke-width="4" />
    <path d="M820 308 Q846 298 900 300 M990 300 H1250 M1338 300 Q1390 298 1440 308" stroke="#fff" stroke-opacity="0.4" stroke-width="5" stroke-linecap="round" />

    <!-- flange where the top cover bolts to the case -->
    <rect x="742" y="470" width="756" height="36" rx="8" fill=${t("paintH")} />
    <path d="M748 474 H1492" stroke="#fff" stroke-opacity="0.25" stroke-width="3" />
    <path d="M748 504 H1492" stroke="#000" stroke-opacity="0.3" stroke-width="3" />
    ${m0(975,462,12)} ${m0(1278,462,12)}

    <!-- waist holding the index -->
    <path d="M772 506 H1478 V800 H772 Z" fill=${t("paintH")} />
    <path d="M772 506 H1478 V800 H772 Z" fill="#000" opacity="0.08" />
    <path d="M820 540 H886 V760 H820 Q808 650 820 540 Z" fill="#000" opacity="0.12" />
    <path d="M1314 540 H1380 Q1392 650 1380 760 H1314 Z" fill="#000" opacity="0.12" />

    <!-- case lip and front cover -->
    <path d=${o} fill="#3b4447" />
    <path d=${i} fill=${t("paintH")} />
    <path d=${i} fill=${t("paintV")} />
    <path d=${i} fill=${t("gloss")} />
    ${[[930,802],[1310,802],[722,1016],[1517,1016],[702,1380],[1532,1380],[936,1556],[1302,1556]].map(([n,s])=>m0(n,s))}

    <!-- raised badge with the nameplate -->
    <rect x="815" y="885" width="312" height="338" rx="26" fill="#fff" opacity="0.06" />
    <rect x="815" y="885" width="312" height="338" rx="26" fill="none" stroke="#000" stroke-opacity="0.25" stroke-width="3" />
    <path d="M840 888 H1100" stroke="#fff" stroke-opacity="0.2" stroke-width="3" />
    <circle cx="848" cy="1128" r="5" fill="#1d2224" /><circle cx="1100" cy="1128" r="5" fill="#1d2224" />
    <g>
      <rect x="830" y="904" width="286" height="146" rx="10" fill="#c4cac9" />
      <path d="M840 904 H1106 Q1116 904 1116 914 V986 H830 V914 Q830 904 840 904 Z" fill="#203f8c" />
      <text x="846" y="944" font-family=${C2} font-weight="800" font-size="30" fill="#f2f5fa">AC-250</text>
      <text x="972" y="944" font-family=${C2} font-weight="800" font-size="25" fill="#f2f5fa">MAOP 5 PSI</text>
      <text x="972" y="964" font-family=${C2} font-weight="700" font-size="11" fill="#dfe6f2">250 C.F.H. @ 1/2" DIFF.</text>
      <text x="972" y="980" font-family=${C2} font-weight="700" font-size="11" fill="#dfe6f2">ANSI CLASS 250</text>
      <text x="846" y="976" font-family=${C2} font-weight="700" font-size="13" fill="#dfe6f2">American Meter</text>
      <circle cx="846" cy="1002" r="6" fill="#8d9493" /><circle cx="1100" cy="1002" r="6" fill="#8d9493" />
      <text x="973" y="1036" text-anchor="middle" font-family=${C2} font-weight="700" font-size="34" letter-spacing="3"
        fill="#aab1b0" stroke="#7f8786" stroke-width="0.8">${H.serial}</text>
    </g>

    <!-- index: chrome frame, dial face and clear cover -->
    ${H.ert?g`<g>
          <rect x="866" y="494" width="468" height="300" rx="26" fill="#40474c" />
          <rect x="866" y="494" width="468" height="300" rx="26" fill="none" stroke="#5f686e" stroke-width="3" />
          <rect x="1010" y="772" width="180" height="18" rx="3" fill="#eceeed" />
          <text x="1018" y="786" font-family=${C2} font-weight="800" font-size="13" fill="#1d2023">ERT</text>
          <g fill="#1d2023">${Array.from({length:26},(n,s)=>g`<rect x=${1052+s*5} y="775" width=${s%3?2:3} height="12" />`)}</g>
        </g>`:null}
    <rect x="885" y="510" width="430" height="262" rx="16" fill=${t("chrome")} />
    <rect x="885" y="510" width="430" height="262" rx="16" fill="none" stroke="#6e7472" stroke-width="2" />
    <rect x="905" y="530" width="395" height="222" rx="6" fill="#e3e8e7" />
    <text x="924" y="552" font-family=${C2} font-size="10" fill="#555b5a">8424</text>
    <text x="1288" y="552" text-anchor="end" font-family=${C2} font-size="10" fill="#555b5a">CU FT PER REV</text>
    ${WC.map((n,s)=>vo(s,n,NC,C,GC[s],V[s]))}
    ${IC(_5.half.x,_5.half.y,"hand-half","\xBD CU FT")}
    ${IC(_5.two.x,_5.two.y,"hand-two","2 CU FT")}
    <text x="1182" y="702" text-anchor="middle" font-family=${C2} font-size="27" fill="#3a3f42">CUBIC</text>
    <text x="1182" y="731" text-anchor="middle" font-family=${C2} font-size="27" fill="#3a3f42">FEET</text>
    ${m0(927,690,8)} ${m0(1285,690,8)}
    <rect x="905" y="530" width="395" height="222" rx="6" fill=${t("glass")} />
    <rect x="890" y="514" width="420" height="254" rx="14" fill="none" stroke="#ffffff" stroke-opacity="0.55" stroke-width="3" />

    <!-- tamper seals -->
    <circle cx="845" cy="695" r="23" fill="#b3261e" /><circle cx="838" cy="688" r="9" fill="#ff8a80" opacity="0.55" />
    <circle cx="1355" cy="576" r="23" fill="#b3261e" /><circle cx="1348" cy="569" r="9" fill="#ff8a80" opacity="0.55" />
    ${m0(845,585,10)} ${m0(1355,690,10)}
  `;return x`<svg viewBox=${H.trace?`0 0 ${EC.w} ${EC.h}`:`0 0 ${q4[0]} ${q4[1]}`}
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
    ${H.trace?L:g`<g transform=${`translate(${uo} ${ho}) scale(${o8})`}>${L}</g>`}
  </svg>`}function a8(H,r,e=1){for(let t=0;t<4;t++){let C=H.querySelector(`.hand-d${t}`);C&&(C.setAttribute("transform",`rotate(${UC(r,t).toFixed(2)} ${WC[t]} ${NC})`),C.setAttribute("opacity",e.toFixed(3)))}}function L8(H,r,e){H.querySelector(".hand-half")?.setAttribute("transform",`rotate(${r.toFixed(2)} ${_5.half.x} ${_5.half.y})`),H.querySelector(".hand-two")?.setAttribute("transform",`rotate(${e.toFixed(2)} ${_5.two.x} ${_5.two.y})`)}var xo=6e4,C3=280,c0=["national_grid_us"],r3=["vicare"],KC=()=>!1,go=29.3071,jC=35.3147,m7=class extends C1{constructor(){super(...arguments);this.primaryRole="usage_bill";this.viewBox=q4;this.defaultName="Gas Meter";this.roleSpecs={usage_bill:{domains:["sensor"],keys:["energy_usage"],platforms:c0},cost_bill:{domains:["sensor"],keys:["energy_cost"],platforms:c0},rate:{domains:["sensor"],keys:["cost_per_unit"],platforms:c0},avg_daily:{domains:["sensor"],keys:["last_bill_avg_daily_usage"],platforms:c0},smart:{domains:["binary_sensor"],keys:["has_smart_meter"],platforms:c0},bill_amount:{domains:["sensor"],keys:["current_bill_amount"],platforms:c0},next_read:{domains:["sensor"],keys:["next_reading_date"],platforms:c0},reading:{domains:["sensor"],filter:KC},flow:{domains:["sensor"],filter:KC},burner:{domains:["binary_sensor"],keys:["burner"],platforms:r3},modulation:{domains:["sensor"],keys:["burner_modulation"],platforms:r3},dhw_charging:{domains:["binary_sensor"],keys:["domestic_hot_water_charging"],platforms:r3},gas_total_today:{domains:["sensor"],keys:["gas_consumption_total_today"],platforms:r3},gas_heating_today:{domains:["sensor"],keys:["gas_summary_consumption_heating_currentday","gas_consumption_heating_today"],platforms:r3},gas_dhw_today:{domains:["sensor"],keys:["hotwater_gas_summary_consumption_heating_currentday","hotwater_gas_consumption_today"],platforms:r3}};this.statsKey="";this.statsAt=0;this.halfDeg=0;this.twoDeg=0;this.baseAt=0;this.replayDue=!1;this.replayedOnce=!1;this.replayLabel=""}static getConfigElement(){return document.createElement("ac250-gas-meter-card-editor")}static getStubConfig(e){return e?.entities&&(t3(e,"gas").length||QC(e).length)?{}:{demo:!0}}getCardSize(){return 8}demoFixture(){return G4("gas")}hasPower(){return!1}defaultDevice(e){return t3(e,"gas")[0]}extraCandidates(e){let t=[],C=this.deviceId?E4(e,this.deviceId):void 0;C&&t.push(...M2(e,C));let V=this._config?.boiler??QC(e)[0];return V&&V!==this.deviceId&&t.push(...M2(e,V)),t}isFound(){return!!(this.eid("usage_bill")||this.eid("reading")||this.eid("burner")||this.todayEntities().length||this.days)}extraWatched(){return this._config?.burners??[]}factor(){return this._config?.therm_factor??1.037}toTherms(e,t){let C=String(t??"").toLowerCase();return C.includes("kwh")?e/go:C.includes("m\xB3")||C.includes("m3")?e*jC/100*this.factor():C.includes("ccf")?e*this.factor():C.includes("ft")?e/100*this.factor():e}todayEntities(){let e=this.ent("gas_total_today");return e?[e]:[this.ent("gas_heating_today"),this.ent("gas_dhw_today")].filter(t=>!!t)}boilerToday(){let e=this.todayEntities().filter(V=>Number.isFinite(parseFloat(V.state)));if(!e.length)return;let t=String(e[0].attributes.unit_of_measurement??"m\xB3"),C=e.reduce((V,i)=>V+parseFloat(i.state),0);return{therms:e.reduce((V,i)=>V+this.toTherms(parseFloat(i.state),i.attributes.unit_of_measurement),0),native:C,unit:t}}cubicFeet(){let e=this.ent("reading"),t=this._config?.reading_offset??0;if(e){let a=parseFloat(e.state);return Number.isFinite(a)?(this.toTherms(a,e.attributes.unit_of_measurement)/this.factor()+t)*100:void 0}let C=this.liveDays(),V=C.map(a=>({day:a.day,value:a.value/this.factor()})),i;if(this.ngTherms!==void 0){let a=C.filter(L=>this.ngLastDay&&L.day>this.ngLastDay&&L.source==="vicare").reduce((L,n)=>L+n.value,0);i=(this.ngTherms+a)/this.factor()}let o=a7(i,V,this._config?.meter_reading,this._config?.meter_reading_date,t);return o===void 0?void 0:o*100}burning(){let e=this.h;return e?(this._config?.burners??[]).map(t=>e.states[t]).filter(t=>{if(!t)return!1;let C=t.entity_id.split(".")[0];return C==="climate"?["heating","preheating"].includes(String(t.attributes.hvac_action)):C==="water_heater"?/heat/.test(String(t.attributes.current_operation??t.state)):t.state==="on"||t.state==="heating"}):[]}flow(){let e=this.ent("flow");if(e){let C=parseFloat(e.state);if(Number.isFinite(C)){let V=String(e.attributes.unit_of_measurement??"").toLowerCase();return{cfh:V.includes("m\xB3")||V.includes("m3")?C*jC:C,source:"sensor"}}}if(this.ent("burner")){let C=this.isTrue("burner"),V=this.num("modulation"),i=(this._config?.boiler_input??12e4)/(this.factor()*1e3);return{cfh:C?i*(V!==void 0?Math.max(V,8)/100:.6):0,source:"boiler",modulation:C?V:0}}if(this._config?.burners?.length)return{cfh:this.burning().length*(this._config.burner_cfh??60),source:"burner"};let t=this.lastCompleteDay()?.value??this.averageDay();return t?{cfh:t/this.factor()*100/24,source:"average"}:{cfh:0,source:"none"}}lastCompleteDay(){let e=new Date().toDateString();return(this.days??[]).filter(t=>(t.source==="ng"||t.source==="vicare")&&t.day.toDateString()!==e).at(-1)}standardMeter(){return this.st("smart")==="off"||!!this.bills&&!this.days?.some(e=>e.source==="ng")}averageDay(){let e=this.num("avg_daily");if(e!==void 0&&e>0)return this.toTherms(e,this.attr("avg_daily","unit_of_measurement"));let t=this.bills?.at(-1);return t&&t.days?t.value/t.days:void 0}money(e){if(e===void 0)return"\u2014";try{return new Intl.NumberFormat(this.h?.locale?.language,{style:"currency",currency:this.h?.config.currency??"USD"}).format(e)}catch{return`$${e.toFixed(2)}`}}willUpdate(e){super.willUpdate(e),this.maybeFetch()}async maybeFetch(){let e=this.h;if(!e)return;let t=this.deviceId?D4(e,this.deviceId):void 0,C=t?[l0(t,"gas_hourly_usage"),l0(t,"gas_billed_usage")]:[],V=this.todayEntities().map(L=>L.entity_id);if(!C.length&&!V.length)return;let i=o7(this._config?.meter_reading_date),o=Math.min(400,Math.max(this._config?.history_days??14,i?F4(i)+2:0,3,this.st("smart")==="off"?70:0)),a=`${C.join()}|${V.join()}|${o}`;if(!(a===this.statsKey&&Date.now()-this.statsAt<900*1e3)){this.statsKey=a,this.statsAt=Date.now();try{let L=await d2(e,[...C,...V],t2(o),"day",["change","sum"]);if(a!==this.statsKey)return;let n=e.config.time_zone,s=C.length?L[C[0]]??[]:[],M=s.length?s:C.length?L[C[1]]??[]:[],l=s.length?"ng":"bill";if(!s.length&&C.length){let v=await d2(e,[C[1]],t2(399),"day",["change"]);if(a!==this.statsKey)return;let A=P4(v[C[1]]??[],n);this.bills=A.length?A:void 0}else this.bills=void 0;let p=X0([M],o,n),m=new Set(M.map(v=>S5(v.start,n).toDateString())),u=V.map(v=>{let A=e.states[v]?.attributes.unit_of_measurement;return X0([L[v]??[]],o,n).map(c=>({day:c.day,value:this.toTherms(c.value,A)}))}),f=new Set(V.flatMap(v=>(L[v]??[]).map(A=>S5(A.start,n).toDateString())));this.days=p.map((v,A)=>{let c=v.day.toDateString();return m.has(c)?{day:v.day,value:v.value,source:l}:f.has(c)?{day:v.day,value:u.reduce((b,S)=>b+S[A].value,0),source:"vicare"}:{day:v.day,value:0,source:"none"}}),this.ngTherms=i7(M);let h=M.at(-1);this.ngLastDay=h?S5(h.start,n):void 0,this.requestUpdate()}catch(L){console.debug("[animated-appliances] gas statistics unavailable",L)}}}liveDays(){let e=[...this.days??[]],t=this.boilerToday(),C=new Date().toDateString(),V=e.findIndex(i=>i.day.toDateString()===C);return t&&V>=0&&e[V].source!=="ng"&&(e[V]={...e[V],value:t.therms,source:"vicare"}),e}isOn(){let e=this.flow();return e.cfh>0&&e.source!=="average"}statusText(){let e=this.flow();if(e.source==="boiler")return e.cfh?`${this.isTrue("dhw_charging")?"Heating water":"Heating"} \xB7 burner ${e.modulation!==void 0?`${this.fmt(e.modulation)}%`:"on"}`:"Boiler idle";if(e.source==="burner"||e.source==="sensor")return e.cfh>0?`Gas flowing \xB7 ~${this.fmt(e.cfh)} ft\xB3/h`:"No burners running";let t=this.lastCompleteDay();return t?`${this.fmt(t.value,1)} thm on ${t.day.toLocaleDateString(void 0,{weekday:"long"})}`:this.standardMeter()?I4(this.st("next_read")):this.ent("usage_bill")?"Billing data from National Grid":"Waiting for data"}stats(){let e=[],t=this.num("rate"),C=this.boilerToday();if(C){let i=/kwh/i.test(C.unit)?"kWh":"m\xB3";e.push({key:"today",icon:r5,label:"Today",value:this.fmt(C.therms,2),unit:"thm",sub:`${this.fmt(C.native,1)} ${i}${t!==void 0?` \xB7 \u2248 ${this.money(C.therms*t)}`:""}`,entity:this.todayEntities()[0]?.entity_id})}else{let i=this.lastCompleteDay(),o=i?void 0:this.averageDay();i?e.push({key:"day",icon:r5,label:i.day.toLocaleDateString(void 0,{weekday:"short"}),value:this.fmt(i.value,1),unit:"thm",sub:t!==void 0?`\u2248 ${this.money(i.value*t)}`:void 0}):o!==void 0&&e.push({key:"day",icon:r5,label:"Average day",value:this.fmt(o,1),unit:"thm",sub:t!==void 0?`\u2248 ${this.money(o*t)} \xB7 last bill`:"Last bill",entity:this.eid("avg_daily")})}this.ent("usage_bill")&&e.push({key:"bill",icon:G3,label:"Last bill",value:this.fmt(this.num("usage_bill")),unit:"thm",sub:this.ent("cost_bill")?this.money(this.num("cost_bill")):void 0,entity:this.eid("usage_bill")}),t!==void 0&&e.push({key:"rate",icon:U3,label:"Rate",value:this.money(t),unit:"/thm",entity:this.eid("rate")});let V=this.cubicFeet();return V!==void 0&&e.push({key:"reg",icon:m6,label:"Register",value:String(Math.floor(V/100)).padStart(4,"0"),unit:"CCF",sub:this._config?.meter_reading?"Calibrated to your meter":"Set your reading to match"}),e}view(){let e=this.deviceId?this.h?.devices?.[this.deviceId]?.serial_number:void 0;return{cubicFeet:this.cubicFeet(),ert:this._config?.ert??!1,serial:(e??"00000000").replace(/\s/g,"").slice(-8),dark:this.dark}}renderStage(){return qC(this.view(),this.uid)}renderOverlay(){let e=this.replay;return x`${this.renderHero()}
      <div class="replay-note ${e?"on":""}" aria-hidden="true">${this.replayLabel?`Dials replaying ${this.replayLabel}`:y}</div>`}renderHero(){let e=this.flow(),t=e.source!=="average"&&e.source!=="none",C=this.boilerToday();return e.source==="boiler"?x`<div class="hero right" style="top:24%;max-width:36%">
        ${e.cfh>0?x`<div class="big"><span class="flame"></span>${e.modulation!==void 0?x`${this.fmt(e.modulation)}<span class="u">%</span>`:"On"}</div>
              <div class="cap">${this.isTrue("dhw_charging")?"Burner \xB7 hot water":"Burner firing"}</div>
              <div class="cap2">≈ ${this.fmt(e.cfh)} ft³/h</div>`:C?x`<div class="big">${this.fmt(C.therms,2)}<span class="u">thm</span></div>
                <div class="cap">Today · burner idle</div>
                <div class="cap2">${this.fmt(C.native,1)} ${/kwh/i.test(C.unit)?"kWh":"m\xB3"} measured by the boiler</div>`:this.restingReadout("burner idle")}
      </div>`:x`<div class="hero right" style="top:26%;max-width:36%">
      ${t?x`<div class="big">${e.cfh>0?x`<span class="flame"></span>`:y}${this.fmt(e.cfh)}<span class="u">ft³/h</span></div>
            <div class="cap">${e.cfh>0?"Gas flowing":"Burners idle"}</div>
            ${this.burning().length?x`<div class="cap2">${this.burning().map(V=>V.attributes.friendly_name??V.entity_id).join(", ")}</div>`:y}`:this.restingReadout()}
    </div>`}restingReadout(e){let t=this.lastCompleteDay(),C=t?void 0:this.averageDay(),V=t?.value??C;if(V===void 0)return x`<div class="big">—</div><div class="cap">${e?`No data \xB7 ${e}`:"Waiting for data"}</div>`;let i=t?t.day.toLocaleDateString(void 0,{weekday:"long"}):"Average day",o=V/this.factor()*100/24;return x`<div class="big">${this.fmt(V,1)}<span class="u">thm</span></div>
      <div class="cap">${e?`${i} \xB7 ${e}`:i}</div>
      <div class="cap2">${t?"":"Last bill \xB7 "}≈ ${this.fmt(o)} ft³/h average</div>`}connectedCallback(){super.connectedCallback(),this.replayTimer=setInterval(()=>{this._visible&&this.animationsEnabled&&this.dialMode()==="replay"&&!this.replay&&(this.replayDue=!0,this.bump())},xo)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.replayTimer)}dialMode(){return this._config?.dial_animation==="live"?"live":"replay"}replayAmount(){let e=new Date().toDateString(),t=this.boilerToday()?.therms??this.liveDays().find(o=>o.day.toDateString()===e)?.value,C=o=>o/this.factor()*100;if(t!==void 0&&C(t)>=3)return{cf:C(t),label:"today"};let V=this.lastCompleteDay();if(V&&C(V.value)>=3)return{cf:C(V.value),label:V.day.toLocaleDateString(void 0,{weekday:"long"})};let i=V?void 0:this.averageDay();if(i!==void 0&&C(i)>=3)return{cf:C(i),label:"an average day"}}target(e){let t=this.cubicFeet();if(t===void 0)return;t!==this.base&&(this.base=t,this.baseAt=e);let C=this.flow(),V=C.source==="boiler"||C.source==="sensor"||C.source==="burner";return t+(V?C.cfh*Math.max(0,e-this.baseAt)/36e5:0)}advance(e,t){let C=this.target(e);if(C===void 0)return;if(this.shown===void 0){this.shown=C;return}let V=C-this.shown;Math.abs(V)>50?(this.shown=C,this.replay&&(this.replay.from+=V)):V>0&&(this.shown+=V*(1-Math.exp(-t*1.5)))}startReplay(e,t){let C=this.replayAmount();if(this.shown===void 0||!C)return;let V=Math.min(9e3,Math.max(4500,3500+C.cf/1e3*7e3));this.replay={t0:e,from:this.shown-C.cf,dur:V,fade:t},this.replayLabel=`${C.label}\u2019s ${this.fmt(C.cf/100,1)} CCF`.replace(/ /g,"\xA0"),this.bump()}dialFrame(e){let t=this.shown;if(t===void 0)return;let C=this.replay;if(!C)return{cf:t,alpha:1};let V=e-C.t0;if(C.fade){if(V<C3)return{cf:t,alpha:1-V/C3};if(V-=C3,V<C3)return{cf:C.from,alpha:V/C3};V-=C3}if(V>=C.dur)return this.replay=void 0,this.bump(),{cf:t,alpha:1};let i=.5-.5*Math.cos(Math.PI*V/C.dur);return{cf:C.from+(t-C.from)*i,alpha:1}}wantsAnimation(){return this.flow().cfh>0||this.replay||this.replayDue?!0:this.shown!==void 0&&this.base!==void 0&&this.base-this.shown>.05}onFrame(e,t){let C=this.flow().cfh/3600;this.halfDeg=(this.halfDeg+C/.5*360*e)%360,this.twoDeg=(this.twoDeg+C/2*360*e)%360,L8(this.renderRoot,this.halfDeg,this.twoDeg),this.advance(t,e),this.replayDue&&(this.replayDue=!1,this.startReplay(t,!0));let V=this.dialFrame(t);V&&a8(this.renderRoot,V.cf,V.alpha)}updated(e){let t=performance.now();this.advance(t,0),!this.replayedOnce&&this.shown!==void 0&&this._visible&&this.animationsEnabled&&this.dialMode()==="replay"&&(this.replayedOnce=!0,this.startReplay(t,!1)),super.updated(e),L8(this.renderRoot,this.halfDeg,this.twoDeg);let C=this.animationsEnabled?this.dialFrame(t):void 0;C&&a8(this.renderRoot,C.cf,C.alpha)}renderControls(){let e=this._config?.history_days??14;if(!e)return y;if(this.bills&&this.standardMeter())return R4(this.bills,"thm");let t=this.liveDays().slice(-e);if(!t.some(L=>L.source!=="none"))return y;let C=new Date().toDateString(),V=t.some(L=>L.source==="vicare"),i=t.some(L=>L.source==="ng"),o=t.map(L=>({label:L.day.toLocaleDateString(void 0,{weekday:"narrow"}),value:L.value,partial:L.source!=="ng",highlight:L.day.toDateString()===C,title:L.source==="none"?`${L.day.toLocaleDateString(void 0,{month:"short",day:"numeric"})}: not reported yet`:`${L.day.toLocaleDateString(void 0,{weekday:"short",month:"short",day:"numeric"})}: ${L.value.toFixed(2)} thm${L.source==="vicare"?" (boiler)":L.source==="bill"?" (the bill, spread over its days)":""}`}));return x`<div>
      <div class="section-title"><span>Last ${e} days</span><span class="aside">${i&&V?"therms \xB7 lighter = boiler":i?"therms \xB7 ~1 day behind":"therms \xB7 boiler"}</span></div>
      ${n0(o,"thm",2)}
    </div>`}};m7.styles=[o1,s1,Y0,z`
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
    `];function QC(H){let r=new Set;for(let e of Object.values(H.entities??{}))e.platform==="vicare"&&e.device_id&&(e.translation_key==="burner"||/gas_consumption/.test(e.translation_key??""))&&r.add(e.device_id);return[...r]}var YC={w:1920,h:1280},n8={x:85,y:75.5,w:1749.5},g1=[600,396],b2=300,w5=30,H3=570,s5=26,V3=335.6,k5={x:33.6,y:29.1,w:532.8,h:300.3},s8=k5.y+k5.h/2,XC={55:1224.3,65:1444.3},A0="'Samsung Sharp Sans', 'SamsungOne', 'Helvetica Neue', Helvetica, Arial, sans-serif",bo=[[.22,.62,.55,.62,"a","b1"],[.62,.32,.5,.58,"b","b2"],[.82,.78,.42,.5,"c","b3"],[.42,.18,.36,.4,"d","b4"],[.6,.72,.3,.36,"e","b5"]];function JC(H){let{x:r,y:e,w:t,h:C}=k5;return bo.map(([V,i,o,a,L,n])=>g`<ellipse class=${`blob ${n}`} cx=${r+t*V} cy=${e+C*i} rx=${t*o} ry=${C*a}
      fill=${`url(#${H}-${L})`} style="mix-blend-mode:screen" />`)}function yo(H){let{x:r,y:e,w:t,h:C}=k5;return g`<g class="aurora">
    <rect x=${r} y=${e} width=${t} height=${C} fill="#06121f" />
    ${JC(H)}
    <path class="ribbon" d=${`M${r-20} ${e+C*.78} C${r+t*.25} ${e+C*.45} ${r+t*.55} ${e+C*1} ${r+t+20} ${e+C*.42}`}
      fill="none" stroke="#e8fbff" stroke-opacity="0.55" stroke-width="1.4" />
    <path class="ribbon r2" d=${`M${r-20} ${e+C*.66} C${r+t*.3} ${e+C*.35} ${r+t*.6} ${e+C*.92} ${r+t+20} ${e+C*.3}`}
      fill="none" stroke="#bff6ff" stroke-opacity="0.35" stroke-width="0.9" />
  </g>`}function So(H,r){let e=V=>`url(#${r}-${V})`,t=H.on?H.dark?.62:.3:0,C=H.scene.kind==="app"?g`<rect width=${g1[0]} height=${g1[1]} fill=${e("wall")} />`:g`<g transform=${`translate(${b2} ${s8}) scale(1.14 1.24) translate(${-b2} ${-s8})`}>${JC(r)}</g>`;return g`<g mask=${e("fade-x")}><g mask=${e("fade-y")}>
    <g class="wall-glow" opacity=${t} style="transition: opacity 1.2s ease">${C}</g>
  </g></g>`}function Zo(H,r){let{x:e,y:t,w:C,h:V}=k5;return g`<g>
    <rect x=${e} y=${t} width=${C} height=${V} fill=${`url(#${r}-appbg)`} />
    <rect x=${e} y=${t} width=${C} height=${V} fill=${`url(#${r}-vignette)`} />
    ${H.image?g`<image href=${H.image} x=${e+C/2-70} y=${t+V/2-52} width="140" height="80" preserveAspectRatio="xMidYMid meet" />`:g`<text x=${e+C/2} y=${t+V/2+4} text-anchor="middle" font-family=${A0} font-weight="800" font-size="40"
          letter-spacing="1" fill=${H.accent}>${H.title??""}</text>`}
    ${H.subtitle?g`<text x=${e+C/2} y=${t+V/2+34} text-anchor="middle" font-family=${A0} font-size="13" fill="#fff" fill-opacity="0.75">${H.subtitle}</text>`:null}
  </g>`}function _o(H){if(H.kind!=="live"||!H.title)return null;let{x:r,y:e,h:t}=k5;return g`<g>
    <rect x=${r+24} y=${e+t-58} width=${Math.min(320,16+H.title.length*9.5)} height="38" rx="6" fill="#000" fill-opacity="0.55" />
    <text x=${r+38} y=${e+t-34} font-family=${A0} font-weight="700" font-size="15" fill="#fff">${H.title}</text>
    ${H.subtitle?g`<text x=${r+38} y=${e+t-22} font-family=${A0} font-size="9" fill="#fff" fill-opacity="0.75">${H.subtitle}</text>`:null}
  </g>`}function wo(H){if(!H.showVolume||H.volume===void 0)return null;let{x:r,y:e,w:t,h:C}=k5,V=Math.round(H.volume*100),i=150,o=r+t/2-110,a=e+C-46;return g`<g class="osd">
    <rect x=${o} y=${a} width="220" height="28" rx="14" fill="#16181c" fill-opacity="0.86" />
    <path d=${`M${o+14} ${a+11} h4 l5 -4 v14 l-5 -4 h-4 z`} fill="#fff" />
    ${H.muted?g`<path d=${`M${o+27} ${a+10} l7 8 m0 -8 l-7 8`} stroke="#fff" stroke-width="1.6" />`:g`<path d=${`M${o+27} ${a+10} q3 4 0 8`} fill="none" stroke="#fff" stroke-width="1.4" />`}
    <rect x=${o+42} y=${a+12.5} width=${i} height="3" rx="1.5" fill="#fff" fill-opacity="0.25" />
    <rect x=${o+42} y=${a+12.5} width=${i*V/100} height="3" rx="1.5" fill="#fff" />
    <text x=${o+204} y=${a+18} text-anchor="end" font-family=${A0} font-size="11" font-weight="700" fill="#fff">${H.muted?"0":V}</text>
  </g>`}function ko(H,r){let e=V=>`url(#${r}-${V})`,t="M-75.3 12 H75.3 V17 L81.1 33.2 Q81.6 34.8 80 34.8 H-80 Q-81.6 34.8 -81.1 33.2 L-75.3 17 Z",C="M-75.2 0 H75.2 V12.7 L48 15.6 H-48 L-75.2 12.7 Z";return g`<g transform=${`translate(${b2} ${V3}) scale(${H})`}>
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
  </g>`}function $o(H,r){let e=4.06*H,t=s5-4.85*H;return g`<g>
    <rect x=${b2-2.98*H} y=${t} width=${5.96*H} height=${s5-t+.4} fill="#121315" />
    <circle cx=${b2} cy=${t} r=${e} fill=${`url(#${r}-cam)`} stroke="#3b3d42" stroke-width=${.22*H} />
    <circle cx=${b2} cy=${t-.2*H} r=${2.45*H} fill="#17181b" stroke="#4a4d53" stroke-width=${.3*H} />
    <circle cx=${b2} cy=${t-.2*H} r=${1.5*H} fill="#0b0b0d" />
    <circle cx=${b2} cy=${t-.2*H} r=${.95*H} fill=${`url(#${r}-lens)`} />
    <circle cx=${b2-.32*H} cy=${t-.55*H} r=${.26*H} fill="#fff" fill-opacity="0.55" />
    <circle cx=${b2} cy=${t+3.05*H} r=${.34*H} fill="#2a2c30" />
  </g>`}function Oo(H,r){let e=11.3*H,t=H3-41.9*H-e;return g`<g>
    <rect x=${t} y=${V3-.8} width=${e} height=${.8+1.25*H} rx=${.75*H} fill=${`url(#${r}-badge)`} />
    <text x=${t+e/2} y=${V3+.85*H} text-anchor="middle" font-family=${A0} font-weight="800" font-size=${1.05*H}
      letter-spacing=${.08*H} fill="#17181b">SAMSUNG</text>
  </g>`}function er(H,r){let e=M=>`${r}-${M}`,t=M=>`url(#${e(M)})`,C=H.scene,{x:V,y:i,w:o,h:a}=k5,L=XC[55]/XC[H.size],n=(H3-w5)/n8.w,s=H.trace?`${w5-n8.x*n} ${s5-n8.y*n} ${YC.w*n} ${YC.h*n}`:`0 0 ${g1[0]} ${g1[1]}`;return x`<svg viewBox=${s} preserveAspectRatio="xMidYMid meet" role="img"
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
      <linearGradient id=${e("fx")} x1="0" x2=${g1[0]} gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#000" /><stop offset=${w5/g1[0]} stop-color="#fff" />
        <stop offset=${H3/g1[0]} stop-color="#fff" /><stop offset="1" stop-color="#000" />
      </linearGradient>
      <linearGradient id=${e("fy")} x1="0" x2="0" y1="0" y2=${g1[1]} gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#000" /><stop offset=${s5/g1[1]} stop-color="#fff" />
        <stop offset=${V3/g1[1]} stop-color="#fff" /><stop offset="1" stop-color="#000" />
      </linearGradient>
      <mask id=${e("fade-x")} maskUnits="userSpaceOnUse" x="0" y="0" width=${g1[0]} height=${g1[1]}>
        <rect width=${g1[0]} height=${g1[1]} fill=${t("fx")} />
      </mask>
      <mask id=${e("fade-y")} maskUnits="userSpaceOnUse" x="0" y="0" width=${g1[0]} height=${g1[1]}>
        <rect width=${g1[0]} height=${g1[1]} fill=${t("fy")} />
      </mask>
      <clipPath id=${e("screen")}><rect x=${V} y=${i} width=${o} height=${a} /></clipPath>
    </defs>

    ${H.trace?null:So(H,r)}
    ${ko(L,r)}

    <!-- panel: black bezel inside a thin silver edge, with a deeper bottom strip -->
    <rect x=${w5} y=${s5} width=${H3-w5} height=${V3-s5} rx="1.4" fill="#0b0b0d" />
    <path d=${`M${V} ${i+a+1.7} H${V+o}`} stroke="#1f1f22" stroke-width="0.45" />
    <rect x=${w5+.45} y=${s5+.45} width=${H3-w5-.9} height=${V3-s5-.9} rx="1.1" fill="none" stroke=${t("edge")}
      stroke-width="0.9" opacity=${H.dark?.75:1} />
    <path d=${`M${w5+3} ${s5+.4} H${H3-3}`} stroke="#fff" stroke-opacity=${H.dark?.18:.45} stroke-width="0.5" />
    ${Oo(L,r)}
    ${H.camera?$o(L,r):null}

    <g clip-path=${t("screen")}>
      <rect x=${V} y=${i} width=${o} height=${a} fill=${t("offscreen")} />
      <g class=${`content ${H.on?"is-on":"is-off"} ${H.booting?"booting":""}`}>
        ${C.kind==="app"?Zo(C,r):yo(r)}
        ${_o(C)}
        ${H.banner?g`<g class="banner">
              <rect x=${V+22} y=${i+20} width=${Math.max(90,24+H.banner.length*8)} height="30" rx="15" fill="#16181c" fill-opacity="0.82" />
              <text x=${V+37} y=${i+39.5} font-family=${A0} font-weight="700" font-size="13" fill="#fff">${H.banner}</text>
            </g>`:null}
        ${wo(H)}
      </g>
      <!-- glossy anti-glare film catching the room light -->
      <rect x=${V} y=${i} width=${o} height=${a} fill=${t("glass")} opacity=${H.on?.35:1} />
    </g>
  </svg>`}var tr=`
  .content { transition: opacity .45s ease; transform-origin: ${b2}px ${s8}px; }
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
`;var Cr=[{name:"Netflix",ids:["11101200001","3201907018807","RN1MCdNq8t.Netflix","org.tizen.netflix-app"],bg:["#0a0a0a","#1c0507"],accent:"#e50914",glow:["#b0060f","#40080b"]},{name:"YouTube",ids:["111299001912","9Ur5IzDKqV.TizenYouTube"],bg:["#0f0f0f","#1b1b1b"],accent:"#ff3d3d",glow:["#c4161c","#3a0f10"]},{name:"Prime Video",ids:["3201512006785","3201910019365","org.tizen.ignition","evKhCgZelL.AmazonIgnitionLauncher2"],bg:["#0f171e","#13324a"],accent:"#1aa9e8",glow:["#1679b0","#0c2738"]},{name:"Disney+",ids:["3201901017640","3202009021709","3202204027038","MCmYXNxgcu.DisneyPlus"],bg:["#0a1440","#1d3e8f"],accent:"#ffffff",glow:["#2a55c9","#0d1b52"]},{name:"Paramount+",ids:["3201710014981","3202110025305","rJyOSqC6Up.PPlusIntl"],bg:["#0047d6","#00185a"],accent:"#ffffff",glow:["#0b5cff","#001b63"]},{name:"Spotify",ids:["3201606009684","rJeHak5zRg.Spotify"],bg:["#121212","#0d2b18"],accent:"#1ed760",glow:["#139c45","#0b2a16"]},{name:"Plex",ids:["3201512006963","kIciSQlYEM.plex"],bg:["#1f1f1f","#2b2210"],accent:"#e5a00d",glow:["#b67b06","#2e2208"]},{name:"Apple TV",ids:["3201807016597"],bg:["#000000","#1a1a1a"],accent:"#f5f5f7",glow:["#8f9399","#1d1e20"]},{name:"Max",ids:["3202301029760","3201601007230","gDhibXvFya.HBOGO"],bg:["#00169e","#000000"],accent:"#ffffff",glow:["#1b3dff","#020a3d"]},{name:"Hulu",ids:["3201601007625"],bg:["#0b0c0f","#0c2a1b"],accent:"#1ce783",glow:["#13a35d","#0a2617"]},{name:"YouTube TV",ids:["3201707014489"],bg:["#0f0f0f","#1d1d1d"],accent:"#ff3d3d",glow:["#c4161c","#3a0f10"]},{name:"Peacock",ids:["3202006020991"],bg:["#000000","#151515"],accent:"#ffffff",glow:["#5b4bff","#1a1a1a"]},{name:"Tubi",ids:["3201504001965"],bg:["#1c0a3d","#3c0d6e"],accent:"#fff23c",glow:["#6d1bd1","#22083f"]},{name:"Pluto TV",ids:["3201808016802"],bg:["#000000","#1f1f1f"],accent:"#fff200",glow:["#5a5a5a","#141414"]},{name:"Twitch",ids:["3202203026841"],bg:["#18081f","#3a1a6b"],accent:"#a970ff",glow:["#6d35d6","#1f0d36"]},{name:"Apple Music",ids:["3201908019041"],bg:["#1a0b10","#4a0f20"],accent:"#ff4e6b",glow:["#c4223e","#2e0a13"]},{name:"Xbox",ids:["3202203026799"],bg:["#0b0b0b","#0f3d10"],accent:"#7fd53b",glow:["#2e8b1e","#0c240c"]},{name:"DAZN",ids:["3201806016390","yu1NM3vHsU.DAZN"],bg:["#0c0c0c","#1f1f1f"],accent:"#f8fc00",glow:["#6b6d00","#161600"]},{name:"Internet",ids:["org.tizen.browser","3201907018784","3202010022079"],bg:["#16202e","#0f1520"],accent:"#5aa9ff",glow:["#2f6db6","#0e1724"]},{name:"TuneIn",ids:["121299000101","tisT7SVUug.tunein"],bg:["#0f2b33","#0a161a"],accent:"#14d8cc",glow:["#0f9b92","#082221"]},{name:"Deezer",ids:["3201608010191","cexr1qp97S.Deezer"],bg:["#120f1f","#2a1b46"],accent:"#a238ff",glow:["#6d25c9","#1b1030"]},{name:"Facebook Watch",ids:["11091000000","4ovn894vo9.Facebook"],bg:["#0b1a36","#16305f"],accent:"#4f8cff",glow:["#2a5bd1","#0c1a38"]}],rr=new Map,$5=new Map;for(let H of Cr){for(let r of H.ids)rr.set(r.toLowerCase(),H);$5.set(H.name.toLowerCase(),H)}$5.set("hbo max",$5.get("max"));$5.set("amazon prime video",$5.get("prime video"));$5.set("disney plus",$5.get("disney+"));function V2(H){if(!H)return;let r=String(H).toLowerCase().trim();return rr.get(r)??$5.get(r)??Cr.find(e=>r.includes(e.name.toLowerCase())||e.ids.some(t=>r.includes(t.toLowerCase())))}function K4(H){if(!H)return;let r=/^hdmi\s*(\d)$/i.exec(H.replace(/[_-]/g,""));return r?`HDMI ${r[1]}`:/^(digital_?tv|dtv|tv|live ?tv)$/i.test(H)?"Live TV":/^usb$/i.test(H)?"USB":H}function Hr(){let H="media_player.bedroom_tv",r=["TV","HDMI 1","HDMI 2","Netflix","YouTube","Prime Video","Disney+","Plex","Spotify"];return{platform:"samsungtv_smart",device:X("demo_s95b","Samsung Electronics","QN55S95BAFXZA ([TV] Samsung S95BA 55 TV)","Bedroom TV",{sw_version:"Tizen",identifiers:[["samsungtv_smart","demo-uuid"]]}),entities:[{entity_id:H,state:"on",attributes:{friendly_name:"Bedroom TV",device_class:"tv",supported_features:221117,source_list:r,source:"Netflix",app_id:"3201907018807",media_title:"Netflix",media_content_type:"app",volume_level:.18,is_volume_muted:!1,sound_mode:"Standard",sound_mode_list:["Standard","Optimized","Amplify","Adaptive Sound"],picture_mode:"Movie",picture_mode_list:["Dynamic","Standard","Movie","FILMMAKER MODE"]}},{entity_id:"remote.bedroom_tv",state:"unknown",attributes:{friendly_name:"Bedroom TV"}}],service(e,t,C,V){let i=e.get(H);if(!i)return!0;if(t==="media_player")if(C==="turn_on")e.set(H,"on");else if(C==="turn_off")e.set(H,"off");else if(C==="select_source"||C==="play_media"&&V.media_content_type==="app"){let o=String(V.source??V2(V.media_content_id)?.name??V.media_content_id),a=V2(o);e.set(H,"on",{source:o,app_id:a?a.ids[0]:"TV/HDMI",media_title:a?a.name:o,media_content_type:a?"app":"video"})}else C==="volume_set"?e.set(H,void 0,{volume_level:Number(V.volume_level),is_volume_muted:!1}):C==="volume_up"?e.set(H,void 0,{volume_level:Math.min(1,Number(i.attributes.volume_level??0)+.01)}):C==="volume_down"?e.set(H,void 0,{volume_level:Math.max(0,Number(i.attributes.volume_level??0)-.01)}):C==="volume_mute"?e.set(H,void 0,{is_volume_muted:!!V.is_volume_muted}):C==="media_play_pause"?e.set(H,i.state==="playing"?"paused":"playing"):C==="select_sound_mode"&&e.set(H,void 0,{sound_mode:V.sound_mode});return t==="samsungtv_smart"&&C==="select_picture_mode"&&e.set(H,void 0,{picture_mode:V.picture_mode}),!0}}}var Vr=["samsungtv","samsungtv_smart","smartthings"],U1={PAUSE:1,VOLUME_SET:4,VOLUME_MUTE:8,PREVIOUS:16,NEXT:32,TURN_ON:128,VOLUME_STEP:1024,SELECT_SOURCE:2048,PLAY:16384,SELECT_SOUND_MODE:65536},To=[{name:"Netflix",id:"3201907018807"},{name:"YouTube",id:"111299001912"},{name:"Prime Video",id:"3201910019365"},{name:"Disney+",id:"3201901017640"},{name:"Max",id:"3202301029760"},{name:"Hulu",id:"3201601007625"},{name:"Apple TV",id:"3201807016597"},{name:"Plex",id:"3201512006963"},{name:"Spotify",id:"3201606009684"}],M8={kind:"art",bg:["#06121f","#06121f"],accent:"#fff",glow:["#2fd4ff","#ff3d9e"]};function l8(H){return String(H?.model_id||H?.model||"").split(" (")[0].trim().toUpperCase()}var c7=class extends C1{constructor(){super(...arguments);this.primaryRole="media";this.viewBox=g1;this.defaultName="Samsung S95B";this.roleSpecs={media:{domains:["media_player"],keys:["media_player"],anyOfDomain:!0,filter:e=>!this.deviceId||e.reg?.device_id===this.deviceId},remote:{domains:["remote"],anyOfDomain:!0,nearby:!0},picture_mode:{domains:["select"],keys:["picture_mode"],patterns:[/picture_mode$/]},channel:{domains:["sensor"],keys:["tv_channel"]},channel_name:{domains:["sensor"],keys:["tv_channel_name"]},st_media:{domains:["media_player"],platforms:["smartthings"],anyOfDomain:!0},power_sensor:{domains:["sensor"],deviceClasses:["power"],platforms:["smartthings"]}};this.showRemote=!1}static getConfigElement(){return document.createElement("samsung-s95b-card-editor")}static getStubConfig(e){return x1(e,Vr,t=>/s95b/.test(t.model)||/s95b/.test(t.modelId)||/s95b/.test(t.name))}getCardSize(){return 9}cardTitle(){let e=super.cardTitle();return this._config?.name?e:e.replace(/\s*\((?:[A-Z]{2}\d{2}[A-Z0-9]+)\)\s*$/,"")||e}demoFixture(){return Hr()}extraCandidates(e){if(!this.deviceId)return[];let t=e.devices?.[this.deviceId],C=l8(t),V=new Set((t?.connections??[]).filter(o=>o[0]==="mac").map(o=>o[1].toLowerCase())),i=new Set;for(let o of Object.values(e.entities??{})){if(!o.device_id||o.device_id===this.deviceId||!o.platform||!Vr.includes(o.platform))continue;let a=e.devices?.[o.device_id],L=(a?.connections??[]).filter(n=>n[0]==="mac").map(n=>n[1].toLowerCase());(C&&l8(a)===C||L.some(n=>V.has(n)))&&i.add(o.device_id)}return[...i].flatMap(o=>M2(e,o))}media(){return this.ent("media")}features(){return Number(this.media()?.attributes.supported_features??0)}on(){return this.pending("power",this.isOn())}isOn(){let e=this.st("media");return!!e&&!["off","unavailable","unknown","standby"].includes(e)}platform(){let e=this.eid("media");return e?this.h?.entities?.[e]?.platform:void 0}source(){return this.pending("source",this.attr("media","source")??this.ent("st_media")?.attributes.source)}volume(){let e=this.pending("vol",this.num("media","volume_level")??this.ent("st_media")?.attributes.volume_level);return e==null?void 0:Number(e)}muted(){return!!this.pending("mute",this.attr("media","is_volume_muted"))}scene(){let e=this.media()?.attributes??{},t=this.st("channel"),C=this.st("channel_name"),V=V2(e.app_id&&e.app_id!=="TV/HDMI"?e.app_id:void 0)??V2(e.app_name)??V2(this.source())??V2(this.pending("launched",void 0));if(!V&&C&&!t&&(V=V2(C)),V){let i=e.media_title&&e.media_title!==V.name?e.media_title:void 0,o=e.entity_picture;return{kind:"app",title:V.name,subtitle:i,bg:V.bg,accent:V.accent,image:o,glow:V.glow}}return t&&t!=="unknown"?{...M8,kind:"live",title:`${t}${C&&C!=="unknown"?` \xB7 ${C}`:""}`,subtitle:e.media_title}:e.media_content_type==="channel"&&e.media_title?{...M8,kind:"live",title:e.media_title}:M8}willUpdate(e){super.willUpdate(e);let t=this.isOn();this.lastOn===!1&&t&&this.setPending("boot",!0,1200),this.lastOn=t;let C=this.attr("media","source");t&&C&&C!==this.lastSource&&(this.lastSource!==void 0&&this.setPending("banner",!0,3500),this.lastSource=C);let V=`${this.attr("media","volume_level")}|${this.attr("media","is_volume_muted")}`;this.lastVol!==void 0&&V!==this.lastVol&&t&&this.setPending("osd",!0,2500),this.lastVol=V}statusText(){let e=this.media();if(!e||e.state==="unavailable")return"Unavailable";if(!this.on())return"Off";let t=this.scene(),C=t.kind==="app"||t.kind==="live"?t.title:K4(this.source())??"On",V=e.state==="playing"?"Playing":e.state==="paused"?"Paused":void 0;return[C,V].filter(Boolean).join(" \xB7 ")}alerts(){return this.on()||this.canTurnOn()?[]:[{icon:_1,tone:"info",text:'To power the TV on, add the Wake on LAN integration (the card then wakes the TV itself) or a "samsungtv.turn_on" automation. On the TV, enable Settings \u203A General \u203A Network \u203A Expert Settings \u203A Power On with Mobile.'}]}stats(){let e=this.num("power_sensor");return e!==void 0&&e>0?[{key:"p",label:"Power",value:this.fmt(e),unit:"W",entity:this.eid("power_sensor")}]:[]}view(){let e=this.on(),t=this.source(),C=this.pending("banner",!1),V=l8(this.deviceId?this.h?.devices?.[this.deviceId]:void 0),i=this._config?.model??(/s95bd/i.test(V)?"S95BD":"S95BA"),a=Number(this._config?.size??/^[A-Z]{2}(55|65)S95B/.exec(V)?.[1])===55?55:65;return{on:e,booting:!!this.pending("boot",!1),scene:this.scene(),volume:this.volume(),muted:this.muted(),showVolume:!!this.pending("osd",!1),banner:C?K4(t):void 0,camera:this._config?.show_camera??i==="S95BD",size:a,dark:this.dark}}renderStage(){return er(this.view(),this.uid)}canTurnOn(){return(this.features()&U1.TURN_ON)===U1.TURN_ON||!!this.wolMac()}wolMac(){return this._config?.mac?this._config.mac:this.h?.services?.wake_on_lan?(this.deviceId?this.h?.devices?.[this.deviceId]:void 0)?.connections?.find(t=>t[0]==="mac")?.[1]:void 0}togglePower(){let e=this.eid("media");if(e){if(this.on()){this.setPending("power",!1,2e4),this.call("media_player","turn_off",{entity_id:e});return}if(this.setPending("power",!0,2e4),(this.features()&U1.TURN_ON)===U1.TURN_ON)this.call("media_player","turn_on",{entity_id:e});else{let t=this.wolMac();t?this.call("wake_on_lan","send_magic_packet",{mac:t}):this.clearPending("power")}}}send(e){let t=this.eid("remote"),C=this.eid("media");t?this.call("remote","send_command",{entity_id:t,command:e}):C&&this.platform()==="samsungtv_smart"&&this.call("media_player","play_media",{entity_id:C,media_content_type:"send_key",media_content_id:e})}canSendKeys(){return!!this.eid("remote")||this.platform()==="samsungtv_smart"}selectSource(e){let t=this.eid("media");t&&(this.setPending("source",e,15e3),this.setPending("banner",!0,3500),this.call("media_player","select_source",{entity_id:t,source:e}))}apps(){if(this._config?.apps)return this._config.apps;if(this.platform()!=="samsungtv")return[];let e=this.attr("media","source_list")??[];return To.filter(t=>!e.some(C=>V2(C)?.name===t.name))}launchApp(e){let t=this.eid("media");t&&(this.setPending("source",e.name,15e3),this.setPending("launched",e.name,12e3),this.call("media_player","play_media",{entity_id:t,media_content_type:"app",media_content_id:e.id}))}setVolume(e){let t=this.eid("media");t&&(this.setPending("vol",e/100),this.setPending("osd",!0,2500),this.call("media_player","volume_set",{entity_id:t,volume_level:e/100}))}stepVolume(e){let t=this.eid("media");t&&(this.setPending("osd",!0,2500),this.call("media_player",e?"volume_up":"volume_down",{entity_id:t}))}toggleMute(){let e=this.eid("media");if(!e)return;let t=!this.muted();this.setPending("mute",t),this.setPending("osd",!0,2500),this.call("media_player","volume_mute",{entity_id:e,is_volume_muted:t})}transportPlayer(){let e=this.eid("media"),t=this.features();if(e&&(t&(U1.PAUSE|U1.PLAY))!==0)return{id:e,f:t};let C=this.ent("st_media"),V=Number(C?.attributes.supported_features??0);if(C&&(V&(U1.PAUSE|U1.PLAY))!==0)return{id:C.entity_id,f:V}}transport(e){let t=this.transportPlayer();if(t)this.call("media_player",e,{entity_id:t.id});else if(e==="media_play_pause"&&this.canSendKeys()){let C=!!this.pending("keyPaused",!1);this.send(C?"KEY_PLAY":"KEY_PAUSE"),this.setPending("keyPaused",!C,1800*1e3)}}setPictureMode(e){let t=this.eid("picture_mode"),C=this.eid("media");t?this.call("select","select_option",{entity_id:t,option:e}):C&&this.platform()==="samsungtv_smart"&&this.call("samsungtv_smart","select_picture_mode",{entity_id:C,picture_mode:e})}setSoundMode(e){let t=(this.attr("media","sound_mode_list")?this.eid("media"):this.eid("st_media"))??this.eid("media");t&&this.call("media_player","select_sound_mode",{entity_id:t,sound_mode:e})}renderControls(){let e=this.on(),t=this.media()?.attributes??{},C=this.features(),V=t.source_list??this.ent("st_media")?.attributes.source_list??[],i=this.source(),o=this.apps(),a=this.volume(),L=this.ent("picture_mode")?.attributes.options??t.picture_mode_list??[],n=this.st("picture_mode")??t.picture_mode,s=t.sound_mode_list??this.ent("st_media")?.attributes.sound_mode_list??[],M=t.sound_mode??this.ent("st_media")?.attributes.sound_mode,l=this.transportPlayer(),p=l?.f??0,m=!!l||this.canSendKeys(),u=l?this.h?.states[l.id]?.state:void 0,f=u==="playing"?W0:u==="paused"?G0:x6,h=u==="playing"?"Pause":u==="paused"?"Play":"Play / pause",v=A=>{let c=this.media();return c&&this.h?.formatEntityAttributeValue?.(c,"source",A)||K4(A)||A};return x`
      ${V.length||o.length?x`<div class="sources" role="listbox" aria-label="Inputs and apps">
            ${V.map(A=>{let c=V2(A),b=e&&i===A;return x`<button class="chip ${b?"on":""}" role="option" aria-selected=${b} @click=${()=>this.selectSource(A)}>
                ${c?x`<span class="app-dot" style="background:${c.accent==="#ffffff"?c.bg[1]:c.accent}"></span>`:F(/hdmi/i.test(A)?P6:/tv/i.test(A)?$6:A4)}
                ${v(A)}
              </button>`})}
            ${o.map(A=>{let c=V2(A.id)??V2(A.name);return x`<button class="chip ${e&&i===A.name?"on":""}" @click=${()=>this.launchApp(A)}>
                ${c?x`<span class="app-dot" style="background:${c.accent==="#ffffff"?c.bg[1]:c.accent}"></span>`:F(A4)}
                ${A.name}
              </button>`})}
          </div>`:y}
      ${(C&U1.VOLUME_SET)===U1.VOLUME_SET&&a!==void 0?x`<div class="vol">
            <button class="round ${this.muted()?"on":""}" title="Mute" @click=${()=>this.toggleMute()} ?disabled=${!e}>
              ${F(this.muted()?b5:i5)}
            </button>
            <aa-slider
              label="Volume"
              .min=${0}
              .max=${100}
              .step=${1}
              .value=${Math.round(a*100)}
              ?disabled=${!e}
              @value-changing=${()=>this.setPending("osd",!0,2500)}
              @value-changed=${A=>this.setVolume(A.detail.value)}
            ></aa-slider>
          </div>`:(C&U1.VOLUME_STEP)===U1.VOLUME_STEP?x`<div class="vol steps">
              <button class="round ${this.muted()?"on":""}" title="Mute" @click=${()=>this.toggleMute()}>${F(this.muted()?b5:i5)}</button>
              <button class="round" title="Volume down" @click=${()=>this.stepVolume(!1)}>${F(F6)}</button>
              <button class="round" title="Volume up" @click=${()=>this.stepVolume(!0)}>${F(B6)}</button>
            </div>`:y}
      ${m?x`<div class="transport" role="group" aria-label="Playback">
            ${(p&U1.PREVIOUS)===U1.PREVIOUS?x`<button class="round" title="Previous" aria-label="Previous" ?disabled=${!e} @click=${()=>this.transport("media_previous_track")}>${F(S6)}</button>`:y}
            <button class="round" title=${h} aria-label=${h} ?disabled=${!e} @click=${()=>this.transport("media_play_pause")}>${F(f)}</button>
            ${(p&U1.NEXT)===U1.NEXT?x`<button class="round" title="Next" aria-label="Next" ?disabled=${!e} @click=${()=>this.transport("media_next_track")}>${F(y6)}</button>`:y}
          </div>`:y}
      <div class="chips">
        ${this.canSendKeys()?x`<button class="chip ${this.showRemote?"on":""}" @click=${()=>{this.showRemote=!this.showRemote,this.requestUpdate()}}>${F(g6)} Remote</button>`:y}
        ${L.length?x`<select class="chip" title="Picture mode" .value=${n??""} @change=${A=>this.setPictureMode(A.target.value)}>
              ${L.map(A=>x`<option value=${A} ?selected=${A===n}>Picture: ${A}</option>`)}
            </select>`:y}
        ${s.length?x`<select class="chip" title="Sound mode" .value=${M??""} @change=${A=>this.setSoundMode(A.target.value)}>
              ${s.map(A=>x`<option value=${A} ?selected=${A===M}>Sound: ${A}</option>`)}
            </select>`:y}
      </div>
      ${this.showRemote&&this.canSendKeys()?this.renderRemote():y}
    `}renderRemote(){let e=t=>()=>this.send(t);return x`<div class="remote">
      <div class="side">
        <button class="round" title="Back" @click=${e("KEY_RETURN")}>${F(W3)}</button>
        <button class="round" title="Home" @click=${e("KEY_HOME")}>${F(u6)}</button>
        <button class="round" title="Menu" @click=${e("KEY_MENU")}>${F(f6)}</button>
      </div>
      <div class="dpad">
        <button class="u" title="Up" @click=${e("KEY_UP")}>${F(h4)}</button>
        <button class="l" title="Left" @click=${e("KEY_LEFT")}>${F(s6)}</button>
        <button class="ok" title="OK" @click=${e("KEY_ENTER")}>OK</button>
        <button class="r" title="Right" @click=${e("KEY_RIGHT")}>${F(M6)}</button>
        <button class="d" title="Down" @click=${e("KEY_DOWN")}>${F(u4)}</button>
      </div>
      <div class="side">
        <div class="rocker">
          <button title="Channel up" @click=${e("KEY_CHUP")}>${F(h4)}</button>
          <span>CH</span>
          <button title="Channel down" @click=${e("KEY_CHDOWN")}>${F(u4)}</button>
        </div>
        <button class="round" title="Info" @click=${e("KEY_INFO")}>${F(q3)}</button>
        <button class="round" title="Tools" @click=${e("KEY_TOOLS")}>${F(d6)}</button>
      </div>
    </div>`}};c7.styles=[o1,z`${v1(tr)}`,z`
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
    `];var ir={w:3e3,h:3e3},Ro=1474,Po=1646.1,Fo=937.9/63.5,Bo=-.7,Do=-.31,u0=[440,320],Eo=1.8,or=258,ar=162,u7=63.5,Io=61.1,zo={r:64.3,a0:66.5,a1:113.5},j4=71,dr={r:27.64,half:18.25,bevel:1.46},No={x:0,y:-46.4},Wo={x:0,y:-19.9},Go=[{x:-42.2,y0:-8.37,y1:.23},{x:-39.1,y0:-10.45,y1:2.4},{x:-36,y0:-10.5,y1:2.36},{x:-32.9,y0:-8.4,y1:.2}],m2={x:7.2,y0:5.6,y1:36.9,tip0:8.3,tip1:34.2,tipX:6.2,spine:2,row0:10.35,pitch:5,rowH:2.9},b1={x:-3.1,y:17.4},d8=55.6,Lr=3.05,nr=51.45,sr=2.15,A7=59.2,Uo="Helvetica, Arial, 'Liberation Sans', sans-serif",qo="'Arial Narrow', 'Helvetica Neue Condensed', 'Roboto Condensed', 'Liberation Sans Narrow', Arial, sans-serif",Ko="'Arial Rounded MT Bold', 'Helvetica Rounded', 'Nunito', Arial, sans-serif",Mr=H=>H*Math.PI/180,M5=(H,r)=>`${(H*Math.cos(Mr(r))).toFixed(3)} ${(H*Math.sin(Mr(r))).toFixed(3)}`;function p8(H,r,e){let t=e>r?1:0,C=Math.abs(e-r)>180?1:0;return`M${M5(H,r)} A${H} ${H} 0 ${C} ${t} ${M5(H,e)}`}function jo(){let{r:H,a0:r,a1:e}=zo;return`M${M5(u7,e)} A${u7} ${u7} 0 1 1 ${M5(u7,r)} L${M5(H,r+.6)} A${H} ${H} 0 0 1 ${M5(H,e-.6)} Z`}function Qo(){let{r:H,half:r}=dr,e=Math.sqrt(H*H-r*r),t=Math.sqrt((u7-.6)**2-r*r);return`M${-r} ${t.toFixed(3)} V${e.toFixed(3)} A${H} ${H} 0 1 1 ${r} ${e.toFixed(3)} V${t.toFixed(3)}`}function O5(H,r,e,t,C){let V=`${H}-tp-${r}`,i=t.r,o=Math.abs(t.a1-t.a0)*Math.PI*i/180,a=t.cap/.716,L=(n,s,M,l)=>g`<text transform=${`translate(${n} ${s})`}
      font-family=${t.font} font-weight=${t.weight} font-size=${a.toFixed(3)} fill=${M} fill-opacity=${l}>
      <textPath href=${`#${V}`} textLength=${o.toFixed(2)} lengthAdjust="spacingAndGlyphs">${e}</textPath></text>`;return g`<path id=${V} d=${p8(i,t.a0,t.a1)} fill="none" />
    ${L(.13,.13,C.embossShadow,C.embossShadowOp)}
    ${L(-.09,-.09,"#ffffff",C.embossLightOp)}
    ${L(0,0,C.emboss,1)}`}function lr(H,r,e,t,C){let V=t===r?-1:1,i=t,o=t-V*(1.5/H*(180/Math.PI)),a=t===r?p8(H,o,e):p8(H,r,o),L=M5(H,i),n=M5(H+.75,o),s=M5(H-.75,o),M=(l,p,m,u)=>g`<g transform=${`translate(${l} ${p})`} opacity=${u}>
      <path d=${a} fill="none" stroke=${m} stroke-width="0.42" />
      <path d=${`M${L} L${n} L${s} Z`} fill=${m} />
    </g>`;return g`${M(.12,.12,C.embossShadow,C.embossShadowOp)}${M(-.08,-.08,"#ffffff",C.embossLightOp)}${M(0,0,C.emboss,1)}`}function Yo(H){return H?{face0:"#ecece8",face1:"#dfdfda",face2:"#cbcbc5",emboss:"#e4e4df",embossShadow:"#000000",embossShadowOp:.3,embossLightOp:.55,cage:"#f2f2ef",cageSlope:"#d6d6d0",flange:"#d9d9d4",shadowOp:.55,bloom:1}:{face0:"#f8f8f5",face1:"#efefeb",face2:"#dededa",emboss:"#f2f2ee",embossShadow:"#000000",embossShadowOp:.22,embossLightOp:.95,cage:"#fcfcfa",cageSlope:"#e3e3de",flange:"#ebebe7",shadowOp:.26,bloom:.62}}function Xo(H){return g`${Go.map(({x:r,y0:e,y1:t})=>g`<g>
      <rect x=${r-2/2-.12} y=${e-.12} width=${2+.24} height=${t-e+.24} rx=${2/2+.12} fill="#000" opacity="0.08" />
      <rect x=${r-2/2} y=${e} width=${2} height=${t-e} rx=${2/2} fill="#2b2521" />
      <rect x=${r-2/2} y=${e} width=${2} height=${t-e} rx=${2/2} fill=${`url(#${H}-slot)`} />
      <path d=${`M${r+2/2-.05} ${e+1} V${t-1}`} stroke="#fff" stroke-opacity="0.55" stroke-width="0.22" />
    </g>`)}`}function Jo(H,r){let e=m=>`url(#${H}-${m})`,{x:t,y0:C,y1:V,tip0:i,tip1:o,tipX:a,spine:L,row0:n,pitch:s,rowH:M}=m2,l=[0,1,2,3,4].map(m=>n+m*s),p=.95;return g`
    <!-- soft shadow the guard throws across the face, away from the light -->
    <rect x=${-t+2.6} y=${C+1.4} width=${2*t} height=${V-C} rx="1.2" fill="#000" opacity=${r.shadowOp*.55} filter=${e("soft")} />
    <!-- footprint: the dark line where the guard stands on the face -->
    <rect x=${-t-.15} y=${C-.15} width=${2*t+.3} height=${V-C+.3} rx="0.9" fill="#3b3e3b" opacity="0.75" />
    <!-- looking down into the guard: dark round the walls, the circuit board's grey-green further in -->
    <rect x=${-t} y=${C} width=${2*t} height=${V-C} rx="0.8" fill="#1d2319" />
    ${l.map(m=>g`<rect x=${-t+.2} y=${m} width=${t-L-.2} height=${M} fill=${e("winL")} />
        <rect x=${L} y=${m} width=${t-L-.2} height=${M} fill=${e("winR")} />`)}
    <!-- thermistor: orange-red glass bead on two white leads, seen through the second and third windows -->
    <g clip-path=${e("winClip")}>
      <path d=${`M${b1.x-.25} ${b1.y+.8} C${b1.x-.45} ${b1.y+3.5} ${b1.x-.9} ${b1.y+5} ${b1.x-.55} ${b1.y+7.5}`}
        fill="none" stroke="#efeeea" stroke-opacity=${p} stroke-width="0.5" />
      <path d=${`M${b1.x+.25} ${b1.y+.8} C${b1.x+.5} ${b1.y+3.2} ${b1.x+.1} ${b1.y+5.2} ${b1.x+.45} ${b1.y+7.5}`}
        fill="none" stroke="#e2e1dc" stroke-opacity=${p} stroke-width="0.5" />
      <ellipse cx=${b1.x} cy=${b1.y} rx="0.78" ry="1.2" fill=${e("bead")} />
      <ellipse cx=${b1.x-.25} cy=${b1.y-.45} rx="0.22" ry="0.32" fill="#fff" opacity="0.7" />
    </g>
    <!-- the tip: a ladder of bars on a central spine, with sloped ends -->
    <path d=${`M${-t} ${C+.8} Q${-t} ${C} ${-t+.8} ${C} H${t-.8} Q${t} ${C} ${t} ${C+.8} V${i} H${-t} Z`} fill=${e("slopeTop")} />
    <path d=${`M${-t} ${o} H${t} V${V-.8} Q${t} ${V} ${t-.8} ${V} H${-t+.8} Q${-t} ${V} ${-t} ${V-.8} Z`} fill=${e("slopeBot")} />
    <!-- slots through the sloped ends -->
    <rect x="-2.9" y=${C+.4} width="5.7" height=${i-C-.3} rx="0.35" fill="#262826" />
    <rect x="-2.6" y=${C+1.6} width="5.1" height=${i-C-1.5} rx="0.25" fill="#7d8580" opacity="0.6" />
    <rect x="-2.7" y=${o+.8} width="5.3" height=${V-o-1.1} rx="0.35" fill="#262826" />
    <rect x="-2.4" y=${o+.8} width="4.7" height="0.9" rx="0.25" fill="#9aa19c" opacity="0.55" />
    <rect x=${-L} y=${i} width=${2*L} height=${o-i} fill=${e("tip")} />
    ${[0,1,2,3,4,5].map(m=>{let u=m===0?i:l[m-1]+M,f=m===5?o:l[m];return g`<rect x=${-a} y=${u} width=${2*a} height=${f-u} fill=${e("tip")} />
        <rect x=${-t} y=${u+.25} width=${t-a} height=${Math.max(0,f-u-.5)} fill=${r.cageSlope} />
        <rect x=${a} y=${u+.25} width=${t-a} height=${Math.max(0,f-u-.5)} fill=${r.cageSlope} opacity="0.8" />
        <rect x=${-a} y=${f-.32} width=${2*a} height="0.32" fill="#000" opacity="0.1" />`})}
    <!-- light catching the left edge of the spine and the bars -->
    <path d=${`M${-L+.15} ${i} V${o}`} stroke="#fff" stroke-width="0.3" />
    <path d=${`M${L-.1} ${i} V${o}`} stroke="#000" stroke-opacity="0.08" stroke-width="0.3" />
    <path d=${`M${-t+.1} ${C+.8} V${V-.8}`} stroke="#fff" stroke-opacity="0.65" stroke-width="0.25" />
  `}function ea(H,r,e){let t=i=>`url(#${H}-${i})`,{x:C,y:V}=No;return g`<g transform=${`translate(${C} ${V})`}>
    <!-- the button stands 1.2 mm proud: a small shadow below-right -->
    <circle cx="0.35" cy="0.4" r="4.25" fill="#000" opacity=${r.shadowOp*.45} filter=${t("soft2")} />
    <circle r="4.12" fill="#5f5b57" />
    <circle r="3.92" fill=${t("dome")} />
    <circle r="3.45" fill="none" stroke="#4a4744" stroke-opacity="0.65" stroke-width="0.16" />
    <circle r="2.75" fill=${t("redCore")} />
    <!-- red LED under the lens -->
    ${e.red==="off"?y:g`<g class=${`kd-led kd-red ${e.red}`} opacity=${e.red==="rapid"?1:0} style=${e.red==="standby"?`animation-duration:${e.period.toFixed(1)}s;animation-delay:${(-e.phase).toFixed(2)}s`:""}>
          <circle r=${e.trace?0:9.5} fill=${t("redBloom")} opacity=${r.bloom} />
          <circle r="2.6" fill=${t("redOn")} />
        </g>`}
    <!-- glints on the clear dome -->
    <path d="M-2.9 -1.6 A3.3 3.3 0 0 1 -0.6 -3.3" fill="none" stroke="#fff" stroke-opacity="0.9" stroke-width="0.55" stroke-linecap="round" />
    <ellipse cx="-1.1" cy="-1.5" rx="0.55" ry="0.35" fill="#fff" opacity="0.55" transform="rotate(-35 -1.1 -1.5)" />
    <path d="M1.4 3.2 A3.5 3.5 0 0 0 3.2 1.4" fill="none" stroke="#fff" stroke-opacity="0.35" stroke-width="0.3" stroke-linecap="round" />
    ${e.cueTest&&!e.trace?g`<circle class="kd-cue" r="6.2" fill="none" style="stroke: var(--aa-accent, #43a047)" stroke-width="0.7" />`:y}
  </g>`}function ta(H,r,e){let t=i=>`url(#${H}-${i})`,{x:C,y:V}=Wo;return g`<g transform=${`translate(${C} ${V})`}>
    <circle r="4.12" fill="#55524f" />
    <circle r="3.92" fill=${t("flushLens")} />
    <circle r="2.95" fill="none" stroke="#b9bbb9" stroke-opacity="0.55" stroke-width="0.22" />
    <circle r="2.7" fill=${t("greenCore")} />
    ${e.ac?g`<g class="kd-led kd-green">
          <circle r=${e.trace?0:8.5} fill=${t("greenBloom")} opacity=${r.bloom} />
          <circle r="2.65" fill=${t("greenOn")} />
        </g>`:y}
    <path d="M-2.6 -2.2 A3.4 3.4 0 0 1 -0.4 -3.35" fill="none" stroke="#fff" stroke-opacity="0.75" stroke-width="0.4" stroke-linecap="round" />
  </g>`}function Ca(H,r){let e={font:Uo,weight:400},t={font:qo,weight:700};return g`
    ${O5(H,"paint","DO NOT PAINT",{r:d8,a0:178.2,a1:209.6,cap:3,...e},r)}
    ${O5(H,"imp","IMPORTANT:",{r:d8,a0:211.4,a1:234.3,cap:Lr,...e},r)}
    ${O5(H,"see","SEE OWNER\u2019S MANUAL FOR COMPLETE OPERATING INSTRUCTIONS, ADDITIONAL MARKINGS ON BACK, DISCONNECT POWER.",{r:d8,a0:239.8,a1:416.1,cap:Lr,...t},r)}
    ${O5(H,"hush","PUSH TO HUSH",{r:nr,a0:236.4,a1:260,cap:sr,...t},r)}
    ${O5(H,"hold","PUSH AND HOLD TO TEST",{r:nr,a0:277.8,a1:317.8,cap:sr,...t},r)}
    <!-- read from below, these run anticlockwise with their tops toward the centre -->
    ${O5(H,"off","OFF",{r:A7,a0:163.6,a1:156.1,cap:3,...e},r)}
    ${O5(H,"twist","TWIST",{r:A7,a0:152.8,a1:141.1,cap:3,...e},r)}
    ${O5(H,"on","ON",{r:A7,a0:137.5,a1:131.4,cap:3,...e},r)}
    ${lr(A7-1.5,165.7,172.1,172.1,r)}
    ${lr(A7-1.5,123.6,130,123.6,r)}
    <!-- TEST WEEKLY, straight, under the button -->
    ${[[.12,.12,r.embossShadow,r.embossShadowOp],[-.08,-.08,"#ffffff",r.embossLightOp],[0,0,r.emboss,1]].map(([C,V,i,o])=>g`<text x=${Number(C)} y=${-38.24+Number(V)} text-anchor="middle" font-family=${Ko} font-weight="700"
        font-size=${(2.03/.716).toFixed(3)} textLength="19.1" lengthAdjust="spacingAndGlyphs" fill=${String(i)} fill-opacity=${Number(o)}>TEST WEEKLY</text>`)}`}var ra=[{cx:70,cy:70,rx:190,ry:92,dur:9.5,delay:0},{cx:250,cy:250,rx:220,ry:105,dur:11,delay:-3.1},{cx:380,cy:120,rx:170,ry:80,dur:8.2,delay:-5.6},{cx:150,cy:190,rx:240,ry:120,dur:12.5,delay:-8.4},{cx:320,cy:30,rx:200,ry:70,dur:10.2,delay:-1.7},{cx:20,cy:290,rx:200,ry:80,dur:9,delay:-6.9}];function Ha(H,r){return g`<g class="kd-haze" opacity=${Math.min(1,r).toFixed(3)} style="transition: opacity 3s ease">
    ${ra.map(e=>g`<ellipse class="kd-puff" cx=${e.cx} cy=${e.cy} rx=${e.rx} ry=${e.ry} fill=${`url(#${H}-haze)`}
        style=${`--a:${-320-e.cx}px;--b:${u0[0]+320-e.cx}px;animation-duration:${e.dur}s;animation-delay:${e.delay}s`} />`)}
  </g>`}function pr(H,r){let e=a=>`${r}-${a}`,t=a=>`url(#${e(a)})`,C=Yo(H.dark),V=jo(),i=g`
    <!-- FACE -->
    <path d=${V} fill=${t("face")} />
    <!-- the rounded edge: catches the light along the upper left, falls into shade at the lower right -->
    <path d=${V} fill="none" stroke=${t("rim")} stroke-width="2.4" transform="scale(0.9811)" />
    <path d=${V} fill="none" stroke="#000" stroke-opacity="0.22" stroke-width="0.35" />
    <circle r=${Io+.2} fill="none" stroke="#fff" stroke-opacity="0.5" stroke-width="0.3" />
    <!-- keyhole panel: very slightly raised, its 1.5 mm bevel lit on the left -->
    <path d=${Qo()} fill="none" stroke=${t("bevel")} stroke-width=${dr.bevel} />
    ${Ca(r,C)}
    ${Xo(r)}
    ${ta(r,C,H)}
    ${ea(r,C,H)}
    ${Jo(r,C)}
  `,o=g`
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
      <radialGradient id=${e("flange")} gradientUnits="userSpaceOnUse" cx="0" cy="0" r=${j4}>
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
      <linearGradient id=${e("tip")} gradientUnits="userSpaceOnUse" x1=${-m2.x} y1="0" x2=${m2.x} y2="0">
        <stop offset="0" stop-color="#ffffff" />
        <stop offset="0.6" stop-color=${C.cage} />
        <stop offset="1" stop-color=${C.cageSlope} />
      </linearGradient>
      <linearGradient id=${e("winL")} gradientUnits="userSpaceOnUse" x1=${-m2.x} y1="0" x2=${-m2.spine} y2="0">
        <stop offset="0" stop-color="#121710" />
        <stop offset="0.24" stop-color="#1f271d" />
        <stop offset="0.36" stop-color="#5f6c65" />
        <stop offset="1" stop-color="#8e9b95" />
      </linearGradient>
      <linearGradient id=${e("winR")} gradientUnits="userSpaceOnUse" x1=${m2.spine} y1="0" x2=${m2.x} y2="0">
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
        ${[0,1,2,3,4].map(a=>g`<rect x=${-m2.x} y=${m2.row0+a*m2.pitch} width=${2*m2.x} height=${m2.rowH} />`)}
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
      <radialGradient id=${e("warm")} gradientUnits="userSpaceOnUse" cx=${or-120} cy=${ar} r="330">
        <stop offset="0" stop-color="#ff9a52" stop-opacity="0.22" />
        <stop offset="1" stop-color="#ff9a52" stop-opacity="0" />
      </radialGradient>
      <filter id=${e("soft")} x="-30%" y="-20%" width="160%" height="140%"><feGaussianBlur stdDeviation="1.3" /></filter>
      <filter id=${e("soft2")} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.35" /></filter>
    </defs>`;return H.trace?x`<svg viewBox=${`0 0 ${ir.w} ${ir.h}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label="Kidde HD135F heat alarm">
      ${o}
      <g transform=${`translate(${Ro} ${Po}) scale(${Fo}) rotate(${Bo}) translate(${Do} 0)`}>${i}</g>
    </svg>`:x`<svg viewBox=${`0 0 ${u0[0]} ${u0[1]}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label="Kidde HD135F heat alarm on the ceiling">
    ${o}
    <!-- warm cast over the ceiling while hot gas flows along it -->
    <rect x="0" y="0" width=${u0[0]} height=${u0[1]} fill=${t("warm")} opacity=${Math.min(1,H.heat).toFixed(3)}
      style="transition: opacity 2.5s ease" />
    <g transform=${`translate(${or} ${ar}) scale(${Eo})`}>
      <!-- light the unit blocks from the ceiling around it -->
      <circle cx="3" cy="5" r="96" fill=${t("ceiling")} />
      <!-- TRIM RING flange at the ceiling, in the shade of the body near its edge -->
      <circle r=${j4} fill=${t("flange")} />
      <circle r=${j4-.75} fill="none" stroke=${t("lip")} stroke-width="1.3" />
      <circle r=${j4} fill="none" stroke="#000" stroke-opacity="0.18" stroke-width="0.3" />
      <circle r="69" fill=${t("bodyShadow")} />
      ${i}
    </g>
    ${H.heat>.01?Ha(r,H.heat):y}
  </svg>`}var mr=`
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
`;var Va=135;function cr(){let H="demo_kidde_zen17",r="demo_garage_zse44",e="garage_heat_alarm",t="garage_sensor",C=`binary_sensor.${e}_overheat_detected`,V=`sensor.${t}_air_temperature`,i=0,o="idle",a=0,L=30,n=130,s=!1,M=NaN,l="";return{platform:"zwave_js",device:X(H,"Zooz","ZEN17","Garage Heat Alarm",{model_id:"ZEN17",sw_version:"1.30",hw_version:"2",area_id:"garage"}),extraDevices:[X(r,"Zooz","ZSE44","Garage Sensor",{model_id:"ZSE44",sw_version:"1.20",area_id:"garage"})],entities:[{entity_id:C,state:"off",attributes:{friendly_name:"Garage Heat Alarm Overheat detected",device_class:"heat"},reg:{entity_category:"diagnostic"}},{entity_id:`switch.${e}`,state:"off",attributes:{friendly_name:"Garage Heat Alarm"}},{entity_id:`switch.${e}_2`,state:"off",attributes:{friendly_name:"Garage Heat Alarm (2)"}},{entity_id:`sensor.${e}_node_status`,state:"alive",attributes:{friendly_name:"Garage Heat Alarm Node status",device_class:"enum",options:["alive","asleep","awake","dead","unknown"]},reg:{translation_key:"node_status",entity_category:"diagnostic"}},{entity_id:`button.${e}_ping`,state:"unknown",attributes:{friendly_name:"Garage Heat Alarm Ping"},reg:{translation_key:"ping",entity_category:"diagnostic"}},{entity_id:V,state:"68.9",attributes:{friendly_name:"Garage Sensor Air temperature",device_class:"temperature",unit_of_measurement:"\xB0F",state_class:"measurement"},reg:{device_id:r}},{entity_id:`sensor.${t}_humidity`,state:"47",attributes:{friendly_name:"Garage Sensor Humidity",device_class:"humidity",unit_of_measurement:"%",state_class:"measurement"},reg:{device_id:r}},{entity_id:`sensor.${t}_battery_level`,state:"92",attributes:{friendly_name:"Garage Sensor Battery level",device_class:"battery",unit_of_measurement:"%",state_class:"measurement"},reg:{device_id:r,entity_category:"diagnostic"}}],service(p,m,u,f){let h=String(f.entity_id??"");if(m==="switch"){let v=p.get(h)?.state==="on";p.set(h,u==="turn_on"?"on":u==="turn_off"||v?"off":"on")}else m==="button"&&u==="press"&&p.set(h,new Date().toISOString());return!0},tick(p,m){i+=m;let u=p.get(V)?.state??"69";if((u!==l||!Number.isFinite(M))&&(M=Number(u)),!Number.isFinite(M))return;let f=M,h=69+1.5*Math.sin(i/140),v=c=>1-Math.exp(-m/c),A=f;switch(o){case"idle":A=f+(h-f)*v(60),i>=n?(o="rise",a=i+85):i>=L&&(o="test",a=i+7,s=!0,p.set(C,"on"));break;case"test":i>=a&&(o="idle",L=i+110,s=!1,p.set(C,"off"));break;case"rise":A=f+(158-f)*v(26),i>=a&&(o="fall");break;case"fall":A=f+(h-f)*v(38),A<h+2&&(o="idle",n=i+480,L=Math.max(L,i+60));break}if(M=A,l=A.toFixed(1),l!==u&&p.set(V,l),o==="rise"||o==="fall"){let c=A>=Va;c!==s&&(s=c,p.set(C,c?"on":"off"))}}}}var i3=135,m8=100,ia=120,Ar=12e4,c8=6e4,h7=2e4,oa=/battery|tamper|cover|online|offline|connect|node_status|firmware|update|end_of_life|eol|replace|fault|malfunction|idle|power|test|hush|identif|locate|lost|reset|signal|ping|co_alarm|hardwire_co|carbon_monoxide|water|freeze|leak|motion|occupancy/,aa=["battery","battery_charging","tamper","connectivity","update","power","plug","running","moving","light","carbon_monoxide","moisture","cold","motion","occupancy","presence","vibration"],ur=new RegExp(["cpu|chip|soc|processor|board|internal|battery|device_temp|mcu|pcb|heat_?sink","freezer|fridge|refrigerator|oven|cooler|probe","water|pool|hot_?tub|dhw|boiler(?!_room)|furnace(?!_room)|supply|return|exhaust|extract|flue|buffer|solar_|collector","compressor|condenser|evaporator|inverter|charger|connector|evse|wallbox","outdoor|outside|dew|feels|apparent|forecast|setpoint|setting|target","(^|_)(spa|heaters?|handle)(_|\\d|$)"].join("|")),A8=["kidde","kidde_homesafe"],La=new Set(["zooz","zen16","zen17","zen55","kidde","ecolink","ring","relay","universal","smoke","heat","alarm","listener","detector","sensor","node","input","firefighter","homesafe","the","module","contact","zwave","wave","signal"]),na=/zen\s*55|ff-?zwave|firefighter/i,sa=/zen\s*1[67]\b|multi\s*relay|universal relay/i,Ma=/\bheat\s*(alarm|detector|sensor)|\bhd135/i,la=new Set(["basement","cellar","crawlspace","crawl","utility","mechanical","boiler","furnace","attic","loft","kitchen","pantry","bedroom","nursery","office","study","den","living","lounge","family","dining","hall","hallway","landing","stairs","stairway","upstairs","downstairs","bathroom","laundry","mudroom","foyer","entry","entryway","porch","deck","patio","yard","garden","shed","workshop","barn","garage","closet","playroom","gym","sunroom","library","outdoor","outside"]),f7=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"],u8=H=>H.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"");function da(H,r){return r==="\xB0C"?H*1.8+32:r==="K"?(H-273.15)*1.8+32:H}function pa(H){if(H==null||H==="")return;if(H instanceof Date)return Number.isNaN(H.getTime())?void 0:new Date(H.getUTCFullYear(),H.getUTCMonth(),H.getUTCDate());let r=String(H).trim(),e=/^(\d{4})-(\d{1,2})(?:-(\d{1,2}))?/.exec(r);if(e)return new Date(Number(e[1]),Number(e[2])-1,Number(e[3]??1));if(e=/^(\d{4})[\s/.,-]*([a-z]{3})[a-z]*\.?(?:[\s/.,-]*(\d{1,2}))?$/i.exec(r),e&&f7.includes(e[2].toLowerCase()))return new Date(Number(e[1]),f7.indexOf(e[2].toLowerCase()),Number(e[3]??1));if(e=/^([a-z]{3})[a-z]*\.?[\s/.,-]*(?:(\d{1,2})[\s/.,-]+)?(\d{4})$/i.exec(r),e&&f7.includes(e[1].toLowerCase()))return new Date(Number(e[3]),f7.indexOf(e[1].toLowerCase()),Number(e[2]??1));if(e=/^(\d{1,2})[/.-](\d{4})$/.exec(r),e)return new Date(Number(e[2]),Number(e[1])-1,1);if(e=/^(\d{4})$/.exec(r),e)return new Date(Number(e[1]),0,1)}function hr(H){let r=new Map;for(let e of Object.values(H.entities??{})){if(!e.device_id||!e.entity_id.startsWith("binary_sensor."))continue;let t=H.states[e.entity_id];if(!t)continue;let C=e.entity_id.slice(14),V=t.attributes.device_class,i=H.devices?.[e.device_id],o=`${i?.model??""} ${i?.model_id??""}`,a=0;/overheat_detected$|heat_alarm|heat_detected/.test(C)||V==="heat"?a=sa.test(o)?3:1:/hardwire_?smoke/.test(C)?a=2:(V==="smoke"||/smoke_detected$/.test(C))&&(a=1),a&&(na.test(o)&&(a+=1),Ma.test(`${i?.name_by_user??""} ${i?.name??""}`)&&(a+=2),r.set(e.device_id,Math.max(r.get(e.device_id)??0,a)))}return[...r.entries()].filter(([,e])=>e>=2).sort((e,t)=>t[1]-e[1]).map(([e])=>e)}var v7=class extends C1{constructor(){super(...arguments);this.primaryRole="alarm";this.viewBox=u0;this.defaultName="Kidde HD135F Heat Alarm";this.roleSpecs={alarm:{domains:["binary_sensor"],patterns:[/overheat_detected$/,/heat_(alarm|detected)/,/hardwire_?smoke/,/(^|_)interconnect/,/smoke_detected$/,/smoke_alarm$/],names:[/heat|hardwire|interconnect|hd135/i],deviceClasses:["heat","smoke","safety","sound","problem","door","opening","window","garage_door"],filter:e=>!oa.test(e.objectId)&&!aa.includes(String(e.state?.attributes.device_class??"")),anyOfDomain:!0},test:{domains:["button"],keys:["test"],patterns:[/(^|_)test$/],names:[/\btest\b/i],filter:e=>!/ping|identify|idle|reset|restart|reboot|clear/.test(e.objectId)},hush:{domains:["button"],keys:["hush"],patterns:[/(^|_)(hush|silence)$/],names:[/hush|silence/i]},battery:{domains:["sensor","binary_sensor"],deviceClasses:["battery"],units:["%"],patterns:[/battery(_level)?$/,/battery_state$/]},battery_low:{domains:["binary_sensor"],deviceClasses:["battery"],patterns:[/low_battery|battery_low|replace_battery/]},problem:{domains:["binary_sensor"],deviceClasses:["problem"],patterns:[/fault|problem|end_of_life|malfunction/],filter:e=>!/battery|test/.test(e.objectId)},tamper:{domains:["binary_sensor"],deviceClasses:["tamper"],patterns:[/tamper|cover_removed/]},connectivity:{domains:["binary_sensor","sensor"],keys:["node_status"],deviceClasses:["connectivity"],patterns:[/node_status$/,/(^|_)online$/,/connectivity$/]},power:{domains:["binary_sensor"],deviceClasses:["power","plug"],patterns:[/ac_power|mains|ac_present|power_status/],names:[/\bac\b|mains/i],filter:e=>!/disconnect|lost|fail|outage|off$/.test(e.objectId)},temperature:{domains:["sensor"],deviceClasses:["temperature"],units:["\xB0F","\xB0C","K"],patterns:[/temperature$/,/_temp$/],filter:e=>!ur.test(e.objectId)&&e.reg?.entity_category!=="diagnostic"&&!A8.includes(e.reg?.platform??"")}};this.period=30+Math.random()*10;this.phase=Math.random()*this.period;this.tempNearby=!1;this.confirmUntil=0;this.timers=new Set}static getConfigElement(){return document.createElement("kidde-hd135f-card-editor")}static getStubConfig(e){try{let t=e?.entities?hr(e):[];if(t.length)return{device:t[0]}}catch{}return{demo:!0}}getCardSize(){return 7}demoFixture(){return cr()}hasPower(){return!1}isOn(){return this.mode()!=="offline"}defaultDevice(e){return hr(e)[0]}afterResolve(e){if(this.tempNearby=!1,this.roles.temperature)return;let t=this.roles.alarm;if(t&&A8.includes(e.entities?.[t]?.platform??""))return;let C=this.nearbyTemperature(e);C&&(this.roles.temperature=C,this.tempNearby=!0)}nearbyTemperature(e){let t=this.roles.alarm,C=t?e.entities?.[t]:void 0,V=C?.device_id??this.deviceId,i=V?e.devices?.[V]:void 0,o=C?.area_id??i?.area_id??void 0,a=i?.name_by_user||i?.name||String(this.ent("alarm")?.attributes.friendly_name??""),L=u8(a).split("_").find(l=>l.length>=4&&!La.has(l)),n=new Set(u8(`${a} ${o&&e.areas?.[o]?.name||""}`).split("_")),s,M=0;for(let[l,p]of Object.entries(e.states)){if(!l.startsWith("sensor.")||p.attributes.device_class!=="temperature"||!["\xB0F","\xB0C","K"].includes(String(p.attributes.unit_of_measurement)))continue;let m=l.slice(7);if(ur.test(m))continue;let u=e.entities?.[l];if(u?.entity_category==="diagnostic"||V&&u?.device_id===V||A8.includes(u?.platform??"")||u8(`${m} ${String(p.attributes.friendly_name??"")}`).split("_").some(A=>la.has(A)&&!n.has(A)))continue;let h=u?.area_id??(u?.device_id?e.devices?.[u.device_id]?.area_id:void 0),v=0;o&&h===o&&(v+=10),L&&m.startsWith(`${L}_`)&&(v+=6),v&&(u?.hidden&&(v-=2),/(^|_)(air|room|ambient|ceiling)(_|$)/.test(m)&&(v+=1),v>M&&(s=l,M=v))}return M>=6?s:void 0}later(e){let t=setTimeout(()=>{this.timers.delete(t),this.bump()},e);this.timers.add(t)}disconnectedCallback(){super.disconnectedCallback();for(let e of this.timers)clearTimeout(e);this.timers.clear()}willUpdate(e){super.willUpdate(e),this.trackGuidedTest();let t=this.ent("test")?.state,C=this.remoteTestAge();t&&t!==this.testSeen&&C!==void 0&&C>=0&&C<h7&&(this.testSeen=t,this.later(h7-C+200))}trackGuidedTest(){let e=this.guided;if(!e)return;let t=Date.now();if(e.done){t-(e.at??t)>c8&&(this.guided=void 0);return}let C=this.st("alarm")==="on";C&&!e.on&&(e.on=t),!C&&e.on?(e.off=t,e.done="pass",e.at=t,this.later(c8+100)):!e.on&&t-e.start>Ar&&(e.done="timeout",e.at=t,this.later(c8+100))}guidedRunning(){return!!this.guided&&!this.guided.done}remoteTestAge(){let e=this.ent("test"),t=e?Date.parse(e.state):NaN;return this.pending("test",!1)?0:Number.isFinite(t)?Date.now()-t:void 0}remoteTesting(){let e=this.remoteTestAge();return e!==void 0&&e>=-5e3&&e<h7}userUnit(){return this.h?.config?.unit_system?.temperature==="\xB0C"?"\xB0C":"\xB0F"}tempF(){let e=this.ent("temperature");if(!n1(e))return;let t=parseFloat(e.state);if(Number.isFinite(t))return da(t,e.attributes.unit_of_measurement??this.userUnit())}inUnit(e){return this.userUnit()==="\xB0C"?(e-32)/1.8:e}fmtTemp(e){let t=this.inUnit(e);return this.fmt(t,Math.abs(t)<100&&this.userUnit()==="\xB0C"?1:0)}tripText(){return this.userUnit()==="\xB0C"?"57\xA0\xB0C":`${i3}\xA0\xB0F`}acPower(){let e=this.ent("power");return n1(e)?e.state==="on":!0}bridgeOffline(){let e=this.ent("alarm");if(!n1(e))return!0;let t=this.ent("connectivity");return t?t.entity_id.startsWith("sensor.")?t.state==="dead":t.state==="off":!1}mode(){let e=this.ent("alarm");if(!e||this.bridgeOffline())return"offline";let t=this.tempF();return e.state==="on"?t!==void 0&&t>=ia?"alarm":this.guidedRunning()||this.remoteTesting()?"test":t===void 0?"alarm":"sounding":this.remoteTesting()?"test":"standby"}heat(){let e=this.tempF();return e===void 0||e<=95?0:Math.min(1,(e-95)/55)}bridgeName(){let e=this.h,t=this.eid("alarm"),C=t?e?.entities?.[t]:void 0,V=C?.device_id?e?.devices?.[C.device_id]:void 0,i=V?.model&&V?.manufacturer?`${V.manufacturer} ${V.model}`.replace(/\s*\(.*\)$/,""):"";if(i&&i.length<=20)return i;let o=V?.model_id&&V.model_id.length<=12?V.model_id:void 0;return o&&V?.manufacturer?`${V.manufacturer} ${o}`:V?.name_by_user||V?.name||i||"the bridge"}replaceBy(){let e=pa(this._config?.date_code);if(!(!e||Number.isNaN(e.getTime())))return new Date(e.getFullYear()+10,e.getMonth(),e.getDate())}monthYear(e){try{return e.toLocaleDateString(this.h?.locale?.language||void 0,{month:"short",year:"numeric"})}catch{return`${f7[e.getMonth()]} ${e.getFullYear()}`}}clock(e){try{return new Date(e).toLocaleTimeString(this.h?.locale?.language||void 0,{hour:"numeric",minute:"2-digit"})}catch{return new Date(e).toTimeString().slice(0,5)}}batteryInfo(){let e=this.ent("battery"),t=this.isTrue("battery_low");if(!n1(e))return{low:t};if(e.entity_id.startsWith("binary_sensor."))return{low:t||e.state==="on",entity:e};let C=parseFloat(e.state);return{pct:Number.isFinite(C)?C:void 0,low:t||Number.isFinite(C)&&C<=20,entity:e}}where(){let e=this.ent("temperature");if(!e)return"";let t=this.h,C=t?.entities?.[e.entity_id],V=C?.device_id?t?.devices?.[C.device_id]:void 0,i=C?.area_id??V?.area_id;return(i?t?.areas?.[i]?.name:void 0)||V?.name_by_user||V?.name||"Nearby"}statusText(){let e=this.ent("alarm");if(!e)return"Not found";let t=this.mode(),C=this.tempF();switch(t){case"offline":return e.state==="unknown"?"Waiting for the first report":"No signal from the bridge";case"alarm":return C!==void 0?`Heat alarm \xB7 ${this.fmtTemp(C)}\xA0${this.userUnit()} nearby`:"Alarm sounding";case"sounding":return"Sounding \xB7 set off on the interconnect";case"test":return"Test \xB7 alarms sounding"}return this.guidedRunning()?"Test \xB7 waiting for the alarm":["Standby",this.acPower()?"AC power":"battery backup"].join(" \xB7 ")}alerts(){let e=[];if(!this.ent("alarm"))return e;let C=this.mode(),V=this.tempF(),i=this.bridgeName();C==="alarm"?e.push({icon:kt,tone:"error",text:V!==void 0?`Heat alarm: the air at the alarm is above ${this.tripText()}. Check for fire; if there is one, get out and call the fire department.`:"The alarm is sounding. Check for fire; if there is one, get out and call the fire department."}):C==="sounding"?e.push({icon:L6,tone:"error",text:`Every alarm on the interconnect is sounding, but ${this.where().toLowerCase()==="nearby"?"the air here":this.where()} reads ${this.fmtTemp(V??0)}\xA0${this.userUnit()}, so another alarm (or a test) probably set it off. Check the other alarms.`}):C==="test"?e.push({icon:_1,tone:"info",text:this.guidedRunning()?"Test received: the alarm reached Home Assistant. Let go of TEST; the horns stop a few seconds later.":"Test running: every alarm on the interconnect sounds for a few seconds."}):C==="offline"&&e.push({icon:l1,tone:"warn",text:`${i} isn't reporting, so this card can't see the alarm. The alarm itself still works on its own.`});let o=this.guided;if(o&&C!=="test"&&C!=="alarm")if(!o.done)e.push({icon:f4,tone:"info",text:"Press and hold TEST on the alarm for 5\xA0seconds. Every alarm on the interconnect sounds; the card waits up to 2\xA0minutes for it to arrive."});else if(o.done==="pass"){let n=o.on!==void 0&&o.off!==void 0?Math.round((o.off-o.on)/1e3):void 0;e.push({icon:_1,tone:"info",text:`Test passed at ${this.clock(o.off??Date.now())}: the alarm reached Home Assistant${n?`, sounded for ${n}\xA0s`:""} and reset.`})}else e.push({icon:l1,tone:"warn",text:`No alarm reached Home Assistant. If the horn sounded, check the relay module and ${i}; if it didn't, check the alarm's power and battery.`});this.acPower()||e.push({icon:U0,tone:"warn",text:"No AC power: the alarm is running on its 9\xA0V backup battery."}),C!=="alarm"&&V!==void 0&&V>m8&&V<i3&&e.push({icon:e2,tone:"warn",text:`${this.fmtTemp(V)}\xA0${this.userUnit()} here is above the ${this.userUnit()==="\xB0C"?"38\xA0\xB0C":"100\xA0\xB0F"} the alarm is rated for at the ceiling, so it may sound.`}),V!==void 0&&V<32&&C==="standby"&&e.push({icon:_1,tone:"info",text:"Below freezing the TEST button may not set the alarm off. Test with a hair dryer about 1\xA0ft from the sensor instead."});let a=this.batteryInfo();if(a.low&&e.push({icon:v2,tone:"warn",text:`${i} battery is low${a.pct!==void 0?` (${this.fmt(a.pct)}\xA0%)`:""}. Replace it so alarms keep reaching Home Assistant.`}),this.isTrue("problem")){let n=String(this.ent("problem")?.attributes.friendly_name??"The bridge");e.push({icon:l1,tone:"warn",text:`${n}: problem reported.`})}this.isTrue("tamper")&&e.push({icon:l1,tone:"warn",text:`${i}: cover removed or tampered with.`});let L=this.replaceBy();if(L){let n=(L.getTime()-Date.now())/864e5;n<0?e.push({icon:x5,tone:"error",text:`Past its 10-year life (${this.monthYear(L)}). Replace the alarm.`}):n<365&&e.push({icon:x5,tone:"warn",text:`Replace the alarm by ${this.monthYear(L)}, 10 years after its date code.`})}return e}stats(){let e=[],t=this.mode(),C=this.tempF(),V=this.ent("temperature");V&&e.push({key:"temp",icon:e2,label:this.tempNearby?this.where():"Temperature",value:C===void 0?"\u2014":this.fmtTemp(C),unit:C===void 0?void 0:this.userUnit(),sub:`Alarm at ${this.tripText()}`,tone:C===void 0?void 0:C>=i3?"error":C>m8?"warn":void 0,entity:V.entity_id});let i={offline:"No signal",standby:"Quiet",alarm:"Sounding",sounding:"Sounding",test:"Test"};if(e.push({key:"alarm",icon:t==="standby"?L6:i5,label:"Alarm",value:i[t],sub:`via ${this.bridgeName()}`,tone:t==="standby"?"good":t==="alarm"||t==="sounding"?"error":t==="offline"?"warn":void 0,entity:this.eid("alarm")}),this.ent("power")){let L=this.acPower();e.push({key:"ac",icon:L?V5:U0,label:"Power",value:L?"AC":"Battery",sub:L?"Green LED on":"9\xA0V backup",tone:L?void 0:"warn",entity:this.eid("power")})}let o=this.batteryInfo();o.entity&&e.push({key:"bat",icon:o.low?v2:z0,label:"Battery",value:o.pct!==void 0?this.fmt(o.pct):o.low?"Low":"OK",unit:o.pct!==void 0?"%":void 0,sub:this.bridgeName(),tone:o.low?"warn":void 0,entity:o.entity.entity_id});let a=this.replaceBy();if(a){let L=(a.getTime()-Date.now())/864e5;e.push({key:"life",icon:x5,label:"Replace by",value:this.monthYear(a),sub:"10 years from date code",tone:L<0?"error":L<365?"warn":void 0})}return e}view(){let e=this.mode(),t=this.guided,C=e==="alarm"||e==="test"&&this.guidedRunning();return{ac:this.acPower(),red:C?"rapid":"standby",heat:this.heat(),cueTest:!!t&&!t.done&&!t.on,period:this.period,phase:this.phase,dark:this.dark}}renderStage(){return pr(this.view(),this.uid)}renderOverlay(){let e=this.mode(),t=this.tempF(),C=!!this.ent("temperature"),V=e==="alarm"||e==="sounding"||e==="test",i=32,o=150,a=L=>`${(Math.max(0,Math.min(1,(L-i)/(o-i)))*100).toFixed(1)}%`;return x`${C?x`<div class="hero left">
          <div class="big ${t!==void 0&&t>=i3?"hot":""}">
            ${t===void 0?"\u2014":this.fmtTemp(t)}<span class="u">${this.userUnit()}</span>
          </div>
          <div class="cap">${this.where()}</div>
          <div class="kd-gauge" title=${`Alarm at ${this.tripText()}`}>
            <div class="fill ${t!==void 0&&t>=i3?"hot":t!==void 0&&t>m8?"warm":""}" style=${`width:${t===void 0?"0%":a(t)}`}></div>
            <div class="trip" style=${`left:${a(i3)}`}></div>
          </div>
          <div class="cap2">Alarm at ${this.tripText()}</div>
        </div>`:y}
    ${V?x`<div class="kd-horn ${e==="test"?"test":""}">${F(i5)}<span>Horn sounding · 85\u00a0dB</span></div>`:y}`}renderControls(){let e=this.mode(),t=this.eid("test"),C=Date.now()<this.confirmUntil,V=this.guided,i=e==="alarm"||e==="sounding"||e==="test",o;if(t)o=x`<button
        class="chip ${C?"confirm":""}"
        title="Sounds every alarm on the interconnect"
        @click=${()=>this.pressTest()}
      >
        ${F(f4)} ${C?"Sound every alarm? Tap again":"Test"}
      </button>`;else{let n=!!V&&!V.done;o=x`<button
        class="chip ${n?"on":""}"
        title="Watch for the alarm while you press TEST on it"
        @click=${()=>this.guidedTest()}
      >
        ${F(f4)} ${n?"Cancel test":"Test"}
        ${n?x`<span class="state">${V?.on?"Received":"Waiting"}</span>`:y}
      </button>`}let a=this.eid("hush")&&i?x`<button class="chip" title="Hush the smart alarm (the HD135F has no hush)" @click=${()=>this.press("hush")}>
            ${F(b5)} Hush
          </button>`:y;return x`<div class="chips">${o}${a}</div>
      <div class="hint">${t?"Test sounds every alarm on the interconnect for a few seconds.":"Test weekly: press and hold TEST on the alarm for 5\xA0seconds. Every alarm on the interconnect sounds."}</div>`}pressTest(){let e=this.eid("test");e&&(Date.now()<this.confirmUntil?(this.confirmUntil=0,this.setPending("test",!0,h7),this.later(h7+200),this.call("button","press",{entity_id:e})):(this.confirmUntil=Date.now()+4e3,this.later(4100),this.bump()))}guidedTest(){this.guided&&!this.guided.done?this.guided=void 0:(this.guided={start:Date.now()},this.later(Ar+200)),this.bump()}press(e){let t=this.eid(e);t&&this.call("button","press",{entity_id:t})}};v7.styles=[o1,s1,z`${v1(mr)}`,z`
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
    `];var R5=.4765625,o3=41/64,P5=class{constructor(r,e){this.w=r;this.h=e;this.d=new Uint8Array(r*e)}get(r,e){return r>=0&&e>=0&&r<this.w&&e<this.h?this.d[e*this.w+r]:0}set(r,e,t=1){r=Math.round(r),e=Math.round(e),r>=0&&e>=0&&r<this.w&&e<this.h&&(this.d[e*this.w+r]=t)}rect(r,e,t,C,V=1){for(let i=0;i<C;i++)for(let o=0;o<t;o++)this.set(r+o,e+i,V)}blit(r,e,t){for(let C=0;C<r.h;C++)for(let V=0;V<r.w;V++)r.d[C*r.w+V]&&this.set(e+V,t+C)}clear(){this.d.fill(0)}},Q4=class extends P5{constructor(){super(128,64)}};function x8(H){let r=Math.max(...H.map(t=>t.length)),e=new P5(r,H.length);return H.forEach((t,C)=>{for(let V=0;V<t.length;V++)t[V]==="#"&&e.set(V,C)}),e}var Sr={w:18,h:24,v:5,b:4,mid:9,gap:4,flag:4},Zr={w:12,h:16,v:3,b:3,mid:6,gap:3,flag:2};function ma(H,r){let{w:e,h:t,v:C,b:V,mid:i}=H,o=[0,0,e,V],a=[0,i,e,V],L=[0,t-V,e,V],n=[0,0,C,t],s=[e-C,0,C,t],M=[0,0,C,i+V],l=[e-C,0,C,i+V],p=[0,i,C,t-i],m=[e-C,i,C,t-i],u=e,f;switch(r){case"0":f=[o,L,n,s];break;case"1":u=H.flag+C,f=[[H.flag,0,C,t],[0,0,H.flag,V]];break;case"2":f=[o,l,a,p,L];break;case"3":f=[o,s,[C,i,e-C,V],L];break;case"4":f=[M,a,[e-C,V,C,t-V]];break;case"5":f=[o,M,a,m,L];break;case"6":f=[o,n,a,m,L];break;case"7":f=[o,s,[0,0,C,i]];break;case"8":f=[o,a,L,n,s];break;case"9":f=[o,M,s,a,L];break;case".":u=C,f=[[0,t-V,C,V]];break;case":":u=C-1,f=[[0,i-V-1,C-1,V],[0,t-V*2-1,C-1,V]];break;case"-":u=Math.round(e*.72),f=[[0,i,u,V]];break;case"+":{u=Math.round(e*.72);let v=Math.round((u-C)/2);f=[[0,i,u,V],[v,i-V,C,V*3]];break}case" ":f=[];break;case"\xB0":return x8([".#######.","#########","#########","###...###","###...###","#########","#########",".#######."]);default:return}let h=new P5(u,t);for(let[v,A,c,b]of f)h.rect(v,A,c,b);return h}var ca={a:"3:.#####.|.....##*2|.######|##...##*2|.######",b:"0:##.....*3|######.|##...##*5|######.",c:"3:.#####|##....*5|.#####",d:"0:.....##*3|.######|##...##*5|.######",e:"3:.#####.|##...##*2|#######|##.....*2|.######",f:"0:..####|.##...*2|#####.|.##...*6",g:"3:.######|##...##*5|.######|.....##*2|.#####.",h:"0:##.....*3|######.|##...##*6",i:"1:##|..|##*7",j:"1:..##|....|..##*9|###.",k:"0:##.....*3|##...##|##..##.|##.##..|####...|##.##..|##..##.|##...##",l:"0:##*10",m:"3:#########.|##..##..##*6",n:"3:######.|##...##*6",o:"3:.#####.|##...##*5|.#####.",p:"3:######.|##...##*5|######.|##.....*3",q:"3:.######|##...##*5|.######|.....##*3",r:"3:######|##..##|##....*5",s:"3:.######|##.....*2|.#####.|.....##*2|######.",t:"0:.##...*3|#####.|.##...*5|..####",u:"3:##...##*6|.######",v:"3:##...##*4|.##.##.*2|..###..",w:"3:##......##*2|##..##..##*4|.########.",x:"3:##...##*2|.##.##.|..###..|.##.##.|##...##*2",y:"3:##...##*6|.######|.....##*2|.#####.",z:"3:#######|.....##|....##.|..###..|.##....|##.....|#######",A:"0:.#####.|##...##*3|#######|##...##*5",B:"0:######.|##...##*3|######.|##...##*4|######.",C:"0:.######|##.....*8|.######",D:"0:######.|##...##*8|######.",E:"0:#######|##.....*3|######.|##.....*4|#######",F:"0:#######|##.....*3|######.|##.....*5",G:"0:.######|##.....*3|##..###|##...##*4|.######",H:"0:##...##*4|#######|##...##*5",I:"0:######|..##..*8|######",J:"0:.....##*8|##...##|.#####.",K:"0:##...##|##..##.|##.##..|####...|###....|####...|##.##..|##..##.|##...##*2",L:"0:##.....*9|#######",M:"0:###....###|####..####|##.####.##|##..##..##|##......##*6",N:"0:##....##|###...##|####..##|##.##.##|##..####|##...###|##....##*4",O:"0:.#####.|##...##*8|.#####.",P:"0:######.|##...##*3|######.|##.....*5",Q:"0:.#####.|##...##*6|##.#.##|##..##.|.###.##",R:"0:######.|##...##*3|######.|##.##..|##..##.|##...##*3",S:"0:.######|##.....*3|.#####.|.....##*4|######.",T:"0:########|...##...*9",U:"0:##...##*9|.#####.",V:"0:##...##*6|.##.##.*2|..###..*2",W:"0:##......##*4|##..##..##*4|##.####.##|.###..###.",X:"0:##...##*2|.##.##.*2|..###..*2|.##.##.*2|##...##*2",Y:"0:##....##*2|.##..##.*2|..####..|...##...*5",Z:"0:#######|.....##|....##.*2|...##..|..##...|.##....*2|##.....|#######","(":"0:.##|##.*10|.##",")":"0:##.|.##*10|##.","%":"0:###....##|#.#...##.|###...##.|.....##..|....##...|...##....|..##.....|.##...###|.##...#.#|##....###",".":"8:##*2",":":"3:##*2|..*3|##*2","-":"6:#####","+":"4:..##..*2|######|..##..*2","/":"0:....##*2|...##.*2|..##..*2|.##...*2|##....*2"," ":"0:...."},Aa=13,h8=new Map;function fr(H){if(h8.has(H))return h8.get(H);let r=ca[H],e;if(r){let[t,C]=r.split(":"),V=[];for(let o of C.split("|")){let[a,L]=o.split("*");for(let n=0;n<Number(L??1);n++)V.push(a)}let i=V[0].length;e=new P5(i,Aa),V.forEach((o,a)=>{for(let L=0;L<o.length;L++)o[L]==="#"&&e.set(L,Number(t)+a)})}return h8.set(H,e),e}var f8=new Map;function _r(H,r){if(H==="small")return fr(r)??fr(r.toLowerCase());let e=`${H}${r}`;return f8.has(e)||f8.set(e,ma(H==="big"?Sr:Zr,r)),f8.get(e)}function wr(H){return H==="big"?Sr.gap:H==="med"?Zr.gap:2}function v8(H,r){let e=0,t=0;for(let C of r){let V=_r(H,C);V&&(e+=V.w,t++)}return t?e+wr(H)*(t-1):0}function kr(H,r,e,t,C){let V=wr(r),i=t;for(let o of e){let a=_r(r,o);a&&(H.blit(a,i,C),i+=a.w+V)}return i-V}function T5(H,r,e,t,C,V){let i=v8(r,e),o=V==="left"?t:V==="center"?Math.round(t-i/2):t-i;kr(H,r,e,o,C)}function x7(H,r,e,t=H/2,C=r/2){let V=new P5(H,r);for(let i=0;i<r;i++)for(let o=0;o<H;o++){let a=(o+.5-t)*R5,L=(i+.5-C)*o3;e(a,L)&&V.set(o,i)}return V}function ua(H,r,e,t,C,V){let i=C-e,o=V-t,a=Math.max(0,Math.min(1,((H-e)*i+(r-t)*o)/(i*i+o*o)));return Math.hypot(H-e-a*i,r-t-a*o)}function vr(H,r,e,t){return(C,V)=>{let i=Math.hypot(C,V);if(i<=H)return!0;if(i<r||i>e)return!1;for(let o=0;o<8;o++){let a=o*Math.PI/4,L=Math.cos(a),n=Math.sin(a);if(ua(C,V,L*r,n*r,L*e,n*e)<=t/2)return!0}return!1}}function ha(H=1){let r=[[-.6,-1.9,5],[-5.7,1.1,3],[4.5,.2,3.9]];return(e,t,C=0)=>{if(e/=H,t/=H,t>4.1+C)return!1;for(let[V,i,o]of r)if(Math.hypot(e-V,t-i)<=o+C)return!0;return t>=.9-C&&e>=-5.7&&e<=4.5}}var g7=50,b7=40,xr=new Map;function fa(H){let r=xr.get(H);if(r)return r;let e=ha(),t;switch(H){case"clear":t=x7(g7,b7,vr(4.1,6.1,8.9,1.15),25,18);break;case"partly":{let C=vr(3.4,5,7.3,1);t=x7(g7,b7,(V,i)=>{let o=V-2.9,a=i-3.6;return e(o,a)?!0:e(o,a,.9)?!1:C(V+4.6,i+3.5)},25,17);break}case"cloudy":t=x7(g7,b7,(C,V)=>e(C,V),25,20);break;case"rain":case"thunder":case"snow":{if(t=x7(g7,b7,(C,V)=>e(C,V),25,13),H==="rain"||H==="thunder"){let C=H==="rain"?[-7,-2.5,2,6.5]:[-8,6.5];for(let V of C)for(let i=0;i<5;i++){let o=22+i*3+(V>0?1:0),a=25+V/R5-i*1.4;t.set(a,o),t.set(a-.6,o+1)}}if(H==="thunder"){let C=[[-.2,-.8],[2.6,-.8],[1,2.9],[3,2.9],[-2.4,9.6],[-.9,4.6],[-2.8,4.6]],V=(i,o)=>{let a=!1;for(let L=0,n=C.length-1;L<C.length;n=L++){let[s,M]=C[L],[l,p]=C[n];M>o!=p>o&&i<(l-s)*(o-M)/(p-M)+s&&(a=!a)}return a};t.blit(x7(g7,b7,V,25,20),0,0)}if(H==="snow"){let C=[[13,25],[24,24],[35,25],[18,31],[30,32],[12,36],[23,37],[36,36]];for(let[V,i]of C)t.set(V,i),t.set(V-1,i),t.set(V+1,i),t.set(V,i-1),t.set(V,i+1)}break}}return xr.set(H,t),t}var gr=x8(["...#########...##...",".############.####..","#############.#####.","#############..####.",".###.....####.####..","..........###..##..."]);function va(H){let r=new P5(H.w,H.h);for(let e=0;e<H.h;e++)for(let t=0;t<H.w;t++)H.get(t,e)&&r.set(t,H.h-1-e);return r}var br=x8(["##############..","##..........##..","##..........####","##..........####","##..........##..","##############.."]);function Y4(H,r){if(r==="kg")return(Math.round(H*10)/10).toFixed(1);let e=r==="st"?H*14:H,t=Math.round(e*5)/5;if(r==="lb")return t.toFixed(1);let C=Math.floor(t/14+1e-6),V=t-C*14;return`${C}:${V<9.95?" ":""}${V.toFixed(1)}`}var yr=H=>H==="st"?"st lb":H;function g8(H,r){switch(H.clear(),r.kind){case"weight":{r.name&&kr(H,"small",r.name,1,2),T5(H,"small",yr(r.unit),64,2,"center"),r.digits!==void 0&&T5(H,"big",r.digits,v8("big",r.digits)>110?127:111,23,"right"),r.battery==="low"?H.blit(br,1,55):r.battery==="low-off"&&(H.blit(br,1,55),H.rect(4,57,3,2));break}case"value":T5(H,"small",r.label,64,2,"center"),T5(H,"big",r.value??"--.-",64,23,"center");break;case"trend":T5(H,"small",yr(r.unit),64,2,"center"),r.delta&&T5(H,"med",r.delta,126,17,"right"),xa(H,r.points,r.unit);break;case"steps":{H.blit(gr,62,2),H.blit(va(gr),46,10);let e=r.steps===void 0?"----":String(Math.max(0,Math.round(r.steps))),t=v8("big",e)<=124;T5(H,t?"big":"med",e,64,t?23:27,"center");let C=22,V=84,i=r.steps===void 0?0:Math.max(0,Math.min(1,r.steps/Math.max(1,r.goal))),o=Math.round(V*i);H.rect(C,54,V,1),H.rect(C,52,o,5);break}case"weather":r.slots.forEach((e,t)=>{let C=t===0?32:96;H.blit(fa(e.icon),C-25,0),e.temp!==void 0&&T5(H,"med",`${Math.round(e.temp)}\xB0`,C,46,"center")});break}}function xa(H,r,e){let t=r.length;if(!t)return;let C=35,V=56,i=Math.min(...r),o=Math.max(...r),a=e==="kg"?1:2;if(o-i<a){let M=(o+i)/2;i=M-a/2,o=M+a/2}let L=t>1?119/(t-1):0,n=r.map((M,l)=>Math.round(t>1?1+l*L:61)),s=r.map(M=>Math.round(V-(M-i)/(o-i)*(V-C)));for(let M=0;M+1<t;M++){let l=(n[M]+3)*R5,p=(s[M]+2)*o3,m=(n[M+1]+3)*R5,u=(s[M+1]+2)*o3,f=Math.hypot(m-l,u-p),h=Math.max(1,Math.round(f/1.3));for(let v=1;v<h;v++){let A=Math.round((l+(m-l)*v/h)/R5-.5),c=Math.round((p+(u-p)*v/h)/o3-.5),b=(S,Z)=>A>=S-1&&A<=S+6&&c>=Z-1&&c<=Z+4;b(n[M],s[M])||b(n[M+1],s[M+1])||H.set(A,c)}}for(let M=0;M<t;M++)H.rect(n[M],s[M],6,4)}function $r(H,r,e){let t="";for(let C=0;C<64;C++){let V=0;for(;V<128;){let i=H[C*128+V];if(i>r&&i<=e){let o=V+1;for(;o<128;){let a=H[C*128+o];if(!(a>r&&a<=e))break;o++}t+=`M${V} ${C}h${o-V}v1h${V-o}z`,V=o}else V++}}return t}var Or={w:1247,h:1123},L3=[560,400],f0=325,ga=15,A1=f0/2,Tr={w:4.3},Rr={y:152.5,h:20},a3={r:46.5/2},h0={x:A1-66.5/2,y:16.3,w:66.5,h:44,r:2},Pr={x:A1-61/2,y:h0.y+(h0.h-41)/2},b8={y:308.3,w:27.5,size:7},Br=360/f0,ba=L3[0]-360-16,ya=20,Fr={black:{glass:[[0,"#55627a"],[.42,"#4b5668"],[.6,"#3f4858"],[.8,"#2f3542"],[1,"#1d212a"]],strip:["#000",.55],window:"#0b0c0e",logo:"#7f848d",rim:"#14171b",hairline:["rgba(235,240,246,0.85)","rgba(200,208,218,0.35)"],sheen:1},white:{glass:[[0,"#f0f1f3"],[.5,"#eaebed"],[1,"#dfe0e3"]],strip:["#fff",.5],window:"#060606",logo:"#9d9d9d",rim:"#b4b8bd",hairline:["rgba(255,255,255,0.95)","rgba(255,255,255,0.6)"],sheen:.55}},X4=(H=0)=>{let r=ga-H,e=H,t=f0-H;return`M${e+r} ${e}H${t-r}A${r} ${r} 0 0 1 ${t} ${e+r}V${t-r}A${r} ${r} 0 0 1 ${t-r} ${t}H${e+r}A${r} ${r} 0 0 1 ${e} ${t-r}V${e+r}A${r} ${r} 0 0 1 ${e+r} ${e}Z`};function Sa(){let H=[],e=a3.r+.2;for(let t=0;t<120;t++){let C=t/120*Math.PI*2,V=(t+1.6)/120*Math.PI*2,i=(C+V)/2,o=166+50*Math.cos(3*(i-15*Math.PI/180))+6*Math.cos(i-.9),a=Math.round(Math.max(0,Math.min(255,o))),L=`M${A1} ${A1}L${(A1+e*Math.cos(C)).toFixed(2)} ${(A1+e*Math.sin(C)).toFixed(2)}A${e} ${e} 0 0 1 ${(A1+e*Math.cos(V)).toFixed(2)} ${(A1+e*Math.sin(V)).toFixed(2)}Z`;H.push([L,`rgb(${a},${a},${Math.max(0,a-3)})`])}return H}var Za=Sa(),_a=Array.from({length:46},(H,r)=>{let e=1.2+r*.48,t=Math.sin(r*12.9898)*43758.5453,C=t-Math.floor(t);return{r:e,light:C>.5,o:.03+C*.05}});function wa(H){let r=e=>`url(#${H(e)})`;return g`
    <!-- the disc stands a little proud of the glass -->
    <circle cx=${A1+.5} cy=${A1+1.3} r=${a3.r+.4} fill="#000" opacity="0.45" filter=${r("discShadow")} />
    <g clip-path=${r("discClip")}>
      ${Za.map(([e,t])=>g`<path d=${e} fill=${t} />`)}
      ${_a.map(e=>g`<circle cx=${A1} cy=${A1} r=${e.r} fill="none" stroke=${e.light?"#fff":"#000"} stroke-opacity=${e.o.toFixed(3)} stroke-width="0.22" />`)}
      <circle cx=${A1} cy=${A1} r=${a3.r} fill=${r("discDome")} />
    </g>
    <!-- turned edge: dark where it faces away from the light, bright where it catches it -->
    <circle cx=${A1} cy=${A1} r=${a3.r-.3} fill="none" stroke=${r("discRim")} stroke-width="0.7" />
    <circle cx=${A1} cy=${A1} r=${a3.r-.05} fill="none" stroke="#2a2d31" stroke-opacity="0.55" stroke-width="0.18" />`}function ka(H,r){let e=V=>`url(#${r(V)})`,t=H.lcdStyle==="render",C=t?"#ffffff":"#eef5ff";return g`
    <g class="lcd" transform=${`translate(${Pr.x} ${Pr.y}) scale(${R5} ${o3})`}>
      <!-- the panel itself, dark without its backlight -->
      <rect width=${128} height=${64} fill=${t?"#0d0d0d":"#0e1014"} />
      <g class="lcd-bl" opacity="0">
        ${t?null:g`<rect width=${128} height=${64} fill=${e("backlight")} />`}
        <g filter=${t?"none":e("glow")}>
          <path class="lcd-l1" d="" fill=${C} fill-opacity="0.18" />
          <path class="lcd-l2" d="" fill=${C} fill-opacity="0.45" />
          <path class="lcd-l3" d="" fill=${C} fill-opacity="0.72" />
          <path class="lcd-l4" d="" fill=${C} />
        </g>
        ${t?null:g`<rect class="lcd-grid" width=${128} height=${64} fill=${e("grid")} opacity="0" />`}
      </g>
    </g>`}function Dr(H,r){let e=L=>`${r}-${L}`,t=L=>`url(#${e(L)})`,C=Fr[H.finish]??Fr.black,V=X4(),i=H.dark?.62:.34,o=g`
    ${H.trace?null:g`
        <!-- floor shadow: a wide soft one and a tight contact line under the bevel -->
        <path d=${X4(-1)} transform="translate(0 7)" fill="#000" opacity=${i} filter=${t("shadowWide")} />
        <path d=${V} transform="translate(0 1.6)" fill="#000" opacity=${i+.1} filter=${t("shadowTight")} />`}

    <!-- tempered glass -->
    <path d=${V} fill=${t("glass")} />
    <path d=${V} fill=${t("falloff")} />
    <g clip-path=${t("glassClip")}>
      <!-- matte strips printed under the glass -->
      <rect x=${A1-Tr.w/2} y="0" width=${Tr.w} height=${f0} fill=${C.strip[0]} opacity=${C.strip[1]} />
      <rect x="0" y=${Rr.y} width=${f0} height=${Rr.h} fill=${C.strip[0]} opacity=${C.strip[1]} />
    </g>

    <!-- display window -->
    <rect x=${h0.x} y=${h0.y} width=${h0.w} height=${h0.h} rx=${h0.r} fill=${C.window} />
    ${ka(H,e)}

    <!-- logotype, printed over the strip -->
    <text x=${A1} y=${b8.y} text-anchor="middle" textLength=${b8.w} lengthAdjust="spacingAndGlyphs"
      font-family="'Montserrat','Avenir Next','Avenir','Century Gothic','Helvetica Neue',Arial,sans-serif"
      font-size=${b8.size} font-weight="400" fill=${C.logo}>withings</text>

    ${wa(e)}

    <!-- the glass surface: a restrained sheen over everything under it -->
    <path d=${V} fill=${t("sheen")} opacity=${C.sheen} />
    <!-- polished bevel: a dark outer rim and a light hairline just inside it -->
    <path d=${X4(.35)} fill="none" stroke=${C.rim} stroke-width="0.7" />
    <path d=${X4(1.05)} fill="none" stroke=${t("hairline")} stroke-width="0.55" />`,a=`translate(141 146) scale(${967.5/f0} ${957.5/f0})`;return x`<svg viewBox=${H.trace?`0 0 ${Or.w} ${Or.h}`:`0 0 ${L3[0]} ${L3[1]}`}
    preserveAspectRatio="xMidYMid meet" role="img" aria-label="Withings Body+ scale, seen from above">
    <defs>
      <linearGradient id=${e("glass")} x1="0" x2="0" y1="0" y2="1">
        ${C.glass.map(([L,n])=>g`<stop offset=${L} stop-color=${n} />`)}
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
      <clipPath id=${e("glassClip")}><path d=${V} /></clipPath>
      <clipPath id=${e("discClip")}><circle cx=${A1} cy=${A1} r=${a3.r} /></clipPath>
    </defs>
    <g transform=${H.trace?a:`translate(${ba} ${ya}) scale(${Br})`}>${o}</g>
  </svg>`}function Er(H,r){let e=t=>H.querySelector(t);e(".lcd-bl")?.setAttribute("opacity",r.backlight.toFixed(3)),e(".lcd-grid")?.setAttribute("opacity",r.grid.toFixed(2)),r.paths.forEach((t,C)=>e(`.lcd-l${C+1}`)?.setAttribute("d",t))}function Ir(H){let r=H.querySelector(".stage > svg");if(!r)return 0;let e=r.getBoundingClientRect().width,t=typeof devicePixelRatio=="number"?devicePixelRatio:1;return e/L3[0]*Br*R5*t}var v0="demo_withings_account",zr="demo_withings_bodyplus",Nr="demo_met_home",$a="weather.forecast_home",j1="sensor.withings_",Oa=`${j1}weight`,Ta="sensor.body_battery",Wr=.45359237;function d5(H){let r=Math.sin(H*12.9898+78.233)*43758.5453;return r-Math.floor(r)}var l5=H=>(Math.round(H*100)/100).toFixed(2);function Gr(H,r){let e=H*r/100,t=H-e,C=.049*t;return{fat:e,lean:t,bone:C,muscle:t-C,water:.728*t}}function Ra(H){let r=[],e=new Date(H);e.setHours(0,0,0,0);for(let t=60;t>=0;t--){if(t>0&&d5(t*3.1)<.16)continue;let C=e.getTime()-t*864e5+(6.5+d5(t*7.7)*1.4)*36e5;if(C>H-15*6e4)continue;let V=72.43+t*.03+(d5(t*1.37)-.5)*.55+Math.sin(t/6)*.18;r.push({t:C,kg:Math.round(V*100)/100})}return r}function Pa(H,r,e,t){let C=[],V=Math.ceil(r/36e5)*36e5,i=0,o;for(let a=V;a+36e5<=e;a+=36e5){for(;i<H.length&&H[i].t<=a;)o=H[i++].kg;if(o===void 0)continue;let L=o,n=o,s=0,M=a,l=o;for(;i<H.length&&H[i].t<a+36e5;)s+=l*(H[i].t-M),M=H[i].t,l=H[i].kg,L=Math.min(L,l),n=Math.max(n,l),i++;s+=l*(a+36e5-M),o=l,C.push({start:a,end:a+36e5,mean:t(s/36e5),min:t(L),max:t(n)})}return C}function Fa(H){let r=[],e=Math.floor(H/36e5)*36e5;for(let t=0;t<48;t++){let C=new Date(e+t*36e5),V=C.getHours(),i=52+9*Math.sin((V-9)/24*2*Math.PI)+(d5(t)-.5)*2,o=V>=6&&V<12?V<9?"cloudy":"partlycloudy":V>=12&&V<19?"sunny":"clear-night";r.push({datetime:C.toISOString(),condition:o,temperature:Math.round(i),precipitation_probability:5,humidity:60})}return r}function Ur(H={}){let r=H.unit??"kg",e=f=>r==="lb"?f/Wr:f,t=Date.now(),C=Ra(t),V=C[C.length-1].kg,i=19.2,o=Gr(V,i),a=X(v0,"Withings","","Withings",{model:null,identifiers:[["withings","12345678"]]}),L=X(zr,"Withings","Body+","Body+",{via_device_id:v0,identifiers:[["withings","f998be4b9ccc9e136fd8cd8e8e344c31ec3b271d"]]}),n=X(Nr,"Met.no","Forecast","Forecast Home",{entry_type:"service"}),s=(f,h,v,A,c={})=>({entity_id:`${j1}${f}`,state:l5(e(v)),attributes:{friendly_name:`Withings ${h}`,unit_of_measurement:r,device_class:"weight",state_class:"measurement",...c},reg:{device_id:v0,translation_key:A}}),M=[s("weight","Weight",V),s("fat_mass","Fat mass",o.fat,"fat_mass"),s("fat_free_mass","Fat free mass",o.lean,"fat_free_mass"),s("muscle_mass","Muscle mass",o.muscle,"muscle_mass"),s("bone_mass","Bone mass",o.bone,"bone_mass"),s("hydration","Hydration",o.water,"hydration"),s("weight_goal","Weight goal",70,"weight_goal"),{entity_id:`${j1}fat_ratio`,state:l5(i),attributes:{friendly_name:"Withings Fat ratio",unit_of_measurement:"%",state_class:"measurement"},reg:{device_id:v0,translation_key:"fat_ratio"}},{entity_id:`${j1}height`,state:"1.78",attributes:{friendly_name:"Withings Height",unit_of_measurement:"m",device_class:"distance",state_class:"measurement"},reg:{device_id:v0,translation_key:"height"}},{entity_id:`${j1}steps_today`,state:"6412",attributes:{friendly_name:"Withings Steps today",unit_of_measurement:"steps",state_class:"total"},reg:{device_id:v0,translation_key:"activity_steps_today"}},{entity_id:`${j1}step_goal`,state:"10000",attributes:{friendly_name:"Withings Step goal",unit_of_measurement:"steps",state_class:"measurement"},reg:{device_id:v0,translation_key:"step_goal"}},{entity_id:Ta,state:"high",attributes:{friendly_name:"Body+ Battery",device_class:"enum",options:["low","medium","high"]},reg:{device_id:zr,translation_key:"battery"}},{entity_id:$a,state:"partlycloudy",attributes:{friendly_name:"Forecast Home",temperature:51,temperature_unit:"\xB0F",humidity:62,supported_features:3},reg:{device_id:Nr,platform:"met"}}],l=0,p=H.firstWeighIn??6,m=6412,u=0;return{platform:"withings",device:L,extraDevices:[a,n],entities:M,tick(f,h){l+=h,m+=h*(.6+d5(Math.floor(l))*1.6),f.set(`${j1}steps_today`,String(Math.round(m))),p>0&&l>=p&&(p=l+70+d5(++u)*30,V=Math.round((V-.04+(d5(u*5.3)-.5)*.5)*100)/100,i=Math.round((i-.03+(d5(u*9.1)-.5)*.4)*100)/100,Ba((v,A)=>f.set(v,A),V,i,e),C.push({t:Date.now(),kg:V}))},ws(f,h){if(h.type==="recorder/statistics_during_period"){let v=new Date(h.start_time).getTime(),A={};for(let c of h.statistic_ids)if(c===Oa){let b=h.units?.mass==="lb"?S=>S/Wr:S=>S;A[c]=Pa(C,v,Date.now(),b)}else if(c===`${j1}steps_today`){let b=[],S=new Date(v);S.setHours(0,0,0,0);for(let Z=S.getTime();Z<Date.now();Z+=864e5){let _=Z+864e5>Date.now();b.push({start:Z,end:Z+864e5,change:_?m:Math.round(6200+d5(Z/864e5)*5200)})}A[c]=b}return Object.keys(A).length?A:void 0}if(h.type==="call_service"&&h.domain==="weather"&&h.service==="get_forecasts"){if(h.service_data?.type!=="hourly")throw new Error("not supported");let v=[].concat(h.target?.entity_id??[])[0];return{context:{id:"demo"},response:{[v]:{forecast:Fa(Date.now())}}}}}}}function Ba(H,r,e,t){let C=Gr(r,e);H(`${j1}weight`,l5(t(r))),H(`${j1}fat_ratio`,l5(e)),H(`${j1}fat_mass`,l5(t(C.fat))),H(`${j1}fat_free_mass`,l5(t(C.lean))),H(`${j1}muscle_mass`,l5(t(C.muscle))),H(`${j1}bone_mass`,l5(t(C.bone))),H(`${j1}hydration`,l5(t(C.water)))}var Da=["fat","water","bone","muscle","weather","trend","steps"],E1={on:.35,settle:1.55,blink:1.8,blinkLen:.22,weight:4.6,screen:2.6,off:.9},Ea=.035,Ia=.06,y8=[.52,.48],za="\xA0",x0={kg:1,g:.001,lb:.45359237,oz:.028349523,st:6.35029318},qr={m:1,cm:.01,mm:.001,in:.0254,ft:.3048},S8={sunny:"clear","clear-night":"clear",partlycloudy:"partly",cloudy:"cloudy",fog:"cloudy",windy:"cloudy","windy-variant":"cloudy",exceptional:"cloudy",rainy:"rain",pouring:"rain",hail:"rain",lightning:"thunder","lightning-rainy":"thunder",snowy:"snow","snowy-rainy":"snow"},Na={clear:1,partly:1.1,cloudy:1.2,rain:1.6,snow:1.7,thunder:2},n3=["withings"],E2=(H,r)=>({domains:["sensor"],platforms:n3,keys:H,patterns:[r]});function Wa(H){let r=Math.sin(H*12.9898+78.233)*43758.5453;return r-Math.floor(r)}var Ga=H=>1-Math.pow(1-Math.max(0,Math.min(1,H)),3),Ua=H=>{let r=Math.max(0,Math.min(1,H));return r*r*(3-2*r)},e9=class e9 extends C1{constructor(){super(...arguments);this.primaryRole="weight";this.viewBox=L3;this.defaultName="Withings Body+";this.roleSpecs={fat_ratio:{...E2(["fat_ratio"],/fat_ratio$/),units:["%"]},fat_mass:E2(["fat_mass"],/(^|_)fat_mass$/),fat_free_mass:E2(["fat_free_mass"],/fat_free_mass$/),muscle_mass:E2(["muscle_mass"],/(^|_)muscle_mass$/),bone_mass:E2(["bone_mass"],/bone_mass$/),hydration:E2(["hydration"],/hydration$/),height:E2(["height"],/(^|_)height$/),steps:E2(["activity_steps_today"],/steps_today$/),step_goal:E2(["step_goal"],/step_goal$/),weight_goal:E2(["weight_goal"],/weight_goal$/),battery:{domains:["sensor"],platforms:n3,keys:["battery"],patterns:[/battery$/]},weight:{domains:["sensor"],platforms:n3,deviceClasses:["weight"],patterns:[/(^|_)weight$/],names:[/\bweight$/i],units:Object.keys(x0),filter:e=>!e.reg?.translation_key}};this.statsAt=0;this.statsSig="";this.session=[];this.target=new Q4;this.level=new Float32Array(8192);this.backlight=0;this.paths=["","","",""];this.grid=0;this.settling=!1;this.screenKey=""}static getConfigElement(){return document.createElement("withings-body-plus-card-editor")}static getStubConfig(e){return x1(e,n3,t=>t.model==="body+"||/\bbody\+/.test(t.name))}getCardSize(){return 8}demoFixture(){return Ur()}hasPower(){return!1}isOn(){return!!this.seq}defaultDevice(e){let t=K1(e,n3,V=>V.model==="body+")[0];return t||Object.values(e.entities??{}).find(V=>V.platform==="withings"&&V.entity_id.startsWith("sensor.")&&/_weight$/.test(V.entity_id)&&!V.translation_key)?.device_id}extraCandidates(e){let t=this.deviceId?e.devices?.[this.deviceId]:void 0;if(!t)return[];if(t.via_device_id&&e.devices?.[t.via_device_id])return M2(e,t.via_device_id);let C=this.scaleFor(e,t.id);return C?M2(e,C):[]}scaleFor(e,t){let C=K1(e,n3,()=>!0),V=C.filter(o=>e.devices?.[o]?.via_device_id===t),i=o=>/^body/i.test(e.devices?.[o]?.model??"");return V.find(i)??C.find(o=>(e.devices?.[o]?.model??"").toLowerCase()==="body+")}accountDevice(){let e=this.eid("weight");return e?this.h?.entities?.[e]?.device_id:void 0}weatherId(){return this._config?.weather||this._config?.entities?.weather||void 0}unitOf(e){return this.ent(e)?.attributes.unit_of_measurement}massUnit(){let e=this.unitOf("weight");return e&&x0[e]?e:"kg"}lcdUnit(){let e=this.massUnit();return e==="lb"||e==="st"?e:"kg"}toLcd(e,t=this.lcdUnit()){return e*x0[this.massUnit()]/x0[t]}weight(){return this.num("weight")}mass(e){let t=this.num(e),C=x0[this.unitOf(e)??"kg"],V=x0[this.massUnit()];return t===void 0||!C||!V?void 0:t*C/V}fatPct(){let e=this.num("fat_ratio");if(e!==void 0)return e;let t=this.mass("fat_mass"),C=this.weight();return t!==void 0&&C?t/C*100:void 0}waterPct(){let e=this.mass("hydration"),t=this.weight();return e!==void 0&&t?e/t*100:void 0}bmi(){let e=this.weight(),t=this.num("height"),C=qr[this.unitOf("height")??"m"];if(e===void 0||t===void 0||!C)return;let V=t*C;return V>.5?e*x0[this.massUnit()]/(V*V):void 0}stepGoal(){return this.num("step_goal")??1e4}batteryLow(){return this.st("battery")==="low"}shortname(){let e=this._config?.shortname?.trim();if(e)return e.slice(0,3);let t=this.accountDevice(),C=t?this.h?.devices?.[t]:void 0,V=(C?.name_by_user||C?.name||"").trim(),i=V&&!/^withings\b/i.test(V)?V:this.h?.user?.name;if(!i)return;let o=i.normalize("NFD").replace(new RegExp("\\p{M}","gu"),"").replace(/[^A-Za-z ]+/g," ").trim().split(/\s+/).filter(Boolean);if(!o.length)return;let a=o.length>1?o[0][0]+o[o.length-1].slice(0,2):o[0].slice(0,3);return a.charAt(0).toUpperCase()+a.slice(1).toLowerCase()}static levelsFrom(e){let t=[],C,V;for(let i of e){let o=typeof i.mean=="number"?i.mean:void 0;if(o===void 0)continue;let a=typeof i.min=="number"?i.min:o;if((typeof i.max=="number"?i.max:o)-a>.001){V??=i.start;continue}(C===void 0||Math.abs(o-C)>.001)&&(t.push({t:V??i.start,v:o,precise:!1}),C=o),V=void 0}return t}history(){let e=[...this.levels??[]],t=.004;for(let i of this.session){let o=e[e.length-1];(!o||i.t>o.t&&(Math.abs(i.v-o.v)>t||i.t-o.t>36e5))&&e.push(i)}let C=this.weight(),V=this.ent("weight");if(C!==void 0&&V){let i=Date.parse(V.last_changed),o=e[e.length-1];!o||Math.abs(o.v-C)>t?e.push({t:Number.isFinite(i)?i:Date.now(),v:C,precise:!0}):!o.precise&&Number.isFinite(i)&&i>=o.t&&i<o.t+36e5&&(e[e.length-1]={...o,t:i,precise:!0})}return e}latest(){let e=this.history();return{at:e[e.length-1],prev:e[e.length-2]}}whenText(e){let t=this.h?.locale?.language||void 0,C=new Date(e.t),V=new Date(e.t);V.setHours(0,0,0,0);let i=Math.round((t2(0).getTime()-V.getTime())/864e5),o;try{o=e.precise?C.toLocaleTimeString(t,{hour:"numeric",minute:"2-digit"}):`~${C.toLocaleTimeString(t,{hour:"numeric"})}`}catch{o=`${C.getHours()}:${String(C.getMinutes()).padStart(2,"0")}`}if(o=o.replace(/\s/g,za),i<=0)return`Today, ${o}`;if(i===1)return`Yesterday, ${o}`;try{return i<7?`${C.toLocaleDateString(t,{weekday:"long"})}, ${o}`:C.toLocaleDateString(t,{day:"numeric",month:"short",year:i>300?"numeric":void 0})}catch{return C.toDateString()}}signed(e,t=1){let C=this.fmt(Math.abs(e),t);return e>0?`+${C}`:e<0?`\u2212${C}`:C}willUpdate(e){super.willUpdate(e),this.detectWeighIn(),this.maybeFetchStats()}async maybeFetchStats(){let e=this.h,t=this.eid("weight");if(!e||!t||!e.states[t])return;let C=this.massUnit(),V=this.eid("steps"),i=`${t}|${C}|${V}`;if(!(i===this.statsSig&&Date.now()-this.statsAt<30*6e4)){this.statsSig=i,this.statsAt=Date.now();try{let o=new Date(Date.now()-5184e6),a=await d2(e,[t],o,"hour",["mean","min","max"],30*6e4,{mass:C});if(i!==this.statsSig)return;if(this.levels=e9.levelsFrom(a[t]??[]),V){let L=await d2(e,[V],t2(2),"day",["change"],18e5);if(i!==this.statsSig)return;let n=t2(1).toDateString(),s=(L[V]??[]).find(M=>S5(M.start,e.config.time_zone).toDateString()===n);this.stepsYesterday=typeof s?.change=="number"?s.change:void 0}this.bump()}catch(o){console.debug("[animated-appliances] withings statistics unavailable",o)}}}async fetchForecast(){let e=this.h,t=this.weatherId();if(!(!e||!t||!e.states[t])&&!(this.forecast?.id===t&&Date.now()-this.forecast.at<30*6e4)){for(let C of["hourly","twice_daily","daily"])try{let i=(await e.callWS({type:"call_service",domain:"weather",service:"get_forecasts",service_data:{type:C},target:{entity_id:t},return_response:!0}))?.response?.[t]?.forecast;if(Array.isArray(i)&&i.length){this.forecast={id:t,at:Date.now(),kind:C,list:i};return}}catch{}this.forecast={id:t,at:Date.now(),kind:"none",list:[]}}}weatherSlots(){let e=this.weatherId(),t=e?this.h?.states[e]:void 0;if(!t||!n1(t))return;let V=t2(new Date().getHours()>=19?-1:0),i=V.getTime()+864e5,o=this.forecast?.id===e?this.forecast:void 0,a=s=>{let M=new Map;for(let l of s){let p=S8[l]??"cloudy";M.set(p,(M.get(p)??0)+Na[p])}return[...M.entries()].sort((l,p)=>p[1]-l[1])[0]?.[0]??"cloudy"},L=s=>Number.isFinite(Number(s))&&s!==null&&s!==""?Number(s):void 0,n=()=>({icon:S8[t.state]??"cloudy",temp:L(t.attributes.temperature)});if(o?.kind==="hourly"){let s=(p,m)=>{let u=o.list.filter(h=>{let v=new Date(h.datetime);return v.getTime()>=V.getTime()&&v.getTime()<i&&v.getHours()>=p&&v.getHours()<m});if(!u.length)return;let f=u.map(h=>L(h.temperature)).filter(h=>h!==void 0);return{icon:a(u.map(h=>h.condition)),temp:f.length?f.reduce((h,v)=>h+v,0)/f.length:void 0}},M=s(6,12)??n(),l=s(12,21)??M;return[M,l]}if(o&&o.list.length){let s=o.list.find(m=>{let u=new Date(m.datetime).getTime();return u>=V.getTime()&&u<i&&m.is_daytime!==!1})??o.list[0],M=L(s.temperature),l=L(s.templow),p=S8[s.condition]??"cloudy";return M!==void 0&&l!==void 0?[{icon:p,temp:l+(M-l)*.45},{icon:p,temp:l+(M-l)*.9}]:[{icon:p,temp:M},{icon:p,temp:M}]}}detectWeighIn(){let e=this.h;if(!e)return;let t=["weight","fat_ratio","fat_mass","muscle_mass","bone_mass","hydration"],C=new Map;for(let a of t){let L=this.eid(a);L&&C.set(L,e.states[L])}let V=this.prevSnap;if(this.prevSnap=C,!V)return;let i=!1;for(let[a,L]of C){let n=V.get(a);if(!L||!n||L===n||!n1(L)||!n1(n)||L.state===n.state||L.attributes.unit_of_measurement!==n.attributes.unit_of_measurement)continue;let s=Date.parse(L.last_changed);Number.isFinite(s)&&Math.abs(Date.now()-s)>30*6e4||(i=!0)}if(!i)return;let o=this.weight();o!==void 0&&(this.session=[...this.session.slice(-7),{t:Date.now(),v:o,precise:!0}]),clearTimeout(this.startTimer),this.startTimer=setTimeout(()=>this.play(!1),900)}screenList(){let e=this._config?.screens;return Array.isArray(e)?e.filter(t=>typeof t=="string"):Da}buildScreens(e){let t=[],C=e==="st"?"lb":e,V=o=>(Math.round(o*10)/10).toFixed(1),i=o=>{let a=this.mass(o);return a===void 0?void 0:this.toLcd(a,C)};for(let o of this.screenList())switch(o){case"fat":{let a=this.fatPct();a!==void 0&&t.push({kind:"value",label:"fat (%)",value:V(a)});break}case"water":{let a=this.waterPct();a!==void 0&&t.push({kind:"value",label:"water (%)",value:V(a)});break}case"bone":{let a=i("bone_mass");a!==void 0&&t.push({kind:"value",label:`bone (${C})`,value:V(a)});break}case"muscle":{let a=i("muscle_mass");a!==void 0&&t.push({kind:"value",label:`muscle (${C})`,value:V(a)});break}case"bmi":{let a=this.bmi();a!==void 0&&t.push({kind:"value",label:"BMI",value:V(a)});break}case"weather":{let a=this.weatherId();a&&n1(this.h?.states[a])&&t.push("weather");break}case"trend":{let a=this.history().slice(-8);if(a.length>=2){let L=e==="kg"?.1:.2,n=l=>e==="st"?this.toLcd(l,"lb"):this.toLcd(l,e),s=Math.round((n(a[a.length-1].v)-n(a[a.length-2].v))/L)*L,M=Math.abs(s)<1e-6?"0.0":`${s>0?"+":"-"}${Math.abs(s).toFixed(1)}`;t.push({kind:"trend",unit:e,points:a.map(l=>n(l.v)),delta:M})}break}case"steps":{let a=this.stepsYesterday??this.num("steps");a!==void 0&&t.push({kind:"steps",steps:a,goal:this.stepGoal()});break}}return t}play(e){if(clearTimeout(this.startTimer),!this.animationsEnabled||!this.h)return;let t=this.lcdUnit(),C=this.buildScreens(t);C.includes("weather")&&this.fetchForecast(),this.grid=this.gridFor(),this.level.fill(0),this.screenKey="";let V=this.weight();this.seq={t0:performance.now(),seed:Math.floor(Math.random()*1e6),unit:t,weight:V===void 0?void 0:this.toLcd(V,t),name:this.shortname(),lowBattery:this.batteryLow(),replay:e,screens:C,total:E1.weight+C.length*E1.screen+E1.off},this.bump()}handleStageTap(){let e=this._config?.stage_tap;return e==="more-info"||e==="none"||!this.animationsEnabled?!1:(this.play(!0),!0)}settleDigits(e,t){let C=e.weight;if(C===void 0)return;if(t>=E1.settle)return Y4(C,e.unit);let V=Math.floor(t/.125),i=V*.125,o=e.unit==="kg"?.8:e.unit==="lb"?1.8:.13,a=-o*Math.exp(-i/.2),L=(Wa(e.seed+V)*2-1)*o*.6*Math.exp(-i/.42);return Y4(Math.max(0,C+a+L),e.unit)}screenAt(e,t){if(t<E1.weight){let o=t>=E1.blink&&t<E1.blink+E1.blinkLen,a;return e.lowBattery&&(a=t%(y8[0]+y8[1])<y8[0]?"low-off":"low"),{kind:"weight",unit:e.unit,digits:o?"":this.settleDigits(e,t)??"--.-",name:t>=E1.blink+E1.blinkLen?e.name:void 0,battery:a}}if(!e.screens.length)return this.screenAt(e,E1.weight-.01);let C=Math.min(e.screens.length-1,Math.floor((t-E1.weight)/E1.screen)),V=e.screens[C];if(V!=="weather")return V;let i=this.weatherSlots();return i?{kind:"weather",slots:i}:{kind:"weather",slots:[{icon:"cloudy"},{icon:"cloudy"}]}}backlightAt(e,t){if(t<E1.on)return Ga(t/E1.on);let C=e.total-E1.off;return t>C?1-Ua((t-C)/E1.off):1}stillScreen(){let e=this.weight();if(e===void 0)return;let t=this.lcdUnit();return{kind:"weight",unit:t,digits:Y4(this.toLcd(e,t),t),name:this.shortname(),battery:this.batteryLow()?"low":void 0}}gridFor(){let e=Ir(this.renderRoot);return Math.max(0,Math.min(1,(e-2.2)/2))}renderPaths(){let e=[[.06,.32],[.32,.58],[.58,.86],[.86,1]];this.paths=e.map(([t,C])=>$r(this.level,t,C))}paint(){Er(this.renderRoot,{backlight:this.backlight,paths:this.paths,grid:this.grid})}stepPixels(e){let t=1-Math.exp(-e/Ea),C=1-Math.exp(-e/Ia),V=this.target.d,i=this.level,o=!1;for(let a=0;a<i.length;a++){let L=V[a],n=i[a];if(n===L)continue;let s=n+(L-n)*(L>n?t:C);Math.abs(L-s)<.03&&(s=L),i[a]=s,o=!0}return o}wantsAnimation(){return!!this.seq||this.settling}onFrame(e,t){let C=this.seq,V=this.backlight;if(C){let o=(t-C.t0)/1e3;if(o>=C.total){this.seq=void 0,this.backlight=0,this.settling=!1,this.paint(),this.bump();return}let a=this.screenAt(C,o),L=a?JSON.stringify(a):"";L!==this.screenKey&&(this.screenKey=L,a?g8(this.target,a):this.target.clear()),this.backlight=this.backlightAt(C,o)}let i=this.stepPixels(e);this.settling=i,i&&this.renderPaths(),(i||this.backlight!==V)&&this.paint()}updated(e){if(super.updated(e),!this.animationsEnabled){this.seq=void 0;let t=this.stillScreen();t?g8(this.target,t):this.target.clear(),this.level.set(this.target.d),this.backlight=t?1:0,this.renderPaths()}this.grid=this.gridFor(),this.paint()}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.startTimer)}statusText(){let e=this.ent("weight");if(!e)return"Not found";if(e.state==="unavailable")return"Withings unavailable";if(e.state==="unknown")return"No recent weigh-in";if(this.seq)return this.seq.replay?"Replaying the last weigh-in":"New weigh-in";let{at:t}=this.latest(),C=!!this.levels?.length||this.session.length>0,V=t?this.whenText(t).replace(/^(Today|Yesterday)/,o=>o.toLowerCase()):"",i=[t?`${C?"Weighed":"Updated"} ${V}`:"Waiting for a weigh-in"];return this.batteryLow()&&i.push("battery low"),i.join(" \xB7 ")}alerts(){let e=[];return this.batteryLow()&&e.push({icon:v2,text:"The scale\u2019s batteries are low. Replace the four AAA cells soon."}),this.st("weight")==="unknown"&&e.push({tone:"info",text:"No weigh-in in the last 14 days, so Withings reports no weight."}),e}stats(){let e=this.massUnit(),t=[],C=this.weight(),V=this.fatPct();if(V!==void 0){let M=this.mass("fat_mass");t.push({key:"fat",icon:xt,label:"Body fat",value:this.fmt(V,1),unit:"%",sub:M!==void 0?`${this.fmt(M,1)} ${e} fat mass`:void 0,entity:this.eid("fat_ratio")??this.eid("fat_mass")})}let i=this.mass("muscle_mass");i!==void 0&&t.push({key:"muscle",icon:dt,label:"Muscle",value:this.fmt(i,1),unit:e,sub:C?`${this.fmt(i/C*100,0)} % of weight`:void 0,entity:this.eid("muscle_mass")});let o=this.waterPct();o!==void 0&&t.push({key:"water",icon:H0,label:"Water",value:this.fmt(o,1),unit:"%",sub:`${this.fmt(this.mass("hydration"),1)} ${e}`,entity:this.eid("hydration")});let a=this.mass("bone_mass");a!==void 0&&t.push({key:"bone",icon:mt,label:"Bone",value:this.fmt(a,1),unit:e,entity:this.eid("bone_mass")});let L=this.bmi();if(L!==void 0){let M=(this.num("height")??0)*(qr[this.unitOf("height")??"m"]??1);t.push({key:"bmi",icon:ht,label:"BMI",value:this.fmt(L,1),sub:`Height ${this.fmt(M,2)} m`,entity:this.eid("height")})}let n=this.mass("weight_goal");if(n!==void 0&&t.length<6){let M=C!==void 0?C-n:void 0;t.push({key:"goal",icon:wt,label:"Goal",value:this.fmt(n,1),unit:e,sub:M===void 0?void 0:Math.abs(M)<.05?"Reached":`${this.fmt(Math.abs(M),1)} ${e} to ${M>0?"lose":"gain"}`,entity:this.eid("weight_goal")})}let s=this.num("steps");return s!==void 0&&t.length<6&&t.push({key:"steps",icon:St,label:"Steps today",value:this.fmt(s,0),sub:`Goal ${this.fmt(this.stepGoal(),0)}`,entity:this.eid("steps")}),t}renderStage(){let e=this._config?.finish==="white"?"white":"black";return Dr({finish:e,dark:this.dark},this.uid)}renderOverlay(){if(!this.ent("weight"))return y;let t=this.weight(),{at:C,prev:V}=this.latest(),i=t!==void 0&&V?t-V.v:void 0;return x`<div class="hero left" style="max-width:31%">
      <div class="big">${t!==void 0?x`${this.fmt(t,1)}<span class="u">${this.massUnit()}</span>`:"\u2014"}</div>
      ${C&&t!==void 0?x`<div class="cap">${this.whenText(C)}</div>`:y}
      ${i!==void 0?x`<div class="cap2">${Math.abs(i)<.05?"Same as last time":`${this.signed(i)} ${this.massUnit()} since last`}</div>`:y}
    </div>`}};e9.styles=[o1,s1,z`
      :host {
        --aa-accent: #3f63d6;
      }
    `];var J4=e9;var g0=40,s3=class{constructor(r){this.spec=r;this.level=0;this.t=0;this.drying=0;let e=r.seed??1;this.harmonics=[[2,.13,e*1.7],[3,.09,e*2.9],[5,.05,e*4.1],[7,.028,e*.6],[11,.012,e*3.3]]}step(r,e){this.t+=r,this.drying=Math.max(0,Math.min(1,this.drying+(e?-r:r)/.8));let t=this.level;if(e){let C=this.spec.spread??16,V=(1-this.level)*(1/C)*2.4;this.level=Math.min(1,this.level+Math.max(V,.004)*r)}else this.level=Math.max(0,this.level-r/(this.spec.dry??9));return this.level!==t||e&&this.level>0}settle(r){this.level=r?1:0,this.drying=r?0:1}get wet(){return this.level>.002}radius(r){let e=this.level<1?.03:.008,t=1;for(let[i,o,a]of this.harmonics)t+=o*Math.sin(i*r+a);let C=r/(Math.PI*2),V=this.spec.seed??1;return t+=e*((1-C)*C5(r*1.7+this.t*.35,V)+C*C5((r-Math.PI*2)*1.7+this.t*.35,V)),.55+(t-.55)*(.6+.4*this.level)}centre(){let{cx:r,cy:e,from:t}=this.spec;if(!t)return[r,e];let C=this.level*this.level*(3-2*this.level),V=Math.pow(C,1+((this.spec.recede??1)-1)*this.drying);return[t[0]+(r-t[0])*V,t[1]+(e-t[1])*V]}points(r=1){let{rx:e,squash:t,project:C}=this.spec,[V,i]=this.centre(),o=e*Math.sqrt(this.level)*r,a=[];for(let L=0;L<g0;L++){let n=L/g0*Math.PI*2,s=this.radius(n)*o;a.push(C?C(V+Math.cos(n)*s,i+Math.sin(n)*s):[V+Math.cos(n)*s,i+Math.sin(n)*s*t])}return a}outline(r=1){if(!this.wet)return"M0 0Z";let e=this.points(r),t=V=>V.toFixed(2),C=`M${t(e[0][0])} ${t(e[0][1])}`;for(let V=0;V<g0;V++){let i=e[(V-1+g0)%g0],o=e[V],a=e[(V+1)%g0],L=e[(V+2)%g0],n=o[0]+(a[0]-i[0])/6,s=o[1]+(a[1]-i[1])/6,M=a[0]-(L[0]-o[0])/6,l=a[1]-(L[1]-o[1])/6;C+=` C${t(n)} ${t(s)} ${t(M)} ${t(l)} ${t(a[0])} ${t(a[1])}`}return`${C}Z`}path2d(){return this.wet&&typeof Path2D<"u"?new Path2D(this.outline(.98)):void 0}sample(r=.5){let{rx:e,squash:t,project:C}=this.spec,[V,i]=this.centre(),o=Math.random()*Math.PI*2,a=Math.sqrt(Math.random())*e*Math.sqrt(this.level)*r;return C?C(V+Math.cos(o)*a,i+Math.sin(o)*a):[V+Math.cos(o)*a,i+Math.sin(o)*a*t]}};function t9(H,r){let e=t=>`${H}-pd-${t}`;return g`
    <!-- far water reflects the room (Fresnel), near water shows the darkened floor through it -->
    <linearGradient id=${e("water")} x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stop-color=${r?"#8fa6bd":"#e9f1f8"} stop-opacity=${r?.3:.62} />
      <stop offset="0.45" stop-color=${r?"#55687c":"#b9c9d8"} stop-opacity=${r?.2:.3} />
      <stop offset="1" stop-color=${r?"#1c2630":"#7f93a6"} stop-opacity=${r?.3:.22} />
    </linearGradient>
    <radialGradient id=${e("wet")} cx="0.5" cy="0.5" r="0.5">
      <stop offset="0.7" stop-color="#000" stop-opacity=${r?.32:.16} />
      <stop offset="1" stop-color="#000" stop-opacity="0" />
    </radialGradient>
    <radialGradient id=${e("glint")} cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#fff" stop-opacity=${r?.32:.75} />
      <stop offset="1" stop-color="#fff" stop-opacity="0" />
    </radialGradient>
  `}function C9(H,r,e,t){let C=V=>`${H}-pd-${V}`;return g`<g class=${r}>
    <clipPath id=${C(`clip-${r}`)}><path class="pd-clip" d="M0 0Z" /></clipPath>
    <path class="pd-wet" d="M0 0Z" fill=${`url(#${C("wet")})`} />
    <path class="pd-water" d="M0 0Z" fill=${`url(#${C("water")})`} />
    <g clip-path=${`url(#${C(`clip-${r}`)})`}>
      ${t}
      <ellipse class="pd-glint" cx=${e.x} cy=${e.y} rx=${e.rx} ry=${e.ry} fill=${`url(#${C("glint")})`} />
    </g>
    <path class="pd-edge" d="M0 0Z" fill="none" stroke="#fff" stroke-opacity="0.55" stroke-width="0.7" />
    <path class="pd-rim" d="M0 0Z" fill="none" stroke="#000" stroke-opacity="0.18" stroke-width="0.9" />
  </g>`}function M3(H,r,e,t=.5){let C=H.querySelector(`.${r}`);if(!C)return;let V=e.outline();for(let a of[".pd-water",".pd-clip",".pd-edge",".pd-rim"])C.querySelector(a)?.setAttribute("d",V);C.querySelector(".pd-wet")?.setAttribute("d",e.outline(1.07)),C.querySelector(".pd-glint")?.setAttribute("opacity",(.7+.3*t).toFixed(3)),C.style.opacity=e.wet?String(Math.min(1,e.level*4)):"0";let i=C.querySelector(".pd-edge"),o=C.querySelector(".pd-rim");i&&(i.style.clipPath=`inset(0 0 ${52 .toFixed(0)}% 0)`),o&&(o.style.clipPath="inset(48% 0 0 0)")}var E={r:25,height:15.02,rimTop:5.36,capBottom:2.2,lipInner:23.5,footR:19.2,footWallR:19.95,footWallTop:1.3,footFilletR:22.4,probeX:18.3,probeR:2.1,probeBottom:.3,probeTop:1.7},qa=[[0,0],[4,.04],[8,.21],[11,.44],[14,.84],[16.6,1.34],[18.5,1.88],[19.61,2.3],[20.57,2.76],[21.36,3.22],[22.01,3.68],[22.56,4.14],[23.02,4.6],[23.41,5.06],[23.74,5.52],[24.01,5.98],[24.24,6.44],[24.44,6.9],[24.6,7.36],[24.72,7.82],[24.82,8.28],[24.89,8.74],[24.95,9.2],[25,9.66]];function Ka(H,r,e,t,C){let V=(f,h,v)=>f+Math.sqrt(Math.max(1e-9,Math.hypot(v[0]-h[0],v[1]-h[1]))),o=V(0,H,r),a=V(o,r,e),L=V(a,e,t),n=o+(a-o)*C,s=(f,h,v,A)=>[((A-n)*f[0]+(n-v)*h[0])/(A-v),((A-n)*f[1]+(n-v)*h[1])/(A-v)],M=s(H,r,0,o),l=s(r,e,o,a),p=s(e,t,a,L),m=s(M,l,0,a),u=s(l,p,o,L);return s(m,u,o,a)}function ja(){let H=E.height,r=qa.map(([h,v])=>[h,H-v]),e=[[-r[1][0],r[1][1]],...r,[E.r,r[r.length-1][1]-.46]],t=[];for(let h=1;h<e.length-2;h++)for(let v=0;v<40;v++)t.push(Ka(e[h-1],e[h],e[h+1],e[h+2],v/40));t.push(r[r.length-1]);let C=[0];for(let h=1;h<t.length;h++)C.push(C[h-1]+Math.hypot(t[h][0]-t[h-1][0],t[h][1]-t[h-1][1]));let V=C[C.length-1],i=400,o=V/i,a=new Float64Array(i+1),L=0;for(let h=0;h<=i;h++){let v=h*o;for(;L<C.length-2&&C[L+1]<v;)L++;let A=t[Math.max(0,L-1)],c=t[Math.min(t.length-1,L+1)];a[h]=Math.atan2(-(c[1]-A[1]),c[0]-A[0])}a[0]=0,a[i]=Math.PI/2;let n=.7,s=Math.ceil(3*n/o),M=new Float64Array(i+1);for(let h=0;h<=i;h++){let v=0,A=0;for(let c=-s;c<=s;c++){let b=h+c,S=b<0?-a[-b]:b>i?Math.PI-a[2*i-b]:a[b],Z=Math.exp(-.5*(c*o/n)**2);v+=Z*S,A+=Z}M[h]=v/A}let l=new Float64Array(i+1),p=new Float64Array(i+1);for(let h=0;h<i;h++){let v=(M[h]+M[h+1])/2;l[h+1]=l[h]+Math.cos(v)*o,p[h+1]=p[h]+Math.sin(v)*o}let m=E.r/l[i],u=(E.height-E.rimTop)/p[i],f=new Float64Array(i+1);for(let h=0;h<=i;h++)l[h]*=m,f[h]=E.height-p[h]*u;return{rs:l,hs:f,phis:M}}var i2=ja(),I2=4e3,Z7=new Float64Array(I2+1),_7=new Float64Array(I2+1);(()=>{let H=0;for(let r=0;r<=I2;r++){let e=r/I2*E.r;for(;H<i2.rs.length-2&&i2.rs[H+1]<e;)H++;let t=i2.rs[H],C=i2.rs[H+1],V=C>t?Math.min(1,Math.max(0,(e-t)/(C-t))):0;Z7[r]=i2.hs[H]+(i2.hs[H+1]-i2.hs[H])*V,_7[r]=i2.phis[H]+(i2.phis[H+1]-i2.phis[H])*V}Z7[I2]=E.rimTop,_7[I2]=Math.PI/2})();function r9(H){let r=Math.min(E.r,Math.max(0,H))/E.r*I2,e=Math.min(I2-1,r|0),t=r-e;return Z7[e]+(Z7[e+1]-Z7[e])*t}function jr(H){let r=Math.min(E.r,Math.max(0,H))/E.r*I2,e=Math.min(I2-1,r|0),t=r-e;return _7[e]+(_7[e+1]-_7[e])*t}function Qr(H=4){let r=[];for(let e=0;e<i2.rs.length;e+=H)r.push([i2.rs[e],i2.hs[e]]);return r.push([E.r,E.rimTop]),r}function k7(H){let r=E;if(H<=r.footR)return 0;if(H<=r.footWallR)return(H-r.footR)/(r.footWallR-r.footR)*.5;if(H<=r.footWallR+.05)return .5+(H-r.footWallR)/.05*(r.footWallTop-.5);if(H<r.footFilletR){let e=(r.footFilletR-H)/(r.footFilletR-r.footWallR-.05);return r.footWallTop+(r.capBottom-r.footWallTop)*Math.sqrt(Math.max(0,1-e*e))}return r.capBottom}function Yr(H){return(k7(H+.01)-k7(H-.01))/(2*.01)}var Kr=[0,.0235,.0453,.0671,.0872,.1091,.1275,.146,.1644,.1829,.1997,.2164,.2315,.2466,.2601,.2718,.2836,.2936,.302,.3087,.3104,.3104,.3087,.302,.2919,.2785,.2584,.2349,.198,.1409,0],w7={height:10.96,cutScale:.476,cutDrop:1.65,tipZ:-5.48};function Xr(H,r){let e=Kr.length-1,t=w7.height*H,C=.688,V=.3104,i=[];for(let L=0;L/e<C;L++)i.push([Kr[L]*t,r+L/e*t]);let o=2.15;for(let L=0;L<=24;L++){let n=L/24*(Math.PI/2),s=V*Math.pow(Math.cos(n),2/o),M=Math.pow(Math.sin(n),2/o);i.push([s*t,r+(C+M*(1-C))*t])}let a=i.slice(1,-1).reverse().map(([L,n])=>[-L,n]);return[...i,...a]}var Jr=Xr(1,w7.tipZ),eH=Xr(w7.cutScale,w7.tipZ+w7.cutDrop);function _8(H,r,e){let t=1/0,C=!1;for(let V=0,i=H.length-1;V<H.length;i=V++){let[o,a]=H[V],[L,n]=H[i];a>e!=n>e&&r<(L-o)*(e-a)/(n-a)+o&&(C=!C);let s=L-o,M=n-a,l=Math.max(0,Math.min(1,((r-o)*s+(e-a)*M)/(s*s+M*M))),p=r-(o+s*l),m=e-(a+M*l);t=Math.min(t,p*p+m*m)}return(C?-1:1)*Math.sqrt(t)}var l3=[0,r9(6.8),6.8];function $7(H){let r=H.elevation*Math.PI/180,e=[0,-Math.sin(r),-Math.cos(r)],t=[0,Math.cos(r),-Math.sin(r)],C=[1,0,0],V=Number.isFinite(H.distance),i=V?H.distance:5e3;return{o:[H.target[0]-e[0]*i,H.target[1]-e[1]*i,H.target[2]-e[2]*i],right:C,up:t,fwd:e,focal:V?H.scale*H.distance:0,scale:H.scale,cx:H.at[0],cy:H.at[1]}}var Z8=(H,r)=>H[0]*r[0]+H[1]*r[1]+H[2]*r[2];function H9(H,r){let e=[r[0]-H.o[0],r[1]-H.o[1],r[2]-H.o[2]],t=Z8(e,H.fwd),C=Z8(e,H.right),V=Z8(e,H.up);return H.focal?[H.cx+H.focal*C/t,H.cy-H.focal*V/t,t]:[H.cx+H.scale*C,H.cy-H.scale*V,t]}function w8(H,r,e){if(H.focal){let V=(r-H.cx)/H.focal,i=-(e-H.cy)/H.focal,o=[H.fwd[0]+V*H.right[0]+i*H.up[0],H.fwd[1]+V*H.right[1]+i*H.up[1],H.fwd[2]+V*H.right[2]+i*H.up[2]],a=Math.hypot(o[0],o[1],o[2]);return{o:H.o,d:[o[0]/a,o[1]/a,o[2]/a]}}let t=(r-H.cx)/H.scale,C=-(e-H.cy)/H.scale;return{o:[H.o[0]+t*H.right[0]+C*H.up[0],H.o[1]+t*H.right[1]+C*H.up[1],H.o[2]+t*H.right[2]+C*H.up[2]],d:H.fwd}}function tH(H,r){let e=1/0,t=1/0,C=-1/0,V=-1/0,i=[...Qr(8),[E.r,E.capBottom],[E.footR,0]];for(let[o,a]of i){let L=r===void 0?a:2*r-a;for(let n=0;n<96;n++){let s=n/96*Math.PI*2,[M,l]=H9(H,[o*Math.cos(s),L,o*Math.sin(s)]);e=Math.min(e,M),t=Math.min(t,l),C=Math.max(C,M),V=Math.max(V,l)}}return{x:e,y:t,w:C-e,h:V-t}}function CH(H,r=0){let e=[];for(let[t,C]of[...Qr(10),[E.r,E.capBottom]])for(let V=0;V<120;V++){let i=V/120*Math.PI*2,o=H9(H,[(t+r)*Math.cos(i),C,(t+r)*Math.sin(i)]);e.push([o[0],o[1]])}return Qa(e)}function Qa(H){let r=[...H].sort((V,i)=>V[0]-i[0]||V[1]-i[1]),e=(V,i,o)=>(i[0]-V[0])*(o[1]-V[1])-(i[1]-V[1])*(o[0]-V[0]),t=[];for(let V of r){for(;t.length>=2&&e(t[t.length-2],t[t.length-1],V)<=0;)t.pop();t.push(V)}let C=[];for(let V=r.length-1;V>=0;V--){let i=r[V];for(;C.length>=2&&e(C[C.length-2],C[C.length-1],i)<=0;)C.pop();C.push(i)}return[...t.slice(0,-1),...C.slice(0,-1)]}function VH(H,r){let e=H*Math.PI/180,t=r*Math.PI/180;return[Math.sin(e)*Math.cos(t),Math.sin(t),Math.cos(e)*Math.cos(t)]}function y0(H,r,e,t){let C=e*Math.PI/180;return{d:VH(H,r),cosIn:Math.cos(C*.55),cosOut:Math.cos(C*1.25),L:t,omega:2*Math.PI*(1-Math.cos(C))}}function Ya(H,r,e,t,C){let i=Math.max(e,t)*1.3*Math.PI/180;return{d:VH(H,r),cosIn:Math.cos(i),cosOut:Math.cos(i),L:C,omega:4*e*t/32400*Math.PI*Math.PI*Math.cos(r*Math.PI/180),rect:{az:H,el:r,hw:e,hh:t}}}var iH={zenith:[.98,.98,1],horizon:[.5,.5,.52],ground:[.34,.27,.2],lights:[y0(-38,42,17,[4.4,4.4,4.5]),y0(170,64,24,[2,2,2]),y0(108,14,8,[2.8,2.8,2.9]),Ya(174.5,28.5,4.5,3.2,[12,12,12.4])],exposure:1},oH={zenith:[.42,.42,.45],horizon:[.11,.11,.125],ground:[.09,.07,.05],lights:[y0(-38,42,17,[4.6,4.35,4.05]),y0(170,64,24,[1,.97,.93]),y0(108,14,8,[1.9,1.85,1.8]),y0(171.3,28,2.2,[6.4,5,3.5])],exposure:1},I1=(H,r,e)=>{let t=Math.min(1,Math.max(0,(e-H)/(r-H)));return t*t*(3-2*t)};function R8(H,r,e,t=!0){let C=r[1],V=I1(.57,.94,C),i=.8+.2*I1(0,.2,C),o=I1(-.07,.07,C),a=.55+.45*Math.min(1,1+C);for(let L=0;L<3;L++){let n=H.horizon[L]*i+(H.zenith[L]-H.horizon[L]*i)*V;e[L]=H.ground[L]*a*(1-o)+n*o}if(!t)return e;for(let L of H.lights){let n=r[0]*L.d[0]+r[1]*L.d[1]+r[2]*L.d[2];if(n<=L.cosOut&&!L.rect)continue;let s;if(L.rect){if(n<L.cosOut)continue;let M=Math.atan2(r[0],r[2])*180/Math.PI,l=Math.asin(Math.max(-1,Math.min(1,C)))*180/Math.PI,p=M-L.rect.az;p-=360*Math.round(p/360);let m=l-L.rect.el,u=.35;if(s=I1(L.rect.hw+u,L.rect.hw-u,Math.abs(p))*I1(L.rect.hh+u,L.rect.hh-u,Math.abs(m)),s*=1-.9*(1-I1(.18,.32,Math.abs(p)))-.9*(1-I1(.16,.3,Math.abs(m))),s<=0)continue}else s=I1(L.cosOut,L.cosIn,n);e[0]+=L.L[0]*s,e[1]+=L.L[1]*s,e[2]+=L.L[2]*s}return e}function aH(H,r,e,t){let C=.5+.5*r[1];for(let V=0;V<3;V++){let i=.62*H.zenith[V]+.38*H.horizon[V];t[V]=Math.PI*(i*C+H.ground[V]*e*(1-C))}for(let V of H.lights){let i=(r[0]*V.d[0]+r[1]*V.d[1]+r[2]*V.d[2]+.12)/1.12;i<=0||(t[0]+=V.L[0]*V.omega*i,t[1]+=V.L[1]*V.omega*i,t[2]+=V.L[2]*V.omega*i)}return t}var B5=H=>{let r=H<.78?H:.78+.22*(1-Math.exp(-(H-.78)/.22)),e=r<=.0031308?12.92*r:1.055*Math.pow(r,1/2.4)-.055;return Math.max(0,Math.min(255,Math.round(e*255)))},k8=0,LH=2;function $8(H,r,e){if(r<0||r>E.height)return k8;let t=H*H+e*e;if(t>E.r*E.r)return k8;if(r>=E.probeBottom&&r<=E.probeTop){let V=E.probeR*E.probeR,i=e*e;if((H-E.probeX)**2+i<=V||(H+E.probeX)**2+i<=V)return LH}let C=Math.sqrt(t);return r>r9(C)||r<k7(C)?k8:1}var D5={Dome:1,Skirt:2,Under:3,Probe:4};function nH(H,r){let e=0,t=1/0;if(Math.abs(r[1])<1e-9){if(H[1]<0||H[1]>E.height)return}else{let _=(0-H[1])/r[1],O=(E.height-H[1])/r[1];e=Math.max(e,Math.min(_,O)),t=Math.min(t,Math.max(_,O))}let C=r[0]*r[0]+r[2]*r[2],V=2*(H[0]*r[0]+H[2]*r[2]),i=H[0]*H[0]+H[2]*H[2]-E.r*E.r;if(C<1e-12){if(i>0)return}else{let _=V*V-4*C*i;if(_<0)return;let O=Math.sqrt(_);e=Math.max(e,(-V-O)/(2*C)),t=Math.min(t,(-V+O)/(2*C))}if(e>=t)return;let o=H[0],a=H[1],L=H[2],n=r[0],s=r[1],M=r[2],l=e,p=-1,m=$8(o+n*e,a+s*e,L+M*e);if(m)p=e;else{for(let O=e+.3;;O+=.3){let P=Math.min(O,t);if(m=$8(o+n*P,a+s*P,L+M*P),m){p=P;break}if(l=P,P>=t)return}for(let O=0;O<14;O++){let P=(l+p)/2,K=$8(o+n*P,a+s*P,L+M*P);K?(p=P,m=K):l=P}}let u=[o+n*p,a+s*p,L+M*p],f=Math.hypot(u[0],u[2]),h=f>1e-6?u[0]/f:0,v=f>1e-6?u[2]/f:0;if(m===LH){let _=u[0]>0?E.probeX:-E.probeX,O=u[0]-_,P=Math.hypot(O,u[2])||1;return u[1]-E.probeBottom<.03?{t:p,p:u,n:[0,-1,0],surf:D5.Probe}:{t:p,p:u,n:[O/P,0,u[2]/P],surf:D5.Probe}}let A=r9(f)-u[1],c=u[1]-k7(f),b=u[1]>=E.capBottom&&u[1]<=E.rimTop?E.r-f:1/0;if(b<=A&&b<=c)return{t:p,p:u,n:[h,0,v],surf:D5.Skirt};if(A<=c){let _=jr(f),O=Math.sin(_);return{t:p,p:u,n:[O*h,Math.cos(_),O*v],surf:D5.Dome}}let S=Yr(f),Z=Math.hypot(S,1);return{t:p,p:u,n:[S*h/Z,-1/Z,S*v/Z],surf:D5.Under}}var F5=[.8,.8,.81],O8=[.355,.37,.385],Xa=[.5,.52,.55],Ja=[0,0,0],eL=[0,0,0];function sH(H,r,e,t,C){let{env:V}=t,i=H.n,o=F5,a=.045,L=1,n=1,s=H.p[1];if(H.surf===D5.Dome){if(Math.hypot(H.p[0],H.p[2])<7.2){let v=_8(Jr,H.p[0],H.p[2]);if(v<e){let A=_8(eH,H.p[0],H.p[2]),c=Math.min(1,Math.max(0,.5-v/e))*(1-Math.min(1,Math.max(0,.5-A/e)));c>0&&(o=[F5[0]+(O8[0]-F5[0])*c,F5[1]+(O8[1]-F5[1])*c,F5[2]+(O8[2]-F5[2])*c],L=1-.25*c)}}n=.55+.45*I1(E.capBottom,9,s)}else H.surf===D5.Skirt?n=.35+.3*I1(E.capBottom,E.rimTop,s):H.surf===D5.Under?(o=Math.hypot(H.p[0],H.p[2])>E.lipInner?F5:Xa,a=.035,L=.5,n=.25):(o=[.2,.2,.21],a=.6,L=1,n=.3);let M=aH(V,i,n,Ja),l=Math.max(0,i[0]*r[0]+i[1]*r[1]+i[2]*r[2]),p=a+(1-a)*Math.pow(1-l,5),m=[2*l*i[0]-r[0],2*l*i[1]-r[1],2*l*i[2]-r[2]],u=R8(V,m,eL),f=m[1]<0?n:1;for(let h=0;h<3;h++){let v=o[h]/Math.PI*M[h]*(1-p);C[h]=(v+p*u[h]*L*f)*V.exposure*(t.tint?t.tint[h]:1)}return C}var d3=new Map,T7=new Map,T8=!1;function MH(H){for(;;){let r=H.next();if(r.done)return r.value}}function tL(){if(T8)return;T8=!0;let H=()=>{let r=performance.now();for(let[e,t]of T7){for(;performance.now()-r<8;){let C=t.gen.next();if(C.done){d3.set(e,C.value),T7.delete(e);for(let V of t.ready)V();break}}if(performance.now()-r>=8)break}T7.size?setTimeout(H,0):T8=!1};setTimeout(H,0)}function rH(H,r,e,t){let C=d3.get(H);if(C)return C;let V=T7.get(H);V||(V={gen:r(),ready:new Set},T7.set(H,V),tL()),V.ready.add(t);let i=`${H}|quick`,o=d3.get(i);return o||(o=MH(e()),d3.set(i,o)),o}function P8(H,r){if(typeof document>"u")return;let e=document.createElement("canvas");e.width=H,e.height=r;let t=e.getContext("2d");if(t)return{c:e,g:t,img:t.createImageData(H,r)}}function*F8(H,r,e,t){let C=tH(H),V=2/e,i=Math.floor((C.x-V)*e)/e,o=Math.floor((C.y-V)*e)/e,a=Math.ceil((C.w+2*V)*e)+1,L=Math.ceil((C.h+2*V)*e)+1,n=P8(a,L);if(!n)return{};let s={env:r?oH:iH,tint:t},M=n.img.data,l=new Uint8Array(a*L),p=new Float32Array(a*L*3),m=[0,0,0],u=v=>H.focal?v/(H.focal*e):1/(H.scale*e),f=(v,A,c)=>{let b=w8(H,v,A),S=nH(b.o,b.d);if(!S)return!1;let Z=[-b.d[0],-b.d[1],-b.d[2]],_=Math.max(.15,S.n[0]*Z[0]+S.n[1]*Z[1]+S.n[2]*Z[2]);return sH(S,Z,u(S.t)/Math.sqrt(_),s,c),!0};for(let v=0;v<L;v++){for(let A=0;A<a;A++){let c=v*a+A;f(i+(A+.5)/e,o+(v+.5)/e,m)&&(l[c]=1,p[c*3]=m[0],p[c*3+1]=m[1],p[c*3+2]=m[2])}yield}let h=4;for(let v=0;v<L;v++){for(let A=0;A<a;A++){let c=v*a+A,b=l[c],S=!1;for(let W=-1;W<=1&&!S;W++)for(let G=-1;G<=1;G++){let U=A+G,e1=v+W;if(!(U<0||e1<0||U>=a||e1>=L)&&l[e1*a+U]!==b){S=!0;break}}let Z=c*4;if(!S){b&&(M[Z]=B5(p[c*3]),M[Z+1]=B5(p[c*3+1]),M[Z+2]=B5(p[c*3+2]),M[Z+3]=255);continue}let _=0,O=0,P=0,K=0;for(let W=0;W<h;W++)for(let G=0;G<h;G++)f(i+(A+(G+.5)/h)/e,o+(v+(W+.5)/h)/e,m)&&(_++,O+=m[0],P+=m[1],K+=m[2]);_&&(M[Z]=B5(O/_),M[Z+1]=B5(P/_),M[Z+2]=B5(K/_),M[Z+3]=Math.round(255*_/(h*h)))}yield}return n.g.putImageData(n.img,0,0),{puck:{url:n.c.toDataURL("image/png"),x:i,y:o,w:a/e,h:L/e}}}function*HH(H,r,e,t,C,V,i){let o=Math.round(t*e),a=Math.round(C*e),L=P8(o,a),n=P8(o,a);if(!L||!n)return{};let s=r?oH:iH,M={env:s},l=L.img.data,p=n.img.data,m=[0,0,0],u=[0,0,0],f=[0,0,0],h=aH(s,[0,1,0],1,[0,0,0]),v=s.lights[s.lights.length-1];for(let A=0;A<a;A++){for(let c=0;c<o;c++){let b=(c+.5)/e,S=(A+.5)/e,Z=w8(H,b,S);if(Z.d[1]>=0)continue;let _=(A*o+c)*4,O=(0-Z.o[1])/Z.d[1],P=Z.o[0]+Z.d[0]*O,K=Z.o[2]+Z.d[2]*O,W=Math.max(.05,-Z.d[1]),G=(H.focal?O/(H.focal*e):1/(H.scale*e))/Math.sqrt(W);rL(P,K,G,r,m);let U=.9+.1*Math.exp(-((P+30)**2+(K-10)**2)/(280*140)),e1=CL(P,K),k=[Z.d[0],-Z.d[1],Z.d[2]];R8(s,k,u,!1);let I=k[0]*v.d[0]+k[1]*v.d[1]+k[2]*v.d[2],$=(r?.03:.1)*Math.exp(-(1-I)/.02),V1=(.04+.96*Math.pow(1-W,5))*.55,L1=(V-Z.o[1])/Z.d[1],q1=[Z.o[0]+Z.d[0]*L1,V,Z.o[2]+Z.d[2]*L1],m1=nH(q1,k);m1?sH(m1,[-k[0],-k[1],-k[2]],.25,M,f):R8(s,k,f);let W1=Math.min(1,(.02+.98*Math.pow(1-W,5))*(m1?i:1));for(let i1=0;i1<3;i1++){let O1=m[i1]/Math.PI*h[i1]*U*e1;l[_+i1]=B5((O1*(1-V1)+V1*Math.min(u[i1]+v.L[i1]*$,2.2))*s.exposure);let Z1=Math.pow(m[i1],1.65)*h[i1]*U*e1/Math.PI;p[_+i1]=B5((Z1*(1-W1)+W1*f[i1])*s.exposure)}l[_+3]=255,p[_+3]=255}yield}return L.g.putImageData(L.img,0,0),n.g.putImageData(n.img,0,0),{dry:{url:L.c.toDataURL("image/jpeg",.9),x:0,y:0,w:t,h:C},wet:{url:n.c.toDataURL("image/jpeg",.9),x:0,y:0,w:t,h:C}}}function CL(H,r){let e=Math.hypot(H,r);if(e<=E.r)return .1+.1*I1(E.footR,E.r,e);let t=e-E.r;return 1-.8*(.75*Math.exp(-t/3)+.25*Math.exp(-t/15))}function lH(H,r,e,t){let C=Math.min(1.6,e.density),V=rH(`floor|${r}|${e.dark}|${C}`,()=>HH(H,e.dark,C,e.w,e.h,e.water,e.boost),()=>HH(H,e.dark,.5,e.w,e.h,e.water,e.boost),t),i=rH(`puck|${r}|${e.dark}|${e.density}`,()=>F8(H,e.dark,e.density),()=>F8(H,e.dark,1),t);return{floor:V.dry,wet:V.wet,puck:i.puck}}function dH(H,r,e,t){let C=`trace|${r}|${e}|${t??""}`,V=d3.get(C);return V||(V=MH(F8(H,!1,e,t)),d3.set(C,V)),V.puck}function S0(H,r){let e=H*374761393+r*668265263|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967295}function O7(H,r){let e=Math.floor(H),t=Math.floor(r),C=H-e,V=r-t,i=C*C*(3-2*C),o=V*V*(3-2*V),a=S0(e,t),L=S0(e+1,t),n=S0(e,t+1),s=S0(e+1,t+1);return(a+(L-a)*i+(n-a)*o+(a-L-n+s)*i*o)*2-1}var b0={angle:-14,width:132,length:1180};function rL(H,r,e,t,C){let V=b0.angle*Math.PI/180,i=H*Math.cos(V)+r*Math.sin(V),o=-H*Math.sin(V)+r*Math.cos(V)+41,a=Math.floor(o/b0.width),L=o-a*b0.width,n=Math.floor((i+a*377)/b0.length),s=S0(a,n),M=S0(n+17,a-5),l=S0(a*7+3,n*13+1),p=(s-.5)*.9*b0.width,m=8+48*M+.11*(l-.5)*i+3*O7(i*.004+s*40,a),u=L-b0.width/2-p,f=Math.sqrt(u*u+m*m)+1.5*O7(i*.015+M*70,L*.05+a),h=2.4+1.6*l,v=f/h+.45*O7(f*.22,s*9+a),A=v-Math.floor(v),c=h/Math.max(.04,Math.abs(u)/Math.max(1,f)),b=(1-I1(.18,.45,e/c))*(.55+.45*M),S=(I1(.42,.72,A)-I1(.8,1,A))*b,Z=(1-I1(.12,.3,e))*(1-I1(.25,.45,A))*b,_=Z>0?Math.max(0,O7(i*.6+l*31,L*4.5)-.35)*Z:0,O=O7(i*.003+l*13,L*.05+a*7),P=Math.min(L,b0.width-L),K=1-.5*(1-I1(.1,.4+e,P)),W=(.93+.14*(s-.5))*(1+.07*O)*(1-.085*S-.3*_)*K,G=t?[.2,.13,.08]:[.55,.4,.245];return C[0]=G[0]*W,C[1]=G[1]*W*(1-.04*S),C[2]=G[2]*W*(1-.08*S),C}var E5=[400,300],B8=1.5,D8=$7({elevation:32,distance:380,target:[0,0,0],at:[200,200],scale:3.9});function y2(H,r,e=0){let t=H9(D8,[H,e,r]);return[t[0],t[1]]}var z2=[38,-36],E8=250,pH={cx:6,cy:-6,rx:63,squash:1,seed:2.3,spread:12,dry:10,recede:6,from:z2,project:(H,r)=>y2(H,r,.4)};function I8(H,r){let e=y2(H-1,r),t=y2(H+1,r),C=y2(H,r-1),V=y2(H,r+1),i=Math.hypot(t[0]-e[0],t[1]-e[1])/2,o=Math.hypot(V[0]-C[0],V[1]-C[1])/2;return{scale:i,squash:o/i}}var mH=`M${CH(D8,.3).map(([r,e])=>`${r.toFixed(2)} ${e.toFixed(2)}`).join(" L")}Z`,HL=y2(l3[0],l3[2],l3[1]),VL={side:{w:2072,h:663,cam:$7({elevation:0,distance:1/0,target:[0,0,0],at:[1050,488],scale:26.1})},top:{w:2e3,h:2e3,cam:$7({elevation:90,distance:1/0,target:[0,0,0],at:[998,994],scale:27.2})},"3q":{w:1500,h:1500,cam:$7({elevation:42,distance:820,target:[0,0,0],at:[762,832],scale:19.55})}};function V9(H,r=""){return H?g`<image href=${H.url} x=${H.x} y=${H.y} width=${H.w} height=${H.h} preserveAspectRatio="none" class=${r} />`:g``}function cH(H,r){let e=n=>`${r}-${n}`,t=n=>`url(#${e(n)})`;if(H.trace){let n=VL[H.trace],s=dH(n.cam,H.trace,1,[1,.62,.55]);return x`<svg viewBox="0 0 ${n.w} ${n.h}" width=${n.w} height=${n.h} role="img" aria-label="Aqara water leak sensor">
      ${V9(s)}
    </svg>`}let C=H.dark,V=H.density,i=lH(D8,"stage",{dark:C,density:V,w:E5[0],h:E5[1],water:B8,boost:2.6},H.ready??(()=>{})),o=y2(-30,-48,0),a=HL,L=I8(l3[0],l3[2]);return x`<svg class=${H.muted?"aq-muted":""} viewBox="0 0 ${E5[0]} ${E5[1]}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Aqara water leak sensor on the floor">
    <defs>
      ${t9(r,C)}
      <radialGradient id=${e("led")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#e9f4ff" stop-opacity="0.95" />
        <stop offset="0.22" stop-color="#5aa9ff" stop-opacity="0.75" />
        <stop offset="0.6" stop-color="#2f7fff" stop-opacity="0.22" />
        <stop offset="1" stop-color="#2f7fff" stop-opacity="0" />
      </radialGradient>
    </defs>
    ${V9(i.floor)}
    <g class=${C?"aq-dark":"aq-light"}>${C9(r,"aq-water",{x:o[0],y:o[1],rx:70,ry:9},V9(i.wet))}</g>
    ${V9(i.puck)}
    <g class="aq-led" opacity="0">
      <ellipse cx=${a[0]} cy=${a[1]} rx=${L.scale*4.2} ry=${L.scale*4.2*.5} fill=${t("led")} />
      <ellipse cx=${a[0]} cy=${a[1]} rx=${L.scale*9} ry=${L.scale*9*.45} fill=${t("led")} opacity="0.45" />
    </g>
  </svg>`}function z8(H,r){let e=H.querySelector(".aq-led");e&&e.setAttribute("opacity",r.toFixed(3))}var AH=`
  .aq-water .pd-water { display: none; }
  .aq-water .pd-wet { opacity: 0.3; }
  .aq-water .pd-edge { stroke-opacity: 0.32; stroke-width: 0.45; }
  .aq-water .pd-rim { stroke-opacity: 0.16; stroke-width: 0.6; }
  .aq-water .pd-glint { display: none; }
  .aq-muted { filter: saturate(0.2); opacity: 0.55; transition: opacity 0.6s, filter 0.6s; }
  .aq-dark .aq-water .pd-edge { stroke-opacity: 0.16; }
  .aq-dark .aq-water .pd-rim { stroke-opacity: 0.3; }
`;function uH(){let H="demo_aqara_leak_zha",r="kitchen_sink_leak_sensor",e="Kitchen Sink Leak Sensor";return{platform:"zha",device:X(H,"LUMI","lumi.sensor_wleak.aq1","LUMI lumi.sensor_wleak.aq1",{name_by_user:e,sw_version:"0x00000005",identifiers:[["zha","00:15:8d:00:02:4a:7b:19"]]}),entities:[{entity_id:`binary_sensor.${r}`,state:"off",attributes:{friendly_name:e,device_class:"moisture"},reg:{name:null}},{entity_id:`sensor.${r}_battery`,state:"77",attributes:{friendly_name:`${e} Battery`,device_class:"battery",unit_of_measurement:"%",state_class:"measurement",battery_size:"CR2032",battery_quantity:1,battery_voltage:3.035},reg:{entity_category:"diagnostic"}},{entity_id:`sensor.${r}_device_temperature`,state:"70",attributes:{friendly_name:`${e} Device temperature`,device_class:"temperature",unit_of_measurement:"\xB0F",state_class:"measurement"},reg:{translation_key:"device_temperature",entity_category:"diagnostic"}},{entity_id:`button.${r}_identify`,state:"unknown",attributes:{friendly_name:`${e} Identify`,device_class:"identify"},reg:{entity_category:"diagnostic"}},{entity_id:`update.${r}_firmware`,state:"off",attributes:{friendly_name:`${e} Firmware`,device_class:"firmware",installed_version:"0x00000005",latest_version:"0x00000005"},reg:{entity_category:"config"}}],service:(t,C,V,i)=>iL(t,C,V,i),tick:oL({leak:`binary_sensor.${r}`,wetFrom:22,wetFor:46,period:110,checkIn:(t,C)=>{let V=3.035-.004*Math.sin(C/40);t.set(`sensor.${r}_battery`,String(Math.round((V-2.82)/.28*100)),{battery_voltage:Math.round(V*1e3)/1e3}),t.set(`sensor.${r}_device_temperature`,String(Math.round(70+Math.sin(C/90))))}})}}function iL(H,r,e,t){return r==="button"&&e==="press"&&H.set(t.entity_id,new Date().toISOString()),!0}function oL(H){let r=0,e=0;return(t,C)=>{r+=C;let V=r%H.period,i=V>=H.wetFrom&&V<H.wetFrom+H.wetFor,o=t.get(H.leak)?.state;if(o==="on"||o==="off"){let a=i?"on":"off";a!==o&&(t.set(H.leak,a),H.onReport?.(t))}e+=C,e>=60&&(e=0,H.checkIn?.(t,r))}}var hH=/sensor_wleak|flood\.agl02|flood\.acn001|sjcgq1[123]lm|wls-s01|wl-s02d|as010|water leak sensor/,aL=6,LL=60,nL=15,sL=2.85,R7=5e3,ML=1e3,p5=class p5 extends C1{constructor(){super(...arguments);this.primaryRole="leak";this.viewBox=E5;this.defaultName="Aqara Water Leak Sensor";this.roleSpecs={leak:{domains:["binary_sensor"],keys:["water_leak","moisture","ias_zone","leak"],deviceClasses:["moisture"],patterns:[/_water_leak$/,/_moisture$/,/_ias_?zone$/,/_leak$/,/_flood$/],filter:e=>!["battery","connectivity","tamper","problem","update","safety"].includes(e.state?.attributes.device_class??""),anyOfDomain:!0},battery_low:{domains:["binary_sensor"],keys:["battery_low"],deviceClasses:["battery"],patterns:[/_battery_low$/]},battery:{domains:["sensor"],keys:["battery"],deviceClasses:["battery"],units:["%"],patterns:[/_battery$/]},voltage:{domains:["sensor"],keys:["voltage","battery_voltage"],deviceClasses:["voltage"],units:["mV","V"],patterns:[/_voltage$/]},temperature:{domains:["sensor"],keys:["device_temperature"],deviceClasses:["temperature"],patterns:[/_device_temperature$/,/_temperature$/]},linkquality:{domains:["sensor"],keys:["lqi","linkquality"],units:["lqi"],patterns:[/_linkquality$/,/_lqi$/]},rssi:{domains:["sensor"],keys:["rssi"],deviceClasses:["signal_strength"],units:["dBm"],patterns:[/_rssi$/]},last_seen:{domains:["sensor"],keys:["last_seen"],deviceClasses:["timestamp"],patterns:[/_last_seen$/]},identify:{domains:["button"],keys:["identify"],deviceClasses:["identify"],patterns:[/_identify$/]}};this.puddle=new s3(pH);this.clock=0;this.dripIn=.4;this.landings=[];this.ledFrom=-1;this.density=p5.densityFor(420);this.imagesReady=()=>this.bump()}static getConfigElement(){return document.createElement("aqara-water-leak-card-editor")}static getStubConfig(e){return x1(e,["zha","mqtt","homekit_controller","matter"],t=>hH.test(`${t.model} ${t.modelId}`))}defaultDevice(e){return K1(e,["zha","mqtt","homekit_controller","matter"],t=>hH.test(`${t.model} ${t.modelId}`))[0]}demoFixture(){return uH()}getCardSize(){return 6}connectedCallback(){super.connectedCallback(),this.sinceTimer??=setInterval(()=>this._visible&&this.bump(),3e4)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.sinceTimer),this.sinceTimer=void 0}leak(){let e=this.ent("leak");if(!e)return"missing";if(e.state==="unavailable")return"unavailable";if(e.state!=="on"&&e.state!=="off")return"unknown";let t=e.state==="on";return(this._config?.invert?!t:t)?"wet":"dry"}reading(){let e=this.leak();return e==="wet"?!0:e==="dry"?!1:void 0}isOn(){let e=this.leak();return e==="wet"||e==="dry"}hasPower(){return!1}batteryPct(){return this.num("battery")}volts(){let e=this.num("voltage");return e!==void 0?this.attr("voltage","unit_of_measurement")==="mV"||e>100?e/1e3:e:this.num("battery","battery_voltage")}batteryLow(){if(this.isTrue("battery_low"))return!0;let e=this.batteryPct();if(e!==void 0&&e<=nL)return!0;let t=this.volts();return t!==void 0&&t<=sL}lastSeen(){let e=this.ent("last_seen");if(e&&e.state&&!["unknown","unavailable"].includes(e.state)){let C=Date.parse(e.state);if(Number.isFinite(C))return{at:C,exact:!0}}let t=0;for(let C of["leak","battery","voltage","temperature","linkquality","rssi","battery_low"]){let V=this.ent(C);if(!V||V.state==="unavailable")continue;let i=Date.parse((V.last_reported??V.last_updated)||"");Number.isFinite(i)&&(t=Math.max(t,i))}return t?{at:t,exact:!1}:void 0}since(){let e=this.ent("leak"),t=e?Date.parse(e.last_changed):NaN;return Number.isFinite(t)?t:void 0}span(e){let t=Math.max(0,Math.round(e/1e3));if(t<45)return;let C=Math.round(t/60);if(C<60)return{n:String(C),unit:"min"};let V=Math.floor(C/60);if(V<24)return C%60&&V<6?{n:`${V} h ${C%60}`,unit:"min"}:{n:String(V),unit:"h"};let i=Math.floor(V/24);return{n:String(i),unit:i===1?"day":"days"}}ago(e){let t=this.span(e);return t?`${t.n} ${t.unit}`:"under a minute"}agoText(e){let t=this.span(e);return t?`${t.n} ${t.unit} ago`:"just now"}clockTime(e){let t=new Date(e),C=this.h?.locale?.language||void 0,V=new Date().toDateString()===t.toDateString();try{return V?t.toLocaleTimeString(C,{hour:"numeric",minute:"2-digit"}):t.toLocaleString(C,{weekday:"short",hour:"numeric",minute:"2-digit"})}catch{return t.toISOString().slice(11,16)}}statusText(){let e=this.leak(),t=this.since();switch(e){case"missing":return"Not found";case"unavailable":return"Offline \xB7 no data";case"unknown":return"Waiting for the first report";case"wet":return t?`Leak detected \xB7 ${this.span(Date.now()-t)?this.ago(Date.now()-t):"just now"}`:"Leak detected";default:return t&&Date.now()-t<864e5?`Dry \xB7 since ${this.clockTime(t)}`:"Dry"}}alerts(){let e=[],t=this.leak(),C=this.since();if(t==="wet"?e.push({icon:q0,text:C?`Water at the sensor since ${this.clockTime(C)}${this.span(Date.now()-C)?` (${this.ago(Date.now()-C)})`:""}. Find the source and shut off the supply if needed.`:"Water at the sensor. Find the source and shut off the supply if needed.",tone:"error"}):t==="unavailable"?e.push({icon:Y3,text:`No reports from the sensor, so a leak would go unnoticed. Zigbee marks a silent battery sensor unavailable (after ${aL} h in ZHA). Check the CR2032 and the distance to the nearest router.`,tone:"warn"}):t==="unknown"&&e.push({icon:_1,text:"No leak state yet. It appears with the sensor\u2019s next report.",tone:"info"}),this.batteryLow()&&t!=="unavailable"){let i=this.batteryPct(),o=this.volts(),a=[i!==void 0?`${this.fmt(i)} %`:"",o!==void 0?`${this.fmt(o,2)} V`:""].filter(Boolean).join(" \xB7 ");e.push({icon:v2,text:`Battery low${a?` (${a})`:""}. Replace the CR2032 under the screw-in bottom cap.`,tone:"warn"})}let V=this.lastSeen();return t==="dry"&&V?.exact&&Date.now()-V.at>2.5*LL*6e4&&e.push({icon:l1,text:`Not heard from for ${this.ago(Date.now()-V.at)}. It normally checks in about once an hour.`,tone:"warn"}),e}stats(){let e=[],t=this.leak(),C=this.since();if(e.push({key:"water",icon:t==="wet"?q0:r0,label:"Water",value:t==="wet"?"Wet":t==="dry"?"Dry":"\u2014",sub:t==="wet"||t==="dry"?C?`since ${this.clockTime(C)}`:void 0:t==="unavailable"?"Unavailable":"No data",tone:t==="wet"?"error":t==="dry"?"good":void 0,entity:this.eid("leak")}),this.ent("battery")||this.ent("voltage")){let n=this.batteryPct(),s=this.volts(),M=this.batteryLow();e.push({key:"battery",icon:M?v2:z0,label:"Battery",value:n!==void 0?this.fmt(n):s!==void 0?this.fmt(s,2):"\u2014",unit:n!==void 0?"%":s!==void 0?"V":void 0,sub:[n!==void 0&&s!==void 0?`${this.fmt(s,2)} V`:"",M?"low":"CR2032"].filter(Boolean).join(" \xB7 "),tone:M?"warn":void 0,entity:this.eid("battery")??this.eid("voltage")})}let V=this.ent("temperature");V&&e.push({key:"temp",icon:e2,label:"Sensor temp",value:this.fmt(this.num("temperature")),unit:V.attributes.unit_of_measurement,sub:"inside the sensor",entity:V.entity_id});let i=this.num("linkquality"),o=this.num("rssi");(this.ent("linkquality")||this.ent("rssi"))&&e.push({key:"signal",icon:Zt,label:"Signal",value:i!==void 0?this.fmt(i):o!==void 0?this.fmt(o):"\u2014",unit:i!==void 0?"LQI":o!==void 0?"dBm":void 0,sub:i!==void 0?fH(i/255):o!==void 0?fH((o+95)/40):void 0,entity:this.eid("linkquality")??this.eid("rssi")});let a=this.lastSeen(),L=a?this.span(Date.now()-a.at):void 0;return e.push({key:"seen",icon:l6,label:"Last seen",value:a?L?L.n:"Now":"\u2014",unit:L?.unit,sub:a?`${L?"ago \xB7 ":""}${this.clockTime(a.at)}`:void 0,entity:this.eid("last_seen")}),e}static densityFor(e){let t=typeof window<"u"?Math.min(3,window.devicePixelRatio||1):1,C=e*t/E5[0];return Math.max(1,Math.min(4,Math.ceil(C*2)/2))}renderStage(){return cH({dark:this.dark,density:this.density,ready:this.imagesReady,muted:this.reading()===void 0},this.uid)}renderOverlay(){let e=this.leak();if(e==="missing")return y;let t=this.since(),C=e==="wet"?"Wet":e==="dry"?"Dry":e==="unavailable"?"Offline":"\u2014",V=e==="wet"?"Water at the probes":e==="dry"?"No water detected":e==="unavailable"?"No data":"Waiting for a report",i=this.lastSeen(),o=t?this.span(Date.now()-t):void 0,a=(e==="wet"||e==="dry")&&t?e==="wet"?`since ${this.clockTime(t)}${o?` \xB7 ${o.n} ${o.unit}`:""}`:o?`for ${o.n} ${o.unit}`:`since ${this.clockTime(t)}`:i?`last seen ${this.agoText(Date.now()-i.at)}`:"";return x`<div class="hero left">
      <div class="big ${e==="wet"?"wet":e==="dry"?"":"dim"}">${C}</div>
      <div class="cap">${V}</div>
      ${a?x`<div class="cap2">${a}</div>`:y}
    </div>`}renderControls(){if(!this.eid("identify")||!this.ent("identify")||this.st("identify")==="unavailable")return y;let t=this.ledFrom>=0&&performance.now()-this.ledFrom<R7;return x`<div class="chips">
      <button class="chip ${t?"on blinking":""}" title="Blink the sensor’s blue LED to find it" @click=${()=>this.identify()}>
        ${F(v4)} Identify <span class="state">${t?"Blinking":"Blink LED"}</span>
      </button>
    </div>`}identify(){let e=this.eid("identify");e&&(this.ledFrom=performance.now(),this.bump(),this.call("button","press",{entity_id:e}),setTimeout(()=>this.bump(),R7+50))}ledLevel(e){if(this.ledFrom<0)return 0;let t=e-this.ledFrom;if(t<0||t>R7)return 0;let C=t%ML;return C<30?C/30:C<230?1:C<330?1-(C-230)/100:0}wantsAnimation(){let e=this.reading();return e===!0||e===!1&&this.puddle.level>0||this.ledFrom>=0&&performance.now()-this.ledFrom<R7+100}onFrame(e,t){this.clock+=e;let C=this.reading(),V=C===!0;C!==void 0&&this.puddle.step(e,V),M3(this.renderRoot,"aq-water",this.puddle,.5+.5*Math.sin(this.clock*.6));let i=this.field;if(i)for(this.puddle.wet&&this.syncRipples(i),V&&(this.dripIn-=e,this.dripIn<=0&&(this.dripIn=1.1+Math.random()*.6,i.burst("fall",1),this.landings.push(this.clock+p5.FALL.seconds)));this.landings.length&&this.landings[0]<=this.clock;)this.landings.shift(),this.puddle.wet&&i.burst("ripple",3);z8(this.renderRoot,this.ledLevel(t))}updated(e){let t=this.reading(),C=this.animationsEnabled;t!==void 0&&(this.wetApplied===void 0||!C)&&this.puddle.settle(t),t!==void 0&&(this.wetApplied=t);let V=this.st("identify");if(V&&V!==this.lastIdentify){let o=Date.parse(V);this.lastIdentify!==void 0&&Number.isFinite(o)&&Date.now()-o<4e3&&performance.now()-this.ledFrom>R7&&(this.ledFrom=performance.now()-Math.max(0,Date.now()-o)),this.lastIdentify=V}super.updated(e),M3(this.renderRoot,"aq-water",this.puddle,.5),z8(this.renderRoot,C?this.ledLevel(performance.now()):0);let i=this.renderRoot.querySelector(".stage");if(i&&i.clientWidth>0){let o=p5.densityFor(i.clientWidth);o!==this.density&&(this.density=o,this.bump())}}syncRipples(e){let t=I8(z2[0],z2[1]),C=p5.FALL.land;this.silhouette??=typeof Path2D<"u"?new Path2D(mH):void 0;let V=this.dark;e.set("ripple",{kind:"ring",x:C[0],y:C[1],rate:this.animationsEnabled?0:1.4,angle:0,speed:[0,0],life:[.35,.95],size:[.8*t.scale,21*t.scale],alpha:V?.3:.38,color:V?"214,226,238":"255,255,255",width:.6,squash:t.squash,fadeIn:.06,clipPath:this.puddle.path2d(),clipOut:this.silhouette})}syncEffects(e){let t=p5.FALL,C=this.dark;e.set("fall",{kind:"streak",x:t.enter[0],y:t.enter[1],rate:0,angle:t.angle,speed:[t.speed,t.speed],life:[t.seconds+1/60,t.seconds+1/60],size:[1.1,1.1],alpha:C?.5:.75,color:C?"220,232,245":"255,255,255",fadeIn:0,trail:1/60,clip:[0,-20,E5[0],t.land[1]+20]}),this.puddle.wet?this.syncRipples(e):e.set("ripple",null)}};p5.styles=[o1,s1,z`
      ${v1(AH)}
    `,z`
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
    `],p5.FALL=(()=>{let e=y2(z2[0],z2[1],B8),t=0,C=E8;for(let s=0;s<30;s++){let M=(t+C)/2;y2(z2[0],z2[1],M)[1]>-4?t=M:C=M}let V=y2(z2[0],z2[1],t),o=Math.sqrt(2*9810*(E8-t/2)),L=t/o,n=Math.hypot(e[0]-V[0],e[1]-V[1]);return{land:e,enter:V,speed:n/L,seconds:L,angle:Math.atan2(e[1]-V[1],e[0]-V[0])}})();var i9=p5;function fH(H){return H>=.6?"strong":H>=.35?"good":H>=.18?"fair":"weak"}var N8=Math.PI/180,vH=(H,r)=>[H[0]-r[0],H[1]-r[1],H[2]-r[2]],o9=(H,r)=>H[0]*r[0]+H[1]*r[1]+H[2]*r[2],lL=(H,r)=>[H[1]*r[2]-H[2]*r[1],H[2]*r[0]-H[0]*r[2],H[0]*r[1]-H[1]*r[0]];function Q1(H){let r=H.azimuth*N8,e=H.elevation*N8,t=[Math.sin(r)*Math.cos(e),Math.sin(e),Math.cos(r)*Math.cos(e)],C=[Math.cos(r),0,-Math.sin(r)],V=lL(t,C);if(H.roll){let a=H.roll*N8,L=Math.cos(a),n=Math.sin(a),s=[C[0]*L+V[0]*n,C[1]*L+V[1]*n,C[2]*L+V[2]*n];V=[V[0]*L-C[0]*n,V[1]*L-C[1]*n,V[2]*L-C[2]*n],C=s}let i=!Number.isFinite(H.distance),o=i?1200:H.distance;return{eye:[H.target[0]+t[0]*o,H.target[1]+t[1]*o,H.target[2]+t[2]*o],right:C,up:V,back:t,focal:i?0:H.scale*H.distance,scale:H.scale,cx:H.at[0],cy:H.at[1]}}function Z0(H,r){let e=vH(r,H.eye),t=o9(e,H.right),C=o9(e,H.up),V=-o9(e,H.back);return H.focal>0?[H.cx+H.focal*t/V,H.cy-H.focal*C/V,V]:[H.cx+H.scale*t,H.cy-H.scale*C,V]}function W8(H,r){if(H.focal<=0)return H.scale;let e=-o9(vH(r,H.eye),H.back);return H.focal/e}var d=H=>{let r=H.toFixed(4).replace(/0+$/,"");return r.endsWith(".")?`${r}0`:r},P1=H=>`vec3(${d(H[0])}, ${d(H[1])}, ${d(H[2])})`,m5=(H,r)=>[H[0]-r[0],H[1]-r[1],H[2]-r[2]],P7=H=>Math.hypot(H[0],H[1],H[2]);function dL(H,r=-1/0){let e=H.length,t=(i,o,a,L,n)=>{let s=(n-a)/(L-a);return[i[0]+(o[0]-i[0])*s,i[1]+(o[1]-i[1])*s,i[2]+(o[2]-i[2])*s]},C=i=>i<0?m5(H[0],m5(H[1],H[0])):i>=e?m5(H[e-1],m5(H[e-2],H[e-1])):H[i],V=[];for(let i=0;i<e-1;i++){let[o,a,L,n]=[C(i-1),C(i),C(i+1),C(i+2)],s=0,M=s+Math.sqrt(P7(m5(a,o))),l=M+Math.sqrt(P7(m5(L,a))),p=l+Math.sqrt(P7(m5(n,L))),m=Math.max(8,Math.ceil(P7(m5(L,a))/.4));for(let u=0;u<m;u++){let f=M+(l-M)*u/m,h=t(o,a,s,M,f),v=t(a,L,M,l,f),A=t(L,n,l,p,f),c=t(t(h,v,s,l,f),t(v,A,M,p,f),M,l,f);V.push([c[0],Math.max(c[1],r),c[2]])}}return V.push(H[e-1]),V}function _0(H,r=-1/0,e=3){let t=dL(H,r),C=(a,L)=>{let n=m5(L,a),s=P7(n)||1;return[n[0]/s,n[1]/s,n[2]/s]},V=Math.cos(e*Math.PI/180),i=[t[0]],o=C(t[0],t[1]);for(let a=1;a<t.length-1;a++){let L=C(t[a],t[a+1]);L[0]*o[0]+L[1]*o[1]+L[2]*o[2]<V&&(i.push(t[a]),o=L)}return i.push(t[t.length-1]),i}function p3(H,r,e){let t=i=>{let o=[1/0,1/0,1/0],a=[-1/0,-1/0,-1/0];for(let L of i)for(let n=0;n<3;n++)o[n]=Math.min(o[n],L[n]),a[n]=Math.max(a[n],L[n]);return{c:o.map((L,n)=>(L+a[n])/2),h:o.map((L,n)=>(a[n]-L)/2)}},C=t(r),V=[];for(let i=0;i<r.length-1;i+=8){let o=r.slice(i,Math.min(r.length,i+9)),a=t(o),L=o.slice(1).map((n,s)=>`    d = min(d, sdSeg(p, ${P1(o[s])}, ${P1(n)}));`).join(`
`);V.push(`  if (sdBox(p - ${P1(a.c)}, ${P1(a.h)}) < d) {
${L}
  }`)}return`float ${H}Box(vec3 p) { return sdBox(p - ${P1(C.c)}, ${P1(C.h.map(i=>i+e+1))}); }
float ${H}(vec3 p) {
  float d = 1e5;
${V.join(`
`)}
  return d - ${d(e)};
}`}var a9=11.11,H1=-80,L9=-62,xH={barrelR:17.5,barrelX:[-20,14],cupR:14,cupEnd:40,ringX:[14,21],ringApothem:16.6,taperX:[-24,-20],bossR:9.5,bossTop:23,nutApothem:9.2,nutTop:27,drain:{x:-10,y:-5,r:6,z:23}},gH={flat:{u0:-8,u1:27,w:7.2,y0:27.3,y1:29.7},riser:{a:[26.5,28.6],b:[39,43.6],w:6.2,t:1.25},grip:{u0:38,u1:101,w:9,y:44,t:2.8}},G8=7,S2={x:43,z:-4,r:8},m3={zc:.5,a:70.3,b:29.5,n:3,crown:105.5,domeX:3,domeZ:1.2,bottom:66,seam:81};function n9(H,r){let e=H/60,t=(r-m3.zc)/29;return m3.crown-m3.domeX*e*e-m3.domeZ*t*t}var F1=[-36.4,-a9-.9,0],Q={x:4,z:18,w:26,h:31,d:8,heading:188},bH=16,U8=(()=>{let H=Q.heading*Math.PI/180,r=[Math.cos(H),Math.sin(H)];return{along:r,across:[-r[1],r[0]],mid:bH}})();function F7(H,r,e){let{along:t,across:C}=U8,V=r-bH;return[Q.x+C[0]*H+t[0]*V,H1+Q.d/2+e,Q.z+C[1]*H+t[1]*V]}var B7=[-8,12],y1=[400,360],w0=Q1({target:[0,12,0],azimuth:32,elevation:24,distance:700,scale:1.28,at:[252,210]}),Yd={lr:{w:1067,h:1067,cam:Q1({target:[0,0,0],azimuth:.8,elevation:1.7,distance:1500,scale:3.38,at:[541.5,425.9],roll:-.4})},video:{w:1280,h:720,cam:Q1({target:[0,0,0],azimuth:0,elevation:12,distance:900,scale:3.71,at:[655,518]})},semi:{w:1e3,h:1e3,cam:Q1({target:[0,40,0],azimuth:31.7,elevation:24.2,distance:1500,scale:5.73,at:[517.5,473.9],roll:-3.4})},bottom:{w:667,h:667,cam:Q1({target:[0,0,0],azimuth:180,elevation:-90,distance:1/0,scale:4.26,at:[334,300]})},top:{w:1e3,h:640,cam:Q1({target:[0,0,0],azimuth:0,elevation:90,distance:1/0,scale:6,at:[500,330]})}};var Z2=H=>Z0(w0,H),s9=W8(w0,F1),yH=Z2(F1),SH=Z2([F1[0],H1+.4,F1[2]]),Y1={x:yH[0],y:yH[1],floor:SH[1],landX:SH[0]},K8=(()=>{let H=Z2([F1[0]-5,H1,F1[2]]),r=Z2([F1[0]+5,H1,F1[2]]),e=Z2([F1[0],H1,F1[2]-5]),t=Z2([F1[0],H1,F1[2]+5]);return Math.hypot(t[0]-e[0],t[1]-e[1])/Math.hypot(r[0]-H[0],r[1]-H[1])})();function M9(H,r,e=.3){let t=Z2([H,H1+e,r]);return[t[0],t[1]]}var c5={cx:B7[0],cy:B7[1],rx:58,squash:1,seed:3,spread:12,dry:10,recede:4,from:[F1[0],F1[2]],project:(H,r)=>M9(H,r)},_H=(()=>{let H=[[13,0],[15.5,18],[15.5,26],[3,Q.h+4]],r=[];for(let[i,o]of H)for(let a of[-1,1])for(let L of[-Q.d/2,Q.d/2]){let n=Z2(F7(a*i,o,L));r.push([n[0],n[1]])}r.sort((i,o)=>i[0]-o[0]||i[1]-o[1]);let e=(i,o,a)=>(o[0]-i[0])*(a[1]-i[1])-(o[1]-i[1])*(a[0]-i[0]),t=i=>{let o=[];for(let a of i){for(;o.length>=2&&e(o[o.length-2],o[o.length-1],a)<=0;)o.pop();o.push(a)}return o.slice(0,-1)},C=[...t(r),...t([...r].reverse())],V=0;return C.forEach((i,o)=>{let a=C[(o+1)%C.length];V+=i[0]*a[1]-a[0]*i[1]}),V>0&&C.reverse(),`M${C.map(([i,o])=>`${i.toFixed(2)} ${o.toFixed(2)}`).join(" L")}Z`})(),c3=(()=>{let H=[S2.x,n9(S2.x,S2.z)+.2,S2.z],r=Z2(H),e=6.2,t=Z2([H[0]+e,n9(H[0]+e,H[2])+.2,H[2]]),C=Z2([H[0],n9(H[0],H[2]+e)+.2,H[2]+e]);return{cx:r[0],cy:r[1],a:[t[0]-r[0],t[1]-r[1]],b:[C[0]-r[0],C[1]-r[1]]}})(),A3=H=>H.toFixed(3),q8=H=>`matrix(${A3(c3.a[0]*H)} ${A3(c3.a[1]*H)} ${A3(c3.b[0]*H)} ${A3(c3.b[1]*H)} ${A3(c3.cx)} ${A3(c3.cy)})`,pL={idle:["#eafff0","#3ddc7a"],opening:["#eafff0","#3ddc7a"],closing:["#fff8de","#ffc23d"],alarm:["#ffe9e6","#ff3b30"]},ZH=M9(B7[0]-8,B7[1]-30);function wH(H,r,e){let t=a=>`${r}-${a}`,C=a=>`url(#${t(a)})`,V=H.led==="off"||H.ledLevel<=0?void 0:pL[H.led],i=Math.max(.25,H.ledLevel),o=`0 0 ${y1[0]} ${y1[1]}`;return x`<canvas class="vz-back"></canvas>
    <svg class="vz-mid ${H.dark?"vz-dark":""}" viewBox=${o} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs>${t9(r,H.dark)}</defs>
      ${C9(r,"vz-pd",{x:ZH[0],y:ZH[1],rx:26,ry:26*K8})}
    </svg>
    <canvas class="vz-obj"></canvas>
    <svg class="vz-top" viewBox=${o} preserveAspectRatio="xMidYMid meet" role="img"
      aria-label="Zooz Titan valve actuator clamped over a ball valve on a copper water line">
      <defs>
        ${V?g`<radialGradient id=${t("led")} cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stop-color=${V[0]} stop-opacity="1" />
              <stop offset="0.35" stop-color=${V[1]} stop-opacity="0.9" />
              <stop offset="1" stop-color=${V[1]} stop-opacity="0" />
            </radialGradient>
            <radialGradient id=${t("halo")} cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stop-color=${V[1]} stop-opacity=${H.dark?.55:.4} />
              <stop offset="0.5" stop-color=${V[1]} stop-opacity=${H.dark?.16:.1} />
              <stop offset="1" stop-color=${V[1]} stop-opacity="0" />
            </radialGradient>
            <radialGradient id=${t("core")} cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stop-color=${V[1]} stop-opacity="0.95" />
              <stop offset="0.55" stop-color=${V[1]} stop-opacity="0.75" />
              <stop offset="1" stop-color=${V[1]} stop-opacity="0" />
            </radialGradient>`:g``}
        <radialGradient id=${t("bead")} cx="0.36" cy="0.3" r="0.78">
          <stop offset="0" stop-color="#ffffff" stop-opacity="0.95" />
          <stop offset="0.16" stop-color="#ffffff" stop-opacity="0.7" />
          <stop offset="0.32" stop-color="#dce8f3" stop-opacity="0.22" />
          <stop offset="0.78" stop-color="#9db2c6" stop-opacity="0.24" />
          <stop offset="1" stop-color="#3e5468" stop-opacity="0.7" />
        </radialGradient>
      </defs>
      ${V?g`<g class="vz-led ${H.led}" style=${`--vz-led:${(.35+.65*i).toFixed(3)}`}>
            <circle r="1" transform=${q8(2.6)} fill=${C("halo")} />
            <circle r="1" transform=${q8(.95)} fill=${C("core")} />
            <circle class="vz-led-hot" r="1" transform=${q8(.7)} fill=${C("led")} />
          </g>`:g``}
      <ellipse class="vz-bead" cx=${Y1.x} cy=${Y1.y} rx="0" ry="0" fill=${C("bead")} />
      ${e?g``:g`<text x=${y1[0]/2} y=${y1[1]/2} text-anchor="middle" font-size="12" fill="currentColor" opacity="0.6">3D view needs WebGL</text>`}
    </svg>`}var kH=`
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
`;var I5=2.3,mL=_0([[-47,58,-23],[-49,53,-29.5],[-58,44,-32],[-71,26,-32],[-78,-6,-30],[-81,-44,-26],[-82.5,H1+14,-20.5],[-84.5,H1+6.5,-14.5],[-87.5,H1+3.4,-10],[-92,H1+I5+.25,-6],[-98,H1+I5+.02,-2.5],[-120,H1+I5,2],[-200,H1+I5,8],[-340,H1+I5,11],[-560,H1+I5,12]],H1+I5),z5=1.1,cL=_0([...[[3.2,4],[6,3.95],[10,3.6],[14,2.95],[18,2.2],[22,1.6],[26,1.25],[30,1.1]].map(([H,r])=>F7(0,Q.h+H,r-Q.d/2)),[Q.x-61,H1+z5,Q.z-4.5],[Q.x-84,H1+z5,Q.z-2],[Q.x-118,H1+z5,Q.z+3],[Q.x-184,H1+z5,Q.z+9],[Q.x-334,H1+z5,Q.z+15],[-640,H1+z5,Q.z+16]],H1+z5),$H=(()=>{let H=[1/0,1/0,1/0],r=[-1/0,-1/0,-1/0];for(let e of[-Q.w/2-3,Q.w/2+3])for(let t of[-1,Q.h+4.5])for(let C of[-Q.d/2-.5,Q.d/2+1]){let V=F7(e,t,C);for(let i=0;i<3;i++)H[i]=Math.min(H[i],V[i]),r[i]=Math.max(r[i],V[i])}return{c:H.map((e,t)=>(e+r[t])/2),h:H.map((e,t)=>(r[t]-e)/2)}})(),{along:OH,across:TH,mid:AL}=U8,D7=.22,A5=m3,N=xH,p1=gH,k0=(()=>{let[H,r]=p1.riser.a,[e,t]=p1.riser.b,C=Math.hypot(e-H,t-r);return{cu:(H+e)/2,cy:(r+t)/2,ca:(e-H)/C,sa:(t-r)/C,hl:C/2}})(),uL=`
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
  float barrel = sdCyl(r, p.x - ${d((N.barrelX[0]+N.barrelX[1])/2)}, ${d(N.barrelR)}, ${d((N.barrelX[1]-N.barrelX[0])/2)}, 3.0);
  float taper = max(r - mix(${d(N.barrelR-1.5)}, ${d(N.cupR)}, clamp((${d(N.barrelX[0])} - p.x) / ${d(N.taperX[1]-N.taperX[0])}, 0.0, 1.0)), abs(p.x - ${d((N.taperX[0]+N.taperX[1])/2)}) - ${d((N.taperX[1]-N.taperX[0])/2+.6)});
  float ring = max(sdHex(p.yz, ${d(N.ringApothem)}) - 0.6, abs(p.x - ${d((N.ringX[0]+N.ringX[1])/2)}) - ${d((N.ringX[1]-N.ringX[0])/2)});
  // sweat cups, with a small bead at each mouth
  float cupL = sdCyl(r, p.x - ${d((N.taperX[0]-N.cupEnd)/2)}, ${d(N.cupR)}, ${d((N.cupEnd+N.taperX[0])/2)}, 1.0);
  float cupR = sdCyl(r, p.x - ${d((N.ringX[1]+N.cupEnd)/2)}, ${d(N.cupR)}, ${d((N.cupEnd-N.ringX[1])/2)}, 1.0);
  float body = smin(barrel, min(taper, cupL), 2.0);
  body = min(body, min(ring, cupR));
  // stem neck and hex packing nut
  float boss = sdCyl(length(p.xz), p.y - ${d(N.bossTop-6)}, ${d(N.bossR)}, 6.0, 1.4);
  body = smin(body, boss, 3.0);
  float nut = max(sdHex(p.xz, ${d(N.nutApothem)}) - 0.4, abs(p.y - ${d((N.bossTop+N.nutTop)/2)}) - ${d((N.nutTop-N.bossTop)/2)});
  body = min(body, nut);
  // drain cap on the front, low on the barrel
  vec2 dc = p.xy - vec2(${d(N.drain.x)}, ${d(N.drain.y)});
  float cap = sdCyl(length(dc), p.z - ${d(N.drain.z-5)}, ${d(N.drain.r)}, 5.0, 0.9);
  body = smin(body, cap, 1.4);
  vec2 res = vec2(body, M_BRASS);
  // solder fillets where the pipe enters the cups
  float solder = length(vec2(r - ${d(a9+.3)}, ax - ${d(N.cupEnd+.15)})) - 1.0;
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
  float sleeveBot = uBare > 0.5 ? 36.0 : ${d(36+G8)};
  float sleeve = sdCyl(pr, q.y - 0.5 * (sleeveBot + 57.1), 12.6, 0.5 * (57.1 - sleeveBot), 0.9);
  // fork (grey Delrin, as on the LR): a U round the foot of the sleeve, rounded behind and open in
  // front, its two prongs reaching forward either side of the handle with a short tooth at each tip
  // (the underside, straight-on and parts shots). Installed, it rides on the handle FORK_LIFT higher
  // than it hangs in the product shots, which are rendered with uBare.
  vec3 qf0 = q - vec3(0.0, uBare > 0.5 ? 0.0 : ${d(G8)}, 0.0);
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
  float flatEnd = sdRBox(q - vec3(0.0, ${d((p1.flat.y0+p1.flat.y1)/2)}, ${d((p1.flat.u0+p1.flat.u1)/2)}), vec3(${d(p1.flat.w)}, ${d((p1.flat.y1-p1.flat.y0)/2)}, ${d((p1.flat.u1-p1.flat.u0)/2)}), 0.8);
  vec2 rl = vec2(q.z - ${d(k0.cu)}, q.y - ${d(k0.cy)});
  rl = vec2(${d(k0.ca)} * rl.x + ${d(k0.sa)} * rl.y, -${d(k0.sa)} * rl.x + ${d(k0.ca)} * rl.y);
  float ris = sdRBox(vec3(q.x, rl.y, rl.x), vec3(${d(p1.riser.w)}, ${d(p1.riser.t)}, ${d(k0.hl+1.2)}), 0.6);
  float metal = min(flatEnd, ris);
  float stem = sdCyl(pr, q.y - ${d((N.nutTop+p1.flat.y0)/2)}, 3.6, ${d((p1.flat.y0-N.nutTop)/2+.4)}, 0.3);
  float lnut = max(sdHex(q.xz, 5.0) - 0.3, abs(q.y - ${d(p1.flat.y1+1.75)}) - 1.75);
  metal = min(metal, min(stem, lnut));
  if (uBare > 0.5) return res;
  res = opU(res, vec2(metal, M_STEEL));
  float gl2 = sdRect(vec2(q.x, q.z - ${d((p1.grip.u0+p1.grip.u1)/2)}), vec2(${d(p1.grip.w)}, ${d((p1.grip.u1-p1.grip.u0)/2)}), 5.0);
  vec2 gw = vec2(gl2 + 2.4, abs(q.y - ${d(p1.grip.y)}) - ${d(p1.grip.t)} + 2.4);
  float grip = min(max(gw.x, gw.y), 0.0) + length(max(gw, 0.0)) - 2.4;
  res = opU(res, vec2(grip, M_GRIP));
  return res;
}

// ---- housing, legs and collar --------------------------------------------------------------------
/** Plan of the housing: a superellipse, squarer behind (where the legs come down) than in front. */
float sdPlan(vec2 q) {
  vec2 ab = vec2(${d(A5.a)}, ${d(A5.b)});
  float n = q.y < 0.0 ? 3.4 : ${d(A5.n)};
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
  vec2 q = vec2(p.x, p.z - ${d(A5.zc)});
  float dp = sdPlan(q);
  float top = ${d(A5.crown)} - ${d(A5.domeX)} * (q.x / 60.0) * (q.x / 60.0) - ${d(A5.domeZ)} * (q.y / 29.0) * (q.y / 29.0);
  // the underside is about 3 mm higher at the right end of the arch than the left (LR shot)
  float bot = ${d(A5.bottom)} + 0.6 + 1.5 * clamp(p.x / 30.0, -1.0, 1.0);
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
${p3("powerCable",mL,I5)}
${p3("probeLead",cL,z5)}
/**
 * The leak probe, lying flat. In its own frame x runs across its face, y along it from the feet to the
 * peak and z out of its face, which looks up.
 */
vec2 mapProbe(vec3 p) {
  vec3 q0 = p - vec3(${d(Q.x)}, ${d(H1+Q.d/2)}, ${d(Q.z)});
  vec3 q = vec3(dot(q0.xz, vec2(${d(TH[0])}, ${d(TH[1])})), dot(q0.xz, vec2(${d(OH[0])}, ${d(OH[1])})) + ${d(AL)}, q0.y);
  float ux = abs(q.x);
  float wz = abs(q.z);
  // outline of the tab: square sides, a low roof up to the peak, two feet with a notch between them
  float outline = max(max(ux - ${d(Q.w/2)}, (q.y + 0.54 * ux - ${d(Q.h)}) * 0.88), -q.y);
  outline = max(outline, -max(ux - 7.5, (q.y + 0.47 * ux - 6.0) * 0.905));
  // its faces: flat below a shallow V across them, bevelled back above it toward the peak
  float faces = max(wz - ${d(Q.d/2)}, (wz + ${d(D7)} * q.y - ${d(D7*.35)} * ux - ${d(Q.d/2+D7*17.7)}) * ${d(1/Math.hypot(1,D7,D7*.35))});
  float d = rinter(outline, faces, 0.8);
  // a mounting ear at each shoulder: a short tube through the tab
  vec2 ec = vec2(ux - 11.0, q.y - 22.0);
  d = smin(d, sdCyl(length(ec), q.z, 4.0, ${d(Q.d/2)}, 0.7), 1.2);
  d = max(d, 1.8 - length(ec));
  // strain relief at the peak, with a ring round its top
  float rr = length(q.xz);
  d = smin(d, sdCyl(rr, q.y - ${d(Q.h+.8)}, 2.3, 2.6, 0.5), 1.0);
  d = min(d, sdCyl(rr, q.y - ${d(Q.h+2.6)}, 2.8, 0.45, 0.3));
  vec2 res = vec2(d, M_PROBE);
  // the two pins: metal strips showing in a window on the face, and their ends in the notch between the feet
  float strips = sdRBox(vec3(ux - 1.8, q.y - 10.5, q.z - ${d(Q.d/2-.1)}), vec3(0.75, 3.6, 0.4), 0.2);
  float pins = sdRBox(vec3(ux - 1.8, q.y - 3.3, q.z), vec3(0.7, 2.6, 0.45), 0.2);
  return opU(res, vec2(min(strips, pins), M_CONTACT));
}

vec2 mapObj(vec3 p) {
  vec2 res = vec2(max(length(p.yz) - ${d(a9)}, abs(p.x) - 900.0), M_COPPER);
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
  if (sdBox(p - ${P1($H.c)}, ${P1($H.h)}) < res.x) res = opU(res, mapProbe(p));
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
      float sg = 1.0 - smoothstep(0.18, 0.55, abs(p.y - ${d(A5.seam)}));
      mt.alb *= 1.0 - 0.55 * sg * step(abs(n.y), 0.85);
      aoK *= 1.0 - 0.35 * sg;
      if (n.y > 0.8) {
        vec2 lp = vec2(p.x + 41.0, -(p.z + 5.0));
        float lg = sdLogo(lp);
        float cov = 1.0 - smoothstep(-0.25, 0.25, lg);
        mt.alb = mix(mt.alb, vec3(0.42, 0.43, 0.45), cov * 0.85);
        vec2 bp = p.xz - vec2(${d(S2.x)}, ${d(S2.z)});
        float br = length(bp);
        float ring = 1.0 - smoothstep(0.12, 0.45, abs(br - ${d(S2.r)}));
        mt.alb *= 1.0 - 0.16 * ring;
        float inside = 1.0 - smoothstep(${d(S2.r-.4)}, ${d(S2.r)}, br);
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
    float machined = step(${d(N.ringX[1])}, abs(p.x)) + step(${d(N.bossTop)}, p.y);
    mt.rough = mix(mt.rough, 0.24, clamp(machined, 0.0, 1.0));
    n = normalize(n + 0.06 * (vec3(vnoise3(p * 4.0), vnoise3(p * 4.0 + 7.0), vnoise3(p * 4.0 + 13.0)) - 0.5));
    frostable = 1.0;
    wetK = 1.0;
  } else if (m == M_COPPER) {
    mt.metal = 1.0;
    float ox = fbm2(vec2(p.x * 0.018, atan(p.y, p.z) * 0.9));
    float streak = vnoise(vec2(p.x * 0.004, atan(p.y, p.z) * 9.0));
    float nearJoint = 1.0 - smoothstep(${d(N.cupEnd+1)}, ${d(N.cupEnd+9)}, abs(p.x));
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
    float dj = length(vec2(p.x - ${d(F1[0])}, max(p.y - ${d(F1[1]+3)}, 0.0)));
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
  float tF = rd.y < 0.0 ? (${d(H1)} - ro.y) / rd.y : 1e9;
  float tW = rd.z < 0.0 ? (${d(L9)} - ro.z) / rd.z : 1e9;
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
  float corner = isFloor > 0.5 ? p.z - ${d(L9)} : p.y - ${d(H1)};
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
        float tw2 = r.z < 0.0 ? (${d(L9)} - p.z) / r.z : 1e9;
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
`,hL=`
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`,fL=["uOrigin","uStep","uH","uEye","uRight","uUp","uBack","uFocal","uScale","uCenter","uAngle","uFrost","uWet","uDark","uLayer","uWater","uTint","uBare"],N2,RH=!1,j8=new Set;function BH(H){return j8.add(H),()=>j8.delete(H)}function PH(H,r,e){let t=H.createShader(r);if(H.shaderSource(t,e),H.compileShader(t),!H.getShaderParameter(t,H.COMPILE_STATUS)&&!H.isContextLost()){let C=H.getShaderInfoLog(t);throw new Error(`zooz shader: ${C}`)}return t}function FH(H){let r=H.getContext("webgl",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,preserveDrawingBuffer:!1,powerPreference:"default"});if(!r)return;let e=r.createProgram();if(r.attachShader(e,PH(r,r.VERTEX_SHADER,hL)),r.attachShader(e,PH(r,r.FRAGMENT_SHADER,uL)),r.bindAttribLocation(e,0,"aPos"),r.linkProgram(e),!r.getProgramParameter(e,r.LINK_STATUS)&&!r.isContextLost())throw new Error(`zooz shader link: ${r.getProgramInfoLog(e)}`);r.useProgram(e);let t=r.createBuffer();r.bindBuffer(r.ARRAY_BUFFER,t),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),r.STATIC_DRAW),r.enableVertexAttribArray(0),r.vertexAttribPointer(0,2,r.FLOAT,!1,0,0);let C={};for(let V of fL)C[V]=r.getUniformLocation(e,V);return{gl:r,canvas:H,prog:e,u:C}}function DH(){if(N2||RH)return N2;if(typeof document>"u")return;let H=document.createElement("canvas");H.width=64,H.height=64;try{N2=FH(H)}catch(r){console.warn(r),N2=void 0}if(!N2){RH=!0;return}return H.addEventListener("webglcontextlost",r=>{r.preventDefault(),N2=void 0}),H.addEventListener("webglcontextrestored",()=>{try{N2=FH(H)}catch{N2=void 0}if(N2)for(let r of j8)r()}),N2}function l9(){return!!DH()}function d9(H,r,e,t,C,V,i,o=[1,.55,.45],a=!0){let L=DH();if(!L)return!1;let{gl:n,canvas:s,u:M}=L;if(n.isContextLost())return!1;let l=Math.max(1,Math.round(t.w*C)),p=Math.max(1,Math.round(t.h*C));return(s.width<l||s.height<p)&&(s.width=Math.max(s.width,l),s.height=Math.max(s.height,p)),n.viewport(0,0,l,p),n.disable(n.SCISSOR_TEST),n.uniform2f(M.uOrigin,t.x,t.y),n.uniform2f(M.uStep,t.w/l,t.h/p),n.uniform1f(M.uH,p),n.uniform3fv(M.uEye,H.eye),n.uniform3fv(M.uRight,H.right),n.uniform3fv(M.uUp,H.up),n.uniform3fv(M.uBack,H.back),n.uniform1f(M.uFocal,H.focal),n.uniform1f(M.uScale,H.scale),n.uniform2f(M.uCenter,H.cx,H.cy),n.uniform1f(M.uAngle,r.angle*Math.PI/180),n.uniform1f(M.uFrost,r.frost),n.uniform1f(M.uWet,r.wet),n.uniform1f(M.uDark,r.dark?1:0),n.uniform1f(M.uLayer,e==="backdrop"||e==="water"?0:e==="objects"?1:2),n.uniform1f(M.uWater,e==="water"?1:0),n.uniform3fv(M.uTint,o),n.uniform1f(M.uBare,r.bare?1:0),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.drawArrays(n.TRIANGLES,0,3),V.save(),V.imageSmoothingEnabled=!0,V.imageSmoothingQuality="high",a&&V.clearRect(i.x,i.y,i.w,i.h),V.drawImage(s,0,s.height-p,l,p,i.x,i.y,i.w,i.h),V.restore(),!0}var EH=(()=>{let H=[],r=[],e=c5.rx*1.4;for(let[o,a]of[[c5.cx,c5.cy],c5.from??[c5.cx,c5.cy]])for(let L=0;L<24;L++){let n=L/24*Math.PI*2,s=M9(o+Math.cos(n)*e,a+Math.sin(n)*e);H.push(s[0]),r.push(s[1])}let t=Math.max(0,Math.floor(Math.min(...H))-2),C=Math.max(0,Math.floor(Math.min(...r))-2),V=Math.min(y1[0],Math.ceil(Math.max(...H))+2),i=Math.min(y1[1],Math.ceil(Math.max(...r))+2);return{x:t,y:C,w:V-t,h:i-C}})(),p9=H=>H.getContext("2d"),m9=class{constructor(r){this.root=r;this.dry=document.createElement("canvas");this.wet=document.createElement("canvas");this.keys={back:"",wet:"",obj:""};this.slow=!1}reset(){this.keys={back:"",wet:"",obj:""}}canvases(){let r=this.root.querySelector("canvas.vz-back"),e=this.root.querySelector("canvas.vz-obj");return r&&e?[r,e]:void 0}density(r){let e=r.clientWidth;if(!e)return 0;let t=typeof window<"u"?Math.min(2.5,window.devicePixelRatio||1):1;return Math.max(.5,Math.min(3,e*t/y1[0]))}paint(r,e,t){if(!l9())return!1;let C=this.canvases();if(!C)return!0;let[V,i]=C,o=this.density(i);if(!o)return!0;let a=Math.round(y1[0]*o),L=Math.round(y1[1]*o);(i.width!==a||i.height!==L)&&(i.width=V.width=a,i.height=V.height=L,this.reset());let n=t==="final",s=Math.round(r.angle*10)/10,M=!1,l=`${a}|${r.dark}|${s}|${t}`;if(l!==this.keys.back){let m=o*(n?.65:.4);this.dry.width=Math.max(1,Math.round(y1[0]*m)),this.dry.height=Math.max(1,Math.round(y1[1]*m));let u=p9(this.dry);if(!u)return!0;d9(w0,r,"backdrop",{x:0,y:0,w:y1[0],h:y1[1]},m,u,{x:0,y:0,w:this.dry.width,h:this.dry.height}),this.keys.back=l,this.keys.wet="",M=!0}if(e.wet&&this.keys.wet!==l){let m=EH,u=o*(n?.75:.45);this.wet.width=Math.max(1,Math.round(m.w*u)),this.wet.height=Math.max(1,Math.round(m.h*u));let f=p9(this.wet);f&&d9(w0,r,"water",m,u,f,{x:0,y:0,w:this.wet.width,h:this.wet.height}),this.keys.wet=l,M=!0}M&&this.composite(e);let p=`${a}|${r.dark}|${s}|${r.frost.toFixed(2)}|${r.wet.toFixed(2)}|${t}`;if(p!==this.keys.obj){let m=p9(i);if(!m)return!0;let u=n&&!this.slow?Math.min(2,Math.sqrt(24e5/(a*L))):Math.min(1,1.6/o),f=performance.now();d9(w0,r,"objects",{x:0,y:0,w:y1[0],h:y1[1]},o*u,m,{x:0,y:0,w:a,h:L}),n&&performance.now()-f>400&&(this.slow=!0),this.keys.obj=p}return!0}composite(r){let e=this.canvases();if(!e||!this.keys.back)return;let[t]=e,C=p9(t);if(!C||(C.setTransform(1,0,0,1,0,0),C.imageSmoothingEnabled=!0,C.imageSmoothingQuality="high",C.clearRect(0,0,t.width,t.height),C.drawImage(this.dry,0,0,t.width,t.height),!r.wet||!this.keys.wet||typeof Path2D>"u"))return;let V=t.width/y1[0],i=EH;C.save(),C.setTransform(V,0,0,V,0,0),C.clip(new Path2D(r.outline())),C.setTransform(1,0,0,1,0,0),C.drawImage(this.wet,0,0,this.wet.width,this.wet.height,i.x*V,i.y*V,i.w*V,i.h*V),C.restore()}};var c9=6;function IH(H={}){let r="demo_zooz_zac36",e="main_water_valve",t={sw:`switch.${e}`,open:`binary_sensor.${e}_on_open`,leak:`binary_sensor.${e}_water_leak_detected`,temp:`sensor.${e}_air_temperature`,over:`binary_sensor.${e}_overheat_detected`,under:`binary_sensor.${e}_underheat_detected`,jam:`binary_sensor.${e}_valve_jammed`,mains:`binary_sensor.${e}_ac_mains_re_connected`,mainsLost:`binary_sensor.${e}_ac_mains_disconnected`,batLow:`binary_sensor.${e}_back_up_battery_is_low`,batGone:`binary_sensor.${e}_back_up_battery_disconnected`,bat:`sensor.${e}_battery_level`,invert:`select.${e}_invert_water_valve_report`,autoClose:`select.${e}_allow_valve_control_water_leak_detected`,led:`number.${e}_led_brightness_level`},C=!!H.battery,V=c=>`Main Water Valve ${c}`,i={entity_category:"diagnostic"},o={entity_category:"config"},a=["Disable","Enable"],L=[{entity_id:t.sw,state:"on",attributes:{friendly_name:"Main Water Valve"}},{entity_id:t.open,state:"on",attributes:{friendly_name:V("On / Open")}},{entity_id:t.leak,state:"off",attributes:{friendly_name:V("Water leak detected"),device_class:"moisture"}},{entity_id:t.temp,state:"61.4",attributes:{friendly_name:V("Air temperature"),device_class:"temperature",state_class:"measurement",unit_of_measurement:"\xB0F"}},{entity_id:t.over,state:"off",attributes:{friendly_name:V("Overheat detected"),device_class:"heat"},reg:i},{entity_id:t.under,state:"off",attributes:{friendly_name:V("Underheat detected"),device_class:"heat"},reg:i},{entity_id:t.jam,state:"off",attributes:{friendly_name:V("Valve jammed"),device_class:"problem"},reg:i},{entity_id:t.mains,state:"on",attributes:{friendly_name:V("AC mains re-connected"),device_class:"plug"},reg:i},{entity_id:t.mainsLost,state:"off",attributes:{friendly_name:V("AC mains disconnected")},reg:i},{entity_id:`binary_sensor.${e}_power_has_been_applied`,state:"off",attributes:{friendly_name:V("Power has been applied")},reg:i},{entity_id:t.batLow,state:"off",attributes:{friendly_name:V("Back-up battery is low")},reg:i},{entity_id:t.batGone,state:C?"off":"on",attributes:{friendly_name:V("Back-up battery disconnected")},reg:i},{entity_id:t.bat,state:C?"100":"0",attributes:{friendly_name:V("Battery level"),device_class:"battery",state_class:"measurement",unit_of_measurement:"%"},reg:i},{entity_id:`binary_sensor.${e}_low_battery_level`,state:"off",attributes:{friendly_name:V("Low battery level"),device_class:"battery"},reg:i},{entity_id:`button.${e}_identify`,state:"unknown",attributes:{friendly_name:V("Identify")},reg:o},{entity_id:`button.${e}_ping`,state:"unknown",attributes:{friendly_name:V("Ping")},reg:{...o,translation_key:"ping"}},{entity_id:`sensor.${e}_node_status`,state:"alive",attributes:{friendly_name:V("Node status"),device_class:"enum",options:["alive","dead","unknown","asleep","awake"]},reg:{...i,translation_key:"node_status"}},{entity_id:`update.${e}_firmware`,state:"off",attributes:{friendly_name:V("Firmware"),installed_version:"2.10.0",latest_version:"2.10.0"},reg:o},{entity_id:t.invert,state:"Disable",attributes:{friendly_name:V("Invert Water Valve Report"),options:a},reg:o},{entity_id:t.autoClose,state:"Enable",attributes:{friendly_name:V("Allow Valve Control - Water Leak Detected"),options:a},reg:o},{entity_id:t.led,state:"80",attributes:{friendly_name:V("LED Brightness Level"),min:0,max:99,step:1,mode:"slider",unit_of_measurement:"%"},reg:o}],n=0,s,M=H.leaks===!1?1/0:24,l=1/0,p=1/0,m=(c,b)=>c.get(b)?.state,u=c=>m(c,t.invert)==="Enable",f=c=>m(c,t.open)==="on",h=(c,b)=>{c.set(t.sw,b!==u(c)?"on":"off"),c.set(t.open,b?"on":"off")},v=c=>m(c,t.leak)==="on"&&m(c,t.autoClose)!=="Disable",A=(c,b)=>{if(s?.open===b)return;if(!s&&f(c)===b){h(c,b);return}let S=s?c9-Math.max(0,s.at-n):c9;s={open:b,at:n+Math.max(.5,S)}};return{platform:"zwave_js",device:X(r,"Zooz","ZAC36","Titan Water Valve Actuator",{name_by_user:"Main Water Valve",sw_version:"2.10.0"}),entities:L,service(c,b,S,Z){let _=Z.entity_id;if(_===t.sw&&b==="switch"){if(v(c))return!0;let O=S==="turn_on"?!0:S==="turn_off"?!1:m(c,t.sw)!=="on";return A(c,O!==u(c)),!0}if(b==="select"&&S==="select_option"){let O=String(Z.option);return c.set(_,O),_===t.invert&&h(c,f(c)),!0}return b==="number"&&S==="set_value"?(c.set(_,String(Math.round(Number(Z.value)))),!0):b==="button"&&S==="press"?(c.set(_,new Date().toISOString()),!0):!1},tick(c,b){n+=b;let S=61.4+1.6*Math.sin(n/420*Math.PI*2)+.35*Math.sin(n/37),Z=Number(m(c,t.temp));(!Number.isFinite(Z)||Math.abs(Z-S)>=.1)&&c.set(t.temp,S.toFixed(1)),s&&n>=s.at&&(h(c,s.open),s=void 0),n>=M&&(M=1/0,c.set(t.leak,"on"),m(c,t.autoClose)!=="Disable"&&A(c,!1),l=n+34),n>=l&&(l=1/0,c.set(t.leak,"off"),p=n+14),n>=p&&(p=1/0,(!f(c)||s?.open===!1)&&A(c,!0),M=n+150)}}}var zH=32,vL=104,NH=20,Q8=9810*s9,xL=4,gL=8,WH=(H,r,e)=>H<r?Math.min(r,H+e):Math.max(r,H-e),qH=H=>`${H.objectId} ${String(H.reg?.name??H.state?.attributes.friendly_name??"").toLowerCase().replace(/[^a-z0-9]+/g,"_")}`,o2=H=>r=>H.test(qH(r)),GH=H=>H.manufacturer.includes("zooz")&&/zac36|titan/.test(H.model);function UH(H,r){let e=(r-H.t0)/1e3;if(e<=0||H.dur<=0)return e<=0?H.from:H.to;if(e>=H.dur)return H.to;let t=Math.min(.25,H.dur/2),C=1/(H.dur-t),V;return e<t?V=.5*C*e*e/t:e>H.dur-t?V=1-.5*C*(H.dur-e)**2/t:V=.5*C*t+C*(e-t),H.from+(H.to-H.from)*V}var E7=class extends C1{constructor(){super(...arguments);this.primaryRole="valve";this.viewBox=y1;this.defaultName="Zooz Titan Valve Actuator";this.roleSpecs={valve:{domains:["valve","switch"],deviceClasses:["water"],patterns:[/valve|titan|water|zac36/],filter:e=>!e.reg?.entity_category,anyOfDomain:!0},position:{domains:["binary_sensor"],patterns:[/_on_open(_\d+)?$/],names:[/on\s*\/\s*open/i],filter:o2(/on_open|valve_operation|valve_position/)},leak:{domains:["binary_sensor"],deviceClasses:["moisture"],patterns:[/water_leak/],filter:e=>e.state?.attributes.device_class==="moisture"||o2(/leak/)(e)},temperature:{domains:["sensor"],deviceClasses:["temperature"],patterns:[/air_temperature$/],filter:e=>!/battery/.test(e.objectId)},freeze:{domains:["binary_sensor"],deviceClasses:["heat","cold"],patterns:[/underheat/],filter:o2(/underheat|freez/)},overheat:{domains:["binary_sensor"],deviceClasses:["heat"],patterns:[/overheat/],filter:o2(/overheat/)},jammed:{domains:["binary_sensor"],deviceClasses:["problem"],patterns:[/valve_jammed$/],filter:o2(/jam/)},mains:{domains:["binary_sensor"],deviceClasses:["plug","power"],patterns:[/ac_mains_re_connected$/],filter:o2(/mains_re_?connected|mains_connected/)},mains_lost:{domains:["binary_sensor"],patterns:[/ac_mains_disconnected$/],filter:o2(/mains_disconnected/)},battery:{domains:["sensor"],deviceClasses:["battery"],units:["%"],patterns:[/battery_level$/],filter:o2(/battery/)},battery_low:{domains:["binary_sensor"],patterns:[/back_up_battery_is_low$/],filter:o2(/back_?up_battery_is_low|backup_battery_low/)},battery_missing:{domains:["binary_sensor"],patterns:[/back_up_battery_disconnected$/],filter:o2(/back_?up_battery_disconnected/)},led:{domains:["number"],patterns:[/led_brightness/],names:[/led brightness/i],filter:o2(/led/)},invert_report:{domains:["select","switch"],patterns:[/invert_water_valve_report$/],filter:o2(/invert/)},leak_close:{domains:["select","switch"],patterns:[/allow_valve_control_water_leak_detected$/],filter:e=>o2(/allow_valve_control_water_leak/)(e)&&!/freeze/.test(qH(e))}};this.leakCleared=!1;this.puddle=new s3(c5);this.puddleReady=!1;this.frostShown=0;this.wetShown=0;this.drip={phase:0,interval:1.2,left:0,t:0};this.impacts=[]}static getConfigElement(){return document.createElement("zooz-zac36-card-editor")}static getStubConfig(e){return x1(e,["zwave_js"],GH)}demoFixture(){return IH()}defaultDevice(e){return K1(e,["zwave_js"],GH)[0]}afterResolve(e){let t=this.roles.valve;if(this._config?.entities?.valve||!t?.startsWith("switch.")||!this.deviceId)return;let C=Object.values(e.entities??{}).find(V=>V.device_id===this.deviceId&&V.entity_id.startsWith("valve.")&&e.states[V.entity_id]);C&&(this.roles.valve=C.entity_id)}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.intentTimer),clearTimeout(this.finalTimer),this.unRestore?.(),this.unRestore=void 0,this.ro?.disconnect(),this.ro=void 0,this.stage=void 0}valveDomain(){return!!this.eid("valve")?.startsWith("valve.")}switchOnIsOpen(){let e=this._config?.invert;if(e===!0||e==="on")return!1;if(e===!1||e==="off")return!0;let t=this.ent("invert_report");if(n1(t)){let C=t.state.toLowerCase();if(["enable","enabled","on","1"].includes(C))return!1;if(["disable","disabled","off","0"].includes(C))return!0}return this.polarity??!0}reportedOpen(){let e=this.ent("position");if(n1(e))return e.state==="on";let t=this.ent("valve");if(n1(t)){if(this.valveDomain())return t.state==="open"||t.state==="closing"?!0:t.state==="closed"||t.state==="opening"?!1:void 0;if(t.state==="on"||t.state==="off")return t.state==="on"===this.switchOnIsOpen()}}targetOpen(){let e=this.ent("valve"),t=this.reportedOpen();if(this.valveDomain()&&(e?.state==="opening"||e?.state==="closing")&&(t=e.state==="opening"),!this.valveDomain()&&e?.state==="unknown"&&this.lastSwitch&&Date.now()-Date.parse(e.last_changed)<2e4){let V=this.ent("position");n1(V)&&(t=V.state!=="on")}let C=this.intent;if(C)if(Date.now()>C.until||t===C.open)this.intent=void 0;else return C.open;return t}online(){return this.has("valve")||this.has("position")}moving(){let e=this.motion;return e?e.to>e.from?"opening":"closing":void 0}leakOn(){return this.isTrue("leak")}autoClose(){let e=this.ent("leak_close");if(n1(e))return!["disable","disabled","off","0"].includes(e.state.toLowerCase())}alarmLatched(){return this.leakOn()&&this.autoClose()!==!1}tempUnit(){return this.attr("temperature","unit_of_measurement")??this.h?.config.unit_system.temperature??"\xB0F"}fromF(e){return this.tempUnit()==="\xB0C"?(e-32)/1.8:e}temperature(){return this.num("temperature")}freezing(){if(this.ent("freeze")&&this.has("freeze"))return this.isTrue("freeze");let e=this.temperature();return e!==void 0&&e<=this.fromF(zH)}warnTemp(){let e=this._config?.freeze_temp,t=e==null||e===""?NaN:Number(e);return Number.isFinite(t)?t:void 0}nearFreezing(){let e=this.warnTemp(),t=this.temperature();return e!==void 0&&t!==void 0&&t<=e&&!this.freezing()}overheated(){if(this.ent("overheat")&&this.has("overheat"))return this.isTrue("overheat");let e=this.temperature();return e!==void 0&&e>=this.fromF(vL)}onMains(){if(this.has("mains"))return this.isTrue("mains");if(this.has("mains_lost"))return!this.isTrue("mains_lost");if(!(!this.ent("mains")&&!this.ent("mains_lost")))return this.online()?!0:void 0}backup(){let e=this.num("battery");return this.isTrue("battery_missing")?{state:"none"}:this.isTrue("battery_low")?{state:"low",level:e}:e!==void 0&&e>0?{state:"ok",level:e}:{state:e===0?"none":"unknown"}}ledLevel(){let e=this.pending("led",this.num("led"));return e===void 0?.8:Math.max(0,Math.min(99,Number(e)))/100}ledMode(){return this.online()?this.leakOn()?"alarm":this.moving()??"idle":"off"}willUpdate(e){super.willUpdate(e);let t=Date.now(),C=this.ent("valve");C&&(C.state==="on"||C.state==="off")&&(this.lastSwitch=C.state),this.learnPolarity(t);let V=this.leakOn();V&&this.prevLeak===!1&&this.autoClose()!==!1&&this.reportedOpen()===!0&&this.trust(!1),!V&&this.prevLeak===!0&&this.reportedOpen()===!1&&(this.leakCleared=!0),(V||this.reportedOpen()===!0)&&(this.leakCleared=!1),this.ent("leak")&&(this.prevLeak=V),this.syncMotion(t)}learnPolarity(e){let t=this.ent("valve"),C=this.ent("position");if(!t||!C||this.valveDomain()||this.motion||!["on","off"].includes(t.state)||!["on","off"].includes(C.state))return;let V=i=>e-Date.parse(i.last_changed)>2e4;V(t)&&V(C)&&(this.polarity=t.state==="on"==(C.state==="on"))}trust(e){this.intent={open:e,until:Date.now()+NH*1e3},clearTimeout(this.intentTimer),this.intentTimer=setTimeout(()=>this.bump(),NH*1e3+60)}currentAngle(e){return this.motion?UH(this.motion,e):this.angle}syncMotion(e){let t=this.targetOpen();if(t===void 0)return;let C=t?90:0,V=this.currentAngle(e);if(V===void 0||!this.animationsEnabled){this.angle=C,this.motion=void 0;return}(this.motion?this.motion.to:V)!==C&&(this.motion={from:V,to:C,t0:e,dur:Math.abs(C-V)/90*c9}),this.angle=V}isOn(){return this.targetOpen()===!0}hasPower(){return!1}statusText(){if(!this.ent("valve"))return"Not found";if(!this.online())return"Offline";let e=this.temperature(),t=this.tempUnit(),C=this.targetOpen(),V=this.moving(),i=[];return this.leakOn()?(i.push("Water leak detected"),i.push(V==="closing"?"closing the valve":C===!1?"valve closed":"valve still open")):this.isTrue("jammed")?i.push("Valve jammed"):V?i.push(V==="opening"?"Opening\u2026":"Closing\u2026"):i.push(C===void 0?"Position unknown":C?"Open \xB7 water on":"Closed \xB7 water off"),this.freezing()?i.push(`freeze alarm${e!==void 0?` ${this.fmt(e,1)} ${t}`:""}`):this.nearFreezing()?i.push(`near freezing ${this.fmt(e,1)} ${t}`):this.overheated()&&i.push(`overheat alarm${e!==void 0?` ${this.fmt(e,1)} ${t}`:""}`),this.onMains()===!1&&i.push("on backup battery"),i.join(" \xB7 ")}sinceText(){let e=this.ent("position")??this.ent("valve"),t=e?Date.parse(e.last_changed):NaN;if(!Number.isFinite(t))return;let C=new Date(t),V=this.h?.locale?.language||void 0;try{let i=C.toDateString()===new Date().toDateString();return`since ${new Intl.DateTimeFormat(V,i?{hour:"numeric",minute:"2-digit"}:{month:"short",day:"numeric"}).format(C)}`}catch{return}}renderOverlay(){if(!this.ent("valve"))return y;let e=this.targetOpen(),t=this.moving(),C=this.online()?t?t==="opening"?"Opening":"Closing":e===void 0?"\u2014":e?"Open":"Closed":"Offline",V=!this.online()||e===void 0?"Water valve":t?"Turning the valve":e?"Water on":"Water off",i=t||!this.online()?void 0:this.sinceText();return x`<div class="hero left">
      <div class="big">${C}</div>
      <div class="cap">${V}</div>
      ${i?x`<div class="cap2">${i}</div>`:y}
    </div>`}alerts(){let e=[];if(!this.online())return e;let t=this.targetOpen(),C=this.tempUnit(),V=this.temperature();if(this.leakOn()){let o=this.autoClose(),a=t===!1?`Water leak at the probe. The valve ${this.moving()==="closing"?"is closing":"closed"}${o===!1?"":" automatically"} and stays shut until the alarm is reset at the valve.`:o===!1?"Water leak at the probe, and leak shut-off (setting 51) is disabled. Close the valve.":"Water leak at the probe. The valve should be closing; check it if it does not.";e.push({icon:o5,text:a,tone:"error"})}else t===!1&&this.leakCleared&&e.push({icon:_1,text:"The probe is dry again. If the valve will not open, hold its button until it beeps twice to reset the leak alarm.",tone:"info"});this.isTrue("jammed")&&e.push({icon:l1,text:"The valve jammed: the motor stalled before reaching its stop. Check that the handle turns freely and the clamps are tight.",tone:"error"}),this.freezing()?e.push({icon:g4,text:`Freeze alarm${V!==void 0?`: ${this.fmt(V,1)} ${C} at the valve`:""}. Insulate or heat the pipe before it bursts.`,tone:"error"}):this.nearFreezing()?e.push({icon:g4,text:`Near freezing: ${this.fmt(V,1)} ${C} at the valve (warning at ${this.fmt(this.warnTemp())} ${C}). Insulate or heat the pipe before it freezes.`,tone:"warn"}):this.overheated()&&e.push({icon:A6,text:`Overheat alarm${V!==void 0?`: ${this.fmt(V,1)} ${C} at the valve`:""}.`,tone:"warn"});let i=this.backup();return this.onMains()===!1?e.push({icon:V5,text:i.state==="none"?"Mains power is out and no backup battery is fitted.":`Mains power is out: running on the ZAC92 backup battery${i.level!==void 0?` (${this.fmt(i.level)} %)`:""}. It closes the valve if the battery runs low.`,tone:"warn"}):i.state==="low"&&e.push({icon:V5,text:"The backup battery is low. Recharge or replace the ZAC92.",tone:"warn"}),e}stats(){let e=[],t=this.ent("temperature");if(t){let i=this.freezing(),o=this.nearFreezing(),a=this.overheated(),L=this.warnTemp();e.push({key:"temp",icon:e2,label:"Temp",value:this.fmt(this.temperature(),1),unit:this.tempUnit(),sub:i?"Freeze alarm":o?"Near freezing":a?"Overheat alarm":L!==void 0?`Warn at ${this.fmt(L)}\xB0`:`Freeze at ${this.fmt(this.fromF(zH))}\xB0`,tone:i?"error":o||a?"warn":void 0,entity:t.entity_id})}if(this.ent("leak")){let i=this.leakOn(),o=this.autoClose();e.push({key:"leak",icon:o5,label:"Leak",value:this.has("leak")?i?"Wet":"Dry":"\u2014",sub:o===!1?"Shut-off off":"Shut-off on",tone:i?"error":this.has("leak")?"good":void 0,entity:this.eid("leak")})}let C=this.onMains(),V=this.backup();return(this.ent("mains")||this.ent("mains_lost")||this.ent("battery")||this.ent("battery_missing"))&&e.push({key:"power",icon:V5,label:"Power",value:C===!1?"Battery":C?"Mains":"\u2014",sub:V.state==="none"?"No backup":V.state==="low"?"Backup low":V.level!==void 0?`Backup ${this.fmt(V.level)} %`:void 0,tone:C===!1||V.state==="low"?"warn":void 0,entity:this.eid("mains")??this.eid("battery")}),e}view(){return{led:this.ledMode(),ledLevel:this.ledLevel(),dark:this.dark}}renderStage(){return wH(this.view(),this.uid,l9())}frostTarget(){return this.online()&&this.freezing()?1:0}wetTarget(){return this.dripping()?1:0}busy(){return!!this.motion||this.frostShown!==this.frostTarget()||this.wetShown!==this.wetTarget()}paint(e){if(!this.stage)return;let t=this.targetOpen();this.stage.paint({angle:this.currentAngle(Date.now())??(t?90:0),frost:this.frostShown,wet:this.wetShown,dark:this.dark},this.puddle,e),e==="draft"&&(clearTimeout(this.finalTimer),this.finalTimer=setTimeout(()=>{this.busy()||this.paint("final")},160))}updated(e){if(super.updated(e),!this.stage){this.stage=new m9(this.renderRoot),this.unRestore=BH(()=>{this.stage?.reset(),this.paint("final")});let C=this.renderRoot.querySelector("canvas.vz-obj");C&&typeof ResizeObserver<"u"&&(this.ro=new ResizeObserver(()=>this.paint(this.busy()?"draft":"final")),this.ro.observe(C))}let t=this.leakOn();(!this.puddleReady||!this.animationsEnabled)&&(this.puddle.settle(t),t&&!this.dripping()&&(this.puddle.level=.62),this.frostShown=this.frostTarget(),this.wetShown=this.wetTarget(),this.puddleReady=!0),this.animationsEnabled||this.setBead(this.dripping()?.6:-1),M3(this.renderRoot,"vz-pd",this.puddle,.5),this.paint(this.busy()&&this.animationsEnabled?"draft":"final")}dripping(){return this.leakOn()&&((this.currentAngle(Date.now())??0)>12||this.drip.left>0)}puddleBusy(){let e=this.puddle.level;return this.leakOn()?this.dripping()||e<.45:e>0}wantsAnimation(){return this.busy()||this.dripping()||this.drip.phase>.01||this.impacts.length>0||this.puddleBusy()}onFrame(e){let t=Date.now(),C=!1;if(this.motion){let n=t>=this.motion.t0+this.motion.dur*1e3;this.angle=n?this.motion.to:UH(this.motion,t),n&&(this.motion=void 0,this.bump()),C=!0}let V=this.frostTarget();this.frostShown!==V&&(this.frostShown=WH(this.frostShown,V,e/xL),C=!0);let i=this.wetTarget();this.wetShown!==i&&(this.wetShown=WH(this.wetShown,i,e/(i>this.wetShown?1.5:gL)),C=!0),this.dripFrame(e,t);let o=this.leakOn(),a=this.puddle.wet,L=this.puddle.level;o?(this.dripping()||this.puddle.level<.45)&&this.puddle.step(e,!0):this.puddle.level>0&&this.puddle.step(e,!1),M3(this.renderRoot,"vz-pd",this.puddle,.5+.5*C5(t/3e3,4)),(C||this.puddle.wet!==a)&&this.paint("draft"),this.puddle.level!==L&&this.stage?.composite(this.puddle)}dripFrame(e,t){let C=this.drip,V=this.leakOn(),i=(this.currentAngle(t)??0)>12;V&&i?C.left=1/0:V&&C.left===1/0?C.left=3:V||(C.left=0),C.t+=e;let o=this.field;if(C.left>0){let a=C.left===1/0?1:1+(4-C.left)*.9;if(C.phase+=e/(C.interval*a),C.phase>=1&&(C.phase=0,C.interval=1.05+.3*(.5+.5*C5(C.t*.7,9)),C.left!==1/0&&(C.left-=1),o)){let L=2.6*s9;o.burst("vz-drop",1,{x:Y1.x,y:Y1.y+L});let n=Y1.floor-Y1.y-L,s=10,M=(-s+Math.sqrt(s*s+2*Q8*n))/Q8;this.impacts.push(t+M*1e3)}}else C.phase=Math.max(0,C.phase-e*.8);for(this.setBead(C.left>0||C.phase>0?C.phase:-1);this.impacts.length&&this.impacts[0]<=t;)this.impacts.shift(),o&&this.puddle.level>.04&&(o.set("vz-ring",this.ringConfig()),o.burst("vz-ring",1+Math.round(Math.random()),{x:Y1.landX+(Math.random()-.5)*1.5,y:Y1.floor}))}setBead(e){let t=this.renderRoot.querySelector(".vz-bead");if(!t)return;let C=(e<0?0:.55+1.9*Math.pow(e,.7))*s9,V=1+.35*Math.max(0,(e-.75)/.25);t.setAttribute("rx",(C/Math.sqrt(V)).toFixed(2)),t.setAttribute("ry",(C*V).toFixed(2)),t.setAttribute("cy",(Y1.y+C*V*.92).toFixed(2))}ringClip(){if(!(!this.puddle.wet||typeof Path2D>"u"))return new Path2D(`${this.puddle.outline(.98)} ${_H}`)}ringConfig(){let e=this.dark,t=!this.animationsEnabled;return{kind:"ring",x:Y1.landX,y:Y1.floor,spreadX:t?10:.8,spreadY:t?2.5:.2,rate:t&&this.leakOn()&&this.dripping()?1.2:0,angle:0,speed:[0,0],life:[.7,1.15],size:[.6,40],alpha:e?.42:.6,color:e?"214,230,246":"255,255,255",squash:K8,width:.75,fadeIn:.04,clipPath:this.ringClip()}}syncEffects(e){let t=this.dark;e.set("vz-drop",{kind:"drop",x:Y1.x,y:Y1.y,rate:0,angle:Math.PI/2,speed:[9,11],life:[.6,.6],size:[1.9,1.9],alpha:t?.75:.9,color:t?"190,212,232":"160,190,218",gravity:[0,Q8],floorY:Y1.floor-.5}),e.set("vz-ring",this.ringConfig())}renderControls(){let e=this.targetOpen(),t=this.has("valve"),C=this.alarmLatched(),V=[{value:"open",label:"Open",icon:r0,disabled:C},{value:"closed",label:"Close",icon:Y3}],i=this.ent("led"),o=Math.round(this.ledLevel()*100),a=this.moving();return x`
      <div class="row">
        <div class="row-head">
          <span>Main water</span>
          <span class="val">${a?a==="opening"?"Opening\u2026":"Closing\u2026":e===void 0?"\u2014":e?"On":"Off"}</span>
        </div>
        <aa-segmented
          .options=${V}
          .value=${e===void 0?"":e?"open":"closed"}
          ?disabled=${!t}
          label="Water valve"
          @value-changed=${L=>this.command(L.detail.value==="open")}
        ></aa-segmented>
        ${C?x`<div class="hint">Opening is blocked while the leak alarm is on. Dry the probe, then hold the Titan's button until it beeps twice.</div>`:y}
      </div>
      ${i?x`<div class="row">
            <div class="row-head"><span>Status LED</span><span class="val">${o?`${o} %`:"Off"}</span></div>
            <aa-slider
              novalue
              label="Status LED brightness"
              unit="%"
              .min=${0}
              .max=${99}
              .step=${1}
              .value=${o}
              ?disabled=${!n1(i)}
              @value-changed=${L=>this.setLed(L.detail.value)}
            ></aa-slider>
          </div>`:y}
    `}command(e){let t=this.eid("valve");if(!t||!this.h)return;this.trust(e),this.bump();let[C,V]=this.valveDomain()?["valve",e?"open_valve":"close_valve"]:["switch",e===this.switchOnIsOpen()?"turn_on":"turn_off"];this.h.callService(C,V,{entity_id:t}).catch(i=>{this.intent=void 0,this.bump();let o=`${C}.${V} failed: ${i?.message??i}`;this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:o},bubbles:!0,composed:!0}))})}setLed(e){let t=this.eid("led");t&&(this.setPending("led",e),this.call("number","set_value",{entity_id:t,value:e}))}};E7.styles=[o1,s1,z`${v1(kH)}`,z`
      :host {
        --aa-accent: #2f7dd1;
      }
      .hint {
        font-size: 0.78rem;
        color: var(--aa-fg2);
        line-height: 1.35;
      }
    `];var KH={w:2400,h:2400},bL=1197.19,yL=1199.45,SL=7.819,Y8={dx:-.31,dy:-.09,rot:.067},N7=[440,320],ZL=1.62,_L=300,wL=160,$0=67.3,X8=34,u3=27,u1={r0:27.18,r1:30.37},N5={baseline:29.24,cap:1.13,a0:-86.1,a1:266.2},c2={r0:32.587,pitch:2.0008,perRing:80,d0:1.42,grow:.01996,margin:.91,edgeLine:1.8,clear:.45,dMin:1.25},kL="SMOKE AND CARBON MONOXIDE ALARM. PUSH ONCE TO HUSH. TWICE TO TEST. AVERTISSEUR DE FUM\xC9E ET MONOXYDE DE CARBONE. APPUYER UNE FOIS : SILENCE. DEUX FOIS : TEST.";function jH(H,r){let e=$0-X8,t=Math.abs(H)-e,C=Math.abs(r)-e;return Math.hypot(Math.max(t,0),Math.max(C,0))+Math.min(Math.max(t,C),0)-X8}function I7(H=0){let r=$0-H,e=X8-H,t=r-e;return`M${-t} ${-r} H${t} A${e} ${e} 0 0 1 ${r} ${-t} V${t} A${e} ${e} 0 0 1 ${t} ${r} H${-t} A${e} ${e} 0 0 1 ${-r} ${t} V${-t} A${e} ${e} 0 0 1 ${-t} ${-r} Z`}var u9=(H,r,e)=>{let t=C=>String(Math.round(C*100)/100);return`M${t(H-e)} ${t(r)}a${t(e)} ${t(e)} 0 1 0 ${t(2*e)} 0a${t(e)} ${t(e)} 0 1 0 ${t(-2*e)} 0`},JH=(()=>{let H=[],r=new Set;for(let e=0;;e++){let t=c2.r0+e*c2.pitch;if(t>$0*Math.SQRT2+2)break;let C=e%2===0?2.25:0,V=c2.d0+(t-c2.r0)*c2.grow;for(let i=0;i<c2.perRing;i++){let o=C+i*4.5,a=Math.round(o*100);if(r.has(a))continue;let L=o*Math.PI/180,n=Math.cos(L),s=Math.sin(L);if(-jH(t*n,t*s)>=c2.margin+V/2){H.push({x:t*n,y:t*s,r:V/2});continue}r.add(a);let M=t-8,l=t;for(let f=0;f<32;f++){let h=(M+l)/2;-jH(h*n,h*s)>c2.edgeLine?M=h:l=h}let p=M*n,m=M*s,u=Math.min(V,2*(c2.edgeLine-c2.margin));for(let f=Math.max(0,H.length-400);f<H.length;f++){let h=H[f];u=Math.min(u,2*(Math.hypot(h.x-p,h.y-m)-h.r-c2.clear))}u>=c2.dMin&&H.push({x:p,y:m,r:u/2})}}return H})(),QH=(()=>{let H=[],r=[];for(let e of JH){H.push(u9(e.x,e.y,e.r));let t=e.r*.74,C=e.r*.17;r.push(u9(e.x+C,e.y+C,t))}return{bore:H.join(""),mesh:r.join("")}})(),_p=JH.length,A9={blue:{core:"#7ff6ff",glow:"#38dcf3",spill:"56, 205, 245"},green:{core:"#b4f58e",glow:"#70d64b",spill:"112, 214, 75"},yellow:{core:"#ffe45c",glow:"#ffcd00",spill:"255, 205, 0"},red:{core:"#ff5a3e",glow:"#ff1a08",spill:"255, 30, 10"},white:{core:"#ffffff",glow:"#f4f8ff",spill:"255, 252, 245"}};function $L(H){return H?{face0:"#ededeb",face1:"#e0e0dd",face2:"#c9c9c5",button0:"#dddddb",button1:"#c9c9c6",lens:"#d3d6d7",ink:"#8f9395",bore:"#38393b",mark:"#f3f3f1",mesh0:"#909193",mesh1:"#737476",shadowOp:.55,bloom:1}:{face0:"#f7f7f5",face1:"#eaeae7",face2:"#d9d9d5",button0:"#e1e1df",button1:"#d4d4d1",lens:"#e3e5e6",ink:"#9a9ea0",bore:"#4b4c4e",mark:"#fbfbfa",mesh0:"#a3a4a6",mesh1:"#88898b",shadowOp:.26,bloom:.7}}var J8=H=>H*Math.PI/180,z7=(H,r)=>`${(H*Math.cos(J8(r))).toFixed(3)} ${(H*Math.sin(J8(r))).toFixed(3)}`;function OL(H,r,e){let t=e-r;if(Math.abs(t)<=180)return`M${z7(H,r)} A${H} ${H} 0 0 ${t>0?1:0} ${z7(H,e)}`;let C=r+t/2;return`M${z7(H,r)} A${H} ${H} 0 0 ${t>0?1:0} ${z7(H,C)} A${H} ${H} 0 0 ${t>0?1:0} ${z7(H,e)}`}var YH=(H,r)=>`${u9(0,0,r)}${u9(0,0,H)}`,TL="'Helvetica Neue Condensed', 'Arial Narrow', 'Roboto Condensed', 'Liberation Sans Narrow', Arial, sans-serif";function RL(H,r){let e=`${H}-np-warn`,t=(J8(N5.a1-N5.a0)*N5.baseline).toFixed(2);return g`<path id=${e} d=${OL(N5.baseline,N5.a0,N5.a1)} fill="none" />
    <text font-family=${TL} font-size=${(N5.cap/.716).toFixed(3)} font-weight="400" fill=${r.ink} fill-opacity="0.92">
      <textPath href=${`#${e}`} textLength=${t} lengthAdjust="spacingAndGlyphs">${kL}</textPath>
    </text>`}var PL="M-13.375 5.1V-0.87A3.25 3.25 0 0 1-6.875-0.87V5.1M2.95-0.5H-4.3M2.83-0.86A4.11 4.11 0 1 0 0.93 3.47M13.95-4.15H6C4.75-4.15 3.95-3.35 3.95-2.15C3.95-0.75 5-0.25 6.3 0.2C7.75 0.7 8.25 1.5 8.25 2.55C8.25 3.6 7.45 4.05 6.2 4.05H3.3C2.35 4.05 1.55 3.8 0.85 3.25M11.4-7.4V2.45A1.6 1.6 0 0 0 13 4.05H13.95",FL=2.05;function BL(H){let r=(e,t,C,V,i=0)=>g`<path d=${PL} transform=${e||t?`translate(${e} ${t})`:""} fill="none" stroke=${C}
      stroke-opacity=${V} stroke-width=${FL+i} stroke-linejoin="round" />`;return g`<g class="np-mark">
    ${r(.16,.2,"#000000",.1,.25)}
    ${r(-.1,-.12,"#ffffff",.95,.2)}
    ${r(0,0,"#a9aaa7",.55,.22)}
    ${r(0,0,H.mark,1)}
  </g>`}function DL(H,r,e){let t=o=>`url(#${H}-${o})`,C=e.ring,V=C.pattern!=="off",i=A9[C.color];return g`
    <!-- the lens: frosted, slightly greyer than the face -->
    <path d=${YH(u1.r0,u1.r1)} fill-rule="evenodd" fill=${t("lens")} />
    ${V?ee(C,g`<!-- light thrown on the face and the button around the lens -->
          <circle r=${(u1.r0+u1.r1)/2} fill="none" stroke=${`rgba(${i.spill}, ${(.4*r.bloom).toFixed(2)})`}
            stroke-width=${e.trace?0:4} filter=${t("bloom")} />
          <!-- the lit lens, brightest at its inner edge -->
          <path d=${YH(u1.r0,u1.r1)} fill-rule="evenodd" fill=${t(`lit-${C.color}`)} />
          <circle r=${u1.r0+.3} fill="none" stroke=${i.core} stroke-width="0.6" stroke-opacity="0.9" />`):y}
    ${RL(H,r)}
    ${EL(H,e)}
  `}function ee(H,r,e=H.level??1){return g`<g opacity=${e.toFixed(2)}><g class=${`np-ring ${H.pattern}`} style=${`--np-period:${H.period??2}s`}>${r}</g></g>`}function EL(H,r){if(!r.power)return g``;let e=C=>`url(#${H}-${C})`,t=-(N5.baseline+.5);return g`<g transform=${`translate(0 ${t})`}>
    <circle r="0.62" fill="#7d8a80" fill-opacity="0.55" />
    <g class=${`np-power ${r.power}`}>
      <circle r=${r.trace?0:2.4} fill=${e("power-bloom")} />
      <circle r="0.55" fill="#b9f78a" />
    </g>
  </g>`}function IL(H,r){let e=t=>`url(#${H}-${t})`;return g`
    <path d=${QH.bore} fill=${r.bore} />
    <path d=${QH.mesh} fill=${e("mesh")} />`}var zL=[{cx:60,cy:80,rx:200,ry:95,dur:10.5,delay:0},{cx:260,cy:240,rx:230,ry:110,dur:12,delay:-3.4},{cx:380,cy:110,rx:180,ry:85,dur:9.2,delay:-5.9},{cx:150,cy:180,rx:250,ry:125,dur:13.5,delay:-8.1},{cx:320,cy:30,rx:210,ry:75,dur:11.2,delay:-1.2},{cx:30,cy:290,rx:210,ry:85,dur:10,delay:-7.3}];function XH(H,r,e){return g`<g class="np-haze" opacity=${Math.min(1,r).toFixed(3)} style="transition: opacity 3s ease">
    ${zL.map(t=>g`<ellipse class="np-puff" cx=${t.cx} cy=${t.cy} rx=${t.rx} ry=${t.ry} fill=${`url(#${H}-${e})`}
        style=${`--a:${-320-t.cx}px;--b:${N7[0]+320-t.cx}px;animation-duration:${t.dur}s;animation-delay:${t.delay}s`} />`)}
  </g>`}function eV(H,r){let e=s=>`${r}-${s}`,t=s=>`url(#${e(s)})`,C=$L(H.dark),V=H.ring.pattern!=="off",i=A9[H.ring.color],o=H.trace?`translate(${Y8.dx} ${Y8.dy}) rotate(${Y8.rot})`:"",a=g`
    <!-- FACE: matte white, lit from the upper left -->
    <path d=${I7()} fill=${t("face-fill")} />
    <g clip-path=${t("face")}><g transform=${o}>${IL(r,C)}</g></g>
    <!-- the rounded rim: catches the light along the upper left, falls into shade at the lower right -->
    <path d=${I7(.45)} fill="none" stroke=${t("rim")} stroke-width="0.9" />
    <path d=${I7()} fill="none" stroke="#000" stroke-opacity="0.2" stroke-width="0.3" />
    <g transform=${o}>
      <!-- the flat band between the lens and the first ring of holes -->
      <circle r=${u1.r1+.9} fill="none" stroke=${C.face0} stroke-width="1.8" stroke-opacity="0.6" />
      ${DL(r,C,H)}
      <!-- the button: Ø 54 mm, gently domed, a hairline gap to the lens -->
      <circle r=${u3+.18} fill="#8d9092" fill-opacity="0.55" />
      <circle cx="0.3" cy="0.4" r=${u3} fill="#000" fill-opacity=${(C.shadowOp*.25).toFixed(3)} filter=${t("soft")} />
      <circle r=${u3} fill=${t("button")} />
      <circle r=${u3-.35} fill="none" stroke=${t("button-edge")} stroke-width="0.7" />
      ${V?ee(H.ring,g`<circle r=${u3} fill=${t(`edge-${H.ring.color}`)} />`):y}
      ${BL(C)}
    </g>
  `,L=Object.keys(A9).map(s=>{let M=A9[s];return g`<radialGradient id=${e(`lit-${s}`)} gradientUnits="userSpaceOnUse" cx="0" cy="0" r=${u1.r1}>
        <stop offset=${(u1.r0/u1.r1).toFixed(4)} stop-color=${M.core} />
        <stop offset=${((u1.r0+.45)/u1.r1).toFixed(4)} stop-color=${M.glow} />
        <stop offset=${((u1.r0+1.6)/u1.r1).toFixed(4)} stop-color=${M.glow} stop-opacity="0.95" />
        <stop offset=${((u1.r0+2.6)/u1.r1).toFixed(4)} stop-color=${M.glow} stop-opacity="0.6" />
        <stop offset="1" stop-color=${M.glow} stop-opacity="0.2" />
      </radialGradient>
      <radialGradient id=${e(`edge-${s}`)} gradientUnits="userSpaceOnUse" cx="0" cy="0" r=${u3}>
        <stop offset="0.93" stop-color=${M.glow} stop-opacity="0" />
        <stop offset="0.985" stop-color=${M.glow} stop-opacity="0.2" />
        <stop offset="1" stop-color=${M.core} stop-opacity="0.5" />
      </radialGradient>`}),n=g`
    <defs>
      <clipPath id=${e("face")}><path d=${I7(.2)} /></clipPath>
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
      <radialGradient id=${e("lens")} gradientUnits="userSpaceOnUse" cx="0" cy="0" r=${u1.r1}>
        <stop offset=${(u1.r0/u1.r1).toFixed(4)} stop-color="#c3c7c9" />
        <stop offset=${((u1.r0+.8)/u1.r1).toFixed(4)} stop-color=${C.lens} />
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
      ${L}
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
    </defs>`;return H.trace?x`<svg viewBox=${`0 0 ${KH.w} ${KH.h}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label="Nest Protect">
      ${n}
      <g transform=${`translate(${bL} ${yL}) scale(${SL})`}>${a}</g>
    </svg>`:x`<svg viewBox=${`0 0 ${N7[0]} ${N7[1]}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label="Nest Protect on the ceiling">
    ${n}
    <g transform=${`translate(${_L} ${wL}) scale(${ZL})`}>
      <!-- the device blocks some of the room's light from the ceiling around it -->
      <rect x=${-$0-40} y=${-$0-40} width=${2*$0+80} height=${2*$0+80} fill=${t("ceiling")} />
      <path d=${I7()} transform="translate(2.6 3.6)" fill="#000" fill-opacity=${(C.shadowOp*.9).toFixed(3)} filter=${t("shadow")} />
      <!-- the light ring lights the ceiling around the Protect -->
      ${V?ee(H.ring,g`<circle r="150" fill=${t("cast")} />`,(H.ring.level??1)*C.bloom):y}
      ${a}
    </g>
    ${H.heat>.01?XH(r,H.heat,"heat"):y}
    ${H.smoke>.01?XH(r,H.smoke,"smoke"):y}
  </svg>`}var tV=`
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
`;var NL=(H="Hallway")=>{let r=`nest_protect_${H.toLowerCase().replace(/[^a-z0-9]+/g,"_")}`;return{smoke:`binary_sensor.${r}_smoke_status`,co:`binary_sensor.${r}_co_status`,heat:`binary_sensor.${r}_heat_status`,hushed:`binary_sensor.${r}_alarm_hushed`,batteryHealth:`binary_sensor.${r}_battery_health`,online:`binary_sensor.${r}_online`,occupancy:`binary_sensor.${r}_occupancy`,linePower:`binary_sensor.${r}_line_power`,battery:`sensor.${r}_battery_level`,replaceBy:`sensor.${r}_replace_by`,smokeState:`sensor.${r}_smoke_alarm_state`,coState:`sensor.${r}_co_alarm_state`,coPeak:`sensor.${r}_co_previous_peak`,pathlight:`switch.${r}_pathlight`,pathlightAlways:`switch.${r}_pathlight_always_on`,nightlyPromise:`switch.${r}_nightly_promise`,headsUp:`switch.${r}_heads_up`,steamCheck:`switch.${r}_steam_check`,brightness:`select.${r}_night_light_brightness`}},CV=["ok","testing","warning","emergency"];function rV(H={}){let r=H.wired??!0,e=H.room??"Hallway",t=NL(e),C=`demo_nest_protect_${e.toLowerCase()}`,V=`Nest Protect (${e})`,i=u=>`${V} ${u}`,a=[{entity_id:t.co,state:"off",attributes:{friendly_name:i("CO status"),device_class:"carbon_monoxide"},reg:{translation_key:"co_status"}},{entity_id:t.smoke,state:"off",attributes:{friendly_name:i("Smoke status"),device_class:"smoke"},reg:{translation_key:"smoke_status"}},{entity_id:t.heat,state:"off",attributes:{friendly_name:i("Heat status"),device_class:"heat"},reg:{translation_key:"heat_status"}},{entity_id:t.hushed,state:"off",attributes:{friendly_name:i("Alarm hushed"),icon:"mdi:bell-sleep"},reg:{translation_key:"hushed_state"}},{entity_id:t.batteryHealth,state:"off",attributes:{friendly_name:i("Battery health"),device_class:"battery"},reg:{translation_key:"battery_health_state",entity_category:"diagnostic"}},{entity_id:t.online,state:"on",attributes:{friendly_name:i("Online"),device_class:"connectivity"},reg:{translation_key:"is_online",entity_category:"diagnostic"}},{entity_id:t.battery,state:r?"100":"87",attributes:{friendly_name:i("Battery level"),device_class:"battery",unit_of_measurement:"%",state_class:"measurement"},reg:{translation_key:"battery_level",entity_category:"diagnostic"}},{entity_id:t.replaceBy,state:"2031-03-14",attributes:{friendly_name:i("Replace by"),device_class:"date"},reg:{translation_key:"replace_by_date_utc_secs",entity_category:"diagnostic"}},{entity_id:t.smokeState,state:"ok",attributes:{friendly_name:i("Smoke alarm state"),device_class:"enum",options:CV,icon:"mdi:smoke"},reg:{translation_key:"smoke_status_sensor"}},{entity_id:t.coState,state:"ok",attributes:{friendly_name:i("CO alarm state"),device_class:"enum",options:CV,icon:"mdi:molecule-co"},reg:{translation_key:"co_status_sensor"}},{entity_id:t.coPeak,state:"0",attributes:{friendly_name:i("CO previous peak"),device_class:"carbon_monoxide",unit_of_measurement:"ppm"},reg:{translation_key:"co_previous_peak",entity_category:"diagnostic"}},{entity_id:t.pathlight,state:"on",attributes:{friendly_name:i("Pathlight"),icon:"mdi:weather-night"},reg:{translation_key:"night_light_enable",entity_category:"config"}},{entity_id:t.pathlightAlways,state:"off",attributes:{friendly_name:i("Pathlight always on"),icon:"mdi:lightbulb-night"},reg:{translation_key:"night_light_continuous",entity_category:"config"}},{entity_id:t.nightlyPromise,state:"on",attributes:{friendly_name:i("Nightly promise"),icon:"mdi:led-off"},reg:{translation_key:"ntp_green_led_enable",entity_category:"config"}},{entity_id:t.headsUp,state:"on",attributes:{friendly_name:i("Heads-Up"),icon:"mdi:exclamation-thick"},reg:{translation_key:"heads_up_enable",entity_category:"config"}},{entity_id:t.steamCheck,state:"on",attributes:{friendly_name:i("Steam check"),icon:"mdi:pot-steam"},reg:{translation_key:"steam_detection_enable",entity_category:"config"}},{entity_id:t.brightness,state:"medium",attributes:{friendly_name:i("Night light brightness"),options:["low","medium","high"],icon:"mdi:lightbulb-on"},reg:{translation_key:"night_light_brightness",entity_category:"config"}}];r&&a.push({entity_id:t.occupancy,state:"off",attributes:{friendly_name:i("Occupancy"),device_class:"occupancy"},reg:{translation_key:"auto_away"}},{entity_id:t.linePower,state:"on",attributes:{friendly_name:i("Line power"),device_class:"power"},reg:{translation_key:"line_power_present",entity_category:"diagnostic"}});let L={headsUp:[{at:0,smoke:"warning"},{at:9,hushed:!0},{at:22,smoke:"ok",hushed:!1}],smoke:[{at:0,smoke:"warning"},{at:8,smoke:"emergency"},{at:40,smoke:"ok"}],co:[{at:0,co:"warning"},{at:10,co:"emergency",peak:"128"},{at:42,co:"ok"}],test:[{at:0,smoke:"testing",co:"testing"},{at:9,smoke:"ok",co:"ok"}]},n=["test","headsUp","smoke","test","co"],s=0,M=35,l=0,p,m=(u,f)=>{f.smoke&&(u.set(t.smokeState,f.smoke),u.set(t.smoke,f.smoke==="ok"?"off":"on")),f.co&&(u.set(t.coState,f.co),u.set(t.co,f.co==="ok"?"off":"on")),f.hushed!==void 0&&u.set(t.hushed,f.hushed?"on":"off"),f.peak&&u.set(t.coPeak,f.peak)};return{platform:"nest_protect",device:X(C,"Google","Topaz-2.7",V,{hw_version:r?"Wired":"Battery",sw_version:"3.6rc8",area_id:e.toLowerCase()}),entities:a,service(u,f,h,v){let A=String(v.entity_id??"");if(f==="switch"){let c=h==="turn_on"?!0:h==="turn_off"?!1:u.get(A)?.state!=="on";return u.set(A,c?"on":"off"),A===t.pathlightAlways&&c&&u.set(t.pathlight,"on"),!0}return f==="select"&&h==="select_option"?(u.set(A,String(v.option??"")),!0):!1},tick(u,f){if(H.simulate&&(s+=f,!p&&s>=M&&(p={name:n[l%n.length],start:s,step:0},l++),p)){let h=L[p.name];for(;p&&p.step<h.length&&s-p.start>=h[p.step].at;)m(u,h[p.step]),p.step++;p.step>=h.length&&(p=void 0,M=s+70)}}}}var WL=["ok","testing","warning","emergency"],GL={ok:0,testing:1,warning:2,emergency:3},oV=["nest_protect","starling_home_hub","homekit_controller"],aV=/topaz|nest protect/,HV=12e4,te=6e4,UL={component_smoke_test_passed:"smoke sensor",component_co_test_passed:"CO sensor",component_speaker_test_passed:"speaker",component_buzzer_test_passed:"horn",component_wifi_test_passed:"Wi-Fi",component_led_test_passed:"light ring",component_pir_test_passed:"motion sensor",component_hum_test_passed:"humidity sensor",component_als_test_passed:"light sensor",component_temp_test_passed:"temperature sensor"},VV=2e4,Ce=92,iV=48*36e5,qL=new Set(["attic","backyard","basement","bedroom","den","dining room","downstairs","entryway","family room","front yard","garage","guest house","guest room","hallway","kids room","kitchen","living room","master bedroom","office","outside","patio","upstairs","bathroom","laundry room","playroom","study","nursery","mudroom"]);function KL(H){return K1(H,oV,r=>aV.test(`${r.model} ${r.modelId} ${r.name}`))}var W7=class extends C1{constructor(){super(...arguments);this.primaryRole="smoke";this.viewBox=N7;this.defaultName="Nest Protect";this.roleSpecs={smoke:{domains:["binary_sensor"],keys:["smoke_status"],deviceClasses:["smoke"],patterns:[/smoke_status$/,/_smoke(_detected)?$/],filter:e=>!/test|hush/.test(e.objectId),anyOfDomain:!1},co:{domains:["binary_sensor"],keys:["co_status"],deviceClasses:["carbon_monoxide","gas"],patterns:[/co_status$/,/carbon_monoxide/],filter:e=>!/test/.test(e.objectId)},heat:{domains:["binary_sensor"],keys:["heat_status"],deviceClasses:["heat"],patterns:[/heat_status$/]},smoke_state:{domains:["sensor"],keys:["smoke_status_sensor"],patterns:[/smoke_alarm_state$/]},co_state:{domains:["sensor"],keys:["co_status_sensor"],patterns:[/co_alarm_state$/]},hushed:{domains:["binary_sensor"],keys:["hushed_state"],patterns:[/alarm_hushed$/,/hushed/,/alarm_silenced$/],names:[/hush/i,/silenced/i]},online:{domains:["binary_sensor"],keys:["is_online"],deviceClasses:["connectivity"],patterns:[/_online$/]},battery:{domains:["sensor"],keys:["battery_level"],deviceClasses:["battery"],units:["%"],patterns:[/battery(_level)?$/]},battery_health:{domains:["binary_sensor"],keys:["battery_health_state"],deviceClasses:["battery"],patterns:[/battery_health$/,/battery_low$/,/low_battery$/]},line_power:{domains:["binary_sensor"],keys:["line_power_present"],deviceClasses:["power","plug"],patterns:[/line_power$/]},replace_by:{domains:["sensor"],keys:["replace_by_date_utc_secs"],deviceClasses:["date"],patterns:[/replace_by$/]},co_peak:{domains:["sensor"],keys:["co_previous_peak"],units:["ppm"],patterns:[/co_previous_peak$/,/_peak$/],names:[/peak/i]},co_level:{domains:["sensor"],deviceClasses:["carbon_monoxide"],units:["ppm"],patterns:[/carbon_monoxide_concentration$/,/co_level$/],filter:e=>!/peak/.test(e.objectId)&&e.reg?.translation_key!=="co_previous_peak"},manual_test:{domains:["sensor"],keys:["latest_manual_test_end_utc_secs"],patterns:[/last_manual_test$/]},removed:{domains:["binary_sensor"],keys:["removed_from_base"],patterns:[/removed_from_base$/]},pathlight:{domains:["switch"],keys:["night_light_enable"],patterns:[/_pathlight$/]},pathlight_always:{domains:["switch"],keys:["night_light_continuous"],patterns:[/pathlight_always_on$/]},nightly_promise:{domains:["switch"],keys:["ntp_green_led_enable"],patterns:[/nightly_promise$/]},heads_up:{domains:["switch"],keys:["heads_up_enable"],patterns:[/_heads_up$/]},steam_check:{domains:["switch"],keys:["steam_detection_enable"],patterns:[/steam_check$/]},brightness:{domains:["select"],keys:["night_light_brightness"],patterns:[/night_light_brightness$/]}};this.componentTests=[];this.timers=new Set}static getConfigElement(){return document.createElement("nest-protect-card-editor")}static getStubConfig(e){return x1(e,oV,t=>aV.test(`${t.model} ${t.modelId} ${t.name}`))}getCardSize(){return 7}demoFixture(){return rV({simulate:!0})}hasPower(){return!1}isOn(){return this.mode()!=="offline"}defaultDevice(e){return KL(e)[0]}afterResolve(e){if(this.componentTests=[],!!this.deviceId)for(let t of Object.values(e.entities??{})){if(t.device_id!==this.deviceId||!t.translation_key||!e.states[t.entity_id])continue;let C=UL[t.translation_key];C&&this.componentTests.push({id:t.entity_id,what:C})}}extraWatched(){return this.componentTests.map(e=>e.id)}disconnectedCallback(){super.disconnectedCallback();for(let e of this.timers)clearTimeout(e);this.timers.clear()}later(e){let t=setTimeout(()=>{this.timers.delete(t),this.bump()},e);this.timers.add(t)}willUpdate(e){super.willUpdate(e),this.trackGuidedTest(),this.trackClearing(),this.trackOffline()}trackOffline(){let e=this.offlineSince(),t=e===void 0?void 0:e+iV;t!==this.offlineDue&&(this.offlineDue=t,t!==void 0&&t>Date.now()&&this.later(t-Date.now()+100))}trackClearing(){if(!this.ent("smoke")||this.offline()){this.lastTop=void 0;return}let e=this.mode(),t=e==="emergency"?"emergency":e==="heads_up"?"warning":e==="testing"?"testing":"ok",C=this.lastTop;this.lastTop={level:t,hazard:this.hazards()[0]},C&&(C.level==="emergency"||C.level==="warning")&&t==="ok"&&C.hazard?(this.cleared={hazard:C.hazard,level:C.level,until:Date.now()+VV},this.later(VV+100)):t!=="ok"&&(this.cleared=void 0)}clearing(){let e=this.cleared;return e&&Date.now()<e.until?e:void 0}level(e){let t=this.st(e==="smoke"?"smoke_state":"co_state");return t&&WL.includes(t)?t:this.st(e)==="on"?"emergency":"ok"}levels(){return{smoke:this.level("smoke"),co:this.level("co"),heat:this.st("heat")==="on"?"emergency":"ok"}}offline(){let e=this.ent("smoke");return n1(e)?this.st("online")==="off":!0}offlineSince(){if(!n1(this.ent("smoke"))||this.st("online")!=="off")return;let e=Date.parse(this.ent("online")?.last_changed??"");return Number.isFinite(e)?e:void 0}mode(){if(!this.ent("smoke")||this.offline())return"offline";let e=Math.max(...Object.values(this.levels()).map(t=>GL[t]));return e===3?"emergency":e===2?"heads_up":e===1?"testing":"standby"}hazards(){let e=this.levels(),t=this.mode(),C=t==="emergency"?"emergency":t==="heads_up"?"warning":t==="testing"?"testing":void 0;return C?["co","smoke","heat"].filter(V=>e[V]===C):[]}hushed(){return this.st("hushed")==="on"}wired(){let e=this.deviceId?this.h?.devices?.[this.deviceId]:void 0;return e?.hw_version?e.hw_version.toLowerCase()==="wired":!!this.ent("line_power")}batteryLow(){if(this.st("battery_health")==="on")return!0;let e=this.num("battery");return e!==void 0&&e<=15}replaceBy(){let e=this.st("replace_by");if(!e||!/^\d{4}-\d{2}-\d{2}/.test(e))return;let[t,C,V]=e.slice(0,10).split("-").map(Number);return new Date(t,C-1,V)}failedTests(){let e=this.h;return this.componentTests.filter(t=>e?.states[t.id]?.state==="on").map(t=>t.what)}needsAttention(){if(this.batteryLow()||this.failedTests().length)return!0;let e=this.replaceBy();if(e&&e.getTime()-Date.now()<Ce*864e5)return!0;let t=this.offlineSince();return t!==void 0&&Date.now()-t>=iV}deviceNames(){let e=this.h,t=this.deviceId?e?.devices?.[this.deviceId]:void 0,C=t?.name_by_user||t?.name||"",V=/^(.*?)\s*\(([^)]+)\)\s*$/.exec(C);return V?{label:V[2].trim(),before:V[1].trim()}:{label:(t?.area_id?e?.areas?.[t.area_id]?.name:void 0)||C.replace(/nest protect/i,"").trim()||"here"}}room(){return this.deviceNames().label}spokenRoom(){let e=this.deviceNames();return e.before&&!/nest protect/i.test(e.before)?e.before:e.label}hazardName(e,t=!1){return e==="co"?t?"carbon monoxide":"CO":e==="smoke"?"smoke":"heat"}monthYear(e){try{return e.toLocaleDateString(this.h?.locale?.language||void 0,{month:"short",year:"numeric"})}catch{return`${e.getMonth()+1}/${e.getFullYear()}`}}clock(e){try{return new Date(e).toLocaleTimeString(this.h?.locale?.language||void 0,{hour:"numeric",minute:"2-digit"})}catch{return new Date(e).toTimeString().slice(0,5)}}trackGuidedTest(){let e=this.guided;if(!e)return;let t=Date.now();if(e.done){t-(e.at??t)>te&&(this.guided=void 0);return}let C=Object.values(this.levels()).includes("testing"),V=this.st("manual_test");C&&!e.seen&&(e.seen=t),e.seen&&!C||V&&this.testMark!==void 0&&V!==this.testMark&&Date.parse(V)>e.start?(e.done="pass",e.at=t,this.later(te+100)):!e.seen&&t-e.start>HV&&(e.done="timeout",e.at=t,this.later(te+100))}guidedRunning(){return!!this.guided&&!this.guided.done}guidedTest(){this.guidedRunning()?this.guided=void 0:(this.guided={start:Date.now()},this.testMark=this.st("manual_test")??"",this.later(HV+200)),this.bump()}ring(){let e=this.mode();return e==="emergency"?{color:"red",pattern:"pulse",period:1.6}:e==="heads_up"?{color:"yellow",pattern:"pulse",period:2.4}:e==="testing"?{color:"blue",pattern:"pulse",period:2}:e==="standby"&&this.clearing()?{color:"green",pattern:"pulse",period:2.4}:(e==="standby"||this.offlineSince()!==void 0)&&this.needsAttention()?{color:"yellow",pattern:"pulse",period:4,level:.85}:{color:"white",pattern:"off"}}statusText(){if(!this.ent("smoke"))return"Not found";let e=this.mode(),C=this.hazards().map(i=>this.hazardName(i)).join(" and ");switch(e){case"offline":return this.st("smoke")==="unknown"?"Waiting for the first report":"Offline";case"emergency":return`Emergency \xB7 ${C}${this.hushed()?" \xB7 hushed":""}`;case"heads_up":return`Heads-Up \xB7 ${C}${this.hushed()?" \xB7 hushed":""}`;case"testing":return"Testing"}if(this.guidedRunning())return"Test \xB7 waiting for the Protect";let V=[this.needsAttention()?"Needs attention":"All clear"];return this.ent("line_power")&&V.push(this.st("line_power")==="off"?"on batteries":"wired"),V.join(" \xB7 ")}alerts(){let e=[];if(!this.ent("smoke"))return e;let t=this.mode(),C=this.room(),V=this.hazards(),i=this.num("co_peak"),o=this.num("co_level"),a=i?` (peak ${this.fmt(i)}\xA0ppm)`:o?` (${this.fmt(o)}\xA0ppm now)`:"";t==="emergency"?(V.includes("co")&&e.push({icon:x4,tone:"error",text:`Emergency: carbon monoxide in the ${C}${a}. Get everyone into fresh air and call the fire department; don't go back in until it's checked.`}),(V.includes("smoke")||V.includes("heat"))&&e.push({icon:V.includes("smoke")?w6:r5,tone:"error",text:`Emergency: ${V.includes("smoke")?"smoke":"heat"} in the ${C}. If there's a fire, get everyone out and call the fire department from outside.`})):t==="heads_up"?e.push({icon:V.includes("co")?x4:w6,tone:"warn",text:V.includes("co")?`Heads-Up: carbon monoxide is building up in the ${C}. Open windows, turn off fuel-burning appliances and get fresh air.`:`Heads-Up: there's smoke in the ${C}, not yet at alarm level. Find what's causing it. Pressing the Protect's button hushes a Heads-Up.`}):t==="testing"?e.push({icon:_1,tone:"info",text:this.guidedRunning()?"Test received: the Protect is running its Safety Checkup. The horn sounds, and every Protect in the home speaks.":"The Protect is running a manual test (Safety Checkup)."}):t==="offline"&&e.push({icon:K0,tone:"warn",text:"The Protect isn't reporting to Nest, so this card can't see it. It still detects and sounds on its own; after 48 hours without the internet it glows yellow."}),this.hushed()&&(t==="emergency"||t==="heads_up")&&e.push({icon:b5,tone:"info",text:t==="emergency"?"Hushed: the horn is silenced and the ring keeps pulsing red. It sounds again if the smoke or CO gets worse.":"Hushed: the Heads-Up is silenced and the ring keeps pulsing yellow. The alarm still sounds if levels reach an emergency."});let L=this.guided;if(L&&t!=="testing"&&t!=="emergency"&&(L.done?L.done==="pass"?e.push({icon:_1,tone:"info",text:`Test passed at ${this.clock(L.at??Date.now())}: the Protect reported its test to Home Assistant.`}):e.push({icon:l1,tone:"warn",text:"No test reached Home Assistant. If the Protect tested, check its Wi-Fi; if it didn't, check its batteries and power."}):e.push({icon:c6,tone:"info",text:'Press the button on the Protect, and press it again when it says "Press to test". The card waits up to 2\xA0minutes for the test.'})),this.wired()&&this.st("line_power")==="off"&&e.push({icon:U0,tone:"warn",text:"No line power: the Protect is running on its backup batteries."}),this.batteryLow()){let M=this.num("battery");e.push({icon:v2,tone:"warn",text:`Batteries low${M!==void 0?` (${this.fmt(M)}\xA0%)`:""}. Replace them soon with ${this.wired()?"3":"6"} Energizer Ultimate Lithium AA (L91), the only ones Google approves.`})}this.st("removed")==="on"&&e.push({icon:l1,tone:"warn",text:"The Protect is off its mounting plate."});let n=this.failedTests();n.length&&e.push({icon:l1,tone:"warn",text:`Self-test problem: ${n.join(", ")}.`});let s=this.replaceBy();if(s){let M=(s.getTime()-Date.now())/864e5;M<0?e.push({icon:x5,tone:"error",text:`Expired ${this.monthYear(s)}, 10 years after it was made. It chirps twice a minute until you replace it.`}):M<Ce&&e.push({icon:x5,tone:"warn",text:`Replace the Protect by ${this.monthYear(s)}, 10 years after it was made.`})}return e}stats(){let e=[],t=this.levels(),C=this.mode()==="offline",V={ok:"OK",testing:"Testing",warning:"Heads-Up",emergency:"Emergency"},i=a=>a==="emergency"?"error":a==="warning"?"warn":a==="ok"?"good":void 0;if(e.push({key:"smoke",icon:_6,label:"Smoke",value:C?"\u2014":V[t.smoke],sub:this.ent("steam_check")?`Steam Check ${this.st("steam_check")==="on"?"on":"off"}`:void 0,tone:C?void 0:i(t.smoke),entity:this.eid("smoke_state")??this.eid("smoke")}),this.ent("co")){let a=this.num("co_peak"),L=this.num("co_level"),n=[L!==void 0?`${this.fmt(L)}\xA0ppm now`:"",a!==void 0?`Peak ${this.fmt(a)}\xA0ppm`:""].filter(Boolean);e.push({key:"co",icon:x4,label:"CO",value:C?"\u2014":V[t.co],sub:n.length?n.join(" \xB7 "):void 0,tone:C?void 0:i(t.co),entity:this.eid("co_state")??this.eid("co")})}if(this.ent("battery")||this.ent("battery_health")){let a=this.num("battery"),L=this.batteryLow();e.push({key:"battery",icon:L?v2:z0,label:"Battery",value:a!==void 0?this.fmt(a):L?"Low":"OK",unit:a!==void 0?"%":void 0,sub:this.st("battery_health")==="on"?"Replace soon":this.wired()?"3 \xD7 AA backup":"6 \xD7 AA",tone:L?"warn":void 0,entity:this.eid("battery")??this.eid("battery_health")})}if(this.ent("line_power")){let a=this.st("line_power")!=="off";e.push({key:"power",icon:a?V5:U0,label:"Power",value:a?"Wired":"Batteries",sub:a?"120\xA0V":"No line power",tone:a?void 0:"warn",entity:this.eid("line_power")})}let o=this.replaceBy();if(o){let a=(o.getTime()-Date.now())/864e5;e.push({key:"life",icon:x5,label:"Replace by",value:this.monthYear(o),sub:"10-year life",tone:a<0?"error":a<Ce?"warn":void 0,entity:this.eid("replace_by")})}return e}view(){let e=this.mode(),t=this.levels(),C=e==="offline"?0:t.smoke==="emergency"?1:t.smoke==="warning"?.45:0,V=!this.wired()||e==="offline"?void 0:this.st("line_power")==="off"?"battery":"on";return{ring:this.ring(),power:V,smoke:C,heat:t.heat==="emergency"?1:0,dark:this.dark}}renderStage(){return eV(this.view(),this.uid)}renderOverlay(){if(!this.ent("smoke"))return y;let e=this.mode(),t=this.hazards(),C=this.levels(),V=this.room(),i=e==="standby"&&this.needsAttention(),o=e==="emergency"?"Emergency":e==="heads_up"?"Heads-Up":e==="testing"?"Testing":e==="offline"?"Offline":i?"Needs attention":"All clear",a=e==="emergency"?"alarm":e==="heads_up"||i?"warn":e==="offline"?"dim":"",L={ok:"OK",testing:"testing",warning:"Heads-Up",emergency:"alarm"},n=e==="offline"?"No reports":`Smoke ${L[C.smoke]} \xB7 CO ${L[C.co]}`,s=this.spokenRoom().toLowerCase(),M=qL.has(s)?` in the ${s}`:"",l=h=>h==="co"?"carbon monoxide":h==="smoke"?"smoke":"heat",p=e==="standby"?this.clearing():void 0,m,u;(e==="emergency"||e==="heads_up")&&this.hushed()?m=`${t[0]==="co"?"Carbon monoxide":"Smoke"} alarm silenced.`:e==="emergency"?m=`Emergency. There's ${l(t[0])}${M}.${t[0]==="co"?" Move to fresh air.":""}`:e==="heads_up"?m=`Heads-Up. There's ${l(t[0])}${M}.${t[0]==="smoke"?" The alarm may sound.":""}`:e==="testing"?u="Safety Checkup \xB7 the horn sounds":p?.level==="emergency"&&(m=`The ${p.hazard==="co"?"carbon monoxide":"smoke"} alarm is over${M}.`);let f=e==="emergency"&&!this.hushed()||e==="testing";return x`<div class="hero left">
        <div class="big ${a}">${o}</div>
        <div class="cap">${V}</div>
        <div class="cap2">${n}</div>
      </div>
      ${m||u?x`<div class="np-voice ${f?"alarm":""} ${t[0]==="co"?"co":""}">
            ${F(f?i5:lt)}<span
              >${m?x`<q>${m}</q>`:u}${e==="emergency"&&f?x`<br />Horn · 85 dB`:y}</span
            >
          </div>`:y}`}renderControls(){let e=(i,o,a,L)=>{let n=this.ent(i);if(!n)return y;let s=this.pending(i,n.state==="on");return x`<button class="chip ${s?"on":""}" title=${L} ?disabled=${!n1(n)} @click=${()=>this.toggle(i,!s)}>
        ${F(a)} ${o} <span class="state">${s?"On":"Off"}</span>
      </button>`},t=this.guidedRunning(),C=this.st("pathlight")==="on",V=[{value:"low",label:"Low"},{value:"medium",label:"Medium"},{value:"high",label:"High"}];return x`<div class="chips">
        ${e("pathlight","Pathlight",ft,"A soft white light when you walk under the Protect in the dark (for 5 s, or 10 s on a wired Protect)")}
        ${C?e("pathlight_always","Always on",K3,"Wired Protects: keep the Pathlight on whenever the room is dark"):y}
        ${e("nightly_promise","Nightly Promise",v4,"A brief green glow when you turn the lights off: batteries, sensors and Wi-Fi are fine (yellow if something needs attention)")}
        ${e("heads_up","Heads-Up",_6,"A spoken early warning when smoke or CO starts to rise, before the alarm")}
        ${e("steam_check","Steam Check",gt,"Uses the humidity sensor to tell steam from smoke")}
        <button class="chip ${t?"on":""}" title="Watch for the Protect's test while you press its button twice" @click=${()=>this.guidedTest()}>
          ${F(c6)} ${t?"Cancel test":"Test"}
          ${t?x`<span class="state">${this.guided?.seen?"Testing":"Waiting"}</span>`:y}
        </button>
      </div>
      ${this.ent("brightness")&&C?x`<div class="row">
            <div class="row-head"><span>Pathlight brightness</span></div>
            <aa-segmented
              .options=${V}
              .value=${this.pending("brightness",this.st("brightness")??"")}
              label="Pathlight brightness"
              @value-changed=${i=>this.setBrightness(i.detail.value)}
            ></aa-segmented>
          </div>`:y}`}toggle(e,t){let C=this.eid(e);C&&(this.setPending(e,t),this.call("switch",t?"turn_on":"turn_off",{entity_id:C}))}setBrightness(e){let t=this.eid("brightness");t&&(this.setPending("brightness",e),this.call("select","select_option",{entity_id:t,option:e}))}};W7.styles=[o1,s1,z`${v1(tV)}`,z`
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
    `];var q7=345.4/2,LV={w:[77.0377,.0378772,-761503e-9,-968379e-12,610956e-14],ct:.00134897,cb1:.233351,cb2:482195e-9,e:7.84395,rt:12.98,rb:13.02};var W5=[149.6066,-.8511,-8.9439,-.5739,.1796],h9=[134.886,9.8642,-14.6397,-1.5155,1.1696];function nV(H){let r=H/100;return W5[0]+r*(W5[1]+r*(W5[2]+r*(W5[3]+r*W5[4])))}var W2={x0:1.5,slope:.53,y0:-32,soft:8,fold:.65};var re={white:{name:"White glass",rgb:[.87,.875,.885],metal:0},midnight_silver:{name:"Midnight Silver Metallic",rgb:[.06,.06,.072],metal:.7},deep_blue:{name:"Deep Blue Metallic",rgb:[.005,.034,.17],metal:.6},red:{name:"Red Multi-Coat",rgb:[.43,.009,.016],metal:.15},black:{name:"Solid Black",rgb:[.017,.017,.02],metal:0}};function sV(H){let r=String(H??"").toLowerCase().replace(/[^a-z]+/g,"");if(!r)return"white";for(let[e,t]of Object.entries(re))if(r===e.replace(/_/g,"")||r===t.name.toLowerCase().replace(/[^a-z]+/g,""))return e;return/silver|grey|gray/.test(r)?"midnight_silver":/blue/.test(r)?"deep_blue":/red/.test(r)?"red":/black/.test(r)?"black":"white"}var f9={t:4.5,rim:2.4},U7={halfW:62,inset:2.5,sy:140.4,sa:108,sb:56.5,bot0:-145.26,botK:-.1903},G2={y:-77,z:60,ry:46,rz:27.5,egg:.16,depth:70},He={y:-92,z:60},Ve={y:-50,z:60},U2={x:1,top:-42.9,bottom:-136.1,w:1.5,leds:[-50.2,-71.5,-91.4,-111.3,-131.1]},_2={y:90.4,x:[-33.96,-16.56,0,16.9,33.63],w:7.7,h:7.1,stroke:1.45},ie=6.7,MV=[0,U7.bot0+U7.botK*108,108],oe=0,ae=-q7-1143,G7=H=>{let r=Math.hypot(H[0],H[1],H[2]);return[H[0]/r,H[1]/r,H[2]/r]},Y=(()=>{let H=(c,b,S)=>[c[0]+b[0]*S,c[1]+b[1]*S,c[2]+b[2]*S],r=[U7.halfW,-97.7,50],e=G7([.8345,-.545,-.0815]),t=[-.5511,-.8256,-.1212],C=t[0]*e[0]+t[1]*e[1]+t[2]*e[2],V=G7(H(t,e,-C)),i=[e[1]*V[2]-e[2]*V[1],e[2]*V[0]-e[0]*V[2],e[0]*V[1]-e[1]*V[0]],o=48.8,a=.0094,L=95.4,n=5,s=25.5,M=20.1,l=17,p=.847,m=10.2,u={p:r,t:e,n:V},f={p:H(r,e,o),t:e,n:V},h=c=>{let b=a*c,S=Math.cos(b),Z=Math.sin(b);return{p:H(H(f.p,f.t,Z/a),f.n,(1-S)/a),t:G7(H([f.t[0]*S,f.t[1]*S,f.t[2]*S],f.n,Z)),n:G7(H([f.n[0]*S,f.n[1]*S,f.n[2]*S],f.t,-Z))}},v=h(L-o),A=c=>c<=o?{p:H(r,e,c),t:e,n:V}:c<=L?h(c-o):{p:H(v.p,v.t,c-L),t:v.t,n:v.n};return{p0:r,t:e,n:V,b:i,k:a,bendAt:o,start:u,bend:f,seam:v,body:L,shoulder:n,boot:s,end:L+n+s,r0:M,r1:l,shoulderIn:p,bootEnd:m,at:A}})(),jL=(()=>{let H=Y.at(Y.end-8),r=H.p,e=H.t,t=[r];for(let C=1;r[1]>-640;C++)e=G7([e[0]*(1-7e-4),e[1]*(1-7e-4)-7e-4,e[2]*(1-7e-4)]),r=[r[0]+e[0],r[1]+e[1],r[2]+e[2]],C%25===0&&t.push(r);return t.push(r),t})(),Le=[_0([MV,[0,-260,110],[-2,-420,108],[-6,-640,104]]),_0(jL)],ne=[_0([MV,[0,-220,112],[6,-330,130],[30,-470,190],[80,-620,300],[150,-760,470]])],X1=[440,360],K7=Q1({target:[55,-75,75],azimuth:0,elevation:2,distance:2200,scale:.62,at:[300,170]}),Up={front:{w:600,h:1102,cam:Q1({target:[0,0,0],azimuth:0,elevation:0,distance:1/0,scale:2.966,at:[316,548.5]})},cover:{w:1872,h:1500,cam:Q1({target:[0,-20,75],azimuth:35.01,elevation:-1.32,roll:.1,distance:790,scale:1.908,at:[913.2,423.4]})}};var QL=H=>Z0(K7,H),w2=H=>H.toFixed(2),YL=U2.leds.map(H=>{let r=i=>QL([U2.x,i,nV(i)+.4]),e=r(H),t=r(H+5),C=r(H-5),V=Math.hypot(t[0]-C[0],t[1]-C[1]);return{x:e[0],y:e[1],angle:Math.atan2(C[1]-t[1],C[0]-t[0])*180/Math.PI,perMm:V/10}}),h3={g:["#eafff0","#3cff8a"],b:["#e8f0ff","#4d7dff"],r:["#ffe9e4","#ff3d2e"]};function XL(H){switch(H){case"standby":return[[0,"g"]];case"charging":return[0,1,2,3,4].map(r=>[r,"g"]);case"waiting":case"connecting":return[[2,"b"]];case"fault":return[[0,"r"]];case"startup":return[[0,"r"],[1,"g"],[2,"b"],[3,"g"],[4,"g"]];default:return[]}}function lV(H,r,e){let t=a=>`${r}-${a}`,C=a=>`url(#${t(a)})`,V=`0 0 ${X1[0]} ${X1[1]}`,i=XL(H.light),o=H.dark?1:.7;return x`<canvas class="wc-back"></canvas>
    <canvas class="wc-obj"></canvas>
    <canvas class="wc-prev" style="opacity:0"></canvas>
    <svg class="wc-top ${H.dark?"wc-dark":""}" viewBox=${V} preserveAspectRatio="xMidYMid meet" role="img"
      aria-label="Tesla Universal Wall Connector on a garage wall">
      <defs>
        ${Object.keys(h3).map(a=>g`<radialGradient id=${t(`glow-${a}`)} cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stop-color=${h3[a][1]} stop-opacity=${(.85*o).toFixed(2)} />
              <stop offset="0.35" stop-color=${h3[a][1]} stop-opacity=${(.32*o).toFixed(2)} />
              <stop offset="1" stop-color=${h3[a][1]} stop-opacity="0" />
            </radialGradient>`)}
      </defs>
      <g class="wc-bar wc-${H.light}">
        ${i.map(([a,L])=>{let n=YL[a],s=(a===0?7:5)*n.perMm;return g`<g class="wc-led" style=${`--wc-i:${a}`} transform=${`translate(${w2(n.x)} ${w2(n.y)}) rotate(${w2(n.angle)})`}>
            <ellipse rx=${w2(s*2.6)} ry=${w2(7.5*n.perMm)} fill=${C(`glow-${L}`)} />
            <line x1=${w2(-s)} x2=${w2(s)} stroke=${h3[L][1]} stroke-width=${w2(2.2*n.perMm)} stroke-linecap="round" opacity="0.9" />
            <line x1=${w2(-s*.92)} x2=${w2(s*.92)} stroke=${h3[L][0]} stroke-width=${w2(.9*n.perMm)} stroke-linecap="round" />
          </g>`})}
      </g>
      ${e?g``:g`<text x=${X1[0]/2} y=${X1[1]/2} text-anchor="middle" font-size="12" fill="currentColor" opacity="0.6">3D view needs WebGL</text>`}
    </svg>`}var dV=`
  /* Drawn over the glass as it is (not screened): on the white face the LED tints it, as in photos. */
  /* Charging streams upward: each green brightens in turn from the bottom (position 4) to the top (0). */
  .wc-charging .wc-led { animation: wc-stream 1.8s linear infinite; animation-delay: calc((var(--wc-i) + 1) * -0.36s); }
  .wc-connecting .wc-led { animation: wc-breathe 3s ease-in-out infinite; }
  @keyframes wc-stream { 0%, 100% { opacity: 0.35; } 20% { opacity: 1; } 55% { opacity: 0.35; } }
  @keyframes wc-breathe { 0%, 100% { opacity: 0.15; } 50% { opacity: 1; } }
`;var JL=["uOrigin","uStep","uH","uEye","uRight","uUp","uBack","uFocal","uScale","uCenter"],v9=`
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
`,en=`
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`,f3=class{constructor(r,e,t){this.name=r;this.frag=e;this.uniforms=t;this.broken=!1;this.listeners=new Set}onRestore(r){return this.listeners.add(r),()=>this.listeners.delete(r)}available(){return!!this.context()}compile(r,e,t){let C=r.createShader(e);if(r.shaderSource(C,t),r.compileShader(C),!r.getShaderParameter(C,r.COMPILE_STATUS)&&!r.isContextLost())throw new Error(`${this.name} shader: ${r.getShaderInfoLog(C)}`);return C}setup(r){let e=r.getContext("webgl",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,preserveDrawingBuffer:!1,powerPreference:"default"});if(!e)return;let t=e.createProgram();if(e.attachShader(t,this.compile(e,e.VERTEX_SHADER,en)),e.attachShader(t,this.compile(e,e.FRAGMENT_SHADER,this.frag())),e.bindAttribLocation(t,0,"aPos"),e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS)&&!e.isContextLost())throw new Error(`${this.name} shader link: ${e.getProgramInfoLog(t)}`);e.useProgram(t);let C=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,C),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let V={};for(let i of[...JL,...this.uniforms])V[i]=e.getUniformLocation(t,i);return{gl:e,canvas:r,u:V}}context(){if(this.ctx||this.broken)return this.ctx;if(typeof document>"u")return;let r=document.createElement("canvas");r.width=64,r.height=64;try{this.ctx=this.setup(r)}catch(e){console.warn(e),this.ctx=void 0}if(!this.ctx){this.broken=!0;return}return r.addEventListener("webglcontextlost",e=>{e.preventDefault(),this.ctx=void 0}),r.addEventListener("webglcontextrestored",()=>{try{this.ctx=this.setup(r)}catch{this.ctx=void 0}if(this.ctx)for(let e of this.listeners)e()}),this.ctx}draw(r,e,t,C,V,i,o=!0){let a=this.context();if(!a)return!1;let{gl:L,canvas:n,u:s}=a;if(L.isContextLost())return!1;let M=Math.max(1,Math.round(t.w*C)),l=Math.max(1,Math.round(t.h*C));return(n.width<M||n.height<l)&&(n.width=Math.max(n.width,M),n.height=Math.max(n.height,l)),L.viewport(0,0,M,l),L.uniform2f(s.uOrigin,t.x,t.y),L.uniform2f(s.uStep,t.w/M,t.h/l),L.uniform1f(s.uH,l),L.uniform3fv(s.uEye,r.eye),L.uniform3fv(s.uRight,r.right),L.uniform3fv(s.uUp,r.up),L.uniform3fv(s.uBack,r.back),L.uniform1f(s.uFocal,r.focal),L.uniform1f(s.uScale,r.scale),L.uniform2f(s.uCenter,r.cx,r.cy),e(L,s),L.clearColor(0,0,0,0),L.clear(L.COLOR_BUFFER_BIT),L.drawArrays(L.TRIANGLES,0,3),V.save(),V.imageSmoothingEnabled=!0,V.imageSmoothingQuality="high",o&&V.clearRect(i.x,i.y,i.w,i.h),V.drawImage(n,0,n.height-l,M,l,i.x,i.y,i.w,i.h),V.restore(),!0}};var L2=LV,a2=U7,j7=(H,r)=>H.reduceRight((e,t,C)=>C===H.length-1?d(t):`(${d(t)} + ${r} * ${e})`,""),se=(H,r)=>j7(H.slice(1).map((e,t)=>e*(t+1)),r),pV=L2.w.map((H,r)=>H*100**r),tn=()=>`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
${v9}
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
  return ${j7(pV,"t")};
}
float halfWd(float y) {
  float t = y * 0.01;
  return (${se(pV,"t")}) * 0.01;
}
/** Distance to the faceplate's outline seen from the front (negative inside). */
float outline2(vec2 p) {
  float ax = abs(p.x);
  float w = halfW(p.y);
  float dw = halfWd(p.y);
  float ds = (ax - w) / sqrt(1.0 + dw * dw);
  float dt = (p.y - (${d(q7)} - ${d(L2.ct)} * p.x * p.x)) / sqrt(1.0 + ${d(4*L2.ct*L2.ct)} * p.x * p.x);
  float q = sqrt(p.x * p.x + ${d(L2.e*L2.e)});
  float yb = ${d(-q7)} + ${d(L2.cb1)} * (q - ${d(L2.e)}) + ${d(L2.cb2)} * p.x * p.x;
  float sb = ${d(L2.cb1)} * p.x / q + ${d(2*L2.cb2)} * p.x;
  float db = (yb - p.y) / sqrt(1.0 + sb * sb);
  return rinter(rinter(ds, dt, ${d(L2.rt)}), db, ${d(L2.rb)});
}
float creaseX(float y) {
  float s = y - ${d(W2.y0)};
  return ${d(W2.x0)} + ${d(W2.slope/2)} * (s + sqrt(s * s + ${d(W2.soft*W2.soft)}));
}
/**
 * The front surface: (z, dz/dx, dz/dy). Down the middle it follows the side
 * view; across, it is flat and rolls back toward the edges (u\u2074) to where the
 * faceplate meets the body; right of the crease it turns back sooner.
 */
vec3 front(vec2 p) {
  float t = p.y * 0.01;
  float zc = ${j7(W5,"t")};
  float dzc = (${se(W5,"t")}) * 0.01;
  float zb = ${j7(h9,"t")};
  float dzb = (${se(h9,"t")}) * 0.01;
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
    float fa = gc + (1.0 - gc) * (${d(W2.fold)} * s + ${d(1-W2.fold)} * s * s);
    float dfa = (1.0 - gc) * (${d(W2.fold)} + ${d(2*(1-W2.fold))} * s) / (w - xc);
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
  float zb = ${j7(h9,"t")};
  float dBk = (zb - ${d(f9.t)} - p.z) * 0.95;
  return max(rinter(dO, dF, ${d(f9.rim)}), dBk);
}

/** The dock's egg-shaped opening in its (z, y) plane, grown by grow mm. */
float dockEgg(vec2 zy, float grow) {
  float dy = zy.y - ${d(G2.y)};
  float rz = ${d(G2.rz)} * (1.0 - ${d(G2.egg)} * clamp(dy / ${d(G2.ry)}, -1.0, 1.0)) + grow;
  return sdEll(vec2(zy.x - ${d(G2.z)}, dy), vec2(rz, ${d(G2.ry)} + grow));
}
// ---- the body --------------------------------------------------------------------------------------
float mapBody(vec3 p, vec3 fr) {
  float n = sqrt(1.0 + fr.y * fr.y + fr.z * fr.z);
  float dF = (p.z - (fr.x - ${d(f9.t-.6)})) / n;
  float dO = max(outline2(p.xy) + ${d(a2.inset)}, abs(p.x) - ${d(a2.halfW)});
  float dBot = (${d(a2.bot0)} + ${d(a2.botK)} * p.z - p.y) / ${d(Math.hypot(1,a2.botK))};
  float d = max(max(dO, dF), max(-p.z, dBot));
  // the scooped top: outside the ellipse round the cable's saddle
  d = rinter(d, -sdEll(vec2(p.z, p.y - ${d(a2.sy)}), vec2(${d(a2.sa)}, ${d(a2.sb)})), 4.0);
  // the dock: an egg-shaped tunnel into the right side, wider below its middle
  float dock = max(dockEgg(p.zy, 0.0), ${d(a2.halfW-G2.depth)} - p.x);
  return smax(d, -dock, 3.0);
}

// ---- the handle (docked) and the J1772 adapter ------------------------------------------------------
const vec3 H_P0 = ${P1(Y.p0)};
const vec3 H_T = ${P1(Y.t)};
const vec3 H_N = ${P1(Y.n)};
const vec3 H_B = ${P1(Y.b)};
const vec3 H_PJ = ${P1(Y.bend.p)};
const vec3 H_PS = ${P1(Y.seam.p)};
const vec3 H_TS = ${P1(Y.seam.t)};
const vec3 H_NS = ${P1(Y.seam.n)};
/**
 * Where p is along the handle (see model.ts): (s, up, across). s is the distance along the centre
 * line from where it leaves the side of the unit (negative inside the dock); up is toward the top,
 * the outside of the bend. Exact along each piece: straight from the nose to the bend, the bend
 * (an arc), and the boot.
 */
vec3 handleAt(vec3 p) {
  float across = dot(p - H_P0, H_B);
  vec3 q = p - H_PS;
  if (dot(q, H_TS) > 0.0) return vec3(${d(Y.body)} + dot(q, H_TS), -dot(q, H_NS), across);
  q = p - H_PJ;
  if (dot(q, H_T) > 0.0) {
    float qt = dot(q, H_T);
    float qn = dot(q, H_N) - ${d(1/Y.k)};
    return vec3(${d(Y.bendAt)} + atan(qt, -qn) * ${d(1/Y.k)}, length(vec2(qt, qn)) - ${d(1/Y.k)}, across);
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
  float r = ${d(Y.r0)} + ${d((Y.r1-Y.r0)/Y.body)} * clamp(s, 0.0, ${d(Y.body)});
  float u = clamp((s - ${d(Y.body)}) / ${d(Y.shoulder)}, 0.0, 1.0);
  r *= 1.0 - ${d(1-Y.shoulderIn)} * (1.0 - cos(u * 1.5708));
  float v = clamp((s - ${d(Y.body+Y.shoulder)}) / ${d(Y.boot)}, 0.0, 1.0);
  float e = ((-1.1 * v + 1.5) * v + 0.6) * v;
  r = mix(r, ${d(Y.bootEnd)}, e);
  return vec2(r, r * mix(0.95, 1.0, v));
}
/** The glossy panel along the top, in (s, distance across the surface from the top's middle line): negative inside. */
float handlePanel(float s, float w) {
  return sdBox2(vec2(s - ${d((Y.body-7-12)/2)}, w), vec2(${d((Y.body-7+12)/2-9)}, 3.5)) - 9.0;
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
  return max(rinter(d, h.x - ${d(Y.end)}, 0.8), -70.0 - h.x);
}
/**
 * The J1772 adapter, latched in the dock (Tesla's renders and studio photos): it fills the
 * egg-shaped tunnel, its back face set 7 mm into the opening (the hairline round it is drawn in its
 * shading), with its release button near the top. With the handle docked, the handle's nose goes in
 * through a collar standing a little proud of that face; with the handle out, the face shows the
 * NACS socket.
 */
float sdAdapterBody(vec3 p) {
  vec2 q = vec2(dockEgg(p.zy, 0.0), abs(p.x - ${d((a2.halfW-7+a2.halfW-G2.depth)/2)}) - ${d((G2.depth-7)/2)});
  return min(max(q.x, q.y), 0.0) + length(max(q + 2.0, 0.0)) - 2.0;
}
float sdAdapterButton(vec3 p) {
  return sdBox(p - vec3(${d(a2.halfW-6.6)}, ${d(Ve.y)}, ${d(Ve.z)}), vec3(0.4, 5.0, 10.0)) - 2.2;
}
float sdCollar(vec3 p, vec3 h) {
  float d = sdEll(h.yz, vec2(${d(Y.r0+2)}, ${d(Y.r0*.95+2)}));
  return max(rinter(d, p.x - ${d(a2.halfW-3.5)}, 1.0), -40.0 - h.x);
}
vec2 mapAdapter(vec3 p) {
  vec2 res = vec2(sdAdapterBody(p), M_ADAPTER);
  return opU(res, vec2(sdAdapterButton(p), M_BUTTON));
}
vec2 mapHandle(vec3 p) {
  vec3 h = handleAt(p);
  vec2 res = vec2(sdHandle(h), h.x > ${d(Y.body+Y.shoulder)} ? M_RELIEF : M_HANDLE);
  return opU(res, vec2(sdCollar(p, h), M_ADAPTER));
}

// ---- the cable --------------------------------------------------------------------------------------
${Le.map((H,r)=>p3(`cableW${r}`,H,ie)).join(`
`)}
${ne.map((H,r)=>p3(`cableP${r}`,H,ie)).join(`
`)}

float mapCable(vec3 p) {
  float d = 1e5;
  if (uPlugged > 0.5) {
${ne.map((H,r)=>`    if (cableP${r}Box(p) < d) d = min(d, cableP${r}(p));`).join(`
`)}
  } else {
${Le.map((H,r)=>`    if (cableW${r}Box(p) < d) d = min(d, cableW${r}(p));`).join(`
`)}
  }
  return d;
}

vec2 mapObj(vec3 p) {
  vec2 res = vec2(1e5, 0.0);
  float bb = sdBox(p - vec3(0.0, 0.0, 76.0), vec3(82.0, ${d(q7+3)}, 78.0));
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
  const float HW = ${d(_2.w/2)};
  const float HH = ${d(_2.h/2)};
  const float S = ${d(_2.stroke/2)};
  p.y -= ${d(_2.y)};
  float d = 1e5;
  vec2 q;
  // T: a top bar and a stem
  q = p - vec2(${d(_2.x[0])}, 0.0);
  d = min(d, sdBox2(q - vec2(0.0, HH - S), vec2(HW, S)));
  d = min(d, sdBox2(q - vec2(0.0, -S), vec2(S * 0.75, HH - S)));
  // E: three bars
  q = p - vec2(${d(_2.x[1])}, 0.0);
  d = min(d, sdBox2(q - vec2(0.0, HH - S), vec2(HW, S)));
  d = min(d, sdBox2(q, vec2(HW, S)));
  d = min(d, sdBox2(q + vec2(0.0, HH - S), vec2(HW, S)));
  // S: top bar, left drop, middle bar, right drop, bottom bar
  q = p - vec2(${d(_2.x[2])}, 0.0);
  d = min(d, sdBox2(q - vec2(0.0, HH - S), vec2(HW, S)));
  d = min(d, sdBox2(q - vec2(-HW + S, HH * 0.5), vec2(S, HH * 0.5)));
  d = min(d, sdBox2(q, vec2(HW, S)));
  d = min(d, sdBox2(q - vec2(HW - S, -HH * 0.5), vec2(S, HH * 0.5)));
  d = min(d, sdBox2(q + vec2(0.0, HH - S), vec2(HW, S)));
  // L: a stem and a foot
  q = p - vec2(${d(_2.x[3])}, 0.0);
  d = min(d, sdBox2(q - vec2(-HW + S, 0.0), vec2(S, HH)));
  d = min(d, sdBox2(q + vec2(0.0, HH - S), vec2(HW, S)));
  // A: a top bar over an arch (crossbar and two legs)
  q = p - vec2(${d(_2.x[4])}, 0.0);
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
      float slot = sdBox2(p.xy - vec2(${d(U2.x)}, ${d((U2.top+U2.bottom)/2)}), vec2(${d(U2.w/2)}, ${d((U2.top-U2.bottom)/2)})) - 0.4;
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
      float word = sdWordmark(vec2((h.x - 44.0) * 2.0, w * 2.0 + ${d(_2.y)})) * 0.5;
      float ink2 = (1.0 - smoothstep(-aa, aa, word)) * inP;
      mt.alb = mix(mt.alb, vec3(0.42, 0.43, 0.44), ink2);
      mt.rough = mix(mt.rough, 0.4, ink2);
      // a fine groove along each side, low down
      float groove = (1.0 - smoothstep(0.2, 0.2 + aa, abs(abs(a.x) - 1.95) * r.x)) * step(6.0, h.x) * (1.0 - step(${d(Y.body-10)}, h.x));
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
    float cs = 1.0 - smoothstep(0.2, 0.5 + aa, abs(h.x - ${d(Y.body+Y.shoulder)}));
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
        vec2 s = vec2(p.z - ${d(He.z)}, p.y - ${d(He.y)});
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
  float tF = rd.y < 0.0 ? (${d(ae)} - ro.y) / rd.y : 1e9;
  float tW = rd.z < 0.0 ? (${d(oe)} - ro.z) / rd.z : 1e9;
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
  float corner = isFloor ? p.z - ${d(oe)} : p.y - ${d(ae)};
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
`,Me=new f3("tesla",tn,["uDark","uLayer","uPlugged","uBare","uFace","uFaceMetal"]),x9=()=>Me.available(),mV=H=>Me.onRestore(H);function le(H,r,e,t,C,V,i,o=!0){return Me.draw(H,(a,L)=>{a.uniform1f(L.uDark,r.dark?1:0),a.uniform1f(L.uLayer,e==="backdrop"?0:e==="objects"?1:2),a.uniform1f(L.uPlugged,r.plugged?1:0),a.uniform1f(L.uBare,r.bare?1:0);let n=re[r.faceplate??"white"];a.uniform3fv(L.uFace,n.rgb),a.uniform1f(L.uFaceMetal,n.metal)},t,C,V,i,o)}var de=H=>H.getContext("2d"),g9=class{constructor(r){this.root=r;this.keys={back:"",obj:""};this.slow=!1}reset(){this.keys={back:"",obj:""}}canvases(){let r=this.root.querySelector("canvas.wc-back"),e=this.root.querySelector("canvas.wc-obj");return r&&e?[r,e]:void 0}density(r){let e=r.clientWidth;if(!e)return 0;let t=typeof window<"u"?Math.min(2.5,window.devicePixelRatio||1):1;return Math.max(.5,Math.min(3,e*t/X1[0]))}crossFade(r,e){let t=this.root.querySelector("canvas.wc-prev"),C=t&&de(t);!t||!C||(t.width=e.width,t.height=e.height,C.drawImage(r,0,0),C.drawImage(e,0,0),t.style.transition="none",t.style.opacity="1",t.offsetWidth,t.style.transition="opacity 0.7s ease",t.style.opacity="0")}paint(r,e,t=!1){if(!x9())return!1;let C=this.canvases();if(!C)return!0;let[V,i]=C,o=this.density(i);if(!o)return!0;let a=Math.round(X1[0]*o),L=Math.round(X1[1]*o);(i.width!==a||i.height!==L)&&(i.width=V.width=a,i.height=V.height=L,this.reset());let n=e==="final",s=r.plugged?1:0;t&&this.pose!==void 0&&s!==this.pose&&this.keys.obj&&this.crossFade(V,i),this.pose=s;let M=`${a}|${r.dark}|${s}|${e}`;if(M!==this.keys.back){let p=de(V);if(!p)return!0;let m=o*(n?.6:.4);le(K7,r,"backdrop",{x:0,y:0,w:X1[0],h:X1[1]},m,p,{x:0,y:0,w:a,h:L}),this.keys.back=M}let l=`${a}|${r.dark}|${s}|${r.faceplate??"white"}|${e}`;if(l!==this.keys.obj){let p=de(i);if(!p)return!0;let m=n&&!this.slow?Math.min(2,Math.sqrt(24e5/(a*L))):Math.min(1,1.6/o),u=performance.now();le(K7,r,"objects",{x:0,y:0,w:X1[0],h:X1[1]},o*m,p,{x:0,y:0,w:a,h:L}),n&&performance.now()-u>400&&(this.slow=!0),this.keys.obj=l}return!0}};var Cn="1734412-52-F",rn=(H="tesla_wall_connector")=>({status:`sensor.${H}_status`,connected:`binary_sensor.${H}_vehicle_connected`,contactor:`binary_sensor.${H}_contactor_closed`,power:`sensor.${H}_total_power`,session:`sensor.${H}_session_energy`,lifetime:`sensor.${H}_energy`,current:`sensor.${H}_vehicle_current`,gridV:`sensor.${H}_grid_voltage`,gridHz:`sensor.${H}_grid_frequency`,handleT:`sensor.${H}_handle_temperature`,pcbT:`sensor.${H}_pcb_temperature`,mcuT:`sensor.${H}_mcu_temperature`,ia:`sensor.${H}_phase_a_current`,ib:`sensor.${H}_phase_b_current`,ic:`sensor.${H}_phase_c_current`,va:`sensor.${H}_phase_a_voltage`,vb:`sensor.${H}_phase_b_voltage`,vc:`sensor.${H}_phase_c_voltage`,rssi:`sensor.${H}_wifi_rssi`}),Hn=["booting","not_connected","connected","ready","negotiating","error","charging_finished","waiting_car","charging_reduced","charging"];function cV(H={}){let r=rn(),e=v=>`Tesla Wall Connector ${v}`,t={entity_category:"diagnostic"},C={state_class:"measurement"},V=(v,A,c,b,S,Z=!0)=>({entity_id:v,state:b,attributes:{friendly_name:e(c),...S},reg:{translation_key:A,...Z?t:{}}}),i={device_class:"temperature",unit_of_measurement:"\xB0F",...C},o={device_class:"current",unit_of_measurement:"A",...C},a={device_class:"voltage",unit_of_measurement:"V",...C},L=[V(r.status,"status","Status","not_connected",{device_class:"enum",options:Hn},!1),{entity_id:r.connected,state:"off",attributes:{friendly_name:e("Vehicle connected"),device_class:"plug"},reg:{translation_key:"vehicle_connected",...t}},{entity_id:r.contactor,state:"off",attributes:{friendly_name:e("Contactor closed"),device_class:"battery_charging"},reg:{translation_key:"contactor_closed",...t}},V(r.power,"total_power_w","Total power","0.0",{device_class:"power",unit_of_measurement:"kW",...C},!1),V(r.session,"session_energy_wh","Session energy","18.62",{device_class:"energy",unit_of_measurement:"kWh",state_class:"total_increasing"},!1),V(r.lifetime,"energy_kwh","Lifetime energy","6417.85",{device_class:"energy",unit_of_measurement:"kWh",state_class:"total_increasing"},!1),V(r.current,"vehicle_current_a","Vehicle current","0.0",o),V(r.gridV,"grid_v","Grid voltage","242.1",a),V(r.gridHz,"grid_hz","Grid frequency","59.996",{device_class:"frequency",unit_of_measurement:"Hz",...C}),V(r.handleT,"handle_temp_c","Handle temperature","64.9",i),V(r.pcbT,"pcba_temp_c","PCB temperature","78.3",i),V(r.mcuT,"mcu_temp_c","MCU temperature","86.5",i),V(r.ia,"current_a_a","Phase A current","0.0",o),V(r.ib,"current_b_a","Phase B current","0.0",o),V(r.ic,"current_c_a","Phase C current","0.0",o),V(r.va,"voltage_a_v","Phase A voltage","121.2",a),V(r.vb,"voltage_b_v","Phase B voltage","120.9",a),V(r.vc,"voltage_c_v","Phase C voltage","0.0",a),V(r.rssi,"wifi_rssi","Wi-Fi RSSI","-58",{device_class:"signal_strength",unit_of_measurement:"dBm",...C})],n=[{dur:26,status:"not_connected",plugged:!1,amps:0},{dur:3,status:"connected",plugged:!0,amps:0},{dur:3,status:"negotiating",plugged:!0,amps:0},{dur:40,status:"charging",plugged:!0,amps:48},{dur:14,status:"charging_reduced",plugged:!0,amps:24},{dur:22,status:"charging_finished",plugged:!0,amps:0}],s=0,M=n[0].dur,l=0,p=18.62,m=6417.85,u=64.9,f=78.3,h=(v,A)=>{v.set(r.status,A.status),v.set(r.connected,A.plugged?"on":"off"),A.status==="connected"&&(p=0,v.set(r.session,"0.00"))};return{platform:"tesla_wall_connector",device:X("demo_tesla_wall_connector","Tesla","Wall Connector","Tesla Wall Connector",{model_id:H.partNumber??Cn,serial_number:"PGT23000000001",sw_version:"26.34.0",area_id:"garage"}),entities:L,tick(v,A){if(!H.simulate)return;M-=A,M<=0&&(s=(s+1)%n.length,M=n[s].dur,h(v,n[s]));let c=n[s];l+=Math.max(-8*A,Math.min(8*A,c.amps-l)),c.amps===0&&l<.4&&(l=0);let b=l>.05;v.set(r.contactor,b?"on":"off");let S=241.6+Math.sin(v.time/7)*.6-l*.035,Z=S*l/1e3;v.set(r.current,l.toFixed(1)),v.set(r.ia,l.toFixed(1)),v.set(r.ib,l.toFixed(1)),v.set(r.gridV,S.toFixed(1)),v.set(r.va,(S/2+.2).toFixed(1)),v.set(r.vb,(S/2-.2).toFixed(1)),v.set(r.power,Z.toFixed(2));let _=Z*A*60/3600;p+=_,m+=_,b&&(v.set(r.session,p.toFixed(2)),v.set(r.lifetime,m.toFixed(2)));let O=64.9+(l/48)**2*41;u+=(O-u)*Math.min(1,A/18);let P=78.3+(l/48)**2*30;f+=(P-f)*Math.min(1,A/25),v.set(r.handleT,u.toFixed(1)),v.set(r.pcbT,f.toFixed(1)),v.set(r.mcuT,(f+8.2).toFixed(1))}}}var Vn={booting:"booting",not_connected:"idle",connected:"connecting",ready:"plugged",negotiating:"connecting",error:"fault",charging_finished:"complete",waiting_car:"waiting",charging_reduced:"reduced",charging:"charging"},on={booting:"Booting",charging:"Charging",charging_finished:"Charging finished",charging_reduced:"Charging (reduced)",connected:"Vehicle connected",error:"Error",negotiating:"Negotiating connection",not_connected:"Vehicle not connected",ready:"Ready to charge",waiting_car:"Waiting for car"},AV=["tesla_wall_connector"],b9=["handle_temp","pcb_temp","mcu_temp"],G5={handle_temp:{hot:78,clear:58,name:"handle"},pcb_temp:{hot:100,clear:80,name:"PCB"},mcu_temp:{hot:85,clear:65,name:"MCU"}};function an(H){return H>=-60?{word:"strong",icon:Pt,weak:!1}:H>=-70?{word:"good",icon:Rt,weak:!1}:H>=-80?{word:"fair",icon:Tt,weak:!1}:{word:"weak",icon:Ot,weak:!0}}var uV=H=>H.charAt(0).toUpperCase()+H.slice(1);function hV(H){return/tesla/.test(H.manufacturer)||/wall connector/.test(`${H.model} ${H.name}`)||/^\d{7}-\d{2}-[a-z0-9]$/.test(H.modelId||H.model)}var Q7=class extends C1{constructor(){super(...arguments);this.primaryRole="status";this.viewBox=X1;this.defaultName="Tesla Universal Wall Connector";this.roleSpecs={status:{domains:["sensor"],keys:["status"],deviceClasses:["enum"],patterns:[/_status$/],filter:e=>!/code/.test(e.objectId)},connected:{domains:["binary_sensor"],keys:["vehicle_connected"],deviceClasses:["plug"],patterns:[/vehicle_connected$/]},contactor:{domains:["binary_sensor"],keys:["contactor_closed"],deviceClasses:["battery_charging"],patterns:[/contactor_closed$/]},power:{domains:["sensor"],keys:["total_power_w"],deviceClasses:["power"],units:["W","kW"],patterns:[/total_power$/,/_power$/]},session:{domains:["sensor"],keys:["session_energy_wh"],deviceClasses:["energy"],patterns:[/session_energy$/]},lifetime:{domains:["sensor"],keys:["energy_kwh"],deviceClasses:["energy"],patterns:[/_energy$/,/lifetime_energy$/],filter:e=>!/session/.test(e.objectId)},current:{domains:["sensor"],keys:["vehicle_current_a"],deviceClasses:["current"],units:["A"],patterns:[/vehicle_current$/]},grid_v:{domains:["sensor"],keys:["grid_v"],deviceClasses:["voltage"],units:["V"],patterns:[/grid_voltage$/]},grid_hz:{domains:["sensor"],keys:["grid_hz"],deviceClasses:["frequency"],patterns:[/grid_frequency$/]},handle_temp:{domains:["sensor"],keys:["handle_temp_c"],deviceClasses:["temperature"],patterns:[/handle_temperature$/]},pcb_temp:{domains:["sensor"],keys:["pcba_temp_c"],deviceClasses:["temperature"],patterns:[/pcb_temperature$/]},mcu_temp:{domains:["sensor"],keys:["mcu_temp_c"],deviceClasses:["temperature"],patterns:[/mcu_temperature$/]},rssi:{domains:["sensor"],keys:["wifi_rssi"],deviceClasses:["signal_strength"],patterns:[/wifi_rssi$/]}}}static getConfigElement(){return document.createElement("tesla-wall-connector-card-editor")}static getStubConfig(e){return x1(e,AV,hV)}getCardSize(){return 7}demoFixture(){return cV({simulate:!0})}hasPower(){return!1}isOn(){let e=this.mode();return e==="charging"||e==="reduced"}defaultDevice(e){return K1(e,AV,hV)[0]}disconnectedCallback(){super.disconnectedCallback(),this.unRestore?.(),this.unRestore=void 0,this.ro?.disconnect(),this.ro=void 0,this.stage=void 0}mode(){let e=this.ent("status");if(!e||e.state==="unavailable")return"offline";let t=Vn[e.state];return t||(this.st("contactor")==="on"?"charging":this.st("connected")==="on"?"plugged":"idle")}plugged(){return this.st("connected")==="on"?!0:this.st("connected")==="off"?!1:["connecting","plugged","waiting","charging","reduced","complete"].includes(this.mode())}kw(){let e=this.num("power");if(e!==void 0)return this.ent("power")?.attributes.unit_of_measurement==="W"?e/1e3:e}kwh(e){let t=this.num(e);if(t===void 0)return;let C=this.ent(e)?.attributes.unit_of_measurement;return C==="Wh"?t/1e3:C==="MWh"?t*1e3:t}tempUnit(e){return this.ent(e)?.attributes.unit_of_measurement??"\xB0C"}toC(e,t){return/F/.test(t)?(e-32)*5/9:t==="K"?e-273.15:e}fromC(e,t){return/F/.test(t)?e*9/5+32:t==="K"?e+273.15:e}readings(){let e=[];for(let t of b9){let C=this.num(t);if(C===void 0)continue;let V=this.toC(C,this.tempUnit(t)),{hot:i,clear:o}=G5[t];e.push({role:t,heat:V>=i?"hot":V>=o?"warm":"cool",margin:i-V})}return e.sort((t,C)=>t.margin-C.margin)}tempText(e){return`${this.fmt(this.num(e),0)} ${this.tempUnit(e)}`}clearText(e){let t=this.tempUnit(e);return`${this.fmt(this.fromC(G5[e].clear,t),0)} ${t}`}light(){switch(this.mode()){case"offline":return"off";case"booting":return"startup";case"idle":return"standby";case"connecting":return"connecting";case"charging":case"reduced":return"charging";case"fault":return"fault";default:return"waiting"}}statusText(){let e=this.ent("status");if(!e)return"Not found";let t=this.mode();if(t==="offline")return"Offline";let C=this.h?.formatEntityState?.(e),V=C&&C!==e.state?C:on[e.state]??e.state;if(t==="charging"||t==="reduced"){let i=this.kw();return i!==void 0?`${V} \xB7 ${this.fmt(i,1)} kW`:V}return V}alerts(){let e=[];switch(this.mode()){case"offline":e.push({icon:K0,tone:"warn",text:"Home Assistant can't reach the Wall Connector over Wi-Fi. It still charges on its own."});break;case"fault":{let t="Fault: charging has stopped. The light bar on the unit says why: solid red is an internal fault (turn the breaker off for 5 s); red blinks count the fault: 1 ground fault, 2 poor ground, 3 too hot, 6 overvoltage, 7 car overcurrent.",C=this.readings()[0];if(C&&C.heat!=="cool"){let{name:V}=G5[C.role];t+=C.heat==="hot"?` The ${V} is at ${this.tempText(C.role)}, so it's most likely 3 blinks, too hot. It starts again once the ${V} is below ${this.clearText(C.role)}.`:` The ${V} is still warm (${this.tempText(C.role)}), so it may be 3 blinks, too hot. If so, it starts again once the ${V} is below ${this.clearText(C.role)}.`}e.push({icon:l1,tone:"error",text:t});break}case"reduced":{let t=this.readings(),C=t[0],V;if(!C)V="Charging at reduced current: the Wall Connector is holding the current down, for example because it or the handle is hot, or it is sharing the circuit with another Wall Connector.";else if(C.heat==="hot"){let{name:o}=G5[C.role];V=`Charging at reduced current because it's hot: the ${o} is at ${this.tempText(C.role)}. It holds the current down until the ${o} is below ${this.clearText(C.role)}, then goes back to full.`}else if(C.heat==="warm"){let{name:o}=G5[C.role];V=`Charging at reduced current, probably from heat: the ${o} is at ${this.tempText(C.role)}. After cutting back for heat, it waits for the ${o} to cool below ${this.clearText(C.role)}.`}else V=`Charging at reduced current, but not from heat (${b9.filter(a=>t.some(L=>L.role===a)).map(a=>`${G5[a].name} ${this.tempText(a)}`).join(", ")}). It is more likely sharing the circuit with another Wall Connector.`;let i=C?.heat==="hot";e.push({icon:i?l1:_1,tone:i?"warn":"info",text:V});break}case"waiting":e.push({icon:_1,tone:"info",text:"Plugged in, but the car isn't asking for power, for example while it waits for a scheduled charge."});break;case"booting":e.push({icon:_1,tone:"info",text:"Starting up: every LED lights for a few seconds, then the green ones show the size of its breaker."});break}return e}stats(){let e=[],t=this.kw(),C=this.num("current");if(this.ent("power")&&e.push({key:"power",label:"Power",icon:C0,value:this.fmt(t,t!==void 0&&t<10?2:1),unit:"kW",sub:C!==void 0?`${this.fmt(C,0)} A`:void 0,entity:this.eid("power")}),this.ent("session")&&e.push({key:"session",label:"Session",icon:H5,value:this.fmt(this.kwh("session"),1),unit:"kWh",sub:this.plugged()?"since plugged in":"last session",entity:this.eid("session")}),this.ent("lifetime")){let o=this.kwh("lifetime"),a=o!==void 0&&o>=1e4;e.push({key:"lifetime",label:"Lifetime",icon:ct,value:this.fmt(a?o/1e3:o,a?1:0),unit:a?"MWh":"kWh",entity:this.eid("lifetime")})}let V=this.readings()[0],i=V&&V.heat!=="cool"?V.role:b9.find(o=>this.ent(o));if(i){let o=b9.filter(a=>a!==i&&this.num(a)!==void 0);e.push({key:"temperature",label:uV(G5[i].name),icon:e2,value:this.fmt(this.num(i),0),unit:this.tempUnit(i),sub:o.length?o.map(a=>`${uV(G5[a].name)} ${this.fmt(this.num(a),0)}\xB0`).join(" \xB7 "):void 0,tone:V?.role===i?V.heat==="hot"?"error":V.heat==="warm"?"warn":void 0:void 0,entity:this.eid(i)})}if(this.ent("grid_v")||this.ent("grid_hz")){let o=this.num("grid_v"),a=this.num("grid_hz"),L=o!==void 0||a===void 0?!!this.ent("grid_v"):!1;e.push({key:"grid",label:"Grid",icon:Q3,value:L?this.fmt(o,0):this.fmt(a,2),unit:L?"V":"Hz",sub:L&&a!==void 0?`${this.fmt(a,2)} Hz`:void 0,entity:this.eid(L?"grid_v":"grid_hz")})}if(this.ent("rssi")){let o=this.num("rssi"),a=o!==void 0?an(o):void 0;e.push({key:"wifi",label:"Wi-Fi",icon:a?.icon??K0,value:this.fmt(o,0),unit:this.ent("rssi")?.attributes.unit_of_measurement??"dBm",sub:a?.word,tone:a?.weak?"warn":void 0,entity:this.eid("rssi")})}return e}view(){return{light:this.light(),dark:this.dark}}renderStage(){return lV(this.view(),this.uid,x9())}renderOverlay(){if(!this.ent("status"))return y;let e=this.mode(),t=this.kw(),C=this.num("current"),V=this.kwh("session"),i=(s,M)=>s!==void 0?`${this.fmt(s,1)} kWh ${M}`:void 0,o,a="",L=this.statusText(),n;switch(e){case"charging":case"reduced":o=x`${this.fmt(t,1)}<span class="u">kW</span>`,L=e==="reduced"?"Charging \xB7 reduced":"Charging",n=[C!==void 0?`${this.fmt(C,0)} A`:"",V!==void 0?`${this.fmt(V,1)} kWh`:""].filter(Boolean).join(" \xB7 ")||void 0;break;case"complete":o="Charged",n=i(V,"added");break;case"plugged":case"waiting":case"connecting":o="Plugged in";break;case"fault":o="Fault",a="fault";break;case"booting":o="Starting";break;case"offline":o="Offline",a="dim",L="No reports";break;default:o="Standby",n=V!==void 0?`Last ${this.fmt(V,1)} kWh`:void 0}return x`<div class="hero left">
      <div class="big ${a}">${o}</div>
      <div class="cap">${L}</div>
      ${n?x`<div class="cap2">${n}</div>`:y}
    </div>`}paint(e){this.stage?.paint({plugged:this.plugged(),dark:this.dark,faceplate:sV(this._config?.faceplate)},e,this.animationsEnabled)}updated(e){if(super.updated(e),!this.stage){this.stage=new g9(this.renderRoot),this.unRestore=mV(()=>{this.stage?.reset(),this.paint("final")});let t=this.renderRoot.querySelector("canvas.wc-obj");t&&typeof ResizeObserver<"u"&&(this.ro=new ResizeObserver(()=>this.paint("final")),this.ro.observe(t))}this.paint("final")}};Q7.styles=[o1,s1,z`${v1(dV)}`,z`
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
    `];var B1={x0:-528.5,x1:528.5,side:244},D={x0:-494,x1:468,halfW:203,top:127,front:{x:468,y:97,r:30},rear:{x:-494,y:108,r:19}},$1={x0:-458,x1:412,zi:207,zo:244,top:132,bot:118,r:3.5},z1={slotTop:118,slotBot:93,memberBot:61,zi:234,zo:244,x0:-458,x1:252,posts:[-244,-32],postHalf:8},A2={x0:-528.5,x1:-458,zi:204,zo:244,top:133,bot:54,r:9},u2={x:-492,y:100,rx:26,ry:23,cr:12,hole:3.2,proud:4},v3={x0:-522,x1:-508,top:89,bot:76,r:4},n2={x0:252,x1:528.5,bot:16,body:66,sideTop:118,wallX:503,wallTop:116},h1={x0:410,x1:528.5,zi:196,zo:247,top:174,bot:58,r:11},y9={x:428,z:236,r:3.2},k1={x0:438,x1:514,z0:205,z1:240,r:3},U5={x:469,y:118,r:15,len:17},t1={x0:214,x1:466,y0:70,y1:122,proud:12,grille:{x0:352,x1:446,y0:84,y1:108,pitch:4.2,r:.95}},u5={x0:254,x1:346,y:96,r:9,proud:5},k2={x0:362,x1:500,y0:24,y1:52,pitch:9,w:3.4},$2={x:-415,z:226,r:30,disc:10,stemR:7.5,top:61},w1={pivot:[324,40],arm:180,armHalf:190,tubeR:10,wheelR:24,wheelW:20,wheelZ:214},O0=[$2.x,0],pe=15,fV=H=>Math.atan(Math.max(0,Math.min(25,H))/100);function vV(H,r){let e=Math.cos(r),t=Math.sin(r),C=H[0]-O0[0],V=H[1]-O0[1];return[O0[0]+C*e-V*t,O0[1]+C*t+V*e,H[2]]}function xV(H){let r=vV([w1.pivot[0],w1.pivot[1],0],H),e=Math.max(-w1.arm,Math.min(w1.arm,w1.wheelR-r[1])),t=Math.asin(e/w1.arm);return{hinge:[r[0],r[1]],wheel:[r[0]+w1.arm*Math.cos(t),r[1]+w1.arm*Math.sin(t)]}}var J1=[600,400],q2=Q1({target:[8,60,0],azimuth:0,elevation:56,distance:1/0,scale:.488,at:[303,255]}),Y7=(H,r,e)=>Z0(H,vV(r,e));function me(H,r,e,t,C){let V=Y7(H,r,C),i=Y7(H,[r[0]+e[0],r[1]+e[1],r[2]+e[2]],C),o=Y7(H,[r[0]+t[0],r[1]+t[1],r[2]+t[2]],C);return{o:[V[0],V[1]],u:[i[0]-V[0],i[1]-V[1]],v:[o[0]-V[0],o[1]-V[1]]}}var gV=(H,r)=>me(H,[0,D.top,0],[1,0,0],[0,0,1],r),ce=(H,r)=>me(H,[k1.x0,h1.top,k1.z0],[1,0,0],[0,0,1],r),Ae=(H,r)=>me(H,[z1.x0,z1.slotBot,z1.zo+.2],[1,0,0],[0,-1,0],r),h2=2*(D.x1-D.x0)+Math.PI*(D.front.r+D.rear.r),vm={desk:{w:2e3,h:2e3,cam:Q1({target:[0,90,0],azimuth:-49.98,elevation:14.26,distance:1857.5,scale:1.044,at:[1220.4,1647.6],roll:-3.76})}};var yV=["speed","time","distance","calories","steps"],x3=H=>H.toFixed(3),S9=H=>`matrix(${x3(H.u[0])} ${x3(H.u[1])} ${x3(H.v[0])} ${x3(H.v[1])} ${x3(H.o[0])} ${x3(H.o[1])})`,Ln={w:k1.x1-k1.x0,h:k1.z1-k1.z0},X7={w:6.2,h:12.5,x:31,y:9},nn=27.5,bV={speed:"#7fc8ff",time:"#b79cff",distance:"#7fffd0",calories:"#ff8fb8",steps:"#ffd27f"};function SV(H,r,e){let t=a=>`${r}-${a}`,C=`0 0 ${J1[0]} ${J1[1]}`,V=H.digits??"",i=Bt(V,X7.w,.3),o=X7.x-i/2;return x`<canvas class="vw-back"></canvas>
    <canvas class="vw-obj"></canvas>
    <canvas class="vw-belt"></canvas>
    <svg class="vw-top ${H.dark?"vw-dark":""}" viewBox=${C} preserveAspectRatio="xMidYMid meet" role="img"
      aria-label="VitalWalk Apollo 11 Vibe walking pad">
      <defs>
        <filter id=${t("led")} x="-30%" y="-60%" width="160%" height="220%">
          <feGaussianBlur stdDeviation="0.9" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      ${e?g`<g class="vw-console" transform=${S9(ce(q2,H.tilt))}>
            ${H.digits!==void 0?g`<g class="vw-digits ${H.blink?"blink":""}">
                  ${a5(V,o,X7.y,X7.w,X7.h,{on:"#f4f8ff",off:"rgba(255,255,255,0.045)",weight:.2,slant:.06,glow:t("led")},.3)}
                </g>
                ${Object.keys(bV).map((a,L)=>{let n=a===H.item;return g`<circle cx=${(10+L*9.5).toFixed(1)} cy=${nn} r="1.5" fill=${bV[a]} opacity=${n?1:.12}
                    filter=${n?`url(#${t("led")})`:""} />`})}
                <g class="vw-link ${H.link?"on":""}" transform=${`translate(${Ln.w-8} 9)`}>
                  <path d="M-1.6 -2.6 L1.6 0.6 L0 2.2 L0 -2.2 L1.6 -0.6 L-1.6 2.6" fill="none" stroke="#6fb6ff" stroke-width="0.7"
                    stroke-linejoin="round" stroke-linecap="round" />
                </g>`:g``}
          </g>
          <g class="vw-letters" transform=${S9(Ae(q2,H.tilt))}>
            <text x="14" y="21.5" font-size="14.5" letter-spacing="0.6" textLength="148" lengthAdjust="spacingAndGlyphs"
              font-family="Futura, 'Century Gothic', 'Avenir Next', 'Segoe UI', Roboto, sans-serif" font-weight="400">Apollo 11 - Vibe</text>
          </g>`:g`<text x=${J1[0]/2} y=${J1[1]/2} text-anchor="middle" font-size="12" fill="currentColor" opacity="0.6">3D view needs WebGL</text>`}
    </svg>`}function ZV(H,r){H.querySelector(".vw-console")?.setAttribute("transform",S9(ce(q2,r))),H.querySelector(".vw-letters")?.setAttribute("transform",S9(Ae(q2,r)))}var _V=`
  .vw-letters text { fill: #d9dbde; opacity: 0.82; }
  .vw-dark .vw-letters text { opacity: 0.7; }
  .vw-digits.blink { animation: vw-blink 1.2s steps(1, end) infinite; }
  .vw-link { opacity: 0.12; }
  .vw-link.on { opacity: 1; }
  @keyframes vw-blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.08; } }
`;var K2=(H,r)=>{let e=H.map((C,V)=>(C+r[V])/2),t=H.map((C,V)=>Math.abs(r[V]-C)/2);return`vec3(${e.map(d).join(", ")}), vec3(${t.map(d).join(", ")})`},sn=()=>`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
${v9}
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

const vec2 PIVOT = vec2(${d(O0[0])}, ${d(O0[1])});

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
  float d2 = sdHull(q.xy, vec2(${d(D.rear.x)}, ${d(D.rear.y)}), ${d(D.rear.r)}, vec2(${d(D.front.x)}, ${d(D.front.y)}), ${d(D.front.r)});
  return extrude(d2, q.z, ${d(-D.halfW)}, ${d(D.halfW)}, 1.2);
}

/** Everything on one side (z \u2265 0; the other side is its mirror), in deck space with |z|. */
vec2 mapSide(vec3 a) {
  vec2 res = vec2(1e5, 0.0);
  // the foot rail: a flat-topped extrusion, its edges eased; an inner lip down beside the belt
  res = opU(res, vec2(rbox(a, ${K2([$1.x0,$1.bot,$1.zi],[$1.x1,$1.top,$1.zo])}, ${d($1.r)}), M_RAIL));
  res = opU(res, vec2(rbox(a, ${K2([$1.x0,100,$1.zi-3],[$1.x1,$1.top-2,$1.zi+5])}, 1.5), M_FRAME));
  // the lower member, the posts between it and the rail
  res = opU(res, vec2(rbox(a, ${K2([z1.x0,z1.memberBot,z1.zi],[z1.x1,z1.slotBot,z1.zo])}, 2.0), M_FRAME));
${z1.posts.map(H=>`  res = opU(res, vec2(rbox(a, ${K2([H-z1.postHalf,z1.slotBot-2,z1.zi],[H+z1.postHalf,z1.slotTop+2,z1.zo-1.5])}, 1.5), M_FRAME));`).join(`
`)}
  // the rear corner block and its orange oval
  res = opU(res, vec2(rbox(a, ${K2([A2.x0,A2.bot,A2.zi],[A2.x1,A2.top,A2.zo])}, ${d(A2.r)}), M_FRAME));
  float ov = sdBox2(a.xy - vec2(${d(u2.x)}, ${d(u2.y)}), vec2(${d(u2.rx-u2.cr)}, ${d(u2.ry-u2.cr)})) - ${d(u2.cr)};
  float ovh = length(a.xy - vec2(${d(u2.x)}, ${d(u2.y)})) - ${d(u2.hole)};
  res = opU(res, vec2(max(extrude(ov, a.z, ${d(A2.zo-3)}, ${d(A2.zo+u2.proud)}, 2.2), -ovh), M_ORANGE));
  // the floor stabiliser: a rubber disc and a threaded stem
  vec2 fr = a.xz - vec2(${d($2.x)}, ${d($2.z)});
  float disc = extrude(length(fr) - ${d($2.r)}, a.y, 0.0, ${d($2.disc)}, 2.5);
  res = opU(res, vec2(disc, M_BLACK));
  float stem = max(length(fr) - ${d($2.stemR)}, abs(a.y - ${d(($2.disc+$2.top)/2)}) - ${d(($2.top-$2.disc)/2)});
  res = opU(res, vec2(stem, M_STEEL));
  // the motor case's side wall, and the corner cap over it
  res = opU(res, vec2(rbox(a, ${K2([n2.x0,n2.bot,$1.zi],[n2.x1,n2.sideTop,B1.side])}, 6.0), M_CASE));
  res = opU(res, vec2(rbox(a, ${K2([h1.x0,h1.bot,h1.zi],[h1.x1,h1.top,h1.zo])}, ${d(h1.r)}), M_CAP));
  // the knob on the cap's outer face
  float kn = length(a.xy - vec2(${d(U5.x)}, ${d(U5.y)})) - ${d(U5.r)};
  res = opU(res, vec2(extrude(kn, a.z, ${d(h1.zo-2)}, ${d(h1.zo+U5.len)}, 4.5), M_BLACK));
  // the speaker bar, gently domed, and the wrench clipped into it
  float sp = sdSeg2(a.xy, vec2(${d(t1.x0+(t1.y1-t1.y0)/2)}, ${d((t1.y0+t1.y1)/2)}), vec2(${d(t1.x1-(t1.y1-t1.y0)/2)}, ${d((t1.y0+t1.y1)/2)})) - ${d((t1.y1-t1.y0)/2)};
  float dome = 2.0 * clamp(-sp / 14.0, 0.0, 1.0);
  res = opU(res, vec2(extrude(sp, a.z, ${d(B1.side-2)}, ${d(B1.side+t1.proud)} + dome, 3.5), M_ORANGE));
  float wr = sdSeg2(a.xy, vec2(${d(u5.x0+u5.r)}, ${d(u5.y)}), vec2(${d(u5.x1-u5.r)}, ${d(u5.y)})) - ${d(u5.r)};
  res = opU(res, vec2(extrude(wr, a.z, ${d(B1.side+t1.proud)}, ${d(B1.side+t1.proud+2+u5.proud)}, 2.6), M_WRENCH));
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
  float toSide = sdBox(a - vec3(0.0, 90.0, ${d((h1.zi-4+B1.side+U5.len+4)/2)}), vec3(${d(B1.x1+4)}, 90.0, ${d((B1.side+U5.len+4-h1.zi+4)/2)}));
  if (toSide < thr) res = opU(res, mapSide(a));
  else res.x = min(res.x, toSide);
  // the guard over the rear roller, between the rear blocks
  res = opU(res, vec2(rbox(q, ${K2([v3.x0,v3.bot,-A2.zi-2],[v3.x1,v3.top,A2.zi+2])}, ${d(v3.r)}), M_FRAME));
  // the motor case: its body under the front roller and the front wall ahead of it
  res = opU(res, vec2(rbox(q, ${K2([n2.x0,n2.bot,-B1.side],[n2.x1,n2.body,B1.side])}, 8.0), M_CASE));
  res = opU(res, vec2(rbox(q, ${K2([n2.wallX,n2.bot,-h1.zi-4],[n2.x1,n2.wallTop,h1.zi+4])}, 9.0), M_CASE));
  return res;
}

/** The lift bar, in the room: two arms from the hinge to the wheels, the cross tube and the wheels. */
vec2 mapLift(vec3 p) {
  float bb = sdBox(p - vec3((uHinge.x + uWheel.x) * 0.5, (uHinge.y + uWheel.y) * 0.5, 0.0), vec3(abs(uWheel.x - uHinge.x) * 0.5 + 40.0, abs(uWheel.y - uHinge.y) * 0.5 + 40.0, ${d(w1.wheelZ+w1.wheelW+6)}));
  if (bb > 170.0) return vec2(bb, 0.0);
  float az = abs(p.z);
  float arm = sdSeg(vec3(p.xy, az), vec3(uHinge, ${d(w1.armHalf)}), vec3(uWheel, ${d(w1.armHalf)})) - 8.0;
  float tube = max(length(p.xy - uWheel) - ${d(w1.tubeR)}, az - ${d(w1.wheelZ)});
  float wheel = extrude(length(p.xy - uWheel) - ${d(w1.wheelR)}, az, ${d(w1.wheelZ)}, ${d(w1.wheelZ+w1.wheelW)}, 4.0);
  return vec2(min(min(arm, tube), wheel), M_BLACK);
}

vec2 mapObjT(vec3 p, float thr) {
  vec3 q = toDeck(p);
  // Far from the deck, its bounding box's distance stands in; far enough that the floor's occlusion
  // and the soft shadows (which read distances, not just hits) never see the switch.
  float bb = sdBox(q - vec3(0.0, 95.0, 0.0), vec3(${d(B1.x1+8)}, 100.0, ${d(B1.side+U5.len+8)}));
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
const vec3 KEY = vec3(${d(-.42/1)}, 0.84, -0.36);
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
    if (m == M_CASE && nq.z > 0.7 && abs(q.z) > ${d(B1.side-3)}) {
      // vents in the case's sides, under the speaker bar
      float vx = mod(q.x - ${d(k2.x0)}, ${d(k2.pitch)}) - ${d(k2.pitch/2)};
      float vent = max(sdBox2(vec2(vx, q.y - ${d((k2.y0+k2.y1)/2)}), vec2(${d(k2.w/2)}, ${d((k2.y1-k2.y0)/2)})) - 1.2, max(${d(k2.x0)} - q.x, q.x - ${d(k2.x1)}));
      float vi = inside(vent, aa);
      mt.alb = mix(mt.alb, vec3(0.006), vi);
      aoK *= 1.0 - 0.6 * vi;
    }
    if (m == M_CAP && nq.y > 0.8) {
      // on top: the round aperture, and on the right cap the display window, flush dark glass
      float ap = length(vec2(q.x - ${d(y9.x)}, abs(q.z) - ${d(y9.z)})) - ${d(y9.r)};
      float ai = inside(ap, aa);
      mt.alb = mix(mt.alb, vec3(0.004), ai);
      aoK *= 1.0 - 0.7 * ai;
      if (q.z > 0.0) {
        float dw = sdBox2(vec2(q.x - ${d((k1.x0+k1.x1)/2)}, q.z - ${d((k1.z0+k1.z1)/2)}), vec2(${d((k1.x1-k1.x0)/2-k1.r)}, ${d((k1.z1-k1.z0)/2-k1.r)})) - ${d(k1.r)};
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
    if (nq.z > 0.5 && abs(q.z) > ${d(B1.side+2)} && q.x > ${d(t1.x0)}) {
      // the speaker grille: rows of small holes, staggered
      vec2 g = vec2(q.x - ${d(t1.grille.x0)}, q.y - ${d(t1.grille.y0)});
      float row = floor(g.y / ${d(t1.grille.pitch*.866)} + 0.5);
      vec2 c = vec2(g.x + mod(row, 2.0) * ${d(t1.grille.pitch/2)}, g.y);
      vec2 cell = vec2(mod(c.x, ${d(t1.grille.pitch)}) - ${d(t1.grille.pitch/2)}, c.y - row * ${d(t1.grille.pitch*.866)});
      float hole = length(cell) - ${d(t1.grille.r)};
      float field = sdBox2(vec2(q.x - ${d((t1.grille.x0+t1.grille.x1)/2)}, q.y - ${d((t1.grille.y0+t1.grille.y1)/2)}), vec2(${d((t1.grille.x1-t1.grille.x0)/2)}, ${d((t1.grille.y1-t1.grille.y0)/2)}));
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
`,ue=new f3("vitalwalk",sn,["uDark","uLayer","uTilt","uHinge","uWheel"]),J7=()=>ue.available(),wV=H=>ue.onRestore(H);function he(H,r,e,t,C,V,i,o=!0){let a=xV(r.tilt);return ue.draw(H,(L,n)=>{L.uniform1f(n.uDark,r.dark?1:0),L.uniform1f(n.uLayer,e==="floor"?0:e==="objects"?1:2),L.uniform2f(n.uTilt,Math.cos(r.tilt),Math.sin(r.tilt)),L.uniform2f(n.uHinge,a.hinge[0],a.hinge[1]),L.uniform2f(n.uWheel,a.wheel[0],a.wheel[1])},t,C,V,i,o)}var t4=H=>H.getContext("2d");function $V(H){let r=H>>>0;return()=>{r=r+1831565813>>>0;let e=r;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var s2=256,e4=[0,5,14,28];function Mn(){let H=document.createElement("canvas");H.width=H.height=s2;let r=t4(H);if(!r)return[];let e=$V(11);for(let t=0;t<90;t++){let C=e()*s2,V=e()*s2,i=6+e()*10,o=.006+e()*.01;for(let[a,L]of[[0,0],[s2,0],[-s2,0],[0,s2],[0,-s2]]){let n=r.createRadialGradient(C+a,V+L,0,C+a,V+L,i);n.addColorStop(0,`rgba(255,255,255,${o})`),n.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=n,r.fillRect(C+a-i,V+L-i,i*2,i*2)}}for(let t=0;t<3600;t++){let C=e()<.5;r.fillStyle=C?`rgba(255,255,255,${.025+e()*.035})`:`rgba(0,0,0,${.04+e()*.07})`,r.fillRect(Math.floor(e()*s2),Math.floor(e()*s2),1,1)}return e4.map(t=>{if(!t)return H;let C=document.createElement("canvas");C.width=C.height=s2;let V=t4(C);if(!V)return H;let i=Math.min(16,Math.max(4,Math.round(t/2)));V.globalAlpha=1/i*1.3;for(let o=0;o<i;o++){let a=(o/(i-1)-.5)*t;for(let L of[-s2,0,s2])V.drawImage(H,a+L,0)}return C})}var ln=(()=>{let H=$V(5);return Array.from({length:9},()=>({s:H()*h2,z:(H()-.5)*250,len:40+H()*90,w:18+H()*40,a:.03+H()*.04}))})(),j2={s:508,z:146,tips:[55,27,-27,-55],h:22,d:20,w:9},kV=.1,Z9=class{constructor(r){this.root=r;this.keys={back:"",obj:""};this.slow=!1;this.beltKey="";this.dark=!1}reset(){this.keys={back:"",obj:""},this.beltKey=""}canvas(r){return this.root.querySelector(`canvas.${r}`)}density(r){let e=r.clientWidth;if(!e)return 0;let t=typeof window<"u"?Math.min(2.5,window.devicePixelRatio||1):1;return Math.max(.5,Math.min(3,e*t/J1[0]))}fit(){let r=this.canvas("vw-back"),e=this.canvas("vw-obj"),t=this.canvas("vw-belt");if(!r||!e||!t)return;let C=this.density(e);if(!C)return;let V=Math.round(J1[0]*C),i=Math.round(J1[1]*C);return(e.width!==V||e.height!==i)&&(e.width=r.width=t.width=V,e.height=r.height=t.height=i,this.reset()),[V,i,C]}paint(r,e){if(!J7())return!1;let t=this.fit();if(!t)return!0;let[C,V,i]=t,o=this.canvas("vw-back"),a=this.canvas("vw-obj"),L=e==="final",n=r.tilt.toFixed(4);this.dark=r.dark;let s=`${C}|${r.dark}|${n}|${e}`;if(s!==this.keys.back){let l=t4(o);if(!l)return!0;he(q2,r,"floor",{x:0,y:0,w:J1[0],h:J1[1]},i*(L?.5:.3),l,{x:0,y:0,w:C,h:V}),this.keys.back=s}let M=`${C}|${r.dark}|${n}|${e}`;if(M!==this.keys.obj){let l=t4(a);if(!l)return!0;let p=L&&!this.slow?Math.min(2,Math.sqrt(24e5/(C*V))):Math.min(1,1.4/i),m=performance.now();he(q2,r,"objects",{x:0,y:0,w:J1[0],h:J1[1]},i*p,l,{x:0,y:0,w:C,h:V}),L&&performance.now()-m>400&&(this.slow=!0),this.keys.obj=M}return!0}belt(r,e,t){if(!J7())return;let C=this.fit();if(!C)return;let[V,i,o]=C,a=this.canvas("vw-belt"),L=t4(a);if(!L)return;let n=Math.min(e4[e4.length-1],e/60),s=`${V}|${t.toFixed(4)}|${((r%h2+h2)%h2).toFixed(1)}|${n.toFixed(1)}|${this.dark}`;if(s===this.beltKey||(this.beltKey=s,this.tiles??=Mn(),L.setTransform(1,0,0,1,0,0),L.clearRect(0,0,V,i),!this.tiles.length))return;let M=gV(q2,t);L.save(),this.clip(L,t,o),L.setTransform(M.u[0]*o,M.u[1]*o,M.v[0]*o,M.v[1]*o,M.o[0]*o,M.o[1]*o);let l=(r%h2+h2)%h2,p=0;for(;p<e4.length-1&&e4[p+1]<=n+1;)p++;let m=L.createPattern(this.tiles[p],"repeat");m&&(m.setTransform(new DOMMatrix().translate(-(l%s2),0)),L.fillStyle=m,L.fillRect(D.x0,-D.halfW,D.x1-D.x0,D.halfW*2));let u=c=>{let b=D.x1-((c+l)%h2+h2)%h2;return b<D.x0-200&&(b+=h2),b},f=Math.max(0,n);for(let c of ln){let b=u(c.s);if(b<D.x0-c.len||b>D.x1+c.len)continue;let S=c.len/2+f/2,Z=L.createRadialGradient(0,0,0,0,0,1),_=c.a*(c.len/(c.len+f));Z.addColorStop(0,`rgba(255,255,255,${_.toFixed(4)})`),Z.addColorStop(1,"rgba(255,255,255,0)"),L.save(),L.translate(b,c.z),L.scale(S,c.w/2),L.fillStyle=Z,L.beginPath(),L.arc(0,0,1,0,Math.PI*2),L.fill(),L.restore()}let h=u(0);if(h>D.x0-60&&h<D.x1+60){let c=2.2+f,b=2.2/c,S=(Z,_,O)=>{L.strokeStyle=_,L.lineWidth=O,L.beginPath(),L.moveTo(h+Z-kV*D.halfW,-D.halfW),L.lineTo(h+Z+kV*D.halfW,D.halfW),L.stroke()};S(0,`rgba(255,255,255,${(.1*b).toFixed(3)})`,c),S(c/2+.9,`rgba(0,0,0,${(.28*b).toFixed(3)})`,1.6+f*.5)}let v=u(j2.s);if(v>D.x0-120&&v<D.x1+120){let c=f*.5,b=Math.max(1,Math.min(6,Math.round(c/2.5))),S=1-Math.pow(1-.86,1/b);L.strokeStyle=this.dark?`rgba(206,208,211,${S.toFixed(3)})`:`rgba(228,230,232,${S.toFixed(3)})`,L.lineWidth=j2.w,L.lineCap="round",L.lineJoin="round";for(let Z=0;Z<b;Z++){let _=b>1?(Z/(b-1)-.5)*c:0;L.beginPath();for(let O of j2.tips){let P=v+O+_;L.moveTo(P+j2.d,j2.z-j2.h),L.lineTo(P,j2.z),L.lineTo(P+j2.d,j2.z+j2.h)}L.stroke()}}L.globalCompositeOperation="destination-out";let A=(c,b,S)=>{let Z=L.createLinearGradient(c,0,b,0);Z.addColorStop(0,"rgba(0,0,0,0)"),Z.addColorStop(1,"rgba(0,0,0,1)"),L.fillStyle=Z,L.fillRect(Math.min(c,S),-D.halfW-2,Math.abs(S-c),D.halfW*2+4)};A(D.x0+22,D.x0-6,D.x0-60),A(D.x1-22,D.x1+6,D.x1+60),L.restore()}clip(r,e,t){let C=a=>{let L=Y7(q2,a,e);return[L[0]*t,L[1]*t]},V=a=>{r.moveTo(a[0][0],a[0][1]);for(let L of a.slice(1))r.lineTo(L[0],L[1]);r.closePath()};r.beginPath();let i=D.top;V([C([D.x0-30,i,-D.halfW]),C([D.x1+30,i,-D.halfW]),C([D.x1+30,i,D.halfW]),C([D.x0-30,i,D.halfW])]);let o=[[[B1.x0,$1.bot,$1.zi-3],[$1.x1,$1.top+1,B1.side]],[[h1.x0,h1.bot,h1.zi],[h1.x1,h1.top,h1.zo]]];for(let[a,L]of o){let n=[];for(let s of[a[0],L[0]])for(let M of[a[1],L[1]])for(let l of[a[2],L[2]])n.push(C([s,M,l]));V(dn(n))}r.clip("evenodd")}};function dn(H){let r=[...H].sort((V,i)=>V[0]-i[0]||V[1]-i[1]),e=(V,i,o)=>(i[0]-V[0])*(o[1]-V[1])-(i[1]-V[1])*(o[0]-V[0]),t=[];for(let V of r){for(;t.length>=2&&e(t[t.length-2],t[t.length-1],V)<=0;)t.pop();t.push(V)}let C=[];for(let V of r.reverse()){for(;C.length>=2&&e(C[C.length-2],C[C.length-1],V)<=0;)C.pop();C.push(V)}return[...t.slice(0,-1),...C.slice(0,-1)]}var pn=(H="treadmill")=>({speed:`sensor.${H}_speed`,speedAvg:`sensor.${H}_speed_average`,distance:`sensor.${H}_distance_total`,incline:`sensor.${H}_inclination`,elevUp:`sensor.${H}_elevation_gain_positive`,energy:`sensor.${H}_energy_total`,energyH:`sensor.${H}_energy_per_hour`,met:`sensor.${H}_metabolic_equivalent`,elapsed:`sensor.${H}_time_elapsed`,steps:`sensor.${H}_step_count`,targetSpeed:`number.${H}_speed`,targetIncline:`number.${H}_inclination`,start:`button.${H}_start_resume`,pause:`button.${H}_pause`,stop:`button.${H}_stop`,reset:`button.${H}_reset`,connection:`switch.${H}_connection`}),q5={minKmh:1,maxKmh:6.1,stepKmh:.1,maxIncline:15},fe=1.609344,ve=3.28084;function OV(H={}){let r=pn(),e=k=>`Treadmill ${k}`,t={state_class:"measurement"},C=(k,I,$,T,V1)=>({entity_id:k,state:T,attributes:{friendly_name:e($),...V1},reg:{translation_key:I}}),V=(k,I,$)=>({entity_id:k,state:"unknown",attributes:{friendly_name:e($)},reg:{translation_key:I}}),i=H.simulate?"running":"stopped",o=H.simulate?3.22:0,a=3.22,L=0,n=0,s=H.simulate?1421:0,M=H.simulate?1270:0,l=0,p=H.simulate?79:0,m=H.simulate?2232:0,u=0,f=!0,h=0,v=[C(r.speed,"speed_instant","Speed",(o/fe).toFixed(2),{device_class:"speed",unit_of_measurement:"mph",...t}),C(r.speedAvg,"speed_average","Speed average",(o/fe).toFixed(2),{device_class:"speed",unit_of_measurement:"mph",...t}),C(r.distance,"distance_total","Distance total",(M*ve).toFixed(0),{device_class:"distance",unit_of_measurement:"ft",state_class:"total"}),C(r.incline,"inclination","Inclination","0.0",{unit_of_measurement:"%",...t}),C(r.elevUp,"elevation_gain_positive","Elevation gain positive","0",{device_class:"distance",unit_of_measurement:"ft",state_class:"total"}),C(r.energy,"energy_total","Energy total",String(p),{device_class:"energy",unit_of_measurement:"kcal",state_class:"total"}),C(r.energyH,"energy_per_hour","Energy per hour","0",{unit_of_measurement:"kcal/h",...t}),C(r.met,"metabolic_equivalent","Metabolic equivalent","0.0",{unit_of_measurement:"MET",...t}),C(r.elapsed,"time_elapsed","Time elapsed",String(s),{device_class:"duration",unit_of_measurement:"s",state_class:"total"}),C(r.steps,"step_count","Step count",String(m),{state_class:"total"}),{entity_id:r.targetSpeed,state:a.toFixed(2),attributes:{friendly_name:e("Speed"),device_class:"speed",unit_of_measurement:"km/h",min:q5.minKmh,max:q5.maxKmh,step:q5.stepKmh,mode:"auto"},reg:{translation_key:"target_speed"}},{entity_id:r.targetIncline,state:"0.0",attributes:{friendly_name:e("Inclination"),unit_of_measurement:"%",min:0,max:q5.maxIncline,step:1,mode:"auto"},reg:{translation_key:"target_inclination"}},V(r.start,"start","Start/resume"),V(r.pause,"pause","Pause"),V(r.stop,"stop","Stop"),V(r.reset,"reset","Reset"),{entity_id:r.connection,state:"on",attributes:{friendly_name:e("Connection"),device_class:"switch"},reg:{translation_key:"connection",entity_category:"config"}}],A=[r.speed,r.speedAvg,r.distance,r.incline,r.elevUp,r.energy,r.energyH,r.met,r.elapsed,r.steps],c=[r.targetSpeed,r.targetIncline,r.start,r.pause,r.stop,r.reset],b=k=>k>.3?78+6.5*k:0,S=(k,I)=>{let $=k*1e3/60;return(3.5+.1*$+1.8*$*(I/100))/3.5},Z=75,_=(k,I)=>k.set(I,new Date().toISOString()),O=k=>{if(!f)return;let I=o/fe,$=i==="running"&&o>.3?S(o,L):0;k.set(r.speed,I.toFixed(2)),k.set(r.speedAvg,(s>0?M/s/.44704:0).toFixed(2)),k.set(r.distance,(M*ve).toFixed(0)),k.set(r.incline,L.toFixed(1)),k.set(r.elevUp,(l*ve).toFixed(0)),k.set(r.energy,Math.floor(p).toFixed(0)),k.set(r.energyH,($*3.5*Z/200*60).toFixed(0)),k.set(r.met,$.toFixed(1)),k.set(r.elapsed,Math.floor(s).toFixed(0)),k.set(r.steps,Math.floor(m).toFixed(0))},P=(k,I)=>{f=I,k.set(r.connection,I?"on":"off");for(let $ of[...A,...c])k.set($,I?$.startsWith("button.")?"unknown":"0":"unavailable");I?(k.set(r.targetSpeed,a.toFixed(2)),k.set(r.targetIncline,n.toFixed(1)),O(k)):(i="stopped",o=0)},K=()=>{i==="running"||i==="starting"||(i==="stopped"&&(s=0,M=0,l=0,p=0,m=0),i="starting",u=3)},W=[{at:8,act:()=>a=4.02},{at:20,act:()=>n=6},{at:34,act:()=>n=12},{at:50,act:()=>a=4.83},{at:62,act:()=>n=0},{at:78,act:()=>i="paused"},{at:86,act:K},{at:96,act:()=>a=3.22}],G=110,U=0,e1=0;return{platform:"ftms",device:X("demo_vitalwalk_vibe","VitalWalk","TM12GY","Treadmill",{serial_number:"TM12GY2508001462",sw_version:"1.0.6",hw_version:"V2.1",area_id:"office"}),entities:v,service(k,I,$,T){let V1=T.entity_id;if(h=45,I==="switch"&&V1===r.connection)return P(k,$==="turn_on"||$==="toggle"&&!f),!0;if(!f)return!0;if(I==="button"&&$==="press")return _(k,V1),V1===r.start?K():V1===r.pause&&(i==="running"||i==="starting")?i="paused":V1===r.stop?i="stopped":V1===r.reset&&(i="stopped",s=M=l=p=m=0,a=q5.minKmh,n=0,k.set(r.targetSpeed,a.toFixed(2)),k.set(r.targetIncline,"0.0")),O(k),!0;if(I==="number"&&$==="set_value"){let L1=Number(T.value);return Number.isFinite(L1)&&(V1===r.targetSpeed?(a=Math.min(q5.maxKmh,Math.max(q5.minKmh,Math.round(Math.floor(L1*100)/10)/10)),k.set(r.targetSpeed,(Math.floor(L1*100)/100).toFixed(2))):V1===r.targetIncline&&(n=Math.min(q5.maxIncline,Math.max(0,Math.round(Math.floor(L1*10)/10))),k.set(r.targetIncline,(Math.floor(L1*10)/10).toFixed(1)))),!0}return!1},tick(k,I){if(H.simulate&&f)if(h>0)h-=I;else{for(U+=I;e1<W.length&&U>=W[e1].at;)W[e1++].act(),k.set(r.targetSpeed,a.toFixed(2)),k.set(r.targetIncline,n.toFixed(1));U>=G&&(U=0,e1=0)}if(!f)return;if(i==="starting"&&(u-=I,u<=0&&(i="running")),o=l2(o,i==="running"?a:0,i==="running"?.5:1.2,I),o<.05&&(o=0),L=l2(L,n,.6,I),i==="running"||i==="paused"&&o>0){let T=o*1e3/3600;i==="running"&&(s+=I),M+=T*I,l+=T*I*(L/100),m+=b(o)/60*I,p+=S(o,L)*3.5*Z/200/60*I}O(k)}}}var TV=["time","distance","energy","steps","heart_rate","pace","speed_avg","elevation","incline","met","power","remaining"],RV=["ftms"];function PV(H){return/treadmill|walk|vitalwalk|apollo|tm1\dgy/.test(`${H.manufacturer} ${H.model} ${H.name} ${H.modelId}`)}var FV={"km/h":1,mph:1.609344,"m/s":3.6,"ft/s":1.09728,kn:1.852,"mm/s":.0036},mn={m:1,km:1e3,ft:.3048,mi:1609.344,yd:.9144,in:.0254,cm:.01,mm:.001},cn={kcal:1,cal:.001,Mcal:1e3,kJ:.239006,J:239006e-9,MJ:239.006,Wh:.859845,kWh:859.845},An={s:1,ms:.001,min:60,h:3600,d:86400},xe=1.609344;function K5(H){let r=Math.max(0,Math.floor(H)),e=Math.floor(r/3600),t=Math.floor(r%3600/60),C=String(r%60).padStart(2,"0");return e?`${e}:${String(t).padStart(2,"0")}:${C}`:`${t}:${C}`}var C4=class extends C1{constructor(){super(...arguments);this.primaryRole="speed";this.viewBox=J1;this.defaultName="VitalWalk Apollo 11 Vibe";this.roleSpecs={speed:{domains:["sensor"],keys:["speed_instant"],deviceClasses:["speed"],patterns:[/_speed$/,/speed_instant$/],filter:e=>!/average|target/.test(e.objectId)},speed_avg:{domains:["sensor"],keys:["speed_average"],patterns:[/speed_average$/]},incline:{domains:["sensor"],keys:["inclination"],units:["%"],patterns:[/_inclination$/,/_incline$/]},ramp:{domains:["sensor"],keys:["ramp_angle"],patterns:[/ramp_angle$/]},distance:{domains:["sensor"],keys:["distance_total"],deviceClasses:["distance"],patterns:[/distance_total$/,/_distance$/],filter:e=>!/elevation/.test(e.objectId)},elev_up:{domains:["sensor"],keys:["elevation_gain_positive"],patterns:[/elevation_gain_positive$/]},elev_down:{domains:["sensor"],keys:["elevation_gain_negative"],patterns:[/elevation_gain_negative$/]},energy:{domains:["sensor"],keys:["energy_total"],patterns:[/energy_total$/,/_calories$/]},energy_hour:{domains:["sensor"],keys:["energy_per_hour"],patterns:[/energy_per_hour$/]},energy_minute:{domains:["sensor"],keys:["energy_per_minute"],patterns:[/energy_per_minute$/]},heart_rate:{domains:["sensor"],keys:["heart_rate"],patterns:[/heart_rate$/]},met:{domains:["sensor"],keys:["metabolic_equivalent"],patterns:[/metabolic_equivalent$/]},elapsed:{domains:["sensor"],keys:["time_elapsed"],patterns:[/time_elapsed$/,/elapsed_time$/]},remaining:{domains:["sensor"],keys:["time_remaining"],patterns:[/time_remaining$/]},steps:{domains:["sensor"],keys:["step_count"],patterns:[/step_count$/,/_steps$/]},force:{domains:["sensor"],keys:["force_on_belt"],patterns:[/force_on_belt$/]},power:{domains:["sensor"],keys:["power_output"],patterns:[/power_output$/]},status:{domains:["sensor"],keys:["training_status"],deviceClasses:["enum"],patterns:[/_status$/,/training_status$/]},target_speed:{domains:["number"],keys:["target_speed"],patterns:[/_speed$/]},target_incline:{domains:["number"],keys:["target_inclination"],patterns:[/_inclination$/,/_incline$/]},start:{domains:["button"],keys:["start"],patterns:[/_start_resume$/,/_start$/]},pause:{domains:["button"],keys:["pause"],patterns:[/_pause$/]},stop:{domains:["button"],keys:["stop"],patterns:[/_stop$/]},reset:{domains:["button"],keys:["reset"],patterns:[/_reset$/]},connection:{domains:["switch"],keys:["connection"],patterns:[/_connection$/]}};this.beltPos=0;this.beltV=0;this.lastDraft=0;this.scan=0;this.scanAt=0}static getConfigElement(){return document.createElement("vitalwalk-apollo-11-card-editor")}static getStubConfig(e){return x1(e,RV,PV)}getCardSize(){return 7}demoFixture(){return OV({simulate:!0})}defaultDevice(e){return K1(e,RV,PV)[0]}disconnectedCallback(){super.disconnectedCallback(),this.unRestore?.(),this.unRestore=void 0,this.ro?.disconnect(),this.ro=void 0,this.stage=void 0}conv(e,t,C){let V=this.num(e);if(V===void 0)return;let i=this.ent(e)?.attributes.unit_of_measurement??C;return V*(t[i]??1)}kmh(e="speed"){return this.conv(e,FV,"km/h")}meters(e){return this.conv(e,mn,"m")}kcal(){return this.conv("energy",cn,"kcal")}seconds(e){return this.conv(e,An,"s")}incline(){let e=this.num("incline");if(e!==void 0)return e;let t=this.num("ramp");return t!==void 0?Math.tan(t*Math.PI/180)*100:void 0}imperial(){let e=this._config?.units??"auto";if(e!=="auto")return e==="imperial";let t=this.ent("speed")?.attributes.unit_of_measurement;return t?t==="mph"||t==="ft/s":this.h?.config?.unit_system?.length==="mi"}speedUnit(){return this.imperial()?"mph":"km/h"}toShown(e){return this.imperial()?e/xe:e}fromShown(e){return this.imperial()?e*xe:e}distText(e){return e===void 0?["\u2014",this.imperial()?"mi":"km"]:this.imperial()?[this.fmt(e/1609.344,2),"mi"]:e<1e3?[this.fmt(e,0),"m"]:[this.fmt(e/1e3,2),"km"]}paceText(e){if(!e||e<.3)return"\u2014";let t=this.imperial()?60/(e/xe):60/e;return K5(t*60)}phase(){if(!this.ent("speed"))return"missing";if(this.st("connection")==="off")return"released";if(!this.has("speed"))return"offline";let e=(this.kmh()??0)>.05,t=this.hold,C=t?Date.now()-t.at:1/0;if(e)return t&&(t.cmd==="pause"||t.cmd==="stop")&&C<8e3?t.cmd==="pause"?"paused":"stopped":"running";if(t?.cmd==="start"&&C<9e3)return"starting";if(t?.cmd==="pause")return"paused";if(t?.cmd==="stop"||t?.cmd==="reset")return"stopped";let V=this.st("status");return V&&["idle","pre_workout","post_workout"].includes(V)?"stopped":(this.seconds("elapsed")??0)>0?"paused":"stopped"}reachable(){let e=this.phase();return e!=="missing"&&e!=="released"&&e!=="offline"}settleHold(){let e=this.hold;if(!e)return;let t=Date.now()-e.at,C=(this.kmh()??0)>.05;e.cmd==="start"&&(C||t>9e3)?this.hold=void 0:(e.cmd==="pause"||e.cmd==="stop"||e.cmd==="reset")&&C&&t>8e3&&(this.hold=void 0)}send(e){let t=this.eid(e);t&&(this.hold={cmd:e,at:Date.now()},this.requestUpdate(),this.call("button","press",{entity_id:t}))}hasPower(){return!!(this.eid("start")&&(this.eid("pause")||this.eid("stop")))}isOn(){let e=this.phase();return e==="running"||e==="starting"}powerIcon(e){return e?W0:G0}powerLabel(e){return e?this.eid("pause")?"Pause":"Stop":this.phase()==="paused"?"Resume":"Start"}togglePower(){this.reachable()&&(this.isOn()?this.send(this.eid("pause")?"pause":"stop"):this.send("start"))}statusText(){switch(this.phase()){case"missing":return"Not found";case"released":return"Bluetooth released";case"offline":return"Out of reach";case"starting":return"Starting\u2026";case"running":{let t=this.kmh();return t!==void 0?`Walking \xB7 ${this.fmt(this.toShown(t),1)} ${this.speedUnit()}`:"Walking"}case"paused":return"Paused";default:return(this.seconds("elapsed")??0)>0?"Stopped":"Ready"}}alerts(){let e=[];switch(this.phase()){case"released":e.push({icon:n6,tone:"info",text:"Home Assistant has let go of the treadmill (its Connection switch is off), so an app or another device can connect to it. Turn Connection on to see and control it here."});break;case"offline":e.push({icon:l1,tone:"warn",text:"Home Assistant can't reach the treadmill over Bluetooth: it's off or asleep, out of range of the adapter or proxy, or another app (FitShow, Zwift, Kinomap) has the connection; it takes one at a time. It reconnects once it's free."});break}let t=this.st("status");return(t==="speed_too_low"||t==="speed_too_high")&&e.push({icon:_1,tone:"info",text:`The treadmill says the speed is too ${t==="speed_too_low"?"low":"high"} for its programme.`}),e}readouts(){let e=this._config?.readouts;if(Array.isArray(e)&&e.length)return e.filter(C=>TV.includes(C));let t=[];for(let C of TV){if(t.length>=6)break;C==="heart_rate"&&!((this.num("heart_rate")??0)>0)||C==="incline"||C==="power"||C==="remaining"||C==="speed_avg"||this.readoutAvailable(C)&&t.push(C)}return t}readoutAvailable(e){switch(e){case"time":return!!this.ent("elapsed");case"distance":return!!this.ent("distance");case"energy":return!!this.ent("energy");case"steps":return!!this.ent("steps");case"heart_rate":return!!this.ent("heart_rate");case"pace":return!!this.ent("speed");case"speed_avg":return!!this.ent("speed_avg");case"elevation":return!!this.ent("elev_up");case"incline":return!!(this.ent("incline")||this.ent("ramp"));case"met":return!!this.ent("met");case"power":return!!(this.ent("power")||this.ent("force"));case"remaining":return!!this.ent("remaining")}}stats(){let e=[];for(let t of this.readouts()){let C=this.readout(t);C&&e.push(C)}return e}readout(e){switch(e){case"time":{if(!this.ent("elapsed"))return;let t=this.seconds("elapsed"),C=this.seconds("remaining");return{key:e,label:"Time",icon:g5,value:t!==void 0?K5(t):"\u2014",sub:C?`${K5(C)} to go`:void 0,entity:this.eid("elapsed")}}case"distance":{if(!this.ent("distance"))return;let[t,C]=this.distText(this.meters("distance"));return{key:e,label:"Distance",icon:vt,value:t,unit:C,entity:this.eid("distance")}}case"energy":{if(!this.ent("energy"))return;let t=this.num("energy_hour")??(this.num("energy_minute")!==void 0?this.num("energy_minute")*60:void 0);return{key:e,label:"Burned",icon:r5,value:this.fmt(this.kcal(),0),unit:"kcal",sub:t&&this.phase()==="running"?`${this.fmt(t,0)} kcal/h`:void 0,entity:this.eid("energy")}}case"steps":return this.ent("steps")?{key:e,label:"Steps",icon:At,value:this.fmt(this.num("steps"),0),entity:this.eid("steps")}:void 0;case"heart_rate":{if(!this.ent("heart_rate"))return;let t=this.num("heart_rate");return{key:e,label:"Heart rate",icon:ut,value:t?this.fmt(t,0):"\u2014",unit:"bpm",entity:this.eid("heart_rate")}}case"pace":{let t=this.kmh("speed_avg");return{key:e,label:"Pace",icon:yt,value:this.paceText(this.kmh()),unit:this.imperial()?"/mi":"/km",sub:t?`avg ${this.paceText(t)}`:void 0,entity:this.eid("speed")}}case"speed_avg":{let t=this.kmh("speed_avg");return this.ent("speed_avg")?{key:e,label:"Avg speed",icon:k6,value:t!==void 0?this.fmt(this.toShown(t),1):"\u2014",unit:this.speedUnit(),entity:this.eid("speed_avg")}:void 0}case"elevation":{if(!this.ent("elev_up"))return;let t=this.meters("elev_up"),C=this.meters("elev_down"),V=this.imperial(),i=o=>o===void 0?"\u2014":this.fmt(V?o/.3048:o,0);return{key:e,label:"Climbed",icon:O6,value:i(t),unit:V?"ft":"m",sub:C?`${i(C)} ${V?"ft":"m"} down`:void 0,entity:this.eid("elev_up")}}case"incline":{let t=this.incline();return t===void 0&&!this.ent("incline")&&!this.ent("ramp")?void 0:{key:e,label:"Incline",icon:O6,value:this.fmt(t,0),unit:"%",entity:this.eid("incline")??this.eid("ramp")}}case"met":return this.ent("met")?{key:e,label:"Effort",icon:$t,value:this.fmt(this.num("met"),1),unit:"MET",entity:this.eid("met")}:void 0;case"power":{let t=this.num("power"),C=this.num("force");return!this.ent("power")&&!this.ent("force")?void 0:t!==void 0||!this.ent("force")?{key:e,label:"Power",icon:H5,value:this.fmt(t,0),unit:"W",sub:C!==void 0?`${this.fmt(C,0)} N on the belt`:void 0,entity:this.eid("power")}:{key:e,label:"Force",icon:H5,value:this.fmt(C,0),unit:"N",entity:this.eid("force")}}case"remaining":{if(!this.ent("remaining"))return;let t=this.seconds("remaining");return{key:e,label:"Remaining",icon:g5,value:t!==void 0?K5(t):"\u2014",entity:this.eid("remaining")}}}}range(e,t,C,V){let i=this.ent(e)?.attributes??{},o=(a,L)=>typeof a=="number"&&Number.isFinite(a)?a:L;return{min:o(i.min,t),max:o(i.max,C),step:o(i.step,V)||V}}speedSlider(){let e=this.range("target_speed",1,6.1,.1),t=this.ent("target_speed")?.attributes.unit_of_measurement??"km/h",C=FV[t]??1,V=this.imperial()?.1:Math.max(.1,e.step*C),i=n=>Math.round(n/V)*V,o=Math.max(V,i(this.toShown(e.min*C)+V*.49)),a=i(this.toShown(e.max*C)+V*.01),L=this.kmh("target_speed");return{min:o,max:a,step:V,value:L!==void 0?i(this.toShown(L)):o,toKmh:C,unit:t,r:e}}setSpeed(e){let t=this.speedSlider(),C=this.fromShown(e),V=Math.min(t.r.max,Math.max(t.r.min,C/t.toKmh+.005/t.toKmh));this.setPending("target_speed",e),this.call("number","set_value",{entity_id:this.eid("target_speed"),value:Math.round(V*1e3)/1e3})}setIncline(e){let t=this.range("target_incline",0,pe,1),C=Math.min(t.max,Math.max(t.min,e+.05));this.setPending("target_incline",e),this.call("number","set_value",{entity_id:this.eid("target_incline"),value:Math.round(C*100)/100})}renderControls(){let e=this.phase(),t=this.reachable(),C=e==="running"||e==="starting"?"run":e==="paused"?"pause":"stop",V=[];this.eid("stop")&&V.push({value:"stop",label:"Stop",icon:_t}),this.eid("pause")&&V.push({value:"pause",label:"Pause",icon:W0,disabled:!(e==="running"||e==="starting")}),this.eid("start")&&V.push({value:"run",label:e==="paused"?"Resume":"Start",icon:G0});let i=this.ent("target_speed")?this.speedSlider():void 0,o=this.kmh(),a=this.ent("target_incline")?this.range("target_incline",0,pe,1):void 0,L=this.num("target_incline"),n=this.incline(),s=this.ent("connection"),M=s?.state==="on";return x`
      ${V.length?x`<aa-segmented
            .options=${V}
            .value=${this.pending("transport",C)}
            label="Belt"
            ?disabled=${!t}
            @value-changed=${l=>{let p=l.detail.value;this.setPending("transport",p,6e3),this.send(p==="run"?"start":p)}}
          ></aa-segmented>`:y}
      ${i?x`<div class="row">
            <div class="row-head">
              <span>Speed${o!==void 0&&e==="running"?x` · now ${this.fmt(this.toShown(o),1)}`:y}</span>
              <span class="val">${this.fmt(this.pending("target_speed",i.value),1)} ${this.speedUnit()}</span>
            </div>
            <aa-slider
              novalue
              label="Speed"
              unit=${this.speedUnit()}
              ?disabled=${!t}
              .min=${i.min}
              .max=${i.max}
              .step=${i.step}
              .value=${this.pending("target_speed",i.value)}
              .marker=${o!==void 0&&o>.05?this.toShown(o):void 0}
              @value-changed=${l=>this.setSpeed(l.detail.value)}
            ></aa-slider>
          </div>`:y}
      ${a?x`<div class="row">
            <div class="row-head">
              <span>Incline${n!==void 0&&L!==void 0&&Math.abs(n-L)>=.5?x` · now ${this.fmt(n,0)} %`:y}</span>
              <span class="val">${this.fmt(this.pending("target_incline",L??n??0),0)} %</span>
            </div>
            <aa-slider
              novalue
              label="Incline"
              unit="%"
              ?disabled=${!t}
              .min=${a.min}
              .max=${a.max}
              .step=${a.step}
              .value=${this.pending("target_incline",L??n??0)}
              .marker=${n}
              @value-changed=${l=>this.setIncline(l.detail.value)}
            ></aa-slider>
          </div>`:y}
      ${s||this.eid("reset")?x`<div class="chips">
            ${s?x`<button
                  class="chip ${M?"on":""}"
                  title=${M?"Let go of the treadmill, so an app can connect":"Connect Home Assistant to the treadmill"}
                  @click=${()=>{this.setPending("connection",!M),this.call("switch",M?"turn_off":"turn_on",{entity_id:this.eid("connection")})}}
                >
                  ${F(M?pt:n6)} Connection
                  <span class="state">${this.pending("connection",M)?"On":"Off"}</span>
                </button>`:y}
            ${this.eid("reset")?x`<button class="chip" ?disabled=${!t||e==="running"} title="Reset the walk's time, distance and counters" @click=${()=>this.send("reset")}>
                  ${F(bt)} Reset
                </button>`:y}
          </div>`:y}
    `}console(){let e=this.phase();if(!this.reachable())return{blink:!1};let t=yV.filter(V=>this.consoleValue(V)!==void 0);if(e==="paused")return{digits:this.consoleValue("time")??"0:00",item:"time",blink:!0};if(e!=="running"||!t.length)return{digits:this.consoleValue("speed")??"0.0",item:"speed",blink:!1};let C=t[this.scan%t.length];return{digits:this.consoleValue(C),item:C,blink:!1}}consoleValue(e){switch(e){case"speed":{let t=this.kmh();return t===void 0?void 0:this.toShown(t).toFixed(1)}case"time":{let t=this.seconds("elapsed");return t===void 0?void 0:t<3600?K5(t).padStart(5," "):`${Math.floor(t/3600)}:${String(Math.floor(t%3600/60)).padStart(2,"0")}`}case"distance":{let t=this.meters("distance");if(t===void 0)return;let C=this.imperial()?t/1609.344:t/1e3;return C<10?C.toFixed(2):C.toFixed(1)}case"calories":{let t=this.kcal();return t===void 0?void 0:String(Math.min(9999,Math.round(t)))}case"steps":{let t=this.num("steps");return t===void 0?void 0:String(Math.min(9999,Math.round(t)))}}}view(){return{...this.console(),link:this.reachable(),dark:this.dark,tilt:this.tilt??this.tiltTarget()}}renderStage(){return SV(this.view(),this.uid,J7())}renderOverlay(){if(!this.ent("speed"))return y;let e=this.phase(),t=this.kmh(),C=this.seconds("elapsed"),[V,i]=this.distText(this.meters("distance")),o=this.ent("distance")?`${V} ${i}`:"",a=this.kcal(),L=this.incline(),n,s="",M="",l;switch(e){case"running":case"starting":n=x`${e==="starting"&&!t?"0.0":this.fmt(this.toShown(t??0),1)}<span class="u">${this.speedUnit()}</span>`,M=e==="starting"?"Starting":L!==void 0&&L>=.5?`Walking \xB7 ${this.fmt(L,0)} % incline`:"Walking",l=[C!==void 0?K5(C):"",o].filter(Boolean).join(" \xB7 ")||void 0;break;case"paused":n=C!==void 0?K5(C):"Paused",M="Paused",l=[o,a!==void 0?`${this.fmt(a,0)} kcal`:""].filter(Boolean).join(" \xB7 ")||void 0;break;case"stopped":(C??0)>0?(n=K5(C),M="Walk ended",l=[o,a!==void 0?`${this.fmt(a,0)} kcal`:""].filter(Boolean).join(" \xB7 ")||void 0):(n="Ready",M=L!==void 0&&L>=.5?`${this.fmt(L,0)} % incline`:"Stopped");break;case"released":n="Released",s="dim",M="Connection off";break;default:n="Offline",s="dim",M="Out of reach"}return x`<div class="hero left">
      <div class="big ${s}">${n}</div>
      <div class="cap">${M}</div>
      ${l?x`<div class="cap2">${l}</div>`:y}
    </div>`}tiltTarget(){return fV(this.incline()??0)}beltTarget(){return this.reachable()?(this.kmh()??0)*1e3/3.6:0}wantsAnimation(){let e=this.tilt!==void 0&&Math.abs(this.tilt-this.tiltTarget())>1e-4;return this.beltV>.5||this.beltTarget()>.5||e||this.phase()==="running"}onFrame(e,t){this.beltV=l2(this.beltV,this.beltTarget(),420,e),this.beltV<.5&&this.beltTarget()===0&&(this.beltV=0),this.beltPos+=this.beltV*e;let C=this.tiltTarget();if(this.tilt=l2(this.tilt??C,C,.03,e),this.tilt!==this.tiltDrawn){let V=Math.abs(this.tilt-C)<1e-6;(V||t-this.lastDraft>70)&&(this.lastDraft=t,this.paint(V?"final":"draft"))}this.stage?.belt(this.beltPos,this.beltV,this.tilt),this.phase()==="running"&&t-this.scanAt>4e3&&(this.scanAt=t,this.scan++,this.bump())}paint(e){let t=this.tilt??this.tiltTarget();this.stage&&(this.stage.paint({tilt:t,dark:this.dark},e),this.tiltDrawn=t,ZV(this.renderRoot,t))}willUpdate(e){super.willUpdate(e),this.settleHold(),(!this.animationsEnabled||this.tilt===void 0)&&(this.tilt=this.tiltTarget())}updated(e){if(super.updated(e),!this.stage){this.stage=new Z9(this.renderRoot),this.unRestore=wV(()=>{this.stage?.reset(),this.paint("final"),this.stage?.belt(this.beltPos,0,this.tilt??this.tiltTarget())});let C=this.renderRoot.querySelector("canvas.vw-obj");C&&typeof ResizeObserver<"u"&&(this.ro=new ResizeObserver(()=>{this.paint("final"),this.stage?.belt(this.beltPos,this.beltV,this.tilt??this.tiltTarget())}),this.ro.observe(C))}this.tilt!==void 0&&Math.abs(this.tilt-this.tiltTarget())>1e-6&&this.animationsEnabled||this.paint("final"),this.stage.belt(this.beltPos,this.beltV,this.tilt??this.tiltTarget())}};C4.styles=[o1,s1,z`${v1(_V)}`,z`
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
    `];var B0={matte_black:{label:"Matte black",alb:[.019,.0193,.0205],f0:[.04,.04,.043],rough:.46,grain:.05,coat:.006},satin_nickel:{label:"Satin nickel",f0:[.64,.6,.53],rough:.4,brush:.75,grain:.1},satin_chrome:{label:"Satin chrome",f0:[.6,.62,.65],rough:.34,brush:.75,grain:.09},bright_chrome:{label:"Bright chrome",f0:[.8,.81,.83],rough:.05},aged_bronze:{label:"Aged bronze",f0:[.07,.042,.028],rough:.42,brush:.2,grain:.07,wear:[.42,.21,.09],coat:.012},polished_brass:{label:"Polished brass",f0:[.93,.7,.3],rough:.06},satin_brass:{label:"Satin brass",f0:[.8,.62,.32],rough:.4,brush:.75,grain:.1},black_stainless:{label:"Black stainless",f0:[.115,.115,.125],rough:.3,brush:.85,grain:.1},white:{label:"White",alb:[.6,.6,.59],f0:[.045,.045,.045],rough:.3,coat:.05}};function w3(H){return H==="level_lock_plus"?"level_lock_pro":H}var BV={label:"Level Lock Pro",styles:{round:"Round"},finish:"matte_black",view:"interior"},Q2={level_lock_pro:BV,level_lock_plus:{...BV,label:"Level Lock+"},schlage_encode_plus:{label:"Schlage Encode Plus",styles:{century:"Century (modern)",camelot:"Camelot (traditional)"},finish:"matte_black",view:"exterior"},deadbolt:{label:"Generic deadbolt",styles:{round:"Round rose",square:"Square rose"},finish:"satin_nickel",view:"interior"}},un={level:"level_lock_pro",level_lock:"level_lock_pro",level_pro:"level_lock_pro",level_plus:"level_lock_plus",schlage:"schlage_encode_plus",schlage_encode:"schlage_encode_plus",encode:"schlage_encode_plus",encode_plus:"schlage_encode_plus",generic:"deadbolt"};function D0(H){let r=String(H||"").toLowerCase().replace(/\+/g,"_plus").replace(/[\s_-]+/g,"_");return r in Q2?r:un[r]||null}var f2=220,a1=f2/2,O9=H=>H<0?0:H>1?1:H,N1=H=>(H=H<0?0:H>1?1:H,H*H*(3-2*H)),i4=(H,r,e)=>Math.sqrt(H*H+r*r)-e,H4=(H,r,e,t,C)=>{let V=Math.abs(H)-e+C,i=Math.abs(r)-t+C,o=V>0?V:0,a=i>0?i:0;return Math.sqrt(o*o+a*a)+Math.min(Math.max(V,i),0)-C},hn=(H,r,e,t)=>{let C=r-(r<-e?-e:r>e?e:r);return Math.sqrt(H*H+C*C)-t};function j5(H,r){let e=H.length,t=Float64Array.from(H,V=>V[0]),C=Float64Array.from(H,V=>V[1]);return(V,i)=>{V=Math.abs(V);let o=1e9,a=!1;for(let L=1;L<e;L++){let n=t[L-1],s=C[L-1],M=t[L],l=C[L];l>i!=s>i&&V<(n-M)*(i-l)/(s-l)+M&&(a=!a);let p=M-n,m=l-s,u=V-n,f=i-s,h=p*p+m*m,v=h>0?O9((u*p+f*m)/h):0,A=u-p*v,c=f-m*v,b=A*A+c*c;b<o&&(o=b)}return(a?-1:1)*Math.sqrt(o)-r}}var KV=(H,r,e)=>{let t=H+e,C=r+e;return Math.min(Math.max(t,C),0)+Math.sqrt((t>0?t*t:0)+(C>0?C*C:0))-e},jV=(H,r,e)=>H>=0?-3*H:H<=-r?e:-H/r*e,S1=(H,r,e)=>{if(H>=0)return-3*H;if(H<=-r)return e;let t=1+H/r;return e*Math.sqrt(1-t*t)},DV=(H,r,e,t)=>{if(r<=0)return t;let C=-H/(r-H);return e+(t-e)*(C+.28*C*(1-C))},r4=(H,r)=>{let e=Math.imul(H,374761393)+Math.imul(r,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},we=(H,r)=>{let e=Math.floor(H),t=Math.floor(r),C=H-e,V=r-t,i=C*C*(3-2*C),o=V*V*(3-2*V),a=r4(e,t),L=r4(e+1,t),n=r4(e,t+1),s=r4(e+1,t+1);return a+(L-a)*i+(n-a)*o+(a-L-n+s)*i*o},T9=(H,r)=>(we(H*2.3,r*.045)*.6+we(H*.8+17.3,r*.02+5.1)*.4)*2-1,Z3=(H,r)=>we(H*2.9,r*2.9)*2-1,fn=H=>(H/=255,H<=.04045?H/12.92:Math.pow((H+.055)/1.055,2.4));function g3(H){let r=H.rough,e=H.f0,t=H.alb||[0,0,0],C=Math.max(e[0],e[1],e[2],.001),V=!H.alb;return{ar:t[0],ag:t[1],ab:t[2],fr:e[0],fg:e[1],fb:e[2],r2:r*r*.9,ihw:.5/(.2+r*.85),fmax:1-r*.75,k:H.brush||0,iat2:1/Math.pow(.07+r*.14,2),iab2:1/(.62*.62),grain:H.grain||0,coat:H.coat||0,wear:H.wear?1:0,wr:H.wear?H.wear[0]:0,wg:H.wear?H.wear[1]:0,wb:H.wear?H.wear[2]:0,pe:r<.12?6:r<.37?4:3,pk:H.torch!==void 0?H.torch:r<.12?.9:V?.55:.3,pr:V?e[0]/C:1,pg:V?e[1]/C:1,pb:V?e[2]/C:1}}var vn={body:1,trim:2,glass:3,gloss:4,cover:5,screen:6},ge=.004,be=[.3,.17,.045];function QV(H){let r=g3(H),e=g3({...H,rough:H.rough*.88}),t=g3({alb:[.003,.0032,.004],f0:[.026,.028,.033],rough:.05,torch:.34}),C=g3({alb:[.006,.006,.007],f0:[.05,.051,.055],rough:.14,torch:.5}),V=g3({alb:[.019,.0193,.0205],f0:[.04,.04,.043],rough:.46,grain:.05,coat:.006}),i=g3({alb:[.0042,.0044,.005],f0:[.02,.021,.024],rough:.24,torch:.3});return{body:r,trim:e,glass:t,gloss:C,cover:V,screen:i,list:[null,r,e,t,C,V,i]}}var YV=H=>({f0:H.map(fn).map(e=>e*.86+.035),rough:.36,brush:.6,grain:.08}),EV=(H,r,e)=>{let t=Math.hypot(H,r,e);return[H/t,r/t,e/t]},IV=[{at:[-.52,-.64,.57],c:[4.3,4.25,4.15],size:.045,diff:.62,aniso:.5},{at:[.88,-.1,.46],c:[1.3,1.42,1.6],size:.02,diff:.18,aniso:.6},{at:[.05,-.93,.36],c:[2.3,2.3,2.35],size:.07,diff:.12,aniso:.3},{at:[-.2,.86,.47],c:[.26,.25,.25],size:.2,diff:.08,aniso:.3}].map(H=>{let r=EV(H.at[0],H.at[1],H.at[2]),e=EV(r[0],r[1],r[2]+1);return{x:r[0],y:r[1],z:r[2],hx:e[0],hy:e[1],hz:e[2],r:H.c[0],g:H.c[1],b:H.c[2],size:H.size,diff:H.diff,aniso:H.aniso}}),ye=[.3,.31,.33],b3=[.04,.04,.041],Se=.1,zV=.2/a1,k9=.32,$9=.55,Ze=58,R9=0,P9=0,F9=0;function XV(H,r,e,t,C,V,i,o){r+=C*zV,e+=V*zV;let a=1/Math.sqrt(r*r+e*e+t*t);r*=a,e*=a,t*=a;let L=2*t*r,n=2*t*e,s=2*t*t-1,M=.5-n*H.ihw;M=M<0?0:M>1?1:M,M=M*M*(3-2*M);let l=s>=0?1:.3+.7*N1(1+s*1.1),p=(b3[0]+(ye[0]-b3[0])*M)*l,m=(b3[1]+(ye[1]-b3[1])*M)*l,u=(b3[2]+(ye[2]-b3[2])*M)*l,f=Se,h=Se,v=Se,A=H.coat,c=0,b=0,S=0,Z=i!==0||o!==0?H.k:0,_=0,O=0,P=0,K=0,W=0,G=0;if(Z>0){let $=i*r+o*e;_=i-r*$,O=o-e*$,P=-t*$;let T=1/Math.sqrt(_*_+O*O+P*P);_*=T,O*=T,P*=T,K=e*P-t*O,W=t*_-r*P,G=r*O-e*_}for(let $=0;$<IV.length;$++){let T=IV[$],V1=T.size+H.r2,L1=Math.exp((L*T.x+n*T.y+s*T.z-1)/V1)*Math.sqrt(T.size/V1);if(Z>0){let m1=r*T.hx+e*T.hy+t*T.hz;if(m1>.05){let W1=_*T.hx+O*T.hy+P*T.hz,i1=K*T.hx+W*T.hy+G*T.hz;L1+=(Math.exp(-(W1*W1*H.iat2+i1*i1*H.iab2)/(m1*m1))*T.aniso-L1)*Z}else L1*=1-Z}if(p+=T.r*L1,m+=T.g*L1,u+=T.b*L1,A>0){let m1=Math.exp((L*T.x+n*T.y+s*T.z-1)/(T.size+.02))*A;c+=T.r*m1,b+=T.g*m1,S+=T.b*m1}let q1=r*T.x+e*T.y+t*T.z;q1>0&&(f+=T.r*q1*T.diff,h+=T.g*q1*T.diff,v+=T.b*q1*T.diff)}let U=1-t;U=U*U*U*U*U*H.fmax;let e1=H.fr,k=H.fg,I=H.fb;if(H.wear){let $=(1-t)*2.4;$=$>1?1:$,$*=$,e1+=(H.wr-e1)*$,k+=(H.wg-k)*$,I+=(H.wb-I)*$}R9=H.ar*f+(e1+(1-e1)*U)*p+c,P9=H.ag*h+(k+(1-k)*U)*m+b,F9=H.ab*v+(I+(1-I)*U)*u+S}function JV(H,r,e,t,C,V,i){let o=i.x-C,a=i.y-V,L=1/Math.sqrt(o*o+a*a+Ze*Ze),n=Ze*L,s=2*t*((r*o+e*a)*L+t*n)-n;if(s<=0)return 0;for(let M=H.pe;M>0;M--)s*=s;return s*n*H.pk*i.k}var xn=(()=>{let H=new Float32Array(4097);for(let r=0;r<=4096;r++){let e=Math.pow(r/2048,2);e>.6&&(e=.6+.4*(1-Math.exp(-(e-.6)/.4))),H[r]=255*(e<=.0031308?e*12.92:1.055*Math.pow(e,1/2.4)-.055)}return H})(),_3=H=>xn[H<=0?0:H>=4?4096:Math.sqrt(H)*2048|0],B9=new Float32Array(0),$e=new Float32Array(0),ei=H=>{B9.length<H&&(B9=new Float32Array(H),$e=new Float32Array(H))};function ti(H,r,e){let t=e*e,C=e/f2,V=f2/e,i=new Float32Array(t*3),o=new Float32Array(t),a=new Int8Array(t*3),L=new Uint8Array(t),n=H.layers;for(let l=n.length-1;l>=0;l--){let p=n[l],m=r[p.mat],u=vn[p.mat],f=p.brush,h=Math.max(1,Math.floor((p.box[0]+a1)*C)-1),v=Math.max(1,Math.floor((p.box[1]+a1)*C)-1),A=Math.min(e-2,Math.ceil((p.box[2]+a1)*C)+1),c=Math.min(e-2,Math.ceil((p.box[3]+a1)*C)+1),b=A-h+3,S=c-v+3;ei(b*S);let Z=B9,_=$e;for(let O=0,P=0;O<S;O++){let K=(v-1+O+.5)*V-a1;for(let W=0;W<b;W++,P++){let G=(h-1+W+.5)*V-a1,U=p.sdf(G,K);_[P]=U,Z[P]=p.h(G,K,U)}}for(let O=1;O<S-1;O++){let P=v-1+O,K=(P+.5)*V-a1;for(let W=1;W<b-1;W++){let G=O*b+W,U=_[G],e1=.5-U*C;if(e1<=0)continue;e1>1&&(e1=1);let k=P*e+h-1+W,I=1-o[k];if(I<.004)continue;let $=(h-1+W+.5)*V-a1,T=(Z[G-1]-Z[G+1])*.5*C,V1=(Z[G-b]-Z[G+b])*.5*C,L1=1/Math.sqrt(T*T+V1*V1+1);T*=L1,V1*=L1;let q1=p.occ?p.occ($,K,U):1;for(let M1=l+1;M1<n.length;M1++){let T1=n[M1],G1=T1.z-p.z;if(G1<=0)continue;let f5=G1*1.2+5;if($<T1.box[0]-f5||$>T1.box[2]+f5||K<T1.box[1]-f5||K>T1.box[3]+f5)continue;let O3=.6+G1*.5;q1*=1-.5*N1(.5-T1.sdf($-k9*G1,K-$9*G1)/(2*O3));let Q5=T1.sdf($,K);Q5>0&&(q1*=1-.34*Math.exp(-Q5/(.6+G1*.2)))}let m1=0,W1=0,i1=0;if(f)if(f.r){let M1=$-f.x,T1=K-f.y,G1=Math.sqrt(M1*M1+T1*T1)+1e-6;m1=-T1/G1,W1=M1/G1,m.grain&&(i1=m.k?T9(G1,(M1*13+T1*7)/G1):Z3($,K))}else m1=f.x,W1=f.y,m.grain&&(i1=m.k?T9($*W1-K*m1,$*m1+K*W1):Z3($,K));else m.grain&&(i1=Z3($,K));if(XV(m,T,V1,L1,$,K,m1,W1),p.glare){let M1=p.glare($,K);R9+=M1,P9+=M1,F9+=M1*1.05}let O1=q1*(1+i1*m.grain),Z1=I*e1;i[k*3]+=R9*O1*Z1,i[k*3+1]+=P9*O1*Z1,i[k*3+2]+=F9*O1*Z1,o[k]+=Z1,!L[k]&&e1>.5&&(L[k]=u,a[k*3]=T*127,a[k*3+1]=V1*127,a[k*3+2]=L1*127)}}}let s=new Uint8ClampedArray(t*4),M=H.outline||n[0].sdf;for(let l=0,p=0;l<e;l++){let m=(l+.5)*V-a1;for(let u=0;u<e;u++,p++){let f=o[p],h=f;if(f<.996){let c=(u+.5)*V-a1,b=.3*N1(.5-M(c-2.5,m-5.5)/22),S=.34*N1(.5-M(c-.7,m-1.5)/4.4);h=f+(1-f)*(b+S-b*S)}if(h<.003)continue;let v=p*4,A=r4(u,l)-.5;s[v]=_3(i[p*3]/h)+A,s[v+1]=_3(i[p*3+1]/h)+A,s[v+2]=_3(i[p*3+2]/h)+A,s[v+3]=h*255}}return{px:e,rgba:s,nrm:a,mid:L}}function Oe(H,r,e,t,C,V,i){let o=t.turn,a=e.px,L=a/f2,n=f2/a,s=C[o.mat],M=o.brush,l=Math.cos(V),p=Math.sin(V),m=k9*o.lift,u=$9*o.lift,f=k9*l+$9*p,h=$9*l-k9*p,v=.6+o.lift*.5,A=o.rad+2,c=Math.max(1,Math.floor((o.cx-A+a1)*L)),b=Math.max(1,Math.floor((o.cy-A+a1)*L)),S=Math.min(a-2,Math.ceil((o.cx+A+m+v+a1)*L)),Z=Math.min(a-2,Math.ceil((o.cy+A+u+v+a1)*L)),_=S-c+3,O=Z-b+3;ei(_*O);let P=B9,K=$e;for(let W=0,G=0;W<O;W++){let U=(b-1+W+.5)*n-a1-o.cy;for(let e1=0;e1<_;e1++,G++){let k=(c-1+e1+.5)*n-a1-o.cx,I=k*l+U*p,$=U*l-k*p,T=o.sdf(I,$);K[G]=T,P[G]=o.h(I,$,T)}}for(let W=1;W<O-1;W++){let G=b-1+W,U=(G+.5)*n-a1-o.cy;for(let e1=1;e1<_-1;e1++){let k=W*_+e1,I=c-1+e1,$=(G*a+I)*4,T=(I+.5)*n-a1-o.cx,V1=K[k],L1=r[$],q1=r[$+1],m1=r[$+2],W1=r[$+3];if(o.lift>0&&W1>0&&V1>-1){let O1=T-m,Z1=U-u,M1=1-.36*N1(.5-o.sdf(O1*l+Z1*p,Z1*l-O1*p)/(2*v));V1>0&&(M1*=1-.2*Math.exp(-V1/1.5)),L1*=M1,q1*=M1,m1*=M1}let i1=.5-V1*L;if(i1>0){i1>1&&(i1=1);let O1=T*l+U*p,Z1=U*l-T*p,M1=(P[k-1]-P[k+1])*.5*L,T1=(P[k-_]-P[k+_])*.5*L,G1=1/Math.sqrt(M1*M1+T1*T1+1);M1*=G1,T1*=G1;let f5=0,O3=0,Q5=0;if(M)if(M.r){let D1=Math.sqrt(T*T+U*U)+1e-6;f5=-U/D1,O3=T/D1,s.grain&&(Q5=s.k?T9(D1,(O1*13+Z1*7)/D1):Z3(O1,Z1))}else f5=M.x*l-M.y*p,O3=M.x*p+M.y*l,s.grain&&(Q5=s.k?T9(O1*M.y-Z1*M.x,O1*M.x+Z1*M.y):Z3(O1,Z1));else s.grain&&(Q5=Z3(O1,Z1));XV(s,M1,T1,G1,T+o.cx,U+o.cy,f5,O3);let G9=(o.occ?o.occ(O1,Z1,V1,f,h):1)*(1+Q5*s.grain),X2=R9*G9,J2=P9*G9,e5=F9*G9;if(o.ink){let D1=o.ink(O1,Z1,L);X2+=(ge-X2)*D1,J2+=(ge-J2)*D1,e5+=(ge-e5)*D1}if(o.pin){let D1=o.pin(O1,Z1,L);X2+=(be[0]-X2)*D1,J2+=(be[1]-J2)*D1,e5+=(be[2]-e5)*D1}if(X2=_3(X2),J2=_3(J2),e5=_3(e5),i){let D1=JV(s,M1,T1,G1,T+o.cx,U+o.cy,i);D1>0&&(X2+=(255-X2)*Math.min(1,D1*s.pr),J2+=(255-J2)*Math.min(1,D1*s.pg),e5+=(255-e5)*Math.min(1,D1*s.pb))}L1+=(X2-L1)*i1,q1+=(J2-q1)*i1,m1+=(e5-m1)*i1,i1*255>W1&&(W1=i1*255)}H[$]=L1,H[$+1]=q1,H[$+2]=m1,H[$+3]=W1}}return[c,b,S-c+1,Z-b+1]}function Ci(H,r,e,t){let{px:C,rgba:V,nrm:i,mid:o}=r,a=f2/C,L=e.list;H.set(V);for(let n=0,s=0;n<C;n++){let M=(n+.5)*a-a1;for(let l=0;l<C;l++,s++){let p=o[s];if(!p)continue;let m=L[p],u=JV(m,i[s*3]/127,i[s*3+1]/127,i[s*3+2]/127,(l+.5)*a-a1,M,t);if(u<=.004)continue;let f=s*4;H[f]+=(255-H[f])*Math.min(1,u*m.pr),H[f+1]+=(255-H[f+1])*Math.min(1,u*m.pg),H[f+2]+=(255-H[f+2])*Math.min(1,u*m.pb)}}}var h5=(H,r,e)=>({box:[H-e,r-e,H+e,r+e],sdf:(t,C)=>i4(t-H,C-r,e)}),NV=(H,r)=>({box:[-r,-r,r,r],sdf:(e,t)=>{let C=Math.sqrt(e*e+t*t);return Math.max(C-r,H-C)}}),_e=(H,r,e,t,C)=>({box:[H-e,r-t,H+e,r+t],sdf:(V,i)=>H4(V-H,i-r,e,t,C)}),T0=(H,r)=>({r:1,x:H,y:r}),R0={r:0,x:0,y:1},ke=(H,r,e,t,C)=>[[0,H+C],[r-C,H+C],[t-C,e-C],[0,e-C]],P0=Math.PI/2,F0=(H,r,e,t,C,V,i)=>Array.from({length:i+1},(o,a)=>{let L=C+(V-C)*a/i;return[H+e*Math.cos(L),r+t*Math.sin(L)]}),Te=H=>(H[0][0]=0,H[H.length-1][0]=0,H);function _9(H,r,e,t,C,V,i){return Te([...F0(0,e-3.2,t,e-3.2-r,-P0,0,16),...F0(t+3.2,e-3.2,3.2,3.2,Math.PI,P0,4),[H,e],[H,C],...F0(i+3.2,C+3.2,3.2,3.2,-P0,-Math.PI,4),...F0(0,C+3.2,i,V-C-3.2,0,P0,16)])}var gn=(H,r,e,t,C,V)=>Te([...F0(0,e,H,e-r,-P0,0,14),...F0(0,C,t,V-C,0,P0,14)]),WV=H=>{let r=C=>+C.toFixed(2),e=H.map(C=>`${r(C[0])} ${r(C[1])}`),t=H.slice(1,-1).reverse().map(C=>`${r(-C[0])} ${r(C[1])}`);return`<path d="M ${e.concat(t).join(" L ")} Z"/>`},w9=(H,r,e,t)=>({cx:H,cy:r,lift:0,rad:e,mat:"body",brush:T0(0,0),sdf:(C,V)=>i4(C,V,e),h:(C,V,i)=>S1(i,1.1,.7)+1.6*(1-(C*C+V*V)/(e*e)),occ:(C,V,i)=>1-.72*N1((i+1)/.8),ink:(C,V,i)=>{let o=H4(C,V+.1*e,.085*e,.42*e,.04*e);return o=Math.min(o,i4(C,V-.3*e,.2*e)),o=Math.min(o,H4(C+.13*e,V-.1*e,.1*e,.085*e,.04*e)),O9(.5-o*i)},pin:t?(C,V,i)=>O9(.5-H4(C,V-.66*e,.15*e,.13*e,.03*e)*i):null}),bn=(H,r,e,t,C)=>({cx:H,cy:r,lift:C,rad:e+t,mat:"trim",brush:R0,sdf:(V,i)=>hn(V,i,e,t),h:(V,i,o)=>S1(o,t*.5,t*.42)}),yn=H=>{let r=.14*H,e=2.2,t=(C,V)=>KV(V+e,r-Math.abs(C),6);return{cx:0,cy:0,lift:8,rad:H,mat:"body",brush:R0,sdf:(C,V)=>i4(C,V,H),h:(C,V,i)=>{if(i>=0)return-3*i;let o=Math.abs(C),a=S1(i,1.6,1.4),L=t(C,i);if(L<0){let s=L>-2.6?2.4*(1-Math.sqrt(1-Math.pow(1+L/2.6,2))):0;return a+s-.44*(o-r)}let n=o<r?S1(o-r,r*.8,7.5)*N1(-i/7):0;return a+2.4+n},occ:(C,V,i,o)=>{let a=t(C,i);if(a>=0)return 1;let L=N1(1-(Math.abs(C)-r)/(75*Math.abs(o)+1));return(C*o>0?1-.5*L:1+.3*Math.min(1,Math.abs(o)*3)*L)*(1-.3*Math.exp(a/2))}}},Sn=(H,r)=>{let e=j5(ke(-36.5,10.4,36,13.8,2),2),t=j5(ke(-33,7.9,32,11,1.4),1.4);return{cx:H,cy:r,lift:6,rad:39,mat:"trim",brush:R0,sdf:e,h:(C,V,i)=>{if(i>=0)return-3*i;let o=t(C,V);return o>=0?S1(i,1.5,1.3):1.3+jV(o,3.6,7)+(1.3*(1-C*C/121)-.07*C-.03*V)*N1(-o/3.6)}}};function GV(H,r){let e=(a,L,n,s)=>`<g class="key" style="--i:${a}" transform="translate(${L} ${n})">${s}</g>`,t=(a,L,n,s)=>e(L,n,s,`<text>${a}</text>`),C=(a,L="")=>`<path class="rim ${L}" d="${a}"/><path class="core" d="${a}"/>`,V='<path class="wave" d="M -8.4 -4.4 A 6.2 6.2 0 0 0 -8.4 4.4 M -11.6 -6.4 A 9 9 0 0 0 -11.6 6.4 M 8.4 -4.4 A 6.2 6.2 0 0 1 8.4 4.4 M 11.6 -6.4 A 9 9 0 0 1 11.6 6.4"/>',i=C("M -7.2 0 L 0 -6.4 L 7.2 0 M -5.3 -1.5 V 6 H 5.3 V -1.5"),o=`<g class="shackle">${C("M -3.5 -0.4 V -2.6 A 3.5 3.5 0 0 1 3.5 -2.6 V -0.4","state")}</g>${C("M -5.8 -0.4 H 5.8 V 6 H -5.8 Z","state")}`;return`<g class="keys">
        ${[1,2,3,4,5,6,7,8,9].map((a,L)=>t(a,L,(L%3-1)*H,r[Math.floor(L/3)])).join("")}
        ${e(4,0,r[1],V)}
        ${e(9,-H,r[3],i)}
        ${t(0,10,0,r[3])}
        <g class="padlock">${e(11,H,r[3],o)}</g>
      </g>`}var UV={level_lock_pro(H,r){let C={...NV(61.74,84),mat:"body",z:11,brush:T0(0,0),h:(L,n)=>{let s=Math.sqrt(L*L+n*n),M=Math.min(1,(84-s)/(84-61.74));return S1(s-84,3,2.6)+11*Math.sin(M*1.5708)+S1(61.74-s,1.8,1.8)-1.8}},V={...NV(.692*84,61.74+.5),mat:"trim",z:6.3,brush:T0(0,0),h:(L,n,s)=>S1(s,.9,.6)+.45*(Math.sqrt(L*L+n*n)-.692*84)},i={outline:(L,n)=>i4(L,n,84),halo:[108,108],ring:'<circle r="90"/>'};if(r==="exterior"){let L=58.29599999999999,n=.355*84,s=.132*84,M={...h5(0,0,L),mat:"glass",z:5.6,h:(p,m)=>-.5*Math.exp(-Math.pow((m-n)/.4,2)),occ:(p,m)=>1-.6*Math.exp(-Math.pow((m-n)/.32,2)),glare:(p,m)=>{let u=m>n,f=u?(p-.3*L)*.93+(m-.54*L)*.36:(p-.28*L)*.93+(m+L)*.36,h=1-.5*O9((m+L)/(1.9*L));return(u?.065:.13)*h*N1(-f/2.6)}},l={...h5(0,s,.283*84),mat:"gloss",z:7.4,h:(p,m,u)=>S1(u,2.2,1.8)-1.3*N1((-u-2.5)/1)};return{...i,layers:[M,V,l,C],turn:w9(0,s,.238*84,!0),fx:""}}let o={...h5(0,0,.7*84),mat:"body",z:5.6,h:()=>0,occ:()=>.55},a={...h5(0,.668*84,1.5),mat:"gloss",z:5.9,h:(L,n,s)=>S1(s,1.5,.8)};return{...i,layers:[o,a,V,C],turn:yn(.638*84),fx:`<circle class="led-dot" cy="${(.668*84).toFixed(1)}" r="0.75"/>`}},schlage_encode_plus(H,r){let e=H==="camelot";if(r==="interior"){let p=e?_9(52,-100,-86,40.5,80,100,45):null,m=p?j5(p,0):(A,c)=>H4(A,c,52,100,2.4),u=e?j5(Te([[0,17],[52.5,17],...F0(0,75,41,9.5,0,P0,12)]),0):j5(ke(17,52.5,86,46,2),2),f={box:[-52,-100,52,100],sdf:m,mat:"body",z:10,brush:R0,h:(A,c,b)=>b>=0?-3*b:DV(b,u(A,c),S1(b,1.2,1),5)},h=e?A=>21+11*(1-A*A/2704):()=>21;return{layers:[f,{box:[-52,-100,52,33],sdf:(A,c)=>KV(m(A,c),c-h(A),.5),mat:"cover",z:11.6,h:(A,c,b)=>S1(b,1.5,1.3)+(e?3.4:1.2)*(1-A*A/2704)}],outline:m,turn:Sn(0,21),halo:[82,112],ring:e?WV(_9(58,-106,-92,44,86,106,48.5)):'<rect x="-58" y="-106" width="116" height="212" rx="7"/>',fx:""}}let t=57,C=[-49.8,-31.5,-13.3,4.9],V=57;if(e){let s=_9(t,-96,-75.5,47.5,68.8,96,46),M=j5(s,0),l=j5(gn(43.8,-73.4,-60.8,43.8,12.3,21),2),p=(h,v)=>Math.min(l(h,v)-2.4,l(h,v-5.6)-2),m={box:[-t,-96,t,96],sdf:M,mat:"body",z:8,brush:R0,h:(h,v,A)=>{if(A>=0)return-3*A;let c=Math.min(1,-A/(7.5+8.5*N1((v-52)/34))),b=6*(c+.28*c*(1-c)),S=p(h,v);if(S>=0)return b;let Z=Math.max(0,l(h,v));return b-2*(1-Z/(Z-S))}},u={box:[-46,-76,46,24],sdf:l,mat:"screen",z:8.2,h:(h,v,A)=>S1(A,.8,.4),occ:(h,v,A)=>1-.35*Math.exp(A/1.6)},f={...h5(0,V,12.2),mat:"trim",z:10.6,brush:T0(0,V),h:(h,v,A)=>S1(A,2,1.7)-1.1*N1((-A-2.1)/.9)};return{layers:[m,u,f],outline:M,turn:w9(0,V,9.6),halo:[t+30,110],ring:WV(_9(t+6,-102,-81.5,50.5,74.8,102,49)),fx:GV(29,C)}}let i=95,o=j5([[0,-85.5],[48,-85.5],[48,20.4],[42.5,77.5],[0,77.5]],1.5),a={..._e(0,0,t,i,2.6),mat:"body",z:8,brush:R0,h:(s,M,l)=>l>=0?-3*l:DV(l,o(s,M),S1(l,1.2,1),6)},L={..._e(0,-29.6,45.5,50,2.7),mat:"screen",z:8.3,h:(s,M,l)=>S1(l,.8,.4),occ:(s,M,l)=>1-.3*Math.exp(l/1.6)},n={...h5(0,V,12.5),mat:"gloss",z:9.6,h:(s,M,l)=>S1(l,2,1.6)-1.1*N1((-l-2.2)/.9)};return{layers:[a,L,n],turn:w9(0,V,9.9),halo:[t+30,i+14],ring:`<rect x="${-t-6}" y="${-i-6}" width="${t*2+12}" height="${i*2+12}" rx="7.5"/>`,fx:GV(29,C)}},deadbolt(H,r){let e=H==="square",t=e?64:70,C=e?{..._e(0,0,t,t,13),mat:"body",z:9,brush:R0,h:(o,a,L)=>jV(L,5.5,4.4)+1.5*N1((-L-11)/2.4)}:{...h5(0,0,t),mat:"body",z:9,brush:T0(0,0),h:(o,a,L)=>S1(L,8.5,6.5)+1.8*N1((-L-14)/2.6)+1.2*(1-(o*o+a*a)/(t*t))},V={halo:[t+32,t+32],ring:e?`<rect x="${-t-7}" y="${-t-7}" width="${t*2+14}" height="${t*2+14}" rx="20"/>`:`<circle r="${t+7}"/>`,fx:""};if(r==="exterior"){let o={...h5(0,0,30),mat:"trim",z:13,brush:T0(0,0),h:(a,L,n)=>S1(n,8,5)-1.2*N1((-n-7.4)/1.6)};return{...V,layers:[C,o],turn:w9(0,0,19)}}let i={...h5(0,0,20),mat:"trim",z:11.2,brush:T0(0,0),h:(o,a,L)=>S1(L,3.4,2.4)};return{...V,layers:[C,i],turn:bn(0,0,22,11,9)}}},qV=new Map;function ri(H,r,e){let t=w3(H),C=`${t}|${r}|${e}`,V=qV.get(C);return V||(V=(UV[t]||UV.deadbolt)(r,e),qV.set(C,V)),V}var y3=new Map;function Hi(H,r){let e=y3.get(H);return e?y3.delete(H):e=r(),y3.set(H,e),y3.size>16&&y3.delete(y3.keys().next().value),e}var V4=[],D9=0;function E9(H){V4.includes(H)||V4.push(H),D9||(D9=requestAnimationFrame(Vi))}function Vi(){D9=0;let H=performance.now();for(;V4.length&&performance.now()-H<8;)V4.shift().renderArt();V4.length&&(D9=requestAnimationFrame(Vi))}var S3=Math.PI/180,ii={unlocked:0,locked:90*S3,locking:62*S3,unlocking:28*S3,jammed:44*S3,open:-22*S3,opening:-22*S3,unknown:0};function oi(H,r){let e=t=>`${(t/f2*100).toFixed(1)}%`;return`<div class="art" style="--dlc-halo:${e(H.halo[0])} ${e(H.halo[1])}">
      <div class="halo"></div>
      <div class="shake">
        <canvas class="lock"></canvas>
        <svg class="fx" viewBox="${-a1} ${-a1} ${f2} ${f2}" aria-hidden="true" focusable="false">
          ${H.fx}
          ${r?`<g class="ring">${H.ring}</g>`:""}
          <g class="burst">${H.ring}</g>
        </svg>
      </div>
    </div>`}var ai={lock:"locked",unlock:"unlocked",open:"open"},Zn={lock:"locking",unlock:"unlocking",open:"opening"};function Re(H,r){return(e,t,C,V)=>{let i=String(V.entity_id??"");return t==="lock"&&i===H&&ai[C]?(r.transitional&&setTimeout(()=>e.set(i,Zn[C]),250),setTimeout(()=>{let o=r.by?.(C);e.set(i,ai[C],o===void 0?void 0:{changed_by:o})},r.delay),!0):t==="switch"?(e.set(i,C==="turn_on"?"on":C==="turn_off"||e.get(i)?.state==="on"?"off":"on"),!0):t==="select"&&C==="select_option"?(e.set(i,String(V.option??"")),!0):!1}}function _n(){let H="demo_level_lock",r="lock.front_door";return{platform:"matter",device:X(H,"Level Home Inc.","Level Lock Pro","Front Door",{sw_version:"1.6.0",area_id:"entry"}),entities:[{entity_id:r,state:"locked",attributes:{friendly_name:"Front Door",supported_features:0}},{entity_id:"sensor.front_door_battery",state:"86",attributes:{friendly_name:"Front Door Battery",device_class:"battery",unit_of_measurement:"%",state_class:"measurement"},reg:{entity_category:"diagnostic"}},{entity_id:"sensor.front_door_battery_voltage",state:"3.06",attributes:{friendly_name:"Front Door Battery voltage",device_class:"voltage",unit_of_measurement:"V",state_class:"measurement"},reg:{entity_category:"diagnostic",translation_key:"battery_voltage"}}],service:Re(r,{transitional:!0,delay:1600})}}function wn(){let H="demo_schlage_lock",r="lock.back_door",e="back_door";return{platform:"schlage",device:X(H,"Schlage","BE499WB","Back Door",{sw_version:"10.00.00264744",area_id:"kitchen"}),entities:[{entity_id:r,state:"unlocked",attributes:{friendly_name:"Back Door",supported_features:0,changed_by:"keypad - Guest"}},{entity_id:`sensor.${e}_battery`,state:"34",attributes:{friendly_name:"Back Door Battery",device_class:"battery",unit_of_measurement:"%",state_class:"measurement"},reg:{entity_category:"diagnostic"}},{entity_id:`binary_sensor.${e}_keypad_disabled`,state:"off",attributes:{friendly_name:"Back Door Keypad disabled",device_class:"problem"},reg:{entity_category:"diagnostic",translation_key:"keypad_disabled"}},{entity_id:`switch.${e}_beeper`,state:"on",attributes:{friendly_name:"Back Door Keypress Beep",device_class:"switch"},reg:{entity_category:"config",translation_key:"beeper"}},{entity_id:`switch.${e}_1_touch_locking`,state:"on",attributes:{friendly_name:"Back Door 1-Touch Locking",device_class:"switch"},reg:{entity_category:"config",translation_key:"lock_and_leave"}},{entity_id:`select.${e}_auto_lock_time`,state:"0",attributes:{friendly_name:"Back Door Auto-lock time",options:["0","15","30","60","120","240","300"]},reg:{entity_category:"config",translation_key:"auto_lock_time"}}],service:Re(r,{transitional:!1,delay:2600,by:()=>"mobile device - Guest"})}}function kn(){let H="demo_zwave_deadbolt",r="lock.side_door";return{platform:"zwave_js",device:X(H,"Yale","Assure Lock SL, Touchscreen Deadbolt","Side Door",{model_id:"YRD256",sw_version:"1.2",area_id:"mudroom"}),entities:[{entity_id:r,state:"locked",attributes:{friendly_name:"Side Door",supported_features:0}},{entity_id:"sensor.side_door_battery_level",state:"58",attributes:{friendly_name:"Side Door Battery level",device_class:"battery",unit_of_measurement:"%",state_class:"measurement"},reg:{entity_category:"diagnostic"}}],service:Re(r,{transitional:!1,delay:1200})}}function Li(H){return H==="schlage"?wn():H==="deadbolt"?kn():_n()}function ni(H){return H.entities.find(r=>r.entity_id.startsWith("lock."))?.entity_id??"lock.front_door"}var $n="door-lock-card-editor",si={locked:{pose:"locked",tone:"locked",label:"Locked"},unlocked:{pose:"unlocked",tone:"unlocked",label:"Unlocked"},locking:{pose:"locking",tone:"pending",label:"Locking\u2026",pending:!0},unlocking:{pose:"unlocking",tone:"pending",label:"Unlocking\u2026",pending:!0},opening:{pose:"opening",tone:"pending",label:"Opening\u2026",pending:!0},open:{pose:"open",tone:"unlocked",label:"Open"},jammed:{pose:"jammed",tone:"jammed",label:"Jammed"},unavailable:{pose:"unknown",tone:"unavailable",label:"Unavailable"},unknown:{pose:"unknown",tone:"unavailable",label:"Unknown"}},Mi={locked:["locked"],unlocked:["unlocked"],locking:["locking","locked"],unlocking:["unlocking","unlocked"],opening:["opening","open","unlocking","unlocked"],open:["open","unlocked"],jammed:["jammed","unlocked","locked"],unavailable:["unavailable","unknown","locked","unlocked"],unknown:["unknown","unavailable","locked","unlocked"]},Pe=["locked","unlocked","locking","unlocking","jammed","open","opening","unavailable"],N9={vertical:190,horizontal:150,compact:60},On=1,Y2={layout:"vertical",show_name:!0,show_status:!0,show_battery:!0,show_last_changed:!0,last_changed_format:"relative",show_changed_by:!0,show_buttons:!1,show_indicator:!0,confirm:"none",animation_duration:700,battery_low_threshold:20,image_transition:"fade",image_fit:"contain"},$3=H=>Array.isArray(H)&&H.length>=3?`rgb(${H.slice(0,3).map(Number).join(", ")})`:typeof H=="string"&&H.trim()?H.trim():null,k3=(H,r,e)=>{H.dispatchEvent(new CustomEvent(r,{detail:e,bubbles:!0,composed:!0}))},Tn=H=>/\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(H||""),Rn=(H,r,e)=>{try{return H?.localize?.(r)||e}catch{return e}},O2={locked:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 10.5V8a4.5 4.5 0 0 1 9 0v2.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="currentColor"/></svg>',unlocked:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 10.5V8a4.5 4.5 0 0 1 8.7-1.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="currentColor"/></svg>',open:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V4.5A1.5 1.5 0 0 1 6.5 3H15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M9 4.2 17.6 2.6A1 1 0 0 1 18.8 3.6V20.4a1 1 0 0 1-1.2 1L9 19.8Z" fill="currentColor"/><path d="M3 21h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',clock:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',alert:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2.5 20h19Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 9.5v5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="17.3" r="1.1" fill="currentColor"/></svg>',battery:'<svg class="batt-icon" viewBox="0 0 26 12" aria-hidden="true"><rect x="0.8" y="0.8" width="21.4" height="10.4" rx="2.6" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="23.2" y="3.6" width="2.2" height="4.8" rx="1" fill="currentColor"/><rect class="batt-fill" x="2.9" y="2.9" width="17.2" height="6.2" rx="1.2" fill="currentColor"/></svg>'},li=typeof window<"u"&&window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)"):{matches:!1};function I9(H,r){try{let e=r?H?.entities?.[r]:void 0,t=e?.device_id?H?.devices?.[e.device_id]:void 0,C=[t?.manufacturer,t?.model,t?.name,e?.platform].filter(Boolean).join(" ").toLowerCase();if(/\blevel\b/.test(C))return/\+|\bplus\b/.test(C)&&!/\bpro\b/.test(C)?"level_lock_plus":"level_lock_pro";if(/schlage|allegion|encode/.test(C))return"schlage_encode_plus"}catch{}return"deadbolt"}function Fe(H,r){if(!(!H?.entities||!r)){for(let e of Object.values(H.entities))if(e.device_id===r&&e.entity_id.startsWith("lock.")&&H.states[e.entity_id])return e.entity_id}}var Pn=H=>{let r=D0(H);return r==="schlage_encode_plus"?"schlage":r==="deadbolt"?"deadbolt":"level"},di=`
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
  `,z9=class extends HTMLElement{constructor(){super();this._entity="";this._demoLock="";this._pending=null;this._armed=null;this._error=null;this._displayState=null;this._sig=null;this._buildKey=null;this._quiet=!1;this._held=!1;this._batCache=null;this._imgLayer=null;this._imgSrc=null;this._turn={angle:0,vel:0,target:0,pending:!1,still:!1,wobble:0,cheer:0,rate:8,last:0};this._torch={x:0,y:0,k:0,goalX:0,goalY:0,goal:0};this._sweep=0;this._model=null;this._base=null;this._baseKey=null;this._ctx=null;this._lit=!1;this._raf=0;this._onResize=()=>{this._el?.canvas&&E9(this)};this._frame=e=>{if(this._raf=0,!this._el||!this._model)return;let t=this._turn,C=this._torch,V=t.last?Math.min(.05,(e-t.last)/1e3):.016;t.last=e;let i=!1,o=t.rate,a=Math.ceil(V/.004),L=V/a;for(let l=0;l<a;l++)t.vel+=(-o*o*(t.angle-t.target)-2*.74*o*t.vel)*L,t.angle+=t.vel*L;let n=Math.abs(t.angle-t.target);if(n<.002&&Math.abs(t.vel)<.03?(t.angle=t.target,t.vel=0):i=!0,t.cheer&&n<.07){let l=t.cheer;t.cheer=0,this._arrive(l)}let s=li.matches||t.still;t.wobble=t.pending&&!s?Math.min(1,t.wobble+V*2.5):Math.max(0,t.wobble-V*5),t.wobble>0&&(i=!0);let M=t.angle+Math.sin(e/150)*.055*t.wobble;if(this._sweep){let l=(e-this._sweep)/650;l>=1||C.goal>0?(this._sweep=0,C.goal||(C.k=0)):l>=0&&(C.x=-100+200*l,C.y=-55+50*l,C.k=Math.sin(Math.PI*l)*.8),i=!0}else{let l=1-Math.exp(-V*14);C.x+=(C.goalX-C.x)*l,C.y+=(C.goalY-C.y)*l,C.k+=(C.goal-C.k)*(1-Math.exp(-V*9)),Math.abs(C.goal-C.k)<.004?C.k=C.goal:i=!0,C.k>0&&Math.abs(C.goalX-C.x)+Math.abs(C.goalY-C.y)>.3&&(i=!0)}this._paint(M),i&&(this._raf=requestAnimationFrame(this._frame))};this.attachShadow({mode:"open"})}static getConfigElement(){return document.createElement($n)}static getStubConfig(e){let t=Object.keys(e?.states??{}).filter(C=>C.startsWith("lock."));return t.length?{entity:t[0],lock_type:I9(e,t[0])}:{demo:!0}}setConfig(e){if(!e||typeof e!="object")throw new Error("Invalid configuration");if(!e.entity&&!e.device&&!e.demo)throw new Error("Please set a lock entity, e.g. entity: lock.front_door");if(e.entity&&String(e.entity).split(".")[0]!=="lock")throw new Error(`"${e.entity}" is not a lock entity (expected lock.*)`);if(e.lock_type&&!D0(e.lock_type))throw new Error(`Unknown lock_type "${e.lock_type}". Use one of: ${Object.keys(Q2).join(", ")}`);let t=this._config;t&&(t.entity!==e.entity||t.device!==e.device||!!t.demo!=!!e.demo)&&(this._pending=null,this._displayState=null),this._config={...e},this._buildKey=null,this._sig=null,this._batCache=null,this._setupDemo(),this._render()}set hass(e){this._liveHass=e,!this._demo&&(this._hass=e,this._render())}get hass(){return this._liveHass}connectedCallback(){this._timer=setInterval(()=>this._updateChanged(),3e4),window.addEventListener("resize",this._onResize),this._demo&&!this._demoUnsub&&this._subscribeDemo(),this._sig=null,this._render(),this._watchArt(),this._model&&this._wake()}disconnectedCallback(){clearInterval(this._timer),clearTimeout(this._pendingTimer),clearTimeout(this._armTimer),clearTimeout(this._errorTimer),clearTimeout(this._holdTimer),clearTimeout(this._dblTimer),window.removeEventListener("resize",this._onResize),this._resizeObserver?.disconnect(),cancelAnimationFrame(this._raf),this._raf=0,this._demoUnsub?.(),this._demoUnsub=void 0}getCardSize(){let e=this._config?this._resolve():null;return e?e.layout==="compact"?e.showButtons?2:1:e.layout==="horizontal"?Math.max(3,Math.ceil(e.artSize/50)):2+Math.ceil(e.artSize/50)+(e.showButtons?1:0):5}getGridOptions(){let e=this._config?.layout||Y2.layout;return e==="compact"?{columns:6,min_columns:4,rows:"auto"}:e==="horizontal"?{columns:12,min_columns:6,rows:"auto"}:{columns:6,min_columns:4,rows:"auto"}}_setupDemo(){let e=!!this._config?.demo,t=Pn(this._config?.lock_type);if(e&&this._demo&&this._demoKind===t)return;if(this._demoUnsub?.(),this._demoUnsub=void 0,this._demo=void 0,!e){this._hass=this._liveHass;return}let C=Li(t);this._demo=new j0().add(C),this._demoKind=t,this._demoLock=ni(C),this._hass=this._demo.snapshot(),this.isConnected&&this._subscribeDemo()}_subscribeDemo(){let e=this._demo;e&&(this._demoUnsub=e.subscribe(t=>{this._demo===e&&(this._hass=t,this._render())}))}_entityId(){let e=this._config;return e?this._demo?this._demoLock:e.entity?e.entity:Fe(this._hass,e.device)??"":""}_resolve(){let e=this._config,t=m=>e[m]!==void 0&&e[m]!==null&&e[m]!==""?e[m]:Y2[m],C=D0(e.lock_type)||I9(this._hass,this._entity||this._entityId()),V=Q2[C],i=e.lock_style&&V.styles[e.lock_style]?e.lock_style:Object.keys(V.styles)[0],o=e.view==="exterior"||e.view==="interior"?e.view:V.view,a=e.layout==="vertical"||e.layout==="horizontal"||e.layout==="compact"?e.layout:Y2.layout,L=$3(e.color),n=e.finish||(L?"custom":V.finish);n!=="custom"&&!B0[n]&&(n=V.finish);let s=e.images&&typeof e.images=="object"?e.images:{},M=Pe.some(m=>typeof s[m]=="string"&&s[m].trim()),l=Number(e.art_size)>0?Number(e.art_size):N9[a],p=e.animations===!1;return{type:C,style:i,view:o,layout:a,finish:n,customColor:L,images:s,hasImages:M,artSize:l,showIndicator:!!t("show_indicator"),showName:!!t("show_name"),showStatus:!!t("show_status"),showBattery:!!t("show_battery"),showChanged:!!t("show_last_changed"),showChangedBy:!!t("show_changed_by"),showButtons:!!t("show_buttons"),changedFormat:e.last_changed_format==="absolute"||e.last_changed_format==="both"?e.last_changed_format:"relative",confirm:e.confirm===!0?"unlock":["none","unlock","lock","both"].includes(e.confirm)?e.confirm:Y2.confirm,duration:p?0:Math.max(0,Number(t("animation_duration"))||0),lowBattery:Number(t("battery_low_threshold"))||20,transition:["fade","slide","zoom","flip","none"].includes(e.image_transition)?e.image_transition:Y2.image_transition,imageFit:["contain","cover","fill","scale-down"].includes(e.image_fit)?e.image_fit:Y2.image_fit,still:p}}_finish(e){if(e.finish==="custom"&&e.customColor){let C=this._resolveColor(e.customColor);if(C)return{key:`rgb${C.join(",")}`,spec:YV(C)}}let t=B0[e.finish]?e.finish:Q2[e.type].finish;return{key:t,spec:B0[t]}}_resolveColor(e){try{let t=document.createElement("span");if(t.style.color=e,!t.style.color)return null;this.shadowRoot.appendChild(t);let C=getComputedStyle(t).color||e;t.remove();let V=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});return V?(V.fillStyle="#000",V.fillStyle=C,V.fillRect(0,0,1,1),[...V.getImageData(0,0,1,1).data.slice(0,3)]):null}catch{return null}}_render(){if(!this._config||!this._hass)return;let e=this._entityId();e!==this._entity&&(this._entity=e,this._batCache=null,this._sig=null);let t=e?this._hass.states[e]:void 0;if(!t){this._renderWarning(e?`Entity not available: ${e}`:"No lock found on this device. Set entity: lock.\u2026 instead.");return}let C=this._resolve(),V=JSON.stringify([C,this._config.name]);V!==this._buildKey&&(this._build(C),this._buildKey=V,this._r=C),this._update(t)}_renderWarning(e){this._buildKey=null,this._sig=null,this._el=void 0,this._model=null;let t=this.shadowRoot;t.innerHTML=`<style>${di}</style><ha-card><div class="warning">${O2.alert}<span></span></div></ha-card>`,t.querySelector(".warning span").textContent=e}_build(e){let t=this.shadowRoot;this._model=e.hasImages?null:ri(e.type,e.style,e.view);let C=this._model?oi(this._model,e.showIndicator):`<div class="images t-${e.transition}"></div>`;t.innerHTML=`<style>${di}</style>
        <ha-card class="layout-${e.layout}${e.showButtons?" has-actions":""}${e.still?" still":""} no-anim">
          <div class="header"${e.showName?"":" hidden"}>
            <div class="name"${e.showName?"":" hidden"}></div>
            <button class="battery" type="button" hidden>${O2.battery}<span class="batt-text"></span></button>
          </div>
          <div class="stage${e.hasImages?" has-images":""}" role="button" tabindex="0">${C}<div class="hint"></div></div>
          <div class="info">
            <div class="status"${e.showStatus?"":" hidden"}><span class="status-icon"></span><span class="status-text"></span></div>
            <div class="changed" hidden>${O2.clock}<span class="changed-text"></span></div>
            <div class="error" hidden>${O2.alert}<span class="error-text"></span></div>
          </div>
          <div class="actions"${e.showButtons?"":" hidden"}>
            <button class="btn" type="button" data-service="lock">${O2.locked}<span></span></button>
            <button class="btn" type="button" data-service="unlock">${O2.unlocked}<span></span></button>
            <button class="btn" type="button" data-service="open" hidden>${O2.open}<span></span></button>
          </div>
        </ha-card>`;let V=L=>t.querySelector(L);this._el={card:V("ha-card"),header:V(".header"),name:V(".name"),battery:V(".battery"),battText:V(".batt-text"),battFill:V(".batt-fill"),stage:V(".stage"),images:V(".images"),art:V(".art"),shake:V(".shake"),canvas:V(".lock"),hint:V(".hint"),status:V(".status"),statusIcon:V(".status-icon"),statusText:V(".status-text"),changed:V(".changed"),changedText:V(".changed-text"),error:V(".error"),errorText:V(".error-text"),keys:V(".keys"),burst:V(".burst"),buttons:[...t.querySelectorAll(".btn")]},this._imgLayer=null,this._imgSrc=null,this._displayState=null,this._sig=null,this._base=null,this._baseKey=null,this._ctx=null,this._torch.k=this._torch.goal=0,this._sweep=0,this._turn.cheer=0;let i=this.style,o=this._config;o.animation_duration!==void 0&&o.animation_duration!==""||e.still?i.setProperty("--dlc-duration",`${e.duration}ms`):i.removeProperty("--dlc-duration"),i.setProperty("--dlc-art-size",`${e.artSize}px`),i.setProperty("--dlc-image-fit",e.imageFit);let a={locked_color:"--dlc-locked",unlocked_color:"--dlc-unlocked",jammed_color:"--dlc-jammed",pending_color:"--dlc-pending",unavailable_color:"--dlc-unavailable"};for(let[L,n]of Object.entries(a)){let s=$3(o[L]);s?i.setProperty(n,s):i.removeProperty(n)}this._bindEvents(),this._watchArt(),requestAnimationFrame(()=>requestAnimationFrame(()=>this._el?.card.classList.remove("no-anim")))}_watchArt(){this._resizeObserver?.disconnect();let e=this._el?.art;!e||!this.isConnected||(window.ResizeObserver&&(this._resizeObserver=new ResizeObserver(()=>E9(this)),this._resizeObserver.observe(e)),E9(this))}renderArt(){let e=this._el,t=this._r;if(!e||!e.canvas||!e.art||!t||!this._model||!this.isConnected)return;let C=e.art.clientHeight;if(!C)return;let V=Math.max(48,Math.min(640,Math.round(C*Math.min(window.devicePixelRatio||1,2.5)))),i=this._finish(t),o=[w3(t.type),t.style,t.view,i.key,V].join("|");if(o===this._baseKey)return;this._baseKey=o;let a=QV(i.spec),L=this._model;this._mats=a,this._base=Hi(o,()=>ti(L,a,V)),e.canvas.width=e.canvas.height=V,this._ctx=e.canvas.getContext("2d"),this._ctx&&(this._img=this._ctx.createImageData(V,V),this._lit=!0,this._paint(),e.canvas.classList.add("ready"))}_paint(e){let t=this._base;if(!t||!this._ctx||!this._img||!this._model||!this._mats)return;e===void 0&&(e=this._turn.angle);let C=this._img.data,V=this._torch.k>.004?this._torch:null;if(V||this._lit){V?Ci(C,t,this._mats,V):C.set(t.rgba),Oe(C,C,t,this._model,this._mats,e,V),this._ctx.putImageData(this._img,0,0),this._lit=!!V;return}let[i,o,a,L]=Oe(C,t.rgba,t,this._model,this._mats,e,null);this._ctx.putImageData(this._img,0,0,i,o,a,L)}_setPose(e,t,C){if(!this._model){C&&this._celebrate();return}let V=this._turn;V.target=ii[e]||0,V.pending=t,V.cheer=C||0;let i=this._duration();V.still=i<=0,V.rate=4/(.74*Math.max(.12,i/1e3)),(V.still||this._el.card.classList.contains("no-anim"))&&(V.angle=V.target,V.vel=0,V.cheer=0,C&&this._arrive(C),this._paint()),this._wake()}_duration(){if(this._r?.still)return 0;let e=getComputedStyle(this).getPropertyValue("--dlc-duration").trim(),t=parseFloat(e);return Number.isNaN(t)?this._r?.duration??Y2.animation_duration:/ms$/.test(e)?t:t*1e3}_wake(){!this._raf&&this.isConnected&&(this._turn.last=0,this._raf=requestAnimationFrame(this._frame))}_arrive(e){this._celebrate();let t=this._el;if(li.matches||this._turn.still||t.card.classList.contains("no-anim")||e!==2||!t.shake)return;let V=t.shake;V.classList.remove("thunk"),V.getBoundingClientRect(),V.classList.add("thunk"),this._torch.goal||(this._sweep=performance.now())}_aim(e){let t=this._el?.canvas;if(!t)return;let C=this._torch;if(!e)C.goal=0;else{let V=t.getBoundingClientRect();if(!V.width)return;C.goalX=(e.clientX-V.left)/V.width*f2-a1,C.goalY=(e.clientY-V.top)/V.height*f2-a1,!C.goal&&C.k<.01&&(C.x=C.goalX,C.y=C.goalY),C.goal=1}this._wake()}_bindEvents(){let{stage:e,battery:t,buttons:C}=this._el,V=()=>{let o=this._actionConfig("double_tap");return!!o.action&&o.action!=="none"};e.addEventListener("click",o=>{if(o.stopPropagation(),this._held){this._held=!1;return}if(V()){this._dblTimer?(clearTimeout(this._dblTimer),this._dblTimer=void 0,this._runAction("double_tap")):this._dblTimer=setTimeout(()=>{this._dblTimer=void 0,this._runAction("tap")},250);return}this._runAction("tap")}),e.addEventListener("keydown",o=>{(o.key==="Enter"||o.key===" ")&&(o.preventDefault(),this._runAction("tap"))});let i=()=>clearTimeout(this._holdTimer);e.addEventListener("pointerdown",o=>{o.button!==void 0&&o.button!==0||(this._held=!1,i(),this._holdTimer=setTimeout(()=>{this._held=!0,this._runAction("hold")},500),e.classList.add("pressed"),this._aim(o))}),e.addEventListener("pointermove",o=>{(o.pointerType!=="touch"||e.classList.contains("pressed"))&&this._aim(o)});for(let o of["pointerup","pointerleave","pointercancel"])e.addEventListener(o,a=>{i(),e.classList.remove("pressed"),(o!=="pointerup"||a.pointerType!=="mouse")&&this._aim(null)});e.addEventListener("contextmenu",o=>o.preventDefault()),t.addEventListener("click",o=>{if(o.stopPropagation(),this._demo)return;let a=this._batteryEntityId();k3(this,"hass-more-info",{entityId:a||this._entity})});for(let o of C)o.addEventListener("click",a=>{a.stopPropagation(),this._request(o.dataset.service??"","button")})}_update(e){let t=this._r,C=this._el;if(!C)return;let V=this._hass;this._pending&&(e.state!==this._pending.from||e.last_changed!==this._pending.changed)&&this._clearPending();let i=this._pending?this._pending.state:e.state,o=si[i]||si.unknown,a=t.showBattery?this._batteryInfo(e):null,L=((e.attributes.supported_features||0)&On)!==0,n=JSON.stringify([i,e.last_changed,e.attributes.friendly_name,e.attributes.changed_by,a,this._armed?.service,this._error,L,V.locale?.language]);if(n===this._sig)return;this._sig=n;let s=C.card;for(let b of[...s.classList])(b.startsWith("pose-")||b.startsWith("tone-"))&&s.classList.remove(b);s.classList.add(`pose-${o.pose}`,`tone-${o.tone}`),s.classList.toggle("pending",!!o.pending),o.pending&&C.keys&&C.keys.classList.remove("flash");let M=this._displayState;if(this._displayState=i,M!==i){let b=!!M&&!o.pending&&!this._quiet,S=o.tone==="locked"||o.tone==="unlocked";this._quiet=!1,this._setPose(o.pose,!!o.pending,b?S?2:1:0)}t.hasImages&&this._setImage(i,!!o.pending);let l=this._config.name||e.attributes.friendly_name||this._entity;C.name.textContent=l,this._renderBattery(a);let p=this._stateLabel(e,i,o);C.statusText.textContent=p,C.statusIcon.innerHTML=o.pose==="locked"||o.pose==="locking"?O2.locked:o.pose==="jammed"||o.pose==="unknown"?O2.alert:o.pose==="open"||o.pose==="opening"?O2.open:O2.unlocked,this._updateChanged(e),C.error.hidden=!this._error,C.errorText.textContent=this._error||"";let m=this._armed&&this._armed.source==="stage";C.stage.classList.toggle("armed-stage",!!m),m&&(C.hint.textContent=this._confirmText(this._armed.service),C.hint.classList.toggle("lock",this._armed.service==="lock"));let u=i==="locked"||i==="locking",f=i==="unlocked"||i==="unlocking",h=i==="open"||i==="opening",v=e.state==="unavailable";for(let b of C.buttons){let S=b.dataset.service??"";S==="open"&&(b.hidden=!L);let Z=this._armed&&this._armed.source==="button"&&this._armed.service===S;b.classList.toggle("armed",!!Z),b.classList.toggle("active",S==="lock"?u:S==="unlock"?f:h),b.disabled=v,b.querySelector("span").textContent=Z?this._confirmText(S,!0):this._serviceLabel(S)}let A=this._actionConfig("tap");C.stage.classList.toggle("no-tap",!A||A.action==="none");let c=this._toggleService(e.state);C.stage.setAttribute("aria-label",`${l}: ${p}.`+(A&&A.action==="toggle"&&c?` Activate to ${this._serviceLabel(c).toLowerCase()}.`:""))}_celebrate(){let e=this._el;if(!e||e.card.classList.contains("no-anim")||this._r?.still)return;let t=(C,V)=>{C&&(C.classList.remove(V),C.getBoundingClientRect(),C.classList.add(V))};t(e.burst,"go"),t(e.keys,"flash")}_stateLabel(e,t,C){let V=this._hass;try{if(V?.formatEntityState){let i=t===e.state?V.formatEntityState(e):V.formatEntityState(e,t);if(i&&i!==t)return i}}catch{}return C.label}_serviceLabel(e){let t={lock:"Lock",unlock:"Unlock",open:"Open"}[e]||e;return Rn(this._hass,`ui.card.lock.${e}`,t)}_confirmText(e,t){let C=this._serviceLabel(e).toLowerCase();return t?`Confirm ${C}?`:`Tap again to ${C}`}_updateChanged(e){let t=this._el,C=this._r;if(!t||!C||!this._hass)return;if(e=e||this._hass.states[this._entity],!e||!C.showChanged){t.changed.hidden=!0;return}let V=new Date(e.last_changed);if(Number.isNaN(V.getTime())){t.changed.hidden=!0;return}let i=[];C.changedFormat!=="absolute"&&i.push(this._relative(V)),C.changedFormat!=="relative"&&i.push(this._absolute(V));let o=C.showChangedBy?String(e.attributes.changed_by??"").trim():"",a=i.join(" \xB7 ");o&&!/^(unknown|unavailable|none|null|undefined|n\/a)$/i.test(o)&&(a+=` \xB7 ${o}`),t.changed.hidden=!1,t.changedText.textContent=a,t.changed.title=this._absolute(V,!0)}_lang(){let e=this._hass;return e?.locale?.language||e?.language||navigator.language||"en"}_relative(e){let t=this._lang(),C=(e.getTime()-Date.now())/1e3,V=Math.abs(C),i;try{i=new Intl.RelativeTimeFormat(t,{numeric:"auto"})}catch{i=new Intl.RelativeTimeFormat("en",{numeric:"auto"})}if(V<45)return t.startsWith("en")?"Just now":i.format(0,"second");let o=[[60,"second",1],[3600,"minute",60],[86400,"hour",3600],[604800,"day",86400],[2629800,"week",604800],[31557600,"month",2629800],[1/0,"year",31557600]];for(let[a,L,n]of o)if(V<a){let s=i.format(Math.round(C/n),L);return s.charAt(0).toLocaleUpperCase(t)+s.slice(1)}return""}_absolute(e,t){let C=this._hass,V=C?.locale,i={};V?.time_format==="12"&&(i.hour12=!0),V?.time_format==="24"&&(i.hour12=!1),V?.time_zone==="server"&&C?.config?.time_zone&&(i.timeZone=C.config.time_zone);let o=new Date().toDateString()===e.toDateString(),a=t?{dateStyle:"full",timeStyle:"medium"}:o?{hour:"numeric",minute:"2-digit"}:{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"};try{return new Intl.DateTimeFormat(this._lang(),{...a,...i}).format(e)}catch{return e.toLocaleString()}}_batteryEntityId(){let e=this._config,t=this._hass;if(e.battery_entity)return e.battery_entity;if(!t)return null;let C=this._entity;if(!this._batCache||this._batCache.entities!==t.entities){let i=null,o=t.entities?.[C];if(o?.device_id){let a=Object.values(t.entities).filter(s=>s.device_id===o.device_id&&s.entity_id!==C).map(s=>t.states[s.entity_id]).filter(Boolean),L=s=>a.find(M=>M.entity_id.startsWith(s+".")&&M.attributes.device_class==="battery"),n=L("sensor")||L("binary_sensor");i=n?n.entity_id:null}this._batCache={entities:t.entities,id:i}}if(this._batCache.id)return this._batCache.id;let V=C.split(".")[1];return[`sensor.${V}_battery`,`sensor.${V}_battery_level`].find(i=>t.states[i])||null}_batteryInfo(e){let t=this._hass,C=this._batteryEntityId();if(C){let o=t.states[C];if(!o||o.state==="unavailable"||o.state==="unknown")return null;if(C.startsWith("binary_sensor."))return{low:o.state==="on",binary:!0};let a=parseFloat(o.state);return Number.isNaN(a)?null:{level:a}}let V=e.attributes.battery_level??e.attributes.battery,i=parseFloat(V);return Number.isNaN(i)?null:{level:i}}_renderBattery(e){let{battery:t,battText:C,battFill:V,header:i}=this._el,o=this._r;if(i.hidden=!o.showName&&!e,!e){t.hidden=!0;return}t.hidden=!1;let a=o.lowBattery,L;e.binary?(L=e.low?12:100,C.textContent=e.low?"Low":"OK"):(L=Math.max(0,Math.min(100,e.level??0)),C.textContent=`${Math.round(L)}%`);let n=e.binary?e.low:L<=a,s=!e.binary&&!n&&L<=a*2;t.classList.toggle("low",!!n),t.classList.toggle("warn",!!s),V&&V.setAttribute("width",String(Math.max(1.2,17.2*L/100))),t.title=`Battery: ${C.textContent}`,t.setAttribute("aria-label",t.title)}_imageFor(e){let t=this._r.images;for(let C of Mi[e]||Mi.unknown){let V=t[C];if(typeof V=="string"&&V.trim())return{src:V.trim(),exact:C===e}}return null}_setImage(e,t){let C=this._el?.images;if(!C)return;let V=this._imageFor(e);if(C.classList.toggle("pulse",!!(t&&V&&!V.exact)),!V||V.src===this._imgSrc){this._imgLayer instanceof HTMLVideoElement&&(this._imgLayer.loop=t);return}let i=Tn(V.src),o;if(i){let n=document.createElement("video");Object.assign(n,{muted:!0,autoplay:!0,playsInline:!0,loop:t}),n.setAttribute("muted",""),n.setAttribute("playsinline",""),o=n}else{let n=document.createElement("img");n.alt="",n.decoding="async",o=n}o.className="layer",o.src=V.src;let a=this._imgLayer;this._imgLayer=o,this._imgSrc=V.src;let L=!!a&&this._r.transition!=="none"&&!this._el.card.classList.contains("no-anim");if(L&&o.classList.add("enter"),C.appendChild(o),o instanceof HTMLVideoElement&&o.play?.()?.catch(()=>{}),!!a){if(!L){a.remove();return}requestAnimationFrame(()=>requestAnimationFrame(()=>{o.classList.remove("enter"),a.classList.add("leave")})),setTimeout(()=>a.remove(),this._r.duration+100)}}_actionConfig(e){let C=this._config[`${e}_action`];return C&&typeof C=="object"?C:typeof C=="string"?{action:C}:{action:e==="tap"?"toggle":e==="hold"?"more-info":"none"}}_toggleService(e){return e==="locked"||e==="jammed"||e==="locking"?"unlock":e==="unlocked"||e==="open"||e==="unknown"||e==="unlocking"?"lock":null}_runAction(e){let t=this._actionConfig(e),C=this._hass;if(!t||!C)return;let V=t.entity||this._entity,i=()=>{if(!t.confirmation)return!0;let o=typeof t.confirmation=="object"&&t.confirmation.text||"Are you sure?";return window.confirm(o)};switch(t.action){case"toggle":{if(this._pending)return;let o=C.states[this._entity],a=o&&this._toggleService(o.state);a&&this._request(a,"stage");return}case"lock":case"unlock":case"open":this._request(t.action,"stage");return;case"more-info":this._demo||k3(this,"hass-more-info",{entityId:V});return;case"navigate":if(!t.navigation_path||!i())return;t.navigation_replace?history.replaceState(null,"",t.navigation_path):history.pushState(null,"",t.navigation_path),k3(window,"location-changed",{replace:!!t.navigation_replace});return;case"url":t.url_path&&i()&&window.open(t.url_path,"_blank","noopener");return;case"perform-action":case"call-service":{let o=t.perform_action||t.service;if(!o||!i())return;let[a,L]=o.split(".",2);C.callService(a,L,t.data||t.service_data||{},t.target);return}case"none":return;default:k3(this,"hass-action",{config:{entity:V,[`${e}_action`]:t},action:e})}}_needsConfirm(e){let t=this._r.confirm;return t==="both"?!0:t==="unlock"?e==="unlock"||e==="open":t==="lock"?e==="lock":!1}_request(e,t){if(this._needsConfirm(e)&&!(this._armed&&this._armed.service===e&&this._armed.source===t)){this._armed={service:e,source:t},clearTimeout(this._armTimer),this._armTimer=setTimeout(()=>{this._armed=null,this._sig=null,this._render()},4e3),this._sig=null,this._render();return}clearTimeout(this._armTimer),this._armed=null,this._callLock(e)}_callLock(e){let t=this._hass,C=this._entity,V=t?.states[C];if(!t||!V)return;let i={lock:"locked",unlock:"unlocked",open:"open"}[e];V.state!==i&&(this._pending={state:{lock:"locking",unlock:"unlocking",open:"opening"}[e],from:V.state,changed:V.last_changed},clearTimeout(this._pendingTimer),this._pendingTimer=setTimeout(()=>{this._clearPending(),this._quiet=!0,this._sig=null,this._render()},e==="open"?1e4:3e4)),this._setError(null),this._sig=null,this._render();let o={entity_id:C};this._config.code&&(o.code=String(this._config.code)),Promise.resolve(t.callService("lock",e,o)).catch(a=>{this._pending&&(this._quiet=!0),this._clearPending(),this._setError(a?.message||`Could not ${e}`)})}_clearPending(){this._pending=null,clearTimeout(this._pendingTimer)}_setError(e){this._error=e,clearTimeout(this._errorTimer),e&&(this._errorTimer=setTimeout(()=>this._setError(null),6e3)),this._sig=null,this._render()}};window.DoorLockCardInfo={version:"1.08",finishes:B0,lockTypes:Q2};var Fn={entity:"Lock entity",name:"Name",lock_type:"Lock model",lock_style:"Style",view:"View",finish:"Finish",color:"Custom finish color",layout:"Layout",art_size:"Lock height (px)",show_indicator:"Show status ring",show_name:"Show name",show_status:"Show lock status",show_battery:"Show battery level",battery_entity:"Battery entity (auto-detected if empty)",battery_low_threshold:"Low battery threshold (%)",show_last_changed:"Show last changed",last_changed_format:"Last changed format",show_changed_by:"Show who/what changed it",show_buttons:"Show lock / unlock buttons",confirm:"Require confirmation",animation_duration:"Animation duration (ms)",animations:"Animations",tap_action:"Tap action",hold_action:"Hold action",double_tap_action:"Double tap action",locked_color:"Locked color",unlocked_color:"Unlocked color",pending_color:"Locking / unlocking color",jammed_color:"Jammed color",image_transition:"Image transition",image_fit:"Image fit",locked:"Locked image",unlocked:"Unlocked image",locking:"Locking image (optional)",unlocking:"Unlocking image (optional)",jammed:"Jammed image (optional)",open:"Open image (optional)",opening:"Opening image (optional)",unavailable:"Unavailable image (optional)",demo:"Demo mode (simulated lock)"},Bn={images:"Use your own pictures instead of the built-in lock. Enter a URL or a /local/\u2026 path (files in config/www). PNG, JPG, SVG, WebP, animated GIF, MP4 and WebM all work. Missing states fall back to the locked/unlocked image.",battery_entity:"Leave empty to find the battery sensor on the lock's device automatically.",art_size:"Defaults: 190 vertical, 150 horizontal, 60 compact.",animations:"Off draws a still picture: the lock turns at once and nothing pulses or shakes."},Dn=["color","locked_color","unlocked_color","pending_color","jammed_color"],En=H=>{let r=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(H).trim());if(!r)return null;let e=r[1].length===3?r[1].replace(/./g,"$&$&"):r[1];return[0,2,4].map(t=>parseInt(e.slice(t,t+2),16))},Be=H=>Object.entries(H).map(([r,e])=>({value:r,label:typeof e=="string"?e:e.label}));function De(H,r){let e=D0(H.lock_type);return e||(H.demo?"level_lock_pro":I9(r,H.entity||Fe(r,H.device)))}function In(H,r){let e=Q2[De(H,r)],t=Be(e.styles),C=(H.finish||($3(H.color)?"custom":e.finish))==="custom",V=a=>({select:{mode:"dropdown",options:a}}),i={boolean:{}},o=Object.fromEntries(Object.entries(B0).map(([a,L])=>[a,L.label??a]));return[{name:"entity",required:!H.demo&&!H.device,selector:{entity:{domain:"lock"}}},{name:"name",selector:{text:{}}},{name:"appearance",type:"expandable",flatten:!0,expanded:!0,title:"Lock appearance",icon:"mdi:lock-smart",schema:[{name:"",type:"grid",schema:[{name:"lock_type",selector:V(Be(Q2))},...t.length>1?[{name:"lock_style",selector:V(t)}]:[],{name:"view",selector:V([{value:"exterior",label:"Exterior (outside)"},{value:"interior",label:"Interior (inside)"}])},{name:"finish",selector:V([...Be(o),{value:"custom",label:"Custom color\u2026"}])}]},...C?[{name:"color",selector:{color_rgb:{}}}]:[],{name:"show_indicator",selector:i}]},{name:"layout_section",type:"expandable",flatten:!0,title:"Layout & information",icon:"mdi:view-dashboard-outline",schema:[{name:"",type:"grid",schema:[{name:"layout",selector:V([{value:"vertical",label:"Vertical"},{value:"horizontal",label:"Horizontal"},{value:"compact",label:"Compact"}])},{name:"art_size",selector:{number:{min:40,max:400,step:5,mode:"box",unit_of_measurement:"px"}}},{name:"show_name",selector:i},{name:"show_status",selector:i},{name:"show_last_changed",selector:i},{name:"show_changed_by",selector:i},{name:"last_changed_format",selector:V([{value:"relative",label:"Relative (5 minutes ago)"},{value:"absolute",label:"Time (3:42 PM)"},{value:"both",label:"Both"}])},{name:"show_buttons",selector:i},{name:"show_battery",selector:i},{name:"battery_low_threshold",selector:{number:{min:1,max:99,mode:"box",unit_of_measurement:"%"}}}]},{name:"battery_entity",selector:{entity:{domain:["sensor","binary_sensor"],device_class:"battery"}}}]},{name:"colors_section",type:"expandable",flatten:!0,title:"Status colors",icon:"mdi:palette-outline",schema:[{name:"",type:"grid",schema:[{name:"locked_color",selector:{color_rgb:{}}},{name:"unlocked_color",selector:{color_rgb:{}}},{name:"pending_color",selector:{color_rgb:{}}},{name:"jammed_color",selector:{color_rgb:{}}}]}]},{name:"behavior_section",type:"expandable",flatten:!0,title:"Interactions & animation",icon:"mdi:gesture-tap",schema:[{name:"",type:"grid",schema:[{name:"confirm",selector:V([{value:"none",label:"Never"},{value:"unlock",label:"Before unlocking"},{value:"lock",label:"Before locking"},{value:"both",label:"Always"}])},{name:"animation_duration",selector:{number:{min:0,max:3e3,step:50,mode:"box",unit_of_measurement:"ms"}}},{name:"animations",selector:i}]},{name:"tap_action",selector:{ui_action:{default_action:"toggle"}}},{name:"hold_action",selector:{ui_action:{default_action:"more-info"}}},{name:"double_tap_action",selector:{ui_action:{default_action:"none"}}}]},{name:"images_section",type:"expandable",flatten:!0,title:"Custom images",icon:"mdi:image-multiple-outline",schema:[{name:"images",type:"expandable",expanded:!0,title:"Image per state",schema:Pe.map(a=>({name:a,selector:{text:{}}}))},{name:"",type:"grid",schema:[{name:"image_transition",selector:V([{value:"fade",label:"Cross-fade"},{value:"slide",label:"Slide"},{value:"zoom",label:"Zoom"},{value:"flip",label:"Flip"},{value:"none",label:"None"}])},{name:"image_fit",selector:V([{value:"contain",label:"Contain"},{value:"cover",label:"Cover"},{value:"fill",label:"Stretch"},{value:"scale-down",label:"Scale down"}])}]}]},{name:"demo",selector:i}]}function pi(H,r){let e=De(H,r),t=Q2[e],C=H.layout||Y2.layout;return{...Y2,animations:!0,demo:!1,lock_type:e,lock_style:Object.keys(t.styles)[0],view:t.view,finish:$3(H.color)?"custom":t.finish,art_size:N9[C]||N9.vertical}}var W9=class extends HTMLElement{constructor(){super(...arguments);this._loading=!1}setConfig(e){this._config={...e},this._render()}set hass(e){this._hass=e,this._form?this._form.hass=e:this._render()}connectedCallback(){this._render()}async _loadForm(){if(!(customElements.get("ha-form")||this._loading)){this._loading=!0;try{await(await(await window.loadCardHelpers?.())?.createCardElement({type:"tile",entity:"sun.sun"}))?.constructor?.getConfigElement?.()}catch{}await Promise.race([customElements.whenDefined("ha-form"),new Promise(e=>setTimeout(e,5e3))]),this._loading=!1,this._render()}}_render(){if(!this._config||!this._hass)return;if(!customElements.get("ha-form")){this._loadForm();return}if(!this._form){let C=document.createElement("ha-form");C.computeLabel=V=>Fn[V.name]||V.title||V.name,C.computeHelper=V=>Bn[V.name],C.addEventListener("value-changed",V=>this._changed(V)),this.appendChild(C),this._form=C}let t={...pi(this._config,this._hass),...this._config};for(let C of Dn)if(typeof t[C]=="string"){let V=En(t[C]);V?t[C]=V:delete t[C]}this._form.hass=this._hass,this._form.data=t,this._form.schema=In(this._config,this._hass)}_changed(e){e.stopPropagation();let t=this._config,C={...t,...e.detail.value};C.demo&&C.entity&&C.entity!==t.entity&&delete C.demo;let V=De(t,this._hass),i=D0(C.lock_type)||V;w3(i)!==w3(V)&&(delete C.lock_style,delete C.view,$3(C.color)||delete C.finish),C.finish&&C.finish!=="custom"&&delete C.color;let o=pi({...C,lock_type:i},this._hass),a=new Set(["type","entity","lock_type"]);for(let[L,n]of Object.entries(C)){if(a.has(L))continue;(n==null||n===""||Array.isArray(n)&&!n.length||L in o&&o[L]===n&&!(L in t&&t[L]===n))&&delete C[L]}if(C.images&&typeof C.images=="object"){let L=Object.fromEntries(Object.entries(C.images).filter(([,n])=>typeof n=="string"&&n.trim()));Object.keys(L).length?C.images=L:delete C.images}this._config=C,k3(this,"config-changed",{config:C}),this._render()}};var mi=[{type:"levoit-classic-300s-card",ctor:C7,name:"Levoit Classic 300S",description:"Animated Levoit Classic 300S humidifier (VeSync integration): live mist, night light, LED display.",editor:{integrations:["vesync"],roles:[{name:"humidifier",label:"Humidifier",domain:["humidifier"]},{name:"humidity",label:"Humidity sensor",domain:["sensor"]},{name:"mist_level",label:"Mist level",domain:["number"]},{name:"night_light",label:"Night light",domain:["select","light","number"]},{name:"display",label:"Display switch",domain:["switch"]},{name:"auto_off",label:"Auto off switch",domain:["switch"]},{name:"water_lacks",label:"Low water sensor",domain:["binary_sensor"]},{name:"tank_lifted",label:"Tank lifted sensor",domain:["binary_sensor"]}]}},{type:"govee-h7152-card",ctor:V7,name:"Govee H7152 Dehumidifier",description:"Animated GoveeLife Smart Dehumidifier Max with pump (Govee cloud integration): airflow, bucket, drain pump.",editor:{integrations:["govee","goveelife","mqtt"],roles:[{name:"humidifier",label:"Dehumidifier",domain:["humidifier"]},{name:"humidity",label:"Room humidity sensor",domain:["sensor"]},{name:"temperature",label:"Temperature sensor",domain:["sensor"]},{name:"drain_mode",label:"Drain mode sensor (pump/tank)",domain:["sensor"]},{name:"water_full",label:"Water tank full sensor",domain:["binary_sensor"]},{name:"clear_alert",label:"Clear water alert button",domain:["button"]},{name:"pump_fault",label:"Pump state (fault) sensor",domain:["binary_sensor"]},{name:"power",label:"Power sensor (smart plug, optional)",domain:["sensor"]},{name:"energy",label:"Energy sensor (smart plug, optional)",domain:["sensor"]}],extra:[{name:"compressor_watts",selector:{number:{min:20,max:600,step:10,unit_of_measurement:"W",mode:"box"}}}],labels:{compressor_watts:"Compressor threshold (plug watts)"},helpers:{compressor_watts:"Power draw above this means the compressor is running. Default 150 W."}}},{type:"dyson-pure-cool-card",ctor:M7,name:"Dyson Pure Cool Tower (TP04)",description:"Animated Dyson Pure Cool tower purifier fan (hass-dyson): oscillating loop, airflow, live LCD, filters.",editor:{integrations:["hass_dyson"],roles:[{name:"fan",label:"Fan",domain:["fan"]},{name:"pm25",label:"PM2.5 sensor",domain:["sensor"]},{name:"pm10",label:"PM10 sensor",domain:["sensor"]},{name:"voc",label:"VOC sensor",domain:["sensor"]},{name:"no2",label:"NO\u2082 sensor",domain:["sensor"]},{name:"temperature",label:"Temperature sensor",domain:["sensor"]},{name:"humidity",label:"Humidity sensor",domain:["sensor"]},{name:"aqi_category",label:"Air quality category sensor",domain:["sensor"]},{name:"hepa",label:"HEPA filter life",domain:["sensor"]},{name:"carbon",label:"Carbon filter life",domain:["sensor"]},{name:"night_mode",label:"Night mode switch",domain:["switch"]},{name:"monitoring",label:"Continuous monitoring switch",domain:["switch"]},{name:"oscillation",label:"Oscillation select",domain:["select"]},{name:"sleep_timer",label:"Sleep timer",domain:["number"]},{name:"filter_replace",label:"Filter replacement sensor",domain:["binary_sensor"]},{name:"aqi",label:"Air quality index (default: the purifier's own, else worked out from PM2.5 and PM10)",domain:["sensor"]},{name:"dominant_pollutant",label:"Dominant pollutant (the purifier's own)",domain:["sensor"]},{name:"outdoor_aqi",label:"Outdoor air quality index (default: the purifier's own outdoor reading, else AirNow, WAQI, AirVisual\u2026)",domain:["sensor"]},{name:"outdoor_pollutant",label:"Outdoor dominant pollutant",domain:["sensor"]}],extra:[{name:"finish",selector:{select:{mode:"dropdown",options:[{value:"white_silver",label:"White / Silver"},{value:"iron_blue",label:"Iron / Blue"},{value:"black_nickel",label:"Black / Nickel"}]}}},{name:"history_hours",selector:{number:{min:0,max:72,mode:"box",unit_of_measurement:"h"}}}],labels:{finish:"Colour",history_hours:"Particulate history"},helpers:{finish:"Match the finish of your tower.",history_hours:"Hours of PM2.5 in the chart (24 by default, 0 hides it)."}}},{type:"revelo-meter-card",ctor:p7,name:"Landis+Gyr Revelo Electric Meter",description:"Animated Revelo smart meter: National Grid usage and billing, live demand and circuits from a Leviton LDATA panel.",editor:{integrations:["national_grid_us"],roles:[{name:"power",label:"Live power sensor (default: LDATA grid CT or panel total)",domain:["sensor"]},{name:"daily",label:"Energy today sensor (default: LDATA daily consumption)",domain:["sensor"]},{name:"reading",label:"Meter register / lifetime kWh sensor",domain:["sensor"]},{name:"cost_today",label:"Cost today sensor (default: the Energy dashboard's cost for the energy today sensor)",domain:["sensor"]},{name:"usage_bill",label:"Last billing usage",domain:["sensor"]},{name:"cost_bill",label:"Last billing cost",domain:["sensor"]},{name:"rate",label:"Average cost per kWh",domain:["sensor"]},{name:"bill_amount",label:"Current bill amount",domain:["sensor"]}],extra:[{name:"panel",selector:{device:{filter:[{integration:"ldata"}]}}},{name:"meter_reading",selector:{number:{mode:"box",step:1,min:0,unit_of_measurement:"kWh"}}},{name:"meter_reading_date",selector:{date:{}}},{name:"reading_offset",selector:{number:{mode:"box",step:.1,unit_of_measurement:"kWh"}}},{name:"circuits",selector:{number:{min:0,max:20,mode:"box"}}},{name:"history_days",selector:{number:{min:0,max:31,mode:"box"}}}],labels:{device:"National Grid electric meter",panel:"Leviton LDATA panel",meter_reading:"Your meter reading (kWh)",meter_reading_date:"Date of that reading",reading_offset:"Fine adjustment",circuits:"Circuits to list",history_days:"Days of history"},helpers:{meter_reading:'The number next to "kWh" on the meter display (or "Present reading" on your bill). The card keeps counting from there.',reading_offset:"Optional kWh added on top, if the display drifts from your meter."}}},{type:"ac250-gas-meter-card",ctor:m7,name:"American Meter AC-250 Gas Meter",description:"Animated Honeywell / American Meter AC-250: turning pointer index, spinning test dials, National Grid usage and cost, live burner data from ViCare.",editor:{integrations:["national_grid_us"],roles:[{name:"burner",label:"Boiler burner sensor (ViCare)",domain:["binary_sensor"]},{name:"modulation",label:"Burner modulation (ViCare)",domain:["sensor"]},{name:"gas_heating_today",label:"Heating gas today (ViCare)",domain:["sensor"]},{name:"gas_dhw_today",label:"Hot water gas today (ViCare)",domain:["sensor"]},{name:"gas_total_today",label:"Total gas today (ViCare)",domain:["sensor"]},{name:"reading",label:"Meter register sensor (ft\xB3, CCF, m\xB3 or therms)",domain:["sensor"]},{name:"flow",label:"Live gas flow sensor (ft\xB3/h)",domain:["sensor"]},{name:"usage_bill",label:"Last billing usage",domain:["sensor"]},{name:"cost_bill",label:"Last billing cost",domain:["sensor"]},{name:"rate",label:"Average cost per therm",domain:["sensor"]}],extra:[{name:"boiler",selector:{device:{filter:[{integration:"vicare"}]}}},{name:"boiler_input",selector:{number:{min:2e4,max:4e5,step:1e3,mode:"box",unit_of_measurement:"BTU/h"}}},{name:"meter_reading",selector:{number:{mode:"box",step:1,min:0,unit_of_measurement:"CCF"}}},{name:"meter_reading_date",selector:{date:{}}},{name:"therm_factor",selector:{number:{min:.9,max:1.2,step:.001,mode:"box"}}},{name:"burners",selector:{entity:{multiple:!0,domain:["climate","water_heater","binary_sensor","switch","input_boolean"]}}},{name:"burner_cfh",selector:{number:{min:5,max:250,mode:"box",unit_of_measurement:"ft\xB3/h"}}},{name:"reading_offset",selector:{number:{mode:"box",step:1,unit_of_measurement:"CCF"}}},{name:"ert",selector:{boolean:{}}},{name:"dial_animation",selector:{select:{mode:"dropdown",options:[{value:"replay",label:"Replay the day\u2019s gas every minute"},{value:"live",label:"Real time only"}]}}},{name:"history_days",selector:{number:{min:0,max:31,mode:"box"}}}],labels:{device:"National Grid gas meter",boiler:"Viessmann boiler (ViCare)",boiler_input:"Boiler input rating",meter_reading:"Your meter reading (the four dials, CCF)",meter_reading_date:"Date of that reading",burners:"Other gas appliances (without ViCare)",burner_cfh:"Flow per running appliance",therm_factor:"Therm factor (therms per CCF, from your bill)",reading_offset:"Fine adjustment",ert:"Show ERT radio module",dial_animation:"Dial animation",history_days:"Days of history"},helpers:{boiler_input:"Full-fire input from the boiler rating plate (e.g. 120,000 for a Vitodens 100-W B1HA 120). Used to estimate flow from burner modulation.",meter_reading:'Read the four large dials left to right (or "Present reading" on your bill). The card keeps counting from there.',burners:"Only needed without ViCare: entities that mean gas is burning, e.g. a thermostat that is heating.",dial_animation:"At real speed the dials barely move (the 1,000 dial turns about 17\xB0 an hour at 50 ft\xB3/h), so by default they replay the day\u2019s gas once a minute."}}},{type:"samsung-s95b-card",ctor:c7,name:"Samsung S95B QD-OLED TV",description:"Animated Samsung S95BA / S95BD TV (samsungtv, SmartThings or samsungtv_smart): live screen, inputs, volume, remote.",editor:{integrations:["samsungtv","samsungtv_smart","smartthings"],roles:[{name:"media",label:"Media player",domain:["media_player"]},{name:"remote",label:"Remote (for the d-pad)",domain:["remote"]},{name:"picture_mode",label:"Picture mode select (SmartThings)",domain:["select"]},{name:"channel",label:"TV channel sensor (SmartThings)",domain:["sensor"]},{name:"channel_name",label:"TV channel / app sensor (SmartThings)",domain:["sensor"]}],extra:[{name:"model",selector:{select:{mode:"dropdown",options:[{value:"S95BA",label:"S95BA"},{value:"S95BD",label:"S95BD (with Slim Fit camera)"}]}}},{name:"size",selector:{select:{mode:"dropdown",options:[{value:"55",label:'55"'},{value:"65",label:'65"'}]}}},{name:"show_camera",selector:{boolean:{}}},{name:"mac",selector:{text:{}}}],labels:{model:"Model",size:"Screen size",show_camera:"Show the Slim Fit camera",mac:"MAC address for Wake-on-LAN (optional)"},helpers:{size:'Read from the model number (QN55\u2026 / QN65\u2026) when left empty. The stand is the same on both sizes, so it looks wider under the 55".',mac:"Only needed if the integration cannot turn the TV on and wake_on_lan is set up."}}},{type:"kidde-hd135f-card",ctor:v7,name:"Kidde HD135F Heat Alarm",description:"Animated Kidde HD135F 135 \xB0F heat alarm, through a relay module and Z-Wave input, a Zooz ZEN55 signal sensor, a sound listener or a Kidde HomeSafe alarm: LEDs at their real cadence, hot air along the ceiling, guided weekly test.",editor:{integrations:["zwave_js","kidde","kidde_homesafe","zha","mqtt","esphome","shelly","konnected"],roles:[{name:"alarm",label:"Alarm signal (on = sounding)",domain:["binary_sensor"]},{name:"temperature",label:"Temperature near the alarm",domain:["sensor"]},{name:"power",label:"AC power sensor (on = powered)",domain:["binary_sensor"]},{name:"battery",label:"Bridge battery",domain:["sensor","binary_sensor"]},{name:"battery_low",label:"Bridge low-battery sensor",domain:["binary_sensor"]},{name:"test",label:"Test button (smart alarm)",domain:["button"]},{name:"hush",label:"Hush button (smart alarm)",domain:["button"]},{name:"problem",label:"Problem sensor",domain:["binary_sensor"]},{name:"tamper",label:"Tamper sensor",domain:["binary_sensor"]},{name:"connectivity",label:"Bridge connectivity or node status",domain:["binary_sensor","sensor"]}],extra:[{name:"date_code",selector:{date:{}}}],labels:{device:"Device that reports the alarm (relay input, ZEN55 signal sensor, listener or smart alarm)",date_code:"Date code (back of the alarm) or install date"},helpers:{date_code:"Kidde says to replace the alarm 10 years after this date. The card shows when that is."}}},{type:"withings-body-plus-card",ctor:J4,name:"Withings Body+ Scale",description:"Animated Withings Body+ (WBS05) smart scale (Withings integration): the dot-matrix display plays each weigh-in, then body composition, trend, steps and weather.",editor:{integrations:["withings"],roles:[{name:"weight",label:"Weight",domain:["sensor"]},{name:"fat_ratio",label:"Fat ratio (%)",domain:["sensor"]},{name:"fat_mass",label:"Fat mass",domain:["sensor"]},{name:"fat_free_mass",label:"Fat-free mass",domain:["sensor"]},{name:"muscle_mass",label:"Muscle mass",domain:["sensor"]},{name:"bone_mass",label:"Bone mass",domain:["sensor"]},{name:"hydration",label:"Hydration (water mass, disabled by default)",domain:["sensor"]},{name:"height",label:"Height (for BMI, disabled by default)",domain:["sensor"]},{name:"steps",label:"Steps today",domain:["sensor"]},{name:"step_goal",label:"Step goal",domain:["sensor"]},{name:"weight_goal",label:"Weight goal",domain:["sensor"]},{name:"battery",label:"Scale battery",domain:["sensor"]}],extra:[{name:"finish",selector:{select:{mode:"dropdown",options:[{value:"black",label:"Black"},{value:"white",label:"White"}]}}},{name:"shortname",selector:{text:{}}},{name:"weather",selector:{entity:{domain:["weather"]}}},{name:"screens",selector:{select:{multiple:!0,mode:"list",options:[{value:"fat",label:"Fat %"},{value:"water",label:"Water % (needs the Hydration sensor)"},{value:"bone",label:"Bone mass"},{value:"muscle",label:"Muscle mass"},{value:"bmi",label:"BMI (needs the Height sensor)"},{value:"weather",label:"Weather (needs a weather entity)"},{value:"trend",label:"Weight trend"},{value:"steps",label:"Steps"}]}}}],labels:{device:"Body+ scale or Withings account",finish:"Colour",shortname:"Name on the display (3 letters)",weather:"Weather entity (for the Weather screen)",screens:"Screens after the weight"},helpers:{device:"Either works: the card finds the other one (the measurements live on the account device).",shortname:"Defaults to the first letter of the first name and two of the last, from the Withings account or your Home Assistant user.",screens:"Leave empty for the scale\u2019s default order: fat, water, bone, muscle, weather, trend, steps.",stage_tap:"On this card a tap replays the last weigh-in on the display. Choose Nothing to turn that off (stage_tap: more-info in YAML opens the weight\u2019s details instead)."}}},{type:"aqara-water-leak-card",ctor:i9,name:"Aqara Water Leak Sensor",description:"Animated Aqara Zigbee water leak sensor (SJCGQ11LM, T1, E1) on ZHA, Zigbee2MQTT, HomeKit or Matter: drips, a spreading puddle that dries back, battery and signal.",editor:{integrations:["zha","mqtt","homekit_controller","matter"],roles:[{name:"leak",label:"Leak sensor (moisture)",domain:["binary_sensor"]},{name:"battery",label:"Battery %",domain:["sensor"]},{name:"battery_low",label:"Battery low sensor",domain:["binary_sensor"]},{name:"voltage",label:"Battery voltage sensor",domain:["sensor"]},{name:"temperature",label:"Device temperature (the sensor\u2019s own)",domain:["sensor"]},{name:"linkquality",label:"Link quality (LQI)",domain:["sensor"]},{name:"rssi",label:"Signal strength (RSSI)",domain:["sensor"]},{name:"last_seen",label:"Last seen sensor",domain:["sensor"]},{name:"identify",label:"Identify button",domain:["button"]}],extra:[{name:"invert",selector:{boolean:{}}}],labels:{invert:"Wet when the sensor reads off / closed"},helpers:{invert:"For a hub bridge that shows the leak sensor as a contact sensor (some Aqara hubs over Matter or HomeKit)."}}},{type:"zooz-zac36-card",ctor:E7,name:"Zooz Titan Valve Actuator",description:"Animated Zooz Titan ZAC36 water valve actuator (Z-Wave JS): the ball-valve lever turning in real time, status LED, leak probe and puddle, freeze frost.",editor:{integrations:["zwave_js"],roles:[{name:"valve",label:"Valve switch (or a valve entity)",domain:["switch","valve"]},{name:"position",label:'Valve position sensor ("On / Open")',domain:["binary_sensor"]},{name:"leak",label:"Water leak sensor (wired probe)",domain:["binary_sensor"]},{name:"temperature",label:"Air temperature",domain:["sensor"]},{name:"freeze",label:"Underheat (freeze) alarm",domain:["binary_sensor"]},{name:"overheat",label:"Overheat alarm",domain:["binary_sensor"]},{name:"jammed",label:"Valve jammed",domain:["binary_sensor"]},{name:"mains",label:"AC mains re-connected",domain:["binary_sensor"]},{name:"mains_lost",label:"AC mains disconnected",domain:["binary_sensor"]},{name:"battery",label:"Backup battery level",domain:["sensor"]},{name:"battery_low",label:"Back-up battery is low",domain:["binary_sensor"]},{name:"battery_missing",label:"Back-up battery disconnected",domain:["binary_sensor"]},{name:"led",label:"LED brightness (setting 66)",domain:["number"]},{name:"invert_report",label:"Invert water valve report (setting 17)",domain:["select","switch"]},{name:"leak_close",label:"Valve control on leak (setting 51)",domain:["select","switch"]}],extra:[{name:"invert",selector:{select:{mode:"dropdown",options:[{value:"auto",label:'Automatic (setting 17, or learn from "On / Open")'},{value:"off",label:"Switch on = open"},{value:"on",label:"Switch on = closed (setting 17 enabled)"}]}}},{name:"freeze_temp",selector:{number:{mode:"box",step:.5}}}],labels:{invert:"Valve switch polarity",freeze_temp:"Early freeze warning at"},helpers:{invert:'Setting 17 (Invert Water Valve Report) flips what the switch reports. Only needed when the "On / Open" sensor is disabled and the card shows the valve the wrong way round.',freeze_temp:"Optional. Warn when the air temperature at the valve drops to this, in its own unit (e.g. 37 for \xB0F), before the Titan's freeze alarm at 32 \xB0F."}}},{type:"nest-protect-card",ctor:W7,name:"Nest Protect",description:"Animated Google Nest Protect (2nd gen) smoke and CO alarm (Nest Protect integration): the light ring pulses red, yellow, blue or green as the Protect does, smoke drifts along the ceiling, and its spoken messages.",editor:{integrations:["nest_protect","starling_home_hub","homekit_controller"],roles:[{name:"smoke",label:"Smoke status",domain:["binary_sensor"]},{name:"co",label:"CO status",domain:["binary_sensor"]},{name:"heat",label:"Heat status",domain:["binary_sensor"]},{name:"smoke_state",label:"Smoke alarm state (ok, testing, warning, emergency)",domain:["sensor"]},{name:"co_state",label:"CO alarm state (ok, testing, warning, emergency)",domain:["sensor"]},{name:"hushed",label:"Alarm hushed",domain:["binary_sensor"]},{name:"online",label:"Online",domain:["binary_sensor"]},{name:"battery",label:"Battery level",domain:["sensor"]},{name:"battery_health",label:"Battery health (on = replace)",domain:["binary_sensor"]},{name:"line_power",label:"Line power (wired Protects)",domain:["binary_sensor"]},{name:"replace_by",label:"Replace by",domain:["sensor"]},{name:"co_peak",label:"CO previous peak",domain:["sensor"]},{name:"co_level",label:"CO level now (ppm)",domain:["sensor"]},{name:"manual_test",label:"Last manual test (disabled by default)",domain:["sensor"]},{name:"removed",label:"Removed from base (disabled by default)",domain:["binary_sensor"]},{name:"pathlight",label:"Pathlight switch",domain:["switch"]},{name:"pathlight_always",label:"Pathlight always on switch",domain:["switch"]},{name:"nightly_promise",label:"Nightly Promise switch",domain:["switch"]},{name:"heads_up",label:"Heads-Up switch",domain:["switch"]},{name:"steam_check",label:"Steam Check switch",domain:["switch"]},{name:"brightness",label:"Night light brightness",domain:["select"]}],labels:{device:"Nest Protect"}}},{type:"tesla-wall-connector-card",ctor:Q7,name:"Tesla Universal Wall Connector",description:"Animated Tesla Universal Wall Connector (Tesla Wall Connector integration): a ray-traced 3D model on the garage wall, its light bar, the handle in its dock or out to the car, live power and session energy.",editor:{integrations:["tesla_wall_connector"],roles:[{name:"status",label:"Status",domain:["sensor"]},{name:"connected",label:"Vehicle connected",domain:["binary_sensor"]},{name:"contactor",label:"Contactor closed",domain:["binary_sensor"]},{name:"power",label:"Total power",domain:["sensor"]},{name:"session",label:"Session energy",domain:["sensor"]},{name:"lifetime",label:"Lifetime energy",domain:["sensor"]},{name:"current",label:"Vehicle current",domain:["sensor"]},{name:"grid_v",label:"Grid voltage",domain:["sensor"]},{name:"grid_hz",label:"Grid frequency",domain:["sensor"]},{name:"handle_temp",label:"Handle temperature",domain:["sensor"]},{name:"pcb_temp",label:"PCB temperature",domain:["sensor"]},{name:"mcu_temp",label:"MCU temperature",domain:["sensor"]},{name:"rssi",label:"Wi-Fi RSSI",domain:["sensor"]}],extra:[{name:"faceplate",selector:{select:{mode:"dropdown",options:[{value:"white",label:"White glass (as it comes)"},{value:"midnight_silver",label:"Midnight Silver Metallic"},{value:"deep_blue",label:"Deep Blue Metallic"},{value:"red",label:"Red Multi-Coat"},{value:"black",label:"Solid Black"}]}}}],labels:{device:"Wall Connector",faceplate:"Faceplate"},helpers:{faceplate:"Tesla's colour-matched glass faceplates, or the white one it comes with."}}},{type:"vitalwalk-apollo-11-card",ctor:C4,name:"VitalWalk Apollo 11 Vibe",description:"Animated VitalWalk Apollo 11 Vibe walking pad, or any Bluetooth FTMS treadmill (FTMS integration): a ray-traced 3D model whose belt runs at the live speed and whose deck tilts to the incline, its console, the walk\u2019s readouts, and start, pause, stop, speed and incline controls.",editor:{integrations:["ftms"],roles:[{name:"speed",label:"Speed",domain:["sensor"]},{name:"incline",label:"Inclination",domain:["sensor"]},{name:"distance",label:"Distance total",domain:["sensor"]},{name:"elapsed",label:"Time elapsed",domain:["sensor"]},{name:"remaining",label:"Time remaining",domain:["sensor"]},{name:"energy",label:"Energy total",domain:["sensor"]},{name:"energy_hour",label:"Energy per hour",domain:["sensor"]},{name:"energy_minute",label:"Energy per minute",domain:["sensor"]},{name:"steps",label:"Step count",domain:["sensor"]},{name:"heart_rate",label:"Heart rate",domain:["sensor"]},{name:"speed_avg",label:"Speed average",domain:["sensor"]},{name:"elev_up",label:"Elevation gain positive",domain:["sensor"]},{name:"elev_down",label:"Elevation gain negative",domain:["sensor"]},{name:"ramp",label:"Ramp angle",domain:["sensor"]},{name:"met",label:"Metabolic equivalent",domain:["sensor"]},{name:"power",label:"Power output",domain:["sensor"]},{name:"force",label:"Force on belt",domain:["sensor"]},{name:"status",label:"Status (training status)",domain:["sensor"]},{name:"target_speed",label:"Target speed",domain:["number"]},{name:"target_incline",label:"Target inclination",domain:["number"]},{name:"start",label:"Start/resume button",domain:["button"]},{name:"pause",label:"Pause button",domain:["button"]},{name:"stop",label:"Stop button",domain:["button"]},{name:"reset",label:"Reset button",domain:["button"]},{name:"connection",label:"Connection switch",domain:["switch"]}],extra:[{name:"units",selector:{select:{mode:"dropdown",options:[{value:"auto",label:"As Home Assistant shows the speed"},{value:"imperial",label:"mph, miles"},{value:"metric",label:"km/h, kilometres"}]}}},{name:"readouts",selector:{select:{multiple:!0,mode:"list",options:[{value:"time",label:"Time"},{value:"distance",label:"Distance"},{value:"energy",label:"Calories"},{value:"steps",label:"Steps"},{value:"heart_rate",label:"Heart rate"},{value:"pace",label:"Pace"},{value:"speed_avg",label:"Average speed"},{value:"elevation",label:"Elevation gain"},{value:"incline",label:"Incline"},{value:"met",label:"Effort (MET)"},{value:"power",label:"Power and force"},{value:"remaining",label:"Time remaining"}]}}}],labels:{device:"Treadmill",units:"Units",readouts:"Readouts"},helpers:{units:"Speed and distance units for the card.",readouts:"Which tiles to show, in order. Leave empty for up to six of what the treadmill reports."}}},{type:"door-lock-card",ctor:z9,name:"Door Lock",description:"Animated smart lock: a Level Lock Pro or Lock+, Schlage Encode Plus (Century or Camelot) or generic deadbolt rendered in any finish, outside or inside, or your own pictures for each state.",editor:W9}];for(let H of mi){let r=customElements.get(H.type);r?r!==H.ctor&&console.warn(`[animated-appliances] custom:${H.type} is already defined by another dashboard resource, so that one is used. Remove it to use the card from Animated Appliances.`):customElements.define(H.type,H.ctor);let e=`${H.type}-editor`;typeof H.editor=="function"?customElements.get(e)||customElements.define(e,H.editor):Vt(e,H.editor),window.customCards=window.customCards||[],window.customCards.some(t=>t.type===H.type)||window.customCards.push({type:H.type,name:H.name,description:H.description,preview:!0,documentationURL:"https://github.com/kedube/ha-animated-appliances"})}console.info("%c ANIMATED APPLIANCES %c 1.08 ","color:#fff;background:#3d8bfd;font-weight:700;border-radius:4px 0 0 4px;padding:2px 4px","color:#3d8bfd;background:#eef4ff;border-radius:0 4px 4px 0;padding:2px 4px");
