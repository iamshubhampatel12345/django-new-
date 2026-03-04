(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const c of document.querySelectorAll('link[rel="modulepreload"]'))a(c);new MutationObserver(c=>{for(const f of c)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&a(d)}).observe(document,{childList:!0,subtree:!0});function i(c){const f={};return c.integrity&&(f.integrity=c.integrity),c.referrerPolicy&&(f.referrerPolicy=c.referrerPolicy),c.crossOrigin==="use-credentials"?f.credentials="include":c.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function a(c){if(c.ep)return;c.ep=!0;const f=i(c);fetch(c.href,f)}})();var Xa={exports:{}},as={},Za={exports:{}},se={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var yf;function ky(){if(yf)return se;yf=1;var n=Symbol.for("react.element"),r=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),a=Symbol.for("react.strict_mode"),c=Symbol.for("react.profiler"),f=Symbol.for("react.provider"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),y=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),S=Symbol.iterator;function _(k){return k===null||typeof k!="object"?null:(k=S&&k[S]||k["@@iterator"],typeof k=="function"?k:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},j=Object.assign,L={};function F(k,D,re){this.props=k,this.context=D,this.refs=L,this.updater=re||E}F.prototype.isReactComponent={},F.prototype.setState=function(k,D){if(typeof k!="object"&&typeof k!="function"&&k!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,k,D,"setState")},F.prototype.forceUpdate=function(k){this.updater.enqueueForceUpdate(this,k,"forceUpdate")};function I(){}I.prototype=F.prototype;function U(k,D,re){this.props=k,this.context=D,this.refs=L,this.updater=re||E}var O=U.prototype=new I;O.constructor=U,j(O,F.prototype),O.isPureReactComponent=!0;var B=Array.isArray,H=Object.prototype.hasOwnProperty,ne={current:null},oe={key:!0,ref:!0,__self:!0,__source:!0};function ee(k,D,re){var ie,le={},ue=null,pe=null;if(D!=null)for(ie in D.ref!==void 0&&(pe=D.ref),D.key!==void 0&&(ue=""+D.key),D)H.call(D,ie)&&!oe.hasOwnProperty(ie)&&(le[ie]=D[ie]);var de=arguments.length-2;if(de===1)le.children=re;else if(1<de){for(var we=Array(de),ut=0;ut<de;ut++)we[ut]=arguments[ut+2];le.children=we}if(k&&k.defaultProps)for(ie in de=k.defaultProps,de)le[ie]===void 0&&(le[ie]=de[ie]);return{$$typeof:n,type:k,key:ue,ref:pe,props:le,_owner:ne.current}}function ve(k,D){return{$$typeof:n,type:k.type,key:D,ref:k.ref,props:k.props,_owner:k._owner}}function Pe(k){return typeof k=="object"&&k!==null&&k.$$typeof===n}function _t(k){var D={"=":"=0",":":"=2"};return"$"+k.replace(/[=:]/g,function(re){return D[re]})}var We=/\/+/g;function He(k,D){return typeof k=="object"&&k!==null&&k.key!=null?_t(""+k.key):D.toString(36)}function at(k,D,re,ie,le){var ue=typeof k;(ue==="undefined"||ue==="boolean")&&(k=null);var pe=!1;if(k===null)pe=!0;else switch(ue){case"string":case"number":pe=!0;break;case"object":switch(k.$$typeof){case n:case r:pe=!0}}if(pe)return pe=k,le=le(pe),k=ie===""?"."+He(pe,0):ie,B(le)?(re="",k!=null&&(re=k.replace(We,"$&/")+"/"),at(le,D,re,"",function(ut){return ut})):le!=null&&(Pe(le)&&(le=ve(le,re+(!le.key||pe&&pe.key===le.key?"":(""+le.key).replace(We,"$&/")+"/")+k)),D.push(le)),1;if(pe=0,ie=ie===""?".":ie+":",B(k))for(var de=0;de<k.length;de++){ue=k[de];var we=ie+He(ue,de);pe+=at(ue,D,re,we,le)}else if(we=_(k),typeof we=="function")for(k=we.call(k),de=0;!(ue=k.next()).done;)ue=ue.value,we=ie+He(ue,de++),pe+=at(ue,D,re,we,le);else if(ue==="object")throw D=String(k),Error("Objects are not valid as a React child (found: "+(D==="[object Object]"?"object with keys {"+Object.keys(k).join(", ")+"}":D)+"). If you meant to render a collection of children, use an array instead.");return pe}function lt(k,D,re){if(k==null)return k;var ie=[],le=0;return at(k,ie,"","",function(ue){return D.call(re,ue,le++)}),ie}function Ue(k){if(k._status===-1){var D=k._result;D=D(),D.then(function(re){(k._status===0||k._status===-1)&&(k._status=1,k._result=re)},function(re){(k._status===0||k._status===-1)&&(k._status=2,k._result=re)}),k._status===-1&&(k._status=0,k._result=D)}if(k._status===1)return k._result.default;throw k._result}var _e={current:null},M={transition:null},G={ReactCurrentDispatcher:_e,ReactCurrentBatchConfig:M,ReactCurrentOwner:ne};function z(){throw Error("act(...) is not supported in production builds of React.")}return se.Children={map:lt,forEach:function(k,D,re){lt(k,function(){D.apply(this,arguments)},re)},count:function(k){var D=0;return lt(k,function(){D++}),D},toArray:function(k){return lt(k,function(D){return D})||[]},only:function(k){if(!Pe(k))throw Error("React.Children.only expected to receive a single React element child.");return k}},se.Component=F,se.Fragment=i,se.Profiler=c,se.PureComponent=U,se.StrictMode=a,se.Suspense=m,se.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=G,se.act=z,se.cloneElement=function(k,D,re){if(k==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+k+".");var ie=j({},k.props),le=k.key,ue=k.ref,pe=k._owner;if(D!=null){if(D.ref!==void 0&&(ue=D.ref,pe=ne.current),D.key!==void 0&&(le=""+D.key),k.type&&k.type.defaultProps)var de=k.type.defaultProps;for(we in D)H.call(D,we)&&!oe.hasOwnProperty(we)&&(ie[we]=D[we]===void 0&&de!==void 0?de[we]:D[we])}var we=arguments.length-2;if(we===1)ie.children=re;else if(1<we){de=Array(we);for(var ut=0;ut<we;ut++)de[ut]=arguments[ut+2];ie.children=de}return{$$typeof:n,type:k.type,key:le,ref:ue,props:ie,_owner:pe}},se.createContext=function(k){return k={$$typeof:d,_currentValue:k,_currentValue2:k,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},k.Provider={$$typeof:f,_context:k},k.Consumer=k},se.createElement=ee,se.createFactory=function(k){var D=ee.bind(null,k);return D.type=k,D},se.createRef=function(){return{current:null}},se.forwardRef=function(k){return{$$typeof:h,render:k}},se.isValidElement=Pe,se.lazy=function(k){return{$$typeof:g,_payload:{_status:-1,_result:k},_init:Ue}},se.memo=function(k,D){return{$$typeof:y,type:k,compare:D===void 0?null:D}},se.startTransition=function(k){var D=M.transition;M.transition={};try{k()}finally{M.transition=D}},se.unstable_act=z,se.useCallback=function(k,D){return _e.current.useCallback(k,D)},se.useContext=function(k){return _e.current.useContext(k)},se.useDebugValue=function(){},se.useDeferredValue=function(k){return _e.current.useDeferredValue(k)},se.useEffect=function(k,D){return _e.current.useEffect(k,D)},se.useId=function(){return _e.current.useId()},se.useImperativeHandle=function(k,D,re){return _e.current.useImperativeHandle(k,D,re)},se.useInsertionEffect=function(k,D){return _e.current.useInsertionEffect(k,D)},se.useLayoutEffect=function(k,D){return _e.current.useLayoutEffect(k,D)},se.useMemo=function(k,D){return _e.current.useMemo(k,D)},se.useReducer=function(k,D,re){return _e.current.useReducer(k,D,re)},se.useRef=function(k){return _e.current.useRef(k)},se.useState=function(k){return _e.current.useState(k)},se.useSyncExternalStore=function(k,D,re){return _e.current.useSyncExternalStore(k,D,re)},se.useTransition=function(){return _e.current.useTransition()},se.version="18.3.1",se}var vf;function Hl(){return vf||(vf=1,Za.exports=ky()),Za.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var wf;function by(){if(wf)return as;wf=1;var n=Hl(),r=Symbol.for("react.element"),i=Symbol.for("react.fragment"),a=Object.prototype.hasOwnProperty,c=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,f={key:!0,ref:!0,__self:!0,__source:!0};function d(h,m,y){var g,S={},_=null,E=null;y!==void 0&&(_=""+y),m.key!==void 0&&(_=""+m.key),m.ref!==void 0&&(E=m.ref);for(g in m)a.call(m,g)&&!f.hasOwnProperty(g)&&(S[g]=m[g]);if(h&&h.defaultProps)for(g in m=h.defaultProps,m)S[g]===void 0&&(S[g]=m[g]);return{$$typeof:r,type:h,key:_,ref:E,props:S,_owner:c.current}}return as.Fragment=i,as.jsx=d,as.jsxs=d,as}var xf;function Py(){return xf||(xf=1,Xa.exports=by()),Xa.exports}var v=Py(),Ni={},Ja={exports:{}},ot={},el={exports:{}},tl={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Sf;function Cy(){return Sf||(Sf=1,(function(n){function r(M,G){var z=M.length;M.push(G);e:for(;0<z;){var k=z-1>>>1,D=M[k];if(0<c(D,G))M[k]=G,M[z]=D,z=k;else break e}}function i(M){return M.length===0?null:M[0]}function a(M){if(M.length===0)return null;var G=M[0],z=M.pop();if(z!==G){M[0]=z;e:for(var k=0,D=M.length,re=D>>>1;k<re;){var ie=2*(k+1)-1,le=M[ie],ue=ie+1,pe=M[ue];if(0>c(le,z))ue<D&&0>c(pe,le)?(M[k]=pe,M[ue]=z,k=ue):(M[k]=le,M[ie]=z,k=ie);else if(ue<D&&0>c(pe,z))M[k]=pe,M[ue]=z,k=ue;else break e}}return G}function c(M,G){var z=M.sortIndex-G.sortIndex;return z!==0?z:M.id-G.id}if(typeof performance=="object"&&typeof performance.now=="function"){var f=performance;n.unstable_now=function(){return f.now()}}else{var d=Date,h=d.now();n.unstable_now=function(){return d.now()-h}}var m=[],y=[],g=1,S=null,_=3,E=!1,j=!1,L=!1,F=typeof setTimeout=="function"?setTimeout:null,I=typeof clearTimeout=="function"?clearTimeout:null,U=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function O(M){for(var G=i(y);G!==null;){if(G.callback===null)a(y);else if(G.startTime<=M)a(y),G.sortIndex=G.expirationTime,r(m,G);else break;G=i(y)}}function B(M){if(L=!1,O(M),!j)if(i(m)!==null)j=!0,Ue(H);else{var G=i(y);G!==null&&_e(B,G.startTime-M)}}function H(M,G){j=!1,L&&(L=!1,I(ee),ee=-1),E=!0;var z=_;try{for(O(G),S=i(m);S!==null&&(!(S.expirationTime>G)||M&&!_t());){var k=S.callback;if(typeof k=="function"){S.callback=null,_=S.priorityLevel;var D=k(S.expirationTime<=G);G=n.unstable_now(),typeof D=="function"?S.callback=D:S===i(m)&&a(m),O(G)}else a(m);S=i(m)}if(S!==null)var re=!0;else{var ie=i(y);ie!==null&&_e(B,ie.startTime-G),re=!1}return re}finally{S=null,_=z,E=!1}}var ne=!1,oe=null,ee=-1,ve=5,Pe=-1;function _t(){return!(n.unstable_now()-Pe<ve)}function We(){if(oe!==null){var M=n.unstable_now();Pe=M;var G=!0;try{G=oe(!0,M)}finally{G?He():(ne=!1,oe=null)}}else ne=!1}var He;if(typeof U=="function")He=function(){U(We)};else if(typeof MessageChannel<"u"){var at=new MessageChannel,lt=at.port2;at.port1.onmessage=We,He=function(){lt.postMessage(null)}}else He=function(){F(We,0)};function Ue(M){oe=M,ne||(ne=!0,He())}function _e(M,G){ee=F(function(){M(n.unstable_now())},G)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(M){M.callback=null},n.unstable_continueExecution=function(){j||E||(j=!0,Ue(H))},n.unstable_forceFrameRate=function(M){0>M||125<M?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ve=0<M?Math.floor(1e3/M):5},n.unstable_getCurrentPriorityLevel=function(){return _},n.unstable_getFirstCallbackNode=function(){return i(m)},n.unstable_next=function(M){switch(_){case 1:case 2:case 3:var G=3;break;default:G=_}var z=_;_=G;try{return M()}finally{_=z}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(M,G){switch(M){case 1:case 2:case 3:case 4:case 5:break;default:M=3}var z=_;_=M;try{return G()}finally{_=z}},n.unstable_scheduleCallback=function(M,G,z){var k=n.unstable_now();switch(typeof z=="object"&&z!==null?(z=z.delay,z=typeof z=="number"&&0<z?k+z:k):z=k,M){case 1:var D=-1;break;case 2:D=250;break;case 5:D=1073741823;break;case 4:D=1e4;break;default:D=5e3}return D=z+D,M={id:g++,callback:G,priorityLevel:M,startTime:z,expirationTime:D,sortIndex:-1},z>k?(M.sortIndex=z,r(y,M),i(m)===null&&M===i(y)&&(L?(I(ee),ee=-1):L=!0,_e(B,z-k))):(M.sortIndex=D,r(m,M),j||E||(j=!0,Ue(H))),M},n.unstable_shouldYield=_t,n.unstable_wrapCallback=function(M){var G=_;return function(){var z=_;_=G;try{return M.apply(this,arguments)}finally{_=z}}}})(tl)),tl}var _f;function Ey(){return _f||(_f=1,el.exports=Cy()),el.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Tf;function jy(){if(Tf)return ot;Tf=1;var n=Hl(),r=Ey();function i(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,s=1;s<arguments.length;s++)t+="&args[]="+encodeURIComponent(arguments[s]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var a=new Set,c={};function f(e,t){d(e,t),d(e+"Capture",t)}function d(e,t){for(c[e]=t,e=0;e<t.length;e++)a.add(t[e])}var h=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),m=Object.prototype.hasOwnProperty,y=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,g={},S={};function _(e){return m.call(S,e)?!0:m.call(g,e)?!1:y.test(e)?S[e]=!0:(g[e]=!0,!1)}function E(e,t,s,o){if(s!==null&&s.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return o?!1:s!==null?!s.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function j(e,t,s,o){if(t===null||typeof t>"u"||E(e,t,s,o))return!0;if(o)return!1;if(s!==null)switch(s.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function L(e,t,s,o,l,u,p){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=o,this.attributeNamespace=l,this.mustUseProperty=s,this.propertyName=e,this.type=t,this.sanitizeURL=u,this.removeEmptyString=p}var F={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){F[e]=new L(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];F[t]=new L(t,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){F[e]=new L(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){F[e]=new L(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){F[e]=new L(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){F[e]=new L(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){F[e]=new L(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){F[e]=new L(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){F[e]=new L(e,5,!1,e.toLowerCase(),null,!1,!1)});var I=/[\-:]([a-z])/g;function U(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(I,U);F[t]=new L(t,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(I,U);F[t]=new L(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(I,U);F[t]=new L(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){F[e]=new L(e,1,!1,e.toLowerCase(),null,!1,!1)}),F.xlinkHref=new L("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){F[e]=new L(e,1,!1,e.toLowerCase(),null,!0,!0)});function O(e,t,s,o){var l=F.hasOwnProperty(t)?F[t]:null;(l!==null?l.type!==0:o||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(j(t,s,l,o)&&(s=null),o||l===null?_(t)&&(s===null?e.removeAttribute(t):e.setAttribute(t,""+s)):l.mustUseProperty?e[l.propertyName]=s===null?l.type===3?!1:"":s:(t=l.attributeName,o=l.attributeNamespace,s===null?e.removeAttribute(t):(l=l.type,s=l===3||l===4&&s===!0?"":""+s,o?e.setAttributeNS(o,t,s):e.setAttribute(t,s))))}var B=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,H=Symbol.for("react.element"),ne=Symbol.for("react.portal"),oe=Symbol.for("react.fragment"),ee=Symbol.for("react.strict_mode"),ve=Symbol.for("react.profiler"),Pe=Symbol.for("react.provider"),_t=Symbol.for("react.context"),We=Symbol.for("react.forward_ref"),He=Symbol.for("react.suspense"),at=Symbol.for("react.suspense_list"),lt=Symbol.for("react.memo"),Ue=Symbol.for("react.lazy"),_e=Symbol.for("react.offscreen"),M=Symbol.iterator;function G(e){return e===null||typeof e!="object"?null:(e=M&&e[M]||e["@@iterator"],typeof e=="function"?e:null)}var z=Object.assign,k;function D(e){if(k===void 0)try{throw Error()}catch(s){var t=s.stack.trim().match(/\n( *(at )?)/);k=t&&t[1]||""}return`
`+k+e}var re=!1;function ie(e,t){if(!e||re)return"";re=!0;var s=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(C){var o=C}Reflect.construct(e,[],t)}else{try{t.call()}catch(C){o=C}e.call(t.prototype)}else{try{throw Error()}catch(C){o=C}e()}}catch(C){if(C&&o&&typeof C.stack=="string"){for(var l=C.stack.split(`
`),u=o.stack.split(`
`),p=l.length-1,w=u.length-1;1<=p&&0<=w&&l[p]!==u[w];)w--;for(;1<=p&&0<=w;p--,w--)if(l[p]!==u[w]){if(p!==1||w!==1)do if(p--,w--,0>w||l[p]!==u[w]){var x=`
`+l[p].replace(" at new "," at ");return e.displayName&&x.includes("<anonymous>")&&(x=x.replace("<anonymous>",e.displayName)),x}while(1<=p&&0<=w);break}}}finally{re=!1,Error.prepareStackTrace=s}return(e=e?e.displayName||e.name:"")?D(e):""}function le(e){switch(e.tag){case 5:return D(e.type);case 16:return D("Lazy");case 13:return D("Suspense");case 19:return D("SuspenseList");case 0:case 2:case 15:return e=ie(e.type,!1),e;case 11:return e=ie(e.type.render,!1),e;case 1:return e=ie(e.type,!0),e;default:return""}}function ue(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case oe:return"Fragment";case ne:return"Portal";case ve:return"Profiler";case ee:return"StrictMode";case He:return"Suspense";case at:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case _t:return(e.displayName||"Context")+".Consumer";case Pe:return(e._context.displayName||"Context")+".Provider";case We:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case lt:return t=e.displayName||null,t!==null?t:ue(e.type)||"Memo";case Ue:t=e._payload,e=e._init;try{return ue(e(t))}catch{}}return null}function pe(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ue(t);case 8:return t===ee?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function de(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function we(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function ut(e){var t=we(e)?"checked":"value",s=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),o=""+e[t];if(!e.hasOwnProperty(t)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var l=s.get,u=s.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(p){o=""+p,u.call(this,p)}}),Object.defineProperty(e,t,{enumerable:s.enumerable}),{getValue:function(){return o},setValue:function(p){o=""+p},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function ks(e){e._valueTracker||(e._valueTracker=ut(e))}function _u(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var s=t.getValue(),o="";return e&&(o=we(e)?e.checked?"true":"false":e.value),e=o,e!==s?(t.setValue(e),!0):!1}function bs(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function ro(e,t){var s=t.checked;return z({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:s??e._wrapperState.initialChecked})}function Tu(e,t){var s=t.defaultValue==null?"":t.defaultValue,o=t.checked!=null?t.checked:t.defaultChecked;s=de(t.value!=null?t.value:s),e._wrapperState={initialChecked:o,initialValue:s,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function ku(e,t){t=t.checked,t!=null&&O(e,"checked",t,!1)}function so(e,t){ku(e,t);var s=de(t.value),o=t.type;if(s!=null)o==="number"?(s===0&&e.value===""||e.value!=s)&&(e.value=""+s):e.value!==""+s&&(e.value=""+s);else if(o==="submit"||o==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?io(e,t.type,s):t.hasOwnProperty("defaultValue")&&io(e,t.type,de(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function bu(e,t,s){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var o=t.type;if(!(o!=="submit"&&o!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,s||t===e.value||(e.value=t),e.defaultValue=t}s=e.name,s!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,s!==""&&(e.name=s)}function io(e,t,s){(t!=="number"||bs(e.ownerDocument)!==e)&&(s==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+s&&(e.defaultValue=""+s))}var _r=Array.isArray;function Un(e,t,s,o){if(e=e.options,t){t={};for(var l=0;l<s.length;l++)t["$"+s[l]]=!0;for(s=0;s<e.length;s++)l=t.hasOwnProperty("$"+e[s].value),e[s].selected!==l&&(e[s].selected=l),l&&o&&(e[s].defaultSelected=!0)}else{for(s=""+de(s),t=null,l=0;l<e.length;l++){if(e[l].value===s){e[l].selected=!0,o&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function oo(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(i(91));return z({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Pu(e,t){var s=t.value;if(s==null){if(s=t.children,t=t.defaultValue,s!=null){if(t!=null)throw Error(i(92));if(_r(s)){if(1<s.length)throw Error(i(93));s=s[0]}t=s}t==null&&(t=""),s=t}e._wrapperState={initialValue:de(s)}}function Cu(e,t){var s=de(t.value),o=de(t.defaultValue);s!=null&&(s=""+s,s!==e.value&&(e.value=s),t.defaultValue==null&&e.defaultValue!==s&&(e.defaultValue=s)),o!=null&&(e.defaultValue=""+o)}function Eu(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function ju(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ao(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?ju(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Ps,Du=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,s,o,l){MSApp.execUnsafeLocalFunction(function(){return e(t,s,o,l)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Ps=Ps||document.createElement("div"),Ps.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Ps.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Tr(e,t){if(t){var s=e.firstChild;if(s&&s===e.lastChild&&s.nodeType===3){s.nodeValue=t;return}}e.textContent=t}var kr={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Em=["Webkit","ms","Moz","O"];Object.keys(kr).forEach(function(e){Em.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),kr[t]=kr[e]})});function Au(e,t,s){return t==null||typeof t=="boolean"||t===""?"":s||typeof t!="number"||t===0||kr.hasOwnProperty(e)&&kr[e]?(""+t).trim():t+"px"}function Ru(e,t){e=e.style;for(var s in t)if(t.hasOwnProperty(s)){var o=s.indexOf("--")===0,l=Au(s,t[s],o);s==="float"&&(s="cssFloat"),o?e.setProperty(s,l):e[s]=l}}var jm=z({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function lo(e,t){if(t){if(jm[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(i(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(i(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(i(61))}if(t.style!=null&&typeof t.style!="object")throw Error(i(62))}}function uo(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var co=null;function fo(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var po=null,zn=null,Bn=null;function Fu(e){if(e=$r(e)){if(typeof po!="function")throw Error(i(280));var t=e.stateNode;t&&(t=Ks(t),po(e.stateNode,e.type,t))}}function Nu(e){zn?Bn?Bn.push(e):Bn=[e]:zn=e}function Lu(){if(zn){var e=zn,t=Bn;if(Bn=zn=null,Fu(e),t)for(e=0;e<t.length;e++)Fu(t[e])}}function Mu(e,t){return e(t)}function Vu(){}var ho=!1;function Iu(e,t,s){if(ho)return e(t,s);ho=!0;try{return Mu(e,t,s)}finally{ho=!1,(zn!==null||Bn!==null)&&(Vu(),Lu())}}function br(e,t){var s=e.stateNode;if(s===null)return null;var o=Ks(s);if(o===null)return null;s=o[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(e=e.type,o=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!o;break e;default:e=!1}if(e)return null;if(s&&typeof s!="function")throw Error(i(231,t,typeof s));return s}var mo=!1;if(h)try{var Pr={};Object.defineProperty(Pr,"passive",{get:function(){mo=!0}}),window.addEventListener("test",Pr,Pr),window.removeEventListener("test",Pr,Pr)}catch{mo=!1}function Dm(e,t,s,o,l,u,p,w,x){var C=Array.prototype.slice.call(arguments,3);try{t.apply(s,C)}catch(R){this.onError(R)}}var Cr=!1,Cs=null,Es=!1,go=null,Am={onError:function(e){Cr=!0,Cs=e}};function Rm(e,t,s,o,l,u,p,w,x){Cr=!1,Cs=null,Dm.apply(Am,arguments)}function Fm(e,t,s,o,l,u,p,w,x){if(Rm.apply(this,arguments),Cr){if(Cr){var C=Cs;Cr=!1,Cs=null}else throw Error(i(198));Es||(Es=!0,go=C)}}function _n(e){var t=e,s=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(s=t.return),e=t.return;while(e)}return t.tag===3?s:null}function Ou(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Uu(e){if(_n(e)!==e)throw Error(i(188))}function Nm(e){var t=e.alternate;if(!t){if(t=_n(e),t===null)throw Error(i(188));return t!==e?null:e}for(var s=e,o=t;;){var l=s.return;if(l===null)break;var u=l.alternate;if(u===null){if(o=l.return,o!==null){s=o;continue}break}if(l.child===u.child){for(u=l.child;u;){if(u===s)return Uu(l),e;if(u===o)return Uu(l),t;u=u.sibling}throw Error(i(188))}if(s.return!==o.return)s=l,o=u;else{for(var p=!1,w=l.child;w;){if(w===s){p=!0,s=l,o=u;break}if(w===o){p=!0,o=l,s=u;break}w=w.sibling}if(!p){for(w=u.child;w;){if(w===s){p=!0,s=u,o=l;break}if(w===o){p=!0,o=u,s=l;break}w=w.sibling}if(!p)throw Error(i(189))}}if(s.alternate!==o)throw Error(i(190))}if(s.tag!==3)throw Error(i(188));return s.stateNode.current===s?e:t}function zu(e){return e=Nm(e),e!==null?Bu(e):null}function Bu(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Bu(e);if(t!==null)return t;e=e.sibling}return null}var qu=r.unstable_scheduleCallback,Wu=r.unstable_cancelCallback,Lm=r.unstable_shouldYield,Mm=r.unstable_requestPaint,je=r.unstable_now,Vm=r.unstable_getCurrentPriorityLevel,yo=r.unstable_ImmediatePriority,Hu=r.unstable_UserBlockingPriority,js=r.unstable_NormalPriority,Im=r.unstable_LowPriority,$u=r.unstable_IdlePriority,Ds=null,Nt=null;function Om(e){if(Nt&&typeof Nt.onCommitFiberRoot=="function")try{Nt.onCommitFiberRoot(Ds,e,void 0,(e.current.flags&128)===128)}catch{}}var Tt=Math.clz32?Math.clz32:Bm,Um=Math.log,zm=Math.LN2;function Bm(e){return e>>>=0,e===0?32:31-(Um(e)/zm|0)|0}var As=64,Rs=4194304;function Er(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Fs(e,t){var s=e.pendingLanes;if(s===0)return 0;var o=0,l=e.suspendedLanes,u=e.pingedLanes,p=s&268435455;if(p!==0){var w=p&~l;w!==0?o=Er(w):(u&=p,u!==0&&(o=Er(u)))}else p=s&~l,p!==0?o=Er(p):u!==0&&(o=Er(u));if(o===0)return 0;if(t!==0&&t!==o&&(t&l)===0&&(l=o&-o,u=t&-t,l>=u||l===16&&(u&4194240)!==0))return t;if((o&4)!==0&&(o|=s&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=o;0<t;)s=31-Tt(t),l=1<<s,o|=e[s],t&=~l;return o}function qm(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Wm(e,t){for(var s=e.suspendedLanes,o=e.pingedLanes,l=e.expirationTimes,u=e.pendingLanes;0<u;){var p=31-Tt(u),w=1<<p,x=l[p];x===-1?((w&s)===0||(w&o)!==0)&&(l[p]=qm(w,t)):x<=t&&(e.expiredLanes|=w),u&=~w}}function vo(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Yu(){var e=As;return As<<=1,(As&4194240)===0&&(As=64),e}function wo(e){for(var t=[],s=0;31>s;s++)t.push(e);return t}function jr(e,t,s){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Tt(t),e[t]=s}function Hm(e,t){var s=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var o=e.eventTimes;for(e=e.expirationTimes;0<s;){var l=31-Tt(s),u=1<<l;t[l]=0,o[l]=-1,e[l]=-1,s&=~u}}function xo(e,t){var s=e.entangledLanes|=t;for(e=e.entanglements;s;){var o=31-Tt(s),l=1<<o;l&t|e[o]&t&&(e[o]|=t),s&=~l}}var fe=0;function Gu(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var Ku,So,Qu,Xu,Zu,_o=!1,Ns=[],Zt=null,Jt=null,en=null,Dr=new Map,Ar=new Map,tn=[],$m="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Ju(e,t){switch(e){case"focusin":case"focusout":Zt=null;break;case"dragenter":case"dragleave":Jt=null;break;case"mouseover":case"mouseout":en=null;break;case"pointerover":case"pointerout":Dr.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ar.delete(t.pointerId)}}function Rr(e,t,s,o,l,u){return e===null||e.nativeEvent!==u?(e={blockedOn:t,domEventName:s,eventSystemFlags:o,nativeEvent:u,targetContainers:[l]},t!==null&&(t=$r(t),t!==null&&So(t)),e):(e.eventSystemFlags|=o,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function Ym(e,t,s,o,l){switch(t){case"focusin":return Zt=Rr(Zt,e,t,s,o,l),!0;case"dragenter":return Jt=Rr(Jt,e,t,s,o,l),!0;case"mouseover":return en=Rr(en,e,t,s,o,l),!0;case"pointerover":var u=l.pointerId;return Dr.set(u,Rr(Dr.get(u)||null,e,t,s,o,l)),!0;case"gotpointercapture":return u=l.pointerId,Ar.set(u,Rr(Ar.get(u)||null,e,t,s,o,l)),!0}return!1}function ec(e){var t=Tn(e.target);if(t!==null){var s=_n(t);if(s!==null){if(t=s.tag,t===13){if(t=Ou(s),t!==null){e.blockedOn=t,Zu(e.priority,function(){Qu(s)});return}}else if(t===3&&s.stateNode.current.memoizedState.isDehydrated){e.blockedOn=s.tag===3?s.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ls(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var s=ko(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(s===null){s=e.nativeEvent;var o=new s.constructor(s.type,s);co=o,s.target.dispatchEvent(o),co=null}else return t=$r(s),t!==null&&So(t),e.blockedOn=s,!1;t.shift()}return!0}function tc(e,t,s){Ls(e)&&s.delete(t)}function Gm(){_o=!1,Zt!==null&&Ls(Zt)&&(Zt=null),Jt!==null&&Ls(Jt)&&(Jt=null),en!==null&&Ls(en)&&(en=null),Dr.forEach(tc),Ar.forEach(tc)}function Fr(e,t){e.blockedOn===t&&(e.blockedOn=null,_o||(_o=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,Gm)))}function Nr(e){function t(l){return Fr(l,e)}if(0<Ns.length){Fr(Ns[0],e);for(var s=1;s<Ns.length;s++){var o=Ns[s];o.blockedOn===e&&(o.blockedOn=null)}}for(Zt!==null&&Fr(Zt,e),Jt!==null&&Fr(Jt,e),en!==null&&Fr(en,e),Dr.forEach(t),Ar.forEach(t),s=0;s<tn.length;s++)o=tn[s],o.blockedOn===e&&(o.blockedOn=null);for(;0<tn.length&&(s=tn[0],s.blockedOn===null);)ec(s),s.blockedOn===null&&tn.shift()}var qn=B.ReactCurrentBatchConfig,Ms=!0;function Km(e,t,s,o){var l=fe,u=qn.transition;qn.transition=null;try{fe=1,To(e,t,s,o)}finally{fe=l,qn.transition=u}}function Qm(e,t,s,o){var l=fe,u=qn.transition;qn.transition=null;try{fe=4,To(e,t,s,o)}finally{fe=l,qn.transition=u}}function To(e,t,s,o){if(Ms){var l=ko(e,t,s,o);if(l===null)zo(e,t,o,Vs,s),Ju(e,o);else if(Ym(l,e,t,s,o))o.stopPropagation();else if(Ju(e,o),t&4&&-1<$m.indexOf(e)){for(;l!==null;){var u=$r(l);if(u!==null&&Ku(u),u=ko(e,t,s,o),u===null&&zo(e,t,o,Vs,s),u===l)break;l=u}l!==null&&o.stopPropagation()}else zo(e,t,o,null,s)}}var Vs=null;function ko(e,t,s,o){if(Vs=null,e=fo(o),e=Tn(e),e!==null)if(t=_n(e),t===null)e=null;else if(s=t.tag,s===13){if(e=Ou(t),e!==null)return e;e=null}else if(s===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Vs=e,null}function nc(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Vm()){case yo:return 1;case Hu:return 4;case js:case Im:return 16;case $u:return 536870912;default:return 16}default:return 16}}var nn=null,bo=null,Is=null;function rc(){if(Is)return Is;var e,t=bo,s=t.length,o,l="value"in nn?nn.value:nn.textContent,u=l.length;for(e=0;e<s&&t[e]===l[e];e++);var p=s-e;for(o=1;o<=p&&t[s-o]===l[u-o];o++);return Is=l.slice(e,1<o?1-o:void 0)}function Os(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Us(){return!0}function sc(){return!1}function ct(e){function t(s,o,l,u,p){this._reactName=s,this._targetInst=l,this.type=o,this.nativeEvent=u,this.target=p,this.currentTarget=null;for(var w in e)e.hasOwnProperty(w)&&(s=e[w],this[w]=s?s(u):u[w]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Us:sc,this.isPropagationStopped=sc,this}return z(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var s=this.nativeEvent;s&&(s.preventDefault?s.preventDefault():typeof s.returnValue!="unknown"&&(s.returnValue=!1),this.isDefaultPrevented=Us)},stopPropagation:function(){var s=this.nativeEvent;s&&(s.stopPropagation?s.stopPropagation():typeof s.cancelBubble!="unknown"&&(s.cancelBubble=!0),this.isPropagationStopped=Us)},persist:function(){},isPersistent:Us}),t}var Wn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Po=ct(Wn),Lr=z({},Wn,{view:0,detail:0}),Xm=ct(Lr),Co,Eo,Mr,zs=z({},Lr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Do,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Mr&&(Mr&&e.type==="mousemove"?(Co=e.screenX-Mr.screenX,Eo=e.screenY-Mr.screenY):Eo=Co=0,Mr=e),Co)},movementY:function(e){return"movementY"in e?e.movementY:Eo}}),ic=ct(zs),Zm=z({},zs,{dataTransfer:0}),Jm=ct(Zm),eg=z({},Lr,{relatedTarget:0}),jo=ct(eg),tg=z({},Wn,{animationName:0,elapsedTime:0,pseudoElement:0}),ng=ct(tg),rg=z({},Wn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),sg=ct(rg),ig=z({},Wn,{data:0}),oc=ct(ig),og={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ag={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},lg={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ug(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=lg[e])?!!t[e]:!1}function Do(){return ug}var cg=z({},Lr,{key:function(e){if(e.key){var t=og[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Os(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?ag[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Do,charCode:function(e){return e.type==="keypress"?Os(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Os(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),dg=ct(cg),fg=z({},zs,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ac=ct(fg),pg=z({},Lr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Do}),hg=ct(pg),mg=z({},Wn,{propertyName:0,elapsedTime:0,pseudoElement:0}),gg=ct(mg),yg=z({},zs,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),vg=ct(yg),wg=[9,13,27,32],Ao=h&&"CompositionEvent"in window,Vr=null;h&&"documentMode"in document&&(Vr=document.documentMode);var xg=h&&"TextEvent"in window&&!Vr,lc=h&&(!Ao||Vr&&8<Vr&&11>=Vr),uc=" ",cc=!1;function dc(e,t){switch(e){case"keyup":return wg.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function fc(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Hn=!1;function Sg(e,t){switch(e){case"compositionend":return fc(t);case"keypress":return t.which!==32?null:(cc=!0,uc);case"textInput":return e=t.data,e===uc&&cc?null:e;default:return null}}function _g(e,t){if(Hn)return e==="compositionend"||!Ao&&dc(e,t)?(e=rc(),Is=bo=nn=null,Hn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return lc&&t.locale!=="ko"?null:t.data;default:return null}}var Tg={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function pc(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Tg[e.type]:t==="textarea"}function hc(e,t,s,o){Nu(o),t=$s(t,"onChange"),0<t.length&&(s=new Po("onChange","change",null,s,o),e.push({event:s,listeners:t}))}var Ir=null,Or=null;function kg(e){Rc(e,0)}function Bs(e){var t=Qn(e);if(_u(t))return e}function bg(e,t){if(e==="change")return t}var mc=!1;if(h){var Ro;if(h){var Fo="oninput"in document;if(!Fo){var gc=document.createElement("div");gc.setAttribute("oninput","return;"),Fo=typeof gc.oninput=="function"}Ro=Fo}else Ro=!1;mc=Ro&&(!document.documentMode||9<document.documentMode)}function yc(){Ir&&(Ir.detachEvent("onpropertychange",vc),Or=Ir=null)}function vc(e){if(e.propertyName==="value"&&Bs(Or)){var t=[];hc(t,Or,e,fo(e)),Iu(kg,t)}}function Pg(e,t,s){e==="focusin"?(yc(),Ir=t,Or=s,Ir.attachEvent("onpropertychange",vc)):e==="focusout"&&yc()}function Cg(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Bs(Or)}function Eg(e,t){if(e==="click")return Bs(t)}function jg(e,t){if(e==="input"||e==="change")return Bs(t)}function Dg(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var kt=typeof Object.is=="function"?Object.is:Dg;function Ur(e,t){if(kt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var s=Object.keys(e),o=Object.keys(t);if(s.length!==o.length)return!1;for(o=0;o<s.length;o++){var l=s[o];if(!m.call(t,l)||!kt(e[l],t[l]))return!1}return!0}function wc(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function xc(e,t){var s=wc(e);e=0;for(var o;s;){if(s.nodeType===3){if(o=e+s.textContent.length,e<=t&&o>=t)return{node:s,offset:t-e};e=o}e:{for(;s;){if(s.nextSibling){s=s.nextSibling;break e}s=s.parentNode}s=void 0}s=wc(s)}}function Sc(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Sc(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function _c(){for(var e=window,t=bs();t instanceof e.HTMLIFrameElement;){try{var s=typeof t.contentWindow.location.href=="string"}catch{s=!1}if(s)e=t.contentWindow;else break;t=bs(e.document)}return t}function No(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Ag(e){var t=_c(),s=e.focusedElem,o=e.selectionRange;if(t!==s&&s&&s.ownerDocument&&Sc(s.ownerDocument.documentElement,s)){if(o!==null&&No(s)){if(t=o.start,e=o.end,e===void 0&&(e=t),"selectionStart"in s)s.selectionStart=t,s.selectionEnd=Math.min(e,s.value.length);else if(e=(t=s.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var l=s.textContent.length,u=Math.min(o.start,l);o=o.end===void 0?u:Math.min(o.end,l),!e.extend&&u>o&&(l=o,o=u,u=l),l=xc(s,u);var p=xc(s,o);l&&p&&(e.rangeCount!==1||e.anchorNode!==l.node||e.anchorOffset!==l.offset||e.focusNode!==p.node||e.focusOffset!==p.offset)&&(t=t.createRange(),t.setStart(l.node,l.offset),e.removeAllRanges(),u>o?(e.addRange(t),e.extend(p.node,p.offset)):(t.setEnd(p.node,p.offset),e.addRange(t)))}}for(t=[],e=s;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof s.focus=="function"&&s.focus(),s=0;s<t.length;s++)e=t[s],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Rg=h&&"documentMode"in document&&11>=document.documentMode,$n=null,Lo=null,zr=null,Mo=!1;function Tc(e,t,s){var o=s.window===s?s.document:s.nodeType===9?s:s.ownerDocument;Mo||$n==null||$n!==bs(o)||(o=$n,"selectionStart"in o&&No(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),zr&&Ur(zr,o)||(zr=o,o=$s(Lo,"onSelect"),0<o.length&&(t=new Po("onSelect","select",null,t,s),e.push({event:t,listeners:o}),t.target=$n)))}function qs(e,t){var s={};return s[e.toLowerCase()]=t.toLowerCase(),s["Webkit"+e]="webkit"+t,s["Moz"+e]="moz"+t,s}var Yn={animationend:qs("Animation","AnimationEnd"),animationiteration:qs("Animation","AnimationIteration"),animationstart:qs("Animation","AnimationStart"),transitionend:qs("Transition","TransitionEnd")},Vo={},kc={};h&&(kc=document.createElement("div").style,"AnimationEvent"in window||(delete Yn.animationend.animation,delete Yn.animationiteration.animation,delete Yn.animationstart.animation),"TransitionEvent"in window||delete Yn.transitionend.transition);function Ws(e){if(Vo[e])return Vo[e];if(!Yn[e])return e;var t=Yn[e],s;for(s in t)if(t.hasOwnProperty(s)&&s in kc)return Vo[e]=t[s];return e}var bc=Ws("animationend"),Pc=Ws("animationiteration"),Cc=Ws("animationstart"),Ec=Ws("transitionend"),jc=new Map,Dc="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function rn(e,t){jc.set(e,t),f(t,[e])}for(var Io=0;Io<Dc.length;Io++){var Oo=Dc[Io],Fg=Oo.toLowerCase(),Ng=Oo[0].toUpperCase()+Oo.slice(1);rn(Fg,"on"+Ng)}rn(bc,"onAnimationEnd"),rn(Pc,"onAnimationIteration"),rn(Cc,"onAnimationStart"),rn("dblclick","onDoubleClick"),rn("focusin","onFocus"),rn("focusout","onBlur"),rn(Ec,"onTransitionEnd"),d("onMouseEnter",["mouseout","mouseover"]),d("onMouseLeave",["mouseout","mouseover"]),d("onPointerEnter",["pointerout","pointerover"]),d("onPointerLeave",["pointerout","pointerover"]),f("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),f("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),f("onBeforeInput",["compositionend","keypress","textInput","paste"]),f("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),f("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),f("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Br="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Lg=new Set("cancel close invalid load scroll toggle".split(" ").concat(Br));function Ac(e,t,s){var o=e.type||"unknown-event";e.currentTarget=s,Fm(o,t,void 0,e),e.currentTarget=null}function Rc(e,t){t=(t&4)!==0;for(var s=0;s<e.length;s++){var o=e[s],l=o.event;o=o.listeners;e:{var u=void 0;if(t)for(var p=o.length-1;0<=p;p--){var w=o[p],x=w.instance,C=w.currentTarget;if(w=w.listener,x!==u&&l.isPropagationStopped())break e;Ac(l,w,C),u=x}else for(p=0;p<o.length;p++){if(w=o[p],x=w.instance,C=w.currentTarget,w=w.listener,x!==u&&l.isPropagationStopped())break e;Ac(l,w,C),u=x}}}if(Es)throw e=go,Es=!1,go=null,e}function ge(e,t){var s=t[Yo];s===void 0&&(s=t[Yo]=new Set);var o=e+"__bubble";s.has(o)||(Fc(t,e,2,!1),s.add(o))}function Uo(e,t,s){var o=0;t&&(o|=4),Fc(s,e,o,t)}var Hs="_reactListening"+Math.random().toString(36).slice(2);function qr(e){if(!e[Hs]){e[Hs]=!0,a.forEach(function(s){s!=="selectionchange"&&(Lg.has(s)||Uo(s,!1,e),Uo(s,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Hs]||(t[Hs]=!0,Uo("selectionchange",!1,t))}}function Fc(e,t,s,o){switch(nc(t)){case 1:var l=Km;break;case 4:l=Qm;break;default:l=To}s=l.bind(null,t,s,e),l=void 0,!mo||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),o?l!==void 0?e.addEventListener(t,s,{capture:!0,passive:l}):e.addEventListener(t,s,!0):l!==void 0?e.addEventListener(t,s,{passive:l}):e.addEventListener(t,s,!1)}function zo(e,t,s,o,l){var u=o;if((t&1)===0&&(t&2)===0&&o!==null)e:for(;;){if(o===null)return;var p=o.tag;if(p===3||p===4){var w=o.stateNode.containerInfo;if(w===l||w.nodeType===8&&w.parentNode===l)break;if(p===4)for(p=o.return;p!==null;){var x=p.tag;if((x===3||x===4)&&(x=p.stateNode.containerInfo,x===l||x.nodeType===8&&x.parentNode===l))return;p=p.return}for(;w!==null;){if(p=Tn(w),p===null)return;if(x=p.tag,x===5||x===6){o=u=p;continue e}w=w.parentNode}}o=o.return}Iu(function(){var C=u,R=fo(s),N=[];e:{var A=jc.get(e);if(A!==void 0){var q=Po,$=e;switch(e){case"keypress":if(Os(s)===0)break e;case"keydown":case"keyup":q=dg;break;case"focusin":$="focus",q=jo;break;case"focusout":$="blur",q=jo;break;case"beforeblur":case"afterblur":q=jo;break;case"click":if(s.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":q=ic;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":q=Jm;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":q=hg;break;case bc:case Pc:case Cc:q=ng;break;case Ec:q=gg;break;case"scroll":q=Xm;break;case"wheel":q=vg;break;case"copy":case"cut":case"paste":q=sg;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":q=ac}var K=(t&4)!==0,De=!K&&e==="scroll",b=K?A!==null?A+"Capture":null:A;K=[];for(var T=C,P;T!==null;){P=T;var V=P.stateNode;if(P.tag===5&&V!==null&&(P=V,b!==null&&(V=br(T,b),V!=null&&K.push(Wr(T,V,P)))),De)break;T=T.return}0<K.length&&(A=new q(A,$,null,s,R),N.push({event:A,listeners:K}))}}if((t&7)===0){e:{if(A=e==="mouseover"||e==="pointerover",q=e==="mouseout"||e==="pointerout",A&&s!==co&&($=s.relatedTarget||s.fromElement)&&(Tn($)||$[Bt]))break e;if((q||A)&&(A=R.window===R?R:(A=R.ownerDocument)?A.defaultView||A.parentWindow:window,q?($=s.relatedTarget||s.toElement,q=C,$=$?Tn($):null,$!==null&&(De=_n($),$!==De||$.tag!==5&&$.tag!==6)&&($=null)):(q=null,$=C),q!==$)){if(K=ic,V="onMouseLeave",b="onMouseEnter",T="mouse",(e==="pointerout"||e==="pointerover")&&(K=ac,V="onPointerLeave",b="onPointerEnter",T="pointer"),De=q==null?A:Qn(q),P=$==null?A:Qn($),A=new K(V,T+"leave",q,s,R),A.target=De,A.relatedTarget=P,V=null,Tn(R)===C&&(K=new K(b,T+"enter",$,s,R),K.target=P,K.relatedTarget=De,V=K),De=V,q&&$)t:{for(K=q,b=$,T=0,P=K;P;P=Gn(P))T++;for(P=0,V=b;V;V=Gn(V))P++;for(;0<T-P;)K=Gn(K),T--;for(;0<P-T;)b=Gn(b),P--;for(;T--;){if(K===b||b!==null&&K===b.alternate)break t;K=Gn(K),b=Gn(b)}K=null}else K=null;q!==null&&Nc(N,A,q,K,!1),$!==null&&De!==null&&Nc(N,De,$,K,!0)}}e:{if(A=C?Qn(C):window,q=A.nodeName&&A.nodeName.toLowerCase(),q==="select"||q==="input"&&A.type==="file")var Q=bg;else if(pc(A))if(mc)Q=jg;else{Q=Cg;var Z=Pg}else(q=A.nodeName)&&q.toLowerCase()==="input"&&(A.type==="checkbox"||A.type==="radio")&&(Q=Eg);if(Q&&(Q=Q(e,C))){hc(N,Q,s,R);break e}Z&&Z(e,A,C),e==="focusout"&&(Z=A._wrapperState)&&Z.controlled&&A.type==="number"&&io(A,"number",A.value)}switch(Z=C?Qn(C):window,e){case"focusin":(pc(Z)||Z.contentEditable==="true")&&($n=Z,Lo=C,zr=null);break;case"focusout":zr=Lo=$n=null;break;case"mousedown":Mo=!0;break;case"contextmenu":case"mouseup":case"dragend":Mo=!1,Tc(N,s,R);break;case"selectionchange":if(Rg)break;case"keydown":case"keyup":Tc(N,s,R)}var J;if(Ao)e:{switch(e){case"compositionstart":var te="onCompositionStart";break e;case"compositionend":te="onCompositionEnd";break e;case"compositionupdate":te="onCompositionUpdate";break e}te=void 0}else Hn?dc(e,s)&&(te="onCompositionEnd"):e==="keydown"&&s.keyCode===229&&(te="onCompositionStart");te&&(lc&&s.locale!=="ko"&&(Hn||te!=="onCompositionStart"?te==="onCompositionEnd"&&Hn&&(J=rc()):(nn=R,bo="value"in nn?nn.value:nn.textContent,Hn=!0)),Z=$s(C,te),0<Z.length&&(te=new oc(te,e,null,s,R),N.push({event:te,listeners:Z}),J?te.data=J:(J=fc(s),J!==null&&(te.data=J)))),(J=xg?Sg(e,s):_g(e,s))&&(C=$s(C,"onBeforeInput"),0<C.length&&(R=new oc("onBeforeInput","beforeinput",null,s,R),N.push({event:R,listeners:C}),R.data=J))}Rc(N,t)})}function Wr(e,t,s){return{instance:e,listener:t,currentTarget:s}}function $s(e,t){for(var s=t+"Capture",o=[];e!==null;){var l=e,u=l.stateNode;l.tag===5&&u!==null&&(l=u,u=br(e,s),u!=null&&o.unshift(Wr(e,u,l)),u=br(e,t),u!=null&&o.push(Wr(e,u,l))),e=e.return}return o}function Gn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Nc(e,t,s,o,l){for(var u=t._reactName,p=[];s!==null&&s!==o;){var w=s,x=w.alternate,C=w.stateNode;if(x!==null&&x===o)break;w.tag===5&&C!==null&&(w=C,l?(x=br(s,u),x!=null&&p.unshift(Wr(s,x,w))):l||(x=br(s,u),x!=null&&p.push(Wr(s,x,w)))),s=s.return}p.length!==0&&e.push({event:t,listeners:p})}var Mg=/\r\n?/g,Vg=/\u0000|\uFFFD/g;function Lc(e){return(typeof e=="string"?e:""+e).replace(Mg,`
`).replace(Vg,"")}function Ys(e,t,s){if(t=Lc(t),Lc(e)!==t&&s)throw Error(i(425))}function Gs(){}var Bo=null,qo=null;function Wo(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Ho=typeof setTimeout=="function"?setTimeout:void 0,Ig=typeof clearTimeout=="function"?clearTimeout:void 0,Mc=typeof Promise=="function"?Promise:void 0,Og=typeof queueMicrotask=="function"?queueMicrotask:typeof Mc<"u"?function(e){return Mc.resolve(null).then(e).catch(Ug)}:Ho;function Ug(e){setTimeout(function(){throw e})}function $o(e,t){var s=t,o=0;do{var l=s.nextSibling;if(e.removeChild(s),l&&l.nodeType===8)if(s=l.data,s==="/$"){if(o===0){e.removeChild(l),Nr(t);return}o--}else s!=="$"&&s!=="$?"&&s!=="$!"||o++;s=l}while(s);Nr(t)}function sn(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Vc(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var s=e.data;if(s==="$"||s==="$!"||s==="$?"){if(t===0)return e;t--}else s==="/$"&&t++}e=e.previousSibling}return null}var Kn=Math.random().toString(36).slice(2),Lt="__reactFiber$"+Kn,Hr="__reactProps$"+Kn,Bt="__reactContainer$"+Kn,Yo="__reactEvents$"+Kn,zg="__reactListeners$"+Kn,Bg="__reactHandles$"+Kn;function Tn(e){var t=e[Lt];if(t)return t;for(var s=e.parentNode;s;){if(t=s[Bt]||s[Lt]){if(s=t.alternate,t.child!==null||s!==null&&s.child!==null)for(e=Vc(e);e!==null;){if(s=e[Lt])return s;e=Vc(e)}return t}e=s,s=e.parentNode}return null}function $r(e){return e=e[Lt]||e[Bt],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Qn(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(i(33))}function Ks(e){return e[Hr]||null}var Go=[],Xn=-1;function on(e){return{current:e}}function ye(e){0>Xn||(e.current=Go[Xn],Go[Xn]=null,Xn--)}function he(e,t){Xn++,Go[Xn]=e.current,e.current=t}var an={},$e=on(an),tt=on(!1),kn=an;function Zn(e,t){var s=e.type.contextTypes;if(!s)return an;var o=e.stateNode;if(o&&o.__reactInternalMemoizedUnmaskedChildContext===t)return o.__reactInternalMemoizedMaskedChildContext;var l={},u;for(u in s)l[u]=t[u];return o&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=l),l}function nt(e){return e=e.childContextTypes,e!=null}function Qs(){ye(tt),ye($e)}function Ic(e,t,s){if($e.current!==an)throw Error(i(168));he($e,t),he(tt,s)}function Oc(e,t,s){var o=e.stateNode;if(t=t.childContextTypes,typeof o.getChildContext!="function")return s;o=o.getChildContext();for(var l in o)if(!(l in t))throw Error(i(108,pe(e)||"Unknown",l));return z({},s,o)}function Xs(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||an,kn=$e.current,he($e,e),he(tt,tt.current),!0}function Uc(e,t,s){var o=e.stateNode;if(!o)throw Error(i(169));s?(e=Oc(e,t,kn),o.__reactInternalMemoizedMergedChildContext=e,ye(tt),ye($e),he($e,e)):ye(tt),he(tt,s)}var qt=null,Zs=!1,Ko=!1;function zc(e){qt===null?qt=[e]:qt.push(e)}function qg(e){Zs=!0,zc(e)}function ln(){if(!Ko&&qt!==null){Ko=!0;var e=0,t=fe;try{var s=qt;for(fe=1;e<s.length;e++){var o=s[e];do o=o(!0);while(o!==null)}qt=null,Zs=!1}catch(l){throw qt!==null&&(qt=qt.slice(e+1)),qu(yo,ln),l}finally{fe=t,Ko=!1}}return null}var Jn=[],er=0,Js=null,ei=0,ht=[],mt=0,bn=null,Wt=1,Ht="";function Pn(e,t){Jn[er++]=ei,Jn[er++]=Js,Js=e,ei=t}function Bc(e,t,s){ht[mt++]=Wt,ht[mt++]=Ht,ht[mt++]=bn,bn=e;var o=Wt;e=Ht;var l=32-Tt(o)-1;o&=~(1<<l),s+=1;var u=32-Tt(t)+l;if(30<u){var p=l-l%5;u=(o&(1<<p)-1).toString(32),o>>=p,l-=p,Wt=1<<32-Tt(t)+l|s<<l|o,Ht=u+e}else Wt=1<<u|s<<l|o,Ht=e}function Qo(e){e.return!==null&&(Pn(e,1),Bc(e,1,0))}function Xo(e){for(;e===Js;)Js=Jn[--er],Jn[er]=null,ei=Jn[--er],Jn[er]=null;for(;e===bn;)bn=ht[--mt],ht[mt]=null,Ht=ht[--mt],ht[mt]=null,Wt=ht[--mt],ht[mt]=null}var dt=null,ft=null,xe=!1,bt=null;function qc(e,t){var s=wt(5,null,null,0);s.elementType="DELETED",s.stateNode=t,s.return=e,t=e.deletions,t===null?(e.deletions=[s],e.flags|=16):t.push(s)}function Wc(e,t){switch(e.tag){case 5:var s=e.type;return t=t.nodeType!==1||s.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,dt=e,ft=sn(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,dt=e,ft=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(s=bn!==null?{id:Wt,overflow:Ht}:null,e.memoizedState={dehydrated:t,treeContext:s,retryLane:1073741824},s=wt(18,null,null,0),s.stateNode=t,s.return=e,e.child=s,dt=e,ft=null,!0):!1;default:return!1}}function Zo(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Jo(e){if(xe){var t=ft;if(t){var s=t;if(!Wc(e,t)){if(Zo(e))throw Error(i(418));t=sn(s.nextSibling);var o=dt;t&&Wc(e,t)?qc(o,s):(e.flags=e.flags&-4097|2,xe=!1,dt=e)}}else{if(Zo(e))throw Error(i(418));e.flags=e.flags&-4097|2,xe=!1,dt=e}}}function Hc(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;dt=e}function ti(e){if(e!==dt)return!1;if(!xe)return Hc(e),xe=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Wo(e.type,e.memoizedProps)),t&&(t=ft)){if(Zo(e))throw $c(),Error(i(418));for(;t;)qc(e,t),t=sn(t.nextSibling)}if(Hc(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(i(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var s=e.data;if(s==="/$"){if(t===0){ft=sn(e.nextSibling);break e}t--}else s!=="$"&&s!=="$!"&&s!=="$?"||t++}e=e.nextSibling}ft=null}}else ft=dt?sn(e.stateNode.nextSibling):null;return!0}function $c(){for(var e=ft;e;)e=sn(e.nextSibling)}function tr(){ft=dt=null,xe=!1}function ea(e){bt===null?bt=[e]:bt.push(e)}var Wg=B.ReactCurrentBatchConfig;function Yr(e,t,s){if(e=s.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(s._owner){if(s=s._owner,s){if(s.tag!==1)throw Error(i(309));var o=s.stateNode}if(!o)throw Error(i(147,e));var l=o,u=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===u?t.ref:(t=function(p){var w=l.refs;p===null?delete w[u]:w[u]=p},t._stringRef=u,t)}if(typeof e!="string")throw Error(i(284));if(!s._owner)throw Error(i(290,e))}return e}function ni(e,t){throw e=Object.prototype.toString.call(t),Error(i(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Yc(e){var t=e._init;return t(e._payload)}function Gc(e){function t(b,T){if(e){var P=b.deletions;P===null?(b.deletions=[T],b.flags|=16):P.push(T)}}function s(b,T){if(!e)return null;for(;T!==null;)t(b,T),T=T.sibling;return null}function o(b,T){for(b=new Map;T!==null;)T.key!==null?b.set(T.key,T):b.set(T.index,T),T=T.sibling;return b}function l(b,T){return b=gn(b,T),b.index=0,b.sibling=null,b}function u(b,T,P){return b.index=P,e?(P=b.alternate,P!==null?(P=P.index,P<T?(b.flags|=2,T):P):(b.flags|=2,T)):(b.flags|=1048576,T)}function p(b){return e&&b.alternate===null&&(b.flags|=2),b}function w(b,T,P,V){return T===null||T.tag!==6?(T=Ha(P,b.mode,V),T.return=b,T):(T=l(T,P),T.return=b,T)}function x(b,T,P,V){var Q=P.type;return Q===oe?R(b,T,P.props.children,V,P.key):T!==null&&(T.elementType===Q||typeof Q=="object"&&Q!==null&&Q.$$typeof===Ue&&Yc(Q)===T.type)?(V=l(T,P.props),V.ref=Yr(b,T,P),V.return=b,V):(V=Pi(P.type,P.key,P.props,null,b.mode,V),V.ref=Yr(b,T,P),V.return=b,V)}function C(b,T,P,V){return T===null||T.tag!==4||T.stateNode.containerInfo!==P.containerInfo||T.stateNode.implementation!==P.implementation?(T=$a(P,b.mode,V),T.return=b,T):(T=l(T,P.children||[]),T.return=b,T)}function R(b,T,P,V,Q){return T===null||T.tag!==7?(T=Nn(P,b.mode,V,Q),T.return=b,T):(T=l(T,P),T.return=b,T)}function N(b,T,P){if(typeof T=="string"&&T!==""||typeof T=="number")return T=Ha(""+T,b.mode,P),T.return=b,T;if(typeof T=="object"&&T!==null){switch(T.$$typeof){case H:return P=Pi(T.type,T.key,T.props,null,b.mode,P),P.ref=Yr(b,null,T),P.return=b,P;case ne:return T=$a(T,b.mode,P),T.return=b,T;case Ue:var V=T._init;return N(b,V(T._payload),P)}if(_r(T)||G(T))return T=Nn(T,b.mode,P,null),T.return=b,T;ni(b,T)}return null}function A(b,T,P,V){var Q=T!==null?T.key:null;if(typeof P=="string"&&P!==""||typeof P=="number")return Q!==null?null:w(b,T,""+P,V);if(typeof P=="object"&&P!==null){switch(P.$$typeof){case H:return P.key===Q?x(b,T,P,V):null;case ne:return P.key===Q?C(b,T,P,V):null;case Ue:return Q=P._init,A(b,T,Q(P._payload),V)}if(_r(P)||G(P))return Q!==null?null:R(b,T,P,V,null);ni(b,P)}return null}function q(b,T,P,V,Q){if(typeof V=="string"&&V!==""||typeof V=="number")return b=b.get(P)||null,w(T,b,""+V,Q);if(typeof V=="object"&&V!==null){switch(V.$$typeof){case H:return b=b.get(V.key===null?P:V.key)||null,x(T,b,V,Q);case ne:return b=b.get(V.key===null?P:V.key)||null,C(T,b,V,Q);case Ue:var Z=V._init;return q(b,T,P,Z(V._payload),Q)}if(_r(V)||G(V))return b=b.get(P)||null,R(T,b,V,Q,null);ni(T,V)}return null}function $(b,T,P,V){for(var Q=null,Z=null,J=T,te=T=0,Oe=null;J!==null&&te<P.length;te++){J.index>te?(Oe=J,J=null):Oe=J.sibling;var ce=A(b,J,P[te],V);if(ce===null){J===null&&(J=Oe);break}e&&J&&ce.alternate===null&&t(b,J),T=u(ce,T,te),Z===null?Q=ce:Z.sibling=ce,Z=ce,J=Oe}if(te===P.length)return s(b,J),xe&&Pn(b,te),Q;if(J===null){for(;te<P.length;te++)J=N(b,P[te],V),J!==null&&(T=u(J,T,te),Z===null?Q=J:Z.sibling=J,Z=J);return xe&&Pn(b,te),Q}for(J=o(b,J);te<P.length;te++)Oe=q(J,b,te,P[te],V),Oe!==null&&(e&&Oe.alternate!==null&&J.delete(Oe.key===null?te:Oe.key),T=u(Oe,T,te),Z===null?Q=Oe:Z.sibling=Oe,Z=Oe);return e&&J.forEach(function(yn){return t(b,yn)}),xe&&Pn(b,te),Q}function K(b,T,P,V){var Q=G(P);if(typeof Q!="function")throw Error(i(150));if(P=Q.call(P),P==null)throw Error(i(151));for(var Z=Q=null,J=T,te=T=0,Oe=null,ce=P.next();J!==null&&!ce.done;te++,ce=P.next()){J.index>te?(Oe=J,J=null):Oe=J.sibling;var yn=A(b,J,ce.value,V);if(yn===null){J===null&&(J=Oe);break}e&&J&&yn.alternate===null&&t(b,J),T=u(yn,T,te),Z===null?Q=yn:Z.sibling=yn,Z=yn,J=Oe}if(ce.done)return s(b,J),xe&&Pn(b,te),Q;if(J===null){for(;!ce.done;te++,ce=P.next())ce=N(b,ce.value,V),ce!==null&&(T=u(ce,T,te),Z===null?Q=ce:Z.sibling=ce,Z=ce);return xe&&Pn(b,te),Q}for(J=o(b,J);!ce.done;te++,ce=P.next())ce=q(J,b,te,ce.value,V),ce!==null&&(e&&ce.alternate!==null&&J.delete(ce.key===null?te:ce.key),T=u(ce,T,te),Z===null?Q=ce:Z.sibling=ce,Z=ce);return e&&J.forEach(function(Ty){return t(b,Ty)}),xe&&Pn(b,te),Q}function De(b,T,P,V){if(typeof P=="object"&&P!==null&&P.type===oe&&P.key===null&&(P=P.props.children),typeof P=="object"&&P!==null){switch(P.$$typeof){case H:e:{for(var Q=P.key,Z=T;Z!==null;){if(Z.key===Q){if(Q=P.type,Q===oe){if(Z.tag===7){s(b,Z.sibling),T=l(Z,P.props.children),T.return=b,b=T;break e}}else if(Z.elementType===Q||typeof Q=="object"&&Q!==null&&Q.$$typeof===Ue&&Yc(Q)===Z.type){s(b,Z.sibling),T=l(Z,P.props),T.ref=Yr(b,Z,P),T.return=b,b=T;break e}s(b,Z);break}else t(b,Z);Z=Z.sibling}P.type===oe?(T=Nn(P.props.children,b.mode,V,P.key),T.return=b,b=T):(V=Pi(P.type,P.key,P.props,null,b.mode,V),V.ref=Yr(b,T,P),V.return=b,b=V)}return p(b);case ne:e:{for(Z=P.key;T!==null;){if(T.key===Z)if(T.tag===4&&T.stateNode.containerInfo===P.containerInfo&&T.stateNode.implementation===P.implementation){s(b,T.sibling),T=l(T,P.children||[]),T.return=b,b=T;break e}else{s(b,T);break}else t(b,T);T=T.sibling}T=$a(P,b.mode,V),T.return=b,b=T}return p(b);case Ue:return Z=P._init,De(b,T,Z(P._payload),V)}if(_r(P))return $(b,T,P,V);if(G(P))return K(b,T,P,V);ni(b,P)}return typeof P=="string"&&P!==""||typeof P=="number"?(P=""+P,T!==null&&T.tag===6?(s(b,T.sibling),T=l(T,P),T.return=b,b=T):(s(b,T),T=Ha(P,b.mode,V),T.return=b,b=T),p(b)):s(b,T)}return De}var nr=Gc(!0),Kc=Gc(!1),ri=on(null),si=null,rr=null,ta=null;function na(){ta=rr=si=null}function ra(e){var t=ri.current;ye(ri),e._currentValue=t}function sa(e,t,s){for(;e!==null;){var o=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,o!==null&&(o.childLanes|=t)):o!==null&&(o.childLanes&t)!==t&&(o.childLanes|=t),e===s)break;e=e.return}}function sr(e,t){si=e,ta=rr=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(rt=!0),e.firstContext=null)}function gt(e){var t=e._currentValue;if(ta!==e)if(e={context:e,memoizedValue:t,next:null},rr===null){if(si===null)throw Error(i(308));rr=e,si.dependencies={lanes:0,firstContext:e}}else rr=rr.next=e;return t}var Cn=null;function ia(e){Cn===null?Cn=[e]:Cn.push(e)}function Qc(e,t,s,o){var l=t.interleaved;return l===null?(s.next=s,ia(t)):(s.next=l.next,l.next=s),t.interleaved=s,$t(e,o)}function $t(e,t){e.lanes|=t;var s=e.alternate;for(s!==null&&(s.lanes|=t),s=e,e=e.return;e!==null;)e.childLanes|=t,s=e.alternate,s!==null&&(s.childLanes|=t),s=e,e=e.return;return s.tag===3?s.stateNode:null}var un=!1;function oa(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Xc(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Yt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function cn(e,t,s){var o=e.updateQueue;if(o===null)return null;if(o=o.shared,(ae&2)!==0){var l=o.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),o.pending=t,$t(e,s)}return l=o.interleaved,l===null?(t.next=t,ia(o)):(t.next=l.next,l.next=t),o.interleaved=t,$t(e,s)}function ii(e,t,s){if(t=t.updateQueue,t!==null&&(t=t.shared,(s&4194240)!==0)){var o=t.lanes;o&=e.pendingLanes,s|=o,t.lanes=s,xo(e,s)}}function Zc(e,t){var s=e.updateQueue,o=e.alternate;if(o!==null&&(o=o.updateQueue,s===o)){var l=null,u=null;if(s=s.firstBaseUpdate,s!==null){do{var p={eventTime:s.eventTime,lane:s.lane,tag:s.tag,payload:s.payload,callback:s.callback,next:null};u===null?l=u=p:u=u.next=p,s=s.next}while(s!==null);u===null?l=u=t:u=u.next=t}else l=u=t;s={baseState:o.baseState,firstBaseUpdate:l,lastBaseUpdate:u,shared:o.shared,effects:o.effects},e.updateQueue=s;return}e=s.lastBaseUpdate,e===null?s.firstBaseUpdate=t:e.next=t,s.lastBaseUpdate=t}function oi(e,t,s,o){var l=e.updateQueue;un=!1;var u=l.firstBaseUpdate,p=l.lastBaseUpdate,w=l.shared.pending;if(w!==null){l.shared.pending=null;var x=w,C=x.next;x.next=null,p===null?u=C:p.next=C,p=x;var R=e.alternate;R!==null&&(R=R.updateQueue,w=R.lastBaseUpdate,w!==p&&(w===null?R.firstBaseUpdate=C:w.next=C,R.lastBaseUpdate=x))}if(u!==null){var N=l.baseState;p=0,R=C=x=null,w=u;do{var A=w.lane,q=w.eventTime;if((o&A)===A){R!==null&&(R=R.next={eventTime:q,lane:0,tag:w.tag,payload:w.payload,callback:w.callback,next:null});e:{var $=e,K=w;switch(A=t,q=s,K.tag){case 1:if($=K.payload,typeof $=="function"){N=$.call(q,N,A);break e}N=$;break e;case 3:$.flags=$.flags&-65537|128;case 0:if($=K.payload,A=typeof $=="function"?$.call(q,N,A):$,A==null)break e;N=z({},N,A);break e;case 2:un=!0}}w.callback!==null&&w.lane!==0&&(e.flags|=64,A=l.effects,A===null?l.effects=[w]:A.push(w))}else q={eventTime:q,lane:A,tag:w.tag,payload:w.payload,callback:w.callback,next:null},R===null?(C=R=q,x=N):R=R.next=q,p|=A;if(w=w.next,w===null){if(w=l.shared.pending,w===null)break;A=w,w=A.next,A.next=null,l.lastBaseUpdate=A,l.shared.pending=null}}while(!0);if(R===null&&(x=N),l.baseState=x,l.firstBaseUpdate=C,l.lastBaseUpdate=R,t=l.shared.interleaved,t!==null){l=t;do p|=l.lane,l=l.next;while(l!==t)}else u===null&&(l.shared.lanes=0);Dn|=p,e.lanes=p,e.memoizedState=N}}function Jc(e,t,s){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var o=e[t],l=o.callback;if(l!==null){if(o.callback=null,o=s,typeof l!="function")throw Error(i(191,l));l.call(o)}}}var Gr={},Mt=on(Gr),Kr=on(Gr),Qr=on(Gr);function En(e){if(e===Gr)throw Error(i(174));return e}function aa(e,t){switch(he(Qr,t),he(Kr,e),he(Mt,Gr),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:ao(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=ao(t,e)}ye(Mt),he(Mt,t)}function ir(){ye(Mt),ye(Kr),ye(Qr)}function ed(e){En(Qr.current);var t=En(Mt.current),s=ao(t,e.type);t!==s&&(he(Kr,e),he(Mt,s))}function la(e){Kr.current===e&&(ye(Mt),ye(Kr))}var Te=on(0);function ai(e){for(var t=e;t!==null;){if(t.tag===13){var s=t.memoizedState;if(s!==null&&(s=s.dehydrated,s===null||s.data==="$?"||s.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var ua=[];function ca(){for(var e=0;e<ua.length;e++)ua[e]._workInProgressVersionPrimary=null;ua.length=0}var li=B.ReactCurrentDispatcher,da=B.ReactCurrentBatchConfig,jn=0,ke=null,Fe=null,Ve=null,ui=!1,Xr=!1,Zr=0,Hg=0;function Ye(){throw Error(i(321))}function fa(e,t){if(t===null)return!1;for(var s=0;s<t.length&&s<e.length;s++)if(!kt(e[s],t[s]))return!1;return!0}function pa(e,t,s,o,l,u){if(jn=u,ke=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,li.current=e===null||e.memoizedState===null?Kg:Qg,e=s(o,l),Xr){u=0;do{if(Xr=!1,Zr=0,25<=u)throw Error(i(301));u+=1,Ve=Fe=null,t.updateQueue=null,li.current=Xg,e=s(o,l)}while(Xr)}if(li.current=fi,t=Fe!==null&&Fe.next!==null,jn=0,Ve=Fe=ke=null,ui=!1,t)throw Error(i(300));return e}function ha(){var e=Zr!==0;return Zr=0,e}function Vt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ve===null?ke.memoizedState=Ve=e:Ve=Ve.next=e,Ve}function yt(){if(Fe===null){var e=ke.alternate;e=e!==null?e.memoizedState:null}else e=Fe.next;var t=Ve===null?ke.memoizedState:Ve.next;if(t!==null)Ve=t,Fe=e;else{if(e===null)throw Error(i(310));Fe=e,e={memoizedState:Fe.memoizedState,baseState:Fe.baseState,baseQueue:Fe.baseQueue,queue:Fe.queue,next:null},Ve===null?ke.memoizedState=Ve=e:Ve=Ve.next=e}return Ve}function Jr(e,t){return typeof t=="function"?t(e):t}function ma(e){var t=yt(),s=t.queue;if(s===null)throw Error(i(311));s.lastRenderedReducer=e;var o=Fe,l=o.baseQueue,u=s.pending;if(u!==null){if(l!==null){var p=l.next;l.next=u.next,u.next=p}o.baseQueue=l=u,s.pending=null}if(l!==null){u=l.next,o=o.baseState;var w=p=null,x=null,C=u;do{var R=C.lane;if((jn&R)===R)x!==null&&(x=x.next={lane:0,action:C.action,hasEagerState:C.hasEagerState,eagerState:C.eagerState,next:null}),o=C.hasEagerState?C.eagerState:e(o,C.action);else{var N={lane:R,action:C.action,hasEagerState:C.hasEagerState,eagerState:C.eagerState,next:null};x===null?(w=x=N,p=o):x=x.next=N,ke.lanes|=R,Dn|=R}C=C.next}while(C!==null&&C!==u);x===null?p=o:x.next=w,kt(o,t.memoizedState)||(rt=!0),t.memoizedState=o,t.baseState=p,t.baseQueue=x,s.lastRenderedState=o}if(e=s.interleaved,e!==null){l=e;do u=l.lane,ke.lanes|=u,Dn|=u,l=l.next;while(l!==e)}else l===null&&(s.lanes=0);return[t.memoizedState,s.dispatch]}function ga(e){var t=yt(),s=t.queue;if(s===null)throw Error(i(311));s.lastRenderedReducer=e;var o=s.dispatch,l=s.pending,u=t.memoizedState;if(l!==null){s.pending=null;var p=l=l.next;do u=e(u,p.action),p=p.next;while(p!==l);kt(u,t.memoizedState)||(rt=!0),t.memoizedState=u,t.baseQueue===null&&(t.baseState=u),s.lastRenderedState=u}return[u,o]}function td(){}function nd(e,t){var s=ke,o=yt(),l=t(),u=!kt(o.memoizedState,l);if(u&&(o.memoizedState=l,rt=!0),o=o.queue,ya(id.bind(null,s,o,e),[e]),o.getSnapshot!==t||u||Ve!==null&&Ve.memoizedState.tag&1){if(s.flags|=2048,es(9,sd.bind(null,s,o,l,t),void 0,null),Ie===null)throw Error(i(349));(jn&30)!==0||rd(s,t,l)}return l}function rd(e,t,s){e.flags|=16384,e={getSnapshot:t,value:s},t=ke.updateQueue,t===null?(t={lastEffect:null,stores:null},ke.updateQueue=t,t.stores=[e]):(s=t.stores,s===null?t.stores=[e]:s.push(e))}function sd(e,t,s,o){t.value=s,t.getSnapshot=o,od(t)&&ad(e)}function id(e,t,s){return s(function(){od(t)&&ad(e)})}function od(e){var t=e.getSnapshot;e=e.value;try{var s=t();return!kt(e,s)}catch{return!0}}function ad(e){var t=$t(e,1);t!==null&&jt(t,e,1,-1)}function ld(e){var t=Vt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Jr,lastRenderedState:e},t.queue=e,e=e.dispatch=Gg.bind(null,ke,e),[t.memoizedState,e]}function es(e,t,s,o){return e={tag:e,create:t,destroy:s,deps:o,next:null},t=ke.updateQueue,t===null?(t={lastEffect:null,stores:null},ke.updateQueue=t,t.lastEffect=e.next=e):(s=t.lastEffect,s===null?t.lastEffect=e.next=e:(o=s.next,s.next=e,e.next=o,t.lastEffect=e)),e}function ud(){return yt().memoizedState}function ci(e,t,s,o){var l=Vt();ke.flags|=e,l.memoizedState=es(1|t,s,void 0,o===void 0?null:o)}function di(e,t,s,o){var l=yt();o=o===void 0?null:o;var u=void 0;if(Fe!==null){var p=Fe.memoizedState;if(u=p.destroy,o!==null&&fa(o,p.deps)){l.memoizedState=es(t,s,u,o);return}}ke.flags|=e,l.memoizedState=es(1|t,s,u,o)}function cd(e,t){return ci(8390656,8,e,t)}function ya(e,t){return di(2048,8,e,t)}function dd(e,t){return di(4,2,e,t)}function fd(e,t){return di(4,4,e,t)}function pd(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function hd(e,t,s){return s=s!=null?s.concat([e]):null,di(4,4,pd.bind(null,t,e),s)}function va(){}function md(e,t){var s=yt();t=t===void 0?null:t;var o=s.memoizedState;return o!==null&&t!==null&&fa(t,o[1])?o[0]:(s.memoizedState=[e,t],e)}function gd(e,t){var s=yt();t=t===void 0?null:t;var o=s.memoizedState;return o!==null&&t!==null&&fa(t,o[1])?o[0]:(e=e(),s.memoizedState=[e,t],e)}function yd(e,t,s){return(jn&21)===0?(e.baseState&&(e.baseState=!1,rt=!0),e.memoizedState=s):(kt(s,t)||(s=Yu(),ke.lanes|=s,Dn|=s,e.baseState=!0),t)}function $g(e,t){var s=fe;fe=s!==0&&4>s?s:4,e(!0);var o=da.transition;da.transition={};try{e(!1),t()}finally{fe=s,da.transition=o}}function vd(){return yt().memoizedState}function Yg(e,t,s){var o=hn(e);if(s={lane:o,action:s,hasEagerState:!1,eagerState:null,next:null},wd(e))xd(t,s);else if(s=Qc(e,t,s,o),s!==null){var l=Ze();jt(s,e,o,l),Sd(s,t,o)}}function Gg(e,t,s){var o=hn(e),l={lane:o,action:s,hasEagerState:!1,eagerState:null,next:null};if(wd(e))xd(t,l);else{var u=e.alternate;if(e.lanes===0&&(u===null||u.lanes===0)&&(u=t.lastRenderedReducer,u!==null))try{var p=t.lastRenderedState,w=u(p,s);if(l.hasEagerState=!0,l.eagerState=w,kt(w,p)){var x=t.interleaved;x===null?(l.next=l,ia(t)):(l.next=x.next,x.next=l),t.interleaved=l;return}}catch{}finally{}s=Qc(e,t,l,o),s!==null&&(l=Ze(),jt(s,e,o,l),Sd(s,t,o))}}function wd(e){var t=e.alternate;return e===ke||t!==null&&t===ke}function xd(e,t){Xr=ui=!0;var s=e.pending;s===null?t.next=t:(t.next=s.next,s.next=t),e.pending=t}function Sd(e,t,s){if((s&4194240)!==0){var o=t.lanes;o&=e.pendingLanes,s|=o,t.lanes=s,xo(e,s)}}var fi={readContext:gt,useCallback:Ye,useContext:Ye,useEffect:Ye,useImperativeHandle:Ye,useInsertionEffect:Ye,useLayoutEffect:Ye,useMemo:Ye,useReducer:Ye,useRef:Ye,useState:Ye,useDebugValue:Ye,useDeferredValue:Ye,useTransition:Ye,useMutableSource:Ye,useSyncExternalStore:Ye,useId:Ye,unstable_isNewReconciler:!1},Kg={readContext:gt,useCallback:function(e,t){return Vt().memoizedState=[e,t===void 0?null:t],e},useContext:gt,useEffect:cd,useImperativeHandle:function(e,t,s){return s=s!=null?s.concat([e]):null,ci(4194308,4,pd.bind(null,t,e),s)},useLayoutEffect:function(e,t){return ci(4194308,4,e,t)},useInsertionEffect:function(e,t){return ci(4,2,e,t)},useMemo:function(e,t){var s=Vt();return t=t===void 0?null:t,e=e(),s.memoizedState=[e,t],e},useReducer:function(e,t,s){var o=Vt();return t=s!==void 0?s(t):t,o.memoizedState=o.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},o.queue=e,e=e.dispatch=Yg.bind(null,ke,e),[o.memoizedState,e]},useRef:function(e){var t=Vt();return e={current:e},t.memoizedState=e},useState:ld,useDebugValue:va,useDeferredValue:function(e){return Vt().memoizedState=e},useTransition:function(){var e=ld(!1),t=e[0];return e=$g.bind(null,e[1]),Vt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,s){var o=ke,l=Vt();if(xe){if(s===void 0)throw Error(i(407));s=s()}else{if(s=t(),Ie===null)throw Error(i(349));(jn&30)!==0||rd(o,t,s)}l.memoizedState=s;var u={value:s,getSnapshot:t};return l.queue=u,cd(id.bind(null,o,u,e),[e]),o.flags|=2048,es(9,sd.bind(null,o,u,s,t),void 0,null),s},useId:function(){var e=Vt(),t=Ie.identifierPrefix;if(xe){var s=Ht,o=Wt;s=(o&~(1<<32-Tt(o)-1)).toString(32)+s,t=":"+t+"R"+s,s=Zr++,0<s&&(t+="H"+s.toString(32)),t+=":"}else s=Hg++,t=":"+t+"r"+s.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Qg={readContext:gt,useCallback:md,useContext:gt,useEffect:ya,useImperativeHandle:hd,useInsertionEffect:dd,useLayoutEffect:fd,useMemo:gd,useReducer:ma,useRef:ud,useState:function(){return ma(Jr)},useDebugValue:va,useDeferredValue:function(e){var t=yt();return yd(t,Fe.memoizedState,e)},useTransition:function(){var e=ma(Jr)[0],t=yt().memoizedState;return[e,t]},useMutableSource:td,useSyncExternalStore:nd,useId:vd,unstable_isNewReconciler:!1},Xg={readContext:gt,useCallback:md,useContext:gt,useEffect:ya,useImperativeHandle:hd,useInsertionEffect:dd,useLayoutEffect:fd,useMemo:gd,useReducer:ga,useRef:ud,useState:function(){return ga(Jr)},useDebugValue:va,useDeferredValue:function(e){var t=yt();return Fe===null?t.memoizedState=e:yd(t,Fe.memoizedState,e)},useTransition:function(){var e=ga(Jr)[0],t=yt().memoizedState;return[e,t]},useMutableSource:td,useSyncExternalStore:nd,useId:vd,unstable_isNewReconciler:!1};function Pt(e,t){if(e&&e.defaultProps){t=z({},t),e=e.defaultProps;for(var s in e)t[s]===void 0&&(t[s]=e[s]);return t}return t}function wa(e,t,s,o){t=e.memoizedState,s=s(o,t),s=s==null?t:z({},t,s),e.memoizedState=s,e.lanes===0&&(e.updateQueue.baseState=s)}var pi={isMounted:function(e){return(e=e._reactInternals)?_n(e)===e:!1},enqueueSetState:function(e,t,s){e=e._reactInternals;var o=Ze(),l=hn(e),u=Yt(o,l);u.payload=t,s!=null&&(u.callback=s),t=cn(e,u,l),t!==null&&(jt(t,e,l,o),ii(t,e,l))},enqueueReplaceState:function(e,t,s){e=e._reactInternals;var o=Ze(),l=hn(e),u=Yt(o,l);u.tag=1,u.payload=t,s!=null&&(u.callback=s),t=cn(e,u,l),t!==null&&(jt(t,e,l,o),ii(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var s=Ze(),o=hn(e),l=Yt(s,o);l.tag=2,t!=null&&(l.callback=t),t=cn(e,l,o),t!==null&&(jt(t,e,o,s),ii(t,e,o))}};function _d(e,t,s,o,l,u,p){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(o,u,p):t.prototype&&t.prototype.isPureReactComponent?!Ur(s,o)||!Ur(l,u):!0}function Td(e,t,s){var o=!1,l=an,u=t.contextType;return typeof u=="object"&&u!==null?u=gt(u):(l=nt(t)?kn:$e.current,o=t.contextTypes,u=(o=o!=null)?Zn(e,l):an),t=new t(s,u),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=pi,e.stateNode=t,t._reactInternals=e,o&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=l,e.__reactInternalMemoizedMaskedChildContext=u),t}function kd(e,t,s,o){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(s,o),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(s,o),t.state!==e&&pi.enqueueReplaceState(t,t.state,null)}function xa(e,t,s,o){var l=e.stateNode;l.props=s,l.state=e.memoizedState,l.refs={},oa(e);var u=t.contextType;typeof u=="object"&&u!==null?l.context=gt(u):(u=nt(t)?kn:$e.current,l.context=Zn(e,u)),l.state=e.memoizedState,u=t.getDerivedStateFromProps,typeof u=="function"&&(wa(e,t,u,s),l.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(t=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),t!==l.state&&pi.enqueueReplaceState(l,l.state,null),oi(e,s,l,o),l.state=e.memoizedState),typeof l.componentDidMount=="function"&&(e.flags|=4194308)}function or(e,t){try{var s="",o=t;do s+=le(o),o=o.return;while(o);var l=s}catch(u){l=`
Error generating stack: `+u.message+`
`+u.stack}return{value:e,source:t,stack:l,digest:null}}function Sa(e,t,s){return{value:e,source:null,stack:s??null,digest:t??null}}function _a(e,t){try{console.error(t.value)}catch(s){setTimeout(function(){throw s})}}var Zg=typeof WeakMap=="function"?WeakMap:Map;function bd(e,t,s){s=Yt(-1,s),s.tag=3,s.payload={element:null};var o=t.value;return s.callback=function(){xi||(xi=!0,Va=o),_a(e,t)},s}function Pd(e,t,s){s=Yt(-1,s),s.tag=3;var o=e.type.getDerivedStateFromError;if(typeof o=="function"){var l=t.value;s.payload=function(){return o(l)},s.callback=function(){_a(e,t)}}var u=e.stateNode;return u!==null&&typeof u.componentDidCatch=="function"&&(s.callback=function(){_a(e,t),typeof o!="function"&&(fn===null?fn=new Set([this]):fn.add(this));var p=t.stack;this.componentDidCatch(t.value,{componentStack:p!==null?p:""})}),s}function Cd(e,t,s){var o=e.pingCache;if(o===null){o=e.pingCache=new Zg;var l=new Set;o.set(t,l)}else l=o.get(t),l===void 0&&(l=new Set,o.set(t,l));l.has(s)||(l.add(s),e=fy.bind(null,e,t,s),t.then(e,e))}function Ed(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function jd(e,t,s,o,l){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,s.flags|=131072,s.flags&=-52805,s.tag===1&&(s.alternate===null?s.tag=17:(t=Yt(-1,1),t.tag=2,cn(s,t,1))),s.lanes|=1),e):(e.flags|=65536,e.lanes=l,e)}var Jg=B.ReactCurrentOwner,rt=!1;function Xe(e,t,s,o){t.child=e===null?Kc(t,null,s,o):nr(t,e.child,s,o)}function Dd(e,t,s,o,l){s=s.render;var u=t.ref;return sr(t,l),o=pa(e,t,s,o,u,l),s=ha(),e!==null&&!rt?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,Gt(e,t,l)):(xe&&s&&Qo(t),t.flags|=1,Xe(e,t,o,l),t.child)}function Ad(e,t,s,o,l){if(e===null){var u=s.type;return typeof u=="function"&&!Wa(u)&&u.defaultProps===void 0&&s.compare===null&&s.defaultProps===void 0?(t.tag=15,t.type=u,Rd(e,t,u,o,l)):(e=Pi(s.type,null,o,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(u=e.child,(e.lanes&l)===0){var p=u.memoizedProps;if(s=s.compare,s=s!==null?s:Ur,s(p,o)&&e.ref===t.ref)return Gt(e,t,l)}return t.flags|=1,e=gn(u,o),e.ref=t.ref,e.return=t,t.child=e}function Rd(e,t,s,o,l){if(e!==null){var u=e.memoizedProps;if(Ur(u,o)&&e.ref===t.ref)if(rt=!1,t.pendingProps=o=u,(e.lanes&l)!==0)(e.flags&131072)!==0&&(rt=!0);else return t.lanes=e.lanes,Gt(e,t,l)}return Ta(e,t,s,o,l)}function Fd(e,t,s){var o=t.pendingProps,l=o.children,u=e!==null?e.memoizedState:null;if(o.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},he(lr,pt),pt|=s;else{if((s&1073741824)===0)return e=u!==null?u.baseLanes|s:s,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,he(lr,pt),pt|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},o=u!==null?u.baseLanes:s,he(lr,pt),pt|=o}else u!==null?(o=u.baseLanes|s,t.memoizedState=null):o=s,he(lr,pt),pt|=o;return Xe(e,t,l,s),t.child}function Nd(e,t){var s=t.ref;(e===null&&s!==null||e!==null&&e.ref!==s)&&(t.flags|=512,t.flags|=2097152)}function Ta(e,t,s,o,l){var u=nt(s)?kn:$e.current;return u=Zn(t,u),sr(t,l),s=pa(e,t,s,o,u,l),o=ha(),e!==null&&!rt?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,Gt(e,t,l)):(xe&&o&&Qo(t),t.flags|=1,Xe(e,t,s,l),t.child)}function Ld(e,t,s,o,l){if(nt(s)){var u=!0;Xs(t)}else u=!1;if(sr(t,l),t.stateNode===null)mi(e,t),Td(t,s,o),xa(t,s,o,l),o=!0;else if(e===null){var p=t.stateNode,w=t.memoizedProps;p.props=w;var x=p.context,C=s.contextType;typeof C=="object"&&C!==null?C=gt(C):(C=nt(s)?kn:$e.current,C=Zn(t,C));var R=s.getDerivedStateFromProps,N=typeof R=="function"||typeof p.getSnapshotBeforeUpdate=="function";N||typeof p.UNSAFE_componentWillReceiveProps!="function"&&typeof p.componentWillReceiveProps!="function"||(w!==o||x!==C)&&kd(t,p,o,C),un=!1;var A=t.memoizedState;p.state=A,oi(t,o,p,l),x=t.memoizedState,w!==o||A!==x||tt.current||un?(typeof R=="function"&&(wa(t,s,R,o),x=t.memoizedState),(w=un||_d(t,s,w,o,A,x,C))?(N||typeof p.UNSAFE_componentWillMount!="function"&&typeof p.componentWillMount!="function"||(typeof p.componentWillMount=="function"&&p.componentWillMount(),typeof p.UNSAFE_componentWillMount=="function"&&p.UNSAFE_componentWillMount()),typeof p.componentDidMount=="function"&&(t.flags|=4194308)):(typeof p.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=o,t.memoizedState=x),p.props=o,p.state=x,p.context=C,o=w):(typeof p.componentDidMount=="function"&&(t.flags|=4194308),o=!1)}else{p=t.stateNode,Xc(e,t),w=t.memoizedProps,C=t.type===t.elementType?w:Pt(t.type,w),p.props=C,N=t.pendingProps,A=p.context,x=s.contextType,typeof x=="object"&&x!==null?x=gt(x):(x=nt(s)?kn:$e.current,x=Zn(t,x));var q=s.getDerivedStateFromProps;(R=typeof q=="function"||typeof p.getSnapshotBeforeUpdate=="function")||typeof p.UNSAFE_componentWillReceiveProps!="function"&&typeof p.componentWillReceiveProps!="function"||(w!==N||A!==x)&&kd(t,p,o,x),un=!1,A=t.memoizedState,p.state=A,oi(t,o,p,l);var $=t.memoizedState;w!==N||A!==$||tt.current||un?(typeof q=="function"&&(wa(t,s,q,o),$=t.memoizedState),(C=un||_d(t,s,C,o,A,$,x)||!1)?(R||typeof p.UNSAFE_componentWillUpdate!="function"&&typeof p.componentWillUpdate!="function"||(typeof p.componentWillUpdate=="function"&&p.componentWillUpdate(o,$,x),typeof p.UNSAFE_componentWillUpdate=="function"&&p.UNSAFE_componentWillUpdate(o,$,x)),typeof p.componentDidUpdate=="function"&&(t.flags|=4),typeof p.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof p.componentDidUpdate!="function"||w===e.memoizedProps&&A===e.memoizedState||(t.flags|=4),typeof p.getSnapshotBeforeUpdate!="function"||w===e.memoizedProps&&A===e.memoizedState||(t.flags|=1024),t.memoizedProps=o,t.memoizedState=$),p.props=o,p.state=$,p.context=x,o=C):(typeof p.componentDidUpdate!="function"||w===e.memoizedProps&&A===e.memoizedState||(t.flags|=4),typeof p.getSnapshotBeforeUpdate!="function"||w===e.memoizedProps&&A===e.memoizedState||(t.flags|=1024),o=!1)}return ka(e,t,s,o,u,l)}function ka(e,t,s,o,l,u){Nd(e,t);var p=(t.flags&128)!==0;if(!o&&!p)return l&&Uc(t,s,!1),Gt(e,t,u);o=t.stateNode,Jg.current=t;var w=p&&typeof s.getDerivedStateFromError!="function"?null:o.render();return t.flags|=1,e!==null&&p?(t.child=nr(t,e.child,null,u),t.child=nr(t,null,w,u)):Xe(e,t,w,u),t.memoizedState=o.state,l&&Uc(t,s,!0),t.child}function Md(e){var t=e.stateNode;t.pendingContext?Ic(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Ic(e,t.context,!1),aa(e,t.containerInfo)}function Vd(e,t,s,o,l){return tr(),ea(l),t.flags|=256,Xe(e,t,s,o),t.child}var ba={dehydrated:null,treeContext:null,retryLane:0};function Pa(e){return{baseLanes:e,cachePool:null,transitions:null}}function Id(e,t,s){var o=t.pendingProps,l=Te.current,u=!1,p=(t.flags&128)!==0,w;if((w=p)||(w=e!==null&&e.memoizedState===null?!1:(l&2)!==0),w?(u=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(l|=1),he(Te,l&1),e===null)return Jo(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(p=o.children,e=o.fallback,u?(o=t.mode,u=t.child,p={mode:"hidden",children:p},(o&1)===0&&u!==null?(u.childLanes=0,u.pendingProps=p):u=Ci(p,o,0,null),e=Nn(e,o,s,null),u.return=t,e.return=t,u.sibling=e,t.child=u,t.child.memoizedState=Pa(s),t.memoizedState=ba,e):Ca(t,p));if(l=e.memoizedState,l!==null&&(w=l.dehydrated,w!==null))return ey(e,t,p,o,w,l,s);if(u){u=o.fallback,p=t.mode,l=e.child,w=l.sibling;var x={mode:"hidden",children:o.children};return(p&1)===0&&t.child!==l?(o=t.child,o.childLanes=0,o.pendingProps=x,t.deletions=null):(o=gn(l,x),o.subtreeFlags=l.subtreeFlags&14680064),w!==null?u=gn(w,u):(u=Nn(u,p,s,null),u.flags|=2),u.return=t,o.return=t,o.sibling=u,t.child=o,o=u,u=t.child,p=e.child.memoizedState,p=p===null?Pa(s):{baseLanes:p.baseLanes|s,cachePool:null,transitions:p.transitions},u.memoizedState=p,u.childLanes=e.childLanes&~s,t.memoizedState=ba,o}return u=e.child,e=u.sibling,o=gn(u,{mode:"visible",children:o.children}),(t.mode&1)===0&&(o.lanes=s),o.return=t,o.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=o,t.memoizedState=null,o}function Ca(e,t){return t=Ci({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function hi(e,t,s,o){return o!==null&&ea(o),nr(t,e.child,null,s),e=Ca(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function ey(e,t,s,o,l,u,p){if(s)return t.flags&256?(t.flags&=-257,o=Sa(Error(i(422))),hi(e,t,p,o)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(u=o.fallback,l=t.mode,o=Ci({mode:"visible",children:o.children},l,0,null),u=Nn(u,l,p,null),u.flags|=2,o.return=t,u.return=t,o.sibling=u,t.child=o,(t.mode&1)!==0&&nr(t,e.child,null,p),t.child.memoizedState=Pa(p),t.memoizedState=ba,u);if((t.mode&1)===0)return hi(e,t,p,null);if(l.data==="$!"){if(o=l.nextSibling&&l.nextSibling.dataset,o)var w=o.dgst;return o=w,u=Error(i(419)),o=Sa(u,o,void 0),hi(e,t,p,o)}if(w=(p&e.childLanes)!==0,rt||w){if(o=Ie,o!==null){switch(p&-p){case 4:l=2;break;case 16:l=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:l=32;break;case 536870912:l=268435456;break;default:l=0}l=(l&(o.suspendedLanes|p))!==0?0:l,l!==0&&l!==u.retryLane&&(u.retryLane=l,$t(e,l),jt(o,e,l,-1))}return qa(),o=Sa(Error(i(421))),hi(e,t,p,o)}return l.data==="$?"?(t.flags|=128,t.child=e.child,t=py.bind(null,e),l._reactRetry=t,null):(e=u.treeContext,ft=sn(l.nextSibling),dt=t,xe=!0,bt=null,e!==null&&(ht[mt++]=Wt,ht[mt++]=Ht,ht[mt++]=bn,Wt=e.id,Ht=e.overflow,bn=t),t=Ca(t,o.children),t.flags|=4096,t)}function Od(e,t,s){e.lanes|=t;var o=e.alternate;o!==null&&(o.lanes|=t),sa(e.return,t,s)}function Ea(e,t,s,o,l){var u=e.memoizedState;u===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:o,tail:s,tailMode:l}:(u.isBackwards=t,u.rendering=null,u.renderingStartTime=0,u.last=o,u.tail=s,u.tailMode=l)}function Ud(e,t,s){var o=t.pendingProps,l=o.revealOrder,u=o.tail;if(Xe(e,t,o.children,s),o=Te.current,(o&2)!==0)o=o&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Od(e,s,t);else if(e.tag===19)Od(e,s,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}o&=1}if(he(Te,o),(t.mode&1)===0)t.memoizedState=null;else switch(l){case"forwards":for(s=t.child,l=null;s!==null;)e=s.alternate,e!==null&&ai(e)===null&&(l=s),s=s.sibling;s=l,s===null?(l=t.child,t.child=null):(l=s.sibling,s.sibling=null),Ea(t,!1,l,s,u);break;case"backwards":for(s=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&ai(e)===null){t.child=l;break}e=l.sibling,l.sibling=s,s=l,l=e}Ea(t,!0,s,null,u);break;case"together":Ea(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function mi(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Gt(e,t,s){if(e!==null&&(t.dependencies=e.dependencies),Dn|=t.lanes,(s&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,s=gn(e,e.pendingProps),t.child=s,s.return=t;e.sibling!==null;)e=e.sibling,s=s.sibling=gn(e,e.pendingProps),s.return=t;s.sibling=null}return t.child}function ty(e,t,s){switch(t.tag){case 3:Md(t),tr();break;case 5:ed(t);break;case 1:nt(t.type)&&Xs(t);break;case 4:aa(t,t.stateNode.containerInfo);break;case 10:var o=t.type._context,l=t.memoizedProps.value;he(ri,o._currentValue),o._currentValue=l;break;case 13:if(o=t.memoizedState,o!==null)return o.dehydrated!==null?(he(Te,Te.current&1),t.flags|=128,null):(s&t.child.childLanes)!==0?Id(e,t,s):(he(Te,Te.current&1),e=Gt(e,t,s),e!==null?e.sibling:null);he(Te,Te.current&1);break;case 19:if(o=(s&t.childLanes)!==0,(e.flags&128)!==0){if(o)return Ud(e,t,s);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),he(Te,Te.current),o)break;return null;case 22:case 23:return t.lanes=0,Fd(e,t,s)}return Gt(e,t,s)}var zd,ja,Bd,qd;zd=function(e,t){for(var s=t.child;s!==null;){if(s.tag===5||s.tag===6)e.appendChild(s.stateNode);else if(s.tag!==4&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)return;s=s.return}s.sibling.return=s.return,s=s.sibling}},ja=function(){},Bd=function(e,t,s,o){var l=e.memoizedProps;if(l!==o){e=t.stateNode,En(Mt.current);var u=null;switch(s){case"input":l=ro(e,l),o=ro(e,o),u=[];break;case"select":l=z({},l,{value:void 0}),o=z({},o,{value:void 0}),u=[];break;case"textarea":l=oo(e,l),o=oo(e,o),u=[];break;default:typeof l.onClick!="function"&&typeof o.onClick=="function"&&(e.onclick=Gs)}lo(s,o);var p;s=null;for(C in l)if(!o.hasOwnProperty(C)&&l.hasOwnProperty(C)&&l[C]!=null)if(C==="style"){var w=l[C];for(p in w)w.hasOwnProperty(p)&&(s||(s={}),s[p]="")}else C!=="dangerouslySetInnerHTML"&&C!=="children"&&C!=="suppressContentEditableWarning"&&C!=="suppressHydrationWarning"&&C!=="autoFocus"&&(c.hasOwnProperty(C)?u||(u=[]):(u=u||[]).push(C,null));for(C in o){var x=o[C];if(w=l?.[C],o.hasOwnProperty(C)&&x!==w&&(x!=null||w!=null))if(C==="style")if(w){for(p in w)!w.hasOwnProperty(p)||x&&x.hasOwnProperty(p)||(s||(s={}),s[p]="");for(p in x)x.hasOwnProperty(p)&&w[p]!==x[p]&&(s||(s={}),s[p]=x[p])}else s||(u||(u=[]),u.push(C,s)),s=x;else C==="dangerouslySetInnerHTML"?(x=x?x.__html:void 0,w=w?w.__html:void 0,x!=null&&w!==x&&(u=u||[]).push(C,x)):C==="children"?typeof x!="string"&&typeof x!="number"||(u=u||[]).push(C,""+x):C!=="suppressContentEditableWarning"&&C!=="suppressHydrationWarning"&&(c.hasOwnProperty(C)?(x!=null&&C==="onScroll"&&ge("scroll",e),u||w===x||(u=[])):(u=u||[]).push(C,x))}s&&(u=u||[]).push("style",s);var C=u;(t.updateQueue=C)&&(t.flags|=4)}},qd=function(e,t,s,o){s!==o&&(t.flags|=4)};function ts(e,t){if(!xe)switch(e.tailMode){case"hidden":t=e.tail;for(var s=null;t!==null;)t.alternate!==null&&(s=t),t=t.sibling;s===null?e.tail=null:s.sibling=null;break;case"collapsed":s=e.tail;for(var o=null;s!==null;)s.alternate!==null&&(o=s),s=s.sibling;o===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:o.sibling=null}}function Ge(e){var t=e.alternate!==null&&e.alternate.child===e.child,s=0,o=0;if(t)for(var l=e.child;l!==null;)s|=l.lanes|l.childLanes,o|=l.subtreeFlags&14680064,o|=l.flags&14680064,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)s|=l.lanes|l.childLanes,o|=l.subtreeFlags,o|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=o,e.childLanes=s,t}function ny(e,t,s){var o=t.pendingProps;switch(Xo(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ge(t),null;case 1:return nt(t.type)&&Qs(),Ge(t),null;case 3:return o=t.stateNode,ir(),ye(tt),ye($e),ca(),o.pendingContext&&(o.context=o.pendingContext,o.pendingContext=null),(e===null||e.child===null)&&(ti(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,bt!==null&&(Ua(bt),bt=null))),ja(e,t),Ge(t),null;case 5:la(t);var l=En(Qr.current);if(s=t.type,e!==null&&t.stateNode!=null)Bd(e,t,s,o,l),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!o){if(t.stateNode===null)throw Error(i(166));return Ge(t),null}if(e=En(Mt.current),ti(t)){o=t.stateNode,s=t.type;var u=t.memoizedProps;switch(o[Lt]=t,o[Hr]=u,e=(t.mode&1)!==0,s){case"dialog":ge("cancel",o),ge("close",o);break;case"iframe":case"object":case"embed":ge("load",o);break;case"video":case"audio":for(l=0;l<Br.length;l++)ge(Br[l],o);break;case"source":ge("error",o);break;case"img":case"image":case"link":ge("error",o),ge("load",o);break;case"details":ge("toggle",o);break;case"input":Tu(o,u),ge("invalid",o);break;case"select":o._wrapperState={wasMultiple:!!u.multiple},ge("invalid",o);break;case"textarea":Pu(o,u),ge("invalid",o)}lo(s,u),l=null;for(var p in u)if(u.hasOwnProperty(p)){var w=u[p];p==="children"?typeof w=="string"?o.textContent!==w&&(u.suppressHydrationWarning!==!0&&Ys(o.textContent,w,e),l=["children",w]):typeof w=="number"&&o.textContent!==""+w&&(u.suppressHydrationWarning!==!0&&Ys(o.textContent,w,e),l=["children",""+w]):c.hasOwnProperty(p)&&w!=null&&p==="onScroll"&&ge("scroll",o)}switch(s){case"input":ks(o),bu(o,u,!0);break;case"textarea":ks(o),Eu(o);break;case"select":case"option":break;default:typeof u.onClick=="function"&&(o.onclick=Gs)}o=l,t.updateQueue=o,o!==null&&(t.flags|=4)}else{p=l.nodeType===9?l:l.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=ju(s)),e==="http://www.w3.org/1999/xhtml"?s==="script"?(e=p.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof o.is=="string"?e=p.createElement(s,{is:o.is}):(e=p.createElement(s),s==="select"&&(p=e,o.multiple?p.multiple=!0:o.size&&(p.size=o.size))):e=p.createElementNS(e,s),e[Lt]=t,e[Hr]=o,zd(e,t,!1,!1),t.stateNode=e;e:{switch(p=uo(s,o),s){case"dialog":ge("cancel",e),ge("close",e),l=o;break;case"iframe":case"object":case"embed":ge("load",e),l=o;break;case"video":case"audio":for(l=0;l<Br.length;l++)ge(Br[l],e);l=o;break;case"source":ge("error",e),l=o;break;case"img":case"image":case"link":ge("error",e),ge("load",e),l=o;break;case"details":ge("toggle",e),l=o;break;case"input":Tu(e,o),l=ro(e,o),ge("invalid",e);break;case"option":l=o;break;case"select":e._wrapperState={wasMultiple:!!o.multiple},l=z({},o,{value:void 0}),ge("invalid",e);break;case"textarea":Pu(e,o),l=oo(e,o),ge("invalid",e);break;default:l=o}lo(s,l),w=l;for(u in w)if(w.hasOwnProperty(u)){var x=w[u];u==="style"?Ru(e,x):u==="dangerouslySetInnerHTML"?(x=x?x.__html:void 0,x!=null&&Du(e,x)):u==="children"?typeof x=="string"?(s!=="textarea"||x!=="")&&Tr(e,x):typeof x=="number"&&Tr(e,""+x):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(c.hasOwnProperty(u)?x!=null&&u==="onScroll"&&ge("scroll",e):x!=null&&O(e,u,x,p))}switch(s){case"input":ks(e),bu(e,o,!1);break;case"textarea":ks(e),Eu(e);break;case"option":o.value!=null&&e.setAttribute("value",""+de(o.value));break;case"select":e.multiple=!!o.multiple,u=o.value,u!=null?Un(e,!!o.multiple,u,!1):o.defaultValue!=null&&Un(e,!!o.multiple,o.defaultValue,!0);break;default:typeof l.onClick=="function"&&(e.onclick=Gs)}switch(s){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break e;case"img":o=!0;break e;default:o=!1}}o&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Ge(t),null;case 6:if(e&&t.stateNode!=null)qd(e,t,e.memoizedProps,o);else{if(typeof o!="string"&&t.stateNode===null)throw Error(i(166));if(s=En(Qr.current),En(Mt.current),ti(t)){if(o=t.stateNode,s=t.memoizedProps,o[Lt]=t,(u=o.nodeValue!==s)&&(e=dt,e!==null))switch(e.tag){case 3:Ys(o.nodeValue,s,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Ys(o.nodeValue,s,(e.mode&1)!==0)}u&&(t.flags|=4)}else o=(s.nodeType===9?s:s.ownerDocument).createTextNode(o),o[Lt]=t,t.stateNode=o}return Ge(t),null;case 13:if(ye(Te),o=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(xe&&ft!==null&&(t.mode&1)!==0&&(t.flags&128)===0)$c(),tr(),t.flags|=98560,u=!1;else if(u=ti(t),o!==null&&o.dehydrated!==null){if(e===null){if(!u)throw Error(i(318));if(u=t.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(i(317));u[Lt]=t}else tr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ge(t),u=!1}else bt!==null&&(Ua(bt),bt=null),u=!0;if(!u)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=s,t):(o=o!==null,o!==(e!==null&&e.memoizedState!==null)&&o&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(Te.current&1)!==0?Ne===0&&(Ne=3):qa())),t.updateQueue!==null&&(t.flags|=4),Ge(t),null);case 4:return ir(),ja(e,t),e===null&&qr(t.stateNode.containerInfo),Ge(t),null;case 10:return ra(t.type._context),Ge(t),null;case 17:return nt(t.type)&&Qs(),Ge(t),null;case 19:if(ye(Te),u=t.memoizedState,u===null)return Ge(t),null;if(o=(t.flags&128)!==0,p=u.rendering,p===null)if(o)ts(u,!1);else{if(Ne!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(p=ai(e),p!==null){for(t.flags|=128,ts(u,!1),o=p.updateQueue,o!==null&&(t.updateQueue=o,t.flags|=4),t.subtreeFlags=0,o=s,s=t.child;s!==null;)u=s,e=o,u.flags&=14680066,p=u.alternate,p===null?(u.childLanes=0,u.lanes=e,u.child=null,u.subtreeFlags=0,u.memoizedProps=null,u.memoizedState=null,u.updateQueue=null,u.dependencies=null,u.stateNode=null):(u.childLanes=p.childLanes,u.lanes=p.lanes,u.child=p.child,u.subtreeFlags=0,u.deletions=null,u.memoizedProps=p.memoizedProps,u.memoizedState=p.memoizedState,u.updateQueue=p.updateQueue,u.type=p.type,e=p.dependencies,u.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),s=s.sibling;return he(Te,Te.current&1|2),t.child}e=e.sibling}u.tail!==null&&je()>ur&&(t.flags|=128,o=!0,ts(u,!1),t.lanes=4194304)}else{if(!o)if(e=ai(p),e!==null){if(t.flags|=128,o=!0,s=e.updateQueue,s!==null&&(t.updateQueue=s,t.flags|=4),ts(u,!0),u.tail===null&&u.tailMode==="hidden"&&!p.alternate&&!xe)return Ge(t),null}else 2*je()-u.renderingStartTime>ur&&s!==1073741824&&(t.flags|=128,o=!0,ts(u,!1),t.lanes=4194304);u.isBackwards?(p.sibling=t.child,t.child=p):(s=u.last,s!==null?s.sibling=p:t.child=p,u.last=p)}return u.tail!==null?(t=u.tail,u.rendering=t,u.tail=t.sibling,u.renderingStartTime=je(),t.sibling=null,s=Te.current,he(Te,o?s&1|2:s&1),t):(Ge(t),null);case 22:case 23:return Ba(),o=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==o&&(t.flags|=8192),o&&(t.mode&1)!==0?(pt&1073741824)!==0&&(Ge(t),t.subtreeFlags&6&&(t.flags|=8192)):Ge(t),null;case 24:return null;case 25:return null}throw Error(i(156,t.tag))}function ry(e,t){switch(Xo(t),t.tag){case 1:return nt(t.type)&&Qs(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ir(),ye(tt),ye($e),ca(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return la(t),null;case 13:if(ye(Te),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));tr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return ye(Te),null;case 4:return ir(),null;case 10:return ra(t.type._context),null;case 22:case 23:return Ba(),null;case 24:return null;default:return null}}var gi=!1,Ke=!1,sy=typeof WeakSet=="function"?WeakSet:Set,W=null;function ar(e,t){var s=e.ref;if(s!==null)if(typeof s=="function")try{s(null)}catch(o){Ce(e,t,o)}else s.current=null}function Da(e,t,s){try{s()}catch(o){Ce(e,t,o)}}var Wd=!1;function iy(e,t){if(Bo=Ms,e=_c(),No(e)){if("selectionStart"in e)var s={start:e.selectionStart,end:e.selectionEnd};else e:{s=(s=e.ownerDocument)&&s.defaultView||window;var o=s.getSelection&&s.getSelection();if(o&&o.rangeCount!==0){s=o.anchorNode;var l=o.anchorOffset,u=o.focusNode;o=o.focusOffset;try{s.nodeType,u.nodeType}catch{s=null;break e}var p=0,w=-1,x=-1,C=0,R=0,N=e,A=null;t:for(;;){for(var q;N!==s||l!==0&&N.nodeType!==3||(w=p+l),N!==u||o!==0&&N.nodeType!==3||(x=p+o),N.nodeType===3&&(p+=N.nodeValue.length),(q=N.firstChild)!==null;)A=N,N=q;for(;;){if(N===e)break t;if(A===s&&++C===l&&(w=p),A===u&&++R===o&&(x=p),(q=N.nextSibling)!==null)break;N=A,A=N.parentNode}N=q}s=w===-1||x===-1?null:{start:w,end:x}}else s=null}s=s||{start:0,end:0}}else s=null;for(qo={focusedElem:e,selectionRange:s},Ms=!1,W=t;W!==null;)if(t=W,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,W=e;else for(;W!==null;){t=W;try{var $=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if($!==null){var K=$.memoizedProps,De=$.memoizedState,b=t.stateNode,T=b.getSnapshotBeforeUpdate(t.elementType===t.type?K:Pt(t.type,K),De);b.__reactInternalSnapshotBeforeUpdate=T}break;case 3:var P=t.stateNode.containerInfo;P.nodeType===1?P.textContent="":P.nodeType===9&&P.documentElement&&P.removeChild(P.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(i(163))}}catch(V){Ce(t,t.return,V)}if(e=t.sibling,e!==null){e.return=t.return,W=e;break}W=t.return}return $=Wd,Wd=!1,$}function ns(e,t,s){var o=t.updateQueue;if(o=o!==null?o.lastEffect:null,o!==null){var l=o=o.next;do{if((l.tag&e)===e){var u=l.destroy;l.destroy=void 0,u!==void 0&&Da(t,s,u)}l=l.next}while(l!==o)}}function yi(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var s=t=t.next;do{if((s.tag&e)===e){var o=s.create;s.destroy=o()}s=s.next}while(s!==t)}}function Aa(e){var t=e.ref;if(t!==null){var s=e.stateNode;switch(e.tag){case 5:e=s;break;default:e=s}typeof t=="function"?t(e):t.current=e}}function Hd(e){var t=e.alternate;t!==null&&(e.alternate=null,Hd(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Lt],delete t[Hr],delete t[Yo],delete t[zg],delete t[Bg])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function $d(e){return e.tag===5||e.tag===3||e.tag===4}function Yd(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||$d(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ra(e,t,s){var o=e.tag;if(o===5||o===6)e=e.stateNode,t?s.nodeType===8?s.parentNode.insertBefore(e,t):s.insertBefore(e,t):(s.nodeType===8?(t=s.parentNode,t.insertBefore(e,s)):(t=s,t.appendChild(e)),s=s._reactRootContainer,s!=null||t.onclick!==null||(t.onclick=Gs));else if(o!==4&&(e=e.child,e!==null))for(Ra(e,t,s),e=e.sibling;e!==null;)Ra(e,t,s),e=e.sibling}function Fa(e,t,s){var o=e.tag;if(o===5||o===6)e=e.stateNode,t?s.insertBefore(e,t):s.appendChild(e);else if(o!==4&&(e=e.child,e!==null))for(Fa(e,t,s),e=e.sibling;e!==null;)Fa(e,t,s),e=e.sibling}var ze=null,Ct=!1;function dn(e,t,s){for(s=s.child;s!==null;)Gd(e,t,s),s=s.sibling}function Gd(e,t,s){if(Nt&&typeof Nt.onCommitFiberUnmount=="function")try{Nt.onCommitFiberUnmount(Ds,s)}catch{}switch(s.tag){case 5:Ke||ar(s,t);case 6:var o=ze,l=Ct;ze=null,dn(e,t,s),ze=o,Ct=l,ze!==null&&(Ct?(e=ze,s=s.stateNode,e.nodeType===8?e.parentNode.removeChild(s):e.removeChild(s)):ze.removeChild(s.stateNode));break;case 18:ze!==null&&(Ct?(e=ze,s=s.stateNode,e.nodeType===8?$o(e.parentNode,s):e.nodeType===1&&$o(e,s),Nr(e)):$o(ze,s.stateNode));break;case 4:o=ze,l=Ct,ze=s.stateNode.containerInfo,Ct=!0,dn(e,t,s),ze=o,Ct=l;break;case 0:case 11:case 14:case 15:if(!Ke&&(o=s.updateQueue,o!==null&&(o=o.lastEffect,o!==null))){l=o=o.next;do{var u=l,p=u.destroy;u=u.tag,p!==void 0&&((u&2)!==0||(u&4)!==0)&&Da(s,t,p),l=l.next}while(l!==o)}dn(e,t,s);break;case 1:if(!Ke&&(ar(s,t),o=s.stateNode,typeof o.componentWillUnmount=="function"))try{o.props=s.memoizedProps,o.state=s.memoizedState,o.componentWillUnmount()}catch(w){Ce(s,t,w)}dn(e,t,s);break;case 21:dn(e,t,s);break;case 22:s.mode&1?(Ke=(o=Ke)||s.memoizedState!==null,dn(e,t,s),Ke=o):dn(e,t,s);break;default:dn(e,t,s)}}function Kd(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var s=e.stateNode;s===null&&(s=e.stateNode=new sy),t.forEach(function(o){var l=hy.bind(null,e,o);s.has(o)||(s.add(o),o.then(l,l))})}}function Et(e,t){var s=t.deletions;if(s!==null)for(var o=0;o<s.length;o++){var l=s[o];try{var u=e,p=t,w=p;e:for(;w!==null;){switch(w.tag){case 5:ze=w.stateNode,Ct=!1;break e;case 3:ze=w.stateNode.containerInfo,Ct=!0;break e;case 4:ze=w.stateNode.containerInfo,Ct=!0;break e}w=w.return}if(ze===null)throw Error(i(160));Gd(u,p,l),ze=null,Ct=!1;var x=l.alternate;x!==null&&(x.return=null),l.return=null}catch(C){Ce(l,t,C)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Qd(t,e),t=t.sibling}function Qd(e,t){var s=e.alternate,o=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Et(t,e),It(e),o&4){try{ns(3,e,e.return),yi(3,e)}catch(K){Ce(e,e.return,K)}try{ns(5,e,e.return)}catch(K){Ce(e,e.return,K)}}break;case 1:Et(t,e),It(e),o&512&&s!==null&&ar(s,s.return);break;case 5:if(Et(t,e),It(e),o&512&&s!==null&&ar(s,s.return),e.flags&32){var l=e.stateNode;try{Tr(l,"")}catch(K){Ce(e,e.return,K)}}if(o&4&&(l=e.stateNode,l!=null)){var u=e.memoizedProps,p=s!==null?s.memoizedProps:u,w=e.type,x=e.updateQueue;if(e.updateQueue=null,x!==null)try{w==="input"&&u.type==="radio"&&u.name!=null&&ku(l,u),uo(w,p);var C=uo(w,u);for(p=0;p<x.length;p+=2){var R=x[p],N=x[p+1];R==="style"?Ru(l,N):R==="dangerouslySetInnerHTML"?Du(l,N):R==="children"?Tr(l,N):O(l,R,N,C)}switch(w){case"input":so(l,u);break;case"textarea":Cu(l,u);break;case"select":var A=l._wrapperState.wasMultiple;l._wrapperState.wasMultiple=!!u.multiple;var q=u.value;q!=null?Un(l,!!u.multiple,q,!1):A!==!!u.multiple&&(u.defaultValue!=null?Un(l,!!u.multiple,u.defaultValue,!0):Un(l,!!u.multiple,u.multiple?[]:"",!1))}l[Hr]=u}catch(K){Ce(e,e.return,K)}}break;case 6:if(Et(t,e),It(e),o&4){if(e.stateNode===null)throw Error(i(162));l=e.stateNode,u=e.memoizedProps;try{l.nodeValue=u}catch(K){Ce(e,e.return,K)}}break;case 3:if(Et(t,e),It(e),o&4&&s!==null&&s.memoizedState.isDehydrated)try{Nr(t.containerInfo)}catch(K){Ce(e,e.return,K)}break;case 4:Et(t,e),It(e);break;case 13:Et(t,e),It(e),l=e.child,l.flags&8192&&(u=l.memoizedState!==null,l.stateNode.isHidden=u,!u||l.alternate!==null&&l.alternate.memoizedState!==null||(Ma=je())),o&4&&Kd(e);break;case 22:if(R=s!==null&&s.memoizedState!==null,e.mode&1?(Ke=(C=Ke)||R,Et(t,e),Ke=C):Et(t,e),It(e),o&8192){if(C=e.memoizedState!==null,(e.stateNode.isHidden=C)&&!R&&(e.mode&1)!==0)for(W=e,R=e.child;R!==null;){for(N=W=R;W!==null;){switch(A=W,q=A.child,A.tag){case 0:case 11:case 14:case 15:ns(4,A,A.return);break;case 1:ar(A,A.return);var $=A.stateNode;if(typeof $.componentWillUnmount=="function"){o=A,s=A.return;try{t=o,$.props=t.memoizedProps,$.state=t.memoizedState,$.componentWillUnmount()}catch(K){Ce(o,s,K)}}break;case 5:ar(A,A.return);break;case 22:if(A.memoizedState!==null){Jd(N);continue}}q!==null?(q.return=A,W=q):Jd(N)}R=R.sibling}e:for(R=null,N=e;;){if(N.tag===5){if(R===null){R=N;try{l=N.stateNode,C?(u=l.style,typeof u.setProperty=="function"?u.setProperty("display","none","important"):u.display="none"):(w=N.stateNode,x=N.memoizedProps.style,p=x!=null&&x.hasOwnProperty("display")?x.display:null,w.style.display=Au("display",p))}catch(K){Ce(e,e.return,K)}}}else if(N.tag===6){if(R===null)try{N.stateNode.nodeValue=C?"":N.memoizedProps}catch(K){Ce(e,e.return,K)}}else if((N.tag!==22&&N.tag!==23||N.memoizedState===null||N===e)&&N.child!==null){N.child.return=N,N=N.child;continue}if(N===e)break e;for(;N.sibling===null;){if(N.return===null||N.return===e)break e;R===N&&(R=null),N=N.return}R===N&&(R=null),N.sibling.return=N.return,N=N.sibling}}break;case 19:Et(t,e),It(e),o&4&&Kd(e);break;case 21:break;default:Et(t,e),It(e)}}function It(e){var t=e.flags;if(t&2){try{e:{for(var s=e.return;s!==null;){if($d(s)){var o=s;break e}s=s.return}throw Error(i(160))}switch(o.tag){case 5:var l=o.stateNode;o.flags&32&&(Tr(l,""),o.flags&=-33);var u=Yd(e);Fa(e,u,l);break;case 3:case 4:var p=o.stateNode.containerInfo,w=Yd(e);Ra(e,w,p);break;default:throw Error(i(161))}}catch(x){Ce(e,e.return,x)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function oy(e,t,s){W=e,Xd(e)}function Xd(e,t,s){for(var o=(e.mode&1)!==0;W!==null;){var l=W,u=l.child;if(l.tag===22&&o){var p=l.memoizedState!==null||gi;if(!p){var w=l.alternate,x=w!==null&&w.memoizedState!==null||Ke;w=gi;var C=Ke;if(gi=p,(Ke=x)&&!C)for(W=l;W!==null;)p=W,x=p.child,p.tag===22&&p.memoizedState!==null?ef(l):x!==null?(x.return=p,W=x):ef(l);for(;u!==null;)W=u,Xd(u),u=u.sibling;W=l,gi=w,Ke=C}Zd(e)}else(l.subtreeFlags&8772)!==0&&u!==null?(u.return=l,W=u):Zd(e)}}function Zd(e){for(;W!==null;){var t=W;if((t.flags&8772)!==0){var s=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:Ke||yi(5,t);break;case 1:var o=t.stateNode;if(t.flags&4&&!Ke)if(s===null)o.componentDidMount();else{var l=t.elementType===t.type?s.memoizedProps:Pt(t.type,s.memoizedProps);o.componentDidUpdate(l,s.memoizedState,o.__reactInternalSnapshotBeforeUpdate)}var u=t.updateQueue;u!==null&&Jc(t,u,o);break;case 3:var p=t.updateQueue;if(p!==null){if(s=null,t.child!==null)switch(t.child.tag){case 5:s=t.child.stateNode;break;case 1:s=t.child.stateNode}Jc(t,p,s)}break;case 5:var w=t.stateNode;if(s===null&&t.flags&4){s=w;var x=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":x.autoFocus&&s.focus();break;case"img":x.src&&(s.src=x.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var C=t.alternate;if(C!==null){var R=C.memoizedState;if(R!==null){var N=R.dehydrated;N!==null&&Nr(N)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(i(163))}Ke||t.flags&512&&Aa(t)}catch(A){Ce(t,t.return,A)}}if(t===e){W=null;break}if(s=t.sibling,s!==null){s.return=t.return,W=s;break}W=t.return}}function Jd(e){for(;W!==null;){var t=W;if(t===e){W=null;break}var s=t.sibling;if(s!==null){s.return=t.return,W=s;break}W=t.return}}function ef(e){for(;W!==null;){var t=W;try{switch(t.tag){case 0:case 11:case 15:var s=t.return;try{yi(4,t)}catch(x){Ce(t,s,x)}break;case 1:var o=t.stateNode;if(typeof o.componentDidMount=="function"){var l=t.return;try{o.componentDidMount()}catch(x){Ce(t,l,x)}}var u=t.return;try{Aa(t)}catch(x){Ce(t,u,x)}break;case 5:var p=t.return;try{Aa(t)}catch(x){Ce(t,p,x)}}}catch(x){Ce(t,t.return,x)}if(t===e){W=null;break}var w=t.sibling;if(w!==null){w.return=t.return,W=w;break}W=t.return}}var ay=Math.ceil,vi=B.ReactCurrentDispatcher,Na=B.ReactCurrentOwner,vt=B.ReactCurrentBatchConfig,ae=0,Ie=null,Ae=null,Be=0,pt=0,lr=on(0),Ne=0,rs=null,Dn=0,wi=0,La=0,ss=null,st=null,Ma=0,ur=1/0,Kt=null,xi=!1,Va=null,fn=null,Si=!1,pn=null,_i=0,is=0,Ia=null,Ti=-1,ki=0;function Ze(){return(ae&6)!==0?je():Ti!==-1?Ti:Ti=je()}function hn(e){return(e.mode&1)===0?1:(ae&2)!==0&&Be!==0?Be&-Be:Wg.transition!==null?(ki===0&&(ki=Yu()),ki):(e=fe,e!==0||(e=window.event,e=e===void 0?16:nc(e.type)),e)}function jt(e,t,s,o){if(50<is)throw is=0,Ia=null,Error(i(185));jr(e,s,o),((ae&2)===0||e!==Ie)&&(e===Ie&&((ae&2)===0&&(wi|=s),Ne===4&&mn(e,Be)),it(e,o),s===1&&ae===0&&(t.mode&1)===0&&(ur=je()+500,Zs&&ln()))}function it(e,t){var s=e.callbackNode;Wm(e,t);var o=Fs(e,e===Ie?Be:0);if(o===0)s!==null&&Wu(s),e.callbackNode=null,e.callbackPriority=0;else if(t=o&-o,e.callbackPriority!==t){if(s!=null&&Wu(s),t===1)e.tag===0?qg(nf.bind(null,e)):zc(nf.bind(null,e)),Og(function(){(ae&6)===0&&ln()}),s=null;else{switch(Gu(o)){case 1:s=yo;break;case 4:s=Hu;break;case 16:s=js;break;case 536870912:s=$u;break;default:s=js}s=df(s,tf.bind(null,e))}e.callbackPriority=t,e.callbackNode=s}}function tf(e,t){if(Ti=-1,ki=0,(ae&6)!==0)throw Error(i(327));var s=e.callbackNode;if(cr()&&e.callbackNode!==s)return null;var o=Fs(e,e===Ie?Be:0);if(o===0)return null;if((o&30)!==0||(o&e.expiredLanes)!==0||t)t=bi(e,o);else{t=o;var l=ae;ae|=2;var u=sf();(Ie!==e||Be!==t)&&(Kt=null,ur=je()+500,Rn(e,t));do try{cy();break}catch(w){rf(e,w)}while(!0);na(),vi.current=u,ae=l,Ae!==null?t=0:(Ie=null,Be=0,t=Ne)}if(t!==0){if(t===2&&(l=vo(e),l!==0&&(o=l,t=Oa(e,l))),t===1)throw s=rs,Rn(e,0),mn(e,o),it(e,je()),s;if(t===6)mn(e,o);else{if(l=e.current.alternate,(o&30)===0&&!ly(l)&&(t=bi(e,o),t===2&&(u=vo(e),u!==0&&(o=u,t=Oa(e,u))),t===1))throw s=rs,Rn(e,0),mn(e,o),it(e,je()),s;switch(e.finishedWork=l,e.finishedLanes=o,t){case 0:case 1:throw Error(i(345));case 2:Fn(e,st,Kt);break;case 3:if(mn(e,o),(o&130023424)===o&&(t=Ma+500-je(),10<t)){if(Fs(e,0)!==0)break;if(l=e.suspendedLanes,(l&o)!==o){Ze(),e.pingedLanes|=e.suspendedLanes&l;break}e.timeoutHandle=Ho(Fn.bind(null,e,st,Kt),t);break}Fn(e,st,Kt);break;case 4:if(mn(e,o),(o&4194240)===o)break;for(t=e.eventTimes,l=-1;0<o;){var p=31-Tt(o);u=1<<p,p=t[p],p>l&&(l=p),o&=~u}if(o=l,o=je()-o,o=(120>o?120:480>o?480:1080>o?1080:1920>o?1920:3e3>o?3e3:4320>o?4320:1960*ay(o/1960))-o,10<o){e.timeoutHandle=Ho(Fn.bind(null,e,st,Kt),o);break}Fn(e,st,Kt);break;case 5:Fn(e,st,Kt);break;default:throw Error(i(329))}}}return it(e,je()),e.callbackNode===s?tf.bind(null,e):null}function Oa(e,t){var s=ss;return e.current.memoizedState.isDehydrated&&(Rn(e,t).flags|=256),e=bi(e,t),e!==2&&(t=st,st=s,t!==null&&Ua(t)),e}function Ua(e){st===null?st=e:st.push.apply(st,e)}function ly(e){for(var t=e;;){if(t.flags&16384){var s=t.updateQueue;if(s!==null&&(s=s.stores,s!==null))for(var o=0;o<s.length;o++){var l=s[o],u=l.getSnapshot;l=l.value;try{if(!kt(u(),l))return!1}catch{return!1}}}if(s=t.child,t.subtreeFlags&16384&&s!==null)s.return=t,t=s;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function mn(e,t){for(t&=~La,t&=~wi,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var s=31-Tt(t),o=1<<s;e[s]=-1,t&=~o}}function nf(e){if((ae&6)!==0)throw Error(i(327));cr();var t=Fs(e,0);if((t&1)===0)return it(e,je()),null;var s=bi(e,t);if(e.tag!==0&&s===2){var o=vo(e);o!==0&&(t=o,s=Oa(e,o))}if(s===1)throw s=rs,Rn(e,0),mn(e,t),it(e,je()),s;if(s===6)throw Error(i(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Fn(e,st,Kt),it(e,je()),null}function za(e,t){var s=ae;ae|=1;try{return e(t)}finally{ae=s,ae===0&&(ur=je()+500,Zs&&ln())}}function An(e){pn!==null&&pn.tag===0&&(ae&6)===0&&cr();var t=ae;ae|=1;var s=vt.transition,o=fe;try{if(vt.transition=null,fe=1,e)return e()}finally{fe=o,vt.transition=s,ae=t,(ae&6)===0&&ln()}}function Ba(){pt=lr.current,ye(lr)}function Rn(e,t){e.finishedWork=null,e.finishedLanes=0;var s=e.timeoutHandle;if(s!==-1&&(e.timeoutHandle=-1,Ig(s)),Ae!==null)for(s=Ae.return;s!==null;){var o=s;switch(Xo(o),o.tag){case 1:o=o.type.childContextTypes,o!=null&&Qs();break;case 3:ir(),ye(tt),ye($e),ca();break;case 5:la(o);break;case 4:ir();break;case 13:ye(Te);break;case 19:ye(Te);break;case 10:ra(o.type._context);break;case 22:case 23:Ba()}s=s.return}if(Ie=e,Ae=e=gn(e.current,null),Be=pt=t,Ne=0,rs=null,La=wi=Dn=0,st=ss=null,Cn!==null){for(t=0;t<Cn.length;t++)if(s=Cn[t],o=s.interleaved,o!==null){s.interleaved=null;var l=o.next,u=s.pending;if(u!==null){var p=u.next;u.next=l,o.next=p}s.pending=o}Cn=null}return e}function rf(e,t){do{var s=Ae;try{if(na(),li.current=fi,ui){for(var o=ke.memoizedState;o!==null;){var l=o.queue;l!==null&&(l.pending=null),o=o.next}ui=!1}if(jn=0,Ve=Fe=ke=null,Xr=!1,Zr=0,Na.current=null,s===null||s.return===null){Ne=1,rs=t,Ae=null;break}e:{var u=e,p=s.return,w=s,x=t;if(t=Be,w.flags|=32768,x!==null&&typeof x=="object"&&typeof x.then=="function"){var C=x,R=w,N=R.tag;if((R.mode&1)===0&&(N===0||N===11||N===15)){var A=R.alternate;A?(R.updateQueue=A.updateQueue,R.memoizedState=A.memoizedState,R.lanes=A.lanes):(R.updateQueue=null,R.memoizedState=null)}var q=Ed(p);if(q!==null){q.flags&=-257,jd(q,p,w,u,t),q.mode&1&&Cd(u,C,t),t=q,x=C;var $=t.updateQueue;if($===null){var K=new Set;K.add(x),t.updateQueue=K}else $.add(x);break e}else{if((t&1)===0){Cd(u,C,t),qa();break e}x=Error(i(426))}}else if(xe&&w.mode&1){var De=Ed(p);if(De!==null){(De.flags&65536)===0&&(De.flags|=256),jd(De,p,w,u,t),ea(or(x,w));break e}}u=x=or(x,w),Ne!==4&&(Ne=2),ss===null?ss=[u]:ss.push(u),u=p;do{switch(u.tag){case 3:u.flags|=65536,t&=-t,u.lanes|=t;var b=bd(u,x,t);Zc(u,b);break e;case 1:w=x;var T=u.type,P=u.stateNode;if((u.flags&128)===0&&(typeof T.getDerivedStateFromError=="function"||P!==null&&typeof P.componentDidCatch=="function"&&(fn===null||!fn.has(P)))){u.flags|=65536,t&=-t,u.lanes|=t;var V=Pd(u,w,t);Zc(u,V);break e}}u=u.return}while(u!==null)}af(s)}catch(Q){t=Q,Ae===s&&s!==null&&(Ae=s=s.return);continue}break}while(!0)}function sf(){var e=vi.current;return vi.current=fi,e===null?fi:e}function qa(){(Ne===0||Ne===3||Ne===2)&&(Ne=4),Ie===null||(Dn&268435455)===0&&(wi&268435455)===0||mn(Ie,Be)}function bi(e,t){var s=ae;ae|=2;var o=sf();(Ie!==e||Be!==t)&&(Kt=null,Rn(e,t));do try{uy();break}catch(l){rf(e,l)}while(!0);if(na(),ae=s,vi.current=o,Ae!==null)throw Error(i(261));return Ie=null,Be=0,Ne}function uy(){for(;Ae!==null;)of(Ae)}function cy(){for(;Ae!==null&&!Lm();)of(Ae)}function of(e){var t=cf(e.alternate,e,pt);e.memoizedProps=e.pendingProps,t===null?af(e):Ae=t,Na.current=null}function af(e){var t=e;do{var s=t.alternate;if(e=t.return,(t.flags&32768)===0){if(s=ny(s,t,pt),s!==null){Ae=s;return}}else{if(s=ry(s,t),s!==null){s.flags&=32767,Ae=s;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Ne=6,Ae=null;return}}if(t=t.sibling,t!==null){Ae=t;return}Ae=t=e}while(t!==null);Ne===0&&(Ne=5)}function Fn(e,t,s){var o=fe,l=vt.transition;try{vt.transition=null,fe=1,dy(e,t,s,o)}finally{vt.transition=l,fe=o}return null}function dy(e,t,s,o){do cr();while(pn!==null);if((ae&6)!==0)throw Error(i(327));s=e.finishedWork;var l=e.finishedLanes;if(s===null)return null;if(e.finishedWork=null,e.finishedLanes=0,s===e.current)throw Error(i(177));e.callbackNode=null,e.callbackPriority=0;var u=s.lanes|s.childLanes;if(Hm(e,u),e===Ie&&(Ae=Ie=null,Be=0),(s.subtreeFlags&2064)===0&&(s.flags&2064)===0||Si||(Si=!0,df(js,function(){return cr(),null})),u=(s.flags&15990)!==0,(s.subtreeFlags&15990)!==0||u){u=vt.transition,vt.transition=null;var p=fe;fe=1;var w=ae;ae|=4,Na.current=null,iy(e,s),Qd(s,e),Ag(qo),Ms=!!Bo,qo=Bo=null,e.current=s,oy(s),Mm(),ae=w,fe=p,vt.transition=u}else e.current=s;if(Si&&(Si=!1,pn=e,_i=l),u=e.pendingLanes,u===0&&(fn=null),Om(s.stateNode),it(e,je()),t!==null)for(o=e.onRecoverableError,s=0;s<t.length;s++)l=t[s],o(l.value,{componentStack:l.stack,digest:l.digest});if(xi)throw xi=!1,e=Va,Va=null,e;return(_i&1)!==0&&e.tag!==0&&cr(),u=e.pendingLanes,(u&1)!==0?e===Ia?is++:(is=0,Ia=e):is=0,ln(),null}function cr(){if(pn!==null){var e=Gu(_i),t=vt.transition,s=fe;try{if(vt.transition=null,fe=16>e?16:e,pn===null)var o=!1;else{if(e=pn,pn=null,_i=0,(ae&6)!==0)throw Error(i(331));var l=ae;for(ae|=4,W=e.current;W!==null;){var u=W,p=u.child;if((W.flags&16)!==0){var w=u.deletions;if(w!==null){for(var x=0;x<w.length;x++){var C=w[x];for(W=C;W!==null;){var R=W;switch(R.tag){case 0:case 11:case 15:ns(8,R,u)}var N=R.child;if(N!==null)N.return=R,W=N;else for(;W!==null;){R=W;var A=R.sibling,q=R.return;if(Hd(R),R===C){W=null;break}if(A!==null){A.return=q,W=A;break}W=q}}}var $=u.alternate;if($!==null){var K=$.child;if(K!==null){$.child=null;do{var De=K.sibling;K.sibling=null,K=De}while(K!==null)}}W=u}}if((u.subtreeFlags&2064)!==0&&p!==null)p.return=u,W=p;else e:for(;W!==null;){if(u=W,(u.flags&2048)!==0)switch(u.tag){case 0:case 11:case 15:ns(9,u,u.return)}var b=u.sibling;if(b!==null){b.return=u.return,W=b;break e}W=u.return}}var T=e.current;for(W=T;W!==null;){p=W;var P=p.child;if((p.subtreeFlags&2064)!==0&&P!==null)P.return=p,W=P;else e:for(p=T;W!==null;){if(w=W,(w.flags&2048)!==0)try{switch(w.tag){case 0:case 11:case 15:yi(9,w)}}catch(Q){Ce(w,w.return,Q)}if(w===p){W=null;break e}var V=w.sibling;if(V!==null){V.return=w.return,W=V;break e}W=w.return}}if(ae=l,ln(),Nt&&typeof Nt.onPostCommitFiberRoot=="function")try{Nt.onPostCommitFiberRoot(Ds,e)}catch{}o=!0}return o}finally{fe=s,vt.transition=t}}return!1}function lf(e,t,s){t=or(s,t),t=bd(e,t,1),e=cn(e,t,1),t=Ze(),e!==null&&(jr(e,1,t),it(e,t))}function Ce(e,t,s){if(e.tag===3)lf(e,e,s);else for(;t!==null;){if(t.tag===3){lf(t,e,s);break}else if(t.tag===1){var o=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(fn===null||!fn.has(o))){e=or(s,e),e=Pd(t,e,1),t=cn(t,e,1),e=Ze(),t!==null&&(jr(t,1,e),it(t,e));break}}t=t.return}}function fy(e,t,s){var o=e.pingCache;o!==null&&o.delete(t),t=Ze(),e.pingedLanes|=e.suspendedLanes&s,Ie===e&&(Be&s)===s&&(Ne===4||Ne===3&&(Be&130023424)===Be&&500>je()-Ma?Rn(e,0):La|=s),it(e,t)}function uf(e,t){t===0&&((e.mode&1)===0?t=1:(t=Rs,Rs<<=1,(Rs&130023424)===0&&(Rs=4194304)));var s=Ze();e=$t(e,t),e!==null&&(jr(e,t,s),it(e,s))}function py(e){var t=e.memoizedState,s=0;t!==null&&(s=t.retryLane),uf(e,s)}function hy(e,t){var s=0;switch(e.tag){case 13:var o=e.stateNode,l=e.memoizedState;l!==null&&(s=l.retryLane);break;case 19:o=e.stateNode;break;default:throw Error(i(314))}o!==null&&o.delete(t),uf(e,s)}var cf;cf=function(e,t,s){if(e!==null)if(e.memoizedProps!==t.pendingProps||tt.current)rt=!0;else{if((e.lanes&s)===0&&(t.flags&128)===0)return rt=!1,ty(e,t,s);rt=(e.flags&131072)!==0}else rt=!1,xe&&(t.flags&1048576)!==0&&Bc(t,ei,t.index);switch(t.lanes=0,t.tag){case 2:var o=t.type;mi(e,t),e=t.pendingProps;var l=Zn(t,$e.current);sr(t,s),l=pa(null,t,o,e,l,s);var u=ha();return t.flags|=1,typeof l=="object"&&l!==null&&typeof l.render=="function"&&l.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,nt(o)?(u=!0,Xs(t)):u=!1,t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,oa(t),l.updater=pi,t.stateNode=l,l._reactInternals=t,xa(t,o,e,s),t=ka(null,t,o,!0,u,s)):(t.tag=0,xe&&u&&Qo(t),Xe(null,t,l,s),t=t.child),t;case 16:o=t.elementType;e:{switch(mi(e,t),e=t.pendingProps,l=o._init,o=l(o._payload),t.type=o,l=t.tag=gy(o),e=Pt(o,e),l){case 0:t=Ta(null,t,o,e,s);break e;case 1:t=Ld(null,t,o,e,s);break e;case 11:t=Dd(null,t,o,e,s);break e;case 14:t=Ad(null,t,o,Pt(o.type,e),s);break e}throw Error(i(306,o,""))}return t;case 0:return o=t.type,l=t.pendingProps,l=t.elementType===o?l:Pt(o,l),Ta(e,t,o,l,s);case 1:return o=t.type,l=t.pendingProps,l=t.elementType===o?l:Pt(o,l),Ld(e,t,o,l,s);case 3:e:{if(Md(t),e===null)throw Error(i(387));o=t.pendingProps,u=t.memoizedState,l=u.element,Xc(e,t),oi(t,o,null,s);var p=t.memoizedState;if(o=p.element,u.isDehydrated)if(u={element:o,isDehydrated:!1,cache:p.cache,pendingSuspenseBoundaries:p.pendingSuspenseBoundaries,transitions:p.transitions},t.updateQueue.baseState=u,t.memoizedState=u,t.flags&256){l=or(Error(i(423)),t),t=Vd(e,t,o,s,l);break e}else if(o!==l){l=or(Error(i(424)),t),t=Vd(e,t,o,s,l);break e}else for(ft=sn(t.stateNode.containerInfo.firstChild),dt=t,xe=!0,bt=null,s=Kc(t,null,o,s),t.child=s;s;)s.flags=s.flags&-3|4096,s=s.sibling;else{if(tr(),o===l){t=Gt(e,t,s);break e}Xe(e,t,o,s)}t=t.child}return t;case 5:return ed(t),e===null&&Jo(t),o=t.type,l=t.pendingProps,u=e!==null?e.memoizedProps:null,p=l.children,Wo(o,l)?p=null:u!==null&&Wo(o,u)&&(t.flags|=32),Nd(e,t),Xe(e,t,p,s),t.child;case 6:return e===null&&Jo(t),null;case 13:return Id(e,t,s);case 4:return aa(t,t.stateNode.containerInfo),o=t.pendingProps,e===null?t.child=nr(t,null,o,s):Xe(e,t,o,s),t.child;case 11:return o=t.type,l=t.pendingProps,l=t.elementType===o?l:Pt(o,l),Dd(e,t,o,l,s);case 7:return Xe(e,t,t.pendingProps,s),t.child;case 8:return Xe(e,t,t.pendingProps.children,s),t.child;case 12:return Xe(e,t,t.pendingProps.children,s),t.child;case 10:e:{if(o=t.type._context,l=t.pendingProps,u=t.memoizedProps,p=l.value,he(ri,o._currentValue),o._currentValue=p,u!==null)if(kt(u.value,p)){if(u.children===l.children&&!tt.current){t=Gt(e,t,s);break e}}else for(u=t.child,u!==null&&(u.return=t);u!==null;){var w=u.dependencies;if(w!==null){p=u.child;for(var x=w.firstContext;x!==null;){if(x.context===o){if(u.tag===1){x=Yt(-1,s&-s),x.tag=2;var C=u.updateQueue;if(C!==null){C=C.shared;var R=C.pending;R===null?x.next=x:(x.next=R.next,R.next=x),C.pending=x}}u.lanes|=s,x=u.alternate,x!==null&&(x.lanes|=s),sa(u.return,s,t),w.lanes|=s;break}x=x.next}}else if(u.tag===10)p=u.type===t.type?null:u.child;else if(u.tag===18){if(p=u.return,p===null)throw Error(i(341));p.lanes|=s,w=p.alternate,w!==null&&(w.lanes|=s),sa(p,s,t),p=u.sibling}else p=u.child;if(p!==null)p.return=u;else for(p=u;p!==null;){if(p===t){p=null;break}if(u=p.sibling,u!==null){u.return=p.return,p=u;break}p=p.return}u=p}Xe(e,t,l.children,s),t=t.child}return t;case 9:return l=t.type,o=t.pendingProps.children,sr(t,s),l=gt(l),o=o(l),t.flags|=1,Xe(e,t,o,s),t.child;case 14:return o=t.type,l=Pt(o,t.pendingProps),l=Pt(o.type,l),Ad(e,t,o,l,s);case 15:return Rd(e,t,t.type,t.pendingProps,s);case 17:return o=t.type,l=t.pendingProps,l=t.elementType===o?l:Pt(o,l),mi(e,t),t.tag=1,nt(o)?(e=!0,Xs(t)):e=!1,sr(t,s),Td(t,o,l),xa(t,o,l,s),ka(null,t,o,!0,e,s);case 19:return Ud(e,t,s);case 22:return Fd(e,t,s)}throw Error(i(156,t.tag))};function df(e,t){return qu(e,t)}function my(e,t,s,o){this.tag=e,this.key=s,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function wt(e,t,s,o){return new my(e,t,s,o)}function Wa(e){return e=e.prototype,!(!e||!e.isReactComponent)}function gy(e){if(typeof e=="function")return Wa(e)?1:0;if(e!=null){if(e=e.$$typeof,e===We)return 11;if(e===lt)return 14}return 2}function gn(e,t){var s=e.alternate;return s===null?(s=wt(e.tag,t,e.key,e.mode),s.elementType=e.elementType,s.type=e.type,s.stateNode=e.stateNode,s.alternate=e,e.alternate=s):(s.pendingProps=t,s.type=e.type,s.flags=0,s.subtreeFlags=0,s.deletions=null),s.flags=e.flags&14680064,s.childLanes=e.childLanes,s.lanes=e.lanes,s.child=e.child,s.memoizedProps=e.memoizedProps,s.memoizedState=e.memoizedState,s.updateQueue=e.updateQueue,t=e.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},s.sibling=e.sibling,s.index=e.index,s.ref=e.ref,s}function Pi(e,t,s,o,l,u){var p=2;if(o=e,typeof e=="function")Wa(e)&&(p=1);else if(typeof e=="string")p=5;else e:switch(e){case oe:return Nn(s.children,l,u,t);case ee:p=8,l|=8;break;case ve:return e=wt(12,s,t,l|2),e.elementType=ve,e.lanes=u,e;case He:return e=wt(13,s,t,l),e.elementType=He,e.lanes=u,e;case at:return e=wt(19,s,t,l),e.elementType=at,e.lanes=u,e;case _e:return Ci(s,l,u,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Pe:p=10;break e;case _t:p=9;break e;case We:p=11;break e;case lt:p=14;break e;case Ue:p=16,o=null;break e}throw Error(i(130,e==null?e:typeof e,""))}return t=wt(p,s,t,l),t.elementType=e,t.type=o,t.lanes=u,t}function Nn(e,t,s,o){return e=wt(7,e,o,t),e.lanes=s,e}function Ci(e,t,s,o){return e=wt(22,e,o,t),e.elementType=_e,e.lanes=s,e.stateNode={isHidden:!1},e}function Ha(e,t,s){return e=wt(6,e,null,t),e.lanes=s,e}function $a(e,t,s){return t=wt(4,e.children!==null?e.children:[],e.key,t),t.lanes=s,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function yy(e,t,s,o,l){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=wo(0),this.expirationTimes=wo(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=wo(0),this.identifierPrefix=o,this.onRecoverableError=l,this.mutableSourceEagerHydrationData=null}function Ya(e,t,s,o,l,u,p,w,x){return e=new yy(e,t,s,w,x),t===1?(t=1,u===!0&&(t|=8)):t=0,u=wt(3,null,null,t),e.current=u,u.stateNode=e,u.memoizedState={element:o,isDehydrated:s,cache:null,transitions:null,pendingSuspenseBoundaries:null},oa(u),e}function vy(e,t,s){var o=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ne,key:o==null?null:""+o,children:e,containerInfo:t,implementation:s}}function ff(e){if(!e)return an;e=e._reactInternals;e:{if(_n(e)!==e||e.tag!==1)throw Error(i(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(nt(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(i(171))}if(e.tag===1){var s=e.type;if(nt(s))return Oc(e,s,t)}return t}function pf(e,t,s,o,l,u,p,w,x){return e=Ya(s,o,!0,e,l,u,p,w,x),e.context=ff(null),s=e.current,o=Ze(),l=hn(s),u=Yt(o,l),u.callback=t??null,cn(s,u,l),e.current.lanes=l,jr(e,l,o),it(e,o),e}function Ei(e,t,s,o){var l=t.current,u=Ze(),p=hn(l);return s=ff(s),t.context===null?t.context=s:t.pendingContext=s,t=Yt(u,p),t.payload={element:e},o=o===void 0?null:o,o!==null&&(t.callback=o),e=cn(l,t,p),e!==null&&(jt(e,l,p,u),ii(e,l,p)),p}function ji(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function hf(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var s=e.retryLane;e.retryLane=s!==0&&s<t?s:t}}function Ga(e,t){hf(e,t),(e=e.alternate)&&hf(e,t)}function wy(){return null}var mf=typeof reportError=="function"?reportError:function(e){console.error(e)};function Ka(e){this._internalRoot=e}Di.prototype.render=Ka.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));Ei(e,t,null,null)},Di.prototype.unmount=Ka.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;An(function(){Ei(null,e,null,null)}),t[Bt]=null}};function Di(e){this._internalRoot=e}Di.prototype.unstable_scheduleHydration=function(e){if(e){var t=Xu();e={blockedOn:null,target:e,priority:t};for(var s=0;s<tn.length&&t!==0&&t<tn[s].priority;s++);tn.splice(s,0,e),s===0&&ec(e)}};function Qa(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Ai(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function gf(){}function xy(e,t,s,o,l){if(l){if(typeof o=="function"){var u=o;o=function(){var C=ji(p);u.call(C)}}var p=pf(t,o,e,0,null,!1,!1,"",gf);return e._reactRootContainer=p,e[Bt]=p.current,qr(e.nodeType===8?e.parentNode:e),An(),p}for(;l=e.lastChild;)e.removeChild(l);if(typeof o=="function"){var w=o;o=function(){var C=ji(x);w.call(C)}}var x=Ya(e,0,!1,null,null,!1,!1,"",gf);return e._reactRootContainer=x,e[Bt]=x.current,qr(e.nodeType===8?e.parentNode:e),An(function(){Ei(t,x,s,o)}),x}function Ri(e,t,s,o,l){var u=s._reactRootContainer;if(u){var p=u;if(typeof l=="function"){var w=l;l=function(){var x=ji(p);w.call(x)}}Ei(t,p,e,l)}else p=xy(s,t,e,l,o);return ji(p)}Ku=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var s=Er(t.pendingLanes);s!==0&&(xo(t,s|1),it(t,je()),(ae&6)===0&&(ur=je()+500,ln()))}break;case 13:An(function(){var o=$t(e,1);if(o!==null){var l=Ze();jt(o,e,1,l)}}),Ga(e,1)}},So=function(e){if(e.tag===13){var t=$t(e,134217728);if(t!==null){var s=Ze();jt(t,e,134217728,s)}Ga(e,134217728)}},Qu=function(e){if(e.tag===13){var t=hn(e),s=$t(e,t);if(s!==null){var o=Ze();jt(s,e,t,o)}Ga(e,t)}},Xu=function(){return fe},Zu=function(e,t){var s=fe;try{return fe=e,t()}finally{fe=s}},po=function(e,t,s){switch(t){case"input":if(so(e,s),t=s.name,s.type==="radio"&&t!=null){for(s=e;s.parentNode;)s=s.parentNode;for(s=s.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<s.length;t++){var o=s[t];if(o!==e&&o.form===e.form){var l=Ks(o);if(!l)throw Error(i(90));_u(o),so(o,l)}}}break;case"textarea":Cu(e,s);break;case"select":t=s.value,t!=null&&Un(e,!!s.multiple,t,!1)}},Mu=za,Vu=An;var Sy={usingClientEntryPoint:!1,Events:[$r,Qn,Ks,Nu,Lu,za]},os={findFiberByHostInstance:Tn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},_y={bundleType:os.bundleType,version:os.version,rendererPackageName:os.rendererPackageName,rendererConfig:os.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:B.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=zu(e),e===null?null:e.stateNode},findFiberByHostInstance:os.findFiberByHostInstance||wy,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Fi=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Fi.isDisabled&&Fi.supportsFiber)try{Ds=Fi.inject(_y),Nt=Fi}catch{}}return ot.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Sy,ot.createPortal=function(e,t){var s=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Qa(t))throw Error(i(200));return vy(e,t,null,s)},ot.createRoot=function(e,t){if(!Qa(e))throw Error(i(299));var s=!1,o="",l=mf;return t!=null&&(t.unstable_strictMode===!0&&(s=!0),t.identifierPrefix!==void 0&&(o=t.identifierPrefix),t.onRecoverableError!==void 0&&(l=t.onRecoverableError)),t=Ya(e,1,!1,null,null,s,!1,o,l),e[Bt]=t.current,qr(e.nodeType===8?e.parentNode:e),new Ka(t)},ot.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(i(188)):(e=Object.keys(e).join(","),Error(i(268,e)));return e=zu(t),e=e===null?null:e.stateNode,e},ot.flushSync=function(e){return An(e)},ot.hydrate=function(e,t,s){if(!Ai(t))throw Error(i(200));return Ri(null,e,t,!0,s)},ot.hydrateRoot=function(e,t,s){if(!Qa(e))throw Error(i(405));var o=s!=null&&s.hydratedSources||null,l=!1,u="",p=mf;if(s!=null&&(s.unstable_strictMode===!0&&(l=!0),s.identifierPrefix!==void 0&&(u=s.identifierPrefix),s.onRecoverableError!==void 0&&(p=s.onRecoverableError)),t=pf(t,null,e,1,s??null,l,!1,u,p),e[Bt]=t.current,qr(e),o)for(e=0;e<o.length;e++)s=o[e],l=s._getVersion,l=l(s._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[s,l]:t.mutableSourceEagerHydrationData.push(s,l);return new Di(t)},ot.render=function(e,t,s){if(!Ai(t))throw Error(i(200));return Ri(null,e,t,!1,s)},ot.unmountComponentAtNode=function(e){if(!Ai(e))throw Error(i(40));return e._reactRootContainer?(An(function(){Ri(null,null,e,!1,function(){e._reactRootContainer=null,e[Bt]=null})}),!0):!1},ot.unstable_batchedUpdates=za,ot.unstable_renderSubtreeIntoContainer=function(e,t,s,o){if(!Ai(s))throw Error(i(200));if(e==null||e._reactInternals===void 0)throw Error(i(38));return Ri(e,t,s,!1,o)},ot.version="18.3.1-next-f1338f8080-20240426",ot}var kf;function Dy(){if(kf)return Ja.exports;kf=1;function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(r){console.error(r)}}return n(),Ja.exports=jy(),Ja.exports}var bf;function Ay(){if(bf)return Ni;bf=1;var n=Dy();return Ni.createRoot=n.createRoot,Ni.hydrateRoot=n.hydrateRoot,Ni}var Ry=Ay(),X=Hl();/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fy=n=>n.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Ny=n=>n.replace(/^([A-Z])|[\s-_]+(\w)/g,(r,i,a)=>a?a.toUpperCase():i.toLowerCase()),Pf=n=>{const r=Ny(n);return r.charAt(0).toUpperCase()+r.slice(1)},zp=(...n)=>n.filter((r,i,a)=>!!r&&r.trim()!==""&&a.indexOf(r)===i).join(" ").trim();/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ly={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const My=X.forwardRef(({color:n="currentColor",size:r=24,strokeWidth:i=2,absoluteStrokeWidth:a,className:c="",children:f,iconNode:d,...h},m)=>X.createElement("svg",{ref:m,...Ly,width:r,height:r,stroke:n,strokeWidth:a?Number(i)*24/Number(r):i,className:zp("lucide",c),...h},[...d.map(([y,g])=>X.createElement(y,g)),...Array.isArray(f)?f:[f]]));/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Se=(n,r)=>{const i=X.forwardRef(({className:a,...c},f)=>X.createElement(My,{ref:f,iconNode:r,className:zp(`lucide-${Fy(Pf(n))}`,`lucide-${n}`,a),...c}));return i.displayName=Pf(n),i};/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vy=[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]],Iy=Se("arrow-down",Vy);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oy=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],Uy=Se("arrow-right",Oy);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zy=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],By=Se("book-open",zy);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qy=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Bp=Se("check",qy);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wy=[["path",{d:"M21.801 10A10 10 0 1 1 17 3.335",key:"yps3ct"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]],xl=Se("circle-check-big",Wy);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hy=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]],$y=Se("circle-x",Hy);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yy=[["polyline",{points:"16 18 22 12 16 6",key:"z7tu5w"}],["polyline",{points:"8 6 2 12 8 18",key:"1eg1df"}]],Qt=Se("code",Yy);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gy=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],Ky=Se("copy",Gy);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qy=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]],Xy=Se("database",Qy);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zy=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],Jy=Se("eye",Zy);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const e0=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]],t0=Se("globe",e0);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const n0=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]],Sl=Se("lightbulb",n0);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r0=[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]],s0=Se("moon",r0);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i0=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],o0=Se("play",i0);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a0=[["path",{d:"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z",key:"m3kijz"}],["path",{d:"m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z",key:"1fmvmk"}],["path",{d:"M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0",key:"1f8sc4"}],["path",{d:"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5",key:"qeys4"}]],Hi=Se("rocket",a0);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l0=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]],nl=Se("shield",l0);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u0=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],c0=Se("sparkles",u0);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d0=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],$l=Se("star",d0);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f0=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],p0=Se("sun",f0);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h0=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]],m0=Se("target",h0);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g0=[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6",key:"17hqa7"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18",key:"lmptdp"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22",key:"1nw9bq"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22",key:"1np0yb"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z",key:"u46fv3"}]],y0=Se("trophy",g0);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v0=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",key:"cbrjhi"}]],w0=Se("wrench",v0);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x0=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],S0=Se("x",x0);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _0=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],cs=Se("zap",_0);function T0({currentTopic:n,setCurrentTopic:r,darkMode:i}){const a=[{id:"1",name:"Introduction to Django",icon:By,emoji:"🎯"},{id:"2",name:"Environment Setup",icon:w0,emoji:"🛠️"},{id:"3",name:"Project & App Structure",icon:Qt,emoji:"📁"},{id:"4",name:"URL Configuration & Views",icon:t0,emoji:"🌐"},{id:"5",name:"Django Templates",icon:Qt,emoji:"🎨"},{id:"6",name:"Models & ORM",icon:Xy,emoji:"💾"},{id:"7",name:"Admin Panel",icon:nl,emoji:"👑"},{id:"8",name:"Django Forms",icon:Qt,emoji:"📝"},{id:"9",name:"Authentication",icon:nl,emoji:"🔐"},{id:"10",name:"Sessions & Messages",icon:cs,emoji:"💬"},{id:"11",name:"File & Image Handling",icon:Qt,emoji:"📷"},{id:"12",name:"Class Based Views",icon:Qt,emoji:"🏗️"},{id:"13",name:"Middleware",icon:cs,emoji:"⚙️"},{id:"14",name:"Signals",icon:cs,emoji:"📡"},{id:"15",name:"Django REST Framework",icon:Hi,emoji:"🚀"},{id:"16",name:"Security",icon:nl,emoji:"🛡️"},{id:"17",name:"Testing & Debugging",icon:Qt,emoji:"🐛"},{id:"18",name:"Deployment",icon:Hi,emoji:"🌍"},{id:"19",name:"Practice Projects",icon:Qt,emoji:"🎮"}];return v.jsx("aside",{className:`w-80 ${i?"bg-gray-800 border-gray-700":"bg-white border-gray-200"} border-r overflow-y-auto`,children:v.jsxs("div",{className:"p-6",children:[v.jsxs("div",{className:"flex items-center gap-3 mb-8",children:[v.jsx("div",{className:"text-4xl",children:"🐍"}),v.jsxs("div",{children:[v.jsx("h1",{className:`text-xl ${i?"text-white":"text-gray-900"}`,children:"Django Academy"}),v.jsx("p",{className:`text-sm ${i?"text-gray-400":"text-gray-600"}`,children:"For Young Coders!"})]})]}),v.jsx("nav",{className:"space-y-1",children:a.map(c=>v.jsxs("button",{onClick:()=>r(c.id),className:`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${n===c.id?i?"bg-green-600 text-white shadow-lg shadow-green-600/50":"bg-green-500 text-white shadow-lg":i?"text-gray-300 hover:bg-gray-700":"text-gray-700 hover:bg-gray-100"}`,children:[v.jsx("span",{className:"text-xl",children:c.emoji}),v.jsx("span",{className:"text-sm flex-1 text-left",children:c.name})]},c.id))})]})})}function k0({darkMode:n,setDarkMode:r}){return v.jsx("header",{className:`${n?"bg-gray-800 border-gray-700":"bg-white border-gray-200"} border-b px-8 py-4`,children:v.jsxs("div",{className:"flex items-center justify-between",children:[v.jsxs("div",{children:[v.jsx("h2",{className:`text-2xl ${n?"text-white":"text-gray-900"}`,children:"Learn Django - The Fun Way! 🎉"}),v.jsx("p",{className:`text-sm ${n?"text-gray-400":"text-gray-600"}`,children:"Build amazing websites like a pro!"})]}),v.jsx("button",{onClick:()=>r(!n),className:`p-3 rounded-full transition-all duration-300 ${n?"bg-gray-700 text-yellow-400 hover:bg-gray-600":"bg-gray-200 text-gray-800 hover:bg-gray-300"}`,children:n?v.jsx(p0,{size:24}):v.jsx(s0,{size:24})})]})})}const b0={1:{title:"Introduction to Django",subtitle:"Meet your new best friend for building websites!",emoji:"🎯",realWorldExample:"Think of Django like LEGO blocks for websites! Just like you use LEGO to build amazing castles and spaceships, Django helps programmers build cool websites like Instagram, YouTube, and Pinterest! 🏰🚀",quickTip:"Django is written in Python - a language that reads almost like English! If you can read, you can learn Django! 🐍",sections:[{heading:"🤔 What is Django?",content:"Django is a free and super powerful tool that helps people build websites really fast! It's like a magical toolbox full of ready-made pieces that work together perfectly.",points:["Created by awesome developers who wanted to make web development easier","Used by big companies like Instagram, Spotify, and NASA!","It's completely FREE and anyone can use it","Has a huge community of friendly developers ready to help"]},{heading:"🌟 Why Django is Awesome!",content:"Imagine you want to build a treehouse. You could cut down trees, make planks, and build everything from scratch... OR you could use a kit with pre-made walls, floors, and a roof! Django is like that kit but for websites!",points:["⚡ Super Fast: Build websites in days, not months!","🔒 Extra Safe: Django protects your website from bad guys automatically","📦 Batteries Included: Comes with everything you need built-in","🌍 Works Everywhere: From small blogs to giant social networks","🎓 Easy to Learn: Perfect for beginners and loved by experts"]},{heading:"🎁 Django Features (Cool Stuff Inside!)",content:"Django comes with so many helpful features, it's like getting a Swiss Army knife for coding!",points:["🎨 Admin Panel: A ready-made control center for your website","🔐 User Accounts: Login, logout, and password features built-in","💾 Database Magic: Store information without learning complicated database stuff","🛡️ Security Shield: Keeps hackers away automatically","📱 URL Routing: Helps people navigate your website smoothly","🖼️ Template System: Make beautiful pages easily"]},{heading:"🏗️ MVT Architecture (How Django Thinks)",content:"Django organizes websites using a pattern called MVT. Think of it like organizing your bedroom into three zones:",points:["📊 M = Models (The Toy Box): Where you keep all your data stored neatly","👀 V = Views (The Play Area): Where the action happens - this is your brain!","🎨 T = Templates (The Decorations): How everything looks on your walls"],code:`# Think of MVT like making a sandwich!

# MODEL (Ingredients) 🥪
class Sandwich:
    bread = "Wheat"
    cheese = "Cheddar"
    veggies = ["Lettuce", "Tomato"]

# VIEW (Recipe/Instructions) 👨‍🍳
def make_sandwich(request):
    ingredients = Sandwich()
    return show_sandwich(ingredients)

# TEMPLATE (How it looks on the plate) 🍽️
# Shows the beautiful sandwich to eat!`,language:"python",note:"Every Django website uses this MVT pattern. Once you understand it, you can build ANYTHING!"},{heading:"🆚 Django vs Other Frameworks",content:"How does Django compare to other website-building tools?",points:["🐍 Django (Python): Like a complete LEGO set with instructions - everything included!","🟢 Node.js/Express: Like loose LEGO bricks - more freedom but you build more yourself","💎 Ruby on Rails: Django's cousin - similar but uses Ruby language instead","⚛️ React/Vue: These are just for the front (what you see), Django does everything!"],note:"Django is perfect for beginners because it makes decisions for you, so you can focus on being creative! 🎨"}],challenge:'Name 3 famous websites that use Django. (Hint: One rhymes with "Insta-jam"! 📸)'},2:{title:"Environment Setup",subtitle:"Let's prepare your coding playground!",emoji:"🛠️",realWorldExample:"Setting up Django is like preparing your art studio before painting. You need your easel (computer), paints (Python), brushes (Django), and a canvas (project folder). Once everything is ready, you can create masterpieces! 🎨",quickTip:"Always use a virtual environment - it's like having a separate backpack for each project so things don't get mixed up! 🎒",sections:[{heading:"1️⃣ Installing Python",content:"Before Django, we need Python! Python is the language Django speaks.",points:["Visit python.org and download Python (version 3.8 or newer)",'During installation, CHECK the box that says "Add Python to PATH"',"This is super important - like telling your computer where Python lives!"],code:`# After installing, test if Python works:
# Open Terminal (Mac/Linux) or Command Prompt (Windows)

python --version
# Should show: Python 3.x.x

# or try:
python3 --version`,language:"bash"},{heading:"2️⃣ Creating a Virtual Environment",content:"A virtual environment is like a bubble for your project - it keeps all your tools separate and organized!",code:`# Step 1: Create a new folder for your project
mkdir my_awesome_project
cd my_awesome_project

# Step 2: Create a virtual environment named 'venv'
python -m venv venv

# What just happened? 🤔
# Python created a special folder with its own copy of tools!`,language:"bash",note:'The first "venv" is the command, the second "venv" is the name. You can name it anything like "myenv" or "django_env"!'},{heading:"3️⃣ Activating Your Virtual Environment",content:`Now we need to "turn on" our virtual environment. It's like flipping a light switch! 💡`,code:`# On Windows:
venv\\Scripts\\activate

# On Mac/Linux:
source venv/bin/activate

# You'll see (venv) appear at the start of your command line
# That means it's working! 🎉

# Like this:
# (venv) C:\\Users\\YourName\\my_awesome_project>`,language:"bash",note:"If you see (venv) at the beginning of your terminal, you're inside the bubble! If not, activation didn't work."},{heading:"4️⃣ Installing Django",content:"Now for the exciting part - let's install Django! This is like downloading a video game! 🎮",code:`# Make sure your virtual environment is activated first!
# You should see (venv) in your terminal

pip install django

# Wait a few seconds... Django is downloading!

# Check if Django installed correctly:
django-admin --version

# Should show something like: 5.0.0`,language:"bash",note:`"pip" is Python's app store! It downloads and installs Python tools for you automatically.`},{heading:"5️⃣ Creating Your First Django Project",content:"Time to create your very first Django project! This is like creating a new Minecraft world! 🌍",code:`# Create a new Django project named 'mysite'
django-admin startproject mysite

# This creates a folder called 'mysite' with magic files inside!

# Go inside your new project:
cd mysite

# Look at what's inside:
# On Windows: dir
# On Mac/Linux: ls`,language:"bash"},{heading:"6️⃣ Running the Development Server",content:"Let's start your website and see it in action! This is the moment you've been waiting for! 🚀",code:`# Make sure you're in the mysite folder
# (The one with manage.py inside)

python manage.py runserver

# You should see:
# Starting development server at http://127.0.0.1:8000/
# Quit the server with CTRL-BREAK (Windows) or CONTROL-C (Mac/Linux)`,language:"bash",note:"Open your web browser and go to http://127.0.0.1:8000/ - You should see a Django welcome page with a rocket! 🚀"},{heading:"7️⃣ Django Project Structure",content:"Let's explore the files Django created for you! Each file has a special job:",points:["📁 mysite/ (outer folder): Your project's home - everything lives here","🐍 manage.py: Your magic wand! Use this to control Django","📁 mysite/ (inner folder): Your project's brain - important settings","⚙️ settings.py: All the settings and configurations","🌐 urls.py: The map of your website (where pages live)","🚀 wsgi.py & asgi.py: Help launch your website to the world","💾 db.sqlite3: Your database (appears after first run)"],code:`mysite/                   # Your project folder
├── manage.py            # Django's control panel
├── mysite/              # Project configuration
│   ├── __init__.py      # Makes this a Python package
│   ├── settings.py      # All project settings
│   ├── urls.py          # URL routes (like a map)
│   ├── asgi.py          # For advanced deployment
│   └── wsgi.py          # For advanced deployment
└── db.sqlite3           # Your database`,language:"text"}],challenge:"Can you start your Django server and find the rocket? 🚀 Take a screenshot and show someone!"},3:{title:"Django Project & App Structure",subtitle:"Understanding how Django organizes everything!",emoji:"📁",realWorldExample:"Think of a Django project like a school 🏫. The school (project) has many classrooms (apps). Each classroom teaches something different - math, science, art. Similarly, a Django project has different apps for different features like users, blog posts, or shopping cart! 📚",quickTip:"One project, many apps! Keep each app focused on one thing - just like each classroom focuses on one subject! 🎯",sections:[{heading:"🏫 Project vs App - What's the Difference?",content:"This is super important to understand! Let's break it down:",points:["🏢 PROJECT = The entire website (like YouTube itself)","📦 APP = One feature of the website (like Comments, Videos, Users)","One project can have MANY apps working together","Apps are reusable - you can use them in different projects!","Think: Project = Pizza, Apps = Toppings! 🍕"],code:`# Real Example: Instagram
instagram_project/              # The whole Instagram
├── users/                      # App for user profiles
├── photos/                     # App for photo uploads
├── messages/                   # App for direct messages
├── stories/                    # App for stories
└── likes/                      # App for likes & comments

# Each app does ONE thing really well!`,language:"text"},{heading:"🎨 Creating Your First App",content:"Let's create an app! Remember: make sure your server is stopped first (Press Ctrl+C)",code:`# Stop the server first (Ctrl+C)
# Make sure you're in the project folder (where manage.py is)

python manage.py startapp blog

# This creates a new folder called 'blog' with files inside!

# Now let's see what it created:`,language:"bash"},{heading:"📂 Understanding App Structure",content:"Django created several files in your app folder. Let's learn what each one does!",points:["📄 __init__.py: Tells Python this is a package (leave it empty)","🎮 admin.py: Controls your admin panel (like a control room)","📱 apps.py: App configuration (settings for this app)","💾 models.py: Database tables (where you store data)","🧪 tests.py: For testing your code (make sure it works)","👁️ views.py: The brain - handles requests and responses","📁 migrations/: Tracks database changes (auto-generated)"],code:`blog/                        # Your new app!
├── __init__.py             # Makes it a Python package
├── admin.py                # Register models for admin panel
├── apps.py                 # App configuration
├── models.py               # Database models (tables)
├── tests.py                # Write tests here
├── views.py                # Your functions/logic
└── migrations/             # Database history
    └── __init__.py`,language:"text"},{heading:"🔧 Understanding settings.py",content:"The settings.py file is like your project's control panel! Let's look at important parts:",code:`# File: mysite/settings.py

# Super secret key - keeps your site safe! 🔐
SECRET_KEY = 'django-insecure-xyz123...'

# Is this in testing mode? (True) or live on internet? (False)
DEBUG = True  # Shows detailed errors - helpful for learning!

# Who can visit your site?
ALLOWED_HOSTS = []  # Empty = only you on your computer

# All the apps in your project (built-in + yours)
INSTALLED_APPS = [
    'django.contrib.admin',      # Admin panel
    'django.contrib.auth',       # User accounts
    'django.contrib.contenttypes',
    'django.contrib.sessions',   # Remember logged in users
    'django.contrib.messages',   # Flash messages
    'django.contrib.staticfiles', # CSS, JavaScript, images
    # Your apps go here! 👇
    'blog',  # Add your app!
]

# Database settings
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.sqlite3',
        'NAME': BASE_DIR / 'db.sqlite3',  # Database file
    }
}

# Language and timezone
LANGUAGE_CODE = 'en-us'
TIME_ZONE = 'UTC'  # Can change to 'America/New_York', etc.`,language:"python",note:"After creating an app, you MUST add it to INSTALLED_APPS in settings.py! Otherwise Django won't know it exists! 🎯"},{heading:"🗺️ Understanding urls.py",content:"The urls.py file is like a map of your website! It tells Django which page to show for each URL.",code:`# File: mysite/urls.py

from django.contrib import admin
from django.urls import path

# URL patterns - like a map 🗺️
urlpatterns = [
    # When someone visits /admin/, show the admin page
    path('admin/', admin.site.urls),
    
    # We'll add more paths here later!
    # path('blog/', include('blog.urls')),  # Blog pages
    # path('about/', about_view),            # About page
]

# How it works:
# User types: yoursite.com/admin/
# Django looks at urls.py
# Finds matching path
# Shows the right page! 🎉`,language:"python"},{heading:"👁️ Understanding views.py",content:"Views are functions that handle what happens when someone visits a page. They're like the chef in a restaurant! 👨‍🍳",code:`# File: blog/views.py

from django.http import HttpResponse

# A simple view - like a recipe!
def home(request):
    # Someone asked for the home page
    # Let's give them something back!
    return HttpResponse("Hello! Welcome to my blog! 🎉")

# 'request' = what the visitor asked for
# 'HttpResponse' = your answer back to them

def about(request):
    return HttpResponse("This is the about page! 📝")

# Each view is like a different recipe
# Different page = different view function`,language:"python",note:"Views are the brain of your app! They decide what to show to visitors. 🧠"},{heading:"💾 Understanding models.py",content:"Models define your database tables. Think of them like Excel spreadsheets! 📊",code:`# File: blog/models.py

from django.db import models

# A model for blog posts
class Post(models.Model):
    title = models.CharField(max_length=200)  # Post title
    content = models.TextField()              # Post content
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return self.title  # Shows title in admin

# This creates a table with columns:
# - id (automatic)
# - title (text, max 200 characters)
# - content (long text)
# - created_at (date and time)`,language:"python"},{heading:"🎛️ Understanding admin.py",content:"The admin.py file lets you control your models from Django's built-in admin panel! It's like a control room! 🎮",code:`# File: blog/admin.py

from django.contrib import admin
from .models import Post

# Register your model to see it in admin panel
admin.site.register(Post)

# Now you can:
# - Add new blog posts
# - Edit existing posts  
# - Delete posts
# All from a beautiful interface! 🎨`,language:"python",note:"The admin panel is one of Django's superpowers! Most other frameworks make you build this yourself! 💪"},{heading:"⚙️ App Configuration (apps.py)",content:"Each app has a configuration file. Usually you don't need to change it, but it's good to know!",code:`# File: blog/apps.py

from django.apps import AppConfig

class BlogConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'blog'  # App name
    verbose_name = 'My Awesome Blog'  # Friendly name in admin
    
# This file helps Django understand your app's settings`,language:"python"}],challenge:'Create an app called "portfolio" that could show your artwork or projects! What models would you need? 🎨'},4:{title:"URL Configuration & Views",subtitle:"Building the roads and destinations of your website!",emoji:"🌐",realWorldExample:`URLs are like street addresses 🏠 and views are like the houses at those addresses! When you type "www.youtube.com/watch", the URL leads you to a view (function) that shows you a video. It's like following a map to find treasure! 🗺️💎`,quickTip:"Think: URL = Address, View = What happens when you visit that address! 🎯",sections:[{heading:"🚦 What is URL Routing?",content:'URL routing is like being a traffic controller! You tell Django: "When someone visits THIS address, show them THAT page"',points:["User types a URL in their browser","Django checks its urls.py file (the map)","Finds the matching pattern","Calls the right view function","View sends back a page to show!"],code:`# Think of it like a pizza delivery!

# 1. Customer calls: "123 Main Street" (URL)
# 2. You check your map (urls.py)
# 3. Find the address
# 4. Send the driver (view) with pizza (response)
# 5. Customer gets pizza! 🍕

# Same with websites:
www.mysite.com/home  →  calls home_view()  →  shows home page`,language:"text"},{heading:"🛤️ Creating URL Patterns with path()",content:"The path() function is how we create URL routes. Let's learn how to use it!",code:`# File: mysite/urls.py

from django.contrib import admin
from django.urls import path
from blog import views  # Import views from blog app

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', views.home),              # Home page (empty = root)
    path('about/', views.about),       # About page
    path('contact/', views.contact),   # Contact page
]

# How path() works:
# path('URL-pattern/', function_to_call, name='optional_name')

# Examples:
# User visits: yoursite.com/        → calls views.home
# User visits: yoursite.com/about/  → calls views.about`,language:"python",note:"Always end your URL patterns with a slash (/) - it's a Django best practice! 🎯"},{heading:"📦 Using include() for App URLs",content:"include() helps you organize URLs by app. Instead of putting all URLs in one file, each app gets its own!",code:`# File: mysite/urls.py (main URLs)

from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('blog/', include('blog.urls')),  # All blog URLs
    path('shop/', include('shop.urls')),  # All shop URLs
]

# Now create a urls.py file inside your blog app:
# File: blog/urls.py

from django.urls import path
from . import views

urlpatterns = [
    path('', views.blog_home),           # blog/
    path('post/<int:id>/', views.post),  # blog/post/1/
    path('about/', views.blog_about),    # blog/about/
]

# This keeps things organized! Each app controls its own URLs! 🗂️`,language:"python"},{heading:"👨‍💻 Function Based Views (FBV)",content:"Function Based Views are Python functions that handle web requests. They're the easiest to learn!",code:`# File: blog/views.py

from django.http import HttpResponse

# A simple view function
def home(request):
    """
    This function runs when someone visits the home page
    'request' contains info about the visitor
    """
    return HttpResponse("Welcome to my website! 🏠")

# View with HTML
def about(request):
    html = """
    <html>
        <head><title>About Me</title></head>
        <body>
            <h1>About Me! 😊</h1>
            <p>I love coding with Django!</p>
        </body>
    </html>
    """
    return HttpResponse(html)

# Every view must:
# 1. Take 'request' as first parameter
# 2. Return an HttpResponse (or similar)`,language:"python",note:'The "request" parameter contains everything about the visitor - what they clicked, their browser, and more! 🔍'},{heading:"📄 Using render() for Templates",content:"render() is a shortcut to show HTML templates. It's much better than writing HTML in views!",code:`# File: blog/views.py

from django.shortcuts import render

def home(request):
    # render(request, 'template_name.html', context_dictionary)
    context = {
        'title': 'Home Page',
        'message': 'Welcome to my awesome blog!',
        'user_name': 'Cool Coder',
    }
    return render(request, 'home.html', context)

# Create: blog/templates/home.html
"""
<html>
    <head><title>{{ title }}</title></head>
    <body>
        <h1>{{ message }}</h1>
        <p>Hello, {{ user_name }}! 👋</p>
    </body>
</html>
"""

# The context dictionary passes data to the template!
# {{ variable }} in template gets replaced with actual values`,language:"python"},{heading:"🔀 Redirects - Sending Users to Different Pages",content:"Sometimes you want to send visitors to a different page. That's called a redirect!",code:`# File: blog/views.py

from django.shortcuts import redirect

def old_page(request):
    # Redirect to new page!
    return redirect('/new-page/')

def after_login(request):
    # Redirect to home after someone logs in
    return redirect('home')  # Using URL name

# Another way - using reverse:
from django.urls import reverse

def profile_redirect(request):
    url = reverse('user-profile', args=[123])  # Build URL
    return redirect(url)

# Common redirect scenarios:
# - After form submission → redirect to success page
# - After login → redirect to dashboard  
# - Old URL → redirect to new URL`,language:"python",note:'Redirects are like signs that say "Go this way instead!" 👉 They help guide your users!'},{heading:"🔢 URL Parameters - Dynamic URLs",content:"URL parameters let you capture values from the URL. Like having variables in your addresses!",code:`# File: blog/urls.py

from django.urls import path
from . import views

urlpatterns = [
    # Capture a number (post ID)
    path('post/<int:post_id>/', views.post_detail),
    
    # Capture text (username)
    path('user/<str:username>/', views.user_profile),
    
    # Capture any slug (URL-friendly text)
    path('article/<slug:slug>/', views.article),
]

# File: blog/views.py

def post_detail(request, post_id):
    # post_id comes from URL!
    return HttpResponse(f"You're viewing post #{post_id}")

def user_profile(request, username):
    return HttpResponse(f"Profile of {username}")

# URL Types:
# <int:name> = numbers only (1, 2, 100)
# <str:name> = any text
# <slug:name> = letters, numbers, hyphens, underscores`,language:"python"},{heading:"❌ Handling 404 & 500 Errors",content:"404 = Page not found. 500 = Server error. Let's create custom error pages!",code:`# File: blog/views.py

from django.shortcuts import render

def custom_404(request, exception):
    """Shows when page doesn't exist"""
    return render(request, '404.html', status=404)

def custom_500(request):
    """Shows when server has problems"""
    return render(request, '500.html', status=500)

# File: mysite/urls.py
# Add these at the bottom:

handler404 = 'blog.views.custom_404'
handler500 = 'blog.views.custom_500'

# Create templates: 404.html and 500.html
"""
<!-- 404.html -->
<html>
    <body>
        <h1>Oops! Page not found! 🔍</h1>
        <p>Looks like this page went on vacation!</p>
    </body>
</html>
"""`,language:"python",note:"Custom error pages make your website look professional even when things go wrong! 🎨"},{heading:"🏷️ Naming URLs - Making Life Easier",content:"You can give URLs names, then reference them by name instead of hardcoding paths!",code:`# File: blog/urls.py

from django.urls import path
from . import views

app_name = 'blog'  # Namespace for these URLs

urlpatterns = [
    path('', views.home, name='home'),
    path('post/<int:id>/', views.post, name='post-detail'),
    path('about/', views.about, name='about'),
]

# In views:
from django.urls import reverse

def some_view(request):
    url = reverse('blog:post-detail', args=[5])
    # Returns: '/blog/post/5/'
    return redirect(url)

# In templates:
"""
<a href="{% url 'blog:home' %}">Home</a>
<a href="{% url 'blog:post-detail' 123 %}">Post 123</a>
"""

# Benefits:
# ✓ Change URLs in one place
# ✓ No broken links
# ✓ Easier to remember`,language:"python"}],challenge:"Create a URL that captures someone's favorite color and shows a page with that color! Example: /color/blue/ 🎨"},5:{title:"Django Templates (DTL)",subtitle:"Make your pages beautiful and dynamic!",emoji:"🎨",realWorldExample:'Templates are like Mad Libs! 📝 Remember those fun games where you fill in blanks? "The ___ cat jumped over the ___ moon!" Django templates work the same way - you create an HTML page with blanks, and Django fills them in with real data! 🌙✨',quickTip:"Templates let you write HTML once and reuse it everywhere with different data - like a cookie cutter making different flavored cookies! 🍪",sections:[{heading:"📋 Template Basics",content:"Django Template Language (DTL) lets you mix HTML with special Django code. It's like adding superpowers to HTML!",code:`<!-- File: blog/templates/hello.html -->

<html>
<head>
    <title>My First Template</title>
</head>
<body>
    <h1>Hello, World! 🌍</h1>
    
    <!-- This is regular HTML -->
    <p>This is a static paragraph.</p>
    
    <!-- This is Django template magic! -->
    <p>Today is {{ today }}</p>
    <p>You have {{ message_count }} messages!</p>
</body>
</html>

<!-- File: blog/views.py -->
from django.shortcuts import render
from datetime import date

def hello(request):
    context = {
        'today': date.today(),
        'message_count': 5,
    }
    return render(request, 'hello.html', context)`,language:"django",note:'Templates go in a "templates" folder inside your app! Django finds them automatically! 📁'},{heading:"📊 Template Variables",content:"Variables let you display data from Python in your HTML. Use double curly braces: {{ variable }}",code:`<!-- Different types of variables -->

<!-- Simple variable -->
<p>Name: {{ user_name }}</p>

<!-- Dictionary access -->
<p>Age: {{ user.age }}</p>
<p>City: {{ user.city }}</p>

<!-- List access -->
<p>First item: {{ my_list.0 }}</p>
<p>Second item: {{ my_list.1 }}</p>

<!-- Object methods (no parentheses!) -->
<p>Upper: {{ name.upper }}</p>
<p>Length: {{ items.count }}</p>

<!-- The Python view: -->
def example(request):
    context = {
        'user_name': 'Alex',
        'user': {'age': 10, 'city': 'New York'},
        'my_list': ['apple', 'banana', 'orange'],
        'name': 'django',
        'items': [1, 2, 3, 4, 5],
    }
    return render(request, 'example.html', context)`,language:"django"},{heading:"🎭 Template Filters",content:"Filters modify variables. They're like Instagram filters but for data! Use the pipe symbol: |",code:`<!-- Common Filters -->

<!-- Make text uppercase -->
<p>{{ name|upper }}</p>
<!-- "django" becomes "DJANGO" -->

<!-- Make text lowercase -->  
<p>{{ name|lower }}</p>

<!-- Capitalize first letter -->
<p>{{ name|capfirst }}</p>
<!-- "django" becomes "Django" -->

<!-- Capitalize all words -->
<p>{{ sentence|title }}</p>

<!-- Show default if empty -->
<p>{{ value|default:"No value" }}</p>

<!-- Truncate text -->
<p>{{ long_text|truncatewords:5 }}</p>
<!-- Shows only first 5 words -->

<!-- Date formatting -->
<p>{{ today|date:"F d, Y" }}</p>
<!-- "December 25, 2025" -->

<!-- Numbers -->
<p>{{ price|floatformat:2 }}</p>
<!-- Shows 2 decimal places -->

<!-- Length -->
<p>Items: {{ my_list|length }}</p>

<!-- Chain filters! -->
<p>{{ name|upper|truncatechars:5 }}</p>`,language:"django",note:"You can chain multiple filters together - they apply from left to right! 🔗"},{heading:"🔀 If Statements",content:"Use if statements to show different things based on conditions - like choosing your adventure! 🎮",code:`<!-- Basic if -->
{% if user_logged_in %}
    <p>Welcome back! 👋</p>
{% else %}
    <p>Please log in! 🔐</p>
{% endif %}

<!-- if with elif -->
{% if age < 13 %}
    <p>You're a kid! 🧒</p>
{% elif age < 20 %}
    <p>You're a teenager! 🎮</p>
{% else %}
    <p>You're an adult! 👨</p>
{% endif %}

<!-- Comparison operators -->
{% if score >= 90 %}
    <p>Grade: A+ 🌟</p>
{% elif score >= 80 %}
    <p>Grade: B 👍</p>
{% else %}
    <p>Keep trying! 💪</p>
{% endif %}

<!-- Logical operators -->
{% if user.is_active and user.is_verified %}
    <p>Full access granted! ✅</p>
{% endif %}

{% if is_weekend or is_holiday %}
    <p>Time to relax! 😎</p>
{% endif %}

<!-- Check if variable exists -->
{% if user_name %}
    <p>Hello, {{ user_name }}!</p>
{% endif %}`,language:"django"},{heading:"🔁 For Loops",content:"Loops repeat HTML for each item in a list - super useful for showing lists of things!",code:`<!-- Basic loop -->
<ul>
{% for fruit in fruits %}
    <li>{{ fruit }} 🍎</li>
{% endfor %}
</ul>

<!-- Loop with counter -->
{% for item in items %}
    <p>{{ forloop.counter }}. {{ item }}</p>
    <!-- Shows: 1. First, 2. Second, etc. -->
{% endfor %}

<!-- Loop with index (starts at 0) -->
{% for item in items %}
    <p>Index {{ forloop.counter0 }}: {{ item }}</p>
{% endfor %}

<!-- Check if first or last -->
{% for color in colors %}
    <span style="color: {{ color }};"
    {% if forloop.first %}
        class="first-item"
    {% endif %}
    {% if forloop.last %}
        class="last-item"
    {% endif %}
    >
    {{ color }}
    </span>
{% endfor %}

<!-- Empty list handling -->
{% for post in posts %}
    <h3>{{ post.title }}</h3>
{% empty %}
    <p>No posts yet! 📝</p>
{% endfor %}

<!-- Loop through dictionary -->
{% for key, value in user.items %}
    <p>{{ key }}: {{ value }}</p>
{% endfor %}`,language:"django",note:"forloop.counter, forloop.first, and forloop.last are special variables Django gives you! 🎁"},{heading:"🏗️ Template Inheritance",content:"This is SUPER powerful! Create a base template and extend it - like building with LEGO using the same base! 🧱",code:`<!-- File: templates/base.html (The foundation) -->
<!DOCTYPE html>
<html>
<head>
    <title>{% block title %}My Website{% endblock %}</title>
</head>
<body>
    <!-- Header (same on every page) -->
    <header>
        <h1>My Awesome Website! 🌟</h1>
        <nav>
            <a href="/">Home</a>
            <a href="/about/">About</a>
        </nav>
    </header>
    
    <!-- Main content (different on each page) -->
    <main>
        {% block content %}
        {% endblock %}
    </main>
    
    <!-- Footer (same on every page) -->
    <footer>
        <p>&copy; 2025 My Website</p>
    </footer>
</body>
</html>

<!-- File: templates/home.html (Uses the foundation) -->
{% extends 'base.html' %}

{% block title %}Home - My Website{% endblock %}

{% block content %}
    <h2>Welcome Home! 🏠</h2>
    <p>This is the home page content!</p>
{% endblock %}

<!-- File: templates/about.html -->
{% extends 'base.html' %}

{% block title %}About Us{% endblock %}

{% block content %}
    <h2>About Us 📖</h2>
    <p>We love Django!</p>
{% endblock %}`,language:"django"},{heading:"🎨 Static Files (CSS, JS, Images)",content:"Static files make your site look pretty! They're files that don't change - like CSS, JavaScript, and images.",code:`<!-- File: mysite/settings.py -->
# Add this at the bottom:

STATIC_URL = '/static/'
STATICFILES_DIRS = [BASE_DIR / 'static']

<!-- Create folder structure: -->
mysite/
├── static/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│   └── images/
│       └── logo.png

<!-- File: templates/base.html -->
{% load static %}

<!DOCTYPE html>
<html>
<head>
    <link rel="stylesheet" href="{% static 'css/style.css' %}">
</head>
<body>
    <img src="{% static 'images/logo.png' %}" alt="Logo">
    
    <script src="{% static 'js/script.js' %}"><\/script>
</body>
</html>

<!-- File: static/css/style.css -->
body {
    font-family: Arial, sans-serif;
    background: linear-gradient(to right, #667eea, #764ba2);
    color: white;
    padding: 20px;
}

h1 {
    text-align: center;
    font-size: 3em;
}`,language:"django",note:"Always use {% load static %} at the top of templates that use static files! 📌"},{heading:"🔗 Template Tags",content:"Special template tags that do powerful things! They use {% %} syntax.",code:`<!-- URL tag - create links safely -->
<a href="{% url 'home' %}">Home</a>
<a href="{% url 'post-detail' post.id %}">Read Post</a>

<!-- Include tag - include other templates -->
{% include 'navbar.html' %}
{% include 'components/card.html' with title="Hello" %}

<!-- With tag - create temporary variables -->
{% with total=items|length %}
    <p>Total items: {{ total }}</p>
{% endwith %}

<!-- Now tag - current date/time -->
<p>Today: {% now "F d, Y" %}</p>
<p>Time: {% now "H:i" %}</p>

<!-- Spaceless tag - remove whitespace -->
{% spaceless %}
    <ul>
        <li>Item 1</li>
        <li>Item 2</li>
    </ul>
{% endspaceless %}

<!-- Comment tag - won't show in HTML -->
{% comment %}
    This is a Django comment
    Won't appear in the page source
{% endcomment %}

<!-- Or single line: -->
{# This is also a comment #}

<!-- CSRF token - IMPORTANT for forms! -->
<form method="post">
    {% csrf_token %}
    <input type="text" name="username">
</form>`,language:"django"},{heading:"🎯 Template Best Practices",content:"Tips to make your templates awesome and organized!",points:["📁 Keep templates organized in folders by app","🏗️ Use base.html and extend it for consistency","🧩 Create reusable components with {% include %}","🎨 Keep logic simple - complex logic goes in views","📝 Use meaningful variable names","💬 Add comments to explain complex parts","🔒 Always use {% csrf_token %} in forms","🔗 Use {% url %} instead of hardcoding links","✨ Keep HTML semantic and accessible"],code:`<!-- Good template structure -->

templates/
├── base.html              # Main layout
├── components/            # Reusable pieces
│   ├── navbar.html
│   ├── footer.html
│   └── card.html
├── blog/                  # Blog templates
│   ├── home.html
│   ├── post_detail.html
│   └── post_list.html
└── users/                 # User templates
    ├── login.html
    └── profile.html`,language:"text"}],challenge:"Create a template that displays your favorite games in a list with colors! Use loops and if statements to make it interactive! 🎮"},6:{title:"Django Models & ORM",subtitle:"Store and organize your data like a pro!",emoji:"💾",realWorldExample:"Models are like organizing your toy collection! 🧸 Imagine you have a notebook where you write down each toy: its name, color, size, and where you keep it. Django models work the same way - they help you organize and store information in a database! 📔",quickTip:"ORM means you can talk to your database using Python instead of complicated database language. It's like having a translator! 🗣️",sections:[{heading:"🗄️ What is ORM?",content:"ORM stands for Object-Relational Mapping. It's Django's way of letting you work with databases using Python code instead of SQL!",points:["Write Python code, Django handles the database","No need to learn SQL (database language)","Works with different databases (SQLite, PostgreSQL, MySQL)","Safer and prevents common database errors","Like having a super smart assistant! 🤖"],code:`# Without ORM (SQL - complicated!)
SELECT * FROM users WHERE age > 10;

# With Django ORM (Python - easy!)
User.objects.filter(age__gt=10)

# See? Python is way easier to read! 🎉`,language:"python"},{heading:"📝 Creating Your First Model",content:"A model is a Python class that represents a database table. Each attribute is a column!",code:`# File: blog/models.py

from django.db import models

class BlogPost(models.Model):
    # Field types - different data types!
    title = models.CharField(max_length=200)  # Short text
    content = models.TextField()               # Long text
    author = models.CharField(max_length=100)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    views = models.IntegerField(default=0)     # Numbers
    is_published = models.BooleanField(default=False)
    
    def __str__(self):
        return self.title
    
    class Meta:
        ordering = ['-created_at']  # Newest first
        verbose_name = 'Blog Post'
        verbose_name_plural = 'Blog Posts'

# This creates a database table automatically! 🎉`,language:"python",note:"__str__ method returns what you see when you print the object. Very helpful! 👀"},{heading:"🎨 Field Types",content:"Django has many field types for different kinds of data. Choose the right one for your needs!",code:`# Common Field Types

# Text Fields
title = models.CharField(max_length=100)     # Short text (max length)
description = models.TextField()             # Long text (no limit)
slug = models.SlugField()                    # URL-friendly text

# Number Fields  
age = models.IntegerField()                  # Whole numbers
price = models.DecimalField(max_digits=10, decimal_places=2)
rating = models.FloatField()                 # Decimal numbers

# Date/Time Fields
birthday = models.DateField()                # Just date
event_time = models.DateTimeField()          # Date + time
duration = models.DurationField()            # Time period

# Boolean
is_active = models.BooleanField(default=True)

# Email and URL
email = models.EmailField()                  # Validates email
website = models.URLField()                  # Validates URL

# Files
profile_pic = models.ImageField(upload_to='profiles/')
document = models.FileField(upload_to='docs/')`,language:"python"},{heading:"🔨 Making Migrations",content:"After creating or changing models, you need to tell Django to update the database!",code:`# Step 1: Create migration files
python manage.py makemigrations

# Django says: "I found changes! Creating migration..."
# Creates a file in migrations/ folder

# Step 2: Apply migrations to database
python manage.py migrate

# Django says: "Applying changes to database..."
# Your database is now updated! ✅

# Check migration status
python manage.py showmigrations

# See migration SQL (optional)
python manage.py sqlmigrate blog 0001`,language:"bash",note:"Always run makemigrations then migrate after changing models! It's a two-step dance! 💃"},{heading:"✨ CRUD Operations",content:"CRUD = Create, Read, Update, Delete. The four basic operations you do with data!",code:`# File: views.py or Django shell

# CREATE - Adding new data 📝
# Method 1
post = BlogPost(title="My First Post", content="Hello World!")
post.save()

# Method 2 (recommended)
post = BlogPost.objects.create(
    title="My Second Post",
    content="This is awesome!",
    author="Alex"
)

# READ - Getting data 📖
# Get all posts
all_posts = BlogPost.objects.all()

# Get one specific post
post = BlogPost.objects.get(id=1)

# Filter posts
published_posts = BlogPost.objects.filter(is_published=True)
recent_posts = BlogPost.objects.filter(created_at__year=2025)

# UPDATE - Changing data ✏️
post = BlogPost.objects.get(id=1)
post.title = "Updated Title"
post.save()

# Or update multiple at once
BlogPost.objects.filter(author="Alex").update(is_published=True)

# DELETE - Removing data 🗑️
post = BlogPost.objects.get(id=1)
post.delete()

# Delete multiple
BlogPost.objects.filter(views=0).delete()`,language:"python"},{heading:"🔍 QuerySets & Filtering",content:"QuerySets let you search and filter data like a detective! 🕵️",code:`# QuerySet methods - chain them together!

# Exact match
BlogPost.objects.filter(author="Alex")

# Contains
BlogPost.objects.filter(title__contains="Django")
BlogPost.objects.filter(title__icontains="django")  # Case-insensitive

# Starts with / Ends with
BlogPost.objects.filter(title__startswith="How")
BlogPost.objects.filter(title__endswith="?")

# Greater than / Less than
BlogPost.objects.filter(views__gt=100)    # Greater than
BlogPost.objects.filter(views__gte=100)   # Greater than or equal
BlogPost.objects.filter(views__lt=50)     # Less than

# Range
BlogPost.objects.filter(views__range=(10, 100))

# Multiple conditions (AND)
BlogPost.objects.filter(author="Alex", is_published=True)

# OR conditions
from django.db.models import Q
BlogPost.objects.filter(Q(author="Alex") | Q(author="Sam"))

# Ordering
BlogPost.objects.order_by('-created_at')  # Newest first
BlogPost.objects.order_by('title')        # A to Z

# Limit results
BlogPost.objects.all()[:5]  # First 5 posts

# Count
BlogPost.objects.filter(is_published=True).count()

# Check if exists
exists = BlogPost.objects.filter(title="Test").exists()`,language:"python"},{heading:"🔗 Model Relationships",content:"Relationships connect models together, like friends holding hands! 🤝",code:`# File: models.py

# ONE TO MANY (ForeignKey)
# One author can have many posts
class Author(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()

class Post(models.Model):
    title = models.CharField(max_length=200)
    author = models.ForeignKey(Author, on_delete=models.CASCADE)
    # If author is deleted, delete their posts too

# Usage:
author = Author.objects.create(name="Alex")
post = Post.objects.create(title="Hello", author=author)
# Get all posts by an author
alex_posts = author.post_set.all()

# ONE TO ONE
# Each user has one profile
class User(models.Model):
    username = models.CharField(max_length=50)

class Profile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    bio = models.TextField()
    avatar = models.ImageField()

# MANY TO MANY
# Posts can have many tags, tags can be on many posts
class Tag(models.Model):
    name = models.CharField(max_length=50)

class Article(models.Model):
    title = models.CharField(max_length=200)
    tags = models.ManyToManyField(Tag)

# Usage:
article = Article.objects.create(title="Django Tips")
tag1 = Tag.objects.create(name="Python")
tag2 = Tag.objects.create(name="Web")
article.tags.add(tag1, tag2)`,language:"python",note:'on_delete=models.CASCADE means "if parent is deleted, delete children too!" 🗑️'}],challenge:"Create a model for your favorite video games with fields: name, genre, rating, and release_year! 🎮"}},P0={7:{title:"Django Admin Panel",subtitle:"Your website's super control center!",emoji:"👑",realWorldExample:"The admin panel is like the cockpit of a spaceship! 🚀 Astronauts have all the controls in one place to manage everything. Django admin gives you a beautiful interface to manage all your data without writing any code! 🎮",quickTip:"The admin panel comes FREE with Django - other frameworks make you build this yourself! It saves hundreds of hours! ⏰",sections:[{heading:"👤 Creating a Superuser",content:"First, you need an admin account - this is like becoming the captain of your ship!",code:`# Run this command in your terminal
python manage.py createsuperuser

# Django will ask you:
# Username: admin (or whatever you like)
# Email: your@email.com
# Password: ******** (type a strong password)
# Password (again): ********

# Success! Now you can log in! 🎉`,language:"bash",note:"Remember your password! Write it down somewhere safe! 📝"},{heading:"🌐 Accessing the Admin Panel",content:"Let's visit your new control center!",code:`# Make sure your server is running
python manage.py runserver

# Open your browser and go to:
http://127.0.0.1:8000/admin/

# You'll see a beautiful login page!
# Enter your superuser username and password

# Welcome to your admin panel! 🎊`,language:"bash",note:"The admin URL is /admin/ - keep it secret, keep it safe! 🔒"},{heading:"📝 Registering Models",content:"To manage your models in the admin, you need to register them!",code:`# File: blog/admin.py

from django.contrib import admin
from .models import Post, Author, Category

# Simple registration
admin.site.register(Post)
admin.site.register(Author)

# Now you can see and edit these in the admin! 🎉`,language:"python"},{heading:"✨ Customizing the Admin Display",content:"Make your admin panel look awesome with custom displays!",code:`# File: blog/admin.py

from django.contrib import admin
from .models import Post

class PostAdmin(admin.ModelAdmin):
    # What columns to show in the list
    list_display = ['title', 'author', 'created_at', 'is_published']
    
    # Add filters on the side
    list_filter = ['is_published', 'created_at', 'author']
    
    # Add search box
    search_fields = ['title', 'content', 'author']
    
    # Make some fields clickable
    list_display_links = ['title']
    
    # Edit directly in the list
    list_editable = ['is_published']
    
    # How many items per page
    list_per_page = 25
    
    # Order by newest first
    ordering = ['-created_at']
    
    # Read-only fields
    readonly_fields = ['created_at', 'updated_at']

# Register with customization
admin.site.register(Post, PostAdmin)`,language:"python",note:"list_display is like choosing which columns to show in Excel! 📊"},{heading:"🔍 Adding Search and Filters",content:"Help yourself find things quickly with search and filters!",code:`class PostAdmin(admin.ModelAdmin):
    # Search by these fields
    search_fields = ['title', 'content', 'author__name']
    # author__name searches in related Author model!
    
    # Filter sidebar options
    list_filter = [
        'is_published',
        'created_at',
        'category',
    ]
    
    # Date hierarchy navigation
    date_hierarchy = 'created_at'
    # Adds cool date navigation at top! 📅

admin.site.register(Post, PostAdmin)`,language:"python"},{heading:"📦 Organizing Form Fields",content:"Make your edit forms beautiful and organized!",code:`class PostAdmin(admin.ModelAdmin):
    # Group fields in the form
    fieldsets = [
        ('Post Information', {
            'fields': ['title', 'slug', 'content']
        }),
        ('Metadata', {
            'fields': ['author', 'category', 'tags']
        }),
        ('Publishing', {
            'fields': ['is_published', 'publish_date'],
            'classes': ['collapse']  # Make this section collapsible!
        }),
    ]
    
    # Or simple list
    fields = ['title', 'content', 'author', 'is_published']

admin.site.register(Post, PostAdmin)`,language:"python",note:"Fieldsets are like organizing your desk into sections - much neater! 🗂️"},{heading:"🎨 Inline Admin",content:"Edit related objects on the same page - super convenient!",code:`# File: blog/admin.py

from django.contrib import admin
from .models import Author, Post

# Inline for editing posts within author page
class PostInline(admin.TabularInline):  # or StackedInline
    model = Post
    extra = 1  # Number of empty forms to show
    fields = ['title', 'is_published']

class AuthorAdmin(admin.ModelAdmin):
    list_display = ['name', 'email']
    inlines = [PostInline]  # Add the inline!

admin.site.register(Author, AuthorAdmin)

# Now when you edit an author, you can add/edit their posts too! 🎉`,language:"python"},{heading:"🎭 Custom Actions",content:"Add custom buttons to perform bulk actions!",code:`class PostAdmin(admin.ModelAdmin):
    list_display = ['title', 'is_published']
    actions = ['make_published', 'make_draft']
    
    def make_published(self, request, queryset):
        # Publish selected posts
        count = queryset.update(is_published=True)
        self.message_user(request, f'{count} posts published! 🎉')
    make_published.short_description = 'Publish selected posts'
    
    def make_draft(self, request, queryset):
        count = queryset.update(is_published=False)
        self.message_user(request, f'{count} posts unpublished')
    make_draft.short_description = 'Unpublish selected posts'

admin.site.register(Post, PostAdmin)

# Select multiple posts and use the action dropdown! 🔽`,language:"python"},{heading:"🌈 Customizing Admin Site",content:"Make the admin panel truly yours!",code:`# File: mysite/urls.py

from django.contrib import admin

# Customize the admin site
admin.site.site_header = 'My Awesome Blog Admin 🎨'
admin.site.site_title = 'Blog Admin Portal'
admin.site.index_title = 'Welcome to Blog Administration'

urlpatterns = [
    path('admin/', admin.site.urls),
]

# Now your admin has a custom title and header! ✨`,language:"python",note:"Make it fun and personal - you'll see this page a lot! 🎨"}],challenge:"Register a model and customize it with list_display, search, and filters! Make it look amazing! 🌟"},8:{title:"Django Forms",subtitle:"Collect information from your users!",emoji:"📝",realWorldExample:"Forms are like order forms at a restaurant! 🍔 The waiter (form) asks you questions (fields), you fill them out, and your order goes to the kitchen (database). Django forms help you collect and validate information from users!",quickTip:"Django forms automatically prevent bad data and protect against attacks - like having a bouncer for your data! 🛡️",sections:[{heading:"📋 HTML Forms in Django",content:"Let's start with a simple HTML form and see how Django handles it!",code:`<!-- File: templates/contact.html -->
<form method="POST">
    {% csrf_token %}  <!-- SUPER IMPORTANT! Protects from attacks -->
    
    <label>Your Name:</label>
    <input type="text" name="name" required>
    
    <label>Your Email:</label>
    <input type="email" name="email" required>
    
    <label>Message:</label>
    <textarea name="message" required></textarea>
    
    <button type="submit">Send Message 📨</button>
</form>

# File: views.py
def contact(request):
    if request.method == 'POST':
        name = request.POST['name']
        email = request.POST['email']
        message = request.POST['message']
        print(f"Message from {name}: {message}")
        return HttpResponse("Thank you! 🎉")
    return render(request, 'contact.html')`,language:"django",note:"Never forget {% csrf_token %} in forms! It protects your site from bad guys! 🔒"},{heading:"🎨 Django Forms Class",content:"Django Forms classes make forms easier and safer!",code:`# File: blog/forms.py (create this file)

from django import forms

class ContactForm(forms.Form):
    name = forms.CharField(
        max_length=100,
        label='Your Name',
        widget=forms.TextInput(attrs={'placeholder': 'John Doe'})
    )
    email = forms.EmailField(
        label='Your Email',
        widget=forms.EmailInput(attrs={'placeholder': 'john@example.com'})
    )
    subject = forms.CharField(max_length=200)
    message = forms.CharField(
        widget=forms.Textarea(attrs={'rows': 5})
    )
    agree = forms.BooleanField(label='I agree to terms')

# File: views.py
from .forms import ContactForm

def contact(request):
    if request.method == 'POST':
        form = ContactForm(request.POST)
        if form.is_valid():  # Validates everything!
            name = form.cleaned_data['name']
            email = form.cleaned_data['email']
            # Process the data
            return HttpResponse("Success! 🎉")
    else:
        form = ContactForm()
    
    return render(request, 'contact.html', {'form': form})`,language:"python"},{heading:"🎯 Rendering Forms in Templates",content:"Django can render your forms automatically in different ways!",code:`<!-- File: templates/contact.html -->

<form method="POST">
    {% csrf_token %}
    
    <!-- Method 1: Quick and easy -->
    {{ form.as_p }}  <!-- Each field in <p> tags -->
    
    <!-- Method 2: Table format -->
    <table>
    {{ form.as_table }}
    </table>
    
    <!-- Method 3: List format -->
    <ul>
    {{ form.as_ul }}
    </ul>
    
    <!-- Method 4: Manual (most control!) -->
    <div>
        {{ form.name.label_tag }}
        {{ form.name }}
        {% if form.name.errors %}
            <span class="error">{{ form.name.errors }}</span>
        {% endif %}
    </div>
    
    <div>
        {{ form.email.label_tag }}
        {{ form.email }}
        {{ form.email.errors }}
    </div>
    
    <button type="submit">Submit 🚀</button>
</form>

<!-- Show all errors at top -->
{% if form.errors %}
    <div class="errors">
        <p>Please fix the following errors:</p>
        {{ form.errors }}
    </div>
{% endif %}`,language:"django",note:"form.as_p is the quickest way to render a form! Perfect for prototyping! ⚡"},{heading:"💾 ModelForms",content:"ModelForms automatically create forms from your models - super convenient!",code:`# File: blog/forms.py

from django import forms
from .models import Post

class PostForm(forms.ModelForm):
    class Meta:
        model = Post  # Which model to use
        fields = ['title', 'content', 'category', 'is_published']
        # Or use: fields = '__all__'  # All fields
        # Or use: exclude = ['author']  # All except author
        
        # Custom labels
        labels = {
            'title': 'Post Title',
            'is_published': 'Publish Now?'
        }
        
        # Custom widgets (form controls)
        widgets = {
            'content': forms.Textarea(attrs={'rows': 10}),
            'title': forms.TextInput(attrs={
                'placeholder': 'Enter amazing title...',
                'class': 'fancy-input'
            })
        }
        
        # Help text
        help_texts = {
            'title': 'Keep it short and catchy! 🎯'
        }

# File: views.py
from .forms import PostForm

def create_post(request):
    if request.method == 'POST':
        form = PostForm(request.POST)
        if form.is_valid():
            post = form.save()  # Saves to database automatically!
            return redirect('post-detail', id=post.id)
    else:
        form = PostForm()
    
    return render(request, 'create_post.html', {'form': form})`,language:"python"},{heading:"✅ Form Validation",content:"Make sure users enter the right information!",code:`# File: forms.py

from django import forms

class PostForm(forms.ModelForm):
    class Meta:
        model = Post
        fields = ['title', 'content', 'email']
    
    # Validate specific field
    def clean_title(self):
        title = self.cleaned_data['title']
        
        # Check if title is too short
        if len(title) < 5:
            raise forms.ValidationError('Title must be at least 5 characters! ❌')
        
        # Check if title contains bad words
        bad_words = ['spam', 'fake']
        if any(word in title.lower() for word in bad_words):
            raise forms.ValidationError('Please use appropriate language! 🚫')
        
        return title
    
    # Validate multiple fields together
    def clean(self):
        cleaned_data = super().clean()
        title = cleaned_data.get('title')
        content = cleaned_data.get('content')
        
        # Make sure content is longer than title
        if title and content:
            if len(content) < len(title):
                raise forms.ValidationError(
                    'Content should be longer than title! 📝'
                )
        
        return cleaned_data`,language:"python",note:"clean_<fieldname> validates one field, clean() validates the whole form! 🎯"},{heading:"🎨 Custom Widgets",content:"Change how form fields look and work!",code:`# File: forms.py

from django import forms

class ArticleForm(forms.Form):
    # Text input with custom attributes
    title = forms.CharField(
        widget=forms.TextInput(attrs={
            'class': 'form-control',
            'placeholder': 'Enter title',
            'style': 'border: 2px solid blue;'
        })
    )
    
    # Textarea with custom size
    content = forms.CharField(
        widget=forms.Textarea(attrs={'rows': 15, 'cols': 80})
    )
    
    # Dropdown select
    category = forms.ChoiceField(
        choices=[
            ('tech', 'Technology'),
            ('sport', 'Sports'),
            ('food', 'Food & Cooking'),
        ],
        widget=forms.Select(attrs={'class': 'dropdown'})
    )
    
    # Radio buttons
    status = forms.ChoiceField(
        choices=[('draft', 'Draft'), ('published', 'Published')],
        widget=forms.RadioSelect()
    )
    
    # Checkboxes
    tags = forms.MultipleChoiceField(
        choices=[('python', 'Python'), ('django', 'Django'), ('web', 'Web')],
        widget=forms.CheckboxSelectMultiple()
    )
    
    # Hidden field
    user_id = forms.IntegerField(widget=forms.HiddenInput())
    
    # Date picker
    publish_date = forms.DateField(
        widget=forms.DateInput(attrs={'type': 'date'})
    )`,language:"python"},{heading:"🔄 Updating with ModelForms",content:"Use ModelForms to edit existing data!",code:`# File: views.py

from .models import Post
from .forms import PostForm

def edit_post(request, post_id):
    # Get the post to edit
    post = Post.objects.get(id=post_id)
    
    if request.method == 'POST':
        # Pass existing post to form
        form = PostForm(request.POST, instance=post)
        if form.is_valid():
            form.save()  # Updates the existing post!
            return redirect('post-detail', id=post.id)
    else:
        # Pre-fill form with existing data
        form = PostForm(instance=post)
    
    return render(request, 'edit_post.html', {'form': form, 'post': post})

# File: templates/edit_post.html
"""
<h1>Edit Post: {{ post.title }}</h1>

<form method="POST">
    {% csrf_token %}
    {{ form.as_p }}
    <button type="submit">Update Post ✏️</button>
</form>
"""`,language:"python",note:"instance=post tells the form to update that specific post instead of creating new! 🔄"}],challenge:"Create a form for adding your favorite books with title, author, and rating! Add validation! 📚"},9:{title:"Authentication & Authorization",subtitle:"User accounts, login, and permissions!",emoji:"🔐",realWorldExample:"Authentication is like showing your ID card! 🪪 Just like you need to prove who you are to enter certain places, users need to log in to access their accounts. Django makes this super easy!",quickTip:"Django has built-in user authentication - no need to build it from scratch! 🎁",sections:[{heading:"👤 Django User Model",content:"Django comes with a built-in User model that handles everything about users!",code:`# Django's User model has these fields automatically:
# - username
# - password (automatically encrypted!)
# - email
# - first_name
# - last_name
# - is_active (can this user log in?)
# - is_staff (can access admin?)
# - is_superuser (has all permissions?)
# - date_joined
# - last_login

# Import the User model
from django.contrib.auth.models import User

# Create a new user
user = User.objects.create_user(
    username='coolgamer123',
    email='gamer@example.com',
    password='secretpassword123',  # Django encrypts this automatically!
    first_name='Alex',
    last_name='Smith'
)

# Check if user exists
user_exists = User.objects.filter(username='coolgamer123').exists()

# Get a user
user = User.objects.get(username='coolgamer123')`,language:"python",note:"Never store passwords as plain text! Django automatically hashes them for security! 🔒"},{heading:"🚪 Login System",content:"Let users log in to your website!",code:`# File: views.py

from django.contrib.auth import authenticate, login, logout
from django.shortcuts import render, redirect

def login_view(request):
    if request.method == 'POST':
        username = request.POST['username']
        password = request.POST['password']
        
        # Check if username and password are correct
        user = authenticate(request, username=username, password=password)
        
        if user is not None:
            # Password is correct! Log them in
            login(request, user)
            return redirect('home')
        else:
            # Wrong username or password
            return render(request, 'login.html', {
                'error': 'Invalid username or password! ❌'
            })
    
    return render(request, 'login.html')

# File: templates/login.html
"""
<form method="POST">
    {% csrf_token %}
    
    {% if error %}
        <p style="color: red;">{{ error }}</p>
    {% endif %}
    
    <input type="text" name="username" placeholder="Username" required>
    <input type="password" name="password" placeholder="Password" required>
    <button type="submit">Login 🔓</button>
</form>
"""`,language:"python"},{heading:"🚪 Logout System",content:"Let users log out when they're done!",code:`# File: views.py

from django.contrib.auth import logout
from django.shortcuts import redirect

def logout_view(request):
    logout(request)  # Logs out the current user
    return redirect('home')

# In your template:
"""
{% if request.user.is_authenticated %}
    <p>Welcome, {{ request.user.username }}! 👋</p>
    <a href="{% url 'logout' %}">Logout</a>
{% else %}
    <a href="{% url 'login' %}">Login</a>
{% endif %}
"""`,language:"python",note:"request.user is available in ALL templates and views - super convenient! 🎯"},{heading:"📝 Registration System",content:"Let new users create accounts!",code:`# File: views.py

from django.contrib.auth.models import User
from django.contrib.auth import login
from django.shortcuts import render, redirect

def register_view(request):
    if request.method == 'POST':
        username = request.POST['username']
        email = request.POST['email']
        password1 = request.POST['password1']
        password2 = request.POST['password2']
        
        # Check if passwords match
        if password1 != password2:
            return render(request, 'register.html', {
                'error': 'Passwords do not match! ❌'
            })
        
        # Check if username already exists
        if User.objects.filter(username=username).exists():
            return render(request, 'register.html', {
                'error': 'Username already taken! 😔'
            })
        
        # Create the user
        user = User.objects.create_user(
            username=username,
            email=email,
            password=password1
        )
        
        # Log them in automatically
        login(request, user)
        return redirect('home')
    
    return render(request, 'register.html')

# File: templates/register.html
"""
<form method="POST">
    {% csrf_token %}
    
    {% if error %}
        <p style="color: red;">{{ error }}</p>
    {% endif %}
    
    <input type="text" name="username" placeholder="Username" required>
    <input type="email" name="email" placeholder="Email" required>
    <input type="password" name="password1" placeholder="Password" required>
    <input type="password" name="password2" placeholder="Confirm Password" required>
    <button type="submit">Register 🎉</button>
</form>
"""`,language:"python"},{heading:"🔒 Using Django Forms for Auth",content:"Django provides ready-made forms for authentication!",code:`# File: views.py

from django.contrib.auth.forms import UserCreationForm, AuthenticationForm
from django.contrib.auth import login

# Registration with Django's form
def register_view(request):
    if request.method == 'POST':
        form = UserCreationForm(request.POST)
        if form.is_valid():
            user = form.save()  # Creates the user
            login(request, user)  # Log them in
            return redirect('home')
    else:
        form = UserCreationForm()
    
    return render(request, 'register.html', {'form': form})

# Login with Django's form
def login_view(request):
    if request.method == 'POST':
        form = AuthenticationForm(request, data=request.POST)
        if form.is_valid():
            user = form.get_user()
            login(request, user)
            return redirect('home')
    else:
        form = AuthenticationForm()
    
    return render(request, 'login.html', {'form': form})

# Template:
"""
<form method="POST">
    {% csrf_token %}
    {{ form.as_p }}
    <button type="submit">Submit</button>
</form>
"""`,language:"python",note:"Django forms handle validation automatically - much safer! 🛡️"},{heading:"🚧 login_required Decorator",content:"Protect views so only logged-in users can access them!",code:`# File: views.py

from django.contrib.auth.decorators import login_required
from django.shortcuts import render

@login_required  # Only logged-in users can see this!
def profile_view(request):
    return render(request, 'profile.html', {
        'user': request.user
    })

@login_required(login_url='/login/')  # Redirect to custom login page
def secret_page(request):
    return render(request, 'secret.html')

# If user is not logged in, they get redirected to login page!`,language:"python",note:"@login_required is like a bouncer at a club - no login, no entry! 🚫"},{heading:"👥 Permissions & Groups",content:"Control what different users can do!",code:`# File: views.py

from django.contrib.auth.decorators import permission_required, user_passes_test

# Only users with specific permission can access
@permission_required('blog.add_post')
def create_post_view(request):
    # Only users who can add posts see this
    return render(request, 'create_post.html')

# Check if user is staff
@user_passes_test(lambda u: u.is_staff)
def admin_dashboard(request):
    # Only staff members can access
    return render(request, 'admin_dashboard.html')

# In views, check permissions manually
def some_view(request):
    if request.user.has_perm('blog.delete_post'):
        # User can delete posts
        pass

# Working with groups
from django.contrib.auth.models import Group

# Create a group
editors = Group.objects.create(name='Editors')

# Add user to group
user.groups.add(editors)

# Check if user is in group
if user.groups.filter(name='Editors').exists():
    print("User is an editor! ✏️")`,language:"python"},{heading:"🔑 Password Management",content:"Help users change and reset their passwords!",code:`# File: views.py

from django.contrib.auth import update_session_auth_hash

@login_required
def change_password(request):
    if request.method == 'POST':
        old_password = request.POST['old_password']
        new_password = request.POST['new_password']
        
        user = request.user
        
        # Check if old password is correct
        if user.check_password(old_password):
            user.set_password(new_password)  # Hash and set new password
            user.save()
            
            # Keep user logged in after password change
            update_session_auth_hash(request, user)
            
            return redirect('profile')
        else:
            return render(request, 'change_password.html', {
                'error': 'Old password is incorrect! ❌'
            })
    
    return render(request, 'change_password.html')

# Django also has built-in password reset views!
# Just add to urls.py:
"""
from django.contrib.auth import views as auth_views

urlpatterns = [
    path('password-reset/', auth_views.PasswordResetView.as_view(), name='password_reset'),
]
"""`,language:"python",note:"Always use set_password() - it automatically hashes the password! Never save raw passwords! 🔐"},{heading:"🎯 Checking Authentication in Templates",content:"Show different content to logged-in vs logged-out users!",code:`<!-- File: templates/base.html -->

<!-- Check if user is logged in -->
{% if user.is_authenticated %}
    <p>Welcome back, {{ user.username }}! 👋</p>
    <p>Email: {{ user.email }}</p>
    <a href="{% url 'profile' %}">My Profile</a>
    <a href="{% url 'logout' %}">Logout</a>
{% else %}
    <a href="{% url 'login' %}">Login</a>
    <a href="{% url 'register' %}">Register</a>
{% endif %}

<!-- Check if user is staff -->
{% if user.is_staff %}
    <a href="{% url 'admin:index' %}">Admin Panel 👑</a>
{% endif %}

<!-- Check permissions -->
{% if perms.blog.add_post %}
    <a href="{% url 'create_post' %}">Write New Post ✏️</a>
{% endif %}`,language:"django"}],challenge:"Create a complete login, logout, and registration system for your website! Add a profile page too! 🎯"},10:{title:"Sessions & Messages",subtitle:"Remember users and show them messages!",emoji:"💬",realWorldExample:'Sessions are like a shopping cart that remembers what you added! 🛒 Messages are like sticky notes that show up once and disappear - perfect for "Success!" notifications!',quickTip:"Django sessions work automatically - just use request.session like a dictionary! 📦",sections:[{heading:"🍪 What are Sessions?",content:"Sessions store information about each user as they browse your website. It's like giving each visitor their own backpack to carry stuff!",points:["Sessions remember users between page loads","Each user gets their own session (like their own locker)","Sessions work automatically in Django - no setup needed!","Data is stored on the server (safe!)","Cookies are used to remember which session belongs to who"],code:`# Sessions are enabled by default in Django!
# Check settings.py for:

MIDDLEWARE = [
    'django.contrib.sessions.middleware.SessionMiddleware',  # ✅
]

INSTALLED_APPS = [
    'django.contrib.sessions',  # ✅
]`,language:"python"},{heading:"💾 Using Sessions",content:"Store and retrieve data in sessions - super easy!",code:`# File: views.py

def add_to_cart(request, product_id):
    # Get or create cart in session
    cart = request.session.get('cart', {})
    
    # Add product to cart
    if product_id in cart:
        cart[product_id] += 1  # Increase quantity
    else:
        cart[product_id] = 1  # Add new item
    
    # Save back to session
    request.session['cart'] = cart
    
    return HttpResponse("Added to cart! 🛒")

def view_cart(request):
    # Get cart from session (empty dict if doesn't exist)
    cart = request.session.get('cart', {})
    
    return render(request, 'cart.html', {'cart': cart})

def clear_cart(request):
    # Delete cart from session
    if 'cart' in request.session:
        del request.session['cart']
    
    return redirect('home')

# Other session operations:

# Set a value
request.session['favorite_color'] = 'blue'
request.session['visit_count'] = 5

# Get a value
color = request.session.get('favorite_color', 'red')  # Default: red

# Check if key exists
if 'cart' in request.session:
    print("User has a cart!")

# Delete a key
del request.session['favorite_color']

# Clear all session data
request.session.flush()`,language:"python",note:"Changes to session are saved automatically - no need to call save()! 🎉"},{heading:"⏱️ Session Settings",content:"Customize how sessions work!",code:`# File: settings.py

# How long sessions last (in seconds)
SESSION_COOKIE_AGE = 1209600  # 2 weeks (default)

# Expire session when browser closes?
SESSION_EXPIRE_AT_BROWSER_CLOSE = False  # Default: False

# Session cookie name
SESSION_COOKIE_NAME = 'sessionid'

# Save session on every request?
SESSION_SAVE_EVERY_REQUEST = False  # Default: False

# Where to store sessions
SESSION_ENGINE = 'django.contrib.sessions.backends.db'  # In database (default)
# Other options:
# 'django.contrib.sessions.backends.cache'  # In cache (faster!)
# 'django.contrib.sessions.backends.file'   # In files`,language:"python"},{heading:"✉️ Django Messages Framework",content:"Show temporary messages to users - perfect for notifications!",code:`# File: views.py

from django.contrib import messages
from django.shortcuts import redirect

def create_post(request):
    if request.method == 'POST':
        # ... save post ...
        
        # Add success message
        messages.success(request, 'Post created successfully! 🎉')
        return redirect('home')

def delete_post(request, post_id):
    # ... delete post ...
    
    messages.warning(request, 'Post deleted! 🗑️')
    return redirect('home')

def login_view(request):
    # ... login logic ...
    
    if user is None:
        messages.error(request, 'Invalid username or password! ❌')
    else:
        messages.info(request, f'Welcome back, {user.username}! 👋')
        return redirect('home')
    
    return render(request, 'login.html')

# Message levels:
messages.debug(request, 'Debug info')      # For developers
messages.info(request, 'FYI message')      # Blue
messages.success(request, 'It worked!')    # Green
messages.warning(request, 'Be careful')    # Yellow
messages.error(request, 'Something broke') # Red`,language:"python",note:"Messages appear once and then disappear - perfect for status updates! 💬"},{heading:"📺 Displaying Messages in Templates",content:"Show messages to your users!",code:`<!-- File: templates/base.html -->

<!-- Simple message display -->
{% if messages %}
    {% for message in messages %}
        <div class="alert alert-{{ message.tags }}">
            {{ message }}
        </div>
    {% endfor %}
{% endif %}

<!-- Styled message display -->
{% if messages %}
    <div class="messages">
        {% for message in messages %}
            <div class="message 
                {% if message.tags == 'success' %}success
                {% elif message.tags == 'error' %}error
                {% elif message.tags == 'warning' %}warning
                {% else %}info{% endif %}">
                {{ message }}
                <button onclick="this.parentElement.remove()">×</button>
            </div>
        {% endfor %}
    </div>
{% endif %}

<!-- CSS for messages -->
<style>
.message {
    padding: 15px;
    margin: 10px 0;
    border-radius: 5px;
}

.message.success {
    background: #d4edda;
    color: #155724;
}

.message.error {
    background: #f8d7da;
    color: #721c24;
}

.message.warning {
    background: #fff3cd;
    color: #856404;
}

.message.info {
    background: #d1ecf1;
    color: #0c5460;
}
</style>`,language:"django"},{heading:"🎯 Practical Session Examples",content:"Real-world uses for sessions!",code:`# Example 1: Page view counter
def home(request):
    # Count how many times user visited
    visits = request.session.get('visits', 0)
    request.session['visits'] = visits + 1
    
    return render(request, 'home.html', {
        'visits': request.session['visits']
    })

# Example 2: Remember user preferences
def set_theme(request):
    theme = request.POST.get('theme', 'light')
    request.session['theme'] = theme
    messages.success(request, f'Theme changed to {theme}! 🎨')
    return redirect('home')

def get_theme(request):
    return request.session.get('theme', 'light')  # Default: light

# Example 3: Multi-step form
def step1(request):
    if request.method == 'POST':
        request.session['step1_data'] = {
            'name': request.POST['name'],
            'email': request.POST['email']
        }
        return redirect('step2')
    return render(request, 'step1.html')

def step2(request):
    if request.method == 'POST':
        # Get data from step 1
        step1_data = request.session.get('step1_data', {})
        
        # Combine with step 2 data
        full_data = {
            **step1_data,
            'address': request.POST['address'],
            'phone': request.POST['phone']
        }
        
        # Save to database
        # ... save full_data ...
        
        # Clear session
        del request.session['step1_data']
        
        messages.success(request, 'Registration complete! 🎉')
        return redirect('home')
    
    return render(request, 'step2.html')

# Example 4: Recently viewed items
def view_product(request, product_id):
    # Get recently viewed list
    recent = request.session.get('recent_products', [])
    
    # Add this product (avoid duplicates)
    if product_id in recent:
        recent.remove(product_id)
    recent.insert(0, product_id)  # Add to front
    
    # Keep only last 5
    recent = recent[:5]
    
    request.session['recent_products'] = recent
    
    return render(request, 'product.html')`,language:"python"},{heading:"🔔 Custom Message Tags",content:"Add extra CSS classes to messages!",code:`# File: views.py

from django.contrib import messages

def some_view(request):
    # Add custom tags (for CSS styling)
    messages.success(
        request, 
        'Profile updated!', 
        extra_tags='custom-success animated'
    )
    
    return redirect('profile')

# In template:
"""
{% for message in messages %}
    <div class="alert {{ message.tags }}">
        {{ message }}
    </div>
{% endfor %}
"""

# Results in:
# <div class="alert success custom-success animated">Profile updated!</div>`,language:"python"}],challenge:"Create a shopping cart using sessions and show success messages when items are added! 🛒"},11:{title:"File & Image Handling",subtitle:"Upload and manage files and images!",emoji:"📷",realWorldExample:"File uploads are like putting photos in a photo album! 📸 Django helps you save user-uploaded images and files safely on your server!",quickTip:"Use ImageField for pictures and FileField for any file type! 🖼️",sections:[{heading:"⚙️ Media Settings",content:"First, configure Django to handle uploaded files!",code:`# File: settings.py

# Where uploaded files are stored
MEDIA_URL = '/media/'
MEDIA_ROOT = BASE_DIR / 'media'

# BASE_DIR is defined at top of settings.py
# This creates a 'media' folder in your project

# File: mysite/urls.py (main urls.py)

from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('admin/', admin.site.urls),
    # ... your other URL patterns ...
]

# Serve media files in development
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)`,language:"python",note:"MEDIA_ROOT is where files are saved. MEDIA_URL is the URL to access them! 📁"},{heading:"🖼️ Creating Model with ImageField",content:"Add image fields to your models!",code:`# File: models.py

from django.db import models

class UserProfile(models.Model):
    name = models.CharField(max_length=100)
    # Image field!
    profile_picture = models.ImageField(upload_to='profiles/')
    # Files go to: media/profiles/
    
    bio = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

class Post(models.Model):
    title = models.CharField(max_length=200)
    content = models.TextField()
    # Allow blank (optional image)
    featured_image = models.ImageField(
        upload_to='post_images/',
        blank=True,
        null=True
    )

class Document(models.Model):
    title = models.CharField(max_length=200)
    # Any file type!
    file = models.FileField(upload_to='documents/')
    uploaded_at = models.DateTimeField(auto_now_add=True)

# Install Pillow for image handling:
# pip install Pillow`,language:"python"},{heading:"📤 Upload Form with Files",content:"Create a form to upload files!",code:`# File: forms.py

from django import forms
from .models import UserProfile

class ProfileForm(forms.ModelForm):
    class Meta:
        model = UserProfile
        fields = ['name', 'profile_picture', 'bio']

# File: views.py

from .forms import ProfileForm

def create_profile(request):
    if request.method == 'POST':
        # IMPORTANT: include request.FILES for file uploads!
        form = ProfileForm(request.POST, request.FILES)
        
        if form.is_valid():
            profile = form.save()
            messages.success(request, 'Profile created! 🎉')
            return redirect('profile', id=profile.id)
    else:
        form = ProfileForm()
    
    return render(request, 'create_profile.html', {'form': form})

# File: templates/create_profile.html
"""
<form method="POST" enctype="multipart/form-data">
    {% csrf_token %}
    {{ form.as_p }}
    <button type="submit">Create Profile 📸</button>
</form>
"""`,language:"python",note:'Never forget enctype="multipart/form-data" in forms with file uploads! 🎯'},{heading:"🎨 Displaying Uploaded Images",content:"Show uploaded images in your templates!",code:`<!-- File: templates/profile.html -->

<div class="profile">
    <h2>{{ profile.name }}</h2>
    
    <!-- Check if image exists -->
    {% if profile.profile_picture %}
        <img src="{{ profile.profile_picture.url }}" 
             alt="{{ profile.name }}'s picture"
             style="width: 200px; height: 200px; border-radius: 50%;">
    {% else %}
        <img src="/static/images/default-avatar.png" alt="Default avatar">
    {% endif %}
    
    <p>{{ profile.bio }}</p>
</div>

<!-- For files (documents, PDFs, etc.) -->
{% if document.file %}
    <a href="{{ document.file.url }}" download>
        Download {{ document.title }} 📄
    </a>
{% endif %}`,language:"django"},{heading:"✏️ Updating Files",content:"Let users change their uploaded files!",code:`# File: views.py

def edit_profile(request, profile_id):
    profile = UserProfile.objects.get(id=profile_id)
    
    if request.method == 'POST':
        form = ProfileForm(
            request.POST,
            request.FILES,  # Don't forget this!
            instance=profile
        )
        
        if form.is_valid():
            form.save()
            messages.success(request, 'Profile updated! ✅')
            return redirect('profile', id=profile.id)
    else:
        form = ProfileForm(instance=profile)
    
    return render(request, 'edit_profile.html', {
        'form': form,
        'profile': profile
    })

# File: templates/edit_profile.html
"""
<form method="POST" enctype="multipart/form-data">
    {% csrf_token %}
    
    <!-- Show current image -->
    {% if profile.profile_picture %}
        <p>Current picture:</p>
        <img src="{{ profile.profile_picture.url }}" width="100">
    {% endif %}
    
    {{ form.as_p }}
    <button type="submit">Update Profile ✏️</button>
</form>
"""`,language:"python"},{heading:"🗑️ Deleting Files",content:"Remove files from storage when deleting objects!",code:`# File: views.py

import os
from django.conf import settings

def delete_profile(request, profile_id):
    profile = UserProfile.objects.get(id=profile_id)
    
    # Delete the image file from storage
    if profile.profile_picture:
        if os.path.isfile(profile.profile_picture.path):
            os.remove(profile.profile_picture.path)
    
    # Delete the database entry
    profile.delete()
    
    messages.success(request, 'Profile deleted! 🗑️')
    return redirect('home')

# Or use Django signals to auto-delete files:
# File: signals.py

from django.db.models.signals import post_delete
from django.dispatch import receiver
from .models import UserProfile

@receiver(post_delete, sender=UserProfile)
def delete_profile_picture(sender, instance, **kwargs):
    # Delete image file when profile is deleted
    if instance.profile_picture:
        if os.path.isfile(instance.profile_picture.path):
            os.remove(instance.profile_picture.path)`,language:"python",note:"Files don't auto-delete when you delete the model - you need to do it manually! 🧹"},{heading:"📏 File Validation",content:"Make sure users upload the right types and sizes of files!",code:`# File: forms.py

from django import forms
from django.core.exceptions import ValidationError

class ProfileForm(forms.ModelForm):
    class Meta:
        model = UserProfile
        fields = ['name', 'profile_picture', 'bio']
    
    def clean_profile_picture(self):
        image = self.cleaned_data.get('profile_picture')
        
        if image:
            # Check file size (5MB max)
            if image.size > 5 * 1024 * 1024:  # 5MB in bytes
                raise ValidationError('Image file too large! Max 5MB 📦')
            
            # Check file extension
            valid_extensions = ['.jpg', '.jpeg', '.png', '.gif']
            ext = os.path.splitext(image.name)[1].lower()
            if ext not in valid_extensions:
                raise ValidationError('Only JPG, PNG, and GIF allowed! 🖼️')
        
        return image

# Or use a custom validator:
from django.core.validators import FileExtensionValidator

class Post(models.Model):
    image = models.ImageField(
        upload_to='posts/',
        validators=[
            FileExtensionValidator(
                allowed_extensions=['jpg', 'jpeg', 'png']
            )
        ]
    )`,language:"python"},{heading:"📁 Dynamic Upload Paths",content:"Organize uploads into folders automatically!",code:`# File: models.py

def user_directory_path(instance, filename):
    # Files saved to: media/user_<id>/<filename>
    return f'user_{instance.user.id}/{filename}'

class UserProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    profile_picture = models.ImageField(upload_to=user_directory_path)

# Or by date:
def date_directory_path(instance, filename):
    # Files saved to: media/2025/12/27/<filename>
    from datetime import date
    today = date.today()
    return f'{today.year}/{today.month}/{today.day}/{filename}'

class Post(models.Model):
    image = models.ImageField(upload_to=date_directory_path)

# Or rename files:
import uuid

def rename_image(instance, filename):
    ext = filename.split('.')[-1]
    new_filename = f'{uuid.uuid4()}.{ext}'
    return f'uploads/{new_filename}'

class Photo(models.Model):
    image = models.ImageField(upload_to=rename_image)`,language:"python"}],challenge:"Create a photo gallery where users can upload and view images! Add validation! 📸"},12:{title:"Class Based Views (CBV)",subtitle:"More powerful views with less code!",emoji:"🏗️",realWorldExample:"Class Based Views are like using power tools instead of hand tools! 🔧 They do common tasks automatically so you write less code!",quickTip:"Use ListView for lists, DetailView for single items, CreateView for forms! ⚡",sections:[{heading:"🤔 CBV vs FBV",content:"Function Based Views vs Class Based Views - what's the difference?",points:["📝 FBV: Simple functions, easy to understand","🏗️ CBV: Reusable classes, less code for common patterns","✅ FBV: Better for unique, custom logic","⚡ CBV: Better for standard CRUD operations","🎯 Both are valid - use what fits best!"],code:`# Function Based View (FBV)
def post_list(request):
    posts = Post.objects.all()
    return render(request, 'post_list.html', {'posts': posts})

# Class Based View (CBV) - same result!
from django.views.generic import ListView

class PostListView(ListView):
    model = Post
    template_name = 'post_list.html'
    context_object_name = 'posts'

# URLs for CBV:
path('posts/', PostListView.as_view(), name='post-list')`,language:"python"},{heading:"📋 ListView - Display List of Items",content:"Show a list of objects from your database!",code:`# File: views.py

from django.views.generic import ListView
from .models import Post

class PostListView(ListView):
    model = Post
    template_name = 'post_list.html'
    context_object_name = 'posts'  # Name in template
    paginate_by = 10  # Show 10 per page
    ordering = ['-created_at']  # Newest first

# File: urls.py
path('posts/', PostListView.as_view(), name='post-list')

# File: templates/post_list.html
"""
<h1>All Posts</h1>

{% for post in posts %}
    <div class="post">
        <h2>{{ post.title }}</h2>
        <p>{{ post.content }}</p>
    </div>
{% endfor %}

<!-- Pagination -->
{% if is_paginated %}
    <div class="pagination">
        {% if page_obj.has_previous %}
            <a href="?page=1">First</a>
            <a href="?page={{ page_obj.previous_page_number }}">Previous</a>
        {% endif %}
        
        Page {{ page_obj.number }} of {{ page_obj.paginator.num_pages }}
        
        {% if page_obj.has_next %}
            <a href="?page={{ page_obj.next_page_number }}">Next</a>
            <a href="?page={{ page_obj.paginator.num_pages }}">Last</a>
        {% endif %}
    </div>
{% endif %}
"""`,language:"python",note:"ListView automatically handles pagination - super convenient! 📄"},{heading:"🔍 DetailView - Display Single Item",content:"Show details of one specific object!",code:`# File: views.py

from django.views.generic import DetailView
from .models import Post

class PostDetailView(DetailView):
    model = Post
    template_name = 'post_detail.html'
    context_object_name = 'post'

# File: urls.py
path('post/<int:pk>/', PostDetailView.as_view(), name='post-detail')
# pk = primary key (ID)

# File: templates/post_detail.html
"""
<article>
    <h1>{{ post.title }}</h1>
    <p class="meta">By {{ post.author }} on {{ post.created_at }}</p>
    <div class="content">
        {{ post.content }}
    </div>
</article>

<a href="{% url 'post-list' %}">Back to all posts</a>
"""

# Customizing:
class PostDetailView(DetailView):
    model = Post
    
    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        # Add extra data
        context['related_posts'] = Post.objects.all()[:5]
        return context`,language:"python"},{heading:"➕ CreateView - Add New Items",content:"Create forms to add new database entries!",code:`# File: views.py

from django.views.generic.edit import CreateView
from django.urls import reverse_lazy
from .models import Post

class PostCreateView(CreateView):
    model = Post
    fields = ['title', 'content', 'category']
    template_name = 'post_form.html'
    success_url = reverse_lazy('post-list')  # Redirect after save

# Or use a form class:
from .forms import PostForm

class PostCreateView(CreateView):
    model = Post
    form_class = PostForm
    template_name = 'post_form.html'
    
    def form_valid(self, form):
        # Set author to current user
        form.instance.author = self.request.user
        return super().form_valid(form)
    
    def get_success_url(self):
        # Redirect to the created post
        return reverse_lazy('post-detail', kwargs={'pk': self.object.pk})

# File: urls.py
path('post/new/', PostCreateView.as_view(), name='post-create')

# File: templates/post_form.html
"""
<h1>Create New Post</h1>

<form method="POST">
    {% csrf_token %}
    {{ form.as_p }}
    <button type="submit">Create Post ✨</button>
</form>
"""`,language:"python"},{heading:"✏️ UpdateView - Edit Existing Items",content:"Let users edit their data!",code:`# File: views.py

from django.views.generic.edit import UpdateView

class PostUpdateView(UpdateView):
    model = Post
    fields = ['title', 'content', 'category']
    template_name = 'post_form.html'
    
    def get_success_url(self):
        return reverse_lazy('post-detail', kwargs={'pk': self.object.pk})

# File: urls.py
path('post/<int:pk>/edit/', PostUpdateView.as_view(), name='post-edit')

# Same template as CreateView!
# It automatically pre-fills the form with existing data! 🎉

# Restrict to author only:
from django.contrib.auth.mixins import LoginRequiredMixin, UserPassesTestMixin

class PostUpdateView(LoginRequiredMixin, UserPassesTestMixin, UpdateView):
    model = Post
    fields = ['title', 'content']
    
    def test_func(self):
        # Only author can edit
        post = self.get_object()
        return self.request.user == post.author`,language:"python"},{heading:"🗑️ DeleteView - Remove Items",content:"Delete objects with confirmation!",code:`# File: views.py

from django.views.generic.edit import DeleteView

class PostDeleteView(DeleteView):
    model = Post
    template_name = 'post_confirm_delete.html'
    success_url = reverse_lazy('post-list')

# File: urls.py
path('post/<int:pk>/delete/', PostDeleteView.as_view(), name='post-delete')

# File: templates/post_confirm_delete.html
"""
<h1>Delete Post</h1>

<p>Are you sure you want to delete "{{ post.title }}"? 🗑️</p>

<form method="POST">
    {% csrf_token %}
    <button type="submit" class="btn-danger">Yes, Delete</button>
    <a href="{% url 'post-detail' post.pk %}">Cancel</a>
</form>
"""

# Restrict to author:
class PostDeleteView(LoginRequiredMixin, UserPassesTestMixin, DeleteView):
    model = Post
    success_url = reverse_lazy('post-list')
    
    def test_func(self):
        post = self.get_object()
        return self.request.user == post.author`,language:"python",note:"DeleteView shows a confirmation page by default - safety first! 🛡️"},{heading:"🔐 Mixins - Add Superpowers to CBVs",content:"Mixins add extra functionality to your class-based views!",code:`from django.contrib.auth.mixins import (
    LoginRequiredMixin,
    PermissionRequiredMixin,
    UserPassesTestMixin
)

# Only logged-in users can access
class PostCreateView(LoginRequiredMixin, CreateView):
    model = Post
    fields = ['title', 'content']
    login_url = '/login/'  # Where to redirect if not logged in

# Only users with specific permission
class PostCreateView(PermissionRequiredMixin, CreateView):
    model = Post
    fields = ['title', 'content']
    permission_required = 'blog.add_post'

# Custom test (only staff)
class StaffOnlyView(UserPassesTestMixin, ListView):
    model = Post
    
    def test_func(self):
        return self.request.user.is_staff

# Combine multiple mixins!
class PostUpdateView(
    LoginRequiredMixin,
    UserPassesTestMixin,
    UpdateView
):
    model = Post
    fields = ['title', 'content']
    
    def test_func(self):
        # Only author can edit
        post = self.get_object()
        return self.request.user == post.author`,language:"python"},{heading:"🎯 Customizing CBVs",content:"Override methods to customize behavior!",code:`class PostListView(ListView):
    model = Post
    
    # Filter which objects to show
    def get_queryset(self):
        # Only published posts
        return Post.objects.filter(is_published=True)
    
    # Add extra context
    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context['total_posts'] = Post.objects.count()
        context['categories'] = Category.objects.all()
        return context

class PostCreateView(CreateView):
    model = Post
    fields = ['title', 'content']
    
    # Before saving
    def form_valid(self, form):
        # Add author automatically
        form.instance.author = self.request.user
        messages.success(self.request, 'Post created! 🎉')
        return super().form_valid(form)
    
    # If form has errors
    def form_invalid(self, form):
        messages.error(self.request, 'Please fix the errors! ❌')
        return super().form_invalid(form)
    
    # Change template based on condition
    def get_template_names(self):
        if self.request.user.is_staff:
            return ['admin_post_form.html']
        return ['post_form.html']`,language:"python"}],challenge:"Convert one of your function-based views to a class-based view! See how much shorter it gets! 🚀"}},C0={13:{title:"Middleware",subtitle:"Process requests before they reach views!",emoji:"⚙️",realWorldExample:"Middleware is like a security checkpoint at an airport! ✈️ Every request passes through it before reaching your views - perfect for logging, authentication checks, and more!",quickTip:"Middleware runs on EVERY request - use it wisely! ⚡",sections:[{heading:"🤔 What is Middleware?",content:"Middleware is code that runs before AND after every view! Think of it as a processing pipeline!",points:["Runs on EVERY request automatically","Can modify requests before they reach views","Can modify responses after views finish","Perfect for cross-cutting concerns (auth, logging, etc.)","Django comes with built-in middleware!"],code:`# Request → Middleware → View → Middleware → Response

# File: settings.py
MIDDLEWARE = [
    'django.middleware.security.SecurityMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]

# Order matters! Top to bottom on request, bottom to top on response!`,language:"python"},{heading:"🏗️ Creating Custom Middleware",content:"Build your own middleware to add custom processing!",code:`# File: myapp/middleware.py

class SimpleMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response
        # One-time configuration
        print("Middleware initialized!")
    
    def __call__(self, request):
        # Code that runs BEFORE the view
        print(f"Request to: {request.path}")
        
        # Call the view
        response = self.get_response(request)
        
        # Code that runs AFTER the view
        print(f"Response status: {response.status_code}")
        
        return response

# Add to settings.py:
MIDDLEWARE = [
    # ... other middleware ...
    'myapp.middleware.SimpleMiddleware',
]`,language:"python"},{heading:"📊 Logging Middleware Example",content:"Log every request to your website!",code:`# File: myapp/middleware.py

import time
import logging

logger = logging.getLogger(__name__)

class RequestLoggingMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response
    
    def __call__(self, request):
        # Start timer
        start_time = time.time()
        
        # Log request
        logger.info(f"🌐 {request.method} {request.path}")
        
        # Process request
        response = self.get_response(request)
        
        # Calculate time taken
        duration = time.time() - start_time
        
        # Log response
        logger.info(
            f"✅ {response.status_code} | "
            f"{request.path} | "
            f"{duration:.2f}s"
        )
        
        return response`,language:"python",note:"Great for debugging - see exactly what's happening on your server! 🔍"},{heading:"👤 User Activity Middleware",content:"Track what users are doing!",code:`# File: myapp/middleware.py

class UserActivityMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response
    
    def __call__(self, request):
        # Check if user is logged in
        if request.user.is_authenticated:
            # Update last activity
            from django.utils import timezone
            request.user.last_activity = timezone.now()
            request.user.save(update_fields=['last_activity'])
        
        response = self.get_response(request)
        return response

# Need to add last_activity field to User model first!
# Or create a UserProfile model with this field`,language:"python"},{heading:"🚫 Blocking Middleware",content:"Block certain requests before they reach views!",code:`# File: myapp/middleware.py

from django.http import HttpResponseForbidden

class BlockIPMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response
        self.blocked_ips = ['192.168.1.100', '10.0.0.5']
    
    def __call__(self, request):
        # Get user's IP
        ip = self.get_client_ip(request)
        
        # Block if in blocked list
        if ip in self.blocked_ips:
            return HttpResponseForbidden("You are blocked! 🚫")
        
        response = self.get_response(request)
        return response
    
    def get_client_ip(self, request):
        x_forwarded_for = request.META.get('HTTP_X_FORWARDED_FOR')
        if x_forwarded_for:
            ip = x_forwarded_for.split(',')[0]
        else:
            ip = request.META.get('REMOTE_ADDR')
        return ip`,language:"python"},{heading:"🎯 Adding Custom Headers",content:"Add headers to all responses!",code:`# File: myapp/middleware.py

class CustomHeaderMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response
    
    def __call__(self, request):
        response = self.get_response(request)
        
        # Add custom headers
        response['X-Powered-By'] = 'Django 🐍'
        response['X-Developer'] = 'Cool Coder'
        response['X-Response-Time'] = 'Fast ⚡'
        
        return response

# Now all responses have these headers!`,language:"python"},{heading:"⚠️ Exception Handling Middleware",content:"Catch errors before they crash your site!",code:`# File: myapp/middleware.py

import logging

logger = logging.getLogger(__name__)

class ErrorHandlingMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response
    
    def __call__(self, request):
        return self.get_response(request)
    
    def process_exception(self, request, exception):
        # Log the error
        logger.error(
            f"❌ Error at {request.path}: {str(exception)}",
            exc_info=True
        )
        
        # You could send an email, save to database, etc.
        
        # Return None to let Django handle it normally
        # Or return a custom response
        return None`,language:"python"},{heading:"🔄 Request/Response Processing Methods",content:"Special methods you can add to middleware!",code:`class AdvancedMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response
    
    def __call__(self, request):
        # Before view
        response = self.get_response(request)
        # After view
        return response
    
    def process_view(self, request, view_func, view_args, view_kwargs):
        # Called just before Django calls the view
        print(f"About to call view: {view_func.__name__}")
        return None  # or return HttpResponse to stop
    
    def process_exception(self, request, exception):
        # Called if view raises an exception
        logger.error(f"Error: {exception}")
        return None
    
    def process_template_response(self, request, response):
        # Called if response has render() method
        # Modify context or template here
        return response`,language:"python",note:"These special methods give you even more control! 🎛️"}],challenge:"Create a middleware that counts how many people visit your site and displays it! 📊"},14:{title:"Signals",subtitle:"Make things happen automatically!",emoji:"📡",realWorldExample:"Signals are like setting up dominoes! 🎲 When one thing happens (a user signs up), Django can automatically trigger another thing (send welcome email)!",quickTip:"Use signals to keep your code organized and automatic! 🎯",sections:[{heading:"📻 What are Signals?",content:"Signals let you run code automatically when certain events happen!",points:["Signals are notifications sent when actions occur","Like event listeners in JavaScript!","Django has built-in signals for common actions","You can create custom signals too","Great for keeping code decoupled and organized"],code:`# Example: When a user signs up...
# Signal: "Hey! A new user was created!"
# Your code: "Cool! Let's send them a welcome email!"

# Benefits:
# ✓ Keeps code organized
# ✓ Separates concerns
# ✓ Easy to add new actions
# ✓ Don't need to modify existing code`,language:"python"},{heading:"🎯 Built-in Django Signals",content:"Django comes with useful signals ready to use!",code:`# Model Signals (from django.db.models.signals):

pre_save        # Before model.save()
post_save       # After model.save()
pre_delete      # Before model.delete()
post_delete     # After model.delete()
m2m_changed     # When ManyToMany field changes

# Request/Response Signals (from django.core.signals):

request_started   # When HTTP request starts
request_finished  # When HTTP request ends

# User Signals (from django.contrib.auth.signals):

user_logged_in    # When user logs in
user_logged_out   # When user logs out
user_login_failed # When login fails`,language:"python"},{heading:"✨ Using post_save Signal",content:"Run code after saving a model!",code:`# File: myapp/signals.py (create this file)

from django.db.models.signals import post_save
from django.dispatch import receiver
from django.contrib.auth.models import User
from .models import UserProfile

@receiver(post_save, sender=User)
def create_user_profile(sender, instance, created, **kwargs):
    """
    Automatically create a profile when user is created
    """
    if created:  # Only for new users
        UserProfile.objects.create(user=instance)
        print(f"✅ Profile created for {instance.username}!")

@receiver(post_save, sender=User)
def save_user_profile(sender, instance, **kwargs):
    """
    Save profile when user is saved
    """
    instance.userprofile.save()

# File: myapp/apps.py
class MyappConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'myapp'
    
    def ready(self):
        import myapp.signals  # Import signals`,language:"python",note:"Now every new user automatically gets a profile! No code needed in views! 🎉"},{heading:"📧 Sending Email on User Registration",content:"Welcome new users automatically!",code:`# File: myapp/signals.py

from django.db.models.signals import post_save
from django.dispatch import receiver
from django.contrib.auth.models import User
from django.core.mail import send_mail

@receiver(post_save, sender=User)
def send_welcome_email(sender, instance, created, **kwargs):
    if created:
        send_mail(
            subject='Welcome to our site! 🎉',
            message=f'Hi {instance.username}! Thanks for joining!',
            from_email='noreply@mysite.com',
            recipient_list=[instance.email],
            fail_silently=True,
        )
        print(f"📧 Welcome email sent to {instance.email}")

# Now every new user gets a welcome email automatically!`,language:"python"},{heading:"🗑️ Using pre_delete Signal",content:"Do something before an object is deleted!",code:`# File: myapp/signals.py

from django.db.models.signals import pre_delete, post_delete
from django.dispatch import receiver
from .models import Post
import logging

logger = logging.getLogger(__name__)

@receiver(pre_delete, sender=Post)
def log_post_deletion(sender, instance, **kwargs):
    """
    Log before deleting a post
    """
    logger.warning(
        f"🗑️ About to delete post: {instance.title} by {instance.author}"
    )

@receiver(post_delete, sender=Post)
def delete_post_files(sender, instance, **kwargs):
    """
    Delete associated files after post is deleted
    """
    if instance.image:
        # Delete the image file
        import os
        if os.path.isfile(instance.image.path):
            os.remove(instance.image.path)
            print(f"🖼️ Deleted image: {instance.image.name}")`,language:"python"},{heading:"🔑 User Login/Logout Signals",content:"Track when users log in and out!",code:`# File: myapp/signals.py

from django.contrib.auth.signals import (
    user_logged_in,
    user_logged_out,
    user_login_failed
)
from django.dispatch import receiver
from django.utils import timezone

@receiver(user_logged_in)
def on_user_logged_in(sender, request, user, **kwargs):
    """
    Track when user logs in
    """
    print(f"👋 {user.username} logged in at {timezone.now()}")
    
    # Update last login
    user.last_login = timezone.now()
    user.save()
    
    # Or create a login history entry
    # LoginHistory.objects.create(user=user, ip=get_client_ip(request))

@receiver(user_logged_out)
def on_user_logged_out(sender, request, user, **kwargs):
    """
    Track when user logs out
    """
    if user:
        print(f"👋 {user.username} logged out")

@receiver(user_login_failed)
def on_user_login_failed(sender, credentials, request, **kwargs):
    """
    Track failed login attempts
    """
    username = credentials.get('username')
    print(f"❌ Failed login attempt for: {username}")`,language:"python"},{heading:"🎨 Creating Custom Signals",content:"Make your own signals for custom events!",code:`# File: myapp/signals.py

from django.dispatch import Signal, receiver

# Create custom signal
post_published = Signal()  # When a blog post is published

# File: myapp/views.py

from .signals import post_published

def publish_post(request, post_id):
    post = Post.objects.get(id=post_id)
    post.is_published = True
    post.save()
    
    # Send the signal!
    post_published.send(
        sender=Post,
        post=post,
        published_by=request.user
    )
    
    return redirect('post-detail', id=post.id)

# File: myapp/handlers.py

@receiver(post_published)
def notify_subscribers(sender, post, published_by, **kwargs):
    """
    Notify all subscribers when post is published
    """
    print(f"📢 Post published: {post.title}")
    # Send emails to subscribers
    subscribers = post.author.subscribers.all()
    for subscriber in subscribers:
        send_mail(
            subject=f'New post from {post.author}!',
            message=f'{post.title}\\n\\n{post.content[:100]}...',
            from_email='noreply@mysite.com',
            recipient_list=[subscriber.email],
        )

@receiver(post_published)
def create_notification(sender, post, published_by, **kwargs):
    """
    Create in-app notification
    """
    Notification.objects.create(
        user=post.author,
        message=f'Your post "{post.title}" is now live! 🎉'
    )`,language:"python",note:"Custom signals let you create your own events! Super powerful! 💪"},{heading:"⚡ Signal Best Practices",content:"Tips for using signals effectively!",points:["✓ Keep signal handlers simple and fast","✓ Don't do heavy processing in signals","✓ Use signals for side effects, not core logic","✓ Be careful of infinite loops (signal triggering signal)","✓ Document your signals well","✓ Consider using Celery for slow tasks (emails, etc.)"],code:`# Good: Simple, fast operations
@receiver(post_save, sender=User)
def create_profile(sender, instance, created, **kwargs):
    if created:
        UserProfile.objects.create(user=instance)  # Fast! ✅

# Bad: Slow operations
@receiver(post_save, sender=User)
def slow_operation(sender, instance, created, **kwargs):
    if created:
        # This is too slow! ❌
        send_100_emails()
        resize_50_images()
        call_slow_api()

# Better: Use background tasks
@receiver(post_save, sender=User)
def trigger_background_task(sender, instance, created, **kwargs):
    if created:
        # Send to background queue
        send_welcome_email.delay(instance.id)  # Celery task`,language:"python"}],challenge:"Create a signal that sends you a message every time someone creates a post! 📬"},15:{title:"Django REST Framework (DRF)",subtitle:"Build powerful APIs!",emoji:"🚀",realWorldExample:"APIs are like a waiter at a restaurant! 🍽️ Your app asks the API for data (order food), and the API brings it back in a format your app can use (delivers your meal)!",quickTip:"REST APIs let mobile apps, other websites, and more talk to your Django backend! 📱",sections:[{heading:"🌐 What is a REST API?",content:"REST APIs let different programs talk to your Django app!",points:["API = Application Programming Interface","REST = Representational State Transfer (a style)","Send data as JSON (like a dictionary)","Use HTTP methods: GET, POST, PUT, DELETE","Perfect for mobile apps, JavaScript frontends","Works with any programming language!"],code:`# Example API Request:
GET /api/posts/

# Response (JSON):
[
    {"id": 1, "title": "Hello World", "author": "Alex"},
    {"id": 2, "title": "Django is Cool", "author": "Sam"}
]

# Your mobile app, website, or any program can use this!`,language:"json"},{heading:"📦 Installing Django REST Framework",content:"First, install DRF!",code:`# Install Django REST Framework
pip install djangorestframework

# File: settings.py

INSTALLED_APPS = [
    # ... other apps ...
    'rest_framework',
]

# Optional: Add settings
REST_FRAMEWORK = {
    'DEFAULT_PAGINATION_CLASS': 'rest_framework.pagination.PageNumberPagination',
    'PAGE_SIZE': 10
}`,language:"python",note:"DRF is a separate package that adds API superpowers to Django! 🦸"},{heading:"📝 Creating a Serializer",content:"Serializers convert Python objects to JSON and back!",code:`# File: myapp/serializers.py (create this file)

from rest_framework import serializers
from .models import Post

class PostSerializer(serializers.ModelSerializer):
    class Meta:
        model = Post
        fields = ['id', 'title', 'content', 'author', 'created_at']
        # Or use '__all__' for all fields

# What it does:
post = Post.objects.get(id=1)
serializer = PostSerializer(post)
print(serializer.data)
# Output: {'id': 1, 'title': 'Hello', 'content': '...', ...}

# Convert back:
serializer = PostSerializer(data={'title': 'New Post', 'content': '...'})
if serializer.is_valid():
    serializer.save()  # Creates a Post!`,language:"python"},{heading:"🎯 Creating API Views",content:"Build views that return JSON instead of HTML!",code:`# File: myapp/views.py

from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Post
from .serializers import PostSerializer

@api_view(['GET'])
def post_list(request):
    """
    List all posts
    """
    posts = Post.objects.all()
    serializer = PostSerializer(posts, many=True)  # many=True for lists
    return Response(serializer.data)

@api_view(['GET', 'PUT', 'DELETE'])
def post_detail(request, pk):
    """
    Get, update, or delete a specific post
    """
    try:
        post = Post.objects.get(pk=pk)
    except Post.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)
    
    if request.method == 'GET':
        serializer = PostSerializer(post)
        return Response(serializer.data)
    
    elif request.method == 'PUT':
        serializer = PostSerializer(post, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    elif request.method == 'DELETE':
        post.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

# File: myapp/urls.py

urlpatterns = [
    path('api/posts/', post_list),
    path('api/posts/<int:pk>/', post_detail),
]`,language:"python"},{heading:"🏗️ Using ViewSets (Easier!)",content:"ViewSets make APIs even easier - all CRUD in one class!",code:`# File: myapp/views.py

from rest_framework import viewsets
from .models import Post
from .serializers import PostSerializer

class PostViewSet(viewsets.ModelViewSet):
    """
    Automatically provides:
    - list (GET /posts/)
    - create (POST /posts/)
    - retrieve (GET /posts/1/)
    - update (PUT /posts/1/)
    - destroy (DELETE /posts/1/)
    """
    queryset = Post.objects.all()
    serializer_class = PostSerializer

# File: myapp/urls.py

from rest_framework.routers import DefaultRouter
from .views import PostViewSet

router = DefaultRouter()
router.register(r'posts', PostViewSet)

urlpatterns = router.urls

# That's it! All CRUD operations work automatically! 🎉`,language:"python",note:"ViewSets are like magic - write 4 lines, get a complete API! ✨"},{heading:"🔐 API Authentication",content:"Protect your API so only authorized users can access it!",code:`# File: settings.py

REST_FRAMEWORK = {
    'DEFAULT_AUTHENTICATION_CLASSES': [
        'rest_framework.authentication.SessionAuthentication',
        'rest_framework.authentication.TokenAuthentication',
    ],
    'DEFAULT_PERMISSION_CLASSES': [
        'rest_framework.permissions.IsAuthenticatedOrReadOnly',
    ],
}

# Token Authentication:

# 1. Add to INSTALLED_APPS
INSTALLED_APPS = [
    # ...
    'rest_framework.authtoken',
]

# 2. Run migrations
python manage.py migrate

# 3. Create tokens for users
from rest_framework.authtoken.models import Token
token = Token.objects.create(user=user)
print(token.key)  # Give this to the client

# 4. Client sends token in header:
# Authorization: Token 9944b09199c62bcf9418ad846dd0e4bbdfc6ee4b

# File: views.py
from rest_framework.permissions import IsAuthenticated

class PostViewSet(viewsets.ModelViewSet):
    queryset = Post.objects.all()
    serializer_class = PostSerializer
    permission_classes = [IsAuthenticated]  # Must be logged in!`,language:"python"},{heading:"🎨 Custom Serializer Fields",content:"Control exactly what data is returned!",code:`# File: serializers.py

from rest_framework import serializers
from .models import Post, Comment

class CommentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Comment
        fields = ['id', 'text', 'author', 'created_at']

class PostSerializer(serializers.ModelSerializer):
    # Include related comments
    comments = CommentSerializer(many=True, read_only=True)
    
    # Custom field
    comment_count = serializers.SerializerMethodField()
    
    # Make author_name instead of just author ID
    author_name = serializers.CharField(source='author.username', read_only=True)
    
    class Meta:
        model = Post
        fields = ['id', 'title', 'content', 'author_name', 'comments', 'comment_count']
    
    def get_comment_count(self, obj):
        return obj.comments.count()

# Result:
{
    "id": 1,
    "title": "Hello",
    "content": "...",
    "author_name": "Alex",
    "comment_count": 5,
    "comments": [
        {"id": 1, "text": "Nice!", ...},
        {"id": 2, "text": "Cool!", ...}
    ]
}`,language:"python"},{heading:"🔍 Filtering & Searching",content:"Let users search and filter your API!",code:`# Install django-filter
pip install django-filter

# File: settings.py

INSTALLED_APPS = [
    # ...
    'django_filters',
]

REST_FRAMEWORK = {
    'DEFAULT_FILTER_BACKENDS': [
        'django_filters.rest_framework.DjangoFilterBackend',
        'rest_framework.filters.SearchFilter',
        'rest_framework.filters.OrderingFilter',
    ],
}

# File: views.py

class PostViewSet(viewsets.ModelViewSet):
    queryset = Post.objects.all()
    serializer_class = PostSerializer
    filterset_fields = ['author', 'category', 'is_published']
    search_fields = ['title', 'content']
    ordering_fields = ['created_at', 'title']

# Now you can use:
# /api/posts/?author=1              # Filter by author
# /api/posts/?search=django         # Search in title/content
# /api/posts/?ordering=-created_at  # Order by newest`,language:"python"},{heading:"📱 Testing Your API",content:"Use these tools to test your API!",code:`# 1. Django REST Framework Web Interface
# Just visit your API URL in a browser!
# http://localhost:8000/api/posts/
# You'll see a beautiful interface to test your API! 🎨

# 2. Using curl (command line)
curl http://localhost:8000/api/posts/

# 3. Using Python requests
import requests

# GET request
response = requests.get('http://localhost:8000/api/posts/')
print(response.json())

# POST request
data = {'title': 'New Post', 'content': 'Hello!'}
response = requests.post('http://localhost:8000/api/posts/', json=data)

# With authentication
headers = {'Authorization': 'Token YOUR_TOKEN_HERE'}
response = requests.get('http://localhost:8000/api/posts/', headers=headers)

# 4. Browser tools: Postman, Insomnia (free!)`,language:"python",note:"DRF's built-in interface makes testing super easy! Just use your browser! 🌐"}],challenge:"Create a simple API for your favorite books! Include title, author, and rating! 📚"},16:{title:"Security in Django",subtitle:"Keep your website safe from bad guys!",emoji:"🛡️",realWorldExample:"Security is like having locks on your doors and windows! 🔒 Django comes with built-in protection against common attacks - it's like having a security guard!",quickTip:"Django protects you automatically from many attacks - but you still need to follow best practices! 🛡️",sections:[{heading:"🔐 Django's Built-in Security",content:"Django protects you from common attacks automatically!",points:["🛡️ CSRF Protection - Stops fake form submissions","🚫 SQL Injection Protection - ORM prevents malicious database queries","⚠️ XSS Protection - Auto-escapes HTML in templates","🔒 Password Hashing - Never stores plain text passwords","🎯 Clickjacking Protection - Prevents your site being framed","✅ Security middleware enabled by default"],code:`# Django does this automatically:

# 1. CSRF Protection
{% csrf_token %}  # In every form

# 2. SQL Injection Prevention
User.objects.filter(username=user_input)  # Safe! ✅
# vs raw SQL with user input (dangerous!) ❌

# 3. XSS Protection
{{ user_input }}  # Automatically escaped!
{{ user_input|safe }}  # Only if you trust it!

# 4. Password Hashing
user.set_password('plain_password')  # Automatically hashed!`,language:"django",note:"Django is secure by default - but you need to use it correctly! 🎯"},{heading:"🔑 Secure Password Storage",content:"Django handles passwords safely!",code:`# ALWAYS use these methods:

from django.contrib.auth.models import User

# Create user (password auto-hashed)
user = User.objects.create_user(
    username='alex',
    password='secretpassword'
)

# Check password
if user.check_password('secretpassword'):
    print("Correct! ✅")

# Change password
user.set_password('newpassword')
user.save()

# NEVER do this:
user.password = 'plaintext'  # ❌ WRONG!

# Password is stored as:
# "pbkdf2_sha256$260000$..." (hashed and salted)`,language:"python"},{heading:"🌐 HTTPS and Secure Settings",content:"Important security settings for production!",code:`# File: settings.py (for production)

# Force HTTPS
SECURE_SSL_REDIRECT = True

# Secure cookies
SESSION_COOKIE_SECURE = True
CSRF_COOKIE_SECURE = True

# Prevent browsers from guessing content type
SECURE_CONTENT_TYPE_NOSNIFF = True

# Enable browser XSS protection
SECURE_BROWSER_XSS_FILTER = True

# Prevent clickjacking
X_FRAME_OPTIONS = 'DENY'

# HSTS - Force HTTPS for specified time
SECURE_HSTS_SECONDS = 31536000  # 1 year
SECURE_HSTS_INCLUDE_SUBDOMAINS = True
SECURE_HSTS_PRELOAD = True

# Hide Django version
SECURE_REFERRER_POLICY = 'same-origin'`,language:"python",note:"Only enable these in production with HTTPS! 🔒"},{heading:"🚫 Protecting Against CSRF",content:"CSRF = Cross-Site Request Forgery. Django stops it automatically!",code:`# Always include CSRF token in forms:

<!-- ✅ Safe Form -->
<form method="POST">
    {% csrf_token %}
    <input type="text" name="username">
    <button type="submit">Submit</button>
</form>

<!-- ❌ Unsafe Form - will be rejected! -->
<form method="POST">
    <input type="text" name="username">
    <button type="submit">Submit</button>
</form>

# In AJAX requests:
fetch('/api/endpoint/', {
    method: 'POST',
    headers: {
        'X-CSRFToken': getCookie('csrftoken'),
        'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
});`,language:"django"},{heading:"✨ Preventing XSS Attacks",content:"XSS = Cross-Site Scripting. Django escapes HTML automatically!",code:`# Django automatically escapes dangerous HTML:

# User enters: <script>alert('hacked!')<\/script>
{{ user_input }}
# Renders as: &lt;script&gt;alert('hacked!')&lt;/script&gt;
# Browser shows it as text, not code! ✅

# Only mark as safe if you trust the source:
{{ trusted_html|safe }}  # Use carefully!

# In Python code:
from django.utils.html import escape

safe_text = escape(user_input)  # Escapes HTML

# Allow specific HTML tags:
from django.utils.html import strip_tags

clean_text = strip_tags(user_input)  # Removes all HTML`,language:"django",note:"Never use |safe on user input unless you know it's safe! 🚨"},{heading:"🔐 Environment Variables for Secrets",content:"Never hardcode secrets in code!",code:`# ❌ BAD - secrets in code:
SECRET_KEY = 'django-insecure-hardcoded-key-123'
DATABASE_PASSWORD = 'mypassword123'

# ✅ GOOD - use environment variables:

# 1. Install python-decouple
pip install python-decouple

# 2. Create .env file (add to .gitignore!)
# File: .env
SECRET_KEY=your-secret-key-here
DEBUG=False
DATABASE_URL=postgres://user:pass@localhost/dbname

# 3. Use in settings.py
from decouple import config

SECRET_KEY = config('SECRET_KEY')
DEBUG = config('DEBUG', default=False, cast=bool)
DATABASE_URL = config('DATABASE_URL')

# 4. Add .env to .gitignore
echo ".env" >> .gitignore

# Secrets never go to GitHub! 🎉`,language:"python"},{heading:"👤 User Input Validation",content:"Always validate and sanitize user input!",code:`# Use Django forms for validation:

from django import forms

class CommentForm(forms.Form):
    text = forms.CharField(
        max_length=500,
        min_length=1,
        strip=True  # Remove whitespace
    )
    email = forms.EmailField()  # Validates email format
    
    def clean_text(self):
        text = self.cleaned_data['text']
        
        # Check for spam keywords
        spam_words = ['spam', 'viagra', 'casino']
        if any(word in text.lower() for word in spam_words):
            raise forms.ValidationError('Spam detected! 🚫')
        
        return text

# Never trust user input:
# ❌ eval(user_input)  # VERY DANGEROUS!
# ❌ exec(user_input)  # VERY DANGEROUS!

# Always validate file uploads:
def clean_file(self):
    file = self.cleaned_data['file']
    if file.size > 5 * 1024 * 1024:  # 5MB
        raise forms.ValidationError('File too large!')
    return file`,language:"python"},{heading:"🎯 Security Best Practices",content:"Follow these tips to keep your site secure!",points:["✓ Keep Django and packages updated","✓ Use strong SECRET_KEY (long, random)","✓ Set DEBUG = False in production","✓ Use ALLOWED_HOSTS in production","✓ Always use {% csrf_token %} in forms","✓ Never store passwords in plain text","✓ Use environment variables for secrets","✓ Validate all user input","✓ Use HTTPS in production","✓ Regular security audits"],code:`# File: settings.py (Production)

# ✅ Good production settings:
DEBUG = False
ALLOWED_HOSTS = ['yourdomain.com', 'www.yourdomain.com']
SECRET_KEY = config('SECRET_KEY')  # From environment variable

# ✅ Keep packages updated:
pip install --upgrade django
pip list --outdated

# ✅ Security checklist:
python manage.py check --deploy`,language:"python"}],challenge:"Run python manage.py check --deploy and fix any security warnings! 🔒"},17:{title:"Testing & Debugging",subtitle:"Find and fix bugs like a detective!",emoji:"🐛",realWorldExample:"Testing is like checking your homework before turning it in! ✅ You make sure everything works correctly so users don't find problems later!",quickTip:"Write tests as you code - it saves time finding bugs later! 🎯",sections:[{heading:"🧪 Why Test?",content:"Testing helps you find bugs before your users do!",points:["✓ Catch bugs early","✓ Make sure your code actually works","✓ Prevent regressions (old bugs coming back)","✓ Document how your code should work","✓ Confidence to refactor code","✓ Professional development practice"],code:`# Without tests:
# 😰 "Did I break something?"
# 😱 "Users found a bug!"
# 😭 "I can't remember how this works!"

# With tests:
# 😊 "All tests pass - deploy with confidence!"
# 🎉 "Tests caught the bug before users saw it!"
# 💪 "Tests document how it works!"`,language:"python"},{heading:"✅ Writing Your First Test",content:"Django makes testing easy!",code:`# File: myapp/tests.py

from django.test import TestCase
from .models import Post

class PostModelTest(TestCase):
    def setUp(self):
        # Runs before each test
        Post.objects.create(
            title="Test Post",
            content="Test content"
        )
    
    def test_post_creation(self):
        """Test that post was created correctly"""
        post = Post.objects.get(title="Test Post")
        self.assertEqual(post.content, "Test content")
        self.assertIsNotNone(post.created_at)
    
    def test_post_str(self):
        """Test __str__ method"""
        post = Post.objects.get(title="Test Post")
        self.assertEqual(str(post), "Test Post")
    
    def test_post_count(self):
        """Test post count"""
        count = Post.objects.count()
        self.assertEqual(count, 1)

# Run tests:
python manage.py test`,language:"python",note:'Each test method must start with "test_" 🎯'},{heading:"🎯 Testing Views",content:"Test that your views work correctly!",code:`# File: myapp/tests.py

from django.test import TestCase, Client
from django.urls import reverse
from .models import Post

class PostViewTest(TestCase):
    def setUp(self):
        self.client = Client()
        self.post = Post.objects.create(
            title="Test Post",
            content="Test content"
        )
    
    def test_post_list_view(self):
        """Test post list view"""
        response = self.client.get(reverse('post-list'))
        
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "Test Post")
        self.assertTemplateUsed(response, 'post_list.html')
    
    def test_post_detail_view(self):
        """Test post detail view"""
        url = reverse('post-detail', args=[self.post.id])
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "Test content")
    
    def test_post_create_view(self):
        """Test creating a post"""
        response = self.client.post(reverse('post-create'), {
            'title': 'New Post',
            'content': 'New content'
        })
        
        self.assertEqual(response.status_code, 302)  # Redirect
        self.assertTrue(Post.objects.filter(title='New Post').exists())`,language:"python"},{heading:"🔐 Testing Authentication",content:"Test login, logout, and permissions!",code:`# File: myapp/tests.py

from django.test import TestCase
from django.contrib.auth.models import User

class AuthenticationTest(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            username='testuser',
            password='testpass123'
        )
    
    def test_login(self):
        """Test user can log in"""
        logged_in = self.client.login(
            username='testuser',
            password='testpass123'
        )
        self.assertTrue(logged_in)
    
    def test_protected_view(self):
        """Test protected view requires login"""
        # Without login
        response = self.client.get(reverse('profile'))
        self.assertEqual(response.status_code, 302)  # Redirects to login
        
        # With login
        self.client.login(username='testuser', password='testpass123')
        response = self.client.get(reverse('profile'))
        self.assertEqual(response.status_code, 200)  # Success!`,language:"python"},{heading:"📝 Testing Forms",content:"Make sure your forms validate correctly!",code:`# File: myapp/tests.py

from django.test import TestCase
from .forms import PostForm

class PostFormTest(TestCase):
    def test_valid_form(self):
        """Test form with valid data"""
        form = PostForm(data={
            'title': 'Test Post',
            'content': 'Test content'
        })
        self.assertTrue(form.is_valid())
    
    def test_invalid_form_empty_title(self):
        """Test form rejects empty title"""
        form = PostForm(data={
            'title': '',
            'content': 'Test content'
        })
        self.assertFalse(form.is_valid())
        self.assertIn('title', form.errors)
    
    def test_title_too_short(self):
        """Test title minimum length"""
        form = PostForm(data={
            'title': 'Hi',  # Too short
            'content': 'Test content'
        })
        self.assertFalse(form.is_valid())`,language:"python"},{heading:"🔍 Debugging with Print Statements",content:"The simplest debugging technique!",code:`# File: views.py

def my_view(request):
    print("🔍 View called!")
    print(f"Method: {request.method}")
    print(f"User: {request.user}")
    
    posts = Post.objects.all()
    print(f"📊 Found {posts.count()} posts")
    
    for post in posts:
        print(f"  - {post.title}")
    
    return render(request, 'template.html', {'posts': posts})

# Check your terminal/console to see the output!`,language:"python",note:"Print statements are simple but effective! 🎯"},{heading:"🐛 Using Django Debug Toolbar",content:"See exactly what's happening in your Django app!",code:`# Install:
pip install django-debug-toolbar

# File: settings.py

INSTALLED_APPS = [
    # ...
    'debug_toolbar',
]

MIDDLEWARE = [
    # ...
    'debug_toolbar.middleware.DebugToolbarMiddleware',
]

INTERNAL_IPS = [
    '127.0.0.1',
]

# File: urls.py

import debug_toolbar

urlpatterns = [
    # ...
    path('__debug__/', include(debug_toolbar.urls)),
]

# Now visit your site - you'll see a toolbar on the right!
# Shows: SQL queries, templates used, time taken, and more! 🎉`,language:"python"},{heading:"📊 Test Coverage",content:"See how much of your code is tested!",code:`# Install coverage:
pip install coverage

# Run tests with coverage:
coverage run --source='.' manage.py test

# See coverage report:
coverage report

# Results:
# Name                  Stmts   Miss  Cover
# -----------------------------------------
# myapp/models.py          20      2    90%
# myapp/views.py           30      5    83%
# myapp/forms.py           15      0   100%
# -----------------------------------------
# TOTAL                    65      7    89%

# Generate HTML report:
coverage html
# Open htmlcov/index.html in browser for detailed view

# Aim for 80%+ coverage! 🎯`,language:"bash"},{heading:"💡 Debugging Tips",content:"Become a debugging master!",points:["🔍 Read error messages carefully - they tell you what's wrong!","📍 Check the line number in the error","🖨️ Use print() statements to see what's happening","🐛 Use Django Debug Toolbar to see queries and timing","📝 Add logging instead of print for production","🧪 Write tests to catch bugs early","🔄 Use git to see what changed recently","💬 Ask for help - describe what you tried","🎯 Break complex code into smaller functions","☕ Take a break - fresh eyes find bugs faster!"],code:`# Common debugging workflow:

# 1. Read the error message
# Traceback tells you EXACTLY where the error is!

# 2. Add print statements
print(f"🔍 Value of x: {x}")
print(f"🔍 Type of y: {type(y)}")

# 3. Check your logic
if condition:
    print("✅ Condition is True")
else:
    print("❌ Condition is False")

# 4. Test small pieces
# Instead of testing the whole view, test just the function

# 5. Use the Django shell
python manage.py shell
>>> from myapp.models import Post
>>> Post.objects.all()
# Try your code interactively!`,language:"python"}],challenge:"Write tests for one of your models and one of your views! Aim for 100% coverage! 🎯"},18:{title:"Deployment",subtitle:"Launch your website to the world!",emoji:"🌍",realWorldExample:"Deployment is like opening your lemonade stand to customers! 🍋 You've built everything, now it's time to let everyone visit your website on the internet!",quickTip:"Start with easy platforms like Render or Railway - they're free and beginner-friendly! 🚀",sections:[{heading:"🎯 Development vs Production",content:"Your local computer vs the real internet!",points:["💻 Development: Your computer, DEBUG=True, small database","🌍 Production: Server on internet, DEBUG=False, real users","🔧 Development: Quick changes, errors are OK","🛡️ Production: Stable, secure, fast, no errors!","📊 Production needs: Database, static files, HTTPS, domain name"],code:`# File: settings.py (before deployment)

# ❌ Development settings:
DEBUG = True
ALLOWED_HOSTS = []
SECRET_KEY = 'django-insecure-hardcoded...'

# ✅ Production settings:
DEBUG = False
ALLOWED_HOSTS = ['yourdomain.com', 'www.yourdomain.com']
SECRET_KEY = os.environ.get('SECRET_KEY')  # From environment variable`,language:"python"},{heading:"📦 Preparing for Deployment",content:"Get your project ready for the world!",code:`# 1. Create requirements.txt
pip freeze > requirements.txt

# 2. Create .env file for secrets
# File: .env (add to .gitignore!)
SECRET_KEY=your-secret-key-here
DEBUG=False
DATABASE_URL=postgres://...

# 3. Update settings.py
from decouple import config

SECRET_KEY = config('SECRET_KEY')
DEBUG = config('DEBUG', default=False, cast=bool)

# 4. Set ALLOWED_HOSTS
ALLOWED_HOSTS = ['yourdomain.com', '.herokuapp.com']

# 5. Configure static files
STATIC_ROOT = BASE_DIR / 'staticfiles'
STATIC_URL = '/static/'

# 6. Create Procfile (for some platforms)
# File: Procfile
web: gunicorn myproject.wsgi

# 7. Install gunicorn
pip install gunicorn
pip freeze > requirements.txt`,language:"python"},{heading:"🚀 Deploy to Render (Easy & Free!)",content:"Render is beginner-friendly and has a free tier!",code:`# Step 1: Prepare your project
pip install gunicorn whitenoise
pip freeze > requirements.txt

# Step 2: Update settings.py
# Add whitenoise for static files
MIDDLEWARE = [
    'django.middleware.security.SecurityMiddleware',
    'whitenoise.middleware.WhiteNoiseMiddleware',  # Add this!
    # ... other middleware ...
]

STATIC_ROOT = BASE_DIR / 'staticfiles'
STATICFILES_STORAGE = 'whitenoise.storage.CompressedManifestStaticFilesStorage'

# Step 3: Create build.sh
#!/usr/bin/env bash
set -o errexit

pip install -r requirements.txt
python manage.py collectstatic --no-input
python manage.py migrate

# Step 4: Push to GitHub
git init
git add .
git commit -m "Ready for deployment"
git push

# Step 5: Go to render.com
# 1. Sign up with GitHub
# 2. Create new Web Service
# 3. Connect your repository
# 4. Set build command: ./build.sh
# 5. Set start command: gunicorn myproject.wsgi:application
# 6. Add environment variables (SECRET_KEY, etc.)
# 7. Click Deploy!

# Your site is live! 🎉`,language:"bash",note:"Render is super easy for beginners! Free tier available! 🎁"},{heading:"🎨 Collecting Static Files",content:"Get your CSS, JS, and images ready for production!",code:`# File: settings.py

import os

# Static files (CSS, JavaScript, Images)
STATIC_URL = '/static/'
STATIC_ROOT = BASE_DIR / 'staticfiles'

# Media files (user uploads)
MEDIA_URL = '/media/'
MEDIA_ROOT = BASE_DIR / 'media'

# Install whitenoise for serving static files
pip install whitenoise

# Add to MIDDLEWARE (settings.py)
MIDDLEWARE = [
    'django.middleware.security.SecurityMiddleware',
    'whitenoise.middleware.WhiteNoiseMiddleware',  # Right after SecurityMiddleware
    # ...
]

# Collect static files
python manage.py collectstatic

# This copies all static files to STATIC_ROOT folder`,language:"python"},{heading:"🗄️ Database for Production",content:"Use a real database (not SQLite) for production!",code:`# For production, use PostgreSQL

# Install:
pip install psycopg2-binary dj-database-url

# File: settings.py

import dj_database_url

# Development database
if DEBUG:
    DATABASES = {
        'default': {
            'ENGINE': 'django.db.backends.sqlite3',
            'NAME': BASE_DIR / 'db.sqlite3',
        }
    }
else:
    # Production database (from environment variable)
    DATABASES = {
        'default': dj_database_url.config(
            default=config('DATABASE_URL')
        )
    }

# Most hosting platforms provide DATABASE_URL automatically!`,language:"python"},{heading:"✅ Pre-Deployment Checklist",content:"Make sure everything is ready!",points:["☑️ DEBUG = False in production","☑️ SECRET_KEY in environment variable","☑️ ALLOWED_HOSTS configured","☑️ requirements.txt up to date","☑️ Static files collected","☑️ Database migrations run","☑️ HTTPS enabled","☑️ Environment variables set","☑️ Tests passing","☑️ Security check: python manage.py check --deploy"],code:`# Run Django's deployment checklist:
python manage.py check --deploy

# Fix any warnings or errors!

# Test your production settings locally:
DEBUG=False python manage.py runserver

# Make sure everything still works!`,language:"bash"},{heading:"🎓 After Deployment",content:"Your site is live - now what?",points:["🎉 Visit your live website!","📊 Monitor for errors (check logs)","🔄 Set up automatic deploys from GitHub","🔒 Enable HTTPS/SSL certificate","📧 Set up email (for password resets, etc.)","🗄️ Set up database backups","📈 Add analytics (optional)","🐛 Monitor for bugs and fix them","🚀 Keep improving your site!"],code:`# Common post-deployment tasks:

# 1. Run migrations on production
python manage.py migrate

# 2. Create superuser on production
python manage.py createsuperuser

# 3. Collect static files
python manage.py collectstatic

# 4. Check logs
# Most platforms have a logs viewer

# 5. Set up custom domain (optional)
# Configure DNS to point to your hosting platform

# Congrats! Your site is live! 🎊`,language:"bash"},{heading:"🆓 Free Hosting Options",content:"Great platforms for beginners!",points:["🟢 Render.com - Easy, free tier, great for Django","🚂 Railway.app - Simple, modern, free tier","🔷 PythonAnywhere - Django-friendly, free tier","📦 Heroku - Classic choice (paid)","☁️ Vercel/Netlify - For frontend (with DRF backend)","💎 Choose based on your needs and comfort level!"],code:`# Render.com (Recommended for beginners!)
# ✅ Pros: Easy, free tier, auto-deploy from GitHub
# ✅ Great documentation for Django

# Railway.app
# ✅ Pros: Modern UI, simple setup
# ✅ Easy environment variables

# PythonAnywhere
# ✅ Pros: Django-specific, web-based console
# ✅ Good for learners

# All have free tiers perfect for learning! 🎓`,language:"text"}],challenge:"Deploy your Django project to Render or Railway! Share your live website URL! 🚀"}};function E0({code:n,language:r="python",darkMode:i}){const[a,c]=X.useState(!1),f=()=>{navigator.clipboard.writeText(n),c(!0),setTimeout(()=>c(!1),2e3)};return v.jsxs("div",{className:`relative rounded-xl overflow-hidden ${i?"bg-gray-900":"bg-gray-100"} shadow-lg`,children:[v.jsxs("div",{className:`flex items-center justify-between px-4 py-2 ${i?"bg-gray-800 border-b border-gray-700":"bg-gray-200 border-b border-gray-300"}`,children:[v.jsx("span",{className:`text-sm ${i?"text-gray-400":"text-gray-600"}`,children:r}),v.jsx("button",{onClick:f,className:`flex items-center gap-2 px-3 py-1 rounded-lg transition-all duration-200 ${a?"bg-green-500 text-white":i?"bg-gray-700 text-gray-300 hover:bg-gray-600":"bg-gray-300 text-gray-700 hover:bg-gray-400"}`,children:a?v.jsxs(v.Fragment,{children:[v.jsx(Bp,{size:16}),v.jsx("span",{className:"text-sm",children:"Copied!"})]}):v.jsxs(v.Fragment,{children:[v.jsx(Ky,{size:16}),v.jsx("span",{className:"text-sm",children:"Copy"})]})})]}),v.jsx("pre",{className:`p-4 overflow-x-auto ${i?"text-gray-100":"text-gray-800"}`,children:v.jsx("code",{className:"text-sm font-mono",children:n})})]})}const qp=X.createContext({});function j0(n){const r=X.useRef(null);return r.current===null&&(r.current=n()),r.current}const D0=typeof window<"u",A0=D0?X.useLayoutEffect:X.useEffect,Yl=X.createContext(null);function Gl(n,r){n.indexOf(r)===-1&&n.push(r)}function $i(n,r){const i=n.indexOf(r);i>-1&&n.splice(i,1)}const zt=(n,r,i)=>i>r?r:i<n?n:i;let Kl=()=>{};const Xt={},Wp=n=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(n);function Hp(n){return typeof n=="object"&&n!==null}const $p=n=>/^0[^.\s]+$/u.test(n);function Yp(n){let r;return()=>(r===void 0&&(r=n()),r)}const St=n=>n,R0=(n,r)=>i=>r(n(i)),xs=(...n)=>n.reduce(R0),ms=(n,r,i)=>{const a=r-n;return a===0?1:(i-n)/a};class Ql{constructor(){this.subscriptions=[]}add(r){return Gl(this.subscriptions,r),()=>$i(this.subscriptions,r)}notify(r,i,a){const c=this.subscriptions.length;if(c)if(c===1)this.subscriptions[0](r,i,a);else for(let f=0;f<c;f++){const d=this.subscriptions[f];d&&d(r,i,a)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}}const Rt=n=>n*1e3,xt=n=>n/1e3;function Gp(n,r){return r?n*(1e3/r):0}const Kp=(n,r,i)=>(((1-3*i+3*r)*n+(3*i-6*r))*n+3*r)*n,F0=1e-7,N0=12;function L0(n,r,i,a,c){let f,d,h=0;do d=r+(i-r)/2,f=Kp(d,a,c)-n,f>0?i=d:r=d;while(Math.abs(f)>F0&&++h<N0);return d}function Ss(n,r,i,a){if(n===r&&i===a)return St;const c=f=>L0(f,0,1,n,i);return f=>f===0||f===1?f:Kp(c(f),r,a)}const Qp=n=>r=>r<=.5?n(2*r)/2:(2-n(2*(1-r)))/2,Xp=n=>r=>1-n(1-r),Zp=Ss(.33,1.53,.69,.99),Xl=Xp(Zp),Jp=Qp(Xl),eh=n=>(n*=2)<1?.5*Xl(n):.5*(2-Math.pow(2,-10*(n-1))),Zl=n=>1-Math.sin(Math.acos(n)),th=Xp(Zl),nh=Qp(Zl),M0=Ss(.42,0,1,1),V0=Ss(0,0,.58,1),rh=Ss(.42,0,.58,1),I0=n=>Array.isArray(n)&&typeof n[0]!="number",sh=n=>Array.isArray(n)&&typeof n[0]=="number",O0={linear:St,easeIn:M0,easeInOut:rh,easeOut:V0,circIn:Zl,circInOut:nh,circOut:th,backIn:Xl,backInOut:Jp,backOut:Zp,anticipate:eh},U0=n=>typeof n=="string",Cf=n=>{if(sh(n)){Kl(n.length===4);const[r,i,a,c]=n;return Ss(r,i,a,c)}else if(U0(n))return O0[n];return n},Li=["setup","read","resolveKeyframes","preUpdate","update","preRender","render","postRender"];function z0(n,r){let i=new Set,a=new Set,c=!1,f=!1;const d=new WeakSet;let h={delta:0,timestamp:0,isProcessing:!1};function m(g){d.has(g)&&(y.schedule(g),n()),g(h)}const y={schedule:(g,S=!1,_=!1)=>{const j=_&&c?i:a;return S&&d.add(g),j.has(g)||j.add(g),g},cancel:g=>{a.delete(g),d.delete(g)},process:g=>{if(h=g,c){f=!0;return}c=!0,[i,a]=[a,i],i.forEach(m),i.clear(),c=!1,f&&(f=!1,y.process(g))}};return y}const B0=40;function ih(n,r){let i=!1,a=!0;const c={delta:0,timestamp:0,isProcessing:!1},f=()=>i=!0,d=Li.reduce((O,B)=>(O[B]=z0(f),O),{}),{setup:h,read:m,resolveKeyframes:y,preUpdate:g,update:S,preRender:_,render:E,postRender:j}=d,L=()=>{const O=Xt.useManualTiming?c.timestamp:performance.now();i=!1,Xt.useManualTiming||(c.delta=a?1e3/60:Math.max(Math.min(O-c.timestamp,B0),1)),c.timestamp=O,c.isProcessing=!0,h.process(c),m.process(c),y.process(c),g.process(c),S.process(c),_.process(c),E.process(c),j.process(c),c.isProcessing=!1,i&&r&&(a=!1,n(L))},F=()=>{i=!0,a=!0,c.isProcessing||n(L)};return{schedule:Li.reduce((O,B)=>{const H=d[B];return O[B]=(ne,oe=!1,ee=!1)=>(i||F(),H.schedule(ne,oe,ee)),O},{}),cancel:O=>{for(let B=0;B<Li.length;B++)d[Li[B]].cancel(O)},state:c,steps:d}}const{schedule:me,cancel:xn,state:qe,steps:rl}=ih(typeof requestAnimationFrame<"u"?requestAnimationFrame:St,!0);let Ii;function q0(){Ii=void 0}const Je={now:()=>(Ii===void 0&&Je.set(qe.isProcessing||Xt.useManualTiming?qe.timestamp:performance.now()),Ii),set:n=>{Ii=n,queueMicrotask(q0)}},oh=n=>r=>typeof r=="string"&&r.startsWith(n),ah=oh("--"),W0=oh("var(--"),Jl=n=>W0(n)?H0.test(n.split("/*")[0].trim()):!1,H0=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function Ef(n){return typeof n!="string"?!1:n.split("/*")[0].includes("var(--")}const wr={test:n=>typeof n=="number",parse:parseFloat,transform:n=>n},gs={...wr,transform:n=>zt(0,1,n)},Mi={...wr,default:1},ds=n=>Math.round(n*1e5)/1e5,eu=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;function $0(n){return n==null}const Y0=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,tu=(n,r)=>i=>!!(typeof i=="string"&&Y0.test(i)&&i.startsWith(n)||r&&!$0(i)&&Object.prototype.hasOwnProperty.call(i,r)),lh=(n,r,i)=>a=>{if(typeof a!="string")return a;const[c,f,d,h]=a.match(eu);return{[n]:parseFloat(c),[r]:parseFloat(f),[i]:parseFloat(d),alpha:h!==void 0?parseFloat(h):1}},G0=n=>zt(0,255,n),sl={...wr,transform:n=>Math.round(G0(n))},Vn={test:tu("rgb","red"),parse:lh("red","green","blue"),transform:({red:n,green:r,blue:i,alpha:a=1})=>"rgba("+sl.transform(n)+", "+sl.transform(r)+", "+sl.transform(i)+", "+ds(gs.transform(a))+")"};function K0(n){let r="",i="",a="",c="";return n.length>5?(r=n.substring(1,3),i=n.substring(3,5),a=n.substring(5,7),c=n.substring(7,9)):(r=n.substring(1,2),i=n.substring(2,3),a=n.substring(3,4),c=n.substring(4,5),r+=r,i+=i,a+=a,c+=c),{red:parseInt(r,16),green:parseInt(i,16),blue:parseInt(a,16),alpha:c?parseInt(c,16)/255:1}}const _l={test:tu("#"),parse:K0,transform:Vn.transform},_s=n=>({test:r=>typeof r=="string"&&r.endsWith(n)&&r.split(" ").length===1,parse:parseFloat,transform:r=>`${r}${n}`}),vn=_s("deg"),Ut=_s("%"),Y=_s("px"),Q0=_s("vh"),X0=_s("vw"),jf={...Ut,parse:n=>Ut.parse(n)/100,transform:n=>Ut.transform(n*100)},fr={test:tu("hsl","hue"),parse:lh("hue","saturation","lightness"),transform:({hue:n,saturation:r,lightness:i,alpha:a=1})=>"hsla("+Math.round(n)+", "+Ut.transform(ds(r))+", "+Ut.transform(ds(i))+", "+ds(gs.transform(a))+")"},Re={test:n=>Vn.test(n)||_l.test(n)||fr.test(n),parse:n=>Vn.test(n)?Vn.parse(n):fr.test(n)?fr.parse(n):_l.parse(n),transform:n=>typeof n=="string"?n:n.hasOwnProperty("red")?Vn.transform(n):fr.transform(n),getAnimatableNone:n=>{const r=Re.parse(n);return r.alpha=0,Re.transform(r)}},Z0=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;function J0(n){return isNaN(n)&&typeof n=="string"&&(n.match(eu)?.length||0)+(n.match(Z0)?.length||0)>0}const uh="number",ch="color",ev="var",tv="var(",Df="${}",nv=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;function ys(n){const r=n.toString(),i=[],a={color:[],number:[],var:[]},c=[];let f=0;const h=r.replace(nv,m=>(Re.test(m)?(a.color.push(f),c.push(ch),i.push(Re.parse(m))):m.startsWith(tv)?(a.var.push(f),c.push(ev),i.push(m)):(a.number.push(f),c.push(uh),i.push(parseFloat(m))),++f,Df)).split(Df);return{values:i,split:h,indexes:a,types:c}}function dh(n){return ys(n).values}function fh(n){const{split:r,types:i}=ys(n),a=r.length;return c=>{let f="";for(let d=0;d<a;d++)if(f+=r[d],c[d]!==void 0){const h=i[d];h===uh?f+=ds(c[d]):h===ch?f+=Re.transform(c[d]):f+=c[d]}return f}}const rv=n=>typeof n=="number"?0:Re.test(n)?Re.getAnimatableNone(n):n;function sv(n){const r=dh(n);return fh(n)(r.map(rv))}const Ft={test:J0,parse:dh,createTransformer:fh,getAnimatableNone:sv};function il(n,r,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?n+(r-n)*6*i:i<1/2?r:i<2/3?n+(r-n)*(2/3-i)*6:n}function iv({hue:n,saturation:r,lightness:i,alpha:a}){n/=360,r/=100,i/=100;let c=0,f=0,d=0;if(!r)c=f=d=i;else{const h=i<.5?i*(1+r):i+r-i*r,m=2*i-h;c=il(m,h,n+1/3),f=il(m,h,n),d=il(m,h,n-1/3)}return{red:Math.round(c*255),green:Math.round(f*255),blue:Math.round(d*255),alpha:a}}function Yi(n,r){return i=>i>0?r:n}const be=(n,r,i)=>n+(r-n)*i,ol=(n,r,i)=>{const a=n*n,c=i*(r*r-a)+a;return c<0?0:Math.sqrt(c)},ov=[_l,Vn,fr],av=n=>ov.find(r=>r.test(n));function Af(n){const r=av(n);if(!r)return!1;let i=r.parse(n);return r===fr&&(i=iv(i)),i}const Rf=(n,r)=>{const i=Af(n),a=Af(r);if(!i||!a)return Yi(n,r);const c={...i};return f=>(c.red=ol(i.red,a.red,f),c.green=ol(i.green,a.green,f),c.blue=ol(i.blue,a.blue,f),c.alpha=be(i.alpha,a.alpha,f),Vn.transform(c))},Tl=new Set(["none","hidden"]);function lv(n,r){return Tl.has(n)?i=>i<=0?n:r:i=>i>=1?r:n}function uv(n,r){return i=>be(n,r,i)}function nu(n){return typeof n=="number"?uv:typeof n=="string"?Jl(n)?Yi:Re.test(n)?Rf:fv:Array.isArray(n)?ph:typeof n=="object"?Re.test(n)?Rf:cv:Yi}function ph(n,r){const i=[...n],a=i.length,c=n.map((f,d)=>nu(f)(f,r[d]));return f=>{for(let d=0;d<a;d++)i[d]=c[d](f);return i}}function cv(n,r){const i={...n,...r},a={};for(const c in i)n[c]!==void 0&&r[c]!==void 0&&(a[c]=nu(n[c])(n[c],r[c]));return c=>{for(const f in a)i[f]=a[f](c);return i}}function dv(n,r){const i=[],a={color:0,var:0,number:0};for(let c=0;c<r.values.length;c++){const f=r.types[c],d=n.indexes[f][a[f]],h=n.values[d]??0;i[c]=h,a[f]++}return i}const fv=(n,r)=>{const i=Ft.createTransformer(r),a=ys(n),c=ys(r);return a.indexes.var.length===c.indexes.var.length&&a.indexes.color.length===c.indexes.color.length&&a.indexes.number.length>=c.indexes.number.length?Tl.has(n)&&!c.values.length||Tl.has(r)&&!a.values.length?lv(n,r):xs(ph(dv(a,c),c.values),i):Yi(n,r)};function hh(n,r,i){return typeof n=="number"&&typeof r=="number"&&typeof i=="number"?be(n,r,i):nu(n)(n,r)}const pv=n=>{const r=({timestamp:i})=>n(i);return{start:(i=!0)=>me.update(r,i),stop:()=>xn(r),now:()=>qe.isProcessing?qe.timestamp:Je.now()}},mh=(n,r,i=10)=>{let a="";const c=Math.max(Math.round(r/i),2);for(let f=0;f<c;f++)a+=Math.round(n(f/(c-1))*1e4)/1e4+", ";return`linear(${a.substring(0,a.length-2)})`},Gi=2e4;function ru(n){let r=0;const i=50;let a=n.next(r);for(;!a.done&&r<Gi;)r+=i,a=n.next(r);return r>=Gi?1/0:r}function hv(n,r=100,i){const a=i({...n,keyframes:[0,r]}),c=Math.min(ru(a),Gi);return{type:"keyframes",ease:f=>a.next(c*f).value/r,duration:xt(c)}}const mv=5;function gh(n,r,i){const a=Math.max(r-mv,0);return Gp(i-n(a),r-a)}const Ee={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1},al=.001;function gv({duration:n=Ee.duration,bounce:r=Ee.bounce,velocity:i=Ee.velocity,mass:a=Ee.mass}){let c,f,d=1-r;d=zt(Ee.minDamping,Ee.maxDamping,d),n=zt(Ee.minDuration,Ee.maxDuration,xt(n)),d<1?(c=y=>{const g=y*d,S=g*n,_=g-i,E=kl(y,d),j=Math.exp(-S);return al-_/E*j},f=y=>{const S=y*d*n,_=S*i+i,E=Math.pow(d,2)*Math.pow(y,2)*n,j=Math.exp(-S),L=kl(Math.pow(y,2),d);return(-c(y)+al>0?-1:1)*((_-E)*j)/L}):(c=y=>{const g=Math.exp(-y*n),S=(y-i)*n+1;return-al+g*S},f=y=>{const g=Math.exp(-y*n),S=(i-y)*(n*n);return g*S});const h=5/n,m=vv(c,f,h);if(n=Rt(n),isNaN(m))return{stiffness:Ee.stiffness,damping:Ee.damping,duration:n};{const y=Math.pow(m,2)*a;return{stiffness:y,damping:d*2*Math.sqrt(a*y),duration:n}}}const yv=12;function vv(n,r,i){let a=i;for(let c=1;c<yv;c++)a=a-n(a)/r(a);return a}function kl(n,r){return n*Math.sqrt(1-r*r)}const wv=["duration","bounce"],xv=["stiffness","damping","mass"];function Ff(n,r){return r.some(i=>n[i]!==void 0)}function Sv(n){let r={velocity:Ee.velocity,stiffness:Ee.stiffness,damping:Ee.damping,mass:Ee.mass,isResolvedFromDuration:!1,...n};if(!Ff(n,xv)&&Ff(n,wv))if(r.velocity=0,n.visualDuration){const i=n.visualDuration,a=2*Math.PI/(i*1.2),c=a*a,f=2*zt(.05,1,1-(n.bounce||0))*Math.sqrt(c);r={...r,mass:Ee.mass,stiffness:c,damping:f}}else{const i=gv({...n,velocity:0});r={...r,...i,mass:Ee.mass},r.isResolvedFromDuration=!0}return r}function Ki(n=Ee.visualDuration,r=Ee.bounce){const i=typeof n!="object"?{visualDuration:n,keyframes:[0,1],bounce:r}:n;let{restSpeed:a,restDelta:c}=i;const f=i.keyframes[0],d=i.keyframes[i.keyframes.length-1],h={done:!1,value:f},{stiffness:m,damping:y,mass:g,duration:S,velocity:_,isResolvedFromDuration:E}=Sv({...i,velocity:-xt(i.velocity||0)}),j=_||0,L=y/(2*Math.sqrt(m*g)),F=d-f,I=xt(Math.sqrt(m/g)),U=Math.abs(F)<5;a||(a=U?Ee.restSpeed.granular:Ee.restSpeed.default),c||(c=U?Ee.restDelta.granular:Ee.restDelta.default);let O;if(L<1){const H=kl(I,L);O=ne=>{const oe=Math.exp(-L*I*ne);return d-oe*((j+L*I*F)/H*Math.sin(H*ne)+F*Math.cos(H*ne))}}else if(L===1)O=H=>d-Math.exp(-I*H)*(F+(j+I*F)*H);else{const H=I*Math.sqrt(L*L-1);O=ne=>{const oe=Math.exp(-L*I*ne),ee=Math.min(H*ne,300);return d-oe*((j+L*I*F)*Math.sinh(ee)+H*F*Math.cosh(ee))/H}}const B={calculatedDuration:E&&S||null,next:H=>{const ne=O(H);if(E)h.done=H>=S;else{let oe=H===0?j:0;L<1&&(oe=H===0?Rt(j):gh(O,H,ne));const ee=Math.abs(oe)<=a,ve=Math.abs(d-ne)<=c;h.done=ee&&ve}return h.value=h.done?d:ne,h},toString:()=>{const H=Math.min(ru(B),Gi),ne=mh(oe=>B.next(H*oe).value,H,30);return H+"ms "+ne},toTransition:()=>{}};return B}Ki.applyToOptions=n=>{const r=hv(n,100,Ki);return n.ease=r.ease,n.duration=Rt(r.duration),n.type="keyframes",n};function bl({keyframes:n,velocity:r=0,power:i=.8,timeConstant:a=325,bounceDamping:c=10,bounceStiffness:f=500,modifyTarget:d,min:h,max:m,restDelta:y=.5,restSpeed:g}){const S=n[0],_={done:!1,value:S},E=ee=>h!==void 0&&ee<h||m!==void 0&&ee>m,j=ee=>h===void 0?m:m===void 0||Math.abs(h-ee)<Math.abs(m-ee)?h:m;let L=i*r;const F=S+L,I=d===void 0?F:d(F);I!==F&&(L=I-S);const U=ee=>-L*Math.exp(-ee/a),O=ee=>I+U(ee),B=ee=>{const ve=U(ee),Pe=O(ee);_.done=Math.abs(ve)<=y,_.value=_.done?I:Pe};let H,ne;const oe=ee=>{E(_.value)&&(H=ee,ne=Ki({keyframes:[_.value,j(_.value)],velocity:gh(O,ee,_.value),damping:c,stiffness:f,restDelta:y,restSpeed:g}))};return oe(0),{calculatedDuration:null,next:ee=>{let ve=!1;return!ne&&H===void 0&&(ve=!0,B(ee),oe(ee)),H!==void 0&&ee>=H?ne.next(ee-H):(!ve&&B(ee),_)}}}function _v(n,r,i){const a=[],c=i||Xt.mix||hh,f=n.length-1;for(let d=0;d<f;d++){let h=c(n[d],n[d+1]);if(r){const m=Array.isArray(r)?r[d]||St:r;h=xs(m,h)}a.push(h)}return a}function Tv(n,r,{clamp:i=!0,ease:a,mixer:c}={}){const f=n.length;if(Kl(f===r.length),f===1)return()=>r[0];if(f===2&&r[0]===r[1])return()=>r[1];const d=n[0]===n[1];n[0]>n[f-1]&&(n=[...n].reverse(),r=[...r].reverse());const h=_v(r,a,c),m=h.length,y=g=>{if(d&&g<n[0])return r[0];let S=0;if(m>1)for(;S<n.length-2&&!(g<n[S+1]);S++);const _=ms(n[S],n[S+1],g);return h[S](_)};return i?g=>y(zt(n[0],n[f-1],g)):y}function kv(n,r){const i=n[n.length-1];for(let a=1;a<=r;a++){const c=ms(0,r,a);n.push(be(i,1,c))}}function bv(n){const r=[0];return kv(r,n.length-1),r}function Pv(n,r){return n.map(i=>i*r)}function Cv(n,r){return n.map(()=>r||rh).splice(0,n.length-1)}function fs({duration:n=300,keyframes:r,times:i,ease:a="easeInOut"}){const c=I0(a)?a.map(Cf):Cf(a),f={done:!1,value:r[0]},d=Pv(i&&i.length===r.length?i:bv(r),n),h=Tv(d,r,{ease:Array.isArray(c)?c:Cv(r,c)});return{calculatedDuration:n,next:m=>(f.value=h(m),f.done=m>=n,f)}}const Ev=n=>n!==null;function su(n,{repeat:r,repeatType:i="loop"},a,c=1){const f=n.filter(Ev),h=c<0||r&&i!=="loop"&&r%2===1?0:f.length-1;return!h||a===void 0?f[h]:a}const jv={decay:bl,inertia:bl,tween:fs,keyframes:fs,spring:Ki};function yh(n){typeof n.type=="string"&&(n.type=jv[n.type])}class iu{constructor(){this.updateFinished()}get finished(){return this._finished}updateFinished(){this._finished=new Promise(r=>{this.resolve=r})}notifyFinished(){this.resolve()}then(r,i){return this.finished.then(r,i)}}const Dv=n=>n/100;class ou extends iu{constructor(r){super(),this.state="idle",this.startTime=null,this.isStopped=!1,this.currentTime=0,this.holdTime=null,this.playbackSpeed=1,this.stop=()=>{const{motionValue:i}=this.options;i&&i.updatedAt!==Je.now()&&this.tick(Je.now()),this.isStopped=!0,this.state!=="idle"&&(this.teardown(),this.options.onStop?.())},this.options=r,this.initAnimation(),this.play(),r.autoplay===!1&&this.pause()}initAnimation(){const{options:r}=this;yh(r);const{type:i=fs,repeat:a=0,repeatDelay:c=0,repeatType:f,velocity:d=0}=r;let{keyframes:h}=r;const m=i||fs;m!==fs&&typeof h[0]!="number"&&(this.mixKeyframes=xs(Dv,hh(h[0],h[1])),h=[0,100]);const y=m({...r,keyframes:h});f==="mirror"&&(this.mirroredGenerator=m({...r,keyframes:[...h].reverse(),velocity:-d})),y.calculatedDuration===null&&(y.calculatedDuration=ru(y));const{calculatedDuration:g}=y;this.calculatedDuration=g,this.resolvedDuration=g+c,this.totalDuration=this.resolvedDuration*(a+1)-c,this.generator=y}updateTime(r){const i=Math.round(r-this.startTime)*this.playbackSpeed;this.holdTime!==null?this.currentTime=this.holdTime:this.currentTime=i}tick(r,i=!1){const{generator:a,totalDuration:c,mixKeyframes:f,mirroredGenerator:d,resolvedDuration:h,calculatedDuration:m}=this;if(this.startTime===null)return a.next(0);const{delay:y=0,keyframes:g,repeat:S,repeatType:_,repeatDelay:E,type:j,onUpdate:L,finalKeyframe:F}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,r):this.speed<0&&(this.startTime=Math.min(r-c/this.speed,this.startTime)),i?this.currentTime=r:this.updateTime(r);const I=this.currentTime-y*(this.playbackSpeed>=0?1:-1),U=this.playbackSpeed>=0?I<0:I>c;this.currentTime=Math.max(I,0),this.state==="finished"&&this.holdTime===null&&(this.currentTime=c);let O=this.currentTime,B=a;if(S){const ee=Math.min(this.currentTime,c)/h;let ve=Math.floor(ee),Pe=ee%1;!Pe&&ee>=1&&(Pe=1),Pe===1&&ve--,ve=Math.min(ve,S+1),!!(ve%2)&&(_==="reverse"?(Pe=1-Pe,E&&(Pe-=E/h)):_==="mirror"&&(B=d)),O=zt(0,1,Pe)*h}const H=U?{done:!1,value:g[0]}:B.next(O);f&&(H.value=f(H.value));let{done:ne}=H;!U&&m!==null&&(ne=this.playbackSpeed>=0?this.currentTime>=c:this.currentTime<=0);const oe=this.holdTime===null&&(this.state==="finished"||this.state==="running"&&ne);return oe&&j!==bl&&(H.value=su(g,this.options,F,this.speed)),L&&L(H.value),oe&&this.finish(),H}then(r,i){return this.finished.then(r,i)}get duration(){return xt(this.calculatedDuration)}get iterationDuration(){const{delay:r=0}=this.options||{};return this.duration+xt(r)}get time(){return xt(this.currentTime)}set time(r){r=Rt(r),this.currentTime=r,this.startTime===null||this.holdTime!==null||this.playbackSpeed===0?this.holdTime=r:this.driver&&(this.startTime=this.driver.now()-r/this.playbackSpeed),this.driver?.start(!1)}get speed(){return this.playbackSpeed}set speed(r){this.updateTime(Je.now());const i=this.playbackSpeed!==r;this.playbackSpeed=r,i&&(this.time=xt(this.currentTime))}play(){if(this.isStopped)return;const{driver:r=pv,startTime:i}=this.options;this.driver||(this.driver=r(c=>this.tick(c))),this.options.onPlay?.();const a=this.driver.now();this.state==="finished"?(this.updateFinished(),this.startTime=a):this.holdTime!==null?this.startTime=a-this.holdTime:this.startTime||(this.startTime=i??a),this.state==="finished"&&this.speed<0&&(this.startTime+=this.calculatedDuration),this.holdTime=null,this.state="running",this.driver.start()}pause(){this.state="paused",this.updateTime(Je.now()),this.holdTime=this.currentTime}complete(){this.state!=="running"&&this.play(),this.state="finished",this.holdTime=null}finish(){this.notifyFinished(),this.teardown(),this.state="finished",this.options.onComplete?.()}cancel(){this.holdTime=null,this.startTime=0,this.tick(0),this.teardown(),this.options.onCancel?.()}teardown(){this.state="idle",this.stopDriver(),this.startTime=this.holdTime=null}stopDriver(){this.driver&&(this.driver.stop(),this.driver=void 0)}sample(r){return this.startTime=0,this.tick(r,!0)}attachTimeline(r){return this.options.allowFlatten&&(this.options.type="keyframes",this.options.ease="linear",this.initAnimation()),this.driver?.stop(),r.observe(this)}}function Av(n){for(let r=1;r<n.length;r++)n[r]??(n[r]=n[r-1])}const In=n=>n*180/Math.PI,Pl=n=>{const r=In(Math.atan2(n[1],n[0]));return Cl(r)},Rv={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scale:n=>(Math.abs(n[0])+Math.abs(n[3]))/2,rotate:Pl,rotateZ:Pl,skewX:n=>In(Math.atan(n[1])),skewY:n=>In(Math.atan(n[2])),skew:n=>(Math.abs(n[1])+Math.abs(n[2]))/2},Cl=n=>(n=n%360,n<0&&(n+=360),n),Nf=Pl,Lf=n=>Math.sqrt(n[0]*n[0]+n[1]*n[1]),Mf=n=>Math.sqrt(n[4]*n[4]+n[5]*n[5]),Fv={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:Lf,scaleY:Mf,scale:n=>(Lf(n)+Mf(n))/2,rotateX:n=>Cl(In(Math.atan2(n[6],n[5]))),rotateY:n=>Cl(In(Math.atan2(-n[2],n[0]))),rotateZ:Nf,rotate:Nf,skewX:n=>In(Math.atan(n[4])),skewY:n=>In(Math.atan(n[1])),skew:n=>(Math.abs(n[1])+Math.abs(n[4]))/2};function El(n){return n.includes("scale")?1:0}function jl(n,r){if(!n||n==="none")return El(r);const i=n.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);let a,c;if(i)a=Fv,c=i;else{const h=n.match(/^matrix\(([-\d.e\s,]+)\)$/u);a=Rv,c=h}if(!c)return El(r);const f=a[r],d=c[1].split(",").map(Lv);return typeof f=="function"?f(d):d[f]}const Nv=(n,r)=>{const{transform:i="none"}=getComputedStyle(n);return jl(i,r)};function Lv(n){return parseFloat(n.trim())}const xr=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],Sr=new Set(xr),Vf=n=>n===wr||n===Y,Mv=new Set(["x","y","z"]),Vv=xr.filter(n=>!Mv.has(n));function Iv(n){const r=[];return Vv.forEach(i=>{const a=n.getValue(i);a!==void 0&&(r.push([i,a.get()]),a.set(i.startsWith("scale")?1:0))}),r}const wn={width:({x:n},{paddingLeft:r="0",paddingRight:i="0"})=>n.max-n.min-parseFloat(r)-parseFloat(i),height:({y:n},{paddingTop:r="0",paddingBottom:i="0"})=>n.max-n.min-parseFloat(r)-parseFloat(i),top:(n,{top:r})=>parseFloat(r),left:(n,{left:r})=>parseFloat(r),bottom:({y:n},{top:r})=>parseFloat(r)+(n.max-n.min),right:({x:n},{left:r})=>parseFloat(r)+(n.max-n.min),x:(n,{transform:r})=>jl(r,"x"),y:(n,{transform:r})=>jl(r,"y")};wn.translateX=wn.x;wn.translateY=wn.y;const On=new Set;let Dl=!1,Al=!1,Rl=!1;function vh(){if(Al){const n=Array.from(On).filter(a=>a.needsMeasurement),r=new Set(n.map(a=>a.element)),i=new Map;r.forEach(a=>{const c=Iv(a);c.length&&(i.set(a,c),a.render())}),n.forEach(a=>a.measureInitialState()),r.forEach(a=>{a.render();const c=i.get(a);c&&c.forEach(([f,d])=>{a.getValue(f)?.set(d)})}),n.forEach(a=>a.measureEndState()),n.forEach(a=>{a.suspendedScrollY!==void 0&&window.scrollTo(0,a.suspendedScrollY)})}Al=!1,Dl=!1,On.forEach(n=>n.complete(Rl)),On.clear()}function wh(){On.forEach(n=>{n.readKeyframes(),n.needsMeasurement&&(Al=!0)})}function Ov(){Rl=!0,wh(),vh(),Rl=!1}class au{constructor(r,i,a,c,f,d=!1){this.state="pending",this.isAsync=!1,this.needsMeasurement=!1,this.unresolvedKeyframes=[...r],this.onComplete=i,this.name=a,this.motionValue=c,this.element=f,this.isAsync=d}scheduleResolve(){this.state="scheduled",this.isAsync?(On.add(this),Dl||(Dl=!0,me.read(wh),me.resolveKeyframes(vh))):(this.readKeyframes(),this.complete())}readKeyframes(){const{unresolvedKeyframes:r,name:i,element:a,motionValue:c}=this;if(r[0]===null){const f=c?.get(),d=r[r.length-1];if(f!==void 0)r[0]=f;else if(a&&i){const h=a.readValue(i,d);h!=null&&(r[0]=h)}r[0]===void 0&&(r[0]=d),c&&f===void 0&&c.set(r[0])}Av(r)}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(r=!1){this.state="complete",this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,r),On.delete(this)}cancel(){this.state==="scheduled"&&(On.delete(this),this.state="pending")}resume(){this.state==="pending"&&this.scheduleResolve()}}const Uv=n=>n.startsWith("--");function zv(n,r,i){Uv(r)?n.style.setProperty(r,i):n.style[r]=i}const Bv={};function xh(n,r){const i=Yp(n);return()=>Bv[r]??i()}const qv=xh(()=>window.ScrollTimeline!==void 0,"scrollTimeline"),Sh=xh(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing"),us=([n,r,i,a])=>`cubic-bezier(${n}, ${r}, ${i}, ${a})`,If={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:us([0,.65,.55,1]),circOut:us([.55,0,1,.45]),backIn:us([.31,.01,.66,-.59]),backOut:us([.33,1.53,.69,.99])};function _h(n,r){if(n)return typeof n=="function"?Sh()?mh(n,r):"ease-out":sh(n)?us(n):Array.isArray(n)?n.map(i=>_h(i,r)||If.easeOut):If[n]}function Wv(n,r,i,{delay:a=0,duration:c=300,repeat:f=0,repeatType:d="loop",ease:h="easeOut",times:m}={},y=void 0){const g={[r]:i};m&&(g.offset=m);const S=_h(h,c);Array.isArray(S)&&(g.easing=S);const _={delay:a,duration:c,easing:Array.isArray(S)?"linear":S,fill:"both",iterations:f+1,direction:d==="reverse"?"alternate":"normal"};return y&&(_.pseudoElement=y),n.animate(g,_)}function Th(n){return typeof n=="function"&&"applyToOptions"in n}function Hv({type:n,...r}){return Th(n)&&Sh()?n.applyToOptions(r):(r.duration??(r.duration=300),r.ease??(r.ease="easeOut"),r)}class kh extends iu{constructor(r){if(super(),this.finishedTime=null,this.isStopped=!1,this.manualStartTime=null,!r)return;const{element:i,name:a,keyframes:c,pseudoElement:f,allowFlatten:d=!1,finalKeyframe:h,onComplete:m}=r;this.isPseudoElement=!!f,this.allowFlatten=d,this.options=r,Kl(typeof r.type!="string");const y=Hv(r);this.animation=Wv(i,a,c,y,f),y.autoplay===!1&&this.animation.pause(),this.animation.onfinish=()=>{if(this.finishedTime=this.time,!f){const g=su(c,this.options,h,this.speed);this.updateMotionValue&&this.updateMotionValue(g),zv(i,a,g),this.animation.cancel()}m?.(),this.notifyFinished()}}play(){this.isStopped||(this.manualStartTime=null,this.animation.play(),this.state==="finished"&&this.updateFinished())}pause(){this.animation.pause()}complete(){this.animation.finish?.()}cancel(){try{this.animation.cancel()}catch{}}stop(){if(this.isStopped)return;this.isStopped=!0;const{state:r}=this;r==="idle"||r==="finished"||(this.updateMotionValue?this.updateMotionValue():this.commitStyles(),this.isPseudoElement||this.cancel())}commitStyles(){const r=this.options?.element;!this.isPseudoElement&&r?.isConnected&&this.animation.commitStyles?.()}get duration(){const r=this.animation.effect?.getComputedTiming?.().duration||0;return xt(Number(r))}get iterationDuration(){const{delay:r=0}=this.options||{};return this.duration+xt(r)}get time(){return xt(Number(this.animation.currentTime)||0)}set time(r){this.manualStartTime=null,this.finishedTime=null,this.animation.currentTime=Rt(r)}get speed(){return this.animation.playbackRate}set speed(r){r<0&&(this.finishedTime=null),this.animation.playbackRate=r}get state(){return this.finishedTime!==null?"finished":this.animation.playState}get startTime(){return this.manualStartTime??Number(this.animation.startTime)}set startTime(r){this.manualStartTime=this.animation.startTime=r}attachTimeline({timeline:r,observe:i}){return this.allowFlatten&&this.animation.effect?.updateTiming({easing:"linear"}),this.animation.onfinish=null,r&&qv()?(this.animation.timeline=r,St):i(this)}}const bh={anticipate:eh,backInOut:Jp,circInOut:nh};function $v(n){return n in bh}function Yv(n){typeof n.ease=="string"&&$v(n.ease)&&(n.ease=bh[n.ease])}const ll=10;class Gv extends kh{constructor(r){Yv(r),yh(r),super(r),r.startTime!==void 0&&(this.startTime=r.startTime),this.options=r}updateMotionValue(r){const{motionValue:i,onUpdate:a,onComplete:c,element:f,...d}=this.options;if(!i)return;if(r!==void 0){i.set(r);return}const h=new ou({...d,autoplay:!1}),m=Math.max(ll,Je.now()-this.startTime),y=zt(0,ll,m-ll);i.setWithVelocity(h.sample(Math.max(0,m-y)).value,h.sample(m).value,y),h.stop()}}const Of=(n,r)=>r==="zIndex"?!1:!!(typeof n=="number"||Array.isArray(n)||typeof n=="string"&&(Ft.test(n)||n==="0")&&!n.startsWith("url("));function Kv(n){const r=n[0];if(n.length===1)return!0;for(let i=0;i<n.length;i++)if(n[i]!==r)return!0}function Qv(n,r,i,a){const c=n[0];if(c===null)return!1;if(r==="display"||r==="visibility")return!0;const f=n[n.length-1],d=Of(c,r),h=Of(f,r);return!d||!h?!1:Kv(n)||(i==="spring"||Th(i))&&a}function Fl(n){n.duration=0,n.type="keyframes"}const Xv=new Set(["opacity","clipPath","filter","transform"]),Zv=Yp(()=>Object.hasOwnProperty.call(Element.prototype,"animate"));function Jv(n){const{motionValue:r,name:i,repeatDelay:a,repeatType:c,damping:f,type:d}=n;if(!(r?.owner?.current instanceof HTMLElement))return!1;const{onUpdate:m,transformTemplate:y}=r.owner.getProps();return Zv()&&i&&Xv.has(i)&&(i!=="transform"||!y)&&!m&&!a&&c!=="mirror"&&f!==0&&d!=="inertia"}const ew=40;class tw extends iu{constructor({autoplay:r=!0,delay:i=0,type:a="keyframes",repeat:c=0,repeatDelay:f=0,repeatType:d="loop",keyframes:h,name:m,motionValue:y,element:g,...S}){super(),this.stop=()=>{this._animation&&(this._animation.stop(),this.stopTimeline?.()),this.keyframeResolver?.cancel()},this.createdAt=Je.now();const _={autoplay:r,delay:i,type:a,repeat:c,repeatDelay:f,repeatType:d,name:m,motionValue:y,element:g,...S},E=g?.KeyframeResolver||au;this.keyframeResolver=new E(h,(j,L,F)=>this.onKeyframesResolved(j,L,_,!F),m,y,g),this.keyframeResolver?.scheduleResolve()}onKeyframesResolved(r,i,a,c){this.keyframeResolver=void 0;const{name:f,type:d,velocity:h,delay:m,isHandoff:y,onUpdate:g}=a;this.resolvedAt=Je.now(),Qv(r,f,d,h)||((Xt.instantAnimations||!m)&&g?.(su(r,a,i)),r[0]=r[r.length-1],Fl(a),a.repeat=0);const _={startTime:c?this.resolvedAt?this.resolvedAt-this.createdAt>ew?this.resolvedAt:this.createdAt:this.createdAt:void 0,finalKeyframe:i,...a,keyframes:r},E=!y&&Jv(_),j=_.motionValue?.owner?.current,L=E?new Gv({..._,element:j}):new ou(_);L.finished.then(()=>{this.notifyFinished()}).catch(St),this.pendingTimeline&&(this.stopTimeline=L.attachTimeline(this.pendingTimeline),this.pendingTimeline=void 0),this._animation=L}get finished(){return this._animation?this.animation.finished:this._finished}then(r,i){return this.finished.finally(r).then(()=>{})}get animation(){return this._animation||(this.keyframeResolver?.resume(),Ov()),this._animation}get duration(){return this.animation.duration}get iterationDuration(){return this.animation.iterationDuration}get time(){return this.animation.time}set time(r){this.animation.time=r}get speed(){return this.animation.speed}get state(){return this.animation.state}set speed(r){this.animation.speed=r}get startTime(){return this.animation.startTime}attachTimeline(r){return this._animation?this.stopTimeline=this.animation.attachTimeline(r):this.pendingTimeline=r,()=>this.stop()}play(){this.animation.play()}pause(){this.animation.pause()}complete(){this.animation.complete()}cancel(){this._animation&&this.animation.cancel(),this.keyframeResolver?.cancel()}}function Ph(n,r,i,a=0,c=1){const f=Array.from(n).sort((y,g)=>y.sortNodePosition(g)).indexOf(r),d=n.size,h=(d-1)*a;return typeof i=="function"?i(f,d):c===1?f*a:h-f*a}const nw=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function rw(n){const r=nw.exec(n);if(!r)return[,];const[,i,a,c]=r;return[`--${i??a}`,c]}function Ch(n,r,i=1){const[a,c]=rw(n);if(!a)return;const f=window.getComputedStyle(r).getPropertyValue(a);if(f){const d=f.trim();return Wp(d)?parseFloat(d):d}return Jl(c)?Ch(c,r,i+1):c}const sw={type:"spring",stiffness:500,damping:25,restSpeed:10},iw=n=>({type:"spring",stiffness:550,damping:n===0?2*Math.sqrt(550):30,restSpeed:10}),ow={type:"keyframes",duration:.8},aw={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},lw=(n,{keyframes:r})=>r.length>2?ow:Sr.has(n)?n.startsWith("scale")?iw(r[1]):sw:aw,uw=n=>n!==null;function cw(n,{repeat:r,repeatType:i="loop"},a){const c=n.filter(uw),f=r&&i!=="loop"&&r%2===1?0:c.length-1;return c[f]}function Eh(n,r){if(n?.inherit&&r){const{inherit:i,...a}=n;return{...r,...a}}return n}function lu(n,r){const i=n?.[r]??n?.default??n;return i!==n?Eh(i,n):i}function dw({when:n,delay:r,delayChildren:i,staggerChildren:a,staggerDirection:c,repeat:f,repeatType:d,repeatDelay:h,from:m,elapsed:y,...g}){return!!Object.keys(g).length}const uu=(n,r,i,a={},c,f)=>d=>{const h=lu(a,n)||{},m=h.delay||a.delay||0;let{elapsed:y=0}=a;y=y-Rt(m);const g={keyframes:Array.isArray(i)?i:[null,i],ease:"easeOut",velocity:r.getVelocity(),...h,delay:-y,onUpdate:_=>{r.set(_),h.onUpdate&&h.onUpdate(_)},onComplete:()=>{d(),h.onComplete&&h.onComplete()},name:n,motionValue:r,element:f?void 0:c};dw(h)||Object.assign(g,lw(n,g)),g.duration&&(g.duration=Rt(g.duration)),g.repeatDelay&&(g.repeatDelay=Rt(g.repeatDelay)),g.from!==void 0&&(g.keyframes[0]=g.from);let S=!1;if((g.type===!1||g.duration===0&&!g.repeatDelay)&&(Fl(g),g.delay===0&&(S=!0)),(Xt.instantAnimations||Xt.skipAnimations||c?.shouldSkipAnimations)&&(S=!0,Fl(g),g.delay=0),g.allowFlatten=!h.type&&!h.ease,S&&!f&&r.get()!==void 0){const _=cw(g.keyframes,h);if(_!==void 0){me.update(()=>{g.onUpdate(_),g.onComplete()});return}}return h.isSync?new ou(g):new tw(g)};function Uf(n){const r=[{},{}];return n?.values.forEach((i,a)=>{r[0][a]=i.get(),r[1][a]=i.getVelocity()}),r}function cu(n,r,i,a){if(typeof r=="function"){const[c,f]=Uf(a);r=r(i!==void 0?i:n.custom,c,f)}if(typeof r=="string"&&(r=n.variants&&n.variants[r]),typeof r=="function"){const[c,f]=Uf(a);r=r(i!==void 0?i:n.custom,c,f)}return r}function yr(n,r,i){const a=n.getProps();return cu(a,r,i!==void 0?i:a.custom,n)}const jh=new Set(["width","height","top","left","right","bottom",...xr]),zf=30,fw=n=>!isNaN(parseFloat(n));class pw{constructor(r,i={}){this.canTrackVelocity=null,this.events={},this.updateAndNotify=a=>{const c=Je.now();if(this.updatedAt!==c&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(a),this.current!==this.prev&&(this.events.change?.notify(this.current),this.dependents))for(const f of this.dependents)f.dirty()},this.hasAnimated=!1,this.setCurrent(r),this.owner=i.owner}setCurrent(r){this.current=r,this.updatedAt=Je.now(),this.canTrackVelocity===null&&r!==void 0&&(this.canTrackVelocity=fw(this.current))}setPrevFrameValue(r=this.current){this.prevFrameValue=r,this.prevUpdatedAt=this.updatedAt}onChange(r){return this.on("change",r)}on(r,i){this.events[r]||(this.events[r]=new Ql);const a=this.events[r].add(i);return r==="change"?()=>{a(),me.read(()=>{this.events.change.getSize()||this.stop()})}:a}clearListeners(){for(const r in this.events)this.events[r].clear()}attach(r,i){this.passiveEffect=r,this.stopPassiveEffect=i}set(r){this.passiveEffect?this.passiveEffect(r,this.updateAndNotify):this.updateAndNotify(r)}setWithVelocity(r,i,a){this.set(i),this.prev=void 0,this.prevFrameValue=r,this.prevUpdatedAt=this.updatedAt-a}jump(r,i=!0){this.updateAndNotify(r),this.prev=r,this.prevUpdatedAt=this.prevFrameValue=void 0,i&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}dirty(){this.events.change?.notify(this.current)}addDependent(r){this.dependents||(this.dependents=new Set),this.dependents.add(r)}removeDependent(r){this.dependents&&this.dependents.delete(r)}get(){return this.current}getPrevious(){return this.prev}getVelocity(){const r=Je.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||r-this.updatedAt>zf)return 0;const i=Math.min(this.updatedAt-this.prevUpdatedAt,zf);return Gp(parseFloat(this.current)-parseFloat(this.prevFrameValue),i)}start(r){return this.stop(),new Promise(i=>{this.hasAnimated=!0,this.animation=r(i),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){this.dependents?.clear(),this.events.destroy?.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}}function vr(n,r){return new pw(n,r)}const Nl=n=>Array.isArray(n);function hw(n,r,i){n.hasValue(r)?n.getValue(r).set(i):n.addValue(r,vr(i))}function mw(n){return Nl(n)?n[n.length-1]||0:n}function gw(n,r){const i=yr(n,r);let{transitionEnd:a={},transition:c={},...f}=i||{};f={...f,...a};for(const d in f){const h=mw(f[d]);hw(n,d,h)}}const Qe=n=>!!(n&&n.getVelocity);function yw(n){return!!(Qe(n)&&n.add)}function Ll(n,r){const i=n.getValue("willChange");if(yw(i))return i.add(r);if(!i&&Xt.WillChange){const a=new Xt.WillChange("auto");n.addValue("willChange",a),a.add(r)}}function du(n){return n.replace(/([A-Z])/g,r=>`-${r.toLowerCase()}`)}const vw="framerAppearId",Dh="data-"+du(vw);function Ah(n){return n.props[Dh]}function ww({protectedKeys:n,needsAnimating:r},i){const a=n.hasOwnProperty(i)&&r[i]!==!0;return r[i]=!1,a}function Rh(n,r,{delay:i=0,transitionOverride:a,type:c}={}){let{transition:f,transitionEnd:d,...h}=r;const m=n.getDefaultTransition();f=f?Eh(f,m):m;const y=f?.reduceMotion;a&&(f=a);const g=[],S=c&&n.animationState&&n.animationState.getState()[c];for(const _ in h){const E=n.getValue(_,n.latestValues[_]??null),j=h[_];if(j===void 0||S&&ww(S,_))continue;const L={delay:i,...lu(f||{},_)},F=E.get();if(F!==void 0&&!E.isAnimating&&!Array.isArray(j)&&j===F&&!L.velocity)continue;let I=!1;if(window.MotionHandoffAnimation){const B=Ah(n);if(B){const H=window.MotionHandoffAnimation(B,_,me);H!==null&&(L.startTime=H,I=!0)}}Ll(n,_);const U=y??n.shouldReduceMotion;E.start(uu(_,E,j,U&&jh.has(_)?{type:!1}:L,n,I));const O=E.animation;O&&g.push(O)}if(d){const _=()=>me.update(()=>{d&&gw(n,d)});g.length?Promise.all(g).then(_):_()}return g}function Ml(n,r,i={}){const a=yr(n,r,i.type==="exit"?n.presenceContext?.custom:void 0);let{transition:c=n.getDefaultTransition()||{}}=a||{};i.transitionOverride&&(c=i.transitionOverride);const f=a?()=>Promise.all(Rh(n,a,i)):()=>Promise.resolve(),d=n.variantChildren&&n.variantChildren.size?(m=0)=>{const{delayChildren:y=0,staggerChildren:g,staggerDirection:S}=c;return xw(n,r,m,y,g,S,i)}:()=>Promise.resolve(),{when:h}=c;if(h){const[m,y]=h==="beforeChildren"?[f,d]:[d,f];return m().then(()=>y())}else return Promise.all([f(),d(i.delay)])}function xw(n,r,i=0,a=0,c=0,f=1,d){const h=[];for(const m of n.variantChildren)m.notify("AnimationStart",r),h.push(Ml(m,r,{...d,delay:i+(typeof a=="function"?0:a)+Ph(n.variantChildren,m,a,c,f)}).then(()=>m.notify("AnimationComplete",r)));return Promise.all(h)}function Sw(n,r,i={}){n.notify("AnimationStart",r);let a;if(Array.isArray(r)){const c=r.map(f=>Ml(n,f,i));a=Promise.all(c)}else if(typeof r=="string")a=Ml(n,r,i);else{const c=typeof r=="function"?yr(n,r,i.custom):r;a=Promise.all(Rh(n,c,i))}return a.then(()=>{n.notify("AnimationComplete",r)})}const _w={test:n=>n==="auto",parse:n=>n},Fh=n=>r=>r.test(n),Nh=[wr,Y,Ut,vn,X0,Q0,_w],Bf=n=>Nh.find(Fh(n));function Tw(n){return typeof n=="number"?n===0:n!==null?n==="none"||n==="0"||$p(n):!0}const kw=new Set(["brightness","contrast","saturate","opacity"]);function bw(n){const[r,i]=n.slice(0,-1).split("(");if(r==="drop-shadow")return n;const[a]=i.match(eu)||[];if(!a)return n;const c=i.replace(a,"");let f=kw.has(r)?1:0;return a!==i&&(f*=100),r+"("+f+c+")"}const Pw=/\b([a-z-]*)\(.*?\)/gu,Vl={...Ft,getAnimatableNone:n=>{const r=n.match(Pw);return r?r.map(bw).join(" "):n}},Il={...Ft,getAnimatableNone:n=>{const r=Ft.parse(n);return Ft.createTransformer(n)(r.map(a=>typeof a=="number"?0:typeof a=="object"?{...a,alpha:1}:a))}},qf={...wr,transform:Math.round},Cw={rotate:vn,rotateX:vn,rotateY:vn,rotateZ:vn,scale:Mi,scaleX:Mi,scaleY:Mi,scaleZ:Mi,skew:vn,skewX:vn,skewY:vn,distance:Y,translateX:Y,translateY:Y,translateZ:Y,x:Y,y:Y,z:Y,perspective:Y,transformPerspective:Y,opacity:gs,originX:jf,originY:jf,originZ:Y},fu={borderWidth:Y,borderTopWidth:Y,borderRightWidth:Y,borderBottomWidth:Y,borderLeftWidth:Y,borderRadius:Y,borderTopLeftRadius:Y,borderTopRightRadius:Y,borderBottomRightRadius:Y,borderBottomLeftRadius:Y,width:Y,maxWidth:Y,height:Y,maxHeight:Y,top:Y,right:Y,bottom:Y,left:Y,inset:Y,insetBlock:Y,insetBlockStart:Y,insetBlockEnd:Y,insetInline:Y,insetInlineStart:Y,insetInlineEnd:Y,padding:Y,paddingTop:Y,paddingRight:Y,paddingBottom:Y,paddingLeft:Y,paddingBlock:Y,paddingBlockStart:Y,paddingBlockEnd:Y,paddingInline:Y,paddingInlineStart:Y,paddingInlineEnd:Y,margin:Y,marginTop:Y,marginRight:Y,marginBottom:Y,marginLeft:Y,marginBlock:Y,marginBlockStart:Y,marginBlockEnd:Y,marginInline:Y,marginInlineStart:Y,marginInlineEnd:Y,fontSize:Y,backgroundPositionX:Y,backgroundPositionY:Y,...Cw,zIndex:qf,fillOpacity:gs,strokeOpacity:gs,numOctaves:qf},Ew={...fu,color:Re,backgroundColor:Re,outlineColor:Re,fill:Re,stroke:Re,borderColor:Re,borderTopColor:Re,borderRightColor:Re,borderBottomColor:Re,borderLeftColor:Re,filter:Vl,WebkitFilter:Vl,mask:Il,WebkitMask:Il},Lh=n=>Ew[n],jw=new Set([Vl,Il]);function Mh(n,r){let i=Lh(n);return jw.has(i)||(i=Ft),i.getAnimatableNone?i.getAnimatableNone(r):void 0}const Dw=new Set(["auto","none","0"]);function Aw(n,r,i){let a=0,c;for(;a<n.length&&!c;){const f=n[a];typeof f=="string"&&!Dw.has(f)&&ys(f).values.length&&(c=n[a]),a++}if(c&&i)for(const f of r)n[f]=Mh(i,c)}class Rw extends au{constructor(r,i,a,c,f){super(r,i,a,c,f,!0)}readKeyframes(){const{unresolvedKeyframes:r,element:i,name:a}=this;if(!i||!i.current)return;super.readKeyframes();for(let g=0;g<r.length;g++){let S=r[g];if(typeof S=="string"&&(S=S.trim(),Jl(S))){const _=Ch(S,i.current);_!==void 0&&(r[g]=_),g===r.length-1&&(this.finalKeyframe=S)}}if(this.resolveNoneKeyframes(),!jh.has(a)||r.length!==2)return;const[c,f]=r,d=Bf(c),h=Bf(f),m=Ef(c),y=Ef(f);if(m!==y&&wn[a]){this.needsMeasurement=!0;return}if(d!==h)if(Vf(d)&&Vf(h))for(let g=0;g<r.length;g++){const S=r[g];typeof S=="string"&&(r[g]=parseFloat(S))}else wn[a]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){const{unresolvedKeyframes:r,name:i}=this,a=[];for(let c=0;c<r.length;c++)(r[c]===null||Tw(r[c]))&&a.push(c);a.length&&Aw(r,a,i)}measureInitialState(){const{element:r,unresolvedKeyframes:i,name:a}=this;if(!r||!r.current)return;a==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=wn[a](r.measureViewportBox(),window.getComputedStyle(r.current)),i[0]=this.measuredOrigin;const c=i[i.length-1];c!==void 0&&r.getValue(a,c).jump(c,!1)}measureEndState(){const{element:r,name:i,unresolvedKeyframes:a}=this;if(!r||!r.current)return;const c=r.getValue(i);c&&c.jump(this.measuredOrigin,!1);const f=a.length-1,d=a[f];a[f]=wn[i](r.measureViewportBox(),window.getComputedStyle(r.current)),d!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=d),this.removedTransforms?.length&&this.removedTransforms.forEach(([h,m])=>{r.getValue(h).set(m)}),this.resolveNoneKeyframes()}}const Fw=new Set(["opacity","clipPath","filter","transform"]);function Vh(n,r,i){if(n==null)return[];if(n instanceof EventTarget)return[n];if(typeof n=="string"){let a=document;const c=i?.[n]??a.querySelectorAll(n);return c?Array.from(c):[]}return Array.from(n).filter(a=>a!=null)}const Ih=(n,r)=>r&&typeof n=="number"?r.transform(n):n;function Nw(n){return Hp(n)&&"offsetHeight"in n}const{schedule:pu}=ih(queueMicrotask,!1),At={x:!1,y:!1};function Oh(){return At.x||At.y}function Lw(n){return n==="x"||n==="y"?At[n]?null:(At[n]=!0,()=>{At[n]=!1}):At.x||At.y?null:(At.x=At.y=!0,()=>{At.x=At.y=!1})}function Uh(n,r){const i=Vh(n),a=new AbortController,c={passive:!0,...r,signal:a.signal};return[i,c,()=>a.abort()]}function Mw(n){return!(n.pointerType==="touch"||Oh())}function Vw(n,r,i={}){const[a,c,f]=Uh(n,i);return a.forEach(d=>{let h=!1,m=!1,y;const g=()=>{d.removeEventListener("pointerleave",j)},S=F=>{y&&(y(F),y=void 0),g()},_=F=>{h=!1,window.removeEventListener("pointerup",_),window.removeEventListener("pointercancel",_),m&&(m=!1,S(F))},E=()=>{h=!0,window.addEventListener("pointerup",_,c),window.addEventListener("pointercancel",_,c)},j=F=>{if(F.pointerType!=="touch"){if(h){m=!0;return}S(F)}},L=F=>{if(!Mw(F))return;m=!1;const I=r(d,F);typeof I=="function"&&(y=I,d.addEventListener("pointerleave",j,c))};d.addEventListener("pointerenter",L,c),d.addEventListener("pointerdown",E,c)}),f}const zh=(n,r)=>r?n===r?!0:zh(n,r.parentElement):!1,hu=n=>n.pointerType==="mouse"?typeof n.button!="number"||n.button<=0:n.isPrimary!==!1,Iw=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]);function Ow(n){return Iw.has(n.tagName)||n.isContentEditable===!0}const Uw=new Set(["INPUT","SELECT","TEXTAREA"]);function zw(n){return Uw.has(n.tagName)||n.isContentEditable===!0}const Oi=new WeakSet;function Wf(n){return r=>{r.key==="Enter"&&n(r)}}function ul(n,r){n.dispatchEvent(new PointerEvent("pointer"+r,{isPrimary:!0,bubbles:!0}))}const Bw=(n,r)=>{const i=n.currentTarget;if(!i)return;const a=Wf(()=>{if(Oi.has(i))return;ul(i,"down");const c=Wf(()=>{ul(i,"up")}),f=()=>ul(i,"cancel");i.addEventListener("keyup",c,r),i.addEventListener("blur",f,r)});i.addEventListener("keydown",a,r),i.addEventListener("blur",()=>i.removeEventListener("keydown",a),r)};function Hf(n){return hu(n)&&!Oh()}const $f=new WeakSet;function qw(n,r,i={}){const[a,c,f]=Uh(n,i),d=h=>{const m=h.currentTarget;if(!Hf(h)||$f.has(h))return;Oi.add(m),i.stopPropagation&&$f.add(h);const y=r(m,h),g=(E,j)=>{window.removeEventListener("pointerup",S),window.removeEventListener("pointercancel",_),Oi.has(m)&&Oi.delete(m),Hf(E)&&typeof y=="function"&&y(E,{success:j})},S=E=>{g(E,m===window||m===document||i.useGlobalTarget||zh(m,E.target))},_=E=>{g(E,!1)};window.addEventListener("pointerup",S,c),window.addEventListener("pointercancel",_,c)};return a.forEach(h=>{(i.useGlobalTarget?window:h).addEventListener("pointerdown",d,c),Nw(h)&&(h.addEventListener("focus",y=>Bw(y,c)),!Ow(h)&&!h.hasAttribute("tabindex")&&(h.tabIndex=0))}),f}function mu(n){return Hp(n)&&"ownerSVGElement"in n}const Ui=new WeakMap;let zi;const Bh=(n,r,i)=>(a,c)=>c&&c[0]?c[0][n+"Size"]:mu(a)&&"getBBox"in a?a.getBBox()[r]:a[i],Ww=Bh("inline","width","offsetWidth"),Hw=Bh("block","height","offsetHeight");function $w({target:n,borderBoxSize:r}){Ui.get(n)?.forEach(i=>{i(n,{get width(){return Ww(n,r)},get height(){return Hw(n,r)}})})}function Yw(n){n.forEach($w)}function Gw(){typeof ResizeObserver>"u"||(zi=new ResizeObserver(Yw))}function Kw(n,r){zi||Gw();const i=Vh(n);return i.forEach(a=>{let c=Ui.get(a);c||(c=new Set,Ui.set(a,c)),c.add(r),zi?.observe(a)}),()=>{i.forEach(a=>{const c=Ui.get(a);c?.delete(r),c?.size||zi?.unobserve(a)})}}const Bi=new Set;let pr;function Qw(){pr=()=>{const n={get width(){return window.innerWidth},get height(){return window.innerHeight}};Bi.forEach(r=>r(n))},window.addEventListener("resize",pr)}function Xw(n){return Bi.add(n),pr||Qw(),()=>{Bi.delete(n),!Bi.size&&typeof pr=="function"&&(window.removeEventListener("resize",pr),pr=void 0)}}function Yf(n,r){return typeof n=="function"?Xw(n):Kw(n,r)}function Zw(n){return mu(n)&&n.tagName==="svg"}const Jw=[...Nh,Re,Ft],ex=n=>Jw.find(Fh(n)),Gf=()=>({translate:0,scale:1,origin:0,originPoint:0}),hr=()=>({x:Gf(),y:Gf()}),Kf=()=>({min:0,max:0}),Le=()=>({x:Kf(),y:Kf()}),tx=new WeakMap;function eo(n){return n!==null&&typeof n=="object"&&typeof n.start=="function"}function vs(n){return typeof n=="string"||Array.isArray(n)}const gu=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],yu=["initial",...gu];function to(n){return eo(n.animate)||yu.some(r=>vs(n[r]))}function qh(n){return!!(to(n)||n.variants)}function nx(n,r,i){for(const a in r){const c=r[a],f=i[a];if(Qe(c))n.addValue(a,c);else if(Qe(f))n.addValue(a,vr(c,{owner:n}));else if(f!==c)if(n.hasValue(a)){const d=n.getValue(a);d.liveStyle===!0?d.jump(c):d.hasAnimated||d.set(c)}else{const d=n.getStaticValue(a);n.addValue(a,vr(d!==void 0?d:c,{owner:n}))}}for(const a in i)r[a]===void 0&&n.removeValue(a);return r}const Ol={current:null},Wh={current:!1},rx=typeof window<"u";function sx(){if(Wh.current=!0,!!rx)if(window.matchMedia){const n=window.matchMedia("(prefers-reduced-motion)"),r=()=>Ol.current=n.matches;n.addEventListener("change",r),r()}else Ol.current=!1}const Qf=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"];let Qi={};function Hh(n){Qi=n}function ix(){return Qi}class ox{scrapeMotionValuesFromProps(r,i,a){return{}}constructor({parent:r,props:i,presenceContext:a,reducedMotionConfig:c,skipAnimations:f,blockInitialAnimation:d,visualState:h},m={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.shouldSkipAnimations=!1,this.values=new Map,this.KeyframeResolver=au,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.hasBeenMounted=!1,this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{const E=Je.now();this.renderScheduledAt<E&&(this.renderScheduledAt=E,me.render(this.render,!1,!0))};const{latestValues:y,renderState:g}=h;this.latestValues=y,this.baseTarget={...y},this.initialValues=i.initial?{...y}:{},this.renderState=g,this.parent=r,this.props=i,this.presenceContext=a,this.depth=r?r.depth+1:0,this.reducedMotionConfig=c,this.skipAnimationsConfig=f,this.options=m,this.blockInitialAnimation=!!d,this.isControllingVariants=to(i),this.isVariantNode=qh(i),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(r&&r.current);const{willChange:S,..._}=this.scrapeMotionValuesFromProps(i,{},this);for(const E in _){const j=_[E];y[E]!==void 0&&Qe(j)&&j.set(y[E])}}mount(r){if(this.hasBeenMounted)for(const i in this.initialValues)this.values.get(i)?.jump(this.initialValues[i]),this.latestValues[i]=this.initialValues[i];this.current=r,tx.set(r,this),this.projection&&!this.projection.instance&&this.projection.mount(r),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((i,a)=>this.bindToMotionValue(a,i)),this.reducedMotionConfig==="never"?this.shouldReduceMotion=!1:this.reducedMotionConfig==="always"?this.shouldReduceMotion=!0:(Wh.current||sx(),this.shouldReduceMotion=Ol.current),this.shouldSkipAnimations=this.skipAnimationsConfig??!1,this.parent?.addChild(this),this.update(this.props,this.presenceContext),this.hasBeenMounted=!0}unmount(){this.projection&&this.projection.unmount(),xn(this.notifyUpdate),xn(this.render),this.valueSubscriptions.forEach(r=>r()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),this.parent?.removeChild(this);for(const r in this.events)this.events[r].clear();for(const r in this.features){const i=this.features[r];i&&(i.unmount(),i.isMounted=!1)}this.current=null}addChild(r){this.children.add(r),this.enteringChildren??(this.enteringChildren=new Set),this.enteringChildren.add(r)}removeChild(r){this.children.delete(r),this.enteringChildren&&this.enteringChildren.delete(r)}bindToMotionValue(r,i){if(this.valueSubscriptions.has(r)&&this.valueSubscriptions.get(r)(),i.accelerate&&Fw.has(r)&&this.current instanceof HTMLElement){const{factory:d,keyframes:h,times:m,ease:y,duration:g}=i.accelerate,S=new kh({element:this.current,name:r,keyframes:h,times:m,ease:y,duration:Rt(g)}),_=d(S);this.valueSubscriptions.set(r,()=>{_(),S.cancel()});return}const a=Sr.has(r);a&&this.onBindTransform&&this.onBindTransform();const c=i.on("change",d=>{this.latestValues[r]=d,this.props.onUpdate&&me.preRender(this.notifyUpdate),a&&this.projection&&(this.projection.isTransformDirty=!0),this.scheduleRender()});let f;typeof window<"u"&&window.MotionCheckAppearSync&&(f=window.MotionCheckAppearSync(this,r,i)),this.valueSubscriptions.set(r,()=>{c(),f&&f(),i.owner&&i.stop()})}sortNodePosition(r){return!this.current||!this.sortInstanceNodePosition||this.type!==r.type?0:this.sortInstanceNodePosition(this.current,r.current)}updateFeatures(){let r="animation";for(r in Qi){const i=Qi[r];if(!i)continue;const{isEnabled:a,Feature:c}=i;if(!this.features[r]&&c&&a(this.props)&&(this.features[r]=new c(this)),this.features[r]){const f=this.features[r];f.isMounted?f.update():(f.mount(),f.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):Le()}getStaticValue(r){return this.latestValues[r]}setStaticValue(r,i){this.latestValues[r]=i}update(r,i){(r.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=r,this.prevPresenceContext=this.presenceContext,this.presenceContext=i;for(let a=0;a<Qf.length;a++){const c=Qf[a];this.propEventSubscriptions[c]&&(this.propEventSubscriptions[c](),delete this.propEventSubscriptions[c]);const f="on"+c,d=r[f];d&&(this.propEventSubscriptions[c]=this.on(c,d))}this.prevMotionValues=nx(this,this.scrapeMotionValuesFromProps(r,this.prevProps||{},this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue()}getProps(){return this.props}getVariant(r){return this.props.variants?this.props.variants[r]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(r){const i=this.getClosestVariantNode();if(i)return i.variantChildren&&i.variantChildren.add(r),()=>i.variantChildren.delete(r)}addValue(r,i){const a=this.values.get(r);i!==a&&(a&&this.removeValue(r),this.bindToMotionValue(r,i),this.values.set(r,i),this.latestValues[r]=i.get())}removeValue(r){this.values.delete(r);const i=this.valueSubscriptions.get(r);i&&(i(),this.valueSubscriptions.delete(r)),delete this.latestValues[r],this.removeValueFromRenderState(r,this.renderState)}hasValue(r){return this.values.has(r)}getValue(r,i){if(this.props.values&&this.props.values[r])return this.props.values[r];let a=this.values.get(r);return a===void 0&&i!==void 0&&(a=vr(i===null?void 0:i,{owner:this}),this.addValue(r,a)),a}readValue(r,i){let a=this.latestValues[r]!==void 0||!this.current?this.latestValues[r]:this.getBaseTargetFromProps(this.props,r)??this.readValueFromInstance(this.current,r,this.options);return a!=null&&(typeof a=="string"&&(Wp(a)||$p(a))?a=parseFloat(a):!ex(a)&&Ft.test(i)&&(a=Mh(r,i)),this.setBaseTarget(r,Qe(a)?a.get():a)),Qe(a)?a.get():a}setBaseTarget(r,i){this.baseTarget[r]=i}getBaseTarget(r){const{initial:i}=this.props;let a;if(typeof i=="string"||typeof i=="object"){const f=cu(this.props,i,this.presenceContext?.custom);f&&(a=f[r])}if(i&&a!==void 0)return a;const c=this.getBaseTargetFromProps(this.props,r);return c!==void 0&&!Qe(c)?c:this.initialValues[r]!==void 0&&a===void 0?void 0:this.baseTarget[r]}on(r,i){return this.events[r]||(this.events[r]=new Ql),this.events[r].add(i)}notify(r,...i){this.events[r]&&this.events[r].notify(...i)}scheduleRenderMicrotask(){pu.render(this.render)}}class $h extends ox{constructor(){super(...arguments),this.KeyframeResolver=Rw}sortInstanceNodePosition(r,i){return r.compareDocumentPosition(i)&2?1:-1}getBaseTargetFromProps(r,i){const a=r.style;return a?a[i]:void 0}removeValueFromRenderState(r,{vars:i,style:a}){delete i[r],delete a[r]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);const{children:r}=this.props;Qe(r)&&(this.childSubscription=r.on("change",i=>{this.current&&(this.current.textContent=`${i}`)}))}}class Sn{constructor(r){this.isMounted=!1,this.node=r}update(){}}function Yh({top:n,left:r,right:i,bottom:a}){return{x:{min:r,max:i},y:{min:n,max:a}}}function ax({x:n,y:r}){return{top:r.min,right:n.max,bottom:r.max,left:n.min}}function lx(n,r){if(!r)return n;const i=r({x:n.left,y:n.top}),a=r({x:n.right,y:n.bottom});return{top:i.y,left:i.x,bottom:a.y,right:a.x}}function cl(n){return n===void 0||n===1}function Ul({scale:n,scaleX:r,scaleY:i}){return!cl(n)||!cl(r)||!cl(i)}function Mn(n){return Ul(n)||Gh(n)||n.z||n.rotate||n.rotateX||n.rotateY||n.skewX||n.skewY}function Gh(n){return Xf(n.x)||Xf(n.y)}function Xf(n){return n&&n!=="0%"}function Xi(n,r,i){const a=n-i,c=r*a;return i+c}function Zf(n,r,i,a,c){return c!==void 0&&(n=Xi(n,c,a)),Xi(n,i,a)+r}function zl(n,r=0,i=1,a,c){n.min=Zf(n.min,r,i,a,c),n.max=Zf(n.max,r,i,a,c)}function Kh(n,{x:r,y:i}){zl(n.x,r.translate,r.scale,r.originPoint),zl(n.y,i.translate,i.scale,i.originPoint)}const Jf=.999999999999,ep=1.0000000000001;function ux(n,r,i,a=!1){const c=i.length;if(!c)return;r.x=r.y=1;let f,d;for(let h=0;h<c;h++){f=i[h],d=f.projectionDelta;const{visualElement:m}=f.options;m&&m.props.style&&m.props.style.display==="contents"||(a&&f.options.layoutScroll&&f.scroll&&f!==f.root&&gr(n,{x:-f.scroll.offset.x,y:-f.scroll.offset.y}),d&&(r.x*=d.x.scale,r.y*=d.y.scale,Kh(n,d)),a&&Mn(f.latestValues)&&gr(n,f.latestValues))}r.x<ep&&r.x>Jf&&(r.x=1),r.y<ep&&r.y>Jf&&(r.y=1)}function mr(n,r){n.min=n.min+r,n.max=n.max+r}function tp(n,r,i,a,c=.5){const f=be(n.min,n.max,c);zl(n,r,i,f,a)}function gr(n,r){tp(n.x,r.x,r.scaleX,r.scale,r.originX),tp(n.y,r.y,r.scaleY,r.scale,r.originY)}function Qh(n,r){return Yh(lx(n.getBoundingClientRect(),r))}function cx(n,r,i){const a=Qh(n,i),{scroll:c}=r;return c&&(mr(a.x,c.offset.x),mr(a.y,c.offset.y)),a}const dx={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},fx=xr.length;function px(n,r,i){let a="",c=!0;for(let f=0;f<fx;f++){const d=xr[f],h=n[d];if(h===void 0)continue;let m=!0;if(typeof h=="number")m=h===(d.startsWith("scale")?1:0);else{const y=parseFloat(h);m=d.startsWith("scale")?y===1:y===0}if(!m||i){const y=Ih(h,fu[d]);if(!m){c=!1;const g=dx[d]||d;a+=`${g}(${y}) `}i&&(r[d]=y)}}return a=a.trim(),i?a=i(r,c?"":a):c&&(a="none"),a}function vu(n,r,i){const{style:a,vars:c,transformOrigin:f}=n;let d=!1,h=!1;for(const m in r){const y=r[m];if(Sr.has(m)){d=!0;continue}else if(ah(m)){c[m]=y;continue}else{const g=Ih(y,fu[m]);m.startsWith("origin")?(h=!0,f[m]=g):a[m]=g}}if(r.transform||(d||i?a.transform=px(r,n.transform,i):a.transform&&(a.transform="none")),h){const{originX:m="50%",originY:y="50%",originZ:g=0}=f;a.transformOrigin=`${m} ${y} ${g}`}}function Xh(n,{style:r,vars:i},a,c){const f=n.style;let d;for(d in r)f[d]=r[d];c?.applyProjectionStyles(f,a);for(d in i)f.setProperty(d,i[d])}function np(n,r){return r.max===r.min?0:n/(r.max-r.min)*100}const ls={correct:(n,r)=>{if(!r.target)return n;if(typeof n=="string")if(Y.test(n))n=parseFloat(n);else return n;const i=np(n,r.target.x),a=np(n,r.target.y);return`${i}% ${a}%`}},hx={correct:(n,{treeScale:r,projectionDelta:i})=>{const a=n,c=Ft.parse(n);if(c.length>5)return a;const f=Ft.createTransformer(n),d=typeof c[0]!="number"?1:0,h=i.x.scale*r.x,m=i.y.scale*r.y;c[0+d]/=h,c[1+d]/=m;const y=be(h,m,.5);return typeof c[2+d]=="number"&&(c[2+d]/=y),typeof c[3+d]=="number"&&(c[3+d]/=y),f(c)}},Bl={borderRadius:{...ls,applyTo:["borderTopLeftRadius","borderTopRightRadius","borderBottomLeftRadius","borderBottomRightRadius"]},borderTopLeftRadius:ls,borderTopRightRadius:ls,borderBottomLeftRadius:ls,borderBottomRightRadius:ls,boxShadow:hx};function Zh(n,{layout:r,layoutId:i}){return Sr.has(n)||n.startsWith("origin")||(r||i!==void 0)&&(!!Bl[n]||n==="opacity")}function wu(n,r,i){const a=n.style,c=r?.style,f={};if(!a)return f;for(const d in a)(Qe(a[d])||c&&Qe(c[d])||Zh(d,n)||i?.getValue(d)?.liveStyle!==void 0)&&(f[d]=a[d]);return f}function mx(n){return window.getComputedStyle(n)}class gx extends $h{constructor(){super(...arguments),this.type="html",this.renderInstance=Xh}readValueFromInstance(r,i){if(Sr.has(i))return this.projection?.isProjecting?El(i):Nv(r,i);{const a=mx(r),c=(ah(i)?a.getPropertyValue(i):a[i])||0;return typeof c=="string"?c.trim():c}}measureInstanceViewportBox(r,{transformPagePoint:i}){return Qh(r,i)}build(r,i,a){vu(r,i,a.transformTemplate)}scrapeMotionValuesFromProps(r,i,a){return wu(r,i,a)}}const yx={offset:"stroke-dashoffset",array:"stroke-dasharray"},vx={offset:"strokeDashoffset",array:"strokeDasharray"};function wx(n,r,i=1,a=0,c=!0){n.pathLength=1;const f=c?yx:vx;n[f.offset]=`${-a}`,n[f.array]=`${r} ${i}`}const xx=["offsetDistance","offsetPath","offsetRotate","offsetAnchor"];function Jh(n,{attrX:r,attrY:i,attrScale:a,pathLength:c,pathSpacing:f=1,pathOffset:d=0,...h},m,y,g){if(vu(n,h,y),m){n.style.viewBox&&(n.attrs.viewBox=n.style.viewBox);return}n.attrs=n.style,n.style={};const{attrs:S,style:_}=n;S.transform&&(_.transform=S.transform,delete S.transform),(_.transform||S.transformOrigin)&&(_.transformOrigin=S.transformOrigin??"50% 50%",delete S.transformOrigin),_.transform&&(_.transformBox=g?.transformBox??"fill-box",delete S.transformBox);for(const E of xx)S[E]!==void 0&&(_[E]=S[E],delete S[E]);r!==void 0&&(S.x=r),i!==void 0&&(S.y=i),a!==void 0&&(S.scale=a),c!==void 0&&wx(S,c,f,d,!1)}const em=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]),tm=n=>typeof n=="string"&&n.toLowerCase()==="svg";function Sx(n,r,i,a){Xh(n,r,void 0,a);for(const c in r.attrs)n.setAttribute(em.has(c)?c:du(c),r.attrs[c])}function nm(n,r,i){const a=wu(n,r,i);for(const c in n)if(Qe(n[c])||Qe(r[c])){const f=xr.indexOf(c)!==-1?"attr"+c.charAt(0).toUpperCase()+c.substring(1):c;a[f]=n[c]}return a}class _x extends $h{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1,this.measureInstanceViewportBox=Le}getBaseTargetFromProps(r,i){return r[i]}readValueFromInstance(r,i){if(Sr.has(i)){const a=Lh(i);return a&&a.default||0}return i=em.has(i)?i:du(i),r.getAttribute(i)}scrapeMotionValuesFromProps(r,i,a){return nm(r,i,a)}build(r,i,a){Jh(r,i,this.isSVGTag,a.transformTemplate,a.style)}renderInstance(r,i,a,c){Sx(r,i,a,c)}mount(r){this.isSVGTag=tm(r.tagName),super.mount(r)}}const Tx=yu.length;function rm(n){if(!n)return;if(!n.isControllingVariants){const i=n.parent?rm(n.parent)||{}:{};return n.props.initial!==void 0&&(i.initial=n.props.initial),i}const r={};for(let i=0;i<Tx;i++){const a=yu[i],c=n.props[a];(vs(c)||c===!1)&&(r[a]=c)}return r}function sm(n,r){if(!Array.isArray(r))return!1;const i=r.length;if(i!==n.length)return!1;for(let a=0;a<i;a++)if(r[a]!==n[a])return!1;return!0}const kx=[...gu].reverse(),bx=gu.length;function Px(n){return r=>Promise.all(r.map(({animation:i,options:a})=>Sw(n,i,a)))}function Cx(n){let r=Px(n),i=rp(),a=!0,c=!1;const f=y=>(g,S)=>{const _=yr(n,S,y==="exit"?n.presenceContext?.custom:void 0);if(_){const{transition:E,transitionEnd:j,...L}=_;g={...g,...L,...j}}return g};function d(y){r=y(n)}function h(y){const{props:g}=n,S=rm(n.parent)||{},_=[],E=new Set;let j={},L=1/0;for(let I=0;I<bx;I++){const U=kx[I],O=i[U],B=g[U]!==void 0?g[U]:S[U],H=vs(B),ne=U===y?O.isActive:null;ne===!1&&(L=I);let oe=B===S[U]&&B!==g[U]&&H;if(oe&&(a||c)&&n.manuallyAnimateOnMount&&(oe=!1),O.protectedKeys={...j},!O.isActive&&ne===null||!B&&!O.prevProp||eo(B)||typeof B=="boolean")continue;if(U==="exit"&&O.isActive&&ne!==!0){O.prevResolvedValues&&(j={...j,...O.prevResolvedValues});continue}const ee=Ex(O.prevProp,B);let ve=ee||U===y&&O.isActive&&!oe&&H||I>L&&H,Pe=!1;const _t=Array.isArray(B)?B:[B];let We=_t.reduce(f(U),{});ne===!1&&(We={});const{prevResolvedValues:He={}}=O,at={...He,...We},lt=M=>{ve=!0,E.has(M)&&(Pe=!0,E.delete(M)),O.needsAnimating[M]=!0;const G=n.getValue(M);G&&(G.liveStyle=!1)};for(const M in at){const G=We[M],z=He[M];if(j.hasOwnProperty(M))continue;let k=!1;Nl(G)&&Nl(z)?k=!sm(G,z):k=G!==z,k?G!=null?lt(M):E.add(M):G!==void 0&&E.has(M)?lt(M):O.protectedKeys[M]=!0}O.prevProp=B,O.prevResolvedValues=We,O.isActive&&(j={...j,...We}),(a||c)&&n.blockInitialAnimation&&(ve=!1);const Ue=oe&&ee;ve&&(!Ue||Pe)&&_.push(..._t.map(M=>{const G={type:U};if(typeof M=="string"&&(a||c)&&!Ue&&n.manuallyAnimateOnMount&&n.parent){const{parent:z}=n,k=yr(z,M);if(z.enteringChildren&&k){const{delayChildren:D}=k.transition||{};G.delay=Ph(z.enteringChildren,n,D)}}return{animation:M,options:G}}))}if(E.size){const I={};if(typeof g.initial!="boolean"){const U=yr(n,Array.isArray(g.initial)?g.initial[0]:g.initial);U&&U.transition&&(I.transition=U.transition)}E.forEach(U=>{const O=n.getBaseTarget(U),B=n.getValue(U);B&&(B.liveStyle=!0),I[U]=O??null}),_.push({animation:I})}let F=!!_.length;return a&&(g.initial===!1||g.initial===g.animate)&&!n.manuallyAnimateOnMount&&(F=!1),a=!1,c=!1,F?r(_):Promise.resolve()}function m(y,g){if(i[y].isActive===g)return Promise.resolve();n.variantChildren?.forEach(_=>_.animationState?.setActive(y,g)),i[y].isActive=g;const S=h(y);for(const _ in i)i[_].protectedKeys={};return S}return{animateChanges:h,setActive:m,setAnimateFunction:d,getState:()=>i,reset:()=>{i=rp(),c=!0}}}function Ex(n,r){return typeof r=="string"?r!==n:Array.isArray(r)?!sm(r,n):!1}function Ln(n=!1){return{isActive:n,protectedKeys:{},needsAnimating:{},prevResolvedValues:{}}}function rp(){return{animate:Ln(!0),whileInView:Ln(),whileHover:Ln(),whileTap:Ln(),whileDrag:Ln(),whileFocus:Ln(),exit:Ln()}}function sp(n,r){n.min=r.min,n.max=r.max}function Dt(n,r){sp(n.x,r.x),sp(n.y,r.y)}function ip(n,r){n.translate=r.translate,n.scale=r.scale,n.originPoint=r.originPoint,n.origin=r.origin}const im=1e-4,jx=1-im,Dx=1+im,om=.01,Ax=0-om,Rx=0+om;function et(n){return n.max-n.min}function Fx(n,r,i){return Math.abs(n-r)<=i}function op(n,r,i,a=.5){n.origin=a,n.originPoint=be(r.min,r.max,n.origin),n.scale=et(i)/et(r),n.translate=be(i.min,i.max,n.origin)-n.originPoint,(n.scale>=jx&&n.scale<=Dx||isNaN(n.scale))&&(n.scale=1),(n.translate>=Ax&&n.translate<=Rx||isNaN(n.translate))&&(n.translate=0)}function ps(n,r,i,a){op(n.x,r.x,i.x,a?a.originX:void 0),op(n.y,r.y,i.y,a?a.originY:void 0)}function ap(n,r,i){n.min=i.min+r.min,n.max=n.min+et(r)}function Nx(n,r,i){ap(n.x,r.x,i.x),ap(n.y,r.y,i.y)}function lp(n,r,i){n.min=r.min-i.min,n.max=n.min+et(r)}function Zi(n,r,i){lp(n.x,r.x,i.x),lp(n.y,r.y,i.y)}function up(n,r,i,a,c){return n-=r,n=Xi(n,1/i,a),c!==void 0&&(n=Xi(n,1/c,a)),n}function Lx(n,r=0,i=1,a=.5,c,f=n,d=n){if(Ut.test(r)&&(r=parseFloat(r),r=be(d.min,d.max,r/100)-d.min),typeof r!="number")return;let h=be(f.min,f.max,a);n===f&&(h-=r),n.min=up(n.min,r,i,h,c),n.max=up(n.max,r,i,h,c)}function cp(n,r,[i,a,c],f,d){Lx(n,r[i],r[a],r[c],r.scale,f,d)}const Mx=["x","scaleX","originX"],Vx=["y","scaleY","originY"];function dp(n,r,i,a){cp(n.x,r,Mx,i?i.x:void 0,a?a.x:void 0),cp(n.y,r,Vx,i?i.y:void 0,a?a.y:void 0)}function fp(n){return n.translate===0&&n.scale===1}function am(n){return fp(n.x)&&fp(n.y)}function pp(n,r){return n.min===r.min&&n.max===r.max}function Ix(n,r){return pp(n.x,r.x)&&pp(n.y,r.y)}function hp(n,r){return Math.round(n.min)===Math.round(r.min)&&Math.round(n.max)===Math.round(r.max)}function lm(n,r){return hp(n.x,r.x)&&hp(n.y,r.y)}function mp(n){return et(n.x)/et(n.y)}function gp(n,r){return n.translate===r.translate&&n.scale===r.scale&&n.originPoint===r.originPoint}function Ot(n){return[n("x"),n("y")]}function Ox(n,r,i){let a="";const c=n.x.translate/r.x,f=n.y.translate/r.y,d=i?.z||0;if((c||f||d)&&(a=`translate3d(${c}px, ${f}px, ${d}px) `),(r.x!==1||r.y!==1)&&(a+=`scale(${1/r.x}, ${1/r.y}) `),i){const{transformPerspective:y,rotate:g,rotateX:S,rotateY:_,skewX:E,skewY:j}=i;y&&(a=`perspective(${y}px) ${a}`),g&&(a+=`rotate(${g}deg) `),S&&(a+=`rotateX(${S}deg) `),_&&(a+=`rotateY(${_}deg) `),E&&(a+=`skewX(${E}deg) `),j&&(a+=`skewY(${j}deg) `)}const h=n.x.scale*r.x,m=n.y.scale*r.y;return(h!==1||m!==1)&&(a+=`scale(${h}, ${m})`),a||"none"}const um=["TopLeft","TopRight","BottomLeft","BottomRight"],Ux=um.length,yp=n=>typeof n=="string"?parseFloat(n):n,vp=n=>typeof n=="number"||Y.test(n);function zx(n,r,i,a,c,f){c?(n.opacity=be(0,i.opacity??1,Bx(a)),n.opacityExit=be(r.opacity??1,0,qx(a))):f&&(n.opacity=be(r.opacity??1,i.opacity??1,a));for(let d=0;d<Ux;d++){const h=`border${um[d]}Radius`;let m=wp(r,h),y=wp(i,h);if(m===void 0&&y===void 0)continue;m||(m=0),y||(y=0),m===0||y===0||vp(m)===vp(y)?(n[h]=Math.max(be(yp(m),yp(y),a),0),(Ut.test(y)||Ut.test(m))&&(n[h]+="%")):n[h]=y}(r.rotate||i.rotate)&&(n.rotate=be(r.rotate||0,i.rotate||0,a))}function wp(n,r){return n[r]!==void 0?n[r]:n.borderRadius}const Bx=cm(0,.5,th),qx=cm(.5,.95,St);function cm(n,r,i){return a=>a<n?0:a>r?1:i(ms(n,r,a))}function Wx(n,r,i){const a=Qe(n)?n:vr(n);return a.start(uu("",a,r,i)),a.animation}function ws(n,r,i,a={passive:!0}){return n.addEventListener(r,i,a),()=>n.removeEventListener(r,i)}const Hx=(n,r)=>n.depth-r.depth;class $x{constructor(){this.children=[],this.isDirty=!1}add(r){Gl(this.children,r),this.isDirty=!0}remove(r){$i(this.children,r),this.isDirty=!0}forEach(r){this.isDirty&&this.children.sort(Hx),this.isDirty=!1,this.children.forEach(r)}}function Yx(n,r){const i=Je.now(),a=({timestamp:c})=>{const f=c-i;f>=r&&(xn(a),n(f-r))};return me.setup(a,!0),()=>xn(a)}function qi(n){return Qe(n)?n.get():n}class Gx{constructor(){this.members=[]}add(r){Gl(this.members,r);for(let i=this.members.length-1;i>=0;i--){const a=this.members[i];if(a===r||a===this.lead||a===this.prevLead)continue;const c=a.instance;(!c||c.isConnected===!1)&&!a.snapshot&&($i(this.members,a),a.unmount())}r.scheduleRender()}remove(r){if($i(this.members,r),r===this.prevLead&&(this.prevLead=void 0),r===this.lead){const i=this.members[this.members.length-1];i&&this.promote(i)}}relegate(r){for(let i=this.members.indexOf(r)-1;i>=0;i--){const a=this.members[i];if(a.isPresent!==!1&&a.instance?.isConnected!==!1)return this.promote(a),!0}return!1}promote(r,i){const a=this.lead;if(r!==a&&(this.prevLead=a,this.lead=r,r.show(),a)){a.updateSnapshot(),r.scheduleRender();const{layoutDependency:c}=a.options,{layoutDependency:f}=r.options;(c===void 0||c!==f)&&(r.resumeFrom=a,i&&(a.preserveOpacity=!0),a.snapshot&&(r.snapshot=a.snapshot,r.snapshot.latestValues=a.animationValues||a.latestValues),r.root?.isUpdating&&(r.isLayoutDirty=!0)),r.options.crossfade===!1&&a.hide()}}exitAnimationComplete(){this.members.forEach(r=>{r.options.onExitComplete?.(),r.resumingFrom?.options.onExitComplete?.()})}scheduleRender(){this.members.forEach(r=>r.instance&&r.scheduleRender(!1))}removeLeadSnapshot(){this.lead?.snapshot&&(this.lead.snapshot=void 0)}}const Wi={hasAnimatedSinceResize:!0,hasEverUpdated:!1},dl=["","X","Y","Z"],Kx=1e3;let Qx=0;function fl(n,r,i,a){const{latestValues:c}=r;c[n]&&(i[n]=c[n],r.setStaticValue(n,0),a&&(a[n]=0))}function dm(n){if(n.hasCheckedOptimisedAppear=!0,n.root===n)return;const{visualElement:r}=n.options;if(!r)return;const i=Ah(r);if(window.MotionHasOptimisedAnimation(i,"transform")){const{layout:c,layoutId:f}=n.options;window.MotionCancelOptimisedAnimation(i,"transform",me,!(c||f))}const{parent:a}=n;a&&!a.hasCheckedOptimisedAppear&&dm(a)}function fm({attachResizeListener:n,defaultParent:r,measureScroll:i,checkIsScrollRoot:a,resetTransform:c}){return class{constructor(d={},h=r?.()){this.id=Qx++,this.animationId=0,this.animationCommitId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.hasCheckedOptimisedAppear=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.layoutVersion=0,this.updateScheduled=!1,this.scheduleUpdate=()=>this.update(),this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{this.projectionUpdateScheduled=!1,this.nodes.forEach(Jx),this.nodes.forEach(r1),this.nodes.forEach(s1),this.nodes.forEach(e1)},this.resolvedRelativeTargetAt=0,this.linkedParentVersion=0,this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=d,this.root=h?h.root||h:this,this.path=h?[...h.path,h]:[],this.parent=h,this.depth=h?h.depth+1:0;for(let m=0;m<this.path.length;m++)this.path[m].shouldResetTransform=!0;this.root===this&&(this.nodes=new $x)}addEventListener(d,h){return this.eventHandlers.has(d)||this.eventHandlers.set(d,new Ql),this.eventHandlers.get(d).add(h)}notifyListeners(d,...h){const m=this.eventHandlers.get(d);m&&m.notify(...h)}hasListeners(d){return this.eventHandlers.has(d)}mount(d){if(this.instance)return;this.isSVG=mu(d)&&!Zw(d),this.instance=d;const{layoutId:h,layout:m,visualElement:y}=this.options;if(y&&!y.current&&y.mount(d),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),this.root.hasTreeAnimated&&(m||h)&&(this.isLayoutDirty=!0),n){let g,S=0;const _=()=>this.root.updateBlockedByResize=!1;me.read(()=>{S=window.innerWidth}),n(d,()=>{const E=window.innerWidth;E!==S&&(S=E,this.root.updateBlockedByResize=!0,g&&g(),g=Yx(_,250),Wi.hasAnimatedSinceResize&&(Wi.hasAnimatedSinceResize=!1,this.nodes.forEach(_p)))})}h&&this.root.registerSharedNode(h,this),this.options.animate!==!1&&y&&(h||m)&&this.addEventListener("didUpdate",({delta:g,hasLayoutChanged:S,hasRelativeLayoutChanged:_,layout:E})=>{if(this.isTreeAnimationBlocked()){this.target=void 0,this.relativeTarget=void 0;return}const j=this.options.transition||y.getDefaultTransition()||u1,{onLayoutAnimationStart:L,onLayoutAnimationComplete:F}=y.getProps(),I=!this.targetLayout||!lm(this.targetLayout,E),U=!S&&_;if(this.options.layoutRoot||this.resumeFrom||U||S&&(I||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0);const O={...lu(j,"layout"),onPlay:L,onComplete:F};(y.shouldReduceMotion||this.options.layoutRoot)&&(O.delay=0,O.type=!1),this.startAnimation(O),this.setAnimationOrigin(g,U)}else S||_p(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();this.targetLayout=E})}unmount(){this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);const d=this.getStack();d&&d.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,this.eventHandlers.clear(),xn(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1}startUpdate(){this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach(i1),this.animationId++)}getTransformTemplate(){const{visualElement:d}=this.options;return d&&d.getProps().transformTemplate}willUpdate(d=!0){if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked()){this.options.onExitComplete&&this.options.onExitComplete();return}if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&dm(this),!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;this.isLayoutDirty=!0;for(let g=0;g<this.path.length;g++){const S=this.path[g];S.shouldResetTransform=!0,S.updateScroll("snapshot"),S.options.layoutRoot&&S.willUpdate(!1)}const{layoutId:h,layout:m}=this.options;if(h===void 0&&!m)return;const y=this.getTransformTemplate();this.prevTransformTemplateValue=y?y(this.latestValues,""):void 0,this.updateSnapshot(),d&&this.notifyListeners("willUpdate")}update(){if(this.updateScheduled=!1,this.isUpdateBlocked()){this.unblockUpdate(),this.clearAllSnapshots(),this.nodes.forEach(xp);return}if(this.animationId<=this.animationCommitId){this.nodes.forEach(Sp);return}this.animationCommitId=this.animationId,this.isUpdating?(this.isUpdating=!1,this.nodes.forEach(n1),this.nodes.forEach(Xx),this.nodes.forEach(Zx)):this.nodes.forEach(Sp),this.clearAllSnapshots();const h=Je.now();qe.delta=zt(0,1e3/60,h-qe.timestamp),qe.timestamp=h,qe.isProcessing=!0,rl.update.process(qe),rl.preRender.process(qe),rl.render.process(qe),qe.isProcessing=!1}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,pu.read(this.scheduleUpdate))}clearAllSnapshots(){this.nodes.forEach(t1),this.sharedNodes.forEach(o1)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,me.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){me.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){this.snapshot||!this.instance||(this.snapshot=this.measure(),this.snapshot&&!et(this.snapshot.measuredBox.x)&&!et(this.snapshot.measuredBox.y)&&(this.snapshot=void 0))}updateLayout(){if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let m=0;m<this.path.length;m++)this.path[m].updateScroll();const d=this.layout;this.layout=this.measure(!1),this.layoutVersion++,this.layoutCorrected=Le(),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners("measure",this.layout.layoutBox);const{visualElement:h}=this.options;h&&h.notify("LayoutMeasure",this.layout.layoutBox,d?d.layoutBox:void 0)}updateScroll(d="measure"){let h=!!(this.options.layoutScroll&&this.instance);if(this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===d&&(h=!1),h&&this.instance){const m=a(this.instance);this.scroll={animationId:this.root.animationId,phase:d,isRoot:m,offset:i(this.instance),wasRoot:this.scroll?this.scroll.isRoot:m}}}resetTransform(){if(!c)return;const d=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout,h=this.projectionDelta&&!am(this.projectionDelta),m=this.getTransformTemplate(),y=m?m(this.latestValues,""):void 0,g=y!==this.prevTransformTemplateValue;d&&this.instance&&(h||Mn(this.latestValues)||g)&&(c(this.instance,y),this.shouldResetTransform=!1,this.scheduleRender())}measure(d=!0){const h=this.measurePageBox();let m=this.removeElementScroll(h);return d&&(m=this.removeTransform(m)),c1(m),{animationId:this.root.animationId,measuredBox:h,layoutBox:m,latestValues:{},source:this.id}}measurePageBox(){const{visualElement:d}=this.options;if(!d)return Le();const h=d.measureViewportBox();if(!(this.scroll?.wasRoot||this.path.some(d1))){const{scroll:y}=this.root;y&&(mr(h.x,y.offset.x),mr(h.y,y.offset.y))}return h}removeElementScroll(d){const h=Le();if(Dt(h,d),this.scroll?.wasRoot)return h;for(let m=0;m<this.path.length;m++){const y=this.path[m],{scroll:g,options:S}=y;y!==this.root&&g&&S.layoutScroll&&(g.wasRoot&&Dt(h,d),mr(h.x,g.offset.x),mr(h.y,g.offset.y))}return h}applyTransform(d,h=!1){const m=Le();Dt(m,d);for(let y=0;y<this.path.length;y++){const g=this.path[y];!h&&g.options.layoutScroll&&g.scroll&&g!==g.root&&gr(m,{x:-g.scroll.offset.x,y:-g.scroll.offset.y}),Mn(g.latestValues)&&gr(m,g.latestValues)}return Mn(this.latestValues)&&gr(m,this.latestValues),m}removeTransform(d){const h=Le();Dt(h,d);for(let m=0;m<this.path.length;m++){const y=this.path[m];if(!y.instance||!Mn(y.latestValues))continue;Ul(y.latestValues)&&y.updateSnapshot();const g=Le(),S=y.measurePageBox();Dt(g,S),dp(h,y.latestValues,y.snapshot?y.snapshot.layoutBox:void 0,g)}return Mn(this.latestValues)&&dp(h,this.latestValues),h}setTargetDelta(d){this.targetDelta=d,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(d){this.options={...this.options,...d,crossfade:d.crossfade!==void 0?d.crossfade:!0}}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==qe.timestamp&&this.relativeParent.resolveTargetDelta(!0)}resolveTargetDelta(d=!1){const h=this.getLead();this.isProjectionDirty||(this.isProjectionDirty=h.isProjectionDirty),this.isTransformDirty||(this.isTransformDirty=h.isTransformDirty),this.isSharedProjectionDirty||(this.isSharedProjectionDirty=h.isSharedProjectionDirty);const m=!!this.resumingFrom||this!==h;if(!(d||m&&this.isSharedProjectionDirty||this.isProjectionDirty||this.parent?.isProjectionDirty||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;const{layout:g,layoutId:S}=this.options;if(!this.layout||!(g||S))return;this.resolvedRelativeTargetAt=qe.timestamp;const _=this.getClosestProjectingParent();_&&this.linkedParentVersion!==_.layoutVersion&&!_.options.layoutRoot&&this.removeRelativeTarget(),!this.targetDelta&&!this.relativeTarget&&(_&&_.layout?this.createRelativeTarget(_,this.layout.layoutBox,_.layout.layoutBox):this.removeRelativeTarget()),!(!this.relativeTarget&&!this.targetDelta)&&(this.target||(this.target=Le(),this.targetWithTransforms=Le()),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),Nx(this.target,this.relativeTarget,this.relativeParent.target)):this.targetDelta?(this.resumingFrom?this.target=this.applyTransform(this.layout.layoutBox):Dt(this.target,this.layout.layoutBox),Kh(this.target,this.targetDelta)):Dt(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget&&(this.attemptToResolveRelativeTarget=!1,_&&!!_.resumingFrom==!!this.resumingFrom&&!_.options.layoutScroll&&_.target&&this.animationProgress!==1?this.createRelativeTarget(_,this.target,_.target):this.relativeParent=this.relativeTarget=void 0))}getClosestProjectingParent(){if(!(!this.parent||Ul(this.parent.latestValues)||Gh(this.parent.latestValues)))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}createRelativeTarget(d,h,m){this.relativeParent=d,this.linkedParentVersion=d.layoutVersion,this.forceRelativeParentToResolveTarget(),this.relativeTarget=Le(),this.relativeTargetOrigin=Le(),Zi(this.relativeTargetOrigin,h,m),Dt(this.relativeTarget,this.relativeTargetOrigin)}removeRelativeTarget(){this.relativeParent=this.relativeTarget=void 0}calcProjection(){const d=this.getLead(),h=!!this.resumingFrom||this!==d;let m=!0;if((this.isProjectionDirty||this.parent?.isProjectionDirty)&&(m=!1),h&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(m=!1),this.resolvedRelativeTargetAt===qe.timestamp&&(m=!1),m)return;const{layout:y,layoutId:g}=this.options;if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(y||g))return;Dt(this.layoutCorrected,this.layout.layoutBox);const S=this.treeScale.x,_=this.treeScale.y;ux(this.layoutCorrected,this.treeScale,this.path,h),d.layout&&!d.target&&(this.treeScale.x!==1||this.treeScale.y!==1)&&(d.target=d.layout.layoutBox,d.targetWithTransforms=Le());const{target:E}=d;if(!E){this.prevProjectionDelta&&(this.createProjectionDeltas(),this.scheduleRender());return}!this.projectionDelta||!this.prevProjectionDelta?this.createProjectionDeltas():(ip(this.prevProjectionDelta.x,this.projectionDelta.x),ip(this.prevProjectionDelta.y,this.projectionDelta.y)),ps(this.projectionDelta,this.layoutCorrected,E,this.latestValues),(this.treeScale.x!==S||this.treeScale.y!==_||!gp(this.projectionDelta.x,this.prevProjectionDelta.x)||!gp(this.projectionDelta.y,this.prevProjectionDelta.y))&&(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners("projectionUpdate",E))}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(d=!0){if(this.options.visualElement?.scheduleRender(),d){const h=this.getStack();h&&h.scheduleRender()}this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}createProjectionDeltas(){this.prevProjectionDelta=hr(),this.projectionDelta=hr(),this.projectionDeltaWithTransform=hr()}setAnimationOrigin(d,h=!1){const m=this.snapshot,y=m?m.latestValues:{},g={...this.latestValues},S=hr();(!this.relativeParent||!this.relativeParent.options.layoutRoot)&&(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!h;const _=Le(),E=m?m.source:void 0,j=this.layout?this.layout.source:void 0,L=E!==j,F=this.getStack(),I=!F||F.members.length<=1,U=!!(L&&!I&&this.options.crossfade===!0&&!this.path.some(l1));this.animationProgress=0;let O;this.mixTargetDelta=B=>{const H=B/1e3;Tp(S.x,d.x,H),Tp(S.y,d.y,H),this.setTargetDelta(S),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&(Zi(_,this.layout.layoutBox,this.relativeParent.layout.layoutBox),a1(this.relativeTarget,this.relativeTargetOrigin,_,H),O&&Ix(this.relativeTarget,O)&&(this.isProjectionDirty=!1),O||(O=Le()),Dt(O,this.relativeTarget)),L&&(this.animationValues=g,zx(g,y,this.latestValues,H,U,I)),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=H},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(d){this.notifyListeners("animationStart"),this.currentAnimation?.stop(),this.resumingFrom?.currentAnimation?.stop(),this.pendingAnimation&&(xn(this.pendingAnimation),this.pendingAnimation=void 0),this.pendingAnimation=me.update(()=>{Wi.hasAnimatedSinceResize=!0,this.motionValue||(this.motionValue=vr(0)),this.motionValue.jump(0,!1),this.currentAnimation=Wx(this.motionValue,[0,1e3],{...d,velocity:0,isSync:!0,onUpdate:h=>{this.mixTargetDelta(h),d.onUpdate&&d.onUpdate(h)},onStop:()=>{},onComplete:()=>{d.onComplete&&d.onComplete(),this.completeAnimation()}}),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);const d=this.getStack();d&&d.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners("animationComplete")}finishAnimation(){this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(Kx),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){const d=this.getLead();let{targetWithTransforms:h,target:m,layout:y,latestValues:g}=d;if(!(!h||!m||!y)){if(this!==d&&this.layout&&y&&pm(this.options.animationType,this.layout.layoutBox,y.layoutBox)){m=this.target||Le();const S=et(this.layout.layoutBox.x);m.x.min=d.target.x.min,m.x.max=m.x.min+S;const _=et(this.layout.layoutBox.y);m.y.min=d.target.y.min,m.y.max=m.y.min+_}Dt(h,m),gr(h,g),ps(this.projectionDeltaWithTransform,this.layoutCorrected,h,g)}}registerSharedNode(d,h){this.sharedNodes.has(d)||this.sharedNodes.set(d,new Gx),this.sharedNodes.get(d).add(h);const y=h.options.initialPromotionConfig;h.promote({transition:y?y.transition:void 0,preserveFollowOpacity:y&&y.shouldPreserveFollowOpacity?y.shouldPreserveFollowOpacity(h):void 0})}isLead(){const d=this.getStack();return d?d.lead===this:!0}getLead(){const{layoutId:d}=this.options;return d?this.getStack()?.lead||this:this}getPrevLead(){const{layoutId:d}=this.options;return d?this.getStack()?.prevLead:void 0}getStack(){const{layoutId:d}=this.options;if(d)return this.root.sharedNodes.get(d)}promote({needsReset:d,transition:h,preserveFollowOpacity:m}={}){const y=this.getStack();y&&y.promote(this,m),d&&(this.projectionDelta=void 0,this.needsReset=!0),h&&this.setOptions({transition:h})}relegate(){const d=this.getStack();return d?d.relegate(this):!1}resetSkewAndRotation(){const{visualElement:d}=this.options;if(!d)return;let h=!1;const{latestValues:m}=d;if((m.z||m.rotate||m.rotateX||m.rotateY||m.rotateZ||m.skewX||m.skewY)&&(h=!0),!h)return;const y={};m.z&&fl("z",d,y,this.animationValues);for(let g=0;g<dl.length;g++)fl(`rotate${dl[g]}`,d,y,this.animationValues),fl(`skew${dl[g]}`,d,y,this.animationValues);d.render();for(const g in y)d.setStaticValue(g,y[g]),this.animationValues&&(this.animationValues[g]=y[g]);d.scheduleRender()}applyProjectionStyles(d,h){if(!this.instance||this.isSVG)return;if(!this.isVisible){d.visibility="hidden";return}const m=this.getTransformTemplate();if(this.needsReset){this.needsReset=!1,d.visibility="",d.opacity="",d.pointerEvents=qi(h?.pointerEvents)||"",d.transform=m?m(this.latestValues,""):"none";return}const y=this.getLead();if(!this.projectionDelta||!this.layout||!y.target){this.options.layoutId&&(d.opacity=this.latestValues.opacity!==void 0?this.latestValues.opacity:1,d.pointerEvents=qi(h?.pointerEvents)||""),this.hasProjected&&!Mn(this.latestValues)&&(d.transform=m?m({},""):"none",this.hasProjected=!1);return}d.visibility="";const g=y.animationValues||y.latestValues;this.applyTransformsToTarget();let S=Ox(this.projectionDeltaWithTransform,this.treeScale,g);m&&(S=m(g,S)),d.transform=S;const{x:_,y:E}=this.projectionDelta;d.transformOrigin=`${_.origin*100}% ${E.origin*100}% 0`,y.animationValues?d.opacity=y===this?g.opacity??this.latestValues.opacity??1:this.preserveOpacity?this.latestValues.opacity:g.opacityExit:d.opacity=y===this?g.opacity!==void 0?g.opacity:"":g.opacityExit!==void 0?g.opacityExit:0;for(const j in Bl){if(g[j]===void 0)continue;const{correct:L,applyTo:F,isCSSVariable:I}=Bl[j],U=S==="none"?g[j]:L(g[j],y);if(F){const O=F.length;for(let B=0;B<O;B++)d[F[B]]=U}else I?this.options.visualElement.renderState.vars[j]=U:d[j]=U}this.options.layoutId&&(d.pointerEvents=y===this?qi(h?.pointerEvents)||"":"none")}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach(d=>d.currentAnimation?.stop()),this.root.nodes.forEach(xp),this.root.sharedNodes.clear()}}}function Xx(n){n.updateLayout()}function Zx(n){const r=n.resumeFrom?.snapshot||n.snapshot;if(n.isLead()&&n.layout&&r&&n.hasListeners("didUpdate")){const{layoutBox:i,measuredBox:a}=n.layout,{animationType:c}=n.options,f=r.source!==n.layout.source;c==="size"?Ot(g=>{const S=f?r.measuredBox[g]:r.layoutBox[g],_=et(S);S.min=i[g].min,S.max=S.min+_}):pm(c,r.layoutBox,i)&&Ot(g=>{const S=f?r.measuredBox[g]:r.layoutBox[g],_=et(i[g]);S.max=S.min+_,n.relativeTarget&&!n.currentAnimation&&(n.isProjectionDirty=!0,n.relativeTarget[g].max=n.relativeTarget[g].min+_)});const d=hr();ps(d,i,r.layoutBox);const h=hr();f?ps(h,n.applyTransform(a,!0),r.measuredBox):ps(h,i,r.layoutBox);const m=!am(d);let y=!1;if(!n.resumeFrom){const g=n.getClosestProjectingParent();if(g&&!g.resumeFrom){const{snapshot:S,layout:_}=g;if(S&&_){const E=Le();Zi(E,r.layoutBox,S.layoutBox);const j=Le();Zi(j,i,_.layoutBox),lm(E,j)||(y=!0),g.options.layoutRoot&&(n.relativeTarget=j,n.relativeTargetOrigin=E,n.relativeParent=g)}}}n.notifyListeners("didUpdate",{layout:i,snapshot:r,delta:h,layoutDelta:d,hasLayoutChanged:m,hasRelativeLayoutChanged:y})}else if(n.isLead()){const{onExitComplete:i}=n.options;i&&i()}n.options.transition=void 0}function Jx(n){n.parent&&(n.isProjecting()||(n.isProjectionDirty=n.parent.isProjectionDirty),n.isSharedProjectionDirty||(n.isSharedProjectionDirty=!!(n.isProjectionDirty||n.parent.isProjectionDirty||n.parent.isSharedProjectionDirty)),n.isTransformDirty||(n.isTransformDirty=n.parent.isTransformDirty))}function e1(n){n.isProjectionDirty=n.isSharedProjectionDirty=n.isTransformDirty=!1}function t1(n){n.clearSnapshot()}function xp(n){n.clearMeasurements()}function Sp(n){n.isLayoutDirty=!1}function n1(n){const{visualElement:r}=n.options;r&&r.getProps().onBeforeLayoutMeasure&&r.notify("BeforeLayoutMeasure"),n.resetTransform()}function _p(n){n.finishAnimation(),n.targetDelta=n.relativeTarget=n.target=void 0,n.isProjectionDirty=!0}function r1(n){n.resolveTargetDelta()}function s1(n){n.calcProjection()}function i1(n){n.resetSkewAndRotation()}function o1(n){n.removeLeadSnapshot()}function Tp(n,r,i){n.translate=be(r.translate,0,i),n.scale=be(r.scale,1,i),n.origin=r.origin,n.originPoint=r.originPoint}function kp(n,r,i,a){n.min=be(r.min,i.min,a),n.max=be(r.max,i.max,a)}function a1(n,r,i,a){kp(n.x,r.x,i.x,a),kp(n.y,r.y,i.y,a)}function l1(n){return n.animationValues&&n.animationValues.opacityExit!==void 0}const u1={duration:.45,ease:[.4,0,.1,1]},bp=n=>typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(n),Pp=bp("applewebkit/")&&!bp("chrome/")?Math.round:St;function Cp(n){n.min=Pp(n.min),n.max=Pp(n.max)}function c1(n){Cp(n.x),Cp(n.y)}function pm(n,r,i){return n==="position"||n==="preserve-aspect"&&!Fx(mp(r),mp(i),.2)}function d1(n){return n!==n.root&&n.scroll?.wasRoot}const f1=fm({attachResizeListener:(n,r)=>ws(n,"resize",r),measureScroll:()=>({x:document.documentElement.scrollLeft||document.body?.scrollLeft||0,y:document.documentElement.scrollTop||document.body?.scrollTop||0}),checkIsScrollRoot:()=>!0}),pl={current:void 0},hm=fm({measureScroll:n=>({x:n.scrollLeft,y:n.scrollTop}),defaultParent:()=>{if(!pl.current){const n=new f1({});n.mount(window),n.setOptions({layoutScroll:!0}),pl.current=n}return pl.current},resetTransform:(n,r)=>{n.style.transform=r!==void 0?r:"none"},checkIsScrollRoot:n=>window.getComputedStyle(n).position==="fixed"}),mm=X.createContext({transformPagePoint:n=>n,isStatic:!1,reducedMotion:"never"});function p1(n=!0){const r=X.useContext(Yl);if(r===null)return[!0,null];const{isPresent:i,onExitComplete:a,register:c}=r,f=X.useId();X.useEffect(()=>{if(n)return c(f)},[n]);const d=X.useCallback(()=>n&&a&&a(f),[f,a,n]);return!i&&a?[!1,d]:[!0]}const gm=X.createContext({strict:!1}),Ep={animation:["animate","variants","whileHover","whileTap","exit","whileInView","whileFocus","whileDrag"],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]};let jp=!1;function h1(){if(jp)return;const n={};for(const r in Ep)n[r]={isEnabled:i=>Ep[r].some(a=>!!i[a])};Hh(n),jp=!0}function ym(){return h1(),ix()}function m1(n){const r=ym();for(const i in n)r[i]={...r[i],...n[i]};Hh(r)}const g1=new Set(["animate","exit","variants","initial","style","values","variants","transition","transformTemplate","custom","inherit","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","globalTapTarget","propagate","ignoreStrict","viewport"]);function Ji(n){return n.startsWith("while")||n.startsWith("drag")&&n!=="draggable"||n.startsWith("layout")||n.startsWith("onTap")||n.startsWith("onPan")||n.startsWith("onLayout")||g1.has(n)}let vm=n=>!Ji(n);function y1(n){typeof n=="function"&&(vm=r=>r.startsWith("on")?!Ji(r):n(r))}try{y1(require("@emotion/is-prop-valid").default)}catch{}function v1(n,r,i){const a={};for(const c in n)c==="values"&&typeof n.values=="object"||(vm(c)||i===!0&&Ji(c)||!r&&!Ji(c)||n.draggable&&c.startsWith("onDrag"))&&(a[c]=n[c]);return a}const no=X.createContext({});function w1(n,r){if(to(n)){const{initial:i,animate:a}=n;return{initial:i===!1||vs(i)?i:void 0,animate:vs(a)?a:void 0}}return n.inherit!==!1?r:{}}function x1(n){const{initial:r,animate:i}=w1(n,X.useContext(no));return X.useMemo(()=>({initial:r,animate:i}),[Dp(r),Dp(i)])}function Dp(n){return Array.isArray(n)?n.join(" "):n}const xu=()=>({style:{},transform:{},transformOrigin:{},vars:{}});function wm(n,r,i){for(const a in r)!Qe(r[a])&&!Zh(a,i)&&(n[a]=r[a])}function S1({transformTemplate:n},r){return X.useMemo(()=>{const i=xu();return vu(i,r,n),Object.assign({},i.vars,i.style)},[r])}function _1(n,r){const i=n.style||{},a={};return wm(a,i,n),Object.assign(a,S1(n,r)),a}function T1(n,r){const i={},a=_1(n,r);return n.drag&&n.dragListener!==!1&&(i.draggable=!1,a.userSelect=a.WebkitUserSelect=a.WebkitTouchCallout="none",a.touchAction=n.drag===!0?"none":`pan-${n.drag==="x"?"y":"x"}`),n.tabIndex===void 0&&(n.onTap||n.onTapStart||n.whileTap)&&(i.tabIndex=0),i.style=a,i}const xm=()=>({...xu(),attrs:{}});function k1(n,r,i,a){const c=X.useMemo(()=>{const f=xm();return Jh(f,r,tm(a),n.transformTemplate,n.style),{...f.attrs,style:{...f.style}}},[r]);if(n.style){const f={};wm(f,n.style,n),c.style={...f,...c.style}}return c}const b1=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];function Su(n){return typeof n!="string"||n.includes("-")?!1:!!(b1.indexOf(n)>-1||/[A-Z]/u.test(n))}function P1(n,r,i,{latestValues:a},c,f=!1,d){const m=(d??Su(n)?k1:T1)(r,a,c,n),y=v1(r,typeof n=="string",f),g=n!==X.Fragment?{...y,...m,ref:i}:{},{children:S}=r,_=X.useMemo(()=>Qe(S)?S.get():S,[S]);return X.createElement(n,{...g,children:_})}function C1({scrapeMotionValuesFromProps:n,createRenderState:r},i,a,c){return{latestValues:E1(i,a,c,n),renderState:r()}}function E1(n,r,i,a){const c={},f=a(n,{});for(const _ in f)c[_]=qi(f[_]);let{initial:d,animate:h}=n;const m=to(n),y=qh(n);r&&y&&!m&&n.inherit!==!1&&(d===void 0&&(d=r.initial),h===void 0&&(h=r.animate));let g=i?i.initial===!1:!1;g=g||d===!1;const S=g?h:d;if(S&&typeof S!="boolean"&&!eo(S)){const _=Array.isArray(S)?S:[S];for(let E=0;E<_.length;E++){const j=cu(n,_[E]);if(j){const{transitionEnd:L,transition:F,...I}=j;for(const U in I){let O=I[U];if(Array.isArray(O)){const B=g?O.length-1:0;O=O[B]}O!==null&&(c[U]=O)}for(const U in L)c[U]=L[U]}}}return c}const Sm=n=>(r,i)=>{const a=X.useContext(no),c=X.useContext(Yl),f=()=>C1(n,r,a,c);return i?f():j0(f)},j1=Sm({scrapeMotionValuesFromProps:wu,createRenderState:xu}),D1=Sm({scrapeMotionValuesFromProps:nm,createRenderState:xm}),A1=Symbol.for("motionComponentSymbol");function R1(n,r,i){const a=X.useRef(i);X.useInsertionEffect(()=>{a.current=i});const c=X.useRef(null);return X.useCallback(f=>{f&&n.onMount?.(f),r&&(f?r.mount(f):r.unmount());const d=a.current;if(typeof d=="function")if(f){const h=d(f);typeof h=="function"&&(c.current=h)}else c.current?(c.current(),c.current=null):d(f);else d&&(d.current=f)},[r])}const _m=X.createContext({});function dr(n){return n&&typeof n=="object"&&Object.prototype.hasOwnProperty.call(n,"current")}function F1(n,r,i,a,c,f){const{visualElement:d}=X.useContext(no),h=X.useContext(gm),m=X.useContext(Yl),y=X.useContext(mm),g=y.reducedMotion,S=y.skipAnimations,_=X.useRef(null),E=X.useRef(!1);a=a||h.renderer,!_.current&&a&&(_.current=a(n,{visualState:r,parent:d,props:i,presenceContext:m,blockInitialAnimation:m?m.initial===!1:!1,reducedMotionConfig:g,skipAnimations:S,isSVG:f}),E.current&&_.current&&(_.current.manuallyAnimateOnMount=!0));const j=_.current,L=X.useContext(_m);j&&!j.projection&&c&&(j.type==="html"||j.type==="svg")&&N1(_.current,i,c,L);const F=X.useRef(!1);X.useInsertionEffect(()=>{j&&F.current&&j.update(i,m)});const I=i[Dh],U=X.useRef(!!I&&typeof window<"u"&&!window.MotionHandoffIsComplete?.(I)&&window.MotionHasOptimisedAnimation?.(I));return A0(()=>{E.current=!0,j&&(F.current=!0,window.MotionIsMounted=!0,j.updateFeatures(),j.scheduleRenderMicrotask(),U.current&&j.animationState&&j.animationState.animateChanges())}),X.useEffect(()=>{j&&(!U.current&&j.animationState&&j.animationState.animateChanges(),U.current&&(queueMicrotask(()=>{window.MotionHandoffMarkAsComplete?.(I)}),U.current=!1),j.enteringChildren=void 0)}),j}function N1(n,r,i,a){const{layoutId:c,layout:f,drag:d,dragConstraints:h,layoutScroll:m,layoutRoot:y,layoutCrossfade:g}=r;n.projection=new i(n.latestValues,r["data-framer-portal-id"]?void 0:Tm(n.parent)),n.projection.setOptions({layoutId:c,layout:f,alwaysMeasureLayout:!!d||h&&dr(h),visualElement:n,animationType:typeof f=="string"?f:"both",initialPromotionConfig:a,crossfade:g,layoutScroll:m,layoutRoot:y})}function Tm(n){if(n)return n.options.allowProjection!==!1?n.projection:Tm(n.parent)}function hl(n,{forwardMotionProps:r=!1,type:i}={},a,c){a&&m1(a);const f=i?i==="svg":Su(n),d=f?D1:j1;function h(y,g){let S;const _={...X.useContext(mm),...y,layoutId:L1(y)},{isStatic:E}=_,j=x1(y),L=d(y,E);if(!E&&typeof window<"u"){M1();const F=V1(_);S=F.MeasureLayout,j.visualElement=F1(n,L,_,c,F.ProjectionNode,f)}return v.jsxs(no.Provider,{value:j,children:[S&&j.visualElement?v.jsx(S,{visualElement:j.visualElement,..._}):null,P1(n,y,R1(L,j.visualElement,g),L,E,r,f)]})}h.displayName=`motion.${typeof n=="string"?n:`create(${n.displayName??n.name??""})`}`;const m=X.forwardRef(h);return m[A1]=n,m}function L1({layoutId:n}){const r=X.useContext(qp).id;return r&&n!==void 0?r+"-"+n:n}function M1(n,r){X.useContext(gm).strict}function V1(n){const r=ym(),{drag:i,layout:a}=r;if(!i&&!a)return{};const c={...i,...a};return{MeasureLayout:i?.isEnabled(n)||a?.isEnabled(n)?c.MeasureLayout:void 0,ProjectionNode:c.ProjectionNode}}function I1(n,r){if(typeof Proxy>"u")return hl;const i=new Map,a=(f,d)=>hl(f,d,n,r),c=(f,d)=>a(f,d);return new Proxy(c,{get:(f,d)=>d==="create"?a:(i.has(d)||i.set(d,hl(d,void 0,n,r)),i.get(d))})}const O1=(n,r)=>r.isSVG??Su(n)?new _x(r):new gx(r,{allowProjection:n!==X.Fragment});class U1 extends Sn{constructor(r){super(r),r.animationState||(r.animationState=Cx(r))}updateAnimationControlsSubscription(){const{animate:r}=this.node.getProps();eo(r)&&(this.unmountControls=r.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){const{animate:r}=this.node.getProps(),{animate:i}=this.node.prevProps||{};r!==i&&this.updateAnimationControlsSubscription()}unmount(){this.node.animationState.reset(),this.unmountControls?.()}}let z1=0;class B1 extends Sn{constructor(){super(...arguments),this.id=z1++}update(){if(!this.node.presenceContext)return;const{isPresent:r,onExitComplete:i}=this.node.presenceContext,{isPresent:a}=this.node.prevPresenceContext||{};if(!this.node.animationState||r===a)return;const c=this.node.animationState.setActive("exit",!r);i&&!r&&c.then(()=>{i(this.id)})}mount(){const{register:r,onExitComplete:i}=this.node.presenceContext||{};i&&i(this.id),r&&(this.unmount=r(this.id))}unmount(){}}const q1={animation:{Feature:U1},exit:{Feature:B1}};function Ts(n){return{point:{x:n.pageX,y:n.pageY}}}const W1=n=>r=>hu(r)&&n(r,Ts(r));function hs(n,r,i,a){return ws(n,r,W1(i),a)}const km=({current:n})=>n?n.ownerDocument.defaultView:null,Ap=(n,r)=>Math.abs(n-r);function H1(n,r){const i=Ap(n.x,r.x),a=Ap(n.y,r.y);return Math.sqrt(i**2+a**2)}const Rp=new Set(["auto","scroll"]);class bm{constructor(r,i,{transformPagePoint:a,contextWindow:c=window,dragSnapToOrigin:f=!1,distanceThreshold:d=3,element:h}={}){if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.scrollPositions=new Map,this.removeScrollListeners=null,this.onElementScroll=E=>{this.handleScroll(E.target)},this.onWindowScroll=()=>{this.handleScroll(window)},this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const E=gl(this.lastMoveEventInfo,this.history),j=this.startEvent!==null,L=H1(E.offset,{x:0,y:0})>=this.distanceThreshold;if(!j&&!L)return;const{point:F}=E,{timestamp:I}=qe;this.history.push({...F,timestamp:I});const{onStart:U,onMove:O}=this.handlers;j||(U&&U(this.lastMoveEvent,E),this.startEvent=this.lastMoveEvent),O&&O(this.lastMoveEvent,E)},this.handlePointerMove=(E,j)=>{this.lastMoveEvent=E,this.lastMoveEventInfo=ml(j,this.transformPagePoint),me.update(this.updatePoint,!0)},this.handlePointerUp=(E,j)=>{this.end();const{onEnd:L,onSessionEnd:F,resumeAnimation:I}=this.handlers;if((this.dragSnapToOrigin||!this.startEvent)&&I&&I(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const U=gl(E.type==="pointercancel"?this.lastMoveEventInfo:ml(j,this.transformPagePoint),this.history);this.startEvent&&L&&L(E,U),F&&F(E,U)},!hu(r))return;this.dragSnapToOrigin=f,this.handlers=i,this.transformPagePoint=a,this.distanceThreshold=d,this.contextWindow=c||window;const m=Ts(r),y=ml(m,this.transformPagePoint),{point:g}=y,{timestamp:S}=qe;this.history=[{...g,timestamp:S}];const{onSessionStart:_}=i;_&&_(r,gl(y,this.history)),this.removeListeners=xs(hs(this.contextWindow,"pointermove",this.handlePointerMove),hs(this.contextWindow,"pointerup",this.handlePointerUp),hs(this.contextWindow,"pointercancel",this.handlePointerUp)),h&&this.startScrollTracking(h)}startScrollTracking(r){let i=r.parentElement;for(;i;){const a=getComputedStyle(i);(Rp.has(a.overflowX)||Rp.has(a.overflowY))&&this.scrollPositions.set(i,{x:i.scrollLeft,y:i.scrollTop}),i=i.parentElement}this.scrollPositions.set(window,{x:window.scrollX,y:window.scrollY}),window.addEventListener("scroll",this.onElementScroll,{capture:!0}),window.addEventListener("scroll",this.onWindowScroll),this.removeScrollListeners=()=>{window.removeEventListener("scroll",this.onElementScroll,{capture:!0}),window.removeEventListener("scroll",this.onWindowScroll)}}handleScroll(r){const i=this.scrollPositions.get(r);if(!i)return;const a=r===window,c=a?{x:window.scrollX,y:window.scrollY}:{x:r.scrollLeft,y:r.scrollTop},f={x:c.x-i.x,y:c.y-i.y};f.x===0&&f.y===0||(a?this.lastMoveEventInfo&&(this.lastMoveEventInfo.point.x+=f.x,this.lastMoveEventInfo.point.y+=f.y):this.history.length>0&&(this.history[0].x-=f.x,this.history[0].y-=f.y),this.scrollPositions.set(r,c),me.update(this.updatePoint,!0))}updateHandlers(r){this.handlers=r}end(){this.removeListeners&&this.removeListeners(),this.removeScrollListeners&&this.removeScrollListeners(),this.scrollPositions.clear(),xn(this.updatePoint)}}function ml(n,r){return r?{point:r(n.point)}:n}function Fp(n,r){return{x:n.x-r.x,y:n.y-r.y}}function gl({point:n},r){return{point:n,delta:Fp(n,Pm(r)),offset:Fp(n,$1(r)),velocity:Y1(r,.1)}}function $1(n){return n[0]}function Pm(n){return n[n.length-1]}function Y1(n,r){if(n.length<2)return{x:0,y:0};let i=n.length-1,a=null;const c=Pm(n);for(;i>=0&&(a=n[i],!(c.timestamp-a.timestamp>Rt(r)));)i--;if(!a)return{x:0,y:0};a===n[0]&&n.length>2&&c.timestamp-a.timestamp>Rt(r)*2&&(a=n[1]);const f=xt(c.timestamp-a.timestamp);if(f===0)return{x:0,y:0};const d={x:(c.x-a.x)/f,y:(c.y-a.y)/f};return d.x===1/0&&(d.x=0),d.y===1/0&&(d.y=0),d}function G1(n,{min:r,max:i},a){return r!==void 0&&n<r?n=a?be(r,n,a.min):Math.max(n,r):i!==void 0&&n>i&&(n=a?be(i,n,a.max):Math.min(n,i)),n}function Np(n,r,i){return{min:r!==void 0?n.min+r:void 0,max:i!==void 0?n.max+i-(n.max-n.min):void 0}}function K1(n,{top:r,left:i,bottom:a,right:c}){return{x:Np(n.x,i,c),y:Np(n.y,r,a)}}function Lp(n,r){let i=r.min-n.min,a=r.max-n.max;return r.max-r.min<n.max-n.min&&([i,a]=[a,i]),{min:i,max:a}}function Q1(n,r){return{x:Lp(n.x,r.x),y:Lp(n.y,r.y)}}function X1(n,r){let i=.5;const a=et(n),c=et(r);return c>a?i=ms(r.min,r.max-a,n.min):a>c&&(i=ms(n.min,n.max-c,r.min)),zt(0,1,i)}function Z1(n,r){const i={};return r.min!==void 0&&(i.min=r.min-n.min),r.max!==void 0&&(i.max=r.max-n.min),i}const ql=.35;function J1(n=ql){return n===!1?n=0:n===!0&&(n=ql),{x:Mp(n,"left","right"),y:Mp(n,"top","bottom")}}function Mp(n,r,i){return{min:Vp(n,r),max:Vp(n,i)}}function Vp(n,r){return typeof n=="number"?n:n[r]||0}const eS=new WeakMap;class tS{constructor(r){this.openDragLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=Le(),this.latestPointerEvent=null,this.latestPanInfo=null,this.visualElement=r}start(r,{snapToCursor:i=!1,distanceThreshold:a}={}){const{presenceContext:c}=this.visualElement;if(c&&c.isPresent===!1)return;const f=S=>{i&&this.snapToCursor(Ts(S).point),this.stopAnimation()},d=(S,_)=>{const{drag:E,dragPropagation:j,onDragStart:L}=this.getProps();if(E&&!j&&(this.openDragLock&&this.openDragLock(),this.openDragLock=Lw(E),!this.openDragLock))return;this.latestPointerEvent=S,this.latestPanInfo=_,this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),Ot(I=>{let U=this.getAxisMotionValue(I).get()||0;if(Ut.test(U)){const{projection:O}=this.visualElement;if(O&&O.layout){const B=O.layout.layoutBox[I];B&&(U=et(B)*(parseFloat(U)/100))}}this.originPoint[I]=U}),L&&me.update(()=>L(S,_),!1,!0),Ll(this.visualElement,"transform");const{animationState:F}=this.visualElement;F&&F.setActive("whileDrag",!0)},h=(S,_)=>{this.latestPointerEvent=S,this.latestPanInfo=_;const{dragPropagation:E,dragDirectionLock:j,onDirectionLock:L,onDrag:F}=this.getProps();if(!E&&!this.openDragLock)return;const{offset:I}=_;if(j&&this.currentDirection===null){this.currentDirection=rS(I),this.currentDirection!==null&&L&&L(this.currentDirection);return}this.updateAxis("x",_.point,I),this.updateAxis("y",_.point,I),this.visualElement.render(),F&&me.update(()=>F(S,_),!1,!0)},m=(S,_)=>{this.latestPointerEvent=S,this.latestPanInfo=_,this.stop(S,_),this.latestPointerEvent=null,this.latestPanInfo=null},y=()=>{const{dragSnapToOrigin:S}=this.getProps();(S||this.constraints)&&this.startAnimation({x:0,y:0})},{dragSnapToOrigin:g}=this.getProps();this.panSession=new bm(r,{onSessionStart:f,onStart:d,onMove:h,onSessionEnd:m,resumeAnimation:y},{transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:g,distanceThreshold:a,contextWindow:km(this.visualElement),element:this.visualElement.current})}stop(r,i){const a=r||this.latestPointerEvent,c=i||this.latestPanInfo,f=this.isDragging;if(this.cancel(),!f||!c||!a)return;const{velocity:d}=c;this.startAnimation(d);const{onDragEnd:h}=this.getProps();h&&me.postRender(()=>h(a,c))}cancel(){this.isDragging=!1;const{projection:r,animationState:i}=this.visualElement;r&&(r.isAnimationBlocked=!1),this.endPanSession();const{dragPropagation:a}=this.getProps();!a&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),i&&i.setActive("whileDrag",!1)}endPanSession(){this.panSession&&this.panSession.end(),this.panSession=void 0}updateAxis(r,i,a){const{drag:c}=this.getProps();if(!a||!Vi(r,c,this.currentDirection))return;const f=this.getAxisMotionValue(r);let d=this.originPoint[r]+a[r];this.constraints&&this.constraints[r]&&(d=G1(d,this.constraints[r],this.elastic[r])),f.set(d)}resolveConstraints(){const{dragConstraints:r,dragElastic:i}=this.getProps(),a=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):this.visualElement.projection?.layout,c=this.constraints;r&&dr(r)?this.constraints||(this.constraints=this.resolveRefConstraints()):r&&a?this.constraints=K1(a.layoutBox,r):this.constraints=!1,this.elastic=J1(i),c!==this.constraints&&!dr(r)&&a&&this.constraints&&!this.hasMutatedConstraints&&Ot(f=>{this.constraints!==!1&&this.getAxisMotionValue(f)&&(this.constraints[f]=Z1(a.layoutBox[f],this.constraints[f]))})}resolveRefConstraints(){const{dragConstraints:r,onMeasureDragConstraints:i}=this.getProps();if(!r||!dr(r))return!1;const a=r.current,{projection:c}=this.visualElement;if(!c||!c.layout)return!1;const f=cx(a,c.root,this.visualElement.getTransformPagePoint());let d=Q1(c.layout.layoutBox,f);if(i){const h=i(ax(d));this.hasMutatedConstraints=!!h,h&&(d=Yh(h))}return d}startAnimation(r){const{drag:i,dragMomentum:a,dragElastic:c,dragTransition:f,dragSnapToOrigin:d,onDragTransitionEnd:h}=this.getProps(),m=this.constraints||{},y=Ot(g=>{if(!Vi(g,i,this.currentDirection))return;let S=m&&m[g]||{};d&&(S={min:0,max:0});const _=c?200:1e6,E=c?40:1e7,j={type:"inertia",velocity:a?r[g]:0,bounceStiffness:_,bounceDamping:E,timeConstant:750,restDelta:1,restSpeed:10,...f,...S};return this.startAxisValueAnimation(g,j)});return Promise.all(y).then(h)}startAxisValueAnimation(r,i){const a=this.getAxisMotionValue(r);return Ll(this.visualElement,r),a.start(uu(r,a,0,i,this.visualElement,!1))}stopAnimation(){Ot(r=>this.getAxisMotionValue(r).stop())}getAxisMotionValue(r){const i=`_drag${r.toUpperCase()}`,a=this.visualElement.getProps(),c=a[i];return c||this.visualElement.getValue(r,(a.initial?a.initial[r]:void 0)||0)}snapToCursor(r){Ot(i=>{const{drag:a}=this.getProps();if(!Vi(i,a,this.currentDirection))return;const{projection:c}=this.visualElement,f=this.getAxisMotionValue(i);if(c&&c.layout){const{min:d,max:h}=c.layout.layoutBox[i],m=f.get()||0;f.set(r[i]-be(d,h,.5)+m)}})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;const{drag:r,dragConstraints:i}=this.getProps(),{projection:a}=this.visualElement;if(!dr(i)||!a||!this.constraints)return;this.stopAnimation();const c={x:0,y:0};Ot(d=>{const h=this.getAxisMotionValue(d);if(h&&this.constraints!==!1){const m=h.get();c[d]=X1({min:m,max:m},this.constraints[d])}});const{transformTemplate:f}=this.visualElement.getProps();this.visualElement.current.style.transform=f?f({},""):"none",a.root&&a.root.updateScroll(),a.updateLayout(),this.constraints=!1,this.resolveConstraints(),Ot(d=>{if(!Vi(d,r,null))return;const h=this.getAxisMotionValue(d),{min:m,max:y}=this.constraints[d];h.set(be(m,y,c[d]))}),this.visualElement.render()}addListeners(){if(!this.visualElement.current)return;eS.set(this.visualElement,this);const r=this.visualElement.current,i=hs(r,"pointerdown",y=>{const{drag:g,dragListener:S=!0}=this.getProps(),_=y.target,E=_!==r&&zw(_);g&&S&&!E&&this.start(y)});let a;const c=()=>{const{dragConstraints:y}=this.getProps();dr(y)&&y.current&&(this.constraints=this.resolveRefConstraints(),a||(a=nS(r,y.current,()=>this.scalePositionWithinConstraints())))},{projection:f}=this.visualElement,d=f.addEventListener("measure",c);f&&!f.layout&&(f.root&&f.root.updateScroll(),f.updateLayout()),me.read(c);const h=ws(window,"resize",()=>this.scalePositionWithinConstraints()),m=f.addEventListener("didUpdate",(({delta:y,hasLayoutChanged:g})=>{this.isDragging&&g&&(Ot(S=>{const _=this.getAxisMotionValue(S);_&&(this.originPoint[S]+=y[S].translate,_.set(_.get()+y[S].translate))}),this.visualElement.render())}));return()=>{h(),i(),d(),m&&m(),a&&a()}}getProps(){const r=this.visualElement.getProps(),{drag:i=!1,dragDirectionLock:a=!1,dragPropagation:c=!1,dragConstraints:f=!1,dragElastic:d=ql,dragMomentum:h=!0}=r;return{...r,drag:i,dragDirectionLock:a,dragPropagation:c,dragConstraints:f,dragElastic:d,dragMomentum:h}}}function Ip(n){let r=!0;return()=>{if(r){r=!1;return}n()}}function nS(n,r,i){const a=Yf(n,Ip(i)),c=Yf(r,Ip(i));return()=>{a(),c()}}function Vi(n,r,i){return(r===!0||r===n)&&(i===null||i===n)}function rS(n,r=10){let i=null;return Math.abs(n.y)>r?i="y":Math.abs(n.x)>r&&(i="x"),i}class sS extends Sn{constructor(r){super(r),this.removeGroupControls=St,this.removeListeners=St,this.controls=new tS(r)}mount(){const{dragControls:r}=this.node.getProps();r&&(this.removeGroupControls=r.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||St}update(){const{dragControls:r}=this.node.getProps(),{dragControls:i}=this.node.prevProps||{};r!==i&&(this.removeGroupControls(),r&&(this.removeGroupControls=r.subscribe(this.controls)))}unmount(){this.removeGroupControls(),this.removeListeners(),this.controls.isDragging||this.controls.endPanSession()}}const yl=n=>(r,i)=>{n&&me.update(()=>n(r,i),!1,!0)};class iS extends Sn{constructor(){super(...arguments),this.removePointerDownListener=St}onPointerDown(r){this.session=new bm(r,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:km(this.node)})}createPanHandlers(){const{onPanSessionStart:r,onPanStart:i,onPan:a,onPanEnd:c}=this.node.getProps();return{onSessionStart:yl(r),onStart:yl(i),onMove:yl(a),onEnd:(f,d)=>{delete this.session,c&&me.postRender(()=>c(f,d))}}}mount(){this.removePointerDownListener=hs(this.node.current,"pointerdown",r=>this.onPointerDown(r))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session&&this.session.end()}}let vl=!1;class oS extends X.Component{componentDidMount(){const{visualElement:r,layoutGroup:i,switchLayoutGroup:a,layoutId:c}=this.props,{projection:f}=r;f&&(i.group&&i.group.add(f),a&&a.register&&c&&a.register(f),vl&&f.root.didUpdate(),f.addEventListener("animationComplete",()=>{this.safeToRemove()}),f.setOptions({...f.options,layoutDependency:this.props.layoutDependency,onExitComplete:()=>this.safeToRemove()})),Wi.hasEverUpdated=!0}getSnapshotBeforeUpdate(r){const{layoutDependency:i,visualElement:a,drag:c,isPresent:f}=this.props,{projection:d}=a;return d&&(d.isPresent=f,r.layoutDependency!==i&&d.setOptions({...d.options,layoutDependency:i}),vl=!0,c||r.layoutDependency!==i||i===void 0||r.isPresent!==f?d.willUpdate():this.safeToRemove(),r.isPresent!==f&&(f?d.promote():d.relegate()||me.postRender(()=>{const h=d.getStack();(!h||!h.members.length)&&this.safeToRemove()}))),null}componentDidUpdate(){const{projection:r}=this.props.visualElement;r&&(r.root.didUpdate(),pu.postRender(()=>{!r.currentAnimation&&r.isLead()&&this.safeToRemove()}))}componentWillUnmount(){const{visualElement:r,layoutGroup:i,switchLayoutGroup:a}=this.props,{projection:c}=r;vl=!0,c&&(c.scheduleCheckAfterUnmount(),i&&i.group&&i.group.remove(c),a&&a.deregister&&a.deregister(c))}safeToRemove(){const{safeToRemove:r}=this.props;r&&r()}render(){return null}}function Cm(n){const[r,i]=p1(),a=X.useContext(qp);return v.jsx(oS,{...n,layoutGroup:a,switchLayoutGroup:X.useContext(_m),isPresent:r,safeToRemove:i})}const aS={pan:{Feature:iS},drag:{Feature:sS,ProjectionNode:hm,MeasureLayout:Cm}};function Op(n,r,i){const{props:a}=n;n.animationState&&a.whileHover&&n.animationState.setActive("whileHover",i==="Start");const c="onHover"+i,f=a[c];f&&me.postRender(()=>f(r,Ts(r)))}class lS extends Sn{mount(){const{current:r}=this.node;r&&(this.unmount=Vw(r,(i,a)=>(Op(this.node,a,"Start"),c=>Op(this.node,c,"End"))))}unmount(){}}class uS extends Sn{constructor(){super(...arguments),this.isActive=!1}onFocus(){let r=!1;try{r=this.node.current.matches(":focus-visible")}catch{r=!0}!r||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)}onBlur(){!this.isActive||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)}mount(){this.unmount=xs(ws(this.node.current,"focus",()=>this.onFocus()),ws(this.node.current,"blur",()=>this.onBlur()))}unmount(){}}function Up(n,r,i){const{props:a}=n;if(n.current instanceof HTMLButtonElement&&n.current.disabled)return;n.animationState&&a.whileTap&&n.animationState.setActive("whileTap",i==="Start");const c="onTap"+(i==="End"?"":i),f=a[c];f&&me.postRender(()=>f(r,Ts(r)))}class cS extends Sn{mount(){const{current:r}=this.node;if(!r)return;const{globalTapTarget:i,propagate:a}=this.node.props;this.unmount=qw(r,(c,f)=>(Up(this.node,f,"Start"),(d,{success:h})=>Up(this.node,d,h?"End":"Cancel")),{useGlobalTarget:i,stopPropagation:a?.tap===!1})}unmount(){}}const Wl=new WeakMap,wl=new WeakMap,dS=n=>{const r=Wl.get(n.target);r&&r(n)},fS=n=>{n.forEach(dS)};function pS({root:n,...r}){const i=n||document;wl.has(i)||wl.set(i,{});const a=wl.get(i),c=JSON.stringify(r);return a[c]||(a[c]=new IntersectionObserver(fS,{root:n,...r})),a[c]}function hS(n,r,i){const a=pS(r);return Wl.set(n,i),a.observe(n),()=>{Wl.delete(n),a.unobserve(n)}}const mS={some:0,all:1};class gS extends Sn{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){this.unmount();const{viewport:r={}}=this.node.getProps(),{root:i,margin:a,amount:c="some",once:f}=r,d={root:i?i.current:void 0,rootMargin:a,threshold:typeof c=="number"?c:mS[c]},h=m=>{const{isIntersecting:y}=m;if(this.isInView===y||(this.isInView=y,f&&!y&&this.hasEnteredView))return;y&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",y);const{onViewportEnter:g,onViewportLeave:S}=this.node.getProps(),_=y?g:S;_&&_(m)};return hS(this.node.current,d,h)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>"u")return;const{props:r,prevProps:i}=this.node;["amount","margin","root"].some(yS(r,i))&&this.startObserver()}unmount(){}}function yS({viewport:n={}},{viewport:r={}}={}){return i=>n[i]!==r[i]}const vS={inView:{Feature:gS},tap:{Feature:cS},focus:{Feature:uS},hover:{Feature:lS}},wS={layout:{ProjectionNode:hm,MeasureLayout:Cm}},xS={...q1,...vS,...aS,...wS},Me=I1(xS,O1);function SS({example:n,darkMode:r}){return v.jsx(Me.div,{initial:{scale:.9,opacity:0},animate:{scale:1,opacity:1},transition:{duration:.5},className:`mb-8 p-6 rounded-2xl ${r?"bg-gradient-to-r from-yellow-900 to-orange-900":"bg-gradient-to-r from-yellow-300 to-orange-300"} shadow-xl`,children:v.jsxs("div",{className:"flex items-start gap-4",children:[v.jsx("div",{className:`p-3 rounded-full ${r?"bg-yellow-800":"bg-yellow-400"}`,children:v.jsx(Sl,{className:r?"text-yellow-300":"text-yellow-800",size:32})}),v.jsxs("div",{className:"flex-1",children:[v.jsx("h3",{className:`text-2xl mb-2 ${r?"text-white":"text-gray-900"}`,children:"🌍 Real World Example"}),v.jsx("p",{className:`text-lg ${r?"text-yellow-100":"text-gray-800"}`,children:n})]})]})})}function _S({tip:n,darkMode:r}){return v.jsxs("div",{className:`mb-8 p-6 rounded-2xl ${r?"bg-gradient-to-r from-blue-900 to-purple-900 border border-blue-700":"bg-gradient-to-r from-blue-100 to-purple-100 border border-blue-300"} shadow-lg`,children:[v.jsxs("div",{className:"flex items-center gap-3 mb-2",children:[v.jsx(c0,{className:r?"text-purple-300":"text-purple-600",size:24}),v.jsx("h3",{className:`text-xl ${r?"text-white":"text-gray-900"}`,children:"Quick Tip!"})]}),v.jsx("p",{className:`text-lg ${r?"text-purple-200":"text-purple-900"}`,children:n})]})}function TS({steps:n,darkMode:r,title:i}){return v.jsxs("div",{className:`mb-8 p-6 rounded-2xl ${r?"bg-gray-800":"bg-white"} shadow-lg`,children:[i&&v.jsx("h3",{className:`text-2xl mb-6 ${r?"text-white":"text-gray-900"}`,children:i}),v.jsx("div",{className:"space-y-6",children:n.map((a,c)=>v.jsxs(Me.div,{initial:{opacity:0,x:-20},animate:{opacity:1,x:0},transition:{delay:c*.15},className:"relative",children:[c<n.length-1&&v.jsx("div",{className:`absolute left-5 top-12 w-0.5 h-full ${r?"bg-green-700":"bg-green-300"}`}),v.jsxs("div",{className:"flex gap-4",children:[v.jsx("div",{className:"flex-shrink-0",children:v.jsx("div",{className:`w-10 h-10 rounded-full flex items-center justify-center ${r?"bg-green-600 text-white":"bg-green-500 text-white"} shadow-lg font-bold relative z-10`,children:c+1})}),v.jsxs("div",{className:"flex-1",children:[v.jsx("h4",{className:`text-xl mb-2 font-semibold ${r?"text-white":"text-gray-900"}`,children:a.title}),v.jsx("p",{className:`mb-3 leading-relaxed ${r?"text-gray-300":"text-gray-700"}`,children:a.description}),a.code&&v.jsx("div",{className:`p-4 rounded-lg overflow-x-auto ${r?"bg-gray-900":"bg-gray-50"} border ${r?"border-gray-700":"border-gray-200"}`,children:v.jsx("pre",{className:`text-sm ${r?"text-gray-200":"text-gray-800"}`,children:v.jsx("code",{children:a.code})})}),a.note&&v.jsx("div",{className:`mt-3 p-3 rounded-lg ${r?"bg-blue-900/30 border border-blue-700":"bg-blue-50 border border-blue-200"}`,children:v.jsxs("p",{className:`flex items-start gap-2 text-sm ${r?"text-blue-300":"text-blue-700"}`,children:[v.jsx("span",{className:"text-lg",children:"💡"}),v.jsx("span",{children:a.note})]})})]})]})]},c))}),v.jsx(Me.div,{initial:{opacity:0,scale:.9},animate:{opacity:1,scale:1},transition:{delay:n.length*.15+.3},className:`mt-6 p-4 rounded-xl text-center ${r?"bg-green-900/30 border border-green-700":"bg-green-50 border border-green-300"}`,children:v.jsxs("div",{className:"flex items-center justify-center gap-2",children:[v.jsx(xl,{className:`w-6 h-6 ${r?"text-green-400":"text-green-600"}`}),v.jsxs("span",{className:`font-semibold ${r?"text-green-300":"text-green-700"}`,children:["Complete all ",n.length," steps to master this section! 🎯"]})]})})]})}function kS({title:n,description:r,inputExample:i,outputExample:a,codeExample:c,visualDescription:f,darkMode:d}){const[h,m]=X.useState(!1);return v.jsxs(Me.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},className:`mb-8 p-6 rounded-2xl ${d?"bg-gradient-to-br from-purple-900 to-blue-900":"bg-gradient-to-br from-purple-100 to-blue-100"} shadow-lg border-2 ${d?"border-purple-700":"border-purple-300"}`,children:[v.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[v.jsx(o0,{className:`w-8 h-8 ${d?"text-purple-400":"text-purple-600"}`}),v.jsxs("h3",{className:`text-2xl font-bold ${d?"text-white":"text-gray-900"}`,children:["🎬 Live Demonstration: ",n]})]}),v.jsx("p",{className:`mb-6 text-lg leading-relaxed ${d?"text-gray-200":"text-gray-800"}`,children:r}),f&&v.jsxs("div",{className:`mb-6 p-5 rounded-xl ${d?"bg-black/30":"bg-white/70"}`,children:[v.jsxs("div",{className:"flex items-center gap-2 mb-3",children:[v.jsx(Jy,{className:`w-5 h-5 ${d?"text-yellow-400":"text-yellow-600"}`}),v.jsx("h4",{className:`text-lg font-semibold ${d?"text-yellow-300":"text-yellow-700"}`,children:"How it Works:"})]}),v.jsx("p",{className:`leading-relaxed ${d?"text-gray-200":"text-gray-700"}`,children:f})]}),(i||a)&&v.jsxs("div",{className:"grid md:grid-cols-2 gap-4 mb-6",children:[i&&v.jsxs("div",{className:`p-4 rounded-xl ${d?"bg-blue-900/40":"bg-blue-50"} border-2 ${d?"border-blue-700":"border-blue-300"}`,children:[v.jsx("h4",{className:`text-sm font-bold mb-2 uppercase ${d?"text-blue-300":"text-blue-700"}`,children:"📥 Input"}),v.jsx("pre",{className:`text-sm overflow-x-auto ${d?"text-gray-200":"text-gray-800"}`,children:v.jsx("code",{children:i})})]}),a&&v.jsxs("div",{className:`p-4 rounded-xl ${d?"bg-green-900/40":"bg-green-50"} border-2 ${d?"border-green-700":"border-green-300"}`,children:[v.jsx("h4",{className:`text-sm font-bold mb-2 uppercase ${d?"text-green-300":"text-green-700"}`,children:"📤 Output"}),v.jsx("pre",{className:`text-sm overflow-x-auto ${d?"text-gray-200":"text-gray-800"}`,children:v.jsx("code",{children:a})})]})]}),c&&v.jsxs("div",{children:[v.jsxs("button",{onClick:()=>m(!h),className:`flex items-center gap-2 px-4 py-2 rounded-lg mb-3 ${d?"bg-purple-700 hover:bg-purple-600":"bg-purple-500 hover:bg-purple-600"} text-white transition-colors`,children:[v.jsx(Qt,{className:"w-5 h-5"}),v.jsxs("span",{children:[h?"Hide":"Show"," Code"]})]}),h&&v.jsx(Me.div,{initial:{opacity:0,height:0},animate:{opacity:1,height:"auto"},exit:{opacity:0,height:0},className:`p-4 rounded-xl ${d?"bg-gray-900":"bg-white"} border-2 ${d?"border-gray-700":"border-gray-300"} overflow-x-auto`,children:v.jsx("pre",{className:`text-sm ${d?"text-gray-200":"text-gray-800"}`,children:v.jsx("code",{children:c})})})]})]})}function bS({title:n,steps:r,darkMode:i,direction:a="horizontal",description:c}){const f=a==="horizontal";return v.jsxs("div",{className:`mb-8 p-6 rounded-2xl ${i?"bg-gradient-to-br from-indigo-900 to-purple-900":"bg-gradient-to-br from-indigo-50 to-purple-50"} shadow-lg border-2 ${i?"border-indigo-700":"border-indigo-200"}`,children:[v.jsxs("h3",{className:`text-2xl mb-2 font-bold ${i?"text-white":"text-gray-900"}`,children:["🔄 ",n]}),c&&v.jsx("p",{className:`mb-6 text-lg ${i?"text-gray-200":"text-gray-700"}`,children:c}),v.jsx("div",{className:`flex ${f?"flex-row overflow-x-auto pb-4":"flex-col"} gap-4 items-center`,children:r.map((d,h)=>v.jsxs(Me.div,{initial:{opacity:0,scale:.8},animate:{opacity:1,scale:1},transition:{delay:h*.2},className:"flex items-center gap-4",children:[v.jsx("div",{className:`
              ${f?"min-w-[240px]":"w-full"}
              p-5 rounded-xl border-2 shadow-lg
              ${i?"bg-gray-800 border-gray-600":"bg-white border-gray-200"}
              hover:scale-105 transition-transform duration-300
            `,children:v.jsxs("div",{className:"text-center",children:[v.jsx("div",{className:"text-5xl mb-3",children:d.icon}),v.jsx("h4",{className:`text-lg font-bold mb-2 ${i?"text-white":"text-gray-900"}`,children:d.title}),v.jsx("p",{className:`text-sm ${i?"text-gray-300":"text-gray-600"}`,children:d.description}),v.jsxs("div",{className:`inline-block mt-3 px-3 py-1 rounded-full text-sm font-bold ${d.color?`bg-${d.color}-500 text-white`:i?"bg-blue-600 text-white":"bg-blue-500 text-white"}`,children:["Step ",h+1]})]})}),h<r.length-1&&v.jsx("div",{className:`flex items-center justify-center ${f?"":"my-2"}`,children:f?v.jsx(Uy,{className:`w-8 h-8 ${i?"text-yellow-400":"text-yellow-600"} animate-pulse`}):v.jsx(Iy,{className:`w-8 h-8 ${i?"text-yellow-400":"text-yellow-600"} animate-pulse`})})]},h))}),v.jsx(Me.div,{initial:{opacity:0},animate:{opacity:1},transition:{delay:r.length*.2+.3},className:`mt-6 p-4 rounded-xl ${i?"bg-black/30 border border-yellow-700":"bg-white/70 border border-yellow-300"}`,children:v.jsxs("p",{className:`text-center font-semibold ${i?"text-yellow-300":"text-yellow-700"}`,children:["✨ Follow these ",r.length," steps in order for best results!"]})})]})}const PS={star:$l,zap:cs,target:m0,rocket:Hi};function CS({concepts:n,darkMode:r,title:i="Key Concepts"}){return v.jsxs("div",{className:`mb-8 p-6 rounded-2xl ${r?"bg-gradient-to-br from-orange-900 to-red-900":"bg-gradient-to-br from-orange-50 to-red-50"} shadow-lg border-2 ${r?"border-orange-700":"border-orange-200"}`,children:[v.jsxs("h3",{className:`text-2xl mb-6 font-bold ${r?"text-white":"text-gray-900"}`,children:["🔑 ",i]}),v.jsx("div",{className:"grid md:grid-cols-2 gap-4",children:n.map((a,c)=>{const f=a.icon?PS[a.icon]:$l;return v.jsx(Me.div,{initial:{opacity:0,x:-20},animate:{opacity:1,x:0},transition:{delay:c*.1},className:`p-5 rounded-xl ${r?"bg-gray-800":"bg-white"} shadow-md hover:shadow-xl transition-shadow`,children:v.jsxs("div",{className:"flex items-start gap-4",children:[v.jsx("div",{className:`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center ${r?"bg-gradient-to-br from-orange-500 to-red-500":"bg-gradient-to-br from-orange-400 to-red-400"} shadow-lg`,children:v.jsx(f,{className:"w-6 h-6 text-white"})}),v.jsxs("div",{className:"flex-1",children:[v.jsx("h4",{className:`text-lg font-bold mb-2 ${r?"text-orange-300":"text-orange-700"}`,children:a.title}),v.jsx("p",{className:`mb-3 text-sm leading-relaxed ${r?"text-gray-300":"text-gray-700"}`,children:a.description}),a.example&&v.jsx("div",{className:`p-3 rounded-lg text-sm ${r?"bg-gray-900 border border-gray-700":"bg-gray-50 border border-gray-200"}`,children:v.jsxs("p",{className:`font-mono ${r?"text-green-400":"text-green-700"}`,children:["💡 ",a.example]})})]})]})},c)})}),v.jsx(Me.div,{initial:{opacity:0},animate:{opacity:1},transition:{delay:n.length*.1+.3},className:`mt-6 p-4 rounded-xl text-center ${r?"bg-black/30 border border-orange-700":"bg-white/70 border border-orange-300"}`,children:v.jsxs("p",{className:`font-semibold ${r?"text-orange-300":"text-orange-700"}`,children:["⭐ Master these ",n.length," concepts to level up your Django skills!"]})})]})}function ES({title:n,questions:r,darkMode:i}){const[a,c]=X.useState(0),[f,d]=X.useState(null),[h,m]=X.useState(!1),[y,g]=X.useState(0),[S,_]=X.useState(!1),E=I=>{f===null&&(d(I),r[a].options[I].isCorrect&&g(y+1))},j=()=>{a<r.length-1?(c(a+1),d(null),m(!1)):_(!0)},L=()=>{c(0),d(null),m(!1),g(0),_(!1)};if(S){const I=Math.round(y/r.length*100);return v.jsxs(Me.div,{initial:{opacity:0,scale:.9},animate:{opacity:1,scale:1},className:`mb-8 p-8 rounded-2xl text-center ${i?"bg-gradient-to-br from-purple-900 to-pink-900":"bg-gradient-to-br from-purple-200 to-pink-200"} shadow-xl`,children:[v.jsx(y0,{className:`w-24 h-24 mx-auto mb-4 ${I>=80?"text-yellow-400":I>=60?"text-gray-400":"text-orange-400"}`}),v.jsx("h3",{className:`text-3xl font-bold mb-4 ${i?"text-white":"text-gray-900"}`,children:"Quiz Complete! 🎉"}),v.jsxs("div",{className:`text-6xl font-bold mb-4 ${I>=80?"text-green-400":I>=60?"text-yellow-400":"text-orange-400"}`,children:[I,"%"]}),v.jsxs("p",{className:`text-xl mb-6 ${i?"text-gray-200":"text-gray-700"}`,children:["You got ",y," out of ",r.length," correct!"]}),v.jsx("div",{className:`mb-6 p-4 rounded-xl ${i?"bg-black/30":"bg-white/50"}`,children:v.jsx("p",{className:`text-lg ${i?"text-white":"text-gray-800"}`,children:I>=80?"🌟 Excellent! You're a Django superstar!":I>=60?"👍 Good job! Keep practicing to master this!":"💪 Don't give up! Review the material and try again!"})}),v.jsx("button",{onClick:L,className:`px-8 py-3 rounded-xl font-bold text-white ${i?"bg-blue-600 hover:bg-blue-500":"bg-blue-500 hover:bg-blue-600"} transition-colors shadow-lg`,children:"Try Again 🔄"})]})}const F=r[a];return v.jsxs("div",{className:`mb-8 p-6 rounded-2xl ${i?"bg-gray-800":"bg-white"} shadow-lg`,children:[v.jsxs("div",{className:"flex items-center justify-between mb-6",children:[v.jsxs("h3",{className:`text-2xl font-bold ${i?"text-white":"text-gray-900"}`,children:["🎮 ",n]}),v.jsxs("div",{className:`text-sm font-semibold px-4 py-2 rounded-full ${i?"bg-blue-900 text-blue-300":"bg-blue-100 text-blue-700"}`,children:["Question ",a+1," / ",r.length]})]}),v.jsx("div",{className:`h-2 rounded-full mb-6 overflow-hidden ${i?"bg-gray-700":"bg-gray-200"}`,children:v.jsx(Me.div,{initial:{width:0},animate:{width:`${(a+1)/r.length*100}%`},className:"h-full bg-gradient-to-r from-blue-500 to-purple-500"})}),v.jsx("div",{className:`p-5 rounded-xl mb-6 ${i?"bg-gray-700":"bg-gray-50"}`,children:v.jsx("p",{className:`text-xl font-semibold ${i?"text-white":"text-gray-900"}`,children:F.question})}),v.jsx("div",{className:"space-y-3 mb-6",children:F.options.map((I,U)=>{const O=f===U,B=I.isCorrect,H=f!==null;return v.jsxs(Me.button,{onClick:()=>E(U),disabled:f!==null,whileHover:{scale:f===null?1.02:1},whileTap:{scale:.98},className:`w-full p-4 rounded-xl text-left flex items-center gap-3 border-2 transition-all ${H?O?B?"bg-green-100 dark:bg-green-900/30 border-green-500":"bg-red-100 dark:bg-red-900/30 border-red-500":B?"bg-green-100 dark:bg-green-900/30 border-green-500":i?"bg-gray-700 border-gray-600":"bg-gray-50 border-gray-200":i?"bg-gray-700 border-gray-600 hover:border-blue-500":"bg-gray-50 border-gray-200 hover:border-blue-400"} ${f!==null?"cursor-not-allowed":"cursor-pointer"}`,children:[v.jsx("div",{className:`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${H?O?B?"bg-green-500 text-white":"bg-red-500 text-white":B?"bg-green-500 text-white":i?"bg-gray-600 text-gray-300":"bg-gray-200 text-gray-600":i?"bg-gray-600 text-gray-300":"bg-gray-200 text-gray-600"}`,children:H?O?B?v.jsx(xl,{className:"w-5 h-5"}):v.jsx($y,{className:"w-5 h-5"}):B?v.jsx(xl,{className:"w-5 h-5"}):String.fromCharCode(65+U):String.fromCharCode(65+U)}),v.jsx("span",{className:`flex-1 font-medium ${i?"text-gray-200":"text-gray-800"}`,children:I.text})]},U)})}),f!==null&&F.options[f].explanation&&v.jsx(Me.div,{initial:{opacity:0,y:-10},animate:{opacity:1,y:0},className:`mb-6 p-4 rounded-xl ${F.options[f].isCorrect?i?"bg-green-900/30 border border-green-700":"bg-green-50 border border-green-300":i?"bg-yellow-900/30 border border-yellow-700":"bg-yellow-50 border border-yellow-300"}`,children:v.jsxs("p",{className:`${F.options[f].isCorrect?i?"text-green-300":"text-green-700":i?"text-yellow-300":"text-yellow-700"}`,children:[v.jsx("strong",{children:"💡 Explanation:"})," ",F.options[f].explanation]})}),F.hint&&f===null&&v.jsx("div",{className:"mb-6",children:h?v.jsx(Me.div,{initial:{opacity:0,y:-10},animate:{opacity:1,y:0},className:`p-4 rounded-xl ${i?"bg-yellow-900/30 border border-yellow-700":"bg-yellow-50 border border-yellow-300"}`,children:v.jsxs("p",{className:`flex items-start gap-2 ${i?"text-yellow-300":"text-yellow-700"}`,children:[v.jsx(Sl,{className:"w-5 h-5 flex-shrink-0 mt-0.5"}),v.jsx("span",{children:F.hint})]})}):v.jsxs("button",{onClick:()=>m(!0),className:`flex items-center gap-2 px-4 py-2 rounded-lg ${i?"bg-yellow-900/30 text-yellow-300 hover:bg-yellow-900/50":"bg-yellow-100 text-yellow-700 hover:bg-yellow-200"} transition-colors`,children:[v.jsx(Sl,{className:"w-5 h-5"}),v.jsx("span",{children:"Show Hint"})]})}),f!==null&&v.jsx(Me.button,{initial:{opacity:0,scale:.9},animate:{opacity:1,scale:1},onClick:j,className:`w-full py-3 rounded-xl font-bold text-white ${i?"bg-purple-600 hover:bg-purple-500":"bg-purple-500 hover:bg-purple-600"} transition-colors shadow-lg`,children:a<r.length-1?"Next Question →":"Finish Quiz 🏁"}),v.jsxs("div",{className:`mt-4 text-center text-sm ${i?"text-gray-400":"text-gray-600"}`,children:["Current Score: ",v.jsxs("span",{className:"font-bold",children:[y," / ",a+(f!==null?1:0)]})]})]})}function jS({title:n,items:r,darkMode:i}){return v.jsxs("div",{className:`mb-8 p-6 rounded-2xl ${i?"bg-gray-800":"bg-white"} shadow-lg`,children:[v.jsxs("h3",{className:`text-2xl mb-6 font-bold ${i?"text-white":"text-gray-900"}`,children:["⚖️ ",n]}),v.jsx("div",{className:"grid md:grid-cols-2 lg:grid-cols-3 gap-4",children:r.map((a,c)=>v.jsxs(Me.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{delay:c*.1},className:`p-5 rounded-xl border-2 ${i?"bg-gray-700 border-gray-600":"bg-gray-50 border-gray-200"} hover:border-blue-500 transition-all duration-300 hover:shadow-lg`,children:[v.jsx("h4",{className:`text-xl font-bold mb-2 ${i?"text-blue-300":"text-blue-600"}`,children:a.label}),v.jsx("p",{className:`mb-4 text-sm ${i?"text-gray-300":"text-gray-700"}`,children:a.description}),a.pros&&a.pros.length>0&&v.jsxs("div",{className:"mb-3",children:[v.jsx("h5",{className:`text-sm font-semibold mb-2 ${i?"text-green-400":"text-green-600"}`,children:"✅ Pros:"}),v.jsx("ul",{className:"space-y-1",children:a.pros.map((f,d)=>v.jsxs("li",{className:"flex items-start gap-2",children:[v.jsx(Bp,{className:"w-4 h-4 text-green-500 flex-shrink-0 mt-0.5"}),v.jsx("span",{className:`text-sm ${i?"text-gray-300":"text-gray-700"}`,children:f})]},d))})]}),a.cons&&a.cons.length>0&&v.jsxs("div",{className:"mb-3",children:[v.jsx("h5",{className:`text-sm font-semibold mb-2 ${i?"text-red-400":"text-red-600"}`,children:"❌ Cons:"}),v.jsx("ul",{className:"space-y-1",children:a.cons.map((f,d)=>v.jsxs("li",{className:"flex items-start gap-2",children:[v.jsx(S0,{className:"w-4 h-4 text-red-500 flex-shrink-0 mt-0.5"}),v.jsx("span",{className:`text-sm ${i?"text-gray-300":"text-gray-700"}`,children:f})]},d))})]}),a.bestFor&&v.jsx("div",{className:`mt-4 pt-3 border-t ${i?"border-gray-600":"border-gray-200"}`,children:v.jsxs("p",{className:`text-sm ${i?"text-yellow-300":"text-yellow-700"}`,children:[v.jsx("span",{className:"font-semibold",children:"🎯 Best for:"})," ",a.bestFor]})})]},c))})]})}function DS({topic:n,darkMode:r}){const a={...b0,...P0,...C0}[n];return a?v.jsx(Me.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{duration:.5},className:"p-8",children:v.jsxs("div",{className:"max-w-5xl mx-auto",children:[v.jsx("div",{className:"mb-8",children:v.jsxs("div",{className:"flex items-center gap-4 mb-4",children:[v.jsx("span",{className:"text-6xl",children:a.emoji}),v.jsxs("div",{children:[v.jsx("h1",{className:`text-4xl mb-2 ${r?"text-white":"text-gray-900"}`,children:a.title}),v.jsx("p",{className:`text-lg ${r?"text-gray-400":"text-gray-600"}`,children:a.subtitle})]})]})}),a.realWorldExample&&v.jsx(SS,{example:a.realWorldExample,darkMode:r}),a.quickTip&&v.jsx(_S,{tip:a.quickTip,darkMode:r}),a.keyConcepts&&v.jsx(CS,{concepts:a.keyConcepts,darkMode:r}),a.visualFlow&&v.jsx(bS,{title:a.visualFlow.title,steps:a.visualFlow.steps,direction:a.visualFlow.direction,description:a.visualFlow.description,darkMode:r}),a.stepByStep&&v.jsx(TS,{steps:a.stepByStep.steps,title:a.stepByStep.title,darkMode:r}),a.comparison&&v.jsx(jS,{title:a.comparison.title,items:a.comparison.items,darkMode:r}),a.demonstrations&&a.demonstrations.map((c,f)=>v.jsx(kS,{title:c.title,description:c.description,inputExample:c.inputExample,outputExample:c.outputExample,codeExample:c.codeExample,visualDescription:c.visualDescription,darkMode:r},f)),a.sections.map((c,f)=>v.jsxs(Me.div,{initial:{opacity:0,x:-20},animate:{opacity:1,x:0},transition:{delay:f*.1},className:`mb-8 p-6 rounded-2xl ${r?"bg-gray-800":"bg-white"} shadow-lg`,children:[v.jsx("h2",{className:`text-2xl mb-4 ${r?"text-white":"text-gray-900"}`,children:c.heading}),v.jsx("div",{className:`mb-4 text-lg leading-relaxed ${r?"text-gray-300":"text-gray-700"}`,children:c.content}),c.points&&v.jsx("ul",{className:`space-y-2 mb-4 ${r?"text-gray-300":"text-gray-700"}`,children:c.points.map((d,h)=>v.jsxs("li",{className:"flex items-start gap-3",children:[v.jsx("span",{className:"text-green-500 mt-1",children:"✓"}),v.jsx("span",{className:"flex-1",children:d})]},h))}),c.code&&v.jsx(E0,{code:c.code,language:c.language||"python",darkMode:r}),c.note&&v.jsx("div",{className:`mt-4 p-4 rounded-lg ${r?"bg-blue-900/30 border border-blue-700":"bg-blue-50 border border-blue-200"}`,children:v.jsxs("p",{className:`flex items-start gap-2 ${r?"text-blue-300":"text-blue-700"}`,children:[v.jsx("span",{className:"text-xl",children:"💡"}),v.jsx("span",{children:c.note})]})})]},f)),a.quiz&&v.jsx(ES,{title:a.quiz.title||"Test Your Knowledge",questions:a.quiz.questions,darkMode:r}),a.challenge&&v.jsxs(Me.div,{initial:{opacity:0,scale:.95},animate:{opacity:1,scale:1},transition:{delay:.5},className:`p-6 rounded-2xl ${r?"bg-gradient-to-r from-purple-900 to-pink-900":"bg-gradient-to-r from-purple-400 to-pink-400"} text-white shadow-xl`,children:[v.jsx("h3",{className:"text-2xl mb-3",children:"🎮 Challenge Time!"}),v.jsx("p",{className:"text-lg",children:a.challenge})]})]})}):v.jsx("div",{className:"p-8 text-center",children:v.jsx("p",{className:r?"text-gray-300":"text-gray-700",children:"Topic not found!"})})}function AS({setCurrentTopic:n,darkMode:r}){return v.jsx("div",{className:`p-8 ${r?"text-white":"text-gray-900"}`,children:v.jsxs("div",{className:"max-w-4xl mx-auto",children:[v.jsxs("div",{className:"text-center mb-12 animate-fade-in",children:[v.jsx("div",{className:"text-8xl mb-6 animate-bounce",children:"🐍"}),v.jsx("h1",{className:"text-5xl mb-4",children:"Welcome to Django Academy!"}),v.jsx("p",{className:`text-xl ${r?"text-gray-300":"text-gray-600"}`,children:"Where coding becomes an adventure! 🚀"})]}),v.jsxs("div",{className:"grid md:grid-cols-2 gap-6 mb-12",children:[v.jsxs("div",{className:`p-6 rounded-2xl ${r?"bg-gradient-to-br from-blue-600 to-blue-800":"bg-gradient-to-br from-blue-400 to-blue-600"} text-white shadow-xl`,children:[v.jsx(Hi,{size:48,className:"mb-4"}),v.jsx("h3",{className:"text-2xl mb-2",children:"Fun Learning"}),v.jsx("p",{children:"Learn Django with real-world examples that make sense!"})]}),v.jsxs("div",{className:`p-6 rounded-2xl ${r?"bg-gradient-to-br from-green-600 to-green-800":"bg-gradient-to-br from-green-400 to-green-600"} text-white shadow-xl`,children:[v.jsx(Qt,{size:48,className:"mb-4"}),v.jsx("h3",{className:"text-2xl mb-2",children:"Code Examples"}),v.jsx("p",{children:"Copy and try real code examples with one click!"})]}),v.jsxs("div",{className:`p-6 rounded-2xl ${r?"bg-gradient-to-br from-purple-600 to-purple-800":"bg-gradient-to-br from-purple-400 to-purple-600"} text-white shadow-xl`,children:[v.jsx($l,{size:48,className:"mb-4"}),v.jsx("h3",{className:"text-2xl mb-2",children:"Easy to Understand"}),v.jsx("p",{children:"Complex concepts explained in simple words!"})]}),v.jsxs("div",{className:`p-6 rounded-2xl ${r?"bg-gradient-to-br from-orange-600 to-orange-800":"bg-gradient-to-br from-orange-400 to-orange-600"} text-white shadow-xl`,children:[v.jsx(cs,{size:48,className:"mb-4"}),v.jsx("h3",{className:"text-2xl mb-2",children:"Interactive"}),v.jsx("p",{children:"Practice with fun projects and activities!"})]})]}),v.jsxs("div",{className:`text-center p-8 rounded-2xl ${r?"bg-gray-800":"bg-white"} shadow-xl`,children:[v.jsx("h2",{className:"text-3xl mb-4",children:"Ready to Start Your Journey? 🎯"}),v.jsx("p",{className:`text-lg mb-6 ${r?"text-gray-300":"text-gray-600"}`,children:"Click on any topic from the left sidebar to begin!"}),v.jsx("button",{onClick:()=>n("1"),className:"px-8 py-4 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-full text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300",children:"Start with Introduction 🚀"})]}),v.jsxs("div",{className:`mt-12 p-6 rounded-2xl ${r?"bg-gray-800":"bg-gray-100"}`,children:[v.jsx("h3",{className:"text-2xl mb-4",children:"🌟 Fun Fact!"}),v.jsx("p",{className:`text-lg ${r?"text-gray-300":"text-gray-700"}`,children:"Django is named after the famous jazz guitarist Django Reinhardt! 🎸 Just like how Django created amazing music, you'll create amazing websites!"})]})]})})}function RS(){const[n,r]=X.useState(!0),[i,a]=X.useState(null);return v.jsx("div",{className:`min-h-screen ${n?"dark bg-gray-900":"bg-gray-50"}`,children:v.jsxs("div",{className:"flex h-screen overflow-hidden",children:[v.jsx(T0,{currentTopic:i,setCurrentTopic:a,darkMode:n}),v.jsxs("div",{className:"flex-1 flex flex-col overflow-hidden",children:[v.jsx(k0,{darkMode:n,setDarkMode:r}),v.jsx("main",{className:"flex-1 overflow-y-auto",children:i?v.jsx(DS,{topic:i,darkMode:n}):v.jsx(AS,{setCurrentTopic:a,darkMode:n})})]})]})})}Ry.createRoot(document.getElementById("root")).render(v.jsx(RS,{}));
