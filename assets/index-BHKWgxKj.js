(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=globalThis,t=e.ShadowRoot&&(e.ShadyCSS===void 0||e.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,n=Symbol(),r=new WeakMap,i=class{constructor(e,t,r){if(this._$cssResult$=!0,r!==n)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,n=this.t;if(t&&e===void 0){let t=n!==void 0&&n.length===1;t&&(e=r.get(n)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),t&&r.set(n,e))}return e}toString(){return this.cssText}},a=e=>new i(typeof e==`string`?e:e+``,void 0,n),o=(e,...t)=>new i(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,n),s=(n,r)=>{if(t)n.adoptedStyleSheets=r.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let t of r){let r=document.createElement(`style`),i=e.litNonce;i!==void 0&&r.setAttribute(`nonce`,i),r.textContent=t.cssText,n.appendChild(r)}},c=t?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return a(t)})(e):e,{is:l,defineProperty:u,getOwnPropertyDescriptor:d,getOwnPropertyNames:ee,getOwnPropertySymbols:f,getPrototypeOf:te}=Object,p=globalThis,m=p.trustedTypes,h=m?m.emptyScript:``,g=p.reactiveElementPolyfillSupport,_=(e,t)=>e,v={toAttribute(e,t){switch(t){case Boolean:e=e?h:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},y=(e,t)=>!l(e,t),b={attribute:!0,type:String,converter:v,reflect:!1,useDefault:!1,hasChanged:y};Symbol.metadata??=Symbol(`metadata`),p.litPropertyMetadata??=new WeakMap;var x=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=b){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&u(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=d(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??b}static _$Ei(){if(this.hasOwnProperty(_(`elementProperties`)))return;let e=te(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(_(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(_(`properties`))){let e=this.properties,t=[...ee(e),...f(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(c(e))}else e!==void 0&&t.push(c(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return s(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?v:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?v:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??y)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};x.elementStyles=[],x.shadowRootOptions={mode:`open`},x[_(`elementProperties`)]=new Map,x[_(`finalized`)]=new Map,g?.({ReactiveElement:x}),(p.reactiveElementVersions??=[]).push(`2.1.2`);var S=globalThis,C=e=>e,w=S.trustedTypes,T=w?w.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,E=`$lit$`,D=`lit$${Math.random().toFixed(9).slice(2)}$`,O=`?`+D,ne=`<${O}>`,k=document,A=()=>k.createComment(``),j=e=>e===null||typeof e!=`object`&&typeof e!=`function`,M=Array.isArray,N=e=>M(e)||typeof e?.[Symbol.iterator]==`function`,P=`[ 	
\f\r]`,F=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,I=/-->/g,L=/>/g,R=RegExp(`>|${P}(?:([^\\s"'>=/]+)(${P}*=${P}*(?:[^ 	
\r"'\`<>=]|("|')|))|$)`,`g`),z=/'/g,B=/"/g,V=/^(?:script|style|textarea|title)$/i,H=(e=>(t,...n)=>({_$litType$:e,strings:t,values:n}))(1),U=Symbol.for(`lit-noChange`),W=Symbol.for(`lit-nothing`),G=new WeakMap,K=k.createTreeWalker(k,129);function q(e,t){if(!M(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return T===void 0?t:T.createHTML(t)}var re=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=F;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,c=o.exec(n),c!==null);)u=o.lastIndex,o===F?c[1]===`!--`?o=I:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=R):(V.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=R):o=L:o===R?c[0]===`>`?(o=i??F,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?R:c[3]===`"`?B:z):o===B||o===z?o=R:o===I||o===L?o=F:(o=R,i=void 0);let d=o===R&&e[t+1].startsWith(`/>`)?` `:``;a+=o===F?n+ne:l>=0?(r.push(s),n.slice(0,l)+E+n.slice(l)+D+d):n+D+(l===-2?t:d)}return[q(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},J=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=re(t,n);if(this.el=e.createElement(l,r),K.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=K.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(E)){let t=u[o++],n=i.getAttribute(e).split(D),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?ae:r[1]===`?`?oe:r[1]===`@`?se:Z}),i.removeAttribute(e)}else e.startsWith(D)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(V.test(i.tagName)){let e=i.textContent.split(D),t=e.length-1;if(t>0){i.textContent=w?w.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],A()),K.nextNode(),c.push({type:2,index:++a});i.append(e[t],A())}}}else if(i.nodeType===8){if(i.data===O)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(D,e+1))!==-1;)c.push({type:7,index:a}),e+=D.length-1}}a++}}static createElement(e,t){let n=k.createElement(`template`);return n.innerHTML=e,n}};function Y(e,t,n=e,r){if(t===U)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=j(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e),i._$AT(e,n,r)),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=Y(e,i._$AS(e,t.values),i,r)),t}var ie=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??k).importNode(t,!0);K.currentNode=r;let i=K.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new X(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new ce(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=K.nextNode(),a++)}return K.currentNode=k,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},X=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=W,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=Y(this,e,t),j(e)?e===W||e==null||e===``?(this._$AH!==W&&this._$AR(),this._$AH=W):e!==this._$AH&&e!==U&&this._(e):e._$litType$===void 0?e.nodeType===void 0?N(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==W&&j(this._$AH)?this._$AA.nextSibling.data=e:this.T(k.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=J.createElement(q(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new ie(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=G.get(e.strings);return t===void 0&&G.set(e.strings,t=new J(e)),t}k(t){M(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(A()),this.O(A()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=C(e).nextSibling;C(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},Z=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=W,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=W}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=Y(this,e,t,0),a=!j(e)||e!==this._$AH&&e!==U,a&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)s=Y(this,r[n+o],t,o),s===U&&(s=this._$AH[o]),a||=!j(s)||s!==this._$AH[o],s===W?e=W:e!==W&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===W?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},ae=class extends Z{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===W?void 0:e}},oe=class extends Z{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==W)}},se=class extends Z{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=Y(this,e,t,0)??W)===U)return;let n=this._$AH,r=e===W&&n!==W||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==W&&(n===W||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},ce=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){Y(this,e)}};(0,S.litHtmlPolyfillSupport)?.(J,X),(S.litHtmlVersions??=[]).push(`3.3.3`);var le=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new X(t.insertBefore(A(),e),e,void 0,n??{})}return i._$AI(e),i},Q=globalThis,$=class extends x{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=le(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return U}};$._$litElement$=!0,$.finalized=!0,Q.litElementHydrateSupport?.({LitElement:$}),(0,Q.litElementPolyfillSupport)?.({LitElement:$}),(Q.litElementVersions??=[]).push(`4.2.2`),class extends ${static properties={menuOpen:{type:Boolean}};constructor(){super(),this.menuOpen=!1}static styles=o`
    :host {
      --red: #a51f29;
      --yellow: #e6b83f;
      --green: #174b35;
      --cream: #fff9ed;
      --dark: #211b17;
      display: block;
      font-family: Arial, sans-serif;
      color: var(--dark);
    }

    * {
      box-sizing: border-box;
    }

    button {
      cursor: pointer;
      border: none;
      font: inherit;
    }

    .navbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 18px 8%;
      background: var(--cream);
      position: sticky;
      top: 0;
      z-index: 10;
      box-shadow: 0 3px 15px #0001;
    }

    .logo {
      color: var(--red);
      font-size: 25px;
      font-weight: 800;
    }

    .logo span {
      display: block;
      color: var(--green);
      font-size: 12px;
      letter-spacing: 6px;
      text-align: center;
    }

    .nav-links {
      display: flex;
      gap: 25px;
    }

    .nav-links a {
      color: var(--dark);
      text-decoration: none;
      font-size: 14px;
      font-weight: bold;
    }

    .nav-links a:hover {
      color: var(--red);
    }

    .order-btn {
      background: var(--red);
      color: white;
      padding: 13px 22px;
      border-radius: 5px;
      font-weight: bold;
      transition: .3s;
    }

    .order-btn:hover {
      background: var(--green);
      transform: translateY(-3px);
    }

    .menu-toggle {
      display: none;
      background: var(--green);
      color: white;
      padding: 10px 15px;
      border-radius: 5px;
    }

    .hero {
      min-height: 620px;
      display: flex;
      align-items: center;
      padding: 80px 10%;
      color: white;
      background:
        linear-gradient(90deg, #180c0ced, #25130a99),
        url("https://images.unsplash.com/photo-1547592180-85f173990554?w=1600")
        center/cover;
    }

    .hero-content {
      max-width: 700px;
    }

    .subtitle {
      color: var(--yellow);
      letter-spacing: 4px;
      font-weight: bold;
      font-size: 13px;
    }

    .hero h1 {
      font-size: clamp(40px, 6vw, 70px);
      line-height: 1.2;
      margin: 20px 0;
    }

    .hero h1 span {
      color: var(--yellow);
    }

    .hero p {
      line-height: 1.9;
      color: #eee;
      margin-bottom: 25px;
    }

    .secondary-btn {
      display: inline-block;
      color: white;
      border: 1px solid white;
      padding: 13px 22px;
      border-radius: 5px;
      text-decoration: none;
      margin-left: 10px;
    }

    .section {
      padding: 90px 9%;
    }

    .about {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 55px;
      align-items: center;
    }

    .about img {
      width: 100%;
      height: 400px;
      object-fit: cover;
      border-radius: 10px;
      box-shadow: 12px 12px var(--yellow);
    }

    h2 {
      font-size: 38px;
    }

    .about h2 span,
    .section-heading h2 span {
      color: var(--red);
    }

    .about p {
      color: #777;
      line-height: 1.9;
      margin: 20px 0;
    }

    .menu-section {
      background: #f4ead8;
    }

    .section-heading {
      text-align: center;
      margin-bottom: 45px;
    }

    .section-heading p {
      color: #777;
      line-height: 1.8;
    }

    .menu-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 25px;
    }

    .food-card {
      background: white;
      border-radius: 10px;
      overflow: hidden;
      box-shadow: 0 5px 20px #0001;
      transition: .3s;
    }

    .food-card:hover {
      transform: translateY(-8px);
    }

    .food-card img {
      width: 100%;
      height: 230px;
      object-fit: cover;
    }

    .food-info {
      padding: 22px;
    }

    .food-info h3 {
      margin-top: 0;
    }

    .food-info p {
      color: #777;
      font-size: 13px;
    }

    .food-bottom {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
      margin-top: 20px;
    }

    .price {
      color: var(--red);
      font-weight: bold;
    }

    .small-btn {
      background: var(--green);
      color: white;
      padding: 10px 13px;
      border-radius: 5px;
      font-size: 12px;
    }

    .banner {
      text-align: center;
      background: var(--green);
      color: white;
      padding: 80px 20px;
    }

    .banner h2 {
      color: var(--yellow);
    }

    .banner button {
      background: var(--yellow);
      color: var(--dark);
      padding: 14px 25px;
      border-radius: 5px;
      font-weight: bold;
    }

    .contact-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 40px;
    }

    .contact-info h3 {
      color: var(--red);
      font-size: 27px;
    }

    .contact-info p {
      color: #777;
      line-height: 1.9;
    }

    .contact-form {
      background: white;
      padding: 30px;
      border-radius: 10px;
      box-shadow: 0 5px 25px #0001;
      display: grid;
      gap: 15px;
    }

    .contact-form h3 {
      color: var(--red);
    }

    .contact-form input,
    .contact-form textarea {
      padding: 14px;
      border: 1px solid #ddd;
      border-radius: 5px;
      font: inherit;
      width: 100%;
    }

    .contact-form textarea {
      min-height: 110px;
    }

    .contact-form button {
      background: var(--green);
      color: white;
      padding: 14px;
      border-radius: 5px;
    }

    footer {
      background: var(--dark);
      color: white;
      text-align: center;
      padding: 40px 20px;
    }

    footer h2 {
      color: var(--yellow);
    }

    footer p {
      color: #ddd;
      font-size: 13px;
      margin-top: 12px;
    }

    .floating-whatsapp {
      position: fixed;
      right: 20px;
      bottom: 20px;
      background: #168c4c;
      color: white;
      padding: 15px 22px;
      border-radius: 30px;
      z-index: 20;
      font-weight: bold;
      box-shadow: 0 4px 15px #0003;
    }

    @media(max-width: 768px) {
      .navbar {
        padding: 15px 5%;
        flex-wrap: wrap;
      }

      .menu-toggle {
        display: block;
      }

      .nav-links {
        display: none;
        width: 100%;
        flex-direction: column;
        padding: 15px 0;
      }

      .nav-links.open {
        display: flex;
      }

      .navbar > .order-btn {
        display: none;
      }

      .hero {
        min-height: 540px;
        padding: 60px 7%;
      }

      .hero h1 {
        font-size: 42px;
      }

      .about,
      .contact-grid {
        grid-template-columns: 1fr;
      }

      .menu-grid {
        grid-template-columns: repeat(2, 1fr);
      }

      .section {
        padding: 65px 7%;
      }
    }

    @media(max-width: 480px) {
      .menu-grid {
        grid-template-columns: 1fr;
      }

      .hero h1 {
        font-size: 36px;
      }

      h2 {
        font-size: 30px;
      }

      .secondary-btn {
        margin: 15px 0 0;
      }
    }

    .reveal {
      opacity: 0;
      transform: translateY(25px);
      transition: .7s ease;
    }

    .reveal.visible {
      opacity: 1;
      transform: translateY(0);
    }

    @media(prefers-reduced-motion: reduce) {
      .reveal {
        opacity: 1;
        transform: none;
        transition: none;
      }
    }
  `;whatsappNumber=`923001234567`;dishes=[{name:`Chicken Karahi`,price:`Rs. 1,450`,image:`https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800`,description:`Traditional spicy chicken karahi.`},{name:`Special Biryani`,price:`Rs. 450`,image:`https://images.unsplash.com/photo-1563379091339-03246963d96c?w=800`,description:`Authentic aromatic Pakistani biryani.`},{name:`BBQ Platter`,price:`Rs. 1,850`,image:`https://images.unsplash.com/photo-1544025162-d76694265947?w=800`,description:`Freshly grilled BBQ specialties.`},{name:`Seekh Kebab`,price:`Rs. 650`,image:`https://images.unsplash.com/photo-1529042410759-befb1204b468?w=800`,description:`Juicy traditional seekh kebabs.`},{name:`Chicken Tikka`,price:`Rs. 750`,image:`https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800`,description:`Smoky and delicious chicken tikka.`},{name:`Special Platter`,price:`Rs. 2,200`,image:`https://images.unsplash.com/photo-1547592180-85f173990554?w=800`,description:`A selection of traditional food.`}];orderNow(e=``){let t=encodeURIComponent(e?`Assalam o Alaikum! I want to order ${e} from Angara Kitchen.`:`Assalam o Alaikum! I want to order from Angara Kitchen.`);window.open(`https://wa.me/${this.whatsappNumber}?text=${t}`,`_blank`,`noopener,noreferrer`)}handleContact(e){e.preventDefault();let t=e.currentTarget,n=t.querySelector(`#name`).value,r=t.querySelector(`#phone`).value,i=t.querySelector(`#message`).value,a=encodeURIComponent(`Hello Angara Kitchen!
Name: ${n}
Phone: ${r}
Message: ${i}`);window.open(`https://wa.me/${this.whatsappNumber}?text=${a}`,`_blank`,`noopener,noreferrer`)}updated(){this.shadowRoot.querySelectorAll(`.reveal`).forEach(e=>{this.observer?.observe(e)})}firstUpdated(){this.observer=new IntersectionObserver(e=>{e.forEach(e=>{e.isIntersecting&&(e.target.classList.add(`visible`),this.observer.unobserve(e.target))})},{threshold:.1}),this.shadowRoot.querySelectorAll(`.reveal`).forEach(e=>{this.observer.observe(e)})}disconnectedCallback(){super.disconnectedCallback(),this.observer?.disconnect()}toggleMenu(){this.menuOpen=!this.menuOpen}closeMenu(){this.menuOpen=!1}render(){return H`
      <header class="navbar">
        <div class="logo">
          ANGARA
          <span>KITCHEN</span>
        </div>

        <button
          class="menu-toggle"
          @click=${this.toggleMenu}
          aria-label="Toggle menu"
          aria-expanded=${this.menuOpen}
        >
          ☰
        </button>

        <nav class=${this.menuOpen?`nav-links open`:`nav-links`}>
          <a href="#home" @click=${this.closeMenu}>Home</a>
          <a href="#about" @click=${this.closeMenu}>About</a>
          <a href="#menu" @click=${this.closeMenu}>Menu</a>
          <a href="#contact" @click=${this.closeMenu}>Contact</a>
        </nav>

        <button class="order-btn" @click=${()=>this.orderNow()}>
          Order Now
        </button>
      </header>

      <section class="hero" id="home">
        <div class="hero-content reveal">
          <div class="subtitle">WELCOME TO ANGARA KITCHEN</div>

          <h1>
            Taste The <span>Tradition.</span>
            Feel The Fire.
          </h1>

          <p>
            Experience the authentic taste of Pakistani cuisine.
            Fresh ingredients, traditional recipes and
            unforgettable flavours.
          </p>

          <button class="order-btn" @click=${()=>this.orderNow()}>
            Order On WhatsApp →
          </button>

          <a href="#menu" class="secondary-btn">Explore Menu</a>

          <p>WhatsApp: +92 300 1234567</p>
        </div>
      </section>

      <section class="about section" id="about">
        <div class="reveal">
          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554?w=900"
            alt="Traditional food"
          >
        </div>

        <div class="reveal">
          <div class="subtitle">OUR STORY</div>

          <h2>
            More Than Food,
            <span>It's Tradition.</span>
          </h2>

          <p>
            Welcome to Angara Kitchen, where traditional
            Pakistani flavours meet exceptional hospitality.
            Every dish is prepared with passion, fresh
            ingredients and authentic spices.
          </p>

          <button class="order-btn" @click=${()=>this.orderNow()}>
            Order Your Food
          </button>
        </div>
      </section>

      <section class="menu-section section" id="menu">
        <div class="section-heading reveal">
          <div class="subtitle">OUR SPECIALITIES</div>
          <h2>Explore Our <span>Menu</span></h2>
          <p>Delicious flavours made with love.</p>
        </div>

        <div class="menu-grid">
          ${this.dishes.map(e=>H`
            <article class="food-card reveal">
              <img src=${e.image} alt=${e.name} loading="lazy">

              <div class="food-info">
                <h3>${e.name}</h3>
                <p>${e.description}</p>

                <div class="food-bottom">
                  <span class="price">${e.price}</span>

                  <button
                    class="small-btn"
                    @click=${()=>this.orderNow(e.name)}
                  >
                    Order Now →
                  </button>
                </div>
              </div>
            </article>
          `)}
        </div>
      </section>

      <section class="banner reveal">
        <div class="subtitle">ANGARA KITCHEN EXPERIENCE</div>
        <h2>Good Food. Great Memories.</h2>
        <p>Traditional taste for unforgettable moments.</p>

        <button @click=${()=>this.orderNow()}>
          Place Your Order
        </button>
      </section>

      <section class="contact section" id="contact">
        <div class="section-heading reveal">
          <div class="subtitle">GET IN TOUCH</div>
          <h2>Contact <span>Us</span></h2>
          <p>We are just one message away!</p>
        </div>

        <div class="contact-grid">
          <div class="contact-info reveal">
            <h3>ANGARA KITCHEN</h3>

            <p>
              Delicious food, authentic taste and
              unforgettable dining experiences.
            </p>

            <p>📞 +92 300 1234567</p>
            <p>📍 Your Restaurant Address Here</p>

            <button class="order-btn" @click=${()=>this.orderNow()}>
              WhatsApp Us
            </button>
          </div>

          <form class="contact-form reveal"
            @submit=${this.handleContact}>
            <h3>Send Us A Message</h3>

            <input id="name" type="text"
              placeholder="Your Name" required>

            <input id="phone" type="tel"
              placeholder="Your Phone Number" required>

            <textarea id="message"
              placeholder="Your Message" required></textarea>

            <button type="submit">
              Send Message on WhatsApp →
            </button>
          </form>
        </div>
      </section>

      <footer>
        <h2>ANGARA KITCHEN</h2>
        <p>Authentic Taste | Traditional Flavours</p>
        <p>© 2026 Angara Kitchen. All Rights Reserved.</p>
        <p>Made with ❤️ for Food Lovers</p>
      </footer>

      <button class="floating-whatsapp"
        @click=${()=>this.orderNow()}>
        ☎ WhatsApp Us
      </button>
    `}};