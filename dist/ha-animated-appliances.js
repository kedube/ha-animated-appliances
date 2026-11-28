/*! ha-animated-appliances v0.00 | AGPL-3.0-only | https://github.com/kedube/ha-animated-appliances */
var I2=globalThis,G2=I2.ShadowRoot&&(I2.ShadyCSS===void 0||I2.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,S5=Symbol(),z3=new WeakMap,C2=class{constructor(L,C,H){if(this._$cssResult$=!0,H!==S5)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=L,this.t=C}get styleSheet(){let L=this.o,C=this.t;if(G2&&L===void 0){let H=C!==void 0&&C.length===1;H&&(L=z3.get(C)),L===void 0&&((this.o=L=new CSSStyleSheet).replaceSync(this.cssText),H&&z3.set(C,L))}return L}toString(){return this.cssText}},A1=e=>new C2(typeof e=="string"?e:e+"",void 0,S5),O=(e,...L)=>{let C=e.length===1?e[0]:L.reduce((H,V,t)=>H+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(V)+e[t+1],e[0]);return new C2(C,e,S5)},Q3=(e,L)=>{if(G2)e.adoptedStyleSheets=L.map(C=>C instanceof CSSStyleSheet?C:C.styleSheet);else for(let C of L){let H=document.createElement("style"),V=I2.litNonce;V!==void 0&&H.setAttribute("nonce",V),H.textContent=C.cssText,e.appendChild(H)}},g5=G2?e=>e:e=>e instanceof CSSStyleSheet?(L=>{let C="";for(let H of L.cssRules)C+=H.cssText;return A1(C)})(e):e;var{is:R7,defineProperty:F7,getOwnPropertyDescriptor:D7,getOwnPropertyNames:E7,getOwnPropertySymbols:N7,getPrototypeOf:I7}=Object,W2=globalThis,K3=W2.trustedTypes,G7=K3?K3.emptyScript:"",W7=W2.reactiveElementPolyfillSupport,H2=(e,L)=>e,y5={toAttribute(e,L){switch(L){case Boolean:e=e?G7:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,L){let C=e;switch(L){case Boolean:C=e!==null;break;case Number:C=e===null?null:Number(e);break;case Object:case Array:try{C=JSON.parse(e)}catch{C=null}}return C}},j3=(e,L)=>!R7(e,L),q3={attribute:!0,type:String,converter:y5,reflect:!1,useDefault:!1,hasChanged:j3};Symbol.metadata??=Symbol("metadata"),W2.litPropertyMetadata??=new WeakMap;var M1=class extends HTMLElement{static addInitializer(L){this._$Ei(),(this.l??=[]).push(L)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(L,C=q3){if(C.state&&(C.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(L)&&((C=Object.create(C)).wrapped=!0),this.elementProperties.set(L,C),!C.noAccessor){let H=Symbol(),V=this.getPropertyDescriptor(L,H,C);V!==void 0&&F7(this.prototype,L,V)}}static getPropertyDescriptor(L,C,H){let{get:V,set:t}=D7(this.prototype,L)??{get(){return this[C]},set(r){this[C]=r}};return{get:V,set(r){let M=V?.call(this);t?.call(this,r),this.requestUpdate(L,M,H)},configurable:!0,enumerable:!0}}static getPropertyOptions(L){return this.elementProperties.get(L)??q3}static _$Ei(){if(this.hasOwnProperty(H2("elementProperties")))return;let L=I7(this);L.finalize(),L.l!==void 0&&(this.l=[...L.l]),this.elementProperties=new Map(L.elementProperties)}static finalize(){if(this.hasOwnProperty(H2("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(H2("properties"))){let C=this.properties,H=[...E7(C),...N7(C)];for(let V of H)this.createProperty(V,C[V])}let L=this[Symbol.metadata];if(L!==null){let C=litPropertyMetadata.get(L);if(C!==void 0)for(let[H,V]of C)this.elementProperties.set(H,V)}this._$Eh=new Map;for(let[C,H]of this.elementProperties){let V=this._$Eu(C,H);V!==void 0&&this._$Eh.set(V,C)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(L){let C=[];if(Array.isArray(L)){let H=new Set(L.flat(1/0).reverse());for(let V of H)C.unshift(g5(V))}else L!==void 0&&C.push(g5(L));return C}static _$Eu(L,C){let H=C.attribute;return H===!1?void 0:typeof H=="string"?H:typeof L=="string"?L.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(L=>this.enableUpdating=L),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(L=>L(this))}addController(L){(this._$EO??=new Set).add(L),this.renderRoot!==void 0&&this.isConnected&&L.hostConnected?.()}removeController(L){this._$EO?.delete(L)}_$E_(){let L=new Map,C=this.constructor.elementProperties;for(let H of C.keys())this.hasOwnProperty(H)&&(L.set(H,this[H]),delete this[H]);L.size>0&&(this._$Ep=L)}createRenderRoot(){let L=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Q3(L,this.constructor.elementStyles),L}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(L=>L.hostConnected?.())}enableUpdating(L){}disconnectedCallback(){this._$EO?.forEach(L=>L.hostDisconnected?.())}attributeChangedCallback(L,C,H){this._$AK(L,H)}_$ET(L,C){let H=this.constructor.elementProperties.get(L),V=this.constructor._$Eu(L,H);if(V!==void 0&&H.reflect===!0){let t=(H.converter?.toAttribute!==void 0?H.converter:y5).toAttribute(C,H.type);this._$Em=L,t==null?this.removeAttribute(V):this.setAttribute(V,t),this._$Em=null}}_$AK(L,C){let H=this.constructor,V=H._$Eh.get(L);if(V!==void 0&&this._$Em!==V){let t=H.getPropertyOptions(V),r=typeof t.converter=="function"?{fromAttribute:t.converter}:t.converter?.fromAttribute!==void 0?t.converter:y5;this._$Em=V;let M=r.fromAttribute(C,t.type);this[V]=M??this._$Ej?.get(V)??M,this._$Em=null}}requestUpdate(L,C,H,V=!1,t){if(L!==void 0){let r=this.constructor;if(V===!1&&(t=this[L]),H??=r.getPropertyOptions(L),!((H.hasChanged??j3)(t,C)||H.useDefault&&H.reflect&&t===this._$Ej?.get(L)&&!this.hasAttribute(r._$Eu(L,H))))return;this.C(L,C,H)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(L,C,{useDefault:H,reflect:V,wrapped:t},r){H&&!(this._$Ej??=new Map).has(L)&&(this._$Ej.set(L,r??C??this[L]),t!==!0||r!==void 0)||(this._$AL.has(L)||(this.hasUpdated||H||(C=void 0),this._$AL.set(L,C)),V===!0&&this._$Em!==L&&(this._$Eq??=new Set).add(L))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(C){Promise.reject(C)}let L=this.scheduleUpdate();return L!=null&&await L,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[V,t]of this._$Ep)this[V]=t;this._$Ep=void 0}let H=this.constructor.elementProperties;if(H.size>0)for(let[V,t]of H){let{wrapped:r}=t,M=this[V];r!==!0||this._$AL.has(V)||M===void 0||this.C(V,void 0,t,M)}}let L=!1,C=this._$AL;try{L=this.shouldUpdate(C),L?(this.willUpdate(C),this._$EO?.forEach(H=>H.hostUpdate?.()),this.update(C)):this._$EM()}catch(H){throw L=!1,this._$EM(),H}L&&this._$AE(C)}willUpdate(L){}_$AE(L){this._$EO?.forEach(C=>C.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(L)),this.updated(L)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(L){return!0}update(L){this._$Eq&&=this._$Eq.forEach(C=>this._$ET(C,this[C])),this._$EM()}updated(L){}firstUpdated(L){}};M1.elementStyles=[],M1.shadowRootOptions={mode:"open"},M1[H2("elementProperties")]=new Map,M1[H2("finalized")]=new Map,W7?.({ReactiveElement:M1}),(W2.reactiveElementVersions??=[]).push("2.1.2");var P5=globalThis,Y3=e=>e,U2=P5.trustedTypes,X3=U2?U2.createPolicy("lit-html",{createHTML:e=>e}):void 0,e0="$lit$",d1=`lit$${Math.random().toFixed(9).slice(2)}$`,t0="?"+d1,U7=`<${t0}>`,f1=document,L2=()=>f1.createComment(""),e2=e=>e===null||typeof e!="object"&&typeof e!="function",T5=Array.isArray,z7=e=>T5(e)||typeof e?.[Symbol.iterator]=="function",b5=`[ 	
\f\r]`,V2=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,J3=/-->/g,C0=/>/g,u1=RegExp(`>|${b5}(?:([^\\s"'>=/]+)(${b5}*=${b5}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),H0=/'/g,V0=/"/g,r0=/^(?:script|style|textarea|title)$/i,B5=e=>(L,...C)=>({_$litType$:e,strings:L,values:C}),d=B5(1),p=B5(2),j4=B5(3),h1=Symbol.for("lit-noChange"),m=Symbol.for("lit-nothing"),L0=new WeakMap,Z1=f1.createTreeWalker(f1,129);function M0(e,L){if(!T5(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return X3!==void 0?X3.createHTML(L):L}var Q7=(e,L)=>{let C=e.length-1,H=[],V,t=L===2?"<svg>":L===3?"<math>":"",r=V2;for(let M=0;M<C;M++){let i=e[M],o,a,n=-1,A=0;for(;A<i.length&&(r.lastIndex=A,a=r.exec(i),a!==null);)A=r.lastIndex,r===V2?a[1]==="!--"?r=J3:a[1]!==void 0?r=C0:a[2]!==void 0?(r0.test(a[2])&&(V=RegExp("</"+a[2],"g")),r=u1):a[3]!==void 0&&(r=u1):r===u1?a[0]===">"?(r=V??V2,n=-1):a[1]===void 0?n=-2:(n=r.lastIndex-a[2].length,o=a[1],r=a[3]===void 0?u1:a[3]==='"'?V0:H0):r===V0||r===H0?r=u1:r===J3||r===C0?r=V2:(r=u1,V=void 0);let l=r===u1&&e[M+1].startsWith("/>")?" ":"";t+=r===V2?i+U7:n>=0?(H.push(o),i.slice(0,n)+e0+i.slice(n)+d1+l):i+d1+(n===-2?M:l)}return[M0(e,t+(e[C]||"<?>")+(L===2?"</svg>":L===3?"</math>":"")),H]},t2=class e{constructor({strings:L,_$litType$:C},H){let V;this.parts=[];let t=0,r=0,M=L.length-1,i=this.parts,[o,a]=Q7(L,C);if(this.el=e.createElement(o,H),Z1.currentNode=this.el.content,C===2||C===3){let n=this.el.content.firstChild;n.replaceWith(...n.childNodes)}for(;(V=Z1.nextNode())!==null&&i.length<M;){if(V.nodeType===1){if(V.hasAttributes())for(let n of V.getAttributeNames())if(n.endsWith(e0)){let A=a[r++],l=V.getAttribute(n).split(d1),s=/([.?@])?(.*)/.exec(A);i.push({type:1,index:t,name:s[2],strings:l,ctor:s[1]==="."?k5:s[1]==="?"?w5:s[1]==="@"?$5:D1}),V.removeAttribute(n)}else n.startsWith(d1)&&(i.push({type:6,index:t}),V.removeAttribute(n));if(r0.test(V.tagName)){let n=V.textContent.split(d1),A=n.length-1;if(A>0){V.textContent=U2?U2.emptyScript:"";for(let l=0;l<A;l++)V.append(n[l],L2()),Z1.nextNode(),i.push({type:2,index:++t});V.append(n[A],L2())}}}else if(V.nodeType===8)if(V.data===t0)i.push({type:2,index:t});else{let n=-1;for(;(n=V.data.indexOf(d1,n+1))!==-1;)i.push({type:7,index:t}),n+=d1.length-1}t++}}static createElement(L,C){let H=f1.createElement("template");return H.innerHTML=L,H}};function F1(e,L,C=e,H){if(L===h1)return L;let V=H!==void 0?C._$Co?.[H]:C._$Cl,t=e2(L)?void 0:L._$litDirective$;return V?.constructor!==t&&(V?._$AO?.(!1),t===void 0?V=void 0:(V=new t(e),V._$AT(e,C,H)),H!==void 0?(C._$Co??=[])[H]=V:C._$Cl=V),V!==void 0&&(L=F1(e,V._$AS(e,L.values),V,H)),L}var O5=class{constructor(L,C){this._$AV=[],this._$AN=void 0,this._$AD=L,this._$AM=C}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(L){let{el:{content:C},parts:H}=this._$AD,V=(L?.creationScope??f1).importNode(C,!0);Z1.currentNode=V;let t=Z1.nextNode(),r=0,M=0,i=H[0];for(;i!==void 0;){if(r===i.index){let o;i.type===2?o=new r2(t,t.nextSibling,this,L):i.type===1?o=new i.ctor(t,i.name,i.strings,this,L):i.type===6&&(o=new _5(t,this,L)),this._$AV.push(o),i=H[++M]}r!==i?.index&&(t=Z1.nextNode(),r++)}return Z1.currentNode=f1,V}p(L){let C=0;for(let H of this._$AV)H!==void 0&&(H.strings!==void 0?(H._$AI(L,H,C),C+=H.strings.length-2):H._$AI(L[C])),C++}},r2=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(L,C,H,V){this.type=2,this._$AH=m,this._$AN=void 0,this._$AA=L,this._$AB=C,this._$AM=H,this.options=V,this._$Cv=V?.isConnected??!0}get parentNode(){let L=this._$AA.parentNode,C=this._$AM;return C!==void 0&&L?.nodeType===11&&(L=C.parentNode),L}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(L,C=this){L=F1(this,L,C),e2(L)?L===m||L==null||L===""?(this._$AH!==m&&this._$AR(),this._$AH=m):L!==this._$AH&&L!==h1&&this._(L):L._$litType$!==void 0?this.$(L):L.nodeType!==void 0?this.T(L):z7(L)?this.k(L):this._(L)}O(L){return this._$AA.parentNode.insertBefore(L,this._$AB)}T(L){this._$AH!==L&&(this._$AR(),this._$AH=this.O(L))}_(L){this._$AH!==m&&e2(this._$AH)?this._$AA.nextSibling.data=L:this.T(f1.createTextNode(L)),this._$AH=L}$(L){let{values:C,_$litType$:H}=L,V=typeof H=="number"?this._$AC(L):(H.el===void 0&&(H.el=t2.createElement(M0(H.h,H.h[0]),this.options)),H);if(this._$AH?._$AD===V)this._$AH.p(C);else{let t=new O5(V,this),r=t.u(this.options);t.p(C),this.T(r),this._$AH=t}}_$AC(L){let C=L0.get(L.strings);return C===void 0&&L0.set(L.strings,C=new t2(L)),C}k(L){T5(this._$AH)||(this._$AH=[],this._$AR());let C=this._$AH,H,V=0;for(let t of L)V===C.length?C.push(H=new e(this.O(L2()),this.O(L2()),this,this.options)):H=C[V],H._$AI(t),V++;V<C.length&&(this._$AR(H&&H._$AB.nextSibling,V),C.length=V)}_$AR(L=this._$AA.nextSibling,C){for(this._$AP?.(!1,!0,C);L!==this._$AB;){let H=Y3(L).nextSibling;Y3(L).remove(),L=H}}setConnected(L){this._$AM===void 0&&(this._$Cv=L,this._$AP?.(L))}},D1=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(L,C,H,V,t){this.type=1,this._$AH=m,this._$AN=void 0,this.element=L,this.name=C,this._$AM=V,this.options=t,H.length>2||H[0]!==""||H[1]!==""?(this._$AH=Array(H.length-1).fill(new String),this.strings=H):this._$AH=m}_$AI(L,C=this,H,V){let t=this.strings,r=!1;if(t===void 0)L=F1(this,L,C,0),r=!e2(L)||L!==this._$AH&&L!==h1,r&&(this._$AH=L);else{let M=L,i,o;for(L=t[0],i=0;i<t.length-1;i++)o=F1(this,M[H+i],C,i),o===h1&&(o=this._$AH[i]),r||=!e2(o)||o!==this._$AH[i],o===m?L=m:L!==m&&(L+=(o??"")+t[i+1]),this._$AH[i]=o}r&&!V&&this.j(L)}j(L){L===m?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,L??"")}},k5=class extends D1{constructor(){super(...arguments),this.type=3}j(L){this.element[this.name]=L===m?void 0:L}},w5=class extends D1{constructor(){super(...arguments),this.type=4}j(L){this.element.toggleAttribute(this.name,!!L&&L!==m)}},$5=class extends D1{constructor(L,C,H,V,t){super(L,C,H,V,t),this.type=5}_$AI(L,C=this){if((L=F1(this,L,C,0)??m)===h1)return;let H=this._$AH,V=L===m&&H!==m||L.capture!==H.capture||L.once!==H.once||L.passive!==H.passive,t=L!==m&&(H===m||V);V&&this.element.removeEventListener(this.name,this,H),t&&this.element.addEventListener(this.name,this,L),this._$AH=L}handleEvent(L){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,L):this._$AH.handleEvent(L)}},_5=class{constructor(L,C,H){this.element=L,this.type=6,this._$AN=void 0,this._$AM=C,this.options=H}get _$AU(){return this._$AM._$AU}_$AI(L){F1(this,L)}};var K7=P5.litHtmlPolyfillSupport;K7?.(t2,r2),(P5.litHtmlVersions??=[]).push("3.3.3");var i0=(e,L,C)=>{let H=C?.renderBefore??L,V=H._$litPart$;if(V===void 0){let t=C?.renderBefore??null;H._$litPart$=V=new r2(L.insertBefore(L2(),t),t,void 0,C??{})}return V._$AI(e),V};var R5=globalThis,z=class extends M1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let L=super.createRenderRoot();return this.renderOptions.renderBefore??=L.firstChild,L}update(L){let C=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(L),this._$Do=i0(C,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return h1}};z._$litElement$=!0,z.finalized=!0,R5.litElementHydrateSupport?.({LitElement:z});var q7=R5.litElementPolyfillSupport;q7?.({LitElement:z});(R5.litElementVersions??=[]).push("4.2.2");function g(e,L="icon"){return d`<svg class=${L} viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d=${e}></path></svg>`}var M2=(e,L,C)=>Math.min(C,Math.max(L,e));function o0(e,L){customElements.get(e)||customElements.define(e,L)}var i2=class extends z{constructor(){super();this.onDown=C=>{if(this.disabled)return;let H=C.currentTarget;H.setPointerCapture(C.pointerId);let V=C.clientX,t=C.clientY,r=C.pointerType==="mouse",M=n=>{if(!r){if(Math.abs(n.clientY-t)>8&&Math.abs(n.clientY-t)>Math.abs(n.clientX-V)){o(!1);return}Math.abs(n.clientX-V)>4&&(r=!0)}r&&(this._drag=this.valueAt(n.clientX),this.emit("value-changing",this._drag))},i=n=>{this._drag=this.valueAt(n.clientX),o(!0)},o=n=>{H.removeEventListener("pointermove",M),H.removeEventListener("pointerup",i),H.removeEventListener("pointercancel",a),n&&this._drag!==void 0&&this._drag!==this.value&&(this.value=this._drag,this.emit("value-changed",this._drag)),this._drag=void 0},a=()=>o(!1);H.addEventListener("pointermove",M),H.addEventListener("pointerup",i),H.addEventListener("pointercancel",a),r&&(this._drag=this.valueAt(C.clientX),this.emit("value-changing",this._drag))};this.onKey=C=>{let H=Math.max(this.step,(this.max-this.min)/10),V={ArrowRight:this.step,ArrowUp:this.step,ArrowLeft:-this.step,ArrowDown:-this.step,PageUp:H,PageDown:-H},t;C.key in V?t=this.value+V[C.key]:C.key==="Home"?t=this.min:C.key==="End"&&(t=this.max),t!==void 0&&(C.preventDefault(),t=M2(Math.round(t/this.step)*this.step,this.min,this.max),t!==this.value&&(this.value=t,this.emit("value-changed",t)))};this.min=0,this.max=100,this.step=1,this.value=0,this.segments=!1,this.disabled=!1,this.label="",this.unit="",this.inline=!1,this.novalue=!1,this._drag=void 0}get shown(){return this._drag??this.value}frac(C){return this.max===this.min?0:(M2(C,this.min,this.max)-this.min)/(this.max-this.min)}valueAt(C){let H=this.renderRoot.querySelector(".track").getBoundingClientRect(),V=M2((C-H.left)/H.width,0,1);if(this.segments){let r=Math.round((this.max-this.min)/this.step)+1,M=M2(Math.floor(V*r),0,r-1);return this.min+M*this.step}let t=this.min+V*(this.max-this.min);return M2(Math.round(t/this.step)*this.step,this.min,this.max)}emit(C,H){this.dispatchEvent(new CustomEvent(C,{detail:{value:H},bubbles:!0,composed:!0}))}render(){let C=this.shown,H=this.frac(C),V=t=>this.step<1?t.toFixed(1):String(Math.round(t));if(this.segments){let t=Math.round((this.max-this.min)/this.step)+1,r=Array.from({length:t},(M,i)=>this.min+i*this.step);return d`<div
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
          ${r.map(M=>d`<div class="seg ${M<=C?"on":""} ${M===C?"cur":""}"></div>`)}
        </div>
      </div>`}return d`<div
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
      <div class="fill" style="width:${(H*100).toFixed(2)}%"></div>
      ${this.marker!==void 0&&!Number.isNaN(this.marker)?d`<div class="marker" style="left:${(this.frac(this.marker)*100).toFixed(2)}%"></div>`:m}
      <div class="thumb" style="left:${(H*100).toFixed(2)}%"></div>
      <div class="text">
        <span>${this.inline?this.label:""}</span><span class="v">${this.novalue&&this._drag===void 0?"":`${V(C)}${this.unit}`}</span>
      </div>
    </div>`}willUpdate(C){C.has("value")&&this._drag}};i2.properties={min:{type:Number},max:{type:Number},step:{type:Number},value:{type:Number},marker:{type:Number},segments:{type:Boolean},disabled:{type:Boolean,reflect:!0},label:{type:String},unit:{type:String},inline:{type:Boolean},novalue:{type:Boolean},_drag:{state:!0}},i2.styles=O`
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
  `;o0("aa-slider",i2);var o2=class extends z{constructor(){super(),this.options=[],this.value="",this.disabled=!1,this.label=""}render(){let L=this.options.length||1,C=this.options.findIndex(H=>H.value===this.value);return d`<div class="wrap" role="radiogroup" aria-label=${this.label}>
      ${C>=0?d`<div
            class="hl"
            style="left:calc(4px + (100% - 8px) * ${C} / ${L});width:calc((100% - 8px) / ${L} - 2px)"
          ></div>`:m}
      ${this.options.map(H=>d`<button
          class=${H.value===this.value?"sel":""}
          role="radio"
          aria-checked=${H.value===this.value?"true":"false"}
          ?disabled=${H.disabled}
          title=${H.label}
          @click=${()=>this.pick(H.value)}
        >
          ${H.icon?p`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d=${H.icon}></path></svg>`:m}
          <span>${H.label}</span>
        </button>`)}
    </div>`}pick(L){L!==this.value&&(this.value=L,this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:L},bubbles:!0,composed:!0})))}};o2.properties={options:{attribute:!1},value:{type:String},disabled:{type:Boolean,reflect:!0},label:{type:String}},o2.styles=O`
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
  `;o0("aa-segmented",o2);var a0;async function j7(){customElements.get("ha-form")||(a0??=(async()=>{try{await(await(await window.loadCardHelpers?.())?.createCardElement({type:"entities",entities:[]}))?.constructor?.getConfigElement?.()}catch{}})(),await a0)}var Y7={device:"Device",entity:"Primary entity (optional, instead of device)",name:"Name (optional)",show_header:"Show header",show_stats:"Show readouts",show_controls:"Show controls",animations:"Animations",demo:"Demo mode (simulated data)",stage_tap:"Tapping the appliance",layout:"Layout",entities:"Entity overrides"};function n0(e,L){if(customElements.get(e))return;class C extends z{constructor(){super();this.computeLabel=t=>L.roles.find(M=>M.name===t.name)?.label??L.labels?.[t.name]??Y7[t.name]??t.title??t.name;this.computeHelper=t=>L.helpers?.[t.name];this.changed=t=>{t.stopPropagation();let r={...t.detail.value},M={show_header:!0,show_stats:!0,show_controls:!0,animations:!0,stage_tap:"more-info",demo:!1};for(let[i,o]of Object.entries(M))r[i]===o&&delete r[i];if(r.entities){let i=Object.fromEntries(Object.entries(r.entities).filter(([,o])=>!!o));Object.keys(i).length?r.entities=i:delete r.entities}r.name||delete r.name,this._config=r,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:r},bubbles:!0,composed:!0}))};this._ready=!!customElements.get("ha-form"),this._ready||j7().then(()=>this._ready=!0)}setConfig(t){this._config=t}schema(){return[{name:"device",selector:{device:{filter:L.integrations.map(r=>({integration:r}))}}},{name:"name",selector:{text:{}}},{type:"grid",name:"",schema:[{name:"show_header",selector:{boolean:{}}},{name:"show_stats",selector:{boolean:{}}},{name:"show_controls",selector:{boolean:{}}},{name:"animations",selector:{boolean:{}}}]},{name:"stage_tap",selector:{select:{mode:"dropdown",options:[{value:"more-info",label:"Open details"},{value:"toggle",label:"Toggle power"},{value:"none",label:"Nothing"}]}}},...L.extra??[],{type:"expandable",name:"entities",title:"Entity overrides (only if auto-detection picks the wrong one)",schema:L.roles.map(r=>({name:r.name,selector:{entity:{domain:r.domain}}}))},{name:"demo",selector:{boolean:{}}}]}render(){if(!this.hass||!this._config)return m;if(!this._ready)return d`<div class="hint">Loading editor…</div>`;let t={show_header:!0,show_stats:!0,show_controls:!0,animations:!0,stage_tap:"more-info",...this._config};return d`
        <div class="hint">
          Pick your device and the card finds its entities automatically. Overrides are only needed for renamed or
          template entities.
        </div>
        <ha-form
          .hass=${this.hass}
          .data=${t}
          .schema=${this.schema()}
          .computeLabel=${this.computeLabel}
          .computeHelper=${this.computeHelper}
          @value-changed=${this.changed}
        ></ha-form>
      `}}C.properties={hass:{attribute:!1},_config:{state:!0},_ready:{state:!0}},C.styles=O`
      .hint {
        color: var(--secondary-text-color);
        font-size: 0.85rem;
        margin: 4px 0 12px;
      }
    `,customElements.define(e,C)}var X7="unavailable",J7="unknown";function F5(e){return!!e&&e.state!==X7&&e.state!==J7}function A0(e,L){let[C,H]=L.split(".",2);return{entityId:L,domain:C,objectId:H??"",reg:e.entities?.[L],state:e.states[L]}}function d0(e,L){if(L.device&&e.devices?.[L.device])return L.device;if(L.entity)return e.entities?.[L.entity]?.device_id}function i1(e,L){let C=[];for(let H of Object.values(e.entities??{}))H.device_id===L&&e.states[H.entity_id]&&C.push(A0(e,H.entity_id));return C}function D5(e,L){let C=L.split(".",2)[1];return C?Object.keys(e.states).filter(H=>H.split(".",2)[1]?.startsWith(C)).map(H=>A0(e,H)):[]}function C4(e,L){if(!L.domains.includes(e.domain)||L.platforms&&e.reg?.platform&&!L.platforms.includes(e.reg.platform)||L.filter&&!L.filter(e))return 0;let C=0,H=e.reg?.translation_key;H&&L.keys?.includes(H)&&(C+=100);let V=e.state?.attributes.device_class;V&&L.deviceClasses?.includes(V)&&(C+=30),L.patterns?.some(M=>M.test(e.objectId))&&(C+=40);let t=e.reg?.name??e.state?.attributes.friendly_name??"";t&&L.names?.some(M=>M.test(t))&&(C+=20);let r=e.state?.attributes.unit_of_measurement;return C>0&&r&&L.units?.includes(r)&&(C+=5),C===0&&L.anyOfDomain&&(C=1),C>0&&e.reg?.hidden&&(C-=2),C}function E5(e,L,C,H={}){let V={},t=new Set;for(let[r,M]of Object.entries(H))M&&(V[r]=M,t.add(M));for(let r of Object.keys(C)){if(V[r])continue;let M=C[r],i,o=0;for(let a of L){if(!M.shared&&t.has(a.entityId))continue;let n=C4(a,M);n>o&&(i=a,o=n)}i&&(V[r]=i.entityId,M.shared||t.add(i.entityId))}return V}function s0(e,L,C){let H=new Map;for(let t of Object.values(e.entities??{}))!t.device_id||!t.platform||!L.includes(t.platform)||H.set(t.device_id,!0);let V=[];for(let t of H.keys()){let r=e.devices?.[t];if(!r)continue;let M={manufacturer:(r.manufacturer??"").toLowerCase(),model:(r.model??"").toLowerCase(),modelId:(r.model_id??"").toLowerCase(),name:(r.name_by_user??r.name??"").toLowerCase()};C(M)&&V.push(t)}return V}function p0(e,L){if(!L)return;let C=e.devices?.[L];return C&&(C.name_by_user||C.name)||void 0}var Q2=new Set,K2=0,z2=0;function l0(e){let L=z2?Math.min((e-z2)/1e3,.1):.016666666666666666;z2=e;for(let C of Q2)try{C(L,e)}catch(H){console.error("[animated-appliances] frame error",H)}K2=Q2.size?requestAnimationFrame(l0):0,K2||(z2=0)}function m0(e){return Q2.add(e),K2||(K2=requestAnimationFrame(l0)),()=>{Q2.delete(e)}}var v0=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,q2=class{constructor(L,C){this.el=L;this.cb=C;this.inView=!1;this.onDoc=()=>this.emit();this.visible=!1}start(){if(typeof IntersectionObserver>"u"){this.inView=!0,this.emit();return}this.io=new IntersectionObserver(L=>{for(let C of L)this.inView=C.isIntersecting;this.emit()},{rootMargin:"64px"}),this.io.observe(this.el),document.addEventListener("visibilitychange",this.onDoc)}stop(){this.io?.disconnect(),this.io=void 0,document.removeEventListener("visibilitychange",this.onDoc),this.inView=!1,this.emit()}emit(){let L=this.inView&&document.visibilityState!=="hidden";L!==this.visible&&(this.visible=L,this.cb(L))}},j2=class{constructor(L=0,C=6){this.speed=C;this.value=L}step(L,C){let H=1-Math.exp(-this.speed*C);return this.value+=(L-this.value)*H,Math.abs(L-this.value)<1e-4&&(this.value=L),this.value}};function N5(e,L=0){let C=Math.floor(e),H=e-C,V=r=>{let M=Math.sin((r+L*57.13)*127.1)*43758.5453;return M-Math.floor(M)},t=H*H*(3-2*H);return(V(C)*(1-t)+V(C+1)*t)*2-1}var I5=class{constructor(L){this.cfg=L;this.particles=[];this.carry=0}},x0=new Map;function H4(e,L){let C=`${L}|${e}`,H=x0.get(C);if(H)return H;H=document.createElement("canvas");let V=64;H.width=H.height=V;let t=H.getContext("2d");if(L==="drop"){let r=t.createRadialGradient(V*.42,V*.4,1,V/2,V/2,V/2);r.addColorStop(0,"rgba(255,255,255,0.95)"),r.addColorStop(.25,`rgba(${e},0.9)`),r.addColorStop(.85,`rgba(${e},0.55)`),r.addColorStop(1,`rgba(${e},0)`),t.fillStyle=r,t.beginPath(),t.arc(V/2,V/2,V/2,0,Math.PI*2),t.fill()}else{let r=t.createRadialGradient(V/2,V/2,0,V/2,V/2,V/2),M=L==="puff";r.addColorStop(0,`rgba(${e},1)`),r.addColorStop(M?.35:.5,`rgba(${e},${M?.55:.8})`),r.addColorStop(M?.7:.85,`rgba(${e},${M?.18:.2})`),r.addColorStop(1,`rgba(${e},0)`),t.fillStyle=r,t.fillRect(0,0,V,V)}return x0.set(C,H),H}var a2=(e,L)=>e+Math.random()*(L-e),Y2=class{constructor(L,C,H){this.canvas=L;this.vbW=C;this.vbH=H;this.emitters=new Map;this.scale=1;this.dpr=1;this.time=0;this.ctx=L.getContext("2d"),this.resize()}resize(){let L=this.canvas.getBoundingClientRect();this.dpr=Math.min(window.devicePixelRatio||1,2);let C=Math.max(1,Math.round(L.width*this.dpr)),H=Math.max(1,Math.round(L.height*this.dpr));this.canvas.width!==C&&(this.canvas.width=C),this.canvas.height!==H&&(this.canvas.height=H),this.scale=C/this.vbW,this.vbH}set(L,C){let H=this.emitters.get(L);if(!C){H&&(H.cfg={...H.cfg,rate:0});return}H?H.cfg=C:this.emitters.set(L,new I5(C))}get active(){for(let L of this.emitters.values())if(L.cfg.rate>0||L.particles.length)return!0;return!1}clear(){for(let L of this.emitters.values())L.particles.length=0;this.draw()}prewarm(L,C=1/30){for(let H=0;H<L;H+=C)this.update(C)}update(L){this.time+=L;for(let C of this.emitters.values()){let H=C.cfg;for(C.carry+=H.rate*L;C.carry>=1;){C.carry-=1;let o=H.angle+a2(-(H.cone??0),H.cone??0),a=a2(H.speed[0],H.speed[1]);C.particles.push({x:H.x+a2(-(H.spreadX??0),H.spreadX??0),y:H.y+a2(-(H.spreadY??0),H.spreadY??0),vx:Math.cos(o)*a,vy:Math.sin(o)*a,age:0,life:a2(H.life[0],H.life[1]),seed:Math.random()*1e3})}let V=H.drag??0,t=H.gravity?.[0]??0,r=H.gravity?.[1]??0,M=H.turbulence??0,i=[];for(let o of C.particles){if(o.age+=L,o.age>=o.life)continue;let a=Math.max(0,1-V*L);o.vx=o.vx*a+t*L,o.vy=o.vy*a+r*L,M&&(o.vx+=N5(this.time*.9+o.seed,1)*M*L*4,o.vy+=N5(this.time*.7+o.seed,2)*M*L*1.5),o.x+=o.vx*L,o.y+=o.vy*L,!(H.floorY!==void 0&&o.y>H.floorY)&&i.push(o)}C.particles=i}}draw(){let L=this.ctx;if(!L)return;L.setTransform(1,0,0,1,0,0),L.clearRect(0,0,this.canvas.width,this.canvas.height);let C=this.scale;for(let H of this.emitters.values()){let V=H.cfg;if(!H.particles.length)continue;L.save(),V.clip&&(L.beginPath(),L.rect(V.clip[0]*C,V.clip[1]*C,V.clip[2]*C,V.clip[3]*C),L.clip()),L.globalCompositeOperation=V.blend??"source-over";let t=V.fadeIn??.15;if(V.kind==="streak"){L.lineCap="round";for(let r of H.particles){let M=r.age/r.life,i=V.alpha*(M<t?M/t:1-(M-t)/(1-t));if(i<=.004)continue;let o=.11,a=(V.size[0]+(V.size[1]-V.size[0])*M)*C,n=r.x*C,A=r.y*C,l=(r.x-r.vx*o)*C,s=(r.y-r.vy*o)*C,u=L.createLinearGradient(l,s,n,A);u.addColorStop(0,`rgba(${V.color},0)`),u.addColorStop(1,`rgba(${V.color},${Math.min(1,i).toFixed(3)})`),L.strokeStyle=u,L.lineWidth=Math.max(.6,a),L.beginPath(),L.moveTo(l,s),L.lineTo(n,A),L.stroke()}}else{let r=H4(V.color,V.kind);for(let M of H.particles){let i=M.age/M.life,o=V.alpha*(i<t?i/t:Math.pow(1-(i-t)/(1-t),1.2));if(o<=.003)continue;let a=(V.size[0]+(V.size[1]-V.size[0])*Math.sqrt(i))*C;if(L.globalAlpha=Math.min(1,o),V.kind==="drop"){let n=Math.min(1.8,1+Math.abs(M.vy)/260);L.drawImage(r,M.x*C-a,M.y*C-a*n,a*2,a*2*n)}else L.drawImage(r,M.x*C-a,M.y*C-a,a*2,a*2)}L.globalAlpha=1}L.restore()}}};var G=O`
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
`;var G5="M19,18.31V20A2,2 0 0,1 17,22H7A2,2 0 0,1 5,20V16.3C4.54,16.12 3.95,16 3,16A1,1 0 0,1 2,15A1,1 0 0,1 3,14C3.82,14 4.47,14.08 5,14.21V12.3C4.54,12.12 3.95,12 3,12A1,1 0 0,1 2,11A1,1 0 0,1 3,10C3.82,10 4.47,10.08 5,10.21V8.3C4.54,8.12 3.95,8 3,8A1,1 0 0,1 2,7A1,1 0 0,1 3,6C3.82,6 4.47,6.08 5,6.21V4A2,2 0 0,1 7,2H17A2,2 0 0,1 19,4V6.16C20.78,6.47 21.54,7.13 21.71,7.29C22.1,7.68 22.1,8.32 21.71,8.71C21.32,9.1 20.8,9.09 20.29,8.71V8.71C20.29,8.71 19.25,8 17,8C15.74,8 14.91,8.41 13.95,8.9C12.91,9.41 11.74,10 10,10C9.64,10 9.31,10 9,9.96V7.95C9.3,8 9.63,8 10,8C11.26,8 12.09,7.59 13.05,7.11C14.09,6.59 15.27,6 17,6V4H7V20H17V18C18.5,18 18.97,18.29 19,18.31M17,10C15.27,10 14.09,10.59 13.05,11.11C12.09,11.59 11.26,12 10,12C9.63,12 9.3,12 9,11.95V13.96C9.31,14 9.64,14 10,14C11.74,14 12.91,13.41 13.95,12.9C14.91,12.42 15.74,12 17,12C19.25,12 20.29,12.71 20.29,12.71V12.71C20.8,13.1 21.32,13.1 21.71,12.71C22.1,12.32 22.1,11.69 21.71,11.29C21.5,11.08 20.25,10 17,10M17,14C15.27,14 14.09,14.59 13.05,15.11C12.09,15.59 11.26,16 10,16C9.63,16 9.3,16 9,15.95V17.96C9.31,18 9.64,18 10,18C11.74,18 12.91,17.41 13.95,16.9C14.91,16.42 15.74,16 17,16C19.25,16 20.29,16.71 20.29,16.71V16.71C20.8,17.1 21.32,17.1 21.71,16.71C22.1,16.32 22.1,15.69 21.71,15.29C21.5,15.08 20.25,14 17,14Z";var W5="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z";var X2="M16,20H20V16H16M16,14H20V10H16M10,8H14V4H10M16,8H20V4H16M10,14H14V10H10M4,14H8V10H4M4,20H8V16H4M10,20H14V16H10M4,8H8V4H4V8Z";var n2="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z";var S1="M12,6V9L16,5L12,1V4A8,8 0 0,0 4,12C4,13.57 4.46,15.03 5.24,16.26L6.7,14.8C6.25,13.97 6,13 6,12A6,6 0 0,1 12,6M18.76,7.74L17.3,9.2C17.74,10.04 18,11 18,12A6,6 0 0,1 12,18V15L8,19L12,23V20A8,8 0 0,0 20,12C20,10.43 19.54,8.97 18.76,7.74Z";var A2="M9,10V12H7V10H9M13,10V12H11V10H13M17,10V12H15V10H17M19,3A2,2 0 0,1 21,5V19A2,2 0 0,1 19,21H5C3.89,21 3,20.1 3,19V5A2,2 0 0,1 5,3H6V1H8V3H16V1H18V3H19M19,19V8H5V19H19M9,14V16H7V14H9M13,14V16H11V14H13M17,14V16H15V14H17Z";var d2="M3,6H21V18H3V6M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9M7,8A2,2 0 0,1 5,10V14A2,2 0 0,1 7,16H17A2,2 0 0,1 19,14V10A2,2 0 0,1 17,8H7Z";var J2="M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z";var U5="M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z";var z5="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z";var C5="M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z";var Q5="M16,12A2,2 0 0,1 18,10A2,2 0 0,1 20,12A2,2 0 0,1 18,14A2,2 0 0,1 16,12M10,12A2,2 0 0,1 12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12M4,12A2,2 0 0,1 6,10A2,2 0 0,1 8,12A2,2 0 0,1 6,14A2,2 0 0,1 4,12Z";var K5="M12,11A1,1 0 0,0 11,12A1,1 0 0,0 12,13A1,1 0 0,0 13,12A1,1 0 0,0 12,11M12.5,2C17,2 17.11,5.57 14.75,6.75C13.76,7.24 13.32,8.29 13.13,9.22C13.61,9.42 14.03,9.73 14.35,10.13C18.05,8.13 22.03,8.92 22.03,12.5C22.03,17 18.46,17.1 17.28,14.73C16.78,13.74 15.72,13.3 14.79,13.11C14.59,13.59 14.28,14 13.88,14.34C15.87,18.03 15.08,22 11.5,22C7,22 6.91,18.42 9.27,17.24C10.25,16.75 10.69,15.71 10.89,14.79C10.4,14.59 9.97,14.27 9.65,13.87C5.96,15.85 2,15.07 2,11.5C2,7 5.56,6.89 6.74,9.26C7.24,10.25 8.29,10.68 9.22,10.87C9.41,10.39 9.73,9.97 10.14,9.65C8.15,5.96 8.94,2 12.5,2Z";var H5="M17.66 11.2C17.43 10.9 17.15 10.64 16.89 10.38C16.22 9.78 15.46 9.35 14.82 8.72C13.33 7.26 13 4.85 13.95 3C13 3.23 12.17 3.75 11.46 4.32C8.87 6.4 7.85 10.07 9.07 13.22C9.11 13.32 9.15 13.42 9.15 13.55C9.15 13.77 9 13.97 8.8 14.05C8.57 14.15 8.33 14.09 8.14 13.93C8.08 13.88 8.04 13.83 8 13.76C6.87 12.33 6.69 10.28 7.45 8.64C5.78 10 4.87 12.3 5 14.47C5.06 14.97 5.12 15.47 5.29 15.97C5.43 16.57 5.7 17.17 6 17.7C7.08 19.43 8.95 20.67 10.96 20.92C13.1 21.19 15.39 20.8 17.03 19.32C18.86 17.66 19.5 15 18.56 12.72L18.43 12.46C18.22 12 17.66 11.2 17.66 11.2M14.5 17.5C14.22 17.74 13.76 18 13.4 18.1C12.28 18.5 11.16 17.94 10.5 17.28C11.69 17 12.4 16.12 12.61 15.23C12.78 14.43 12.46 13.77 12.33 13C12.21 12.26 12.23 11.63 12.5 10.94C12.69 11.32 12.89 11.7 13.13 12C13.9 13 15.11 13.44 15.37 14.8C15.41 14.94 15.43 15.08 15.43 15.23C15.46 16.05 15.1 16.95 14.5 17.5H14.5Z";var s2="M7,2V13H10V22L17,10H13L17,2H7Z";var q5="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12C20,14.4 19,16.5 17.3,18C15.9,16.7 14,16 12,16C10,16 8.2,16.7 6.7,18C5,16.5 4,14.4 4,12A8,8 0 0,1 12,4M14,5.89C13.62,5.9 13.26,6.15 13.1,6.54L11.81,9.77L11.71,10C11,10.13 10.41,10.6 10.14,11.26C9.73,12.29 10.23,13.45 11.26,13.86C12.29,14.27 13.45,13.77 13.86,12.74C14.12,12.08 14,11.32 13.57,10.76L13.67,10.5L14.96,7.29L14.97,7.26C15.17,6.75 14.92,6.17 14.41,5.96C14.28,5.91 14.15,5.89 14,5.89M10,6A1,1 0 0,0 9,7A1,1 0 0,0 10,8A1,1 0 0,0 11,7A1,1 0 0,0 10,6M7,9A1,1 0 0,0 6,10A1,1 0 0,0 7,11A1,1 0 0,0 8,10A1,1 0 0,0 7,9M17,9A1,1 0 0,0 16,10A1,1 0 0,0 17,11A1,1 0 0,0 18,10A1,1 0 0,0 17,9Z";var j5="M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z";var p2="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z";var Y5="M20,11H23V13H20V11M1,11H4V13H1V11M13,1V4H11V1H13M4.92,3.5L7.05,5.64L5.63,7.05L3.5,4.93L4.92,3.5M16.95,5.63L19.07,3.5L20.5,4.93L18.37,7.05L16.95,5.63M12,6A6,6 0 0,1 18,12C18,14.22 16.79,16.16 15,17.2V19A1,1 0 0,1 14,20H10A1,1 0 0,1 9,19V17.2C7.21,16.16 6,14.22 6,12A6,6 0 0,1 12,6M14,21V22A1,1 0 0,1 13,23H11A1,1 0 0,1 10,22V21H14M11,18H13V15.87C14.73,15.43 16,13.86 16,12A4,4 0 0,0 12,8A4,4 0 0,0 8,12C8,13.86 9.27,15.43 11,15.87V18Z",X5="M12,2A7,7 0 0,1 19,9C19,11.38 17.81,13.47 16,14.74V17A1,1 0 0,1 15,18H9A1,1 0 0,1 8,17V14.74C6.19,13.47 5,11.38 5,9A7,7 0 0,1 12,2M9,21V20H15V21A1,1 0 0,1 14,22H10A1,1 0 0,1 9,21M12,4A5,5 0 0,0 7,9C7,11.05 8.23,12.81 10,13.58V16H14V13.58C15.77,12.81 17,11.05 17,9A5,5 0 0,0 12,4Z";var J5="M11 15H6L13 1V9H18L11 23V15Z";var C3="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z";var E1="M5,7A2,2 0 0,0 3,9V15A2,2 0 0,0 5,17H8V15H5V9H8V7H5M11,7A2,2 0 0,0 9,9V15A2,2 0 0,0 11,17H13A2,2 0 0,0 15,15V9A2,2 0 0,0 13,7H11M11,9H13V15H11V9M16,10.5V12H19V13.5H17.5A1.5,1.5 0 0,0 16,15V18H20.5V16.5H17.5V15H19A1.5,1.5 0 0,0 20.5,13.5V12A1.5,1.5 0 0,0 19,10.5H16Z",H3="M21,16H3V4H21M21,2H3C1.89,2 1,2.89 1,4V16A2,2 0 0,0 3,18H10V20H8V22H16V20H14V18H21A2,2 0 0,0 23,16V4C23,2.89 22.1,2 21,2Z";var V3="M14,19H18V5H14M6,19H10V5H6V19Z";var L3="M8,5.14V19.14L19,12.14L8,5.14Z";var l2="M16.56,5.44L15.11,6.89C16.84,7.94 18,9.83 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12C6,9.83 7.16,7.94 8.88,6.88L7.44,5.44C5.36,6.88 4,9.28 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,9.28 18.64,6.88 16.56,5.44M13,3H11V13H13";var e3="M12,0C8.96,0 6.21,1.23 4.22,3.22L5.63,4.63C7.26,3 9.5,2 12,2C14.5,2 16.74,3 18.36,4.64L19.77,3.23C17.79,1.23 15.04,0 12,0M7.05,6.05L8.46,7.46C9.37,6.56 10.62,6 12,6C13.38,6 14.63,6.56 15.54,7.46L16.95,6.05C15.68,4.78 13.93,4 12,4C10.07,4 8.32,4.78 7.05,6.05M12,15A2,2 0 0,1 10,13A2,2 0 0,1 12,11A2,2 0 0,1 14,13A2,2 0 0,1 12,15M15,9H9A1,1 0 0,0 8,10V22A1,1 0 0,0 9,23H15A1,1 0 0,0 16,22V10A1,1 0 0,0 15,9Z";var t3="M12,5C16.97,5 21,7.69 21,11C21,12.68 19.96,14.2 18.29,15.29C19.36,14.42 20,13.32 20,12.13C20,9.29 16.42,7 12,7V10L8,6L12,2V5M12,19C7.03,19 3,16.31 3,13C3,11.32 4.04,9.8 5.71,8.71C4.64,9.58 4,10.68 4,11.88C4,14.71 7.58,17 12,17V14L16,18L12,22V19Z";var r3="M16.5,21C13.5,21 12.31,16.76 11.05,12.28C10.14,9.04 9,5 7.5,5C4.11,5 4,11.93 4,12H2C2,11.63 2.06,3 7.5,3C10.5,3 11.71,7.25 12.97,11.74C13.83,14.8 15,19 16.5,19C19.94,19 20.03,12.07 20.03,12H22.03C22.03,12.37 21.97,21 16.5,21Z";var M3="M16,18H18V6H16M6,18L14.5,12L6,6V18Z";var i3="M6,18V6H8V18H6M9.5,12L18,6V18L9.5,12Z";var o3="M23,12H17V10L20.39,6H17V4H23V6L19.62,10H23V12M15,16H9V14L12.39,10H9V8H15V10L11.62,14H15V16M7,20H1V18L4.39,14H1V12H7V14L3.62,18H7V20Z";var a3="M8.16,3L6.75,4.41L9.34,7H4C2.89,7 2,7.89 2,9V19C2,20.11 2.89,21 4,21H20C21.11,21 22,20.11 22,19V9C22,7.89 21.11,7 20,7H14.66L17.25,4.41L15.84,3L12,6.84L8.16,3M4,9H17V19H4V9M19.5,9A1,1 0 0,1 20.5,10A1,1 0 0,1 19.5,11A1,1 0 0,1 18.5,10A1,1 0 0,1 19.5,9M19.5,12A1,1 0 0,1 20.5,13A1,1 0 0,1 19.5,14A1,1 0 0,1 18.5,13A1,1 0 0,1 19.5,12Z";var m2="M15 13V5A3 3 0 0 0 9 5V13A5 5 0 1 0 15 13M12 4A1 1 0 0 1 13 5V8H11V5A1 1 0 0 1 12 4Z";var v2="M12,20A7,7 0 0,1 5,13A7,7 0 0,1 12,6A7,7 0 0,1 19,13A7,7 0 0,1 12,20M19.03,7.39L20.45,5.97C20,5.46 19.55,5 19.04,4.56L17.62,6C16.07,4.74 14.12,4 12,4A9,9 0 0,0 3,13A9,9 0 0,0 12,22C17,22 21,17.97 21,13C21,10.88 20.26,8.93 19.03,7.39M11,14H13V8H11M15,1H9V3H15V1Z";var n3="M16,21H8A1,1 0 0,1 7,20V12.07L5.7,13.12C5.31,13.5 4.68,13.5 4.29,13.12L1.46,10.29C1.07,9.9 1.07,9.27 1.46,8.88L7.34,3H9C9,4.1 10.34,5 12,5C13.66,5 15,4.1 15,3H16.66L22.54,8.88C22.93,9.27 22.93,9.9 22.54,10.29L19.71,13.12C19.32,13.5 18.69,13.5 18.3,13.12L17,12.07V20A1,1 0 0,1 16,21M20.42,9.58L16.11,5.28C15.8,5.63 15.43,5.94 15,6.2C14.16,6.7 13.13,7 12,7C10.3,7 8.79,6.32 7.89,5.28L3.58,9.58L5,11L8,9H9V19H15V9H16L19,11L20.42,9.58Z";var A3="M3,17V19H9V17H3M3,5V7H13V5H3M13,21V19H21V17H13V15H11V21H13M7,9V11H3V13H7V15H9V9H7M21,13V11H11V13H21M15,9H17V7H21V5H17V3H15V9Z";var d3="M18,7V4A2,2 0 0,0 16,2H8A2,2 0 0,0 6,4V7H5V13L8,19V22H16V19L19,13V7H18M8,4H16V7H14V5H13V7H11V5H10V7H8V4Z";var V5="M14,3.23V5.29C16.89,6.15 19,8.83 19,12C19,15.17 16.89,17.84 14,18.7V20.77C18,19.86 21,16.28 21,12C21,7.72 18,4.14 14,3.23M16.5,12C16.5,10.23 15.5,8.71 14,7.97V16C15.5,15.29 16.5,13.76 16.5,12M3,9V15H7L12,20V4L7,9H3Z";var s3="M3,9H7L12,4V20L7,15H3V9M14,11H22V13H14V11Z";var L5="M12,4L9.91,6.09L12,8.18M4.27,3L3,4.27L7.73,9H3V15H7L12,20V13.27L16.25,17.53C15.58,18.04 14.83,18.46 14,18.7V20.77C15.38,20.45 16.63,19.82 17.68,18.96L19.73,21L21,19.73L12,10.73M19,12C19,12.94 18.8,13.82 18.46,14.64L19.97,16.15C20.62,14.91 21,13.5 21,12C21,7.72 18,4.14 14,3.23V5.29C16.89,6.15 19,8.83 19,12M16.5,12C16.5,10.23 15.5,8.71 14,7.97V10.18L16.45,12.63C16.5,12.43 16.5,12.21 16.5,12Z",p3="M3,9H7L12,4V20L7,15H3V9M14,11H17V8H19V11H22V13H19V16H17V13H14V11Z";var l3="M12,20A6,6 0 0,1 6,14C6,10 12,3.25 12,3.25C12,3.25 18,10 18,14A6,6 0 0,1 12,20Z",m3="M10 3.25C10 3.25 16 10 16 14C16 17.31 13.31 20 10 20S4 17.31 4 14C4 10 10 3.25 10 3.25M20 7V13H18V7H20M18 17H20V15H18V17Z";var e5="M21.75 16.25L17 21L14.25 18L15.41 16.84L17 18.43L20.59 14.84L21.75 16.25M17.62 12C16.31 8.1 12 3.25 12 3.25S6 10 6 14C6 17.31 8.69 20 12 20H12.34C12.12 19.36 12 18.7 12 18C12 14.82 14.5 12.22 17.62 12Z";var x2="M12,3.25C12,3.25 6,10 6,14C6,17.32 8.69,20 12,20A6,6 0 0,0 18,14C18,10 12,3.25 12,3.25M14.47,9.97L15.53,11.03L9.53,17.03L8.47,15.97M9.75,10A1.25,1.25 0 0,1 11,11.25A1.25,1.25 0 0,1 9.75,12.5A1.25,1.25 0 0,1 8.5,11.25A1.25,1.25 0 0,1 9.75,10M14.25,14.5A1.25,1.25 0 0,1 15.5,15.75A1.25,1.25 0 0,1 14.25,17A1.25,1.25 0 0,1 13,15.75A1.25,1.25 0 0,1 14.25,14.5Z";var v3="M19,14.5C19,14.5 21,16.67 21,18A2,2 0 0,1 19,20A2,2 0 0,1 17,18C17,16.67 19,14.5 19,14.5M5,18V9A2,2 0 0,1 3,7A2,2 0 0,1 5,5V4A2,2 0 0,1 7,2H9A2,2 0 0,1 11,4V5H19A2,2 0 0,1 21,7V9L21,11A1,1 0 0,1 22,12A1,1 0 0,1 21,13H17A1,1 0 0,1 16,12A1,1 0 0,1 17,11V9H11V18H12A2,2 0 0,1 14,20V22H2V20A2,2 0 0,1 4,18H5Z";var c2="M17.75,4.09L15.22,6.03L16.13,9.09L13.5,7.28L10.87,9.09L11.78,6.03L9.25,4.09L12.44,4L13.5,1L14.56,4L17.75,4.09M21.25,11L19.61,12.25L20.2,14.23L18.5,13.06L16.8,14.23L17.39,12.25L15.75,11L17.81,10.95L18.5,9L19.19,10.95L21.25,11M18.97,15.95C19.8,15.87 20.69,17.05 20.16,17.8C19.84,18.25 19.5,18.67 19.08,19.07C15.17,23 8.84,23 4.94,19.07C1.03,15.17 1.03,8.83 4.94,4.93C5.34,4.53 5.76,4.17 6.21,3.85C6.96,3.32 8.14,4.21 8.06,5.04C7.79,7.9 8.75,10.87 10.95,13.06C13.14,15.26 16.1,16.22 18.97,15.95M17.33,17.97C14.5,17.81 11.7,16.64 9.53,14.5C7.36,12.31 6.2,9.5 6.04,6.68C3.23,9.82 3.34,14.64 6.35,17.66C9.37,20.67 14.19,20.78 17.33,17.97Z";var N1="M4,10A1,1 0 0,1 3,9A1,1 0 0,1 4,8H12A2,2 0 0,0 14,6A2,2 0 0,0 12,4C11.45,4 10.95,4.22 10.59,4.59C10.2,5 9.56,5 9.17,4.59C8.78,4.2 8.78,3.56 9.17,3.17C9.9,2.45 10.9,2 12,2A4,4 0 0,1 16,6A4,4 0 0,1 12,10H4M19,12A1,1 0 0,0 20,11A1,1 0 0,0 19,10C18.72,10 18.47,10.11 18.29,10.29C17.9,10.68 17.27,10.68 16.88,10.29C16.5,9.9 16.5,9.27 16.88,8.88C17.42,8.34 18.17,8 19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14H5A1,1 0 0,1 4,13A1,1 0 0,1 5,12H19M18,18H4A1,1 0 0,1 3,17A1,1 0 0,1 4,16H18A3,3 0 0,1 21,19A3,3 0 0,1 18,22C17.17,22 16.42,21.66 15.88,21.12C15.5,20.73 15.5,20.1 15.88,19.71C16.27,19.32 16.9,19.32 17.29,19.71C17.47,19.89 17.72,20 18,20A1,1 0 0,0 19,19A1,1 0 0,0 18,18Z";var t5=class{constructor(){this.states={};this.entities={};this.devices={};this.darkMode=!1;this.fixtures=[];this.owners=new Map;this.listeners=new Set;this.t0=Date.now();this.emitQueued=!1;this.frozen=!1}add(L){this.fixtures.push(L),this.devices={...this.devices,[L.device.id]:L.device};for(let t of L.extraDevices??[])this.devices[t.id]=t;let C={...this.entities},H={...this.states},V=new Date().toISOString();for(let t of L.entities)C[t.entity_id]={entity_id:t.entity_id,device_id:L.device.id,platform:L.platform,has_entity_name:!0,...t.reg},H[t.entity_id]={entity_id:t.entity_id,state:t.state,attributes:t.attributes??{},last_changed:V,last_updated:V},this.owners.set(t.entity_id,L);return this.entities=C,this.states=H,this.snap=void 0,this}ctx(){return{get:L=>this.states[L],set:(L,C,H)=>this.set(L,C,H),time:(Date.now()-this.t0)/1e3}}set(L,C,H){let V=this.states[L];if(!V)return;let t=C??V.state,r=H?{...V.attributes,...H}:V.attributes;if(t===V.state&&r===V.attributes)return;let M=new Date().toISOString();this.states={...this.states,[L]:{...V,state:t,attributes:r,last_updated:M,last_changed:t!==V.state?M:V.last_changed}},this.snap=void 0,this.queueEmit()}queueEmit(){this.emitQueued||(this.emitQueued=!0,queueMicrotask(()=>{this.emitQueued=!1;let L=this.snapshot();for(let C of this.listeners)C(L)}))}setDarkMode(L){this.darkMode=L,this.snap=void 0,this.queueEmit()}snapshot(){return this.snap?this.snap:(this.snap={states:this.states,entities:this.entities,devices:this.devices,config:{unit_system:{temperature:"\xB0F",length:"mi",volume:"gal",mass:"lb"},currency:"USD",time_zone:"America/New_York",version:"demo"},locale:{language:navigator.language||"en-US"},language:"en",themes:{darkMode:this.darkMode},callService:(L,C,H={},V)=>this.callService(L,C,H,V),callWS:L=>this.callWS(L)},this.snap)}async callService(L,C,H={},V){let t=[].concat(H.entity_id??V?.entity_id??[]),r=new Set;for(let M of t){let i=this.owners.get(M);!i||r.has(i)||(r.add(i),await new Promise(o=>setTimeout(o,120)),i.service?.(this.ctx(),L,C,{...H,entity_id:M}))}}async callWS(L){for(let C of this.fixtures){let H=C.ws?.(this.ctx(),L);if(H!==void 0)return H}return{}}step(L=1){let C=this.ctx();for(let H of this.fixtures)H.tick?.(C,L)}subscribe(L){if(this.listeners.add(L),!this.timer){let C=Date.now();this.timer=setInterval(()=>{let H=Date.now(),V=(H-C)/1e3;C=H,this.frozen||this.step(V)},1e3)}return L(this.snapshot()),()=>{this.listeners.delete(L),!this.listeners.size&&this.timer&&(clearInterval(this.timer),this.timer=void 0)}}};function I(e,L,C,H,V={}){return{id:e,name:H,name_by_user:null,manufacturer:L,model:C,model_id:null,sw_version:null,hw_version:null,serial_number:null,area_id:null,via_device_id:null,...V}}function I1(e,L,C,H){let V=L-e,t=C*H;return Math.abs(V)<=t?L:e+Math.sign(V)*t}var u2=W5,c0=p2,Z2=m3,V4=0,N=class extends z{constructor(){super();this.uid=`aa${(++V4).toString(36)}`;this.roles={};this._seen=new Map;this._pending=new Map;this._visible=!1,this._nonce=0}renderOverlay(){return m}renderControls(){return m}stats(){return[]}alerts(){return[]}statusText(){let C=this.ent(this.primaryRole);return C?this.h?.formatEntityState?.(C)??C.state:"Not found"}isOn(){let C=this.ent(this.primaryRole);return!!C&&!["off","unavailable","unknown","standby"].includes(C.state)}hasPower(){return!0}togglePower(){let C=this.roles[this.primaryRole];if(!C)return;let H=C.split(".")[0],V=this.isOn();this.setPending("power",!V),this.call(H,V?"turn_off":"turn_on",{entity_id:C})}wantsAnimation(){return!1}onFrame(C,H){}syncEffects(C){}demoFixture(){}extraWatched(){return[]}extraCandidates(C){return[]}isFound(){let C=this.roles[this.primaryRole];return!!C&&!!this.h?.states[C]}defaultDevice(C){}afterResolve(C){}setConfig(C){if(!C)throw new Error("Invalid configuration");if(C.entities&&typeof C.entities!="object")throw new Error("`entities` must be a mapping of role: entity_id");this._config=C,this._rolesFor=void 0,this.setupDemo()}getCardSize(){return 8}getGridOptions(){return{columns:12,rows:"auto",min_columns:6}}get h(){return this._config?.demo?this._demoSnap:this.hass}get dark(){return!!this.h?.themes?.darkMode}get animationsEnabled(){return this._config?.animations!==!1&&!v0()}ent(C){let H=this.roles[C];return H?this.h?.states[H]:void 0}has(C){return F5(this.ent(C))}st(C){return this.ent(C)?.state}num(C,H){let V=this.ent(C);if(!F5(V))return;let t=H?V.attributes[H]:V.state,r=typeof t=="number"?t:parseFloat(t);return Number.isFinite(r)?r:void 0}attr(C,H){return this.ent(C)?.attributes[H]}isTrue(C){let H=this.st(C);return H==="on"||H==="true"||H==="open"||H==="problem"}eid(C){return this.roles[C]}fmt(C,H=0){if(C===void 0||Number.isNaN(C))return"\u2014";let V=this.h?.locale?.language||void 0;try{return new Intl.NumberFormat(V,{maximumFractionDigits:H,minimumFractionDigits:H}).format(C)}catch{return C.toFixed(H)}}setPending(C,H,V=1e4){this._pending.set(C,{value:H,until:Date.now()+V}),clearTimeout(this._pendingTimer),this._pendingTimer=setTimeout(()=>this.requestUpdate(),V+50),this.requestUpdate()}pending(C,H){let V=this._pending.get(C);return V?Date.now()>V.until||V.value===H?(this._pending.delete(C),H):V.value:H}clearPending(C){this._pending.delete(C)}async call(C,H,V){let t=this.h;if(t)try{await t.callService(C,H,V)}catch(r){this._pending.clear(),this.requestUpdate();let M=`${C}.${H} failed: ${r?.message??r}`;this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:M},bubbles:!0,composed:!0})),console.warn("[animated-appliances]",M)}}moreInfo(C){!C||this._config?.demo||this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:C},bubbles:!0,composed:!0}))}setupDemo(){let C=!!this._config?.demo;if(C&&!this._demo){let H=this.demoFixture();H&&(this._demo=new t5().add(H),this._demo.darkMode=!!this.hass?.themes?.darkMode,this.isConnected&&(this._demoUnsub=this._demo.subscribe(V=>this._demoSnap=V)))}else!C&&this._demo&&(this._demoUnsub?.(),this._demoUnsub=void 0,this._demo=void 0,this._demoSnap=void 0)}resolve(){let C=this.h,H=this._config;if(!C||!H)return;let V=Object.keys(C.states).length,t=this._rolesFor;if(t&&t.entities===C.entities&&t.devices===C.devices&&t.config===H&&t.count===V)return;this._rolesFor={entities:C.entities,devices:C.devices,config:H,count:V};let r=this._config?.demo?H.device&&C.devices?.[H.device]?H.device:Object.keys(C.devices??{})[0]:void 0;this.deviceId=r??d0(C,H)??(H.entity?void 0:this.defaultDevice(C));let M=this.deviceId?i1(C,this.deviceId):[];!M.length&&H.entity&&(M=D5(C,H.entity)),M=[...M,...this.extraCandidates(C)];let i={...H.entities??{}};H.entity&&!i[this.primaryRole]&&C.states[H.entity]&&(i[this.primaryRole]=H.entity),this.roles=E5(C,M,this.roleSpecs,i);let o=this.roles[this.primaryRole],a=Object.keys(this.roleSpecs).filter(n=>!this.roles[n]&&this.roleSpecs[n].nearby);if(o&&a.length){let n=new Set(Object.values(this.roles)),A=D5(C,o).filter(s=>!n.has(s.entityId)),l=Object.fromEntries(a.map(s=>[s,this.roleSpecs[s]]));Object.assign(this.roles,E5(C,A,l))}this.afterResolve(C)}watchedIds(){return[...Object.values(this.roles),...this.extraWatched()]}shouldUpdate(C){if(!this._config)return!1;for(let V of C.keys())if(V!=="hass"&&V!=="_demoSnap")return!0;let H=this.h;if(!H)return!1;if(!this._rolesFor||this._rolesFor.entities!==H.entities||this._rolesFor.devices!==H.devices||Object.keys(H.states).length!==this._rolesFor.count||!!H.themes?.darkMode!==this._seenDark)return!0;for(let V of this.watchedIds())if(H.states[V]!==this._seen.get(V))return!0;return!1}willUpdate(C){if(super.willUpdate(C),C.has("hass")&&this._demo&&this.hass){let V=!!this.hass.themes?.darkMode;V!==this._demo.darkMode&&this._demo.setDarkMode(V)}this.resolve();let H=this.h;if(this._seen.clear(),H)for(let V of this.watchedIds())this._seen.set(V,H.states[V]);this._seenDark=!!H?.themes?.darkMode}connectedCallback(){super.connectedCallback(),this._demo&&!this._demoUnsub&&(this._demoUnsub=this._demo.subscribe(C=>this._demoSnap=C)),this._watcher=new q2(this,C=>{this._visible=C,this.ensureLoop()}),this._watcher.start()}disconnectedCallback(){super.disconnectedCallback(),this._watcher?.stop(),this._watcher=void 0,this._unsubFrame?.(),this._unsubFrame=void 0,this._ro?.disconnect(),this._ro=void 0,this._demoUnsub?.(),this._demoUnsub=void 0}updated(C){super.updated(C);let H=this.renderRoot.querySelector("canvas.fx")??void 0;H!==this._canvas&&(this._canvas=H,this._ro?.disconnect(),H?(this.field=new Y2(H,this.viewBox[0],this.viewBox[1]),this._ro=new ResizeObserver(()=>{this.field?.resize(),this.field?.draw()}),this._ro.observe(H)):this.field=void 0),this.field&&(this.syncEffects(this.field),this.animationsEnabled||(this.field.clear(),this.field.prewarm(3),this.field.draw())),this.ensureLoop()}ensureLoop(){let C=this._visible&&this.animationsEnabled&&(this.wantsAnimation()||(this.field?.active??!1));C&&!this._unsubFrame?this._unsubFrame=m0((H,V)=>this.frame(H,V)):!C&&this._unsubFrame&&(this._unsubFrame(),this._unsubFrame=void 0)}frame(C,H){this.onFrame(C,H),this.field&&(this.field.update(C),this.field.draw()),!this.wantsAnimation()&&!(this.field?.active??!1)&&(this._unsubFrame?.(),this._unsubFrame=void 0)}onStageTap(){let C=this._config?.stage_tap??"more-info";C==="toggle"&&this.hasPower()?this.togglePower():C==="more-info"&&this.moreInfo(this.roles[this.primaryRole])}cardTitle(){let C=this.h;if(this._config?.name)return this._config.name;let H=C&&this.deviceId?p0(C,this.deviceId):void 0;return H||this.ent(this.primaryRole)?.attributes.friendly_name||this.defaultName}renderHeader(){if(this._config?.show_header===!1)return m;let C=this.pending("power",this.isOn()),H=this.has(this.primaryRole),V=this.alerts(),t=H?V.some(r=>r.tone!=="info")?"warn":C?"on":"":"";return d`<div class="header">
      <div class="titles">
        <div class="title">${this.cardTitle()}</div>
        <div class="subtitle"><span class="dot ${t}"></span><span>${this.statusText()}</span></div>
      </div>
      ${this.hasPower()&&H?d`<button
            class="power ${C?"on":""}"
            title=${C?"Turn off":"Turn on"}
            aria-label=${C?"Turn off":"Turn on"}
            aria-pressed=${C?"true":"false"}
            @click=${()=>this.togglePower()}
          >
            ${g(l2)}
          </button>`:m}
    </div>`}renderStats(){if(this._config?.show_stats===!1)return m;let C=this.stats();if(!C.length)return m;let H=C.length,V=H<=4?H:3,t=H===4?2:Math.min(H,3),r=H<=3?H:H===4?2:3;return d`<div class="stats" style="--cols-stacked:${V};--cols-narrow:${t};--cols-split:${r}">
      ${C.map(M=>{let i=d`<div class="label">${M.icon?g(M.icon):m}<span>${M.label}</span></div>
          <div class="value">${M.value}${M.unit?d`<span class="unit">${M.unit}</span>`:m}</div>
          ${M.sub?d`<div class="sub">${M.sub}</div>`:m}`;return M.entity&&!this._config?.demo?d`<button class="stat ${M.tone??""}" @click=${()=>this.moreInfo(M.entity)}>${i}</button>`:d`<div class="stat ${M.tone??""}">${i}</div>`})}
    </div>`}renderAlerts(){let C=this.alerts();return C.length?d`<div class="alerts" role="status">
      ${C.map(H=>d`<div class="alert ${H.tone??"warn"}">${g(H.icon??u2)}<span>${H.text}</span></div>`)}
    </div>`:m}renderMissing(){return d`<div class="unavailable">
      <b>${this.defaultName}</b> not found.<br />
      Pick the device in the card editor, or set <code>entity:</code> / <code>entities:</code> in YAML.
      Add <code>demo: true</code> to preview the card with simulated data.
    </div>`}render(){if(!this._config)return m;let H=!!this.h&&this.isFound(),[V,t]=this.viewBox,r=(this._config.layout??"auto")==="auto",M=this._config.show_controls!==!1;return d`<ha-card>
      <div class="shell ${r?"split":""}">
        ${this.renderHeader()}
        <div class="stage-wrap">
          <div
            class="stage ${this._visible?"":"paused"} ${this.animationsEnabled?"":"still"}"
            style="aspect-ratio:${V} / ${t}"
            role="button"
            tabindex="0"
            aria-label=${`${this.cardTitle()} details`}
            @click=${()=>this.onStageTap()}
            @keydown=${i=>(i.key==="Enter"||i.key===" ")&&this.onStageTap()}
          >
            ${this.renderStage()}
            <canvas class="fx"></canvas>
            <div class="overlay">${this.renderOverlay()}</div>
          </div>
        </div>
        <div class="side">
          ${H?d`${this.renderAlerts()}${this.renderStats()}${M?d`<div class="controls">${this.renderControls()}</div>`:m}`:this.renderMissing()}
        </div>
      </div>
    </ha-card>`}bump(){this._nonce++}};N.styles=G,N.properties={hass:{attribute:!1},_config:{state:!0},_visible:{state:!0},_demoSnap:{state:!0},_nonce:{state:!0}};var H1=O`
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
`;var L4={0:"abcdef",1:"bc",2:"abdeg",3:"abcdg",4:"bcfg",5:"acdfg",6:"acdefg",7:"abc",8:"abcdefg",9:"abcdfg","-":"g",_:"d"," ":"",A:"abcefg",b:"cdefg",C:"adef",c:"deg",d:"bcdeg",E:"adefg",F:"aefg",H:"bcefg",h:"cefg",L:"def",n:"ceg",o:"cdeg",P:"abefg",r:"eg",t:"defg",U:"bcdef",u:"cde",y:"bcdfg"};function e4(e,L,C){let H=C*.22,V=L/2,t=C/2,r=i=>[[H+t*.3,i],[H+C*.75,i-t],[e-H-C*.75,i-t],[e-H-t*.3,i],[e-H-C*.75,i+t],[H+C*.75,i+t]],M=(i,o,a)=>[[i,o+H+t*.3],[i+t,o+H+C*.75],[i+t,a-H-C*.75],[i,a-H-t*.3],[i-t,a-H-C*.75],[i-t,o+H+C*.75]];return{a:r(t),g:r(V),d:r(L-t),f:M(t,t,V),b:M(e-t,t,V),e:M(t,V,L-t),c:M(e-t,V,L-t)}}var u0=new Map;function t4(e,L,C,H){let V=`${e}|${L}|${C}|${H}`,t=u0.get(V);if(t)return t;let r=e4(e,L,C);t={};for(let[M,i]of Object.entries(r))t[M]=i.map(([o,a])=>`${(o+(L-a)*H).toFixed(2)},${a.toFixed(2)}`).join(" ");return u0.set(V,t),t}function g1(e,L,C,H,V,t,r=.28){let M=H*(t.weight??.18),i=t4(H,V,M,t.slant??.08),o=[...e],a=L,n=[];for(let A of o){if(A==="."||A===":"){let s=M*.55;A==="."?n.push(p`<circle cx=${a-H*r*.5} cy=${C+V-s} r=${s} fill=${t.on} />`):(n.push(p`<circle cx=${a-H*r*.5} cy=${C+V*.3} r=${s} fill=${t.on} />`),n.push(p`<circle cx=${a-H*r*.5} cy=${C+V*.7} r=${s} fill=${t.on} />`));continue}let l=L4[A]??"";n.push(p`<g transform="translate(${a.toFixed(2)} ${C.toFixed(2)})">
      ${"abcdefg".split("").map(s=>{let u=l.includes(s);return p`<polygon points=${i[s]} fill=${u?t.on:t.off} />`})}
    </g>`),a+=H*(1+r)}return t.glow?p`<g filter=${`url(#${t.glow})`}>${n}</g>`:p`<g>${n}</g>`}var Z0={w:1890,h:1420},i5=[400,400],f2=.27,S0=200-1055*f2,g0=382-1245*f2,o5=(e,L)=>({x:S0+e*f2,y:g0+L*f2}),v={top:212,bot:892,lt:675,rt:1435,lb:675,rb:1435},S={top:893,bot:1222,lt:675,rt:1435,lb:675,rb:1435},R={top:170,face:196,bot:214,l:671,r:1439},w={cx:1180,top:128,rx:106},y={top:290,bot:752,tl:845,tr:990,bl:862,br:964},y0={back:740,front:884},h2=o5(w.cx,146),r5=o5(v.lt+20,v.top+10),f0=o5(v.rb-20,y0.back+40),y1={x:r5.x,y:r5.y,w:f0.x-r5.x,h:f0.y-r5.y},r4=v.top+70;function b0(e){let L=y0.back;return L-Math.max(0,Math.min(1,e))*(L-r4)}function O0(e){return o5(0,b0(e)).y}var M4="M7 3c-1.4 1.6-1.4 3.4 0 5s1.4 3.4 0 5-1.4 3.4 0 5 M12 3c-1.4 1.6-1.4 3.4 0 5s1.4 3.4 0 5-1.4 3.4 0 5 M17 3c-1.4 1.6-1.4 3.4 0 5s1.4 3.4 0 5-1.4 3.4 0 5",i4="M14.5 4.2a8 8 0 1 0 5.3 11.6A7 7 0 0 1 14.5 4.2z M18 3.5l.5 1.3 1.3.5-1.3.5-.5 1.3-.5-1.3-1.3-.5 1.3-.5z",o4="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V17h5.2v-1.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z M9.6 19.2h4.8 M10.4 21.2h3.2";function M5(e,L,C,H){let t="#8f969f";return p`<g transform="translate(${e} ${L})">
    <circle r="21.5" fill="none" stroke=${t} stroke-width="2" />
    <g transform="translate(${-12*1.15} ${-12*1.15}) scale(${1.15})">
      ${H?p`<path d=${C} fill="none" stroke=${t} stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />`:p`<path d=${C} fill=${t} />`}
    </g>
  </g>`}function a4(e,L){let r=e.displayOn,M="#eef7ff",i="rgba(255,255,255,0.03)",o="#4fa7ff",a="rgba(255,255,255,0.045)",n=e.displayValue===void 0?"--":String(Math.max(0,Math.min(99,Math.round(e.displayValue)))).padStart(2," "),A=e.mistLevel,l=A>=7?3:A>=4?2:1;return p`
    <g class=${e.displayBlink&&r?"blink":""}>
      <rect x=${957} y=${992} width=${193} height=${106} rx="10" fill="#060708" />
      <rect x=${959} y=${994} width=${189} height=${102} rx="8.5" fill=${`url(#${L}-lcdGloss)`} />
      ${g1(r?n:"  ",1003,1010,36,56,{on:M,off:i,weight:.2,slant:.05,glow:r?`${L}-led`:void 0},.32)}
    </g>
    <g font-family=${"Helvetica, Arial, sans-serif"} font-weight="700">
      <g transform=${"translate(969 1006) scale(0.75)"} fill=${r&&e.wifi?o:a}>
        <path d="M12 21l3.6-4.8a6 6 0 0 0-7.2 0L12 21m0-18C7.9 3 4.2 4.4 1.2 6.6l1.8 2.4C5.5 7.2 8.6 6 12 6s6.5 1.2 9 3l1.8-2.4C19.8 4.4 16.1 3 12 3m0 6c-2.7 0-5.2.9-7.2 2.4l1.8 2.4C8.1 12.7 10 12 12 12s3.9.7 5.4 1.8l1.8-2.4C17.2 9.9 14.7 9 12 9z" />
      </g>
      <g transform=${"translate(969 1036) scale(0.75)"} class=${e.waterLow&&r?"blink-fast":""} fill=${r&&e.waterLow?"#ffb347":a}>
        <path d="M12 3.2s-6 6.8-6 10.8a6 6 0 0 0 12 0C18 10 12 3.2 12 3.2zM3 3l18 18-1.4 1.4L1.6 4.4z" />
      </g>
      <g transform=${"translate(1119 1006) scale(0.72)"} fill="none" stroke=${a} stroke-width="2.4">
        <circle cx="12" cy="13" r="8" /><path d="M12 9v4l2.5 2.5M9 2h6" />
      </g>
      <text x=${1117} y=${1058} font-size="17" fill=${r?M:a}>%</text>
      <text x=${970} y=${1090} font-size="10" letter-spacing="0.4" fill=${r&&e.mode==="auto"?o:a}>AUTO</text>
      ${["LOW","MED","HIGH"].map((u,x)=>{let f=1015+x*38,k=r&&e.mode!=="auto"&&x<l;return p`<rect x=${f} y=${1076} width="26" height="3.4" rx="1.2" fill=${k?o:a} />
          <text x=${f} y=${1090} font-size="10" fill=${k?o:a}>${u}</text>`})}
    </g>`}function n4(){let e="#173563";return p`<g>
    <path d="M674 228 H782 V300 H674 Z" fill="#3e6fb5" fill-opacity="0.5" />
    <path d="M702 292 H782 V404 Q782 418 768 418 H716 Q702 418 702 404 Z" fill="#4a7cc0" fill-opacity="0.45" />
    <path d="M702 292 H782 V404 Q782 418 768 418 H716 Q702 418 702 404 Z M674 228 H782 V300" fill="none" stroke=${e} stroke-opacity="0.75" stroke-width="5" />
    <path d="M712 300 V404" stroke="#e6f0fb" stroke-opacity="0.45" stroke-width="3" />
    <path d="M1262 250 H1424 V312 H1262 Z" fill="#3e6fb5" fill-opacity="0.45" />
    <path d="M1262 296 H1336 V418 Q1336 432 1322 432 H1276 Q1262 432 1262 418 Z" fill="#4a7cc0" fill-opacity="0.5" />
    <path d="M1336 306 H1420 V418 Q1420 430 1408 430 H1336 Z" fill="#5d8ccb" fill-opacity="0.28" />
    <path d="M1262 296 H1336 V418 Q1336 432 1322 432 H1276 Q1262 432 1262 418 Z M1262 250 H1424 V312" fill="none" stroke=${e} stroke-opacity="0.75" stroke-width="5" />
    <path d="M1272 306 V418" stroke="#e6f0fb" stroke-opacity="0.45" stroke-width="3" />
  </g>`}function k0(e,L){let C=l=>`${L}-${l}`,H=l=>`url(#${C(l)})`,V=e.tankLifted?-95:0,t=b0(e.waterLevel),r=e.nightLight,M="#ffe2b0",i=e.misting,o=`M${v.lt} ${v.top} L${v.rt} ${v.top} L${v.rb} ${v.bot} L${v.lb} ${v.bot} Z`,a=`M${S.lt} ${S.top+6} Q${S.lt} ${S.top} ${S.lt+8} ${S.top} H${S.rt-8} Q${S.rt} ${S.top} ${S.rt} ${S.top+6}
    L${S.rb} ${S.bot-30} Q${S.rb-2} ${S.bot} ${S.rb-32} ${S.bot} H${S.lb+32} Q${S.lb+2} ${S.bot} ${S.lb} ${S.bot-30} Z`,n=`M${y.tl} ${y.top} L${y.tr} ${y.top} L${y.br} ${y.bot} L${y.bl} ${y.bot} Z`,A=p`
    <!-- contact shadow -->
    <ellipse cx="1055" cy=${S.bot+22} rx="430" ry="26" fill=${H("shadow")} />

    <!-- BASE -->
    <path d=${a} fill=${H("baseH")} />
    <path d=${a} fill=${H("baseV")} />
    <path d=${`M${S.lb+30} ${S.bot-1} H${S.rb-30}`} stroke="#5a6068" stroke-opacity="0.45" stroke-width="5" stroke-linecap="round" />
    <path d=${`M${S.lb+40} ${S.bot+9} H${S.rb-40}`} stroke="#1a1d21" stroke-opacity=${e.dark?.7:.5} stroke-width="16" stroke-linecap="round" />
    <rect x=${S.lt+4} y=${S.top} width=${S.rt-S.lt-8} height="5" fill="#ffffff" />
    <rect x=${S.lt+2} y=${S.top+6} width=${S.rt-S.lt-4} height="3" fill="#000" opacity="0.1" />
    <!-- night light shining up out of the base -->
    <rect x=${S.lt+60} y=${S.top-6} width=${S.rt-S.lt-120} height="8" rx="4" fill=${M}
      opacity=${r*.9} style="transition: opacity .6s" />
    ${M5(898,1012,i4,!1)} ${M5(898,1078,o4,!0)}
    ${M5(1209,1011,M4,!0)} ${M5(1209,1077,l2,!1)}
    ${a4(e,L)}

    <!-- TANK, LID and NOZZLE (lift off together) -->
    <g transform="translate(0 ${V})" style="transition: transform .6s cubic-bezier(.3,.7,.2,1)">
      ${e.tankLifted?p`<rect x=${v.lb+20} y=${v.bot} width=${v.rb-v.lb-40} height=${-V} fill="#000" opacity="0.16" filter=${H("soft")} />`:null}
      <g clip-path=${H("tankClip")}>
        <!-- see-through blue plastic (back wall), deeper under the lid -->
        ${e.dark?p`<rect x=${v.lt} y=${v.top} width=${v.rt-v.lt} height=${v.bot-v.top} fill="#9fb4d2" opacity="0.2" />`:null}
        <rect x=${v.lt} y=${v.top} width=${v.rt-v.lt} height=${v.bot-v.top} fill=${H("tankBody")} />
        <rect x=${v.lt} y=${v.top} width=${v.rt-v.lt} height=${v.bot-v.top} fill=${H("tankEdge")} />

        <!-- under the lid: rim, the tube's stepped collar, duct and the nozzle socket -->
        <rect x=${v.lt} y=${v.top} width=${v.rt-v.lt} height="18" fill="#22477f" opacity="0.8" />
        <path d="M806 228 H1022 V256 L1012 262 V278 L990 292 H845 L823 278 V262 L806 256 Z" fill=${H("collar")} />
        <path d="M806 230 H1022" stroke="#7da6de" stroke-width="3" />
        <path d="M823 262 H1012" stroke="#1d4486" stroke-opacity="0.6" stroke-width="3" />
        <rect x="1020" y="234" width="46" height="24" fill="#2f5ea3" />
        <rect x="1062" y="231" width="180" height="36" rx="8" fill="#b4c3da" opacity="0.85" />
        <path d="M1068 265 H1236" stroke="#5d7396" stroke-opacity="0.6" stroke-width="3" />
        <rect x="1240" y="244" width="58" height="30" rx="5" fill="#3d6aab" opacity="0.7" />
        ${n4()}

        <!-- mist tube: a tapered cylinder from the collar down into its socket -->
        <path d=${n} fill=${H("tube")} />
        <g clip-path=${H("tubeClip")} opacity=${i?1:0} style="transition: opacity 1s">
          <rect class="tube-mist" x=${y.tl-10} y="0" width="180" height="200" fill=${H("tubeMist")} />
          <rect class="tube-mist d2" x=${y.tl-10} y="0" width="180" height="200" fill=${H("tubeMist")} />
        </g>
        <path d=${`M${y.tl+30} ${y.top+4} L${y.bl+24} ${y.bot-8}`} stroke="#ffffff" stroke-opacity="0.32" stroke-width="10" stroke-linecap="round" />
        <path d=${`M${y.tl+4} ${y.top+2} L${y.bl+3} ${y.bot}`} stroke="#1d4486" stroke-opacity="0.45" stroke-width="4" />
        <path d=${`M${y.tr-4} ${y.top+2} L${y.br-3} ${y.bot}`} stroke="#1d4486" stroke-opacity="0.55" stroke-width="5" />

        <!-- frosted tray moulded into the tank floor -->
        <path d="M728 736 H1392 Q1404 736 1406 750 L1420 872 Q1421 888 1404 888 H708 Q690 888 692 872 L716 750 Q718 736 728 736 Z" fill=${H("tray")} />
        <path d="M728 736 H1392 Q1404 736 1406 750 L1420 872 M692 872 L716 750 Q718 736 728 736" fill="none" stroke="#eef6ff" stroke-opacity="0.55" stroke-width="8" />
        <path d="M716 760 Q718 748 730 748 H1390 Q1400 748 1402 760" fill="none" stroke="#5f87c0" stroke-opacity="0.25" stroke-width="6" />
        <path d="M736 752 H1386" stroke="#7fa3d3" stroke-opacity="0.5" stroke-width="3" />
        <path d="M700 884 H1412" stroke="#ffffff" stroke-opacity="0.6" stroke-width="4" />

        <!-- frosted socket the tube stands in -->
        <path d="M800 712 Q800 698 814 698 H958 Q972 698 972 712 V832 Q972 848 956 848 H816 Q800 848 800 832 Z" fill=${H("frost")} />
        <path d="M800 712 Q800 698 814 698 H860 V848 H816 Q800 848 800 832 Z" fill="#9dbde4" opacity="0.28" />
        <path d="M806 700 H966" stroke="#ffffff" stroke-opacity="0.8" stroke-width="4" />
        <path d=${`M${y.bl-1} 700 V752 Q${(y.bl+y.br)/2} 764 ${y.br+1} 752 V700`} fill="#4a7fc6" opacity="0.38" />

        <!-- night-light lens: a small clear dome -->
        <ellipse cx="1040" cy="880" rx="36" ry="9" fill="#cfe1f5" />
        <path d="M1016 880 A24 26 0 0 1 1064 880 Z" fill=${H("dome")} />
        <ellipse cx="1031" cy="864" rx="7" ry="5" fill="#ffffff" opacity="0.85" />

        <!-- ribbed filter cap in its round recess -->
        <ellipse cx="1210" cy="834" rx="86" ry="22" fill="#a9c6ea" />
        <ellipse cx="1210" cy="834" rx="86" ry="22" fill="none" stroke="#eef5fd" stroke-width="4" />
        <ellipse cx="1210" cy="838" rx="70" ry="15" fill="#86a9d8" opacity="0.7" />
        <path d="M1152 752 Q1152 738 1166 738 H1252 Q1266 738 1266 752 V838 Q1209 852 1152 838 Z" fill=${H("frostCyl")} />
        ${Array.from({length:9},(l,s)=>{let u=1160+s*12.5,x=1-Math.abs((u-1209)/60);return p`<path d=${`M${u} 752 V836`} stroke="#7e9fcc" stroke-opacity=${(.25+.45*(1-x)).toFixed(2)} stroke-width="3.5" />`})}
        <ellipse cx="1209" cy="745" rx="52" ry="8" fill="#eef5fd" opacity="0.85" />

        <!-- water: tints everything below its surface -->
        ${e.waterLevel>0?p`<g>
              <rect x=${v.lt} y=${t} width=${v.rt-v.lt} height=${v.bot-t} fill=${H("water")} />
              <g class=${i?"wave":"wave still"}>
                <path d=${h0(t,v.lt-240,v.rt+240)} fill="none" stroke="#f2f8ff" stroke-opacity="0.85" stroke-width="3" />
                <path d=${h0(t+9,v.lt-240,v.rt+240)} fill="none" stroke="#123a7a" stroke-opacity="0.18" stroke-width="8" />
              </g>
            </g>`:null}

        <!-- front wall of the tank over everything inside -->
        <rect x=${v.lt} y=${v.top} width=${v.rt-v.lt} height=${v.bot-v.top} fill="#3a78cc" opacity="0.1" />
      </g>
      <!-- gloss on the plastic -->
      <path d=${o} fill=${H("sheen")} opacity="0.45" />
      <!-- night light glow through water and plastic -->
      <g clip-path=${H("tankClip")} opacity=${r} style="transition: opacity .8s">
        <rect x=${v.lt} y=${v.top} width=${v.rt-v.lt} height=${v.bot-v.top} fill=${H("nl")} style="mix-blend-mode:screen" />
      </g>
      <path d=${`M${v.lt+5} ${v.top+10} L${v.lb+5} ${v.bot-4}`} stroke="#ffffff" stroke-opacity="0.42" stroke-width="5" />
      <path d=${`M${v.rt-6} ${v.top+10} L${v.rb-6} ${v.bot-4}`} stroke="#ffffff" stroke-opacity="0.28" stroke-width="4" />
      <!-- logo (printed grey on the tank) -->
      <text x="1076" y="374" text-anchor="middle" font-family="'Avenir Next','Montserrat','Helvetica Neue',Arial,sans-serif"
        font-size="74" font-weight="500" fill="#7b8592" fill-opacity="0.9" letter-spacing="-1">lēvoit</text>
      <!-- white lid -->
      <rect x=${R.l} y=${R.top} width=${R.r-R.l} height=${R.face-R.top+2} rx="5" fill=${H("lidTop")} />
      <rect x=${R.l} y=${R.face} width=${R.r-R.l} height=${R.bot-R.face} rx="6" fill=${H("lidFace")} />
      <path d=${`M${R.l+4} ${R.face+1} H${R.r-4}`} stroke="#ffffff" stroke-width="3" />
      <path d=${`M${R.l+2} ${R.bot} H${R.r-2}`} stroke="#25303d" stroke-opacity="0.55" stroke-width="5" />
      <!-- nozzle -->
      <ellipse cx=${w.cx} cy="196" rx=${w.rx+8} ry="16" fill="#000" opacity="0.12" />
      <path d=${`M${w.cx-w.rx} 196 C${w.cx-w.rx} 160 ${w.cx-70} ${w.top} ${w.cx} ${w.top} C${w.cx+70} ${w.top} ${w.cx+w.rx} 160 ${w.cx+w.rx} 196 Z`}
        fill=${H("nozzle")} />
      <path d=${`M${w.cx-80} 160 C${w.cx-50} ${w.top+10} ${w.cx+50} ${w.top+10} ${w.cx+80} 160`} fill="none" stroke="#ffffff" stroke-width="5" />
      <ellipse cx=${w.cx} cy="141" rx="30" ry="6" fill="#aab2bc" />
      <ellipse cx=${w.cx} cy="140" rx="24" ry="3.4" fill="#5f6873" />
    </g>`;return d`<svg viewBox=${e.trace?`0 0 ${Z0.w} ${Z0.h}`:`0 0 ${i5[0]} ${i5[1]}`}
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
        <stop offset="0.6" stop-color="#f0f2f5" />
        <stop offset="1" stop-color="#cdd3da" />
      </linearGradient>
      <linearGradient id=${C("lcdGloss")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity="0.14" />
        <stop offset="0.42" stop-color="#fff" stop-opacity="0.03" />
        <stop offset="0.43" stop-color="#fff" stop-opacity="0" />
      </linearGradient>
      <radialGradient id=${C("nl")} cx="0.5" cy="1" r="0.9">
        <stop offset="0" stop-color=${M} stop-opacity="0.95" />
        <stop offset="0.45" stop-color=${M} stop-opacity="0.35" />
        <stop offset="1" stop-color=${M} stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${C("room")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color=${M} stop-opacity="0.5" />
        <stop offset="1" stop-color=${M} stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${C("shadow")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#000" stop-opacity=${e.dark?.55:.3} />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
      <filter id=${C("led")} x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="2.6" result="b" />
        <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
      <filter id=${C("soft")} x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="5" /></filter>
      <clipPath id=${C("tankClip")}>
        <path d=${`M${v.lt} ${v.top} L${v.rt} ${v.top} L${v.rb} ${v.bot} L${v.lb} ${v.bot} Z`} />
      </clipPath>
      <clipPath id=${C("tubeClip")}><path d=${`M${y.tl} ${y.top} L${y.tr} ${y.top} L${y.br} ${y.bot} L${y.bl} ${y.bot} Z`} /></clipPath>
    </defs>
    ${e.trace?A:p`
        <!-- light the night light throws into the room -->
        <ellipse cx="200" cy="262" rx="210" ry="175" fill=${H("room")} opacity=${r*(e.dark?.7:.35)} style="transition: opacity .8s" />
        <g transform=${`translate(${S0} ${g0}) scale(${f2})`}>${A}</g>`}
  </svg>`}function h0(e,L,C){let H=`M${L} ${e}`;for(let V=L;V<C;V+=110)H+=" q27.5 -5 55 0 t55 0";return H}var w0=`
  .wave { animation: aa-wave 3.2s linear infinite; }
  .wave.still { animation-duration: 9s; }
  @keyframes aa-wave { from { transform: translateX(0); } to { transform: translateX(-110px); } }
  .tube-mist { animation: aa-rise 2.4s linear infinite; }
  .tube-mist.d2 { animation-delay: -1.2s; }
  @keyframes aa-rise { from { transform: translateY(760px); } to { transform: translateY(80px); } }
  .blink { animation: aa-blink 1s steps(2, start) infinite; }
  .blink-fast { animation: aa-blink .7s steps(2, start) infinite; }
  @keyframes aa-blink { to { opacity: 0.15; } }
`;function $0(){let e="demo_levoit_300s",L="bedroom_humidifier";return{platform:"vesync",device:I(e,"VeSync","Classic300S","Bedroom Humidifier",{sw_version:"1.0.07"}),entities:[{entity_id:`humidifier.${L}`,state:"on",attributes:{friendly_name:"Bedroom Humidifier",available_modes:["auto","normal","sleep"],min_humidity:30,max_humidity:80,current_humidity:41,humidity:50,mode:"auto",supported_features:1,device_class:"humidifier"},reg:{translation_key:"vesync"}},{entity_id:`number.${L}_mist_level`,state:"5",attributes:{friendly_name:"Bedroom Humidifier Mist level",min:1,max:9,step:1,mode:"slider"},reg:{translation_key:"mist_level"}},{entity_id:`select.${L}_night_light_level`,state:"off",attributes:{friendly_name:"Bedroom Humidifier Night light level",options:["bright","dim","off"]},reg:{translation_key:"night_light_level",entity_category:"config"}},{entity_id:`switch.${L}_display`,state:"on",attributes:{friendly_name:"Bedroom Humidifier Display"},reg:{translation_key:"display",entity_category:"config"}},{entity_id:`switch.${L}_auto_off`,state:"off",attributes:{friendly_name:"Bedroom Humidifier Auto Off"},reg:{translation_key:"auto_off_config",entity_category:"config"}},{entity_id:`binary_sensor.${L}_low_water`,state:"off",attributes:{friendly_name:"Bedroom Humidifier Low water",device_class:"problem"},reg:{translation_key:"water_lacks"}},{entity_id:`binary_sensor.${L}_water_tank_lifted`,state:"off",attributes:{friendly_name:"Bedroom Humidifier Water tank lifted",device_class:"problem"},reg:{translation_key:"water_tank_lifted"}},{entity_id:`sensor.${L}_humidity`,state:"41",attributes:{friendly_name:"Bedroom Humidifier Humidity",device_class:"humidity",unit_of_measurement:"%",state_class:"measurement"}}],service(C,H,V,t){let r=t.entity_id,M=`humidifier.${L}`;return H==="humidifier"?(V==="turn_on"?C.set(M,"on"):V==="turn_off"?C.set(M,"off"):V==="toggle"?C.set(M,C.get(M)?.state==="on"?"off":"on"):V==="set_mode"?(C.set(M,"on",{mode:t.mode}),t.mode==="sleep"?C.set(`switch.${L}_display`,"off"):C.set(`switch.${L}_display`,"on")):V==="set_humidity"&&C.set(M,void 0,{humidity:Number(t.humidity)}),!0):(H==="number"&&V==="set_value"&&C.set(r,String(t.value)),H==="select"&&V==="select_option"&&C.set(r,String(t.option)),H==="switch"&&C.set(r,V==="turn_on"?"on":V==="turn_off"||C.get(r)?.state==="on"?"off":"on"),!0)},tick(C,H){let V=C.get(`humidifier.${L}`);if(!V)return;let t=Number(V.attributes.current_humidity??41),r=Number(V.attributes.humidity??50),M=V.state==="on"&&C.get(`binary_sensor.${L}_low_water`)?.state!=="on",i=Number(C.get(`number.${L}_mist_level`)?.state??5),o=M?V.attributes.mode==="auto"?r:38+i*3:36,a=I1(t,o,M?.05+i*.012:.02,H);if(Math.round(a*10)!==Math.round(t*10)){let n=Math.round(a);C.set(`humidifier.${L}`,void 0,{current_humidity:Math.round(a*10)/10}),C.set(`sensor.${L}_humidity`,String(n))}}}}function s1(e,L,C){try{if(e?.entities&&e?.devices){let H=s0(e,L,C);if(H.length)return{device:H[0]}}}catch{}return{demo:!0}}var A4={off:0,dim:.5,bright:1},S2=class extends N{constructor(){super(...arguments);this.primaryRole="humidifier";this.viewBox=i5;this.defaultName="Levoit Classic 300S";this.roleSpecs={humidifier:{domains:["humidifier"],keys:["vesync"],anyOfDomain:!0},mist_level:{domains:["number"],keys:["mist_level"],patterns:[/mist_level$/,/mist/]},night_light:{domains:["select","light","number"],keys:["night_light_level","night_light"],patterns:[/night_light/]},display:{domains:["switch"],keys:["display"],patterns:[/_display$/]},auto_off:{domains:["switch"],keys:["auto_off_config","automatic_stop"],patterns:[/auto_off|automatic_stop/]},water_lacks:{domains:["binary_sensor"],keys:["water_lacks"],patterns:[/low_water|water_lacks|lack/]},tank_lifted:{domains:["binary_sensor"],keys:["water_tank_lifted"],patterns:[/tank_lifted/]},humidity:{domains:["sensor"],deviceClasses:["humidity"],patterns:[/humidity$/]}}}static getConfigElement(){return document.createElement("levoit-classic-300s-card-editor")}static getStubConfig(C){return s1(C,["vesync"],H=>/classic ?300s|luh-a601s/.test(H.model)||/classic ?300s/.test(H.name))}getGridOptions(){return{columns:12,rows:"auto",min_columns:6}}demoFixture(){return $0()}uiMode(){let C=this.pending("mode",this.attr("humidifier","mode"));return C==="sleep"?"sleep":C==="auto"||C==="humidity"?"auto":"manual"}haModeFor(C){let H=this.attr("humidifier","available_modes")??["auto","normal","sleep"];return C==="manual"?H.includes("normal")?"normal":H.includes("manual")?"manual":"normal":C}current(){return this.num("humidifier","current_humidity")??this.num("humidity")}target(){return this.pending("target",this.num("humidifier","humidity"))}mistLevel(){let C=this.pending("mist",this.num("mist_level"));return Math.max(1,Math.min(9,Math.round(C??5)))}nightLevel(){let C=this.ent("night_light");if(!C)return 0;let H=C.entity_id.split(".")[0];if(H==="select")return A4[this.pending("night",C.state)]??0;if(H==="light")return C.state==="on"?Number(C.attributes.brightness??255)/255:0;let V=Number(this.pending("night",C.state));return Number.isFinite(V)?V/100:0}waterLow(){return this.isTrue("water_lacks")}tankLifted(){return this.isTrue("tank_lifted")}displayEnabled(){return this.ent("display")?this.pending("display",this.st("display"))==="on":!0}misting(){if(!this.pending("power",this.isOn())||this.waterLow()||this.tankLifted())return!1;if(this.uiMode()==="auto"){let C=this.current(),H=this.target();if(C!==void 0&&H!==void 0&&C>=H+1)return!1}return!0}effectiveLevel(){return this.uiMode()==="sleep"?2:this.mistLevel()}statusText(){let C=this.ent("humidifier");if(!C||C.state==="unavailable")return"Offline";if(!this.pending("power",this.isOn()))return"Off";if(this.tankLifted())return"Water tank removed";if(this.waterLow())return"Out of water";let H=this.uiMode(),V=this.target();return H==="auto"?this.misting()?`Auto \xB7 Humidifying to ${this.fmt(V)}%`:`Auto \xB7 Target ${this.fmt(V)}% reached`:H==="sleep"?"Sleep \xB7 Quiet mist, display off":`Manual \xB7 Mist level ${this.mistLevel()}`}alerts(){let C=[];return this.tankLifted()?C.push({icon:Z2,text:"The water tank is off the base. Seat it to resume."}):this.waterLow()&&C.push({icon:Z2,text:"Water tank is empty. Refill it to resume misting."}),C}stats(){let C=this.current(),H=this.uiMode(),V=this.pending("power",this.isOn());return[{key:"hum",icon:x2,label:"Humidity",value:this.fmt(C),unit:"%",entity:this.eid("humidity")??this.eid("humidifier")},{key:"mist",icon:N1,label:"Mist",value:V?H==="sleep"?"Quiet":String(this.mistLevel()):"Off",unit:V&&H!=="sleep"?"/9":void 0,sub:H==="auto"&&V?"Auto":void 0,entity:this.eid("mist_level")},{key:"water",icon:l3,label:"Water",value:this.tankLifted()?"Removed":this.waterLow()?"Empty":"OK",tone:this.tankLifted()||this.waterLow()?"warn":"good",entity:this.eid("water_lacks")}]}view(){let C=this.pending("power",this.isOn()),H=this.pending("showTarget",!1),V=this.uiMode();return{on:C,displayOn:C&&this.displayEnabled()&&V!=="sleep",displayValue:H?this.target():this.current(),displayBlink:H,mode:V,mistLevel:this.effectiveLevel(),misting:this.misting(),nightLight:this.nightLevel(),waterLow:this.waterLow(),tankLifted:this.tankLifted(),wifi:this.has("humidifier"),waterLevel:this.waterLow()?.05:.68,dark:this.dark}}renderStage(){return k0(this.view(),this.uid)}renderOverlay(){let C=this.current(),H=this.target();return C===void 0?m:d`<div class="hero left">
      <div class="big">${this.fmt(C)}<span class="u">%</span></div>
      <div class="cap">Relative humidity</div>
      ${H!==void 0?d`<div class="cap2">Target ${this.fmt(H)}%</div>`:m}
    </div>`}syncEffects(C){let H=this.view(),V=H.mistLevel;if(H.misting){let t=H.dark,r=t?"236,244,252":"128,150,180";C.set("jet",{kind:"puff",x:h2.x,y:h2.y-1,spreadX:4,spreadY:1,rate:10+V*3,angle:-Math.PI/2,cone:.12,speed:[40+V*6,58+V*8],life:[.7,1.1],size:[3.5,9+V*.6],alpha:t?.12+V*.008:.16+V*.01,color:r,drag:1.1,turbulence:4,fadeIn:.1}),C.set("mist",{kind:"puff",x:h2.x,y:h2.y-14-V*1.5,spreadX:6,spreadY:4,rate:4+V*2.2,angle:-Math.PI/2,cone:.35,speed:[14+V*2.5,26+V*3.5],life:[2.4,3.4+V*.15],size:[9,26+V*2.4],alpha:t?.07+V*.007:.09+V*.009,color:r,drag:.45,gravity:[0,3],turbulence:13,fadeIn:.2});let M=O0(H.waterLevel);C.set("bubbles",{kind:"dot",x:250,y:y1.y+y1.h-6,spreadX:10,rate:.6+V*.18,angle:-Math.PI/2,cone:.15,speed:[22,40],life:[2.5,4],size:[1.1,1.7],alpha:.75,color:"235,245,255",turbulence:4,clip:[y1.x,M+2,y1.w,y1.y+y1.h-M-2]})}else C.set("jet",null),C.set("mist",null),C.set("bubbles",null)}renderControls(){let C=this.pending("power",this.isOn()),H=this.uiMode(),V=this.attr("humidifier","available_modes")??["auto","normal","sleep"],t=[{value:"auto",label:"Auto",icon:S1},{value:"sleep",label:"Sleep",icon:c2},{value:"manual",label:"Manual",icon:A3}].filter(l=>l.value==="manual"?V.includes("normal")||V.includes("manual"):V.includes(l.value)),r=this.num("humidifier","min_humidity")??30,M=this.num("humidifier","max_humidity")??80,i=this.target(),o=this.nightLevel(),a=o>=1?"Bright":o>0?"Dim":"Off",n=this.displayEnabled(),A=this.st("auto_off")==="on";return d`
      <aa-segmented
        .options=${t}
        .value=${C?H:""}
        label="Mode"
        @value-changed=${l=>this.setMode(l.detail.value)}
      ></aa-segmented>
      <div class="row">
        <div class="row-head"><span>Target humidity${H==="auto"?"":" \xB7 used in Auto"}</span><span class="val">${this.fmt(i)}%</span></div>
        <aa-slider
          novalue
          label="Target humidity"
          unit="%"
          .min=${r}
          .max=${M}
          .step=${1}
          .value=${i??50}
          .marker=${this.current()}
          @value-changing=${()=>this.setPending("showTarget",!0,4e3)}
          @value-changed=${l=>this.setTarget(l.detail.value)}
        ></aa-slider>
      </div>
      ${this.ent("mist_level")?d`<div class="row">
            <div class="row-head">
              <span>Mist level${H==="auto"?" \xB7 set automatically in Auto":""}</span>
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
          </div>`:m}
      <div class="chips">
        ${this.ent("night_light")?d`<button class="chip ${o>0?"on":""}" @click=${()=>this.cycleNight()} title="Night light">
              ${g(o>0?Y5:X5)} Night light
              <span class="state">${a}</span>
            </button>`:m}
        ${this.ent("display")?d`<button
              class="chip ${n?"on":""}"
              ?disabled=${H==="sleep"&&C}
              title=${H==="sleep"&&C?"The display stays off in Sleep mode":"Display"}
              @click=${()=>this.toggleSwitch("display","display",n)}
            >
              ${g(H3)} Display <span class="state">${n?"On":"Off"}</span>
            </button>`:m}
        ${this.ent("auto_off")?d`<button
              class="chip ${A?"on":""}"
              title="Turn off automatically once the target humidity is reached"
              @click=${()=>this.toggleSwitch("auto_off","autooff",A)}
            >
              ${g(v2)} Auto off <span class="state">${A?"On":"Off"}</span>
            </button>`:m}
      </div>
    `}setMode(C){let H=this.eid("humidifier");if(!H)return;let V=this.haModeFor(C);this.setPending("mode",V),this.setPending("power",!0),this.call("humidifier","set_mode",{entity_id:H,mode:V})}setTarget(C){let H=this.eid("humidifier");H&&(this.setPending("target",C,2e5),this.setPending("showTarget",!0,4e3),this.call("humidifier","set_humidity",{entity_id:H,humidity:C}))}setMist(C){let H=this.eid("mist_level");H&&(this.setPending("mist",C),this.call("number","set_value",{entity_id:H,value:C}))}cycleNight(){let C=this.ent("night_light");if(!C)return;let H=C.entity_id.split(".")[0],V=this.nightLevel();if(H==="select"){let t=C.attributes.options??["bright","dim","off"],r=V===0?"dim":V<1?"bright":"off",M=t.includes(r)?r:t[0];this.setPending("night",M),this.call("select","select_option",{entity_id:C.entity_id,option:M})}else if(H==="light")V===0?this.call("light","turn_on",{entity_id:C.entity_id,brightness_pct:50}):V<1?this.call("light","turn_on",{entity_id:C.entity_id,brightness_pct:100}):this.call("light","turn_off",{entity_id:C.entity_id});else{let t=V===0?50:V<1?100:0;this.setPending("night",String(t)),this.call("number","set_value",{entity_id:C.entity_id,value:t})}}toggleSwitch(C,H,V){let t=this.eid(C);t&&(this.setPending(H,V?"off":"on"),this.call("switch",V?"turn_off":"turn_on",{entity_id:t}))}};S2.styles=[G,H1,O`${A1(w0)}`,O`:host { --aa-accent: #3d8bfd; }`];var _0={w:500,h:700},G1=[400,460],y2=.53,E0=250-247.5*y2,N0=432-666*y2,O1=(e,L)=>({x:E0+e*y2,y:N0+L*y2}),Z={l:55,r:440,top:72,bot:640},_={back:26,corner:62,front:72},P0=388,b={x:233,y:456,w:12,h:126},b1=(Z.l+Z.r)/2,T0=O1(Z.l+50,52),d4=O1(Z.r-50,52),o1={x0:T0.x,x1:d4.x,y:T0.y},a5=O1(b.x,b.y),B0=O1(b.x+b.w,b.y+b.h),e1={x:a5.x,y:a5.y,w:B0.x-a5.x,h:B0.y-a5.y},R0=O1(Z.l,Z.top),F0=O1(Z.r,Z.bot),x3={x0:R0.x,x1:F0.x,top:R0.y,bottom:F0.y},n5=(()=>{let e=O1(Z.r-6,600);return`M${e.x} ${e.y} C${e.x+22} ${e.y} ${e.x+26} ${e.y+26} ${e.x+40} ${e.y+32} S ${e.x+60} ${e.y+38} ${G1[0]+10} ${e.y+38}`})(),V1={auto:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm-2.2 12.5L12 8l2.2 7.5M10.4 13.4h3.2",laundry:"M8 4l-4 3 2 3 2-1v11h8V9l2 1 2-3-4-3h-2a2 2 0 0 1-4 0z",plug:"M9 3v5M15 3v5M7 8h10v3a5 5 0 0 1-10 0zM12 16v5",wifi:"M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0M12 19.5v.1",bucket:"M6 6h12l-1.4 13H7.4zM5 6h14M9 3h6",defrost:"M12 3s-5 6-5 10a5 5 0 0 0 10 0c0-4-5-10-5-10zM10 13h4M12 11v4",timer:"M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z",lock:"M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5z",pump:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",fan:"M12 12m-2 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0M12 10C11 5 7 4 6 7s3 4 6 5M14 12c5-1 6 3 3 4s-4-3-5-6M10.3 13.2c-2 4.6 1 7.4 3 5.4s-1-4-3.3-5.4",mode:"M7 17V7l5 6 5-6v10",minus:"M7 12h10",power:"M12 4v8M8 6.5a7 7 0 1 0 8 0",plus:"M7 12h10M12 7v10"};function L1(e,L,C,H,V,t=""){let r=H/24;return p`<g class=${t} transform="translate(${L-H/2} ${C-H/2}) scale(${r})">
    <path d=${e} fill="none" stroke=${V} stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" />
  </g>`}function s4(e,L){let C=e.on,H="#f2f8ff",V="rgba(70,76,86,0.22)",t="#ff4d4f",r=n=>C&&n?H:V,M=e.mode==="low"?1:e.mode==="medium"?2:e.mode==="high"?3:0,i=e.displayValue===void 0?"--":String(Math.max(0,Math.min(99,Math.round(e.displayValue)))).padStart(2," "),o=18,a=C?`url(#${L}-led)`:void 0;return p`
    <rect x="0" y="0" width="380" height="60" rx="4" fill=${`url(#${L}-panel)`} />
    <g filter=${a??""}>
      ${[1,2,3].map((n,A)=>p`<g fill=${r(M===n||e.mode==="dryer"&&n===3)}>
          ${Array.from({length:n},(l,s)=>p`<rect x=${70+A*14+s*3-(n-1)*1.5} y=${o-5} width="1.6" height="10" rx="0.6" />`)}
        </g>`)}
      ${L1(V1.auto,122,o,10,r(e.mode==="auto"))}
      ${L1(V1.laundry,138,o,10,r(e.mode==="dryer"))}
      ${L1(V1.plug,154,o,10,r(!0))}
      <g class=${e.displayBlink&&C?"blink":""}>
        ${g1(C?i:"  ",170,o-10,11,20,{on:H,off:"rgba(70,76,86,0.08)",weight:.2,slant:.06},.3)}
      </g>
      <text x="200" y=${o+9} font-size="6" font-family="Helvetica, Arial, sans-serif" font-weight="700" fill=${r(!0)}>%</text>
      ${L1(V1.wifi,218,o,10,r(e.wifi))}
      ${L1(V1.bucket,234,o,10,C&&e.bucketFull?t:V,e.bucketFull&&C?"blink-slow":"")}
      ${L1(V1.defrost,250,o,10,V)}
      ${L1(V1.timer,266,o,10,V)}
      ${L1(V1.lock,282,o,10,V)}
      ${L1(V1.pump,298,o,10,C&&e.pump?e.pumpFault?t:H:V,e.pumpFault&&C?"blink-slow":"")}
    </g>
    ${[["fan",92],["mode",124],["minus",156],["power",190],["plus",224],["timer",256],["lock",288]].map(([n,A])=>p`<g>
        <circle cx=${A} cy="44" r="8.5" fill="none" stroke="rgba(70,76,86,0.42)" stroke-width="1" />
        ${L1(V1[n],Number(A),44,10,"rgba(70,76,86,0.6)")}
      </g>`)}
  `}var A5=2*_.front-_.corner;function g2(e,L=0,C=1,H=12){let V=Z.l+14+10*e,t=Z.r-14-10*e,r=_.corner-2-(_.corner-_.back-6)*e,M=(_.front-_.corner)*(1-e)+1.5*e,i=[];for(let o=0;o<=H;o++){let a=L+(C-L)*o/H;i.push([V+(t-V)*a,r+4*M*a*(1-a)])}return i}var D0=e=>e.map(([L,C],H)=>`${H?"L":"M"}${L.toFixed(1)} ${C.toFixed(2)}`).join(""),p4=Array.from({length:9},(e,L)=>.05+.71*Math.pow(L/8,1.12)),p1={t0:.18,t1:.52,u0:.17,u1:.83};function I0(e,L){let C=A=>`${L}-${A}`,H=A=>`url(#${C(A)})`,V=Math.max(0,Math.min(1,e.bucketFull?1:e.bucket)),t=b.y+b.h*(1-V),r=`M${Z.l} ${_.corner} Q${b1} ${A5} ${Z.r} ${_.corner}
    V${Z.bot-24} Q${Z.r} ${Z.bot} ${Z.r-26} ${Z.bot} H${Z.l+26} Q${Z.l} ${Z.bot} ${Z.l} ${Z.bot-24} Z`,M=`M${Z.l} ${_.corner} C${Z.l} ${_.back+16} ${Z.l+7} ${_.back} ${Z.l+32} ${_.back}
    H${Z.r-32} C${Z.r-7} ${_.back} ${Z.r} ${_.back+16} ${Z.r} ${_.corner} Q${b1} ${A5} ${Z.l} ${_.corner} Z`,i=g2(p1.t0,p1.u0,p1.u1),o=g2(p1.t1,p1.u0+.01,p1.u1-.01),a=`${D0(i)}L${o.slice().reverse().map(([A,l])=>`${A.toFixed(1)} ${l.toFixed(2)}`).join("L")}Z`,n=p`
    <ellipse cx=${b1} cy=${Z.bot+18} rx="250" ry="18" fill=${H("shadow")} />
    <!-- casters -->
    ${[118,377].map(A=>p`<g>
        <rect x=${A-26} y=${Z.bot-8} width="52" height="20" rx="5" fill="#26292d" />
        <rect x=${A-18} y=${Z.bot+6} width="36" height="17" rx="7" fill="#1b1d20" />
        <rect x=${A-14} y=${Z.bot+8} width="14" height="4" rx="2" fill="#4f555d" opacity="0.7" />
      </g>`)}

    <!-- front shell -->
    <path d=${r} fill=${H("bodyH")} />
    <path d=${r} fill=${H("bodyV")} />
    <!-- handle recesses glimpsed at the sides -->
    <path d=${`M${Z.l+1.5} 118 v62`} stroke="#9aa1a9" stroke-width="3.5" stroke-linecap="round" opacity="0.65" />
    <path d=${`M${Z.r-1.5} 118 v62`} stroke="#8d949c" stroke-width="3.5" stroke-linecap="round" opacity="0.75" />
    <!-- logo -->
    <text x=${b1-8} y="151" text-anchor="middle" font-family="'Avenir Next','Futura','Montserrat','Helvetica Neue',Arial,sans-serif"
      font-size="14.5" font-weight="500" fill="#6b6f75" letter-spacing="0.3">GoveeLife</text>

    <!-- bucket: seam, darker lower edge, level window and caution label -->
    <path d=${`M${Z.l+1} ${P0} H${Z.r-1}`} stroke="#000" stroke-opacity="0.2" stroke-width="1.6" />
    <path d=${`M${Z.l+2} ${P0+2} H${Z.r-2}`} stroke="#ffffff" stroke-opacity="0.95" stroke-width="1.6" />
    <path d=${`M${Z.l+30} ${Z.bot-2} H${Z.r-30}`} stroke="#000" stroke-opacity="0.12" stroke-width="4" stroke-linecap="round" />
    <g>
      <rect x=${b.x-2.5} y=${b.y-2.5} width=${b.w+5} height=${b.h+5} rx="8" fill="#e8eaed" />
      <rect x=${b.x} y=${b.y} width=${b.w} height=${b.h} rx="6" fill=${H("win")} />
      <g clip-path=${H("winClip")}>
        <rect x=${b.x} y=${t} width=${b.w} height=${b.y+b.h-t} fill=${H("water")} style="transition: y 1.5s ease, height 1.5s ease" />
        <rect x=${b.x} y=${t} width=${b.w} height="2" fill="#e6f3ff" opacity="0.9" />
      </g>
      <rect x=${b.x+2} y=${b.y+6} width="2.4" height=${b.h-12} rx="1.2" fill="#fff" opacity="0.35" />
    </g>
    <g opacity="0.8">
      <text x="326" y="459" font-family="Helvetica, Arial, sans-serif" font-size="5.2" font-weight="700" fill="#4b4f55">Caution</text>
      ${[0,1,2,3].map(A=>p`<rect x="326" y=${463+A*4} width=${A===3?34:58} height="1.6" fill="#8b9096" />`)}
    </g>

    <!-- top, seen from just above: louvered outlet nearest, vent opening under it, touch panel at the back -->
    <path d=${M} fill=${H("top")} />
    <g clip-path=${H("topClip")}>
      <path d=${a} fill="#7d858f" opacity="0.2" />
      ${[.3,.44,.56,.7].map(A=>{let l=g2(p1.t0,A,A,1)[0],s=g2(p1.t1,A,A,1)[0];return p`<path d=${`M${l[0].toFixed(1)} ${l[1].toFixed(2)}L${s[0].toFixed(1)} ${s[1].toFixed(2)}`} stroke="#fbfcfd" stroke-width="1.1" opacity="0.9" />`})}
      ${p4.map(A=>p`<path d=${D0(g2(A))} fill="none" stroke="#aeb5be" stroke-opacity=${(.75-.3*A).toFixed(2)} stroke-width="1.1" />`)}
      <!-- touch panel along the back edge, foreshortened -->
      <g transform=${`translate(${b1-190*.56} ${_.back+4}) scale(0.56 ${9/60})`}>${s4(e,L)}</g>
    </g>
    <path d=${M} fill="none" stroke="#ffffff" stroke-width="1.2" />
    <!-- crease where the top rolls over into the front -->
    <path d=${`M${Z.l+2} ${_.corner} Q${b1} ${A5} ${Z.r-2} ${_.corner}`} fill="none" stroke="#a9b2bf" stroke-opacity="0.75" stroke-width="1.6" />
    <path d=${`M${Z.l+4} ${_.corner+2.6} Q${b1} ${A5+2.6} ${Z.r-4} ${_.corner+2.6}`} fill="none" stroke="#ffffff" stroke-width="3" />
  `;return d`<svg viewBox=${e.trace?`0 0 ${_0.w} ${_0.h}`:`0 0 ${G1[0]} ${G1[1]}`}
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
        <stop offset="0" stop-color="#000" stop-opacity=${e.dark?.6:.32} />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
      <filter id=${C("led")} x="-10%" y="-40%" width="120%" height="180%">
        <feGaussianBlur stdDeviation="0.9" result="b" />
        <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
      <clipPath id=${C("topClip")}><path d=${M} /></clipPath>
      <clipPath id=${C("winClip")}><rect x=${b.x} y=${b.y} width=${b.w} height=${b.h} rx="6" /></clipPath>
    </defs>
    ${e.trace?n:p`
        ${e.pump?p`<g>
              <path d=${n5} fill="none" stroke="#000" stroke-opacity="0.18" stroke-width="7" transform="translate(0 4)" />
              <path d=${n5} fill="none" stroke="#d7dde4" stroke-width="6" stroke-linecap="round" />
              <path d=${n5} fill="none" stroke="#fff" stroke-opacity="0.8" stroke-width="1.4" transform="translate(0 -1.5)" />
              <path class=${e.pumping?"hose-flow":"hose-flow idle"} d=${n5} fill="none" stroke="#5aa9ff"
                stroke-width="3.2" stroke-linecap="round" stroke-dasharray="14 60" opacity=${e.pumping?.9:0} />
            </g>`:null}
        <g transform=${`translate(${E0} ${N0}) scale(${y2})`}>${n}</g>`}
  </svg>`}var G0=`
  .hose-flow { animation: aa-hose 1.6s linear infinite; }
  .hose-flow.idle { animation: none; }
  @keyframes aa-hose { from { stroke-dashoffset: 74; } to { stroke-dashoffset: 0; } }
  .blink { animation: aa-blink 1s steps(2, start) infinite; }
  .blink-slow { animation: aa-blink 1.6s steps(2, start) infinite; }
  @keyframes aa-blink { to { opacity: 0.2; } }
`;function W0(){let e="demo_govee_h7152",L="basement_dehumidifier",C=0;return{platform:"govee",device:I(e,"Govee","H7152","Basement Dehumidifier"),entities:[{entity_id:`humidifier.${L}`,state:"on",attributes:{friendly_name:"Basement Dehumidifier",device_class:"dehumidifier",available_modes:["low","medium","high","auto","dryer"],min_humidity:30,max_humidity:80,humidity:45,mode:"auto",supported_features:1},reg:{translation_key:"govee_humidifier"}},{entity_id:`sensor.${L}_humidity`,state:"58.4",attributes:{friendly_name:"Basement Dehumidifier Humidity",device_class:"humidity",unit_of_measurement:"%",state_class:"measurement"},reg:{translation_key:"sensor_humidity"}},{entity_id:`sensor.${L}_temperature`,state:"64.2",attributes:{friendly_name:"Basement Dehumidifier Temperature",device_class:"temperature",unit_of_measurement:"\xB0F",state_class:"measurement"},reg:{translation_key:"sensor_temperature"}},{entity_id:`sensor.${L}_mode`,state:"pump",attributes:{friendly_name:"Basement Dehumidifier Mode",device_class:"enum",options:["pump","tank"]},reg:{translation_key:"govee_dehumidifier_mode"}},{entity_id:`binary_sensor.${L}_pump_state`,state:"off",attributes:{friendly_name:"Basement Dehumidifier Pump state",device_class:"problem"},reg:{translation_key:"govee_pump_state"}},{entity_id:`binary_sensor.${L}_water_tank_full`,state:"off",attributes:{friendly_name:"Basement Dehumidifier Water tank full",device_class:"problem"},reg:{translation_key:"govee_water_full"}},{entity_id:`button.${L}_clear_water_alert`,state:"unknown",attributes:{friendly_name:"Basement Dehumidifier Clear water alert"},reg:{translation_key:"clear_water_full"}},{entity_id:`binary_sensor.${L}_connectivity`,state:"on",attributes:{friendly_name:"Basement Dehumidifier Connectivity",device_class:"connectivity"},reg:{translation_key:"device_connectivity",entity_category:"diagnostic"}},{entity_id:`sensor.${L}_power`,state:"512",attributes:{friendly_name:"Basement Dehumidifier Power",device_class:"power",unit_of_measurement:"W",state_class:"measurement"},reg:{device_id:"demo_plug"}},{entity_id:`sensor.${L}_energy`,state:"412.7",attributes:{friendly_name:"Basement Dehumidifier Energy",device_class:"energy",unit_of_measurement:"kWh",state_class:"total_increasing"},reg:{device_id:"demo_plug"}}],service(H,V,t,r){let M=`humidifier.${L}`;return V==="humidifier"&&(t==="turn_on"?H.set(M,"on"):t==="turn_off"?H.set(M,"off"):t==="toggle"?H.set(M,H.get(M)?.state==="on"?"off":"on"):t==="set_mode"?H.set(M,"on",{mode:r.mode}):t==="set_humidity"&&H.set(M,void 0,{humidity:Number(r.humidity)})),V==="button"&&t==="press"&&(H.set(`binary_sensor.${L}_water_tank_full`,"off"),H.set(r.entity_id,new Date().toISOString())),!0},tick(H,V){let t=H.get(`humidifier.${L}`);if(!t)return;let r=H.get(`binary_sensor.${L}_water_tank_full`)?.state==="on",M=Number(H.get(`sensor.${L}_humidity`)?.state??58),i=Number(t.attributes.humidity??45),o=t.attributes.mode,a=t.state==="on"&&!r&&(o!=="auto"||M>i),n=o==="low"?.6:o==="high"||o==="dryer"?1.4:1,A=I1(M,a?30:64,a?.06*n:.03,V);Math.abs(A-M)>=.1&&H.set(`sensor.${L}_humidity`,A.toFixed(1));let l=t.state!=="on"?.8:a?480+n*40+Math.random()*20:46;H.set(`sensor.${L}_power`,l.toFixed(0)),C+=V,C>3600&&(C=0)}}}var c3={low:"M5 16h2V8H5zm0 0",medium:"M4 16h2V8H4zm5 0h2V8H9z",high:"M3 16h2V8H3zm5 0h2V8H8zm5 0h2V8h-2z"},b2=class extends N{constructor(){super(...arguments);this.primaryRole="humidifier";this.viewBox=G1;this.defaultName="Govee H7152 Dehumidifier";this.roleSpecs={humidifier:{domains:["humidifier"],keys:["govee_humidifier"],anyOfDomain:!0},humidity:{domains:["sensor"],keys:["sensor_humidity"],deviceClasses:["humidity"],patterns:[/humidity$/]},temperature:{domains:["sensor"],keys:["sensor_temperature"],deviceClasses:["temperature"]},drain_mode:{domains:["sensor"],keys:["govee_dehumidifier_mode","drain_mode"],filter:C=>!C.state?.attributes.options||C.state.attributes.options.includes("pump")},pump_fault:{domains:["binary_sensor"],keys:["govee_pump_state","pump_fault"],patterns:[/pump_(state|fault)$/]},water_full:{domains:["binary_sensor"],keys:["govee_water_full","water_full"],patterns:[/water_(tank_)?full/]},clear_alert:{domains:["button"],keys:["clear_water_full"],patterns:[/clear_water/]},connectivity:{domains:["binary_sensor"],keys:["device_connectivity"],deviceClasses:["connectivity"]},power:{domains:["sensor"],deviceClasses:["power"],units:["W"],patterns:[/_power$/],nearby:!0},energy:{domains:["sensor"],deviceClasses:["energy"],units:["kWh"],patterns:[/_energy$/],nearby:!0}}}static getConfigElement(){return document.createElement("govee-h7152-card-editor")}static getStubConfig(C){return s1(C,["govee","goveelife","mqtt"],H=>H.model.includes("h7152")||H.model.includes("h715"))}demoFixture(){return W0()}mode(){return String(this.pending("mode",this.attr("humidifier","mode")??"auto")).toLowerCase()}target(){return this.pending("target",this.num("humidifier","humidity"))}current(){return this.num("humidity")??this.num("humidifier","current_humidity")}full(){return this.isTrue("water_full")}pumpMode(){return this.st("drain_mode")==="pump"}compressor(){if(!this.pending("power",this.isOn())||this.full())return!1;let H=this.num("power");if(H!==void 0)return H>=(this._config?.compressor_watts??150);if(this.mode()==="auto"){let V=this.current(),t=this.target();if(V!==void 0&&t!==void 0&&V<=t)return!1}return!0}fanLevel(){if(!this.pending("power",this.isOn()))return 0;let C=this.mode();return C==="low"?1:C==="medium"?2:C==="high"||C==="dryer"?3:this.compressor()?2:this.num("power")!==void 0&&(this.num("power")??0)>15?1:0}statusText(){let C=this.ent("humidifier");if(!C||C.state==="unavailable")return"Offline";if(!this.pending("power",this.isOn()))return"Off";if(this.full())return"Bucket full \xB7 stopped";let H=this.mode(),V=this.target(),t=this.compressor();return H==="auto"?t?`Auto \xB7 Drying to ${this.fmt(V)}%`:`Auto \xB7 ${this.fmt(V)}% reached, idle`:H==="dryer"?"Laundry drying \xB7 High speed":`Continuous \xB7 ${H==="low"?"Low":H==="medium"?"Medium":"High"} speed`}alerts(){let C=[];return this.full()&&C.push({icon:Z2,text:this.pumpMode()?"Bucket full or removed. Check the drain hose and pump.":"Bucket full or removed. Empty it, then clear the alert.",tone:"warn"}),this.isTrue("pump_fault")&&C.push({icon:u2,text:"Pump malfunction reported. Check the hose for kinks or blockage.",tone:"error"}),C}stats(){let C=[],H=this.ent("temperature");H&&C.push({key:"t",icon:m2,label:"Temperature",value:this.fmt(this.num("temperature"),1),unit:H.attributes.unit_of_measurement,entity:H.entity_id});let V=this.num("power");return this.ent("power")&&C.push({key:"p",icon:s2,label:"Power",value:this.fmt(V),unit:"W",sub:this.compressor()?"Compressor on":(V??0)>15?"Fan only":"Standby",entity:this.eid("power")}),C.push({key:"drain",icon:this.pumpMode()?v3:e5,label:"Drain",value:this.pumpMode()?"Pump":this.ent("drain_mode")?"Bucket":"\u2014",sub:this.full()?"Full!":this.isTrue("pump_fault")?"Pump fault":void 0,tone:this.full()||this.isTrue("pump_fault")?"warn":void 0,entity:this.eid("drain_mode")}),C}view(){let C=this.pending("power",this.isOn()),H=this.pending("showTarget",!1);return{on:C,mode:this.mode(),displayValue:H?this.target():this.current(),displayBlink:H,bucket:this.pumpMode()?.12:.45,bucketFull:this.full(),pump:this.pumpMode(),pumpFault:this.isTrue("pump_fault"),pumping:this.pumpMode()&&this.compressor(),wifi:this.st("connectivity")!=="off",dark:this.dark}}renderStage(){return I0(this.view(),this.uid)}renderOverlay(){let C=this.current();if(C===void 0)return m;let H=this.target();return d`<div class="hero left">
      <div class="big">${this.fmt(C,C%1?1:0)}<span class="u">%</span></div>
      <div class="cap">Room humidity</div>
      ${H!==void 0?d`<div class="cap2">${this.mode()==="auto"?"Target":"Auto target"} ${this.fmt(H)}%</div>`:m}
    </div>`}syncEffects(C){let H=this.fanLevel(),V=this.compressor(),t=this.dark;if(H>0){C.set("exhaust",{kind:"streak",x:(o1.x0+o1.x1)/2,y:o1.y-4,spreadX:(o1.x1-o1.x0)/2-10,spreadY:3,rate:7+H*6,angle:-Math.PI/2,cone:.12,speed:[70+H*25,100+H*30],life:[.8,1.2],size:[1.6,.6],alpha:V?t?.22:.26:t?.14:.16,color:V?t?"255,214,176":"214,138,80":t?"215,225,240":"130,140,155",drag:.6,turbulence:5,fadeIn:.25}),C.set("heat",{kind:"puff",x:(o1.x0+o1.x1)/2,y:o1.y-8,spreadX:60,spreadY:4,rate:V?6+H*2:0,angle:-Math.PI/2,cone:.3,speed:[30,55],life:[1.2,1.8],size:[10,34],alpha:t?.05:.06,color:t?"255,190,130":"240,150,80",drag:.6,turbulence:10});for(let r of[-1,1]){let M=r<0?x3.x0:x3.x1;C.set(`intake${r}`,{kind:"streak",x:M+r*58,y:255,spreadX:14,spreadY:80,rate:2+H*2,angle:r<0?0:Math.PI,cone:.12,speed:[26+H*8,38+H*10],life:[1.3,1.7],size:[1.3,.5],alpha:t?.3:.28,color:t?"130,190,255":"70,135,215",drag:.15,turbulence:3,fadeIn:.35,clip:r<0?[0,150,M-2,260]:[M+2,150,G1[0]-M,260]})}}else for(let r of["exhaust","heat","intake-1","intake1"])C.set(r,null);V&&!this.pumpMode()&&!this.full()?C.set("drip",{kind:"drop",x:e1.x+e1.w/2,y:e1.y+2,spreadX:1,rate:1.2,angle:Math.PI/2,speed:[10,20],life:[.9,1.1],size:[1.1,1.1],alpha:.9,color:"170,215,255",gravity:[0,90],clip:[e1.x,e1.y,e1.w,e1.h],floorY:e1.y+e1.h*.55}):C.set("drip",null)}renderControls(){let C=this.pending("power",this.isOn()),H=(this.attr("humidifier","available_modes")??["low","medium","high","auto","dryer"]).map(n=>n.toLowerCase()),V={auto:["Auto",S1],low:["Low",c3.low],medium:["Med",c3.medium],high:["High",c3.high],dryer:["Dryer",n3]},r=["auto","low","medium","high","dryer"].filter(n=>H.includes(n)).map(n=>({value:n,label:V[n][0],icon:V[n][1]})),M=this.num("humidifier","min_humidity")??30,i=this.num("humidifier","max_humidity")??80,o=this.target(),a=this.mode()==="auto";return d`
      <aa-segmented
        .options=${r}
        .value=${C?this.mode():""}
        label="Mode"
        @value-changed=${n=>this.setMode(n.detail.value)}
      ></aa-segmented>
      <div class="row">
        <div class="row-head">
          <span>Target humidity${a?"":" \xB7 switches to Auto"}</span><span class="val">${this.fmt(o)}%</span>
        </div>
        <aa-slider
          novalue
          label="Target humidity"
          unit="%"
          .min=${M}
          .max=${i}
          .step=${5}
          .value=${o??45}
          .marker=${this.current()}
          @value-changing=${()=>this.setPending("showTarget",!0,4e3)}
          @value-changed=${n=>this.setTarget(n.detail.value)}
        ></aa-slider>
      </div>
      ${this.full()&&this.ent("clear_alert")?d`<div class="chips">
            <button class="chip" @click=${()=>this.clearAlert()}>
              ${g(e5)} Bucket emptied · clear alert
            </button>
          </div>`:m}
      ${this.has("humidity")?m:d`<div class="row-head"><span>Room humidity needs the Govee account login in the integration options.</span></div>`}
    `}setMode(C){let H=this.eid("humidifier");H&&(this.setPending("mode",C),this.setPending("power",!0),this.call("humidifier","set_mode",{entity_id:H,mode:C}))}setTarget(C){let H=this.eid("humidifier");H&&(this.setPending("target",C,9e4),this.setPending("showTarget",!0,4e3),this.call("humidifier","set_humidity",{entity_id:H,humidity:C}),this.mode()!=="auto"&&(this.attr("humidifier","available_modes")??[]).includes("auto")&&this.setMode("auto"))}clearAlert(){let C=this.eid("clear_alert");C&&this.call("button","press",{entity_id:C})}};b2.styles=[G,H1,O`${A1(G0)}`,O`:host { --aa-accent: #e0892e; }`];var U0={w:800,h:1200},O2=[400,520],l1=.565,c=399,X0=262-c*l1,J0=501-990*l1,C7=e=>X0+e*l1,w1=e=>J0+e*l1,P={w:82,top:137,bot:727},j={w:52.5,top:161,bot:700},y3=104,u3={d:1280,y:302},Z3={yc:645,r:82.5},Y={top:680,bot:758,r0:73.5,r1:87},h={r:87,top:758,perfTop:771,perfBot:942,footTop:950,bot:990},S3={y:748,r:85.5},Q={x:77.5,top:227,bot:635},l4=[250,274.5,291,297,319,340,358,378,397,414,429,446,461,475,489,499,514,526,537,548,558,566,577,586,594,603,610,618,625],U1=C7(c),k2=h.r*l1,D6={top:w1(P.top),outerHalfW:P.w*l1,inner:{halfW:j.w*l1,top:w1(j.top),bottom:w1(j.bot)}},X={top:w1(h.perfTop),bottom:w1(h.perfBot)},z0={white_silver:{face:"#f3f6f9",faceHi:"#ffffff",edge:"#cbd0d4",lip:"#c9ced4",slot:"#2b2f35",side:["#b3b9c0","#eef1f4","#d3d8dd"],tunnel:["#868b92","#cfd3d8","#f0f2f5"],cone:[[0,"#dcdcde"],[.05,"#b4b2b6"],[.13,"#555256"],[.22,"#29272a"],[.33,"#333134"],[.43,"#7a7a7d"],[.51,"#b3b4b6"],[.58,"#c6c7c8"],[.66,"#8c8b8e"],[.75,"#3c3a3d"],[.85,"#242125"],[.93,"#4d4a4c"],[.98,"#a9a6a9"],[1,"#c3c0c4"]],metal:[[0,"#a9b0b8"],[.06,"#c3c9d0"],[.16,"#7f878f"],[.34,"#e3e8f0"],[.47,"#ffffff"],[.6,"#c6cdd4"],[.84,"#81888f"],[.95,"#b9c0c7"],[1,"#a1a8af"]],holes:"#07090c",foot:[[0,"#dfe2e7"],[.08,"#cdd1d9"],[.3,"#ececf2"],[.46,"#ffffff"],[.62,"#fbfcfe"],[.8,"#dfe1e6"],[.92,"#c9ccd4"],[1,"#dadde2"]]},iron_blue:{face:"#a2a5ae",faceHi:"#c4c6ce",edge:"#7b7f86",lip:"#5c6067",slot:"#24272c",side:["#6c7078","#b9bcc4","#8f939b"],tunnel:["#55585e","#8d9199","#b8bbc3"],cone:[[0,"#cac9cc"],[.06,"#aca9ac"],[.14,"#46424a"],[.2,"#5a5b5f"],[.28,"#d0d1d4"],[.36,"#76797e"],[.5,"#afafb8"],[.64,"#9b9ca5"],[.76,"#4a4d51"],[.84,"#585c5e"],[.9,"#3b3d40"],[.96,"#858284"],[1,"#c9c7ca"]],metal:[[0,"#0479c4"],[.06,"#0a8ad6"],[.16,"#2d4482"],[.34,"#0a8fe0"],[.47,"#22bcff"],[.6,"#0878c9"],[.84,"#2a4786"],[.95,"#0a86d2"],[1,"#0470b8"]],holes:"#0b0e18",foot:[[0,"#a6a7ae"],[.08,"#5d5f67"],[.18,"#3b3d42"],[.35,"#595a63"],[.5,"#9b9ea9"],[.6,"#b2b5bf"],[.75,"#91949e"],[.86,"#4d4e56"],[.94,"#3b3d42"],[1,"#6e7079"]]},black_nickel:{face:"#555a61",faceHi:"#8d939c",edge:"#3e4248",lip:"#2a2d31",slot:"#141518",side:["#26292d","#5f636a","#3f4349"],tunnel:["#1f2124","#3b3f44","#5d6268"],cone:[[0,"#cac9cc"],[.06,"#abaaad"],[.14,"#4a4147"],[.2,"#2b2d30"],[.28,"#b9bdc3"],[.36,"#484d53"],[.5,"#727984"],[.64,"#5a5e66"],[.76,"#1f1f24"],[.84,"#2f2f33"],[.9,"#141517"],[.96,"#878084"],[1,"#c9c7ca"]],metal:[[0,"#cfcccf"],[.06,"#a9a5a8"],[.16,"#565153"],[.34,"#a9a7aa"],[.47,"#e2e0e2"],[.6,"#7a777a"],[.84,"#5b5759"],[.95,"#c4c0c3"],[1,"#aeaaad"]],holes:"#000000",foot:[[0,"#939499"],[.08,"#474448"],[.18,"#222023"],[.35,"#3a3b40"],[.5,"#6a6f78"],[.6,"#7b7e88"],[.75,"#61656c"],[.86,"#333237"],[.94,"#201d1f"],[1,"#5d5c60"]]}};function k1(e,L,C){return`M${c-e} ${L+e} A${e} ${e} 0 0 1 ${c+e} ${L+e} V${C-e} A${e} ${e} 0 0 1 ${c-e} ${C-e} Z`}function m4(e,L,C,H=16){let V=[];for(let t=0;t<=H;t++){let r=Math.PI+Math.PI*t/H;V.push([c+e*Math.cos(r),L+e+e*Math.sin(r)])}for(let t=0;t<=H;t++){let r=Math.PI*t/H;V.push([c+e*Math.cos(r),C-e+e*Math.sin(r)])}return V}var H7=k1(P.w,P.top,P.bot),W1=k1(j.w,j.top,j.bot),Q0=`${H7} ${W1}`,v4=m4(P.w,P.top,P.bot);function g3(e,L,C){let H=(u3.d-y3/2)/(u3.d-e*L),V=1-(1-H)*.35;return{a:V*L,k:H,e:c+V*e*C-V*L*c,f:u3.y*(1-H)}}var K0=e=>`matrix(${e.a.toFixed(5)} 0 0 ${e.k.toFixed(5)} ${e.e.toFixed(3)} ${e.f.toFixed(3)})`,q0=e=>e.a*(c-Math.sign(e.a||1)*P.w)+e.e,j0=e=>e.a*(c+Math.sign(e.a||1)*P.w)+e.e;function Y0(e,L,C){return(L[0]-e[0])*(C[1]-e[1])-(L[1]-e[1])*(C[0]-e[0])}function x4(e,L){let C=[];for(let[r,M]of v4)C.push([e.a*r+e.e,e.k*M+e.f]),C.push([L.a*r+L.e,L.k*M+L.f]);C.sort((r,M)=>r[0]-M[0]||r[1]-M[1]);let H=[];for(let r of C){for(;H.length>=2&&Y0(H[H.length-2],H[H.length-1],r)<=0;)H.pop();H.push(r)}let V=[];for(let r=C.length-1;r>=0;r--){let M=C[r];for(;V.length>=2&&Y0(V[V.length-2],V[V.length-1],M)<=0;)V.pop();V.push(M)}return`M${H.slice(0,-1).concat(V.slice(0,-1)).map(([r,M])=>`${r.toFixed(2)} ${M.toFixed(2)}`).join("L")}Z`}var V7=e=>Y.r0+(e-Y.top)*(Y.r1-Y.r0)/(Y.bot-Y.top);function c4(e){let L=Math.sin(e),C=700;for(let H=0;H<4;H++){let V=V7(C);C=Z3.yc+Math.sqrt(Math.max(0,Z3.r*Z3.r-V*V*L*L))}return C}function u4(e){let L=[];for(let C=0;C<=28;C++){let H=-Math.PI/2+Math.PI*C/28,V=c4(H-e);L.push([c+V7(V)*Math.sin(H),V])}return L}function L7(e){let C=`M${u4(e).map(([V,t])=>`${V.toFixed(2)} ${t.toFixed(2)}`).join("L")}`;return{body:`${C}L${c+Y.r1} ${Y.bot+1}Q${c} ${Y.bot+5} ${c-Y.r1} ${Y.bot+1}Z`,edge:C}}var f3=L7(0),h3=e=>e.map(([L,C])=>p`<stop offset=${L} stop-color=${C} />`);function Z4(e,L){let C=e.on,H=e.night?.45:1,V=e.lcdValue.length>3?8.2:10.5;return p`
    <circle r="16.9" fill="#9aa0a7" />
    <circle r="16.2" fill="#0b0c0e" />
    <circle r="16.2" fill=${`url(#${L})`} opacity="0.5" />
    <g opacity=${C?H:0} style="transition: opacity .6s">
      <!-- level bar -->
      <rect x="-11.5" y="-6.5" width="1.4" height="12" rx="0.7" fill="#2a2e34" />
      <rect x="-11.5" y=${5.5-12*e.aqLevel} width="1.4" height=${12*e.aqLevel} rx="0.7" fill=${e.aqColor} />
      <path d="M-12.4 6.6 l1.3 1.1 l1.3 -1.1" fill="none" stroke=${e.aqColor} stroke-width="0.6" />
      <!-- mode line -->
      <g fill="#f2f5f8" font-family="Helvetica, Arial, sans-serif">
        ${e.auto?p`<text x="-3.8" y="-7.6" font-size="3.6" font-weight="600" letter-spacing="0.1">AUTO</text>
              <path d="M-7.6 -9.6 q1 -1.2 2 0 t2 0" fill="none" stroke="#f2f5f8" stroke-width="0.5" />`:p`<g>${Array.from({length:10},(t,r)=>p`<rect x=${-6+r*1.3} y=${-7.4-(r+1)*.35} width="0.8" height=${(r+1)*.35+.5}
              fill=${r<e.speed?"#f2f5f8":"#3a3f46"} />`)}</g>`}
        <text x="3" y="4.4" font-size=${V} font-weight="300" text-anchor="end">${e.lcdValue}</text>
        <text x="4" y="-0.6" font-size="2.6">${e.lcdUnit}</text>
        <text x="-3.8" y="9.6" font-size="2.5" letter-spacing="0.1" fill="#b8c0c8">${e.lcdLabel}</text>
      </g>
    </g>`}function f4(e){let C=Math.floor(Math.PI/2*h.r/4.2),H=[];for(let V=-C;V<=C;V++){let t=V*4.2/h.r,r=Math.cos(t);if(r<.1)continue;let M=c+h.r*Math.sin(t);H.push(p`<line x1=${M.toFixed(2)} y1=${h.perfTop} x2=${M.toFixed(2)} y2=${h.perfBot}
      stroke-dashoffset=${V%2?1.82:0} opacity=${(.45+.55*r).toFixed(2)}
      transform=${`translate(${M.toFixed(2)} 0) scale(${r.toFixed(3)} 1) translate(${(-M).toFixed(2)} 0)`} />`)}return p`<g stroke=${e} stroke-width="2.75" stroke-linecap="round" stroke-dasharray="0 3.64">${H}</g>`}function e7(e,L){let C=M=>`${L}-${M}`,H=M=>`url(#${C(M)})`,V=z0[e.finish]??z0.white_silver,t=l4.map(M=>`M${c-Q.x-1.7} ${M}h3.4M${c+Q.x-1.7} ${M}h3.4`).join(""),r=p`
    <ellipse cx=${c} cy="993" rx="128" ry="11" fill=${H("shadow")} />

    <!-- LOOP -->
    <g mask=${H("see")}>
      <path class="l-hull" d=${H7} fill=${H("side")} stroke="#000" stroke-opacity="0.1" stroke-width="1" />
      <line class="l-seam-l" x1="0" y1="0" x2="0" y2="0" stroke=${V.slot} stroke-width="1.8" opacity="0" />
      <line class="l-seam-r" x1="0" y1="0" x2="0" y2="0" stroke=${V.slot} stroke-width="1.8" opacity="0" />
      <path class="l-tunnel" d=${W1} fill=${H("tunnel")} />
      <!-- back lip of the aperture, seen through the front one -->
      <g clip-path=${H("nh")}><path class="l-far-edge" d=${W1} fill="none" stroke="#000" stroke-opacity="0.2" stroke-width="1.4" /></g>
      <g class="l-near">
        <path d=${Q0} fill-rule="evenodd" fill=${V.face} />
        <!-- rounded rim: soft grey outer band, bright crown, grey lip rolling into the aperture -->
        <path d=${k1(P.w-4.5,P.top+4.5,P.bot-4.5)} fill="none" stroke=${V.edge} stroke-width="9" opacity="0.75" />
        <path d=${k1(P.w-1,P.top+1,P.bot-1)} fill="none" stroke=${V.edge} stroke-width="2" />
        <path d=${k1(P.w-15,P.top+13,P.bot-15)} fill="none" stroke=${V.faceHi} stroke-width="9" opacity="0.9" />
        <path d=${k1(j.w+3.6,j.top-3.6,j.bot+3.6)} fill="none" stroke=${V.lip} stroke-width="7.2" />
        <path d=${k1(j.w+.7,j.top-.7,j.bot+.7)} fill="none" stroke="#fff" stroke-width="1.4" opacity="0.6" />
        <!-- air slots along the outer edge, broken by internal ribs -->
        <path d=${`M${c-Q.x} ${Q.top}V${Q.bot}M${c+Q.x} ${Q.top}V${Q.bot}`} stroke=${V.slot} stroke-width="2.3" />
        <path d=${t} stroke=${V.edge} stroke-width="1.6" />
        <path class="l-turn" d=${Q0} fill-rule="evenodd" fill="#000" opacity="0" />
      </g>
    </g>

    <!-- CRADLE: polished cone, cut to hold the loop -->
    <path class="cone" d=${f3.body} fill=${H("cone")} />
    <path class="cone-shade" d=${f3.body} fill=${H("coneV")} />
    <path class="cone-edge" d=${f3.edge} fill="none" stroke="#141416" stroke-opacity="0.55" stroke-width="1.6" />
    <g class="lcd" transform=${`translate(${c} ${S3.y})`}>${Z4(e,C("glass"))}</g>

    <!-- FILTER SHROUD: solid lip, micro-perforated band, solid lip -->
    <path d=${`M${c-h.r} ${h.top}Q${c} ${h.top+4} ${c+h.r} ${h.top}V950H${c-h.r}Z`} fill=${H("metal")} />
    ${f4(V.holes)}
    <path d=${`M${c-h.r} ${h.top}Q${c} ${h.top+4} ${c+h.r} ${h.top}`} fill="none" stroke="#121315" stroke-opacity="0.7" stroke-width="1.8" />
    <path d=${`M${c-h.r} ${h.top+2.4}Q${c} ${h.top+6.4} ${c+h.r} ${h.top+2.4}`} fill="none" stroke="#fff" stroke-opacity="0.45" stroke-width="1.2" />
    <path d=${`M${c-h.r} ${h.perfTop-2}Q${c} ${h.perfTop+2} ${c+h.r} ${h.perfTop-2}`} fill="none" stroke="#000" stroke-opacity="0.12" stroke-width="1" />

    <!-- FOOT: solid band at the bottom, no vents -->
    <path d=${`M${c-88} ${h.footTop-1}Q${c} ${h.footTop+5} ${c+88} ${h.footTop-1}V978Q${c+88} 988 ${c+76} 989Q${c} 994 ${c-76} 989Q${c-88} 988 ${c-88} 978Z`}
      fill=${H("foot")} />
    <path d=${`M${c-88} ${h.footTop-2.5}Q${c} ${h.footTop+3.5} ${c+88} ${h.footTop-2.5}`} fill="none" stroke="#15171a" stroke-opacity="0.85" stroke-width="2.4" />
    <path d=${`M${c-88} ${h.footTop+.8}Q${c} ${h.footTop+6.8} ${c+88} ${h.footTop+.8}`} fill="none" stroke="#fff" stroke-opacity="0.5" stroke-width="1.2" />
    <path d=${`M${c-88} 957Q${c} 963 ${c+88} 957`} fill="none" stroke="#000" stroke-opacity="0.16" stroke-width="1" />
  `;return d`<svg viewBox=${e.trace?`0 0 ${U0.w} ${U0.h}`:`0 0 ${O2[0]} ${O2[1]}`}
    preserveAspectRatio="xMidYMid meet" role="img" aria-label="Dyson Pure Cool tower fan">
    <defs>
      <!-- spans the visible outer side surface; endpoints are moved every frame -->
      <linearGradient id=${C("side")} class="g-side" gradientUnits="userSpaceOnUse" x1=${c-P.w} x2=${c+P.w} y1="0" y2="0">
        <stop offset="0" stop-color=${V.side[0]} />
        <stop offset="0.42" stop-color=${V.side[1]} />
        <stop offset="0.75" stop-color=${V.side[1]} />
        <stop offset="1" stop-color=${V.side[2]} />
      </linearGradient>
      <linearGradient id=${C("tunnel")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color=${V.tunnel[0]} />
        <stop offset="0.025" stop-color=${V.tunnel[0]} />
        <stop offset="0.06" stop-color=${V.tunnel[1]} />
        <stop offset="0.55" stop-color=${V.tunnel[1]} />
        <stop offset="0.93" stop-color=${V.tunnel[2]} />
        <stop offset="1" stop-color=${V.tunnel[2]} />
      </linearGradient>
      <linearGradient id=${C("cone")} gradientUnits="userSpaceOnUse" x1=${c-h.r} x2=${c+h.r} y1="0" y2="0">
        ${h3(V.cone)}
      </linearGradient>
      <linearGradient id=${C("coneV")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#000" stop-opacity="0.3" />
        <stop offset="0.35" stop-color="#000" stop-opacity="0" />
        <stop offset="0.85" stop-color="#fff" stop-opacity="0" />
        <stop offset="1" stop-color="#fff" stop-opacity="0.12" />
      </linearGradient>
      <linearGradient id=${C("metal")} gradientUnits="userSpaceOnUse" x1=${c-h.r} x2=${c+h.r} y1="0" y2="0">
        ${h3(V.metal)}
      </linearGradient>
      <linearGradient id=${C("foot")} gradientUnits="userSpaceOnUse" x1=${c-88} x2=${c+88} y1="0" y2="0">
        ${h3(V.foot)}
      </linearGradient>
      <radialGradient id=${C("glass")} cx="0.35" cy="0.25" r="0.8">
        <stop offset="0" stop-color="#fff" stop-opacity="0.35" />
        <stop offset="0.4" stop-color="#fff" stop-opacity="0.04" />
        <stop offset="1" stop-color="#fff" stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${C("shadow")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#000" stop-opacity=${e.dark?.6:.3} />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
      <clipPath id=${C("fh")}><path class="c-far-hole" d=${W1} /></clipPath>
      <clipPath id=${C("nh")}><path class="c-near-hole" d=${W1} /></clipPath>
      <!-- what can be seen straight through the loop: inside both the front and back apertures -->
      <mask id=${C("see")} maskUnits="userSpaceOnUse" x="-400" y="-400" width="1600" height="2000">
        <rect x="-400" y="-400" width="1600" height="2000" fill="#fff" />
        <g clip-path=${H("fh")}><path class="m-near-hole" d=${W1} fill="#000" /></g>
      </mask>
    </defs>
    ${e.trace?r:p`<g transform=${`translate(${X0.toFixed(3)} ${J0.toFixed(3)}) scale(${l1})`}>${r}</g>`}
  </svg>`}function b3(e,L){let C=L*Math.PI/180,H=Math.cos(C),V=Math.sin(C),t=(H>=0?1:-1)*(y3/2),r=g3(t,H,V),M=g3(-t,H,V),i=K0(r),o=K0(M),a=B=>e.querySelector(B);for(let B of[".l-near",".l-tunnel",".m-near-hole",".c-near-hole"])a(B)?.setAttribute("transform",i);for(let B of[".c-far-hole",".l-far-edge"])a(B)?.setAttribute("transform",o);a(".l-hull")?.setAttribute("d",x4(r,M)),a(".l-turn")?.setAttribute("opacity",(.22*Math.abs(V)).toFixed(3));let n=(r.k+M.k)/2,A=(r.f+M.f)/2,l=(B,C1,J1)=>{let E=a(B);if(!E)return;let R1=Math.max(0,Math.min(1,(Math.abs(C1-J1)-2)/10));E.setAttribute("x1",((C1+J1)/2).toFixed(2)),E.setAttribute("x2",((C1+J1)/2).toFixed(2)),E.setAttribute("y1",(n*Q.top+A).toFixed(2)),E.setAttribute("y2",(n*Q.bot+A).toFixed(2)),E.setAttribute("opacity",(.85*R1).toFixed(3))},s=q0(r),u=q0(M),x=j0(r),f=j0(M);l(".l-seam-l",u<s?u:s,s),l(".l-seam-r",f>x?f:x,x);let k=a(".g-side");if(k){let[B,C1]=s-u>=f-x?[u,s]:[f,x];k.setAttribute("x1",B.toFixed(2)),k.setAttribute("x2",(Math.abs(C1-B)<1?B+1:C1).toFixed(2))}let F=L7(C);a(".cone")?.setAttribute("d",F.body),a(".cone-shade")?.setAttribute("d",F.body),a(".cone-edge")?.setAttribute("d",F.edge);let D=a(".lcd");if(D){let B=c+S3.r*V;D.setAttribute("transform",`translate(${B.toFixed(2)} ${S3.y}) scale(${Math.max(.02,H).toFixed(4)} 1)`),D.setAttribute("opacity",H>.15?Math.min(1,(H-.15)*4).toFixed(3):"0")}}function t7(e){let L=e*Math.PI/180,C=Math.cos(L),H=g3((C>=0?1:-1)*(y3/2),C,Math.sin(L));return[-1,1].map(V=>({x:C7(H.a*(c+V*Q.x)+H.e),top:w1(H.k*Q.top+H.f),bottom:w1(H.k*Q.bot+H.f)}))}function r7(){let e="living_room_purifier",L=`fan.${e}`,C={"45\xB0":45,"90\xB0":90,"180\xB0":180,"350\xB0":350},H=18;return{platform:"hass_dyson",device:I("demo_dyson_tp04","Dyson","438","Living Room Purifier",{sw_version:"0.21.0"}),entities:[{entity_id:L,state:"on",attributes:{friendly_name:"Living Room Purifier",percentage:40,percentage_step:10,preset_mode:"auto",preset_modes:["auto","manual"],oscillating:!0,direction:"forward",supported_features:63,angle_low:135,angle_high:225,oscillation_span:90,night_mode:!1,auto_mode:!0,sleep_timer:0,fan_speed_setting:"AUTO"},reg:{translation_key:"dyson_fan"}},...[["pm25","pm2_5","12","\xB5g/m\xB3","pm25"],["pm10","pm10","16","\xB5g/m\xB3","pm10"],["voc","voc","0.18","mg/m\xB3","volatile_organic_compounds"],["no2","no2","3","\xB5g/m\xB3","nitrogen_dioxide"],["temperature","temperature","71.2","\xB0F","temperature"],["humidity","humidity","41","%","humidity"]].map(([V,t,r,M,i])=>({entity_id:`sensor.${e}_${t}`,state:r,attributes:{friendly_name:`Living Room Purifier ${V}`,unit_of_measurement:M,device_class:i,state_class:"measurement"},reg:{translation_key:V}})),{entity_id:`sensor.${e}_air_quality_category`,state:"Good",attributes:{friendly_name:"Living Room Purifier Air quality category"},reg:{translation_key:"aqi_category"}},{entity_id:`sensor.${e}_hepa_filter_life`,state:"78",attributes:{friendly_name:"Living Room Purifier HEPA filter life",unit_of_measurement:"%"},reg:{translation_key:"hepa_filter_life",entity_category:"diagnostic"}},{entity_id:`sensor.${e}_carbon_filter_life`,state:"64",attributes:{friendly_name:"Living Room Purifier Carbon filter life",unit_of_measurement:"%"},reg:{translation_key:"carbon_filter_life",entity_category:"diagnostic"}},{entity_id:`switch.${e}_night_mode`,state:"off",attributes:{friendly_name:"Living Room Purifier Night mode"},reg:{translation_key:"night_mode"}},{entity_id:`switch.${e}_continuous_monitoring`,state:"on",attributes:{friendly_name:"Living Room Purifier Continuous monitoring"},reg:{translation_key:"continuous_monitoring",entity_category:"config"}},{entity_id:`select.${e}_oscillation`,state:"90\xB0",attributes:{friendly_name:"Living Room Purifier Oscillation",options:["45\xB0","90\xB0","180\xB0","350\xB0","Custom"]},reg:{translation_key:"oscillation_mode"}},{entity_id:`number.${e}_sleep_timer`,state:"0",attributes:{friendly_name:"Living Room Purifier Sleep timer",min:0,max:540,step:15,unit_of_measurement:"min"},reg:{translation_key:"sleep_timer"}},{entity_id:`binary_sensor.${e}_filter_replacement`,state:"off",attributes:{friendly_name:"Living Room Purifier Filter replacement",device_class:"problem"},reg:{translation_key:"filter_replacement"}}],service(V,t,r,M){let i=M.entity_id;if(t==="fan"){let o=V.get(L)?.attributes??{};r==="turn_on"?V.set(L,"on",M.percentage?{percentage:M.percentage}:void 0):r==="turn_off"?V.set(L,"off"):r==="toggle"?V.set(L,V.get(L)?.state==="on"?"off":"on"):r==="set_percentage"?Number(M.percentage)===0?V.set(L,"off"):V.set(L,"on",{percentage:Number(M.percentage),preset_mode:"manual",auto_mode:!1,fan_speed_setting:String(Math.round(Number(M.percentage)/10)).padStart(4,"0")}):r==="set_preset_mode"?V.set(L,"on",{preset_mode:M.preset_mode,auto_mode:M.preset_mode==="auto"}):r==="oscillate"?V.set(L,void 0,{oscillating:!!M.oscillating}):r==="set_direction"&&V.set(L,void 0,{direction:M.direction})}if(t==="select"&&r==="select_option"){V.set(i,String(M.option));let o=C[M.option];o&&V.set(L,void 0,{oscillating:!0,oscillation_span:o,angle_low:180-o/2,angle_high:180+o/2})}if(t==="switch"){let o=r==="turn_on"?"on":r==="turn_off"||V.get(i)?.state==="on"?"off":"on";V.set(i,o),i.endsWith("night_mode")&&V.set(L,void 0,{night_mode:o==="on"})}return t==="number"&&r==="set_value"&&(V.set(i,String(M.value)),i.endsWith("sleep_timer")&&V.set(L,void 0,{sleep_timer:Number(M.value)})),!0},tick(V,t){let r=V.get(L);if(!r)return;let M=r.state==="on",i=r.attributes.preset_mode==="auto",o=Number(r.attributes.percentage??40),a=M?o/100:0;H=I1(H,M?2+(1-a)*6:28,M?.12+a*.5:.05,t),V.set(`sensor.${e}_pm2_5`,String(Math.round(H))),V.set(`sensor.${e}_pm10`,String(Math.round(H*1.4)));let n=H<=35?"Good":H<=53?"Fair":H<=70?"Poor":"Very Poor";if(V.set(`sensor.${e}_air_quality_category`,n),M&&i){let A=Math.min(100,Math.max(10,Math.round(H/5)*10+10));A!==o&&V.set(L,void 0,{percentage:A})}}}}var d5=[[35,"Good","#3fc06b"],[53,"Fair","#f4c430"],[70,"Poor","#f08a24"],[150,"Very poor","#e5484d"],[250,"Extremely poor","#b6337a"],[1/0,"Severe","#7a1f3d"]],O3={good:"#3fc06b",fair:"#f4c430",poor:"#f08a24","very poor":"#e5484d","extremely poor":"#b6337a",severe:"#7a1f3d"},M7=[0,30,60,120,240,480],w2=class extends N{constructor(){super(...arguments);this.primaryRole="fan";this.viewBox=O2;this.defaultName="Dyson Pure Cool";this.roleSpecs={fan:{domains:["fan"],keys:["dyson_fan"],anyOfDomain:!0},pm25:{domains:["sensor"],keys:["pm25"],deviceClasses:["pm25"],patterns:[/pm2_?5$/]},pm10:{domains:["sensor"],keys:["pm10"],deviceClasses:["pm10"],patterns:[/pm10$/]},voc:{domains:["sensor"],keys:["voc"],deviceClasses:["volatile_organic_compounds","volatile_organic_compounds_parts"],patterns:[/_voc$/]},no2:{domains:["sensor"],keys:["no2"],deviceClasses:["nitrogen_dioxide"],patterns:[/_no2$/]},co2:{domains:["sensor"],keys:["co2"],deviceClasses:["carbon_dioxide"]},hcho:{domains:["sensor"],keys:["hcho"],patterns:[/_hcho$|formaldehyde/]},temperature:{domains:["sensor"],keys:["temperature"],deviceClasses:["temperature"]},humidity:{domains:["sensor"],keys:["humidity"],deviceClasses:["humidity"]},aqi_category:{domains:["sensor"],keys:["aqi_category"],patterns:[/air_quality_category$/]},hepa:{domains:["sensor"],keys:["hepa_filter_life"],patterns:[/hepa_filter_life$/]},carbon:{domains:["sensor"],keys:["carbon_filter_life"],patterns:[/carbon_filter_life$/]},night_mode:{domains:["switch"],keys:["night_mode"],patterns:[/night_mode$/]},monitoring:{domains:["switch"],keys:["continuous_monitoring"],patterns:[/continuous_monitoring$/]},oscillation:{domains:["select"],keys:["oscillation_mode"],patterns:[/_oscillation$/]},sleep_timer:{domains:["number"],keys:["sleep_timer"],patterns:[/sleep_timer$/]},filter_replace:{domains:["binary_sensor"],keys:["filter_replacement"],patterns:[/filter_replacement$/]}};this.pose=new j2(0,2.5);this.phase=0}static getConfigElement(){return document.createElement("dyson-pure-cool-card-editor")}static getStubConfig(C){return s1(C,["hass_dyson","dyson_local","dyson"],H=>H.manufacturer.includes("dyson"))}demoFixture(){return r7()}connectedCallback(){super.connectedCallback(),this.lcdTimer=setInterval(()=>this._visible&&this.bump(),6e3)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.lcdTimer)}on(){return this.pending("power",this.isOn())}auto(){let C=this.pending("preset",this.attr("fan","preset_mode"));return C==="auto"||C==null&&this.attr("fan","auto_mode")===!0}speed(){let C=this.pending("pct",this.num("fan","percentage")??0);return Math.max(1,Math.min(10,Math.round(C/10)))}oscillating(){return!!this.pending("osc",this.attr("fan","oscillating"))}span(){let H=this.pending("oscMode",this.st("oscillation"))?.match(/(\d+)/);if(H)return Number(H[1]);let V=this.num("fan","oscillation_span");if(V)return V;let t=this.num("fan","angle_low"),r=this.num("fan","angle_high");return t!==void 0&&r!==void 0?Math.abs(r-t):90}back(){return this.pending("dir",this.attr("fan","direction"))==="reverse"}night(){return this.pending("night",this.st("night_mode"))==="on"||this.attr("fan","night_mode")===!0}pm25(){return this.num("pm25")}band(){let C=this.st("aqi_category"),H=this.pm25();if(C&&O3[C.toLowerCase()]){let t=Object.keys(O3).indexOf(C.toLowerCase());return{label:C,color:O3[C.toLowerCase()],level:(t+1)/6}}if(H===void 0)return{label:"\u2014",color:"#8a9099",level:0};let V=d5.findIndex(([t])=>H<=t);return{label:d5[V][1],color:d5[V][2],level:(V+1)/d5.length}}lcdScreens(){let C=[],H=(V,t,r=0)=>{let M=this.num(V);M!==void 0&&C.push({value:this.fmt(M,r),unit:this.attr(V,"unit_of_measurement")??"",label:t})};return H("pm25","PM 2.5"),H("pm10","PM 10"),H("voc","VOC",2),H("no2","NO2"),H("temperature","TEMP"),H("humidity","HUMIDITY"),C}statusText(){let C=this.ent("fan");if(!C||C.state==="unavailable")return"Offline";if(!this.on())return this.st("monitoring")==="on"?"Off \xB7 monitoring air":"Off";let H=[this.auto()?`Auto \xB7 speed ${this.speed()}`:`Speed ${this.speed()}`];return this.oscillating()&&H.push(`oscillating ${this.span()}\xB0`),this.back()&&H.push("diffused"),this.night()&&H.push("night"),H.join(" \xB7 ")}alerts(){let C=[];this.isTrue("filter_replace")&&C.push({icon:G5,text:"Filter life is low. Order a replacement filter soon."});let H=Object.values(this.h?.entities??{}).filter(V=>V.device_id===this.deviceId&&/_fault_/.test(V.entity_id)&&this.h?.states[V.entity_id]?.state==="on");for(let V of H)C.push({icon:u2,text:`${this.h?.states[V.entity_id]?.attributes.friendly_name??"Fault"} reported`,tone:"error"});return C}stats(){let C=[],H=(V,t,r,M=0)=>{let i=this.ent(V);i&&C.push({key:V,icon:r,label:t,value:this.fmt(this.num(V),M),unit:i.attributes.unit_of_measurement,entity:i.entity_id})};return H("pm25","PM2.5",N1),H("pm10","PM10",N1),H("voc","VOC",E1,2),H("no2","NO\u2082",E1),H("co2","CO\u2082",E1),H("hcho","HCHO",E1,3),H("temperature","Temp",m2,1),H("humidity","Humidity",x2),C}view(){let C=this.lcdScreens(),H=C.length?C[Math.floor(Date.now()/6e3)%C.length]:{value:"--",unit:"",label:""},V=this.band();return{on:this.on(),auto:this.auto(),speed:this.speed(),night:this.night(),lcdValue:H.value,lcdUnit:H.unit,lcdLabel:H.label,aqColor:V.color,aqLevel:Math.max(.12,V.level),dark:this.dark,finish:this._config?.finish??"white_silver"}}renderStage(){return e7(this.view(),this.uid)}renderOverlay(){let C=this.band(),H=this.pm25();return d`<div class="hero left">
      <div class="big" style="font-size:clamp(1.5rem, 7cqi, 2.3rem)">
        <span class="aq-dot" style="background:${C.color};color:${C.color}"></span>${C.label}
      </div>
      <div class="cap">Indoor air quality</div>
      ${H!==void 0?d`<div class="cap2">PM2.5 · ${this.fmt(H)} µg/m³</div>`:m}
    </div>`}wantsAnimation(){return this.on()||Math.abs(this.pose.value)>.5}onFrame(C){let H=this.on(),V=Math.min(350,this.span());if(H&&this.oscillating()){let t=11/Math.max(12,V/2);this.phase+=t*C,this.pose.value=V/2*Math.sin(this.phase)}else this.pose.step(0,C);b3(this.renderRoot,this.pose.value),this.field&&this.updateAir(this.field,this.pose.value)}updated(C){super.updated(C),b3(this.renderRoot,this.pose.value)}syncEffects(C){this.updateAir(C,this.pose.value);let H=this.pm25()??10,V=this.on(),t=this.dark,r=V?Math.min(9,.6+H/7)*(.5+this.speed()/12):0,M=(X.top+X.bottom)/2,i=(X.bottom-X.top)/2;for(let o of[-1,1])C.set(`dust${o}`,{kind:"dot",x:U1+o*(k2+70),y:M,spreadX:40,spreadY:i-4,rate:r,angle:o<0?0:Math.PI,cone:.3,speed:[16,30],life:[2.4,3.6],size:[1.3,.7],alpha:t?.6:.5,color:t?"196,184,166":"128,114,96",turbulence:5,fadeIn:.3,clip:o<0?[0,X.top,U1-k2-1,X.bottom-X.top]:[U1+k2+1,X.top,O2[0]-U1-k2,X.bottom-X.top]})}updateAir(C,H){let V=this.on(),t=H*Math.PI/180,r=Math.cos(t),M=Math.sin(t),i=this.speed(),o=this.back(),a=this.dark;t7(H).forEach((n,A)=>{let l=`air${A}`;if(!V){C.set(l,null);return}let s=n.x<U1?-1:1,u=s*.6*Math.abs(r)+M*(o?-.45:1),x=Math.min(1.2,Math.max(.15,Math.abs(u)));C.set(l,{kind:"streak",x:n.x+s*2,y:(n.top+n.bottom)/2,spreadX:1.5,spreadY:(n.bottom-n.top)/2,rate:(2.5+i*1.5)*Math.min(1.4,Math.max(.25,Math.abs(u)/.6))*(o?.45:1),angle:u>=0?0:Math.PI,cone:.16,speed:[(38+i*8)*x,(58+i*11)*x],life:[.55,.95],size:[1.1,.4],alpha:(a?.2:.17)*(o?.6:1),color:a?"205,225,255":"92,124,176",drag:.5,turbulence:4,fadeIn:.3})})}renderControls(){let C=this.on(),H=(this.attr("fan","preset_modes")??["auto","manual"]).map(l=>l.toLowerCase()),V=[{value:"auto",label:"Auto",icon:S1},{value:"manual",label:"Manual",icon:K5}].filter(l=>H.includes(l.value)),t=this.num("fan","supported_features")??63,r=(t&2)===2,M=(t&4)===4,i=(this.attr("oscillation","options")??[]).filter(l=>/\d/.test(l)),o=this.pending("oscMode",this.st("oscillation")),a=this.night(),n=Number(this.pending("sleep",this.st("sleep_timer"))??0),A=this.st("monitoring")==="on";return d`
      ${V.length>1?d`<aa-segmented
            .options=${V}
            .value=${C?this.auto()?"auto":"manual":""}
            label="Mode"
            @value-changed=${l=>this.setPreset(l.detail.value)}
          ></aa-segmented>`:m}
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
          @value-changed=${l=>this.setSpeed(l.detail.value)}
        ></aa-slider>
      </div>
      ${r?d`<div class="row">
            <div class="row-head"><span>Oscillation</span><span class="val">${this.oscillating()?`${this.span()}\xB0`:"Off"}</span></div>
            <aa-segmented
              .options=${[{value:"off",label:"Off"},...i.map(l=>({value:l,label:l}))]}
              .value=${this.oscillating()?o??"":"off"}
              label="Oscillation"
              @value-changed=${l=>this.setOsc(l.detail.value)}
            ></aa-segmented>
          </div>`:m}
      <div class="chips">
        ${M?d`<button class="chip ${this.back()?"on":""}" @click=${()=>this.toggleDir()}
              title="Front airflow cools you; diffused airflow purifies without a breeze">
              ${g(this.back()?n2:t3)} Airflow
              <span class="state">${this.back()?"Diffused":"Front"}</span>
            </button>`:m}
        ${this.ent("night_mode")?d`<button class="chip ${a?"on":""}" @click=${()=>this.toggle("night_mode","night",a)}>
              ${g(c2)} Night mode <span class="state">${a?"On":"Off"}</span>
            </button>`:m}
        ${this.ent("sleep_timer")?d`<button class="chip ${n>0?"on":""}" @click=${()=>this.cycleSleep(n)} title="Tap to cycle">
              ${g(v2)} Sleep timer
              <span class="state">${n>0?n>=60?`${+(n/60).toFixed(1)} h`:`${n} min`:"Off"}</span>
            </button>`:m}
        ${this.ent("monitoring")?d`<button class="chip ${A?"on":""}" @click=${()=>this.toggle("monitoring","mon",A)}
              title="Keep sensing air quality while the fan is off">
              ${g(o3)} Monitoring <span class="state">${A?"On":"Off"}</span>
            </button>`:m}
      </div>
      ${this.renderFilters()}
    `}renderFilters(){let C=[["hepa","HEPA"],["carbon","Carbon"]].filter(([H])=>this.num(H)!==void 0);return C.length?d`<div class="filters">
      ${C.map(([H,V])=>{let t=this.num(H)??0;return d`<div class="filter" @click=${()=>this.moreInfo(this.eid(H))}>
          <span>${V} filter</span>
          <div class="bar"><i class=${t<=15?"low":""} style="width:${Math.max(2,Math.min(100,t))}%"></i></div>
          <b>${this.fmt(t)}%</b>
        </div>`})}
    </div>`:m}fanId(){return this.eid("fan")}setPreset(C){let H=this.fanId();H&&(this.setPending("preset",C),this.setPending("power",!0),this.call("fan","set_preset_mode",{entity_id:H,preset_mode:C}))}setSpeed(C){let H=this.fanId();if(!H)return;let V=C*10;this.setPending("pct",V),this.setPending("preset","manual"),this.setPending("power",!0),this.call("fan","set_percentage",{entity_id:H,percentage:V})}setOsc(C){let H=this.fanId();if(!H)return;if(C==="off"){this.setPending("osc",!1),this.call("fan","oscillate",{entity_id:H,oscillating:!1});return}this.setPending("osc",!0),this.setPending("oscMode",C);let V=this.eid("oscillation");V?this.call("select","select_option",{entity_id:V,option:C}):this.call("fan","oscillate",{entity_id:H,oscillating:!0})}toggleDir(){let C=this.fanId();if(!C)return;let H=this.back()?"forward":"reverse";this.setPending("dir",H),this.call("fan","set_direction",{entity_id:C,direction:H})}toggle(C,H,V){let t=this.eid(C);t&&(this.setPending(H,V?"off":"on"),this.call("switch",V?"turn_off":"turn_on",{entity_id:t}))}cycleSleep(C){let H=this.eid("sleep_timer");if(!H)return;let V=M7.findIndex(r=>r>C),t=V<0?0:M7[V];this.setPending("sleep",String(t)),this.call("number","set_value",{entity_id:H,value:t})}};w2.styles=[G,H1,O`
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
      .bar {
        height: 6px;
        border-radius: 3px;
        background: var(--aa-surface-strong);
        overflow: hidden;
      }
      .bar > i {
        display: block;
        height: 100%;
        border-radius: 3px;
        background: var(--aa-ok);
      }
      .bar > i.low {
        background: var(--aa-warn);
      }
      .filter b {
        color: var(--aa-fg);
        font-weight: 600;
        text-align: right;
        font-variant-numeric: tabular-nums;
      }
    `];function s5(e,L,C=1){if(!e.length)return d``;let H=300,V=86,t=14,r=16,M=Math.max(...e.map(A=>A.value),.001),i=3,o=(H-i*(e.length-1))/e.length,a=e.filter(A=>!A.partial).reduce((A,l)=>A+l.value,0)/Math.max(1,e.filter(A=>!A.partial).length),n=A=>t+(V-t-r)*(1-A/M);return d`<svg class="chart" viewBox="0 0 ${H} ${V}" preserveAspectRatio="none" role="img" aria-label="Daily usage">
    ${a>0?p`<line x1="0" x2=${H} y1=${n(a)} y2=${n(a)} class="avg" />
          <text x=${H} y=${n(a)-3} class="avg-t" text-anchor="end">avg ${a.toFixed(C)} ${L}</text>`:null}
    ${e.map((A,l)=>{let s=l*(o+i),u=Math.max(1.5,V-r-n(A.value));return p`<g>
        <title>${A.title??`${A.label}: ${A.value.toFixed(C)} ${L}`}</title>
        <rect x=${s} y=${V-r-u} width=${o} height=${u} rx=${Math.min(3,o/3)}
          class=${`bar ${A.highlight?"hl":""} ${A.partial?"partial":""}`} />
        ${e.length<=16||l%2===0?p`<text x=${s+o/2} y=${V-4} class="lbl" text-anchor="middle">${A.label}</text>`:null}
      </g>`})}
  </svg>`}var p5=O`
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
`;var i7=new Map;async function $2(e,L,C,H,V=["change","sum"],t=600*1e3,r){let M=JSON.stringify([L,C.toISOString().slice(0,13),H,V,r]),i=i7.get(M);if(i&&Date.now()-i.at<t)return i.rows;let o=await e.callWS({type:"recorder/statistics_during_period",start_time:C.toISOString(),statistic_ids:L,period:H,types:V,...r?{units:r}:{}});return i7.set(M,{at:Date.now(),rows:o??{}}),o??{}}function $1(e=0){let L=new Date;return L.setHours(0,0,0,0),L.setDate(L.getDate()-e),L}function z1(e,L){let C=[];for(let V=L-1;V>=0;V--)C.push({day:$1(V),value:0});let H=new Map(C.map((V,t)=>[V.day.toDateString(),t]));for(let V of e)for(let t of V){let r=new Date(t.start).toDateString(),M=H.get(r);M!==void 0&&typeof t.change=="number"&&(C[M].value+=t.change)}return C}function _2(e){if(e?.length){for(let L=e.length-1;L>=0;L--)if(typeof e[L].sum=="number")return e[L].sum}}function h4(e,L){let C=new Date(L);return C.setHours(0,0,0,0),e.filter(H=>H.day.getTime()>C.getTime()).reduce((H,V)=>H+V.value,0)}function P2(e){if(!e)return;let L=/^(\d{4})-(\d{2})-(\d{2})/.exec(String(e));if(L)return new Date(Number(L[1]),Number(L[2])-1,Number(L[3]))}function l5(e){let L=$1(0).getTime(),C=new Date(e);return C.setHours(0,0,0,0),Math.max(0,Math.round((L-C.getTime())/864e5))}function T2(e,L,C,H,V=0){let t=P2(H);if(C==null||!t)return e===void 0?void 0:e+V;let r=h4(L,t);if(e===void 0)return C+r+V;let M=C-(e-r);return e+M+V}var S4="(?:_\\d+)?$",g4=e=>new RegExp(`_${e}${S4}`);function k3(e,L){return Object.values(e.entities??{}).filter(C=>C.device_id===L&&e.states[C.entity_id]).map(C=>C.entity_id)}function a1(e,L,C){let H=g4(C);return e.find(V=>V.startsWith(`${L}.`)&&H.test(V))}function w3(e){let L=new Set;for(let C of Object.values(e.entities??{}))C.platform==="ldata"&&C.device_id&&L.add(C.device_id);return[...L].filter(C=>{let H=e.devices?.[C];return!H||H.via_device_id?!1:k3(e,C).some(t=>/_frequency_leg_1(?:_\d+)?$/.test(t)||/_cloud_connected(?:_\d+)?$/.test(t))})}function o7(e,L){let C=e.devices?.[L],H=k3(e,L),V={deviceId:L,name:C?.name_by_user||C?.name||"Panel",powerSource:"none",breakers:[],daily:a1(H,"sensor","daily_consumption"),volts1:a1(H,"sensor","volts_leg_1"),volts2:a1(H,"sensor","volts_leg_2"),freq:a1(H,"sensor","frequency_leg_1"),watts1:a1(H,"sensor","watts_leg_1"),watts2:a1(H,"sensor","watts_leg_2")},t=H.find(r=>r.startsWith("sensor.")&&/_watts(?:_\d+)?$/.test(r)&&!/_leg_\d/.test(r));t&&(V.power=t,V.powerSource="panel");for(let r of Object.values(e.devices??{})){if(r.via_device_id!==L)continue;let M=k3(e,r.id),i=a1(M,"binary_sensor","status"),o=M.find(n=>n.startsWith("sensor.")&&/_watts(?:_\d+)?$/.test(n)),a=r.name_by_user||r.name||"";if(i){let n=e.states[i]?.attributes??{};V.breakers.push({deviceId:r.id,name:a,power:o,daily:a1(M,"sensor","daily_consumption"),status:i,state:a1(M,"sensor","breaker_state"),position:Number(n.position)||void 0,poles:Number(n.poles)||void 0,rating:Number(n.rating)||void 0})}else o&&/grid/i.test(a)&&(V.power=o,V.powerSource="ct",V.gridConsumption=M.find(n=>n.startsWith("sensor.")&&/_consumption(?:_\d+)?$/.test(n)&&!/daily/.test(n)))}return V}function Q1(e,L){let C=new Set;for(let H of Object.values(e.entities??{}))H.platform==="national_grid_us"&&H.device_id&&C.add(H.device_id);return[...C].filter(H=>{let V=e.devices?.[H],t=`${V?.model??""} ${V?.name??""}`.toLowerCase();return!!V&&t.includes(L)&&t.includes("meter")})}function m5(e,L){return e.devices?.[L]?.identifiers?.find(([H])=>H==="national_grid_us")?.[1]}function K1(e,L){return`national_grid_us:${e}_${L}`.toLowerCase()}function v5(e,L){return e.devices?.[L]?.via_device_id??void 0}var x5=[460,300],P3={x:150,y:151},$=128,$3=114;function B2(e,L,C=6){if(e===void 0||!Number.isFinite(e))return" ".repeat(C-1)+"-";let H=Math.abs(e).toFixed(L);H.replace(".","").length>C&&(H=Math.round(Math.abs(e)).toString().slice(-C));let t=H.replace(".","").length;return" ".repeat(Math.max(0,C-t))+H}function _3(e,L,C,H,V){let t=[],r=e,M=0;for(let i of(V+"X9Z2Q7").repeat(6)){let o=i.charCodeAt(0)+M++,a=.35+o%3*.32,n=.3+(o>>2)%3*.28;if(r+a>e+C)break;t.push(p`<rect x=${r.toFixed(2)} y=${L} width=${a.toFixed(2)} height=${H} />`),r+=a+n}return p`<g fill="#202224">${t}</g>`}function y4(e,L){let C=P3.x-60,H=P3.y-66,V=108,t=32,r="#1b1e19",M="rgba(20,24,18,0.07)";return p`
    <!-- raised bezel -->
    <rect x=${C-7} y=${H-6} width=${V+14} height=${t+12} rx="3" fill="#e9e9e5" />
    <rect x=${C-7} y=${H-6} width=${V+14} height=${t+12} rx="3" fill="none" stroke="#9c9e98" stroke-width="0.8" />
    <rect x=${C-5} y=${H+t+3.4} width=${V+10} height="1.6" fill="#000" opacity="0.08" />
    <rect x=${C-1.2} y=${H-1.2} width=${V+2.4} height=${t+2.4} rx="1.2" fill="#7c8077" />
    <rect x=${C} y=${H} width=${V} height=${t} rx="0.8" fill=${`url(#${L}-lcd)`} />
    <!-- item id -->
    ${g1(e.lcdId,C+4,H+4.5,4.2,7.6,{on:r,off:M,weight:.22,slant:.06},.35)}
    <!-- main register -->
    ${g1(e.lcdMain,C+17,H+4.5,9.4,17.5,{on:r,off:M,weight:.2,slant:.07},.3)}
    <text x=${C+92.5} y=${H+21.5} font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="5.6" fill=${r}>${e.lcdUnit}</text>
    <!-- energy-flow (virtual disk) indicator; segments lit per frame -->
    <g class="disk" transform=${`translate(${C+17} ${H+25.2})`}>
      ${Array.from({length:6},(i,o)=>p`<path class="dseg" d=${e.reverse?`M${o*6+4} 0 L${o*6} 1.8 L${o*6+4} 3.6 Z`:`M${o*6} 0 L${o*6+4} 1.8 L${o*6} 3.6 Z`}
        fill=${r} opacity="0.1" />`)}
    </g>
    <text x=${C+58} y=${H+28.6} font-family="Helvetica, Arial, sans-serif" font-size="3.4" font-weight="700" fill=${r} opacity=${e.reverse?1:.12}>REC</text>
    <text x=${C+67} y=${H+28.6} font-family="Helvetica, Arial, sans-serif" font-size="3.4" font-weight="700" fill=${r} opacity=${e.reverse?.12:1}>DEL</text>
    <!-- network signal -->
    <g transform=${`translate(${C+96} ${H+25})`} fill=${r}>
      <rect x="0" y="2.6" width="1.4" height="1.4" /><rect x="2.2" y="1.4" width="1.4" height="2.6" /><rect x="4.4" y="0" width="1.4" height="4" />
    </g>
    <!-- glass glare -->
    <path d=${`M${C} ${H} H${C+V} V${H+9} Q${C+V*.5} ${H+13} ${C} ${H+8} Z`} fill="#fff" opacity="0.13" />`}function a7(e,L){let C=M=>`${L}-${M}`,H=M=>`url(#${C(M)})`,{x:V,y:t}=P3,r="Helvetica, Arial, sans-serif";return d`<svg viewBox="0 0 ${x5[0]} ${x5[1]}" preserveAspectRatio="xMidYMid meet" role="img"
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
        <stop offset="0.7" stop-color="#000" stop-opacity=${e.dark?.55:.28} />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${C("led")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#ff5a3c" stop-opacity="1" />
        <stop offset="1" stop-color="#ff2d1a" stop-opacity="0" />
      </radialGradient>
    </defs>

    <!-- soft drop shadow -->
    <circle cx=${V+6} cy=${t+9} r=${$+14} fill=${H("shadow")} />
    <!-- socket sealing ring -->
    <circle cx=${V} cy=${t} r=${$+7} fill="none" stroke=${H("ring")} stroke-width="9" />
    <circle cx=${V} cy=${t} r=${$+2.4} fill="#2a2d31" />
    <!-- clear cover: side wall seen towards the lower right -->
    <circle cx=${V+4} cy=${t+6} r=${$-1} fill=${H("side")} />
    <!-- face plate -->
    <circle cx=${V} cy=${t} r=${$3+5} fill="#bfc0ba" />
    <circle cx=${V} cy=${t} r=${$3} fill=${H("face")} />
    <circle cx=${V} cy=${t} r=${$3-1} fill="none" stroke="#fff" stroke-opacity="0.6" stroke-width="1" />
    <!-- molded side ribs and mounting notches -->
    ${[-1,1].map(M=>p`<path d=${`M${V+M*96} ${t-50} Q${V+M*106} ${t} ${V+M*96} ${t+50}`} fill="none" stroke="#b9bab4" stroke-width="5" opacity="0.7" />`)}
    ${[[-62,-86],[62,-86],[-64,88],[66,86]].map(([M,i])=>p`<rect x=${V+M-3} y=${t+i-2} width="6" height="4" rx="1" fill="#2b2d30" opacity="0.75" transform=${`rotate(${Math.atan2(i,M)*57.3+90} ${V+M} ${t+i})`} />`)}
    <circle cx=${V-100} cy=${t-44} r="2" fill="#a9aaa4" />
    <circle cx=${V+101} cy=${t-43} r="2" fill="#a9aaa4" />
    <circle cx=${V} cy=${t+111} r="2" fill="#a9aaa4" />
    <g fill="#55585c"><rect x=${V-74} y=${t-84} width="1.3" height="5" /><rect x=${V-71} y=${t-84} width="1.3" height="5" /><rect x=${V-68} y=${t-84} width="1.3" height="5" /></g>

    <!-- nameplate label -->
    <g transform=${`translate(${V-45} ${t-97})`}>
      <rect width="90" height="17" rx="1.5" fill="#d6d7d3" stroke="#8b8d88" stroke-width="0.5" />
      <rect x="2.5" y="2.4" width="34" height="7.4" rx="0.8" fill="#1b1c1e" />
      <text x="19.5" y="8.4" text-anchor="middle" font-family=${r} font-weight="700" font-size="5.6" fill="#f4f4f2">Landis+Gyr</text>
      <text x="40" y="6.6" font-family=${r} font-weight="700" font-size="4" fill="#1b1c1e">REVELO® LTE-M</text>
      <text x="44" y="11.2" font-family=${r} font-size="3.6" fill="#1b1c1e">${e.meterNumber.slice(-8)}</text>
      ${_3(40,12.4,34,3,e.meterNumber)}
      <rect x="77" y="3" width="10" height="8" rx="1.6" fill="none" stroke="#1b1c1e" stroke-width="0.5" />
      <text x="82" y="8.6" text-anchor="middle" font-family=${r} font-weight="700" font-size="3.4" fill="#1b1c1e">Wi‑Fi</text>
      ${[0,1,2,3].map(M=>p`<rect x="3" y=${11.6+M*1.3} width=${M%2?26:31} height="0.5" fill="#3a3c3f" />`)}
    </g>

    ${y4(e,L)}

    <!-- tab slides -->
    ${[-1,1].map(M=>{let i=V+(M<0?-62:6),o=t-4;return p`<g>
        <path d=${`M${i} ${o-2.2} H${i+38} M${i} ${o+2.2} H${i+38}`} stroke="#6b6d6a" stroke-width="1.6" stroke-linecap="round" />
        <circle cx=${M<0?i+2:i+36} cy=${o} r="5.2" fill="#cfd0cb" stroke="#7d7f7b" stroke-width="0.8" />
        <circle cx=${M<0?i+1.4:i+35.4} cy=${o-1} r="2" fill="#fff" opacity="0.5" />
      </g>`})}
    <!-- optical port -->
    <g transform=${`translate(${V+52} ${t-10})`}>
      <rect x="-16" y="-15" width="32" height="30" rx="7" fill=${H("port")} stroke="#7b8188" stroke-width="0.8" />
      <rect x="-11" y="-6" width="22" height="12" rx="6" fill="#2d3034" />
      <rect x="-9" y="-4" width="18" height="8" rx="4" fill="#8e959c" />
      <rect x="-1" y="-4" width="2" height="8" fill="#3a3e43" />
      ${[[-12.5,-11.5],[12.5,-11.5],[-12.5,11.5],[12.5,11.5]].map(([M,i])=>p`<circle cx=${M} cy=${i} r="1.3" fill="#5a6066" />`)}
    </g>
    <!-- test LED and demand-reset button -->
    <g transform=${`translate(${V+84} ${t-18})`}>
      <circle r="6.4" fill="#d9dad5" stroke="#8a8c87" stroke-width="0.8" />
      <circle r="3.2" fill="#3b1a16" />
      <circle class="test-led" r="3.2" fill="#ff3b23" opacity="0" />
      <circle class="test-glow" r="11" fill=${H("led")} opacity="0" />
    </g>
    <circle cx=${V+88} cy=${t+8} r="6.6" fill="#d3d4cf" stroke="#8a8c87" stroke-width="0.8" />
    <circle cx=${V+87} cy=${t+6.6} r="3" fill="#fff" opacity="0.45" />

    <!-- type / rating text and meter id -->
    <g font-family=${r} fill="#1b1c1e">
      <text x=${V-52} y=${t+15} font-size="4.6" font-weight="700">Type E360</text>
      <text x=${V-22} y=${t+15.4} font-size="6.4" font-weight="700" letter-spacing="2.6">REVELO</text>
      <text x=${V+22} y=${t+15.4} font-size="6.4" font-weight="700">®-SD</text>
      <text x=${V-50} y=${t+23.5} font-size="4.6" font-weight="700" textLength="100" lengthAdjust="spacingAndGlyphs">${e.formLine}</text>
      ${_3(V-50,t+26,100,6,e.meterNumber+"A")}
      <text x=${V} y=${t+36} font-size="3.2" text-anchor="middle">*${e.meterNumber.padStart(10,"0")}000*</text>
      <text x=${V} y=${t+47.5} font-size="12" font-weight="700" text-anchor="middle" letter-spacing="0.4">${e.meterNumber}</text>
      <text x=${V} y=${t+56} font-size="5" font-weight="700" text-anchor="middle">Landis+Gyr</text>
      <text x=${V-50} y=${t+58} font-size="3.6">-412</text>
      <text x=${V-50} y=${t+62.5} font-size="3.6">0624</text>
      ${_3(V-34,t+58.5,66,4,e.meterNumber+"B")}
      <text x=${V} y=${t+68} font-size="4.2" text-anchor="middle" letter-spacing="0.6">${e.meterNumber.split("").reverse().join("").slice(0,9).replace(/(\d{3})(?=\d)/g,"$1 ")}</text>
    </g>

    <!-- clear polycarbonate cover -->
    <circle cx=${V} cy=${t} r=${$} fill=${H("cover")} />
    <circle cx=${V} cy=${t} r=${$} fill="none" stroke="#fff" stroke-opacity="0.55" stroke-width="1.4" />
    <circle cx=${V} cy=${t} r=${$-6} fill="none" stroke="#fff" stroke-opacity="0.18" stroke-width="1" />
    <path d=${`M${V-$*.86} ${t-$*.32} A${$} ${$} 0 0 1 ${V+$*.2} ${t-$*.97}
      A${$*.8} ${$*.8} 0 0 0 ${V-$*.86} ${t-$*.32} Z`} fill=${H("glare")} />
    <path d=${`M${V+$*.62} ${t+$*.62} A${$} ${$} 0 0 1 ${V+$*.12} ${t+$*.93}`}
      fill="none" stroke="#fff" stroke-opacity="0.4" stroke-width="2.4" stroke-linecap="round" />
  </svg>`}function T3(e,L,C){let H=e.querySelectorAll(".dseg"),V=Math.floor(L*H.length)%Math.max(1,H.length);H.forEach((t,r)=>t.setAttribute("opacity",r===V?"1":r===(V+H.length-1)%H.length?"0.35":"0.1")),e.querySelector(".test-led")?.setAttribute("opacity",C.toFixed(3)),e.querySelector(".test-glow")?.setAttribute("opacity",(C*.9).toFixed(3))}var t1="1234567890",n7="demo_ng_electric",A7="demo_ng_gas",R2="demo_ng_account",c5="demo_ldata_panel",u5=[["Furnace Blower",1,1,15,420],["Kitchen Fridge",2,1,20,150],["Heat Pump",3,2,40,1850],["Dishwasher",4,1,20,0],["Office",6,1,15,210],["Living Room",8,1,15,95],["Clothes Dryer",9,2,30,0],["Water Heater",10,2,30,0],["Basement Outlets",12,1,20,530]],B3=e=>e.toLowerCase().replace(/[^a-z0-9]+/g,"_");function Z5(e="electric"){let L=I(R2,"National Grid","",`National Grid ${t1}`,{model:null,entry_type:"service",identifiers:[["national_grid_us",t1]]}),C=I(n7,"National Grid","Electric AMI Smart Meter",`Electric Meter ${t1}-100`,{serial_number:"58213907",via_device_id:R2,identifiers:[["national_grid_us",`${t1}_100`]]}),H=I(A7,"National Grid","Gas AMI Smart Meter",`Gas Meter ${t1}-200`,{serial_number:"03017744",via_device_id:R2,identifiers:[["national_grid_us",`${t1}_200`]]}),V=I(c5,"Leviton","DAU","Main Panel",{hw_version:"LDATA"}),t=I("demo_vicare","Viessmann","E3 Vitodens 100 0421","Vitodens 100",{serial_number:"7735400000000000"}),r=[{entity_id:"binary_sensor.vitodens_100_burner",state:"on",attributes:{friendly_name:"Vitodens 100 Burner",device_class:"running"},reg:{device_id:"demo_vicare",platform:"vicare",translation_key:"burner"}},{entity_id:"sensor.vitodens_100_burner_modulation",state:"46",attributes:{friendly_name:"Vitodens 100 Burner modulation",unit_of_measurement:"%",state_class:"measurement"},reg:{device_id:"demo_vicare",platform:"vicare",translation_key:"burner_modulation"}},{entity_id:"binary_sensor.vitodens_100_dhw_charging",state:"off",attributes:{friendly_name:"Vitodens 100 DHW charging",device_class:"running"},reg:{device_id:"demo_vicare",platform:"vicare",translation_key:"domestic_hot_water_charging"}},{entity_id:"sensor.vitodens_100_heating_gas_consumption_today",state:"4.6",attributes:{friendly_name:"Vitodens 100 Heating gas consumption today",unit_of_measurement:"m\xB3",device_class:"gas",state_class:"total_increasing"},reg:{device_id:"demo_vicare",platform:"vicare",translation_key:"gas_consumption_heating_today"}},{entity_id:"sensor.vitodens_100_dhw_gas_consumption_today",state:"0.8",attributes:{friendly_name:"Vitodens 100 DHW gas consumption today",unit_of_measurement:"m\xB3",device_class:"gas",state_class:"total_increasing"},reg:{device_id:"demo_vicare",platform:"vicare",translation_key:"hotwater_gas_consumption_today"}}],M=u5.map(([s,u])=>I(`demo_breaker_${u}`,"Leviton","LB120-ST",s,{via_device_id:c5})),i=(s,u,x)=>{let f=x==="electric"?"kWh":"thm",k=x==="electric"?"742":"78",F=x==="electric"?"213.48":"121.06",D=x==="electric"?"0.2877":"1.5521",B=x==="electric"?"23.9":"2.5";return[{entity_id:`sensor.${u}_last_billing_usage`,state:k,attributes:{unit_of_measurement:f,device_class:"energy",friendly_name:"Last Billing Usage"},reg:{device_id:s,translation_key:"energy_usage"}},{entity_id:`sensor.${u}_last_billing_cost`,state:F,attributes:{unit_of_measurement:"USD",device_class:"monetary",friendly_name:"Last Billing Cost"},reg:{device_id:s,translation_key:"energy_cost"}},{entity_id:`sensor.${u}_avg_cost_per_unit`,state:D,attributes:{unit_of_measurement:`USD/${f}`,friendly_name:"Avg Cost per Unit"},reg:{device_id:s,translation_key:"cost_per_unit"}},{entity_id:`sensor.${u}_last_bill_avg_daily_usage`,state:B,attributes:{unit_of_measurement:f,device_class:"energy",friendly_name:"Last Bill Avg Daily Usage"},reg:{device_id:s,translation_key:"last_bill_avg_daily_usage"}},{entity_id:`binary_sensor.${u}_smart_meter`,state:"on",attributes:{friendly_name:"Smart Meter"},reg:{device_id:s,translation_key:"has_smart_meter",entity_category:"diagnostic"}}]},o=[["watts","0","W","power"],["amps","0","A","current"],["watts_leg_1","0","W","power"],["watts_leg_2","0","W","power"],["volts_leg_1","121.4","V","voltage"],["volts_leg_2","120.9","V","voltage"],["frequency_leg_1","60.00","Hz","frequency"],["frequency_leg_2","60.00","Hz","frequency"],["daily_consumption","14.62","kWh","energy"]].map(([s,u,x,f])=>({entity_id:`sensor.main_panel_${s}`,state:u,attributes:{unit_of_measurement:x,device_class:f,friendly_name:`Main Panel ${s.replace(/_/g," ")}`},reg:{device_id:c5,translation_key:void 0}}));o.push({entity_id:"binary_sensor.main_panel_cloud_connected",state:"on",attributes:{device_class:"connectivity"},reg:{device_id:c5}});for(let[s,u,x,f,k]of u5){let F=B3(s),D=`demo_breaker_${u}`;o.push({entity_id:`binary_sensor.${F}_status`,state:"on",attributes:{friendly_name:`${s} Status`,position:u,poles:x,rating:f,model:"LB120-ST",leg:String(1+Math.floor((u-1)/2)%2)},reg:{device_id:D,entity_category:"diagnostic"}},{entity_id:`sensor.${F}_watts`,state:String(k),attributes:{friendly_name:`${s} Watts`,unit_of_measurement:"W",device_class:"power"},reg:{device_id:D}},{entity_id:`sensor.${F}_daily_consumption`,state:(k/400).toFixed(2),attributes:{friendly_name:`${s} Daily consumption`,unit_of_measurement:"kWh",device_class:"energy"},reg:{device_id:D}})}let a=[{entity_id:`sensor.national_grid_${t1}_current_bill`,state:"334.54",attributes:{unit_of_measurement:"USD",device_class:"monetary",due_date:R3(13),statement_date:R3(-8),status:"UNPAID",total_due:334.54},reg:{device_id:R2,translation_key:"current_bill_amount"}},{entity_id:`sensor.national_grid_${t1}_next_reading_date`,state:R3(21),attributes:{device_class:"date"},reg:{device_id:R2,translation_key:"next_reading_date",entity_category:"diagnostic"}}],A=[{entity_id:"climate.hallway_thermostat",state:"heat",attributes:{friendly_name:"Furnace",hvac_action:"heating",current_temperature:67.5,temperature:69,hvac_modes:["off","heat"]},reg:{device_id:"demo_thermostat",platform:"ecobee"}},...r,...i(n7,`electric_meter_${t1}_100`,"electric"),...i(A7,`gas_meter_${t1}_200`,"gas"),...a,...o].map(s=>({...s,reg:{...s.reg}})),l=0;return{platform:"national_grid_us",device:e==="electric"?C:H,extraDevices:[L,e==="electric"?H:C,V,t,...M],entities:A.map(s=>({...s,reg:{...s.reg,platform:s.reg?.platform??(s.entity_id.includes("main_panel")||u5.some(([u])=>s.entity_id.includes(B3(u)))?"ldata":"national_grid_us")}})),tick(s,u){l+=u;let x=l%65<40;s.set("climate.hallway_thermostat",void 0,{hvac_action:x?"heating":"idle"});let f=l%180>150,k=x||f,F=k?f?78:30+18*Math.sin(l/11)+8:0;if(s.set("binary_sensor.vitodens_100_burner",k?"on":"off"),s.set("binary_sensor.vitodens_100_dhw_charging",f?"on":"off"),s.set("sensor.vitodens_100_burner_modulation",F.toFixed(0)),k){let E=12e4*(F/100)/1037/35.3147/3600*u,R1=f?"sensor.vitodens_100_dhw_gas_consumption_today":"sensor.vitodens_100_heating_gas_consumption_today";s.set(R1,(Number(s.get(R1)?.state??0)+E).toFixed(3))}let D=0,B=0,C1=0;for(let[E,R1,P7,,T7]of u5){let B7=B3(E),q=T7;E==="Heat Pump"&&(q=Math.sin(l/50)>-.2?1700+Math.sin(l/3)*120:0),E==="Kitchen Fridge"&&(q=Math.sin(l/23)>0?145+Math.random()*10:4),E==="Clothes Dryer"&&(q=Math.sin(l/37)>.55?5200+Math.random()*80:0),E==="Dishwasher"&&(q=Math.sin(l/29+1)>.7?1150:2),E==="Furnace Blower"&&(q=380+Math.sin(l/5)*30),E==="Office"&&(q=190+Math.random()*40),s.set(`sensor.${B7}_watts`,q.toFixed(0)),D+=q,P7===2?(B+=q/2,C1+=q/2):Math.floor((R1-1)/2)%2===0?B+=q:C1+=q}s.set("sensor.main_panel_watts",D.toFixed(0)),s.set("sensor.main_panel_watts_leg_1",B.toFixed(0)),s.set("sensor.main_panel_watts_leg_2",C1.toFixed(0)),s.set("sensor.main_panel_amps",(D/240).toFixed(1)),s.set("sensor.main_panel_volts_leg_1",(121.2+Math.sin(l/7)*.4).toFixed(1)),s.set("sensor.main_panel_volts_leg_2",(120.8+Math.cos(l/9)*.4).toFixed(1));let J1=Number(s.get("sensor.main_panel_daily_consumption")?.state??0)+D*u/36e5;s.set("sensor.main_panel_daily_consumption",J1.toFixed(2))},ws(s,u){if(u.type!=="recorder/statistics_during_period")return;let x={},f=new Date(u.start_time).getTime(),k=Math.max(1,Math.round((Date.now()-f)/864e5));for(let F of u.statistic_ids)x[F]=b4(F,f,k);return x}}}function R3(e){return new Date(Date.now()+e*864e5).toISOString().slice(0,10)}function b4(e,L,C){let H=[];if(e.startsWith("sensor.vitodens_100_")){let i=e.includes("dhw"),o=new Date(L);o.setHours(0,0,0,0);let a=0;for(let n=0;n<C+1;n++){let A=new Date(o.getTime()+n*864e5);if(A.getTime()>Date.now())break;let l=Math.sin(A.getDate()*7.13)*4375.5453,s=l-Math.floor(l),u=i?.6+s*.7:4.2+s*7.5;A.toDateString()===new Date().toDateString()&&(u*=(new Date().getHours()+1)/24),a+=u,H.push({start:A.getTime(),end:A.getTime()+864e5,change:u,sum:a})}return H}let V=e.includes("gas"),t=e.includes("interval"),r=t?0:V?4122:45210,M=new Date(L);M.setHours(0,0,0,0);for(let i=0;i<C+1;i++){let o=new Date(M.getTime()+i*864e5),a=Math.floor((Date.now()-o.getTime())/864e5),n=a<2;if(t!==n||V&&n)continue;let A=Math.sin(o.getDate()*12.9898)*43758.5453,l=A-Math.floor(A),s=V?1.6+l*3.4+(o.getDay()%6===0?1:0):17+l*13+(o.getDay()%6===0?5:0);a===0&&(s*=(new Date().getHours()+new Date().getMinutes()/60)/24),r+=s,H.push({start:o.getTime(),end:o.getTime()+864e5,change:s,sum:r})}return H}var F3=()=>!1,_1=["national_grid_us"],F2=class extends N{constructor(){super(...arguments);this.primaryRole="usage_bill";this.viewBox=x5;this.defaultName="Electric Meter";this.roleSpecs={usage_bill:{domains:["sensor"],keys:["energy_usage"],platforms:_1},cost_bill:{domains:["sensor"],keys:["energy_cost"],platforms:_1},rate:{domains:["sensor"],keys:["cost_per_unit"],platforms:_1},avg_daily:{domains:["sensor"],keys:["last_bill_avg_daily_usage"],platforms:_1},smart:{domains:["binary_sensor"],keys:["has_smart_meter"],platforms:_1},bill_amount:{domains:["sensor"],keys:["current_bill_amount"],platforms:_1},next_read:{domains:["sensor"],keys:["next_reading_date"],platforms:_1},power:{domains:["sensor"],filter:F3},daily:{domains:["sensor"],filter:F3},reading:{domains:["sensor"],filter:F3}};this.statsAt=0;this.statsKey="";this.wh=0;this.pulseAt=0}static getConfigElement(){return document.createElement("revelo-meter-card-editor")}static getStubConfig(C){return C?.entities&&(Q1(C,"electric").length||w3(C).length)?{}:{demo:!0}}getCardSize(){return 9}demoFixture(){return Z5("electric")}hasPower(){return!1}defaultDevice(C){return Q1(C,"electric")[0]}extraCandidates(C){let H=this.deviceId?v5(C,this.deviceId):void 0;return H?i1(C,H):[]}afterResolve(C){let H=this._config?.panel??w3(C)[0];this.panel=H?o7(C,H):void 0}isFound(){return!!(this.eid("usage_bill")||this.powerId()||this.eid("reading"))}extraWatched(){let C=this.panel;if(!C)return[];let H=[C.power,C.daily,C.volts1,C.volts2,C.freq,C.watts1,C.watts2,C.gridConsumption];for(let V of C.breakers)H.push(V.power);return H.filter(V=>!!V)}powerId(){return this.eid("power")??this.panel?.power}watts(C){if(!C)return;let H=this.h?.states[C];if(!H)return;let V=parseFloat(H.state);if(Number.isFinite(V))return H.attributes.unit_of_measurement==="kW"?V*1e3:V}val(C){if(!C)return;let H=parseFloat(this.h?.states[C]?.state??"");return Number.isFinite(H)?H:void 0}livePower(){return this.watts(this.powerId())}todayKwh(){return this.val(this.eid("daily")??this.panel?.daily)??this.usage?.days.at(-1)?.value}volts(){let C=this.val(this.panel?.volts1),H=this.val(this.panel?.volts2);return C!==void 0&&H!==void 0?C+H:C}liveDays(){let C=[...this.usage?.days??[]],H=this.val(this.eid("daily")??this.panel?.daily),V=C.findIndex(t=>t.day.toDateString()===new Date().toDateString());return H!==void 0&&V>=0&&this.usage?.source==="panel"&&(C[V]={...C[V],value:H}),C}register(){let C=this._config?.reading_offset??0,H=this.val(this.eid("reading"));if(H!==void 0)return H+C;let V=this._config?.meter_reading,t=this._config?.meter_reading_date,r=this.liveDays(),M=this.val(this.panel?.gridConsumption);return M!==void 0?T2(M,r,V,t,C):T2(this.usage?.register,r,V,t,C)}rate(){return this.num("rate")}money(C,H=2){if(C===void 0)return"\u2014";let V=this.h?.config.currency??"USD";try{return new Intl.NumberFormat(this.h?.locale?.language,{style:"currency",currency:V,maximumFractionDigits:H}).format(C)}catch{return`$${C.toFixed(H)}`}}willUpdate(C){super.willUpdate(C),this.maybeFetchStats()}async maybeFetchStats(){let C=this.h;if(!C)return;let H=P2(this._config?.meter_reading_date),V=Math.min(400,Math.max(this._config?.history_days??14,H?l5(H)+2:0,2)),t=this.deviceId?m5(C,this.deviceId):void 0,r=t?[K1(t,"electric_hourly_usage"),K1(t,"electric_interval_usage")]:[],M=this.panel?.daily,i=`${r.join()}|${M}|${V}`;if(!(i===this.statsKey&&Date.now()-this.statsAt<600*1e3)){this.statsKey=i,this.statsAt=Date.now();try{if(r.length){let o=await $2(C,r,$1(V-1),"day",["change","sum"]),a=r.map(n=>o[n]??[]);if(a.some(n=>n.length)){let n=(_2(a[0])??0)+(_2(a[1])??0);this.usage={days:z1(a,V),register:n||void 0,source:"National Grid"},this.requestUpdate();return}}if(M){let o=await $2(C,[M],$1(V-1),"day",["change"]);this.usage={days:z1([o[M]??[]],V),source:"panel"},this.requestUpdate()}}catch(o){console.debug("[animated-appliances] statistics unavailable",o)}}}isOn(){return(this.livePower()??0)>0}statusText(){let C=this.livePower(),H=this.todayKwh(),V=[];return C!==void 0&&V.push(C<0?`Exporting ${this.fmt(-C/1e3,2)} kW`:`Using ${this.fmt(C/1e3,2)} kW now`),H!==void 0&&V.push(`${this.fmt(H,1)} kWh today`),V.length?V.join(" \xB7 "):this.usage?`Usage via ${this.usage.source}`:"Waiting for data"}stats(){let C=[],H=this.todayKwh(),V=this.rate();H!==void 0&&C.push({key:"today",icon:J5,label:"Today",value:this.fmt(H,1),unit:"kWh",sub:V!==void 0?`\u2248 ${this.money(H*V)}`:void 0,entity:this.eid("daily")??this.panel?.daily});let t=this.ent("bill_amount");if(t){let M=t.attributes.due_date?new Date(`${t.attributes.due_date}T12:00:00`):void 0;C.push({key:"bill",icon:d2,label:"Current bill",value:this.money(this.num("bill_amount"),0),sub:M?`${t.attributes.status==="PAID"?"Paid":"Due"} ${M.toLocaleDateString(void 0,{month:"short",day:"numeric"})}`:void 0,entity:t.entity_id})}this.ent("usage_bill")&&C.push({key:"last",icon:A2,label:"Last bill",value:this.fmt(this.num("usage_bill")),unit:"kWh",sub:this.ent("cost_bill")?this.money(this.num("cost_bill")):void 0,entity:this.eid("usage_bill")}),V!==void 0&&C.push({key:"rate",icon:s2,label:"Rate",value:`${this.fmt(V*100,1)}\xA2`,unit:"/kWh",entity:this.eid("rate")});let r=this.volts();return r!==void 0&&C.length<4&&C.push({key:"v",icon:r3,label:"Service",value:this.fmt(r,0),unit:"V",sub:this.panel?.freq?`${this.fmt(this.val(this.panel.freq),2)} Hz`:void 0}),C}lcdScreens(){let C=[],H=this.register();H!==void 0&&C.push({id:"01",main:B2(Math.floor(H),0),unit:"kWh"});let V=this.livePower();V!==void 0&&C.push({id:"02",main:B2(Math.abs(V)/1e3,3),unit:"kW"});let t=this.volts();t!==void 0&&C.push({id:"03",main:B2(t,1),unit:"V"});let r=this.val(this.panel?.freq);return r!==void 0&&C.push({id:"04",main:B2(r,2),unit:"Hz"}),C.length||C.push({id:"88",main:"888888",unit:""}),C}view(){let C=this.lcdScreens(),H=C[Math.floor(Date.now()/5e3)%C.length],V=this.deviceId?this.h?.devices?.[this.deviceId]?.serial_number:void 0;return{lcdMain:H.main,lcdId:H.id,lcdUnit:H.unit,reverse:(this.livePower()??0)<0,meterNumber:(V??"00000000").replace(/\D/g,"").slice(-8).padStart(8,"0"),formLine:"CL200 FORM 2S 240V 3W 60Hz TA=30 Kh 1.0 Kt 1",dark:this.dark}}renderStage(){return a7(this.view(),this.uid)}renderOverlay(){let C=this.livePower(),H=this.watts(this.panel?.watts1),V=this.watts(this.panel?.watts2),t=(H??0)+(V??0);return d`<div class="hero right" style="top:24%;max-width:34%">
      <div class="big">${C!==void 0?this.fmt(Math.abs(C)/1e3,2):"\u2014"}<span class="u">kW</span></div>
      <div class="cap">${C!==void 0&&C<0?"Exporting now":"Live demand"}</div>
      ${H!==void 0&&V!==void 0&&t>0?d`<div class="cap2">L1 ${this.fmt(H/1e3,2)} · L2 ${this.fmt(V/1e3,2)}</div>
            <div class="legs" style="width:120px" title="Leg balance">
              <div class="l" style="flex-grow:${H}"></div><div class="l l2" style="flex-grow:${V}"></div>
            </div>`:m}
    </div>`}wantsAnimation(){return Math.abs(this.livePower()??0)>.5}onFrame(C,H){let V=this._config?.kh??1,t=Math.abs(this.livePower()??0);for(this.wh+=t*C/3600;this.wh>=V;)this.wh-=V,this.pulseAt=H;let r=Math.max(0,1-(H-this.pulseAt)/110);T3(this.renderRoot,this.wh/V,r)}updated(C){super.updated(C),T3(this.renderRoot,this.wh/(this._config?.kh??1),0)}connectedCallback(){super.connectedCallback(),this.lcdTimer??=setInterval(()=>this._visible&&this.bump(),5e3)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.lcdTimer),this.lcdTimer=void 0}renderControls(){return d`${this.renderCircuits()}${this.renderHistory()}`}renderCircuits(){let C=this._config?.circuits??6,H=this.panel;if(!H||!C)return m;let V=H.breakers.map(M=>({b:M,w:this.watts(M.power)??0})).filter(M=>M.b.power).sort((M,i)=>Math.abs(i.w)-Math.abs(M.w)).slice(0,C);if(!V.length)return m;let t=Math.max(...V.map(M=>Math.abs(M.w)),1),r=this.volts();return d`<div>
      <div class="section-title">
        <span>Circuits now</span>
        <span class="aside">${H.name}${r!==void 0?` \xB7 ${this.fmt(r,0)} V`:""}</span>
      </div>
      <div class="circuits">
        ${V.map(({b:M,w:i})=>d`<div class="circuit" @click=${()=>this.moreInfo(M.power)} title=${M.name}>
            <span class="n">${M.name}${M.position?d`<small>#${M.position}${M.poles===2?`/${M.position+2}`:""}</small>`:m}</span>
            <div class="track"><i style="width:${(Math.abs(i)/t*100).toFixed(1)}%"></i></div>
            <span class="w">${Math.abs(i)>=1e3?`${this.fmt(i/1e3,2)} kW`:`${this.fmt(i)} W`}</span>
          </div>`)}
      </div>
    </div>`}renderHistory(){let C=this._config?.history_days??14;if(!C||!this.usage?.days.length)return m;let H=new Date().toDateString(),V=this.val(this.eid("daily")??this.panel?.daily),t=this.usage.days.slice(-C).map(r=>{let M=r.day.toDateString()===H,i=M&&V!==void 0?V:r.value;return{label:r.day.toLocaleDateString(void 0,{weekday:"narrow"}),value:i,highlight:M,partial:M,title:`${r.day.toLocaleDateString(void 0,{weekday:"short",month:"short",day:"numeric"})}: ${i.toFixed(1)} kWh`}});return d`<div>
      <div class="section-title"><span>Last ${C} days</span><span class="aside">kWh · ${this.usage.source}</span></div>
      ${s5(t,"kWh")}
    </div>`}};F2.styles=[G,H1,p5,O`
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
    `];var d7={w:2214,h:1652},f5=[460,340],D3=.19,O4=160-1120*D3,k4=325-1600*D3,l7=612,r1=33,m7=[990,1065,1140,1213],w4=[1e5,1e4,1e3,100],v7=[!1,!0,!1,!0],x7=(e,L)=>(v7[L]?1:-1)*(e/w4[L]%10)*36,m1={half:{x:968,y:708},two:{x:1050,y:708}},P1=30,W="Helvetica, Arial, sans-serif";function $4(e,L,C,H,V,t){let r=[];for(let i=0;i<10;i++){let o=((V?i:-i)*36-90)*(Math.PI/180),a=L+Math.cos(o)*(r1-9.5),n=C+Math.sin(o)*(r1-9.5);r.push(p`<text x=${a.toFixed(1)} y=${(n+4).toFixed(1)} font-size="11" text-anchor="middle" fill="#2a2d30" font-family=${W}>${i}</text>`),r.push(p`<line x1=${(L+Math.cos(o)*(r1-3.5)).toFixed(1)} y1=${(C+Math.sin(o)*(r1-3.5)).toFixed(1)}
      x2=${(L+Math.cos(o)*r1).toFixed(1)} y2=${(C+Math.sin(o)*r1).toFixed(1)} stroke="#2a2d30" stroke-width="1.4" />`)}let M=H===void 0?0:x7(H,e);return p`<g>
    <circle cx=${L} cy=${C} r=${r1} fill="none" stroke="#2a2d30" stroke-opacity="0.45" stroke-width="1.6" />
    ${r}
    <g class=${`hand-d${e}`} transform=${`rotate(${M.toFixed(2)} ${L} ${C})`}>
      <path d=${`M${L-4} ${C+7} L${L-1.2} ${C-r1+7} L${L+1.2} ${C-r1+7} L${L+4} ${C+7} Z`} fill="#111315" />
    </g>
    <circle cx=${L} cy=${C} r="6.5" fill="#111315" />
    <text x=${L} y=${C-r1-8} font-size="11.5" text-anchor="middle" fill="#2a2d30" font-family=${W} letter-spacing="0.3">${t}</text>
  </g>`}function s7(e,L,C,H){let V=[];for(let t=0;t<20;t++){let r=(t*18-90)*(Math.PI/180),M=t%5===0;V.push(p`<line x1=${(e+Math.cos(r)*(P1-(M?9:5))).toFixed(1)} y1=${(L+Math.sin(r)*(P1-(M?9:5))).toFixed(1)}
      x2=${(e+Math.cos(r)*P1).toFixed(1)} y2=${(L+Math.sin(r)*P1).toFixed(1)} stroke="#2a2d30" stroke-width="1.3" />`)}return p`<g>
    <circle cx=${e} cy=${L} r=${P1} fill="none" stroke="#2a2d30" stroke-opacity="0.5" stroke-width="1.4" />
    ${V}
    <g class=${C} transform=${`rotate(0 ${e} ${L})`}>
      <path d=${`M${e-3.4} ${L+6} L${e} ${L-P1+6} L${e+3.4} ${L+6} Z`} fill="#111315" />
    </g>
    <circle cx=${e} cy=${L} r="5" fill="#111315" />
    <text x=${e} y=${L+P1+14} font-size="10" text-anchor="middle" fill="#2a2d30" font-family=${W}>${H}</text>
  </g>`}function T1(e,L,C=15){return p`<g>
    <circle cx=${e} cy=${L} r=${C} fill="#2f3638" />
    <circle cx=${e-C*.25} cy=${L-C*.25} r=${C*.8} fill="#4a5457" />
    <path d=${`M${e-C*.55} ${L} H${e+C*.55} M${e} ${L-C*.55} V${L+C*.55}`} stroke="#1c2122" stroke-width=${C*.22} stroke-linecap="round" />
  </g>`}function p7(e,L){let C=H=>`url(#${L}-${H})`;return p`<g>
    <!-- service pipe and swivel nut -->
    <rect x=${e-42} y="-220" width="84" height="370" fill=${C("pipe")} />
    <rect x=${e-42} y="-40" width="84" height="10" fill="#000" opacity="0.25" />
    <path d=${`M${e-70} 150 H${e+70} L${e+80} 180 L${e+70} 210 H${e-70} L${e-80} 180 Z`} fill=${C("nut")} stroke="#4c5357" stroke-width="2" />
    <path d=${`M${e-28} 150 V210 M${e+28} 150 V210`} stroke="#ffffff" stroke-opacity="0.35" stroke-width="3" />
    <!-- threaded spud on top of the hub boss -->
    <rect x=${e-54} y="210" width="108" height="36" fill=${C("nut")} />
    ${[0,1,2].map(H=>p`<rect x=${e-54} y=${216+H*9} width="108" height="3" fill="#000" opacity="0.18" />`)}
    <!-- hub boss, cast as part of the top cover's side lobe -->
    <path d=${`M${e-88} 252 H${e+88} V320 H${e-88} Z`} fill=${C("paintH")} />
    <ellipse cx=${e} cy="252" rx="88" ry="11" fill="#86939a" />
    <ellipse cx=${e} cy="250" rx="56" ry="7" fill="#000" opacity="0.2" />
  </g>`}function c7(e,L){let C=a=>`${L}-${a}`,H=a=>`url(#${C(a)})`,V=e.cubicFeet,t=["1,000,000","100,000","10,000","1,000"],r=`M780 800 Q728 800 718 852 C700 950 690 1150 692 1300 C694 1450 722 1562 832 1594
    H1410 C1522 1562 1548 1450 1550 1300 C1552 1150 1542 950 1524 852 Q1512 800 1462 800 Z`,M=`M770 788 Q714 788 704 846 C684 950 674 1150 676 1302 C678 1462 708 1578 828 1610
    H1414 C1536 1578 1564 1462 1566 1302 C1568 1150 1558 950 1538 846 Q1526 788 1472 788 Z`,i="M776 490 V372 Q776 296 852 296 H1414 Q1490 296 1490 372 V490 Z",o=p`
    <ellipse cx="1120" cy="1618" rx="560" ry="40" fill=${H("shadow")} />
    ${p7(848,L)} ${p7(1392,L)}

    <!-- top cover: three rounded lobes split by two shallow grooves -->
    <path d=${i} fill=${H("paintH")} />
    <path d=${i} fill=${H("paintV")} />
    <path d=${i} fill=${H("lobes")} />
    <path d="M938 316 Q946 306 954 316 V488 H938 Z" fill="#000" opacity="0.22" />
    <path d="M1284 316 Q1292 306 1300 316 V488 H1284 Z" fill="#000" opacity="0.22" />
    <path d="M956 318 V486 M1302 318 V486" stroke="#fff" stroke-opacity="0.18" stroke-width="4" />
    <path d="M820 308 Q846 298 900 300 M990 300 H1250 M1338 300 Q1390 298 1440 308" stroke="#fff" stroke-opacity="0.4" stroke-width="5" stroke-linecap="round" />

    <!-- flange where the top cover bolts to the case -->
    <rect x="742" y="470" width="756" height="36" rx="8" fill=${H("paintH")} />
    <path d="M748 474 H1492" stroke="#fff" stroke-opacity="0.25" stroke-width="3" />
    <path d="M748 504 H1492" stroke="#000" stroke-opacity="0.3" stroke-width="3" />
    ${T1(975,462,12)} ${T1(1278,462,12)}

    <!-- waist holding the index -->
    <path d="M772 506 H1478 V800 H772 Z" fill=${H("paintH")} />
    <path d="M772 506 H1478 V800 H772 Z" fill="#000" opacity="0.08" />
    <path d="M820 540 H886 V760 H820 Q808 650 820 540 Z" fill="#000" opacity="0.12" />
    <path d="M1314 540 H1380 Q1392 650 1380 760 H1314 Z" fill="#000" opacity="0.12" />

    <!-- case lip and front cover -->
    <path d=${M} fill="#3b4447" />
    <path d=${r} fill=${H("paintH")} />
    <path d=${r} fill=${H("paintV")} />
    <path d=${r} fill=${H("gloss")} />
    ${[[930,802],[1310,802],[722,1016],[1517,1016],[702,1380],[1532,1380],[936,1556],[1302,1556]].map(([a,n])=>T1(a,n))}

    <!-- raised badge with the nameplate -->
    <rect x="815" y="885" width="312" height="338" rx="26" fill="#fff" opacity="0.06" />
    <rect x="815" y="885" width="312" height="338" rx="26" fill="none" stroke="#000" stroke-opacity="0.25" stroke-width="3" />
    <path d="M840 888 H1100" stroke="#fff" stroke-opacity="0.2" stroke-width="3" />
    <circle cx="848" cy="1128" r="5" fill="#1d2224" /><circle cx="1100" cy="1128" r="5" fill="#1d2224" />
    <g>
      <rect x="830" y="904" width="286" height="146" rx="10" fill="#c4cac9" />
      <path d="M840 904 H1106 Q1116 904 1116 914 V986 H830 V914 Q830 904 840 904 Z" fill="#203f8c" />
      <text x="846" y="944" font-family=${W} font-weight="800" font-size="30" fill="#f2f5fa">AC-250</text>
      <text x="972" y="944" font-family=${W} font-weight="800" font-size="25" fill="#f2f5fa">MAOP 5 PSI</text>
      <text x="972" y="964" font-family=${W} font-weight="700" font-size="11" fill="#dfe6f2">250 C.F.H. @ 1/2" DIFF.</text>
      <text x="972" y="980" font-family=${W} font-weight="700" font-size="11" fill="#dfe6f2">ANSI CLASS 250</text>
      <text x="846" y="976" font-family=${W} font-weight="700" font-size="13" fill="#dfe6f2">American Meter</text>
      <circle cx="846" cy="1002" r="6" fill="#8d9493" /><circle cx="1100" cy="1002" r="6" fill="#8d9493" />
      <text x="973" y="1036" text-anchor="middle" font-family=${W} font-weight="700" font-size="34" letter-spacing="3"
        fill="#aab1b0" stroke="#7f8786" stroke-width="0.8">${e.serial}</text>
    </g>

    <!-- index: chrome frame, dial face and clear cover -->
    ${e.ert?p`<g>
          <rect x="866" y="494" width="468" height="300" rx="26" fill="#40474c" />
          <rect x="866" y="494" width="468" height="300" rx="26" fill="none" stroke="#5f686e" stroke-width="3" />
          <rect x="1010" y="772" width="180" height="18" rx="3" fill="#eceeed" />
          <text x="1018" y="786" font-family=${W} font-weight="800" font-size="13" fill="#1d2023">ERT</text>
          <g fill="#1d2023">${Array.from({length:26},(a,n)=>p`<rect x=${1052+n*5} y="775" width=${n%3?2:3} height="12" />`)}</g>
        </g>`:null}
    <rect x="885" y="510" width="430" height="262" rx="16" fill=${H("chrome")} />
    <rect x="885" y="510" width="430" height="262" rx="16" fill="none" stroke="#6e7472" stroke-width="2" />
    <rect x="905" y="530" width="395" height="222" rx="6" fill="#e3e8e7" />
    <text x="924" y="552" font-family=${W} font-size="10" fill="#555b5a">8424</text>
    <text x="1288" y="552" text-anchor="end" font-family=${W} font-size="10" fill="#555b5a">CU FT PER REV</text>
    ${m7.map((a,n)=>$4(n,a,l7,V,v7[n],t[n]))}
    ${s7(m1.half.x,m1.half.y,"hand-half","\xBD CU FT")}
    ${s7(m1.two.x,m1.two.y,"hand-two","2 CU FT")}
    <text x="1182" y="702" text-anchor="middle" font-family=${W} font-size="27" fill="#3a3f42">CUBIC</text>
    <text x="1182" y="731" text-anchor="middle" font-family=${W} font-size="27" fill="#3a3f42">FEET</text>
    ${T1(927,690,8)} ${T1(1285,690,8)}
    <rect x="905" y="530" width="395" height="222" rx="6" fill=${H("glass")} />
    <rect x="890" y="514" width="420" height="254" rx="14" fill="none" stroke="#ffffff" stroke-opacity="0.55" stroke-width="3" />

    <!-- tamper seals -->
    <circle cx="845" cy="695" r="23" fill="#b3261e" /><circle cx="838" cy="688" r="9" fill="#ff8a80" opacity="0.55" />
    <circle cx="1355" cy="576" r="23" fill="#b3261e" /><circle cx="1348" cy="569" r="9" fill="#ff8a80" opacity="0.55" />
    ${T1(845,585,10)} ${T1(1355,690,10)}
  `;return d`<svg viewBox=${e.trace?`0 0 ${d7.w} ${d7.h}`:`0 0 ${f5[0]} ${f5[1]}`}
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
        <stop offset="0" stop-color="#000" stop-opacity=${e.dark?.6:.3} />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
    </defs>
    ${e.trace?o:p`<g transform=${`translate(${O4} ${k4}) scale(${D3})`}>${o}</g>`}
  </svg>`}function E3(e,L,C=1){for(let H=0;H<4;H++){let V=e.querySelector(`.hand-d${H}`);V&&(V.setAttribute("transform",`rotate(${x7(L,H).toFixed(2)} ${m7[H]} ${l7})`),V.setAttribute("opacity",C.toFixed(3)))}}function N3(e,L,C){e.querySelector(".hand-half")?.setAttribute("transform",`rotate(${L.toFixed(2)} ${m1.half.x} ${m1.half.y})`),e.querySelector(".hand-two")?.setAttribute("transform",`rotate(${C.toFixed(2)} ${m1.two.x} ${m1.two.y})`)}var _4=6e4,q1=280,D2=["national_grid_us"],j1=["vicare"],u7=()=>!1,P4=29.3071,Z7=35.3147,E2=class extends N{constructor(){super(...arguments);this.primaryRole="usage_bill";this.viewBox=f5;this.defaultName="Gas Meter";this.roleSpecs={usage_bill:{domains:["sensor"],keys:["energy_usage"],platforms:D2},cost_bill:{domains:["sensor"],keys:["energy_cost"],platforms:D2},rate:{domains:["sensor"],keys:["cost_per_unit"],platforms:D2},avg_daily:{domains:["sensor"],keys:["last_bill_avg_daily_usage"],platforms:D2},bill_amount:{domains:["sensor"],keys:["current_bill_amount"],platforms:D2},reading:{domains:["sensor"],filter:u7},flow:{domains:["sensor"],filter:u7},burner:{domains:["binary_sensor"],keys:["burner"],platforms:j1},modulation:{domains:["sensor"],keys:["burner_modulation"],platforms:j1},dhw_charging:{domains:["binary_sensor"],keys:["domestic_hot_water_charging"],platforms:j1},gas_total_today:{domains:["sensor"],keys:["gas_consumption_total_today"],platforms:j1},gas_heating_today:{domains:["sensor"],keys:["gas_summary_consumption_heating_currentday","gas_consumption_heating_today"],platforms:j1},gas_dhw_today:{domains:["sensor"],keys:["hotwater_gas_summary_consumption_heating_currentday","hotwater_gas_consumption_today"],platforms:j1}};this.statsKey="";this.statsAt=0;this.halfDeg=0;this.twoDeg=0;this.baseAt=0;this.replayDue=!1;this.replayedOnce=!1;this.replayLabel=""}static getConfigElement(){return document.createElement("ac250-gas-meter-card-editor")}static getStubConfig(C){return C?.entities&&(Q1(C,"gas").length||f7(C).length)?{}:{demo:!0}}getCardSize(){return 8}demoFixture(){return Z5("gas")}hasPower(){return!1}defaultDevice(C){return Q1(C,"gas")[0]}extraCandidates(C){let H=[],V=this.deviceId?v5(C,this.deviceId):void 0;V&&H.push(...i1(C,V));let t=this._config?.boiler??f7(C)[0];return t&&t!==this.deviceId&&H.push(...i1(C,t)),H}isFound(){return!!(this.eid("usage_bill")||this.eid("reading")||this.eid("burner")||this.todayEntities().length||this.days)}extraWatched(){return this._config?.burners??[]}factor(){return this._config?.therm_factor??1.037}toTherms(C,H){let V=String(H??"").toLowerCase();return V.includes("kwh")?C/P4:V.includes("m\xB3")||V.includes("m3")?C*Z7/100*this.factor():V.includes("ccf")?C*this.factor():V.includes("ft")?C/100*this.factor():C}todayEntities(){let C=this.ent("gas_total_today");return C?[C]:[this.ent("gas_heating_today"),this.ent("gas_dhw_today")].filter(H=>!!H)}boilerToday(){let C=this.todayEntities().filter(t=>Number.isFinite(parseFloat(t.state)));if(!C.length)return;let H=String(C[0].attributes.unit_of_measurement??"m\xB3"),V=C.reduce((t,r)=>t+parseFloat(r.state),0);return{therms:C.reduce((t,r)=>t+this.toTherms(parseFloat(r.state),r.attributes.unit_of_measurement),0),native:V,unit:H}}cubicFeet(){let C=this.ent("reading"),H=this._config?.reading_offset??0;if(C){let i=parseFloat(C.state);return Number.isFinite(i)?(this.toTherms(i,C.attributes.unit_of_measurement)/this.factor()+H)*100:void 0}let V=this.liveDays(),t=V.map(i=>({day:i.day,value:i.value/this.factor()})),r;if(this.ngTherms!==void 0){let i=V.filter(o=>this.ngLastDay&&o.day>this.ngLastDay&&o.source==="vicare").reduce((o,a)=>o+a.value,0);r=(this.ngTherms+i)/this.factor()}let M=T2(r,t,this._config?.meter_reading,this._config?.meter_reading_date,H);return M===void 0?void 0:M*100}burning(){let C=this.h;return C?(this._config?.burners??[]).map(H=>C.states[H]).filter(H=>{if(!H)return!1;let V=H.entity_id.split(".")[0];return V==="climate"?["heating","preheating"].includes(String(H.attributes.hvac_action)):V==="water_heater"?/heat/.test(String(H.attributes.current_operation??H.state)):H.state==="on"||H.state==="heating"}):[]}flow(){let C=this.ent("flow");if(C){let V=parseFloat(C.state);if(Number.isFinite(V)){let t=String(C.attributes.unit_of_measurement??"").toLowerCase();return{cfh:t.includes("m\xB3")||t.includes("m3")?V*Z7:V,source:"sensor"}}}if(this.ent("burner")){let V=this.isTrue("burner"),t=this.num("modulation"),r=(this._config?.boiler_input??12e4)/(this.factor()*1e3);return{cfh:V?r*(t!==void 0?Math.max(t,8)/100:.6):0,source:"boiler",modulation:V?t:0}}if(this._config?.burners?.length)return{cfh:this.burning().length*(this._config.burner_cfh??60),source:"burner"};let H=this.lastCompleteDay();return H?{cfh:H.value/this.factor()*100/24,source:"average"}:{cfh:0,source:"none"}}lastCompleteDay(){let C=new Date().toDateString();return(this.days??[]).filter(H=>H.source!=="none"&&H.day.toDateString()!==C).at(-1)}money(C){if(C===void 0)return"\u2014";try{return new Intl.NumberFormat(this.h?.locale?.language,{style:"currency",currency:this.h?.config.currency??"USD"}).format(C)}catch{return`$${C.toFixed(2)}`}}willUpdate(C){super.willUpdate(C),this.maybeFetch()}async maybeFetch(){let C=this.h;if(!C)return;let H=this.deviceId?m5(C,this.deviceId):void 0,V=H?[K1(H,"gas_hourly_usage"),K1(H,"gas_billed_usage")]:[],t=this.todayEntities().map(o=>o.entity_id);if(!V.length&&!t.length)return;let r=P2(this._config?.meter_reading_date),M=Math.min(400,Math.max(this._config?.history_days??14,r?l5(r)+2:0,3)),i=`${V.join()}|${t.join()}|${M}`;if(!(i===this.statsKey&&Date.now()-this.statsAt<900*1e3)){this.statsKey=i,this.statsAt=Date.now();try{let o=await $2(C,[...V,...t],$1(M-1),"day",["change","sum"]),a=V.length?o[V[0]]?.length?o[V[0]]:o[V[1]]??[]:[],n=z1([a],M),A=new Set(a.map(x=>new Date(x.start).toDateString())),l=t.map(x=>{let f=C.states[x]?.attributes.unit_of_measurement;return z1([o[x]??[]],M).map(k=>({day:k.day,value:this.toTherms(k.value,f)}))}),s=new Set(t.flatMap(x=>(o[x]??[]).map(f=>new Date(f.start).toDateString())));this.days=n.map((x,f)=>{let k=x.day.toDateString();return A.has(k)?{day:x.day,value:x.value,source:"ng"}:s.has(k)?{day:x.day,value:l.reduce((F,D)=>F+D[f].value,0),source:"vicare"}:{day:x.day,value:0,source:"none"}}),this.ngTherms=_2(a);let u=a.at(-1);this.ngLastDay=u?T4(new Date(u.start)):void 0,this.requestUpdate()}catch(o){console.debug("[animated-appliances] gas statistics unavailable",o)}}}liveDays(){let C=[...this.days??[]],H=this.boilerToday(),V=new Date().toDateString(),t=C.findIndex(r=>r.day.toDateString()===V);return H&&t>=0&&C[t].source!=="ng"&&(C[t]={...C[t],value:H.therms,source:"vicare"}),C}isOn(){let C=this.flow();return C.cfh>0&&C.source!=="average"}statusText(){let C=this.flow();if(C.source==="boiler")return C.cfh?`${this.isTrue("dhw_charging")?"Heating water":"Heating"} \xB7 burner ${C.modulation!==void 0?`${this.fmt(C.modulation)}%`:"on"}`:"Boiler idle";if(C.source==="burner"||C.source==="sensor")return C.cfh>0?`Gas flowing \xB7 ~${this.fmt(C.cfh)} ft\xB3/h`:"No burners running";let H=this.lastCompleteDay();return H?`${this.fmt(H.value,1)} thm on ${H.day.toLocaleDateString(void 0,{weekday:"long"})}`:this.ent("usage_bill")?"Billing data from National Grid":"Waiting for data"}stats(){let C=[],H=this.num("rate"),V=this.boilerToday();if(V){let r=/kwh/i.test(V.unit)?"kWh":"m\xB3";C.push({key:"today",icon:H5,label:"Today",value:this.fmt(V.therms,2),unit:"thm",sub:`${this.fmt(V.native,1)} ${r}${H!==void 0?` \xB7 \u2248 ${this.money(V.therms*H)}`:""}`,entity:this.todayEntities()[0]?.entity_id})}else{let r=this.lastCompleteDay();r&&C.push({key:"day",icon:H5,label:r.day.toLocaleDateString(void 0,{weekday:"short"}),value:this.fmt(r.value,1),unit:"thm",sub:H!==void 0?`\u2248 ${this.money(r.value*H)}`:void 0})}this.ent("usage_bill")&&C.push({key:"bill",icon:A2,label:"Last bill",value:this.fmt(this.num("usage_bill")),unit:"thm",sub:this.ent("cost_bill")?this.money(this.num("cost_bill")):void 0,entity:this.eid("usage_bill")}),H!==void 0&&C.push({key:"rate",icon:d2,label:"Rate",value:this.money(H),unit:"/thm",entity:this.eid("rate")});let t=this.cubicFeet();return t!==void 0&&C.push({key:"reg",icon:q5,label:"Register",value:String(Math.floor(t/100)).padStart(4,"0"),unit:"CCF",sub:this._config?.meter_reading?"Calibrated to your meter":"Set your reading to match"}),C}view(){let C=this.deviceId?this.h?.devices?.[this.deviceId]?.serial_number:void 0;return{cubicFeet:this.cubicFeet(),ert:this._config?.ert??!1,serial:(C??"00000000").replace(/\s/g,"").slice(-8),dark:this.dark}}renderStage(){return c7(this.view(),this.uid)}renderOverlay(){let C=this.replay;return d`${this.renderHero()}
      <div class="replay-note ${C?"on":""}" aria-hidden="true">${this.replayLabel?`Dials replaying ${this.replayLabel}`:m}</div>`}renderHero(){let C=this.flow(),H=C.source!=="average"&&C.source!=="none",V=this.boilerToday(),t=this.lastCompleteDay();return C.source==="boiler"?d`<div class="hero right" style="top:24%;max-width:36%">
        ${C.cfh>0?d`<div class="big"><span class="flame"></span>${C.modulation!==void 0?d`${this.fmt(C.modulation)}<span class="u">%</span>`:"On"}</div>
              <div class="cap">${this.isTrue("dhw_charging")?"Burner \xB7 hot water":"Burner firing"}</div>
              <div class="cap2">≈ ${this.fmt(C.cfh)} ft³/h</div>`:d`<div class="big">${V?this.fmt(V.therms,2):"\u2014"}<span class="u">thm</span></div>
              <div class="cap">Today · burner idle</div>
              ${V?d`<div class="cap2">${this.fmt(V.native,1)} ${/kwh/i.test(V.unit)?"kWh":"m\xB3"} measured by the boiler</div>`:m}`}
      </div>`:d`<div class="hero right" style="top:26%;max-width:36%">
      ${H?d`<div class="big">${C.cfh>0?d`<span class="flame"></span>`:m}${this.fmt(C.cfh)}<span class="u">ft³/h</span></div>
            <div class="cap">${C.cfh>0?"Gas flowing":"Burners idle"}</div>
            ${this.burning().length?d`<div class="cap2">${this.burning().map(r=>r.attributes.friendly_name??r.entity_id).join(", ")}</div>`:m}`:t?d`<div class="big">${this.fmt(t.value,1)}<span class="u">thm</span></div>
              <div class="cap">${t.day.toLocaleDateString(void 0,{weekday:"long"})}</div>
              <div class="cap2">≈ ${this.fmt(C.cfh)} ft³/h average</div>`:d`<div class="big">—</div><div class="cap">Waiting for data</div>`}
    </div>`}connectedCallback(){super.connectedCallback(),this.replayTimer=setInterval(()=>{this._visible&&this.animationsEnabled&&this.dialMode()==="replay"&&!this.replay&&(this.replayDue=!0,this.bump())},_4)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.replayTimer)}dialMode(){return this._config?.dial_animation==="live"?"live":"replay"}replayAmount(){let C=new Date().toDateString(),H=this.boilerToday()?.therms??this.liveDays().find(r=>r.day.toDateString()===C)?.value,V=r=>r/this.factor()*100;if(H!==void 0&&V(H)>=3)return{cf:V(H),label:"today"};let t=this.lastCompleteDay();if(t&&V(t.value)>=3)return{cf:V(t.value),label:t.day.toLocaleDateString(void 0,{weekday:"long"})}}target(C){let H=this.cubicFeet();if(H===void 0)return;H!==this.base&&(this.base=H,this.baseAt=C);let V=this.flow(),t=V.source==="boiler"||V.source==="sensor"||V.source==="burner";return H+(t?V.cfh*Math.max(0,C-this.baseAt)/36e5:0)}advance(C,H){let V=this.target(C);if(V===void 0)return;if(this.shown===void 0){this.shown=V;return}let t=V-this.shown;Math.abs(t)>50?(this.shown=V,this.replay&&(this.replay.from+=t)):t>0&&(this.shown+=t*(1-Math.exp(-H*1.5)))}startReplay(C,H){let V=this.replayAmount();if(this.shown===void 0||!V)return;let t=Math.min(9e3,Math.max(4500,3500+V.cf/1e3*7e3));this.replay={t0:C,from:this.shown-V.cf,dur:t,fade:H},this.replayLabel=`${V.label}\u2019s ${this.fmt(V.cf/100,1)} CCF`.replace(/ /g,"\xA0"),this.bump()}dialFrame(C){let H=this.shown;if(H===void 0)return;let V=this.replay;if(!V)return{cf:H,alpha:1};let t=C-V.t0;if(V.fade){if(t<q1)return{cf:H,alpha:1-t/q1};if(t-=q1,t<q1)return{cf:V.from,alpha:t/q1};t-=q1}if(t>=V.dur)return this.replay=void 0,this.bump(),{cf:H,alpha:1};let r=.5-.5*Math.cos(Math.PI*t/V.dur);return{cf:V.from+(H-V.from)*r,alpha:1}}wantsAnimation(){return this.flow().cfh>0||this.replay||this.replayDue?!0:this.shown!==void 0&&this.base!==void 0&&this.base-this.shown>.05}onFrame(C,H){let V=this.flow().cfh/3600;this.halfDeg=(this.halfDeg+V/.5*360*C)%360,this.twoDeg=(this.twoDeg+V/2*360*C)%360,N3(this.renderRoot,this.halfDeg,this.twoDeg),this.advance(H,C),this.replayDue&&(this.replayDue=!1,this.startReplay(H,!0));let t=this.dialFrame(H);t&&E3(this.renderRoot,t.cf,t.alpha)}updated(C){let H=performance.now();this.advance(H,0),!this.replayedOnce&&this.shown!==void 0&&this._visible&&this.animationsEnabled&&this.dialMode()==="replay"&&(this.replayedOnce=!0,this.startReplay(H,!1)),super.updated(C),N3(this.renderRoot,this.halfDeg,this.twoDeg);let V=this.animationsEnabled?this.dialFrame(H):void 0;V&&E3(this.renderRoot,V.cf,V.alpha)}renderControls(){let C=this._config?.history_days??14,H=this.liveDays().slice(-C);if(!C||!H.length)return m;let V=new Date().toDateString(),t=H.some(o=>o.source==="vicare"),r=H.some(o=>o.source==="ng"),M=H.map(o=>({label:o.day.toLocaleDateString(void 0,{weekday:"narrow"}),value:o.value,partial:o.source!=="ng",highlight:o.day.toDateString()===V,title:o.source==="none"?`${o.day.toLocaleDateString(void 0,{month:"short",day:"numeric"})}: not reported yet`:`${o.day.toLocaleDateString(void 0,{weekday:"short",month:"short",day:"numeric"})}: ${o.value.toFixed(2)} thm${o.source==="vicare"?" (boiler)":""}`}));return d`<div>
      <div class="section-title"><span>Last ${C} days</span><span class="aside">${r&&t?"therms \xB7 lighter = boiler":r?"therms \xB7 ~1 day behind":"therms \xB7 boiler"}</span></div>
      ${s5(M,"thm",2)}
    </div>`}};E2.styles=[G,H1,p5,O`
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
    `];function T4(e){let L=new Date(e);return L.setHours(0,0,0,0),L}function f7(e){let L=new Set;for(let C of Object.values(e.entities??{}))C.platform==="vicare"&&C.device_id&&(C.translation_key==="burner"||/gas_consumption/.test(C.translation_key??""))&&L.add(C.device_id);return[...L]}var h7={w:1920,h:1280},I3={x:85,y:75.5,w:1749.5},T=[600,396],J=300,v1=30,Y1=570,n1=26,X1=335.6,x1={x:33.6,y:29.1,w:532.8,h:300.3},G3=x1.y+x1.h/2,S7={55:1224.3,65:1444.3},B1="'Samsung Sharp Sans', 'SamsungOne', 'Helvetica Neue', Helvetica, Arial, sans-serif",B4=[[.22,.62,.55,.62,"a","b1"],[.62,.32,.5,.58,"b","b2"],[.82,.78,.42,.5,"c","b3"],[.42,.18,.36,.4,"d","b4"],[.6,.72,.3,.36,"e","b5"]];function g7(e){let{x:L,y:C,w:H,h:V}=x1;return B4.map(([t,r,M,i,o,a])=>p`<ellipse class=${`blob ${a}`} cx=${L+H*t} cy=${C+V*r} rx=${H*M} ry=${V*i}
      fill=${`url(#${e}-${o})`} style="mix-blend-mode:screen" />`)}function R4(e){let{x:L,y:C,w:H,h:V}=x1;return p`<g class="aurora">
    <rect x=${L} y=${C} width=${H} height=${V} fill="#06121f" />
    ${g7(e)}
    <path class="ribbon" d=${`M${L-20} ${C+V*.78} C${L+H*.25} ${C+V*.45} ${L+H*.55} ${C+V*1} ${L+H+20} ${C+V*.42}`}
      fill="none" stroke="#e8fbff" stroke-opacity="0.55" stroke-width="1.4" />
    <path class="ribbon r2" d=${`M${L-20} ${C+V*.66} C${L+H*.3} ${C+V*.35} ${L+H*.6} ${C+V*.92} ${L+H+20} ${C+V*.3}`}
      fill="none" stroke="#bff6ff" stroke-opacity="0.35" stroke-width="0.9" />
  </g>`}function F4(e,L){let C=t=>`url(#${L}-${t})`,H=e.on?e.dark?.62:.3:0,V=e.scene.kind==="app"?p`<rect width=${T[0]} height=${T[1]} fill=${C("wall")} />`:p`<g transform=${`translate(${J} ${G3}) scale(1.14 1.24) translate(${-J} ${-G3})`}>${g7(L)}</g>`;return p`<g mask=${C("fade-x")}><g mask=${C("fade-y")}>
    <g class="wall-glow" opacity=${H} style="transition: opacity 1.2s ease">${V}</g>
  </g></g>`}function D4(e,L){let{x:C,y:H,w:V,h:t}=x1;return p`<g>
    <rect x=${C} y=${H} width=${V} height=${t} fill=${`url(#${L}-appbg)`} />
    <rect x=${C} y=${H} width=${V} height=${t} fill=${`url(#${L}-vignette)`} />
    ${e.image?p`<image href=${e.image} x=${C+V/2-70} y=${H+t/2-52} width="140" height="80" preserveAspectRatio="xMidYMid meet" />`:p`<text x=${C+V/2} y=${H+t/2+4} text-anchor="middle" font-family=${B1} font-weight="800" font-size="40"
          letter-spacing="1" fill=${e.accent}>${e.title??""}</text>`}
    ${e.subtitle?p`<text x=${C+V/2} y=${H+t/2+34} text-anchor="middle" font-family=${B1} font-size="13" fill="#fff" fill-opacity="0.75">${e.subtitle}</text>`:null}
  </g>`}function E4(e){if(e.kind!=="live"||!e.title)return null;let{x:L,y:C,h:H}=x1;return p`<g>
    <rect x=${L+24} y=${C+H-58} width=${Math.min(320,16+e.title.length*9.5)} height="38" rx="6" fill="#000" fill-opacity="0.55" />
    <text x=${L+38} y=${C+H-34} font-family=${B1} font-weight="700" font-size="15" fill="#fff">${e.title}</text>
    ${e.subtitle?p`<text x=${L+38} y=${C+H-22} font-family=${B1} font-size="9" fill="#fff" fill-opacity="0.75">${e.subtitle}</text>`:null}
  </g>`}function N4(e){if(!e.showVolume||e.volume===void 0)return null;let{x:L,y:C,w:H,h:V}=x1,t=Math.round(e.volume*100),r=150,M=L+H/2-110,i=C+V-46;return p`<g class="osd">
    <rect x=${M} y=${i} width="220" height="28" rx="14" fill="#16181c" fill-opacity="0.86" />
    <path d=${`M${M+14} ${i+11} h4 l5 -4 v14 l-5 -4 h-4 z`} fill="#fff" />
    ${e.muted?p`<path d=${`M${M+27} ${i+10} l7 8 m0 -8 l-7 8`} stroke="#fff" stroke-width="1.6" />`:p`<path d=${`M${M+27} ${i+10} q3 4 0 8`} fill="none" stroke="#fff" stroke-width="1.4" />`}
    <rect x=${M+42} y=${i+12.5} width=${r} height="3" rx="1.5" fill="#fff" fill-opacity="0.25" />
    <rect x=${M+42} y=${i+12.5} width=${r*t/100} height="3" rx="1.5" fill="#fff" />
    <text x=${M+204} y=${i+18} text-anchor="end" font-family=${B1} font-size="11" font-weight="700" fill="#fff">${e.muted?"0":t}</text>
  </g>`}function I4(e,L){let C=t=>`url(#${L}-${t})`,H="M-75.3 12 H75.3 V17 L81.1 33.2 Q81.6 34.8 80 34.8 H-80 Q-81.6 34.8 -81.1 33.2 L-75.3 17 Z",V="M-75.2 0 H75.2 V12.7 L48 15.6 H-48 L-75.2 12.7 Z";return p`<g transform=${`translate(${J} ${X1}) scale(${e})`}>
    <ellipse cx="0" cy="39.2" rx="100" ry="4.4" fill=${C("shadow")} />
    <path d=${H} fill=${C("foot")} />
    <path d=${H} fill=${C("foot-sheen")} />
    <path d=${H} fill=${C("foot-shade")} />
    <path d="M-81.6 35.1 H81.6 C81.6 37.6 79.8 38.7 76 38.7 H-76 C-79.8 38.7 -81.6 37.6 -81.6 35.1 Z" fill=${C("lip")} />
    <path d="M-80.4 35.1 H80.4" stroke="#97969a" stroke-width="0.55" />
    <path d=${V} fill=${C("ribs")} />
    <path d=${V} fill=${C("neck-shade")} />
    <path d="M-75.2 12.7 L-48 15.6 H48 L75.2 12.7" fill="none" stroke="#000" stroke-opacity="0.55" stroke-width="0.6" />
    <!-- sensor housing just under the bottom edge -->
    <rect x="-19.8" y="-0.3" width="39.6" height="1.5" rx="0.7" fill="#0a0a0c" />
    <rect x="-6.5" y="0.15" width="13" height="0.6" rx="0.3" fill="#5a5c61" opacity="0.75" />
  </g>`}function G4(e,L){let C=4.06*e,H=n1-4.85*e;return p`<g>
    <rect x=${J-2.98*e} y=${H} width=${5.96*e} height=${n1-H+.4} fill="#121315" />
    <circle cx=${J} cy=${H} r=${C} fill=${`url(#${L}-cam)`} stroke="#3b3d42" stroke-width=${.22*e} />
    <circle cx=${J} cy=${H-.2*e} r=${2.45*e} fill="#17181b" stroke="#4a4d53" stroke-width=${.3*e} />
    <circle cx=${J} cy=${H-.2*e} r=${1.5*e} fill="#0b0b0d" />
    <circle cx=${J} cy=${H-.2*e} r=${.95*e} fill=${`url(#${L}-lens)`} />
    <circle cx=${J-.32*e} cy=${H-.55*e} r=${.26*e} fill="#fff" fill-opacity="0.55" />
    <circle cx=${J} cy=${H+3.05*e} r=${.34*e} fill="#2a2c30" />
  </g>`}function W4(e,L){let C=11.3*e,H=Y1-41.9*e-C;return p`<g>
    <rect x=${H} y=${X1-.8} width=${C} height=${.8+1.25*e} rx=${.75*e} fill=${`url(#${L}-badge)`} />
    <text x=${H+C/2} y=${X1+.85*e} text-anchor="middle" font-family=${B1} font-weight="800" font-size=${1.05*e}
      letter-spacing=${.08*e} fill="#17181b">SAMSUNG</text>
  </g>`}function y7(e,L){let C=A=>`${L}-${A}`,H=A=>`url(#${C(A)})`,V=e.scene,{x:t,y:r,w:M,h:i}=x1,o=S7[55]/S7[e.size],a=(Y1-v1)/I3.w,n=e.trace?`${v1-I3.x*a} ${n1-I3.y*a} ${h7.w*a} ${h7.h*a}`:`0 0 ${T[0]} ${T[1]}`;return d`<svg viewBox=${n} preserveAspectRatio="xMidYMid meet" role="img"
    class=${e.on?"tv-on":"tv-off"} aria-label="Samsung S95B OLED TV">
    <defs>
      <radialGradient id=${C("a")}><stop offset="0" stop-color="#ff2d9b" stop-opacity="0.95" /><stop offset="1" stop-color="#ff2d9b" stop-opacity="0" /></radialGradient>
      <radialGradient id=${C("b")}><stop offset="0" stop-color="#00e5ff" stop-opacity="0.95" /><stop offset="1" stop-color="#00e5ff" stop-opacity="0" /></radialGradient>
      <radialGradient id=${C("c")}><stop offset="0" stop-color="#9dff2f" stop-opacity="0.85" /><stop offset="1" stop-color="#9dff2f" stop-opacity="0" /></radialGradient>
      <radialGradient id=${C("d")}><stop offset="0" stop-color="#3b5bff" stop-opacity="0.9" /><stop offset="1" stop-color="#3b5bff" stop-opacity="0" /></radialGradient>
      <radialGradient id=${C("e")}><stop offset="0" stop-color="#ffcf3a" stop-opacity="0.7" /><stop offset="1" stop-color="#ffcf3a" stop-opacity="0" /></radialGradient>
      <linearGradient id=${C("appbg")} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color=${V.bg[0]} /><stop offset="1" stop-color=${V.bg[1]} />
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
        <stop offset="0.6" stop-color=${V.glow[0]} stop-opacity="0.75" />
        <stop offset="1" stop-color=${V.glow[1]} stop-opacity="0.55" />
      </radialGradient>
      <radialGradient id=${C("shadow")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#000" stop-opacity=${e.dark?.7:.35} /><stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
      <!-- the wall glow fades out before the edge of the drawing -->
      <linearGradient id=${C("fx")} x1="0" x2=${T[0]} gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#000" /><stop offset=${v1/T[0]} stop-color="#fff" />
        <stop offset=${Y1/T[0]} stop-color="#fff" /><stop offset="1" stop-color="#000" />
      </linearGradient>
      <linearGradient id=${C("fy")} x1="0" x2="0" y1="0" y2=${T[1]} gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#000" /><stop offset=${n1/T[1]} stop-color="#fff" />
        <stop offset=${X1/T[1]} stop-color="#fff" /><stop offset="1" stop-color="#000" />
      </linearGradient>
      <mask id=${C("fade-x")} maskUnits="userSpaceOnUse" x="0" y="0" width=${T[0]} height=${T[1]}>
        <rect width=${T[0]} height=${T[1]} fill=${H("fx")} />
      </mask>
      <mask id=${C("fade-y")} maskUnits="userSpaceOnUse" x="0" y="0" width=${T[0]} height=${T[1]}>
        <rect width=${T[0]} height=${T[1]} fill=${H("fy")} />
      </mask>
      <clipPath id=${C("screen")}><rect x=${t} y=${r} width=${M} height=${i} /></clipPath>
    </defs>

    ${e.trace?null:F4(e,L)}
    ${I4(o,L)}

    <!-- panel: black bezel inside a thin silver edge, with a deeper bottom strip -->
    <rect x=${v1} y=${n1} width=${Y1-v1} height=${X1-n1} rx="1.4" fill="#0b0b0d" />
    <path d=${`M${t} ${r+i+1.7} H${t+M}`} stroke="#1f1f22" stroke-width="0.45" />
    <rect x=${v1+.45} y=${n1+.45} width=${Y1-v1-.9} height=${X1-n1-.9} rx="1.1" fill="none" stroke=${H("edge")}
      stroke-width="0.9" opacity=${e.dark?.75:1} />
    <path d=${`M${v1+3} ${n1+.4} H${Y1-3}`} stroke="#fff" stroke-opacity=${e.dark?.18:.45} stroke-width="0.5" />
    ${W4(o,L)}
    ${e.camera?G4(o,L):null}

    <g clip-path=${H("screen")}>
      <rect x=${t} y=${r} width=${M} height=${i} fill=${H("offscreen")} />
      <g class=${`content ${e.on?"is-on":"is-off"} ${e.booting?"booting":""}`}>
        ${V.kind==="app"?D4(V,L):R4(L)}
        ${E4(V)}
        ${e.banner?p`<g class="banner">
              <rect x=${t+22} y=${r+20} width=${Math.max(90,24+e.banner.length*8)} height="30" rx="15" fill="#16181c" fill-opacity="0.82" />
              <text x=${t+37} y=${r+39.5} font-family=${B1} font-weight="700" font-size="13" fill="#fff">${e.banner}</text>
            </g>`:null}
        ${N4(e)}
      </g>
      <!-- glossy anti-glare film catching the room light -->
      <rect x=${t} y=${r} width=${M} height=${i} fill=${H("glass")} opacity=${e.on?.35:1} />
    </g>
  </svg>`}var b7=`
  .content { transition: opacity .45s ease; transform-origin: ${J}px ${G3}px; }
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
`;var O7=[{name:"Netflix",ids:["11101200001","3201907018807","RN1MCdNq8t.Netflix","org.tizen.netflix-app"],bg:["#0a0a0a","#1c0507"],accent:"#e50914",glow:["#b0060f","#40080b"]},{name:"YouTube",ids:["111299001912","9Ur5IzDKqV.TizenYouTube"],bg:["#0f0f0f","#1b1b1b"],accent:"#ff3d3d",glow:["#c4161c","#3a0f10"]},{name:"Prime Video",ids:["3201512006785","3201910019365","org.tizen.ignition","evKhCgZelL.AmazonIgnitionLauncher2"],bg:["#0f171e","#13324a"],accent:"#1aa9e8",glow:["#1679b0","#0c2738"]},{name:"Disney+",ids:["3201901017640","3202009021709","3202204027038","MCmYXNxgcu.DisneyPlus"],bg:["#0a1440","#1d3e8f"],accent:"#ffffff",glow:["#2a55c9","#0d1b52"]},{name:"Paramount+",ids:["3201710014981","3202110025305","rJyOSqC6Up.PPlusIntl"],bg:["#0047d6","#00185a"],accent:"#ffffff",glow:["#0b5cff","#001b63"]},{name:"Spotify",ids:["3201606009684","rJeHak5zRg.Spotify"],bg:["#121212","#0d2b18"],accent:"#1ed760",glow:["#139c45","#0b2a16"]},{name:"Plex",ids:["3201512006963","kIciSQlYEM.plex"],bg:["#1f1f1f","#2b2210"],accent:"#e5a00d",glow:["#b67b06","#2e2208"]},{name:"Apple TV",ids:["3201807016597"],bg:["#000000","#1a1a1a"],accent:"#f5f5f7",glow:["#8f9399","#1d1e20"]},{name:"Max",ids:["3202301029760","3201601007230","gDhibXvFya.HBOGO"],bg:["#00169e","#000000"],accent:"#ffffff",glow:["#1b3dff","#020a3d"]},{name:"Hulu",ids:["3201601007625"],bg:["#0b0c0f","#0c2a1b"],accent:"#1ce783",glow:["#13a35d","#0a2617"]},{name:"YouTube TV",ids:["3201707014489"],bg:["#0f0f0f","#1d1d1d"],accent:"#ff3d3d",glow:["#c4161c","#3a0f10"]},{name:"Peacock",ids:["3202006020991"],bg:["#000000","#151515"],accent:"#ffffff",glow:["#5b4bff","#1a1a1a"]},{name:"Tubi",ids:["3201504001965"],bg:["#1c0a3d","#3c0d6e"],accent:"#fff23c",glow:["#6d1bd1","#22083f"]},{name:"Pluto TV",ids:["3201808016802"],bg:["#000000","#1f1f1f"],accent:"#fff200",glow:["#5a5a5a","#141414"]},{name:"Twitch",ids:["3202203026841"],bg:["#18081f","#3a1a6b"],accent:"#a970ff",glow:["#6d35d6","#1f0d36"]},{name:"Apple Music",ids:["3201908019041"],bg:["#1a0b10","#4a0f20"],accent:"#ff4e6b",glow:["#c4223e","#2e0a13"]},{name:"Xbox",ids:["3202203026799"],bg:["#0b0b0b","#0f3d10"],accent:"#7fd53b",glow:["#2e8b1e","#0c240c"]},{name:"DAZN",ids:["3201806016390","yu1NM3vHsU.DAZN"],bg:["#0c0c0c","#1f1f1f"],accent:"#f8fc00",glow:["#6b6d00","#161600"]},{name:"Internet",ids:["org.tizen.browser","3201907018784","3202010022079"],bg:["#16202e","#0f1520"],accent:"#5aa9ff",glow:["#2f6db6","#0e1724"]},{name:"TuneIn",ids:["121299000101","tisT7SVUug.tunein"],bg:["#0f2b33","#0a161a"],accent:"#14d8cc",glow:["#0f9b92","#082221"]},{name:"Deezer",ids:["3201608010191","cexr1qp97S.Deezer"],bg:["#120f1f","#2a1b46"],accent:"#a238ff",glow:["#6d25c9","#1b1030"]},{name:"Facebook Watch",ids:["11091000000","4ovn894vo9.Facebook"],bg:["#0b1a36","#16305f"],accent:"#4f8cff",glow:["#2a5bd1","#0c1a38"]}],k7=new Map,c1=new Map;for(let e of O7){for(let L of e.ids)k7.set(L.toLowerCase(),e);c1.set(e.name.toLowerCase(),e)}c1.set("hbo max",c1.get("max"));c1.set("amazon prime video",c1.get("prime video"));c1.set("disney plus",c1.get("disney+"));function K(e){if(!e)return;let L=String(e).toLowerCase().trim();return k7.get(L)??c1.get(L)??O7.find(C=>L.includes(C.name.toLowerCase())||C.ids.some(H=>L.includes(H.toLowerCase())))}function h5(e){if(!e)return;let L=/^hdmi\s*(\d)$/i.exec(e.replace(/[_-]/g,""));return L?`HDMI ${L[1]}`:/^(digital_?tv|dtv|tv|live ?tv)$/i.test(e)?"Live TV":/^usb$/i.test(e)?"USB":e}function w7(){let e="media_player.bedroom_tv",L=["TV","HDMI 1","HDMI 2","Netflix","YouTube","Prime Video","Disney+","Plex","Spotify"];return{platform:"samsungtv_smart",device:I("demo_s95b","Samsung Electronics","QN55S95BAFXZA ([TV] Samsung S95BA 55 TV)","Bedroom TV",{sw_version:"Tizen",identifiers:[["samsungtv_smart","demo-uuid"]]}),entities:[{entity_id:e,state:"on",attributes:{friendly_name:"Bedroom TV",device_class:"tv",supported_features:221117,source_list:L,source:"Netflix",app_id:"3201907018807",media_title:"Netflix",media_content_type:"app",volume_level:.18,is_volume_muted:!1,sound_mode:"Standard",sound_mode_list:["Standard","Optimized","Amplify","Adaptive Sound"],picture_mode:"Movie",picture_mode_list:["Dynamic","Standard","Movie","FILMMAKER MODE"]}},{entity_id:"remote.bedroom_tv",state:"unknown",attributes:{friendly_name:"Bedroom TV"}}],service(C,H,V,t){let r=C.get(e);if(!r)return!0;if(H==="media_player")if(V==="turn_on")C.set(e,"on");else if(V==="turn_off")C.set(e,"off");else if(V==="select_source"||V==="play_media"&&t.media_content_type==="app"){let M=String(t.source??K(t.media_content_id)?.name??t.media_content_id),i=K(M);C.set(e,"on",{source:M,app_id:i?i.ids[0]:"TV/HDMI",media_title:i?i.name:M,media_content_type:i?"app":"video"})}else V==="volume_set"?C.set(e,void 0,{volume_level:Number(t.volume_level),is_volume_muted:!1}):V==="volume_up"?C.set(e,void 0,{volume_level:Math.min(1,Number(r.attributes.volume_level??0)+.01)}):V==="volume_down"?C.set(e,void 0,{volume_level:Math.max(0,Number(r.attributes.volume_level??0)-.01)}):V==="volume_mute"?C.set(e,void 0,{is_volume_muted:!!t.is_volume_muted}):V==="media_play_pause"?C.set(e,r.state==="playing"?"paused":"playing"):V==="select_sound_mode"&&C.set(e,void 0,{sound_mode:t.sound_mode});return H==="samsungtv_smart"&&V==="select_picture_mode"&&C.set(e,void 0,{picture_mode:t.picture_mode}),!0}}}var $7=["samsungtv","samsungtv_smart","smartthings"],U={PAUSE:1,VOLUME_SET:4,VOLUME_MUTE:8,PREVIOUS:16,NEXT:32,TURN_ON:128,VOLUME_STEP:1024,SELECT_SOURCE:2048,PLAY:16384,SELECT_SOUND_MODE:65536},U4=[{name:"Netflix",id:"3201907018807"},{name:"YouTube",id:"111299001912"},{name:"Prime Video",id:"3201910019365"},{name:"Disney+",id:"3201901017640"},{name:"Max",id:"3202301029760"},{name:"Hulu",id:"3201601007625"},{name:"Apple TV",id:"3201807016597"},{name:"Plex",id:"3201512006963"},{name:"Spotify",id:"3201606009684"}],W3={kind:"art",bg:["#06121f","#06121f"],accent:"#fff",glow:["#2fd4ff","#ff3d9e"]};function U3(e){return String(e?.model_id||e?.model||"").split(" (")[0].trim().toUpperCase()}var N2=class extends N{constructor(){super(...arguments);this.primaryRole="media";this.viewBox=T;this.defaultName="Samsung S95B";this.roleSpecs={media:{domains:["media_player"],keys:["media_player"],anyOfDomain:!0,filter:C=>!this.deviceId||C.reg?.device_id===this.deviceId},remote:{domains:["remote"],anyOfDomain:!0,nearby:!0},picture_mode:{domains:["select"],keys:["picture_mode"],patterns:[/picture_mode$/]},channel:{domains:["sensor"],keys:["tv_channel"]},channel_name:{domains:["sensor"],keys:["tv_channel_name"]},st_media:{domains:["media_player"],platforms:["smartthings"],anyOfDomain:!0},power_sensor:{domains:["sensor"],deviceClasses:["power"],platforms:["smartthings"]}};this.showRemote=!1}static getConfigElement(){return document.createElement("samsung-s95b-card-editor")}static getStubConfig(C){return s1(C,$7,H=>/s95b/.test(H.model)||/s95b/.test(H.modelId)||/s95b/.test(H.name))}getCardSize(){return 9}cardTitle(){let C=super.cardTitle();return this._config?.name?C:C.replace(/\s*\((?:[A-Z]{2}\d{2}[A-Z0-9]+)\)\s*$/,"")||C}demoFixture(){return w7()}extraCandidates(C){if(!this.deviceId)return[];let H=C.devices?.[this.deviceId],V=U3(H),t=new Set((H?.connections??[]).filter(M=>M[0]==="mac").map(M=>M[1].toLowerCase())),r=new Set;for(let M of Object.values(C.entities??{})){if(!M.device_id||M.device_id===this.deviceId||!M.platform||!$7.includes(M.platform))continue;let i=C.devices?.[M.device_id],o=(i?.connections??[]).filter(a=>a[0]==="mac").map(a=>a[1].toLowerCase());(V&&U3(i)===V||o.some(a=>t.has(a)))&&r.add(M.device_id)}return[...r].flatMap(M=>i1(C,M))}media(){return this.ent("media")}features(){return Number(this.media()?.attributes.supported_features??0)}on(){return this.pending("power",this.isOn())}isOn(){let C=this.st("media");return!!C&&!["off","unavailable","unknown","standby"].includes(C)}platform(){let C=this.eid("media");return C?this.h?.entities?.[C]?.platform:void 0}source(){return this.pending("source",this.attr("media","source")??this.ent("st_media")?.attributes.source)}volume(){let C=this.pending("vol",this.num("media","volume_level")??this.ent("st_media")?.attributes.volume_level);return C==null?void 0:Number(C)}muted(){return!!this.pending("mute",this.attr("media","is_volume_muted"))}scene(){let C=this.media()?.attributes??{},H=this.st("channel"),V=this.st("channel_name"),t=K(C.app_id&&C.app_id!=="TV/HDMI"?C.app_id:void 0)??K(C.app_name)??K(this.source())??K(this.pending("launched",void 0));if(!t&&V&&!H&&(t=K(V)),t){let r=C.media_title&&C.media_title!==t.name?C.media_title:void 0,M=C.entity_picture;return{kind:"app",title:t.name,subtitle:r,bg:t.bg,accent:t.accent,image:M,glow:t.glow}}return H&&H!=="unknown"?{...W3,kind:"live",title:`${H}${V&&V!=="unknown"?` \xB7 ${V}`:""}`,subtitle:C.media_title}:C.media_content_type==="channel"&&C.media_title?{...W3,kind:"live",title:C.media_title}:W3}willUpdate(C){super.willUpdate(C);let H=this.isOn();this.lastOn===!1&&H&&this.setPending("boot",!0,1200),this.lastOn=H;let V=this.attr("media","source");H&&V&&V!==this.lastSource&&(this.lastSource!==void 0&&this.setPending("banner",!0,3500),this.lastSource=V);let t=`${this.attr("media","volume_level")}|${this.attr("media","is_volume_muted")}`;this.lastVol!==void 0&&t!==this.lastVol&&H&&this.setPending("osd",!0,2500),this.lastVol=t}statusText(){let C=this.media();if(!C||C.state==="unavailable")return"Unavailable";if(!this.on())return"Off";let H=this.scene(),V=H.kind==="app"||H.kind==="live"?H.title:h5(this.source())??"On",t=C.state==="playing"?"Playing":C.state==="paused"?"Paused":void 0;return[V,t].filter(Boolean).join(" \xB7 ")}alerts(){return this.on()||this.canTurnOn()?[]:[{icon:c0,tone:"info",text:'To power the TV on, add the Wake on LAN integration (the card then wakes the TV itself) or a "samsungtv.turn_on" automation. On the TV, enable Settings \u203A General \u203A Network \u203A Expert Settings \u203A Power On with Mobile.'}]}stats(){let C=this.num("power_sensor");return C!==void 0&&C>0?[{key:"p",label:"Power",value:this.fmt(C),unit:"W",entity:this.eid("power_sensor")}]:[]}view(){let C=this.on(),H=this.source(),V=this.pending("banner",!1),t=U3(this.deviceId?this.h?.devices?.[this.deviceId]:void 0),r=this._config?.model??(/s95bd/i.test(t)?"S95BD":"S95BA"),i=Number(this._config?.size??/^[A-Z]{2}(55|65)S95B/.exec(t)?.[1])===55?55:65;return{on:C,booting:!!this.pending("boot",!1),scene:this.scene(),volume:this.volume(),muted:this.muted(),showVolume:!!this.pending("osd",!1),banner:V?h5(H):void 0,camera:this._config?.show_camera??r==="S95BD",size:i,dark:this.dark}}renderStage(){return y7(this.view(),this.uid)}canTurnOn(){return(this.features()&U.TURN_ON)===U.TURN_ON||!!this.wolMac()}wolMac(){return this._config?.mac?this._config.mac:this.h?.services?.wake_on_lan?(this.deviceId?this.h?.devices?.[this.deviceId]:void 0)?.connections?.find(H=>H[0]==="mac")?.[1]:void 0}togglePower(){let C=this.eid("media");if(C){if(this.on()){this.setPending("power",!1,2e4),this.call("media_player","turn_off",{entity_id:C});return}if(this.setPending("power",!0,2e4),(this.features()&U.TURN_ON)===U.TURN_ON)this.call("media_player","turn_on",{entity_id:C});else{let H=this.wolMac();H?this.call("wake_on_lan","send_magic_packet",{mac:H}):this.clearPending("power")}}}send(C){let H=this.eid("remote"),V=this.eid("media");H?this.call("remote","send_command",{entity_id:H,command:C}):V&&this.platform()==="samsungtv_smart"&&this.call("media_player","play_media",{entity_id:V,media_content_type:"send_key",media_content_id:C})}canSendKeys(){return!!this.eid("remote")||this.platform()==="samsungtv_smart"}selectSource(C){let H=this.eid("media");H&&(this.setPending("source",C,15e3),this.setPending("banner",!0,3500),this.call("media_player","select_source",{entity_id:H,source:C}))}apps(){if(this._config?.apps)return this._config.apps;if(this.platform()!=="samsungtv")return[];let C=this.attr("media","source_list")??[];return U4.filter(H=>!C.some(V=>K(V)?.name===H.name))}launchApp(C){let H=this.eid("media");H&&(this.setPending("source",C.name,15e3),this.setPending("launched",C.name,12e3),this.call("media_player","play_media",{entity_id:H,media_content_type:"app",media_content_id:C.id}))}setVolume(C){let H=this.eid("media");H&&(this.setPending("vol",C/100),this.setPending("osd",!0,2500),this.call("media_player","volume_set",{entity_id:H,volume_level:C/100}))}stepVolume(C){let H=this.eid("media");H&&(this.setPending("osd",!0,2500),this.call("media_player",C?"volume_up":"volume_down",{entity_id:H}))}toggleMute(){let C=this.eid("media");if(!C)return;let H=!this.muted();this.setPending("mute",H),this.setPending("osd",!0,2500),this.call("media_player","volume_mute",{entity_id:C,is_volume_muted:H})}transport(C){let H=this.eid("media");H&&this.call("media_player",C,{entity_id:H})}setPictureMode(C){let H=this.eid("picture_mode"),V=this.eid("media");H?this.call("select","select_option",{entity_id:H,option:C}):V&&this.platform()==="samsungtv_smart"&&this.call("samsungtv_smart","select_picture_mode",{entity_id:V,picture_mode:C})}setSoundMode(C){let H=(this.attr("media","sound_mode_list")?this.eid("media"):this.eid("st_media"))??this.eid("media");H&&this.call("media_player","select_sound_mode",{entity_id:H,sound_mode:C})}renderControls(){let C=this.on(),H=this.media()?.attributes??{},V=this.features(),t=H.source_list??this.ent("st_media")?.attributes.source_list??[],r=this.source(),M=this.apps(),i=this.volume(),o=this.ent("picture_mode")?.attributes.options??H.picture_mode_list??[],a=this.st("picture_mode")??H.picture_mode,n=H.sound_mode_list??this.ent("st_media")?.attributes.sound_mode_list??[],A=H.sound_mode??this.ent("st_media")?.attributes.sound_mode,l=this.media()?.state==="playing",s=C&&(V&(U.PAUSE|U.PLAY))!==0,u=x=>{let f=this.media();return f&&this.h?.formatEntityAttributeValue?.(f,"source",x)||h5(x)||x};return d`
      ${t.length||M.length?d`<div class="sources" role="listbox" aria-label="Inputs and apps">
            ${t.map(x=>{let f=K(x),k=C&&r===x;return d`<button class="chip ${k?"on":""}" role="option" aria-selected=${k} @click=${()=>this.selectSource(x)}>
                ${f?d`<span class="app-dot" style="background:${f.accent==="#ffffff"?f.bg[1]:f.accent}"></span>`:g(/hdmi/i.test(x)?d3:/tv/i.test(x)?a3:X2)}
                ${u(x)}
              </button>`})}
            ${M.map(x=>{let f=K(x.id)??K(x.name);return d`<button class="chip ${C&&r===x.name?"on":""}" @click=${()=>this.launchApp(x)}>
                ${f?d`<span class="app-dot" style="background:${f.accent==="#ffffff"?f.bg[1]:f.accent}"></span>`:g(X2)}
                ${x.name}
              </button>`})}
          </div>`:m}
      ${(V&U.VOLUME_SET)===U.VOLUME_SET&&i!==void 0?d`<div class="vol">
            <button class="round ${this.muted()?"on":""}" title="Mute" @click=${()=>this.toggleMute()} ?disabled=${!C}>
              ${g(this.muted()?L5:V5)}
            </button>
            <aa-slider
              label="Volume"
              .min=${0}
              .max=${100}
              .step=${1}
              .value=${Math.round(i*100)}
              ?disabled=${!C}
              @value-changing=${()=>this.setPending("osd",!0,2500)}
              @value-changed=${x=>this.setVolume(x.detail.value)}
            ></aa-slider>
          </div>`:(V&U.VOLUME_STEP)===U.VOLUME_STEP?d`<div class="vol steps">
              <button class="round ${this.muted()?"on":""}" title="Mute" @click=${()=>this.toggleMute()}>${g(this.muted()?L5:V5)}</button>
              <button class="round" title="Volume down" @click=${()=>this.stepVolume(!1)}>${g(s3)}</button>
              <button class="round" title="Volume up" @click=${()=>this.stepVolume(!0)}>${g(p3)}</button>
            </div>`:m}
      ${s?d`<div class="transport">
            ${(V&U.PREVIOUS)===U.PREVIOUS?d`<button class="round" title="Previous" @click=${()=>this.transport("media_previous_track")}>${g(i3)}</button>`:m}
            <button class="round" title=${l?"Pause":"Play"} @click=${()=>this.transport("media_play_pause")}>${g(l?V3:L3)}</button>
            ${(V&U.NEXT)===U.NEXT?d`<button class="round" title="Next" @click=${()=>this.transport("media_next_track")}>${g(M3)}</button>`:m}
          </div>`:m}
      <div class="chips">
        ${this.canSendKeys()?d`<button class="chip ${this.showRemote?"on":""}" @click=${()=>{this.showRemote=!this.showRemote,this.requestUpdate()}}>${g(e3)} Remote</button>`:m}
        ${o.length?d`<select class="chip" title="Picture mode" .value=${a??""} @change=${x=>this.setPictureMode(x.target.value)}>
              ${o.map(x=>d`<option value=${x} ?selected=${x===a}>Picture: ${x}</option>`)}
            </select>`:m}
        ${n.length?d`<select class="chip" title="Sound mode" .value=${A??""} @change=${x=>this.setSoundMode(x.target.value)}>
              ${n.map(x=>d`<option value=${x} ?selected=${x===A}>Sound: ${x}</option>`)}
            </select>`:m}
      </div>
      ${this.showRemote&&this.canSendKeys()?this.renderRemote():m}
    `}renderRemote(){let C=H=>()=>this.send(H);return d`<div class="remote">
      <div class="side">
        <button class="round" title="Back" @click=${C("KEY_RETURN")}>${g(n2)}</button>
        <button class="round" title="Home" @click=${C("KEY_HOME")}>${g(j5)}</button>
        <button class="round" title="Menu" @click=${C("KEY_MENU")}>${g(C3)}</button>
      </div>
      <div class="dpad">
        <button class="u" title="Up" @click=${C("KEY_UP")}>${g(C5)}</button>
        <button class="l" title="Left" @click=${C("KEY_LEFT")}>${g(U5)}</button>
        <button class="ok" title="OK" @click=${C("KEY_ENTER")}>OK</button>
        <button class="r" title="Right" @click=${C("KEY_RIGHT")}>${g(z5)}</button>
        <button class="d" title="Down" @click=${C("KEY_DOWN")}>${g(J2)}</button>
      </div>
      <div class="side">
        <div class="rocker">
          <button title="Channel up" @click=${C("KEY_CHUP")}>${g(C5)}</button>
          <span>CH</span>
          <button title="Channel down" @click=${C("KEY_CHDOWN")}>${g(J2)}</button>
        </div>
        <button class="round" title="Info" @click=${C("KEY_INFO")}>${g(p2)}</button>
        <button class="round" title="Tools" @click=${C("KEY_TOOLS")}>${g(Q5)}</button>
      </div>
    </div>`}};N2.styles=[G,O`${A1(b7)}`,O`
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
    `];var _7=[{type:"levoit-classic-300s-card",ctor:S2,name:"Levoit Classic 300S",description:"Animated Levoit Classic 300S humidifier (VeSync integration): live mist, night light, LED display.",editor:{integrations:["vesync"],roles:[{name:"humidifier",label:"Humidifier",domain:["humidifier"]},{name:"humidity",label:"Humidity sensor",domain:["sensor"]},{name:"mist_level",label:"Mist level",domain:["number"]},{name:"night_light",label:"Night light",domain:["select","light","number"]},{name:"display",label:"Display switch",domain:["switch"]},{name:"auto_off",label:"Auto off switch",domain:["switch"]},{name:"water_lacks",label:"Low water sensor",domain:["binary_sensor"]},{name:"tank_lifted",label:"Tank lifted sensor",domain:["binary_sensor"]}]}},{type:"govee-h7152-card",ctor:b2,name:"Govee H7152 Dehumidifier",description:"Animated GoveeLife Smart Dehumidifier Max with pump (Govee cloud integration): airflow, bucket, drain pump.",editor:{integrations:["govee","goveelife","mqtt"],roles:[{name:"humidifier",label:"Dehumidifier",domain:["humidifier"]},{name:"humidity",label:"Room humidity sensor",domain:["sensor"]},{name:"temperature",label:"Temperature sensor",domain:["sensor"]},{name:"drain_mode",label:"Drain mode sensor (pump/tank)",domain:["sensor"]},{name:"water_full",label:"Water tank full sensor",domain:["binary_sensor"]},{name:"clear_alert",label:"Clear water alert button",domain:["button"]},{name:"pump_fault",label:"Pump state (fault) sensor",domain:["binary_sensor"]},{name:"power",label:"Power sensor (smart plug, optional)",domain:["sensor"]},{name:"energy",label:"Energy sensor (smart plug, optional)",domain:["sensor"]}],extra:[{name:"compressor_watts",selector:{number:{min:20,max:600,step:10,unit_of_measurement:"W",mode:"box"}}}],labels:{compressor_watts:"Compressor threshold (plug watts)"},helpers:{compressor_watts:"Power draw above this means the compressor is running. Default 150 W."}}},{type:"dyson-pure-cool-card",ctor:w2,name:"Dyson Pure Cool Tower (TP04)",description:"Animated Dyson Pure Cool tower purifier fan (hass-dyson): oscillating loop, airflow, live LCD, filters.",editor:{integrations:["hass_dyson"],roles:[{name:"fan",label:"Fan",domain:["fan"]},{name:"pm25",label:"PM2.5 sensor",domain:["sensor"]},{name:"pm10",label:"PM10 sensor",domain:["sensor"]},{name:"voc",label:"VOC sensor",domain:["sensor"]},{name:"no2",label:"NO\u2082 sensor",domain:["sensor"]},{name:"temperature",label:"Temperature sensor",domain:["sensor"]},{name:"humidity",label:"Humidity sensor",domain:["sensor"]},{name:"aqi_category",label:"Air quality category sensor",domain:["sensor"]},{name:"hepa",label:"HEPA filter life",domain:["sensor"]},{name:"carbon",label:"Carbon filter life",domain:["sensor"]},{name:"night_mode",label:"Night mode switch",domain:["switch"]},{name:"monitoring",label:"Continuous monitoring switch",domain:["switch"]},{name:"oscillation",label:"Oscillation select",domain:["select"]},{name:"sleep_timer",label:"Sleep timer",domain:["number"]},{name:"filter_replace",label:"Filter replacement sensor",domain:["binary_sensor"]}],extra:[{name:"finish",selector:{select:{mode:"dropdown",options:[{value:"white_silver",label:"White / Silver"},{value:"iron_blue",label:"Iron / Blue"},{value:"black_nickel",label:"Black / Nickel"}]}}}],labels:{finish:"Colour"},helpers:{finish:"Match the finish of your tower."}}},{type:"revelo-meter-card",ctor:F2,name:"Landis+Gyr Revelo Electric Meter",description:"Animated Revelo smart meter: National Grid usage and billing, live demand and circuits from a Leviton LDATA panel.",editor:{integrations:["national_grid_us"],roles:[{name:"power",label:"Live power sensor (default: LDATA grid CT or panel total)",domain:["sensor"]},{name:"daily",label:"Energy today sensor (default: LDATA daily consumption)",domain:["sensor"]},{name:"reading",label:"Meter register / lifetime kWh sensor",domain:["sensor"]},{name:"usage_bill",label:"Last billing usage",domain:["sensor"]},{name:"cost_bill",label:"Last billing cost",domain:["sensor"]},{name:"rate",label:"Average cost per kWh",domain:["sensor"]},{name:"bill_amount",label:"Current bill amount",domain:["sensor"]}],extra:[{name:"panel",selector:{device:{filter:[{integration:"ldata"}]}}},{name:"meter_reading",selector:{number:{mode:"box",step:1,min:0,unit_of_measurement:"kWh"}}},{name:"meter_reading_date",selector:{date:{}}},{name:"reading_offset",selector:{number:{mode:"box",step:.1,unit_of_measurement:"kWh"}}},{name:"circuits",selector:{number:{min:0,max:20,mode:"box"}}},{name:"history_days",selector:{number:{min:0,max:31,mode:"box"}}}],labels:{device:"National Grid electric meter",panel:"Leviton LDATA panel",meter_reading:"Your meter reading (kWh)",meter_reading_date:"Date of that reading",reading_offset:"Fine adjustment",circuits:"Circuits to list",history_days:"Days of history"},helpers:{meter_reading:'The number next to "kWh" on the meter display (or "Present reading" on your bill). The card keeps counting from there.',reading_offset:"Optional kWh added on top, if the display drifts from your meter."}}},{type:"ac250-gas-meter-card",ctor:E2,name:"American Meter AC-250 Gas Meter",description:"Animated Honeywell / American Meter AC-250: turning pointer index, spinning test dials, National Grid usage and cost, live burner data from ViCare.",editor:{integrations:["national_grid_us"],roles:[{name:"burner",label:"Boiler burner sensor (ViCare)",domain:["binary_sensor"]},{name:"modulation",label:"Burner modulation (ViCare)",domain:["sensor"]},{name:"gas_heating_today",label:"Heating gas today (ViCare)",domain:["sensor"]},{name:"gas_dhw_today",label:"Hot water gas today (ViCare)",domain:["sensor"]},{name:"gas_total_today",label:"Total gas today (ViCare)",domain:["sensor"]},{name:"reading",label:"Meter register sensor (ft\xB3, CCF, m\xB3 or therms)",domain:["sensor"]},{name:"flow",label:"Live gas flow sensor (ft\xB3/h)",domain:["sensor"]},{name:"usage_bill",label:"Last billing usage",domain:["sensor"]},{name:"cost_bill",label:"Last billing cost",domain:["sensor"]},{name:"rate",label:"Average cost per therm",domain:["sensor"]}],extra:[{name:"boiler",selector:{device:{filter:[{integration:"vicare"}]}}},{name:"boiler_input",selector:{number:{min:2e4,max:4e5,step:1e3,mode:"box",unit_of_measurement:"BTU/h"}}},{name:"meter_reading",selector:{number:{mode:"box",step:1,min:0,unit_of_measurement:"CCF"}}},{name:"meter_reading_date",selector:{date:{}}},{name:"therm_factor",selector:{number:{min:.9,max:1.2,step:.001,mode:"box"}}},{name:"burners",selector:{entity:{multiple:!0,domain:["climate","water_heater","binary_sensor","switch","input_boolean"]}}},{name:"burner_cfh",selector:{number:{min:5,max:250,mode:"box",unit_of_measurement:"ft\xB3/h"}}},{name:"reading_offset",selector:{number:{mode:"box",step:1,unit_of_measurement:"CCF"}}},{name:"ert",selector:{boolean:{}}},{name:"dial_animation",selector:{select:{mode:"dropdown",options:[{value:"replay",label:"Replay the day\u2019s gas every minute"},{value:"live",label:"Real time only"}]}}},{name:"history_days",selector:{number:{min:0,max:31,mode:"box"}}}],labels:{device:"National Grid gas meter",boiler:"Viessmann boiler (ViCare)",boiler_input:"Boiler input rating",meter_reading:"Your meter reading (the four dials, CCF)",meter_reading_date:"Date of that reading",burners:"Other gas appliances (without ViCare)",burner_cfh:"Flow per running appliance",therm_factor:"Therm factor (therms per CCF, from your bill)",reading_offset:"Fine adjustment",ert:"Show ERT radio module",dial_animation:"Dial animation",history_days:"Days of history"},helpers:{boiler_input:"Full-fire input from the boiler rating plate (e.g. 120,000 for a Vitodens 100-W B1HA 120). Used to estimate flow from burner modulation.",meter_reading:'Read the four large dials left to right (or "Present reading" on your bill). The card keeps counting from there.',burners:"Only needed without ViCare: entities that mean gas is burning, e.g. a thermostat that is heating.",dial_animation:"At real speed the dials barely move (the 1,000 dial turns about 17\xB0 an hour at 50 ft\xB3/h), so by default they replay the day\u2019s gas once a minute."}}},{type:"samsung-s95b-card",ctor:N2,name:"Samsung S95B QD-OLED TV",description:"Animated Samsung S95BA / S95BD TV (samsungtv, SmartThings or samsungtv_smart): live screen, inputs, volume, remote.",editor:{integrations:["samsungtv","samsungtv_smart","smartthings"],roles:[{name:"media",label:"Media player",domain:["media_player"]},{name:"remote",label:"Remote (for the d-pad)",domain:["remote"]},{name:"picture_mode",label:"Picture mode select (SmartThings)",domain:["select"]},{name:"channel",label:"TV channel sensor (SmartThings)",domain:["sensor"]},{name:"channel_name",label:"TV channel / app sensor (SmartThings)",domain:["sensor"]}],extra:[{name:"model",selector:{select:{mode:"dropdown",options:[{value:"S95BA",label:"S95BA"},{value:"S95BD",label:"S95BD (with Slim Fit camera)"}]}}},{name:"size",selector:{select:{mode:"dropdown",options:[{value:"55",label:'55"'},{value:"65",label:'65"'}]}}},{name:"show_camera",selector:{boolean:{}}},{name:"mac",selector:{text:{}}}],labels:{model:"Model",size:"Screen size",show_camera:"Show the Slim Fit camera",mac:"MAC address for Wake-on-LAN (optional)"},helpers:{size:'Read from the model number (QN55\u2026 / QN65\u2026) when left empty. The stand is the same on both sizes, so it looks wider under the 55".',mac:"Only needed if the integration cannot turn the TV on and wake_on_lan is set up."}}}];for(let e of _7)customElements.get(e.type)||customElements.define(e.type,e.ctor),n0(`${e.type}-editor`,e.editor),window.customCards=window.customCards||[],window.customCards.some(L=>L.type===e.type)||window.customCards.push({type:e.type,name:e.name,description:e.description,preview:!0,documentationURL:"https://github.com/kedube/ha-animated-appliances"});console.info("%c ANIMATED APPLIANCES %c v0.00 ","color:#fff;background:#3d8bfd;font-weight:700;border-radius:4px 0 0 4px;padding:2px 4px","color:#3d8bfd;background:#eef4ff;border-radius:0 4px 4px 0;padding:2px 4px");
