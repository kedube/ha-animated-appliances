/*! ha-animated-appliances 1.06 | AGPL-3.0-only | https://github.com/kedube/ha-animated-appliances */
var b7=globalThis,Z7=b7.ShadowRoot&&(b7.ShadyCSS===void 0||b7.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,L9=Symbol(),U8=new WeakMap,r3=class{constructor(r,e,t){if(this._$cssResult$=!0,t!==L9)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=r,this.t=e}get styleSheet(){let r=this.o,e=this.t;if(Z7&&r===void 0){let t=e!==void 0&&e.length===1;t&&(r=U8.get(e)),r===void 0&&((this.o=r=new CSSStyleSheet).replaceSync(this.cssText),t&&U8.set(e,r))}return r}toString(){return this.cssText}},g1=H=>new r3(typeof H=="string"?H:H+"",void 0,L9),E=(H,...r)=>{let e=H.length===1?H[0]:r.reduce((t,C,V)=>t+(i=>{if(i._$cssResult$===!0)return i.cssText;if(typeof i=="number")return i;throw Error("Value passed to 'css' function must be a 'css' function result: "+i+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(C)+H[V+1],H[0]);return new r3(e,H,L9)},q8=(H,r)=>{if(Z7)H.adoptedStyleSheets=r.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of r){let t=document.createElement("style"),C=b7.litNonce;C!==void 0&&t.setAttribute("nonce",C),t.textContent=e.cssText,H.appendChild(t)}},a9=Z7?H=>H:H=>H instanceof CSSStyleSheet?(r=>{let e="";for(let t of r.cssRules)e+=t.cssText;return g1(e)})(H):H;var{is:XH,defineProperty:JH,getOwnPropertyDescriptor:eV,getOwnPropertyNames:tV,getOwnPropertySymbols:CV,getPrototypeOf:rV}=Object,S7=globalThis,Q8=S7.trustedTypes,HV=Q8?Q8.emptyScript:"",VV=S7.reactiveElementPolyfillSupport,H3=(H,r)=>H,n9={toAttribute(H,r){switch(r){case Boolean:H=H?HV:null;break;case Object:case Array:H=H==null?H:JSON.stringify(H)}return H},fromAttribute(H,r){let e=H;switch(r){case Boolean:e=H!==null;break;case Number:e=H===null?null:Number(H);break;case Object:case Array:try{e=JSON.parse(H)}catch{e=null}}return e}},K8=(H,r)=>!XH(H,r),j8={attribute:!0,type:String,converter:n9,reflect:!1,useDefault:!1,hasChanged:K8};Symbol.metadata??=Symbol("metadata"),S7.litPropertyMetadata??=new WeakMap;var P2=class extends HTMLElement{static addInitializer(r){this._$Ei(),(this.l??=[]).push(r)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(r,e=j8){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(r)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(r,e),!e.noAccessor){let t=Symbol(),C=this.getPropertyDescriptor(r,t,e);C!==void 0&&JH(this.prototype,r,C)}}static getPropertyDescriptor(r,e,t){let{get:C,set:V}=eV(this.prototype,r)??{get(){return this[e]},set(i){this[e]=i}};return{get:C,set(i){let o=C?.call(this);V?.call(this,i),this.requestUpdate(r,o,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(r){return this.elementProperties.get(r)??j8}static _$Ei(){if(this.hasOwnProperty(H3("elementProperties")))return;let r=rV(this);r.finalize(),r.l!==void 0&&(this.l=[...r.l]),this.elementProperties=new Map(r.elementProperties)}static finalize(){if(this.hasOwnProperty(H3("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(H3("properties"))){let e=this.properties,t=[...tV(e),...CV(e)];for(let C of t)this.createProperty(C,e[C])}let r=this[Symbol.metadata];if(r!==null){let e=litPropertyMetadata.get(r);if(e!==void 0)for(let[t,C]of e)this.elementProperties.set(t,C)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let C=this._$Eu(e,t);C!==void 0&&this._$Eh.set(C,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(r){let e=[];if(Array.isArray(r)){let t=new Set(r.flat(1/0).reverse());for(let C of t)e.unshift(a9(C))}else r!==void 0&&e.push(a9(r));return e}static _$Eu(r,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof r=="string"?r.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(r=>this.enableUpdating=r),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(r=>r(this))}addController(r){(this._$EO??=new Set).add(r),this.renderRoot!==void 0&&this.isConnected&&r.hostConnected?.()}removeController(r){this._$EO?.delete(r)}_$E_(){let r=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(r.set(t,this[t]),delete this[t]);r.size>0&&(this._$Ep=r)}createRenderRoot(){let r=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return q8(r,this.constructor.elementStyles),r}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(r=>r.hostConnected?.())}enableUpdating(r){}disconnectedCallback(){this._$EO?.forEach(r=>r.hostDisconnected?.())}attributeChangedCallback(r,e,t){this._$AK(r,t)}_$ET(r,e){let t=this.constructor.elementProperties.get(r),C=this.constructor._$Eu(r,t);if(C!==void 0&&t.reflect===!0){let V=(t.converter?.toAttribute!==void 0?t.converter:n9).toAttribute(e,t.type);this._$Em=r,V==null?this.removeAttribute(C):this.setAttribute(C,V),this._$Em=null}}_$AK(r,e){let t=this.constructor,C=t._$Eh.get(r);if(C!==void 0&&this._$Em!==C){let V=t.getPropertyOptions(C),i=typeof V.converter=="function"?{fromAttribute:V.converter}:V.converter?.fromAttribute!==void 0?V.converter:n9;this._$Em=C;let o=i.fromAttribute(e,V.type);this[C]=o??this._$Ej?.get(C)??o,this._$Em=null}}requestUpdate(r,e,t,C=!1,V){if(r!==void 0){let i=this.constructor;if(C===!1&&(V=this[r]),t??=i.getPropertyOptions(r),!((t.hasChanged??K8)(V,e)||t.useDefault&&t.reflect&&V===this._$Ej?.get(r)&&!this.hasAttribute(i._$Eu(r,t))))return;this.C(r,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(r,e,{useDefault:t,reflect:C,wrapped:V},i){t&&!(this._$Ej??=new Map).has(r)&&(this._$Ej.set(r,i??e??this[r]),V!==!0||i!==void 0)||(this._$AL.has(r)||(this.hasUpdated||t||(e=void 0),this._$AL.set(r,e)),C===!0&&this._$Em!==r&&(this._$Eq??=new Set).add(r))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let r=this.scheduleUpdate();return r!=null&&await r,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[C,V]of this._$Ep)this[C]=V;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[C,V]of t){let{wrapped:i}=V,o=this[C];i!==!0||this._$AL.has(C)||o===void 0||this.C(C,void 0,V,o)}}let r=!1,e=this._$AL;try{r=this.shouldUpdate(e),r?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw r=!1,this._$EM(),t}r&&this._$AE(e)}willUpdate(r){}_$AE(r){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(r)),this.updated(r)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(r){return!0}update(r){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(r){}firstUpdated(r){}};P2.elementStyles=[],P2.shadowRootOptions={mode:"open"},P2[H3("elementProperties")]=new Map,P2[H3("finalized")]=new Map,VV?.({ReactiveElement:P2}),(S7.reactiveElementVersions??=[]).push("2.1.2");var c9=globalThis,Y8=H=>H,_7=c9.trustedTypes,X8=_7?_7.createPolicy("lit-html",{createHTML:H=>H}):void 0,He="$lit$",X2=`lit$${Math.random().toFixed(9).slice(2)}$`,Ve="?"+X2,iV=`<${Ve}>`,y5=document,i3=()=>y5.createComment(""),o3=H=>H===null||typeof H!="object"&&typeof H!="function",A9=Array.isArray,oV=H=>A9(H)||typeof H?.[Symbol.iterator]=="function",s9=`[ 	
\f\r]`,V3=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,J8=/-->/g,ee=/>/g,x5=RegExp(`>|${s9}(?:([^\\s"'>=/]+)(${s9}*=${s9}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),te=/'/g,Ce=/"/g,ie=/^(?:script|style|textarea|title)$/i,u9=H=>(r,...e)=>({_$litType$:H,strings:r,values:e}),x=u9(1),g=u9(2),ma=u9(3),b5=Symbol.for("lit-noChange"),b=Symbol.for("lit-nothing"),re=new WeakMap,g5=y5.createTreeWalker(y5,129);function oe(H,r){if(!A9(H)||!H.hasOwnProperty("raw"))throw Error("invalid template strings array");return X8!==void 0?X8.createHTML(r):r}var LV=(H,r)=>{let e=H.length-1,t=[],C,V=r===2?"<svg>":r===3?"<math>":"",i=V3;for(let o=0;o<e;o++){let L=H[o],a,n,s=-1,M=0;for(;M<L.length&&(i.lastIndex=M,n=i.exec(L),n!==null);)M=i.lastIndex,i===V3?n[1]==="!--"?i=J8:n[1]!==void 0?i=ee:n[2]!==void 0?(ie.test(n[2])&&(C=RegExp("</"+n[2],"g")),i=x5):n[3]!==void 0&&(i=x5):i===x5?n[0]===">"?(i=C??V3,s=-1):n[1]===void 0?s=-2:(s=i.lastIndex-n[2].length,a=n[1],i=n[3]===void 0?x5:n[3]==='"'?Ce:te):i===Ce||i===te?i=x5:i===J8||i===ee?i=V3:(i=x5,C=void 0);let l=i===x5&&H[o+1].startsWith("/>")?" ":"";V+=i===V3?L+iV:s>=0?(t.push(a),L.slice(0,s)+He+L.slice(s)+X2+l):L+X2+(s===-2?o:l)}return[oe(H,V+(H[e]||"<?>")+(r===2?"</svg>":r===3?"</math>":"")),t]},L3=class H{constructor({strings:r,_$litType$:e},t){let C;this.parts=[];let V=0,i=0,o=r.length-1,L=this.parts,[a,n]=LV(r,e);if(this.el=H.createElement(a,t),g5.currentNode=this.el.content,e===2||e===3){let s=this.el.content.firstChild;s.replaceWith(...s.childNodes)}for(;(C=g5.nextNode())!==null&&L.length<o;){if(C.nodeType===1){if(C.hasAttributes())for(let s of C.getAttributeNames())if(s.endsWith(He)){let M=n[i++],l=C.getAttribute(s).split(X2),d=/([.?@])?(.*)/.exec(M);L.push({type:1,index:V,name:d[2],strings:l,ctor:d[1]==="."?l9:d[1]==="?"?d9:d[1]==="@"?p9:l0}),C.removeAttribute(s)}else s.startsWith(X2)&&(L.push({type:6,index:V}),C.removeAttribute(s));if(ie.test(C.tagName)){let s=C.textContent.split(X2),M=s.length-1;if(M>0){C.textContent=_7?_7.emptyScript:"";for(let l=0;l<M;l++)C.append(s[l],i3()),g5.nextNode(),L.push({type:2,index:++V});C.append(s[M],i3())}}}else if(C.nodeType===8)if(C.data===Ve)L.push({type:2,index:V});else{let s=-1;for(;(s=C.data.indexOf(X2,s+1))!==-1;)L.push({type:7,index:V}),s+=X2.length-1}V++}}static createElement(r,e){let t=y5.createElement("template");return t.innerHTML=r,t}};function M0(H,r,e=H,t){if(r===b5)return r;let C=t!==void 0?e._$Co?.[t]:e._$Cl,V=o3(r)?void 0:r._$litDirective$;return C?.constructor!==V&&(C?._$AO?.(!1),V===void 0?C=void 0:(C=new V(H),C._$AT(H,e,t)),t!==void 0?(e._$Co??=[])[t]=C:e._$Cl=C),C!==void 0&&(r=M0(H,C._$AS(H,r.values),C,t)),r}var M9=class{constructor(r,e){this._$AV=[],this._$AN=void 0,this._$AD=r,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(r){let{el:{content:e},parts:t}=this._$AD,C=(r?.creationScope??y5).importNode(e,!0);g5.currentNode=C;let V=g5.nextNode(),i=0,o=0,L=t[0];for(;L!==void 0;){if(i===L.index){let a;L.type===2?a=new a3(V,V.nextSibling,this,r):L.type===1?a=new L.ctor(V,L.name,L.strings,this,r):L.type===6&&(a=new m9(V,this,r)),this._$AV.push(a),L=t[++o]}i!==L?.index&&(V=g5.nextNode(),i++)}return g5.currentNode=y5,C}p(r){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(r,t,e),e+=t.strings.length-2):t._$AI(r[e])),e++}},a3=class H{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(r,e,t,C){this.type=2,this._$AH=b,this._$AN=void 0,this._$AA=r,this._$AB=e,this._$AM=t,this.options=C,this._$Cv=C?.isConnected??!0}get parentNode(){let r=this._$AA.parentNode,e=this._$AM;return e!==void 0&&r?.nodeType===11&&(r=e.parentNode),r}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(r,e=this){r=M0(this,r,e),o3(r)?r===b||r==null||r===""?(this._$AH!==b&&this._$AR(),this._$AH=b):r!==this._$AH&&r!==b5&&this._(r):r._$litType$!==void 0?this.$(r):r.nodeType!==void 0?this.T(r):oV(r)?this.k(r):this._(r)}O(r){return this._$AA.parentNode.insertBefore(r,this._$AB)}T(r){this._$AH!==r&&(this._$AR(),this._$AH=this.O(r))}_(r){this._$AH!==b&&o3(this._$AH)?this._$AA.nextSibling.data=r:this.T(y5.createTextNode(r)),this._$AH=r}$(r){let{values:e,_$litType$:t}=r,C=typeof t=="number"?this._$AC(r):(t.el===void 0&&(t.el=L3.createElement(oe(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===C)this._$AH.p(e);else{let V=new M9(C,this),i=V.u(this.options);V.p(e),this.T(i),this._$AH=V}}_$AC(r){let e=re.get(r.strings);return e===void 0&&re.set(r.strings,e=new L3(r)),e}k(r){A9(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,C=0;for(let V of r)C===e.length?e.push(t=new H(this.O(i3()),this.O(i3()),this,this.options)):t=e[C],t._$AI(V),C++;C<e.length&&(this._$AR(t&&t._$AB.nextSibling,C),e.length=C)}_$AR(r=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);r!==this._$AB;){let t=Y8(r).nextSibling;Y8(r).remove(),r=t}}setConnected(r){this._$AM===void 0&&(this._$Cv=r,this._$AP?.(r))}},l0=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(r,e,t,C,V){this.type=1,this._$AH=b,this._$AN=void 0,this.element=r,this.name=e,this._$AM=C,this.options=V,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=b}_$AI(r,e=this,t,C){let V=this.strings,i=!1;if(V===void 0)r=M0(this,r,e,0),i=!o3(r)||r!==this._$AH&&r!==b5,i&&(this._$AH=r);else{let o=r,L,a;for(r=V[0],L=0;L<V.length-1;L++)a=M0(this,o[t+L],e,L),a===b5&&(a=this._$AH[L]),i||=!o3(a)||a!==this._$AH[L],a===b?r=b:r!==b&&(r+=(a??"")+V[L+1]),this._$AH[L]=a}i&&!C&&this.j(r)}j(r){r===b?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,r??"")}},l9=class extends l0{constructor(){super(...arguments),this.type=3}j(r){this.element[this.name]=r===b?void 0:r}},d9=class extends l0{constructor(){super(...arguments),this.type=4}j(r){this.element.toggleAttribute(this.name,!!r&&r!==b)}},p9=class extends l0{constructor(r,e,t,C,V){super(r,e,t,C,V),this.type=5}_$AI(r,e=this){if((r=M0(this,r,e,0)??b)===b5)return;let t=this._$AH,C=r===b&&t!==b||r.capture!==t.capture||r.once!==t.once||r.passive!==t.passive,V=r!==b&&(t===b||C);C&&this.element.removeEventListener(this.name,this,t),V&&this.element.addEventListener(this.name,this,r),this._$AH=r}handleEvent(r){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,r):this._$AH.handleEvent(r)}},m9=class{constructor(r,e,t){this.element=r,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(r){M0(this,r)}};var aV=c9.litHtmlPolyfillSupport;aV?.(L3,a3),(c9.litHtmlVersions??=[]).push("3.3.3");var Le=(H,r,e)=>{let t=e?.renderBefore??r,C=t._$litPart$;if(C===void 0){let V=e?.renderBefore??null;t._$litPart$=C=new a3(r.insertBefore(i3(),V),V,void 0,e??{})}return C._$AI(H),C};var h9=globalThis,U1=class extends P2{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let r=super.createRenderRoot();return this.renderOptions.renderBefore??=r.firstChild,r}update(r){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(r),this._$Do=Le(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return b5}};U1._$litElement$=!0,U1.finalized=!0,h9.litElementHydrateSupport?.({LitElement:U1});var nV=h9.litElementPolyfillSupport;nV?.({LitElement:U1});(h9.litElementVersions??=[]).push("4.2.2");function B(H,r="icon"){return x`<svg class=${r} viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d=${H}></path></svg>`}var n3=(H,r,e)=>Math.min(e,Math.max(r,H));function ae(H,r){customElements.get(H)||customElements.define(H,r)}var s3=class extends U1{constructor(){super();this.onDown=e=>{if(this.disabled)return;let t=e.currentTarget;t.setPointerCapture(e.pointerId);let C=e.clientX,V=e.clientY,i=e.pointerType==="mouse",o=s=>{if(!i){if(Math.abs(s.clientY-V)>8&&Math.abs(s.clientY-V)>Math.abs(s.clientX-C)){a(!1);return}Math.abs(s.clientX-C)>4&&(i=!0)}i&&(this._drag=this.valueAt(s.clientX),this.emit("value-changing",this._drag))},L=s=>{this._drag=this.valueAt(s.clientX),a(!0)},a=s=>{t.removeEventListener("pointermove",o),t.removeEventListener("pointerup",L),t.removeEventListener("pointercancel",n),s&&this._drag!==void 0&&this._drag!==this.value&&(this.value=this._drag,this.emit("value-changed",this._drag)),this._drag=void 0},n=()=>a(!1);t.addEventListener("pointermove",o),t.addEventListener("pointerup",L),t.addEventListener("pointercancel",n),i&&(this._drag=this.valueAt(e.clientX),this.emit("value-changing",this._drag))};this.onKey=e=>{let t=Math.max(this.step,(this.max-this.min)/10),C={ArrowRight:this.step,ArrowUp:this.step,ArrowLeft:-this.step,ArrowDown:-this.step,PageUp:t,PageDown:-t},V;e.key in C?V=this.value+C[e.key]:e.key==="Home"?V=this.min:e.key==="End"&&(V=this.max),V!==void 0&&(e.preventDefault(),V=n3(Math.round(V/this.step)*this.step,this.min,this.max),V!==this.value&&(this.value=V,this.emit("value-changed",V)))};this.min=0,this.max=100,this.step=1,this.value=0,this.segments=!1,this.disabled=!1,this.label="",this.unit="",this.inline=!1,this.novalue=!1,this._drag=void 0}get shown(){return this._drag??this.value}frac(e){return this.max===this.min?0:(n3(e,this.min,this.max)-this.min)/(this.max-this.min)}valueAt(e){let t=this.renderRoot.querySelector(".track").getBoundingClientRect(),C=n3((e-t.left)/t.width,0,1);if(this.segments){let i=Math.round((this.max-this.min)/this.step)+1,o=n3(Math.floor(C*i),0,i-1);return this.min+o*this.step}let V=this.min+C*(this.max-this.min);return n3(Math.round(V/this.step)*this.step,this.min,this.max)}emit(e,t){this.dispatchEvent(new CustomEvent(e,{detail:{value:t},bubbles:!0,composed:!0}))}render(){let e=this.shown,t=this.frac(e),C=V=>this.step<1?V.toFixed(1):String(Math.round(V));if(this.segments){let V=Math.round((this.max-this.min)/this.step)+1,i=Array.from({length:V},(o,L)=>this.min+L*this.step);return x`<div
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
      ${this.marker!==void 0&&!Number.isNaN(this.marker)?x`<div class="marker" style="left:${(this.frac(this.marker)*100).toFixed(2)}%"></div>`:b}
      <div class="thumb" style="left:${(t*100).toFixed(2)}%"></div>
      <div class="text">
        <span>${this.inline?this.label:""}</span><span class="v">${this.novalue&&this._drag===void 0?"":`${C(e)}${this.unit}`}</span>
      </div>
    </div>`}willUpdate(e){e.has("value")&&this._drag}};s3.properties={min:{type:Number},max:{type:Number},step:{type:Number},value:{type:Number},marker:{type:Number},segments:{type:Boolean},disabled:{type:Boolean,reflect:!0},label:{type:String},unit:{type:String},inline:{type:Boolean},novalue:{type:Boolean},_drag:{state:!0}},s3.styles=E`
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
  `;ae("aa-slider",s3);var M3=class extends U1{constructor(){super(),this.options=[],this.value="",this.disabled=!1,this.label=""}render(){let r=this.options.length||1,e=this.options.findIndex(t=>t.value===this.value);return x`<div class="wrap" role="radiogroup" aria-label=${this.label}>
      ${e>=0?x`<div
            class="hl"
            style="left:calc(4px + (100% - 8px) * ${e} / ${r});width:calc((100% - 8px) / ${r} - 2px)"
          ></div>`:b}
      ${this.options.map(t=>x`<button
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
    </div>`}pick(r){r!==this.value&&(this.value=r,this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:r},bubbles:!0,composed:!0})))}};M3.properties={options:{attribute:!1},value:{type:String},disabled:{type:Boolean,reflect:!0},label:{type:String}},M3.styles=E`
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
  `;ae("aa-segmented",M3);var ne;async function sV(){customElements.get("ha-form")||(ne??=(async()=>{try{await(await(await window.loadCardHelpers?.())?.createCardElement({type:"entities",entities:[]}))?.constructor?.getConfigElement?.()}catch{}})(),await ne)}var MV={device:"Device",entity:"Primary entity (optional, instead of device)",name:"Name (optional)",show_header:"Show header",show_stats:"Show readouts",show_controls:"Show controls",animations:"Animations",demo:"Demo mode (simulated data)",stage_tap:"Tapping the appliance",layout:"Layout",entities:"Entity overrides"};function se(H,r){if(customElements.get(H))return;class e extends U1{constructor(){super();this.computeLabel=V=>r.roles.find(o=>o.name===V.name)?.label??r.labels?.[V.name]??MV[V.name]??V.title??V.name;this.computeHelper=V=>r.helpers?.[V.name];this.changed=V=>{V.stopPropagation();let i={...V.detail.value},o={show_header:!0,show_stats:!0,show_controls:!0,animations:!0,stage_tap:"more-info",demo:!1};for(let[L,a]of Object.entries(o))i[L]===a&&delete i[L];if(i.entities){let L=Object.fromEntries(Object.entries(i.entities).filter(([,a])=>!!a));Object.keys(L).length?i.entities=L:delete i.entities}i.name||delete i.name,this._config=i,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:i},bubbles:!0,composed:!0}))};this._ready=!!customElements.get("ha-form"),this._ready||sV().then(()=>this._ready=!0)}setConfig(V){this._config=V}schema(){return[{name:"device",selector:{device:{filter:r.integrations.map(i=>({integration:i}))}}},{name:"name",selector:{text:{}}},{type:"grid",name:"",schema:[{name:"show_header",selector:{boolean:{}}},{name:"show_stats",selector:{boolean:{}}},{name:"show_controls",selector:{boolean:{}}},{name:"animations",selector:{boolean:{}}}]},{name:"stage_tap",selector:{select:{mode:"dropdown",options:[{value:"more-info",label:"Open details"},{value:"toggle",label:"Toggle power"},{value:"none",label:"Nothing"}]}}},...r.extra??[],{type:"expandable",name:"entities",title:"Entity overrides (only if auto-detection picks the wrong one)",schema:r.roles.map(i=>({name:i.name,selector:{entity:{domain:i.domain}}}))},{name:"demo",selector:{boolean:{}}}]}render(){if(!this.hass||!this._config)return b;if(!this._ready)return x`<div class="hint">Loading editor…</div>`;let V={show_header:!0,show_stats:!0,show_controls:!0,animations:!0,stage_tap:"more-info",...this._config};return x`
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
      `}}e.properties={hass:{attribute:!1},_config:{state:!0},_ready:{state:!0}},e.styles=E`
      .hint {
        color: var(--secondary-text-color);
        font-size: 0.85rem;
        margin: 4px 0 12px;
      }
    `,customElements.define(H,e)}var lV="unavailable",dV="unknown";function V1(H){return!!H&&H.state!==lV&&H.state!==dV}function Me(H,r){let[e,t]=r.split(".",2);return{entityId:r,domain:e,objectId:t??"",reg:H.entities?.[r],state:H.states[r]}}function le(H,r){if(r.device&&H.devices?.[r.device])return r.device;if(r.entity)return H.entities?.[r.entity]?.device_id}function e2(H,r){let e=[];for(let t of Object.values(H.entities??{}))t.device_id===r&&H.states[t.entity_id]&&e.push(Me(H,t.entity_id));return e}function v9(H,r){let e=r.split(".",2)[1];return e?Object.keys(H.states).filter(t=>t.split(".",2)[1]?.startsWith(e)).map(t=>Me(H,t)):[]}function pV(H,r){if(!r.domains.includes(H.domain)||r.platforms&&H.reg?.platform&&!r.platforms.includes(H.reg.platform)||r.filter&&!r.filter(H))return 0;let e=0,t=H.reg?.translation_key;t&&r.keys?.includes(t)&&(e+=100);let C=H.state?.attributes.device_class;C&&r.deviceClasses?.includes(C)&&(e+=30),r.patterns?.some(o=>o.test(H.objectId))&&(e+=40);let V=H.reg?.name??H.state?.attributes.friendly_name??"";V&&r.names?.some(o=>o.test(V))&&(e+=20);let i=H.state?.attributes.unit_of_measurement;return e>0&&i&&r.units?.includes(i)&&(e+=5),e===0&&r.anyOfDomain&&(e=1),e>0&&H.reg?.hidden&&(e-=2),e}function f9(H,r,e,t={}){let C={},V=new Set;for(let[i,o]of Object.entries(t))o&&(C[i]=o,V.add(o));for(let i of Object.keys(e)){if(C[i])continue;let o=e[i],L,a=0;for(let n of r){if(!o.shared&&V.has(n.entityId))continue;let s=pV(n,o);s>a&&(L=n,a=s)}L&&(C[i]=L.entityId,o.shared||V.add(L.entityId))}return C}function q1(H,r,e){let t=new Map;for(let V of Object.values(H.entities??{}))!V.device_id||!V.platform||!r.includes(V.platform)||t.set(V.device_id,!0);let C=[];for(let V of t.keys()){let i=H.devices?.[V];if(!i)continue;let o={manufacturer:(i.manufacturer??"").toLowerCase(),model:(i.model??"").toLowerCase(),modelId:(i.model_id??"").toLowerCase(),name:(i.name_by_user??i.name??"").toLowerCase()};e(o)&&C.push(V)}return C}function de(H,r){if(!r)return;let e=H.devices?.[r];return e&&(e.name_by_user||e.name)||void 0}var k7=new Set,$7=0,w7=0;function pe(H){let r=w7?Math.min((H-w7)/1e3,.1):.016666666666666666;w7=H;for(let e of k7)try{e(r,H)}catch(t){console.error("[animated-appliances] frame error",t)}$7=k7.size?requestAnimationFrame(pe):0,$7||(w7=0)}function me(H){return k7.add(H),$7||($7=requestAnimationFrame(pe)),()=>{k7.delete(H)}}var ce=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,O7=class{constructor(r,e){this.el=r;this.cb=e;this.inView=!1;this.onDoc=()=>this.emit();this.visible=!1}start(){if(typeof IntersectionObserver>"u"){this.inView=!0,this.emit();return}this.io=new IntersectionObserver(r=>{for(let e of r)this.inView=e.isIntersecting;this.emit()},{rootMargin:"64px"}),this.io.observe(this.el),document.addEventListener("visibilitychange",this.onDoc)}stop(){this.io?.disconnect(),this.io=void 0,document.removeEventListener("visibilitychange",this.onDoc),this.inView=!1,this.emit()}emit(){let r=this.inView&&document.visibilityState!=="hidden";r!==this.visible&&(this.visible=r,this.cb(r))}},T7=class{constructor(r=0,e=6){this.speed=e;this.value=r}step(r,e){let t=1-Math.exp(-this.speed*e);return this.value+=(r-this.value)*t,Math.abs(r-this.value)<1e-4&&(this.value=r),this.value}};function R2(H,r=0){let e=Math.floor(H),t=H-e,C=i=>{let o=Math.sin((i+r*57.13)*127.1)*43758.5453;return o-Math.floor(o)},V=t*t*(3-2*t);return(C(e)*(1-V)+C(e+1)*V)*2-1}var x9=class{constructor(r){this.cfg=r;this.particles=[];this.carry=0}},Ae=new Map;function mV(H,r){let e=`${r}|${H}`,t=Ae.get(e);if(t)return t;t=document.createElement("canvas");let C=64;t.width=t.height=C;let V=t.getContext("2d");if(r==="drop"){let i=V.createRadialGradient(C*.42,C*.4,1,C/2,C/2,C/2);i.addColorStop(0,"rgba(255,255,255,0.95)"),i.addColorStop(.25,`rgba(${H},0.9)`),i.addColorStop(.85,`rgba(${H},0.55)`),i.addColorStop(1,`rgba(${H},0)`),V.fillStyle=i,V.beginPath(),V.arc(C/2,C/2,C/2,0,Math.PI*2),V.fill()}else{let i=V.createRadialGradient(C/2,C/2,0,C/2,C/2,C/2),o=r==="puff";i.addColorStop(0,`rgba(${H},1)`),i.addColorStop(o?.35:.5,`rgba(${H},${o?.55:.8})`),i.addColorStop(o?.7:.85,`rgba(${H},${o?.18:.2})`),i.addColorStop(1,`rgba(${H},0)`),V.fillStyle=i,V.fillRect(0,0,C,C)}return Ae.set(e,t),t}var c2=(H,r)=>H+Math.random()*(r-H),P7=class{constructor(r,e,t){this.canvas=r;this.vbW=e;this.vbH=t;this.emitters=new Map;this.scale=1;this.dpr=1;this.time=0;this.ctx=r.getContext("2d"),this.resize()}resize(){let r=this.canvas.getBoundingClientRect();this.dpr=Math.min(window.devicePixelRatio||1,2);let e=Math.max(1,Math.round(r.width*this.dpr)),t=Math.max(1,Math.round(r.height*this.dpr));this.canvas.width!==e&&(this.canvas.width=e),this.canvas.height!==t&&(this.canvas.height=t),this.scale=e/this.vbW,this.vbH}set(r,e){let t=this.emitters.get(r);if(!e){t&&(t.cfg={...t.cfg,rate:0});return}t?t.cfg=e:this.emitters.set(r,new x9(e))}get active(){for(let r of this.emitters.values())if(r.cfg.rate>0||r.particles.length)return!0;return!1}clear(){for(let r of this.emitters.values())r.particles.length=0;this.draw()}burst(r,e=1,t){let C=this.emitters.get(r);if(!C)return;let V=C.cfg;for(let i=0;i<e;i++){let o=V.angle+c2(-(V.cone??0),V.cone??0),L=c2(V.speed[0],V.speed[1]);C.particles.push({x:(t?.x??V.x)+c2(-(V.spreadX??0),V.spreadX??0),y:(t?.y??V.y)+c2(-(V.spreadY??0),V.spreadY??0),vx:Math.cos(o)*L,vy:Math.sin(o)*L,age:0,life:c2(V.life[0],V.life[1]),seed:Math.random()*1e3})}}prewarm(r,e=1/30){for(let t=0;t<r;t+=e)this.update(e)}update(r){this.time+=r;for(let e of this.emitters.values()){let t=e.cfg;for(e.carry+=t.rate*r;e.carry>=1;){e.carry-=1;let a=t.angle+c2(-(t.cone??0),t.cone??0),n=c2(t.speed[0],t.speed[1]);e.particles.push({x:t.x+c2(-(t.spreadX??0),t.spreadX??0),y:t.y+c2(-(t.spreadY??0),t.spreadY??0),vx:Math.cos(a)*n,vy:Math.sin(a)*n,age:0,life:c2(t.life[0],t.life[1]),seed:Math.random()*1e3})}let C=t.drag??0,V=t.gravity?.[0]??0,i=t.gravity?.[1]??0,o=t.turbulence??0,L=[];for(let a of e.particles){if(a.age+=r,a.age>=a.life)continue;let n=Math.max(0,1-C*r);a.vx=a.vx*n+V*r,a.vy=a.vy*n+i*r,o&&(a.vx+=R2(this.time*.9+a.seed,1)*o*r*4,a.vy+=R2(this.time*.7+a.seed,2)*o*r*1.5),a.x+=a.vx*r,a.y+=a.vy*r,!(t.floorY!==void 0&&a.y>t.floorY)&&L.push(a)}e.particles=L}}draw(){let r=this.ctx;if(!r)return;r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,this.canvas.width,this.canvas.height);let e=this.scale;for(let t of this.emitters.values()){let C=t.cfg;if(!t.particles.length)continue;if(r.save(),C.clip&&(r.beginPath(),r.rect(C.clip[0]*e,C.clip[1]*e,C.clip[2]*e,C.clip[3]*e),r.clip()),C.clipPath&&(r.setTransform(e,0,0,e,0,0),r.clip(C.clipPath),r.setTransform(1,0,0,1,0,0)),C.clipOut){let i=new Path2D;i.rect(-1e5,-1e5,2e5,2e5),i.addPath(C.clipOut),r.setTransform(e,0,0,e,0,0),r.clip(i,"evenodd"),r.setTransform(1,0,0,1,0,0)}r.globalCompositeOperation=C.blend??"source-over";let V=C.fadeIn??.15;if(C.kind==="ring"){let i=C.squash??1,o=(C.width??.8)*e;for(let L of t.particles){let a=L.age/L.life,n=C.alpha*(a<V?a/V:Math.pow(1-(a-V)/(1-V),1.6));if(n<=.004)continue;let s=(C.size[0]+(C.size[1]-C.size[0])*(1-Math.pow(1-a,2)))*e;r.lineWidth=o,r.strokeStyle=`rgba(${C.color},${Math.min(1,n).toFixed(3)})`,r.beginPath(),r.ellipse(L.x*e,L.y*e,s,s*i,0,0,Math.PI*2),r.stroke(),s>o*3&&(r.strokeStyle=`rgba(0,0,0,${Math.min(1,n*.35).toFixed(3)})`,r.beginPath(),r.ellipse(L.x*e,L.y*e,s-o*1.6,(s-o*1.6)*i,0,0,Math.PI*2),r.stroke())}}else if(C.kind==="streak"){r.lineCap="round";for(let i of t.particles){let o=i.age/i.life,L=C.alpha*(o<V?o/V:1-(o-V)/(1-V));if(L<=.004)continue;let a=C.trail??.11,n=(C.size[0]+(C.size[1]-C.size[0])*o)*e,s=i.x*e,M=i.y*e,l=(i.x-i.vx*a)*e,d=(i.y-i.vy*a)*e,m=r.createLinearGradient(l,d,s,M);m.addColorStop(0,`rgba(${C.color},0)`),m.addColorStop(1,`rgba(${C.color},${Math.min(1,L).toFixed(3)})`),r.strokeStyle=m,r.lineWidth=Math.max(.6,n),r.beginPath(),r.moveTo(l,d),r.lineTo(s,M),r.stroke()}}else{let i=mV(C.color,C.kind);for(let o of t.particles){let L=o.age/o.life,a=C.alpha*(L<V?L/V:Math.pow(1-(L-V)/(1-V),1.2));if(a<=.003)continue;let n=(C.size[0]+(C.size[1]-C.size[0])*Math.sqrt(L))*e;if(r.globalAlpha=Math.min(1,a),C.kind==="drop"){let s=Math.min(1.8,1+Math.abs(o.vy)/260);r.drawImage(i,o.x*e-n,o.y*e-n*s,n*2,n*2*s)}else r.drawImage(i,o.x*e-n,o.y*e-n,n*2,n*2)}r.globalAlpha=1}r.restore()}}};var r1=E`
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
`;var ue="M9,5A4,4 0 0,1 13,9A4,4 0 0,1 9,13A4,4 0 0,1 5,9A4,4 0 0,1 9,5M9,15C11.67,15 17,16.34 17,19V21H1V19C1,16.34 6.33,15 9,15M16.76,5.36C18.78,7.56 18.78,10.61 16.76,12.63L15.08,10.94C15.92,9.76 15.92,8.23 15.08,7.05L16.76,5.36M20.07,2C24,6.05 23.97,12.11 20.07,16L18.44,14.37C21.21,11.19 21.21,6.65 18.44,3.63L20.07,2Z";var R7="M19,18.31V20A2,2 0 0,1 17,22H7A2,2 0 0,1 5,20V16.3C4.54,16.12 3.95,16 3,16A1,1 0 0,1 2,15A1,1 0 0,1 3,14C3.82,14 4.47,14.08 5,14.21V12.3C4.54,12.12 3.95,12 3,12A1,1 0 0,1 2,11A1,1 0 0,1 3,10C3.82,10 4.47,10.08 5,10.21V8.3C4.54,8.12 3.95,8 3,8A1,1 0 0,1 2,7A1,1 0 0,1 3,6C3.82,6 4.47,6.08 5,6.21V4A2,2 0 0,1 7,2H17A2,2 0 0,1 19,4V6.16C20.78,6.47 21.54,7.13 21.71,7.29C22.1,7.68 22.1,8.32 21.71,8.71C21.32,9.1 20.8,9.09 20.29,8.71V8.71C20.29,8.71 19.25,8 17,8C15.74,8 14.91,8.41 13.95,8.9C12.91,9.41 11.74,10 10,10C9.64,10 9.31,10 9,9.96V7.95C9.3,8 9.63,8 10,8C11.26,8 12.09,7.59 13.05,7.11C14.09,6.59 15.27,6 17,6V4H7V20H17V18C18.5,18 18.97,18.29 19,18.31M17,10C15.27,10 14.09,10.59 13.05,11.11C12.09,11.59 11.26,12 10,12C9.63,12 9.3,12 9,11.95V13.96C9.31,14 9.64,14 10,14C11.74,14 12.91,13.41 13.95,12.9C14.91,12.42 15.74,12 17,12C19.25,12 20.29,12.71 20.29,12.71V12.71C20.8,13.1 21.32,13.1 21.71,12.71C22.1,12.32 22.1,11.69 21.71,11.29C21.5,11.08 20.25,10 17,10M17,14C15.27,14 14.09,14.59 13.05,15.11C12.09,15.59 11.26,16 10,16C9.63,16 9.3,16 9,15.95V17.96C9.31,18 9.64,18 10,18C11.74,18 12.91,17.41 13.95,16.9C14.91,16.42 15.74,16 17,16C19.25,16 20.29,16.71 20.29,16.71V16.71C20.8,17.1 21.32,17.1 21.71,16.71C22.1,16.32 22.1,15.69 21.71,15.29C21.5,15.08 20.25,14 17,14Z";var g9="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z";var B7="M16,20H20V16H16M16,14H20V10H16M10,8H14V4H10M16,8H20V4H16M10,14H14V10H10M4,14H8V10H4M4,20H8V16H4M10,20H14V16H10M4,8H8V4H4V8Z";var he="M7 7.76V16.25H11.08L11.68 15.34C12.84 13.55 14.93 12.75 16.47 12.75C17 12.75 17.45 12.84 17.79 13C18.7 13.41 18.95 14.18 19 14.74C19.08 15.87 18.5 17.03 17.5 17.71C16.6 18.33 14.44 19 11.87 19C10.12 19 7.61 18.69 5.12 17.3C5.41 14.85 6 10.88 7 7.76M7 3C4 7.09 3 18.34 3 18.34C5.9 20.31 9.08 21 11.87 21C14.86 21 17.39 20.21 18.64 19.36C21.64 17.32 21.94 12.71 18.64 11.18C18 10.89 17.26 10.75 16.47 10.75C14.17 10.75 11.5 11.96 10 14.25H9V7.09H11L12 4L7 3Z";var l3="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z";var Z5="M12,6V9L16,5L12,1V4A8,8 0 0,0 4,12C4,13.57 4.46,15.03 5.24,16.26L6.7,14.8C6.25,13.97 6,13 6,12A6,6 0 0,1 12,6M18.76,7.74L17.3,9.2C17.74,10.04 18,11 18,12A6,6 0 0,1 12,18V15L8,19L12,23V20A8,8 0 0,0 20,12C20,10.43 19.54,8.97 18.76,7.74Z";var d0="M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.67C6,21.4 6.6,22 7.33,22H16.67A1.33,1.33 0 0,0 18,20.67V5.33C18,4.6 17.4,4 16.67,4Z";var o2="M14 20H6V6H14M14.67 4H13V2H7V4H5.33C4.6 4 4 4.6 4 5.33V20.67C4 21.4 4.6 22 5.33 22H14.67C15.4 22 16 21.4 16 20.67V5.33C16 4.6 15.4 4 14.67 4M21 7H19V13H21V8M21 15H19V17H21V15Z";var y9="M10,21H14A2,2 0 0,1 12,23A2,2 0 0,1 10,21M21,19V20H3V19L5,17V11C5,7.9 7.03,5.17 10,4.29C10,4.19 10,4.1 10,4A2,2 0 0,1 12,2A2,2 0 0,1 14,4C14,4.1 14,4.19 14,4.29C16.97,5.17 19,7.9 19,11V17L21,19M17,11A5,5 0 0,0 12,6A5,5 0 0,0 7,11V18H17V11M19.75,3.19L18.33,4.61C20.04,6.3 21,8.6 21,11H23C23,8.07 21.84,5.25 19.75,3.19M1,11H3C3,8.6 3.96,6.3 5.67,4.61L4.25,3.19C2.16,5.25 1,8.07 1,11Z";var ve="M8,14A3,3 0 0,1 5,17A3,3 0 0,1 2,14C2,13.23 2.29,12.53 2.76,12C2.29,11.47 2,10.77 2,10A3,3 0 0,1 5,7A3,3 0 0,1 8,10C9.33,10.08 10.67,10.17 12,10.17C13.33,10.17 14.67,10.08 16,10A3,3 0 0,1 19,7A3,3 0 0,1 22,10C22,10.77 21.71,11.47 21.24,12C21.71,12.53 22,13.23 22,14A3,3 0 0,1 19,17A3,3 0 0,1 16,14C14.67,13.92 13.33,13.83 12,13.83C10.67,13.83 9.33,13.92 8,14Z";var J2="M15,13H16.5V15.82L18.94,17.23L18.19,18.53L15,16.69V13M19,8H5V19H9.67C9.24,18.09 9,17.07 9,16A7,7 0 0,1 16,9C17.07,9 18.09,9.24 19,9.67V8M5,21C3.89,21 3,20.1 3,19V5C3,3.89 3.89,3 5,3H6V1H8V3H16V1H18V3H19A2,2 0 0,1 21,5V11.1C22.24,12.36 23,14.09 23,16A7,7 0 0,1 16,23C14.09,23 12.36,22.24 11.1,21H5M16,11.15A4.85,4.85 0 0,0 11.15,16C11.15,18.68 13.32,20.85 16,20.85A4.85,4.85 0 0,0 20.85,16C20.85,13.32 18.68,11.15 16,11.15Z";var d3="M9,10V12H7V10H9M13,10V12H11V10H13M17,10V12H15V10H17M19,3A2,2 0 0,1 21,5V19A2,2 0 0,1 19,21H5C3.89,21 3,20.1 3,19V5A2,2 0 0,1 5,3H6V1H8V3H16V1H18V3H19M19,19V8H5V19H19M9,14V16H7V14H9M13,14V16H11V14H13M17,14V16H15V14H17Z";var fe="M18.92 2C18.72 1.42 18.16 1 17.5 1H6.5C5.84 1 5.29 1.42 5.08 2L3 8V16C3 16.55 3.45 17 4 17H5C5.55 17 6 16.55 6 16V15H18V16C18 16.55 18.45 17 19 17H20C20.55 17 21 16.55 21 16V8L18.92 2M6.5 12C5.67 12 5 11.33 5 10.5S5.67 9 6.5 9 8 9.67 8 10.5 7.33 12 6.5 12M17.5 12C16.67 12 16 11.33 16 10.5S16.67 9 17.5 9 19 9.67 19 10.5 18.33 12 17.5 12M5 7L6.5 2.5H17.5L19 7H5M7 20H11V18L17 21H13V23L7 20Z";var p3="M3,6H21V18H3V6M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9M7,8A2,2 0 0,1 5,10V14A2,2 0 0,1 7,16H17A2,2 0 0,1 19,14V10A2,2 0 0,1 17,8H7Z";var F7="M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z";var b9="M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z";var Z9="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z";var D7="M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z";var S9="M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z";var _9="M16,12A2,2 0 0,1 18,10A2,2 0 0,1 20,12A2,2 0 0,1 18,14A2,2 0 0,1 16,12M10,12A2,2 0 0,1 12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12M4,12A2,2 0 0,1 6,10A2,2 0 0,1 8,12A2,2 0 0,1 6,14A2,2 0 0,1 4,12Z";var w9="M12,11A1,1 0 0,0 11,12A1,1 0 0,0 12,13A1,1 0 0,0 13,12A1,1 0 0,0 12,11M12.5,2C17,2 17.11,5.57 14.75,6.75C13.76,7.24 13.32,8.29 13.13,9.22C13.61,9.42 14.03,9.73 14.35,10.13C18.05,8.13 22.03,8.92 22.03,12.5C22.03,17 18.46,17.1 17.28,14.73C16.78,13.74 15.72,13.3 14.79,13.11C14.59,13.59 14.28,14 13.88,14.34C15.87,18.03 15.08,22 11.5,22C7,22 6.91,18.42 9.27,17.24C10.25,16.75 10.69,15.71 10.89,14.79C10.4,14.59 9.97,14.27 9.65,13.87C5.96,15.85 2,15.07 2,11.5C2,7 5.56,6.89 6.74,9.26C7.24,10.25 8.29,10.68 9.22,10.87C9.41,10.39 9.73,9.97 10.14,9.65C8.15,5.96 8.94,2 12.5,2Z";var S5="M17.66 11.2C17.43 10.9 17.15 10.64 16.89 10.38C16.22 9.78 15.46 9.35 14.82 8.72C13.33 7.26 13 4.85 13.95 3C13 3.23 12.17 3.75 11.46 4.32C8.87 6.4 7.85 10.07 9.07 13.22C9.11 13.32 9.15 13.42 9.15 13.55C9.15 13.77 9 13.97 8.8 14.05C8.57 14.15 8.33 14.09 8.14 13.93C8.08 13.88 8.04 13.83 8 13.76C6.87 12.33 6.69 10.28 7.45 8.64C5.78 10 4.87 12.3 5 14.47C5.06 14.97 5.12 15.47 5.29 15.97C5.43 16.57 5.7 17.17 6 17.7C7.08 19.43 8.95 20.67 10.96 20.92C13.1 21.19 15.39 20.8 17.03 19.32C18.86 17.66 19.5 15 18.56 12.72L18.43 12.46C18.22 12 17.66 11.2 17.66 11.2M14.5 17.5C14.22 17.74 13.76 18 13.4 18.1C12.28 18.5 11.16 17.94 10.5 17.28C11.69 17 12.4 16.12 12.61 15.23C12.78 14.43 12.46 13.77 12.33 13C12.21 12.26 12.23 11.63 12.5 10.94C12.69 11.32 12.89 11.7 13.13 12C13.9 13 15.11 13.44 15.37 14.8C15.41 14.94 15.43 15.08 15.43 15.23C15.46 16.05 15.1 16.95 14.5 17.5H14.5Z";var _5="M7,2V13H10V22L17,10H13L17,2H7Z";var k9="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12C20,14.4 19,16.5 17.3,18C15.9,16.7 14,16 12,16C10,16 8.2,16.7 6.7,18C5,16.5 4,14.4 4,12A8,8 0 0,1 12,4M14,5.89C13.62,5.9 13.26,6.15 13.1,6.54L11.81,9.77L11.71,10C11,10.13 10.41,10.6 10.14,11.26C9.73,12.29 10.23,13.45 11.26,13.86C12.29,14.27 13.45,13.77 13.86,12.74C14.12,12.08 14,11.32 13.57,10.76L13.67,10.5L14.96,7.29L14.97,7.26C15.17,6.75 14.92,6.17 14.41,5.96C14.28,5.91 14.15,5.89 14,5.89M10,6A1,1 0 0,0 9,7A1,1 0 0,0 10,8A1,1 0 0,0 11,7A1,1 0 0,0 10,6M7,9A1,1 0 0,0 6,10A1,1 0 0,0 7,11A1,1 0 0,0 8,10A1,1 0 0,0 7,9M17,9A1,1 0 0,0 16,10A1,1 0 0,0 17,11A1,1 0 0,0 18,10A1,1 0 0,0 17,9Z";var $9="M13 5C15.21 5 17 6.79 17 9C17 10.5 16.2 11.77 15 12.46V11.24C15.61 10.69 16 9.89 16 9C16 7.34 14.66 6 13 6S10 7.34 10 9C10 9.89 10.39 10.69 11 11.24V12.46C9.8 11.77 9 10.5 9 9C9 6.79 10.79 5 13 5M20 20.5C19.97 21.32 19.32 21.97 18.5 22H13C12.62 22 12.26 21.85 12 21.57L8 17.37L8.74 16.6C8.93 16.39 9.2 16.28 9.5 16.28H9.7L12 18V9C12 8.45 12.45 8 13 8S14 8.45 14 9V13.47L15.21 13.6L19.15 15.79C19.68 16.03 20 16.56 20 17.14V20.5M20 2H4C2.9 2 2 2.9 2 4V12C2 13.11 2.9 14 4 14H8V12L4 12L4 4H20L20 12H18V14H20V13.96L20.04 14C21.13 14 22 13.09 22 12V4C22 2.9 21.11 2 20 2Z",E7="M10,9A1,1 0 0,1 11,8A1,1 0 0,1 12,9V13.47L13.21,13.6L18.15,15.79C18.68,16.03 19,16.56 19,17.14V21.5C18.97,22.32 18.32,22.97 17.5,23H11C10.62,23 10.26,22.85 10,22.57L5.1,18.37L5.84,17.6C6.03,17.39 6.3,17.28 6.58,17.28H6.8L10,19V9M9,12.44V9A2,2 0 0,1 11,7A2,2 0 0,1 13,9V12.44C14.19,11.75 15,10.47 15,9A4,4 0 0,0 11,5A4,4 0 0,0 7,9C7,10.47 7.81,11.75 9,12.44Z";var O9="M8.5 4.5L5.4 9.5L8.5 14.7L5.2 20.5L3.4 19.6L6.1 14.7L3 9.5L6.7 3.6L8.5 4.5M14.7 4.4L11.6 9.5L14.7 14.5L11.4 20.3L9.6 19.4L12.3 14.5L9.2 9.5L12.9 3.5L14.7 4.4M21 4.4L17.9 9.5L21 14.5L17.7 20.3L15.9 19.4L18.6 14.5L15.5 9.5L19.2 3.5L21 4.4";var T9="M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z";var xe="M7,2C8.78,2 9.67,4.16 8.42,5.42C7.16,6.67 5,5.78 5,4A2,2 0 0,1 7,2M5.5,7H8.5A2,2 0 0,1 10.5,9V14.5H9V22H5V14.5H3.5V9A2,2 0 0,1 5.5,7M19,8H21L18,4L15,8H17V16H15L18,20L21,16H19M22,2H14V4H22M22,20H14V22H22";var m3="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z";var I7="M11,0V4H13V0H11M18.3,2.29L15.24,5.29L16.64,6.71L19.7,3.71L18.3,2.29M5.71,2.29L4.29,3.71L7.29,6.71L8.71,5.29L5.71,2.29M12,6A4,4 0 0,0 8,10V16H6V18H9V23H11V18H13V23H15V18H18V16H16V10A4,4 0 0,0 12,6M2,9V11H6V9H2M18,9V11H22V9H18Z";var ge="M6 20H12V21C12 21.55 11.55 22 11 22H7C6.45 22 6 21.55 6 21V20M11 14.89V16H7V13.58C5.23 12.81 4 11.05 4 9C4 6.24 6.24 4 9 4C9.9 4 10.73 4.26 11.46 4.67C12 4.2 12.66 3.81 13.35 3.5C12.16 2.57 10.65 2 9 2C5.13 2 2 5.13 2 9C2 11.38 3.19 13.47 5 14.74V17C5 17.55 5.45 18 6 18H12C12.55 18 13 17.55 13 17V16.32C12.25 15.96 11.57 15.5 11 14.89M20.92 9.94L20.42 8.3L21.72 7.22L20.04 7.18L19.41 5.6L18.85 7.21L17.17 7.32L18.5 8.35L18.1 10L19.5 9.03L20.92 9.94M19.12 12.25C17.79 12.03 16.58 11.24 15.85 9.97C15.12 8.71 15.05 7.25 15.5 5.97C15.64 5.63 15.34 5.29 15 5.34C11.56 6 10 10.13 12.22 12.95C14.03 15.19 17.5 15.27 19.39 13C19.62 12.74 19.47 12.3 19.12 12.25Z";var c3="M20,11H23V13H20V11M1,11H4V13H1V11M13,1V4H11V1H13M4.92,3.5L7.05,5.64L5.63,7.05L3.5,4.93L4.92,3.5M16.95,5.63L19.07,3.5L20.5,4.93L18.37,7.05L16.95,5.63M12,6A6,6 0 0,1 18,12C18,14.22 16.79,16.16 15,17.2V19A1,1 0 0,1 14,20H10A1,1 0 0,1 9,19V17.2C7.21,16.16 6,14.22 6,12A6,6 0 0,1 12,6M14,21V22A1,1 0 0,1 13,23H11A1,1 0 0,1 10,22V21H14M11,18H13V15.87C14.73,15.43 16,13.86 16,12A4,4 0 0,0 12,8A4,4 0 0,0 8,12C8,13.86 9.27,15.43 11,15.87V18Z",P9="M12,2A7,7 0 0,1 19,9C19,11.38 17.81,13.47 16,14.74V17A1,1 0 0,1 15,18H9A1,1 0 0,1 8,17V14.74C6.19,13.47 5,11.38 5,9A7,7 0 0,1 12,2M9,21V20H15V21A1,1 0 0,1 14,22H10A1,1 0 0,1 9,21M12,4A5,5 0 0,0 7,9C7,11.05 8.23,12.81 10,13.58V16H14V13.58C15.77,12.81 17,11.05 17,9A5,5 0 0,0 12,4Z";var p0="M11 15H6L13 1V9H18L11 23V15Z";var R9="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z";var N7="M8 7C6.9 7 6 7.9 6 9V15C6 16.11 6.9 17 8 17H11V15H8V9H11V7H8M14 7C12.9 7 12 7.9 12 9V15C12 16.11 12.9 17 14 17H16C17.11 17 18 16.11 18 15V9C18 7.9 17.11 7 16 7H14M14 9H16V15H14V9",m0="M5,7A2,2 0 0,0 3,9V15A2,2 0 0,0 5,17H8V15H5V9H8V7H5M11,7A2,2 0 0,0 9,9V15A2,2 0 0,0 11,17H13A2,2 0 0,0 15,15V9A2,2 0 0,0 13,7H11M11,9H13V15H11V9M16,10.5V12H19V13.5H17.5A1.5,1.5 0 0,0 16,15V18H20.5V16.5H17.5V15H19A1.5,1.5 0 0,0 20.5,13.5V12A1.5,1.5 0 0,0 19,10.5H16Z",B9="M21,16H3V4H21M21,2H3C1.89,2 1,2.89 1,4V16A2,2 0 0,0 3,18H10V20H8V22H16V20H14V18H21A2,2 0 0,0 23,16V4C23,2.89 22.1,2 21,2Z";var F9="M14,19H18V5H14M6,19H10V5H6V19Z";var ye="M18.5 3.5L20.5 5.5L5.5 20.5L3.5 18.5L18.5 3.5M7 4C8.66 4 10 5.34 10 7C10 8.66 8.66 10 7 10C5.34 10 4 8.66 4 7C4 5.34 5.34 4 7 4M17 14C18.66 14 20 15.34 20 17C20 18.66 18.66 20 17 20C15.34 20 14 18.66 14 17C14 15.34 15.34 14 17 14M7 6C6.45 6 6 6.45 6 7C6 7.55 6.45 8 7 8C7.55 8 8 7.55 8 7C8 6.45 7.55 6 7 6M17 16C16.45 16 16 16.45 16 17C16 17.55 16.45 18 17 18C17.55 18 18 17.55 18 17C18 16.45 17.55 16 17 16Z";var D9="M8,5.14V19.14L19,12.14L8,5.14Z";var E9="M3,5V19L11,12M13,19H16V5H13M18,5V19H21V5";var be="M8 1.5C6.15 1.5 4.65 3 4.65 4.85C4.65 6.7 6.15 8.2 8 8.2H9.53C9.92 8.2 10.29 8.3 10.61 8.5H12.63C12.05 7.45 10.86 6.75 9.53 6.75H8C7 6.75 6.15 5.77 6.15 4.75C6.15 3.73 7 3 8 3V1.5M12.85 2C12.85 3 12 3.85 11 3.85V5.35C12.92 5.35 14.5 6.7 14.89 8.5H16.42C16.12 6.67 14.96 5.15 13.35 4.38C13.97 3.77 14.35 2.93 14.35 2H12.85M3 10V12H5V19C5 20.11 5.9 21 7 21H17C18.11 21 19 20.11 19 19V12H21V10H3M7 12H17V19H7V12Z";var A3="M16.56,5.44L15.11,6.89C16.84,7.94 18,9.83 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12C6,9.83 7.16,7.94 8.88,6.88L7.44,5.44C5.36,6.88 4,9.28 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,9.28 18.64,6.88 16.56,5.44M13,3H11V13H13";var B2="M16,7V3H14V7H10V3H8V7H8C7,7 6,8 6,9V14.5L9.5,18V21H14.5V18L18,14.5V9C18,8 17,7 16,7Z";var c0="M20.84 22.73L15.31 17.2L14.5 18V21H9.5V18L6 14.5V9C6 8.7 6.1 8.41 6.25 8.14L1.11 3L2.39 1.73L22.11 21.46L20.84 22.73M18 14.5V9C18 8 17 7 16 7V3H14V7H10.2L17.85 14.65L18 14.5M10 3H8V4.8L10 6.8V3Z";var I9="M12,0C8.96,0 6.21,1.23 4.22,3.22L5.63,4.63C7.26,3 9.5,2 12,2C14.5,2 16.74,3 18.36,4.64L19.77,3.23C17.79,1.23 15.04,0 12,0M7.05,6.05L8.46,7.46C9.37,6.56 10.62,6 12,6C13.38,6 14.63,6.56 15.54,7.46L16.95,6.05C15.68,4.78 13.93,4 12,4C10.07,4 8.32,4.78 7.05,6.05M12,15A2,2 0 0,1 10,13A2,2 0 0,1 12,11A2,2 0 0,1 14,13A2,2 0 0,1 12,15M15,9H9A1,1 0 0,0 8,10V22A1,1 0 0,0 9,23H15A1,1 0 0,0 16,22V10A1,1 0 0,0 15,9Z";var N9="M12,5C16.97,5 21,7.69 21,11C21,12.68 19.96,14.2 18.29,15.29C19.36,14.42 20,13.32 20,12.13C20,9.29 16.42,7 12,7V10L8,6L12,2V5M12,19C7.03,19 3,16.31 3,13C3,11.32 4.04,9.8 5.71,8.71C4.64,9.58 4,10.68 4,11.88C4,14.71 7.58,17 12,17V14L16,18L12,22V19Z";var Ze="M10.74,11.72C11.21,12.95 11.16,14.23 9.75,14.74C6.85,15.81 6.2,13 6.16,12.86L10.74,11.72M5.71,10.91L10.03,9.84C9.84,8.79 10.13,7.74 10.13,6.5C10.13,4.82 8.8,1.53 6.68,2.06C4.26,2.66 3.91,5.35 4,6.65C4.12,7.95 5.64,10.73 5.71,10.91M17.85,19.85C17.82,20 17.16,22.8 14.26,21.74C12.86,21.22 12.8,19.94 13.27,18.71L17.85,19.85M20,13.65C20.1,12.35 19.76,9.65 17.33,9.05C15.22,8.5 13.89,11.81 13.89,13.5C13.89,14.73 14.17,15.78 14,16.83L18.3,17.9C18.38,17.72 19.89,14.94 20,13.65Z";var Se="M3,21H6V18H3M8,21H11V14H8M13,21H16V9H13M18,21H21V3H18V21Z";var u3="M16.5,21C13.5,21 12.31,16.76 11.05,12.28C10.14,9.04 9,5 7.5,5C4.11,5 4,11.93 4,12H2C2,11.63 2.06,3 7.5,3C10.5,3 11.71,7.25 12.97,11.74C13.83,14.8 15,19 16.5,19C19.94,19 20.03,12.07 20.03,12H22.03C22.03,12.37 21.97,21 16.5,21Z";var z9="M16,18H18V6H16M6,18L14.5,12L6,6V18Z";var G9="M6,18V6H8V18H6M9.5,12L18,6V18L9.5,12Z";var W9="M23,12H17V10L20.39,6H17V4H23V6L19.62,10H23V12M15,16H9V14L12.39,10H9V8H15V10L11.62,14H15V16M7,20H1V18L4.39,14H1V12H7V14L3.62,18H7V20Z";var U9="M12 4C16.41 4 20 7.59 20 12S16.41 20 12 20 4 16.41 4 12 7.59 4 12 4M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M12 11C11.45 11 11 11.45 11 12S11.45 13 12 13 13 12.55 13 12 12.55 11 12 11M10.72 9.3C11.11 9.11 11.54 9 12 9S12.89 9.11 13.29 9.3L14 8.57C13.43 8.22 12.74 8 12 8S10.58 8.22 10 8.57L10.72 9.3M15 12C15 12.46 14.89 12.89 14.7 13.29L15.43 14C15.79 13.43 16 12.74 16 12S15.79 10.58 15.43 10L14.7 10.72C14.89 11.11 15 11.54 15 12M9 12C9 11.54 9.11 11.11 9.3 10.72L8.57 10C8.22 10.58 8 11.26 8 12S8.22 13.43 8.57 14L9.3 13.29C9.11 12.89 9 12.46 9 12M13.29 14.7C12.89 14.89 12.46 15 12 15S11.11 14.89 10.72 14.7L10 15.43C10.58 15.79 11.26 16 12 16S13.43 15.79 14 15.43L13.29 14.7M16.89 8.53L16.17 9.25C16.69 10.04 17 11 17 12S16.69 13.96 16.17 14.75L16.89 15.47C17.59 14.5 18 13.3 18 12S17.59 9.5 16.89 8.53M9.25 7.83C10.04 7.31 11 7 12 7S13.96 7.31 14.75 7.83L15.47 7.11C14.5 6.42 13.3 6 12 6S9.5 6.42 8.53 7.11L9.25 7.83M14.75 16.17C13.96 16.69 13 17 12 17S10.04 16.69 9.25 16.17L8.53 16.89C9.5 17.59 10.7 18 12 18S14.5 17.59 15.47 16.89L14.75 16.17M7.83 14.75C7.31 13.96 7 13 7 12S7.31 10.04 7.83 9.25L7.11 8.53C6.42 9.5 6 10.7 6 12S6.42 14.5 7.11 15.47L7.83 14.75Z",q9="M10 4C14.4 4 18 7.6 18 12S14.4 20 10 20 2 16.4 2 12 5.6 4 10 4M10 2C4.5 2 0 6.5 0 12S4.5 22 10 22 20 17.5 20 12 15.5 2 10 2M10 11C9.4 11 9 11.4 9 12S9.4 13 10 13 11 12.6 11 12 10.6 11 10 11M8.7 9.3C9.1 9.1 9.5 9 10 9S10.9 9.1 11.3 9.3L12 8.6C11.4 8.2 10.7 8 10 8S8.6 8.2 8 8.6L8.7 9.3M13 12C13 12.5 12.9 12.9 12.7 13.3L13.4 14C13.8 13.4 14 12.7 14 12S13.8 10.6 13.4 10L12.7 10.7C12.9 11.1 13 11.5 13 12M7 12C7 11.5 7.1 11.1 7.3 10.7L6.6 10C6.2 10.6 6 11.3 6 12S6.2 13.4 6.6 14L7.3 13.3C7.1 12.9 7 12.5 7 12M11.3 14.7C10.9 14.9 10.5 15 10 15S9.1 14.9 8.7 14.7L8 15.4C8.6 15.8 9.3 16 10 16S11.4 15.8 12 15.4L11.3 14.7M14.9 8.5L14.2 9.2C14.7 10 15 11 15 12S14.7 14 14.2 14.8L14.9 15.5C15.6 14.5 16 13.3 16 12S15.6 9.5 14.9 8.5M7.2 7.8C8 7.3 9 7 10 7S12 7.3 12.8 7.8L13.5 7.1C12.5 6.4 11.3 6 10 6S7.5 6.4 6.5 7.1L7.2 7.8M12.8 16.2C12 16.7 11 17 10 17S8 16.7 7.2 16.2L6.5 16.9C7.5 17.6 8.7 18 10 18S12.5 17.6 13.5 16.9L12.8 16.2M5.8 14.8C5.3 14 5 13 5 12S5.3 10 5.8 9.2L5.1 8.5C4.4 9.5 4 10.7 4 12S4.4 14.5 5.1 15.5L5.8 14.8M24 7H22V13H24V8M24 15H22V17H24V15Z";var z7="M8 17.85C8 19.04 7.11 20 6 20S4 19.04 4 17.85C4 16.42 6 14 6 14S8 16.42 8 17.85M16.46 12V10.56L18.46 9.43L20.79 10.05L21.31 8.12L19.54 7.65L20 5.88L18.07 5.36L17.45 7.69L15.45 8.82L13 7.38V5.12L14.71 3.41L13.29 2L12 3.29L10.71 2L9.29 3.41L11 5.12V7.38L8.5 8.82L6.5 7.69L5.92 5.36L4 5.88L4.47 7.65L2.7 8.12L3.22 10.05L5.55 9.43L7.55 10.56V12H2V13H22V12H16.46M9.5 12V10.56L12 9.11L14.5 10.56V12H9.5M20 17.85C20 19.04 19.11 20 18 20S16 19.04 16 17.85C16 16.42 18 14 18 14S20 16.42 20 17.85M14 20.85C14 22.04 13.11 23 12 23S10 22.04 10 20.85C10 19.42 12 17 12 17S14 19.42 14 20.85Z";var _e="M11,2V4.07C7.38,4.53 4.53,7.38 4.07,11H2V13H4.07C4.53,16.62 7.38,19.47 11,19.93V22H13V19.93C16.62,19.47 19.47,16.62 19.93,13H22V11H19.93C19.47,7.38 16.62,4.53 13,4.07V2M11,6.08V8H13V6.09C15.5,6.5 17.5,8.5 17.92,11H16V13H17.91C17.5,15.5 15.5,17.5 13,17.92V16H11V17.91C8.5,17.5 6.5,15.5 6.08,13H8V11H6.09C6.5,8.5 8.5,6.5 11,6.08M12,11A1,1 0 0,0 11,12A1,1 0 0,0 12,13A1,1 0 0,0 13,12A1,1 0 0,0 12,11Z";var Q9="M8.16,3L6.75,4.41L9.34,7H4C2.89,7 2,7.89 2,9V19C2,20.11 2.89,21 4,21H20C21.11,21 22,20.11 22,19V9C22,7.89 21.11,7 20,7H14.66L17.25,4.41L15.84,3L12,6.84L8.16,3M4,9H17V19H4V9M19.5,9A1,1 0 0,1 20.5,10A1,1 0 0,1 19.5,11A1,1 0 0,1 18.5,10A1,1 0 0,1 19.5,9M19.5,12A1,1 0 0,1 20.5,13A1,1 0 0,1 19.5,14A1,1 0 0,1 18.5,13A1,1 0 0,1 19.5,12Z";var z1="M15 13V5A3 3 0 0 0 9 5V13A5 5 0 1 0 15 13M12 4A1 1 0 0 1 13 5V8H11V5A1 1 0 0 1 12 4Z",we="M17 13V7H19V13H17M17 17V15H19V17H17M13 13V5C13 3.3 11.7 2 10 2S7 3.3 7 5V13C4.8 14.7 4.3 17.8 6 20S10.8 22.7 13 21 15.7 16.2 14 14C13.7 13.6 13.4 13.3 13 13M10 4C10.6 4 11 4.4 11 5V8H9V5C9 4.4 9.4 4 10 4Z";var h3="M12,20A7,7 0 0,1 5,13A7,7 0 0,1 12,6A7,7 0 0,1 19,13A7,7 0 0,1 12,20M19.03,7.39L20.45,5.97C20,5.46 19.55,5 19.04,4.56L17.62,6C16.07,4.74 14.12,4 12,4A9,9 0 0,0 3,13A9,9 0 0,0 12,22C17,22 21,17.97 21,13C21,10.88 20.26,8.93 19.03,7.39M11,14H13V8H11M15,1H9V3H15V1Z";var j9="M16,21H8A1,1 0 0,1 7,20V12.07L5.7,13.12C5.31,13.5 4.68,13.5 4.29,13.12L1.46,10.29C1.07,9.9 1.07,9.27 1.46,8.88L7.34,3H9C9,4.1 10.34,5 12,5C13.66,5 15,4.1 15,3H16.66L22.54,8.88C22.93,9.27 22.93,9.9 22.54,10.29L19.71,13.12C19.32,13.5 18.69,13.5 18.3,13.12L17,12.07V20A1,1 0 0,1 16,21M20.42,9.58L16.11,5.28C15.8,5.63 15.43,5.94 15,6.2C14.16,6.7 13.13,7 12,7C10.3,7 8.79,6.32 7.89,5.28L3.58,9.58L5,11L8,9H9V19H15V9H16L19,11L20.42,9.58Z";var K9="M3,17V19H9V17H3M3,5V7H13V5H3M13,21V19H21V17H13V15H11V21H13M7,9V11H3V13H7V15H9V9H7M21,13V11H11V13H21M15,9H17V7H21V5H17V3H15V9Z";var Y9="M18,7V4A2,2 0 0,0 16,2H8A2,2 0 0,0 6,4V7H5V13L8,19V22H16V19L19,13V7H18M8,4H16V7H14V5H13V7H11V5H10V7H8V4Z";var F2="M14,3.23V5.29C16.89,6.15 19,8.83 19,12C19,15.17 16.89,17.84 14,18.7V20.77C18,19.86 21,16.28 21,12C21,7.72 18,4.14 14,3.23M16.5,12C16.5,10.23 15.5,8.71 14,7.97V16C15.5,15.29 16.5,13.76 16.5,12M3,9V15H7L12,20V4L7,9H3Z";var X9="M3,9H7L12,4V20L7,15H3V9M14,11H22V13H14V11Z";var e5="M12,4L9.91,6.09L12,8.18M4.27,3L3,4.27L7.73,9H3V15H7L12,20V13.27L16.25,17.53C15.58,18.04 14.83,18.46 14,18.7V20.77C15.38,20.45 16.63,19.82 17.68,18.96L19.73,21L21,19.73L12,10.73M19,12C19,12.94 18.8,13.82 18.46,14.64L19.97,16.15C20.62,14.91 21,13.5 21,12C21,7.72 18,4.14 14,3.23V5.29C16.89,6.15 19,8.83 19,12M16.5,12C16.5,10.23 15.5,8.71 14,7.97V10.18L16.45,12.63C16.5,12.43 16.5,12.21 16.5,12Z",J9="M3,9H7L12,4V20L7,15H3V9M14,11H17V8H19V11H22V13H19V16H17V13H14V11Z";var w5="M12,20A6,6 0 0,1 6,14C6,10 12,3.25 12,3.25C12,3.25 18,10 18,14A6,6 0 0,1 12,20Z",A0="M10 3.25C10 3.25 16 10 16 14C16 17.31 13.31 20 10 20S4 17.31 4 14C4 10 10 3.25 10 3.25M20 7V13H18V7H20M18 17H20V15H18V17Z";var G7="M21.75 16.25L17 21L14.25 18L15.41 16.84L17 18.43L20.59 14.84L21.75 16.25M17.62 12C16.31 8.1 12 3.25 12 3.25S6 10 6 14C6 17.31 8.69 20 12 20H12.34C12.12 19.36 12 18.7 12 18C12 14.82 14.5 12.22 17.62 12Z";var v3="M20.84 22.73L16.29 18.18C15.2 19.3 13.69 20 12 20C8.69 20 6 17.31 6 14C6 12.67 6.67 11.03 7.55 9.44L1.11 3L2.39 1.73L22.11 21.46L20.84 22.73M18 14C18 10 12 3.25 12 3.25S10.84 4.55 9.55 6.35L17.95 14.75C18 14.5 18 14.25 18 14Z";var k5="M12,3.25C12,3.25 6,10 6,14C6,17.32 8.69,20 12,20A6,6 0 0,0 18,14C18,10 12,3.25 12,3.25M14.47,9.97L15.53,11.03L9.53,17.03L8.47,15.97M9.75,10A1.25,1.25 0 0,1 11,11.25A1.25,1.25 0 0,1 9.75,12.5A1.25,1.25 0 0,1 8.5,11.25A1.25,1.25 0 0,1 9.75,10M14.25,14.5A1.25,1.25 0 0,1 15.5,15.75A1.25,1.25 0 0,1 14.25,17A1.25,1.25 0 0,1 13,15.75A1.25,1.25 0 0,1 14.25,14.5Z";var e6="M19,14.5C19,14.5 21,16.67 21,18A2,2 0 0,1 19,20A2,2 0 0,1 17,18C17,16.67 19,14.5 19,14.5M5,18V9A2,2 0 0,1 3,7A2,2 0 0,1 5,5V4A2,2 0 0,1 7,2H9A2,2 0 0,1 11,4V5H19A2,2 0 0,1 21,7V9L21,11A1,1 0 0,1 22,12A1,1 0 0,1 21,13H17A1,1 0 0,1 16,12A1,1 0 0,1 17,11V9H11V18H12A2,2 0 0,1 14,20V22H2V20A2,2 0 0,1 4,18H5Z";var f3="M17.75,4.09L15.22,6.03L16.13,9.09L13.5,7.28L10.87,9.09L11.78,6.03L9.25,4.09L12.44,4L13.5,1L14.56,4L17.75,4.09M21.25,11L19.61,12.25L20.2,14.23L18.5,13.06L16.8,14.23L17.39,12.25L15.75,11L17.81,10.95L18.5,9L19.19,10.95L21.25,11M18.97,15.95C19.8,15.87 20.69,17.05 20.16,17.8C19.84,18.25 19.5,18.67 19.08,19.07C15.17,23 8.84,23 4.94,19.07C1.03,15.17 1.03,8.83 4.94,4.93C5.34,4.53 5.76,4.17 6.21,3.85C6.96,3.32 8.14,4.21 8.06,5.04C7.79,7.9 8.75,10.87 10.95,13.06C13.14,15.26 16.1,16.22 18.97,15.95M17.33,17.97C14.5,17.81 11.7,16.64 9.53,14.5C7.36,12.31 6.2,9.5 6.04,6.68C3.23,9.82 3.34,14.64 6.35,17.66C9.37,20.67 14.19,20.78 17.33,17.97Z";var $5="M4,10A1,1 0 0,1 3,9A1,1 0 0,1 4,8H12A2,2 0 0,0 14,6A2,2 0 0,0 12,4C11.45,4 10.95,4.22 10.59,4.59C10.2,5 9.56,5 9.17,4.59C8.78,4.2 8.78,3.56 9.17,3.17C9.9,2.45 10.9,2 12,2A4,4 0 0,1 16,6A4,4 0 0,1 12,10H4M19,12A1,1 0 0,0 20,11A1,1 0 0,0 19,10C18.72,10 18.47,10.11 18.29,10.29C17.9,10.68 17.27,10.68 16.88,10.29C16.5,9.9 16.5,9.27 16.88,8.88C17.42,8.34 18.17,8 19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14H5A1,1 0 0,1 4,13A1,1 0 0,1 5,12H19M18,18H4A1,1 0 0,1 3,17A1,1 0 0,1 4,16H18A3,3 0 0,1 21,19A3,3 0 0,1 18,22C17.17,22 16.42,21.66 15.88,21.12C15.5,20.73 15.5,20.1 15.88,19.71C16.27,19.32 16.9,19.32 17.29,19.71C17.47,19.89 17.72,20 18,20A1,1 0 0,0 19,19A1,1 0 0,0 18,18Z";var u0="M2.28,3L1,4.27L2.47,5.74C2.04,6 1.61,6.29 1.2,6.6L3,9C3.53,8.6 4.08,8.25 4.66,7.93L6.89,10.16C6.15,10.5 5.44,10.91 4.8,11.4L6.6,13.8C7.38,13.22 8.26,12.77 9.2,12.47L11.75,15C10.5,15.07 9.34,15.5 8.4,16.2L12,21L14.46,17.73L17.74,21L19,19.72M12,3C9.85,3 7.8,3.38 5.9,4.07L8.29,6.47C9.5,6.16 10.72,6 12,6C15.38,6 18.5,7.11 21,9L22.8,6.6C19.79,4.34 16.06,3 12,3M12,9C11.62,9 11.25,9 10.88,9.05L14.07,12.25C15.29,12.53 16.43,13.07 17.4,13.8L19.2,11.4C17.2,9.89 14.7,9 12,9Z";var ke="M12,3C7.79,3 3.7,4.41 0.38,7C4.41,12.06 7.89,16.37 12,21.5C16.08,16.42 20.24,11.24 23.65,7C20.32,4.41 16.22,3 12,3M12,5C15.07,5 18.09,5.86 20.71,7.45L15.61,13.81C14.5,13.28 13.25,13 12,13C10.75,13 9.5,13.28 8.39,13.8L3.27,7.44C5.91,5.85 8.93,5 12,5Z";var $e="M12,3C7.79,3 3.7,4.41 0.38,7C4.41,12.06 7.89,16.37 12,21.5C16.08,16.42 20.24,11.24 23.65,7C20.32,4.41 16.22,3 12,3M12,5C15.07,5 18.09,5.86 20.71,7.45L17.5,11.43C16.26,10.74 14.37,10 12,10C9.62,10 7.74,10.75 6.5,11.43L3.27,7.44C5.91,5.85 8.93,5 12,5Z";var Oe="M12,3C7.79,3 3.7,4.41 0.38,7C4.41,12.06 7.89,16.37 12,21.5C16.08,16.42 20.24,11.24 23.65,7C20.32,4.41 16.22,3 12,3M12,5C15.07,5 18.09,5.86 20.71,7.45L18.77,9.88C17.26,9 14.88,8 12,8C9,8 6.68,9 5.21,9.84L3.27,7.44C5.91,5.85 8.93,5 12,5Z";var Te="M12,3C7.79,3 3.7,4.41 0.38,7C4.41,12.06 7.89,16.37 12,21.5C16.08,16.42 20.24,11.24 23.65,7C20.32,4.41 16.22,3 12,3Z";var h0=class{constructor(){this.states={};this.entities={};this.devices={};this.darkMode=!1;this.fixtures=[];this.owners=new Map;this.listeners=new Set;this.t0=Date.now();this.emitQueued=!1;this.frozen=!1}add(r){this.fixtures.push(r),this.devices={...this.devices,[r.device.id]:r.device};for(let V of r.extraDevices??[])this.devices[V.id]=V;let e={...this.entities},t={...this.states},C=new Date().toISOString();for(let V of r.entities)e[V.entity_id]={entity_id:V.entity_id,device_id:r.device.id,platform:r.platform,has_entity_name:!0,...V.reg},t[V.entity_id]={entity_id:V.entity_id,state:V.state,attributes:V.attributes??{},last_changed:C,last_updated:C},this.owners.set(V.entity_id,r);return this.entities=e,this.states=t,this.snap=void 0,this}ctx(){return{get:r=>this.states[r],set:(r,e,t)=>this.set(r,e,t),time:(Date.now()-this.t0)/1e3}}set(r,e,t){let C=this.states[r];if(!C)return;let V=e??C.state,i=t?{...C.attributes,...t}:C.attributes;if(V===C.state&&i===C.attributes)return;let o=new Date().toISOString();this.states={...this.states,[r]:{...C,state:V,attributes:i,last_updated:o,last_changed:V!==C.state?o:C.last_changed}},this.snap=void 0,this.queueEmit()}backdate(r,e){let t=this.states[r];if(!t)return;let C=new Date(Date.now()-e).toISOString();this.states={...this.states,[r]:{...t,last_changed:C,last_updated:C}},this.snap=void 0,this.queueEmit()}queueEmit(){this.emitQueued||(this.emitQueued=!0,queueMicrotask(()=>{this.emitQueued=!1;let r=this.snapshot();for(let e of this.listeners)e(r)}))}setDarkMode(r){this.darkMode=r,this.snap=void 0,this.queueEmit()}snapshot(){return this.snap?this.snap:(this.snap={states:this.states,entities:this.entities,devices:this.devices,config:{unit_system:{temperature:"\xB0F",length:"mi",volume:"gal",mass:"lb"},currency:"USD",time_zone:Intl.DateTimeFormat().resolvedOptions().timeZone,version:"demo"},locale:{language:navigator.language||"en-US"},language:"en",themes:{darkMode:this.darkMode},callService:(r,e,t={},C)=>this.callService(r,e,t,C),callWS:r=>this.callWS(r)},this.snap)}async callService(r,e,t={},C){let V=[].concat(t.entity_id??C?.entity_id??[]),i=new Set;for(let o of V){let L=this.owners.get(o);!L||i.has(L)||(i.add(L),await new Promise(a=>setTimeout(a,120)),L.service?.(this.ctx(),r,e,{...t,entity_id:o}))}}async callWS(r){for(let e of this.fixtures){let t=e.ws?.(this.ctx(),r);if(t!==void 0)return t}return{}}step(r=1){let e=this.ctx();for(let t of this.fixtures)t.tick?.(e,r)}subscribe(r){if(this.listeners.add(r),!this.timer){let e=Date.now();this.timer=setInterval(()=>{let t=Date.now(),C=(t-e)/1e3;e=t,this.frozen||this.step(C)},1e3)}return r(this.snapshot()),()=>{this.listeners.delete(r),!this.listeners.size&&this.timer&&(clearInterval(this.timer),this.timer=void 0)}}};function K(H,r,e,t,C={}){return{id:H,name:t,name_by_user:null,manufacturer:r,model:e,model_id:null,sw_version:null,hw_version:null,serial_number:null,area_id:null,via_device_id:null,...C}}function v0(H,r,e,t){let C=r-H,V=e*t;return Math.abs(C)<=V?r:H+Math.sign(C)*V}var d1=g9,$1=m3,D2=A0,cV=0,C1=class extends U1{constructor(){super();this.uid=`aa${(++cV).toString(36)}`;this.roles={};this._seen=new Map;this._pending=new Map;this._pendingTimers=new Map;this._forced=!1;this._visible=!1,this._nonce=0}renderOverlay(){return b}renderControls(){return b}stats(){return[]}alerts(){return[]}statusText(){let e=this.ent(this.primaryRole);return e?this.h?.formatEntityState?.(e)??e.state:"Not found"}isOn(){let e=this.ent(this.primaryRole);return!!e&&!["off","unavailable","unknown","standby"].includes(e.state)}hasPower(){return!0}togglePower(){let e=this.roles[this.primaryRole];if(!e)return;let t=e.split(".")[0],C=this.isOn();this.setPending("power",!C),this.call(t,C?"turn_off":"turn_on",{entity_id:e})}wantsAnimation(){return!1}onFrame(e,t){}syncEffects(e){}demoFixture(){}extraWatched(){return[]}extraCandidates(e){return[]}isFound(){let e=this.roles[this.primaryRole];return!!e&&!!this.h?.states[e]}defaultDevice(e){}afterResolve(e){}handleStageTap(){return!1}setConfig(e){if(!e)throw new Error("Invalid configuration");if(e.entities&&typeof e.entities!="object")throw new Error("`entities` must be a mapping of role: entity_id");this._config=e,this._rolesFor=void 0,this.setupDemo()}getCardSize(){return 8}getGridOptions(){return{columns:12,rows:"auto",min_columns:6}}get h(){return this._config?.demo?this._demoSnap:this.hass}get dark(){return!!this.h?.themes?.darkMode}get animationsEnabled(){return this._config?.animations!==!1&&!ce()}ent(e){let t=this.roles[e];return t?this.h?.states[t]:void 0}has(e){return V1(this.ent(e))}st(e){return this.ent(e)?.state}num(e,t){let C=this.ent(e);if(!V1(C))return;let V=t?C.attributes[t]:C.state,i=typeof V=="number"?V:parseFloat(V);return Number.isFinite(i)?i:void 0}attr(e,t){return this.ent(e)?.attributes[t]}isTrue(e){let t=this.st(e);return t==="on"||t==="true"||t==="open"||t==="problem"}eid(e){return this.roles[e]}fmt(e,t=0){if(e===void 0||Number.isNaN(e))return"\u2014";let C=this.h?.locale?.language||void 0;try{return new Intl.NumberFormat(C,{maximumFractionDigits:t,minimumFractionDigits:t}).format(e)}catch{return e.toFixed(t)}}setPending(e,t,C=1e4){this._pending.set(e,{value:t,until:Date.now()+C}),clearTimeout(this._pendingTimers.get(e)),this._pendingTimers.set(e,setTimeout(()=>{this._pendingTimers.delete(e),this.requestUpdate()},C+50)),this.requestUpdate()}pending(e,t){let C=this._pending.get(e);return C?Date.now()>C.until||C.value===t?(this._pending.delete(e),t):C.value:t}clearPending(e){this._pending.delete(e)}async call(e,t,C){let V=this.h;if(V)try{await V.callService(e,t,C)}catch(i){this._pending.clear(),this.requestUpdate();let o=`${e}.${t} failed: ${i?.message??i}`;this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:o},bubbles:!0,composed:!0})),console.warn("[animated-appliances]",o)}}moreInfo(e){!e||this._config?.demo||this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}setupDemo(){let e=!!this._config?.demo;if(e&&!this._demo){let t=this.demoFixture();t&&(this._demo=new h0().add(t),this._demo.darkMode=!!this.hass?.themes?.darkMode,this.isConnected&&(this._demoUnsub=this._demo.subscribe(C=>this._demoSnap=C)))}else!e&&this._demo&&(this._demoUnsub?.(),this._demoUnsub=void 0,this._demo=void 0,this._demoSnap=void 0)}resolve(){let e=this.h,t=this._config;if(!e||!t)return;let C=Object.keys(e.states).length,V=this._rolesFor;if(V&&V.entities===e.entities&&V.devices===e.devices&&V.config===t&&V.count===C)return;this._rolesFor={entities:e.entities,devices:e.devices,config:t,count:C};let i=this._config?.demo?t.device&&e.devices?.[t.device]?t.device:Object.keys(e.devices??{})[0]:void 0;this.deviceId=i??le(e,t)??(t.entity?void 0:this.defaultDevice(e));let o=this.deviceId?e2(e,this.deviceId):[];!o.length&&t.entity&&(o=v9(e,t.entity)),o=[...o,...this.extraCandidates(e)];let L={...t.entities??{}};t.entity&&!L[this.primaryRole]&&e.states[t.entity]&&(L[this.primaryRole]=t.entity),this.roles=f9(e,o,this.roleSpecs,L);let a=this.roles[this.primaryRole],n=Object.keys(this.roleSpecs).filter(s=>!this.roles[s]&&this.roleSpecs[s].nearby);if(a&&n.length){let s=new Set(Object.values(this.roles)),M=v9(e,a).filter(d=>!s.has(d.entityId)),l=Object.fromEntries(n.map(d=>[d,this.roleSpecs[d]]));Object.assign(this.roles,f9(e,M,l))}this.afterResolve(e)}watchedIds(){return[...Object.values(this.roles),...this.extraWatched()]}requestUpdate(...e){e[0]===void 0&&(this._forced=!0),super.requestUpdate(...e)}shouldUpdate(e){if(!this._config)return!1;if(this._forced)return this._forced=!1,!0;for(let C of e.keys())if(C!=="hass"&&C!=="_demoSnap")return!0;let t=this.h;if(!t)return!1;if(!this._rolesFor||this._rolesFor.entities!==t.entities||this._rolesFor.devices!==t.devices||Object.keys(t.states).length!==this._rolesFor.count||!!t.themes?.darkMode!==this._seenDark)return!0;for(let C of this.watchedIds())if(t.states[C]!==this._seen.get(C))return!0;return!1}willUpdate(e){if(super.willUpdate(e),e.has("hass")&&this._demo&&this.hass){let C=!!this.hass.themes?.darkMode;C!==this._demo.darkMode&&this._demo.setDarkMode(C)}this.resolve();let t=this.h;if(this._seen.clear(),t)for(let C of this.watchedIds())this._seen.set(C,t.states[C]);this._seenDark=!!t?.themes?.darkMode}connectedCallback(){super.connectedCallback(),this._demo&&!this._demoUnsub&&(this._demoUnsub=this._demo.subscribe(e=>this._demoSnap=e)),this._watcher=new O7(this,e=>{this._visible=e,this.ensureLoop()}),this._watcher.start()}disconnectedCallback(){super.disconnectedCallback(),this._watcher?.stop(),this._watcher=void 0,this._unsubFrame?.(),this._unsubFrame=void 0,this._ro?.disconnect(),this._ro=void 0,this._demoUnsub?.(),this._demoUnsub=void 0}updated(e){super.updated(e);let t=this.renderRoot.querySelector("canvas.fx")??void 0;t!==this._canvas&&(this._canvas=t,this._ro?.disconnect(),t?(this.field=new P7(t,this.viewBox[0],this.viewBox[1]),this._ro=new ResizeObserver(()=>{this.field?.resize(),this.field?.draw()}),this._ro.observe(t)):this.field=void 0),this.field&&(this.syncEffects(this.field),this.animationsEnabled||(this.field.clear(),this.field.prewarm(3),this.field.draw())),this.ensureLoop()}ensureLoop(){let e=this._visible&&this.animationsEnabled&&(this.wantsAnimation()||(this.field?.active??!1));e&&!this._unsubFrame?this._unsubFrame=me((t,C)=>this.frame(t,C)):!e&&this._unsubFrame&&(this._unsubFrame(),this._unsubFrame=void 0)}frame(e,t){this.onFrame(e,t),this.field&&(this.field.update(e),this.field.draw()),!this.wantsAnimation()&&!(this.field?.active??!1)&&(this._unsubFrame?.(),this._unsubFrame=void 0)}onStageTap(){if(this.handleStageTap())return;let e=this._config?.stage_tap??"more-info";e==="toggle"&&this.hasPower()?this.togglePower():e==="more-info"&&this.moreInfo(this.roles[this.primaryRole])}cardTitle(){let e=this.h;if(this._config?.name)return this._config.name;let t=e&&this.deviceId?de(e,this.deviceId):void 0;return t||this.ent(this.primaryRole)?.attributes.friendly_name||this.defaultName}renderHeader(){if(this._config?.show_header===!1)return b;let e=this.pending("power",this.isOn()),t=this.has(this.primaryRole),C=this.alerts(),V=t?C.some(i=>i.tone!=="info")?"warn":e?"on":"":"";return x`<div class="header">
      <div class="titles">
        <div class="title">${this.cardTitle()}</div>
        <div class="subtitle"><span class="dot ${V}"></span><span>${this.statusText()}</span></div>
      </div>
      ${this.hasPower()&&t?x`<button
            class="power ${e?"on":""}"
            title=${e?"Turn off":"Turn on"}
            aria-label=${e?"Turn off":"Turn on"}
            aria-pressed=${e?"true":"false"}
            @click=${()=>this.togglePower()}
          >
            ${B(A3)}
          </button>`:b}
    </div>`}renderStats(){if(this._config?.show_stats===!1)return b;let e=this.stats();if(!e.length)return b;let t=e.length,C=t<=4?t:3,V=t===4?2:Math.min(t,3),i=t<=3?t:t===4?2:3;return x`<div class="stats" style="--cols-stacked:${C};--cols-narrow:${V};--cols-split:${i}">
      ${e.map(o=>{let L=x`<div class="label">${o.icon?B(o.icon):b}<span>${o.label}</span></div>
          <div class="value">${o.value}${o.unit?x`<span class="unit">${o.unit}</span>`:b}</div>
          ${o.sub?x`<div class="sub">${o.sub}</div>`:b}`;return o.entity&&!this._config?.demo?x`<button class="stat ${o.tone??""}" @click=${()=>this.moreInfo(o.entity)}>${L}</button>`:x`<div class="stat ${o.tone??""}">${L}</div>`})}
    </div>`}renderAlerts(){let e=this.alerts();return e.length?x`<div class="alerts" role="status">
      ${e.map(t=>x`<div class="alert ${t.tone??"warn"}">${B(t.icon??d1)}<span>${t.text}</span></div>`)}
    </div>`:b}renderMissing(){return x`<div class="unavailable">
      <b>${this.defaultName}</b> not found.<br />
      Pick the device in the card editor, or set <code>entity:</code> / <code>entities:</code> in YAML.
      Add <code>demo: true</code> to preview the card with simulated data.
    </div>`}render(){if(!this._config)return b;let t=!!this.h&&this.isFound(),[C,V]=this.viewBox,i=(this._config.layout??"auto")==="auto",o=this._config.show_controls!==!1;return x`<ha-card>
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
            @keydown=${L=>(L.key==="Enter"||L.key===" ")&&this.onStageTap()}
          >
            ${this.renderStage()}
            <canvas class="fx"></canvas>
            <div class="overlay">${this.renderOverlay()}</div>
          </div>
        </div>
        <div class="side">
          ${t?x`${this.renderAlerts()}${this.renderStats()}${o?x`<div class="controls">${this.renderControls()}</div>`:b}`:this.renderMissing()}
        </div>
      </div>
    </ha-card>`}bump(){this._nonce++}};C1.styles=r1,C1.properties={hass:{attribute:!1},_config:{state:!0},_visible:{state:!0},_demoSnap:{state:!0},_nonce:{state:!0}};var n1=E`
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
`;var AV={0:"abcdef",1:"bc",2:"abdeg",3:"abcdg",4:"bcfg",5:"acdfg",6:"acdefg",7:"abc",8:"abcdefg",9:"abcdfg","-":"g",_:"d"," ":"",A:"abcefg",b:"cdefg",C:"adef",c:"deg",d:"bcdeg",E:"adefg",F:"aefg",H:"bcefg",h:"cefg",L:"def",n:"ceg",o:"cdeg",P:"abefg",r:"eg",t:"defg",U:"bcdef",u:"cde",y:"bcdfg"};function uV(H,r,e){let t=e*.22,C=r/2,V=e/2,i=L=>[[t+V*.3,L],[t+e*.75,L-V],[H-t-e*.75,L-V],[H-t-V*.3,L],[H-t-e*.75,L+V],[t+e*.75,L+V]],o=(L,a,n)=>[[L,a+t+V*.3],[L+V,a+t+e*.75],[L+V,n-t-e*.75],[L,n-t-V*.3],[L-V,n-t-e*.75],[L-V,a+t+e*.75]];return{a:i(V),g:i(C),d:i(r-V),f:o(V,V,C),b:o(H-V,V,C),e:o(V,C,r-V),c:o(H-V,C,r-V)}}var Pe=new Map;function hV(H,r,e,t){let C=`${H}|${r}|${e}|${t}`,V=Pe.get(C);if(V)return V;let i=uV(H,r,e);V={};for(let[o,L]of Object.entries(i))V[o]=L.map(([a,n])=>`${(a+(r-n)*t).toFixed(2)},${n.toFixed(2)}`).join(" ");return Pe.set(C,V),V}function O5(H,r,e,t,C,V,i=.28){let o=t*(V.weight??.18),L=hV(t,C,o,V.slant??.08),a=[...H],n=r,s=[];for(let M of a){if(M==="."||M===":"){let d=o*.55;M==="."?s.push(g`<circle cx=${n-t*i*.5} cy=${e+C-d} r=${d} fill=${V.on} />`):(s.push(g`<circle cx=${n-t*i*.5} cy=${e+C*.3} r=${d} fill=${V.on} />`),s.push(g`<circle cx=${n-t*i*.5} cy=${e+C*.7} r=${d} fill=${V.on} />`));continue}let l=AV[M]??"";s.push(g`<g transform="translate(${n.toFixed(2)} ${e.toFixed(2)})">
      ${"abcdefg".split("").map(d=>{let m=l.includes(d);return g`<polygon points=${L[d]} fill=${m?V.on:V.off} />`})}
    </g>`),n+=t*(1+i)}return V.glow?g`<g filter=${`url(#${V.glow})`}>${s}</g>`:g`<g>${s}</g>`}var Re={w:1890,h:1420},q7=[400,400],g3=.27,Ee=200-1055*g3,Ie=382-1245*g3,Q7=(H,r)=>({x:Ee+H*g3,y:Ie+r*g3}),_={top:212,bot:892,lt:675,rt:1435,lb:675,rb:1435},z={top:893,bot:1222,lt:675,rt:1435,lb:675,rb:1435},y1={top:170,face:196,bot:214,l:671,r:1439},Y={top:290,bot:752,tl:845,tr:990,bl:862,br:964},Ne={back:740,front:884},T5={cx:914,rx:100,ry:5,base:183,rim:166,crown:137,spoutAt:.37,spoutH:8},x3={w:88,ledge:262,floor:410,r:14,floorBand:12},y3=Q7(T5.cx+T5.spoutAt*T5.rx,T5.crown-T5.spoutH+2),j7=-Math.PI/2+.3,W7=Q7(_.lt+20,_.top+10),Be=Q7(_.rb-20,Ne.back+40),P5={x:W7.x,y:W7.y,w:Be.x-W7.x,h:Be.y-W7.y},vV=_.top+70;function ze(H){let r=Ne.back;return r-Math.max(0,Math.min(1,H))*(r-vV)}function Ge(H){return Q7(0,ze(H)).y}var fV="M7 3c-1.4 1.6-1.4 3.4 0 5s1.4 3.4 0 5-1.4 3.4 0 5 M12 3c-1.4 1.6-1.4 3.4 0 5s1.4 3.4 0 5-1.4 3.4 0 5 M17 3c-1.4 1.6-1.4 3.4 0 5s1.4 3.4 0 5-1.4 3.4 0 5",xV="M14.5 4.2a8 8 0 1 0 5.3 11.6A7 7 0 0 1 14.5 4.2z M18 3.5l.5 1.3 1.3.5-1.3.5-.5 1.3-.5-1.3-1.3-.5 1.3-.5z",gV="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V17h5.2v-1.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z M9.6 19.2h4.8 M10.4 21.2h3.2";function U7(H,r,e,t){let V="#8f969f";return g`<g transform="translate(${H} ${r})">
    <circle r="21.5" fill="none" stroke=${V} stroke-width="2" />
    <g transform="translate(${-12*1.15} ${-12*1.15}) scale(${1.15})">
      ${t?g`<path d=${e} fill="none" stroke=${V} stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />`:g`<path d=${e} fill=${V} />`}
    </g>
  </g>`}function yV(H,r){let i=H.displayOn,o="#eef7ff",L="rgba(255,255,255,0.03)",a="#4fa7ff",n="rgba(255,255,255,0.045)",s=H.displayValue===void 0?"--":String(Math.max(0,Math.min(99,Math.round(H.displayValue)))).padStart(2," "),M=H.mistLevel,l=M>=7?3:M>=4?2:1;return g`
    <g class=${H.displayBlink&&i?"blink":""}>
      <rect x=${957} y=${992} width=${193} height=${106} rx="10" fill="#060708" />
      <rect x=${959} y=${994} width=${189} height=${102} rx="8.5" fill=${`url(#${r}-lcdGloss)`} />
      ${O5(i?s:"  ",1003,1010,36,56,{on:o,off:L,weight:.2,slant:.05,glow:i?`${r}-led`:void 0},.32)}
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
      <text x=${1117} y=${1058} font-size="17" fill=${i?o:n}>%</text>
      <text x=${970} y=${1090} font-size="10" letter-spacing="0.4" fill=${i&&H.mode==="auto"?a:n}>AUTO</text>
      ${["LOW","MED","HIGH"].map((m,A)=>{let v=1015+A*38,u=i&&H.mode!=="auto"&&A<l;return g`<rect x=${v} y=${1076} width="26" height="3.4" rx="1.2" fill=${u?a:n} />
          <text x=${v} y=${1090} font-size="10" fill=${u?a:n}>${m}</text>`})}
    </g>`}function Fe(H){let r=_.lt,e=_.lt+x3.w,{ledge:t,floor:C,r:V,floorBand:i}=x3,o=_.top,L="#173563",a=H==="right"?`translate(${_.lt+_.rt} 0) scale(-1 1)`:void 0;return g`<g transform=${a??b}>
    <!-- the finger slot under the lid's edge -->
    <rect x=${r} y=${o} width=${x3.w+4} height=${t-o} fill="#29579f" fill-opacity="0.42" />
    ${[.3,.55,.8].map(n=>g`<path d=${`M${r+x3.w*n} ${o+4} V${t-4}`} stroke=${L} stroke-opacity="0.22" stroke-width="3" />`)}
    <!-- the pocket -->
    <path d=${`M${r} ${t} H${e} V${C-V} Q${e} ${C} ${e-V} ${C} H${r} Z`} fill="#3a6db7" fill-opacity="0.42" />
    <!-- its floor, seen from just above -->
    <path d=${`M${r} ${C-i} H${e-3} Q${e-2} ${C-2} ${e-V} ${C} H${r} Z`} fill="#a9c7ec" fill-opacity="0.4" />
    <!-- a far edge of the moulding, faint through two walls -->
    <path d=${`M${e-18} ${t+12} L${r+26} ${C-i-6}`} stroke="#1d4486" stroke-opacity="0.22" stroke-width="3" />
    <!-- ledge, inner wall and floor edges -->
    <path d=${`M${r} ${t} H${e}`} stroke="#1d4486" stroke-opacity="0.55" stroke-width="3" />
    <path d=${`M${e} ${o} V${C-V} Q${e} ${C} ${e-V} ${C} H${r}`} fill="none" stroke=${L} stroke-opacity="0.75" stroke-width="5" />
    <!-- light caught just inside the inner wall -->
    <path d=${`M${e-8} ${t+8} V${C-V-6}`} stroke="#e6f0fb" stroke-opacity="0.45" stroke-width="3" />
  </g>`}function bV(){let{cx:H,rx:r,rim:e,crown:t,spoutAt:C,spoutH:V}=T5,i=[],o=60;for(let L=0;L<=o;L++){let a=-1+2*L/o,n=e-(e-t)*Math.pow(Math.max(0,1-Math.pow(Math.abs(a),2.6)),1/1.8),s=Math.min(1,Math.max(0,(.33-Math.abs(a-C))/.14));n-=V*s*s*(3-2*s),i.push(`${(H+a*(r+1.5)).toFixed(1)} ${n.toFixed(1)}`)}return`M${i.join(" L")}`}function ZV(H){let r=m=>`url(#${H}-${m})`,{cx:e,rx:t,ry:C,base:V,rim:i,crown:o,spoutAt:L,spoutH:a}=T5,n=e-t,s=e+t,M=e+L*t,l=o-a,d=bV();return g`
    <!-- soft shadow on the lid around the cap -->
    <ellipse cx=${e} cy=${V+1} rx=${t+10} ry=${C+4} fill="#000" opacity="0.14" filter=${r("soft")} />
    <!-- skirt -->
    <path d=${`M${n} ${i} V${V} A${t} ${C} 0 0 0 ${s} ${V} V${i} A${t} ${C} 0 0 1 ${n} ${i} Z`} fill=${r("nozSkirt")} />
    <path d=${`M${n+1} ${V} A${t} ${C} 0 0 0 ${s-1} ${V}`} fill="none" stroke="#7f8995" stroke-opacity="0.6" stroke-width="2" />
    <!-- shadow the dome's lip throws on the top of the skirt -->
    <path d=${`M${n} ${i+1} A${t} ${C} 0 0 0 ${s} ${i+1} V${i+6} A${t} ${C} 0 0 1 ${n} ${i+6} Z`} fill="#000" opacity="0.07" />
    <!-- dome and spout -->
    <path d=${`${d} L${s} ${i} A${t} ${C} 0 0 1 ${n} ${i} Z`} fill=${r("nozzle")} />
    <path d=${d} fill="none" stroke="#aab3bd" stroke-opacity="0.7" stroke-width="1.5" />
    <ellipse cx=${e-.32*t} cy=${o+8} rx=${.4*t} ry="5.5" fill="#fff" opacity="0.8" />
    <!-- groove between dome and skirt -->
    <path d=${`M${n} ${i} A${t} ${C} 0 0 0 ${s} ${i}`} fill="none" stroke="#97a1ac" stroke-width="2" />
    <path d=${`M${n+3} ${i+2.4} A${t-3} ${C} 0 0 0 ${s-3} ${i+2.4}`} fill="none" stroke="#fff" stroke-opacity="0.9" stroke-width="1.4" />
    <!-- the curved mist slot on top of the spout, just showing over its front lip -->
    <path d=${`M${M-17} ${l+2.6} Q${M} ${l-.2} ${M+17} ${l+1.8} Q${M} ${l+3.6} ${M-17} ${l+2.6} Z`} fill="#3a424c" />
    <path d=${`M${M-21} ${l+4.4} Q${M} ${l+1.6} ${M+21} ${l+3.6}`} fill="none" stroke="#fff" stroke-width="1.5" />`}function We(H,r){let e=l=>`${r}-${l}`,t=l=>`url(#${e(l)})`,C=H.tankLifted?-95:0,V=ze(H.waterLevel),i=H.nightLight,o="#ffe2b0",L=H.misting,a=`M${_.lt} ${_.top} L${_.rt} ${_.top} L${_.rb} ${_.bot} L${_.lb} ${_.bot} Z`,n=`M${z.lt} ${z.top+6} Q${z.lt} ${z.top} ${z.lt+8} ${z.top} H${z.rt-8} Q${z.rt} ${z.top} ${z.rt} ${z.top+6}
    L${z.rb} ${z.bot-30} Q${z.rb-2} ${z.bot} ${z.rb-32} ${z.bot} H${z.lb+32} Q${z.lb+2} ${z.bot} ${z.lb} ${z.bot-30} Z`,s=`M${Y.tl} ${Y.top} L${Y.tr} ${Y.top} L${Y.br} ${Y.bot} L${Y.bl} ${Y.bot} Z`,M=g`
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
    <rect x=${z.lt+60} y=${z.top-6} width=${z.rt-z.lt-120} height="8" rx="4" fill=${o}
      opacity=${i*.9} style="transition: opacity .6s" />
    ${U7(898,1012,xV,!1)} ${U7(898,1078,gV,!0)}
    ${U7(1209,1011,fV,!0)} ${U7(1209,1077,A3,!1)}
    ${yV(H,r)}

    <!-- TANK, LID and NOZZLE (lift off together) -->
    <g transform="translate(0 ${C})" style="transition: transform .6s cubic-bezier(.3,.7,.2,1)">
      ${H.tankLifted?g`<rect x=${_.lb+20} y=${_.bot} width=${_.rb-_.lb-40} height=${-C} fill="#000" opacity="0.16" filter=${t("soft")} />`:null}
      <g clip-path=${t("tankClip")}>
        <!-- see-through blue plastic (back wall), deeper under the lid -->
        ${H.dark?g`<rect x=${_.lt} y=${_.top} width=${_.rt-_.lt} height=${_.bot-_.top} fill="#9fb4d2" opacity="0.2" />`:null}
        <rect x=${_.lt} y=${_.top} width=${_.rt-_.lt} height=${_.bot-_.top} fill=${t("tankBody")} />
        <rect x=${_.lt} y=${_.top} width=${_.rt-_.lt} height=${_.bot-_.top} fill=${t("tankEdge")} />

        <!-- under the lid: the rim, and the stepped collar the mist tube hangs from (the nozzle sits right above it) -->
        <rect x=${_.lt} y=${_.top} width=${_.rt-_.lt} height="18" fill="#22477f" opacity="0.8" />
        <path d=${`M1022 236 H${_.rt-x3.w}`} stroke="#1d4486" stroke-opacity="0.3" stroke-width="3" />
        <path d="M806 228 H1022 V256 L1012 262 V278 L990 292 H845 L823 278 V262 L806 256 Z" fill=${t("collar")} />
        <path d="M806 230 H1022" stroke="#7da6de" stroke-width="3" />
        <path d="M823 262 H1012" stroke="#1d4486" stroke-opacity="0.6" stroke-width="3" />
        <!-- lift handles, one in each side wall -->
        ${Fe("left")} ${Fe("right")}

        <!-- mist tube: a tapered cylinder from the collar down into its socket -->
        <path d=${s} fill=${t("tube")} />
        <g clip-path=${t("tubeClip")} opacity=${L?1:0} style="transition: opacity 1s">
          <rect class="tube-mist" x=${Y.tl-10} y="0" width="180" height="200" fill=${t("tubeMist")} />
          <rect class="tube-mist d2" x=${Y.tl-10} y="0" width="180" height="200" fill=${t("tubeMist")} />
        </g>
        <path d=${`M${Y.tl+30} ${Y.top+4} L${Y.bl+24} ${Y.bot-8}`} stroke="#ffffff" stroke-opacity="0.32" stroke-width="10" stroke-linecap="round" />
        <path d=${`M${Y.tl+4} ${Y.top+2} L${Y.bl+3} ${Y.bot}`} stroke="#1d4486" stroke-opacity="0.45" stroke-width="4" />
        <path d=${`M${Y.tr-4} ${Y.top+2} L${Y.br-3} ${Y.bot}`} stroke="#1d4486" stroke-opacity="0.55" stroke-width="5" />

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
        <path d=${`M${Y.bl-1} 700 V752 Q${(Y.bl+Y.br)/2} 764 ${Y.br+1} 752 V700`} fill="#4a7fc6" opacity="0.38" />

        <!-- night-light lens: a small clear dome -->
        <ellipse cx="1040" cy="880" rx="36" ry="9" fill="#cfe1f5" />
        <path d="M1016 880 A24 26 0 0 1 1064 880 Z" fill=${t("dome")} />
        <ellipse cx="1031" cy="864" rx="7" ry="5" fill="#ffffff" opacity="0.85" />

        <!-- ribbed filter cap in its round recess -->
        <ellipse cx="1210" cy="834" rx="86" ry="22" fill="#a9c6ea" />
        <ellipse cx="1210" cy="834" rx="86" ry="22" fill="none" stroke="#eef5fd" stroke-width="4" />
        <ellipse cx="1210" cy="838" rx="70" ry="15" fill="#86a9d8" opacity="0.7" />
        <path d="M1152 752 Q1152 738 1166 738 H1252 Q1266 738 1266 752 V838 Q1209 852 1152 838 Z" fill=${t("frostCyl")} />
        ${Array.from({length:9},(l,d)=>{let m=1160+d*12.5,A=1-Math.abs((m-1209)/60);return g`<path d=${`M${m} 752 V836`} stroke="#7e9fcc" stroke-opacity=${(.25+.45*(1-A)).toFixed(2)} stroke-width="3.5" />`})}
        <ellipse cx="1209" cy="745" rx="52" ry="8" fill="#eef5fd" opacity="0.85" />

        <!-- water: tints everything below its surface -->
        ${H.waterLevel>0?g`<g>
              <rect x=${_.lt} y=${V} width=${_.rt-_.lt} height=${_.bot-V} fill=${t("water")} />
              <g class=${L?"wave":"wave still"}>
                <path d=${De(V,_.lt-240,_.rt+240)} fill="none" stroke="#f2f8ff" stroke-opacity="0.85" stroke-width="3" />
                <path d=${De(V+9,_.lt-240,_.rt+240)} fill="none" stroke="#123a7a" stroke-opacity="0.18" stroke-width="8" />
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
      <rect x=${y1.l} y=${y1.top} width=${y1.r-y1.l} height=${y1.face-y1.top+2} rx="5" fill=${t("lidTop")} />
      <rect x=${y1.l} y=${y1.face} width=${y1.r-y1.l} height=${y1.bot-y1.face} rx="6" fill=${t("lidFace")} />
      <path d=${`M${y1.l+4} ${y1.face+1} H${y1.r-4}`} stroke="#ffffff" stroke-width="3" />
      <path d=${`M${y1.l+2} ${y1.bot} H${y1.r-2}`} stroke="#25303d" stroke-opacity="0.55" stroke-width="5" />
      <!-- nozzle -->
      ${ZV(r)}
    </g>`;return x`<svg viewBox=${H.trace?`0 0 ${Re.w} ${Re.h}`:`0 0 ${q7[0]} ${q7[1]}`}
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
        <path d=${`M${_.lt} ${_.top} L${_.rt} ${_.top} L${_.rb} ${_.bot} L${_.lb} ${_.bot} Z`} />
      </clipPath>
      <clipPath id=${e("tubeClip")}><path d=${`M${Y.tl} ${Y.top} L${Y.tr} ${Y.top} L${Y.br} ${Y.bot} L${Y.bl} ${Y.bot} Z`} /></clipPath>
    </defs>
    ${H.trace?M:g`
        <!-- light the night light throws into the room -->
        <ellipse cx="200" cy="262" rx="210" ry="175" fill=${t("room")} opacity=${i*(H.dark?.7:.35)} style="transition: opacity .8s" />
        <g transform=${`translate(${Ee} ${Ie}) scale(${g3})`}>${M}</g>`}
  </svg>`}function De(H,r,e){let t=`M${r} ${H}`;for(let C=r;C<e;C+=110)t+=" q27.5 -5 55 0 t55 0";return t}var Ue=`
  .wave { animation: aa-wave 3.2s linear infinite; }
  .wave.still { animation-duration: 9s; }
  @keyframes aa-wave { from { transform: translateX(0); } to { transform: translateX(-110px); } }
  .tube-mist { animation: aa-rise 2.4s linear infinite; }
  .tube-mist.d2 { animation-delay: -1.2s; }
  @keyframes aa-rise { from { transform: translateY(760px); } to { transform: translateY(80px); } }
  .blink { animation: aa-blink 1s steps(2, start) infinite; }
  .blink-fast { animation: aa-blink .7s steps(2, start) infinite; }
  @keyframes aa-blink { to { opacity: 0.15; } }
`;function qe(){let H="demo_levoit_300s",r="bedroom_humidifier";return{platform:"vesync",device:K(H,"VeSync","Classic300S","Bedroom Humidifier",{sw_version:"1.0.07"}),entities:[{entity_id:`humidifier.${r}`,state:"on",attributes:{friendly_name:"Bedroom Humidifier",available_modes:["auto","normal","sleep"],min_humidity:30,max_humidity:80,current_humidity:41,humidity:50,mode:"auto",supported_features:1,device_class:"humidifier"},reg:{translation_key:"vesync"}},{entity_id:`number.${r}_mist_level`,state:"5",attributes:{friendly_name:"Bedroom Humidifier Mist level",min:1,max:9,step:1,mode:"slider"},reg:{translation_key:"mist_level"}},{entity_id:`select.${r}_night_light_level`,state:"off",attributes:{friendly_name:"Bedroom Humidifier Night light level",options:["bright","dim","off"]},reg:{translation_key:"night_light_level",entity_category:"config"}},{entity_id:`switch.${r}_display`,state:"on",attributes:{friendly_name:"Bedroom Humidifier Display"},reg:{translation_key:"display",entity_category:"config"}},{entity_id:`switch.${r}_auto_off`,state:"off",attributes:{friendly_name:"Bedroom Humidifier Auto Off"},reg:{translation_key:"auto_off_config",entity_category:"config"}},{entity_id:`binary_sensor.${r}_low_water`,state:"off",attributes:{friendly_name:"Bedroom Humidifier Low water",device_class:"problem"},reg:{translation_key:"water_lacks"}},{entity_id:`binary_sensor.${r}_water_tank_lifted`,state:"off",attributes:{friendly_name:"Bedroom Humidifier Water tank lifted",device_class:"problem"},reg:{translation_key:"water_tank_lifted"}},{entity_id:`sensor.${r}_humidity`,state:"41",attributes:{friendly_name:"Bedroom Humidifier Humidity",device_class:"humidity",unit_of_measurement:"%",state_class:"measurement"}}],service(e,t,C,V){let i=V.entity_id,o=`humidifier.${r}`;return t==="humidifier"?(C==="turn_on"?e.set(o,"on"):C==="turn_off"?e.set(o,"off"):C==="toggle"?e.set(o,e.get(o)?.state==="on"?"off":"on"):C==="set_mode"?(e.set(o,"on",{mode:V.mode}),V.mode==="sleep"?e.set(`switch.${r}_display`,"off"):e.set(`switch.${r}_display`,"on")):C==="set_humidity"&&e.set(o,void 0,{humidity:Number(V.humidity)}),!0):(t==="number"&&C==="set_value"&&e.set(i,String(V.value)),t==="select"&&C==="select_option"&&e.set(i,String(V.option)),t==="switch"&&e.set(i,C==="turn_on"?"on":C==="turn_off"||e.get(i)?.state==="on"?"off":"on"),!0)},tick(e,t){let C=e.get(`humidifier.${r}`);if(!C)return;let V=Number(C.attributes.current_humidity??41),i=Number(C.attributes.humidity??50),o=C.state==="on"&&e.get(`binary_sensor.${r}_low_water`)?.state!=="on",L=Number(e.get(`number.${r}_mist_level`)?.state??5),a=o?C.attributes.mode==="auto"?i:38+L*3:36,n=v0(V,a,o?.05+L*.012:.02,t);if(Math.round(n*10)!==Math.round(V*10)){let s=Math.round(n);e.set(`humidifier.${r}`,void 0,{current_humidity:Math.round(n*10)/10}),e.set(`sensor.${r}_humidity`,String(s))}}}}function b1(H,r,e){try{if(H?.entities&&H?.devices){let t=q1(H,r,e);if(t.length)return{device:t[0]}}}catch{}return{demo:!0}}var SV={off:0,dim:.5,bright:1},b3=class extends C1{constructor(){super(...arguments);this.primaryRole="humidifier";this.viewBox=q7;this.defaultName="Levoit Classic 300S";this.roleSpecs={humidifier:{domains:["humidifier"],keys:["vesync"],anyOfDomain:!0},mist_level:{domains:["number"],keys:["mist_level"],patterns:[/mist_level$/,/mist/]},night_light:{domains:["select","light","number"],keys:["night_light_level","night_light"],patterns:[/night_light/]},display:{domains:["switch"],keys:["display"],patterns:[/_display$/]},auto_off:{domains:["switch"],keys:["auto_off_config","automatic_stop"],patterns:[/auto_off|automatic_stop/]},water_lacks:{domains:["binary_sensor"],keys:["water_lacks"],patterns:[/low_water|water_lacks|lack/]},tank_lifted:{domains:["binary_sensor"],keys:["water_tank_lifted"],patterns:[/tank_lifted/]},humidity:{domains:["sensor"],deviceClasses:["humidity"],patterns:[/humidity$/]}}}static getConfigElement(){return document.createElement("levoit-classic-300s-card-editor")}static getStubConfig(e){return b1(e,["vesync"],t=>/classic ?300s|luh-a601s/.test(t.model)||/classic ?300s/.test(t.name))}getGridOptions(){return{columns:12,rows:"auto",min_columns:6}}demoFixture(){return qe()}uiMode(){let e=this.pending("mode",this.attr("humidifier","mode"));return e==="sleep"?"sleep":e==="auto"||e==="humidity"?"auto":"manual"}haModeFor(e){let t=this.attr("humidifier","available_modes")??["auto","normal","sleep"];return e==="manual"?t.includes("normal")?"normal":t.includes("manual")?"manual":"normal":e}current(){return this.num("humidifier","current_humidity")??this.num("humidity")}target(){return this.pending("target",this.num("humidifier","humidity"))}mistLevel(){let e=this.pending("mist",this.num("mist_level"));return Math.max(1,Math.min(9,Math.round(e??5)))}nightLevel(){let e=this.ent("night_light");if(!e)return 0;let t=e.entity_id.split(".")[0];if(t==="select")return SV[this.pending("night",e.state)]??0;if(t==="light")return e.state==="on"?Number(e.attributes.brightness??255)/255:0;let C=Number(this.pending("night",e.state));return Number.isFinite(C)?C/100:0}waterLow(){return this.isTrue("water_lacks")}tankLifted(){return this.isTrue("tank_lifted")}displayEnabled(){return this.ent("display")?this.pending("display",this.st("display"))==="on":!0}misting(){if(!this.pending("power",this.isOn())||this.waterLow()||this.tankLifted())return!1;if(this.uiMode()==="auto"){let e=this.current(),t=this.target();if(e!==void 0&&t!==void 0&&e>=t+1)return!1}return!0}effectiveLevel(){return this.uiMode()==="sleep"?2:this.mistLevel()}statusText(){let e=this.ent("humidifier");if(!e||e.state==="unavailable")return"Offline";if(!this.pending("power",this.isOn()))return"Off";if(this.tankLifted())return"Water tank removed";if(this.waterLow())return"Out of water";let t=this.uiMode(),C=this.target();return t==="auto"?this.misting()?`Auto \xB7 Humidifying to ${this.fmt(C)}%`:`Auto \xB7 Target ${this.fmt(C)}% reached`:t==="sleep"?"Sleep \xB7 Quiet mist, display off":`Manual \xB7 Mist level ${this.mistLevel()}`}alerts(){let e=[];return this.tankLifted()?e.push({icon:D2,text:"The water tank is off the base. Seat it to resume."}):this.waterLow()&&e.push({icon:D2,text:"Water tank is empty. Refill it to resume misting."}),e}stats(){let e=this.current(),t=this.uiMode(),C=this.pending("power",this.isOn());return[{key:"hum",icon:k5,label:"Humidity",value:this.fmt(e),unit:"%",entity:this.eid("humidity")??this.eid("humidifier")},{key:"mist",icon:$5,label:"Mist",value:C?t==="sleep"?"Quiet":String(this.mistLevel()):"Off",unit:C&&t!=="sleep"?"/9":void 0,sub:t==="auto"&&C?"Auto":void 0,entity:this.eid("mist_level")},{key:"water",icon:w5,label:"Water",value:this.tankLifted()?"Removed":this.waterLow()?"Empty":"OK",tone:this.tankLifted()||this.waterLow()?"warn":"good",entity:this.eid("water_lacks")}]}view(){let e=this.pending("power",this.isOn()),t=this.pending("showTarget",!1),C=this.uiMode();return{on:e,displayOn:e&&this.displayEnabled()&&C!=="sleep",displayValue:t?this.target():this.current(),displayBlink:t,mode:C,mistLevel:this.effectiveLevel(),misting:this.misting(),nightLight:this.nightLevel(),waterLow:this.waterLow(),tankLifted:this.tankLifted(),wifi:this.has("humidifier"),waterLevel:this.waterLow()?.05:.68,dark:this.dark}}renderStage(){return We(this.view(),this.uid)}renderOverlay(){let e=this.current(),t=this.target();return e===void 0?b:x`<div class="hero left">
      <div class="big">${this.fmt(e)}<span class="u">%</span></div>
      <div class="cap">Relative humidity</div>
      ${t!==void 0?x`<div class="cap2">Target ${this.fmt(t)}%</div>`:b}
    </div>`}syncEffects(e){let t=this.view(),C=t.mistLevel;if(t.misting){let V=t.dark,i=V?"236,244,252":"128,150,180";e.set("jet",{kind:"puff",x:y3.x,y:y3.y-1,spreadX:3.5,spreadY:1,rate:10+C*3,angle:j7,cone:.12,speed:[40+C*6,58+C*8],life:[.7,1.1],size:[3.5,9+C*.6],alpha:V?.12+C*.008:.16+C*.01,color:i,drag:1.1,turbulence:4,fadeIn:.1});let o=Math.cos(j7),L=14+C*1.5;e.set("mist",{kind:"puff",x:y3.x+o*L,y:y3.y-L,spreadX:6,spreadY:4,rate:4+C*2.2,angle:(j7-Math.PI/2)/2,cone:.35,speed:[14+C*2.5,26+C*3.5],life:[2.4,3.4+C*.15],size:[9,26+C*2.4],alpha:V?.07+C*.007:.09+C*.009,color:i,drag:.45,gravity:[0,3],turbulence:13,fadeIn:.2});let a=Ge(t.waterLevel);e.set("bubbles",{kind:"dot",x:250,y:P5.y+P5.h-6,spreadX:10,rate:.6+C*.18,angle:-Math.PI/2,cone:.15,speed:[22,40],life:[2.5,4],size:[1.1,1.7],alpha:.75,color:"235,245,255",turbulence:4,clip:[P5.x,a+2,P5.w,P5.y+P5.h-a-2]})}else e.set("jet",null),e.set("mist",null),e.set("bubbles",null)}renderControls(){let e=this.pending("power",this.isOn()),t=this.uiMode(),C=this.attr("humidifier","available_modes")??["auto","normal","sleep"],V=[{value:"auto",label:"Auto",icon:Z5},{value:"sleep",label:"Sleep",icon:f3},{value:"manual",label:"Manual",icon:K9}].filter(l=>l.value==="manual"?C.includes("normal")||C.includes("manual"):C.includes(l.value)),i=this.num("humidifier","min_humidity")??30,o=this.num("humidifier","max_humidity")??80,L=this.target(),a=this.nightLevel(),n=a>=1?"Bright":a>0?"Dim":"Off",s=this.displayEnabled(),M=this.st("auto_off")==="on";return x`
      <aa-segmented
        .options=${V}
        .value=${e?t:""}
        label="Mode"
        @value-changed=${l=>this.setMode(l.detail.value)}
      ></aa-segmented>
      <div class="row">
        <div class="row-head"><span>Target humidity${t==="auto"?"":" \xB7 used in Auto"}</span><span class="val">${this.fmt(L)}%</span></div>
        <aa-slider
          novalue
          label="Target humidity"
          unit="%"
          .min=${i}
          .max=${o}
          .step=${1}
          .value=${L??50}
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
          </div>`:b}
      <div class="chips">
        ${this.ent("night_light")?x`<button class="chip ${a>0?"on":""}" @click=${()=>this.cycleNight()} title="Night light">
              ${B(a>0?c3:P9)} Night light
              <span class="state">${n}</span>
            </button>`:b}
        ${this.ent("display")?x`<button
              class="chip ${s?"on":""}"
              ?disabled=${t==="sleep"&&e}
              title=${t==="sleep"&&e?"The display stays off in Sleep mode":"Display"}
              @click=${()=>this.toggleSwitch("display","display",s)}
            >
              ${B(B9)} Display <span class="state">${s?"On":"Off"}</span>
            </button>`:b}
        ${this.ent("auto_off")?x`<button
              class="chip ${M?"on":""}"
              title="Turn off automatically once the target humidity is reached"
              @click=${()=>this.toggleSwitch("auto_off","autooff",M)}
            >
              ${B(h3)} Auto off <span class="state">${M?"On":"Off"}</span>
            </button>`:b}
      </div>
    `}setMode(e){let t=this.eid("humidifier");if(!t)return;let C=this.haModeFor(e);this.setPending("mode",C),this.setPending("power",!0),this.call("humidifier","set_mode",{entity_id:t,mode:C})}setTarget(e){let t=this.eid("humidifier");t&&(this.setPending("target",e,2e5),this.setPending("showTarget",!0,4e3),this.call("humidifier","set_humidity",{entity_id:t,humidity:e}))}setMist(e){let t=this.eid("mist_level");t&&(this.setPending("mist",e),this.call("number","set_value",{entity_id:t,value:e}))}cycleNight(){let e=this.ent("night_light");if(!e)return;let t=e.entity_id.split(".")[0],C=this.nightLevel();if(t==="select"){let V=e.attributes.options??["bright","dim","off"],i=C===0?"dim":C<1?"bright":"off",o=V.includes(i)?i:V[0];this.setPending("night",o),this.call("select","select_option",{entity_id:e.entity_id,option:o})}else if(t==="light")C===0?this.call("light","turn_on",{entity_id:e.entity_id,brightness_pct:50}):C<1?this.call("light","turn_on",{entity_id:e.entity_id,brightness_pct:100}):this.call("light","turn_off",{entity_id:e.entity_id});else{let V=C===0?50:C<1?100:0;this.setPending("night",String(V)),this.call("number","set_value",{entity_id:e.entity_id,value:V})}}toggleSwitch(e,t,C){let V=this.eid(e);V&&(this.setPending(t,C?"off":"on"),this.call("switch",C?"turn_off":"turn_on",{entity_id:V}))}};b3.styles=[r1,n1,E`${g1(Ue)}`,E`:host { --aa-accent: #3d8bfd; }`];var Qe={w:500,h:700},f0=[400,460],S3=.53,tt=250-247.5*S3,Ct=432-666*S3,B5=(H,r)=>({x:tt+H*S3,y:Ct+r*S3}),R={l:55,r:440,top:72,bot:640},s1={back:26,corner:62,front:72},je=388,X={x:233,y:456,w:12,h:126},R5=(R.l+R.r)/2,Ke=B5(R.l+50,52),_V=B5(R.r-50,52),E2={x0:Ke.x,x1:_V.x,y:Ke.y},K7=B5(X.x,X.y),Ye=B5(X.x+X.w,X.y+X.h),h2={x:K7.x,y:K7.y,w:Ye.x-K7.x,h:Ye.y-K7.y},Xe=B5(R.l,R.top),Je=B5(R.r,R.bot),t6={x0:Xe.x,x1:Je.x,top:Xe.y,bottom:Je.y},Y7=(()=>{let H=B5(R.r-6,600);return`M${H.x} ${H.y} C${H.x+22} ${H.y} ${H.x+26} ${H.y+26} ${H.x+40} ${H.y+32} S ${H.x+60} ${H.y+38} ${f0[0]+10} ${H.y+38}`})(),A2={auto:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm-2.2 12.5L12 8l2.2 7.5M10.4 13.4h3.2",laundry:"M8 4l-4 3 2 3 2-1v11h8V9l2 1 2-3-4-3h-2a2 2 0 0 1-4 0z",plug:"M9 3v5M15 3v5M7 8h10v3a5 5 0 0 1-10 0zM12 16v5",wifi:"M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0M12 19.5v.1",bucket:"M6 6h12l-1.4 13H7.4zM5 6h14M9 3h6",defrost:"M12 3s-5 6-5 10a5 5 0 0 0 10 0c0-4-5-10-5-10zM10 13h4M12 11v4",timer:"M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z",lock:"M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5z",pump:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",fan:"M12 12m-2 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0M12 10C11 5 7 4 6 7s3 4 6 5M14 12c5-1 6 3 3 4s-4-3-5-6M10.3 13.2c-2 4.6 1 7.4 3 5.4s-1-4-3.3-5.4",mode:"M7 17V7l5 6 5-6v10",minus:"M7 12h10",power:"M12 4v8M8 6.5a7 7 0 1 0 8 0",plus:"M7 12h10M12 7v10"};function u2(H,r,e,t,C,V=""){let i=t/24;return g`<g class=${V} transform="translate(${r-t/2} ${e-t/2}) scale(${i})">
    <path d=${H} fill="none" stroke=${C} stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" />
  </g>`}function wV(H,r){let e=H.on,t="#f2f8ff",C="rgba(70,76,86,0.22)",V="#ff4d4f",i=s=>e&&s?t:C,o=H.mode==="low"?1:H.mode==="medium"?2:H.mode==="high"?3:0,L=H.displayValue===void 0?"--":String(Math.max(0,Math.min(99,Math.round(H.displayValue)))).padStart(2," "),a=18,n=e?`url(#${r}-led)`:void 0;return g`
    <rect x="0" y="0" width="380" height="60" rx="4" fill=${`url(#${r}-panel)`} />
    <g filter=${n??""}>
      ${[1,2,3].map((s,M)=>g`<g fill=${i(o===s||H.mode==="dryer"&&s===3)}>
          ${Array.from({length:s},(l,d)=>g`<rect x=${70+M*14+d*3-(s-1)*1.5} y=${a-5} width="1.6" height="10" rx="0.6" />`)}
        </g>`)}
      ${u2(A2.auto,122,a,10,i(H.mode==="auto"))}
      ${u2(A2.laundry,138,a,10,i(H.mode==="dryer"))}
      ${u2(A2.plug,154,a,10,i(!0))}
      <g class=${H.displayBlink&&e?"blink":""}>
        ${O5(e?L:"  ",170,a-10,11,20,{on:t,off:"rgba(70,76,86,0.08)",weight:.2,slant:.06},.3)}
      </g>
      <text x="200" y=${a+9} font-size="6" font-family="Helvetica, Arial, sans-serif" font-weight="700" fill=${i(!0)}>%</text>
      ${u2(A2.wifi,218,a,10,i(H.wifi))}
      ${u2(A2.bucket,234,a,10,e&&H.bucketFull?V:C,H.bucketFull&&e?"blink-slow":"")}
      ${u2(A2.defrost,250,a,10,C)}
      ${u2(A2.timer,266,a,10,C)}
      ${u2(A2.lock,282,a,10,C)}
      ${u2(A2.pump,298,a,10,e&&H.pump?H.pumpFault?V:t:C,H.pumpFault&&e?"blink-slow":"")}
    </g>
    ${[["fan",92],["mode",124],["minus",156],["power",190],["plus",224],["timer",256],["lock",288]].map(([s,M])=>g`<g>
        <circle cx=${M} cy="44" r="8.5" fill="none" stroke="rgba(70,76,86,0.42)" stroke-width="1" />
        ${u2(A2[s],Number(M),44,10,"rgba(70,76,86,0.6)")}
      </g>`)}
  `}var X7=2*s1.front-s1.corner;function Z3(H,r=0,e=1,t=12){let C=R.l+14+10*H,V=R.r-14-10*H,i=s1.corner-2-(s1.corner-s1.back-6)*H,o=(s1.front-s1.corner)*(1-H)+1.5*H,L=[];for(let a=0;a<=t;a++){let n=r+(e-r)*a/t;L.push([C+(V-C)*n,i+4*o*n*(1-n)])}return L}var et=H=>H.map(([r,e],t)=>`${t?"L":"M"}${r.toFixed(1)} ${e.toFixed(2)}`).join(""),kV=Array.from({length:9},(H,r)=>.05+.71*Math.pow(r/8,1.12)),t5={t0:.18,t1:.52,u0:.17,u1:.83};function rt(H,r){let e=M=>`${r}-${M}`,t=M=>`url(#${e(M)})`,C=Math.max(0,Math.min(1,H.bucketFull?1:H.bucket)),V=X.y+X.h*(1-C),i=`M${R.l} ${s1.corner} Q${R5} ${X7} ${R.r} ${s1.corner}
    V${R.bot-24} Q${R.r} ${R.bot} ${R.r-26} ${R.bot} H${R.l+26} Q${R.l} ${R.bot} ${R.l} ${R.bot-24} Z`,o=`M${R.l} ${s1.corner} C${R.l} ${s1.back+16} ${R.l+7} ${s1.back} ${R.l+32} ${s1.back}
    H${R.r-32} C${R.r-7} ${s1.back} ${R.r} ${s1.back+16} ${R.r} ${s1.corner} Q${R5} ${X7} ${R.l} ${s1.corner} Z`,L=Z3(t5.t0,t5.u0,t5.u1),a=Z3(t5.t1,t5.u0+.01,t5.u1-.01),n=`${et(L)}L${a.slice().reverse().map(([M,l])=>`${M.toFixed(1)} ${l.toFixed(2)}`).join("L")}Z`,s=g`
    <ellipse cx=${R5} cy=${R.bot+18} rx="250" ry="18" fill=${t("shadow")} />
    <!-- casters -->
    ${[118,377].map(M=>g`<g>
        <rect x=${M-26} y=${R.bot-8} width="52" height="20" rx="5" fill="#26292d" />
        <rect x=${M-18} y=${R.bot+6} width="36" height="17" rx="7" fill="#1b1d20" />
        <rect x=${M-14} y=${R.bot+8} width="14" height="4" rx="2" fill="#4f555d" opacity="0.7" />
      </g>`)}

    <!-- front shell -->
    <path d=${i} fill=${t("bodyH")} />
    <path d=${i} fill=${t("bodyV")} />
    <!-- handle recesses glimpsed at the sides -->
    <path d=${`M${R.l+1.5} 118 v62`} stroke="#9aa1a9" stroke-width="3.5" stroke-linecap="round" opacity="0.65" />
    <path d=${`M${R.r-1.5} 118 v62`} stroke="#8d949c" stroke-width="3.5" stroke-linecap="round" opacity="0.75" />
    <!-- logo -->
    <text x=${R5-8} y="151" text-anchor="middle" font-family="'Avenir Next','Futura','Montserrat','Helvetica Neue',Arial,sans-serif"
      font-size="14.5" font-weight="500" fill="#6b6f75" letter-spacing="0.3">GoveeLife</text>

    <!-- bucket: seam, darker lower edge, level window and caution label -->
    <path d=${`M${R.l+1} ${je} H${R.r-1}`} stroke="#000" stroke-opacity="0.2" stroke-width="1.6" />
    <path d=${`M${R.l+2} ${je+2} H${R.r-2}`} stroke="#ffffff" stroke-opacity="0.95" stroke-width="1.6" />
    <path d=${`M${R.l+30} ${R.bot-2} H${R.r-30}`} stroke="#000" stroke-opacity="0.12" stroke-width="4" stroke-linecap="round" />
    <g>
      <rect x=${X.x-2.5} y=${X.y-2.5} width=${X.w+5} height=${X.h+5} rx="8" fill="#e8eaed" />
      <rect x=${X.x} y=${X.y} width=${X.w} height=${X.h} rx="6" fill=${t("win")} />
      <g clip-path=${t("winClip")}>
        <rect x=${X.x} y=${V} width=${X.w} height=${X.y+X.h-V} fill=${t("water")} style="transition: y 1.5s ease, height 1.5s ease" />
        <rect x=${X.x} y=${V} width=${X.w} height="2" fill="#e6f3ff" opacity="0.9" />
      </g>
      <rect x=${X.x+2} y=${X.y+6} width="2.4" height=${X.h-12} rx="1.2" fill="#fff" opacity="0.35" />
    </g>
    <g opacity="0.8">
      <text x="326" y="459" font-family="Helvetica, Arial, sans-serif" font-size="5.2" font-weight="700" fill="#4b4f55">Caution</text>
      ${[0,1,2,3].map(M=>g`<rect x="326" y=${463+M*4} width=${M===3?34:58} height="1.6" fill="#8b9096" />`)}
    </g>

    <!-- top, seen from just above: louvered outlet nearest, vent opening under it, touch panel at the back -->
    <path d=${o} fill=${t("top")} />
    <g clip-path=${t("topClip")}>
      <path d=${n} fill="#7d858f" opacity="0.2" />
      ${[.3,.44,.56,.7].map(M=>{let l=Z3(t5.t0,M,M,1)[0],d=Z3(t5.t1,M,M,1)[0];return g`<path d=${`M${l[0].toFixed(1)} ${l[1].toFixed(2)}L${d[0].toFixed(1)} ${d[1].toFixed(2)}`} stroke="#fbfcfd" stroke-width="1.1" opacity="0.9" />`})}
      ${kV.map(M=>g`<path d=${et(Z3(M))} fill="none" stroke="#aeb5be" stroke-opacity=${(.75-.3*M).toFixed(2)} stroke-width="1.1" />`)}
      <!-- touch panel along the back edge, foreshortened -->
      <g transform=${`translate(${R5-190*.56} ${s1.back+4}) scale(0.56 ${9/60})`}>${wV(H,r)}</g>
    </g>
    <path d=${o} fill="none" stroke="#ffffff" stroke-width="1.2" />
    <!-- crease where the top rolls over into the front -->
    <path d=${`M${R.l+2} ${s1.corner} Q${R5} ${X7} ${R.r-2} ${s1.corner}`} fill="none" stroke="#a9b2bf" stroke-opacity="0.75" stroke-width="1.6" />
    <path d=${`M${R.l+4} ${s1.corner+2.6} Q${R5} ${X7+2.6} ${R.r-4} ${s1.corner+2.6}`} fill="none" stroke="#ffffff" stroke-width="3" />
  `;return x`<svg viewBox=${H.trace?`0 0 ${Qe.w} ${Qe.h}`:`0 0 ${f0[0]} ${f0[1]}`}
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
      <clipPath id=${e("winClip")}><rect x=${X.x} y=${X.y} width=${X.w} height=${X.h} rx="6" /></clipPath>
    </defs>
    ${H.trace?s:g`
        ${H.pump?g`<g>
              <path d=${Y7} fill="none" stroke="#000" stroke-opacity="0.18" stroke-width="7" transform="translate(0 4)" />
              <path d=${Y7} fill="none" stroke="#d7dde4" stroke-width="6" stroke-linecap="round" />
              <path d=${Y7} fill="none" stroke="#fff" stroke-opacity="0.8" stroke-width="1.4" transform="translate(0 -1.5)" />
              <path class=${H.pumping?"hose-flow":"hose-flow idle"} d=${Y7} fill="none" stroke="#5aa9ff"
                stroke-width="3.2" stroke-linecap="round" stroke-dasharray="14 60" opacity=${H.pumping?.9:0} />
            </g>`:null}
        <g transform=${`translate(${tt} ${Ct}) scale(${S3})`}>${s}</g>`}
  </svg>`}var Ht=`
  .hose-flow { animation: aa-hose 1.6s linear infinite; }
  .hose-flow.idle { animation: none; }
  @keyframes aa-hose { from { stroke-dashoffset: 74; } to { stroke-dashoffset: 0; } }
  .blink { animation: aa-blink 1s steps(2, start) infinite; }
  .blink-slow { animation: aa-blink 1.6s steps(2, start) infinite; }
  @keyframes aa-blink { to { opacity: 0.2; } }
`;function Vt(){let H="demo_govee_h7152",r="basement_dehumidifier",e=0;return{platform:"govee",device:K(H,"Govee","H7152","Basement Dehumidifier"),entities:[{entity_id:`humidifier.${r}`,state:"on",attributes:{friendly_name:"Basement Dehumidifier",device_class:"dehumidifier",available_modes:["low","medium","high","auto","dryer"],min_humidity:30,max_humidity:80,humidity:45,mode:"auto",supported_features:1},reg:{translation_key:"govee_humidifier"}},{entity_id:`sensor.${r}_humidity`,state:"58.4",attributes:{friendly_name:"Basement Dehumidifier Humidity",device_class:"humidity",unit_of_measurement:"%",state_class:"measurement"},reg:{translation_key:"sensor_humidity"}},{entity_id:`sensor.${r}_temperature`,state:"64.2",attributes:{friendly_name:"Basement Dehumidifier Temperature",device_class:"temperature",unit_of_measurement:"\xB0F",state_class:"measurement"},reg:{translation_key:"sensor_temperature"}},{entity_id:`sensor.${r}_mode`,state:"pump",attributes:{friendly_name:"Basement Dehumidifier Mode",device_class:"enum",options:["pump","tank"]},reg:{translation_key:"govee_dehumidifier_mode"}},{entity_id:`binary_sensor.${r}_pump_state`,state:"off",attributes:{friendly_name:"Basement Dehumidifier Pump state",device_class:"problem"},reg:{translation_key:"govee_pump_state"}},{entity_id:`binary_sensor.${r}_water_tank_full`,state:"off",attributes:{friendly_name:"Basement Dehumidifier Water tank full",device_class:"problem"},reg:{translation_key:"govee_water_full"}},{entity_id:`button.${r}_clear_water_alert`,state:"unknown",attributes:{friendly_name:"Basement Dehumidifier Clear water alert"},reg:{translation_key:"clear_water_full"}},{entity_id:`binary_sensor.${r}_connectivity`,state:"on",attributes:{friendly_name:"Basement Dehumidifier Connectivity",device_class:"connectivity"},reg:{translation_key:"device_connectivity",entity_category:"diagnostic"}},{entity_id:`sensor.${r}_power`,state:"512",attributes:{friendly_name:"Basement Dehumidifier Power",device_class:"power",unit_of_measurement:"W",state_class:"measurement"},reg:{device_id:"demo_plug"}},{entity_id:`sensor.${r}_energy`,state:"412.7",attributes:{friendly_name:"Basement Dehumidifier Energy",device_class:"energy",unit_of_measurement:"kWh",state_class:"total_increasing"},reg:{device_id:"demo_plug"}}],service(t,C,V,i){let o=`humidifier.${r}`;return C==="humidifier"&&(V==="turn_on"?t.set(o,"on"):V==="turn_off"?t.set(o,"off"):V==="toggle"?t.set(o,t.get(o)?.state==="on"?"off":"on"):V==="set_mode"?t.set(o,"on",{mode:i.mode}):V==="set_humidity"&&t.set(o,void 0,{humidity:Number(i.humidity)})),C==="button"&&V==="press"&&(t.set(`binary_sensor.${r}_water_tank_full`,"off"),t.set(i.entity_id,new Date().toISOString())),!0},tick(t,C){let V=t.get(`humidifier.${r}`);if(!V)return;let i=t.get(`binary_sensor.${r}_water_tank_full`)?.state==="on",o=Number(t.get(`sensor.${r}_humidity`)?.state??58),L=Number(V.attributes.humidity??45),a=V.attributes.mode,n=V.state==="on"&&!i&&(a!=="auto"||o>L),s=a==="low"?.6:a==="high"||a==="dryer"?1.4:1,M=v0(o,n?30:64,n?.06*s:.03,C);Math.abs(M-o)>=.1&&t.set(`sensor.${r}_humidity`,M.toFixed(1));let l=V.state!=="on"?.8:n?480+s*40+Math.random()*20:46;t.set(`sensor.${r}_power`,l.toFixed(0)),e+=C,e>3600&&(e=0)}}}var C6={low:"M5 16h2V8H5zm0 0",medium:"M4 16h2V8H4zm5 0h2V8H9z",high:"M3 16h2V8H3zm5 0h2V8H8zm5 0h2V8h-2z"},_3=class extends C1{constructor(){super(...arguments);this.primaryRole="humidifier";this.viewBox=f0;this.defaultName="Govee H7152 Dehumidifier";this.roleSpecs={humidifier:{domains:["humidifier"],keys:["govee_humidifier"],anyOfDomain:!0},humidity:{domains:["sensor"],keys:["sensor_humidity"],deviceClasses:["humidity"],patterns:[/humidity$/]},temperature:{domains:["sensor"],keys:["sensor_temperature"],deviceClasses:["temperature"]},drain_mode:{domains:["sensor"],keys:["govee_dehumidifier_mode","drain_mode"],filter:e=>!e.state?.attributes.options||e.state.attributes.options.includes("pump")},pump_fault:{domains:["binary_sensor"],keys:["govee_pump_state","pump_fault"],patterns:[/pump_(state|fault)$/]},water_full:{domains:["binary_sensor"],keys:["govee_water_full","water_full"],patterns:[/water_(tank_)?full/]},water_latch:{domains:["binary_sensor"],keys:["govee_water_full"],patterns:[/water_tank_full$/],shared:!0},clear_alert:{domains:["button"],keys:["clear_water_full"],patterns:[/clear_water/]},connectivity:{domains:["binary_sensor"],keys:["device_connectivity"],deviceClasses:["connectivity"]},power:{domains:["sensor"],deviceClasses:["power"],units:["W"],patterns:[/_power$/],nearby:!0},energy:{domains:["sensor"],deviceClasses:["energy"],units:["kWh"],patterns:[/_energy$/],nearby:!0}}}static getConfigElement(){return document.createElement("govee-h7152-card-editor")}static getStubConfig(e){return b1(e,["govee","goveelife","mqtt"],t=>t.model.includes("h7152")||t.model.includes("h715"))}demoFixture(){return Vt()}mode(){return String(this.pending("mode",this.attr("humidifier","mode")??"auto")).toLowerCase()}target(){return this.pending("target",this.num("humidifier","humidity"))}current(){return this.num("humidity")??this.num("humidifier","current_humidity")}full(){return this.isTrue("water_full")}latched(){return this.isTrue("water_latch")}flaggedFor(){let e=this.latched()?this.ent("water_latch"):this.full()?this.ent("water_full"):void 0;if(!e)return;let t=[Date.parse(String(e.attributes.changed_at??"")),Date.parse(e.last_changed)].filter(o=>Number.isFinite(o));if(!t.length)return;let C=Date.now()-Math.min(...t),V=Math.floor(C/864e5);if(V>=1)return`${V} day${V===1?"":"s"}`;let i=Math.floor(C/36e5);return i>=1?`${i} h`:"under an hour"}pumpMode(){return this.st("drain_mode")==="pump"}compressor(){if(!this.pending("power",this.isOn())||this.full())return!1;let t=this.num("power");if(t!==void 0)return t>=(this._config?.compressor_watts??150);if(this.mode()==="auto"){let C=this.current(),V=this.target();if(C!==void 0&&V!==void 0&&C<=V)return!1}return!0}fanLevel(){if(!this.pending("power",this.isOn()))return 0;let e=this.mode();return e==="low"?1:e==="medium"?2:e==="high"||e==="dryer"?3:this.compressor()?2:this.num("power")!==void 0&&(this.num("power")??0)>15?1:0}statusText(){let e=this.ent("humidifier");if(!e||e.state==="unavailable")return"Offline";if(!this.pending("power",this.isOn()))return"Off";if(this.full()){let o=this.flaggedFor();return`Bucket full${o?` for ${o}`:""} \xB7 stopped`}let t=this.mode(),C=this.target(),V=this.compressor();return t==="auto"?V?`Auto \xB7 Drying to ${this.fmt(C)}%`:`Auto \xB7 ${this.fmt(C)}% reached, idle`:t==="dryer"?"Laundry drying \xB7 High speed":`Continuous \xB7 ${t==="low"?"Low":t==="medium"?"Medium":"High"} speed`}alerts(){let e=[],t=this.flaggedFor(),C=t?` Flagged ${t} ago.`:"";return this.full()?e.push({icon:D2,text:this.pumpMode()?`Bucket full or removed.${C} Check the drain hose and pump.`:`Bucket full or removed.${C} Empty it, then clear the alert.`,tone:"warn"}):this.latched()&&e.push({icon:D2,text:`Govee still flags the bucket full.${C} If it has been emptied, clear the alert.`,tone:"info"}),this.isTrue("pump_fault")&&e.push({icon:d1,text:"Pump malfunction reported. Check the hose for kinks or blockage.",tone:"error"}),e}stats(){let e=[],t=this.ent("temperature");t&&e.push({key:"t",icon:z1,label:"Temperature",value:this.fmt(this.num("temperature"),1),unit:t.attributes.unit_of_measurement,entity:t.entity_id});let C=this.num("power");return this.ent("power")&&e.push({key:"p",icon:_5,label:"Power",value:this.fmt(C),unit:"W",sub:this.compressor()?"Compressor on":(C??0)>15?"Fan only":"Standby",entity:this.eid("power")}),e.push({key:"drain",icon:this.pumpMode()?e6:G7,label:"Drain",value:this.pumpMode()?"Pump":this.ent("drain_mode")?"Bucket":"\u2014",sub:this.full()?`Full${this.flaggedFor()?` \xB7 ${this.flaggedFor()}`:"!"}`:this.isTrue("pump_fault")?"Pump fault":this.latched()?"Alert latched":void 0,tone:this.full()||this.isTrue("pump_fault")?"warn":void 0,entity:this.eid("drain_mode")}),e}view(){let e=this.pending("power",this.isOn()),t=this.pending("showTarget",!1);return{on:e,mode:this.mode(),displayValue:t?this.target():this.current(),displayBlink:t,bucket:this.pumpMode()?.12:.45,bucketFull:this.full(),pump:this.pumpMode(),pumpFault:this.isTrue("pump_fault"),pumping:this.pumpMode()&&this.compressor(),wifi:this.st("connectivity")!=="off",dark:this.dark}}renderStage(){return rt(this.view(),this.uid)}renderOverlay(){let e=this.current();if(e===void 0)return b;let t=this.target();return x`<div class="hero left">
      <div class="big">${this.fmt(e,e%1?1:0)}<span class="u">%</span></div>
      <div class="cap">Room humidity</div>
      ${t!==void 0?x`<div class="cap2">${this.mode()==="auto"?"Target":"Auto target"} ${this.fmt(t)}%</div>`:b}
    </div>`}syncEffects(e){let t=this.fanLevel(),C=this.compressor(),V=this.dark;if(t>0){e.set("exhaust",{kind:"streak",x:(E2.x0+E2.x1)/2,y:E2.y-4,spreadX:(E2.x1-E2.x0)/2-10,spreadY:3,rate:7+t*6,angle:-Math.PI/2,cone:.12,speed:[70+t*25,100+t*30],life:[.8,1.2],size:[1.6,.6],alpha:C?V?.22:.26:V?.14:.16,color:C?V?"255,214,176":"214,138,80":V?"215,225,240":"130,140,155",drag:.6,turbulence:5,fadeIn:.25}),e.set("heat",{kind:"puff",x:(E2.x0+E2.x1)/2,y:E2.y-8,spreadX:60,spreadY:4,rate:C?6+t*2:0,angle:-Math.PI/2,cone:.3,speed:[30,55],life:[1.2,1.8],size:[10,34],alpha:V?.05:.06,color:V?"255,190,130":"240,150,80",drag:.6,turbulence:10});for(let i of[-1,1]){let o=i<0?t6.x0:t6.x1;e.set(`intake${i}`,{kind:"streak",x:o+i*58,y:255,spreadX:14,spreadY:80,rate:2+t*2,angle:i<0?0:Math.PI,cone:.12,speed:[26+t*8,38+t*10],life:[1.3,1.7],size:[1.3,.5],alpha:V?.3:.28,color:V?"130,190,255":"70,135,215",drag:.15,turbulence:3,fadeIn:.35,clip:i<0?[0,150,o-2,260]:[o+2,150,f0[0]-o,260]})}}else for(let i of["exhaust","heat","intake-1","intake1"])e.set(i,null);C&&!this.pumpMode()&&!this.full()?e.set("drip",{kind:"drop",x:h2.x+h2.w/2,y:h2.y+2,spreadX:1,rate:1.2,angle:Math.PI/2,speed:[10,20],life:[.9,1.1],size:[1.1,1.1],alpha:.9,color:"170,215,255",gravity:[0,90],clip:[h2.x,h2.y,h2.w,h2.h],floorY:h2.y+h2.h*.55}):e.set("drip",null)}renderControls(){let e=this.pending("power",this.isOn()),t=(this.attr("humidifier","available_modes")??["low","medium","high","auto","dryer"]).map(s=>s.toLowerCase()),C={auto:["Auto",Z5],low:["Low",C6.low],medium:["Med",C6.medium],high:["High",C6.high],dryer:["Dryer",j9]},i=["auto","low","medium","high","dryer"].filter(s=>t.includes(s)).map(s=>({value:s,label:C[s][0],icon:C[s][1]})),o=this.num("humidifier","min_humidity")??30,L=this.num("humidifier","max_humidity")??80,a=this.target(),n=this.mode()==="auto";return x`
      <aa-segmented
        .options=${i}
        .value=${e?this.mode():""}
        label="Mode"
        @value-changed=${s=>this.setMode(s.detail.value)}
      ></aa-segmented>
      <div class="row">
        <div class="row-head">
          <span>Target humidity${n?"":" \xB7 switches to Auto"}</span><span class="val">${this.fmt(a)}%</span>
        </div>
        <aa-slider
          novalue
          label="Target humidity"
          unit="%"
          .min=${o}
          .max=${L}
          .step=${5}
          .value=${a??45}
          .marker=${this.current()}
          @value-changing=${()=>this.setPending("showTarget",!0,4e3)}
          @value-changed=${s=>this.setTarget(s.detail.value)}
        ></aa-slider>
      </div>
      ${(this.full()||this.latched())&&this.ent("clear_alert")?x`<div class="chips">
            <button class="chip" @click=${()=>this.clearAlert()}>
              ${B(G7)} Bucket emptied · clear alert
            </button>
          </div>`:b}
      ${this.has("humidity")?b:x`<div class="row-head"><span>Room humidity needs the Govee account login in the integration options.</span></div>`}
    `}setMode(e){let t=this.eid("humidifier");t&&(this.setPending("mode",e),this.setPending("power",!0),this.call("humidifier","set_mode",{entity_id:t,mode:e}))}setTarget(e){let t=this.eid("humidifier");t&&(this.setPending("target",e,9e4),this.setPending("showTarget",!0,4e3),this.call("humidifier","set_humidity",{entity_id:t,humidity:e}),this.mode()!=="auto"&&(this.attr("humidifier","available_modes")??[]).includes("auto")&&this.setMode("auto"))}clearAlert(){let e=this.eid("clear_alert");e&&this.call("button","press",{entity_id:e})}};_3.styles=[r1,n1,E`${g1(Ht)}`,E`:host { --aa-accent: #e0892e; }`];var $V=[[0,9,0,50],[9.1,35.4,51,100],[35.5,55.4,101,150],[55.5,125.4,151,200],[125.5,225.4,201,300],[225.5,325.4,301,500]],OV=[[0,54,0,50],[55,154,51,100],[155,254,101,150],[255,354,151,200],[355,424,201,300],[425,604,301,500]];function it(H,r,e){let t=10**e,C=Math.floor(Math.max(0,H)*t)/t;for(let[V,i,o,L]of r)if(C<=i)return Math.round((L-o)/(i-V)*(Math.max(C,V)-V)+o);return 500}function ot(H,r){let e=H!==void 0&&Number.isFinite(H)?it(H,$V,1):void 0,t=r!==void 0&&Number.isFinite(r)?it(r,OV,0):void 0;if(e===void 0&&t===void 0)return;let C=Math.max(e??0,t??0);return{value:C,category:J7(C),pollutant:t!==void 0&&(e===void 0||t>e)?"PM10":"PM2.5"}}function J7(H){return H<=50?"Good":H<=100?"Moderate":H<=150?"Sensitive groups":H<=200?"Unhealthy":H<=300?"Very unhealthy":"Hazardous"}function Lt(H){return["Good","Fair","Moderate","Poor","Very poor"][Math.min(5,Math.max(1,Math.round(H)))-1]}var TV={pm25:"PM2.5",pm10:"PM10",o3:"O\u2083",ozone:"O\u2083",no2:"NO\u2082",nitrogendioxide:"NO\u2082",so2:"SO\u2082",sulfurdioxide:"SO\u2082",sulphurdioxide:"SO\u2082",co:"CO",carbonmonoxide:"CO",co2:"CO\u2082",carbondioxide:"CO\u2082",voc:"VOC",hcho:"HCHO",formaldehyde:"HCHO"};function r6(H){if(H.includes(","))return H.split(",").map(e=>r6(e.trim())).filter(Boolean).join(", ");let r=H.toLowerCase().replace(/[^a-z0-9]/g,"");return TV[r]??H.charAt(0).toUpperCase()+H.slice(1).replace(/_/g," ")}function F5(H,r,e=1,t="Daily usage"){if(!H.length)return x``;let C=300,V=86,i=14,o=16,L=Math.max(...H.map(l=>l.value),.001),a=3,n=(C-a*(H.length-1))/H.length,s=H.filter(l=>!l.partial).reduce((l,d)=>l+d.value,0)/Math.max(1,H.filter(l=>!l.partial).length),M=l=>i+(V-i-o)*(1-l/L);return x`<svg class="chart" viewBox="0 0 ${C} ${V}" preserveAspectRatio="none" role="img" aria-label=${t}>
    ${s>0?g`<line x1="0" x2=${C} y1=${M(s)} y2=${M(s)} class="avg" />
          <text x=${C} y=${M(s)-3} class="avg-t" text-anchor="end">avg ${s.toFixed(e)} ${r}</text>`:null}
    ${H.map((l,d)=>{let m=d*(n+a),A=Math.max(1.5,V-o-M(l.value));return g`<g>
        <title>${l.title??`${l.label}: ${l.value.toFixed(e)} ${r}`}</title>
        <rect x=${m} y=${V-o-A} width=${n} height=${A} rx=${Math.min(3,n/3)}
          class=${`bar ${l.highlight?"hl":""} ${l.partial?"partial":""}`} />
        ${H.length<=16||d%2===0?g`<text x=${m+n/2} y=${V-4} class="lbl" text-anchor="middle">${l.label}</text>`:null}
      </g>`})}
  </svg>`}function e4(H,r){let e=H.slice(-12),t=V=>V.toLocaleDateString(void 0,{month:"short",day:"numeric"}),C=e.map((V,i)=>{let o=new Date(V.to);return o.setDate(o.getDate()+1),{label:o.toLocaleDateString(void 0,{month:"short"}),value:V.value,highlight:i===e.length-1,title:`${t(V.from)} \u2013 ${t(V.to)}: ${Math.round(V.value)} ${r} over ${V.days} days`}});return x`<div>
    <div class="section-title">
      <span>Last ${e.length} ${e.length===1?"bill":"bills"}</span><span class="aside">${r} · National Grid bills</span>
    </div>
    ${F5(C,r,0,"Usage per bill")}
  </div>`}var x0=E`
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
`;var at=new Map;async function t2(H,r,e,t,C=["change","sum"],V=600*1e3,i){let o=JSON.stringify([r,e.toISOString().slice(0,13),t,C,i]),L=at.get(o);if(L&&Date.now()-L.at<V)return L.rows;let a=await H.callWS({type:"recorder/statistics_during_period",start_time:e.toISOString(),statistic_ids:r,period:t,types:C,...i?{units:i}:{}});return at.set(o,{at:Date.now(),rows:a??{}}),a??{}}function G1(H=0){let r=new Date;return r.setHours(0,0,0,0),r.setDate(r.getDate()-H),r}var nt=new Map;function C5(H,r){let e=r?nt.get(r):null;if(r&&e===void 0){try{e=new Intl.DateTimeFormat("en-US",{timeZone:r,year:"numeric",month:"numeric",day:"numeric"})}catch{e=null}nt.set(r,e)}if(e){let C=e.formatToParts(H),V=i=>Number(C.find(o=>o.type===i)?.value);return new Date(V("year"),V("month")-1,V("day"))}let t=new Date(H);return t.setHours(0,0,0,0),t}function g0(H,r,e){let t=[];for(let V=r-1;V>=0;V--)t.push({day:G1(V),value:0});let C=new Map(t.map((V,i)=>[V.day.toDateString(),i]));for(let V of H)for(let i of V){let o=C5(i.start,e).toDateString(),L=C.get(o);L!==void 0&&typeof i.change=="number"&&(t[L].value+=i.change)}return t}function t4(H,r){let e=[],t=0;for(let C of H){if(typeof C.change!="number")continue;let V=C5(C.start,r),i=e.at(-1),o=i?new Date(i.to):void 0;o?.setDate(o.getDate()+1),i&&o?.getTime()===V.getTime()&&Math.abs(C.change-t)<=1e-6*Math.max(1,Math.abs(t))?(i.to=V,i.days++,i.value+=C.change):(e.push({from:V,to:V,days:1,value:C.change}),t=C.change)}return e.slice(1)}function w3(H){if(H?.length){for(let r=H.length-1;r>=0;r--)if(typeof H[r].sum=="number")return H[r].sum}}function PV(H,r){let e=new Date(r);return e.setHours(0,0,0,0),H.filter(t=>t.day.getTime()>e.getTime()).reduce((t,C)=>t+C.value,0)}function k3(H){if(!H)return;if(H instanceof Date)return Number.isNaN(H.getTime())?void 0:new Date(H.getUTCFullYear(),H.getUTCMonth(),H.getUTCDate());let r=/^(\d{4})-(\d{2})-(\d{2})/.exec(String(H));if(r)return new Date(Number(r[1]),Number(r[2])-1,Number(r[3]))}function C4(H){let r=G1(0).getTime(),e=new Date(H);return e.setHours(0,0,0,0),Math.max(0,Math.round((r-e.getTime())/864e5))}function $3(H,r,e,t,C=0){let V=k3(t);if(e==null||!V)return H===void 0?void 0:H+C;let i=PV(r,V);if(H===void 0)return e+i+C;let o=e-(H-i);return H+o+C}var st={w:800,h:1200},O3=[400,520],r5=.565,$=399,At=262-$*r5,ut=501-990*r5,ht=H=>At+H*r5,E5=H=>ut+H*r5,p1={w:82,top:137,bot:727},C2={w:52.5,top:161,bot:700},n6=104,H6={d:1280,y:302},V6={yc:645,r:82.5},L2={top:680,bot:758,r0:73.5,r1:87},N={r:87,top:758,perfTop:771,perfBot:942,footTop:950,bot:990},L6={y:748,r:85.5},Q1={x:77.5,top:227,bot:635},RV=[250,274.5,291,297,319,340,358,378,397,414,429,446,461,475,489,499,514,526,537,548,558,566,577,586,594,603,610,618,625],b0=ht($),T3=N.r*r5,Hs={top:E5(p1.top),outerHalfW:p1.w*r5,inner:{halfW:C2.w*r5,top:E5(C2.top),bottom:E5(C2.bot)}},a2={top:E5(N.perfTop),bottom:E5(N.perfBot)},Mt={white_silver:{face:"#f3f6f9",faceHi:"#ffffff",edge:"#cbd0d4",lip:"#c9ced4",slot:"#2b2f35",side:["#b3b9c0","#eef1f4","#d3d8dd"],tunnel:["#868b92","#cfd3d8","#f0f2f5"],cone:[[0,"#dcdcde"],[.05,"#b4b2b6"],[.13,"#555256"],[.22,"#29272a"],[.33,"#333134"],[.43,"#7a7a7d"],[.51,"#b3b4b6"],[.58,"#c6c7c8"],[.66,"#8c8b8e"],[.75,"#3c3a3d"],[.85,"#242125"],[.93,"#4d4a4c"],[.98,"#a9a6a9"],[1,"#c3c0c4"]],metal:[[0,"#a9b0b8"],[.06,"#c3c9d0"],[.16,"#7f878f"],[.34,"#e3e8f0"],[.47,"#ffffff"],[.6,"#c6cdd4"],[.84,"#81888f"],[.95,"#b9c0c7"],[1,"#a1a8af"]],holes:"#07090c",foot:[[0,"#dfe2e7"],[.08,"#cdd1d9"],[.3,"#ececf2"],[.46,"#ffffff"],[.62,"#fbfcfe"],[.8,"#dfe1e6"],[.92,"#c9ccd4"],[1,"#dadde2"]]},iron_blue:{face:"#a2a5ae",faceHi:"#c4c6ce",edge:"#7b7f86",lip:"#5c6067",slot:"#24272c",side:["#6c7078","#b9bcc4","#8f939b"],tunnel:["#55585e","#8d9199","#b8bbc3"],cone:[[0,"#cac9cc"],[.06,"#aca9ac"],[.14,"#46424a"],[.2,"#5a5b5f"],[.28,"#d0d1d4"],[.36,"#76797e"],[.5,"#afafb8"],[.64,"#9b9ca5"],[.76,"#4a4d51"],[.84,"#585c5e"],[.9,"#3b3d40"],[.96,"#858284"],[1,"#c9c7ca"]],metal:[[0,"#0479c4"],[.06,"#0a8ad6"],[.16,"#2d4482"],[.34,"#0a8fe0"],[.47,"#22bcff"],[.6,"#0878c9"],[.84,"#2a4786"],[.95,"#0a86d2"],[1,"#0470b8"]],holes:"#0b0e18",foot:[[0,"#a6a7ae"],[.08,"#5d5f67"],[.18,"#3b3d42"],[.35,"#595a63"],[.5,"#9b9ea9"],[.6,"#b2b5bf"],[.75,"#91949e"],[.86,"#4d4e56"],[.94,"#3b3d42"],[1,"#6e7079"]]},black_nickel:{face:"#555a61",faceHi:"#8d939c",edge:"#3e4248",lip:"#2a2d31",slot:"#141518",side:["#26292d","#5f636a","#3f4349"],tunnel:["#1f2124","#3b3f44","#5d6268"],cone:[[0,"#cac9cc"],[.06,"#abaaad"],[.14,"#4a4147"],[.2,"#2b2d30"],[.28,"#b9bdc3"],[.36,"#484d53"],[.5,"#727984"],[.64,"#5a5e66"],[.76,"#1f1f24"],[.84,"#2f2f33"],[.9,"#141517"],[.96,"#878084"],[1,"#c9c7ca"]],metal:[[0,"#cfcccf"],[.06,"#a9a5a8"],[.16,"#565153"],[.34,"#a9a7aa"],[.47,"#e2e0e2"],[.6,"#7a777a"],[.84,"#5b5759"],[.95,"#c4c0c3"],[1,"#aeaaad"]],holes:"#000000",foot:[[0,"#939499"],[.08,"#474448"],[.18,"#222023"],[.35,"#3a3b40"],[.5,"#6a6f78"],[.6,"#7b7e88"],[.75,"#61656c"],[.86,"#333237"],[.94,"#201d1f"],[1,"#5d5c60"]]}};function D5(H,r,e){return`M${$-H} ${r+H} A${H} ${H} 0 0 1 ${$+H} ${r+H} V${e-H} A${H} ${H} 0 0 1 ${$-H} ${e-H} Z`}function BV(H,r,e,t=16){let C=[];for(let V=0;V<=t;V++){let i=Math.PI+Math.PI*V/t;C.push([$+H*Math.cos(i),r+H+H*Math.sin(i)])}for(let V=0;V<=t;V++){let i=Math.PI*V/t;C.push([$+H*Math.cos(i),e-H+H*Math.sin(i)])}return C}var vt=D5(p1.w,p1.top,p1.bot),y0=D5(C2.w,C2.top,C2.bot),lt=`${vt} ${y0}`,FV=BV(p1.w,p1.top,p1.bot);function a6(H,r,e){let t=(H6.d-n6/2)/(H6.d-H*r),C=1-(1-t)*.35;return{a:C*r,k:t,e:$+C*H*e-C*r*$,f:H6.y*(1-t)}}var dt=H=>`matrix(${H.a.toFixed(5)} 0 0 ${H.k.toFixed(5)} ${H.e.toFixed(3)} ${H.f.toFixed(3)})`,pt=H=>H.a*($-Math.sign(H.a||1)*p1.w)+H.e,mt=H=>H.a*($+Math.sign(H.a||1)*p1.w)+H.e;function ct(H,r,e){return(r[0]-H[0])*(e[1]-H[1])-(r[1]-H[1])*(e[0]-H[0])}function DV(H,r){let e=[];for(let[i,o]of FV)e.push([H.a*i+H.e,H.k*o+H.f]),e.push([r.a*i+r.e,r.k*o+r.f]);e.sort((i,o)=>i[0]-o[0]||i[1]-o[1]);let t=[];for(let i of e){for(;t.length>=2&&ct(t[t.length-2],t[t.length-1],i)<=0;)t.pop();t.push(i)}let C=[];for(let i=e.length-1;i>=0;i--){let o=e[i];for(;C.length>=2&&ct(C[C.length-2],C[C.length-1],o)<=0;)C.pop();C.push(o)}return`M${t.slice(0,-1).concat(C.slice(0,-1)).map(([i,o])=>`${i.toFixed(2)} ${o.toFixed(2)}`).join("L")}Z`}var ft=H=>L2.r0+(H-L2.top)*(L2.r1-L2.r0)/(L2.bot-L2.top);function EV(H){let r=Math.sin(H),e=700;for(let t=0;t<4;t++){let C=ft(e);e=V6.yc+Math.sqrt(Math.max(0,V6.r*V6.r-C*C*r*r))}return e}function IV(H){let r=[];for(let e=0;e<=28;e++){let t=-Math.PI/2+Math.PI*e/28,C=EV(t-H);r.push([$+ft(C)*Math.sin(t),C])}return r}function xt(H){let e=`M${IV(H).map(([C,V])=>`${C.toFixed(2)} ${V.toFixed(2)}`).join("L")}`;return{body:`${e}L${$+L2.r1} ${L2.bot+1}Q${$} ${L2.bot+5} ${$-L2.r1} ${L2.bot+1}Z`,edge:e}}var i6=xt(0),o6=H=>H.map(([r,e])=>g`<stop offset=${r} stop-color=${e} />`);function NV(H,r){let e=H.on,t=H.night?.45:1,C=H.lcdValue.length>3?8.2:10.5;return g`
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
    </g>`}function zV(H){let e=Math.floor(Math.PI/2*N.r/4.2),t=[];for(let C=-e;C<=e;C++){let V=C*4.2/N.r,i=Math.cos(V);if(i<.1)continue;let o=$+N.r*Math.sin(V);t.push(g`<line x1=${o.toFixed(2)} y1=${N.perfTop} x2=${o.toFixed(2)} y2=${N.perfBot}
      stroke-dashoffset=${C%2?1.82:0} opacity=${(.45+.55*i).toFixed(2)}
      transform=${`translate(${o.toFixed(2)} 0) scale(${i.toFixed(3)} 1) translate(${(-o).toFixed(2)} 0)`} />`)}return g`<g stroke=${H} stroke-width="2.75" stroke-linecap="round" stroke-dasharray="0 3.64">${t}</g>`}function gt(H,r){let e=o=>`${r}-${o}`,t=o=>`url(#${e(o)})`,C=Mt[H.finish]??Mt.white_silver,V=RV.map(o=>`M${$-Q1.x-1.7} ${o}h3.4M${$+Q1.x-1.7} ${o}h3.4`).join(""),i=g`
    <ellipse cx=${$} cy="993" rx="128" ry="11" fill=${t("shadow")} />

    <!-- LOOP -->
    <g mask=${t("see")}>
      <path class="l-hull" d=${vt} fill=${t("side")} stroke="#000" stroke-opacity="0.1" stroke-width="1" />
      <line class="l-seam-l" x1="0" y1="0" x2="0" y2="0" stroke=${C.slot} stroke-width="1.8" opacity="0" />
      <line class="l-seam-r" x1="0" y1="0" x2="0" y2="0" stroke=${C.slot} stroke-width="1.8" opacity="0" />
      <path class="l-tunnel" d=${y0} fill=${t("tunnel")} />
      <!-- back lip of the aperture, seen through the front one -->
      <g clip-path=${t("nh")}><path class="l-far-edge" d=${y0} fill="none" stroke="#000" stroke-opacity="0.2" stroke-width="1.4" /></g>
      <g class="l-near">
        <path d=${lt} fill-rule="evenodd" fill=${C.face} />
        <!-- rounded rim: soft grey outer band, bright crown, grey lip rolling into the aperture -->
        <path d=${D5(p1.w-4.5,p1.top+4.5,p1.bot-4.5)} fill="none" stroke=${C.edge} stroke-width="9" opacity="0.75" />
        <path d=${D5(p1.w-1,p1.top+1,p1.bot-1)} fill="none" stroke=${C.edge} stroke-width="2" />
        <path d=${D5(p1.w-15,p1.top+13,p1.bot-15)} fill="none" stroke=${C.faceHi} stroke-width="9" opacity="0.9" />
        <path d=${D5(C2.w+3.6,C2.top-3.6,C2.bot+3.6)} fill="none" stroke=${C.lip} stroke-width="7.2" />
        <path d=${D5(C2.w+.7,C2.top-.7,C2.bot+.7)} fill="none" stroke="#fff" stroke-width="1.4" opacity="0.6" />
        <!-- air slots along the outer edge, broken by internal ribs -->
        <path d=${`M${$-Q1.x} ${Q1.top}V${Q1.bot}M${$+Q1.x} ${Q1.top}V${Q1.bot}`} stroke=${C.slot} stroke-width="2.3" />
        <path d=${V} stroke=${C.edge} stroke-width="1.6" />
        <path class="l-turn" d=${lt} fill-rule="evenodd" fill="#000" opacity="0" />
      </g>
    </g>

    <!-- CRADLE: polished cone, cut to hold the loop -->
    <path class="cone" d=${i6.body} fill=${t("cone")} />
    <path class="cone-shade" d=${i6.body} fill=${t("coneV")} />
    <path class="cone-edge" d=${i6.edge} fill="none" stroke="#141416" stroke-opacity="0.55" stroke-width="1.6" />
    <g class="lcd" transform=${`translate(${$} ${L6.y})`}>${NV(H,e("glass"))}</g>

    <!-- FILTER SHROUD: solid lip, micro-perforated band, solid lip -->
    <path d=${`M${$-N.r} ${N.top}Q${$} ${N.top+4} ${$+N.r} ${N.top}V950H${$-N.r}Z`} fill=${t("metal")} />
    ${zV(C.holes)}
    <path d=${`M${$-N.r} ${N.top}Q${$} ${N.top+4} ${$+N.r} ${N.top}`} fill="none" stroke="#121315" stroke-opacity="0.7" stroke-width="1.8" />
    <path d=${`M${$-N.r} ${N.top+2.4}Q${$} ${N.top+6.4} ${$+N.r} ${N.top+2.4}`} fill="none" stroke="#fff" stroke-opacity="0.45" stroke-width="1.2" />
    <path d=${`M${$-N.r} ${N.perfTop-2}Q${$} ${N.perfTop+2} ${$+N.r} ${N.perfTop-2}`} fill="none" stroke="#000" stroke-opacity="0.12" stroke-width="1" />

    <!-- FOOT: solid band at the bottom, no vents -->
    <path d=${`M${$-88} ${N.footTop-1}Q${$} ${N.footTop+5} ${$+88} ${N.footTop-1}V978Q${$+88} 988 ${$+76} 989Q${$} 994 ${$-76} 989Q${$-88} 988 ${$-88} 978Z`}
      fill=${t("foot")} />
    <path d=${`M${$-88} ${N.footTop-2.5}Q${$} ${N.footTop+3.5} ${$+88} ${N.footTop-2.5}`} fill="none" stroke="#15171a" stroke-opacity="0.85" stroke-width="2.4" />
    <path d=${`M${$-88} ${N.footTop+.8}Q${$} ${N.footTop+6.8} ${$+88} ${N.footTop+.8}`} fill="none" stroke="#fff" stroke-opacity="0.5" stroke-width="1.2" />
    <path d=${`M${$-88} 957Q${$} 963 ${$+88} 957`} fill="none" stroke="#000" stroke-opacity="0.16" stroke-width="1" />
  `;return x`<svg viewBox=${H.trace?`0 0 ${st.w} ${st.h}`:`0 0 ${O3[0]} ${O3[1]}`}
    preserveAspectRatio="xMidYMid meet" role="img" aria-label="Dyson Pure Cool tower fan">
    <defs>
      <!-- spans the visible outer side surface; endpoints are moved every frame -->
      <linearGradient id=${e("side")} class="g-side" gradientUnits="userSpaceOnUse" x1=${$-p1.w} x2=${$+p1.w} y1="0" y2="0">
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
        ${o6(C.cone)}
      </linearGradient>
      <linearGradient id=${e("coneV")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#000" stop-opacity="0.3" />
        <stop offset="0.35" stop-color="#000" stop-opacity="0" />
        <stop offset="0.85" stop-color="#fff" stop-opacity="0" />
        <stop offset="1" stop-color="#fff" stop-opacity="0.12" />
      </linearGradient>
      <linearGradient id=${e("metal")} gradientUnits="userSpaceOnUse" x1=${$-N.r} x2=${$+N.r} y1="0" y2="0">
        ${o6(C.metal)}
      </linearGradient>
      <linearGradient id=${e("foot")} gradientUnits="userSpaceOnUse" x1=${$-88} x2=${$+88} y1="0" y2="0">
        ${o6(C.foot)}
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
      <clipPath id=${e("fh")}><path class="c-far-hole" d=${y0} /></clipPath>
      <clipPath id=${e("nh")}><path class="c-near-hole" d=${y0} /></clipPath>
      <!-- what can be seen straight through the loop: inside both the front and back apertures -->
      <mask id=${e("see")} maskUnits="userSpaceOnUse" x="-400" y="-400" width="1600" height="2000">
        <rect x="-400" y="-400" width="1600" height="2000" fill="#fff" />
        <g clip-path=${t("fh")}><path class="m-near-hole" d=${y0} fill="#000" /></g>
      </mask>
    </defs>
    ${H.trace?i:g`<g transform=${`translate(${At.toFixed(3)} ${ut.toFixed(3)}) scale(${r5})`}>${i}</g>`}
  </svg>`}function s6(H,r){let e=r*Math.PI/180,t=Math.cos(e),C=Math.sin(e),V=(t>=0?1:-1)*(n6/2),i=a6(V,t,C),o=a6(-V,t,C),L=dt(i),a=dt(o),n=c=>H.querySelector(c);for(let c of[".l-near",".l-tunnel",".m-near-hole",".c-near-hole"])n(c)?.setAttribute("transform",L);for(let c of[".c-far-hole",".l-far-edge"])n(c)?.setAttribute("transform",a);n(".l-hull")?.setAttribute("d",DV(i,o)),n(".l-turn")?.setAttribute("opacity",(.22*Math.abs(C)).toFixed(3));let s=(i.k+o.k)/2,M=(i.f+o.f)/2,l=(c,y,Z)=>{let S=n(c);if(!S)return;let w=Math.max(0,Math.min(1,(Math.abs(y-Z)-2)/10));S.setAttribute("x1",((y+Z)/2).toFixed(2)),S.setAttribute("x2",((y+Z)/2).toFixed(2)),S.setAttribute("y1",(s*Q1.top+M).toFixed(2)),S.setAttribute("y2",(s*Q1.bot+M).toFixed(2)),S.setAttribute("opacity",(.85*w).toFixed(3))},d=pt(i),m=pt(o),A=mt(i),v=mt(o);l(".l-seam-l",m<d?m:d,d),l(".l-seam-r",v>A?v:A,A);let u=n(".g-side");if(u){let[c,y]=d-m>=v-A?[m,d]:[v,A];u.setAttribute("x1",c.toFixed(2)),u.setAttribute("x2",(Math.abs(y-c)<1?c+1:y).toFixed(2))}let h=xt(e);n(".cone")?.setAttribute("d",h.body),n(".cone-shade")?.setAttribute("d",h.body),n(".cone-edge")?.setAttribute("d",h.edge);let p=n(".lcd");if(p){let c=$+L6.r*C;p.setAttribute("transform",`translate(${c.toFixed(2)} ${L6.y}) scale(${Math.max(.02,t).toFixed(4)} 1)`),p.setAttribute("opacity",t>.15?Math.min(1,(t-.15)*4).toFixed(3):"0")}}function yt(H){let r=H*Math.PI/180,e=Math.cos(r),t=a6((e>=0?1:-1)*(n6/2),e,Math.sin(r));return[-1,1].map(C=>({x:ht(t.a*($+C*Q1.x)+t.e),top:E5(t.k*Q1.top+t.f),bottom:E5(t.k*Q1.bot+t.f)}))}function GV(H,r){let e=[];for(let t=0;t<H;t++){let C=r+t*36e5,V=new Date(C).getHours(),i=(L,a,n)=>a*Math.exp(-(((V-L+24)%24)**2)/(2*n*n)),o=4+i(7.5,9,1.2)+i(18.5,22,1.4)+1.5*Math.sin(C/5e6);e.push({start:C,end:C+36e5,mean:Math.max(1.5,o)})}return e}function bt(H={}){let r="living_room_purifier",e=`fan.${r}`,t={"45\xB0":45,"90\xB0":90,"180\xB0":180,"350\xB0":350},C=18,V=[{entity_id:"sensor.neighbourhood_air_quality_index",state:"42",attributes:{friendly_name:"Neighbourhood Air quality index",device_class:"aqi",state_class:"measurement"},reg:{device_id:"demo_waqi_station",platform:"waqi",translation_key:"air_quality"}},{entity_id:"sensor.neighbourhood_dominant_pollutant",state:"o3",attributes:{friendly_name:"Neighbourhood Dominant pollutant",device_class:"enum",options:["co","no2","o3","so2","pm10","pm25"]},reg:{device_id:"demo_waqi_station",platform:"waqi",translation_key:"dominant_pollutant"}}],i=[{entity_id:`sensor.${r}_air_quality_index`,state:"62",attributes:{friendly_name:"Living Room Purifier Air Quality Index",device_class:"aqi",state_class:"measurement",category:"Fair",dominant_pollutants:["VOC"]},reg:{translation_key:"aqi"}},{entity_id:`sensor.${r}_dominant_pollutant`,state:"VOC",attributes:{friendly_name:"Living Room Purifier Dominant Pollutant"},reg:{translation_key:"dominant_pollutant"}},{entity_id:`sensor.${r}_outdoor_aqi`,state:"38",attributes:{friendly_name:"Living Room Purifier Outdoor AQI",device_class:"aqi",state_class:"measurement",aqi_name:"Good",aqi_description:"Air quality is good",pm2_5:6,pm10:11,no2:9,location:"Springfield"},reg:{translation_key:"outdoor_aqi"}}];return{platform:"hass_dyson",device:K("demo_dyson_tp04","Dyson","438","Living Room Purifier",{sw_version:"0.21.0"}),extraDevices:H.cloud?[]:[K("demo_waqi_station","World Air Quality Index Project","Station","Neighbourhood air quality")],entities:[...H.cloud?i:V,{entity_id:e,state:"on",attributes:{friendly_name:"Living Room Purifier",percentage:40,percentage_step:10,preset_mode:"auto",preset_modes:["auto","manual"],oscillating:!0,direction:"forward",supported_features:63,angle_low:135,angle_high:225,oscillation_span:90,night_mode:!1,auto_mode:!0,sleep_timer:0,fan_speed_setting:"AUTO"},reg:{translation_key:"dyson_fan"}},...[["pm25","pm2_5","12","\xB5g/m\xB3","pm25"],["pm10","pm10","16","\xB5g/m\xB3","pm10"],["voc","voc","0.18","mg/m\xB3","volatile_organic_compounds"],["no2","no2","3","\xB5g/m\xB3","nitrogen_dioxide"],["temperature","temperature","71.2","\xB0F","temperature"],["humidity","humidity","41","%","humidity"]].map(([o,L,a,n,s])=>({entity_id:`sensor.${r}_${L}`,state:a,attributes:{friendly_name:`Living Room Purifier ${o}`,unit_of_measurement:n,device_class:s,state_class:"measurement"},reg:{translation_key:o}})),{entity_id:`sensor.${r}_air_quality_category`,state:"Good",attributes:{friendly_name:"Living Room Purifier Air quality category"},reg:{translation_key:"aqi_category"}},{entity_id:`sensor.${r}_hepa_filter_life`,state:"78",attributes:{friendly_name:"Living Room Purifier HEPA filter life",unit_of_measurement:"%"},reg:{translation_key:"hepa_filter_life",entity_category:"diagnostic"}},{entity_id:`sensor.${r}_carbon_filter_life`,state:"64",attributes:{friendly_name:"Living Room Purifier Carbon filter life",unit_of_measurement:"%"},reg:{translation_key:"carbon_filter_life",entity_category:"diagnostic"}},{entity_id:`switch.${r}_night_mode`,state:"off",attributes:{friendly_name:"Living Room Purifier Night mode"},reg:{translation_key:"night_mode"}},{entity_id:`switch.${r}_continuous_monitoring`,state:"on",attributes:{friendly_name:"Living Room Purifier Continuous monitoring"},reg:{translation_key:"continuous_monitoring",entity_category:"config"}},{entity_id:`select.${r}_oscillation`,state:"90\xB0",attributes:{friendly_name:"Living Room Purifier Oscillation",options:["45\xB0","90\xB0","180\xB0","350\xB0","Custom"]},reg:{translation_key:"oscillation_mode"}},{entity_id:`number.${r}_sleep_timer`,state:"0",attributes:{friendly_name:"Living Room Purifier Sleep timer",min:0,max:540,step:15,unit_of_measurement:"min"},reg:{translation_key:"sleep_timer"}},{entity_id:`binary_sensor.${r}_filter_replacement`,state:"off",attributes:{friendly_name:"Living Room Purifier Filter replacement",device_class:"problem"},reg:{translation_key:"filter_replacement"}}],service(o,L,a,n){let s=n.entity_id;if(L==="fan"){let M=o.get(e)?.attributes??{};a==="turn_on"?o.set(e,"on",n.percentage?{percentage:n.percentage}:void 0):a==="turn_off"?o.set(e,"off"):a==="toggle"?o.set(e,o.get(e)?.state==="on"?"off":"on"):a==="set_percentage"?Number(n.percentage)===0?o.set(e,"off"):o.set(e,"on",{percentage:Number(n.percentage),preset_mode:"manual",auto_mode:!1,fan_speed_setting:String(Math.round(Number(n.percentage)/10)).padStart(4,"0")}):a==="set_preset_mode"?o.set(e,"on",{preset_mode:n.preset_mode,auto_mode:n.preset_mode==="auto"}):a==="oscillate"?o.set(e,void 0,{oscillating:!!n.oscillating}):a==="set_direction"&&o.set(e,void 0,{direction:n.direction})}if(L==="select"&&a==="select_option"){o.set(s,String(n.option));let M=t[n.option];M&&o.set(e,void 0,{oscillating:!0,oscillation_span:M,angle_low:180-M/2,angle_high:180+M/2})}if(L==="switch"){let M=a==="turn_on"?"on":a==="turn_off"||o.get(s)?.state==="on"?"off":"on";o.set(s,M),s.endsWith("night_mode")&&o.set(e,void 0,{night_mode:M==="on"})}return L==="number"&&a==="set_value"&&(o.set(s,String(n.value)),s.endsWith("sleep_timer")&&o.set(e,void 0,{sleep_timer:Number(n.value)})),!0},ws(o,L){if(L.type!=="recorder/statistics_during_period")return;let a=`sensor.${r}_pm2_5`;if(!L.statistic_ids.includes(a))return;let n=new Date(L.start_time).getTime(),s=Math.max(0,Math.floor((Date.now()-n)/36e5));return{[a]:GV(s,n)}},tick(o,L){let a=o.get(e);if(!a)return;let n=a.state==="on",s=a.attributes.preset_mode==="auto",M=Number(a.attributes.percentage??40),l=n?M/100:0;C=v0(C,n?2+(1-l)*6:28,n?.12+l*.5:.05,L),o.set(`sensor.${r}_pm2_5`,String(Math.round(C))),o.set(`sensor.${r}_pm10`,String(Math.round(C*1.4)));let d=C<=35?"Good":C<=53?"Fair":C<=70?"Poor":"Very Poor";if(o.set(`sensor.${r}_air_quality_category`,d),n&&s){let m=Math.min(100,Math.max(10,Math.round(C/5)*10+10));m!==M&&o.set(e,void 0,{percentage:m})}}}}var r4=[[35,"Good","#3fc06b"],[53,"Fair","#f4c430"],[70,"Poor","#f08a24"],[150,"Very poor","#e5484d"],[250,"Extremely poor","#b6337a"],[1/0,"Severe","#7a1f3d"]],M6={good:"#3fc06b",fair:"#f4c430",poor:"#f08a24","very poor":"#e5484d","extremely poor":"#b6337a",severe:"#7a1f3d"},Zt=[0,30,60,120,240,480],St=()=>!1,_t=["airnow","waqi","airvisual","google_air_quality","openweathermap","purpleair","iqair","open_meteo","accuweather","ambee","airly","gios","luftdaten","sensor_community","nam"],WV=/outdoor|outside|airnow|waqi|airvisual|iqair|google|purpleair|openweathermap|open_meteo/,UV=(H,r)=>r==="outdoor_aqi"||/(^|_)(outdoor|outside)_aqi$/.test(H),wt=/outdoor|outside/;function qV(H,r){let e,t=0;for(let[C,V]of Object.entries(H.states)){if(!C.startsWith("sensor."))continue;let i=H.entities?.[C],o=C.slice(7),L;if(r&&i?.device_id===r){if(!UV(o,i.translation_key))continue;L=7}else{if(!(V.attributes.device_class==="aqi"||/(^|_)(us_)?aqi($|_)|air_quality_index/.test(o))||/category|level|pollutant/.test(o))continue;let n=i?.platform??"";if(!(_t.includes(n)||WV.test(`${o} ${String(V.attributes.friendly_name??"").toLowerCase()}`)))continue;L=1,_t.includes(n)&&(L+=2),V.attributes.device_class==="aqi"&&(L+=2),/(^|_)us_aqi|universal/.test(o)&&(L-=1)}i?.hidden&&(L-=2),L>t&&(e=C,t=L)}return e}var l6=H=>H>150?"error":H>100?"warn":void 0;function kt(H){let r=H.toLowerCase();if(/very poor|extremely|severe|hazard|very unhealthy|^unhealthy$/.test(r))return"error";if(/poor|sensitive|unhealthy/.test(r))return"warn"}function P3(H){if(Array.isArray(H))return P3(H.join(", "));if(typeof H!="string")return;let r=H.trim();if(!(!r||["unknown","unavailable","none"].includes(r.toLowerCase())))return r6(r)}var R3=class extends C1{constructor(){super(...arguments);this.primaryRole="fan";this.viewBox=O3;this.defaultName="Dyson Pure Cool";this.roleSpecs={fan:{domains:["fan"],keys:["dyson_fan"],anyOfDomain:!0},pm25:{domains:["sensor"],keys:["pm25"],deviceClasses:["pm25"],patterns:[/pm2_?5$/]},pm10:{domains:["sensor"],keys:["pm10"],deviceClasses:["pm10"],patterns:[/pm10$/]},voc:{domains:["sensor"],keys:["voc"],deviceClasses:["volatile_organic_compounds","volatile_organic_compounds_parts"],patterns:[/_voc$/]},no2:{domains:["sensor"],keys:["no2"],deviceClasses:["nitrogen_dioxide"],patterns:[/_no2$/]},co2:{domains:["sensor"],keys:["co2"],deviceClasses:["carbon_dioxide"]},hcho:{domains:["sensor"],keys:["hcho"],patterns:[/_hcho$|formaldehyde/]},temperature:{domains:["sensor"],keys:["temperature"],deviceClasses:["temperature"]},humidity:{domains:["sensor"],keys:["humidity"],deviceClasses:["humidity"]},aqi_category:{domains:["sensor"],keys:["aqi_category"],patterns:[/air_quality_category$/]},hepa:{domains:["sensor"],keys:["hepa_filter_life"],patterns:[/hepa_filter_life$/]},carbon:{domains:["sensor"],keys:["carbon_filter_life"],patterns:[/carbon_filter_life$/]},night_mode:{domains:["switch"],keys:["night_mode"],patterns:[/night_mode$/]},monitoring:{domains:["switch"],keys:["continuous_monitoring"],patterns:[/continuous_monitoring$/]},oscillation:{domains:["select"],keys:["oscillation_mode"],patterns:[/_oscillation$/]},sleep_timer:{domains:["number"],keys:["sleep_timer"],patterns:[/sleep_timer$/]},filter_replace:{domains:["binary_sensor"],keys:["filter_replacement"],patterns:[/filter_replacement$/]},aqi:{domains:["sensor"],keys:["aqi","air_quality_index"],deviceClasses:["aqi"],patterns:[/(^|_)aqi$|air_quality_index$/],filter:e=>!wt.test(e.objectId)&&e.reg?.translation_key!=="outdoor_aqi"},dominant_pollutant:{domains:["sensor"],keys:["dominant_pollutant"],patterns:[/dominant_?pollutants?$/],filter:e=>!wt.test(e.objectId)},outdoor_aqi:{domains:["sensor"],filter:St},outdoor_pollutant:{domains:["sensor"],filter:St}};this.pose=new T7(0,2.5);this.phase=0}static getConfigElement(){return document.createElement("dyson-pure-cool-card-editor")}static getStubConfig(e){return b1(e,["hass_dyson","dyson_local","dyson"],t=>t.manufacturer.includes("dyson"))}demoFixture(){return bt()}connectedCallback(){super.connectedCallback(),this.lcdTimer=setInterval(()=>this._visible&&this.bump(),6e3)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.lcdTimer)}on(){return this.pending("power",this.isOn())}auto(){let e=this.pending("preset",this.attr("fan","preset_mode"));return e==="auto"||e==null&&this.attr("fan","auto_mode")===!0}speed(){let e=this.pending("pct",this.num("fan","percentage")??0);return Math.max(1,Math.min(10,Math.round(e/10)))}oscillating(){return!!this.pending("osc",this.attr("fan","oscillating"))}span(){let t=this.pending("oscMode",this.st("oscillation"))?.match(/(\d+)/);if(t)return Number(t[1]);let C=this.num("fan","oscillation_span");if(C)return C;let V=this.num("fan","angle_low"),i=this.num("fan","angle_high");return V!==void 0&&i!==void 0?Math.abs(i-V):90}back(){return this.pending("dir",this.attr("fan","direction"))==="reverse"}night(){return this.pending("night",this.st("night_mode"))==="on"||this.attr("fan","night_mode")===!0}afterResolve(e){if(!this.roles.outdoor_aqi){let C=qV(e,this.deviceId);C&&(this.roles.outdoor_aqi=C)}let t=this.roles.outdoor_aqi;if(t&&!this.roles.outdoor_pollutant){let C=e.entities?.[t]?.device_id,V=C&&C!==this.deviceId?Object.values(e.entities??{}).find(i=>i.device_id===C&&i.entity_id.startsWith("sensor.")&&/dominant_?pollutant|main_?pollutant|dominentpol/.test(i.entity_id)&&e.states[i.entity_id]):void 0;V&&(this.roles.outdoor_pollutant=V.entity_id)}}willUpdate(e){super.willUpdate(e),this.fetchHistory()}historyHours(){let e=Number(this._config?.history_hours??24);return Number.isFinite(e)?Math.max(0,Math.min(72,Math.round(e))):24}async fetchHistory(){let e=this.h,t=this.eid("pm25"),C=this.historyHours();if(!e||!t||!C)return;let V=`${t}|${C}`;if(!(this.hist&&this.hist.key===V&&Date.now()-this.hist.at<600*1e3)){this.hist={at:Date.now(),key:V,bars:this.hist?.key===V?this.hist.bars:[]};try{let i=new Date(Math.floor(Date.now()/36e5)*36e5),o=new Date(i.getTime()-C*36e5),L=(await t2(e,[t],o,"hour",["mean"]))[t]??[],a=new Map(L.map(l=>[new Date(l.start).getTime(),l.mean])),n=this.h?.locale?.language||void 0,s=l=>{try{return new Intl.DateTimeFormat(n,{hour:"numeric"}).format(l)}catch{return String(l.getHours())}},M=[];for(let l=0;l<C;l++){let d=new Date(o.getTime()+l*36e5),m=a.get(d.getTime());typeof m=="number"&&M.push({label:d.getHours()%6===0?s(d):"",value:m,title:`${s(d)}: ${m.toFixed(1)} \xB5g/m\xB3`})}this.hist={at:Date.now(),key:V,bars:M},this.requestUpdate()}catch(i){console.debug("[animated-appliances] statistics unavailable",i)}}}pm25(){return this.num("pm25")}indoorAqi(){let e=this.num("aqi");if(e===void 0){let V=ot(this.pm25(),this.num("pm10"));return V&&{...V,tone:l6(V.value)}}let t=this.attr("aqi","category"),C=typeof t=="string"&&t.trim()!=="";return{value:e,category:C?t:J7(e),pollutant:P3(this.st("dominant_pollutant"))??P3(this.attr("aqi","dominant_pollutants")),tone:C?kt(t):l6(e)}}outdoorAqi(){let e=this.num("outdoor_aqi");if(e===void 0)return;let t=this.eid("outdoor_aqi"),C=this.attr("outdoor_aqi","aqi_name");if(typeof C=="string"&&C.trim())return{value:e,category:C,pollutant:P3(this.st("outdoor_pollutant")),tone:kt(C)};let V=!!t&&this.h?.entities?.[t]?.platform==="openweathermap";return{value:e,category:V?Lt(e):J7(e),pollutant:P3(this.st("outdoor_pollutant")),tone:V?e>=4?"warn":void 0:l6(e)}}band(){let e=this.st("aqi_category"),t=this.pm25();if(e&&M6[e.toLowerCase()]){let V=Object.keys(M6).indexOf(e.toLowerCase());return{label:e,color:M6[e.toLowerCase()],level:(V+1)/6}}if(t===void 0)return{label:"\u2014",color:"#8a9099",level:0};let C=r4.findIndex(([V])=>t<=V);return{label:r4[C][1],color:r4[C][2],level:(C+1)/r4.length}}lcdScreens(){let e=[],t=(C,V,i=0)=>{let o=this.num(C);o!==void 0&&e.push({value:this.fmt(o,i),unit:this.attr(C,"unit_of_measurement")??"",label:V})};return t("pm25","PM 2.5"),t("pm10","PM 10"),t("voc","VOC",2),t("no2","NO2"),t("temperature","TEMP"),t("humidity","HUMIDITY"),e}statusText(){let e=this.ent("fan");if(!e||e.state==="unavailable")return"Offline";if(!this.on())return this.st("monitoring")==="on"?"Off \xB7 monitoring air":"Off";let t=[this.auto()?`Auto \xB7 speed ${this.speed()}`:`Speed ${this.speed()}`];return this.oscillating()&&t.push(`oscillating ${this.span()}\xB0`),this.back()&&t.push("diffused"),this.night()&&t.push("night"),t.join(" \xB7 ")}alerts(){let e=[];this.isTrue("filter_replace")&&e.push({icon:R7,text:"Filter life is low. Order a replacement filter soon."});let t=Object.values(this.h?.entities??{}).filter(C=>C.device_id===this.deviceId&&/_fault_/.test(C.entity_id)&&this.h?.states[C.entity_id]?.state==="on");for(let C of t)e.push({icon:d1,text:`${this.h?.states[C.entity_id]?.attributes.friendly_name??"Fault"} reported`,tone:"error"});return e}stats(){let e=[],t=(i,o,L,a=0)=>{let n=this.ent(i);n&&e.push({key:i,icon:L,label:o,value:this.fmt(this.num(i),a),unit:n.attributes.unit_of_measurement,entity:n.entity_id})},C=this.indoorAqi();C&&e.push({key:"aqi",icon:R7,label:"AQI",value:this.fmt(C.value),sub:[C.category,C.pollutant].filter(Boolean).join(" \xB7 "),tone:C.tone,entity:this.eid("aqi")??this.eid("pm25")});let V=this.outdoorAqi();return V&&e.push({key:"outdoor",icon:$5,label:"Outdoor AQI",value:this.fmt(V.value),sub:[V.category,V.pollutant].filter(Boolean).join(" \xB7 "),tone:V.tone,entity:this.eid("outdoor_aqi")}),t("pm25","PM2.5",$5),t("pm10","PM10",$5),t("voc","VOC",m0,2),t("no2","NO\u2082",m0),t("co2","CO\u2082",m0),t("hcho","HCHO",m0,3),t("temperature","Temp",z1,1),t("humidity","Humidity",k5),e}view(){let e=this.lcdScreens(),t=e.length?e[Math.floor(Date.now()/6e3)%e.length]:{value:"--",unit:"",label:""},C=this.band();return{on:this.on(),auto:this.auto(),speed:this.speed(),night:this.night(),lcdValue:t.value,lcdUnit:t.unit,lcdLabel:t.label,aqColor:C.color,aqLevel:Math.max(.12,C.level),dark:this.dark,finish:this._config?.finish??"white_silver"}}renderStage(){return gt(this.view(),this.uid)}renderOverlay(){let e=this.band(),t=this.pm25();return x`<div class="hero left">
      <div class="big" style="font-size:clamp(1.5rem, 7cqi, 2.3rem)">
        <span class="aq-dot" style="background:${e.color};color:${e.color}"></span>${e.label}
      </div>
      <div class="cap">Indoor air quality</div>
      ${t!==void 0?x`<div class="cap2">PM2.5 · ${this.fmt(t)} µg/m³</div>`:b}
    </div>`}wantsAnimation(){return this.on()||Math.abs(this.pose.value)>.5}onFrame(e){let t=this.on(),C=Math.min(350,this.span());if(t&&this.oscillating()){let V=11/Math.max(12,C/2);this.phase+=V*e,this.pose.value=C/2*Math.sin(this.phase)}else this.pose.step(0,e);s6(this.renderRoot,this.pose.value),this.field&&this.updateAir(this.field,this.pose.value)}updated(e){super.updated(e),s6(this.renderRoot,this.pose.value)}syncEffects(e){this.updateAir(e,this.pose.value);let t=this.pm25()??10,C=this.on(),V=this.dark,i=C?Math.min(9,.6+t/7)*(.5+this.speed()/12):0,o=(a2.top+a2.bottom)/2,L=(a2.bottom-a2.top)/2;for(let a of[-1,1])e.set(`dust${a}`,{kind:"dot",x:b0+a*(T3+70),y:o,spreadX:40,spreadY:L-4,rate:i,angle:a<0?0:Math.PI,cone:.3,speed:[16,30],life:[2.4,3.6],size:[1.3,.7],alpha:V?.6:.5,color:V?"196,184,166":"128,114,96",turbulence:5,fadeIn:.3,clip:a<0?[0,a2.top,b0-T3-1,a2.bottom-a2.top]:[b0+T3+1,a2.top,O3[0]-b0-T3,a2.bottom-a2.top]})}updateAir(e,t){let C=this.on(),V=t*Math.PI/180,i=Math.cos(V),o=Math.sin(V),L=this.speed(),a=this.back(),n=this.dark;yt(t).forEach((s,M)=>{let l=`air${M}`;if(!C){e.set(l,null);return}let d=s.x<b0?-1:1,m=d*.6*Math.abs(i)+o*(a?-.45:1),A=Math.min(1.2,Math.max(.15,Math.abs(m)));e.set(l,{kind:"streak",x:s.x+d*2,y:(s.top+s.bottom)/2,spreadX:1.5,spreadY:(s.bottom-s.top)/2,rate:(2.5+L*1.5)*Math.min(1.4,Math.max(.25,Math.abs(m)/.6))*(a?.45:1),angle:m>=0?0:Math.PI,cone:.16,speed:[(38+L*8)*A,(58+L*11)*A],life:[.55,.95],size:[1.1,.4],alpha:(n?.2:.17)*(a?.6:1),color:n?"205,225,255":"92,124,176",drag:.5,turbulence:4,fadeIn:.3})})}renderControls(){let e=this.on(),t=(this.attr("fan","preset_modes")??["auto","manual"]).map(l=>l.toLowerCase()),C=[{value:"auto",label:"Auto",icon:Z5},{value:"manual",label:"Manual",icon:w9}].filter(l=>t.includes(l.value)),V=this.num("fan","supported_features")??63,i=(V&2)===2,o=(V&4)===4,L=(this.attr("oscillation","options")??[]).filter(l=>/\d/.test(l)),a=this.pending("oscMode",this.st("oscillation")),n=this.night(),s=Number(this.pending("sleep",this.st("sleep_timer"))??0),M=this.st("monitoring")==="on";return x`
      ${C.length>1?x`<aa-segmented
            .options=${C}
            .value=${e?this.auto()?"auto":"manual":""}
            label="Mode"
            @value-changed=${l=>this.setPreset(l.detail.value)}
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
          @value-changed=${l=>this.setSpeed(l.detail.value)}
        ></aa-slider>
      </div>
      ${i?x`<div class="row">
            <div class="row-head"><span>Oscillation</span><span class="val">${this.oscillating()?`${this.span()}\xB0`:"Off"}</span></div>
            <aa-segmented
              .options=${[{value:"off",label:"Off"},...L.map(l=>({value:l,label:l}))]}
              .value=${this.oscillating()?a??"":"off"}
              label="Oscillation"
              @value-changed=${l=>this.setOsc(l.detail.value)}
            ></aa-segmented>
          </div>`:b}
      <div class="chips">
        ${o?x`<button class="chip ${this.back()?"on":""}" @click=${()=>this.toggleDir()}
              title="Front airflow cools you; diffused airflow purifies without a breeze">
              ${B(this.back()?l3:N9)} Airflow
              <span class="state">${this.back()?"Diffused":"Front"}</span>
            </button>`:b}
        ${this.ent("night_mode")?x`<button class="chip ${n?"on":""}" @click=${()=>this.toggle("night_mode","night",n)}>
              ${B(f3)} Night mode <span class="state">${n?"On":"Off"}</span>
            </button>`:b}
        ${this.ent("sleep_timer")?x`<button class="chip ${s>0?"on":""}" @click=${()=>this.cycleSleep(s)} title="Tap to cycle">
              ${B(h3)} Sleep timer
              <span class="state">${s>0?s>=60?`${+(s/60).toFixed(1)} h`:`${s} min`:"Off"}</span>
            </button>`:b}
        ${this.ent("monitoring")?x`<button class="chip ${M?"on":""}" @click=${()=>this.toggle("monitoring","mon",M)}
              title="Keep sensing air quality while the fan is off">
              ${B(W9)} Monitoring <span class="state">${M?"On":"Off"}</span>
            </button>`:b}
      </div>
      ${this.renderFilters()} ${this.renderHistory()}
    `}renderHistory(){let e=this.hist?.bars??[];if(!this.historyHours()||e.length<3)return b;let t=this.pm25();return x`<div class="history" @click=${()=>this.moreInfo(this.eid("pm25"))}>
      <div class="section-title">
        <span>PM2.5 · last ${this.historyHours()} h</span>
        ${t!==void 0?x`<span class="aside">now ${this.fmt(t)} µg/m³</span>`:b}
      </div>
      ${F5(e,"\xB5g/m\xB3",1)}
    </div>`}renderFilters(){let e=[["hepa","HEPA"],["carbon","Carbon"]].filter(([t])=>this.num(t)!==void 0);return e.length?x`<div class="filters">
      ${e.map(([t,C])=>{let V=this.num(t)??0;return x`<div class="filter" @click=${()=>this.moreInfo(this.eid(t))}>
          <span>${C} filter</span>
          <div class="bar"><i class=${V<=15?"low":""} style="width:${Math.max(2,Math.min(100,V))}%"></i></div>
          <b>${this.fmt(V)}%</b>
        </div>`})}
    </div>`:b}fanId(){return this.eid("fan")}setPreset(e){let t=this.fanId();t&&(this.setPending("preset",e),this.setPending("power",!0),this.call("fan","set_preset_mode",{entity_id:t,preset_mode:e}))}setSpeed(e){let t=this.fanId();if(!t)return;let C=e*10;this.setPending("pct",C),this.setPending("preset","manual"),this.setPending("power",!0),this.call("fan","set_percentage",{entity_id:t,percentage:C})}setOsc(e){let t=this.fanId();if(!t)return;if(e==="off"){this.setPending("osc",!1),this.call("fan","oscillate",{entity_id:t,oscillating:!1});return}this.setPending("osc",!0),this.setPending("oscMode",e);let C=this.eid("oscillation");C?this.call("select","select_option",{entity_id:C,option:e}):this.call("fan","oscillate",{entity_id:t,oscillating:!0})}toggleDir(){let e=this.fanId();if(!e)return;let t=this.back()?"forward":"reverse";this.setPending("dir",t),this.call("fan","set_direction",{entity_id:e,direction:t})}toggle(e,t,C){let V=this.eid(e);V&&(this.setPending(t,C?"off":"on"),this.call("switch",C?"turn_off":"turn_on",{entity_id:V}))}cycleSleep(e){let t=this.eid("sleep_timer");if(!t)return;let C=Zt.findIndex(i=>i>e),V=C<0?0:Zt[C];this.setPending("sleep",String(V)),this.call("number","set_value",{entity_id:t,value:V})}};R3.styles=[r1,n1,x0,E`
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
    `];var QV="(?:_\\d+)?$",jV=H=>new RegExp(`_${H}${QV}`);function d6(H,r){return Object.values(H.entities??{}).filter(e=>e.device_id===r&&H.states[e.entity_id]).map(e=>e.entity_id)}function I2(H,r,e){let t=jV(e);return H.find(C=>C.startsWith(`${r}.`)&&t.test(C))}function p6(H){let r=new Set;for(let e of Object.values(H.entities??{}))e.platform==="ldata"&&e.device_id&&r.add(e.device_id);return[...r].filter(e=>{let t=H.devices?.[e];return!t||t.via_device_id?!1:d6(H,e).some(V=>/_frequency_leg_1(?:_\d+)?$/.test(V)||/_cloud_connected(?:_\d+)?$/.test(V))})}function $t(H,r){let e=H.devices?.[r],t=d6(H,r),C={deviceId:r,name:e?.name_by_user||e?.name||"Panel",powerSource:"none",breakers:[],daily:I2(t,"sensor","daily_consumption"),volts1:I2(t,"sensor","volts_leg_1"),volts2:I2(t,"sensor","volts_leg_2"),freq:I2(t,"sensor","frequency_leg_1"),watts1:I2(t,"sensor","watts_leg_1"),watts2:I2(t,"sensor","watts_leg_2")},V=t.find(i=>i.startsWith("sensor.")&&/_watts(?:_\d+)?$/.test(i)&&!/_leg_\d/.test(i));V&&(C.power=V,C.powerSource="panel");for(let i of Object.values(H.devices??{})){if(i.via_device_id!==r)continue;let o=d6(H,i.id),L=I2(o,"binary_sensor","status"),a=o.find(s=>s.startsWith("sensor.")&&/_watts(?:_\d+)?$/.test(s)),n=i.name_by_user||i.name||"";if(L){let s=H.states[L]?.attributes??{};C.breakers.push({deviceId:i.id,name:n,power:a,daily:I2(o,"sensor","daily_consumption"),status:L,state:I2(o,"sensor","breaker_state"),position:Number(s.position)||void 0,poles:Number(s.poles)||void 0,rating:Number(s.rating)||void 0})}else a&&/grid/i.test(n)&&(C.power=a,C.powerSource="ct",C.gridConsumption=o.find(s=>s.startsWith("sensor.")&&/_consumption(?:_\d+)?$/.test(s)&&!/daily/.test(s)))}return C}function Z0(H,r){let e=new Set;for(let t of Object.values(H.entities??{}))t.platform==="national_grid_us"&&t.device_id&&e.add(t.device_id);return[...e].filter(t=>{let C=H.devices?.[t],V=`${C?.model??""} ${C?.name??""}`.toLowerCase();return!!C&&V.includes(r)&&V.includes("meter")})}function H4(H,r){return H.devices?.[r]?.identifiers?.find(([t])=>t==="national_grid_us")?.[1]}function I5(H,r){return`national_grid_us:${H}_${r}`.toLowerCase()}function V4(H,r){return H.devices?.[r]?.via_device_id??void 0}function i4(H){let r=/^(\d{4})-(\d{2})-(\d{2})/.exec(H??"");return r?`Read monthly \xB7 next read ${new Date(Number(r[1]),Number(r[2])-1,Number(r[3])).toLocaleDateString(void 0,{month:"short",day:"numeric"})}`:"Read monthly \xB7 usage from bills"}var o4=[460,300],A6={x:150,y:151},o1=128,m6=114;function B3(H,r,e=6){if(H===void 0||!Number.isFinite(H))return" ".repeat(e-1)+"-";let t=Math.abs(H).toFixed(r);t.replace(".","").length>e&&(t=Math.round(Math.abs(H)).toString().slice(-e));let V=t.replace(".","").length;return" ".repeat(Math.max(0,e-V))+t}function c6(H,r,e,t,C){let V=[],i=H,o=0;for(let L of(C+"X9Z2Q7").repeat(6)){let a=L.charCodeAt(0)+o++,n=.35+a%3*.32,s=.3+(a>>2)%3*.28;if(i+n>H+e)break;V.push(g`<rect x=${i.toFixed(2)} y=${r} width=${n.toFixed(2)} height=${t} />`),i+=n+s}return g`<g fill="#202224">${V}</g>`}function KV(H,r){let e=A6.x-60,t=A6.y-66,C=108,V=32,i="#1b1e19",o="rgba(20,24,18,0.07)";return g`
    <!-- raised bezel -->
    <rect x=${e-7} y=${t-6} width=${C+14} height=${V+12} rx="3" fill="#e9e9e5" />
    <rect x=${e-7} y=${t-6} width=${C+14} height=${V+12} rx="3" fill="none" stroke="#9c9e98" stroke-width="0.8" />
    <rect x=${e-5} y=${t+V+3.4} width=${C+10} height="1.6" fill="#000" opacity="0.08" />
    <rect x=${e-1.2} y=${t-1.2} width=${C+2.4} height=${V+2.4} rx="1.2" fill="#7c8077" />
    <rect x=${e} y=${t} width=${C} height=${V} rx="0.8" fill=${`url(#${r}-lcd)`} />
    <!-- item id -->
    ${O5(H.lcdId,e+4,t+4.5,4.2,7.6,{on:i,off:o,weight:.22,slant:.06},.35)}
    <!-- main register -->
    ${O5(H.lcdMain,e+17,t+4.5,9.4,17.5,{on:i,off:o,weight:.2,slant:.07},.3)}
    <text x=${e+92.5} y=${t+21.5} font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="5.6" fill=${i}>${H.lcdUnit}</text>
    <!-- energy-flow (virtual disk) indicator; segments lit per frame -->
    <g class="disk" transform=${`translate(${e+17} ${t+25.2})`}>
      ${Array.from({length:6},(L,a)=>g`<path class="dseg" d=${H.reverse?`M${a*6+4} 0 L${a*6} 1.8 L${a*6+4} 3.6 Z`:`M${a*6} 0 L${a*6+4} 1.8 L${a*6} 3.6 Z`}
        fill=${i} opacity="0.1" />`)}
    </g>
    <text x=${e+58} y=${t+28.6} font-family="Helvetica, Arial, sans-serif" font-size="3.4" font-weight="700" fill=${i} opacity=${H.reverse?1:.12}>REC</text>
    <text x=${e+67} y=${t+28.6} font-family="Helvetica, Arial, sans-serif" font-size="3.4" font-weight="700" fill=${i} opacity=${H.reverse?.12:1}>DEL</text>
    <!-- network signal -->
    <g transform=${`translate(${e+96} ${t+25})`} fill=${i}>
      <rect x="0" y="2.6" width="1.4" height="1.4" /><rect x="2.2" y="1.4" width="1.4" height="2.6" /><rect x="4.4" y="0" width="1.4" height="4" />
    </g>
    <!-- glass glare -->
    <path d=${`M${e} ${t} H${e+C} V${t+9} Q${e+C*.5} ${t+13} ${e} ${t+8} Z`} fill="#fff" opacity="0.13" />`}function Ot(H,r){let e=o=>`${r}-${o}`,t=o=>`url(#${e(o)})`,{x:C,y:V}=A6,i="Helvetica, Arial, sans-serif";return x`<svg viewBox="0 0 ${o4[0]} ${o4[1]}" preserveAspectRatio="xMidYMid meet" role="img"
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
    <circle cx=${C+6} cy=${V+9} r=${o1+14} fill=${t("shadow")} />
    <!-- socket sealing ring -->
    <circle cx=${C} cy=${V} r=${o1+7} fill="none" stroke=${t("ring")} stroke-width="9" />
    <circle cx=${C} cy=${V} r=${o1+2.4} fill="#2a2d31" />
    <!-- clear cover: side wall seen towards the lower right -->
    <circle cx=${C+4} cy=${V+6} r=${o1-1} fill=${t("side")} />
    <!-- face plate -->
    <circle cx=${C} cy=${V} r=${m6+5} fill="#bfc0ba" />
    <circle cx=${C} cy=${V} r=${m6} fill=${t("face")} />
    <circle cx=${C} cy=${V} r=${m6-1} fill="none" stroke="#fff" stroke-opacity="0.6" stroke-width="1" />
    <!-- molded side ribs and mounting notches -->
    ${[-1,1].map(o=>g`<path d=${`M${C+o*96} ${V-50} Q${C+o*106} ${V} ${C+o*96} ${V+50}`} fill="none" stroke="#b9bab4" stroke-width="5" opacity="0.7" />`)}
    ${[[-62,-86],[62,-86],[-64,88],[66,86]].map(([o,L])=>g`<rect x=${C+o-3} y=${V+L-2} width="6" height="4" rx="1" fill="#2b2d30" opacity="0.75" transform=${`rotate(${Math.atan2(L,o)*57.3+90} ${C+o} ${V+L})`} />`)}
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
      ${c6(40,12.4,34,3,H.meterNumber)}
      <rect x="77" y="3" width="10" height="8" rx="1.6" fill="none" stroke="#1b1c1e" stroke-width="0.5" />
      <text x="82" y="8.6" text-anchor="middle" font-family=${i} font-weight="700" font-size="3.4" fill="#1b1c1e">Wi‑Fi</text>
      ${[0,1,2,3].map(o=>g`<rect x="3" y=${11.6+o*1.3} width=${o%2?26:31} height="0.5" fill="#3a3c3f" />`)}
    </g>

    ${KV(H,r)}

    <!-- tab slides -->
    ${[-1,1].map(o=>{let L=C+(o<0?-62:6),a=V-4;return g`<g>
        <path d=${`M${L} ${a-2.2} H${L+38} M${L} ${a+2.2} H${L+38}`} stroke="#6b6d6a" stroke-width="1.6" stroke-linecap="round" />
        <circle cx=${o<0?L+2:L+36} cy=${a} r="5.2" fill="#cfd0cb" stroke="#7d7f7b" stroke-width="0.8" />
        <circle cx=${o<0?L+1.4:L+35.4} cy=${a-1} r="2" fill="#fff" opacity="0.5" />
      </g>`})}
    <!-- optical port -->
    <g transform=${`translate(${C+52} ${V-10})`}>
      <rect x="-16" y="-15" width="32" height="30" rx="7" fill=${t("port")} stroke="#7b8188" stroke-width="0.8" />
      <rect x="-11" y="-6" width="22" height="12" rx="6" fill="#2d3034" />
      <rect x="-9" y="-4" width="18" height="8" rx="4" fill="#8e959c" />
      <rect x="-1" y="-4" width="2" height="8" fill="#3a3e43" />
      ${[[-12.5,-11.5],[12.5,-11.5],[-12.5,11.5],[12.5,11.5]].map(([o,L])=>g`<circle cx=${o} cy=${L} r="1.3" fill="#5a6066" />`)}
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
      ${c6(C-50,V+26,100,6,H.meterNumber+"A")}
      <text x=${C} y=${V+36} font-size="3.2" text-anchor="middle">*${H.meterNumber.padStart(10,"0")}000*</text>
      <text x=${C} y=${V+47.5} font-size="12" font-weight="700" text-anchor="middle" letter-spacing="0.4">${H.meterNumber}</text>
      <text x=${C} y=${V+56} font-size="5" font-weight="700" text-anchor="middle">Landis+Gyr</text>
      <text x=${C-50} y=${V+58} font-size="3.6">-412</text>
      <text x=${C-50} y=${V+62.5} font-size="3.6">0624</text>
      ${c6(C-34,V+58.5,66,4,H.meterNumber+"B")}
      <text x=${C} y=${V+68} font-size="4.2" text-anchor="middle" letter-spacing="0.6">${H.meterNumber.split("").reverse().join("").slice(0,9).replace(/(\d{3})(?=\d)/g,"$1 ")}</text>
    </g>

    <!-- clear polycarbonate cover -->
    <circle cx=${C} cy=${V} r=${o1} fill=${t("cover")} />
    <circle cx=${C} cy=${V} r=${o1} fill="none" stroke="#fff" stroke-opacity="0.55" stroke-width="1.4" />
    <circle cx=${C} cy=${V} r=${o1-6} fill="none" stroke="#fff" stroke-opacity="0.18" stroke-width="1" />
    <path d=${`M${C-o1*.86} ${V-o1*.32} A${o1} ${o1} 0 0 1 ${C+o1*.2} ${V-o1*.97}
      A${o1*.8} ${o1*.8} 0 0 0 ${C-o1*.86} ${V-o1*.32} Z`} fill=${t("glare")} />
    <path d=${`M${C+o1*.62} ${V+o1*.62} A${o1} ${o1} 0 0 1 ${C+o1*.12} ${V+o1*.93}`}
      fill="none" stroke="#fff" stroke-opacity="0.4" stroke-width="2.4" stroke-linecap="round" />
  </svg>`}function u6(H,r,e){let t=H.querySelectorAll(".dseg"),C=Math.floor(r*t.length)%Math.max(1,t.length);t.forEach((V,i)=>V.setAttribute("opacity",i===C?"1":i===(C+t.length-1)%t.length?"0.35":"0.1")),H.querySelector(".test-led")?.setAttribute("opacity",e.toFixed(3)),H.querySelector(".test-glow")?.setAttribute("opacity",(e*.9).toFixed(3))}var v2="1234567890",Tt="demo_ng_electric",Pt="demo_ng_gas",F3="demo_ng_account",L4="demo_ldata_panel",Rt=.2911,a4=[["Furnace Blower",1,1,15,420],["Kitchen Fridge",2,1,20,150],["Heat Pump",3,2,40,1850],["Dishwasher",4,1,20,0],["Office",6,1,15,210],["Living Room",8,1,15,95],["Clothes Dryer",9,2,30,0],["Water Heater",10,2,30,0],["Basement Outlets",12,1,20,530]],h6=H=>H.toLowerCase().replace(/[^a-z0-9]+/g,"_");function n4(H="electric",r={}){let e=r.ami??!0,t=r.ldata??!0,C=r.vicare??"full",V=e?"AMI Smart Meter":"Standard Meter",i=K(F3,"National Grid","",`National Grid ${v2}`,{model:null,entry_type:"service",identifiers:[["national_grid_us",v2]]}),o=K(Tt,"National Grid",`Electric ${V}`,`Electric Meter ${v2}-100`,{serial_number:"58213907",via_device_id:F3,identifiers:[["national_grid_us",`${v2}_100`]]}),L=K(Pt,"National Grid",`Gas ${V}`,`Gas Meter ${v2}-200`,{serial_number:"03017744",via_device_id:F3,identifiers:[["national_grid_us",`${v2}_200`]]}),a=K(L4,"Leviton","DAU","Main Panel",{hw_version:"LDATA"}),n=K("demo_vicare","Viessmann","E3 Vitodens 100 0421","Vitodens 100",{serial_number:"7735400000000000"}),s=[{entity_id:"binary_sensor.vitodens_100_burner",state:"on",attributes:{friendly_name:"Vitodens 100 Burner",device_class:"running"},reg:{device_id:"demo_vicare",platform:"vicare",translation_key:"burner"}},{entity_id:"sensor.vitodens_100_burner_modulation",state:"46",attributes:{friendly_name:"Vitodens 100 Burner modulation",unit_of_measurement:"%",state_class:"measurement"},reg:{device_id:"demo_vicare",platform:"vicare",translation_key:"burner_modulation"}},{entity_id:"binary_sensor.vitodens_100_dhw_charging",state:"off",attributes:{friendly_name:"Vitodens 100 DHW charging",device_class:"running"},reg:{device_id:"demo_vicare",platform:"vicare",translation_key:"domestic_hot_water_charging"}},{entity_id:"sensor.vitodens_100_heating_gas_consumption_today",state:"4.6",attributes:{friendly_name:"Vitodens 100 Heating gas consumption today",unit_of_measurement:"m\xB3",device_class:"gas",state_class:"total_increasing"},reg:{device_id:"demo_vicare",platform:"vicare",translation_key:"gas_consumption_heating_today"}},{entity_id:"sensor.vitodens_100_dhw_gas_consumption_today",state:"0.8",attributes:{friendly_name:"Vitodens 100 DHW gas consumption today",unit_of_measurement:"m\xB3",device_class:"gas",state_class:"total_increasing"},reg:{device_id:"demo_vicare",platform:"vicare",translation_key:"hotwater_gas_consumption_today"}}],M=C==="none"?[]:C==="burner"?s.filter(p=>!p.entity_id.includes("gas_consumption")):s,l=a4.map(([p,c])=>K(`demo_breaker_${c}`,"Leviton","LB120-ST",p,{via_device_id:L4})),d=(p,c,y)=>{let Z=y==="electric"?"kWh":"thm",S=y==="electric"?"742":"78",w=y==="electric"?"213.48":"121.06",k=y==="electric"?"0.2877":"1.5521",P=y==="electric"?"23.9":"2.5";return[{entity_id:`sensor.${c}_last_billing_usage`,state:S,attributes:{unit_of_measurement:Z,device_class:"energy",friendly_name:"Last Billing Usage"},reg:{device_id:p,translation_key:"energy_usage"}},{entity_id:`sensor.${c}_last_billing_cost`,state:w,attributes:{unit_of_measurement:"USD",device_class:"monetary",friendly_name:"Last Billing Cost"},reg:{device_id:p,translation_key:"energy_cost"}},{entity_id:`sensor.${c}_avg_cost_per_unit`,state:k,attributes:{unit_of_measurement:`USD/${Z}`,friendly_name:"Avg Cost per Unit"},reg:{device_id:p,translation_key:"cost_per_unit"}},{entity_id:`sensor.${c}_last_bill_avg_daily_usage`,state:P,attributes:{unit_of_measurement:Z,device_class:"energy",friendly_name:"Last Bill Avg Daily Usage"},reg:{device_id:p,translation_key:"last_bill_avg_daily_usage"}},{entity_id:`binary_sensor.${c}_smart_meter`,state:e?"on":"off",attributes:{friendly_name:"Smart Meter"},reg:{device_id:p,translation_key:"has_smart_meter",entity_category:"diagnostic"}}]},m=[["watts","0","W","power"],["amps","0","A","current"],["watts_leg_1","0","W","power"],["watts_leg_2","0","W","power"],["volts_leg_1","121.4","V","voltage"],["volts_leg_2","120.9","V","voltage"],["frequency_leg_1","60.00","Hz","frequency"],["frequency_leg_2","60.00","Hz","frequency"],["daily_consumption","14.62","kWh","energy"]].map(([p,c,y,Z])=>({entity_id:`sensor.main_panel_${p}`,state:c,attributes:{unit_of_measurement:y,device_class:Z,friendly_name:`Main Panel ${p.replace(/_/g," ")}`},reg:{device_id:L4,translation_key:void 0}}));m.push({entity_id:"binary_sensor.main_panel_cloud_connected",state:"on",attributes:{device_class:"connectivity"},reg:{device_id:L4}}),m.push({entity_id:"sensor.main_panel_daily_consumption_cost",state:(14.62*Rt).toFixed(2),attributes:{unit_of_measurement:"USD",device_class:"monetary",state_class:"total",friendly_name:"Main Panel daily consumption cost"},reg:{device_id:void 0,platform:"energy"}});for(let[p,c,y,Z,S]of a4){let w=h6(p),k=`demo_breaker_${c}`;m.push({entity_id:`binary_sensor.${w}_status`,state:"on",attributes:{friendly_name:`${p} Status`,position:c,poles:y,rating:Z,model:"LB120-ST",leg:String(1+Math.floor((c-1)/2)%2)},reg:{device_id:k,entity_category:"diagnostic"}},{entity_id:`sensor.${w}_watts`,state:String(S),attributes:{friendly_name:`${p} Watts`,unit_of_measurement:"W",device_class:"power"},reg:{device_id:k}},{entity_id:`sensor.${w}_daily_consumption`,state:(S/400).toFixed(2),attributes:{friendly_name:`${p} Daily consumption`,unit_of_measurement:"kWh",device_class:"energy"},reg:{device_id:k}})}let A=[{entity_id:`sensor.national_grid_${v2}_current_bill`,state:"334.54",attributes:{unit_of_measurement:"USD",device_class:"monetary",due_date:v6(13),statement_date:v6(-8),status:"UNPAID",total_due:334.54},reg:{device_id:F3,translation_key:"current_bill_amount"}},{entity_id:`sensor.national_grid_${v2}_next_reading_date`,state:v6(21),attributes:{device_class:"date"},reg:{device_id:F3,translation_key:"next_reading_date",entity_category:"diagnostic"}}],u=[{entity_id:"climate.hallway_thermostat",state:"heat",attributes:{friendly_name:"Furnace",hvac_action:"heating",current_temperature:67.5,temperature:69,hvac_modes:["off","heat"]},reg:{device_id:"demo_thermostat",platform:"ecobee"}},...M,...d(Tt,`electric_meter_${v2}_100`,"electric"),...d(Pt,`gas_meter_${v2}_200`,"gas"),...A,...t?m:[]].map(p=>({...p,reg:{...p.reg}})),h=0;return{platform:"national_grid_us",device:H==="electric"?o:L,extraDevices:[i,H==="electric"?L:o,...t?[a,...l]:[],...C==="none"?[]:[n]],entities:u.map(p=>({...p,reg:{...p.reg,platform:p.reg?.platform??(p.entity_id.includes("main_panel")||a4.some(([c])=>p.entity_id.includes(h6(c)))?"ldata":"national_grid_us")}})),tick(p,c){h+=c;let y=h%65<40;p.set("climate.hallway_thermostat",void 0,{hvac_action:y?"heating":"idle"});let Z=h%180>150,S=y||Z,w=S?Z?78:30+18*Math.sin(h/11)+8:0;if(p.set("binary_sensor.vitodens_100_burner",S?"on":"off"),p.set("binary_sensor.vitodens_100_dhw_charging",Z?"on":"off"),p.set("sensor.vitodens_100_burner_modulation",w.toFixed(0)),S){let I=12e4*(w/100)/1037/35.3147/3600*c,W=Z?"sensor.vitodens_100_dhw_gas_consumption_today":"sensor.vitodens_100_heating_gas_consumption_today";p.set(W,(Number(p.get(W)?.state??0)+I).toFixed(3))}let k=0,P=0,U=0;for(let[I,W,e1,,j]of a4){let _1=h6(I),O=j;I==="Heat Pump"&&(O=Math.sin(h/50)>-.2?1700+Math.sin(h/3)*120:0),I==="Kitchen Fridge"&&(O=Math.sin(h/23)>0?145+Math.random()*10:4),I==="Clothes Dryer"&&(O=Math.sin(h/37)>.55?5200+Math.random()*80:0),I==="Dishwasher"&&(O=Math.sin(h/29+1)>.7?1150:2),I==="Furnace Blower"&&(O=380+Math.sin(h/5)*30),I==="Office"&&(O=190+Math.random()*40),p.set(`sensor.${_1}_watts`,O.toFixed(0)),k+=O,e1===2?(P+=O/2,U+=O/2):Math.floor((W-1)/2)%2===0?P+=O:U+=O}p.set("sensor.main_panel_watts",k.toFixed(0)),p.set("sensor.main_panel_watts_leg_1",P.toFixed(0)),p.set("sensor.main_panel_watts_leg_2",U.toFixed(0)),p.set("sensor.main_panel_amps",(k/240).toFixed(1)),p.set("sensor.main_panel_volts_leg_1",(121.2+Math.sin(h/7)*.4).toFixed(1)),p.set("sensor.main_panel_volts_leg_2",(120.8+Math.cos(h/9)*.4).toFixed(1));let G=Number(p.get("sensor.main_panel_daily_consumption")?.state??0)+k*c/36e5;p.set("sensor.main_panel_daily_consumption",G.toFixed(2)),p.set("sensor.main_panel_daily_consumption_cost",(G*Rt).toFixed(2))},ws(p,c){if(c.type!=="recorder/statistics_during_period")return;let y={},Z=new Date(c.start_time).getTime(),S=Math.max(1,Math.round((Date.now()-Z)/864e5));for(let w of c.statistic_ids)w.startsWith("national_grid_us:")&&e===w.includes("_billed_")?y[w]=[]:w.includes("_billed_")?y[w]=YV(w,Z):y[w]=XV(w,Z,S);return y}}}function v6(H){return new Date(Date.now()+H*864e5).toISOString().slice(0,10)}function YV(H,r){let e=H.includes("gas"),t=H.endsWith("_cost"),C=[],V=new Date;V.setHours(0,0,0,0),V.setDate(V.getDate()-9);for(let L=0;L<16;L++)C.unshift(new Date(V)),V=new Date(V),V.setDate(V.getDate()-[30,29,32,31][L%4]);let i=[],o=e?3810:41260;for(let L=0;L+1<C.length;L++){let a=C[L],n=C[L+1],s=Math.round((n.getTime()-a.getTime())/864e5),M=new Date((a.getTime()+n.getTime())/2),l=(1+Math.cos((M.getMonth()+M.getDate()/31-.5)/12*2*Math.PI))/2,d=e?.7+5.4*l:19+7*(1-l)*(1-l)+3*l,m=t?d*(e?1.55:.288):d;for(let A=0;A<s;A++){let v=new Date(a);v.setDate(v.getDate()+A),o+=m,v.getTime()>=r&&i.push({start:v.getTime(),end:v.getTime()+864e5,change:m,sum:o})}}return i}function XV(H,r,e){let t=[];if(H.startsWith("sensor.vitodens_100_")){let L=H.includes("dhw"),a=new Date(r);a.setHours(0,0,0,0);let n=0;for(let s=0;s<e+1;s++){let M=new Date(a.getTime()+s*864e5);if(M.getTime()>Date.now())break;let l=Math.sin(M.getDate()*7.13)*4375.5453,d=l-Math.floor(l),m=L?.6+d*.7:4.2+d*7.5;M.toDateString()===new Date().toDateString()&&(m*=(new Date().getHours()+1)/24),n+=m,t.push({start:M.getTime(),end:M.getTime()+864e5,change:m,sum:n})}return t}let C=H.includes("gas"),V=H.includes("interval"),i=V?0:C?4122:45210,o=new Date(r);o.setHours(0,0,0,0);for(let L=0;L<e+1;L++){let a=new Date(o.getTime()+L*864e5),n=Math.floor((Date.now()-a.getTime())/864e5),s=n<2;if(V!==s||C&&s)continue;let M=Math.sin(a.getDate()*12.9898)*43758.5453,l=M-Math.floor(M),d=C?1.6+l*3.4+(a.getDay()%6===0?1:0):17+l*13+(a.getDay()%6===0?5:0);n===0&&(d*=(new Date().getHours()+new Date().getMinutes()/60)/24),i+=d,t.push({start:a.getTime(),end:a.getTime()+864e5,change:d,sum:i})}return t}var s4=()=>!1,N5=["national_grid_us"],D3=class extends C1{constructor(){super(...arguments);this.primaryRole="usage_bill";this.viewBox=o4;this.defaultName="Electric Meter";this.roleSpecs={usage_bill:{domains:["sensor"],keys:["energy_usage"],platforms:N5},cost_bill:{domains:["sensor"],keys:["energy_cost"],platforms:N5},rate:{domains:["sensor"],keys:["cost_per_unit"],platforms:N5},avg_daily:{domains:["sensor"],keys:["last_bill_avg_daily_usage"],platforms:N5},smart:{domains:["binary_sensor"],keys:["has_smart_meter"],platforms:N5},bill_amount:{domains:["sensor"],keys:["current_bill_amount"],platforms:N5},next_read:{domains:["sensor"],keys:["next_reading_date"],platforms:N5},power:{domains:["sensor"],filter:s4},daily:{domains:["sensor"],filter:s4},reading:{domains:["sensor"],filter:s4},cost_today:{domains:["sensor"],filter:s4}};this.statsAt=0;this.statsKey="";this.wh=0;this.pulseAt=0}static getConfigElement(){return document.createElement("revelo-meter-card-editor")}static getStubConfig(e){return e?.entities&&(Z0(e,"electric").length||p6(e).length)?{}:{demo:!0}}getCardSize(){return 9}demoFixture(){return n4("electric")}hasPower(){return!1}defaultDevice(e){return Z0(e,"electric")[0]}extraCandidates(e){let t=this.deviceId?V4(e,this.deviceId):void 0;return t?e2(e,t):[]}afterResolve(e){let t=this._config?.panel??p6(e)[0];if(this.panel=t?$t(e,t):void 0,!this.roles.cost_today){let C=this.eid("daily")??this.panel?.daily;C&&e.states[`${C}_cost`]&&(this.roles.cost_today=`${C}_cost`)}}isFound(){return!!(this.eid("usage_bill")||this.powerId()||this.eid("reading"))}extraWatched(){let e=this.panel;if(!e)return[];let t=[e.power,e.daily,e.volts1,e.volts2,e.freq,e.watts1,e.watts2,e.gridConsumption];for(let C of e.breakers)t.push(C.power);return t.filter(C=>!!C)}powerId(){return this.eid("power")??this.panel?.power}watts(e){if(!e)return;let t=this.h?.states[e];if(!t)return;let C=parseFloat(t.state);if(Number.isFinite(C))return t.attributes.unit_of_measurement==="kW"?C*1e3:C}val(e){if(!e)return;let t=parseFloat(this.h?.states[e]?.state??"");return Number.isFinite(t)?t:void 0}livePower(){return this.watts(this.powerId())}todayKwh(){return this.val(this.eid("daily")??this.panel?.daily)??this.usage?.days.at(-1)?.value}volts(){let e=this.val(this.panel?.volts1),t=this.val(this.panel?.volts2);return e!==void 0&&t!==void 0?e+t:e}liveDays(){let e=[...this.usage?.days??[]],t=this.val(this.eid("daily")??this.panel?.daily),C=e.findIndex(V=>V.day.toDateString()===new Date().toDateString());return t!==void 0&&C>=0&&this.usage?.source==="panel"&&(e[C]={...e[C],value:t}),e}register(){let e=this._config?.reading_offset??0,t=this.val(this.eid("reading"));if(t!==void 0)return t+e;let C=this._config?.meter_reading,V=this._config?.meter_reading_date,i=this.liveDays(),o=this.val(this.panel?.gridConsumption);return o!==void 0?$3(o,i,C,V,e):$3(this.usage?.register,i,C,V,e)}rate(){return this.num("rate")}money(e,t=2){if(e===void 0)return"\u2014";let C=this.h?.config.currency??"USD";try{return new Intl.NumberFormat(this.h?.locale?.language,{style:"currency",currency:C,maximumFractionDigits:t}).format(e)}catch{return`$${e.toFixed(t)}`}}willUpdate(e){super.willUpdate(e),this.maybeFetchStats()}async maybeFetchStats(){let e=this.h;if(!e)return;let t=k3(this._config?.meter_reading_date),C=Math.min(400,Math.max(this._config?.history_days??14,t?C4(t)+2:0,2)),V=this.deviceId?H4(e,this.deviceId):void 0,i=V?[I5(V,"electric_hourly_usage"),I5(V,"electric_interval_usage")]:[],o=V?I5(V,"electric_billed_usage"):void 0,L=this.panel?.daily,a=`${i.join()}|${L}|${C}`;if(a===this.statsKey&&Date.now()-this.statsAt<600*1e3)return;this.statsKey=a,this.statsAt=Date.now();let n=e.config.time_zone;try{if(i.length){let s=await t2(e,i,G1(C),"day",["change","sum"]);if(a!==this.statsKey)return;let M=i.map(l=>s[l]??[]);if(M.some(l=>l.length)){let l=(w3(M[0])??0)+(w3(M[1])??0);this.usage={days:g0(M,C,n),register:l||void 0,source:"National Grid"},this.bills=void 0,this.requestUpdate();return}}if(o){let s=await t2(e,[o],G1(399),"day",["change"]);if(a!==this.statsKey)return;let M=t4(s[o]??[],n);this.bills=M.length?M:void 0,this.requestUpdate()}if(L){let s=await t2(e,[L],G1(C),"day",["change"]);if(a!==this.statsKey)return;this.usage={days:g0([s[L]??[]],C,n),source:"panel"},this.requestUpdate()}}catch(s){console.debug("[animated-appliances] statistics unavailable",s)}}isOn(){return(this.livePower()??0)>0}standardMeter(){return this.st("smart")==="off"||!!this.bills&&this.usage?.source!=="National Grid"}statusText(){let e=this.livePower(),t=this.todayKwh(),C=[];return e!==void 0&&C.push(e<0?`Exporting ${this.fmt(-e/1e3,2)} kW`:`Using ${this.fmt(e/1e3,2)} kW now`),t!==void 0&&C.push(`${this.fmt(t,1)} kWh today`),C.length?C.join(" \xB7 "):this.standardMeter()?i4(this.st("next_read")):this.usage?`Usage via ${this.usage.source}`:"Waiting for data"}stats(){let e=[],t=this.todayKwh(),C=this.rate(),V=this.num("cost_today");if(t!==void 0)e.push({key:"today",icon:p0,label:"Today",value:this.fmt(t,1),unit:"kWh",sub:V!==void 0?this.money(V):C!==void 0?`\u2248 ${this.money(t*C)}`:void 0,entity:this.eid("daily")??this.panel?.daily});else if(this.standardMeter()){let L=this.num("avg_daily")??(this.bills?.at(-1)?this.bills.at(-1).value/this.bills.at(-1).days:void 0);L!==void 0&&L>0&&e.push({key:"avg",icon:p0,label:"Average day",value:this.fmt(L,1),unit:"kWh",sub:C!==void 0?`\u2248 ${this.money(L*C)} \xB7 last bill`:"Last bill",entity:this.eid("avg_daily")})}let i=this.ent("bill_amount");if(i){let L=i.attributes.due_date?new Date(`${i.attributes.due_date}T12:00:00`):void 0;e.push({key:"bill",icon:p3,label:"Current bill",value:this.money(this.num("bill_amount"),0),sub:L?`${i.attributes.status==="PAID"?"Paid":"Due"} ${L.toLocaleDateString(void 0,{month:"short",day:"numeric"})}`:void 0,entity:i.entity_id})}this.ent("usage_bill")&&e.push({key:"last",icon:d3,label:"Last bill",value:this.fmt(this.num("usage_bill")),unit:"kWh",sub:this.ent("cost_bill")?this.money(this.num("cost_bill")):void 0,entity:this.eid("usage_bill")}),C!==void 0&&e.push({key:"rate",icon:_5,label:"Rate",value:`${this.fmt(C*100,1)}\xA2`,unit:"/kWh",entity:this.eid("rate")});let o=this.volts();return o!==void 0&&e.length<4&&e.push({key:"v",icon:u3,label:"Service",value:this.fmt(o,0),unit:"V",sub:this.panel?.freq?`${this.fmt(this.val(this.panel.freq),2)} Hz`:void 0}),e}lcdScreens(){let e=[],t=this.register();t!==void 0&&e.push({id:"01",main:B3(Math.floor(t),0),unit:"kWh"});let C=this.livePower();C!==void 0&&e.push({id:"02",main:B3(Math.abs(C)/1e3,3),unit:"kW"});let V=this.volts();V!==void 0&&e.push({id:"03",main:B3(V,1),unit:"V"});let i=this.val(this.panel?.freq);return i!==void 0&&e.push({id:"04",main:B3(i,2),unit:"Hz"}),e.length||e.push({id:"88",main:"888888",unit:""}),e}view(){let e=this.lcdScreens(),t=e[Math.floor(Date.now()/5e3)%e.length],C=this.deviceId?this.h?.devices?.[this.deviceId]?.serial_number:void 0;return{lcdMain:t.main,lcdId:t.id,lcdUnit:t.unit,reverse:(this.livePower()??0)<0,meterNumber:(C??"00000000").replace(/\D/g,"").slice(-8).padStart(8,"0"),formLine:"CL200 FORM 2S 240V 3W 60Hz TA=30 Kh 1.0 Kt 1",dark:this.dark}}renderStage(){return Ot(this.view(),this.uid)}renderOverlay(){let e=this.livePower(),t=this.watts(this.panel?.watts1),C=this.watts(this.panel?.watts2),V=(t??0)+(C??0);return x`<div class="hero right" style="top:24%;max-width:34%">
      <div class="big">${e!==void 0?this.fmt(Math.abs(e)/1e3,2):"\u2014"}<span class="u">kW</span></div>
      <div class="cap">${e!==void 0&&e<0?"Exporting now":"Live demand"}</div>
      ${t!==void 0&&C!==void 0&&V>0?x`<div class="cap2">L1 ${this.fmt(t/1e3,2)} · L2 ${this.fmt(C/1e3,2)}</div>
            <div class="legs" style="width:120px" title="Leg balance">
              <div class="l" style="flex-grow:${t}"></div><div class="l l2" style="flex-grow:${C}"></div>
            </div>`:b}
    </div>`}wantsAnimation(){return Math.abs(this.livePower()??0)>.5}onFrame(e,t){let C=this._config?.kh??1,V=Math.abs(this.livePower()??0);for(this.wh+=V*e/3600;this.wh>=C;)this.wh-=C,this.pulseAt=t;let i=Math.max(0,1-(t-this.pulseAt)/110);u6(this.renderRoot,this.wh/C,i)}updated(e){super.updated(e),u6(this.renderRoot,this.wh/(this._config?.kh??1),0)}connectedCallback(){super.connectedCallback(),this.lcdTimer??=setInterval(()=>this._visible&&this.bump(),5e3)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.lcdTimer),this.lcdTimer=void 0}renderControls(){return x`${this.renderCircuits()}${this.renderHistory()}`}renderCircuits(){let e=this._config?.circuits??6,t=this.panel;if(!t||!e)return b;let C=t.breakers.map(o=>({b:o,w:this.watts(o.power)??0})).filter(o=>o.b.power).sort((o,L)=>Math.abs(L.w)-Math.abs(o.w)).slice(0,e);if(!C.length)return b;let V=Math.max(...C.map(o=>Math.abs(o.w)),1),i=this.volts();return x`<div>
      <div class="section-title">
        <span>Circuits now</span>
        <span class="aside">${t.name}${i!==void 0?` \xB7 ${this.fmt(i,0)} V`:""}</span>
      </div>
      <div class="circuits">
        ${C.map(({b:o,w:L})=>x`<div class="circuit" @click=${()=>this.moreInfo(o.power)} title=${o.name}>
            <span class="n">${o.name}${o.position?x`<small>#${o.position}${o.poles===2?`/${o.position+2}`:""}</small>`:b}</span>
            <div class="track"><i style="width:${(Math.abs(L)/V*100).toFixed(1)}%"></i></div>
            <span class="w">${Math.abs(L)>=1e3?`${this.fmt(L/1e3,2)} kW`:`${this.fmt(L)} W`}</span>
          </div>`)}
      </div>
    </div>`}renderHistory(){let e=this._config?.history_days??14;if(!e)return b;if(!this.usage?.days.length)return this.bills?e4(this.bills,"kWh"):b;let t=new Date().toDateString(),C=this.val(this.eid("daily")??this.panel?.daily),V=this.usage.days.slice(-e).map(i=>{let o=i.day.toDateString()===t,L=o&&C!==void 0?C:i.value;return{label:i.day.toLocaleDateString(void 0,{weekday:"narrow"}),value:L,highlight:o,partial:o,title:`${i.day.toLocaleDateString(void 0,{weekday:"short",month:"short",day:"numeric"})}: ${L.toFixed(1)} kWh`}});return x`<div>
      <div class="section-title"><span>Last ${e} days</span><span class="aside">kWh · ${this.usage.source}</span></div>
      ${F5(V,"kWh")}
    </div>`}};D3.styles=[r1,n1,x0,E`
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
    `];var Bt={w:2214,h:1652},M4=[460,340],f6=.19,JV=160-1120*f6,ei=325-1600*f6,Et=612,f2=33,It=[990,1065,1140,1213],ti=[1e5,1e4,1e3,100],Nt=[!1,!0,!1,!0],zt=(H,r)=>(Nt[r]?1:-1)*(H/ti[r]%10)*36,H5={half:{x:968,y:708},two:{x:1050,y:708}},z5=30,W1="Helvetica, Arial, sans-serif";function Ci(H,r,e,t,C,V){let i=[];for(let L=0;L<10;L++){let a=((C?L:-L)*36-90)*(Math.PI/180),n=r+Math.cos(a)*(f2-9.5),s=e+Math.sin(a)*(f2-9.5);i.push(g`<text x=${n.toFixed(1)} y=${(s+4).toFixed(1)} font-size="11" text-anchor="middle" fill="#2a2d30" font-family=${W1}>${L}</text>`),i.push(g`<line x1=${(r+Math.cos(a)*(f2-3.5)).toFixed(1)} y1=${(e+Math.sin(a)*(f2-3.5)).toFixed(1)}
      x2=${(r+Math.cos(a)*f2).toFixed(1)} y2=${(e+Math.sin(a)*f2).toFixed(1)} stroke="#2a2d30" stroke-width="1.4" />`)}let o=t===void 0?0:zt(t,H);return g`<g>
    <circle cx=${r} cy=${e} r=${f2} fill="none" stroke="#2a2d30" stroke-opacity="0.45" stroke-width="1.6" />
    ${i}
    <g class=${`hand-d${H}`} transform=${`rotate(${o.toFixed(2)} ${r} ${e})`}>
      <path d=${`M${r-4} ${e+7} L${r-1.2} ${e-f2+7} L${r+1.2} ${e-f2+7} L${r+4} ${e+7} Z`} fill="#111315" />
    </g>
    <circle cx=${r} cy=${e} r="6.5" fill="#111315" />
    <text x=${r} y=${e-f2-8} font-size="11.5" text-anchor="middle" fill="#2a2d30" font-family=${W1} letter-spacing="0.3">${V}</text>
  </g>`}function Ft(H,r,e,t){let C=[];for(let V=0;V<20;V++){let i=(V*18-90)*(Math.PI/180),o=V%5===0;C.push(g`<line x1=${(H+Math.cos(i)*(z5-(o?9:5))).toFixed(1)} y1=${(r+Math.sin(i)*(z5-(o?9:5))).toFixed(1)}
      x2=${(H+Math.cos(i)*z5).toFixed(1)} y2=${(r+Math.sin(i)*z5).toFixed(1)} stroke="#2a2d30" stroke-width="1.3" />`)}return g`<g>
    <circle cx=${H} cy=${r} r=${z5} fill="none" stroke="#2a2d30" stroke-opacity="0.5" stroke-width="1.4" />
    ${C}
    <g class=${e} transform=${`rotate(0 ${H} ${r})`}>
      <path d=${`M${H-3.4} ${r+6} L${H} ${r-z5+6} L${H+3.4} ${r+6} Z`} fill="#111315" />
    </g>
    <circle cx=${H} cy=${r} r="5" fill="#111315" />
    <text x=${H} y=${r+z5+14} font-size="10" text-anchor="middle" fill="#2a2d30" font-family=${W1}>${t}</text>
  </g>`}function G5(H,r,e=15){return g`<g>
    <circle cx=${H} cy=${r} r=${e} fill="#2f3638" />
    <circle cx=${H-e*.25} cy=${r-e*.25} r=${e*.8} fill="#4a5457" />
    <path d=${`M${H-e*.55} ${r} H${H+e*.55} M${H} ${r-e*.55} V${r+e*.55}`} stroke="#1c2122" stroke-width=${e*.22} stroke-linecap="round" />
  </g>`}function Dt(H,r){let e=t=>`url(#${r}-${t})`;return g`<g>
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
  </g>`}function Gt(H,r){let e=n=>`${r}-${n}`,t=n=>`url(#${e(n)})`,C=H.cubicFeet,V=["1,000,000","100,000","10,000","1,000"],i=`M780 800 Q728 800 718 852 C700 950 690 1150 692 1300 C694 1450 722 1562 832 1594
    H1410 C1522 1562 1548 1450 1550 1300 C1552 1150 1542 950 1524 852 Q1512 800 1462 800 Z`,o=`M770 788 Q714 788 704 846 C684 950 674 1150 676 1302 C678 1462 708 1578 828 1610
    H1414 C1536 1578 1564 1462 1566 1302 C1568 1150 1558 950 1538 846 Q1526 788 1472 788 Z`,L="M776 490 V372 Q776 296 852 296 H1414 Q1490 296 1490 372 V490 Z",a=g`
    <ellipse cx="1120" cy="1618" rx="560" ry="40" fill=${t("shadow")} />
    ${Dt(848,r)} ${Dt(1392,r)}

    <!-- top cover: three rounded lobes split by two shallow grooves -->
    <path d=${L} fill=${t("paintH")} />
    <path d=${L} fill=${t("paintV")} />
    <path d=${L} fill=${t("lobes")} />
    <path d="M938 316 Q946 306 954 316 V488 H938 Z" fill="#000" opacity="0.22" />
    <path d="M1284 316 Q1292 306 1300 316 V488 H1284 Z" fill="#000" opacity="0.22" />
    <path d="M956 318 V486 M1302 318 V486" stroke="#fff" stroke-opacity="0.18" stroke-width="4" />
    <path d="M820 308 Q846 298 900 300 M990 300 H1250 M1338 300 Q1390 298 1440 308" stroke="#fff" stroke-opacity="0.4" stroke-width="5" stroke-linecap="round" />

    <!-- flange where the top cover bolts to the case -->
    <rect x="742" y="470" width="756" height="36" rx="8" fill=${t("paintH")} />
    <path d="M748 474 H1492" stroke="#fff" stroke-opacity="0.25" stroke-width="3" />
    <path d="M748 504 H1492" stroke="#000" stroke-opacity="0.3" stroke-width="3" />
    ${G5(975,462,12)} ${G5(1278,462,12)}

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
    ${[[930,802],[1310,802],[722,1016],[1517,1016],[702,1380],[1532,1380],[936,1556],[1302,1556]].map(([n,s])=>G5(n,s))}

    <!-- raised badge with the nameplate -->
    <rect x="815" y="885" width="312" height="338" rx="26" fill="#fff" opacity="0.06" />
    <rect x="815" y="885" width="312" height="338" rx="26" fill="none" stroke="#000" stroke-opacity="0.25" stroke-width="3" />
    <path d="M840 888 H1100" stroke="#fff" stroke-opacity="0.2" stroke-width="3" />
    <circle cx="848" cy="1128" r="5" fill="#1d2224" /><circle cx="1100" cy="1128" r="5" fill="#1d2224" />
    <g>
      <rect x="830" y="904" width="286" height="146" rx="10" fill="#c4cac9" />
      <path d="M840 904 H1106 Q1116 904 1116 914 V986 H830 V914 Q830 904 840 904 Z" fill="#203f8c" />
      <text x="846" y="944" font-family=${W1} font-weight="800" font-size="30" fill="#f2f5fa">AC-250</text>
      <text x="972" y="944" font-family=${W1} font-weight="800" font-size="25" fill="#f2f5fa">MAOP 5 PSI</text>
      <text x="972" y="964" font-family=${W1} font-weight="700" font-size="11" fill="#dfe6f2">250 C.F.H. @ 1/2" DIFF.</text>
      <text x="972" y="980" font-family=${W1} font-weight="700" font-size="11" fill="#dfe6f2">ANSI CLASS 250</text>
      <text x="846" y="976" font-family=${W1} font-weight="700" font-size="13" fill="#dfe6f2">American Meter</text>
      <circle cx="846" cy="1002" r="6" fill="#8d9493" /><circle cx="1100" cy="1002" r="6" fill="#8d9493" />
      <text x="973" y="1036" text-anchor="middle" font-family=${W1} font-weight="700" font-size="34" letter-spacing="3"
        fill="#aab1b0" stroke="#7f8786" stroke-width="0.8">${H.serial}</text>
    </g>

    <!-- index: chrome frame, dial face and clear cover -->
    ${H.ert?g`<g>
          <rect x="866" y="494" width="468" height="300" rx="26" fill="#40474c" />
          <rect x="866" y="494" width="468" height="300" rx="26" fill="none" stroke="#5f686e" stroke-width="3" />
          <rect x="1010" y="772" width="180" height="18" rx="3" fill="#eceeed" />
          <text x="1018" y="786" font-family=${W1} font-weight="800" font-size="13" fill="#1d2023">ERT</text>
          <g fill="#1d2023">${Array.from({length:26},(n,s)=>g`<rect x=${1052+s*5} y="775" width=${s%3?2:3} height="12" />`)}</g>
        </g>`:null}
    <rect x="885" y="510" width="430" height="262" rx="16" fill=${t("chrome")} />
    <rect x="885" y="510" width="430" height="262" rx="16" fill="none" stroke="#6e7472" stroke-width="2" />
    <rect x="905" y="530" width="395" height="222" rx="6" fill="#e3e8e7" />
    <text x="924" y="552" font-family=${W1} font-size="10" fill="#555b5a">8424</text>
    <text x="1288" y="552" text-anchor="end" font-family=${W1} font-size="10" fill="#555b5a">CU FT PER REV</text>
    ${It.map((n,s)=>Ci(s,n,Et,C,Nt[s],V[s]))}
    ${Ft(H5.half.x,H5.half.y,"hand-half","\xBD CU FT")}
    ${Ft(H5.two.x,H5.two.y,"hand-two","2 CU FT")}
    <text x="1182" y="702" text-anchor="middle" font-family=${W1} font-size="27" fill="#3a3f42">CUBIC</text>
    <text x="1182" y="731" text-anchor="middle" font-family=${W1} font-size="27" fill="#3a3f42">FEET</text>
    ${G5(927,690,8)} ${G5(1285,690,8)}
    <rect x="905" y="530" width="395" height="222" rx="6" fill=${t("glass")} />
    <rect x="890" y="514" width="420" height="254" rx="14" fill="none" stroke="#ffffff" stroke-opacity="0.55" stroke-width="3" />

    <!-- tamper seals -->
    <circle cx="845" cy="695" r="23" fill="#b3261e" /><circle cx="838" cy="688" r="9" fill="#ff8a80" opacity="0.55" />
    <circle cx="1355" cy="576" r="23" fill="#b3261e" /><circle cx="1348" cy="569" r="9" fill="#ff8a80" opacity="0.55" />
    ${G5(845,585,10)} ${G5(1355,690,10)}
  `;return x`<svg viewBox=${H.trace?`0 0 ${Bt.w} ${Bt.h}`:`0 0 ${M4[0]} ${M4[1]}`}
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
    ${H.trace?a:g`<g transform=${`translate(${JV} ${ei}) scale(${f6})`}>${a}</g>`}
  </svg>`}function x6(H,r,e=1){for(let t=0;t<4;t++){let C=H.querySelector(`.hand-d${t}`);C&&(C.setAttribute("transform",`rotate(${zt(r,t).toFixed(2)} ${It[t]} ${Et})`),C.setAttribute("opacity",e.toFixed(3)))}}function g6(H,r,e){H.querySelector(".hand-half")?.setAttribute("transform",`rotate(${r.toFixed(2)} ${H5.half.x} ${H5.half.y})`),H.querySelector(".hand-two")?.setAttribute("transform",`rotate(${e.toFixed(2)} ${H5.two.x} ${H5.two.y})`)}var ri=6e4,S0=280,W5=["national_grid_us"],_0=["vicare"],Wt=()=>!1,Hi=29.3071,Ut=35.3147,E3=class extends C1{constructor(){super(...arguments);this.primaryRole="usage_bill";this.viewBox=M4;this.defaultName="Gas Meter";this.roleSpecs={usage_bill:{domains:["sensor"],keys:["energy_usage"],platforms:W5},cost_bill:{domains:["sensor"],keys:["energy_cost"],platforms:W5},rate:{domains:["sensor"],keys:["cost_per_unit"],platforms:W5},avg_daily:{domains:["sensor"],keys:["last_bill_avg_daily_usage"],platforms:W5},smart:{domains:["binary_sensor"],keys:["has_smart_meter"],platforms:W5},bill_amount:{domains:["sensor"],keys:["current_bill_amount"],platforms:W5},next_read:{domains:["sensor"],keys:["next_reading_date"],platforms:W5},reading:{domains:["sensor"],filter:Wt},flow:{domains:["sensor"],filter:Wt},burner:{domains:["binary_sensor"],keys:["burner"],platforms:_0},modulation:{domains:["sensor"],keys:["burner_modulation"],platforms:_0},dhw_charging:{domains:["binary_sensor"],keys:["domestic_hot_water_charging"],platforms:_0},gas_total_today:{domains:["sensor"],keys:["gas_consumption_total_today"],platforms:_0},gas_heating_today:{domains:["sensor"],keys:["gas_summary_consumption_heating_currentday","gas_consumption_heating_today"],platforms:_0},gas_dhw_today:{domains:["sensor"],keys:["hotwater_gas_summary_consumption_heating_currentday","hotwater_gas_consumption_today"],platforms:_0}};this.statsKey="";this.statsAt=0;this.halfDeg=0;this.twoDeg=0;this.baseAt=0;this.replayDue=!1;this.replayedOnce=!1;this.replayLabel=""}static getConfigElement(){return document.createElement("ac250-gas-meter-card-editor")}static getStubConfig(e){return e?.entities&&(Z0(e,"gas").length||qt(e).length)?{}:{demo:!0}}getCardSize(){return 8}demoFixture(){return n4("gas")}hasPower(){return!1}defaultDevice(e){return Z0(e,"gas")[0]}extraCandidates(e){let t=[],C=this.deviceId?V4(e,this.deviceId):void 0;C&&t.push(...e2(e,C));let V=this._config?.boiler??qt(e)[0];return V&&V!==this.deviceId&&t.push(...e2(e,V)),t}isFound(){return!!(this.eid("usage_bill")||this.eid("reading")||this.eid("burner")||this.todayEntities().length||this.days)}extraWatched(){return this._config?.burners??[]}factor(){return this._config?.therm_factor??1.037}toTherms(e,t){let C=String(t??"").toLowerCase();return C.includes("kwh")?e/Hi:C.includes("m\xB3")||C.includes("m3")?e*Ut/100*this.factor():C.includes("ccf")?e*this.factor():C.includes("ft")?e/100*this.factor():e}todayEntities(){let e=this.ent("gas_total_today");return e?[e]:[this.ent("gas_heating_today"),this.ent("gas_dhw_today")].filter(t=>!!t)}boilerToday(){let e=this.todayEntities().filter(V=>Number.isFinite(parseFloat(V.state)));if(!e.length)return;let t=String(e[0].attributes.unit_of_measurement??"m\xB3"),C=e.reduce((V,i)=>V+parseFloat(i.state),0);return{therms:e.reduce((V,i)=>V+this.toTherms(parseFloat(i.state),i.attributes.unit_of_measurement),0),native:C,unit:t}}cubicFeet(){let e=this.ent("reading"),t=this._config?.reading_offset??0;if(e){let L=parseFloat(e.state);return Number.isFinite(L)?(this.toTherms(L,e.attributes.unit_of_measurement)/this.factor()+t)*100:void 0}let C=this.liveDays(),V=C.map(L=>({day:L.day,value:L.value/this.factor()})),i;if(this.ngTherms!==void 0){let L=C.filter(a=>this.ngLastDay&&a.day>this.ngLastDay&&a.source==="vicare").reduce((a,n)=>a+n.value,0);i=(this.ngTherms+L)/this.factor()}let o=$3(i,V,this._config?.meter_reading,this._config?.meter_reading_date,t);return o===void 0?void 0:o*100}burning(){let e=this.h;return e?(this._config?.burners??[]).map(t=>e.states[t]).filter(t=>{if(!t)return!1;let C=t.entity_id.split(".")[0];return C==="climate"?["heating","preheating"].includes(String(t.attributes.hvac_action)):C==="water_heater"?/heat/.test(String(t.attributes.current_operation??t.state)):t.state==="on"||t.state==="heating"}):[]}flow(){let e=this.ent("flow");if(e){let C=parseFloat(e.state);if(Number.isFinite(C)){let V=String(e.attributes.unit_of_measurement??"").toLowerCase();return{cfh:V.includes("m\xB3")||V.includes("m3")?C*Ut:C,source:"sensor"}}}if(this.ent("burner")){let C=this.isTrue("burner"),V=this.num("modulation"),i=(this._config?.boiler_input??12e4)/(this.factor()*1e3);return{cfh:C?i*(V!==void 0?Math.max(V,8)/100:.6):0,source:"boiler",modulation:C?V:0}}if(this._config?.burners?.length)return{cfh:this.burning().length*(this._config.burner_cfh??60),source:"burner"};let t=this.lastCompleteDay()?.value??this.averageDay();return t?{cfh:t/this.factor()*100/24,source:"average"}:{cfh:0,source:"none"}}lastCompleteDay(){let e=new Date().toDateString();return(this.days??[]).filter(t=>(t.source==="ng"||t.source==="vicare")&&t.day.toDateString()!==e).at(-1)}standardMeter(){return this.st("smart")==="off"||!!this.bills&&!this.days?.some(e=>e.source==="ng")}averageDay(){let e=this.num("avg_daily");if(e!==void 0&&e>0)return this.toTherms(e,this.attr("avg_daily","unit_of_measurement"));let t=this.bills?.at(-1);return t&&t.days?t.value/t.days:void 0}money(e){if(e===void 0)return"\u2014";try{return new Intl.NumberFormat(this.h?.locale?.language,{style:"currency",currency:this.h?.config.currency??"USD"}).format(e)}catch{return`$${e.toFixed(2)}`}}willUpdate(e){super.willUpdate(e),this.maybeFetch()}async maybeFetch(){let e=this.h;if(!e)return;let t=this.deviceId?H4(e,this.deviceId):void 0,C=t?[I5(t,"gas_hourly_usage"),I5(t,"gas_billed_usage")]:[],V=this.todayEntities().map(a=>a.entity_id);if(!C.length&&!V.length)return;let i=k3(this._config?.meter_reading_date),o=Math.min(400,Math.max(this._config?.history_days??14,i?C4(i)+2:0,3,this.st("smart")==="off"?70:0)),L=`${C.join()}|${V.join()}|${o}`;if(!(L===this.statsKey&&Date.now()-this.statsAt<900*1e3)){this.statsKey=L,this.statsAt=Date.now();try{let a=await t2(e,[...C,...V],G1(o),"day",["change","sum"]);if(L!==this.statsKey)return;let n=e.config.time_zone,s=C.length?a[C[0]]??[]:[],M=s.length?s:C.length?a[C[1]]??[]:[],l=s.length?"ng":"bill";if(!s.length&&C.length){let h=await t2(e,[C[1]],G1(399),"day",["change"]);if(L!==this.statsKey)return;let p=t4(h[C[1]]??[],n);this.bills=p.length?p:void 0}else this.bills=void 0;let d=g0([M],o,n),m=new Set(M.map(h=>C5(h.start,n).toDateString())),A=V.map(h=>{let p=e.states[h]?.attributes.unit_of_measurement;return g0([a[h]??[]],o,n).map(c=>({day:c.day,value:this.toTherms(c.value,p)}))}),v=new Set(V.flatMap(h=>(a[h]??[]).map(p=>C5(p.start,n).toDateString())));this.days=d.map((h,p)=>{let c=h.day.toDateString();return m.has(c)?{day:h.day,value:h.value,source:l}:v.has(c)?{day:h.day,value:A.reduce((y,Z)=>y+Z[p].value,0),source:"vicare"}:{day:h.day,value:0,source:"none"}}),this.ngTherms=w3(M);let u=M.at(-1);this.ngLastDay=u?C5(u.start,n):void 0,this.requestUpdate()}catch(a){console.debug("[animated-appliances] gas statistics unavailable",a)}}}liveDays(){let e=[...this.days??[]],t=this.boilerToday(),C=new Date().toDateString(),V=e.findIndex(i=>i.day.toDateString()===C);return t&&V>=0&&e[V].source!=="ng"&&(e[V]={...e[V],value:t.therms,source:"vicare"}),e}isOn(){let e=this.flow();return e.cfh>0&&e.source!=="average"}statusText(){let e=this.flow();if(e.source==="boiler")return e.cfh?`${this.isTrue("dhw_charging")?"Heating water":"Heating"} \xB7 burner ${e.modulation!==void 0?`${this.fmt(e.modulation)}%`:"on"}`:"Boiler idle";if(e.source==="burner"||e.source==="sensor")return e.cfh>0?`Gas flowing \xB7 ~${this.fmt(e.cfh)} ft\xB3/h`:"No burners running";let t=this.lastCompleteDay();return t?`${this.fmt(t.value,1)} thm on ${t.day.toLocaleDateString(void 0,{weekday:"long"})}`:this.standardMeter()?i4(this.st("next_read")):this.ent("usage_bill")?"Billing data from National Grid":"Waiting for data"}stats(){let e=[],t=this.num("rate"),C=this.boilerToday();if(C){let i=/kwh/i.test(C.unit)?"kWh":"m\xB3";e.push({key:"today",icon:S5,label:"Today",value:this.fmt(C.therms,2),unit:"thm",sub:`${this.fmt(C.native,1)} ${i}${t!==void 0?` \xB7 \u2248 ${this.money(C.therms*t)}`:""}`,entity:this.todayEntities()[0]?.entity_id})}else{let i=this.lastCompleteDay(),o=i?void 0:this.averageDay();i?e.push({key:"day",icon:S5,label:i.day.toLocaleDateString(void 0,{weekday:"short"}),value:this.fmt(i.value,1),unit:"thm",sub:t!==void 0?`\u2248 ${this.money(i.value*t)}`:void 0}):o!==void 0&&e.push({key:"day",icon:S5,label:"Average day",value:this.fmt(o,1),unit:"thm",sub:t!==void 0?`\u2248 ${this.money(o*t)} \xB7 last bill`:"Last bill",entity:this.eid("avg_daily")})}this.ent("usage_bill")&&e.push({key:"bill",icon:d3,label:"Last bill",value:this.fmt(this.num("usage_bill")),unit:"thm",sub:this.ent("cost_bill")?this.money(this.num("cost_bill")):void 0,entity:this.eid("usage_bill")}),t!==void 0&&e.push({key:"rate",icon:p3,label:"Rate",value:this.money(t),unit:"/thm",entity:this.eid("rate")});let V=this.cubicFeet();return V!==void 0&&e.push({key:"reg",icon:k9,label:"Register",value:String(Math.floor(V/100)).padStart(4,"0"),unit:"CCF",sub:this._config?.meter_reading?"Calibrated to your meter":"Set your reading to match"}),e}view(){let e=this.deviceId?this.h?.devices?.[this.deviceId]?.serial_number:void 0;return{cubicFeet:this.cubicFeet(),ert:this._config?.ert??!1,serial:(e??"00000000").replace(/\s/g,"").slice(-8),dark:this.dark}}renderStage(){return Gt(this.view(),this.uid)}renderOverlay(){let e=this.replay;return x`${this.renderHero()}
      <div class="replay-note ${e?"on":""}" aria-hidden="true">${this.replayLabel?`Dials replaying ${this.replayLabel}`:b}</div>`}renderHero(){let e=this.flow(),t=e.source!=="average"&&e.source!=="none",C=this.boilerToday();return e.source==="boiler"?x`<div class="hero right" style="top:24%;max-width:36%">
        ${e.cfh>0?x`<div class="big"><span class="flame"></span>${e.modulation!==void 0?x`${this.fmt(e.modulation)}<span class="u">%</span>`:"On"}</div>
              <div class="cap">${this.isTrue("dhw_charging")?"Burner \xB7 hot water":"Burner firing"}</div>
              <div class="cap2">≈ ${this.fmt(e.cfh)} ft³/h</div>`:C?x`<div class="big">${this.fmt(C.therms,2)}<span class="u">thm</span></div>
                <div class="cap">Today · burner idle</div>
                <div class="cap2">${this.fmt(C.native,1)} ${/kwh/i.test(C.unit)?"kWh":"m\xB3"} measured by the boiler</div>`:this.restingReadout("burner idle")}
      </div>`:x`<div class="hero right" style="top:26%;max-width:36%">
      ${t?x`<div class="big">${e.cfh>0?x`<span class="flame"></span>`:b}${this.fmt(e.cfh)}<span class="u">ft³/h</span></div>
            <div class="cap">${e.cfh>0?"Gas flowing":"Burners idle"}</div>
            ${this.burning().length?x`<div class="cap2">${this.burning().map(V=>V.attributes.friendly_name??V.entity_id).join(", ")}</div>`:b}`:this.restingReadout()}
    </div>`}restingReadout(e){let t=this.lastCompleteDay(),C=t?void 0:this.averageDay(),V=t?.value??C;if(V===void 0)return x`<div class="big">—</div><div class="cap">${e?`No data \xB7 ${e}`:"Waiting for data"}</div>`;let i=t?t.day.toLocaleDateString(void 0,{weekday:"long"}):"Average day",o=V/this.factor()*100/24;return x`<div class="big">${this.fmt(V,1)}<span class="u">thm</span></div>
      <div class="cap">${e?`${i} \xB7 ${e}`:i}</div>
      <div class="cap2">${t?"":"Last bill \xB7 "}≈ ${this.fmt(o)} ft³/h average</div>`}connectedCallback(){super.connectedCallback(),this.replayTimer=setInterval(()=>{this._visible&&this.animationsEnabled&&this.dialMode()==="replay"&&!this.replay&&(this.replayDue=!0,this.bump())},ri)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.replayTimer)}dialMode(){return this._config?.dial_animation==="live"?"live":"replay"}replayAmount(){let e=new Date().toDateString(),t=this.boilerToday()?.therms??this.liveDays().find(o=>o.day.toDateString()===e)?.value,C=o=>o/this.factor()*100;if(t!==void 0&&C(t)>=3)return{cf:C(t),label:"today"};let V=this.lastCompleteDay();if(V&&C(V.value)>=3)return{cf:C(V.value),label:V.day.toLocaleDateString(void 0,{weekday:"long"})};let i=V?void 0:this.averageDay();if(i!==void 0&&C(i)>=3)return{cf:C(i),label:"an average day"}}target(e){let t=this.cubicFeet();if(t===void 0)return;t!==this.base&&(this.base=t,this.baseAt=e);let C=this.flow(),V=C.source==="boiler"||C.source==="sensor"||C.source==="burner";return t+(V?C.cfh*Math.max(0,e-this.baseAt)/36e5:0)}advance(e,t){let C=this.target(e);if(C===void 0)return;if(this.shown===void 0){this.shown=C;return}let V=C-this.shown;Math.abs(V)>50?(this.shown=C,this.replay&&(this.replay.from+=V)):V>0&&(this.shown+=V*(1-Math.exp(-t*1.5)))}startReplay(e,t){let C=this.replayAmount();if(this.shown===void 0||!C)return;let V=Math.min(9e3,Math.max(4500,3500+C.cf/1e3*7e3));this.replay={t0:e,from:this.shown-C.cf,dur:V,fade:t},this.replayLabel=`${C.label}\u2019s ${this.fmt(C.cf/100,1)} CCF`.replace(/ /g,"\xA0"),this.bump()}dialFrame(e){let t=this.shown;if(t===void 0)return;let C=this.replay;if(!C)return{cf:t,alpha:1};let V=e-C.t0;if(C.fade){if(V<S0)return{cf:t,alpha:1-V/S0};if(V-=S0,V<S0)return{cf:C.from,alpha:V/S0};V-=S0}if(V>=C.dur)return this.replay=void 0,this.bump(),{cf:t,alpha:1};let i=.5-.5*Math.cos(Math.PI*V/C.dur);return{cf:C.from+(t-C.from)*i,alpha:1}}wantsAnimation(){return this.flow().cfh>0||this.replay||this.replayDue?!0:this.shown!==void 0&&this.base!==void 0&&this.base-this.shown>.05}onFrame(e,t){let C=this.flow().cfh/3600;this.halfDeg=(this.halfDeg+C/.5*360*e)%360,this.twoDeg=(this.twoDeg+C/2*360*e)%360,g6(this.renderRoot,this.halfDeg,this.twoDeg),this.advance(t,e),this.replayDue&&(this.replayDue=!1,this.startReplay(t,!0));let V=this.dialFrame(t);V&&x6(this.renderRoot,V.cf,V.alpha)}updated(e){let t=performance.now();this.advance(t,0),!this.replayedOnce&&this.shown!==void 0&&this._visible&&this.animationsEnabled&&this.dialMode()==="replay"&&(this.replayedOnce=!0,this.startReplay(t,!1)),super.updated(e),g6(this.renderRoot,this.halfDeg,this.twoDeg);let C=this.animationsEnabled?this.dialFrame(t):void 0;C&&x6(this.renderRoot,C.cf,C.alpha)}renderControls(){let e=this._config?.history_days??14;if(!e)return b;if(this.bills&&this.standardMeter())return e4(this.bills,"thm");let t=this.liveDays().slice(-e);if(!t.some(a=>a.source!=="none"))return b;let C=new Date().toDateString(),V=t.some(a=>a.source==="vicare"),i=t.some(a=>a.source==="ng"),o=t.map(a=>({label:a.day.toLocaleDateString(void 0,{weekday:"narrow"}),value:a.value,partial:a.source!=="ng",highlight:a.day.toDateString()===C,title:a.source==="none"?`${a.day.toLocaleDateString(void 0,{month:"short",day:"numeric"})}: not reported yet`:`${a.day.toLocaleDateString(void 0,{weekday:"short",month:"short",day:"numeric"})}: ${a.value.toFixed(2)} thm${a.source==="vicare"?" (boiler)":a.source==="bill"?" (the bill, spread over its days)":""}`}));return x`<div>
      <div class="section-title"><span>Last ${e} days</span><span class="aside">${i&&V?"therms \xB7 lighter = boiler":i?"therms \xB7 ~1 day behind":"therms \xB7 boiler"}</span></div>
      ${F5(o,"thm",2)}
    </div>`}};E3.styles=[r1,n1,x0,E`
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
    `];function qt(H){let r=new Set;for(let e of Object.values(H.entities??{}))e.platform==="vicare"&&e.device_id&&(e.translation_key==="burner"||/gas_consumption/.test(e.translation_key??""))&&r.add(e.device_id);return[...r]}var Qt={w:1920,h:1280},y6={x:85,y:75.5,w:1749.5},m1=[600,396],n2=300,V5=30,w0=570,N2=26,k0=335.6,i5={x:33.6,y:29.1,w:532.8,h:300.3},b6=i5.y+i5.h/2,jt={55:1224.3,65:1444.3},U5="'Samsung Sharp Sans', 'SamsungOne', 'Helvetica Neue', Helvetica, Arial, sans-serif",Vi=[[.22,.62,.55,.62,"a","b1"],[.62,.32,.5,.58,"b","b2"],[.82,.78,.42,.5,"c","b3"],[.42,.18,.36,.4,"d","b4"],[.6,.72,.3,.36,"e","b5"]];function Kt(H){let{x:r,y:e,w:t,h:C}=i5;return Vi.map(([V,i,o,L,a,n])=>g`<ellipse class=${`blob ${n}`} cx=${r+t*V} cy=${e+C*i} rx=${t*o} ry=${C*L}
      fill=${`url(#${H}-${a})`} style="mix-blend-mode:screen" />`)}function ii(H){let{x:r,y:e,w:t,h:C}=i5;return g`<g class="aurora">
    <rect x=${r} y=${e} width=${t} height=${C} fill="#06121f" />
    ${Kt(H)}
    <path class="ribbon" d=${`M${r-20} ${e+C*.78} C${r+t*.25} ${e+C*.45} ${r+t*.55} ${e+C*1} ${r+t+20} ${e+C*.42}`}
      fill="none" stroke="#e8fbff" stroke-opacity="0.55" stroke-width="1.4" />
    <path class="ribbon r2" d=${`M${r-20} ${e+C*.66} C${r+t*.3} ${e+C*.35} ${r+t*.6} ${e+C*.92} ${r+t+20} ${e+C*.3}`}
      fill="none" stroke="#bff6ff" stroke-opacity="0.35" stroke-width="0.9" />
  </g>`}function oi(H,r){let e=V=>`url(#${r}-${V})`,t=H.on?H.dark?.62:.3:0,C=H.scene.kind==="app"?g`<rect width=${m1[0]} height=${m1[1]} fill=${e("wall")} />`:g`<g transform=${`translate(${n2} ${b6}) scale(1.14 1.24) translate(${-n2} ${-b6})`}>${Kt(r)}</g>`;return g`<g mask=${e("fade-x")}><g mask=${e("fade-y")}>
    <g class="wall-glow" opacity=${t} style="transition: opacity 1.2s ease">${C}</g>
  </g></g>`}function Li(H,r){let{x:e,y:t,w:C,h:V}=i5;return g`<g>
    <rect x=${e} y=${t} width=${C} height=${V} fill=${`url(#${r}-appbg)`} />
    <rect x=${e} y=${t} width=${C} height=${V} fill=${`url(#${r}-vignette)`} />
    ${H.image?g`<image href=${H.image} x=${e+C/2-70} y=${t+V/2-52} width="140" height="80" preserveAspectRatio="xMidYMid meet" />`:g`<text x=${e+C/2} y=${t+V/2+4} text-anchor="middle" font-family=${U5} font-weight="800" font-size="40"
          letter-spacing="1" fill=${H.accent}>${H.title??""}</text>`}
    ${H.subtitle?g`<text x=${e+C/2} y=${t+V/2+34} text-anchor="middle" font-family=${U5} font-size="13" fill="#fff" fill-opacity="0.75">${H.subtitle}</text>`:null}
  </g>`}function ai(H){if(H.kind!=="live"||!H.title)return null;let{x:r,y:e,h:t}=i5;return g`<g>
    <rect x=${r+24} y=${e+t-58} width=${Math.min(320,16+H.title.length*9.5)} height="38" rx="6" fill="#000" fill-opacity="0.55" />
    <text x=${r+38} y=${e+t-34} font-family=${U5} font-weight="700" font-size="15" fill="#fff">${H.title}</text>
    ${H.subtitle?g`<text x=${r+38} y=${e+t-22} font-family=${U5} font-size="9" fill="#fff" fill-opacity="0.75">${H.subtitle}</text>`:null}
  </g>`}function ni(H){if(!H.showVolume||H.volume===void 0)return null;let{x:r,y:e,w:t,h:C}=i5,V=Math.round(H.volume*100),i=150,o=r+t/2-110,L=e+C-46;return g`<g class="osd">
    <rect x=${o} y=${L} width="220" height="28" rx="14" fill="#16181c" fill-opacity="0.86" />
    <path d=${`M${o+14} ${L+11} h4 l5 -4 v14 l-5 -4 h-4 z`} fill="#fff" />
    ${H.muted?g`<path d=${`M${o+27} ${L+10} l7 8 m0 -8 l-7 8`} stroke="#fff" stroke-width="1.6" />`:g`<path d=${`M${o+27} ${L+10} q3 4 0 8`} fill="none" stroke="#fff" stroke-width="1.4" />`}
    <rect x=${o+42} y=${L+12.5} width=${i} height="3" rx="1.5" fill="#fff" fill-opacity="0.25" />
    <rect x=${o+42} y=${L+12.5} width=${i*V/100} height="3" rx="1.5" fill="#fff" />
    <text x=${o+204} y=${L+18} text-anchor="end" font-family=${U5} font-size="11" font-weight="700" fill="#fff">${H.muted?"0":V}</text>
  </g>`}function si(H,r){let e=V=>`url(#${r}-${V})`,t="M-75.3 12 H75.3 V17 L81.1 33.2 Q81.6 34.8 80 34.8 H-80 Q-81.6 34.8 -81.1 33.2 L-75.3 17 Z",C="M-75.2 0 H75.2 V12.7 L48 15.6 H-48 L-75.2 12.7 Z";return g`<g transform=${`translate(${n2} ${k0}) scale(${H})`}>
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
  </g>`}function Mi(H,r){let e=4.06*H,t=N2-4.85*H;return g`<g>
    <rect x=${n2-2.98*H} y=${t} width=${5.96*H} height=${N2-t+.4} fill="#121315" />
    <circle cx=${n2} cy=${t} r=${e} fill=${`url(#${r}-cam)`} stroke="#3b3d42" stroke-width=${.22*H} />
    <circle cx=${n2} cy=${t-.2*H} r=${2.45*H} fill="#17181b" stroke="#4a4d53" stroke-width=${.3*H} />
    <circle cx=${n2} cy=${t-.2*H} r=${1.5*H} fill="#0b0b0d" />
    <circle cx=${n2} cy=${t-.2*H} r=${.95*H} fill=${`url(#${r}-lens)`} />
    <circle cx=${n2-.32*H} cy=${t-.55*H} r=${.26*H} fill="#fff" fill-opacity="0.55" />
    <circle cx=${n2} cy=${t+3.05*H} r=${.34*H} fill="#2a2c30" />
  </g>`}function li(H,r){let e=11.3*H,t=w0-41.9*H-e;return g`<g>
    <rect x=${t} y=${k0-.8} width=${e} height=${.8+1.25*H} rx=${.75*H} fill=${`url(#${r}-badge)`} />
    <text x=${t+e/2} y=${k0+.85*H} text-anchor="middle" font-family=${U5} font-weight="800" font-size=${1.05*H}
      letter-spacing=${.08*H} fill="#17181b">SAMSUNG</text>
  </g>`}function Yt(H,r){let e=M=>`${r}-${M}`,t=M=>`url(#${e(M)})`,C=H.scene,{x:V,y:i,w:o,h:L}=i5,a=jt[55]/jt[H.size],n=(w0-V5)/y6.w,s=H.trace?`${V5-y6.x*n} ${N2-y6.y*n} ${Qt.w*n} ${Qt.h*n}`:`0 0 ${m1[0]} ${m1[1]}`;return x`<svg viewBox=${s} preserveAspectRatio="xMidYMid meet" role="img"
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
      <linearGradient id=${e("fx")} x1="0" x2=${m1[0]} gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#000" /><stop offset=${V5/m1[0]} stop-color="#fff" />
        <stop offset=${w0/m1[0]} stop-color="#fff" /><stop offset="1" stop-color="#000" />
      </linearGradient>
      <linearGradient id=${e("fy")} x1="0" x2="0" y1="0" y2=${m1[1]} gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#000" /><stop offset=${N2/m1[1]} stop-color="#fff" />
        <stop offset=${k0/m1[1]} stop-color="#fff" /><stop offset="1" stop-color="#000" />
      </linearGradient>
      <mask id=${e("fade-x")} maskUnits="userSpaceOnUse" x="0" y="0" width=${m1[0]} height=${m1[1]}>
        <rect width=${m1[0]} height=${m1[1]} fill=${t("fx")} />
      </mask>
      <mask id=${e("fade-y")} maskUnits="userSpaceOnUse" x="0" y="0" width=${m1[0]} height=${m1[1]}>
        <rect width=${m1[0]} height=${m1[1]} fill=${t("fy")} />
      </mask>
      <clipPath id=${e("screen")}><rect x=${V} y=${i} width=${o} height=${L} /></clipPath>
    </defs>

    ${H.trace?null:oi(H,r)}
    ${si(a,r)}

    <!-- panel: black bezel inside a thin silver edge, with a deeper bottom strip -->
    <rect x=${V5} y=${N2} width=${w0-V5} height=${k0-N2} rx="1.4" fill="#0b0b0d" />
    <path d=${`M${V} ${i+L+1.7} H${V+o}`} stroke="#1f1f22" stroke-width="0.45" />
    <rect x=${V5+.45} y=${N2+.45} width=${w0-V5-.9} height=${k0-N2-.9} rx="1.1" fill="none" stroke=${t("edge")}
      stroke-width="0.9" opacity=${H.dark?.75:1} />
    <path d=${`M${V5+3} ${N2+.4} H${w0-3}`} stroke="#fff" stroke-opacity=${H.dark?.18:.45} stroke-width="0.5" />
    ${li(a,r)}
    ${H.camera?Mi(a,r):null}

    <g clip-path=${t("screen")}>
      <rect x=${V} y=${i} width=${o} height=${L} fill=${t("offscreen")} />
      <g class=${`content ${H.on?"is-on":"is-off"} ${H.booting?"booting":""}`}>
        ${C.kind==="app"?Li(C,r):ii(r)}
        ${ai(C)}
        ${H.banner?g`<g class="banner">
              <rect x=${V+22} y=${i+20} width=${Math.max(90,24+H.banner.length*8)} height="30" rx="15" fill="#16181c" fill-opacity="0.82" />
              <text x=${V+37} y=${i+39.5} font-family=${U5} font-weight="700" font-size="13" fill="#fff">${H.banner}</text>
            </g>`:null}
        ${ni(H)}
      </g>
      <!-- glossy anti-glare film catching the room light -->
      <rect x=${V} y=${i} width=${o} height=${L} fill=${t("glass")} opacity=${H.on?.35:1} />
    </g>
  </svg>`}var Xt=`
  .content { transition: opacity .45s ease; transform-origin: ${n2}px ${b6}px; }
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
`;var Jt=[{name:"Netflix",ids:["11101200001","3201907018807","RN1MCdNq8t.Netflix","org.tizen.netflix-app"],bg:["#0a0a0a","#1c0507"],accent:"#e50914",glow:["#b0060f","#40080b"]},{name:"YouTube",ids:["111299001912","9Ur5IzDKqV.TizenYouTube"],bg:["#0f0f0f","#1b1b1b"],accent:"#ff3d3d",glow:["#c4161c","#3a0f10"]},{name:"Prime Video",ids:["3201512006785","3201910019365","org.tizen.ignition","evKhCgZelL.AmazonIgnitionLauncher2"],bg:["#0f171e","#13324a"],accent:"#1aa9e8",glow:["#1679b0","#0c2738"]},{name:"Disney+",ids:["3201901017640","3202009021709","3202204027038","MCmYXNxgcu.DisneyPlus"],bg:["#0a1440","#1d3e8f"],accent:"#ffffff",glow:["#2a55c9","#0d1b52"]},{name:"Paramount+",ids:["3201710014981","3202110025305","rJyOSqC6Up.PPlusIntl"],bg:["#0047d6","#00185a"],accent:"#ffffff",glow:["#0b5cff","#001b63"]},{name:"Spotify",ids:["3201606009684","rJeHak5zRg.Spotify"],bg:["#121212","#0d2b18"],accent:"#1ed760",glow:["#139c45","#0b2a16"]},{name:"Plex",ids:["3201512006963","kIciSQlYEM.plex"],bg:["#1f1f1f","#2b2210"],accent:"#e5a00d",glow:["#b67b06","#2e2208"]},{name:"Apple TV",ids:["3201807016597"],bg:["#000000","#1a1a1a"],accent:"#f5f5f7",glow:["#8f9399","#1d1e20"]},{name:"Max",ids:["3202301029760","3201601007230","gDhibXvFya.HBOGO"],bg:["#00169e","#000000"],accent:"#ffffff",glow:["#1b3dff","#020a3d"]},{name:"Hulu",ids:["3201601007625"],bg:["#0b0c0f","#0c2a1b"],accent:"#1ce783",glow:["#13a35d","#0a2617"]},{name:"YouTube TV",ids:["3201707014489"],bg:["#0f0f0f","#1d1d1d"],accent:"#ff3d3d",glow:["#c4161c","#3a0f10"]},{name:"Peacock",ids:["3202006020991"],bg:["#000000","#151515"],accent:"#ffffff",glow:["#5b4bff","#1a1a1a"]},{name:"Tubi",ids:["3201504001965"],bg:["#1c0a3d","#3c0d6e"],accent:"#fff23c",glow:["#6d1bd1","#22083f"]},{name:"Pluto TV",ids:["3201808016802"],bg:["#000000","#1f1f1f"],accent:"#fff200",glow:["#5a5a5a","#141414"]},{name:"Twitch",ids:["3202203026841"],bg:["#18081f","#3a1a6b"],accent:"#a970ff",glow:["#6d35d6","#1f0d36"]},{name:"Apple Music",ids:["3201908019041"],bg:["#1a0b10","#4a0f20"],accent:"#ff4e6b",glow:["#c4223e","#2e0a13"]},{name:"Xbox",ids:["3202203026799"],bg:["#0b0b0b","#0f3d10"],accent:"#7fd53b",glow:["#2e8b1e","#0c240c"]},{name:"DAZN",ids:["3201806016390","yu1NM3vHsU.DAZN"],bg:["#0c0c0c","#1f1f1f"],accent:"#f8fc00",glow:["#6b6d00","#161600"]},{name:"Internet",ids:["org.tizen.browser","3201907018784","3202010022079"],bg:["#16202e","#0f1520"],accent:"#5aa9ff",glow:["#2f6db6","#0e1724"]},{name:"TuneIn",ids:["121299000101","tisT7SVUug.tunein"],bg:["#0f2b33","#0a161a"],accent:"#14d8cc",glow:["#0f9b92","#082221"]},{name:"Deezer",ids:["3201608010191","cexr1qp97S.Deezer"],bg:["#120f1f","#2a1b46"],accent:"#a238ff",glow:["#6d25c9","#1b1030"]},{name:"Facebook Watch",ids:["11091000000","4ovn894vo9.Facebook"],bg:["#0b1a36","#16305f"],accent:"#4f8cff",glow:["#2a5bd1","#0c1a38"]}],eC=new Map,o5=new Map;for(let H of Jt){for(let r of H.ids)eC.set(r.toLowerCase(),H);o5.set(H.name.toLowerCase(),H)}o5.set("hbo max",o5.get("max"));o5.set("amazon prime video",o5.get("prime video"));o5.set("disney plus",o5.get("disney+"));function j1(H){if(!H)return;let r=String(H).toLowerCase().trim();return eC.get(r)??o5.get(r)??Jt.find(e=>r.includes(e.name.toLowerCase())||e.ids.some(t=>r.includes(t.toLowerCase())))}function l4(H){if(!H)return;let r=/^hdmi\s*(\d)$/i.exec(H.replace(/[_-]/g,""));return r?`HDMI ${r[1]}`:/^(digital_?tv|dtv|tv|live ?tv)$/i.test(H)?"Live TV":/^usb$/i.test(H)?"USB":H}function tC(){let H="media_player.bedroom_tv",r=["TV","HDMI 1","HDMI 2","Netflix","YouTube","Prime Video","Disney+","Plex","Spotify"];return{platform:"samsungtv_smart",device:K("demo_s95b","Samsung Electronics","QN55S95BAFXZA ([TV] Samsung S95BA 55 TV)","Bedroom TV",{sw_version:"Tizen",identifiers:[["samsungtv_smart","demo-uuid"]]}),entities:[{entity_id:H,state:"on",attributes:{friendly_name:"Bedroom TV",device_class:"tv",supported_features:221117,source_list:r,source:"Netflix",app_id:"3201907018807",media_title:"Netflix",media_content_type:"app",volume_level:.18,is_volume_muted:!1,sound_mode:"Standard",sound_mode_list:["Standard","Optimized","Amplify","Adaptive Sound"],picture_mode:"Movie",picture_mode_list:["Dynamic","Standard","Movie","FILMMAKER MODE"]}},{entity_id:"remote.bedroom_tv",state:"unknown",attributes:{friendly_name:"Bedroom TV"}}],service(e,t,C,V){let i=e.get(H);if(!i)return!0;if(t==="media_player")if(C==="turn_on")e.set(H,"on");else if(C==="turn_off")e.set(H,"off");else if(C==="select_source"||C==="play_media"&&V.media_content_type==="app"){let o=String(V.source??j1(V.media_content_id)?.name??V.media_content_id),L=j1(o);e.set(H,"on",{source:o,app_id:L?L.ids[0]:"TV/HDMI",media_title:L?L.name:o,media_content_type:L?"app":"video"})}else C==="volume_set"?e.set(H,void 0,{volume_level:Number(V.volume_level),is_volume_muted:!1}):C==="volume_up"?e.set(H,void 0,{volume_level:Math.min(1,Number(i.attributes.volume_level??0)+.01)}):C==="volume_down"?e.set(H,void 0,{volume_level:Math.max(0,Number(i.attributes.volume_level??0)-.01)}):C==="volume_mute"?e.set(H,void 0,{is_volume_muted:!!V.is_volume_muted}):C==="media_play_pause"?e.set(H,i.state==="playing"?"paused":"playing"):C==="select_sound_mode"&&e.set(H,void 0,{sound_mode:V.sound_mode});return t==="samsungtv_smart"&&C==="select_picture_mode"&&e.set(H,void 0,{picture_mode:V.picture_mode}),!0}}}var CC=["samsungtv","samsungtv_smart","smartthings"],F1={PAUSE:1,VOLUME_SET:4,VOLUME_MUTE:8,PREVIOUS:16,NEXT:32,TURN_ON:128,VOLUME_STEP:1024,SELECT_SOURCE:2048,PLAY:16384,SELECT_SOUND_MODE:65536},di=[{name:"Netflix",id:"3201907018807"},{name:"YouTube",id:"111299001912"},{name:"Prime Video",id:"3201910019365"},{name:"Disney+",id:"3201901017640"},{name:"Max",id:"3202301029760"},{name:"Hulu",id:"3201601007625"},{name:"Apple TV",id:"3201807016597"},{name:"Plex",id:"3201512006963"},{name:"Spotify",id:"3201606009684"}],Z6={kind:"art",bg:["#06121f","#06121f"],accent:"#fff",glow:["#2fd4ff","#ff3d9e"]};function S6(H){return String(H?.model_id||H?.model||"").split(" (")[0].trim().toUpperCase()}var I3=class extends C1{constructor(){super(...arguments);this.primaryRole="media";this.viewBox=m1;this.defaultName="Samsung S95B";this.roleSpecs={media:{domains:["media_player"],keys:["media_player"],anyOfDomain:!0,filter:e=>!this.deviceId||e.reg?.device_id===this.deviceId},remote:{domains:["remote"],anyOfDomain:!0,nearby:!0},picture_mode:{domains:["select"],keys:["picture_mode"],patterns:[/picture_mode$/]},channel:{domains:["sensor"],keys:["tv_channel"]},channel_name:{domains:["sensor"],keys:["tv_channel_name"]},st_media:{domains:["media_player"],platforms:["smartthings"],anyOfDomain:!0},power_sensor:{domains:["sensor"],deviceClasses:["power"],platforms:["smartthings"]}};this.showRemote=!1}static getConfigElement(){return document.createElement("samsung-s95b-card-editor")}static getStubConfig(e){return b1(e,CC,t=>/s95b/.test(t.model)||/s95b/.test(t.modelId)||/s95b/.test(t.name))}getCardSize(){return 9}cardTitle(){let e=super.cardTitle();return this._config?.name?e:e.replace(/\s*\((?:[A-Z]{2}\d{2}[A-Z0-9]+)\)\s*$/,"")||e}demoFixture(){return tC()}extraCandidates(e){if(!this.deviceId)return[];let t=e.devices?.[this.deviceId],C=S6(t),V=new Set((t?.connections??[]).filter(o=>o[0]==="mac").map(o=>o[1].toLowerCase())),i=new Set;for(let o of Object.values(e.entities??{})){if(!o.device_id||o.device_id===this.deviceId||!o.platform||!CC.includes(o.platform))continue;let L=e.devices?.[o.device_id],a=(L?.connections??[]).filter(n=>n[0]==="mac").map(n=>n[1].toLowerCase());(C&&S6(L)===C||a.some(n=>V.has(n)))&&i.add(o.device_id)}return[...i].flatMap(o=>e2(e,o))}media(){return this.ent("media")}features(){return Number(this.media()?.attributes.supported_features??0)}on(){return this.pending("power",this.isOn())}isOn(){let e=this.st("media");return!!e&&!["off","unavailable","unknown","standby"].includes(e)}platform(){let e=this.eid("media");return e?this.h?.entities?.[e]?.platform:void 0}source(){return this.pending("source",this.attr("media","source")??this.ent("st_media")?.attributes.source)}volume(){let e=this.pending("vol",this.num("media","volume_level")??this.ent("st_media")?.attributes.volume_level);return e==null?void 0:Number(e)}muted(){return!!this.pending("mute",this.attr("media","is_volume_muted"))}scene(){let e=this.media()?.attributes??{},t=this.st("channel"),C=this.st("channel_name"),V=j1(e.app_id&&e.app_id!=="TV/HDMI"?e.app_id:void 0)??j1(e.app_name)??j1(this.source())??j1(this.pending("launched",void 0));if(!V&&C&&!t&&(V=j1(C)),V){let i=e.media_title&&e.media_title!==V.name?e.media_title:void 0,o=e.entity_picture;return{kind:"app",title:V.name,subtitle:i,bg:V.bg,accent:V.accent,image:o,glow:V.glow}}return t&&t!=="unknown"?{...Z6,kind:"live",title:`${t}${C&&C!=="unknown"?` \xB7 ${C}`:""}`,subtitle:e.media_title}:e.media_content_type==="channel"&&e.media_title?{...Z6,kind:"live",title:e.media_title}:Z6}willUpdate(e){super.willUpdate(e);let t=this.isOn();this.lastOn===!1&&t&&this.setPending("boot",!0,1200),this.lastOn=t;let C=this.attr("media","source");t&&C&&C!==this.lastSource&&(this.lastSource!==void 0&&this.setPending("banner",!0,3500),this.lastSource=C);let V=`${this.attr("media","volume_level")}|${this.attr("media","is_volume_muted")}`;this.lastVol!==void 0&&V!==this.lastVol&&t&&this.setPending("osd",!0,2500),this.lastVol=V}statusText(){let e=this.media();if(!e||e.state==="unavailable")return"Unavailable";if(!this.on())return"Off";let t=this.scene(),C=t.kind==="app"||t.kind==="live"?t.title:l4(this.source())??"On",V=e.state==="playing"?"Playing":e.state==="paused"?"Paused":void 0;return[C,V].filter(Boolean).join(" \xB7 ")}alerts(){return this.on()||this.canTurnOn()?[]:[{icon:$1,tone:"info",text:'To power the TV on, add the Wake on LAN integration (the card then wakes the TV itself) or a "samsungtv.turn_on" automation. On the TV, enable Settings \u203A General \u203A Network \u203A Expert Settings \u203A Power On with Mobile.'}]}stats(){let e=this.num("power_sensor");return e!==void 0&&e>0?[{key:"p",label:"Power",value:this.fmt(e),unit:"W",entity:this.eid("power_sensor")}]:[]}view(){let e=this.on(),t=this.source(),C=this.pending("banner",!1),V=S6(this.deviceId?this.h?.devices?.[this.deviceId]:void 0),i=this._config?.model??(/s95bd/i.test(V)?"S95BD":"S95BA"),L=Number(this._config?.size??/^[A-Z]{2}(55|65)S95B/.exec(V)?.[1])===55?55:65;return{on:e,booting:!!this.pending("boot",!1),scene:this.scene(),volume:this.volume(),muted:this.muted(),showVolume:!!this.pending("osd",!1),banner:C?l4(t):void 0,camera:this._config?.show_camera??i==="S95BD",size:L,dark:this.dark}}renderStage(){return Yt(this.view(),this.uid)}canTurnOn(){return(this.features()&F1.TURN_ON)===F1.TURN_ON||!!this.wolMac()}wolMac(){return this._config?.mac?this._config.mac:this.h?.services?.wake_on_lan?(this.deviceId?this.h?.devices?.[this.deviceId]:void 0)?.connections?.find(t=>t[0]==="mac")?.[1]:void 0}togglePower(){let e=this.eid("media");if(e){if(this.on()){this.setPending("power",!1,2e4),this.call("media_player","turn_off",{entity_id:e});return}if(this.setPending("power",!0,2e4),(this.features()&F1.TURN_ON)===F1.TURN_ON)this.call("media_player","turn_on",{entity_id:e});else{let t=this.wolMac();t?this.call("wake_on_lan","send_magic_packet",{mac:t}):this.clearPending("power")}}}send(e){let t=this.eid("remote"),C=this.eid("media");t?this.call("remote","send_command",{entity_id:t,command:e}):C&&this.platform()==="samsungtv_smart"&&this.call("media_player","play_media",{entity_id:C,media_content_type:"send_key",media_content_id:e})}canSendKeys(){return!!this.eid("remote")||this.platform()==="samsungtv_smart"}selectSource(e){let t=this.eid("media");t&&(this.setPending("source",e,15e3),this.setPending("banner",!0,3500),this.call("media_player","select_source",{entity_id:t,source:e}))}apps(){if(this._config?.apps)return this._config.apps;if(this.platform()!=="samsungtv")return[];let e=this.attr("media","source_list")??[];return di.filter(t=>!e.some(C=>j1(C)?.name===t.name))}launchApp(e){let t=this.eid("media");t&&(this.setPending("source",e.name,15e3),this.setPending("launched",e.name,12e3),this.call("media_player","play_media",{entity_id:t,media_content_type:"app",media_content_id:e.id}))}setVolume(e){let t=this.eid("media");t&&(this.setPending("vol",e/100),this.setPending("osd",!0,2500),this.call("media_player","volume_set",{entity_id:t,volume_level:e/100}))}stepVolume(e){let t=this.eid("media");t&&(this.setPending("osd",!0,2500),this.call("media_player",e?"volume_up":"volume_down",{entity_id:t}))}toggleMute(){let e=this.eid("media");if(!e)return;let t=!this.muted();this.setPending("mute",t),this.setPending("osd",!0,2500),this.call("media_player","volume_mute",{entity_id:e,is_volume_muted:t})}transportPlayer(){let e=this.eid("media"),t=this.features();if(e&&(t&(F1.PAUSE|F1.PLAY))!==0)return{id:e,f:t};let C=this.ent("st_media"),V=Number(C?.attributes.supported_features??0);if(C&&(V&(F1.PAUSE|F1.PLAY))!==0)return{id:C.entity_id,f:V}}transport(e){let t=this.transportPlayer();if(t)this.call("media_player",e,{entity_id:t.id});else if(e==="media_play_pause"&&this.canSendKeys()){let C=!!this.pending("keyPaused",!1);this.send(C?"KEY_PLAY":"KEY_PAUSE"),this.setPending("keyPaused",!C,1800*1e3)}}setPictureMode(e){let t=this.eid("picture_mode"),C=this.eid("media");t?this.call("select","select_option",{entity_id:t,option:e}):C&&this.platform()==="samsungtv_smart"&&this.call("samsungtv_smart","select_picture_mode",{entity_id:C,picture_mode:e})}setSoundMode(e){let t=(this.attr("media","sound_mode_list")?this.eid("media"):this.eid("st_media"))??this.eid("media");t&&this.call("media_player","select_sound_mode",{entity_id:t,sound_mode:e})}renderControls(){let e=this.on(),t=this.media()?.attributes??{},C=this.features(),V=t.source_list??this.ent("st_media")?.attributes.source_list??[],i=this.source(),o=this.apps(),L=this.volume(),a=this.ent("picture_mode")?.attributes.options??t.picture_mode_list??[],n=this.st("picture_mode")??t.picture_mode,s=t.sound_mode_list??this.ent("st_media")?.attributes.sound_mode_list??[],M=t.sound_mode??this.ent("st_media")?.attributes.sound_mode,l=this.transportPlayer(),d=l?.f??0,m=!!l||this.canSendKeys(),A=l?this.h?.states[l.id]?.state:void 0,v=A==="playing"?F9:A==="paused"?D9:E9,u=A==="playing"?"Pause":A==="paused"?"Play":"Play / pause",h=p=>{let c=this.media();return c&&this.h?.formatEntityAttributeValue?.(c,"source",p)||l4(p)||p};return x`
      ${V.length||o.length?x`<div class="sources" role="listbox" aria-label="Inputs and apps">
            ${V.map(p=>{let c=j1(p),y=e&&i===p;return x`<button class="chip ${y?"on":""}" role="option" aria-selected=${y} @click=${()=>this.selectSource(p)}>
                ${c?x`<span class="app-dot" style="background:${c.accent==="#ffffff"?c.bg[1]:c.accent}"></span>`:B(/hdmi/i.test(p)?Y9:/tv/i.test(p)?Q9:B7)}
                ${h(p)}
              </button>`})}
            ${o.map(p=>{let c=j1(p.id)??j1(p.name);return x`<button class="chip ${e&&i===p.name?"on":""}" @click=${()=>this.launchApp(p)}>
                ${c?x`<span class="app-dot" style="background:${c.accent==="#ffffff"?c.bg[1]:c.accent}"></span>`:B(B7)}
                ${p.name}
              </button>`})}
          </div>`:b}
      ${(C&F1.VOLUME_SET)===F1.VOLUME_SET&&L!==void 0?x`<div class="vol">
            <button class="round ${this.muted()?"on":""}" title="Mute" @click=${()=>this.toggleMute()} ?disabled=${!e}>
              ${B(this.muted()?e5:F2)}
            </button>
            <aa-slider
              label="Volume"
              .min=${0}
              .max=${100}
              .step=${1}
              .value=${Math.round(L*100)}
              ?disabled=${!e}
              @value-changing=${()=>this.setPending("osd",!0,2500)}
              @value-changed=${p=>this.setVolume(p.detail.value)}
            ></aa-slider>
          </div>`:(C&F1.VOLUME_STEP)===F1.VOLUME_STEP?x`<div class="vol steps">
              <button class="round ${this.muted()?"on":""}" title="Mute" @click=${()=>this.toggleMute()}>${B(this.muted()?e5:F2)}</button>
              <button class="round" title="Volume down" @click=${()=>this.stepVolume(!1)}>${B(X9)}</button>
              <button class="round" title="Volume up" @click=${()=>this.stepVolume(!0)}>${B(J9)}</button>
            </div>`:b}
      ${m?x`<div class="transport" role="group" aria-label="Playback">
            ${(d&F1.PREVIOUS)===F1.PREVIOUS?x`<button class="round" title="Previous" aria-label="Previous" ?disabled=${!e} @click=${()=>this.transport("media_previous_track")}>${B(G9)}</button>`:b}
            <button class="round" title=${u} aria-label=${u} ?disabled=${!e} @click=${()=>this.transport("media_play_pause")}>${B(v)}</button>
            ${(d&F1.NEXT)===F1.NEXT?x`<button class="round" title="Next" aria-label="Next" ?disabled=${!e} @click=${()=>this.transport("media_next_track")}>${B(z9)}</button>`:b}
          </div>`:b}
      <div class="chips">
        ${this.canSendKeys()?x`<button class="chip ${this.showRemote?"on":""}" @click=${()=>{this.showRemote=!this.showRemote,this.requestUpdate()}}>${B(I9)} Remote</button>`:b}
        ${a.length?x`<select class="chip" title="Picture mode" .value=${n??""} @change=${p=>this.setPictureMode(p.target.value)}>
              ${a.map(p=>x`<option value=${p} ?selected=${p===n}>Picture: ${p}</option>`)}
            </select>`:b}
        ${s.length?x`<select class="chip" title="Sound mode" .value=${M??""} @change=${p=>this.setSoundMode(p.target.value)}>
              ${s.map(p=>x`<option value=${p} ?selected=${p===M}>Sound: ${p}</option>`)}
            </select>`:b}
      </div>
      ${this.showRemote&&this.canSendKeys()?this.renderRemote():b}
    `}renderRemote(){let e=t=>()=>this.send(t);return x`<div class="remote">
      <div class="side">
        <button class="round" title="Back" @click=${e("KEY_RETURN")}>${B(l3)}</button>
        <button class="round" title="Home" @click=${e("KEY_HOME")}>${B(T9)}</button>
        <button class="round" title="Menu" @click=${e("KEY_MENU")}>${B(R9)}</button>
      </div>
      <div class="dpad">
        <button class="u" title="Up" @click=${e("KEY_UP")}>${B(D7)}</button>
        <button class="l" title="Left" @click=${e("KEY_LEFT")}>${B(b9)}</button>
        <button class="ok" title="OK" @click=${e("KEY_ENTER")}>OK</button>
        <button class="r" title="Right" @click=${e("KEY_RIGHT")}>${B(Z9)}</button>
        <button class="d" title="Down" @click=${e("KEY_DOWN")}>${B(F7)}</button>
      </div>
      <div class="side">
        <div class="rocker">
          <button title="Channel up" @click=${e("KEY_CHUP")}>${B(D7)}</button>
          <span>CH</span>
          <button title="Channel down" @click=${e("KEY_CHDOWN")}>${B(F7)}</button>
        </div>
        <button class="round" title="Info" @click=${e("KEY_INFO")}>${B(m3)}</button>
        <button class="round" title="Tools" @click=${e("KEY_TOOLS")}>${B(_9)}</button>
      </div>
    </div>`}};I3.styles=[r1,E`${g1(Xt)}`,E`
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
    `];var rC={w:3e3,h:3e3},pi=1474,mi=1646.1,ci=937.9/63.5,Ai=-.7,ui=-.31,q5=[440,320],hi=1.8,HC=258,VC=162,z3=63.5,vi=61.1,fi={r:64.3,a0:66.5,a1:113.5},d4=71,sC={r:27.64,half:18.25,bevel:1.46},xi={x:0,y:-46.4},gi={x:0,y:-19.9},yi=[{x:-42.2,y0:-8.37,y1:.23},{x:-39.1,y0:-10.45,y1:2.4},{x:-36,y0:-10.5,y1:2.36},{x:-32.9,y0:-8.4,y1:.2}],r2={x:7.2,y0:5.6,y1:36.9,tip0:8.3,tip1:34.2,tipX:6.2,spine:2,row0:10.35,pitch:5,rowH:2.9},c1={x:-3.1,y:17.4},_6=55.6,iC=3.05,oC=51.45,LC=2.15,N3=59.2,bi="Helvetica, Arial, 'Liberation Sans', sans-serif",Zi="'Arial Narrow', 'Helvetica Neue Condensed', 'Roboto Condensed', 'Liberation Sans Narrow', Arial, sans-serif",Si="'Arial Rounded MT Bold', 'Helvetica Rounded', 'Nunito', Arial, sans-serif",aC=H=>H*Math.PI/180,z2=(H,r)=>`${(H*Math.cos(aC(r))).toFixed(3)} ${(H*Math.sin(aC(r))).toFixed(3)}`;function w6(H,r,e){let t=e>r?1:0,C=Math.abs(e-r)>180?1:0;return`M${z2(H,r)} A${H} ${H} 0 ${C} ${t} ${z2(H,e)}`}function _i(){let{r:H,a0:r,a1:e}=fi;return`M${z2(z3,e)} A${z3} ${z3} 0 1 1 ${z2(z3,r)} L${z2(H,r+.6)} A${H} ${H} 0 0 1 ${z2(H,e-.6)} Z`}function wi(){let{r:H,half:r}=sC,e=Math.sqrt(H*H-r*r),t=Math.sqrt((z3-.6)**2-r*r);return`M${-r} ${t.toFixed(3)} V${e.toFixed(3)} A${H} ${H} 0 1 1 ${r} ${e.toFixed(3)} V${t.toFixed(3)}`}function L5(H,r,e,t,C){let V=`${H}-tp-${r}`,i=t.r,o=Math.abs(t.a1-t.a0)*Math.PI*i/180,L=t.cap/.716,a=(n,s,M,l)=>g`<text transform=${`translate(${n} ${s})`}
      font-family=${t.font} font-weight=${t.weight} font-size=${L.toFixed(3)} fill=${M} fill-opacity=${l}>
      <textPath href=${`#${V}`} textLength=${o.toFixed(2)} lengthAdjust="spacingAndGlyphs">${e}</textPath></text>`;return g`<path id=${V} d=${w6(i,t.a0,t.a1)} fill="none" />
    ${a(.13,.13,C.embossShadow,C.embossShadowOp)}
    ${a(-.09,-.09,"#ffffff",C.embossLightOp)}
    ${a(0,0,C.emboss,1)}`}function nC(H,r,e,t,C){let V=t===r?-1:1,i=t,o=t-V*(1.5/H*(180/Math.PI)),L=t===r?w6(H,o,e):w6(H,r,o),a=z2(H,i),n=z2(H+.75,o),s=z2(H-.75,o),M=(l,d,m,A)=>g`<g transform=${`translate(${l} ${d})`} opacity=${A}>
      <path d=${L} fill="none" stroke=${m} stroke-width="0.42" />
      <path d=${`M${a} L${n} L${s} Z`} fill=${m} />
    </g>`;return g`${M(.12,.12,C.embossShadow,C.embossShadowOp)}${M(-.08,-.08,"#ffffff",C.embossLightOp)}${M(0,0,C.emboss,1)}`}function ki(H){return H?{face0:"#ecece8",face1:"#dfdfda",face2:"#cbcbc5",emboss:"#e4e4df",embossShadow:"#000000",embossShadowOp:.3,embossLightOp:.55,cage:"#f2f2ef",cageSlope:"#d6d6d0",flange:"#d9d9d4",shadowOp:.55,bloom:1}:{face0:"#f8f8f5",face1:"#efefeb",face2:"#dededa",emboss:"#f2f2ee",embossShadow:"#000000",embossShadowOp:.22,embossLightOp:.95,cage:"#fcfcfa",cageSlope:"#e3e3de",flange:"#ebebe7",shadowOp:.26,bloom:.62}}function $i(H){return g`${yi.map(({x:r,y0:e,y1:t})=>g`<g>
      <rect x=${r-2/2-.12} y=${e-.12} width=${2+.24} height=${t-e+.24} rx=${2/2+.12} fill="#000" opacity="0.08" />
      <rect x=${r-2/2} y=${e} width=${2} height=${t-e} rx=${2/2} fill="#2b2521" />
      <rect x=${r-2/2} y=${e} width=${2} height=${t-e} rx=${2/2} fill=${`url(#${H}-slot)`} />
      <path d=${`M${r+2/2-.05} ${e+1} V${t-1}`} stroke="#fff" stroke-opacity="0.55" stroke-width="0.22" />
    </g>`)}`}function Oi(H,r){let e=m=>`url(#${H}-${m})`,{x:t,y0:C,y1:V,tip0:i,tip1:o,tipX:L,spine:a,row0:n,pitch:s,rowH:M}=r2,l=[0,1,2,3,4].map(m=>n+m*s),d=.95;return g`
    <!-- soft shadow the guard throws across the face, away from the light -->
    <rect x=${-t+2.6} y=${C+1.4} width=${2*t} height=${V-C} rx="1.2" fill="#000" opacity=${r.shadowOp*.55} filter=${e("soft")} />
    <!-- footprint: the dark line where the guard stands on the face -->
    <rect x=${-t-.15} y=${C-.15} width=${2*t+.3} height=${V-C+.3} rx="0.9" fill="#3b3e3b" opacity="0.75" />
    <!-- looking down into the guard: dark round the walls, the circuit board's grey-green further in -->
    <rect x=${-t} y=${C} width=${2*t} height=${V-C} rx="0.8" fill="#1d2319" />
    ${l.map(m=>g`<rect x=${-t+.2} y=${m} width=${t-a-.2} height=${M} fill=${e("winL")} />
        <rect x=${a} y=${m} width=${t-a-.2} height=${M} fill=${e("winR")} />`)}
    <!-- thermistor: orange-red glass bead on two white leads, seen through the second and third windows -->
    <g clip-path=${e("winClip")}>
      <path d=${`M${c1.x-.25} ${c1.y+.8} C${c1.x-.45} ${c1.y+3.5} ${c1.x-.9} ${c1.y+5} ${c1.x-.55} ${c1.y+7.5}`}
        fill="none" stroke="#efeeea" stroke-opacity=${d} stroke-width="0.5" />
      <path d=${`M${c1.x+.25} ${c1.y+.8} C${c1.x+.5} ${c1.y+3.2} ${c1.x+.1} ${c1.y+5.2} ${c1.x+.45} ${c1.y+7.5}`}
        fill="none" stroke="#e2e1dc" stroke-opacity=${d} stroke-width="0.5" />
      <ellipse cx=${c1.x} cy=${c1.y} rx="0.78" ry="1.2" fill=${e("bead")} />
      <ellipse cx=${c1.x-.25} cy=${c1.y-.45} rx="0.22" ry="0.32" fill="#fff" opacity="0.7" />
    </g>
    <!-- the tip: a ladder of bars on a central spine, with sloped ends -->
    <path d=${`M${-t} ${C+.8} Q${-t} ${C} ${-t+.8} ${C} H${t-.8} Q${t} ${C} ${t} ${C+.8} V${i} H${-t} Z`} fill=${e("slopeTop")} />
    <path d=${`M${-t} ${o} H${t} V${V-.8} Q${t} ${V} ${t-.8} ${V} H${-t+.8} Q${-t} ${V} ${-t} ${V-.8} Z`} fill=${e("slopeBot")} />
    <!-- slots through the sloped ends -->
    <rect x="-2.9" y=${C+.4} width="5.7" height=${i-C-.3} rx="0.35" fill="#262826" />
    <rect x="-2.6" y=${C+1.6} width="5.1" height=${i-C-1.5} rx="0.25" fill="#7d8580" opacity="0.6" />
    <rect x="-2.7" y=${o+.8} width="5.3" height=${V-o-1.1} rx="0.35" fill="#262826" />
    <rect x="-2.4" y=${o+.8} width="4.7" height="0.9" rx="0.25" fill="#9aa19c" opacity="0.55" />
    <rect x=${-a} y=${i} width=${2*a} height=${o-i} fill=${e("tip")} />
    ${[0,1,2,3,4,5].map(m=>{let A=m===0?i:l[m-1]+M,v=m===5?o:l[m];return g`<rect x=${-L} y=${A} width=${2*L} height=${v-A} fill=${e("tip")} />
        <rect x=${-t} y=${A+.25} width=${t-L} height=${Math.max(0,v-A-.5)} fill=${r.cageSlope} />
        <rect x=${L} y=${A+.25} width=${t-L} height=${Math.max(0,v-A-.5)} fill=${r.cageSlope} opacity="0.8" />
        <rect x=${-L} y=${v-.32} width=${2*L} height="0.32" fill="#000" opacity="0.1" />`})}
    <!-- light catching the left edge of the spine and the bars -->
    <path d=${`M${-a+.15} ${i} V${o}`} stroke="#fff" stroke-width="0.3" />
    <path d=${`M${a-.1} ${i} V${o}`} stroke="#000" stroke-opacity="0.08" stroke-width="0.3" />
    <path d=${`M${-t+.1} ${C+.8} V${V-.8}`} stroke="#fff" stroke-opacity="0.65" stroke-width="0.25" />
  `}function Ti(H,r,e){let t=i=>`url(#${H}-${i})`,{x:C,y:V}=xi;return g`<g transform=${`translate(${C} ${V})`}>
    <!-- the button stands 1.2 mm proud: a small shadow below-right -->
    <circle cx="0.35" cy="0.4" r="4.25" fill="#000" opacity=${r.shadowOp*.45} filter=${t("soft2")} />
    <circle r="4.12" fill="#5f5b57" />
    <circle r="3.92" fill=${t("dome")} />
    <circle r="3.45" fill="none" stroke="#4a4744" stroke-opacity="0.65" stroke-width="0.16" />
    <circle r="2.75" fill=${t("redCore")} />
    <!-- red LED under the lens -->
    ${e.red==="off"?b:g`<g class=${`kd-led kd-red ${e.red}`} opacity=${e.red==="rapid"?1:0} style=${e.red==="standby"?`animation-duration:${e.period.toFixed(1)}s;animation-delay:${(-e.phase).toFixed(2)}s`:""}>
          <circle r=${e.trace?0:9.5} fill=${t("redBloom")} opacity=${r.bloom} />
          <circle r="2.6" fill=${t("redOn")} />
        </g>`}
    <!-- glints on the clear dome -->
    <path d="M-2.9 -1.6 A3.3 3.3 0 0 1 -0.6 -3.3" fill="none" stroke="#fff" stroke-opacity="0.9" stroke-width="0.55" stroke-linecap="round" />
    <ellipse cx="-1.1" cy="-1.5" rx="0.55" ry="0.35" fill="#fff" opacity="0.55" transform="rotate(-35 -1.1 -1.5)" />
    <path d="M1.4 3.2 A3.5 3.5 0 0 0 3.2 1.4" fill="none" stroke="#fff" stroke-opacity="0.35" stroke-width="0.3" stroke-linecap="round" />
    ${e.cueTest&&!e.trace?g`<circle class="kd-cue" r="6.2" fill="none" style="stroke: var(--aa-accent, #43a047)" stroke-width="0.7" />`:b}
  </g>`}function Pi(H,r,e){let t=i=>`url(#${H}-${i})`,{x:C,y:V}=gi;return g`<g transform=${`translate(${C} ${V})`}>
    <circle r="4.12" fill="#55524f" />
    <circle r="3.92" fill=${t("flushLens")} />
    <circle r="2.95" fill="none" stroke="#b9bbb9" stroke-opacity="0.55" stroke-width="0.22" />
    <circle r="2.7" fill=${t("greenCore")} />
    ${e.ac?g`<g class="kd-led kd-green">
          <circle r=${e.trace?0:8.5} fill=${t("greenBloom")} opacity=${r.bloom} />
          <circle r="2.65" fill=${t("greenOn")} />
        </g>`:b}
    <path d="M-2.6 -2.2 A3.4 3.4 0 0 1 -0.4 -3.35" fill="none" stroke="#fff" stroke-opacity="0.75" stroke-width="0.4" stroke-linecap="round" />
  </g>`}function Ri(H,r){let e={font:bi,weight:400},t={font:Zi,weight:700};return g`
    ${L5(H,"paint","DO NOT PAINT",{r:_6,a0:178.2,a1:209.6,cap:3,...e},r)}
    ${L5(H,"imp","IMPORTANT:",{r:_6,a0:211.4,a1:234.3,cap:iC,...e},r)}
    ${L5(H,"see","SEE OWNER\u2019S MANUAL FOR COMPLETE OPERATING INSTRUCTIONS, ADDITIONAL MARKINGS ON BACK, DISCONNECT POWER.",{r:_6,a0:239.8,a1:416.1,cap:iC,...t},r)}
    ${L5(H,"hush","PUSH TO HUSH",{r:oC,a0:236.4,a1:260,cap:LC,...t},r)}
    ${L5(H,"hold","PUSH AND HOLD TO TEST",{r:oC,a0:277.8,a1:317.8,cap:LC,...t},r)}
    <!-- read from below, these run anticlockwise with their tops toward the centre -->
    ${L5(H,"off","OFF",{r:N3,a0:163.6,a1:156.1,cap:3,...e},r)}
    ${L5(H,"twist","TWIST",{r:N3,a0:152.8,a1:141.1,cap:3,...e},r)}
    ${L5(H,"on","ON",{r:N3,a0:137.5,a1:131.4,cap:3,...e},r)}
    ${nC(N3-1.5,165.7,172.1,172.1,r)}
    ${nC(N3-1.5,123.6,130,123.6,r)}
    <!-- TEST WEEKLY, straight, under the button -->
    ${[[.12,.12,r.embossShadow,r.embossShadowOp],[-.08,-.08,"#ffffff",r.embossLightOp],[0,0,r.emboss,1]].map(([C,V,i,o])=>g`<text x=${Number(C)} y=${-38.24+Number(V)} text-anchor="middle" font-family=${Si} font-weight="700"
        font-size=${(2.03/.716).toFixed(3)} textLength="19.1" lengthAdjust="spacingAndGlyphs" fill=${String(i)} fill-opacity=${Number(o)}>TEST WEEKLY</text>`)}`}var Bi=[{cx:70,cy:70,rx:190,ry:92,dur:9.5,delay:0},{cx:250,cy:250,rx:220,ry:105,dur:11,delay:-3.1},{cx:380,cy:120,rx:170,ry:80,dur:8.2,delay:-5.6},{cx:150,cy:190,rx:240,ry:120,dur:12.5,delay:-8.4},{cx:320,cy:30,rx:200,ry:70,dur:10.2,delay:-1.7},{cx:20,cy:290,rx:200,ry:80,dur:9,delay:-6.9}];function Fi(H,r){return g`<g class="kd-haze" opacity=${Math.min(1,r).toFixed(3)} style="transition: opacity 3s ease">
    ${Bi.map(e=>g`<ellipse class="kd-puff" cx=${e.cx} cy=${e.cy} rx=${e.rx} ry=${e.ry} fill=${`url(#${H}-haze)`}
        style=${`--a:${-320-e.cx}px;--b:${q5[0]+320-e.cx}px;animation-duration:${e.dur}s;animation-delay:${e.delay}s`} />`)}
  </g>`}function MC(H,r){let e=L=>`${r}-${L}`,t=L=>`url(#${e(L)})`,C=ki(H.dark),V=_i(),i=g`
    <!-- FACE -->
    <path d=${V} fill=${t("face")} />
    <!-- the rounded edge: catches the light along the upper left, falls into shade at the lower right -->
    <path d=${V} fill="none" stroke=${t("rim")} stroke-width="2.4" transform="scale(0.9811)" />
    <path d=${V} fill="none" stroke="#000" stroke-opacity="0.22" stroke-width="0.35" />
    <circle r=${vi+.2} fill="none" stroke="#fff" stroke-opacity="0.5" stroke-width="0.3" />
    <!-- keyhole panel: very slightly raised, its 1.5 mm bevel lit on the left -->
    <path d=${wi()} fill="none" stroke=${t("bevel")} stroke-width=${sC.bevel} />
    ${Ri(r,C)}
    ${$i(r)}
    ${Pi(r,C,H)}
    ${Ti(r,C,H)}
    ${Oi(r,C)}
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
      <radialGradient id=${e("flange")} gradientUnits="userSpaceOnUse" cx="0" cy="0" r=${d4}>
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
      <linearGradient id=${e("tip")} gradientUnits="userSpaceOnUse" x1=${-r2.x} y1="0" x2=${r2.x} y2="0">
        <stop offset="0" stop-color="#ffffff" />
        <stop offset="0.6" stop-color=${C.cage} />
        <stop offset="1" stop-color=${C.cageSlope} />
      </linearGradient>
      <linearGradient id=${e("winL")} gradientUnits="userSpaceOnUse" x1=${-r2.x} y1="0" x2=${-r2.spine} y2="0">
        <stop offset="0" stop-color="#121710" />
        <stop offset="0.24" stop-color="#1f271d" />
        <stop offset="0.36" stop-color="#5f6c65" />
        <stop offset="1" stop-color="#8e9b95" />
      </linearGradient>
      <linearGradient id=${e("winR")} gradientUnits="userSpaceOnUse" x1=${r2.spine} y1="0" x2=${r2.x} y2="0">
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
        ${[0,1,2,3,4].map(L=>g`<rect x=${-r2.x} y=${r2.row0+L*r2.pitch} width=${2*r2.x} height=${r2.rowH} />`)}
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
      <radialGradient id=${e("warm")} gradientUnits="userSpaceOnUse" cx=${HC-120} cy=${VC} r="330">
        <stop offset="0" stop-color="#ff9a52" stop-opacity="0.22" />
        <stop offset="1" stop-color="#ff9a52" stop-opacity="0" />
      </radialGradient>
      <filter id=${e("soft")} x="-30%" y="-20%" width="160%" height="140%"><feGaussianBlur stdDeviation="1.3" /></filter>
      <filter id=${e("soft2")} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.35" /></filter>
    </defs>`;return H.trace?x`<svg viewBox=${`0 0 ${rC.w} ${rC.h}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label="Kidde HD135F heat alarm">
      ${o}
      <g transform=${`translate(${pi} ${mi}) scale(${ci}) rotate(${Ai}) translate(${ui} 0)`}>${i}</g>
    </svg>`:x`<svg viewBox=${`0 0 ${q5[0]} ${q5[1]}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label="Kidde HD135F heat alarm on the ceiling">
    ${o}
    <!-- warm cast over the ceiling while hot gas flows along it -->
    <rect x="0" y="0" width=${q5[0]} height=${q5[1]} fill=${t("warm")} opacity=${Math.min(1,H.heat).toFixed(3)}
      style="transition: opacity 2.5s ease" />
    <g transform=${`translate(${HC} ${VC}) scale(${hi})`}>
      <!-- light the unit blocks from the ceiling around it -->
      <circle cx="3" cy="5" r="96" fill=${t("ceiling")} />
      <!-- TRIM RING flange at the ceiling, in the shade of the body near its edge -->
      <circle r=${d4} fill=${t("flange")} />
      <circle r=${d4-.75} fill="none" stroke=${t("lip")} stroke-width="1.3" />
      <circle r=${d4} fill="none" stroke="#000" stroke-opacity="0.18" stroke-width="0.3" />
      <circle r="69" fill=${t("bodyShadow")} />
      ${i}
    </g>
    ${H.heat>.01?Fi(r,H.heat):b}
  </svg>`}var lC=`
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
`;var Di=135;function dC(){let H="demo_kidde_zen17",r="demo_garage_zse44",e="garage_heat_alarm",t="garage_sensor",C=`binary_sensor.${e}_overheat_detected`,V=`sensor.${t}_air_temperature`,i=0,o="idle",L=0,a=30,n=130,s=!1,M=NaN,l="";return{platform:"zwave_js",device:K(H,"Zooz","ZEN17","Garage Heat Alarm",{model_id:"ZEN17",sw_version:"1.30",hw_version:"2",area_id:"garage"}),extraDevices:[K(r,"Zooz","ZSE44","Garage Sensor",{model_id:"ZSE44",sw_version:"1.20",area_id:"garage"})],entities:[{entity_id:C,state:"off",attributes:{friendly_name:"Garage Heat Alarm Overheat detected",device_class:"heat"},reg:{entity_category:"diagnostic"}},{entity_id:`switch.${e}`,state:"off",attributes:{friendly_name:"Garage Heat Alarm"}},{entity_id:`switch.${e}_2`,state:"off",attributes:{friendly_name:"Garage Heat Alarm (2)"}},{entity_id:`sensor.${e}_node_status`,state:"alive",attributes:{friendly_name:"Garage Heat Alarm Node status",device_class:"enum",options:["alive","asleep","awake","dead","unknown"]},reg:{translation_key:"node_status",entity_category:"diagnostic"}},{entity_id:`button.${e}_ping`,state:"unknown",attributes:{friendly_name:"Garage Heat Alarm Ping"},reg:{translation_key:"ping",entity_category:"diagnostic"}},{entity_id:V,state:"68.9",attributes:{friendly_name:"Garage Sensor Air temperature",device_class:"temperature",unit_of_measurement:"\xB0F",state_class:"measurement"},reg:{device_id:r}},{entity_id:`sensor.${t}_humidity`,state:"47",attributes:{friendly_name:"Garage Sensor Humidity",device_class:"humidity",unit_of_measurement:"%",state_class:"measurement"},reg:{device_id:r}},{entity_id:`sensor.${t}_battery_level`,state:"92",attributes:{friendly_name:"Garage Sensor Battery level",device_class:"battery",unit_of_measurement:"%",state_class:"measurement"},reg:{device_id:r,entity_category:"diagnostic"}}],service(d,m,A,v){let u=String(v.entity_id??"");if(m==="switch"){let h=d.get(u)?.state==="on";d.set(u,A==="turn_on"?"on":A==="turn_off"||h?"off":"on")}else m==="button"&&A==="press"&&d.set(u,new Date().toISOString());return!0},tick(d,m){i+=m;let A=d.get(V)?.state??"69";if((A!==l||!Number.isFinite(M))&&(M=Number(A)),!Number.isFinite(M))return;let v=M,u=69+1.5*Math.sin(i/140),h=c=>1-Math.exp(-m/c),p=v;switch(o){case"idle":p=v+(u-v)*h(60),i>=n?(o="rise",L=i+85):i>=a&&(o="test",L=i+7,s=!0,d.set(C,"on"));break;case"test":i>=L&&(o="idle",a=i+110,s=!1,d.set(C,"off"));break;case"rise":p=v+(158-v)*h(26),i>=L&&(o="fall");break;case"fall":p=v+(u-v)*h(38),p<u+2&&(o="idle",n=i+480,a=Math.max(a,i+60));break}if(M=p,l=p.toFixed(1),l!==A&&d.set(V,l),o==="rise"||o==="fall"){let c=p>=Di;c!==s&&(s=c,d.set(C,c?"on":"off"))}}}}var $0=135,k6=100,Ei=120,pC=12e4,$6=6e4,G3=2e4,Ii=/battery|tamper|cover|online|offline|connect|node_status|firmware|update|end_of_life|eol|replace|fault|malfunction|idle|power|test|hush|identif|locate|lost|reset|signal|ping|co_alarm|hardwire_co|carbon_monoxide|water|freeze|leak|motion|occupancy/,Ni=["battery","battery_charging","tamper","connectivity","update","power","plug","running","moving","light","carbon_monoxide","moisture","cold","motion","occupancy","presence","vibration"],mC=new RegExp(["cpu|chip|soc|processor|board|internal|battery|device_temp|mcu|pcb|heat_?sink","freezer|fridge|refrigerator|oven|cooler|probe","water|pool|hot_?tub|dhw|boiler(?!_room)|furnace(?!_room)|supply|return|exhaust|extract|flue|buffer|solar_|collector","compressor|condenser|evaporator|inverter|charger|connector|evse|wallbox","outdoor|outside|dew|feels|apparent|forecast|setpoint|setting|target","(^|_)(spa|heaters?|handle)(_|\\d|$)"].join("|")),O6=["kidde","kidde_homesafe"],zi=new Set(["zooz","zen16","zen17","zen55","kidde","ecolink","ring","relay","universal","smoke","heat","alarm","listener","detector","sensor","node","input","firefighter","homesafe","the","module","contact","zwave","wave","signal"]),Gi=/zen\s*55|ff-?zwave|firefighter/i,Wi=/zen\s*1[67]\b|multi\s*relay|universal relay/i,Ui=/\bheat\s*(alarm|detector|sensor)|\bhd135/i,qi=new Set(["basement","cellar","crawlspace","crawl","utility","mechanical","boiler","furnace","attic","loft","kitchen","pantry","bedroom","nursery","office","study","den","living","lounge","family","dining","hall","hallway","landing","stairs","stairway","upstairs","downstairs","bathroom","laundry","mudroom","foyer","entry","entryway","porch","deck","patio","yard","garden","shed","workshop","barn","garage","closet","playroom","gym","sunroom","library","outdoor","outside"]),W3=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"],T6=H=>H.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"");function Qi(H,r){return r==="\xB0C"?H*1.8+32:r==="K"?(H-273.15)*1.8+32:H}function ji(H){if(H==null||H==="")return;if(H instanceof Date)return Number.isNaN(H.getTime())?void 0:new Date(H.getUTCFullYear(),H.getUTCMonth(),H.getUTCDate());let r=String(H).trim(),e=/^(\d{4})-(\d{1,2})(?:-(\d{1,2}))?/.exec(r);if(e)return new Date(Number(e[1]),Number(e[2])-1,Number(e[3]??1));if(e=/^(\d{4})[\s/.,-]*([a-z]{3})[a-z]*\.?(?:[\s/.,-]*(\d{1,2}))?$/i.exec(r),e&&W3.includes(e[2].toLowerCase()))return new Date(Number(e[1]),W3.indexOf(e[2].toLowerCase()),Number(e[3]??1));if(e=/^([a-z]{3})[a-z]*\.?[\s/.,-]*(?:(\d{1,2})[\s/.,-]+)?(\d{4})$/i.exec(r),e&&W3.includes(e[1].toLowerCase()))return new Date(Number(e[3]),W3.indexOf(e[1].toLowerCase()),Number(e[2]??1));if(e=/^(\d{1,2})[/.-](\d{4})$/.exec(r),e)return new Date(Number(e[2]),Number(e[1])-1,1);if(e=/^(\d{4})$/.exec(r),e)return new Date(Number(e[1]),0,1)}function cC(H){let r=new Map;for(let e of Object.values(H.entities??{})){if(!e.device_id||!e.entity_id.startsWith("binary_sensor."))continue;let t=H.states[e.entity_id];if(!t)continue;let C=e.entity_id.slice(14),V=t.attributes.device_class,i=H.devices?.[e.device_id],o=`${i?.model??""} ${i?.model_id??""}`,L=0;/overheat_detected$|heat_alarm|heat_detected/.test(C)||V==="heat"?L=Wi.test(o)?3:1:/hardwire_?smoke/.test(C)?L=2:(V==="smoke"||/smoke_detected$/.test(C))&&(L=1),L&&(Gi.test(o)&&(L+=1),Ui.test(`${i?.name_by_user??""} ${i?.name??""}`)&&(L+=2),r.set(e.device_id,Math.max(r.get(e.device_id)??0,L)))}return[...r.entries()].filter(([,e])=>e>=2).sort((e,t)=>t[1]-e[1]).map(([e])=>e)}var U3=class extends C1{constructor(){super(...arguments);this.primaryRole="alarm";this.viewBox=q5;this.defaultName="Kidde HD135F Heat Alarm";this.roleSpecs={alarm:{domains:["binary_sensor"],patterns:[/overheat_detected$/,/heat_(alarm|detected)/,/hardwire_?smoke/,/(^|_)interconnect/,/smoke_detected$/,/smoke_alarm$/],names:[/heat|hardwire|interconnect|hd135/i],deviceClasses:["heat","smoke","safety","sound","problem","door","opening","window","garage_door"],filter:e=>!Ii.test(e.objectId)&&!Ni.includes(String(e.state?.attributes.device_class??"")),anyOfDomain:!0},test:{domains:["button"],keys:["test"],patterns:[/(^|_)test$/],names:[/\btest\b/i],filter:e=>!/ping|identify|idle|reset|restart|reboot|clear/.test(e.objectId)},hush:{domains:["button"],keys:["hush"],patterns:[/(^|_)(hush|silence)$/],names:[/hush|silence/i]},battery:{domains:["sensor","binary_sensor"],deviceClasses:["battery"],units:["%"],patterns:[/battery(_level)?$/,/battery_state$/]},battery_low:{domains:["binary_sensor"],deviceClasses:["battery"],patterns:[/low_battery|battery_low|replace_battery/]},problem:{domains:["binary_sensor"],deviceClasses:["problem"],patterns:[/fault|problem|end_of_life|malfunction/],filter:e=>!/battery|test/.test(e.objectId)},tamper:{domains:["binary_sensor"],deviceClasses:["tamper"],patterns:[/tamper|cover_removed/]},connectivity:{domains:["binary_sensor","sensor"],keys:["node_status"],deviceClasses:["connectivity"],patterns:[/node_status$/,/(^|_)online$/,/connectivity$/]},power:{domains:["binary_sensor"],deviceClasses:["power","plug"],patterns:[/ac_power|mains|ac_present|power_status/],names:[/\bac\b|mains/i],filter:e=>!/disconnect|lost|fail|outage|off$/.test(e.objectId)},temperature:{domains:["sensor"],deviceClasses:["temperature"],units:["\xB0F","\xB0C","K"],patterns:[/temperature$/,/_temp$/],filter:e=>!mC.test(e.objectId)&&e.reg?.entity_category!=="diagnostic"&&!O6.includes(e.reg?.platform??"")}};this.period=30+Math.random()*10;this.phase=Math.random()*this.period;this.tempNearby=!1;this.confirmUntil=0;this.timers=new Set}static getConfigElement(){return document.createElement("kidde-hd135f-card-editor")}static getStubConfig(e){try{let t=e?.entities?cC(e):[];if(t.length)return{device:t[0]}}catch{}return{demo:!0}}getCardSize(){return 7}demoFixture(){return dC()}hasPower(){return!1}isOn(){return this.mode()!=="offline"}defaultDevice(e){return cC(e)[0]}afterResolve(e){if(this.tempNearby=!1,this.roles.temperature)return;let t=this.roles.alarm;if(t&&O6.includes(e.entities?.[t]?.platform??""))return;let C=this.nearbyTemperature(e);C&&(this.roles.temperature=C,this.tempNearby=!0)}nearbyTemperature(e){let t=this.roles.alarm,C=t?e.entities?.[t]:void 0,V=C?.device_id??this.deviceId,i=V?e.devices?.[V]:void 0,o=C?.area_id??i?.area_id??void 0,L=i?.name_by_user||i?.name||String(this.ent("alarm")?.attributes.friendly_name??""),a=T6(L).split("_").find(l=>l.length>=4&&!zi.has(l)),n=new Set(T6(`${L} ${o&&e.areas?.[o]?.name||""}`).split("_")),s,M=0;for(let[l,d]of Object.entries(e.states)){if(!l.startsWith("sensor.")||d.attributes.device_class!=="temperature"||!["\xB0F","\xB0C","K"].includes(String(d.attributes.unit_of_measurement)))continue;let m=l.slice(7);if(mC.test(m))continue;let A=e.entities?.[l];if(A?.entity_category==="diagnostic"||V&&A?.device_id===V||O6.includes(A?.platform??"")||T6(`${m} ${String(d.attributes.friendly_name??"")}`).split("_").some(p=>qi.has(p)&&!n.has(p)))continue;let u=A?.area_id??(A?.device_id?e.devices?.[A.device_id]?.area_id:void 0),h=0;o&&u===o&&(h+=10),a&&m.startsWith(`${a}_`)&&(h+=6),h&&(A?.hidden&&(h-=2),/(^|_)(air|room|ambient|ceiling)(_|$)/.test(m)&&(h+=1),h>M&&(s=l,M=h))}return M>=6?s:void 0}later(e){let t=setTimeout(()=>{this.timers.delete(t),this.bump()},e);this.timers.add(t)}disconnectedCallback(){super.disconnectedCallback();for(let e of this.timers)clearTimeout(e);this.timers.clear()}willUpdate(e){super.willUpdate(e),this.trackGuidedTest();let t=this.ent("test")?.state,C=this.remoteTestAge();t&&t!==this.testSeen&&C!==void 0&&C>=0&&C<G3&&(this.testSeen=t,this.later(G3-C+200))}trackGuidedTest(){let e=this.guided;if(!e)return;let t=Date.now();if(e.done){t-(e.at??t)>$6&&(this.guided=void 0);return}let C=this.st("alarm")==="on";C&&!e.on&&(e.on=t),!C&&e.on?(e.off=t,e.done="pass",e.at=t,this.later($6+100)):!e.on&&t-e.start>pC&&(e.done="timeout",e.at=t,this.later($6+100))}guidedRunning(){return!!this.guided&&!this.guided.done}remoteTestAge(){let e=this.ent("test"),t=e?Date.parse(e.state):NaN;return this.pending("test",!1)?0:Number.isFinite(t)?Date.now()-t:void 0}remoteTesting(){let e=this.remoteTestAge();return e!==void 0&&e>=-5e3&&e<G3}userUnit(){return this.h?.config?.unit_system?.temperature==="\xB0C"?"\xB0C":"\xB0F"}tempF(){let e=this.ent("temperature");if(!V1(e))return;let t=parseFloat(e.state);if(Number.isFinite(t))return Qi(t,e.attributes.unit_of_measurement??this.userUnit())}inUnit(e){return this.userUnit()==="\xB0C"?(e-32)/1.8:e}fmtTemp(e){let t=this.inUnit(e);return this.fmt(t,Math.abs(t)<100&&this.userUnit()==="\xB0C"?1:0)}tripText(){return this.userUnit()==="\xB0C"?"57\xA0\xB0C":`${$0}\xA0\xB0F`}acPower(){let e=this.ent("power");return V1(e)?e.state==="on":!0}bridgeOffline(){let e=this.ent("alarm");if(!V1(e))return!0;let t=this.ent("connectivity");return t?t.entity_id.startsWith("sensor.")?t.state==="dead":t.state==="off":!1}mode(){let e=this.ent("alarm");if(!e||this.bridgeOffline())return"offline";let t=this.tempF();return e.state==="on"?t!==void 0&&t>=Ei?"alarm":this.guidedRunning()||this.remoteTesting()?"test":t===void 0?"alarm":"sounding":this.remoteTesting()?"test":"standby"}heat(){let e=this.tempF();return e===void 0||e<=95?0:Math.min(1,(e-95)/55)}bridgeName(){let e=this.h,t=this.eid("alarm"),C=t?e?.entities?.[t]:void 0,V=C?.device_id?e?.devices?.[C.device_id]:void 0,i=V?.model&&V?.manufacturer?`${V.manufacturer} ${V.model}`.replace(/\s*\(.*\)$/,""):"";if(i&&i.length<=20)return i;let o=V?.model_id&&V.model_id.length<=12?V.model_id:void 0;return o&&V?.manufacturer?`${V.manufacturer} ${o}`:V?.name_by_user||V?.name||i||"the bridge"}replaceBy(){let e=ji(this._config?.date_code);if(!(!e||Number.isNaN(e.getTime())))return new Date(e.getFullYear()+10,e.getMonth(),e.getDate())}monthYear(e){try{return e.toLocaleDateString(this.h?.locale?.language||void 0,{month:"short",year:"numeric"})}catch{return`${W3[e.getMonth()]} ${e.getFullYear()}`}}clock(e){try{return new Date(e).toLocaleTimeString(this.h?.locale?.language||void 0,{hour:"numeric",minute:"2-digit"})}catch{return new Date(e).toTimeString().slice(0,5)}}batteryInfo(){let e=this.ent("battery"),t=this.isTrue("battery_low");if(!V1(e))return{low:t};if(e.entity_id.startsWith("binary_sensor."))return{low:t||e.state==="on",entity:e};let C=parseFloat(e.state);return{pct:Number.isFinite(C)?C:void 0,low:t||Number.isFinite(C)&&C<=20,entity:e}}where(){let e=this.ent("temperature");if(!e)return"";let t=this.h,C=t?.entities?.[e.entity_id],V=C?.device_id?t?.devices?.[C.device_id]:void 0,i=C?.area_id??V?.area_id;return(i?t?.areas?.[i]?.name:void 0)||V?.name_by_user||V?.name||"Nearby"}statusText(){let e=this.ent("alarm");if(!e)return"Not found";let t=this.mode(),C=this.tempF();switch(t){case"offline":return e.state==="unknown"?"Waiting for the first report":"No signal from the bridge";case"alarm":return C!==void 0?`Heat alarm \xB7 ${this.fmtTemp(C)}\xA0${this.userUnit()} nearby`:"Alarm sounding";case"sounding":return"Sounding \xB7 set off on the interconnect";case"test":return"Test \xB7 alarms sounding"}return this.guidedRunning()?"Test \xB7 waiting for the alarm":["Standby",this.acPower()?"AC power":"battery backup"].join(" \xB7 ")}alerts(){let e=[];if(!this.ent("alarm"))return e;let C=this.mode(),V=this.tempF(),i=this.bridgeName();C==="alarm"?e.push({icon:we,tone:"error",text:V!==void 0?`Heat alarm: the air at the alarm is above ${this.tripText()}. Check for fire; if there is one, get out and call the fire department.`:"The alarm is sounding. Check for fire; if there is one, get out and call the fire department."}):C==="sounding"?e.push({icon:y9,tone:"error",text:`Every alarm on the interconnect is sounding, but ${this.where().toLowerCase()==="nearby"?"the air here":this.where()} reads ${this.fmtTemp(V??0)}\xA0${this.userUnit()}, so another alarm (or a test) probably set it off. Check the other alarms.`}):C==="test"?e.push({icon:$1,tone:"info",text:this.guidedRunning()?"Test received: the alarm reached Home Assistant. Let go of TEST; the horns stop a few seconds later.":"Test running: every alarm on the interconnect sounds for a few seconds."}):C==="offline"&&e.push({icon:d1,tone:"warn",text:`${i} isn't reporting, so this card can't see the alarm. The alarm itself still works on its own.`});let o=this.guided;if(o&&C!=="test"&&C!=="alarm")if(!o.done)e.push({icon:E7,tone:"info",text:"Press and hold TEST on the alarm for 5\xA0seconds. Every alarm on the interconnect sounds; the card waits up to 2\xA0minutes for it to arrive."});else if(o.done==="pass"){let n=o.on!==void 0&&o.off!==void 0?Math.round((o.off-o.on)/1e3):void 0;e.push({icon:$1,tone:"info",text:`Test passed at ${this.clock(o.off??Date.now())}: the alarm reached Home Assistant${n?`, sounded for ${n}\xA0s`:""} and reset.`})}else e.push({icon:d1,tone:"warn",text:`No alarm reached Home Assistant. If the horn sounded, check the relay module and ${i}; if it didn't, check the alarm's power and battery.`});this.acPower()||e.push({icon:c0,tone:"warn",text:"No AC power: the alarm is running on its 9\xA0V backup battery."}),C!=="alarm"&&V!==void 0&&V>k6&&V<$0&&e.push({icon:z1,tone:"warn",text:`${this.fmtTemp(V)}\xA0${this.userUnit()} here is above the ${this.userUnit()==="\xB0C"?"38\xA0\xB0C":"100\xA0\xB0F"} the alarm is rated for at the ceiling, so it may sound.`}),V!==void 0&&V<32&&C==="standby"&&e.push({icon:$1,tone:"info",text:"Below freezing the TEST button may not set the alarm off. Test with a hair dryer about 1\xA0ft from the sensor instead."});let L=this.batteryInfo();if(L.low&&e.push({icon:o2,tone:"warn",text:`${i} battery is low${L.pct!==void 0?` (${this.fmt(L.pct)}\xA0%)`:""}. Replace it so alarms keep reaching Home Assistant.`}),this.isTrue("problem")){let n=String(this.ent("problem")?.attributes.friendly_name??"The bridge");e.push({icon:d1,tone:"warn",text:`${n}: problem reported.`})}this.isTrue("tamper")&&e.push({icon:d1,tone:"warn",text:`${i}: cover removed or tampered with.`});let a=this.replaceBy();if(a){let n=(a.getTime()-Date.now())/864e5;n<0?e.push({icon:J2,tone:"error",text:`Past its 10-year life (${this.monthYear(a)}). Replace the alarm.`}):n<365&&e.push({icon:J2,tone:"warn",text:`Replace the alarm by ${this.monthYear(a)}, 10 years after its date code.`})}return e}stats(){let e=[],t=this.mode(),C=this.tempF(),V=this.ent("temperature");V&&e.push({key:"temp",icon:z1,label:this.tempNearby?this.where():"Temperature",value:C===void 0?"\u2014":this.fmtTemp(C),unit:C===void 0?void 0:this.userUnit(),sub:`Alarm at ${this.tripText()}`,tone:C===void 0?void 0:C>=$0?"error":C>k6?"warn":void 0,entity:V.entity_id});let i={offline:"No signal",standby:"Quiet",alarm:"Sounding",sounding:"Sounding",test:"Test"};if(e.push({key:"alarm",icon:t==="standby"?y9:F2,label:"Alarm",value:i[t],sub:`via ${this.bridgeName()}`,tone:t==="standby"?"good":t==="alarm"||t==="sounding"?"error":t==="offline"?"warn":void 0,entity:this.eid("alarm")}),this.ent("power")){let a=this.acPower();e.push({key:"ac",icon:a?B2:c0,label:"Power",value:a?"AC":"Battery",sub:a?"Green LED on":"9\xA0V backup",tone:a?void 0:"warn",entity:this.eid("power")})}let o=this.batteryInfo();o.entity&&e.push({key:"bat",icon:o.low?o2:d0,label:"Battery",value:o.pct!==void 0?this.fmt(o.pct):o.low?"Low":"OK",unit:o.pct!==void 0?"%":void 0,sub:this.bridgeName(),tone:o.low?"warn":void 0,entity:o.entity.entity_id});let L=this.replaceBy();if(L){let a=(L.getTime()-Date.now())/864e5;e.push({key:"life",icon:J2,label:"Replace by",value:this.monthYear(L),sub:"10 years from date code",tone:a<0?"error":a<365?"warn":void 0})}return e}view(){let e=this.mode(),t=this.guided,C=e==="alarm"||e==="test"&&this.guidedRunning();return{ac:this.acPower(),red:C?"rapid":"standby",heat:this.heat(),cueTest:!!t&&!t.done&&!t.on,period:this.period,phase:this.phase,dark:this.dark}}renderStage(){return MC(this.view(),this.uid)}renderOverlay(){let e=this.mode(),t=this.tempF(),C=!!this.ent("temperature"),V=e==="alarm"||e==="sounding"||e==="test",i=32,o=150,L=a=>`${(Math.max(0,Math.min(1,(a-i)/(o-i)))*100).toFixed(1)}%`;return x`${C?x`<div class="hero left">
          <div class="big ${t!==void 0&&t>=$0?"hot":""}">
            ${t===void 0?"\u2014":this.fmtTemp(t)}<span class="u">${this.userUnit()}</span>
          </div>
          <div class="cap">${this.where()}</div>
          <div class="kd-gauge" title=${`Alarm at ${this.tripText()}`}>
            <div class="fill ${t!==void 0&&t>=$0?"hot":t!==void 0&&t>k6?"warm":""}" style=${`width:${t===void 0?"0%":L(t)}`}></div>
            <div class="trip" style=${`left:${L($0)}`}></div>
          </div>
          <div class="cap2">Alarm at ${this.tripText()}</div>
        </div>`:b}
    ${V?x`<div class="kd-horn ${e==="test"?"test":""}">${B(F2)}<span>Horn sounding · 85\u00a0dB</span></div>`:b}`}renderControls(){let e=this.mode(),t=this.eid("test"),C=Date.now()<this.confirmUntil,V=this.guided,i=e==="alarm"||e==="sounding"||e==="test",o;if(t)o=x`<button
        class="chip ${C?"confirm":""}"
        title="Sounds every alarm on the interconnect"
        @click=${()=>this.pressTest()}
      >
        ${B(E7)} ${C?"Sound every alarm? Tap again":"Test"}
      </button>`;else{let n=!!V&&!V.done;o=x`<button
        class="chip ${n?"on":""}"
        title="Watch for the alarm while you press TEST on it"
        @click=${()=>this.guidedTest()}
      >
        ${B(E7)} ${n?"Cancel test":"Test"}
        ${n?x`<span class="state">${V?.on?"Received":"Waiting"}</span>`:b}
      </button>`}let L=this.eid("hush")&&i?x`<button class="chip" title="Hush the smart alarm (the HD135F has no hush)" @click=${()=>this.press("hush")}>
            ${B(e5)} Hush
          </button>`:b;return x`<div class="chips">${o}${L}</div>
      <div class="hint">${t?"Test sounds every alarm on the interconnect for a few seconds.":"Test weekly: press and hold TEST on the alarm for 5\xA0seconds. Every alarm on the interconnect sounds."}</div>`}pressTest(){let e=this.eid("test");e&&(Date.now()<this.confirmUntil?(this.confirmUntil=0,this.setPending("test",!0,G3),this.later(G3+200),this.call("button","press",{entity_id:e})):(this.confirmUntil=Date.now()+4e3,this.later(4100),this.bump()))}guidedTest(){this.guided&&!this.guided.done?this.guided=void 0:(this.guided={start:Date.now()},this.later(pC+200)),this.bump()}press(e){let t=this.eid(e);t&&this.call("button","press",{entity_id:t})}};U3.styles=[r1,n1,E`${g1(lC)}`,E`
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
    `];var n5=.4765625,O0=41/64,s5=class{constructor(r,e){this.w=r;this.h=e;this.d=new Uint8Array(r*e)}get(r,e){return r>=0&&e>=0&&r<this.w&&e<this.h?this.d[e*this.w+r]:0}set(r,e,t=1){r=Math.round(r),e=Math.round(e),r>=0&&e>=0&&r<this.w&&e<this.h&&(this.d[e*this.w+r]=t)}rect(r,e,t,C,V=1){for(let i=0;i<C;i++)for(let o=0;o<t;o++)this.set(r+o,e+i,V)}blit(r,e,t){for(let C=0;C<r.h;C++)for(let V=0;V<r.w;V++)r.d[C*r.w+V]&&this.set(e+V,t+C)}clear(){this.d.fill(0)}},p4=class extends s5{constructor(){super(128,64)}};function F6(H){let r=Math.max(...H.map(t=>t.length)),e=new s5(r,H.length);return H.forEach((t,C)=>{for(let V=0;V<t.length;V++)t[V]==="#"&&e.set(V,C)}),e}var gC={w:18,h:24,v:5,b:4,mid:9,gap:4,flag:4},yC={w:12,h:16,v:3,b:3,mid:6,gap:3,flag:2};function Ki(H,r){let{w:e,h:t,v:C,b:V,mid:i}=H,o=[0,0,e,V],L=[0,i,e,V],a=[0,t-V,e,V],n=[0,0,C,t],s=[e-C,0,C,t],M=[0,0,C,i+V],l=[e-C,0,C,i+V],d=[0,i,C,t-i],m=[e-C,i,C,t-i],A=e,v;switch(r){case"0":v=[o,a,n,s];break;case"1":A=H.flag+C,v=[[H.flag,0,C,t],[0,0,H.flag,V]];break;case"2":v=[o,l,L,d,a];break;case"3":v=[o,s,[C,i,e-C,V],a];break;case"4":v=[M,L,[e-C,V,C,t-V]];break;case"5":v=[o,M,L,m,a];break;case"6":v=[o,n,L,m,a];break;case"7":v=[o,s,[0,0,C,i]];break;case"8":v=[o,L,a,n,s];break;case"9":v=[o,M,s,L,a];break;case".":A=C,v=[[0,t-V,C,V]];break;case":":A=C-1,v=[[0,i-V-1,C-1,V],[0,t-V*2-1,C-1,V]];break;case"-":A=Math.round(e*.72),v=[[0,i,A,V]];break;case"+":{A=Math.round(e*.72);let h=Math.round((A-C)/2);v=[[0,i,A,V],[h,i-V,C,V*3]];break}case" ":v=[];break;case"\xB0":return F6([".#######.","#########","#########","###...###","###...###","#########","#########",".#######."]);default:return}let u=new s5(A,t);for(let[h,p,c,y]of v)u.rect(h,p,c,y);return u}var Yi={a:"3:.#####.|.....##*2|.######|##...##*2|.######",b:"0:##.....*3|######.|##...##*5|######.",c:"3:.#####|##....*5|.#####",d:"0:.....##*3|.######|##...##*5|.######",e:"3:.#####.|##...##*2|#######|##.....*2|.######",f:"0:..####|.##...*2|#####.|.##...*6",g:"3:.######|##...##*5|.######|.....##*2|.#####.",h:"0:##.....*3|######.|##...##*6",i:"1:##|..|##*7",j:"1:..##|....|..##*9|###.",k:"0:##.....*3|##...##|##..##.|##.##..|####...|##.##..|##..##.|##...##",l:"0:##*10",m:"3:#########.|##..##..##*6",n:"3:######.|##...##*6",o:"3:.#####.|##...##*5|.#####.",p:"3:######.|##...##*5|######.|##.....*3",q:"3:.######|##...##*5|.######|.....##*3",r:"3:######|##..##|##....*5",s:"3:.######|##.....*2|.#####.|.....##*2|######.",t:"0:.##...*3|#####.|.##...*5|..####",u:"3:##...##*6|.######",v:"3:##...##*4|.##.##.*2|..###..",w:"3:##......##*2|##..##..##*4|.########.",x:"3:##...##*2|.##.##.|..###..|.##.##.|##...##*2",y:"3:##...##*6|.######|.....##*2|.#####.",z:"3:#######|.....##|....##.|..###..|.##....|##.....|#######",A:"0:.#####.|##...##*3|#######|##...##*5",B:"0:######.|##...##*3|######.|##...##*4|######.",C:"0:.######|##.....*8|.######",D:"0:######.|##...##*8|######.",E:"0:#######|##.....*3|######.|##.....*4|#######",F:"0:#######|##.....*3|######.|##.....*5",G:"0:.######|##.....*3|##..###|##...##*4|.######",H:"0:##...##*4|#######|##...##*5",I:"0:######|..##..*8|######",J:"0:.....##*8|##...##|.#####.",K:"0:##...##|##..##.|##.##..|####...|###....|####...|##.##..|##..##.|##...##*2",L:"0:##.....*9|#######",M:"0:###....###|####..####|##.####.##|##..##..##|##......##*6",N:"0:##....##|###...##|####..##|##.##.##|##..####|##...###|##....##*4",O:"0:.#####.|##...##*8|.#####.",P:"0:######.|##...##*3|######.|##.....*5",Q:"0:.#####.|##...##*6|##.#.##|##..##.|.###.##",R:"0:######.|##...##*3|######.|##.##..|##..##.|##...##*3",S:"0:.######|##.....*3|.#####.|.....##*4|######.",T:"0:########|...##...*9",U:"0:##...##*9|.#####.",V:"0:##...##*6|.##.##.*2|..###..*2",W:"0:##......##*4|##..##..##*4|##.####.##|.###..###.",X:"0:##...##*2|.##.##.*2|..###..*2|.##.##.*2|##...##*2",Y:"0:##....##*2|.##..##.*2|..####..|...##...*5",Z:"0:#######|.....##|....##.*2|...##..|..##...|.##....*2|##.....|#######","(":"0:.##|##.*10|.##",")":"0:##.|.##*10|##.","%":"0:###....##|#.#...##.|###...##.|.....##..|....##...|...##....|..##.....|.##...###|.##...#.#|##....###",".":"8:##*2",":":"3:##*2|..*3|##*2","-":"6:#####","+":"4:..##..*2|######|..##..*2","/":"0:....##*2|...##.*2|..##..*2|.##...*2|##....*2"," ":"0:...."},Xi=13,P6=new Map;function AC(H){if(P6.has(H))return P6.get(H);let r=Yi[H],e;if(r){let[t,C]=r.split(":"),V=[];for(let o of C.split("|")){let[L,a]=o.split("*");for(let n=0;n<Number(a??1);n++)V.push(L)}let i=V[0].length;e=new s5(i,Xi),V.forEach((o,L)=>{for(let a=0;a<o.length;a++)o[a]==="#"&&e.set(a,Number(t)+L)})}return P6.set(H,e),e}var R6=new Map;function bC(H,r){if(H==="small")return AC(r)??AC(r.toLowerCase());let e=`${H}${r}`;return R6.has(e)||R6.set(e,Ki(H==="big"?gC:yC,r)),R6.get(e)}function ZC(H){return H==="big"?gC.gap:H==="med"?yC.gap:2}function B6(H,r){let e=0,t=0;for(let C of r){let V=bC(H,C);V&&(e+=V.w,t++)}return t?e+ZC(H)*(t-1):0}function SC(H,r,e,t,C){let V=ZC(r),i=t;for(let o of e){let L=bC(r,o);L&&(H.blit(L,i,C),i+=L.w+V)}return i-V}function a5(H,r,e,t,C,V){let i=B6(r,e),o=V==="left"?t:V==="center"?Math.round(t-i/2):t-i;SC(H,r,e,o,C)}function q3(H,r,e,t=H/2,C=r/2){let V=new s5(H,r);for(let i=0;i<r;i++)for(let o=0;o<H;o++){let L=(o+.5-t)*n5,a=(i+.5-C)*O0;e(L,a)&&V.set(o,i)}return V}function Ji(H,r,e,t,C,V){let i=C-e,o=V-t,L=Math.max(0,Math.min(1,((H-e)*i+(r-t)*o)/(i*i+o*o)));return Math.hypot(H-e-L*i,r-t-L*o)}function uC(H,r,e,t){return(C,V)=>{let i=Math.hypot(C,V);if(i<=H)return!0;if(i<r||i>e)return!1;for(let o=0;o<8;o++){let L=o*Math.PI/4,a=Math.cos(L),n=Math.sin(L);if(Ji(C,V,a*r,n*r,a*e,n*e)<=t/2)return!0}return!1}}function eo(H=1){let r=[[-.6,-1.9,5],[-5.7,1.1,3],[4.5,.2,3.9]];return(e,t,C=0)=>{if(e/=H,t/=H,t>4.1+C)return!1;for(let[V,i,o]of r)if(Math.hypot(e-V,t-i)<=o+C)return!0;return t>=.9-C&&e>=-5.7&&e<=4.5}}var Q3=50,j3=40,hC=new Map;function to(H){let r=hC.get(H);if(r)return r;let e=eo(),t;switch(H){case"clear":t=q3(Q3,j3,uC(4.1,6.1,8.9,1.15),25,18);break;case"partly":{let C=uC(3.4,5,7.3,1);t=q3(Q3,j3,(V,i)=>{let o=V-2.9,L=i-3.6;return e(o,L)?!0:e(o,L,.9)?!1:C(V+4.6,i+3.5)},25,17);break}case"cloudy":t=q3(Q3,j3,(C,V)=>e(C,V),25,20);break;case"rain":case"thunder":case"snow":{if(t=q3(Q3,j3,(C,V)=>e(C,V),25,13),H==="rain"||H==="thunder"){let C=H==="rain"?[-7,-2.5,2,6.5]:[-8,6.5];for(let V of C)for(let i=0;i<5;i++){let o=22+i*3+(V>0?1:0),L=25+V/n5-i*1.4;t.set(L,o),t.set(L-.6,o+1)}}if(H==="thunder"){let C=[[-.2,-.8],[2.6,-.8],[1,2.9],[3,2.9],[-2.4,9.6],[-.9,4.6],[-2.8,4.6]],V=(i,o)=>{let L=!1;for(let a=0,n=C.length-1;a<C.length;n=a++){let[s,M]=C[a],[l,d]=C[n];M>o!=d>o&&i<(l-s)*(o-M)/(d-M)+s&&(L=!L)}return L};t.blit(q3(Q3,j3,V,25,20),0,0)}if(H==="snow"){let C=[[13,25],[24,24],[35,25],[18,31],[30,32],[12,36],[23,37],[36,36]];for(let[V,i]of C)t.set(V,i),t.set(V-1,i),t.set(V+1,i),t.set(V,i-1),t.set(V,i+1)}break}}return hC.set(H,t),t}var vC=F6(["...#########...##...",".############.####..","#############.#####.","#############..####.",".###.....####.####..","..........###..##..."]);function Co(H){let r=new s5(H.w,H.h);for(let e=0;e<H.h;e++)for(let t=0;t<H.w;t++)H.get(t,e)&&r.set(t,H.h-1-e);return r}var fC=F6(["##############..","##..........##..","##..........####","##..........####","##..........##..","##############.."]);function m4(H,r){if(r==="kg")return(Math.round(H*10)/10).toFixed(1);let e=r==="st"?H*14:H,t=Math.round(e*5)/5;if(r==="lb")return t.toFixed(1);let C=Math.floor(t/14+1e-6),V=t-C*14;return`${C}:${V<9.95?" ":""}${V.toFixed(1)}`}var xC=H=>H==="st"?"st lb":H;function D6(H,r){switch(H.clear(),r.kind){case"weight":{r.name&&SC(H,"small",r.name,1,2),a5(H,"small",xC(r.unit),64,2,"center"),r.digits!==void 0&&a5(H,"big",r.digits,B6("big",r.digits)>110?127:111,23,"right"),r.battery==="low"?H.blit(fC,1,55):r.battery==="low-off"&&(H.blit(fC,1,55),H.rect(4,57,3,2));break}case"value":a5(H,"small",r.label,64,2,"center"),a5(H,"big",r.value??"--.-",64,23,"center");break;case"trend":a5(H,"small",xC(r.unit),64,2,"center"),r.delta&&a5(H,"med",r.delta,126,17,"right"),ro(H,r.points,r.unit);break;case"steps":{H.blit(vC,62,2),H.blit(Co(vC),46,10);let e=r.steps===void 0?"----":String(Math.max(0,Math.round(r.steps))),t=B6("big",e)<=124;a5(H,t?"big":"med",e,64,t?23:27,"center");let C=22,V=84,i=r.steps===void 0?0:Math.max(0,Math.min(1,r.steps/Math.max(1,r.goal))),o=Math.round(V*i);H.rect(C,54,V,1),H.rect(C,52,o,5);break}case"weather":r.slots.forEach((e,t)=>{let C=t===0?32:96;H.blit(to(e.icon),C-25,0),e.temp!==void 0&&a5(H,"med",`${Math.round(e.temp)}\xB0`,C,46,"center")});break}}function ro(H,r,e){let t=r.length;if(!t)return;let C=35,V=56,i=Math.min(...r),o=Math.max(...r),L=e==="kg"?1:2;if(o-i<L){let M=(o+i)/2;i=M-L/2,o=M+L/2}let a=t>1?119/(t-1):0,n=r.map((M,l)=>Math.round(t>1?1+l*a:61)),s=r.map(M=>Math.round(V-(M-i)/(o-i)*(V-C)));for(let M=0;M+1<t;M++){let l=(n[M]+3)*n5,d=(s[M]+2)*O0,m=(n[M+1]+3)*n5,A=(s[M+1]+2)*O0,v=Math.hypot(m-l,A-d),u=Math.max(1,Math.round(v/1.3));for(let h=1;h<u;h++){let p=Math.round((l+(m-l)*h/u)/n5-.5),c=Math.round((d+(A-d)*h/u)/O0-.5),y=(Z,S)=>p>=Z-1&&p<=Z+6&&c>=S-1&&c<=S+4;y(n[M],s[M])||y(n[M+1],s[M+1])||H.set(p,c)}}for(let M=0;M<t;M++)H.rect(n[M],s[M],6,4)}function _C(H,r,e){let t="";for(let C=0;C<64;C++){let V=0;for(;V<128;){let i=H[C*128+V];if(i>r&&i<=e){let o=V+1;for(;o<128;){let L=H[C*128+o];if(!(L>r&&L<=e))break;o++}t+=`M${V} ${C}h${o-V}v1h${V-o}z`,V=o}else V++}}return t}var wC={w:1247,h:1123},P0=[560,400],j5=325,Ho=15,M1=j5/2,kC={w:4.3},$C={y:152.5,h:20},T0={r:46.5/2},Q5={x:M1-66.5/2,y:16.3,w:66.5,h:44,r:2},OC={x:M1-61/2,y:Q5.y+(Q5.h-41)/2},E6={y:308.3,w:27.5,size:7},PC=360/j5,Vo=P0[0]-360-16,io=20,TC={black:{glass:[[0,"#55627a"],[.42,"#4b5668"],[.6,"#3f4858"],[.8,"#2f3542"],[1,"#1d212a"]],strip:["#000",.55],window:"#0b0c0e",logo:"#7f848d",rim:"#14171b",hairline:["rgba(235,240,246,0.85)","rgba(200,208,218,0.35)"],sheen:1},white:{glass:[[0,"#f0f1f3"],[.5,"#eaebed"],[1,"#dfe0e3"]],strip:["#fff",.5],window:"#060606",logo:"#9d9d9d",rim:"#b4b8bd",hairline:["rgba(255,255,255,0.95)","rgba(255,255,255,0.6)"],sheen:.55}},c4=(H=0)=>{let r=Ho-H,e=H,t=j5-H;return`M${e+r} ${e}H${t-r}A${r} ${r} 0 0 1 ${t} ${e+r}V${t-r}A${r} ${r} 0 0 1 ${t-r} ${t}H${e+r}A${r} ${r} 0 0 1 ${e} ${t-r}V${e+r}A${r} ${r} 0 0 1 ${e+r} ${e}Z`};function oo(){let H=[],e=T0.r+.2;for(let t=0;t<120;t++){let C=t/120*Math.PI*2,V=(t+1.6)/120*Math.PI*2,i=(C+V)/2,o=166+50*Math.cos(3*(i-15*Math.PI/180))+6*Math.cos(i-.9),L=Math.round(Math.max(0,Math.min(255,o))),a=`M${M1} ${M1}L${(M1+e*Math.cos(C)).toFixed(2)} ${(M1+e*Math.sin(C)).toFixed(2)}A${e} ${e} 0 0 1 ${(M1+e*Math.cos(V)).toFixed(2)} ${(M1+e*Math.sin(V)).toFixed(2)}Z`;H.push([a,`rgb(${L},${L},${Math.max(0,L-3)})`])}return H}var Lo=oo(),ao=Array.from({length:46},(H,r)=>{let e=1.2+r*.48,t=Math.sin(r*12.9898)*43758.5453,C=t-Math.floor(t);return{r:e,light:C>.5,o:.03+C*.05}});function no(H){let r=e=>`url(#${H(e)})`;return g`
    <!-- the disc stands a little proud of the glass -->
    <circle cx=${M1+.5} cy=${M1+1.3} r=${T0.r+.4} fill="#000" opacity="0.45" filter=${r("discShadow")} />
    <g clip-path=${r("discClip")}>
      ${Lo.map(([e,t])=>g`<path d=${e} fill=${t} />`)}
      ${ao.map(e=>g`<circle cx=${M1} cy=${M1} r=${e.r} fill="none" stroke=${e.light?"#fff":"#000"} stroke-opacity=${e.o.toFixed(3)} stroke-width="0.22" />`)}
      <circle cx=${M1} cy=${M1} r=${T0.r} fill=${r("discDome")} />
    </g>
    <!-- turned edge: dark where it faces away from the light, bright where it catches it -->
    <circle cx=${M1} cy=${M1} r=${T0.r-.3} fill="none" stroke=${r("discRim")} stroke-width="0.7" />
    <circle cx=${M1} cy=${M1} r=${T0.r-.05} fill="none" stroke="#2a2d31" stroke-opacity="0.55" stroke-width="0.18" />`}function so(H,r){let e=V=>`url(#${r(V)})`,t=H.lcdStyle==="render",C=t?"#ffffff":"#eef5ff";return g`
    <g class="lcd" transform=${`translate(${OC.x} ${OC.y}) scale(${n5} ${O0})`}>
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
    </g>`}function RC(H,r){let e=a=>`${r}-${a}`,t=a=>`url(#${e(a)})`,C=TC[H.finish]??TC.black,V=c4(),i=H.dark?.62:.34,o=g`
    ${H.trace?null:g`
        <!-- floor shadow: a wide soft one and a tight contact line under the bevel -->
        <path d=${c4(-1)} transform="translate(0 7)" fill="#000" opacity=${i} filter=${t("shadowWide")} />
        <path d=${V} transform="translate(0 1.6)" fill="#000" opacity=${i+.1} filter=${t("shadowTight")} />`}

    <!-- tempered glass -->
    <path d=${V} fill=${t("glass")} />
    <path d=${V} fill=${t("falloff")} />
    <g clip-path=${t("glassClip")}>
      <!-- matte strips printed under the glass -->
      <rect x=${M1-kC.w/2} y="0" width=${kC.w} height=${j5} fill=${C.strip[0]} opacity=${C.strip[1]} />
      <rect x="0" y=${$C.y} width=${j5} height=${$C.h} fill=${C.strip[0]} opacity=${C.strip[1]} />
    </g>

    <!-- display window -->
    <rect x=${Q5.x} y=${Q5.y} width=${Q5.w} height=${Q5.h} rx=${Q5.r} fill=${C.window} />
    ${so(H,e)}

    <!-- logotype, printed over the strip -->
    <text x=${M1} y=${E6.y} text-anchor="middle" textLength=${E6.w} lengthAdjust="spacingAndGlyphs"
      font-family="'Montserrat','Avenir Next','Avenir','Century Gothic','Helvetica Neue',Arial,sans-serif"
      font-size=${E6.size} font-weight="400" fill=${C.logo}>withings</text>

    ${no(e)}

    <!-- the glass surface: a restrained sheen over everything under it -->
    <path d=${V} fill=${t("sheen")} opacity=${C.sheen} />
    <!-- polished bevel: a dark outer rim and a light hairline just inside it -->
    <path d=${c4(.35)} fill="none" stroke=${C.rim} stroke-width="0.7" />
    <path d=${c4(1.05)} fill="none" stroke=${t("hairline")} stroke-width="0.55" />`,L=`translate(141 146) scale(${967.5/j5} ${957.5/j5})`;return x`<svg viewBox=${H.trace?`0 0 ${wC.w} ${wC.h}`:`0 0 ${P0[0]} ${P0[1]}`}
    preserveAspectRatio="xMidYMid meet" role="img" aria-label="Withings Body+ scale, seen from above">
    <defs>
      <linearGradient id=${e("glass")} x1="0" x2="0" y1="0" y2="1">
        ${C.glass.map(([a,n])=>g`<stop offset=${a} stop-color=${n} />`)}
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
      <clipPath id=${e("discClip")}><circle cx=${M1} cy=${M1} r=${T0.r} /></clipPath>
    </defs>
    <g transform=${H.trace?L:`translate(${Vo} ${io}) scale(${PC})`}>${o}</g>
  </svg>`}function BC(H,r){let e=t=>H.querySelector(t);e(".lcd-bl")?.setAttribute("opacity",r.backlight.toFixed(3)),e(".lcd-grid")?.setAttribute("opacity",r.grid.toFixed(2)),r.paths.forEach((t,C)=>e(`.lcd-l${C+1}`)?.setAttribute("d",t))}function FC(H){let r=H.querySelector(".stage > svg");if(!r)return 0;let e=r.getBoundingClientRect().width,t=typeof devicePixelRatio=="number"?devicePixelRatio:1;return e/P0[0]*PC*n5*t}var K5="demo_withings_account",DC="demo_withings_bodyplus",EC="demo_met_home",Mo="weather.forecast_home",E1="sensor.withings_",lo=`${E1}weight`,po="sensor.body_battery",IC=.45359237;function W2(H){let r=Math.sin(H*12.9898+78.233)*43758.5453;return r-Math.floor(r)}var G2=H=>(Math.round(H*100)/100).toFixed(2);function NC(H,r){let e=H*r/100,t=H-e,C=.049*t;return{fat:e,lean:t,bone:C,muscle:t-C,water:.728*t}}function mo(H){let r=[],e=new Date(H);e.setHours(0,0,0,0);for(let t=60;t>=0;t--){if(t>0&&W2(t*3.1)<.16)continue;let C=e.getTime()-t*864e5+(6.5+W2(t*7.7)*1.4)*36e5;if(C>H-15*6e4)continue;let V=72.43+t*.03+(W2(t*1.37)-.5)*.55+Math.sin(t/6)*.18;r.push({t:C,kg:Math.round(V*100)/100})}return r}function co(H,r,e,t){let C=[],V=Math.ceil(r/36e5)*36e5,i=0,o;for(let L=V;L+36e5<=e;L+=36e5){for(;i<H.length&&H[i].t<=L;)o=H[i++].kg;if(o===void 0)continue;let a=o,n=o,s=0,M=L,l=o;for(;i<H.length&&H[i].t<L+36e5;)s+=l*(H[i].t-M),M=H[i].t,l=H[i].kg,a=Math.min(a,l),n=Math.max(n,l),i++;s+=l*(L+36e5-M),o=l,C.push({start:L,end:L+36e5,mean:t(s/36e5),min:t(a),max:t(n)})}return C}function Ao(H){let r=[],e=Math.floor(H/36e5)*36e5;for(let t=0;t<48;t++){let C=new Date(e+t*36e5),V=C.getHours(),i=52+9*Math.sin((V-9)/24*2*Math.PI)+(W2(t)-.5)*2,o=V>=6&&V<12?V<9?"cloudy":"partlycloudy":V>=12&&V<19?"sunny":"clear-night";r.push({datetime:C.toISOString(),condition:o,temperature:Math.round(i),precipitation_probability:5,humidity:60})}return r}function zC(H={}){let r=H.unit??"kg",e=v=>r==="lb"?v/IC:v,t=Date.now(),C=mo(t),V=C[C.length-1].kg,i=19.2,o=NC(V,i),L=K(K5,"Withings","","Withings",{model:null,identifiers:[["withings","12345678"]]}),a=K(DC,"Withings","Body+","Body+",{via_device_id:K5,identifiers:[["withings","f998be4b9ccc9e136fd8cd8e8e344c31ec3b271d"]]}),n=K(EC,"Met.no","Forecast","Forecast Home",{entry_type:"service"}),s=(v,u,h,p,c={})=>({entity_id:`${E1}${v}`,state:G2(e(h)),attributes:{friendly_name:`Withings ${u}`,unit_of_measurement:r,device_class:"weight",state_class:"measurement",...c},reg:{device_id:K5,translation_key:p}}),M=[s("weight","Weight",V),s("fat_mass","Fat mass",o.fat,"fat_mass"),s("fat_free_mass","Fat free mass",o.lean,"fat_free_mass"),s("muscle_mass","Muscle mass",o.muscle,"muscle_mass"),s("bone_mass","Bone mass",o.bone,"bone_mass"),s("hydration","Hydration",o.water,"hydration"),s("weight_goal","Weight goal",70,"weight_goal"),{entity_id:`${E1}fat_ratio`,state:G2(i),attributes:{friendly_name:"Withings Fat ratio",unit_of_measurement:"%",state_class:"measurement"},reg:{device_id:K5,translation_key:"fat_ratio"}},{entity_id:`${E1}height`,state:"1.78",attributes:{friendly_name:"Withings Height",unit_of_measurement:"m",device_class:"distance",state_class:"measurement"},reg:{device_id:K5,translation_key:"height"}},{entity_id:`${E1}steps_today`,state:"6412",attributes:{friendly_name:"Withings Steps today",unit_of_measurement:"steps",state_class:"total"},reg:{device_id:K5,translation_key:"activity_steps_today"}},{entity_id:`${E1}step_goal`,state:"10000",attributes:{friendly_name:"Withings Step goal",unit_of_measurement:"steps",state_class:"measurement"},reg:{device_id:K5,translation_key:"step_goal"}},{entity_id:po,state:"high",attributes:{friendly_name:"Body+ Battery",device_class:"enum",options:["low","medium","high"]},reg:{device_id:DC,translation_key:"battery"}},{entity_id:Mo,state:"partlycloudy",attributes:{friendly_name:"Forecast Home",temperature:51,temperature_unit:"\xB0F",humidity:62,supported_features:3},reg:{device_id:EC,platform:"met"}}],l=0,d=H.firstWeighIn??6,m=6412,A=0;return{platform:"withings",device:a,extraDevices:[L,n],entities:M,tick(v,u){l+=u,m+=u*(.6+W2(Math.floor(l))*1.6),v.set(`${E1}steps_today`,String(Math.round(m))),d>0&&l>=d&&(d=l+70+W2(++A)*30,V=Math.round((V-.04+(W2(A*5.3)-.5)*.5)*100)/100,i=Math.round((i-.03+(W2(A*9.1)-.5)*.4)*100)/100,uo((h,p)=>v.set(h,p),V,i,e),C.push({t:Date.now(),kg:V}))},ws(v,u){if(u.type==="recorder/statistics_during_period"){let h=new Date(u.start_time).getTime(),p={};for(let c of u.statistic_ids)if(c===lo){let y=u.units?.mass==="lb"?Z=>Z/IC:Z=>Z;p[c]=co(C,h,Date.now(),y)}else if(c===`${E1}steps_today`){let y=[],Z=new Date(h);Z.setHours(0,0,0,0);for(let S=Z.getTime();S<Date.now();S+=864e5){let w=S+864e5>Date.now();y.push({start:S,end:S+864e5,change:w?m:Math.round(6200+W2(S/864e5)*5200)})}p[c]=y}return Object.keys(p).length?p:void 0}if(u.type==="call_service"&&u.domain==="weather"&&u.service==="get_forecasts"){if(u.service_data?.type!=="hourly")throw new Error("not supported");let h=[].concat(u.target?.entity_id??[])[0];return{context:{id:"demo"},response:{[h]:{forecast:Ao(Date.now())}}}}}}}function uo(H,r,e,t){let C=NC(r,e);H(`${E1}weight`,G2(t(r))),H(`${E1}fat_ratio`,G2(e)),H(`${E1}fat_mass`,G2(t(C.fat))),H(`${E1}fat_free_mass`,G2(t(C.lean))),H(`${E1}muscle_mass`,G2(t(C.muscle))),H(`${E1}bone_mass`,G2(t(C.bone))),H(`${E1}hydration`,G2(t(C.water)))}var ho=["fat","water","bone","muscle","weather","trend","steps"],O1={on:.35,settle:1.55,blink:1.8,blinkLen:.22,weight:4.6,screen:2.6,off:.9},vo=.035,fo=.06,I6=[.52,.48],xo="\xA0",Y5={kg:1,g:.001,lb:.45359237,oz:.028349523,st:6.35029318},GC={m:1,cm:.01,mm:.001,in:.0254,ft:.3048},N6={sunny:"clear","clear-night":"clear",partlycloudy:"partly",cloudy:"cloudy",fog:"cloudy",windy:"cloudy","windy-variant":"cloudy",exceptional:"cloudy",rainy:"rain",pouring:"rain",hail:"rain",lightning:"thunder","lightning-rainy":"thunder",snowy:"snow","snowy-rainy":"snow"},go={clear:1,partly:1.1,cloudy:1.2,rain:1.6,snow:1.7,thunder:2},R0=["withings"],x2=(H,r)=>({domains:["sensor"],platforms:R0,keys:H,patterns:[r]});function yo(H){let r=Math.sin(H*12.9898+78.233)*43758.5453;return r-Math.floor(r)}var bo=H=>1-Math.pow(1-Math.max(0,Math.min(1,H)),3),Zo=H=>{let r=Math.max(0,Math.min(1,H));return r*r*(3-2*r)},u4=class u4 extends C1{constructor(){super(...arguments);this.primaryRole="weight";this.viewBox=P0;this.defaultName="Withings Body+";this.roleSpecs={fat_ratio:{...x2(["fat_ratio"],/fat_ratio$/),units:["%"]},fat_mass:x2(["fat_mass"],/(^|_)fat_mass$/),fat_free_mass:x2(["fat_free_mass"],/fat_free_mass$/),muscle_mass:x2(["muscle_mass"],/(^|_)muscle_mass$/),bone_mass:x2(["bone_mass"],/bone_mass$/),hydration:x2(["hydration"],/hydration$/),height:x2(["height"],/(^|_)height$/),steps:x2(["activity_steps_today"],/steps_today$/),step_goal:x2(["step_goal"],/step_goal$/),weight_goal:x2(["weight_goal"],/weight_goal$/),battery:{domains:["sensor"],platforms:R0,keys:["battery"],patterns:[/battery$/]},weight:{domains:["sensor"],platforms:R0,deviceClasses:["weight"],patterns:[/(^|_)weight$/],names:[/\bweight$/i],units:Object.keys(Y5),filter:e=>!e.reg?.translation_key}};this.statsAt=0;this.statsSig="";this.session=[];this.target=new p4;this.level=new Float32Array(8192);this.backlight=0;this.paths=["","","",""];this.grid=0;this.settling=!1;this.screenKey=""}static getConfigElement(){return document.createElement("withings-body-plus-card-editor")}static getStubConfig(e){return b1(e,R0,t=>t.model==="body+"||/\bbody\+/.test(t.name))}getCardSize(){return 8}demoFixture(){return zC()}hasPower(){return!1}isOn(){return!!this.seq}defaultDevice(e){let t=q1(e,R0,V=>V.model==="body+")[0];return t||Object.values(e.entities??{}).find(V=>V.platform==="withings"&&V.entity_id.startsWith("sensor.")&&/_weight$/.test(V.entity_id)&&!V.translation_key)?.device_id}extraCandidates(e){let t=this.deviceId?e.devices?.[this.deviceId]:void 0;if(!t)return[];if(t.via_device_id&&e.devices?.[t.via_device_id])return e2(e,t.via_device_id);let C=this.scaleFor(e,t.id);return C?e2(e,C):[]}scaleFor(e,t){let C=q1(e,R0,()=>!0),V=C.filter(o=>e.devices?.[o]?.via_device_id===t),i=o=>/^body/i.test(e.devices?.[o]?.model??"");return V.find(i)??C.find(o=>(e.devices?.[o]?.model??"").toLowerCase()==="body+")}accountDevice(){let e=this.eid("weight");return e?this.h?.entities?.[e]?.device_id:void 0}weatherId(){return this._config?.weather||this._config?.entities?.weather||void 0}unitOf(e){return this.ent(e)?.attributes.unit_of_measurement}massUnit(){let e=this.unitOf("weight");return e&&Y5[e]?e:"kg"}lcdUnit(){let e=this.massUnit();return e==="lb"||e==="st"?e:"kg"}toLcd(e,t=this.lcdUnit()){return e*Y5[this.massUnit()]/Y5[t]}weight(){return this.num("weight")}mass(e){let t=this.num(e),C=Y5[this.unitOf(e)??"kg"],V=Y5[this.massUnit()];return t===void 0||!C||!V?void 0:t*C/V}fatPct(){let e=this.num("fat_ratio");if(e!==void 0)return e;let t=this.mass("fat_mass"),C=this.weight();return t!==void 0&&C?t/C*100:void 0}waterPct(){let e=this.mass("hydration"),t=this.weight();return e!==void 0&&t?e/t*100:void 0}bmi(){let e=this.weight(),t=this.num("height"),C=GC[this.unitOf("height")??"m"];if(e===void 0||t===void 0||!C)return;let V=t*C;return V>.5?e*Y5[this.massUnit()]/(V*V):void 0}stepGoal(){return this.num("step_goal")??1e4}batteryLow(){return this.st("battery")==="low"}shortname(){let e=this._config?.shortname?.trim();if(e)return e.slice(0,3);let t=this.accountDevice(),C=t?this.h?.devices?.[t]:void 0,V=(C?.name_by_user||C?.name||"").trim(),i=V&&!/^withings\b/i.test(V)?V:this.h?.user?.name;if(!i)return;let o=i.normalize("NFD").replace(new RegExp("\\p{M}","gu"),"").replace(/[^A-Za-z ]+/g," ").trim().split(/\s+/).filter(Boolean);if(!o.length)return;let L=o.length>1?o[0][0]+o[o.length-1].slice(0,2):o[0].slice(0,3);return L.charAt(0).toUpperCase()+L.slice(1).toLowerCase()}static levelsFrom(e){let t=[],C,V;for(let i of e){let o=typeof i.mean=="number"?i.mean:void 0;if(o===void 0)continue;let L=typeof i.min=="number"?i.min:o;if((typeof i.max=="number"?i.max:o)-L>.001){V??=i.start;continue}(C===void 0||Math.abs(o-C)>.001)&&(t.push({t:V??i.start,v:o,precise:!1}),C=o),V=void 0}return t}history(){let e=[...this.levels??[]],t=.004;for(let i of this.session){let o=e[e.length-1];(!o||i.t>o.t&&(Math.abs(i.v-o.v)>t||i.t-o.t>36e5))&&e.push(i)}let C=this.weight(),V=this.ent("weight");if(C!==void 0&&V){let i=Date.parse(V.last_changed),o=e[e.length-1];!o||Math.abs(o.v-C)>t?e.push({t:Number.isFinite(i)?i:Date.now(),v:C,precise:!0}):!o.precise&&Number.isFinite(i)&&i>=o.t&&i<o.t+36e5&&(e[e.length-1]={...o,t:i,precise:!0})}return e}latest(){let e=this.history();return{at:e[e.length-1],prev:e[e.length-2]}}whenText(e){let t=this.h?.locale?.language||void 0,C=new Date(e.t),V=new Date(e.t);V.setHours(0,0,0,0);let i=Math.round((G1(0).getTime()-V.getTime())/864e5),o;try{o=e.precise?C.toLocaleTimeString(t,{hour:"numeric",minute:"2-digit"}):`~${C.toLocaleTimeString(t,{hour:"numeric"})}`}catch{o=`${C.getHours()}:${String(C.getMinutes()).padStart(2,"0")}`}if(o=o.replace(/\s/g,xo),i<=0)return`Today, ${o}`;if(i===1)return`Yesterday, ${o}`;try{return i<7?`${C.toLocaleDateString(t,{weekday:"long"})}, ${o}`:C.toLocaleDateString(t,{day:"numeric",month:"short",year:i>300?"numeric":void 0})}catch{return C.toDateString()}}signed(e,t=1){let C=this.fmt(Math.abs(e),t);return e>0?`+${C}`:e<0?`\u2212${C}`:C}willUpdate(e){super.willUpdate(e),this.detectWeighIn(),this.maybeFetchStats()}async maybeFetchStats(){let e=this.h,t=this.eid("weight");if(!e||!t||!e.states[t])return;let C=this.massUnit(),V=this.eid("steps"),i=`${t}|${C}|${V}`;if(!(i===this.statsSig&&Date.now()-this.statsAt<30*6e4)){this.statsSig=i,this.statsAt=Date.now();try{let o=new Date(Date.now()-5184e6),L=await t2(e,[t],o,"hour",["mean","min","max"],30*6e4,{mass:C});if(i!==this.statsSig)return;if(this.levels=u4.levelsFrom(L[t]??[]),V){let a=await t2(e,[V],G1(2),"day",["change"],18e5);if(i!==this.statsSig)return;let n=G1(1).toDateString(),s=(a[V]??[]).find(M=>C5(M.start,e.config.time_zone).toDateString()===n);this.stepsYesterday=typeof s?.change=="number"?s.change:void 0}this.bump()}catch(o){console.debug("[animated-appliances] withings statistics unavailable",o)}}}async fetchForecast(){let e=this.h,t=this.weatherId();if(!(!e||!t||!e.states[t])&&!(this.forecast?.id===t&&Date.now()-this.forecast.at<30*6e4)){for(let C of["hourly","twice_daily","daily"])try{let i=(await e.callWS({type:"call_service",domain:"weather",service:"get_forecasts",service_data:{type:C},target:{entity_id:t},return_response:!0}))?.response?.[t]?.forecast;if(Array.isArray(i)&&i.length){this.forecast={id:t,at:Date.now(),kind:C,list:i};return}}catch{}this.forecast={id:t,at:Date.now(),kind:"none",list:[]}}}weatherSlots(){let e=this.weatherId(),t=e?this.h?.states[e]:void 0;if(!t||!V1(t))return;let V=G1(new Date().getHours()>=19?-1:0),i=V.getTime()+864e5,o=this.forecast?.id===e?this.forecast:void 0,L=s=>{let M=new Map;for(let l of s){let d=N6[l]??"cloudy";M.set(d,(M.get(d)??0)+go[d])}return[...M.entries()].sort((l,d)=>d[1]-l[1])[0]?.[0]??"cloudy"},a=s=>Number.isFinite(Number(s))&&s!==null&&s!==""?Number(s):void 0,n=()=>({icon:N6[t.state]??"cloudy",temp:a(t.attributes.temperature)});if(o?.kind==="hourly"){let s=(d,m)=>{let A=o.list.filter(u=>{let h=new Date(u.datetime);return h.getTime()>=V.getTime()&&h.getTime()<i&&h.getHours()>=d&&h.getHours()<m});if(!A.length)return;let v=A.map(u=>a(u.temperature)).filter(u=>u!==void 0);return{icon:L(A.map(u=>u.condition)),temp:v.length?v.reduce((u,h)=>u+h,0)/v.length:void 0}},M=s(6,12)??n(),l=s(12,21)??M;return[M,l]}if(o&&o.list.length){let s=o.list.find(m=>{let A=new Date(m.datetime).getTime();return A>=V.getTime()&&A<i&&m.is_daytime!==!1})??o.list[0],M=a(s.temperature),l=a(s.templow),d=N6[s.condition]??"cloudy";return M!==void 0&&l!==void 0?[{icon:d,temp:l+(M-l)*.45},{icon:d,temp:l+(M-l)*.9}]:[{icon:d,temp:M},{icon:d,temp:M}]}}detectWeighIn(){let e=this.h;if(!e)return;let t=["weight","fat_ratio","fat_mass","muscle_mass","bone_mass","hydration"],C=new Map;for(let L of t){let a=this.eid(L);a&&C.set(a,e.states[a])}let V=this.prevSnap;if(this.prevSnap=C,!V)return;let i=!1;for(let[L,a]of C){let n=V.get(L);if(!a||!n||a===n||!V1(a)||!V1(n)||a.state===n.state||a.attributes.unit_of_measurement!==n.attributes.unit_of_measurement)continue;let s=Date.parse(a.last_changed);Number.isFinite(s)&&Math.abs(Date.now()-s)>30*6e4||(i=!0)}if(!i)return;let o=this.weight();o!==void 0&&(this.session=[...this.session.slice(-7),{t:Date.now(),v:o,precise:!0}]),clearTimeout(this.startTimer),this.startTimer=setTimeout(()=>this.play(!1),900)}screenList(){let e=this._config?.screens;return Array.isArray(e)?e.filter(t=>typeof t=="string"):ho}buildScreens(e){let t=[],C=e==="st"?"lb":e,V=o=>(Math.round(o*10)/10).toFixed(1),i=o=>{let L=this.mass(o);return L===void 0?void 0:this.toLcd(L,C)};for(let o of this.screenList())switch(o){case"fat":{let L=this.fatPct();L!==void 0&&t.push({kind:"value",label:"fat (%)",value:V(L)});break}case"water":{let L=this.waterPct();L!==void 0&&t.push({kind:"value",label:"water (%)",value:V(L)});break}case"bone":{let L=i("bone_mass");L!==void 0&&t.push({kind:"value",label:`bone (${C})`,value:V(L)});break}case"muscle":{let L=i("muscle_mass");L!==void 0&&t.push({kind:"value",label:`muscle (${C})`,value:V(L)});break}case"bmi":{let L=this.bmi();L!==void 0&&t.push({kind:"value",label:"BMI",value:V(L)});break}case"weather":{let L=this.weatherId();L&&V1(this.h?.states[L])&&t.push("weather");break}case"trend":{let L=this.history().slice(-8);if(L.length>=2){let a=e==="kg"?.1:.2,n=l=>e==="st"?this.toLcd(l,"lb"):this.toLcd(l,e),s=Math.round((n(L[L.length-1].v)-n(L[L.length-2].v))/a)*a,M=Math.abs(s)<1e-6?"0.0":`${s>0?"+":"-"}${Math.abs(s).toFixed(1)}`;t.push({kind:"trend",unit:e,points:L.map(l=>n(l.v)),delta:M})}break}case"steps":{let L=this.stepsYesterday??this.num("steps");L!==void 0&&t.push({kind:"steps",steps:L,goal:this.stepGoal()});break}}return t}play(e){if(clearTimeout(this.startTimer),!this.animationsEnabled||!this.h)return;let t=this.lcdUnit(),C=this.buildScreens(t);C.includes("weather")&&this.fetchForecast(),this.grid=this.gridFor(),this.level.fill(0),this.screenKey="";let V=this.weight();this.seq={t0:performance.now(),seed:Math.floor(Math.random()*1e6),unit:t,weight:V===void 0?void 0:this.toLcd(V,t),name:this.shortname(),lowBattery:this.batteryLow(),replay:e,screens:C,total:O1.weight+C.length*O1.screen+O1.off},this.bump()}handleStageTap(){let e=this._config?.stage_tap;return e==="more-info"||e==="none"||!this.animationsEnabled?!1:(this.play(!0),!0)}settleDigits(e,t){let C=e.weight;if(C===void 0)return;if(t>=O1.settle)return m4(C,e.unit);let V=Math.floor(t/.125),i=V*.125,o=e.unit==="kg"?.8:e.unit==="lb"?1.8:.13,L=-o*Math.exp(-i/.2),a=(yo(e.seed+V)*2-1)*o*.6*Math.exp(-i/.42);return m4(Math.max(0,C+L+a),e.unit)}screenAt(e,t){if(t<O1.weight){let o=t>=O1.blink&&t<O1.blink+O1.blinkLen,L;return e.lowBattery&&(L=t%(I6[0]+I6[1])<I6[0]?"low-off":"low"),{kind:"weight",unit:e.unit,digits:o?"":this.settleDigits(e,t)??"--.-",name:t>=O1.blink+O1.blinkLen?e.name:void 0,battery:L}}if(!e.screens.length)return this.screenAt(e,O1.weight-.01);let C=Math.min(e.screens.length-1,Math.floor((t-O1.weight)/O1.screen)),V=e.screens[C];if(V!=="weather")return V;let i=this.weatherSlots();return i?{kind:"weather",slots:i}:{kind:"weather",slots:[{icon:"cloudy"},{icon:"cloudy"}]}}backlightAt(e,t){if(t<O1.on)return bo(t/O1.on);let C=e.total-O1.off;return t>C?1-Zo((t-C)/O1.off):1}stillScreen(){let e=this.weight();if(e===void 0)return;let t=this.lcdUnit();return{kind:"weight",unit:t,digits:m4(this.toLcd(e,t),t),name:this.shortname(),battery:this.batteryLow()?"low":void 0}}gridFor(){let e=FC(this.renderRoot);return Math.max(0,Math.min(1,(e-2.2)/2))}renderPaths(){let e=[[.06,.32],[.32,.58],[.58,.86],[.86,1]];this.paths=e.map(([t,C])=>_C(this.level,t,C))}paint(){BC(this.renderRoot,{backlight:this.backlight,paths:this.paths,grid:this.grid})}stepPixels(e){let t=1-Math.exp(-e/vo),C=1-Math.exp(-e/fo),V=this.target.d,i=this.level,o=!1;for(let L=0;L<i.length;L++){let a=V[L],n=i[L];if(n===a)continue;let s=n+(a-n)*(a>n?t:C);Math.abs(a-s)<.03&&(s=a),i[L]=s,o=!0}return o}wantsAnimation(){return!!this.seq||this.settling}onFrame(e,t){let C=this.seq,V=this.backlight;if(C){let o=(t-C.t0)/1e3;if(o>=C.total){this.seq=void 0,this.backlight=0,this.settling=!1,this.paint(),this.bump();return}let L=this.screenAt(C,o),a=L?JSON.stringify(L):"";a!==this.screenKey&&(this.screenKey=a,L?D6(this.target,L):this.target.clear()),this.backlight=this.backlightAt(C,o)}let i=this.stepPixels(e);this.settling=i,i&&this.renderPaths(),(i||this.backlight!==V)&&this.paint()}updated(e){if(super.updated(e),!this.animationsEnabled){this.seq=void 0;let t=this.stillScreen();t?D6(this.target,t):this.target.clear(),this.level.set(this.target.d),this.backlight=t?1:0,this.renderPaths()}this.grid=this.gridFor(),this.paint()}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.startTimer)}statusText(){let e=this.ent("weight");if(!e)return"Not found";if(e.state==="unavailable")return"Withings unavailable";if(e.state==="unknown")return"No recent weigh-in";if(this.seq)return this.seq.replay?"Replaying the last weigh-in":"New weigh-in";let{at:t}=this.latest(),C=!!this.levels?.length||this.session.length>0,V=t?this.whenText(t).replace(/^(Today|Yesterday)/,o=>o.toLowerCase()):"",i=[t?`${C?"Weighed":"Updated"} ${V}`:"Waiting for a weigh-in"];return this.batteryLow()&&i.push("battery low"),i.join(" \xB7 ")}alerts(){let e=[];return this.batteryLow()&&e.push({icon:o2,text:"The scale\u2019s batteries are low. Replace the four AAA cells soon."}),this.st("weight")==="unknown"&&e.push({tone:"info",text:"No weigh-in in the last 14 days, so Withings reports no weight."}),e}stats(){let e=this.massUnit(),t=[],C=this.weight(),V=this.fatPct();if(V!==void 0){let M=this.mass("fat_mass");t.push({key:"fat",icon:ye,label:"Body fat",value:this.fmt(V,1),unit:"%",sub:M!==void 0?`${this.fmt(M,1)} ${e} fat mass`:void 0,entity:this.eid("fat_ratio")??this.eid("fat_mass")})}let i=this.mass("muscle_mass");i!==void 0&&t.push({key:"muscle",icon:he,label:"Muscle",value:this.fmt(i,1),unit:e,sub:C?`${this.fmt(i/C*100,0)} % of weight`:void 0,entity:this.eid("muscle_mass")});let o=this.waterPct();o!==void 0&&t.push({key:"water",icon:k5,label:"Water",value:this.fmt(o,1),unit:"%",sub:`${this.fmt(this.mass("hydration"),1)} ${e}`,entity:this.eid("hydration")});let L=this.mass("bone_mass");L!==void 0&&t.push({key:"bone",icon:ve,label:"Bone",value:this.fmt(L,1),unit:e,entity:this.eid("bone_mass")});let a=this.bmi();if(a!==void 0){let M=(this.num("height")??0)*(GC[this.unitOf("height")??"m"]??1);t.push({key:"bmi",icon:xe,label:"BMI",value:this.fmt(a,1),sub:`Height ${this.fmt(M,2)} m`,entity:this.eid("height")})}let n=this.mass("weight_goal");if(n!==void 0&&t.length<6){let M=C!==void 0?C-n:void 0;t.push({key:"goal",icon:_e,label:"Goal",value:this.fmt(n,1),unit:e,sub:M===void 0?void 0:Math.abs(M)<.05?"Reached":`${this.fmt(Math.abs(M),1)} ${e} to ${M>0?"lose":"gain"}`,entity:this.eid("weight_goal")})}let s=this.num("steps");return s!==void 0&&t.length<6&&t.push({key:"steps",icon:Ze,label:"Steps today",value:this.fmt(s,0),sub:`Goal ${this.fmt(this.stepGoal(),0)}`,entity:this.eid("steps")}),t}renderStage(){let e=this._config?.finish==="white"?"white":"black";return RC({finish:e,dark:this.dark},this.uid)}renderOverlay(){if(!this.ent("weight"))return b;let t=this.weight(),{at:C,prev:V}=this.latest(),i=t!==void 0&&V?t-V.v:void 0;return x`<div class="hero left" style="max-width:31%">
      <div class="big">${t!==void 0?x`${this.fmt(t,1)}<span class="u">${this.massUnit()}</span>`:"\u2014"}</div>
      ${C&&t!==void 0?x`<div class="cap">${this.whenText(C)}</div>`:b}
      ${i!==void 0?x`<div class="cap2">${Math.abs(i)<.05?"Same as last time":`${this.signed(i)} ${this.massUnit()} since last`}</div>`:b}
    </div>`}};u4.styles=[r1,n1,E`
      :host {
        --aa-accent: #3f63d6;
      }
    `];var A4=u4;var X5=40,B0=class{constructor(r){this.spec=r;this.level=0;this.t=0;this.drying=0;let e=r.seed??1;this.harmonics=[[2,.13,e*1.7],[3,.09,e*2.9],[5,.05,e*4.1],[7,.028,e*.6],[11,.012,e*3.3]]}step(r,e){this.t+=r,this.drying=Math.max(0,Math.min(1,this.drying+(e?-r:r)/.8));let t=this.level;if(e){let C=this.spec.spread??16,V=(1-this.level)*(1/C)*2.4;this.level=Math.min(1,this.level+Math.max(V,.004)*r)}else this.level=Math.max(0,this.level-r/(this.spec.dry??9));return this.level!==t||e&&this.level>0}settle(r){this.level=r?1:0,this.drying=r?0:1}get wet(){return this.level>.002}radius(r){let e=this.level<1?.03:.008,t=1;for(let[i,o,L]of this.harmonics)t+=o*Math.sin(i*r+L);let C=r/(Math.PI*2),V=this.spec.seed??1;return t+=e*((1-C)*R2(r*1.7+this.t*.35,V)+C*R2((r-Math.PI*2)*1.7+this.t*.35,V)),.55+(t-.55)*(.6+.4*this.level)}centre(){let{cx:r,cy:e,from:t}=this.spec;if(!t)return[r,e];let C=this.level*this.level*(3-2*this.level),V=Math.pow(C,1+((this.spec.recede??1)-1)*this.drying);return[t[0]+(r-t[0])*V,t[1]+(e-t[1])*V]}points(r=1){let{rx:e,squash:t,project:C}=this.spec,[V,i]=this.centre(),o=e*Math.sqrt(this.level)*r,L=[];for(let a=0;a<X5;a++){let n=a/X5*Math.PI*2,s=this.radius(n)*o;L.push(C?C(V+Math.cos(n)*s,i+Math.sin(n)*s):[V+Math.cos(n)*s,i+Math.sin(n)*s*t])}return L}outline(r=1){if(!this.wet)return"M0 0Z";let e=this.points(r),t=V=>V.toFixed(2),C=`M${t(e[0][0])} ${t(e[0][1])}`;for(let V=0;V<X5;V++){let i=e[(V-1+X5)%X5],o=e[V],L=e[(V+1)%X5],a=e[(V+2)%X5],n=o[0]+(L[0]-i[0])/6,s=o[1]+(L[1]-i[1])/6,M=L[0]-(a[0]-o[0])/6,l=L[1]-(a[1]-o[1])/6;C+=` C${t(n)} ${t(s)} ${t(M)} ${t(l)} ${t(L[0])} ${t(L[1])}`}return`${C}Z`}path2d(){return this.wet&&typeof Path2D<"u"?new Path2D(this.outline(.98)):void 0}sample(r=.5){let{rx:e,squash:t,project:C}=this.spec,[V,i]=this.centre(),o=Math.random()*Math.PI*2,L=Math.sqrt(Math.random())*e*Math.sqrt(this.level)*r;return C?C(V+Math.cos(o)*L,i+Math.sin(o)*L):[V+Math.cos(o)*L,i+Math.sin(o)*L*t]}};function h4(H,r){let e=t=>`${H}-pd-${t}`;return g`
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
  `}function v4(H,r,e,t){let C=V=>`${H}-pd-${V}`;return g`<g class=${r}>
    <clipPath id=${C(`clip-${r}`)}><path class="pd-clip" d="M0 0Z" /></clipPath>
    <path class="pd-wet" d="M0 0Z" fill=${`url(#${C("wet")})`} />
    <path class="pd-water" d="M0 0Z" fill=${`url(#${C("water")})`} />
    <g clip-path=${`url(#${C(`clip-${r}`)})`}>
      ${t}
      <ellipse class="pd-glint" cx=${e.x} cy=${e.y} rx=${e.rx} ry=${e.ry} fill=${`url(#${C("glint")})`} />
    </g>
    <path class="pd-edge" d="M0 0Z" fill="none" stroke="#fff" stroke-opacity="0.55" stroke-width="0.7" />
    <path class="pd-rim" d="M0 0Z" fill="none" stroke="#000" stroke-opacity="0.18" stroke-width="0.9" />
  </g>`}function F0(H,r,e,t=.5){let C=H.querySelector(`.${r}`);if(!C)return;let V=e.outline();for(let L of[".pd-water",".pd-clip",".pd-edge",".pd-rim"])C.querySelector(L)?.setAttribute("d",V);C.querySelector(".pd-wet")?.setAttribute("d",e.outline(1.07)),C.querySelector(".pd-glint")?.setAttribute("opacity",(.7+.3*t).toFixed(3)),C.style.opacity=e.wet?String(Math.min(1,e.level*4)):"0";let i=C.querySelector(".pd-edge"),o=C.querySelector(".pd-rim");i&&(i.style.clipPath=`inset(0 0 ${52 .toFixed(0)}% 0)`),o&&(o.style.clipPath="inset(48% 0 0 0)")}var F={r:25,height:15.02,rimTop:5.36,capBottom:2.2,lipInner:23.5,footR:19.2,footWallR:19.95,footWallTop:1.3,footFilletR:22.4,probeX:18.3,probeR:2.1,probeBottom:.3,probeTop:1.7},So=[[0,0],[4,.04],[8,.21],[11,.44],[14,.84],[16.6,1.34],[18.5,1.88],[19.61,2.3],[20.57,2.76],[21.36,3.22],[22.01,3.68],[22.56,4.14],[23.02,4.6],[23.41,5.06],[23.74,5.52],[24.01,5.98],[24.24,6.44],[24.44,6.9],[24.6,7.36],[24.72,7.82],[24.82,8.28],[24.89,8.74],[24.95,9.2],[25,9.66]];function _o(H,r,e,t,C){let V=(v,u,h)=>v+Math.sqrt(Math.max(1e-9,Math.hypot(h[0]-u[0],h[1]-u[1]))),o=V(0,H,r),L=V(o,r,e),a=V(L,e,t),n=o+(L-o)*C,s=(v,u,h,p)=>[((p-n)*v[0]+(n-h)*u[0])/(p-h),((p-n)*v[1]+(n-h)*u[1])/(p-h)],M=s(H,r,0,o),l=s(r,e,o,L),d=s(e,t,L,a),m=s(M,l,0,L),A=s(l,d,o,a);return s(m,A,o,L)}function wo(){let H=F.height,r=So.map(([u,h])=>[u,H-h]),e=[[-r[1][0],r[1][1]],...r,[F.r,r[r.length-1][1]-.46]],t=[];for(let u=1;u<e.length-2;u++)for(let h=0;h<40;h++)t.push(_o(e[u-1],e[u],e[u+1],e[u+2],h/40));t.push(r[r.length-1]);let C=[0];for(let u=1;u<t.length;u++)C.push(C[u-1]+Math.hypot(t[u][0]-t[u-1][0],t[u][1]-t[u-1][1]));let V=C[C.length-1],i=400,o=V/i,L=new Float64Array(i+1),a=0;for(let u=0;u<=i;u++){let h=u*o;for(;a<C.length-2&&C[a+1]<h;)a++;let p=t[Math.max(0,a-1)],c=t[Math.min(t.length-1,a+1)];L[u]=Math.atan2(-(c[1]-p[1]),c[0]-p[0])}L[0]=0,L[i]=Math.PI/2;let n=.7,s=Math.ceil(3*n/o),M=new Float64Array(i+1);for(let u=0;u<=i;u++){let h=0,p=0;for(let c=-s;c<=s;c++){let y=u+c,Z=y<0?-L[-y]:y>i?Math.PI-L[2*i-y]:L[y],S=Math.exp(-.5*(c*o/n)**2);h+=S*Z,p+=S}M[u]=h/p}let l=new Float64Array(i+1),d=new Float64Array(i+1);for(let u=0;u<i;u++){let h=(M[u]+M[u+1])/2;l[u+1]=l[u]+Math.cos(h)*o,d[u+1]=d[u]+Math.sin(h)*o}let m=F.r/l[i],A=(F.height-F.rimTop)/d[i],v=new Float64Array(i+1);for(let u=0;u<=i;u++)l[u]*=m,v[u]=F.height-d[u]*A;return{rs:l,hs:v,phis:M}}var K1=wo(),g2=4e3,X3=new Float64Array(g2+1),J3=new Float64Array(g2+1);(()=>{let H=0;for(let r=0;r<=g2;r++){let e=r/g2*F.r;for(;H<K1.rs.length-2&&K1.rs[H+1]<e;)H++;let t=K1.rs[H],C=K1.rs[H+1],V=C>t?Math.min(1,Math.max(0,(e-t)/(C-t))):0;X3[r]=K1.hs[H]+(K1.hs[H+1]-K1.hs[H])*V,J3[r]=K1.phis[H]+(K1.phis[H+1]-K1.phis[H])*V}X3[g2]=F.rimTop,J3[g2]=Math.PI/2})();function f4(H){let r=Math.min(F.r,Math.max(0,H))/F.r*g2,e=Math.min(g2-1,r|0),t=r-e;return X3[e]+(X3[e+1]-X3[e])*t}function UC(H){let r=Math.min(F.r,Math.max(0,H))/F.r*g2,e=Math.min(g2-1,r|0),t=r-e;return J3[e]+(J3[e+1]-J3[e])*t}function qC(H=4){let r=[];for(let e=0;e<K1.rs.length;e+=H)r.push([K1.rs[e],K1.hs[e]]);return r.push([F.r,F.rimTop]),r}function t7(H){let r=F;if(H<=r.footR)return 0;if(H<=r.footWallR)return(H-r.footR)/(r.footWallR-r.footR)*.5;if(H<=r.footWallR+.05)return .5+(H-r.footWallR)/.05*(r.footWallTop-.5);if(H<r.footFilletR){let e=(r.footFilletR-H)/(r.footFilletR-r.footWallR-.05);return r.footWallTop+(r.capBottom-r.footWallTop)*Math.sqrt(Math.max(0,1-e*e))}return r.capBottom}function QC(H){return(t7(H+.01)-t7(H-.01))/(2*.01)}var WC=[0,.0235,.0453,.0671,.0872,.1091,.1275,.146,.1644,.1829,.1997,.2164,.2315,.2466,.2601,.2718,.2836,.2936,.302,.3087,.3104,.3104,.3087,.302,.2919,.2785,.2584,.2349,.198,.1409,0],e7={height:10.96,cutScale:.476,cutDrop:1.65,tipZ:-5.48};function jC(H,r){let e=WC.length-1,t=e7.height*H,C=.688,V=.3104,i=[];for(let a=0;a/e<C;a++)i.push([WC[a]*t,r+a/e*t]);let o=2.15;for(let a=0;a<=24;a++){let n=a/24*(Math.PI/2),s=V*Math.pow(Math.cos(n),2/o),M=Math.pow(Math.sin(n),2/o);i.push([s*t,r+(C+M*(1-C))*t])}let L=i.slice(1,-1).reverse().map(([a,n])=>[-a,n]);return[...i,...L]}var KC=jC(1,e7.tipZ),YC=jC(e7.cutScale,e7.tipZ+e7.cutDrop);function G6(H,r,e){let t=1/0,C=!1;for(let V=0,i=H.length-1;V<H.length;i=V++){let[o,L]=H[V],[a,n]=H[i];L>e!=n>e&&r<(a-o)*(e-L)/(n-L)+o&&(C=!C);let s=a-o,M=n-L,l=Math.max(0,Math.min(1,((r-o)*s+(e-L)*M)/(s*s+M*M))),d=r-(o+s*l),m=e-(L+M*l);t=Math.min(t,d*d+m*m)}return(C?-1:1)*Math.sqrt(t)}var D0=[0,f4(6.8),6.8];function C7(H){let r=H.elevation*Math.PI/180,e=[0,-Math.sin(r),-Math.cos(r)],t=[0,Math.cos(r),-Math.sin(r)],C=[1,0,0],V=Number.isFinite(H.distance),i=V?H.distance:5e3;return{o:[H.target[0]-e[0]*i,H.target[1]-e[1]*i,H.target[2]-e[2]*i],right:C,up:t,fwd:e,focal:V?H.scale*H.distance:0,scale:H.scale,cx:H.at[0],cy:H.at[1]}}var z6=(H,r)=>H[0]*r[0]+H[1]*r[1]+H[2]*r[2];function x4(H,r){let e=[r[0]-H.o[0],r[1]-H.o[1],r[2]-H.o[2]],t=z6(e,H.fwd),C=z6(e,H.right),V=z6(e,H.up);return H.focal?[H.cx+H.focal*C/t,H.cy-H.focal*V/t,t]:[H.cx+H.scale*C,H.cy-H.scale*V,t]}function W6(H,r,e){if(H.focal){let V=(r-H.cx)/H.focal,i=-(e-H.cy)/H.focal,o=[H.fwd[0]+V*H.right[0]+i*H.up[0],H.fwd[1]+V*H.right[1]+i*H.up[1],H.fwd[2]+V*H.right[2]+i*H.up[2]],L=Math.hypot(o[0],o[1],o[2]);return{o:H.o,d:[o[0]/L,o[1]/L,o[2]/L]}}let t=(r-H.cx)/H.scale,C=-(e-H.cy)/H.scale;return{o:[H.o[0]+t*H.right[0]+C*H.up[0],H.o[1]+t*H.right[1]+C*H.up[1],H.o[2]+t*H.right[2]+C*H.up[2]],d:H.fwd}}function XC(H,r){let e=1/0,t=1/0,C=-1/0,V=-1/0,i=[...qC(8),[F.r,F.capBottom],[F.footR,0]];for(let[o,L]of i){let a=r===void 0?L:2*r-L;for(let n=0;n<96;n++){let s=n/96*Math.PI*2,[M,l]=x4(H,[o*Math.cos(s),a,o*Math.sin(s)]);e=Math.min(e,M),t=Math.min(t,l),C=Math.max(C,M),V=Math.max(V,l)}}return{x:e,y:t,w:C-e,h:V-t}}function JC(H,r=0){let e=[];for(let[t,C]of[...qC(10),[F.r,F.capBottom]])for(let V=0;V<120;V++){let i=V/120*Math.PI*2,o=x4(H,[(t+r)*Math.cos(i),C,(t+r)*Math.sin(i)]);e.push([o[0],o[1]])}return ko(e)}function ko(H){let r=[...H].sort((V,i)=>V[0]-i[0]||V[1]-i[1]),e=(V,i,o)=>(i[0]-V[0])*(o[1]-V[1])-(i[1]-V[1])*(o[0]-V[0]),t=[];for(let V of r){for(;t.length>=2&&e(t[t.length-2],t[t.length-1],V)<=0;)t.pop();t.push(V)}let C=[];for(let V=r.length-1;V>=0;V--){let i=r[V];for(;C.length>=2&&e(C[C.length-2],C[C.length-1],i)<=0;)C.pop();C.push(i)}return[...t.slice(0,-1),...C.slice(0,-1)]}function Cr(H,r){let e=H*Math.PI/180,t=r*Math.PI/180;return[Math.sin(e)*Math.cos(t),Math.sin(t),Math.cos(e)*Math.cos(t)]}function e0(H,r,e,t){let C=e*Math.PI/180;return{d:Cr(H,r),cosIn:Math.cos(C*.55),cosOut:Math.cos(C*1.25),L:t,omega:2*Math.PI*(1-Math.cos(C))}}function $o(H,r,e,t,C){let i=Math.max(e,t)*1.3*Math.PI/180;return{d:Cr(H,r),cosIn:Math.cos(i),cosOut:Math.cos(i),L:C,omega:4*e*t/32400*Math.PI*Math.PI*Math.cos(r*Math.PI/180),rect:{az:H,el:r,hw:e,hh:t}}}var rr={zenith:[.98,.98,1],horizon:[.5,.5,.52],ground:[.34,.27,.2],lights:[e0(-38,42,17,[4.4,4.4,4.5]),e0(170,64,24,[2,2,2]),e0(108,14,8,[2.8,2.8,2.9]),$o(174.5,28.5,4.5,3.2,[12,12,12.4])],exposure:1},Hr={zenith:[.42,.42,.45],horizon:[.11,.11,.125],ground:[.09,.07,.05],lights:[e0(-38,42,17,[4.6,4.35,4.05]),e0(170,64,24,[1,.97,.93]),e0(108,14,8,[1.9,1.85,1.8]),e0(171.3,28,2.2,[6.4,5,3.5])],exposure:1},T1=(H,r,e)=>{let t=Math.min(1,Math.max(0,(e-H)/(r-H)));return t*t*(3-2*t)};function K6(H,r,e,t=!0){let C=r[1],V=T1(.57,.94,C),i=.8+.2*T1(0,.2,C),o=T1(-.07,.07,C),L=.55+.45*Math.min(1,1+C);for(let a=0;a<3;a++){let n=H.horizon[a]*i+(H.zenith[a]-H.horizon[a]*i)*V;e[a]=H.ground[a]*L*(1-o)+n*o}if(!t)return e;for(let a of H.lights){let n=r[0]*a.d[0]+r[1]*a.d[1]+r[2]*a.d[2];if(n<=a.cosOut&&!a.rect)continue;let s;if(a.rect){if(n<a.cosOut)continue;let M=Math.atan2(r[0],r[2])*180/Math.PI,l=Math.asin(Math.max(-1,Math.min(1,C)))*180/Math.PI,d=M-a.rect.az;d-=360*Math.round(d/360);let m=l-a.rect.el,A=.35;if(s=T1(a.rect.hw+A,a.rect.hw-A,Math.abs(d))*T1(a.rect.hh+A,a.rect.hh-A,Math.abs(m)),s*=1-.9*(1-T1(.18,.32,Math.abs(d)))-.9*(1-T1(.16,.3,Math.abs(m))),s<=0)continue}else s=T1(a.cosOut,a.cosIn,n);e[0]+=a.L[0]*s,e[1]+=a.L[1]*s,e[2]+=a.L[2]*s}return e}function Vr(H,r,e,t){let C=.5+.5*r[1];for(let V=0;V<3;V++){let i=.62*H.zenith[V]+.38*H.horizon[V];t[V]=Math.PI*(i*C+H.ground[V]*e*(1-C))}for(let V of H.lights){let i=(r[0]*V.d[0]+r[1]*V.d[1]+r[2]*V.d[2]+.12)/1.12;i<=0||(t[0]+=V.L[0]*V.omega*i,t[1]+=V.L[1]*V.omega*i,t[2]+=V.L[2]*V.omega*i)}return t}var l5=H=>{let r=H<.78?H:.78+.22*(1-Math.exp(-(H-.78)/.22)),e=r<=.0031308?12.92*r:1.055*Math.pow(r,1/2.4)-.055;return Math.max(0,Math.min(255,Math.round(e*255)))},U6=0,ir=2;function q6(H,r,e){if(r<0||r>F.height)return U6;let t=H*H+e*e;if(t>F.r*F.r)return U6;if(r>=F.probeBottom&&r<=F.probeTop){let V=F.probeR*F.probeR,i=e*e;if((H-F.probeX)**2+i<=V||(H+F.probeX)**2+i<=V)return ir}let C=Math.sqrt(t);return r>f4(C)||r<t7(C)?U6:1}var d5={Dome:1,Skirt:2,Under:3,Probe:4};function or(H,r){let e=0,t=1/0;if(Math.abs(r[1])<1e-9){if(H[1]<0||H[1]>F.height)return}else{let w=(0-H[1])/r[1],k=(F.height-H[1])/r[1];e=Math.max(e,Math.min(w,k)),t=Math.min(t,Math.max(w,k))}let C=r[0]*r[0]+r[2]*r[2],V=2*(H[0]*r[0]+H[2]*r[2]),i=H[0]*H[0]+H[2]*H[2]-F.r*F.r;if(C<1e-12){if(i>0)return}else{let w=V*V-4*C*i;if(w<0)return;let k=Math.sqrt(w);e=Math.max(e,(-V-k)/(2*C)),t=Math.min(t,(-V+k)/(2*C))}if(e>=t)return;let o=H[0],L=H[1],a=H[2],n=r[0],s=r[1],M=r[2],l=e,d=-1,m=q6(o+n*e,L+s*e,a+M*e);if(m)d=e;else{for(let k=e+.3;;k+=.3){let P=Math.min(k,t);if(m=q6(o+n*P,L+s*P,a+M*P),m){d=P;break}if(l=P,P>=t)return}for(let k=0;k<14;k++){let P=(l+d)/2,U=q6(o+n*P,L+s*P,a+M*P);U?(d=P,m=U):l=P}}let A=[o+n*d,L+s*d,a+M*d],v=Math.hypot(A[0],A[2]),u=v>1e-6?A[0]/v:0,h=v>1e-6?A[2]/v:0;if(m===ir){let w=A[0]>0?F.probeX:-F.probeX,k=A[0]-w,P=Math.hypot(k,A[2])||1;return A[1]-F.probeBottom<.03?{t:d,p:A,n:[0,-1,0],surf:d5.Probe}:{t:d,p:A,n:[k/P,0,A[2]/P],surf:d5.Probe}}let p=f4(v)-A[1],c=A[1]-t7(v),y=A[1]>=F.capBottom&&A[1]<=F.rimTop?F.r-v:1/0;if(y<=p&&y<=c)return{t:d,p:A,n:[u,0,h],surf:d5.Skirt};if(p<=c){let w=UC(v),k=Math.sin(w);return{t:d,p:A,n:[k*u,Math.cos(w),k*h],surf:d5.Dome}}let Z=QC(v),S=Math.hypot(Z,1);return{t:d,p:A,n:[Z*u/S,-1/S,Z*h/S],surf:d5.Under}}var M5=[.8,.8,.81],Q6=[.355,.37,.385],Oo=[.5,.52,.55],To=[0,0,0],Po=[0,0,0];function Lr(H,r,e,t,C){let{env:V}=t,i=H.n,o=M5,L=.045,a=1,n=1,s=H.p[1];if(H.surf===d5.Dome){if(Math.hypot(H.p[0],H.p[2])<7.2){let h=G6(KC,H.p[0],H.p[2]);if(h<e){let p=G6(YC,H.p[0],H.p[2]),c=Math.min(1,Math.max(0,.5-h/e))*(1-Math.min(1,Math.max(0,.5-p/e)));c>0&&(o=[M5[0]+(Q6[0]-M5[0])*c,M5[1]+(Q6[1]-M5[1])*c,M5[2]+(Q6[2]-M5[2])*c],a=1-.25*c)}}n=.55+.45*T1(F.capBottom,9,s)}else H.surf===d5.Skirt?n=.35+.3*T1(F.capBottom,F.rimTop,s):H.surf===d5.Under?(o=Math.hypot(H.p[0],H.p[2])>F.lipInner?M5:Oo,L=.035,a=.5,n=.25):(o=[.2,.2,.21],L=.6,a=1,n=.3);let M=Vr(V,i,n,To),l=Math.max(0,i[0]*r[0]+i[1]*r[1]+i[2]*r[2]),d=L+(1-L)*Math.pow(1-l,5),m=[2*l*i[0]-r[0],2*l*i[1]-r[1],2*l*i[2]-r[2]],A=K6(V,m,Po),v=m[1]<0?n:1;for(let u=0;u<3;u++){let h=o[u]/Math.PI*M[u]*(1-d);C[u]=(h+d*A[u]*a*v)*V.exposure*(t.tint?t.tint[u]:1)}return C}var E0=new Map,H7=new Map,j6=!1;function ar(H){for(;;){let r=H.next();if(r.done)return r.value}}function Ro(){if(j6)return;j6=!0;let H=()=>{let r=performance.now();for(let[e,t]of H7){for(;performance.now()-r<8;){let C=t.gen.next();if(C.done){E0.set(e,C.value),H7.delete(e);for(let V of t.ready)V();break}}if(performance.now()-r>=8)break}H7.size?setTimeout(H,0):j6=!1};setTimeout(H,0)}function er(H,r,e,t){let C=E0.get(H);if(C)return C;let V=H7.get(H);V||(V={gen:r(),ready:new Set},H7.set(H,V),Ro()),V.ready.add(t);let i=`${H}|quick`,o=E0.get(i);return o||(o=ar(e()),E0.set(i,o)),o}function Y6(H,r){if(typeof document>"u")return;let e=document.createElement("canvas");e.width=H,e.height=r;let t=e.getContext("2d");if(t)return{c:e,g:t,img:t.createImageData(H,r)}}function*X6(H,r,e,t){let C=XC(H),V=2/e,i=Math.floor((C.x-V)*e)/e,o=Math.floor((C.y-V)*e)/e,L=Math.ceil((C.w+2*V)*e)+1,a=Math.ceil((C.h+2*V)*e)+1,n=Y6(L,a);if(!n)return{};let s={env:r?Hr:rr,tint:t},M=n.img.data,l=new Uint8Array(L*a),d=new Float32Array(L*a*3),m=[0,0,0],A=h=>H.focal?h/(H.focal*e):1/(H.scale*e),v=(h,p,c)=>{let y=W6(H,h,p),Z=or(y.o,y.d);if(!Z)return!1;let S=[-y.d[0],-y.d[1],-y.d[2]],w=Math.max(.15,Z.n[0]*S[0]+Z.n[1]*S[1]+Z.n[2]*S[2]);return Lr(Z,S,A(Z.t)/Math.sqrt(w),s,c),!0};for(let h=0;h<a;h++){for(let p=0;p<L;p++){let c=h*L+p;v(i+(p+.5)/e,o+(h+.5)/e,m)&&(l[c]=1,d[c*3]=m[0],d[c*3+1]=m[1],d[c*3+2]=m[2])}yield}let u=4;for(let h=0;h<a;h++){for(let p=0;p<L;p++){let c=h*L+p,y=l[c],Z=!1;for(let G=-1;G<=1&&!Z;G++)for(let I=-1;I<=1;I++){let W=p+I,e1=h+G;if(!(W<0||e1<0||W>=L||e1>=a)&&l[e1*L+W]!==y){Z=!0;break}}let S=c*4;if(!Z){y&&(M[S]=l5(d[c*3]),M[S+1]=l5(d[c*3+1]),M[S+2]=l5(d[c*3+2]),M[S+3]=255);continue}let w=0,k=0,P=0,U=0;for(let G=0;G<u;G++)for(let I=0;I<u;I++)v(i+(p+(I+.5)/u)/e,o+(h+(G+.5)/u)/e,m)&&(w++,k+=m[0],P+=m[1],U+=m[2]);w&&(M[S]=l5(k/w),M[S+1]=l5(P/w),M[S+2]=l5(U/w),M[S+3]=Math.round(255*w/(u*u)))}yield}return n.g.putImageData(n.img,0,0),{puck:{url:n.c.toDataURL("image/png"),x:i,y:o,w:L/e,h:a/e}}}function*tr(H,r,e,t,C,V,i){let o=Math.round(t*e),L=Math.round(C*e),a=Y6(o,L),n=Y6(o,L);if(!a||!n)return{};let s=r?Hr:rr,M={env:s},l=a.img.data,d=n.img.data,m=[0,0,0],A=[0,0,0],v=[0,0,0],u=Vr(s,[0,1,0],1,[0,0,0]),h=s.lights[s.lights.length-1];for(let p=0;p<L;p++){for(let c=0;c<o;c++){let y=(c+.5)/e,Z=(p+.5)/e,S=W6(H,y,Z);if(S.d[1]>=0)continue;let w=(p*o+c)*4,k=(0-S.o[1])/S.d[1],P=S.o[0]+S.d[0]*k,U=S.o[2]+S.d[2]*k,G=Math.max(.05,-S.d[1]),I=(H.focal?k/(H.focal*e):1/(H.scale*e))/Math.sqrt(G);Fo(P,U,I,r,m);let W=.9+.1*Math.exp(-((P+30)**2+(U-10)**2)/(280*140)),e1=Bo(P,U),j=[S.d[0],-S.d[1],S.d[2]];K6(s,j,A,!1);let _1=j[0]*h.d[0]+j[1]*h.d[1]+j[2]*h.d[2],O=(r?.03:.1)*Math.exp(-(1-_1)/.02),w1=(.04+.96*Math.pow(1-G,5))*.55,h1=(V-S.o[1])/S.d[1],D1=[S.o[0]+S.d[0]*h1,V,S.o[2]+S.d[2]*h1],a1=or(D1,j);a1?Lr(a1,[-j[0],-j[1],-j[2]],.25,M,v):K6(s,j,v);let R1=Math.min(1,(.02+.98*Math.pow(1-G,5))*(a1?i:1));for(let t1=0;t1<3;t1++){let f1=m[t1]/Math.PI*u[t1]*W*e1;l[w+t1]=l5((f1*(1-w1)+w1*Math.min(A[t1]+h.L[t1]*O,2.2))*s.exposure);let v1=Math.pow(m[t1],1.65)*u[t1]*W*e1/Math.PI;d[w+t1]=l5((v1*(1-R1)+R1*v[t1])*s.exposure)}l[w+3]=255,d[w+3]=255}yield}return a.g.putImageData(a.img,0,0),n.g.putImageData(n.img,0,0),{dry:{url:a.c.toDataURL("image/jpeg",.9),x:0,y:0,w:t,h:C},wet:{url:n.c.toDataURL("image/jpeg",.9),x:0,y:0,w:t,h:C}}}function Bo(H,r){let e=Math.hypot(H,r);if(e<=F.r)return .1+.1*T1(F.footR,F.r,e);let t=e-F.r;return 1-.8*(.75*Math.exp(-t/3)+.25*Math.exp(-t/15))}function nr(H,r,e,t){let C=Math.min(1.6,e.density),V=er(`floor|${r}|${e.dark}|${C}`,()=>tr(H,e.dark,C,e.w,e.h,e.water,e.boost),()=>tr(H,e.dark,.5,e.w,e.h,e.water,e.boost),t),i=er(`puck|${r}|${e.dark}|${e.density}`,()=>X6(H,e.dark,e.density),()=>X6(H,e.dark,1),t);return{floor:V.dry,wet:V.wet,puck:i.puck}}function sr(H,r,e,t){let C=`trace|${r}|${e}|${t??""}`,V=E0.get(C);return V||(V=ar(X6(H,!1,e,t)),E0.set(C,V)),V.puck}function t0(H,r){let e=H*374761393+r*668265263|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967295}function r7(H,r){let e=Math.floor(H),t=Math.floor(r),C=H-e,V=r-t,i=C*C*(3-2*C),o=V*V*(3-2*V),L=t0(e,t),a=t0(e+1,t),n=t0(e,t+1),s=t0(e+1,t+1);return(L+(a-L)*i+(n-L)*o+(L-a-n+s)*i*o)*2-1}var J5={angle:-14,width:132,length:1180};function Fo(H,r,e,t,C){let V=J5.angle*Math.PI/180,i=H*Math.cos(V)+r*Math.sin(V),o=-H*Math.sin(V)+r*Math.cos(V)+41,L=Math.floor(o/J5.width),a=o-L*J5.width,n=Math.floor((i+L*377)/J5.length),s=t0(L,n),M=t0(n+17,L-5),l=t0(L*7+3,n*13+1),d=(s-.5)*.9*J5.width,m=8+48*M+.11*(l-.5)*i+3*r7(i*.004+s*40,L),A=a-J5.width/2-d,v=Math.sqrt(A*A+m*m)+1.5*r7(i*.015+M*70,a*.05+L),u=2.4+1.6*l,h=v/u+.45*r7(v*.22,s*9+L),p=h-Math.floor(h),c=u/Math.max(.04,Math.abs(A)/Math.max(1,v)),y=(1-T1(.18,.45,e/c))*(.55+.45*M),Z=(T1(.42,.72,p)-T1(.8,1,p))*y,S=(1-T1(.12,.3,e))*(1-T1(.25,.45,p))*y,w=S>0?Math.max(0,r7(i*.6+l*31,a*4.5)-.35)*S:0,k=r7(i*.003+l*13,a*.05+L*7),P=Math.min(a,J5.width-a),U=1-.5*(1-T1(.1,.4+e,P)),G=(.93+.14*(s-.5))*(1+.07*k)*(1-.085*Z-.3*w)*U,I=t?[.2,.13,.08]:[.55,.4,.245];return C[0]=I[0]*G,C[1]=I[1]*G*(1-.04*Z),C[2]=I[2]*G*(1-.08*Z),C}var p5=[400,300],J6=1.5,e8=C7({elevation:32,distance:380,target:[0,0,0],at:[200,200],scale:3.9});function s2(H,r,e=0){let t=x4(e8,[H,e,r]);return[t[0],t[1]]}var y2=[38,-36],t8=250,Mr={cx:6,cy:-6,rx:63,squash:1,seed:2.3,spread:12,dry:10,recede:6,from:y2,project:(H,r)=>s2(H,r,.4)};function C8(H,r){let e=s2(H-1,r),t=s2(H+1,r),C=s2(H,r-1),V=s2(H,r+1),i=Math.hypot(t[0]-e[0],t[1]-e[1])/2,o=Math.hypot(V[0]-C[0],V[1]-C[1])/2;return{scale:i,squash:o/i}}var lr=`M${JC(e8,.3).map(([r,e])=>`${r.toFixed(2)} ${e.toFixed(2)}`).join(" L")}Z`,Do=s2(D0[0],D0[2],D0[1]),Eo={side:{w:2072,h:663,cam:C7({elevation:0,distance:1/0,target:[0,0,0],at:[1050,488],scale:26.1})},top:{w:2e3,h:2e3,cam:C7({elevation:90,distance:1/0,target:[0,0,0],at:[998,994],scale:27.2})},"3q":{w:1500,h:1500,cam:C7({elevation:42,distance:820,target:[0,0,0],at:[762,832],scale:19.55})}};function g4(H,r=""){return H?g`<image href=${H.url} x=${H.x} y=${H.y} width=${H.w} height=${H.h} preserveAspectRatio="none" class=${r} />`:g``}function dr(H,r){let e=n=>`${r}-${n}`,t=n=>`url(#${e(n)})`;if(H.trace){let n=Eo[H.trace],s=sr(n.cam,H.trace,1,[1,.62,.55]);return x`<svg viewBox="0 0 ${n.w} ${n.h}" width=${n.w} height=${n.h} role="img" aria-label="Aqara water leak sensor">
      ${g4(s)}
    </svg>`}let C=H.dark,V=H.density,i=nr(e8,"stage",{dark:C,density:V,w:p5[0],h:p5[1],water:J6,boost:2.6},H.ready??(()=>{})),o=s2(-30,-48,0),L=Do,a=C8(D0[0],D0[2]);return x`<svg class=${H.muted?"aq-muted":""} viewBox="0 0 ${p5[0]} ${p5[1]}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Aqara water leak sensor on the floor">
    <defs>
      ${h4(r,C)}
      <radialGradient id=${e("led")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#e9f4ff" stop-opacity="0.95" />
        <stop offset="0.22" stop-color="#5aa9ff" stop-opacity="0.75" />
        <stop offset="0.6" stop-color="#2f7fff" stop-opacity="0.22" />
        <stop offset="1" stop-color="#2f7fff" stop-opacity="0" />
      </radialGradient>
    </defs>
    ${g4(i.floor)}
    <g class=${C?"aq-dark":"aq-light"}>${v4(r,"aq-water",{x:o[0],y:o[1],rx:70,ry:9},g4(i.wet))}</g>
    ${g4(i.puck)}
    <g class="aq-led" opacity="0">
      <ellipse cx=${L[0]} cy=${L[1]} rx=${a.scale*4.2} ry=${a.scale*4.2*.5} fill=${t("led")} />
      <ellipse cx=${L[0]} cy=${L[1]} rx=${a.scale*9} ry=${a.scale*9*.45} fill=${t("led")} opacity="0.45" />
    </g>
  </svg>`}function r8(H,r){let e=H.querySelector(".aq-led");e&&e.setAttribute("opacity",r.toFixed(3))}var pr=`
  .aq-water .pd-water { display: none; }
  .aq-water .pd-wet { opacity: 0.3; }
  .aq-water .pd-edge { stroke-opacity: 0.32; stroke-width: 0.45; }
  .aq-water .pd-rim { stroke-opacity: 0.16; stroke-width: 0.6; }
  .aq-water .pd-glint { display: none; }
  .aq-muted { filter: saturate(0.2); opacity: 0.55; transition: opacity 0.6s, filter 0.6s; }
  .aq-dark .aq-water .pd-edge { stroke-opacity: 0.16; }
  .aq-dark .aq-water .pd-rim { stroke-opacity: 0.3; }
`;function mr(){let H="demo_aqara_leak_zha",r="kitchen_sink_leak_sensor",e="Kitchen Sink Leak Sensor";return{platform:"zha",device:K(H,"LUMI","lumi.sensor_wleak.aq1","LUMI lumi.sensor_wleak.aq1",{name_by_user:e,sw_version:"0x00000005",identifiers:[["zha","00:15:8d:00:02:4a:7b:19"]]}),entities:[{entity_id:`binary_sensor.${r}`,state:"off",attributes:{friendly_name:e,device_class:"moisture"},reg:{name:null}},{entity_id:`sensor.${r}_battery`,state:"77",attributes:{friendly_name:`${e} Battery`,device_class:"battery",unit_of_measurement:"%",state_class:"measurement",battery_size:"CR2032",battery_quantity:1,battery_voltage:3.035},reg:{entity_category:"diagnostic"}},{entity_id:`sensor.${r}_device_temperature`,state:"70",attributes:{friendly_name:`${e} Device temperature`,device_class:"temperature",unit_of_measurement:"\xB0F",state_class:"measurement"},reg:{translation_key:"device_temperature",entity_category:"diagnostic"}},{entity_id:`button.${r}_identify`,state:"unknown",attributes:{friendly_name:`${e} Identify`,device_class:"identify"},reg:{entity_category:"diagnostic"}},{entity_id:`update.${r}_firmware`,state:"off",attributes:{friendly_name:`${e} Firmware`,device_class:"firmware",installed_version:"0x00000005",latest_version:"0x00000005"},reg:{entity_category:"config"}}],service:(t,C,V,i)=>Io(t,C,V,i),tick:No({leak:`binary_sensor.${r}`,wetFrom:22,wetFor:46,period:110,checkIn:(t,C)=>{let V=3.035-.004*Math.sin(C/40);t.set(`sensor.${r}_battery`,String(Math.round((V-2.82)/.28*100)),{battery_voltage:Math.round(V*1e3)/1e3}),t.set(`sensor.${r}_device_temperature`,String(Math.round(70+Math.sin(C/90))))}})}}function Io(H,r,e,t){return r==="button"&&e==="press"&&H.set(t.entity_id,new Date().toISOString()),!0}function No(H){let r=0,e=0;return(t,C)=>{r+=C;let V=r%H.period,i=V>=H.wetFrom&&V<H.wetFrom+H.wetFor,o=t.get(H.leak)?.state;if(o==="on"||o==="off"){let L=i?"on":"off";L!==o&&(t.set(H.leak,L),H.onReport?.(t))}e+=C,e>=60&&(e=0,H.checkIn?.(t,r))}}var cr=/sensor_wleak|flood\.agl02|flood\.acn001|sjcgq1[123]lm|wls-s01|wl-s02d|as010|water leak sensor/,zo=6,Go=60,Wo=15,Uo=2.85,V7=5e3,qo=1e3,U2=class U2 extends C1{constructor(){super(...arguments);this.primaryRole="leak";this.viewBox=p5;this.defaultName="Aqara Water Leak Sensor";this.roleSpecs={leak:{domains:["binary_sensor"],keys:["water_leak","moisture","ias_zone","leak"],deviceClasses:["moisture"],patterns:[/_water_leak$/,/_moisture$/,/_ias_?zone$/,/_leak$/,/_flood$/],filter:e=>!["battery","connectivity","tamper","problem","update","safety"].includes(e.state?.attributes.device_class??""),anyOfDomain:!0},battery_low:{domains:["binary_sensor"],keys:["battery_low"],deviceClasses:["battery"],patterns:[/_battery_low$/]},battery:{domains:["sensor"],keys:["battery"],deviceClasses:["battery"],units:["%"],patterns:[/_battery$/]},voltage:{domains:["sensor"],keys:["voltage","battery_voltage"],deviceClasses:["voltage"],units:["mV","V"],patterns:[/_voltage$/]},temperature:{domains:["sensor"],keys:["device_temperature"],deviceClasses:["temperature"],patterns:[/_device_temperature$/,/_temperature$/]},linkquality:{domains:["sensor"],keys:["lqi","linkquality"],units:["lqi"],patterns:[/_linkquality$/,/_lqi$/]},rssi:{domains:["sensor"],keys:["rssi"],deviceClasses:["signal_strength"],units:["dBm"],patterns:[/_rssi$/]},last_seen:{domains:["sensor"],keys:["last_seen"],deviceClasses:["timestamp"],patterns:[/_last_seen$/]},identify:{domains:["button"],keys:["identify"],deviceClasses:["identify"],patterns:[/_identify$/]}};this.puddle=new B0(Mr);this.clock=0;this.dripIn=.4;this.landings=[];this.ledFrom=-1;this.density=U2.densityFor(420);this.imagesReady=()=>this.bump()}static getConfigElement(){return document.createElement("aqara-water-leak-card-editor")}static getStubConfig(e){return b1(e,["zha","mqtt","homekit_controller","matter"],t=>cr.test(`${t.model} ${t.modelId}`))}defaultDevice(e){return q1(e,["zha","mqtt","homekit_controller","matter"],t=>cr.test(`${t.model} ${t.modelId}`))[0]}demoFixture(){return mr()}getCardSize(){return 6}connectedCallback(){super.connectedCallback(),this.sinceTimer??=setInterval(()=>this._visible&&this.bump(),3e4)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.sinceTimer),this.sinceTimer=void 0}leak(){let e=this.ent("leak");if(!e)return"missing";if(e.state==="unavailable")return"unavailable";if(e.state!=="on"&&e.state!=="off")return"unknown";let t=e.state==="on";return(this._config?.invert?!t:t)?"wet":"dry"}reading(){let e=this.leak();return e==="wet"?!0:e==="dry"?!1:void 0}isOn(){let e=this.leak();return e==="wet"||e==="dry"}hasPower(){return!1}batteryPct(){return this.num("battery")}volts(){let e=this.num("voltage");return e!==void 0?this.attr("voltage","unit_of_measurement")==="mV"||e>100?e/1e3:e:this.num("battery","battery_voltage")}batteryLow(){if(this.isTrue("battery_low"))return!0;let e=this.batteryPct();if(e!==void 0&&e<=Wo)return!0;let t=this.volts();return t!==void 0&&t<=Uo}lastSeen(){let e=this.ent("last_seen");if(e&&e.state&&!["unknown","unavailable"].includes(e.state)){let C=Date.parse(e.state);if(Number.isFinite(C))return{at:C,exact:!0}}let t=0;for(let C of["leak","battery","voltage","temperature","linkquality","rssi","battery_low"]){let V=this.ent(C);if(!V||V.state==="unavailable")continue;let i=Date.parse((V.last_reported??V.last_updated)||"");Number.isFinite(i)&&(t=Math.max(t,i))}return t?{at:t,exact:!1}:void 0}since(){let e=this.ent("leak"),t=e?Date.parse(e.last_changed):NaN;return Number.isFinite(t)?t:void 0}span(e){let t=Math.max(0,Math.round(e/1e3));if(t<45)return;let C=Math.round(t/60);if(C<60)return{n:String(C),unit:"min"};let V=Math.floor(C/60);if(V<24)return C%60&&V<6?{n:`${V} h ${C%60}`,unit:"min"}:{n:String(V),unit:"h"};let i=Math.floor(V/24);return{n:String(i),unit:i===1?"day":"days"}}ago(e){let t=this.span(e);return t?`${t.n} ${t.unit}`:"under a minute"}agoText(e){let t=this.span(e);return t?`${t.n} ${t.unit} ago`:"just now"}clockTime(e){let t=new Date(e),C=this.h?.locale?.language||void 0,V=new Date().toDateString()===t.toDateString();try{return V?t.toLocaleTimeString(C,{hour:"numeric",minute:"2-digit"}):t.toLocaleString(C,{weekday:"short",hour:"numeric",minute:"2-digit"})}catch{return t.toISOString().slice(11,16)}}statusText(){let e=this.leak(),t=this.since();switch(e){case"missing":return"Not found";case"unavailable":return"Offline \xB7 no data";case"unknown":return"Waiting for the first report";case"wet":return t?`Leak detected \xB7 ${this.span(Date.now()-t)?this.ago(Date.now()-t):"just now"}`:"Leak detected";default:return t&&Date.now()-t<864e5?`Dry \xB7 since ${this.clockTime(t)}`:"Dry"}}alerts(){let e=[],t=this.leak(),C=this.since();if(t==="wet"?e.push({icon:A0,text:C?`Water at the sensor since ${this.clockTime(C)}${this.span(Date.now()-C)?` (${this.ago(Date.now()-C)})`:""}. Find the source and shut off the supply if needed.`:"Water at the sensor. Find the source and shut off the supply if needed.",tone:"error"}):t==="unavailable"?e.push({icon:v3,text:`No reports from the sensor, so a leak would go unnoticed. Zigbee marks a silent battery sensor unavailable (after ${zo} h in ZHA). Check the CR2032 and the distance to the nearest router.`,tone:"warn"}):t==="unknown"&&e.push({icon:$1,text:"No leak state yet. It appears with the sensor\u2019s next report.",tone:"info"}),this.batteryLow()&&t!=="unavailable"){let i=this.batteryPct(),o=this.volts(),L=[i!==void 0?`${this.fmt(i)} %`:"",o!==void 0?`${this.fmt(o,2)} V`:""].filter(Boolean).join(" \xB7 ");e.push({icon:o2,text:`Battery low${L?` (${L})`:""}. Replace the CR2032 under the screw-in bottom cap.`,tone:"warn"})}let V=this.lastSeen();return t==="dry"&&V?.exact&&Date.now()-V.at>2.5*Go*6e4&&e.push({icon:d1,text:`Not heard from for ${this.ago(Date.now()-V.at)}. It normally checks in about once an hour.`,tone:"warn"}),e}stats(){let e=[],t=this.leak(),C=this.since();if(e.push({key:"water",icon:t==="wet"?A0:w5,label:"Water",value:t==="wet"?"Wet":t==="dry"?"Dry":"\u2014",sub:t==="wet"||t==="dry"?C?`since ${this.clockTime(C)}`:void 0:t==="unavailable"?"Unavailable":"No data",tone:t==="wet"?"error":t==="dry"?"good":void 0,entity:this.eid("leak")}),this.ent("battery")||this.ent("voltage")){let n=this.batteryPct(),s=this.volts(),M=this.batteryLow();e.push({key:"battery",icon:M?o2:d0,label:"Battery",value:n!==void 0?this.fmt(n):s!==void 0?this.fmt(s,2):"\u2014",unit:n!==void 0?"%":s!==void 0?"V":void 0,sub:[n!==void 0&&s!==void 0?`${this.fmt(s,2)} V`:"",M?"low":"CR2032"].filter(Boolean).join(" \xB7 "),tone:M?"warn":void 0,entity:this.eid("battery")??this.eid("voltage")})}let V=this.ent("temperature");V&&e.push({key:"temp",icon:z1,label:"Sensor temp",value:this.fmt(this.num("temperature")),unit:V.attributes.unit_of_measurement,sub:"inside the sensor",entity:V.entity_id});let i=this.num("linkquality"),o=this.num("rssi");(this.ent("linkquality")||this.ent("rssi"))&&e.push({key:"signal",icon:Se,label:"Signal",value:i!==void 0?this.fmt(i):o!==void 0?this.fmt(o):"\u2014",unit:i!==void 0?"LQI":o!==void 0?"dBm":void 0,sub:i!==void 0?Ar(i/255):o!==void 0?Ar((o+95)/40):void 0,entity:this.eid("linkquality")??this.eid("rssi")});let L=this.lastSeen(),a=L?this.span(Date.now()-L.at):void 0;return e.push({key:"seen",icon:S9,label:"Last seen",value:L?a?a.n:"Now":"\u2014",unit:a?.unit,sub:L?`${a?"ago \xB7 ":""}${this.clockTime(L.at)}`:void 0,entity:this.eid("last_seen")}),e}static densityFor(e){let t=typeof window<"u"?Math.min(3,window.devicePixelRatio||1):1,C=e*t/p5[0];return Math.max(1,Math.min(4,Math.ceil(C*2)/2))}renderStage(){return dr({dark:this.dark,density:this.density,ready:this.imagesReady,muted:this.reading()===void 0},this.uid)}renderOverlay(){let e=this.leak();if(e==="missing")return b;let t=this.since(),C=e==="wet"?"Wet":e==="dry"?"Dry":e==="unavailable"?"Offline":"\u2014",V=e==="wet"?"Water at the probes":e==="dry"?"No water detected":e==="unavailable"?"No data":"Waiting for a report",i=this.lastSeen(),o=t?this.span(Date.now()-t):void 0,L=(e==="wet"||e==="dry")&&t?e==="wet"?`since ${this.clockTime(t)}${o?` \xB7 ${o.n} ${o.unit}`:""}`:o?`for ${o.n} ${o.unit}`:`since ${this.clockTime(t)}`:i?`last seen ${this.agoText(Date.now()-i.at)}`:"";return x`<div class="hero left">
      <div class="big ${e==="wet"?"wet":e==="dry"?"":"dim"}">${C}</div>
      <div class="cap">${V}</div>
      ${L?x`<div class="cap2">${L}</div>`:b}
    </div>`}renderControls(){if(!this.eid("identify")||!this.ent("identify")||this.st("identify")==="unavailable")return b;let t=this.ledFrom>=0&&performance.now()-this.ledFrom<V7;return x`<div class="chips">
      <button class="chip ${t?"on blinking":""}" title="Blink the sensor’s blue LED to find it" @click=${()=>this.identify()}>
        ${B(I7)} Identify <span class="state">${t?"Blinking":"Blink LED"}</span>
      </button>
    </div>`}identify(){let e=this.eid("identify");e&&(this.ledFrom=performance.now(),this.bump(),this.call("button","press",{entity_id:e}),setTimeout(()=>this.bump(),V7+50))}ledLevel(e){if(this.ledFrom<0)return 0;let t=e-this.ledFrom;if(t<0||t>V7)return 0;let C=t%qo;return C<30?C/30:C<230?1:C<330?1-(C-230)/100:0}wantsAnimation(){let e=this.reading();return e===!0||e===!1&&this.puddle.level>0||this.ledFrom>=0&&performance.now()-this.ledFrom<V7+100}onFrame(e,t){this.clock+=e;let C=this.reading(),V=C===!0;C!==void 0&&this.puddle.step(e,V),F0(this.renderRoot,"aq-water",this.puddle,.5+.5*Math.sin(this.clock*.6));let i=this.field;if(i)for(this.puddle.wet&&this.syncRipples(i),V&&(this.dripIn-=e,this.dripIn<=0&&(this.dripIn=1.1+Math.random()*.6,i.burst("fall",1),this.landings.push(this.clock+U2.FALL.seconds)));this.landings.length&&this.landings[0]<=this.clock;)this.landings.shift(),this.puddle.wet&&i.burst("ripple",3);r8(this.renderRoot,this.ledLevel(t))}updated(e){let t=this.reading(),C=this.animationsEnabled;t!==void 0&&(this.wetApplied===void 0||!C)&&this.puddle.settle(t),t!==void 0&&(this.wetApplied=t);let V=this.st("identify");if(V&&V!==this.lastIdentify){let o=Date.parse(V);this.lastIdentify!==void 0&&Number.isFinite(o)&&Date.now()-o<4e3&&performance.now()-this.ledFrom>V7&&(this.ledFrom=performance.now()-Math.max(0,Date.now()-o)),this.lastIdentify=V}super.updated(e),F0(this.renderRoot,"aq-water",this.puddle,.5),r8(this.renderRoot,C?this.ledLevel(performance.now()):0);let i=this.renderRoot.querySelector(".stage");if(i&&i.clientWidth>0){let o=U2.densityFor(i.clientWidth);o!==this.density&&(this.density=o,this.bump())}}syncRipples(e){let t=C8(y2[0],y2[1]),C=U2.FALL.land;this.silhouette??=typeof Path2D<"u"?new Path2D(lr):void 0;let V=this.dark;e.set("ripple",{kind:"ring",x:C[0],y:C[1],rate:this.animationsEnabled?0:1.4,angle:0,speed:[0,0],life:[.35,.95],size:[.8*t.scale,21*t.scale],alpha:V?.3:.38,color:V?"214,226,238":"255,255,255",width:.6,squash:t.squash,fadeIn:.06,clipPath:this.puddle.path2d(),clipOut:this.silhouette})}syncEffects(e){let t=U2.FALL,C=this.dark;e.set("fall",{kind:"streak",x:t.enter[0],y:t.enter[1],rate:0,angle:t.angle,speed:[t.speed,t.speed],life:[t.seconds+1/60,t.seconds+1/60],size:[1.1,1.1],alpha:C?.5:.75,color:C?"220,232,245":"255,255,255",fadeIn:0,trail:1/60,clip:[0,-20,p5[0],t.land[1]+20]}),this.puddle.wet?this.syncRipples(e):e.set("ripple",null)}};U2.styles=[r1,n1,E`
      ${g1(pr)}
    `,E`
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
    `],U2.FALL=(()=>{let e=s2(y2[0],y2[1],J6),t=0,C=t8;for(let s=0;s<30;s++){let M=(t+C)/2;s2(y2[0],y2[1],M)[1]>-4?t=M:C=M}let V=s2(y2[0],y2[1],t),o=Math.sqrt(2*9810*(t8-t/2)),a=t/o,n=Math.hypot(e[0]-V[0],e[1]-V[1]);return{land:e,enter:V,speed:n/a,seconds:a,angle:Math.atan2(e[1]-V[1],e[0]-V[0])}})();var y4=U2;function Ar(H){return H>=.6?"strong":H>=.35?"good":H>=.18?"fair":"weak"}var H8=Math.PI/180,ur=(H,r)=>[H[0]-r[0],H[1]-r[1],H[2]-r[2]],b4=(H,r)=>H[0]*r[0]+H[1]*r[1]+H[2]*r[2],Qo=(H,r)=>[H[1]*r[2]-H[2]*r[1],H[2]*r[0]-H[0]*r[2],H[0]*r[1]-H[1]*r[0]];function H2(H){let r=H.azimuth*H8,e=H.elevation*H8,t=[Math.sin(r)*Math.cos(e),Math.sin(e),Math.cos(r)*Math.cos(e)],C=[Math.cos(r),0,-Math.sin(r)],V=Qo(t,C);if(H.roll){let L=H.roll*H8,a=Math.cos(L),n=Math.sin(L),s=[C[0]*a+V[0]*n,C[1]*a+V[1]*n,C[2]*a+V[2]*n];V=[V[0]*a-C[0]*n,V[1]*a-C[1]*n,V[2]*a-C[2]*n],C=s}let i=!Number.isFinite(H.distance),o=i?1200:H.distance;return{eye:[H.target[0]+t[0]*o,H.target[1]+t[1]*o,H.target[2]+t[2]*o],right:C,up:V,back:t,focal:i?0:H.scale*H.distance,scale:H.scale,cx:H.at[0],cy:H.at[1]}}function o7(H,r){let e=ur(r,H.eye),t=b4(e,H.right),C=b4(e,H.up),V=-b4(e,H.back);return H.focal>0?[H.cx+H.focal*t/V,H.cy-H.focal*C/V,V]:[H.cx+H.scale*t,H.cy-H.scale*C,V]}function V8(H,r){if(H.focal<=0)return H.scale;let e=-b4(ur(r,H.eye),H.back);return H.focal/e}var f=H=>{let r=H.toFixed(4).replace(/0+$/,"");return r.endsWith(".")?`${r}0`:r},Z1=H=>`vec3(${f(H[0])}, ${f(H[1])}, ${f(H[2])})`,q2=(H,r)=>[H[0]-r[0],H[1]-r[1],H[2]-r[2]],i7=H=>Math.hypot(H[0],H[1],H[2]);function jo(H,r=-1/0){let e=H.length,t=(i,o,L,a,n)=>{let s=(n-L)/(a-L);return[i[0]+(o[0]-i[0])*s,i[1]+(o[1]-i[1])*s,i[2]+(o[2]-i[2])*s]},C=i=>i<0?q2(H[0],q2(H[1],H[0])):i>=e?q2(H[e-1],q2(H[e-2],H[e-1])):H[i],V=[];for(let i=0;i<e-1;i++){let[o,L,a,n]=[C(i-1),C(i),C(i+1),C(i+2)],s=0,M=s+Math.sqrt(i7(q2(L,o))),l=M+Math.sqrt(i7(q2(a,L))),d=l+Math.sqrt(i7(q2(n,a))),m=Math.max(8,Math.ceil(i7(q2(a,L))/.4));for(let A=0;A<m;A++){let v=M+(l-M)*A/m,u=t(o,L,s,M,v),h=t(L,a,M,l,v),p=t(a,n,l,d,v),c=t(t(u,h,s,l,v),t(h,p,M,d,v),M,l,v);V.push([c[0],Math.max(c[1],r),c[2]])}}return V.push(H[e-1]),V}function C0(H,r=-1/0,e=3){let t=jo(H,r),C=(L,a)=>{let n=q2(a,L),s=i7(n)||1;return[n[0]/s,n[1]/s,n[2]/s]},V=Math.cos(e*Math.PI/180),i=[t[0]],o=C(t[0],t[1]);for(let L=1;L<t.length-1;L++){let a=C(t[L],t[L+1]);a[0]*o[0]+a[1]*o[1]+a[2]*o[2]<V&&(i.push(t[L]),o=a)}return i.push(t[t.length-1]),i}function I0(H,r,e){let t=i=>{let o=[1/0,1/0,1/0],L=[-1/0,-1/0,-1/0];for(let a of i)for(let n=0;n<3;n++)o[n]=Math.min(o[n],a[n]),L[n]=Math.max(L[n],a[n]);return{c:o.map((a,n)=>(a+L[n])/2),h:o.map((a,n)=>(L[n]-a)/2)}},C=t(r),V=[];for(let i=0;i<r.length-1;i+=8){let o=r.slice(i,Math.min(r.length,i+9)),L=t(o),a=o.slice(1).map((n,s)=>`    d = min(d, sdSeg(p, ${Z1(o[s])}, ${Z1(n)}));`).join(`
`);V.push(`  if (sdBox(p - ${Z1(L.c)}, ${Z1(L.h)}) < d) {
${a}
  }`)}return`float ${H}Box(vec3 p) { return sdBox(p - ${Z1(C.c)}, ${Z1(C.h.map(i=>i+e+1))}); }
float ${H}(vec3 p) {
  float d = 1e5;
${V.join(`
`)}
  return d - ${f(e)};
}`}var Z4=11.11,J=-80,S4=-62,hr={barrelR:17.5,barrelX:[-20,14],cupR:14,cupEnd:40,ringX:[14,21],ringApothem:16.6,taperX:[-24,-20],bossR:9.5,bossTop:23,nutApothem:9.2,nutTop:27,drain:{x:-10,y:-5,r:6,z:23}},vr={flat:{u0:-8,u1:27,w:7.2,y0:27.3,y1:29.7},riser:{a:[26.5,28.6],b:[39,43.6],w:6.2,t:1.25},grip:{u0:38,u1:101,w:9,y:44,t:2.8}},i8=7,M2={x:43,z:-4,r:8},N0={zc:.5,a:70.3,b:29.5,n:3,crown:105.5,domeX:3,domeZ:1.2,bottom:66,seam:81};function _4(H,r){let e=H/60,t=(r-N0.zc)/29;return N0.crown-N0.domeX*e*e-N0.domeZ*t*t}var S1=[-36.4,-Z4-.9,0],q={x:4,z:18,w:26,h:31,d:8,heading:188},fr=16,o8=(()=>{let H=q.heading*Math.PI/180,r=[Math.cos(H),Math.sin(H)];return{along:r,across:[-r[1],r[0]],mid:fr}})();function L7(H,r,e){let{along:t,across:C}=o8,V=r-fr;return[q.x+C[0]*H+t[0]*V,J+q.d/2+e,q.z+C[1]*H+t[1]*V]}var a7=[-8,12],A1=[400,360],r0=H2({target:[0,12,0],azimuth:32,elevation:24,distance:700,scale:1.28,at:[252,210]}),xl={lr:{w:1067,h:1067,cam:H2({target:[0,0,0],azimuth:.8,elevation:1.7,distance:1500,scale:3.38,at:[541.5,425.9],roll:-.4})},video:{w:1280,h:720,cam:H2({target:[0,0,0],azimuth:0,elevation:12,distance:900,scale:3.71,at:[655,518]})},semi:{w:1e3,h:1e3,cam:H2({target:[0,40,0],azimuth:31.7,elevation:24.2,distance:1500,scale:5.73,at:[517.5,473.9],roll:-3.4})},bottom:{w:667,h:667,cam:H2({target:[0,0,0],azimuth:180,elevation:-90,distance:1/0,scale:4.26,at:[334,300]})},top:{w:1e3,h:640,cam:H2({target:[0,0,0],azimuth:0,elevation:90,distance:1/0,scale:6,at:[500,330]})}};var l2=H=>o7(r0,H),w4=V8(r0,S1),xr=l2(S1),gr=l2([S1[0],J+.4,S1[2]]),I1={x:xr[0],y:xr[1],floor:gr[1],landX:gr[0]},a8=(()=>{let H=l2([S1[0]-5,J,S1[2]]),r=l2([S1[0]+5,J,S1[2]]),e=l2([S1[0],J,S1[2]-5]),t=l2([S1[0],J,S1[2]+5]);return Math.hypot(t[0]-e[0],t[1]-e[1])/Math.hypot(r[0]-H[0],r[1]-H[1])})();function k4(H,r,e=.3){let t=l2([H,J+e,r]);return[t[0],t[1]]}var Q2={cx:a7[0],cy:a7[1],rx:58,squash:1,seed:3,spread:12,dry:10,recede:4,from:[S1[0],S1[2]],project:(H,r)=>k4(H,r)},br=(()=>{let H=[[13,0],[15.5,18],[15.5,26],[3,q.h+4]],r=[];for(let[i,o]of H)for(let L of[-1,1])for(let a of[-q.d/2,q.d/2]){let n=l2(L7(L*i,o,a));r.push([n[0],n[1]])}r.sort((i,o)=>i[0]-o[0]||i[1]-o[1]);let e=(i,o,L)=>(o[0]-i[0])*(L[1]-i[1])-(o[1]-i[1])*(L[0]-i[0]),t=i=>{let o=[];for(let L of i){for(;o.length>=2&&e(o[o.length-2],o[o.length-1],L)<=0;)o.pop();o.push(L)}return o.slice(0,-1)},C=[...t(r),...t([...r].reverse())],V=0;return C.forEach((i,o)=>{let L=C[(o+1)%C.length];V+=i[0]*L[1]-L[0]*i[1]}),V>0&&C.reverse(),`M${C.map(([i,o])=>`${i.toFixed(2)} ${o.toFixed(2)}`).join(" L")}Z`})(),z0=(()=>{let H=[M2.x,_4(M2.x,M2.z)+.2,M2.z],r=l2(H),e=6.2,t=l2([H[0]+e,_4(H[0]+e,H[2])+.2,H[2]]),C=l2([H[0],_4(H[0],H[2]+e)+.2,H[2]+e]);return{cx:r[0],cy:r[1],a:[t[0]-r[0],t[1]-r[1]],b:[C[0]-r[0],C[1]-r[1]]}})(),G0=H=>H.toFixed(3),L8=H=>`matrix(${G0(z0.a[0]*H)} ${G0(z0.a[1]*H)} ${G0(z0.b[0]*H)} ${G0(z0.b[1]*H)} ${G0(z0.cx)} ${G0(z0.cy)})`,Ko={idle:["#eafff0","#3ddc7a"],opening:["#eafff0","#3ddc7a"],closing:["#fff8de","#ffc23d"],alarm:["#ffe9e6","#ff3b30"]},yr=k4(a7[0]-8,a7[1]-30);function Zr(H,r,e){let t=L=>`${r}-${L}`,C=L=>`url(#${t(L)})`,V=H.led==="off"||H.ledLevel<=0?void 0:Ko[H.led],i=Math.max(.25,H.ledLevel),o=`0 0 ${A1[0]} ${A1[1]}`;return x`<canvas class="vz-back"></canvas>
    <svg class="vz-mid ${H.dark?"vz-dark":""}" viewBox=${o} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs>${h4(r,H.dark)}</defs>
      ${v4(r,"vz-pd",{x:yr[0],y:yr[1],rx:26,ry:26*a8})}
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
            <circle r="1" transform=${L8(2.6)} fill=${C("halo")} />
            <circle r="1" transform=${L8(.95)} fill=${C("core")} />
            <circle class="vz-led-hot" r="1" transform=${L8(.7)} fill=${C("led")} />
          </g>`:g``}
      <ellipse class="vz-bead" cx=${I1.x} cy=${I1.y} rx="0" ry="0" fill=${C("bead")} />
      ${e?g``:g`<text x=${A1[0]/2} y=${A1[1]/2} text-anchor="middle" font-size="12" fill="currentColor" opacity="0.6">3D view needs WebGL</text>`}
    </svg>`}var Sr=`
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
`;var m5=2.3,Yo=C0([[-47,58,-23],[-49,53,-29.5],[-58,44,-32],[-71,26,-32],[-78,-6,-30],[-81,-44,-26],[-82.5,J+14,-20.5],[-84.5,J+6.5,-14.5],[-87.5,J+3.4,-10],[-92,J+m5+.25,-6],[-98,J+m5+.02,-2.5],[-120,J+m5,2],[-200,J+m5,8],[-340,J+m5,11],[-560,J+m5,12]],J+m5),c5=1.1,Xo=C0([...[[3.2,4],[6,3.95],[10,3.6],[14,2.95],[18,2.2],[22,1.6],[26,1.25],[30,1.1]].map(([H,r])=>L7(0,q.h+H,r-q.d/2)),[q.x-61,J+c5,q.z-4.5],[q.x-84,J+c5,q.z-2],[q.x-118,J+c5,q.z+3],[q.x-184,J+c5,q.z+9],[q.x-334,J+c5,q.z+15],[-640,J+c5,q.z+16]],J+c5),_r=(()=>{let H=[1/0,1/0,1/0],r=[-1/0,-1/0,-1/0];for(let e of[-q.w/2-3,q.w/2+3])for(let t of[-1,q.h+4.5])for(let C of[-q.d/2-.5,q.d/2+1]){let V=L7(e,t,C);for(let i=0;i<3;i++)H[i]=Math.min(H[i],V[i]),r[i]=Math.max(r[i],V[i])}return{c:H.map((e,t)=>(e+r[t])/2),h:H.map((e,t)=>(r[t]-e)/2)}})(),{along:wr,across:kr,mid:Jo}=o8,n7=.22,j2=N0,D=hr,L1=vr,H0=(()=>{let[H,r]=L1.riser.a,[e,t]=L1.riser.b,C=Math.hypot(e-H,t-r);return{cu:(H+e)/2,cy:(r+t)/2,ca:(e-H)/C,sa:(t-r)/C,hl:C/2}})(),eL=`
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
  float barrel = sdCyl(r, p.x - ${f((D.barrelX[0]+D.barrelX[1])/2)}, ${f(D.barrelR)}, ${f((D.barrelX[1]-D.barrelX[0])/2)}, 3.0);
  float taper = max(r - mix(${f(D.barrelR-1.5)}, ${f(D.cupR)}, clamp((${f(D.barrelX[0])} - p.x) / ${f(D.taperX[1]-D.taperX[0])}, 0.0, 1.0)), abs(p.x - ${f((D.taperX[0]+D.taperX[1])/2)}) - ${f((D.taperX[1]-D.taperX[0])/2+.6)});
  float ring = max(sdHex(p.yz, ${f(D.ringApothem)}) - 0.6, abs(p.x - ${f((D.ringX[0]+D.ringX[1])/2)}) - ${f((D.ringX[1]-D.ringX[0])/2)});
  // sweat cups, with a small bead at each mouth
  float cupL = sdCyl(r, p.x - ${f((D.taperX[0]-D.cupEnd)/2)}, ${f(D.cupR)}, ${f((D.cupEnd+D.taperX[0])/2)}, 1.0);
  float cupR = sdCyl(r, p.x - ${f((D.ringX[1]+D.cupEnd)/2)}, ${f(D.cupR)}, ${f((D.cupEnd-D.ringX[1])/2)}, 1.0);
  float body = smin(barrel, min(taper, cupL), 2.0);
  body = min(body, min(ring, cupR));
  // stem neck and hex packing nut
  float boss = sdCyl(length(p.xz), p.y - ${f(D.bossTop-6)}, ${f(D.bossR)}, 6.0, 1.4);
  body = smin(body, boss, 3.0);
  float nut = max(sdHex(p.xz, ${f(D.nutApothem)}) - 0.4, abs(p.y - ${f((D.bossTop+D.nutTop)/2)}) - ${f((D.nutTop-D.bossTop)/2)});
  body = min(body, nut);
  // drain cap on the front, low on the barrel
  vec2 dc = p.xy - vec2(${f(D.drain.x)}, ${f(D.drain.y)});
  float cap = sdCyl(length(dc), p.z - ${f(D.drain.z-5)}, ${f(D.drain.r)}, 5.0, 0.9);
  body = smin(body, cap, 1.4);
  vec2 res = vec2(body, M_BRASS);
  // solder fillets where the pipe enters the cups
  float solder = length(vec2(r - ${f(Z4+.3)}, ax - ${f(D.cupEnd+.15)})) - 1.0;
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
  float sleeveBot = uBare > 0.5 ? 36.0 : ${f(36+i8)};
  float sleeve = sdCyl(pr, q.y - 0.5 * (sleeveBot + 57.1), 12.6, 0.5 * (57.1 - sleeveBot), 0.9);
  // fork (grey Delrin, as on the LR): a U round the foot of the sleeve, rounded behind and open in
  // front, its two prongs reaching forward either side of the handle with a short tooth at each tip
  // (the underside, straight-on and parts shots). Installed, it rides on the handle FORK_LIFT higher
  // than it hangs in the product shots, which are rendered with uBare.
  vec3 qf0 = q - vec3(0.0, uBare > 0.5 ? 0.0 : ${f(i8)}, 0.0);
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
  float flatEnd = sdRBox(q - vec3(0.0, ${f((L1.flat.y0+L1.flat.y1)/2)}, ${f((L1.flat.u0+L1.flat.u1)/2)}), vec3(${f(L1.flat.w)}, ${f((L1.flat.y1-L1.flat.y0)/2)}, ${f((L1.flat.u1-L1.flat.u0)/2)}), 0.8);
  vec2 rl = vec2(q.z - ${f(H0.cu)}, q.y - ${f(H0.cy)});
  rl = vec2(${f(H0.ca)} * rl.x + ${f(H0.sa)} * rl.y, -${f(H0.sa)} * rl.x + ${f(H0.ca)} * rl.y);
  float ris = sdRBox(vec3(q.x, rl.y, rl.x), vec3(${f(L1.riser.w)}, ${f(L1.riser.t)}, ${f(H0.hl+1.2)}), 0.6);
  float metal = min(flatEnd, ris);
  float stem = sdCyl(pr, q.y - ${f((D.nutTop+L1.flat.y0)/2)}, 3.6, ${f((L1.flat.y0-D.nutTop)/2+.4)}, 0.3);
  float lnut = max(sdHex(q.xz, 5.0) - 0.3, abs(q.y - ${f(L1.flat.y1+1.75)}) - 1.75);
  metal = min(metal, min(stem, lnut));
  if (uBare > 0.5) return res;
  res = opU(res, vec2(metal, M_STEEL));
  float gl2 = sdRect(vec2(q.x, q.z - ${f((L1.grip.u0+L1.grip.u1)/2)}), vec2(${f(L1.grip.w)}, ${f((L1.grip.u1-L1.grip.u0)/2)}), 5.0);
  vec2 gw = vec2(gl2 + 2.4, abs(q.y - ${f(L1.grip.y)}) - ${f(L1.grip.t)} + 2.4);
  float grip = min(max(gw.x, gw.y), 0.0) + length(max(gw, 0.0)) - 2.4;
  res = opU(res, vec2(grip, M_GRIP));
  return res;
}

// ---- housing, legs and collar --------------------------------------------------------------------
/** Plan of the housing: a superellipse, squarer behind (where the legs come down) than in front. */
float sdPlan(vec2 q) {
  vec2 ab = vec2(${f(j2.a)}, ${f(j2.b)});
  float n = q.y < 0.0 ? 3.4 : ${f(j2.n)};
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
  vec2 q = vec2(p.x, p.z - ${f(j2.zc)});
  float dp = sdPlan(q);
  float top = ${f(j2.crown)} - ${f(j2.domeX)} * (q.x / 60.0) * (q.x / 60.0) - ${f(j2.domeZ)} * (q.y / 29.0) * (q.y / 29.0);
  // the underside is about 3 mm higher at the right end of the arch than the left (LR shot)
  float bot = ${f(j2.bottom)} + 0.6 + 1.5 * clamp(p.x / 30.0, -1.0, 1.0);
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
${I0("powerCable",Yo,m5)}
${I0("probeLead",Xo,c5)}
/**
 * The leak probe, lying flat. In its own frame x runs across its face, y along it from the feet to the
 * peak and z out of its face, which looks up.
 */
vec2 mapProbe(vec3 p) {
  vec3 q0 = p - vec3(${f(q.x)}, ${f(J+q.d/2)}, ${f(q.z)});
  vec3 q = vec3(dot(q0.xz, vec2(${f(kr[0])}, ${f(kr[1])})), dot(q0.xz, vec2(${f(wr[0])}, ${f(wr[1])})) + ${f(Jo)}, q0.y);
  float ux = abs(q.x);
  float wz = abs(q.z);
  // outline of the tab: square sides, a low roof up to the peak, two feet with a notch between them
  float outline = max(max(ux - ${f(q.w/2)}, (q.y + 0.54 * ux - ${f(q.h)}) * 0.88), -q.y);
  outline = max(outline, -max(ux - 7.5, (q.y + 0.47 * ux - 6.0) * 0.905));
  // its faces: flat below a shallow V across them, bevelled back above it toward the peak
  float faces = max(wz - ${f(q.d/2)}, (wz + ${f(n7)} * q.y - ${f(n7*.35)} * ux - ${f(q.d/2+n7*17.7)}) * ${f(1/Math.hypot(1,n7,n7*.35))});
  float d = rinter(outline, faces, 0.8);
  // a mounting ear at each shoulder: a short tube through the tab
  vec2 ec = vec2(ux - 11.0, q.y - 22.0);
  d = smin(d, sdCyl(length(ec), q.z, 4.0, ${f(q.d/2)}, 0.7), 1.2);
  d = max(d, 1.8 - length(ec));
  // strain relief at the peak, with a ring round its top
  float rr = length(q.xz);
  d = smin(d, sdCyl(rr, q.y - ${f(q.h+.8)}, 2.3, 2.6, 0.5), 1.0);
  d = min(d, sdCyl(rr, q.y - ${f(q.h+2.6)}, 2.8, 0.45, 0.3));
  vec2 res = vec2(d, M_PROBE);
  // the two pins: metal strips showing in a window on the face, and their ends in the notch between the feet
  float strips = sdRBox(vec3(ux - 1.8, q.y - 10.5, q.z - ${f(q.d/2-.1)}), vec3(0.75, 3.6, 0.4), 0.2);
  float pins = sdRBox(vec3(ux - 1.8, q.y - 3.3, q.z), vec3(0.7, 2.6, 0.45), 0.2);
  return opU(res, vec2(min(strips, pins), M_CONTACT));
}

vec2 mapObj(vec3 p) {
  vec2 res = vec2(max(length(p.yz) - ${f(Z4)}, abs(p.x) - 900.0), M_COPPER);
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
  if (sdBox(p - ${Z1(_r.c)}, ${Z1(_r.h)}) < res.x) res = opU(res, mapProbe(p));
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
      float sg = 1.0 - smoothstep(0.18, 0.55, abs(p.y - ${f(j2.seam)}));
      mt.alb *= 1.0 - 0.55 * sg * step(abs(n.y), 0.85);
      aoK *= 1.0 - 0.35 * sg;
      if (n.y > 0.8) {
        vec2 lp = vec2(p.x + 41.0, -(p.z + 5.0));
        float lg = sdLogo(lp);
        float cov = 1.0 - smoothstep(-0.25, 0.25, lg);
        mt.alb = mix(mt.alb, vec3(0.42, 0.43, 0.45), cov * 0.85);
        vec2 bp = p.xz - vec2(${f(M2.x)}, ${f(M2.z)});
        float br = length(bp);
        float ring = 1.0 - smoothstep(0.12, 0.45, abs(br - ${f(M2.r)}));
        mt.alb *= 1.0 - 0.16 * ring;
        float inside = 1.0 - smoothstep(${f(M2.r-.4)}, ${f(M2.r)}, br);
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
    float machined = step(${f(D.ringX[1])}, abs(p.x)) + step(${f(D.bossTop)}, p.y);
    mt.rough = mix(mt.rough, 0.24, clamp(machined, 0.0, 1.0));
    n = normalize(n + 0.06 * (vec3(vnoise3(p * 4.0), vnoise3(p * 4.0 + 7.0), vnoise3(p * 4.0 + 13.0)) - 0.5));
    frostable = 1.0;
    wetK = 1.0;
  } else if (m == M_COPPER) {
    mt.metal = 1.0;
    float ox = fbm2(vec2(p.x * 0.018, atan(p.y, p.z) * 0.9));
    float streak = vnoise(vec2(p.x * 0.004, atan(p.y, p.z) * 9.0));
    float nearJoint = 1.0 - smoothstep(${f(D.cupEnd+1)}, ${f(D.cupEnd+9)}, abs(p.x));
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
    float dj = length(vec2(p.x - ${f(S1[0])}, max(p.y - ${f(S1[1]+3)}, 0.0)));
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
  float tF = rd.y < 0.0 ? (${f(J)} - ro.y) / rd.y : 1e9;
  float tW = rd.z < 0.0 ? (${f(S4)} - ro.z) / rd.z : 1e9;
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
  float corner = isFloor > 0.5 ? p.z - ${f(S4)} : p.y - ${f(J)};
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
        float tw2 = r.z < 0.0 ? (${f(S4)} - p.z) / r.z : 1e9;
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
`,tL=`
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`,CL=["uOrigin","uStep","uH","uEye","uRight","uUp","uBack","uFocal","uScale","uCenter","uAngle","uFrost","uWet","uDark","uLayer","uWater","uTint","uBare"],b2,$r=!1,n8=new Set;function Pr(H){return n8.add(H),()=>n8.delete(H)}function Or(H,r,e){let t=H.createShader(r);if(H.shaderSource(t,e),H.compileShader(t),!H.getShaderParameter(t,H.COMPILE_STATUS)&&!H.isContextLost()){let C=H.getShaderInfoLog(t);throw new Error(`zooz shader: ${C}`)}return t}function Tr(H){let r=H.getContext("webgl",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,preserveDrawingBuffer:!1,powerPreference:"default"});if(!r)return;let e=r.createProgram();if(r.attachShader(e,Or(r,r.VERTEX_SHADER,tL)),r.attachShader(e,Or(r,r.FRAGMENT_SHADER,eL)),r.bindAttribLocation(e,0,"aPos"),r.linkProgram(e),!r.getProgramParameter(e,r.LINK_STATUS)&&!r.isContextLost())throw new Error(`zooz shader link: ${r.getProgramInfoLog(e)}`);r.useProgram(e);let t=r.createBuffer();r.bindBuffer(r.ARRAY_BUFFER,t),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),r.STATIC_DRAW),r.enableVertexAttribArray(0),r.vertexAttribPointer(0,2,r.FLOAT,!1,0,0);let C={};for(let V of CL)C[V]=r.getUniformLocation(e,V);return{gl:r,canvas:H,prog:e,u:C}}function Rr(){if(b2||$r)return b2;if(typeof document>"u")return;let H=document.createElement("canvas");H.width=64,H.height=64;try{b2=Tr(H)}catch(r){console.warn(r),b2=void 0}if(!b2){$r=!0;return}return H.addEventListener("webglcontextlost",r=>{r.preventDefault(),b2=void 0}),H.addEventListener("webglcontextrestored",()=>{try{b2=Tr(H)}catch{b2=void 0}if(b2)for(let r of n8)r()}),b2}function $4(){return!!Rr()}function O4(H,r,e,t,C,V,i,o=[1,.55,.45],L=!0){let a=Rr();if(!a)return!1;let{gl:n,canvas:s,u:M}=a;if(n.isContextLost())return!1;let l=Math.max(1,Math.round(t.w*C)),d=Math.max(1,Math.round(t.h*C));return(s.width<l||s.height<d)&&(s.width=Math.max(s.width,l),s.height=Math.max(s.height,d)),n.viewport(0,0,l,d),n.disable(n.SCISSOR_TEST),n.uniform2f(M.uOrigin,t.x,t.y),n.uniform2f(M.uStep,t.w/l,t.h/d),n.uniform1f(M.uH,d),n.uniform3fv(M.uEye,H.eye),n.uniform3fv(M.uRight,H.right),n.uniform3fv(M.uUp,H.up),n.uniform3fv(M.uBack,H.back),n.uniform1f(M.uFocal,H.focal),n.uniform1f(M.uScale,H.scale),n.uniform2f(M.uCenter,H.cx,H.cy),n.uniform1f(M.uAngle,r.angle*Math.PI/180),n.uniform1f(M.uFrost,r.frost),n.uniform1f(M.uWet,r.wet),n.uniform1f(M.uDark,r.dark?1:0),n.uniform1f(M.uLayer,e==="backdrop"||e==="water"?0:e==="objects"?1:2),n.uniform1f(M.uWater,e==="water"?1:0),n.uniform3fv(M.uTint,o),n.uniform1f(M.uBare,r.bare?1:0),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.drawArrays(n.TRIANGLES,0,3),V.save(),V.imageSmoothingEnabled=!0,V.imageSmoothingQuality="high",L&&V.clearRect(i.x,i.y,i.w,i.h),V.drawImage(s,0,s.height-d,l,d,i.x,i.y,i.w,i.h),V.restore(),!0}var Br=(()=>{let H=[],r=[],e=Q2.rx*1.4;for(let[o,L]of[[Q2.cx,Q2.cy],Q2.from??[Q2.cx,Q2.cy]])for(let a=0;a<24;a++){let n=a/24*Math.PI*2,s=k4(o+Math.cos(n)*e,L+Math.sin(n)*e);H.push(s[0]),r.push(s[1])}let t=Math.max(0,Math.floor(Math.min(...H))-2),C=Math.max(0,Math.floor(Math.min(...r))-2),V=Math.min(A1[0],Math.ceil(Math.max(...H))+2),i=Math.min(A1[1],Math.ceil(Math.max(...r))+2);return{x:t,y:C,w:V-t,h:i-C}})(),T4=H=>H.getContext("2d"),P4=class{constructor(r){this.root=r;this.dry=document.createElement("canvas");this.wet=document.createElement("canvas");this.keys={back:"",wet:"",obj:""};this.slow=!1}reset(){this.keys={back:"",wet:"",obj:""}}canvases(){let r=this.root.querySelector("canvas.vz-back"),e=this.root.querySelector("canvas.vz-obj");return r&&e?[r,e]:void 0}density(r){let e=r.clientWidth;if(!e)return 0;let t=typeof window<"u"?Math.min(2.5,window.devicePixelRatio||1):1;return Math.max(.5,Math.min(3,e*t/A1[0]))}paint(r,e,t){if(!$4())return!1;let C=this.canvases();if(!C)return!0;let[V,i]=C,o=this.density(i);if(!o)return!0;let L=Math.round(A1[0]*o),a=Math.round(A1[1]*o);(i.width!==L||i.height!==a)&&(i.width=V.width=L,i.height=V.height=a,this.reset());let n=t==="final",s=Math.round(r.angle*10)/10,M=!1,l=`${L}|${r.dark}|${s}|${t}`;if(l!==this.keys.back){let m=o*(n?.65:.4);this.dry.width=Math.max(1,Math.round(A1[0]*m)),this.dry.height=Math.max(1,Math.round(A1[1]*m));let A=T4(this.dry);if(!A)return!0;O4(r0,r,"backdrop",{x:0,y:0,w:A1[0],h:A1[1]},m,A,{x:0,y:0,w:this.dry.width,h:this.dry.height}),this.keys.back=l,this.keys.wet="",M=!0}if(e.wet&&this.keys.wet!==l){let m=Br,A=o*(n?.75:.45);this.wet.width=Math.max(1,Math.round(m.w*A)),this.wet.height=Math.max(1,Math.round(m.h*A));let v=T4(this.wet);v&&O4(r0,r,"water",m,A,v,{x:0,y:0,w:this.wet.width,h:this.wet.height}),this.keys.wet=l,M=!0}M&&this.composite(e);let d=`${L}|${r.dark}|${s}|${r.frost.toFixed(2)}|${r.wet.toFixed(2)}|${t}`;if(d!==this.keys.obj){let m=T4(i);if(!m)return!0;let A=n&&!this.slow?Math.min(2,Math.sqrt(24e5/(L*a))):Math.min(1,1.6/o),v=performance.now();O4(r0,r,"objects",{x:0,y:0,w:A1[0],h:A1[1]},o*A,m,{x:0,y:0,w:L,h:a}),n&&performance.now()-v>400&&(this.slow=!0),this.keys.obj=d}return!0}composite(r){let e=this.canvases();if(!e||!this.keys.back)return;let[t]=e,C=T4(t);if(!C||(C.setTransform(1,0,0,1,0,0),C.imageSmoothingEnabled=!0,C.imageSmoothingQuality="high",C.clearRect(0,0,t.width,t.height),C.drawImage(this.dry,0,0,t.width,t.height),!r.wet||!this.keys.wet||typeof Path2D>"u"))return;let V=t.width/A1[0],i=Br;C.save(),C.setTransform(V,0,0,V,0,0),C.clip(new Path2D(r.outline())),C.setTransform(1,0,0,1,0,0),C.drawImage(this.wet,0,0,this.wet.width,this.wet.height,i.x*V,i.y*V,i.w*V,i.h*V),C.restore()}};var R4=6;function Fr(H={}){let r="demo_zooz_zac36",e="main_water_valve",t={sw:`switch.${e}`,open:`binary_sensor.${e}_on_open`,leak:`binary_sensor.${e}_water_leak_detected`,temp:`sensor.${e}_air_temperature`,over:`binary_sensor.${e}_overheat_detected`,under:`binary_sensor.${e}_underheat_detected`,jam:`binary_sensor.${e}_valve_jammed`,mains:`binary_sensor.${e}_ac_mains_re_connected`,mainsLost:`binary_sensor.${e}_ac_mains_disconnected`,batLow:`binary_sensor.${e}_back_up_battery_is_low`,batGone:`binary_sensor.${e}_back_up_battery_disconnected`,bat:`sensor.${e}_battery_level`,invert:`select.${e}_invert_water_valve_report`,autoClose:`select.${e}_allow_valve_control_water_leak_detected`,led:`number.${e}_led_brightness_level`},C=!!H.battery,V=c=>`Main Water Valve ${c}`,i={entity_category:"diagnostic"},o={entity_category:"config"},L=["Disable","Enable"],a=[{entity_id:t.sw,state:"on",attributes:{friendly_name:"Main Water Valve"}},{entity_id:t.open,state:"on",attributes:{friendly_name:V("On / Open")}},{entity_id:t.leak,state:"off",attributes:{friendly_name:V("Water leak detected"),device_class:"moisture"}},{entity_id:t.temp,state:"61.4",attributes:{friendly_name:V("Air temperature"),device_class:"temperature",state_class:"measurement",unit_of_measurement:"\xB0F"}},{entity_id:t.over,state:"off",attributes:{friendly_name:V("Overheat detected"),device_class:"heat"},reg:i},{entity_id:t.under,state:"off",attributes:{friendly_name:V("Underheat detected"),device_class:"heat"},reg:i},{entity_id:t.jam,state:"off",attributes:{friendly_name:V("Valve jammed"),device_class:"problem"},reg:i},{entity_id:t.mains,state:"on",attributes:{friendly_name:V("AC mains re-connected"),device_class:"plug"},reg:i},{entity_id:t.mainsLost,state:"off",attributes:{friendly_name:V("AC mains disconnected")},reg:i},{entity_id:`binary_sensor.${e}_power_has_been_applied`,state:"off",attributes:{friendly_name:V("Power has been applied")},reg:i},{entity_id:t.batLow,state:"off",attributes:{friendly_name:V("Back-up battery is low")},reg:i},{entity_id:t.batGone,state:C?"off":"on",attributes:{friendly_name:V("Back-up battery disconnected")},reg:i},{entity_id:t.bat,state:C?"100":"0",attributes:{friendly_name:V("Battery level"),device_class:"battery",state_class:"measurement",unit_of_measurement:"%"},reg:i},{entity_id:`binary_sensor.${e}_low_battery_level`,state:"off",attributes:{friendly_name:V("Low battery level"),device_class:"battery"},reg:i},{entity_id:`button.${e}_identify`,state:"unknown",attributes:{friendly_name:V("Identify")},reg:o},{entity_id:`button.${e}_ping`,state:"unknown",attributes:{friendly_name:V("Ping")},reg:{...o,translation_key:"ping"}},{entity_id:`sensor.${e}_node_status`,state:"alive",attributes:{friendly_name:V("Node status"),device_class:"enum",options:["alive","dead","unknown","asleep","awake"]},reg:{...i,translation_key:"node_status"}},{entity_id:`update.${e}_firmware`,state:"off",attributes:{friendly_name:V("Firmware"),installed_version:"2.10.0",latest_version:"2.10.0"},reg:o},{entity_id:t.invert,state:"Disable",attributes:{friendly_name:V("Invert Water Valve Report"),options:L},reg:o},{entity_id:t.autoClose,state:"Enable",attributes:{friendly_name:V("Allow Valve Control - Water Leak Detected"),options:L},reg:o},{entity_id:t.led,state:"80",attributes:{friendly_name:V("LED Brightness Level"),min:0,max:99,step:1,mode:"slider",unit_of_measurement:"%"},reg:o}],n=0,s,M=H.leaks===!1?1/0:24,l=1/0,d=1/0,m=(c,y)=>c.get(y)?.state,A=c=>m(c,t.invert)==="Enable",v=c=>m(c,t.open)==="on",u=(c,y)=>{c.set(t.sw,y!==A(c)?"on":"off"),c.set(t.open,y?"on":"off")},h=c=>m(c,t.leak)==="on"&&m(c,t.autoClose)!=="Disable",p=(c,y)=>{if(s?.open===y)return;if(!s&&v(c)===y){u(c,y);return}let Z=s?R4-Math.max(0,s.at-n):R4;s={open:y,at:n+Math.max(.5,Z)}};return{platform:"zwave_js",device:K(r,"Zooz","ZAC36","Titan Water Valve Actuator",{name_by_user:"Main Water Valve",sw_version:"2.10.0"}),entities:a,service(c,y,Z,S){let w=S.entity_id;if(w===t.sw&&y==="switch"){if(h(c))return!0;let k=Z==="turn_on"?!0:Z==="turn_off"?!1:m(c,t.sw)!=="on";return p(c,k!==A(c)),!0}if(y==="select"&&Z==="select_option"){let k=String(S.option);return c.set(w,k),w===t.invert&&u(c,v(c)),!0}return y==="number"&&Z==="set_value"?(c.set(w,String(Math.round(Number(S.value)))),!0):y==="button"&&Z==="press"?(c.set(w,new Date().toISOString()),!0):!1},tick(c,y){n+=y;let Z=61.4+1.6*Math.sin(n/420*Math.PI*2)+.35*Math.sin(n/37),S=Number(m(c,t.temp));(!Number.isFinite(S)||Math.abs(S-Z)>=.1)&&c.set(t.temp,Z.toFixed(1)),s&&n>=s.at&&(u(c,s.open),s=void 0),n>=M&&(M=1/0,c.set(t.leak,"on"),m(c,t.autoClose)!=="Disable"&&p(c,!1),l=n+34),n>=l&&(l=1/0,c.set(t.leak,"off"),d=n+14),n>=d&&(d=1/0,(!v(c)||s?.open===!1)&&p(c,!0),M=n+150)}}}var Dr=32,rL=104,Er=20,s8=9810*w4,HL=4,VL=8,Ir=(H,r,e)=>H<r?Math.min(r,H+e):Math.max(r,H-e),Gr=H=>`${H.objectId} ${String(H.reg?.name??H.state?.attributes.friendly_name??"").toLowerCase().replace(/[^a-z0-9]+/g,"_")}`,Y1=H=>r=>H.test(Gr(r)),Nr=H=>H.manufacturer.includes("zooz")&&/zac36|titan/.test(H.model);function zr(H,r){let e=(r-H.t0)/1e3;if(e<=0||H.dur<=0)return e<=0?H.from:H.to;if(e>=H.dur)return H.to;let t=Math.min(.25,H.dur/2),C=1/(H.dur-t),V;return e<t?V=.5*C*e*e/t:e>H.dur-t?V=1-.5*C*(H.dur-e)**2/t:V=.5*C*t+C*(e-t),H.from+(H.to-H.from)*V}var s7=class extends C1{constructor(){super(...arguments);this.primaryRole="valve";this.viewBox=A1;this.defaultName="Zooz Titan Valve Actuator";this.roleSpecs={valve:{domains:["valve","switch"],deviceClasses:["water"],patterns:[/valve|titan|water|zac36/],filter:e=>!e.reg?.entity_category,anyOfDomain:!0},position:{domains:["binary_sensor"],patterns:[/_on_open(_\d+)?$/],names:[/on\s*\/\s*open/i],filter:Y1(/on_open|valve_operation|valve_position/)},leak:{domains:["binary_sensor"],deviceClasses:["moisture"],patterns:[/water_leak/],filter:e=>e.state?.attributes.device_class==="moisture"||Y1(/leak/)(e)},temperature:{domains:["sensor"],deviceClasses:["temperature"],patterns:[/air_temperature$/],filter:e=>!/battery/.test(e.objectId)},freeze:{domains:["binary_sensor"],deviceClasses:["heat","cold"],patterns:[/underheat/],filter:Y1(/underheat|freez/)},overheat:{domains:["binary_sensor"],deviceClasses:["heat"],patterns:[/overheat/],filter:Y1(/overheat/)},jammed:{domains:["binary_sensor"],deviceClasses:["problem"],patterns:[/valve_jammed$/],filter:Y1(/jam/)},mains:{domains:["binary_sensor"],deviceClasses:["plug","power"],patterns:[/ac_mains_re_connected$/],filter:Y1(/mains_re_?connected|mains_connected/)},mains_lost:{domains:["binary_sensor"],patterns:[/ac_mains_disconnected$/],filter:Y1(/mains_disconnected/)},battery:{domains:["sensor"],deviceClasses:["battery"],units:["%"],patterns:[/battery_level$/],filter:Y1(/battery/)},battery_low:{domains:["binary_sensor"],patterns:[/back_up_battery_is_low$/],filter:Y1(/back_?up_battery_is_low|backup_battery_low/)},battery_missing:{domains:["binary_sensor"],patterns:[/back_up_battery_disconnected$/],filter:Y1(/back_?up_battery_disconnected/)},led:{domains:["number"],patterns:[/led_brightness/],names:[/led brightness/i],filter:Y1(/led/)},invert_report:{domains:["select","switch"],patterns:[/invert_water_valve_report$/],filter:Y1(/invert/)},leak_close:{domains:["select","switch"],patterns:[/allow_valve_control_water_leak_detected$/],filter:e=>Y1(/allow_valve_control_water_leak/)(e)&&!/freeze/.test(Gr(e))}};this.leakCleared=!1;this.puddle=new B0(Q2);this.puddleReady=!1;this.frostShown=0;this.wetShown=0;this.drip={phase:0,interval:1.2,left:0,t:0};this.impacts=[]}static getConfigElement(){return document.createElement("zooz-zac36-card-editor")}static getStubConfig(e){return b1(e,["zwave_js"],Nr)}demoFixture(){return Fr()}defaultDevice(e){return q1(e,["zwave_js"],Nr)[0]}afterResolve(e){let t=this.roles.valve;if(this._config?.entities?.valve||!t?.startsWith("switch.")||!this.deviceId)return;let C=Object.values(e.entities??{}).find(V=>V.device_id===this.deviceId&&V.entity_id.startsWith("valve.")&&e.states[V.entity_id]);C&&(this.roles.valve=C.entity_id)}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.intentTimer),clearTimeout(this.finalTimer),this.unRestore?.(),this.unRestore=void 0,this.ro?.disconnect(),this.ro=void 0,this.stage=void 0}valveDomain(){return!!this.eid("valve")?.startsWith("valve.")}switchOnIsOpen(){let e=this._config?.invert;if(e===!0||e==="on")return!1;if(e===!1||e==="off")return!0;let t=this.ent("invert_report");if(V1(t)){let C=t.state.toLowerCase();if(["enable","enabled","on","1"].includes(C))return!1;if(["disable","disabled","off","0"].includes(C))return!0}return this.polarity??!0}reportedOpen(){let e=this.ent("position");if(V1(e))return e.state==="on";let t=this.ent("valve");if(V1(t)){if(this.valveDomain())return t.state==="open"||t.state==="closing"?!0:t.state==="closed"||t.state==="opening"?!1:void 0;if(t.state==="on"||t.state==="off")return t.state==="on"===this.switchOnIsOpen()}}targetOpen(){let e=this.ent("valve"),t=this.reportedOpen();if(this.valveDomain()&&(e?.state==="opening"||e?.state==="closing")&&(t=e.state==="opening"),!this.valveDomain()&&e?.state==="unknown"&&this.lastSwitch&&Date.now()-Date.parse(e.last_changed)<2e4){let V=this.ent("position");V1(V)&&(t=V.state!=="on")}let C=this.intent;if(C)if(Date.now()>C.until||t===C.open)this.intent=void 0;else return C.open;return t}online(){return this.has("valve")||this.has("position")}moving(){let e=this.motion;return e?e.to>e.from?"opening":"closing":void 0}leakOn(){return this.isTrue("leak")}autoClose(){let e=this.ent("leak_close");if(V1(e))return!["disable","disabled","off","0"].includes(e.state.toLowerCase())}alarmLatched(){return this.leakOn()&&this.autoClose()!==!1}tempUnit(){return this.attr("temperature","unit_of_measurement")??this.h?.config.unit_system.temperature??"\xB0F"}fromF(e){return this.tempUnit()==="\xB0C"?(e-32)/1.8:e}temperature(){return this.num("temperature")}freezing(){if(this.ent("freeze")&&this.has("freeze"))return this.isTrue("freeze");let e=this.temperature();return e!==void 0&&e<=this.fromF(Dr)}warnTemp(){let e=this._config?.freeze_temp,t=e==null||e===""?NaN:Number(e);return Number.isFinite(t)?t:void 0}nearFreezing(){let e=this.warnTemp(),t=this.temperature();return e!==void 0&&t!==void 0&&t<=e&&!this.freezing()}overheated(){if(this.ent("overheat")&&this.has("overheat"))return this.isTrue("overheat");let e=this.temperature();return e!==void 0&&e>=this.fromF(rL)}onMains(){if(this.has("mains"))return this.isTrue("mains");if(this.has("mains_lost"))return!this.isTrue("mains_lost");if(!(!this.ent("mains")&&!this.ent("mains_lost")))return this.online()?!0:void 0}backup(){let e=this.num("battery");return this.isTrue("battery_missing")?{state:"none"}:this.isTrue("battery_low")?{state:"low",level:e}:e!==void 0&&e>0?{state:"ok",level:e}:{state:e===0?"none":"unknown"}}ledLevel(){let e=this.pending("led",this.num("led"));return e===void 0?.8:Math.max(0,Math.min(99,Number(e)))/100}ledMode(){return this.online()?this.leakOn()?"alarm":this.moving()??"idle":"off"}willUpdate(e){super.willUpdate(e);let t=Date.now(),C=this.ent("valve");C&&(C.state==="on"||C.state==="off")&&(this.lastSwitch=C.state),this.learnPolarity(t);let V=this.leakOn();V&&this.prevLeak===!1&&this.autoClose()!==!1&&this.reportedOpen()===!0&&this.trust(!1),!V&&this.prevLeak===!0&&this.reportedOpen()===!1&&(this.leakCleared=!0),(V||this.reportedOpen()===!0)&&(this.leakCleared=!1),this.ent("leak")&&(this.prevLeak=V),this.syncMotion(t)}learnPolarity(e){let t=this.ent("valve"),C=this.ent("position");if(!t||!C||this.valveDomain()||this.motion||!["on","off"].includes(t.state)||!["on","off"].includes(C.state))return;let V=i=>e-Date.parse(i.last_changed)>2e4;V(t)&&V(C)&&(this.polarity=t.state==="on"==(C.state==="on"))}trust(e){this.intent={open:e,until:Date.now()+Er*1e3},clearTimeout(this.intentTimer),this.intentTimer=setTimeout(()=>this.bump(),Er*1e3+60)}currentAngle(e){return this.motion?zr(this.motion,e):this.angle}syncMotion(e){let t=this.targetOpen();if(t===void 0)return;let C=t?90:0,V=this.currentAngle(e);if(V===void 0||!this.animationsEnabled){this.angle=C,this.motion=void 0;return}(this.motion?this.motion.to:V)!==C&&(this.motion={from:V,to:C,t0:e,dur:Math.abs(C-V)/90*R4}),this.angle=V}isOn(){return this.targetOpen()===!0}hasPower(){return!1}statusText(){if(!this.ent("valve"))return"Not found";if(!this.online())return"Offline";let e=this.temperature(),t=this.tempUnit(),C=this.targetOpen(),V=this.moving(),i=[];return this.leakOn()?(i.push("Water leak detected"),i.push(V==="closing"?"closing the valve":C===!1?"valve closed":"valve still open")):this.isTrue("jammed")?i.push("Valve jammed"):V?i.push(V==="opening"?"Opening\u2026":"Closing\u2026"):i.push(C===void 0?"Position unknown":C?"Open \xB7 water on":"Closed \xB7 water off"),this.freezing()?i.push(`freeze alarm${e!==void 0?` ${this.fmt(e,1)} ${t}`:""}`):this.nearFreezing()?i.push(`near freezing ${this.fmt(e,1)} ${t}`):this.overheated()&&i.push(`overheat alarm${e!==void 0?` ${this.fmt(e,1)} ${t}`:""}`),this.onMains()===!1&&i.push("on backup battery"),i.join(" \xB7 ")}sinceText(){let e=this.ent("position")??this.ent("valve"),t=e?Date.parse(e.last_changed):NaN;if(!Number.isFinite(t))return;let C=new Date(t),V=this.h?.locale?.language||void 0;try{let i=C.toDateString()===new Date().toDateString();return`since ${new Intl.DateTimeFormat(V,i?{hour:"numeric",minute:"2-digit"}:{month:"short",day:"numeric"}).format(C)}`}catch{return}}renderOverlay(){if(!this.ent("valve"))return b;let e=this.targetOpen(),t=this.moving(),C=this.online()?t?t==="opening"?"Opening":"Closing":e===void 0?"\u2014":e?"Open":"Closed":"Offline",V=!this.online()||e===void 0?"Water valve":t?"Turning the valve":e?"Water on":"Water off",i=t||!this.online()?void 0:this.sinceText();return x`<div class="hero left">
      <div class="big">${C}</div>
      <div class="cap">${V}</div>
      ${i?x`<div class="cap2">${i}</div>`:b}
    </div>`}alerts(){let e=[];if(!this.online())return e;let t=this.targetOpen(),C=this.tempUnit(),V=this.temperature();if(this.leakOn()){let o=this.autoClose(),L=t===!1?`Water leak at the probe. The valve ${this.moving()==="closing"?"is closing":"closed"}${o===!1?"":" automatically"} and stays shut until the alarm is reset at the valve.`:o===!1?"Water leak at the probe, and leak shut-off (setting 51) is disabled. Close the valve.":"Water leak at the probe. The valve should be closing; check it if it does not.";e.push({icon:D2,text:L,tone:"error"})}else t===!1&&this.leakCleared&&e.push({icon:$1,text:"The probe is dry again. If the valve will not open, hold its button until it beeps twice to reset the leak alarm.",tone:"info"});this.isTrue("jammed")&&e.push({icon:d1,text:"The valve jammed: the motor stalled before reaching its stop. Check that the handle turns freely and the clamps are tight.",tone:"error"}),this.freezing()?e.push({icon:z7,text:`Freeze alarm${V!==void 0?`: ${this.fmt(V,1)} ${C} at the valve`:""}. Insulate or heat the pipe before it bursts.`,tone:"error"}):this.nearFreezing()?e.push({icon:z7,text:`Near freezing: ${this.fmt(V,1)} ${C} at the valve (warning at ${this.fmt(this.warnTemp())} ${C}). Insulate or heat the pipe before it freezes.`,tone:"warn"}):this.overheated()&&e.push({icon:O9,text:`Overheat alarm${V!==void 0?`: ${this.fmt(V,1)} ${C} at the valve`:""}.`,tone:"warn"});let i=this.backup();return this.onMains()===!1?e.push({icon:B2,text:i.state==="none"?"Mains power is out and no backup battery is fitted.":`Mains power is out: running on the ZAC92 backup battery${i.level!==void 0?` (${this.fmt(i.level)} %)`:""}. It closes the valve if the battery runs low.`,tone:"warn"}):i.state==="low"&&e.push({icon:B2,text:"The backup battery is low. Recharge or replace the ZAC92.",tone:"warn"}),e}stats(){let e=[],t=this.ent("temperature");if(t){let i=this.freezing(),o=this.nearFreezing(),L=this.overheated(),a=this.warnTemp();e.push({key:"temp",icon:z1,label:"Temp",value:this.fmt(this.temperature(),1),unit:this.tempUnit(),sub:i?"Freeze alarm":o?"Near freezing":L?"Overheat alarm":a!==void 0?`Warn at ${this.fmt(a)}\xB0`:`Freeze at ${this.fmt(this.fromF(Dr))}\xB0`,tone:i?"error":o||L?"warn":void 0,entity:t.entity_id})}if(this.ent("leak")){let i=this.leakOn(),o=this.autoClose();e.push({key:"leak",icon:D2,label:"Leak",value:this.has("leak")?i?"Wet":"Dry":"\u2014",sub:o===!1?"Shut-off off":"Shut-off on",tone:i?"error":this.has("leak")?"good":void 0,entity:this.eid("leak")})}let C=this.onMains(),V=this.backup();return(this.ent("mains")||this.ent("mains_lost")||this.ent("battery")||this.ent("battery_missing"))&&e.push({key:"power",icon:B2,label:"Power",value:C===!1?"Battery":C?"Mains":"\u2014",sub:V.state==="none"?"No backup":V.state==="low"?"Backup low":V.level!==void 0?`Backup ${this.fmt(V.level)} %`:void 0,tone:C===!1||V.state==="low"?"warn":void 0,entity:this.eid("mains")??this.eid("battery")}),e}view(){return{led:this.ledMode(),ledLevel:this.ledLevel(),dark:this.dark}}renderStage(){return Zr(this.view(),this.uid,$4())}frostTarget(){return this.online()&&this.freezing()?1:0}wetTarget(){return this.dripping()?1:0}busy(){return!!this.motion||this.frostShown!==this.frostTarget()||this.wetShown!==this.wetTarget()}paint(e){if(!this.stage)return;let t=this.targetOpen();this.stage.paint({angle:this.currentAngle(Date.now())??(t?90:0),frost:this.frostShown,wet:this.wetShown,dark:this.dark},this.puddle,e),e==="draft"&&(clearTimeout(this.finalTimer),this.finalTimer=setTimeout(()=>{this.busy()||this.paint("final")},160))}updated(e){if(super.updated(e),!this.stage){this.stage=new P4(this.renderRoot),this.unRestore=Pr(()=>{this.stage?.reset(),this.paint("final")});let C=this.renderRoot.querySelector("canvas.vz-obj");C&&typeof ResizeObserver<"u"&&(this.ro=new ResizeObserver(()=>this.paint(this.busy()?"draft":"final")),this.ro.observe(C))}let t=this.leakOn();(!this.puddleReady||!this.animationsEnabled)&&(this.puddle.settle(t),t&&!this.dripping()&&(this.puddle.level=.62),this.frostShown=this.frostTarget(),this.wetShown=this.wetTarget(),this.puddleReady=!0),this.animationsEnabled||this.setBead(this.dripping()?.6:-1),F0(this.renderRoot,"vz-pd",this.puddle,.5),this.paint(this.busy()&&this.animationsEnabled?"draft":"final")}dripping(){return this.leakOn()&&((this.currentAngle(Date.now())??0)>12||this.drip.left>0)}puddleBusy(){let e=this.puddle.level;return this.leakOn()?this.dripping()||e<.45:e>0}wantsAnimation(){return this.busy()||this.dripping()||this.drip.phase>.01||this.impacts.length>0||this.puddleBusy()}onFrame(e){let t=Date.now(),C=!1;if(this.motion){let n=t>=this.motion.t0+this.motion.dur*1e3;this.angle=n?this.motion.to:zr(this.motion,t),n&&(this.motion=void 0,this.bump()),C=!0}let V=this.frostTarget();this.frostShown!==V&&(this.frostShown=Ir(this.frostShown,V,e/HL),C=!0);let i=this.wetTarget();this.wetShown!==i&&(this.wetShown=Ir(this.wetShown,i,e/(i>this.wetShown?1.5:VL)),C=!0),this.dripFrame(e,t);let o=this.leakOn(),L=this.puddle.wet,a=this.puddle.level;o?(this.dripping()||this.puddle.level<.45)&&this.puddle.step(e,!0):this.puddle.level>0&&this.puddle.step(e,!1),F0(this.renderRoot,"vz-pd",this.puddle,.5+.5*R2(t/3e3,4)),(C||this.puddle.wet!==L)&&this.paint("draft"),this.puddle.level!==a&&this.stage?.composite(this.puddle)}dripFrame(e,t){let C=this.drip,V=this.leakOn(),i=(this.currentAngle(t)??0)>12;V&&i?C.left=1/0:V&&C.left===1/0?C.left=3:V||(C.left=0),C.t+=e;let o=this.field;if(C.left>0){let L=C.left===1/0?1:1+(4-C.left)*.9;if(C.phase+=e/(C.interval*L),C.phase>=1&&(C.phase=0,C.interval=1.05+.3*(.5+.5*R2(C.t*.7,9)),C.left!==1/0&&(C.left-=1),o)){let a=2.6*w4;o.burst("vz-drop",1,{x:I1.x,y:I1.y+a});let n=I1.floor-I1.y-a,s=10,M=(-s+Math.sqrt(s*s+2*s8*n))/s8;this.impacts.push(t+M*1e3)}}else C.phase=Math.max(0,C.phase-e*.8);for(this.setBead(C.left>0||C.phase>0?C.phase:-1);this.impacts.length&&this.impacts[0]<=t;)this.impacts.shift(),o&&this.puddle.level>.04&&(o.set("vz-ring",this.ringConfig()),o.burst("vz-ring",1+Math.round(Math.random()),{x:I1.landX+(Math.random()-.5)*1.5,y:I1.floor}))}setBead(e){let t=this.renderRoot.querySelector(".vz-bead");if(!t)return;let C=(e<0?0:.55+1.9*Math.pow(e,.7))*w4,V=1+.35*Math.max(0,(e-.75)/.25);t.setAttribute("rx",(C/Math.sqrt(V)).toFixed(2)),t.setAttribute("ry",(C*V).toFixed(2)),t.setAttribute("cy",(I1.y+C*V*.92).toFixed(2))}ringClip(){if(!(!this.puddle.wet||typeof Path2D>"u"))return new Path2D(`${this.puddle.outline(.98)} ${br}`)}ringConfig(){let e=this.dark,t=!this.animationsEnabled;return{kind:"ring",x:I1.landX,y:I1.floor,spreadX:t?10:.8,spreadY:t?2.5:.2,rate:t&&this.leakOn()&&this.dripping()?1.2:0,angle:0,speed:[0,0],life:[.7,1.15],size:[.6,40],alpha:e?.42:.6,color:e?"214,230,246":"255,255,255",squash:a8,width:.75,fadeIn:.04,clipPath:this.ringClip()}}syncEffects(e){let t=this.dark;e.set("vz-drop",{kind:"drop",x:I1.x,y:I1.y,rate:0,angle:Math.PI/2,speed:[9,11],life:[.6,.6],size:[1.9,1.9],alpha:t?.75:.9,color:t?"190,212,232":"160,190,218",gravity:[0,s8],floorY:I1.floor-.5}),e.set("vz-ring",this.ringConfig())}renderControls(){let e=this.targetOpen(),t=this.has("valve"),C=this.alarmLatched(),V=[{value:"open",label:"Open",icon:w5,disabled:C},{value:"closed",label:"Close",icon:v3}],i=this.ent("led"),o=Math.round(this.ledLevel()*100),L=this.moving();return x`
      <div class="row">
        <div class="row-head">
          <span>Main water</span>
          <span class="val">${L?L==="opening"?"Opening\u2026":"Closing\u2026":e===void 0?"\u2014":e?"On":"Off"}</span>
        </div>
        <aa-segmented
          .options=${V}
          .value=${e===void 0?"":e?"open":"closed"}
          ?disabled=${!t}
          label="Water valve"
          @value-changed=${a=>this.command(a.detail.value==="open")}
        ></aa-segmented>
        ${C?x`<div class="hint">Opening is blocked while the leak alarm is on. Dry the probe, then hold the Titan's button until it beeps twice.</div>`:b}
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
              ?disabled=${!V1(i)}
              @value-changed=${a=>this.setLed(a.detail.value)}
            ></aa-slider>
          </div>`:b}
    `}command(e){let t=this.eid("valve");if(!t||!this.h)return;this.trust(e),this.bump();let[C,V]=this.valveDomain()?["valve",e?"open_valve":"close_valve"]:["switch",e===this.switchOnIsOpen()?"turn_on":"turn_off"];this.h.callService(C,V,{entity_id:t}).catch(i=>{this.intent=void 0,this.bump();let o=`${C}.${V} failed: ${i?.message??i}`;this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:o},bubbles:!0,composed:!0}))})}setLed(e){let t=this.eid("led");t&&(this.setPending("led",e),this.call("number","set_value",{entity_id:t,value:e}))}};s7.styles=[r1,n1,E`${g1(Sr)}`,E`
      :host {
        --aa-accent: #2f7dd1;
      }
      .hint {
        font-size: 0.78rem;
        color: var(--aa-fg2);
        line-height: 1.35;
      }
    `];var Wr={w:2400,h:2400},iL=1197.19,oL=1199.45,LL=7.819,M8={dx:-.31,dy:-.09,rot:.067},d7=[440,320],aL=1.62,nL=300,sL=160,V0=67.3,l8=34,W0=27,l1={r0:27.18,r1:30.37},A5={baseline:29.24,cap:1.13,a0:-86.1,a1:266.2},V2={r0:32.587,pitch:2.0008,perRing:80,d0:1.42,grow:.01996,margin:.91,edgeLine:1.8,clear:.45,dMin:1.25},ML="SMOKE AND CARBON MONOXIDE ALARM. PUSH ONCE TO HUSH. TWICE TO TEST. AVERTISSEUR DE FUM\xC9E ET MONOXYDE DE CARBONE. APPUYER UNE FOIS : SILENCE. DEUX FOIS : TEST.";function Ur(H,r){let e=V0-l8,t=Math.abs(H)-e,C=Math.abs(r)-e;return Math.hypot(Math.max(t,0),Math.max(C,0))+Math.min(Math.max(t,C),0)-l8}function M7(H=0){let r=V0-H,e=l8-H,t=r-e;return`M${-t} ${-r} H${t} A${e} ${e} 0 0 1 ${r} ${-t} V${t} A${e} ${e} 0 0 1 ${t} ${r} H${-t} A${e} ${e} 0 0 1 ${-r} ${t} V${-t} A${e} ${e} 0 0 1 ${-t} ${-r} Z`}var F4=(H,r,e)=>{let t=C=>String(Math.round(C*100)/100);return`M${t(H-e)} ${t(r)}a${t(e)} ${t(e)} 0 1 0 ${t(2*e)} 0a${t(e)} ${t(e)} 0 1 0 ${t(-2*e)} 0`},Kr=(()=>{let H=[],r=new Set;for(let e=0;;e++){let t=V2.r0+e*V2.pitch;if(t>V0*Math.SQRT2+2)break;let C=e%2===0?2.25:0,V=V2.d0+(t-V2.r0)*V2.grow;for(let i=0;i<V2.perRing;i++){let o=C+i*4.5,L=Math.round(o*100);if(r.has(L))continue;let a=o*Math.PI/180,n=Math.cos(a),s=Math.sin(a);if(-Ur(t*n,t*s)>=V2.margin+V/2){H.push({x:t*n,y:t*s,r:V/2});continue}r.add(L);let M=t-8,l=t;for(let v=0;v<32;v++){let u=(M+l)/2;-Ur(u*n,u*s)>V2.edgeLine?M=u:l=u}let d=M*n,m=M*s,A=Math.min(V,2*(V2.edgeLine-V2.margin));for(let v=Math.max(0,H.length-400);v<H.length;v++){let u=H[v];A=Math.min(A,2*(Math.hypot(u.x-d,u.y-m)-u.r-V2.clear))}A>=V2.dMin&&H.push({x:d,y:m,r:A/2})}}return H})(),qr=(()=>{let H=[],r=[];for(let e of Kr){H.push(F4(e.x,e.y,e.r));let t=e.r*.74,C=e.r*.17;r.push(F4(e.x+C,e.y+C,t))}return{bore:H.join(""),mesh:r.join("")}})(),td=Kr.length,B4={blue:{core:"#7ff6ff",glow:"#38dcf3",spill:"56, 205, 245"},green:{core:"#b4f58e",glow:"#70d64b",spill:"112, 214, 75"},yellow:{core:"#ffe45c",glow:"#ffcd00",spill:"255, 205, 0"},red:{core:"#ff5a3e",glow:"#ff1a08",spill:"255, 30, 10"},white:{core:"#ffffff",glow:"#f4f8ff",spill:"255, 252, 245"}};function lL(H){return H?{face0:"#ededeb",face1:"#e0e0dd",face2:"#c9c9c5",button0:"#dddddb",button1:"#c9c9c6",lens:"#d3d6d7",ink:"#8f9395",bore:"#38393b",mark:"#f3f3f1",mesh0:"#909193",mesh1:"#737476",shadowOp:.55,bloom:1}:{face0:"#f7f7f5",face1:"#eaeae7",face2:"#d9d9d5",button0:"#e1e1df",button1:"#d4d4d1",lens:"#e3e5e6",ink:"#9a9ea0",bore:"#4b4c4e",mark:"#fbfbfa",mesh0:"#a3a4a6",mesh1:"#88898b",shadowOp:.26,bloom:.7}}var d8=H=>H*Math.PI/180,l7=(H,r)=>`${(H*Math.cos(d8(r))).toFixed(3)} ${(H*Math.sin(d8(r))).toFixed(3)}`;function dL(H,r,e){let t=e-r;if(Math.abs(t)<=180)return`M${l7(H,r)} A${H} ${H} 0 0 ${t>0?1:0} ${l7(H,e)}`;let C=r+t/2;return`M${l7(H,r)} A${H} ${H} 0 0 ${t>0?1:0} ${l7(H,C)} A${H} ${H} 0 0 ${t>0?1:0} ${l7(H,e)}`}var Qr=(H,r)=>`${F4(0,0,r)}${F4(0,0,H)}`,pL="'Helvetica Neue Condensed', 'Arial Narrow', 'Roboto Condensed', 'Liberation Sans Narrow', Arial, sans-serif";function mL(H,r){let e=`${H}-np-warn`,t=(d8(A5.a1-A5.a0)*A5.baseline).toFixed(2);return g`<path id=${e} d=${dL(A5.baseline,A5.a0,A5.a1)} fill="none" />
    <text font-family=${pL} font-size=${(A5.cap/.716).toFixed(3)} font-weight="400" fill=${r.ink} fill-opacity="0.92">
      <textPath href=${`#${e}`} textLength=${t} lengthAdjust="spacingAndGlyphs">${ML}</textPath>
    </text>`}var cL="M-13.375 5.1V-0.87A3.25 3.25 0 0 1-6.875-0.87V5.1M2.95-0.5H-4.3M2.83-0.86A4.11 4.11 0 1 0 0.93 3.47M13.95-4.15H6C4.75-4.15 3.95-3.35 3.95-2.15C3.95-0.75 5-0.25 6.3 0.2C7.75 0.7 8.25 1.5 8.25 2.55C8.25 3.6 7.45 4.05 6.2 4.05H3.3C2.35 4.05 1.55 3.8 0.85 3.25M11.4-7.4V2.45A1.6 1.6 0 0 0 13 4.05H13.95",AL=2.05;function uL(H){let r=(e,t,C,V,i=0)=>g`<path d=${cL} transform=${e||t?`translate(${e} ${t})`:""} fill="none" stroke=${C}
      stroke-opacity=${V} stroke-width=${AL+i} stroke-linejoin="round" />`;return g`<g class="np-mark">
    ${r(.16,.2,"#000000",.1,.25)}
    ${r(-.1,-.12,"#ffffff",.95,.2)}
    ${r(0,0,"#a9aaa7",.55,.22)}
    ${r(0,0,H.mark,1)}
  </g>`}function hL(H,r,e){let t=o=>`url(#${H}-${o})`,C=e.ring,V=C.pattern!=="off",i=B4[C.color];return g`
    <!-- the lens: frosted, slightly greyer than the face -->
    <path d=${Qr(l1.r0,l1.r1)} fill-rule="evenodd" fill=${t("lens")} />
    ${V?p8(C,g`<!-- light thrown on the face and the button around the lens -->
          <circle r=${(l1.r0+l1.r1)/2} fill="none" stroke=${`rgba(${i.spill}, ${(.4*r.bloom).toFixed(2)})`}
            stroke-width=${e.trace?0:4} filter=${t("bloom")} />
          <!-- the lit lens, brightest at its inner edge -->
          <path d=${Qr(l1.r0,l1.r1)} fill-rule="evenodd" fill=${t(`lit-${C.color}`)} />
          <circle r=${l1.r0+.3} fill="none" stroke=${i.core} stroke-width="0.6" stroke-opacity="0.9" />`):b}
    ${mL(H,r)}
    ${vL(H,e)}
  `}function p8(H,r,e=H.level??1){return g`<g opacity=${e.toFixed(2)}><g class=${`np-ring ${H.pattern}`} style=${`--np-period:${H.period??2}s`}>${r}</g></g>`}function vL(H,r){if(!r.power)return g``;let e=C=>`url(#${H}-${C})`,t=-(A5.baseline+.5);return g`<g transform=${`translate(0 ${t})`}>
    <circle r="0.62" fill="#7d8a80" fill-opacity="0.55" />
    <g class=${`np-power ${r.power}`}>
      <circle r=${r.trace?0:2.4} fill=${e("power-bloom")} />
      <circle r="0.55" fill="#b9f78a" />
    </g>
  </g>`}function fL(H,r){let e=t=>`url(#${H}-${t})`;return g`
    <path d=${qr.bore} fill=${r.bore} />
    <path d=${qr.mesh} fill=${e("mesh")} />`}var xL=[{cx:60,cy:80,rx:200,ry:95,dur:10.5,delay:0},{cx:260,cy:240,rx:230,ry:110,dur:12,delay:-3.4},{cx:380,cy:110,rx:180,ry:85,dur:9.2,delay:-5.9},{cx:150,cy:180,rx:250,ry:125,dur:13.5,delay:-8.1},{cx:320,cy:30,rx:210,ry:75,dur:11.2,delay:-1.2},{cx:30,cy:290,rx:210,ry:85,dur:10,delay:-7.3}];function jr(H,r,e){return g`<g class="np-haze" opacity=${Math.min(1,r).toFixed(3)} style="transition: opacity 3s ease">
    ${xL.map(t=>g`<ellipse class="np-puff" cx=${t.cx} cy=${t.cy} rx=${t.rx} ry=${t.ry} fill=${`url(#${H}-${e})`}
        style=${`--a:${-320-t.cx}px;--b:${d7[0]+320-t.cx}px;animation-duration:${t.dur}s;animation-delay:${t.delay}s`} />`)}
  </g>`}function Yr(H,r){let e=s=>`${r}-${s}`,t=s=>`url(#${e(s)})`,C=lL(H.dark),V=H.ring.pattern!=="off",i=B4[H.ring.color],o=H.trace?`translate(${M8.dx} ${M8.dy}) rotate(${M8.rot})`:"",L=g`
    <!-- FACE: matte white, lit from the upper left -->
    <path d=${M7()} fill=${t("face-fill")} />
    <g clip-path=${t("face")}><g transform=${o}>${fL(r,C)}</g></g>
    <!-- the rounded rim: catches the light along the upper left, falls into shade at the lower right -->
    <path d=${M7(.45)} fill="none" stroke=${t("rim")} stroke-width="0.9" />
    <path d=${M7()} fill="none" stroke="#000" stroke-opacity="0.2" stroke-width="0.3" />
    <g transform=${o}>
      <!-- the flat band between the lens and the first ring of holes -->
      <circle r=${l1.r1+.9} fill="none" stroke=${C.face0} stroke-width="1.8" stroke-opacity="0.6" />
      ${hL(r,C,H)}
      <!-- the button: Ø 54 mm, gently domed, a hairline gap to the lens -->
      <circle r=${W0+.18} fill="#8d9092" fill-opacity="0.55" />
      <circle cx="0.3" cy="0.4" r=${W0} fill="#000" fill-opacity=${(C.shadowOp*.25).toFixed(3)} filter=${t("soft")} />
      <circle r=${W0} fill=${t("button")} />
      <circle r=${W0-.35} fill="none" stroke=${t("button-edge")} stroke-width="0.7" />
      ${V?p8(H.ring,g`<circle r=${W0} fill=${t(`edge-${H.ring.color}`)} />`):b}
      ${uL(C)}
    </g>
  `,a=Object.keys(B4).map(s=>{let M=B4[s];return g`<radialGradient id=${e(`lit-${s}`)} gradientUnits="userSpaceOnUse" cx="0" cy="0" r=${l1.r1}>
        <stop offset=${(l1.r0/l1.r1).toFixed(4)} stop-color=${M.core} />
        <stop offset=${((l1.r0+.45)/l1.r1).toFixed(4)} stop-color=${M.glow} />
        <stop offset=${((l1.r0+1.6)/l1.r1).toFixed(4)} stop-color=${M.glow} stop-opacity="0.95" />
        <stop offset=${((l1.r0+2.6)/l1.r1).toFixed(4)} stop-color=${M.glow} stop-opacity="0.6" />
        <stop offset="1" stop-color=${M.glow} stop-opacity="0.2" />
      </radialGradient>
      <radialGradient id=${e(`edge-${s}`)} gradientUnits="userSpaceOnUse" cx="0" cy="0" r=${W0}>
        <stop offset="0.93" stop-color=${M.glow} stop-opacity="0" />
        <stop offset="0.985" stop-color=${M.glow} stop-opacity="0.2" />
        <stop offset="1" stop-color=${M.core} stop-opacity="0.5" />
      </radialGradient>`}),n=g`
    <defs>
      <clipPath id=${e("face")}><path d=${M7(.2)} /></clipPath>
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
      <radialGradient id=${e("lens")} gradientUnits="userSpaceOnUse" cx="0" cy="0" r=${l1.r1}>
        <stop offset=${(l1.r0/l1.r1).toFixed(4)} stop-color="#c3c7c9" />
        <stop offset=${((l1.r0+.8)/l1.r1).toFixed(4)} stop-color=${C.lens} />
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
    </defs>`;return H.trace?x`<svg viewBox=${`0 0 ${Wr.w} ${Wr.h}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label="Nest Protect">
      ${n}
      <g transform=${`translate(${iL} ${oL}) scale(${LL})`}>${L}</g>
    </svg>`:x`<svg viewBox=${`0 0 ${d7[0]} ${d7[1]}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label="Nest Protect on the ceiling">
    ${n}
    <g transform=${`translate(${nL} ${sL}) scale(${aL})`}>
      <!-- the device blocks some of the room's light from the ceiling around it -->
      <rect x=${-V0-40} y=${-V0-40} width=${2*V0+80} height=${2*V0+80} fill=${t("ceiling")} />
      <path d=${M7()} transform="translate(2.6 3.6)" fill="#000" fill-opacity=${(C.shadowOp*.9).toFixed(3)} filter=${t("shadow")} />
      <!-- the light ring lights the ceiling around the Protect -->
      ${V?p8(H.ring,g`<circle r="150" fill=${t("cast")} />`,(H.ring.level??1)*C.bloom):b}
      ${L}
    </g>
    ${H.heat>.01?jr(r,H.heat,"heat"):b}
    ${H.smoke>.01?jr(r,H.smoke,"smoke"):b}
  </svg>`}var Xr=`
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
`;var gL=(H="Hallway")=>{let r=`nest_protect_${H.toLowerCase().replace(/[^a-z0-9]+/g,"_")}`;return{smoke:`binary_sensor.${r}_smoke_status`,co:`binary_sensor.${r}_co_status`,heat:`binary_sensor.${r}_heat_status`,hushed:`binary_sensor.${r}_alarm_hushed`,batteryHealth:`binary_sensor.${r}_battery_health`,online:`binary_sensor.${r}_online`,occupancy:`binary_sensor.${r}_occupancy`,linePower:`binary_sensor.${r}_line_power`,battery:`sensor.${r}_battery_level`,replaceBy:`sensor.${r}_replace_by`,smokeState:`sensor.${r}_smoke_alarm_state`,coState:`sensor.${r}_co_alarm_state`,coPeak:`sensor.${r}_co_previous_peak`,pathlight:`switch.${r}_pathlight`,pathlightAlways:`switch.${r}_pathlight_always_on`,nightlyPromise:`switch.${r}_nightly_promise`,headsUp:`switch.${r}_heads_up`,steamCheck:`switch.${r}_steam_check`,brightness:`select.${r}_night_light_brightness`}},Jr=["ok","testing","warning","emergency"];function eH(H={}){let r=H.wired??!0,e=H.room??"Hallway",t=gL(e),C=`demo_nest_protect_${e.toLowerCase()}`,V=`Nest Protect (${e})`,i=A=>`${V} ${A}`,L=[{entity_id:t.co,state:"off",attributes:{friendly_name:i("CO status"),device_class:"carbon_monoxide"},reg:{translation_key:"co_status"}},{entity_id:t.smoke,state:"off",attributes:{friendly_name:i("Smoke status"),device_class:"smoke"},reg:{translation_key:"smoke_status"}},{entity_id:t.heat,state:"off",attributes:{friendly_name:i("Heat status"),device_class:"heat"},reg:{translation_key:"heat_status"}},{entity_id:t.hushed,state:"off",attributes:{friendly_name:i("Alarm hushed"),icon:"mdi:bell-sleep"},reg:{translation_key:"hushed_state"}},{entity_id:t.batteryHealth,state:"off",attributes:{friendly_name:i("Battery health"),device_class:"battery"},reg:{translation_key:"battery_health_state",entity_category:"diagnostic"}},{entity_id:t.online,state:"on",attributes:{friendly_name:i("Online"),device_class:"connectivity"},reg:{translation_key:"is_online",entity_category:"diagnostic"}},{entity_id:t.battery,state:r?"100":"87",attributes:{friendly_name:i("Battery level"),device_class:"battery",unit_of_measurement:"%",state_class:"measurement"},reg:{translation_key:"battery_level",entity_category:"diagnostic"}},{entity_id:t.replaceBy,state:"2031-03-14",attributes:{friendly_name:i("Replace by"),device_class:"date"},reg:{translation_key:"replace_by_date_utc_secs",entity_category:"diagnostic"}},{entity_id:t.smokeState,state:"ok",attributes:{friendly_name:i("Smoke alarm state"),device_class:"enum",options:Jr,icon:"mdi:smoke"},reg:{translation_key:"smoke_status_sensor"}},{entity_id:t.coState,state:"ok",attributes:{friendly_name:i("CO alarm state"),device_class:"enum",options:Jr,icon:"mdi:molecule-co"},reg:{translation_key:"co_status_sensor"}},{entity_id:t.coPeak,state:"0",attributes:{friendly_name:i("CO previous peak"),device_class:"carbon_monoxide",unit_of_measurement:"ppm"},reg:{translation_key:"co_previous_peak",entity_category:"diagnostic"}},{entity_id:t.pathlight,state:"on",attributes:{friendly_name:i("Pathlight"),icon:"mdi:weather-night"},reg:{translation_key:"night_light_enable",entity_category:"config"}},{entity_id:t.pathlightAlways,state:"off",attributes:{friendly_name:i("Pathlight always on"),icon:"mdi:lightbulb-night"},reg:{translation_key:"night_light_continuous",entity_category:"config"}},{entity_id:t.nightlyPromise,state:"on",attributes:{friendly_name:i("Nightly promise"),icon:"mdi:led-off"},reg:{translation_key:"ntp_green_led_enable",entity_category:"config"}},{entity_id:t.headsUp,state:"on",attributes:{friendly_name:i("Heads-Up"),icon:"mdi:exclamation-thick"},reg:{translation_key:"heads_up_enable",entity_category:"config"}},{entity_id:t.steamCheck,state:"on",attributes:{friendly_name:i("Steam check"),icon:"mdi:pot-steam"},reg:{translation_key:"steam_detection_enable",entity_category:"config"}},{entity_id:t.brightness,state:"medium",attributes:{friendly_name:i("Night light brightness"),options:["low","medium","high"],icon:"mdi:lightbulb-on"},reg:{translation_key:"night_light_brightness",entity_category:"config"}}];r&&L.push({entity_id:t.occupancy,state:"off",attributes:{friendly_name:i("Occupancy"),device_class:"occupancy"},reg:{translation_key:"auto_away"}},{entity_id:t.linePower,state:"on",attributes:{friendly_name:i("Line power"),device_class:"power"},reg:{translation_key:"line_power_present",entity_category:"diagnostic"}});let a={headsUp:[{at:0,smoke:"warning"},{at:9,hushed:!0},{at:22,smoke:"ok",hushed:!1}],smoke:[{at:0,smoke:"warning"},{at:8,smoke:"emergency"},{at:40,smoke:"ok"}],co:[{at:0,co:"warning"},{at:10,co:"emergency",peak:"128"},{at:42,co:"ok"}],test:[{at:0,smoke:"testing",co:"testing"},{at:9,smoke:"ok",co:"ok"}]},n=["test","headsUp","smoke","test","co"],s=0,M=35,l=0,d,m=(A,v)=>{v.smoke&&(A.set(t.smokeState,v.smoke),A.set(t.smoke,v.smoke==="ok"?"off":"on")),v.co&&(A.set(t.coState,v.co),A.set(t.co,v.co==="ok"?"off":"on")),v.hushed!==void 0&&A.set(t.hushed,v.hushed?"on":"off"),v.peak&&A.set(t.coPeak,v.peak)};return{platform:"nest_protect",device:K(C,"Google","Topaz-2.7",V,{hw_version:r?"Wired":"Battery",sw_version:"3.6rc8",area_id:e.toLowerCase()}),entities:L,service(A,v,u,h){let p=String(h.entity_id??"");if(v==="switch"){let c=u==="turn_on"?!0:u==="turn_off"?!1:A.get(p)?.state!=="on";return A.set(p,c?"on":"off"),p===t.pathlightAlways&&c&&A.set(t.pathlight,"on"),!0}return v==="select"&&u==="select_option"?(A.set(p,String(h.option??"")),!0):!1},tick(A,v){if(H.simulate&&(s+=v,!d&&s>=M&&(d={name:n[l%n.length],start:s,step:0},l++),d)){let u=a[d.name];for(;d&&d.step<u.length&&s-d.start>=u[d.step].at;)m(A,u[d.step]),d.step++;d.step>=u.length&&(d=void 0,M=s+70)}}}}var yL=["ok","testing","warning","emergency"],bL={ok:0,testing:1,warning:2,emergency:3},HH=["nest_protect","starling_home_hub","homekit_controller"],VH=/topaz|nest protect/,tH=12e4,m8=6e4,ZL={component_smoke_test_passed:"smoke sensor",component_co_test_passed:"CO sensor",component_speaker_test_passed:"speaker",component_buzzer_test_passed:"horn",component_wifi_test_passed:"Wi-Fi",component_led_test_passed:"light ring",component_pir_test_passed:"motion sensor",component_hum_test_passed:"humidity sensor",component_als_test_passed:"light sensor",component_temp_test_passed:"temperature sensor"},CH=2e4,c8=92,rH=48*36e5,SL=new Set(["attic","backyard","basement","bedroom","den","dining room","downstairs","entryway","family room","front yard","garage","guest house","guest room","hallway","kids room","kitchen","living room","master bedroom","office","outside","patio","upstairs","bathroom","laundry room","playroom","study","nursery","mudroom"]);function _L(H){return q1(H,HH,r=>VH.test(`${r.model} ${r.modelId} ${r.name}`))}var p7=class extends C1{constructor(){super(...arguments);this.primaryRole="smoke";this.viewBox=d7;this.defaultName="Nest Protect";this.roleSpecs={smoke:{domains:["binary_sensor"],keys:["smoke_status"],deviceClasses:["smoke"],patterns:[/smoke_status$/,/_smoke(_detected)?$/],filter:e=>!/test|hush/.test(e.objectId),anyOfDomain:!1},co:{domains:["binary_sensor"],keys:["co_status"],deviceClasses:["carbon_monoxide","gas"],patterns:[/co_status$/,/carbon_monoxide/],filter:e=>!/test/.test(e.objectId)},heat:{domains:["binary_sensor"],keys:["heat_status"],deviceClasses:["heat"],patterns:[/heat_status$/]},smoke_state:{domains:["sensor"],keys:["smoke_status_sensor"],patterns:[/smoke_alarm_state$/]},co_state:{domains:["sensor"],keys:["co_status_sensor"],patterns:[/co_alarm_state$/]},hushed:{domains:["binary_sensor"],keys:["hushed_state"],patterns:[/alarm_hushed$/,/hushed/,/alarm_silenced$/],names:[/hush/i,/silenced/i]},online:{domains:["binary_sensor"],keys:["is_online"],deviceClasses:["connectivity"],patterns:[/_online$/]},battery:{domains:["sensor"],keys:["battery_level"],deviceClasses:["battery"],units:["%"],patterns:[/battery(_level)?$/]},battery_health:{domains:["binary_sensor"],keys:["battery_health_state"],deviceClasses:["battery"],patterns:[/battery_health$/,/battery_low$/,/low_battery$/]},line_power:{domains:["binary_sensor"],keys:["line_power_present"],deviceClasses:["power","plug"],patterns:[/line_power$/]},replace_by:{domains:["sensor"],keys:["replace_by_date_utc_secs"],deviceClasses:["date"],patterns:[/replace_by$/]},co_peak:{domains:["sensor"],keys:["co_previous_peak"],units:["ppm"],patterns:[/co_previous_peak$/,/_peak$/],names:[/peak/i]},co_level:{domains:["sensor"],deviceClasses:["carbon_monoxide"],units:["ppm"],patterns:[/carbon_monoxide_concentration$/,/co_level$/],filter:e=>!/peak/.test(e.objectId)&&e.reg?.translation_key!=="co_previous_peak"},manual_test:{domains:["sensor"],keys:["latest_manual_test_end_utc_secs"],patterns:[/last_manual_test$/]},removed:{domains:["binary_sensor"],keys:["removed_from_base"],patterns:[/removed_from_base$/]},pathlight:{domains:["switch"],keys:["night_light_enable"],patterns:[/_pathlight$/]},pathlight_always:{domains:["switch"],keys:["night_light_continuous"],patterns:[/pathlight_always_on$/]},nightly_promise:{domains:["switch"],keys:["ntp_green_led_enable"],patterns:[/nightly_promise$/]},heads_up:{domains:["switch"],keys:["heads_up_enable"],patterns:[/_heads_up$/]},steam_check:{domains:["switch"],keys:["steam_detection_enable"],patterns:[/steam_check$/]},brightness:{domains:["select"],keys:["night_light_brightness"],patterns:[/night_light_brightness$/]}};this.componentTests=[];this.timers=new Set}static getConfigElement(){return document.createElement("nest-protect-card-editor")}static getStubConfig(e){return b1(e,HH,t=>VH.test(`${t.model} ${t.modelId} ${t.name}`))}getCardSize(){return 7}demoFixture(){return eH({simulate:!0})}hasPower(){return!1}isOn(){return this.mode()!=="offline"}defaultDevice(e){return _L(e)[0]}afterResolve(e){if(this.componentTests=[],!!this.deviceId)for(let t of Object.values(e.entities??{})){if(t.device_id!==this.deviceId||!t.translation_key||!e.states[t.entity_id])continue;let C=ZL[t.translation_key];C&&this.componentTests.push({id:t.entity_id,what:C})}}extraWatched(){return this.componentTests.map(e=>e.id)}disconnectedCallback(){super.disconnectedCallback();for(let e of this.timers)clearTimeout(e);this.timers.clear()}later(e){let t=setTimeout(()=>{this.timers.delete(t),this.bump()},e);this.timers.add(t)}willUpdate(e){super.willUpdate(e),this.trackGuidedTest(),this.trackClearing(),this.trackOffline()}trackOffline(){let e=this.offlineSince(),t=e===void 0?void 0:e+rH;t!==this.offlineDue&&(this.offlineDue=t,t!==void 0&&t>Date.now()&&this.later(t-Date.now()+100))}trackClearing(){if(!this.ent("smoke")||this.offline()){this.lastTop=void 0;return}let e=this.mode(),t=e==="emergency"?"emergency":e==="heads_up"?"warning":e==="testing"?"testing":"ok",C=this.lastTop;this.lastTop={level:t,hazard:this.hazards()[0]},C&&(C.level==="emergency"||C.level==="warning")&&t==="ok"&&C.hazard?(this.cleared={hazard:C.hazard,level:C.level,until:Date.now()+CH},this.later(CH+100)):t!=="ok"&&(this.cleared=void 0)}clearing(){let e=this.cleared;return e&&Date.now()<e.until?e:void 0}level(e){let t=this.st(e==="smoke"?"smoke_state":"co_state");return t&&yL.includes(t)?t:this.st(e)==="on"?"emergency":"ok"}levels(){return{smoke:this.level("smoke"),co:this.level("co"),heat:this.st("heat")==="on"?"emergency":"ok"}}offline(){let e=this.ent("smoke");return V1(e)?this.st("online")==="off":!0}offlineSince(){if(!V1(this.ent("smoke"))||this.st("online")!=="off")return;let e=Date.parse(this.ent("online")?.last_changed??"");return Number.isFinite(e)?e:void 0}mode(){if(!this.ent("smoke")||this.offline())return"offline";let e=Math.max(...Object.values(this.levels()).map(t=>bL[t]));return e===3?"emergency":e===2?"heads_up":e===1?"testing":"standby"}hazards(){let e=this.levels(),t=this.mode(),C=t==="emergency"?"emergency":t==="heads_up"?"warning":t==="testing"?"testing":void 0;return C?["co","smoke","heat"].filter(V=>e[V]===C):[]}hushed(){return this.st("hushed")==="on"}wired(){let e=this.deviceId?this.h?.devices?.[this.deviceId]:void 0;return e?.hw_version?e.hw_version.toLowerCase()==="wired":!!this.ent("line_power")}batteryLow(){if(this.st("battery_health")==="on")return!0;let e=this.num("battery");return e!==void 0&&e<=15}replaceBy(){let e=this.st("replace_by");if(!e||!/^\d{4}-\d{2}-\d{2}/.test(e))return;let[t,C,V]=e.slice(0,10).split("-").map(Number);return new Date(t,C-1,V)}failedTests(){let e=this.h;return this.componentTests.filter(t=>e?.states[t.id]?.state==="on").map(t=>t.what)}needsAttention(){if(this.batteryLow()||this.failedTests().length)return!0;let e=this.replaceBy();if(e&&e.getTime()-Date.now()<c8*864e5)return!0;let t=this.offlineSince();return t!==void 0&&Date.now()-t>=rH}deviceNames(){let e=this.h,t=this.deviceId?e?.devices?.[this.deviceId]:void 0,C=t?.name_by_user||t?.name||"",V=/^(.*?)\s*\(([^)]+)\)\s*$/.exec(C);return V?{label:V[2].trim(),before:V[1].trim()}:{label:(t?.area_id?e?.areas?.[t.area_id]?.name:void 0)||C.replace(/nest protect/i,"").trim()||"here"}}room(){return this.deviceNames().label}spokenRoom(){let e=this.deviceNames();return e.before&&!/nest protect/i.test(e.before)?e.before:e.label}hazardName(e,t=!1){return e==="co"?t?"carbon monoxide":"CO":e==="smoke"?"smoke":"heat"}monthYear(e){try{return e.toLocaleDateString(this.h?.locale?.language||void 0,{month:"short",year:"numeric"})}catch{return`${e.getMonth()+1}/${e.getFullYear()}`}}clock(e){try{return new Date(e).toLocaleTimeString(this.h?.locale?.language||void 0,{hour:"numeric",minute:"2-digit"})}catch{return new Date(e).toTimeString().slice(0,5)}}trackGuidedTest(){let e=this.guided;if(!e)return;let t=Date.now();if(e.done){t-(e.at??t)>m8&&(this.guided=void 0);return}let C=Object.values(this.levels()).includes("testing"),V=this.st("manual_test");C&&!e.seen&&(e.seen=t),e.seen&&!C||V&&this.testMark!==void 0&&V!==this.testMark&&Date.parse(V)>e.start?(e.done="pass",e.at=t,this.later(m8+100)):!e.seen&&t-e.start>tH&&(e.done="timeout",e.at=t,this.later(m8+100))}guidedRunning(){return!!this.guided&&!this.guided.done}guidedTest(){this.guidedRunning()?this.guided=void 0:(this.guided={start:Date.now()},this.testMark=this.st("manual_test")??"",this.later(tH+200)),this.bump()}ring(){let e=this.mode();return e==="emergency"?{color:"red",pattern:"pulse",period:1.6}:e==="heads_up"?{color:"yellow",pattern:"pulse",period:2.4}:e==="testing"?{color:"blue",pattern:"pulse",period:2}:e==="standby"&&this.clearing()?{color:"green",pattern:"pulse",period:2.4}:(e==="standby"||this.offlineSince()!==void 0)&&this.needsAttention()?{color:"yellow",pattern:"pulse",period:4,level:.85}:{color:"white",pattern:"off"}}statusText(){if(!this.ent("smoke"))return"Not found";let e=this.mode(),C=this.hazards().map(i=>this.hazardName(i)).join(" and ");switch(e){case"offline":return this.st("smoke")==="unknown"?"Waiting for the first report":"Offline";case"emergency":return`Emergency \xB7 ${C}${this.hushed()?" \xB7 hushed":""}`;case"heads_up":return`Heads-Up \xB7 ${C}${this.hushed()?" \xB7 hushed":""}`;case"testing":return"Testing"}if(this.guidedRunning())return"Test \xB7 waiting for the Protect";let V=[this.needsAttention()?"Needs attention":"All clear"];return this.ent("line_power")&&V.push(this.st("line_power")==="off"?"on batteries":"wired"),V.join(" \xB7 ")}alerts(){let e=[];if(!this.ent("smoke"))return e;let t=this.mode(),C=this.room(),V=this.hazards(),i=this.num("co_peak"),o=this.num("co_level"),L=i?` (peak ${this.fmt(i)}\xA0ppm)`:o?` (${this.fmt(o)}\xA0ppm now)`:"";t==="emergency"?(V.includes("co")&&e.push({icon:N7,tone:"error",text:`Emergency: carbon monoxide in the ${C}${L}. Get everyone into fresh air and call the fire department; don't go back in until it's checked.`}),(V.includes("smoke")||V.includes("heat"))&&e.push({icon:V.includes("smoke")?q9:S5,tone:"error",text:`Emergency: ${V.includes("smoke")?"smoke":"heat"} in the ${C}. If there's a fire, get everyone out and call the fire department from outside.`})):t==="heads_up"?e.push({icon:V.includes("co")?N7:q9,tone:"warn",text:V.includes("co")?`Heads-Up: carbon monoxide is building up in the ${C}. Open windows, turn off fuel-burning appliances and get fresh air.`:`Heads-Up: there's smoke in the ${C}, not yet at alarm level. Find what's causing it. Pressing the Protect's button hushes a Heads-Up.`}):t==="testing"?e.push({icon:$1,tone:"info",text:this.guidedRunning()?"Test received: the Protect is running its Safety Checkup. The horn sounds, and every Protect in the home speaks.":"The Protect is running a manual test (Safety Checkup)."}):t==="offline"&&e.push({icon:u0,tone:"warn",text:"The Protect isn't reporting to Nest, so this card can't see it. It still detects and sounds on its own; after 48 hours without the internet it glows yellow."}),this.hushed()&&(t==="emergency"||t==="heads_up")&&e.push({icon:e5,tone:"info",text:t==="emergency"?"Hushed: the horn is silenced and the ring keeps pulsing red. It sounds again if the smoke or CO gets worse.":"Hushed: the Heads-Up is silenced and the ring keeps pulsing yellow. The alarm still sounds if levels reach an emergency."});let a=this.guided;if(a&&t!=="testing"&&t!=="emergency"&&(a.done?a.done==="pass"?e.push({icon:$1,tone:"info",text:`Test passed at ${this.clock(a.at??Date.now())}: the Protect reported its test to Home Assistant.`}):e.push({icon:d1,tone:"warn",text:"No test reached Home Assistant. If the Protect tested, check its Wi-Fi; if it didn't, check its batteries and power."}):e.push({icon:$9,tone:"info",text:'Press the button on the Protect, and press it again when it says "Press to test". The card waits up to 2\xA0minutes for the test.'})),this.wired()&&this.st("line_power")==="off"&&e.push({icon:c0,tone:"warn",text:"No line power: the Protect is running on its backup batteries."}),this.batteryLow()){let M=this.num("battery");e.push({icon:o2,tone:"warn",text:`Batteries low${M!==void 0?` (${this.fmt(M)}\xA0%)`:""}. Replace them soon with ${this.wired()?"3":"6"} Energizer Ultimate Lithium AA (L91), the only ones Google approves.`})}this.st("removed")==="on"&&e.push({icon:d1,tone:"warn",text:"The Protect is off its mounting plate."});let n=this.failedTests();n.length&&e.push({icon:d1,tone:"warn",text:`Self-test problem: ${n.join(", ")}.`});let s=this.replaceBy();if(s){let M=(s.getTime()-Date.now())/864e5;M<0?e.push({icon:J2,tone:"error",text:`Expired ${this.monthYear(s)}, 10 years after it was made. It chirps twice a minute until you replace it.`}):M<c8&&e.push({icon:J2,tone:"warn",text:`Replace the Protect by ${this.monthYear(s)}, 10 years after it was made.`})}return e}stats(){let e=[],t=this.levels(),C=this.mode()==="offline",V={ok:"OK",testing:"Testing",warning:"Heads-Up",emergency:"Emergency"},i=L=>L==="emergency"?"error":L==="warning"?"warn":L==="ok"?"good":void 0;if(e.push({key:"smoke",icon:U9,label:"Smoke",value:C?"\u2014":V[t.smoke],sub:this.ent("steam_check")?`Steam Check ${this.st("steam_check")==="on"?"on":"off"}`:void 0,tone:C?void 0:i(t.smoke),entity:this.eid("smoke_state")??this.eid("smoke")}),this.ent("co")){let L=this.num("co_peak"),a=this.num("co_level"),n=[a!==void 0?`${this.fmt(a)}\xA0ppm now`:"",L!==void 0?`Peak ${this.fmt(L)}\xA0ppm`:""].filter(Boolean);e.push({key:"co",icon:N7,label:"CO",value:C?"\u2014":V[t.co],sub:n.length?n.join(" \xB7 "):void 0,tone:C?void 0:i(t.co),entity:this.eid("co_state")??this.eid("co")})}if(this.ent("battery")||this.ent("battery_health")){let L=this.num("battery"),a=this.batteryLow();e.push({key:"battery",icon:a?o2:d0,label:"Battery",value:L!==void 0?this.fmt(L):a?"Low":"OK",unit:L!==void 0?"%":void 0,sub:this.st("battery_health")==="on"?"Replace soon":this.wired()?"3 \xD7 AA backup":"6 \xD7 AA",tone:a?"warn":void 0,entity:this.eid("battery")??this.eid("battery_health")})}if(this.ent("line_power")){let L=this.st("line_power")!=="off";e.push({key:"power",icon:L?B2:c0,label:"Power",value:L?"Wired":"Batteries",sub:L?"120\xA0V":"No line power",tone:L?void 0:"warn",entity:this.eid("line_power")})}let o=this.replaceBy();if(o){let L=(o.getTime()-Date.now())/864e5;e.push({key:"life",icon:J2,label:"Replace by",value:this.monthYear(o),sub:"10-year life",tone:L<0?"error":L<c8?"warn":void 0,entity:this.eid("replace_by")})}return e}view(){let e=this.mode(),t=this.levels(),C=e==="offline"?0:t.smoke==="emergency"?1:t.smoke==="warning"?.45:0,V=!this.wired()||e==="offline"?void 0:this.st("line_power")==="off"?"battery":"on";return{ring:this.ring(),power:V,smoke:C,heat:t.heat==="emergency"?1:0,dark:this.dark}}renderStage(){return Yr(this.view(),this.uid)}renderOverlay(){if(!this.ent("smoke"))return b;let e=this.mode(),t=this.hazards(),C=this.levels(),V=this.room(),i=e==="standby"&&this.needsAttention(),o=e==="emergency"?"Emergency":e==="heads_up"?"Heads-Up":e==="testing"?"Testing":e==="offline"?"Offline":i?"Needs attention":"All clear",L=e==="emergency"?"alarm":e==="heads_up"||i?"warn":e==="offline"?"dim":"",a={ok:"OK",testing:"testing",warning:"Heads-Up",emergency:"alarm"},n=e==="offline"?"No reports":`Smoke ${a[C.smoke]} \xB7 CO ${a[C.co]}`,s=this.spokenRoom().toLowerCase(),M=SL.has(s)?` in the ${s}`:"",l=u=>u==="co"?"carbon monoxide":u==="smoke"?"smoke":"heat",d=e==="standby"?this.clearing():void 0,m,A;(e==="emergency"||e==="heads_up")&&this.hushed()?m=`${t[0]==="co"?"Carbon monoxide":"Smoke"} alarm silenced.`:e==="emergency"?m=`Emergency. There's ${l(t[0])}${M}.${t[0]==="co"?" Move to fresh air.":""}`:e==="heads_up"?m=`Heads-Up. There's ${l(t[0])}${M}.${t[0]==="smoke"?" The alarm may sound.":""}`:e==="testing"?A="Safety Checkup \xB7 the horn sounds":d?.level==="emergency"&&(m=`The ${d.hazard==="co"?"carbon monoxide":"smoke"} alarm is over${M}.`);let v=e==="emergency"&&!this.hushed()||e==="testing";return x`<div class="hero left">
        <div class="big ${L}">${o}</div>
        <div class="cap">${V}</div>
        <div class="cap2">${n}</div>
      </div>
      ${m||A?x`<div class="np-voice ${v?"alarm":""} ${t[0]==="co"?"co":""}">
            ${B(v?F2:ue)}<span
              >${m?x`<q>${m}</q>`:A}${e==="emergency"&&v?x`<br />Horn · 85 dB`:b}</span
            >
          </div>`:b}`}renderControls(){let e=(i,o,L,a)=>{let n=this.ent(i);if(!n)return b;let s=this.pending(i,n.state==="on");return x`<button class="chip ${s?"on":""}" title=${a} ?disabled=${!V1(n)} @click=${()=>this.toggle(i,!s)}>
        ${B(L)} ${o} <span class="state">${s?"On":"Off"}</span>
      </button>`},t=this.guidedRunning(),C=this.st("pathlight")==="on",V=[{value:"low",label:"Low"},{value:"medium",label:"Medium"},{value:"high",label:"High"}];return x`<div class="chips">
        ${e("pathlight","Pathlight",ge,"A soft white light when you walk under the Protect in the dark (for 5 s, or 10 s on a wired Protect)")}
        ${C?e("pathlight_always","Always on",c3,"Wired Protects: keep the Pathlight on whenever the room is dark"):b}
        ${e("nightly_promise","Nightly Promise",I7,"A brief green glow when you turn the lights off: batteries, sensors and Wi-Fi are fine (yellow if something needs attention)")}
        ${e("heads_up","Heads-Up",U9,"A spoken early warning when smoke or CO starts to rise, before the alarm")}
        ${e("steam_check","Steam Check",be,"Uses the humidity sensor to tell steam from smoke")}
        <button class="chip ${t?"on":""}" title="Watch for the Protect's test while you press its button twice" @click=${()=>this.guidedTest()}>
          ${B($9)} ${t?"Cancel test":"Test"}
          ${t?x`<span class="state">${this.guided?.seen?"Testing":"Waiting"}</span>`:b}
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
          </div>`:b}`}toggle(e,t){let C=this.eid(e);C&&(this.setPending(e,t),this.call("switch",t?"turn_on":"turn_off",{entity_id:C}))}setBrightness(e){let t=this.eid("brightness");t&&(this.setPending("brightness",e),this.call("select","select_option",{entity_id:t,option:e}))}};p7.styles=[r1,n1,E`${g1(Xr)}`,E`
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
    `];var A7=345.4/2,iH={w:[77.0377,.0378772,-761503e-9,-968379e-12,610956e-14],ct:.00134897,cb1:.233351,cb2:482195e-9,e:7.84395,rt:12.98,rb:13.02};var u5=[149.6066,-.8511,-8.9439,-.5739,.1796],D4=[134.886,9.8642,-14.6397,-1.5155,1.1696];function oH(H){let r=H/100;return u5[0]+r*(u5[1]+r*(u5[2]+r*(u5[3]+r*u5[4])))}var Z2={x0:1.5,slope:.53,y0:-32,soft:8,fold:.65};var A8={white:{name:"White glass",rgb:[.87,.875,.885],metal:0},midnight_silver:{name:"Midnight Silver Metallic",rgb:[.06,.06,.072],metal:.7},deep_blue:{name:"Deep Blue Metallic",rgb:[.005,.034,.17],metal:.6},red:{name:"Red Multi-Coat",rgb:[.43,.009,.016],metal:.15},black:{name:"Solid Black",rgb:[.017,.017,.02],metal:0}};function LH(H){let r=String(H??"").toLowerCase().replace(/[^a-z]+/g,"");if(!r)return"white";for(let[e,t]of Object.entries(A8))if(r===e.replace(/_/g,"")||r===t.name.toLowerCase().replace(/[^a-z]+/g,""))return e;return/silver|grey|gray/.test(r)?"midnight_silver":/blue/.test(r)?"deep_blue":/red/.test(r)?"red":/black/.test(r)?"black":"white"}var E4={t:4.5,rim:2.4},c7={halfW:62,inset:2.5,sy:140.4,sa:108,sb:56.5,bot0:-145.26,botK:-.1903},S2={y:-77,z:60,ry:46,rz:27.5,egg:.16,depth:70},u8={y:-92,z:60},h8={y:-50,z:60},_2={x:1,top:-42.9,bottom:-136.1,w:1.5,leds:[-50.2,-71.5,-91.4,-111.3,-131.1]},d2={y:90.4,x:[-33.96,-16.56,0,16.9,33.63],w:7.7,h:7.1,stroke:1.45},v8=6.7,aH=[0,c7.bot0+c7.botK*108,108],f8=0,x8=-A7-1143,m7=H=>{let r=Math.hypot(H[0],H[1],H[2]);return[H[0]/r,H[1]/r,H[2]/r]},Q=(()=>{let H=(c,y,Z)=>[c[0]+y[0]*Z,c[1]+y[1]*Z,c[2]+y[2]*Z],r=[c7.halfW,-97.7,50],e=m7([.8345,-.545,-.0815]),t=[-.5511,-.8256,-.1212],C=t[0]*e[0]+t[1]*e[1]+t[2]*e[2],V=m7(H(t,e,-C)),i=[e[1]*V[2]-e[2]*V[1],e[2]*V[0]-e[0]*V[2],e[0]*V[1]-e[1]*V[0]],o=48.8,L=.0094,a=95.4,n=5,s=25.5,M=20.1,l=17,d=.847,m=10.2,A={p:r,t:e,n:V},v={p:H(r,e,o),t:e,n:V},u=c=>{let y=L*c,Z=Math.cos(y),S=Math.sin(y);return{p:H(H(v.p,v.t,S/L),v.n,(1-Z)/L),t:m7(H([v.t[0]*Z,v.t[1]*Z,v.t[2]*Z],v.n,S)),n:m7(H([v.n[0]*Z,v.n[1]*Z,v.n[2]*Z],v.t,-S))}},h=u(a-o),p=c=>c<=o?{p:H(r,e,c),t:e,n:V}:c<=a?u(c-o):{p:H(h.p,h.t,c-a),t:h.t,n:h.n};return{p0:r,t:e,n:V,b:i,k:L,bendAt:o,start:A,bend:v,seam:h,body:a,shoulder:n,boot:s,end:a+n+s,r0:M,r1:l,shoulderIn:d,bootEnd:m,at:p}})(),wL=(()=>{let H=Q.at(Q.end-8),r=H.p,e=H.t,t=[r];for(let C=1;r[1]>-640;C++)e=m7([e[0]*(1-7e-4),e[1]*(1-7e-4)-7e-4,e[2]*(1-7e-4)]),r=[r[0]+e[0],r[1]+e[1],r[2]+e[2]],C%25===0&&t.push(r);return t.push(r),t})(),g8=[C0([aH,[0,-260,110],[-2,-420,108],[-6,-640,104]]),C0(wL)],y8=[C0([aH,[0,-220,112],[6,-330,130],[30,-470,190],[80,-620,300],[150,-760,470]])],N1=[440,360],u7=H2({target:[55,-75,75],azimuth:0,elevation:2,distance:2200,scale:.62,at:[300,170]}),Ad={front:{w:600,h:1102,cam:H2({target:[0,0,0],azimuth:0,elevation:0,distance:1/0,scale:2.966,at:[316,548.5]})},cover:{w:1872,h:1500,cam:H2({target:[0,-20,75],azimuth:35.01,elevation:-1.32,roll:.1,distance:790,scale:1.908,at:[913.2,423.4]})}};var kL=H=>o7(u7,H),p2=H=>H.toFixed(2),$L=_2.leds.map(H=>{let r=i=>kL([_2.x,i,oH(i)+.4]),e=r(H),t=r(H+5),C=r(H-5),V=Math.hypot(t[0]-C[0],t[1]-C[1]);return{x:e[0],y:e[1],angle:Math.atan2(C[1]-t[1],C[0]-t[0])*180/Math.PI,perMm:V/10}}),U0={g:["#eafff0","#3cff8a"],b:["#e8f0ff","#4d7dff"],r:["#ffe9e4","#ff3d2e"]};function OL(H){switch(H){case"standby":return[[0,"g"]];case"charging":return[0,1,2,3,4].map(r=>[r,"g"]);case"waiting":case"connecting":return[[2,"b"]];case"fault":return[[0,"r"]];case"startup":return[[0,"r"],[1,"g"],[2,"b"],[3,"g"],[4,"g"]];default:return[]}}function nH(H,r,e){let t=L=>`${r}-${L}`,C=L=>`url(#${t(L)})`,V=`0 0 ${N1[0]} ${N1[1]}`,i=OL(H.light),o=H.dark?1:.7;return x`<canvas class="wc-back"></canvas>
    <canvas class="wc-obj"></canvas>
    <canvas class="wc-prev" style="opacity:0"></canvas>
    <svg class="wc-top ${H.dark?"wc-dark":""}" viewBox=${V} preserveAspectRatio="xMidYMid meet" role="img"
      aria-label="Tesla Universal Wall Connector on a garage wall">
      <defs>
        ${Object.keys(U0).map(L=>g`<radialGradient id=${t(`glow-${L}`)} cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stop-color=${U0[L][1]} stop-opacity=${(.85*o).toFixed(2)} />
              <stop offset="0.35" stop-color=${U0[L][1]} stop-opacity=${(.32*o).toFixed(2)} />
              <stop offset="1" stop-color=${U0[L][1]} stop-opacity="0" />
            </radialGradient>`)}
      </defs>
      <g class="wc-bar wc-${H.light}">
        ${i.map(([L,a])=>{let n=$L[L],s=(L===0?7:5)*n.perMm;return g`<g class="wc-led" style=${`--wc-i:${L}`} transform=${`translate(${p2(n.x)} ${p2(n.y)}) rotate(${p2(n.angle)})`}>
            <ellipse rx=${p2(s*2.6)} ry=${p2(7.5*n.perMm)} fill=${C(`glow-${a}`)} />
            <line x1=${p2(-s)} x2=${p2(s)} stroke=${U0[a][1]} stroke-width=${p2(2.2*n.perMm)} stroke-linecap="round" opacity="0.9" />
            <line x1=${p2(-s*.92)} x2=${p2(s*.92)} stroke=${U0[a][0]} stroke-width=${p2(.9*n.perMm)} stroke-linecap="round" />
          </g>`})}
      </g>
      ${e?g``:g`<text x=${N1[0]/2} y=${N1[1]/2} text-anchor="middle" font-size="12" fill="currentColor" opacity="0.6">3D view needs WebGL</text>`}
    </svg>`}var sH=`
  /* Drawn over the glass as it is (not screened): on the white face the LED tints it, as in photos. */
  /* Charging streams upward: each green brightens in turn from the bottom (position 4) to the top (0). */
  .wc-charging .wc-led { animation: wc-stream 1.8s linear infinite; animation-delay: calc((var(--wc-i) + 1) * -0.36s); }
  .wc-connecting .wc-led { animation: wc-breathe 3s ease-in-out infinite; }
  @keyframes wc-stream { 0%, 100% { opacity: 0.35; } 20% { opacity: 1; } 55% { opacity: 0.35; } }
  @keyframes wc-breathe { 0%, 100% { opacity: 0.15; } 50% { opacity: 1; } }
`;var TL=["uOrigin","uStep","uH","uEye","uRight","uUp","uBack","uFocal","uScale","uCenter"],MH=`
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
`,PL=`
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`,I4=class{constructor(r,e,t){this.name=r;this.frag=e;this.uniforms=t;this.broken=!1;this.listeners=new Set}onRestore(r){return this.listeners.add(r),()=>this.listeners.delete(r)}available(){return!!this.context()}compile(r,e,t){let C=r.createShader(e);if(r.shaderSource(C,t),r.compileShader(C),!r.getShaderParameter(C,r.COMPILE_STATUS)&&!r.isContextLost())throw new Error(`${this.name} shader: ${r.getShaderInfoLog(C)}`);return C}setup(r){let e=r.getContext("webgl",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,preserveDrawingBuffer:!1,powerPreference:"default"});if(!e)return;let t=e.createProgram();if(e.attachShader(t,this.compile(e,e.VERTEX_SHADER,PL)),e.attachShader(t,this.compile(e,e.FRAGMENT_SHADER,this.frag())),e.bindAttribLocation(t,0,"aPos"),e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS)&&!e.isContextLost())throw new Error(`${this.name} shader link: ${e.getProgramInfoLog(t)}`);e.useProgram(t);let C=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,C),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let V={};for(let i of[...TL,...this.uniforms])V[i]=e.getUniformLocation(t,i);return{gl:e,canvas:r,u:V}}context(){if(this.ctx||this.broken)return this.ctx;if(typeof document>"u")return;let r=document.createElement("canvas");r.width=64,r.height=64;try{this.ctx=this.setup(r)}catch(e){console.warn(e),this.ctx=void 0}if(!this.ctx){this.broken=!0;return}return r.addEventListener("webglcontextlost",e=>{e.preventDefault(),this.ctx=void 0}),r.addEventListener("webglcontextrestored",()=>{try{this.ctx=this.setup(r)}catch{this.ctx=void 0}if(this.ctx)for(let e of this.listeners)e()}),this.ctx}draw(r,e,t,C,V,i,o=!0){let L=this.context();if(!L)return!1;let{gl:a,canvas:n,u:s}=L;if(a.isContextLost())return!1;let M=Math.max(1,Math.round(t.w*C)),l=Math.max(1,Math.round(t.h*C));return(n.width<M||n.height<l)&&(n.width=Math.max(n.width,M),n.height=Math.max(n.height,l)),a.viewport(0,0,M,l),a.uniform2f(s.uOrigin,t.x,t.y),a.uniform2f(s.uStep,t.w/M,t.h/l),a.uniform1f(s.uH,l),a.uniform3fv(s.uEye,r.eye),a.uniform3fv(s.uRight,r.right),a.uniform3fv(s.uUp,r.up),a.uniform3fv(s.uBack,r.back),a.uniform1f(s.uFocal,r.focal),a.uniform1f(s.uScale,r.scale),a.uniform2f(s.uCenter,r.cx,r.cy),e(a,s),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.drawArrays(a.TRIANGLES,0,3),V.save(),V.imageSmoothingEnabled=!0,V.imageSmoothingQuality="high",o&&V.clearRect(i.x,i.y,i.w,i.h),V.drawImage(n,0,n.height-l,M,l,i.x,i.y,i.w,i.h),V.restore(),!0}};var J1=iH,X1=c7,h7=(H,r)=>H.reduceRight((e,t,C)=>C===H.length-1?f(t):`(${f(t)} + ${r} * ${e})`,""),b8=(H,r)=>h7(H.slice(1).map((e,t)=>e*(t+1)),r),lH=J1.w.map((H,r)=>H*100**r),RL=()=>`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
${MH}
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
  return ${h7(lH,"t")};
}
float halfWd(float y) {
  float t = y * 0.01;
  return (${b8(lH,"t")}) * 0.01;
}
/** Distance to the faceplate's outline seen from the front (negative inside). */
float outline2(vec2 p) {
  float ax = abs(p.x);
  float w = halfW(p.y);
  float dw = halfWd(p.y);
  float ds = (ax - w) / sqrt(1.0 + dw * dw);
  float dt = (p.y - (${f(A7)} - ${f(J1.ct)} * p.x * p.x)) / sqrt(1.0 + ${f(4*J1.ct*J1.ct)} * p.x * p.x);
  float q = sqrt(p.x * p.x + ${f(J1.e*J1.e)});
  float yb = ${f(-A7)} + ${f(J1.cb1)} * (q - ${f(J1.e)}) + ${f(J1.cb2)} * p.x * p.x;
  float sb = ${f(J1.cb1)} * p.x / q + ${f(2*J1.cb2)} * p.x;
  float db = (yb - p.y) / sqrt(1.0 + sb * sb);
  return rinter(rinter(ds, dt, ${f(J1.rt)}), db, ${f(J1.rb)});
}
float creaseX(float y) {
  float s = y - ${f(Z2.y0)};
  return ${f(Z2.x0)} + ${f(Z2.slope/2)} * (s + sqrt(s * s + ${f(Z2.soft*Z2.soft)}));
}
/**
 * The front surface: (z, dz/dx, dz/dy). Down the middle it follows the side
 * view; across, it is flat and rolls back toward the edges (u\u2074) to where the
 * faceplate meets the body; right of the crease it turns back sooner.
 */
vec3 front(vec2 p) {
  float t = p.y * 0.01;
  float zc = ${h7(u5,"t")};
  float dzc = (${b8(u5,"t")}) * 0.01;
  float zb = ${h7(D4,"t")};
  float dzb = (${b8(D4,"t")}) * 0.01;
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
    float fa = gc + (1.0 - gc) * (${f(Z2.fold)} * s + ${f(1-Z2.fold)} * s * s);
    float dfa = (1.0 - gc) * (${f(Z2.fold)} + ${f(2*(1-Z2.fold))} * s) / (w - xc);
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
  float zb = ${h7(D4,"t")};
  float dBk = (zb - ${f(E4.t)} - p.z) * 0.95;
  return max(rinter(dO, dF, ${f(E4.rim)}), dBk);
}

/** The dock's egg-shaped opening in its (z, y) plane, grown by grow mm. */
float dockEgg(vec2 zy, float grow) {
  float dy = zy.y - ${f(S2.y)};
  float rz = ${f(S2.rz)} * (1.0 - ${f(S2.egg)} * clamp(dy / ${f(S2.ry)}, -1.0, 1.0)) + grow;
  return sdEll(vec2(zy.x - ${f(S2.z)}, dy), vec2(rz, ${f(S2.ry)} + grow));
}
// ---- the body --------------------------------------------------------------------------------------
float mapBody(vec3 p, vec3 fr) {
  float n = sqrt(1.0 + fr.y * fr.y + fr.z * fr.z);
  float dF = (p.z - (fr.x - ${f(E4.t-.6)})) / n;
  float dO = max(outline2(p.xy) + ${f(X1.inset)}, abs(p.x) - ${f(X1.halfW)});
  float dBot = (${f(X1.bot0)} + ${f(X1.botK)} * p.z - p.y) / ${f(Math.hypot(1,X1.botK))};
  float d = max(max(dO, dF), max(-p.z, dBot));
  // the scooped top: outside the ellipse round the cable's saddle
  d = rinter(d, -sdEll(vec2(p.z, p.y - ${f(X1.sy)}), vec2(${f(X1.sa)}, ${f(X1.sb)})), 4.0);
  // the dock: an egg-shaped tunnel into the right side, wider below its middle
  float dock = max(dockEgg(p.zy, 0.0), ${f(X1.halfW-S2.depth)} - p.x);
  return smax(d, -dock, 3.0);
}

// ---- the handle (docked) and the J1772 adapter ------------------------------------------------------
const vec3 H_P0 = ${Z1(Q.p0)};
const vec3 H_T = ${Z1(Q.t)};
const vec3 H_N = ${Z1(Q.n)};
const vec3 H_B = ${Z1(Q.b)};
const vec3 H_PJ = ${Z1(Q.bend.p)};
const vec3 H_PS = ${Z1(Q.seam.p)};
const vec3 H_TS = ${Z1(Q.seam.t)};
const vec3 H_NS = ${Z1(Q.seam.n)};
/**
 * Where p is along the handle (see model.ts): (s, up, across). s is the distance along the centre
 * line from where it leaves the side of the unit (negative inside the dock); up is toward the top,
 * the outside of the bend. Exact along each piece: straight from the nose to the bend, the bend
 * (an arc), and the boot.
 */
vec3 handleAt(vec3 p) {
  float across = dot(p - H_P0, H_B);
  vec3 q = p - H_PS;
  if (dot(q, H_TS) > 0.0) return vec3(${f(Q.body)} + dot(q, H_TS), -dot(q, H_NS), across);
  q = p - H_PJ;
  if (dot(q, H_T) > 0.0) {
    float qt = dot(q, H_T);
    float qn = dot(q, H_N) - ${f(1/Q.k)};
    return vec3(${f(Q.bendAt)} + atan(qt, -qn) * ${f(1/Q.k)}, length(vec2(qt, qn)) - ${f(1/Q.k)}, across);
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
  float r = ${f(Q.r0)} + ${f((Q.r1-Q.r0)/Q.body)} * clamp(s, 0.0, ${f(Q.body)});
  float u = clamp((s - ${f(Q.body)}) / ${f(Q.shoulder)}, 0.0, 1.0);
  r *= 1.0 - ${f(1-Q.shoulderIn)} * (1.0 - cos(u * 1.5708));
  float v = clamp((s - ${f(Q.body+Q.shoulder)}) / ${f(Q.boot)}, 0.0, 1.0);
  float e = ((-1.1 * v + 1.5) * v + 0.6) * v;
  r = mix(r, ${f(Q.bootEnd)}, e);
  return vec2(r, r * mix(0.95, 1.0, v));
}
/** The glossy panel along the top, in (s, distance across the surface from the top's middle line): negative inside. */
float handlePanel(float s, float w) {
  return sdBox2(vec2(s - ${f((Q.body-7-12)/2)}, w), vec2(${f((Q.body-7+12)/2-9)}, 3.5)) - 9.0;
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
  return max(rinter(d, h.x - ${f(Q.end)}, 0.8), -70.0 - h.x);
}
/**
 * The J1772 adapter, latched in the dock (Tesla's renders and studio photos): it fills the
 * egg-shaped tunnel, its back face set 7 mm into the opening (the hairline round it is drawn in its
 * shading), with its release button near the top. With the handle docked, the handle's nose goes in
 * through a collar standing a little proud of that face; with the handle out, the face shows the
 * NACS socket.
 */
float sdAdapterBody(vec3 p) {
  vec2 q = vec2(dockEgg(p.zy, 0.0), abs(p.x - ${f((X1.halfW-7+X1.halfW-S2.depth)/2)}) - ${f((S2.depth-7)/2)});
  return min(max(q.x, q.y), 0.0) + length(max(q + 2.0, 0.0)) - 2.0;
}
float sdAdapterButton(vec3 p) {
  return sdBox(p - vec3(${f(X1.halfW-6.6)}, ${f(h8.y)}, ${f(h8.z)}), vec3(0.4, 5.0, 10.0)) - 2.2;
}
float sdCollar(vec3 p, vec3 h) {
  float d = sdEll(h.yz, vec2(${f(Q.r0+2)}, ${f(Q.r0*.95+2)}));
  return max(rinter(d, p.x - ${f(X1.halfW-3.5)}, 1.0), -40.0 - h.x);
}
vec2 mapAdapter(vec3 p) {
  vec2 res = vec2(sdAdapterBody(p), M_ADAPTER);
  return opU(res, vec2(sdAdapterButton(p), M_BUTTON));
}
vec2 mapHandle(vec3 p) {
  vec3 h = handleAt(p);
  vec2 res = vec2(sdHandle(h), h.x > ${f(Q.body+Q.shoulder)} ? M_RELIEF : M_HANDLE);
  return opU(res, vec2(sdCollar(p, h), M_ADAPTER));
}

// ---- the cable --------------------------------------------------------------------------------------
${g8.map((H,r)=>I0(`cableW${r}`,H,v8)).join(`
`)}
${y8.map((H,r)=>I0(`cableP${r}`,H,v8)).join(`
`)}

float mapCable(vec3 p) {
  float d = 1e5;
  if (uPlugged > 0.5) {
${y8.map((H,r)=>`    if (cableP${r}Box(p) < d) d = min(d, cableP${r}(p));`).join(`
`)}
  } else {
${g8.map((H,r)=>`    if (cableW${r}Box(p) < d) d = min(d, cableW${r}(p));`).join(`
`)}
  }
  return d;
}

vec2 mapObj(vec3 p) {
  vec2 res = vec2(1e5, 0.0);
  float bb = sdBox(p - vec3(0.0, 0.0, 76.0), vec3(82.0, ${f(A7+3)}, 78.0));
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
  const float HW = ${f(d2.w/2)};
  const float HH = ${f(d2.h/2)};
  const float S = ${f(d2.stroke/2)};
  p.y -= ${f(d2.y)};
  float d = 1e5;
  vec2 q;
  // T: a top bar and a stem
  q = p - vec2(${f(d2.x[0])}, 0.0);
  d = min(d, sdBox2(q - vec2(0.0, HH - S), vec2(HW, S)));
  d = min(d, sdBox2(q - vec2(0.0, -S), vec2(S * 0.75, HH - S)));
  // E: three bars
  q = p - vec2(${f(d2.x[1])}, 0.0);
  d = min(d, sdBox2(q - vec2(0.0, HH - S), vec2(HW, S)));
  d = min(d, sdBox2(q, vec2(HW, S)));
  d = min(d, sdBox2(q + vec2(0.0, HH - S), vec2(HW, S)));
  // S: top bar, left drop, middle bar, right drop, bottom bar
  q = p - vec2(${f(d2.x[2])}, 0.0);
  d = min(d, sdBox2(q - vec2(0.0, HH - S), vec2(HW, S)));
  d = min(d, sdBox2(q - vec2(-HW + S, HH * 0.5), vec2(S, HH * 0.5)));
  d = min(d, sdBox2(q, vec2(HW, S)));
  d = min(d, sdBox2(q - vec2(HW - S, -HH * 0.5), vec2(S, HH * 0.5)));
  d = min(d, sdBox2(q + vec2(0.0, HH - S), vec2(HW, S)));
  // L: a stem and a foot
  q = p - vec2(${f(d2.x[3])}, 0.0);
  d = min(d, sdBox2(q - vec2(-HW + S, 0.0), vec2(S, HH)));
  d = min(d, sdBox2(q + vec2(0.0, HH - S), vec2(HW, S)));
  // A: a top bar over an arch (crossbar and two legs)
  q = p - vec2(${f(d2.x[4])}, 0.0);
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
      float slot = sdBox2(p.xy - vec2(${f(_2.x)}, ${f((_2.top+_2.bottom)/2)}), vec2(${f(_2.w/2)}, ${f((_2.top-_2.bottom)/2)})) - 0.4;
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
      float word = sdWordmark(vec2((h.x - 44.0) * 2.0, w * 2.0 + ${f(d2.y)})) * 0.5;
      float ink2 = (1.0 - smoothstep(-aa, aa, word)) * inP;
      mt.alb = mix(mt.alb, vec3(0.42, 0.43, 0.44), ink2);
      mt.rough = mix(mt.rough, 0.4, ink2);
      // a fine groove along each side, low down
      float groove = (1.0 - smoothstep(0.2, 0.2 + aa, abs(abs(a.x) - 1.95) * r.x)) * step(6.0, h.x) * (1.0 - step(${f(Q.body-10)}, h.x));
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
    float cs = 1.0 - smoothstep(0.2, 0.5 + aa, abs(h.x - ${f(Q.body+Q.shoulder)}));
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
        vec2 s = vec2(p.z - ${f(u8.z)}, p.y - ${f(u8.y)});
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
  float tF = rd.y < 0.0 ? (${f(x8)} - ro.y) / rd.y : 1e9;
  float tW = rd.z < 0.0 ? (${f(f8)} - ro.z) / rd.z : 1e9;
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
  float corner = isFloor ? p.z - ${f(f8)} : p.y - ${f(x8)};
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
`,Z8=new I4("tesla",RL,["uDark","uLayer","uPlugged","uBare","uFace","uFaceMetal"]),N4=()=>Z8.available(),dH=H=>Z8.onRestore(H);function S8(H,r,e,t,C,V,i,o=!0){return Z8.draw(H,(L,a)=>{L.uniform1f(a.uDark,r.dark?1:0),L.uniform1f(a.uLayer,e==="backdrop"?0:e==="objects"?1:2),L.uniform1f(a.uPlugged,r.plugged?1:0),L.uniform1f(a.uBare,r.bare?1:0);let n=A8[r.faceplate??"white"];L.uniform3fv(a.uFace,n.rgb),L.uniform1f(a.uFaceMetal,n.metal)},t,C,V,i,o)}var _8=H=>H.getContext("2d"),z4=class{constructor(r){this.root=r;this.keys={back:"",obj:""};this.slow=!1}reset(){this.keys={back:"",obj:""}}canvases(){let r=this.root.querySelector("canvas.wc-back"),e=this.root.querySelector("canvas.wc-obj");return r&&e?[r,e]:void 0}density(r){let e=r.clientWidth;if(!e)return 0;let t=typeof window<"u"?Math.min(2.5,window.devicePixelRatio||1):1;return Math.max(.5,Math.min(3,e*t/N1[0]))}crossFade(r,e){let t=this.root.querySelector("canvas.wc-prev"),C=t&&_8(t);!t||!C||(t.width=e.width,t.height=e.height,C.drawImage(r,0,0),C.drawImage(e,0,0),t.style.transition="none",t.style.opacity="1",t.offsetWidth,t.style.transition="opacity 0.7s ease",t.style.opacity="0")}paint(r,e,t=!1){if(!N4())return!1;let C=this.canvases();if(!C)return!0;let[V,i]=C,o=this.density(i);if(!o)return!0;let L=Math.round(N1[0]*o),a=Math.round(N1[1]*o);(i.width!==L||i.height!==a)&&(i.width=V.width=L,i.height=V.height=a,this.reset());let n=e==="final",s=r.plugged?1:0;t&&this.pose!==void 0&&s!==this.pose&&this.keys.obj&&this.crossFade(V,i),this.pose=s;let M=`${L}|${r.dark}|${s}|${e}`;if(M!==this.keys.back){let d=_8(V);if(!d)return!0;let m=o*(n?.6:.4);S8(u7,r,"backdrop",{x:0,y:0,w:N1[0],h:N1[1]},m,d,{x:0,y:0,w:L,h:a}),this.keys.back=M}let l=`${L}|${r.dark}|${s}|${r.faceplate??"white"}|${e}`;if(l!==this.keys.obj){let d=_8(i);if(!d)return!0;let m=n&&!this.slow?Math.min(2,Math.sqrt(24e5/(L*a))):Math.min(1,1.6/o),A=performance.now();S8(u7,r,"objects",{x:0,y:0,w:N1[0],h:N1[1]},o*m,d,{x:0,y:0,w:L,h:a}),n&&performance.now()-A>400&&(this.slow=!0),this.keys.obj=l}return!0}};var BL="1734412-52-F",FL=(H="tesla_wall_connector")=>({status:`sensor.${H}_status`,connected:`binary_sensor.${H}_vehicle_connected`,contactor:`binary_sensor.${H}_contactor_closed`,power:`sensor.${H}_total_power`,session:`sensor.${H}_session_energy`,lifetime:`sensor.${H}_energy`,current:`sensor.${H}_vehicle_current`,gridV:`sensor.${H}_grid_voltage`,gridHz:`sensor.${H}_grid_frequency`,handleT:`sensor.${H}_handle_temperature`,pcbT:`sensor.${H}_pcb_temperature`,mcuT:`sensor.${H}_mcu_temperature`,ia:`sensor.${H}_phase_a_current`,ib:`sensor.${H}_phase_b_current`,ic:`sensor.${H}_phase_c_current`,va:`sensor.${H}_phase_a_voltage`,vb:`sensor.${H}_phase_b_voltage`,vc:`sensor.${H}_phase_c_voltage`,rssi:`sensor.${H}_wifi_rssi`}),DL=["booting","not_connected","connected","ready","negotiating","error","charging_finished","waiting_car","charging_reduced","charging"];function pH(H={}){let r=FL(),e=h=>`Tesla Wall Connector ${h}`,t={entity_category:"diagnostic"},C={state_class:"measurement"},V=(h,p,c,y,Z,S=!0)=>({entity_id:h,state:y,attributes:{friendly_name:e(c),...Z},reg:{translation_key:p,...S?t:{}}}),i={device_class:"temperature",unit_of_measurement:"\xB0F",...C},o={device_class:"current",unit_of_measurement:"A",...C},L={device_class:"voltage",unit_of_measurement:"V",...C},a=[V(r.status,"status","Status","not_connected",{device_class:"enum",options:DL},!1),{entity_id:r.connected,state:"off",attributes:{friendly_name:e("Vehicle connected"),device_class:"plug"},reg:{translation_key:"vehicle_connected",...t}},{entity_id:r.contactor,state:"off",attributes:{friendly_name:e("Contactor closed"),device_class:"battery_charging"},reg:{translation_key:"contactor_closed",...t}},V(r.power,"total_power_w","Total power","0.0",{device_class:"power",unit_of_measurement:"kW",...C},!1),V(r.session,"session_energy_wh","Session energy","18.62",{device_class:"energy",unit_of_measurement:"kWh",state_class:"total_increasing"},!1),V(r.lifetime,"energy_kwh","Lifetime energy","6417.85",{device_class:"energy",unit_of_measurement:"kWh",state_class:"total_increasing"},!1),V(r.current,"vehicle_current_a","Vehicle current","0.0",o),V(r.gridV,"grid_v","Grid voltage","242.1",L),V(r.gridHz,"grid_hz","Grid frequency","59.996",{device_class:"frequency",unit_of_measurement:"Hz",...C}),V(r.handleT,"handle_temp_c","Handle temperature","64.9",i),V(r.pcbT,"pcba_temp_c","PCB temperature","78.3",i),V(r.mcuT,"mcu_temp_c","MCU temperature","86.5",i),V(r.ia,"current_a_a","Phase A current","0.0",o),V(r.ib,"current_b_a","Phase B current","0.0",o),V(r.ic,"current_c_a","Phase C current","0.0",o),V(r.va,"voltage_a_v","Phase A voltage","121.2",L),V(r.vb,"voltage_b_v","Phase B voltage","120.9",L),V(r.vc,"voltage_c_v","Phase C voltage","0.0",L),V(r.rssi,"wifi_rssi","Wi-Fi RSSI","-58",{device_class:"signal_strength",unit_of_measurement:"dBm",...C})],n=[{dur:26,status:"not_connected",plugged:!1,amps:0},{dur:3,status:"connected",plugged:!0,amps:0},{dur:3,status:"negotiating",plugged:!0,amps:0},{dur:40,status:"charging",plugged:!0,amps:48},{dur:14,status:"charging_reduced",plugged:!0,amps:24},{dur:22,status:"charging_finished",plugged:!0,amps:0}],s=0,M=n[0].dur,l=0,d=18.62,m=6417.85,A=64.9,v=78.3,u=(h,p)=>{h.set(r.status,p.status),h.set(r.connected,p.plugged?"on":"off"),p.status==="connected"&&(d=0,h.set(r.session,"0.00"))};return{platform:"tesla_wall_connector",device:K("demo_tesla_wall_connector","Tesla","Wall Connector","Tesla Wall Connector",{model_id:H.partNumber??BL,serial_number:"PGT23000000001",sw_version:"26.34.0",area_id:"garage"}),entities:a,tick(h,p){if(!H.simulate)return;M-=p,M<=0&&(s=(s+1)%n.length,M=n[s].dur,u(h,n[s]));let c=n[s];l+=Math.max(-8*p,Math.min(8*p,c.amps-l)),c.amps===0&&l<.4&&(l=0);let y=l>.05;h.set(r.contactor,y?"on":"off");let Z=241.6+Math.sin(h.time/7)*.6-l*.035,S=Z*l/1e3;h.set(r.current,l.toFixed(1)),h.set(r.ia,l.toFixed(1)),h.set(r.ib,l.toFixed(1)),h.set(r.gridV,Z.toFixed(1)),h.set(r.va,(Z/2+.2).toFixed(1)),h.set(r.vb,(Z/2-.2).toFixed(1)),h.set(r.power,S.toFixed(2));let w=S*p*60/3600;d+=w,m+=w,y&&(h.set(r.session,d.toFixed(2)),h.set(r.lifetime,m.toFixed(2)));let k=64.9+(l/48)**2*41;A+=(k-A)*Math.min(1,p/18);let P=78.3+(l/48)**2*30;v+=(P-v)*Math.min(1,p/25),h.set(r.handleT,A.toFixed(1)),h.set(r.pcbT,v.toFixed(1)),h.set(r.mcuT,(v+8.2).toFixed(1))}}}var EL={booting:"booting",not_connected:"idle",connected:"connecting",ready:"plugged",negotiating:"connecting",error:"fault",charging_finished:"complete",waiting_car:"waiting",charging_reduced:"reduced",charging:"charging"},IL={booting:"Booting",charging:"Charging",charging_finished:"Charging finished",charging_reduced:"Charging (reduced)",connected:"Vehicle connected",error:"Error",negotiating:"Negotiating connection",not_connected:"Vehicle not connected",ready:"Ready to charge",waiting_car:"Waiting for car"},mH=["tesla_wall_connector"],G4=["handle_temp","pcb_temp","mcu_temp"],h5={handle_temp:{hot:78,clear:58,name:"handle"},pcb_temp:{hot:100,clear:80,name:"PCB"},mcu_temp:{hot:85,clear:65,name:"MCU"}};function NL(H){return H>=-60?{word:"strong",icon:Te,weak:!1}:H>=-70?{word:"good",icon:Oe,weak:!1}:H>=-80?{word:"fair",icon:$e,weak:!1}:{word:"weak",icon:ke,weak:!0}}var cH=H=>H.charAt(0).toUpperCase()+H.slice(1);function AH(H){return/tesla/.test(H.manufacturer)||/wall connector/.test(`${H.model} ${H.name}`)||/^\d{7}-\d{2}-[a-z0-9]$/.test(H.modelId||H.model)}var v7=class extends C1{constructor(){super(...arguments);this.primaryRole="status";this.viewBox=N1;this.defaultName="Tesla Universal Wall Connector";this.roleSpecs={status:{domains:["sensor"],keys:["status"],deviceClasses:["enum"],patterns:[/_status$/],filter:e=>!/code/.test(e.objectId)},connected:{domains:["binary_sensor"],keys:["vehicle_connected"],deviceClasses:["plug"],patterns:[/vehicle_connected$/]},contactor:{domains:["binary_sensor"],keys:["contactor_closed"],deviceClasses:["battery_charging"],patterns:[/contactor_closed$/]},power:{domains:["sensor"],keys:["total_power_w"],deviceClasses:["power"],units:["W","kW"],patterns:[/total_power$/,/_power$/]},session:{domains:["sensor"],keys:["session_energy_wh"],deviceClasses:["energy"],patterns:[/session_energy$/]},lifetime:{domains:["sensor"],keys:["energy_kwh"],deviceClasses:["energy"],patterns:[/_energy$/,/lifetime_energy$/],filter:e=>!/session/.test(e.objectId)},current:{domains:["sensor"],keys:["vehicle_current_a"],deviceClasses:["current"],units:["A"],patterns:[/vehicle_current$/]},grid_v:{domains:["sensor"],keys:["grid_v"],deviceClasses:["voltage"],units:["V"],patterns:[/grid_voltage$/]},grid_hz:{domains:["sensor"],keys:["grid_hz"],deviceClasses:["frequency"],patterns:[/grid_frequency$/]},handle_temp:{domains:["sensor"],keys:["handle_temp_c"],deviceClasses:["temperature"],patterns:[/handle_temperature$/]},pcb_temp:{domains:["sensor"],keys:["pcba_temp_c"],deviceClasses:["temperature"],patterns:[/pcb_temperature$/]},mcu_temp:{domains:["sensor"],keys:["mcu_temp_c"],deviceClasses:["temperature"],patterns:[/mcu_temperature$/]},rssi:{domains:["sensor"],keys:["wifi_rssi"],deviceClasses:["signal_strength"],patterns:[/wifi_rssi$/]}}}static getConfigElement(){return document.createElement("tesla-wall-connector-card-editor")}static getStubConfig(e){return b1(e,mH,AH)}getCardSize(){return 7}demoFixture(){return pH({simulate:!0})}hasPower(){return!1}isOn(){let e=this.mode();return e==="charging"||e==="reduced"}defaultDevice(e){return q1(e,mH,AH)[0]}disconnectedCallback(){super.disconnectedCallback(),this.unRestore?.(),this.unRestore=void 0,this.ro?.disconnect(),this.ro=void 0,this.stage=void 0}mode(){let e=this.ent("status");if(!e||e.state==="unavailable")return"offline";let t=EL[e.state];return t||(this.st("contactor")==="on"?"charging":this.st("connected")==="on"?"plugged":"idle")}plugged(){return this.st("connected")==="on"?!0:this.st("connected")==="off"?!1:["connecting","plugged","waiting","charging","reduced","complete"].includes(this.mode())}kw(){let e=this.num("power");if(e!==void 0)return this.ent("power")?.attributes.unit_of_measurement==="W"?e/1e3:e}kwh(e){let t=this.num(e);if(t===void 0)return;let C=this.ent(e)?.attributes.unit_of_measurement;return C==="Wh"?t/1e3:C==="MWh"?t*1e3:t}tempUnit(e){return this.ent(e)?.attributes.unit_of_measurement??"\xB0C"}toC(e,t){return/F/.test(t)?(e-32)*5/9:t==="K"?e-273.15:e}fromC(e,t){return/F/.test(t)?e*9/5+32:t==="K"?e+273.15:e}readings(){let e=[];for(let t of G4){let C=this.num(t);if(C===void 0)continue;let V=this.toC(C,this.tempUnit(t)),{hot:i,clear:o}=h5[t];e.push({role:t,heat:V>=i?"hot":V>=o?"warm":"cool",margin:i-V})}return e.sort((t,C)=>t.margin-C.margin)}tempText(e){return`${this.fmt(this.num(e),0)} ${this.tempUnit(e)}`}clearText(e){let t=this.tempUnit(e);return`${this.fmt(this.fromC(h5[e].clear,t),0)} ${t}`}light(){switch(this.mode()){case"offline":return"off";case"booting":return"startup";case"idle":return"standby";case"connecting":return"connecting";case"charging":case"reduced":return"charging";case"fault":return"fault";default:return"waiting"}}statusText(){let e=this.ent("status");if(!e)return"Not found";let t=this.mode();if(t==="offline")return"Offline";let C=this.h?.formatEntityState?.(e),V=C&&C!==e.state?C:IL[e.state]??e.state;if(t==="charging"||t==="reduced"){let i=this.kw();return i!==void 0?`${V} \xB7 ${this.fmt(i,1)} kW`:V}return V}alerts(){let e=[];switch(this.mode()){case"offline":e.push({icon:u0,tone:"warn",text:"Home Assistant can't reach the Wall Connector over Wi-Fi. It still charges on its own."});break;case"fault":{let t="Fault: charging has stopped. The light bar on the unit says why: solid red is an internal fault (turn the breaker off for 5 s); red blinks count the fault: 1 ground fault, 2 poor ground, 3 too hot, 6 overvoltage, 7 car overcurrent.",C=this.readings()[0];if(C&&C.heat!=="cool"){let{name:V}=h5[C.role];t+=C.heat==="hot"?` The ${V} is at ${this.tempText(C.role)}, so it's most likely 3 blinks, too hot. It starts again once the ${V} is below ${this.clearText(C.role)}.`:` The ${V} is still warm (${this.tempText(C.role)}), so it may be 3 blinks, too hot. If so, it starts again once the ${V} is below ${this.clearText(C.role)}.`}e.push({icon:d1,tone:"error",text:t});break}case"reduced":{let t=this.readings(),C=t[0],V;if(!C)V="Charging at reduced current: the Wall Connector is holding the current down, for example because it or the handle is hot, or it is sharing the circuit with another Wall Connector.";else if(C.heat==="hot"){let{name:o}=h5[C.role];V=`Charging at reduced current because it's hot: the ${o} is at ${this.tempText(C.role)}. It holds the current down until the ${o} is below ${this.clearText(C.role)}, then goes back to full.`}else if(C.heat==="warm"){let{name:o}=h5[C.role];V=`Charging at reduced current, probably from heat: the ${o} is at ${this.tempText(C.role)}. After cutting back for heat, it waits for the ${o} to cool below ${this.clearText(C.role)}.`}else V=`Charging at reduced current, but not from heat (${G4.filter(L=>t.some(a=>a.role===L)).map(L=>`${h5[L].name} ${this.tempText(L)}`).join(", ")}). It is more likely sharing the circuit with another Wall Connector.`;let i=C?.heat==="hot";e.push({icon:i?d1:$1,tone:i?"warn":"info",text:V});break}case"waiting":e.push({icon:$1,tone:"info",text:"Plugged in, but the car isn't asking for power, for example while it waits for a scheduled charge."});break;case"booting":e.push({icon:$1,tone:"info",text:"Starting up: every LED lights for a few seconds, then the green ones show the size of its breaker."});break}return e}stats(){let e=[],t=this.kw(),C=this.num("current");if(this.ent("power")&&e.push({key:"power",label:"Power",icon:_5,value:this.fmt(t,t!==void 0&&t<10?2:1),unit:"kW",sub:C!==void 0?`${this.fmt(C,0)} A`:void 0,entity:this.eid("power")}),this.ent("session")&&e.push({key:"session",label:"Session",icon:p0,value:this.fmt(this.kwh("session"),1),unit:"kWh",sub:this.plugged()?"since plugged in":"last session",entity:this.eid("session")}),this.ent("lifetime")){let o=this.kwh("lifetime"),L=o!==void 0&&o>=1e4;e.push({key:"lifetime",label:"Lifetime",icon:fe,value:this.fmt(L?o/1e3:o,L?1:0),unit:L?"MWh":"kWh",entity:this.eid("lifetime")})}let V=this.readings()[0],i=V&&V.heat!=="cool"?V.role:G4.find(o=>this.ent(o));if(i){let o=G4.filter(L=>L!==i&&this.num(L)!==void 0);e.push({key:"temperature",label:cH(h5[i].name),icon:z1,value:this.fmt(this.num(i),0),unit:this.tempUnit(i),sub:o.length?o.map(L=>`${cH(h5[L].name)} ${this.fmt(this.num(L),0)}\xB0`).join(" \xB7 "):void 0,tone:V?.role===i?V.heat==="hot"?"error":V.heat==="warm"?"warn":void 0:void 0,entity:this.eid(i)})}if(this.ent("grid_v")||this.ent("grid_hz")){let o=this.num("grid_v"),L=this.num("grid_hz"),a=o!==void 0||L===void 0?!!this.ent("grid_v"):!1;e.push({key:"grid",label:"Grid",icon:u3,value:a?this.fmt(o,0):this.fmt(L,2),unit:a?"V":"Hz",sub:a&&L!==void 0?`${this.fmt(L,2)} Hz`:void 0,entity:this.eid(a?"grid_v":"grid_hz")})}if(this.ent("rssi")){let o=this.num("rssi"),L=o!==void 0?NL(o):void 0;e.push({key:"wifi",label:"Wi-Fi",icon:L?.icon??u0,value:this.fmt(o,0),unit:this.ent("rssi")?.attributes.unit_of_measurement??"dBm",sub:L?.word,tone:L?.weak?"warn":void 0,entity:this.eid("rssi")})}return e}view(){return{light:this.light(),dark:this.dark}}renderStage(){return nH(this.view(),this.uid,N4())}renderOverlay(){if(!this.ent("status"))return b;let e=this.mode(),t=this.kw(),C=this.num("current"),V=this.kwh("session"),i=(s,M)=>s!==void 0?`${this.fmt(s,1)} kWh ${M}`:void 0,o,L="",a=this.statusText(),n;switch(e){case"charging":case"reduced":o=x`${this.fmt(t,1)}<span class="u">kW</span>`,a=e==="reduced"?"Charging \xB7 reduced":"Charging",n=[C!==void 0?`${this.fmt(C,0)} A`:"",V!==void 0?`${this.fmt(V,1)} kWh`:""].filter(Boolean).join(" \xB7 ")||void 0;break;case"complete":o="Charged",n=i(V,"added");break;case"plugged":case"waiting":case"connecting":o="Plugged in";break;case"fault":o="Fault",L="fault";break;case"booting":o="Starting";break;case"offline":o="Offline",L="dim",a="No reports";break;default:o="Standby",n=V!==void 0?`Last ${this.fmt(V,1)} kWh`:void 0}return x`<div class="hero left">
      <div class="big ${L}">${o}</div>
      <div class="cap">${a}</div>
      ${n?x`<div class="cap2">${n}</div>`:b}
    </div>`}paint(e){this.stage?.paint({plugged:this.plugged(),dark:this.dark,faceplate:LH(this._config?.faceplate)},e,this.animationsEnabled)}updated(e){if(super.updated(e),!this.stage){this.stage=new z4(this.renderRoot),this.unRestore=dH(()=>{this.stage?.reset(),this.paint("final")});let t=this.renderRoot.querySelector("canvas.wc-obj");t&&typeof ResizeObserver<"u"&&(this.ro=new ResizeObserver(()=>this.paint("final")),this.ro.observe(t))}this.paint("final")}};v7.styles=[r1,n1,E`${g1(sH)}`,E`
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
    `];var n0={matte_black:{label:"Matte black",alb:[.019,.0193,.0205],f0:[.04,.04,.043],rough:.46,grain:.05,coat:.006},satin_nickel:{label:"Satin nickel",f0:[.64,.6,.53],rough:.4,brush:.75,grain:.1},satin_chrome:{label:"Satin chrome",f0:[.6,.62,.65],rough:.34,brush:.75,grain:.09},bright_chrome:{label:"Bright chrome",f0:[.8,.81,.83],rough:.05},aged_bronze:{label:"Aged bronze",f0:[.07,.042,.028],rough:.42,brush:.2,grain:.07,wear:[.42,.21,.09],coat:.012},polished_brass:{label:"Polished brass",f0:[.93,.7,.3],rough:.06},satin_brass:{label:"Satin brass",f0:[.8,.62,.32],rough:.4,brush:.75,grain:.1},black_stainless:{label:"Black stainless",f0:[.115,.115,.125],rough:.3,brush:.85,grain:.1},white:{label:"White",alb:[.6,.6,.59],f0:[.045,.045,.045],rough:.3,coat:.05}};function J0(H){return H==="level_lock_plus"?"level_lock_pro":H}var uH={label:"Level Lock Pro",styles:{round:"Round"},finish:"matte_black",view:"interior"},w2={level_lock_pro:uH,level_lock_plus:{...uH,label:"Level Lock+"},schlage_encode_plus:{label:"Schlage Encode Plus",styles:{century:"Century (modern)",camelot:"Camelot (traditional)"},finish:"matte_black",view:"exterior"},deadbolt:{label:"Generic deadbolt",styles:{round:"Round rose",square:"Square rose"},finish:"satin_nickel",view:"interior"}},zL={level:"level_lock_pro",level_lock:"level_lock_pro",level_pro:"level_lock_pro",level_plus:"level_lock_plus",schlage:"schlage_encode_plus",schlage_encode:"schlage_encode_plus",encode:"schlage_encode_plus",encode_plus:"schlage_encode_plus",generic:"deadbolt"};function s0(H){let r=String(H||"").toLowerCase().replace(/\+/g,"_plus").replace(/[\s_-]+/g,"_");return r in w2?r:zL[r]||null}var i2=220,H1=i2/2,j4=H=>H<0?0:H>1?1:H,P1=H=>(H=H<0?0:H>1?1:H,H*H*(3-2*H)),y7=(H,r,e)=>Math.sqrt(H*H+r*r)-e,x7=(H,r,e,t,C)=>{let V=Math.abs(H)-e+C,i=Math.abs(r)-t+C,o=V>0?V:0,L=i>0?i:0;return Math.sqrt(o*o+L*L)+Math.min(Math.max(V,i),0)-C},GL=(H,r,e,t)=>{let C=r-(r<-e?-e:r>e?e:r);return Math.sqrt(H*H+C*C)-t};function v5(H,r){let e=H.length,t=Float64Array.from(H,V=>V[0]),C=Float64Array.from(H,V=>V[1]);return(V,i)=>{V=Math.abs(V);let o=1e9,L=!1;for(let a=1;a<e;a++){let n=t[a-1],s=C[a-1],M=t[a],l=C[a];l>i!=s>i&&V<(n-M)*(i-l)/(s-l)+M&&(L=!L);let d=M-n,m=l-s,A=V-n,v=i-s,u=d*d+m*m,h=u>0?j4((A*d+v*m)/u):0,p=A-d*h,c=v-m*h,y=p*p+c*c;y<o&&(o=y)}return(L?-1:1)*Math.sqrt(o)-r}}var _H=(H,r,e)=>{let t=H+e,C=r+e;return Math.min(Math.max(t,C),0)+Math.sqrt((t>0?t*t:0)+(C>0?C*C:0))-e},wH=(H,r,e)=>H>=0?-3*H:H<=-r?e:-H/r*e,u1=(H,r,e)=>{if(H>=0)return-3*H;if(H<=-r)return e;let t=1+H/r;return e*Math.sqrt(1-t*t)},hH=(H,r,e,t)=>{if(r<=0)return t;let C=-H/(r-H);return e+(t-e)*(C+.28*C*(1-C))},f7=(H,r)=>{let e=Math.imul(H,374761393)+Math.imul(r,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},R8=(H,r)=>{let e=Math.floor(H),t=Math.floor(r),C=H-e,V=r-t,i=C*C*(3-2*C),o=V*V*(3-2*V),L=f7(e,t),a=f7(e+1,t),n=f7(e,t+1),s=f7(e+1,t+1);return L+(a-L)*i+(n-L)*o+(L-a-n+s)*i*o},K4=(H,r)=>(R8(H*2.3,r*.045)*.6+R8(H*.8+17.3,r*.02+5.1)*.4)*2-1,Y0=(H,r)=>R8(H*2.9,r*2.9)*2-1,WL=H=>(H/=255,H<=.04045?H/12.92:Math.pow((H+.055)/1.055,2.4));function q0(H){let r=H.rough,e=H.f0,t=H.alb||[0,0,0],C=Math.max(e[0],e[1],e[2],.001),V=!H.alb;return{ar:t[0],ag:t[1],ab:t[2],fr:e[0],fg:e[1],fb:e[2],r2:r*r*.9,ihw:.5/(.2+r*.85),fmax:1-r*.75,k:H.brush||0,iat2:1/Math.pow(.07+r*.14,2),iab2:1/(.62*.62),grain:H.grain||0,coat:H.coat||0,wear:H.wear?1:0,wr:H.wear?H.wear[0]:0,wg:H.wear?H.wear[1]:0,wb:H.wear?H.wear[2]:0,pe:r<.12?6:r<.37?4:3,pk:H.torch!==void 0?H.torch:r<.12?.9:V?.55:.3,pr:V?e[0]/C:1,pg:V?e[1]/C:1,pb:V?e[2]/C:1}}var UL={body:1,trim:2,glass:3,gloss:4,cover:5,screen:6},w8=.004,k8=[.3,.17,.045];function kH(H){let r=q0(H),e=q0({...H,rough:H.rough*.88}),t=q0({alb:[.003,.0032,.004],f0:[.026,.028,.033],rough:.05,torch:.34}),C=q0({alb:[.006,.006,.007],f0:[.05,.051,.055],rough:.14,torch:.5}),V=q0({alb:[.019,.0193,.0205],f0:[.04,.04,.043],rough:.46,grain:.05,coat:.006}),i=q0({alb:[.0042,.0044,.005],f0:[.02,.021,.024],rough:.24,torch:.3});return{body:r,trim:e,glass:t,gloss:C,cover:V,screen:i,list:[null,r,e,t,C,V,i]}}var $H=H=>({f0:H.map(WL).map(e=>e*.86+.035),rough:.36,brush:.6,grain:.08}),vH=(H,r,e)=>{let t=Math.hypot(H,r,e);return[H/t,r/t,e/t]},fH=[{at:[-.52,-.64,.57],c:[4.3,4.25,4.15],size:.045,diff:.62,aniso:.5},{at:[.88,-.1,.46],c:[1.3,1.42,1.6],size:.02,diff:.18,aniso:.6},{at:[.05,-.93,.36],c:[2.3,2.3,2.35],size:.07,diff:.12,aniso:.3},{at:[-.2,.86,.47],c:[.26,.25,.25],size:.2,diff:.08,aniso:.3}].map(H=>{let r=vH(H.at[0],H.at[1],H.at[2]),e=vH(r[0],r[1],r[2]+1);return{x:r[0],y:r[1],z:r[2],hx:e[0],hy:e[1],hz:e[2],r:H.c[0],g:H.c[1],b:H.c[2],size:H.size,diff:H.diff,aniso:H.aniso}}),$8=[.3,.31,.33],Q0=[.04,.04,.041],O8=.1,xH=.2/H1,q4=.32,Q4=.55,T8=58,Y4=0,X4=0,J4=0;function OH(H,r,e,t,C,V,i,o){r+=C*xH,e+=V*xH;let L=1/Math.sqrt(r*r+e*e+t*t);r*=L,e*=L,t*=L;let a=2*t*r,n=2*t*e,s=2*t*t-1,M=.5-n*H.ihw;M=M<0?0:M>1?1:M,M=M*M*(3-2*M);let l=s>=0?1:.3+.7*P1(1+s*1.1),d=(Q0[0]+($8[0]-Q0[0])*M)*l,m=(Q0[1]+($8[1]-Q0[1])*M)*l,A=(Q0[2]+($8[2]-Q0[2])*M)*l,v=O8,u=O8,h=O8,p=H.coat,c=0,y=0,Z=0,S=i!==0||o!==0?H.k:0,w=0,k=0,P=0,U=0,G=0,I=0;if(S>0){let O=i*r+o*e;w=i-r*O,k=o-e*O,P=-t*O;let T=1/Math.sqrt(w*w+k*k+P*P);w*=T,k*=T,P*=T,U=e*P-t*k,G=t*w-r*P,I=r*k-e*w}for(let O=0;O<fH.length;O++){let T=fH[O],w1=T.size+H.r2,h1=Math.exp((a*T.x+n*T.y+s*T.z-1)/w1)*Math.sqrt(T.size/w1);if(S>0){let a1=r*T.hx+e*T.hy+t*T.hz;if(a1>.05){let R1=w*T.hx+k*T.hy+P*T.hz,t1=U*T.hx+G*T.hy+I*T.hz;h1+=(Math.exp(-(R1*R1*H.iat2+t1*t1*H.iab2)/(a1*a1))*T.aniso-h1)*S}else h1*=1-S}if(d+=T.r*h1,m+=T.g*h1,A+=T.b*h1,p>0){let a1=Math.exp((a*T.x+n*T.y+s*T.z-1)/(T.size+.02))*p;c+=T.r*a1,y+=T.g*a1,Z+=T.b*a1}let D1=r*T.x+e*T.y+t*T.z;D1>0&&(v+=T.r*D1*T.diff,u+=T.g*D1*T.diff,h+=T.b*D1*T.diff)}let W=1-t;W=W*W*W*W*W*H.fmax;let e1=H.fr,j=H.fg,_1=H.fb;if(H.wear){let O=(1-t)*2.4;O=O>1?1:O,O*=O,e1+=(H.wr-e1)*O,j+=(H.wg-j)*O,_1+=(H.wb-_1)*O}Y4=H.ar*v+(e1+(1-e1)*W)*d+c,X4=H.ag*u+(j+(1-j)*W)*m+y,J4=H.ab*h+(_1+(1-_1)*W)*A+Z}function TH(H,r,e,t,C,V,i){let o=i.x-C,L=i.y-V,a=1/Math.sqrt(o*o+L*L+T8*T8),n=T8*a,s=2*t*((r*o+e*L)*a+t*n)-n;if(s<=0)return 0;for(let M=H.pe;M>0;M--)s*=s;return s*n*H.pk*i.k}var qL=(()=>{let H=new Float32Array(4097);for(let r=0;r<=4096;r++){let e=Math.pow(r/2048,2);e>.6&&(e=.6+.4*(1-Math.exp(-(e-.6)/.4))),H[r]=255*(e<=.0031308?e*12.92:1.055*Math.pow(e,1/2.4)-.055)}return H})(),X0=H=>qL[H<=0?0:H>=4?4096:Math.sqrt(H)*2048|0],e9=new Float32Array(0),F8=new Float32Array(0),PH=H=>{e9.length<H&&(e9=new Float32Array(H),F8=new Float32Array(H))};function RH(H,r,e){let t=e*e,C=e/i2,V=i2/e,i=new Float32Array(t*3),o=new Float32Array(t),L=new Int8Array(t*3),a=new Uint8Array(t),n=H.layers;for(let l=n.length-1;l>=0;l--){let d=n[l],m=r[d.mat],A=UL[d.mat],v=d.brush,u=Math.max(1,Math.floor((d.box[0]+H1)*C)-1),h=Math.max(1,Math.floor((d.box[1]+H1)*C)-1),p=Math.min(e-2,Math.ceil((d.box[2]+H1)*C)+1),c=Math.min(e-2,Math.ceil((d.box[3]+H1)*C)+1),y=p-u+3,Z=c-h+3;PH(y*Z);let S=e9,w=F8;for(let k=0,P=0;k<Z;k++){let U=(h-1+k+.5)*V-H1;for(let G=0;G<y;G++,P++){let I=(u-1+G+.5)*V-H1,W=d.sdf(I,U);w[P]=W,S[P]=d.h(I,U,W)}}for(let k=1;k<Z-1;k++){let P=h-1+k,U=(P+.5)*V-H1;for(let G=1;G<y-1;G++){let I=k*y+G,W=w[I],e1=.5-W*C;if(e1<=0)continue;e1>1&&(e1=1);let j=P*e+u-1+G,_1=1-o[j];if(_1<.004)continue;let O=(u-1+G+.5)*V-H1,T=(S[I-1]-S[I+1])*.5*C,w1=(S[I-y]-S[I+y])*.5*C,h1=1/Math.sqrt(T*T+w1*w1+1);T*=h1,w1*=h1;let D1=d.occ?d.occ(O,U,W):1;for(let i1=l+1;i1<n.length;i1++){let x1=n[i1],B1=x1.z-d.z;if(B1<=0)continue;let Y2=B1*1.2+5;if(O<x1.box[0]-Y2||O>x1.box[2]+Y2||U<x1.box[1]-Y2||U>x1.box[3]+Y2)continue;let C3=.6+B1*.5;D1*=1-.5*P1(.5-x1.sdf(O-q4*B1,U-Q4*B1)/(2*C3));let f5=x1.sdf(O,U);f5>0&&(D1*=1-.34*Math.exp(-f5/(.6+B1*.2)))}let a1=0,R1=0,t1=0;if(v)if(v.r){let i1=O-v.x,x1=U-v.y,B1=Math.sqrt(i1*i1+x1*x1)+1e-6;a1=-x1/B1,R1=i1/B1,m.grain&&(t1=m.k?K4(B1,(i1*13+x1*7)/B1):Y0(O,U))}else a1=v.x,R1=v.y,m.grain&&(t1=m.k?K4(O*R1-U*a1,O*a1+U*R1):Y0(O,U));else m.grain&&(t1=Y0(O,U));if(OH(m,T,w1,h1,O,U,a1,R1),d.glare){let i1=d.glare(O,U);Y4+=i1,X4+=i1,J4+=i1*1.05}let f1=D1*(1+t1*m.grain),v1=_1*e1;i[j*3]+=Y4*f1*v1,i[j*3+1]+=X4*f1*v1,i[j*3+2]+=J4*f1*v1,o[j]+=v1,!a[j]&&e1>.5&&(a[j]=A,L[j*3]=T*127,L[j*3+1]=w1*127,L[j*3+2]=h1*127)}}}let s=new Uint8ClampedArray(t*4),M=H.outline||n[0].sdf;for(let l=0,d=0;l<e;l++){let m=(l+.5)*V-H1;for(let A=0;A<e;A++,d++){let v=o[d],u=v;if(v<.996){let c=(A+.5)*V-H1,y=.3*P1(.5-M(c-2.5,m-5.5)/22),Z=.34*P1(.5-M(c-.7,m-1.5)/4.4);u=v+(1-v)*(y+Z-y*Z)}if(u<.003)continue;let h=d*4,p=f7(A,l)-.5;s[h]=X0(i[d*3]/u)+p,s[h+1]=X0(i[d*3+1]/u)+p,s[h+2]=X0(i[d*3+2]/u)+p,s[h+3]=u*255}}return{px:e,rgba:s,nrm:L,mid:a}}function D8(H,r,e,t,C,V,i){let o=t.turn,L=e.px,a=L/i2,n=i2/L,s=C[o.mat],M=o.brush,l=Math.cos(V),d=Math.sin(V),m=q4*o.lift,A=Q4*o.lift,v=q4*l+Q4*d,u=Q4*l-q4*d,h=.6+o.lift*.5,p=o.rad+2,c=Math.max(1,Math.floor((o.cx-p+H1)*a)),y=Math.max(1,Math.floor((o.cy-p+H1)*a)),Z=Math.min(L-2,Math.ceil((o.cx+p+m+h+H1)*a)),S=Math.min(L-2,Math.ceil((o.cy+p+A+h+H1)*a)),w=Z-c+3,k=S-y+3;PH(w*k);let P=e9,U=F8;for(let G=0,I=0;G<k;G++){let W=(y-1+G+.5)*n-H1-o.cy;for(let e1=0;e1<w;e1++,I++){let j=(c-1+e1+.5)*n-H1-o.cx,_1=j*l+W*d,O=W*l-j*d,T=o.sdf(_1,O);U[I]=T,P[I]=o.h(_1,O,T)}}for(let G=1;G<k-1;G++){let I=y-1+G,W=(I+.5)*n-H1-o.cy;for(let e1=1;e1<w-1;e1++){let j=G*w+e1,_1=c-1+e1,O=(I*L+_1)*4,T=(_1+.5)*n-H1-o.cx,w1=U[j],h1=r[O],D1=r[O+1],a1=r[O+2],R1=r[O+3];if(o.lift>0&&R1>0&&w1>-1){let f1=T-m,v1=W-A,i1=1-.36*P1(.5-o.sdf(f1*l+v1*d,v1*l-f1*d)/(2*h));w1>0&&(i1*=1-.2*Math.exp(-w1/1.5)),h1*=i1,D1*=i1,a1*=i1}let t1=.5-w1*a;if(t1>0){t1>1&&(t1=1);let f1=T*l+W*d,v1=W*l-T*d,i1=(P[j-1]-P[j+1])*.5*a,x1=(P[j-w]-P[j+w])*.5*a,B1=1/Math.sqrt(i1*i1+x1*x1+1);i1*=B1,x1*=B1;let Y2=0,C3=0,f5=0;if(M)if(M.r){let k1=Math.sqrt(T*T+W*W)+1e-6;Y2=-W/k1,C3=T/k1,s.grain&&(f5=s.k?K4(k1,(f1*13+v1*7)/k1):Y0(f1,v1))}else Y2=M.x*l-M.y*d,C3=M.x*d+M.y*l,s.grain&&(f5=s.k?K4(f1*M.y-v1*M.x,f1*M.x+v1*M.y):Y0(f1,v1));else s.grain&&(f5=Y0(f1,v1));OH(s,i1,x1,B1,T+o.cx,W+o.cy,Y2,C3);let o9=(o.occ?o.occ(f1,v1,w1,v,u):1)*(1+f5*s.grain),$2=Y4*o9,O2=X4*o9,T2=J4*o9;if(o.ink){let k1=o.ink(f1,v1,a);$2+=(w8-$2)*k1,O2+=(w8-O2)*k1,T2+=(w8-T2)*k1}if(o.pin){let k1=o.pin(f1,v1,a);$2+=(k8[0]-$2)*k1,O2+=(k8[1]-O2)*k1,T2+=(k8[2]-T2)*k1}if($2=X0($2),O2=X0(O2),T2=X0(T2),i){let k1=TH(s,i1,x1,B1,T+o.cx,W+o.cy,i);k1>0&&($2+=(255-$2)*Math.min(1,k1*s.pr),O2+=(255-O2)*Math.min(1,k1*s.pg),T2+=(255-T2)*Math.min(1,k1*s.pb))}h1+=($2-h1)*t1,D1+=(O2-D1)*t1,a1+=(T2-a1)*t1,t1*255>R1&&(R1=t1*255)}H[O]=h1,H[O+1]=D1,H[O+2]=a1,H[O+3]=R1}}return[c,y,Z-c+1,S-y+1]}function BH(H,r,e,t){let{px:C,rgba:V,nrm:i,mid:o}=r,L=i2/C,a=e.list;H.set(V);for(let n=0,s=0;n<C;n++){let M=(n+.5)*L-H1;for(let l=0;l<C;l++,s++){let d=o[s];if(!d)continue;let m=a[d],A=TH(m,i[s*3]/127,i[s*3+1]/127,i[s*3+2]/127,(l+.5)*L-H1,M,t);if(A<=.004)continue;let v=s*4;H[v]+=(255-H[v])*Math.min(1,A*m.pr),H[v+1]+=(255-H[v+1])*Math.min(1,A*m.pg),H[v+2]+=(255-H[v+2])*Math.min(1,A*m.pb)}}}var K2=(H,r,e)=>({box:[H-e,r-e,H+e,r+e],sdf:(t,C)=>y7(t-H,C-r,e)}),gH=(H,r)=>({box:[-r,-r,r,r],sdf:(e,t)=>{let C=Math.sqrt(e*e+t*t);return Math.max(C-r,H-C)}}),P8=(H,r,e,t,C)=>({box:[H-e,r-t,H+e,r+t],sdf:(V,i)=>x7(V-H,i-r,e,t,C)}),i0=(H,r)=>({r:1,x:H,y:r}),o0={r:0,x:0,y:1},B8=(H,r,e,t,C)=>[[0,H+C],[r-C,H+C],[t-C,e-C],[0,e-C]],L0=Math.PI/2,a0=(H,r,e,t,C,V,i)=>Array.from({length:i+1},(o,L)=>{let a=C+(V-C)*L/i;return[H+e*Math.cos(a),r+t*Math.sin(a)]}),E8=H=>(H[0][0]=0,H[H.length-1][0]=0,H);function W4(H,r,e,t,C,V,i){return E8([...a0(0,e-3.2,t,e-3.2-r,-L0,0,16),...a0(t+3.2,e-3.2,3.2,3.2,Math.PI,L0,4),[H,e],[H,C],...a0(i+3.2,C+3.2,3.2,3.2,-L0,-Math.PI,4),...a0(0,C+3.2,i,V-C-3.2,0,L0,16)])}var QL=(H,r,e,t,C,V)=>E8([...a0(0,e,H,e-r,-L0,0,14),...a0(0,C,t,V-C,0,L0,14)]),yH=H=>{let r=C=>+C.toFixed(2),e=H.map(C=>`${r(C[0])} ${r(C[1])}`),t=H.slice(1,-1).reverse().map(C=>`${r(-C[0])} ${r(C[1])}`);return`<path d="M ${e.concat(t).join(" L ")} Z"/>`},U4=(H,r,e,t)=>({cx:H,cy:r,lift:0,rad:e,mat:"body",brush:i0(0,0),sdf:(C,V)=>y7(C,V,e),h:(C,V,i)=>u1(i,1.1,.7)+1.6*(1-(C*C+V*V)/(e*e)),occ:(C,V,i)=>1-.72*P1((i+1)/.8),ink:(C,V,i)=>{let o=x7(C,V+.1*e,.085*e,.42*e,.04*e);return o=Math.min(o,y7(C,V-.3*e,.2*e)),o=Math.min(o,x7(C+.13*e,V-.1*e,.1*e,.085*e,.04*e)),j4(.5-o*i)},pin:t?(C,V,i)=>j4(.5-x7(C,V-.66*e,.15*e,.13*e,.03*e)*i):null}),jL=(H,r,e,t,C)=>({cx:H,cy:r,lift:C,rad:e+t,mat:"trim",brush:o0,sdf:(V,i)=>GL(V,i,e,t),h:(V,i,o)=>u1(o,t*.5,t*.42)}),KL=H=>{let r=.14*H,e=2.2,t=(C,V)=>_H(V+e,r-Math.abs(C),6);return{cx:0,cy:0,lift:8,rad:H,mat:"body",brush:o0,sdf:(C,V)=>y7(C,V,H),h:(C,V,i)=>{if(i>=0)return-3*i;let o=Math.abs(C),L=u1(i,1.6,1.4),a=t(C,i);if(a<0){let s=a>-2.6?2.4*(1-Math.sqrt(1-Math.pow(1+a/2.6,2))):0;return L+s-.44*(o-r)}let n=o<r?u1(o-r,r*.8,7.5)*P1(-i/7):0;return L+2.4+n},occ:(C,V,i,o)=>{let L=t(C,i);if(L>=0)return 1;let a=P1(1-(Math.abs(C)-r)/(75*Math.abs(o)+1));return(C*o>0?1-.5*a:1+.3*Math.min(1,Math.abs(o)*3)*a)*(1-.3*Math.exp(L/2))}}},YL=(H,r)=>{let e=v5(B8(-36.5,10.4,36,13.8,2),2),t=v5(B8(-33,7.9,32,11,1.4),1.4);return{cx:H,cy:r,lift:6,rad:39,mat:"trim",brush:o0,sdf:e,h:(C,V,i)=>{if(i>=0)return-3*i;let o=t(C,V);return o>=0?u1(i,1.5,1.3):1.3+wH(o,3.6,7)+(1.3*(1-C*C/121)-.07*C-.03*V)*P1(-o/3.6)}}};function bH(H,r){let e=(L,a,n,s)=>`<g class="key" style="--i:${L}" transform="translate(${a} ${n})">${s}</g>`,t=(L,a,n,s)=>e(a,n,s,`<text>${L}</text>`),C=(L,a="")=>`<path class="rim ${a}" d="${L}"/><path class="core" d="${L}"/>`,V='<path class="wave" d="M -8.4 -4.4 A 6.2 6.2 0 0 0 -8.4 4.4 M -11.6 -6.4 A 9 9 0 0 0 -11.6 6.4 M 8.4 -4.4 A 6.2 6.2 0 0 1 8.4 4.4 M 11.6 -6.4 A 9 9 0 0 1 11.6 6.4"/>',i=C("M -7.2 0 L 0 -6.4 L 7.2 0 M -5.3 -1.5 V 6 H 5.3 V -1.5"),o=`<g class="shackle">${C("M -3.5 -0.4 V -2.6 A 3.5 3.5 0 0 1 3.5 -2.6 V -0.4","state")}</g>${C("M -5.8 -0.4 H 5.8 V 6 H -5.8 Z","state")}`;return`<g class="keys">
        ${[1,2,3,4,5,6,7,8,9].map((L,a)=>t(L,a,(a%3-1)*H,r[Math.floor(a/3)])).join("")}
        ${e(4,0,r[1],V)}
        ${e(9,-H,r[3],i)}
        ${t(0,10,0,r[3])}
        <g class="padlock">${e(11,H,r[3],o)}</g>
      </g>`}var ZH={level_lock_pro(H,r){let C={...gH(61.74,84),mat:"body",z:11,brush:i0(0,0),h:(a,n)=>{let s=Math.sqrt(a*a+n*n),M=Math.min(1,(84-s)/(84-61.74));return u1(s-84,3,2.6)+11*Math.sin(M*1.5708)+u1(61.74-s,1.8,1.8)-1.8}},V={...gH(.692*84,61.74+.5),mat:"trim",z:6.3,brush:i0(0,0),h:(a,n,s)=>u1(s,.9,.6)+.45*(Math.sqrt(a*a+n*n)-.692*84)},i={outline:(a,n)=>y7(a,n,84),halo:[108,108],ring:'<circle r="90"/>'};if(r==="exterior"){let a=58.29599999999999,n=.355*84,s=.132*84,M={...K2(0,0,a),mat:"glass",z:5.6,h:(d,m)=>-.5*Math.exp(-Math.pow((m-n)/.4,2)),occ:(d,m)=>1-.6*Math.exp(-Math.pow((m-n)/.32,2)),glare:(d,m)=>{let A=m>n,v=A?(d-.3*a)*.93+(m-.54*a)*.36:(d-.28*a)*.93+(m+a)*.36,u=1-.5*j4((m+a)/(1.9*a));return(A?.065:.13)*u*P1(-v/2.6)}},l={...K2(0,s,.283*84),mat:"gloss",z:7.4,h:(d,m,A)=>u1(A,2.2,1.8)-1.3*P1((-A-2.5)/1)};return{...i,layers:[M,V,l,C],turn:U4(0,s,.238*84,!0),fx:""}}let o={...K2(0,0,.7*84),mat:"body",z:5.6,h:()=>0,occ:()=>.55},L={...K2(0,.668*84,1.5),mat:"gloss",z:5.9,h:(a,n,s)=>u1(s,1.5,.8)};return{...i,layers:[o,L,V,C],turn:KL(.638*84),fx:`<circle class="led-dot" cy="${(.668*84).toFixed(1)}" r="0.75"/>`}},schlage_encode_plus(H,r){let e=H==="camelot";if(r==="interior"){let d=e?W4(52,-100,-86,40.5,80,100,45):null,m=d?v5(d,0):(p,c)=>x7(p,c,52,100,2.4),A=e?v5(E8([[0,17],[52.5,17],...a0(0,75,41,9.5,0,L0,12)]),0):v5(B8(17,52.5,86,46,2),2),v={box:[-52,-100,52,100],sdf:m,mat:"body",z:10,brush:o0,h:(p,c,y)=>y>=0?-3*y:hH(y,A(p,c),u1(y,1.2,1),5)},u=e?p=>21+11*(1-p*p/2704):()=>21;return{layers:[v,{box:[-52,-100,52,33],sdf:(p,c)=>_H(m(p,c),c-u(p),.5),mat:"cover",z:11.6,h:(p,c,y)=>u1(y,1.5,1.3)+(e?3.4:1.2)*(1-p*p/2704)}],outline:m,turn:YL(0,21),halo:[82,112],ring:e?yH(W4(58,-106,-92,44,86,106,48.5)):'<rect x="-58" y="-106" width="116" height="212" rx="7"/>',fx:""}}let t=57,C=[-49.8,-31.5,-13.3,4.9],V=57;if(e){let s=W4(t,-96,-75.5,47.5,68.8,96,46),M=v5(s,0),l=v5(QL(43.8,-73.4,-60.8,43.8,12.3,21),2),d=(u,h)=>Math.min(l(u,h)-2.4,l(u,h-5.6)-2),m={box:[-t,-96,t,96],sdf:M,mat:"body",z:8,brush:o0,h:(u,h,p)=>{if(p>=0)return-3*p;let c=Math.min(1,-p/(7.5+8.5*P1((h-52)/34))),y=6*(c+.28*c*(1-c)),Z=d(u,h);if(Z>=0)return y;let S=Math.max(0,l(u,h));return y-2*(1-S/(S-Z))}},A={box:[-46,-76,46,24],sdf:l,mat:"screen",z:8.2,h:(u,h,p)=>u1(p,.8,.4),occ:(u,h,p)=>1-.35*Math.exp(p/1.6)},v={...K2(0,V,12.2),mat:"trim",z:10.6,brush:i0(0,V),h:(u,h,p)=>u1(p,2,1.7)-1.1*P1((-p-2.1)/.9)};return{layers:[m,A,v],outline:M,turn:U4(0,V,9.6),halo:[t+30,110],ring:yH(W4(t+6,-102,-81.5,50.5,74.8,102,49)),fx:bH(29,C)}}let i=95,o=v5([[0,-85.5],[48,-85.5],[48,20.4],[42.5,77.5],[0,77.5]],1.5),L={...P8(0,0,t,i,2.6),mat:"body",z:8,brush:o0,h:(s,M,l)=>l>=0?-3*l:hH(l,o(s,M),u1(l,1.2,1),6)},a={...P8(0,-29.6,45.5,50,2.7),mat:"screen",z:8.3,h:(s,M,l)=>u1(l,.8,.4),occ:(s,M,l)=>1-.3*Math.exp(l/1.6)},n={...K2(0,V,12.5),mat:"gloss",z:9.6,h:(s,M,l)=>u1(l,2,1.6)-1.1*P1((-l-2.2)/.9)};return{layers:[L,a,n],turn:U4(0,V,9.9),halo:[t+30,i+14],ring:`<rect x="${-t-6}" y="${-i-6}" width="${t*2+12}" height="${i*2+12}" rx="7.5"/>`,fx:bH(29,C)}},deadbolt(H,r){let e=H==="square",t=e?64:70,C=e?{...P8(0,0,t,t,13),mat:"body",z:9,brush:o0,h:(o,L,a)=>wH(a,5.5,4.4)+1.5*P1((-a-11)/2.4)}:{...K2(0,0,t),mat:"body",z:9,brush:i0(0,0),h:(o,L,a)=>u1(a,8.5,6.5)+1.8*P1((-a-14)/2.6)+1.2*(1-(o*o+L*L)/(t*t))},V={halo:[t+32,t+32],ring:e?`<rect x="${-t-7}" y="${-t-7}" width="${t*2+14}" height="${t*2+14}" rx="20"/>`:`<circle r="${t+7}"/>`,fx:""};if(r==="exterior"){let o={...K2(0,0,30),mat:"trim",z:13,brush:i0(0,0),h:(L,a,n)=>u1(n,8,5)-1.2*P1((-n-7.4)/1.6)};return{...V,layers:[C,o],turn:U4(0,0,19)}}let i={...K2(0,0,20),mat:"trim",z:11.2,brush:i0(0,0),h:(o,L,a)=>u1(a,3.4,2.4)};return{...V,layers:[C,i],turn:jL(0,0,22,11,9)}}},SH=new Map;function FH(H,r,e){let t=J0(H),C=`${t}|${r}|${e}`,V=SH.get(C);return V||(V=(ZH[t]||ZH.deadbolt)(r,e),SH.set(C,V)),V}var j0=new Map;function DH(H,r){let e=j0.get(H);return e?j0.delete(H):e=r(),j0.set(H,e),j0.size>16&&j0.delete(j0.keys().next().value),e}var g7=[],t9=0;function C9(H){g7.includes(H)||g7.push(H),t9||(t9=requestAnimationFrame(EH))}function EH(){t9=0;let H=performance.now();for(;g7.length&&performance.now()-H<8;)g7.shift().renderArt();g7.length&&(t9=requestAnimationFrame(EH))}var K0=Math.PI/180,IH={unlocked:0,locked:90*K0,locking:62*K0,unlocking:28*K0,jammed:44*K0,open:-22*K0,opening:-22*K0,unknown:0};function NH(H,r){let e=t=>`${(t/i2*100).toFixed(1)}%`;return`<div class="art" style="--dlc-halo:${e(H.halo[0])} ${e(H.halo[1])}">
      <div class="halo"></div>
      <div class="shake">
        <canvas class="lock"></canvas>
        <svg class="fx" viewBox="${-H1} ${-H1} ${i2} ${i2}" aria-hidden="true" focusable="false">
          ${H.fx}
          ${r?`<g class="ring">${H.ring}</g>`:""}
          <g class="burst">${H.ring}</g>
        </svg>
      </div>
    </div>`}var zH={lock:"locked",unlock:"unlocked",open:"open"},XL={lock:"locking",unlock:"unlocking",open:"opening"};function I8(H,r){return(e,t,C,V)=>{let i=String(V.entity_id??"");return t==="lock"&&i===H&&zH[C]?(r.transitional&&setTimeout(()=>e.set(i,XL[C]),250),setTimeout(()=>{let o=r.by?.(C);e.set(i,zH[C],o===void 0?void 0:{changed_by:o})},r.delay),!0):t==="switch"?(e.set(i,C==="turn_on"?"on":C==="turn_off"||e.get(i)?.state==="on"?"off":"on"),!0):t==="select"&&C==="select_option"?(e.set(i,String(V.option??"")),!0):!1}}function JL(){let H="demo_level_lock",r="lock.front_door";return{platform:"matter",device:K(H,"Level Home Inc.","Level Lock Pro","Front Door",{sw_version:"1.6.0",area_id:"entry"}),entities:[{entity_id:r,state:"locked",attributes:{friendly_name:"Front Door",supported_features:0}},{entity_id:"sensor.front_door_battery",state:"86",attributes:{friendly_name:"Front Door Battery",device_class:"battery",unit_of_measurement:"%",state_class:"measurement"},reg:{entity_category:"diagnostic"}},{entity_id:"sensor.front_door_battery_voltage",state:"3.06",attributes:{friendly_name:"Front Door Battery voltage",device_class:"voltage",unit_of_measurement:"V",state_class:"measurement"},reg:{entity_category:"diagnostic",translation_key:"battery_voltage"}}],service:I8(r,{transitional:!0,delay:1600})}}function ea(){let H="demo_schlage_lock",r="lock.back_door",e="back_door";return{platform:"schlage",device:K(H,"Schlage","BE499WB","Back Door",{sw_version:"10.00.00264744",area_id:"kitchen"}),entities:[{entity_id:r,state:"unlocked",attributes:{friendly_name:"Back Door",supported_features:0,changed_by:"keypad - Guest"}},{entity_id:`sensor.${e}_battery`,state:"34",attributes:{friendly_name:"Back Door Battery",device_class:"battery",unit_of_measurement:"%",state_class:"measurement"},reg:{entity_category:"diagnostic"}},{entity_id:`binary_sensor.${e}_keypad_disabled`,state:"off",attributes:{friendly_name:"Back Door Keypad disabled",device_class:"problem"},reg:{entity_category:"diagnostic",translation_key:"keypad_disabled"}},{entity_id:`switch.${e}_beeper`,state:"on",attributes:{friendly_name:"Back Door Keypress Beep",device_class:"switch"},reg:{entity_category:"config",translation_key:"beeper"}},{entity_id:`switch.${e}_1_touch_locking`,state:"on",attributes:{friendly_name:"Back Door 1-Touch Locking",device_class:"switch"},reg:{entity_category:"config",translation_key:"lock_and_leave"}},{entity_id:`select.${e}_auto_lock_time`,state:"0",attributes:{friendly_name:"Back Door Auto-lock time",options:["0","15","30","60","120","240","300"]},reg:{entity_category:"config",translation_key:"auto_lock_time"}}],service:I8(r,{transitional:!1,delay:2600,by:()=>"mobile device - Guest"})}}function ta(){let H="demo_zwave_deadbolt",r="lock.side_door";return{platform:"zwave_js",device:K(H,"Yale","Assure Lock SL, Touchscreen Deadbolt","Side Door",{model_id:"YRD256",sw_version:"1.2",area_id:"mudroom"}),entities:[{entity_id:r,state:"locked",attributes:{friendly_name:"Side Door",supported_features:0}},{entity_id:"sensor.side_door_battery_level",state:"58",attributes:{friendly_name:"Side Door Battery level",device_class:"battery",unit_of_measurement:"%",state_class:"measurement"},reg:{entity_category:"diagnostic"}}],service:I8(r,{transitional:!1,delay:1200})}}function GH(H){return H==="schlage"?ea():H==="deadbolt"?ta():JL()}function WH(H){return H.entities.find(r=>r.entity_id.startsWith("lock."))?.entity_id??"lock.front_door"}var Ca="door-lock-card-editor",UH={locked:{pose:"locked",tone:"locked",label:"Locked"},unlocked:{pose:"unlocked",tone:"unlocked",label:"Unlocked"},locking:{pose:"locking",tone:"pending",label:"Locking\u2026",pending:!0},unlocking:{pose:"unlocking",tone:"pending",label:"Unlocking\u2026",pending:!0},opening:{pose:"opening",tone:"pending",label:"Opening\u2026",pending:!0},open:{pose:"open",tone:"unlocked",label:"Open"},jammed:{pose:"jammed",tone:"jammed",label:"Jammed"},unavailable:{pose:"unknown",tone:"unavailable",label:"Unavailable"},unknown:{pose:"unknown",tone:"unavailable",label:"Unknown"}},qH={locked:["locked"],unlocked:["unlocked"],locking:["locking","locked"],unlocking:["unlocking","unlocked"],opening:["opening","open","unlocking","unlocked"],open:["open","unlocked"],jammed:["jammed","unlocked","locked"],unavailable:["unavailable","unknown","locked","unlocked"],unknown:["unknown","unavailable","locked","unlocked"]},N8=["locked","unlocked","locking","unlocking","jammed","open","opening","unavailable"],V9={vertical:190,horizontal:150,compact:60},ra=1,k2={layout:"vertical",show_name:!0,show_status:!0,show_battery:!0,show_last_changed:!0,last_changed_format:"relative",show_changed_by:!0,show_buttons:!1,show_indicator:!0,confirm:"none",animation_duration:700,battery_low_threshold:20,image_transition:"fade",image_fit:"contain"},t3=H=>Array.isArray(H)&&H.length>=3?`rgb(${H.slice(0,3).map(Number).join(", ")})`:typeof H=="string"&&H.trim()?H.trim():null,e3=(H,r,e)=>{H.dispatchEvent(new CustomEvent(r,{detail:e,bubbles:!0,composed:!0}))},Ha=H=>/\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(H||""),Va=(H,r,e)=>{try{return H?.localize?.(r)||e}catch{return e}},m2={locked:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 10.5V8a4.5 4.5 0 0 1 9 0v2.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="currentColor"/></svg>',unlocked:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 10.5V8a4.5 4.5 0 0 1 8.7-1.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="currentColor"/></svg>',open:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V4.5A1.5 1.5 0 0 1 6.5 3H15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M9 4.2 17.6 2.6A1 1 0 0 1 18.8 3.6V20.4a1 1 0 0 1-1.2 1L9 19.8Z" fill="currentColor"/><path d="M3 21h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',clock:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',alert:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2.5 20h19Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 9.5v5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="17.3" r="1.1" fill="currentColor"/></svg>',battery:'<svg class="batt-icon" viewBox="0 0 26 12" aria-hidden="true"><rect x="0.8" y="0.8" width="21.4" height="10.4" rx="2.6" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="23.2" y="3.6" width="2.2" height="4.8" rx="1" fill="currentColor"/><rect class="batt-fill" x="2.9" y="2.9" width="17.2" height="6.2" rx="1.2" fill="currentColor"/></svg>'},QH=typeof window<"u"&&window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)"):{matches:!1};function r9(H,r){try{let e=r?H?.entities?.[r]:void 0,t=e?.device_id?H?.devices?.[e.device_id]:void 0,C=[t?.manufacturer,t?.model,t?.name,e?.platform].filter(Boolean).join(" ").toLowerCase();if(/\blevel\b/.test(C))return/\+|\bplus\b/.test(C)&&!/\bpro\b/.test(C)?"level_lock_plus":"level_lock_pro";if(/schlage|allegion|encode/.test(C))return"schlage_encode_plus"}catch{}return"deadbolt"}function z8(H,r){if(!(!H?.entities||!r)){for(let e of Object.values(H.entities))if(e.device_id===r&&e.entity_id.startsWith("lock.")&&H.states[e.entity_id])return e.entity_id}}var ia=H=>{let r=s0(H);return r==="schlage_encode_plus"?"schlage":r==="deadbolt"?"deadbolt":"level"},jH=`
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
  `,H9=class extends HTMLElement{constructor(){super();this._entity="";this._demoLock="";this._pending=null;this._armed=null;this._error=null;this._displayState=null;this._sig=null;this._buildKey=null;this._quiet=!1;this._held=!1;this._batCache=null;this._imgLayer=null;this._imgSrc=null;this._turn={angle:0,vel:0,target:0,pending:!1,still:!1,wobble:0,cheer:0,rate:8,last:0};this._torch={x:0,y:0,k:0,goalX:0,goalY:0,goal:0};this._sweep=0;this._model=null;this._base=null;this._baseKey=null;this._ctx=null;this._lit=!1;this._raf=0;this._onResize=()=>{this._el?.canvas&&C9(this)};this._frame=e=>{if(this._raf=0,!this._el||!this._model)return;let t=this._turn,C=this._torch,V=t.last?Math.min(.05,(e-t.last)/1e3):.016;t.last=e;let i=!1,o=t.rate,L=Math.ceil(V/.004),a=V/L;for(let l=0;l<L;l++)t.vel+=(-o*o*(t.angle-t.target)-2*.74*o*t.vel)*a,t.angle+=t.vel*a;let n=Math.abs(t.angle-t.target);if(n<.002&&Math.abs(t.vel)<.03?(t.angle=t.target,t.vel=0):i=!0,t.cheer&&n<.07){let l=t.cheer;t.cheer=0,this._arrive(l)}let s=QH.matches||t.still;t.wobble=t.pending&&!s?Math.min(1,t.wobble+V*2.5):Math.max(0,t.wobble-V*5),t.wobble>0&&(i=!0);let M=t.angle+Math.sin(e/150)*.055*t.wobble;if(this._sweep){let l=(e-this._sweep)/650;l>=1||C.goal>0?(this._sweep=0,C.goal||(C.k=0)):l>=0&&(C.x=-100+200*l,C.y=-55+50*l,C.k=Math.sin(Math.PI*l)*.8),i=!0}else{let l=1-Math.exp(-V*14);C.x+=(C.goalX-C.x)*l,C.y+=(C.goalY-C.y)*l,C.k+=(C.goal-C.k)*(1-Math.exp(-V*9)),Math.abs(C.goal-C.k)<.004?C.k=C.goal:i=!0,C.k>0&&Math.abs(C.goalX-C.x)+Math.abs(C.goalY-C.y)>.3&&(i=!0)}this._paint(M),i&&(this._raf=requestAnimationFrame(this._frame))};this.attachShadow({mode:"open"})}static getConfigElement(){return document.createElement(Ca)}static getStubConfig(e){let t=Object.keys(e?.states??{}).filter(C=>C.startsWith("lock."));return t.length?{entity:t[0],lock_type:r9(e,t[0])}:{demo:!0}}setConfig(e){if(!e||typeof e!="object")throw new Error("Invalid configuration");if(!e.entity&&!e.device&&!e.demo)throw new Error("Please set a lock entity, e.g. entity: lock.front_door");if(e.entity&&String(e.entity).split(".")[0]!=="lock")throw new Error(`"${e.entity}" is not a lock entity (expected lock.*)`);if(e.lock_type&&!s0(e.lock_type))throw new Error(`Unknown lock_type "${e.lock_type}". Use one of: ${Object.keys(w2).join(", ")}`);let t=this._config;t&&(t.entity!==e.entity||t.device!==e.device||!!t.demo!=!!e.demo)&&(this._pending=null,this._displayState=null),this._config={...e},this._buildKey=null,this._sig=null,this._batCache=null,this._setupDemo(),this._render()}set hass(e){this._liveHass=e,!this._demo&&(this._hass=e,this._render())}get hass(){return this._liveHass}connectedCallback(){this._timer=setInterval(()=>this._updateChanged(),3e4),window.addEventListener("resize",this._onResize),this._demo&&!this._demoUnsub&&this._subscribeDemo(),this._sig=null,this._render(),this._watchArt(),this._model&&this._wake()}disconnectedCallback(){clearInterval(this._timer),clearTimeout(this._pendingTimer),clearTimeout(this._armTimer),clearTimeout(this._errorTimer),clearTimeout(this._holdTimer),clearTimeout(this._dblTimer),window.removeEventListener("resize",this._onResize),this._resizeObserver?.disconnect(),cancelAnimationFrame(this._raf),this._raf=0,this._demoUnsub?.(),this._demoUnsub=void 0}getCardSize(){let e=this._config?this._resolve():null;return e?e.layout==="compact"?e.showButtons?2:1:e.layout==="horizontal"?Math.max(3,Math.ceil(e.artSize/50)):2+Math.ceil(e.artSize/50)+(e.showButtons?1:0):5}getGridOptions(){let e=this._config?.layout||k2.layout;return e==="compact"?{columns:6,min_columns:4,rows:"auto"}:e==="horizontal"?{columns:12,min_columns:6,rows:"auto"}:{columns:6,min_columns:4,rows:"auto"}}_setupDemo(){let e=!!this._config?.demo,t=ia(this._config?.lock_type);if(e&&this._demo&&this._demoKind===t)return;if(this._demoUnsub?.(),this._demoUnsub=void 0,this._demo=void 0,!e){this._hass=this._liveHass;return}let C=GH(t);this._demo=new h0().add(C),this._demoKind=t,this._demoLock=WH(C),this._hass=this._demo.snapshot(),this.isConnected&&this._subscribeDemo()}_subscribeDemo(){let e=this._demo;e&&(this._demoUnsub=e.subscribe(t=>{this._demo===e&&(this._hass=t,this._render())}))}_entityId(){let e=this._config;return e?this._demo?this._demoLock:e.entity?e.entity:z8(this._hass,e.device)??"":""}_resolve(){let e=this._config,t=m=>e[m]!==void 0&&e[m]!==null&&e[m]!==""?e[m]:k2[m],C=s0(e.lock_type)||r9(this._hass,this._entity||this._entityId()),V=w2[C],i=e.lock_style&&V.styles[e.lock_style]?e.lock_style:Object.keys(V.styles)[0],o=e.view==="exterior"||e.view==="interior"?e.view:V.view,L=e.layout==="vertical"||e.layout==="horizontal"||e.layout==="compact"?e.layout:k2.layout,a=t3(e.color),n=e.finish||(a?"custom":V.finish);n!=="custom"&&!n0[n]&&(n=V.finish);let s=e.images&&typeof e.images=="object"?e.images:{},M=N8.some(m=>typeof s[m]=="string"&&s[m].trim()),l=Number(e.art_size)>0?Number(e.art_size):V9[L],d=e.animations===!1;return{type:C,style:i,view:o,layout:L,finish:n,customColor:a,images:s,hasImages:M,artSize:l,showIndicator:!!t("show_indicator"),showName:!!t("show_name"),showStatus:!!t("show_status"),showBattery:!!t("show_battery"),showChanged:!!t("show_last_changed"),showChangedBy:!!t("show_changed_by"),showButtons:!!t("show_buttons"),changedFormat:e.last_changed_format==="absolute"||e.last_changed_format==="both"?e.last_changed_format:"relative",confirm:e.confirm===!0?"unlock":["none","unlock","lock","both"].includes(e.confirm)?e.confirm:k2.confirm,duration:d?0:Math.max(0,Number(t("animation_duration"))||0),lowBattery:Number(t("battery_low_threshold"))||20,transition:["fade","slide","zoom","flip","none"].includes(e.image_transition)?e.image_transition:k2.image_transition,imageFit:["contain","cover","fill","scale-down"].includes(e.image_fit)?e.image_fit:k2.image_fit,still:d}}_finish(e){if(e.finish==="custom"&&e.customColor){let C=this._resolveColor(e.customColor);if(C)return{key:`rgb${C.join(",")}`,spec:$H(C)}}let t=n0[e.finish]?e.finish:w2[e.type].finish;return{key:t,spec:n0[t]}}_resolveColor(e){try{let t=document.createElement("span");if(t.style.color=e,!t.style.color)return null;this.shadowRoot.appendChild(t);let C=getComputedStyle(t).color||e;t.remove();let V=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});return V?(V.fillStyle="#000",V.fillStyle=C,V.fillRect(0,0,1,1),[...V.getImageData(0,0,1,1).data.slice(0,3)]):null}catch{return null}}_render(){if(!this._config||!this._hass)return;let e=this._entityId();e!==this._entity&&(this._entity=e,this._batCache=null,this._sig=null);let t=e?this._hass.states[e]:void 0;if(!t){this._renderWarning(e?`Entity not available: ${e}`:"No lock found on this device. Set entity: lock.\u2026 instead.");return}let C=this._resolve(),V=JSON.stringify([C,this._config.name]);V!==this._buildKey&&(this._build(C),this._buildKey=V,this._r=C),this._update(t)}_renderWarning(e){this._buildKey=null,this._sig=null,this._el=void 0,this._model=null;let t=this.shadowRoot;t.innerHTML=`<style>${jH}</style><ha-card><div class="warning">${m2.alert}<span></span></div></ha-card>`,t.querySelector(".warning span").textContent=e}_build(e){let t=this.shadowRoot;this._model=e.hasImages?null:FH(e.type,e.style,e.view);let C=this._model?NH(this._model,e.showIndicator):`<div class="images t-${e.transition}"></div>`;t.innerHTML=`<style>${jH}</style>
        <ha-card class="layout-${e.layout}${e.showButtons?" has-actions":""}${e.still?" still":""} no-anim">
          <div class="header"${e.showName?"":" hidden"}>
            <div class="name"${e.showName?"":" hidden"}></div>
            <button class="battery" type="button" hidden>${m2.battery}<span class="batt-text"></span></button>
          </div>
          <div class="stage${e.hasImages?" has-images":""}" role="button" tabindex="0">${C}<div class="hint"></div></div>
          <div class="info">
            <div class="status"${e.showStatus?"":" hidden"}><span class="status-icon"></span><span class="status-text"></span></div>
            <div class="changed" hidden>${m2.clock}<span class="changed-text"></span></div>
            <div class="error" hidden>${m2.alert}<span class="error-text"></span></div>
          </div>
          <div class="actions"${e.showButtons?"":" hidden"}>
            <button class="btn" type="button" data-service="lock">${m2.locked}<span></span></button>
            <button class="btn" type="button" data-service="unlock">${m2.unlocked}<span></span></button>
            <button class="btn" type="button" data-service="open" hidden>${m2.open}<span></span></button>
          </div>
        </ha-card>`;let V=a=>t.querySelector(a);this._el={card:V("ha-card"),header:V(".header"),name:V(".name"),battery:V(".battery"),battText:V(".batt-text"),battFill:V(".batt-fill"),stage:V(".stage"),images:V(".images"),art:V(".art"),shake:V(".shake"),canvas:V(".lock"),hint:V(".hint"),status:V(".status"),statusIcon:V(".status-icon"),statusText:V(".status-text"),changed:V(".changed"),changedText:V(".changed-text"),error:V(".error"),errorText:V(".error-text"),keys:V(".keys"),burst:V(".burst"),buttons:[...t.querySelectorAll(".btn")]},this._imgLayer=null,this._imgSrc=null,this._displayState=null,this._sig=null,this._base=null,this._baseKey=null,this._ctx=null,this._torch.k=this._torch.goal=0,this._sweep=0,this._turn.cheer=0;let i=this.style,o=this._config;o.animation_duration!==void 0&&o.animation_duration!==""||e.still?i.setProperty("--dlc-duration",`${e.duration}ms`):i.removeProperty("--dlc-duration"),i.setProperty("--dlc-art-size",`${e.artSize}px`),i.setProperty("--dlc-image-fit",e.imageFit);let L={locked_color:"--dlc-locked",unlocked_color:"--dlc-unlocked",jammed_color:"--dlc-jammed",pending_color:"--dlc-pending",unavailable_color:"--dlc-unavailable"};for(let[a,n]of Object.entries(L)){let s=t3(o[a]);s?i.setProperty(n,s):i.removeProperty(n)}this._bindEvents(),this._watchArt(),requestAnimationFrame(()=>requestAnimationFrame(()=>this._el?.card.classList.remove("no-anim")))}_watchArt(){this._resizeObserver?.disconnect();let e=this._el?.art;!e||!this.isConnected||(window.ResizeObserver&&(this._resizeObserver=new ResizeObserver(()=>C9(this)),this._resizeObserver.observe(e)),C9(this))}renderArt(){let e=this._el,t=this._r;if(!e||!e.canvas||!e.art||!t||!this._model||!this.isConnected)return;let C=e.art.clientHeight;if(!C)return;let V=Math.max(48,Math.min(640,Math.round(C*Math.min(window.devicePixelRatio||1,2.5)))),i=this._finish(t),o=[J0(t.type),t.style,t.view,i.key,V].join("|");if(o===this._baseKey)return;this._baseKey=o;let L=kH(i.spec),a=this._model;this._mats=L,this._base=DH(o,()=>RH(a,L,V)),e.canvas.width=e.canvas.height=V,this._ctx=e.canvas.getContext("2d"),this._ctx&&(this._img=this._ctx.createImageData(V,V),this._lit=!0,this._paint(),e.canvas.classList.add("ready"))}_paint(e){let t=this._base;if(!t||!this._ctx||!this._img||!this._model||!this._mats)return;e===void 0&&(e=this._turn.angle);let C=this._img.data,V=this._torch.k>.004?this._torch:null;if(V||this._lit){V?BH(C,t,this._mats,V):C.set(t.rgba),D8(C,C,t,this._model,this._mats,e,V),this._ctx.putImageData(this._img,0,0),this._lit=!!V;return}let[i,o,L,a]=D8(C,t.rgba,t,this._model,this._mats,e,null);this._ctx.putImageData(this._img,0,0,i,o,L,a)}_setPose(e,t,C){if(!this._model){C&&this._celebrate();return}let V=this._turn;V.target=IH[e]||0,V.pending=t,V.cheer=C||0;let i=this._duration();V.still=i<=0,V.rate=4/(.74*Math.max(.12,i/1e3)),(V.still||this._el.card.classList.contains("no-anim"))&&(V.angle=V.target,V.vel=0,V.cheer=0,C&&this._arrive(C),this._paint()),this._wake()}_duration(){if(this._r?.still)return 0;let e=getComputedStyle(this).getPropertyValue("--dlc-duration").trim(),t=parseFloat(e);return Number.isNaN(t)?this._r?.duration??k2.animation_duration:/ms$/.test(e)?t:t*1e3}_wake(){!this._raf&&this.isConnected&&(this._turn.last=0,this._raf=requestAnimationFrame(this._frame))}_arrive(e){this._celebrate();let t=this._el;if(QH.matches||this._turn.still||t.card.classList.contains("no-anim")||e!==2||!t.shake)return;let V=t.shake;V.classList.remove("thunk"),V.getBoundingClientRect(),V.classList.add("thunk"),this._torch.goal||(this._sweep=performance.now())}_aim(e){let t=this._el?.canvas;if(!t)return;let C=this._torch;if(!e)C.goal=0;else{let V=t.getBoundingClientRect();if(!V.width)return;C.goalX=(e.clientX-V.left)/V.width*i2-H1,C.goalY=(e.clientY-V.top)/V.height*i2-H1,!C.goal&&C.k<.01&&(C.x=C.goalX,C.y=C.goalY),C.goal=1}this._wake()}_bindEvents(){let{stage:e,battery:t,buttons:C}=this._el,V=()=>{let o=this._actionConfig("double_tap");return!!o.action&&o.action!=="none"};e.addEventListener("click",o=>{if(o.stopPropagation(),this._held){this._held=!1;return}if(V()){this._dblTimer?(clearTimeout(this._dblTimer),this._dblTimer=void 0,this._runAction("double_tap")):this._dblTimer=setTimeout(()=>{this._dblTimer=void 0,this._runAction("tap")},250);return}this._runAction("tap")}),e.addEventListener("keydown",o=>{(o.key==="Enter"||o.key===" ")&&(o.preventDefault(),this._runAction("tap"))});let i=()=>clearTimeout(this._holdTimer);e.addEventListener("pointerdown",o=>{o.button!==void 0&&o.button!==0||(this._held=!1,i(),this._holdTimer=setTimeout(()=>{this._held=!0,this._runAction("hold")},500),e.classList.add("pressed"),this._aim(o))}),e.addEventListener("pointermove",o=>{(o.pointerType!=="touch"||e.classList.contains("pressed"))&&this._aim(o)});for(let o of["pointerup","pointerleave","pointercancel"])e.addEventListener(o,L=>{i(),e.classList.remove("pressed"),(o!=="pointerup"||L.pointerType!=="mouse")&&this._aim(null)});e.addEventListener("contextmenu",o=>o.preventDefault()),t.addEventListener("click",o=>{if(o.stopPropagation(),this._demo)return;let L=this._batteryEntityId();e3(this,"hass-more-info",{entityId:L||this._entity})});for(let o of C)o.addEventListener("click",L=>{L.stopPropagation(),this._request(o.dataset.service??"","button")})}_update(e){let t=this._r,C=this._el;if(!C)return;let V=this._hass;this._pending&&(e.state!==this._pending.from||e.last_changed!==this._pending.changed)&&this._clearPending();let i=this._pending?this._pending.state:e.state,o=UH[i]||UH.unknown,L=t.showBattery?this._batteryInfo(e):null,a=((e.attributes.supported_features||0)&ra)!==0,n=JSON.stringify([i,e.last_changed,e.attributes.friendly_name,e.attributes.changed_by,L,this._armed?.service,this._error,a,V.locale?.language]);if(n===this._sig)return;this._sig=n;let s=C.card;for(let y of[...s.classList])(y.startsWith("pose-")||y.startsWith("tone-"))&&s.classList.remove(y);s.classList.add(`pose-${o.pose}`,`tone-${o.tone}`),s.classList.toggle("pending",!!o.pending),o.pending&&C.keys&&C.keys.classList.remove("flash");let M=this._displayState;if(this._displayState=i,M!==i){let y=!!M&&!o.pending&&!this._quiet,Z=o.tone==="locked"||o.tone==="unlocked";this._quiet=!1,this._setPose(o.pose,!!o.pending,y?Z?2:1:0)}t.hasImages&&this._setImage(i,!!o.pending);let l=this._config.name||e.attributes.friendly_name||this._entity;C.name.textContent=l,this._renderBattery(L);let d=this._stateLabel(e,i,o);C.statusText.textContent=d,C.statusIcon.innerHTML=o.pose==="locked"||o.pose==="locking"?m2.locked:o.pose==="jammed"||o.pose==="unknown"?m2.alert:o.pose==="open"||o.pose==="opening"?m2.open:m2.unlocked,this._updateChanged(e),C.error.hidden=!this._error,C.errorText.textContent=this._error||"";let m=this._armed&&this._armed.source==="stage";C.stage.classList.toggle("armed-stage",!!m),m&&(C.hint.textContent=this._confirmText(this._armed.service),C.hint.classList.toggle("lock",this._armed.service==="lock"));let A=i==="locked"||i==="locking",v=i==="unlocked"||i==="unlocking",u=i==="open"||i==="opening",h=e.state==="unavailable";for(let y of C.buttons){let Z=y.dataset.service??"";Z==="open"&&(y.hidden=!a);let S=this._armed&&this._armed.source==="button"&&this._armed.service===Z;y.classList.toggle("armed",!!S),y.classList.toggle("active",Z==="lock"?A:Z==="unlock"?v:u),y.disabled=h,y.querySelector("span").textContent=S?this._confirmText(Z,!0):this._serviceLabel(Z)}let p=this._actionConfig("tap");C.stage.classList.toggle("no-tap",!p||p.action==="none");let c=this._toggleService(e.state);C.stage.setAttribute("aria-label",`${l}: ${d}.`+(p&&p.action==="toggle"&&c?` Activate to ${this._serviceLabel(c).toLowerCase()}.`:""))}_celebrate(){let e=this._el;if(!e||e.card.classList.contains("no-anim")||this._r?.still)return;let t=(C,V)=>{C&&(C.classList.remove(V),C.getBoundingClientRect(),C.classList.add(V))};t(e.burst,"go"),t(e.keys,"flash")}_stateLabel(e,t,C){let V=this._hass;try{if(V?.formatEntityState){let i=t===e.state?V.formatEntityState(e):V.formatEntityState(e,t);if(i&&i!==t)return i}}catch{}return C.label}_serviceLabel(e){let t={lock:"Lock",unlock:"Unlock",open:"Open"}[e]||e;return Va(this._hass,`ui.card.lock.${e}`,t)}_confirmText(e,t){let C=this._serviceLabel(e).toLowerCase();return t?`Confirm ${C}?`:`Tap again to ${C}`}_updateChanged(e){let t=this._el,C=this._r;if(!t||!C||!this._hass)return;if(e=e||this._hass.states[this._entity],!e||!C.showChanged){t.changed.hidden=!0;return}let V=new Date(e.last_changed);if(Number.isNaN(V.getTime())){t.changed.hidden=!0;return}let i=[];C.changedFormat!=="absolute"&&i.push(this._relative(V)),C.changedFormat!=="relative"&&i.push(this._absolute(V));let o=C.showChangedBy?String(e.attributes.changed_by??"").trim():"",L=i.join(" \xB7 ");o&&!/^(unknown|unavailable|none|null|undefined|n\/a)$/i.test(o)&&(L+=` \xB7 ${o}`),t.changed.hidden=!1,t.changedText.textContent=L,t.changed.title=this._absolute(V,!0)}_lang(){let e=this._hass;return e?.locale?.language||e?.language||navigator.language||"en"}_relative(e){let t=this._lang(),C=(e.getTime()-Date.now())/1e3,V=Math.abs(C),i;try{i=new Intl.RelativeTimeFormat(t,{numeric:"auto"})}catch{i=new Intl.RelativeTimeFormat("en",{numeric:"auto"})}if(V<45)return t.startsWith("en")?"Just now":i.format(0,"second");let o=[[60,"second",1],[3600,"minute",60],[86400,"hour",3600],[604800,"day",86400],[2629800,"week",604800],[31557600,"month",2629800],[1/0,"year",31557600]];for(let[L,a,n]of o)if(V<L){let s=i.format(Math.round(C/n),a);return s.charAt(0).toLocaleUpperCase(t)+s.slice(1)}return""}_absolute(e,t){let C=this._hass,V=C?.locale,i={};V?.time_format==="12"&&(i.hour12=!0),V?.time_format==="24"&&(i.hour12=!1),V?.time_zone==="server"&&C?.config?.time_zone&&(i.timeZone=C.config.time_zone);let o=new Date().toDateString()===e.toDateString(),L=t?{dateStyle:"full",timeStyle:"medium"}:o?{hour:"numeric",minute:"2-digit"}:{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"};try{return new Intl.DateTimeFormat(this._lang(),{...L,...i}).format(e)}catch{return e.toLocaleString()}}_batteryEntityId(){let e=this._config,t=this._hass;if(e.battery_entity)return e.battery_entity;if(!t)return null;let C=this._entity;if(!this._batCache||this._batCache.entities!==t.entities){let i=null,o=t.entities?.[C];if(o?.device_id){let L=Object.values(t.entities).filter(s=>s.device_id===o.device_id&&s.entity_id!==C).map(s=>t.states[s.entity_id]).filter(Boolean),a=s=>L.find(M=>M.entity_id.startsWith(s+".")&&M.attributes.device_class==="battery"),n=a("sensor")||a("binary_sensor");i=n?n.entity_id:null}this._batCache={entities:t.entities,id:i}}if(this._batCache.id)return this._batCache.id;let V=C.split(".")[1];return[`sensor.${V}_battery`,`sensor.${V}_battery_level`].find(i=>t.states[i])||null}_batteryInfo(e){let t=this._hass,C=this._batteryEntityId();if(C){let o=t.states[C];if(!o||o.state==="unavailable"||o.state==="unknown")return null;if(C.startsWith("binary_sensor."))return{low:o.state==="on",binary:!0};let L=parseFloat(o.state);return Number.isNaN(L)?null:{level:L}}let V=e.attributes.battery_level??e.attributes.battery,i=parseFloat(V);return Number.isNaN(i)?null:{level:i}}_renderBattery(e){let{battery:t,battText:C,battFill:V,header:i}=this._el,o=this._r;if(i.hidden=!o.showName&&!e,!e){t.hidden=!0;return}t.hidden=!1;let L=o.lowBattery,a;e.binary?(a=e.low?12:100,C.textContent=e.low?"Low":"OK"):(a=Math.max(0,Math.min(100,e.level??0)),C.textContent=`${Math.round(a)}%`);let n=e.binary?e.low:a<=L,s=!e.binary&&!n&&a<=L*2;t.classList.toggle("low",!!n),t.classList.toggle("warn",!!s),V&&V.setAttribute("width",String(Math.max(1.2,17.2*a/100))),t.title=`Battery: ${C.textContent}`,t.setAttribute("aria-label",t.title)}_imageFor(e){let t=this._r.images;for(let C of qH[e]||qH.unknown){let V=t[C];if(typeof V=="string"&&V.trim())return{src:V.trim(),exact:C===e}}return null}_setImage(e,t){let C=this._el?.images;if(!C)return;let V=this._imageFor(e);if(C.classList.toggle("pulse",!!(t&&V&&!V.exact)),!V||V.src===this._imgSrc){this._imgLayer instanceof HTMLVideoElement&&(this._imgLayer.loop=t);return}let i=Ha(V.src),o;if(i){let n=document.createElement("video");Object.assign(n,{muted:!0,autoplay:!0,playsInline:!0,loop:t}),n.setAttribute("muted",""),n.setAttribute("playsinline",""),o=n}else{let n=document.createElement("img");n.alt="",n.decoding="async",o=n}o.className="layer",o.src=V.src;let L=this._imgLayer;this._imgLayer=o,this._imgSrc=V.src;let a=!!L&&this._r.transition!=="none"&&!this._el.card.classList.contains("no-anim");if(a&&o.classList.add("enter"),C.appendChild(o),o instanceof HTMLVideoElement&&o.play?.()?.catch(()=>{}),!!L){if(!a){L.remove();return}requestAnimationFrame(()=>requestAnimationFrame(()=>{o.classList.remove("enter"),L.classList.add("leave")})),setTimeout(()=>L.remove(),this._r.duration+100)}}_actionConfig(e){let C=this._config[`${e}_action`];return C&&typeof C=="object"?C:typeof C=="string"?{action:C}:{action:e==="tap"?"toggle":e==="hold"?"more-info":"none"}}_toggleService(e){return e==="locked"||e==="jammed"||e==="locking"?"unlock":e==="unlocked"||e==="open"||e==="unknown"||e==="unlocking"?"lock":null}_runAction(e){let t=this._actionConfig(e),C=this._hass;if(!t||!C)return;let V=t.entity||this._entity,i=()=>{if(!t.confirmation)return!0;let o=typeof t.confirmation=="object"&&t.confirmation.text||"Are you sure?";return window.confirm(o)};switch(t.action){case"toggle":{if(this._pending)return;let o=C.states[this._entity],L=o&&this._toggleService(o.state);L&&this._request(L,"stage");return}case"lock":case"unlock":case"open":this._request(t.action,"stage");return;case"more-info":this._demo||e3(this,"hass-more-info",{entityId:V});return;case"navigate":if(!t.navigation_path||!i())return;t.navigation_replace?history.replaceState(null,"",t.navigation_path):history.pushState(null,"",t.navigation_path),e3(window,"location-changed",{replace:!!t.navigation_replace});return;case"url":t.url_path&&i()&&window.open(t.url_path,"_blank","noopener");return;case"perform-action":case"call-service":{let o=t.perform_action||t.service;if(!o||!i())return;let[L,a]=o.split(".",2);C.callService(L,a,t.data||t.service_data||{},t.target);return}case"none":return;default:e3(this,"hass-action",{config:{entity:V,[`${e}_action`]:t},action:e})}}_needsConfirm(e){let t=this._r.confirm;return t==="both"?!0:t==="unlock"?e==="unlock"||e==="open":t==="lock"?e==="lock":!1}_request(e,t){if(this._needsConfirm(e)&&!(this._armed&&this._armed.service===e&&this._armed.source===t)){this._armed={service:e,source:t},clearTimeout(this._armTimer),this._armTimer=setTimeout(()=>{this._armed=null,this._sig=null,this._render()},4e3),this._sig=null,this._render();return}clearTimeout(this._armTimer),this._armed=null,this._callLock(e)}_callLock(e){let t=this._hass,C=this._entity,V=t?.states[C];if(!t||!V)return;let i={lock:"locked",unlock:"unlocked",open:"open"}[e];V.state!==i&&(this._pending={state:{lock:"locking",unlock:"unlocking",open:"opening"}[e],from:V.state,changed:V.last_changed},clearTimeout(this._pendingTimer),this._pendingTimer=setTimeout(()=>{this._clearPending(),this._quiet=!0,this._sig=null,this._render()},e==="open"?1e4:3e4)),this._setError(null),this._sig=null,this._render();let o={entity_id:C};this._config.code&&(o.code=String(this._config.code)),Promise.resolve(t.callService("lock",e,o)).catch(L=>{this._pending&&(this._quiet=!0),this._clearPending(),this._setError(L?.message||`Could not ${e}`)})}_clearPending(){this._pending=null,clearTimeout(this._pendingTimer)}_setError(e){this._error=e,clearTimeout(this._errorTimer),e&&(this._errorTimer=setTimeout(()=>this._setError(null),6e3)),this._sig=null,this._render()}};window.DoorLockCardInfo={version:"1.06",finishes:n0,lockTypes:w2};var oa={entity:"Lock entity",name:"Name",lock_type:"Lock model",lock_style:"Style",view:"View",finish:"Finish",color:"Custom finish color",layout:"Layout",art_size:"Lock height (px)",show_indicator:"Show status ring",show_name:"Show name",show_status:"Show lock status",show_battery:"Show battery level",battery_entity:"Battery entity (auto-detected if empty)",battery_low_threshold:"Low battery threshold (%)",show_last_changed:"Show last changed",last_changed_format:"Last changed format",show_changed_by:"Show who/what changed it",show_buttons:"Show lock / unlock buttons",confirm:"Require confirmation",animation_duration:"Animation duration (ms)",animations:"Animations",tap_action:"Tap action",hold_action:"Hold action",double_tap_action:"Double tap action",locked_color:"Locked color",unlocked_color:"Unlocked color",pending_color:"Locking / unlocking color",jammed_color:"Jammed color",image_transition:"Image transition",image_fit:"Image fit",locked:"Locked image",unlocked:"Unlocked image",locking:"Locking image (optional)",unlocking:"Unlocking image (optional)",jammed:"Jammed image (optional)",open:"Open image (optional)",opening:"Opening image (optional)",unavailable:"Unavailable image (optional)",demo:"Demo mode (simulated lock)"},La={images:"Use your own pictures instead of the built-in lock. Enter a URL or a /local/\u2026 path (files in config/www). PNG, JPG, SVG, WebP, animated GIF, MP4 and WebM all work. Missing states fall back to the locked/unlocked image.",battery_entity:"Leave empty to find the battery sensor on the lock's device automatically.",art_size:"Defaults: 190 vertical, 150 horizontal, 60 compact.",animations:"Off draws a still picture: the lock turns at once and nothing pulses or shakes."},aa=["color","locked_color","unlocked_color","pending_color","jammed_color"],na=H=>{let r=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(H).trim());if(!r)return null;let e=r[1].length===3?r[1].replace(/./g,"$&$&"):r[1];return[0,2,4].map(t=>parseInt(e.slice(t,t+2),16))},G8=H=>Object.entries(H).map(([r,e])=>({value:r,label:typeof e=="string"?e:e.label}));function W8(H,r){let e=s0(H.lock_type);return e||(H.demo?"level_lock_pro":r9(r,H.entity||z8(r,H.device)))}function sa(H,r){let e=w2[W8(H,r)],t=G8(e.styles),C=(H.finish||(t3(H.color)?"custom":e.finish))==="custom",V=L=>({select:{mode:"dropdown",options:L}}),i={boolean:{}},o=Object.fromEntries(Object.entries(n0).map(([L,a])=>[L,a.label??L]));return[{name:"entity",required:!H.demo&&!H.device,selector:{entity:{domain:"lock"}}},{name:"name",selector:{text:{}}},{name:"appearance",type:"expandable",flatten:!0,expanded:!0,title:"Lock appearance",icon:"mdi:lock-smart",schema:[{name:"",type:"grid",schema:[{name:"lock_type",selector:V(G8(w2))},...t.length>1?[{name:"lock_style",selector:V(t)}]:[],{name:"view",selector:V([{value:"exterior",label:"Exterior (outside)"},{value:"interior",label:"Interior (inside)"}])},{name:"finish",selector:V([...G8(o),{value:"custom",label:"Custom color\u2026"}])}]},...C?[{name:"color",selector:{color_rgb:{}}}]:[],{name:"show_indicator",selector:i}]},{name:"layout_section",type:"expandable",flatten:!0,title:"Layout & information",icon:"mdi:view-dashboard-outline",schema:[{name:"",type:"grid",schema:[{name:"layout",selector:V([{value:"vertical",label:"Vertical"},{value:"horizontal",label:"Horizontal"},{value:"compact",label:"Compact"}])},{name:"art_size",selector:{number:{min:40,max:400,step:5,mode:"box",unit_of_measurement:"px"}}},{name:"show_name",selector:i},{name:"show_status",selector:i},{name:"show_last_changed",selector:i},{name:"show_changed_by",selector:i},{name:"last_changed_format",selector:V([{value:"relative",label:"Relative (5 minutes ago)"},{value:"absolute",label:"Time (3:42 PM)"},{value:"both",label:"Both"}])},{name:"show_buttons",selector:i},{name:"show_battery",selector:i},{name:"battery_low_threshold",selector:{number:{min:1,max:99,mode:"box",unit_of_measurement:"%"}}}]},{name:"battery_entity",selector:{entity:{domain:["sensor","binary_sensor"],device_class:"battery"}}}]},{name:"colors_section",type:"expandable",flatten:!0,title:"Status colors",icon:"mdi:palette-outline",schema:[{name:"",type:"grid",schema:[{name:"locked_color",selector:{color_rgb:{}}},{name:"unlocked_color",selector:{color_rgb:{}}},{name:"pending_color",selector:{color_rgb:{}}},{name:"jammed_color",selector:{color_rgb:{}}}]}]},{name:"behavior_section",type:"expandable",flatten:!0,title:"Interactions & animation",icon:"mdi:gesture-tap",schema:[{name:"",type:"grid",schema:[{name:"confirm",selector:V([{value:"none",label:"Never"},{value:"unlock",label:"Before unlocking"},{value:"lock",label:"Before locking"},{value:"both",label:"Always"}])},{name:"animation_duration",selector:{number:{min:0,max:3e3,step:50,mode:"box",unit_of_measurement:"ms"}}},{name:"animations",selector:i}]},{name:"tap_action",selector:{ui_action:{default_action:"toggle"}}},{name:"hold_action",selector:{ui_action:{default_action:"more-info"}}},{name:"double_tap_action",selector:{ui_action:{default_action:"none"}}}]},{name:"images_section",type:"expandable",flatten:!0,title:"Custom images",icon:"mdi:image-multiple-outline",schema:[{name:"images",type:"expandable",expanded:!0,title:"Image per state",schema:N8.map(L=>({name:L,selector:{text:{}}}))},{name:"",type:"grid",schema:[{name:"image_transition",selector:V([{value:"fade",label:"Cross-fade"},{value:"slide",label:"Slide"},{value:"zoom",label:"Zoom"},{value:"flip",label:"Flip"},{value:"none",label:"None"}])},{name:"image_fit",selector:V([{value:"contain",label:"Contain"},{value:"cover",label:"Cover"},{value:"fill",label:"Stretch"},{value:"scale-down",label:"Scale down"}])}]}]},{name:"demo",selector:i}]}function KH(H,r){let e=W8(H,r),t=w2[e],C=H.layout||k2.layout;return{...k2,animations:!0,demo:!1,lock_type:e,lock_style:Object.keys(t.styles)[0],view:t.view,finish:t3(H.color)?"custom":t.finish,art_size:V9[C]||V9.vertical}}var i9=class extends HTMLElement{constructor(){super(...arguments);this._loading=!1}setConfig(e){this._config={...e},this._render()}set hass(e){this._hass=e,this._form?this._form.hass=e:this._render()}connectedCallback(){this._render()}async _loadForm(){if(!(customElements.get("ha-form")||this._loading)){this._loading=!0;try{await(await(await window.loadCardHelpers?.())?.createCardElement({type:"tile",entity:"sun.sun"}))?.constructor?.getConfigElement?.()}catch{}await Promise.race([customElements.whenDefined("ha-form"),new Promise(e=>setTimeout(e,5e3))]),this._loading=!1,this._render()}}_render(){if(!this._config||!this._hass)return;if(!customElements.get("ha-form")){this._loadForm();return}if(!this._form){let C=document.createElement("ha-form");C.computeLabel=V=>oa[V.name]||V.title||V.name,C.computeHelper=V=>La[V.name],C.addEventListener("value-changed",V=>this._changed(V)),this.appendChild(C),this._form=C}let t={...KH(this._config,this._hass),...this._config};for(let C of aa)if(typeof t[C]=="string"){let V=na(t[C]);V?t[C]=V:delete t[C]}this._form.hass=this._hass,this._form.data=t,this._form.schema=sa(this._config,this._hass)}_changed(e){e.stopPropagation();let t=this._config,C={...t,...e.detail.value};C.demo&&C.entity&&C.entity!==t.entity&&delete C.demo;let V=W8(t,this._hass),i=s0(C.lock_type)||V;J0(i)!==J0(V)&&(delete C.lock_style,delete C.view,t3(C.color)||delete C.finish),C.finish&&C.finish!=="custom"&&delete C.color;let o=KH({...C,lock_type:i},this._hass),L=new Set(["type","entity","lock_type"]);for(let[a,n]of Object.entries(C)){if(L.has(a))continue;(n==null||n===""||Array.isArray(n)&&!n.length||a in o&&o[a]===n&&!(a in t&&t[a]===n))&&delete C[a]}if(C.images&&typeof C.images=="object"){let a=Object.fromEntries(Object.entries(C.images).filter(([,n])=>typeof n=="string"&&n.trim()));Object.keys(a).length?C.images=a:delete C.images}this._config=C,e3(this,"config-changed",{config:C}),this._render()}};var YH=[{type:"levoit-classic-300s-card",ctor:b3,name:"Levoit Classic 300S",description:"Animated Levoit Classic 300S humidifier (VeSync integration): live mist, night light, LED display.",editor:{integrations:["vesync"],roles:[{name:"humidifier",label:"Humidifier",domain:["humidifier"]},{name:"humidity",label:"Humidity sensor",domain:["sensor"]},{name:"mist_level",label:"Mist level",domain:["number"]},{name:"night_light",label:"Night light",domain:["select","light","number"]},{name:"display",label:"Display switch",domain:["switch"]},{name:"auto_off",label:"Auto off switch",domain:["switch"]},{name:"water_lacks",label:"Low water sensor",domain:["binary_sensor"]},{name:"tank_lifted",label:"Tank lifted sensor",domain:["binary_sensor"]}]}},{type:"govee-h7152-card",ctor:_3,name:"Govee H7152 Dehumidifier",description:"Animated GoveeLife Smart Dehumidifier Max with pump (Govee cloud integration): airflow, bucket, drain pump.",editor:{integrations:["govee","goveelife","mqtt"],roles:[{name:"humidifier",label:"Dehumidifier",domain:["humidifier"]},{name:"humidity",label:"Room humidity sensor",domain:["sensor"]},{name:"temperature",label:"Temperature sensor",domain:["sensor"]},{name:"drain_mode",label:"Drain mode sensor (pump/tank)",domain:["sensor"]},{name:"water_full",label:"Water tank full sensor",domain:["binary_sensor"]},{name:"clear_alert",label:"Clear water alert button",domain:["button"]},{name:"pump_fault",label:"Pump state (fault) sensor",domain:["binary_sensor"]},{name:"power",label:"Power sensor (smart plug, optional)",domain:["sensor"]},{name:"energy",label:"Energy sensor (smart plug, optional)",domain:["sensor"]}],extra:[{name:"compressor_watts",selector:{number:{min:20,max:600,step:10,unit_of_measurement:"W",mode:"box"}}}],labels:{compressor_watts:"Compressor threshold (plug watts)"},helpers:{compressor_watts:"Power draw above this means the compressor is running. Default 150 W."}}},{type:"dyson-pure-cool-card",ctor:R3,name:"Dyson Pure Cool Tower (TP04)",description:"Animated Dyson Pure Cool tower purifier fan (hass-dyson): oscillating loop, airflow, live LCD, filters.",editor:{integrations:["hass_dyson"],roles:[{name:"fan",label:"Fan",domain:["fan"]},{name:"pm25",label:"PM2.5 sensor",domain:["sensor"]},{name:"pm10",label:"PM10 sensor",domain:["sensor"]},{name:"voc",label:"VOC sensor",domain:["sensor"]},{name:"no2",label:"NO\u2082 sensor",domain:["sensor"]},{name:"temperature",label:"Temperature sensor",domain:["sensor"]},{name:"humidity",label:"Humidity sensor",domain:["sensor"]},{name:"aqi_category",label:"Air quality category sensor",domain:["sensor"]},{name:"hepa",label:"HEPA filter life",domain:["sensor"]},{name:"carbon",label:"Carbon filter life",domain:["sensor"]},{name:"night_mode",label:"Night mode switch",domain:["switch"]},{name:"monitoring",label:"Continuous monitoring switch",domain:["switch"]},{name:"oscillation",label:"Oscillation select",domain:["select"]},{name:"sleep_timer",label:"Sleep timer",domain:["number"]},{name:"filter_replace",label:"Filter replacement sensor",domain:["binary_sensor"]},{name:"aqi",label:"Air quality index (default: the purifier's own, else worked out from PM2.5 and PM10)",domain:["sensor"]},{name:"dominant_pollutant",label:"Dominant pollutant (the purifier's own)",domain:["sensor"]},{name:"outdoor_aqi",label:"Outdoor air quality index (default: the purifier's own outdoor reading, else AirNow, WAQI, AirVisual\u2026)",domain:["sensor"]},{name:"outdoor_pollutant",label:"Outdoor dominant pollutant",domain:["sensor"]}],extra:[{name:"finish",selector:{select:{mode:"dropdown",options:[{value:"white_silver",label:"White / Silver"},{value:"iron_blue",label:"Iron / Blue"},{value:"black_nickel",label:"Black / Nickel"}]}}},{name:"history_hours",selector:{number:{min:0,max:72,mode:"box",unit_of_measurement:"h"}}}],labels:{finish:"Colour",history_hours:"Particulate history"},helpers:{finish:"Match the finish of your tower.",history_hours:"Hours of PM2.5 in the chart (24 by default, 0 hides it)."}}},{type:"revelo-meter-card",ctor:D3,name:"Landis+Gyr Revelo Electric Meter",description:"Animated Revelo smart meter: National Grid usage and billing, live demand and circuits from a Leviton LDATA panel.",editor:{integrations:["national_grid_us"],roles:[{name:"power",label:"Live power sensor (default: LDATA grid CT or panel total)",domain:["sensor"]},{name:"daily",label:"Energy today sensor (default: LDATA daily consumption)",domain:["sensor"]},{name:"reading",label:"Meter register / lifetime kWh sensor",domain:["sensor"]},{name:"cost_today",label:"Cost today sensor (default: the Energy dashboard's cost for the energy today sensor)",domain:["sensor"]},{name:"usage_bill",label:"Last billing usage",domain:["sensor"]},{name:"cost_bill",label:"Last billing cost",domain:["sensor"]},{name:"rate",label:"Average cost per kWh",domain:["sensor"]},{name:"bill_amount",label:"Current bill amount",domain:["sensor"]}],extra:[{name:"panel",selector:{device:{filter:[{integration:"ldata"}]}}},{name:"meter_reading",selector:{number:{mode:"box",step:1,min:0,unit_of_measurement:"kWh"}}},{name:"meter_reading_date",selector:{date:{}}},{name:"reading_offset",selector:{number:{mode:"box",step:.1,unit_of_measurement:"kWh"}}},{name:"circuits",selector:{number:{min:0,max:20,mode:"box"}}},{name:"history_days",selector:{number:{min:0,max:31,mode:"box"}}}],labels:{device:"National Grid electric meter",panel:"Leviton LDATA panel",meter_reading:"Your meter reading (kWh)",meter_reading_date:"Date of that reading",reading_offset:"Fine adjustment",circuits:"Circuits to list",history_days:"Days of history"},helpers:{meter_reading:'The number next to "kWh" on the meter display (or "Present reading" on your bill). The card keeps counting from there.',reading_offset:"Optional kWh added on top, if the display drifts from your meter."}}},{type:"ac250-gas-meter-card",ctor:E3,name:"American Meter AC-250 Gas Meter",description:"Animated Honeywell / American Meter AC-250: turning pointer index, spinning test dials, National Grid usage and cost, live burner data from ViCare.",editor:{integrations:["national_grid_us"],roles:[{name:"burner",label:"Boiler burner sensor (ViCare)",domain:["binary_sensor"]},{name:"modulation",label:"Burner modulation (ViCare)",domain:["sensor"]},{name:"gas_heating_today",label:"Heating gas today (ViCare)",domain:["sensor"]},{name:"gas_dhw_today",label:"Hot water gas today (ViCare)",domain:["sensor"]},{name:"gas_total_today",label:"Total gas today (ViCare)",domain:["sensor"]},{name:"reading",label:"Meter register sensor (ft\xB3, CCF, m\xB3 or therms)",domain:["sensor"]},{name:"flow",label:"Live gas flow sensor (ft\xB3/h)",domain:["sensor"]},{name:"usage_bill",label:"Last billing usage",domain:["sensor"]},{name:"cost_bill",label:"Last billing cost",domain:["sensor"]},{name:"rate",label:"Average cost per therm",domain:["sensor"]}],extra:[{name:"boiler",selector:{device:{filter:[{integration:"vicare"}]}}},{name:"boiler_input",selector:{number:{min:2e4,max:4e5,step:1e3,mode:"box",unit_of_measurement:"BTU/h"}}},{name:"meter_reading",selector:{number:{mode:"box",step:1,min:0,unit_of_measurement:"CCF"}}},{name:"meter_reading_date",selector:{date:{}}},{name:"therm_factor",selector:{number:{min:.9,max:1.2,step:.001,mode:"box"}}},{name:"burners",selector:{entity:{multiple:!0,domain:["climate","water_heater","binary_sensor","switch","input_boolean"]}}},{name:"burner_cfh",selector:{number:{min:5,max:250,mode:"box",unit_of_measurement:"ft\xB3/h"}}},{name:"reading_offset",selector:{number:{mode:"box",step:1,unit_of_measurement:"CCF"}}},{name:"ert",selector:{boolean:{}}},{name:"dial_animation",selector:{select:{mode:"dropdown",options:[{value:"replay",label:"Replay the day\u2019s gas every minute"},{value:"live",label:"Real time only"}]}}},{name:"history_days",selector:{number:{min:0,max:31,mode:"box"}}}],labels:{device:"National Grid gas meter",boiler:"Viessmann boiler (ViCare)",boiler_input:"Boiler input rating",meter_reading:"Your meter reading (the four dials, CCF)",meter_reading_date:"Date of that reading",burners:"Other gas appliances (without ViCare)",burner_cfh:"Flow per running appliance",therm_factor:"Therm factor (therms per CCF, from your bill)",reading_offset:"Fine adjustment",ert:"Show ERT radio module",dial_animation:"Dial animation",history_days:"Days of history"},helpers:{boiler_input:"Full-fire input from the boiler rating plate (e.g. 120,000 for a Vitodens 100-W B1HA 120). Used to estimate flow from burner modulation.",meter_reading:'Read the four large dials left to right (or "Present reading" on your bill). The card keeps counting from there.',burners:"Only needed without ViCare: entities that mean gas is burning, e.g. a thermostat that is heating.",dial_animation:"At real speed the dials barely move (the 1,000 dial turns about 17\xB0 an hour at 50 ft\xB3/h), so by default they replay the day\u2019s gas once a minute."}}},{type:"samsung-s95b-card",ctor:I3,name:"Samsung S95B QD-OLED TV",description:"Animated Samsung S95BA / S95BD TV (samsungtv, SmartThings or samsungtv_smart): live screen, inputs, volume, remote.",editor:{integrations:["samsungtv","samsungtv_smart","smartthings"],roles:[{name:"media",label:"Media player",domain:["media_player"]},{name:"remote",label:"Remote (for the d-pad)",domain:["remote"]},{name:"picture_mode",label:"Picture mode select (SmartThings)",domain:["select"]},{name:"channel",label:"TV channel sensor (SmartThings)",domain:["sensor"]},{name:"channel_name",label:"TV channel / app sensor (SmartThings)",domain:["sensor"]}],extra:[{name:"model",selector:{select:{mode:"dropdown",options:[{value:"S95BA",label:"S95BA"},{value:"S95BD",label:"S95BD (with Slim Fit camera)"}]}}},{name:"size",selector:{select:{mode:"dropdown",options:[{value:"55",label:'55"'},{value:"65",label:'65"'}]}}},{name:"show_camera",selector:{boolean:{}}},{name:"mac",selector:{text:{}}}],labels:{model:"Model",size:"Screen size",show_camera:"Show the Slim Fit camera",mac:"MAC address for Wake-on-LAN (optional)"},helpers:{size:'Read from the model number (QN55\u2026 / QN65\u2026) when left empty. The stand is the same on both sizes, so it looks wider under the 55".',mac:"Only needed if the integration cannot turn the TV on and wake_on_lan is set up."}}},{type:"kidde-hd135f-card",ctor:U3,name:"Kidde HD135F Heat Alarm",description:"Animated Kidde HD135F 135 \xB0F heat alarm, through a relay module and Z-Wave input, a Zooz ZEN55 signal sensor, a sound listener or a Kidde HomeSafe alarm: LEDs at their real cadence, hot air along the ceiling, guided weekly test.",editor:{integrations:["zwave_js","kidde","kidde_homesafe","zha","mqtt","esphome","shelly","konnected"],roles:[{name:"alarm",label:"Alarm signal (on = sounding)",domain:["binary_sensor"]},{name:"temperature",label:"Temperature near the alarm",domain:["sensor"]},{name:"power",label:"AC power sensor (on = powered)",domain:["binary_sensor"]},{name:"battery",label:"Bridge battery",domain:["sensor","binary_sensor"]},{name:"battery_low",label:"Bridge low-battery sensor",domain:["binary_sensor"]},{name:"test",label:"Test button (smart alarm)",domain:["button"]},{name:"hush",label:"Hush button (smart alarm)",domain:["button"]},{name:"problem",label:"Problem sensor",domain:["binary_sensor"]},{name:"tamper",label:"Tamper sensor",domain:["binary_sensor"]},{name:"connectivity",label:"Bridge connectivity or node status",domain:["binary_sensor","sensor"]}],extra:[{name:"date_code",selector:{date:{}}}],labels:{device:"Device that reports the alarm (relay input, ZEN55 signal sensor, listener or smart alarm)",date_code:"Date code (back of the alarm) or install date"},helpers:{date_code:"Kidde says to replace the alarm 10 years after this date. The card shows when that is."}}},{type:"withings-body-plus-card",ctor:A4,name:"Withings Body+ Scale",description:"Animated Withings Body+ (WBS05) smart scale (Withings integration): the dot-matrix display plays each weigh-in, then body composition, trend, steps and weather.",editor:{integrations:["withings"],roles:[{name:"weight",label:"Weight",domain:["sensor"]},{name:"fat_ratio",label:"Fat ratio (%)",domain:["sensor"]},{name:"fat_mass",label:"Fat mass",domain:["sensor"]},{name:"fat_free_mass",label:"Fat-free mass",domain:["sensor"]},{name:"muscle_mass",label:"Muscle mass",domain:["sensor"]},{name:"bone_mass",label:"Bone mass",domain:["sensor"]},{name:"hydration",label:"Hydration (water mass, disabled by default)",domain:["sensor"]},{name:"height",label:"Height (for BMI, disabled by default)",domain:["sensor"]},{name:"steps",label:"Steps today",domain:["sensor"]},{name:"step_goal",label:"Step goal",domain:["sensor"]},{name:"weight_goal",label:"Weight goal",domain:["sensor"]},{name:"battery",label:"Scale battery",domain:["sensor"]}],extra:[{name:"finish",selector:{select:{mode:"dropdown",options:[{value:"black",label:"Black"},{value:"white",label:"White"}]}}},{name:"shortname",selector:{text:{}}},{name:"weather",selector:{entity:{domain:["weather"]}}},{name:"screens",selector:{select:{multiple:!0,mode:"list",options:[{value:"fat",label:"Fat %"},{value:"water",label:"Water % (needs the Hydration sensor)"},{value:"bone",label:"Bone mass"},{value:"muscle",label:"Muscle mass"},{value:"bmi",label:"BMI (needs the Height sensor)"},{value:"weather",label:"Weather (needs a weather entity)"},{value:"trend",label:"Weight trend"},{value:"steps",label:"Steps"}]}}}],labels:{device:"Body+ scale or Withings account",finish:"Colour",shortname:"Name on the display (3 letters)",weather:"Weather entity (for the Weather screen)",screens:"Screens after the weight"},helpers:{device:"Either works: the card finds the other one (the measurements live on the account device).",shortname:"Defaults to the first letter of the first name and two of the last, from the Withings account or your Home Assistant user.",screens:"Leave empty for the scale\u2019s default order: fat, water, bone, muscle, weather, trend, steps.",stage_tap:"On this card a tap replays the last weigh-in on the display. Choose Nothing to turn that off (stage_tap: more-info in YAML opens the weight\u2019s details instead)."}}},{type:"aqara-water-leak-card",ctor:y4,name:"Aqara Water Leak Sensor",description:"Animated Aqara Zigbee water leak sensor (SJCGQ11LM, T1, E1) on ZHA, Zigbee2MQTT, HomeKit or Matter: drips, a spreading puddle that dries back, battery and signal.",editor:{integrations:["zha","mqtt","homekit_controller","matter"],roles:[{name:"leak",label:"Leak sensor (moisture)",domain:["binary_sensor"]},{name:"battery",label:"Battery %",domain:["sensor"]},{name:"battery_low",label:"Battery low sensor",domain:["binary_sensor"]},{name:"voltage",label:"Battery voltage sensor",domain:["sensor"]},{name:"temperature",label:"Device temperature (the sensor\u2019s own)",domain:["sensor"]},{name:"linkquality",label:"Link quality (LQI)",domain:["sensor"]},{name:"rssi",label:"Signal strength (RSSI)",domain:["sensor"]},{name:"last_seen",label:"Last seen sensor",domain:["sensor"]},{name:"identify",label:"Identify button",domain:["button"]}],extra:[{name:"invert",selector:{boolean:{}}}],labels:{invert:"Wet when the sensor reads off / closed"},helpers:{invert:"For a hub bridge that shows the leak sensor as a contact sensor (some Aqara hubs over Matter or HomeKit)."}}},{type:"zooz-zac36-card",ctor:s7,name:"Zooz Titan Valve Actuator",description:"Animated Zooz Titan ZAC36 water valve actuator (Z-Wave JS): the ball-valve lever turning in real time, status LED, leak probe and puddle, freeze frost.",editor:{integrations:["zwave_js"],roles:[{name:"valve",label:"Valve switch (or a valve entity)",domain:["switch","valve"]},{name:"position",label:'Valve position sensor ("On / Open")',domain:["binary_sensor"]},{name:"leak",label:"Water leak sensor (wired probe)",domain:["binary_sensor"]},{name:"temperature",label:"Air temperature",domain:["sensor"]},{name:"freeze",label:"Underheat (freeze) alarm",domain:["binary_sensor"]},{name:"overheat",label:"Overheat alarm",domain:["binary_sensor"]},{name:"jammed",label:"Valve jammed",domain:["binary_sensor"]},{name:"mains",label:"AC mains re-connected",domain:["binary_sensor"]},{name:"mains_lost",label:"AC mains disconnected",domain:["binary_sensor"]},{name:"battery",label:"Backup battery level",domain:["sensor"]},{name:"battery_low",label:"Back-up battery is low",domain:["binary_sensor"]},{name:"battery_missing",label:"Back-up battery disconnected",domain:["binary_sensor"]},{name:"led",label:"LED brightness (setting 66)",domain:["number"]},{name:"invert_report",label:"Invert water valve report (setting 17)",domain:["select","switch"]},{name:"leak_close",label:"Valve control on leak (setting 51)",domain:["select","switch"]}],extra:[{name:"invert",selector:{select:{mode:"dropdown",options:[{value:"auto",label:'Automatic (setting 17, or learn from "On / Open")'},{value:"off",label:"Switch on = open"},{value:"on",label:"Switch on = closed (setting 17 enabled)"}]}}},{name:"freeze_temp",selector:{number:{mode:"box",step:.5}}}],labels:{invert:"Valve switch polarity",freeze_temp:"Early freeze warning at"},helpers:{invert:'Setting 17 (Invert Water Valve Report) flips what the switch reports. Only needed when the "On / Open" sensor is disabled and the card shows the valve the wrong way round.',freeze_temp:"Optional. Warn when the air temperature at the valve drops to this, in its own unit (e.g. 37 for \xB0F), before the Titan's freeze alarm at 32 \xB0F."}}},{type:"nest-protect-card",ctor:p7,name:"Nest Protect",description:"Animated Google Nest Protect (2nd gen) smoke and CO alarm (Nest Protect integration): the light ring pulses red, yellow, blue or green as the Protect does, smoke drifts along the ceiling, and its spoken messages.",editor:{integrations:["nest_protect","starling_home_hub","homekit_controller"],roles:[{name:"smoke",label:"Smoke status",domain:["binary_sensor"]},{name:"co",label:"CO status",domain:["binary_sensor"]},{name:"heat",label:"Heat status",domain:["binary_sensor"]},{name:"smoke_state",label:"Smoke alarm state (ok, testing, warning, emergency)",domain:["sensor"]},{name:"co_state",label:"CO alarm state (ok, testing, warning, emergency)",domain:["sensor"]},{name:"hushed",label:"Alarm hushed",domain:["binary_sensor"]},{name:"online",label:"Online",domain:["binary_sensor"]},{name:"battery",label:"Battery level",domain:["sensor"]},{name:"battery_health",label:"Battery health (on = replace)",domain:["binary_sensor"]},{name:"line_power",label:"Line power (wired Protects)",domain:["binary_sensor"]},{name:"replace_by",label:"Replace by",domain:["sensor"]},{name:"co_peak",label:"CO previous peak",domain:["sensor"]},{name:"co_level",label:"CO level now (ppm)",domain:["sensor"]},{name:"manual_test",label:"Last manual test (disabled by default)",domain:["sensor"]},{name:"removed",label:"Removed from base (disabled by default)",domain:["binary_sensor"]},{name:"pathlight",label:"Pathlight switch",domain:["switch"]},{name:"pathlight_always",label:"Pathlight always on switch",domain:["switch"]},{name:"nightly_promise",label:"Nightly Promise switch",domain:["switch"]},{name:"heads_up",label:"Heads-Up switch",domain:["switch"]},{name:"steam_check",label:"Steam Check switch",domain:["switch"]},{name:"brightness",label:"Night light brightness",domain:["select"]}],labels:{device:"Nest Protect"}}},{type:"tesla-wall-connector-card",ctor:v7,name:"Tesla Universal Wall Connector",description:"Animated Tesla Universal Wall Connector (Tesla Wall Connector integration): a ray-traced 3D model on the garage wall, its light bar, the handle in its dock or out to the car, live power and session energy.",editor:{integrations:["tesla_wall_connector"],roles:[{name:"status",label:"Status",domain:["sensor"]},{name:"connected",label:"Vehicle connected",domain:["binary_sensor"]},{name:"contactor",label:"Contactor closed",domain:["binary_sensor"]},{name:"power",label:"Total power",domain:["sensor"]},{name:"session",label:"Session energy",domain:["sensor"]},{name:"lifetime",label:"Lifetime energy",domain:["sensor"]},{name:"current",label:"Vehicle current",domain:["sensor"]},{name:"grid_v",label:"Grid voltage",domain:["sensor"]},{name:"grid_hz",label:"Grid frequency",domain:["sensor"]},{name:"handle_temp",label:"Handle temperature",domain:["sensor"]},{name:"pcb_temp",label:"PCB temperature",domain:["sensor"]},{name:"mcu_temp",label:"MCU temperature",domain:["sensor"]},{name:"rssi",label:"Wi-Fi RSSI",domain:["sensor"]}],extra:[{name:"faceplate",selector:{select:{mode:"dropdown",options:[{value:"white",label:"White glass (as it comes)"},{value:"midnight_silver",label:"Midnight Silver Metallic"},{value:"deep_blue",label:"Deep Blue Metallic"},{value:"red",label:"Red Multi-Coat"},{value:"black",label:"Solid Black"}]}}}],labels:{device:"Wall Connector",faceplate:"Faceplate"},helpers:{faceplate:"Tesla's colour-matched glass faceplates, or the white one it comes with."}}},{type:"door-lock-card",ctor:H9,name:"Door Lock",description:"Animated smart lock: a Level Lock Pro or Lock+, Schlage Encode Plus (Century or Camelot) or generic deadbolt rendered in any finish, outside or inside, or your own pictures for each state.",editor:i9}];for(let H of YH){let r=customElements.get(H.type);r?r!==H.ctor&&console.warn(`[animated-appliances] custom:${H.type} is already defined by another dashboard resource, so that one is used. Remove it to use the card from Animated Appliances.`):customElements.define(H.type,H.ctor);let e=`${H.type}-editor`;typeof H.editor=="function"?customElements.get(e)||customElements.define(e,H.editor):se(e,H.editor),window.customCards=window.customCards||[],window.customCards.some(t=>t.type===H.type)||window.customCards.push({type:H.type,name:H.name,description:H.description,preview:!0,documentationURL:"https://github.com/kedube/ha-animated-appliances"})}console.info("%c ANIMATED APPLIANCES %c 1.06 ","color:#fff;background:#3d8bfd;font-weight:700;border-radius:4px 0 0 4px;padding:2px 4px","color:#3d8bfd;background:#eef4ff;border-radius:0 4px 4px 0;padding:2px 4px");
