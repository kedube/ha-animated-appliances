/*! ha-animated-appliances 1.08 | AGPL-3.0-only | https://github.com/kedube/ha-animated-appliances */
var S9=globalThis,Z9=S9.ShadowRoot&&(S9.ShadyCSS===void 0||S9.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,T8=Symbol(),Wr=new WeakMap,B4=class{constructor(C,e,t){if(this._$cssResult$=!0,t!==T8)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=C,this.t=e}get styleSheet(){let C=this.o,e=this.t;if(Z9&&C===void 0){let t=e!==void 0&&e.length===1;t&&(C=Wr.get(e)),C===void 0&&((this.o=C=new CSSStyleSheet).replaceSync(this.cssText),t&&Wr.set(e,C))}return C}toString(){return this.cssText}},_1=i=>new B4(typeof i=="string"?i:i+"",void 0,T8),G=(i,...C)=>{let e=i.length===1?i[0]:C.reduce((t,r,o)=>t+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+i[o+1],i[0]);return new B4(e,i,T8)},Gr=(i,C)=>{if(Z9)i.adoptedStyleSheets=C.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of C){let t=document.createElement("style"),r=S9.litNonce;r!==void 0&&t.setAttribute("nonce",r),t.textContent=e.cssText,i.appendChild(t)}},R8=Z9?i=>i:i=>i instanceof CSSStyleSheet?(C=>{let e="";for(let t of C.cssRules)e+=t.cssText;return _1(e)})(i):i;var{is:Rn,defineProperty:Pn,getOwnPropertyDescriptor:Fn,getOwnPropertyNames:Bn,getOwnPropertySymbols:En,getPrototypeOf:Dn}=Object,_9=globalThis,Ur=_9.trustedTypes,zn=Ur?Ur.emptyScript:"",In=_9.reactiveElementPolyfillSupport,E4=(i,C)=>i,P8={toAttribute(i,C){switch(C){case Boolean:i=i?zn:null;break;case Object:case Array:i=i==null?i:JSON.stringify(i)}return i},fromAttribute(i,C){let e=i;switch(C){case Boolean:e=i!==null;break;case Number:e=i===null?null:Number(i);break;case Object:case Array:try{e=JSON.parse(i)}catch{e=null}}return e}},Kr=(i,C)=>!Rn(i,C),qr={attribute:!0,type:String,converter:P8,reflect:!1,useDefault:!1,hasChanged:Kr};Symbol.metadata??=Symbol("metadata"),_9.litPropertyMetadata??=new WeakMap;var W5=class extends HTMLElement{static addInitializer(C){this._$Ei(),(this.l??=[]).push(C)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(C,e=qr){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(C)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(C,e),!e.noAccessor){let t=Symbol(),r=this.getPropertyDescriptor(C,t,e);r!==void 0&&Pn(this.prototype,C,r)}}static getPropertyDescriptor(C,e,t){let{get:r,set:o}=Fn(this.prototype,C)??{get(){return this[e]},set(a){this[e]=a}};return{get:r,set(a){let H=r?.call(this);o?.call(this,a),this.requestUpdate(C,H,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(C){return this.elementProperties.get(C)??qr}static _$Ei(){if(this.hasOwnProperty(E4("elementProperties")))return;let C=Dn(this);C.finalize(),C.l!==void 0&&(this.l=[...C.l]),this.elementProperties=new Map(C.elementProperties)}static finalize(){if(this.hasOwnProperty(E4("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(E4("properties"))){let e=this.properties,t=[...Bn(e),...En(e)];for(let r of t)this.createProperty(r,e[r])}let C=this[Symbol.metadata];if(C!==null){let e=litPropertyMetadata.get(C);if(e!==void 0)for(let[t,r]of e)this.elementProperties.set(t,r)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let r=this._$Eu(e,t);r!==void 0&&this._$Eh.set(r,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(C){let e=[];if(Array.isArray(C)){let t=new Set(C.flat(1/0).reverse());for(let r of t)e.unshift(R8(r))}else C!==void 0&&e.push(R8(C));return e}static _$Eu(C,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof C=="string"?C.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(C=>this.enableUpdating=C),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(C=>C(this))}addController(C){(this._$EO??=new Set).add(C),this.renderRoot!==void 0&&this.isConnected&&C.hostConnected?.()}removeController(C){this._$EO?.delete(C)}_$E_(){let C=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(C.set(t,this[t]),delete this[t]);C.size>0&&(this._$Ep=C)}createRenderRoot(){let C=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Gr(C,this.constructor.elementStyles),C}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(C=>C.hostConnected?.())}enableUpdating(C){}disconnectedCallback(){this._$EO?.forEach(C=>C.hostDisconnected?.())}attributeChangedCallback(C,e,t){this._$AK(C,t)}_$ET(C,e){let t=this.constructor.elementProperties.get(C),r=this.constructor._$Eu(C,t);if(r!==void 0&&t.reflect===!0){let o=(t.converter?.toAttribute!==void 0?t.converter:P8).toAttribute(e,t.type);this._$Em=C,o==null?this.removeAttribute(r):this.setAttribute(r,o),this._$Em=null}}_$AK(C,e){let t=this.constructor,r=t._$Eh.get(C);if(r!==void 0&&this._$Em!==r){let o=t.getPropertyOptions(r),a=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:P8;this._$Em=r;let H=a.fromAttribute(e,o.type);this[r]=H??this._$Ej?.get(r)??H,this._$Em=null}}requestUpdate(C,e,t,r=!1,o){if(C!==void 0){let a=this.constructor;if(r===!1&&(o=this[C]),t??=a.getPropertyOptions(C),!((t.hasChanged??Kr)(o,e)||t.useDefault&&t.reflect&&o===this._$Ej?.get(C)&&!this.hasAttribute(a._$Eu(C,t))))return;this.C(C,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(C,e,{useDefault:t,reflect:r,wrapped:o},a){t&&!(this._$Ej??=new Map).has(C)&&(this._$Ej.set(C,a??e??this[C]),o!==!0||a!==void 0)||(this._$AL.has(C)||(this.hasUpdated||t||(e=void 0),this._$AL.set(C,e)),r===!0&&this._$Em!==C&&(this._$Eq??=new Set).add(C))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let C=this.scheduleUpdate();return C!=null&&await C,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,o]of this._$Ep)this[r]=o;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[r,o]of t){let{wrapped:a}=o,H=this[r];a!==!0||this._$AL.has(r)||H===void 0||this.C(r,void 0,o,H)}}let C=!1,e=this._$AL;try{C=this.shouldUpdate(e),C?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw C=!1,this._$EM(),t}C&&this._$AE(e)}willUpdate(C){}_$AE(C){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(C)),this.updated(C)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(C){return!0}update(C){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(C){}firstUpdated(C){}};W5.elementStyles=[],W5.shadowRootOptions={mode:"open"},W5[E4("elementProperties")]=new Map,W5[E4("finalized")]=new Map,In?.({ReactiveElement:W5}),(_9.reactiveElementVersions??=[]).push("2.1.2");var N8=globalThis,jr=i=>i,w9=N8.trustedTypes,Qr=w9?w9.createPolicy("lit-html",{createHTML:i=>i}):void 0,rC="$lit$",p0=`lit$${Math.random().toFixed(9).slice(2)}$`,CC="?"+p0,Nn=`<${CC}>`,j0=document,z4=()=>j0.createComment(""),I4=i=>i===null||typeof i!="object"&&typeof i!="function",W8=Array.isArray,Wn=i=>W8(i)||typeof i?.[Symbol.iterator]=="function",F8=`[ 	
\f\r]`,D4=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Yr=/-->/g,Xr=/>/g,q0=RegExp(`>|${F8}(?:([^\\s"'>=/]+)(${F8}*=${F8}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Jr=/'/g,eC=/"/g,iC=/^(?:script|style|textarea|title)$/i,G8=i=>(C,...e)=>({_$litType$:i,strings:C,values:e}),x=G8(1),g=G8(2),cp=G8(3),Q0=Symbol.for("lit-noChange"),b=Symbol.for("lit-nothing"),tC=new WeakMap,K0=j0.createTreeWalker(j0,129);function oC(i,C){if(!W8(i)||!i.hasOwnProperty("raw"))throw Error("invalid template strings array");return Qr!==void 0?Qr.createHTML(C):C}var Gn=(i,C)=>{let e=i.length-1,t=[],r,o=C===2?"<svg>":C===3?"<math>":"",a=D4;for(let H=0;H<e;H++){let V=i[H],n,L,s=-1,l=0;for(;l<V.length&&(a.lastIndex=l,L=a.exec(V),L!==null);)l=a.lastIndex,a===D4?L[1]==="!--"?a=Yr:L[1]!==void 0?a=Xr:L[2]!==void 0?(iC.test(L[2])&&(r=RegExp("</"+L[2],"g")),a=q0):L[3]!==void 0&&(a=q0):a===q0?L[0]===">"?(a=r??D4,s=-1):L[1]===void 0?s=-2:(s=a.lastIndex-L[2].length,n=L[1],a=L[3]===void 0?q0:L[3]==='"'?eC:Jr):a===eC||a===Jr?a=q0:a===Yr||a===Xr?a=D4:(a=q0,r=void 0);let d=a===q0&&i[H+1].startsWith("/>")?" ":"";o+=a===D4?V+Nn:s>=0?(t.push(n),V.slice(0,s)+rC+V.slice(s)+p0+d):V+p0+(s===-2?H:d)}return[oC(i,o+(i[e]||"<?>")+(C===2?"</svg>":C===3?"</math>":"")),t]},N4=class i{constructor({strings:C,_$litType$:e},t){let r;this.parts=[];let o=0,a=0,H=C.length-1,V=this.parts,[n,L]=Gn(C,e);if(this.el=i.createElement(n,t),K0.currentNode=this.el.content,e===2||e===3){let s=this.el.content.firstChild;s.replaceWith(...s.childNodes)}for(;(r=K0.nextNode())!==null&&V.length<H;){if(r.nodeType===1){if(r.hasAttributes())for(let s of r.getAttributeNames())if(s.endsWith(rC)){let l=L[a++],d=r.getAttribute(s).split(p0),p=/([.?@])?(.*)/.exec(l);V.push({type:1,index:o,name:p[2],strings:d,ctor:p[1]==="."?E8:p[1]==="?"?D8:p[1]==="@"?z8:z3}),r.removeAttribute(s)}else s.startsWith(p0)&&(V.push({type:6,index:o}),r.removeAttribute(s));if(iC.test(r.tagName)){let s=r.textContent.split(p0),l=s.length-1;if(l>0){r.textContent=w9?w9.emptyScript:"";for(let d=0;d<l;d++)r.append(s[d],z4()),K0.nextNode(),V.push({type:2,index:++o});r.append(s[l],z4())}}}else if(r.nodeType===8)if(r.data===CC)V.push({type:2,index:o});else{let s=-1;for(;(s=r.data.indexOf(p0,s+1))!==-1;)V.push({type:7,index:o}),s+=p0.length-1}o++}}static createElement(C,e){let t=j0.createElement("template");return t.innerHTML=C,t}};function D3(i,C,e=i,t){if(C===Q0)return C;let r=t!==void 0?e._$Co?.[t]:e._$Cl,o=I4(C)?void 0:C._$litDirective$;return r?.constructor!==o&&(r?._$AO?.(!1),o===void 0?r=void 0:(r=new o(i),r._$AT(i,e,t)),t!==void 0?(e._$Co??=[])[t]=r:e._$Cl=r),r!==void 0&&(C=D3(i,r._$AS(i,C.values),r,t)),C}var B8=class{constructor(C,e){this._$AV=[],this._$AN=void 0,this._$AD=C,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(C){let{el:{content:e},parts:t}=this._$AD,r=(C?.creationScope??j0).importNode(e,!0);K0.currentNode=r;let o=K0.nextNode(),a=0,H=0,V=t[0];for(;V!==void 0;){if(a===V.index){let n;V.type===2?n=new W4(o,o.nextSibling,this,C):V.type===1?n=new V.ctor(o,V.name,V.strings,this,C):V.type===6&&(n=new I8(o,this,C)),this._$AV.push(n),V=t[++H]}a!==V?.index&&(o=K0.nextNode(),a++)}return K0.currentNode=j0,r}p(C){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(C,t,e),e+=t.strings.length-2):t._$AI(C[e])),e++}},W4=class i{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(C,e,t,r){this.type=2,this._$AH=b,this._$AN=void 0,this._$AA=C,this._$AB=e,this._$AM=t,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let C=this._$AA.parentNode,e=this._$AM;return e!==void 0&&C?.nodeType===11&&(C=e.parentNode),C}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(C,e=this){C=D3(this,C,e),I4(C)?C===b||C==null||C===""?(this._$AH!==b&&this._$AR(),this._$AH=b):C!==this._$AH&&C!==Q0&&this._(C):C._$litType$!==void 0?this.$(C):C.nodeType!==void 0?this.T(C):Wn(C)?this.k(C):this._(C)}O(C){return this._$AA.parentNode.insertBefore(C,this._$AB)}T(C){this._$AH!==C&&(this._$AR(),this._$AH=this.O(C))}_(C){this._$AH!==b&&I4(this._$AH)?this._$AA.nextSibling.data=C:this.T(j0.createTextNode(C)),this._$AH=C}$(C){let{values:e,_$litType$:t}=C,r=typeof t=="number"?this._$AC(C):(t.el===void 0&&(t.el=N4.createElement(oC(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===r)this._$AH.p(e);else{let o=new B8(r,this),a=o.u(this.options);o.p(e),this.T(a),this._$AH=o}}_$AC(C){let e=tC.get(C.strings);return e===void 0&&tC.set(C.strings,e=new N4(C)),e}k(C){W8(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,r=0;for(let o of C)r===e.length?e.push(t=new i(this.O(z4()),this.O(z4()),this,this.options)):t=e[r],t._$AI(o),r++;r<e.length&&(this._$AR(t&&t._$AB.nextSibling,r),e.length=r)}_$AR(C=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);C!==this._$AB;){let t=jr(C).nextSibling;jr(C).remove(),C=t}}setConnected(C){this._$AM===void 0&&(this._$Cv=C,this._$AP?.(C))}},z3=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(C,e,t,r,o){this.type=1,this._$AH=b,this._$AN=void 0,this.element=C,this.name=e,this._$AM=r,this.options=o,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=b}_$AI(C,e=this,t,r){let o=this.strings,a=!1;if(o===void 0)C=D3(this,C,e,0),a=!I4(C)||C!==this._$AH&&C!==Q0,a&&(this._$AH=C);else{let H=C,V,n;for(C=o[0],V=0;V<o.length-1;V++)n=D3(this,H[t+V],e,V),n===Q0&&(n=this._$AH[V]),a||=!I4(n)||n!==this._$AH[V],n===b?C=b:C!==b&&(C+=(n??"")+o[V+1]),this._$AH[V]=n}a&&!r&&this.j(C)}j(C){C===b?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,C??"")}},E8=class extends z3{constructor(){super(...arguments),this.type=3}j(C){this.element[this.name]=C===b?void 0:C}},D8=class extends z3{constructor(){super(...arguments),this.type=4}j(C){this.element.toggleAttribute(this.name,!!C&&C!==b)}},z8=class extends z3{constructor(C,e,t,r,o){super(C,e,t,r,o),this.type=5}_$AI(C,e=this){if((C=D3(this,C,e,0)??b)===Q0)return;let t=this._$AH,r=C===b&&t!==b||C.capture!==t.capture||C.once!==t.once||C.passive!==t.passive,o=C!==b&&(t===b||r);r&&this.element.removeEventListener(this.name,this,t),o&&this.element.addEventListener(this.name,this,C),this._$AH=C}handleEvent(C){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,C):this._$AH.handleEvent(C)}},I8=class{constructor(C,e,t){this.element=C,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(C){D3(this,C)}};var Un=N8.litHtmlPolyfillSupport;Un?.(N4,W4),(N8.litHtmlVersions??=[]).push("3.3.3");var aC=(i,C,e)=>{let t=e?.renderBefore??C,r=t._$litPart$;if(r===void 0){let o=e?.renderBefore??null;t._$litPart$=r=new W4(C.insertBefore(z4(),o),o,void 0,e??{})}return r._$AI(i),r};var U8=globalThis,P2=class extends W5{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let C=super.createRenderRoot();return this.renderOptions.renderBefore??=C.firstChild,C}update(C){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(C),this._$Do=aC(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Q0}};P2._$litElement$=!0,P2.finalized=!0,U8.litElementHydrateSupport?.({LitElement:P2});var qn=U8.litElementPolyfillSupport;qn?.({LitElement:P2});(U8.litElementVersions??=[]).push("4.2.2");function z(i,C="icon"){return x`<svg class=${C} viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d=${i}></path></svg>`}var G4=(i,C,e)=>Math.min(e,Math.max(C,i));function HC(i,C){customElements.get(i)||customElements.define(i,C)}var U4=class extends P2{constructor(){super();this.onDown=e=>{if(this.disabled)return;let t=e.currentTarget;t.setPointerCapture(e.pointerId);let r=e.clientX,o=e.clientY,a=e.pointerType==="mouse",H=s=>{if(!a){if(Math.abs(s.clientY-o)>8&&Math.abs(s.clientY-o)>Math.abs(s.clientX-r)){n(!1);return}Math.abs(s.clientX-r)>4&&(a=!0)}a&&(this._drag=this.valueAt(s.clientX),this.emit("value-changing",this._drag))},V=s=>{this._drag=this.valueAt(s.clientX),n(!0)},n=s=>{t.removeEventListener("pointermove",H),t.removeEventListener("pointerup",V),t.removeEventListener("pointercancel",L),s&&this._drag!==void 0&&this._drag!==this.value&&(this.value=this._drag,this.emit("value-changed",this._drag)),this._drag=void 0},L=()=>n(!1);t.addEventListener("pointermove",H),t.addEventListener("pointerup",V),t.addEventListener("pointercancel",L),a&&(this._drag=this.valueAt(e.clientX),this.emit("value-changing",this._drag))};this.onKey=e=>{let t=Math.max(this.step,(this.max-this.min)/10),r={ArrowRight:this.step,ArrowUp:this.step,ArrowLeft:-this.step,ArrowDown:-this.step,PageUp:t,PageDown:-t},o;e.key in r?o=this.value+r[e.key]:e.key==="Home"?o=this.min:e.key==="End"&&(o=this.max),o!==void 0&&(e.preventDefault(),o=G4(Math.round(o/this.step)*this.step,this.min,this.max),o!==this.value&&(this.value=o,this.emit("value-changed",o)))};this.min=0,this.max=100,this.step=1,this.value=0,this.segments=!1,this.disabled=!1,this.label="",this.unit="",this.inline=!1,this.novalue=!1,this._drag=void 0}get shown(){return this._drag??this.value}frac(e){return this.max===this.min?0:(G4(e,this.min,this.max)-this.min)/(this.max-this.min)}valueAt(e){let t=this.renderRoot.querySelector(".track").getBoundingClientRect(),r=G4((e-t.left)/t.width,0,1);if(this.segments){let a=Math.round((this.max-this.min)/this.step)+1,H=G4(Math.floor(r*a),0,a-1);return this.min+H*this.step}let o=this.min+r*(this.max-this.min);return G4(Math.round(o/this.step)*this.step,this.min,this.max)}emit(e,t){this.dispatchEvent(new CustomEvent(e,{detail:{value:t},bubbles:!0,composed:!0}))}render(){let e=this.shown,t=this.frac(e),r=o=>this.step<1?o.toFixed(1):String(Math.round(o));if(this.segments){let o=Math.round((this.max-this.min)/this.step)+1,a=Array.from({length:o},(H,V)=>this.min+V*this.step);return x`<div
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
          ${a.map(H=>x`<div class="seg ${H<=e?"on":""} ${H===e?"cur":""}"></div>`)}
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
        <span>${this.inline?this.label:""}</span><span class="v">${this.novalue&&this._drag===void 0?"":`${r(e)}${this.unit}`}</span>
      </div>
    </div>`}willUpdate(e){e.has("value")&&this._drag}};U4.properties={min:{type:Number},max:{type:Number},step:{type:Number},value:{type:Number},marker:{type:Number},segments:{type:Boolean},disabled:{type:Boolean,reflect:!0},label:{type:String},unit:{type:String},inline:{type:Boolean},novalue:{type:Boolean},_drag:{state:!0}},U4.styles=G`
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
  `;HC("aa-slider",U4);var q4=class extends P2{constructor(){super(),this.options=[],this.value="",this.disabled=!1,this.label=""}render(){let C=this.options.length||1,e=this.options.findIndex(t=>t.value===this.value);return x`<div class="wrap" role="radiogroup" aria-label=${this.label}>
      ${e>=0?x`<div
            class="hl"
            style="left:calc(4px + (100% - 8px) * ${e} / ${C});width:calc((100% - 8px) / ${C} - 2px)"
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
    </div>`}pick(C){C!==this.value&&(this.value=C,this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:C},bubbles:!0,composed:!0})))}};q4.properties={options:{attribute:!1},value:{type:String},disabled:{type:Boolean,reflect:!0},label:{type:String}},q4.styles=G`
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
  `;HC("aa-segmented",q4);var VC;async function Kn(){customElements.get("ha-form")||(VC??=(async()=>{try{await(await(await window.loadCardHelpers?.())?.createCardElement({type:"entities",entities:[]}))?.constructor?.getConfigElement?.()}catch{}})(),await VC)}var jn={device:"Device",entity:"Primary entity (optional, instead of device)",name:"Name (optional)",show_header:"Show header",show_stats:"Show readouts",show_controls:"Show controls",animations:"Animations",demo:"Demo mode (simulated data)",stage_tap:"Tapping the appliance",layout:"Layout",entities:"Entity overrides"};function nC(i,C){if(customElements.get(i))return;class e extends P2{constructor(){super();this.computeLabel=o=>C.roles.find(H=>H.name===o.name)?.label??C.labels?.[o.name]??jn[o.name]??o.title??o.name;this.computeHelper=o=>C.helpers?.[o.name];this.changed=o=>{o.stopPropagation();let a={...o.detail.value},H={show_header:!0,show_stats:!0,show_controls:!0,animations:!0,stage_tap:"more-info",demo:!1};for(let[V,n]of Object.entries(H))a[V]===n&&delete a[V];if(a.entities){let V=Object.fromEntries(Object.entries(a.entities).filter(([,n])=>!!n));Object.keys(V).length?a.entities=V:delete a.entities}a.name||delete a.name,this._config=a,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:a},bubbles:!0,composed:!0}))};this._ready=!!customElements.get("ha-form"),this._ready||Kn().then(()=>this._ready=!0)}setConfig(o){this._config=o}schema(){return[{name:"device",selector:{device:{filter:C.integrations.map(a=>({integration:a}))}}},{name:"name",selector:{text:{}}},{type:"grid",name:"",schema:[{name:"show_header",selector:{boolean:{}}},{name:"show_stats",selector:{boolean:{}}},{name:"show_controls",selector:{boolean:{}}},{name:"animations",selector:{boolean:{}}}]},{name:"stage_tap",selector:{select:{mode:"dropdown",options:[{value:"more-info",label:"Open details"},{value:"toggle",label:"Toggle power"},{value:"none",label:"Nothing"}]}}},...C.extra??[],{type:"expandable",name:"entities",title:"Entity overrides (only if auto-detection picks the wrong one)",schema:C.roles.map(a=>({name:a.name,selector:{entity:{domain:a.domain}}}))},{name:"demo",selector:{boolean:{}}}]}render(){if(!this.hass||!this._config)return b;if(!this._ready)return x`<div class="hint">Loading editor…</div>`;let o={show_header:!0,show_stats:!0,show_controls:!0,animations:!0,stage_tap:"more-info",...this._config};return x`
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
      `}}e.properties={hass:{attribute:!1},_config:{state:!0},_ready:{state:!0}},e.styles=G`
      .hint {
        color: var(--secondary-text-color);
        font-size: 0.85rem;
        margin: 4px 0 12px;
      }
    `,customElements.define(i,e)}var Qn="unavailable",Yn="unknown";function o1(i){return!!i&&i.state!==Qn&&i.state!==Yn}function LC(i,C){let[e,t]=C.split(".",2);return{entityId:C,domain:e,objectId:t??"",reg:i.entities?.[C],state:i.states[C]}}function sC(i,C){if(C.device&&i.devices?.[C.device])return C.device;if(C.entity)return i.entities?.[C.entity]?.device_id}function G2(i,C){let e=[];for(let t of Object.values(i.entities??{}))t.device_id===C&&i.states[t.entity_id]&&e.push(LC(i,t.entity_id));return e}function q8(i,C){let e=C.split(".",2)[1];return e?Object.keys(i.states).filter(t=>t.split(".",2)[1]?.startsWith(e)).map(t=>LC(i,t)):[]}function Xn(i,C){if(!C.domains.includes(i.domain)||C.platforms&&i.reg?.platform&&!C.platforms.includes(i.reg.platform)||C.filter&&!C.filter(i))return 0;let e=0,t=i.reg?.translation_key;t&&C.keys?.includes(t)&&(e+=100);let r=i.state?.attributes.device_class;r&&C.deviceClasses?.includes(r)&&(e+=30),C.patterns?.some(H=>H.test(i.objectId))&&(e+=40);let o=i.reg?.name??i.state?.attributes.friendly_name??"";o&&C.names?.some(H=>H.test(o))&&(e+=20);let a=i.state?.attributes.unit_of_measurement;return e>0&&a&&C.units?.includes(a)&&(e+=5),e===0&&C.anyOfDomain&&(e=1),e>0&&i.reg?.hidden&&(e-=2),e}function K8(i,C,e,t={}){let r={},o=new Set;for(let[a,H]of Object.entries(t))H&&(r[a]=H,o.add(H));for(let a of Object.keys(e)){if(r[a])continue;let H=e[a],V,n=0;for(let L of C){if(!H.shared&&o.has(L.entityId))continue;let s=Xn(L,H);s>n&&(V=L,n=s)}V&&(r[a]=V.entityId,H.shared||o.add(V.entityId))}return r}function j1(i,C,e){let t=new Map;for(let o of Object.values(i.entities??{}))!o.device_id||!o.platform||!C.includes(o.platform)||t.set(o.device_id,!0);let r=[];for(let o of t.keys()){let a=i.devices?.[o];if(!a)continue;let H={manufacturer:(a.manufacturer??"").toLowerCase(),model:(a.model??"").toLowerCase(),modelId:(a.model_id??"").toLowerCase(),name:(a.name_by_user??a.name??"").toLowerCase()};e(H)&&r.push(o)}return r}function MC(i,C){if(!C)return;let e=i.devices?.[C];return e&&(e.name_by_user||e.name)||void 0}var k9=new Set,O9=0,$9=0;function lC(i){let C=$9?Math.min((i-$9)/1e3,.1):.016666666666666666;$9=i;for(let e of k9)try{e(C,i)}catch(t){console.error("[animated-appliances] frame error",t)}O9=k9.size?requestAnimationFrame(lC):0,O9||($9=0)}function dC(i){return k9.add(i),O9||(O9=requestAnimationFrame(lC)),()=>{k9.delete(i)}}var pC=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,T9=class{constructor(C,e){this.el=C;this.cb=e;this.inView=!1;this.onDoc=()=>this.emit();this.visible=!1}start(){if(typeof IntersectionObserver>"u"){this.inView=!0,this.emit();return}this.io=new IntersectionObserver(C=>{for(let e of C)this.inView=e.isIntersecting;this.emit()},{rootMargin:"64px"}),this.io.observe(this.el),document.addEventListener("visibilitychange",this.onDoc)}stop(){this.io?.disconnect(),this.io=void 0,document.removeEventListener("visibilitychange",this.onDoc),this.inView=!1,this.emit()}emit(){let C=this.inView&&document.visibilityState!=="hidden";C!==this.visible&&(this.visible=C,this.cb(C))}},R9=class{constructor(C=0,e=6){this.speed=e;this.value=C}step(C,e){let t=1-Math.exp(-this.speed*e);return this.value+=(C-this.value)*t,Math.abs(C-this.value)<1e-4&&(this.value=C),this.value}};function G5(i,C=0){let e=Math.floor(i),t=i-e,r=a=>{let H=Math.sin((a+C*57.13)*127.1)*43758.5453;return H-Math.floor(H)},o=t*t*(3-2*t);return(r(e)*(1-o)+r(e+1)*o)*2-1}var j8=class{constructor(C){this.cfg=C;this.particles=[];this.carry=0}},cC=new Map;function Jn(i,C){let e=`${C}|${i}`,t=cC.get(e);if(t)return t;t=document.createElement("canvas");let r=64;t.width=t.height=r;let o=t.getContext("2d");if(C==="drop"){let a=o.createRadialGradient(r*.42,r*.4,1,r/2,r/2,r/2);a.addColorStop(0,"rgba(255,255,255,0.95)"),a.addColorStop(.25,`rgba(${i},0.9)`),a.addColorStop(.85,`rgba(${i},0.55)`),a.addColorStop(1,`rgba(${i},0)`),o.fillStyle=a,o.beginPath(),o.arc(r/2,r/2,r/2,0,Math.PI*2),o.fill()}else{let a=o.createRadialGradient(r/2,r/2,0,r/2,r/2,r/2),H=C==="puff";a.addColorStop(0,`rgba(${i},1)`),a.addColorStop(H?.35:.5,`rgba(${i},${H?.55:.8})`),a.addColorStop(H?.7:.85,`rgba(${i},${H?.18:.2})`),a.addColorStop(1,`rgba(${i},0)`),o.fillStyle=a,o.fillRect(0,0,r,r)}return cC.set(e,t),t}var A5=(i,C)=>i+Math.random()*(C-i),P9=class{constructor(C,e,t){this.canvas=C;this.vbW=e;this.vbH=t;this.emitters=new Map;this.scale=1;this.dpr=1;this.time=0;this.ctx=C.getContext("2d"),this.resize()}resize(){let C=this.canvas.getBoundingClientRect();this.dpr=Math.min(window.devicePixelRatio||1,2);let e=Math.max(1,Math.round(C.width*this.dpr)),t=Math.max(1,Math.round(C.height*this.dpr));this.canvas.width!==e&&(this.canvas.width=e),this.canvas.height!==t&&(this.canvas.height=t),this.scale=e/this.vbW,this.vbH}set(C,e){let t=this.emitters.get(C);if(!e){t&&(t.cfg={...t.cfg,rate:0});return}t?t.cfg=e:this.emitters.set(C,new j8(e))}get active(){for(let C of this.emitters.values())if(C.cfg.rate>0||C.particles.length)return!0;return!1}clear(){for(let C of this.emitters.values())C.particles.length=0;this.draw()}burst(C,e=1,t){let r=this.emitters.get(C);if(!r)return;let o=r.cfg;for(let a=0;a<e;a++){let H=o.angle+A5(-(o.cone??0),o.cone??0),V=A5(o.speed[0],o.speed[1]);r.particles.push({x:(t?.x??o.x)+A5(-(o.spreadX??0),o.spreadX??0),y:(t?.y??o.y)+A5(-(o.spreadY??0),o.spreadY??0),vx:Math.cos(H)*V,vy:Math.sin(H)*V,age:0,life:A5(o.life[0],o.life[1]),seed:Math.random()*1e3})}}prewarm(C,e=1/30){for(let t=0;t<C;t+=e)this.update(e)}update(C){this.time+=C;for(let e of this.emitters.values()){let t=e.cfg;for(e.carry+=t.rate*C;e.carry>=1;){e.carry-=1;let n=t.angle+A5(-(t.cone??0),t.cone??0),L=A5(t.speed[0],t.speed[1]);e.particles.push({x:t.x+A5(-(t.spreadX??0),t.spreadX??0),y:t.y+A5(-(t.spreadY??0),t.spreadY??0),vx:Math.cos(n)*L,vy:Math.sin(n)*L,age:0,life:A5(t.life[0],t.life[1]),seed:Math.random()*1e3})}let r=t.drag??0,o=t.gravity?.[0]??0,a=t.gravity?.[1]??0,H=t.turbulence??0,V=[];for(let n of e.particles){if(n.age+=C,n.age>=n.life)continue;let L=Math.max(0,1-r*C);n.vx=n.vx*L+o*C,n.vy=n.vy*L+a*C,H&&(n.vx+=G5(this.time*.9+n.seed,1)*H*C*4,n.vy+=G5(this.time*.7+n.seed,2)*H*C*1.5),n.x+=n.vx*C,n.y+=n.vy*C,!(t.floorY!==void 0&&n.y>t.floorY)&&V.push(n)}e.particles=V}}draw(){let C=this.ctx;if(!C)return;C.setTransform(1,0,0,1,0,0),C.clearRect(0,0,this.canvas.width,this.canvas.height);let e=this.scale;for(let t of this.emitters.values()){let r=t.cfg;if(!t.particles.length)continue;if(C.save(),r.clip&&(C.beginPath(),C.rect(r.clip[0]*e,r.clip[1]*e,r.clip[2]*e,r.clip[3]*e),C.clip()),r.clipPath&&(C.setTransform(e,0,0,e,0,0),C.clip(r.clipPath),C.setTransform(1,0,0,1,0,0)),r.clipOut){let a=new Path2D;a.rect(-1e5,-1e5,2e5,2e5),a.addPath(r.clipOut),C.setTransform(e,0,0,e,0,0),C.clip(a,"evenodd"),C.setTransform(1,0,0,1,0,0)}C.globalCompositeOperation=r.blend??"source-over";let o=r.fadeIn??.15;if(r.kind==="ring"){let a=r.squash??1,H=(r.width??.8)*e;for(let V of t.particles){let n=V.age/V.life,L=r.alpha*(n<o?n/o:Math.pow(1-(n-o)/(1-o),1.6));if(L<=.004)continue;let s=(r.size[0]+(r.size[1]-r.size[0])*(1-Math.pow(1-n,2)))*e;C.lineWidth=H,C.strokeStyle=`rgba(${r.color},${Math.min(1,L).toFixed(3)})`,C.beginPath(),C.ellipse(V.x*e,V.y*e,s,s*a,0,0,Math.PI*2),C.stroke(),s>H*3&&(C.strokeStyle=`rgba(0,0,0,${Math.min(1,L*.35).toFixed(3)})`,C.beginPath(),C.ellipse(V.x*e,V.y*e,s-H*1.6,(s-H*1.6)*a,0,0,Math.PI*2),C.stroke())}}else if(r.kind==="streak"){C.lineCap="round";for(let a of t.particles){let H=a.age/a.life,V=r.alpha*(H<o?H/o:1-(H-o)/(1-o));if(V<=.004)continue;let n=r.trail??.11,L=(r.size[0]+(r.size[1]-r.size[0])*H)*e,s=a.x*e,l=a.y*e,d=(a.x-a.vx*n)*e,p=(a.y-a.vy*n)*e,c=C.createLinearGradient(d,p,s,l);c.addColorStop(0,`rgba(${r.color},0)`),c.addColorStop(1,`rgba(${r.color},${Math.min(1,V).toFixed(3)})`),C.strokeStyle=c,C.lineWidth=Math.max(.6,L),C.beginPath(),C.moveTo(d,p),C.lineTo(s,l),C.stroke()}}else{let a=Jn(r.color,r.kind);for(let H of t.particles){let V=H.age/H.life,n=r.alpha*(V<o?V/o:Math.pow(1-(V-o)/(1-o),1.2));if(n<=.003)continue;let L=(r.size[0]+(r.size[1]-r.size[0])*Math.sqrt(V))*e;if(C.globalAlpha=Math.min(1,n),r.kind==="drop"){let s=Math.min(1.8,1+Math.abs(H.vy)/260);C.drawImage(a,H.x*e-L,H.y*e-L*s,L*2,L*2*s)}else C.drawImage(a,H.x*e-L,H.y*e-L,L*2,L*2)}C.globalAlpha=1}C.restore()}}};var u1=G`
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
`;var mC="M9,5A4,4 0 0,1 13,9A4,4 0 0,1 9,13A4,4 0 0,1 5,9A4,4 0 0,1 9,5M9,15C11.67,15 17,16.34 17,19V21H1V19C1,16.34 6.33,15 9,15M16.76,5.36C18.78,7.56 18.78,10.61 16.76,12.63L15.08,10.94C15.92,9.76 15.92,8.23 15.08,7.05L16.76,5.36M20.07,2C24,6.05 23.97,12.11 20.07,16L18.44,14.37C21.21,11.19 21.21,6.65 18.44,3.63L20.07,2Z";var F9="M19,18.31V20A2,2 0 0,1 17,22H7A2,2 0 0,1 5,20V16.3C4.54,16.12 3.95,16 3,16A1,1 0 0,1 2,15A1,1 0 0,1 3,14C3.82,14 4.47,14.08 5,14.21V12.3C4.54,12.12 3.95,12 3,12A1,1 0 0,1 2,11A1,1 0 0,1 3,10C3.82,10 4.47,10.08 5,10.21V8.3C4.54,8.12 3.95,8 3,8A1,1 0 0,1 2,7A1,1 0 0,1 3,6C3.82,6 4.47,6.08 5,6.21V4A2,2 0 0,1 7,2H17A2,2 0 0,1 19,4V6.16C20.78,6.47 21.54,7.13 21.71,7.29C22.1,7.68 22.1,8.32 21.71,8.71C21.32,9.1 20.8,9.09 20.29,8.71V8.71C20.29,8.71 19.25,8 17,8C15.74,8 14.91,8.41 13.95,8.9C12.91,9.41 11.74,10 10,10C9.64,10 9.31,10 9,9.96V7.95C9.3,8 9.63,8 10,8C11.26,8 12.09,7.59 13.05,7.11C14.09,6.59 15.27,6 17,6V4H7V20H17V18C18.5,18 18.97,18.29 19,18.31M17,10C15.27,10 14.09,10.59 13.05,11.11C12.09,11.59 11.26,12 10,12C9.63,12 9.3,12 9,11.95V13.96C9.31,14 9.64,14 10,14C11.74,14 12.91,13.41 13.95,12.9C14.91,12.42 15.74,12 17,12C19.25,12 20.29,12.71 20.29,12.71V12.71C20.8,13.1 21.32,13.1 21.71,12.71C22.1,12.32 22.1,11.69 21.71,11.29C21.5,11.08 20.25,10 17,10M17,14C15.27,14 14.09,14.59 13.05,15.11C12.09,15.59 11.26,16 10,16C9.63,16 9.3,16 9,15.95V17.96C9.31,18 9.64,18 10,18C11.74,18 12.91,17.41 13.95,16.9C14.91,16.42 15.74,16 17,16C19.25,16 20.29,16.71 20.29,16.71V16.71C20.8,17.1 21.32,17.1 21.71,16.71C22.1,16.32 22.1,15.69 21.71,15.29C21.5,15.08 20.25,14 17,14Z";var Q8="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z";var B9="M16,20H20V16H16M16,14H20V10H16M10,8H14V4H10M16,8H20V4H16M10,14H14V10H10M4,14H8V10H4M4,20H8V16H4M10,20H14V16H10M4,8H8V4H4V8Z";var uC="M7 7.76V16.25H11.08L11.68 15.34C12.84 13.55 14.93 12.75 16.47 12.75C17 12.75 17.45 12.84 17.79 13C18.7 13.41 18.95 14.18 19 14.74C19.08 15.87 18.5 17.03 17.5 17.71C16.6 18.33 14.44 19 11.87 19C10.12 19 7.61 18.69 5.12 17.3C5.41 14.85 6 10.88 7 7.76M7 3C4 7.09 3 18.34 3 18.34C5.9 20.31 9.08 21 11.87 21C14.86 21 17.39 20.21 18.64 19.36C21.64 17.32 21.94 12.71 18.64 11.18C18 10.89 17.26 10.75 16.47 10.75C14.17 10.75 11.5 11.96 10 14.25H9V7.09H11L12 4L7 3Z";var K4="M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z";var Y0="M12,6V9L16,5L12,1V4A8,8 0 0,0 4,12C4,13.57 4.46,15.03 5.24,16.26L6.7,14.8C6.25,13.97 6,13 6,12A6,6 0 0,1 12,6M18.76,7.74L17.3,9.2C17.74,10.04 18,11 18,12A6,6 0 0,1 12,18V15L8,19L12,23V20A8,8 0 0,0 20,12C20,10.43 19.54,8.97 18.76,7.74Z";var I3="M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.67C6,21.4 6.6,22 7.33,22H16.67A1.33,1.33 0 0,0 18,20.67V5.33C18,4.6 17.4,4 16.67,4Z";var r5="M14 20H6V6H14M14.67 4H13V2H7V4H5.33C4.6 4 4 4.6 4 5.33V20.67C4 21.4 4.6 22 5.33 22H14.67C15.4 22 16 21.4 16 20.67V5.33C16 4.6 15.4 4 14.67 4M21 7H19V13H21V8M21 15H19V17H21V15Z";var Y8="M10,21H14A2,2 0 0,1 12,23A2,2 0 0,1 10,21M21,19V20H3V19L5,17V11C5,7.9 7.03,5.17 10,4.29C10,4.19 10,4.1 10,4A2,2 0 0,1 12,2A2,2 0 0,1 14,4C14,4.1 14,4.19 14,4.29C16.97,5.17 19,7.9 19,11V17L21,19M17,11A5,5 0 0,0 12,6A5,5 0 0,0 7,11V18H17V11M19.75,3.19L18.33,4.61C20.04,6.3 21,8.6 21,11H23C23,8.07 21.84,5.25 19.75,3.19M1,11H3C3,8.6 3.96,6.3 5.67,4.61L4.25,3.19C2.16,5.25 1,8.07 1,11Z";var AC="M14.88,16.29L13,18.17V14.41M13,5.83L14.88,7.71L13,9.58M17.71,7.71L12,2H11V9.58L6.41,5L5,6.41L10.59,12L5,17.58L6.41,19L11,14.41V22H12L17.71,16.29L13.41,12L17.71,7.71Z";var X8="M13,5.83L14.88,7.71L13.28,9.31L14.69,10.72L17.71,7.7L12,2H11V7.03L13,9.03M5.41,4L4,5.41L10.59,12L5,17.59L6.41,19L11,14.41V22H12L16.29,17.71L18.59,20L20,18.59M13,18.17V14.41L14.88,16.29";var hC="M8,14A3,3 0 0,1 5,17A3,3 0 0,1 2,14C2,13.23 2.29,12.53 2.76,12C2.29,11.47 2,10.77 2,10A3,3 0 0,1 5,7A3,3 0 0,1 8,10C9.33,10.08 10.67,10.17 12,10.17C13.33,10.17 14.67,10.08 16,10A3,3 0 0,1 19,7A3,3 0 0,1 22,10C22,10.77 21.71,11.47 21.24,12C21.71,12.53 22,13.23 22,14A3,3 0 0,1 19,17A3,3 0 0,1 16,14C14.67,13.92 13.33,13.83 12,13.83C10.67,13.83 9.33,13.92 8,14Z";var c0="M15,13H16.5V15.82L18.94,17.23L18.19,18.53L15,16.69V13M19,8H5V19H9.67C9.24,18.09 9,17.07 9,16A7,7 0 0,1 16,9C17.07,9 18.09,9.24 19,9.67V8M5,21C3.89,21 3,20.1 3,19V5C3,3.89 3.89,3 5,3H6V1H8V3H16V1H18V3H19A2,2 0 0,1 21,5V11.1C22.24,12.36 23,14.09 23,16A7,7 0 0,1 16,23C14.09,23 12.36,22.24 11.1,21H5M16,11.15A4.85,4.85 0 0,0 11.15,16C11.15,18.68 13.32,20.85 16,20.85A4.85,4.85 0 0,0 20.85,16C20.85,13.32 18.68,11.15 16,11.15Z";var j4="M9,10V12H7V10H9M13,10V12H11V10H13M17,10V12H15V10H17M19,3A2,2 0 0,1 21,5V19A2,2 0 0,1 19,21H5C3.89,21 3,20.1 3,19V5A2,2 0 0,1 5,3H6V1H8V3H16V1H18V3H19M19,19V8H5V19H19M9,14V16H7V14H9M13,14V16H11V14H13M17,14V16H15V14H17Z";var E9="M4,4H7L9,2H15L17,4H20A2,2 0 0,1 22,6V18A2,2 0 0,1 20,20H4A2,2 0 0,1 2,18V6A2,2 0 0,1 4,4M12,7A5,5 0 0,0 7,12A5,5 0 0,0 12,17A5,5 0 0,0 17,12A5,5 0 0,0 12,7M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9Z";var fC="M18.92 2C18.72 1.42 18.16 1 17.5 1H6.5C5.84 1 5.29 1.42 5.08 2L3 8V16C3 16.55 3.45 17 4 17H5C5.55 17 6 16.55 6 16V15H18V16C18 16.55 18.45 17 19 17H20C20.55 17 21 16.55 21 16V8L18.92 2M6.5 12C5.67 12 5 11.33 5 10.5S5.67 9 6.5 9 8 9.67 8 10.5 7.33 12 6.5 12M17.5 12C16.67 12 16 11.33 16 10.5S16.67 9 17.5 9 19 9.67 19 10.5 18.33 12 17.5 12M5 7L6.5 2.5H17.5L19 7H5M7 20H11V18L17 21H13V23L7 20Z";var Q4="M3,6H21V18H3V6M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9M7,8A2,2 0 0,1 5,10V14A2,2 0 0,1 7,16H17A2,2 0 0,1 19,14V10A2,2 0 0,1 17,8H7Z";var D9="M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z";var J8="M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z";var ee="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z";var z9="M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z";var I9="M12,1C8.14,1 5,4.14 5,8A7,7 0 0,0 12,15C15.86,15 19,11.87 19,8C19,4.14 15.86,1 12,1M12,3.15C14.67,3.15 16.85,5.32 16.85,8C16.85,10.68 14.67,12.85 12,12.85A4.85,4.85 0 0,1 7.15,8A4.85,4.85 0 0,1 12,3.15M11,5V8.69L14.19,10.53L14.94,9.23L12.5,7.82V5M15,16V19H3V21H15V24L19,20M19,20V24H21V16H19";var te="M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z";var vC="M12,3C10.89,3 10,3.89 10,5H3V19H2V21H22V19H21V5C21,3.89 20.11,3 19,3H12M12,5H19V19H12V5M5,11H7V13H5V11Z";var re="M16,12A2,2 0 0,1 18,10A2,2 0 0,1 20,12A2,2 0 0,1 18,14A2,2 0 0,1 16,12M10,12A2,2 0 0,1 12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12M4,12A2,2 0 0,1 6,10A2,2 0 0,1 8,12A2,2 0 0,1 6,14A2,2 0 0,1 4,12Z";var Y4="M12,11A1,1 0 0,0 11,12A1,1 0 0,0 12,13A1,1 0 0,0 13,12A1,1 0 0,0 12,11M12.5,2C17,2 17.11,5.57 14.75,6.75C13.76,7.24 13.32,8.29 13.13,9.22C13.61,9.42 14.03,9.73 14.35,10.13C18.05,8.13 22.03,8.92 22.03,12.5C22.03,17 18.46,17.1 17.28,14.73C16.78,13.74 15.72,13.3 14.79,13.11C14.59,13.59 14.28,14 13.88,14.34C15.87,18.03 15.08,22 11.5,22C7,22 6.91,18.42 9.27,17.24C10.25,16.75 10.69,15.71 10.89,14.79C10.4,14.59 9.97,14.27 9.65,13.87C5.96,15.85 2,15.07 2,11.5C2,7 5.56,6.89 6.74,9.26C7.24,10.25 8.29,10.68 9.22,10.87C9.41,10.39 9.73,9.97 10.14,9.65C8.15,5.96 8.94,2 12.5,2Z";var Ce="M18,9H16V7H18M18,13H16V11H18M18,17H16V15H18M8,9H6V7H8M8,13H6V11H8M8,17H6V15H8M18,3V5H16V3H8V5H6V3H4V21H6V19H8V21H16V19H18V21H20V3H18Z";var U5="M17.66 11.2C17.43 10.9 17.15 10.64 16.89 10.38C16.22 9.78 15.46 9.35 14.82 8.72C13.33 7.26 13 4.85 13.95 3C13 3.23 12.17 3.75 11.46 4.32C8.87 6.4 7.85 10.07 9.07 13.22C9.11 13.32 9.15 13.42 9.15 13.55C9.15 13.77 9 13.97 8.8 14.05C8.57 14.15 8.33 14.09 8.14 13.93C8.08 13.88 8.04 13.83 8 13.76C6.87 12.33 6.69 10.28 7.45 8.64C5.78 10 4.87 12.3 5 14.47C5.06 14.97 5.12 15.47 5.29 15.97C5.43 16.57 5.7 17.17 6 17.7C7.08 19.43 8.95 20.67 10.96 20.92C13.1 21.19 15.39 20.8 17.03 19.32C18.86 17.66 19.5 15 18.56 12.72L18.43 12.46C18.22 12 17.66 11.2 17.66 11.2M14.5 17.5C14.22 17.74 13.76 18 13.4 18.1C12.28 18.5 11.16 17.94 10.5 17.28C11.69 17 12.4 16.12 12.61 15.23C12.78 14.43 12.46 13.77 12.33 13C12.21 12.26 12.23 11.63 12.5 10.94C12.69 11.32 12.89 11.7 13.13 12C13.9 13 15.11 13.44 15.37 14.8C15.41 14.94 15.43 15.08 15.43 15.23C15.46 16.05 15.1 16.95 14.5 17.5H14.5Z";var X0="M7,2V13H10V22L17,10H13L17,2H7Z";var xC="M16 2A2 2 0 1 1 14 4A2 2 0 0 1 16 2M12.04 3A1.5 1.5 0 1 1 10.54 4.5A1.5 1.5 0 0 1 12.04 3M9.09 4.5A1 1 0 1 1 8.09 5.5A1 1 0 0 1 9.09 4.5M7.04 6A1 1 0 1 1 6.04 7A1 1 0 0 1 7.04 6M14.53 12A2.5 2.5 0 0 0 17 9.24A2.6 2.6 0 0 0 14.39 7H11.91A6 6 0 0 0 6.12 11.4A2 2 0 0 0 6.23 12.8A6.8 6.8 0 0 1 6.91 15.76A6.89 6.89 0 0 1 6.22 18.55A1.92 1.92 0 0 0 6.3 20.31A3.62 3.62 0 0 0 10.19 21.91A3.5 3.5 0 0 0 12.36 16.63A2.82 2.82 0 0 1 11.91 15S11.68 12 14.53 12Z";var ie="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12C20,14.4 19,16.5 17.3,18C15.9,16.7 14,16 12,16C10,16 8.2,16.7 6.7,18C5,16.5 4,14.4 4,12A8,8 0 0,1 12,4M14,5.89C13.62,5.9 13.26,6.15 13.1,6.54L11.81,9.77L11.71,10C11,10.13 10.41,10.6 10.14,11.26C9.73,12.29 10.23,13.45 11.26,13.86C12.29,14.27 13.45,13.77 13.86,12.74C14.12,12.08 14,11.32 13.57,10.76L13.67,10.5L14.96,7.29L14.97,7.26C15.17,6.75 14.92,6.17 14.41,5.96C14.28,5.91 14.15,5.89 14,5.89M10,6A1,1 0 0,0 9,7A1,1 0 0,0 10,8A1,1 0 0,0 11,7A1,1 0 0,0 10,6M7,9A1,1 0 0,0 6,10A1,1 0 0,0 7,11A1,1 0 0,0 8,10A1,1 0 0,0 7,9M17,9A1,1 0 0,0 16,10A1,1 0 0,0 17,11A1,1 0 0,0 18,10A1,1 0 0,0 17,9Z";var oe="M13 5C15.21 5 17 6.79 17 9C17 10.5 16.2 11.77 15 12.46V11.24C15.61 10.69 16 9.89 16 9C16 7.34 14.66 6 13 6S10 7.34 10 9C10 9.89 10.39 10.69 11 11.24V12.46C9.8 11.77 9 10.5 9 9C9 6.79 10.79 5 13 5M20 20.5C19.97 21.32 19.32 21.97 18.5 22H13C12.62 22 12.26 21.85 12 21.57L8 17.37L8.74 16.6C8.93 16.39 9.2 16.28 9.5 16.28H9.7L12 18V9C12 8.45 12.45 8 13 8S14 8.45 14 9V13.47L15.21 13.6L19.15 15.79C19.68 16.03 20 16.56 20 17.14V20.5M20 2H4C2.9 2 2 2.9 2 4V12C2 13.11 2.9 14 4 14H8V12L4 12L4 4H20L20 12H18V14H20V13.96L20.04 14C21.13 14 22 13.09 22 12V4C22 2.9 21.11 2 20 2Z",N9="M10,9A1,1 0 0,1 11,8A1,1 0 0,1 12,9V13.47L13.21,13.6L18.15,15.79C18.68,16.03 19,16.56 19,17.14V21.5C18.97,22.32 18.32,22.97 17.5,23H11C10.62,23 10.26,22.85 10,22.57L5.1,18.37L5.84,17.6C6.03,17.39 6.3,17.28 6.58,17.28H6.8L10,19V9M9,12.44V9A2,2 0 0,1 11,7A2,2 0 0,1 13,9V12.44C14.19,11.75 15,10.47 15,9A4,4 0 0,0 11,5A4,4 0 0,0 7,9C7,10.47 7.81,11.75 9,12.44Z";var gC="M7.5,4A5.5,5.5 0 0,0 2,9.5C2,10 2.09,10.5 2.22,11H6.3L7.57,7.63C7.87,6.83 9.05,6.75 9.43,7.63L11.5,13L12.09,11.58C12.22,11.25 12.57,11 13,11H21.78C21.91,10.5 22,10 22,9.5A5.5,5.5 0 0,0 16.5,4C14.64,4 13,4.93 12,6.34C11,4.93 9.36,4 7.5,4V4M3,12.5A1,1 0 0,0 2,13.5A1,1 0 0,0 3,14.5H5.44L11,20C12,20.9 12,20.9 13,20L18.56,14.5H21A1,1 0 0,0 22,13.5A1,1 0 0,0 21,12.5H13.4L12.47,14.8C12.07,15.81 10.92,15.67 10.55,14.83L8.5,9.5L7.54,11.83C7.39,12.21 7.05,12.5 6.6,12.5H3Z";var ae="M8.5 4.5L5.4 9.5L8.5 14.7L5.2 20.5L3.4 19.6L6.1 14.7L3 9.5L6.7 3.6L8.5 4.5M14.7 4.4L11.6 9.5L14.7 14.5L11.4 20.3L9.6 19.4L12.3 14.5L9.2 9.5L12.9 3.5L14.7 4.4M21 4.4L17.9 9.5L21 14.5L17.7 20.3L15.9 19.4L18.6 14.5L15.5 9.5L19.2 3.5L21 4.4";var He="M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z";var bC="M19 8C20.11 8 21 8.9 21 10V16.76C21.61 17.31 22 18.11 22 19C22 20.66 20.66 22 19 22C17.34 22 16 20.66 16 19C16 18.11 16.39 17.31 17 16.76V10C17 8.9 17.9 8 19 8M19 9C18.45 9 18 9.45 18 10V11H20V10C20 9.45 19.55 9 19 9M12 5.69L7 10.19V18H14.1L14 19L14.1 20H5V12H2L12 3L16.4 6.96C15.89 7.4 15.5 7.97 15.25 8.61L12 5.69Z";var yC="M7,2C8.78,2 9.67,4.16 8.42,5.42C7.16,6.67 5,5.78 5,4A2,2 0 0,1 7,2M5.5,7H8.5A2,2 0 0,1 10.5,9V14.5H9V22H5V14.5H3.5V9A2,2 0 0,1 5.5,7M19,8H21L18,4L15,8H17V16H15L18,20L21,16H19M22,2H14V4H22M22,20H14V22H22";var X4="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z";var N3="M11,0V4H13V0H11M18.3,2.29L15.24,5.29L16.64,6.71L19.7,3.71L18.3,2.29M5.71,2.29L4.29,3.71L7.29,6.71L8.71,5.29L5.71,2.29M12,6A4,4 0 0,0 8,10V16H6V18H9V23H11V18H13V23H15V18H18V16H16V10A4,4 0 0,0 12,6M2,9V11H6V9H2M18,9V11H22V9H18Z";var SC="M6 20H12V21C12 21.55 11.55 22 11 22H7C6.45 22 6 21.55 6 21V20M11 14.89V16H7V13.58C5.23 12.81 4 11.05 4 9C4 6.24 6.24 4 9 4C9.9 4 10.73 4.26 11.46 4.67C12 4.2 12.66 3.81 13.35 3.5C12.16 2.57 10.65 2 9 2C5.13 2 2 5.13 2 9C2 11.38 3.19 13.47 5 14.74V17C5 17.55 5.45 18 6 18H12C12.55 18 13 17.55 13 17V16.32C12.25 15.96 11.57 15.5 11 14.89M20.92 9.94L20.42 8.3L21.72 7.22L20.04 7.18L19.41 5.6L18.85 7.21L17.17 7.32L18.5 8.35L18.1 10L19.5 9.03L20.92 9.94M19.12 12.25C17.79 12.03 16.58 11.24 15.85 9.97C15.12 8.71 15.05 7.25 15.5 5.97C15.64 5.63 15.34 5.29 15 5.34C11.56 6 10 10.13 12.22 12.95C14.03 15.19 17.5 15.27 19.39 13C19.62 12.74 19.47 12.3 19.12 12.25Z";var ZC="M12,6A6,6 0 0,1 18,12C18,14.22 16.79,16.16 15,17.2V19A1,1 0 0,1 14,20H10A1,1 0 0,1 9,19V17.2C7.21,16.16 6,14.22 6,12A6,6 0 0,1 12,6M14,21V22A1,1 0 0,1 13,23H11A1,1 0 0,1 10,22V21H14M20,11H23V13H20V11M1,11H4V13H1V11M13,1V4H11V1H13M4.92,3.5L7.05,5.64L5.63,7.05L3.5,4.93L4.92,3.5M16.95,5.63L19.07,3.5L20.5,4.93L18.37,7.05L16.95,5.63Z";var J4="M20,11H23V13H20V11M1,11H4V13H1V11M13,1V4H11V1H13M4.92,3.5L7.05,5.64L5.63,7.05L3.5,4.93L4.92,3.5M16.95,5.63L19.07,3.5L20.5,4.93L18.37,7.05L16.95,5.63M12,6A6,6 0 0,1 18,12C18,14.22 16.79,16.16 15,17.2V19A1,1 0 0,1 14,20H10A1,1 0 0,1 9,19V17.2C7.21,16.16 6,14.22 6,12A6,6 0 0,1 12,6M14,21V22A1,1 0 0,1 13,23H11A1,1 0 0,1 10,22V21H14M11,18H13V15.87C14.73,15.43 16,13.86 16,12A4,4 0 0,0 12,8A4,4 0 0,0 8,12C8,13.86 9.27,15.43 11,15.87V18Z",e7="M12,2A7,7 0 0,1 19,9C19,11.38 17.81,13.47 16,14.74V17A1,1 0 0,1 15,18H9A1,1 0 0,1 8,17V14.74C6.19,13.47 5,11.38 5,9A7,7 0 0,1 12,2M9,21V20H15V21A1,1 0 0,1 14,22H10A1,1 0 0,1 9,21M12,4A5,5 0 0,0 7,9C7,11.05 8.23,12.81 10,13.58V16H14V13.58C15.77,12.81 17,11.05 17,9A5,5 0 0,0 12,4Z";var q5="M11 15H6L13 1V9H18L11 23V15Z";var _C="M6.5,8.11C5.61,8.11 4.89,7.39 4.89,6.5A1.61,1.61 0 0,1 6.5,4.89C7.39,4.89 8.11,5.61 8.11,6.5V6.5A1.61,1.61 0 0,1 6.5,8.11M6.5,2C4,2 2,4 2,6.5C2,9.87 6.5,14.86 6.5,14.86C6.5,14.86 11,9.87 11,6.5C11,4 9,2 6.5,2M17.5,8.11A1.61,1.61 0 0,1 15.89,6.5C15.89,5.61 16.61,4.89 17.5,4.89C18.39,4.89 19.11,5.61 19.11,6.5A1.61,1.61 0 0,1 17.5,8.11M17.5,2C15,2 13,4 13,6.5C13,9.87 17.5,14.86 17.5,14.86C17.5,14.86 22,9.87 22,6.5C22,4 20,2 17.5,2M17.5,16C16.23,16 15.1,16.8 14.68,18H9.32C8.77,16.44 7.05,15.62 5.5,16.17C3.93,16.72 3.11,18.44 3.66,20C4.22,21.56 5.93,22.38 7.5,21.83C8.35,21.53 9,20.85 9.32,20H14.69C15.24,21.56 16.96,22.38 18.5,21.83C20.08,21.28 20.9,19.56 20.35,18C19.92,16.8 18.78,16 17.5,16V16M17.5,20.5A1.5,1.5 0 0,1 16,19A1.5,1.5 0 0,1 17.5,17.5A1.5,1.5 0 0,1 19,19A1.5,1.5 0 0,1 17.5,20.5Z";var Ve="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z";var W9="M8 7C6.9 7 6 7.9 6 9V15C6 16.11 6.9 17 8 17H11V15H8V9H11V7H8M14 7C12.9 7 12 7.9 12 9V15C12 16.11 12.9 17 14 17H16C17.11 17 18 16.11 18 15V9C18 7.9 17.11 7 16 7H14M14 9H16V15H14V9",W3="M5,7A2,2 0 0,0 3,9V15A2,2 0 0,0 5,17H8V15H5V9H8V7H5M11,7A2,2 0 0,0 9,9V15A2,2 0 0,0 11,17H13A2,2 0 0,0 15,15V9A2,2 0 0,0 13,7H11M11,9H13V15H11V9M16,10.5V12H19V13.5H17.5A1.5,1.5 0 0,0 16,15V18H20.5V16.5H17.5V15H19A1.5,1.5 0 0,0 20.5,13.5V12A1.5,1.5 0 0,0 19,10.5H16Z",ne="M21,16H3V4H21M21,2H3C1.89,2 1,2.89 1,4V16A2,2 0 0,0 3,18H10V20H8V22H16V20H14V18H21A2,2 0 0,0 23,16V4C23,2.89 22.1,2 21,2Z";var U2="M14,19H18V5H14M6,19H10V5H6V19Z";var wC="M18.5 3.5L20.5 5.5L5.5 20.5L3.5 18.5L18.5 3.5M7 4C8.66 4 10 5.34 10 7C10 8.66 8.66 10 7 10C5.34 10 4 8.66 4 7C4 5.34 5.34 4 7 4M17 14C18.66 14 20 15.34 20 17C20 18.66 18.66 20 17 20C15.34 20 14 18.66 14 17C14 15.34 15.34 14 17 14M7 6C6.45 6 6 6.45 6 7C6 7.55 6.45 8 7 8C7.55 8 8 7.55 8 7C8 6.45 7.55 6 7 6M17 16C16.45 16 16 16.45 16 17C16 17.55 16.45 18 17 18C17.55 18 18 17.55 18 17C18 16.45 17.55 16 17 16Z";var q2="M8,5.14V19.14L19,12.14L8,5.14Z";var Le="M3,5V19L11,12M13,19H16V5H13M18,5V19H21V5";var $C="M8 1.5C6.15 1.5 4.65 3 4.65 4.85C4.65 6.7 6.15 8.2 8 8.2H9.53C9.92 8.2 10.29 8.3 10.61 8.5H12.63C12.05 7.45 10.86 6.75 9.53 6.75H8C7 6.75 6.15 5.77 6.15 4.75C6.15 3.73 7 3 8 3V1.5M12.85 2C12.85 3 12 3.85 11 3.85V5.35C12.92 5.35 14.5 6.7 14.89 8.5H16.42C16.12 6.67 14.96 5.15 13.35 4.38C13.97 3.77 14.35 2.93 14.35 2H12.85M3 10V12H5V19C5 20.11 5.9 21 7 21H17C18.11 21 19 20.11 19 19V12H21V10H3M7 12H17V19H7V12Z";var t7="M16.56,5.44L15.11,6.89C16.84,7.94 18,9.83 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12C6,9.83 7.16,7.94 8.88,6.88L7.44,5.44C5.36,6.88 4,9.28 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,9.28 18.64,6.88 16.56,5.44M13,3H11V13H13";var K5="M16,7V3H14V7H10V3H8V7H8C7,7 6,8 6,9V14.5L9.5,18V21H14.5V18L18,14.5V9C18,8 17,7 16,7Z";var G3="M20.84 22.73L15.31 17.2L14.5 18V21H9.5V18L6 14.5V9C6 8.7 6.1 8.41 6.25 8.14L1.11 3L2.39 1.73L22.11 21.46L20.84 22.73M18 14.5V9C18 8 17 7 16 7V3H14V7H10.2L17.85 14.65L18 14.5M10 3H8V4.8L10 6.8V3Z";var kC="M4 2H14V7H16V13H13.5L10 17H8L4.5 13H2V7H4V2M23 14.5L21.6 16.7L23 18.9L21 22L19.2 21.1L20.7 18.9L19.2 16.7L21.2 13.6L23 14.5M18.7 14.5L17.2 16.7L18.7 18.9L16.7 22L14.9 21.1L16.3 18.9L14.9 16.7L16.9 13.6L18.7 14.5";var G9="M13,2.03V2.05L13,4.05C17.39,4.59 20.5,8.58 19.96,12.97C19.5,16.61 16.64,19.5 13,19.93V21.93C18.5,21.38 22.5,16.5 21.95,11C21.5,6.25 17.73,2.5 13,2.03M11,2.06C9.05,2.25 7.19,3 5.67,4.26L7.1,5.74C8.22,4.84 9.57,4.26 11,4.06V2.06M4.26,5.67C3,7.19 2.25,9.04 2.05,11H4.05C4.24,9.58 4.8,8.23 5.69,7.1L4.26,5.67M2.06,13C2.26,14.96 3.03,16.81 4.27,18.33L5.69,16.9C4.81,15.77 4.24,14.42 4.06,13H2.06M7.1,18.37L5.67,19.74C7.18,21 9.04,21.79 11,22V20C9.58,19.82 8.23,19.25 7.1,18.37M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z";var OC="M7.95,3L6.53,5.19L7.95,7.4H7.94L5.95,10.5L4.22,9.6L5.64,7.39L4.22,5.19L6.22,2.09L7.95,3M13.95,2.89L12.53,5.1L13.95,7.3L13.94,7.31L11.95,10.4L10.22,9.5L11.64,7.3L10.22,5.1L12.22,2L13.95,2.89M20,2.89L18.56,5.1L20,7.3V7.31L18,10.4L16.25,9.5L17.67,7.3L16.25,5.1L18.25,2L20,2.89M2,22V14A2,2 0 0,1 4,12H20A2,2 0 0,1 22,14V22H20V20H4V22H2M6,14A1,1 0 0,0 5,15V17A1,1 0 0,0 6,18A1,1 0 0,0 7,17V15A1,1 0 0,0 6,14M10,14A1,1 0 0,0 9,15V17A1,1 0 0,0 10,18A1,1 0 0,0 11,17V15A1,1 0 0,0 10,14M14,14A1,1 0 0,0 13,15V17A1,1 0 0,0 14,18A1,1 0 0,0 15,17V15A1,1 0 0,0 14,14M18,14A1,1 0 0,0 17,15V17A1,1 0 0,0 18,18A1,1 0 0,0 19,17V15A1,1 0 0,0 18,14Z";var se="M12,0C8.96,0 6.21,1.23 4.22,3.22L5.63,4.63C7.26,3 9.5,2 12,2C14.5,2 16.74,3 18.36,4.64L19.77,3.23C17.79,1.23 15.04,0 12,0M7.05,6.05L8.46,7.46C9.37,6.56 10.62,6 12,6C13.38,6 14.63,6.56 15.54,7.46L16.95,6.05C15.68,4.78 13.93,4 12,4C10.07,4 8.32,4.78 7.05,6.05M12,15A2,2 0 0,1 10,13A2,2 0 0,1 12,11A2,2 0 0,1 14,13A2,2 0 0,1 12,15M15,9H9A1,1 0 0,0 8,10V22A1,1 0 0,0 9,23H15A1,1 0 0,0 16,22V10A1,1 0 0,0 15,9Z";var TC="M12,4C14.1,4 16.1,4.8 17.6,6.3C20.7,9.4 20.7,14.5 17.6,17.6C15.8,19.5 13.3,20.2 10.9,19.9L11.4,17.9C13.1,18.1 14.9,17.5 16.2,16.2C18.5,13.9 18.5,10.1 16.2,7.7C15.1,6.6 13.5,6 12,6V10.6L7,5.6L12,0.6V4M6.3,17.6C3.7,15 3.3,11 5.1,7.9L6.6,9.4C5.5,11.6 5.9,14.4 7.8,16.2C8.3,16.7 8.9,17.1 9.6,17.4L9,19.4C8,19 7.1,18.4 6.3,17.6Z";var Me="M12,5C16.97,5 21,7.69 21,11C21,12.68 19.96,14.2 18.29,15.29C19.36,14.42 20,13.32 20,12.13C20,9.29 16.42,7 12,7V10L8,6L12,2V5M12,19C7.03,19 3,16.31 3,13C3,11.32 4.04,9.8 5.71,8.71C4.64,9.58 4,10.68 4,11.88C4,14.71 7.58,17 12,17V14L16,18L12,22V19Z";var RC="M13.5,5.5C14.59,5.5 15.5,4.58 15.5,3.5C15.5,2.38 14.59,1.5 13.5,1.5C12.39,1.5 11.5,2.38 11.5,3.5C11.5,4.58 12.39,5.5 13.5,5.5M9.89,19.38L10.89,15L13,17V23H15V15.5L12.89,13.5L13.5,10.5C14.79,12 16.79,13 19,13V11C17.09,11 15.5,10 14.69,8.58L13.69,7C13.29,6.38 12.69,6 12,6C11.69,6 11.5,6.08 11.19,6.08L6,8.28V13H8V9.58L9.79,8.88L8.19,17L3.29,16L2.89,18L9.89,19.38Z";var PC="M10.74,11.72C11.21,12.95 11.16,14.23 9.75,14.74C6.85,15.81 6.2,13 6.16,12.86L10.74,11.72M5.71,10.91L10.03,9.84C9.84,8.79 10.13,7.74 10.13,6.5C10.13,4.82 8.8,1.53 6.68,2.06C4.26,2.66 3.91,5.35 4,6.65C4.12,7.95 5.64,10.73 5.71,10.91M17.85,19.85C17.82,20 17.16,22.8 14.26,21.74C12.86,21.22 12.8,19.94 13.27,18.71L17.85,19.85M20,13.65C20.1,12.35 19.76,9.65 17.33,9.05C15.22,8.5 13.89,11.81 13.89,13.5C13.89,14.73 14.17,15.78 14,16.83L18.3,17.9C18.38,17.72 19.89,14.94 20,13.65Z";var FC="M3,21H6V18H3M8,21H11V14H8M13,21H16V9H13M18,21H21V3H18V21Z";var r7="M16.5,21C13.5,21 12.31,16.76 11.05,12.28C10.14,9.04 9,5 7.5,5C4.11,5 4,11.93 4,12H2C2,11.63 2.06,3 7.5,3C10.5,3 11.71,7.25 12.97,11.74C13.83,14.8 15,19 16.5,19C19.94,19 20.03,12.07 20.03,12H22.03C22.03,12.37 21.97,21 16.5,21Z";var le="M16,18H18V6H16M6,18L14.5,12L6,6V18Z";var de="M6,18V6H8V18H6M9.5,12L18,6V18L9.5,12Z";var pe="M23,12H17V10L20.39,6H17V4H23V6L19.62,10H23V12M15,16H9V14L12.39,10H9V8H15V10L11.62,14H15V16M7,20H1V18L4.39,14H1V12H7V14L3.62,18H7V20Z";var ce="M12 4C16.41 4 20 7.59 20 12S16.41 20 12 20 4 16.41 4 12 7.59 4 12 4M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M12 11C11.45 11 11 11.45 11 12S11.45 13 12 13 13 12.55 13 12 12.55 11 12 11M10.72 9.3C11.11 9.11 11.54 9 12 9S12.89 9.11 13.29 9.3L14 8.57C13.43 8.22 12.74 8 12 8S10.58 8.22 10 8.57L10.72 9.3M15 12C15 12.46 14.89 12.89 14.7 13.29L15.43 14C15.79 13.43 16 12.74 16 12S15.79 10.58 15.43 10L14.7 10.72C14.89 11.11 15 11.54 15 12M9 12C9 11.54 9.11 11.11 9.3 10.72L8.57 10C8.22 10.58 8 11.26 8 12S8.22 13.43 8.57 14L9.3 13.29C9.11 12.89 9 12.46 9 12M13.29 14.7C12.89 14.89 12.46 15 12 15S11.11 14.89 10.72 14.7L10 15.43C10.58 15.79 11.26 16 12 16S13.43 15.79 14 15.43L13.29 14.7M16.89 8.53L16.17 9.25C16.69 10.04 17 11 17 12S16.69 13.96 16.17 14.75L16.89 15.47C17.59 14.5 18 13.3 18 12S17.59 9.5 16.89 8.53M9.25 7.83C10.04 7.31 11 7 12 7S13.96 7.31 14.75 7.83L15.47 7.11C14.5 6.42 13.3 6 12 6S9.5 6.42 8.53 7.11L9.25 7.83M14.75 16.17C13.96 16.69 13 17 12 17S10.04 16.69 9.25 16.17L8.53 16.89C9.5 17.59 10.7 18 12 18S14.5 17.59 15.47 16.89L14.75 16.17M7.83 14.75C7.31 13.96 7 13 7 12S7.31 10.04 7.83 9.25L7.11 8.53C6.42 9.5 6 10.7 6 12S6.42 14.5 7.11 15.47L7.83 14.75Z",me="M10 4C14.4 4 18 7.6 18 12S14.4 20 10 20 2 16.4 2 12 5.6 4 10 4M10 2C4.5 2 0 6.5 0 12S4.5 22 10 22 20 17.5 20 12 15.5 2 10 2M10 11C9.4 11 9 11.4 9 12S9.4 13 10 13 11 12.6 11 12 10.6 11 10 11M8.7 9.3C9.1 9.1 9.5 9 10 9S10.9 9.1 11.3 9.3L12 8.6C11.4 8.2 10.7 8 10 8S8.6 8.2 8 8.6L8.7 9.3M13 12C13 12.5 12.9 12.9 12.7 13.3L13.4 14C13.8 13.4 14 12.7 14 12S13.8 10.6 13.4 10L12.7 10.7C12.9 11.1 13 11.5 13 12M7 12C7 11.5 7.1 11.1 7.3 10.7L6.6 10C6.2 10.6 6 11.3 6 12S6.2 13.4 6.6 14L7.3 13.3C7.1 12.9 7 12.5 7 12M11.3 14.7C10.9 14.9 10.5 15 10 15S9.1 14.9 8.7 14.7L8 15.4C8.6 15.8 9.3 16 10 16S11.4 15.8 12 15.4L11.3 14.7M14.9 8.5L14.2 9.2C14.7 10 15 11 15 12S14.7 14 14.2 14.8L14.9 15.5C15.6 14.5 16 13.3 16 12S15.6 9.5 14.9 8.5M7.2 7.8C8 7.3 9 7 10 7S12 7.3 12.8 7.8L13.5 7.1C12.5 6.4 11.3 6 10 6S7.5 6.4 6.5 7.1L7.2 7.8M12.8 16.2C12 16.7 11 17 10 17S8 16.7 7.2 16.2L6.5 16.9C7.5 17.6 8.7 18 10 18S12.5 17.6 13.5 16.9L12.8 16.2M5.8 14.8C5.3 14 5 13 5 12S5.3 10 5.8 9.2L5.1 8.5C4.4 9.5 4 10.7 4 12S4.4 14.5 5.1 15.5L5.8 14.8M24 7H22V13H24V8M24 15H22V17H24V15Z";var U9="M8 17.85C8 19.04 7.11 20 6 20S4 19.04 4 17.85C4 16.42 6 14 6 14S8 16.42 8 17.85M16.46 12V10.56L18.46 9.43L20.79 10.05L21.31 8.12L19.54 7.65L20 5.88L18.07 5.36L17.45 7.69L15.45 8.82L13 7.38V5.12L14.71 3.41L13.29 2L12 3.29L10.71 2L9.29 3.41L11 5.12V7.38L8.5 8.82L6.5 7.69L5.92 5.36L4 5.88L4.47 7.65L2.7 8.12L3.22 10.05L5.55 9.43L7.55 10.56V12H2V13H22V12H16.46M9.5 12V10.56L12 9.11L14.5 10.56V12H9.5M20 17.85C20 19.04 19.11 20 18 20S16 19.04 16 17.85C16 16.42 18 14 18 14S20 16.42 20 17.85M14 20.85C14 22.04 13.11 23 12 23S10 22.04 10 20.85C10 19.42 12 17 12 17S14 19.42 14 20.85Z";var ue="M12,16A3,3 0 0,1 9,13C9,11.88 9.61,10.9 10.5,10.39L20.21,4.77L14.68,14.35C14.18,15.33 13.17,16 12,16M12,3C13.81,3 15.5,3.5 16.97,4.32L14.87,5.53C14,5.19 13,5 12,5A8,8 0 0,0 4,13C4,15.21 4.89,17.21 6.34,18.65H6.35C6.74,19.04 6.74,19.67 6.35,20.06C5.96,20.45 5.32,20.45 4.93,20.07V20.07C3.12,18.26 2,15.76 2,13A10,10 0 0,1 12,3M22,13C22,15.76 20.88,18.26 19.07,20.07V20.07C18.68,20.45 18.05,20.45 17.66,20.06C17.27,19.67 17.27,19.04 17.66,18.65V18.65C19.11,17.2 20,15.21 20,13C20,12 19.81,11 19.46,10.1L20.67,8C21.5,9.5 22,11.18 22,13Z";var U3="M18,18H6V6H18V18Z";var BC="M11,2V4.07C7.38,4.53 4.53,7.38 4.07,11H2V13H4.07C4.53,16.62 7.38,19.47 11,19.93V22H13V19.93C16.62,19.47 19.47,16.62 19.93,13H22V11H19.93C19.47,7.38 16.62,4.53 13,4.07V2M11,6.08V8H13V6.09C15.5,6.5 17.5,8.5 17.92,11H16V13H17.91C17.5,15.5 15.5,17.5 13,17.92V16H11V17.91C8.5,17.5 6.5,15.5 6.08,13H8V11H6.09C6.5,8.5 8.5,6.5 11,6.08M12,11A1,1 0 0,0 11,12A1,1 0 0,0 12,13A1,1 0 0,0 13,12A1,1 0 0,0 12,11Z";var Ae="M8.16,3L6.75,4.41L9.34,7H4C2.89,7 2,7.89 2,9V19C2,20.11 2.89,21 4,21H20C21.11,21 22,20.11 22,19V9C22,7.89 21.11,7 20,7H14.66L17.25,4.41L15.84,3L12,6.84L8.16,3M4,9H17V19H4V9M19.5,9A1,1 0 0,1 20.5,10A1,1 0 0,1 19.5,11A1,1 0 0,1 18.5,10A1,1 0 0,1 19.5,9M19.5,12A1,1 0 0,1 20.5,13A1,1 0 0,1 19.5,14A1,1 0 0,1 18.5,13A1,1 0 0,1 19.5,12Z";var h2="M15 13V5A3 3 0 0 0 9 5V13A5 5 0 1 0 15 13M12 4A1 1 0 0 1 13 5V8H11V5A1 1 0 0 1 12 4Z",EC="M17 13V7H19V13H17M17 17V15H19V17H17M13 13V5C13 3.3 11.7 2 10 2S7 3.3 7 5V13C4.8 14.7 4.3 17.8 6 20S10.8 22.7 13 21 15.7 16.2 14 14C13.7 13.6 13.4 13.3 13 13M10 4C10.6 4 11 4.4 11 5V8H9V5C9 4.4 9.4 4 10 4Z";var m0="M12,20A7,7 0 0,1 5,13A7,7 0 0,1 12,6A7,7 0 0,1 19,13A7,7 0 0,1 12,20M19.03,7.39L20.45,5.97C20,5.46 19.55,5 19.04,4.56L17.62,6C16.07,4.74 14.12,4 12,4A9,9 0 0,0 3,13A9,9 0 0,0 12,22C17,22 21,17.97 21,13C21,10.88 20.26,8.93 19.03,7.39M11,14H13V8H11M15,1H9V3H15V1Z";var he="M16,6L18.29,8.29L13.41,13.17L9.41,9.17L2,16.59L3.41,18L9.41,12L13.41,16L19.71,9.71L22,12V6H16Z";var fe="M16,21H8A1,1 0 0,1 7,20V12.07L5.7,13.12C5.31,13.5 4.68,13.5 4.29,13.12L1.46,10.29C1.07,9.9 1.07,9.27 1.46,8.88L7.34,3H9C9,4.1 10.34,5 12,5C13.66,5 15,4.1 15,3H16.66L22.54,8.88C22.93,9.27 22.93,9.9 22.54,10.29L19.71,13.12C19.32,13.5 18.69,13.5 18.3,13.12L17,12.07V20A1,1 0 0,1 16,21M20.42,9.58L16.11,5.28C15.8,5.63 15.43,5.94 15,6.2C14.16,6.7 13.13,7 12,7C10.3,7 8.79,6.32 7.89,5.28L3.58,9.58L5,11L8,9H9V19H15V9H16L19,11L20.42,9.58Z";var ve="M3,17V19H9V17H3M3,5V7H13V5H3M13,21V19H21V17H13V15H11V21H13M7,9V11H3V13H7V15H9V9H7M21,13V11H11V13H21M15,9H17V7H21V5H17V3H15V9Z";var q9="M21,10.12H14.22L16.96,7.3C14.23,4.6 9.81,4.5 7.08,7.2C4.35,9.91 4.35,14.28 7.08,17C9.81,19.7 14.23,19.7 16.96,17C18.32,15.65 19,14.08 19,12.1H21C21,14.08 20.12,16.65 18.36,18.39C14.85,21.87 9.15,21.87 5.64,18.39C2.14,14.92 2.11,9.28 5.62,5.81C9.13,2.34 14.76,2.34 18.27,5.81L21,3V10.12M12.5,8V12.25L16,14.33L15.28,15.54L11,13V8H12.5Z";var xe="M18,7V4A2,2 0 0,0 16,2H8A2,2 0 0,0 6,4V7H5V13L8,19V22H16V19L19,13V7H18M8,4H16V7H14V5H13V7H11V5H10V7H8V4Z";var j5="M14,3.23V5.29C16.89,6.15 19,8.83 19,12C19,15.17 16.89,17.84 14,18.7V20.77C18,19.86 21,16.28 21,12C21,7.72 18,4.14 14,3.23M16.5,12C16.5,10.23 15.5,8.71 14,7.97V16C15.5,15.29 16.5,13.76 16.5,12M3,9V15H7L12,20V4L7,9H3Z";var ge="M3,9H7L12,4V20L7,15H3V9M14,11H22V13H14V11Z";var u0="M12,4L9.91,6.09L12,8.18M4.27,3L3,4.27L7.73,9H3V15H7L12,20V13.27L16.25,17.53C15.58,18.04 14.83,18.46 14,18.7V20.77C15.38,20.45 16.63,19.82 17.68,18.96L19.73,21L21,19.73L12,10.73M19,12C19,12.94 18.8,13.82 18.46,14.64L19.97,16.15C20.62,14.91 21,13.5 21,12C21,7.72 18,4.14 14,3.23V5.29C16.89,6.15 19,8.83 19,12M16.5,12C16.5,10.23 15.5,8.71 14,7.97V10.18L16.45,12.63C16.5,12.43 16.5,12.21 16.5,12Z",be="M3,9H7L12,4V20L7,15H3V9M14,11H17V8H19V11H22V13H19V16H17V13H14V11Z";var J0="M12,20A6,6 0 0,1 6,14C6,10 12,3.25 12,3.25C12,3.25 18,10 18,14A6,6 0 0,1 12,20Z",q3="M10 3.25C10 3.25 16 10 16 14C16 17.31 13.31 20 10 20S4 17.31 4 14C4 10 10 3.25 10 3.25M20 7V13H18V7H20M18 17H20V15H18V17Z";var K9="M21.75 16.25L17 21L14.25 18L15.41 16.84L17 18.43L20.59 14.84L21.75 16.25M17.62 12C16.31 8.1 12 3.25 12 3.25S6 10 6 14C6 17.31 8.69 20 12 20H12.34C12.12 19.36 12 18.7 12 18C12 14.82 14.5 12.22 17.62 12Z";var C7="M20.84 22.73L16.29 18.18C15.2 19.3 13.69 20 12 20C8.69 20 6 17.31 6 14C6 12.67 6.67 11.03 7.55 9.44L1.11 3L2.39 1.73L22.11 21.46L20.84 22.73M18 14C18 10 12 3.25 12 3.25S10.84 4.55 9.55 6.35L17.95 14.75C18 14.5 18 14.25 18 14Z";var Q5="M12,3.25C12,3.25 6,10 6,14C6,17.32 8.69,20 12,20A6,6 0 0,0 18,14C18,10 12,3.25 12,3.25M14.47,9.97L15.53,11.03L9.53,17.03L8.47,15.97M9.75,10A1.25,1.25 0 0,1 11,11.25A1.25,1.25 0 0,1 9.75,12.5A1.25,1.25 0 0,1 8.5,11.25A1.25,1.25 0 0,1 9.75,10M14.25,14.5A1.25,1.25 0 0,1 15.5,15.75A1.25,1.25 0 0,1 14.25,17A1.25,1.25 0 0,1 13,15.75A1.25,1.25 0 0,1 14.25,14.5Z";var ye="M19,14.5C19,14.5 21,16.67 21,18A2,2 0 0,1 19,20A2,2 0 0,1 17,18C17,16.67 19,14.5 19,14.5M5,18V9A2,2 0 0,1 3,7A2,2 0 0,1 5,5V4A2,2 0 0,1 7,2H9A2,2 0 0,1 11,4V5H19A2,2 0 0,1 21,7V9L21,11A1,1 0 0,1 22,12A1,1 0 0,1 21,13H17A1,1 0 0,1 16,12A1,1 0 0,1 17,11V9H11V18H12A2,2 0 0,1 14,20V22H2V20A2,2 0 0,1 4,18H5Z";var i7="M17.75,4.09L15.22,6.03L16.13,9.09L13.5,7.28L10.87,9.09L11.78,6.03L9.25,4.09L12.44,4L13.5,1L14.56,4L17.75,4.09M21.25,11L19.61,12.25L20.2,14.23L18.5,13.06L16.8,14.23L17.39,12.25L15.75,11L17.81,10.95L18.5,9L19.19,10.95L21.25,11M18.97,15.95C19.8,15.87 20.69,17.05 20.16,17.8C19.84,18.25 19.5,18.67 19.08,19.07C15.17,23 8.84,23 4.94,19.07C1.03,15.17 1.03,8.83 4.94,4.93C5.34,4.53 5.76,4.17 6.21,3.85C6.96,3.32 8.14,4.21 8.06,5.04C7.79,7.9 8.75,10.87 10.95,13.06C13.14,15.26 16.1,16.22 18.97,15.95M17.33,17.97C14.5,17.81 11.7,16.64 9.53,14.5C7.36,12.31 6.2,9.5 6.04,6.68C3.23,9.82 3.34,14.64 6.35,17.66C9.37,20.67 14.19,20.78 17.33,17.97Z";var e3="M4,10A1,1 0 0,1 3,9A1,1 0 0,1 4,8H12A2,2 0 0,0 14,6A2,2 0 0,0 12,4C11.45,4 10.95,4.22 10.59,4.59C10.2,5 9.56,5 9.17,4.59C8.78,4.2 8.78,3.56 9.17,3.17C9.9,2.45 10.9,2 12,2A4,4 0 0,1 16,6A4,4 0 0,1 12,10H4M19,12A1,1 0 0,0 20,11A1,1 0 0,0 19,10C18.72,10 18.47,10.11 18.29,10.29C17.9,10.68 17.27,10.68 16.88,10.29C16.5,9.9 16.5,9.27 16.88,8.88C17.42,8.34 18.17,8 19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14H5A1,1 0 0,1 4,13A1,1 0 0,1 5,12H19M18,18H4A1,1 0 0,1 3,17A1,1 0 0,1 4,16H18A3,3 0 0,1 21,19A3,3 0 0,1 18,22C17.17,22 16.42,21.66 15.88,21.12C15.5,20.73 15.5,20.1 15.88,19.71C16.27,19.32 16.9,19.32 17.29,19.71C17.47,19.89 17.72,20 18,20A1,1 0 0,0 19,19A1,1 0 0,0 18,18Z";var DC="M19.95,10.56C19.75,9.67 18.95,9 18,9H15.46C15.81,8.41 16,7.73 16,7A4,4 0 0,0 12,3A4,4 0 0,0 8,7C8,7.73 8.19,8.41 8.54,9H6C5.05,9 4.25,9.67 4.05,10.56C2.04,18.57 2,18.78 2,19A2,2 0 0,0 4,21H20A2,2 0 0,0 22,19C22,18.78 21.96,18.57 19.95,10.56M12,5A2,2 0 0,1 14,7A2,2 0 0,1 12,9A2,2 0 0,1 10,7A2,2 0 0,1 12,5M15,13H11V17H13V14H15V19H11C9.89,19 9,18.11 9,17V13C9,11.89 9.89,11 11,11H15V13Z";var zC="M12 5C10.89 5 10 5.89 10 7S10.89 9 12 9 14 8.11 14 7 13.11 5 12 5M22 1V6H20V4H4V6H2V1H4V3H20V1H22M15 11.26V23H13V18H11V23H9V11.26C6.93 10.17 5.5 8 5.5 5.5L5.5 5H7.5L7.5 5.5C7.5 8 9.5 10 12 10S16.5 8 16.5 5.5L16.5 5H18.5L18.5 5.5C18.5 8 17.07 10.17 15 11.26Z";var h5="M2.28,3L1,4.27L2.47,5.74C2.04,6 1.61,6.29 1.2,6.6L3,9C3.53,8.6 4.08,8.25 4.66,7.93L6.89,10.16C6.15,10.5 5.44,10.91 4.8,11.4L6.6,13.8C7.38,13.22 8.26,12.77 9.2,12.47L11.75,15C10.5,15.07 9.34,15.5 8.4,16.2L12,21L14.46,17.73L17.74,21L19,19.72M12,3C9.85,3 7.8,3.38 5.9,4.07L8.29,6.47C9.5,6.16 10.72,6 12,6C15.38,6 18.5,7.11 21,9L22.8,6.6C19.79,4.34 16.06,3 12,3M12,9C11.62,9 11.25,9 10.88,9.05L14.07,12.25C15.29,12.53 16.43,13.07 17.4,13.8L19.2,11.4C17.2,9.89 14.7,9 12,9Z";var IC="M12,3C7.79,3 3.7,4.41 0.38,7C4.41,12.06 7.89,16.37 12,21.5C16.08,16.42 20.24,11.24 23.65,7C20.32,4.41 16.22,3 12,3M12,5C15.07,5 18.09,5.86 20.71,7.45L15.61,13.81C14.5,13.28 13.25,13 12,13C10.75,13 9.5,13.28 8.39,13.8L3.27,7.44C5.91,5.85 8.93,5 12,5Z";var NC="M12,3C7.79,3 3.7,4.41 0.38,7C4.41,12.06 7.89,16.37 12,21.5C16.08,16.42 20.24,11.24 23.65,7C20.32,4.41 16.22,3 12,3M12,5C15.07,5 18.09,5.86 20.71,7.45L17.5,11.43C16.26,10.74 14.37,10 12,10C9.62,10 7.74,10.75 6.5,11.43L3.27,7.44C5.91,5.85 8.93,5 12,5Z";var WC="M12,3C7.79,3 3.7,4.41 0.38,7C4.41,12.06 7.89,16.37 12,21.5C16.08,16.42 20.24,11.24 23.65,7C20.32,4.41 16.22,3 12,3M12,5C15.07,5 18.09,5.86 20.71,7.45L18.77,9.88C17.26,9 14.88,8 12,8C9,8 6.68,9 5.21,9.84L3.27,7.44C5.91,5.85 8.93,5 12,5Z";var GC="M12,3C7.79,3 3.7,4.41 0.38,7C4.41,12.06 7.89,16.37 12,21.5C16.08,16.42 20.24,11.24 23.65,7C20.32,4.41 16.22,3 12,3Z";var K3=class{constructor(){this.states={};this.entities={};this.devices={};this.darkMode=!1;this.fixtures=[];this.owners=new Map;this.listeners=new Set;this.t0=Date.now();this.emitQueued=!1;this.frozen=!1}add(C){this.fixtures.push(C),this.devices={...this.devices,[C.device.id]:C.device};for(let o of C.extraDevices??[])this.devices[o.id]=o;let e={...this.entities},t={...this.states},r=new Date().toISOString();for(let o of C.entities)e[o.entity_id]={entity_id:o.entity_id,device_id:C.device.id,platform:C.platform,has_entity_name:!0,...o.reg},t[o.entity_id]={entity_id:o.entity_id,state:o.state,attributes:o.attributes??{},last_changed:r,last_updated:r},this.owners.set(o.entity_id,C);return this.entities=e,this.states=t,this.snap=void 0,this}ctx(){return{get:C=>this.states[C],set:(C,e,t)=>this.set(C,e,t),time:(Date.now()-this.t0)/1e3}}set(C,e,t){let r=this.states[C];if(!r)return;let o=e??r.state,a=t?{...r.attributes,...t}:r.attributes;if(o===r.state&&a===r.attributes)return;let H=new Date().toISOString();this.states={...this.states,[C]:{...r,state:o,attributes:a,last_updated:H,last_changed:o!==r.state?H:r.last_changed}},this.snap=void 0,this.queueEmit()}backdate(C,e){let t=this.states[C];if(!t)return;let r=new Date(Date.now()-e).toISOString();this.states={...this.states,[C]:{...t,last_changed:r,last_updated:r}},this.snap=void 0,this.queueEmit()}queueEmit(){this.emitQueued||(this.emitQueued=!0,queueMicrotask(()=>{this.emitQueued=!1;let C=this.snapshot();for(let e of this.listeners)e(C)}))}setDarkMode(C){this.darkMode=C,this.snap=void 0,this.queueEmit()}snapshot(){return this.snap?this.snap:(this.snap={states:this.states,entities:this.entities,devices:this.devices,config:{unit_system:{temperature:"\xB0F",length:"mi",volume:"gal",mass:"lb"},currency:"USD",time_zone:Intl.DateTimeFormat().resolvedOptions().timeZone,version:"demo"},locale:{language:navigator.language||"en-US"},language:"en",themes:{darkMode:this.darkMode},callService:(C,e,t={},r)=>this.callService(C,e,t,r),callWS:C=>this.callWS(C)},this.snap)}async callService(C,e,t={},r){let o=[].concat(t.entity_id??r?.entity_id??[]),a=new Set;for(let H of o){let V=this.owners.get(H);!V||a.has(V)||(a.add(V),await new Promise(n=>setTimeout(n,120)),V.service?.(this.ctx(),C,e,{...t,entity_id:H}))}}async callWS(C){for(let e of this.fixtures){let t=e.ws?.(this.ctx(),C);if(t!==void 0)return t}return{}}step(C=1){let e=this.ctx();for(let t of this.fixtures)t.tick?.(e,C)}subscribe(C){if(this.listeners.add(C),!this.timer){let e=Date.now();this.timer=setInterval(()=>{let t=Date.now(),r=(t-e)/1e3;e=t,this.frozen||this.step(r)},1e3)}return C(this.snapshot()),()=>{this.listeners.delete(C),!this.listeners.size&&this.timer&&(clearInterval(this.timer),this.timer=void 0)}}};function Y(i,C,e,t,r={}){return{id:i,name:t,name_by_user:null,manufacturer:C,model:e,model_id:null,sw_version:null,hw_version:null,serial_number:null,area_id:null,via_device_id:null,...r}}function C2(i,C,e,t){let r=C-i,o=e*t;return Math.abs(r)<=o?C:i+Math.sign(r)*o}var p1=Q8,Q1=X4,Y5=q3,eL=0,M1=class extends P2{constructor(){super();this.uid=`aa${(++eL).toString(36)}`;this.roles={};this._seen=new Map;this._pending=new Map;this._pendingTimers=new Map;this._forced=!1;this._visible=!1,this._nonce=0}renderOverlay(){return b}renderUnderStage(){return b}renderControls(){return b}stats(){return[]}alerts(){return[]}statusText(){let e=this.ent(this.primaryRole);return e?this.h?.formatEntityState?.(e)??e.state:"Not found"}isOn(){let e=this.ent(this.primaryRole);return!!e&&!["off","unavailable","unknown","standby"].includes(e.state)}hasPower(){return!0}powerIcon(e){return t7}powerLabel(e){return e?"Turn off":"Turn on"}togglePower(){let e=this.roles[this.primaryRole];if(!e)return;let t=e.split(".")[0],r=this.isOn();this.setPending("power",!r),this.call(t,r?"turn_off":"turn_on",{entity_id:e})}wantsAnimation(){return!1}onFrame(e,t){}syncEffects(e){}demoFixture(){}extraWatched(){return[]}extraCandidates(e){return[]}isFound(){let e=this.roles[this.primaryRole];return!!e&&!!this.h?.states[e]}defaultDevice(e){}afterResolve(e){}handleStageTap(){return!1}setConfig(e){if(!e)throw new Error("Invalid configuration");if(e.entities&&typeof e.entities!="object")throw new Error("`entities` must be a mapping of role: entity_id");this._config=e,this._rolesFor=void 0,this.setupDemo()}getCardSize(){return 8}getGridOptions(){return{columns:12,rows:"auto",min_columns:6}}get h(){return this._config?.demo?this._demoSnap:this.hass}get dark(){return!!this.h?.themes?.darkMode}get animationsEnabled(){return this._config?.animations!==!1&&!pC()}ent(e){let t=this.roles[e];return t?this.h?.states[t]:void 0}has(e){return o1(this.ent(e))}st(e){return this.ent(e)?.state}num(e,t){let r=this.ent(e);if(!o1(r))return;let o=t?r.attributes[t]:r.state,a=typeof o=="number"?o:parseFloat(o);return Number.isFinite(a)?a:void 0}attr(e,t){return this.ent(e)?.attributes[t]}isTrue(e){let t=this.st(e);return t==="on"||t==="true"||t==="open"||t==="problem"}eid(e){return this.roles[e]}fmt(e,t=0){if(e===void 0||Number.isNaN(e))return"\u2014";let r=this.h?.locale?.language||void 0;try{return new Intl.NumberFormat(r,{maximumFractionDigits:t,minimumFractionDigits:t}).format(e)}catch{return e.toFixed(t)}}setPending(e,t,r=1e4){this._pending.set(e,{value:t,until:Date.now()+r}),clearTimeout(this._pendingTimers.get(e)),this._pendingTimers.set(e,setTimeout(()=>{this._pendingTimers.delete(e),this.requestUpdate()},r+50)),this.requestUpdate()}pending(e,t){let r=this._pending.get(e);return r?Date.now()>r.until||r.value===t?(this._pending.delete(e),t):r.value:t}clearPending(e){this._pending.delete(e)}async call(e,t,r){let o=this.h;if(o)try{await o.callService(e,t,r)}catch(a){this._pending.clear(),this.requestUpdate();let H=`${e}.${t} failed: ${a?.message??a}`;this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:H},bubbles:!0,composed:!0})),console.warn("[animated-appliances]",H)}}moreInfo(e){!e||this._config?.demo||this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}setupDemo(){let e=!!this._config?.demo;if(e&&!this._demo){let t=this.demoFixture();t&&(this._demo=new K3().add(t),this._demo.darkMode=!!this.hass?.themes?.darkMode,this.isConnected&&(this._demoUnsub=this._demo.subscribe(r=>this._demoSnap=r)))}else!e&&this._demo&&(this._demoUnsub?.(),this._demoUnsub=void 0,this._demo=void 0,this._demoSnap=void 0)}resolve(){let e=this.h,t=this._config;if(!e||!t)return;let r=Object.keys(e.states).length,o=this._rolesFor;if(o&&o.entities===e.entities&&o.devices===e.devices&&o.config===t&&o.count===r)return;this._rolesFor={entities:e.entities,devices:e.devices,config:t,count:r};let a=this._config?.demo?t.device&&e.devices?.[t.device]?t.device:Object.keys(e.devices??{})[0]:void 0;this.deviceId=a??sC(e,t)??(t.entity?void 0:this.defaultDevice(e));let H=this.deviceId?G2(e,this.deviceId):[];!H.length&&t.entity&&(H=q8(e,t.entity)),H=[...H,...this.extraCandidates(e)];let V={...t.entities??{}};t.entity&&!V[this.primaryRole]&&e.states[t.entity]&&(V[this.primaryRole]=t.entity),this.roles=K8(e,H,this.roleSpecs,V);let n=this.roles[this.primaryRole],L=Object.keys(this.roleSpecs).filter(s=>!this.roles[s]&&this.roleSpecs[s].nearby);if(n&&L.length){let s=new Set(Object.values(this.roles)),l=q8(e,n).filter(p=>!s.has(p.entityId)),d=Object.fromEntries(L.map(p=>[p,this.roleSpecs[p]]));Object.assign(this.roles,K8(e,l,d))}this.afterResolve(e)}watchedIds(){return[...Object.values(this.roles),...this.extraWatched()]}requestUpdate(...e){e[0]===void 0&&(this._forced=!0),super.requestUpdate(...e)}shouldUpdate(e){if(!this._config)return!1;if(this._forced)return this._forced=!1,!0;for(let r of e.keys())if(r!=="hass"&&r!=="_demoSnap")return!0;let t=this.h;if(!t)return!1;if(!this._rolesFor||this._rolesFor.entities!==t.entities||this._rolesFor.devices!==t.devices||Object.keys(t.states).length!==this._rolesFor.count||!!t.themes?.darkMode!==this._seenDark)return!0;for(let r of this.watchedIds())if(t.states[r]!==this._seen.get(r))return!0;return!1}willUpdate(e){if(super.willUpdate(e),e.has("hass")&&this._demo&&this.hass){let r=!!this.hass.themes?.darkMode;r!==this._demo.darkMode&&this._demo.setDarkMode(r)}this.resolve();let t=this.h;if(this._seen.clear(),t)for(let r of this.watchedIds())this._seen.set(r,t.states[r]);this._seenDark=!!t?.themes?.darkMode}connectedCallback(){super.connectedCallback(),this._demo&&!this._demoUnsub&&(this._demoUnsub=this._demo.subscribe(e=>this._demoSnap=e)),this._watcher=new T9(this,e=>{this._visible=e,this.ensureLoop()}),this._watcher.start()}disconnectedCallback(){super.disconnectedCallback(),this._watcher?.stop(),this._watcher=void 0,this._unsubFrame?.(),this._unsubFrame=void 0,this._ro?.disconnect(),this._ro=void 0,this._demoUnsub?.(),this._demoUnsub=void 0}updated(e){super.updated(e);let t=this.renderRoot.querySelector("canvas.fx")??void 0;t!==this._canvas&&(this._canvas=t,this._ro?.disconnect(),t?(this.field=new P9(t,this.viewBox[0],this.viewBox[1]),this._ro=new ResizeObserver(()=>{this.field?.resize(),this.field?.draw()}),this._ro.observe(t)):this.field=void 0),this.field&&(this.syncEffects(this.field),this.animationsEnabled||(this.field.clear(),this.field.prewarm(3),this.field.draw())),this.ensureLoop()}ensureLoop(){let e=this._visible&&this.animationsEnabled&&(this.wantsAnimation()||(this.field?.active??!1));e&&!this._unsubFrame?this._unsubFrame=dC((t,r)=>this.frame(t,r)):!e&&this._unsubFrame&&(this._unsubFrame(),this._unsubFrame=void 0)}frame(e,t){this.onFrame(e,t),this.field&&(this.field.update(e),this.field.draw()),!this.wantsAnimation()&&!(this.field?.active??!1)&&(this._unsubFrame?.(),this._unsubFrame=void 0)}onStageTap(){if(this.handleStageTap())return;let e=this._config?.stage_tap??"more-info";e==="toggle"&&this.hasPower()?this.togglePower():e==="more-info"&&this.moreInfo(this.roles[this.primaryRole])}cardTitle(){let e=this.h;if(this._config?.name)return this._config.name;let t=e&&this.deviceId?MC(e,this.deviceId):void 0;return t||this.ent(this.primaryRole)?.attributes.friendly_name||this.defaultName}renderHeader(){if(this._config?.show_header===!1)return b;let e=this.pending("power",this.isOn()),t=this.has(this.primaryRole),r=this.alerts(),o=t?r.some(a=>a.tone!=="info")?"warn":e?"on":"":"";return x`<div class="header">
      <div class="titles">
        <div class="title">${this.cardTitle()}</div>
        <div class="subtitle"><span class="dot ${o}"></span><span>${this.statusText()}</span></div>
      </div>
      ${this.hasPower()&&t?x`<button
            class="power ${e?"on":""}"
            title=${this.powerLabel(e)}
            aria-label=${this.powerLabel(e)}
            aria-pressed=${e?"true":"false"}
            @click=${()=>this.togglePower()}
          >
            ${z(this.powerIcon(e))}
          </button>`:b}
    </div>`}renderStats(){if(this._config?.show_stats===!1)return b;let e=this.stats();if(!e.length)return b;let t=e.length,r=t<=4?t:3,o=t===4?2:Math.min(t,3),a=t<=3?t:t===4?2:3;return x`<div class="stats" style="--cols-stacked:${r};--cols-narrow:${o};--cols-split:${a}">
      ${e.map(H=>{let V=x`<div class="label">${H.icon?z(H.icon):b}<span>${H.label}</span></div>
          <div class="value">${H.value}${H.unit?x`<span class="unit">${H.unit}</span>`:b}</div>
          ${H.sub?x`<div class="sub">${H.sub}</div>`:b}`;return H.entity&&!this._config?.demo?x`<button class="stat ${H.tone??""}" @click=${()=>this.moreInfo(H.entity)}>${V}</button>`:x`<div class="stat ${H.tone??""}">${V}</div>`})}
    </div>`}renderAlerts(){let e=this.alerts();return e.length?x`<div class="alerts" role="status">
      ${e.map(t=>x`<div class="alert ${t.tone??"warn"}">${z(t.icon??p1)}<span>${t.text}</span></div>`)}
    </div>`:b}renderMissing(){return x`<div class="unavailable">
      <b>${this.defaultName}</b> not found.<br />
      Pick the device in the card editor, or set <code>entity:</code> / <code>entities:</code> in YAML.
      Add <code>demo: true</code> to preview the card with simulated data.
    </div>`}render(){if(!this._config)return b;let t=!!this.h&&this.isFound(),[r,o]=this.viewBox,a=(this._config.layout??"auto")==="auto",H=this._config.show_controls!==!1;return x`<ha-card>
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
            @keydown=${V=>(V.key==="Enter"||V.key===" ")&&this.onStageTap()}
          >
            ${this.renderStage()}
            <canvas class="fx"></canvas>
            <div class="overlay">${this.renderOverlay()}</div>
          </div>
          ${this.renderUnderStage()}
        </div>
        <div class="side">
          ${t?x`${this.renderAlerts()}${this.renderStats()}${H?x`<div class="controls">${this.renderControls()}</div>`:b}`:this.renderMissing()}
        </div>
      </div>
    </ha-card>`}bump(){this._nonce++}};M1.styles=u1,M1.properties={hass:{attribute:!1},_config:{state:!0},_visible:{state:!0},_demoSnap:{state:!0},_nonce:{state:!0}};var b1=G`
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
`;var tL={0:"abcdef",1:"bc",2:"abdeg",3:"abcdg",4:"bcfg",5:"acdfg",6:"acdefg",7:"abc",8:"abcdefg",9:"abcdfg","-":"g",_:"d"," ":"",A:"abcefg",b:"cdefg",C:"adef",c:"deg",d:"bcdeg",E:"adefg",F:"aefg",H:"bcefg",h:"cefg",L:"def",n:"ceg",o:"cdeg",P:"abefg",r:"eg",t:"defg",U:"bcdef",u:"cde",y:"bcdfg"};function rL(i,C,e){let t=e*.22,r=C/2,o=e/2,a=V=>[[t+o*.3,V],[t+e*.75,V-o],[i-t-e*.75,V-o],[i-t-o*.3,V],[i-t-e*.75,V+o],[t+e*.75,V+o]],H=(V,n,L)=>[[V,n+t+o*.3],[V+o,n+t+e*.75],[V+o,L-t-e*.75],[V,L-t-o*.3],[V-o,L-t-e*.75],[V-o,n+t+e*.75]];return{a:a(o),g:a(r),d:a(C-o),f:H(o,o,r),b:H(i-o,o,r),e:H(o,r,C-o),c:H(i-o,r,C-o)}}var UC=new Map;function CL(i,C,e,t){let r=`${i}|${C}|${e}|${t}`,o=UC.get(r);if(o)return o;let a=rL(i,C,e);o={};for(let[H,V]of Object.entries(a))o[H]=V.map(([n,L])=>`${(n+(C-L)*t).toFixed(2)},${L.toFixed(2)}`).join(" ");return UC.set(r,o),o}function X5(i,C,e,t,r,o,a=.28){let H=t*(o.weight??.18),V=CL(t,r,H,o.slant??.08),n=[...i],L=C,s=[];for(let l of n){if(l==="."||l===":"){let p=H*.55;l==="."?s.push(g`<circle cx=${L-t*a*.5} cy=${e+r-p} r=${p} fill=${o.on} />`):(s.push(g`<circle cx=${L-t*a*.5} cy=${e+r*.3} r=${p} fill=${o.on} />`),s.push(g`<circle cx=${L-t*a*.5} cy=${e+r*.7} r=${p} fill=${o.on} />`));continue}let d=tL[l]??"";s.push(g`<g transform="translate(${L.toFixed(2)} ${e.toFixed(2)})">
      ${"abcdefg".split("").map(p=>{let c=d.includes(p);return g`<polygon points=${V[p]} fill=${c?o.on:o.off} />`})}
    </g>`),L+=t*(1+a)}return o.glow?g`<g filter=${`url(#${o.glow})`}>${s}</g>`:g`<g>${s}</g>`}function qC(i,C,e=.28){let t=[...i].filter(r=>r!=="."&&r!==":").length;return t?t*C+(t-1)*C*e:0}var KC={w:1890,h:1420},Y9=[400,400],a7=.27,XC=200-1055*a7,JC=382-1245*a7,X9=(i,C)=>({x:XC+i*a7,y:JC+C*a7}),F={top:212,bot:892,lt:675,rt:1435,lb:675,rb:1435},e1={top:893,bot:1222,lt:675,rt:1435,lb:675,rb:1435},i2={top:170,face:196,bot:214,l:671,r:1439},l1={top:290,bot:752,tl:845,tr:990,bl:862,br:964},ei={back:740,front:884},t3={cx:914,rx:100,ry:5,base:183,rim:166,crown:137,spoutAt:.37,spoutH:8},o7={w:88,ledge:262,floor:410,r:14,floorBand:12},H7=X9(t3.cx+t3.spoutAt*t3.rx,t3.crown-t3.spoutH+2),J9=-Math.PI/2+.3,j9=X9(F.lt+20,F.top+10),jC=X9(F.rb-20,ei.back+40),r3={x:j9.x,y:j9.y,w:jC.x-j9.x,h:jC.y-j9.y},iL=F.top+70;function ti(i){let C=ei.back;return C-Math.max(0,Math.min(1,i))*(C-iL)}function ri(i){return X9(0,ti(i)).y}var oL="M7 3c-1.4 1.6-1.4 3.4 0 5s1.4 3.4 0 5-1.4 3.4 0 5 M12 3c-1.4 1.6-1.4 3.4 0 5s1.4 3.4 0 5-1.4 3.4 0 5 M17 3c-1.4 1.6-1.4 3.4 0 5s1.4 3.4 0 5-1.4 3.4 0 5",aL="M14.5 4.2a8 8 0 1 0 5.3 11.6A7 7 0 0 1 14.5 4.2z M18 3.5l.5 1.3 1.3.5-1.3.5-.5 1.3-.5-1.3-1.3-.5 1.3-.5z",HL="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V17h5.2v-1.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z M9.6 19.2h4.8 M10.4 21.2h3.2";function Q9(i,C,e,t){let o="#8f969f";return g`<g transform="translate(${i} ${C})">
    <circle r="21.5" fill="none" stroke=${o} stroke-width="2" />
    <g transform="translate(${-12*1.15} ${-12*1.15}) scale(${1.15})">
      ${t?g`<path d=${e} fill="none" stroke=${o} stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />`:g`<path d=${e} fill=${o} />`}
    </g>
  </g>`}function VL(i,C){let a=i.displayOn,H="#eef7ff",V="rgba(255,255,255,0.03)",n="#4fa7ff",L="rgba(255,255,255,0.045)",s=i.displayValue===void 0?"--":String(Math.max(0,Math.min(99,Math.round(i.displayValue)))).padStart(2," "),l=i.mistLevel,d=l>=7?3:l>=4?2:1;return g`
    <g class=${i.displayBlink&&a?"blink":""}>
      <rect x=${957} y=${992} width=${193} height=${106} rx="10" fill="#060708" />
      <rect x=${959} y=${994} width=${189} height=${102} rx="8.5" fill=${`url(#${C}-lcdGloss)`} />
      ${X5(a?s:"  ",1003,1010,36,56,{on:H,off:V,weight:.2,slant:.05,glow:a?`${C}-led`:void 0},.32)}
    </g>
    <g font-family=${"Helvetica, Arial, sans-serif"} font-weight="700">
      <g transform=${"translate(969 1006) scale(0.75)"} fill=${a&&i.wifi?n:L}>
        <path d="M12 21l3.6-4.8a6 6 0 0 0-7.2 0L12 21m0-18C7.9 3 4.2 4.4 1.2 6.6l1.8 2.4C5.5 7.2 8.6 6 12 6s6.5 1.2 9 3l1.8-2.4C19.8 4.4 16.1 3 12 3m0 6c-2.7 0-5.2.9-7.2 2.4l1.8 2.4C8.1 12.7 10 12 12 12s3.9.7 5.4 1.8l1.8-2.4C17.2 9.9 14.7 9 12 9z" />
      </g>
      <g transform=${"translate(969 1036) scale(0.75)"} class=${i.waterLow&&a?"blink-fast":""} fill=${a&&i.waterLow?"#ffb347":L}>
        <path d="M12 3.2s-6 6.8-6 10.8a6 6 0 0 0 12 0C18 10 12 3.2 12 3.2zM3 3l18 18-1.4 1.4L1.6 4.4z" />
      </g>
      <g transform=${"translate(1119 1006) scale(0.72)"} fill="none" stroke=${L} stroke-width="2.4">
        <circle cx="12" cy="13" r="8" /><path d="M12 9v4l2.5 2.5M9 2h6" />
      </g>
      <text x=${1117} y=${1058} font-size="17" fill=${a?H:L}>%</text>
      <text x=${970} y=${1090} font-size="10" letter-spacing="0.4" fill=${a&&i.mode==="auto"?n:L}>AUTO</text>
      ${["LOW","MED","HIGH"].map((c,f)=>{let v=1015+f*38,m=a&&i.mode!=="auto"&&f<d;return g`<rect x=${v} y=${1076} width="26" height="3.4" rx="1.2" fill=${m?n:L} />
          <text x=${v} y=${1090} font-size="10" fill=${m?n:L}>${c}</text>`})}
    </g>`}function QC(i){let C=F.lt,e=F.lt+o7.w,{ledge:t,floor:r,r:o,floorBand:a}=o7,H=F.top,V="#173563",n=i==="right"?`translate(${F.lt+F.rt} 0) scale(-1 1)`:void 0;return g`<g transform=${n??b}>
    <!-- the finger slot under the lid's edge -->
    <rect x=${C} y=${H} width=${o7.w+4} height=${t-H} fill="#29579f" fill-opacity="0.42" />
    ${[.3,.55,.8].map(L=>g`<path d=${`M${C+o7.w*L} ${H+4} V${t-4}`} stroke=${V} stroke-opacity="0.22" stroke-width="3" />`)}
    <!-- the pocket -->
    <path d=${`M${C} ${t} H${e} V${r-o} Q${e} ${r} ${e-o} ${r} H${C} Z`} fill="#3a6db7" fill-opacity="0.42" />
    <!-- its floor, seen from just above -->
    <path d=${`M${C} ${r-a} H${e-3} Q${e-2} ${r-2} ${e-o} ${r} H${C} Z`} fill="#a9c7ec" fill-opacity="0.4" />
    <!-- a far edge of the moulding, faint through two walls -->
    <path d=${`M${e-18} ${t+12} L${C+26} ${r-a-6}`} stroke="#1d4486" stroke-opacity="0.22" stroke-width="3" />
    <!-- ledge, inner wall and floor edges -->
    <path d=${`M${C} ${t} H${e}`} stroke="#1d4486" stroke-opacity="0.55" stroke-width="3" />
    <path d=${`M${e} ${H} V${r-o} Q${e} ${r} ${e-o} ${r} H${C}`} fill="none" stroke=${V} stroke-opacity="0.75" stroke-width="5" />
    <!-- light caught just inside the inner wall -->
    <path d=${`M${e-8} ${t+8} V${r-o-6}`} stroke="#e6f0fb" stroke-opacity="0.45" stroke-width="3" />
  </g>`}function nL(){let{cx:i,rx:C,rim:e,crown:t,spoutAt:r,spoutH:o}=t3,a=[],H=60;for(let V=0;V<=H;V++){let n=-1+2*V/H,L=e-(e-t)*Math.pow(Math.max(0,1-Math.pow(Math.abs(n),2.6)),1/1.8),s=Math.min(1,Math.max(0,(.33-Math.abs(n-r))/.14));L-=o*s*s*(3-2*s),a.push(`${(i+n*(C+1.5)).toFixed(1)} ${L.toFixed(1)}`)}return`M${a.join(" L")}`}function LL(i){let C=c=>`url(#${i}-${c})`,{cx:e,rx:t,ry:r,base:o,rim:a,crown:H,spoutAt:V,spoutH:n}=t3,L=e-t,s=e+t,l=e+V*t,d=H-n,p=nL();return g`
    <!-- soft shadow on the lid around the cap -->
    <ellipse cx=${e} cy=${o+1} rx=${t+10} ry=${r+4} fill="#000" opacity="0.14" filter=${C("soft")} />
    <!-- skirt -->
    <path d=${`M${L} ${a} V${o} A${t} ${r} 0 0 0 ${s} ${o} V${a} A${t} ${r} 0 0 1 ${L} ${a} Z`} fill=${C("nozSkirt")} />
    <path d=${`M${L+1} ${o} A${t} ${r} 0 0 0 ${s-1} ${o}`} fill="none" stroke="#7f8995" stroke-opacity="0.6" stroke-width="2" />
    <!-- shadow the dome's lip throws on the top of the skirt -->
    <path d=${`M${L} ${a+1} A${t} ${r} 0 0 0 ${s} ${a+1} V${a+6} A${t} ${r} 0 0 1 ${L} ${a+6} Z`} fill="#000" opacity="0.07" />
    <!-- dome and spout -->
    <path d=${`${p} L${s} ${a} A${t} ${r} 0 0 1 ${L} ${a} Z`} fill=${C("nozzle")} />
    <path d=${p} fill="none" stroke="#aab3bd" stroke-opacity="0.7" stroke-width="1.5" />
    <ellipse cx=${e-.32*t} cy=${H+8} rx=${.4*t} ry="5.5" fill="#fff" opacity="0.8" />
    <!-- groove between dome and skirt -->
    <path d=${`M${L} ${a} A${t} ${r} 0 0 0 ${s} ${a}`} fill="none" stroke="#97a1ac" stroke-width="2" />
    <path d=${`M${L+3} ${a+2.4} A${t-3} ${r} 0 0 0 ${s-3} ${a+2.4}`} fill="none" stroke="#fff" stroke-opacity="0.9" stroke-width="1.4" />
    <!-- the curved mist slot on top of the spout, just showing over its front lip -->
    <path d=${`M${l-17} ${d+2.6} Q${l} ${d-.2} ${l+17} ${d+1.8} Q${l} ${d+3.6} ${l-17} ${d+2.6} Z`} fill="#3a424c" />
    <path d=${`M${l-21} ${d+4.4} Q${l} ${d+1.6} ${l+21} ${d+3.6}`} fill="none" stroke="#fff" stroke-width="1.5" />`}function Ci(i,C){let e=d=>`${C}-${d}`,t=d=>`url(#${e(d)})`,r=i.tankLifted?-95:0,o=ti(i.waterLevel),a=i.nightLight,H="#ffe2b0",V=i.misting,n=`M${F.lt} ${F.top} L${F.rt} ${F.top} L${F.rb} ${F.bot} L${F.lb} ${F.bot} Z`,L=`M${e1.lt} ${e1.top+6} Q${e1.lt} ${e1.top} ${e1.lt+8} ${e1.top} H${e1.rt-8} Q${e1.rt} ${e1.top} ${e1.rt} ${e1.top+6}
    L${e1.rb} ${e1.bot-30} Q${e1.rb-2} ${e1.bot} ${e1.rb-32} ${e1.bot} H${e1.lb+32} Q${e1.lb+2} ${e1.bot} ${e1.lb} ${e1.bot-30} Z`,s=`M${l1.tl} ${l1.top} L${l1.tr} ${l1.top} L${l1.br} ${l1.bot} L${l1.bl} ${l1.bot} Z`,l=g`
    <!-- contact shadow -->
    <ellipse cx="1055" cy=${e1.bot+22} rx="430" ry="26" fill=${t("shadow")} />

    <!-- BASE -->
    <path d=${L} fill=${t("baseH")} />
    <path d=${L} fill=${t("baseV")} />
    <path d=${`M${e1.lb+30} ${e1.bot-1} H${e1.rb-30}`} stroke="#5a6068" stroke-opacity="0.45" stroke-width="5" stroke-linecap="round" />
    <path d=${`M${e1.lb+40} ${e1.bot+9} H${e1.rb-40}`} stroke="#1a1d21" stroke-opacity=${i.dark?.7:.5} stroke-width="16" stroke-linecap="round" />
    <rect x=${e1.lt+4} y=${e1.top} width=${e1.rt-e1.lt-8} height="5" fill="#ffffff" />
    <rect x=${e1.lt+2} y=${e1.top+6} width=${e1.rt-e1.lt-4} height="3" fill="#000" opacity="0.1" />
    <!-- night light shining up out of the base -->
    <rect x=${e1.lt+60} y=${e1.top-6} width=${e1.rt-e1.lt-120} height="8" rx="4" fill=${H}
      opacity=${a*.9} style="transition: opacity .6s" />
    ${Q9(898,1012,aL,!1)} ${Q9(898,1078,HL,!0)}
    ${Q9(1209,1011,oL,!0)} ${Q9(1209,1077,t7,!1)}
    ${VL(i,C)}

    <!-- TANK, LID and NOZZLE (lift off together) -->
    <g transform="translate(0 ${r})" style="transition: transform .6s cubic-bezier(.3,.7,.2,1)">
      ${i.tankLifted?g`<rect x=${F.lb+20} y=${F.bot} width=${F.rb-F.lb-40} height=${-r} fill="#000" opacity="0.16" filter=${t("soft")} />`:null}
      <g clip-path=${t("tankClip")}>
        <!-- see-through blue plastic (back wall), deeper under the lid -->
        ${i.dark?g`<rect x=${F.lt} y=${F.top} width=${F.rt-F.lt} height=${F.bot-F.top} fill="#9fb4d2" opacity="0.2" />`:null}
        <rect x=${F.lt} y=${F.top} width=${F.rt-F.lt} height=${F.bot-F.top} fill=${t("tankBody")} />
        <rect x=${F.lt} y=${F.top} width=${F.rt-F.lt} height=${F.bot-F.top} fill=${t("tankEdge")} />

        <!-- under the lid: the rim, and the stepped collar the mist tube hangs from (the nozzle sits right above it) -->
        <rect x=${F.lt} y=${F.top} width=${F.rt-F.lt} height="18" fill="#22477f" opacity="0.8" />
        <path d=${`M1022 236 H${F.rt-o7.w}`} stroke="#1d4486" stroke-opacity="0.3" stroke-width="3" />
        <path d="M806 228 H1022 V256 L1012 262 V278 L990 292 H845 L823 278 V262 L806 256 Z" fill=${t("collar")} />
        <path d="M806 230 H1022" stroke="#7da6de" stroke-width="3" />
        <path d="M823 262 H1012" stroke="#1d4486" stroke-opacity="0.6" stroke-width="3" />
        <!-- lift handles, one in each side wall -->
        ${QC("left")} ${QC("right")}

        <!-- mist tube: a tapered cylinder from the collar down into its socket -->
        <path d=${s} fill=${t("tube")} />
        <g clip-path=${t("tubeClip")} opacity=${V?1:0} style="transition: opacity 1s">
          <rect class="tube-mist" x=${l1.tl-10} y="0" width="180" height="200" fill=${t("tubeMist")} />
          <rect class="tube-mist d2" x=${l1.tl-10} y="0" width="180" height="200" fill=${t("tubeMist")} />
        </g>
        <path d=${`M${l1.tl+30} ${l1.top+4} L${l1.bl+24} ${l1.bot-8}`} stroke="#ffffff" stroke-opacity="0.32" stroke-width="10" stroke-linecap="round" />
        <path d=${`M${l1.tl+4} ${l1.top+2} L${l1.bl+3} ${l1.bot}`} stroke="#1d4486" stroke-opacity="0.45" stroke-width="4" />
        <path d=${`M${l1.tr-4} ${l1.top+2} L${l1.br-3} ${l1.bot}`} stroke="#1d4486" stroke-opacity="0.55" stroke-width="5" />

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
        <path d=${`M${l1.bl-1} 700 V752 Q${(l1.bl+l1.br)/2} 764 ${l1.br+1} 752 V700`} fill="#4a7fc6" opacity="0.38" />

        <!-- night-light lens: a small clear dome -->
        <ellipse cx="1040" cy="880" rx="36" ry="9" fill="#cfe1f5" />
        <path d="M1016 880 A24 26 0 0 1 1064 880 Z" fill=${t("dome")} />
        <ellipse cx="1031" cy="864" rx="7" ry="5" fill="#ffffff" opacity="0.85" />

        <!-- ribbed filter cap in its round recess -->
        <ellipse cx="1210" cy="834" rx="86" ry="22" fill="#a9c6ea" />
        <ellipse cx="1210" cy="834" rx="86" ry="22" fill="none" stroke="#eef5fd" stroke-width="4" />
        <ellipse cx="1210" cy="838" rx="70" ry="15" fill="#86a9d8" opacity="0.7" />
        <path d="M1152 752 Q1152 738 1166 738 H1252 Q1266 738 1266 752 V838 Q1209 852 1152 838 Z" fill=${t("frostCyl")} />
        ${Array.from({length:9},(d,p)=>{let c=1160+p*12.5,f=1-Math.abs((c-1209)/60);return g`<path d=${`M${c} 752 V836`} stroke="#7e9fcc" stroke-opacity=${(.25+.45*(1-f)).toFixed(2)} stroke-width="3.5" />`})}
        <ellipse cx="1209" cy="745" rx="52" ry="8" fill="#eef5fd" opacity="0.85" />

        <!-- water: tints everything below its surface -->
        ${i.waterLevel>0?g`<g>
              <rect x=${F.lt} y=${o} width=${F.rt-F.lt} height=${F.bot-o} fill=${t("water")} />
              <g class=${V?"wave":"wave still"}>
                <path d=${YC(o,F.lt-240,F.rt+240)} fill="none" stroke="#f2f8ff" stroke-opacity="0.85" stroke-width="3" />
                <path d=${YC(o+9,F.lt-240,F.rt+240)} fill="none" stroke="#123a7a" stroke-opacity="0.18" stroke-width="8" />
              </g>
            </g>`:null}

        <!-- front wall of the tank over everything inside -->
        <rect x=${F.lt} y=${F.top} width=${F.rt-F.lt} height=${F.bot-F.top} fill="#3a78cc" opacity="0.1" />
      </g>
      <!-- gloss on the plastic -->
      <path d=${n} fill=${t("sheen")} opacity="0.45" />
      <!-- night light glow through water and plastic -->
      <g clip-path=${t("tankClip")} opacity=${a} style="transition: opacity .8s">
        <rect x=${F.lt} y=${F.top} width=${F.rt-F.lt} height=${F.bot-F.top} fill=${t("nl")} style="mix-blend-mode:screen" />
      </g>
      <path d=${`M${F.lt+5} ${F.top+10} L${F.lb+5} ${F.bot-4}`} stroke="#ffffff" stroke-opacity="0.42" stroke-width="5" />
      <path d=${`M${F.rt-6} ${F.top+10} L${F.rb-6} ${F.bot-4}`} stroke="#ffffff" stroke-opacity="0.28" stroke-width="4" />
      <!-- logo (printed grey on the tank) -->
      <text x="1076" y="374" text-anchor="middle" font-family="'Avenir Next','Montserrat','Helvetica Neue',Arial,sans-serif"
        font-size="74" font-weight="500" fill="#7b8592" fill-opacity="0.9" letter-spacing="-1">lēvoit</text>
      <!-- white lid -->
      <rect x=${i2.l} y=${i2.top} width=${i2.r-i2.l} height=${i2.face-i2.top+2} rx="5" fill=${t("lidTop")} />
      <rect x=${i2.l} y=${i2.face} width=${i2.r-i2.l} height=${i2.bot-i2.face} rx="6" fill=${t("lidFace")} />
      <path d=${`M${i2.l+4} ${i2.face+1} H${i2.r-4}`} stroke="#ffffff" stroke-width="3" />
      <path d=${`M${i2.l+2} ${i2.bot} H${i2.r-2}`} stroke="#25303d" stroke-opacity="0.55" stroke-width="5" />
      <!-- nozzle -->
      ${LL(C)}
    </g>`;return x`<svg viewBox=${i.trace?`0 0 ${KC.w} ${KC.h}`:`0 0 ${Y9[0]} ${Y9[1]}`}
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
        <stop offset="0" stop-color="#000" stop-opacity=${i.dark?.55:.3} />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
      <filter id=${e("led")} x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="2.6" result="b" />
        <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
      <filter id=${e("soft")} x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="5" /></filter>
      <clipPath id=${e("tankClip")}>
        <path d=${`M${F.lt} ${F.top} L${F.rt} ${F.top} L${F.rb} ${F.bot} L${F.lb} ${F.bot} Z`} />
      </clipPath>
      <clipPath id=${e("tubeClip")}><path d=${`M${l1.tl} ${l1.top} L${l1.tr} ${l1.top} L${l1.br} ${l1.bot} L${l1.bl} ${l1.bot} Z`} /></clipPath>
    </defs>
    ${i.trace?l:g`
        <!-- light the night light throws into the room -->
        <ellipse cx="200" cy="262" rx="210" ry="175" fill=${t("room")} opacity=${a*(i.dark?.7:.35)} style="transition: opacity .8s" />
        <g transform=${`translate(${XC} ${JC}) scale(${a7})`}>${l}</g>`}
  </svg>`}function YC(i,C,e){let t=`M${C} ${i}`;for(let r=C;r<e;r+=110)t+=" q27.5 -5 55 0 t55 0";return t}var ii=`
  .wave { animation: aa-wave 3.2s linear infinite; }
  .wave.still { animation-duration: 9s; }
  @keyframes aa-wave { from { transform: translateX(0); } to { transform: translateX(-110px); } }
  .tube-mist { animation: aa-rise 2.4s linear infinite; }
  .tube-mist.d2 { animation-delay: -1.2s; }
  @keyframes aa-rise { from { transform: translateY(760px); } to { transform: translateY(80px); } }
  .blink { animation: aa-blink 1s steps(2, start) infinite; }
  .blink-fast { animation: aa-blink .7s steps(2, start) infinite; }
  @keyframes aa-blink { to { opacity: 0.15; } }
`;function oi(){let i="demo_levoit_300s",C="bedroom_humidifier";return{platform:"vesync",device:Y(i,"VeSync","Classic300S","Bedroom Humidifier",{sw_version:"1.0.07"}),entities:[{entity_id:`humidifier.${C}`,state:"on",attributes:{friendly_name:"Bedroom Humidifier",available_modes:["auto","normal","sleep"],min_humidity:30,max_humidity:80,current_humidity:41,humidity:50,mode:"auto",supported_features:1,device_class:"humidifier"},reg:{translation_key:"vesync"}},{entity_id:`number.${C}_mist_level`,state:"5",attributes:{friendly_name:"Bedroom Humidifier Mist level",min:1,max:9,step:1,mode:"slider"},reg:{translation_key:"mist_level"}},{entity_id:`select.${C}_night_light_level`,state:"off",attributes:{friendly_name:"Bedroom Humidifier Night light level",options:["bright","dim","off"]},reg:{translation_key:"night_light_level",entity_category:"config"}},{entity_id:`switch.${C}_display`,state:"on",attributes:{friendly_name:"Bedroom Humidifier Display"},reg:{translation_key:"display",entity_category:"config"}},{entity_id:`switch.${C}_auto_off`,state:"off",attributes:{friendly_name:"Bedroom Humidifier Auto Off"},reg:{translation_key:"auto_off_config",entity_category:"config"}},{entity_id:`binary_sensor.${C}_low_water`,state:"off",attributes:{friendly_name:"Bedroom Humidifier Low water",device_class:"problem"},reg:{translation_key:"water_lacks"}},{entity_id:`binary_sensor.${C}_water_tank_lifted`,state:"off",attributes:{friendly_name:"Bedroom Humidifier Water tank lifted",device_class:"problem"},reg:{translation_key:"water_tank_lifted"}},{entity_id:`sensor.${C}_humidity`,state:"41",attributes:{friendly_name:"Bedroom Humidifier Humidity",device_class:"humidity",unit_of_measurement:"%",state_class:"measurement"}}],service(e,t,r,o){let a=o.entity_id,H=`humidifier.${C}`;return t==="humidifier"?(r==="turn_on"?e.set(H,"on"):r==="turn_off"?e.set(H,"off"):r==="toggle"?e.set(H,e.get(H)?.state==="on"?"off":"on"):r==="set_mode"?(e.set(H,"on",{mode:o.mode}),o.mode==="sleep"?e.set(`switch.${C}_display`,"off"):e.set(`switch.${C}_display`,"on")):r==="set_humidity"&&e.set(H,void 0,{humidity:Number(o.humidity)}),!0):(t==="number"&&r==="set_value"&&e.set(a,String(o.value)),t==="select"&&r==="select_option"&&e.set(a,String(o.option)),t==="switch"&&e.set(a,r==="turn_on"?"on":r==="turn_off"||e.get(a)?.state==="on"?"off":"on"),!0)},tick(e,t){let r=e.get(`humidifier.${C}`);if(!r)return;let o=Number(r.attributes.current_humidity??41),a=Number(r.attributes.humidity??50),H=r.state==="on"&&e.get(`binary_sensor.${C}_low_water`)?.state!=="on",V=Number(e.get(`number.${C}_mist_level`)?.state??5),n=H?r.attributes.mode==="auto"?a:38+V*3:36,L=C2(o,n,H?.05+V*.012:.02,t);if(Math.round(L*10)!==Math.round(o*10)){let s=Math.round(L);e.set(`humidifier.${C}`,void 0,{current_humidity:Math.round(L*10)/10}),e.set(`sensor.${C}_humidity`,String(s))}}}}function w1(i,C,e){try{if(i?.entities&&i?.devices){let t=j1(i,C,e);if(t.length)return{device:t[0]}}}catch{}return{demo:!0}}var sL={off:0,dim:.5,bright:1},V7=class extends M1{constructor(){super(...arguments);this.primaryRole="humidifier";this.viewBox=Y9;this.defaultName="Levoit Classic 300S";this.roleSpecs={humidifier:{domains:["humidifier"],keys:["vesync"],anyOfDomain:!0},mist_level:{domains:["number"],keys:["mist_level"],patterns:[/mist_level$/,/mist/]},night_light:{domains:["select","light","number"],keys:["night_light_level","night_light"],patterns:[/night_light/]},display:{domains:["switch"],keys:["display"],patterns:[/_display$/]},auto_off:{domains:["switch"],keys:["auto_off_config","automatic_stop"],patterns:[/auto_off|automatic_stop/]},water_lacks:{domains:["binary_sensor"],keys:["water_lacks"],patterns:[/low_water|water_lacks|lack/]},tank_lifted:{domains:["binary_sensor"],keys:["water_tank_lifted"],patterns:[/tank_lifted/]},humidity:{domains:["sensor"],deviceClasses:["humidity"],patterns:[/humidity$/]}}}static getConfigElement(){return document.createElement("levoit-classic-300s-card-editor")}static getStubConfig(e){return w1(e,["vesync"],t=>/classic ?300s|luh-a601s/.test(t.model)||/classic ?300s/.test(t.name))}getGridOptions(){return{columns:12,rows:"auto",min_columns:6}}demoFixture(){return oi()}uiMode(){let e=this.pending("mode",this.attr("humidifier","mode"));return e==="sleep"?"sleep":e==="auto"||e==="humidity"?"auto":"manual"}haModeFor(e){let t=this.attr("humidifier","available_modes")??["auto","normal","sleep"];return e==="manual"?t.includes("normal")?"normal":t.includes("manual")?"manual":"normal":e}current(){return this.num("humidifier","current_humidity")??this.num("humidity")}target(){return this.pending("target",this.num("humidifier","humidity"))}mistLevel(){let e=this.pending("mist",this.num("mist_level"));return Math.max(1,Math.min(9,Math.round(e??5)))}nightLevel(){let e=this.ent("night_light");if(!e)return 0;let t=e.entity_id.split(".")[0];if(t==="select")return sL[this.pending("night",e.state)]??0;if(t==="light")return e.state==="on"?Number(e.attributes.brightness??255)/255:0;let r=Number(this.pending("night",e.state));return Number.isFinite(r)?r/100:0}waterLow(){return this.isTrue("water_lacks")}tankLifted(){return this.isTrue("tank_lifted")}displayEnabled(){return this.ent("display")?this.pending("display",this.st("display"))==="on":!0}misting(){if(!this.pending("power",this.isOn())||this.waterLow()||this.tankLifted())return!1;if(this.uiMode()==="auto"){let e=this.current(),t=this.target();if(e!==void 0&&t!==void 0&&e>=t+1)return!1}return!0}effectiveLevel(){return this.uiMode()==="sleep"?2:this.mistLevel()}statusText(){let e=this.ent("humidifier");if(!e||e.state==="unavailable")return"Offline";if(!this.pending("power",this.isOn()))return"Off";if(this.tankLifted())return"Water tank removed";if(this.waterLow())return"Out of water";let t=this.uiMode(),r=this.target();return t==="auto"?this.misting()?`Auto \xB7 Humidifying to ${this.fmt(r)}%`:`Auto \xB7 Target ${this.fmt(r)}% reached`:t==="sleep"?"Sleep \xB7 Quiet mist, display off":`Manual \xB7 Mist level ${this.mistLevel()}`}alerts(){let e=[];return this.tankLifted()?e.push({icon:Y5,text:"The water tank is off the base. Seat it to resume."}):this.waterLow()&&e.push({icon:Y5,text:"Water tank is empty. Refill it to resume misting."}),e}stats(){let e=this.current(),t=this.uiMode(),r=this.pending("power",this.isOn());return[{key:"hum",icon:Q5,label:"Humidity",value:this.fmt(e),unit:"%",entity:this.eid("humidity")??this.eid("humidifier")},{key:"mist",icon:e3,label:"Mist",value:r?t==="sleep"?"Quiet":String(this.mistLevel()):"Off",unit:r&&t!=="sleep"?"/9":void 0,sub:t==="auto"&&r?"Auto":void 0,entity:this.eid("mist_level")},{key:"water",icon:J0,label:"Water",value:this.tankLifted()?"Removed":this.waterLow()?"Empty":"OK",tone:this.tankLifted()||this.waterLow()?"warn":"good",entity:this.eid("water_lacks")}]}view(){let e=this.pending("power",this.isOn()),t=this.pending("showTarget",!1),r=this.uiMode();return{on:e,displayOn:e&&this.displayEnabled()&&r!=="sleep",displayValue:t?this.target():this.current(),displayBlink:t,mode:r,mistLevel:this.effectiveLevel(),misting:this.misting(),nightLight:this.nightLevel(),waterLow:this.waterLow(),tankLifted:this.tankLifted(),wifi:this.has("humidifier"),waterLevel:this.waterLow()?.05:.68,dark:this.dark}}renderStage(){return Ci(this.view(),this.uid)}renderOverlay(){let e=this.current(),t=this.target();return e===void 0?b:x`<div class="hero left">
      <div class="big">${this.fmt(e)}<span class="u">%</span></div>
      <div class="cap">Relative humidity</div>
      ${t!==void 0?x`<div class="cap2">Target ${this.fmt(t)}%</div>`:b}
    </div>`}syncEffects(e){let t=this.view(),r=t.mistLevel;if(t.misting){let o=t.dark,a=o?"236,244,252":"128,150,180";e.set("jet",{kind:"puff",x:H7.x,y:H7.y-1,spreadX:3.5,spreadY:1,rate:10+r*3,angle:J9,cone:.12,speed:[40+r*6,58+r*8],life:[.7,1.1],size:[3.5,9+r*.6],alpha:o?.12+r*.008:.16+r*.01,color:a,drag:1.1,turbulence:4,fadeIn:.1});let H=Math.cos(J9),V=14+r*1.5;e.set("mist",{kind:"puff",x:H7.x+H*V,y:H7.y-V,spreadX:6,spreadY:4,rate:4+r*2.2,angle:(J9-Math.PI/2)/2,cone:.35,speed:[14+r*2.5,26+r*3.5],life:[2.4,3.4+r*.15],size:[9,26+r*2.4],alpha:o?.07+r*.007:.09+r*.009,color:a,drag:.45,gravity:[0,3],turbulence:13,fadeIn:.2});let n=ri(t.waterLevel);e.set("bubbles",{kind:"dot",x:250,y:r3.y+r3.h-6,spreadX:10,rate:.6+r*.18,angle:-Math.PI/2,cone:.15,speed:[22,40],life:[2.5,4],size:[1.1,1.7],alpha:.75,color:"235,245,255",turbulence:4,clip:[r3.x,n+2,r3.w,r3.y+r3.h-n-2]})}else e.set("jet",null),e.set("mist",null),e.set("bubbles",null)}renderControls(){let e=this.pending("power",this.isOn()),t=this.uiMode(),r=this.attr("humidifier","available_modes")??["auto","normal","sleep"],o=[{value:"auto",label:"Auto",icon:Y0},{value:"sleep",label:"Sleep",icon:i7},{value:"manual",label:"Manual",icon:ve}].filter(d=>d.value==="manual"?r.includes("normal")||r.includes("manual"):r.includes(d.value)),a=this.num("humidifier","min_humidity")??30,H=this.num("humidifier","max_humidity")??80,V=this.target(),n=this.nightLevel(),L=n>=1?"Bright":n>0?"Dim":"Off",s=this.displayEnabled(),l=this.st("auto_off")==="on";return x`
      <aa-segmented
        .options=${o}
        .value=${e?t:""}
        label="Mode"
        @value-changed=${d=>this.setMode(d.detail.value)}
      ></aa-segmented>
      <div class="row">
        <div class="row-head"><span>Target humidity${t==="auto"?"":" \xB7 used in Auto"}</span><span class="val">${this.fmt(V)}%</span></div>
        <aa-slider
          novalue
          label="Target humidity"
          unit="%"
          .min=${a}
          .max=${H}
          .step=${1}
          .value=${V??50}
          .marker=${this.current()}
          @value-changing=${()=>this.setPending("showTarget",!0,4e3)}
          @value-changed=${d=>this.setTarget(d.detail.value)}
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
              @value-changed=${d=>this.setMist(d.detail.value)}
            ></aa-slider>
          </div>`:b}
      <div class="chips">
        ${this.ent("night_light")?x`<button class="chip ${n>0?"on":""}" @click=${()=>this.cycleNight()} title="Night light">
              ${z(n>0?J4:e7)} Night light
              <span class="state">${L}</span>
            </button>`:b}
        ${this.ent("display")?x`<button
              class="chip ${s?"on":""}"
              ?disabled=${t==="sleep"&&e}
              title=${t==="sleep"&&e?"The display stays off in Sleep mode":"Display"}
              @click=${()=>this.toggleSwitch("display","display",s)}
            >
              ${z(ne)} Display <span class="state">${s?"On":"Off"}</span>
            </button>`:b}
        ${this.ent("auto_off")?x`<button
              class="chip ${l?"on":""}"
              title="Turn off automatically once the target humidity is reached"
              @click=${()=>this.toggleSwitch("auto_off","autooff",l)}
            >
              ${z(m0)} Auto off <span class="state">${l?"On":"Off"}</span>
            </button>`:b}
      </div>
    `}setMode(e){let t=this.eid("humidifier");if(!t)return;let r=this.haModeFor(e);this.setPending("mode",r),this.setPending("power",!0),this.call("humidifier","set_mode",{entity_id:t,mode:r})}setTarget(e){let t=this.eid("humidifier");t&&(this.setPending("target",e,2e5),this.setPending("showTarget",!0,4e3),this.call("humidifier","set_humidity",{entity_id:t,humidity:e}))}setMist(e){let t=this.eid("mist_level");t&&(this.setPending("mist",e),this.call("number","set_value",{entity_id:t,value:e}))}cycleNight(){let e=this.ent("night_light");if(!e)return;let t=e.entity_id.split(".")[0],r=this.nightLevel();if(t==="select"){let o=e.attributes.options??["bright","dim","off"],a=r===0?"dim":r<1?"bright":"off",H=o.includes(a)?a:o[0];this.setPending("night",H),this.call("select","select_option",{entity_id:e.entity_id,option:H})}else if(t==="light")r===0?this.call("light","turn_on",{entity_id:e.entity_id,brightness_pct:50}):r<1?this.call("light","turn_on",{entity_id:e.entity_id,brightness_pct:100}):this.call("light","turn_off",{entity_id:e.entity_id});else{let o=r===0?50:r<1?100:0;this.setPending("night",String(o)),this.call("number","set_value",{entity_id:e.entity_id,value:o})}}toggleSwitch(e,t,r){let o=this.eid(e);o&&(this.setPending(t,r?"off":"on"),this.call("switch",r?"turn_off":"turn_on",{entity_id:o}))}};V7.styles=[u1,b1,G`${_1(ii)}`,G`:host { --aa-accent: #3d8bfd; }`];var ai={w:500,h:700},j3=[400,460],L7=.53,li=250-247.5*L7,di=432-666*L7,i3=(i,C)=>({x:li+i*L7,y:di+C*L7}),U={l:55,r:440,top:72,bot:640},R1={back:26,corner:62,front:72},Hi=388,A1={x:233,y:456,w:12,h:126},C3=(U.l+U.r)/2,Vi=i3(U.l+50,52),ML=i3(U.r-50,52),J5={x0:Vi.x,x1:ML.x,y:Vi.y},e6=i3(A1.x,A1.y),ni=i3(A1.x+A1.w,A1.y+A1.h),x5={x:e6.x,y:e6.y,w:ni.x-e6.x,h:ni.y-e6.y},Li=i3(U.l,U.top),si=i3(U.r,U.bot),Se={x0:Li.x,x1:si.x,top:Li.y,bottom:si.y},t6=(()=>{let i=i3(U.r-6,600);return`M${i.x} ${i.y} C${i.x+22} ${i.y} ${i.x+26} ${i.y+26} ${i.x+40} ${i.y+32} S ${i.x+60} ${i.y+38} ${j3[0]+10} ${i.y+38}`})(),f5={auto:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm-2.2 12.5L12 8l2.2 7.5M10.4 13.4h3.2",laundry:"M8 4l-4 3 2 3 2-1v11h8V9l2 1 2-3-4-3h-2a2 2 0 0 1-4 0z",plug:"M9 3v5M15 3v5M7 8h10v3a5 5 0 0 1-10 0zM12 16v5",wifi:"M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0M12 19.5v.1",bucket:"M6 6h12l-1.4 13H7.4zM5 6h14M9 3h6",defrost:"M12 3s-5 6-5 10a5 5 0 0 0 10 0c0-4-5-10-5-10zM10 13h4M12 11v4",timer:"M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z",lock:"M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5z",pump:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",fan:"M12 12m-2 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0M12 10C11 5 7 4 6 7s3 4 6 5M14 12c5-1 6 3 3 4s-4-3-5-6M10.3 13.2c-2 4.6 1 7.4 3 5.4s-1-4-3.3-5.4",mode:"M7 17V7l5 6 5-6v10",minus:"M7 12h10",power:"M12 4v8M8 6.5a7 7 0 1 0 8 0",plus:"M7 12h10M12 7v10"};function v5(i,C,e,t,r,o=""){let a=t/24;return g`<g class=${o} transform="translate(${C-t/2} ${e-t/2}) scale(${a})">
    <path d=${i} fill="none" stroke=${r} stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" />
  </g>`}function lL(i,C){let e=i.on,t="#f2f8ff",r="rgba(70,76,86,0.22)",o="#ff4d4f",a=s=>e&&s?t:r,H=i.mode==="low"?1:i.mode==="medium"?2:i.mode==="high"?3:0,V=i.displayValue===void 0?"--":String(Math.max(0,Math.min(99,Math.round(i.displayValue)))).padStart(2," "),n=18,L=e?`url(#${C}-led)`:void 0;return g`
    <rect x="0" y="0" width="380" height="60" rx="4" fill=${`url(#${C}-panel)`} />
    <g filter=${L??""}>
      ${[1,2,3].map((s,l)=>g`<g fill=${a(H===s||i.mode==="dryer"&&s===3)}>
          ${Array.from({length:s},(d,p)=>g`<rect x=${70+l*14+p*3-(s-1)*1.5} y=${n-5} width="1.6" height="10" rx="0.6" />`)}
        </g>`)}
      ${v5(f5.auto,122,n,10,a(i.mode==="auto"))}
      ${v5(f5.laundry,138,n,10,a(i.mode==="dryer"))}
      ${v5(f5.plug,154,n,10,a(!0))}
      <g class=${i.displayBlink&&e?"blink":""}>
        ${X5(e?V:"  ",170,n-10,11,20,{on:t,off:"rgba(70,76,86,0.08)",weight:.2,slant:.06},.3)}
      </g>
      <text x="200" y=${n+9} font-size="6" font-family="Helvetica, Arial, sans-serif" font-weight="700" fill=${a(!0)}>%</text>
      ${v5(f5.wifi,218,n,10,a(i.wifi))}
      ${v5(f5.bucket,234,n,10,e&&i.bucketFull?o:r,i.bucketFull&&e?"blink-slow":"")}
      ${v5(f5.defrost,250,n,10,r)}
      ${v5(f5.timer,266,n,10,r)}
      ${v5(f5.lock,282,n,10,r)}
      ${v5(f5.pump,298,n,10,e&&i.pump?i.pumpFault?o:t:r,i.pumpFault&&e?"blink-slow":"")}
    </g>
    ${[["fan",92],["mode",124],["minus",156],["power",190],["plus",224],["timer",256],["lock",288]].map(([s,l])=>g`<g>
        <circle cx=${l} cy="44" r="8.5" fill="none" stroke="rgba(70,76,86,0.42)" stroke-width="1" />
        ${v5(f5[s],Number(l),44,10,"rgba(70,76,86,0.6)")}
      </g>`)}
  `}var r6=2*R1.front-R1.corner;function n7(i,C=0,e=1,t=12){let r=U.l+14+10*i,o=U.r-14-10*i,a=R1.corner-2-(R1.corner-R1.back-6)*i,H=(R1.front-R1.corner)*(1-i)+1.5*i,V=[];for(let n=0;n<=t;n++){let L=C+(e-C)*n/t;V.push([r+(o-r)*L,a+4*H*L*(1-L)])}return V}var Mi=i=>i.map(([C,e],t)=>`${t?"L":"M"}${C.toFixed(1)} ${e.toFixed(2)}`).join(""),dL=Array.from({length:9},(i,C)=>.05+.71*Math.pow(C/8,1.12)),A0={t0:.18,t1:.52,u0:.17,u1:.83};function pi(i,C){let e=l=>`${C}-${l}`,t=l=>`url(#${e(l)})`,r=Math.max(0,Math.min(1,i.bucketFull?1:i.bucket)),o=A1.y+A1.h*(1-r),a=`M${U.l} ${R1.corner} Q${C3} ${r6} ${U.r} ${R1.corner}
    V${U.bot-24} Q${U.r} ${U.bot} ${U.r-26} ${U.bot} H${U.l+26} Q${U.l} ${U.bot} ${U.l} ${U.bot-24} Z`,H=`M${U.l} ${R1.corner} C${U.l} ${R1.back+16} ${U.l+7} ${R1.back} ${U.l+32} ${R1.back}
    H${U.r-32} C${U.r-7} ${R1.back} ${U.r} ${R1.back+16} ${U.r} ${R1.corner} Q${C3} ${r6} ${U.l} ${R1.corner} Z`,V=n7(A0.t0,A0.u0,A0.u1),n=n7(A0.t1,A0.u0+.01,A0.u1-.01),L=`${Mi(V)}L${n.slice().reverse().map(([l,d])=>`${l.toFixed(1)} ${d.toFixed(2)}`).join("L")}Z`,s=g`
    <ellipse cx=${C3} cy=${U.bot+18} rx="250" ry="18" fill=${t("shadow")} />
    <!-- casters -->
    ${[118,377].map(l=>g`<g>
        <rect x=${l-26} y=${U.bot-8} width="52" height="20" rx="5" fill="#26292d" />
        <rect x=${l-18} y=${U.bot+6} width="36" height="17" rx="7" fill="#1b1d20" />
        <rect x=${l-14} y=${U.bot+8} width="14" height="4" rx="2" fill="#4f555d" opacity="0.7" />
      </g>`)}

    <!-- front shell -->
    <path d=${a} fill=${t("bodyH")} />
    <path d=${a} fill=${t("bodyV")} />
    <!-- handle recesses glimpsed at the sides -->
    <path d=${`M${U.l+1.5} 118 v62`} stroke="#9aa1a9" stroke-width="3.5" stroke-linecap="round" opacity="0.65" />
    <path d=${`M${U.r-1.5} 118 v62`} stroke="#8d949c" stroke-width="3.5" stroke-linecap="round" opacity="0.75" />
    <!-- logo -->
    <text x=${C3-8} y="151" text-anchor="middle" font-family="'Avenir Next','Futura','Montserrat','Helvetica Neue',Arial,sans-serif"
      font-size="14.5" font-weight="500" fill="#6b6f75" letter-spacing="0.3">GoveeLife</text>

    <!-- bucket: seam, darker lower edge, level window and caution label -->
    <path d=${`M${U.l+1} ${Hi} H${U.r-1}`} stroke="#000" stroke-opacity="0.2" stroke-width="1.6" />
    <path d=${`M${U.l+2} ${Hi+2} H${U.r-2}`} stroke="#ffffff" stroke-opacity="0.95" stroke-width="1.6" />
    <path d=${`M${U.l+30} ${U.bot-2} H${U.r-30}`} stroke="#000" stroke-opacity="0.12" stroke-width="4" stroke-linecap="round" />
    <g>
      <rect x=${A1.x-2.5} y=${A1.y-2.5} width=${A1.w+5} height=${A1.h+5} rx="8" fill="#e8eaed" />
      <rect x=${A1.x} y=${A1.y} width=${A1.w} height=${A1.h} rx="6" fill=${t("win")} />
      <g clip-path=${t("winClip")}>
        <rect x=${A1.x} y=${o} width=${A1.w} height=${A1.y+A1.h-o} fill=${t("water")} style="transition: y 1.5s ease, height 1.5s ease" />
        <rect x=${A1.x} y=${o} width=${A1.w} height="2" fill="#e6f3ff" opacity="0.9" />
      </g>
      <rect x=${A1.x+2} y=${A1.y+6} width="2.4" height=${A1.h-12} rx="1.2" fill="#fff" opacity="0.35" />
    </g>
    <g opacity="0.8">
      <text x="326" y="459" font-family="Helvetica, Arial, sans-serif" font-size="5.2" font-weight="700" fill="#4b4f55">Caution</text>
      ${[0,1,2,3].map(l=>g`<rect x="326" y=${463+l*4} width=${l===3?34:58} height="1.6" fill="#8b9096" />`)}
    </g>

    <!-- top, seen from just above: louvered outlet nearest, vent opening under it, touch panel at the back -->
    <path d=${H} fill=${t("top")} />
    <g clip-path=${t("topClip")}>
      <path d=${L} fill="#7d858f" opacity="0.2" />
      ${[.3,.44,.56,.7].map(l=>{let d=n7(A0.t0,l,l,1)[0],p=n7(A0.t1,l,l,1)[0];return g`<path d=${`M${d[0].toFixed(1)} ${d[1].toFixed(2)}L${p[0].toFixed(1)} ${p[1].toFixed(2)}`} stroke="#fbfcfd" stroke-width="1.1" opacity="0.9" />`})}
      ${dL.map(l=>g`<path d=${Mi(n7(l))} fill="none" stroke="#aeb5be" stroke-opacity=${(.75-.3*l).toFixed(2)} stroke-width="1.1" />`)}
      <!-- touch panel along the back edge, foreshortened -->
      <g transform=${`translate(${C3-190*.56} ${R1.back+4}) scale(0.56 ${9/60})`}>${lL(i,C)}</g>
    </g>
    <path d=${H} fill="none" stroke="#ffffff" stroke-width="1.2" />
    <!-- crease where the top rolls over into the front -->
    <path d=${`M${U.l+2} ${R1.corner} Q${C3} ${r6} ${U.r-2} ${R1.corner}`} fill="none" stroke="#a9b2bf" stroke-opacity="0.75" stroke-width="1.6" />
    <path d=${`M${U.l+4} ${R1.corner+2.6} Q${C3} ${r6+2.6} ${U.r-4} ${R1.corner+2.6}`} fill="none" stroke="#ffffff" stroke-width="3" />
  `;return x`<svg viewBox=${i.trace?`0 0 ${ai.w} ${ai.h}`:`0 0 ${j3[0]} ${j3[1]}`}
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
        <stop offset="0" stop-color="#000" stop-opacity=${i.dark?.6:.32} />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
      <filter id=${e("led")} x="-10%" y="-40%" width="120%" height="180%">
        <feGaussianBlur stdDeviation="0.9" result="b" />
        <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
      <clipPath id=${e("topClip")}><path d=${H} /></clipPath>
      <clipPath id=${e("winClip")}><rect x=${A1.x} y=${A1.y} width=${A1.w} height=${A1.h} rx="6" /></clipPath>
    </defs>
    ${i.trace?s:g`
        ${i.pump?g`<g>
              <path d=${t6} fill="none" stroke="#000" stroke-opacity="0.18" stroke-width="7" transform="translate(0 4)" />
              <path d=${t6} fill="none" stroke="#d7dde4" stroke-width="6" stroke-linecap="round" />
              <path d=${t6} fill="none" stroke="#fff" stroke-opacity="0.8" stroke-width="1.4" transform="translate(0 -1.5)" />
              <path class=${i.pumping?"hose-flow":"hose-flow idle"} d=${t6} fill="none" stroke="#5aa9ff"
                stroke-width="3.2" stroke-linecap="round" stroke-dasharray="14 60" opacity=${i.pumping?.9:0} />
            </g>`:null}
        <g transform=${`translate(${li} ${di}) scale(${L7})`}>${s}</g>`}
  </svg>`}var ci=`
  .hose-flow { animation: aa-hose 1.6s linear infinite; }
  .hose-flow.idle { animation: none; }
  @keyframes aa-hose { from { stroke-dashoffset: 74; } to { stroke-dashoffset: 0; } }
  .blink { animation: aa-blink 1s steps(2, start) infinite; }
  .blink-slow { animation: aa-blink 1.6s steps(2, start) infinite; }
  @keyframes aa-blink { to { opacity: 0.2; } }
`;function mi(){let i="demo_govee_h7152",C="basement_dehumidifier",e=0;return{platform:"govee",device:Y(i,"Govee","H7152","Basement Dehumidifier"),entities:[{entity_id:`humidifier.${C}`,state:"on",attributes:{friendly_name:"Basement Dehumidifier",device_class:"dehumidifier",available_modes:["low","medium","high","auto","dryer"],min_humidity:30,max_humidity:80,humidity:45,mode:"auto",supported_features:1},reg:{translation_key:"govee_humidifier"}},{entity_id:`sensor.${C}_humidity`,state:"58.4",attributes:{friendly_name:"Basement Dehumidifier Humidity",device_class:"humidity",unit_of_measurement:"%",state_class:"measurement"},reg:{translation_key:"sensor_humidity"}},{entity_id:`sensor.${C}_temperature`,state:"64.2",attributes:{friendly_name:"Basement Dehumidifier Temperature",device_class:"temperature",unit_of_measurement:"\xB0F",state_class:"measurement"},reg:{translation_key:"sensor_temperature"}},{entity_id:`sensor.${C}_mode`,state:"pump",attributes:{friendly_name:"Basement Dehumidifier Mode",device_class:"enum",options:["pump","tank"]},reg:{translation_key:"govee_dehumidifier_mode"}},{entity_id:`binary_sensor.${C}_pump_state`,state:"off",attributes:{friendly_name:"Basement Dehumidifier Pump state",device_class:"problem"},reg:{translation_key:"govee_pump_state"}},{entity_id:`binary_sensor.${C}_water_tank_full`,state:"off",attributes:{friendly_name:"Basement Dehumidifier Water tank full",device_class:"problem"},reg:{translation_key:"govee_water_full"}},{entity_id:`button.${C}_clear_water_alert`,state:"unknown",attributes:{friendly_name:"Basement Dehumidifier Clear water alert"},reg:{translation_key:"clear_water_full"}},{entity_id:`binary_sensor.${C}_connectivity`,state:"on",attributes:{friendly_name:"Basement Dehumidifier Connectivity",device_class:"connectivity"},reg:{translation_key:"device_connectivity",entity_category:"diagnostic"}},{entity_id:`sensor.${C}_power`,state:"512",attributes:{friendly_name:"Basement Dehumidifier Power",device_class:"power",unit_of_measurement:"W",state_class:"measurement"},reg:{device_id:"demo_plug"}},{entity_id:`sensor.${C}_energy`,state:"412.7",attributes:{friendly_name:"Basement Dehumidifier Energy",device_class:"energy",unit_of_measurement:"kWh",state_class:"total_increasing"},reg:{device_id:"demo_plug"}}],service(t,r,o,a){let H=`humidifier.${C}`;return r==="humidifier"&&(o==="turn_on"?t.set(H,"on"):o==="turn_off"?t.set(H,"off"):o==="toggle"?t.set(H,t.get(H)?.state==="on"?"off":"on"):o==="set_mode"?t.set(H,"on",{mode:a.mode}):o==="set_humidity"&&t.set(H,void 0,{humidity:Number(a.humidity)})),r==="button"&&o==="press"&&(t.set(`binary_sensor.${C}_water_tank_full`,"off"),t.set(a.entity_id,new Date().toISOString())),!0},tick(t,r){let o=t.get(`humidifier.${C}`);if(!o)return;let a=t.get(`binary_sensor.${C}_water_tank_full`)?.state==="on",H=Number(t.get(`sensor.${C}_humidity`)?.state??58),V=Number(o.attributes.humidity??45),n=o.attributes.mode,L=o.state==="on"&&!a&&(n!=="auto"||H>V),s=n==="low"?.6:n==="high"||n==="dryer"?1.4:1,l=C2(H,L?30:64,L?.06*s:.03,r);Math.abs(l-H)>=.1&&t.set(`sensor.${C}_humidity`,l.toFixed(1));let d=o.state!=="on"?.8:L?480+s*40+Math.random()*20:46;t.set(`sensor.${C}_power`,d.toFixed(0)),e+=r,e>3600&&(e=0)}}}var Ze={low:"M5 16h2V8H5zm0 0",medium:"M4 16h2V8H4zm5 0h2V8H9z",high:"M3 16h2V8H3zm5 0h2V8H8zm5 0h2V8h-2z"},s7=class extends M1{constructor(){super(...arguments);this.primaryRole="humidifier";this.viewBox=j3;this.defaultName="Govee H7152 Dehumidifier";this.roleSpecs={humidifier:{domains:["humidifier"],keys:["govee_humidifier"],anyOfDomain:!0},humidity:{domains:["sensor"],keys:["sensor_humidity"],deviceClasses:["humidity"],patterns:[/humidity$/]},temperature:{domains:["sensor"],keys:["sensor_temperature"],deviceClasses:["temperature"]},drain_mode:{domains:["sensor"],keys:["govee_dehumidifier_mode","drain_mode"],filter:e=>!e.state?.attributes.options||e.state.attributes.options.includes("pump")},pump_fault:{domains:["binary_sensor"],keys:["govee_pump_state","pump_fault"],patterns:[/pump_(state|fault)$/]},water_full:{domains:["binary_sensor"],keys:["govee_water_full","water_full"],patterns:[/water_(tank_)?full/]},water_latch:{domains:["binary_sensor"],keys:["govee_water_full"],patterns:[/water_tank_full$/],shared:!0},clear_alert:{domains:["button"],keys:["clear_water_full"],patterns:[/clear_water/]},connectivity:{domains:["binary_sensor"],keys:["device_connectivity"],deviceClasses:["connectivity"]},power:{domains:["sensor"],deviceClasses:["power"],units:["W"],patterns:[/_power$/],nearby:!0},energy:{domains:["sensor"],deviceClasses:["energy"],units:["kWh"],patterns:[/_energy$/],nearby:!0}}}static getConfigElement(){return document.createElement("govee-h7152-card-editor")}static getStubConfig(e){return w1(e,["govee","goveelife","mqtt"],t=>t.model.includes("h7152")||t.model.includes("h715"))}demoFixture(){return mi()}mode(){return String(this.pending("mode",this.attr("humidifier","mode")??"auto")).toLowerCase()}target(){return this.pending("target",this.num("humidifier","humidity"))}current(){return this.num("humidity")??this.num("humidifier","current_humidity")}full(){return this.isTrue("water_full")}latched(){return this.isTrue("water_latch")}flaggedFor(){let e=this.latched()?this.ent("water_latch"):this.full()?this.ent("water_full"):void 0;if(!e)return;let t=[Date.parse(String(e.attributes.changed_at??"")),Date.parse(e.last_changed)].filter(H=>Number.isFinite(H));if(!t.length)return;let r=Date.now()-Math.min(...t),o=Math.floor(r/864e5);if(o>=1)return`${o} day${o===1?"":"s"}`;let a=Math.floor(r/36e5);return a>=1?`${a} h`:"under an hour"}pumpMode(){return this.st("drain_mode")==="pump"}compressor(){if(!this.pending("power",this.isOn())||this.full())return!1;let t=this.num("power");if(t!==void 0)return t>=(this._config?.compressor_watts??150);if(this.mode()==="auto"){let r=this.current(),o=this.target();if(r!==void 0&&o!==void 0&&r<=o)return!1}return!0}fanLevel(){if(!this.pending("power",this.isOn()))return 0;let e=this.mode();return e==="low"?1:e==="medium"?2:e==="high"||e==="dryer"?3:this.compressor()?2:this.num("power")!==void 0&&(this.num("power")??0)>15?1:0}statusText(){let e=this.ent("humidifier");if(!e||e.state==="unavailable")return"Offline";if(!this.pending("power",this.isOn()))return"Off";if(this.full()){let H=this.flaggedFor();return`Bucket full${H?` for ${H}`:""} \xB7 stopped`}let t=this.mode(),r=this.target(),o=this.compressor();return t==="auto"?o?`Auto \xB7 Drying to ${this.fmt(r)}%`:`Auto \xB7 ${this.fmt(r)}% reached, idle`:t==="dryer"?"Laundry drying \xB7 High speed":`Continuous \xB7 ${t==="low"?"Low":t==="medium"?"Medium":"High"} speed`}alerts(){let e=[],t=this.flaggedFor(),r=t?` Flagged ${t} ago.`:"";return this.full()?e.push({icon:Y5,text:this.pumpMode()?`Bucket full or removed.${r} Check the drain hose and pump.`:`Bucket full or removed.${r} Empty it, then clear the alert.`,tone:"warn"}):this.latched()&&e.push({icon:Y5,text:`Govee still flags the bucket full.${r} If it has been emptied, clear the alert.`,tone:"info"}),this.isTrue("pump_fault")&&e.push({icon:p1,text:"Pump malfunction reported. Check the hose for kinks or blockage.",tone:"error"}),e}stats(){let e=[],t=this.ent("temperature");t&&e.push({key:"t",icon:h2,label:"Temperature",value:this.fmt(this.num("temperature"),1),unit:t.attributes.unit_of_measurement,entity:t.entity_id});let r=this.num("power");return this.ent("power")&&e.push({key:"p",icon:X0,label:"Power",value:this.fmt(r),unit:"W",sub:this.compressor()?"Compressor on":(r??0)>15?"Fan only":"Standby",entity:this.eid("power")}),e.push({key:"drain",icon:this.pumpMode()?ye:K9,label:"Drain",value:this.pumpMode()?"Pump":this.ent("drain_mode")?"Bucket":"\u2014",sub:this.full()?`Full${this.flaggedFor()?` \xB7 ${this.flaggedFor()}`:"!"}`:this.isTrue("pump_fault")?"Pump fault":this.latched()?"Alert latched":void 0,tone:this.full()||this.isTrue("pump_fault")?"warn":void 0,entity:this.eid("drain_mode")}),e}view(){let e=this.pending("power",this.isOn()),t=this.pending("showTarget",!1);return{on:e,mode:this.mode(),displayValue:t?this.target():this.current(),displayBlink:t,bucket:this.pumpMode()?.12:.45,bucketFull:this.full(),pump:this.pumpMode(),pumpFault:this.isTrue("pump_fault"),pumping:this.pumpMode()&&this.compressor(),wifi:this.st("connectivity")!=="off",dark:this.dark}}renderStage(){return pi(this.view(),this.uid)}renderOverlay(){let e=this.current();if(e===void 0)return b;let t=this.target();return x`<div class="hero left">
      <div class="big">${this.fmt(e,e%1?1:0)}<span class="u">%</span></div>
      <div class="cap">Room humidity</div>
      ${t!==void 0?x`<div class="cap2">${this.mode()==="auto"?"Target":"Auto target"} ${this.fmt(t)}%</div>`:b}
    </div>`}syncEffects(e){let t=this.fanLevel(),r=this.compressor(),o=this.dark;if(t>0){e.set("exhaust",{kind:"streak",x:(J5.x0+J5.x1)/2,y:J5.y-4,spreadX:(J5.x1-J5.x0)/2-10,spreadY:3,rate:7+t*6,angle:-Math.PI/2,cone:.12,speed:[70+t*25,100+t*30],life:[.8,1.2],size:[1.6,.6],alpha:r?o?.22:.26:o?.14:.16,color:r?o?"255,214,176":"214,138,80":o?"215,225,240":"130,140,155",drag:.6,turbulence:5,fadeIn:.25}),e.set("heat",{kind:"puff",x:(J5.x0+J5.x1)/2,y:J5.y-8,spreadX:60,spreadY:4,rate:r?6+t*2:0,angle:-Math.PI/2,cone:.3,speed:[30,55],life:[1.2,1.8],size:[10,34],alpha:o?.05:.06,color:o?"255,190,130":"240,150,80",drag:.6,turbulence:10});for(let a of[-1,1]){let H=a<0?Se.x0:Se.x1;e.set(`intake${a}`,{kind:"streak",x:H+a*58,y:255,spreadX:14,spreadY:80,rate:2+t*2,angle:a<0?0:Math.PI,cone:.12,speed:[26+t*8,38+t*10],life:[1.3,1.7],size:[1.3,.5],alpha:o?.3:.28,color:o?"130,190,255":"70,135,215",drag:.15,turbulence:3,fadeIn:.35,clip:a<0?[0,150,H-2,260]:[H+2,150,j3[0]-H,260]})}}else for(let a of["exhaust","heat","intake-1","intake1"])e.set(a,null);r&&!this.pumpMode()&&!this.full()?e.set("drip",{kind:"drop",x:x5.x+x5.w/2,y:x5.y+2,spreadX:1,rate:1.2,angle:Math.PI/2,speed:[10,20],life:[.9,1.1],size:[1.1,1.1],alpha:.9,color:"170,215,255",gravity:[0,90],clip:[x5.x,x5.y,x5.w,x5.h],floorY:x5.y+x5.h*.55}):e.set("drip",null)}renderControls(){let e=this.pending("power",this.isOn()),t=(this.attr("humidifier","available_modes")??["low","medium","high","auto","dryer"]).map(s=>s.toLowerCase()),r={auto:["Auto",Y0],low:["Low",Ze.low],medium:["Med",Ze.medium],high:["High",Ze.high],dryer:["Dryer",fe]},a=["auto","low","medium","high","dryer"].filter(s=>t.includes(s)).map(s=>({value:s,label:r[s][0],icon:r[s][1]})),H=this.num("humidifier","min_humidity")??30,V=this.num("humidifier","max_humidity")??80,n=this.target(),L=this.mode()==="auto";return x`
      <aa-segmented
        .options=${a}
        .value=${e?this.mode():""}
        label="Mode"
        @value-changed=${s=>this.setMode(s.detail.value)}
      ></aa-segmented>
      <div class="row">
        <div class="row-head">
          <span>Target humidity${L?"":" \xB7 switches to Auto"}</span><span class="val">${this.fmt(n)}%</span>
        </div>
        <aa-slider
          novalue
          label="Target humidity"
          unit="%"
          .min=${H}
          .max=${V}
          .step=${5}
          .value=${n??45}
          .marker=${this.current()}
          @value-changing=${()=>this.setPending("showTarget",!0,4e3)}
          @value-changed=${s=>this.setTarget(s.detail.value)}
        ></aa-slider>
      </div>
      ${(this.full()||this.latched())&&this.ent("clear_alert")?x`<div class="chips">
            <button class="chip" @click=${()=>this.clearAlert()}>
              ${z(K9)} Bucket emptied · clear alert
            </button>
          </div>`:b}
      ${this.has("humidity")?b:x`<div class="row-head"><span>Room humidity needs the Govee account login in the integration options.</span></div>`}
    `}setMode(e){let t=this.eid("humidifier");t&&(this.setPending("mode",e),this.setPending("power",!0),this.call("humidifier","set_mode",{entity_id:t,mode:e}))}setTarget(e){let t=this.eid("humidifier");t&&(this.setPending("target",e,9e4),this.setPending("showTarget",!0,4e3),this.call("humidifier","set_humidity",{entity_id:t,humidity:e}),this.mode()!=="auto"&&(this.attr("humidifier","available_modes")??[]).includes("auto")&&this.setMode("auto"))}clearAlert(){let e=this.eid("clear_alert");e&&this.call("button","press",{entity_id:e})}};s7.styles=[u1,b1,G`${_1(ci)}`,G`:host { --aa-accent: #e0892e; }`];var pL=[[0,9,0,50],[9.1,35.4,51,100],[35.5,55.4,101,150],[55.5,125.4,151,200],[125.5,225.4,201,300],[225.5,325.4,301,500]],cL=[[0,54,0,50],[55,154,51,100],[155,254,101,150],[255,354,151,200],[355,424,201,300],[425,604,301,500]];function ui(i,C,e){let t=10**e,r=Math.floor(Math.max(0,i)*t)/t;for(let[o,a,H,V]of C)if(r<=a)return Math.round((V-H)/(a-o)*(Math.max(r,o)-o)+H);return 500}function Ai(i,C){let e=i!==void 0&&Number.isFinite(i)?ui(i,pL,1):void 0,t=C!==void 0&&Number.isFinite(C)?ui(C,cL,0):void 0;if(e===void 0&&t===void 0)return;let r=Math.max(e??0,t??0);return{value:r,category:C6(r),pollutant:t!==void 0&&(e===void 0||t>e)?"PM10":"PM2.5"}}function C6(i){return i<=50?"Good":i<=100?"Moderate":i<=150?"Sensitive groups":i<=200?"Unhealthy":i<=300?"Very unhealthy":"Hazardous"}function hi(i){return["Good","Fair","Moderate","Poor","Very poor"][Math.min(5,Math.max(1,Math.round(i)))-1]}var mL={pm25:"PM2.5",pm10:"PM10",o3:"O\u2083",ozone:"O\u2083",no2:"NO\u2082",nitrogendioxide:"NO\u2082",so2:"SO\u2082",sulfurdioxide:"SO\u2082",sulphurdioxide:"SO\u2082",co:"CO",carbonmonoxide:"CO",co2:"CO\u2082",carbondioxide:"CO\u2082",voc:"VOC",hcho:"HCHO",formaldehyde:"HCHO"};function _e(i){if(i.includes(","))return i.split(",").map(e=>_e(e.trim())).filter(Boolean).join(", ");let C=i.toLowerCase().replace(/[^a-z0-9]/g,"");return mL[C]??i.charAt(0).toUpperCase()+i.slice(1).replace(/_/g," ")}function o3(i,C,e=1,t="Daily usage"){if(!i.length)return x``;let r=300,o=86,a=14,H=16,V=Math.max(...i.map(d=>d.value),.001),n=3,L=(r-n*(i.length-1))/i.length,s=i.filter(d=>!d.partial).reduce((d,p)=>d+p.value,0)/Math.max(1,i.filter(d=>!d.partial).length),l=d=>a+(o-a-H)*(1-d/V);return x`<svg class="chart" viewBox="0 0 ${r} ${o}" preserveAspectRatio="none" role="img" aria-label=${t}>
    ${s>0?g`<line x1="0" x2=${r} y1=${l(s)} y2=${l(s)} class="avg" />
          <text x=${r} y=${l(s)-3} class="avg-t" text-anchor="end">avg ${s.toFixed(e)} ${C}</text>`:null}
    ${i.map((d,p)=>{let c=p*(L+n),f=Math.max(1.5,o-H-l(d.value));return g`<g>
        <title>${d.title??`${d.label}: ${d.value.toFixed(e)} ${C}`}</title>
        <rect x=${c} y=${o-H-f} width=${L} height=${f} rx=${Math.min(3,L/3)}
          class=${`bar ${d.highlight?"hl":""} ${d.partial?"partial":""}`} />
        ${i.length<=16||p%2===0?g`<text x=${c+L/2} y=${o-4} class="lbl" text-anchor="middle">${d.label}</text>`:null}
      </g>`})}
  </svg>`}function i6(i,C){let e=i.slice(-12),t=o=>o.toLocaleDateString(void 0,{month:"short",day:"numeric"}),r=e.map((o,a)=>{let H=new Date(o.to);return H.setDate(H.getDate()+1),{label:H.toLocaleDateString(void 0,{month:"short"}),value:o.value,highlight:a===e.length-1,title:`${t(o.from)} \u2013 ${t(o.to)}: ${Math.round(o.value)} ${C} over ${o.days} days`}});return x`<div>
    <div class="section-title">
      <span>Last ${e.length} ${e.length===1?"bill":"bills"}</span><span class="aside">${C} · National Grid bills</span>
    </div>
    ${o3(r,C,0,"Usage per bill")}
  </div>`}var Q3=G`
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
`;var fi=new Map;async function K2(i,C,e,t,r=["change","sum"],o=600*1e3,a){let H=JSON.stringify([C,e.toISOString().slice(0,13),t,r,a]),V=fi.get(H);if(V&&Date.now()-V.at<o)return V.rows;let n=await i.callWS({type:"recorder/statistics_during_period",start_time:e.toISOString(),statistic_ids:C,period:t,types:r,...a?{units:a}:{}});return fi.set(H,{at:Date.now(),rows:n??{}}),n??{}}function _2(i=0){let C=new Date;return C.setHours(0,0,0,0),C.setDate(C.getDate()-i),C}var vi=new Map;function h0(i,C){let e=C?vi.get(C):null;if(C&&e===void 0){try{e=new Intl.DateTimeFormat("en-US",{timeZone:C,year:"numeric",month:"numeric",day:"numeric"})}catch{e=null}vi.set(C,e)}if(e){let r=e.formatToParts(i),o=a=>Number(r.find(H=>H.type===a)?.value);return new Date(o("year"),o("month")-1,o("day"))}let t=new Date(i);return t.setHours(0,0,0,0),t}function Y3(i,C,e){let t=[];for(let o=C-1;o>=0;o--)t.push({day:_2(o),value:0});let r=new Map(t.map((o,a)=>[o.day.toDateString(),a]));for(let o of i)for(let a of o){let H=h0(a.start,e).toDateString(),V=r.get(H);V!==void 0&&typeof a.change=="number"&&(t[V].value+=a.change)}return t}function o6(i,C){let e=[],t=0;for(let r of i){if(typeof r.change!="number")continue;let o=h0(r.start,C),a=e.at(-1),H=a?new Date(a.to):void 0;H?.setDate(H.getDate()+1),a&&H?.getTime()===o.getTime()&&Math.abs(r.change-t)<=1e-6*Math.max(1,Math.abs(t))?(a.to=o,a.days++,a.value+=r.change):(e.push({from:o,to:o,days:1,value:r.change}),t=r.change)}return e.slice(1)}function M7(i){if(i?.length){for(let C=i.length-1;C>=0;C--)if(typeof i[C].sum=="number")return i[C].sum}}function uL(i,C){let e=new Date(C);return e.setHours(0,0,0,0),i.filter(t=>t.day.getTime()>e.getTime()).reduce((t,r)=>t+r.value,0)}function l7(i){if(!i)return;if(i instanceof Date)return Number.isNaN(i.getTime())?void 0:new Date(i.getUTCFullYear(),i.getUTCMonth(),i.getUTCDate());let C=/^(\d{4})-(\d{2})-(\d{2})/.exec(String(i));if(C)return new Date(Number(C[1]),Number(C[2])-1,Number(C[3]))}function a6(i){let C=_2(0).getTime(),e=new Date(i);return e.setHours(0,0,0,0),Math.max(0,Math.round((C-e.getTime())/864e5))}function d7(i,C,e,t,r=0){let o=l7(t);if(e==null||!o)return i===void 0?void 0:i+r;let a=uL(C,o);if(i===void 0)return e+a+r;let H=e-(i-a);return i+H+r}var xi={w:800,h:1200},p7=[400,520],f0=.565,I=399,wi=262-I*f0,$i=501-990*f0,ki=i=>wi+i*f0,H3=i=>$i+i*f0,E1={w:82,top:137,bot:727},j2={w:52.5,top:161,bot:700},Pe=104,we={d:1280,y:302},$e={yc:645,r:82.5},C5={top:680,bot:758,r0:73.5,r1:87},X={r:87,top:758,perfTop:771,perfBot:942,footTop:950,bot:990},Te={y:748,r:85.5},F2={x:77.5,top:227,bot:635},AL=[250,274.5,291,297,319,340,358,378,397,414,429,446,461,475,489,499,514,526,537,548,558,566,577,586,594,603,610,618,625],J3=ki(I),c7=X.r*f0,rm={top:H3(E1.top),outerHalfW:E1.w*f0,inner:{halfW:j2.w*f0,top:H3(j2.top),bottom:H3(j2.bot)}},i5={top:H3(X.perfTop),bottom:H3(X.perfBot)},gi={white_silver:{face:"#f3f6f9",faceHi:"#ffffff",edge:"#cbd0d4",lip:"#c9ced4",slot:"#2b2f35",side:["#b3b9c0","#eef1f4","#d3d8dd"],tunnel:["#868b92","#cfd3d8","#f0f2f5"],cone:[[0,"#dcdcde"],[.05,"#b4b2b6"],[.13,"#555256"],[.22,"#29272a"],[.33,"#333134"],[.43,"#7a7a7d"],[.51,"#b3b4b6"],[.58,"#c6c7c8"],[.66,"#8c8b8e"],[.75,"#3c3a3d"],[.85,"#242125"],[.93,"#4d4a4c"],[.98,"#a9a6a9"],[1,"#c3c0c4"]],metal:[[0,"#a9b0b8"],[.06,"#c3c9d0"],[.16,"#7f878f"],[.34,"#e3e8f0"],[.47,"#ffffff"],[.6,"#c6cdd4"],[.84,"#81888f"],[.95,"#b9c0c7"],[1,"#a1a8af"]],holes:"#07090c",foot:[[0,"#dfe2e7"],[.08,"#cdd1d9"],[.3,"#ececf2"],[.46,"#ffffff"],[.62,"#fbfcfe"],[.8,"#dfe1e6"],[.92,"#c9ccd4"],[1,"#dadde2"]]},iron_blue:{face:"#a2a5ae",faceHi:"#c4c6ce",edge:"#7b7f86",lip:"#5c6067",slot:"#24272c",side:["#6c7078","#b9bcc4","#8f939b"],tunnel:["#55585e","#8d9199","#b8bbc3"],cone:[[0,"#cac9cc"],[.06,"#aca9ac"],[.14,"#46424a"],[.2,"#5a5b5f"],[.28,"#d0d1d4"],[.36,"#76797e"],[.5,"#afafb8"],[.64,"#9b9ca5"],[.76,"#4a4d51"],[.84,"#585c5e"],[.9,"#3b3d40"],[.96,"#858284"],[1,"#c9c7ca"]],metal:[[0,"#0479c4"],[.06,"#0a8ad6"],[.16,"#2d4482"],[.34,"#0a8fe0"],[.47,"#22bcff"],[.6,"#0878c9"],[.84,"#2a4786"],[.95,"#0a86d2"],[1,"#0470b8"]],holes:"#0b0e18",foot:[[0,"#a6a7ae"],[.08,"#5d5f67"],[.18,"#3b3d42"],[.35,"#595a63"],[.5,"#9b9ea9"],[.6,"#b2b5bf"],[.75,"#91949e"],[.86,"#4d4e56"],[.94,"#3b3d42"],[1,"#6e7079"]]},black_nickel:{face:"#555a61",faceHi:"#8d939c",edge:"#3e4248",lip:"#2a2d31",slot:"#141518",side:["#26292d","#5f636a","#3f4349"],tunnel:["#1f2124","#3b3f44","#5d6268"],cone:[[0,"#cac9cc"],[.06,"#abaaad"],[.14,"#4a4147"],[.2,"#2b2d30"],[.28,"#b9bdc3"],[.36,"#484d53"],[.5,"#727984"],[.64,"#5a5e66"],[.76,"#1f1f24"],[.84,"#2f2f33"],[.9,"#141517"],[.96,"#878084"],[1,"#c9c7ca"]],metal:[[0,"#cfcccf"],[.06,"#a9a5a8"],[.16,"#565153"],[.34,"#a9a7aa"],[.47,"#e2e0e2"],[.6,"#7a777a"],[.84,"#5b5759"],[.95,"#c4c0c3"],[1,"#aeaaad"]],holes:"#000000",foot:[[0,"#939499"],[.08,"#474448"],[.18,"#222023"],[.35,"#3a3b40"],[.5,"#6a6f78"],[.6,"#7b7e88"],[.75,"#61656c"],[.86,"#333237"],[.94,"#201d1f"],[1,"#5d5c60"]]}};function a3(i,C,e){return`M${I-i} ${C+i} A${i} ${i} 0 0 1 ${I+i} ${C+i} V${e-i} A${i} ${i} 0 0 1 ${I-i} ${e-i} Z`}function hL(i,C,e,t=16){let r=[];for(let o=0;o<=t;o++){let a=Math.PI+Math.PI*o/t;r.push([I+i*Math.cos(a),C+i+i*Math.sin(a)])}for(let o=0;o<=t;o++){let a=Math.PI*o/t;r.push([I+i*Math.cos(a),e-i+i*Math.sin(a)])}return r}var Oi=a3(E1.w,E1.top,E1.bot),X3=a3(j2.w,j2.top,j2.bot),bi=`${Oi} ${X3}`,fL=hL(E1.w,E1.top,E1.bot);function Re(i,C,e){let t=(we.d-Pe/2)/(we.d-i*C),r=1-(1-t)*.35;return{a:r*C,k:t,e:I+r*i*e-r*C*I,f:we.y*(1-t)}}var yi=i=>`matrix(${i.a.toFixed(5)} 0 0 ${i.k.toFixed(5)} ${i.e.toFixed(3)} ${i.f.toFixed(3)})`,Si=i=>i.a*(I-Math.sign(i.a||1)*E1.w)+i.e,Zi=i=>i.a*(I+Math.sign(i.a||1)*E1.w)+i.e;function _i(i,C,e){return(C[0]-i[0])*(e[1]-i[1])-(C[1]-i[1])*(e[0]-i[0])}function vL(i,C){let e=[];for(let[a,H]of fL)e.push([i.a*a+i.e,i.k*H+i.f]),e.push([C.a*a+C.e,C.k*H+C.f]);e.sort((a,H)=>a[0]-H[0]||a[1]-H[1]);let t=[];for(let a of e){for(;t.length>=2&&_i(t[t.length-2],t[t.length-1],a)<=0;)t.pop();t.push(a)}let r=[];for(let a=e.length-1;a>=0;a--){let H=e[a];for(;r.length>=2&&_i(r[r.length-2],r[r.length-1],H)<=0;)r.pop();r.push(H)}return`M${t.slice(0,-1).concat(r.slice(0,-1)).map(([a,H])=>`${a.toFixed(2)} ${H.toFixed(2)}`).join("L")}Z`}var Ti=i=>C5.r0+(i-C5.top)*(C5.r1-C5.r0)/(C5.bot-C5.top);function xL(i){let C=Math.sin(i),e=700;for(let t=0;t<4;t++){let r=Ti(e);e=$e.yc+Math.sqrt(Math.max(0,$e.r*$e.r-r*r*C*C))}return e}function gL(i){let C=[];for(let e=0;e<=28;e++){let t=-Math.PI/2+Math.PI*e/28,r=xL(t-i);C.push([I+Ti(r)*Math.sin(t),r])}return C}function Ri(i){let e=`M${gL(i).map(([r,o])=>`${r.toFixed(2)} ${o.toFixed(2)}`).join("L")}`;return{body:`${e}L${I+C5.r1} ${C5.bot+1}Q${I} ${C5.bot+5} ${I-C5.r1} ${C5.bot+1}Z`,edge:e}}var ke=Ri(0),Oe=i=>i.map(([C,e])=>g`<stop offset=${C} stop-color=${e} />`);function bL(i,C){let e=i.on,t=i.night?.45:1,r=i.lcdValue.length>3?8.2:10.5;return g`
    <circle r="16.9" fill="#9aa0a7" />
    <circle r="16.2" fill="#0b0c0e" />
    <circle r="16.2" fill=${`url(#${C})`} opacity="0.5" />
    <g opacity=${e?t:0} style="transition: opacity .6s">
      <!-- level bar -->
      <rect x="-11.5" y="-6.5" width="1.4" height="12" rx="0.7" fill="#2a2e34" />
      <rect x="-11.5" y=${5.5-12*i.aqLevel} width="1.4" height=${12*i.aqLevel} rx="0.7" fill=${i.aqColor} />
      <path d="M-12.4 6.6 l1.3 1.1 l1.3 -1.1" fill="none" stroke=${i.aqColor} stroke-width="0.6" />
      <!-- mode line -->
      <g fill="#f2f5f8" font-family="Helvetica, Arial, sans-serif">
        ${i.auto?g`<text x="-3.8" y="-7.6" font-size="3.6" font-weight="600" letter-spacing="0.1">AUTO</text>
              <path d="M-7.6 -9.6 q1 -1.2 2 0 t2 0" fill="none" stroke="#f2f5f8" stroke-width="0.5" />`:g`<g>${Array.from({length:10},(o,a)=>g`<rect x=${-6+a*1.3} y=${-7.4-(a+1)*.35} width="0.8" height=${(a+1)*.35+.5}
              fill=${a<i.speed?"#f2f5f8":"#3a3f46"} />`)}</g>`}
        <text x="3" y="4.4" font-size=${r} font-weight="300" text-anchor="end">${i.lcdValue}</text>
        <text x="4" y="-0.6" font-size="2.6">${i.lcdUnit}</text>
        <text x="-3.8" y="9.6" font-size="2.5" letter-spacing="0.1" fill="#b8c0c8">${i.lcdLabel}</text>
      </g>
    </g>`}function yL(i){let e=Math.floor(Math.PI/2*X.r/4.2),t=[];for(let r=-e;r<=e;r++){let o=r*4.2/X.r,a=Math.cos(o);if(a<.1)continue;let H=I+X.r*Math.sin(o);t.push(g`<line x1=${H.toFixed(2)} y1=${X.perfTop} x2=${H.toFixed(2)} y2=${X.perfBot}
      stroke-dashoffset=${r%2?1.82:0} opacity=${(.45+.55*a).toFixed(2)}
      transform=${`translate(${H.toFixed(2)} 0) scale(${a.toFixed(3)} 1) translate(${(-H).toFixed(2)} 0)`} />`)}return g`<g stroke=${i} stroke-width="2.75" stroke-linecap="round" stroke-dasharray="0 3.64">${t}</g>`}function Pi(i,C){let e=H=>`${C}-${H}`,t=H=>`url(#${e(H)})`,r=gi[i.finish]??gi.white_silver,o=AL.map(H=>`M${I-F2.x-1.7} ${H}h3.4M${I+F2.x-1.7} ${H}h3.4`).join(""),a=g`
    <ellipse cx=${I} cy="993" rx="128" ry="11" fill=${t("shadow")} />

    <!-- LOOP -->
    <g mask=${t("see")}>
      <path class="l-hull" d=${Oi} fill=${t("side")} stroke="#000" stroke-opacity="0.1" stroke-width="1" />
      <line class="l-seam-l" x1="0" y1="0" x2="0" y2="0" stroke=${r.slot} stroke-width="1.8" opacity="0" />
      <line class="l-seam-r" x1="0" y1="0" x2="0" y2="0" stroke=${r.slot} stroke-width="1.8" opacity="0" />
      <path class="l-tunnel" d=${X3} fill=${t("tunnel")} />
      <!-- back lip of the aperture, seen through the front one -->
      <g clip-path=${t("nh")}><path class="l-far-edge" d=${X3} fill="none" stroke="#000" stroke-opacity="0.2" stroke-width="1.4" /></g>
      <g class="l-near">
        <path d=${bi} fill-rule="evenodd" fill=${r.face} />
        <!-- rounded rim: soft grey outer band, bright crown, grey lip rolling into the aperture -->
        <path d=${a3(E1.w-4.5,E1.top+4.5,E1.bot-4.5)} fill="none" stroke=${r.edge} stroke-width="9" opacity="0.75" />
        <path d=${a3(E1.w-1,E1.top+1,E1.bot-1)} fill="none" stroke=${r.edge} stroke-width="2" />
        <path d=${a3(E1.w-15,E1.top+13,E1.bot-15)} fill="none" stroke=${r.faceHi} stroke-width="9" opacity="0.9" />
        <path d=${a3(j2.w+3.6,j2.top-3.6,j2.bot+3.6)} fill="none" stroke=${r.lip} stroke-width="7.2" />
        <path d=${a3(j2.w+.7,j2.top-.7,j2.bot+.7)} fill="none" stroke="#fff" stroke-width="1.4" opacity="0.6" />
        <!-- air slots along the outer edge, broken by internal ribs -->
        <path d=${`M${I-F2.x} ${F2.top}V${F2.bot}M${I+F2.x} ${F2.top}V${F2.bot}`} stroke=${r.slot} stroke-width="2.3" />
        <path d=${o} stroke=${r.edge} stroke-width="1.6" />
        <path class="l-turn" d=${bi} fill-rule="evenodd" fill="#000" opacity="0" />
      </g>
    </g>

    <!-- CRADLE: polished cone, cut to hold the loop -->
    <path class="cone" d=${ke.body} fill=${t("cone")} />
    <path class="cone-shade" d=${ke.body} fill=${t("coneV")} />
    <path class="cone-edge" d=${ke.edge} fill="none" stroke="#141416" stroke-opacity="0.55" stroke-width="1.6" />
    <g class="lcd" transform=${`translate(${I} ${Te.y})`}>${bL(i,e("glass"))}</g>

    <!-- FILTER SHROUD: solid lip, micro-perforated band, solid lip -->
    <path d=${`M${I-X.r} ${X.top}Q${I} ${X.top+4} ${I+X.r} ${X.top}V950H${I-X.r}Z`} fill=${t("metal")} />
    ${yL(r.holes)}
    <path d=${`M${I-X.r} ${X.top}Q${I} ${X.top+4} ${I+X.r} ${X.top}`} fill="none" stroke="#121315" stroke-opacity="0.7" stroke-width="1.8" />
    <path d=${`M${I-X.r} ${X.top+2.4}Q${I} ${X.top+6.4} ${I+X.r} ${X.top+2.4}`} fill="none" stroke="#fff" stroke-opacity="0.45" stroke-width="1.2" />
    <path d=${`M${I-X.r} ${X.perfTop-2}Q${I} ${X.perfTop+2} ${I+X.r} ${X.perfTop-2}`} fill="none" stroke="#000" stroke-opacity="0.12" stroke-width="1" />

    <!-- FOOT: solid band at the bottom, no vents -->
    <path d=${`M${I-88} ${X.footTop-1}Q${I} ${X.footTop+5} ${I+88} ${X.footTop-1}V978Q${I+88} 988 ${I+76} 989Q${I} 994 ${I-76} 989Q${I-88} 988 ${I-88} 978Z`}
      fill=${t("foot")} />
    <path d=${`M${I-88} ${X.footTop-2.5}Q${I} ${X.footTop+3.5} ${I+88} ${X.footTop-2.5}`} fill="none" stroke="#15171a" stroke-opacity="0.85" stroke-width="2.4" />
    <path d=${`M${I-88} ${X.footTop+.8}Q${I} ${X.footTop+6.8} ${I+88} ${X.footTop+.8}`} fill="none" stroke="#fff" stroke-opacity="0.5" stroke-width="1.2" />
    <path d=${`M${I-88} 957Q${I} 963 ${I+88} 957`} fill="none" stroke="#000" stroke-opacity="0.16" stroke-width="1" />
  `;return x`<svg viewBox=${i.trace?`0 0 ${xi.w} ${xi.h}`:`0 0 ${p7[0]} ${p7[1]}`}
    preserveAspectRatio="xMidYMid meet" role="img" aria-label="Dyson Pure Cool tower fan">
    <defs>
      <!-- spans the visible outer side surface; endpoints are moved every frame -->
      <linearGradient id=${e("side")} class="g-side" gradientUnits="userSpaceOnUse" x1=${I-E1.w} x2=${I+E1.w} y1="0" y2="0">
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
      <linearGradient id=${e("cone")} gradientUnits="userSpaceOnUse" x1=${I-X.r} x2=${I+X.r} y1="0" y2="0">
        ${Oe(r.cone)}
      </linearGradient>
      <linearGradient id=${e("coneV")} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#000" stop-opacity="0.3" />
        <stop offset="0.35" stop-color="#000" stop-opacity="0" />
        <stop offset="0.85" stop-color="#fff" stop-opacity="0" />
        <stop offset="1" stop-color="#fff" stop-opacity="0.12" />
      </linearGradient>
      <linearGradient id=${e("metal")} gradientUnits="userSpaceOnUse" x1=${I-X.r} x2=${I+X.r} y1="0" y2="0">
        ${Oe(r.metal)}
      </linearGradient>
      <linearGradient id=${e("foot")} gradientUnits="userSpaceOnUse" x1=${I-88} x2=${I+88} y1="0" y2="0">
        ${Oe(r.foot)}
      </linearGradient>
      <radialGradient id=${e("glass")} cx="0.35" cy="0.25" r="0.8">
        <stop offset="0" stop-color="#fff" stop-opacity="0.35" />
        <stop offset="0.4" stop-color="#fff" stop-opacity="0.04" />
        <stop offset="1" stop-color="#fff" stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${e("shadow")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#000" stop-opacity=${i.dark?.6:.3} />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
      <clipPath id=${e("fh")}><path class="c-far-hole" d=${X3} /></clipPath>
      <clipPath id=${e("nh")}><path class="c-near-hole" d=${X3} /></clipPath>
      <!-- what can be seen straight through the loop: inside both the front and back apertures -->
      <mask id=${e("see")} maskUnits="userSpaceOnUse" x="-400" y="-400" width="1600" height="2000">
        <rect x="-400" y="-400" width="1600" height="2000" fill="#fff" />
        <g clip-path=${t("fh")}><path class="m-near-hole" d=${X3} fill="#000" /></g>
      </mask>
    </defs>
    ${i.trace?a:g`<g transform=${`translate(${wi.toFixed(3)} ${$i.toFixed(3)}) scale(${f0})`}>${a}</g>`}
  </svg>`}function Fe(i,C){let e=C*Math.PI/180,t=Math.cos(e),r=Math.sin(e),o=(t>=0?1:-1)*(Pe/2),a=Re(o,t,r),H=Re(-o,t,r),V=yi(a),n=yi(H),L=A=>i.querySelector(A);for(let A of[".l-near",".l-tunnel",".m-near-hole",".c-near-hole"])L(A)?.setAttribute("transform",V);for(let A of[".c-far-hole",".l-far-edge"])L(A)?.setAttribute("transform",n);L(".l-hull")?.setAttribute("d",vL(a,H)),L(".l-turn")?.setAttribute("opacity",(.22*Math.abs(r)).toFixed(3));let s=(a.k+H.k)/2,l=(a.f+H.f)/2,d=(A,y,Z)=>{let _=L(A);if(!_)return;let S=Math.max(0,Math.min(1,(Math.abs(y-Z)-2)/10));_.setAttribute("x1",((y+Z)/2).toFixed(2)),_.setAttribute("x2",((y+Z)/2).toFixed(2)),_.setAttribute("y1",(s*F2.top+l).toFixed(2)),_.setAttribute("y2",(s*F2.bot+l).toFixed(2)),_.setAttribute("opacity",(.85*S).toFixed(3))},p=Si(a),c=Si(H),f=Zi(a),v=Zi(H);d(".l-seam-l",c<p?c:p,p),d(".l-seam-r",v>f?v:f,f);let m=L(".g-side");if(m){let[A,y]=p-c>=v-f?[c,p]:[v,f];m.setAttribute("x1",A.toFixed(2)),m.setAttribute("x2",(Math.abs(y-A)<1?A+1:y).toFixed(2))}let h=Ri(e);L(".cone")?.setAttribute("d",h.body),L(".cone-shade")?.setAttribute("d",h.body),L(".cone-edge")?.setAttribute("d",h.edge);let u=L(".lcd");if(u){let A=I+Te.r*r;u.setAttribute("transform",`translate(${A.toFixed(2)} ${Te.y}) scale(${Math.max(.02,t).toFixed(4)} 1)`),u.setAttribute("opacity",t>.15?Math.min(1,(t-.15)*4).toFixed(3):"0")}}function Fi(i){let C=i*Math.PI/180,e=Math.cos(C),t=Re((e>=0?1:-1)*(Pe/2),e,Math.sin(C));return[-1,1].map(r=>({x:ki(t.a*(I+r*F2.x)+t.e),top:H3(t.k*F2.top+t.f),bottom:H3(t.k*F2.bot+t.f)}))}function SL(i,C){let e=[];for(let t=0;t<i;t++){let r=C+t*36e5,o=new Date(r).getHours(),a=(V,n,L)=>n*Math.exp(-(((o-V+24)%24)**2)/(2*L*L)),H=4+a(7.5,9,1.2)+a(18.5,22,1.4)+1.5*Math.sin(r/5e6);e.push({start:r,end:r+36e5,mean:Math.max(1.5,H)})}return e}function Bi(i={}){let C="living_room_purifier",e=`fan.${C}`,t={"45\xB0":45,"90\xB0":90,"180\xB0":180,"350\xB0":350},r=18,o=[{entity_id:"sensor.neighbourhood_air_quality_index",state:"42",attributes:{friendly_name:"Neighbourhood Air quality index",device_class:"aqi",state_class:"measurement"},reg:{device_id:"demo_waqi_station",platform:"waqi",translation_key:"air_quality"}},{entity_id:"sensor.neighbourhood_dominant_pollutant",state:"o3",attributes:{friendly_name:"Neighbourhood Dominant pollutant",device_class:"enum",options:["co","no2","o3","so2","pm10","pm25"]},reg:{device_id:"demo_waqi_station",platform:"waqi",translation_key:"dominant_pollutant"}}],a=[{entity_id:`sensor.${C}_air_quality_index`,state:"62",attributes:{friendly_name:"Living Room Purifier Air Quality Index",device_class:"aqi",state_class:"measurement",category:"Fair",dominant_pollutants:["VOC"]},reg:{translation_key:"aqi"}},{entity_id:`sensor.${C}_dominant_pollutant`,state:"VOC",attributes:{friendly_name:"Living Room Purifier Dominant Pollutant"},reg:{translation_key:"dominant_pollutant"}},{entity_id:`sensor.${C}_outdoor_aqi`,state:"38",attributes:{friendly_name:"Living Room Purifier Outdoor AQI",device_class:"aqi",state_class:"measurement",aqi_name:"Good",aqi_description:"Air quality is good",pm2_5:6,pm10:11,no2:9,location:"Springfield"},reg:{translation_key:"outdoor_aqi"}}];return{platform:"hass_dyson",device:Y("demo_dyson_tp04","Dyson","438","Living Room Purifier",{sw_version:"0.21.0"}),extraDevices:i.cloud?[]:[Y("demo_waqi_station","World Air Quality Index Project","Station","Neighbourhood air quality")],entities:[...i.cloud?a:o,{entity_id:e,state:"on",attributes:{friendly_name:"Living Room Purifier",percentage:40,percentage_step:10,preset_mode:"auto",preset_modes:["auto","manual"],oscillating:!0,direction:"forward",supported_features:63,angle_low:135,angle_high:225,oscillation_span:90,night_mode:!1,auto_mode:!0,sleep_timer:0,fan_speed_setting:"AUTO"},reg:{translation_key:"dyson_fan"}},...[["pm25","pm2_5","12","\xB5g/m\xB3","pm25"],["pm10","pm10","16","\xB5g/m\xB3","pm10"],["voc","voc","0.18","mg/m\xB3","volatile_organic_compounds"],["no2","no2","3","\xB5g/m\xB3","nitrogen_dioxide"],["temperature","temperature","71.2","\xB0F","temperature"],["humidity","humidity","41","%","humidity"]].map(([H,V,n,L,s])=>({entity_id:`sensor.${C}_${V}`,state:n,attributes:{friendly_name:`Living Room Purifier ${H}`,unit_of_measurement:L,device_class:s,state_class:"measurement"},reg:{translation_key:H}})),{entity_id:`sensor.${C}_air_quality_category`,state:"Good",attributes:{friendly_name:"Living Room Purifier Air quality category"},reg:{translation_key:"aqi_category"}},{entity_id:`sensor.${C}_hepa_filter_life`,state:"78",attributes:{friendly_name:"Living Room Purifier HEPA filter life",unit_of_measurement:"%"},reg:{translation_key:"hepa_filter_life",entity_category:"diagnostic"}},{entity_id:`sensor.${C}_carbon_filter_life`,state:"64",attributes:{friendly_name:"Living Room Purifier Carbon filter life",unit_of_measurement:"%"},reg:{translation_key:"carbon_filter_life",entity_category:"diagnostic"}},{entity_id:`switch.${C}_night_mode`,state:"off",attributes:{friendly_name:"Living Room Purifier Night mode"},reg:{translation_key:"night_mode"}},{entity_id:`switch.${C}_continuous_monitoring`,state:"on",attributes:{friendly_name:"Living Room Purifier Continuous monitoring"},reg:{translation_key:"continuous_monitoring",entity_category:"config"}},{entity_id:`select.${C}_oscillation`,state:"90\xB0",attributes:{friendly_name:"Living Room Purifier Oscillation",options:["45\xB0","90\xB0","180\xB0","350\xB0","Custom"]},reg:{translation_key:"oscillation_mode"}},{entity_id:`number.${C}_sleep_timer`,state:"0",attributes:{friendly_name:"Living Room Purifier Sleep timer",min:0,max:540,step:15,unit_of_measurement:"min"},reg:{translation_key:"sleep_timer"}},{entity_id:`binary_sensor.${C}_filter_replacement`,state:"off",attributes:{friendly_name:"Living Room Purifier Filter replacement",device_class:"problem"},reg:{translation_key:"filter_replacement"}}],service(H,V,n,L){let s=L.entity_id;if(V==="fan"){let l=H.get(e)?.attributes??{};n==="turn_on"?H.set(e,"on",L.percentage?{percentage:L.percentage}:void 0):n==="turn_off"?H.set(e,"off"):n==="toggle"?H.set(e,H.get(e)?.state==="on"?"off":"on"):n==="set_percentage"?Number(L.percentage)===0?H.set(e,"off"):H.set(e,"on",{percentage:Number(L.percentage),preset_mode:"manual",auto_mode:!1,fan_speed_setting:String(Math.round(Number(L.percentage)/10)).padStart(4,"0")}):n==="set_preset_mode"?H.set(e,"on",{preset_mode:L.preset_mode,auto_mode:L.preset_mode==="auto"}):n==="oscillate"?H.set(e,void 0,{oscillating:!!L.oscillating}):n==="set_direction"&&H.set(e,void 0,{direction:L.direction})}if(V==="select"&&n==="select_option"){H.set(s,String(L.option));let l=t[L.option];l&&H.set(e,void 0,{oscillating:!0,oscillation_span:l,angle_low:180-l/2,angle_high:180+l/2})}if(V==="switch"){let l=n==="turn_on"?"on":n==="turn_off"||H.get(s)?.state==="on"?"off":"on";H.set(s,l),s.endsWith("night_mode")&&H.set(e,void 0,{night_mode:l==="on"})}return V==="number"&&n==="set_value"&&(H.set(s,String(L.value)),s.endsWith("sleep_timer")&&H.set(e,void 0,{sleep_timer:Number(L.value)})),!0},ws(H,V){if(V.type!=="recorder/statistics_during_period")return;let n=`sensor.${C}_pm2_5`;if(!V.statistic_ids.includes(n))return;let L=new Date(V.start_time).getTime(),s=Math.max(0,Math.floor((Date.now()-L)/36e5));return{[n]:SL(s,L)}},tick(H,V){let n=H.get(e);if(!n)return;let L=n.state==="on",s=n.attributes.preset_mode==="auto",l=Number(n.attributes.percentage??40),d=L?l/100:0;r=C2(r,L?2+(1-d)*6:28,L?.12+d*.5:.05,V),H.set(`sensor.${C}_pm2_5`,String(Math.round(r))),H.set(`sensor.${C}_pm10`,String(Math.round(r*1.4)));let p=r<=35?"Good":r<=53?"Fair":r<=70?"Poor":"Very Poor";if(H.set(`sensor.${C}_air_quality_category`,p),L&&s){let c=Math.min(100,Math.max(10,Math.round(r/5)*10+10));c!==l&&H.set(e,void 0,{percentage:c})}}}}var H6=[[35,"Good","#3fc06b"],[53,"Fair","#f4c430"],[70,"Poor","#f08a24"],[150,"Very poor","#e5484d"],[250,"Extremely poor","#b6337a"],[1/0,"Severe","#7a1f3d"]],Be={good:"#3fc06b",fair:"#f4c430",poor:"#f08a24","very poor":"#e5484d","extremely poor":"#b6337a",severe:"#7a1f3d"},Ei=[0,30,60,120,240,480],Di=()=>!1,zi=["airnow","waqi","airvisual","google_air_quality","openweathermap","purpleair","iqair","open_meteo","accuweather","ambee","airly","gios","luftdaten","sensor_community","nam"],ZL=/outdoor|outside|airnow|waqi|airvisual|iqair|google|purpleair|openweathermap|open_meteo/,_L=(i,C)=>C==="outdoor_aqi"||/(^|_)(outdoor|outside)_aqi$/.test(i),Ii=/outdoor|outside/;function wL(i,C){let e,t=0;for(let[r,o]of Object.entries(i.states)){if(!r.startsWith("sensor."))continue;let a=i.entities?.[r],H=r.slice(7),V;if(C&&a?.device_id===C){if(!_L(H,a.translation_key))continue;V=7}else{if(!(o.attributes.device_class==="aqi"||/(^|_)(us_)?aqi($|_)|air_quality_index/.test(H))||/category|level|pollutant/.test(H))continue;let L=a?.platform??"";if(!(zi.includes(L)||ZL.test(`${H} ${String(o.attributes.friendly_name??"").toLowerCase()}`)))continue;V=1,zi.includes(L)&&(V+=2),o.attributes.device_class==="aqi"&&(V+=2),/(^|_)us_aqi|universal/.test(H)&&(V-=1)}a?.hidden&&(V-=2),V>t&&(e=r,t=V)}return e}var Ee=i=>i>150?"error":i>100?"warn":void 0;function Ni(i){let C=i.toLowerCase();if(/very poor|extremely|severe|hazard|very unhealthy|^unhealthy$/.test(C))return"error";if(/poor|sensitive|unhealthy/.test(C))return"warn"}function m7(i){if(Array.isArray(i))return m7(i.join(", "));if(typeof i!="string")return;let C=i.trim();if(!(!C||["unknown","unavailable","none"].includes(C.toLowerCase())))return _e(C)}var u7=class extends M1{constructor(){super(...arguments);this.primaryRole="fan";this.viewBox=p7;this.defaultName="Dyson Pure Cool";this.roleSpecs={fan:{domains:["fan"],keys:["dyson_fan"],anyOfDomain:!0},pm25:{domains:["sensor"],keys:["pm25"],deviceClasses:["pm25"],patterns:[/pm2_?5$/]},pm10:{domains:["sensor"],keys:["pm10"],deviceClasses:["pm10"],patterns:[/pm10$/]},voc:{domains:["sensor"],keys:["voc"],deviceClasses:["volatile_organic_compounds","volatile_organic_compounds_parts"],patterns:[/_voc$/]},no2:{domains:["sensor"],keys:["no2"],deviceClasses:["nitrogen_dioxide"],patterns:[/_no2$/]},co2:{domains:["sensor"],keys:["co2"],deviceClasses:["carbon_dioxide"]},hcho:{domains:["sensor"],keys:["hcho"],patterns:[/_hcho$|formaldehyde/]},temperature:{domains:["sensor"],keys:["temperature"],deviceClasses:["temperature"]},humidity:{domains:["sensor"],keys:["humidity"],deviceClasses:["humidity"]},aqi_category:{domains:["sensor"],keys:["aqi_category"],patterns:[/air_quality_category$/]},hepa:{domains:["sensor"],keys:["hepa_filter_life"],patterns:[/hepa_filter_life$/]},carbon:{domains:["sensor"],keys:["carbon_filter_life"],patterns:[/carbon_filter_life$/]},night_mode:{domains:["switch"],keys:["night_mode"],patterns:[/night_mode$/]},monitoring:{domains:["switch"],keys:["continuous_monitoring"],patterns:[/continuous_monitoring$/]},oscillation:{domains:["select"],keys:["oscillation_mode"],patterns:[/_oscillation$/]},sleep_timer:{domains:["number"],keys:["sleep_timer"],patterns:[/sleep_timer$/]},filter_replace:{domains:["binary_sensor"],keys:["filter_replacement"],patterns:[/filter_replacement$/]},aqi:{domains:["sensor"],keys:["aqi","air_quality_index"],deviceClasses:["aqi"],patterns:[/(^|_)aqi$|air_quality_index$/],filter:e=>!Ii.test(e.objectId)&&e.reg?.translation_key!=="outdoor_aqi"},dominant_pollutant:{domains:["sensor"],keys:["dominant_pollutant"],patterns:[/dominant_?pollutants?$/],filter:e=>!Ii.test(e.objectId)},outdoor_aqi:{domains:["sensor"],filter:Di},outdoor_pollutant:{domains:["sensor"],filter:Di}};this.pose=new R9(0,2.5);this.phase=0}static getConfigElement(){return document.createElement("dyson-pure-cool-card-editor")}static getStubConfig(e){return w1(e,["hass_dyson","dyson_local","dyson"],t=>t.manufacturer.includes("dyson"))}demoFixture(){return Bi()}connectedCallback(){super.connectedCallback(),this.lcdTimer=setInterval(()=>this._visible&&this.bump(),6e3)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.lcdTimer)}on(){return this.pending("power",this.isOn())}auto(){let e=this.pending("preset",this.attr("fan","preset_mode"));return e==="auto"||e==null&&this.attr("fan","auto_mode")===!0}speed(){let e=this.pending("pct",this.num("fan","percentage")??0);return Math.max(1,Math.min(10,Math.round(e/10)))}oscillating(){return!!this.pending("osc",this.attr("fan","oscillating"))}span(){let t=this.pending("oscMode",this.st("oscillation"))?.match(/(\d+)/);if(t)return Number(t[1]);let r=this.num("fan","oscillation_span");if(r)return r;let o=this.num("fan","angle_low"),a=this.num("fan","angle_high");return o!==void 0&&a!==void 0?Math.abs(a-o):90}back(){return this.pending("dir",this.attr("fan","direction"))==="reverse"}night(){return this.pending("night",this.st("night_mode"))==="on"||this.attr("fan","night_mode")===!0}afterResolve(e){if(!this.roles.outdoor_aqi){let r=wL(e,this.deviceId);r&&(this.roles.outdoor_aqi=r)}let t=this.roles.outdoor_aqi;if(t&&!this.roles.outdoor_pollutant){let r=e.entities?.[t]?.device_id,o=r&&r!==this.deviceId?Object.values(e.entities??{}).find(a=>a.device_id===r&&a.entity_id.startsWith("sensor.")&&/dominant_?pollutant|main_?pollutant|dominentpol/.test(a.entity_id)&&e.states[a.entity_id]):void 0;o&&(this.roles.outdoor_pollutant=o.entity_id)}}willUpdate(e){super.willUpdate(e),this.fetchHistory()}historyHours(){let e=Number(this._config?.history_hours??24);return Number.isFinite(e)?Math.max(0,Math.min(72,Math.round(e))):24}async fetchHistory(){let e=this.h,t=this.eid("pm25"),r=this.historyHours();if(!e||!t||!r)return;let o=`${t}|${r}`;if(!(this.hist&&this.hist.key===o&&Date.now()-this.hist.at<600*1e3)){this.hist={at:Date.now(),key:o,bars:this.hist?.key===o?this.hist.bars:[]};try{let a=new Date(Math.floor(Date.now()/36e5)*36e5),H=new Date(a.getTime()-r*36e5),V=(await K2(e,[t],H,"hour",["mean"]))[t]??[],n=new Map(V.map(d=>[new Date(d.start).getTime(),d.mean])),L=this.h?.locale?.language||void 0,s=d=>{try{return new Intl.DateTimeFormat(L,{hour:"numeric"}).format(d)}catch{return String(d.getHours())}},l=[];for(let d=0;d<r;d++){let p=new Date(H.getTime()+d*36e5),c=n.get(p.getTime());typeof c=="number"&&l.push({label:p.getHours()%6===0?s(p):"",value:c,title:`${s(p)}: ${c.toFixed(1)} \xB5g/m\xB3`})}this.hist={at:Date.now(),key:o,bars:l},this.requestUpdate()}catch(a){console.debug("[animated-appliances] statistics unavailable",a)}}}pm25(){return this.num("pm25")}indoorAqi(){let e=this.num("aqi");if(e===void 0){let o=Ai(this.pm25(),this.num("pm10"));return o&&{...o,tone:Ee(o.value)}}let t=this.attr("aqi","category"),r=typeof t=="string"&&t.trim()!=="";return{value:e,category:r?t:C6(e),pollutant:m7(this.st("dominant_pollutant"))??m7(this.attr("aqi","dominant_pollutants")),tone:r?Ni(t):Ee(e)}}outdoorAqi(){let e=this.num("outdoor_aqi");if(e===void 0)return;let t=this.eid("outdoor_aqi"),r=this.attr("outdoor_aqi","aqi_name");if(typeof r=="string"&&r.trim())return{value:e,category:r,pollutant:m7(this.st("outdoor_pollutant")),tone:Ni(r)};let o=!!t&&this.h?.entities?.[t]?.platform==="openweathermap";return{value:e,category:o?hi(e):C6(e),pollutant:m7(this.st("outdoor_pollutant")),tone:o?e>=4?"warn":void 0:Ee(e)}}band(){let e=this.st("aqi_category"),t=this.pm25();if(e&&Be[e.toLowerCase()]){let o=Object.keys(Be).indexOf(e.toLowerCase());return{label:e,color:Be[e.toLowerCase()],level:(o+1)/6}}if(t===void 0)return{label:"\u2014",color:"#8a9099",level:0};let r=H6.findIndex(([o])=>t<=o);return{label:H6[r][1],color:H6[r][2],level:(r+1)/H6.length}}lcdScreens(){let e=[],t=(r,o,a=0)=>{let H=this.num(r);H!==void 0&&e.push({value:this.fmt(H,a),unit:this.attr(r,"unit_of_measurement")??"",label:o})};return t("pm25","PM 2.5"),t("pm10","PM 10"),t("voc","VOC",2),t("no2","NO2"),t("temperature","TEMP"),t("humidity","HUMIDITY"),e}statusText(){let e=this.ent("fan");if(!e||e.state==="unavailable")return"Offline";if(!this.on())return this.st("monitoring")==="on"?"Off \xB7 monitoring air":"Off";let t=[this.auto()?`Auto \xB7 speed ${this.speed()}`:`Speed ${this.speed()}`];return this.oscillating()&&t.push(`oscillating ${this.span()}\xB0`),this.back()&&t.push("diffused"),this.night()&&t.push("night"),t.join(" \xB7 ")}alerts(){let e=[];this.isTrue("filter_replace")&&e.push({icon:F9,text:"Filter life is low. Order a replacement filter soon."});let t=Object.values(this.h?.entities??{}).filter(r=>r.device_id===this.deviceId&&/_fault_/.test(r.entity_id)&&this.h?.states[r.entity_id]?.state==="on");for(let r of t)e.push({icon:p1,text:`${this.h?.states[r.entity_id]?.attributes.friendly_name??"Fault"} reported`,tone:"error"});return e}stats(){let e=[],t=(a,H,V,n=0)=>{let L=this.ent(a);L&&e.push({key:a,icon:V,label:H,value:this.fmt(this.num(a),n),unit:L.attributes.unit_of_measurement,entity:L.entity_id})},r=this.indoorAqi();r&&e.push({key:"aqi",icon:F9,label:"AQI",value:this.fmt(r.value),sub:[r.category,r.pollutant].filter(Boolean).join(" \xB7 "),tone:r.tone,entity:this.eid("aqi")??this.eid("pm25")});let o=this.outdoorAqi();return o&&e.push({key:"outdoor",icon:e3,label:"Outdoor AQI",value:this.fmt(o.value),sub:[o.category,o.pollutant].filter(Boolean).join(" \xB7 "),tone:o.tone,entity:this.eid("outdoor_aqi")}),t("pm25","PM2.5",e3),t("pm10","PM10",e3),t("voc","VOC",W3,2),t("no2","NO\u2082",W3),t("co2","CO\u2082",W3),t("hcho","HCHO",W3,3),t("temperature","Temp",h2,1),t("humidity","Humidity",Q5),e}view(){let e=this.lcdScreens(),t=e.length?e[Math.floor(Date.now()/6e3)%e.length]:{value:"--",unit:"",label:""},r=this.band();return{on:this.on(),auto:this.auto(),speed:this.speed(),night:this.night(),lcdValue:t.value,lcdUnit:t.unit,lcdLabel:t.label,aqColor:r.color,aqLevel:Math.max(.12,r.level),dark:this.dark,finish:this._config?.finish??"white_silver"}}renderStage(){return Pi(this.view(),this.uid)}renderOverlay(){let e=this.band(),t=this.pm25();return x`<div class="hero left">
      <div class="big" style="font-size:clamp(1.5rem, 7cqi, 2.3rem)">
        <span class="aq-dot" style="background:${e.color};color:${e.color}"></span>${e.label}
      </div>
      <div class="cap">Indoor air quality</div>
      ${t!==void 0?x`<div class="cap2">PM2.5 · ${this.fmt(t)} µg/m³</div>`:b}
    </div>`}wantsAnimation(){return this.on()||Math.abs(this.pose.value)>.5}onFrame(e){let t=this.on(),r=Math.min(350,this.span());if(t&&this.oscillating()){let o=11/Math.max(12,r/2);this.phase+=o*e,this.pose.value=r/2*Math.sin(this.phase)}else this.pose.step(0,e);Fe(this.renderRoot,this.pose.value),this.field&&this.updateAir(this.field,this.pose.value)}updated(e){super.updated(e),Fe(this.renderRoot,this.pose.value)}syncEffects(e){this.updateAir(e,this.pose.value);let t=this.pm25()??10,r=this.on(),o=this.dark,a=r?Math.min(9,.6+t/7)*(.5+this.speed()/12):0,H=(i5.top+i5.bottom)/2,V=(i5.bottom-i5.top)/2;for(let n of[-1,1])e.set(`dust${n}`,{kind:"dot",x:J3+n*(c7+70),y:H,spreadX:40,spreadY:V-4,rate:a,angle:n<0?0:Math.PI,cone:.3,speed:[16,30],life:[2.4,3.6],size:[1.3,.7],alpha:o?.6:.5,color:o?"196,184,166":"128,114,96",turbulence:5,fadeIn:.3,clip:n<0?[0,i5.top,J3-c7-1,i5.bottom-i5.top]:[J3+c7+1,i5.top,p7[0]-J3-c7,i5.bottom-i5.top]})}updateAir(e,t){let r=this.on(),o=t*Math.PI/180,a=Math.cos(o),H=Math.sin(o),V=this.speed(),n=this.back(),L=this.dark;Fi(t).forEach((s,l)=>{let d=`air${l}`;if(!r){e.set(d,null);return}let p=s.x<J3?-1:1,c=p*.6*Math.abs(a)+H*(n?-.45:1),f=Math.min(1.2,Math.max(.15,Math.abs(c)));e.set(d,{kind:"streak",x:s.x+p*2,y:(s.top+s.bottom)/2,spreadX:1.5,spreadY:(s.bottom-s.top)/2,rate:(2.5+V*1.5)*Math.min(1.4,Math.max(.25,Math.abs(c)/.6))*(n?.45:1),angle:c>=0?0:Math.PI,cone:.16,speed:[(38+V*8)*f,(58+V*11)*f],life:[.55,.95],size:[1.1,.4],alpha:(L?.2:.17)*(n?.6:1),color:L?"205,225,255":"92,124,176",drag:.5,turbulence:4,fadeIn:.3})})}renderControls(){let e=this.on(),t=(this.attr("fan","preset_modes")??["auto","manual"]).map(d=>d.toLowerCase()),r=[{value:"auto",label:"Auto",icon:Y0},{value:"manual",label:"Manual",icon:Y4}].filter(d=>t.includes(d.value)),o=this.num("fan","supported_features")??63,a=(o&2)===2,H=(o&4)===4,V=(this.attr("oscillation","options")??[]).filter(d=>/\d/.test(d)),n=this.pending("oscMode",this.st("oscillation")),L=this.night(),s=Number(this.pending("sleep",this.st("sleep_timer"))??0),l=this.st("monitoring")==="on";return x`
      ${r.length>1?x`<aa-segmented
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
      ${a?x`<div class="row">
            <div class="row-head"><span>Oscillation</span><span class="val">${this.oscillating()?`${this.span()}\xB0`:"Off"}</span></div>
            <aa-segmented
              .options=${[{value:"off",label:"Off"},...V.map(d=>({value:d,label:d}))]}
              .value=${this.oscillating()?n??"":"off"}
              label="Oscillation"
              @value-changed=${d=>this.setOsc(d.detail.value)}
            ></aa-segmented>
          </div>`:b}
      <div class="chips">
        ${H?x`<button class="chip ${this.back()?"on":""}" @click=${()=>this.toggleDir()}
              title="Front airflow cools you; diffused airflow purifies without a breeze">
              ${z(this.back()?K4:Me)} Airflow
              <span class="state">${this.back()?"Diffused":"Front"}</span>
            </button>`:b}
        ${this.ent("night_mode")?x`<button class="chip ${L?"on":""}" @click=${()=>this.toggle("night_mode","night",L)}>
              ${z(i7)} Night mode <span class="state">${L?"On":"Off"}</span>
            </button>`:b}
        ${this.ent("sleep_timer")?x`<button class="chip ${s>0?"on":""}" @click=${()=>this.cycleSleep(s)} title="Tap to cycle">
              ${z(m0)} Sleep timer
              <span class="state">${s>0?s>=60?`${+(s/60).toFixed(1)} h`:`${s} min`:"Off"}</span>
            </button>`:b}
        ${this.ent("monitoring")?x`<button class="chip ${l?"on":""}" @click=${()=>this.toggle("monitoring","mon",l)}
              title="Keep sensing air quality while the fan is off">
              ${z(pe)} Monitoring <span class="state">${l?"On":"Off"}</span>
            </button>`:b}
      </div>
      ${this.renderFilters()} ${this.renderHistory()}
    `}renderHistory(){let e=this.hist?.bars??[];if(!this.historyHours()||e.length<3)return b;let t=this.pm25();return x`<div class="history" @click=${()=>this.moreInfo(this.eid("pm25"))}>
      <div class="section-title">
        <span>PM2.5 · last ${this.historyHours()} h</span>
        ${t!==void 0?x`<span class="aside">now ${this.fmt(t)} µg/m³</span>`:b}
      </div>
      ${o3(e,"\xB5g/m\xB3",1)}
    </div>`}renderFilters(){let e=[["hepa","HEPA"],["carbon","Carbon"]].filter(([t])=>this.num(t)!==void 0);return e.length?x`<div class="filters">
      ${e.map(([t,r])=>{let o=this.num(t)??0;return x`<div class="filter" @click=${()=>this.moreInfo(this.eid(t))}>
          <span>${r} filter</span>
          <div class="bar"><i class=${o<=15?"low":""} style="width:${Math.max(2,Math.min(100,o))}%"></i></div>
          <b>${this.fmt(o)}%</b>
        </div>`})}
    </div>`:b}fanId(){return this.eid("fan")}setPreset(e){let t=this.fanId();t&&(this.setPending("preset",e),this.setPending("power",!0),this.call("fan","set_preset_mode",{entity_id:t,preset_mode:e}))}setSpeed(e){let t=this.fanId();if(!t)return;let r=e*10;this.setPending("pct",r),this.setPending("preset","manual"),this.setPending("power",!0),this.call("fan","set_percentage",{entity_id:t,percentage:r})}setOsc(e){let t=this.fanId();if(!t)return;if(e==="off"){this.setPending("osc",!1),this.call("fan","oscillate",{entity_id:t,oscillating:!1});return}this.setPending("osc",!0),this.setPending("oscMode",e);let r=this.eid("oscillation");r?this.call("select","select_option",{entity_id:r,option:e}):this.call("fan","oscillate",{entity_id:t,oscillating:!0})}toggleDir(){let e=this.fanId();if(!e)return;let t=this.back()?"forward":"reverse";this.setPending("dir",t),this.call("fan","set_direction",{entity_id:e,direction:t})}toggle(e,t,r){let o=this.eid(e);o&&(this.setPending(t,r?"off":"on"),this.call("switch",r?"turn_off":"turn_on",{entity_id:o}))}cycleSleep(e){let t=this.eid("sleep_timer");if(!t)return;let r=Ei.findIndex(a=>a>e),o=r<0?0:Ei[r];this.setPending("sleep",String(o)),this.call("number","set_value",{entity_id:t,value:o})}};u7.styles=[u1,b1,Q3,G`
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
    `];var $L="(?:_\\d+)?$",kL=i=>new RegExp(`_${i}${$L}`);function De(i,C){return Object.values(i.entities??{}).filter(e=>e.device_id===C&&i.states[e.entity_id]).map(e=>e.entity_id)}function e0(i,C,e){let t=kL(e);return i.find(r=>r.startsWith(`${C}.`)&&t.test(r))}function ze(i){let C=new Set;for(let e of Object.values(i.entities??{}))e.platform==="ldata"&&e.device_id&&C.add(e.device_id);return[...C].filter(e=>{let t=i.devices?.[e];return!t||t.via_device_id?!1:De(i,e).some(o=>/_frequency_leg_1(?:_\d+)?$/.test(o)||/_cloud_connected(?:_\d+)?$/.test(o))})}function Wi(i,C){let e=i.devices?.[C],t=De(i,C),r={deviceId:C,name:e?.name_by_user||e?.name||"Panel",powerSource:"none",breakers:[],daily:e0(t,"sensor","daily_consumption"),volts1:e0(t,"sensor","volts_leg_1"),volts2:e0(t,"sensor","volts_leg_2"),freq:e0(t,"sensor","frequency_leg_1"),watts1:e0(t,"sensor","watts_leg_1"),watts2:e0(t,"sensor","watts_leg_2")},o=t.find(a=>a.startsWith("sensor.")&&/_watts(?:_\d+)?$/.test(a)&&!/_leg_\d/.test(a));o&&(r.power=o,r.powerSource="panel");for(let a of Object.values(i.devices??{})){if(a.via_device_id!==C)continue;let H=De(i,a.id),V=e0(H,"binary_sensor","status"),n=H.find(s=>s.startsWith("sensor.")&&/_watts(?:_\d+)?$/.test(s)),L=a.name_by_user||a.name||"";if(V){let s=i.states[V]?.attributes??{};r.breakers.push({deviceId:a.id,name:L,power:n,daily:e0(H,"sensor","daily_consumption"),status:V,state:e0(H,"sensor","breaker_state"),position:Number(s.position)||void 0,poles:Number(s.poles)||void 0,rating:Number(s.rating)||void 0})}else n&&/grid/i.test(L)&&(r.power=n,r.powerSource="ct",r.gridConsumption=H.find(s=>s.startsWith("sensor.")&&/_consumption(?:_\d+)?$/.test(s)&&!/daily/.test(s)))}return r}function e4(i,C){let e=new Set;for(let t of Object.values(i.entities??{}))t.platform==="national_grid_us"&&t.device_id&&e.add(t.device_id);return[...e].filter(t=>{let r=i.devices?.[t],o=`${r?.model??""} ${r?.name??""}`.toLowerCase();return!!r&&o.includes(C)&&o.includes("meter")})}function V6(i,C){return i.devices?.[C]?.identifiers?.find(([t])=>t==="national_grid_us")?.[1]}function V3(i,C){return`national_grid_us:${i}_${C}`.toLowerCase()}function n6(i,C){return i.devices?.[C]?.via_device_id??void 0}function L6(i){let C=/^(\d{4})-(\d{2})-(\d{2})/.exec(i??"");return C?`Read monthly \xB7 next read ${new Date(Number(C[1]),Number(C[2])-1,Number(C[3])).toLocaleDateString(void 0,{month:"short",day:"numeric"})}`:"Read monthly \xB7 usage from bills"}var s6=[460,300],We={x:150,y:151},k1=128,Ie=114;function A7(i,C,e=6){if(i===void 0||!Number.isFinite(i))return" ".repeat(e-1)+"-";let t=Math.abs(i).toFixed(C);t.replace(".","").length>e&&(t=Math.round(Math.abs(i)).toString().slice(-e));let o=t.replace(".","").length;return" ".repeat(Math.max(0,e-o))+t}function Ne(i,C,e,t,r){let o=[],a=i,H=0;for(let V of(r+"X9Z2Q7").repeat(6)){let n=V.charCodeAt(0)+H++,L=.35+n%3*.32,s=.3+(n>>2)%3*.28;if(a+L>i+e)break;o.push(g`<rect x=${a.toFixed(2)} y=${C} width=${L.toFixed(2)} height=${t} />`),a+=L+s}return g`<g fill="#202224">${o}</g>`}function OL(i,C){let e=We.x-60,t=We.y-66,r=108,o=32,a="#1b1e19",H="rgba(20,24,18,0.07)";return g`
    <!-- raised bezel -->
    <rect x=${e-7} y=${t-6} width=${r+14} height=${o+12} rx="3" fill="#e9e9e5" />
    <rect x=${e-7} y=${t-6} width=${r+14} height=${o+12} rx="3" fill="none" stroke="#9c9e98" stroke-width="0.8" />
    <rect x=${e-5} y=${t+o+3.4} width=${r+10} height="1.6" fill="#000" opacity="0.08" />
    <rect x=${e-1.2} y=${t-1.2} width=${r+2.4} height=${o+2.4} rx="1.2" fill="#7c8077" />
    <rect x=${e} y=${t} width=${r} height=${o} rx="0.8" fill=${`url(#${C}-lcd)`} />
    <!-- item id -->
    ${X5(i.lcdId,e+4,t+4.5,4.2,7.6,{on:a,off:H,weight:.22,slant:.06},.35)}
    <!-- main register -->
    ${X5(i.lcdMain,e+17,t+4.5,9.4,17.5,{on:a,off:H,weight:.2,slant:.07},.3)}
    <text x=${e+92.5} y=${t+21.5} font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="5.6" fill=${a}>${i.lcdUnit}</text>
    <!-- energy-flow (virtual disk) indicator; segments lit per frame -->
    <g class="disk" transform=${`translate(${e+17} ${t+25.2})`}>
      ${Array.from({length:6},(V,n)=>g`<path class="dseg" d=${i.reverse?`M${n*6+4} 0 L${n*6} 1.8 L${n*6+4} 3.6 Z`:`M${n*6} 0 L${n*6+4} 1.8 L${n*6} 3.6 Z`}
        fill=${a} opacity="0.1" />`)}
    </g>
    <text x=${e+58} y=${t+28.6} font-family="Helvetica, Arial, sans-serif" font-size="3.4" font-weight="700" fill=${a} opacity=${i.reverse?1:.12}>REC</text>
    <text x=${e+67} y=${t+28.6} font-family="Helvetica, Arial, sans-serif" font-size="3.4" font-weight="700" fill=${a} opacity=${i.reverse?.12:1}>DEL</text>
    <!-- network signal -->
    <g transform=${`translate(${e+96} ${t+25})`} fill=${a}>
      <rect x="0" y="2.6" width="1.4" height="1.4" /><rect x="2.2" y="1.4" width="1.4" height="2.6" /><rect x="4.4" y="0" width="1.4" height="4" />
    </g>
    <!-- glass glare -->
    <path d=${`M${e} ${t} H${e+r} V${t+9} Q${e+r*.5} ${t+13} ${e} ${t+8} Z`} fill="#fff" opacity="0.13" />`}function Gi(i,C){let e=H=>`${C}-${H}`,t=H=>`url(#${e(H)})`,{x:r,y:o}=We,a="Helvetica, Arial, sans-serif";return x`<svg viewBox="0 0 ${s6[0]} ${s6[1]}" preserveAspectRatio="xMidYMid meet" role="img"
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
        <stop offset="0.7" stop-color="#000" stop-opacity=${i.dark?.55:.28} />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${e("led")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#ff5a3c" stop-opacity="1" />
        <stop offset="1" stop-color="#ff2d1a" stop-opacity="0" />
      </radialGradient>
    </defs>

    <!-- soft drop shadow -->
    <circle cx=${r+6} cy=${o+9} r=${k1+14} fill=${t("shadow")} />
    <!-- socket sealing ring -->
    <circle cx=${r} cy=${o} r=${k1+7} fill="none" stroke=${t("ring")} stroke-width="9" />
    <circle cx=${r} cy=${o} r=${k1+2.4} fill="#2a2d31" />
    <!-- clear cover: side wall seen towards the lower right -->
    <circle cx=${r+4} cy=${o+6} r=${k1-1} fill=${t("side")} />
    <!-- face plate -->
    <circle cx=${r} cy=${o} r=${Ie+5} fill="#bfc0ba" />
    <circle cx=${r} cy=${o} r=${Ie} fill=${t("face")} />
    <circle cx=${r} cy=${o} r=${Ie-1} fill="none" stroke="#fff" stroke-opacity="0.6" stroke-width="1" />
    <!-- molded side ribs and mounting notches -->
    ${[-1,1].map(H=>g`<path d=${`M${r+H*96} ${o-50} Q${r+H*106} ${o} ${r+H*96} ${o+50}`} fill="none" stroke="#b9bab4" stroke-width="5" opacity="0.7" />`)}
    ${[[-62,-86],[62,-86],[-64,88],[66,86]].map(([H,V])=>g`<rect x=${r+H-3} y=${o+V-2} width="6" height="4" rx="1" fill="#2b2d30" opacity="0.75" transform=${`rotate(${Math.atan2(V,H)*57.3+90} ${r+H} ${o+V})`} />`)}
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
      <text x="44" y="11.2" font-family=${a} font-size="3.6" fill="#1b1c1e">${i.meterNumber.slice(-8)}</text>
      ${Ne(40,12.4,34,3,i.meterNumber)}
      <rect x="77" y="3" width="10" height="8" rx="1.6" fill="none" stroke="#1b1c1e" stroke-width="0.5" />
      <text x="82" y="8.6" text-anchor="middle" font-family=${a} font-weight="700" font-size="3.4" fill="#1b1c1e">Wi‑Fi</text>
      ${[0,1,2,3].map(H=>g`<rect x="3" y=${11.6+H*1.3} width=${H%2?26:31} height="0.5" fill="#3a3c3f" />`)}
    </g>

    ${OL(i,C)}

    <!-- tab slides -->
    ${[-1,1].map(H=>{let V=r+(H<0?-62:6),n=o-4;return g`<g>
        <path d=${`M${V} ${n-2.2} H${V+38} M${V} ${n+2.2} H${V+38}`} stroke="#6b6d6a" stroke-width="1.6" stroke-linecap="round" />
        <circle cx=${H<0?V+2:V+36} cy=${n} r="5.2" fill="#cfd0cb" stroke="#7d7f7b" stroke-width="0.8" />
        <circle cx=${H<0?V+1.4:V+35.4} cy=${n-1} r="2" fill="#fff" opacity="0.5" />
      </g>`})}
    <!-- optical port -->
    <g transform=${`translate(${r+52} ${o-10})`}>
      <rect x="-16" y="-15" width="32" height="30" rx="7" fill=${t("port")} stroke="#7b8188" stroke-width="0.8" />
      <rect x="-11" y="-6" width="22" height="12" rx="6" fill="#2d3034" />
      <rect x="-9" y="-4" width="18" height="8" rx="4" fill="#8e959c" />
      <rect x="-1" y="-4" width="2" height="8" fill="#3a3e43" />
      ${[[-12.5,-11.5],[12.5,-11.5],[-12.5,11.5],[12.5,11.5]].map(([H,V])=>g`<circle cx=${H} cy=${V} r="1.3" fill="#5a6066" />`)}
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
      <text x=${r-50} y=${o+23.5} font-size="4.6" font-weight="700" textLength="100" lengthAdjust="spacingAndGlyphs">${i.formLine}</text>
      ${Ne(r-50,o+26,100,6,i.meterNumber+"A")}
      <text x=${r} y=${o+36} font-size="3.2" text-anchor="middle">*${i.meterNumber.padStart(10,"0")}000*</text>
      <text x=${r} y=${o+47.5} font-size="12" font-weight="700" text-anchor="middle" letter-spacing="0.4">${i.meterNumber}</text>
      <text x=${r} y=${o+56} font-size="5" font-weight="700" text-anchor="middle">Landis+Gyr</text>
      <text x=${r-50} y=${o+58} font-size="3.6">-412</text>
      <text x=${r-50} y=${o+62.5} font-size="3.6">0624</text>
      ${Ne(r-34,o+58.5,66,4,i.meterNumber+"B")}
      <text x=${r} y=${o+68} font-size="4.2" text-anchor="middle" letter-spacing="0.6">${i.meterNumber.split("").reverse().join("").slice(0,9).replace(/(\d{3})(?=\d)/g,"$1 ")}</text>
    </g>

    <!-- clear polycarbonate cover -->
    <circle cx=${r} cy=${o} r=${k1} fill=${t("cover")} />
    <circle cx=${r} cy=${o} r=${k1} fill="none" stroke="#fff" stroke-opacity="0.55" stroke-width="1.4" />
    <circle cx=${r} cy=${o} r=${k1-6} fill="none" stroke="#fff" stroke-opacity="0.18" stroke-width="1" />
    <path d=${`M${r-k1*.86} ${o-k1*.32} A${k1} ${k1} 0 0 1 ${r+k1*.2} ${o-k1*.97}
      A${k1*.8} ${k1*.8} 0 0 0 ${r-k1*.86} ${o-k1*.32} Z`} fill=${t("glare")} />
    <path d=${`M${r+k1*.62} ${o+k1*.62} A${k1} ${k1} 0 0 1 ${r+k1*.12} ${o+k1*.93}`}
      fill="none" stroke="#fff" stroke-opacity="0.4" stroke-width="2.4" stroke-linecap="round" />
  </svg>`}function Ge(i,C,e){let t=i.querySelectorAll(".dseg"),r=Math.floor(C*t.length)%Math.max(1,t.length);t.forEach((o,a)=>o.setAttribute("opacity",a===r?"1":a===(r+t.length-1)%t.length?"0.35":"0.1")),i.querySelector(".test-led")?.setAttribute("opacity",e.toFixed(3)),i.querySelector(".test-glow")?.setAttribute("opacity",(e*.9).toFixed(3))}var g5="1234567890",Ui="demo_ng_electric",qi="demo_ng_gas",h7="demo_ng_account",M6="demo_ldata_panel",Ki=.2911,l6=[["Furnace Blower",1,1,15,420],["Kitchen Fridge",2,1,20,150],["Heat Pump",3,2,40,1850],["Dishwasher",4,1,20,0],["Office",6,1,15,210],["Living Room",8,1,15,95],["Clothes Dryer",9,2,30,0],["Water Heater",10,2,30,0],["Basement Outlets",12,1,20,530]],Ue=i=>i.toLowerCase().replace(/[^a-z0-9]+/g,"_");function d6(i="electric",C={}){let e=C.ami??!0,t=C.ldata??!0,r=C.vicare??"full",o=e?"AMI Smart Meter":"Standard Meter",a=Y(h7,"National Grid","",`National Grid ${g5}`,{model:null,entry_type:"service",identifiers:[["national_grid_us",g5]]}),H=Y(Ui,"National Grid",`Electric ${o}`,`Electric Meter ${g5}-100`,{serial_number:"58213907",via_device_id:h7,identifiers:[["national_grid_us",`${g5}_100`]]}),V=Y(qi,"National Grid",`Gas ${o}`,`Gas Meter ${g5}-200`,{serial_number:"03017744",via_device_id:h7,identifiers:[["national_grid_us",`${g5}_200`]]}),n=Y(M6,"Leviton","DAU","Main Panel",{hw_version:"LDATA"}),L=Y("demo_vicare","Viessmann","E3 Vitodens 100 0421","Vitodens 100",{serial_number:"7735400000000000"}),s=[{entity_id:"binary_sensor.vitodens_100_burner",state:"on",attributes:{friendly_name:"Vitodens 100 Burner",device_class:"running"},reg:{device_id:"demo_vicare",platform:"vicare",translation_key:"burner"}},{entity_id:"sensor.vitodens_100_burner_modulation",state:"46",attributes:{friendly_name:"Vitodens 100 Burner modulation",unit_of_measurement:"%",state_class:"measurement"},reg:{device_id:"demo_vicare",platform:"vicare",translation_key:"burner_modulation"}},{entity_id:"binary_sensor.vitodens_100_dhw_charging",state:"off",attributes:{friendly_name:"Vitodens 100 DHW charging",device_class:"running"},reg:{device_id:"demo_vicare",platform:"vicare",translation_key:"domestic_hot_water_charging"}},{entity_id:"sensor.vitodens_100_heating_gas_consumption_today",state:"4.6",attributes:{friendly_name:"Vitodens 100 Heating gas consumption today",unit_of_measurement:"m\xB3",device_class:"gas",state_class:"total_increasing"},reg:{device_id:"demo_vicare",platform:"vicare",translation_key:"gas_consumption_heating_today"}},{entity_id:"sensor.vitodens_100_dhw_gas_consumption_today",state:"0.8",attributes:{friendly_name:"Vitodens 100 DHW gas consumption today",unit_of_measurement:"m\xB3",device_class:"gas",state_class:"total_increasing"},reg:{device_id:"demo_vicare",platform:"vicare",translation_key:"hotwater_gas_consumption_today"}}],l=r==="none"?[]:r==="burner"?s.filter(u=>!u.entity_id.includes("gas_consumption")):s,d=l6.map(([u,A])=>Y(`demo_breaker_${A}`,"Leviton","LB120-ST",u,{via_device_id:M6})),p=(u,A,y)=>{let Z=y==="electric"?"kWh":"thm",_=y==="electric"?"742":"78",S=y==="electric"?"213.48":"121.06",$=y==="electric"?"0.2877":"1.5521",R=y==="electric"?"23.9":"2.5";return[{entity_id:`sensor.${A}_last_billing_usage`,state:_,attributes:{unit_of_measurement:Z,device_class:"energy",friendly_name:"Last Billing Usage"},reg:{device_id:u,translation_key:"energy_usage"}},{entity_id:`sensor.${A}_last_billing_cost`,state:S,attributes:{unit_of_measurement:"USD",device_class:"monetary",friendly_name:"Last Billing Cost"},reg:{device_id:u,translation_key:"energy_cost"}},{entity_id:`sensor.${A}_avg_cost_per_unit`,state:$,attributes:{unit_of_measurement:`USD/${Z}`,friendly_name:"Avg Cost per Unit"},reg:{device_id:u,translation_key:"cost_per_unit"}},{entity_id:`sensor.${A}_last_bill_avg_daily_usage`,state:R,attributes:{unit_of_measurement:Z,device_class:"energy",friendly_name:"Last Bill Avg Daily Usage"},reg:{device_id:u,translation_key:"last_bill_avg_daily_usage"}},{entity_id:`binary_sensor.${A}_smart_meter`,state:e?"on":"off",attributes:{friendly_name:"Smart Meter"},reg:{device_id:u,translation_key:"has_smart_meter",entity_category:"diagnostic"}}]},c=[["watts","0","W","power"],["amps","0","A","current"],["watts_leg_1","0","W","power"],["watts_leg_2","0","W","power"],["volts_leg_1","121.4","V","voltage"],["volts_leg_2","120.9","V","voltage"],["frequency_leg_1","60.00","Hz","frequency"],["frequency_leg_2","60.00","Hz","frequency"],["daily_consumption","14.62","kWh","energy"]].map(([u,A,y,Z])=>({entity_id:`sensor.main_panel_${u}`,state:A,attributes:{unit_of_measurement:y,device_class:Z,friendly_name:`Main Panel ${u.replace(/_/g," ")}`},reg:{device_id:M6,translation_key:void 0}}));c.push({entity_id:"binary_sensor.main_panel_cloud_connected",state:"on",attributes:{device_class:"connectivity"},reg:{device_id:M6}}),c.push({entity_id:"sensor.main_panel_daily_consumption_cost",state:(14.62*Ki).toFixed(2),attributes:{unit_of_measurement:"USD",device_class:"monetary",state_class:"total",friendly_name:"Main Panel daily consumption cost"},reg:{device_id:void 0,platform:"energy"}});for(let[u,A,y,Z,_]of l6){let S=Ue(u),$=`demo_breaker_${A}`;c.push({entity_id:`binary_sensor.${S}_status`,state:"on",attributes:{friendly_name:`${u} Status`,position:A,poles:y,rating:Z,model:"LB120-ST",leg:String(1+Math.floor((A-1)/2)%2)},reg:{device_id:$,entity_category:"diagnostic"}},{entity_id:`sensor.${S}_watts`,state:String(_),attributes:{friendly_name:`${u} Watts`,unit_of_measurement:"W",device_class:"power"},reg:{device_id:$}},{entity_id:`sensor.${S}_daily_consumption`,state:(_/400).toFixed(2),attributes:{friendly_name:`${u} Daily consumption`,unit_of_measurement:"kWh",device_class:"energy"},reg:{device_id:$}})}let f=[{entity_id:`sensor.national_grid_${g5}_current_bill`,state:"334.54",attributes:{unit_of_measurement:"USD",device_class:"monetary",due_date:qe(13),statement_date:qe(-8),status:"UNPAID",total_due:334.54},reg:{device_id:h7,translation_key:"current_bill_amount"}},{entity_id:`sensor.national_grid_${g5}_next_reading_date`,state:qe(21),attributes:{device_class:"date"},reg:{device_id:h7,translation_key:"next_reading_date",entity_category:"diagnostic"}}],m=[{entity_id:"climate.hallway_thermostat",state:"heat",attributes:{friendly_name:"Furnace",hvac_action:"heating",current_temperature:67.5,temperature:69,hvac_modes:["off","heat"]},reg:{device_id:"demo_thermostat",platform:"ecobee"}},...l,...p(Ui,`electric_meter_${g5}_100`,"electric"),...p(qi,`gas_meter_${g5}_200`,"gas"),...f,...t?c:[]].map(u=>({...u,reg:{...u.reg}})),h=0;return{platform:"national_grid_us",device:i==="electric"?H:V,extraDevices:[a,i==="electric"?V:H,...t?[n,...d]:[],...r==="none"?[]:[L]],entities:m.map(u=>({...u,reg:{...u.reg,platform:u.reg?.platform??(u.entity_id.includes("main_panel")||l6.some(([A])=>u.entity_id.includes(Ue(A)))?"ldata":"national_grid_us")}})),tick(u,A){h+=A;let y=h%65<40;u.set("climate.hallway_thermostat",void 0,{hvac_action:y?"heating":"idle"});let Z=h%180>150,_=y||Z,S=_?Z?78:30+18*Math.sin(h/11)+8:0;if(u.set("binary_sensor.vitodens_100_burner",_?"on":"off"),u.set("binary_sensor.vitodens_100_dhw_charging",Z?"on":"off"),u.set("sensor.vitodens_100_burner_modulation",S.toFixed(0)),_){let O=12e4*(S/100)/1037/35.3147/3600*A,B=Z?"sensor.vitodens_100_dhw_gas_consumption_today":"sensor.vitodens_100_heating_gas_consumption_today";u.set(B,(Number(u.get(B)?.state??0)+O).toFixed(3))}let $=0,R=0,N=0;for(let[O,B,W,,T]of l6){let D=Ue(O),P=T;O==="Heat Pump"&&(P=Math.sin(h/50)>-.2?1700+Math.sin(h/3)*120:0),O==="Kitchen Fridge"&&(P=Math.sin(h/23)>0?145+Math.random()*10:4),O==="Clothes Dryer"&&(P=Math.sin(h/37)>.55?5200+Math.random()*80:0),O==="Dishwasher"&&(P=Math.sin(h/29+1)>.7?1150:2),O==="Furnace Blower"&&(P=380+Math.sin(h/5)*30),O==="Office"&&(P=190+Math.random()*40),u.set(`sensor.${D}_watts`,P.toFixed(0)),$+=P,W===2?(R+=P/2,N+=P/2):Math.floor((B-1)/2)%2===0?R+=P:N+=P}u.set("sensor.main_panel_watts",$.toFixed(0)),u.set("sensor.main_panel_watts_leg_1",R.toFixed(0)),u.set("sensor.main_panel_watts_leg_2",N.toFixed(0)),u.set("sensor.main_panel_amps",($/240).toFixed(1)),u.set("sensor.main_panel_volts_leg_1",(121.2+Math.sin(h/7)*.4).toFixed(1)),u.set("sensor.main_panel_volts_leg_2",(120.8+Math.cos(h/9)*.4).toFixed(1));let w=Number(u.get("sensor.main_panel_daily_consumption")?.state??0)+$*A/36e5;u.set("sensor.main_panel_daily_consumption",w.toFixed(2)),u.set("sensor.main_panel_daily_consumption_cost",(w*Ki).toFixed(2))},ws(u,A){if(A.type!=="recorder/statistics_during_period")return;let y={},Z=new Date(A.start_time).getTime(),_=Math.max(1,Math.round((Date.now()-Z)/864e5));for(let S of A.statistic_ids)S.startsWith("national_grid_us:")&&e===S.includes("_billed_")?y[S]=[]:S.includes("_billed_")?y[S]=TL(S,Z):y[S]=RL(S,Z,_);return y}}}function qe(i){return new Date(Date.now()+i*864e5).toISOString().slice(0,10)}function TL(i,C){let e=i.includes("gas"),t=i.endsWith("_cost"),r=[],o=new Date;o.setHours(0,0,0,0),o.setDate(o.getDate()-9);for(let V=0;V<16;V++)r.unshift(new Date(o)),o=new Date(o),o.setDate(o.getDate()-[30,29,32,31][V%4]);let a=[],H=e?3810:41260;for(let V=0;V+1<r.length;V++){let n=r[V],L=r[V+1],s=Math.round((L.getTime()-n.getTime())/864e5),l=new Date((n.getTime()+L.getTime())/2),d=(1+Math.cos((l.getMonth()+l.getDate()/31-.5)/12*2*Math.PI))/2,p=e?.7+5.4*d:19+7*(1-d)*(1-d)+3*d,c=t?p*(e?1.55:.288):p;for(let f=0;f<s;f++){let v=new Date(n);v.setDate(v.getDate()+f),H+=c,v.getTime()>=C&&a.push({start:v.getTime(),end:v.getTime()+864e5,change:c,sum:H})}}return a}function RL(i,C,e){let t=[];if(i.startsWith("sensor.vitodens_100_")){let V=i.includes("dhw"),n=new Date(C);n.setHours(0,0,0,0);let L=0;for(let s=0;s<e+1;s++){let l=new Date(n.getTime()+s*864e5);if(l.getTime()>Date.now())break;let d=Math.sin(l.getDate()*7.13)*4375.5453,p=d-Math.floor(d),c=V?.6+p*.7:4.2+p*7.5;l.toDateString()===new Date().toDateString()&&(c*=(new Date().getHours()+1)/24),L+=c,t.push({start:l.getTime(),end:l.getTime()+864e5,change:c,sum:L})}return t}let r=i.includes("gas"),o=i.includes("interval"),a=o?0:r?4122:45210,H=new Date(C);H.setHours(0,0,0,0);for(let V=0;V<e+1;V++){let n=new Date(H.getTime()+V*864e5),L=Math.floor((Date.now()-n.getTime())/864e5),s=L<2;if(o!==s||r&&s)continue;let l=Math.sin(n.getDate()*12.9898)*43758.5453,d=l-Math.floor(l),p=r?1.6+d*3.4+(n.getDay()%6===0?1:0):17+d*13+(n.getDay()%6===0?5:0);L===0&&(p*=(new Date().getHours()+new Date().getMinutes()/60)/24),a+=p,t.push({start:n.getTime(),end:n.getTime()+864e5,change:p,sum:a})}return t}var p6=()=>!1,n3=["national_grid_us"],f7=class extends M1{constructor(){super(...arguments);this.primaryRole="usage_bill";this.viewBox=s6;this.defaultName="Electric Meter";this.roleSpecs={usage_bill:{domains:["sensor"],keys:["energy_usage"],platforms:n3},cost_bill:{domains:["sensor"],keys:["energy_cost"],platforms:n3},rate:{domains:["sensor"],keys:["cost_per_unit"],platforms:n3},avg_daily:{domains:["sensor"],keys:["last_bill_avg_daily_usage"],platforms:n3},smart:{domains:["binary_sensor"],keys:["has_smart_meter"],platforms:n3},bill_amount:{domains:["sensor"],keys:["current_bill_amount"],platforms:n3},next_read:{domains:["sensor"],keys:["next_reading_date"],platforms:n3},power:{domains:["sensor"],filter:p6},daily:{domains:["sensor"],filter:p6},reading:{domains:["sensor"],filter:p6},cost_today:{domains:["sensor"],filter:p6}};this.statsAt=0;this.statsKey="";this.wh=0;this.pulseAt=0}static getConfigElement(){return document.createElement("revelo-meter-card-editor")}static getStubConfig(e){return e?.entities&&(e4(e,"electric").length||ze(e).length)?{}:{demo:!0}}getCardSize(){return 9}demoFixture(){return d6("electric")}hasPower(){return!1}defaultDevice(e){return e4(e,"electric")[0]}extraCandidates(e){let t=this.deviceId?n6(e,this.deviceId):void 0;return t?G2(e,t):[]}afterResolve(e){let t=this._config?.panel??ze(e)[0];if(this.panel=t?Wi(e,t):void 0,!this.roles.cost_today){let r=this.eid("daily")??this.panel?.daily;r&&e.states[`${r}_cost`]&&(this.roles.cost_today=`${r}_cost`)}}isFound(){return!!(this.eid("usage_bill")||this.powerId()||this.eid("reading"))}extraWatched(){let e=this.panel;if(!e)return[];let t=[e.power,e.daily,e.volts1,e.volts2,e.freq,e.watts1,e.watts2,e.gridConsumption];for(let r of e.breakers)t.push(r.power);return t.filter(r=>!!r)}powerId(){return this.eid("power")??this.panel?.power}watts(e){if(!e)return;let t=this.h?.states[e];if(!t)return;let r=parseFloat(t.state);if(Number.isFinite(r))return t.attributes.unit_of_measurement==="kW"?r*1e3:r}val(e){if(!e)return;let t=parseFloat(this.h?.states[e]?.state??"");return Number.isFinite(t)?t:void 0}livePower(){return this.watts(this.powerId())}todayKwh(){return this.val(this.eid("daily")??this.panel?.daily)??this.usage?.days.at(-1)?.value}volts(){let e=this.val(this.panel?.volts1),t=this.val(this.panel?.volts2);return e!==void 0&&t!==void 0?e+t:e}liveDays(){let e=[...this.usage?.days??[]],t=this.val(this.eid("daily")??this.panel?.daily),r=e.findIndex(o=>o.day.toDateString()===new Date().toDateString());return t!==void 0&&r>=0&&this.usage?.source==="panel"&&(e[r]={...e[r],value:t}),e}register(){let e=this._config?.reading_offset??0,t=this.val(this.eid("reading"));if(t!==void 0)return t+e;let r=this._config?.meter_reading,o=this._config?.meter_reading_date,a=this.liveDays(),H=this.val(this.panel?.gridConsumption);return H!==void 0?d7(H,a,r,o,e):d7(this.usage?.register,a,r,o,e)}rate(){return this.num("rate")}money(e,t=2){if(e===void 0)return"\u2014";let r=this.h?.config.currency??"USD";try{return new Intl.NumberFormat(this.h?.locale?.language,{style:"currency",currency:r,maximumFractionDigits:t}).format(e)}catch{return`$${e.toFixed(t)}`}}willUpdate(e){super.willUpdate(e),this.maybeFetchStats()}async maybeFetchStats(){let e=this.h;if(!e)return;let t=l7(this._config?.meter_reading_date),r=Math.min(400,Math.max(this._config?.history_days??14,t?a6(t)+2:0,2)),o=this.deviceId?V6(e,this.deviceId):void 0,a=o?[V3(o,"electric_hourly_usage"),V3(o,"electric_interval_usage")]:[],H=o?V3(o,"electric_billed_usage"):void 0,V=this.panel?.daily,n=`${a.join()}|${V}|${r}`;if(n===this.statsKey&&Date.now()-this.statsAt<600*1e3)return;this.statsKey=n,this.statsAt=Date.now();let L=e.config.time_zone;try{if(a.length){let s=await K2(e,a,_2(r),"day",["change","sum"]);if(n!==this.statsKey)return;let l=a.map(d=>s[d]??[]);if(l.some(d=>d.length)){let d=(M7(l[0])??0)+(M7(l[1])??0);this.usage={days:Y3(l,r,L),register:d||void 0,source:"National Grid"},this.bills=void 0,this.requestUpdate();return}}if(H){let s=await K2(e,[H],_2(399),"day",["change"]);if(n!==this.statsKey)return;let l=o6(s[H]??[],L);this.bills=l.length?l:void 0,this.requestUpdate()}if(V){let s=await K2(e,[V],_2(r),"day",["change"]);if(n!==this.statsKey)return;this.usage={days:Y3([s[V]??[]],r,L),source:"panel"},this.requestUpdate()}}catch(s){console.debug("[animated-appliances] statistics unavailable",s)}}isOn(){return(this.livePower()??0)>0}standardMeter(){return this.st("smart")==="off"||!!this.bills&&this.usage?.source!=="National Grid"}statusText(){let e=this.livePower(),t=this.todayKwh(),r=[];return e!==void 0&&r.push(e<0?`Exporting ${this.fmt(-e/1e3,2)} kW`:`Using ${this.fmt(e/1e3,2)} kW now`),t!==void 0&&r.push(`${this.fmt(t,1)} kWh today`),r.length?r.join(" \xB7 "):this.standardMeter()?L6(this.st("next_read")):this.usage?`Usage via ${this.usage.source}`:"Waiting for data"}stats(){let e=[],t=this.todayKwh(),r=this.rate(),o=this.num("cost_today");if(t!==void 0)e.push({key:"today",icon:q5,label:"Today",value:this.fmt(t,1),unit:"kWh",sub:o!==void 0?this.money(o):r!==void 0?`\u2248 ${this.money(t*r)}`:void 0,entity:this.eid("daily")??this.panel?.daily});else if(this.standardMeter()){let V=this.num("avg_daily")??(this.bills?.at(-1)?this.bills.at(-1).value/this.bills.at(-1).days:void 0);V!==void 0&&V>0&&e.push({key:"avg",icon:q5,label:"Average day",value:this.fmt(V,1),unit:"kWh",sub:r!==void 0?`\u2248 ${this.money(V*r)} \xB7 last bill`:"Last bill",entity:this.eid("avg_daily")})}let a=this.ent("bill_amount");if(a){let V=a.attributes.due_date?new Date(`${a.attributes.due_date}T12:00:00`):void 0;e.push({key:"bill",icon:Q4,label:"Current bill",value:this.money(this.num("bill_amount"),0),sub:V?`${a.attributes.status==="PAID"?"Paid":"Due"} ${V.toLocaleDateString(void 0,{month:"short",day:"numeric"})}`:void 0,entity:a.entity_id})}this.ent("usage_bill")&&e.push({key:"last",icon:j4,label:"Last bill",value:this.fmt(this.num("usage_bill")),unit:"kWh",sub:this.ent("cost_bill")?this.money(this.num("cost_bill")):void 0,entity:this.eid("usage_bill")}),r!==void 0&&e.push({key:"rate",icon:X0,label:"Rate",value:`${this.fmt(r*100,1)}\xA2`,unit:"/kWh",entity:this.eid("rate")});let H=this.volts();return H!==void 0&&e.length<4&&e.push({key:"v",icon:r7,label:"Service",value:this.fmt(H,0),unit:"V",sub:this.panel?.freq?`${this.fmt(this.val(this.panel.freq),2)} Hz`:void 0}),e}lcdScreens(){let e=[],t=this.register();t!==void 0&&e.push({id:"01",main:A7(Math.floor(t),0),unit:"kWh"});let r=this.livePower();r!==void 0&&e.push({id:"02",main:A7(Math.abs(r)/1e3,3),unit:"kW"});let o=this.volts();o!==void 0&&e.push({id:"03",main:A7(o,1),unit:"V"});let a=this.val(this.panel?.freq);return a!==void 0&&e.push({id:"04",main:A7(a,2),unit:"Hz"}),e.length||e.push({id:"88",main:"888888",unit:""}),e}view(){let e=this.lcdScreens(),t=e[Math.floor(Date.now()/5e3)%e.length],r=this.deviceId?this.h?.devices?.[this.deviceId]?.serial_number:void 0;return{lcdMain:t.main,lcdId:t.id,lcdUnit:t.unit,reverse:(this.livePower()??0)<0,meterNumber:(r??"00000000").replace(/\D/g,"").slice(-8).padStart(8,"0"),formLine:"CL200 FORM 2S 240V 3W 60Hz TA=30 Kh 1.0 Kt 1",dark:this.dark}}renderStage(){return Gi(this.view(),this.uid)}renderOverlay(){let e=this.livePower(),t=this.watts(this.panel?.watts1),r=this.watts(this.panel?.watts2),o=(t??0)+(r??0);return x`<div class="hero right" style="top:24%;max-width:34%">
      <div class="big">${e!==void 0?this.fmt(Math.abs(e)/1e3,2):"\u2014"}<span class="u">kW</span></div>
      <div class="cap">${e!==void 0&&e<0?"Exporting now":"Live demand"}</div>
      ${t!==void 0&&r!==void 0&&o>0?x`<div class="cap2">L1 ${this.fmt(t/1e3,2)} · L2 ${this.fmt(r/1e3,2)}</div>
            <div class="legs" style="width:120px" title="Leg balance">
              <div class="l" style="flex-grow:${t}"></div><div class="l l2" style="flex-grow:${r}"></div>
            </div>`:b}
    </div>`}wantsAnimation(){return Math.abs(this.livePower()??0)>.5}onFrame(e,t){let r=this._config?.kh??1,o=Math.abs(this.livePower()??0);for(this.wh+=o*e/3600;this.wh>=r;)this.wh-=r,this.pulseAt=t;let a=Math.max(0,1-(t-this.pulseAt)/110);Ge(this.renderRoot,this.wh/r,a)}updated(e){super.updated(e),Ge(this.renderRoot,this.wh/(this._config?.kh??1),0)}connectedCallback(){super.connectedCallback(),this.lcdTimer??=setInterval(()=>this._visible&&this.bump(),5e3)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.lcdTimer),this.lcdTimer=void 0}renderControls(){return x`${this.renderCircuits()}${this.renderHistory()}`}renderCircuits(){let e=this._config?.circuits??6,t=this.panel;if(!t||!e)return b;let r=t.breakers.map(H=>({b:H,w:this.watts(H.power)??0})).filter(H=>H.b.power).sort((H,V)=>Math.abs(V.w)-Math.abs(H.w)).slice(0,e);if(!r.length)return b;let o=Math.max(...r.map(H=>Math.abs(H.w)),1),a=this.volts();return x`<div>
      <div class="section-title">
        <span>Circuits now</span>
        <span class="aside">${t.name}${a!==void 0?` \xB7 ${this.fmt(a,0)} V`:""}</span>
      </div>
      <div class="circuits">
        ${r.map(({b:H,w:V})=>x`<div class="circuit" @click=${()=>this.moreInfo(H.power)} title=${H.name}>
            <span class="n">${H.name}${H.position?x`<small>#${H.position}${H.poles===2?`/${H.position+2}`:""}</small>`:b}</span>
            <div class="track"><i style="width:${(Math.abs(V)/o*100).toFixed(1)}%"></i></div>
            <span class="w">${Math.abs(V)>=1e3?`${this.fmt(V/1e3,2)} kW`:`${this.fmt(V)} W`}</span>
          </div>`)}
      </div>
    </div>`}renderHistory(){let e=this._config?.history_days??14;if(!e)return b;if(!this.usage?.days.length)return this.bills?i6(this.bills,"kWh"):b;let t=new Date().toDateString(),r=this.val(this.eid("daily")??this.panel?.daily),o=this.usage.days.slice(-e).map(a=>{let H=a.day.toDateString()===t,V=H&&r!==void 0?r:a.value;return{label:a.day.toLocaleDateString(void 0,{weekday:"narrow"}),value:V,highlight:H,partial:H,title:`${a.day.toLocaleDateString(void 0,{weekday:"short",month:"short",day:"numeric"})}: ${V.toFixed(1)} kWh`}});return x`<div>
      <div class="section-title"><span>Last ${e} days</span><span class="aside">kWh · ${this.usage.source}</span></div>
      ${o3(o,"kWh")}
    </div>`}};f7.styles=[u1,b1,Q3,G`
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
    `];var ji={w:2214,h:1652},c6=[460,340],Ke=.19,PL=160-1120*Ke,FL=325-1600*Ke,Xi=612,b5=33,Ji=[990,1065,1140,1213],BL=[1e5,1e4,1e3,100],eo=[!1,!0,!1,!0],to=(i,C)=>(eo[C]?1:-1)*(i/BL[C]%10)*36,v0={half:{x:968,y:708},two:{x:1050,y:708}},L3=30,w2="Helvetica, Arial, sans-serif";function EL(i,C,e,t,r,o){let a=[];for(let V=0;V<10;V++){let n=((r?V:-V)*36-90)*(Math.PI/180),L=C+Math.cos(n)*(b5-9.5),s=e+Math.sin(n)*(b5-9.5);a.push(g`<text x=${L.toFixed(1)} y=${(s+4).toFixed(1)} font-size="11" text-anchor="middle" fill="#2a2d30" font-family=${w2}>${V}</text>`),a.push(g`<line x1=${(C+Math.cos(n)*(b5-3.5)).toFixed(1)} y1=${(e+Math.sin(n)*(b5-3.5)).toFixed(1)}
      x2=${(C+Math.cos(n)*b5).toFixed(1)} y2=${(e+Math.sin(n)*b5).toFixed(1)} stroke="#2a2d30" stroke-width="1.4" />`)}let H=t===void 0?0:to(t,i);return g`<g>
    <circle cx=${C} cy=${e} r=${b5} fill="none" stroke="#2a2d30" stroke-opacity="0.45" stroke-width="1.6" />
    ${a}
    <g class=${`hand-d${i}`} transform=${`rotate(${H.toFixed(2)} ${C} ${e})`}>
      <path d=${`M${C-4} ${e+7} L${C-1.2} ${e-b5+7} L${C+1.2} ${e-b5+7} L${C+4} ${e+7} Z`} fill="#111315" />
    </g>
    <circle cx=${C} cy=${e} r="6.5" fill="#111315" />
    <text x=${C} y=${e-b5-8} font-size="11.5" text-anchor="middle" fill="#2a2d30" font-family=${w2} letter-spacing="0.3">${o}</text>
  </g>`}function Qi(i,C,e,t){let r=[];for(let o=0;o<20;o++){let a=(o*18-90)*(Math.PI/180),H=o%5===0;r.push(g`<line x1=${(i+Math.cos(a)*(L3-(H?9:5))).toFixed(1)} y1=${(C+Math.sin(a)*(L3-(H?9:5))).toFixed(1)}
      x2=${(i+Math.cos(a)*L3).toFixed(1)} y2=${(C+Math.sin(a)*L3).toFixed(1)} stroke="#2a2d30" stroke-width="1.3" />`)}return g`<g>
    <circle cx=${i} cy=${C} r=${L3} fill="none" stroke="#2a2d30" stroke-opacity="0.5" stroke-width="1.4" />
    ${r}
    <g class=${e} transform=${`rotate(0 ${i} ${C})`}>
      <path d=${`M${i-3.4} ${C+6} L${i} ${C-L3+6} L${i+3.4} ${C+6} Z`} fill="#111315" />
    </g>
    <circle cx=${i} cy=${C} r="5" fill="#111315" />
    <text x=${i} y=${C+L3+14} font-size="10" text-anchor="middle" fill="#2a2d30" font-family=${w2}>${t}</text>
  </g>`}function s3(i,C,e=15){return g`<g>
    <circle cx=${i} cy=${C} r=${e} fill="#2f3638" />
    <circle cx=${i-e*.25} cy=${C-e*.25} r=${e*.8} fill="#4a5457" />
    <path d=${`M${i-e*.55} ${C} H${i+e*.55} M${i} ${C-e*.55} V${C+e*.55}`} stroke="#1c2122" stroke-width=${e*.22} stroke-linecap="round" />
  </g>`}function Yi(i,C){let e=t=>`url(#${C}-${t})`;return g`<g>
    <!-- service pipe and swivel nut -->
    <rect x=${i-42} y="-220" width="84" height="370" fill=${e("pipe")} />
    <rect x=${i-42} y="-40" width="84" height="10" fill="#000" opacity="0.25" />
    <path d=${`M${i-70} 150 H${i+70} L${i+80} 180 L${i+70} 210 H${i-70} L${i-80} 180 Z`} fill=${e("nut")} stroke="#4c5357" stroke-width="2" />
    <path d=${`M${i-28} 150 V210 M${i+28} 150 V210`} stroke="#ffffff" stroke-opacity="0.35" stroke-width="3" />
    <!-- threaded spud on top of the hub boss -->
    <rect x=${i-54} y="210" width="108" height="36" fill=${e("nut")} />
    ${[0,1,2].map(t=>g`<rect x=${i-54} y=${216+t*9} width="108" height="3" fill="#000" opacity="0.18" />`)}
    <!-- hub boss, cast as part of the top cover's side lobe -->
    <path d=${`M${i-88} 252 H${i+88} V320 H${i-88} Z`} fill=${e("paintH")} />
    <ellipse cx=${i} cy="252" rx="88" ry="11" fill="#86939a" />
    <ellipse cx=${i} cy="250" rx="56" ry="7" fill="#000" opacity="0.2" />
  </g>`}function ro(i,C){let e=L=>`${C}-${L}`,t=L=>`url(#${e(L)})`,r=i.cubicFeet,o=["1,000,000","100,000","10,000","1,000"],a=`M780 800 Q728 800 718 852 C700 950 690 1150 692 1300 C694 1450 722 1562 832 1594
    H1410 C1522 1562 1548 1450 1550 1300 C1552 1150 1542 950 1524 852 Q1512 800 1462 800 Z`,H=`M770 788 Q714 788 704 846 C684 950 674 1150 676 1302 C678 1462 708 1578 828 1610
    H1414 C1536 1578 1564 1462 1566 1302 C1568 1150 1558 950 1538 846 Q1526 788 1472 788 Z`,V="M776 490 V372 Q776 296 852 296 H1414 Q1490 296 1490 372 V490 Z",n=g`
    <ellipse cx="1120" cy="1618" rx="560" ry="40" fill=${t("shadow")} />
    ${Yi(848,C)} ${Yi(1392,C)}

    <!-- top cover: three rounded lobes split by two shallow grooves -->
    <path d=${V} fill=${t("paintH")} />
    <path d=${V} fill=${t("paintV")} />
    <path d=${V} fill=${t("lobes")} />
    <path d="M938 316 Q946 306 954 316 V488 H938 Z" fill="#000" opacity="0.22" />
    <path d="M1284 316 Q1292 306 1300 316 V488 H1284 Z" fill="#000" opacity="0.22" />
    <path d="M956 318 V486 M1302 318 V486" stroke="#fff" stroke-opacity="0.18" stroke-width="4" />
    <path d="M820 308 Q846 298 900 300 M990 300 H1250 M1338 300 Q1390 298 1440 308" stroke="#fff" stroke-opacity="0.4" stroke-width="5" stroke-linecap="round" />

    <!-- flange where the top cover bolts to the case -->
    <rect x="742" y="470" width="756" height="36" rx="8" fill=${t("paintH")} />
    <path d="M748 474 H1492" stroke="#fff" stroke-opacity="0.25" stroke-width="3" />
    <path d="M748 504 H1492" stroke="#000" stroke-opacity="0.3" stroke-width="3" />
    ${s3(975,462,12)} ${s3(1278,462,12)}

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
    ${[[930,802],[1310,802],[722,1016],[1517,1016],[702,1380],[1532,1380],[936,1556],[1302,1556]].map(([L,s])=>s3(L,s))}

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
        fill="#aab1b0" stroke="#7f8786" stroke-width="0.8">${i.serial}</text>
    </g>

    <!-- index: chrome frame, dial face and clear cover -->
    ${i.ert?g`<g>
          <rect x="866" y="494" width="468" height="300" rx="26" fill="#40474c" />
          <rect x="866" y="494" width="468" height="300" rx="26" fill="none" stroke="#5f686e" stroke-width="3" />
          <rect x="1010" y="772" width="180" height="18" rx="3" fill="#eceeed" />
          <text x="1018" y="786" font-family=${w2} font-weight="800" font-size="13" fill="#1d2023">ERT</text>
          <g fill="#1d2023">${Array.from({length:26},(L,s)=>g`<rect x=${1052+s*5} y="775" width=${s%3?2:3} height="12" />`)}</g>
        </g>`:null}
    <rect x="885" y="510" width="430" height="262" rx="16" fill=${t("chrome")} />
    <rect x="885" y="510" width="430" height="262" rx="16" fill="none" stroke="#6e7472" stroke-width="2" />
    <rect x="905" y="530" width="395" height="222" rx="6" fill="#e3e8e7" />
    <text x="924" y="552" font-family=${w2} font-size="10" fill="#555b5a">8424</text>
    <text x="1288" y="552" text-anchor="end" font-family=${w2} font-size="10" fill="#555b5a">CU FT PER REV</text>
    ${Ji.map((L,s)=>EL(s,L,Xi,r,eo[s],o[s]))}
    ${Qi(v0.half.x,v0.half.y,"hand-half","\xBD CU FT")}
    ${Qi(v0.two.x,v0.two.y,"hand-two","2 CU FT")}
    <text x="1182" y="702" text-anchor="middle" font-family=${w2} font-size="27" fill="#3a3f42">CUBIC</text>
    <text x="1182" y="731" text-anchor="middle" font-family=${w2} font-size="27" fill="#3a3f42">FEET</text>
    ${s3(927,690,8)} ${s3(1285,690,8)}
    <rect x="905" y="530" width="395" height="222" rx="6" fill=${t("glass")} />
    <rect x="890" y="514" width="420" height="254" rx="14" fill="none" stroke="#ffffff" stroke-opacity="0.55" stroke-width="3" />

    <!-- tamper seals -->
    <circle cx="845" cy="695" r="23" fill="#b3261e" /><circle cx="838" cy="688" r="9" fill="#ff8a80" opacity="0.55" />
    <circle cx="1355" cy="576" r="23" fill="#b3261e" /><circle cx="1348" cy="569" r="9" fill="#ff8a80" opacity="0.55" />
    ${s3(845,585,10)} ${s3(1355,690,10)}
  `;return x`<svg viewBox=${i.trace?`0 0 ${ji.w} ${ji.h}`:`0 0 ${c6[0]} ${c6[1]}`}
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
        <stop offset="0" stop-color="#000" stop-opacity=${i.dark?.6:.3} />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
    </defs>
    ${i.trace?n:g`<g transform=${`translate(${PL} ${FL}) scale(${Ke})`}>${n}</g>`}
  </svg>`}function je(i,C,e=1){for(let t=0;t<4;t++){let r=i.querySelector(`.hand-d${t}`);r&&(r.setAttribute("transform",`rotate(${to(C,t).toFixed(2)} ${Ji[t]} ${Xi})`),r.setAttribute("opacity",e.toFixed(3)))}}function Qe(i,C,e){i.querySelector(".hand-half")?.setAttribute("transform",`rotate(${C.toFixed(2)} ${v0.half.x} ${v0.half.y})`),i.querySelector(".hand-two")?.setAttribute("transform",`rotate(${e.toFixed(2)} ${v0.two.x} ${v0.two.y})`)}var DL=6e4,t4=280,M3=["national_grid_us"],r4=["vicare"],Co=()=>!1,zL=29.3071,io=35.3147,v7=class extends M1{constructor(){super(...arguments);this.primaryRole="usage_bill";this.viewBox=c6;this.defaultName="Gas Meter";this.roleSpecs={usage_bill:{domains:["sensor"],keys:["energy_usage"],platforms:M3},cost_bill:{domains:["sensor"],keys:["energy_cost"],platforms:M3},rate:{domains:["sensor"],keys:["cost_per_unit"],platforms:M3},avg_daily:{domains:["sensor"],keys:["last_bill_avg_daily_usage"],platforms:M3},smart:{domains:["binary_sensor"],keys:["has_smart_meter"],platforms:M3},bill_amount:{domains:["sensor"],keys:["current_bill_amount"],platforms:M3},next_read:{domains:["sensor"],keys:["next_reading_date"],platforms:M3},reading:{domains:["sensor"],filter:Co},flow:{domains:["sensor"],filter:Co},burner:{domains:["binary_sensor"],keys:["burner"],platforms:r4},modulation:{domains:["sensor"],keys:["burner_modulation"],platforms:r4},dhw_charging:{domains:["binary_sensor"],keys:["domestic_hot_water_charging"],platforms:r4},gas_total_today:{domains:["sensor"],keys:["gas_consumption_total_today"],platforms:r4},gas_heating_today:{domains:["sensor"],keys:["gas_summary_consumption_heating_currentday","gas_consumption_heating_today"],platforms:r4},gas_dhw_today:{domains:["sensor"],keys:["hotwater_gas_summary_consumption_heating_currentday","hotwater_gas_consumption_today"],platforms:r4}};this.statsKey="";this.statsAt=0;this.halfDeg=0;this.twoDeg=0;this.baseAt=0;this.replayDue=!1;this.replayedOnce=!1;this.replayLabel=""}static getConfigElement(){return document.createElement("ac250-gas-meter-card-editor")}static getStubConfig(e){return e?.entities&&(e4(e,"gas").length||oo(e).length)?{}:{demo:!0}}getCardSize(){return 8}demoFixture(){return d6("gas")}hasPower(){return!1}defaultDevice(e){return e4(e,"gas")[0]}extraCandidates(e){let t=[],r=this.deviceId?n6(e,this.deviceId):void 0;r&&t.push(...G2(e,r));let o=this._config?.boiler??oo(e)[0];return o&&o!==this.deviceId&&t.push(...G2(e,o)),t}isFound(){return!!(this.eid("usage_bill")||this.eid("reading")||this.eid("burner")||this.todayEntities().length||this.days)}extraWatched(){return this._config?.burners??[]}factor(){return this._config?.therm_factor??1.037}toTherms(e,t){let r=String(t??"").toLowerCase();return r.includes("kwh")?e/zL:r.includes("m\xB3")||r.includes("m3")?e*io/100*this.factor():r.includes("ccf")?e*this.factor():r.includes("ft")?e/100*this.factor():e}todayEntities(){let e=this.ent("gas_total_today");return e?[e]:[this.ent("gas_heating_today"),this.ent("gas_dhw_today")].filter(t=>!!t)}boilerToday(){let e=this.todayEntities().filter(o=>Number.isFinite(parseFloat(o.state)));if(!e.length)return;let t=String(e[0].attributes.unit_of_measurement??"m\xB3"),r=e.reduce((o,a)=>o+parseFloat(a.state),0);return{therms:e.reduce((o,a)=>o+this.toTherms(parseFloat(a.state),a.attributes.unit_of_measurement),0),native:r,unit:t}}cubicFeet(){let e=this.ent("reading"),t=this._config?.reading_offset??0;if(e){let V=parseFloat(e.state);return Number.isFinite(V)?(this.toTherms(V,e.attributes.unit_of_measurement)/this.factor()+t)*100:void 0}let r=this.liveDays(),o=r.map(V=>({day:V.day,value:V.value/this.factor()})),a;if(this.ngTherms!==void 0){let V=r.filter(n=>this.ngLastDay&&n.day>this.ngLastDay&&n.source==="vicare").reduce((n,L)=>n+L.value,0);a=(this.ngTherms+V)/this.factor()}let H=d7(a,o,this._config?.meter_reading,this._config?.meter_reading_date,t);return H===void 0?void 0:H*100}burning(){let e=this.h;return e?(this._config?.burners??[]).map(t=>e.states[t]).filter(t=>{if(!t)return!1;let r=t.entity_id.split(".")[0];return r==="climate"?["heating","preheating"].includes(String(t.attributes.hvac_action)):r==="water_heater"?/heat/.test(String(t.attributes.current_operation??t.state)):t.state==="on"||t.state==="heating"}):[]}flow(){let e=this.ent("flow");if(e){let r=parseFloat(e.state);if(Number.isFinite(r)){let o=String(e.attributes.unit_of_measurement??"").toLowerCase();return{cfh:o.includes("m\xB3")||o.includes("m3")?r*io:r,source:"sensor"}}}if(this.ent("burner")){let r=this.isTrue("burner"),o=this.num("modulation"),a=(this._config?.boiler_input??12e4)/(this.factor()*1e3);return{cfh:r?a*(o!==void 0?Math.max(o,8)/100:.6):0,source:"boiler",modulation:r?o:0}}if(this._config?.burners?.length)return{cfh:this.burning().length*(this._config.burner_cfh??60),source:"burner"};let t=this.lastCompleteDay()?.value??this.averageDay();return t?{cfh:t/this.factor()*100/24,source:"average"}:{cfh:0,source:"none"}}lastCompleteDay(){let e=new Date().toDateString();return(this.days??[]).filter(t=>(t.source==="ng"||t.source==="vicare")&&t.day.toDateString()!==e).at(-1)}standardMeter(){return this.st("smart")==="off"||!!this.bills&&!this.days?.some(e=>e.source==="ng")}averageDay(){let e=this.num("avg_daily");if(e!==void 0&&e>0)return this.toTherms(e,this.attr("avg_daily","unit_of_measurement"));let t=this.bills?.at(-1);return t&&t.days?t.value/t.days:void 0}money(e){if(e===void 0)return"\u2014";try{return new Intl.NumberFormat(this.h?.locale?.language,{style:"currency",currency:this.h?.config.currency??"USD"}).format(e)}catch{return`$${e.toFixed(2)}`}}willUpdate(e){super.willUpdate(e),this.maybeFetch()}async maybeFetch(){let e=this.h;if(!e)return;let t=this.deviceId?V6(e,this.deviceId):void 0,r=t?[V3(t,"gas_hourly_usage"),V3(t,"gas_billed_usage")]:[],o=this.todayEntities().map(n=>n.entity_id);if(!r.length&&!o.length)return;let a=l7(this._config?.meter_reading_date),H=Math.min(400,Math.max(this._config?.history_days??14,a?a6(a)+2:0,3,this.st("smart")==="off"?70:0)),V=`${r.join()}|${o.join()}|${H}`;if(!(V===this.statsKey&&Date.now()-this.statsAt<900*1e3)){this.statsKey=V,this.statsAt=Date.now();try{let n=await K2(e,[...r,...o],_2(H),"day",["change","sum"]);if(V!==this.statsKey)return;let L=e.config.time_zone,s=r.length?n[r[0]]??[]:[],l=s.length?s:r.length?n[r[1]]??[]:[],d=s.length?"ng":"bill";if(!s.length&&r.length){let h=await K2(e,[r[1]],_2(399),"day",["change"]);if(V!==this.statsKey)return;let u=o6(h[r[1]]??[],L);this.bills=u.length?u:void 0}else this.bills=void 0;let p=Y3([l],H,L),c=new Set(l.map(h=>h0(h.start,L).toDateString())),f=o.map(h=>{let u=e.states[h]?.attributes.unit_of_measurement;return Y3([n[h]??[]],H,L).map(A=>({day:A.day,value:this.toTherms(A.value,u)}))}),v=new Set(o.flatMap(h=>(n[h]??[]).map(u=>h0(u.start,L).toDateString())));this.days=p.map((h,u)=>{let A=h.day.toDateString();return c.has(A)?{day:h.day,value:h.value,source:d}:v.has(A)?{day:h.day,value:f.reduce((y,Z)=>y+Z[u].value,0),source:"vicare"}:{day:h.day,value:0,source:"none"}}),this.ngTherms=M7(l);let m=l.at(-1);this.ngLastDay=m?h0(m.start,L):void 0,this.requestUpdate()}catch(n){console.debug("[animated-appliances] gas statistics unavailable",n)}}}liveDays(){let e=[...this.days??[]],t=this.boilerToday(),r=new Date().toDateString(),o=e.findIndex(a=>a.day.toDateString()===r);return t&&o>=0&&e[o].source!=="ng"&&(e[o]={...e[o],value:t.therms,source:"vicare"}),e}isOn(){let e=this.flow();return e.cfh>0&&e.source!=="average"}statusText(){let e=this.flow();if(e.source==="boiler")return e.cfh?`${this.isTrue("dhw_charging")?"Heating water":"Heating"} \xB7 burner ${e.modulation!==void 0?`${this.fmt(e.modulation)}%`:"on"}`:"Boiler idle";if(e.source==="burner"||e.source==="sensor")return e.cfh>0?`Gas flowing \xB7 ~${this.fmt(e.cfh)} ft\xB3/h`:"No burners running";let t=this.lastCompleteDay();return t?`${this.fmt(t.value,1)} thm on ${t.day.toLocaleDateString(void 0,{weekday:"long"})}`:this.standardMeter()?L6(this.st("next_read")):this.ent("usage_bill")?"Billing data from National Grid":"Waiting for data"}stats(){let e=[],t=this.num("rate"),r=this.boilerToday();if(r){let a=/kwh/i.test(r.unit)?"kWh":"m\xB3";e.push({key:"today",icon:U5,label:"Today",value:this.fmt(r.therms,2),unit:"thm",sub:`${this.fmt(r.native,1)} ${a}${t!==void 0?` \xB7 \u2248 ${this.money(r.therms*t)}`:""}`,entity:this.todayEntities()[0]?.entity_id})}else{let a=this.lastCompleteDay(),H=a?void 0:this.averageDay();a?e.push({key:"day",icon:U5,label:a.day.toLocaleDateString(void 0,{weekday:"short"}),value:this.fmt(a.value,1),unit:"thm",sub:t!==void 0?`\u2248 ${this.money(a.value*t)}`:void 0}):H!==void 0&&e.push({key:"day",icon:U5,label:"Average day",value:this.fmt(H,1),unit:"thm",sub:t!==void 0?`\u2248 ${this.money(H*t)} \xB7 last bill`:"Last bill",entity:this.eid("avg_daily")})}this.ent("usage_bill")&&e.push({key:"bill",icon:j4,label:"Last bill",value:this.fmt(this.num("usage_bill")),unit:"thm",sub:this.ent("cost_bill")?this.money(this.num("cost_bill")):void 0,entity:this.eid("usage_bill")}),t!==void 0&&e.push({key:"rate",icon:Q4,label:"Rate",value:this.money(t),unit:"/thm",entity:this.eid("rate")});let o=this.cubicFeet();return o!==void 0&&e.push({key:"reg",icon:ie,label:"Register",value:String(Math.floor(o/100)).padStart(4,"0"),unit:"CCF",sub:this._config?.meter_reading?"Calibrated to your meter":"Set your reading to match"}),e}view(){let e=this.deviceId?this.h?.devices?.[this.deviceId]?.serial_number:void 0;return{cubicFeet:this.cubicFeet(),ert:this._config?.ert??!1,serial:(e??"00000000").replace(/\s/g,"").slice(-8),dark:this.dark}}renderStage(){return ro(this.view(),this.uid)}renderOverlay(){let e=this.replay;return x`${this.renderHero()}
      <div class="replay-note ${e?"on":""}" aria-hidden="true">${this.replayLabel?`Dials replaying ${this.replayLabel}`:b}</div>`}renderHero(){let e=this.flow(),t=e.source!=="average"&&e.source!=="none",r=this.boilerToday();return e.source==="boiler"?x`<div class="hero right" style="top:24%;max-width:36%">
        ${e.cfh>0?x`<div class="big"><span class="flame"></span>${e.modulation!==void 0?x`${this.fmt(e.modulation)}<span class="u">%</span>`:"On"}</div>
              <div class="cap">${this.isTrue("dhw_charging")?"Burner \xB7 hot water":"Burner firing"}</div>
              <div class="cap2">≈ ${this.fmt(e.cfh)} ft³/h</div>`:r?x`<div class="big">${this.fmt(r.therms,2)}<span class="u">thm</span></div>
                <div class="cap">Today · burner idle</div>
                <div class="cap2">${this.fmt(r.native,1)} ${/kwh/i.test(r.unit)?"kWh":"m\xB3"} measured by the boiler</div>`:this.restingReadout("burner idle")}
      </div>`:x`<div class="hero right" style="top:26%;max-width:36%">
      ${t?x`<div class="big">${e.cfh>0?x`<span class="flame"></span>`:b}${this.fmt(e.cfh)}<span class="u">ft³/h</span></div>
            <div class="cap">${e.cfh>0?"Gas flowing":"Burners idle"}</div>
            ${this.burning().length?x`<div class="cap2">${this.burning().map(o=>o.attributes.friendly_name??o.entity_id).join(", ")}</div>`:b}`:this.restingReadout()}
    </div>`}restingReadout(e){let t=this.lastCompleteDay(),r=t?void 0:this.averageDay(),o=t?.value??r;if(o===void 0)return x`<div class="big">—</div><div class="cap">${e?`No data \xB7 ${e}`:"Waiting for data"}</div>`;let a=t?t.day.toLocaleDateString(void 0,{weekday:"long"}):"Average day",H=o/this.factor()*100/24;return x`<div class="big">${this.fmt(o,1)}<span class="u">thm</span></div>
      <div class="cap">${e?`${a} \xB7 ${e}`:a}</div>
      <div class="cap2">${t?"":"Last bill \xB7 "}≈ ${this.fmt(H)} ft³/h average</div>`}connectedCallback(){super.connectedCallback(),this.replayTimer=setInterval(()=>{this._visible&&this.animationsEnabled&&this.dialMode()==="replay"&&!this.replay&&(this.replayDue=!0,this.bump())},DL)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.replayTimer)}dialMode(){return this._config?.dial_animation==="live"?"live":"replay"}replayAmount(){let e=new Date().toDateString(),t=this.boilerToday()?.therms??this.liveDays().find(H=>H.day.toDateString()===e)?.value,r=H=>H/this.factor()*100;if(t!==void 0&&r(t)>=3)return{cf:r(t),label:"today"};let o=this.lastCompleteDay();if(o&&r(o.value)>=3)return{cf:r(o.value),label:o.day.toLocaleDateString(void 0,{weekday:"long"})};let a=o?void 0:this.averageDay();if(a!==void 0&&r(a)>=3)return{cf:r(a),label:"an average day"}}target(e){let t=this.cubicFeet();if(t===void 0)return;t!==this.base&&(this.base=t,this.baseAt=e);let r=this.flow(),o=r.source==="boiler"||r.source==="sensor"||r.source==="burner";return t+(o?r.cfh*Math.max(0,e-this.baseAt)/36e5:0)}advance(e,t){let r=this.target(e);if(r===void 0)return;if(this.shown===void 0){this.shown=r;return}let o=r-this.shown;Math.abs(o)>50?(this.shown=r,this.replay&&(this.replay.from+=o)):o>0&&(this.shown+=o*(1-Math.exp(-t*1.5)))}startReplay(e,t){let r=this.replayAmount();if(this.shown===void 0||!r)return;let o=Math.min(9e3,Math.max(4500,3500+r.cf/1e3*7e3));this.replay={t0:e,from:this.shown-r.cf,dur:o,fade:t},this.replayLabel=`${r.label}\u2019s ${this.fmt(r.cf/100,1)} CCF`.replace(/ /g,"\xA0"),this.bump()}dialFrame(e){let t=this.shown;if(t===void 0)return;let r=this.replay;if(!r)return{cf:t,alpha:1};let o=e-r.t0;if(r.fade){if(o<t4)return{cf:t,alpha:1-o/t4};if(o-=t4,o<t4)return{cf:r.from,alpha:o/t4};o-=t4}if(o>=r.dur)return this.replay=void 0,this.bump(),{cf:t,alpha:1};let a=.5-.5*Math.cos(Math.PI*o/r.dur);return{cf:r.from+(t-r.from)*a,alpha:1}}wantsAnimation(){return this.flow().cfh>0||this.replay||this.replayDue?!0:this.shown!==void 0&&this.base!==void 0&&this.base-this.shown>.05}onFrame(e,t){let r=this.flow().cfh/3600;this.halfDeg=(this.halfDeg+r/.5*360*e)%360,this.twoDeg=(this.twoDeg+r/2*360*e)%360,Qe(this.renderRoot,this.halfDeg,this.twoDeg),this.advance(t,e),this.replayDue&&(this.replayDue=!1,this.startReplay(t,!0));let o=this.dialFrame(t);o&&je(this.renderRoot,o.cf,o.alpha)}updated(e){let t=performance.now();this.advance(t,0),!this.replayedOnce&&this.shown!==void 0&&this._visible&&this.animationsEnabled&&this.dialMode()==="replay"&&(this.replayedOnce=!0,this.startReplay(t,!1)),super.updated(e),Qe(this.renderRoot,this.halfDeg,this.twoDeg);let r=this.animationsEnabled?this.dialFrame(t):void 0;r&&je(this.renderRoot,r.cf,r.alpha)}renderControls(){let e=this._config?.history_days??14;if(!e)return b;if(this.bills&&this.standardMeter())return i6(this.bills,"thm");let t=this.liveDays().slice(-e);if(!t.some(n=>n.source!=="none"))return b;let r=new Date().toDateString(),o=t.some(n=>n.source==="vicare"),a=t.some(n=>n.source==="ng"),H=t.map(n=>({label:n.day.toLocaleDateString(void 0,{weekday:"narrow"}),value:n.value,partial:n.source!=="ng",highlight:n.day.toDateString()===r,title:n.source==="none"?`${n.day.toLocaleDateString(void 0,{month:"short",day:"numeric"})}: not reported yet`:`${n.day.toLocaleDateString(void 0,{weekday:"short",month:"short",day:"numeric"})}: ${n.value.toFixed(2)} thm${n.source==="vicare"?" (boiler)":n.source==="bill"?" (the bill, spread over its days)":""}`}));return x`<div>
      <div class="section-title"><span>Last ${e} days</span><span class="aside">${a&&o?"therms \xB7 lighter = boiler":a?"therms \xB7 ~1 day behind":"therms \xB7 boiler"}</span></div>
      ${o3(H,"thm",2)}
    </div>`}};v7.styles=[u1,b1,Q3,G`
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
    `];function oo(i){let C=new Set;for(let e of Object.values(i.entities??{}))e.platform==="vicare"&&e.device_id&&(e.translation_key==="burner"||/gas_consumption/.test(e.translation_key??""))&&C.add(e.device_id);return[...C]}var ao={w:1920,h:1280},Ye={x:85,y:75.5,w:1749.5},I1=[600,396],o5=300,x0=30,C4=570,t0=26,i4=335.6,g0={x:33.6,y:29.1,w:532.8,h:300.3},Xe=g0.y+g0.h/2,Ho={55:1224.3,65:1444.3},l3="'Samsung Sharp Sans', 'SamsungOne', 'Helvetica Neue', Helvetica, Arial, sans-serif",IL=[[.22,.62,.55,.62,"a","b1"],[.62,.32,.5,.58,"b","b2"],[.82,.78,.42,.5,"c","b3"],[.42,.18,.36,.4,"d","b4"],[.6,.72,.3,.36,"e","b5"]];function Vo(i){let{x:C,y:e,w:t,h:r}=g0;return IL.map(([o,a,H,V,n,L])=>g`<ellipse class=${`blob ${L}`} cx=${C+t*o} cy=${e+r*a} rx=${t*H} ry=${r*V}
      fill=${`url(#${i}-${n})`} style="mix-blend-mode:screen" />`)}function NL(i){let{x:C,y:e,w:t,h:r}=g0;return g`<g class="aurora">
    <rect x=${C} y=${e} width=${t} height=${r} fill="#06121f" />
    ${Vo(i)}
    <path class="ribbon" d=${`M${C-20} ${e+r*.78} C${C+t*.25} ${e+r*.45} ${C+t*.55} ${e+r*1} ${C+t+20} ${e+r*.42}`}
      fill="none" stroke="#e8fbff" stroke-opacity="0.55" stroke-width="1.4" />
    <path class="ribbon r2" d=${`M${C-20} ${e+r*.66} C${C+t*.3} ${e+r*.35} ${C+t*.6} ${e+r*.92} ${C+t+20} ${e+r*.3}`}
      fill="none" stroke="#bff6ff" stroke-opacity="0.35" stroke-width="0.9" />
  </g>`}function WL(i,C){let e=o=>`url(#${C}-${o})`,t=i.on?i.dark?.62:.3:0,r=i.scene.kind==="app"?g`<rect width=${I1[0]} height=${I1[1]} fill=${e("wall")} />`:g`<g transform=${`translate(${o5} ${Xe}) scale(1.14 1.24) translate(${-o5} ${-Xe})`}>${Vo(C)}</g>`;return g`<g mask=${e("fade-x")}><g mask=${e("fade-y")}>
    <g class="wall-glow" opacity=${t} style="transition: opacity 1.2s ease">${r}</g>
  </g></g>`}function GL(i,C){let{x:e,y:t,w:r,h:o}=g0;return g`<g>
    <rect x=${e} y=${t} width=${r} height=${o} fill=${`url(#${C}-appbg)`} />
    <rect x=${e} y=${t} width=${r} height=${o} fill=${`url(#${C}-vignette)`} />
    ${i.image?g`<image href=${i.image} x=${e+r/2-70} y=${t+o/2-52} width="140" height="80" preserveAspectRatio="xMidYMid meet" />`:g`<text x=${e+r/2} y=${t+o/2+4} text-anchor="middle" font-family=${l3} font-weight="800" font-size="40"
          letter-spacing="1" fill=${i.accent}>${i.title??""}</text>`}
    ${i.subtitle?g`<text x=${e+r/2} y=${t+o/2+34} text-anchor="middle" font-family=${l3} font-size="13" fill="#fff" fill-opacity="0.75">${i.subtitle}</text>`:null}
  </g>`}function UL(i){if(i.kind!=="live"||!i.title)return null;let{x:C,y:e,h:t}=g0;return g`<g>
    <rect x=${C+24} y=${e+t-58} width=${Math.min(320,16+i.title.length*9.5)} height="38" rx="6" fill="#000" fill-opacity="0.55" />
    <text x=${C+38} y=${e+t-34} font-family=${l3} font-weight="700" font-size="15" fill="#fff">${i.title}</text>
    ${i.subtitle?g`<text x=${C+38} y=${e+t-22} font-family=${l3} font-size="9" fill="#fff" fill-opacity="0.75">${i.subtitle}</text>`:null}
  </g>`}function qL(i){if(!i.showVolume||i.volume===void 0)return null;let{x:C,y:e,w:t,h:r}=g0,o=Math.round(i.volume*100),a=150,H=C+t/2-110,V=e+r-46;return g`<g class="osd">
    <rect x=${H} y=${V} width="220" height="28" rx="14" fill="#16181c" fill-opacity="0.86" />
    <path d=${`M${H+14} ${V+11} h4 l5 -4 v14 l-5 -4 h-4 z`} fill="#fff" />
    ${i.muted?g`<path d=${`M${H+27} ${V+10} l7 8 m0 -8 l-7 8`} stroke="#fff" stroke-width="1.6" />`:g`<path d=${`M${H+27} ${V+10} q3 4 0 8`} fill="none" stroke="#fff" stroke-width="1.4" />`}
    <rect x=${H+42} y=${V+12.5} width=${a} height="3" rx="1.5" fill="#fff" fill-opacity="0.25" />
    <rect x=${H+42} y=${V+12.5} width=${a*o/100} height="3" rx="1.5" fill="#fff" />
    <text x=${H+204} y=${V+18} text-anchor="end" font-family=${l3} font-size="11" font-weight="700" fill="#fff">${i.muted?"0":o}</text>
  </g>`}function KL(i,C){let e=o=>`url(#${C}-${o})`,t="M-75.3 12 H75.3 V17 L81.1 33.2 Q81.6 34.8 80 34.8 H-80 Q-81.6 34.8 -81.1 33.2 L-75.3 17 Z",r="M-75.2 0 H75.2 V12.7 L48 15.6 H-48 L-75.2 12.7 Z";return g`<g transform=${`translate(${o5} ${i4}) scale(${i})`}>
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
  </g>`}function jL(i,C){let e=4.06*i,t=t0-4.85*i;return g`<g>
    <rect x=${o5-2.98*i} y=${t} width=${5.96*i} height=${t0-t+.4} fill="#121315" />
    <circle cx=${o5} cy=${t} r=${e} fill=${`url(#${C}-cam)`} stroke="#3b3d42" stroke-width=${.22*i} />
    <circle cx=${o5} cy=${t-.2*i} r=${2.45*i} fill="#17181b" stroke="#4a4d53" stroke-width=${.3*i} />
    <circle cx=${o5} cy=${t-.2*i} r=${1.5*i} fill="#0b0b0d" />
    <circle cx=${o5} cy=${t-.2*i} r=${.95*i} fill=${`url(#${C}-lens)`} />
    <circle cx=${o5-.32*i} cy=${t-.55*i} r=${.26*i} fill="#fff" fill-opacity="0.55" />
    <circle cx=${o5} cy=${t+3.05*i} r=${.34*i} fill="#2a2c30" />
  </g>`}function QL(i,C){let e=11.3*i,t=C4-41.9*i-e;return g`<g>
    <rect x=${t} y=${i4-.8} width=${e} height=${.8+1.25*i} rx=${.75*i} fill=${`url(#${C}-badge)`} />
    <text x=${t+e/2} y=${i4+.85*i} text-anchor="middle" font-family=${l3} font-weight="800" font-size=${1.05*i}
      letter-spacing=${.08*i} fill="#17181b">SAMSUNG</text>
  </g>`}function no(i,C){let e=l=>`${C}-${l}`,t=l=>`url(#${e(l)})`,r=i.scene,{x:o,y:a,w:H,h:V}=g0,n=Ho[55]/Ho[i.size],L=(C4-x0)/Ye.w,s=i.trace?`${x0-Ye.x*L} ${t0-Ye.y*L} ${ao.w*L} ${ao.h*L}`:`0 0 ${I1[0]} ${I1[1]}`;return x`<svg viewBox=${s} preserveAspectRatio="xMidYMid meet" role="img"
    class=${i.on?"tv-on":"tv-off"} aria-label="Samsung S95B OLED TV">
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
        <stop offset="0" stop-color="#000" stop-opacity=${i.dark?.7:.35} /><stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
      <!-- the wall glow fades out before the edge of the drawing -->
      <linearGradient id=${e("fx")} x1="0" x2=${I1[0]} gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#000" /><stop offset=${x0/I1[0]} stop-color="#fff" />
        <stop offset=${C4/I1[0]} stop-color="#fff" /><stop offset="1" stop-color="#000" />
      </linearGradient>
      <linearGradient id=${e("fy")} x1="0" x2="0" y1="0" y2=${I1[1]} gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#000" /><stop offset=${t0/I1[1]} stop-color="#fff" />
        <stop offset=${i4/I1[1]} stop-color="#fff" /><stop offset="1" stop-color="#000" />
      </linearGradient>
      <mask id=${e("fade-x")} maskUnits="userSpaceOnUse" x="0" y="0" width=${I1[0]} height=${I1[1]}>
        <rect width=${I1[0]} height=${I1[1]} fill=${t("fx")} />
      </mask>
      <mask id=${e("fade-y")} maskUnits="userSpaceOnUse" x="0" y="0" width=${I1[0]} height=${I1[1]}>
        <rect width=${I1[0]} height=${I1[1]} fill=${t("fy")} />
      </mask>
      <clipPath id=${e("screen")}><rect x=${o} y=${a} width=${H} height=${V} /></clipPath>
    </defs>

    ${i.trace?null:WL(i,C)}
    ${KL(n,C)}

    <!-- panel: black bezel inside a thin silver edge, with a deeper bottom strip -->
    <rect x=${x0} y=${t0} width=${C4-x0} height=${i4-t0} rx="1.4" fill="#0b0b0d" />
    <path d=${`M${o} ${a+V+1.7} H${o+H}`} stroke="#1f1f22" stroke-width="0.45" />
    <rect x=${x0+.45} y=${t0+.45} width=${C4-x0-.9} height=${i4-t0-.9} rx="1.1" fill="none" stroke=${t("edge")}
      stroke-width="0.9" opacity=${i.dark?.75:1} />
    <path d=${`M${x0+3} ${t0+.4} H${C4-3}`} stroke="#fff" stroke-opacity=${i.dark?.18:.45} stroke-width="0.5" />
    ${QL(n,C)}
    ${i.camera?jL(n,C):null}

    <g clip-path=${t("screen")}>
      <rect x=${o} y=${a} width=${H} height=${V} fill=${t("offscreen")} />
      <g class=${`content ${i.on?"is-on":"is-off"} ${i.booting?"booting":""}`}>
        ${r.kind==="app"?GL(r,C):NL(C)}
        ${UL(r)}
        ${i.banner?g`<g class="banner">
              <rect x=${o+22} y=${a+20} width=${Math.max(90,24+i.banner.length*8)} height="30" rx="15" fill="#16181c" fill-opacity="0.82" />
              <text x=${o+37} y=${a+39.5} font-family=${l3} font-weight="700" font-size="13" fill="#fff">${i.banner}</text>
            </g>`:null}
        ${qL(i)}
      </g>
      <!-- glossy anti-glare film catching the room light -->
      <rect x=${o} y=${a} width=${H} height=${V} fill=${t("glass")} opacity=${i.on?.35:1} />
    </g>
  </svg>`}var Lo=`
  .content { transition: opacity .45s ease; transform-origin: ${o5}px ${Xe}px; }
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
`;var so=[{name:"Netflix",ids:["11101200001","3201907018807","RN1MCdNq8t.Netflix","org.tizen.netflix-app"],bg:["#0a0a0a","#1c0507"],accent:"#e50914",glow:["#b0060f","#40080b"]},{name:"YouTube",ids:["111299001912","9Ur5IzDKqV.TizenYouTube"],bg:["#0f0f0f","#1b1b1b"],accent:"#ff3d3d",glow:["#c4161c","#3a0f10"]},{name:"Prime Video",ids:["3201512006785","3201910019365","org.tizen.ignition","evKhCgZelL.AmazonIgnitionLauncher2"],bg:["#0f171e","#13324a"],accent:"#1aa9e8",glow:["#1679b0","#0c2738"]},{name:"Disney+",ids:["3201901017640","3202009021709","3202204027038","MCmYXNxgcu.DisneyPlus"],bg:["#0a1440","#1d3e8f"],accent:"#ffffff",glow:["#2a55c9","#0d1b52"]},{name:"Paramount+",ids:["3201710014981","3202110025305","rJyOSqC6Up.PPlusIntl"],bg:["#0047d6","#00185a"],accent:"#ffffff",glow:["#0b5cff","#001b63"]},{name:"Spotify",ids:["3201606009684","rJeHak5zRg.Spotify"],bg:["#121212","#0d2b18"],accent:"#1ed760",glow:["#139c45","#0b2a16"]},{name:"Plex",ids:["3201512006963","kIciSQlYEM.plex"],bg:["#1f1f1f","#2b2210"],accent:"#e5a00d",glow:["#b67b06","#2e2208"]},{name:"Apple TV",ids:["3201807016597"],bg:["#000000","#1a1a1a"],accent:"#f5f5f7",glow:["#8f9399","#1d1e20"]},{name:"Max",ids:["3202301029760","3201601007230","gDhibXvFya.HBOGO"],bg:["#00169e","#000000"],accent:"#ffffff",glow:["#1b3dff","#020a3d"]},{name:"Hulu",ids:["3201601007625"],bg:["#0b0c0f","#0c2a1b"],accent:"#1ce783",glow:["#13a35d","#0a2617"]},{name:"YouTube TV",ids:["3201707014489"],bg:["#0f0f0f","#1d1d1d"],accent:"#ff3d3d",glow:["#c4161c","#3a0f10"]},{name:"Peacock",ids:["3202006020991"],bg:["#000000","#151515"],accent:"#ffffff",glow:["#5b4bff","#1a1a1a"]},{name:"Tubi",ids:["3201504001965"],bg:["#1c0a3d","#3c0d6e"],accent:"#fff23c",glow:["#6d1bd1","#22083f"]},{name:"Pluto TV",ids:["3201808016802"],bg:["#000000","#1f1f1f"],accent:"#fff200",glow:["#5a5a5a","#141414"]},{name:"Twitch",ids:["3202203026841"],bg:["#18081f","#3a1a6b"],accent:"#a970ff",glow:["#6d35d6","#1f0d36"]},{name:"Apple Music",ids:["3201908019041"],bg:["#1a0b10","#4a0f20"],accent:"#ff4e6b",glow:["#c4223e","#2e0a13"]},{name:"Xbox",ids:["3202203026799"],bg:["#0b0b0b","#0f3d10"],accent:"#7fd53b",glow:["#2e8b1e","#0c240c"]},{name:"DAZN",ids:["3201806016390","yu1NM3vHsU.DAZN"],bg:["#0c0c0c","#1f1f1f"],accent:"#f8fc00",glow:["#6b6d00","#161600"]},{name:"Internet",ids:["org.tizen.browser","3201907018784","3202010022079"],bg:["#16202e","#0f1520"],accent:"#5aa9ff",glow:["#2f6db6","#0e1724"]},{name:"TuneIn",ids:["121299000101","tisT7SVUug.tunein"],bg:["#0f2b33","#0a161a"],accent:"#14d8cc",glow:["#0f9b92","#082221"]},{name:"Deezer",ids:["3201608010191","cexr1qp97S.Deezer"],bg:["#120f1f","#2a1b46"],accent:"#a238ff",glow:["#6d25c9","#1b1030"]},{name:"Facebook Watch",ids:["11091000000","4ovn894vo9.Facebook"],bg:["#0b1a36","#16305f"],accent:"#4f8cff",glow:["#2a5bd1","#0c1a38"]}],Mo=new Map,b0=new Map;for(let i of so){for(let C of i.ids)Mo.set(C.toLowerCase(),i);b0.set(i.name.toLowerCase(),i)}b0.set("hbo max",b0.get("max"));b0.set("amazon prime video",b0.get("prime video"));b0.set("disney plus",b0.get("disney+"));function B2(i){if(!i)return;let C=String(i).toLowerCase().trim();return Mo.get(C)??b0.get(C)??so.find(e=>C.includes(e.name.toLowerCase())||e.ids.some(t=>C.includes(t.toLowerCase())))}function m6(i){if(!i)return;let C=/^hdmi\s*(\d)$/i.exec(i.replace(/[_-]/g,""));return C?`HDMI ${C[1]}`:/^(digital_?tv|dtv|tv|live ?tv)$/i.test(i)?"Live TV":/^usb$/i.test(i)?"USB":i}function lo(){let i="media_player.bedroom_tv",C=["TV","HDMI 1","HDMI 2","Netflix","YouTube","Prime Video","Disney+","Plex","Spotify"];return{platform:"samsungtv_smart",device:Y("demo_s95b","Samsung Electronics","QN55S95BAFXZA ([TV] Samsung S95BA 55 TV)","Bedroom TV",{sw_version:"Tizen",identifiers:[["samsungtv_smart","demo-uuid"]]}),entities:[{entity_id:i,state:"on",attributes:{friendly_name:"Bedroom TV",device_class:"tv",supported_features:221117,source_list:C,source:"Netflix",app_id:"3201907018807",media_title:"Netflix",media_content_type:"app",volume_level:.18,is_volume_muted:!1,sound_mode:"Standard",sound_mode_list:["Standard","Optimized","Amplify","Adaptive Sound"],picture_mode:"Movie",picture_mode_list:["Dynamic","Standard","Movie","FILMMAKER MODE"]}},{entity_id:"remote.bedroom_tv",state:"unknown",attributes:{friendly_name:"Bedroom TV"}}],service(e,t,r,o){let a=e.get(i);if(!a)return!0;if(t==="media_player")if(r==="turn_on")e.set(i,"on");else if(r==="turn_off")e.set(i,"off");else if(r==="select_source"||r==="play_media"&&o.media_content_type==="app"){let H=String(o.source??B2(o.media_content_id)?.name??o.media_content_id),V=B2(H);e.set(i,"on",{source:H,app_id:V?V.ids[0]:"TV/HDMI",media_title:V?V.name:H,media_content_type:V?"app":"video"})}else r==="volume_set"?e.set(i,void 0,{volume_level:Number(o.volume_level),is_volume_muted:!1}):r==="volume_up"?e.set(i,void 0,{volume_level:Math.min(1,Number(a.attributes.volume_level??0)+.01)}):r==="volume_down"?e.set(i,void 0,{volume_level:Math.max(0,Number(a.attributes.volume_level??0)-.01)}):r==="volume_mute"?e.set(i,void 0,{is_volume_muted:!!o.is_volume_muted}):r==="media_play_pause"?e.set(i,a.state==="playing"?"paused":"playing"):r==="select_sound_mode"&&e.set(i,void 0,{sound_mode:o.sound_mode});return t==="samsungtv_smart"&&r==="select_picture_mode"&&e.set(i,void 0,{picture_mode:o.picture_mode}),!0}}}var po=["samsungtv","samsungtv_smart","smartthings"],f2={PAUSE:1,VOLUME_SET:4,VOLUME_MUTE:8,PREVIOUS:16,NEXT:32,TURN_ON:128,VOLUME_STEP:1024,SELECT_SOURCE:2048,PLAY:16384,SELECT_SOUND_MODE:65536},YL=[{name:"Netflix",id:"3201907018807"},{name:"YouTube",id:"111299001912"},{name:"Prime Video",id:"3201910019365"},{name:"Disney+",id:"3201901017640"},{name:"Max",id:"3202301029760"},{name:"Hulu",id:"3201601007625"},{name:"Apple TV",id:"3201807016597"},{name:"Plex",id:"3201512006963"},{name:"Spotify",id:"3201606009684"}],Je={kind:"art",bg:["#06121f","#06121f"],accent:"#fff",glow:["#2fd4ff","#ff3d9e"]};function et(i){return String(i?.model_id||i?.model||"").split(" (")[0].trim().toUpperCase()}var x7=class extends M1{constructor(){super(...arguments);this.primaryRole="media";this.viewBox=I1;this.defaultName="Samsung S95B";this.roleSpecs={media:{domains:["media_player"],keys:["media_player"],anyOfDomain:!0,filter:e=>!this.deviceId||e.reg?.device_id===this.deviceId},remote:{domains:["remote"],anyOfDomain:!0,nearby:!0},picture_mode:{domains:["select"],keys:["picture_mode"],patterns:[/picture_mode$/]},channel:{domains:["sensor"],keys:["tv_channel"]},channel_name:{domains:["sensor"],keys:["tv_channel_name"]},st_media:{domains:["media_player"],platforms:["smartthings"],anyOfDomain:!0},power_sensor:{domains:["sensor"],deviceClasses:["power"],platforms:["smartthings"]}};this.showRemote=!1}static getConfigElement(){return document.createElement("samsung-s95b-card-editor")}static getStubConfig(e){return w1(e,po,t=>/s95b/.test(t.model)||/s95b/.test(t.modelId)||/s95b/.test(t.name))}getCardSize(){return 9}cardTitle(){let e=super.cardTitle();return this._config?.name?e:e.replace(/\s*\((?:[A-Z]{2}\d{2}[A-Z0-9]+)\)\s*$/,"")||e}demoFixture(){return lo()}extraCandidates(e){if(!this.deviceId)return[];let t=e.devices?.[this.deviceId],r=et(t),o=new Set((t?.connections??[]).filter(H=>H[0]==="mac").map(H=>H[1].toLowerCase())),a=new Set;for(let H of Object.values(e.entities??{})){if(!H.device_id||H.device_id===this.deviceId||!H.platform||!po.includes(H.platform))continue;let V=e.devices?.[H.device_id],n=(V?.connections??[]).filter(L=>L[0]==="mac").map(L=>L[1].toLowerCase());(r&&et(V)===r||n.some(L=>o.has(L)))&&a.add(H.device_id)}return[...a].flatMap(H=>G2(e,H))}media(){return this.ent("media")}features(){return Number(this.media()?.attributes.supported_features??0)}on(){return this.pending("power",this.isOn())}isOn(){let e=this.st("media");return!!e&&!["off","unavailable","unknown","standby"].includes(e)}platform(){let e=this.eid("media");return e?this.h?.entities?.[e]?.platform:void 0}source(){return this.pending("source",this.attr("media","source")??this.ent("st_media")?.attributes.source)}volume(){let e=this.pending("vol",this.num("media","volume_level")??this.ent("st_media")?.attributes.volume_level);return e==null?void 0:Number(e)}muted(){return!!this.pending("mute",this.attr("media","is_volume_muted"))}scene(){let e=this.media()?.attributes??{},t=this.st("channel"),r=this.st("channel_name"),o=B2(e.app_id&&e.app_id!=="TV/HDMI"?e.app_id:void 0)??B2(e.app_name)??B2(this.source())??B2(this.pending("launched",void 0));if(!o&&r&&!t&&(o=B2(r)),o){let a=e.media_title&&e.media_title!==o.name?e.media_title:void 0,H=e.entity_picture;return{kind:"app",title:o.name,subtitle:a,bg:o.bg,accent:o.accent,image:H,glow:o.glow}}return t&&t!=="unknown"?{...Je,kind:"live",title:`${t}${r&&r!=="unknown"?` \xB7 ${r}`:""}`,subtitle:e.media_title}:e.media_content_type==="channel"&&e.media_title?{...Je,kind:"live",title:e.media_title}:Je}willUpdate(e){super.willUpdate(e);let t=this.isOn();this.lastOn===!1&&t&&this.setPending("boot",!0,1200),this.lastOn=t;let r=this.attr("media","source");t&&r&&r!==this.lastSource&&(this.lastSource!==void 0&&this.setPending("banner",!0,3500),this.lastSource=r);let o=`${this.attr("media","volume_level")}|${this.attr("media","is_volume_muted")}`;this.lastVol!==void 0&&o!==this.lastVol&&t&&this.setPending("osd",!0,2500),this.lastVol=o}statusText(){let e=this.media();if(!e||e.state==="unavailable")return"Unavailable";if(!this.on())return"Off";let t=this.scene(),r=t.kind==="app"||t.kind==="live"?t.title:m6(this.source())??"On",o=e.state==="playing"?"Playing":e.state==="paused"?"Paused":void 0;return[r,o].filter(Boolean).join(" \xB7 ")}alerts(){return this.on()||this.canTurnOn()?[]:[{icon:Q1,tone:"info",text:'To power the TV on, add the Wake on LAN integration (the card then wakes the TV itself) or a "samsungtv.turn_on" automation. On the TV, enable Settings \u203A General \u203A Network \u203A Expert Settings \u203A Power On with Mobile.'}]}stats(){let e=this.num("power_sensor");return e!==void 0&&e>0?[{key:"p",label:"Power",value:this.fmt(e),unit:"W",entity:this.eid("power_sensor")}]:[]}view(){let e=this.on(),t=this.source(),r=this.pending("banner",!1),o=et(this.deviceId?this.h?.devices?.[this.deviceId]:void 0),a=this._config?.model??(/s95bd/i.test(o)?"S95BD":"S95BA"),V=Number(this._config?.size??/^[A-Z]{2}(55|65)S95B/.exec(o)?.[1])===55?55:65;return{on:e,booting:!!this.pending("boot",!1),scene:this.scene(),volume:this.volume(),muted:this.muted(),showVolume:!!this.pending("osd",!1),banner:r?m6(t):void 0,camera:this._config?.show_camera??a==="S95BD",size:V,dark:this.dark}}renderStage(){return no(this.view(),this.uid)}canTurnOn(){return(this.features()&f2.TURN_ON)===f2.TURN_ON||!!this.wolMac()}wolMac(){return this._config?.mac?this._config.mac:this.h?.services?.wake_on_lan?(this.deviceId?this.h?.devices?.[this.deviceId]:void 0)?.connections?.find(t=>t[0]==="mac")?.[1]:void 0}togglePower(){let e=this.eid("media");if(e){if(this.on()){this.setPending("power",!1,2e4),this.call("media_player","turn_off",{entity_id:e});return}if(this.setPending("power",!0,2e4),(this.features()&f2.TURN_ON)===f2.TURN_ON)this.call("media_player","turn_on",{entity_id:e});else{let t=this.wolMac();t?this.call("wake_on_lan","send_magic_packet",{mac:t}):this.clearPending("power")}}}send(e){let t=this.eid("remote"),r=this.eid("media");t?this.call("remote","send_command",{entity_id:t,command:e}):r&&this.platform()==="samsungtv_smart"&&this.call("media_player","play_media",{entity_id:r,media_content_type:"send_key",media_content_id:e})}canSendKeys(){return!!this.eid("remote")||this.platform()==="samsungtv_smart"}selectSource(e){let t=this.eid("media");t&&(this.setPending("source",e,15e3),this.setPending("banner",!0,3500),this.call("media_player","select_source",{entity_id:t,source:e}))}apps(){if(this._config?.apps)return this._config.apps;if(this.platform()!=="samsungtv")return[];let e=this.attr("media","source_list")??[];return YL.filter(t=>!e.some(r=>B2(r)?.name===t.name))}launchApp(e){let t=this.eid("media");t&&(this.setPending("source",e.name,15e3),this.setPending("launched",e.name,12e3),this.call("media_player","play_media",{entity_id:t,media_content_type:"app",media_content_id:e.id}))}setVolume(e){let t=this.eid("media");t&&(this.setPending("vol",e/100),this.setPending("osd",!0,2500),this.call("media_player","volume_set",{entity_id:t,volume_level:e/100}))}stepVolume(e){let t=this.eid("media");t&&(this.setPending("osd",!0,2500),this.call("media_player",e?"volume_up":"volume_down",{entity_id:t}))}toggleMute(){let e=this.eid("media");if(!e)return;let t=!this.muted();this.setPending("mute",t),this.setPending("osd",!0,2500),this.call("media_player","volume_mute",{entity_id:e,is_volume_muted:t})}transportPlayer(){let e=this.eid("media"),t=this.features();if(e&&(t&(f2.PAUSE|f2.PLAY))!==0)return{id:e,f:t};let r=this.ent("st_media"),o=Number(r?.attributes.supported_features??0);if(r&&(o&(f2.PAUSE|f2.PLAY))!==0)return{id:r.entity_id,f:o}}transport(e){let t=this.transportPlayer();if(t)this.call("media_player",e,{entity_id:t.id});else if(e==="media_play_pause"&&this.canSendKeys()){let r=!!this.pending("keyPaused",!1);this.send(r?"KEY_PLAY":"KEY_PAUSE"),this.setPending("keyPaused",!r,1800*1e3)}}setPictureMode(e){let t=this.eid("picture_mode"),r=this.eid("media");t?this.call("select","select_option",{entity_id:t,option:e}):r&&this.platform()==="samsungtv_smart"&&this.call("samsungtv_smart","select_picture_mode",{entity_id:r,picture_mode:e})}setSoundMode(e){let t=(this.attr("media","sound_mode_list")?this.eid("media"):this.eid("st_media"))??this.eid("media");t&&this.call("media_player","select_sound_mode",{entity_id:t,sound_mode:e})}renderControls(){let e=this.on(),t=this.media()?.attributes??{},r=this.features(),o=t.source_list??this.ent("st_media")?.attributes.source_list??[],a=this.source(),H=this.apps(),V=this.volume(),n=this.ent("picture_mode")?.attributes.options??t.picture_mode_list??[],L=this.st("picture_mode")??t.picture_mode,s=t.sound_mode_list??this.ent("st_media")?.attributes.sound_mode_list??[],l=t.sound_mode??this.ent("st_media")?.attributes.sound_mode,d=this.transportPlayer(),p=d?.f??0,c=!!d||this.canSendKeys(),f=d?this.h?.states[d.id]?.state:void 0,v=f==="playing"?U2:f==="paused"?q2:Le,m=f==="playing"?"Pause":f==="paused"?"Play":"Play / pause",h=u=>{let A=this.media();return A&&this.h?.formatEntityAttributeValue?.(A,"source",u)||m6(u)||u};return x`
      ${o.length||H.length?x`<div class="sources" role="listbox" aria-label="Inputs and apps">
            ${o.map(u=>{let A=B2(u),y=e&&a===u;return x`<button class="chip ${y?"on":""}" role="option" aria-selected=${y} @click=${()=>this.selectSource(u)}>
                ${A?x`<span class="app-dot" style="background:${A.accent==="#ffffff"?A.bg[1]:A.accent}"></span>`:z(/hdmi/i.test(u)?xe:/tv/i.test(u)?Ae:B9)}
                ${h(u)}
              </button>`})}
            ${H.map(u=>{let A=B2(u.id)??B2(u.name);return x`<button class="chip ${e&&a===u.name?"on":""}" @click=${()=>this.launchApp(u)}>
                ${A?x`<span class="app-dot" style="background:${A.accent==="#ffffff"?A.bg[1]:A.accent}"></span>`:z(B9)}
                ${u.name}
              </button>`})}
          </div>`:b}
      ${(r&f2.VOLUME_SET)===f2.VOLUME_SET&&V!==void 0?x`<div class="vol">
            <button class="round ${this.muted()?"on":""}" title="Mute" @click=${()=>this.toggleMute()} ?disabled=${!e}>
              ${z(this.muted()?u0:j5)}
            </button>
            <aa-slider
              label="Volume"
              .min=${0}
              .max=${100}
              .step=${1}
              .value=${Math.round(V*100)}
              ?disabled=${!e}
              @value-changing=${()=>this.setPending("osd",!0,2500)}
              @value-changed=${u=>this.setVolume(u.detail.value)}
            ></aa-slider>
          </div>`:(r&f2.VOLUME_STEP)===f2.VOLUME_STEP?x`<div class="vol steps">
              <button class="round ${this.muted()?"on":""}" title="Mute" @click=${()=>this.toggleMute()}>${z(this.muted()?u0:j5)}</button>
              <button class="round" title="Volume down" @click=${()=>this.stepVolume(!1)}>${z(ge)}</button>
              <button class="round" title="Volume up" @click=${()=>this.stepVolume(!0)}>${z(be)}</button>
            </div>`:b}
      ${c?x`<div class="transport" role="group" aria-label="Playback">
            ${(p&f2.PREVIOUS)===f2.PREVIOUS?x`<button class="round" title="Previous" aria-label="Previous" ?disabled=${!e} @click=${()=>this.transport("media_previous_track")}>${z(de)}</button>`:b}
            <button class="round" title=${m} aria-label=${m} ?disabled=${!e} @click=${()=>this.transport("media_play_pause")}>${z(v)}</button>
            ${(p&f2.NEXT)===f2.NEXT?x`<button class="round" title="Next" aria-label="Next" ?disabled=${!e} @click=${()=>this.transport("media_next_track")}>${z(le)}</button>`:b}
          </div>`:b}
      <div class="chips">
        ${this.canSendKeys()?x`<button class="chip ${this.showRemote?"on":""}" @click=${()=>{this.showRemote=!this.showRemote,this.requestUpdate()}}>${z(se)} Remote</button>`:b}
        ${n.length?x`<select class="chip" title="Picture mode" .value=${L??""} @change=${u=>this.setPictureMode(u.target.value)}>
              ${n.map(u=>x`<option value=${u} ?selected=${u===L}>Picture: ${u}</option>`)}
            </select>`:b}
        ${s.length?x`<select class="chip" title="Sound mode" .value=${l??""} @change=${u=>this.setSoundMode(u.target.value)}>
              ${s.map(u=>x`<option value=${u} ?selected=${u===l}>Sound: ${u}</option>`)}
            </select>`:b}
      </div>
      ${this.showRemote&&this.canSendKeys()?this.renderRemote():b}
    `}renderRemote(){let e=t=>()=>this.send(t);return x`<div class="remote">
      <div class="side">
        <button class="round" title="Back" @click=${e("KEY_RETURN")}>${z(K4)}</button>
        <button class="round" title="Home" @click=${e("KEY_HOME")}>${z(He)}</button>
        <button class="round" title="Menu" @click=${e("KEY_MENU")}>${z(Ve)}</button>
      </div>
      <div class="dpad">
        <button class="u" title="Up" @click=${e("KEY_UP")}>${z(z9)}</button>
        <button class="l" title="Left" @click=${e("KEY_LEFT")}>${z(J8)}</button>
        <button class="ok" title="OK" @click=${e("KEY_ENTER")}>OK</button>
        <button class="r" title="Right" @click=${e("KEY_RIGHT")}>${z(ee)}</button>
        <button class="d" title="Down" @click=${e("KEY_DOWN")}>${z(D9)}</button>
      </div>
      <div class="side">
        <div class="rocker">
          <button title="Channel up" @click=${e("KEY_CHUP")}>${z(z9)}</button>
          <span>CH</span>
          <button title="Channel down" @click=${e("KEY_CHDOWN")}>${z(D9)}</button>
        </div>
        <button class="round" title="Info" @click=${e("KEY_INFO")}>${z(X4)}</button>
        <button class="round" title="Tools" @click=${e("KEY_TOOLS")}>${z(re)}</button>
      </div>
    </div>`}};x7.styles=[u1,G`${_1(Lo)}`,G`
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
    `];var co={w:3e3,h:3e3},XL=1474,JL=1646.1,es=937.9/63.5,ts=-.7,rs=-.31,d3=[440,320],Cs=1.8,mo=258,uo=162,b7=63.5,is=61.1,os={r:64.3,a0:66.5,a1:113.5},u6=71,go={r:27.64,half:18.25,bevel:1.46},as={x:0,y:-46.4},Hs={x:0,y:-19.9},Vs=[{x:-42.2,y0:-8.37,y1:.23},{x:-39.1,y0:-10.45,y1:2.4},{x:-36,y0:-10.5,y1:2.36},{x:-32.9,y0:-8.4,y1:.2}],Q2={x:7.2,y0:5.6,y1:36.9,tip0:8.3,tip1:34.2,tipX:6.2,spine:2,row0:10.35,pitch:5,rowH:2.9},N1={x:-3.1,y:17.4},tt=55.6,Ao=3.05,ho=51.45,fo=2.15,g7=59.2,ns="Helvetica, Arial, 'Liberation Sans', sans-serif",Ls="'Arial Narrow', 'Helvetica Neue Condensed', 'Roboto Condensed', 'Liberation Sans Narrow', Arial, sans-serif",ss="'Arial Rounded MT Bold', 'Helvetica Rounded', 'Nunito', Arial, sans-serif",vo=i=>i*Math.PI/180,r0=(i,C)=>`${(i*Math.cos(vo(C))).toFixed(3)} ${(i*Math.sin(vo(C))).toFixed(3)}`;function rt(i,C,e){let t=e>C?1:0,r=Math.abs(e-C)>180?1:0;return`M${r0(i,C)} A${i} ${i} 0 ${r} ${t} ${r0(i,e)}`}function Ms(){let{r:i,a0:C,a1:e}=os;return`M${r0(b7,e)} A${b7} ${b7} 0 1 1 ${r0(b7,C)} L${r0(i,C+.6)} A${i} ${i} 0 0 1 ${r0(i,e-.6)} Z`}function ls(){let{r:i,half:C}=go,e=Math.sqrt(i*i-C*C),t=Math.sqrt((b7-.6)**2-C*C);return`M${-C} ${t.toFixed(3)} V${e.toFixed(3)} A${i} ${i} 0 1 1 ${C} ${e.toFixed(3)} V${t.toFixed(3)}`}function y0(i,C,e,t,r){let o=`${i}-tp-${C}`,a=t.r,H=Math.abs(t.a1-t.a0)*Math.PI*a/180,V=t.cap/.716,n=(L,s,l,d)=>g`<text transform=${`translate(${L} ${s})`}
      font-family=${t.font} font-weight=${t.weight} font-size=${V.toFixed(3)} fill=${l} fill-opacity=${d}>
      <textPath href=${`#${o}`} textLength=${H.toFixed(2)} lengthAdjust="spacingAndGlyphs">${e}</textPath></text>`;return g`<path id=${o} d=${rt(a,t.a0,t.a1)} fill="none" />
    ${n(.13,.13,r.embossShadow,r.embossShadowOp)}
    ${n(-.09,-.09,"#ffffff",r.embossLightOp)}
    ${n(0,0,r.emboss,1)}`}function xo(i,C,e,t,r){let o=t===C?-1:1,a=t,H=t-o*(1.5/i*(180/Math.PI)),V=t===C?rt(i,H,e):rt(i,C,H),n=r0(i,a),L=r0(i+.75,H),s=r0(i-.75,H),l=(d,p,c,f)=>g`<g transform=${`translate(${d} ${p})`} opacity=${f}>
      <path d=${V} fill="none" stroke=${c} stroke-width="0.42" />
      <path d=${`M${n} L${L} L${s} Z`} fill=${c} />
    </g>`;return g`${l(.12,.12,r.embossShadow,r.embossShadowOp)}${l(-.08,-.08,"#ffffff",r.embossLightOp)}${l(0,0,r.emboss,1)}`}function ds(i){return i?{face0:"#ecece8",face1:"#dfdfda",face2:"#cbcbc5",emboss:"#e4e4df",embossShadow:"#000000",embossShadowOp:.3,embossLightOp:.55,cage:"#f2f2ef",cageSlope:"#d6d6d0",flange:"#d9d9d4",shadowOp:.55,bloom:1}:{face0:"#f8f8f5",face1:"#efefeb",face2:"#dededa",emboss:"#f2f2ee",embossShadow:"#000000",embossShadowOp:.22,embossLightOp:.95,cage:"#fcfcfa",cageSlope:"#e3e3de",flange:"#ebebe7",shadowOp:.26,bloom:.62}}function ps(i){return g`${Vs.map(({x:C,y0:e,y1:t})=>g`<g>
      <rect x=${C-2/2-.12} y=${e-.12} width=${2+.24} height=${t-e+.24} rx=${2/2+.12} fill="#000" opacity="0.08" />
      <rect x=${C-2/2} y=${e} width=${2} height=${t-e} rx=${2/2} fill="#2b2521" />
      <rect x=${C-2/2} y=${e} width=${2} height=${t-e} rx=${2/2} fill=${`url(#${i}-slot)`} />
      <path d=${`M${C+2/2-.05} ${e+1} V${t-1}`} stroke="#fff" stroke-opacity="0.55" stroke-width="0.22" />
    </g>`)}`}function cs(i,C){let e=c=>`url(#${i}-${c})`,{x:t,y0:r,y1:o,tip0:a,tip1:H,tipX:V,spine:n,row0:L,pitch:s,rowH:l}=Q2,d=[0,1,2,3,4].map(c=>L+c*s),p=.95;return g`
    <!-- soft shadow the guard throws across the face, away from the light -->
    <rect x=${-t+2.6} y=${r+1.4} width=${2*t} height=${o-r} rx="1.2" fill="#000" opacity=${C.shadowOp*.55} filter=${e("soft")} />
    <!-- footprint: the dark line where the guard stands on the face -->
    <rect x=${-t-.15} y=${r-.15} width=${2*t+.3} height=${o-r+.3} rx="0.9" fill="#3b3e3b" opacity="0.75" />
    <!-- looking down into the guard: dark round the walls, the circuit board's grey-green further in -->
    <rect x=${-t} y=${r} width=${2*t} height=${o-r} rx="0.8" fill="#1d2319" />
    ${d.map(c=>g`<rect x=${-t+.2} y=${c} width=${t-n-.2} height=${l} fill=${e("winL")} />
        <rect x=${n} y=${c} width=${t-n-.2} height=${l} fill=${e("winR")} />`)}
    <!-- thermistor: orange-red glass bead on two white leads, seen through the second and third windows -->
    <g clip-path=${e("winClip")}>
      <path d=${`M${N1.x-.25} ${N1.y+.8} C${N1.x-.45} ${N1.y+3.5} ${N1.x-.9} ${N1.y+5} ${N1.x-.55} ${N1.y+7.5}`}
        fill="none" stroke="#efeeea" stroke-opacity=${p} stroke-width="0.5" />
      <path d=${`M${N1.x+.25} ${N1.y+.8} C${N1.x+.5} ${N1.y+3.2} ${N1.x+.1} ${N1.y+5.2} ${N1.x+.45} ${N1.y+7.5}`}
        fill="none" stroke="#e2e1dc" stroke-opacity=${p} stroke-width="0.5" />
      <ellipse cx=${N1.x} cy=${N1.y} rx="0.78" ry="1.2" fill=${e("bead")} />
      <ellipse cx=${N1.x-.25} cy=${N1.y-.45} rx="0.22" ry="0.32" fill="#fff" opacity="0.7" />
    </g>
    <!-- the tip: a ladder of bars on a central spine, with sloped ends -->
    <path d=${`M${-t} ${r+.8} Q${-t} ${r} ${-t+.8} ${r} H${t-.8} Q${t} ${r} ${t} ${r+.8} V${a} H${-t} Z`} fill=${e("slopeTop")} />
    <path d=${`M${-t} ${H} H${t} V${o-.8} Q${t} ${o} ${t-.8} ${o} H${-t+.8} Q${-t} ${o} ${-t} ${o-.8} Z`} fill=${e("slopeBot")} />
    <!-- slots through the sloped ends -->
    <rect x="-2.9" y=${r+.4} width="5.7" height=${a-r-.3} rx="0.35" fill="#262826" />
    <rect x="-2.6" y=${r+1.6} width="5.1" height=${a-r-1.5} rx="0.25" fill="#7d8580" opacity="0.6" />
    <rect x="-2.7" y=${H+.8} width="5.3" height=${o-H-1.1} rx="0.35" fill="#262826" />
    <rect x="-2.4" y=${H+.8} width="4.7" height="0.9" rx="0.25" fill="#9aa19c" opacity="0.55" />
    <rect x=${-n} y=${a} width=${2*n} height=${H-a} fill=${e("tip")} />
    ${[0,1,2,3,4,5].map(c=>{let f=c===0?a:d[c-1]+l,v=c===5?H:d[c];return g`<rect x=${-V} y=${f} width=${2*V} height=${v-f} fill=${e("tip")} />
        <rect x=${-t} y=${f+.25} width=${t-V} height=${Math.max(0,v-f-.5)} fill=${C.cageSlope} />
        <rect x=${V} y=${f+.25} width=${t-V} height=${Math.max(0,v-f-.5)} fill=${C.cageSlope} opacity="0.8" />
        <rect x=${-V} y=${v-.32} width=${2*V} height="0.32" fill="#000" opacity="0.1" />`})}
    <!-- light catching the left edge of the spine and the bars -->
    <path d=${`M${-n+.15} ${a} V${H}`} stroke="#fff" stroke-width="0.3" />
    <path d=${`M${n-.1} ${a} V${H}`} stroke="#000" stroke-opacity="0.08" stroke-width="0.3" />
    <path d=${`M${-t+.1} ${r+.8} V${o-.8}`} stroke="#fff" stroke-opacity="0.65" stroke-width="0.25" />
  `}function ms(i,C,e){let t=a=>`url(#${i}-${a})`,{x:r,y:o}=as;return g`<g transform=${`translate(${r} ${o})`}>
    <!-- the button stands 1.2 mm proud: a small shadow below-right -->
    <circle cx="0.35" cy="0.4" r="4.25" fill="#000" opacity=${C.shadowOp*.45} filter=${t("soft2")} />
    <circle r="4.12" fill="#5f5b57" />
    <circle r="3.92" fill=${t("dome")} />
    <circle r="3.45" fill="none" stroke="#4a4744" stroke-opacity="0.65" stroke-width="0.16" />
    <circle r="2.75" fill=${t("redCore")} />
    <!-- red LED under the lens -->
    ${e.red==="off"?b:g`<g class=${`kd-led kd-red ${e.red}`} opacity=${e.red==="rapid"?1:0} style=${e.red==="standby"?`animation-duration:${e.period.toFixed(1)}s;animation-delay:${(-e.phase).toFixed(2)}s`:""}>
          <circle r=${e.trace?0:9.5} fill=${t("redBloom")} opacity=${C.bloom} />
          <circle r="2.6" fill=${t("redOn")} />
        </g>`}
    <!-- glints on the clear dome -->
    <path d="M-2.9 -1.6 A3.3 3.3 0 0 1 -0.6 -3.3" fill="none" stroke="#fff" stroke-opacity="0.9" stroke-width="0.55" stroke-linecap="round" />
    <ellipse cx="-1.1" cy="-1.5" rx="0.55" ry="0.35" fill="#fff" opacity="0.55" transform="rotate(-35 -1.1 -1.5)" />
    <path d="M1.4 3.2 A3.5 3.5 0 0 0 3.2 1.4" fill="none" stroke="#fff" stroke-opacity="0.35" stroke-width="0.3" stroke-linecap="round" />
    ${e.cueTest&&!e.trace?g`<circle class="kd-cue" r="6.2" fill="none" style="stroke: var(--aa-accent, #43a047)" stroke-width="0.7" />`:b}
  </g>`}function us(i,C,e){let t=a=>`url(#${i}-${a})`,{x:r,y:o}=Hs;return g`<g transform=${`translate(${r} ${o})`}>
    <circle r="4.12" fill="#55524f" />
    <circle r="3.92" fill=${t("flushLens")} />
    <circle r="2.95" fill="none" stroke="#b9bbb9" stroke-opacity="0.55" stroke-width="0.22" />
    <circle r="2.7" fill=${t("greenCore")} />
    ${e.ac?g`<g class="kd-led kd-green">
          <circle r=${e.trace?0:8.5} fill=${t("greenBloom")} opacity=${C.bloom} />
          <circle r="2.65" fill=${t("greenOn")} />
        </g>`:b}
    <path d="M-2.6 -2.2 A3.4 3.4 0 0 1 -0.4 -3.35" fill="none" stroke="#fff" stroke-opacity="0.75" stroke-width="0.4" stroke-linecap="round" />
  </g>`}function As(i,C){let e={font:ns,weight:400},t={font:Ls,weight:700};return g`
    ${y0(i,"paint","DO NOT PAINT",{r:tt,a0:178.2,a1:209.6,cap:3,...e},C)}
    ${y0(i,"imp","IMPORTANT:",{r:tt,a0:211.4,a1:234.3,cap:Ao,...e},C)}
    ${y0(i,"see","SEE OWNER\u2019S MANUAL FOR COMPLETE OPERATING INSTRUCTIONS, ADDITIONAL MARKINGS ON BACK, DISCONNECT POWER.",{r:tt,a0:239.8,a1:416.1,cap:Ao,...t},C)}
    ${y0(i,"hush","PUSH TO HUSH",{r:ho,a0:236.4,a1:260,cap:fo,...t},C)}
    ${y0(i,"hold","PUSH AND HOLD TO TEST",{r:ho,a0:277.8,a1:317.8,cap:fo,...t},C)}
    <!-- read from below, these run anticlockwise with their tops toward the centre -->
    ${y0(i,"off","OFF",{r:g7,a0:163.6,a1:156.1,cap:3,...e},C)}
    ${y0(i,"twist","TWIST",{r:g7,a0:152.8,a1:141.1,cap:3,...e},C)}
    ${y0(i,"on","ON",{r:g7,a0:137.5,a1:131.4,cap:3,...e},C)}
    ${xo(g7-1.5,165.7,172.1,172.1,C)}
    ${xo(g7-1.5,123.6,130,123.6,C)}
    <!-- TEST WEEKLY, straight, under the button -->
    ${[[.12,.12,C.embossShadow,C.embossShadowOp],[-.08,-.08,"#ffffff",C.embossLightOp],[0,0,C.emboss,1]].map(([r,o,a,H])=>g`<text x=${Number(r)} y=${-38.24+Number(o)} text-anchor="middle" font-family=${ss} font-weight="700"
        font-size=${(2.03/.716).toFixed(3)} textLength="19.1" lengthAdjust="spacingAndGlyphs" fill=${String(a)} fill-opacity=${Number(H)}>TEST WEEKLY</text>`)}`}var hs=[{cx:70,cy:70,rx:190,ry:92,dur:9.5,delay:0},{cx:250,cy:250,rx:220,ry:105,dur:11,delay:-3.1},{cx:380,cy:120,rx:170,ry:80,dur:8.2,delay:-5.6},{cx:150,cy:190,rx:240,ry:120,dur:12.5,delay:-8.4},{cx:320,cy:30,rx:200,ry:70,dur:10.2,delay:-1.7},{cx:20,cy:290,rx:200,ry:80,dur:9,delay:-6.9}];function fs(i,C){return g`<g class="kd-haze" opacity=${Math.min(1,C).toFixed(3)} style="transition: opacity 3s ease">
    ${hs.map(e=>g`<ellipse class="kd-puff" cx=${e.cx} cy=${e.cy} rx=${e.rx} ry=${e.ry} fill=${`url(#${i}-haze)`}
        style=${`--a:${-320-e.cx}px;--b:${d3[0]+320-e.cx}px;animation-duration:${e.dur}s;animation-delay:${e.delay}s`} />`)}
  </g>`}function bo(i,C){let e=V=>`${C}-${V}`,t=V=>`url(#${e(V)})`,r=ds(i.dark),o=Ms(),a=g`
    <!-- FACE -->
    <path d=${o} fill=${t("face")} />
    <!-- the rounded edge: catches the light along the upper left, falls into shade at the lower right -->
    <path d=${o} fill="none" stroke=${t("rim")} stroke-width="2.4" transform="scale(0.9811)" />
    <path d=${o} fill="none" stroke="#000" stroke-opacity="0.22" stroke-width="0.35" />
    <circle r=${is+.2} fill="none" stroke="#fff" stroke-opacity="0.5" stroke-width="0.3" />
    <!-- keyhole panel: very slightly raised, its 1.5 mm bevel lit on the left -->
    <path d=${ls()} fill="none" stroke=${t("bevel")} stroke-width=${go.bevel} />
    ${As(C,r)}
    ${ps(C)}
    ${us(C,r,i)}
    ${ms(C,r,i)}
    ${cs(C,r)}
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
      <radialGradient id=${e("flange")} gradientUnits="userSpaceOnUse" cx="0" cy="0" r=${u6}>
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
        ${[0,1,2,3,4].map(V=>g`<rect x=${-Q2.x} y=${Q2.row0+V*Q2.pitch} width=${2*Q2.x} height=${Q2.rowH} />`)}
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
        <stop offset="0" stop-color=${i.dark?"#ffb27a":"#c98a5e"} stop-opacity=${i.dark?.2:.17} />
        <stop offset="0.45" stop-color=${i.dark?"#ffa266":"#c4835a"} stop-opacity=${i.dark?.1:.085} />
        <stop offset="1" stop-color=${i.dark?"#ff9a5c":"#c07e56"} stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${e("warm")} gradientUnits="userSpaceOnUse" cx=${mo-120} cy=${uo} r="330">
        <stop offset="0" stop-color="#ff9a52" stop-opacity="0.22" />
        <stop offset="1" stop-color="#ff9a52" stop-opacity="0" />
      </radialGradient>
      <filter id=${e("soft")} x="-30%" y="-20%" width="160%" height="140%"><feGaussianBlur stdDeviation="1.3" /></filter>
      <filter id=${e("soft2")} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.35" /></filter>
    </defs>`;return i.trace?x`<svg viewBox=${`0 0 ${co.w} ${co.h}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label="Kidde HD135F heat alarm">
      ${H}
      <g transform=${`translate(${XL} ${JL}) scale(${es}) rotate(${ts}) translate(${rs} 0)`}>${a}</g>
    </svg>`:x`<svg viewBox=${`0 0 ${d3[0]} ${d3[1]}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label="Kidde HD135F heat alarm on the ceiling">
    ${H}
    <!-- warm cast over the ceiling while hot gas flows along it -->
    <rect x="0" y="0" width=${d3[0]} height=${d3[1]} fill=${t("warm")} opacity=${Math.min(1,i.heat).toFixed(3)}
      style="transition: opacity 2.5s ease" />
    <g transform=${`translate(${mo} ${uo}) scale(${Cs})`}>
      <!-- light the unit blocks from the ceiling around it -->
      <circle cx="3" cy="5" r="96" fill=${t("ceiling")} />
      <!-- TRIM RING flange at the ceiling, in the shade of the body near its edge -->
      <circle r=${u6} fill=${t("flange")} />
      <circle r=${u6-.75} fill="none" stroke=${t("lip")} stroke-width="1.3" />
      <circle r=${u6} fill="none" stroke="#000" stroke-opacity="0.18" stroke-width="0.3" />
      <circle r="69" fill=${t("bodyShadow")} />
      ${a}
    </g>
    ${i.heat>.01?fs(C,i.heat):b}
  </svg>`}var yo=`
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
`;var vs=135;function So(){let i="demo_kidde_zen17",C="demo_garage_zse44",e="garage_heat_alarm",t="garage_sensor",r=`binary_sensor.${e}_overheat_detected`,o=`sensor.${t}_air_temperature`,a=0,H="idle",V=0,n=30,L=130,s=!1,l=NaN,d="";return{platform:"zwave_js",device:Y(i,"Zooz","ZEN17","Garage Heat Alarm",{model_id:"ZEN17",sw_version:"1.30",hw_version:"2",area_id:"garage"}),extraDevices:[Y(C,"Zooz","ZSE44","Garage Sensor",{model_id:"ZSE44",sw_version:"1.20",area_id:"garage"})],entities:[{entity_id:r,state:"off",attributes:{friendly_name:"Garage Heat Alarm Overheat detected",device_class:"heat"},reg:{entity_category:"diagnostic"}},{entity_id:`switch.${e}`,state:"off",attributes:{friendly_name:"Garage Heat Alarm"}},{entity_id:`switch.${e}_2`,state:"off",attributes:{friendly_name:"Garage Heat Alarm (2)"}},{entity_id:`sensor.${e}_node_status`,state:"alive",attributes:{friendly_name:"Garage Heat Alarm Node status",device_class:"enum",options:["alive","asleep","awake","dead","unknown"]},reg:{translation_key:"node_status",entity_category:"diagnostic"}},{entity_id:`button.${e}_ping`,state:"unknown",attributes:{friendly_name:"Garage Heat Alarm Ping"},reg:{translation_key:"ping",entity_category:"diagnostic"}},{entity_id:o,state:"68.9",attributes:{friendly_name:"Garage Sensor Air temperature",device_class:"temperature",unit_of_measurement:"\xB0F",state_class:"measurement"},reg:{device_id:C}},{entity_id:`sensor.${t}_humidity`,state:"47",attributes:{friendly_name:"Garage Sensor Humidity",device_class:"humidity",unit_of_measurement:"%",state_class:"measurement"},reg:{device_id:C}},{entity_id:`sensor.${t}_battery_level`,state:"92",attributes:{friendly_name:"Garage Sensor Battery level",device_class:"battery",unit_of_measurement:"%",state_class:"measurement"},reg:{device_id:C,entity_category:"diagnostic"}}],service(p,c,f,v){let m=String(v.entity_id??"");if(c==="switch"){let h=p.get(m)?.state==="on";p.set(m,f==="turn_on"?"on":f==="turn_off"||h?"off":"on")}else c==="button"&&f==="press"&&p.set(m,new Date().toISOString());return!0},tick(p,c){a+=c;let f=p.get(o)?.state??"69";if((f!==d||!Number.isFinite(l))&&(l=Number(f)),!Number.isFinite(l))return;let v=l,m=69+1.5*Math.sin(a/140),h=A=>1-Math.exp(-c/A),u=v;switch(H){case"idle":u=v+(m-v)*h(60),a>=L?(H="rise",V=a+85):a>=n&&(H="test",V=a+7,s=!0,p.set(r,"on"));break;case"test":a>=V&&(H="idle",n=a+110,s=!1,p.set(r,"off"));break;case"rise":u=v+(158-v)*h(26),a>=V&&(H="fall");break;case"fall":u=v+(m-v)*h(38),u<m+2&&(H="idle",L=a+480,n=Math.max(n,a+60));break}if(l=u,d=u.toFixed(1),d!==f&&p.set(o,d),H==="rise"||H==="fall"){let A=u>=vs;A!==s&&(s=A,p.set(r,A?"on":"off"))}}}}var o4=135,Ct=100,xs=120,Zo=12e4,it=6e4,y7=2e4,gs=/battery|tamper|cover|online|offline|connect|node_status|firmware|update|end_of_life|eol|replace|fault|malfunction|idle|power|test|hush|identif|locate|lost|reset|signal|ping|co_alarm|hardwire_co|carbon_monoxide|water|freeze|leak|motion|occupancy/,bs=["battery","battery_charging","tamper","connectivity","update","power","plug","running","moving","light","carbon_monoxide","moisture","cold","motion","occupancy","presence","vibration"],_o=new RegExp(["cpu|chip|soc|processor|board|internal|battery|device_temp|mcu|pcb|heat_?sink","freezer|fridge|refrigerator|oven|cooler|probe","water|pool|hot_?tub|dhw|boiler(?!_room)|furnace(?!_room)|supply|return|exhaust|extract|flue|buffer|solar_|collector","compressor|condenser|evaporator|inverter|charger|connector|evse|wallbox","outdoor|outside|dew|feels|apparent|forecast|setpoint|setting|target","(^|_)(spa|heaters?|handle)(_|\\d|$)"].join("|")),ot=["kidde","kidde_homesafe"],ys=new Set(["zooz","zen16","zen17","zen55","kidde","ecolink","ring","relay","universal","smoke","heat","alarm","listener","detector","sensor","node","input","firefighter","homesafe","the","module","contact","zwave","wave","signal"]),Ss=/zen\s*55|ff-?zwave|firefighter/i,Zs=/zen\s*1[67]\b|multi\s*relay|universal relay/i,_s=/\bheat\s*(alarm|detector|sensor)|\bhd135/i,ws=new Set(["basement","cellar","crawlspace","crawl","utility","mechanical","boiler","furnace","attic","loft","kitchen","pantry","bedroom","nursery","office","study","den","living","lounge","family","dining","hall","hallway","landing","stairs","stairway","upstairs","downstairs","bathroom","laundry","mudroom","foyer","entry","entryway","porch","deck","patio","yard","garden","shed","workshop","barn","garage","closet","playroom","gym","sunroom","library","outdoor","outside"]),S7=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"],at=i=>i.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"");function $s(i,C){return C==="\xB0C"?i*1.8+32:C==="K"?(i-273.15)*1.8+32:i}function ks(i){if(i==null||i==="")return;if(i instanceof Date)return Number.isNaN(i.getTime())?void 0:new Date(i.getUTCFullYear(),i.getUTCMonth(),i.getUTCDate());let C=String(i).trim(),e=/^(\d{4})-(\d{1,2})(?:-(\d{1,2}))?/.exec(C);if(e)return new Date(Number(e[1]),Number(e[2])-1,Number(e[3]??1));if(e=/^(\d{4})[\s/.,-]*([a-z]{3})[a-z]*\.?(?:[\s/.,-]*(\d{1,2}))?$/i.exec(C),e&&S7.includes(e[2].toLowerCase()))return new Date(Number(e[1]),S7.indexOf(e[2].toLowerCase()),Number(e[3]??1));if(e=/^([a-z]{3})[a-z]*\.?[\s/.,-]*(?:(\d{1,2})[\s/.,-]+)?(\d{4})$/i.exec(C),e&&S7.includes(e[1].toLowerCase()))return new Date(Number(e[3]),S7.indexOf(e[1].toLowerCase()),Number(e[2]??1));if(e=/^(\d{1,2})[/.-](\d{4})$/.exec(C),e)return new Date(Number(e[2]),Number(e[1])-1,1);if(e=/^(\d{4})$/.exec(C),e)return new Date(Number(e[1]),0,1)}function wo(i){let C=new Map;for(let e of Object.values(i.entities??{})){if(!e.device_id||!e.entity_id.startsWith("binary_sensor."))continue;let t=i.states[e.entity_id];if(!t)continue;let r=e.entity_id.slice(14),o=t.attributes.device_class,a=i.devices?.[e.device_id],H=`${a?.model??""} ${a?.model_id??""}`,V=0;/overheat_detected$|heat_alarm|heat_detected/.test(r)||o==="heat"?V=Zs.test(H)?3:1:/hardwire_?smoke/.test(r)?V=2:(o==="smoke"||/smoke_detected$/.test(r))&&(V=1),V&&(Ss.test(H)&&(V+=1),_s.test(`${a?.name_by_user??""} ${a?.name??""}`)&&(V+=2),C.set(e.device_id,Math.max(C.get(e.device_id)??0,V)))}return[...C.entries()].filter(([,e])=>e>=2).sort((e,t)=>t[1]-e[1]).map(([e])=>e)}var Z7=class extends M1{constructor(){super(...arguments);this.primaryRole="alarm";this.viewBox=d3;this.defaultName="Kidde HD135F Heat Alarm";this.roleSpecs={alarm:{domains:["binary_sensor"],patterns:[/overheat_detected$/,/heat_(alarm|detected)/,/hardwire_?smoke/,/(^|_)interconnect/,/smoke_detected$/,/smoke_alarm$/],names:[/heat|hardwire|interconnect|hd135/i],deviceClasses:["heat","smoke","safety","sound","problem","door","opening","window","garage_door"],filter:e=>!gs.test(e.objectId)&&!bs.includes(String(e.state?.attributes.device_class??"")),anyOfDomain:!0},test:{domains:["button"],keys:["test"],patterns:[/(^|_)test$/],names:[/\btest\b/i],filter:e=>!/ping|identify|idle|reset|restart|reboot|clear/.test(e.objectId)},hush:{domains:["button"],keys:["hush"],patterns:[/(^|_)(hush|silence)$/],names:[/hush|silence/i]},battery:{domains:["sensor","binary_sensor"],deviceClasses:["battery"],units:["%"],patterns:[/battery(_level)?$/,/battery_state$/]},battery_low:{domains:["binary_sensor"],deviceClasses:["battery"],patterns:[/low_battery|battery_low|replace_battery/]},problem:{domains:["binary_sensor"],deviceClasses:["problem"],patterns:[/fault|problem|end_of_life|malfunction/],filter:e=>!/battery|test/.test(e.objectId)},tamper:{domains:["binary_sensor"],deviceClasses:["tamper"],patterns:[/tamper|cover_removed/]},connectivity:{domains:["binary_sensor","sensor"],keys:["node_status"],deviceClasses:["connectivity"],patterns:[/node_status$/,/(^|_)online$/,/connectivity$/]},power:{domains:["binary_sensor"],deviceClasses:["power","plug"],patterns:[/ac_power|mains|ac_present|power_status/],names:[/\bac\b|mains/i],filter:e=>!/disconnect|lost|fail|outage|off$/.test(e.objectId)},temperature:{domains:["sensor"],deviceClasses:["temperature"],units:["\xB0F","\xB0C","K"],patterns:[/temperature$/,/_temp$/],filter:e=>!_o.test(e.objectId)&&e.reg?.entity_category!=="diagnostic"&&!ot.includes(e.reg?.platform??"")}};this.period=30+Math.random()*10;this.phase=Math.random()*this.period;this.tempNearby=!1;this.confirmUntil=0;this.timers=new Set}static getConfigElement(){return document.createElement("kidde-hd135f-card-editor")}static getStubConfig(e){try{let t=e?.entities?wo(e):[];if(t.length)return{device:t[0]}}catch{}return{demo:!0}}getCardSize(){return 7}demoFixture(){return So()}hasPower(){return!1}isOn(){return this.mode()!=="offline"}defaultDevice(e){return wo(e)[0]}afterResolve(e){if(this.tempNearby=!1,this.roles.temperature)return;let t=this.roles.alarm;if(t&&ot.includes(e.entities?.[t]?.platform??""))return;let r=this.nearbyTemperature(e);r&&(this.roles.temperature=r,this.tempNearby=!0)}nearbyTemperature(e){let t=this.roles.alarm,r=t?e.entities?.[t]:void 0,o=r?.device_id??this.deviceId,a=o?e.devices?.[o]:void 0,H=r?.area_id??a?.area_id??void 0,V=a?.name_by_user||a?.name||String(this.ent("alarm")?.attributes.friendly_name??""),n=at(V).split("_").find(d=>d.length>=4&&!ys.has(d)),L=new Set(at(`${V} ${H&&e.areas?.[H]?.name||""}`).split("_")),s,l=0;for(let[d,p]of Object.entries(e.states)){if(!d.startsWith("sensor.")||p.attributes.device_class!=="temperature"||!["\xB0F","\xB0C","K"].includes(String(p.attributes.unit_of_measurement)))continue;let c=d.slice(7);if(_o.test(c))continue;let f=e.entities?.[d];if(f?.entity_category==="diagnostic"||o&&f?.device_id===o||ot.includes(f?.platform??"")||at(`${c} ${String(p.attributes.friendly_name??"")}`).split("_").some(u=>ws.has(u)&&!L.has(u)))continue;let m=f?.area_id??(f?.device_id?e.devices?.[f.device_id]?.area_id:void 0),h=0;H&&m===H&&(h+=10),n&&c.startsWith(`${n}_`)&&(h+=6),h&&(f?.hidden&&(h-=2),/(^|_)(air|room|ambient|ceiling)(_|$)/.test(c)&&(h+=1),h>l&&(s=d,l=h))}return l>=6?s:void 0}later(e){let t=setTimeout(()=>{this.timers.delete(t),this.bump()},e);this.timers.add(t)}disconnectedCallback(){super.disconnectedCallback();for(let e of this.timers)clearTimeout(e);this.timers.clear()}willUpdate(e){super.willUpdate(e),this.trackGuidedTest();let t=this.ent("test")?.state,r=this.remoteTestAge();t&&t!==this.testSeen&&r!==void 0&&r>=0&&r<y7&&(this.testSeen=t,this.later(y7-r+200))}trackGuidedTest(){let e=this.guided;if(!e)return;let t=Date.now();if(e.done){t-(e.at??t)>it&&(this.guided=void 0);return}let r=this.st("alarm")==="on";r&&!e.on&&(e.on=t),!r&&e.on?(e.off=t,e.done="pass",e.at=t,this.later(it+100)):!e.on&&t-e.start>Zo&&(e.done="timeout",e.at=t,this.later(it+100))}guidedRunning(){return!!this.guided&&!this.guided.done}remoteTestAge(){let e=this.ent("test"),t=e?Date.parse(e.state):NaN;return this.pending("test",!1)?0:Number.isFinite(t)?Date.now()-t:void 0}remoteTesting(){let e=this.remoteTestAge();return e!==void 0&&e>=-5e3&&e<y7}userUnit(){return this.h?.config?.unit_system?.temperature==="\xB0C"?"\xB0C":"\xB0F"}tempF(){let e=this.ent("temperature");if(!o1(e))return;let t=parseFloat(e.state);if(Number.isFinite(t))return $s(t,e.attributes.unit_of_measurement??this.userUnit())}inUnit(e){return this.userUnit()==="\xB0C"?(e-32)/1.8:e}fmtTemp(e){let t=this.inUnit(e);return this.fmt(t,Math.abs(t)<100&&this.userUnit()==="\xB0C"?1:0)}tripText(){return this.userUnit()==="\xB0C"?"57\xA0\xB0C":`${o4}\xA0\xB0F`}acPower(){let e=this.ent("power");return o1(e)?e.state==="on":!0}bridgeOffline(){let e=this.ent("alarm");if(!o1(e))return!0;let t=this.ent("connectivity");return t?t.entity_id.startsWith("sensor.")?t.state==="dead":t.state==="off":!1}mode(){let e=this.ent("alarm");if(!e||this.bridgeOffline())return"offline";let t=this.tempF();return e.state==="on"?t!==void 0&&t>=xs?"alarm":this.guidedRunning()||this.remoteTesting()?"test":t===void 0?"alarm":"sounding":this.remoteTesting()?"test":"standby"}heat(){let e=this.tempF();return e===void 0||e<=95?0:Math.min(1,(e-95)/55)}bridgeName(){let e=this.h,t=this.eid("alarm"),r=t?e?.entities?.[t]:void 0,o=r?.device_id?e?.devices?.[r.device_id]:void 0,a=o?.model&&o?.manufacturer?`${o.manufacturer} ${o.model}`.replace(/\s*\(.*\)$/,""):"";if(a&&a.length<=20)return a;let H=o?.model_id&&o.model_id.length<=12?o.model_id:void 0;return H&&o?.manufacturer?`${o.manufacturer} ${H}`:o?.name_by_user||o?.name||a||"the bridge"}replaceBy(){let e=ks(this._config?.date_code);if(!(!e||Number.isNaN(e.getTime())))return new Date(e.getFullYear()+10,e.getMonth(),e.getDate())}monthYear(e){try{return e.toLocaleDateString(this.h?.locale?.language||void 0,{month:"short",year:"numeric"})}catch{return`${S7[e.getMonth()]} ${e.getFullYear()}`}}clock(e){try{return new Date(e).toLocaleTimeString(this.h?.locale?.language||void 0,{hour:"numeric",minute:"2-digit"})}catch{return new Date(e).toTimeString().slice(0,5)}}batteryInfo(){let e=this.ent("battery"),t=this.isTrue("battery_low");if(!o1(e))return{low:t};if(e.entity_id.startsWith("binary_sensor."))return{low:t||e.state==="on",entity:e};let r=parseFloat(e.state);return{pct:Number.isFinite(r)?r:void 0,low:t||Number.isFinite(r)&&r<=20,entity:e}}where(){let e=this.ent("temperature");if(!e)return"";let t=this.h,r=t?.entities?.[e.entity_id],o=r?.device_id?t?.devices?.[r.device_id]:void 0,a=r?.area_id??o?.area_id;return(a?t?.areas?.[a]?.name:void 0)||o?.name_by_user||o?.name||"Nearby"}statusText(){let e=this.ent("alarm");if(!e)return"Not found";let t=this.mode(),r=this.tempF();switch(t){case"offline":return e.state==="unknown"?"Waiting for the first report":"No signal from the bridge";case"alarm":return r!==void 0?`Heat alarm \xB7 ${this.fmtTemp(r)}\xA0${this.userUnit()} nearby`:"Alarm sounding";case"sounding":return"Sounding \xB7 set off on the interconnect";case"test":return"Test \xB7 alarms sounding"}return this.guidedRunning()?"Test \xB7 waiting for the alarm":["Standby",this.acPower()?"AC power":"battery backup"].join(" \xB7 ")}alerts(){let e=[];if(!this.ent("alarm"))return e;let r=this.mode(),o=this.tempF(),a=this.bridgeName();r==="alarm"?e.push({icon:EC,tone:"error",text:o!==void 0?`Heat alarm: the air at the alarm is above ${this.tripText()}. Check for fire; if there is one, get out and call the fire department.`:"The alarm is sounding. Check for fire; if there is one, get out and call the fire department."}):r==="sounding"?e.push({icon:Y8,tone:"error",text:`Every alarm on the interconnect is sounding, but ${this.where().toLowerCase()==="nearby"?"the air here":this.where()} reads ${this.fmtTemp(o??0)}\xA0${this.userUnit()}, so another alarm (or a test) probably set it off. Check the other alarms.`}):r==="test"?e.push({icon:Q1,tone:"info",text:this.guidedRunning()?"Test received: the alarm reached Home Assistant. Let go of TEST; the horns stop a few seconds later.":"Test running: every alarm on the interconnect sounds for a few seconds."}):r==="offline"&&e.push({icon:p1,tone:"warn",text:`${a} isn't reporting, so this card can't see the alarm. The alarm itself still works on its own.`});let H=this.guided;if(H&&r!=="test"&&r!=="alarm")if(!H.done)e.push({icon:N9,tone:"info",text:"Press and hold TEST on the alarm for 5\xA0seconds. Every alarm on the interconnect sounds; the card waits up to 2\xA0minutes for it to arrive."});else if(H.done==="pass"){let L=H.on!==void 0&&H.off!==void 0?Math.round((H.off-H.on)/1e3):void 0;e.push({icon:Q1,tone:"info",text:`Test passed at ${this.clock(H.off??Date.now())}: the alarm reached Home Assistant${L?`, sounded for ${L}\xA0s`:""} and reset.`})}else e.push({icon:p1,tone:"warn",text:`No alarm reached Home Assistant. If the horn sounded, check the relay module and ${a}; if it didn't, check the alarm's power and battery.`});this.acPower()||e.push({icon:G3,tone:"warn",text:"No AC power: the alarm is running on its 9\xA0V backup battery."}),r!=="alarm"&&o!==void 0&&o>Ct&&o<o4&&e.push({icon:h2,tone:"warn",text:`${this.fmtTemp(o)}\xA0${this.userUnit()} here is above the ${this.userUnit()==="\xB0C"?"38\xA0\xB0C":"100\xA0\xB0F"} the alarm is rated for at the ceiling, so it may sound.`}),o!==void 0&&o<32&&r==="standby"&&e.push({icon:Q1,tone:"info",text:"Below freezing the TEST button may not set the alarm off. Test with a hair dryer about 1\xA0ft from the sensor instead."});let V=this.batteryInfo();if(V.low&&e.push({icon:r5,tone:"warn",text:`${a} battery is low${V.pct!==void 0?` (${this.fmt(V.pct)}\xA0%)`:""}. Replace it so alarms keep reaching Home Assistant.`}),this.isTrue("problem")){let L=String(this.ent("problem")?.attributes.friendly_name??"The bridge");e.push({icon:p1,tone:"warn",text:`${L}: problem reported.`})}this.isTrue("tamper")&&e.push({icon:p1,tone:"warn",text:`${a}: cover removed or tampered with.`});let n=this.replaceBy();if(n){let L=(n.getTime()-Date.now())/864e5;L<0?e.push({icon:c0,tone:"error",text:`Past its 10-year life (${this.monthYear(n)}). Replace the alarm.`}):L<365&&e.push({icon:c0,tone:"warn",text:`Replace the alarm by ${this.monthYear(n)}, 10 years after its date code.`})}return e}stats(){let e=[],t=this.mode(),r=this.tempF(),o=this.ent("temperature");o&&e.push({key:"temp",icon:h2,label:this.tempNearby?this.where():"Temperature",value:r===void 0?"\u2014":this.fmtTemp(r),unit:r===void 0?void 0:this.userUnit(),sub:`Alarm at ${this.tripText()}`,tone:r===void 0?void 0:r>=o4?"error":r>Ct?"warn":void 0,entity:o.entity_id});let a={offline:"No signal",standby:"Quiet",alarm:"Sounding",sounding:"Sounding",test:"Test"};if(e.push({key:"alarm",icon:t==="standby"?Y8:j5,label:"Alarm",value:a[t],sub:`via ${this.bridgeName()}`,tone:t==="standby"?"good":t==="alarm"||t==="sounding"?"error":t==="offline"?"warn":void 0,entity:this.eid("alarm")}),this.ent("power")){let n=this.acPower();e.push({key:"ac",icon:n?K5:G3,label:"Power",value:n?"AC":"Battery",sub:n?"Green LED on":"9\xA0V backup",tone:n?void 0:"warn",entity:this.eid("power")})}let H=this.batteryInfo();H.entity&&e.push({key:"bat",icon:H.low?r5:I3,label:"Battery",value:H.pct!==void 0?this.fmt(H.pct):H.low?"Low":"OK",unit:H.pct!==void 0?"%":void 0,sub:this.bridgeName(),tone:H.low?"warn":void 0,entity:H.entity.entity_id});let V=this.replaceBy();if(V){let n=(V.getTime()-Date.now())/864e5;e.push({key:"life",icon:c0,label:"Replace by",value:this.monthYear(V),sub:"10 years from date code",tone:n<0?"error":n<365?"warn":void 0})}return e}view(){let e=this.mode(),t=this.guided,r=e==="alarm"||e==="test"&&this.guidedRunning();return{ac:this.acPower(),red:r?"rapid":"standby",heat:this.heat(),cueTest:!!t&&!t.done&&!t.on,period:this.period,phase:this.phase,dark:this.dark}}renderStage(){return bo(this.view(),this.uid)}renderOverlay(){let e=this.mode(),t=this.tempF(),r=!!this.ent("temperature"),o=e==="alarm"||e==="sounding"||e==="test",a=32,H=150,V=n=>`${(Math.max(0,Math.min(1,(n-a)/(H-a)))*100).toFixed(1)}%`;return x`${r?x`<div class="hero left">
          <div class="big ${t!==void 0&&t>=o4?"hot":""}">
            ${t===void 0?"\u2014":this.fmtTemp(t)}<span class="u">${this.userUnit()}</span>
          </div>
          <div class="cap">${this.where()}</div>
          <div class="kd-gauge" title=${`Alarm at ${this.tripText()}`}>
            <div class="fill ${t!==void 0&&t>=o4?"hot":t!==void 0&&t>Ct?"warm":""}" style=${`width:${t===void 0?"0%":V(t)}`}></div>
            <div class="trip" style=${`left:${V(o4)}`}></div>
          </div>
          <div class="cap2">Alarm at ${this.tripText()}</div>
        </div>`:b}
    ${o?x`<div class="kd-horn ${e==="test"?"test":""}">${z(j5)}<span>Horn sounding · 85\u00a0dB</span></div>`:b}`}renderControls(){let e=this.mode(),t=this.eid("test"),r=Date.now()<this.confirmUntil,o=this.guided,a=e==="alarm"||e==="sounding"||e==="test",H;if(t)H=x`<button
        class="chip ${r?"confirm":""}"
        title="Sounds every alarm on the interconnect"
        @click=${()=>this.pressTest()}
      >
        ${z(N9)} ${r?"Sound every alarm? Tap again":"Test"}
      </button>`;else{let L=!!o&&!o.done;H=x`<button
        class="chip ${L?"on":""}"
        title="Watch for the alarm while you press TEST on it"
        @click=${()=>this.guidedTest()}
      >
        ${z(N9)} ${L?"Cancel test":"Test"}
        ${L?x`<span class="state">${o?.on?"Received":"Waiting"}</span>`:b}
      </button>`}let V=this.eid("hush")&&a?x`<button class="chip" title="Hush the smart alarm (the HD135F has no hush)" @click=${()=>this.press("hush")}>
            ${z(u0)} Hush
          </button>`:b;return x`<div class="chips">${H}${V}</div>
      <div class="hint">${t?"Test sounds every alarm on the interconnect for a few seconds.":"Test weekly: press and hold TEST on the alarm for 5\xA0seconds. Every alarm on the interconnect sounds."}</div>`}pressTest(){let e=this.eid("test");e&&(Date.now()<this.confirmUntil?(this.confirmUntil=0,this.setPending("test",!0,y7),this.later(y7+200),this.call("button","press",{entity_id:e})):(this.confirmUntil=Date.now()+4e3,this.later(4100),this.bump()))}guidedTest(){this.guided&&!this.guided.done?this.guided=void 0:(this.guided={start:Date.now()},this.later(Zo+200)),this.bump()}press(e){let t=this.eid(e);t&&this.call("button","press",{entity_id:t})}};Z7.styles=[u1,b1,G`${_1(yo)}`,G`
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
    `];var Z0=.4765625,a4=41/64,_0=class{constructor(C,e){this.w=C;this.h=e;this.d=new Uint8Array(C*e)}get(C,e){return C>=0&&e>=0&&C<this.w&&e<this.h?this.d[e*this.w+C]:0}set(C,e,t=1){C=Math.round(C),e=Math.round(e),C>=0&&e>=0&&C<this.w&&e<this.h&&(this.d[e*this.w+C]=t)}rect(C,e,t,r,o=1){for(let a=0;a<r;a++)for(let H=0;H<t;H++)this.set(C+H,e+a,o)}blit(C,e,t){for(let r=0;r<C.h;r++)for(let o=0;o<C.w;o++)C.d[r*C.w+o]&&this.set(e+o,t+r)}clear(){this.d.fill(0)}},A6=class extends _0{constructor(){super(128,64)}};function Lt(i){let C=Math.max(...i.map(t=>t.length)),e=new _0(C,i.length);return i.forEach((t,r)=>{for(let o=0;o<t.length;o++)t[o]==="#"&&e.set(o,r)}),e}var Fo={w:18,h:24,v:5,b:4,mid:9,gap:4,flag:4},Bo={w:12,h:16,v:3,b:3,mid:6,gap:3,flag:2};function Os(i,C){let{w:e,h:t,v:r,b:o,mid:a}=i,H=[0,0,e,o],V=[0,a,e,o],n=[0,t-o,e,o],L=[0,0,r,t],s=[e-r,0,r,t],l=[0,0,r,a+o],d=[e-r,0,r,a+o],p=[0,a,r,t-a],c=[e-r,a,r,t-a],f=e,v;switch(C){case"0":v=[H,n,L,s];break;case"1":f=i.flag+r,v=[[i.flag,0,r,t],[0,0,i.flag,o]];break;case"2":v=[H,d,V,p,n];break;case"3":v=[H,s,[r,a,e-r,o],n];break;case"4":v=[l,V,[e-r,o,r,t-o]];break;case"5":v=[H,l,V,c,n];break;case"6":v=[H,L,V,c,n];break;case"7":v=[H,s,[0,0,r,a]];break;case"8":v=[H,V,n,L,s];break;case"9":v=[H,l,s,V,n];break;case".":f=r,v=[[0,t-o,r,o]];break;case":":f=r-1,v=[[0,a-o-1,r-1,o],[0,t-o*2-1,r-1,o]];break;case"-":f=Math.round(e*.72),v=[[0,a,f,o]];break;case"+":{f=Math.round(e*.72);let h=Math.round((f-r)/2);v=[[0,a,f,o],[h,a-o,r,o*3]];break}case" ":v=[];break;case"\xB0":return Lt([".#######.","#########","#########","###...###","###...###","#########","#########",".#######."]);default:return}let m=new _0(f,t);for(let[h,u,A,y]of v)m.rect(h,u,A,y);return m}var Ts={a:"3:.#####.|.....##*2|.######|##...##*2|.######",b:"0:##.....*3|######.|##...##*5|######.",c:"3:.#####|##....*5|.#####",d:"0:.....##*3|.######|##...##*5|.######",e:"3:.#####.|##...##*2|#######|##.....*2|.######",f:"0:..####|.##...*2|#####.|.##...*6",g:"3:.######|##...##*5|.######|.....##*2|.#####.",h:"0:##.....*3|######.|##...##*6",i:"1:##|..|##*7",j:"1:..##|....|..##*9|###.",k:"0:##.....*3|##...##|##..##.|##.##..|####...|##.##..|##..##.|##...##",l:"0:##*10",m:"3:#########.|##..##..##*6",n:"3:######.|##...##*6",o:"3:.#####.|##...##*5|.#####.",p:"3:######.|##...##*5|######.|##.....*3",q:"3:.######|##...##*5|.######|.....##*3",r:"3:######|##..##|##....*5",s:"3:.######|##.....*2|.#####.|.....##*2|######.",t:"0:.##...*3|#####.|.##...*5|..####",u:"3:##...##*6|.######",v:"3:##...##*4|.##.##.*2|..###..",w:"3:##......##*2|##..##..##*4|.########.",x:"3:##...##*2|.##.##.|..###..|.##.##.|##...##*2",y:"3:##...##*6|.######|.....##*2|.#####.",z:"3:#######|.....##|....##.|..###..|.##....|##.....|#######",A:"0:.#####.|##...##*3|#######|##...##*5",B:"0:######.|##...##*3|######.|##...##*4|######.",C:"0:.######|##.....*8|.######",D:"0:######.|##...##*8|######.",E:"0:#######|##.....*3|######.|##.....*4|#######",F:"0:#######|##.....*3|######.|##.....*5",G:"0:.######|##.....*3|##..###|##...##*4|.######",H:"0:##...##*4|#######|##...##*5",I:"0:######|..##..*8|######",J:"0:.....##*8|##...##|.#####.",K:"0:##...##|##..##.|##.##..|####...|###....|####...|##.##..|##..##.|##...##*2",L:"0:##.....*9|#######",M:"0:###....###|####..####|##.####.##|##..##..##|##......##*6",N:"0:##....##|###...##|####..##|##.##.##|##..####|##...###|##....##*4",O:"0:.#####.|##...##*8|.#####.",P:"0:######.|##...##*3|######.|##.....*5",Q:"0:.#####.|##...##*6|##.#.##|##..##.|.###.##",R:"0:######.|##...##*3|######.|##.##..|##..##.|##...##*3",S:"0:.######|##.....*3|.#####.|.....##*4|######.",T:"0:########|...##...*9",U:"0:##...##*9|.#####.",V:"0:##...##*6|.##.##.*2|..###..*2",W:"0:##......##*4|##..##..##*4|##.####.##|.###..###.",X:"0:##...##*2|.##.##.*2|..###..*2|.##.##.*2|##...##*2",Y:"0:##....##*2|.##..##.*2|..####..|...##...*5",Z:"0:#######|.....##|....##.*2|...##..|..##...|.##....*2|##.....|#######","(":"0:.##|##.*10|.##",")":"0:##.|.##*10|##.","%":"0:###....##|#.#...##.|###...##.|.....##..|....##...|...##....|..##.....|.##...###|.##...#.#|##....###",".":"8:##*2",":":"3:##*2|..*3|##*2","-":"6:#####","+":"4:..##..*2|######|..##..*2","/":"0:....##*2|...##.*2|..##..*2|.##...*2|##....*2"," ":"0:...."},Rs=13,Ht=new Map;function $o(i){if(Ht.has(i))return Ht.get(i);let C=Ts[i],e;if(C){let[t,r]=C.split(":"),o=[];for(let H of r.split("|")){let[V,n]=H.split("*");for(let L=0;L<Number(n??1);L++)o.push(V)}let a=o[0].length;e=new _0(a,Rs),o.forEach((H,V)=>{for(let n=0;n<H.length;n++)H[n]==="#"&&e.set(n,Number(t)+V)})}return Ht.set(i,e),e}var Vt=new Map;function Eo(i,C){if(i==="small")return $o(C)??$o(C.toLowerCase());let e=`${i}${C}`;return Vt.has(e)||Vt.set(e,Os(i==="big"?Fo:Bo,C)),Vt.get(e)}function Do(i){return i==="big"?Fo.gap:i==="med"?Bo.gap:2}function nt(i,C){let e=0,t=0;for(let r of C){let o=Eo(i,r);o&&(e+=o.w,t++)}return t?e+Do(i)*(t-1):0}function zo(i,C,e,t,r){let o=Do(C),a=t;for(let H of e){let V=Eo(C,H);V&&(i.blit(V,a,r),a+=V.w+o)}return a-o}function S0(i,C,e,t,r,o){let a=nt(C,e),H=o==="left"?t:o==="center"?Math.round(t-a/2):t-a;zo(i,C,e,H,r)}function _7(i,C,e,t=i/2,r=C/2){let o=new _0(i,C);for(let a=0;a<C;a++)for(let H=0;H<i;H++){let V=(H+.5-t)*Z0,n=(a+.5-r)*a4;e(V,n)&&o.set(H,a)}return o}function Ps(i,C,e,t,r,o){let a=r-e,H=o-t,V=Math.max(0,Math.min(1,((i-e)*a+(C-t)*H)/(a*a+H*H)));return Math.hypot(i-e-V*a,C-t-V*H)}function ko(i,C,e,t){return(r,o)=>{let a=Math.hypot(r,o);if(a<=i)return!0;if(a<C||a>e)return!1;for(let H=0;H<8;H++){let V=H*Math.PI/4,n=Math.cos(V),L=Math.sin(V);if(Ps(r,o,n*C,L*C,n*e,L*e)<=t/2)return!0}return!1}}function Fs(i=1){let C=[[-.6,-1.9,5],[-5.7,1.1,3],[4.5,.2,3.9]];return(e,t,r=0)=>{if(e/=i,t/=i,t>4.1+r)return!1;for(let[o,a,H]of C)if(Math.hypot(e-o,t-a)<=H+r)return!0;return t>=.9-r&&e>=-5.7&&e<=4.5}}var w7=50,$7=40,Oo=new Map;function Bs(i){let C=Oo.get(i);if(C)return C;let e=Fs(),t;switch(i){case"clear":t=_7(w7,$7,ko(4.1,6.1,8.9,1.15),25,18);break;case"partly":{let r=ko(3.4,5,7.3,1);t=_7(w7,$7,(o,a)=>{let H=o-2.9,V=a-3.6;return e(H,V)?!0:e(H,V,.9)?!1:r(o+4.6,a+3.5)},25,17);break}case"cloudy":t=_7(w7,$7,(r,o)=>e(r,o),25,20);break;case"rain":case"thunder":case"snow":{if(t=_7(w7,$7,(r,o)=>e(r,o),25,13),i==="rain"||i==="thunder"){let r=i==="rain"?[-7,-2.5,2,6.5]:[-8,6.5];for(let o of r)for(let a=0;a<5;a++){let H=22+a*3+(o>0?1:0),V=25+o/Z0-a*1.4;t.set(V,H),t.set(V-.6,H+1)}}if(i==="thunder"){let r=[[-.2,-.8],[2.6,-.8],[1,2.9],[3,2.9],[-2.4,9.6],[-.9,4.6],[-2.8,4.6]],o=(a,H)=>{let V=!1;for(let n=0,L=r.length-1;n<r.length;L=n++){let[s,l]=r[n],[d,p]=r[L];l>H!=p>H&&a<(d-s)*(H-l)/(p-l)+s&&(V=!V)}return V};t.blit(_7(w7,$7,o,25,20),0,0)}if(i==="snow"){let r=[[13,25],[24,24],[35,25],[18,31],[30,32],[12,36],[23,37],[36,36]];for(let[o,a]of r)t.set(o,a),t.set(o-1,a),t.set(o+1,a),t.set(o,a-1),t.set(o,a+1)}break}}return Oo.set(i,t),t}var To=Lt(["...#########...##...",".############.####..","#############.#####.","#############..####.",".###.....####.####..","..........###..##..."]);function Es(i){let C=new _0(i.w,i.h);for(let e=0;e<i.h;e++)for(let t=0;t<i.w;t++)i.get(t,e)&&C.set(t,i.h-1-e);return C}var Ro=Lt(["##############..","##..........##..","##..........####","##..........####","##..........##..","##############.."]);function h6(i,C){if(C==="kg")return(Math.round(i*10)/10).toFixed(1);let e=C==="st"?i*14:i,t=Math.round(e*5)/5;if(C==="lb")return t.toFixed(1);let r=Math.floor(t/14+1e-6),o=t-r*14;return`${r}:${o<9.95?" ":""}${o.toFixed(1)}`}var Po=i=>i==="st"?"st lb":i;function st(i,C){switch(i.clear(),C.kind){case"weight":{C.name&&zo(i,"small",C.name,1,2),S0(i,"small",Po(C.unit),64,2,"center"),C.digits!==void 0&&S0(i,"big",C.digits,nt("big",C.digits)>110?127:111,23,"right"),C.battery==="low"?i.blit(Ro,1,55):C.battery==="low-off"&&(i.blit(Ro,1,55),i.rect(4,57,3,2));break}case"value":S0(i,"small",C.label,64,2,"center"),S0(i,"big",C.value??"--.-",64,23,"center");break;case"trend":S0(i,"small",Po(C.unit),64,2,"center"),C.delta&&S0(i,"med",C.delta,126,17,"right"),Ds(i,C.points,C.unit);break;case"steps":{i.blit(To,62,2),i.blit(Es(To),46,10);let e=C.steps===void 0?"----":String(Math.max(0,Math.round(C.steps))),t=nt("big",e)<=124;S0(i,t?"big":"med",e,64,t?23:27,"center");let r=22,o=84,a=C.steps===void 0?0:Math.max(0,Math.min(1,C.steps/Math.max(1,C.goal))),H=Math.round(o*a);i.rect(r,54,o,1),i.rect(r,52,H,5);break}case"weather":C.slots.forEach((e,t)=>{let r=t===0?32:96;i.blit(Bs(e.icon),r-25,0),e.temp!==void 0&&S0(i,"med",`${Math.round(e.temp)}\xB0`,r,46,"center")});break}}function Ds(i,C,e){let t=C.length;if(!t)return;let r=35,o=56,a=Math.min(...C),H=Math.max(...C),V=e==="kg"?1:2;if(H-a<V){let l=(H+a)/2;a=l-V/2,H=l+V/2}let n=t>1?119/(t-1):0,L=C.map((l,d)=>Math.round(t>1?1+d*n:61)),s=C.map(l=>Math.round(o-(l-a)/(H-a)*(o-r)));for(let l=0;l+1<t;l++){let d=(L[l]+3)*Z0,p=(s[l]+2)*a4,c=(L[l+1]+3)*Z0,f=(s[l+1]+2)*a4,v=Math.hypot(c-d,f-p),m=Math.max(1,Math.round(v/1.3));for(let h=1;h<m;h++){let u=Math.round((d+(c-d)*h/m)/Z0-.5),A=Math.round((p+(f-p)*h/m)/a4-.5),y=(Z,_)=>u>=Z-1&&u<=Z+6&&A>=_-1&&A<=_+4;y(L[l],s[l])||y(L[l+1],s[l+1])||i.set(u,A)}}for(let l=0;l<t;l++)i.rect(L[l],s[l],6,4)}function Io(i,C,e){let t="";for(let r=0;r<64;r++){let o=0;for(;o<128;){let a=i[r*128+o];if(a>C&&a<=e){let H=o+1;for(;H<128;){let V=i[r*128+H];if(!(V>C&&V<=e))break;H++}t+=`M${o} ${r}h${H-o}v1h${o-H}z`,o=H}else o++}}return t}var No={w:1247,h:1123},V4=[560,400],c3=325,zs=15,P1=c3/2,Wo={w:4.3},Go={y:152.5,h:20},H4={r:46.5/2},p3={x:P1-66.5/2,y:16.3,w:66.5,h:44,r:2},Uo={x:P1-61/2,y:p3.y+(p3.h-41)/2},Mt={y:308.3,w:27.5,size:7},Ko=360/c3,Is=V4[0]-360-16,Ns=20,qo={black:{glass:[[0,"#55627a"],[.42,"#4b5668"],[.6,"#3f4858"],[.8,"#2f3542"],[1,"#1d212a"]],strip:["#000",.55],window:"#0b0c0e",logo:"#7f848d",rim:"#14171b",hairline:["rgba(235,240,246,0.85)","rgba(200,208,218,0.35)"],sheen:1},white:{glass:[[0,"#f0f1f3"],[.5,"#eaebed"],[1,"#dfe0e3"]],strip:["#fff",.5],window:"#060606",logo:"#9d9d9d",rim:"#b4b8bd",hairline:["rgba(255,255,255,0.95)","rgba(255,255,255,0.6)"],sheen:.55}},f6=(i=0)=>{let C=zs-i,e=i,t=c3-i;return`M${e+C} ${e}H${t-C}A${C} ${C} 0 0 1 ${t} ${e+C}V${t-C}A${C} ${C} 0 0 1 ${t-C} ${t}H${e+C}A${C} ${C} 0 0 1 ${e} ${t-C}V${e+C}A${C} ${C} 0 0 1 ${e+C} ${e}Z`};function Ws(){let i=[],e=H4.r+.2;for(let t=0;t<120;t++){let r=t/120*Math.PI*2,o=(t+1.6)/120*Math.PI*2,a=(r+o)/2,H=166+50*Math.cos(3*(a-15*Math.PI/180))+6*Math.cos(a-.9),V=Math.round(Math.max(0,Math.min(255,H))),n=`M${P1} ${P1}L${(P1+e*Math.cos(r)).toFixed(2)} ${(P1+e*Math.sin(r)).toFixed(2)}A${e} ${e} 0 0 1 ${(P1+e*Math.cos(o)).toFixed(2)} ${(P1+e*Math.sin(o)).toFixed(2)}Z`;i.push([n,`rgb(${V},${V},${Math.max(0,V-3)})`])}return i}var Gs=Ws(),Us=Array.from({length:46},(i,C)=>{let e=1.2+C*.48,t=Math.sin(C*12.9898)*43758.5453,r=t-Math.floor(t);return{r:e,light:r>.5,o:.03+r*.05}});function qs(i){let C=e=>`url(#${i(e)})`;return g`
    <!-- the disc stands a little proud of the glass -->
    <circle cx=${P1+.5} cy=${P1+1.3} r=${H4.r+.4} fill="#000" opacity="0.45" filter=${C("discShadow")} />
    <g clip-path=${C("discClip")}>
      ${Gs.map(([e,t])=>g`<path d=${e} fill=${t} />`)}
      ${Us.map(e=>g`<circle cx=${P1} cy=${P1} r=${e.r} fill="none" stroke=${e.light?"#fff":"#000"} stroke-opacity=${e.o.toFixed(3)} stroke-width="0.22" />`)}
      <circle cx=${P1} cy=${P1} r=${H4.r} fill=${C("discDome")} />
    </g>
    <!-- turned edge: dark where it faces away from the light, bright where it catches it -->
    <circle cx=${P1} cy=${P1} r=${H4.r-.3} fill="none" stroke=${C("discRim")} stroke-width="0.7" />
    <circle cx=${P1} cy=${P1} r=${H4.r-.05} fill="none" stroke="#2a2d31" stroke-opacity="0.55" stroke-width="0.18" />`}function Ks(i,C){let e=o=>`url(#${C(o)})`,t=i.lcdStyle==="render",r=t?"#ffffff":"#eef5ff";return g`
    <g class="lcd" transform=${`translate(${Uo.x} ${Uo.y}) scale(${Z0} ${a4})`}>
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
    </g>`}function jo(i,C){let e=n=>`${C}-${n}`,t=n=>`url(#${e(n)})`,r=qo[i.finish]??qo.black,o=f6(),a=i.dark?.62:.34,H=g`
    ${i.trace?null:g`
        <!-- floor shadow: a wide soft one and a tight contact line under the bevel -->
        <path d=${f6(-1)} transform="translate(0 7)" fill="#000" opacity=${a} filter=${t("shadowWide")} />
        <path d=${o} transform="translate(0 1.6)" fill="#000" opacity=${a+.1} filter=${t("shadowTight")} />`}

    <!-- tempered glass -->
    <path d=${o} fill=${t("glass")} />
    <path d=${o} fill=${t("falloff")} />
    <g clip-path=${t("glassClip")}>
      <!-- matte strips printed under the glass -->
      <rect x=${P1-Wo.w/2} y="0" width=${Wo.w} height=${c3} fill=${r.strip[0]} opacity=${r.strip[1]} />
      <rect x="0" y=${Go.y} width=${c3} height=${Go.h} fill=${r.strip[0]} opacity=${r.strip[1]} />
    </g>

    <!-- display window -->
    <rect x=${p3.x} y=${p3.y} width=${p3.w} height=${p3.h} rx=${p3.r} fill=${r.window} />
    ${Ks(i,e)}

    <!-- logotype, printed over the strip -->
    <text x=${P1} y=${Mt.y} text-anchor="middle" textLength=${Mt.w} lengthAdjust="spacingAndGlyphs"
      font-family="'Montserrat','Avenir Next','Avenir','Century Gothic','Helvetica Neue',Arial,sans-serif"
      font-size=${Mt.size} font-weight="400" fill=${r.logo}>withings</text>

    ${qs(e)}

    <!-- the glass surface: a restrained sheen over everything under it -->
    <path d=${o} fill=${t("sheen")} opacity=${r.sheen} />
    <!-- polished bevel: a dark outer rim and a light hairline just inside it -->
    <path d=${f6(.35)} fill="none" stroke=${r.rim} stroke-width="0.7" />
    <path d=${f6(1.05)} fill="none" stroke=${t("hairline")} stroke-width="0.55" />`,V=`translate(141 146) scale(${967.5/c3} ${957.5/c3})`;return x`<svg viewBox=${i.trace?`0 0 ${No.w} ${No.h}`:`0 0 ${V4[0]} ${V4[1]}`}
    preserveAspectRatio="xMidYMid meet" role="img" aria-label="Withings Body+ scale, seen from above">
    <defs>
      <linearGradient id=${e("glass")} x1="0" x2="0" y1="0" y2="1">
        ${r.glass.map(([n,L])=>g`<stop offset=${n} stop-color=${L} />`)}
      </linearGradient>
      <!-- slightly darker towards the sides, as under a broad overhead light -->
      <radialGradient id=${e("falloff")} cx="0.5" cy="0.3" r="0.85">
        <stop offset="0.55" stop-color="#000" stop-opacity="0" />
        <stop offset="1" stop-color="#000" stop-opacity=${i.finish==="white"?.05:.18} />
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
      <clipPath id=${e("discClip")}><circle cx=${P1} cy=${P1} r=${H4.r} /></clipPath>
    </defs>
    <g transform=${i.trace?V:`translate(${Is} ${Ns}) scale(${Ko})`}>${H}</g>
  </svg>`}function Qo(i,C){let e=t=>i.querySelector(t);e(".lcd-bl")?.setAttribute("opacity",C.backlight.toFixed(3)),e(".lcd-grid")?.setAttribute("opacity",C.grid.toFixed(2)),C.paths.forEach((t,r)=>e(`.lcd-l${r+1}`)?.setAttribute("d",t))}function Yo(i){let C=i.querySelector(".stage > svg");if(!C)return 0;let e=C.getBoundingClientRect().width,t=typeof devicePixelRatio=="number"?devicePixelRatio:1;return e/V4[0]*Ko*Z0*t}var m3="demo_withings_account",Xo="demo_withings_bodyplus",Jo="demo_met_home",js="weather.forecast_home",x2="sensor.withings_",Qs=`${x2}weight`,Ys="sensor.body_battery",ea=.45359237;function i0(i){let C=Math.sin(i*12.9898+78.233)*43758.5453;return C-Math.floor(C)}var C0=i=>(Math.round(i*100)/100).toFixed(2);function ta(i,C){let e=i*C/100,t=i-e,r=.049*t;return{fat:e,lean:t,bone:r,muscle:t-r,water:.728*t}}function Xs(i){let C=[],e=new Date(i);e.setHours(0,0,0,0);for(let t=60;t>=0;t--){if(t>0&&i0(t*3.1)<.16)continue;let r=e.getTime()-t*864e5+(6.5+i0(t*7.7)*1.4)*36e5;if(r>i-15*6e4)continue;let o=72.43+t*.03+(i0(t*1.37)-.5)*.55+Math.sin(t/6)*.18;C.push({t:r,kg:Math.round(o*100)/100})}return C}function Js(i,C,e,t){let r=[],o=Math.ceil(C/36e5)*36e5,a=0,H;for(let V=o;V+36e5<=e;V+=36e5){for(;a<i.length&&i[a].t<=V;)H=i[a++].kg;if(H===void 0)continue;let n=H,L=H,s=0,l=V,d=H;for(;a<i.length&&i[a].t<V+36e5;)s+=d*(i[a].t-l),l=i[a].t,d=i[a].kg,n=Math.min(n,d),L=Math.max(L,d),a++;s+=d*(V+36e5-l),H=d,r.push({start:V,end:V+36e5,mean:t(s/36e5),min:t(n),max:t(L)})}return r}function eM(i){let C=[],e=Math.floor(i/36e5)*36e5;for(let t=0;t<48;t++){let r=new Date(e+t*36e5),o=r.getHours(),a=52+9*Math.sin((o-9)/24*2*Math.PI)+(i0(t)-.5)*2,H=o>=6&&o<12?o<9?"cloudy":"partlycloudy":o>=12&&o<19?"sunny":"clear-night";C.push({datetime:r.toISOString(),condition:H,temperature:Math.round(a),precipitation_probability:5,humidity:60})}return C}function ra(i={}){let C=i.unit??"kg",e=v=>C==="lb"?v/ea:v,t=Date.now(),r=Xs(t),o=r[r.length-1].kg,a=19.2,H=ta(o,a),V=Y(m3,"Withings","","Withings",{model:null,identifiers:[["withings","12345678"]]}),n=Y(Xo,"Withings","Body+","Body+",{via_device_id:m3,identifiers:[["withings","f998be4b9ccc9e136fd8cd8e8e344c31ec3b271d"]]}),L=Y(Jo,"Met.no","Forecast","Forecast Home",{entry_type:"service"}),s=(v,m,h,u,A={})=>({entity_id:`${x2}${v}`,state:C0(e(h)),attributes:{friendly_name:`Withings ${m}`,unit_of_measurement:C,device_class:"weight",state_class:"measurement",...A},reg:{device_id:m3,translation_key:u}}),l=[s("weight","Weight",o),s("fat_mass","Fat mass",H.fat,"fat_mass"),s("fat_free_mass","Fat free mass",H.lean,"fat_free_mass"),s("muscle_mass","Muscle mass",H.muscle,"muscle_mass"),s("bone_mass","Bone mass",H.bone,"bone_mass"),s("hydration","Hydration",H.water,"hydration"),s("weight_goal","Weight goal",70,"weight_goal"),{entity_id:`${x2}fat_ratio`,state:C0(a),attributes:{friendly_name:"Withings Fat ratio",unit_of_measurement:"%",state_class:"measurement"},reg:{device_id:m3,translation_key:"fat_ratio"}},{entity_id:`${x2}height`,state:"1.78",attributes:{friendly_name:"Withings Height",unit_of_measurement:"m",device_class:"distance",state_class:"measurement"},reg:{device_id:m3,translation_key:"height"}},{entity_id:`${x2}steps_today`,state:"6412",attributes:{friendly_name:"Withings Steps today",unit_of_measurement:"steps",state_class:"total"},reg:{device_id:m3,translation_key:"activity_steps_today"}},{entity_id:`${x2}step_goal`,state:"10000",attributes:{friendly_name:"Withings Step goal",unit_of_measurement:"steps",state_class:"measurement"},reg:{device_id:m3,translation_key:"step_goal"}},{entity_id:Ys,state:"high",attributes:{friendly_name:"Body+ Battery",device_class:"enum",options:["low","medium","high"]},reg:{device_id:Xo,translation_key:"battery"}},{entity_id:js,state:"partlycloudy",attributes:{friendly_name:"Forecast Home",temperature:51,temperature_unit:"\xB0F",humidity:62,supported_features:3},reg:{device_id:Jo,platform:"met"}}],d=0,p=i.firstWeighIn??6,c=6412,f=0;return{platform:"withings",device:n,extraDevices:[V,L],entities:l,tick(v,m){d+=m,c+=m*(.6+i0(Math.floor(d))*1.6),v.set(`${x2}steps_today`,String(Math.round(c))),p>0&&d>=p&&(p=d+70+i0(++f)*30,o=Math.round((o-.04+(i0(f*5.3)-.5)*.5)*100)/100,a=Math.round((a-.03+(i0(f*9.1)-.5)*.4)*100)/100,tM((h,u)=>v.set(h,u),o,a,e),r.push({t:Date.now(),kg:o}))},ws(v,m){if(m.type==="recorder/statistics_during_period"){let h=new Date(m.start_time).getTime(),u={};for(let A of m.statistic_ids)if(A===Qs){let y=m.units?.mass==="lb"?Z=>Z/ea:Z=>Z;u[A]=Js(r,h,Date.now(),y)}else if(A===`${x2}steps_today`){let y=[],Z=new Date(h);Z.setHours(0,0,0,0);for(let _=Z.getTime();_<Date.now();_+=864e5){let S=_+864e5>Date.now();y.push({start:_,end:_+864e5,change:S?c:Math.round(6200+i0(_/864e5)*5200)})}u[A]=y}return Object.keys(u).length?u:void 0}if(m.type==="call_service"&&m.domain==="weather"&&m.service==="get_forecasts"){if(m.service_data?.type!=="hourly")throw new Error("not supported");let h=[].concat(m.target?.entity_id??[])[0];return{context:{id:"demo"},response:{[h]:{forecast:eM(Date.now())}}}}}}}function tM(i,C,e,t){let r=ta(C,e);i(`${x2}weight`,C0(t(C))),i(`${x2}fat_ratio`,C0(e)),i(`${x2}fat_mass`,C0(t(r.fat))),i(`${x2}fat_free_mass`,C0(t(r.lean))),i(`${x2}muscle_mass`,C0(t(r.muscle))),i(`${x2}bone_mass`,C0(t(r.bone))),i(`${x2}hydration`,C0(t(r.water)))}var rM=["fat","water","bone","muscle","weather","trend","steps"],s2={on:.35,settle:1.55,blink:1.8,blinkLen:.22,weight:4.6,screen:2.6,off:.9},CM=.035,iM=.06,lt=[.52,.48],oM="\xA0",u3={kg:1,g:.001,lb:.45359237,oz:.028349523,st:6.35029318},Ca={m:1,cm:.01,mm:.001,in:.0254,ft:.3048},dt={sunny:"clear","clear-night":"clear",partlycloudy:"partly",cloudy:"cloudy",fog:"cloudy",windy:"cloudy","windy-variant":"cloudy",exceptional:"cloudy",rainy:"rain",pouring:"rain",hail:"rain",lightning:"thunder","lightning-rainy":"thunder",snowy:"snow","snowy-rainy":"snow"},aM={clear:1,partly:1.1,cloudy:1.2,rain:1.6,snow:1.7,thunder:2},n4=["withings"],y5=(i,C)=>({domains:["sensor"],platforms:n4,keys:i,patterns:[C]});function HM(i){let C=Math.sin(i*12.9898+78.233)*43758.5453;return C-Math.floor(C)}var VM=i=>1-Math.pow(1-Math.max(0,Math.min(1,i)),3),nM=i=>{let C=Math.max(0,Math.min(1,i));return C*C*(3-2*C)},x6=class x6 extends M1{constructor(){super(...arguments);this.primaryRole="weight";this.viewBox=V4;this.defaultName="Withings Body+";this.roleSpecs={fat_ratio:{...y5(["fat_ratio"],/fat_ratio$/),units:["%"]},fat_mass:y5(["fat_mass"],/(^|_)fat_mass$/),fat_free_mass:y5(["fat_free_mass"],/fat_free_mass$/),muscle_mass:y5(["muscle_mass"],/(^|_)muscle_mass$/),bone_mass:y5(["bone_mass"],/bone_mass$/),hydration:y5(["hydration"],/hydration$/),height:y5(["height"],/(^|_)height$/),steps:y5(["activity_steps_today"],/steps_today$/),step_goal:y5(["step_goal"],/step_goal$/),weight_goal:y5(["weight_goal"],/weight_goal$/),battery:{domains:["sensor"],platforms:n4,keys:["battery"],patterns:[/battery$/]},weight:{domains:["sensor"],platforms:n4,deviceClasses:["weight"],patterns:[/(^|_)weight$/],names:[/\bweight$/i],units:Object.keys(u3),filter:e=>!e.reg?.translation_key}};this.statsAt=0;this.statsSig="";this.session=[];this.target=new A6;this.level=new Float32Array(8192);this.backlight=0;this.paths=["","","",""];this.grid=0;this.settling=!1;this.screenKey=""}static getConfigElement(){return document.createElement("withings-body-plus-card-editor")}static getStubConfig(e){return w1(e,n4,t=>t.model==="body+"||/\bbody\+/.test(t.name))}getCardSize(){return 8}demoFixture(){return ra()}hasPower(){return!1}isOn(){return!!this.seq}defaultDevice(e){let t=j1(e,n4,o=>o.model==="body+")[0];return t||Object.values(e.entities??{}).find(o=>o.platform==="withings"&&o.entity_id.startsWith("sensor.")&&/_weight$/.test(o.entity_id)&&!o.translation_key)?.device_id}extraCandidates(e){let t=this.deviceId?e.devices?.[this.deviceId]:void 0;if(!t)return[];if(t.via_device_id&&e.devices?.[t.via_device_id])return G2(e,t.via_device_id);let r=this.scaleFor(e,t.id);return r?G2(e,r):[]}scaleFor(e,t){let r=j1(e,n4,()=>!0),o=r.filter(H=>e.devices?.[H]?.via_device_id===t),a=H=>/^body/i.test(e.devices?.[H]?.model??"");return o.find(a)??r.find(H=>(e.devices?.[H]?.model??"").toLowerCase()==="body+")}accountDevice(){let e=this.eid("weight");return e?this.h?.entities?.[e]?.device_id:void 0}weatherId(){return this._config?.weather||this._config?.entities?.weather||void 0}unitOf(e){return this.ent(e)?.attributes.unit_of_measurement}massUnit(){let e=this.unitOf("weight");return e&&u3[e]?e:"kg"}lcdUnit(){let e=this.massUnit();return e==="lb"||e==="st"?e:"kg"}toLcd(e,t=this.lcdUnit()){return e*u3[this.massUnit()]/u3[t]}weight(){return this.num("weight")}mass(e){let t=this.num(e),r=u3[this.unitOf(e)??"kg"],o=u3[this.massUnit()];return t===void 0||!r||!o?void 0:t*r/o}fatPct(){let e=this.num("fat_ratio");if(e!==void 0)return e;let t=this.mass("fat_mass"),r=this.weight();return t!==void 0&&r?t/r*100:void 0}waterPct(){let e=this.mass("hydration"),t=this.weight();return e!==void 0&&t?e/t*100:void 0}bmi(){let e=this.weight(),t=this.num("height"),r=Ca[this.unitOf("height")??"m"];if(e===void 0||t===void 0||!r)return;let o=t*r;return o>.5?e*u3[this.massUnit()]/(o*o):void 0}stepGoal(){return this.num("step_goal")??1e4}batteryLow(){return this.st("battery")==="low"}shortname(){let e=this._config?.shortname?.trim();if(e)return e.slice(0,3);let t=this.accountDevice(),r=t?this.h?.devices?.[t]:void 0,o=(r?.name_by_user||r?.name||"").trim(),a=o&&!/^withings\b/i.test(o)?o:this.h?.user?.name;if(!a)return;let H=a.normalize("NFD").replace(new RegExp("\\p{M}","gu"),"").replace(/[^A-Za-z ]+/g," ").trim().split(/\s+/).filter(Boolean);if(!H.length)return;let V=H.length>1?H[0][0]+H[H.length-1].slice(0,2):H[0].slice(0,3);return V.charAt(0).toUpperCase()+V.slice(1).toLowerCase()}static levelsFrom(e){let t=[],r,o;for(let a of e){let H=typeof a.mean=="number"?a.mean:void 0;if(H===void 0)continue;let V=typeof a.min=="number"?a.min:H;if((typeof a.max=="number"?a.max:H)-V>.001){o??=a.start;continue}(r===void 0||Math.abs(H-r)>.001)&&(t.push({t:o??a.start,v:H,precise:!1}),r=H),o=void 0}return t}history(){let e=[...this.levels??[]],t=.004;for(let a of this.session){let H=e[e.length-1];(!H||a.t>H.t&&(Math.abs(a.v-H.v)>t||a.t-H.t>36e5))&&e.push(a)}let r=this.weight(),o=this.ent("weight");if(r!==void 0&&o){let a=Date.parse(o.last_changed),H=e[e.length-1];!H||Math.abs(H.v-r)>t?e.push({t:Number.isFinite(a)?a:Date.now(),v:r,precise:!0}):!H.precise&&Number.isFinite(a)&&a>=H.t&&a<H.t+36e5&&(e[e.length-1]={...H,t:a,precise:!0})}return e}latest(){let e=this.history();return{at:e[e.length-1],prev:e[e.length-2]}}whenText(e){let t=this.h?.locale?.language||void 0,r=new Date(e.t),o=new Date(e.t);o.setHours(0,0,0,0);let a=Math.round((_2(0).getTime()-o.getTime())/864e5),H;try{H=e.precise?r.toLocaleTimeString(t,{hour:"numeric",minute:"2-digit"}):`~${r.toLocaleTimeString(t,{hour:"numeric"})}`}catch{H=`${r.getHours()}:${String(r.getMinutes()).padStart(2,"0")}`}if(H=H.replace(/\s/g,oM),a<=0)return`Today, ${H}`;if(a===1)return`Yesterday, ${H}`;try{return a<7?`${r.toLocaleDateString(t,{weekday:"long"})}, ${H}`:r.toLocaleDateString(t,{day:"numeric",month:"short",year:a>300?"numeric":void 0})}catch{return r.toDateString()}}signed(e,t=1){let r=this.fmt(Math.abs(e),t);return e>0?`+${r}`:e<0?`\u2212${r}`:r}willUpdate(e){super.willUpdate(e),this.detectWeighIn(),this.maybeFetchStats()}async maybeFetchStats(){let e=this.h,t=this.eid("weight");if(!e||!t||!e.states[t])return;let r=this.massUnit(),o=this.eid("steps"),a=`${t}|${r}|${o}`;if(!(a===this.statsSig&&Date.now()-this.statsAt<30*6e4)){this.statsSig=a,this.statsAt=Date.now();try{let H=new Date(Date.now()-5184e6),V=await K2(e,[t],H,"hour",["mean","min","max"],30*6e4,{mass:r});if(a!==this.statsSig)return;if(this.levels=x6.levelsFrom(V[t]??[]),o){let n=await K2(e,[o],_2(2),"day",["change"],18e5);if(a!==this.statsSig)return;let L=_2(1).toDateString(),s=(n[o]??[]).find(l=>h0(l.start,e.config.time_zone).toDateString()===L);this.stepsYesterday=typeof s?.change=="number"?s.change:void 0}this.bump()}catch(H){console.debug("[animated-appliances] withings statistics unavailable",H)}}}async fetchForecast(){let e=this.h,t=this.weatherId();if(!(!e||!t||!e.states[t])&&!(this.forecast?.id===t&&Date.now()-this.forecast.at<30*6e4)){for(let r of["hourly","twice_daily","daily"])try{let a=(await e.callWS({type:"call_service",domain:"weather",service:"get_forecasts",service_data:{type:r},target:{entity_id:t},return_response:!0}))?.response?.[t]?.forecast;if(Array.isArray(a)&&a.length){this.forecast={id:t,at:Date.now(),kind:r,list:a};return}}catch{}this.forecast={id:t,at:Date.now(),kind:"none",list:[]}}}weatherSlots(){let e=this.weatherId(),t=e?this.h?.states[e]:void 0;if(!t||!o1(t))return;let o=_2(new Date().getHours()>=19?-1:0),a=o.getTime()+864e5,H=this.forecast?.id===e?this.forecast:void 0,V=s=>{let l=new Map;for(let d of s){let p=dt[d]??"cloudy";l.set(p,(l.get(p)??0)+aM[p])}return[...l.entries()].sort((d,p)=>p[1]-d[1])[0]?.[0]??"cloudy"},n=s=>Number.isFinite(Number(s))&&s!==null&&s!==""?Number(s):void 0,L=()=>({icon:dt[t.state]??"cloudy",temp:n(t.attributes.temperature)});if(H?.kind==="hourly"){let s=(p,c)=>{let f=H.list.filter(m=>{let h=new Date(m.datetime);return h.getTime()>=o.getTime()&&h.getTime()<a&&h.getHours()>=p&&h.getHours()<c});if(!f.length)return;let v=f.map(m=>n(m.temperature)).filter(m=>m!==void 0);return{icon:V(f.map(m=>m.condition)),temp:v.length?v.reduce((m,h)=>m+h,0)/v.length:void 0}},l=s(6,12)??L(),d=s(12,21)??l;return[l,d]}if(H&&H.list.length){let s=H.list.find(c=>{let f=new Date(c.datetime).getTime();return f>=o.getTime()&&f<a&&c.is_daytime!==!1})??H.list[0],l=n(s.temperature),d=n(s.templow),p=dt[s.condition]??"cloudy";return l!==void 0&&d!==void 0?[{icon:p,temp:d+(l-d)*.45},{icon:p,temp:d+(l-d)*.9}]:[{icon:p,temp:l},{icon:p,temp:l}]}}detectWeighIn(){let e=this.h;if(!e)return;let t=["weight","fat_ratio","fat_mass","muscle_mass","bone_mass","hydration"],r=new Map;for(let V of t){let n=this.eid(V);n&&r.set(n,e.states[n])}let o=this.prevSnap;if(this.prevSnap=r,!o)return;let a=!1;for(let[V,n]of r){let L=o.get(V);if(!n||!L||n===L||!o1(n)||!o1(L)||n.state===L.state||n.attributes.unit_of_measurement!==L.attributes.unit_of_measurement)continue;let s=Date.parse(n.last_changed);Number.isFinite(s)&&Math.abs(Date.now()-s)>30*6e4||(a=!0)}if(!a)return;let H=this.weight();H!==void 0&&(this.session=[...this.session.slice(-7),{t:Date.now(),v:H,precise:!0}]),clearTimeout(this.startTimer),this.startTimer=setTimeout(()=>this.play(!1),900)}screenList(){let e=this._config?.screens;return Array.isArray(e)?e.filter(t=>typeof t=="string"):rM}buildScreens(e){let t=[],r=e==="st"?"lb":e,o=H=>(Math.round(H*10)/10).toFixed(1),a=H=>{let V=this.mass(H);return V===void 0?void 0:this.toLcd(V,r)};for(let H of this.screenList())switch(H){case"fat":{let V=this.fatPct();V!==void 0&&t.push({kind:"value",label:"fat (%)",value:o(V)});break}case"water":{let V=this.waterPct();V!==void 0&&t.push({kind:"value",label:"water (%)",value:o(V)});break}case"bone":{let V=a("bone_mass");V!==void 0&&t.push({kind:"value",label:`bone (${r})`,value:o(V)});break}case"muscle":{let V=a("muscle_mass");V!==void 0&&t.push({kind:"value",label:`muscle (${r})`,value:o(V)});break}case"bmi":{let V=this.bmi();V!==void 0&&t.push({kind:"value",label:"BMI",value:o(V)});break}case"weather":{let V=this.weatherId();V&&o1(this.h?.states[V])&&t.push("weather");break}case"trend":{let V=this.history().slice(-8);if(V.length>=2){let n=e==="kg"?.1:.2,L=d=>e==="st"?this.toLcd(d,"lb"):this.toLcd(d,e),s=Math.round((L(V[V.length-1].v)-L(V[V.length-2].v))/n)*n,l=Math.abs(s)<1e-6?"0.0":`${s>0?"+":"-"}${Math.abs(s).toFixed(1)}`;t.push({kind:"trend",unit:e,points:V.map(d=>L(d.v)),delta:l})}break}case"steps":{let V=this.stepsYesterday??this.num("steps");V!==void 0&&t.push({kind:"steps",steps:V,goal:this.stepGoal()});break}}return t}play(e){if(clearTimeout(this.startTimer),!this.animationsEnabled||!this.h)return;let t=this.lcdUnit(),r=this.buildScreens(t);r.includes("weather")&&this.fetchForecast(),this.grid=this.gridFor(),this.level.fill(0),this.screenKey="";let o=this.weight();this.seq={t0:performance.now(),seed:Math.floor(Math.random()*1e6),unit:t,weight:o===void 0?void 0:this.toLcd(o,t),name:this.shortname(),lowBattery:this.batteryLow(),replay:e,screens:r,total:s2.weight+r.length*s2.screen+s2.off},this.bump()}handleStageTap(){let e=this._config?.stage_tap;return e==="more-info"||e==="none"||!this.animationsEnabled?!1:(this.play(!0),!0)}settleDigits(e,t){let r=e.weight;if(r===void 0)return;if(t>=s2.settle)return h6(r,e.unit);let o=Math.floor(t/.125),a=o*.125,H=e.unit==="kg"?.8:e.unit==="lb"?1.8:.13,V=-H*Math.exp(-a/.2),n=(HM(e.seed+o)*2-1)*H*.6*Math.exp(-a/.42);return h6(Math.max(0,r+V+n),e.unit)}screenAt(e,t){if(t<s2.weight){let H=t>=s2.blink&&t<s2.blink+s2.blinkLen,V;return e.lowBattery&&(V=t%(lt[0]+lt[1])<lt[0]?"low-off":"low"),{kind:"weight",unit:e.unit,digits:H?"":this.settleDigits(e,t)??"--.-",name:t>=s2.blink+s2.blinkLen?e.name:void 0,battery:V}}if(!e.screens.length)return this.screenAt(e,s2.weight-.01);let r=Math.min(e.screens.length-1,Math.floor((t-s2.weight)/s2.screen)),o=e.screens[r];if(o!=="weather")return o;let a=this.weatherSlots();return a?{kind:"weather",slots:a}:{kind:"weather",slots:[{icon:"cloudy"},{icon:"cloudy"}]}}backlightAt(e,t){if(t<s2.on)return VM(t/s2.on);let r=e.total-s2.off;return t>r?1-nM((t-r)/s2.off):1}stillScreen(){let e=this.weight();if(e===void 0)return;let t=this.lcdUnit();return{kind:"weight",unit:t,digits:h6(this.toLcd(e,t),t),name:this.shortname(),battery:this.batteryLow()?"low":void 0}}gridFor(){let e=Yo(this.renderRoot);return Math.max(0,Math.min(1,(e-2.2)/2))}renderPaths(){let e=[[.06,.32],[.32,.58],[.58,.86],[.86,1]];this.paths=e.map(([t,r])=>Io(this.level,t,r))}paint(){Qo(this.renderRoot,{backlight:this.backlight,paths:this.paths,grid:this.grid})}stepPixels(e){let t=1-Math.exp(-e/CM),r=1-Math.exp(-e/iM),o=this.target.d,a=this.level,H=!1;for(let V=0;V<a.length;V++){let n=o[V],L=a[V];if(L===n)continue;let s=L+(n-L)*(n>L?t:r);Math.abs(n-s)<.03&&(s=n),a[V]=s,H=!0}return H}wantsAnimation(){return!!this.seq||this.settling}onFrame(e,t){let r=this.seq,o=this.backlight;if(r){let H=(t-r.t0)/1e3;if(H>=r.total){this.seq=void 0,this.backlight=0,this.settling=!1,this.paint(),this.bump();return}let V=this.screenAt(r,H),n=V?JSON.stringify(V):"";n!==this.screenKey&&(this.screenKey=n,V?st(this.target,V):this.target.clear()),this.backlight=this.backlightAt(r,H)}let a=this.stepPixels(e);this.settling=a,a&&this.renderPaths(),(a||this.backlight!==o)&&this.paint()}updated(e){if(super.updated(e),!this.animationsEnabled){this.seq=void 0;let t=this.stillScreen();t?st(this.target,t):this.target.clear(),this.level.set(this.target.d),this.backlight=t?1:0,this.renderPaths()}this.grid=this.gridFor(),this.paint()}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.startTimer)}statusText(){let e=this.ent("weight");if(!e)return"Not found";if(e.state==="unavailable")return"Withings unavailable";if(e.state==="unknown")return"No recent weigh-in";if(this.seq)return this.seq.replay?"Replaying the last weigh-in":"New weigh-in";let{at:t}=this.latest(),r=!!this.levels?.length||this.session.length>0,o=t?this.whenText(t).replace(/^(Today|Yesterday)/,H=>H.toLowerCase()):"",a=[t?`${r?"Weighed":"Updated"} ${o}`:"Waiting for a weigh-in"];return this.batteryLow()&&a.push("battery low"),a.join(" \xB7 ")}alerts(){let e=[];return this.batteryLow()&&e.push({icon:r5,text:"The scale\u2019s batteries are low. Replace the four AAA cells soon."}),this.st("weight")==="unknown"&&e.push({tone:"info",text:"No weigh-in in the last 14 days, so Withings reports no weight."}),e}stats(){let e=this.massUnit(),t=[],r=this.weight(),o=this.fatPct();if(o!==void 0){let l=this.mass("fat_mass");t.push({key:"fat",icon:wC,label:"Body fat",value:this.fmt(o,1),unit:"%",sub:l!==void 0?`${this.fmt(l,1)} ${e} fat mass`:void 0,entity:this.eid("fat_ratio")??this.eid("fat_mass")})}let a=this.mass("muscle_mass");a!==void 0&&t.push({key:"muscle",icon:uC,label:"Muscle",value:this.fmt(a,1),unit:e,sub:r?`${this.fmt(a/r*100,0)} % of weight`:void 0,entity:this.eid("muscle_mass")});let H=this.waterPct();H!==void 0&&t.push({key:"water",icon:Q5,label:"Water",value:this.fmt(H,1),unit:"%",sub:`${this.fmt(this.mass("hydration"),1)} ${e}`,entity:this.eid("hydration")});let V=this.mass("bone_mass");V!==void 0&&t.push({key:"bone",icon:hC,label:"Bone",value:this.fmt(V,1),unit:e,entity:this.eid("bone_mass")});let n=this.bmi();if(n!==void 0){let l=(this.num("height")??0)*(Ca[this.unitOf("height")??"m"]??1);t.push({key:"bmi",icon:yC,label:"BMI",value:this.fmt(n,1),sub:`Height ${this.fmt(l,2)} m`,entity:this.eid("height")})}let L=this.mass("weight_goal");if(L!==void 0&&t.length<6){let l=r!==void 0?r-L:void 0;t.push({key:"goal",icon:BC,label:"Goal",value:this.fmt(L,1),unit:e,sub:l===void 0?void 0:Math.abs(l)<.05?"Reached":`${this.fmt(Math.abs(l),1)} ${e} to ${l>0?"lose":"gain"}`,entity:this.eid("weight_goal")})}let s=this.num("steps");return s!==void 0&&t.length<6&&t.push({key:"steps",icon:PC,label:"Steps today",value:this.fmt(s,0),sub:`Goal ${this.fmt(this.stepGoal(),0)}`,entity:this.eid("steps")}),t}renderStage(){let e=this._config?.finish==="white"?"white":"black";return jo({finish:e,dark:this.dark},this.uid)}renderOverlay(){if(!this.ent("weight"))return b;let t=this.weight(),{at:r,prev:o}=this.latest(),a=t!==void 0&&o?t-o.v:void 0;return x`<div class="hero left" style="max-width:31%">
      <div class="big">${t!==void 0?x`${this.fmt(t,1)}<span class="u">${this.massUnit()}</span>`:"\u2014"}</div>
      ${r&&t!==void 0?x`<div class="cap">${this.whenText(r)}</div>`:b}
      ${a!==void 0?x`<div class="cap2">${Math.abs(a)<.05?"Same as last time":`${this.signed(a)} ${this.massUnit()} since last`}</div>`:b}
    </div>`}};x6.styles=[u1,b1,G`
      :host {
        --aa-accent: #3f63d6;
      }
    `];var v6=x6;var A3=40,L4=class{constructor(C){this.spec=C;this.level=0;this.t=0;this.drying=0;let e=C.seed??1;this.harmonics=[[2,.13,e*1.7],[3,.09,e*2.9],[5,.05,e*4.1],[7,.028,e*.6],[11,.012,e*3.3]]}step(C,e){this.t+=C,this.drying=Math.max(0,Math.min(1,this.drying+(e?-C:C)/.8));let t=this.level;if(e){let r=this.spec.spread??16,o=(1-this.level)*(1/r)*2.4;this.level=Math.min(1,this.level+Math.max(o,.004)*C)}else this.level=Math.max(0,this.level-C/(this.spec.dry??9));return this.level!==t||e&&this.level>0}settle(C){this.level=C?1:0,this.drying=C?0:1}get wet(){return this.level>.002}radius(C){let e=this.level<1?.03:.008,t=1;for(let[a,H,V]of this.harmonics)t+=H*Math.sin(a*C+V);let r=C/(Math.PI*2),o=this.spec.seed??1;return t+=e*((1-r)*G5(C*1.7+this.t*.35,o)+r*G5((C-Math.PI*2)*1.7+this.t*.35,o)),.55+(t-.55)*(.6+.4*this.level)}centre(){let{cx:C,cy:e,from:t}=this.spec;if(!t)return[C,e];let r=this.level*this.level*(3-2*this.level),o=Math.pow(r,1+((this.spec.recede??1)-1)*this.drying);return[t[0]+(C-t[0])*o,t[1]+(e-t[1])*o]}points(C=1){let{rx:e,squash:t,project:r}=this.spec,[o,a]=this.centre(),H=e*Math.sqrt(this.level)*C,V=[];for(let n=0;n<A3;n++){let L=n/A3*Math.PI*2,s=this.radius(L)*H;V.push(r?r(o+Math.cos(L)*s,a+Math.sin(L)*s):[o+Math.cos(L)*s,a+Math.sin(L)*s*t])}return V}outline(C=1){if(!this.wet)return"M0 0Z";let e=this.points(C),t=o=>o.toFixed(2),r=`M${t(e[0][0])} ${t(e[0][1])}`;for(let o=0;o<A3;o++){let a=e[(o-1+A3)%A3],H=e[o],V=e[(o+1)%A3],n=e[(o+2)%A3],L=H[0]+(V[0]-a[0])/6,s=H[1]+(V[1]-a[1])/6,l=V[0]-(n[0]-H[0])/6,d=V[1]-(n[1]-H[1])/6;r+=` C${t(L)} ${t(s)} ${t(l)} ${t(d)} ${t(V[0])} ${t(V[1])}`}return`${r}Z`}path2d(){return this.wet&&typeof Path2D<"u"?new Path2D(this.outline(.98)):void 0}sample(C=.5){let{rx:e,squash:t,project:r}=this.spec,[o,a]=this.centre(),H=Math.random()*Math.PI*2,V=Math.sqrt(Math.random())*e*Math.sqrt(this.level)*C;return r?r(o+Math.cos(H)*V,a+Math.sin(H)*V):[o+Math.cos(H)*V,a+Math.sin(H)*V*t]}};function g6(i,C){let e=t=>`${i}-pd-${t}`;return g`
    <!-- far water reflects the room (Fresnel), near water shows the darkened floor through it -->
    <linearGradient id=${e("water")} x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stop-color=${C?"#8fa6bd":"#e9f1f8"} stop-opacity=${C?.3:.62} />
      <stop offset="0.45" stop-color=${C?"#55687c":"#b9c9d8"} stop-opacity=${C?.2:.3} />
      <stop offset="1" stop-color=${C?"#1c2630":"#7f93a6"} stop-opacity=${C?.3:.22} />
    </linearGradient>
    <radialGradient id=${e("wet")} cx="0.5" cy="0.5" r="0.5">
      <stop offset="0.7" stop-color="#000" stop-opacity=${C?.32:.16} />
      <stop offset="1" stop-color="#000" stop-opacity="0" />
    </radialGradient>
    <radialGradient id=${e("glint")} cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#fff" stop-opacity=${C?.32:.75} />
      <stop offset="1" stop-color="#fff" stop-opacity="0" />
    </radialGradient>
  `}function b6(i,C,e,t){let r=o=>`${i}-pd-${o}`;return g`<g class=${C}>
    <clipPath id=${r(`clip-${C}`)}><path class="pd-clip" d="M0 0Z" /></clipPath>
    <path class="pd-wet" d="M0 0Z" fill=${`url(#${r("wet")})`} />
    <path class="pd-water" d="M0 0Z" fill=${`url(#${r("water")})`} />
    <g clip-path=${`url(#${r(`clip-${C}`)})`}>
      ${t}
      <ellipse class="pd-glint" cx=${e.x} cy=${e.y} rx=${e.rx} ry=${e.ry} fill=${`url(#${r("glint")})`} />
    </g>
    <path class="pd-edge" d="M0 0Z" fill="none" stroke="#fff" stroke-opacity="0.55" stroke-width="0.7" />
    <path class="pd-rim" d="M0 0Z" fill="none" stroke="#000" stroke-opacity="0.18" stroke-width="0.9" />
  </g>`}function s4(i,C,e,t=.5){let r=i.querySelector(`.${C}`);if(!r)return;let o=e.outline();for(let V of[".pd-water",".pd-clip",".pd-edge",".pd-rim"])r.querySelector(V)?.setAttribute("d",o);r.querySelector(".pd-wet")?.setAttribute("d",e.outline(1.07)),r.querySelector(".pd-glint")?.setAttribute("opacity",(.7+.3*t).toFixed(3)),r.style.opacity=e.wet?String(Math.min(1,e.level*4)):"0";let a=r.querySelector(".pd-edge"),H=r.querySelector(".pd-rim");a&&(a.style.clipPath=`inset(0 0 ${52 .toFixed(0)}% 0)`),H&&(H.style.clipPath="inset(48% 0 0 0)")}var K={r:25,height:15.02,rimTop:5.36,capBottom:2.2,lipInner:23.5,footR:19.2,footWallR:19.95,footWallTop:1.3,footFilletR:22.4,probeX:18.3,probeR:2.1,probeBottom:.3,probeTop:1.7},LM=[[0,0],[4,.04],[8,.21],[11,.44],[14,.84],[16.6,1.34],[18.5,1.88],[19.61,2.3],[20.57,2.76],[21.36,3.22],[22.01,3.68],[22.56,4.14],[23.02,4.6],[23.41,5.06],[23.74,5.52],[24.01,5.98],[24.24,6.44],[24.44,6.9],[24.6,7.36],[24.72,7.82],[24.82,8.28],[24.89,8.74],[24.95,9.2],[25,9.66]];function sM(i,C,e,t,r){let o=(v,m,h)=>v+Math.sqrt(Math.max(1e-9,Math.hypot(h[0]-m[0],h[1]-m[1]))),H=o(0,i,C),V=o(H,C,e),n=o(V,e,t),L=H+(V-H)*r,s=(v,m,h,u)=>[((u-L)*v[0]+(L-h)*m[0])/(u-h),((u-L)*v[1]+(L-h)*m[1])/(u-h)],l=s(i,C,0,H),d=s(C,e,H,V),p=s(e,t,V,n),c=s(l,d,0,V),f=s(d,p,H,n);return s(c,f,H,V)}function MM(){let i=K.height,C=LM.map(([m,h])=>[m,i-h]),e=[[-C[1][0],C[1][1]],...C,[K.r,C[C.length-1][1]-.46]],t=[];for(let m=1;m<e.length-2;m++)for(let h=0;h<40;h++)t.push(sM(e[m-1],e[m],e[m+1],e[m+2],h/40));t.push(C[C.length-1]);let r=[0];for(let m=1;m<t.length;m++)r.push(r[m-1]+Math.hypot(t[m][0]-t[m-1][0],t[m][1]-t[m-1][1]));let o=r[r.length-1],a=400,H=o/a,V=new Float64Array(a+1),n=0;for(let m=0;m<=a;m++){let h=m*H;for(;n<r.length-2&&r[n+1]<h;)n++;let u=t[Math.max(0,n-1)],A=t[Math.min(t.length-1,n+1)];V[m]=Math.atan2(-(A[1]-u[1]),A[0]-u[0])}V[0]=0,V[a]=Math.PI/2;let L=.7,s=Math.ceil(3*L/H),l=new Float64Array(a+1);for(let m=0;m<=a;m++){let h=0,u=0;for(let A=-s;A<=s;A++){let y=m+A,Z=y<0?-V[-y]:y>a?Math.PI-V[2*a-y]:V[y],_=Math.exp(-.5*(A*H/L)**2);h+=_*Z,u+=_}l[m]=h/u}let d=new Float64Array(a+1),p=new Float64Array(a+1);for(let m=0;m<a;m++){let h=(l[m]+l[m+1])/2;d[m+1]=d[m]+Math.cos(h)*H,p[m+1]=p[m]+Math.sin(h)*H}let c=K.r/d[a],f=(K.height-K.rimTop)/p[a],v=new Float64Array(a+1);for(let m=0;m<=a;m++)d[m]*=c,v[m]=K.height-p[m]*f;return{rs:d,hs:v,phis:l}}var E2=MM(),S5=4e3,T7=new Float64Array(S5+1),R7=new Float64Array(S5+1);(()=>{let i=0;for(let C=0;C<=S5;C++){let e=C/S5*K.r;for(;i<E2.rs.length-2&&E2.rs[i+1]<e;)i++;let t=E2.rs[i],r=E2.rs[i+1],o=r>t?Math.min(1,Math.max(0,(e-t)/(r-t))):0;T7[C]=E2.hs[i]+(E2.hs[i+1]-E2.hs[i])*o,R7[C]=E2.phis[i]+(E2.phis[i+1]-E2.phis[i])*o}T7[S5]=K.rimTop,R7[S5]=Math.PI/2})();function y6(i){let C=Math.min(K.r,Math.max(0,i))/K.r*S5,e=Math.min(S5-1,C|0),t=C-e;return T7[e]+(T7[e+1]-T7[e])*t}function oa(i){let C=Math.min(K.r,Math.max(0,i))/K.r*S5,e=Math.min(S5-1,C|0),t=C-e;return R7[e]+(R7[e+1]-R7[e])*t}function aa(i=4){let C=[];for(let e=0;e<E2.rs.length;e+=i)C.push([E2.rs[e],E2.hs[e]]);return C.push([K.r,K.rimTop]),C}function F7(i){let C=K;if(i<=C.footR)return 0;if(i<=C.footWallR)return(i-C.footR)/(C.footWallR-C.footR)*.5;if(i<=C.footWallR+.05)return .5+(i-C.footWallR)/.05*(C.footWallTop-.5);if(i<C.footFilletR){let e=(C.footFilletR-i)/(C.footFilletR-C.footWallR-.05);return C.footWallTop+(C.capBottom-C.footWallTop)*Math.sqrt(Math.max(0,1-e*e))}return C.capBottom}function Ha(i){return(F7(i+.01)-F7(i-.01))/(2*.01)}var ia=[0,.0235,.0453,.0671,.0872,.1091,.1275,.146,.1644,.1829,.1997,.2164,.2315,.2466,.2601,.2718,.2836,.2936,.302,.3087,.3104,.3104,.3087,.302,.2919,.2785,.2584,.2349,.198,.1409,0],P7={height:10.96,cutScale:.476,cutDrop:1.65,tipZ:-5.48};function Va(i,C){let e=ia.length-1,t=P7.height*i,r=.688,o=.3104,a=[];for(let n=0;n/e<r;n++)a.push([ia[n]*t,C+n/e*t]);let H=2.15;for(let n=0;n<=24;n++){let L=n/24*(Math.PI/2),s=o*Math.pow(Math.cos(L),2/H),l=Math.pow(Math.sin(L),2/H);a.push([s*t,C+(r+l*(1-r))*t])}let V=a.slice(1,-1).reverse().map(([n,L])=>[-n,L]);return[...a,...V]}var na=Va(1,P7.tipZ),La=Va(P7.cutScale,P7.tipZ+P7.cutDrop);function ct(i,C,e){let t=1/0,r=!1;for(let o=0,a=i.length-1;o<i.length;a=o++){let[H,V]=i[o],[n,L]=i[a];V>e!=L>e&&C<(n-H)*(e-V)/(L-V)+H&&(r=!r);let s=n-H,l=L-V,d=Math.max(0,Math.min(1,((C-H)*s+(e-V)*l)/(s*s+l*l))),p=C-(H+s*d),c=e-(V+l*d);t=Math.min(t,p*p+c*c)}return(r?-1:1)*Math.sqrt(t)}var M4=[0,y6(6.8),6.8];function B7(i){let C=i.elevation*Math.PI/180,e=[0,-Math.sin(C),-Math.cos(C)],t=[0,Math.cos(C),-Math.sin(C)],r=[1,0,0],o=Number.isFinite(i.distance),a=o?i.distance:5e3;return{o:[i.target[0]-e[0]*a,i.target[1]-e[1]*a,i.target[2]-e[2]*a],right:r,up:t,fwd:e,focal:o?i.scale*i.distance:0,scale:i.scale,cx:i.at[0],cy:i.at[1]}}var pt=(i,C)=>i[0]*C[0]+i[1]*C[1]+i[2]*C[2];function S6(i,C){let e=[C[0]-i.o[0],C[1]-i.o[1],C[2]-i.o[2]],t=pt(e,i.fwd),r=pt(e,i.right),o=pt(e,i.up);return i.focal?[i.cx+i.focal*r/t,i.cy-i.focal*o/t,t]:[i.cx+i.scale*r,i.cy-i.scale*o,t]}function mt(i,C,e){if(i.focal){let o=(C-i.cx)/i.focal,a=-(e-i.cy)/i.focal,H=[i.fwd[0]+o*i.right[0]+a*i.up[0],i.fwd[1]+o*i.right[1]+a*i.up[1],i.fwd[2]+o*i.right[2]+a*i.up[2]],V=Math.hypot(H[0],H[1],H[2]);return{o:i.o,d:[H[0]/V,H[1]/V,H[2]/V]}}let t=(C-i.cx)/i.scale,r=-(e-i.cy)/i.scale;return{o:[i.o[0]+t*i.right[0]+r*i.up[0],i.o[1]+t*i.right[1]+r*i.up[1],i.o[2]+t*i.right[2]+r*i.up[2]],d:i.fwd}}function sa(i,C){let e=1/0,t=1/0,r=-1/0,o=-1/0,a=[...aa(8),[K.r,K.capBottom],[K.footR,0]];for(let[H,V]of a){let n=C===void 0?V:2*C-V;for(let L=0;L<96;L++){let s=L/96*Math.PI*2,[l,d]=S6(i,[H*Math.cos(s),n,H*Math.sin(s)]);e=Math.min(e,l),t=Math.min(t,d),r=Math.max(r,l),o=Math.max(o,d)}}return{x:e,y:t,w:r-e,h:o-t}}function Ma(i,C=0){let e=[];for(let[t,r]of[...aa(10),[K.r,K.capBottom]])for(let o=0;o<120;o++){let a=o/120*Math.PI*2,H=S6(i,[(t+C)*Math.cos(a),r,(t+C)*Math.sin(a)]);e.push([H[0],H[1]])}return lM(e)}function lM(i){let C=[...i].sort((o,a)=>o[0]-a[0]||o[1]-a[1]),e=(o,a,H)=>(a[0]-o[0])*(H[1]-o[1])-(a[1]-o[1])*(H[0]-o[0]),t=[];for(let o of C){for(;t.length>=2&&e(t[t.length-2],t[t.length-1],o)<=0;)t.pop();t.push(o)}let r=[];for(let o=C.length-1;o>=0;o--){let a=C[o];for(;r.length>=2&&e(r[r.length-2],r[r.length-1],a)<=0;)r.pop();r.push(a)}return[...t.slice(0,-1),...r.slice(0,-1)]}function pa(i,C){let e=i*Math.PI/180,t=C*Math.PI/180;return[Math.sin(e)*Math.cos(t),Math.sin(t),Math.cos(e)*Math.cos(t)]}function f3(i,C,e,t){let r=e*Math.PI/180;return{d:pa(i,C),cosIn:Math.cos(r*.55),cosOut:Math.cos(r*1.25),L:t,omega:2*Math.PI*(1-Math.cos(r))}}function dM(i,C,e,t,r){let a=Math.max(e,t)*1.3*Math.PI/180;return{d:pa(i,C),cosIn:Math.cos(a),cosOut:Math.cos(a),L:r,omega:4*e*t/32400*Math.PI*Math.PI*Math.cos(C*Math.PI/180),rect:{az:i,el:C,hw:e,hh:t}}}var ca={zenith:[.98,.98,1],horizon:[.5,.5,.52],ground:[.34,.27,.2],lights:[f3(-38,42,17,[4.4,4.4,4.5]),f3(170,64,24,[2,2,2]),f3(108,14,8,[2.8,2.8,2.9]),dM(174.5,28.5,4.5,3.2,[12,12,12.4])],exposure:1},ma={zenith:[.42,.42,.45],horizon:[.11,.11,.125],ground:[.09,.07,.05],lights:[f3(-38,42,17,[4.6,4.35,4.05]),f3(170,64,24,[1,.97,.93]),f3(108,14,8,[1.9,1.85,1.8]),f3(171.3,28,2.2,[6.4,5,3.5])],exposure:1},M2=(i,C,e)=>{let t=Math.min(1,Math.max(0,(e-i)/(C-i)));return t*t*(3-2*t)};function vt(i,C,e,t=!0){let r=C[1],o=M2(.57,.94,r),a=.8+.2*M2(0,.2,r),H=M2(-.07,.07,r),V=.55+.45*Math.min(1,1+r);for(let n=0;n<3;n++){let L=i.horizon[n]*a+(i.zenith[n]-i.horizon[n]*a)*o;e[n]=i.ground[n]*V*(1-H)+L*H}if(!t)return e;for(let n of i.lights){let L=C[0]*n.d[0]+C[1]*n.d[1]+C[2]*n.d[2];if(L<=n.cosOut&&!n.rect)continue;let s;if(n.rect){if(L<n.cosOut)continue;let l=Math.atan2(C[0],C[2])*180/Math.PI,d=Math.asin(Math.max(-1,Math.min(1,r)))*180/Math.PI,p=l-n.rect.az;p-=360*Math.round(p/360);let c=d-n.rect.el,f=.35;if(s=M2(n.rect.hw+f,n.rect.hw-f,Math.abs(p))*M2(n.rect.hh+f,n.rect.hh-f,Math.abs(c)),s*=1-.9*(1-M2(.18,.32,Math.abs(p)))-.9*(1-M2(.16,.3,Math.abs(c))),s<=0)continue}else s=M2(n.cosOut,n.cosIn,L);e[0]+=n.L[0]*s,e[1]+=n.L[1]*s,e[2]+=n.L[2]*s}return e}function ua(i,C,e,t){let r=.5+.5*C[1];for(let o=0;o<3;o++){let a=.62*i.zenith[o]+.38*i.horizon[o];t[o]=Math.PI*(a*r+i.ground[o]*e*(1-r))}for(let o of i.lights){let a=(C[0]*o.d[0]+C[1]*o.d[1]+C[2]*o.d[2]+.12)/1.12;a<=0||(t[0]+=o.L[0]*o.omega*a,t[1]+=o.L[1]*o.omega*a,t[2]+=o.L[2]*o.omega*a)}return t}var $0=i=>{let C=i<.78?i:.78+.22*(1-Math.exp(-(i-.78)/.22)),e=C<=.0031308?12.92*C:1.055*Math.pow(C,1/2.4)-.055;return Math.max(0,Math.min(255,Math.round(e*255)))},ut=0,Aa=2;function At(i,C,e){if(C<0||C>K.height)return ut;let t=i*i+e*e;if(t>K.r*K.r)return ut;if(C>=K.probeBottom&&C<=K.probeTop){let o=K.probeR*K.probeR,a=e*e;if((i-K.probeX)**2+a<=o||(i+K.probeX)**2+a<=o)return Aa}let r=Math.sqrt(t);return C>y6(r)||C<F7(r)?ut:1}var k0={Dome:1,Skirt:2,Under:3,Probe:4};function ha(i,C){let e=0,t=1/0;if(Math.abs(C[1])<1e-9){if(i[1]<0||i[1]>K.height)return}else{let S=(0-i[1])/C[1],$=(K.height-i[1])/C[1];e=Math.max(e,Math.min(S,$)),t=Math.min(t,Math.max(S,$))}let r=C[0]*C[0]+C[2]*C[2],o=2*(i[0]*C[0]+i[2]*C[2]),a=i[0]*i[0]+i[2]*i[2]-K.r*K.r;if(r<1e-12){if(a>0)return}else{let S=o*o-4*r*a;if(S<0)return;let $=Math.sqrt(S);e=Math.max(e,(-o-$)/(2*r)),t=Math.min(t,(-o+$)/(2*r))}if(e>=t)return;let H=i[0],V=i[1],n=i[2],L=C[0],s=C[1],l=C[2],d=e,p=-1,c=At(H+L*e,V+s*e,n+l*e);if(c)p=e;else{for(let $=e+.3;;$+=.3){let R=Math.min($,t);if(c=At(H+L*R,V+s*R,n+l*R),c){p=R;break}if(d=R,R>=t)return}for(let $=0;$<14;$++){let R=(d+p)/2,N=At(H+L*R,V+s*R,n+l*R);N?(p=R,c=N):d=R}}let f=[H+L*p,V+s*p,n+l*p],v=Math.hypot(f[0],f[2]),m=v>1e-6?f[0]/v:0,h=v>1e-6?f[2]/v:0;if(c===Aa){let S=f[0]>0?K.probeX:-K.probeX,$=f[0]-S,R=Math.hypot($,f[2])||1;return f[1]-K.probeBottom<.03?{t:p,p:f,n:[0,-1,0],surf:k0.Probe}:{t:p,p:f,n:[$/R,0,f[2]/R],surf:k0.Probe}}let u=y6(v)-f[1],A=f[1]-F7(v),y=f[1]>=K.capBottom&&f[1]<=K.rimTop?K.r-v:1/0;if(y<=u&&y<=A)return{t:p,p:f,n:[m,0,h],surf:k0.Skirt};if(u<=A){let S=oa(v),$=Math.sin(S);return{t:p,p:f,n:[$*m,Math.cos(S),$*h],surf:k0.Dome}}let Z=Ha(v),_=Math.hypot(Z,1);return{t:p,p:f,n:[Z*m/_,-1/_,Z*h/_],surf:k0.Under}}var w0=[.8,.8,.81],ht=[.355,.37,.385],pM=[.5,.52,.55],cM=[0,0,0],mM=[0,0,0];function fa(i,C,e,t,r){let{env:o}=t,a=i.n,H=w0,V=.045,n=1,L=1,s=i.p[1];if(i.surf===k0.Dome){if(Math.hypot(i.p[0],i.p[2])<7.2){let h=ct(na,i.p[0],i.p[2]);if(h<e){let u=ct(La,i.p[0],i.p[2]),A=Math.min(1,Math.max(0,.5-h/e))*(1-Math.min(1,Math.max(0,.5-u/e)));A>0&&(H=[w0[0]+(ht[0]-w0[0])*A,w0[1]+(ht[1]-w0[1])*A,w0[2]+(ht[2]-w0[2])*A],n=1-.25*A)}}L=.55+.45*M2(K.capBottom,9,s)}else i.surf===k0.Skirt?L=.35+.3*M2(K.capBottom,K.rimTop,s):i.surf===k0.Under?(H=Math.hypot(i.p[0],i.p[2])>K.lipInner?w0:pM,V=.035,n=.5,L=.25):(H=[.2,.2,.21],V=.6,n=1,L=.3);let l=ua(o,a,L,cM),d=Math.max(0,a[0]*C[0]+a[1]*C[1]+a[2]*C[2]),p=V+(1-V)*Math.pow(1-d,5),c=[2*d*a[0]-C[0],2*d*a[1]-C[1],2*d*a[2]-C[2]],f=vt(o,c,mM),v=c[1]<0?L:1;for(let m=0;m<3;m++){let h=H[m]/Math.PI*l[m]*(1-p);r[m]=(h+p*f[m]*n*v)*o.exposure*(t.tint?t.tint[m]:1)}return r}var l4=new Map,D7=new Map,ft=!1;function va(i){for(;;){let C=i.next();if(C.done)return C.value}}function uM(){if(ft)return;ft=!0;let i=()=>{let C=performance.now();for(let[e,t]of D7){for(;performance.now()-C<8;){let r=t.gen.next();if(r.done){l4.set(e,r.value),D7.delete(e);for(let o of t.ready)o();break}}if(performance.now()-C>=8)break}D7.size?setTimeout(i,0):ft=!1};setTimeout(i,0)}function la(i,C,e,t){let r=l4.get(i);if(r)return r;let o=D7.get(i);o||(o={gen:C(),ready:new Set},D7.set(i,o),uM()),o.ready.add(t);let a=`${i}|quick`,H=l4.get(a);return H||(H=va(e()),l4.set(a,H)),H}function xt(i,C){if(typeof document>"u")return;let e=document.createElement("canvas");e.width=i,e.height=C;let t=e.getContext("2d");if(t)return{c:e,g:t,img:t.createImageData(i,C)}}function*gt(i,C,e,t){let r=sa(i),o=2/e,a=Math.floor((r.x-o)*e)/e,H=Math.floor((r.y-o)*e)/e,V=Math.ceil((r.w+2*o)*e)+1,n=Math.ceil((r.h+2*o)*e)+1,L=xt(V,n);if(!L)return{};let s={env:C?ma:ca,tint:t},l=L.img.data,d=new Uint8Array(V*n),p=new Float32Array(V*n*3),c=[0,0,0],f=h=>i.focal?h/(i.focal*e):1/(i.scale*e),v=(h,u,A)=>{let y=mt(i,h,u),Z=ha(y.o,y.d);if(!Z)return!1;let _=[-y.d[0],-y.d[1],-y.d[2]],S=Math.max(.15,Z.n[0]*_[0]+Z.n[1]*_[1]+Z.n[2]*_[2]);return fa(Z,_,f(Z.t)/Math.sqrt(S),s,A),!0};for(let h=0;h<n;h++){for(let u=0;u<V;u++){let A=h*V+u;v(a+(u+.5)/e,H+(h+.5)/e,c)&&(d[A]=1,p[A*3]=c[0],p[A*3+1]=c[1],p[A*3+2]=c[2])}yield}let m=4;for(let h=0;h<n;h++){for(let u=0;u<V;u++){let A=h*V+u,y=d[A],Z=!1;for(let w=-1;w<=1&&!Z;w++)for(let O=-1;O<=1;O++){let B=u+O,W=h+w;if(!(B<0||W<0||B>=V||W>=n)&&d[W*V+B]!==y){Z=!0;break}}let _=A*4;if(!Z){y&&(l[_]=$0(p[A*3]),l[_+1]=$0(p[A*3+1]),l[_+2]=$0(p[A*3+2]),l[_+3]=255);continue}let S=0,$=0,R=0,N=0;for(let w=0;w<m;w++)for(let O=0;O<m;O++)v(a+(u+(O+.5)/m)/e,H+(h+(w+.5)/m)/e,c)&&(S++,$+=c[0],R+=c[1],N+=c[2]);S&&(l[_]=$0($/S),l[_+1]=$0(R/S),l[_+2]=$0(N/S),l[_+3]=Math.round(255*S/(m*m)))}yield}return L.g.putImageData(L.img,0,0),{puck:{url:L.c.toDataURL("image/png"),x:a,y:H,w:V/e,h:n/e}}}function*da(i,C,e,t,r,o,a){let H=Math.round(t*e),V=Math.round(r*e),n=xt(H,V),L=xt(H,V);if(!n||!L)return{};let s=C?ma:ca,l={env:s},d=n.img.data,p=L.img.data,c=[0,0,0],f=[0,0,0],v=[0,0,0],m=ua(s,[0,1,0],1,[0,0,0]),h=s.lights[s.lights.length-1];for(let u=0;u<V;u++){for(let A=0;A<H;A++){let y=(A+.5)/e,Z=(u+.5)/e,_=mt(i,y,Z);if(_.d[1]>=0)continue;let S=(u*H+A)*4,$=(0-_.o[1])/_.d[1],R=_.o[0]+_.d[0]*$,N=_.o[2]+_.d[2]*$,w=Math.max(.05,-_.d[1]),O=(i.focal?$/(i.focal*e):1/(i.scale*e))/Math.sqrt(w);hM(R,N,O,C,c);let B=.9+.1*Math.exp(-((R+30)**2+(N-10)**2)/(280*140)),W=AM(R,N),T=[_.d[0],-_.d[1],_.d[2]];vt(s,T,f,!1);let D=T[0]*h.d[0]+T[1]*h.d[1]+T[2]*h.d[2],P=(C?.03:.1)*Math.exp(-(1-D)/.02),x1=(.04+.96*Math.pow(1-w,5))*.55,S1=(o-_.o[1])/_.d[1],v2=[_.o[0]+_.d[0]*S1,o,_.o[2]+_.d[2]*S1],T1=ha(v2,T);T1?fa(T1,[-T[0],-T[1],-T[2]],.25,l,v):vt(s,T,v);let u2=Math.min(1,(.02+.98*Math.pow(1-w,5))*(T1?a:1));for(let g1=0;g1<3;g1++){let t2=c[g1]/Math.PI*m[g1]*B*W;d[S+g1]=$0((t2*(1-x1)+x1*Math.min(f[g1]+h.L[g1]*P,2.2))*s.exposure);let K1=Math.pow(c[g1],1.65)*m[g1]*B*W/Math.PI;p[S+g1]=$0((K1*(1-u2)+u2*v[g1])*s.exposure)}d[S+3]=255,p[S+3]=255}yield}return n.g.putImageData(n.img,0,0),L.g.putImageData(L.img,0,0),{dry:{url:n.c.toDataURL("image/jpeg",.9),x:0,y:0,w:t,h:r},wet:{url:L.c.toDataURL("image/jpeg",.9),x:0,y:0,w:t,h:r}}}function AM(i,C){let e=Math.hypot(i,C);if(e<=K.r)return .1+.1*M2(K.footR,K.r,e);let t=e-K.r;return 1-.8*(.75*Math.exp(-t/3)+.25*Math.exp(-t/15))}function xa(i,C,e,t){let r=Math.min(1.6,e.density),o=la(`floor|${C}|${e.dark}|${r}`,()=>da(i,e.dark,r,e.w,e.h,e.water,e.boost),()=>da(i,e.dark,.5,e.w,e.h,e.water,e.boost),t),a=la(`puck|${C}|${e.dark}|${e.density}`,()=>gt(i,e.dark,e.density),()=>gt(i,e.dark,1),t);return{floor:o.dry,wet:o.wet,puck:a.puck}}function ga(i,C,e,t){let r=`trace|${C}|${e}|${t??""}`,o=l4.get(r);return o||(o=va(gt(i,!1,e,t)),l4.set(r,o)),o.puck}function v3(i,C){let e=i*374761393+C*668265263|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967295}function E7(i,C){let e=Math.floor(i),t=Math.floor(C),r=i-e,o=C-t,a=r*r*(3-2*r),H=o*o*(3-2*o),V=v3(e,t),n=v3(e+1,t),L=v3(e,t+1),s=v3(e+1,t+1);return(V+(n-V)*a+(L-V)*H+(V-n-L+s)*a*H)*2-1}var h3={angle:-14,width:132,length:1180};function hM(i,C,e,t,r){let o=h3.angle*Math.PI/180,a=i*Math.cos(o)+C*Math.sin(o),H=-i*Math.sin(o)+C*Math.cos(o)+41,V=Math.floor(H/h3.width),n=H-V*h3.width,L=Math.floor((a+V*377)/h3.length),s=v3(V,L),l=v3(L+17,V-5),d=v3(V*7+3,L*13+1),p=(s-.5)*.9*h3.width,c=8+48*l+.11*(d-.5)*a+3*E7(a*.004+s*40,V),f=n-h3.width/2-p,v=Math.sqrt(f*f+c*c)+1.5*E7(a*.015+l*70,n*.05+V),m=2.4+1.6*d,h=v/m+.45*E7(v*.22,s*9+V),u=h-Math.floor(h),A=m/Math.max(.04,Math.abs(f)/Math.max(1,v)),y=(1-M2(.18,.45,e/A))*(.55+.45*l),Z=(M2(.42,.72,u)-M2(.8,1,u))*y,_=(1-M2(.12,.3,e))*(1-M2(.25,.45,u))*y,S=_>0?Math.max(0,E7(a*.6+d*31,n*4.5)-.35)*_:0,$=E7(a*.003+d*13,n*.05+V*7),R=Math.min(n,h3.width-n),N=1-.5*(1-M2(.1,.4+e,R)),w=(.93+.14*(s-.5))*(1+.07*$)*(1-.085*Z-.3*S)*N,O=t?[.2,.13,.08]:[.55,.4,.245];return r[0]=O[0]*w,r[1]=O[1]*w*(1-.04*Z),r[2]=O[2]*w*(1-.08*Z),r}var O0=[400,300],bt=1.5,yt=B7({elevation:32,distance:380,target:[0,0,0],at:[200,200],scale:3.9});function a5(i,C,e=0){let t=S6(yt,[i,e,C]);return[t[0],t[1]]}var Z5=[38,-36],St=250,ba={cx:6,cy:-6,rx:63,squash:1,seed:2.3,spread:12,dry:10,recede:6,from:Z5,project:(i,C)=>a5(i,C,.4)};function Zt(i,C){let e=a5(i-1,C),t=a5(i+1,C),r=a5(i,C-1),o=a5(i,C+1),a=Math.hypot(t[0]-e[0],t[1]-e[1])/2,H=Math.hypot(o[0]-r[0],o[1]-r[1])/2;return{scale:a,squash:H/a}}var ya=`M${Ma(yt,.3).map(([C,e])=>`${C.toFixed(2)} ${e.toFixed(2)}`).join(" L")}Z`,fM=a5(M4[0],M4[2],M4[1]),vM={side:{w:2072,h:663,cam:B7({elevation:0,distance:1/0,target:[0,0,0],at:[1050,488],scale:26.1})},top:{w:2e3,h:2e3,cam:B7({elevation:90,distance:1/0,target:[0,0,0],at:[998,994],scale:27.2})},"3q":{w:1500,h:1500,cam:B7({elevation:42,distance:820,target:[0,0,0],at:[762,832],scale:19.55})}};function Z6(i,C=""){return i?g`<image href=${i.url} x=${i.x} y=${i.y} width=${i.w} height=${i.h} preserveAspectRatio="none" class=${C} />`:g``}function Sa(i,C){let e=L=>`${C}-${L}`,t=L=>`url(#${e(L)})`;if(i.trace){let L=vM[i.trace],s=ga(L.cam,i.trace,1,[1,.62,.55]);return x`<svg viewBox="0 0 ${L.w} ${L.h}" width=${L.w} height=${L.h} role="img" aria-label="Aqara water leak sensor">
      ${Z6(s)}
    </svg>`}let r=i.dark,o=i.density,a=xa(yt,"stage",{dark:r,density:o,w:O0[0],h:O0[1],water:bt,boost:2.6},i.ready??(()=>{})),H=a5(-30,-48,0),V=fM,n=Zt(M4[0],M4[2]);return x`<svg class=${i.muted?"aq-muted":""} viewBox="0 0 ${O0[0]} ${O0[1]}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Aqara water leak sensor on the floor">
    <defs>
      ${g6(C,r)}
      <radialGradient id=${e("led")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#e9f4ff" stop-opacity="0.95" />
        <stop offset="0.22" stop-color="#5aa9ff" stop-opacity="0.75" />
        <stop offset="0.6" stop-color="#2f7fff" stop-opacity="0.22" />
        <stop offset="1" stop-color="#2f7fff" stop-opacity="0" />
      </radialGradient>
    </defs>
    ${Z6(a.floor)}
    <g class=${r?"aq-dark":"aq-light"}>${b6(C,"aq-water",{x:H[0],y:H[1],rx:70,ry:9},Z6(a.wet))}</g>
    ${Z6(a.puck)}
    <g class="aq-led" opacity="0">
      <ellipse cx=${V[0]} cy=${V[1]} rx=${n.scale*4.2} ry=${n.scale*4.2*.5} fill=${t("led")} />
      <ellipse cx=${V[0]} cy=${V[1]} rx=${n.scale*9} ry=${n.scale*9*.45} fill=${t("led")} opacity="0.45" />
    </g>
  </svg>`}function _t(i,C){let e=i.querySelector(".aq-led");e&&e.setAttribute("opacity",C.toFixed(3))}var Za=`
  .aq-water .pd-water { display: none; }
  .aq-water .pd-wet { opacity: 0.3; }
  .aq-water .pd-edge { stroke-opacity: 0.32; stroke-width: 0.45; }
  .aq-water .pd-rim { stroke-opacity: 0.16; stroke-width: 0.6; }
  .aq-water .pd-glint { display: none; }
  .aq-muted { filter: saturate(0.2); opacity: 0.55; transition: opacity 0.6s, filter 0.6s; }
  .aq-dark .aq-water .pd-edge { stroke-opacity: 0.16; }
  .aq-dark .aq-water .pd-rim { stroke-opacity: 0.3; }
`;function _a(){let i="demo_aqara_leak_zha",C="kitchen_sink_leak_sensor",e="Kitchen Sink Leak Sensor";return{platform:"zha",device:Y(i,"LUMI","lumi.sensor_wleak.aq1","LUMI lumi.sensor_wleak.aq1",{name_by_user:e,sw_version:"0x00000005",identifiers:[["zha","00:15:8d:00:02:4a:7b:19"]]}),entities:[{entity_id:`binary_sensor.${C}`,state:"off",attributes:{friendly_name:e,device_class:"moisture"},reg:{name:null}},{entity_id:`sensor.${C}_battery`,state:"77",attributes:{friendly_name:`${e} Battery`,device_class:"battery",unit_of_measurement:"%",state_class:"measurement",battery_size:"CR2032",battery_quantity:1,battery_voltage:3.035},reg:{entity_category:"diagnostic"}},{entity_id:`sensor.${C}_device_temperature`,state:"70",attributes:{friendly_name:`${e} Device temperature`,device_class:"temperature",unit_of_measurement:"\xB0F",state_class:"measurement"},reg:{translation_key:"device_temperature",entity_category:"diagnostic"}},{entity_id:`button.${C}_identify`,state:"unknown",attributes:{friendly_name:`${e} Identify`,device_class:"identify"},reg:{entity_category:"diagnostic"}},{entity_id:`update.${C}_firmware`,state:"off",attributes:{friendly_name:`${e} Firmware`,device_class:"firmware",installed_version:"0x00000005",latest_version:"0x00000005"},reg:{entity_category:"config"}}],service:(t,r,o,a)=>xM(t,r,o,a),tick:gM({leak:`binary_sensor.${C}`,wetFrom:22,wetFor:46,period:110,checkIn:(t,r)=>{let o=3.035-.004*Math.sin(r/40);t.set(`sensor.${C}_battery`,String(Math.round((o-2.82)/.28*100)),{battery_voltage:Math.round(o*1e3)/1e3}),t.set(`sensor.${C}_device_temperature`,String(Math.round(70+Math.sin(r/90))))}})}}function xM(i,C,e,t){return C==="button"&&e==="press"&&i.set(t.entity_id,new Date().toISOString()),!0}function gM(i){let C=0,e=0;return(t,r)=>{C+=r;let o=C%i.period,a=o>=i.wetFrom&&o<i.wetFrom+i.wetFor,H=t.get(i.leak)?.state;if(H==="on"||H==="off"){let V=a?"on":"off";V!==H&&(t.set(i.leak,V),i.onReport?.(t))}e+=r,e>=60&&(e=0,i.checkIn?.(t,C))}}var wa=/sensor_wleak|flood\.agl02|flood\.acn001|sjcgq1[123]lm|wls-s01|wl-s02d|as010|water leak sensor/,bM=6,yM=60,SM=15,ZM=2.85,z7=5e3,_M=1e3,o0=class o0 extends M1{constructor(){super(...arguments);this.primaryRole="leak";this.viewBox=O0;this.defaultName="Aqara Water Leak Sensor";this.roleSpecs={leak:{domains:["binary_sensor"],keys:["water_leak","moisture","ias_zone","leak"],deviceClasses:["moisture"],patterns:[/_water_leak$/,/_moisture$/,/_ias_?zone$/,/_leak$/,/_flood$/],filter:e=>!["battery","connectivity","tamper","problem","update","safety"].includes(e.state?.attributes.device_class??""),anyOfDomain:!0},battery_low:{domains:["binary_sensor"],keys:["battery_low"],deviceClasses:["battery"],patterns:[/_battery_low$/]},battery:{domains:["sensor"],keys:["battery"],deviceClasses:["battery"],units:["%"],patterns:[/_battery$/]},voltage:{domains:["sensor"],keys:["voltage","battery_voltage"],deviceClasses:["voltage"],units:["mV","V"],patterns:[/_voltage$/]},temperature:{domains:["sensor"],keys:["device_temperature"],deviceClasses:["temperature"],patterns:[/_device_temperature$/,/_temperature$/]},linkquality:{domains:["sensor"],keys:["lqi","linkquality"],units:["lqi"],patterns:[/_linkquality$/,/_lqi$/]},rssi:{domains:["sensor"],keys:["rssi"],deviceClasses:["signal_strength"],units:["dBm"],patterns:[/_rssi$/]},last_seen:{domains:["sensor"],keys:["last_seen"],deviceClasses:["timestamp"],patterns:[/_last_seen$/]},identify:{domains:["button"],keys:["identify"],deviceClasses:["identify"],patterns:[/_identify$/]}};this.puddle=new L4(ba);this.clock=0;this.dripIn=.4;this.landings=[];this.ledFrom=-1;this.density=o0.densityFor(420);this.imagesReady=()=>this.bump()}static getConfigElement(){return document.createElement("aqara-water-leak-card-editor")}static getStubConfig(e){return w1(e,["zha","mqtt","homekit_controller","matter"],t=>wa.test(`${t.model} ${t.modelId}`))}defaultDevice(e){return j1(e,["zha","mqtt","homekit_controller","matter"],t=>wa.test(`${t.model} ${t.modelId}`))[0]}demoFixture(){return _a()}getCardSize(){return 6}connectedCallback(){super.connectedCallback(),this.sinceTimer??=setInterval(()=>this._visible&&this.bump(),3e4)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.sinceTimer),this.sinceTimer=void 0}leak(){let e=this.ent("leak");if(!e)return"missing";if(e.state==="unavailable")return"unavailable";if(e.state!=="on"&&e.state!=="off")return"unknown";let t=e.state==="on";return(this._config?.invert?!t:t)?"wet":"dry"}reading(){let e=this.leak();return e==="wet"?!0:e==="dry"?!1:void 0}isOn(){let e=this.leak();return e==="wet"||e==="dry"}hasPower(){return!1}batteryPct(){return this.num("battery")}volts(){let e=this.num("voltage");return e!==void 0?this.attr("voltage","unit_of_measurement")==="mV"||e>100?e/1e3:e:this.num("battery","battery_voltage")}batteryLow(){if(this.isTrue("battery_low"))return!0;let e=this.batteryPct();if(e!==void 0&&e<=SM)return!0;let t=this.volts();return t!==void 0&&t<=ZM}lastSeen(){let e=this.ent("last_seen");if(e&&e.state&&!["unknown","unavailable"].includes(e.state)){let r=Date.parse(e.state);if(Number.isFinite(r))return{at:r,exact:!0}}let t=0;for(let r of["leak","battery","voltage","temperature","linkquality","rssi","battery_low"]){let o=this.ent(r);if(!o||o.state==="unavailable")continue;let a=Date.parse((o.last_reported??o.last_updated)||"");Number.isFinite(a)&&(t=Math.max(t,a))}return t?{at:t,exact:!1}:void 0}since(){let e=this.ent("leak"),t=e?Date.parse(e.last_changed):NaN;return Number.isFinite(t)?t:void 0}span(e){let t=Math.max(0,Math.round(e/1e3));if(t<45)return;let r=Math.round(t/60);if(r<60)return{n:String(r),unit:"min"};let o=Math.floor(r/60);if(o<24)return r%60&&o<6?{n:`${o} h ${r%60}`,unit:"min"}:{n:String(o),unit:"h"};let a=Math.floor(o/24);return{n:String(a),unit:a===1?"day":"days"}}ago(e){let t=this.span(e);return t?`${t.n} ${t.unit}`:"under a minute"}agoText(e){let t=this.span(e);return t?`${t.n} ${t.unit} ago`:"just now"}clockTime(e){let t=new Date(e),r=this.h?.locale?.language||void 0,o=new Date().toDateString()===t.toDateString();try{return o?t.toLocaleTimeString(r,{hour:"numeric",minute:"2-digit"}):t.toLocaleString(r,{weekday:"short",hour:"numeric",minute:"2-digit"})}catch{return t.toISOString().slice(11,16)}}statusText(){let e=this.leak(),t=this.since();switch(e){case"missing":return"Not found";case"unavailable":return"Offline \xB7 no data";case"unknown":return"Waiting for the first report";case"wet":return t?`Leak detected \xB7 ${this.span(Date.now()-t)?this.ago(Date.now()-t):"just now"}`:"Leak detected";default:return t&&Date.now()-t<864e5?`Dry \xB7 since ${this.clockTime(t)}`:"Dry"}}alerts(){let e=[],t=this.leak(),r=this.since();if(t==="wet"?e.push({icon:q3,text:r?`Water at the sensor since ${this.clockTime(r)}${this.span(Date.now()-r)?` (${this.ago(Date.now()-r)})`:""}. Find the source and shut off the supply if needed.`:"Water at the sensor. Find the source and shut off the supply if needed.",tone:"error"}):t==="unavailable"?e.push({icon:C7,text:`No reports from the sensor, so a leak would go unnoticed. Zigbee marks a silent battery sensor unavailable (after ${bM} h in ZHA). Check the CR2032 and the distance to the nearest router.`,tone:"warn"}):t==="unknown"&&e.push({icon:Q1,text:"No leak state yet. It appears with the sensor\u2019s next report.",tone:"info"}),this.batteryLow()&&t!=="unavailable"){let a=this.batteryPct(),H=this.volts(),V=[a!==void 0?`${this.fmt(a)} %`:"",H!==void 0?`${this.fmt(H,2)} V`:""].filter(Boolean).join(" \xB7 ");e.push({icon:r5,text:`Battery low${V?` (${V})`:""}. Replace the CR2032 under the screw-in bottom cap.`,tone:"warn"})}let o=this.lastSeen();return t==="dry"&&o?.exact&&Date.now()-o.at>2.5*yM*6e4&&e.push({icon:p1,text:`Not heard from for ${this.ago(Date.now()-o.at)}. It normally checks in about once an hour.`,tone:"warn"}),e}stats(){let e=[],t=this.leak(),r=this.since();if(e.push({key:"water",icon:t==="wet"?q3:J0,label:"Water",value:t==="wet"?"Wet":t==="dry"?"Dry":"\u2014",sub:t==="wet"||t==="dry"?r?`since ${this.clockTime(r)}`:void 0:t==="unavailable"?"Unavailable":"No data",tone:t==="wet"?"error":t==="dry"?"good":void 0,entity:this.eid("leak")}),this.ent("battery")||this.ent("voltage")){let L=this.batteryPct(),s=this.volts(),l=this.batteryLow();e.push({key:"battery",icon:l?r5:I3,label:"Battery",value:L!==void 0?this.fmt(L):s!==void 0?this.fmt(s,2):"\u2014",unit:L!==void 0?"%":s!==void 0?"V":void 0,sub:[L!==void 0&&s!==void 0?`${this.fmt(s,2)} V`:"",l?"low":"CR2032"].filter(Boolean).join(" \xB7 "),tone:l?"warn":void 0,entity:this.eid("battery")??this.eid("voltage")})}let o=this.ent("temperature");o&&e.push({key:"temp",icon:h2,label:"Sensor temp",value:this.fmt(this.num("temperature")),unit:o.attributes.unit_of_measurement,sub:"inside the sensor",entity:o.entity_id});let a=this.num("linkquality"),H=this.num("rssi");(this.ent("linkquality")||this.ent("rssi"))&&e.push({key:"signal",icon:FC,label:"Signal",value:a!==void 0?this.fmt(a):H!==void 0?this.fmt(H):"\u2014",unit:a!==void 0?"LQI":H!==void 0?"dBm":void 0,sub:a!==void 0?$a(a/255):H!==void 0?$a((H+95)/40):void 0,entity:this.eid("linkquality")??this.eid("rssi")});let V=this.lastSeen(),n=V?this.span(Date.now()-V.at):void 0;return e.push({key:"seen",icon:te,label:"Last seen",value:V?n?n.n:"Now":"\u2014",unit:n?.unit,sub:V?`${n?"ago \xB7 ":""}${this.clockTime(V.at)}`:void 0,entity:this.eid("last_seen")}),e}static densityFor(e){let t=typeof window<"u"?Math.min(3,window.devicePixelRatio||1):1,r=e*t/O0[0];return Math.max(1,Math.min(4,Math.ceil(r*2)/2))}renderStage(){return Sa({dark:this.dark,density:this.density,ready:this.imagesReady,muted:this.reading()===void 0},this.uid)}renderOverlay(){let e=this.leak();if(e==="missing")return b;let t=this.since(),r=e==="wet"?"Wet":e==="dry"?"Dry":e==="unavailable"?"Offline":"\u2014",o=e==="wet"?"Water at the probes":e==="dry"?"No water detected":e==="unavailable"?"No data":"Waiting for a report",a=this.lastSeen(),H=t?this.span(Date.now()-t):void 0,V=(e==="wet"||e==="dry")&&t?e==="wet"?`since ${this.clockTime(t)}${H?` \xB7 ${H.n} ${H.unit}`:""}`:H?`for ${H.n} ${H.unit}`:`since ${this.clockTime(t)}`:a?`last seen ${this.agoText(Date.now()-a.at)}`:"";return x`<div class="hero left">
      <div class="big ${e==="wet"?"wet":e==="dry"?"":"dim"}">${r}</div>
      <div class="cap">${o}</div>
      ${V?x`<div class="cap2">${V}</div>`:b}
    </div>`}renderControls(){if(!this.eid("identify")||!this.ent("identify")||this.st("identify")==="unavailable")return b;let t=this.ledFrom>=0&&performance.now()-this.ledFrom<z7;return x`<div class="chips">
      <button class="chip ${t?"on blinking":""}" title="Blink the sensor’s blue LED to find it" @click=${()=>this.identify()}>
        ${z(N3)} Identify <span class="state">${t?"Blinking":"Blink LED"}</span>
      </button>
    </div>`}identify(){let e=this.eid("identify");e&&(this.ledFrom=performance.now(),this.bump(),this.call("button","press",{entity_id:e}),setTimeout(()=>this.bump(),z7+50))}ledLevel(e){if(this.ledFrom<0)return 0;let t=e-this.ledFrom;if(t<0||t>z7)return 0;let r=t%_M;return r<30?r/30:r<230?1:r<330?1-(r-230)/100:0}wantsAnimation(){let e=this.reading();return e===!0||e===!1&&this.puddle.level>0||this.ledFrom>=0&&performance.now()-this.ledFrom<z7+100}onFrame(e,t){this.clock+=e;let r=this.reading(),o=r===!0;r!==void 0&&this.puddle.step(e,o),s4(this.renderRoot,"aq-water",this.puddle,.5+.5*Math.sin(this.clock*.6));let a=this.field;if(a)for(this.puddle.wet&&this.syncRipples(a),o&&(this.dripIn-=e,this.dripIn<=0&&(this.dripIn=1.1+Math.random()*.6,a.burst("fall",1),this.landings.push(this.clock+o0.FALL.seconds)));this.landings.length&&this.landings[0]<=this.clock;)this.landings.shift(),this.puddle.wet&&a.burst("ripple",3);_t(this.renderRoot,this.ledLevel(t))}updated(e){let t=this.reading(),r=this.animationsEnabled;t!==void 0&&(this.wetApplied===void 0||!r)&&this.puddle.settle(t),t!==void 0&&(this.wetApplied=t);let o=this.st("identify");if(o&&o!==this.lastIdentify){let H=Date.parse(o);this.lastIdentify!==void 0&&Number.isFinite(H)&&Date.now()-H<4e3&&performance.now()-this.ledFrom>z7&&(this.ledFrom=performance.now()-Math.max(0,Date.now()-H)),this.lastIdentify=o}super.updated(e),s4(this.renderRoot,"aq-water",this.puddle,.5),_t(this.renderRoot,r?this.ledLevel(performance.now()):0);let a=this.renderRoot.querySelector(".stage");if(a&&a.clientWidth>0){let H=o0.densityFor(a.clientWidth);H!==this.density&&(this.density=H,this.bump())}}syncRipples(e){let t=Zt(Z5[0],Z5[1]),r=o0.FALL.land;this.silhouette??=typeof Path2D<"u"?new Path2D(ya):void 0;let o=this.dark;e.set("ripple",{kind:"ring",x:r[0],y:r[1],rate:this.animationsEnabled?0:1.4,angle:0,speed:[0,0],life:[.35,.95],size:[.8*t.scale,21*t.scale],alpha:o?.3:.38,color:o?"214,226,238":"255,255,255",width:.6,squash:t.squash,fadeIn:.06,clipPath:this.puddle.path2d(),clipOut:this.silhouette})}syncEffects(e){let t=o0.FALL,r=this.dark;e.set("fall",{kind:"streak",x:t.enter[0],y:t.enter[1],rate:0,angle:t.angle,speed:[t.speed,t.speed],life:[t.seconds+1/60,t.seconds+1/60],size:[1.1,1.1],alpha:r?.5:.75,color:r?"220,232,245":"255,255,255",fadeIn:0,trail:1/60,clip:[0,-20,O0[0],t.land[1]+20]}),this.puddle.wet?this.syncRipples(e):e.set("ripple",null)}};o0.styles=[u1,b1,G`
      ${_1(Za)}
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
    `],o0.FALL=(()=>{let e=a5(Z5[0],Z5[1],bt),t=0,r=St;for(let s=0;s<30;s++){let l=(t+r)/2;a5(Z5[0],Z5[1],l)[1]>-4?t=l:r=l}let o=a5(Z5[0],Z5[1],t),H=Math.sqrt(2*9810*(St-t/2)),n=t/H,L=Math.hypot(e[0]-o[0],e[1]-o[1]);return{land:e,enter:o,speed:L/n,seconds:n,angle:Math.atan2(e[1]-o[1],e[0]-o[0])}})();var _6=o0;function $a(i){return i>=.6?"strong":i>=.35?"good":i>=.18?"fair":"weak"}var wt=Math.PI/180,ka=(i,C)=>[i[0]-C[0],i[1]-C[1],i[2]-C[2]],w6=(i,C)=>i[0]*C[0]+i[1]*C[1]+i[2]*C[2],wM=(i,C)=>[i[1]*C[2]-i[2]*C[1],i[2]*C[0]-i[0]*C[2],i[0]*C[1]-i[1]*C[0]];function Z1(i){let C=i.azimuth*wt,e=i.elevation*wt,t=[Math.sin(C)*Math.cos(e),Math.sin(e),Math.cos(C)*Math.cos(e)],r=[Math.cos(C),0,-Math.sin(C)],o=wM(t,r);if(i.roll){let V=i.roll*wt,n=Math.cos(V),L=Math.sin(V),s=[r[0]*n+o[0]*L,r[1]*n+o[1]*L,r[2]*n+o[2]*L];o=[o[0]*n-r[0]*L,o[1]*n-r[1]*L,o[2]*n-r[2]*L],r=s}let a=!Number.isFinite(i.distance),H=a?1200:i.distance;return{eye:[i.target[0]+t[0]*H,i.target[1]+t[1]*H,i.target[2]+t[2]*H],right:r,up:o,back:t,focal:a?0:i.scale*i.distance,scale:i.scale,cx:i.at[0],cy:i.at[1]}}function D1(i,C){let e=ka(C,i.eye),t=w6(e,i.right),r=w6(e,i.up),o=-w6(e,i.back);return i.focal>0?[i.cx+i.focal*t/o,i.cy-i.focal*r/o,o]:[i.cx+i.scale*t,i.cy-i.scale*r,o]}function $2(i,C){if(i.focal<=0)return i.scale;let e=-w6(ka(C,i.eye),i.back);return i.focal/e}var M=i=>{let C=i.toFixed(4).replace(/0+$/,"");return C.endsWith(".")?`${C}0`:C},o2=i=>`vec3(${M(i[0])}, ${M(i[1])}, ${M(i[2])})`,a0=(i,C)=>[i[0]-C[0],i[1]-C[1],i[2]-C[2]],I7=i=>Math.hypot(i[0],i[1],i[2]);function $M(i,C=-1/0){let e=i.length,t=(a,H,V,n,L)=>{let s=(L-V)/(n-V);return[a[0]+(H[0]-a[0])*s,a[1]+(H[1]-a[1])*s,a[2]+(H[2]-a[2])*s]},r=a=>a<0?a0(i[0],a0(i[1],i[0])):a>=e?a0(i[e-1],a0(i[e-2],i[e-1])):i[a],o=[];for(let a=0;a<e-1;a++){let[H,V,n,L]=[r(a-1),r(a),r(a+1),r(a+2)],s=0,l=s+Math.sqrt(I7(a0(V,H))),d=l+Math.sqrt(I7(a0(n,V))),p=d+Math.sqrt(I7(a0(L,n))),c=Math.max(8,Math.ceil(I7(a0(n,V))/.4));for(let f=0;f<c;f++){let v=l+(d-l)*f/c,m=t(H,V,s,l,v),h=t(V,n,l,d,v),u=t(n,L,d,p,v),A=t(t(m,h,s,d,v),t(h,u,l,p,v),l,d,v);o.push([A[0],Math.max(A[1],C),A[2]])}}return o.push(i[e-1]),o}function x3(i,C=-1/0,e=3){let t=$M(i,C),r=(V,n)=>{let L=a0(n,V),s=I7(L)||1;return[L[0]/s,L[1]/s,L[2]/s]},o=Math.cos(e*Math.PI/180),a=[t[0]],H=r(t[0],t[1]);for(let V=1;V<t.length-1;V++){let n=r(t[V],t[V+1]);n[0]*H[0]+n[1]*H[1]+n[2]*H[2]<o&&(a.push(t[V]),H=n)}return a.push(t[t.length-1]),a}function d4(i,C,e){let t=a=>{let H=[1/0,1/0,1/0],V=[-1/0,-1/0,-1/0];for(let n of a)for(let L=0;L<3;L++)H[L]=Math.min(H[L],n[L]),V[L]=Math.max(V[L],n[L]);return{c:H.map((n,L)=>(n+V[L])/2),h:H.map((n,L)=>(V[L]-n)/2)}},r=t(C),o=[];for(let a=0;a<C.length-1;a+=8){let H=C.slice(a,Math.min(C.length,a+9)),V=t(H),n=H.slice(1).map((L,s)=>`    d = min(d, sdSeg(p, ${o2(H[s])}, ${o2(L)}));`).join(`
`);o.push(`  if (sdBox(p - ${o2(V.c)}, ${o2(V.h)}) < d) {
${n}
  }`)}return`float ${i}Box(vec3 p) { return sdBox(p - ${o2(r.c)}, ${o2(r.h.map(a=>a+e+1))}); }
float ${i}(vec3 p) {
  float d = 1e5;
${o.join(`
`)}
  return d - ${M(e)};
}`}var $6=11.11,h1=-80,k6=-62,Oa={barrelR:17.5,barrelX:[-20,14],cupR:14,cupEnd:40,ringX:[14,21],ringApothem:16.6,taperX:[-24,-20],bossR:9.5,bossTop:23,nutApothem:9.2,nutTop:27,drain:{x:-10,y:-5,r:6,z:23}},Ta={flat:{u0:-8,u1:27,w:7.2,y0:27.3,y1:29.7},riser:{a:[26.5,28.6],b:[39,43.6],w:6.2,t:1.25},grip:{u0:38,u1:101,w:9,y:44,t:2.8}},$t=7,H5={x:43,z:-4,r:8},p4={zc:.5,a:70.3,b:29.5,n:3,crown:105.5,domeX:3,domeZ:1.2,bottom:66,seam:81};function O6(i,C){let e=i/60,t=(C-p4.zc)/29;return p4.crown-p4.domeX*e*e-p4.domeZ*t*t}var a2=[-36.4,-$6-.9,0],a1={x:4,z:18,w:26,h:31,d:8,heading:188},Ra=16,kt=(()=>{let i=a1.heading*Math.PI/180,C=[Math.cos(i),Math.sin(i)];return{along:C,across:[-C[1],C[0]],mid:Ra}})();function N7(i,C,e){let{along:t,across:r}=kt,o=C-Ra;return[a1.x+r[0]*i+t[0]*o,h1+a1.d/2+e,a1.z+r[1]*i+t[1]*o]}var W7=[-8,12],W1=[400,360],g3=Z1({target:[0,12,0],azimuth:32,elevation:24,distance:700,scale:1.28,at:[252,210]}),fA={lr:{w:1067,h:1067,cam:Z1({target:[0,0,0],azimuth:.8,elevation:1.7,distance:1500,scale:3.38,at:[541.5,425.9],roll:-.4})},video:{w:1280,h:720,cam:Z1({target:[0,0,0],azimuth:0,elevation:12,distance:900,scale:3.71,at:[655,518]})},semi:{w:1e3,h:1e3,cam:Z1({target:[0,40,0],azimuth:31.7,elevation:24.2,distance:1500,scale:5.73,at:[517.5,473.9],roll:-3.4})},bottom:{w:667,h:667,cam:Z1({target:[0,0,0],azimuth:180,elevation:-90,distance:1/0,scale:4.26,at:[334,300]})},top:{w:1e3,h:640,cam:Z1({target:[0,0,0],azimuth:0,elevation:90,distance:1/0,scale:6,at:[500,330]})}};var V5=i=>D1(g3,i),T6=$2(g3,a2),Pa=V5(a2),Fa=V5([a2[0],h1+.4,a2[2]]),g2={x:Pa[0],y:Pa[1],floor:Fa[1],landX:Fa[0]},Tt=(()=>{let i=V5([a2[0]-5,h1,a2[2]]),C=V5([a2[0]+5,h1,a2[2]]),e=V5([a2[0],h1,a2[2]-5]),t=V5([a2[0],h1,a2[2]+5]);return Math.hypot(t[0]-e[0],t[1]-e[1])/Math.hypot(C[0]-i[0],C[1]-i[1])})();function R6(i,C,e=.3){let t=V5([i,h1+e,C]);return[t[0],t[1]]}var H0={cx:W7[0],cy:W7[1],rx:58,squash:1,seed:3,spread:12,dry:10,recede:4,from:[a2[0],a2[2]],project:(i,C)=>R6(i,C)},Ea=(()=>{let i=[[13,0],[15.5,18],[15.5,26],[3,a1.h+4]],C=[];for(let[a,H]of i)for(let V of[-1,1])for(let n of[-a1.d/2,a1.d/2]){let L=V5(N7(V*a,H,n));C.push([L[0],L[1]])}C.sort((a,H)=>a[0]-H[0]||a[1]-H[1]);let e=(a,H,V)=>(H[0]-a[0])*(V[1]-a[1])-(H[1]-a[1])*(V[0]-a[0]),t=a=>{let H=[];for(let V of a){for(;H.length>=2&&e(H[H.length-2],H[H.length-1],V)<=0;)H.pop();H.push(V)}return H.slice(0,-1)},r=[...t(C),...t([...C].reverse())],o=0;return r.forEach((a,H)=>{let V=r[(H+1)%r.length];o+=a[0]*V[1]-V[0]*a[1]}),o>0&&r.reverse(),`M${r.map(([a,H])=>`${a.toFixed(2)} ${H.toFixed(2)}`).join(" L")}Z`})(),c4=(()=>{let i=[H5.x,O6(H5.x,H5.z)+.2,H5.z],C=V5(i),e=6.2,t=V5([i[0]+e,O6(i[0]+e,i[2])+.2,i[2]]),r=V5([i[0],O6(i[0],i[2]+e)+.2,i[2]+e]);return{cx:C[0],cy:C[1],a:[t[0]-C[0],t[1]-C[1]],b:[r[0]-C[0],r[1]-C[1]]}})(),m4=i=>i.toFixed(3),Ot=i=>`matrix(${m4(c4.a[0]*i)} ${m4(c4.a[1]*i)} ${m4(c4.b[0]*i)} ${m4(c4.b[1]*i)} ${m4(c4.cx)} ${m4(c4.cy)})`,kM={idle:["#eafff0","#3ddc7a"],opening:["#eafff0","#3ddc7a"],closing:["#fff8de","#ffc23d"],alarm:["#ffe9e6","#ff3b30"]},Ba=R6(W7[0]-8,W7[1]-30);function Da(i,C,e){let t=V=>`${C}-${V}`,r=V=>`url(#${t(V)})`,o=i.led==="off"||i.ledLevel<=0?void 0:kM[i.led],a=Math.max(.25,i.ledLevel),H=`0 0 ${W1[0]} ${W1[1]}`;return x`<canvas class="vz-back"></canvas>
    <svg class="vz-mid ${i.dark?"vz-dark":""}" viewBox=${H} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs>${g6(C,i.dark)}</defs>
      ${b6(C,"vz-pd",{x:Ba[0],y:Ba[1],rx:26,ry:26*Tt})}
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
              <stop offset="0" stop-color=${o[1]} stop-opacity=${i.dark?.55:.4} />
              <stop offset="0.5" stop-color=${o[1]} stop-opacity=${i.dark?.16:.1} />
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
      ${o?g`<g class="vz-led ${i.led}" style=${`--vz-led:${(.35+.65*a).toFixed(3)}`}>
            <circle r="1" transform=${Ot(2.6)} fill=${r("halo")} />
            <circle r="1" transform=${Ot(.95)} fill=${r("core")} />
            <circle class="vz-led-hot" r="1" transform=${Ot(.7)} fill=${r("led")} />
          </g>`:g``}
      <ellipse class="vz-bead" cx=${g2.x} cy=${g2.y} rx="0" ry="0" fill=${r("bead")} />
      ${e?g``:g`<text x=${W1[0]/2} y=${W1[1]/2} text-anchor="middle" font-size="12" fill="currentColor" opacity="0.6">3D view needs WebGL</text>`}
    </svg>`}var za=`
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
`;var T0=2.3,OM=x3([[-47,58,-23],[-49,53,-29.5],[-58,44,-32],[-71,26,-32],[-78,-6,-30],[-81,-44,-26],[-82.5,h1+14,-20.5],[-84.5,h1+6.5,-14.5],[-87.5,h1+3.4,-10],[-92,h1+T0+.25,-6],[-98,h1+T0+.02,-2.5],[-120,h1+T0,2],[-200,h1+T0,8],[-340,h1+T0,11],[-560,h1+T0,12]],h1+T0),R0=1.1,TM=x3([...[[3.2,4],[6,3.95],[10,3.6],[14,2.95],[18,2.2],[22,1.6],[26,1.25],[30,1.1]].map(([i,C])=>N7(0,a1.h+i,C-a1.d/2)),[a1.x-61,h1+R0,a1.z-4.5],[a1.x-84,h1+R0,a1.z-2],[a1.x-118,h1+R0,a1.z+3],[a1.x-184,h1+R0,a1.z+9],[a1.x-334,h1+R0,a1.z+15],[-640,h1+R0,a1.z+16]],h1+R0),Ia=(()=>{let i=[1/0,1/0,1/0],C=[-1/0,-1/0,-1/0];for(let e of[-a1.w/2-3,a1.w/2+3])for(let t of[-1,a1.h+4.5])for(let r of[-a1.d/2-.5,a1.d/2+1]){let o=N7(e,t,r);for(let a=0;a<3;a++)i[a]=Math.min(i[a],o[a]),C[a]=Math.max(C[a],o[a])}return{c:i.map((e,t)=>(e+C[t])/2),h:i.map((e,t)=>(C[t]-e)/2)}})(),{along:Na,across:Wa,mid:RM}=kt,G7=.22,V0=p4,j=Oa,O1=Ta,b3=(()=>{let[i,C]=O1.riser.a,[e,t]=O1.riser.b,r=Math.hypot(e-i,t-C);return{cu:(i+e)/2,cy:(C+t)/2,ca:(e-i)/r,sa:(t-C)/r,hl:r/2}})(),PM=`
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
  float barrel = sdCyl(r, p.x - ${M((j.barrelX[0]+j.barrelX[1])/2)}, ${M(j.barrelR)}, ${M((j.barrelX[1]-j.barrelX[0])/2)}, 3.0);
  float taper = max(r - mix(${M(j.barrelR-1.5)}, ${M(j.cupR)}, clamp((${M(j.barrelX[0])} - p.x) / ${M(j.taperX[1]-j.taperX[0])}, 0.0, 1.0)), abs(p.x - ${M((j.taperX[0]+j.taperX[1])/2)}) - ${M((j.taperX[1]-j.taperX[0])/2+.6)});
  float ring = max(sdHex(p.yz, ${M(j.ringApothem)}) - 0.6, abs(p.x - ${M((j.ringX[0]+j.ringX[1])/2)}) - ${M((j.ringX[1]-j.ringX[0])/2)});
  // sweat cups, with a small bead at each mouth
  float cupL = sdCyl(r, p.x - ${M((j.taperX[0]-j.cupEnd)/2)}, ${M(j.cupR)}, ${M((j.cupEnd+j.taperX[0])/2)}, 1.0);
  float cupR = sdCyl(r, p.x - ${M((j.ringX[1]+j.cupEnd)/2)}, ${M(j.cupR)}, ${M((j.cupEnd-j.ringX[1])/2)}, 1.0);
  float body = smin(barrel, min(taper, cupL), 2.0);
  body = min(body, min(ring, cupR));
  // stem neck and hex packing nut
  float boss = sdCyl(length(p.xz), p.y - ${M(j.bossTop-6)}, ${M(j.bossR)}, 6.0, 1.4);
  body = smin(body, boss, 3.0);
  float nut = max(sdHex(p.xz, ${M(j.nutApothem)}) - 0.4, abs(p.y - ${M((j.bossTop+j.nutTop)/2)}) - ${M((j.nutTop-j.bossTop)/2)});
  body = min(body, nut);
  // drain cap on the front, low on the barrel
  vec2 dc = p.xy - vec2(${M(j.drain.x)}, ${M(j.drain.y)});
  float cap = sdCyl(length(dc), p.z - ${M(j.drain.z-5)}, ${M(j.drain.r)}, 5.0, 0.9);
  body = smin(body, cap, 1.4);
  vec2 res = vec2(body, M_BRASS);
  // solder fillets where the pipe enters the cups
  float solder = length(vec2(r - ${M($6+.3)}, ax - ${M(j.cupEnd+.15)})) - 1.0;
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
  float sleeveBot = uBare > 0.5 ? 36.0 : ${M(36+$t)};
  float sleeve = sdCyl(pr, q.y - 0.5 * (sleeveBot + 57.1), 12.6, 0.5 * (57.1 - sleeveBot), 0.9);
  // fork (grey Delrin, as on the LR): a U round the foot of the sleeve, rounded behind and open in
  // front, its two prongs reaching forward either side of the handle with a short tooth at each tip
  // (the underside, straight-on and parts shots). Installed, it rides on the handle FORK_LIFT higher
  // than it hangs in the product shots, which are rendered with uBare.
  vec3 qf0 = q - vec3(0.0, uBare > 0.5 ? 0.0 : ${M($t)}, 0.0);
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
  float flatEnd = sdRBox(q - vec3(0.0, ${M((O1.flat.y0+O1.flat.y1)/2)}, ${M((O1.flat.u0+O1.flat.u1)/2)}), vec3(${M(O1.flat.w)}, ${M((O1.flat.y1-O1.flat.y0)/2)}, ${M((O1.flat.u1-O1.flat.u0)/2)}), 0.8);
  vec2 rl = vec2(q.z - ${M(b3.cu)}, q.y - ${M(b3.cy)});
  rl = vec2(${M(b3.ca)} * rl.x + ${M(b3.sa)} * rl.y, -${M(b3.sa)} * rl.x + ${M(b3.ca)} * rl.y);
  float ris = sdRBox(vec3(q.x, rl.y, rl.x), vec3(${M(O1.riser.w)}, ${M(O1.riser.t)}, ${M(b3.hl+1.2)}), 0.6);
  float metal = min(flatEnd, ris);
  float stem = sdCyl(pr, q.y - ${M((j.nutTop+O1.flat.y0)/2)}, 3.6, ${M((O1.flat.y0-j.nutTop)/2+.4)}, 0.3);
  float lnut = max(sdHex(q.xz, 5.0) - 0.3, abs(q.y - ${M(O1.flat.y1+1.75)}) - 1.75);
  metal = min(metal, min(stem, lnut));
  if (uBare > 0.5) return res;
  res = opU(res, vec2(metal, M_STEEL));
  float gl2 = sdRect(vec2(q.x, q.z - ${M((O1.grip.u0+O1.grip.u1)/2)}), vec2(${M(O1.grip.w)}, ${M((O1.grip.u1-O1.grip.u0)/2)}), 5.0);
  vec2 gw = vec2(gl2 + 2.4, abs(q.y - ${M(O1.grip.y)}) - ${M(O1.grip.t)} + 2.4);
  float grip = min(max(gw.x, gw.y), 0.0) + length(max(gw, 0.0)) - 2.4;
  res = opU(res, vec2(grip, M_GRIP));
  return res;
}

// ---- housing, legs and collar --------------------------------------------------------------------
/** Plan of the housing: a superellipse, squarer behind (where the legs come down) than in front. */
float sdPlan(vec2 q) {
  vec2 ab = vec2(${M(V0.a)}, ${M(V0.b)});
  float n = q.y < 0.0 ? 3.4 : ${M(V0.n)};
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
  vec2 q = vec2(p.x, p.z - ${M(V0.zc)});
  float dp = sdPlan(q);
  float top = ${M(V0.crown)} - ${M(V0.domeX)} * (q.x / 60.0) * (q.x / 60.0) - ${M(V0.domeZ)} * (q.y / 29.0) * (q.y / 29.0);
  // the underside is about 3 mm higher at the right end of the arch than the left (LR shot)
  float bot = ${M(V0.bottom)} + 0.6 + 1.5 * clamp(p.x / 30.0, -1.0, 1.0);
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
${d4("powerCable",OM,T0)}
${d4("probeLead",TM,R0)}
/**
 * The leak probe, lying flat. In its own frame x runs across its face, y along it from the feet to the
 * peak and z out of its face, which looks up.
 */
vec2 mapProbe(vec3 p) {
  vec3 q0 = p - vec3(${M(a1.x)}, ${M(h1+a1.d/2)}, ${M(a1.z)});
  vec3 q = vec3(dot(q0.xz, vec2(${M(Wa[0])}, ${M(Wa[1])})), dot(q0.xz, vec2(${M(Na[0])}, ${M(Na[1])})) + ${M(RM)}, q0.y);
  float ux = abs(q.x);
  float wz = abs(q.z);
  // outline of the tab: square sides, a low roof up to the peak, two feet with a notch between them
  float outline = max(max(ux - ${M(a1.w/2)}, (q.y + 0.54 * ux - ${M(a1.h)}) * 0.88), -q.y);
  outline = max(outline, -max(ux - 7.5, (q.y + 0.47 * ux - 6.0) * 0.905));
  // its faces: flat below a shallow V across them, bevelled back above it toward the peak
  float faces = max(wz - ${M(a1.d/2)}, (wz + ${M(G7)} * q.y - ${M(G7*.35)} * ux - ${M(a1.d/2+G7*17.7)}) * ${M(1/Math.hypot(1,G7,G7*.35))});
  float d = rinter(outline, faces, 0.8);
  // a mounting ear at each shoulder: a short tube through the tab
  vec2 ec = vec2(ux - 11.0, q.y - 22.0);
  d = smin(d, sdCyl(length(ec), q.z, 4.0, ${M(a1.d/2)}, 0.7), 1.2);
  d = max(d, 1.8 - length(ec));
  // strain relief at the peak, with a ring round its top
  float rr = length(q.xz);
  d = smin(d, sdCyl(rr, q.y - ${M(a1.h+.8)}, 2.3, 2.6, 0.5), 1.0);
  d = min(d, sdCyl(rr, q.y - ${M(a1.h+2.6)}, 2.8, 0.45, 0.3));
  vec2 res = vec2(d, M_PROBE);
  // the two pins: metal strips showing in a window on the face, and their ends in the notch between the feet
  float strips = sdRBox(vec3(ux - 1.8, q.y - 10.5, q.z - ${M(a1.d/2-.1)}), vec3(0.75, 3.6, 0.4), 0.2);
  float pins = sdRBox(vec3(ux - 1.8, q.y - 3.3, q.z), vec3(0.7, 2.6, 0.45), 0.2);
  return opU(res, vec2(min(strips, pins), M_CONTACT));
}

vec2 mapObj(vec3 p) {
  vec2 res = vec2(max(length(p.yz) - ${M($6)}, abs(p.x) - 900.0), M_COPPER);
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
  if (sdBox(p - ${o2(Ia.c)}, ${o2(Ia.h)}) < res.x) res = opU(res, mapProbe(p));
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
      float sg = 1.0 - smoothstep(0.18, 0.55, abs(p.y - ${M(V0.seam)}));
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
    float machined = step(${M(j.ringX[1])}, abs(p.x)) + step(${M(j.bossTop)}, p.y);
    mt.rough = mix(mt.rough, 0.24, clamp(machined, 0.0, 1.0));
    n = normalize(n + 0.06 * (vec3(vnoise3(p * 4.0), vnoise3(p * 4.0 + 7.0), vnoise3(p * 4.0 + 13.0)) - 0.5));
    frostable = 1.0;
    wetK = 1.0;
  } else if (m == M_COPPER) {
    mt.metal = 1.0;
    float ox = fbm2(vec2(p.x * 0.018, atan(p.y, p.z) * 0.9));
    float streak = vnoise(vec2(p.x * 0.004, atan(p.y, p.z) * 9.0));
    float nearJoint = 1.0 - smoothstep(${M(j.cupEnd+1)}, ${M(j.cupEnd+9)}, abs(p.x));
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
    float dj = length(vec2(p.x - ${M(a2[0])}, max(p.y - ${M(a2[1]+3)}, 0.0)));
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
  float tF = rd.y < 0.0 ? (${M(h1)} - ro.y) / rd.y : 1e9;
  float tW = rd.z < 0.0 ? (${M(k6)} - ro.z) / rd.z : 1e9;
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
  float corner = isFloor > 0.5 ? p.z - ${M(k6)} : p.y - ${M(h1)};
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
        float tw2 = r.z < 0.0 ? (${M(k6)} - p.z) / r.z : 1e9;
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
`,FM=`
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`,BM=["uOrigin","uStep","uH","uEye","uRight","uUp","uBack","uFocal","uScale","uCenter","uAngle","uFrost","uWet","uDark","uLayer","uWater","uTint","uBare"],_5,Ga=!1,Rt=new Set;function Ka(i){return Rt.add(i),()=>Rt.delete(i)}function Ua(i,C,e){let t=i.createShader(C);if(i.shaderSource(t,e),i.compileShader(t),!i.getShaderParameter(t,i.COMPILE_STATUS)&&!i.isContextLost()){let r=i.getShaderInfoLog(t);throw new Error(`zooz shader: ${r}`)}return t}function qa(i){let C=i.getContext("webgl",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,preserveDrawingBuffer:!1,powerPreference:"default"});if(!C)return;let e=C.createProgram();if(C.attachShader(e,Ua(C,C.VERTEX_SHADER,FM)),C.attachShader(e,Ua(C,C.FRAGMENT_SHADER,PM)),C.bindAttribLocation(e,0,"aPos"),C.linkProgram(e),!C.getProgramParameter(e,C.LINK_STATUS)&&!C.isContextLost())throw new Error(`zooz shader link: ${C.getProgramInfoLog(e)}`);C.useProgram(e);let t=C.createBuffer();C.bindBuffer(C.ARRAY_BUFFER,t),C.bufferData(C.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),C.STATIC_DRAW),C.enableVertexAttribArray(0),C.vertexAttribPointer(0,2,C.FLOAT,!1,0,0);let r={};for(let o of BM)r[o]=C.getUniformLocation(e,o);return{gl:C,canvas:i,prog:e,u:r}}function ja(){if(_5||Ga)return _5;if(typeof document>"u")return;let i=document.createElement("canvas");i.width=64,i.height=64;try{_5=qa(i)}catch(C){console.warn(C),_5=void 0}if(!_5){Ga=!0;return}return i.addEventListener("webglcontextlost",C=>{C.preventDefault(),_5=void 0}),i.addEventListener("webglcontextrestored",()=>{try{_5=qa(i)}catch{_5=void 0}if(_5)for(let C of Rt)C()}),_5}function P6(){return!!ja()}function F6(i,C,e,t,r,o,a,H=[1,.55,.45],V=!0){let n=ja();if(!n)return!1;let{gl:L,canvas:s,u:l}=n;if(L.isContextLost())return!1;let d=Math.max(1,Math.round(t.w*r)),p=Math.max(1,Math.round(t.h*r));return(s.width<d||s.height<p)&&(s.width=Math.max(s.width,d),s.height=Math.max(s.height,p)),L.viewport(0,0,d,p),L.disable(L.SCISSOR_TEST),L.uniform2f(l.uOrigin,t.x,t.y),L.uniform2f(l.uStep,t.w/d,t.h/p),L.uniform1f(l.uH,p),L.uniform3fv(l.uEye,i.eye),L.uniform3fv(l.uRight,i.right),L.uniform3fv(l.uUp,i.up),L.uniform3fv(l.uBack,i.back),L.uniform1f(l.uFocal,i.focal),L.uniform1f(l.uScale,i.scale),L.uniform2f(l.uCenter,i.cx,i.cy),L.uniform1f(l.uAngle,C.angle*Math.PI/180),L.uniform1f(l.uFrost,C.frost),L.uniform1f(l.uWet,C.wet),L.uniform1f(l.uDark,C.dark?1:0),L.uniform1f(l.uLayer,e==="backdrop"||e==="water"?0:e==="objects"?1:2),L.uniform1f(l.uWater,e==="water"?1:0),L.uniform3fv(l.uTint,H),L.uniform1f(l.uBare,C.bare?1:0),L.clearColor(0,0,0,0),L.clear(L.COLOR_BUFFER_BIT),L.drawArrays(L.TRIANGLES,0,3),o.save(),o.imageSmoothingEnabled=!0,o.imageSmoothingQuality="high",V&&o.clearRect(a.x,a.y,a.w,a.h),o.drawImage(s,0,s.height-p,d,p,a.x,a.y,a.w,a.h),o.restore(),!0}var Qa=(()=>{let i=[],C=[],e=H0.rx*1.4;for(let[H,V]of[[H0.cx,H0.cy],H0.from??[H0.cx,H0.cy]])for(let n=0;n<24;n++){let L=n/24*Math.PI*2,s=R6(H+Math.cos(L)*e,V+Math.sin(L)*e);i.push(s[0]),C.push(s[1])}let t=Math.max(0,Math.floor(Math.min(...i))-2),r=Math.max(0,Math.floor(Math.min(...C))-2),o=Math.min(W1[0],Math.ceil(Math.max(...i))+2),a=Math.min(W1[1],Math.ceil(Math.max(...C))+2);return{x:t,y:r,w:o-t,h:a-r}})(),B6=i=>i.getContext("2d"),E6=class{constructor(C){this.root=C;this.dry=document.createElement("canvas");this.wet=document.createElement("canvas");this.keys={back:"",wet:"",obj:""};this.slow=!1}reset(){this.keys={back:"",wet:"",obj:""}}canvases(){let C=this.root.querySelector("canvas.vz-back"),e=this.root.querySelector("canvas.vz-obj");return C&&e?[C,e]:void 0}density(C){let e=C.clientWidth;if(!e)return 0;let t=typeof window<"u"?Math.min(2.5,window.devicePixelRatio||1):1;return Math.max(.5,Math.min(3,e*t/W1[0]))}paint(C,e,t){if(!P6())return!1;let r=this.canvases();if(!r)return!0;let[o,a]=r,H=this.density(a);if(!H)return!0;let V=Math.round(W1[0]*H),n=Math.round(W1[1]*H);(a.width!==V||a.height!==n)&&(a.width=o.width=V,a.height=o.height=n,this.reset());let L=t==="final",s=Math.round(C.angle*10)/10,l=!1,d=`${V}|${C.dark}|${s}|${t}`;if(d!==this.keys.back){let c=H*(L?.65:.4);this.dry.width=Math.max(1,Math.round(W1[0]*c)),this.dry.height=Math.max(1,Math.round(W1[1]*c));let f=B6(this.dry);if(!f)return!0;F6(g3,C,"backdrop",{x:0,y:0,w:W1[0],h:W1[1]},c,f,{x:0,y:0,w:this.dry.width,h:this.dry.height}),this.keys.back=d,this.keys.wet="",l=!0}if(e.wet&&this.keys.wet!==d){let c=Qa,f=H*(L?.75:.45);this.wet.width=Math.max(1,Math.round(c.w*f)),this.wet.height=Math.max(1,Math.round(c.h*f));let v=B6(this.wet);v&&F6(g3,C,"water",c,f,v,{x:0,y:0,w:this.wet.width,h:this.wet.height}),this.keys.wet=d,l=!0}l&&this.composite(e);let p=`${V}|${C.dark}|${s}|${C.frost.toFixed(2)}|${C.wet.toFixed(2)}|${t}`;if(p!==this.keys.obj){let c=B6(a);if(!c)return!0;let f=L&&!this.slow?Math.min(2,Math.sqrt(24e5/(V*n))):Math.min(1,1.6/H),v=performance.now();F6(g3,C,"objects",{x:0,y:0,w:W1[0],h:W1[1]},H*f,c,{x:0,y:0,w:V,h:n}),L&&performance.now()-v>400&&(this.slow=!0),this.keys.obj=p}return!0}composite(C){let e=this.canvases();if(!e||!this.keys.back)return;let[t]=e,r=B6(t);if(!r||(r.setTransform(1,0,0,1,0,0),r.imageSmoothingEnabled=!0,r.imageSmoothingQuality="high",r.clearRect(0,0,t.width,t.height),r.drawImage(this.dry,0,0,t.width,t.height),!C.wet||!this.keys.wet||typeof Path2D>"u"))return;let o=t.width/W1[0],a=Qa;r.save(),r.setTransform(o,0,0,o,0,0),r.clip(new Path2D(C.outline())),r.setTransform(1,0,0,1,0,0),r.drawImage(this.wet,0,0,this.wet.width,this.wet.height,a.x*o,a.y*o,a.w*o,a.h*o),r.restore()}};var D6=6;function Ya(i={}){let C="demo_zooz_zac36",e="main_water_valve",t={sw:`switch.${e}`,open:`binary_sensor.${e}_on_open`,leak:`binary_sensor.${e}_water_leak_detected`,temp:`sensor.${e}_air_temperature`,over:`binary_sensor.${e}_overheat_detected`,under:`binary_sensor.${e}_underheat_detected`,jam:`binary_sensor.${e}_valve_jammed`,mains:`binary_sensor.${e}_ac_mains_re_connected`,mainsLost:`binary_sensor.${e}_ac_mains_disconnected`,batLow:`binary_sensor.${e}_back_up_battery_is_low`,batGone:`binary_sensor.${e}_back_up_battery_disconnected`,bat:`sensor.${e}_battery_level`,invert:`select.${e}_invert_water_valve_report`,autoClose:`select.${e}_allow_valve_control_water_leak_detected`,led:`number.${e}_led_brightness_level`},r=!!i.battery,o=A=>`Main Water Valve ${A}`,a={entity_category:"diagnostic"},H={entity_category:"config"},V=["Disable","Enable"],n=[{entity_id:t.sw,state:"on",attributes:{friendly_name:"Main Water Valve"}},{entity_id:t.open,state:"on",attributes:{friendly_name:o("On / Open")}},{entity_id:t.leak,state:"off",attributes:{friendly_name:o("Water leak detected"),device_class:"moisture"}},{entity_id:t.temp,state:"61.4",attributes:{friendly_name:o("Air temperature"),device_class:"temperature",state_class:"measurement",unit_of_measurement:"\xB0F"}},{entity_id:t.over,state:"off",attributes:{friendly_name:o("Overheat detected"),device_class:"heat"},reg:a},{entity_id:t.under,state:"off",attributes:{friendly_name:o("Underheat detected"),device_class:"heat"},reg:a},{entity_id:t.jam,state:"off",attributes:{friendly_name:o("Valve jammed"),device_class:"problem"},reg:a},{entity_id:t.mains,state:"on",attributes:{friendly_name:o("AC mains re-connected"),device_class:"plug"},reg:a},{entity_id:t.mainsLost,state:"off",attributes:{friendly_name:o("AC mains disconnected")},reg:a},{entity_id:`binary_sensor.${e}_power_has_been_applied`,state:"off",attributes:{friendly_name:o("Power has been applied")},reg:a},{entity_id:t.batLow,state:"off",attributes:{friendly_name:o("Back-up battery is low")},reg:a},{entity_id:t.batGone,state:r?"off":"on",attributes:{friendly_name:o("Back-up battery disconnected")},reg:a},{entity_id:t.bat,state:r?"100":"0",attributes:{friendly_name:o("Battery level"),device_class:"battery",state_class:"measurement",unit_of_measurement:"%"},reg:a},{entity_id:`binary_sensor.${e}_low_battery_level`,state:"off",attributes:{friendly_name:o("Low battery level"),device_class:"battery"},reg:a},{entity_id:`button.${e}_identify`,state:"unknown",attributes:{friendly_name:o("Identify")},reg:H},{entity_id:`button.${e}_ping`,state:"unknown",attributes:{friendly_name:o("Ping")},reg:{...H,translation_key:"ping"}},{entity_id:`sensor.${e}_node_status`,state:"alive",attributes:{friendly_name:o("Node status"),device_class:"enum",options:["alive","dead","unknown","asleep","awake"]},reg:{...a,translation_key:"node_status"}},{entity_id:`update.${e}_firmware`,state:"off",attributes:{friendly_name:o("Firmware"),installed_version:"2.10.0",latest_version:"2.10.0"},reg:H},{entity_id:t.invert,state:"Disable",attributes:{friendly_name:o("Invert Water Valve Report"),options:V},reg:H},{entity_id:t.autoClose,state:"Enable",attributes:{friendly_name:o("Allow Valve Control - Water Leak Detected"),options:V},reg:H},{entity_id:t.led,state:"80",attributes:{friendly_name:o("LED Brightness Level"),min:0,max:99,step:1,mode:"slider",unit_of_measurement:"%"},reg:H}],L=0,s,l=i.leaks===!1?1/0:24,d=1/0,p=1/0,c=(A,y)=>A.get(y)?.state,f=A=>c(A,t.invert)==="Enable",v=A=>c(A,t.open)==="on",m=(A,y)=>{A.set(t.sw,y!==f(A)?"on":"off"),A.set(t.open,y?"on":"off")},h=A=>c(A,t.leak)==="on"&&c(A,t.autoClose)!=="Disable",u=(A,y)=>{if(s?.open===y)return;if(!s&&v(A)===y){m(A,y);return}let Z=s?D6-Math.max(0,s.at-L):D6;s={open:y,at:L+Math.max(.5,Z)}};return{platform:"zwave_js",device:Y(C,"Zooz","ZAC36","Titan Water Valve Actuator",{name_by_user:"Main Water Valve",sw_version:"2.10.0"}),entities:n,service(A,y,Z,_){let S=_.entity_id;if(S===t.sw&&y==="switch"){if(h(A))return!0;let $=Z==="turn_on"?!0:Z==="turn_off"?!1:c(A,t.sw)!=="on";return u(A,$!==f(A)),!0}if(y==="select"&&Z==="select_option"){let $=String(_.option);return A.set(S,$),S===t.invert&&m(A,v(A)),!0}return y==="number"&&Z==="set_value"?(A.set(S,String(Math.round(Number(_.value)))),!0):y==="button"&&Z==="press"?(A.set(S,new Date().toISOString()),!0):!1},tick(A,y){L+=y;let Z=61.4+1.6*Math.sin(L/420*Math.PI*2)+.35*Math.sin(L/37),_=Number(c(A,t.temp));(!Number.isFinite(_)||Math.abs(_-Z)>=.1)&&A.set(t.temp,Z.toFixed(1)),s&&L>=s.at&&(m(A,s.open),s=void 0),L>=l&&(l=1/0,A.set(t.leak,"on"),c(A,t.autoClose)!=="Disable"&&u(A,!1),d=L+34),L>=d&&(d=1/0,A.set(t.leak,"off"),p=L+14),L>=p&&(p=1/0,(!v(A)||s?.open===!1)&&u(A,!0),l=L+150)}}}var Xa=32,EM=104,Ja=20,Pt=9810*T6,DM=4,zM=8,eH=(i,C,e)=>i<C?Math.min(C,i+e):Math.max(C,i-e),CH=i=>`${i.objectId} ${String(i.reg?.name??i.state?.attributes.friendly_name??"").toLowerCase().replace(/[^a-z0-9]+/g,"_")}`,D2=i=>C=>i.test(CH(C)),tH=i=>i.manufacturer.includes("zooz")&&/zac36|titan/.test(i.model);function rH(i,C){let e=(C-i.t0)/1e3;if(e<=0||i.dur<=0)return e<=0?i.from:i.to;if(e>=i.dur)return i.to;let t=Math.min(.25,i.dur/2),r=1/(i.dur-t),o;return e<t?o=.5*r*e*e/t:e>i.dur-t?o=1-.5*r*(i.dur-e)**2/t:o=.5*r*t+r*(e-t),i.from+(i.to-i.from)*o}var U7=class extends M1{constructor(){super(...arguments);this.primaryRole="valve";this.viewBox=W1;this.defaultName="Zooz Titan Valve Actuator";this.roleSpecs={valve:{domains:["valve","switch"],deviceClasses:["water"],patterns:[/valve|titan|water|zac36/],filter:e=>!e.reg?.entity_category,anyOfDomain:!0},position:{domains:["binary_sensor"],patterns:[/_on_open(_\d+)?$/],names:[/on\s*\/\s*open/i],filter:D2(/on_open|valve_operation|valve_position/)},leak:{domains:["binary_sensor"],deviceClasses:["moisture"],patterns:[/water_leak/],filter:e=>e.state?.attributes.device_class==="moisture"||D2(/leak/)(e)},temperature:{domains:["sensor"],deviceClasses:["temperature"],patterns:[/air_temperature$/],filter:e=>!/battery/.test(e.objectId)},freeze:{domains:["binary_sensor"],deviceClasses:["heat","cold"],patterns:[/underheat/],filter:D2(/underheat|freez/)},overheat:{domains:["binary_sensor"],deviceClasses:["heat"],patterns:[/overheat/],filter:D2(/overheat/)},jammed:{domains:["binary_sensor"],deviceClasses:["problem"],patterns:[/valve_jammed$/],filter:D2(/jam/)},mains:{domains:["binary_sensor"],deviceClasses:["plug","power"],patterns:[/ac_mains_re_connected$/],filter:D2(/mains_re_?connected|mains_connected/)},mains_lost:{domains:["binary_sensor"],patterns:[/ac_mains_disconnected$/],filter:D2(/mains_disconnected/)},battery:{domains:["sensor"],deviceClasses:["battery"],units:["%"],patterns:[/battery_level$/],filter:D2(/battery/)},battery_low:{domains:["binary_sensor"],patterns:[/back_up_battery_is_low$/],filter:D2(/back_?up_battery_is_low|backup_battery_low/)},battery_missing:{domains:["binary_sensor"],patterns:[/back_up_battery_disconnected$/],filter:D2(/back_?up_battery_disconnected/)},led:{domains:["number"],patterns:[/led_brightness/],names:[/led brightness/i],filter:D2(/led/)},invert_report:{domains:["select","switch"],patterns:[/invert_water_valve_report$/],filter:D2(/invert/)},leak_close:{domains:["select","switch"],patterns:[/allow_valve_control_water_leak_detected$/],filter:e=>D2(/allow_valve_control_water_leak/)(e)&&!/freeze/.test(CH(e))}};this.leakCleared=!1;this.puddle=new L4(H0);this.puddleReady=!1;this.frostShown=0;this.wetShown=0;this.drip={phase:0,interval:1.2,left:0,t:0};this.impacts=[]}static getConfigElement(){return document.createElement("zooz-zac36-card-editor")}static getStubConfig(e){return w1(e,["zwave_js"],tH)}demoFixture(){return Ya()}defaultDevice(e){return j1(e,["zwave_js"],tH)[0]}afterResolve(e){let t=this.roles.valve;if(this._config?.entities?.valve||!t?.startsWith("switch.")||!this.deviceId)return;let r=Object.values(e.entities??{}).find(o=>o.device_id===this.deviceId&&o.entity_id.startsWith("valve.")&&e.states[o.entity_id]);r&&(this.roles.valve=r.entity_id)}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.intentTimer),clearTimeout(this.finalTimer),this.unRestore?.(),this.unRestore=void 0,this.ro?.disconnect(),this.ro=void 0,this.stage=void 0}valveDomain(){return!!this.eid("valve")?.startsWith("valve.")}switchOnIsOpen(){let e=this._config?.invert;if(e===!0||e==="on")return!1;if(e===!1||e==="off")return!0;let t=this.ent("invert_report");if(o1(t)){let r=t.state.toLowerCase();if(["enable","enabled","on","1"].includes(r))return!1;if(["disable","disabled","off","0"].includes(r))return!0}return this.polarity??!0}reportedOpen(){let e=this.ent("position");if(o1(e))return e.state==="on";let t=this.ent("valve");if(o1(t)){if(this.valveDomain())return t.state==="open"||t.state==="closing"?!0:t.state==="closed"||t.state==="opening"?!1:void 0;if(t.state==="on"||t.state==="off")return t.state==="on"===this.switchOnIsOpen()}}targetOpen(){let e=this.ent("valve"),t=this.reportedOpen();if(this.valveDomain()&&(e?.state==="opening"||e?.state==="closing")&&(t=e.state==="opening"),!this.valveDomain()&&e?.state==="unknown"&&this.lastSwitch&&Date.now()-Date.parse(e.last_changed)<2e4){let o=this.ent("position");o1(o)&&(t=o.state!=="on")}let r=this.intent;if(r)if(Date.now()>r.until||t===r.open)this.intent=void 0;else return r.open;return t}online(){return this.has("valve")||this.has("position")}moving(){let e=this.motion;return e?e.to>e.from?"opening":"closing":void 0}leakOn(){return this.isTrue("leak")}autoClose(){let e=this.ent("leak_close");if(o1(e))return!["disable","disabled","off","0"].includes(e.state.toLowerCase())}alarmLatched(){return this.leakOn()&&this.autoClose()!==!1}tempUnit(){return this.attr("temperature","unit_of_measurement")??this.h?.config.unit_system.temperature??"\xB0F"}fromF(e){return this.tempUnit()==="\xB0C"?(e-32)/1.8:e}temperature(){return this.num("temperature")}freezing(){if(this.ent("freeze")&&this.has("freeze"))return this.isTrue("freeze");let e=this.temperature();return e!==void 0&&e<=this.fromF(Xa)}warnTemp(){let e=this._config?.freeze_temp,t=e==null||e===""?NaN:Number(e);return Number.isFinite(t)?t:void 0}nearFreezing(){let e=this.warnTemp(),t=this.temperature();return e!==void 0&&t!==void 0&&t<=e&&!this.freezing()}overheated(){if(this.ent("overheat")&&this.has("overheat"))return this.isTrue("overheat");let e=this.temperature();return e!==void 0&&e>=this.fromF(EM)}onMains(){if(this.has("mains"))return this.isTrue("mains");if(this.has("mains_lost"))return!this.isTrue("mains_lost");if(!(!this.ent("mains")&&!this.ent("mains_lost")))return this.online()?!0:void 0}backup(){let e=this.num("battery");return this.isTrue("battery_missing")?{state:"none"}:this.isTrue("battery_low")?{state:"low",level:e}:e!==void 0&&e>0?{state:"ok",level:e}:{state:e===0?"none":"unknown"}}ledLevel(){let e=this.pending("led",this.num("led"));return e===void 0?.8:Math.max(0,Math.min(99,Number(e)))/100}ledMode(){return this.online()?this.leakOn()?"alarm":this.moving()??"idle":"off"}willUpdate(e){super.willUpdate(e);let t=Date.now(),r=this.ent("valve");r&&(r.state==="on"||r.state==="off")&&(this.lastSwitch=r.state),this.learnPolarity(t);let o=this.leakOn();o&&this.prevLeak===!1&&this.autoClose()!==!1&&this.reportedOpen()===!0&&this.trust(!1),!o&&this.prevLeak===!0&&this.reportedOpen()===!1&&(this.leakCleared=!0),(o||this.reportedOpen()===!0)&&(this.leakCleared=!1),this.ent("leak")&&(this.prevLeak=o),this.syncMotion(t)}learnPolarity(e){let t=this.ent("valve"),r=this.ent("position");if(!t||!r||this.valveDomain()||this.motion||!["on","off"].includes(t.state)||!["on","off"].includes(r.state))return;let o=a=>e-Date.parse(a.last_changed)>2e4;o(t)&&o(r)&&(this.polarity=t.state==="on"==(r.state==="on"))}trust(e){this.intent={open:e,until:Date.now()+Ja*1e3},clearTimeout(this.intentTimer),this.intentTimer=setTimeout(()=>this.bump(),Ja*1e3+60)}currentAngle(e){return this.motion?rH(this.motion,e):this.angle}syncMotion(e){let t=this.targetOpen();if(t===void 0)return;let r=t?90:0,o=this.currentAngle(e);if(o===void 0||!this.animationsEnabled){this.angle=r,this.motion=void 0;return}(this.motion?this.motion.to:o)!==r&&(this.motion={from:o,to:r,t0:e,dur:Math.abs(r-o)/90*D6}),this.angle=o}isOn(){return this.targetOpen()===!0}hasPower(){return!1}statusText(){if(!this.ent("valve"))return"Not found";if(!this.online())return"Offline";let e=this.temperature(),t=this.tempUnit(),r=this.targetOpen(),o=this.moving(),a=[];return this.leakOn()?(a.push("Water leak detected"),a.push(o==="closing"?"closing the valve":r===!1?"valve closed":"valve still open")):this.isTrue("jammed")?a.push("Valve jammed"):o?a.push(o==="opening"?"Opening\u2026":"Closing\u2026"):a.push(r===void 0?"Position unknown":r?"Open \xB7 water on":"Closed \xB7 water off"),this.freezing()?a.push(`freeze alarm${e!==void 0?` ${this.fmt(e,1)} ${t}`:""}`):this.nearFreezing()?a.push(`near freezing ${this.fmt(e,1)} ${t}`):this.overheated()&&a.push(`overheat alarm${e!==void 0?` ${this.fmt(e,1)} ${t}`:""}`),this.onMains()===!1&&a.push("on backup battery"),a.join(" \xB7 ")}sinceText(){let e=this.ent("position")??this.ent("valve"),t=e?Date.parse(e.last_changed):NaN;if(!Number.isFinite(t))return;let r=new Date(t),o=this.h?.locale?.language||void 0;try{let a=r.toDateString()===new Date().toDateString();return`since ${new Intl.DateTimeFormat(o,a?{hour:"numeric",minute:"2-digit"}:{month:"short",day:"numeric"}).format(r)}`}catch{return}}renderOverlay(){if(!this.ent("valve"))return b;let e=this.targetOpen(),t=this.moving(),r=this.online()?t?t==="opening"?"Opening":"Closing":e===void 0?"\u2014":e?"Open":"Closed":"Offline",o=!this.online()||e===void 0?"Water valve":t?"Turning the valve":e?"Water on":"Water off",a=t||!this.online()?void 0:this.sinceText();return x`<div class="hero left">
      <div class="big">${r}</div>
      <div class="cap">${o}</div>
      ${a?x`<div class="cap2">${a}</div>`:b}
    </div>`}alerts(){let e=[];if(!this.online())return e;let t=this.targetOpen(),r=this.tempUnit(),o=this.temperature();if(this.leakOn()){let H=this.autoClose(),V=t===!1?`Water leak at the probe. The valve ${this.moving()==="closing"?"is closing":"closed"}${H===!1?"":" automatically"} and stays shut until the alarm is reset at the valve.`:H===!1?"Water leak at the probe, and leak shut-off (setting 51) is disabled. Close the valve.":"Water leak at the probe. The valve should be closing; check it if it does not.";e.push({icon:Y5,text:V,tone:"error"})}else t===!1&&this.leakCleared&&e.push({icon:Q1,text:"The probe is dry again. If the valve will not open, hold its button until it beeps twice to reset the leak alarm.",tone:"info"});this.isTrue("jammed")&&e.push({icon:p1,text:"The valve jammed: the motor stalled before reaching its stop. Check that the handle turns freely and the clamps are tight.",tone:"error"}),this.freezing()?e.push({icon:U9,text:`Freeze alarm${o!==void 0?`: ${this.fmt(o,1)} ${r} at the valve`:""}. Insulate or heat the pipe before it bursts.`,tone:"error"}):this.nearFreezing()?e.push({icon:U9,text:`Near freezing: ${this.fmt(o,1)} ${r} at the valve (warning at ${this.fmt(this.warnTemp())} ${r}). Insulate or heat the pipe before it freezes.`,tone:"warn"}):this.overheated()&&e.push({icon:ae,text:`Overheat alarm${o!==void 0?`: ${this.fmt(o,1)} ${r} at the valve`:""}.`,tone:"warn"});let a=this.backup();return this.onMains()===!1?e.push({icon:K5,text:a.state==="none"?"Mains power is out and no backup battery is fitted.":`Mains power is out: running on the ZAC92 backup battery${a.level!==void 0?` (${this.fmt(a.level)} %)`:""}. It closes the valve if the battery runs low.`,tone:"warn"}):a.state==="low"&&e.push({icon:K5,text:"The backup battery is low. Recharge or replace the ZAC92.",tone:"warn"}),e}stats(){let e=[],t=this.ent("temperature");if(t){let a=this.freezing(),H=this.nearFreezing(),V=this.overheated(),n=this.warnTemp();e.push({key:"temp",icon:h2,label:"Temp",value:this.fmt(this.temperature(),1),unit:this.tempUnit(),sub:a?"Freeze alarm":H?"Near freezing":V?"Overheat alarm":n!==void 0?`Warn at ${this.fmt(n)}\xB0`:`Freeze at ${this.fmt(this.fromF(Xa))}\xB0`,tone:a?"error":H||V?"warn":void 0,entity:t.entity_id})}if(this.ent("leak")){let a=this.leakOn(),H=this.autoClose();e.push({key:"leak",icon:Y5,label:"Leak",value:this.has("leak")?a?"Wet":"Dry":"\u2014",sub:H===!1?"Shut-off off":"Shut-off on",tone:a?"error":this.has("leak")?"good":void 0,entity:this.eid("leak")})}let r=this.onMains(),o=this.backup();return(this.ent("mains")||this.ent("mains_lost")||this.ent("battery")||this.ent("battery_missing"))&&e.push({key:"power",icon:K5,label:"Power",value:r===!1?"Battery":r?"Mains":"\u2014",sub:o.state==="none"?"No backup":o.state==="low"?"Backup low":o.level!==void 0?`Backup ${this.fmt(o.level)} %`:void 0,tone:r===!1||o.state==="low"?"warn":void 0,entity:this.eid("mains")??this.eid("battery")}),e}view(){return{led:this.ledMode(),ledLevel:this.ledLevel(),dark:this.dark}}renderStage(){return Da(this.view(),this.uid,P6())}frostTarget(){return this.online()&&this.freezing()?1:0}wetTarget(){return this.dripping()?1:0}busy(){return!!this.motion||this.frostShown!==this.frostTarget()||this.wetShown!==this.wetTarget()}paint(e){if(!this.stage)return;let t=this.targetOpen();this.stage.paint({angle:this.currentAngle(Date.now())??(t?90:0),frost:this.frostShown,wet:this.wetShown,dark:this.dark},this.puddle,e),e==="draft"&&(clearTimeout(this.finalTimer),this.finalTimer=setTimeout(()=>{this.busy()||this.paint("final")},160))}updated(e){if(super.updated(e),!this.stage){this.stage=new E6(this.renderRoot),this.unRestore=Ka(()=>{this.stage?.reset(),this.paint("final")});let r=this.renderRoot.querySelector("canvas.vz-obj");r&&typeof ResizeObserver<"u"&&(this.ro=new ResizeObserver(()=>this.paint(this.busy()?"draft":"final")),this.ro.observe(r))}let t=this.leakOn();(!this.puddleReady||!this.animationsEnabled)&&(this.puddle.settle(t),t&&!this.dripping()&&(this.puddle.level=.62),this.frostShown=this.frostTarget(),this.wetShown=this.wetTarget(),this.puddleReady=!0),this.animationsEnabled||this.setBead(this.dripping()?.6:-1),s4(this.renderRoot,"vz-pd",this.puddle,.5),this.paint(this.busy()&&this.animationsEnabled?"draft":"final")}dripping(){return this.leakOn()&&((this.currentAngle(Date.now())??0)>12||this.drip.left>0)}puddleBusy(){let e=this.puddle.level;return this.leakOn()?this.dripping()||e<.45:e>0}wantsAnimation(){return this.busy()||this.dripping()||this.drip.phase>.01||this.impacts.length>0||this.puddleBusy()}onFrame(e){let t=Date.now(),r=!1;if(this.motion){let L=t>=this.motion.t0+this.motion.dur*1e3;this.angle=L?this.motion.to:rH(this.motion,t),L&&(this.motion=void 0,this.bump()),r=!0}let o=this.frostTarget();this.frostShown!==o&&(this.frostShown=eH(this.frostShown,o,e/DM),r=!0);let a=this.wetTarget();this.wetShown!==a&&(this.wetShown=eH(this.wetShown,a,e/(a>this.wetShown?1.5:zM)),r=!0),this.dripFrame(e,t);let H=this.leakOn(),V=this.puddle.wet,n=this.puddle.level;H?(this.dripping()||this.puddle.level<.45)&&this.puddle.step(e,!0):this.puddle.level>0&&this.puddle.step(e,!1),s4(this.renderRoot,"vz-pd",this.puddle,.5+.5*G5(t/3e3,4)),(r||this.puddle.wet!==V)&&this.paint("draft"),this.puddle.level!==n&&this.stage?.composite(this.puddle)}dripFrame(e,t){let r=this.drip,o=this.leakOn(),a=(this.currentAngle(t)??0)>12;o&&a?r.left=1/0:o&&r.left===1/0?r.left=3:o||(r.left=0),r.t+=e;let H=this.field;if(r.left>0){let V=r.left===1/0?1:1+(4-r.left)*.9;if(r.phase+=e/(r.interval*V),r.phase>=1&&(r.phase=0,r.interval=1.05+.3*(.5+.5*G5(r.t*.7,9)),r.left!==1/0&&(r.left-=1),H)){let n=2.6*T6;H.burst("vz-drop",1,{x:g2.x,y:g2.y+n});let L=g2.floor-g2.y-n,s=10,l=(-s+Math.sqrt(s*s+2*Pt*L))/Pt;this.impacts.push(t+l*1e3)}}else r.phase=Math.max(0,r.phase-e*.8);for(this.setBead(r.left>0||r.phase>0?r.phase:-1);this.impacts.length&&this.impacts[0]<=t;)this.impacts.shift(),H&&this.puddle.level>.04&&(H.set("vz-ring",this.ringConfig()),H.burst("vz-ring",1+Math.round(Math.random()),{x:g2.landX+(Math.random()-.5)*1.5,y:g2.floor}))}setBead(e){let t=this.renderRoot.querySelector(".vz-bead");if(!t)return;let r=(e<0?0:.55+1.9*Math.pow(e,.7))*T6,o=1+.35*Math.max(0,(e-.75)/.25);t.setAttribute("rx",(r/Math.sqrt(o)).toFixed(2)),t.setAttribute("ry",(r*o).toFixed(2)),t.setAttribute("cy",(g2.y+r*o*.92).toFixed(2))}ringClip(){if(!(!this.puddle.wet||typeof Path2D>"u"))return new Path2D(`${this.puddle.outline(.98)} ${Ea}`)}ringConfig(){let e=this.dark,t=!this.animationsEnabled;return{kind:"ring",x:g2.landX,y:g2.floor,spreadX:t?10:.8,spreadY:t?2.5:.2,rate:t&&this.leakOn()&&this.dripping()?1.2:0,angle:0,speed:[0,0],life:[.7,1.15],size:[.6,40],alpha:e?.42:.6,color:e?"214,230,246":"255,255,255",squash:Tt,width:.75,fadeIn:.04,clipPath:this.ringClip()}}syncEffects(e){let t=this.dark;e.set("vz-drop",{kind:"drop",x:g2.x,y:g2.y,rate:0,angle:Math.PI/2,speed:[9,11],life:[.6,.6],size:[1.9,1.9],alpha:t?.75:.9,color:t?"190,212,232":"160,190,218",gravity:[0,Pt],floorY:g2.floor-.5}),e.set("vz-ring",this.ringConfig())}renderControls(){let e=this.targetOpen(),t=this.has("valve"),r=this.alarmLatched(),o=[{value:"open",label:"Open",icon:J0,disabled:r},{value:"closed",label:"Close",icon:C7}],a=this.ent("led"),H=Math.round(this.ledLevel()*100),V=this.moving();return x`
      <div class="row">
        <div class="row-head">
          <span>Main water</span>
          <span class="val">${V?V==="opening"?"Opening\u2026":"Closing\u2026":e===void 0?"\u2014":e?"On":"Off"}</span>
        </div>
        <aa-segmented
          .options=${o}
          .value=${e===void 0?"":e?"open":"closed"}
          ?disabled=${!t}
          label="Water valve"
          @value-changed=${n=>this.command(n.detail.value==="open")}
        ></aa-segmented>
        ${r?x`<div class="hint">Opening is blocked while the leak alarm is on. Dry the probe, then hold the Titan's button until it beeps twice.</div>`:b}
      </div>
      ${a?x`<div class="row">
            <div class="row-head"><span>Status LED</span><span class="val">${H?`${H} %`:"Off"}</span></div>
            <aa-slider
              novalue
              label="Status LED brightness"
              unit="%"
              .min=${0}
              .max=${99}
              .step=${1}
              .value=${H}
              ?disabled=${!o1(a)}
              @value-changed=${n=>this.setLed(n.detail.value)}
            ></aa-slider>
          </div>`:b}
    `}command(e){let t=this.eid("valve");if(!t||!this.h)return;this.trust(e),this.bump();let[r,o]=this.valveDomain()?["valve",e?"open_valve":"close_valve"]:["switch",e===this.switchOnIsOpen()?"turn_on":"turn_off"];this.h.callService(r,o,{entity_id:t}).catch(a=>{this.intent=void 0,this.bump();let H=`${r}.${o} failed: ${a?.message??a}`;this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:H},bubbles:!0,composed:!0}))})}setLed(e){let t=this.eid("led");t&&(this.setPending("led",e),this.call("number","set_value",{entity_id:t,value:e}))}};U7.styles=[u1,b1,G`${_1(za)}`,G`
      :host {
        --aa-accent: #2f7dd1;
      }
      .hint {
        font-size: 0.78rem;
        color: var(--aa-fg2);
        line-height: 1.35;
      }
    `];var iH={w:2400,h:2400},IM=1197.19,NM=1199.45,WM=7.819,Ft={dx:-.31,dy:-.09,rot:.067},j7=[440,320],GM=1.62,UM=300,qM=160,y3=67.3,Bt=34,u4=27,F1={r0:27.18,r1:30.37},P0={baseline:29.24,cap:1.13,a0:-86.1,a1:266.2},Y2={r0:32.587,pitch:2.0008,perRing:80,d0:1.42,grow:.01996,margin:.91,edgeLine:1.8,clear:.45,dMin:1.25},KM="SMOKE AND CARBON MONOXIDE ALARM. PUSH ONCE TO HUSH. TWICE TO TEST. AVERTISSEUR DE FUM\xC9E ET MONOXYDE DE CARBONE. APPUYER UNE FOIS : SILENCE. DEUX FOIS : TEST.";function oH(i,C){let e=y3-Bt,t=Math.abs(i)-e,r=Math.abs(C)-e;return Math.hypot(Math.max(t,0),Math.max(r,0))+Math.min(Math.max(t,r),0)-Bt}function q7(i=0){let C=y3-i,e=Bt-i,t=C-e;return`M${-t} ${-C} H${t} A${e} ${e} 0 0 1 ${C} ${-t} V${t} A${e} ${e} 0 0 1 ${t} ${C} H${-t} A${e} ${e} 0 0 1 ${-C} ${t} V${-t} A${e} ${e} 0 0 1 ${-t} ${-C} Z`}var I6=(i,C,e)=>{let t=r=>String(Math.round(r*100)/100);return`M${t(i-e)} ${t(C)}a${t(e)} ${t(e)} 0 1 0 ${t(2*e)} 0a${t(e)} ${t(e)} 0 1 0 ${t(-2*e)} 0`},nH=(()=>{let i=[],C=new Set;for(let e=0;;e++){let t=Y2.r0+e*Y2.pitch;if(t>y3*Math.SQRT2+2)break;let r=e%2===0?2.25:0,o=Y2.d0+(t-Y2.r0)*Y2.grow;for(let a=0;a<Y2.perRing;a++){let H=r+a*4.5,V=Math.round(H*100);if(C.has(V))continue;let n=H*Math.PI/180,L=Math.cos(n),s=Math.sin(n);if(-oH(t*L,t*s)>=Y2.margin+o/2){i.push({x:t*L,y:t*s,r:o/2});continue}C.add(V);let l=t-8,d=t;for(let v=0;v<32;v++){let m=(l+d)/2;-oH(m*L,m*s)>Y2.edgeLine?l=m:d=m}let p=l*L,c=l*s,f=Math.min(o,2*(Y2.edgeLine-Y2.margin));for(let v=Math.max(0,i.length-400);v<i.length;v++){let m=i[v];f=Math.min(f,2*(Math.hypot(m.x-p,m.y-c)-m.r-Y2.clear))}f>=Y2.dMin&&i.push({x:p,y:c,r:f/2})}}return i})(),aH=(()=>{let i=[],C=[];for(let e of nH){i.push(I6(e.x,e.y,e.r));let t=e.r*.74,r=e.r*.17;C.push(I6(e.x+r,e.y+r,t))}return{bore:i.join(""),mesh:C.join("")}})(),JA=nH.length,z6={blue:{core:"#7ff6ff",glow:"#38dcf3",spill:"56, 205, 245"},green:{core:"#b4f58e",glow:"#70d64b",spill:"112, 214, 75"},yellow:{core:"#ffe45c",glow:"#ffcd00",spill:"255, 205, 0"},red:{core:"#ff5a3e",glow:"#ff1a08",spill:"255, 30, 10"},white:{core:"#ffffff",glow:"#f4f8ff",spill:"255, 252, 245"}};function jM(i){return i?{face0:"#ededeb",face1:"#e0e0dd",face2:"#c9c9c5",button0:"#dddddb",button1:"#c9c9c6",lens:"#d3d6d7",ink:"#8f9395",bore:"#38393b",mark:"#f3f3f1",mesh0:"#909193",mesh1:"#737476",shadowOp:.55,bloom:1}:{face0:"#f7f7f5",face1:"#eaeae7",face2:"#d9d9d5",button0:"#e1e1df",button1:"#d4d4d1",lens:"#e3e5e6",ink:"#9a9ea0",bore:"#4b4c4e",mark:"#fbfbfa",mesh0:"#a3a4a6",mesh1:"#88898b",shadowOp:.26,bloom:.7}}var Et=i=>i*Math.PI/180,K7=(i,C)=>`${(i*Math.cos(Et(C))).toFixed(3)} ${(i*Math.sin(Et(C))).toFixed(3)}`;function QM(i,C,e){let t=e-C;if(Math.abs(t)<=180)return`M${K7(i,C)} A${i} ${i} 0 0 ${t>0?1:0} ${K7(i,e)}`;let r=C+t/2;return`M${K7(i,C)} A${i} ${i} 0 0 ${t>0?1:0} ${K7(i,r)} A${i} ${i} 0 0 ${t>0?1:0} ${K7(i,e)}`}var HH=(i,C)=>`${I6(0,0,C)}${I6(0,0,i)}`,YM="'Helvetica Neue Condensed', 'Arial Narrow', 'Roboto Condensed', 'Liberation Sans Narrow', Arial, sans-serif";function XM(i,C){let e=`${i}-np-warn`,t=(Et(P0.a1-P0.a0)*P0.baseline).toFixed(2);return g`<path id=${e} d=${QM(P0.baseline,P0.a0,P0.a1)} fill="none" />
    <text font-family=${YM} font-size=${(P0.cap/.716).toFixed(3)} font-weight="400" fill=${C.ink} fill-opacity="0.92">
      <textPath href=${`#${e}`} textLength=${t} lengthAdjust="spacingAndGlyphs">${KM}</textPath>
    </text>`}var JM="M-13.375 5.1V-0.87A3.25 3.25 0 0 1-6.875-0.87V5.1M2.95-0.5H-4.3M2.83-0.86A4.11 4.11 0 1 0 0.93 3.47M13.95-4.15H6C4.75-4.15 3.95-3.35 3.95-2.15C3.95-0.75 5-0.25 6.3 0.2C7.75 0.7 8.25 1.5 8.25 2.55C8.25 3.6 7.45 4.05 6.2 4.05H3.3C2.35 4.05 1.55 3.8 0.85 3.25M11.4-7.4V2.45A1.6 1.6 0 0 0 13 4.05H13.95",el=2.05;function tl(i){let C=(e,t,r,o,a=0)=>g`<path d=${JM} transform=${e||t?`translate(${e} ${t})`:""} fill="none" stroke=${r}
      stroke-opacity=${o} stroke-width=${el+a} stroke-linejoin="round" />`;return g`<g class="np-mark">
    ${C(.16,.2,"#000000",.1,.25)}
    ${C(-.1,-.12,"#ffffff",.95,.2)}
    ${C(0,0,"#a9aaa7",.55,.22)}
    ${C(0,0,i.mark,1)}
  </g>`}function rl(i,C,e){let t=H=>`url(#${i}-${H})`,r=e.ring,o=r.pattern!=="off",a=z6[r.color];return g`
    <!-- the lens: frosted, slightly greyer than the face -->
    <path d=${HH(F1.r0,F1.r1)} fill-rule="evenodd" fill=${t("lens")} />
    ${o?Dt(r,g`<!-- light thrown on the face and the button around the lens -->
          <circle r=${(F1.r0+F1.r1)/2} fill="none" stroke=${`rgba(${a.spill}, ${(.4*C.bloom).toFixed(2)})`}
            stroke-width=${e.trace?0:4} filter=${t("bloom")} />
          <!-- the lit lens, brightest at its inner edge -->
          <path d=${HH(F1.r0,F1.r1)} fill-rule="evenodd" fill=${t(`lit-${r.color}`)} />
          <circle r=${F1.r0+.3} fill="none" stroke=${a.core} stroke-width="0.6" stroke-opacity="0.9" />`):b}
    ${XM(i,C)}
    ${Cl(i,e)}
  `}function Dt(i,C,e=i.level??1){return g`<g opacity=${e.toFixed(2)}><g class=${`np-ring ${i.pattern}`} style=${`--np-period:${i.period??2}s`}>${C}</g></g>`}function Cl(i,C){if(!C.power)return g``;let e=r=>`url(#${i}-${r})`,t=-(P0.baseline+.5);return g`<g transform=${`translate(0 ${t})`}>
    <circle r="0.62" fill="#7d8a80" fill-opacity="0.55" />
    <g class=${`np-power ${C.power}`}>
      <circle r=${C.trace?0:2.4} fill=${e("power-bloom")} />
      <circle r="0.55" fill="#b9f78a" />
    </g>
  </g>`}function il(i,C){let e=t=>`url(#${i}-${t})`;return g`
    <path d=${aH.bore} fill=${C.bore} />
    <path d=${aH.mesh} fill=${e("mesh")} />`}var ol=[{cx:60,cy:80,rx:200,ry:95,dur:10.5,delay:0},{cx:260,cy:240,rx:230,ry:110,dur:12,delay:-3.4},{cx:380,cy:110,rx:180,ry:85,dur:9.2,delay:-5.9},{cx:150,cy:180,rx:250,ry:125,dur:13.5,delay:-8.1},{cx:320,cy:30,rx:210,ry:75,dur:11.2,delay:-1.2},{cx:30,cy:290,rx:210,ry:85,dur:10,delay:-7.3}];function VH(i,C,e){return g`<g class="np-haze" opacity=${Math.min(1,C).toFixed(3)} style="transition: opacity 3s ease">
    ${ol.map(t=>g`<ellipse class="np-puff" cx=${t.cx} cy=${t.cy} rx=${t.rx} ry=${t.ry} fill=${`url(#${i}-${e})`}
        style=${`--a:${-320-t.cx}px;--b:${j7[0]+320-t.cx}px;animation-duration:${t.dur}s;animation-delay:${t.delay}s`} />`)}
  </g>`}function LH(i,C){let e=s=>`${C}-${s}`,t=s=>`url(#${e(s)})`,r=jM(i.dark),o=i.ring.pattern!=="off",a=z6[i.ring.color],H=i.trace?`translate(${Ft.dx} ${Ft.dy}) rotate(${Ft.rot})`:"",V=g`
    <!-- FACE: matte white, lit from the upper left -->
    <path d=${q7()} fill=${t("face-fill")} />
    <g clip-path=${t("face")}><g transform=${H}>${il(C,r)}</g></g>
    <!-- the rounded rim: catches the light along the upper left, falls into shade at the lower right -->
    <path d=${q7(.45)} fill="none" stroke=${t("rim")} stroke-width="0.9" />
    <path d=${q7()} fill="none" stroke="#000" stroke-opacity="0.2" stroke-width="0.3" />
    <g transform=${H}>
      <!-- the flat band between the lens and the first ring of holes -->
      <circle r=${F1.r1+.9} fill="none" stroke=${r.face0} stroke-width="1.8" stroke-opacity="0.6" />
      ${rl(C,r,i)}
      <!-- the button: Ø 54 mm, gently domed, a hairline gap to the lens -->
      <circle r=${u4+.18} fill="#8d9092" fill-opacity="0.55" />
      <circle cx="0.3" cy="0.4" r=${u4} fill="#000" fill-opacity=${(r.shadowOp*.25).toFixed(3)} filter=${t("soft")} />
      <circle r=${u4} fill=${t("button")} />
      <circle r=${u4-.35} fill="none" stroke=${t("button-edge")} stroke-width="0.7" />
      ${o?Dt(i.ring,g`<circle r=${u4} fill=${t(`edge-${i.ring.color}`)} />`):b}
      ${tl(r)}
    </g>
  `,n=Object.keys(z6).map(s=>{let l=z6[s];return g`<radialGradient id=${e(`lit-${s}`)} gradientUnits="userSpaceOnUse" cx="0" cy="0" r=${F1.r1}>
        <stop offset=${(F1.r0/F1.r1).toFixed(4)} stop-color=${l.core} />
        <stop offset=${((F1.r0+.45)/F1.r1).toFixed(4)} stop-color=${l.glow} />
        <stop offset=${((F1.r0+1.6)/F1.r1).toFixed(4)} stop-color=${l.glow} stop-opacity="0.95" />
        <stop offset=${((F1.r0+2.6)/F1.r1).toFixed(4)} stop-color=${l.glow} stop-opacity="0.6" />
        <stop offset="1" stop-color=${l.glow} stop-opacity="0.2" />
      </radialGradient>
      <radialGradient id=${e(`edge-${s}`)} gradientUnits="userSpaceOnUse" cx="0" cy="0" r=${u4}>
        <stop offset="0.93" stop-color=${l.glow} stop-opacity="0" />
        <stop offset="0.985" stop-color=${l.glow} stop-opacity="0.2" />
        <stop offset="1" stop-color=${l.core} stop-opacity="0.5" />
      </radialGradient>`}),L=g`
    <defs>
      <clipPath id=${e("face")}><path d=${q7(.2)} /></clipPath>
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
      <radialGradient id=${e("lens")} gradientUnits="userSpaceOnUse" cx="0" cy="0" r=${F1.r1}>
        <stop offset=${(F1.r0/F1.r1).toFixed(4)} stop-color="#c3c7c9" />
        <stop offset=${((F1.r0+.8)/F1.r1).toFixed(4)} stop-color=${r.lens} />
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
      ${n}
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
        <stop offset="0" stop-color=${i.dark?"#b9b6b2":"#77736e"} stop-opacity=${i.dark?.32:.26} />
        <stop offset="0.5" stop-color=${i.dark?"#a9a6a2":"#7d7974"} stop-opacity=${i.dark?.15:.13} />
        <stop offset="1" stop-color=${i.dark?"#a9a6a2":"#7d7974"} stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${e("heat")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color=${i.dark?"#ffb27a":"#c98a5e"} stop-opacity=${i.dark?.2:.17} />
        <stop offset="0.45" stop-color=${i.dark?"#ffa266":"#c4835a"} stop-opacity=${i.dark?.1:.085} />
        <stop offset="1" stop-color=${i.dark?"#ff9a5c":"#c07e56"} stop-opacity="0" />
      </radialGradient>
      <radialGradient id=${e("power-bloom")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#a6f06a" stop-opacity="0.75" />
        <stop offset="0.4" stop-color="#8fe256" stop-opacity="0.22" />
        <stop offset="1" stop-color="#8fe256" stop-opacity="0" />
      </radialGradient>
      <filter id=${e("bloom")} x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="3.2" /></filter>
      <filter id=${e("soft")} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="0.6" /></filter>
      <filter id=${e("shadow")} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4" /></filter>
    </defs>`;return i.trace?x`<svg viewBox=${`0 0 ${iH.w} ${iH.h}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label="Nest Protect">
      ${L}
      <g transform=${`translate(${IM} ${NM}) scale(${WM})`}>${V}</g>
    </svg>`:x`<svg viewBox=${`0 0 ${j7[0]} ${j7[1]}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label="Nest Protect on the ceiling">
    ${L}
    <g transform=${`translate(${UM} ${qM}) scale(${GM})`}>
      <!-- the device blocks some of the room's light from the ceiling around it -->
      <rect x=${-y3-40} y=${-y3-40} width=${2*y3+80} height=${2*y3+80} fill=${t("ceiling")} />
      <path d=${q7()} transform="translate(2.6 3.6)" fill="#000" fill-opacity=${(r.shadowOp*.9).toFixed(3)} filter=${t("shadow")} />
      <!-- the light ring lights the ceiling around the Protect -->
      ${o?Dt(i.ring,g`<circle r="150" fill=${t("cast")} />`,(i.ring.level??1)*r.bloom):b}
      ${V}
    </g>
    ${i.heat>.01?VH(C,i.heat,"heat"):b}
    ${i.smoke>.01?VH(C,i.smoke,"smoke"):b}
  </svg>`}var sH=`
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
`;var al=(i="Hallway")=>{let C=`nest_protect_${i.toLowerCase().replace(/[^a-z0-9]+/g,"_")}`;return{smoke:`binary_sensor.${C}_smoke_status`,co:`binary_sensor.${C}_co_status`,heat:`binary_sensor.${C}_heat_status`,hushed:`binary_sensor.${C}_alarm_hushed`,batteryHealth:`binary_sensor.${C}_battery_health`,online:`binary_sensor.${C}_online`,occupancy:`binary_sensor.${C}_occupancy`,linePower:`binary_sensor.${C}_line_power`,battery:`sensor.${C}_battery_level`,replaceBy:`sensor.${C}_replace_by`,smokeState:`sensor.${C}_smoke_alarm_state`,coState:`sensor.${C}_co_alarm_state`,coPeak:`sensor.${C}_co_previous_peak`,pathlight:`switch.${C}_pathlight`,pathlightAlways:`switch.${C}_pathlight_always_on`,nightlyPromise:`switch.${C}_nightly_promise`,headsUp:`switch.${C}_heads_up`,steamCheck:`switch.${C}_steam_check`,brightness:`select.${C}_night_light_brightness`}},MH=["ok","testing","warning","emergency"];function lH(i={}){let C=i.wired??!0,e=i.room??"Hallway",t=al(e),r=`demo_nest_protect_${e.toLowerCase()}`,o=`Nest Protect (${e})`,a=f=>`${o} ${f}`,V=[{entity_id:t.co,state:"off",attributes:{friendly_name:a("CO status"),device_class:"carbon_monoxide"},reg:{translation_key:"co_status"}},{entity_id:t.smoke,state:"off",attributes:{friendly_name:a("Smoke status"),device_class:"smoke"},reg:{translation_key:"smoke_status"}},{entity_id:t.heat,state:"off",attributes:{friendly_name:a("Heat status"),device_class:"heat"},reg:{translation_key:"heat_status"}},{entity_id:t.hushed,state:"off",attributes:{friendly_name:a("Alarm hushed"),icon:"mdi:bell-sleep"},reg:{translation_key:"hushed_state"}},{entity_id:t.batteryHealth,state:"off",attributes:{friendly_name:a("Battery health"),device_class:"battery"},reg:{translation_key:"battery_health_state",entity_category:"diagnostic"}},{entity_id:t.online,state:"on",attributes:{friendly_name:a("Online"),device_class:"connectivity"},reg:{translation_key:"is_online",entity_category:"diagnostic"}},{entity_id:t.battery,state:C?"100":"87",attributes:{friendly_name:a("Battery level"),device_class:"battery",unit_of_measurement:"%",state_class:"measurement"},reg:{translation_key:"battery_level",entity_category:"diagnostic"}},{entity_id:t.replaceBy,state:"2031-03-14",attributes:{friendly_name:a("Replace by"),device_class:"date"},reg:{translation_key:"replace_by_date_utc_secs",entity_category:"diagnostic"}},{entity_id:t.smokeState,state:"ok",attributes:{friendly_name:a("Smoke alarm state"),device_class:"enum",options:MH,icon:"mdi:smoke"},reg:{translation_key:"smoke_status_sensor"}},{entity_id:t.coState,state:"ok",attributes:{friendly_name:a("CO alarm state"),device_class:"enum",options:MH,icon:"mdi:molecule-co"},reg:{translation_key:"co_status_sensor"}},{entity_id:t.coPeak,state:"0",attributes:{friendly_name:a("CO previous peak"),device_class:"carbon_monoxide",unit_of_measurement:"ppm"},reg:{translation_key:"co_previous_peak",entity_category:"diagnostic"}},{entity_id:t.pathlight,state:"on",attributes:{friendly_name:a("Pathlight"),icon:"mdi:weather-night"},reg:{translation_key:"night_light_enable",entity_category:"config"}},{entity_id:t.pathlightAlways,state:"off",attributes:{friendly_name:a("Pathlight always on"),icon:"mdi:lightbulb-night"},reg:{translation_key:"night_light_continuous",entity_category:"config"}},{entity_id:t.nightlyPromise,state:"on",attributes:{friendly_name:a("Nightly promise"),icon:"mdi:led-off"},reg:{translation_key:"ntp_green_led_enable",entity_category:"config"}},{entity_id:t.headsUp,state:"on",attributes:{friendly_name:a("Heads-Up"),icon:"mdi:exclamation-thick"},reg:{translation_key:"heads_up_enable",entity_category:"config"}},{entity_id:t.steamCheck,state:"on",attributes:{friendly_name:a("Steam check"),icon:"mdi:pot-steam"},reg:{translation_key:"steam_detection_enable",entity_category:"config"}},{entity_id:t.brightness,state:"medium",attributes:{friendly_name:a("Night light brightness"),options:["low","medium","high"],icon:"mdi:lightbulb-on"},reg:{translation_key:"night_light_brightness",entity_category:"config"}}];C&&V.push({entity_id:t.occupancy,state:"off",attributes:{friendly_name:a("Occupancy"),device_class:"occupancy"},reg:{translation_key:"auto_away"}},{entity_id:t.linePower,state:"on",attributes:{friendly_name:a("Line power"),device_class:"power"},reg:{translation_key:"line_power_present",entity_category:"diagnostic"}});let n={headsUp:[{at:0,smoke:"warning"},{at:9,hushed:!0},{at:22,smoke:"ok",hushed:!1}],smoke:[{at:0,smoke:"warning"},{at:8,smoke:"emergency"},{at:40,smoke:"ok"}],co:[{at:0,co:"warning"},{at:10,co:"emergency",peak:"128"},{at:42,co:"ok"}],test:[{at:0,smoke:"testing",co:"testing"},{at:9,smoke:"ok",co:"ok"}]},L=["test","headsUp","smoke","test","co"],s=0,l=35,d=0,p,c=(f,v)=>{v.smoke&&(f.set(t.smokeState,v.smoke),f.set(t.smoke,v.smoke==="ok"?"off":"on")),v.co&&(f.set(t.coState,v.co),f.set(t.co,v.co==="ok"?"off":"on")),v.hushed!==void 0&&f.set(t.hushed,v.hushed?"on":"off"),v.peak&&f.set(t.coPeak,v.peak)};return{platform:"nest_protect",device:Y(r,"Google","Topaz-2.7",o,{hw_version:C?"Wired":"Battery",sw_version:"3.6rc8",area_id:e.toLowerCase()}),entities:V,service(f,v,m,h){let u=String(h.entity_id??"");if(v==="switch"){let A=m==="turn_on"?!0:m==="turn_off"?!1:f.get(u)?.state!=="on";return f.set(u,A?"on":"off"),u===t.pathlightAlways&&A&&f.set(t.pathlight,"on"),!0}return v==="select"&&m==="select_option"?(f.set(u,String(h.option??"")),!0):!1},tick(f,v){if(i.simulate&&(s+=v,!p&&s>=l&&(p={name:L[d%L.length],start:s,step:0},d++),p)){let m=n[p.name];for(;p&&p.step<m.length&&s-p.start>=m[p.step].at;)c(f,m[p.step]),p.step++;p.step>=m.length&&(p=void 0,l=s+70)}}}}var Hl=["ok","testing","warning","emergency"],Vl={ok:0,testing:1,warning:2,emergency:3},mH=["nest_protect","starling_home_hub","homekit_controller"],uH=/topaz|nest protect/,dH=12e4,zt=6e4,nl={component_smoke_test_passed:"smoke sensor",component_co_test_passed:"CO sensor",component_speaker_test_passed:"speaker",component_buzzer_test_passed:"horn",component_wifi_test_passed:"Wi-Fi",component_led_test_passed:"light ring",component_pir_test_passed:"motion sensor",component_hum_test_passed:"humidity sensor",component_als_test_passed:"light sensor",component_temp_test_passed:"temperature sensor"},pH=2e4,It=92,cH=48*36e5,Ll=new Set(["attic","backyard","basement","bedroom","den","dining room","downstairs","entryway","family room","front yard","garage","guest house","guest room","hallway","kids room","kitchen","living room","master bedroom","office","outside","patio","upstairs","bathroom","laundry room","playroom","study","nursery","mudroom"]);function sl(i){return j1(i,mH,C=>uH.test(`${C.model} ${C.modelId} ${C.name}`))}var Q7=class extends M1{constructor(){super(...arguments);this.primaryRole="smoke";this.viewBox=j7;this.defaultName="Nest Protect";this.roleSpecs={smoke:{domains:["binary_sensor"],keys:["smoke_status"],deviceClasses:["smoke"],patterns:[/smoke_status$/,/_smoke(_detected)?$/],filter:e=>!/test|hush/.test(e.objectId),anyOfDomain:!1},co:{domains:["binary_sensor"],keys:["co_status"],deviceClasses:["carbon_monoxide","gas"],patterns:[/co_status$/,/carbon_monoxide/],filter:e=>!/test/.test(e.objectId)},heat:{domains:["binary_sensor"],keys:["heat_status"],deviceClasses:["heat"],patterns:[/heat_status$/]},smoke_state:{domains:["sensor"],keys:["smoke_status_sensor"],patterns:[/smoke_alarm_state$/]},co_state:{domains:["sensor"],keys:["co_status_sensor"],patterns:[/co_alarm_state$/]},hushed:{domains:["binary_sensor"],keys:["hushed_state"],patterns:[/alarm_hushed$/,/hushed/,/alarm_silenced$/],names:[/hush/i,/silenced/i]},online:{domains:["binary_sensor"],keys:["is_online"],deviceClasses:["connectivity"],patterns:[/_online$/]},battery:{domains:["sensor"],keys:["battery_level"],deviceClasses:["battery"],units:["%"],patterns:[/battery(_level)?$/]},battery_health:{domains:["binary_sensor"],keys:["battery_health_state"],deviceClasses:["battery"],patterns:[/battery_health$/,/battery_low$/,/low_battery$/]},line_power:{domains:["binary_sensor"],keys:["line_power_present"],deviceClasses:["power","plug"],patterns:[/line_power$/]},replace_by:{domains:["sensor"],keys:["replace_by_date_utc_secs"],deviceClasses:["date"],patterns:[/replace_by$/]},co_peak:{domains:["sensor"],keys:["co_previous_peak"],units:["ppm"],patterns:[/co_previous_peak$/,/_peak$/],names:[/peak/i]},co_level:{domains:["sensor"],deviceClasses:["carbon_monoxide"],units:["ppm"],patterns:[/carbon_monoxide_concentration$/,/co_level$/],filter:e=>!/peak/.test(e.objectId)&&e.reg?.translation_key!=="co_previous_peak"},manual_test:{domains:["sensor"],keys:["latest_manual_test_end_utc_secs"],patterns:[/last_manual_test$/]},removed:{domains:["binary_sensor"],keys:["removed_from_base"],patterns:[/removed_from_base$/]},pathlight:{domains:["switch"],keys:["night_light_enable"],patterns:[/_pathlight$/]},pathlight_always:{domains:["switch"],keys:["night_light_continuous"],patterns:[/pathlight_always_on$/]},nightly_promise:{domains:["switch"],keys:["ntp_green_led_enable"],patterns:[/nightly_promise$/]},heads_up:{domains:["switch"],keys:["heads_up_enable"],patterns:[/_heads_up$/]},steam_check:{domains:["switch"],keys:["steam_detection_enable"],patterns:[/steam_check$/]},brightness:{domains:["select"],keys:["night_light_brightness"],patterns:[/night_light_brightness$/]}};this.componentTests=[];this.timers=new Set}static getConfigElement(){return document.createElement("nest-protect-card-editor")}static getStubConfig(e){return w1(e,mH,t=>uH.test(`${t.model} ${t.modelId} ${t.name}`))}getCardSize(){return 7}demoFixture(){return lH({simulate:!0})}hasPower(){return!1}isOn(){return this.mode()!=="offline"}defaultDevice(e){return sl(e)[0]}afterResolve(e){if(this.componentTests=[],!!this.deviceId)for(let t of Object.values(e.entities??{})){if(t.device_id!==this.deviceId||!t.translation_key||!e.states[t.entity_id])continue;let r=nl[t.translation_key];r&&this.componentTests.push({id:t.entity_id,what:r})}}extraWatched(){return this.componentTests.map(e=>e.id)}disconnectedCallback(){super.disconnectedCallback();for(let e of this.timers)clearTimeout(e);this.timers.clear()}later(e){let t=setTimeout(()=>{this.timers.delete(t),this.bump()},e);this.timers.add(t)}willUpdate(e){super.willUpdate(e),this.trackGuidedTest(),this.trackClearing(),this.trackOffline()}trackOffline(){let e=this.offlineSince(),t=e===void 0?void 0:e+cH;t!==this.offlineDue&&(this.offlineDue=t,t!==void 0&&t>Date.now()&&this.later(t-Date.now()+100))}trackClearing(){if(!this.ent("smoke")||this.offline()){this.lastTop=void 0;return}let e=this.mode(),t=e==="emergency"?"emergency":e==="heads_up"?"warning":e==="testing"?"testing":"ok",r=this.lastTop;this.lastTop={level:t,hazard:this.hazards()[0]},r&&(r.level==="emergency"||r.level==="warning")&&t==="ok"&&r.hazard?(this.cleared={hazard:r.hazard,level:r.level,until:Date.now()+pH},this.later(pH+100)):t!=="ok"&&(this.cleared=void 0)}clearing(){let e=this.cleared;return e&&Date.now()<e.until?e:void 0}level(e){let t=this.st(e==="smoke"?"smoke_state":"co_state");return t&&Hl.includes(t)?t:this.st(e)==="on"?"emergency":"ok"}levels(){return{smoke:this.level("smoke"),co:this.level("co"),heat:this.st("heat")==="on"?"emergency":"ok"}}offline(){let e=this.ent("smoke");return o1(e)?this.st("online")==="off":!0}offlineSince(){if(!o1(this.ent("smoke"))||this.st("online")!=="off")return;let e=Date.parse(this.ent("online")?.last_changed??"");return Number.isFinite(e)?e:void 0}mode(){if(!this.ent("smoke")||this.offline())return"offline";let e=Math.max(...Object.values(this.levels()).map(t=>Vl[t]));return e===3?"emergency":e===2?"heads_up":e===1?"testing":"standby"}hazards(){let e=this.levels(),t=this.mode(),r=t==="emergency"?"emergency":t==="heads_up"?"warning":t==="testing"?"testing":void 0;return r?["co","smoke","heat"].filter(o=>e[o]===r):[]}hushed(){return this.st("hushed")==="on"}wired(){let e=this.deviceId?this.h?.devices?.[this.deviceId]:void 0;return e?.hw_version?e.hw_version.toLowerCase()==="wired":!!this.ent("line_power")}batteryLow(){if(this.st("battery_health")==="on")return!0;let e=this.num("battery");return e!==void 0&&e<=15}replaceBy(){let e=this.st("replace_by");if(!e||!/^\d{4}-\d{2}-\d{2}/.test(e))return;let[t,r,o]=e.slice(0,10).split("-").map(Number);return new Date(t,r-1,o)}failedTests(){let e=this.h;return this.componentTests.filter(t=>e?.states[t.id]?.state==="on").map(t=>t.what)}needsAttention(){if(this.batteryLow()||this.failedTests().length)return!0;let e=this.replaceBy();if(e&&e.getTime()-Date.now()<It*864e5)return!0;let t=this.offlineSince();return t!==void 0&&Date.now()-t>=cH}deviceNames(){let e=this.h,t=this.deviceId?e?.devices?.[this.deviceId]:void 0,r=t?.name_by_user||t?.name||"",o=/^(.*?)\s*\(([^)]+)\)\s*$/.exec(r);return o?{label:o[2].trim(),before:o[1].trim()}:{label:(t?.area_id?e?.areas?.[t.area_id]?.name:void 0)||r.replace(/nest protect/i,"").trim()||"here"}}room(){return this.deviceNames().label}spokenRoom(){let e=this.deviceNames();return e.before&&!/nest protect/i.test(e.before)?e.before:e.label}hazardName(e,t=!1){return e==="co"?t?"carbon monoxide":"CO":e==="smoke"?"smoke":"heat"}monthYear(e){try{return e.toLocaleDateString(this.h?.locale?.language||void 0,{month:"short",year:"numeric"})}catch{return`${e.getMonth()+1}/${e.getFullYear()}`}}clock(e){try{return new Date(e).toLocaleTimeString(this.h?.locale?.language||void 0,{hour:"numeric",minute:"2-digit"})}catch{return new Date(e).toTimeString().slice(0,5)}}trackGuidedTest(){let e=this.guided;if(!e)return;let t=Date.now();if(e.done){t-(e.at??t)>zt&&(this.guided=void 0);return}let r=Object.values(this.levels()).includes("testing"),o=this.st("manual_test");r&&!e.seen&&(e.seen=t),e.seen&&!r||o&&this.testMark!==void 0&&o!==this.testMark&&Date.parse(o)>e.start?(e.done="pass",e.at=t,this.later(zt+100)):!e.seen&&t-e.start>dH&&(e.done="timeout",e.at=t,this.later(zt+100))}guidedRunning(){return!!this.guided&&!this.guided.done}guidedTest(){this.guidedRunning()?this.guided=void 0:(this.guided={start:Date.now()},this.testMark=this.st("manual_test")??"",this.later(dH+200)),this.bump()}ring(){let e=this.mode();return e==="emergency"?{color:"red",pattern:"pulse",period:1.6}:e==="heads_up"?{color:"yellow",pattern:"pulse",period:2.4}:e==="testing"?{color:"blue",pattern:"pulse",period:2}:e==="standby"&&this.clearing()?{color:"green",pattern:"pulse",period:2.4}:(e==="standby"||this.offlineSince()!==void 0)&&this.needsAttention()?{color:"yellow",pattern:"pulse",period:4,level:.85}:{color:"white",pattern:"off"}}statusText(){if(!this.ent("smoke"))return"Not found";let e=this.mode(),r=this.hazards().map(a=>this.hazardName(a)).join(" and ");switch(e){case"offline":return this.st("smoke")==="unknown"?"Waiting for the first report":"Offline";case"emergency":return`Emergency \xB7 ${r}${this.hushed()?" \xB7 hushed":""}`;case"heads_up":return`Heads-Up \xB7 ${r}${this.hushed()?" \xB7 hushed":""}`;case"testing":return"Testing"}if(this.guidedRunning())return"Test \xB7 waiting for the Protect";let o=[this.needsAttention()?"Needs attention":"All clear"];return this.ent("line_power")&&o.push(this.st("line_power")==="off"?"on batteries":"wired"),o.join(" \xB7 ")}alerts(){let e=[];if(!this.ent("smoke"))return e;let t=this.mode(),r=this.room(),o=this.hazards(),a=this.num("co_peak"),H=this.num("co_level"),V=a?` (peak ${this.fmt(a)}\xA0ppm)`:H?` (${this.fmt(H)}\xA0ppm now)`:"";t==="emergency"?(o.includes("co")&&e.push({icon:W9,tone:"error",text:`Emergency: carbon monoxide in the ${r}${V}. Get everyone into fresh air and call the fire department; don't go back in until it's checked.`}),(o.includes("smoke")||o.includes("heat"))&&e.push({icon:o.includes("smoke")?me:U5,tone:"error",text:`Emergency: ${o.includes("smoke")?"smoke":"heat"} in the ${r}. If there's a fire, get everyone out and call the fire department from outside.`})):t==="heads_up"?e.push({icon:o.includes("co")?W9:me,tone:"warn",text:o.includes("co")?`Heads-Up: carbon monoxide is building up in the ${r}. Open windows, turn off fuel-burning appliances and get fresh air.`:`Heads-Up: there's smoke in the ${r}, not yet at alarm level. Find what's causing it. Pressing the Protect's button hushes a Heads-Up.`}):t==="testing"?e.push({icon:Q1,tone:"info",text:this.guidedRunning()?"Test received: the Protect is running its Safety Checkup. The horn sounds, and every Protect in the home speaks.":"The Protect is running a manual test (Safety Checkup)."}):t==="offline"&&e.push({icon:h5,tone:"warn",text:"The Protect isn't reporting to Nest, so this card can't see it. It still detects and sounds on its own; after 48 hours without the internet it glows yellow."}),this.hushed()&&(t==="emergency"||t==="heads_up")&&e.push({icon:u0,tone:"info",text:t==="emergency"?"Hushed: the horn is silenced and the ring keeps pulsing red. It sounds again if the smoke or CO gets worse.":"Hushed: the Heads-Up is silenced and the ring keeps pulsing yellow. The alarm still sounds if levels reach an emergency."});let n=this.guided;if(n&&t!=="testing"&&t!=="emergency"&&(n.done?n.done==="pass"?e.push({icon:Q1,tone:"info",text:`Test passed at ${this.clock(n.at??Date.now())}: the Protect reported its test to Home Assistant.`}):e.push({icon:p1,tone:"warn",text:"No test reached Home Assistant. If the Protect tested, check its Wi-Fi; if it didn't, check its batteries and power."}):e.push({icon:oe,tone:"info",text:'Press the button on the Protect, and press it again when it says "Press to test". The card waits up to 2\xA0minutes for the test.'})),this.wired()&&this.st("line_power")==="off"&&e.push({icon:G3,tone:"warn",text:"No line power: the Protect is running on its backup batteries."}),this.batteryLow()){let l=this.num("battery");e.push({icon:r5,tone:"warn",text:`Batteries low${l!==void 0?` (${this.fmt(l)}\xA0%)`:""}. Replace them soon with ${this.wired()?"3":"6"} Energizer Ultimate Lithium AA (L91), the only ones Google approves.`})}this.st("removed")==="on"&&e.push({icon:p1,tone:"warn",text:"The Protect is off its mounting plate."});let L=this.failedTests();L.length&&e.push({icon:p1,tone:"warn",text:`Self-test problem: ${L.join(", ")}.`});let s=this.replaceBy();if(s){let l=(s.getTime()-Date.now())/864e5;l<0?e.push({icon:c0,tone:"error",text:`Expired ${this.monthYear(s)}, 10 years after it was made. It chirps twice a minute until you replace it.`}):l<It&&e.push({icon:c0,tone:"warn",text:`Replace the Protect by ${this.monthYear(s)}, 10 years after it was made.`})}return e}stats(){let e=[],t=this.levels(),r=this.mode()==="offline",o={ok:"OK",testing:"Testing",warning:"Heads-Up",emergency:"Emergency"},a=V=>V==="emergency"?"error":V==="warning"?"warn":V==="ok"?"good":void 0;if(e.push({key:"smoke",icon:ce,label:"Smoke",value:r?"\u2014":o[t.smoke],sub:this.ent("steam_check")?`Steam Check ${this.st("steam_check")==="on"?"on":"off"}`:void 0,tone:r?void 0:a(t.smoke),entity:this.eid("smoke_state")??this.eid("smoke")}),this.ent("co")){let V=this.num("co_peak"),n=this.num("co_level"),L=[n!==void 0?`${this.fmt(n)}\xA0ppm now`:"",V!==void 0?`Peak ${this.fmt(V)}\xA0ppm`:""].filter(Boolean);e.push({key:"co",icon:W9,label:"CO",value:r?"\u2014":o[t.co],sub:L.length?L.join(" \xB7 "):void 0,tone:r?void 0:a(t.co),entity:this.eid("co_state")??this.eid("co")})}if(this.ent("battery")||this.ent("battery_health")){let V=this.num("battery"),n=this.batteryLow();e.push({key:"battery",icon:n?r5:I3,label:"Battery",value:V!==void 0?this.fmt(V):n?"Low":"OK",unit:V!==void 0?"%":void 0,sub:this.st("battery_health")==="on"?"Replace soon":this.wired()?"3 \xD7 AA backup":"6 \xD7 AA",tone:n?"warn":void 0,entity:this.eid("battery")??this.eid("battery_health")})}if(this.ent("line_power")){let V=this.st("line_power")!=="off";e.push({key:"power",icon:V?K5:G3,label:"Power",value:V?"Wired":"Batteries",sub:V?"120\xA0V":"No line power",tone:V?void 0:"warn",entity:this.eid("line_power")})}let H=this.replaceBy();if(H){let V=(H.getTime()-Date.now())/864e5;e.push({key:"life",icon:c0,label:"Replace by",value:this.monthYear(H),sub:"10-year life",tone:V<0?"error":V<It?"warn":void 0,entity:this.eid("replace_by")})}return e}view(){let e=this.mode(),t=this.levels(),r=e==="offline"?0:t.smoke==="emergency"?1:t.smoke==="warning"?.45:0,o=!this.wired()||e==="offline"?void 0:this.st("line_power")==="off"?"battery":"on";return{ring:this.ring(),power:o,smoke:r,heat:t.heat==="emergency"?1:0,dark:this.dark}}renderStage(){return LH(this.view(),this.uid)}renderOverlay(){if(!this.ent("smoke"))return b;let e=this.mode(),t=this.hazards(),r=this.levels(),o=this.room(),a=e==="standby"&&this.needsAttention(),H=e==="emergency"?"Emergency":e==="heads_up"?"Heads-Up":e==="testing"?"Testing":e==="offline"?"Offline":a?"Needs attention":"All clear",V=e==="emergency"?"alarm":e==="heads_up"||a?"warn":e==="offline"?"dim":"",n={ok:"OK",testing:"testing",warning:"Heads-Up",emergency:"alarm"},L=e==="offline"?"No reports":`Smoke ${n[r.smoke]} \xB7 CO ${n[r.co]}`,s=this.spokenRoom().toLowerCase(),l=Ll.has(s)?` in the ${s}`:"",d=m=>m==="co"?"carbon monoxide":m==="smoke"?"smoke":"heat",p=e==="standby"?this.clearing():void 0,c,f;(e==="emergency"||e==="heads_up")&&this.hushed()?c=`${t[0]==="co"?"Carbon monoxide":"Smoke"} alarm silenced.`:e==="emergency"?c=`Emergency. There's ${d(t[0])}${l}.${t[0]==="co"?" Move to fresh air.":""}`:e==="heads_up"?c=`Heads-Up. There's ${d(t[0])}${l}.${t[0]==="smoke"?" The alarm may sound.":""}`:e==="testing"?f="Safety Checkup \xB7 the horn sounds":p?.level==="emergency"&&(c=`The ${p.hazard==="co"?"carbon monoxide":"smoke"} alarm is over${l}.`);let v=e==="emergency"&&!this.hushed()||e==="testing";return x`<div class="hero left">
        <div class="big ${V}">${H}</div>
        <div class="cap">${o}</div>
        <div class="cap2">${L}</div>
      </div>
      ${c||f?x`<div class="np-voice ${v?"alarm":""} ${t[0]==="co"?"co":""}">
            ${z(v?j5:mC)}<span
              >${c?x`<q>${c}</q>`:f}${e==="emergency"&&v?x`<br />Horn · 85 dB`:b}</span
            >
          </div>`:b}`}renderControls(){let e=(a,H,V,n)=>{let L=this.ent(a);if(!L)return b;let s=this.pending(a,L.state==="on");return x`<button class="chip ${s?"on":""}" title=${n} ?disabled=${!o1(L)} @click=${()=>this.toggle(a,!s)}>
        ${z(V)} ${H} <span class="state">${s?"On":"Off"}</span>
      </button>`},t=this.guidedRunning(),r=this.st("pathlight")==="on",o=[{value:"low",label:"Low"},{value:"medium",label:"Medium"},{value:"high",label:"High"}];return x`<div class="chips">
        ${e("pathlight","Pathlight",SC,"A soft white light when you walk under the Protect in the dark (for 5 s, or 10 s on a wired Protect)")}
        ${r?e("pathlight_always","Always on",J4,"Wired Protects: keep the Pathlight on whenever the room is dark"):b}
        ${e("nightly_promise","Nightly Promise",N3,"A brief green glow when you turn the lights off: batteries, sensors and Wi-Fi are fine (yellow if something needs attention)")}
        ${e("heads_up","Heads-Up",ce,"A spoken early warning when smoke or CO starts to rise, before the alarm")}
        ${e("steam_check","Steam Check",$C,"Uses the humidity sensor to tell steam from smoke")}
        <button class="chip ${t?"on":""}" title="Watch for the Protect's test while you press its button twice" @click=${()=>this.guidedTest()}>
          ${z(oe)} ${t?"Cancel test":"Test"}
          ${t?x`<span class="state">${this.guided?.seen?"Testing":"Waiting"}</span>`:b}
        </button>
      </div>
      ${this.ent("brightness")&&r?x`<div class="row">
            <div class="row-head"><span>Pathlight brightness</span></div>
            <aa-segmented
              .options=${o}
              .value=${this.pending("brightness",this.st("brightness")??"")}
              label="Pathlight brightness"
              @value-changed=${a=>this.setBrightness(a.detail.value)}
            ></aa-segmented>
          </div>`:b}`}toggle(e,t){let r=this.eid(e);r&&(this.setPending(e,t),this.call("switch",t?"turn_on":"turn_off",{entity_id:r}))}setBrightness(e){let t=this.eid("brightness");t&&(this.setPending("brightness",e),this.call("select","select_option",{entity_id:t,option:e}))}};Q7.styles=[u1,b1,G`${_1(sH)}`,G`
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
    `];var J7=345.4/2,AH={w:[77.0377,.0378772,-761503e-9,-968379e-12,610956e-14],ct:.00134897,cb1:.233351,cb2:482195e-9,e:7.84395,rt:12.98,rb:13.02};var F0=[149.6066,-.8511,-8.9439,-.5739,.1796],N6=[134.886,9.8642,-14.6397,-1.5155,1.1696];function hH(i){let C=i/100;return F0[0]+C*(F0[1]+C*(F0[2]+C*(F0[3]+C*F0[4])))}var w5={x0:1.5,slope:.53,y0:-32,soft:8,fold:.65};var Nt={white:{name:"White glass",rgb:[.87,.875,.885],metal:0},midnight_silver:{name:"Midnight Silver Metallic",rgb:[.06,.06,.072],metal:.7},deep_blue:{name:"Deep Blue Metallic",rgb:[.005,.034,.17],metal:.6},red:{name:"Red Multi-Coat",rgb:[.43,.009,.016],metal:.15},black:{name:"Solid Black",rgb:[.017,.017,.02],metal:0}};function fH(i){let C=String(i??"").toLowerCase().replace(/[^a-z]+/g,"");if(!C)return"white";for(let[e,t]of Object.entries(Nt))if(C===e.replace(/_/g,"")||C===t.name.toLowerCase().replace(/[^a-z]+/g,""))return e;return/silver|grey|gray/.test(C)?"midnight_silver":/blue/.test(C)?"deep_blue":/red/.test(C)?"red":/black/.test(C)?"black":"white"}var W6={t:4.5,rim:2.4},X7={halfW:62,inset:2.5,sy:140.4,sa:108,sb:56.5,bot0:-145.26,botK:-.1903},$5={y:-77,z:60,ry:46,rz:27.5,egg:.16,depth:70},Wt={y:-92,z:60},Gt={y:-50,z:60},k5={x:1,top:-42.9,bottom:-136.1,w:1.5,leds:[-50.2,-71.5,-91.4,-111.3,-131.1]},n5={y:90.4,x:[-33.96,-16.56,0,16.9,33.63],w:7.7,h:7.1,stroke:1.45},Ut=6.7,vH=[0,X7.bot0+X7.botK*108,108],qt=0,Kt=-J7-1143,Y7=i=>{let C=Math.hypot(i[0],i[1],i[2]);return[i[0]/C,i[1]/C,i[2]/C]},H1=(()=>{let i=(A,y,Z)=>[A[0]+y[0]*Z,A[1]+y[1]*Z,A[2]+y[2]*Z],C=[X7.halfW,-97.7,50],e=Y7([.8345,-.545,-.0815]),t=[-.5511,-.8256,-.1212],r=t[0]*e[0]+t[1]*e[1]+t[2]*e[2],o=Y7(i(t,e,-r)),a=[e[1]*o[2]-e[2]*o[1],e[2]*o[0]-e[0]*o[2],e[0]*o[1]-e[1]*o[0]],H=48.8,V=.0094,n=95.4,L=5,s=25.5,l=20.1,d=17,p=.847,c=10.2,f={p:C,t:e,n:o},v={p:i(C,e,H),t:e,n:o},m=A=>{let y=V*A,Z=Math.cos(y),_=Math.sin(y);return{p:i(i(v.p,v.t,_/V),v.n,(1-Z)/V),t:Y7(i([v.t[0]*Z,v.t[1]*Z,v.t[2]*Z],v.n,_)),n:Y7(i([v.n[0]*Z,v.n[1]*Z,v.n[2]*Z],v.t,-_))}},h=m(n-H),u=A=>A<=H?{p:i(C,e,A),t:e,n:o}:A<=n?m(A-H):{p:i(h.p,h.t,A-n),t:h.t,n:h.n};return{p0:C,t:e,n:o,b:a,k:V,bendAt:H,start:f,bend:v,seam:h,body:n,shoulder:L,boot:s,end:n+L+s,r0:l,r1:d,shoulderIn:p,bootEnd:c,at:u}})(),Ml=(()=>{let i=H1.at(H1.end-8),C=i.p,e=i.t,t=[C];for(let r=1;C[1]>-640;r++)e=Y7([e[0]*(1-7e-4),e[1]*(1-7e-4)-7e-4,e[2]*(1-7e-4)]),C=[C[0]+e[0],C[1]+e[1],C[2]+e[2]],r%25===0&&t.push(C);return t.push(C),t})(),jt=[x3([vH,[0,-260,110],[-2,-420,108],[-6,-640,104]]),x3(Ml)],Qt=[x3([vH,[0,-220,112],[6,-330,130],[30,-470,190],[80,-620,300],[150,-760,470]])],b2=[440,360],e9=Z1({target:[55,-75,75],azimuth:0,elevation:2,distance:2200,scale:.62,at:[300,170]}),ch={front:{w:600,h:1102,cam:Z1({target:[0,0,0],azimuth:0,elevation:0,distance:1/0,scale:2.966,at:[316,548.5]})},cover:{w:1872,h:1500,cam:Z1({target:[0,-20,75],azimuth:35.01,elevation:-1.32,roll:.1,distance:790,scale:1.908,at:[913.2,423.4]})}};var ll=i=>D1(e9,i),L5=i=>i.toFixed(2),dl=k5.leds.map(i=>{let C=a=>ll([k5.x,a,hH(a)+.4]),e=C(i),t=C(i+5),r=C(i-5),o=Math.hypot(t[0]-r[0],t[1]-r[1]);return{x:e[0],y:e[1],angle:Math.atan2(r[1]-t[1],r[0]-t[0])*180/Math.PI,perMm:o/10}}),A4={g:["#eafff0","#3cff8a"],b:["#e8f0ff","#4d7dff"],r:["#ffe9e4","#ff3d2e"]};function pl(i){switch(i){case"standby":return[[0,"g"]];case"charging":return[0,1,2,3,4].map(C=>[C,"g"]);case"waiting":case"connecting":return[[2,"b"]];case"fault":return[[0,"r"]];case"startup":return[[0,"r"],[1,"g"],[2,"b"],[3,"g"],[4,"g"]];default:return[]}}function xH(i,C,e){let t=V=>`${C}-${V}`,r=V=>`url(#${t(V)})`,o=`0 0 ${b2[0]} ${b2[1]}`,a=pl(i.light),H=i.dark?1:.7;return x`<canvas class="wc-back"></canvas>
    <canvas class="wc-obj"></canvas>
    <canvas class="wc-prev" style="opacity:0"></canvas>
    <svg class="wc-top ${i.dark?"wc-dark":""}" viewBox=${o} preserveAspectRatio="xMidYMid meet" role="img"
      aria-label="Tesla Universal Wall Connector on a garage wall">
      <defs>
        ${Object.keys(A4).map(V=>g`<radialGradient id=${t(`glow-${V}`)} cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stop-color=${A4[V][1]} stop-opacity=${(.85*H).toFixed(2)} />
              <stop offset="0.35" stop-color=${A4[V][1]} stop-opacity=${(.32*H).toFixed(2)} />
              <stop offset="1" stop-color=${A4[V][1]} stop-opacity="0" />
            </radialGradient>`)}
      </defs>
      <g class="wc-bar wc-${i.light}">
        ${a.map(([V,n])=>{let L=dl[V],s=(V===0?7:5)*L.perMm;return g`<g class="wc-led" style=${`--wc-i:${V}`} transform=${`translate(${L5(L.x)} ${L5(L.y)}) rotate(${L5(L.angle)})`}>
            <ellipse rx=${L5(s*2.6)} ry=${L5(7.5*L.perMm)} fill=${r(`glow-${n}`)} />
            <line x1=${L5(-s)} x2=${L5(s)} stroke=${A4[n][1]} stroke-width=${L5(2.2*L.perMm)} stroke-linecap="round" opacity="0.9" />
            <line x1=${L5(-s*.92)} x2=${L5(s*.92)} stroke=${A4[n][0]} stroke-width=${L5(.9*L.perMm)} stroke-linecap="round" />
          </g>`})}
      </g>
      ${e?g``:g`<text x=${b2[0]/2} y=${b2[1]/2} text-anchor="middle" font-size="12" fill="currentColor" opacity="0.6">3D view needs WebGL</text>`}
    </svg>`}var gH=`
  /* Drawn over the glass as it is (not screened): on the white face the LED tints it, as in photos. */
  /* Charging streams upward: each green brightens in turn from the bottom (position 4) to the top (0). */
  .wc-charging .wc-led { animation: wc-stream 1.8s linear infinite; animation-delay: calc((var(--wc-i) + 1) * -0.36s); }
  .wc-connecting .wc-led { animation: wc-breathe 3s ease-in-out infinite; }
  @keyframes wc-stream { 0%, 100% { opacity: 0.35; } 20% { opacity: 1; } 55% { opacity: 0.35; } }
  @keyframes wc-breathe { 0%, 100% { opacity: 0.15; } 50% { opacity: 1; } }
`;var cl=["uOrigin","uStep","uH","uEye","uRight","uUp","uBack","uFocal","uScale","uCenter"],B0=`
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
`,ml=`
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`,O5=class{constructor(C,e,t){this.name=C;this.frag=e;this.uniforms=t;this.broken=!1;this.listeners=new Set}onRestore(C){return this.listeners.add(C),()=>this.listeners.delete(C)}available(){return!!this.context()}compile(C,e,t){let r=C.createShader(e);if(C.shaderSource(r,t),C.compileShader(r),!C.getShaderParameter(r,C.COMPILE_STATUS)&&!C.isContextLost())throw new Error(`${this.name} shader: ${C.getShaderInfoLog(r)}`);return r}setup(C){let e=C.getContext("webgl",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,preserveDrawingBuffer:!1,powerPreference:"default"});if(!e)return;let t=e.createProgram();if(e.attachShader(t,this.compile(e,e.VERTEX_SHADER,ml)),e.attachShader(t,this.compile(e,e.FRAGMENT_SHADER,this.frag())),e.bindAttribLocation(t,0,"aPos"),e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS)&&!e.isContextLost())throw new Error(`${this.name} shader link: ${e.getProgramInfoLog(t)}`);e.useProgram(t);let r=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let o={};for(let a of[...cl,...this.uniforms])o[a]=e.getUniformLocation(t,a);return{gl:e,canvas:C,u:o}}context(){if(this.ctx||this.broken)return this.ctx;if(typeof document>"u")return;let C=document.createElement("canvas");C.width=64,C.height=64;try{this.ctx=this.setup(C)}catch(e){console.warn(e),this.ctx=void 0}if(!this.ctx){this.broken=!0;return}return C.addEventListener("webglcontextlost",e=>{e.preventDefault(),this.ctx=void 0}),C.addEventListener("webglcontextrestored",()=>{try{this.ctx=this.setup(C)}catch{this.ctx=void 0}if(this.ctx)for(let e of this.listeners)e()}),this.ctx}draw(C,e,t,r,o,a,H=!0){let V=this.context();if(!V)return!1;let{gl:n,canvas:L,u:s}=V;if(n.isContextLost())return!1;let l=Math.max(1,Math.round(t.w*r)),d=Math.max(1,Math.round(t.h*r));return(L.width<l||L.height<d)&&(L.width=Math.max(L.width,l),L.height=Math.max(L.height,d)),n.viewport(0,0,l,d),n.uniform2f(s.uOrigin,t.x,t.y),n.uniform2f(s.uStep,t.w/l,t.h/d),n.uniform1f(s.uH,d),n.uniform3fv(s.uEye,C.eye),n.uniform3fv(s.uRight,C.right),n.uniform3fv(s.uUp,C.up),n.uniform3fv(s.uBack,C.back),n.uniform1f(s.uFocal,C.focal),n.uniform1f(s.uScale,C.scale),n.uniform2f(s.uCenter,C.cx,C.cy),e(n,s),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.drawArrays(n.TRIANGLES,0,3),o.save(),o.imageSmoothingEnabled=!0,o.imageSmoothingQuality="high",H&&o.clearRect(a.x,a.y,a.w,a.h),o.drawImage(L,0,L.height-d,l,d,a.x,a.y,a.w,a.h),o.restore(),!0}};var I2=AH,z2=X7,t9=(i,C)=>i.reduceRight((e,t,r)=>r===i.length-1?M(t):`(${M(t)} + ${C} * ${e})`,""),Yt=(i,C)=>t9(i.slice(1).map((e,t)=>e*(t+1)),C),bH=I2.w.map((i,C)=>i*100**C),ul=()=>`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
${B0}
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
  return ${t9(bH,"t")};
}
float halfWd(float y) {
  float t = y * 0.01;
  return (${Yt(bH,"t")}) * 0.01;
}
/** Distance to the faceplate's outline seen from the front (negative inside). */
float outline2(vec2 p) {
  float ax = abs(p.x);
  float w = halfW(p.y);
  float dw = halfWd(p.y);
  float ds = (ax - w) / sqrt(1.0 + dw * dw);
  float dt = (p.y - (${M(J7)} - ${M(I2.ct)} * p.x * p.x)) / sqrt(1.0 + ${M(4*I2.ct*I2.ct)} * p.x * p.x);
  float q = sqrt(p.x * p.x + ${M(I2.e*I2.e)});
  float yb = ${M(-J7)} + ${M(I2.cb1)} * (q - ${M(I2.e)}) + ${M(I2.cb2)} * p.x * p.x;
  float sb = ${M(I2.cb1)} * p.x / q + ${M(2*I2.cb2)} * p.x;
  float db = (yb - p.y) / sqrt(1.0 + sb * sb);
  return rinter(rinter(ds, dt, ${M(I2.rt)}), db, ${M(I2.rb)});
}
float creaseX(float y) {
  float s = y - ${M(w5.y0)};
  return ${M(w5.x0)} + ${M(w5.slope/2)} * (s + sqrt(s * s + ${M(w5.soft*w5.soft)}));
}
/**
 * The front surface: (z, dz/dx, dz/dy). Down the middle it follows the side
 * view; across, it is flat and rolls back toward the edges (u\u2074) to where the
 * faceplate meets the body; right of the crease it turns back sooner.
 */
vec3 front(vec2 p) {
  float t = p.y * 0.01;
  float zc = ${t9(F0,"t")};
  float dzc = (${Yt(F0,"t")}) * 0.01;
  float zb = ${t9(N6,"t")};
  float dzb = (${Yt(N6,"t")}) * 0.01;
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
    float fa = gc + (1.0 - gc) * (${M(w5.fold)} * s + ${M(1-w5.fold)} * s * s);
    float dfa = (1.0 - gc) * (${M(w5.fold)} + ${M(2*(1-w5.fold))} * s) / (w - xc);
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
  float zb = ${t9(N6,"t")};
  float dBk = (zb - ${M(W6.t)} - p.z) * 0.95;
  return max(rinter(dO, dF, ${M(W6.rim)}), dBk);
}

/** The dock's egg-shaped opening in its (z, y) plane, grown by grow mm. */
float dockEgg(vec2 zy, float grow) {
  float dy = zy.y - ${M($5.y)};
  float rz = ${M($5.rz)} * (1.0 - ${M($5.egg)} * clamp(dy / ${M($5.ry)}, -1.0, 1.0)) + grow;
  return sdEll(vec2(zy.x - ${M($5.z)}, dy), vec2(rz, ${M($5.ry)} + grow));
}
// ---- the body --------------------------------------------------------------------------------------
float mapBody(vec3 p, vec3 fr) {
  float n = sqrt(1.0 + fr.y * fr.y + fr.z * fr.z);
  float dF = (p.z - (fr.x - ${M(W6.t-.6)})) / n;
  float dO = max(outline2(p.xy) + ${M(z2.inset)}, abs(p.x) - ${M(z2.halfW)});
  float dBot = (${M(z2.bot0)} + ${M(z2.botK)} * p.z - p.y) / ${M(Math.hypot(1,z2.botK))};
  float d = max(max(dO, dF), max(-p.z, dBot));
  // the scooped top: outside the ellipse round the cable's saddle
  d = rinter(d, -sdEll(vec2(p.z, p.y - ${M(z2.sy)}), vec2(${M(z2.sa)}, ${M(z2.sb)})), 4.0);
  // the dock: an egg-shaped tunnel into the right side, wider below its middle
  float dock = max(dockEgg(p.zy, 0.0), ${M(z2.halfW-$5.depth)} - p.x);
  return smax(d, -dock, 3.0);
}

// ---- the handle (docked) and the J1772 adapter ------------------------------------------------------
const vec3 H_P0 = ${o2(H1.p0)};
const vec3 H_T = ${o2(H1.t)};
const vec3 H_N = ${o2(H1.n)};
const vec3 H_B = ${o2(H1.b)};
const vec3 H_PJ = ${o2(H1.bend.p)};
const vec3 H_PS = ${o2(H1.seam.p)};
const vec3 H_TS = ${o2(H1.seam.t)};
const vec3 H_NS = ${o2(H1.seam.n)};
/**
 * Where p is along the handle (see model.ts): (s, up, across). s is the distance along the centre
 * line from where it leaves the side of the unit (negative inside the dock); up is toward the top,
 * the outside of the bend. Exact along each piece: straight from the nose to the bend, the bend
 * (an arc), and the boot.
 */
vec3 handleAt(vec3 p) {
  float across = dot(p - H_P0, H_B);
  vec3 q = p - H_PS;
  if (dot(q, H_TS) > 0.0) return vec3(${M(H1.body)} + dot(q, H_TS), -dot(q, H_NS), across);
  q = p - H_PJ;
  if (dot(q, H_T) > 0.0) {
    float qt = dot(q, H_T);
    float qn = dot(q, H_N) - ${M(1/H1.k)};
    return vec3(${M(H1.bendAt)} + atan(qt, -qn) * ${M(1/H1.k)}, length(vec2(qt, qn)) - ${M(1/H1.k)}, across);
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
  float r = ${M(H1.r0)} + ${M((H1.r1-H1.r0)/H1.body)} * clamp(s, 0.0, ${M(H1.body)});
  float u = clamp((s - ${M(H1.body)}) / ${M(H1.shoulder)}, 0.0, 1.0);
  r *= 1.0 - ${M(1-H1.shoulderIn)} * (1.0 - cos(u * 1.5708));
  float v = clamp((s - ${M(H1.body+H1.shoulder)}) / ${M(H1.boot)}, 0.0, 1.0);
  float e = ((-1.1 * v + 1.5) * v + 0.6) * v;
  r = mix(r, ${M(H1.bootEnd)}, e);
  return vec2(r, r * mix(0.95, 1.0, v));
}
/** The glossy panel along the top, in (s, distance across the surface from the top's middle line): negative inside. */
float handlePanel(float s, float w) {
  return sdBox2(vec2(s - ${M((H1.body-7-12)/2)}, w), vec2(${M((H1.body-7+12)/2-9)}, 3.5)) - 9.0;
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
  return max(rinter(d, h.x - ${M(H1.end)}, 0.8), -70.0 - h.x);
}
/**
 * The J1772 adapter, latched in the dock (Tesla's renders and studio photos): it fills the
 * egg-shaped tunnel, its back face set 7 mm into the opening (the hairline round it is drawn in its
 * shading), with its release button near the top. With the handle docked, the handle's nose goes in
 * through a collar standing a little proud of that face; with the handle out, the face shows the
 * NACS socket.
 */
float sdAdapterBody(vec3 p) {
  vec2 q = vec2(dockEgg(p.zy, 0.0), abs(p.x - ${M((z2.halfW-7+z2.halfW-$5.depth)/2)}) - ${M(($5.depth-7)/2)});
  return min(max(q.x, q.y), 0.0) + length(max(q + 2.0, 0.0)) - 2.0;
}
float sdAdapterButton(vec3 p) {
  return sdBox(p - vec3(${M(z2.halfW-6.6)}, ${M(Gt.y)}, ${M(Gt.z)}), vec3(0.4, 5.0, 10.0)) - 2.2;
}
float sdCollar(vec3 p, vec3 h) {
  float d = sdEll(h.yz, vec2(${M(H1.r0+2)}, ${M(H1.r0*.95+2)}));
  return max(rinter(d, p.x - ${M(z2.halfW-3.5)}, 1.0), -40.0 - h.x);
}
vec2 mapAdapter(vec3 p) {
  vec2 res = vec2(sdAdapterBody(p), M_ADAPTER);
  return opU(res, vec2(sdAdapterButton(p), M_BUTTON));
}
vec2 mapHandle(vec3 p) {
  vec3 h = handleAt(p);
  vec2 res = vec2(sdHandle(h), h.x > ${M(H1.body+H1.shoulder)} ? M_RELIEF : M_HANDLE);
  return opU(res, vec2(sdCollar(p, h), M_ADAPTER));
}

// ---- the cable --------------------------------------------------------------------------------------
${jt.map((i,C)=>d4(`cableW${C}`,i,Ut)).join(`
`)}
${Qt.map((i,C)=>d4(`cableP${C}`,i,Ut)).join(`
`)}

float mapCable(vec3 p) {
  float d = 1e5;
  if (uPlugged > 0.5) {
${Qt.map((i,C)=>`    if (cableP${C}Box(p) < d) d = min(d, cableP${C}(p));`).join(`
`)}
  } else {
${jt.map((i,C)=>`    if (cableW${C}Box(p) < d) d = min(d, cableW${C}(p));`).join(`
`)}
  }
  return d;
}

vec2 mapObj(vec3 p) {
  vec2 res = vec2(1e5, 0.0);
  float bb = sdBox(p - vec3(0.0, 0.0, 76.0), vec3(82.0, ${M(J7+3)}, 78.0));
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
  const float HW = ${M(n5.w/2)};
  const float HH = ${M(n5.h/2)};
  const float S = ${M(n5.stroke/2)};
  p.y -= ${M(n5.y)};
  float d = 1e5;
  vec2 q;
  // T: a top bar and a stem
  q = p - vec2(${M(n5.x[0])}, 0.0);
  d = min(d, sdBox2(q - vec2(0.0, HH - S), vec2(HW, S)));
  d = min(d, sdBox2(q - vec2(0.0, -S), vec2(S * 0.75, HH - S)));
  // E: three bars
  q = p - vec2(${M(n5.x[1])}, 0.0);
  d = min(d, sdBox2(q - vec2(0.0, HH - S), vec2(HW, S)));
  d = min(d, sdBox2(q, vec2(HW, S)));
  d = min(d, sdBox2(q + vec2(0.0, HH - S), vec2(HW, S)));
  // S: top bar, left drop, middle bar, right drop, bottom bar
  q = p - vec2(${M(n5.x[2])}, 0.0);
  d = min(d, sdBox2(q - vec2(0.0, HH - S), vec2(HW, S)));
  d = min(d, sdBox2(q - vec2(-HW + S, HH * 0.5), vec2(S, HH * 0.5)));
  d = min(d, sdBox2(q, vec2(HW, S)));
  d = min(d, sdBox2(q - vec2(HW - S, -HH * 0.5), vec2(S, HH * 0.5)));
  d = min(d, sdBox2(q + vec2(0.0, HH - S), vec2(HW, S)));
  // L: a stem and a foot
  q = p - vec2(${M(n5.x[3])}, 0.0);
  d = min(d, sdBox2(q - vec2(-HW + S, 0.0), vec2(S, HH)));
  d = min(d, sdBox2(q + vec2(0.0, HH - S), vec2(HW, S)));
  // A: a top bar over an arch (crossbar and two legs)
  q = p - vec2(${M(n5.x[4])}, 0.0);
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
      float slot = sdBox2(p.xy - vec2(${M(k5.x)}, ${M((k5.top+k5.bottom)/2)}), vec2(${M(k5.w/2)}, ${M((k5.top-k5.bottom)/2)})) - 0.4;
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
      float word = sdWordmark(vec2((h.x - 44.0) * 2.0, w * 2.0 + ${M(n5.y)})) * 0.5;
      float ink2 = (1.0 - smoothstep(-aa, aa, word)) * inP;
      mt.alb = mix(mt.alb, vec3(0.42, 0.43, 0.44), ink2);
      mt.rough = mix(mt.rough, 0.4, ink2);
      // a fine groove along each side, low down
      float groove = (1.0 - smoothstep(0.2, 0.2 + aa, abs(abs(a.x) - 1.95) * r.x)) * step(6.0, h.x) * (1.0 - step(${M(H1.body-10)}, h.x));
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
    float cs = 1.0 - smoothstep(0.2, 0.5 + aa, abs(h.x - ${M(H1.body+H1.shoulder)}));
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
        vec2 s = vec2(p.z - ${M(Wt.z)}, p.y - ${M(Wt.y)});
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
  float tF = rd.y < 0.0 ? (${M(Kt)} - ro.y) / rd.y : 1e9;
  float tW = rd.z < 0.0 ? (${M(qt)} - ro.z) / rd.z : 1e9;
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
  float corner = isFloor ? p.z - ${M(qt)} : p.y - ${M(Kt)};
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
`,Xt=new O5("tesla",ul,["uDark","uLayer","uPlugged","uBare","uFace","uFaceMetal"]),G6=()=>Xt.available(),yH=i=>Xt.onRestore(i);function Jt(i,C,e,t,r,o,a,H=!0){return Xt.draw(i,(V,n)=>{V.uniform1f(n.uDark,C.dark?1:0),V.uniform1f(n.uLayer,e==="backdrop"?0:e==="objects"?1:2),V.uniform1f(n.uPlugged,C.plugged?1:0),V.uniform1f(n.uBare,C.bare?1:0);let L=Nt[C.faceplate??"white"];V.uniform3fv(n.uFace,L.rgb),V.uniform1f(n.uFaceMetal,L.metal)},t,r,o,a,H)}var er=i=>i.getContext("2d"),U6=class{constructor(C){this.root=C;this.keys={back:"",obj:""};this.slow=!1}reset(){this.keys={back:"",obj:""}}canvases(){let C=this.root.querySelector("canvas.wc-back"),e=this.root.querySelector("canvas.wc-obj");return C&&e?[C,e]:void 0}density(C){let e=C.clientWidth;if(!e)return 0;let t=typeof window<"u"?Math.min(2.5,window.devicePixelRatio||1):1;return Math.max(.5,Math.min(3,e*t/b2[0]))}crossFade(C,e){let t=this.root.querySelector("canvas.wc-prev"),r=t&&er(t);!t||!r||(t.width=e.width,t.height=e.height,r.drawImage(C,0,0),r.drawImage(e,0,0),t.style.transition="none",t.style.opacity="1",t.offsetWidth,t.style.transition="opacity 0.7s ease",t.style.opacity="0")}paint(C,e,t=!1){if(!G6())return!1;let r=this.canvases();if(!r)return!0;let[o,a]=r,H=this.density(a);if(!H)return!0;let V=Math.round(b2[0]*H),n=Math.round(b2[1]*H);(a.width!==V||a.height!==n)&&(a.width=o.width=V,a.height=o.height=n,this.reset());let L=e==="final",s=C.plugged?1:0;t&&this.pose!==void 0&&s!==this.pose&&this.keys.obj&&this.crossFade(o,a),this.pose=s;let l=`${V}|${C.dark}|${s}|${e}`;if(l!==this.keys.back){let p=er(o);if(!p)return!0;let c=H*(L?.6:.4);Jt(e9,C,"backdrop",{x:0,y:0,w:b2[0],h:b2[1]},c,p,{x:0,y:0,w:V,h:n}),this.keys.back=l}let d=`${V}|${C.dark}|${s}|${C.faceplate??"white"}|${e}`;if(d!==this.keys.obj){let p=er(a);if(!p)return!0;let c=L&&!this.slow?Math.min(2,Math.sqrt(24e5/(V*n))):Math.min(1,1.6/H),f=performance.now();Jt(e9,C,"objects",{x:0,y:0,w:b2[0],h:b2[1]},H*c,p,{x:0,y:0,w:V,h:n}),L&&performance.now()-f>400&&(this.slow=!0),this.keys.obj=d}return!0}};var Al="1734412-52-F",hl=(i="tesla_wall_connector")=>({status:`sensor.${i}_status`,connected:`binary_sensor.${i}_vehicle_connected`,contactor:`binary_sensor.${i}_contactor_closed`,power:`sensor.${i}_total_power`,session:`sensor.${i}_session_energy`,lifetime:`sensor.${i}_energy`,current:`sensor.${i}_vehicle_current`,gridV:`sensor.${i}_grid_voltage`,gridHz:`sensor.${i}_grid_frequency`,handleT:`sensor.${i}_handle_temperature`,pcbT:`sensor.${i}_pcb_temperature`,mcuT:`sensor.${i}_mcu_temperature`,ia:`sensor.${i}_phase_a_current`,ib:`sensor.${i}_phase_b_current`,ic:`sensor.${i}_phase_c_current`,va:`sensor.${i}_phase_a_voltage`,vb:`sensor.${i}_phase_b_voltage`,vc:`sensor.${i}_phase_c_voltage`,rssi:`sensor.${i}_wifi_rssi`}),fl=["booting","not_connected","connected","ready","negotiating","error","charging_finished","waiting_car","charging_reduced","charging"];function SH(i={}){let C=hl(),e=h=>`Tesla Wall Connector ${h}`,t={entity_category:"diagnostic"},r={state_class:"measurement"},o=(h,u,A,y,Z,_=!0)=>({entity_id:h,state:y,attributes:{friendly_name:e(A),...Z},reg:{translation_key:u,..._?t:{}}}),a={device_class:"temperature",unit_of_measurement:"\xB0F",...r},H={device_class:"current",unit_of_measurement:"A",...r},V={device_class:"voltage",unit_of_measurement:"V",...r},n=[o(C.status,"status","Status","not_connected",{device_class:"enum",options:fl},!1),{entity_id:C.connected,state:"off",attributes:{friendly_name:e("Vehicle connected"),device_class:"plug"},reg:{translation_key:"vehicle_connected",...t}},{entity_id:C.contactor,state:"off",attributes:{friendly_name:e("Contactor closed"),device_class:"battery_charging"},reg:{translation_key:"contactor_closed",...t}},o(C.power,"total_power_w","Total power","0.0",{device_class:"power",unit_of_measurement:"kW",...r},!1),o(C.session,"session_energy_wh","Session energy","18.62",{device_class:"energy",unit_of_measurement:"kWh",state_class:"total_increasing"},!1),o(C.lifetime,"energy_kwh","Lifetime energy","6417.85",{device_class:"energy",unit_of_measurement:"kWh",state_class:"total_increasing"},!1),o(C.current,"vehicle_current_a","Vehicle current","0.0",H),o(C.gridV,"grid_v","Grid voltage","242.1",V),o(C.gridHz,"grid_hz","Grid frequency","59.996",{device_class:"frequency",unit_of_measurement:"Hz",...r}),o(C.handleT,"handle_temp_c","Handle temperature","64.9",a),o(C.pcbT,"pcba_temp_c","PCB temperature","78.3",a),o(C.mcuT,"mcu_temp_c","MCU temperature","86.5",a),o(C.ia,"current_a_a","Phase A current","0.0",H),o(C.ib,"current_b_a","Phase B current","0.0",H),o(C.ic,"current_c_a","Phase C current","0.0",H),o(C.va,"voltage_a_v","Phase A voltage","121.2",V),o(C.vb,"voltage_b_v","Phase B voltage","120.9",V),o(C.vc,"voltage_c_v","Phase C voltage","0.0",V),o(C.rssi,"wifi_rssi","Wi-Fi RSSI","-58",{device_class:"signal_strength",unit_of_measurement:"dBm",...r})],L=[{dur:26,status:"not_connected",plugged:!1,amps:0},{dur:3,status:"connected",plugged:!0,amps:0},{dur:3,status:"negotiating",plugged:!0,amps:0},{dur:40,status:"charging",plugged:!0,amps:48},{dur:14,status:"charging_reduced",plugged:!0,amps:24},{dur:22,status:"charging_finished",plugged:!0,amps:0}],s=0,l=L[0].dur,d=0,p=18.62,c=6417.85,f=64.9,v=78.3,m=(h,u)=>{h.set(C.status,u.status),h.set(C.connected,u.plugged?"on":"off"),u.status==="connected"&&(p=0,h.set(C.session,"0.00"))};return{platform:"tesla_wall_connector",device:Y("demo_tesla_wall_connector","Tesla","Wall Connector","Tesla Wall Connector",{model_id:i.partNumber??Al,serial_number:"PGT23000000001",sw_version:"26.34.0",area_id:"garage"}),entities:n,tick(h,u){if(!i.simulate)return;l-=u,l<=0&&(s=(s+1)%L.length,l=L[s].dur,m(h,L[s]));let A=L[s];d+=Math.max(-8*u,Math.min(8*u,A.amps-d)),A.amps===0&&d<.4&&(d=0);let y=d>.05;h.set(C.contactor,y?"on":"off");let Z=241.6+Math.sin(h.time/7)*.6-d*.035,_=Z*d/1e3;h.set(C.current,d.toFixed(1)),h.set(C.ia,d.toFixed(1)),h.set(C.ib,d.toFixed(1)),h.set(C.gridV,Z.toFixed(1)),h.set(C.va,(Z/2+.2).toFixed(1)),h.set(C.vb,(Z/2-.2).toFixed(1)),h.set(C.power,_.toFixed(2));let S=_*u*60/3600;p+=S,c+=S,y&&(h.set(C.session,p.toFixed(2)),h.set(C.lifetime,c.toFixed(2)));let $=64.9+(d/48)**2*41;f+=($-f)*Math.min(1,u/18);let R=78.3+(d/48)**2*30;v+=(R-v)*Math.min(1,u/25),h.set(C.handleT,f.toFixed(1)),h.set(C.pcbT,v.toFixed(1)),h.set(C.mcuT,(v+8.2).toFixed(1))}}}var vl={booting:"booting",not_connected:"idle",connected:"connecting",ready:"plugged",negotiating:"connecting",error:"fault",charging_finished:"complete",waiting_car:"waiting",charging_reduced:"reduced",charging:"charging"},xl={booting:"Booting",charging:"Charging",charging_finished:"Charging finished",charging_reduced:"Charging (reduced)",connected:"Vehicle connected",error:"Error",negotiating:"Negotiating connection",not_connected:"Vehicle not connected",ready:"Ready to charge",waiting_car:"Waiting for car"},ZH=["tesla_wall_connector"],q6=["handle_temp","pcb_temp","mcu_temp"],E0={handle_temp:{hot:78,clear:58,name:"handle"},pcb_temp:{hot:100,clear:80,name:"PCB"},mcu_temp:{hot:85,clear:65,name:"MCU"}};function gl(i){return i>=-60?{word:"strong",icon:GC,weak:!1}:i>=-70?{word:"good",icon:WC,weak:!1}:i>=-80?{word:"fair",icon:NC,weak:!1}:{word:"weak",icon:IC,weak:!0}}var _H=i=>i.charAt(0).toUpperCase()+i.slice(1);function wH(i){return/tesla/.test(i.manufacturer)||/wall connector/.test(`${i.model} ${i.name}`)||/^\d{7}-\d{2}-[a-z0-9]$/.test(i.modelId||i.model)}var r9=class extends M1{constructor(){super(...arguments);this.primaryRole="status";this.viewBox=b2;this.defaultName="Tesla Universal Wall Connector";this.roleSpecs={status:{domains:["sensor"],keys:["status"],deviceClasses:["enum"],patterns:[/_status$/],filter:e=>!/code/.test(e.objectId)},connected:{domains:["binary_sensor"],keys:["vehicle_connected"],deviceClasses:["plug"],patterns:[/vehicle_connected$/]},contactor:{domains:["binary_sensor"],keys:["contactor_closed"],deviceClasses:["battery_charging"],patterns:[/contactor_closed$/]},power:{domains:["sensor"],keys:["total_power_w"],deviceClasses:["power"],units:["W","kW"],patterns:[/total_power$/,/_power$/]},session:{domains:["sensor"],keys:["session_energy_wh"],deviceClasses:["energy"],patterns:[/session_energy$/]},lifetime:{domains:["sensor"],keys:["energy_kwh"],deviceClasses:["energy"],patterns:[/_energy$/,/lifetime_energy$/],filter:e=>!/session/.test(e.objectId)},current:{domains:["sensor"],keys:["vehicle_current_a"],deviceClasses:["current"],units:["A"],patterns:[/vehicle_current$/]},grid_v:{domains:["sensor"],keys:["grid_v"],deviceClasses:["voltage"],units:["V"],patterns:[/grid_voltage$/]},grid_hz:{domains:["sensor"],keys:["grid_hz"],deviceClasses:["frequency"],patterns:[/grid_frequency$/]},handle_temp:{domains:["sensor"],keys:["handle_temp_c"],deviceClasses:["temperature"],patterns:[/handle_temperature$/]},pcb_temp:{domains:["sensor"],keys:["pcba_temp_c"],deviceClasses:["temperature"],patterns:[/pcb_temperature$/]},mcu_temp:{domains:["sensor"],keys:["mcu_temp_c"],deviceClasses:["temperature"],patterns:[/mcu_temperature$/]},rssi:{domains:["sensor"],keys:["wifi_rssi"],deviceClasses:["signal_strength"],patterns:[/wifi_rssi$/]}}}static getConfigElement(){return document.createElement("tesla-wall-connector-card-editor")}static getStubConfig(e){return w1(e,ZH,wH)}getCardSize(){return 7}demoFixture(){return SH({simulate:!0})}hasPower(){return!1}isOn(){let e=this.mode();return e==="charging"||e==="reduced"}defaultDevice(e){return j1(e,ZH,wH)[0]}disconnectedCallback(){super.disconnectedCallback(),this.unRestore?.(),this.unRestore=void 0,this.ro?.disconnect(),this.ro=void 0,this.stage=void 0}mode(){let e=this.ent("status");if(!e||e.state==="unavailable")return"offline";let t=vl[e.state];return t||(this.st("contactor")==="on"?"charging":this.st("connected")==="on"?"plugged":"idle")}plugged(){return this.st("connected")==="on"?!0:this.st("connected")==="off"?!1:["connecting","plugged","waiting","charging","reduced","complete"].includes(this.mode())}kw(){let e=this.num("power");if(e!==void 0)return this.ent("power")?.attributes.unit_of_measurement==="W"?e/1e3:e}kwh(e){let t=this.num(e);if(t===void 0)return;let r=this.ent(e)?.attributes.unit_of_measurement;return r==="Wh"?t/1e3:r==="MWh"?t*1e3:t}tempUnit(e){return this.ent(e)?.attributes.unit_of_measurement??"\xB0C"}toC(e,t){return/F/.test(t)?(e-32)*5/9:t==="K"?e-273.15:e}fromC(e,t){return/F/.test(t)?e*9/5+32:t==="K"?e+273.15:e}readings(){let e=[];for(let t of q6){let r=this.num(t);if(r===void 0)continue;let o=this.toC(r,this.tempUnit(t)),{hot:a,clear:H}=E0[t];e.push({role:t,heat:o>=a?"hot":o>=H?"warm":"cool",margin:a-o})}return e.sort((t,r)=>t.margin-r.margin)}tempText(e){return`${this.fmt(this.num(e),0)} ${this.tempUnit(e)}`}clearText(e){let t=this.tempUnit(e);return`${this.fmt(this.fromC(E0[e].clear,t),0)} ${t}`}light(){switch(this.mode()){case"offline":return"off";case"booting":return"startup";case"idle":return"standby";case"connecting":return"connecting";case"charging":case"reduced":return"charging";case"fault":return"fault";default:return"waiting"}}statusText(){let e=this.ent("status");if(!e)return"Not found";let t=this.mode();if(t==="offline")return"Offline";let r=this.h?.formatEntityState?.(e),o=r&&r!==e.state?r:xl[e.state]??e.state;if(t==="charging"||t==="reduced"){let a=this.kw();return a!==void 0?`${o} \xB7 ${this.fmt(a,1)} kW`:o}return o}alerts(){let e=[];switch(this.mode()){case"offline":e.push({icon:h5,tone:"warn",text:"Home Assistant can't reach the Wall Connector over Wi-Fi. It still charges on its own."});break;case"fault":{let t="Fault: charging has stopped. The light bar on the unit says why: solid red is an internal fault (turn the breaker off for 5 s); red blinks count the fault: 1 ground fault, 2 poor ground, 3 too hot, 6 overvoltage, 7 car overcurrent.",r=this.readings()[0];if(r&&r.heat!=="cool"){let{name:o}=E0[r.role];t+=r.heat==="hot"?` The ${o} is at ${this.tempText(r.role)}, so it's most likely 3 blinks, too hot. It starts again once the ${o} is below ${this.clearText(r.role)}.`:` The ${o} is still warm (${this.tempText(r.role)}), so it may be 3 blinks, too hot. If so, it starts again once the ${o} is below ${this.clearText(r.role)}.`}e.push({icon:p1,tone:"error",text:t});break}case"reduced":{let t=this.readings(),r=t[0],o;if(!r)o="Charging at reduced current: the Wall Connector is holding the current down, for example because it or the handle is hot, or it is sharing the circuit with another Wall Connector.";else if(r.heat==="hot"){let{name:H}=E0[r.role];o=`Charging at reduced current because it's hot: the ${H} is at ${this.tempText(r.role)}. It holds the current down until the ${H} is below ${this.clearText(r.role)}, then goes back to full.`}else if(r.heat==="warm"){let{name:H}=E0[r.role];o=`Charging at reduced current, probably from heat: the ${H} is at ${this.tempText(r.role)}. After cutting back for heat, it waits for the ${H} to cool below ${this.clearText(r.role)}.`}else o=`Charging at reduced current, but not from heat (${q6.filter(V=>t.some(n=>n.role===V)).map(V=>`${E0[V].name} ${this.tempText(V)}`).join(", ")}). It is more likely sharing the circuit with another Wall Connector.`;let a=r?.heat==="hot";e.push({icon:a?p1:Q1,tone:a?"warn":"info",text:o});break}case"waiting":e.push({icon:Q1,tone:"info",text:"Plugged in, but the car isn't asking for power, for example while it waits for a scheduled charge."});break;case"booting":e.push({icon:Q1,tone:"info",text:"Starting up: every LED lights for a few seconds, then the green ones show the size of its breaker."});break}return e}stats(){let e=[],t=this.kw(),r=this.num("current");if(this.ent("power")&&e.push({key:"power",label:"Power",icon:X0,value:this.fmt(t,t!==void 0&&t<10?2:1),unit:"kW",sub:r!==void 0?`${this.fmt(r,0)} A`:void 0,entity:this.eid("power")}),this.ent("session")&&e.push({key:"session",label:"Session",icon:q5,value:this.fmt(this.kwh("session"),1),unit:"kWh",sub:this.plugged()?"since plugged in":"last session",entity:this.eid("session")}),this.ent("lifetime")){let H=this.kwh("lifetime"),V=H!==void 0&&H>=1e4;e.push({key:"lifetime",label:"Lifetime",icon:fC,value:this.fmt(V?H/1e3:H,V?1:0),unit:V?"MWh":"kWh",entity:this.eid("lifetime")})}let o=this.readings()[0],a=o&&o.heat!=="cool"?o.role:q6.find(H=>this.ent(H));if(a){let H=q6.filter(V=>V!==a&&this.num(V)!==void 0);e.push({key:"temperature",label:_H(E0[a].name),icon:h2,value:this.fmt(this.num(a),0),unit:this.tempUnit(a),sub:H.length?H.map(V=>`${_H(E0[V].name)} ${this.fmt(this.num(V),0)}\xB0`).join(" \xB7 "):void 0,tone:o?.role===a?o.heat==="hot"?"error":o.heat==="warm"?"warn":void 0:void 0,entity:this.eid(a)})}if(this.ent("grid_v")||this.ent("grid_hz")){let H=this.num("grid_v"),V=this.num("grid_hz"),n=H!==void 0||V===void 0?!!this.ent("grid_v"):!1;e.push({key:"grid",label:"Grid",icon:r7,value:n?this.fmt(H,0):this.fmt(V,2),unit:n?"V":"Hz",sub:n&&V!==void 0?`${this.fmt(V,2)} Hz`:void 0,entity:this.eid(n?"grid_v":"grid_hz")})}if(this.ent("rssi")){let H=this.num("rssi"),V=H!==void 0?gl(H):void 0;e.push({key:"wifi",label:"Wi-Fi",icon:V?.icon??h5,value:this.fmt(H,0),unit:this.ent("rssi")?.attributes.unit_of_measurement??"dBm",sub:V?.word,tone:V?.weak?"warn":void 0,entity:this.eid("rssi")})}return e}view(){return{light:this.light(),dark:this.dark}}renderStage(){return xH(this.view(),this.uid,G6())}renderOverlay(){if(!this.ent("status"))return b;let e=this.mode(),t=this.kw(),r=this.num("current"),o=this.kwh("session"),a=(s,l)=>s!==void 0?`${this.fmt(s,1)} kWh ${l}`:void 0,H,V="",n=this.statusText(),L;switch(e){case"charging":case"reduced":H=x`${this.fmt(t,1)}<span class="u">kW</span>`,n=e==="reduced"?"Charging \xB7 reduced":"Charging",L=[r!==void 0?`${this.fmt(r,0)} A`:"",o!==void 0?`${this.fmt(o,1)} kWh`:""].filter(Boolean).join(" \xB7 ")||void 0;break;case"complete":H="Charged",L=a(o,"added");break;case"plugged":case"waiting":case"connecting":H="Plugged in";break;case"fault":H="Fault",V="fault";break;case"booting":H="Starting";break;case"offline":H="Offline",V="dim",n="No reports";break;default:H="Standby",L=o!==void 0?`Last ${this.fmt(o,1)} kWh`:void 0}return x`<div class="hero left">
      <div class="big ${V}">${H}</div>
      <div class="cap">${n}</div>
      ${L?x`<div class="cap2">${L}</div>`:b}
    </div>`}paint(e){this.stage?.paint({plugged:this.plugged(),dark:this.dark,faceplate:fH(this._config?.faceplate)},e,this.animationsEnabled)}updated(e){if(super.updated(e),!this.stage){this.stage=new U6(this.renderRoot),this.unRestore=yH(()=>{this.stage?.reset(),this.paint("final")});let t=this.renderRoot.querySelector("canvas.wc-obj");t&&typeof ResizeObserver<"u"&&(this.ro=new ResizeObserver(()=>this.paint("final")),this.ro.observe(t))}this.paint("final")}};r9.styles=[u1,b1,G`${_1(gH)}`,G`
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
    `];var H2={x0:-528.5,x1:528.5,side:244},q={x0:-494,x1:468,halfW:203,top:127,front:{x:468,y:97,r:30},rear:{x:-494,y:108,r:19}},J1={x0:-458,x1:412,zi:207,zo:244,top:132,bot:118,r:3.5},l2={slotTop:118,slotBot:93,memberBot:61,zi:234,zo:244,x0:-458,x1:252,posts:[-244,-32],postHalf:8},X2={x0:-528.5,x1:-458,zi:204,zo:244,top:133,bot:54,r:9},J2={x:-492,y:100,rx:26,ry:23,cr:12,hole:3.2,proud:4},h4={x0:-522,x1:-508,top:89,bot:76,r:4},N2={x0:252,x1:528.5,bot:16,body:66,sideTop:118,wallX:503,wallTop:116},B1={x0:410,x1:528.5,zi:196,zo:247,top:174,bot:58,r:11},K6={x:428,z:236,r:3.2},X1={x0:438,x1:514,z0:205,z1:240,r:3},D0={x:469,y:118,r:15,len:17},c1={x0:214,x1:466,y0:70,y1:122,proud:12,grille:{x0:352,x1:446,y0:84,y1:108,pitch:4.2,r:.95}},n0={x0:254,x1:346,y:96,r:9,proud:5},s5={x0:362,x1:500,y0:24,y1:52,pitch:9,w:3.4},M5={x:-415,z:226,r:30,disc:10,stemR:7.5,top:61},Y1={pivot:[324,40],arm:180,armHalf:190,tubeR:10,wheelR:24,wheelW:20,wheelZ:214},S3=[M5.x,0],tr=15,$H=i=>Math.atan(Math.max(0,Math.min(25,i))/100);function kH(i,C){let e=Math.cos(C),t=Math.sin(C),r=i[0]-S3[0],o=i[1]-S3[1];return[S3[0]+r*e-o*t,S3[1]+r*t+o*e,i[2]]}function OH(i){let C=kH([Y1.pivot[0],Y1.pivot[1],0],i),e=Math.max(-Y1.arm,Math.min(Y1.arm,Y1.wheelR-C[1])),t=Math.asin(e/Y1.arm);return{hinge:[C[0],C[1]],wheel:[C[0]+Y1.arm*Math.cos(t),C[1]+Y1.arm*Math.sin(t)]}}var y2=[600,400],T5=Z1({target:[8,60,0],azimuth:0,elevation:56,distance:1/0,scale:.488,at:[303,255]}),C9=(i,C,e)=>D1(i,kH(C,e));function rr(i,C,e,t,r){let o=C9(i,C,r),a=C9(i,[C[0]+e[0],C[1]+e[1],C[2]+e[2]],r),H=C9(i,[C[0]+t[0],C[1]+t[1],C[2]+t[2]],r);return{o:[o[0],o[1]],u:[a[0]-o[0],a[1]-o[1]],v:[H[0]-o[0],H[1]-o[1]]}}var TH=(i,C)=>rr(i,[0,q.top,0],[1,0,0],[0,0,1],C),Cr=(i,C)=>rr(i,[X1.x0,B1.top,X1.z0],[1,0,0],[0,0,1],C),ir=(i,C)=>rr(i,[l2.x0,l2.slotBot,l2.zo+.2],[1,0,0],[0,-1,0],C),e5=2*(q.x1-q.x0)+Math.PI*(q.front.r+q.rear.r),Uh={desk:{w:2e3,h:2e3,cam:Z1({target:[0,90,0],azimuth:-49.98,elevation:14.26,distance:1857.5,scale:1.044,at:[1220.4,1647.6],roll:-3.76})}};var PH=["speed","time","distance","calories","steps"],f4=i=>i.toFixed(3),j6=i=>`matrix(${f4(i.u[0])} ${f4(i.u[1])} ${f4(i.v[0])} ${f4(i.v[1])} ${f4(i.o[0])} ${f4(i.o[1])})`,bl={w:X1.x1-X1.x0,h:X1.z1-X1.z0},i9={w:6.2,h:12.5,x:31,y:9},yl=27.5,RH={speed:"#7fc8ff",time:"#b79cff",distance:"#7fffd0",calories:"#ff8fb8",steps:"#ffd27f"};function FH(i,C,e){let t=V=>`${C}-${V}`,r=`0 0 ${y2[0]} ${y2[1]}`,o=i.digits??"",a=qC(o,i9.w,.3),H=i9.x-a/2;return x`<canvas class="vw-back"></canvas>
    <canvas class="vw-obj"></canvas>
    <canvas class="vw-belt"></canvas>
    <svg class="vw-top ${i.dark?"vw-dark":""}" viewBox=${r} preserveAspectRatio="xMidYMid meet" role="img"
      aria-label="VitalWalk Apollo 11 Vibe walking pad">
      <defs>
        <filter id=${t("led")} x="-30%" y="-60%" width="160%" height="220%">
          <feGaussianBlur stdDeviation="0.9" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      ${e?g`<g class="vw-console" transform=${j6(Cr(T5,i.tilt))}>
            ${i.digits!==void 0?g`<g class="vw-digits ${i.blink?"blink":""}">
                  ${X5(o,H,i9.y,i9.w,i9.h,{on:"#f4f8ff",off:"rgba(255,255,255,0.045)",weight:.2,slant:.06,glow:t("led")},.3)}
                </g>
                ${Object.keys(RH).map((V,n)=>{let L=V===i.item;return g`<circle cx=${(10+n*9.5).toFixed(1)} cy=${yl} r="1.5" fill=${RH[V]} opacity=${L?1:.12}
                    filter=${L?`url(#${t("led")})`:""} />`})}
                <g class="vw-link ${i.link?"on":""}" transform=${`translate(${bl.w-8} 9)`}>
                  <path d="M-1.6 -2.6 L1.6 0.6 L0 2.2 L0 -2.2 L1.6 -0.6 L-1.6 2.6" fill="none" stroke="#6fb6ff" stroke-width="0.7"
                    stroke-linejoin="round" stroke-linecap="round" />
                </g>`:g``}
          </g>
          <g class="vw-letters" transform=${j6(ir(T5,i.tilt))}>
            <text x="14" y="21.5" font-size="14.5" letter-spacing="0.6" textLength="148" lengthAdjust="spacingAndGlyphs"
              font-family="Futura, 'Century Gothic', 'Avenir Next', 'Segoe UI', Roboto, sans-serif" font-weight="400">Apollo 11 - Vibe</text>
          </g>`:g`<text x=${y2[0]/2} y=${y2[1]/2} text-anchor="middle" font-size="12" fill="currentColor" opacity="0.6">3D view needs WebGL</text>`}
    </svg>`}function BH(i,C){i.querySelector(".vw-console")?.setAttribute("transform",j6(Cr(T5,C))),i.querySelector(".vw-letters")?.setAttribute("transform",j6(ir(T5,C)))}var EH=`
  .vw-letters text { fill: #d9dbde; opacity: 0.82; }
  .vw-dark .vw-letters text { opacity: 0.7; }
  .vw-digits.blink { animation: vw-blink 1.2s steps(1, end) infinite; }
  .vw-link { opacity: 0.12; }
  .vw-link.on { opacity: 1; }
  @keyframes vw-blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.08; } }
`;var R5=(i,C)=>{let e=i.map((r,o)=>(r+C[o])/2),t=i.map((r,o)=>Math.abs(C[o]-r)/2);return`vec3(${e.map(M).join(", ")}), vec3(${t.map(M).join(", ")})`},Sl=()=>`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
${B0}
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

const vec2 PIVOT = vec2(${M(S3[0])}, ${M(S3[1])});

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
  float d2 = sdHull(q.xy, vec2(${M(q.rear.x)}, ${M(q.rear.y)}), ${M(q.rear.r)}, vec2(${M(q.front.x)}, ${M(q.front.y)}), ${M(q.front.r)});
  return extrude(d2, q.z, ${M(-q.halfW)}, ${M(q.halfW)}, 1.2);
}

/** Everything on one side (z \u2265 0; the other side is its mirror), in deck space with |z|. */
vec2 mapSide(vec3 a) {
  vec2 res = vec2(1e5, 0.0);
  // the foot rail: a flat-topped extrusion, its edges eased; an inner lip down beside the belt
  res = opU(res, vec2(rbox(a, ${R5([J1.x0,J1.bot,J1.zi],[J1.x1,J1.top,J1.zo])}, ${M(J1.r)}), M_RAIL));
  res = opU(res, vec2(rbox(a, ${R5([J1.x0,100,J1.zi-3],[J1.x1,J1.top-2,J1.zi+5])}, 1.5), M_FRAME));
  // the lower member, the posts between it and the rail
  res = opU(res, vec2(rbox(a, ${R5([l2.x0,l2.memberBot,l2.zi],[l2.x1,l2.slotBot,l2.zo])}, 2.0), M_FRAME));
${l2.posts.map(i=>`  res = opU(res, vec2(rbox(a, ${R5([i-l2.postHalf,l2.slotBot-2,l2.zi],[i+l2.postHalf,l2.slotTop+2,l2.zo-1.5])}, 1.5), M_FRAME));`).join(`
`)}
  // the rear corner block and its orange oval
  res = opU(res, vec2(rbox(a, ${R5([X2.x0,X2.bot,X2.zi],[X2.x1,X2.top,X2.zo])}, ${M(X2.r)}), M_FRAME));
  float ov = sdBox2(a.xy - vec2(${M(J2.x)}, ${M(J2.y)}), vec2(${M(J2.rx-J2.cr)}, ${M(J2.ry-J2.cr)})) - ${M(J2.cr)};
  float ovh = length(a.xy - vec2(${M(J2.x)}, ${M(J2.y)})) - ${M(J2.hole)};
  res = opU(res, vec2(max(extrude(ov, a.z, ${M(X2.zo-3)}, ${M(X2.zo+J2.proud)}, 2.2), -ovh), M_ORANGE));
  // the floor stabiliser: a rubber disc and a threaded stem
  vec2 fr = a.xz - vec2(${M(M5.x)}, ${M(M5.z)});
  float disc = extrude(length(fr) - ${M(M5.r)}, a.y, 0.0, ${M(M5.disc)}, 2.5);
  res = opU(res, vec2(disc, M_BLACK));
  float stem = max(length(fr) - ${M(M5.stemR)}, abs(a.y - ${M((M5.disc+M5.top)/2)}) - ${M((M5.top-M5.disc)/2)});
  res = opU(res, vec2(stem, M_STEEL));
  // the motor case's side wall, and the corner cap over it
  res = opU(res, vec2(rbox(a, ${R5([N2.x0,N2.bot,J1.zi],[N2.x1,N2.sideTop,H2.side])}, 6.0), M_CASE));
  res = opU(res, vec2(rbox(a, ${R5([B1.x0,B1.bot,B1.zi],[B1.x1,B1.top,B1.zo])}, ${M(B1.r)}), M_CAP));
  // the knob on the cap's outer face
  float kn = length(a.xy - vec2(${M(D0.x)}, ${M(D0.y)})) - ${M(D0.r)};
  res = opU(res, vec2(extrude(kn, a.z, ${M(B1.zo-2)}, ${M(B1.zo+D0.len)}, 4.5), M_BLACK));
  // the speaker bar, gently domed, and the wrench clipped into it
  float sp = sdSeg2(a.xy, vec2(${M(c1.x0+(c1.y1-c1.y0)/2)}, ${M((c1.y0+c1.y1)/2)}), vec2(${M(c1.x1-(c1.y1-c1.y0)/2)}, ${M((c1.y0+c1.y1)/2)})) - ${M((c1.y1-c1.y0)/2)};
  float dome = 2.0 * clamp(-sp / 14.0, 0.0, 1.0);
  res = opU(res, vec2(extrude(sp, a.z, ${M(H2.side-2)}, ${M(H2.side+c1.proud)} + dome, 3.5), M_ORANGE));
  float wr = sdSeg2(a.xy, vec2(${M(n0.x0+n0.r)}, ${M(n0.y)}), vec2(${M(n0.x1-n0.r)}, ${M(n0.y)})) - ${M(n0.r)};
  res = opU(res, vec2(extrude(wr, a.z, ${M(H2.side+c1.proud)}, ${M(H2.side+c1.proud+2+n0.proud)}, 2.6), M_WRENCH));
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
  float toSide = sdBox(a - vec3(0.0, 90.0, ${M((B1.zi-4+H2.side+D0.len+4)/2)}), vec3(${M(H2.x1+4)}, 90.0, ${M((H2.side+D0.len+4-B1.zi+4)/2)}));
  if (toSide < thr) res = opU(res, mapSide(a));
  else res.x = min(res.x, toSide);
  // the guard over the rear roller, between the rear blocks
  res = opU(res, vec2(rbox(q, ${R5([h4.x0,h4.bot,-X2.zi-2],[h4.x1,h4.top,X2.zi+2])}, ${M(h4.r)}), M_FRAME));
  // the motor case: its body under the front roller and the front wall ahead of it
  res = opU(res, vec2(rbox(q, ${R5([N2.x0,N2.bot,-H2.side],[N2.x1,N2.body,H2.side])}, 8.0), M_CASE));
  res = opU(res, vec2(rbox(q, ${R5([N2.wallX,N2.bot,-B1.zi-4],[N2.x1,N2.wallTop,B1.zi+4])}, 9.0), M_CASE));
  return res;
}

/** The lift bar, in the room: two arms from the hinge to the wheels, the cross tube and the wheels. */
vec2 mapLift(vec3 p) {
  float bb = sdBox(p - vec3((uHinge.x + uWheel.x) * 0.5, (uHinge.y + uWheel.y) * 0.5, 0.0), vec3(abs(uWheel.x - uHinge.x) * 0.5 + 40.0, abs(uWheel.y - uHinge.y) * 0.5 + 40.0, ${M(Y1.wheelZ+Y1.wheelW+6)}));
  if (bb > 170.0) return vec2(bb, 0.0);
  float az = abs(p.z);
  float arm = sdSeg(vec3(p.xy, az), vec3(uHinge, ${M(Y1.armHalf)}), vec3(uWheel, ${M(Y1.armHalf)})) - 8.0;
  float tube = max(length(p.xy - uWheel) - ${M(Y1.tubeR)}, az - ${M(Y1.wheelZ)});
  float wheel = extrude(length(p.xy - uWheel) - ${M(Y1.wheelR)}, az, ${M(Y1.wheelZ)}, ${M(Y1.wheelZ+Y1.wheelW)}, 4.0);
  return vec2(min(min(arm, tube), wheel), M_BLACK);
}

vec2 mapObjT(vec3 p, float thr) {
  vec3 q = toDeck(p);
  // Far from the deck, its bounding box's distance stands in; far enough that the floor's occlusion
  // and the soft shadows (which read distances, not just hits) never see the switch.
  float bb = sdBox(q - vec3(0.0, 95.0, 0.0), vec3(${M(H2.x1+8)}, 100.0, ${M(H2.side+D0.len+8)}));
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
    if (m == M_CASE && nq.z > 0.7 && abs(q.z) > ${M(H2.side-3)}) {
      // vents in the case's sides, under the speaker bar
      float vx = mod(q.x - ${M(s5.x0)}, ${M(s5.pitch)}) - ${M(s5.pitch/2)};
      float vent = max(sdBox2(vec2(vx, q.y - ${M((s5.y0+s5.y1)/2)}), vec2(${M(s5.w/2)}, ${M((s5.y1-s5.y0)/2)})) - 1.2, max(${M(s5.x0)} - q.x, q.x - ${M(s5.x1)}));
      float vi = inside(vent, aa);
      mt.alb = mix(mt.alb, vec3(0.006), vi);
      aoK *= 1.0 - 0.6 * vi;
    }
    if (m == M_CAP && nq.y > 0.8) {
      // on top: the round aperture, and on the right cap the display window, flush dark glass
      float ap = length(vec2(q.x - ${M(K6.x)}, abs(q.z) - ${M(K6.z)})) - ${M(K6.r)};
      float ai = inside(ap, aa);
      mt.alb = mix(mt.alb, vec3(0.004), ai);
      aoK *= 1.0 - 0.7 * ai;
      if (q.z > 0.0) {
        float dw = sdBox2(vec2(q.x - ${M((X1.x0+X1.x1)/2)}, q.z - ${M((X1.z0+X1.z1)/2)}), vec2(${M((X1.x1-X1.x0)/2-X1.r)}, ${M((X1.z1-X1.z0)/2-X1.r)})) - ${M(X1.r)};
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
    if (nq.z > 0.5 && abs(q.z) > ${M(H2.side+2)} && q.x > ${M(c1.x0)}) {
      // the speaker grille: rows of small holes, staggered
      vec2 g = vec2(q.x - ${M(c1.grille.x0)}, q.y - ${M(c1.grille.y0)});
      float row = floor(g.y / ${M(c1.grille.pitch*.866)} + 0.5);
      vec2 c = vec2(g.x + mod(row, 2.0) * ${M(c1.grille.pitch/2)}, g.y);
      vec2 cell = vec2(mod(c.x, ${M(c1.grille.pitch)}) - ${M(c1.grille.pitch/2)}, c.y - row * ${M(c1.grille.pitch*.866)});
      float hole = length(cell) - ${M(c1.grille.r)};
      float field = sdBox2(vec2(q.x - ${M((c1.grille.x0+c1.grille.x1)/2)}, q.y - ${M((c1.grille.y0+c1.grille.y1)/2)}), vec2(${M((c1.grille.x1-c1.grille.x0)/2)}, ${M((c1.grille.y1-c1.grille.y0)/2)}));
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
`,or=new O5("vitalwalk",Sl,["uDark","uLayer","uTilt","uHinge","uWheel"]),o9=()=>or.available(),DH=i=>or.onRestore(i);function ar(i,C,e,t,r,o,a,H=!0){let V=OH(C.tilt);return or.draw(i,(n,L)=>{n.uniform1f(L.uDark,C.dark?1:0),n.uniform1f(L.uLayer,e==="floor"?0:e==="objects"?1:2),n.uniform2f(L.uTilt,Math.cos(C.tilt),Math.sin(C.tilt)),n.uniform2f(L.uHinge,V.hinge[0],V.hinge[1]),n.uniform2f(L.uWheel,V.wheel[0],V.wheel[1])},t,r,o,a,H)}var H9=i=>i.getContext("2d");function IH(i){let C=i>>>0;return()=>{C=C+1831565813>>>0;let e=C;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var W2=256,a9=[0,5,14,28];function Zl(){let i=document.createElement("canvas");i.width=i.height=W2;let C=H9(i);if(!C)return[];let e=IH(11);for(let t=0;t<90;t++){let r=e()*W2,o=e()*W2,a=6+e()*10,H=.006+e()*.01;for(let[V,n]of[[0,0],[W2,0],[-W2,0],[0,W2],[0,-W2]]){let L=C.createRadialGradient(r+V,o+n,0,r+V,o+n,a);L.addColorStop(0,`rgba(255,255,255,${H})`),L.addColorStop(1,"rgba(255,255,255,0)"),C.fillStyle=L,C.fillRect(r+V-a,o+n-a,a*2,a*2)}}for(let t=0;t<3600;t++){let r=e()<.5;C.fillStyle=r?`rgba(255,255,255,${.025+e()*.035})`:`rgba(0,0,0,${.04+e()*.07})`,C.fillRect(Math.floor(e()*W2),Math.floor(e()*W2),1,1)}return a9.map(t=>{if(!t)return i;let r=document.createElement("canvas");r.width=r.height=W2;let o=H9(r);if(!o)return i;let a=Math.min(16,Math.max(4,Math.round(t/2)));o.globalAlpha=1/a*1.3;for(let H=0;H<a;H++){let V=(H/(a-1)-.5)*t;for(let n of[-W2,0,W2])o.drawImage(i,V+n,0)}return r})}var _l=(()=>{let i=IH(5);return Array.from({length:9},()=>({s:i()*e5,z:(i()-.5)*250,len:40+i()*90,w:18+i()*40,a:.03+i()*.04}))})(),P5={s:508,z:146,tips:[55,27,-27,-55],h:22,d:20,w:9},zH=.1,Q6=class{constructor(C){this.root=C;this.keys={back:"",obj:""};this.slow=!1;this.beltKey="";this.dark=!1}reset(){this.keys={back:"",obj:""},this.beltKey=""}canvas(C){return this.root.querySelector(`canvas.${C}`)}density(C){let e=C.clientWidth;if(!e)return 0;let t=typeof window<"u"?Math.min(2.5,window.devicePixelRatio||1):1;return Math.max(.5,Math.min(3,e*t/y2[0]))}fit(){let C=this.canvas("vw-back"),e=this.canvas("vw-obj"),t=this.canvas("vw-belt");if(!C||!e||!t)return;let r=this.density(e);if(!r)return;let o=Math.round(y2[0]*r),a=Math.round(y2[1]*r);return(e.width!==o||e.height!==a)&&(e.width=C.width=t.width=o,e.height=C.height=t.height=a,this.reset()),[o,a,r]}paint(C,e){if(!o9())return!1;let t=this.fit();if(!t)return!0;let[r,o,a]=t,H=this.canvas("vw-back"),V=this.canvas("vw-obj"),n=e==="final",L=C.tilt.toFixed(4);this.dark=C.dark;let s=`${r}|${C.dark}|${L}|${e}`;if(s!==this.keys.back){let d=H9(H);if(!d)return!0;ar(T5,C,"floor",{x:0,y:0,w:y2[0],h:y2[1]},a*(n?.5:.3),d,{x:0,y:0,w:r,h:o}),this.keys.back=s}let l=`${r}|${C.dark}|${L}|${e}`;if(l!==this.keys.obj){let d=H9(V);if(!d)return!0;let p=n&&!this.slow?Math.min(2,Math.sqrt(24e5/(r*o))):Math.min(1,1.4/a),c=performance.now();ar(T5,C,"objects",{x:0,y:0,w:y2[0],h:y2[1]},a*p,d,{x:0,y:0,w:r,h:o}),n&&performance.now()-c>400&&(this.slow=!0),this.keys.obj=l}return!0}belt(C,e,t){if(!o9())return;let r=this.fit();if(!r)return;let[o,a,H]=r,V=this.canvas("vw-belt"),n=H9(V);if(!n)return;let L=Math.min(a9[a9.length-1],e/60),s=`${o}|${t.toFixed(4)}|${((C%e5+e5)%e5).toFixed(1)}|${L.toFixed(1)}|${this.dark}`;if(s===this.beltKey||(this.beltKey=s,this.tiles??=Zl(),n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,o,a),!this.tiles.length))return;let l=TH(T5,t);n.save(),this.clip(n,t,H),n.setTransform(l.u[0]*H,l.u[1]*H,l.v[0]*H,l.v[1]*H,l.o[0]*H,l.o[1]*H);let d=(C%e5+e5)%e5,p=0;for(;p<a9.length-1&&a9[p+1]<=L+1;)p++;let c=n.createPattern(this.tiles[p],"repeat");c&&(c.setTransform(new DOMMatrix().translate(-(d%W2),0)),n.fillStyle=c,n.fillRect(q.x0,-q.halfW,q.x1-q.x0,q.halfW*2));let f=A=>{let y=q.x1-((A+d)%e5+e5)%e5;return y<q.x0-200&&(y+=e5),y},v=Math.max(0,L);for(let A of _l){let y=f(A.s);if(y<q.x0-A.len||y>q.x1+A.len)continue;let Z=A.len/2+v/2,_=n.createRadialGradient(0,0,0,0,0,1),S=A.a*(A.len/(A.len+v));_.addColorStop(0,`rgba(255,255,255,${S.toFixed(4)})`),_.addColorStop(1,"rgba(255,255,255,0)"),n.save(),n.translate(y,A.z),n.scale(Z,A.w/2),n.fillStyle=_,n.beginPath(),n.arc(0,0,1,0,Math.PI*2),n.fill(),n.restore()}let m=f(0);if(m>q.x0-60&&m<q.x1+60){let A=2.2+v,y=2.2/A,Z=(_,S,$)=>{n.strokeStyle=S,n.lineWidth=$,n.beginPath(),n.moveTo(m+_-zH*q.halfW,-q.halfW),n.lineTo(m+_+zH*q.halfW,q.halfW),n.stroke()};Z(0,`rgba(255,255,255,${(.1*y).toFixed(3)})`,A),Z(A/2+.9,`rgba(0,0,0,${(.28*y).toFixed(3)})`,1.6+v*.5)}let h=f(P5.s);if(h>q.x0-120&&h<q.x1+120){let A=v*.5,y=Math.max(1,Math.min(6,Math.round(A/2.5))),Z=1-Math.pow(1-.86,1/y);n.strokeStyle=this.dark?`rgba(206,208,211,${Z.toFixed(3)})`:`rgba(228,230,232,${Z.toFixed(3)})`,n.lineWidth=P5.w,n.lineCap="round",n.lineJoin="round";for(let _=0;_<y;_++){let S=y>1?(_/(y-1)-.5)*A:0;n.beginPath();for(let $ of P5.tips){let R=h+$+S;n.moveTo(R+P5.d,P5.z-P5.h),n.lineTo(R,P5.z),n.lineTo(R+P5.d,P5.z+P5.h)}n.stroke()}}n.globalCompositeOperation="destination-out";let u=(A,y,Z)=>{let _=n.createLinearGradient(A,0,y,0);_.addColorStop(0,"rgba(0,0,0,0)"),_.addColorStop(1,"rgba(0,0,0,1)"),n.fillStyle=_,n.fillRect(Math.min(A,Z),-q.halfW-2,Math.abs(Z-A),q.halfW*2+4)};u(q.x0+22,q.x0-6,q.x0-60),u(q.x1-22,q.x1+6,q.x1+60),n.restore()}clip(C,e,t){let r=V=>{let n=C9(T5,V,e);return[n[0]*t,n[1]*t]},o=V=>{C.moveTo(V[0][0],V[0][1]);for(let n of V.slice(1))C.lineTo(n[0],n[1]);C.closePath()};C.beginPath();let a=q.top;o([r([q.x0-30,a,-q.halfW]),r([q.x1+30,a,-q.halfW]),r([q.x1+30,a,q.halfW]),r([q.x0-30,a,q.halfW])]);let H=[[[H2.x0,J1.bot,J1.zi-3],[J1.x1,J1.top+1,H2.side]],[[B1.x0,B1.bot,B1.zi],[B1.x1,B1.top,B1.zo]]];for(let[V,n]of H){let L=[];for(let s of[V[0],n[0]])for(let l of[V[1],n[1]])for(let d of[V[2],n[2]])L.push(r([s,l,d]));o(wl(L))}C.clip("evenodd")}};function wl(i){let C=[...i].sort((o,a)=>o[0]-a[0]||o[1]-a[1]),e=(o,a,H)=>(a[0]-o[0])*(H[1]-o[1])-(a[1]-o[1])*(H[0]-o[0]),t=[];for(let o of C){for(;t.length>=2&&e(t[t.length-2],t[t.length-1],o)<=0;)t.pop();t.push(o)}let r=[];for(let o of C.reverse()){for(;r.length>=2&&e(r[r.length-2],r[r.length-1],o)<=0;)r.pop();r.push(o)}return[...t.slice(0,-1),...r.slice(0,-1)]}var $l=(i="treadmill")=>({speed:`sensor.${i}_speed`,speedAvg:`sensor.${i}_speed_average`,distance:`sensor.${i}_distance_total`,incline:`sensor.${i}_inclination`,elevUp:`sensor.${i}_elevation_gain_positive`,energy:`sensor.${i}_energy_total`,energyH:`sensor.${i}_energy_per_hour`,met:`sensor.${i}_metabolic_equivalent`,elapsed:`sensor.${i}_time_elapsed`,steps:`sensor.${i}_step_count`,targetSpeed:`number.${i}_speed`,targetIncline:`number.${i}_inclination`,start:`button.${i}_start_resume`,pause:`button.${i}_pause`,stop:`button.${i}_stop`,reset:`button.${i}_reset`,connection:`switch.${i}_connection`}),z0={minKmh:1,maxKmh:6.1,stepKmh:.1,maxIncline:15},Hr=1.609344,Vr=3.28084;function NH(i={}){let C=$l(),e=T=>`Treadmill ${T}`,t={state_class:"measurement"},r=(T,D,P,E,x1)=>({entity_id:T,state:E,attributes:{friendly_name:e(P),...x1},reg:{translation_key:D}}),o=(T,D,P)=>({entity_id:T,state:"unknown",attributes:{friendly_name:e(P)},reg:{translation_key:D}}),a=i.simulate?"running":"stopped",H=i.simulate?3.22:0,V=3.22,n=0,L=0,s=i.simulate?1421:0,l=i.simulate?1270:0,d=0,p=i.simulate?79:0,c=i.simulate?2232:0,f=0,v=!0,m=0,h=[r(C.speed,"speed_instant","Speed",(H/Hr).toFixed(2),{device_class:"speed",unit_of_measurement:"mph",...t}),r(C.speedAvg,"speed_average","Speed average",(H/Hr).toFixed(2),{device_class:"speed",unit_of_measurement:"mph",...t}),r(C.distance,"distance_total","Distance total",(l*Vr).toFixed(0),{device_class:"distance",unit_of_measurement:"ft",state_class:"total"}),r(C.incline,"inclination","Inclination","0.0",{unit_of_measurement:"%",...t}),r(C.elevUp,"elevation_gain_positive","Elevation gain positive","0",{device_class:"distance",unit_of_measurement:"ft",state_class:"total"}),r(C.energy,"energy_total","Energy total",String(p),{device_class:"energy",unit_of_measurement:"kcal",state_class:"total"}),r(C.energyH,"energy_per_hour","Energy per hour","0",{unit_of_measurement:"kcal/h",...t}),r(C.met,"metabolic_equivalent","Metabolic equivalent","0.0",{unit_of_measurement:"MET",...t}),r(C.elapsed,"time_elapsed","Time elapsed",String(s),{device_class:"duration",unit_of_measurement:"s",state_class:"total"}),r(C.steps,"step_count","Step count",String(c),{state_class:"total"}),{entity_id:C.targetSpeed,state:V.toFixed(2),attributes:{friendly_name:e("Speed"),device_class:"speed",unit_of_measurement:"km/h",min:z0.minKmh,max:z0.maxKmh,step:z0.stepKmh,mode:"auto"},reg:{translation_key:"target_speed"}},{entity_id:C.targetIncline,state:"0.0",attributes:{friendly_name:e("Inclination"),unit_of_measurement:"%",min:0,max:z0.maxIncline,step:1,mode:"auto"},reg:{translation_key:"target_inclination"}},o(C.start,"start","Start/resume"),o(C.pause,"pause","Pause"),o(C.stop,"stop","Stop"),o(C.reset,"reset","Reset"),{entity_id:C.connection,state:"on",attributes:{friendly_name:e("Connection"),device_class:"switch"},reg:{translation_key:"connection",entity_category:"config"}}],u=[C.speed,C.speedAvg,C.distance,C.incline,C.elevUp,C.energy,C.energyH,C.met,C.elapsed,C.steps],A=[C.targetSpeed,C.targetIncline,C.start,C.pause,C.stop,C.reset],y=T=>T>.3?78+6.5*T:0,Z=(T,D)=>{let P=T*1e3/60;return(3.5+.1*P+1.8*P*(D/100))/3.5},_=75,S=(T,D)=>T.set(D,new Date().toISOString()),$=T=>{if(!v)return;let D=H/Hr,P=a==="running"&&H>.3?Z(H,n):0;T.set(C.speed,D.toFixed(2)),T.set(C.speedAvg,(s>0?l/s/.44704:0).toFixed(2)),T.set(C.distance,(l*Vr).toFixed(0)),T.set(C.incline,n.toFixed(1)),T.set(C.elevUp,(d*Vr).toFixed(0)),T.set(C.energy,Math.floor(p).toFixed(0)),T.set(C.energyH,(P*3.5*_/200*60).toFixed(0)),T.set(C.met,P.toFixed(1)),T.set(C.elapsed,Math.floor(s).toFixed(0)),T.set(C.steps,Math.floor(c).toFixed(0))},R=(T,D)=>{v=D,T.set(C.connection,D?"on":"off");for(let P of[...u,...A])T.set(P,D?P.startsWith("button.")?"unknown":"0":"unavailable");D?(T.set(C.targetSpeed,V.toFixed(2)),T.set(C.targetIncline,L.toFixed(1)),$(T)):(a="stopped",H=0)},N=()=>{a==="running"||a==="starting"||(a==="stopped"&&(s=0,l=0,d=0,p=0,c=0),a="starting",f=3)},w=[{at:8,act:()=>V=4.02},{at:20,act:()=>L=6},{at:34,act:()=>L=12},{at:50,act:()=>V=4.83},{at:62,act:()=>L=0},{at:78,act:()=>a="paused"},{at:86,act:N},{at:96,act:()=>V=3.22}],O=110,B=0,W=0;return{platform:"ftms",device:Y("demo_vitalwalk_vibe","VitalWalk","TM12GY","Treadmill",{serial_number:"TM12GY2508001462",sw_version:"1.0.6",hw_version:"V2.1",area_id:"office"}),entities:h,service(T,D,P,E){let x1=E.entity_id;if(m=45,D==="switch"&&x1===C.connection)return R(T,P==="turn_on"||P==="toggle"&&!v),!0;if(!v)return!0;if(D==="button"&&P==="press")return S(T,x1),x1===C.start?N():x1===C.pause&&(a==="running"||a==="starting")?a="paused":x1===C.stop?a="stopped":x1===C.reset&&(a="stopped",s=l=d=p=c=0,V=z0.minKmh,L=0,T.set(C.targetSpeed,V.toFixed(2)),T.set(C.targetIncline,"0.0")),$(T),!0;if(D==="number"&&P==="set_value"){let S1=Number(E.value);return Number.isFinite(S1)&&(x1===C.targetSpeed?(V=Math.min(z0.maxKmh,Math.max(z0.minKmh,Math.round(Math.floor(S1*100)/10)/10)),T.set(C.targetSpeed,(Math.floor(S1*100)/100).toFixed(2))):x1===C.targetIncline&&(L=Math.min(z0.maxIncline,Math.max(0,Math.round(Math.floor(S1*10)/10))),T.set(C.targetIncline,(Math.floor(S1*10)/10).toFixed(1)))),!0}return!1},tick(T,D){if(i.simulate&&v)if(m>0)m-=D;else{for(B+=D;W<w.length&&B>=w[W].at;)w[W++].act(),T.set(C.targetSpeed,V.toFixed(2)),T.set(C.targetIncline,L.toFixed(1));B>=O&&(B=0,W=0)}if(!v)return;if(a==="starting"&&(f-=D,f<=0&&(a="running")),H=C2(H,a==="running"?V:0,a==="running"?.5:1.2,D),H<.05&&(H=0),n=C2(n,L,.6,D),a==="running"||a==="paused"&&H>0){let E=H*1e3/3600;a==="running"&&(s+=D),l+=E*D,d+=E*D*(n/100),c+=y(H)/60*D,p+=Z(H,n)*3.5*_/200/60*D}$(T)}}}var WH=["time","distance","energy","steps","heart_rate","pace","speed_avg","elevation","incline","met","power","remaining"],GH=["ftms"];function UH(i){return/treadmill|walk|vitalwalk|apollo|tm1\dgy/.test(`${i.manufacturer} ${i.model} ${i.name} ${i.modelId}`)}var qH={"km/h":1,mph:1.609344,"m/s":3.6,"ft/s":1.09728,kn:1.852,"mm/s":.0036},kl={m:1,km:1e3,ft:.3048,mi:1609.344,yd:.9144,in:.0254,cm:.01,mm:.001},Ol={kcal:1,cal:.001,Mcal:1e3,kJ:.239006,J:239006e-9,MJ:239.006,Wh:.859845,kWh:859.845},Tl={s:1,ms:.001,min:60,h:3600,d:86400},nr=1.609344;function I0(i){let C=Math.max(0,Math.floor(i)),e=Math.floor(C/3600),t=Math.floor(C%3600/60),r=String(C%60).padStart(2,"0");return e?`${e}:${String(t).padStart(2,"0")}:${r}`:`${t}:${r}`}var V9=class extends M1{constructor(){super(...arguments);this.primaryRole="speed";this.viewBox=y2;this.defaultName="VitalWalk Apollo 11 Vibe";this.roleSpecs={speed:{domains:["sensor"],keys:["speed_instant"],deviceClasses:["speed"],patterns:[/_speed$/,/speed_instant$/],filter:e=>!/average|target/.test(e.objectId)},speed_avg:{domains:["sensor"],keys:["speed_average"],patterns:[/speed_average$/]},incline:{domains:["sensor"],keys:["inclination"],units:["%"],patterns:[/_inclination$/,/_incline$/]},ramp:{domains:["sensor"],keys:["ramp_angle"],patterns:[/ramp_angle$/]},distance:{domains:["sensor"],keys:["distance_total"],deviceClasses:["distance"],patterns:[/distance_total$/,/_distance$/],filter:e=>!/elevation/.test(e.objectId)},elev_up:{domains:["sensor"],keys:["elevation_gain_positive"],patterns:[/elevation_gain_positive$/]},elev_down:{domains:["sensor"],keys:["elevation_gain_negative"],patterns:[/elevation_gain_negative$/]},energy:{domains:["sensor"],keys:["energy_total"],patterns:[/energy_total$/,/_calories$/]},energy_hour:{domains:["sensor"],keys:["energy_per_hour"],patterns:[/energy_per_hour$/]},energy_minute:{domains:["sensor"],keys:["energy_per_minute"],patterns:[/energy_per_minute$/]},heart_rate:{domains:["sensor"],keys:["heart_rate"],patterns:[/heart_rate$/]},met:{domains:["sensor"],keys:["metabolic_equivalent"],patterns:[/metabolic_equivalent$/]},elapsed:{domains:["sensor"],keys:["time_elapsed"],patterns:[/time_elapsed$/,/elapsed_time$/]},remaining:{domains:["sensor"],keys:["time_remaining"],patterns:[/time_remaining$/]},steps:{domains:["sensor"],keys:["step_count"],patterns:[/step_count$/,/_steps$/]},force:{domains:["sensor"],keys:["force_on_belt"],patterns:[/force_on_belt$/]},power:{domains:["sensor"],keys:["power_output"],patterns:[/power_output$/]},status:{domains:["sensor"],keys:["training_status"],deviceClasses:["enum"],patterns:[/_status$/,/training_status$/]},target_speed:{domains:["number"],keys:["target_speed"],patterns:[/_speed$/]},target_incline:{domains:["number"],keys:["target_inclination"],patterns:[/_inclination$/,/_incline$/]},start:{domains:["button"],keys:["start"],patterns:[/_start_resume$/,/_start$/]},pause:{domains:["button"],keys:["pause"],patterns:[/_pause$/]},stop:{domains:["button"],keys:["stop"],patterns:[/_stop$/]},reset:{domains:["button"],keys:["reset"],patterns:[/_reset$/]},connection:{domains:["switch"],keys:["connection"],patterns:[/_connection$/]}};this.beltPos=0;this.beltV=0;this.lastDraft=0;this.scan=0;this.scanAt=0}static getConfigElement(){return document.createElement("vitalwalk-apollo-11-card-editor")}static getStubConfig(e){return w1(e,GH,UH)}getCardSize(){return 7}demoFixture(){return NH({simulate:!0})}defaultDevice(e){return j1(e,GH,UH)[0]}disconnectedCallback(){super.disconnectedCallback(),this.unRestore?.(),this.unRestore=void 0,this.ro?.disconnect(),this.ro=void 0,this.stage=void 0}conv(e,t,r){let o=this.num(e);if(o===void 0)return;let a=this.ent(e)?.attributes.unit_of_measurement??r;return o*(t[a]??1)}kmh(e="speed"){return this.conv(e,qH,"km/h")}meters(e){return this.conv(e,kl,"m")}kcal(){return this.conv("energy",Ol,"kcal")}seconds(e){return this.conv(e,Tl,"s")}incline(){let e=this.num("incline");if(e!==void 0)return e;let t=this.num("ramp");return t!==void 0?Math.tan(t*Math.PI/180)*100:void 0}imperial(){let e=this._config?.units??"auto";if(e!=="auto")return e==="imperial";let t=this.ent("speed")?.attributes.unit_of_measurement;return t?t==="mph"||t==="ft/s":this.h?.config?.unit_system?.length==="mi"}speedUnit(){return this.imperial()?"mph":"km/h"}toShown(e){return this.imperial()?e/nr:e}fromShown(e){return this.imperial()?e*nr:e}distText(e){return e===void 0?["\u2014",this.imperial()?"mi":"km"]:this.imperial()?[this.fmt(e/1609.344,2),"mi"]:e<1e3?[this.fmt(e,0),"m"]:[this.fmt(e/1e3,2),"km"]}paceText(e){if(!e||e<.3)return"\u2014";let t=this.imperial()?60/(e/nr):60/e;return I0(t*60)}phase(){if(!this.ent("speed"))return"missing";if(this.st("connection")==="off")return"released";if(!this.has("speed"))return"offline";let e=(this.kmh()??0)>.05,t=this.hold,r=t?Date.now()-t.at:1/0;if(e)return t&&(t.cmd==="pause"||t.cmd==="stop")&&r<8e3?t.cmd==="pause"?"paused":"stopped":"running";if(t?.cmd==="start"&&r<9e3)return"starting";if(t?.cmd==="pause")return"paused";if(t?.cmd==="stop"||t?.cmd==="reset")return"stopped";let o=this.st("status");return o&&["idle","pre_workout","post_workout"].includes(o)?"stopped":(this.seconds("elapsed")??0)>0?"paused":"stopped"}reachable(){let e=this.phase();return e!=="missing"&&e!=="released"&&e!=="offline"}settleHold(){let e=this.hold;if(!e)return;let t=Date.now()-e.at,r=(this.kmh()??0)>.05;e.cmd==="start"&&(r||t>9e3)?this.hold=void 0:(e.cmd==="pause"||e.cmd==="stop"||e.cmd==="reset")&&r&&t>8e3&&(this.hold=void 0)}send(e){let t=this.eid(e);t&&(this.hold={cmd:e,at:Date.now()},this.requestUpdate(),this.call("button","press",{entity_id:t}))}hasPower(){return!!(this.eid("start")&&(this.eid("pause")||this.eid("stop")))}isOn(){let e=this.phase();return e==="running"||e==="starting"}powerIcon(e){return e?U2:q2}powerLabel(e){return e?this.eid("pause")?"Pause":"Stop":this.phase()==="paused"?"Resume":"Start"}togglePower(){this.reachable()&&(this.isOn()?this.send(this.eid("pause")?"pause":"stop"):this.send("start"))}statusText(){switch(this.phase()){case"missing":return"Not found";case"released":return"Bluetooth released";case"offline":return"Out of reach";case"starting":return"Starting\u2026";case"running":{let t=this.kmh();return t!==void 0?`Walking \xB7 ${this.fmt(this.toShown(t),1)} ${this.speedUnit()}`:"Walking"}case"paused":return"Paused";default:return(this.seconds("elapsed")??0)>0?"Stopped":"Ready"}}alerts(){let e=[];switch(this.phase()){case"released":e.push({icon:X8,tone:"info",text:"Home Assistant has let go of the treadmill (its Connection switch is off), so an app or another device can connect to it. Turn Connection on to see and control it here."});break;case"offline":e.push({icon:p1,tone:"warn",text:"Home Assistant can't reach the treadmill over Bluetooth: it's off or asleep, out of range of the adapter or proxy, or another app (FitShow, Zwift, Kinomap) has the connection; it takes one at a time. It reconnects once it's free."});break}let t=this.st("status");return(t==="speed_too_low"||t==="speed_too_high")&&e.push({icon:Q1,tone:"info",text:`The treadmill says the speed is too ${t==="speed_too_low"?"low":"high"} for its programme.`}),e}readouts(){let e=this._config?.readouts;if(Array.isArray(e)&&e.length)return e.filter(r=>WH.includes(r));let t=[];for(let r of WH){if(t.length>=6)break;r==="heart_rate"&&!((this.num("heart_rate")??0)>0)||r==="incline"||r==="power"||r==="remaining"||r==="speed_avg"||this.readoutAvailable(r)&&t.push(r)}return t}readoutAvailable(e){switch(e){case"time":return!!this.ent("elapsed");case"distance":return!!this.ent("distance");case"energy":return!!this.ent("energy");case"steps":return!!this.ent("steps");case"heart_rate":return!!this.ent("heart_rate");case"pace":return!!this.ent("speed");case"speed_avg":return!!this.ent("speed_avg");case"elevation":return!!this.ent("elev_up");case"incline":return!!(this.ent("incline")||this.ent("ramp"));case"met":return!!this.ent("met");case"power":return!!(this.ent("power")||this.ent("force"));case"remaining":return!!this.ent("remaining")}}stats(){let e=[];for(let t of this.readouts()){let r=this.readout(t);r&&e.push(r)}return e}readout(e){switch(e){case"time":{if(!this.ent("elapsed"))return;let t=this.seconds("elapsed"),r=this.seconds("remaining");return{key:e,label:"Time",icon:m0,value:t!==void 0?I0(t):"\u2014",sub:r?`${I0(r)} to go`:void 0,entity:this.eid("elapsed")}}case"distance":{if(!this.ent("distance"))return;let[t,r]=this.distText(this.meters("distance"));return{key:e,label:"Distance",icon:_C,value:t,unit:r,entity:this.eid("distance")}}case"energy":{if(!this.ent("energy"))return;let t=this.num("energy_hour")??(this.num("energy_minute")!==void 0?this.num("energy_minute")*60:void 0);return{key:e,label:"Burned",icon:U5,value:this.fmt(this.kcal(),0),unit:"kcal",sub:t&&this.phase()==="running"?`${this.fmt(t,0)} kcal/h`:void 0,entity:this.eid("energy")}}case"steps":return this.ent("steps")?{key:e,label:"Steps",icon:xC,value:this.fmt(this.num("steps"),0),entity:this.eid("steps")}:void 0;case"heart_rate":{if(!this.ent("heart_rate"))return;let t=this.num("heart_rate");return{key:e,label:"Heart rate",icon:gC,value:t?this.fmt(t,0):"\u2014",unit:"bpm",entity:this.eid("heart_rate")}}case"pace":{let t=this.kmh("speed_avg");return{key:e,label:"Pace",icon:RC,value:this.paceText(this.kmh()),unit:this.imperial()?"/mi":"/km",sub:t?`avg ${this.paceText(t)}`:void 0,entity:this.eid("speed")}}case"speed_avg":{let t=this.kmh("speed_avg");return this.ent("speed_avg")?{key:e,label:"Avg speed",icon:ue,value:t!==void 0?this.fmt(this.toShown(t),1):"\u2014",unit:this.speedUnit(),entity:this.eid("speed_avg")}:void 0}case"elevation":{if(!this.ent("elev_up"))return;let t=this.meters("elev_up"),r=this.meters("elev_down"),o=this.imperial(),a=H=>H===void 0?"\u2014":this.fmt(o?H/.3048:H,0);return{key:e,label:"Climbed",icon:he,value:a(t),unit:o?"ft":"m",sub:r?`${a(r)} ${o?"ft":"m"} down`:void 0,entity:this.eid("elev_up")}}case"incline":{let t=this.incline();return t===void 0&&!this.ent("incline")&&!this.ent("ramp")?void 0:{key:e,label:"Incline",icon:he,value:this.fmt(t,0),unit:"%",entity:this.eid("incline")??this.eid("ramp")}}case"met":return this.ent("met")?{key:e,label:"Effort",icon:zC,value:this.fmt(this.num("met"),1),unit:"MET",entity:this.eid("met")}:void 0;case"power":{let t=this.num("power"),r=this.num("force");return!this.ent("power")&&!this.ent("force")?void 0:t!==void 0||!this.ent("force")?{key:e,label:"Power",icon:q5,value:this.fmt(t,0),unit:"W",sub:r!==void 0?`${this.fmt(r,0)} N on the belt`:void 0,entity:this.eid("power")}:{key:e,label:"Force",icon:q5,value:this.fmt(r,0),unit:"N",entity:this.eid("force")}}case"remaining":{if(!this.ent("remaining"))return;let t=this.seconds("remaining");return{key:e,label:"Remaining",icon:m0,value:t!==void 0?I0(t):"\u2014",entity:this.eid("remaining")}}}}range(e,t,r,o){let a=this.ent(e)?.attributes??{},H=(V,n)=>typeof V=="number"&&Number.isFinite(V)?V:n;return{min:H(a.min,t),max:H(a.max,r),step:H(a.step,o)||o}}speedSlider(){let e=this.range("target_speed",1,6.1,.1),t=this.ent("target_speed")?.attributes.unit_of_measurement??"km/h",r=qH[t]??1,o=this.imperial()?.1:Math.max(.1,e.step*r),a=L=>Math.round(L/o)*o,H=Math.max(o,a(this.toShown(e.min*r)+o*.49)),V=a(this.toShown(e.max*r)+o*.01),n=this.kmh("target_speed");return{min:H,max:V,step:o,value:n!==void 0?a(this.toShown(n)):H,toKmh:r,unit:t,r:e}}setSpeed(e){let t=this.speedSlider(),r=this.fromShown(e),o=Math.min(t.r.max,Math.max(t.r.min,r/t.toKmh+.005/t.toKmh));this.setPending("target_speed",e),this.call("number","set_value",{entity_id:this.eid("target_speed"),value:Math.round(o*1e3)/1e3})}setIncline(e){let t=this.range("target_incline",0,tr,1),r=Math.min(t.max,Math.max(t.min,e+.05));this.setPending("target_incline",e),this.call("number","set_value",{entity_id:this.eid("target_incline"),value:Math.round(r*100)/100})}renderControls(){let e=this.phase(),t=this.reachable(),r=e==="running"||e==="starting"?"run":e==="paused"?"pause":"stop",o=[];this.eid("stop")&&o.push({value:"stop",label:"Stop",icon:U3}),this.eid("pause")&&o.push({value:"pause",label:"Pause",icon:U2,disabled:!(e==="running"||e==="starting")}),this.eid("start")&&o.push({value:"run",label:e==="paused"?"Resume":"Start",icon:q2});let a=this.ent("target_speed")?this.speedSlider():void 0,H=this.kmh(),V=this.ent("target_incline")?this.range("target_incline",0,tr,1):void 0,n=this.num("target_incline"),L=this.incline(),s=this.ent("connection"),l=s?.state==="on";return x`
      ${o.length?x`<aa-segmented
            .options=${o}
            .value=${this.pending("transport",r)}
            label="Belt"
            ?disabled=${!t}
            @value-changed=${d=>{let p=d.detail.value;this.setPending("transport",p,6e3),this.send(p==="run"?"start":p)}}
          ></aa-segmented>`:b}
      ${a?x`<div class="row">
            <div class="row-head">
              <span>Speed${H!==void 0&&e==="running"?x` · now ${this.fmt(this.toShown(H),1)}`:b}</span>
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
      ${V?x`<div class="row">
            <div class="row-head">
              <span>Incline${L!==void 0&&n!==void 0&&Math.abs(L-n)>=.5?x` · now ${this.fmt(L,0)} %`:b}</span>
              <span class="val">${this.fmt(this.pending("target_incline",n??L??0),0)} %</span>
            </div>
            <aa-slider
              novalue
              label="Incline"
              unit="%"
              ?disabled=${!t}
              .min=${V.min}
              .max=${V.max}
              .step=${V.step}
              .value=${this.pending("target_incline",n??L??0)}
              .marker=${L}
              @value-changed=${d=>this.setIncline(d.detail.value)}
            ></aa-slider>
          </div>`:b}
      ${s||this.eid("reset")?x`<div class="chips">
            ${s?x`<button
                  class="chip ${l?"on":""}"
                  title=${l?"Let go of the treadmill, so an app can connect":"Connect Home Assistant to the treadmill"}
                  @click=${()=>{this.setPending("connection",!l),this.call("switch",l?"turn_off":"turn_on",{entity_id:this.eid("connection")})}}
                >
                  ${z(l?AC:X8)} Connection
                  <span class="state">${this.pending("connection",l)?"On":"Off"}</span>
                </button>`:b}
            ${this.eid("reset")?x`<button class="chip" ?disabled=${!t||e==="running"} title="Reset the walk's time, distance and counters" @click=${()=>this.send("reset")}>
                  ${z(TC)} Reset
                </button>`:b}
          </div>`:b}
    `}console(){let e=this.phase();if(!this.reachable())return{blink:!1};let t=PH.filter(o=>this.consoleValue(o)!==void 0);if(e==="paused")return{digits:this.consoleValue("time")??"0:00",item:"time",blink:!0};if(e!=="running"||!t.length)return{digits:this.consoleValue("speed")??"0.0",item:"speed",blink:!1};let r=t[this.scan%t.length];return{digits:this.consoleValue(r),item:r,blink:!1}}consoleValue(e){switch(e){case"speed":{let t=this.kmh();return t===void 0?void 0:this.toShown(t).toFixed(1)}case"time":{let t=this.seconds("elapsed");return t===void 0?void 0:t<3600?I0(t).padStart(5," "):`${Math.floor(t/3600)}:${String(Math.floor(t%3600/60)).padStart(2,"0")}`}case"distance":{let t=this.meters("distance");if(t===void 0)return;let r=this.imperial()?t/1609.344:t/1e3;return r<10?r.toFixed(2):r.toFixed(1)}case"calories":{let t=this.kcal();return t===void 0?void 0:String(Math.min(9999,Math.round(t)))}case"steps":{let t=this.num("steps");return t===void 0?void 0:String(Math.min(9999,Math.round(t)))}}}view(){return{...this.console(),link:this.reachable(),dark:this.dark,tilt:this.tilt??this.tiltTarget()}}renderStage(){return FH(this.view(),this.uid,o9())}renderOverlay(){if(!this.ent("speed"))return b;let e=this.phase(),t=this.kmh(),r=this.seconds("elapsed"),[o,a]=this.distText(this.meters("distance")),H=this.ent("distance")?`${o} ${a}`:"",V=this.kcal(),n=this.incline(),L,s="",l="",d;switch(e){case"running":case"starting":L=x`${e==="starting"&&!t?"0.0":this.fmt(this.toShown(t??0),1)}<span class="u">${this.speedUnit()}</span>`,l=e==="starting"?"Starting":n!==void 0&&n>=.5?`Walking \xB7 ${this.fmt(n,0)} % incline`:"Walking",d=[r!==void 0?I0(r):"",H].filter(Boolean).join(" \xB7 ")||void 0;break;case"paused":L=r!==void 0?I0(r):"Paused",l="Paused",d=[H,V!==void 0?`${this.fmt(V,0)} kcal`:""].filter(Boolean).join(" \xB7 ")||void 0;break;case"stopped":(r??0)>0?(L=I0(r),l="Walk ended",d=[H,V!==void 0?`${this.fmt(V,0)} kcal`:""].filter(Boolean).join(" \xB7 ")||void 0):(L="Ready",l=n!==void 0&&n>=.5?`${this.fmt(n,0)} % incline`:"Stopped");break;case"released":L="Released",s="dim",l="Connection off";break;default:L="Offline",s="dim",l="Out of reach"}return x`<div class="hero left">
      <div class="big ${s}">${L}</div>
      <div class="cap">${l}</div>
      ${d?x`<div class="cap2">${d}</div>`:b}
    </div>`}tiltTarget(){return $H(this.incline()??0)}beltTarget(){return this.reachable()?(this.kmh()??0)*1e3/3.6:0}wantsAnimation(){let e=this.tilt!==void 0&&Math.abs(this.tilt-this.tiltTarget())>1e-4;return this.beltV>.5||this.beltTarget()>.5||e||this.phase()==="running"}onFrame(e,t){this.beltV=C2(this.beltV,this.beltTarget(),420,e),this.beltV<.5&&this.beltTarget()===0&&(this.beltV=0),this.beltPos+=this.beltV*e;let r=this.tiltTarget();if(this.tilt=C2(this.tilt??r,r,.03,e),this.tilt!==this.tiltDrawn){let o=Math.abs(this.tilt-r)<1e-6;(o||t-this.lastDraft>70)&&(this.lastDraft=t,this.paint(o?"final":"draft"))}this.stage?.belt(this.beltPos,this.beltV,this.tilt),this.phase()==="running"&&t-this.scanAt>4e3&&(this.scanAt=t,this.scan++,this.bump())}paint(e){let t=this.tilt??this.tiltTarget();this.stage&&(this.stage.paint({tilt:t,dark:this.dark},e),this.tiltDrawn=t,BH(this.renderRoot,t))}willUpdate(e){super.willUpdate(e),this.settleHold(),(!this.animationsEnabled||this.tilt===void 0)&&(this.tilt=this.tiltTarget())}updated(e){if(super.updated(e),!this.stage){this.stage=new Q6(this.renderRoot),this.unRestore=DH(()=>{this.stage?.reset(),this.paint("final"),this.stage?.belt(this.beltPos,0,this.tilt??this.tiltTarget())});let r=this.renderRoot.querySelector("canvas.vw-obj");r&&typeof ResizeObserver<"u"&&(this.ro=new ResizeObserver(()=>{this.paint("final"),this.stage?.belt(this.beltPos,this.beltV,this.tilt??this.tiltTarget())}),this.ro.observe(r))}this.tilt!==void 0&&Math.abs(this.tilt-this.tiltTarget())>1e-6&&this.animationsEnabled||this.paint("final"),this.stage.belt(this.beltPos,this.beltV,this.tilt??this.tiltTarget())}};V9.styles=[u1,b1,G`${_1(EH)}`,G`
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
    `];var d1={hw:194.5,hd:194.5,h:457,r:30,foot:4},k2=d1.hd,t1={x0:-161,x1:161,y0:38,y1:395.5,r:5,depth:12},N0={inset:3,frit:13,hinges:[[-140,387.6],[-115.2,387.6],[-140,45.3],[-115.2,45.3]],hingeR:4.6},v4={x:148.5,y:231.5,w:44,h:15,proud:9},Q={x0:-143.6,x1:-16.4,y0:409,y1:481,proud:5,thick:12,tilt:6,r:7,bezel:4.5},L9={x:-.5,z:160,r:16,h:11},L0={x0:51,x1:143.5,y0:439.8,y1:447},z1={x:170,y0:32,y1:402,z0:-170},O2=312,T2={half:128.5,t:1.2,tab:13},jH=160,s9=256,Lr=[[-150,118],[150,118],[0,-150]],x4={rods:[359,386],belts:[372,395],z:0,half:166},r1={hw:35,y0:343,y1:404,z0:-25,z1:32,fan:{y:371,r:15},duct:{hw:24,y0:318},lidar:{x0:33,x1:49,y0:322,y1:341}};var l5={x0:-150,x1:-60,y:393,z:158},k={hw:184,hd:141.5,y0:d1.h,base:112,rim:6,r:22,wall:3,dome:106,slots:[-123,-41,41,123],spool:{r:100,hw:33.75,hub:38,full:94,flange:2.5}},QH=k.y0+k.base+k.rim+k.dome,YH=k.y0+k.base+5,Rl=35,d2={x:-d1.hw-Rl-k.spool.hw,y:287,z:-90},L1={top:d2.y+k.spool.hub-5,hh:9,ht:4,tip:d2.x-k.spool.hw-16,lip:9,mount:{t:14,hh:26,hd:24}},XH=i=>k.spool.hub+2+(k.spool.full-k.spool.hub-2)*Math.max(0,Math.min(1,i)),S2=[600,460],X6=3200,Pl=168;function Fl(i){let C=i?400:370,e=Z1({target:[0,C,0],azimuth:0,elevation:0,distance:X6,scale:1,at:[0,0]}),t=d=>{let p=1/0,c=-1/0,f=1/0,v=-1/0;for(let m of d){let[h,u]=D1(e,m);p=Math.min(p,h),c=Math.max(c,h),f=Math.min(f,u),v=Math.max(v,u)}return{u0:p,u1:c,v0:f,v1:v}},r=[],o=(d,p,c,f,v,m)=>{for(let h of[d,p])for(let u of[c,f])for(let A of[v,m])r.push([h,u,A])};o(-d1.hw,d1.hw,0,d1.h,-d1.hd,d1.hd),o(Q.x0,Q.x1,Q.y0,Q.y1,k2,k2+Q.thick),i&&o(-k.hw,k.hw,k.y0,QH,-k.hd,k.hd);let a=t(r),H=[];for(let d=0;d<48;d++){let p=d/48*Math.PI*2;for(let c of[d2.x-k.spool.hw,d2.x+k.spool.hw])H.push([c,d2.y+k.spool.r*Math.sin(p),d2.z+k.spool.r*Math.cos(p)])}for(let d of[L1.top-2*L1.hh,L1.top+L1.lip])for(let p of[d2.z-L1.ht,d2.z+L1.ht])H.push([L1.tip,d,p]);let V=t(H),n=S2[0]-30,L=S2[1]-12,l=Math.min((L-(i?14:30))/(a.v1-a.v0),(n-S2[0]*.44)/(a.u1-a.u0),(n-12)/(a.u1-V.u0),(L-Pl)/(a.v1-V.v0));return Z1({target:[0,C,0],azimuth:0,elevation:0,distance:X6,scale:l,at:[n-l*a.u1,L-l*a.v1]})}var KH=new Map;function JH(i){let C=KH.get(i);return C||KH.set(i,C=Fl(i)),C}var p2=[400,256],Y6;function J6(){if(Y6)return Y6;let i=[0,k.y0+k.base/2,0],C=Z1({target:i,azimuth:0,elevation:0,distance:X6,scale:1,at:[0,0]}),e=1/0,t=-1/0,r=1/0,o=-1/0;for(let H of[-k.hw,k.hw])for(let V of[k.y0,QH])for(let n of[-k.hd,k.hd]){let[L,s]=D1(C,[H,V,n]);e=Math.min(e,L),t=Math.max(t,L),r=Math.min(r,s),o=Math.max(o,s)}let a=Math.min((p2[0]-16)/(t-e),(p2[1]-22)/(o-r));return Y6=Z1({target:i,azimuth:0,elevation:0,distance:X6,scale:a,at:[p2[0]/2-a*(e+t)/2,p2[1]-14-a*o]}),Y6}var e8=i=>[k.slots[i]+8,k.y0+86,126],n9=(i,C)=>{let e=D1(i,C);return[e[0],e[1]]};function sr(i,C,e,t){let r=n9(i,C),o=n9(i,[C[0]+e[0],C[1]+e[1],C[2]+e[2]]),a=n9(i,[C[0]+t[0],C[1]+t[1],C[2]+t[2]]);return{o:r,u:[o[0]-r[0],o[1]-r[1]],v:[a[0]-r[0],a[1]-r[1]]}}function eV(i){let C=Q.tilt*Math.PI/180,e=Q.y1-Q.y0,t=k2+Q.proud,r=[Q.x0,Q.y0+e*Math.cos(C)+Q.thick*Math.sin(C),t-e*Math.sin(C)+Q.thick*Math.cos(C)];return sr(i,r,[1,0,0],[0,-Math.cos(C),Math.sin(C)])}var tV=i=>sr(i,[0,0,k2+.2],[1,0,0],[0,-1,0]),rV=i=>sr(i,[0,0,k.hd+.2],[1,0,0],[0,-1,0]),gf={front:{w:960,h:960,cam:Z1({target:[0,300,0],azimuth:0,elevation:0,distance:3e3,scale:1.29843,at:[475.26,401.25]})}};var g4=i=>i.toFixed(3),Mr=i=>`matrix(${g4(i.u[0])} ${g4(i.u[1])} ${g4(i.v[0])} ${g4(i.v[1])} ${g4(i.o[0])} ${g4(i.o[1])})`,CV="#00ae42",oV="'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",Bl=Q.x1-Q.x0,El=Q.y1-Q.y0,t8=Q.bezel;function iV(i,C){return i.length>C?`${i.slice(0,C-1)}\u2026`:i}function Dl(i,C,e,t,r){let o=C+t/2,a=e+r*.86,H=e+r*.2;return g`<rect x=${C} y=${e} width=${t} height=${r} rx="1.6" fill="#2a2d31" />
    <ellipse cx=${o} cy=${a+.6} rx=${t*.36} ry="1.4" fill="#1c1e21" />
    <path d=${`M ${o-t*.2} ${a} C ${o-t*.3} ${a-r*.25}, ${o-t*.28} ${H+r*.2}, ${o-t*.17} ${H} L ${o+t*.17} ${H} C ${o+t*.28} ${H+r*.2}, ${o+t*.3} ${a-r*.25}, ${o+t*.2} ${a} Z`}
      fill=${i} />
    <path d=${`M ${o-t*.1} ${H+1} C ${o-t*.17} ${H+r*.25}, ${o-t*.17} ${a-r*.2}, ${o-t*.12} ${a-1}`} stroke="rgba(255,255,255,0.25)"
      stroke-width="0.8" fill="none" />`}function zl(i,C){let e=t8,t=t8,r=Bl-2*t8,o=El-2*t8,a=12.5,H=e+a+3.5,V=27,n=H,L=t+4,s=n+V+4,l=Math.max(0,Math.min(100,i.pct??0)),d=H,p=e+r-3.5-d,c=i.mode==="paused"?"#f2a33a":i.mode==="failed"?"#e5484d":CV,f=i.mode==="idle"?"Ready":i.mode==="preparing"?"Preparing":i.mode==="done"?"100%":`${Math.round(l)}%`,v=i.mode==="idle"?"":i.stage??(i.layer?`Layer: ${i.layer}`:"");return g`<g class="bl-ui">
    <rect x=${e} y=${t} width=${r} height=${o} rx="1.2" fill="#17191c" />
    <rect x=${e} y=${t} width=${a} height=${o} fill="#202327" />
    ${[0,1,2,3].map(m=>{let h=t+9+m*12.5,u=m===0;return g`<rect x=${e+a/2-2.6} y=${h-2.6} width="5.2" height="5.2" rx="1.3" fill=${u?CV:"#5b6067"} opacity=${u?1:.8} />`})}
    ${i.mode==="idle"?g`<rect x=${n} y=${L} width=${V} height=${V} rx="1.6" fill="#24272b" />
          <path d=${`M ${n+7} ${L+V-7} h ${V-14} M ${n+V/2} ${L+7} v ${V-14}`} stroke="#3b4046" stroke-width="1.2" />`:i.cover?g`<rect x=${n} y=${L} width=${V} height=${V} rx="1.6" fill="#2a2d31" />
            <clipPath id=${`${C}-thumb`}><rect x=${n} y=${L} width=${V} height=${V} rx="1.6" /></clipPath>
            <image href=${i.cover} x=${n} y=${L} width=${V} height=${V} preserveAspectRatio="xMidYMid meet" clip-path=${`url(#${C}-thumb)`} />`:Dl(i.color,n,L,V,V)}
    ${i.task&&i.mode!=="idle"?g`<text x=${s} y=${L+3.6} font-size="3.4" fill="#c9ccd1">${iV(i.task,22)}</text>`:b}
    <text x=${s} y=${L+15.5} font-size=${i.mode==="idle"||i.mode==="preparing"?8:10} font-weight="600" fill=${i.mode==="idle"?"#e9ebee":"#fff"}>${f}</text>
    ${v?g`<text x=${s} y=${L+21.5} font-size="3.2" fill=${i.mode==="paused"||i.mode==="failed"?c:"#9aa0a8"}>${iV(v,26)}</text>`:b}
    ${i.left&&(i.mode==="printing"||i.mode==="paused")?g`<text x=${e+r-3.5} y=${L+21.5} font-size="3.2" fill="#c9ccd1" text-anchor="end">${i.left}</text>`:b}
    ${i.mode!=="idle"?g`<rect x=${d} y=${L+V+3.5} width=${p} height="2.4" rx="1.2" fill="#33373c" />
          <rect x=${d} y=${L+V+3.5} width=${p*(i.mode==="done"?100:l)/100} height="2.4" rx="1.2" fill=${c} />`:b}
    <g font-size="3.1" fill="#b6bbc2">
      ${[i.nozzle,i.bed,i.chamber].map((m,h)=>m?g`<g transform=${`translate(${H+h*26} ${t+o-3.2})`}>
          <circle cx="1.3" cy="-1.1" r="1.3" fill=${h===0?"#ff8a3d":h===1?"#ffb347":"#7fb2ff"} opacity="0.9" />
          <text x="3.8" y="0">${m}</text></g>`:b)}
    </g>
  </g>`}var aV=i=>g`<g class="bl-ams-logo" transform=${Mr(rV(i))}>
    <text x="88" y=${-(k.y0+k.base-27.5)} font-size="3.8" font-weight="700">Bambu</text>
    <text x="89.2" y=${-(k.y0+k.base-31.6)} font-size="3.8" font-weight="700">Lab</text>
    <text x="109" y=${-(k.y0+k.base-32.2)} font-size="11" font-weight="500" letter-spacing="1.6" textLength="44"
      lengthAdjust="spacingAndGlyphs">AMS</text>
  </g>`,HV=(i,C,e,t)=>{let r=e8(C),o=n9(i,r),a=$2(i,r);return g`<g class="bl-slot ${e?"busy":""}">
    <circle cx=${o[0]} cy=${o[1]} r=${4.3*a} fill="#fff" filter=${`url(#${t}-glow)`} opacity="0.55" />
    <circle cx=${o[0]} cy=${o[1]} r=${1.15*a} fill="#fff" opacity="0.8" />
  </g>`},VV=(i,C)=>g`<filter id=${`${i}-glow`} x="-100%" y="-100%" width="300%" height="300%">
    <feGaussianBlur stdDeviation=${(2.3*C).toFixed(2)} />
  </filter>`;function nV(i,C,e){let[t,r]=i.size??S2,o=`0 0 ${t} ${r}`,a=i.cam;return x`<canvas class="bl-floor"></canvas>
    <canvas class="bl-chamber"></canvas>
    <canvas class="bl-head"></canvas>
    <canvas class="bl-obj"></canvas>
    <canvas class="bl-door"></canvas>
    <svg class="bl-top ${i.dark?"bl-dark":""}" viewBox=${o} preserveAspectRatio="xMidYMid meet" role="img"
      aria-label="Bambu Lab X1-Carbon 3D printer${i.ams?" with AMS":""}" font-family=${oV}>
      <defs>${VV(C,$2(a,e8(0)))}</defs>
      ${e?g`
          <g class="bl-logo" transform=${Mr(tV(a))}>
            <text x=${L0.x0} y=${-(L0.y1-3)} font-size="3.6" font-weight="700" textLength="24" lengthAdjust="spacingAndGlyphs">Bambu</text>
            <text x=${L0.x0} y=${-(L0.y0+.3)} font-size="3.6" font-weight="700" textLength="12" lengthAdjust="spacingAndGlyphs">Lab</text>
            <text x=${L0.x0+30.3} y=${-L0.y0} font-size="10" font-weight="500"
              textLength=${L0.x1-L0.x0-30.3} lengthAdjust="spacingAndGlyphs">X1-Carbon</text>
          </g>
          ${i.ams?aV(a):b}
          ${i.ams&&i.activeSlot!==void 0?HV(a,i.activeSlot,!!i.slotBusy,C):b}
          ${i.screen?g`<g class="bl-screen" transform=${Mr(eV(a))}>${zl(i.screen,C)}</g>`:b}`:g`<text x=${t/2} y=${r/2} text-anchor="middle" font-size="12" fill="currentColor" opacity="0.6">3D view needs WebGL</text>`}
    </svg>`}function LV(i,C,e,t,r,o){let a=J6(),H=`${r}-a${i}`;return x`<div class="bl-amspic">
    <canvas class="bl-ams" data-unit=${i}></canvas>
    <svg viewBox=${`0 0 ${p2[0]} ${p2[1]}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label=${C} font-family=${oV}>
      <defs>${VV(H,$2(a,e8(0)))}</defs>
      ${o?g`${aV(a)}${e!==void 0?HV(a,e,t,H):b}`:g`<rect x="8" y="8" width=${p2[0]-16} height=${p2[1]-24} rx="16" fill="currentColor" opacity="0.08" />`}
    </svg>
  </div>`}var sV=`
  .bl-logo text { fill: #2f3134; opacity: 0.85; }
  .bl-ams-logo text { fill: #e8eaec; opacity: 0.78; }
  .bl-slot.busy { animation: bl-blink 0.9s steps(1, end) infinite; }
  .bl-amspic { position: relative; width: 100%; aspect-ratio: ${p2[0]} / ${p2[1]}; }
  .bl-amspic canvas, .bl-amspic svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
  @keyframes bl-blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.15; } }
`;var n1=(i,C,e)=>`vec3(${M(i)}, ${M(C)}, ${M(e)})`,lr=(i,C,e)=>`
vec2 ${i}(vec3 ro, vec3 rd, float tmin, float tmax, float pix) {
  float t = tmin;
  vec2 h = vec2(1e5, 0.0);
  for (int i = 0; i < ${e}; i++) {
    vec3 p = ro + rd * t;
    h = ${C}(p);
    float eps = max(0.02, pix * t);
    if (abs(h.x) < eps && h.y > 0.0) return vec2(t, h.y);
    t += h.x > 0.0 ? max(h.x * 0.9, eps * 0.5) : h.x * 0.9;
    if (t > tmax) return vec2(-1.0, 0.0);
  }
  return h.x < 2.0 && h.x > -0.5 && h.y > 0.0 ? vec2(t, h.y) : vec2(-1.0, 0.0);
}
vec3 ${i}N(vec3 p, float e) {
  const vec2 k = vec2(1.0, -1.0);
  return normalize(k.xyy * ${C}(p + k.xyy * e).x + k.yyx * ${C}(p + k.yyx * e).x + k.yxy * ${C}(p + k.yxy * e).x + k.xxx * ${C}(p + k.xxx * e).x);
}
float ${i}AO(vec3 p, vec3 n) {
  float occ = 0.0;
  float sca = 1.0;
  for (int i = 0; i < 5; i++) {
    float hh = 0.8 + 6.0 * float(i);
    float d = ${C}(p + n * hh).x;
    occ += (hh - d) * sca;
    sca *= 0.7;
  }
  return clamp(1.0 - 0.035 * occ, 0.0, 1.0);
}
float ${i}Shadow(vec3 ro, vec3 rd, float tmax, float k) {
  // soft shadow, estimating the ray's closest approach between samples (so it doesn't band)
  float res = 1.0;
  // a different start for each pixel, so what banding is left is fine noise that supersampling smooths
  float t = 0.6 + 3.0 * hash12(gl_FragCoord.xy);
  float ph = 1e10;
  for (int i = 0; i < 128; i++) {
    float h = ${C}(ro + rd * t).x;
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
`,Il=()=>`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
${B0}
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
  float op = sdBox(p - ${n1(0,(t1.y0+t1.y1)/2,k2-10)}, ${n1(t1.x1,(t1.y1-t1.y0)/2,14)});
  float ch = sdBox(p - ${n1(0,(z1.y0+z1.y1)/2,(z1.z0+k2-t1.depth)/2)}, ${n1(z1.x,(z1.y1-z1.y0)/2,(k2-t1.depth-z1.z0)/2)});
  return min(op, ch);
}

float sdShell(vec3 p) {
  float d2 = sdRRect(p.xz, vec2(${M(d1.hw)}, ${M(d1.hd)}), ${M(d1.r)});
  float outer = extrude(d2, p.y, ${M(d1.foot)}, ${M(d1.h)}, 4.0);
  return smax(outer, -sdCavity(p), ${M(t1.r)});
}

/** The touchscreen unit, in its own frame: x across, v up its face, w out of it. */
vec3 toScreen(vec3 p) {
  const float c = ${M(Math.cos(Q.tilt*Math.PI/180))};
  const float s = ${M(Math.sin(Q.tilt*Math.PI/180))};
  vec3 q = p - ${n1(0,Q.y0,k2+Q.proud)};
  return vec3(q.x, q.y * c - q.z * s, q.y * s + q.z * c);
}
float sdScreen(vec3 p) {
  vec3 q = toScreen(p);
  float d2 = sdRRect(vec2(q.x - ${M((Q.x0+Q.x1)/2)}, q.y - ${M((Q.y1-Q.y0)/2)}), ${`vec2(${M((Q.x1-Q.x0)/2)}, ${M((Q.y1-Q.y0)/2)})`}, ${M(Q.r)});
  return extrude(d2, q.z, 0.0, ${M(Q.thick)}, 2.2) * 0.98;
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
  vec3 q = p - ${n1(0,k.y0,0)};
  float bb = sdBox(q - ${n1(0,(k.base+k.rim+k.dome)/2,0)}, ${n1(k.hw+3,(k.base+k.rim+k.dome)/2+3,k.hd+3)});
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
    if (rf > 0.0) res = opU(res, spoolX(s - ${n1(0,YH-k.y0,0)}, rf, M_FIL0 + float(i), M_FLANGE));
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
  float bb = sdBox(p - ${n1((L1.tip-2-d1.hw+1)/2,d2.y,d2.z)}, ${n1((-d1.hw+1-(L1.tip-2))/2,k.spool.r+2,k.spool.r+2)});
  if (bb > 12.0) return vec2(bb, 0.0);
  vec2 res = spoolX(p - ${n1(d2.x,d2.y,d2.z)}, uExt.w, M_EXTFIL, M_EXTFLANGE);
  // the arm, its ends rounded, from inside the mount out past the spool; its tip standing up; the slot
  vec2 q = p.xy - vec2(0.0, ${M(L1.top-L1.hh)});
  float arm = sdRRect(q - vec2(${M((L1.tip-d1.hw-L1.mount.t+2)/2)}, 0.0), ${`vec2(${M((-d1.hw-L1.mount.t+2-L1.tip)/2)}, ${M(L1.hh)})`}, ${M(L1.hh-.5)});
  float lip = sdRRect(q - vec2(${M(L1.tip+4)}, ${M((L1.hh+L1.lip)/2)}), ${`vec2(4.0, ${M((L1.hh+L1.lip)/2)})`}, 3.5);
  float slot = sdRRect(q - vec2(${M((L1.tip+22-d1.hw-L1.mount.t-12)/2)}, 0.0), ${`vec2(${M((-d1.hw-L1.mount.t-12-L1.tip-22)/2)}, 2.6)`}, 2.6);
  float holder = extrude(max(min(arm, lip), -slot), p.z, ${M(d2.z-L1.ht)}, ${M(d2.z+L1.ht)}, 1.0);
  // the mount, screwed to the side panel
  holder = min(holder, rbox(p, ${n1(-d1.hw-L1.mount.t/2+.5,L1.top-L1.hh-6,d2.z)}, ${n1(L1.mount.t/2+.5,L1.mount.hh,L1.mount.hd)}, 3.0));
  return opU(res, vec2(holder, M_ROD));
}

vec2 mapBody(vec3 p) {
  if (uLayer > 4.5) return mapAms(p);
  // the external spool at the side (bounded on its own)
  vec2 res = uExt.w > 0.0 ? mapExt(p) : vec2(1e5, 0.0);
  float bb = sdBox(p - ${n1(0,260,-40)}, vec3(280.0, 440.0, 260.0));
  if (bb > 20.0) return opU(res, vec2(bb, 0.0));
  float near = sdBox(p - vec3(0.0, 245.0, 15.0), ${n1(d1.hw+4,250,d1.hd+30)});
  if (near < 20.0) {
    res = opU(res, vec2(sdShell(p), M_ALU));
    // the feet
    vec3 ft = vec3(abs(p.x) - 176.0, p.y, abs(p.z) - 164.0);
    res = opU(res, vec2(rbox(ft, ${n1(0,d1.foot/2+.5,0)}, ${n1(12,d1.foot/2+.5,12)}, 2.0), M_FOOT));
    // the screen
    res = opU(res, vec2(sdScreen(p), M_BEZEL));
    // the coupler on top
    float cp = extrude(length(p.xz - vec2(${M(L9.x)}, ${M(L9.z)})) - ${M(L9.r)}, p.y, ${M(d1.h-2)}, ${M(d1.h+L9.h)}, 3.0);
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
  float chute = rbox(p, vec3(-76.5, 245.0, ${M(z1.z0+8)}), vec3(29.5, 68.0, 10.0), 3.0);
  // its lower left corner cut away on the slant, leaving the spout at its right
  chute = max(chute, min(dot(p.xy - vec2(-105.8, 226.3), vec2(-0.554, -0.832)), -(p.x + 69.3)));
  res = opU(res, vec2(chute, M_WALL2));
  // the dark channel up the back wall behind the middle lead screw
  res = opU(res, vec2(sdBox(p - vec3(0.0, ${M((z1.y0+311)/2)}, ${M(z1.z0+3)}), vec3(19.0, ${M((311-z1.y0)/2)}, 3.0)), M_WALL2));
  res = opU(res, vec2(rbox(p, vec3(-150.0, 242.0, -20.0), vec3(24.0, 67.0, 60.0), 6.0), M_WALL2));
  // the lead screws, with their mounts top and bottom
${Lr.map(([i,C])=>`  {
    vec2 d = p.xz - vec2(${M(i)}, ${M(C)});
    res = opU(res, vec2(max(length(d) - 4.0, abs(p.y - ${M((z1.y0+z1.y1)/2)}) - ${M((z1.y1-z1.y0)/2)}), M_STEEL));
    res = opU(res, vec2(extrude(length(d) - 10.0, p.y, ${M(z1.y1-14)}, ${M(z1.y1)}, 2.0), M_BLACK));
    res = opU(res, vec2(extrude(length(d) - 11.0, p.y, ${M(z1.y0)}, ${M(z1.y0+12)}, 2.0), M_BLACK));
  }`).join(`
`)}
  // the X axis: two carbon rods, the belts, a carriage at each end
${x4.rods.map(i=>`  res = opU(res, vec2(max(length(p.yz - vec2(${M(i)}, ${M(x4.z)})) - 4.2, abs(p.x) - ${M(x4.half)}), M_CARBON));`).join(`
`)}
${x4.belts.map(i=>`  res = opU(res, vec2(sdBox(p - vec3(0.0, ${M(i)}, 13.0), vec3(${M(x4.half-6)}, 4.5, 1.0)), M_BELT));`).join(`
`)}
  res = opU(res, vec2(rbox(vec3(abs(p.x), p.y, p.z), vec3(158.0, 364.0, 0.0), vec3(12.0, 30.0, 26.0), 3.0), M_BLACK));
  // the chamber light, under the top at the front left, and the chamber camera in the corner
  res = opU(res, vec2(rbox(p, ${n1((l5.x0+l5.x1)/2,l5.y,l5.z)}, ${n1((l5.x1-l5.x0)/2,3.5,8)}, 1.5), M_LED));
  res = opU(res, vec2(rbox(p, vec3(-157.0, 386.0, 160.0), vec3(7.0, 7.0, 8.0), 2.0), M_BLACK));
  res = opU(res, vec2(extrude(length(p.xy - vec2(-157.0, 385.0)) - 2.6, p.z, 166.0, 169.0, 0.6), M_LENS));
  // the bed: the plate (and its white front tab) on the heated bed, the frame under it, its nuts on the screws
  vec3 b = p - vec3(0.0, uBedY, 0.0);
  float bed = sdBox(b - vec3(0.0, -14.0, 0.0), vec3(160.0, 20.0, 155.0));
  if (bed < 6.0) {
    res = opU(res, vec2(rbox(b, ${n1(0,-T2.t/2,0)}, ${n1(T2.half,T2.t/2,T2.half)}, 0.5), M_PLATE));
    res = opU(res, vec2(rbox(b, ${n1(0,-T2.t/2,T2.half+T2.tab/2-1)}, ${n1(T2.half,T2.t/2,T2.tab/2+1)}, 0.5), M_TAB));
    res = opU(res, vec2(rbox(b, ${n1(0,-T2.t-4,-2)}, ${n1(126,4,126)}, 1.5), M_HEATBED));
    // the bed's frame: an arm out to each front lead screw (and one to the back one)
    res = opU(res, vec2(rbox(vec3(abs(b.x), b.y, b.z), vec3(137.0, -14.0, 118.0), vec3(17.0, 6.0, 9.0), 2.0), M_BLACK));
    res = opU(res, vec2(rbox(b, vec3(0.0, -18.0, -105.0), vec3(9.0, 7.0, 45.0), 2.0), M_BLACK));
${Lr.map(([i,C])=>`    res = opU(res, vec2(extrude(length(b.xz - vec2(${M(i)}, ${M(C)})) - 11.0, b.y, -30.0, -6.0, 2.0), M_BLACK));`).join(`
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
  float hous = rbox(p, ${n1(0,(r1.y0+r1.y1)/2,(r1.z0+r1.z1)/2)}, ${n1(r1.hw,(r1.y1-r1.y0)/2,(r1.z1-r1.z0)/2)}, 5.0);
  float hole = max(length(p.xy - vec2(0.0, ${M(r1.fan.y)})) - ${M(r1.fan.r)}, ${M(r1.z1-6)} - p.z);
  vec2 res = vec2(max(hous, -hole), M_HGRAY);
  res = opU(res, vec2(max(length(p.xy - vec2(0.0, ${M(r1.fan.y)})) - ${M(r1.fan.r-.5)}, abs(p.z - ${M(r1.z1-7)}) - 1.0), M_FAN));
  // the black ducts under it, two of them reaching down beside the nozzle
  res = opU(res, vec2(rbox(p, ${n1(0,(r1.duct.y0+r1.y0)/2+1,4)}, ${n1(r1.duct.hw,(r1.y0-r1.duct.y0)/2+1,24)}, 3.0), M_HBLACK));
  res = opU(res, vec2(rbox(vec3(abs(p.x), p.y, p.z), vec3(13.0, ${M(r1.duct.y0-1)}, 10.0), vec3(6.0, 4.5, 8.0), 2.0), M_HBLACK));
  // the nozzle
  float k = clamp((p.y - ${M(O2)}) / 7.0, 0.0, 1.0);
  float noz = max(length(p.xz - vec2(0.0, 6.0)) - mix(0.8, 4.2, k), abs(p.y - ${M(O2+4)}) - 4.0);
  res = opU(res, vec2(noz * 0.8, M_NOZZLE));
  // the micro lidar beside the ducts
  res = opU(res, vec2(rbox(p, ${n1((r1.lidar.x0+r1.lidar.x1)/2,(r1.lidar.y0+r1.lidar.y1)/2,14)}, ${n1((r1.lidar.x1-r1.lidar.x0)/2,(r1.lidar.y1-r1.lidar.y0)/2,14)}, 2.0), M_LIDAR));
  return res;
}

${lr("mBody","mapBody",220)}
${lr("mIn","mapChamber",180)}
${lr("mHead","mapHead",120)}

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
    if (q.z > ${M(Q.thick-.5)}) {
      float dw = sdRRect(vec2(q.x - ${M((Q.x0+Q.x1)/2)}, q.y - ${M((Q.y1-Q.y0)/2)}), vec2(${M((Q.x1-Q.x0)/2-Q.bezel)}, ${M((Q.y1-Q.y0)/2-Q.bezel)}), 2.0);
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
    float e = sdBox2(p.xy - vec2(0.0, ${M((t1.y0+t1.y1)/2)}), vec2(${M(t1.x1)}, ${M((t1.y1-t1.y0)/2)}));
    if (e < 6.0) seen = p.y > ${M(t1.y1-1)} && abs(p.x) < ${M(t1.x1+1)} ? mix(3.0, 1.0, smoothstep(2.0, 5.6, e)) : mix(0.3, 1.0, smoothstep(0.8, 5.2, e));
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
const vec3 LED_P = ${n1((l5.x0+l5.x1)/2,l5.y-6,l5.z)};

/** Shade a point inside: lit by the chamber light when it's on, and dimly by the room through the glass. */
vec3 shadeIn(vec3 p, vec3 n, vec3 rd, float m, float pix, bool head) {
  vec3 vv = -rd;
  Mat mt = matDefault();
  float aa = max(0.15, pix * length(p - uEye) * 1.2);
  if (m == M_WALL || m == M_WALL2 || m == M_BLACK || m == M_HBLACK || m == M_LIDAR) {
    mt.alb = m == M_WALL ? vec3(0.04, 0.041, 0.044) : vec3(0.05, 0.051, 0.055);
    mt.rough = 0.55;
    if (m == M_WALL && p.z < ${M(z1.z0+1)} && n.z > 0.5) {
      // the chamber fan's grille in the back wall, at the right
      vec2 g = p.xy - vec2(95.0, 130.0);
      float field = sdBox2(g, vec2(55.0, 70.0));
      vec2 cell = mod(g, 6.0) - 3.0;
      float hole = mix(inside(length(cell) - 1.6, aa), 0.25, smoothstep(0.6, 1.4, aa));
      mt.alb *= 1.0 - 0.45 * hole * inside(field, aa);
    }
    if (m == M_LIDAR && n.z > 0.5) {
      // the lidar's window: a small green glint
      float win = length(p.xy - vec2(${M(r1.lidar.x1-5)}, ${M(r1.lidar.y0+6)})) - 1.8;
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
    vec2 f = p.xy - vec2(0.0, ${M(r1.fan.y)});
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
  float d = rbox(p, ${n1(0,d1.h/2,0)}, ${n1(d1.hw,d1.h/2-2,d1.hd)}, ${M(d1.r)});
  if (uAms > 0.5) d = min(d, rbox(p, ${n1(0,k.y0+(k.base+k.rim+k.dome)/2,0)}, ${n1(k.hw,(k.base+k.rim+k.dome)/2,k.hd)}, 20.0));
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
  float far = sdBox2(p.xz, vec2(${M(d1.hw)}, ${M(d1.hd)}));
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
    float zg = ${M(k2-N0.inset)};
    if (rd.z >= 0.0) {
      gl_FragColor = vec4(0.0);
      return;
    }
    float t0 = (zg - ro.z) / rd.z;
    vec3 g = ro + rd * t0;
    if (abs(g.x) > ${M(t1.x1+1)} || g.y < ${M(t1.y0-1)} || g.y > ${M(t1.y1+1)}) {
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
    if (p.z < ${M(k2-N0.inset-.5)} && abs(p.x) < ${M(t1.x1+.5)} && p.y > ${M(t1.y0-.5)} && p.y < ${M(t1.y1+.5)}) break;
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
`,Nl={floor:0,chamber:1,head:2,body:3,trace:4,ams:5},dr=new O5("bambu",Il,["uDark","uLayer","uBedY","uPrint","uPrintCol","uLight","uAms","uS0","uS1","uS2","uS3","uSpoolR","uExt"]),b4=()=>dr.available(),MV=i=>dr.onRestore(i);function y4(i,C,e,t,r,o,a,H=!0){return dr.draw(i,(V,n)=>{V.uniform1f(n.uDark,C.dark?1:0),V.uniform1f(n.uLayer,Nl[e]),V.uniform1f(n.uBedY,C.bedY),V.uniform3f(n.uPrint,C.printH,C.printTotal,C.print?1:0),V.uniform3f(n.uPrintCol,...C.printCol),V.uniform1f(n.uLight,C.light?1:0),V.uniform1f(n.uAms,C.ams?1:0);let L=s=>C.spools[s]??{col:[.5,.5,.5],r:0};V.uniform3f(n.uS0,...L(0).col),V.uniform3f(n.uS1,...L(1).col),V.uniform3f(n.uS2,...L(2).col),V.uniform3f(n.uS3,...L(3).col),V.uniform4f(n.uSpoolR,L(0).r,L(1).r,L(2).r,L(3).r),V.uniform4f(n.uExt,...C.ext.col,C.ext.r)},t,r,o,a,H)}function pr(i,C=[.5,.5,.5]){let e=/^#?([0-9a-f]{6})/i.exec(i??"");if(!e)return C;let t=parseInt(e[1],16),r=o=>{let a=o/255;return a<=.04045?a/12.92:Math.pow((a+.055)/1.055,2.4)};return[r(t>>16&255),r(t>>8&255),r(t&255)]}var Z3=i=>i.getContext("2d");function Wl(i){let C=1/0,e=-1/0,t=1/0,r=-1/0;for(let o of[-r1.hw-2,r1.lidar.x1+2])for(let a of[O2-2,r1.y1+2])for(let H of[r1.z0-2,r1.z1+2]){let[V,n]=D1(i,[o,a,H]);C=Math.min(C,V),e=Math.max(e,V),t=Math.min(t,n),r=Math.max(r,n)}return{x:Math.floor(C-2),y:Math.floor(t-2),w:Math.ceil(e-C+4),h:Math.ceil(r-t+4)}}var Gl=i=>$2(i,[0,(r1.y0+r1.y1)/2,0]);function Ul(i,C,e,t){let r=Math.max(0,Math.min(100,e))*Math.PI/180,o=k2-N0.inset,a=t1.x1-t1.x0,H=(_,S,$=0)=>{let R=[t1.x0+_*Math.cos(r)-$*Math.sin(r),S,o+_*Math.sin(r)+$*Math.cos(r)],N=D1(C,R);return[N[0],N[1]]},V=(_,S,$,R)=>{let N=[H(_,$),H(S,$),H(S,R),H(_,R)];i.moveTo(N[0][0],N[0][1]);for(let w of N.slice(1))i.lineTo(w[0],w[1]);i.closePath()},n=H(0,t1.y1),L=H(0,t1.y0),s=N0.frit,l=Math.sin(r);i.save(),i.beginPath(),V(s,a-s,t1.y0+s,t1.y1-s),i.fillStyle=`rgba(9, 10, 12, ${(.42+.4*l).toFixed(3)})`,i.fill(),i.beginPath(),V(0,a,t1.y0,t1.y1),V(s,a-s,t1.y0+s,t1.y1-s),i.fillStyle="#0d0e10",i.fill("evenodd"),i.beginPath(),V(0,a,t1.y0,t1.y1),i.clip();let d=t?.55:1,p=i.createLinearGradient(0,n[1],0,L[1]);p.addColorStop(0,`rgba(255,255,255,${((.13+.12*l)*d).toFixed(3)})`),p.addColorStop(.45,`rgba(255,255,255,${((.05+.1*l)*d).toFixed(3)})`),p.addColorStop(1,`rgba(255,255,255,${((.025+.08*l)*d).toFixed(3)})`),i.fillStyle=p,i.fillRect(n[0]-400,n[1]-10,1200,L[1]-n[1]+20);let c=H(a*.3,t1.y1),f=H(a*.75,t1.y0),v=i.createLinearGradient(c[0],c[1],f[0],f[1]);v.addColorStop(0,"rgba(255,255,255,0)"),v.addColorStop(.42,"rgba(255,255,255,0)"),v.addColorStop(.5,`rgba(255,255,255,${(.045*d).toFixed(3)})`),v.addColorStop(.62,"rgba(255,255,255,0)"),v.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=v,i.fillRect(n[0]-400,n[1]-10,1200,L[1]-n[1]+20),i.restore();let m=$2(C,[t1.x0,200,o]);for(let[_,S]of N0.hinges){let $=H(_-t1.x0,S,.5),R=N0.hingeR*m;i.beginPath(),i.ellipse($[0],$[1],Math.max(.3,R*Math.cos(r)),R,0,0,Math.PI*2),i.fillStyle="#060607",i.fill(),i.beginPath(),i.ellipse($[0]-R*.25*Math.cos(r),$[1]-R*.3,Math.max(.2,R*.45*Math.cos(r)),R*.3,0,0,Math.PI*2),i.fillStyle="rgba(255,255,255,0.12)",i.fill()}let h=v4.x-t1.x0,u=H(h,v4.y,v4.proud*.6),A=v4.w/2*m*Math.max(.12,Math.cos(r)),y=v4.h/2*m;i.save(),i.shadowColor="rgba(0,0,0,0.35)",i.shadowBlur=2.5*m,i.shadowOffsetY=1.2*m,i.beginPath(),i.roundRect(u[0]-A,u[1]-y,A*2,y*2,Math.min(y,A));let Z=i.createLinearGradient(0,u[1]-y,0,u[1]+y);Z.addColorStop(0,"#b0b1b4"),Z.addColorStop(.45,"#a6a8ab"),Z.addColorStop(1,"#888a8e"),i.fillStyle=Z,i.fill(),i.restore(),r<.6&&(i.fillStyle="rgba(34,36,40,0.85)",i.font=`600 ${(4.2*m).toFixed(2)}px "Segoe UI", Roboto, Helvetica, Arial, sans-serif`,i.textAlign="center",i.textBaseline="middle",i.fillText("Bambu Lab",u[0],u[1]+.2*m))}var C8=class C8{constructor(C){this.root=C;this.keys={floor:"",chamber:"",body:"",head:"",door:""};this.slow=!1;this.headAt="";this.amsKeys=new WeakMap;this.generation=0}reset(){this.keys={floor:"",chamber:"",body:"",head:"",door:""},this.headAt="",this.generation++}canvas(C){return this.root.querySelector(`canvas.${C}`)}density(C){let e=C.clientWidth;if(!e)return 0;let t=typeof window<"u"?Math.min(2.5,window.devicePixelRatio||1):1;return Math.max(.5,Math.min(3,e*t/S2[0]))}fit(){let C=C8.LAYERS.map(a=>this.canvas(a));if(C.some(a=>!a))return;let e=this.canvas("bl-obj"),t=this.density(e);if(!t)return;let r=Math.round(S2[0]*t),o=Math.round(S2[1]*t);if(e.width!==r||e.height!==o){for(let a of C)a.width=r,a.height=o;this.reset()}return[r,o,t]}ss(C,e,t,r){return C==="final"&&!this.slow?Math.min(2,Math.sqrt(22e5/(e*t))):Math.min(1,1.4/r)}paint(C,e,t){if(!b4())return!1;let r=this.fit();if(!r)return!0;let[o,a,H]=r,V={x:0,y:0,w:S2[0],h:S2[1]},n={x:0,y:0,w:o,h:a},L=t==="final",s=`${C.scale.toFixed(5)}|${C.cx.toFixed(2)}|${C.cy.toFixed(2)}`,l=`${o}|${e.dark}|${s}`,d=`${l}|${e.ams}|${t}`;if(d!==this.keys.floor){let m=Z3(this.canvas("bl-floor"));if(!m)return!0;y4(C,e,"floor",V,H*(L?.5:.3),m,n),this.keys.floor=d}let p=m=>m.map(h=>h.toFixed(3)).join(","),c=`${l}|${e.ams}|${e.spools.map(m=>`${p(m.col)}:${m.r.toFixed(1)}`).join(";")}|${p(e.ext.col)}:${e.ext.r.toFixed(1)}|${t}`;if(c!==this.keys.body){let m=Z3(this.canvas("bl-obj"));if(!m)return!0;let h=this.ss(t,o,a,H),u=performance.now();m.clearRect(0,0,o,a);let A=L?4:1,y=S2[1]/a;for(let Z=0;Z<A;Z++){let _=Math.round(a*Z/A),S=Math.round(a*(Z+1)/A),$=Z>0?_-2:_,R=Z<A-1?S+2:S;m.save(),m.beginPath(),m.rect(0,_,o,S-_),m.clip(),y4(C,e,"body",{x:0,y:$*y,w:S2[0],h:(R-$)*y},H*h,m,{x:0,y:$,w:o,h:R-$},!1),m.restore()}L&&performance.now()-u>500&&(this.slow=!0),this.keys.body=c}let f=`${l}|${e.bedY.toFixed(1)}|${e.print?`${e.printH.toFixed(1)}/${e.printTotal.toFixed(1)}:${p(e.printCol)}`:"-"}|${e.light}|${t}`;if(f!==this.keys.chamber){let m=Z3(this.canvas("bl-chamber"));if(!m)return!0;let h=performance.now();y4(C,e,"chamber",V,H*this.ss(t,o,a,H),m,n),L&&performance.now()-h>400&&(this.slow=!0),this.keys.chamber=f}let v=`${l}|${e.light}`;if(v!==this.keys.head){let m=Wl(C),h=this.sprite??document.createElement("canvas"),u=H*Math.min(2,Math.max(1,2/H));h.width=Math.max(1,Math.round(m.w*u)),h.height=Math.max(1,Math.round(m.h*u));let A=Z3(h);if(!A)return!0;y4(C,e,"head",m,u,A,{x:0,y:0,w:h.width,h:h.height}),this.sprite=h,this.spriteRegion=m,this.keys.head=v,this.headAt=""}return!0}paintAms(C,e){if(!b4())return;let t=C.clientWidth;if(!t)return;let r=typeof window<"u"?Math.min(2.5,window.devicePixelRatio||1):1,o=Math.max(.3,Math.min(3,t*r/p2[0])),a=Math.round(p2[0]*o),H=Math.round(p2[1]*o),V=h=>h.map(u=>u.toFixed(3)).join(","),n=`${this.generation}|${a}|${e.dark}|${e.spools.map(h=>`${V(h.col)}:${h.r.toFixed(1)}`).join(";")}`;if(C.width===a&&C.height===H&&this.amsKeys.get(C)===n)return;C.width=a,C.height=H;let L=Z3(C);if(!L)return;let s=J6();L.clearRect(0,0,a,H);let[l]=D1(s,[-k.hw,k.y0,k.hd]),[d,p]=D1(s,[k.hw,k.y0,k.hd]);L.save(),L.setTransform(o,0,0,o,0,0);let c=(l+d)/2,f=(d-l)/2,v=L.createRadialGradient(c,p,0,c,p,f);v.addColorStop(0,`rgba(0,0,0,${e.dark?.5:.28})`),v.addColorStop(.75,`rgba(0,0,0,${e.dark?.28:.14})`),v.addColorStop(1,"rgba(0,0,0,0)"),L.translate(c,p-1),L.scale(1,.07),L.translate(-c,-(p-1)),L.fillStyle=v,L.fillRect(c-f,p-1-f,f*2,f*2),L.restore();let m=this.slow?1:Math.min(2,Math.sqrt(12e5/(a*H)));y4(s,e,"ams",{x:0,y:0,w:p2[0],h:p2[1]},o*m,L,{x:0,y:0,w:a,h:H},!1),this.amsKeys.set(C,n)}head(C,e){let t=this.fit();if(!t||!this.sprite||!this.spriteRegion)return;let[r,o,a]=t,H=`${r}|${e.toFixed(2)}|${this.keys.head}`;if(H===this.headAt)return;this.headAt=H;let V=Z3(this.canvas("bl-head"));if(!V)return;V.clearRect(0,0,r,o);let n=this.spriteRegion,L=e*Gl(C);V.imageSmoothingEnabled=!0,V.drawImage(this.sprite,(n.x+L)*a,n.y*a,n.w*a,n.h*a)}door(C,e,t){let r=this.fit();if(!r)return;let[o,a,H]=r,V=`${o}|${e.toFixed(2)}|${t}|${C.scale.toFixed(5)}|${C.cx.toFixed(2)}`;if(V===this.keys.door)return;this.keys.door=V;let n=Z3(this.canvas("bl-door"));n&&(n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,o,a),n.setTransform(H,0,0,H,0,0),Ul(n,C,e,t),n.setTransform(1,0,0,1,0,0))}};C8.LAYERS=["bl-floor","bl-chamber","bl-head","bl-obj","bl-door"];var r8=C8;var mV="00M09A350100123",V1=`x1c_${mV.toLowerCase()}`,lV=`${V1}_externalspool`,mr=i=>{let C=`${V1}_ams_${i}`;return{trays:[1,2,3,4].map(e=>`sensor.${C}_tray_${e}`),humidityIndex:`sensor.${C}_humidity_index`,humidity:`sensor.${C}_humidity`,temp:`sensor.${C}_temperature`,active:`binary_sensor.${C}_active`}},M9=mr(1),ql=()=>({status:`sensor.${V1}_print_status`,stage:`sensor.${V1}_current_stage`,progress:`sensor.${V1}_print_progress`,remaining:`sensor.${V1}_remaining_time`,start:`sensor.${V1}_start_time`,end:`sensor.${V1}_end_time`,layer:`sensor.${V1}_current_layer`,layers:`sensor.${V1}_total_layer_count`,nozzle:`sensor.${V1}_nozzle_temperature`,nozzleT:`sensor.${V1}_nozzle_target_temperature`,bed:`sensor.${V1}_bed_temperature`,bedT:`sensor.${V1}_bed_target_temperature`,chamber:`sensor.${V1}_chamber_temperature`,speed:`sensor.${V1}_speed_profile`,speedSel:`select.${V1}_printing_speed`,task:`sensor.${V1}_task_name`,file:`sensor.${V1}_gcode_filename`,weight:`sensor.${V1}_print_weight`,length:`sensor.${V1}_print_length`,activeTray:`sensor.${V1}_active_tray`,coolingFan:`fan.${V1}_cooling_fan`,auxFan:`fan.${V1}_aux_fan`,chamberFan:`fan.${V1}_chamber_fan`,light:`light.${V1}_chamber_light`,pause:`button.${V1}_pause`,resume:`button.${V1}_resume`,stop:`button.${V1}_stop`,door:`binary_sensor.${V1}_door`,hms:`binary_sensor.${V1}_hms_errors`,error:`binary_sensor.${V1}_print_error`,online:`binary_sensor.${V1}_online`,firmware:`binary_sensor.${V1}_firmware`,cover:`image.${V1}_cover_image`,camera:`camera.${V1}_camera`,nozzleSet:`number.${V1}_nozzle_target_temperature`,bedSet:`number.${V1}_bed_target_temperature`,trays:M9.trays,humidityIndex:M9.humidityIndex,humidity:M9.humidity,amsTemp:M9.temp,amsActive:M9.active,ext:`sensor.${lV}_external_spool`,extActive:`binary_sensor.${lV}_active`}),Kl=[{name:"Bambu PLA Basic",type:"PLA",color:"#FFFFFFFF",colorName:"Jade White",remain:82},{name:"Bambu PLA Basic",type:"PLA",color:"#00AE42FF",colorName:"Bambu Green",remain:64},{name:"Bambu PLA Matte",type:"PLA",color:"#0A2989FF",colorName:"Marine Blue",remain:35},{name:"Bambu PETG HF",type:"PETG",color:"#C12E1FFF",colorName:"Red",remain:96}],jl=[[{name:"Bambu PLA Basic",type:"PLA",color:"#000000FF",colorName:"Black",remain:71},{name:"Bambu PLA Silk+",type:"PLA",color:"#E4BD68FF",colorName:"Gold",remain:48},{name:"Bambu PETG Translucent",type:"PETG",color:"#8FB4CCFF",colorName:"Translucent Light Blue",remain:88},void 0],[{name:"Bambu PLA Matte",type:"PLA",color:"#9D432CFF",colorName:"Terracotta",remain:57},{name:"Bambu PLA Matte",type:"PLA",color:"#61C680FF",colorName:"Grass Green",remain:22},{name:"Bambu PLA Basic",type:"PLA",color:"#F4EE2AFF",colorName:"Yellow",remain:90},{name:"Bambu PLA Basic",type:"PLA",color:"#8E9089FF",colorName:"Gray",remain:64}],[{name:"Bambu ABS",type:"ABS",color:"#FFFFFFFF",colorName:"White",remain:79},{name:"Bambu ABS",type:"ABS",color:"#000000FF",colorName:"Black",remain:33},void 0,void 0]],Ql=i=>[Kl,...jl].slice(0,Math.max(0,Math.min(4,i))),dV={name:"Generic TPU",type:"TPU",color:"#FF6A13FF",colorName:"Orange",remain:-1},Yl={name:"Empty",type:"Empty",color:"#00000000",remain:-1};function pV(i,C,e){let t=C??Yl;return{slot:i,active:e,empty:!C,color:t.color,color_name:C?.colorName??"",name:t.name,type:t.type,remain:t.remain,remain_enabled:!0,remaining_weight_g:C&&C.remain>=0?Math.round(C.remain*10):null,tray_weight:C?1e3:0,nozzle_temp_min:C?C.type==="PETG"?230:190:0,nozzle_temp_max:C?C.type==="PETG"?260:230:0,filament_diameter:1.75}}var cr=[["heatbed_preheating",6],["auto_bed_leveling",9],["heating_hotend",5],["changing_filament",6]],cV={silent:.5,standard:1,sport:1.24,ludicrous:1.66};function uV(i={}){let C=ql(),e=`X1C_${mV}`,t=w=>`${e} ${w}`,r=(w,O={})=>({translation_key:w,...O}),o={entity_category:"diagnostic"},a=(w,O,B={})=>({translation_key:O,device_id:`demo_bambu_ams${w}`,...B}),H=w=>({translation_key:w,device_id:"demo_bambu_ext"}),V=Ql(i.ams??1),n=432,L=i.simulate?"printing":"idle",s=i.simulate?187:0,l=0,d=0,p=0,c="standard",f=1,v=!0,m=i.simulate?220:27,h=i.simulate?55:25,u=()=>Math.max(0,Math.round((n-s)*11.6/60/(cV[c]??1))),A=[{entity_id:C.status,state:L==="printing"?"running":"idle",attributes:{friendly_name:t("Print status"),icon:"mdi:list-status"},reg:r("print_status")},{entity_id:C.stage,state:L==="printing"?"printing":"idle",attributes:{friendly_name:t("Current stage"),device_class:"enum",icon:"mdi:file-tree"},reg:r("stage")},{entity_id:C.progress,state:String(Math.round(s/n*100)),attributes:{friendly_name:t("Print progress"),unit_of_measurement:"%",state_class:"measurement"},reg:r("print_progress")},{entity_id:C.remaining,state:String(u()),attributes:{friendly_name:t("Remaining time"),device_class:"duration",unit_of_measurement:"min"},reg:r("remaining_time")},{entity_id:C.start,state:new Date(Date.now()-52*6e4).toISOString(),attributes:{friendly_name:t("Start time"),device_class:"timestamp"},reg:r("start_time")},{entity_id:C.end,state:new Date(Date.now()+u()*6e4).toISOString(),attributes:{friendly_name:t("End time"),device_class:"timestamp"},reg:r("end_time")},{entity_id:C.layer,state:String(s),attributes:{friendly_name:t("Current layer"),state_class:"measurement"},reg:r("current_layer")},{entity_id:C.layers,state:String(n),attributes:{friendly_name:t("Total layer count"),state_class:"measurement"},reg:r("total_layers")},...[[C.nozzle,"nozzle_temp","Nozzle temperature",m],[C.nozzleT,"target_nozzle_temp","Nozzle target temperature",i.simulate?220:0],[C.bed,"bed_temp","Bed temperature",h],[C.bedT,"target_bed_temp","Bed target temperature",i.simulate?55:0],[C.chamber,"chamber_temp","Chamber temperature",i.simulate?34:24]].map(([w,O,B,W])=>({entity_id:w,state:String(W),attributes:{friendly_name:t(B),device_class:"temperature",unit_of_measurement:"\xB0C",state_class:"measurement"},reg:r(O)})),{entity_id:C.speed,state:c,attributes:{friendly_name:t("Speed profile"),device_class:"enum",options:["silent","standard","sport","ludicrous"]},reg:r("speed_profile")},{entity_id:C.speedSel,state:i.simulate?c:"unavailable",attributes:{friendly_name:t("Printing speed"),options:["silent","standard","sport","ludicrous"],icon:"mdi:speedometer"},reg:r("printing_speed")},{entity_id:C.task,state:i.simulate?"Twisted hex vase":"",attributes:{friendly_name:t("Task name")},reg:r("subtask_name")},{entity_id:C.file,state:i.simulate?"/data/Metadata/plate_1.gcode":"",attributes:{friendly_name:t("Gcode filename")},reg:r("gcode_file")},{entity_id:C.weight,state:"86.4",attributes:{friendly_name:t("Print weight"),device_class:"weight",unit_of_measurement:"g",state_class:"measurement"},reg:r("print_weight")},{entity_id:C.length,state:"28.94",attributes:{friendly_name:t("Print length"),device_class:"distance",unit_of_measurement:"m",state_class:"measurement"},reg:r("print_length")},{entity_id:C.activeTray,state:"none",attributes:{friendly_name:t("Active tray")},reg:r("active_tray")},{entity_id:C.coolingFan,state:i.simulate?"on":"off",attributes:{friendly_name:t("Cooling fan"),percentage:i.simulate?100:0,percentage_step:10},reg:r("cooling_fan")},{entity_id:C.auxFan,state:i.simulate?"on":"off",attributes:{friendly_name:t("Aux fan"),percentage:i.simulate?70:0,percentage_step:10},reg:r("aux_fan")},{entity_id:C.chamberFan,state:i.simulate?"on":"off",attributes:{friendly_name:t("Chamber fan"),percentage:i.simulate?30:0,percentage_step:10},reg:r("chamber_fan")},{entity_id:C.light,state:"on",attributes:{friendly_name:t("Chamber light"),color_mode:"onoff",supported_color_modes:["onoff"]},reg:r("chamber_light")},{entity_id:C.pause,state:i.simulate?"unknown":"unavailable",attributes:{friendly_name:t("Pause"),icon:"mdi:pause"},reg:r("pause")},{entity_id:C.resume,state:"unavailable",attributes:{friendly_name:t("Resume"),icon:"mdi:play"},reg:r("resume")},{entity_id:C.stop,state:i.simulate?"unknown":"unavailable",attributes:{friendly_name:t("Stop"),icon:"mdi:stop"},reg:r("stop")},{entity_id:C.door,state:"off",attributes:{friendly_name:t("Door"),device_class:"door"},reg:r("door_open",o)},{entity_id:C.hms,state:"off",attributes:{friendly_name:t("HMS errors"),device_class:"problem",Count:0},reg:r("hms_errors",o)},{entity_id:C.error,state:"off",attributes:{friendly_name:t("Print error"),device_class:"problem"},reg:r("print_error",o)},{entity_id:C.online,state:"on",attributes:{friendly_name:t("Online"),device_class:"running"},reg:r("online",o)},{entity_id:C.firmware,state:"off",attributes:{friendly_name:t("Firmware"),device_class:"update"},reg:r("firmware_update",o)},{entity_id:C.cover,state:new Date().toISOString(),attributes:{friendly_name:t("Cover image")},reg:r("cover_image")},{entity_id:C.camera,state:"idle",attributes:{friendly_name:t("Camera"),frontend_stream_type:"web_rtc"},reg:r("camera")},{entity_id:C.nozzleSet,state:i.simulate?"220":"0",attributes:{friendly_name:t("Nozzle target temperature"),min:0,max:320,step:1,mode:"box",unit_of_measurement:"\xB0C",device_class:"temperature"},reg:r("target_nozzle_temperature")},{entity_id:C.bedSet,state:i.simulate?"55":"0",attributes:{friendly_name:t("Bed target temperature"),min:0,max:120,step:1,mode:"box",unit_of_measurement:"\xB0C",device_class:"temperature"},reg:r("target_bed_temperature")},...V.flatMap((w,O)=>{let B=O+1,W=mr(B),T=`${e}_AMS_${B}`;return[...w.map((D,P)=>({entity_id:W.trays[P],state:D?D.name:"Empty",attributes:{friendly_name:`${T} Tray ${P+1}`,icon:"mdi:printer-3d-nozzle",...pV(P+1,D,i.simulate===!0&&O*4+P===f)},reg:a(B,"tray",{translation_placeholders:{tray_number:String(P+1)}})})),{entity_id:W.humidityIndex,state:String([2,1,3,2][O]),attributes:{friendly_name:`${T} Humidity index`,state_class:"measurement"},reg:a(B,"humidity_index")},{entity_id:W.humidity,state:String([23,17,31,26][O]),attributes:{friendly_name:`${T} Humidity`,device_class:"humidity",unit_of_measurement:"%",state_class:"measurement"},reg:a(B,"humidity")},{entity_id:W.temp,state:String([27.4,26.8,27.9,26.5][O]),attributes:{friendly_name:`${T} Temperature`,device_class:"temperature",unit_of_measurement:"\xB0C",state_class:"measurement"},reg:a(B,"ams_temp")},{entity_id:W.active,state:i.simulate&&Math.floor(f/4)===O?"on":"off",attributes:{friendly_name:`${T} Active`,device_class:"running"},reg:a(B,"active_ams")}]}),{entity_id:C.ext,state:dV.name,attributes:{friendly_name:`${e}_ExternalSpool External spool`,icon:"mdi:printer-3d-nozzle",...pV(0,dV,!1)},reg:H("external_spool")},{entity_id:C.extActive,state:"off",attributes:{friendly_name:`${e}_ExternalSpool Active`,device_class:"running"},reg:H("active_ams")}],y=V.map(w=>w.map(O=>O?{...O}:void 0)),Z=y.flatMap((w,O)=>w.map((B,W)=>B?O*4+W:-1)).filter(w=>w>=0),_=w=>{let O=L==="printing"||L==="prepare";w.set(C.pause,O?"unknown":"unavailable"),w.set(C.resume,L==="paused"?"unknown":"unavailable"),w.set(C.stop,O||L==="paused"?"unknown":"unavailable"),w.set(C.speedSel,O?c:"unavailable")},S=(w,O)=>{y.forEach((W,T)=>{let D=mr(T+1);W.forEach((P,E)=>w.set(D.trays[E],void 0,{active:O===T*4+E})),w.set(D.active,O!==void 0&&Math.floor(O/4)===T?"on":"off")});let B=O!==void 0?y[Math.floor(O/4)]?.[O%4]:void 0;B&&O!==void 0?w.set(C.activeTray,B.name,{ams_index:Math.floor(O/4),tray_index:O%4,color:B.color,name:B.name,type:B.type,remain:B.remain,color_name:B.colorName}):w.set(C.activeTray,"none",{ams_index:void 0,tray_index:void 0,color:void 0,name:void 0,type:void 0,remain:void 0})},$=w=>{let O=L==="printing"?"running":L==="paused"?"pause":L==="prepare"?"prepare":L;w.set(C.status,O);let B=L==="printing"?"printing":L==="prepare"?cr[l][0]:L==="paused"?"paused_user":"idle";w.set(C.stage,B),w.set(C.layer,String(s)),w.set(C.progress,String(L==="finish"?100:Math.floor(s/n*100)));let W=L==="finish"||L==="idle"?0:u();w.set(C.remaining,String(W)),(L==="printing"||L==="prepare")&&w.set(C.end,new Date(Date.now()+W*6e4).toISOString()),w.set(C.nozzle,m.toFixed(0)),w.set(C.bed,h.toFixed(0)),w.set(C.speed,c),_(w)},R=w=>{L="prepare",l=0,d=0,s=0,w.set(C.task,"Twisted hex vase"),w.set(C.file,"/data/Metadata/plate_1.gcode"),w.set(C.start,new Date().toISOString()),w.set(C.nozzleT,"220"),w.set(C.bedT,"55"),w.set(C.nozzleSet,"220"),w.set(C.bedSet,"55"),w.set(C.coolingFan,"off",{percentage:0}),S(w,void 0)},N=(w,O)=>{L=O,p=0,w.set(C.nozzleT,"0"),w.set(C.bedT,"0"),w.set(C.nozzleSet,"0"),w.set(C.bedSet,"0"),w.set(C.coolingFan,"off",{percentage:0}),w.set(C.auxFan,"off",{percentage:0}),S(w,void 0)};return{platform:"bambu_lab",device:Y("demo_bambu_x1c","Bambu Lab","X1C",e,{sw_version:"01.08.02.00",hw_version:"AP05",area_id:"workshop"}),extraDevices:[...V.map((w,O)=>Y(`demo_bambu_ams${O+1}`,"Bambu Lab","AMS",`${e}_AMS_${O+1}`,{sw_version:"00.00.06.49",hw_version:"AMS08",via_device_id:"demo_bambu_x1c"})),Y("demo_bambu_ext","Bambu Lab","External Spool",`${e}_ExternalSpool`,{via_device_id:"demo_bambu_x1c"})],entities:A,service(w,O,B,W){let T=W.entity_id;if(p=Math.max(p,0),O==="button"&&B==="press")return T===C.pause&&(L==="printing"||L==="prepare")?L="paused":T===C.resume&&L==="paused"?L=s>0?"printing":"prepare":T===C.stop&&(L==="printing"||L==="paused"||L==="prepare")&&N(w,"failed"),$(w),!0;if(O==="select"&&T===C.speedSel&&B==="select_option")return L!=="printing"||(c=String(W.option),$(w)),!0;if(O==="light"&&T===C.light)return v=B==="turn_on"||B==="toggle"&&!v,w.set(C.light,v?"on":"off"),!0;if(O==="fan"){let D=B==="set_percentage"?Number(W.percentage):B==="turn_on"?Number(W.percentage??100):0;return w.set(T,D>0?"on":"off",{percentage:D}),!0}if(O==="number"&&B==="set_value"){let D=Number(W.value);return T===C.nozzleSet?(w.set(C.nozzleSet,String(D)),w.set(C.nozzleT,String(D))):T===C.bedSet&&(w.set(C.bedSet,String(D)),w.set(C.bedT,String(D))),!0}return!1},tick(w,O){let B=Number(w.get(C.nozzleT)?.state)||0,W=Number(w.get(C.bedT)?.state)||0;if(m+=Math.max(-1.5*O,Math.min(9*O,(Math.max(B,25)-m)*.5)),h+=Math.max(-.5*O,Math.min(1.8*O,(Math.max(W,24)-h)*.4)),!i.simulate){w.set(C.nozzle,m.toFixed(0)),w.set(C.bed,h.toFixed(0));return}p+=O,L==="prepare"?(d+=O,d>=cr[l][1]&&(d=0,l++,l===3&&S(w,f),l>=cr.length&&(L="printing",s=1,w.set(C.coolingFan,"on",{percentage:100}),w.set(C.auxFan,"on",{percentage:70})))):L==="printing"?(w.get(C.activeTray)?.state==="none"&&S(w,f),s=Math.min(n,s+1.25*O*(cV[c]??1)),s>=n&&(s=n,N(w,"finish"))):L==="finish"&&p>16||L==="failed"&&p>12?(L="idle",p=0):L==="idle"&&p>8&&(Z.length&&(f=Z[(Z.indexOf(f)+1)%Z.length]),R(w)),s=Math.round(s*100)/100;let T=Math.floor(s),D=s;s=T,$(w),s=D}}}var AV=["bambu_lab"];function hV(i){return/bambu/.test(i.manufacturer)&&!/ams|external spool|hotend|purifier|rack/.test(i.model)}var Xl=/bed_level|auto_bed_leveling|scanning_bed_surface|measuring_surface|inspecting_first_layer|calibrating_micro_lidar|identifying_build_plate|check_plaform|calibrating_live_view/,Jl=/changing_filament|filament_loading|filament_unloading|cleaning_nozzle_tip|calibrating_extrusion|check_material|calibrating_cutter/,ed={silent:.5,standard:1,sport:1.24,ludicrous:1.66},ur=["silent","standard","sport","ludicrous"];function fV(i){let C=Math.max(0,Math.round(i)),e=Math.floor(C/60);return e?C%60?`${e} h ${C%60} min`:`${e} h`:`${C} min`}var td=i=>{let C=Math.max(0,Math.round(i)),e=Math.floor(C/60);return e?`${e}h${String(C%60).padStart(2,"0")}m`:`${C}m`},i8=i=>i.replace(/_/g," ").replace(/^./,C=>C.toUpperCase());function vV(i){if(i==="paused_user")return"Paused by user";let C=/^paused_(.+)$/.exec(i);return C?`Paused: ${C[1].replace(/_/g," ")}`:i8(i)}var l9=class extends M1{constructor(){super(...arguments);this.primaryRole="status";this.viewBox=S2;this.defaultName="Bambu Lab X1-Carbon";this.roleSpecs={status:{domains:["sensor"],keys:["print_status"],patterns:[/_print_status$/]},stage:{domains:["sensor"],keys:["stage"],patterns:[/_current_stage$/,/_stage$/]},progress:{domains:["sensor"],keys:["print_progress"],patterns:[/_print_progress$/]},remaining:{domains:["sensor"],keys:["remaining_time"],patterns:[/_remaining_time$/]},end_time:{domains:["sensor"],keys:["end_time"],patterns:[/_end_time$/]},layer:{domains:["sensor"],keys:["current_layer"],patterns:[/_current_layer$/]},total_layers:{domains:["sensor"],keys:["total_layers"],patterns:[/_total_layer_count$/,/_total_layers$/]},nozzle_target:{domains:["sensor"],keys:["target_nozzle_temp"],patterns:[/_nozzle_target_temperature$/]},nozzle:{domains:["sensor"],keys:["nozzle_temp"],patterns:[/_nozzle_temperature$/]},bed_target:{domains:["sensor"],keys:["target_bed_temp"],patterns:[/_bed_target_temperature$/]},bed:{domains:["sensor"],keys:["bed_temp"],patterns:[/_bed_temperature$/]},chamber:{domains:["sensor"],keys:["chamber_temp"],patterns:[/_chamber_temperature$/]},speed:{domains:["sensor"],keys:["speed_profile"],patterns:[/_speed_profile$/]},speed_select:{domains:["select"],keys:["printing_speed"],patterns:[/_printing_speed$/]},task:{domains:["sensor"],keys:["subtask_name"],patterns:[/_task_name$/]},weight:{domains:["sensor"],keys:["print_weight"],patterns:[/_print_weight$/]},length:{domains:["sensor"],keys:["print_length"],patterns:[/_print_length$/]},active_tray:{domains:["sensor"],keys:["active_tray"],patterns:[/_active_tray$/]},cooling_fan:{domains:["fan"],keys:["cooling_fan"],patterns:[/_cooling_fan$/]},aux_fan:{domains:["fan"],keys:["aux_fan"],patterns:[/_aux_fan$/]},chamber_fan:{domains:["fan"],keys:["chamber_fan"],patterns:[/_chamber_fan$/]},light:{domains:["light"],keys:["chamber_light"],patterns:[/_chamber_light$/]},pause:{domains:["button"],keys:["pause"],patterns:[/_pause$/]},resume:{domains:["button"],keys:["resume"],patterns:[/_resume$/]},stop:{domains:["button"],keys:["stop"],patterns:[/_stop$/]},door:{domains:["binary_sensor"],keys:["door_open"],deviceClasses:["door"],patterns:[/_door$/]},hms:{domains:["binary_sensor"],keys:["hms_errors"],patterns:[/_hms_errors$/]},error:{domains:["binary_sensor"],keys:["print_error"],patterns:[/_print_error$/]},online:{domains:["binary_sensor"],keys:["online"],patterns:[/_online$/]},firmware:{domains:["binary_sensor"],keys:["firmware_update"],patterns:[/_firmware$/]},cover:{domains:["image"],keys:["cover_image"],patterns:[/_cover_image$/]},camera:{domains:["camera"],keys:["camera"],patterns:[/_camera$/]}};this.amsUnits=[];this.lastDraft=0;this.headX=0;this.headTo=0;this.headV=120;this.headWait=0;this.moves=[];this.probeI=0;this.stopArmed=0}static getConfigElement(){return document.createElement("bambu-x1-carbon-card-editor")}static getStubConfig(e){return w1(e,AV,hV)}getCardSize(){return 8+Math.ceil(this.rowUnits().length/2)*3}demoFixture(){return uV({simulate:!0})}defaultDevice(e){let t=j1(e,AV,hV);return t.find(r=>/x1c|x1-carbon|x1 carbon/i.test(`${e.devices?.[r]?.model??""}`))??t[0]}disconnectedCallback(){super.disconnectedCallback(),this.unRestore?.(),this.unRestore=void 0,this.ro?.disconnect(),this.ro=void 0,this.stage=void 0}afterResolve(e){this.amsUnits=[],this.extId=void 0;let t=this.deviceId?e.devices?.[this.deviceId]:void 0;if(!t)return;let r=t.name??"",o=Object.values(e.devices??{}).filter(H=>H.id!==t.id&&(H.via_device_id===t.id||!!r&&(H.name??"").startsWith(`${r}_`))),a=new Map;for(let H of Object.values(e.entities??{})){if(!H.device_id||!e.states[H.entity_id])continue;let V=a.get(H.device_id)??[];V.push({id:H.entity_id,key:H.translation_key,obj:H.entity_id.split(".")[1]??""}),a.set(H.device_id,V)}for(let H of o){let V=a.get(H.id)??[],n=H.model??"";if(/external spool/i.test(n)||/_externalspool/i.test(H.name??"")){this.extId??=V.find(d=>d.id.startsWith("sensor.")&&(d.key==="external_spool"||/_external_spool$/.test(d.obj)))?.id;continue}if(!/^ams/i.test(n)&&!/_ams_\d+$/i.test(H.name??""))continue;let L=V.filter(d=>d.id.startsWith("sensor.")&&(d.key==="tray"||/_tray_\d+$/.test(d.obj))).map(d=>({id:d.id,slot:Number(e.states[d.id]?.attributes.slot??/_tray_(\d+)$/.exec(d.obj)?.[1]??0)})).sort((d,p)=>d.slot-p.slot).map(d=>d.id),s=(d,p)=>V.find(c=>c.id.startsWith("sensor.")&&(c.key===d||p.test(c.obj)))?.id,l=Number(/_ams_(\d+)$/i.exec(H.name??"")?.[1]??this.amsUnits.length+1);this.amsUnits.push({device:H.id,index:l,model:n,trays:L,humidityIndex:s("humidity_index",/_humidity_index$/),humidity:s("humidity",/_humidity$/),temp:s("ams_temp",/_temperature$/)})}this.amsUnits.sort((H,V)=>H.index-V.index)}extraWatched(){let e=[];for(let t of this.amsUnits)e.push(...t.trays,...[t.humidityIndex,t.humidity,t.temp].filter(r=>!!r));return this.extId&&e.push(this.extId),e}spool(e,t){let r=this.h?.states[e],o=r?.attributes??{},a=typeof o.color=="string"?o.color:void 0,H=!r||!o1(r)||o.empty===!0||r.state==="Empty"||/^#?[0-9a-f]{6}00$/i.test(a??""),V=typeof o.remain=="number"&&o.remain>=0?o.remain:void 0;return{id:e,label:t,color:a?`#${a.replace("#","").slice(0,6)}`:void 0,type:o.type,name:o.name??r?.state,remain:V,active:o.active===!0,empty:H}}ams1(){let e=this.amsUnits[0];return e?e.trays.map((t,r)=>this.spool(t,`AMS ${e.index} \xB7 ${r+1}`)):[]}ext(){return this.extId?this.spool(this.extId,"External"):void 0}drawable(e){return e.trays.length>1}layout(){let e=this._config?.ams_layout??"auto";if(e==="top"||e==="row"||e==="none")return e;let t=this.amsUnits.filter(r=>this.drawable(r)).length;return t===1&&this.drawable(this.amsUnits[0])?"top":t>0?"row":"none"}showAms(){return this.layout()==="top"&&this.amsUnits.length>0&&this.drawable(this.amsUnits[0])}rowUnits(){return this.layout()==="none"?[]:this.amsUnits.filter((t,r)=>this.drawable(t)&&!(r===0&&this.showAms()))}printColor(){let e=this.ent("active_tray"),t=e&&e.state!=="none"?e.attributes.color:void 0;if(t&&/^#?[0-9a-f]{6}/i.test(t))return`#${t.replace("#","").slice(0,6)}`;for(let o of this.amsUnits)for(let a of o.trays){let H=this.spool(a,"");if(H.active&&H.color)return H.color}let r=this.ext();if(r?.active&&r.color)return r.color}phase(){let e=this.st("status");if(e===void 0)return"missing";if(!this.has("status")||e==="offline"||this.st("online")==="off"||this.st("stage")==="offline")return"offline";switch(e){case"running":return(this.num("layer")??0)>0||this.st("stage")==="printing"?"printing":"preparing";case"pause":return"paused";case"prepare":case"slicing":case"init":return"preparing";case"finish":return"finished";case"failed":return"failed";default:return"idle"}}stageName(){let e=this.ent("stage");if(!e||!o1(e)||e.state==="idle"||e.state==="printing"||e.state==="offline")return;let t=this.h?.formatEntityState?.(e);return t&&t!==e.state?t:vV(e.state)}activity(){let e=this.phase(),t=this.st("stage")??"";return e==="printing"||e==="preparing"?Xl.test(t)?"probe":Jl.test(t)?"purge":e==="preparing"?"park":"print":e==="paused"?"park":"home"}layerH(){let e=Number(this._config?.layer_height);return Number.isFinite(e)&&e>.02&&e<1.2?e:.2}heights(){let e=this.num("total_layers")??0,t=this.layerH();e*t>s9-6&&(t=(s9-6)/e);let r=e>0?e*t:90;if(this.phase()==="finished")return{full:r,done:r};let a=this.num("layer");if(a!==void 0)return{full:r,done:Math.min(r,a*t)};let H=this.num("progress")??0;return{full:r,done:r*H/100}}bedTarget(){let e=this.phase(),{full:t,done:r}=this.heights();switch(e){case"printing":case"paused":return r>.05?{y:O2-r,print:!0}:{y:O2-.3,print:!1};case"preparing":return{y:this.activity()==="probe"?O2-3:O2-10,print:!1};case"finished":return{y:Math.max(O2-s9+4,O2-t-40),print:!0};case"failed":return{y:Math.max(O2-s9+4,O2-r-12),print:r>.05};default:return{y:jH,print:!1}}}speedName(){let e=this.st("speed_select");if(e&&ur.includes(e))return e;let t=this.st("speed");return t&&ur.includes(t)?t:"standard"}hasPower(){let e=this.phase();return e==="printing"||e==="preparing"?!!this.eid("pause"):e==="paused"?!!this.eid("resume"):!1}isOn(){let e=this.phase();return e==="printing"||e==="preparing"}powerIcon(e){return e?U2:q2}powerLabel(e){return e?"Pause print":"Resume print"}togglePower(){this.press(this.isOn()?"pause":"resume")}pressable(e){let t=this.st(e);return t!==void 0&&t!=="unavailable"}press(e){let t=this.eid(e);t&&(this.setPending("job",e,8e3),this.call("button","press",{entity_id:t}))}cardTitle(){let e=super.cardTitle();if(this._config?.name||!/^[A-Z0-9]{2,8}_[0-9A-Z]{10,}$/i.test(e))return e;let t=`${this.deviceId&&this.h?.devices?.[this.deviceId]?.model||e.split("_")[0]}`.toUpperCase(),r={X1C:"X1-Carbon",X1:"X1",X1E:"X1E",P1S:"P1S",P1P:"P1P",A1:"A1",A1MINI:"A1 mini",H2D:"H2D"};return r[t]?`Bambu Lab ${r[t]}`:this.defaultName}statusText(){let e=this.phase(),t=this.num("progress");switch(e){case"missing":return"Not found";case"offline":return"Offline";case"printing":{let r=this.stageName();return`Printing${t!==void 0?` \xB7 ${this.fmt(t)} %`:""}${r?` \xB7 ${r}`:""}`}case"preparing":return this.stageName()??"Preparing";case"paused":return this.stageName()??"Paused";case"finished":return"Finished";case"failed":return"Failed";default:return"Idle"}}alerts(){let e=[],t=this.phase();if(t==="offline")return e.push({icon:h5,tone:"warn",text:"Home Assistant can't reach the printer: it's switched off, asleep or off the network."}),e;let r=this.ent("hms");if(r?.state==="on"){let a=r.attributes,H=Number(a.Count??0)||0;for(let V=1;V<=Math.min(3,Math.max(H,1));V++){let n=a[`${V}-Error`];if(!n)continue;let L=String(a[`${V}-Severity`]??"").toLowerCase();e.push({icon:p1,tone:/fatal|serious/.test(L)?"error":"warn",text:n})}e.length||e.push({icon:p1,tone:"warn",text:"The printer reports a problem (HMS). Check its screen or Bambu Handy."})}let o=this.ent("error");if(o?.state==="on"){let a=o.attributes.error;e.push({icon:p1,tone:"error",text:a?`Print error: ${a}`:"The printer reports a print error."})}if(t==="paused"){let a=this.st("stage")??"";a==="paused_filament_runout"?e.push({icon:p1,tone:"warn",text:"Paused: the filament ran out. Load more, then resume."}):a&&a!=="paused_user"&&a.startsWith("paused_")&&e.push({icon:p1,tone:"warn",text:`${this.stageName()??vV(a)}.`})}t==="failed"&&o?.state!=="on"&&e.push({icon:p1,tone:"warn",text:"The last print failed or was stopped."}),this.isTrue("door")&&(t==="printing"||t==="preparing")&&e.push({icon:vC,tone:"info",text:"The door is open."});for(let a of this.amsUnits){let H=a.humidityIndex?Number(this.h?.states[a.humidityIndex]?.state):NaN;H>=4&&e.push({icon:Q5,tone:"warn",text:`AMS ${a.index} is damp (humidity ${H} of 5): dry or change its desiccant.`})}return this.st("firmware")==="on"&&e.push({icon:q9,tone:"info",text:"A firmware update is available for the printer."}),e}temp(e){let t=this.num(e),r=this.ent(e)?.attributes.unit_of_measurement??"\xB0C";return[this.fmt(t,0),r]}targetText(e,t){let r=this.num(e);if(r!==void 0)return r>0?`Target ${this.fmt(r,0)} ${t}`:"Off"}endClock(){let e=this.ent("end_time");if(!e||!o1(e))return;let t=new Date(e.state);if(Number.isNaN(t.getTime()))return;let r=this.h?.locale?.language||void 0,o=this.h?.config?.time_zone;try{return t.toLocaleTimeString(r,{hour:"numeric",minute:"2-digit",...o?{timeZone:o}:{}})}catch{return t.toLocaleTimeString()}}stats(){let e=[],t=this.phase(),r=t==="printing"||t==="paused"||t==="preparing";if(this.ent("progress")){let o=this.num("layer"),a=this.num("total_layers");e.push({key:"progress",label:"Progress",icon:G9,value:t==="idle"?"\u2014":this.fmt(t==="finished"?100:this.num("progress"),0),unit:t==="idle"?void 0:"%",sub:a&&(r||t==="finished"||t==="failed")?`Layer ${this.fmt(o,0)} of ${this.fmt(a,0)}`:void 0,entity:this.eid("progress")})}if(this.ent("remaining")){let o=this.num("remaining"),a=this.endClock();e.push({key:"remaining",label:"Time left",icon:I9,value:r&&o!==void 0?fV(o):"\u2014",sub:r&&a?`Done at ${a}`:t==="finished"&&a?`Finished ${a}`:void 0,entity:this.eid("remaining")})}if(this.ent("nozzle")){let[o,a]=this.temp("nozzle");e.push({key:"nozzle",label:"Nozzle",icon:kC,value:o,unit:a,sub:this.targetText("nozzle_target",a),entity:this.eid("nozzle")})}if(this.ent("bed")){let[o,a]=this.temp("bed");e.push({key:"bed",label:"Bed",icon:OC,value:o,unit:a,sub:this.targetText("bed_target",a),entity:this.eid("bed")})}if(this.ent("chamber")){let[o,a]=this.temp("chamber");e.push({key:"chamber",label:"Chamber",icon:bC,value:o,unit:a,entity:this.eid("chamber")})}if(this.ent("weight")){let o=this.num("length");e.push({key:"weight",label:"Filament",icon:DC,value:t==="idle"?"\u2014":this.fmt(this.num("weight"),1),unit:t==="idle"?void 0:"g",sub:t!=="idle"&&o?`${this.fmt(o,2)} m`:void 0,entity:this.eid("weight")})}return e}fanChip(e,t){let r=this.ent(e);if(!r)return b;let o=r.state==="on",a=r.attributes.percentage;return x`<button class="chip ${o?"on":""}" ?disabled=${!o1(r)} title=${`${t} fan`} @click=${()=>this.moreInfo(r.entity_id)}>
      ${z(Y4)} ${t} <span class="state">${o?a!==void 0?`${this.fmt(a,0)} %`:"On":"Off"}</span>
    </button>`}trayButton(e){let t=e.remain,r=e.empty||!e.color?"":t!==void 0?`background: conic-gradient(${e.color} ${t*3.6}deg, color-mix(in srgb, ${e.color} 28%, transparent) 0)`:`background: ${e.color}`;return x`<button class="tray ${e.active?"active":""} ${e.empty?"empty":""}" title=${e.empty?`${e.label}: empty`:`${e.label}: ${e.name??""}`} @click=${()=>this.moreInfo(e.id)}>
      <span class="sw" style=${r}></span>
      <span>
        <div class="t">${e.empty?"Empty":e.type||e.name||"\u2014"}</div>
        <div class="s">${e.empty?e.label:t!==void 0?`${this.fmt(t,0)} %`:e.label}</div>
      </span>
    </button>`}unitHead(e){let t=e.humidityIndex?this.h?.states[e.humidityIndex]?.state:void 0,r=e.humidity?this.h?.states[e.humidity]?.state:void 0,o=[r&&isFinite(Number(r))?`${this.fmt(Number(r),0)} % RH`:"",t&&isFinite(Number(t))?`humidity ${t}/5`:""].filter(Boolean);return x`<div class="row-head"><span>${e.model&&e.model!=="AMS"?e.model:"AMS"} ${e.index}</span><span>${o.join(" \xB7 ")}</span></div>`}unitTrays(e){return x`<div class="trays ${e.trays.length===1?"one":""}">${e.trays.map((t,r)=>this.trayButton(this.spool(t,e.trays.length===1?`AMS ${e.index}`:`Slot ${r+1}`)))}</div>`}renderFilament(){let e=this.amsUnits.filter(r=>r.trays.length),t=this.ext();return!e.length&&!t?b:x`<div class="filament">
      ${e.map(r=>x`<div class="row">${this.unitHead(r)}${this.unitTrays(r)}</div>`)}
      ${t?x`<div class="row">
            <div class="row-head"><span>External spool</span></div>
            <div class="trays one">${this.trayButton(t)}</div>
          </div>`:b}
    </div>`}renderUnderStage(){let e=this.rowUnits();if(!e.length)return b;let t=/filament_loading|filament_unloading|changing_filament/.test(this.st("stage")??""),r=this.phase()==="offline";return x`<div class="amsrow ${e.length===1?"one":e.length>2?"many":""}" style=${`--n: ${e.length}`}>
      ${e.map(o=>{let a=o.trays.findIndex(n=>this.spool(n,"").active),H=`${o.model&&o.model!=="AMS"?o.model:"AMS"} ${o.index}`,V=o.humidity?Number(this.h?.states[o.humidity]?.state):NaN;return x`<div class="amsunit">
          ${LV(this.amsUnits.indexOf(o),H,a>=0&&!r?a:void 0,t,this.uid,b4())}
          <div class="amscap">${H}${Number.isFinite(V)?` \xB7 ${this.fmt(V,0)} % RH`:""}</div>
        </div>`})}
    </div>`}renderControls(){let e=this.phase(),t=e==="printing"||e==="preparing"||e==="paused",r=this.pending("job",void 0),o=this.has("speed_select")&&e==="printing",a=this.pending("speed",this.speedName()),H=ur.map(s=>({value:s,label:i8(s)})),V=this.ent("light"),n=this.pending("light",V?.state==="on"),L=Date.now()-this.stopArmed<4e3;return x`
      ${t&&(this.eid("pause")||this.eid("resume")||this.eid("stop"))?x`<div class="chips">
            ${e==="paused"?this.eid("resume")?x`<button class="chip on" ?disabled=${!this.pressable("resume")||r==="resume"} @click=${()=>this.press("resume")}>${z(q2)} Resume</button>`:b:this.eid("pause")?x`<button class="chip" ?disabled=${!this.pressable("pause")||r==="pause"} @click=${()=>this.press("pause")}>${z(U2)} Pause</button>`:b}
            ${this.eid("stop")?x`<button
                  class="chip ${L?"confirm":""}"
                  ?disabled=${!this.pressable("stop")}
                  title="Stop the print (it can't be resumed)"
                  @click=${()=>{Date.now()-this.stopArmed<4e3?(this.stopArmed=0,this.press("stop")):(this.stopArmed=Date.now(),this.requestUpdate(),setTimeout(()=>this.requestUpdate(),4100))}}
                >
                  ${z(U3)} ${L?"Tap again to stop":"Stop"}
                </button>`:b}
          </div>`:b}
      ${this.ent("speed_select")||this.ent("speed")?x`<div class="row">
            <div class="row-head"><span>Speed</span><span class="val">${o||e==="printing"?i8(a):"While printing"}</span></div>
            <aa-segmented
              .options=${H}
              .value=${a}
              label="Printing speed"
              ?disabled=${!o}
              @value-changed=${s=>{let l=s.detail.value;this.setPending("speed",l,8e3),this.call("select","select_option",{entity_id:this.eid("speed_select"),option:l})}}
            ></aa-segmented>
          </div>`:b}
      <div class="chips">
        ${V?x`<button
              class="chip ${n?"on":""}"
              ?disabled=${!o1(V)}
              @click=${()=>{this.setPending("light",!n),this.call("light",n?"turn_off":"turn_on",{entity_id:V.entity_id})}}
            >
              ${z(n?ZC:e7)} Light <span class="state">${n?"On":"Off"}</span>
            </button>`:b}
        ${this.fanChip("cooling_fan","Part")}${this.fanChip("aux_fan","Aux")}${this.fanChip("chamber_fan","Chamber")}
        ${this.eid("camera")&&!this._config?.demo?x`<button class="chip" @click=${()=>this.moreInfo(this.eid("camera"))}>${z(E9)} Camera</button>`:b}
      </div>
      ${this.renderFilament()}
    `}cam(){return JH(this.showAms())}screen(){let e=this.phase();if(e==="missing"||e==="offline")return;let[t,r]=this.temp("nozzle"),[o]=this.temp("bed"),[a]=this.temp("chamber"),H=this.num("remaining"),V=this.num("layer"),n=this.num("total_layers"),L=this.ent("cover"),s=L&&o1(L)?L.attributes.entity_picture:void 0,l=e==="printing"?"printing":e==="preparing"?"preparing":e==="paused"?"paused":e==="finished"?"done":e==="failed"?"failed":"idle",d=r.replace("\xB0","");return{mode:l,pct:this.num("progress"),layer:n?`${this.fmt(V,0)}/${this.fmt(n,0)}`:void 0,left:H!==void 0?`-${td(H)}`:void 0,task:this.st("task")||void 0,stage:e==="preparing"||e==="paused"||e==="failed"?this.stageName()??(e==="failed"?"Failed":void 0):void 0,cover:s,color:this.lastColor??this.printColor()??"#9aa0a6",nozzle:this.ent("nozzle")?`${t}\xB0${d}`:void 0,bed:this.ent("bed")?`${o}\xB0${d}`:void 0,chamber:this.ent("chamber")?`${a}\xB0${d}`:void 0}}view(){let t=this.ams1().findIndex(o=>o.active),r=this.st("stage")??"";return{cam:this.cam(),ams:this.showAms(),dark:this.dark,screen:this.screen(),activeSlot:t>=0&&this.phase()!=="offline"?t:void 0,slotBusy:/filament_loading|filament_unloading|changing_filament/.test(r)}}renderStage(){return nV(this.view(),this.uid,b4())}renderOverlay(){if(!this.ent("status"))return b;let e=this.phase(),t=this.num("progress"),r=this.num("remaining"),o=this.endClock(),a=this.num("layer"),H=this.num("total_layers"),V=this.st("task"),n,L="",s="",l=[];switch(e){case"printing":n=x`${this.fmt(t,0)}<span class="u">%</span>`,s=H?`Layer ${this.fmt(a,0)} of ${this.fmt(H,0)}`:"Printing",l=[r!==void 0?`${fV(r)} left`:"",o?`done ${o}`:""].filter(Boolean);break;case"preparing":n="Preparing",s=this.stageName()??"Getting ready";break;case"paused":n="Paused",s=t!==void 0?`${this.fmt(t,0)} %${H?` \xB7 layer ${this.fmt(a,0)} of ${this.fmt(H,0)}`:""}`:"Paused";break;case"finished":n="Done",s=o?`Finished ${o}`:"Finished";break;case"failed":n="Failed",L="dim",s=t!==void 0?`Stopped at ${this.fmt(t,0)} %`:"Stopped";break;case"offline":n="Offline",L="dim",s="Out of reach";break;default:{n="Idle";let[p,c]=this.temp("nozzle"),[f]=this.temp("bed");s="Ready to print",l=this.ent("nozzle")?[`Nozzle ${p} ${c}`,`bed ${f} ${c}`]:[]}}let d=e!=="printing"&&e!=="idle"&&e!=="offline"&&V?V:void 0;return x`<div class="hero left">
      <div class="big ${L}">${n}</div>
      <div class="cap">${s}</div>
      ${d?x`<div class="cap2 name">${d}</div>`:l.length?x`<div class="cap2">${l.map((p,c)=>x`${c?x`<span class="sep"> · </span>`:b}<span class="part">${p}</span>`)}</div>`:b}
    </div>`}handleStageTap(){return(this._config?.stage_tap??"more-info")!=="more-info"||!this.eid("camera")?!1:(this.moreInfo(this.eid("camera")),!0)}toSpool(e){return!e||e.empty?{col:[.5,.5,.5],r:0}:{col:pr(e.color,[.6,.6,.6]),r:XH(e.remain!==void 0?e.remain/100:.78)}}sceneState(){let{full:e,done:t}=this.heights(),r=this.bedTarget(),o=V=>this.toSpool(V),a=this.ams1(),H=this.ext();return{dark:this.dark,bedY:this.bedY??r.y,printH:r.print?t:0,printTotal:e,print:r.print,printCol:pr(this.lastColor??this.printColor(),[.45,.47,.5]),light:this.st("light")==="on",ams:this.showAms(),spools:[0,1,2,3].map(V=>o(a[V])),ext:o(H)}}nextMove(e,t){let{done:r,full:o}=this.heights(),a=Math.min(1,r/Math.max(1,o)),V=(o<12?56:o>70?36:56-(o-12)/58*20)*(.8+.3*Math.sin(Math.PI*Math.min(a*1.08,1))-.1*a),n=(L,s)=>L+Math.random()*(s-L);switch(e){case"print":{let L=[-V,V,-V*.94,V*.94];for(let s of L)this.moves.push([s,150*t]);for(let s=0;s<6;s++)this.moves.push([n(-V*.85,V*.85),260*t]);break}case"probe":{let L=[-90,-60,-30,0,30,60,90],s=L[this.probeI%L.length];this.probeI++,this.moves.push([s,160]),this.headWait=.35;break}case"purge":{this.moves.push([-108+n(-6,6),90]);break}case"park":this.moves.push([this.phase()==="paused"?-108:0,140]);break;default:this.moves.push([0,140])}}moveHead(e){let t=this.activity(),r=t==="print"||t==="probe"||t==="purge",o=ed[this.speedName()]??1;if(this.headWait>0){this.headWait-=e;return}if(Math.abs(this.headX-this.headTo)<.01){if(!this.moves.length){if(!r&&Math.abs(this.headX-(t==="park"&&this.phase()==="paused"?-108:0))<.01)return;this.nextMove(t,o)}let a=this.moves.shift();a&&(this.headTo=Math.max(-115,Math.min(90,a[0])),this.headV=a[1])}this.headX=C2(this.headX,this.headTo,this.headV,e)}wantsAnimation(){let e=this.activity(),t=this.bedTarget().y,r=this.isTrue("door")?92:0;return e==="print"||e==="probe"||e==="purge"||Math.abs(this.headX-this.headTo)>.01||this.moves.length>0||this.bedY!==void 0&&Math.abs(this.bedY-t)>.01||this.doorA!==void 0&&Math.abs(this.doorA-r)>.01||this.headWantsHome()}headWantsHome(){let e=this.activity(),t=e==="park"&&this.phase()==="paused"?-108:0;return(e==="park"||e==="home")&&Math.abs(this.headX-t)>.01}onFrame(e,t){let r=this.cam(),o=this.isTrue("door")?92:0;this.doorA=C2(this.doorA??o,o,190,e),this.stage?.door(r,this.doorA,this.dark);let a=this.bedTarget().y;this.bedY=C2(this.bedY??a,a,30,e);let H=Math.abs(this.bedY-a)<.001;(this.bedDrawn===void 0||Math.abs(this.bedY-this.bedDrawn)>=.25||H&&this.bedY!==this.bedDrawn)&&(H||t-this.lastDraft>80)&&(this.lastDraft=t,this.paint(H?"final":"draft")),this.moveHead(e),this.stage?.head(r,this.headX)}paint(e){if(!this.stage)return;let t=this.sceneState();this.stage.paint(this.cam(),t,e),this.bedDrawn=t.bedY}paintAmsRow(){if(!this.stage)return;let e=this.sceneState();for(let t of this.renderRoot.querySelectorAll("canvas.bl-ams")){let r=this.amsUnits[Number(t.dataset.unit)];if(!r)continue;let o=[0,1,2,3].map(a=>this.toSpool(r.trays[a]?this.spool(r.trays[a],""):void 0));this.stage.paintAms(t,{...e,spools:o})}}willUpdate(e){super.willUpdate(e);let t=this.phase();if(t==="printing"||t==="preparing"||t==="paused"){let r=this.printColor();r&&(this.lastColor=r)}else(t==="idle"||t==="offline")&&(this.lastColor=void 0);if((!this.animationsEnabled||this.bedY===void 0)&&(this.bedY=this.bedTarget().y),(!this.animationsEnabled||this.doorA===void 0)&&(this.doorA=this.isTrue("door")?92:0),!this.animationsEnabled){let r=this.activity();this.headX=r==="park"&&t==="paused"?-108:0,this.headTo=this.headX,this.moves=[]}}updated(e){super.updated(e);let t=this.cam();if(!this.stage){this.stage=new r8(this.renderRoot),this.unRestore=MV(()=>{this.stage?.reset(),this.paint("final"),this.paintAmsRow(),this.stage?.door(this.cam(),this.doorA??0,this.dark),this.stage?.head(this.cam(),this.headX)});let o=this.renderRoot.querySelector("canvas.bl-obj");o&&typeof ResizeObserver<"u"&&(this.ro=new ResizeObserver(()=>{this.paint("final"),this.paintAmsRow(),this.stage?.door(this.cam(),this.doorA??0,this.dark),this.stage?.head(this.cam(),this.headX)}),this.ro.observe(o))}this.bedY!==void 0&&Math.abs(this.bedY-this.bedTarget().y)>.001&&this.animationsEnabled||this.paint("final"),this.paintAmsRow(),this.stage.door(t,this.doorA??0,this.dark),this.stage.head(t,this.headX)}};l9.styles=[u1,b1,G`${_1(sV)}`,G`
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
        color: var(--aa-fg2);
        text-align: center;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        font-variant-numeric: tabular-nums;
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
    `];var C1={hw:163.7,hd:164.6,h:548,foot:11.5},d5=C1.hd,F5={x:-56.6,angle:20},rd=i=>Math.max(0,F5.x-i)*Math.tan(F5.angle*Math.PI/180),f1={y0:5,y1:182,lip:7.5,seam:174},o8={x:120,z:150,r:12},p5={x0:-29.6,x1:-7.5,depth:9,bevel:-56.6,step:-38.4,stepDepth:7},R2={L1:[[-163.7,24.4],[-29.6,64.8]],L2:[[-163.7,11],[-29.6,49.2]],R1:[[-7.5,86.4],[163.7,25.3]],R2:[[-29.6,62.6],[163.7,22]],R3:[[-29.6,48.5],[163.7,9.8]],tilt:{wedge:18,band:45,under:62}},_3=[[-29.6,63],[-7.5,86.4]],G1={x0:79,x1:148,y1:169.6,foot:[[79,64],[148,39.2]],r:5,proud:1.2,display:{x0:84.5,x1:143.5,y0:67,y1:163.5}};var V2={y0:f1.y1,wall:3,chamfer:13,visor:{left:[-143.1,543],right:[145.6,542],apex:[-33,495],tilt:45},grip:{y:409,z:60,r:17,out:3.5}},Ar=189.5,i1={hw:141,hd:86,z:8,y0:186.5,y1:233,wall:4,flange:5,resin:26,r:10},w3={x:145.7,r:11.5,y0:239.5,y1:250.5,post:3.6},e2={hw:114,hd:64,t:6.6,z:8},U1={posts:[[-96,28],[-57,-28],[57,-28],[96,28]],postR:3.4,gap:28,cap:{hwTop:120,hwBottom:116,h:23,hd:30},arm:{hw:20,h:16}},a8=220,$3=5,hr=152,S4=i=>Ar+i,s1={z:-138,rails:[-31,31],railHw:6.7,screw:{x:-1.5,r:4.2},top:535,towerHw:38,bolts:{y:503.7,step:61},carriage:{hw:40,h:62,y:30}},c2={x0:-152,x1:-56.6,y0:228,y1:330,z:-150,ring:{x:-110,y:280.5,r:33.5},screws:{x:-110,dx:33.4,y:[242.2,309.3]}},J={body:{x0:103,x1:124,y0:233,y1:271,z0:118,z1:150},lens:{x:111.9,y:253.2,r:7.6},box:{x0:118.8,x1:140.9,y0:272.6,y1:311,z0:124,z1:150},window:{x0:127.5,x1:134.5,y0:283.3,y1:301}},Z2=[600,460],xV=3200,gV=330;function Cd(){let i=[];for(let L of[-C1.hw-V2.grip.out,C1.hw+V2.grip.out])for(let s of[0,C1.h])for(let l of[-C1.hd,C1.hd])i.push([L,s,l]);let C=Z1({target:[0,gV,0],azimuth:0,elevation:0,distance:xV,scale:1,at:[0,0]}),e=1/0,t=-1/0,r=1/0,o=-1/0;for(let L of i){let[s,l]=D1(C,L);e=Math.min(e,s),t=Math.max(t,s),r=Math.min(r,l),o=Math.max(o,l)}let a=Z2[0]-34,H=Z2[1]-12,n=Math.min((H-12)/(o-r),(a-Z2[0]*.44)/(t-e));return Z1({target:[0,gV,0],azimuth:0,elevation:0,distance:xV,scale:n,at:[a-n*t,H-n*o]})}var id;function p9(){return id??=Cd()}var d9=(i,C)=>{let e=D1(i,C);return[e[0],e[1]]};function fr(i,C,e,t){let r=d9(i,C),o=d9(i,[C[0]+e[0],C[1]+e[1],C[2]+e[2]]),a=d9(i,[C[0]+t[0],C[1]+t[1],C[2]+t[2]]);return{o:r,u:[o[0]-r[0],o[1]-r[1]],v:[a[0]-r[0],a[1]-r[1]]}}var bV=(i,C=.2)=>fr(i,[0,0,d5+C],[1,0,0],[0,-1,0]),vr=(i,C,e=.3)=>fr(i,[C,0,d5-rd(C)+e],[1,0,Math.tan(F5.angle*Math.PI/180)],[0,-1,0]),yV=i=>fr(i,[G1.display.x0,G1.display.y1,d5+G1.proud+.15],[1,0,0],[0,-1,0]),c9=(i,C)=>i[0][1]+(i[1][1]-i[0][1])*(C-i[0][0])/(i[1][0]-i[0][0]),Cv={front:{w:1024,h:1024,cam:Z1({target:[0,300,d5],azimuth:0,elevation:0,distance:3e3,scale:1.81,at:[469.5,1011-300*1.81]})}};var W0=i=>i.toFixed(3),SV=i=>`matrix(${W0(i.u[0])} ${W0(i.u[1])} ${W0(i.v[0])} ${W0(i.v[1])} ${W0(i.o[0])} ${W0(i.o[1])})`,od="'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",xr=(i,C)=>`${SV(i)} scale(${W0(1/1.81)}) translate(${W0(-(469.5+1.81*C))} -1011)`,ad=i=>i.map(([C,e])=>`${C},${e}`).join(" ");function gr(i,C,e,t,r,o,a,H,V){let n=[],L=V*(t-e);for(let s=r;s<o+a-L;s+=a)n.push(`M${e} ${s.toFixed(2)}L${t} ${(s+L).toFixed(2)}V${(s+L+H).toFixed(2)}L${e} ${(s+H).toFixed(2)}Z`);return g`<clipPath id=${i}><polygon points=${ad(C)} /></clipPath><path d=${n.join("")} clip-path=${`url(#${i})`} />`}var Hd=i=>g`
  <circle cx="211" cy="88.5" r="2.9" />
  <path class="ln" d="M211 88.5L330 176L352.6 198.5V345L323.4 373.5V598.5L352.7 628V648" />
  <polygon points="322.4,397 328.6,404 328.6,561 322.4,568" />
  <circle cx="352.7" cy="648.5" r="2.9" />
  <polygon points="347,177.4 358,177.4 353.6,186.6" />
  ${gr(`${i}-hl`,[[320,195],[343.3,195],[348.7,200.7],[348.7,326],[322,363],[320,363]],319,350,185.25,363,19,5.6,-.75)}`,Vd=i=>g`
  <circle cx="734" cy="76.5" r="3.1" />
  <path class="ln" d="M734 76.5L504 186L480.3 216.5V326.7L505.2 351V465L479.6 490.5V648" />
  <circle cx="479.6" cy="650.3" r="2.9" />
  <polygon points="510,166 527,155 531,155 531,216 510,216" />
  <polygon points="471,193.4 481,193.4 474.6,202.6" />
  <path d="M491 218H529V228.5H491Z
    M491 234H529V240H491Z M491 234H499.5V263H491Z M506.5 234H514.5V263H506.5Z M520 234H529V263H520Z M491 254H514.5V263H491Z
    M491 270H529V275.5H491Z M512 275.5L521 275.5L530 289V297.5H524Z M503 275.5L512 275.5L497.5 299H490V294.5Z" />
  ${gr(`${i}-hr`,[[485,489],[511,463],[513.3,463],[513.3,641.7],[485,641.7]],484,514,476.4,642,19.1,6,-.8)}`,nd=i=>g`
  <g class="frame">
    <polygon points="197,707 257,707 257,895 245,895 245,712.5 203,712.5 203,736 197,736" />
    <polygon points="196,926.5 242,895 257,895 257,897.5 211,929 201,935 196,935" />
    ${gr(`${i}-hg`,[[196,738],[204,738],[204,905],[196,912]],195,205,741,912,17.6,4.2,-1.45)}
  </g>
  <text class="name" transform="translate(209.5 728) rotate(90)" font-size="41" font-weight="700" textLength="165" lengthAdjust="spacingAndGlyphs">ELEGOO</text>
  <text class="slogan" transform="translate(248.2 729) rotate(90)" font-size="8.2" font-weight="600" textLength="163" lengthAdjust="spacingAndGlyphs">Create The Future · Innovation At Your Fingertips</text>`,c5=G1.display.x1-G1.display.x0,ZV=G1.display.y1-G1.display.y0,m9="#3fbf5a";function Ld(i,C){return i.length>C?`${i.slice(0,C-1)}\u2026`:i}var _V=i=>g`
  <rect x="5" y="5.6" width="1.6" height="3.4" rx="0.7" fill=${m9} />
  <circle cx="5.8" cy="9.3" r="1.1" fill=${m9} />
  ${i.temp?g`<text x="8.6" y="9.6" font-size="2.7" fill="#e6e7e9">${i.temp}</text>`:b}
  <path d="M50.4 9.6 l1.6 -1.7 a2.4 2.4 0 0 0 -3.2 0 z M47.6 6.9 a4.2 4.2 0 0 1 4.8 0" fill="#c9ccd1" stroke="#c9ccd1" stroke-width="0.35" />
  <rect x="43" y="7" width="3" height="2.4" rx="0.5" fill="none" stroke="#c9ccd1" stroke-width="0.4" />`;function H8(i,C,e,t){return g`<rect x=${i} y=${C} width="26.6" height="37.4" rx="2" fill="#26282b" stroke="#34373b" stroke-width="0.25" />
    <g transform=${`translate(${i+13.3} ${C+15.5})`}>${t}</g>
    <text x=${i+13.3} y=${C+29.3} font-size="2.6" fill="#e9eaec" text-anchor="middle">${e}</text>`}var sd=g`<g fill="none" stroke="#9ea3a9" stroke-width="0.5">
    <rect x="-6" y="-4.6" width="12" height="3.6" rx="0.6" />
    <path d="M-4.2 -4.6 v-1.6 h8.4 v1.6 M-8 3.2 h16 M-6.6 3.2 v-1.8 M6.6 3.2 v-1.8 M-3.5 3.2 v-1.2 M0 3.2 v-1.2 M3.5 3.2 v-1.2" />
  </g>`,Md=g`<g transform="rotate(45)">
    <rect x="-1" y="-8" width="2" height="12" rx="0.6" fill="#d9dce0" />
    <rect x="-1.5" y="1.5" width="3" height="6.5" rx="1" fill=${m9} />
  </g>
  <g transform="rotate(-45)">
    <rect x="-1" y="-5" width="2" height="12.5" rx="0.6" fill="#d9dce0" />
    <path d="M-3 -5.5 a3 3 0 1 1 6 0 l-1.4 0.2 v-2.2 h-3.2 v2.2 z" fill="#d9dce0" />
  </g>`,ld=g`<circle r="4.4" fill="none" stroke="#c6c9cd" stroke-width="2.6" stroke-dasharray="1.7 1.75" />
  <circle r="3.6" fill="#c6c9cd" /><circle r="1.6" fill="#26282b" />`,dd=g`<rect x="-6" y="-4.4" width="12" height="2.6" rx="1.3" fill="none" stroke="#9ea3a9" stroke-width="0.45" />
  <circle cx="-4.4" cy="-3.1" r="2" fill="#d9dce0" />
  <rect x="-6" y="1.8" width="12" height="2.6" rx="1.3" fill=${m9} />
  <circle cx="4.4" cy="3.1" r="2" fill="#f2f3f4" />`,pd=i=>g`${_V(i)}
  ${H8(2,16,"Print",sd)}${H8(30.9,16,"Tool",Md)}
  ${H8(2,55.8,"Settings",ld)}${H8(30.9,55.8,"Device info",dd)}`;function cd(i,C,e,t,r){let o=C+t/2,a=e+r*.16,H=e+r*.86;return g`<rect x=${C} y=${e} width=${t} height=${r} rx="2" fill="#26282b" />
    <rect x=${o-t*.3} y=${a-1.6} width=${t*.6} height="1.6" rx="0.4" fill="#8d9298" />
    <path d=${`M ${o-t*.13} ${a} L ${o+t*.13} ${a} C ${o+t*.2} ${a+r*.25}, ${o+t*.06} ${H-r*.2}, ${o+t*.11} ${H} L ${o-t*.11} ${H} C ${o-t*.06} ${H-r*.2}, ${o-t*.2} ${a+r*.25}, ${o-t*.13} ${a} Z`}
      fill=${i} opacity="0.92" />`}function md(i,C){let e=Math.max(0,Math.min(100,i.mode==="done"?100:i.pct??0)),t=i.mode==="paused"?"#f2a33a":i.mode==="stopped"?"#e5484d":m9,r=i.mode==="preparing"?"Preparing":i.mode==="done"?"Completed":i.mode==="stopped"?"Stopped":i.mode==="paused"?"Paused":`${Math.round(e)}%`,o=i.mode==="printing"?8:5.2,a=14,H=30;return g`${_V(i)}
    ${i.cover?g`<rect x="2" y=${a} width=${c5-4} height=${H} rx="2" fill="#26282b" />
          <clipPath id=${`${C}-thumb`}><rect x="2" y=${a} width=${c5-4} height=${H} rx="2" /></clipPath>
          <image href=${i.cover} x="2" y=${a} width=${c5-4} height=${H} preserveAspectRatio="xMidYMid meet" clip-path=${`url(#${C}-thumb)`} />`:cd(i.resin,2,a,c5-4,H)}
    ${i.file?g`<text x="3" y="50" font-size="2.6" fill="#c9ccd1">${Ld(i.file,26)}</text>`:b}
    <text x="3" y="60" font-size=${o} font-weight="600" fill=${i.mode==="printing"?"#fff":t}>${r}</text>
    ${i.left&&(i.mode==="printing"||i.mode==="paused")?g`<text x=${c5-3} y="60" font-size="2.8" fill="#c9ccd1" text-anchor="end">${i.left}</text>`:b}
    <rect x="3" y="63" width=${c5-6} height="1.8" rx="0.9" fill="#33373c" />
    <rect x="3" y="63" width=${(c5-6)*e/100} height="1.8" rx="0.9" fill=${t} />
    <text x="3" y="70" font-size="2.6" fill="#9aa0a8">${i.mode==="preparing"?i.stage??"Getting ready":i.layer?`Layer ${i.layer}`:""}</text>
    ${i.mode==="printing"||i.mode==="paused"||i.mode==="preparing"?g`<rect x="2" y="76" width="26.6" height="16.4" rx="2" fill="#26282b" />
          <rect x="30.9" y="76" width="26.6" height="16.4" rx="2" fill="#26282b" />
          ${i.mode==="paused"?g`<path d="M13.3 81 l4.6 3.2 l-4.6 3.2 z" fill="#e9eaec" />`:g`<rect x="12.6" y="81" width="1.5" height="6.4" fill="#e9eaec" /><rect x="16" y="81" width="1.5" height="6.4" fill="#e9eaec" />`}
          <rect x="41.8" y="81.8" width="4.8" height="4.8" rx="0.5" fill="#e5484d" />`:g`<rect x="2" y="76" width=${c5-4} height="16.4" rx="2" fill="#26282b" />
          <text x=${c5/2} y="85.6" font-size="2.8" fill="#e9eaec" text-anchor="middle">Back to home</text>`}`}function ud(i,C){return g`<g class="el-ui">
    <rect x="0" y="0" width=${c5} height=${ZV} rx="0.6" fill="#0b0c0e" />
    ${i.mode==="home"?pd(i):md(i,C)}
  </g>`}function Ad(i){return g`<defs>
      <linearGradient id=${`${i}-glare`} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stop-color="#fff" stop-opacity="0.1" />
        <stop offset="0.15" stop-color="#fff" stop-opacity="0.16" />
        <stop offset="0.35" stop-color="#fff" stop-opacity="0.13" />
        <stop offset="0.48" stop-color="#fff" stop-opacity="0.05" />
        <stop offset="1" stop-color="#fff" stop-opacity="0.01" />
      </linearGradient>
    </defs>
    <rect class="el-glare" x="0" y="0" width=${c5} height=${ZV} rx="0.6" fill=${`url(#${i}-glare)`} />`}var hd=g`<path class="el-mark" d="M58.4 121.4 c-1.1 -1.35 -2.8 -1.35 -2.8 0 s1.7 1.35 2.8 0 s2.8 -1.35 2.8 0 s-1.7 1.35 -2.8 0 z" fill="none" stroke-width="0.55" />`;function fd(i,C,e){let t=d9(i,[0,i1.y1,i1.z+i1.hd]),r=$2(i,[0,i1.y1,i1.z]);return g`<svg class="el-glow" viewBox=${`0 0 ${e[0]} ${e[1]}`} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs>
      <radialGradient id=${`${C}-uv`}>
        <stop offset="0" stop-color="#b07cff" stop-opacity="0.95" />
        <stop offset="0.45" stop-color="#7d4dff" stop-opacity="0.5" />
        <stop offset="1" stop-color="#5a2cff" stop-opacity="0" />
      </radialGradient>
      <clipPath id=${`${C}-rim`}><rect x="0" y="0" width=${e[0]} height=${t[1]} /></clipPath>
    </defs>
    <ellipse cx=${t[0]} cy=${t[1]} rx=${(i1.hw+14)*r} ry=${78*r} fill=${`url(#${C}-uv)`} clip-path=${`url(#${C}-rim)`} />
  </svg>`}function wV(i,C,e){let[t,r]=i.size??Z2,o=i.cam;return x`<canvas class="el-floor"></canvas>
    <canvas class="el-inside"></canvas>
    <canvas class="el-plate"></canvas>
    <canvas class="el-near"></canvas>
    ${e?fd(o,C,[t,r]):b}
    <canvas class="el-obj"></canvas>
    <svg class="el-top ${i.dark?"el-dark":""}" viewBox=${`0 0 ${t} ${r}`} preserveAspectRatio="xMidYMid meet" role="img"
      aria-label="ELEGOO Saturn 4 Ultra 16K resin 3D printer" font-family=${od}>
      ${e?g`
          <g class="el-print" transform=${xr(vr(o,-100,.4),-100)}>${Hd(C)}</g>
          <g class="el-print" transform=${xr(bV(o,.4),0)}>${Vd(C)}</g>
          <g class="el-logo" transform=${xr(vr(o,-134,.3),-134)}>${nd(C)}</g>
          <g class="el-screen" transform=${SV(yV(o))}>
            ${i.screen?ud(i.screen,C):b}
            ${Ad(C)}
            ${hd}
          </g>`:g`<text x=${t/2} y=${r/2} text-anchor="middle" font-size="12" fill="currentColor" opacity="0.6">3D view needs WebGL</text>`}
    </svg>`}var $V=`
  .el-print { fill: #fff; opacity: 0.93; }
  .el-print .ln { fill: none; stroke: #fff; stroke-width: 2.4; stroke-linejoin: miter; }
  .el-logo .frame { fill: #f4f5f6; }
  .el-logo .name { fill: #121314; }
  .el-logo .slogan { fill: #1b1c1e; }
  .el-mark { stroke: #c9ccd1; opacity: 0.85; }
  .el-glare { pointer-events: none; }
  .el-dark .el-glare { opacity: 0.5; }
  .el-glow { mix-blend-mode: screen; opacity: 0; pointer-events: none; }
`;var m1=(i,C,e)=>`vec3(${M(i)}, ${M(C)}, ${M(e)})`,vd=(i,C)=>[i[0]-C[0],i[1]-C[1],i[2]-C[2]],xd=(i,C)=>i[0]*C[0]+i[1]*C[1]+i[2]*C[2],gd=(i,C)=>[i[1]*C[2]-i[2]*C[1],i[2]*C[0]-i[0]*C[2],i[0]*C[1]-i[1]*C[0]],O3=i=>{let C=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/C,i[1]/C,i[2]/C]},A9=(i,C)=>[i[0],i[1],i[2],xd(i,C)],kV=(i,C,e)=>(i[3]-i[0]*C-i[1]*e)/i[2];function h9(i,C,e){let t=O3(vd(C,i)),r=O3([-t[2],0,t[0]]);r[2]<0&&(r=[-r[0],-r[1],-r[2]]);let o=O3(gd(t,r));o[1]>0&&(o=[-o[0],-o[1],-o[2]]);let a=e*Math.PI/180;return A9(O3([r[0]*Math.cos(a)+o[0]*Math.sin(a),r[1]*Math.cos(a)+o[1]*Math.sin(a),r[2]*Math.cos(a)+o[2]*Math.sin(a)]),i)}var n8=F5.angle*Math.PI/180,IV=A9([-Math.sin(n8),0,Math.cos(n8)],[F5.x,0,d5]),bd=A9(O3([p5.stepDepth,0,p5.step-p5.bevel]),[p5.bevel,0,d5]),f9=(i,C,e=i[0][0],t=i[1][0])=>[[e,c9(i,e),kV(C,e,c9(i,e))],[t,c9(i,t),kV(C,t,c9(i,t))]],yd=[0,0,1,d5],OV=f9(R2.L1,IV,R2.L1[0][0],F5.x),NV=h9(OV[0],OV[1],R2.tilt.band),TV=f9(R2.L2,NV),Sd=h9(TV[0],TV[1],R2.tilt.under),RV=f9(R2.R1,yd),WV=h9(RV[0],RV[1],R2.tilt.wedge),PV=f9(R2.R2,WV),GV=h9(PV[0],PV[1],R2.tilt.band),FV=f9(R2.R3,GV),Zd=h9(FV[0],FV[1],R2.tilt.under),BV=(()=>{let i=(_3[1][1]-_3[0][1])/(_3[1][0]-_3[0][0]);return A9(O3([i,-1,0]),[_3[0][0],_3[0][1],0])})(),_d=(()=>{let[[i,C],[e,t]]=G1.foot;return A9(O3([(t-C)/(e-i),-1,0]),[i,C,0])})(),[EV,DV,s0]=[V2.visor.left,V2.visor.right,V2.visor.apex],UV=(DV[1]-s0[1])/(DV[0]-s0[0]),qV=(EV[1]-s0[1])/(s0[0]-EV[0]),br=1/Math.tan(V2.visor.tilt*Math.PI/180),wd=1/Math.hypot(1,br,Math.max(qV,UV)+Math.tan(n8)*br),B5=i=>`vec4(${i.map(M).join(", ")})`,zV=i=>`(${M(i[0][1])} + (p.x - ${M(i[0][0])}) * ${M((i[1][1]-i[0][1])/(i[1][0]-i[0][0]))})`,V8=150,k3={apex:[-8,459],slopeR:(525.4-459)/155,slopeL:66/138},$d=e2.z+e2.hd+4,u9=(i,C,e)=>`
vec2 ${i}(vec3 ro, vec3 rd, float tmin, float tmax, float pix) {
  float t = tmin;
  vec2 h = vec2(1e5, 0.0);
  for (int i = 0; i < ${e}; i++) {
    vec3 p = ro + rd * t;
    h = ${C}(p);
    float eps = max(0.02, pix * t);
    if (abs(h.x) < eps && h.y > 0.0) return vec2(t, h.y);
    t += h.x > 0.0 ? max(h.x * 0.9, eps * 0.5) : h.x * 0.9;
    if (t > tmax) return vec2(-1.0, 0.0);
  }
  return h.x < 2.0 && h.x > -0.5 && h.y > 0.0 ? vec2(t, h.y) : vec2(-1.0, 0.0);
}
vec3 ${i}N(vec3 p, float e) {
  const vec2 k = vec2(1.0, -1.0);
  return normalize(k.xyy * ${C}(p + k.xyy * e).x + k.yyx * ${C}(p + k.yyx * e).x + k.yxy * ${C}(p + k.yxy * e).x + k.xxx * ${C}(p + k.xxx * e).x);
}
float ${i}AO(vec3 p, vec3 n) {
  float occ = 0.0;
  float sca = 1.0;
  for (int i = 0; i < 5; i++) {
    float hh = 0.8 + 6.0 * float(i);
    float d = ${C}(p + n * hh).x;
    occ += (hh - d) * sca;
    sca *= 0.7;
  }
  return clamp(1.0 - 0.035 * occ, 0.0, 1.0);
}
float ${i}Shadow(vec3 ro, vec3 rd, float tmax, float k) {
  float res = 1.0;
  float t = 1.0;
  for (int i = 0; i < 96; i++) {
    float h = ${C}(ro + rd * t).x;
    res = min(res, k * h / t);
    if (res < 0.002) return 0.0;
    t += clamp(h, 0.5, 9.0);
    if (t > tmax) break;
  }
  res = clamp(res, 0.0, 1.0);
  return res * res * (3.0 - 2.0 * res);
}
`,kd=()=>`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
${B0}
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
const float FRONT = ${M(d5)};

/** The front's surfaces, as solid (negative inside): square on the right, turned back on the left. */
float frontR(vec3 p) {
  return p.z - FRONT;
}
float frontL(vec3 p) {
  return max(p.z - FRONT, pl(p, ${B5(IV)}));
}
/** The visor's V on the front, as on the front picture: its height at x. */
float visorLine(float x) {
  return x > ${M(s0[0])} ? ${M(s0[1])} + (x - ${M(s0[0])}) * ${M(UV)} : ${M(s0[1])} + (${M(s0[0])} - x) * ${M(qV)};
}
/**
 * How far above the visor a point is (positive: cut away). It meets the
 * front's two faces along the V exactly, and leans back from there; over the
 * spine it's whole (the recesses stop at the V).
 */
float visorAt(vec3 p) {
  float zf = FRONT - max(0.0, ${M(F5.x)} - p.x) * ${M(Math.tan(n8))};
  return (p.y - visorLine(p.x) - (zf - p.z) * ${M(br)}) * ${M(wd)};
}
/**
 * The recess left of the channel, to cut away: the bevel, then the step
 * (under the visor's V). It's what's in front of both the bevel's plane and
 * the step's (the bevel is the shallower left of the step, the step right of
 * it): one convex piece, so no seam where they meet.
 */
float cutLeft(vec3 p) {
  return max(max(-pl(p, ${B5(bd)}), ${M(d5-p5.stepDepth)} - p.z), p.y - visorLine(p.x));
}
/** The spine's channel, to cut away (on the base it ends on a slant near the bottom; on the cover, at the visor's V). */
float cutChannel(vec3 p, bool foot) {
  float c = max(max(max(X0 - p.x, p.x - X1), ${M(d5-p5.depth)} - p.z), p.y - visorLine(p.x));
  return foot ? max(c, pl(p, ${B5(BV)})) : c;
}
/** A solid with this front, split at the channel's left edge. */
float withFront(float box, vec3 p, bool base) {
  float l = max(max(box, frontL(p)), -cutLeft(p));
  float r = max(max(box, frontR(p)), -cutChannel(p, base));
  if (base) {
    l = max(l, max(pl(p, ${B5(NV)}), pl(p, ${B5(Sd)})));
    r = max(r, max(pl(p, ${B5(WV)}), max(pl(p, ${B5(GV)}), pl(p, ${B5(Zd)}))));
  }
  return min(max(l, p.x - X0), max(r, X0 - p.x));
}

// ---- the body ----------------------------------------------------------------------------------------
float sdBase(vec3 p) {
  float box = rbox(p, ${m1(0,(f1.y0+f1.y1)/2,0)}, ${m1(C1.hw,(f1.y1-f1.y0)/2,C1.hd)}, 2.0);
  // (its lip, the seam under it and the crevice under the cover are shading: see shadeBody)
  return withFront(box, p, true);
}

/** The cover as a solid (its walls are the outer 3 mm of it). */
float sdCoverSolid(vec3 p) {
  float box = sdBox(p - ${m1(0,(V8+C1.h)/2,0)}, ${m1(C1.hw,(C1.h-V8)/2,C1.hd)});
  float d = withFront(box, p, false);
  d = max(d, (abs(p.x) - ${M(C1.hw-V2.chamfer)} + p.y - ${M(C1.h)}) * 0.7071);
  return max(d, visorAt(p));
}
/**
 * The same solid for points inside it: each side of the spine's left edge
 * with its own front. (sdCoverSolid's union of the two sides keeps every
 * point near the split within a few mm of "the surface", so its walls' inner
 * face would vanish there.)
 */
float sdCoverIn(vec3 p) {
  float box = sdBox(p - ${m1(0,(V8+C1.h)/2,0)}, ${m1(C1.hw,(C1.h-V8)/2,C1.hd)});
  float d = p.x < X0 ? max(max(box, frontL(p)), -cutLeft(p)) : max(max(box, frontR(p)), -cutChannel(p, false));
  d = max(d, (abs(p.x) - ${M(C1.hw-V2.chamfer)} + p.y - ${M(C1.h)}) * 0.7071);
  return max(d, visorAt(p));
}
/** The cover's walls, open at the bottom where it stands on the base. */
float sdCover(vec3 p) {
  return max(abs(sdCoverSolid(p) + ${M(V2.wall/2)}) - ${M(V2.wall/2)}, ${M(f1.y1-1)} - p.y);
}

float sdScreen(vec3 p) {
  vec2 c = vec2(${M((G1.x0+G1.x1)/2)}, ${M((G1.foot[1][1]-4+G1.y1)/2)});
  float d2 = sdRRect(p.xy - c, vec2(${M((G1.x1-G1.x0)/2)}, ${M((G1.y1-G1.foot[1][1]+4)/2)}), ${M(G1.r)});
  d2 = max(d2, pl(vec3(p.xy, 0.0), ${B5(_d)}));
  return extrude(d2, p.z, FRONT - 1.0, FRONT + ${M(G1.proud)}, 0.6);
}

vec2 mapBody(vec3 p) {
  float bb = sdBox(p - ${m1(0,C1.h/2,0)}, ${m1(C1.hw+8,C1.h/2+4,C1.hd+6)});
  if (bb > 10.0) return vec2(bb, 0.0);
  vec2 res = vec2(1e5, 0.0);
  if (p.y < ${M(f1.y1+6)}) {
    res = vec2(sdBase(p), M_BASE);
    vec3 ft = vec3(abs(p.x) - ${M(o8.x)}, p.y, abs(p.z) - ${M(o8.z)});
    res = opU(res, vec2(extrude(length(ft.xz) - ${M(o8.r)}, ft.y, 0.0, ${M(C1.foot+2)}, 2.0), M_FOOT));
    res = opU(res, vec2(sdScreen(p), M_SCREEN));
  }
  if (p.y > ${M(f1.y1-8)}) {
    res = opU(res, vec2(sdCover(p), M_SMOKE));
    // the pivots the cover lifts on, one each side
    float gp = extrude(length(p.yz - vec2(${M(V2.grip.y)}, ${M(V2.grip.z)})) - ${M(V2.grip.r)}, abs(p.x), ${M(C1.hw-2)}, ${M(C1.hw+V2.grip.out)}, 1.5);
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
  if (!hit || (ro + rd * t).y < ${M(f1.y1-.5)}) return -1.0;
  // (well past it: start any nearer the wall's inner face and the far
  // walls' distance there is within a pixel's, a hit)
  for (int i = 0; i < 16; i++) {
    float d = sdCoverIn(ro + rd * t) + ${M(V2.wall+1.5)};
    if (d < 0.0) break;
    t += max(d, 0.4);
  }
  return t;
}

// ---- inside --------------------------------------------------------------------------------------------
/** What stands inside the cover (not the cover itself: it lets the room's light in). */
vec2 mapInner(vec3 p) {
  // the deck: the base's top under the cover, the LCD's frame round the vat
  vec2 res = vec2(sdBox(p - ${m1(0,f1.y1-6,0)}, ${m1(C1.hw-3,6,C1.hd-3)}), M_DECK);
  // the vat: its walls, the release film for a floor, a flange round its top
  vec3 q = p - ${m1(0,0,i1.z)};
  float vb = sdBox(q - ${m1(0,(i1.y0+i1.y1)/2,0)}, ${m1(i1.hw+i1.flange+2,(i1.y1-i1.y0)/2+2,i1.hd+i1.flange+2)});
  if (vb < 6.0) {
    float inner = extrude(sdRRect(q.xz, ${`vec2(${M(i1.hw-i1.wall)}, ${M(i1.hd-i1.wall)})`}, ${M(i1.r-i1.wall)}), q.y, ${M(Ar)}, ${M(i1.y1+20)}, 0.5);
    float vat = max(extrude(sdRRect(q.xz, ${`vec2(${M(i1.hw)}, ${M(i1.hd)})`}, ${M(i1.r)}), q.y, ${M(i1.y0)}, ${M(i1.y1)}, 1.2), -inner);
    float fl = max(extrude(sdRRect(q.xz, ${`vec2(${M(i1.hw+i1.flange)}, ${M(i1.hd+i1.flange)})`}, ${M(i1.r+i1.flange)}), q.y, ${M(i1.y1-3)}, ${M(i1.y1)}, 0.8), -inner);
    res = opU(res, vec2(min(vat, fl), M_VAT));
  } else res.x = min(res.x, vb);
  // the knurled knobs that hold it down, on their posts
  vec3 kq = vec3(abs(p.x) - ${M(w3.x)}, p.y, p.z - ${M(i1.z)});
  float ka = atan(kq.z, kq.x);
  float knurl = ${M(w3.r)} - 0.7 * smoothstep(0.2, 0.8, 0.5 + 0.5 * cos(ka * 22.0));
  res = opU(res, vec2(extrude(length(kq.xz) - knurl, kq.y, ${M(w3.y0)}, ${M(w3.y1)}, 1.2) * 0.6, M_KNOB));
  res = opU(res, vec2(extrude(length(kq.xz) - ${M(w3.post)}, kq.y, ${M(i1.y1-1)}, ${M(w3.y0+1)}, 0.5), M_RAIL));
  // the Z axis at the back: the black tower, two rails on it, the lead screw between them
  float zt = sdBox(p - ${m1(0,(f1.y1+s1.top)/2,s1.z-12)}, ${m1(s1.towerHw+6,(s1.top-f1.y1)/2+6,22)});
  if (zt < 4.0) {
    res = opU(res, vec2(rbox(p, ${m1(0,(f1.y1+s1.top+2)/2,s1.z-14)}, ${m1(s1.towerHw,(s1.top+2-f1.y1)/2,6)}, 1.5), M_BLACK));
${s1.rails.map(i=>`    res = opU(res, vec2(rbox(p, ${m1(i,(f1.y1+s1.top)/2,s1.z-4)}, ${m1(s1.railHw,(s1.top-f1.y1)/2,5)}, 1.0), M_RAIL));`).join(`
`)}
    vec2 sc = p.xz - vec2(${M(s1.screw.x)}, ${M(s1.z+4)});
    float thread = ${M(s1.screw.r)} - (gFine ? 0.55 * (0.5 + 0.5 * sin(p.y * 3.1416)) : 0.275);
    res = opU(res, vec2(max(length(sc) - thread, abs(p.y - ${M((f1.y1+s1.top+2)/2)}) - ${M((s1.top+2-f1.y1)/2)}) * 0.5, M_SCREW));
  } else res.x = min(res.x, zt);
  // the panel on the back wall, at the left
  res = opU(res, vec2(rbox(p, ${m1((c2.x0+c2.x1)/2,(c2.y0+c2.y1)/2,c2.z-4)}, ${m1((c2.x1-c2.x0)/2,(c2.y1-c2.y0)/2,4)}, 2.0), M_PANEL));
  // the AI camera, low at the front right, and the box above it
  res = opU(res, vec2(rbox(p, ${m1((J.body.x0+J.body.x1)/2,(J.body.y0+J.body.y1)/2,(J.body.z0+J.body.z1)/2)}, ${m1((J.body.x1-J.body.x0)/2,(J.body.y1-J.body.y0)/2,(J.body.z1-J.body.z0)/2)}, 2.5), M_CAM));
  res = opU(res, vec2(extrude(length(p.xy - vec2(${M(J.lens.x)}, ${M(J.lens.y)})) - ${M(J.lens.r)}, p.z, ${M(J.body.z1-2)}, ${M(J.body.z1+2.5)}, 1.0), M_LENS));
  res = opU(res, vec2(rbox(p, ${m1((J.box.x0+J.box.x1)/2,(J.box.y0+J.box.y1)/2,(J.box.z0+J.box.z1)/2)}, ${m1((J.box.x1-J.box.x0)/2,(J.box.y1-J.box.y0)/2,(J.box.z1-J.box.z0)/2)}, 2.0), M_CAMBOX));
  return res;
}

/** The above, and the cover's walls seen from inside. */
vec2 mapIn(vec3 p) {
  return opU(vec2(-(sdCoverIn(p) + ${M(V2.wall)}), M_WALL), mapInner(p));
}

/** Only what's nearer than the platform (the vat's front, the camera), to draw over it. */
vec2 mapNear(vec3 p) {
  vec2 r = mapInner(p);
  return vec2(max(r.x, ${M($d)} - p.z), r.y);
}

// ---- the platform ----------------------------------------------------------------------------------
/** The print, hanging upside down under the plate: a raft, its supports, then the model. */
float sdPrint(vec3 p) {
  float h = uPrint.x;
  if (uPrint.z < 0.5 || h <= 0.05) return 1e5;
  vec3 q = p - vec3(0.0, uPlateY, ${M(e2.z)});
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
  vec2 res = vec2(rbox(q, ${m1(0,e2.t/2,e2.z)}, ${m1(e2.hw,e2.t/2,e2.hd)}, 1.2), M_PLATE);
  // its four posts up to the head
${U1.posts.map(([i,C])=>`  res = opU(res, vec2(max(length(q.xz - vec2(${M(i)}, ${M(C)})) - ${M(U1.postR)}, abs(q.y - ${M(e2.t+U1.gap/2)}) - ${M(U1.gap/2)}), M_POST));`).join(`
`)}
  // the head: wider at its top than its foot
  float hy = q.y - ${M(e2.t+U1.gap)};
  float hw = mix(${M(U1.cap.hwBottom)}, ${M(U1.cap.hwTop)}, clamp(hy / ${M(U1.cap.h)}, 0.0, 1.0));
  float cap = max(max(abs(q.x) - hw, abs(hy - ${M(U1.cap.h/2)}) - ${M(U1.cap.h/2)}), abs(q.z) - ${M(U1.cap.hd)});
  res = opU(res, vec2(cap * 0.95, M_CAP));
  // the arm back to the carriage on the Z axis
  res = opU(res, vec2(rbox(q, ${m1(0,e2.t+U1.gap+U1.cap.h/2,(-U1.cap.hd+s1.z+8)/2)}, ${m1(U1.arm.hw,U1.arm.h/2,(U1.cap.hd+s1.z+8)/-2+1)}, 2.0), M_CAP));
  res = opU(res, vec2(rbox(q, ${m1(0,e2.t+s1.carriage.y+s1.carriage.h/2,s1.z+4)}, ${m1(s1.carriage.hw,s1.carriage.h/2,8)}, 2.0), M_BLACK));
  res = opU(res, vec2(sdPrint(p), M_PRINT));
  return res;
}

${u9("mBody","mapBody",200)}
${u9("mIn","mapIn",160)}
${u9("mInr","mapInner",100)}
${u9("mNear","mapNear",100)}
${u9("mPl","mapPlate",140)}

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
    bool spine = p.x > X0 - 0.3 && p.x < X1 + 0.3 && p.z < FRONT - 0.4 && pl(p, ${B5(BV)}) < 0.5;
    // the black skirt under the chevron's band (the same plastic as the spine)
    float skirtTop = p.x < X0 ? ${zV(R2.L2)} : ${zV(R2.R3)};
    spine = spine || (p.y < skirtTop - 0.3 && n.y < 0.5);
    if (!spine && n.z > 0.9 && n.y > -0.2) {
      // the softboxes it mirrors, as measured on that picture: brightest
      // beside the spine, fading out toward the right; on the left part,
      // brighter toward the spine
      float u = clamp(1.0 - (p.x - X1) / 137.5, 0.0, 1.0);
      float t = clamp((p.x + 154.0) / 91.0, 0.0, 1.0);
      gain = p.x > X1 ? 0.14 + 3.85 * pow(u, 1.8) + 0.13 * smoothstep(70.0, 115.0, p.x) * (1.0 - smoothstep(125.0, 160.0, p.x))
        : p.x < ${M(F5.x)} ? 0.37 + 2.43 * pow(t, 2.7)
        : p.x < ${M(p5.step)} ? 0.85 : 2.4;
      gain = mix(1.0, gain, uDark > 0.5 ? 0.7 : 1.0);
    }
    if (!spine && n.z > 0.3) {
      // the lip (it mirrors the dim ceiling, not the softboxes), the seam under it, the crevice under the cover
      float aa = max(pix, 0.2);
      float lip = smoothstep(${M(f1.y1-f1.lip)} - aa, ${M(f1.y1-f1.lip)} + aa, p.y);
      float seam = 1.0 - smoothstep(0.5 - aa, 0.5 + aa, abs(p.y - ${M(f1.seam)}));
      // (the top edge's rounding faces up into the cover's foot: in its shadow)
      float crev = max(smoothstep(${M(f1.y1-.8)} - aa, ${M(f1.y1-.8)} + aa, p.y), smoothstep(0.15, 0.4, n.y));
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
  float vy = p.x > ${M(k3.apex[0])} ? ${M(k3.apex[1])} + (p.x - ${M(k3.apex[0])}) * ${M(k3.slopeR)} : ${M(k3.apex[1])} + (${M(k3.apex[0])} - p.x) * ${M(k3.slopeL)};
  float below = smoothstep(1.5, -1.5, p.y - vy);
  float l = smoothstep(-135.0, -62.0, p.x);
  // (the step beside the channel catches it too: a bright strip)
  float r = p.x > X1 ? 0.62 * (1.0 - smoothstep(-10.0, 130.0, p.x)) : p.x < ${M(F5.x)} ? 0.3 * l * l : p.x > ${M(p5.step+.3)} && p.x < X0 && n.z > 0.9 ? 0.4 : 0.0;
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
      vec2 c = p.xy - vec2(${M(c2.ring.x)}, ${M(c2.ring.y)});
      float aa = max(0.2, pix * length(p - uEye));
      mt.alb *= 1.0 - 0.35 * inside(abs(length(c) - ${M(c2.ring.r)}) - 0.8, aa);
      vec2 sq = vec2(abs(p.x - ${M(c2.screws.x)}) - ${M(c2.screws.dx)}, min(abs(p.y - ${M(c2.screws.y[0])}), abs(p.y - ${M(c2.screws.y[1])})));
      mt.alb *= 1.0 - 0.6 * inside(abs(length(sq) - 2.6) - 0.9, aa);
    }
    if (m == M_CAMBOX && n.z > 0.5) {
      float aa = max(0.2, pix * length(p - uEye));
      float win = sdBox2(p.xy - vec2(${M((J.window.x0+J.window.x1)/2)}, ${M((J.window.y0+J.window.y1)/2)}), vec2(${M((J.window.x1-J.window.x0)/2)}, ${M((J.window.y1-J.window.y0)/2)}));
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
      vec2 b = vec2(abs(p.x) - ${M(s1.rails[1])}, mod(p.y - ${M(s1.bolts.y-s1.bolts.step/2)}, ${M(s1.bolts.step)}) - ${M(s1.bolts.step/2)});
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
    float rr = length(p.xy - vec2(${M(J.lens.x)}, ${M(J.lens.y)}));
    if (rr > ${M(J.lens.r-2.6)}) {
      mt.metal = 1.0;
      mt.f0 = vec3(rr > ${M(J.lens.r-.9)} ? 0.12 : 0.55);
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
  return rbox(p, ${m1(0,C1.h/2,0)}, ${m1(C1.hw,C1.h/2-2,C1.hd)}, 6.0);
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
  float far = sdBox2(p.xz, vec2(${M(C1.hw)}, ${M(C1.hd)}));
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
      float g = 0.047 * (0.85 + 0.3 * smoothstep(${M(f1.y1)}, ${M(C1.h)}, p.y)) * (uDark > 0.5 ? 0.7 : 1.0);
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
    if ((abs(p.x) > ${M(C1.hw-10)} || p.y > ${M(C1.h-10)}) && sdCoverIn(p + rd * 6.0) > ${M(-V2.wall-.3)}) {
      c = vec3(uDark > 0.5 ? 0.15 : 0.36);
      a = 1.0;
    }
    // where it stands on the base: a dark crevice, as on the front picture
    // (and nothing of the inside shows through its foot: rays there graze the deck)
    float aa = max(pix * h.x, 0.2);
    float foot = 1.0 - smoothstep(${M(f1.y1+.6)} - aa, ${M(f1.y1+.6)} + aa, p.y);
    c = mix(c, vec3(uDark > 0.5 ? 0.1 : 0.22), foot);
    a = mix(a, 1.0, foot);
  } else {
    vec4 b = shadeBody(p, n, rd, h.y, pix * h.x);
    c = tonemap(b.rgb) * b.a;
  }
  if (uLayer > 4.5) c = mix(c, vec3(1.0, 0.45, 0.35) * a, 0.35);
  gl_FragColor = vec4(c, a);
}
`,Od={floor:0,inside:1,plate:2,near:3,body:4,trace:5},yr=new O5("elegoo",kd,["uDark","uLayer","uPlateY","uPrint","uResin"]),L8=()=>yr.available(),KV=i=>yr.onRestore(i);function s8(i,C,e,t,r,o,a,H=!0){return yr.draw(i,(V,n)=>{V.uniform1f(n.uDark,C.dark?1:0),V.uniform1f(n.uLayer,Od[e]),V.uniform1f(n.uPlateY,C.plateY),V.uniform3f(n.uPrint,C.printH,C.printTotal,C.print?1:0),V.uniform3f(n.uResin,...C.resin)},t,r,o,a,H)}function jV(i,C=[.5,.5,.5]){let e=/^#?([0-9a-f]{6})/i.exec(i??"");if(!e)return C;let t=parseInt(e[1],16),r=o=>{let a=o/255;return a<=.04045?a/12.92:Math.pow((a+.055)/1.055,2.4)};return[r(t>>16&255),r(t>>8&255),r(t&255)]}var M8=i=>i.getContext("2d"),Td=e2.t+s1.carriage.y+s1.carriage.h+2;function Rd(i,C,e){let t=1/0,r=-1/0,o=1/0,a=-1/0,H=Math.max(e2.hw,U1.cap.hwTop)+2;for(let V of[-H,H])for(let n of[C-e-2,C+Td])for(let L of[s1.z-14,e2.z+e2.hd+2]){let[s,l]=D1(i,[V,n,L]);t=Math.min(t,s),r=Math.max(r,s),o=Math.min(o,l),a=Math.max(a,l)}return{x:Math.floor(t-2),y:Math.floor(o-2),w:Math.ceil(r-t+4),h:Math.ceil(a-o+4)}}var Pd=(i,C)=>$2(i,[0,C,e2.z]),d8=class d8{constructor(C){this.root=C;this.keys={floor:"",inside:"",near:"",body:"",plate:""};this.slow=!1;this.spriteY=0;this.plateAt=""}reset(){this.keys={floor:"",inside:"",near:"",body:"",plate:""},this.plateAt=""}canvas(C){return this.root.querySelector(`canvas.${C}`)}density(C){let e=C.clientWidth;if(!e)return 0;let t=typeof window<"u"?Math.min(2.5,window.devicePixelRatio||1):1;return Math.max(.5,Math.min(3,e*t/Z2[0]))}fit(){let C=d8.LAYERS.map(a=>this.canvas(a));if(C.some(a=>!a))return;let e=this.canvas("el-obj"),t=this.density(e);if(!t)return;let r=Math.round(Z2[0]*t),o=Math.round(Z2[1]*t);if(e.width!==r||e.height!==o){for(let a of C)a.width=r,a.height=o;this.reset()}return[r,o,t]}ss(C,e,t,r){return C==="final"&&!this.slow?Math.min(2,Math.sqrt(22e5/(e*t))):Math.min(1,1.4/r)}banded(C,e,t,r,o,a,H,V){r.clearRect(0,0,o,a);let n=Z2[1]/a;for(let L=0;L<V;L++){let s=Math.round(a*L/V),l=Math.round(a*(L+1)/V),d=L>0?s-2:s,p=L<V-1?l+2:l;r.save(),r.beginPath(),r.rect(0,s,o,l-s),r.clip(),s8(C,e,t,{x:0,y:d*n,w:Z2[0],h:(p-d)*n},H,r,{x:0,y:d,w:o,h:p-d},!1),r.restore()}}paint(C,e,t="final"){if(!L8())return!1;let r=this.fit();if(!r)return!0;let[o,a,H]=r,V={x:0,y:0,w:Z2[0],h:Z2[1]},n={x:0,y:0,w:o,h:a},L=t==="final",s=`${C.scale.toFixed(5)}|${C.cx.toFixed(2)}|${C.cy.toFixed(2)}`,l=`${o}|${e.dark}|${s}`,d=this.ss(t,o,a,H),p=`${l}|${t}`;if(p!==this.keys.floor){let m=M8(this.canvas("el-floor"));if(!m)return!0;s8(C,e,"floor",V,H*(L?.5:.3),m,n),this.keys.floor=p}let c=performance.now();for(let[m,h]of[["body","el-obj"],["inside","el-inside"],["near","el-near"]]){let u=`${l}|${t}`;if(u===this.keys[m])continue;let A=M8(this.canvas(h));if(!A)return!0;this.banded(C,e,m,A,o,a,H*d,L?4:1),this.keys[m]=u}L&&performance.now()-c>1200&&(this.slow=!0);let f=e.resin.map(m=>m.toFixed(3)).join(","),v=`${l}|${e.print?`${e.printH.toFixed(1)}/${e.printTotal.toFixed(1)}:${f}`:"-"}`;if(v!==this.keys.plate||Math.abs(e.plateY-this.spriteY)>12){let m=e.print?e.printH:0,h=Rd(C,e.plateY,m),u=this.sprite??document.createElement("canvas"),A=H*Math.min(2,Math.max(1,2/H));u.width=Math.max(1,Math.round(h.w*A)),u.height=Math.max(1,Math.round(h.h*A));let y=M8(u);if(!y)return!0;s8(C,e,"plate",h,A,y,{x:0,y:0,w:u.width,h:u.height}),this.sprite=u,this.spriteRegion=h,this.spriteY=e.plateY,this.keys.plate=v,this.plateAt=""}return!0}plate(C,e){let t=this.fit();if(!t||!this.sprite||!this.spriteRegion)return;let[r,o,a]=t,H=`${r}|${e.toFixed(2)}|${this.keys.plate}|${this.spriteY.toFixed(2)}`;if(H===this.plateAt)return;this.plateAt=H;let V=M8(this.canvas("el-plate"));if(!V)return;V.clearRect(0,0,r,o);let n=this.spriteRegion,L=-(e-this.spriteY)*Pd(C,this.spriteY);V.imageSmoothingEnabled=!0,V.drawImage(this.sprite,n.x*a,(n.y+L)*a,n.w*a,n.h*a)}};d8.LAYERS=["el-floor","el-inside","el-plate","el-near","el-obj"];var l8=d8;var v1="saturn_4_ultra_16k",Fd=()=>({status:`sensor.${v1}_print_status`,machine:`sensor.${v1}_current_status`,total:`sensor.${v1}_total_print_time`,elapsed:`sensor.${v1}_current_print_time`,remaining:`sensor.${v1}_remaining_print_time`,end:`sensor.${v1}_end_time`,begin:`sensor.${v1}_begin_time`,layers:`sensor.${v1}_total_layers`,layer:`sensor.${v1}_current_layer`,layersLeft:`sensor.${v1}_remaining_layers`,progress:`sensor.${v1}_percent_complete`,file:`sensor.${v1}_file_name`,task:`sensor.${v1}_task_id`,error:`sensor.${v1}_print_error`,reason:`sensor.${v1}_error_status_reason`,uv:`sensor.${v1}_uv_led_temp`,film:`sensor.${v1}_release_film`,filmMax:`sensor.${v1}_release_film_max`,vat:`sensor.${v1}_vat_temp`,vatT:`sensor.${v1}_target_vat_temp`,heating:`binary_sensor.${v1}_vat_heating`,usb:`binary_sensor.${v1}_usb_disk_status`,firmware:`binary_sensor.${v1}_firmware_update_available`,pause:`button.${v1}_pause_print`,resume:`button.${v1}_resume_print`,stop:`button.${v1}_stop_print`,camera:`camera.${v1}_chamber_camera`,cover:`image.${v1}_cover_image`,memory:`sensor.${v1}_remaining_memory`}),m5=1800,QV="Twisted_hex_vase.goo",p8=3.1,M0=[["file_checking",3],["preheating",7],["homing",3],["dropping",8]];function YV(i={}){let C=Fd(),e="Saturn 4 Ultra 16K",t=S=>`${e} ${S}`,r=(S,$={})=>({translation_key:S,...$}),o={entity_category:"diagnostic"},a=S=>(S/6e4).toFixed(3),H=i.simulate?"printing":"idle",V=i.simulate?1100:0,n=0,L=0,s=0,l=12480,d=i.simulate?30.2:23.5,p=i.simulate?41:27,c=Date.now()-V*p8*1e3,f=()=>(m5-V)*p8*1e3,v=()=>H==="printing"||H==="paused"||H==="pausing"||M0.some(([S])=>S===H),m=(S,$,R)=>({entity_id:S,state:a(R),attributes:{friendly_name:t($),device_class:"duration",unit_of_measurement:"min",state_class:"measurement"}}),h=(S,$,R)=>({entity_id:S,state:R.toFixed(1),attributes:{friendly_name:t($),device_class:"temperature",unit_of_measurement:"\xB0C",state_class:"measurement"}}),u=[{entity_id:C.status,state:H,attributes:{friendly_name:t("Print Status"),device_class:"enum",icon:"mdi:file"},reg:r("print_status")},{entity_id:C.machine,state:i.simulate?"printing":"idle",attributes:{friendly_name:t("Current Status"),device_class:"enum",icon:"mdi:file"},reg:r("current_status")},m(C.total,"Total Print Time",m5*p8*1e3),m(C.elapsed,"Current Print Time",V*p8*1e3),m(C.remaining,"Remaining Print Time",i.simulate?f():0),{entity_id:C.end,state:new Date(Date.now()+f()).toISOString(),attributes:{friendly_name:t("End Time"),device_class:"timestamp",icon:"mdi:clock"}},{entity_id:C.begin,state:new Date(c).toISOString(),attributes:{friendly_name:t("Begin Time"),device_class:"timestamp",icon:"mdi:clock-start"}},{entity_id:C.layers,state:String(i.simulate?m5:0),attributes:{friendly_name:t("Total Layers"),state_class:"measurement",icon:"mdi:eye"}},{entity_id:C.layer,state:String(V),attributes:{friendly_name:t("Current Layer"),state_class:"measurement",icon:"mdi:eye"}},{entity_id:C.layersLeft,state:String(i.simulate?m5-V:0),attributes:{friendly_name:t("Remaining Layers"),state_class:"measurement",icon:"mdi:eye"}},{entity_id:C.progress,state:(V/m5*100).toFixed(2),attributes:{friendly_name:t("Percent Complete"),unit_of_measurement:"%",state_class:"measurement",icon:"mdi:percent"}},{entity_id:C.file,state:i.simulate?QV:"unknown",attributes:{friendly_name:t("File Name"),icon:"mdi:file"}},{entity_id:C.task,state:i.simulate?"8e1f0c2a-5d3b-4f7e-9a61-2c4b7d9e0f13":"unknown",attributes:{friendly_name:t("Task ID"),icon:"mdi:identifier"},reg:o},{entity_id:C.error,state:"none",attributes:{friendly_name:t("Print Error"),device_class:"enum",icon:"mdi:file"},reg:r("print_error",o)},{entity_id:C.reason,state:"ok",attributes:{friendly_name:t("Error Status Reason"),device_class:"enum",icon:"mdi:file"},reg:r("error_status_reason",o)},h(C.uv,"UV LED Temp",p),{entity_id:C.film,state:String(l),attributes:{friendly_name:t("Release Film"),state_class:"measurement",icon:"mdi:film"}},{entity_id:C.filmMax,state:"60000",attributes:{friendly_name:t("Release Film Max"),state_class:"measurement",icon:"mdi:film"},reg:o},h(C.vat,"Vat Temp",d),h(C.vatT,"Target Vat Temp",i.simulate?30:0),{entity_id:C.heating,state:"off",attributes:{friendly_name:t("Vat Heating"),device_class:"running",icon:"mdi:heat-wave"}},{entity_id:C.usb,state:"off",attributes:{friendly_name:t("USB Disk Status")},reg:o},{entity_id:C.firmware,state:"off",attributes:{friendly_name:t("Firmware Update Available"),device_class:"update"},reg:o},{entity_id:C.pause,state:i.simulate?"unknown":"unavailable",attributes:{friendly_name:t("Pause Print"),icon:"mdi:pause"}},{entity_id:C.resume,state:"unavailable",attributes:{friendly_name:t("Resume Print"),icon:"mdi:play"}},{entity_id:C.stop,state:i.simulate?"unknown":"unavailable",attributes:{friendly_name:t("Stop Print"),icon:"mdi:stop"}},{entity_id:C.camera,state:"idle",attributes:{friendly_name:t("Chamber Camera"),frontend_stream_type:"hls"}},{entity_id:C.cover,state:new Date().toISOString(),attributes:{friendly_name:t("Cover Image")}},{entity_id:C.memory,state:"5132.4",attributes:{friendly_name:t("Remaining Memory"),device_class:"data_size",unit_of_measurement:"MB",state_class:"measurement"},reg:o}],A=S=>{let $=H==="printing"||M0.some(([R])=>R===H);S.set(C.pause,$?"unknown":"unavailable"),S.set(C.resume,H==="paused"?"unknown":"unavailable"),S.set(C.stop,$||H==="paused"?"unknown":"unavailable")},y=S=>{S.set(C.status,H),S.set(C.machine,H==="stopping"?"stopping":v()?"printing":"idle");let $=Math.floor(V);S.set(C.layer,String($)),S.set(C.layersLeft,String(Math.max(0,m5-$))),S.set(C.progress,(H==="complete"?100:$/m5*100).toFixed(2)),S.set(C.remaining,a(v()?f():0)),S.set(C.elapsed,a(v()||H==="complete"?Date.now()-c:0)),H==="printing"&&S.set(C.end,new Date(Date.now()+f()).toISOString()),S.set(C.film,String(Math.floor(l))),S.set(C.vat,d.toFixed(1)),S.set(C.uv,p.toFixed(1));let R=Number(S.get(C.vatT)?.state)||0;S.set(C.heating,R>0&&d<R-.3?"on":"off"),A(S)},Z=S=>{H=M0[0][0],n=0,L=0,V=0,c=Date.now(),S.set(C.file,QV),S.set(C.layers,String(m5)),S.set(C.begin,new Date(c).toISOString()),S.set(C.vatT,"30")},_=(S,$)=>{H=$,s=0,S.set(C.vatT,"0")};return{platform:"elegoo_printer",device:Y("demo_elegoo_s4u","ELEGOO","Saturn 4 Ultra 16K",e,{sw_version:"V1.1.6",area_id:"workshop"}),entities:u,service(S,$,R,N){let w=N.entity_id;return $==="button"&&R==="press"?(w===C.pause&&(H==="printing"||M0.some(([O])=>O===H))?(H="pausing",s=0):w===C.resume&&H==="paused"?H=V>0?"printing":M0[0][0]:w===C.stop&&(v()||H==="paused")&&_(S,"stopping"),y(S),!0):!1},tick(S,$){let R=Number(S.get(C.vatT)?.state)||0;if(d+=R>0?Math.min(.6*$,Math.max(0,R-d)*.25*$):Math.max(-.08*$,(23.5-d)*.02*$),p+=((H==="printing"?42:27)-p)*Math.min(1,.03*$),!i.simulate){S.set(C.vat,d.toFixed(1)),S.set(C.uv,p.toFixed(1)),S.set(C.heating,R>0&&d<R-.3?"on":"off");return}s+=$;let N=M0.findIndex(([w])=>w===H);if(N>=0){L+=$;let w=H!=="preheating"||d>=29.5;L>=M0[N][1]&&w&&(L=0,n=N+1,n>=M0.length?(H="printing",V=1):H=M0[n][0])}else if(H==="printing"){let w=Math.floor(V);V=Math.min(m5,V+5*$),l+=Math.floor(V)-w,V>=m5&&(V=m5,_(S,"complete"))}else H==="pausing"&&s>1.2?H="paused":H==="stopping"&&s>2.5?(H="stopped",s=0):H==="complete"&&s>16||H==="stopped"&&s>12?(H="idle",s=0,V=0,S.set(C.file,"unknown"),S.set(C.layers,"0")):H==="idle"&&s>8&&Z(S);y(S)}}}var Sr=["elegoo_printer"];function XV(i){return/elegoo/.test(i.manufacturer)&&/saturn|mars|jupiter/.test(`${i.model} ${i.name}`)}var Bd="#8a8f96",n2={expose:1.7,lift:.9,hold:.25,drop:.9,settle:.25},Ed=n2.expose+n2.lift+n2.hold+n2.drop+n2.settle,Dd=18;function JV(i){let C=Math.max(0,Math.round(i)),e=Math.floor(C/60);return e?C%60?`${e} h ${C%60} min`:`${e} h`:`${C} min`}var zd=i=>{let C=Math.max(0,Math.round(i)),e=Math.floor(C/60);return e?`${e}h${String(C%60).padStart(2,"0")}m`:`${C}m`},c8=i=>i.replace(/_/g," ").replace(/^./,C=>C.toUpperCase()),Id={check:"The print file failed its checksum: it may be corrupt. Send it again.",fileio:"The printer couldn't read the print file.",invalid_resolution:"The print file's resolution doesn't match this printer's screen: slice it for the Saturn 4 Ultra 16K.",unknown_format:"The printer doesn't recognise the print file's format.",unknown_model:"The print file was sliced for another printer."},en=i=>i<=0?0:i>=1?1:i*i*(3-2*i),v9=class extends M1{constructor(){super(...arguments);this.primaryRole="status";this.viewBox=Z2;this.defaultName="Saturn 4 Ultra 16K";this.roleSpecs={status:{domains:["sensor"],keys:["print_status"],patterns:[/_print_status$/],platforms:Sr},machine:{domains:["sensor"],keys:["current_status"],patterns:[/_current_status$/]},progress:{domains:["sensor"],patterns:[/_percent_complete$/],names:[/percent complete$/i]},remaining:{domains:["sensor"],patterns:[/_remaining_print_time$/],names:[/remaining print time$/i]},elapsed:{domains:["sensor"],patterns:[/_current_print_time$/],names:[/current print time$/i]},end_time:{domains:["sensor"],patterns:[/_end_time$/],deviceClasses:["timestamp"]},layer:{domains:["sensor"],patterns:[/_current_layer$/],names:[/current layer$/i]},total_layers:{domains:["sensor"],patterns:[/_total_layers$/],names:[/total layers$/i]},file:{domains:["sensor"],patterns:[/_file_name$/],names:[/file name$/i]},error:{domains:["sensor"],keys:["print_error"],patterns:[/_print_error$/]},error_reason:{domains:["sensor"],keys:["error_status_reason"],patterns:[/_error_status_reason$/,/_print_error_reason$/]},uv_temp:{domains:["sensor"],patterns:[/_uv_led_temp$/],names:[/uv led temp$/i]},vat_target:{domains:["sensor"],patterns:[/_target_vat_temp$/],names:[/target vat temp$/i]},vat_temp:{domains:["sensor"],patterns:[/_vat_temp$/],names:[/vat temp$/i],deviceClasses:["temperature"]},vat_heating:{domains:["binary_sensor"],patterns:[/_vat_heating$/],names:[/vat heating$/i]},film_max:{domains:["sensor"],patterns:[/_release_film_max$/],names:[/release film max$/i]},film:{domains:["sensor"],patterns:[/_release_film$/],names:[/release film$/i]},pause:{domains:["button"],patterns:[/_pause_print$/]},resume:{domains:["button"],patterns:[/_resume_print$/]},stop:{domains:["button"],patterns:[/_stop_print$/]},firmware:{domains:["binary_sensor","update"],patterns:[/_firmware_update_available$/,/_firmware$/],deviceClasses:["update","firmware"]},cover:{domains:["image"],patterns:[/_cover_image$/]},camera:{domains:["camera"],patterns:[/_chamber_camera$/,/_camera$/]}};this.lastDraft=0;this.cycle=0;this.glowAt=-1;this.stopArmed=0}static getConfigElement(){return document.createElement("elegoo-saturn-4-ultra-card-editor")}static getStubConfig(e){return w1(e,Sr,XV)}getCardSize(){return 8}demoFixture(){return YV({simulate:!0})}defaultDevice(e){let t=j1(e,Sr,XV);return t.find(r=>/saturn 4 ultra/i.test(`${e.devices?.[r]?.model??""}`))??t[0]}disconnectedCallback(){super.disconnectedCallback(),this.unRestore?.(),this.unRestore=void 0,this.ro?.disconnect(),this.ro=void 0,this.stage=void 0}phase(){let e=this.ent("status");if(!e)return"missing";if(!o1(e))return"offline";let t=this.num("layer")??0;switch(e.state){case"printing":case"lifting":case"printing_recovery":return"printing";case"dropping":return t>0?"printing":"preparing";case"homing":case"file_checking":case"loading":case"preheating":case"leveling":case"recovery":return"preparing";case"pausing":case"paused":return"paused";case"stopping":return"stopping";case"stopped":return"stopped";case"complete":return"finished";default:return"idle"}}stageName(){let e=this.ent("status");if(!e||!o1(e))return;let t=this.h?.formatEntityState?.(e);return t&&t!==e.state?t:c8(e.state)}machineTask(){let e=this.ent("machine");if(!e||!o1(e)||e.state==="idle"||e.state==="printing"||e.state==="stopped")return;let t=this.h?.formatEntityState?.(e);return t&&t!==e.state?t:c8(e.state)}layerH(){let e=Number(this._config?.layer_height);return Number.isFinite(e)&&e>.005&&e<.5?e:.05}heights(){let e=this.num("total_layers")??0,t=this.layerH();e*t>a8-30&&(t=(a8-30)/e);let r=e>0?e*t:60;if(this.phase()==="finished")return{full:r,done:r};let a=this.num("layer");if(a!==void 0)return{full:r,done:Math.min(r,a*t)};let H=this.num("progress")??0;return{full:r,done:r*H/100}}plateTarget(){let e=this.phase(),{done:t}=this.heights(),r=S4(a8-4);switch(e){case"printing":return{y:S4(t),print:t>.05};case"preparing":{let o=this.st("status");return{y:o==="preheating"||o==="file_checking"||o==="loading"?S4(hr):S4(0),print:!1}}case"paused":case"stopping":case"stopped":return{y:r,print:t>.05};case"finished":return{y:r,print:!0};default:return{y:S4(hr),print:!1}}}layerState(){if(this.phase()!=="printing"||!this.animationsEnabled)return{lift:0,uv:0};let e=this.cycle;return e<n2.expose?{lift:0,uv:Math.min(1,e/.12,(n2.expose-e)/.12)}:(e-=n2.expose,e<n2.lift?{lift:$3*en(e/n2.lift),uv:0}:(e-=n2.lift,e<n2.hold?{lift:$3,uv:0}:(e-=n2.hold,e<n2.drop?{lift:$3*(1-en(e/n2.drop)),uv:0}:{lift:0,uv:0})))}resinColor(){let e=this._config?.resin_color;return Array.isArray(e)&&e.length===3&&e.every(t=>Number.isFinite(Number(t)))?`#${e.map(t=>Math.max(0,Math.min(255,Math.round(Number(t)))).toString(16).padStart(2,"0")).join("")}`:typeof e=="string"&&/^#?[0-9a-f]{6}$/i.test(e.trim())?`#${e.trim().replace("#","")}`:Bd}minutes(e){let t=this.num(e);if(t===void 0)return;let r=(this.attr(e,"unit_of_measurement")??"min").toLowerCase();return r==="ms"?t/6e4:r==="s"?t/60:r==="h"?t*60:r==="d"?t*1440:t}hasPower(){let e=this.phase();return e==="printing"||e==="preparing"?this.pressable("pause"):e==="paused"?this.pressable("resume"):!1}isOn(){let e=this.phase();return e==="printing"||e==="preparing"}powerIcon(e){return e?U2:q2}powerLabel(e){return e?"Pause print":"Resume print"}togglePower(){this.press(this.isOn()?"pause":"resume")}pressable(e){let t=this.st(e);return t!==void 0&&t!=="unavailable"}press(e){let t=this.eid(e);t&&(this.setPending("job",e,8e3),this.call("button","press",{entity_id:t}))}statusText(){let e=this.phase(),t=this.num("progress");switch(e){case"missing":return"Not found";case"offline":return"Offline";case"printing":return`Printing${t!==void 0?` \xB7 ${this.fmt(t,0)} %`:""}`;case"preparing":return this.stageName()??"Preparing";case"paused":return this.stageName()??"Paused";case"stopping":return"Stopping";case"stopped":return"Stopped";case"finished":return"Finished";default:return this.machineTask()??"Idle"}}alerts(){let e=[];if(this.phase()==="offline")return e.push({icon:h5,tone:"warn",text:"Home Assistant can't reach the printer: it's switched off or off the network."}),e;let r=this.st("error");r&&r!=="none"&&r!=="unknown"&&r!=="unavailable"&&e.push({icon:p1,tone:"error",text:Id[r]??`Print error: ${c8(r)}.`});let o=this.ent("error_reason");if(o&&o1(o)&&o.state!=="ok"&&o.state!=="unknown"){let V=this.h?.formatEntityState?.(o);e.push({icon:p1,tone:"warn",text:`${V&&V!==o.state?V:c8(o.state)}.`})}let a=this.num("film"),H=this.num("film_max");return a!==void 0&&H&&a>=H*.9&&e.push({icon:Ce,tone:a>=H?"warn":"info",text:`The release film has made ${this.fmt(a)} of its ${this.fmt(H)} layers: ${a>=H?"replace it":"have a new one ready"}.`}),this.isTrue("firmware")&&e.push({icon:q9,tone:"info",text:"A firmware update is available for the printer."}),e}temp(e){let t=this.num(e),r=this.attr(e,"unit_of_measurement")??"\xB0C";return[this.fmt(t,0),r]}endClock(){let e=this.ent("end_time");if(!e||!o1(e))return;let t=new Date(e.state);if(Number.isNaN(t.getTime()))return;let r=this.h?.locale?.language||void 0,o=this.h?.config?.time_zone;try{return t.toLocaleTimeString(r,{hour:"numeric",minute:"2-digit",...o?{timeZone:o}:{}})}catch{return t.toLocaleTimeString()}}stats(){let e=[],t=this.phase(),r=t==="printing"||t==="paused"||t==="preparing";if(this.ent("progress")){let o=this.num("layer"),a=this.num("total_layers");e.push({key:"progress",label:"Progress",icon:G9,value:t==="idle"?"\u2014":this.fmt(t==="finished"?100:this.num("progress"),0),unit:t==="idle"?void 0:"%",sub:a&&t!=="idle"?`Layer ${this.fmt(o,0)}${a>=1e3?"/":" of "}${this.fmt(a,0)}`:void 0,entity:this.eid("progress")})}if(this.ent("remaining")){let o=this.minutes("remaining"),a=this.endClock();e.push({key:"remaining",label:"Time left",icon:I9,value:r&&o!==void 0?JV(o):"\u2014",sub:r&&a?`Done at ${a}`:t==="finished"&&a?`Finished ${a}`:void 0,entity:this.eid("remaining")})}if(this.ent("vat_temp")){let[o,a]=this.temp("vat_temp"),H=this.num("vat_target");e.push({key:"vat",label:"Vat",icon:h2,value:o,unit:a,sub:this.isTrue("vat_heating")?`Heating${H?` to ${this.fmt(H,0)} ${a}`:""}`:H?`Target ${this.fmt(H,0)} ${a}`:void 0,entity:this.eid("vat_temp")})}if(this.ent("uv_temp")){let[o,a]=this.temp("uv_temp");e.push({key:"uv",label:"UV light",icon:N3,value:o,unit:a,entity:this.eid("uv_temp")})}if(this.ent("film")){let o=this.num("film"),a=this.num("film_max");e.push({key:"film",label:"Release film",icon:Ce,value:a&&o!==void 0?this.fmt(Math.min(100,o/a*100),0):this.fmt(o,0),unit:a&&o!==void 0?"% used":"layers",sub:a&&o!==void 0?`${this.fmt(o,0)} of ${this.fmt(a,0)}`:void 0,entity:this.eid("film")})}return e}renderControls(){let e=this.phase(),t=e==="printing"||e==="preparing"||e==="paused",r=this.pending("job",void 0),o=Date.now()-this.stopArmed<4e3,a=this.eid("camera")&&!this._config?.demo;return!(t&&(this.eid("pause")||this.eid("resume")||this.eid("stop")))&&!a?b:x`<div class="chips">
      ${t?x`${e==="paused"?this.eid("resume")?x`<button class="chip on" ?disabled=${!this.pressable("resume")||r==="resume"} @click=${()=>this.press("resume")}>${z(q2)} Resume</button>`:b:this.eid("pause")?x`<button class="chip" ?disabled=${!this.pressable("pause")||r==="pause"} @click=${()=>this.press("pause")}>${z(U2)} Pause</button>`:b}
          ${this.eid("stop")?x`<button
                class="chip ${o?"confirm":""}"
                ?disabled=${!this.pressable("stop")}
                title="Stop the print (it can't be resumed)"
                @click=${()=>{Date.now()-this.stopArmed<4e3?(this.stopArmed=0,this.press("stop")):(this.stopArmed=Date.now(),this.requestUpdate(),setTimeout(()=>this.requestUpdate(),4100))}}
              >
                ${z(U3)} ${o?"Tap again to stop":"Stop"}
              </button>`:b}`:b}
      ${a?x`<button class="chip" @click=${()=>this.moreInfo(this.eid("camera"))}>${z(E9)} Camera</button>`:b}
    </div>`}screen(){let e=this.phase();if(e==="missing"||e==="offline")return;let t=this.minutes("remaining"),r=this.num("layer"),o=this.num("total_layers"),a=this.ent("cover"),H=a&&o1(a)?a.attributes.entity_picture:void 0,[V,n]=this.temp("vat_temp");return{mode:e==="printing"?"printing":e==="preparing"?"preparing":e==="paused"?"paused":e==="finished"?"done":e==="stopped"||e==="stopping"?"stopped":"home",pct:this.num("progress"),layer:o?`${this.fmt(r,0)}/${this.fmt(o,0)}`:void 0,left:t!==void 0?zd(t):void 0,file:this.st("file")||void 0,stage:e==="preparing"?this.stageName():void 0,cover:H,resin:this.resinColor(),temp:this.ent("vat_temp")&&V!=="\u2014"?`${V}${n}`:void 0}}view(){return{cam:p9(),dark:this.dark,screen:this.screen()}}renderStage(){return wV(this.view(),this.uid,L8())}renderOverlay(){if(!this.ent("status"))return b;let e=this.phase(),t=this.num("progress"),r=this.minutes("remaining"),o=this.endClock(),a=this.num("layer"),H=this.num("total_layers"),V=this.st("file"),n,L="",s="",l=[];switch(e){case"printing":n=x`${this.fmt(t,0)}<span class="u">%</span>`,s=H?`Layer ${this.fmt(a,0)} of ${this.fmt(H,0)}`:"Printing",l=[r!==void 0?`${JV(r)} left`:"",o?`done ${o}`:""].filter(Boolean);break;case"preparing":n="Preparing",s=this.stageName()??"Getting ready";break;case"paused":n="Paused",s=t!==void 0?`${this.fmt(t,0)} %${H?` \xB7 layer ${this.fmt(a,0)} of ${this.fmt(H,0)}`:""}`:"Paused";break;case"stopping":case"stopped":n=e==="stopping"?"Stopping":"Stopped",L="dim",s=t!==void 0?`At ${this.fmt(t,0)} %`:"Stopped";break;case"finished":n="Done",s=o?`Finished ${o}`:"Finished";break;case"offline":n="Offline",L="dim",s="Out of reach";break;default:{n="Idle",s=this.machineTask()??"Ready to print";let[c,f]=this.temp("vat_temp");l=this.ent("vat_temp")&&c!=="\u2014"?[`Vat ${c} ${f}`]:[]}}let d=e!=="printing"&&e!=="idle"&&e!=="offline"&&V?V:void 0;return x`<div class="hero left">
      <div class="big ${L}">${n}</div>
      <div class="cap">${s}</div>
      ${d?x`<div class="cap2 name">${d}</div>`:l.length?x`<div class="cap2">${l.map((p,c)=>x`${c?x`<span class="sep"> · </span>`:b}<span class="part">${p}</span>`)}</div>`:b}
    </div>`}handleStageTap(){return(this._config?.stage_tap??"more-info")!=="more-info"||!this.eid("camera")?!1:(this.moreInfo(this.eid("camera")),!0)}sceneState(){let{full:e,done:t}=this.heights(),r=this.plateTarget(),o=r.print?Math.max(.4,Math.round(t/.4)*.4):0;return{dark:this.dark,plateY:this.plate??r.y,printH:o,printTotal:e,print:r.print,resin:jV(this.resinColor(),[.26,.28,.3])}}wantsAnimation(){let e=this.plateTarget().y;return this.phase()==="printing"||this.plate!==void 0&&Math.abs(this.plate-e)>.01||this.glowAt>0}onFrame(e,t){let r=p9(),o=this.plateTarget().y,a=this.phase()==="printing",H=0;a&&(this.cycle=(this.cycle+e)%Ed);let V=this.plate??o;if(a&&Math.abs(V-o)<$3+1.5){let n=this.layerState();this.plate=o+n.lift,H=n.uv}else this.plate=C2(V,o,Dd,e),a&&Math.abs(this.plate-o)<$3+1.5&&(this.cycle=n2.expose+n2.lift+n2.hold);Math.abs(this.plate-o)>$3+1.5&&t-this.lastDraft>100&&(this.lastDraft=t,this.paint()),this.stage?.plate(r,this.plate),this.setGlow(H)}setGlow(e){let t=Math.round(e*100)/100;if(t===this.glowAt)return;this.glowAt=t;let r=this.renderRoot.querySelector("svg.el-glow");r&&(r.style.opacity=String(t*(this.dark?.75:.62)))}paint(){this.stage?.paint(p9(),this.sceneState())}willUpdate(e){super.willUpdate(e),(!this.animationsEnabled||this.plate===void 0)&&(this.plate=this.plateTarget().y),this.phase()!=="printing"&&(this.cycle=0)}updated(e){super.updated(e);let t=()=>{this.paint(),this.stage?.plate(p9(),this.plate??this.plateTarget().y),this.glowAt=-1,this.setGlow(this.layerState().uv)};if(!this.stage){this.stage=new l8(this.renderRoot),this.unRestore=KV(()=>{this.stage?.reset(),t()});let r=this.renderRoot.querySelector("canvas.el-obj");r&&typeof ResizeObserver<"u"&&(this.ro=new ResizeObserver(()=>t()),this.ro.observe(r))}t()}};v9.styles=[u1,b1,G`${_1($V)}`,G`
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
    `];var B3={matte_black:{label:"Matte black",alb:[.019,.0193,.0205],f0:[.04,.04,.043],rough:.46,grain:.05,coat:.006},satin_nickel:{label:"Satin nickel",f0:[.64,.6,.53],rough:.4,brush:.75,grain:.1},satin_chrome:{label:"Satin chrome",f0:[.6,.62,.65],rough:.34,brush:.75,grain:.09},bright_chrome:{label:"Bright chrome",f0:[.8,.81,.83],rough:.05},aged_bronze:{label:"Aged bronze",f0:[.07,.042,.028],rough:.42,brush:.2,grain:.07,wear:[.42,.21,.09],coat:.012},polished_brass:{label:"Polished brass",f0:[.93,.7,.3],rough:.06},satin_brass:{label:"Satin brass",f0:[.8,.62,.32],rough:.4,brush:.75,grain:.1},black_stainless:{label:"Black stainless",f0:[.115,.115,.125],rough:.3,brush:.85,grain:.1},white:{label:"White",alb:[.6,.6,.59],f0:[.045,.045,.045],rough:.3,coat:.05}};function T4(i){return i==="level_lock_plus"?"level_lock_pro":i}var tn={label:"Level Lock Pro",styles:{round:"Round"},finish:"matte_black",view:"interior"},E5={level_lock_pro:tn,level_lock_plus:{...tn,label:"Level Lock+"},schlage_encode_plus:{label:"Schlage Encode Plus",styles:{century:"Century (modern)",camelot:"Camelot (traditional)"},finish:"matte_black",view:"exterior"},deadbolt:{label:"Generic deadbolt",styles:{round:"Round rose",square:"Square rose"},finish:"satin_nickel",view:"interior"}},Nd={level:"level_lock_pro",level_lock:"level_lock_pro",level_pro:"level_lock_pro",level_plus:"level_lock_plus",schlage:"schlage_encode_plus",schlage_encode:"schlage_encode_plus",encode:"schlage_encode_plus",encode_plus:"schlage_encode_plus",generic:"deadbolt"};function E3(i){let C=String(i||"").toLowerCase().replace(/\+/g,"_plus").replace(/[\s_-]+/g,"_");return C in E5?C:Nd[C]||null}var t5=220,y1=t5/2,f8=i=>i<0?0:i>1?1:i,m2=i=>(i=i<0?0:i>1?1:i,i*i*(3-2*i)),y9=(i,C,e)=>Math.sqrt(i*i+C*C)-e,g9=(i,C,e,t,r)=>{let o=Math.abs(i)-e+r,a=Math.abs(C)-t+r,H=o>0?o:0,V=a>0?a:0;return Math.sqrt(H*H+V*V)+Math.min(Math.max(o,a),0)-r},Wd=(i,C,e,t)=>{let r=C-(C<-e?-e:C>e?e:C);return Math.sqrt(i*i+r*r)-t};function G0(i,C){let e=i.length,t=Float64Array.from(i,o=>o[0]),r=Float64Array.from(i,o=>o[1]);return(o,a)=>{o=Math.abs(o);let H=1e9,V=!1;for(let n=1;n<e;n++){let L=t[n-1],s=r[n-1],l=t[n],d=r[n];d>a!=s>a&&o<(L-l)*(a-d)/(s-d)+l&&(V=!V);let p=l-L,c=d-s,f=o-L,v=a-s,m=p*p+c*c,h=m>0?f8((f*p+v*c)/m):0,u=f-p*h,A=v-c*h,y=u*u+A*A;y<H&&(H=y)}return(V?-1:1)*Math.sqrt(H)-C}}var Mn=(i,C,e)=>{let t=i+e,r=C+e;return Math.min(Math.max(t,r),0)+Math.sqrt((t>0?t*t:0)+(r>0?r*r:0))-e},ln=(i,C,e)=>i>=0?-3*i:i<=-C?e:-i/C*e,q1=(i,C,e)=>{if(i>=0)return-3*i;if(i<=-C)return e;let t=1+i/C;return e*Math.sqrt(1-t*t)},rn=(i,C,e,t)=>{if(C<=0)return t;let r=-i/(C-i);return e+(t-e)*(r+.28*r*(1-r))},x9=(i,C)=>{let e=Math.imul(i,374761393)+Math.imul(C,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},Tr=(i,C)=>{let e=Math.floor(i),t=Math.floor(C),r=i-e,o=C-t,a=r*r*(3-2*r),H=o*o*(3-2*o),V=x9(e,t),n=x9(e+1,t),L=x9(e,t+1),s=x9(e+1,t+1);return V+(n-V)*a+(L-V)*H+(V-n-L+s)*a*H},v8=(i,C)=>(Tr(i*2.3,C*.045)*.6+Tr(i*.8+17.3,C*.02+5.1)*.4)*2-1,k4=(i,C)=>Tr(i*2.9,C*2.9)*2-1,Gd=i=>(i/=255,i<=.04045?i/12.92:Math.pow((i+.055)/1.055,2.4));function Z4(i){let C=i.rough,e=i.f0,t=i.alb||[0,0,0],r=Math.max(e[0],e[1],e[2],.001),o=!i.alb;return{ar:t[0],ag:t[1],ab:t[2],fr:e[0],fg:e[1],fb:e[2],r2:C*C*.9,ihw:.5/(.2+C*.85),fmax:1-C*.75,k:i.brush||0,iat2:1/Math.pow(.07+C*.14,2),iab2:1/(.62*.62),grain:i.grain||0,coat:i.coat||0,wear:i.wear?1:0,wr:i.wear?i.wear[0]:0,wg:i.wear?i.wear[1]:0,wb:i.wear?i.wear[2]:0,pe:C<.12?6:C<.37?4:3,pk:i.torch!==void 0?i.torch:C<.12?.9:o?.55:.3,pr:o?e[0]/r:1,pg:o?e[1]/r:1,pb:o?e[2]/r:1}}var Ud={body:1,trim:2,glass:3,gloss:4,cover:5,screen:6},Zr=.004,_r=[.3,.17,.045];function dn(i){let C=Z4(i),e=Z4({...i,rough:i.rough*.88}),t=Z4({alb:[.003,.0032,.004],f0:[.026,.028,.033],rough:.05,torch:.34}),r=Z4({alb:[.006,.006,.007],f0:[.05,.051,.055],rough:.14,torch:.5}),o=Z4({alb:[.019,.0193,.0205],f0:[.04,.04,.043],rough:.46,grain:.05,coat:.006}),a=Z4({alb:[.0042,.0044,.005],f0:[.02,.021,.024],rough:.24,torch:.3});return{body:C,trim:e,glass:t,gloss:r,cover:o,screen:a,list:[null,C,e,t,r,o,a]}}var pn=i=>({f0:i.map(Gd).map(e=>e*.86+.035),rough:.36,brush:.6,grain:.08}),Cn=(i,C,e)=>{let t=Math.hypot(i,C,e);return[i/t,C/t,e/t]},on=[{at:[-.52,-.64,.57],c:[4.3,4.25,4.15],size:.045,diff:.62,aniso:.5},{at:[.88,-.1,.46],c:[1.3,1.42,1.6],size:.02,diff:.18,aniso:.6},{at:[.05,-.93,.36],c:[2.3,2.3,2.35],size:.07,diff:.12,aniso:.3},{at:[-.2,.86,.47],c:[.26,.25,.25],size:.2,diff:.08,aniso:.3}].map(i=>{let C=Cn(i.at[0],i.at[1],i.at[2]),e=Cn(C[0],C[1],C[2]+1);return{x:C[0],y:C[1],z:C[2],hx:e[0],hy:e[1],hz:e[2],r:i.c[0],g:i.c[1],b:i.c[2],size:i.size,diff:i.diff,aniso:i.aniso}}),wr=[.3,.31,.33],_4=[.04,.04,.041],$r=.1,an=.2/y1,A8=.32,h8=.55,kr=58,x8=0,g8=0,b8=0;function cn(i,C,e,t,r,o,a,H){C+=r*an,e+=o*an;let V=1/Math.sqrt(C*C+e*e+t*t);C*=V,e*=V,t*=V;let n=2*t*C,L=2*t*e,s=2*t*t-1,l=.5-L*i.ihw;l=l<0?0:l>1?1:l,l=l*l*(3-2*l);let d=s>=0?1:.3+.7*m2(1+s*1.1),p=(_4[0]+(wr[0]-_4[0])*l)*d,c=(_4[1]+(wr[1]-_4[1])*l)*d,f=(_4[2]+(wr[2]-_4[2])*l)*d,v=$r,m=$r,h=$r,u=i.coat,A=0,y=0,Z=0,_=a!==0||H!==0?i.k:0,S=0,$=0,R=0,N=0,w=0,O=0;if(_>0){let P=a*C+H*e;S=a-C*P,$=H-e*P,R=-t*P;let E=1/Math.sqrt(S*S+$*$+R*R);S*=E,$*=E,R*=E,N=e*R-t*$,w=t*S-C*R,O=C*$-e*S}for(let P=0;P<on.length;P++){let E=on[P],x1=E.size+i.r2,S1=Math.exp((n*E.x+L*E.y+s*E.z-1)/x1)*Math.sqrt(E.size/x1);if(_>0){let T1=C*E.hx+e*E.hy+t*E.hz;if(T1>.05){let u2=S*E.hx+$*E.hy+R*E.hz,g1=N*E.hx+w*E.hy+O*E.hz;S1+=(Math.exp(-(u2*u2*i.iat2+g1*g1*i.iab2)/(T1*T1))*E.aniso-S1)*_}else S1*=1-_}if(p+=E.r*S1,c+=E.g*S1,f+=E.b*S1,u>0){let T1=Math.exp((n*E.x+L*E.y+s*E.z-1)/(E.size+.02))*u;A+=E.r*T1,y+=E.g*T1,Z+=E.b*T1}let v2=C*E.x+e*E.y+t*E.z;v2>0&&(v+=E.r*v2*E.diff,m+=E.g*v2*E.diff,h+=E.b*v2*E.diff)}let B=1-t;B=B*B*B*B*B*i.fmax;let W=i.fr,T=i.fg,D=i.fb;if(i.wear){let P=(1-t)*2.4;P=P>1?1:P,P*=P,W+=(i.wr-W)*P,T+=(i.wg-T)*P,D+=(i.wb-D)*P}x8=i.ar*v+(W+(1-W)*B)*p+A,g8=i.ag*m+(T+(1-T)*B)*c+y,b8=i.ab*h+(D+(1-D)*B)*f+Z}function mn(i,C,e,t,r,o,a){let H=a.x-r,V=a.y-o,n=1/Math.sqrt(H*H+V*V+kr*kr),L=kr*n,s=2*t*((C*H+e*V)*n+t*L)-L;if(s<=0)return 0;for(let l=i.pe;l>0;l--)s*=s;return s*L*i.pk*a.k}var qd=(()=>{let i=new Float32Array(4097);for(let C=0;C<=4096;C++){let e=Math.pow(C/2048,2);e>.6&&(e=.6+.4*(1-Math.exp(-(e-.6)/.4))),i[C]=255*(e<=.0031308?e*12.92:1.055*Math.pow(e,1/2.4)-.055)}return i})(),O4=i=>qd[i<=0?0:i>=4?4096:Math.sqrt(i)*2048|0],y8=new Float32Array(0),Pr=new Float32Array(0),un=i=>{y8.length<i&&(y8=new Float32Array(i),Pr=new Float32Array(i))};function An(i,C,e){let t=e*e,r=e/t5,o=t5/e,a=new Float32Array(t*3),H=new Float32Array(t),V=new Int8Array(t*3),n=new Uint8Array(t),L=i.layers;for(let d=L.length-1;d>=0;d--){let p=L[d],c=C[p.mat],f=Ud[p.mat],v=p.brush,m=Math.max(1,Math.floor((p.box[0]+y1)*r)-1),h=Math.max(1,Math.floor((p.box[1]+y1)*r)-1),u=Math.min(e-2,Math.ceil((p.box[2]+y1)*r)+1),A=Math.min(e-2,Math.ceil((p.box[3]+y1)*r)+1),y=u-m+3,Z=A-h+3;un(y*Z);let _=y8,S=Pr;for(let $=0,R=0;$<Z;$++){let N=(h-1+$+.5)*o-y1;for(let w=0;w<y;w++,R++){let O=(m-1+w+.5)*o-y1,B=p.sdf(O,N);S[R]=B,_[R]=p.h(O,N,B)}}for(let $=1;$<Z-1;$++){let R=h-1+$,N=(R+.5)*o-y1;for(let w=1;w<y-1;w++){let O=$*y+w,B=S[O],W=.5-B*r;if(W<=0)continue;W>1&&(W=1);let T=R*e+m-1+w,D=1-H[T];if(D<.004)continue;let P=(m-1+w+.5)*o-y1,E=(_[O-1]-_[O+1])*.5*r,x1=(_[O-y]-_[O+y])*.5*r,S1=1/Math.sqrt(E*E+x1*x1+1);E*=S1,x1*=S1;let v2=p.occ?p.occ(P,N,B):1;for(let $1=d+1;$1<L.length;$1++){let r2=L[$1],A2=r2.z-p.z;if(A2<=0)continue;let d0=A2*1.2+5;if(P<r2.box[0]-d0||P>r2.box[2]+d0||N<r2.box[1]-d0||N>r2.box[3]+d0)continue;let F4=.6+A2*.5;v2*=1-.5*m2(.5-r2.sdf(P-A8*A2,N-h8*A2)/(2*F4));let U0=r2.sdf(P,N);U0>0&&(v2*=1-.34*Math.exp(-U0/(.6+A2*.2)))}let T1=0,u2=0,g1=0;if(v)if(v.r){let $1=P-v.x,r2=N-v.y,A2=Math.sqrt($1*$1+r2*r2)+1e-6;T1=-r2/A2,u2=$1/A2,c.grain&&(g1=c.k?v8(A2,($1*13+r2*7)/A2):k4(P,N))}else T1=v.x,u2=v.y,c.grain&&(g1=c.k?v8(P*u2-N*T1,P*T1+N*u2):k4(P,N));else c.grain&&(g1=k4(P,N));if(cn(c,E,x1,S1,P,N,T1,u2),p.glare){let $1=p.glare(P,N);x8+=$1,g8+=$1,b8+=$1*1.05}let t2=v2*(1+g1*c.grain),K1=D*W;a[T*3]+=x8*t2*K1,a[T*3+1]+=g8*t2*K1,a[T*3+2]+=b8*t2*K1,H[T]+=K1,!n[T]&&W>.5&&(n[T]=f,V[T*3]=E*127,V[T*3+1]=x1*127,V[T*3+2]=S1*127)}}}let s=new Uint8ClampedArray(t*4),l=i.outline||L[0].sdf;for(let d=0,p=0;d<e;d++){let c=(d+.5)*o-y1;for(let f=0;f<e;f++,p++){let v=H[p],m=v;if(v<.996){let A=(f+.5)*o-y1,y=.3*m2(.5-l(A-2.5,c-5.5)/22),Z=.34*m2(.5-l(A-.7,c-1.5)/4.4);m=v+(1-v)*(y+Z-y*Z)}if(m<.003)continue;let h=p*4,u=x9(f,d)-.5;s[h]=O4(a[p*3]/m)+u,s[h+1]=O4(a[p*3+1]/m)+u,s[h+2]=O4(a[p*3+2]/m)+u,s[h+3]=m*255}}return{px:e,rgba:s,nrm:V,mid:n}}function Fr(i,C,e,t,r,o,a){let H=t.turn,V=e.px,n=V/t5,L=t5/V,s=r[H.mat],l=H.brush,d=Math.cos(o),p=Math.sin(o),c=A8*H.lift,f=h8*H.lift,v=A8*d+h8*p,m=h8*d-A8*p,h=.6+H.lift*.5,u=H.rad+2,A=Math.max(1,Math.floor((H.cx-u+y1)*n)),y=Math.max(1,Math.floor((H.cy-u+y1)*n)),Z=Math.min(V-2,Math.ceil((H.cx+u+c+h+y1)*n)),_=Math.min(V-2,Math.ceil((H.cy+u+f+h+y1)*n)),S=Z-A+3,$=_-y+3;un(S*$);let R=y8,N=Pr;for(let w=0,O=0;w<$;w++){let B=(y-1+w+.5)*L-y1-H.cy;for(let W=0;W<S;W++,O++){let T=(A-1+W+.5)*L-y1-H.cx,D=T*d+B*p,P=B*d-T*p,E=H.sdf(D,P);N[O]=E,R[O]=H.h(D,P,E)}}for(let w=1;w<$-1;w++){let O=y-1+w,B=(O+.5)*L-y1-H.cy;for(let W=1;W<S-1;W++){let T=w*S+W,D=A-1+W,P=(O*V+D)*4,E=(D+.5)*L-y1-H.cx,x1=N[T],S1=C[P],v2=C[P+1],T1=C[P+2],u2=C[P+3];if(H.lift>0&&u2>0&&x1>-1){let t2=E-c,K1=B-f,$1=1-.36*m2(.5-H.sdf(t2*d+K1*p,K1*d-t2*p)/(2*h));x1>0&&($1*=1-.2*Math.exp(-x1/1.5)),S1*=$1,v2*=$1,T1*=$1}let g1=.5-x1*n;if(g1>0){g1>1&&(g1=1);let t2=E*d+B*p,K1=B*d-E*p,$1=(R[T-1]-R[T+1])*.5*n,r2=(R[T-S]-R[T+S])*.5*n,A2=1/Math.sqrt($1*$1+r2*r2+1);$1*=A2,r2*=A2;let d0=0,F4=0,U0=0;if(l)if(l.r){let L2=Math.sqrt(E*E+B*B)+1e-6;d0=-B/L2,F4=E/L2,s.grain&&(U0=s.k?v8(L2,(t2*13+K1*7)/L2):k4(t2,K1))}else d0=l.x*d-l.y*p,F4=l.x*p+l.y*d,s.grain&&(U0=s.k?v8(t2*l.y-K1*l.x,t2*l.x+K1*l.y):k4(t2,K1));else s.grain&&(U0=k4(t2,K1));cn(s,$1,r2,A2,E+H.cx,B+H.cy,d0,F4);let O8=(H.occ?H.occ(t2,K1,x1,v,m):1)*(1+U0*s.grain),z5=x8*O8,I5=g8*O8,N5=b8*O8;if(H.ink){let L2=H.ink(t2,K1,n);z5+=(Zr-z5)*L2,I5+=(Zr-I5)*L2,N5+=(Zr-N5)*L2}if(H.pin){let L2=H.pin(t2,K1,n);z5+=(_r[0]-z5)*L2,I5+=(_r[1]-I5)*L2,N5+=(_r[2]-N5)*L2}if(z5=O4(z5),I5=O4(I5),N5=O4(N5),a){let L2=mn(s,$1,r2,A2,E+H.cx,B+H.cy,a);L2>0&&(z5+=(255-z5)*Math.min(1,L2*s.pr),I5+=(255-I5)*Math.min(1,L2*s.pg),N5+=(255-N5)*Math.min(1,L2*s.pb))}S1+=(z5-S1)*g1,v2+=(I5-v2)*g1,T1+=(N5-T1)*g1,g1*255>u2&&(u2=g1*255)}i[P]=S1,i[P+1]=v2,i[P+2]=T1,i[P+3]=u2}}return[A,y,Z-A+1,_-y+1]}function hn(i,C,e,t){let{px:r,rgba:o,nrm:a,mid:H}=C,V=t5/r,n=e.list;i.set(o);for(let L=0,s=0;L<r;L++){let l=(L+.5)*V-y1;for(let d=0;d<r;d++,s++){let p=H[s];if(!p)continue;let c=n[p],f=mn(c,a[s*3]/127,a[s*3+1]/127,a[s*3+2]/127,(d+.5)*V-y1,l,t);if(f<=.004)continue;let v=s*4;i[v]+=(255-i[v])*Math.min(1,f*c.pr),i[v+1]+=(255-i[v+1])*Math.min(1,f*c.pg),i[v+2]+=(255-i[v+2])*Math.min(1,f*c.pb)}}}var l0=(i,C,e)=>({box:[i-e,C-e,i+e,C+e],sdf:(t,r)=>y9(t-i,r-C,e)}),Hn=(i,C)=>({box:[-C,-C,C,C],sdf:(e,t)=>{let r=Math.sqrt(e*e+t*t);return Math.max(r-C,i-r)}}),Or=(i,C,e,t,r)=>({box:[i-e,C-t,i+e,C+t],sdf:(o,a)=>g9(o-i,a-C,e,t,r)}),T3=(i,C)=>({r:1,x:i,y:C}),R3={r:0,x:0,y:1},Rr=(i,C,e,t,r)=>[[0,i+r],[C-r,i+r],[t-r,e-r],[0,e-r]],P3=Math.PI/2,F3=(i,C,e,t,r,o,a)=>Array.from({length:a+1},(H,V)=>{let n=r+(o-r)*V/a;return[i+e*Math.cos(n),C+t*Math.sin(n)]}),Br=i=>(i[0][0]=0,i[i.length-1][0]=0,i);function m8(i,C,e,t,r,o,a){return Br([...F3(0,e-3.2,t,e-3.2-C,-P3,0,16),...F3(t+3.2,e-3.2,3.2,3.2,Math.PI,P3,4),[i,e],[i,r],...F3(a+3.2,r+3.2,3.2,3.2,-P3,-Math.PI,4),...F3(0,r+3.2,a,o-r-3.2,0,P3,16)])}var Kd=(i,C,e,t,r,o)=>Br([...F3(0,e,i,e-C,-P3,0,14),...F3(0,r,t,o-r,0,P3,14)]),Vn=i=>{let C=r=>+r.toFixed(2),e=i.map(r=>`${C(r[0])} ${C(r[1])}`),t=i.slice(1,-1).reverse().map(r=>`${C(-r[0])} ${C(r[1])}`);return`<path d="M ${e.concat(t).join(" L ")} Z"/>`},u8=(i,C,e,t)=>({cx:i,cy:C,lift:0,rad:e,mat:"body",brush:T3(0,0),sdf:(r,o)=>y9(r,o,e),h:(r,o,a)=>q1(a,1.1,.7)+1.6*(1-(r*r+o*o)/(e*e)),occ:(r,o,a)=>1-.72*m2((a+1)/.8),ink:(r,o,a)=>{let H=g9(r,o+.1*e,.085*e,.42*e,.04*e);return H=Math.min(H,y9(r,o-.3*e,.2*e)),H=Math.min(H,g9(r+.13*e,o-.1*e,.1*e,.085*e,.04*e)),f8(.5-H*a)},pin:t?(r,o,a)=>f8(.5-g9(r,o-.66*e,.15*e,.13*e,.03*e)*a):null}),jd=(i,C,e,t,r)=>({cx:i,cy:C,lift:r,rad:e+t,mat:"trim",brush:R3,sdf:(o,a)=>Wd(o,a,e,t),h:(o,a,H)=>q1(H,t*.5,t*.42)}),Qd=i=>{let C=.14*i,e=2.2,t=(r,o)=>Mn(o+e,C-Math.abs(r),6);return{cx:0,cy:0,lift:8,rad:i,mat:"body",brush:R3,sdf:(r,o)=>y9(r,o,i),h:(r,o,a)=>{if(a>=0)return-3*a;let H=Math.abs(r),V=q1(a,1.6,1.4),n=t(r,a);if(n<0){let s=n>-2.6?2.4*(1-Math.sqrt(1-Math.pow(1+n/2.6,2))):0;return V+s-.44*(H-C)}let L=H<C?q1(H-C,C*.8,7.5)*m2(-a/7):0;return V+2.4+L},occ:(r,o,a,H)=>{let V=t(r,a);if(V>=0)return 1;let n=m2(1-(Math.abs(r)-C)/(75*Math.abs(H)+1));return(r*H>0?1-.5*n:1+.3*Math.min(1,Math.abs(H)*3)*n)*(1-.3*Math.exp(V/2))}}},Yd=(i,C)=>{let e=G0(Rr(-36.5,10.4,36,13.8,2),2),t=G0(Rr(-33,7.9,32,11,1.4),1.4);return{cx:i,cy:C,lift:6,rad:39,mat:"trim",brush:R3,sdf:e,h:(r,o,a)=>{if(a>=0)return-3*a;let H=t(r,o);return H>=0?q1(a,1.5,1.3):1.3+ln(H,3.6,7)+(1.3*(1-r*r/121)-.07*r-.03*o)*m2(-H/3.6)}}};function nn(i,C){let e=(V,n,L,s)=>`<g class="key" style="--i:${V}" transform="translate(${n} ${L})">${s}</g>`,t=(V,n,L,s)=>e(n,L,s,`<text>${V}</text>`),r=(V,n="")=>`<path class="rim ${n}" d="${V}"/><path class="core" d="${V}"/>`,o='<path class="wave" d="M -8.4 -4.4 A 6.2 6.2 0 0 0 -8.4 4.4 M -11.6 -6.4 A 9 9 0 0 0 -11.6 6.4 M 8.4 -4.4 A 6.2 6.2 0 0 1 8.4 4.4 M 11.6 -6.4 A 9 9 0 0 1 11.6 6.4"/>',a=r("M -7.2 0 L 0 -6.4 L 7.2 0 M -5.3 -1.5 V 6 H 5.3 V -1.5"),H=`<g class="shackle">${r("M -3.5 -0.4 V -2.6 A 3.5 3.5 0 0 1 3.5 -2.6 V -0.4","state")}</g>${r("M -5.8 -0.4 H 5.8 V 6 H -5.8 Z","state")}`;return`<g class="keys">
        ${[1,2,3,4,5,6,7,8,9].map((V,n)=>t(V,n,(n%3-1)*i,C[Math.floor(n/3)])).join("")}
        ${e(4,0,C[1],o)}
        ${e(9,-i,C[3],a)}
        ${t(0,10,0,C[3])}
        <g class="padlock">${e(11,i,C[3],H)}</g>
      </g>`}var Ln={level_lock_pro(i,C){let r={...Hn(61.74,84),mat:"body",z:11,brush:T3(0,0),h:(n,L)=>{let s=Math.sqrt(n*n+L*L),l=Math.min(1,(84-s)/(84-61.74));return q1(s-84,3,2.6)+11*Math.sin(l*1.5708)+q1(61.74-s,1.8,1.8)-1.8}},o={...Hn(.692*84,61.74+.5),mat:"trim",z:6.3,brush:T3(0,0),h:(n,L,s)=>q1(s,.9,.6)+.45*(Math.sqrt(n*n+L*L)-.692*84)},a={outline:(n,L)=>y9(n,L,84),halo:[108,108],ring:'<circle r="90"/>'};if(C==="exterior"){let n=58.29599999999999,L=.355*84,s=.132*84,l={...l0(0,0,n),mat:"glass",z:5.6,h:(p,c)=>-.5*Math.exp(-Math.pow((c-L)/.4,2)),occ:(p,c)=>1-.6*Math.exp(-Math.pow((c-L)/.32,2)),glare:(p,c)=>{let f=c>L,v=f?(p-.3*n)*.93+(c-.54*n)*.36:(p-.28*n)*.93+(c+n)*.36,m=1-.5*f8((c+n)/(1.9*n));return(f?.065:.13)*m*m2(-v/2.6)}},d={...l0(0,s,.283*84),mat:"gloss",z:7.4,h:(p,c,f)=>q1(f,2.2,1.8)-1.3*m2((-f-2.5)/1)};return{...a,layers:[l,o,d,r],turn:u8(0,s,.238*84,!0),fx:""}}let H={...l0(0,0,.7*84),mat:"body",z:5.6,h:()=>0,occ:()=>.55},V={...l0(0,.668*84,1.5),mat:"gloss",z:5.9,h:(n,L,s)=>q1(s,1.5,.8)};return{...a,layers:[H,V,o,r],turn:Qd(.638*84),fx:`<circle class="led-dot" cy="${(.668*84).toFixed(1)}" r="0.75"/>`}},schlage_encode_plus(i,C){let e=i==="camelot";if(C==="interior"){let p=e?m8(52,-100,-86,40.5,80,100,45):null,c=p?G0(p,0):(u,A)=>g9(u,A,52,100,2.4),f=e?G0(Br([[0,17],[52.5,17],...F3(0,75,41,9.5,0,P3,12)]),0):G0(Rr(17,52.5,86,46,2),2),v={box:[-52,-100,52,100],sdf:c,mat:"body",z:10,brush:R3,h:(u,A,y)=>y>=0?-3*y:rn(y,f(u,A),q1(y,1.2,1),5)},m=e?u=>21+11*(1-u*u/2704):()=>21;return{layers:[v,{box:[-52,-100,52,33],sdf:(u,A)=>Mn(c(u,A),A-m(u),.5),mat:"cover",z:11.6,h:(u,A,y)=>q1(y,1.5,1.3)+(e?3.4:1.2)*(1-u*u/2704)}],outline:c,turn:Yd(0,21),halo:[82,112],ring:e?Vn(m8(58,-106,-92,44,86,106,48.5)):'<rect x="-58" y="-106" width="116" height="212" rx="7"/>',fx:""}}let t=57,r=[-49.8,-31.5,-13.3,4.9],o=57;if(e){let s=m8(t,-96,-75.5,47.5,68.8,96,46),l=G0(s,0),d=G0(Kd(43.8,-73.4,-60.8,43.8,12.3,21),2),p=(m,h)=>Math.min(d(m,h)-2.4,d(m,h-5.6)-2),c={box:[-t,-96,t,96],sdf:l,mat:"body",z:8,brush:R3,h:(m,h,u)=>{if(u>=0)return-3*u;let A=Math.min(1,-u/(7.5+8.5*m2((h-52)/34))),y=6*(A+.28*A*(1-A)),Z=p(m,h);if(Z>=0)return y;let _=Math.max(0,d(m,h));return y-2*(1-_/(_-Z))}},f={box:[-46,-76,46,24],sdf:d,mat:"screen",z:8.2,h:(m,h,u)=>q1(u,.8,.4),occ:(m,h,u)=>1-.35*Math.exp(u/1.6)},v={...l0(0,o,12.2),mat:"trim",z:10.6,brush:T3(0,o),h:(m,h,u)=>q1(u,2,1.7)-1.1*m2((-u-2.1)/.9)};return{layers:[c,f,v],outline:l,turn:u8(0,o,9.6),halo:[t+30,110],ring:Vn(m8(t+6,-102,-81.5,50.5,74.8,102,49)),fx:nn(29,r)}}let a=95,H=G0([[0,-85.5],[48,-85.5],[48,20.4],[42.5,77.5],[0,77.5]],1.5),V={...Or(0,0,t,a,2.6),mat:"body",z:8,brush:R3,h:(s,l,d)=>d>=0?-3*d:rn(d,H(s,l),q1(d,1.2,1),6)},n={...Or(0,-29.6,45.5,50,2.7),mat:"screen",z:8.3,h:(s,l,d)=>q1(d,.8,.4),occ:(s,l,d)=>1-.3*Math.exp(d/1.6)},L={...l0(0,o,12.5),mat:"gloss",z:9.6,h:(s,l,d)=>q1(d,2,1.6)-1.1*m2((-d-2.2)/.9)};return{layers:[V,n,L],turn:u8(0,o,9.9),halo:[t+30,a+14],ring:`<rect x="${-t-6}" y="${-a-6}" width="${t*2+12}" height="${a*2+12}" rx="7.5"/>`,fx:nn(29,r)}},deadbolt(i,C){let e=i==="square",t=e?64:70,r=e?{...Or(0,0,t,t,13),mat:"body",z:9,brush:R3,h:(H,V,n)=>ln(n,5.5,4.4)+1.5*m2((-n-11)/2.4)}:{...l0(0,0,t),mat:"body",z:9,brush:T3(0,0),h:(H,V,n)=>q1(n,8.5,6.5)+1.8*m2((-n-14)/2.6)+1.2*(1-(H*H+V*V)/(t*t))},o={halo:[t+32,t+32],ring:e?`<rect x="${-t-7}" y="${-t-7}" width="${t*2+14}" height="${t*2+14}" rx="20"/>`:`<circle r="${t+7}"/>`,fx:""};if(C==="exterior"){let H={...l0(0,0,30),mat:"trim",z:13,brush:T3(0,0),h:(V,n,L)=>q1(L,8,5)-1.2*m2((-L-7.4)/1.6)};return{...o,layers:[r,H],turn:u8(0,0,19)}}let a={...l0(0,0,20),mat:"trim",z:11.2,brush:T3(0,0),h:(H,V,n)=>q1(n,3.4,2.4)};return{...o,layers:[r,a],turn:jd(0,0,22,11,9)}}},sn=new Map;function fn(i,C,e){let t=T4(i),r=`${t}|${C}|${e}`,o=sn.get(r);return o||(o=(Ln[t]||Ln.deadbolt)(C,e),sn.set(r,o)),o}var w4=new Map;function vn(i,C){let e=w4.get(i);return e?w4.delete(i):e=C(),w4.set(i,e),w4.size>16&&w4.delete(w4.keys().next().value),e}var b9=[],S8=0;function Z8(i){b9.includes(i)||b9.push(i),S8||(S8=requestAnimationFrame(xn))}function xn(){S8=0;let i=performance.now();for(;b9.length&&performance.now()-i<8;)b9.shift().renderArt();b9.length&&(S8=requestAnimationFrame(xn))}var $4=Math.PI/180,gn={unlocked:0,locked:90*$4,locking:62*$4,unlocking:28*$4,jammed:44*$4,open:-22*$4,opening:-22*$4,unknown:0};function bn(i,C){let e=t=>`${(t/t5*100).toFixed(1)}%`;return`<div class="art" style="--dlc-halo:${e(i.halo[0])} ${e(i.halo[1])}">
      <div class="halo"></div>
      <div class="shake">
        <canvas class="lock"></canvas>
        <svg class="fx" viewBox="${-y1} ${-y1} ${t5} ${t5}" aria-hidden="true" focusable="false">
          ${i.fx}
          ${C?`<g class="ring">${i.ring}</g>`:""}
          <g class="burst">${i.ring}</g>
        </svg>
      </div>
    </div>`}var yn={lock:"locked",unlock:"unlocked",open:"open"},Xd={lock:"locking",unlock:"unlocking",open:"opening"};function Er(i,C){return(e,t,r,o)=>{let a=String(o.entity_id??"");return t==="lock"&&a===i&&yn[r]?(C.transitional&&setTimeout(()=>e.set(a,Xd[r]),250),setTimeout(()=>{let H=C.by?.(r);e.set(a,yn[r],H===void 0?void 0:{changed_by:H})},C.delay),!0):t==="switch"?(e.set(a,r==="turn_on"?"on":r==="turn_off"||e.get(a)?.state==="on"?"off":"on"),!0):t==="select"&&r==="select_option"?(e.set(a,String(o.option??"")),!0):!1}}function Jd(){let i="demo_level_lock",C="lock.front_door";return{platform:"matter",device:Y(i,"Level Home Inc.","Level Lock Pro","Front Door",{sw_version:"1.6.0",area_id:"entry"}),entities:[{entity_id:C,state:"locked",attributes:{friendly_name:"Front Door",supported_features:0}},{entity_id:"sensor.front_door_battery",state:"86",attributes:{friendly_name:"Front Door Battery",device_class:"battery",unit_of_measurement:"%",state_class:"measurement"},reg:{entity_category:"diagnostic"}},{entity_id:"sensor.front_door_battery_voltage",state:"3.06",attributes:{friendly_name:"Front Door Battery voltage",device_class:"voltage",unit_of_measurement:"V",state_class:"measurement"},reg:{entity_category:"diagnostic",translation_key:"battery_voltage"}}],service:Er(C,{transitional:!0,delay:1600})}}function ep(){let i="demo_schlage_lock",C="lock.back_door",e="back_door";return{platform:"schlage",device:Y(i,"Schlage","BE499WB","Back Door",{sw_version:"10.00.00264744",area_id:"kitchen"}),entities:[{entity_id:C,state:"unlocked",attributes:{friendly_name:"Back Door",supported_features:0,changed_by:"keypad - Guest"}},{entity_id:`sensor.${e}_battery`,state:"34",attributes:{friendly_name:"Back Door Battery",device_class:"battery",unit_of_measurement:"%",state_class:"measurement"},reg:{entity_category:"diagnostic"}},{entity_id:`binary_sensor.${e}_keypad_disabled`,state:"off",attributes:{friendly_name:"Back Door Keypad disabled",device_class:"problem"},reg:{entity_category:"diagnostic",translation_key:"keypad_disabled"}},{entity_id:`switch.${e}_beeper`,state:"on",attributes:{friendly_name:"Back Door Keypress Beep",device_class:"switch"},reg:{entity_category:"config",translation_key:"beeper"}},{entity_id:`switch.${e}_1_touch_locking`,state:"on",attributes:{friendly_name:"Back Door 1-Touch Locking",device_class:"switch"},reg:{entity_category:"config",translation_key:"lock_and_leave"}},{entity_id:`select.${e}_auto_lock_time`,state:"0",attributes:{friendly_name:"Back Door Auto-lock time",options:["0","15","30","60","120","240","300"]},reg:{entity_category:"config",translation_key:"auto_lock_time"}}],service:Er(C,{transitional:!1,delay:2600,by:()=>"mobile device - Guest"})}}function tp(){let i="demo_zwave_deadbolt",C="lock.side_door";return{platform:"zwave_js",device:Y(i,"Yale","Assure Lock SL, Touchscreen Deadbolt","Side Door",{model_id:"YRD256",sw_version:"1.2",area_id:"mudroom"}),entities:[{entity_id:C,state:"locked",attributes:{friendly_name:"Side Door",supported_features:0}},{entity_id:"sensor.side_door_battery_level",state:"58",attributes:{friendly_name:"Side Door Battery level",device_class:"battery",unit_of_measurement:"%",state_class:"measurement"},reg:{entity_category:"diagnostic"}}],service:Er(C,{transitional:!1,delay:1200})}}function Sn(i){return i==="schlage"?ep():i==="deadbolt"?tp():Jd()}function Zn(i){return i.entities.find(C=>C.entity_id.startsWith("lock."))?.entity_id??"lock.front_door"}var rp="door-lock-card-editor",_n={locked:{pose:"locked",tone:"locked",label:"Locked"},unlocked:{pose:"unlocked",tone:"unlocked",label:"Unlocked"},locking:{pose:"locking",tone:"pending",label:"Locking\u2026",pending:!0},unlocking:{pose:"unlocking",tone:"pending",label:"Unlocking\u2026",pending:!0},opening:{pose:"opening",tone:"pending",label:"Opening\u2026",pending:!0},open:{pose:"open",tone:"unlocked",label:"Open"},jammed:{pose:"jammed",tone:"jammed",label:"Jammed"},unavailable:{pose:"unknown",tone:"unavailable",label:"Unavailable"},unknown:{pose:"unknown",tone:"unavailable",label:"Unknown"}},wn={locked:["locked"],unlocked:["unlocked"],locking:["locking","locked"],unlocking:["unlocking","unlocked"],opening:["opening","open","unlocking","unlocked"],open:["open","unlocked"],jammed:["jammed","unlocked","locked"],unavailable:["unavailable","unknown","locked","unlocked"],unknown:["unknown","unavailable","locked","unlocked"]},Dr=["locked","unlocked","locking","unlocking","jammed","open","opening","unavailable"],$8={vertical:190,horizontal:150,compact:60},Cp=1,D5={layout:"vertical",show_name:!0,show_status:!0,show_battery:!0,show_last_changed:!0,last_changed_format:"relative",show_changed_by:!0,show_buttons:!1,show_indicator:!0,confirm:"none",animation_duration:700,battery_low_threshold:20,image_transition:"fade",image_fit:"contain"},P4=i=>Array.isArray(i)&&i.length>=3?`rgb(${i.slice(0,3).map(Number).join(", ")})`:typeof i=="string"&&i.trim()?i.trim():null,R4=(i,C,e)=>{i.dispatchEvent(new CustomEvent(C,{detail:e,bubbles:!0,composed:!0}))},ip=i=>/\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(i||""),op=(i,C,e)=>{try{return i?.localize?.(C)||e}catch{return e}},u5={locked:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 10.5V8a4.5 4.5 0 0 1 9 0v2.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="currentColor"/></svg>',unlocked:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 10.5V8a4.5 4.5 0 0 1 8.7-1.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="currentColor"/></svg>',open:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V4.5A1.5 1.5 0 0 1 6.5 3H15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M9 4.2 17.6 2.6A1 1 0 0 1 18.8 3.6V20.4a1 1 0 0 1-1.2 1L9 19.8Z" fill="currentColor"/><path d="M3 21h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',clock:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',alert:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2.5 20h19Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 9.5v5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="17.3" r="1.1" fill="currentColor"/></svg>',battery:'<svg class="batt-icon" viewBox="0 0 26 12" aria-hidden="true"><rect x="0.8" y="0.8" width="21.4" height="10.4" rx="2.6" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="23.2" y="3.6" width="2.2" height="4.8" rx="1" fill="currentColor"/><rect class="batt-fill" x="2.9" y="2.9" width="17.2" height="6.2" rx="1.2" fill="currentColor"/></svg>'},$n=typeof window<"u"&&window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)"):{matches:!1};function _8(i,C){try{let e=C?i?.entities?.[C]:void 0,t=e?.device_id?i?.devices?.[e.device_id]:void 0,r=[t?.manufacturer,t?.model,t?.name,e?.platform].filter(Boolean).join(" ").toLowerCase();if(/\blevel\b/.test(r))return/\+|\bplus\b/.test(r)&&!/\bpro\b/.test(r)?"level_lock_plus":"level_lock_pro";if(/schlage|allegion|encode/.test(r))return"schlage_encode_plus"}catch{}return"deadbolt"}function zr(i,C){if(!(!i?.entities||!C)){for(let e of Object.values(i.entities))if(e.device_id===C&&e.entity_id.startsWith("lock.")&&i.states[e.entity_id])return e.entity_id}}var ap=i=>{let C=E3(i);return C==="schlage_encode_plus"?"schlage":C==="deadbolt"?"deadbolt":"level"},kn=`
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
  `,w8=class extends HTMLElement{constructor(){super();this._entity="";this._demoLock="";this._pending=null;this._armed=null;this._error=null;this._displayState=null;this._sig=null;this._buildKey=null;this._quiet=!1;this._held=!1;this._batCache=null;this._imgLayer=null;this._imgSrc=null;this._turn={angle:0,vel:0,target:0,pending:!1,still:!1,wobble:0,cheer:0,rate:8,last:0};this._torch={x:0,y:0,k:0,goalX:0,goalY:0,goal:0};this._sweep=0;this._model=null;this._base=null;this._baseKey=null;this._ctx=null;this._lit=!1;this._raf=0;this._onResize=()=>{this._el?.canvas&&Z8(this)};this._frame=e=>{if(this._raf=0,!this._el||!this._model)return;let t=this._turn,r=this._torch,o=t.last?Math.min(.05,(e-t.last)/1e3):.016;t.last=e;let a=!1,H=t.rate,V=Math.ceil(o/.004),n=o/V;for(let d=0;d<V;d++)t.vel+=(-H*H*(t.angle-t.target)-2*.74*H*t.vel)*n,t.angle+=t.vel*n;let L=Math.abs(t.angle-t.target);if(L<.002&&Math.abs(t.vel)<.03?(t.angle=t.target,t.vel=0):a=!0,t.cheer&&L<.07){let d=t.cheer;t.cheer=0,this._arrive(d)}let s=$n.matches||t.still;t.wobble=t.pending&&!s?Math.min(1,t.wobble+o*2.5):Math.max(0,t.wobble-o*5),t.wobble>0&&(a=!0);let l=t.angle+Math.sin(e/150)*.055*t.wobble;if(this._sweep){let d=(e-this._sweep)/650;d>=1||r.goal>0?(this._sweep=0,r.goal||(r.k=0)):d>=0&&(r.x=-100+200*d,r.y=-55+50*d,r.k=Math.sin(Math.PI*d)*.8),a=!0}else{let d=1-Math.exp(-o*14);r.x+=(r.goalX-r.x)*d,r.y+=(r.goalY-r.y)*d,r.k+=(r.goal-r.k)*(1-Math.exp(-o*9)),Math.abs(r.goal-r.k)<.004?r.k=r.goal:a=!0,r.k>0&&Math.abs(r.goalX-r.x)+Math.abs(r.goalY-r.y)>.3&&(a=!0)}this._paint(l),a&&(this._raf=requestAnimationFrame(this._frame))};this.attachShadow({mode:"open"})}static getConfigElement(){return document.createElement(rp)}static getStubConfig(e){let t=Object.keys(e?.states??{}).filter(r=>r.startsWith("lock."));return t.length?{entity:t[0],lock_type:_8(e,t[0])}:{demo:!0}}setConfig(e){if(!e||typeof e!="object")throw new Error("Invalid configuration");if(!e.entity&&!e.device&&!e.demo)throw new Error("Please set a lock entity, e.g. entity: lock.front_door");if(e.entity&&String(e.entity).split(".")[0]!=="lock")throw new Error(`"${e.entity}" is not a lock entity (expected lock.*)`);if(e.lock_type&&!E3(e.lock_type))throw new Error(`Unknown lock_type "${e.lock_type}". Use one of: ${Object.keys(E5).join(", ")}`);let t=this._config;t&&(t.entity!==e.entity||t.device!==e.device||!!t.demo!=!!e.demo)&&(this._pending=null,this._displayState=null),this._config={...e},this._buildKey=null,this._sig=null,this._batCache=null,this._setupDemo(),this._render()}set hass(e){this._liveHass=e,!this._demo&&(this._hass=e,this._render())}get hass(){return this._liveHass}connectedCallback(){this._timer=setInterval(()=>this._updateChanged(),3e4),window.addEventListener("resize",this._onResize),this._demo&&!this._demoUnsub&&this._subscribeDemo(),this._sig=null,this._render(),this._watchArt(),this._model&&this._wake()}disconnectedCallback(){clearInterval(this._timer),clearTimeout(this._pendingTimer),clearTimeout(this._armTimer),clearTimeout(this._errorTimer),clearTimeout(this._holdTimer),clearTimeout(this._dblTimer),window.removeEventListener("resize",this._onResize),this._resizeObserver?.disconnect(),cancelAnimationFrame(this._raf),this._raf=0,this._demoUnsub?.(),this._demoUnsub=void 0}getCardSize(){let e=this._config?this._resolve():null;return e?e.layout==="compact"?e.showButtons?2:1:e.layout==="horizontal"?Math.max(3,Math.ceil(e.artSize/50)):2+Math.ceil(e.artSize/50)+(e.showButtons?1:0):5}getGridOptions(){let e=this._config?.layout||D5.layout;return e==="compact"?{columns:6,min_columns:4,rows:"auto"}:e==="horizontal"?{columns:12,min_columns:6,rows:"auto"}:{columns:6,min_columns:4,rows:"auto"}}_setupDemo(){let e=!!this._config?.demo,t=ap(this._config?.lock_type);if(e&&this._demo&&this._demoKind===t)return;if(this._demoUnsub?.(),this._demoUnsub=void 0,this._demo=void 0,!e){this._hass=this._liveHass;return}let r=Sn(t);this._demo=new K3().add(r),this._demoKind=t,this._demoLock=Zn(r),this._hass=this._demo.snapshot(),this.isConnected&&this._subscribeDemo()}_subscribeDemo(){let e=this._demo;e&&(this._demoUnsub=e.subscribe(t=>{this._demo===e&&(this._hass=t,this._render())}))}_entityId(){let e=this._config;return e?this._demo?this._demoLock:e.entity?e.entity:zr(this._hass,e.device)??"":""}_resolve(){let e=this._config,t=c=>e[c]!==void 0&&e[c]!==null&&e[c]!==""?e[c]:D5[c],r=E3(e.lock_type)||_8(this._hass,this._entity||this._entityId()),o=E5[r],a=e.lock_style&&o.styles[e.lock_style]?e.lock_style:Object.keys(o.styles)[0],H=e.view==="exterior"||e.view==="interior"?e.view:o.view,V=e.layout==="vertical"||e.layout==="horizontal"||e.layout==="compact"?e.layout:D5.layout,n=P4(e.color),L=e.finish||(n?"custom":o.finish);L!=="custom"&&!B3[L]&&(L=o.finish);let s=e.images&&typeof e.images=="object"?e.images:{},l=Dr.some(c=>typeof s[c]=="string"&&s[c].trim()),d=Number(e.art_size)>0?Number(e.art_size):$8[V],p=e.animations===!1;return{type:r,style:a,view:H,layout:V,finish:L,customColor:n,images:s,hasImages:l,artSize:d,showIndicator:!!t("show_indicator"),showName:!!t("show_name"),showStatus:!!t("show_status"),showBattery:!!t("show_battery"),showChanged:!!t("show_last_changed"),showChangedBy:!!t("show_changed_by"),showButtons:!!t("show_buttons"),changedFormat:e.last_changed_format==="absolute"||e.last_changed_format==="both"?e.last_changed_format:"relative",confirm:e.confirm===!0?"unlock":["none","unlock","lock","both"].includes(e.confirm)?e.confirm:D5.confirm,duration:p?0:Math.max(0,Number(t("animation_duration"))||0),lowBattery:Number(t("battery_low_threshold"))||20,transition:["fade","slide","zoom","flip","none"].includes(e.image_transition)?e.image_transition:D5.image_transition,imageFit:["contain","cover","fill","scale-down"].includes(e.image_fit)?e.image_fit:D5.image_fit,still:p}}_finish(e){if(e.finish==="custom"&&e.customColor){let r=this._resolveColor(e.customColor);if(r)return{key:`rgb${r.join(",")}`,spec:pn(r)}}let t=B3[e.finish]?e.finish:E5[e.type].finish;return{key:t,spec:B3[t]}}_resolveColor(e){try{let t=document.createElement("span");if(t.style.color=e,!t.style.color)return null;this.shadowRoot.appendChild(t);let r=getComputedStyle(t).color||e;t.remove();let o=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});return o?(o.fillStyle="#000",o.fillStyle=r,o.fillRect(0,0,1,1),[...o.getImageData(0,0,1,1).data.slice(0,3)]):null}catch{return null}}_render(){if(!this._config||!this._hass)return;let e=this._entityId();e!==this._entity&&(this._entity=e,this._batCache=null,this._sig=null);let t=e?this._hass.states[e]:void 0;if(!t){this._renderWarning(e?`Entity not available: ${e}`:"No lock found on this device. Set entity: lock.\u2026 instead.");return}let r=this._resolve(),o=JSON.stringify([r,this._config.name]);o!==this._buildKey&&(this._build(r),this._buildKey=o,this._r=r),this._update(t)}_renderWarning(e){this._buildKey=null,this._sig=null,this._el=void 0,this._model=null;let t=this.shadowRoot;t.innerHTML=`<style>${kn}</style><ha-card><div class="warning">${u5.alert}<span></span></div></ha-card>`,t.querySelector(".warning span").textContent=e}_build(e){let t=this.shadowRoot;this._model=e.hasImages?null:fn(e.type,e.style,e.view);let r=this._model?bn(this._model,e.showIndicator):`<div class="images t-${e.transition}"></div>`;t.innerHTML=`<style>${kn}</style>
        <ha-card class="layout-${e.layout}${e.showButtons?" has-actions":""}${e.still?" still":""} no-anim">
          <div class="header"${e.showName?"":" hidden"}>
            <div class="name"${e.showName?"":" hidden"}></div>
            <button class="battery" type="button" hidden>${u5.battery}<span class="batt-text"></span></button>
          </div>
          <div class="stage${e.hasImages?" has-images":""}" role="button" tabindex="0">${r}<div class="hint"></div></div>
          <div class="info">
            <div class="status"${e.showStatus?"":" hidden"}><span class="status-icon"></span><span class="status-text"></span></div>
            <div class="changed" hidden>${u5.clock}<span class="changed-text"></span></div>
            <div class="error" hidden>${u5.alert}<span class="error-text"></span></div>
          </div>
          <div class="actions"${e.showButtons?"":" hidden"}>
            <button class="btn" type="button" data-service="lock">${u5.locked}<span></span></button>
            <button class="btn" type="button" data-service="unlock">${u5.unlocked}<span></span></button>
            <button class="btn" type="button" data-service="open" hidden>${u5.open}<span></span></button>
          </div>
        </ha-card>`;let o=n=>t.querySelector(n);this._el={card:o("ha-card"),header:o(".header"),name:o(".name"),battery:o(".battery"),battText:o(".batt-text"),battFill:o(".batt-fill"),stage:o(".stage"),images:o(".images"),art:o(".art"),shake:o(".shake"),canvas:o(".lock"),hint:o(".hint"),status:o(".status"),statusIcon:o(".status-icon"),statusText:o(".status-text"),changed:o(".changed"),changedText:o(".changed-text"),error:o(".error"),errorText:o(".error-text"),keys:o(".keys"),burst:o(".burst"),buttons:[...t.querySelectorAll(".btn")]},this._imgLayer=null,this._imgSrc=null,this._displayState=null,this._sig=null,this._base=null,this._baseKey=null,this._ctx=null,this._torch.k=this._torch.goal=0,this._sweep=0,this._turn.cheer=0;let a=this.style,H=this._config;H.animation_duration!==void 0&&H.animation_duration!==""||e.still?a.setProperty("--dlc-duration",`${e.duration}ms`):a.removeProperty("--dlc-duration"),a.setProperty("--dlc-art-size",`${e.artSize}px`),a.setProperty("--dlc-image-fit",e.imageFit);let V={locked_color:"--dlc-locked",unlocked_color:"--dlc-unlocked",jammed_color:"--dlc-jammed",pending_color:"--dlc-pending",unavailable_color:"--dlc-unavailable"};for(let[n,L]of Object.entries(V)){let s=P4(H[n]);s?a.setProperty(L,s):a.removeProperty(L)}this._bindEvents(),this._watchArt(),requestAnimationFrame(()=>requestAnimationFrame(()=>this._el?.card.classList.remove("no-anim")))}_watchArt(){this._resizeObserver?.disconnect();let e=this._el?.art;!e||!this.isConnected||(window.ResizeObserver&&(this._resizeObserver=new ResizeObserver(()=>Z8(this)),this._resizeObserver.observe(e)),Z8(this))}renderArt(){let e=this._el,t=this._r;if(!e||!e.canvas||!e.art||!t||!this._model||!this.isConnected)return;let r=e.art.clientHeight;if(!r)return;let o=Math.max(48,Math.min(640,Math.round(r*Math.min(window.devicePixelRatio||1,2.5)))),a=this._finish(t),H=[T4(t.type),t.style,t.view,a.key,o].join("|");if(H===this._baseKey)return;this._baseKey=H;let V=dn(a.spec),n=this._model;this._mats=V,this._base=vn(H,()=>An(n,V,o)),e.canvas.width=e.canvas.height=o,this._ctx=e.canvas.getContext("2d"),this._ctx&&(this._img=this._ctx.createImageData(o,o),this._lit=!0,this._paint(),e.canvas.classList.add("ready"))}_paint(e){let t=this._base;if(!t||!this._ctx||!this._img||!this._model||!this._mats)return;e===void 0&&(e=this._turn.angle);let r=this._img.data,o=this._torch.k>.004?this._torch:null;if(o||this._lit){o?hn(r,t,this._mats,o):r.set(t.rgba),Fr(r,r,t,this._model,this._mats,e,o),this._ctx.putImageData(this._img,0,0),this._lit=!!o;return}let[a,H,V,n]=Fr(r,t.rgba,t,this._model,this._mats,e,null);this._ctx.putImageData(this._img,0,0,a,H,V,n)}_setPose(e,t,r){if(!this._model){r&&this._celebrate();return}let o=this._turn;o.target=gn[e]||0,o.pending=t,o.cheer=r||0;let a=this._duration();o.still=a<=0,o.rate=4/(.74*Math.max(.12,a/1e3)),(o.still||this._el.card.classList.contains("no-anim"))&&(o.angle=o.target,o.vel=0,o.cheer=0,r&&this._arrive(r),this._paint()),this._wake()}_duration(){if(this._r?.still)return 0;let e=getComputedStyle(this).getPropertyValue("--dlc-duration").trim(),t=parseFloat(e);return Number.isNaN(t)?this._r?.duration??D5.animation_duration:/ms$/.test(e)?t:t*1e3}_wake(){!this._raf&&this.isConnected&&(this._turn.last=0,this._raf=requestAnimationFrame(this._frame))}_arrive(e){this._celebrate();let t=this._el;if($n.matches||this._turn.still||t.card.classList.contains("no-anim")||e!==2||!t.shake)return;let o=t.shake;o.classList.remove("thunk"),o.getBoundingClientRect(),o.classList.add("thunk"),this._torch.goal||(this._sweep=performance.now())}_aim(e){let t=this._el?.canvas;if(!t)return;let r=this._torch;if(!e)r.goal=0;else{let o=t.getBoundingClientRect();if(!o.width)return;r.goalX=(e.clientX-o.left)/o.width*t5-y1,r.goalY=(e.clientY-o.top)/o.height*t5-y1,!r.goal&&r.k<.01&&(r.x=r.goalX,r.y=r.goalY),r.goal=1}this._wake()}_bindEvents(){let{stage:e,battery:t,buttons:r}=this._el,o=()=>{let H=this._actionConfig("double_tap");return!!H.action&&H.action!=="none"};e.addEventListener("click",H=>{if(H.stopPropagation(),this._held){this._held=!1;return}if(o()){this._dblTimer?(clearTimeout(this._dblTimer),this._dblTimer=void 0,this._runAction("double_tap")):this._dblTimer=setTimeout(()=>{this._dblTimer=void 0,this._runAction("tap")},250);return}this._runAction("tap")}),e.addEventListener("keydown",H=>{(H.key==="Enter"||H.key===" ")&&(H.preventDefault(),this._runAction("tap"))});let a=()=>clearTimeout(this._holdTimer);e.addEventListener("pointerdown",H=>{H.button!==void 0&&H.button!==0||(this._held=!1,a(),this._holdTimer=setTimeout(()=>{this._held=!0,this._runAction("hold")},500),e.classList.add("pressed"),this._aim(H))}),e.addEventListener("pointermove",H=>{(H.pointerType!=="touch"||e.classList.contains("pressed"))&&this._aim(H)});for(let H of["pointerup","pointerleave","pointercancel"])e.addEventListener(H,V=>{a(),e.classList.remove("pressed"),(H!=="pointerup"||V.pointerType!=="mouse")&&this._aim(null)});e.addEventListener("contextmenu",H=>H.preventDefault()),t.addEventListener("click",H=>{if(H.stopPropagation(),this._demo)return;let V=this._batteryEntityId();R4(this,"hass-more-info",{entityId:V||this._entity})});for(let H of r)H.addEventListener("click",V=>{V.stopPropagation(),this._request(H.dataset.service??"","button")})}_update(e){let t=this._r,r=this._el;if(!r)return;let o=this._hass;this._pending&&(e.state!==this._pending.from||e.last_changed!==this._pending.changed)&&this._clearPending();let a=this._pending?this._pending.state:e.state,H=_n[a]||_n.unknown,V=t.showBattery?this._batteryInfo(e):null,n=((e.attributes.supported_features||0)&Cp)!==0,L=JSON.stringify([a,e.last_changed,e.attributes.friendly_name,e.attributes.changed_by,V,this._armed?.service,this._error,n,o.locale?.language]);if(L===this._sig)return;this._sig=L;let s=r.card;for(let y of[...s.classList])(y.startsWith("pose-")||y.startsWith("tone-"))&&s.classList.remove(y);s.classList.add(`pose-${H.pose}`,`tone-${H.tone}`),s.classList.toggle("pending",!!H.pending),H.pending&&r.keys&&r.keys.classList.remove("flash");let l=this._displayState;if(this._displayState=a,l!==a){let y=!!l&&!H.pending&&!this._quiet,Z=H.tone==="locked"||H.tone==="unlocked";this._quiet=!1,this._setPose(H.pose,!!H.pending,y?Z?2:1:0)}t.hasImages&&this._setImage(a,!!H.pending);let d=this._config.name||e.attributes.friendly_name||this._entity;r.name.textContent=d,this._renderBattery(V);let p=this._stateLabel(e,a,H);r.statusText.textContent=p,r.statusIcon.innerHTML=H.pose==="locked"||H.pose==="locking"?u5.locked:H.pose==="jammed"||H.pose==="unknown"?u5.alert:H.pose==="open"||H.pose==="opening"?u5.open:u5.unlocked,this._updateChanged(e),r.error.hidden=!this._error,r.errorText.textContent=this._error||"";let c=this._armed&&this._armed.source==="stage";r.stage.classList.toggle("armed-stage",!!c),c&&(r.hint.textContent=this._confirmText(this._armed.service),r.hint.classList.toggle("lock",this._armed.service==="lock"));let f=a==="locked"||a==="locking",v=a==="unlocked"||a==="unlocking",m=a==="open"||a==="opening",h=e.state==="unavailable";for(let y of r.buttons){let Z=y.dataset.service??"";Z==="open"&&(y.hidden=!n);let _=this._armed&&this._armed.source==="button"&&this._armed.service===Z;y.classList.toggle("armed",!!_),y.classList.toggle("active",Z==="lock"?f:Z==="unlock"?v:m),y.disabled=h,y.querySelector("span").textContent=_?this._confirmText(Z,!0):this._serviceLabel(Z)}let u=this._actionConfig("tap");r.stage.classList.toggle("no-tap",!u||u.action==="none");let A=this._toggleService(e.state);r.stage.setAttribute("aria-label",`${d}: ${p}.`+(u&&u.action==="toggle"&&A?` Activate to ${this._serviceLabel(A).toLowerCase()}.`:""))}_celebrate(){let e=this._el;if(!e||e.card.classList.contains("no-anim")||this._r?.still)return;let t=(r,o)=>{r&&(r.classList.remove(o),r.getBoundingClientRect(),r.classList.add(o))};t(e.burst,"go"),t(e.keys,"flash")}_stateLabel(e,t,r){let o=this._hass;try{if(o?.formatEntityState){let a=t===e.state?o.formatEntityState(e):o.formatEntityState(e,t);if(a&&a!==t)return a}}catch{}return r.label}_serviceLabel(e){let t={lock:"Lock",unlock:"Unlock",open:"Open"}[e]||e;return op(this._hass,`ui.card.lock.${e}`,t)}_confirmText(e,t){let r=this._serviceLabel(e).toLowerCase();return t?`Confirm ${r}?`:`Tap again to ${r}`}_updateChanged(e){let t=this._el,r=this._r;if(!t||!r||!this._hass)return;if(e=e||this._hass.states[this._entity],!e||!r.showChanged){t.changed.hidden=!0;return}let o=new Date(e.last_changed);if(Number.isNaN(o.getTime())){t.changed.hidden=!0;return}let a=[];r.changedFormat!=="absolute"&&a.push(this._relative(o)),r.changedFormat!=="relative"&&a.push(this._absolute(o));let H=r.showChangedBy?String(e.attributes.changed_by??"").trim():"",V=a.join(" \xB7 ");H&&!/^(unknown|unavailable|none|null|undefined|n\/a)$/i.test(H)&&(V+=` \xB7 ${H}`),t.changed.hidden=!1,t.changedText.textContent=V,t.changed.title=this._absolute(o,!0)}_lang(){let e=this._hass;return e?.locale?.language||e?.language||navigator.language||"en"}_relative(e){let t=this._lang(),r=(e.getTime()-Date.now())/1e3,o=Math.abs(r),a;try{a=new Intl.RelativeTimeFormat(t,{numeric:"auto"})}catch{a=new Intl.RelativeTimeFormat("en",{numeric:"auto"})}if(o<45)return t.startsWith("en")?"Just now":a.format(0,"second");let H=[[60,"second",1],[3600,"minute",60],[86400,"hour",3600],[604800,"day",86400],[2629800,"week",604800],[31557600,"month",2629800],[1/0,"year",31557600]];for(let[V,n,L]of H)if(o<V){let s=a.format(Math.round(r/L),n);return s.charAt(0).toLocaleUpperCase(t)+s.slice(1)}return""}_absolute(e,t){let r=this._hass,o=r?.locale,a={};o?.time_format==="12"&&(a.hour12=!0),o?.time_format==="24"&&(a.hour12=!1),o?.time_zone==="server"&&r?.config?.time_zone&&(a.timeZone=r.config.time_zone);let H=new Date().toDateString()===e.toDateString(),V=t?{dateStyle:"full",timeStyle:"medium"}:H?{hour:"numeric",minute:"2-digit"}:{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"};try{return new Intl.DateTimeFormat(this._lang(),{...V,...a}).format(e)}catch{return e.toLocaleString()}}_batteryEntityId(){let e=this._config,t=this._hass;if(e.battery_entity)return e.battery_entity;if(!t)return null;let r=this._entity;if(!this._batCache||this._batCache.entities!==t.entities){let a=null,H=t.entities?.[r];if(H?.device_id){let V=Object.values(t.entities).filter(s=>s.device_id===H.device_id&&s.entity_id!==r).map(s=>t.states[s.entity_id]).filter(Boolean),n=s=>V.find(l=>l.entity_id.startsWith(s+".")&&l.attributes.device_class==="battery"),L=n("sensor")||n("binary_sensor");a=L?L.entity_id:null}this._batCache={entities:t.entities,id:a}}if(this._batCache.id)return this._batCache.id;let o=r.split(".")[1];return[`sensor.${o}_battery`,`sensor.${o}_battery_level`].find(a=>t.states[a])||null}_batteryInfo(e){let t=this._hass,r=this._batteryEntityId();if(r){let H=t.states[r];if(!H||H.state==="unavailable"||H.state==="unknown")return null;if(r.startsWith("binary_sensor."))return{low:H.state==="on",binary:!0};let V=parseFloat(H.state);return Number.isNaN(V)?null:{level:V}}let o=e.attributes.battery_level??e.attributes.battery,a=parseFloat(o);return Number.isNaN(a)?null:{level:a}}_renderBattery(e){let{battery:t,battText:r,battFill:o,header:a}=this._el,H=this._r;if(a.hidden=!H.showName&&!e,!e){t.hidden=!0;return}t.hidden=!1;let V=H.lowBattery,n;e.binary?(n=e.low?12:100,r.textContent=e.low?"Low":"OK"):(n=Math.max(0,Math.min(100,e.level??0)),r.textContent=`${Math.round(n)}%`);let L=e.binary?e.low:n<=V,s=!e.binary&&!L&&n<=V*2;t.classList.toggle("low",!!L),t.classList.toggle("warn",!!s),o&&o.setAttribute("width",String(Math.max(1.2,17.2*n/100))),t.title=`Battery: ${r.textContent}`,t.setAttribute("aria-label",t.title)}_imageFor(e){let t=this._r.images;for(let r of wn[e]||wn.unknown){let o=t[r];if(typeof o=="string"&&o.trim())return{src:o.trim(),exact:r===e}}return null}_setImage(e,t){let r=this._el?.images;if(!r)return;let o=this._imageFor(e);if(r.classList.toggle("pulse",!!(t&&o&&!o.exact)),!o||o.src===this._imgSrc){this._imgLayer instanceof HTMLVideoElement&&(this._imgLayer.loop=t);return}let a=ip(o.src),H;if(a){let L=document.createElement("video");Object.assign(L,{muted:!0,autoplay:!0,playsInline:!0,loop:t}),L.setAttribute("muted",""),L.setAttribute("playsinline",""),H=L}else{let L=document.createElement("img");L.alt="",L.decoding="async",H=L}H.className="layer",H.src=o.src;let V=this._imgLayer;this._imgLayer=H,this._imgSrc=o.src;let n=!!V&&this._r.transition!=="none"&&!this._el.card.classList.contains("no-anim");if(n&&H.classList.add("enter"),r.appendChild(H),H instanceof HTMLVideoElement&&H.play?.()?.catch(()=>{}),!!V){if(!n){V.remove();return}requestAnimationFrame(()=>requestAnimationFrame(()=>{H.classList.remove("enter"),V.classList.add("leave")})),setTimeout(()=>V.remove(),this._r.duration+100)}}_actionConfig(e){let r=this._config[`${e}_action`];return r&&typeof r=="object"?r:typeof r=="string"?{action:r}:{action:e==="tap"?"toggle":e==="hold"?"more-info":"none"}}_toggleService(e){return e==="locked"||e==="jammed"||e==="locking"?"unlock":e==="unlocked"||e==="open"||e==="unknown"||e==="unlocking"?"lock":null}_runAction(e){let t=this._actionConfig(e),r=this._hass;if(!t||!r)return;let o=t.entity||this._entity,a=()=>{if(!t.confirmation)return!0;let H=typeof t.confirmation=="object"&&t.confirmation.text||"Are you sure?";return window.confirm(H)};switch(t.action){case"toggle":{if(this._pending)return;let H=r.states[this._entity],V=H&&this._toggleService(H.state);V&&this._request(V,"stage");return}case"lock":case"unlock":case"open":this._request(t.action,"stage");return;case"more-info":this._demo||R4(this,"hass-more-info",{entityId:o});return;case"navigate":if(!t.navigation_path||!a())return;t.navigation_replace?history.replaceState(null,"",t.navigation_path):history.pushState(null,"",t.navigation_path),R4(window,"location-changed",{replace:!!t.navigation_replace});return;case"url":t.url_path&&a()&&window.open(t.url_path,"_blank","noopener");return;case"perform-action":case"call-service":{let H=t.perform_action||t.service;if(!H||!a())return;let[V,n]=H.split(".",2);r.callService(V,n,t.data||t.service_data||{},t.target);return}case"none":return;default:R4(this,"hass-action",{config:{entity:o,[`${e}_action`]:t},action:e})}}_needsConfirm(e){let t=this._r.confirm;return t==="both"?!0:t==="unlock"?e==="unlock"||e==="open":t==="lock"?e==="lock":!1}_request(e,t){if(this._needsConfirm(e)&&!(this._armed&&this._armed.service===e&&this._armed.source===t)){this._armed={service:e,source:t},clearTimeout(this._armTimer),this._armTimer=setTimeout(()=>{this._armed=null,this._sig=null,this._render()},4e3),this._sig=null,this._render();return}clearTimeout(this._armTimer),this._armed=null,this._callLock(e)}_callLock(e){let t=this._hass,r=this._entity,o=t?.states[r];if(!t||!o)return;let a={lock:"locked",unlock:"unlocked",open:"open"}[e];o.state!==a&&(this._pending={state:{lock:"locking",unlock:"unlocking",open:"opening"}[e],from:o.state,changed:o.last_changed},clearTimeout(this._pendingTimer),this._pendingTimer=setTimeout(()=>{this._clearPending(),this._quiet=!0,this._sig=null,this._render()},e==="open"?1e4:3e4)),this._setError(null),this._sig=null,this._render();let H={entity_id:r};this._config.code&&(H.code=String(this._config.code)),Promise.resolve(t.callService("lock",e,H)).catch(V=>{this._pending&&(this._quiet=!0),this._clearPending(),this._setError(V?.message||`Could not ${e}`)})}_clearPending(){this._pending=null,clearTimeout(this._pendingTimer)}_setError(e){this._error=e,clearTimeout(this._errorTimer),e&&(this._errorTimer=setTimeout(()=>this._setError(null),6e3)),this._sig=null,this._render()}};window.DoorLockCardInfo={version:"1.08",finishes:B3,lockTypes:E5};var Hp={entity:"Lock entity",name:"Name",lock_type:"Lock model",lock_style:"Style",view:"View",finish:"Finish",color:"Custom finish color",layout:"Layout",art_size:"Lock height (px)",show_indicator:"Show status ring",show_name:"Show name",show_status:"Show lock status",show_battery:"Show battery level",battery_entity:"Battery entity (auto-detected if empty)",battery_low_threshold:"Low battery threshold (%)",show_last_changed:"Show last changed",last_changed_format:"Last changed format",show_changed_by:"Show who/what changed it",show_buttons:"Show lock / unlock buttons",confirm:"Require confirmation",animation_duration:"Animation duration (ms)",animations:"Animations",tap_action:"Tap action",hold_action:"Hold action",double_tap_action:"Double tap action",locked_color:"Locked color",unlocked_color:"Unlocked color",pending_color:"Locking / unlocking color",jammed_color:"Jammed color",image_transition:"Image transition",image_fit:"Image fit",locked:"Locked image",unlocked:"Unlocked image",locking:"Locking image (optional)",unlocking:"Unlocking image (optional)",jammed:"Jammed image (optional)",open:"Open image (optional)",opening:"Opening image (optional)",unavailable:"Unavailable image (optional)",demo:"Demo mode (simulated lock)"},Vp={images:"Use your own pictures instead of the built-in lock. Enter a URL or a /local/\u2026 path (files in config/www). PNG, JPG, SVG, WebP, animated GIF, MP4 and WebM all work. Missing states fall back to the locked/unlocked image.",battery_entity:"Leave empty to find the battery sensor on the lock's device automatically.",art_size:"Defaults: 190 vertical, 150 horizontal, 60 compact.",animations:"Off draws a still picture: the lock turns at once and nothing pulses or shakes."},np=["color","locked_color","unlocked_color","pending_color","jammed_color"],Lp=i=>{let C=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(i).trim());if(!C)return null;let e=C[1].length===3?C[1].replace(/./g,"$&$&"):C[1];return[0,2,4].map(t=>parseInt(e.slice(t,t+2),16))},Ir=i=>Object.entries(i).map(([C,e])=>({value:C,label:typeof e=="string"?e:e.label}));function Nr(i,C){let e=E3(i.lock_type);return e||(i.demo?"level_lock_pro":_8(C,i.entity||zr(C,i.device)))}function sp(i,C){let e=E5[Nr(i,C)],t=Ir(e.styles),r=(i.finish||(P4(i.color)?"custom":e.finish))==="custom",o=V=>({select:{mode:"dropdown",options:V}}),a={boolean:{}},H=Object.fromEntries(Object.entries(B3).map(([V,n])=>[V,n.label??V]));return[{name:"entity",required:!i.demo&&!i.device,selector:{entity:{domain:"lock"}}},{name:"name",selector:{text:{}}},{name:"appearance",type:"expandable",flatten:!0,expanded:!0,title:"Lock appearance",icon:"mdi:lock-smart",schema:[{name:"",type:"grid",schema:[{name:"lock_type",selector:o(Ir(E5))},...t.length>1?[{name:"lock_style",selector:o(t)}]:[],{name:"view",selector:o([{value:"exterior",label:"Exterior (outside)"},{value:"interior",label:"Interior (inside)"}])},{name:"finish",selector:o([...Ir(H),{value:"custom",label:"Custom color\u2026"}])}]},...r?[{name:"color",selector:{color_rgb:{}}}]:[],{name:"show_indicator",selector:a}]},{name:"layout_section",type:"expandable",flatten:!0,title:"Layout & information",icon:"mdi:view-dashboard-outline",schema:[{name:"",type:"grid",schema:[{name:"layout",selector:o([{value:"vertical",label:"Vertical"},{value:"horizontal",label:"Horizontal"},{value:"compact",label:"Compact"}])},{name:"art_size",selector:{number:{min:40,max:400,step:5,mode:"box",unit_of_measurement:"px"}}},{name:"show_name",selector:a},{name:"show_status",selector:a},{name:"show_last_changed",selector:a},{name:"show_changed_by",selector:a},{name:"last_changed_format",selector:o([{value:"relative",label:"Relative (5 minutes ago)"},{value:"absolute",label:"Time (3:42 PM)"},{value:"both",label:"Both"}])},{name:"show_buttons",selector:a},{name:"show_battery",selector:a},{name:"battery_low_threshold",selector:{number:{min:1,max:99,mode:"box",unit_of_measurement:"%"}}}]},{name:"battery_entity",selector:{entity:{domain:["sensor","binary_sensor"],device_class:"battery"}}}]},{name:"colors_section",type:"expandable",flatten:!0,title:"Status colors",icon:"mdi:palette-outline",schema:[{name:"",type:"grid",schema:[{name:"locked_color",selector:{color_rgb:{}}},{name:"unlocked_color",selector:{color_rgb:{}}},{name:"pending_color",selector:{color_rgb:{}}},{name:"jammed_color",selector:{color_rgb:{}}}]}]},{name:"behavior_section",type:"expandable",flatten:!0,title:"Interactions & animation",icon:"mdi:gesture-tap",schema:[{name:"",type:"grid",schema:[{name:"confirm",selector:o([{value:"none",label:"Never"},{value:"unlock",label:"Before unlocking"},{value:"lock",label:"Before locking"},{value:"both",label:"Always"}])},{name:"animation_duration",selector:{number:{min:0,max:3e3,step:50,mode:"box",unit_of_measurement:"ms"}}},{name:"animations",selector:a}]},{name:"tap_action",selector:{ui_action:{default_action:"toggle"}}},{name:"hold_action",selector:{ui_action:{default_action:"more-info"}}},{name:"double_tap_action",selector:{ui_action:{default_action:"none"}}}]},{name:"images_section",type:"expandable",flatten:!0,title:"Custom images",icon:"mdi:image-multiple-outline",schema:[{name:"images",type:"expandable",expanded:!0,title:"Image per state",schema:Dr.map(V=>({name:V,selector:{text:{}}}))},{name:"",type:"grid",schema:[{name:"image_transition",selector:o([{value:"fade",label:"Cross-fade"},{value:"slide",label:"Slide"},{value:"zoom",label:"Zoom"},{value:"flip",label:"Flip"},{value:"none",label:"None"}])},{name:"image_fit",selector:o([{value:"contain",label:"Contain"},{value:"cover",label:"Cover"},{value:"fill",label:"Stretch"},{value:"scale-down",label:"Scale down"}])}]}]},{name:"demo",selector:a}]}function On(i,C){let e=Nr(i,C),t=E5[e],r=i.layout||D5.layout;return{...D5,animations:!0,demo:!1,lock_type:e,lock_style:Object.keys(t.styles)[0],view:t.view,finish:P4(i.color)?"custom":t.finish,art_size:$8[r]||$8.vertical}}var k8=class extends HTMLElement{constructor(){super(...arguments);this._loading=!1}setConfig(e){this._config={...e},this._render()}set hass(e){this._hass=e,this._form?this._form.hass=e:this._render()}connectedCallback(){this._render()}async _loadForm(){if(!(customElements.get("ha-form")||this._loading)){this._loading=!0;try{await(await(await window.loadCardHelpers?.())?.createCardElement({type:"tile",entity:"sun.sun"}))?.constructor?.getConfigElement?.()}catch{}await Promise.race([customElements.whenDefined("ha-form"),new Promise(e=>setTimeout(e,5e3))]),this._loading=!1,this._render()}}_render(){if(!this._config||!this._hass)return;if(!customElements.get("ha-form")){this._loadForm();return}if(!this._form){let r=document.createElement("ha-form");r.computeLabel=o=>Hp[o.name]||o.title||o.name,r.computeHelper=o=>Vp[o.name],r.addEventListener("value-changed",o=>this._changed(o)),this.appendChild(r),this._form=r}let t={...On(this._config,this._hass),...this._config};for(let r of np)if(typeof t[r]=="string"){let o=Lp(t[r]);o?t[r]=o:delete t[r]}this._form.hass=this._hass,this._form.data=t,this._form.schema=sp(this._config,this._hass)}_changed(e){e.stopPropagation();let t=this._config,r={...t,...e.detail.value};r.demo&&r.entity&&r.entity!==t.entity&&delete r.demo;let o=Nr(t,this._hass),a=E3(r.lock_type)||o;T4(a)!==T4(o)&&(delete r.lock_style,delete r.view,P4(r.color)||delete r.finish),r.finish&&r.finish!=="custom"&&delete r.color;let H=On({...r,lock_type:a},this._hass),V=new Set(["type","entity","lock_type"]);for(let[n,L]of Object.entries(r)){if(V.has(n))continue;(L==null||L===""||Array.isArray(L)&&!L.length||n in H&&H[n]===L&&!(n in t&&t[n]===L))&&delete r[n]}if(r.images&&typeof r.images=="object"){let n=Object.fromEntries(Object.entries(r.images).filter(([,L])=>typeof L=="string"&&L.trim()));Object.keys(n).length?r.images=n:delete r.images}this._config=r,R4(this,"config-changed",{config:r}),this._render()}};var Tn=[{type:"levoit-classic-300s-card",ctor:V7,name:"Levoit Classic 300S",description:"Animated Levoit Classic 300S humidifier (VeSync integration): live mist, night light, LED display.",editor:{integrations:["vesync"],roles:[{name:"humidifier",label:"Humidifier",domain:["humidifier"]},{name:"humidity",label:"Humidity sensor",domain:["sensor"]},{name:"mist_level",label:"Mist level",domain:["number"]},{name:"night_light",label:"Night light",domain:["select","light","number"]},{name:"display",label:"Display switch",domain:["switch"]},{name:"auto_off",label:"Auto off switch",domain:["switch"]},{name:"water_lacks",label:"Low water sensor",domain:["binary_sensor"]},{name:"tank_lifted",label:"Tank lifted sensor",domain:["binary_sensor"]}]}},{type:"govee-h7152-card",ctor:s7,name:"Govee H7152 Dehumidifier",description:"Animated GoveeLife Smart Dehumidifier Max with pump (Govee cloud integration): airflow, bucket, drain pump.",editor:{integrations:["govee","goveelife","mqtt"],roles:[{name:"humidifier",label:"Dehumidifier",domain:["humidifier"]},{name:"humidity",label:"Room humidity sensor",domain:["sensor"]},{name:"temperature",label:"Temperature sensor",domain:["sensor"]},{name:"drain_mode",label:"Drain mode sensor (pump/tank)",domain:["sensor"]},{name:"water_full",label:"Water tank full sensor",domain:["binary_sensor"]},{name:"clear_alert",label:"Clear water alert button",domain:["button"]},{name:"pump_fault",label:"Pump state (fault) sensor",domain:["binary_sensor"]},{name:"power",label:"Power sensor (smart plug, optional)",domain:["sensor"]},{name:"energy",label:"Energy sensor (smart plug, optional)",domain:["sensor"]}],extra:[{name:"compressor_watts",selector:{number:{min:20,max:600,step:10,unit_of_measurement:"W",mode:"box"}}}],labels:{compressor_watts:"Compressor threshold (plug watts)"},helpers:{compressor_watts:"Power draw above this means the compressor is running. Default 150 W."}}},{type:"dyson-pure-cool-card",ctor:u7,name:"Dyson Pure Cool Tower (TP04)",description:"Animated Dyson Pure Cool tower purifier fan (hass-dyson): oscillating loop, airflow, live LCD, filters.",editor:{integrations:["hass_dyson"],roles:[{name:"fan",label:"Fan",domain:["fan"]},{name:"pm25",label:"PM2.5 sensor",domain:["sensor"]},{name:"pm10",label:"PM10 sensor",domain:["sensor"]},{name:"voc",label:"VOC sensor",domain:["sensor"]},{name:"no2",label:"NO\u2082 sensor",domain:["sensor"]},{name:"temperature",label:"Temperature sensor",domain:["sensor"]},{name:"humidity",label:"Humidity sensor",domain:["sensor"]},{name:"aqi_category",label:"Air quality category sensor",domain:["sensor"]},{name:"hepa",label:"HEPA filter life",domain:["sensor"]},{name:"carbon",label:"Carbon filter life",domain:["sensor"]},{name:"night_mode",label:"Night mode switch",domain:["switch"]},{name:"monitoring",label:"Continuous monitoring switch",domain:["switch"]},{name:"oscillation",label:"Oscillation select",domain:["select"]},{name:"sleep_timer",label:"Sleep timer",domain:["number"]},{name:"filter_replace",label:"Filter replacement sensor",domain:["binary_sensor"]},{name:"aqi",label:"Air quality index (default: the purifier's own, else worked out from PM2.5 and PM10)",domain:["sensor"]},{name:"dominant_pollutant",label:"Dominant pollutant (the purifier's own)",domain:["sensor"]},{name:"outdoor_aqi",label:"Outdoor air quality index (default: the purifier's own outdoor reading, else AirNow, WAQI, AirVisual\u2026)",domain:["sensor"]},{name:"outdoor_pollutant",label:"Outdoor dominant pollutant",domain:["sensor"]}],extra:[{name:"finish",selector:{select:{mode:"dropdown",options:[{value:"white_silver",label:"White / Silver"},{value:"iron_blue",label:"Iron / Blue"},{value:"black_nickel",label:"Black / Nickel"}]}}},{name:"history_hours",selector:{number:{min:0,max:72,mode:"box",unit_of_measurement:"h"}}}],labels:{finish:"Colour",history_hours:"Particulate history"},helpers:{finish:"Match the finish of your tower.",history_hours:"Hours of PM2.5 in the chart (24 by default, 0 hides it)."}}},{type:"revelo-meter-card",ctor:f7,name:"Landis+Gyr Revelo Electric Meter",description:"Animated Revelo smart meter: National Grid usage and billing, live demand and circuits from a Leviton LDATA panel.",editor:{integrations:["national_grid_us"],roles:[{name:"power",label:"Live power sensor (default: LDATA grid CT or panel total)",domain:["sensor"]},{name:"daily",label:"Energy today sensor (default: LDATA daily consumption)",domain:["sensor"]},{name:"reading",label:"Meter register / lifetime kWh sensor",domain:["sensor"]},{name:"cost_today",label:"Cost today sensor (default: the Energy dashboard's cost for the energy today sensor)",domain:["sensor"]},{name:"usage_bill",label:"Last billing usage",domain:["sensor"]},{name:"cost_bill",label:"Last billing cost",domain:["sensor"]},{name:"rate",label:"Average cost per kWh",domain:["sensor"]},{name:"bill_amount",label:"Current bill amount",domain:["sensor"]}],extra:[{name:"panel",selector:{device:{filter:[{integration:"ldata"}]}}},{name:"meter_reading",selector:{number:{mode:"box",step:1,min:0,unit_of_measurement:"kWh"}}},{name:"meter_reading_date",selector:{date:{}}},{name:"reading_offset",selector:{number:{mode:"box",step:.1,unit_of_measurement:"kWh"}}},{name:"circuits",selector:{number:{min:0,max:20,mode:"box"}}},{name:"history_days",selector:{number:{min:0,max:31,mode:"box"}}}],labels:{device:"National Grid electric meter",panel:"Leviton LDATA panel",meter_reading:"Your meter reading (kWh)",meter_reading_date:"Date of that reading",reading_offset:"Fine adjustment",circuits:"Circuits to list",history_days:"Days of history"},helpers:{meter_reading:'The number next to "kWh" on the meter display (or "Present reading" on your bill). The card keeps counting from there.',reading_offset:"Optional kWh added on top, if the display drifts from your meter."}}},{type:"ac250-gas-meter-card",ctor:v7,name:"American Meter AC-250 Gas Meter",description:"Animated Honeywell / American Meter AC-250: turning pointer index, spinning test dials, National Grid usage and cost, live burner data from ViCare.",editor:{integrations:["national_grid_us"],roles:[{name:"burner",label:"Boiler burner sensor (ViCare)",domain:["binary_sensor"]},{name:"modulation",label:"Burner modulation (ViCare)",domain:["sensor"]},{name:"gas_heating_today",label:"Heating gas today (ViCare)",domain:["sensor"]},{name:"gas_dhw_today",label:"Hot water gas today (ViCare)",domain:["sensor"]},{name:"gas_total_today",label:"Total gas today (ViCare)",domain:["sensor"]},{name:"reading",label:"Meter register sensor (ft\xB3, CCF, m\xB3 or therms)",domain:["sensor"]},{name:"flow",label:"Live gas flow sensor (ft\xB3/h)",domain:["sensor"]},{name:"usage_bill",label:"Last billing usage",domain:["sensor"]},{name:"cost_bill",label:"Last billing cost",domain:["sensor"]},{name:"rate",label:"Average cost per therm",domain:["sensor"]}],extra:[{name:"boiler",selector:{device:{filter:[{integration:"vicare"}]}}},{name:"boiler_input",selector:{number:{min:2e4,max:4e5,step:1e3,mode:"box",unit_of_measurement:"BTU/h"}}},{name:"meter_reading",selector:{number:{mode:"box",step:1,min:0,unit_of_measurement:"CCF"}}},{name:"meter_reading_date",selector:{date:{}}},{name:"therm_factor",selector:{number:{min:.9,max:1.2,step:.001,mode:"box"}}},{name:"burners",selector:{entity:{multiple:!0,domain:["climate","water_heater","binary_sensor","switch","input_boolean"]}}},{name:"burner_cfh",selector:{number:{min:5,max:250,mode:"box",unit_of_measurement:"ft\xB3/h"}}},{name:"reading_offset",selector:{number:{mode:"box",step:1,unit_of_measurement:"CCF"}}},{name:"ert",selector:{boolean:{}}},{name:"dial_animation",selector:{select:{mode:"dropdown",options:[{value:"replay",label:"Replay the day\u2019s gas every minute"},{value:"live",label:"Real time only"}]}}},{name:"history_days",selector:{number:{min:0,max:31,mode:"box"}}}],labels:{device:"National Grid gas meter",boiler:"Viessmann boiler (ViCare)",boiler_input:"Boiler input rating",meter_reading:"Your meter reading (the four dials, CCF)",meter_reading_date:"Date of that reading",burners:"Other gas appliances (without ViCare)",burner_cfh:"Flow per running appliance",therm_factor:"Therm factor (therms per CCF, from your bill)",reading_offset:"Fine adjustment",ert:"Show ERT radio module",dial_animation:"Dial animation",history_days:"Days of history"},helpers:{boiler_input:"Full-fire input from the boiler rating plate (e.g. 120,000 for a Vitodens 100-W B1HA 120). Used to estimate flow from burner modulation.",meter_reading:'Read the four large dials left to right (or "Present reading" on your bill). The card keeps counting from there.',burners:"Only needed without ViCare: entities that mean gas is burning, e.g. a thermostat that is heating.",dial_animation:"At real speed the dials barely move (the 1,000 dial turns about 17\xB0 an hour at 50 ft\xB3/h), so by default they replay the day\u2019s gas once a minute."}}},{type:"samsung-s95b-card",ctor:x7,name:"Samsung S95B QD-OLED TV",description:"Animated Samsung S95BA / S95BD TV (samsungtv, SmartThings or samsungtv_smart): live screen, inputs, volume, remote.",editor:{integrations:["samsungtv","samsungtv_smart","smartthings"],roles:[{name:"media",label:"Media player",domain:["media_player"]},{name:"remote",label:"Remote (for the d-pad)",domain:["remote"]},{name:"picture_mode",label:"Picture mode select (SmartThings)",domain:["select"]},{name:"channel",label:"TV channel sensor (SmartThings)",domain:["sensor"]},{name:"channel_name",label:"TV channel / app sensor (SmartThings)",domain:["sensor"]}],extra:[{name:"model",selector:{select:{mode:"dropdown",options:[{value:"S95BA",label:"S95BA"},{value:"S95BD",label:"S95BD (with Slim Fit camera)"}]}}},{name:"size",selector:{select:{mode:"dropdown",options:[{value:"55",label:'55"'},{value:"65",label:'65"'}]}}},{name:"show_camera",selector:{boolean:{}}},{name:"mac",selector:{text:{}}}],labels:{model:"Model",size:"Screen size",show_camera:"Show the Slim Fit camera",mac:"MAC address for Wake-on-LAN (optional)"},helpers:{size:'Read from the model number (QN55\u2026 / QN65\u2026) when left empty. The stand is the same on both sizes, so it looks wider under the 55".',mac:"Only needed if the integration cannot turn the TV on and wake_on_lan is set up."}}},{type:"kidde-hd135f-card",ctor:Z7,name:"Kidde HD135F Heat Alarm",description:"Animated Kidde HD135F 135 \xB0F heat alarm, through a relay module and Z-Wave input, a Zooz ZEN55 signal sensor, a sound listener or a Kidde HomeSafe alarm: LEDs at their real cadence, hot air along the ceiling, guided weekly test.",editor:{integrations:["zwave_js","kidde","kidde_homesafe","zha","mqtt","esphome","shelly","konnected"],roles:[{name:"alarm",label:"Alarm signal (on = sounding)",domain:["binary_sensor"]},{name:"temperature",label:"Temperature near the alarm",domain:["sensor"]},{name:"power",label:"AC power sensor (on = powered)",domain:["binary_sensor"]},{name:"battery",label:"Bridge battery",domain:["sensor","binary_sensor"]},{name:"battery_low",label:"Bridge low-battery sensor",domain:["binary_sensor"]},{name:"test",label:"Test button (smart alarm)",domain:["button"]},{name:"hush",label:"Hush button (smart alarm)",domain:["button"]},{name:"problem",label:"Problem sensor",domain:["binary_sensor"]},{name:"tamper",label:"Tamper sensor",domain:["binary_sensor"]},{name:"connectivity",label:"Bridge connectivity or node status",domain:["binary_sensor","sensor"]}],extra:[{name:"date_code",selector:{date:{}}}],labels:{device:"Device that reports the alarm (relay input, ZEN55 signal sensor, listener or smart alarm)",date_code:"Date code (back of the alarm) or install date"},helpers:{date_code:"Kidde says to replace the alarm 10 years after this date. The card shows when that is."}}},{type:"withings-body-plus-card",ctor:v6,name:"Withings Body+ Scale",description:"Animated Withings Body+ (WBS05) smart scale (Withings integration): the dot-matrix display plays each weigh-in, then body composition, trend, steps and weather.",editor:{integrations:["withings"],roles:[{name:"weight",label:"Weight",domain:["sensor"]},{name:"fat_ratio",label:"Fat ratio (%)",domain:["sensor"]},{name:"fat_mass",label:"Fat mass",domain:["sensor"]},{name:"fat_free_mass",label:"Fat-free mass",domain:["sensor"]},{name:"muscle_mass",label:"Muscle mass",domain:["sensor"]},{name:"bone_mass",label:"Bone mass",domain:["sensor"]},{name:"hydration",label:"Hydration (water mass, disabled by default)",domain:["sensor"]},{name:"height",label:"Height (for BMI, disabled by default)",domain:["sensor"]},{name:"steps",label:"Steps today",domain:["sensor"]},{name:"step_goal",label:"Step goal",domain:["sensor"]},{name:"weight_goal",label:"Weight goal",domain:["sensor"]},{name:"battery",label:"Scale battery",domain:["sensor"]}],extra:[{name:"finish",selector:{select:{mode:"dropdown",options:[{value:"black",label:"Black"},{value:"white",label:"White"}]}}},{name:"shortname",selector:{text:{}}},{name:"weather",selector:{entity:{domain:["weather"]}}},{name:"screens",selector:{select:{multiple:!0,mode:"list",options:[{value:"fat",label:"Fat %"},{value:"water",label:"Water % (needs the Hydration sensor)"},{value:"bone",label:"Bone mass"},{value:"muscle",label:"Muscle mass"},{value:"bmi",label:"BMI (needs the Height sensor)"},{value:"weather",label:"Weather (needs a weather entity)"},{value:"trend",label:"Weight trend"},{value:"steps",label:"Steps"}]}}}],labels:{device:"Body+ scale or Withings account",finish:"Colour",shortname:"Name on the display (3 letters)",weather:"Weather entity (for the Weather screen)",screens:"Screens after the weight"},helpers:{device:"Either works: the card finds the other one (the measurements live on the account device).",shortname:"Defaults to the first letter of the first name and two of the last, from the Withings account or your Home Assistant user.",screens:"Leave empty for the scale\u2019s default order: fat, water, bone, muscle, weather, trend, steps.",stage_tap:"On this card a tap replays the last weigh-in on the display. Choose Nothing to turn that off (stage_tap: more-info in YAML opens the weight\u2019s details instead)."}}},{type:"aqara-water-leak-card",ctor:_6,name:"Aqara Water Leak Sensor",description:"Animated Aqara Zigbee water leak sensor (SJCGQ11LM, T1, E1) on ZHA, Zigbee2MQTT, HomeKit or Matter: drips, a spreading puddle that dries back, battery and signal.",editor:{integrations:["zha","mqtt","homekit_controller","matter"],roles:[{name:"leak",label:"Leak sensor (moisture)",domain:["binary_sensor"]},{name:"battery",label:"Battery %",domain:["sensor"]},{name:"battery_low",label:"Battery low sensor",domain:["binary_sensor"]},{name:"voltage",label:"Battery voltage sensor",domain:["sensor"]},{name:"temperature",label:"Device temperature (the sensor\u2019s own)",domain:["sensor"]},{name:"linkquality",label:"Link quality (LQI)",domain:["sensor"]},{name:"rssi",label:"Signal strength (RSSI)",domain:["sensor"]},{name:"last_seen",label:"Last seen sensor",domain:["sensor"]},{name:"identify",label:"Identify button",domain:["button"]}],extra:[{name:"invert",selector:{boolean:{}}}],labels:{invert:"Wet when the sensor reads off / closed"},helpers:{invert:"For a hub bridge that shows the leak sensor as a contact sensor (some Aqara hubs over Matter or HomeKit)."}}},{type:"zooz-zac36-card",ctor:U7,name:"Zooz Titan Valve Actuator",description:"Animated Zooz Titan ZAC36 water valve actuator (Z-Wave JS): the ball-valve lever turning in real time, status LED, leak probe and puddle, freeze frost.",editor:{integrations:["zwave_js"],roles:[{name:"valve",label:"Valve switch (or a valve entity)",domain:["switch","valve"]},{name:"position",label:'Valve position sensor ("On / Open")',domain:["binary_sensor"]},{name:"leak",label:"Water leak sensor (wired probe)",domain:["binary_sensor"]},{name:"temperature",label:"Air temperature",domain:["sensor"]},{name:"freeze",label:"Underheat (freeze) alarm",domain:["binary_sensor"]},{name:"overheat",label:"Overheat alarm",domain:["binary_sensor"]},{name:"jammed",label:"Valve jammed",domain:["binary_sensor"]},{name:"mains",label:"AC mains re-connected",domain:["binary_sensor"]},{name:"mains_lost",label:"AC mains disconnected",domain:["binary_sensor"]},{name:"battery",label:"Backup battery level",domain:["sensor"]},{name:"battery_low",label:"Back-up battery is low",domain:["binary_sensor"]},{name:"battery_missing",label:"Back-up battery disconnected",domain:["binary_sensor"]},{name:"led",label:"LED brightness (setting 66)",domain:["number"]},{name:"invert_report",label:"Invert water valve report (setting 17)",domain:["select","switch"]},{name:"leak_close",label:"Valve control on leak (setting 51)",domain:["select","switch"]}],extra:[{name:"invert",selector:{select:{mode:"dropdown",options:[{value:"auto",label:'Automatic (setting 17, or learn from "On / Open")'},{value:"off",label:"Switch on = open"},{value:"on",label:"Switch on = closed (setting 17 enabled)"}]}}},{name:"freeze_temp",selector:{number:{mode:"box",step:.5}}}],labels:{invert:"Valve switch polarity",freeze_temp:"Early freeze warning at"},helpers:{invert:'Setting 17 (Invert Water Valve Report) flips what the switch reports. Only needed when the "On / Open" sensor is disabled and the card shows the valve the wrong way round.',freeze_temp:"Optional. Warn when the air temperature at the valve drops to this, in its own unit (e.g. 37 for \xB0F), before the Titan's freeze alarm at 32 \xB0F."}}},{type:"nest-protect-card",ctor:Q7,name:"Nest Protect",description:"Animated Google Nest Protect (2nd gen) smoke and CO alarm (Nest Protect integration): the light ring pulses red, yellow, blue or green as the Protect does, smoke drifts along the ceiling, and its spoken messages.",editor:{integrations:["nest_protect","starling_home_hub","homekit_controller"],roles:[{name:"smoke",label:"Smoke status",domain:["binary_sensor"]},{name:"co",label:"CO status",domain:["binary_sensor"]},{name:"heat",label:"Heat status",domain:["binary_sensor"]},{name:"smoke_state",label:"Smoke alarm state (ok, testing, warning, emergency)",domain:["sensor"]},{name:"co_state",label:"CO alarm state (ok, testing, warning, emergency)",domain:["sensor"]},{name:"hushed",label:"Alarm hushed",domain:["binary_sensor"]},{name:"online",label:"Online",domain:["binary_sensor"]},{name:"battery",label:"Battery level",domain:["sensor"]},{name:"battery_health",label:"Battery health (on = replace)",domain:["binary_sensor"]},{name:"line_power",label:"Line power (wired Protects)",domain:["binary_sensor"]},{name:"replace_by",label:"Replace by",domain:["sensor"]},{name:"co_peak",label:"CO previous peak",domain:["sensor"]},{name:"co_level",label:"CO level now (ppm)",domain:["sensor"]},{name:"manual_test",label:"Last manual test (disabled by default)",domain:["sensor"]},{name:"removed",label:"Removed from base (disabled by default)",domain:["binary_sensor"]},{name:"pathlight",label:"Pathlight switch",domain:["switch"]},{name:"pathlight_always",label:"Pathlight always on switch",domain:["switch"]},{name:"nightly_promise",label:"Nightly Promise switch",domain:["switch"]},{name:"heads_up",label:"Heads-Up switch",domain:["switch"]},{name:"steam_check",label:"Steam Check switch",domain:["switch"]},{name:"brightness",label:"Night light brightness",domain:["select"]}],labels:{device:"Nest Protect"}}},{type:"tesla-wall-connector-card",ctor:r9,name:"Tesla Universal Wall Connector",description:"Animated Tesla Universal Wall Connector (Tesla Wall Connector integration): a ray-traced 3D model on the garage wall, its light bar, the handle in its dock or out to the car, live power and session energy.",editor:{integrations:["tesla_wall_connector"],roles:[{name:"status",label:"Status",domain:["sensor"]},{name:"connected",label:"Vehicle connected",domain:["binary_sensor"]},{name:"contactor",label:"Contactor closed",domain:["binary_sensor"]},{name:"power",label:"Total power",domain:["sensor"]},{name:"session",label:"Session energy",domain:["sensor"]},{name:"lifetime",label:"Lifetime energy",domain:["sensor"]},{name:"current",label:"Vehicle current",domain:["sensor"]},{name:"grid_v",label:"Grid voltage",domain:["sensor"]},{name:"grid_hz",label:"Grid frequency",domain:["sensor"]},{name:"handle_temp",label:"Handle temperature",domain:["sensor"]},{name:"pcb_temp",label:"PCB temperature",domain:["sensor"]},{name:"mcu_temp",label:"MCU temperature",domain:["sensor"]},{name:"rssi",label:"Wi-Fi RSSI",domain:["sensor"]}],extra:[{name:"faceplate",selector:{select:{mode:"dropdown",options:[{value:"white",label:"White glass (as it comes)"},{value:"midnight_silver",label:"Midnight Silver Metallic"},{value:"deep_blue",label:"Deep Blue Metallic"},{value:"red",label:"Red Multi-Coat"},{value:"black",label:"Solid Black"}]}}}],labels:{device:"Wall Connector",faceplate:"Faceplate"},helpers:{faceplate:"Tesla's colour-matched glass faceplates, or the white one it comes with."}}},{type:"vitalwalk-apollo-11-card",ctor:V9,name:"VitalWalk Apollo 11 Vibe",description:"Animated VitalWalk Apollo 11 Vibe walking pad, or any Bluetooth FTMS treadmill (FTMS integration): a ray-traced 3D model whose belt runs at the live speed and whose deck tilts to the incline, its console, the walk\u2019s readouts, and start, pause, stop, speed and incline controls.",editor:{integrations:["ftms"],roles:[{name:"speed",label:"Speed",domain:["sensor"]},{name:"incline",label:"Inclination",domain:["sensor"]},{name:"distance",label:"Distance total",domain:["sensor"]},{name:"elapsed",label:"Time elapsed",domain:["sensor"]},{name:"remaining",label:"Time remaining",domain:["sensor"]},{name:"energy",label:"Energy total",domain:["sensor"]},{name:"energy_hour",label:"Energy per hour",domain:["sensor"]},{name:"energy_minute",label:"Energy per minute",domain:["sensor"]},{name:"steps",label:"Step count",domain:["sensor"]},{name:"heart_rate",label:"Heart rate",domain:["sensor"]},{name:"speed_avg",label:"Speed average",domain:["sensor"]},{name:"elev_up",label:"Elevation gain positive",domain:["sensor"]},{name:"elev_down",label:"Elevation gain negative",domain:["sensor"]},{name:"ramp",label:"Ramp angle",domain:["sensor"]},{name:"met",label:"Metabolic equivalent",domain:["sensor"]},{name:"power",label:"Power output",domain:["sensor"]},{name:"force",label:"Force on belt",domain:["sensor"]},{name:"status",label:"Status (training status)",domain:["sensor"]},{name:"target_speed",label:"Target speed",domain:["number"]},{name:"target_incline",label:"Target inclination",domain:["number"]},{name:"start",label:"Start/resume button",domain:["button"]},{name:"pause",label:"Pause button",domain:["button"]},{name:"stop",label:"Stop button",domain:["button"]},{name:"reset",label:"Reset button",domain:["button"]},{name:"connection",label:"Connection switch",domain:["switch"]}],extra:[{name:"units",selector:{select:{mode:"dropdown",options:[{value:"auto",label:"As Home Assistant shows the speed"},{value:"imperial",label:"mph, miles"},{value:"metric",label:"km/h, kilometres"}]}}},{name:"readouts",selector:{select:{multiple:!0,mode:"list",options:[{value:"time",label:"Time"},{value:"distance",label:"Distance"},{value:"energy",label:"Calories"},{value:"steps",label:"Steps"},{value:"heart_rate",label:"Heart rate"},{value:"pace",label:"Pace"},{value:"speed_avg",label:"Average speed"},{value:"elevation",label:"Elevation gain"},{value:"incline",label:"Incline"},{value:"met",label:"Effort (MET)"},{value:"power",label:"Power and force"},{value:"remaining",label:"Time remaining"}]}}}],labels:{device:"Treadmill",units:"Units",readouts:"Readouts"},helpers:{units:"Speed and distance units for the card.",readouts:"Which tiles to show, in order. Leave empty for up to six of what the treadmill reports."}}},{type:"bambu-x1-carbon-card",ctor:l9,name:"Bambu Lab X1-Carbon",description:"Animated Bambu Lab X1-Carbon 3D printer with its AMS units and external spool (Bambu Lab integration): a ray-traced 3D model, straight on, whose bed lowers layer by layer as the print grows in the filament\u2019s colour, the toolhead at work, its door, light and touchscreen, one AMS on top or several in a row, the job\u2019s progress, temperatures and trays, and pause, resume, stop, speed and light controls.",editor:{integrations:["bambu_lab"],roles:[{name:"status",label:"Print status",domain:["sensor"]},{name:"stage",label:"Current stage",domain:["sensor"]},{name:"progress",label:"Print progress",domain:["sensor"]},{name:"remaining",label:"Remaining time",domain:["sensor"]},{name:"end_time",label:"End time",domain:["sensor"]},{name:"layer",label:"Current layer",domain:["sensor"]},{name:"total_layers",label:"Total layer count",domain:["sensor"]},{name:"nozzle",label:"Nozzle temperature",domain:["sensor"]},{name:"nozzle_target",label:"Nozzle target temperature",domain:["sensor"]},{name:"bed",label:"Bed temperature",domain:["sensor"]},{name:"bed_target",label:"Bed target temperature",domain:["sensor"]},{name:"chamber",label:"Chamber temperature",domain:["sensor"]},{name:"speed",label:"Speed profile",domain:["sensor"]},{name:"speed_select",label:"Printing speed (select)",domain:["select"]},{name:"task",label:"Task name",domain:["sensor"]},{name:"weight",label:"Print weight",domain:["sensor"]},{name:"length",label:"Print length",domain:["sensor"]},{name:"active_tray",label:"Active tray",domain:["sensor"]},{name:"cooling_fan",label:"Cooling fan",domain:["fan"]},{name:"aux_fan",label:"Aux fan",domain:["fan"]},{name:"chamber_fan",label:"Chamber fan",domain:["fan"]},{name:"light",label:"Chamber light",domain:["light"]},{name:"pause",label:"Pause button",domain:["button"]},{name:"resume",label:"Resume button",domain:["button"]},{name:"stop",label:"Stop button",domain:["button"]},{name:"door",label:"Door",domain:["binary_sensor"]},{name:"hms",label:"HMS errors",domain:["binary_sensor"]},{name:"error",label:"Print error",domain:["binary_sensor"]},{name:"online",label:"Online",domain:["binary_sensor"]},{name:"firmware",label:"Firmware update",domain:["binary_sensor"]},{name:"cover",label:"Cover image",domain:["image"]},{name:"camera",label:"Camera",domain:["camera"]}],extra:[{name:"layer_height",selector:{number:{min:.04,max:1,step:.01,mode:"box",unit_of_measurement:"mm"}}},{name:"ams_layout",selector:{select:{mode:"dropdown",options:[{value:"auto",label:"Automatic: on top with one AMS, in a row with more"},{value:"top",label:"AMS 1 on top of the printer, any others in a row"},{value:"row",label:"In a row under the printer"},{value:"none",label:"Not drawn (trays only)"}]}}}],labels:{device:"Printer",layer_height:"Layer height",ams_layout:"AMS units"},helpers:{layer_height:"What your prints are sliced at, so the print on the plate stands as tall as the real one. 0.2 mm if empty.",ams_layout:"Where the AMS units are drawn. Two or more can\u2019t all sit on the printer, so by default they stand in a row under it, each with its spools and trays."}}},{type:"elegoo-saturn-4-ultra-card",ctor:v9,name:"ELEGOO Saturn 4 Ultra 16K",description:"Animated ELEGOO Saturn 4 Ultra 16K resin 3D printer (Elegoo integration): a ray-traced 3D model, straight on, seen through its smoked cover: the platform rises a layer at a time with the print hanging under it in your resin\u2019s colour, lifting off the film and dropping back as each layer is exposed in violet light; its touchscreen, the job\u2019s progress and time left, the vat\u2019s heating, the UV light\u2019s temperature and the release film\u2019s wear, and pause, resume and stop.",editor:{integrations:["elegoo_printer"],roles:[{name:"status",label:"Print status",domain:["sensor"]},{name:"machine",label:"Current status",domain:["sensor"]},{name:"progress",label:"Percent complete",domain:["sensor"]},{name:"remaining",label:"Remaining print time",domain:["sensor"]},{name:"elapsed",label:"Current print time",domain:["sensor"]},{name:"end_time",label:"End time",domain:["sensor"]},{name:"layer",label:"Current layer",domain:["sensor"]},{name:"total_layers",label:"Total layers",domain:["sensor"]},{name:"file",label:"File name",domain:["sensor"]},{name:"error",label:"Print error",domain:["sensor"]},{name:"error_reason",label:"Error status reason",domain:["sensor"]},{name:"vat_temp",label:"Vat temperature",domain:["sensor"]},{name:"vat_target",label:"Target vat temperature",domain:["sensor"]},{name:"vat_heating",label:"Vat heating",domain:["binary_sensor"]},{name:"uv_temp",label:"UV LED temperature",domain:["sensor"]},{name:"film",label:"Release film",domain:["sensor"]},{name:"film_max",label:"Release film max",domain:["sensor"]},{name:"pause",label:"Pause button",domain:["button"]},{name:"resume",label:"Resume button",domain:["button"]},{name:"stop",label:"Stop button",domain:["button"]},{name:"firmware",label:"Firmware update",domain:["binary_sensor","update"]},{name:"cover",label:"Cover image",domain:["image"]},{name:"camera",label:"Chamber camera",domain:["camera"]}],extra:[{name:"layer_height",selector:{number:{min:.01,max:.2,step:.005,mode:"box",unit_of_measurement:"mm"}}},{name:"resin_color",selector:{color_rgb:{}}}],labels:{device:"Printer",layer_height:"Layer height",resin_color:"Resin colour"},helpers:{layer_height:"What your prints are sliced at, so the print under the plate is as tall as the real one. 0.05 mm if empty.",resin_color:"The colour the print is drawn in. ELEGOO\u2019s standard grey if empty."}}},{type:"door-lock-card",ctor:w8,name:"Door Lock",description:"Animated smart lock: a Level Lock Pro or Lock+, Schlage Encode Plus (Century or Camelot) or generic deadbolt rendered in any finish, outside or inside, or your own pictures for each state.",editor:k8}];for(let i of Tn){let C=customElements.get(i.type);C?C!==i.ctor&&console.warn(`[animated-appliances] custom:${i.type} is already defined by another dashboard resource, so that one is used. Remove it to use the card from Animated Appliances.`):customElements.define(i.type,i.ctor);let e=`${i.type}-editor`;typeof i.editor=="function"?customElements.get(e)||customElements.define(e,i.editor):nC(e,i.editor),window.customCards=window.customCards||[],window.customCards.some(t=>t.type===i.type)||window.customCards.push({type:i.type,name:i.name,description:i.description,preview:!0,documentationURL:"https://github.com/kedube/ha-animated-appliances"})}console.info("%c ANIMATED APPLIANCES %c 1.08 ","color:#fff;background:#3d8bfd;font-weight:700;border-radius:4px 0 0 4px;padding:2px 4px","color:#3d8bfd;background:#eef4ff;border-radius:0 4px 4px 0;padding:2px 4px");
