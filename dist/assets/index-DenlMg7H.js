(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var M_={exports:{}},Sh={},S_={exports:{}},_t={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ql=Symbol.for("react.element"),H1=Symbol.for("react.portal"),G1=Symbol.for("react.fragment"),V1=Symbol.for("react.strict_mode"),W1=Symbol.for("react.profiler"),X1=Symbol.for("react.provider"),q1=Symbol.for("react.context"),Y1=Symbol.for("react.forward_ref"),$1=Symbol.for("react.suspense"),K1=Symbol.for("react.memo"),Z1=Symbol.for("react.lazy"),P0=Symbol.iterator;function J1(n){return n===null||typeof n!="object"?null:(n=P0&&n[P0]||n["@@iterator"],typeof n=="function"?n:null)}var w_={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E_=Object.assign,T_={};function ya(n,e,t){this.props=n,this.context=e,this.refs=T_,this.updater=t||w_}ya.prototype.isReactComponent={};ya.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};ya.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function A_(){}A_.prototype=ya.prototype;function Zp(n,e,t){this.props=n,this.context=e,this.refs=T_,this.updater=t||w_}var Jp=Zp.prototype=new A_;Jp.constructor=Zp;E_(Jp,ya.prototype);Jp.isPureReactComponent=!0;var L0=Array.isArray,b_=Object.prototype.hasOwnProperty,Qp={current:null},R_={key:!0,ref:!0,__self:!0,__source:!0};function C_(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)b_.call(e,i)&&!R_.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:Ql,type:n,key:s,ref:o,props:r,_owner:Qp.current}}function Q1(n,e){return{$$typeof:Ql,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function jp(n){return typeof n=="object"&&n!==null&&n.$$typeof===Ql}function j1(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var I0=/\/+/g;function Vh(n,e){return typeof n=="object"&&n!==null&&n.key!=null?j1(""+n.key):e.toString(36)}function hu(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case Ql:case H1:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+Vh(o,0):i,L0(r)?(t="",n!=null&&(t=n.replace(I0,"$&/")+"/"),hu(r,e,t,"",function(c){return c})):r!=null&&(jp(r)&&(r=Q1(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(I0,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",L0(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+Vh(s,a);o+=hu(s,e,t,l,r)}else if(l=J1(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+Vh(s,a++),o+=hu(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function uc(n,e,t){if(n==null)return n;var i=[],r=0;return hu(n,i,"","",function(s){return e.call(t,s,r++)}),i}function eM(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Qn={current:null},fu={transition:null},tM={ReactCurrentDispatcher:Qn,ReactCurrentBatchConfig:fu,ReactCurrentOwner:Qp};function P_(){throw Error("act(...) is not supported in production builds of React.")}_t.Children={map:uc,forEach:function(n,e,t){uc(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return uc(n,function(){e++}),e},toArray:function(n){return uc(n,function(e){return e})||[]},only:function(n){if(!jp(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};_t.Component=ya;_t.Fragment=G1;_t.Profiler=W1;_t.PureComponent=Zp;_t.StrictMode=V1;_t.Suspense=$1;_t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=tM;_t.act=P_;_t.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=E_({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Qp.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)b_.call(e,l)&&!R_.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:Ql,type:n.type,key:r,ref:s,props:i,_owner:o}};_t.createContext=function(n){return n={$$typeof:q1,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:X1,_context:n},n.Consumer=n};_t.createElement=C_;_t.createFactory=function(n){var e=C_.bind(null,n);return e.type=n,e};_t.createRef=function(){return{current:null}};_t.forwardRef=function(n){return{$$typeof:Y1,render:n}};_t.isValidElement=jp;_t.lazy=function(n){return{$$typeof:Z1,_payload:{_status:-1,_result:n},_init:eM}};_t.memo=function(n,e){return{$$typeof:K1,type:n,compare:e===void 0?null:e}};_t.startTransition=function(n){var e=fu.transition;fu.transition={};try{n()}finally{fu.transition=e}};_t.unstable_act=P_;_t.useCallback=function(n,e){return Qn.current.useCallback(n,e)};_t.useContext=function(n){return Qn.current.useContext(n)};_t.useDebugValue=function(){};_t.useDeferredValue=function(n){return Qn.current.useDeferredValue(n)};_t.useEffect=function(n,e){return Qn.current.useEffect(n,e)};_t.useId=function(){return Qn.current.useId()};_t.useImperativeHandle=function(n,e,t){return Qn.current.useImperativeHandle(n,e,t)};_t.useInsertionEffect=function(n,e){return Qn.current.useInsertionEffect(n,e)};_t.useLayoutEffect=function(n,e){return Qn.current.useLayoutEffect(n,e)};_t.useMemo=function(n,e){return Qn.current.useMemo(n,e)};_t.useReducer=function(n,e,t){return Qn.current.useReducer(n,e,t)};_t.useRef=function(n){return Qn.current.useRef(n)};_t.useState=function(n){return Qn.current.useState(n)};_t.useSyncExternalStore=function(n,e,t){return Qn.current.useSyncExternalStore(n,e,t)};_t.useTransition=function(){return Qn.current.useTransition()};_t.version="18.3.1";S_.exports=_t;var al=S_.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var nM=al,iM=Symbol.for("react.element"),rM=Symbol.for("react.fragment"),sM=Object.prototype.hasOwnProperty,oM=nM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,aM={key:!0,ref:!0,__self:!0,__source:!0};function L_(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)sM.call(e,i)&&!aM.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:iM,type:n,key:s,ref:o,props:r,_owner:oM.current}}Sh.Fragment=rM;Sh.jsx=L_;Sh.jsxs=L_;M_.exports=Sh;var I_=M_.exports;const du={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},lM="arcade-sdk",cM="arcade-host",N_=2,ad=/^[a-z][a-z0-9-]{1,23}$/,D_=4096;let pu={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:du,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},N0=!1,ld=new Set,cd="",ud=null,ll=!1,hd=null,Za=!1,mu="",Ja=null;function Fs(n){window.parent!==window&&window.parent.postMessage({ns:lM,v:N_,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==cM||e.v!==N_||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(ld=new Set(e.owned.filter(t=>typeof t=="string"&&ad.test(t))),typeof e.saved=="string"&&e.saved.length<=D_&&(cd=e.saved),Za=e.store===!0,mu=typeof e.coin=="string"&&ad.test(e.coin)?e.coin:"",Ja==null||Ja(),Ja=null):e.type==="continue"&&ll&&ud?(ll=!1,ud()):e.type==="pause"&&hd&&hd())});function uM(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);Ja=()=>{window.clearTimeout(t),e()},Fs({type:"hello"})})}const Ln={ready(){N0||(N0=!0,Fs({type:"ready"}))},gameplayStart(){ll=!1,Fs({type:"gameplayStart"})},gameOver(n,e){ll=!e,Fs({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){pu=n},owns(n){return ld.has(n)},setOwnedForPreview(n){ld=new Set(n.filter(e=>ad.test(e)))},onContinue(n){ud=n},onPause(n){hd=n},hasStore(){return Za},hasContinue(){return Za&&mu!==""},openStore(){Za&&Fs({type:"store"})},offerContinue(){Za&&mu&&ll&&Fs({type:"store",item:mu})},loadSaved(){return cd},save(n){n.length>D_||(cd=n,Fs({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...pu,stats:{...pu.stats},camera:[...pu.camera]}),writable:!1,configurable:!1});var U_={exports:{}},Si={},F_={exports:{}},O_={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(q,G){var Z=q.length;q.push(G);e:for(;0<Z;){var j=Z-1>>>1,xe=q[j];if(0<r(xe,G))q[j]=G,q[Z]=xe,Z=j;else break e}}function t(q){return q.length===0?null:q[0]}function i(q){if(q.length===0)return null;var G=q[0],Z=q.pop();if(Z!==G){q[0]=Z;e:for(var j=0,xe=q.length,fe=xe>>>1;j<fe;){var F=2*(j+1)-1,V=q[F],oe=F+1,le=q[oe];if(0>r(V,Z))oe<xe&&0>r(le,V)?(q[j]=le,q[oe]=Z,j=oe):(q[j]=V,q[F]=Z,j=F);else if(oe<xe&&0>r(le,Z))q[j]=le,q[oe]=Z,j=oe;else break e}}return G}function r(q,G){var Z=q.sortIndex-G.sortIndex;return Z!==0?Z:q.id-G.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],c=[],u=1,f=null,h=3,p=!1,m=!1,_=!1,g=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,v=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function x(q){for(var G=t(c);G!==null;){if(G.callback===null)i(c);else if(G.startTime<=q)i(c),G.sortIndex=G.expirationTime,e(l,G);else break;G=t(c)}}function M(q){if(_=!1,x(q),!m)if(t(l)!==null)m=!0,re(E);else{var G=t(c);G!==null&&W(M,G.startTime-q)}}function E(q,G){m=!1,_&&(_=!1,d(S),S=-1),p=!0;var Z=h;try{for(x(G),f=t(l);f!==null&&(!(f.expirationTime>G)||q&&!I());){var j=f.callback;if(typeof j=="function"){f.callback=null,h=f.priorityLevel;var xe=j(f.expirationTime<=G);G=n.unstable_now(),typeof xe=="function"?f.callback=xe:f===t(l)&&i(l),x(G)}else i(l);f=t(l)}if(f!==null)var fe=!0;else{var F=t(c);F!==null&&W(M,F.startTime-G),fe=!1}return fe}finally{f=null,h=Z,p=!1}}var w=!1,y=null,S=-1,C=5,R=-1;function I(){return!(n.unstable_now()-R<C)}function D(){if(y!==null){var q=n.unstable_now();R=q;var G=!0;try{G=y(!0,q)}finally{G?H():(w=!1,y=null)}}else w=!1}var H;if(typeof v=="function")H=function(){v(D)};else if(typeof MessageChannel<"u"){var N=new MessageChannel,Y=N.port2;N.port1.onmessage=D,H=function(){Y.postMessage(null)}}else H=function(){g(D,0)};function re(q){y=q,w||(w=!0,H())}function W(q,G){S=g(function(){q(n.unstable_now())},G)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(q){q.callback=null},n.unstable_continueExecution=function(){m||p||(m=!0,re(E))},n.unstable_forceFrameRate=function(q){0>q||125<q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):C=0<q?Math.floor(1e3/q):5},n.unstable_getCurrentPriorityLevel=function(){return h},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(q){switch(h){case 1:case 2:case 3:var G=3;break;default:G=h}var Z=h;h=G;try{return q()}finally{h=Z}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(q,G){switch(q){case 1:case 2:case 3:case 4:case 5:break;default:q=3}var Z=h;h=q;try{return G()}finally{h=Z}},n.unstable_scheduleCallback=function(q,G,Z){var j=n.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?j+Z:j):Z=j,q){case 1:var xe=-1;break;case 2:xe=250;break;case 5:xe=1073741823;break;case 4:xe=1e4;break;default:xe=5e3}return xe=Z+xe,q={id:u++,callback:G,priorityLevel:q,startTime:Z,expirationTime:xe,sortIndex:-1},Z>j?(q.sortIndex=Z,e(c,q),t(l)===null&&q===t(c)&&(_?(d(S),S=-1):_=!0,W(M,Z-j))):(q.sortIndex=xe,e(l,q),m||p||(m=!0,re(E))),q},n.unstable_shouldYield=I,n.unstable_wrapCallback=function(q){var G=h;return function(){var Z=h;h=G;try{return q.apply(this,arguments)}finally{h=Z}}}})(O_);F_.exports=O_;var hM=F_.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fM=al,Mi=hM;function Ae(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var k_=new Set,wl={};function so(n,e){ra(n,e),ra(n+"Capture",e)}function ra(n,e){for(wl[n]=e,n=0;n<e.length;n++)k_.add(e[n])}var Ir=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),fd=Object.prototype.hasOwnProperty,dM=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,D0={},U0={};function pM(n){return fd.call(U0,n)?!0:fd.call(D0,n)?!1:dM.test(n)?U0[n]=!0:(D0[n]=!0,!1)}function mM(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function gM(n,e,t,i){if(e===null||typeof e>"u"||mM(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function jn(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var bn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){bn[n]=new jn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];bn[e]=new jn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){bn[n]=new jn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){bn[n]=new jn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){bn[n]=new jn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){bn[n]=new jn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){bn[n]=new jn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){bn[n]=new jn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){bn[n]=new jn(n,5,!1,n.toLowerCase(),null,!1,!1)});var em=/[\-:]([a-z])/g;function tm(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(em,tm);bn[e]=new jn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(em,tm);bn[e]=new jn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(em,tm);bn[e]=new jn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){bn[n]=new jn(n,1,!1,n.toLowerCase(),null,!1,!1)});bn.xlinkHref=new jn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){bn[n]=new jn(n,1,!1,n.toLowerCase(),null,!0,!0)});function nm(n,e,t,i){var r=bn.hasOwnProperty(e)?bn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(gM(e,t,r,i)&&(t=null),i||r===null?pM(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var kr=fM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,hc=Symbol.for("react.element"),Lo=Symbol.for("react.portal"),Io=Symbol.for("react.fragment"),im=Symbol.for("react.strict_mode"),dd=Symbol.for("react.profiler"),z_=Symbol.for("react.provider"),B_=Symbol.for("react.context"),rm=Symbol.for("react.forward_ref"),pd=Symbol.for("react.suspense"),md=Symbol.for("react.suspense_list"),sm=Symbol.for("react.memo"),Kr=Symbol.for("react.lazy"),H_=Symbol.for("react.offscreen"),F0=Symbol.iterator;function La(n){return n===null||typeof n!="object"?null:(n=F0&&n[F0]||n["@@iterator"],typeof n=="function"?n:null)}var Kt=Object.assign,Wh;function Qa(n){if(Wh===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);Wh=e&&e[1]||""}return`
`+Wh+n}var Xh=!1;function qh(n,e){if(!n||Xh)return"";Xh=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(n,[],e)}else{try{e.call()}catch(c){i=c}n.call(e.prototype)}else{try{throw Error()}catch(c){i=c}n()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{Xh=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?Qa(n):""}function vM(n){switch(n.tag){case 5:return Qa(n.type);case 16:return Qa("Lazy");case 13:return Qa("Suspense");case 19:return Qa("SuspenseList");case 0:case 2:case 15:return n=qh(n.type,!1),n;case 11:return n=qh(n.type.render,!1),n;case 1:return n=qh(n.type,!0),n;default:return""}}function gd(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case Io:return"Fragment";case Lo:return"Portal";case dd:return"Profiler";case im:return"StrictMode";case pd:return"Suspense";case md:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case B_:return(n.displayName||"Context")+".Consumer";case z_:return(n._context.displayName||"Context")+".Provider";case rm:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case sm:return e=n.displayName||null,e!==null?e:gd(n.type)||"Memo";case Kr:e=n._payload,n=n._init;try{return gd(n(e))}catch{}}return null}function _M(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return gd(e);case 8:return e===im?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function gs(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function G_(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function xM(n){var e=G_(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function fc(n){n._valueTracker||(n._valueTracker=xM(n))}function V_(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=G_(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function Fu(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function vd(n,e){var t=e.checked;return Kt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function O0(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=gs(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function W_(n,e){e=e.checked,e!=null&&nm(n,"checked",e,!1)}function _d(n,e){W_(n,e);var t=gs(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?xd(n,e.type,t):e.hasOwnProperty("defaultValue")&&xd(n,e.type,gs(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function k0(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function xd(n,e,t){(e!=="number"||Fu(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var ja=Array.isArray;function qo(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+gs(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function yd(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Ae(91));return Kt({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function z0(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(Ae(92));if(ja(t)){if(1<t.length)throw Error(Ae(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:gs(t)}}function X_(n,e){var t=gs(e.value),i=gs(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function B0(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function q_(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Md(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?q_(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var dc,Y_=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(dc=dc||document.createElement("div"),dc.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=dc.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function El(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var cl={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},yM=["Webkit","ms","Moz","O"];Object.keys(cl).forEach(function(n){yM.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),cl[e]=cl[n]})});function $_(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||cl.hasOwnProperty(n)&&cl[n]?(""+e).trim():e+"px"}function K_(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=$_(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var MM=Kt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Sd(n,e){if(e){if(MM[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Ae(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Ae(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Ae(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Ae(62))}}function wd(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ed=null;function om(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Td=null,Yo=null,$o=null;function H0(n){if(n=tc(n)){if(typeof Td!="function")throw Error(Ae(280));var e=n.stateNode;e&&(e=bh(e),Td(n.stateNode,n.type,e))}}function Z_(n){Yo?$o?$o.push(n):$o=[n]:Yo=n}function J_(){if(Yo){var n=Yo,e=$o;if($o=Yo=null,H0(n),e)for(n=0;n<e.length;n++)H0(e[n])}}function Q_(n,e){return n(e)}function j_(){}var Yh=!1;function ex(n,e,t){if(Yh)return n(e,t);Yh=!0;try{return Q_(n,e,t)}finally{Yh=!1,(Yo!==null||$o!==null)&&(j_(),J_())}}function Tl(n,e){var t=n.stateNode;if(t===null)return null;var i=bh(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(Ae(231,e,typeof t));return t}var Ad=!1;if(Ir)try{var Ia={};Object.defineProperty(Ia,"passive",{get:function(){Ad=!0}}),window.addEventListener("test",Ia,Ia),window.removeEventListener("test",Ia,Ia)}catch{Ad=!1}function SM(n,e,t,i,r,s,o,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(t,c)}catch(u){this.onError(u)}}var ul=!1,Ou=null,ku=!1,bd=null,wM={onError:function(n){ul=!0,Ou=n}};function EM(n,e,t,i,r,s,o,a,l){ul=!1,Ou=null,SM.apply(wM,arguments)}function TM(n,e,t,i,r,s,o,a,l){if(EM.apply(this,arguments),ul){if(ul){var c=Ou;ul=!1,Ou=null}else throw Error(Ae(198));ku||(ku=!0,bd=c)}}function oo(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function tx(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function G0(n){if(oo(n)!==n)throw Error(Ae(188))}function AM(n){var e=n.alternate;if(!e){if(e=oo(n),e===null)throw Error(Ae(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return G0(r),n;if(s===i)return G0(r),e;s=s.sibling}throw Error(Ae(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(Ae(189))}}if(t.alternate!==i)throw Error(Ae(190))}if(t.tag!==3)throw Error(Ae(188));return t.stateNode.current===t?n:e}function nx(n){return n=AM(n),n!==null?ix(n):null}function ix(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=ix(n);if(e!==null)return e;n=n.sibling}return null}var rx=Mi.unstable_scheduleCallback,V0=Mi.unstable_cancelCallback,bM=Mi.unstable_shouldYield,RM=Mi.unstable_requestPaint,tn=Mi.unstable_now,CM=Mi.unstable_getCurrentPriorityLevel,am=Mi.unstable_ImmediatePriority,sx=Mi.unstable_UserBlockingPriority,zu=Mi.unstable_NormalPriority,PM=Mi.unstable_LowPriority,ox=Mi.unstable_IdlePriority,wh=null,cr=null;function LM(n){if(cr&&typeof cr.onCommitFiberRoot=="function")try{cr.onCommitFiberRoot(wh,n,void 0,(n.current.flags&128)===128)}catch{}}var $i=Math.clz32?Math.clz32:DM,IM=Math.log,NM=Math.LN2;function DM(n){return n>>>=0,n===0?32:31-(IM(n)/NM|0)|0}var pc=64,mc=4194304;function el(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Bu(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=el(a):(s&=o,s!==0&&(i=el(s)))}else o=t&~r,o!==0?i=el(o):s!==0&&(i=el(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-$i(e),r=1<<t,i|=n[t],e&=~r;return i}function UM(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function FM(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-$i(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=UM(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function Rd(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function ax(){var n=pc;return pc<<=1,!(pc&4194240)&&(pc=64),n}function $h(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function jl(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-$i(e),n[e]=t}function OM(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-$i(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function lm(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-$i(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var Nt=0;function lx(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var cx,cm,ux,hx,fx,Cd=!1,gc=[],ls=null,cs=null,us=null,Al=new Map,bl=new Map,Qr=[],kM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function W0(n,e){switch(n){case"focusin":case"focusout":ls=null;break;case"dragenter":case"dragleave":cs=null;break;case"mouseover":case"mouseout":us=null;break;case"pointerover":case"pointerout":Al.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":bl.delete(e.pointerId)}}function Na(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=tc(e),e!==null&&cm(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function zM(n,e,t,i,r){switch(e){case"focusin":return ls=Na(ls,n,e,t,i,r),!0;case"dragenter":return cs=Na(cs,n,e,t,i,r),!0;case"mouseover":return us=Na(us,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return Al.set(s,Na(Al.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,bl.set(s,Na(bl.get(s)||null,n,e,t,i,r)),!0}return!1}function dx(n){var e=Hs(n.target);if(e!==null){var t=oo(e);if(t!==null){if(e=t.tag,e===13){if(e=tx(t),e!==null){n.blockedOn=e,fx(n.priority,function(){ux(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function gu(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=Pd(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);Ed=i,t.target.dispatchEvent(i),Ed=null}else return e=tc(t),e!==null&&cm(e),n.blockedOn=t,!1;e.shift()}return!0}function X0(n,e,t){gu(n)&&t.delete(e)}function BM(){Cd=!1,ls!==null&&gu(ls)&&(ls=null),cs!==null&&gu(cs)&&(cs=null),us!==null&&gu(us)&&(us=null),Al.forEach(X0),bl.forEach(X0)}function Da(n,e){n.blockedOn===e&&(n.blockedOn=null,Cd||(Cd=!0,Mi.unstable_scheduleCallback(Mi.unstable_NormalPriority,BM)))}function Rl(n){function e(r){return Da(r,n)}if(0<gc.length){Da(gc[0],n);for(var t=1;t<gc.length;t++){var i=gc[t];i.blockedOn===n&&(i.blockedOn=null)}}for(ls!==null&&Da(ls,n),cs!==null&&Da(cs,n),us!==null&&Da(us,n),Al.forEach(e),bl.forEach(e),t=0;t<Qr.length;t++)i=Qr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Qr.length&&(t=Qr[0],t.blockedOn===null);)dx(t),t.blockedOn===null&&Qr.shift()}var Ko=kr.ReactCurrentBatchConfig,Hu=!0;function HM(n,e,t,i){var r=Nt,s=Ko.transition;Ko.transition=null;try{Nt=1,um(n,e,t,i)}finally{Nt=r,Ko.transition=s}}function GM(n,e,t,i){var r=Nt,s=Ko.transition;Ko.transition=null;try{Nt=4,um(n,e,t,i)}finally{Nt=r,Ko.transition=s}}function um(n,e,t,i){if(Hu){var r=Pd(n,e,t,i);if(r===null)sf(n,e,i,Gu,t),W0(n,i);else if(zM(r,n,e,t,i))i.stopPropagation();else if(W0(n,i),e&4&&-1<kM.indexOf(n)){for(;r!==null;){var s=tc(r);if(s!==null&&cx(s),s=Pd(n,e,t,i),s===null&&sf(n,e,i,Gu,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else sf(n,e,i,null,t)}}var Gu=null;function Pd(n,e,t,i){if(Gu=null,n=om(i),n=Hs(n),n!==null)if(e=oo(n),e===null)n=null;else if(t=e.tag,t===13){if(n=tx(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return Gu=n,null}function px(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(CM()){case am:return 1;case sx:return 4;case zu:case PM:return 16;case ox:return 536870912;default:return 16}default:return 16}}var ns=null,hm=null,vu=null;function mx(){if(vu)return vu;var n,e=hm,t=e.length,i,r="value"in ns?ns.value:ns.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return vu=r.slice(n,1<i?1-i:void 0)}function _u(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function vc(){return!0}function q0(){return!1}function wi(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?vc:q0,this.isPropagationStopped=q0,this}return Kt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=vc)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=vc)},persist:function(){},isPersistent:vc}),e}var Ma={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},fm=wi(Ma),ec=Kt({},Ma,{view:0,detail:0}),VM=wi(ec),Kh,Zh,Ua,Eh=Kt({},ec,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:dm,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Ua&&(Ua&&n.type==="mousemove"?(Kh=n.screenX-Ua.screenX,Zh=n.screenY-Ua.screenY):Zh=Kh=0,Ua=n),Kh)},movementY:function(n){return"movementY"in n?n.movementY:Zh}}),Y0=wi(Eh),WM=Kt({},Eh,{dataTransfer:0}),XM=wi(WM),qM=Kt({},ec,{relatedTarget:0}),Jh=wi(qM),YM=Kt({},Ma,{animationName:0,elapsedTime:0,pseudoElement:0}),$M=wi(YM),KM=Kt({},Ma,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),ZM=wi(KM),JM=Kt({},Ma,{data:0}),$0=wi(JM),QM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},jM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},eS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function tS(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=eS[n])?!!e[n]:!1}function dm(){return tS}var nS=Kt({},ec,{key:function(n){if(n.key){var e=QM[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=_u(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?jM[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:dm,charCode:function(n){return n.type==="keypress"?_u(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?_u(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),iS=wi(nS),rS=Kt({},Eh,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),K0=wi(rS),sS=Kt({},ec,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:dm}),oS=wi(sS),aS=Kt({},Ma,{propertyName:0,elapsedTime:0,pseudoElement:0}),lS=wi(aS),cS=Kt({},Eh,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),uS=wi(cS),hS=[9,13,27,32],pm=Ir&&"CompositionEvent"in window,hl=null;Ir&&"documentMode"in document&&(hl=document.documentMode);var fS=Ir&&"TextEvent"in window&&!hl,gx=Ir&&(!pm||hl&&8<hl&&11>=hl),Z0=" ",J0=!1;function vx(n,e){switch(n){case"keyup":return hS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function _x(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var No=!1;function dS(n,e){switch(n){case"compositionend":return _x(e);case"keypress":return e.which!==32?null:(J0=!0,Z0);case"textInput":return n=e.data,n===Z0&&J0?null:n;default:return null}}function pS(n,e){if(No)return n==="compositionend"||!pm&&vx(n,e)?(n=mx(),vu=hm=ns=null,No=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return gx&&e.locale!=="ko"?null:e.data;default:return null}}var mS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Q0(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!mS[n.type]:e==="textarea"}function xx(n,e,t,i){Z_(i),e=Vu(e,"onChange"),0<e.length&&(t=new fm("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var fl=null,Cl=null;function gS(n){Px(n,0)}function Th(n){var e=Fo(n);if(V_(e))return n}function vS(n,e){if(n==="change")return e}var yx=!1;if(Ir){var Qh;if(Ir){var jh="oninput"in document;if(!jh){var j0=document.createElement("div");j0.setAttribute("oninput","return;"),jh=typeof j0.oninput=="function"}Qh=jh}else Qh=!1;yx=Qh&&(!document.documentMode||9<document.documentMode)}function eg(){fl&&(fl.detachEvent("onpropertychange",Mx),Cl=fl=null)}function Mx(n){if(n.propertyName==="value"&&Th(Cl)){var e=[];xx(e,Cl,n,om(n)),ex(gS,e)}}function _S(n,e,t){n==="focusin"?(eg(),fl=e,Cl=t,fl.attachEvent("onpropertychange",Mx)):n==="focusout"&&eg()}function xS(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Th(Cl)}function yS(n,e){if(n==="click")return Th(e)}function MS(n,e){if(n==="input"||n==="change")return Th(e)}function SS(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Zi=typeof Object.is=="function"?Object.is:SS;function Pl(n,e){if(Zi(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!fd.call(e,r)||!Zi(n[r],e[r]))return!1}return!0}function tg(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function ng(n,e){var t=tg(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=tg(t)}}function Sx(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?Sx(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function wx(){for(var n=window,e=Fu();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Fu(n.document)}return e}function mm(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function wS(n){var e=wx(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&Sx(t.ownerDocument.documentElement,t)){if(i!==null&&mm(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=ng(t,s);var o=ng(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var ES=Ir&&"documentMode"in document&&11>=document.documentMode,Do=null,Ld=null,dl=null,Id=!1;function ig(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Id||Do==null||Do!==Fu(i)||(i=Do,"selectionStart"in i&&mm(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),dl&&Pl(dl,i)||(dl=i,i=Vu(Ld,"onSelect"),0<i.length&&(e=new fm("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=Do)))}function _c(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var Uo={animationend:_c("Animation","AnimationEnd"),animationiteration:_c("Animation","AnimationIteration"),animationstart:_c("Animation","AnimationStart"),transitionend:_c("Transition","TransitionEnd")},ef={},Ex={};Ir&&(Ex=document.createElement("div").style,"AnimationEvent"in window||(delete Uo.animationend.animation,delete Uo.animationiteration.animation,delete Uo.animationstart.animation),"TransitionEvent"in window||delete Uo.transitionend.transition);function Ah(n){if(ef[n])return ef[n];if(!Uo[n])return n;var e=Uo[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in Ex)return ef[n]=e[t];return n}var Tx=Ah("animationend"),Ax=Ah("animationiteration"),bx=Ah("animationstart"),Rx=Ah("transitionend"),Cx=new Map,rg="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ws(n,e){Cx.set(n,e),so(e,[n])}for(var tf=0;tf<rg.length;tf++){var nf=rg[tf],TS=nf.toLowerCase(),AS=nf[0].toUpperCase()+nf.slice(1);ws(TS,"on"+AS)}ws(Tx,"onAnimationEnd");ws(Ax,"onAnimationIteration");ws(bx,"onAnimationStart");ws("dblclick","onDoubleClick");ws("focusin","onFocus");ws("focusout","onBlur");ws(Rx,"onTransitionEnd");ra("onMouseEnter",["mouseout","mouseover"]);ra("onMouseLeave",["mouseout","mouseover"]);ra("onPointerEnter",["pointerout","pointerover"]);ra("onPointerLeave",["pointerout","pointerover"]);so("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));so("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));so("onBeforeInput",["compositionend","keypress","textInput","paste"]);so("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));so("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));so("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var tl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),bS=new Set("cancel close invalid load scroll toggle".split(" ").concat(tl));function sg(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,TM(i,e,void 0,n),n.currentTarget=null}function Px(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;sg(r,a,c),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,c=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;sg(r,a,c),s=l}}}if(ku)throw n=bd,ku=!1,bd=null,n}function zt(n,e){var t=e[Od];t===void 0&&(t=e[Od]=new Set);var i=n+"__bubble";t.has(i)||(Lx(e,n,2,!1),t.add(i))}function rf(n,e,t){var i=0;e&&(i|=4),Lx(t,n,i,e)}var xc="_reactListening"+Math.random().toString(36).slice(2);function Ll(n){if(!n[xc]){n[xc]=!0,k_.forEach(function(t){t!=="selectionchange"&&(bS.has(t)||rf(t,!1,n),rf(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[xc]||(e[xc]=!0,rf("selectionchange",!1,e))}}function Lx(n,e,t,i){switch(px(e)){case 1:var r=HM;break;case 4:r=GM;break;default:r=um}t=r.bind(null,e,t,n),r=void 0,!Ad||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function sf(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=Hs(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}ex(function(){var c=s,u=om(t),f=[];e:{var h=Cx.get(n);if(h!==void 0){var p=fm,m=n;switch(n){case"keypress":if(_u(t)===0)break e;case"keydown":case"keyup":p=iS;break;case"focusin":m="focus",p=Jh;break;case"focusout":m="blur",p=Jh;break;case"beforeblur":case"afterblur":p=Jh;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Y0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=XM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=oS;break;case Tx:case Ax:case bx:p=$M;break;case Rx:p=lS;break;case"scroll":p=VM;break;case"wheel":p=uS;break;case"copy":case"cut":case"paste":p=ZM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=K0}var _=(e&4)!==0,g=!_&&n==="scroll",d=_?h!==null?h+"Capture":null:h;_=[];for(var v=c,x;v!==null;){x=v;var M=x.stateNode;if(x.tag===5&&M!==null&&(x=M,d!==null&&(M=Tl(v,d),M!=null&&_.push(Il(v,M,x)))),g)break;v=v.return}0<_.length&&(h=new p(h,m,null,t,u),f.push({event:h,listeners:_}))}}if(!(e&7)){e:{if(h=n==="mouseover"||n==="pointerover",p=n==="mouseout"||n==="pointerout",h&&t!==Ed&&(m=t.relatedTarget||t.fromElement)&&(Hs(m)||m[Nr]))break e;if((p||h)&&(h=u.window===u?u:(h=u.ownerDocument)?h.defaultView||h.parentWindow:window,p?(m=t.relatedTarget||t.toElement,p=c,m=m?Hs(m):null,m!==null&&(g=oo(m),m!==g||m.tag!==5&&m.tag!==6)&&(m=null)):(p=null,m=c),p!==m)){if(_=Y0,M="onMouseLeave",d="onMouseEnter",v="mouse",(n==="pointerout"||n==="pointerover")&&(_=K0,M="onPointerLeave",d="onPointerEnter",v="pointer"),g=p==null?h:Fo(p),x=m==null?h:Fo(m),h=new _(M,v+"leave",p,t,u),h.target=g,h.relatedTarget=x,M=null,Hs(u)===c&&(_=new _(d,v+"enter",m,t,u),_.target=x,_.relatedTarget=g,M=_),g=M,p&&m)t:{for(_=p,d=m,v=0,x=_;x;x=uo(x))v++;for(x=0,M=d;M;M=uo(M))x++;for(;0<v-x;)_=uo(_),v--;for(;0<x-v;)d=uo(d),x--;for(;v--;){if(_===d||d!==null&&_===d.alternate)break t;_=uo(_),d=uo(d)}_=null}else _=null;p!==null&&og(f,h,p,_,!1),m!==null&&g!==null&&og(f,g,m,_,!0)}}e:{if(h=c?Fo(c):window,p=h.nodeName&&h.nodeName.toLowerCase(),p==="select"||p==="input"&&h.type==="file")var E=vS;else if(Q0(h))if(yx)E=MS;else{E=xS;var w=_S}else(p=h.nodeName)&&p.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(E=yS);if(E&&(E=E(n,c))){xx(f,E,t,u);break e}w&&w(n,h,c),n==="focusout"&&(w=h._wrapperState)&&w.controlled&&h.type==="number"&&xd(h,"number",h.value)}switch(w=c?Fo(c):window,n){case"focusin":(Q0(w)||w.contentEditable==="true")&&(Do=w,Ld=c,dl=null);break;case"focusout":dl=Ld=Do=null;break;case"mousedown":Id=!0;break;case"contextmenu":case"mouseup":case"dragend":Id=!1,ig(f,t,u);break;case"selectionchange":if(ES)break;case"keydown":case"keyup":ig(f,t,u)}var y;if(pm)e:{switch(n){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else No?vx(n,t)&&(S="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(S="onCompositionStart");S&&(gx&&t.locale!=="ko"&&(No||S!=="onCompositionStart"?S==="onCompositionEnd"&&No&&(y=mx()):(ns=u,hm="value"in ns?ns.value:ns.textContent,No=!0)),w=Vu(c,S),0<w.length&&(S=new $0(S,n,null,t,u),f.push({event:S,listeners:w}),y?S.data=y:(y=_x(t),y!==null&&(S.data=y)))),(y=fS?dS(n,t):pS(n,t))&&(c=Vu(c,"onBeforeInput"),0<c.length&&(u=new $0("onBeforeInput","beforeinput",null,t,u),f.push({event:u,listeners:c}),u.data=y))}Px(f,e)})}function Il(n,e,t){return{instance:n,listener:e,currentTarget:t}}function Vu(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Tl(n,t),s!=null&&i.unshift(Il(n,s,r)),s=Tl(n,e),s!=null&&i.push(Il(n,s,r))),n=n.return}return i}function uo(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function og(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,r?(l=Tl(t,s),l!=null&&o.unshift(Il(t,l,a))):r||(l=Tl(t,s),l!=null&&o.push(Il(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var RS=/\r\n?/g,CS=/\u0000|\uFFFD/g;function ag(n){return(typeof n=="string"?n:""+n).replace(RS,`
`).replace(CS,"")}function yc(n,e,t){if(e=ag(e),ag(n)!==e&&t)throw Error(Ae(425))}function Wu(){}var Nd=null,Dd=null;function Ud(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Fd=typeof setTimeout=="function"?setTimeout:void 0,PS=typeof clearTimeout=="function"?clearTimeout:void 0,lg=typeof Promise=="function"?Promise:void 0,LS=typeof queueMicrotask=="function"?queueMicrotask:typeof lg<"u"?function(n){return lg.resolve(null).then(n).catch(IS)}:Fd;function IS(n){setTimeout(function(){throw n})}function of(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),Rl(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);Rl(e)}function hs(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function cg(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var Sa=Math.random().toString(36).slice(2),ar="__reactFiber$"+Sa,Nl="__reactProps$"+Sa,Nr="__reactContainer$"+Sa,Od="__reactEvents$"+Sa,NS="__reactListeners$"+Sa,DS="__reactHandles$"+Sa;function Hs(n){var e=n[ar];if(e)return e;for(var t=n.parentNode;t;){if(e=t[Nr]||t[ar]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=cg(n);n!==null;){if(t=n[ar])return t;n=cg(n)}return e}n=t,t=n.parentNode}return null}function tc(n){return n=n[ar]||n[Nr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Fo(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(Ae(33))}function bh(n){return n[Nl]||null}var kd=[],Oo=-1;function Es(n){return{current:n}}function Gt(n){0>Oo||(n.current=kd[Oo],kd[Oo]=null,Oo--)}function kt(n,e){Oo++,kd[Oo]=n.current,n.current=e}var vs={},Bn=Es(vs),oi=Es(!1),Ks=vs;function sa(n,e){var t=n.type.contextTypes;if(!t)return vs;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function ai(n){return n=n.childContextTypes,n!=null}function Xu(){Gt(oi),Gt(Bn)}function ug(n,e,t){if(Bn.current!==vs)throw Error(Ae(168));kt(Bn,e),kt(oi,t)}function Ix(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(Ae(108,_M(n)||"Unknown",r));return Kt({},t,i)}function qu(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||vs,Ks=Bn.current,kt(Bn,n),kt(oi,oi.current),!0}function hg(n,e,t){var i=n.stateNode;if(!i)throw Error(Ae(169));t?(n=Ix(n,e,Ks),i.__reactInternalMemoizedMergedChildContext=n,Gt(oi),Gt(Bn),kt(Bn,n)):Gt(oi),kt(oi,t)}var Er=null,Rh=!1,af=!1;function Nx(n){Er===null?Er=[n]:Er.push(n)}function US(n){Rh=!0,Nx(n)}function Ts(){if(!af&&Er!==null){af=!0;var n=0,e=Nt;try{var t=Er;for(Nt=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}Er=null,Rh=!1}catch(r){throw Er!==null&&(Er=Er.slice(n+1)),rx(am,Ts),r}finally{Nt=e,af=!1}}return null}var ko=[],zo=0,Yu=null,$u=0,Ai=[],bi=0,Zs=null,Ar=1,br="";function Os(n,e){ko[zo++]=$u,ko[zo++]=Yu,Yu=n,$u=e}function Dx(n,e,t){Ai[bi++]=Ar,Ai[bi++]=br,Ai[bi++]=Zs,Zs=n;var i=Ar;n=br;var r=32-$i(i)-1;i&=~(1<<r),t+=1;var s=32-$i(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,Ar=1<<32-$i(e)+r|t<<r|i,br=s+n}else Ar=1<<s|t<<r|i,br=n}function gm(n){n.return!==null&&(Os(n,1),Dx(n,1,0))}function vm(n){for(;n===Yu;)Yu=ko[--zo],ko[zo]=null,$u=ko[--zo],ko[zo]=null;for(;n===Zs;)Zs=Ai[--bi],Ai[bi]=null,br=Ai[--bi],Ai[bi]=null,Ar=Ai[--bi],Ai[bi]=null}var yi=null,xi=null,Vt=!1,Gi=null;function Ux(n,e){var t=Pi(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function fg(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,yi=n,xi=hs(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,yi=n,xi=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=Zs!==null?{id:Ar,overflow:br}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=Pi(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,yi=n,xi=null,!0):!1;default:return!1}}function zd(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Bd(n){if(Vt){var e=xi;if(e){var t=e;if(!fg(n,e)){if(zd(n))throw Error(Ae(418));e=hs(t.nextSibling);var i=yi;e&&fg(n,e)?Ux(i,t):(n.flags=n.flags&-4097|2,Vt=!1,yi=n)}}else{if(zd(n))throw Error(Ae(418));n.flags=n.flags&-4097|2,Vt=!1,yi=n}}}function dg(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;yi=n}function Mc(n){if(n!==yi)return!1;if(!Vt)return dg(n),Vt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Ud(n.type,n.memoizedProps)),e&&(e=xi)){if(zd(n))throw Fx(),Error(Ae(418));for(;e;)Ux(n,e),e=hs(e.nextSibling)}if(dg(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(Ae(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){xi=hs(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}xi=null}}else xi=yi?hs(n.stateNode.nextSibling):null;return!0}function Fx(){for(var n=xi;n;)n=hs(n.nextSibling)}function oa(){xi=yi=null,Vt=!1}function _m(n){Gi===null?Gi=[n]:Gi.push(n)}var FS=kr.ReactCurrentBatchConfig;function Fa(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(Ae(309));var i=t.stateNode}if(!i)throw Error(Ae(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(Ae(284));if(!t._owner)throw Error(Ae(290,n))}return n}function Sc(n,e){throw n=Object.prototype.toString.call(e),Error(Ae(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function pg(n){var e=n._init;return e(n._payload)}function Ox(n){function e(d,v){if(n){var x=d.deletions;x===null?(d.deletions=[v],d.flags|=16):x.push(v)}}function t(d,v){if(!n)return null;for(;v!==null;)e(d,v),v=v.sibling;return null}function i(d,v){for(d=new Map;v!==null;)v.key!==null?d.set(v.key,v):d.set(v.index,v),v=v.sibling;return d}function r(d,v){return d=ms(d,v),d.index=0,d.sibling=null,d}function s(d,v,x){return d.index=x,n?(x=d.alternate,x!==null?(x=x.index,x<v?(d.flags|=2,v):x):(d.flags|=2,v)):(d.flags|=1048576,v)}function o(d){return n&&d.alternate===null&&(d.flags|=2),d}function a(d,v,x,M){return v===null||v.tag!==6?(v=pf(x,d.mode,M),v.return=d,v):(v=r(v,x),v.return=d,v)}function l(d,v,x,M){var E=x.type;return E===Io?u(d,v,x.props.children,M,x.key):v!==null&&(v.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Kr&&pg(E)===v.type)?(M=r(v,x.props),M.ref=Fa(d,v,x),M.return=d,M):(M=Tu(x.type,x.key,x.props,null,d.mode,M),M.ref=Fa(d,v,x),M.return=d,M)}function c(d,v,x,M){return v===null||v.tag!==4||v.stateNode.containerInfo!==x.containerInfo||v.stateNode.implementation!==x.implementation?(v=mf(x,d.mode,M),v.return=d,v):(v=r(v,x.children||[]),v.return=d,v)}function u(d,v,x,M,E){return v===null||v.tag!==7?(v=Xs(x,d.mode,M,E),v.return=d,v):(v=r(v,x),v.return=d,v)}function f(d,v,x){if(typeof v=="string"&&v!==""||typeof v=="number")return v=pf(""+v,d.mode,x),v.return=d,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case hc:return x=Tu(v.type,v.key,v.props,null,d.mode,x),x.ref=Fa(d,null,v),x.return=d,x;case Lo:return v=mf(v,d.mode,x),v.return=d,v;case Kr:var M=v._init;return f(d,M(v._payload),x)}if(ja(v)||La(v))return v=Xs(v,d.mode,x,null),v.return=d,v;Sc(d,v)}return null}function h(d,v,x,M){var E=v!==null?v.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return E!==null?null:a(d,v,""+x,M);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case hc:return x.key===E?l(d,v,x,M):null;case Lo:return x.key===E?c(d,v,x,M):null;case Kr:return E=x._init,h(d,v,E(x._payload),M)}if(ja(x)||La(x))return E!==null?null:u(d,v,x,M,null);Sc(d,x)}return null}function p(d,v,x,M,E){if(typeof M=="string"&&M!==""||typeof M=="number")return d=d.get(x)||null,a(v,d,""+M,E);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case hc:return d=d.get(M.key===null?x:M.key)||null,l(v,d,M,E);case Lo:return d=d.get(M.key===null?x:M.key)||null,c(v,d,M,E);case Kr:var w=M._init;return p(d,v,x,w(M._payload),E)}if(ja(M)||La(M))return d=d.get(x)||null,u(v,d,M,E,null);Sc(v,M)}return null}function m(d,v,x,M){for(var E=null,w=null,y=v,S=v=0,C=null;y!==null&&S<x.length;S++){y.index>S?(C=y,y=null):C=y.sibling;var R=h(d,y,x[S],M);if(R===null){y===null&&(y=C);break}n&&y&&R.alternate===null&&e(d,y),v=s(R,v,S),w===null?E=R:w.sibling=R,w=R,y=C}if(S===x.length)return t(d,y),Vt&&Os(d,S),E;if(y===null){for(;S<x.length;S++)y=f(d,x[S],M),y!==null&&(v=s(y,v,S),w===null?E=y:w.sibling=y,w=y);return Vt&&Os(d,S),E}for(y=i(d,y);S<x.length;S++)C=p(y,d,S,x[S],M),C!==null&&(n&&C.alternate!==null&&y.delete(C.key===null?S:C.key),v=s(C,v,S),w===null?E=C:w.sibling=C,w=C);return n&&y.forEach(function(I){return e(d,I)}),Vt&&Os(d,S),E}function _(d,v,x,M){var E=La(x);if(typeof E!="function")throw Error(Ae(150));if(x=E.call(x),x==null)throw Error(Ae(151));for(var w=E=null,y=v,S=v=0,C=null,R=x.next();y!==null&&!R.done;S++,R=x.next()){y.index>S?(C=y,y=null):C=y.sibling;var I=h(d,y,R.value,M);if(I===null){y===null&&(y=C);break}n&&y&&I.alternate===null&&e(d,y),v=s(I,v,S),w===null?E=I:w.sibling=I,w=I,y=C}if(R.done)return t(d,y),Vt&&Os(d,S),E;if(y===null){for(;!R.done;S++,R=x.next())R=f(d,R.value,M),R!==null&&(v=s(R,v,S),w===null?E=R:w.sibling=R,w=R);return Vt&&Os(d,S),E}for(y=i(d,y);!R.done;S++,R=x.next())R=p(y,d,S,R.value,M),R!==null&&(n&&R.alternate!==null&&y.delete(R.key===null?S:R.key),v=s(R,v,S),w===null?E=R:w.sibling=R,w=R);return n&&y.forEach(function(D){return e(d,D)}),Vt&&Os(d,S),E}function g(d,v,x,M){if(typeof x=="object"&&x!==null&&x.type===Io&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case hc:e:{for(var E=x.key,w=v;w!==null;){if(w.key===E){if(E=x.type,E===Io){if(w.tag===7){t(d,w.sibling),v=r(w,x.props.children),v.return=d,d=v;break e}}else if(w.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Kr&&pg(E)===w.type){t(d,w.sibling),v=r(w,x.props),v.ref=Fa(d,w,x),v.return=d,d=v;break e}t(d,w);break}else e(d,w);w=w.sibling}x.type===Io?(v=Xs(x.props.children,d.mode,M,x.key),v.return=d,d=v):(M=Tu(x.type,x.key,x.props,null,d.mode,M),M.ref=Fa(d,v,x),M.return=d,d=M)}return o(d);case Lo:e:{for(w=x.key;v!==null;){if(v.key===w)if(v.tag===4&&v.stateNode.containerInfo===x.containerInfo&&v.stateNode.implementation===x.implementation){t(d,v.sibling),v=r(v,x.children||[]),v.return=d,d=v;break e}else{t(d,v);break}else e(d,v);v=v.sibling}v=mf(x,d.mode,M),v.return=d,d=v}return o(d);case Kr:return w=x._init,g(d,v,w(x._payload),M)}if(ja(x))return m(d,v,x,M);if(La(x))return _(d,v,x,M);Sc(d,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,v!==null&&v.tag===6?(t(d,v.sibling),v=r(v,x),v.return=d,d=v):(t(d,v),v=pf(x,d.mode,M),v.return=d,d=v),o(d)):t(d,v)}return g}var aa=Ox(!0),kx=Ox(!1),Ku=Es(null),Zu=null,Bo=null,xm=null;function ym(){xm=Bo=Zu=null}function Mm(n){var e=Ku.current;Gt(Ku),n._currentValue=e}function Hd(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function Zo(n,e){Zu=n,xm=Bo=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(ri=!0),n.firstContext=null)}function Ii(n){var e=n._currentValue;if(xm!==n)if(n={context:n,memoizedValue:e,next:null},Bo===null){if(Zu===null)throw Error(Ae(308));Bo=n,Zu.dependencies={lanes:0,firstContext:n}}else Bo=Bo.next=n;return e}var Gs=null;function Sm(n){Gs===null?Gs=[n]:Gs.push(n)}function zx(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,Sm(e)):(t.next=r.next,r.next=t),e.interleaved=t,Dr(n,i)}function Dr(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Zr=!1;function wm(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Bx(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Cr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function fs(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,Tt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Dr(n,t)}return r=i.interleaved,r===null?(e.next=e,Sm(i)):(e.next=r.next,r.next=e),i.interleaved=e,Dr(n,t)}function xu(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,lm(n,t)}}function mg(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function Ju(n,e,t,i){var r=n.updateQueue;Zr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,c=l.next;l.next=null,o===null?s=c:o.next=c,o=l;var u=n.alternate;u!==null&&(u=u.updateQueue,a=u.lastBaseUpdate,a!==o&&(a===null?u.firstBaseUpdate=c:a.next=c,u.lastBaseUpdate=l))}if(s!==null){var f=r.baseState;o=0,u=c=l=null,a=s;do{var h=a.lane,p=a.eventTime;if((i&h)===h){u!==null&&(u=u.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var m=n,_=a;switch(h=e,p=t,_.tag){case 1:if(m=_.payload,typeof m=="function"){f=m.call(p,f,h);break e}f=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=_.payload,h=typeof m=="function"?m.call(p,f,h):m,h==null)break e;f=Kt({},f,h);break e;case 2:Zr=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,h=r.effects,h===null?r.effects=[a]:h.push(a))}else p={eventTime:p,lane:h,tag:a.tag,payload:a.payload,callback:a.callback,next:null},u===null?(c=u=p,l=f):u=u.next=p,o|=h;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;h=a,a=h.next,h.next=null,r.lastBaseUpdate=h,r.shared.pending=null}}while(!0);if(u===null&&(l=f),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=u,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Qs|=o,n.lanes=o,n.memoizedState=f}}function gg(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(Ae(191,r));r.call(i)}}}var nc={},ur=Es(nc),Dl=Es(nc),Ul=Es(nc);function Vs(n){if(n===nc)throw Error(Ae(174));return n}function Em(n,e){switch(kt(Ul,e),kt(Dl,n),kt(ur,nc),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Md(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=Md(e,n)}Gt(ur),kt(ur,e)}function la(){Gt(ur),Gt(Dl),Gt(Ul)}function Hx(n){Vs(Ul.current);var e=Vs(ur.current),t=Md(e,n.type);e!==t&&(kt(Dl,n),kt(ur,t))}function Tm(n){Dl.current===n&&(Gt(ur),Gt(Dl))}var Xt=Es(0);function Qu(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var lf=[];function Am(){for(var n=0;n<lf.length;n++)lf[n]._workInProgressVersionPrimary=null;lf.length=0}var yu=kr.ReactCurrentDispatcher,cf=kr.ReactCurrentBatchConfig,Js=0,$t=null,fn=null,xn=null,ju=!1,pl=!1,Fl=0,OS=0;function In(){throw Error(Ae(321))}function bm(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Zi(n[t],e[t]))return!1;return!0}function Rm(n,e,t,i,r,s){if(Js=s,$t=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,yu.current=n===null||n.memoizedState===null?HS:GS,n=t(i,r),pl){s=0;do{if(pl=!1,Fl=0,25<=s)throw Error(Ae(301));s+=1,xn=fn=null,e.updateQueue=null,yu.current=VS,n=t(i,r)}while(pl)}if(yu.current=eh,e=fn!==null&&fn.next!==null,Js=0,xn=fn=$t=null,ju=!1,e)throw Error(Ae(300));return n}function Cm(){var n=Fl!==0;return Fl=0,n}function ir(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return xn===null?$t.memoizedState=xn=n:xn=xn.next=n,xn}function Ni(){if(fn===null){var n=$t.alternate;n=n!==null?n.memoizedState:null}else n=fn.next;var e=xn===null?$t.memoizedState:xn.next;if(e!==null)xn=e,fn=n;else{if(n===null)throw Error(Ae(310));fn=n,n={memoizedState:fn.memoizedState,baseState:fn.baseState,baseQueue:fn.baseQueue,queue:fn.queue,next:null},xn===null?$t.memoizedState=xn=n:xn=xn.next=n}return xn}function Ol(n,e){return typeof e=="function"?e(n):e}function uf(n){var e=Ni(),t=e.queue;if(t===null)throw Error(Ae(311));t.lastRenderedReducer=n;var i=fn,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,c=s;do{var u=c.lane;if((Js&u)===u)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:n(i,c.action);else{var f={lane:u,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=f,o=i):l=l.next=f,$t.lanes|=u,Qs|=u}c=c.next}while(c!==null&&c!==s);l===null?o=i:l.next=a,Zi(i,e.memoizedState)||(ri=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,$t.lanes|=s,Qs|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function hf(n){var e=Ni(),t=e.queue;if(t===null)throw Error(Ae(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);Zi(s,e.memoizedState)||(ri=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function Gx(){}function Vx(n,e){var t=$t,i=Ni(),r=e(),s=!Zi(i.memoizedState,r);if(s&&(i.memoizedState=r,ri=!0),i=i.queue,Pm(qx.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||xn!==null&&xn.memoizedState.tag&1){if(t.flags|=2048,kl(9,Xx.bind(null,t,i,r,e),void 0,null),yn===null)throw Error(Ae(349));Js&30||Wx(t,e,r)}return r}function Wx(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=$t.updateQueue,e===null?(e={lastEffect:null,stores:null},$t.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function Xx(n,e,t,i){e.value=t,e.getSnapshot=i,Yx(e)&&$x(n)}function qx(n,e,t){return t(function(){Yx(e)&&$x(n)})}function Yx(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Zi(n,t)}catch{return!0}}function $x(n){var e=Dr(n,1);e!==null&&Ki(e,n,1,-1)}function vg(n){var e=ir();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ol,lastRenderedState:n},e.queue=n,n=n.dispatch=BS.bind(null,$t,n),[e.memoizedState,n]}function kl(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=$t.updateQueue,e===null?(e={lastEffect:null,stores:null},$t.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function Kx(){return Ni().memoizedState}function Mu(n,e,t,i){var r=ir();$t.flags|=n,r.memoizedState=kl(1|e,t,void 0,i===void 0?null:i)}function Ch(n,e,t,i){var r=Ni();i=i===void 0?null:i;var s=void 0;if(fn!==null){var o=fn.memoizedState;if(s=o.destroy,i!==null&&bm(i,o.deps)){r.memoizedState=kl(e,t,s,i);return}}$t.flags|=n,r.memoizedState=kl(1|e,t,s,i)}function _g(n,e){return Mu(8390656,8,n,e)}function Pm(n,e){return Ch(2048,8,n,e)}function Zx(n,e){return Ch(4,2,n,e)}function Jx(n,e){return Ch(4,4,n,e)}function Qx(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function jx(n,e,t){return t=t!=null?t.concat([n]):null,Ch(4,4,Qx.bind(null,e,n),t)}function Lm(){}function ey(n,e){var t=Ni();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&bm(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function ty(n,e){var t=Ni();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&bm(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function ny(n,e,t){return Js&21?(Zi(t,e)||(t=ax(),$t.lanes|=t,Qs|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,ri=!0),n.memoizedState=t)}function kS(n,e){var t=Nt;Nt=t!==0&&4>t?t:4,n(!0);var i=cf.transition;cf.transition={};try{n(!1),e()}finally{Nt=t,cf.transition=i}}function iy(){return Ni().memoizedState}function zS(n,e,t){var i=ps(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},ry(n))sy(e,t);else if(t=zx(n,e,t,i),t!==null){var r=$n();Ki(t,n,i,r),oy(t,e,i)}}function BS(n,e,t){var i=ps(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(ry(n))sy(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,Zi(a,o)){var l=e.interleaved;l===null?(r.next=r,Sm(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=zx(n,e,r,i),t!==null&&(r=$n(),Ki(t,n,i,r),oy(t,e,i))}}function ry(n){var e=n.alternate;return n===$t||e!==null&&e===$t}function sy(n,e){pl=ju=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function oy(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,lm(n,t)}}var eh={readContext:Ii,useCallback:In,useContext:In,useEffect:In,useImperativeHandle:In,useInsertionEffect:In,useLayoutEffect:In,useMemo:In,useReducer:In,useRef:In,useState:In,useDebugValue:In,useDeferredValue:In,useTransition:In,useMutableSource:In,useSyncExternalStore:In,useId:In,unstable_isNewReconciler:!1},HS={readContext:Ii,useCallback:function(n,e){return ir().memoizedState=[n,e===void 0?null:e],n},useContext:Ii,useEffect:_g,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,Mu(4194308,4,Qx.bind(null,e,n),t)},useLayoutEffect:function(n,e){return Mu(4194308,4,n,e)},useInsertionEffect:function(n,e){return Mu(4,2,n,e)},useMemo:function(n,e){var t=ir();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=ir();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=zS.bind(null,$t,n),[i.memoizedState,n]},useRef:function(n){var e=ir();return n={current:n},e.memoizedState=n},useState:vg,useDebugValue:Lm,useDeferredValue:function(n){return ir().memoizedState=n},useTransition:function(){var n=vg(!1),e=n[0];return n=kS.bind(null,n[1]),ir().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=$t,r=ir();if(Vt){if(t===void 0)throw Error(Ae(407));t=t()}else{if(t=e(),yn===null)throw Error(Ae(349));Js&30||Wx(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,_g(qx.bind(null,i,s,n),[n]),i.flags|=2048,kl(9,Xx.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=ir(),e=yn.identifierPrefix;if(Vt){var t=br,i=Ar;t=(i&~(1<<32-$i(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=Fl++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=OS++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},GS={readContext:Ii,useCallback:ey,useContext:Ii,useEffect:Pm,useImperativeHandle:jx,useInsertionEffect:Zx,useLayoutEffect:Jx,useMemo:ty,useReducer:uf,useRef:Kx,useState:function(){return uf(Ol)},useDebugValue:Lm,useDeferredValue:function(n){var e=Ni();return ny(e,fn.memoizedState,n)},useTransition:function(){var n=uf(Ol)[0],e=Ni().memoizedState;return[n,e]},useMutableSource:Gx,useSyncExternalStore:Vx,useId:iy,unstable_isNewReconciler:!1},VS={readContext:Ii,useCallback:ey,useContext:Ii,useEffect:Pm,useImperativeHandle:jx,useInsertionEffect:Zx,useLayoutEffect:Jx,useMemo:ty,useReducer:hf,useRef:Kx,useState:function(){return hf(Ol)},useDebugValue:Lm,useDeferredValue:function(n){var e=Ni();return fn===null?e.memoizedState=n:ny(e,fn.memoizedState,n)},useTransition:function(){var n=hf(Ol)[0],e=Ni().memoizedState;return[n,e]},useMutableSource:Gx,useSyncExternalStore:Vx,useId:iy,unstable_isNewReconciler:!1};function zi(n,e){if(n&&n.defaultProps){e=Kt({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function Gd(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Kt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Ph={isMounted:function(n){return(n=n._reactInternals)?oo(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=$n(),r=ps(n),s=Cr(i,r);s.payload=e,t!=null&&(s.callback=t),e=fs(n,s,r),e!==null&&(Ki(e,n,r,i),xu(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=$n(),r=ps(n),s=Cr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=fs(n,s,r),e!==null&&(Ki(e,n,r,i),xu(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=$n(),i=ps(n),r=Cr(t,i);r.tag=2,e!=null&&(r.callback=e),e=fs(n,r,i),e!==null&&(Ki(e,n,i,t),xu(e,n,i))}};function xg(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!Pl(t,i)||!Pl(r,s):!0}function ay(n,e,t){var i=!1,r=vs,s=e.contextType;return typeof s=="object"&&s!==null?s=Ii(s):(r=ai(e)?Ks:Bn.current,i=e.contextTypes,s=(i=i!=null)?sa(n,r):vs),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Ph,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function yg(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&Ph.enqueueReplaceState(e,e.state,null)}function Vd(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},wm(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Ii(s):(s=ai(e)?Ks:Bn.current,r.context=sa(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Gd(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Ph.enqueueReplaceState(r,r.state,null),Ju(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function ca(n,e){try{var t="",i=e;do t+=vM(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function ff(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function Wd(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var WS=typeof WeakMap=="function"?WeakMap:Map;function ly(n,e,t){t=Cr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){nh||(nh=!0,ep=i),Wd(n,e)},t}function cy(n,e,t){t=Cr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){Wd(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){Wd(n,e),typeof i!="function"&&(ds===null?ds=new Set([this]):ds.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function Mg(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new WS;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=rw.bind(null,n,e,t),e.then(n,n))}function Sg(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function wg(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=Cr(-1,1),e.tag=2,fs(t,e,1))),t.lanes|=1),n)}var XS=kr.ReactCurrentOwner,ri=!1;function qn(n,e,t,i){e.child=n===null?kx(e,null,t,i):aa(e,n.child,t,i)}function Eg(n,e,t,i,r){t=t.render;var s=e.ref;return Zo(e,r),i=Rm(n,e,t,i,s,r),t=Cm(),n!==null&&!ri?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Ur(n,e,r)):(Vt&&t&&gm(e),e.flags|=1,qn(n,e,i,r),e.child)}function Tg(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!zm(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,uy(n,e,s,i,r)):(n=Tu(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:Pl,t(o,i)&&n.ref===e.ref)return Ur(n,e,r)}return e.flags|=1,n=ms(s,i),n.ref=e.ref,n.return=e,e.child=n}function uy(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(Pl(s,i)&&n.ref===e.ref)if(ri=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(ri=!0);else return e.lanes=n.lanes,Ur(n,e,r)}return Xd(n,e,t,i,r)}function hy(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},kt(Go,fi),fi|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,kt(Go,fi),fi|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,kt(Go,fi),fi|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,kt(Go,fi),fi|=i;return qn(n,e,r,t),e.child}function fy(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function Xd(n,e,t,i,r){var s=ai(t)?Ks:Bn.current;return s=sa(e,s),Zo(e,r),t=Rm(n,e,t,i,s,r),i=Cm(),n!==null&&!ri?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Ur(n,e,r)):(Vt&&i&&gm(e),e.flags|=1,qn(n,e,t,r),e.child)}function Ag(n,e,t,i,r){if(ai(t)){var s=!0;qu(e)}else s=!1;if(Zo(e,r),e.stateNode===null)Su(n,e),ay(e,t,i),Vd(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,c=t.contextType;typeof c=="object"&&c!==null?c=Ii(c):(c=ai(t)?Ks:Bn.current,c=sa(e,c));var u=t.getDerivedStateFromProps,f=typeof u=="function"||typeof o.getSnapshotBeforeUpdate=="function";f||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==c)&&yg(e,o,i,c),Zr=!1;var h=e.memoizedState;o.state=h,Ju(e,i,o,r),l=e.memoizedState,a!==i||h!==l||oi.current||Zr?(typeof u=="function"&&(Gd(e,t,u,i),l=e.memoizedState),(a=Zr||xg(e,t,a,i,h,l,c))?(f||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=c,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,Bx(n,e),a=e.memoizedProps,c=e.type===e.elementType?a:zi(e.type,a),o.props=c,f=e.pendingProps,h=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=Ii(l):(l=ai(t)?Ks:Bn.current,l=sa(e,l));var p=t.getDerivedStateFromProps;(u=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==f||h!==l)&&yg(e,o,i,l),Zr=!1,h=e.memoizedState,o.state=h,Ju(e,i,o,r);var m=e.memoizedState;a!==f||h!==m||oi.current||Zr?(typeof p=="function"&&(Gd(e,t,p,i),m=e.memoizedState),(c=Zr||xg(e,t,c,i,h,m,l)||!1)?(u||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,m,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,m,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),o.props=i,o.state=m,o.context=l,i=c):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=1024),i=!1)}return qd(n,e,t,i,s,r)}function qd(n,e,t,i,r,s){fy(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&hg(e,t,!1),Ur(n,e,s);i=e.stateNode,XS.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=aa(e,n.child,null,s),e.child=aa(e,null,a,s)):qn(n,e,a,s),e.memoizedState=i.state,r&&hg(e,t,!0),e.child}function dy(n){var e=n.stateNode;e.pendingContext?ug(n,e.pendingContext,e.pendingContext!==e.context):e.context&&ug(n,e.context,!1),Em(n,e.containerInfo)}function bg(n,e,t,i,r){return oa(),_m(r),e.flags|=256,qn(n,e,t,i),e.child}var Yd={dehydrated:null,treeContext:null,retryLane:0};function $d(n){return{baseLanes:n,cachePool:null,transitions:null}}function py(n,e,t){var i=e.pendingProps,r=Xt.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),kt(Xt,r&1),n===null)return Bd(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Nh(o,i,0,null),n=Xs(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=$d(t),e.memoizedState=Yd,n):Im(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return qS(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=ms(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=ms(a,s):(s=Xs(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?$d(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=Yd,i}return s=n.child,n=s.sibling,i=ms(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function Im(n,e){return e=Nh({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function wc(n,e,t,i){return i!==null&&_m(i),aa(e,n.child,null,t),n=Im(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function qS(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=ff(Error(Ae(422))),wc(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Nh({mode:"visible",children:i.children},r,0,null),s=Xs(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&aa(e,n.child,null,o),e.child.memoizedState=$d(o),e.memoizedState=Yd,s);if(!(e.mode&1))return wc(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(Ae(419)),i=ff(s,i,void 0),wc(n,e,o,i)}if(a=(o&n.childLanes)!==0,ri||a){if(i=yn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Dr(n,r),Ki(i,n,r,-1))}return km(),i=ff(Error(Ae(421))),wc(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=sw.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,xi=hs(r.nextSibling),yi=e,Vt=!0,Gi=null,n!==null&&(Ai[bi++]=Ar,Ai[bi++]=br,Ai[bi++]=Zs,Ar=n.id,br=n.overflow,Zs=e),e=Im(e,i.children),e.flags|=4096,e)}function Rg(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),Hd(n.return,e,t)}function df(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function my(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(qn(n,e,i.children,t),i=Xt.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Rg(n,t,e);else if(n.tag===19)Rg(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(kt(Xt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&Qu(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),df(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&Qu(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}df(e,!0,t,null,s);break;case"together":df(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Su(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function Ur(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),Qs|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(Ae(153));if(e.child!==null){for(n=e.child,t=ms(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=ms(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function YS(n,e,t){switch(e.tag){case 3:dy(e),oa();break;case 5:Hx(e);break;case 1:ai(e.type)&&qu(e);break;case 4:Em(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;kt(Ku,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(kt(Xt,Xt.current&1),e.flags|=128,null):t&e.child.childLanes?py(n,e,t):(kt(Xt,Xt.current&1),n=Ur(n,e,t),n!==null?n.sibling:null);kt(Xt,Xt.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return my(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),kt(Xt,Xt.current),i)break;return null;case 22:case 23:return e.lanes=0,hy(n,e,t)}return Ur(n,e,t)}var gy,Kd,vy,_y;gy=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Kd=function(){};vy=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,Vs(ur.current);var s=null;switch(t){case"input":r=vd(n,r),i=vd(n,i),s=[];break;case"select":r=Kt({},r,{value:void 0}),i=Kt({},i,{value:void 0}),s=[];break;case"textarea":r=yd(n,r),i=yd(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=Wu)}Sd(t,i);var o;t=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(wl.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(a=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(c,t)),t=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(wl.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&zt("scroll",n),s||a===l||(s=[])):(s=s||[]).push(c,l))}t&&(s=s||[]).push("style",t);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};_y=function(n,e,t,i){t!==i&&(e.flags|=4)};function Oa(n,e){if(!Vt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function Nn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function $S(n,e,t){var i=e.pendingProps;switch(vm(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Nn(e),null;case 1:return ai(e.type)&&Xu(),Nn(e),null;case 3:return i=e.stateNode,la(),Gt(oi),Gt(Bn),Am(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(Mc(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Gi!==null&&(ip(Gi),Gi=null))),Kd(n,e),Nn(e),null;case 5:Tm(e);var r=Vs(Ul.current);if(t=e.type,n!==null&&e.stateNode!=null)vy(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(Ae(166));return Nn(e),null}if(n=Vs(ur.current),Mc(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[ar]=e,i[Nl]=s,n=(e.mode&1)!==0,t){case"dialog":zt("cancel",i),zt("close",i);break;case"iframe":case"object":case"embed":zt("load",i);break;case"video":case"audio":for(r=0;r<tl.length;r++)zt(tl[r],i);break;case"source":zt("error",i);break;case"img":case"image":case"link":zt("error",i),zt("load",i);break;case"details":zt("toggle",i);break;case"input":O0(i,s),zt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},zt("invalid",i);break;case"textarea":z0(i,s),zt("invalid",i)}Sd(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&yc(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&yc(i.textContent,a,n),r=["children",""+a]):wl.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&zt("scroll",i)}switch(t){case"input":fc(i),k0(i,s,!0);break;case"textarea":fc(i),B0(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Wu)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=q_(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[ar]=e,n[Nl]=i,gy(n,e,!1,!1),e.stateNode=n;e:{switch(o=wd(t,i),t){case"dialog":zt("cancel",n),zt("close",n),r=i;break;case"iframe":case"object":case"embed":zt("load",n),r=i;break;case"video":case"audio":for(r=0;r<tl.length;r++)zt(tl[r],n);r=i;break;case"source":zt("error",n),r=i;break;case"img":case"image":case"link":zt("error",n),zt("load",n),r=i;break;case"details":zt("toggle",n),r=i;break;case"input":O0(n,i),r=vd(n,i),zt("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=Kt({},i,{value:void 0}),zt("invalid",n);break;case"textarea":z0(n,i),r=yd(n,i),zt("invalid",n);break;default:r=i}Sd(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?K_(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Y_(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&El(n,l):typeof l=="number"&&El(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(wl.hasOwnProperty(s)?l!=null&&s==="onScroll"&&zt("scroll",n):l!=null&&nm(n,s,l,o))}switch(t){case"input":fc(n),k0(n,i,!1);break;case"textarea":fc(n),B0(n);break;case"option":i.value!=null&&n.setAttribute("value",""+gs(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?qo(n,!!i.multiple,s,!1):i.defaultValue!=null&&qo(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=Wu)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Nn(e),null;case 6:if(n&&e.stateNode!=null)_y(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Ae(166));if(t=Vs(Ul.current),Vs(ur.current),Mc(e)){if(i=e.stateNode,t=e.memoizedProps,i[ar]=e,(s=i.nodeValue!==t)&&(n=yi,n!==null))switch(n.tag){case 3:yc(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&yc(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[ar]=e,e.stateNode=i}return Nn(e),null;case 13:if(Gt(Xt),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Vt&&xi!==null&&e.mode&1&&!(e.flags&128))Fx(),oa(),e.flags|=98560,s=!1;else if(s=Mc(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(Ae(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(Ae(317));s[ar]=e}else oa(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Nn(e),s=!1}else Gi!==null&&(ip(Gi),Gi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Xt.current&1?dn===0&&(dn=3):km())),e.updateQueue!==null&&(e.flags|=4),Nn(e),null);case 4:return la(),Kd(n,e),n===null&&Ll(e.stateNode.containerInfo),Nn(e),null;case 10:return Mm(e.type._context),Nn(e),null;case 17:return ai(e.type)&&Xu(),Nn(e),null;case 19:if(Gt(Xt),s=e.memoizedState,s===null)return Nn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Oa(s,!1);else{if(dn!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=Qu(n),o!==null){for(e.flags|=128,Oa(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return kt(Xt,Xt.current&1|2),e.child}n=n.sibling}s.tail!==null&&tn()>ua&&(e.flags|=128,i=!0,Oa(s,!1),e.lanes=4194304)}else{if(!i)if(n=Qu(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),Oa(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Vt)return Nn(e),null}else 2*tn()-s.renderingStartTime>ua&&t!==1073741824&&(e.flags|=128,i=!0,Oa(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=tn(),e.sibling=null,t=Xt.current,kt(Xt,i?t&1|2:t&1),e):(Nn(e),null);case 22:case 23:return Om(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?fi&1073741824&&(Nn(e),e.subtreeFlags&6&&(e.flags|=8192)):Nn(e),null;case 24:return null;case 25:return null}throw Error(Ae(156,e.tag))}function KS(n,e){switch(vm(e),e.tag){case 1:return ai(e.type)&&Xu(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return la(),Gt(oi),Gt(Bn),Am(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return Tm(e),null;case 13:if(Gt(Xt),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(Ae(340));oa()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Gt(Xt),null;case 4:return la(),null;case 10:return Mm(e.type._context),null;case 22:case 23:return Om(),null;case 24:return null;default:return null}}var Ec=!1,Fn=!1,ZS=typeof WeakSet=="function"?WeakSet:Set,Ve=null;function Ho(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){Jt(n,e,i)}else t.current=null}function Zd(n,e,t){try{t()}catch(i){Jt(n,e,i)}}var Cg=!1;function JS(n,e){if(Nd=Hu,n=wx(),mm(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,c=0,u=0,f=n,h=null;t:for(;;){for(var p;f!==t||r!==0&&f.nodeType!==3||(a=o+r),f!==s||i!==0&&f.nodeType!==3||(l=o+i),f.nodeType===3&&(o+=f.nodeValue.length),(p=f.firstChild)!==null;)h=f,f=p;for(;;){if(f===n)break t;if(h===t&&++c===r&&(a=o),h===s&&++u===i&&(l=o),(p=f.nextSibling)!==null)break;f=h,h=f.parentNode}f=p}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(Dd={focusedElem:n,selectionRange:t},Hu=!1,Ve=e;Ve!==null;)if(e=Ve,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,Ve=n;else for(;Ve!==null;){e=Ve;try{var m=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var _=m.memoizedProps,g=m.memoizedState,d=e.stateNode,v=d.getSnapshotBeforeUpdate(e.elementType===e.type?_:zi(e.type,_),g);d.__reactInternalSnapshotBeforeUpdate=v}break;case 3:var x=e.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Ae(163))}}catch(M){Jt(e,e.return,M)}if(n=e.sibling,n!==null){n.return=e.return,Ve=n;break}Ve=e.return}return m=Cg,Cg=!1,m}function ml(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&Zd(e,t,s)}r=r.next}while(r!==i)}}function Lh(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function Jd(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function xy(n){var e=n.alternate;e!==null&&(n.alternate=null,xy(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[ar],delete e[Nl],delete e[Od],delete e[NS],delete e[DS])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function yy(n){return n.tag===5||n.tag===3||n.tag===4}function Pg(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||yy(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Qd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Wu));else if(i!==4&&(n=n.child,n!==null))for(Qd(n,e,t),n=n.sibling;n!==null;)Qd(n,e,t),n=n.sibling}function jd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(jd(n,e,t),n=n.sibling;n!==null;)jd(n,e,t),n=n.sibling}var Sn=null,Bi=!1;function Hr(n,e,t){for(t=t.child;t!==null;)My(n,e,t),t=t.sibling}function My(n,e,t){if(cr&&typeof cr.onCommitFiberUnmount=="function")try{cr.onCommitFiberUnmount(wh,t)}catch{}switch(t.tag){case 5:Fn||Ho(t,e);case 6:var i=Sn,r=Bi;Sn=null,Hr(n,e,t),Sn=i,Bi=r,Sn!==null&&(Bi?(n=Sn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):Sn.removeChild(t.stateNode));break;case 18:Sn!==null&&(Bi?(n=Sn,t=t.stateNode,n.nodeType===8?of(n.parentNode,t):n.nodeType===1&&of(n,t),Rl(n)):of(Sn,t.stateNode));break;case 4:i=Sn,r=Bi,Sn=t.stateNode.containerInfo,Bi=!0,Hr(n,e,t),Sn=i,Bi=r;break;case 0:case 11:case 14:case 15:if(!Fn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&Zd(t,e,o),r=r.next}while(r!==i)}Hr(n,e,t);break;case 1:if(!Fn&&(Ho(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){Jt(t,e,a)}Hr(n,e,t);break;case 21:Hr(n,e,t);break;case 22:t.mode&1?(Fn=(i=Fn)||t.memoizedState!==null,Hr(n,e,t),Fn=i):Hr(n,e,t);break;default:Hr(n,e,t)}}function Lg(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new ZS),e.forEach(function(i){var r=ow.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function Ui(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:Sn=a.stateNode,Bi=!1;break e;case 3:Sn=a.stateNode.containerInfo,Bi=!0;break e;case 4:Sn=a.stateNode.containerInfo,Bi=!0;break e}a=a.return}if(Sn===null)throw Error(Ae(160));My(s,o,r),Sn=null,Bi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){Jt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Sy(e,n),e=e.sibling}function Sy(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Ui(e,n),er(n),i&4){try{ml(3,n,n.return),Lh(3,n)}catch(_){Jt(n,n.return,_)}try{ml(5,n,n.return)}catch(_){Jt(n,n.return,_)}}break;case 1:Ui(e,n),er(n),i&512&&t!==null&&Ho(t,t.return);break;case 5:if(Ui(e,n),er(n),i&512&&t!==null&&Ho(t,t.return),n.flags&32){var r=n.stateNode;try{El(r,"")}catch(_){Jt(n,n.return,_)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&W_(r,s),wd(a,o);var c=wd(a,s);for(o=0;o<l.length;o+=2){var u=l[o],f=l[o+1];u==="style"?K_(r,f):u==="dangerouslySetInnerHTML"?Y_(r,f):u==="children"?El(r,f):nm(r,u,f,c)}switch(a){case"input":_d(r,s);break;case"textarea":X_(r,s);break;case"select":var h=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?qo(r,!!s.multiple,p,!1):h!==!!s.multiple&&(s.defaultValue!=null?qo(r,!!s.multiple,s.defaultValue,!0):qo(r,!!s.multiple,s.multiple?[]:"",!1))}r[Nl]=s}catch(_){Jt(n,n.return,_)}}break;case 6:if(Ui(e,n),er(n),i&4){if(n.stateNode===null)throw Error(Ae(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(_){Jt(n,n.return,_)}}break;case 3:if(Ui(e,n),er(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{Rl(e.containerInfo)}catch(_){Jt(n,n.return,_)}break;case 4:Ui(e,n),er(n);break;case 13:Ui(e,n),er(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Um=tn())),i&4&&Lg(n);break;case 22:if(u=t!==null&&t.memoizedState!==null,n.mode&1?(Fn=(c=Fn)||u,Ui(e,n),Fn=c):Ui(e,n),er(n),i&8192){if(c=n.memoizedState!==null,(n.stateNode.isHidden=c)&&!u&&n.mode&1)for(Ve=n,u=n.child;u!==null;){for(f=Ve=u;Ve!==null;){switch(h=Ve,p=h.child,h.tag){case 0:case 11:case 14:case 15:ml(4,h,h.return);break;case 1:Ho(h,h.return);var m=h.stateNode;if(typeof m.componentWillUnmount=="function"){i=h,t=h.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(_){Jt(i,t,_)}}break;case 5:Ho(h,h.return);break;case 22:if(h.memoizedState!==null){Ng(f);continue}}p!==null?(p.return=h,Ve=p):Ng(f)}u=u.sibling}e:for(u=null,f=n;;){if(f.tag===5){if(u===null){u=f;try{r=f.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=f.stateNode,l=f.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=$_("display",o))}catch(_){Jt(n,n.return,_)}}}else if(f.tag===6){if(u===null)try{f.stateNode.nodeValue=c?"":f.memoizedProps}catch(_){Jt(n,n.return,_)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===n)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===n)break e;for(;f.sibling===null;){if(f.return===null||f.return===n)break e;u===f&&(u=null),f=f.return}u===f&&(u=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:Ui(e,n),er(n),i&4&&Lg(n);break;case 21:break;default:Ui(e,n),er(n)}}function er(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(yy(t)){var i=t;break e}t=t.return}throw Error(Ae(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(El(r,""),i.flags&=-33);var s=Pg(n);jd(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=Pg(n);Qd(n,a,o);break;default:throw Error(Ae(161))}}catch(l){Jt(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function QS(n,e,t){Ve=n,wy(n)}function wy(n,e,t){for(var i=(n.mode&1)!==0;Ve!==null;){var r=Ve,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Ec;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||Fn;a=Ec;var c=Fn;if(Ec=o,(Fn=l)&&!c)for(Ve=r;Ve!==null;)o=Ve,l=o.child,o.tag===22&&o.memoizedState!==null?Dg(r):l!==null?(l.return=o,Ve=l):Dg(r);for(;s!==null;)Ve=s,wy(s),s=s.sibling;Ve=r,Ec=a,Fn=c}Ig(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Ve=s):Ig(n)}}function Ig(n){for(;Ve!==null;){var e=Ve;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Fn||Lh(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Fn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:zi(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&gg(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}gg(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var u=c.memoizedState;if(u!==null){var f=u.dehydrated;f!==null&&Rl(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Ae(163))}Fn||e.flags&512&&Jd(e)}catch(h){Jt(e,e.return,h)}}if(e===n){Ve=null;break}if(t=e.sibling,t!==null){t.return=e.return,Ve=t;break}Ve=e.return}}function Ng(n){for(;Ve!==null;){var e=Ve;if(e===n){Ve=null;break}var t=e.sibling;if(t!==null){t.return=e.return,Ve=t;break}Ve=e.return}}function Dg(n){for(;Ve!==null;){var e=Ve;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{Lh(4,e)}catch(l){Jt(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Jt(e,r,l)}}var s=e.return;try{Jd(e)}catch(l){Jt(e,s,l)}break;case 5:var o=e.return;try{Jd(e)}catch(l){Jt(e,o,l)}}}catch(l){Jt(e,e.return,l)}if(e===n){Ve=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Ve=a;break}Ve=e.return}}var jS=Math.ceil,th=kr.ReactCurrentDispatcher,Nm=kr.ReactCurrentOwner,Li=kr.ReactCurrentBatchConfig,Tt=0,yn=null,un=null,Tn=0,fi=0,Go=Es(0),dn=0,zl=null,Qs=0,Ih=0,Dm=0,gl=null,ti=null,Um=0,ua=1/0,wr=null,nh=!1,ep=null,ds=null,Tc=!1,is=null,ih=0,vl=0,tp=null,wu=-1,Eu=0;function $n(){return Tt&6?tn():wu!==-1?wu:wu=tn()}function ps(n){return n.mode&1?Tt&2&&Tn!==0?Tn&-Tn:FS.transition!==null?(Eu===0&&(Eu=ax()),Eu):(n=Nt,n!==0||(n=window.event,n=n===void 0?16:px(n.type)),n):1}function Ki(n,e,t,i){if(50<vl)throw vl=0,tp=null,Error(Ae(185));jl(n,t,i),(!(Tt&2)||n!==yn)&&(n===yn&&(!(Tt&2)&&(Ih|=t),dn===4&&jr(n,Tn)),li(n,i),t===1&&Tt===0&&!(e.mode&1)&&(ua=tn()+500,Rh&&Ts()))}function li(n,e){var t=n.callbackNode;FM(n,e);var i=Bu(n,n===yn?Tn:0);if(i===0)t!==null&&V0(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&V0(t),e===1)n.tag===0?US(Ug.bind(null,n)):Nx(Ug.bind(null,n)),LS(function(){!(Tt&6)&&Ts()}),t=null;else{switch(lx(i)){case 1:t=am;break;case 4:t=sx;break;case 16:t=zu;break;case 536870912:t=ox;break;default:t=zu}t=Ly(t,Ey.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function Ey(n,e){if(wu=-1,Eu=0,Tt&6)throw Error(Ae(327));var t=n.callbackNode;if(Jo()&&n.callbackNode!==t)return null;var i=Bu(n,n===yn?Tn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=rh(n,i);else{e=i;var r=Tt;Tt|=2;var s=Ay();(yn!==n||Tn!==e)&&(wr=null,ua=tn()+500,Ws(n,e));do try{nw();break}catch(a){Ty(n,a)}while(!0);ym(),th.current=s,Tt=r,un!==null?e=0:(yn=null,Tn=0,e=dn)}if(e!==0){if(e===2&&(r=Rd(n),r!==0&&(i=r,e=np(n,r))),e===1)throw t=zl,Ws(n,0),jr(n,i),li(n,tn()),t;if(e===6)jr(n,i);else{if(r=n.current.alternate,!(i&30)&&!ew(r)&&(e=rh(n,i),e===2&&(s=Rd(n),s!==0&&(i=s,e=np(n,s))),e===1))throw t=zl,Ws(n,0),jr(n,i),li(n,tn()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(Ae(345));case 2:ks(n,ti,wr);break;case 3:if(jr(n,i),(i&130023424)===i&&(e=Um+500-tn(),10<e)){if(Bu(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){$n(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=Fd(ks.bind(null,n,ti,wr),e);break}ks(n,ti,wr);break;case 4:if(jr(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-$i(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=tn()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*jS(i/1960))-i,10<i){n.timeoutHandle=Fd(ks.bind(null,n,ti,wr),i);break}ks(n,ti,wr);break;case 5:ks(n,ti,wr);break;default:throw Error(Ae(329))}}}return li(n,tn()),n.callbackNode===t?Ey.bind(null,n):null}function np(n,e){var t=gl;return n.current.memoizedState.isDehydrated&&(Ws(n,e).flags|=256),n=rh(n,e),n!==2&&(e=ti,ti=t,e!==null&&ip(e)),n}function ip(n){ti===null?ti=n:ti.push.apply(ti,n)}function ew(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Zi(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function jr(n,e){for(e&=~Dm,e&=~Ih,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-$i(e),i=1<<t;n[t]=-1,e&=~i}}function Ug(n){if(Tt&6)throw Error(Ae(327));Jo();var e=Bu(n,0);if(!(e&1))return li(n,tn()),null;var t=rh(n,e);if(n.tag!==0&&t===2){var i=Rd(n);i!==0&&(e=i,t=np(n,i))}if(t===1)throw t=zl,Ws(n,0),jr(n,e),li(n,tn()),t;if(t===6)throw Error(Ae(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,ks(n,ti,wr),li(n,tn()),null}function Fm(n,e){var t=Tt;Tt|=1;try{return n(e)}finally{Tt=t,Tt===0&&(ua=tn()+500,Rh&&Ts())}}function js(n){is!==null&&is.tag===0&&!(Tt&6)&&Jo();var e=Tt;Tt|=1;var t=Li.transition,i=Nt;try{if(Li.transition=null,Nt=1,n)return n()}finally{Nt=i,Li.transition=t,Tt=e,!(Tt&6)&&Ts()}}function Om(){fi=Go.current,Gt(Go)}function Ws(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,PS(t)),un!==null)for(t=un.return;t!==null;){var i=t;switch(vm(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Xu();break;case 3:la(),Gt(oi),Gt(Bn),Am();break;case 5:Tm(i);break;case 4:la();break;case 13:Gt(Xt);break;case 19:Gt(Xt);break;case 10:Mm(i.type._context);break;case 22:case 23:Om()}t=t.return}if(yn=n,un=n=ms(n.current,null),Tn=fi=e,dn=0,zl=null,Dm=Ih=Qs=0,ti=gl=null,Gs!==null){for(e=0;e<Gs.length;e++)if(t=Gs[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}Gs=null}return n}function Ty(n,e){do{var t=un;try{if(ym(),yu.current=eh,ju){for(var i=$t.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}ju=!1}if(Js=0,xn=fn=$t=null,pl=!1,Fl=0,Nm.current=null,t===null||t.return===null){dn=1,zl=e,un=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=Tn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,u=a,f=u.tag;if(!(u.mode&1)&&(f===0||f===11||f===15)){var h=u.alternate;h?(u.updateQueue=h.updateQueue,u.memoizedState=h.memoizedState,u.lanes=h.lanes):(u.updateQueue=null,u.memoizedState=null)}var p=Sg(o);if(p!==null){p.flags&=-257,wg(p,o,a,s,e),p.mode&1&&Mg(s,c,e),e=p,l=c;var m=e.updateQueue;if(m===null){var _=new Set;_.add(l),e.updateQueue=_}else m.add(l);break e}else{if(!(e&1)){Mg(s,c,e),km();break e}l=Error(Ae(426))}}else if(Vt&&a.mode&1){var g=Sg(o);if(g!==null){!(g.flags&65536)&&(g.flags|=256),wg(g,o,a,s,e),_m(ca(l,a));break e}}s=l=ca(l,a),dn!==4&&(dn=2),gl===null?gl=[s]:gl.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var d=ly(s,l,e);mg(s,d);break e;case 1:a=l;var v=s.type,x=s.stateNode;if(!(s.flags&128)&&(typeof v.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(ds===null||!ds.has(x)))){s.flags|=65536,e&=-e,s.lanes|=e;var M=cy(s,a,e);mg(s,M);break e}}s=s.return}while(s!==null)}Ry(t)}catch(E){e=E,un===t&&t!==null&&(un=t=t.return);continue}break}while(!0)}function Ay(){var n=th.current;return th.current=eh,n===null?eh:n}function km(){(dn===0||dn===3||dn===2)&&(dn=4),yn===null||!(Qs&268435455)&&!(Ih&268435455)||jr(yn,Tn)}function rh(n,e){var t=Tt;Tt|=2;var i=Ay();(yn!==n||Tn!==e)&&(wr=null,Ws(n,e));do try{tw();break}catch(r){Ty(n,r)}while(!0);if(ym(),Tt=t,th.current=i,un!==null)throw Error(Ae(261));return yn=null,Tn=0,dn}function tw(){for(;un!==null;)by(un)}function nw(){for(;un!==null&&!bM();)by(un)}function by(n){var e=Py(n.alternate,n,fi);n.memoizedProps=n.pendingProps,e===null?Ry(n):un=e,Nm.current=null}function Ry(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=KS(t,e),t!==null){t.flags&=32767,un=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{dn=6,un=null;return}}else if(t=$S(t,e,fi),t!==null){un=t;return}if(e=e.sibling,e!==null){un=e;return}un=e=n}while(e!==null);dn===0&&(dn=5)}function ks(n,e,t){var i=Nt,r=Li.transition;try{Li.transition=null,Nt=1,iw(n,e,t,i)}finally{Li.transition=r,Nt=i}return null}function iw(n,e,t,i){do Jo();while(is!==null);if(Tt&6)throw Error(Ae(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(Ae(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(OM(n,s),n===yn&&(un=yn=null,Tn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Tc||(Tc=!0,Ly(zu,function(){return Jo(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=Li.transition,Li.transition=null;var o=Nt;Nt=1;var a=Tt;Tt|=4,Nm.current=null,JS(n,t),Sy(t,n),wS(Dd),Hu=!!Nd,Dd=Nd=null,n.current=t,QS(t),RM(),Tt=a,Nt=o,Li.transition=s}else n.current=t;if(Tc&&(Tc=!1,is=n,ih=r),s=n.pendingLanes,s===0&&(ds=null),LM(t.stateNode),li(n,tn()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(nh)throw nh=!1,n=ep,ep=null,n;return ih&1&&n.tag!==0&&Jo(),s=n.pendingLanes,s&1?n===tp?vl++:(vl=0,tp=n):vl=0,Ts(),null}function Jo(){if(is!==null){var n=lx(ih),e=Li.transition,t=Nt;try{if(Li.transition=null,Nt=16>n?16:n,is===null)var i=!1;else{if(n=is,is=null,ih=0,Tt&6)throw Error(Ae(331));var r=Tt;for(Tt|=4,Ve=n.current;Ve!==null;){var s=Ve,o=s.child;if(Ve.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(Ve=c;Ve!==null;){var u=Ve;switch(u.tag){case 0:case 11:case 15:ml(8,u,s)}var f=u.child;if(f!==null)f.return=u,Ve=f;else for(;Ve!==null;){u=Ve;var h=u.sibling,p=u.return;if(xy(u),u===c){Ve=null;break}if(h!==null){h.return=p,Ve=h;break}Ve=p}}}var m=s.alternate;if(m!==null){var _=m.child;if(_!==null){m.child=null;do{var g=_.sibling;_.sibling=null,_=g}while(_!==null)}}Ve=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Ve=o;else e:for(;Ve!==null;){if(s=Ve,s.flags&2048)switch(s.tag){case 0:case 11:case 15:ml(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,Ve=d;break e}Ve=s.return}}var v=n.current;for(Ve=v;Ve!==null;){o=Ve;var x=o.child;if(o.subtreeFlags&2064&&x!==null)x.return=o,Ve=x;else e:for(o=v;Ve!==null;){if(a=Ve,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Lh(9,a)}}catch(E){Jt(a,a.return,E)}if(a===o){Ve=null;break e}var M=a.sibling;if(M!==null){M.return=a.return,Ve=M;break e}Ve=a.return}}if(Tt=r,Ts(),cr&&typeof cr.onPostCommitFiberRoot=="function")try{cr.onPostCommitFiberRoot(wh,n)}catch{}i=!0}return i}finally{Nt=t,Li.transition=e}}return!1}function Fg(n,e,t){e=ca(t,e),e=ly(n,e,1),n=fs(n,e,1),e=$n(),n!==null&&(jl(n,1,e),li(n,e))}function Jt(n,e,t){if(n.tag===3)Fg(n,n,t);else for(;e!==null;){if(e.tag===3){Fg(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(ds===null||!ds.has(i))){n=ca(t,n),n=cy(e,n,1),e=fs(e,n,1),n=$n(),e!==null&&(jl(e,1,n),li(e,n));break}}e=e.return}}function rw(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=$n(),n.pingedLanes|=n.suspendedLanes&t,yn===n&&(Tn&t)===t&&(dn===4||dn===3&&(Tn&130023424)===Tn&&500>tn()-Um?Ws(n,0):Dm|=t),li(n,e)}function Cy(n,e){e===0&&(n.mode&1?(e=mc,mc<<=1,!(mc&130023424)&&(mc=4194304)):e=1);var t=$n();n=Dr(n,e),n!==null&&(jl(n,e,t),li(n,t))}function sw(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),Cy(n,t)}function ow(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(Ae(314))}i!==null&&i.delete(e),Cy(n,t)}var Py;Py=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||oi.current)ri=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return ri=!1,YS(n,e,t);ri=!!(n.flags&131072)}else ri=!1,Vt&&e.flags&1048576&&Dx(e,$u,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Su(n,e),n=e.pendingProps;var r=sa(e,Bn.current);Zo(e,t),r=Rm(null,e,i,n,r,t);var s=Cm();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,ai(i)?(s=!0,qu(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,wm(e),r.updater=Ph,e.stateNode=r,r._reactInternals=e,Vd(e,i,n,t),e=qd(null,e,i,!0,s,t)):(e.tag=0,Vt&&s&&gm(e),qn(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(Su(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=lw(i),n=zi(i,n),r){case 0:e=Xd(null,e,i,n,t);break e;case 1:e=Ag(null,e,i,n,t);break e;case 11:e=Eg(null,e,i,n,t);break e;case 14:e=Tg(null,e,i,zi(i.type,n),t);break e}throw Error(Ae(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:zi(i,r),Xd(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:zi(i,r),Ag(n,e,i,r,t);case 3:e:{if(dy(e),n===null)throw Error(Ae(387));i=e.pendingProps,s=e.memoizedState,r=s.element,Bx(n,e),Ju(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=ca(Error(Ae(423)),e),e=bg(n,e,i,t,r);break e}else if(i!==r){r=ca(Error(Ae(424)),e),e=bg(n,e,i,t,r);break e}else for(xi=hs(e.stateNode.containerInfo.firstChild),yi=e,Vt=!0,Gi=null,t=kx(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(oa(),i===r){e=Ur(n,e,t);break e}qn(n,e,i,t)}e=e.child}return e;case 5:return Hx(e),n===null&&Bd(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,Ud(i,r)?o=null:s!==null&&Ud(i,s)&&(e.flags|=32),fy(n,e),qn(n,e,o,t),e.child;case 6:return n===null&&Bd(e),null;case 13:return py(n,e,t);case 4:return Em(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=aa(e,null,i,t):qn(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:zi(i,r),Eg(n,e,i,r,t);case 7:return qn(n,e,e.pendingProps,t),e.child;case 8:return qn(n,e,e.pendingProps.children,t),e.child;case 12:return qn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,kt(Ku,i._currentValue),i._currentValue=o,s!==null)if(Zi(s.value,o)){if(s.children===r.children&&!oi.current){e=Ur(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Cr(-1,t&-t),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var u=c.pending;u===null?l.next=l:(l.next=u.next,u.next=l),c.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),Hd(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(Ae(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),Hd(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}qn(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Zo(e,t),r=Ii(r),i=i(r),e.flags|=1,qn(n,e,i,t),e.child;case 14:return i=e.type,r=zi(i,e.pendingProps),r=zi(i.type,r),Tg(n,e,i,r,t);case 15:return uy(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:zi(i,r),Su(n,e),e.tag=1,ai(i)?(n=!0,qu(e)):n=!1,Zo(e,t),ay(e,i,r),Vd(e,i,r,t),qd(null,e,i,!0,n,t);case 19:return my(n,e,t);case 22:return hy(n,e,t)}throw Error(Ae(156,e.tag))};function Ly(n,e){return rx(n,e)}function aw(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Pi(n,e,t,i){return new aw(n,e,t,i)}function zm(n){return n=n.prototype,!(!n||!n.isReactComponent)}function lw(n){if(typeof n=="function")return zm(n)?1:0;if(n!=null){if(n=n.$$typeof,n===rm)return 11;if(n===sm)return 14}return 2}function ms(n,e){var t=n.alternate;return t===null?(t=Pi(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function Tu(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")zm(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case Io:return Xs(t.children,r,s,e);case im:o=8,r|=8;break;case dd:return n=Pi(12,t,e,r|2),n.elementType=dd,n.lanes=s,n;case pd:return n=Pi(13,t,e,r),n.elementType=pd,n.lanes=s,n;case md:return n=Pi(19,t,e,r),n.elementType=md,n.lanes=s,n;case H_:return Nh(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case z_:o=10;break e;case B_:o=9;break e;case rm:o=11;break e;case sm:o=14;break e;case Kr:o=16,i=null;break e}throw Error(Ae(130,n==null?n:typeof n,""))}return e=Pi(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function Xs(n,e,t,i){return n=Pi(7,n,i,e),n.lanes=t,n}function Nh(n,e,t,i){return n=Pi(22,n,i,e),n.elementType=H_,n.lanes=t,n.stateNode={isHidden:!1},n}function pf(n,e,t){return n=Pi(6,n,null,e),n.lanes=t,n}function mf(n,e,t){return e=Pi(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function cw(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=$h(0),this.expirationTimes=$h(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=$h(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Bm(n,e,t,i,r,s,o,a,l){return n=new cw(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Pi(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},wm(s),n}function uw(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Lo,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function Iy(n){if(!n)return vs;n=n._reactInternals;e:{if(oo(n)!==n||n.tag!==1)throw Error(Ae(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(ai(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Ae(171))}if(n.tag===1){var t=n.type;if(ai(t))return Ix(n,t,e)}return e}function Ny(n,e,t,i,r,s,o,a,l){return n=Bm(t,i,!0,n,r,s,o,a,l),n.context=Iy(null),t=n.current,i=$n(),r=ps(t),s=Cr(i,r),s.callback=e??null,fs(t,s,r),n.current.lanes=r,jl(n,r,i),li(n,i),n}function Dh(n,e,t,i){var r=e.current,s=$n(),o=ps(r);return t=Iy(t),e.context===null?e.context=t:e.pendingContext=t,e=Cr(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=fs(r,e,o),n!==null&&(Ki(n,r,o,s),xu(n,r,o)),o}function sh(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Og(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function Hm(n,e){Og(n,e),(n=n.alternate)&&Og(n,e)}function hw(){return null}var Dy=typeof reportError=="function"?reportError:function(n){console.error(n)};function Gm(n){this._internalRoot=n}Uh.prototype.render=Gm.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(Ae(409));Dh(n,e,null,null)};Uh.prototype.unmount=Gm.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;js(function(){Dh(null,n,null,null)}),e[Nr]=null}};function Uh(n){this._internalRoot=n}Uh.prototype.unstable_scheduleHydration=function(n){if(n){var e=hx();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Qr.length&&e!==0&&e<Qr[t].priority;t++);Qr.splice(t,0,n),t===0&&dx(n)}};function Vm(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Fh(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function kg(){}function fw(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=sh(o);s.call(c)}}var o=Ny(e,i,n,0,null,!1,!1,"",kg);return n._reactRootContainer=o,n[Nr]=o.current,Ll(n.nodeType===8?n.parentNode:n),js(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=sh(l);a.call(c)}}var l=Bm(n,0,!1,null,null,!1,!1,"",kg);return n._reactRootContainer=l,n[Nr]=l.current,Ll(n.nodeType===8?n.parentNode:n),js(function(){Dh(e,l,t,i)}),l}function Oh(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=sh(o);a.call(l)}}Dh(e,o,n,r)}else o=fw(t,e,n,r,i);return sh(o)}cx=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=el(e.pendingLanes);t!==0&&(lm(e,t|1),li(e,tn()),!(Tt&6)&&(ua=tn()+500,Ts()))}break;case 13:js(function(){var i=Dr(n,1);if(i!==null){var r=$n();Ki(i,n,1,r)}}),Hm(n,1)}};cm=function(n){if(n.tag===13){var e=Dr(n,134217728);if(e!==null){var t=$n();Ki(e,n,134217728,t)}Hm(n,134217728)}};ux=function(n){if(n.tag===13){var e=ps(n),t=Dr(n,e);if(t!==null){var i=$n();Ki(t,n,e,i)}Hm(n,e)}};hx=function(){return Nt};fx=function(n,e){var t=Nt;try{return Nt=n,e()}finally{Nt=t}};Td=function(n,e,t){switch(e){case"input":if(_d(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=bh(i);if(!r)throw Error(Ae(90));V_(i),_d(i,r)}}}break;case"textarea":X_(n,t);break;case"select":e=t.value,e!=null&&qo(n,!!t.multiple,e,!1)}};Q_=Fm;j_=js;var dw={usingClientEntryPoint:!1,Events:[tc,Fo,bh,Z_,J_,Fm]},ka={findFiberByHostInstance:Hs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},pw={bundleType:ka.bundleType,version:ka.version,rendererPackageName:ka.rendererPackageName,rendererConfig:ka.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:kr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=nx(n),n===null?null:n.stateNode},findFiberByHostInstance:ka.findFiberByHostInstance||hw,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ac=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ac.isDisabled&&Ac.supportsFiber)try{wh=Ac.inject(pw),cr=Ac}catch{}}Si.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=dw;Si.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Vm(e))throw Error(Ae(200));return uw(n,e,null,t)};Si.createRoot=function(n,e){if(!Vm(n))throw Error(Ae(299));var t=!1,i="",r=Dy;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Bm(n,1,!1,null,null,t,!1,i,r),n[Nr]=e.current,Ll(n.nodeType===8?n.parentNode:n),new Gm(e)};Si.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(Ae(188)):(n=Object.keys(n).join(","),Error(Ae(268,n)));return n=nx(e),n=n===null?null:n.stateNode,n};Si.flushSync=function(n){return js(n)};Si.hydrate=function(n,e,t){if(!Fh(e))throw Error(Ae(200));return Oh(null,n,e,!0,t)};Si.hydrateRoot=function(n,e,t){if(!Vm(n))throw Error(Ae(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=Dy;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=Ny(e,null,n,1,t??null,r,!1,s,o),n[Nr]=e.current,Ll(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new Uh(e)};Si.render=function(n,e,t){if(!Fh(e))throw Error(Ae(200));return Oh(null,n,e,!1,t)};Si.unmountComponentAtNode=function(n){if(!Fh(n))throw Error(Ae(40));return n._reactRootContainer?(js(function(){Oh(null,null,n,!1,function(){n._reactRootContainer=null,n[Nr]=null})}),!0):!1};Si.unstable_batchedUpdates=Fm;Si.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!Fh(t))throw Error(Ae(200));if(n==null||n._reactInternals===void 0)throw Error(Ae(38));return Oh(n,e,t,!1,i)};Si.version="18.3.1-next-f1338f8080-20240426";function Uy(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Uy)}catch(n){console.error(n)}}Uy(),U_.exports=Si;var mw=U_.exports,Fy,zg=mw;Fy=zg.createRoot,zg.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Wm="187",gw=0,Bg=1,vw=2,Au=1,Oy=2,nl=3,eo=0,kn=1,Bt=2,qs=0,_l=1,oh=2,Hg=3,Gg=4,_w=5,Po=100,xw=101,yw=102,Mw=103,Sw=104,ww=200,Ew=201,Tw=202,Aw=203,ky=204,zy=205,bw=206,Rw=207,Cw=208,Pw=209,Lw=210,Iw=211,Nw=212,Dw=213,Uw=214,rp=0,sp=1,op=2,Bl=3,ap=4,lp=5,cp=6,up=7,kh=0,Fw=1,Ow=2,Pr=0,Xm=1,qm=2,Ym=3,zh=4,$m=5,Km=6,Zm=7,By=300,ha=301,Hl=302,gf=303,vf=304,Gl=1e3,Rr=1001,hp=1002,wn=1003,kw=1004,bc=1005,On=1006,_f=1007,rs=1008,ii=1009,Hy=1010,Gy=1011,Vl=1012,Jm=1013,hr=1014,Wi=1015,Kn=1016,Qm=1017,jm=1018,fa=1020,Vy=35902,Wy=35899,Xy=1021,qy=1022,Xi=1023,_s=1026,ss=1027,e0=1028,t0=1029,to=1030,n0=1031,i0=1033,bu=33776,Ru=33777,Cu=33778,Pu=33779,fp=35840,dp=35841,pp=35842,mp=35843,gp=36196,vp=37492,_p=37496,xp=37488,yp=37489,ah=37490,Mp=37491,Sp=37808,wp=37809,Ep=37810,Tp=37811,Ap=37812,bp=37813,Rp=37814,Cp=37815,Pp=37816,Lp=37817,Ip=37818,Np=37819,Dp=37820,Up=37821,Fp=36492,Op=36494,kp=36495,zp=36283,Bp=36284,lh=36285,Hp=36286,zw=3200,da=0,Bw=1,es="",di="srgb",ch="srgb-linear",uh="linear",Pt="srgb",xf=7680,Hw=519,Gw=512,Vw=513,Ww=514,Yy=515,Xw=516,qw=517,$y=518,Ky=519,Yw=35044,Lu=35048,Vg="300 es",qi=2e3,Wl=2001;function $w(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function hh(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Kw(){const n=hh("canvas");return n.style.display="block",n}const Wg={};function Xg(...n){const e="THREE."+n.shift();console.log(e,...n)}function Zy(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function lt(...n){n=Zy(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function At(...n){n=Zy(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Qo(...n){const e=n.join(" ");e in Wg||(Wg[e]=!0,lt(...n))}function Zw(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const Jw={[rp]:rp,[op]:cp,[ap]:ap,[Bl]:lp,[sp]:sp,[cp]:op,[up]:up,[lp]:Bl};class ao{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yf=Math.PI/180,Gp=180/Math.PI;function wa(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[t&63|128]+Dn[t>>8&255]+"-"+Dn[t>>16&255]+Dn[t>>24&255]+Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]).toLowerCase()}function gt(n,e,t){return Math.max(e,Math.min(t,n))}function Qw(n,e){return(n%e+e)%e}function Mf(n,e,t){return(1-t)*n+t*e}function jw(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function r0(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function eE(n,e){if(e.constructor===Float32Array)return n;const t=r0(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function tE(n,e){if(e.constructor===Float32Array)return n;const t=r0(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const T0=class T0{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};T0.prototype.isVector2=!0;let ve=T0;class Hn{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3],h=s[o+0],p=s[o+1],m=s[o+2],_=s[o+3];if(f!==_||l!==h||c!==p||u!==m){let g=l*h+c*p+u*m+f*_;g<0&&(h=-h,p=-p,m=-m,_=-_,g=-g);let d=1-a;if(g<.9995){const v=Math.acos(g),x=Math.sin(v);d=Math.sin(d*v)/x,a=Math.sin(a*v)/x,l=l*d+h*a,c=c*d+p*a,u=u*d+m*a,f=f*d+_*a}else{l=l*d+h*a,c=c*d+p*a,u=u*d+m*a,f=f*d+_*a;const v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[o],h=s[o+1],p=s[o+2],m=s[o+3];return e[t]=a*m+u*f+l*p-c*h,e[t+1]=l*m+u*h+c*f-a*p,e[t+2]=c*m+u*p+a*h-l*f,e[t+3]=u*m-a*f-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),f=a(s/2),h=l(i/2),p=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=h*u*f+c*p*m,this._y=c*p*f-h*u*m,this._z=c*u*m+h*p*f,this._w=c*u*f-h*p*m;break;case"YXZ":this._x=h*u*f+c*p*m,this._y=c*p*f-h*u*m,this._z=c*u*m-h*p*f,this._w=c*u*f+h*p*m;break;case"ZXY":this._x=h*u*f-c*p*m,this._y=c*p*f+h*u*m,this._z=c*u*m+h*p*f,this._w=c*u*f-h*p*m;break;case"ZYX":this._x=h*u*f-c*p*m,this._y=c*p*f+h*u*m,this._z=c*u*m-h*p*f,this._w=c*u*f+h*p*m;break;case"YZX":this._x=h*u*f+c*p*m,this._y=c*p*f+h*u*m,this._z=c*u*m-h*p*f,this._w=c*u*f-h*p*m;break;case"XZY":this._x=h*u*f-c*p*m,this._y=c*p*f-h*u*m,this._z=c*u*m+h*p*f,this._w=c*u*f+h*p*m;break;default:lt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=i+a+f;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>f){const p=2*Math.sqrt(1+i-a-f);this._w=(u-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>f){const p=2*Math.sqrt(1+a-i-f);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+f-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const A0=class A0{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qg.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*c+o*f-a*u,this.y=i+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Sf.copy(this).projectOnVector(e),this.sub(Sf)}reflect(e){return this.sub(Sf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};A0.prototype.isVector3=!0;let A=A0;const Sf=new A,qg=new Hn,b0=class b0{constructor(e,t,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],p=i[5],m=i[8],_=r[0],g=r[3],d=r[6],v=r[1],x=r[4],M=r[7],E=r[2],w=r[5],y=r[8];return s[0]=o*_+a*v+l*E,s[3]=o*g+a*x+l*w,s[6]=o*d+a*M+l*y,s[1]=c*_+u*v+f*E,s[4]=c*g+u*x+f*w,s[7]=c*d+u*M+f*y,s[2]=h*_+p*v+m*E,s[5]=h*g+p*x+m*w,s[8]=h*d+p*M+m*y,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*s,p=c*s-o*l,m=t*f+i*h+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return e[0]=f*_,e[1]=(r*c-u*i)*_,e[2]=(a*i-r*o)*_,e[3]=h*_,e[4]=(u*t-r*l)*_,e[5]=(r*s-a*t)*_,e[6]=p*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Qo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wf.makeScale(e,t)),this}rotate(e){return Qo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wf.makeRotation(-e)),this}translate(e,t){return Qo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};b0.prototype.isMatrix3=!0;let ct=b0;const wf=new ct,Yg=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$g=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nE(){const n={enabled:!0,workingColorSpace:ch,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Pt&&(r.r=Lr(r.r),r.g=Lr(r.g),r.b=Lr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pt&&(r.r=jo(r.r),r.g=jo(r.g),r.b=jo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===es?uh:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ch]:{primaries:e,whitePoint:i,transfer:uh,toXYZ:Yg,fromXYZ:$g,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:di},outputColorSpaceConfig:{drawingBufferColorSpace:di}},[di]:{primaries:e,whitePoint:i,transfer:Pt,toXYZ:Yg,fromXYZ:$g,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:di}}}),n}const Mt=nE();function Lr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function jo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ho;class iE{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ho===void 0&&(ho=hh("canvas")),ho.width=e.width,ho.height=e.height;const r=ho.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ho}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=hh("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Lr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Lr(t[i]/255)*255):t[i]=Lr(t[i]);return{data:t,width:e.width,height:e.height}}else return lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let rE=0;class s0{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rE++}),this.uuid=wa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ef(r[o].image)):s.push(Ef(r[o]))}else s=Ef(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Ef(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?iE.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(lt("Texture: Unable to serialize Texture."),{})}let sE=0;const Tf=new A;class zn extends ao{constructor(e=zn.DEFAULT_IMAGE,t=zn.DEFAULT_MAPPING,i=Rr,r=Rr,s=On,o=rs,a=Xi,l=ii,c=zn.DEFAULT_ANISOTROPY,u=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sE++}),this.uuid=wa(),this.name="",this.source=new s0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tf).x}get height(){return this.source.getSize(Tf).y}get depth(){return this.source.getSize(Tf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){lt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){lt(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==By)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gl:e.x=e.x-Math.floor(e.x);break;case Rr:e.x=e.x<0?0:1;break;case hp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gl:e.y=e.y-Math.floor(e.y);break;case Rr:e.y=e.y<0?0:1;break;case hp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=By;zn.DEFAULT_ANISOTROPY=1;const R0=class R0{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],p=l[5],m=l[9],_=l[2],g=l[6],d=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,M=(p+1)/2,E=(d+1)/2,w=(u+h)/4,y=(f+_)/4,S=(m+g)/4;return x>M&&x>E?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=w/i,s=y/i):M>E?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=w/r,s=S/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=y/s,r=S/s),this.set(i,r,s,t),this}let v=Math.sqrt((g-m)*(g-m)+(f-_)*(f-_)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(f-_)/v,this.z=(h-u)/v,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};R0.prototype.isVector4=!0;let Ht=R0;class oE extends ao{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new zn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:On,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new s0(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Zn extends oE{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Jy extends zn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=wn,this.minFilter=wn,this.wrapR=Rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class aE extends zn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=wn,this.minFilter=wn,this.wrapR=Rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Mh=class Mh{constructor(e,t,i,r,s,o,a,l,c,u,f,h,p,m,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,f,h,p,m,_,g)}set(e,t,i,r,s,o,a,l,c,u,f,h,p,m,_,g){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=h,d[3]=p,d[7]=m,d[11]=_,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Mh().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/fo.setFromMatrixColumn(e,0).length(),s=1/fo.setFromMatrixColumn(e,1).length(),o=1/fo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const h=o*u,p=o*f,m=a*u,_=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=p+m*c,t[5]=h-_*c,t[9]=-a*l,t[2]=_-h*c,t[6]=m+p*c,t[10]=o*l}else if(e.order==="YXZ"){const h=l*u,p=l*f,m=c*u,_=c*f;t[0]=h+_*a,t[4]=m*a-p,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=p*a-m,t[6]=_+h*a,t[10]=o*l}else if(e.order==="ZXY"){const h=l*u,p=l*f,m=c*u,_=c*f;t[0]=h-_*a,t[4]=-o*f,t[8]=m+p*a,t[1]=p+m*a,t[5]=o*u,t[9]=_-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const h=o*u,p=o*f,m=a*u,_=a*f;t[0]=l*u,t[4]=m*c-p,t[8]=h*c+_,t[1]=l*f,t[5]=_*c+h,t[9]=p*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const h=o*l,p=o*c,m=a*l,_=a*c;t[0]=l*u,t[4]=_-h*f,t[8]=m*f+p,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*f+m,t[10]=h-_*f}else if(e.order==="XZY"){const h=o*l,p=o*c,m=a*l,_=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+_,t[5]=o*u,t[9]=p*f-m,t[2]=m*f-p,t[6]=a*u,t[10]=_*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lE,e,cE)}lookAt(e,t,i){const r=this.elements;return ui.subVectors(e,t),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),Gr.crossVectors(i,ui),Gr.lengthSq()===0&&(Math.abs(i.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),Gr.crossVectors(i,ui)),Gr.normalize(),Rc.crossVectors(ui,Gr),r[0]=Gr.x,r[4]=Rc.x,r[8]=ui.x,r[1]=Gr.y,r[5]=Rc.y,r[9]=ui.y,r[2]=Gr.z,r[6]=Rc.z,r[10]=ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],p=i[13],m=i[2],_=i[6],g=i[10],d=i[14],v=i[3],x=i[7],M=i[11],E=i[15],w=r[0],y=r[4],S=r[8],C=r[12],R=r[1],I=r[5],D=r[9],H=r[13],N=r[2],Y=r[6],re=r[10],W=r[14],q=r[3],G=r[7],Z=r[11],j=r[15];return s[0]=o*w+a*R+l*N+c*q,s[4]=o*y+a*I+l*Y+c*G,s[8]=o*S+a*D+l*re+c*Z,s[12]=o*C+a*H+l*W+c*j,s[1]=u*w+f*R+h*N+p*q,s[5]=u*y+f*I+h*Y+p*G,s[9]=u*S+f*D+h*re+p*Z,s[13]=u*C+f*H+h*W+p*j,s[2]=m*w+_*R+g*N+d*q,s[6]=m*y+_*I+g*Y+d*G,s[10]=m*S+_*D+g*re+d*Z,s[14]=m*C+_*H+g*W+d*j,s[3]=v*w+x*R+M*N+E*q,s[7]=v*y+x*I+M*Y+E*G,s[11]=v*S+x*D+M*re+E*Z,s[15]=v*C+x*H+M*W+E*j,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],p=e[14],m=e[3],_=e[7],g=e[11],d=e[15],v=l*p-c*h,x=a*p-c*f,M=a*h-l*f,E=o*p-c*u,w=o*h-l*u,y=o*f-a*u;return t*(_*v-g*x+d*M)-i*(m*v-g*E+d*w)+r*(m*x-_*E+d*y)-s*(m*M-_*w+g*y)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(s*u-a*l)+r*(s*c-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],p=e[11],m=e[12],_=e[13],g=e[14],d=e[15],v=t*a-i*o,x=t*l-r*o,M=t*c-s*o,E=i*l-r*a,w=i*c-s*a,y=r*c-s*l,S=u*_-f*m,C=u*g-h*m,R=u*d-p*m,I=f*g-h*_,D=f*d-p*_,H=h*d-p*g,N=v*H-x*D+M*I+E*R-w*C+y*S;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const Y=1/N;return e[0]=(a*H-l*D+c*I)*Y,e[1]=(r*D-i*H-s*I)*Y,e[2]=(_*y-g*w+d*E)*Y,e[3]=(h*w-f*y-p*E)*Y,e[4]=(l*R-o*H-c*C)*Y,e[5]=(t*H-r*R+s*C)*Y,e[6]=(g*M-m*y-d*x)*Y,e[7]=(u*y-h*M+p*x)*Y,e[8]=(o*D-a*R+c*S)*Y,e[9]=(i*R-t*D-s*S)*Y,e[10]=(m*w-_*M+d*v)*Y,e[11]=(f*M-u*w-p*v)*Y,e[12]=(a*C-o*I-l*S)*Y,e[13]=(t*I-i*C+r*S)*Y,e[14]=(_*x-m*E-g*v)*Y,e[15]=(u*E-f*x+h*v)*Y,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,h=s*c,p=s*u,m=s*f,_=o*u,g=o*f,d=a*f,v=l*c,x=l*u,M=l*f,E=i.x,w=i.y,y=i.z;return r[0]=(1-(_+d))*E,r[1]=(p+M)*E,r[2]=(m-x)*E,r[3]=0,r[4]=(p-M)*w,r[5]=(1-(h+d))*w,r[6]=(g+v)*w,r[7]=0,r[8]=(m+x)*y,r[9]=(g-v)*y,r[10]=(1-(h+_))*y,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=fo.set(r[0],r[1],r[2]).length();const a=fo.set(r[4],r[5],r[6]).length(),l=fo.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Fi.copy(this);const c=1/o,u=1/a,f=1/l;return Fi.elements[0]*=c,Fi.elements[1]*=c,Fi.elements[2]*=c,Fi.elements[4]*=u,Fi.elements[5]*=u,Fi.elements[6]*=u,Fi.elements[8]*=f,Fi.elements[9]*=f,Fi.elements[10]*=f,t.setFromRotationMatrix(Fi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=qi,l=!1){const c=this.elements,u=2*s/(t-e),f=2*s/(i-r),h=(t+e)/(t-e),p=(i+r)/(i-r);let m,_;if(l)m=s/(o-s),_=o*s/(o-s);else if(a===qi)m=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===Wl)m=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=qi,l=!1){const c=this.elements,u=2/(t-e),f=2/(i-r),h=-(t+e)/(t-e),p=-(i+r)/(i-r);let m,_;if(l)m=1/(o-s),_=o/(o-s);else if(a===qi)m=-2/(o-s),_=-(o+s)/(o-s);else if(a===Wl)m=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Mh.prototype.isMatrix4=!0;let St=Mh;const fo=new A,Fi=new St,lE=new A(0,0,0),cE=new A(1,1,1),Gr=new A,Rc=new A,ui=new A,Kg=new St,Zg=new Hn;class Ji{constructor(e=0,t=0,i=0,r=Ji.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],h=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-gt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Kg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zg.setFromEuler(this),this.setFromQuaternion(Zg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ji.DEFAULT_ORDER="XYZ";class Qy{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let uE=0;const Jg=new A,po=new Hn,vr=new St,Cc=new A,za=new A,hE=new A,fE=new Hn,Qg=new A(1,0,0),jg=new A(0,1,0),ev=new A(0,0,1),tv={type:"added"},dE={type:"removed"},mo={type:"childadded",child:null},Af={type:"childremoved",child:null};class pn extends ao{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uE++}),this.uuid=wa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pn.DEFAULT_UP.clone();const e=new A,t=new Ji,i=new Hn,r=new A(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new St},normalMatrix:{value:new ct}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=pn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qy,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return po.setFromAxisAngle(e,t),this.quaternion.multiply(po),this}rotateOnWorldAxis(e,t){return po.setFromAxisAngle(e,t),this.quaternion.premultiply(po),this}rotateX(e){return this.rotateOnAxis(Qg,e)}rotateY(e){return this.rotateOnAxis(jg,e)}rotateZ(e){return this.rotateOnAxis(ev,e)}translateOnAxis(e,t){return Jg.copy(e).applyQuaternion(this.quaternion),this.position.add(Jg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qg,e)}translateY(e){return this.translateOnAxis(jg,e)}translateZ(e){return this.translateOnAxis(ev,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Cc.copy(e):Cc.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),za.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vr.lookAt(za,Cc,this.up):vr.lookAt(Cc,za,this.up),this.quaternion.setFromRotationMatrix(vr),r&&(vr.extractRotation(r.matrixWorld),po.setFromRotationMatrix(vr),this.quaternion.premultiply(po.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(At("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tv),mo.child=e,this.dispatchEvent(mo),mo.child=null):At("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dE),Af.child=e,this.dispatchEvent(Af),Af.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vr.multiply(e.parent.matrixWorld)),e.applyMatrix4(vr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tv),mo.child=e,this.dispatchEvent(mo),mo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,e,hE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,fE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}pn.DEFAULT_UP=new A(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Dt extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const pE={type:"move"};class bf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,i),d=this._getHandJoint(c,_);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,m=.005;c.inputState.pinching&&h>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(pE)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Dt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const jy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vr={h:0,s:0,l:0},Pc={h:0,s:0,l:0};function Rf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class be{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=di){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Mt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Mt.workingColorSpace){if(e=Qw(e,1),t=gt(t,0,1),i=gt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Rf(o,s,e+1/3),this.g=Rf(o,s,e),this.b=Rf(o,s,e-1/3)}return Mt.colorSpaceToWorking(this,r),this}setStyle(e,t=di){function i(s){s!==void 0&&parseFloat(s)<1&&lt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:lt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);lt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=di){const i=jy[e.toLowerCase()];return i!==void 0?this.setHex(i,t):lt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Lr(e.r),this.g=Lr(e.g),this.b=Lr(e.b),this}copyLinearToSRGB(e){return this.r=jo(e.r),this.g=jo(e.g),this.b=jo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=di){return Mt.workingToColorSpace(Un.copy(this),e),Math.round(gt(Un.r*255,0,255))*65536+Math.round(gt(Un.g*255,0,255))*256+Math.round(gt(Un.b*255,0,255))}getHexString(e=di){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.workingToColorSpace(Un.copy(this),t);const i=Un.r,r=Un.g,s=Un.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Mt.workingColorSpace){return Mt.workingToColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=di){Mt.workingToColorSpace(Un.copy(this),e);const t=Un.r,i=Un.g,r=Un.b;return e!==di?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Vr),this.setHSL(Vr.h+e,Vr.s+t,Vr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Vr),e.getHSL(Pc);const i=Mf(Vr.h,Pc.h,t),r=Mf(Vr.s,Pc.s,t),s=Mf(Vr.l,Pc.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Un=new be;be.NAMES=jy;class fh{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new be(e),this.density=t}clone(){return new fh(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class o0 extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ji,this.environmentIntensity=1,this.environmentRotation=new Ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Oi=new A,_r=new A,Cf=new A,xr=new A,go=new A,vo=new A,nv=new A,Pf=new A,Lf=new A,If=new A,Nf=new Ht,Df=new Ht,Uf=new Ht;class Vi{constructor(e=new A,t=new A,i=new A){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Oi.subVectors(e,t),r.cross(Oi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Oi.subVectors(r,t),_r.subVectors(i,t),Cf.subVectors(e,t);const o=Oi.dot(Oi),a=Oi.dot(_r),l=Oi.dot(Cf),c=_r.dot(_r),u=_r.dot(Cf),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;const h=1/f,p=(c*l-a*u)*h,m=(o*u-a*l)*h;return s.set(1-p-m,m,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,xr)===null?!1:xr.x>=0&&xr.y>=0&&xr.x+xr.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,xr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,xr.x),l.addScaledVector(o,xr.y),l.addScaledVector(a,xr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Nf.setScalar(0),Df.setScalar(0),Uf.setScalar(0),Nf.fromBufferAttribute(e,t),Df.fromBufferAttribute(e,i),Uf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Nf,s.x),o.addScaledVector(Df,s.y),o.addScaledVector(Uf,s.z),o}static isFrontFacing(e,t,i,r){return Oi.subVectors(i,t),_r.subVectors(e,t),Oi.cross(_r).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Oi.subVectors(this.c,this.b),_r.subVectors(this.a,this.b),Oi.cross(_r).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Vi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Vi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Vi.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Vi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Vi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;go.subVectors(r,i),vo.subVectors(s,i),Pf.subVectors(e,i);const l=go.dot(Pf),c=vo.dot(Pf);if(l<=0&&c<=0)return t.copy(i);Lf.subVectors(e,r);const u=go.dot(Lf),f=vo.dot(Lf);if(u>=0&&f<=u)return t.copy(r);const h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(go,o);If.subVectors(e,s);const p=go.dot(If),m=vo.dot(If);if(m>=0&&p<=m)return t.copy(s);const _=p*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(vo,a);const g=u*m-p*f;if(g<=0&&f-u>=0&&p-m>=0)return nv.subVectors(s,r),a=(f-u)/(f-u+(p-m)),t.copy(r).addScaledVector(nv,a);const d=1/(g+_+h);return o=_*d,a=h*d,t.copy(i).addScaledVector(go,o).addScaledVector(vo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class zr{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ki.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ki.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ki.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ki):ki.fromBufferAttribute(s,o),ki.applyMatrix4(e.matrixWorld),this.expandByPoint(ki);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Lc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Lc.copy(i.boundingBox)),Lc.applyMatrix4(e.matrixWorld),this.union(Lc)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ki),ki.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ba),Ic.subVectors(this.max,Ba),_o.subVectors(e.a,Ba),xo.subVectors(e.b,Ba),yo.subVectors(e.c,Ba),Wr.subVectors(xo,_o),Xr.subVectors(yo,xo),Is.subVectors(_o,yo);let t=[0,-Wr.z,Wr.y,0,-Xr.z,Xr.y,0,-Is.z,Is.y,Wr.z,0,-Wr.x,Xr.z,0,-Xr.x,Is.z,0,-Is.x,-Wr.y,Wr.x,0,-Xr.y,Xr.x,0,-Is.y,Is.x,0];return!Ff(t,_o,xo,yo,Ic)||(t=[1,0,0,0,1,0,0,0,1],!Ff(t,_o,xo,yo,Ic))?!1:(Nc.crossVectors(Wr,Xr),t=[Nc.x,Nc.y,Nc.z],Ff(t,_o,xo,yo,Ic))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ki).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ki).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const yr=[new A,new A,new A,new A,new A,new A,new A,new A],ki=new A,Lc=new zr,_o=new A,xo=new A,yo=new A,Wr=new A,Xr=new A,Is=new A,Ba=new A,Ic=new A,Nc=new A,Ns=new A;function Ff(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Ns.fromArray(n,s);const a=r.x*Math.abs(Ns.x)+r.y*Math.abs(Ns.y)+r.z*Math.abs(Ns.z),l=e.dot(Ns),c=t.dot(Ns),u=i.dot(Ns);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const cn=new A,Dc=new ve;let mE=0;class nn extends ao{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mE++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Yw,this.updateRanges=[],this.gpuType=Wi,this.version=0,this._normalizationScale=e!==void 0?r0(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Dc.fromBufferAttribute(this,t),Dc.applyMatrix3(e),this.setXY(t,Dc.x,Dc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):eE(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):tE(e,this.array)}}class e1 extends nn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class t1 extends nn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class et extends nn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const gE=new zr,Ha=new A,Of=new A;class As{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):gE.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ha.subVectors(e,this.center);const t=Ha.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ha,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Of.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ha.copy(e.center).add(Of)),this.expandByPoint(Ha.copy(e.center).sub(Of))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let vE=0;const Ei=new St,kf=new pn,Mo=new A,hi=new zr,Ga=new zr,_n=new A;class Ct extends ao{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vE++}),this.uuid=wa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($w(e)?t1:e1)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new ct().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ei.makeRotationFromQuaternion(e),this.applyMatrix4(Ei),this}rotateX(e){return Ei.makeRotationX(e),this.applyMatrix4(Ei),this}rotateY(e){return Ei.makeRotationY(e),this.applyMatrix4(Ei),this}rotateZ(e){return Ei.makeRotationZ(e),this.applyMatrix4(Ei),this}translate(e,t,i){return Ei.makeTranslation(e,t,i),this.applyMatrix4(Ei),this}scale(e,t,i){return Ei.makeScale(e,t,i),this.applyMatrix4(Ei),this}lookAt(e){return kf.lookAt(e),kf.updateMatrix(),this.applyMatrix4(kf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mo).negate(),this.translate(Mo.x,Mo.y,Mo.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new et(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){At("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];hi.setFromBufferAttribute(s),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&At('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new As);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){At("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){const i=this.boundingSphere.center;if(hi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Ga.setFromBufferAttribute(a),this.morphTargetsRelative?(_n.addVectors(hi.min,Ga.min),hi.expandByPoint(_n),_n.addVectors(hi.max,Ga.max),hi.expandByPoint(_n)):(hi.expandByPoint(Ga.min),hi.expandByPoint(Ga.max))}hi.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)_n.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(_n));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)_n.fromBufferAttribute(a,c),l&&(Mo.fromBufferAttribute(e,c),_n.add(Mo)),r=Math.max(r,i.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&At('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){At("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new nn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new A,l[C]=new A;const u=new A,f=new A,h=new A,p=new ve,m=new ve,_=new ve,g=new A,d=new A;function v(C,R,I){c[C]=c[R]=c[I]=1,u.fromBufferAttribute(i,C),f.fromBufferAttribute(i,R),h.fromBufferAttribute(i,I),p.fromBufferAttribute(s,C),m.fromBufferAttribute(s,R),_.fromBufferAttribute(s,I),f.sub(u),h.sub(u),m.sub(p),_.sub(p);const D=1/(m.x*_.y-_.x*m.y);isFinite(D)&&(g.copy(f).multiplyScalar(_.y).addScaledVector(h,-m.y).multiplyScalar(D),d.copy(h).multiplyScalar(m.x).addScaledVector(f,-_.x).multiplyScalar(D),a[C].add(g),a[R].add(g),a[I].add(g),l[C].add(d),l[R].add(d),l[I].add(d))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let C=0,R=x.length;C<R;++C){const I=x[C],D=I.start,H=I.count;for(let N=D,Y=D+H;N<Y;N+=3)v(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const M=new A,E=new A,w=new A,y=new A;function S(C){w.fromBufferAttribute(r,C),y.copy(w);const R=a[C];M.copy(R),M.sub(w.multiplyScalar(w.dot(R))).normalize(),E.crossVectors(y,R);const D=E.dot(l[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,D)}for(let C=0,R=i.count;C<R;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new nn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);const r=new A,s=new A,o=new A,a=new A,l=new A,c=new A,u=new A,f=new A;if(e)for(let h=0,p=e.count;h<p;h+=3){const m=e.getX(h+0),_=e.getX(h+1),g=e.getX(h+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)_n.fromBufferAttribute(e,t),_n.normalize(),e.setXYZ(t,_n.x,_n.y,_n.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u);let p=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*u;for(let d=0;d<u;d++)h[m++]=c[p++]}return new nn(h,u,f)}if(this.index===null)return lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ct,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){const h=c[u],p=e(h,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){const p=c[f];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],f=s[c];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const zf=new A,_E=new A,xE=new ct;class Jr{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=zf.subVectors(i,t).cross(_E.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(zf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||xE.getNormalMatrix(e),r=this.coplanarPoint(zf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let yE=0;class fr extends ao{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yE++}),this.uuid=wa(),this.name="",this.type="Material",this.blending=_l,this.side=eo,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ky,this.blendDst=zy,this.blendEquation=Po,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=Bl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hw,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xf,this.stencilZFail=xf,this.stencilZPass=xf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){lt(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){lt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Jr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ve().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Mr=new A,Bf=new A,Uc=new A,Fc=new A;class a0{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Mr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mr.copy(this.origin).addScaledVector(this.direction,t),Mr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Bf.copy(e).add(t).multiplyScalar(.5),Uc.copy(t).sub(e).normalize(),Fc.copy(this.origin).sub(Bf);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Uc),a=Fc.dot(this.direction),l=-Fc.dot(Uc),c=Fc.lengthSq(),u=Math.abs(1-o*o);let f,h,p,m;if(u>0)if(f=o*l-a,h=o*a-l,m=s*u,f>=0)if(h>=-m)if(h<=m){const _=1/u;f*=_,h*=_,p=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;else h=-s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;else h<=-m?(f=Math.max(0,-(-o*s+a)),h=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+h*(h+2*l)+c):h<=m?(f=0,h=Math.min(Math.max(-s,-l),s),p=h*(h+2*l)+c):(f=Math.max(0,-(o*s+a)),h=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+h*(h+2*l)+c);else h=o>0?-s:s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Bf).addScaledVector(Uc,h),p}intersectSphere(e,t){if(e.radius<0)return null;Mr.subVectors(e.center,this.origin);const i=Mr.dot(this.direction),r=Mr.dot(Mr)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Mr)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=e.x-o.x,h=e.y-o.y,p=e.z-o.z,m=t.x-o.x,_=t.y-o.y,g=t.z-o.z,d=i.x-o.x,v=i.y-o.y,x=i.z-o.z,M=Math.abs(l),E=Math.abs(c),w=Math.abs(u);let y,S,C,R,I,D,H,N,Y,re,W,q;if(M>=E&&M>=w?(C=l,D=f,Y=m,q=d,l>=0?(y=c,S=u,R=h,I=p,H=_,N=g,re=v,W=x):(y=u,S=c,R=p,I=h,H=g,N=_,re=x,W=v)):E>=w?(C=c,D=h,Y=_,q=v,c>=0?(y=u,S=l,R=p,I=f,H=g,N=m,re=x,W=d):(y=l,S=u,R=f,I=p,H=m,N=g,re=d,W=x)):(C=u,D=p,Y=g,q=x,u>=0?(y=l,S=c,R=f,I=h,H=m,N=_,re=d,W=v):(y=c,S=l,R=h,I=f,H=_,N=m,re=v,W=d)),C===0)return null;const G=y/C,Z=S/C,j=1/C,xe=R-G*D,fe=I-Z*D,F=H-G*Y,V=N-Z*Y,oe=re-G*q,le=W-Z*q,ue=oe*V-le*F,Le=xe*le-fe*oe,rt=F*fe-V*xe;if(r){if(ue<0||Le<0||rt<0)return null}else if((ue<0||Le<0||rt<0)&&(ue>0||Le>0||rt>0))return null;const ze=ue+Le+rt;if(ze===0)return null;const Qe=j*(ue*D+Le*Y+rt*q);return(ze>0?Qe<0:Qe>0)?null:this.at(Qe/ze,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pa extends fr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=kh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const iv=new St,Ds=new a0,Oc=new As,rv=new A,kc=new A,zc=new A,Bc=new A,Hf=new A,Hc=new A,sv=new A,Gc=new A;class Pe extends pn{constructor(e=new Ct,t=new pa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Hc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],f=s[l];u!==0&&(Hf.fromBufferAttribute(f,e),o?Hc.addScaledVector(Hf,u):Hc.addScaledVector(Hf.sub(t),u))}t.add(Hc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Oc.copy(i.boundingSphere),Oc.applyMatrix4(s),Ds.copy(e.ray).recast(e.near),!(Oc.containsPoint(Ds.origin)===!1&&(Ds.intersectSphere(Oc,rv)===null||Ds.origin.distanceToSquared(rv)>(e.far-e.near)**2))&&(iv.copy(s).invert(),Ds.copy(e.ray).applyMatrix4(iv),!(i.boundingBox!==null&&Ds.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ds)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=h.length;m<_;m++){const g=h[m],d=o[g.materialIndex],v=Math.max(g.start,p.start),x=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let M=v,E=x;M<E;M+=3){const w=a.getX(M),y=a.getX(M+1),S=a.getX(M+2);r=Vc(this,d,e,i,c,u,f,w,y,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let g=m,d=_;g<d;g+=3){const v=a.getX(g),x=a.getX(g+1),M=a.getX(g+2);r=Vc(this,o,e,i,c,u,f,v,x,M),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=h.length;m<_;m++){const g=h[m],d=o[g.materialIndex],v=Math.max(g.start,p.start),x=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let M=v,E=x;M<E;M+=3){const w=M,y=M+1,S=M+2;r=Vc(this,d,e,i,c,u,f,w,y,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let g=m,d=_;g<d;g+=3){const v=g,x=g+1,M=g+2;r=Vc(this,o,e,i,c,u,f,v,x,M),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function ME(n,e,t,i,r,s,o,a){let l;if(e.side===kn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===eo,a),l===null)return null;Gc.copy(a),Gc.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Gc);return c<t.near||c>t.far?null:{distance:c,point:Gc.clone(),object:n}}function Vc(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,kc),n.getVertexPosition(l,zc),n.getVertexPosition(c,Bc);const u=ME(n,e,t,i,kc,zc,Bc,sv);if(u){const f=new A;Vi.getBarycoord(sv,kc,zc,Bc,f),r&&(u.uv=Vi.getInterpolatedAttribute(r,a,l,c,f,new ve)),s&&(u.uv1=Vi.getInterpolatedAttribute(s,a,l,c,f,new ve)),o&&(u.normal=Vi.getInterpolatedAttribute(o,a,l,c,f,new A),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new A,materialIndex:0};Vi.getNormal(kc,zc,Bc,h.normal),u.face=h,u.barycoord=f}return u}class l0 extends zn{constructor(e=null,t=1,i=1,r,s,o,a,l,c=wn,u=wn,f,h){super(null,o,a,l,c,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ma extends nn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const So=new St,ov=new St,Wc=[],av=new zr,SE=new St,Va=new Pe,Wa=new As;class lo extends Pe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ma(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,SE)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,So),av.copy(e.boundingBox).applyMatrix4(So),this.boundingBox.union(av)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new As),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,So),Wa.copy(e.boundingSphere).applyMatrix4(So),this.boundingSphere.union(Wa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Va.geometry=this.geometry,Va.material=this.material,Va.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wa.copy(this.boundingSphere),Wa.applyMatrix4(i),e.ray.intersectsSphere(Wa)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,So),ov.multiplyMatrices(i,So),Va.matrixWorld=ov,Va.raycast(e,Wc);for(let o=0,a=Wc.length;o<a;o++){const l=Wc[o];l.instanceId=s,l.object=this,t.push(l)}Wc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ma(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new l0(new Float32Array(r*this.count),r,this.count,e0,Wi));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Us=new As,wE=new ve(.5,.5),Xc=new A;class Xl{constructor(e=new Jr,t=new Jr,i=new Jr,r=new Jr,s=new Jr,o=new Jr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=qi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],f=s[5],h=s[6],p=s[7],m=s[8],_=s[9],g=s[10],d=s[11],v=s[12],x=s[13],M=s[14],E=s[15];if(r[0].setComponents(c-o,p-u,d-m,E-v).normalize(),r[1].setComponents(c+o,p+u,d+m,E+v).normalize(),r[2].setComponents(c+a,p+f,d+_,E+x).normalize(),r[3].setComponents(c-a,p-f,d-_,E-x).normalize(),i)r[4].setComponents(l,h,g,M).normalize(),r[5].setComponents(c-l,p-h,d-g,E-M).normalize();else if(r[4].setComponents(c-l,p-h,d-g,E-M).normalize(),t===qi)r[5].setComponents(c+l,p+h,d+g,E+M).normalize();else if(t===Wl)r[5].setComponents(l,h,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(e){Us.center.set(0,0,0);const t=wE.distanceTo(e.center);return Us.radius=.7071067811865476+t,Us.applyMatrix4(e.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Xc.x=r.normal.x>0?e.max.x:e.min.x,Xc.y=r.normal.y>0?e.max.y:e.min.y,Xc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Xc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const lv=new St;class c0{constructor(){this.coordinateSystem=qi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];lv.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Xl),i[r].setFromProjectionMatrix(lv,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Xl),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new c0().copy(this)}}class EE extends fr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const dh=new A,ph=new A,cv=new St,Xa=new a0,qc=new As,Gf=new A,uv=new A;class TE extends pn{constructor(e=new Ct,t=new EE){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)dh.fromBufferAttribute(t,r-1),ph.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=dh.distanceTo(ph);e.setAttribute("lineDistance",new et(i,1))}else lt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qc.copy(i.boundingSphere),qc.applyMatrix4(r),qc.radius+=s,e.ray.intersectsSphere(qc)===!1)return;cv.copy(r).invert(),Xa.copy(e.ray).applyMatrix4(cv);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){const p=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let _=p,g=m-1;_<g;_+=c){const d=u.getX(_),v=u.getX(_+1),x=Yc(this,e,Xa,l,d,v,_);x&&t.push(x)}if(this.isLineLoop){const _=u.getX(m-1),g=u.getX(p),d=Yc(this,e,Xa,l,_,g,m-1);d&&t.push(d)}}else{const p=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=p,g=m-1;_<g;_+=c){const d=Yc(this,e,Xa,l,_,_+1,_);d&&t.push(d)}if(this.isLineLoop){const _=Yc(this,e,Xa,l,m-1,p,m-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Yc(n,e,t,i,r,s,o){const a=n.geometry.attributes.position;if(dh.fromBufferAttribute(a,r),ph.fromBufferAttribute(a,s),t.distanceSqToSegment(dh,ph,Gf,uv)>i)return;Gf.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Gf);if(!(c<e.near||c>e.far))return{distance:c,point:uv.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const hv=new A,fv=new A;class AE extends TE{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)hv.fromBufferAttribute(t,r),fv.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+hv.distanceTo(fv);e.setAttribute("lineDistance",new et(i,1))}else lt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class bE extends fr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const dv=new St,Vp=new a0,$c=new As,Kc=new A;class RE extends pn{constructor(e=new Ct,t=new bE){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$c.copy(i.boundingSphere),$c.applyMatrix4(r),$c.radius+=s,e.ray.intersectsSphere($c)===!1)return;dv.copy(r).invert(),Vp.copy(e.ray).applyMatrix4(dv);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){const h=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let m=h,_=p;m<_;m++){const g=c.getX(m);Kc.fromBufferAttribute(f,g),pv(Kc,g,l,r,e,t,this)}}else{const h=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let m=h,_=p;m<_;m++)Kc.fromBufferAttribute(f,m),pv(Kc,m,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function pv(n,e,t,i,r,s,o){const a=Vp.distanceSqToPoint(n);if(a<t){const l=new A;Vp.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class n1 extends zn{constructor(e=[],t=ha,i,r,s,o,a,l,c,u){super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class CE extends zn{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ga extends zn{constructor(e,t,i=hr,r,s,o,a=wn,l=wn,c,u=_s,f=1){if(u!==_s&&u!==ss)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:f};super(h,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new s0(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class i1 extends ga{constructor(e,t=hr,i=ha,r,s,o=wn,a=wn,l,c=_s){const u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class r1 extends zn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class pi extends Ct{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],f=[];let h=0,p=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(u,3)),this.setAttribute("uv",new et(f,2));function m(_,g,d,v,x,M,E,w,y,S,C){const R=M/y,I=E/S,D=M/2,H=E/2,N=w/2,Y=y+1,re=S+1;let W=0,q=0;const G=new A;for(let Z=0;Z<re;Z++){const j=Z*I-H;for(let xe=0;xe<Y;xe++){const fe=xe*R-D;G[_]=fe*v,G[g]=j*x,G[d]=N,c.push(G.x,G.y,G.z),G[_]=0,G[g]=0,G[d]=w>0?1:-1,u.push(G.x,G.y,G.z),f.push(xe/y),f.push(1-Z/S),W+=1}}for(let Z=0;Z<S;Z++)for(let j=0;j<y;j++){const xe=h+j+Y*Z,fe=h+j+Y*(Z+1),F=h+(j+1)+Y*(Z+1),V=h+(j+1)+Y*Z;l.push(xe,fe,V),l.push(fe,F,V),q+=6}a.addGroup(p,q,C),p+=q,h+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ic extends Ct{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],c=[],u=t/2,f=Math.PI/2*e,h=t,p=2*f+h,m=i*2+s,_=r+1,g=new A,d=new A;for(let v=0;v<=m;v++){let x=0,M=0,E=0,w=0;if(v<=i){const C=v/i,R=C*Math.PI/2;M=-u-e*Math.cos(R),E=e*Math.sin(R),w=-e*Math.cos(R),x=C*f}else if(v<=i+s){const C=(v-i)/s;M=-u+C*t,E=e,w=0,x=f+C*h}else{const C=(v-i-s)/i,R=C*Math.PI/2;M=u+e*Math.sin(R),E=e*Math.cos(R),w=e*Math.sin(R),x=f+h+C*f}const y=Math.max(0,Math.min(1,x/p));let S=0;v===0?S=.5/r:v===m&&(S=-.5/r);for(let C=0;C<=r;C++){const R=C/r,I=R*Math.PI*2,D=Math.sin(I),H=Math.cos(I);d.x=-E*H,d.y=M,d.z=E*D,a.push(d.x,d.y,d.z),g.set(-E*H,w,E*D),g.normalize(),l.push(g.x,g.y,g.z),c.push(R+S,y)}if(v>0){const C=(v-1)*_;for(let R=0;R<r;R++){const I=C+R,D=C+R+1,H=v*_+R,N=v*_+R+1;o.push(I,D,H),o.push(D,N,H)}}}this.setIndex(o),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(l,3)),this.setAttribute("uv",new et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ic(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class rc extends Ct{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],c=new A,u=new ve;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){const p=i+f/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new et(o,3)),this.setAttribute("normal",new et(a,3)),this.setAttribute("uv",new et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Yn extends Ct{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],f=[],h=[],p=[];let m=0;const _=[],g=i/2;let d=0;v(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new et(f,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(p,2));function v(){const M=new A,E=new A;let w=0;const y=(t-e)/i;for(let S=0;S<=s;S++){const C=[],R=S/s,I=R*(t-e)+e;for(let D=0;D<=r;D++){const H=D/r,N=H*l+a,Y=Math.sin(N),re=Math.cos(N);E.x=I*Y,E.y=-R*i+g,E.z=I*re,f.push(E.x,E.y,E.z),M.set(Y,y,re).normalize(),h.push(M.x,M.y,M.z),p.push(H,1-R),C.push(m++)}_.push(C)}for(let S=0;S<r;S++)for(let C=0;C<s;C++){const R=_[C][S],I=_[C+1][S],D=_[C+1][S+1],H=_[C][S+1];(e>0||C!==0)&&(u.push(R,I,H),w+=3),(t>0||C!==s-1)&&(u.push(I,D,H),w+=3)}c.addGroup(d,w,0),d+=w}function x(M){const E=m,w=new ve,y=new A;let S=0;const C=M===!0?e:t,R=M===!0?1:-1;for(let D=1;D<=r;D++)f.push(0,g*R,0),h.push(0,R,0),p.push(.5,.5),m++;const I=m;for(let D=0;D<=r;D++){const N=D/r*l+a,Y=Math.cos(N),re=Math.sin(N);y.x=C*re,y.y=g*R,y.z=C*Y,f.push(y.x,y.y,y.z),h.push(0,R,0),w.x=Y*.5+.5,w.y=re*.5*R+.5,p.push(w.x,w.y),m++}for(let D=0;D<r;D++){const H=E+D,N=I+D;M===!0?u.push(N,N+1,H):u.push(N+1,N,H),S+=3}c.addGroup(d,S,M===!0?1:2),d+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Bh extends Yn{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Bh(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class u0 extends Ct{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),c(i),u(),this.setAttribute("position",new et(s,3)),this.setAttribute("normal",new et(s.slice(),3)),this.setAttribute("uv",new et(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const x=new A,M=new A,E=new A;for(let w=0;w<t.length;w+=3)p(t[w+0],x),p(t[w+1],M),p(t[w+2],E),l(x,M,E,v)}function l(v,x,M,E){const w=E+1,y=[];for(let S=0;S<=w;S++){y[S]=[];const C=v.clone().lerp(M,S/w),R=x.clone().lerp(M,S/w),I=w-S;for(let D=0;D<=I;D++)D===0&&S===w?y[S][D]=C:y[S][D]=C.clone().lerp(R,D/I)}for(let S=0;S<w;S++)for(let C=0;C<2*(w-S)-1;C++){const R=Math.floor(C/2);C%2===0?(h(y[S][R+1]),h(y[S+1][R]),h(y[S][R])):(h(y[S][R+1]),h(y[S+1][R+1]),h(y[S+1][R]))}}function c(v){const x=new A;for(let M=0;M<s.length;M+=3)x.x=s[M+0],x.y=s[M+1],x.z=s[M+2],x.normalize().multiplyScalar(v),s[M+0]=x.x,s[M+1]=x.y,s[M+2]=x.z}function u(){const v=new A;for(let x=0;x<s.length;x+=3){v.x=s[x+0],v.y=s[x+1],v.z=s[x+2];const M=g(v)/2/Math.PI+.5,E=d(v)/Math.PI+.5;o.push(M,1-E)}m(),f()}function f(){for(let v=0;v<o.length;v+=6){const x=o[v+0],M=o[v+2],E=o[v+4],w=Math.max(x,M,E),y=Math.min(x,M,E);w>.9&&y<.1&&(x<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),E<.2&&(o[v+4]+=1))}}function h(v){s.push(v.x,v.y,v.z)}function p(v,x){const M=v*3;x.x=e[M+0],x.y=e[M+1],x.z=e[M+2]}function m(){const v=new A,x=new A,M=new A,E=new A,w=new ve,y=new ve,S=new ve;for(let C=0,R=0;C<s.length;C+=9,R+=6){v.set(s[C+0],s[C+1],s[C+2]),x.set(s[C+3],s[C+4],s[C+5]),M.set(s[C+6],s[C+7],s[C+8]),w.set(o[R+0],o[R+1]),y.set(o[R+2],o[R+3]),S.set(o[R+4],o[R+5]),E.copy(v).add(x).add(M).divideScalar(3);const I=g(E);_(w,R+0,v,I),_(y,R+2,x,I),_(S,R+4,M,I)}}function _(v,x,M,E){E<0&&v.x===1&&(o[x]=v.x-1),M.x===0&&M.z===0&&(o[x]=E/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new u0(e.vertices,e.indices,e.radius,e.detail)}}class dr{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){lt("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const u=i[r],h=i[r+1]-u,p=(o-u)/h;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new ve:new A);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new A,r=[],s=[],o=[],a=new A,l=new St;for(let p=0;p<=e;p++){const m=p/e;r[p]=this.getTangentAt(m,new A)}s[0]=new A,o[0]=new A;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),f=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),h<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(gt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,m))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(gt(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],p*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class h0 extends dr{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ve){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,p=c-this.aY;l=h*u-p*f+this.aX,c=h*f+p*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class PE extends h0{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function f0(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let h=(o-s)/c-(a-s)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+f)+(l-a)/f;h*=u,p*=u,r(o,a,h,p)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const mv=new A,gv=new A,Vf=new f0,Wf=new f0,Xf=new f0;class s1 extends dr{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new A){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(gv.subVectors(r[0],r[1]).add(r[0]),c=gv);const f=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(mv.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=mv),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(f),p),_=Math.pow(f.distanceToSquared(h),p),g=Math.pow(h.distanceToSquared(u),p);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),Vf.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,m,_,g),Wf.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,m,_,g),Xf.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,m,_,g)}else this.curveType==="catmullrom"&&(Vf.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),Wf.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),Xf.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return i.set(Vf.calc(l),Wf.calc(l),Xf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new A().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function vv(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function LE(n,e){const t=1-n;return t*t*e}function IE(n,e){return 2*(1-n)*n*e}function NE(n,e){return n*n*e}function xl(n,e,t,i){return LE(n,e)+IE(n,t)+NE(n,i)}function DE(n,e){const t=1-n;return t*t*t*e}function UE(n,e){const t=1-n;return 3*t*t*n*e}function FE(n,e){return 3*(1-n)*n*n*e}function OE(n,e){return n*n*n*e}function yl(n,e,t,i,r){return DE(n,e)+UE(n,t)+FE(n,i)+OE(n,r)}class o1 extends dr{constructor(e=new ve,t=new ve,i=new ve,r=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ve){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(yl(e,r.x,s.x,o.x,a.x),yl(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class kE extends dr{constructor(e=new A,t=new A,i=new A,r=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new A){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(yl(e,r.x,s.x,o.x,a.x),yl(e,r.y,s.y,o.y,a.y),yl(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class a1 extends dr{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class zE extends dr{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class l1 extends dr{constructor(e=new ve,t=new ve,i=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ve){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(xl(e,r.x,s.x,o.x),xl(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class mh extends dr{constructor(e=new A,t=new A,i=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new A){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(xl(e,r.x,s.x,o.x),xl(e,r.y,s.y,o.y),xl(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class c1 extends dr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return i.set(vv(a,l.x,c.x,u.x,f.x),vv(a,l.y,c.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new ve().fromArray(r))}return this}}var gh=Object.freeze({__proto__:null,ArcCurve:PE,CatmullRomCurve3:s1,CubicBezierCurve:o1,CubicBezierCurve3:kE,EllipseCurve:h0,LineCurve:a1,LineCurve3:zE,QuadraticBezierCurve:l1,QuadraticBezierCurve3:mh,SplineCurve:c1});class BE extends dr{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gh[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new gh[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class _v extends BE{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new a1(this.currentPoint.clone(),new ve(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new l1(this.currentPoint.clone(),new ve(e,t),new ve(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new o1(this.currentPoint.clone(),new ve(e,t),new ve(i,r),new ve(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new c1(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const c=new h0(e,t,i,r,s,o,a,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class u1 extends _v{constructor(e){super(e),this.uuid=wa(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new _v().fromJSON(r))}return this}}function HE(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=h1(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=qE(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let u=a,f=l;for(let h=t;h<r;h+=t){const p=n[h],m=n[h+1];p<a&&(a=p),m<l&&(l=m),p>u&&(u=p),m>f&&(f=m)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return ql(s,o,t,a,l,c,0),o}function h1(n,e,t,i,r){let s;if(r===iT(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=xv(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=xv(o/i|0,n[o],n[o+1],s);return s&&va(s,s.next)&&($l(s),s=s.next),s}function no(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(va(t,t.next)||Yt(t.prev,t,t.next)===0)){if($l(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ql(n,e,t,i,r,s,o){if(!n)return;!o&&s&&JE(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(s?VE(n,i,r,s):GE(n)){e.push(l.i,n.i,c.i),$l(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=WE(no(n),e),ql(n,e,t,i,r,s,2)):o===2&&XE(n,e,t,i,r,s):ql(no(n),e,t,i,r,s,1);break}}}function GE(n){const e=n.prev,t=n,i=n.next;if(Yt(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=Math.min(r,s,o),f=Math.min(a,l,c),h=Math.max(r,s,o),p=Math.max(a,l,c);let m=i.next;for(;m!==e;){if(m.x>=u&&m.x<=h&&m.y>=f&&m.y<=p&&il(r,a,s,l,o,c,m.x,m.y)&&Yt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function VE(n,e,t,i){const r=n.prev,s=n,o=n.next;if(Yt(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,u=r.y,f=s.y,h=o.y,p=Math.min(a,l,c),m=Math.min(u,f,h),_=Math.max(a,l,c),g=Math.max(u,f,h),d=Wp(p,m,e,t,i),v=Wp(_,g,e,t,i);let x=n.prevZ,M=n.nextZ;for(;x&&x.z>=d&&M&&M.z<=v;){if(x.x>=p&&x.x<=_&&x.y>=m&&x.y<=g&&x!==r&&x!==o&&il(a,u,l,f,c,h,x.x,x.y)&&Yt(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=p&&M.x<=_&&M.y>=m&&M.y<=g&&M!==r&&M!==o&&il(a,u,l,f,c,h,M.x,M.y)&&Yt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=d;){if(x.x>=p&&x.x<=_&&x.y>=m&&x.y<=g&&x!==r&&x!==o&&il(a,u,l,f,c,h,x.x,x.y)&&Yt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=v;){if(M.x>=p&&M.x<=_&&M.y>=m&&M.y<=g&&M!==r&&M!==o&&il(a,u,l,f,c,h,M.x,M.y)&&Yt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function WE(n,e){let t=n;do{const i=t.prev,r=t.next.next;!va(i,r)&&d1(i,t,t.next,r)&&Yl(i,r)&&Yl(r,i)&&(e.push(i.i,t.i,r.i),$l(t),$l(t.next),t=n=r),t=t.next}while(t!==n);return no(t)}function XE(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&eT(o,a)){let l=p1(o,a);o=no(o,o.next),l=no(l,l.next),ql(o,e,t,i,r,s,0),ql(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function qE(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,c=h1(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(jE(c))}r.sort(YE);for(let s=0;s<r.length;s++)t=$E(r[s],t);return t}function YE(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function $E(n,e){const t=KE(n,e);if(!t)return e;const i=p1(t,n);return no(i,i.next),no(t,t.next)}function KE(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(va(n,t))return t;do{if(va(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&f1(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){const f=Math.abs(r-t.y)/(i-t.x);Yl(t,n)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&ZE(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function ZE(n,e){return Yt(n.prev,n,e.prev)<0&&Yt(e.next,n,n.next)<0}function JE(n,e,t,i){let r=n;do r.z===0&&(r.z=Wp(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,QE(r)}function QE(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Wp(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function jE(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function f1(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function il(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&f1(n,e,t,i,r,s,o,a)}function eT(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!tT(n,e)&&(Yl(n,e)&&Yl(e,n)&&nT(n,e)&&(Yt(n.prev,n,e.prev)||Yt(n,e.prev,e))||va(n,e)&&Yt(n.prev,n,n.next)>0&&Yt(e.prev,e,e.next)>0)}function Yt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function va(n,e){return n.x===e.x&&n.y===e.y}function d1(n,e,t,i){const r=Jc(Yt(n,e,t)),s=Jc(Yt(n,e,i)),o=Jc(Yt(t,i,n)),a=Jc(Yt(t,i,e));return!!(r!==s&&o!==a||r===0&&Zc(n,t,e)||s===0&&Zc(n,i,e)||o===0&&Zc(t,n,i)||a===0&&Zc(t,e,i))}function Zc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Jc(n){return n>0?1:n<0?-1:0}function tT(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&d1(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Yl(n,e){return Yt(n.prev,n,n.next)<0?Yt(n,e,n.next)>=0&&Yt(n,n.prev,e)>=0:Yt(n,e,n.prev)<0||Yt(n,n.next,e)<0}function nT(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function p1(n,e){const t=Xp(n.i,n.x,n.y),i=Xp(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function xv(n,e,t,i){const r=Xp(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function $l(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Xp(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function iT(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class rT{static triangulate(e,t,i=2){return HE(e,t,i)}}class Vo{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return Vo.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];yv(e),Mv(i,e);let o=e.length;t.forEach(yv);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Mv(i,t[l]);const a=rT.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function yv(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Mv(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class d0 extends Ct{constructor(e=new u1([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new et(r,3)),this.setAttribute("uv",new et(s,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const d=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:sT;let x,M=!1,E,w,y,S;if(d){x=d.getSpacedPoints(u),M=!0,h=!1;const ce=d.isCatmullRomCurve3?d.closed:!1;E=d.computeFrenetFrames(u,ce),w=new A,y=new A,S=new A}h||(g=0,p=0,m=0,_=0);const C=a.extractPoints(c);let R=C.shape;const I=C.holes;if(!Vo.isClockWise(R)){R=R.reverse();for(let ce=0,me=I.length;ce<me;ce++){const _e=I[ce];Vo.isClockWise(_e)&&(I[ce]=_e.reverse())}}function H(ce){const _e=10000000000000001e-36;let ge=ce[0];for(let Me=1;Me<=ce.length;Me++){const tt=Me%ce.length,Ue=ce[tt],st=Ue.x-ge.x,ot=Ue.y-ge.y,Ke=st*st+ot*ot,O=Math.max(Math.abs(Ue.x),Math.abs(Ue.y),Math.abs(ge.x),Math.abs(ge.y)),mt=_e*O*O;if(Ke<=mt){ce.splice(tt,1),Me--;continue}ge=Ue}}H(R),I.forEach(H);const N=I.length,Y=R;for(let ce=0;ce<N;ce++){const me=I[ce];R=R.concat(me)}function re(ce,me,_e){return me||At("ExtrudeGeometry: vec does not exist"),ce.clone().addScaledVector(me,_e)}const W=R.length;function q(ce,me,_e){let ge,Me,tt;const Ue=ce.x-me.x,st=ce.y-me.y,ot=_e.x-ce.x,Ke=_e.y-ce.y,O=Ue*Ue+st*st,mt=Ue*Ke-st*ot;if(Math.abs(mt)>Number.EPSILON){const nt=Math.sqrt(O),dt=Math.sqrt(ot*ot+Ke*Ke),Ce=me.x-st/nt,ft=me.y+Ue/nt,Oe=_e.x-Ke/dt,Je=_e.y+ot/dt,P=((Oe-Ce)*Ke-(Je-ft)*ot)/(Ue*Ke-st*ot);ge=Ce+Ue*P-ce.x,Me=ft+st*P-ce.y;const T=ge*ge+Me*Me;if(T<=2)return new ve(ge,Me);tt=Math.sqrt(T/2)}else{let nt=!1;Ue>Number.EPSILON?ot>Number.EPSILON&&(nt=!0):Ue<-Number.EPSILON?ot<-Number.EPSILON&&(nt=!0):Math.sign(st)===Math.sign(Ke)&&(nt=!0),nt?(ge=-st,Me=Ue,tt=Math.sqrt(O)):(ge=Ue,Me=st,tt=Math.sqrt(O/2))}return new ve(ge/tt,Me/tt)}const G=[];for(let ce=0,me=Y.length,_e=me-1,ge=ce+1;ce<me;ce++,_e++,ge++)_e===me&&(_e=0),ge===me&&(ge=0),G[ce]=q(Y[ce],Y[_e],Y[ge]);const Z=[];let j,xe=G.concat();for(let ce=0,me=N;ce<me;ce++){const _e=I[ce];j=[];for(let ge=0,Me=_e.length,tt=Me-1,Ue=ge+1;ge<Me;ge++,tt++,Ue++)tt===Me&&(tt=0),Ue===Me&&(Ue=0),j[ge]=q(_e[ge],_e[tt],_e[Ue]);Z.push(j),xe=xe.concat(j)}let fe;if(g===0)fe=Vo.triangulateShape(Y,I);else{const ce=[],me=[];for(let _e=0;_e<g;_e++){const ge=_e/g,Me=p*Math.cos(ge*Math.PI/2),tt=m*Math.sin(ge*Math.PI/2)+_;for(let Ue=0,st=Y.length;Ue<st;Ue++){const ot=re(Y[Ue],G[Ue],tt);Le(ot.x,ot.y,-Me),ge===0&&ce.push(ot)}for(let Ue=0,st=N;Ue<st;Ue++){const ot=I[Ue];j=Z[Ue];const Ke=[];for(let O=0,mt=ot.length;O<mt;O++){const nt=re(ot[O],j[O],tt);Le(nt.x,nt.y,-Me),ge===0&&Ke.push(nt)}ge===0&&me.push(Ke)}}fe=Vo.triangulateShape(ce,me)}const F=fe.length,V=m+_;for(let ce=0;ce<W;ce++){const me=h?re(R[ce],xe[ce],V):R[ce];M?(y.copy(E.normals[0]).multiplyScalar(me.x),w.copy(E.binormals[0]).multiplyScalar(me.y),S.copy(x[0]).add(y).add(w),Le(S.x,S.y,S.z)):Le(me.x,me.y,0)}for(let ce=1;ce<=u;ce++)for(let me=0;me<W;me++){const _e=h?re(R[me],xe[me],V):R[me];M?(y.copy(E.normals[ce]).multiplyScalar(_e.x),w.copy(E.binormals[ce]).multiplyScalar(_e.y),S.copy(x[ce]).add(y).add(w),Le(S.x,S.y,S.z)):Le(_e.x,_e.y,f/u*ce)}for(let ce=g-1;ce>=0;ce--){const me=ce/g,_e=p*Math.cos(me*Math.PI/2),ge=m*Math.sin(me*Math.PI/2)+_;for(let Me=0,tt=Y.length;Me<tt;Me++){const Ue=re(Y[Me],G[Me],ge);Le(Ue.x,Ue.y,f+_e)}for(let Me=0,tt=I.length;Me<tt;Me++){const Ue=I[Me];j=Z[Me];for(let st=0,ot=Ue.length;st<ot;st++){const Ke=re(Ue[st],j[st],ge);M?Le(Ke.x,Ke.y+x[u-1].y,x[u-1].x+_e):Le(Ke.x,Ke.y,f+_e)}}}oe(),le();function oe(){const ce=r.length/3;if(h){let me=0,_e=W*me;for(let ge=0;ge<F;ge++){const Me=fe[ge];rt(Me[2]+_e,Me[1]+_e,Me[0]+_e)}me=u+g*2,_e=W*me;for(let ge=0;ge<F;ge++){const Me=fe[ge];rt(Me[0]+_e,Me[1]+_e,Me[2]+_e)}}else{for(let me=0;me<F;me++){const _e=fe[me];rt(_e[2],_e[1],_e[0])}for(let me=0;me<F;me++){const _e=fe[me];rt(_e[0]+W*u,_e[1]+W*u,_e[2]+W*u)}}i.addGroup(ce,r.length/3-ce,0)}function le(){const ce=r.length/3;let me=0;ue(Y,me),me+=Y.length;for(let _e=0,ge=I.length;_e<ge;_e++){const Me=I[_e];ue(Me,me),me+=Me.length}i.addGroup(ce,r.length/3-ce,1)}function ue(ce,me){let _e=ce.length;for(;--_e>=0;){const ge=_e;let Me=_e-1;Me<0&&(Me=ce.length-1);for(let tt=0,Ue=u+g*2;tt<Ue;tt++){const st=W*tt,ot=W*(tt+1),Ke=me+ge+st,O=me+Me+st,mt=me+Me+ot,nt=me+ge+ot;ze(Ke,O,mt,nt)}}}function Le(ce,me,_e){l.push(ce),l.push(me),l.push(_e)}function rt(ce,me,_e){Qe(ce),Qe(me),Qe(_e);const ge=r.length/3,Me=v.generateTopUV(i,r,ge-3,ge-2,ge-1);Ge(Me[0]),Ge(Me[1]),Ge(Me[2])}function ze(ce,me,_e,ge){Qe(ce),Qe(me),Qe(ge),Qe(me),Qe(_e),Qe(ge);const Me=r.length/3,tt=v.generateSideWallUV(i,r,Me-6,Me-3,Me-2,Me-1);Ge(tt[0]),Ge(tt[1]),Ge(tt[3]),Ge(tt[1]),Ge(tt[2]),Ge(tt[3])}function Qe(ce){r.push(l[ce*3+0]),r.push(l[ce*3+1]),r.push(l[ce*3+2])}function Ge(ce){s.push(ce.x),s.push(ce.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return oT(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new gh[r.type]().fromJSON(r)),new d0(i,e.options)}}const sT={generateTopUV:function(n,e,t,i,r){const s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[r*3],u=e[r*3+1];return[new ve(s,o),new ve(a,l),new ve(c,u)]},generateSideWallUV:function(n,e,t,i,r,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],f=e[i*3+2],h=e[r*3],p=e[r*3+1],m=e[r*3+2],_=e[s*3],g=e[s*3+1],d=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new ve(o,1-l),new ve(c,1-f),new ve(h,1-m),new ve(_,1-d)]:[new ve(a,1-l),new ve(u,1-f),new ve(p,1-m),new ve(g,1-d)]}};function oT(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class p0 extends u0{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new p0(e.radius,e.detail)}}class m0 extends Ct{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=gt(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],u=1/t,f=new A,h=new ve,p=new A,m=new A,_=new A;let g=0,d=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,d=e[v+1].y-e[v].y,p.x=d*1,p.y=-g,p.z=d*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=e[v+1].x-e[v].x,d=e[v+1].y-e[v].y,p.x=d*1,p.y=-g,p.z=d*0,m.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(m)}for(let v=0;v<=t;v++){const x=i+v*u*r,M=Math.sin(x),E=Math.cos(x);for(let w=0;w<=e.length-1;w++){f.x=e[w].x*M,f.y=e[w].y,f.z=e[w].x*E,o.push(f.x,f.y,f.z),h.x=v/t,h.y=w/(e.length-1),a.push(h.x,h.y);const y=l[3*w+0]*M,S=l[3*w+1],C=l[3*w+0]*E;c.push(y,S,C)}}for(let v=0;v<t;v++)for(let x=0;x<e.length-1;x++){const M=x+v*e.length,E=M,w=M+e.length,y=M+e.length+1,S=M+1;s.push(E,w,S),s.push(y,S,w)}this.setIndex(s),this.setAttribute("position",new et(o,3)),this.setAttribute("uv",new et(a,2)),this.setAttribute("normal",new et(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new m0(e.points,e.segments,e.phiStart,e.phiLength)}}class bs extends Ct{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,f=e/a,h=t/l,p=[],m=[],_=[],g=[];for(let d=0;d<u;d++){const v=d*h-o;for(let x=0;x<c;x++){const M=x*f-s;m.push(M,-v,0),_.push(0,0,1),g.push(x/a),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<a;v++){const x=v+c*d,M=v+c*(d+1),E=v+1+c*(d+1),w=v+1+c*d;p.push(x,M,w),p.push(M,E,w)}this.setIndex(p),this.setAttribute("position",new et(m,3)),this.setAttribute("normal",new et(_,3)),this.setAttribute("uv",new et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bs(e.width,e.height,e.widthSegments,e.heightSegments)}}class rn extends Ct{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],f=new A,h=new A,p=[],m=[],_=[],g=[];for(let d=0;d<=i;d++){const v=[],x=d/i,M=o+x*a,E=e*Math.cos(M),w=Math.sqrt(e*e-E*E);let y=0;d===0&&o===0?y=.5/t:d===i&&l===Math.PI&&(y=-.5/t);for(let S=0;S<=t;S++){const C=S/t,R=r+C*s;f.x=-w*Math.cos(R),f.y=E,f.z=w*Math.sin(R),m.push(f.x,f.y,f.z),h.copy(f).normalize(),_.push(h.x,h.y,h.z),g.push(C+y,1-x),v.push(c++)}u.push(v)}for(let d=0;d<i;d++)for(let v=0;v<t;v++){const x=u[d][v+1],M=u[d][v],E=u[d+1][v],w=u[d+1][v+1];(d!==0||o>0)&&p.push(x,M,w),(d!==i-1||l<Math.PI)&&p.push(M,E,w)}this.setIndex(p),this.setAttribute("position",new et(m,3)),this.setAttribute("normal",new et(_,3)),this.setAttribute("uv",new et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class os extends Ct{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],u=[],f=[],h=new A,p=new A,m=new A;for(let _=0;_<=i;_++){const g=o+_/i*a;for(let d=0;d<=r;d++){const v=d/r*s;p.x=(e+t*Math.cos(g))*Math.cos(v),p.y=(e+t*Math.cos(g))*Math.sin(v),p.z=t*Math.sin(g),c.push(p.x,p.y,p.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),m.subVectors(p,h).normalize(),u.push(m.x,m.y,m.z),f.push(d/r),f.push(_/i)}}for(let _=1;_<=i;_++)for(let g=1;g<=r;g++){const d=(r+1)*_+g-1,v=(r+1)*(_-1)+g-1,x=(r+1)*(_-1)+g,M=(r+1)*_+g;l.push(d,v,M),l.push(v,x,M)}this.setIndex(l),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(u,3)),this.setAttribute("uv",new et(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new os(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class g0 extends Ct{constructor(e=1,t=.4,i=64,r=8,s=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:s,q:o},i=Math.floor(i),r=Math.floor(r);const a=[],l=[],c=[],u=[],f=new A,h=new A,p=new A,m=new A,_=new A,g=new A,d=new A;for(let x=0;x<=i;++x){const M=x/i*s*Math.PI*2;v(M,s,o,e,p),v(M+.01,s,o,e,m),g.subVectors(m,p),d.addVectors(m,p),_.crossVectors(g,d),d.crossVectors(_,g),_.normalize(),d.normalize();for(let E=0;E<=r;++E){const w=E/r*Math.PI*2,y=-t*Math.cos(w),S=t*Math.sin(w);f.x=p.x+(y*d.x+S*_.x),f.y=p.y+(y*d.y+S*_.y),f.z=p.z+(y*d.z+S*_.z),l.push(f.x,f.y,f.z),h.subVectors(f,p).normalize(),c.push(h.x,h.y,h.z),u.push(x/i),u.push(E/r)}}for(let x=1;x<=i;x++)for(let M=1;M<=r;M++){const E=(r+1)*(x-1)+(M-1),w=(r+1)*x+(M-1),y=(r+1)*x+M,S=(r+1)*(x-1)+M;a.push(E,w,S),a.push(w,y,S)}this.setIndex(a),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(c,3)),this.setAttribute("uv",new et(u,2));function v(x,M,E,w,y){const S=Math.cos(x),C=Math.sin(x),R=E/M*x,I=Math.cos(R);y.x=w*(2+I)*.5*S,y.y=w*(2+I)*C*.5,y.z=w*Math.sin(R)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new g0(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}}class Kl extends Ct{constructor(e=new mh(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new A,l=new A,c=new ve;let u=new A;const f=[],h=[],p=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new et(f,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(p,2));function _(){for(let x=0;x<t;x++)g(x);g(s===!1?t:0),v(),d()}function g(x){u=e.getPointAt(x/t,u);const M=o.normals[x],E=o.binormals[x];for(let w=0;w<=r;w++){const y=w/r*Math.PI*2,S=Math.sin(y),C=-Math.cos(y);l.x=C*M.x+S*E.x,l.y=C*M.y+S*E.y,l.z=C*M.z+S*E.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,f.push(a.x,a.y,a.z)}}function d(){for(let x=1;x<=t;x++)for(let M=1;M<=r;M++){const E=(r+1)*(x-1)+(M-1),w=(r+1)*x+(M-1),y=(r+1)*x+M,S=(r+1)*(x-1)+M;m.push(E,w,S),m.push(w,y,S)}}function v(){for(let x=0;x<=t;x++)for(let M=0;M<=r;M++)c.x=x/t,c.y=M/r,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Kl(new gh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function _a(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(Sv(r))r.isRenderTargetTexture?(lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Sv(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Xn(n){const e={};for(let t=0;t<n.length;t++){const i=_a(n[t]);for(const r in i)e[r]=i[r]}return e}function Sv(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function aT(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function m1(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}const Zl={clone:_a,merge:Xn};var lT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class En extends fr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lT,this.fragmentShader=cT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_a(e.uniforms),this.uniformsGroups=aT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new be().setHex(r.value);break;case"v2":this.uniforms[i].value=new ve().fromArray(r.value);break;case"v3":this.uniforms[i].value=new A().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ht().fromArray(r.value);break;case"m3":this.uniforms[i].value=new ct().fromArray(r.value);break;case"m4":this.uniforms[i].value=new St().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class g1 extends En{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class at extends fr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=da,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class xs extends at{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Qo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Qo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class uT extends fr{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new be(16777215),this.specular=new be(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=da,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=kh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class wv extends fr{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new be(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=da,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class hT extends fr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=da,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=kh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class fT extends fr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zw,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class dT extends fr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class v0 extends pn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new be(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class v1 extends v0{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const qf=new St,Ev=new A,Tv=new A;class pT{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xl,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Ev.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ev),Tv.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Tv),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){qf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(qf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Wl||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(qf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Qc=new A,jc=new Hn,tr=new A;class _1 extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Qc,jc,tr),tr.x===1&&tr.y===1&&tr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qc,jc,tr.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Qc,jc,tr),tr.x===1&&tr.y===1&&tr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qc,jc,tr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const qr=new A,Av=new ve,bv=new ve;class Ri extends _1{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Gp*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(yf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gp*2*Math.atan(Math.tan(yf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){qr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qr.x,qr.y).multiplyScalar(-e/qr.z),qr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qr.x,qr.y).multiplyScalar(-e/qr.z)}getViewSize(e,t){return this.getViewBounds(e,Av,bv),t.subVectors(bv,Av)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(yf*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class _0 extends _1{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class mT extends pT{constructor(){super(new _0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class qp extends v0{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new mT}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class gT extends Ct{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const wo=-90,Eo=1;class Yp extends pn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Ri(wo,Eo,e,t);r.layers=this.layers,this.add(r);const s=new Ri(wo,Eo,e,t);s.layers=this.layers,this.add(s);const o=new Ri(wo,Eo,e,t);o.layers=this.layers,this.add(o);const a=new Ri(wo,Eo,e,t);a.layers=this.layers,this.add(a);const l=new Ri(wo,Eo,e,t);l.layers=this.layers,this.add(l);const c=new Ri(wo,Eo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===qi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Wl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class vT extends Ri{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class _T{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=xT.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function xT(){this._document.hidden===!1&&this.reset()}function Rv(n,e,t,i){const r=yT(i);switch(t){case Xy:return n*e;case e0:return n*e/r.components*r.byteLength;case t0:return n*e/r.components*r.byteLength;case to:return n*e*2/r.components*r.byteLength;case n0:return n*e*2/r.components*r.byteLength;case qy:return n*e*3/r.components*r.byteLength;case Xi:return n*e*4/r.components*r.byteLength;case i0:return n*e*4/r.components*r.byteLength;case bu:case Ru:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Cu:case Pu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dp:case mp:return Math.max(n,16)*Math.max(e,8)/4;case fp:case pp:return Math.max(n,8)*Math.max(e,8)/2;case gp:case vp:case xp:case yp:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _p:case ah:case Mp:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Sp:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wp:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ep:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Tp:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ap:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case bp:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Rp:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Cp:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Pp:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Lp:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ip:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Np:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Dp:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Up:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Fp:case Op:case kp:return Math.ceil(n/4)*Math.ceil(e/4)*16;case zp:case Bp:return Math.ceil(n/4)*Math.ceil(e/4)*8;case lh:case Hp:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function yT(n){switch(n){case ii:case Hy:return{byteLength:1,components:1};case Vl:case Gy:case Kn:return{byteLength:2,components:1};case Qm:case jm:return{byteLength:2,components:4};case hr:case Jm:case Wi:return{byteLength:4,components:1};case Vy:case Wy:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wm}}));typeof window<"u"&&(window.__THREE__?lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wm);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function x1(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function MT(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,f=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const u=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,u);else{f.sort((p,m)=>p.start-m.start);let h=0;for(let p=1;p<f.length;p++){const m=f[h],_=f[p];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++h,f[h]=_)}f.length=h+1;for(let p=0,m=f.length;p<m;p++){const _=f[p];n.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var ST=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wT=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,ET=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,TT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,AT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,RT=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,CT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,PT=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,LT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,IT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,NT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,DT=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,UT=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,FT=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,OT=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,kT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,BT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,HT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,GT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,VT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,WT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,XT=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,qT=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,YT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$T=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,KT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ZT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,JT="gl_FragColor = linearToOutputTexel( gl_FragColor );",QT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,e2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,t2=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,n2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,i2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,r2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,s2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,o2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,a2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l2=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,c2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,h2=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,f2=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,d2=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,p2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,m2=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,g2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v2=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_2=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,x2=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,y2=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,M2=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,S2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,w2=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,E2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,T2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,R2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,C2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,P2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,L2=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,I2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,N2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,D2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,U2=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,F2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O2=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,k2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,B2=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,H2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,W2=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,X2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,q2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Y2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,K2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Z2=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,J2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Q2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,j2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,iA=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,rA=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,sA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,oA=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,aA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lA=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,cA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uA=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,hA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pA=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,mA=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,gA=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,vA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,_A=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,xA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,yA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const MA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,SA=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,EA=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,TA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,AA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,RA=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,CA=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,PA=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,LA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,IA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,NA=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,DA=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,UA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,FA=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,OA=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kA=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zA=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,BA=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,HA=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,GA=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,VA=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,WA=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,XA=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,qA=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,YA=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$A=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,KA=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ZA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,JA=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,QA=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,jA=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,eb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ht={alphahash_fragment:ST,alphahash_pars_fragment:wT,alphamap_fragment:ET,alphamap_pars_fragment:TT,alphatest_fragment:AT,alphatest_pars_fragment:bT,aomap_fragment:RT,aomap_pars_fragment:CT,batching_pars_vertex:PT,batching_vertex:LT,begin_vertex:IT,beginnormal_vertex:NT,bsdfs:DT,iridescence_fragment:UT,bumpmap_pars_fragment:FT,clipping_planes_fragment:OT,clipping_planes_pars_fragment:kT,clipping_planes_pars_vertex:zT,clipping_planes_vertex:BT,color_fragment:HT,color_pars_fragment:GT,color_pars_vertex:VT,color_vertex:WT,common:XT,defaultnormal_vertex:qT,displacementmap_pars_vertex:YT,displacementmap_vertex:$T,emissivemap_fragment:KT,emissivemap_pars_fragment:ZT,colorspace_fragment:JT,colorspace_pars_fragment:QT,envmap_fragment:jT,envmap_common_pars_fragment:e2,envmap_pars_fragment:t2,envmap_pars_vertex:n2,envmap_physical_pars_fragment:d2,envmap_vertex:i2,fog_vertex:r2,fog_pars_vertex:s2,fog_fragment:o2,fog_pars_fragment:a2,gradientmap_pars_fragment:l2,lightmap_pars_fragment:c2,lights_lambert_fragment:u2,lights_lambert_pars_fragment:h2,lights_pars_begin:f2,lights_toon_fragment:p2,lights_toon_pars_fragment:m2,lights_phong_fragment:g2,lights_phong_pars_fragment:v2,lights_physical_fragment:_2,lights_physical_pars_fragment:x2,lights_fragment_begin:y2,lights_fragment_maps:M2,lights_fragment_end:S2,lightprobes_pars_fragment:w2,logdepthbuf_fragment:E2,logdepthbuf_pars_fragment:T2,logdepthbuf_pars_vertex:A2,logdepthbuf_vertex:b2,map_fragment:R2,map_pars_fragment:C2,map_particle_fragment:P2,map_particle_pars_fragment:L2,metalnessmap_fragment:I2,metalnessmap_pars_fragment:N2,morphinstance_vertex:D2,morphcolor_vertex:U2,morphnormal_vertex:F2,morphtarget_pars_vertex:O2,morphtarget_vertex:k2,normal_fragment_begin:z2,normal_fragment_maps:B2,normal_pars_fragment:H2,normal_pars_vertex:G2,normal_vertex:V2,normalmap_pars_fragment:W2,clearcoat_normal_fragment_begin:X2,clearcoat_normal_fragment_maps:q2,clearcoat_pars_fragment:Y2,iridescence_pars_fragment:$2,opaque_fragment:K2,packing:Z2,premultiplied_alpha_fragment:J2,project_vertex:Q2,dithering_fragment:j2,dithering_pars_fragment:eA,roughnessmap_fragment:tA,roughnessmap_pars_fragment:nA,shadowmap_pars_fragment:iA,shadowmap_pars_vertex:rA,shadowmap_vertex:sA,shadowmask_pars_fragment:oA,skinbase_vertex:aA,skinning_pars_vertex:lA,skinning_vertex:cA,skinnormal_vertex:uA,specularmap_fragment:hA,specularmap_pars_fragment:fA,tonemapping_fragment:dA,tonemapping_pars_fragment:pA,transmission_fragment:mA,transmission_pars_fragment:gA,uv_pars_fragment:vA,uv_pars_vertex:_A,uv_vertex:xA,worldpos_vertex:yA,background_vert:MA,background_frag:SA,backgroundCube_vert:wA,backgroundCube_frag:EA,cube_vert:TA,cube_frag:AA,depth_vert:bA,depth_frag:RA,distance_vert:CA,distance_frag:PA,equirect_vert:LA,equirect_frag:IA,linedashed_vert:NA,linedashed_frag:DA,meshbasic_vert:UA,meshbasic_frag:FA,meshlambert_vert:OA,meshlambert_frag:kA,meshmatcap_vert:zA,meshmatcap_frag:BA,meshnormal_vert:HA,meshnormal_frag:GA,meshphong_vert:VA,meshphong_frag:WA,meshphysical_vert:XA,meshphysical_frag:qA,meshtoon_vert:YA,meshtoon_frag:$A,points_vert:KA,points_frag:ZA,shadow_vert:JA,shadow_frag:QA,sprite_vert:jA,sprite_frag:eb},Fe={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},sr={basic:{uniforms:Xn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:Xn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new be(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:Xn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:Xn([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:Xn([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new be(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:Xn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:Xn([Fe.points,Fe.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:Xn([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:Xn([Fe.common,Fe.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:Xn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:Xn([Fe.sprite,Fe.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:Xn([Fe.common,Fe.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:Xn([Fe.lights,Fe.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};sr.physical={uniforms:Xn([sr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};const eu={r:0,b:0,g:0},tb=new St,y1=new ct;y1.set(-1,0,0,0,1,0,0,0,1);function nb(n,e,t,i,r,s){const o=new be(0);let a=r===!0?0:1,l,c,u=null,f=0,h=null;function p(v){let x=v.isScene===!0?v.background:null;if(x&&x.isTexture){const M=v.backgroundBlurriness>0;x=e.get(x,M)}return x}function m(v){let x=!1;const M=p(v);M===null?g(o,a):M&&M.isColor&&(g(M,1),x=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||x)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(v,x){const M=p(x);M&&M.isCubeTexture?(c===void 0&&(c=new Pe(new pi(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:_a(sr.backgroundCube.uniforms),vertexShader:sr.backgroundCube.vertexShader,fragmentShader:sr.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,w,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(tb.makeRotationFromEuler(x.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(y1),c.material.toneMapped=Mt.getTransfer(M.colorSpace)!==Pt,(u!==M||f!==M.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,h=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Pe(new bs(2,2),new En({name:"BackgroundMaterial",uniforms:_a(sr.background.uniforms),vertexShader:sr.background.vertexShader,fragmentShader:sr.background.fragmentShader,side:eo,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Mt.getTransfer(M.colorSpace)!==Pt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,h=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,x){v.getRGB(eu,m1(n)),t.buffers.color.setClear(eu.r,eu.g,eu.b,x,s)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,x=1){o.set(v),a=x,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,g(o,a)},render:m,addToRenderList:_,dispose:d}}function ib(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,o=!1;function a(I,D,H,N,Y){let re=!1;const W=f(I,N,H,D);s!==W&&(s=W,c(s.object)),re=p(I,N,H,Y),re&&m(I,N,H,Y),Y!==null&&e.update(Y,n.ELEMENT_ARRAY_BUFFER),(re||o)&&(o=!1,M(I,D,H,N),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function u(I){return n.deleteVertexArray(I)}function f(I,D,H,N){const Y=N.wireframe===!0;let re=i[D.id];re===void 0&&(re={},i[D.id]=re);const W=I.isInstancedMesh===!0?I.id:0;let q=re[W];q===void 0&&(q={},re[W]=q);let G=q[H.id];G===void 0&&(G={},q[H.id]=G);let Z=G[Y];return Z===void 0&&(Z=h(l()),G[Y]=Z),Z}function h(I){const D=[],H=[],N=[];for(let Y=0;Y<t;Y++)D[Y]=0,H[Y]=0,N[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:H,attributeDivisors:N,object:I,attributes:{},index:null}}function p(I,D,H,N){const Y=s.attributes,re=D.attributes;let W=0;const q=H.getAttributes();for(const G in q)if(q[G].location>=0){const j=Y[G];let xe=re[G];if(xe===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(xe=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(xe=I.instanceColor)),j===void 0||j.attribute!==xe||xe&&j.data!==xe.data)return!0;W++}return s.attributesNum!==W||s.index!==N}function m(I,D,H,N){const Y={},re=D.attributes;let W=0;const q=H.getAttributes();for(const G in q)if(q[G].location>=0){let j=re[G];j===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(j=I.instanceColor));const xe={};xe.attribute=j,j&&j.data&&(xe.data=j.data),Y[G]=xe,W++}s.attributes=Y,s.attributesNum=W,s.index=N}function _(){const I=s.newAttributes;for(let D=0,H=I.length;D<H;D++)I[D]=0}function g(I){d(I,0)}function d(I,D){const H=s.newAttributes,N=s.enabledAttributes,Y=s.attributeDivisors;H[I]=1,N[I]===0&&(n.enableVertexAttribArray(I),N[I]=1),Y[I]!==D&&(n.vertexAttribDivisor(I,D),Y[I]=D)}function v(){const I=s.newAttributes,D=s.enabledAttributes;for(let H=0,N=D.length;H<N;H++)D[H]!==I[H]&&(n.disableVertexAttribArray(H),D[H]=0)}function x(I,D,H,N,Y,re,W){W===!0?n.vertexAttribIPointer(I,D,H,Y,re):n.vertexAttribPointer(I,D,H,N,Y,re)}function M(I,D,H,N){_();const Y=N.attributes,re=H.getAttributes(),W=D.defaultAttributeValues;for(const q in re){const G=re[q];if(G.location>=0){let Z=Y[q];if(Z===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(Z=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(Z=I.instanceColor)),Z!==void 0){const j=Z.normalized,xe=Z.itemSize,fe=e.get(Z);if(fe===void 0)continue;const F=fe.buffer,V=fe.type,oe=fe.bytesPerElement,le=V===n.INT||V===n.UNSIGNED_INT||Z.gpuType===Jm;if(Z.isInterleavedBufferAttribute){const ue=Z.data,Le=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,rt=Z.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let ze=0;ze<G.locationSize;ze++)d(G.location+ze,ue.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let ze=0;ze<G.locationSize;ze++)g(G.location+ze);n.bindBuffer(n.ARRAY_BUFFER,F);for(let ze=0;ze<G.locationSize;ze++)x(G.location+ze,xe/G.locationSize,V,j,Le*oe,(rt+xe/G.locationSize*ze)*oe,le)}else{if(Z.isInstancedBufferAttribute){for(let ue=0;ue<G.locationSize;ue++)d(G.location+ue,Z.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ue=0;ue<G.locationSize;ue++)g(G.location+ue);n.bindBuffer(n.ARRAY_BUFFER,F);for(let ue=0;ue<G.locationSize;ue++)x(G.location+ue,xe/G.locationSize,V,j,xe*oe,xe/G.locationSize*ue*oe,le)}}else if(W!==void 0){const j=W[q];if(j!==void 0)switch(j.length){case 2:n.vertexAttrib2fv(G.location,j);break;case 3:n.vertexAttrib3fv(G.location,j);break;case 4:n.vertexAttrib4fv(G.location,j);break;default:n.vertexAttrib1fv(G.location,j)}}}}v()}function E(){C();for(const I in i){const D=i[I];for(const H in D){const N=D[H];for(const Y in N){const re=N[Y];for(const W in re)u(re[W].object),delete re[W];delete N[Y]}}delete i[I]}}function w(I){if(i[I.id]===void 0)return;const D=i[I.id];for(const H in D){const N=D[H];for(const Y in N){const re=N[Y];for(const W in re)u(re[W].object),delete re[W];delete N[Y]}}delete i[I.id]}function y(I){for(const D in i){const H=i[D];for(const N in H){const Y=H[N];if(Y[I.id]===void 0)continue;const re=Y[I.id];for(const W in re)u(re[W].object),delete re[W];delete Y[I.id]}}}function S(I){for(const D in i){const H=i[D],N=I.isInstancedMesh===!0?I.id:0,Y=H[N];if(Y!==void 0){for(const re in Y){const W=Y[re];for(const q in W)u(W[q].object),delete W[q];delete Y[re]}delete H[N],Object.keys(H).length===0&&delete i[D]}}}function C(){R(),o=!0,s!==r&&(s=r,c(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function rb(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let p=0;p<u;p++)h+=c[p];t.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function sb(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const y=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(y){return!(y!==Xi&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){const S=y===Kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==ii&&y!==Wi&&!S&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(lt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:M,maxSamples:E,samples:w}}function ob(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Jr,a=new ct,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const p=f.length!==0||h||i!==0||r;return r=h,i=f.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,p){const m=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,d=n.get(f);if(!r||m===null||m.length===0||s&&!g)s?u(null):c();else{const v=s?0:i,x=v*4;let M=d.clippingState||null;l.value=M,M=u(m,h,x,p);for(let E=0;E!==x;++E)M[E]=t[E];d.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,p,m){const _=f!==null?f.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const d=p+_*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<d)&&(g=new Float32Array(d));for(let x=0,M=p;x!==_;++x,M+=4)o.copy(f[x]).applyMatrix4(v,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}class x0 extends Zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new n1(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new pi(5,5,5),s=new En({name:"CubemapFromEquirect",uniforms:_a(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:kn,blending:qs});s.uniforms.tEquirect.value=t;const o=new Pe(r,s),a=t.minFilter;return t.minFilter===rs&&(t.minFilter=On),new Yp(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const Cv=256,ab=3,lb=20,M1=256,S1=16,cb=3,ub=new A,hb=new be;class Jl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Yp(1,10,null),this._boxMesh=new Pe(new pi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=ub}=s,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,h=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(hb));const g=new Yp(i,r,u);return g.position.copy(a),g.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=p,l.autoClearStencil=m,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Iv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cv,jw(e))}_fromTexture(e,t){e.mapping===ha||e.mapping===Hl?this._setSize(e.image.length===0?Cv:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Pv(e,!1,!1),i=Math.log2(e)-ab;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Pv(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ha||e.mapping===Hl?(this._cubemapMaterial===null&&(this._cubemapMaterial=Iv()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Lv()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=fb(),this._integrationMaterial=db());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/S1);for(let o=0;o<=i;o++){const a=Jl.lodToRoughness(o,i);if(o>i-cb)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(M1*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=pb());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function Pv(n,e,t){return new x0(n,{minFilter:rs,generateMipmaps:e,type:Kn,colorSpace:ch,depthBuffer:t})}function sc(n,e,t){return new En({name:n,uniforms:e,vertexShader:ht.cube_vert,fragmentShader:t,side:kn,blending:qs,depthTest:!1,depthWrite:!1})}function fb(){return sc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${M1}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function db(){return sc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:S1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function pb(){return sc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lb}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Lv(){return sc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Iv(){return sc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function mb(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,p=!1){return h==null?null:p?o(h):s(h)}function s(h){if(h&&h.isTexture){const p=h.mapping;if(p===gf||p===vf)if(e.has(h)){const m=e.get(h).texture;return a(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const _=new x0(m.height);return _.fromEquirectangularTexture(n,h),e.set(h,_),h.addEventListener("dispose",c),a(_.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const p=h.mapping,m=p===gf||p===vf,_=p===ha||p===Hl;if(m||_){let g=t.get(h);const d=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return i===null&&(i=new Jl(n)),g=m?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{const v=h.image;return m&&v&&v.height>0||_&&v&&l(v)?(i===null&&(i=new Jl(n)),g=m?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function a(h,p){return p===gf?h.mapping=ha:p===vf&&(h.mapping=Hl),h}function l(h){let p=0;const m=6;for(let _=0;_<m;_++)h[_]!==void 0&&p++;return p===m}function c(h){const p=h.target;p.removeEventListener("dispose",c);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function u(h){const p=h.target;p.removeEventListener("dispose",u);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function gb(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Qo("WebGLRenderer: "+i+" extension not supported."),r}}}function vb(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(m=>delete r[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete r[m.id],o.unregister(m);const _=s.get(m);_&&(e.remove(_),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,_){return r[_.id]!==void 0||(_.addEventListener("dispose",a),r[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(m){const _=m.attributes;for(const g in _)e.update(_[g],n.ARRAY_BUFFER)}function f(m){const _=m.index,g=m.attributes.position;let d=0;if(g===void 0)return;const v=_!==null?_.array.length:g.array.length/3-1,x=g.count>=65535?t1:e1,M=new x(Math.ceil(v/3)*6,1),E=M.array;if(_!==null){const y=_.array;d=_.version;for(let S=0,C=0;S<v;S+=3){const R=y[S+0],I=y[S+1],D=y[S+2];E[C++]=R,E[C++]=I,E[C++]=I,E[C++]=D,E[C++]=D,E[C++]=R}}else{d=g.version;for(let y=0,S=0;y<v;y+=3){const C=y+0,R=y+1,I=y+2;E[S++]=C,E[S++]=R,E[S++]=R,E[S++]=I,E[S++]=I,E[S++]=C}}M.version=d;const w=s.get(m);w&&e.remove(w),s.set(m,M)}function h(m){const _=s.get(m);if(_){const g=m.index;g!==null&&_.version<g.version&&f(m)}else f(m);return s.get(m)}function p(){for(const m in r){const _=r[m].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:h,dispose:p}}function _b(n,e,t){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,h){n.drawElements(i,h,s,f*o),t.update(h,i,1)}function c(f,h,p){p!==0&&(n.drawElementsInstanced(i,h,s,f*o,p),t.update(h,i,p))}function u(f,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,f,0,p);let _=0;for(let g=0;g<p;g++)_+=h[g];t.update(_,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function xb(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:At("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function yb(n,e,t){const i=new WeakMap,r=new Ht;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let h=i.get(a);if(h===void 0||h.count!==f){let R=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",R)};var p=R;h!==void 0&&h.texture.dispose();const m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;m===!0&&(M=1),_===!0&&(M=2),g===!0&&(M=3);let E=a.attributes.position.count*M,w=1;E>e.maxTextureSize&&(w=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const y=new Float32Array(E*w*4*f),S=new Jy(y,E,w,f);S.type=Wi,S.needsUpdate=!0;const C=M*4;for(let I=0;I<f;I++){const D=d[I],H=v[I],N=x[I],Y=E*w*4*I;for(let re=0;re<D.count;re++){const W=re*C;m===!0&&(r.fromBufferAttribute(D,re),y[Y+W+0]=r.x,y[Y+W+1]=r.y,y[Y+W+2]=r.z,y[Y+W+3]=0),_===!0&&(r.fromBufferAttribute(H,re),y[Y+W+4]=r.x,y[Y+W+5]=r.y,y[Y+W+6]=r.z,y[Y+W+7]=0),g===!0&&(r.fromBufferAttribute(N,re),y[Y+W+8]=r.x,y[Y+W+9]=r.y,y[Y+W+10]=r.z,y[Y+W+11]=N.itemSize===4?r.w:1)}}h={count:f,texture:S,size:new ve(E,w)},i.set(a,h),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const _=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function Mb(n,e,t,i,r){let s=new WeakMap;function o(c){const u=r.render.frame,f=c.geometry,h=e.get(c,f);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return h}function a(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}const Sb={[Xm]:"LINEAR_TONE_MAPPING",[qm]:"REINHARD_TONE_MAPPING",[Ym]:"CINEON_TONE_MAPPING",[zh]:"ACES_FILMIC_TONE_MAPPING",[Km]:"AGX_TONE_MAPPING",[Zm]:"NEUTRAL_TONE_MAPPING",[$m]:"CUSTOM_TONE_MAPPING"};function wb(n,e,t,i,r,s){const o=new Zn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const u=new Ct;u.setAttribute("position",new et([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new et([0,2,0,0,2,0],2));const f=new g1({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new Pe(u,f),p=new _0(-1,1,1,-1,0,1);let m=null,_=null,g=!1,d,v=null,x=[],M=!1;this.setSize=function(E,w){o.setSize(E,w),a!==null&&a.setSize(E,w),l!==null&&l.setSize(E,w);for(let y=0;y<x.length;y++){const S=x[y];S.setSize&&S.setSize(E,w)}},this.setEffects=function(E){x=E,M=x.length>0&&x[0].isRenderPass===!0;const w=o.width,y=o.height;x.length>0&&a===null&&(a=new Zn(w,y,{type:Kn,depthBuffer:!1,stencilBuffer:!1}),l=new Zn(w,y,{type:Kn,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&x.some(C=>C.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new ga(w,y),s===!0&&(c.format=ss,c.type=fa)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let C=0;C<x.length;C++){const R=x[C];R.setSize&&R.setSize(w,y),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(E,w){if(g||E.toneMapping===Pr&&x.length===0)return!1;if(v=w,w!==null){const y=w.width,S=w.height;(o.width!==y||o.height!==S)&&this.setSize(y,S)}return M===!1&&E.setRenderTarget(o),d=E.toneMapping,E.toneMapping=Pr,!0},this.hasRenderPass=function(){return M},this.end=function(E,w){E.toneMapping=d,g=!0;let y=o,S=a;for(let C=0;C<x.length;C++){const R=x[C];R.enabled!==!1&&(R.render(E,S,y,w),R.needsSwap!==!1&&(y=S,S=S===a?l:a))}if(m!==E.outputColorSpace||_!==E.toneMapping){m=E.outputColorSpace,_=E.toneMapping,f.defines={},Mt.getTransfer(m)===Pt&&(f.defines.SRGB_TRANSFER="");const C=Sb[_];C&&(f.defines[C]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=y.texture,E.setRenderTarget(v),E.render(h,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}const w1=new zn,E1=new ga(1,1),T1=new i1(1),A1=new Jy,b1=new aE,R1=new n1,Nv=[],Dv=[],Uv=new Float32Array(16),Fv=new Float32Array(9),Ov=new Float32Array(4);function Ea(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Nv[r];if(s===void 0&&(s=new Float32Array(r),Nv[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function mn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function gn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Hh(n,e){let t=Dv[e];t===void 0&&(t=new Int32Array(e),Dv[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Eb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Tb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;n.uniform2fv(this.addr,e),gn(t,e)}}function Ab(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mn(t,e))return;n.uniform3fv(this.addr,e),gn(t,e)}}function bb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;n.uniform4fv(this.addr,e),gn(t,e)}}function Rb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(mn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,i))return;Ov.set(i),n.uniformMatrix2fv(this.addr,!1,Ov),gn(t,i)}}function Cb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(mn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,i))return;Fv.set(i),n.uniformMatrix3fv(this.addr,!1,Fv),gn(t,i)}}function Pb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(mn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,i))return;Uv.set(i),n.uniformMatrix4fv(this.addr,!1,Uv),gn(t,i)}}function Lb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Ib(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;n.uniform2iv(this.addr,e),gn(t,e)}}function Nb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;n.uniform3iv(this.addr,e),gn(t,e)}}function Db(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;n.uniform4iv(this.addr,e),gn(t,e)}}function Ub(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Fb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;n.uniform2uiv(this.addr,e),gn(t,e)}}function Ob(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;n.uniform3uiv(this.addr,e),gn(t,e)}}function kb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;n.uniform4uiv(this.addr,e),gn(t,e)}}function Gh(n){return n.version===0&&(n.compareFunction=Ky,n.needsUpdate=!0),n}function zb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Gh(E1):s=w1,t.setTexture2D(e||s,r)}function Bb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||b1,r)}function Hb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Gh(T1):s=R1,t.setTextureCube(e||s,r)}function Gb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||A1,r)}function Vb(n){switch(n){case 5126:return Eb;case 35664:return Tb;case 35665:return Ab;case 35666:return bb;case 35674:return Rb;case 35675:return Cb;case 35676:return Pb;case 5124:case 35670:return Lb;case 35667:case 35671:return Ib;case 35668:case 35672:return Nb;case 35669:case 35673:return Db;case 5125:return Ub;case 36294:return Fb;case 36295:return Ob;case 36296:return kb;case 35678:case 36198:case 36298:case 36306:case 35682:return zb;case 35679:case 36299:case 36307:return Bb;case 35680:case 36300:case 36308:case 36293:return Hb;case 36289:case 36303:case 36311:case 36292:return Gb}}function Wb(n,e){n.uniform1fv(this.addr,e)}function Xb(n,e){const t=Ea(e,this.size,2);n.uniform2fv(this.addr,t)}function qb(n,e){const t=Ea(e,this.size,3);n.uniform3fv(this.addr,t)}function Yb(n,e){const t=Ea(e,this.size,4);n.uniform4fv(this.addr,t)}function $b(n,e){const t=Ea(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Kb(n,e){const t=Ea(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Zb(n,e){const t=Ea(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Jb(n,e){n.uniform1iv(this.addr,e)}function Qb(n,e){n.uniform2iv(this.addr,e)}function jb(n,e){n.uniform3iv(this.addr,e)}function e3(n,e){n.uniform4iv(this.addr,e)}function t3(n,e){n.uniform1uiv(this.addr,e)}function n3(n,e){n.uniform2uiv(this.addr,e)}function i3(n,e){n.uniform3uiv(this.addr,e)}function r3(n,e){n.uniform4uiv(this.addr,e)}function s3(n,e,t){const i=this.cache,r=e.length,s=Hh(t,r);mn(i,s)||(n.uniform1iv(this.addr,s),gn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Gh(E1):o=w1;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function o3(n,e,t){const i=this.cache,r=e.length,s=Hh(t,r);mn(i,s)||(n.uniform1iv(this.addr,s),gn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||b1,s[o])}function a3(n,e,t){const i=this.cache,r=e.length,s=Hh(t,r);mn(i,s)||(n.uniform1iv(this.addr,s),gn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Gh(T1):o=R1;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function l3(n,e,t){const i=this.cache,r=e.length,s=Hh(t,r);mn(i,s)||(n.uniform1iv(this.addr,s),gn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||A1,s[o])}function c3(n){switch(n){case 5126:return Wb;case 35664:return Xb;case 35665:return qb;case 35666:return Yb;case 35674:return $b;case 35675:return Kb;case 35676:return Zb;case 5124:case 35670:return Jb;case 35667:case 35671:return Qb;case 35668:case 35672:return jb;case 35669:case 35673:return e3;case 5125:return t3;case 36294:return n3;case 36295:return i3;case 36296:return r3;case 35678:case 36198:case 36298:case 36306:case 35682:return s3;case 35679:case 36299:case 36307:return o3;case 35680:case 36300:case 36308:case 36293:return a3;case 36289:case 36303:case 36311:case 36292:return l3}}class u3{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Vb(t.type)}}class h3{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=c3(t.type)}}class f3{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Yf=/(\w+)(\])?(\[|\.)?/g;function kv(n,e){n.seq.push(e),n.map[e.id]=e}function d3(n,e,t){const i=n.name,r=i.length;for(Yf.lastIndex=0;;){const s=Yf.exec(i),o=Yf.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){kv(t,c===void 0?new u3(a,n,e):new h3(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new f3(a),kv(t,f)),t=f}}}class Iu{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);d3(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function zv(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const p3=37297;let m3=0;function g3(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Bv=new ct;function v3(n){Mt._getMatrix(Bv,Mt.workingColorSpace,n);const e=`mat3( ${Bv.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(n)){case uh:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return lt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Hv(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+g3(n.getShaderSource(e),a)}else return s}function _3(n,e){const t=v3(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const x3={[Xm]:"Linear",[qm]:"Reinhard",[Ym]:"Cineon",[zh]:"ACESFilmic",[Km]:"AgX",[Zm]:"Neutral",[$m]:"Custom"};function y3(n,e){const t=x3[e];return t===void 0?(lt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const tu=new A;function M3(){Mt.getLuminanceCoefficients(tu);const n=tu.x.toFixed(4),e=tu.y.toFixed(4),t=tu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rl).join(`
`)}function w3(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function E3(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function rl(n){return n!==""}function Gv(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Vv(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const T3=/^[ \t]*#include +<([\w\d./]+)>/gm;function $p(n){return n.replace(T3,A3)}function A3(n,e){const t=ht[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return $p(t)}const b3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wv(n){return n.replace(b3,R3)}function R3(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Xv(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const C3={[Au]:"SHADOWMAP_TYPE_PCF",[nl]:"SHADOWMAP_TYPE_VSM"};function P3(n){return C3[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const L3={[Hl]:"ENVMAP_MODE_REFRACTION"};function I3(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":L3[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const N3={[kh]:"ENVMAP_BLENDING_MULTIPLY",[Fw]:"ENVMAP_BLENDING_MIX",[Ow]:"ENVMAP_BLENDING_ADD"};function D3(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":N3[n.combine]||"ENVMAP_BLENDING_NONE"}function U3(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=P3(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=I3(t),f=D3(t),h=S3(t),p=w3(s),m=r.createProgram();let _,g,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(rl).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(rl).join(`
`),g.length>0&&(g+=`
`)):(_=[Xv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rl).join(`
`),g=[Xv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pr?"#define TONE_MAPPING":"",t.toneMapping!==Pr?ht.tonemapping_pars_fragment:"",t.toneMapping!==Pr?y3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,_3("linearToOutputTexel",t.outputColorSpace),M3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(rl).join(`
`)),o=$p(o),o=Gv(o,t),o=Vv(o,t),a=$p(a),a=Gv(a,t),a=Vv(a,t),o=Wv(o),a=Wv(a),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===Vg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const v=d+_+o,x=d+g+a,M=zv(r,r.VERTEX_SHADER,v),E=zv(r,r.FRAGMENT_SHADER,x);r.attachShader(m,M),r.attachShader(m,E),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function w(R){if(n.debug.checkShaderErrors){const I=r.getProgramInfoLog(m)||"",D=r.getShaderInfoLog(M)||"",H=r.getShaderInfoLog(E)||"",N=I.trim(),Y=D.trim(),re=H.trim();let W=!0,q=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,M,E);else{const G=Hv(r,M,"vertex"),Z=Hv(r,E,"fragment");At("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+N+`
`+G+`
`+Z)}else N!==""?lt("WebGLProgram: Program Info Log:",N):(Y===""||re==="")&&(q=!1);q&&(R.diagnostics={runnable:W,programLog:N,vertexShader:{log:Y,prefix:_},fragmentShader:{log:re,prefix:g}})}r.deleteShader(M),r.deleteShader(E),y=new Iu(r,m),S=E3(r,m)}let y;this.getUniforms=function(){return y===void 0&&w(this),y};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(m,p3)),C},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=m3++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=E,this}let F3=0;class O3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new k3(e),t.set(e,i)),i}}class k3{constructor(e){this.id=F3++,this.code=e,this.usedTimes=0}}function z3(n){return n===to||n===ah||n===lh}function B3(n,e,t,i,r,s){const o=new Qy,a=new O3,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,S,C,R,I,D){const H=R.fog,N=I.geometry,Y=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,re=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,W=e.get(y.envMap||Y,re),q=h[y.type];let G=i.precision;y.precision!==null&&(G=i.getMaxPrecision(y.precision),G!==y.precision&&lt("WebGLProgram.getParameters:",y.precision,"not supported, using",G,"instead."));const Z=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,j=Z!==void 0?Z.length:0;let xe=0;N.morphAttributes.position!==void 0&&(xe=1),N.morphAttributes.normal!==void 0&&(xe=2),N.morphAttributes.color!==void 0&&(xe=3);let fe,F,V,oe;if(q){const Ee=sr[q];fe=Ee.vertexShader,F=Ee.fragmentShader}else{fe=y.vertexShader,F=y.fragmentShader;const Ee=a.getVertexShaderStage(y),pt=a.getFragmentShaderStage(y);a.update(y,Ee,pt),V=Ee.id,oe=pt.id}const le=n.getRenderTarget(),ue=n.state.buffers.depth.getReversed(),Le=I.isInstancedMesh===!0,rt=I.isBatchedMesh===!0,ze=!!y.map,Qe=!!y.matcap,Ge=!!W,ce=Ge&&W.isPMREMTexture===!0,me=!!y.aoMap,_e=!!y.lightMap,ge=!!y.bumpMap&&y.wireframe===!1,Me=!!y.normalMap,tt=!!y.displacementMap,Ue=!!y.emissiveMap,st=!!y.metalnessMap,ot=!!y.roughnessMap,Ke=y.anisotropy>0,O=y.clearcoat>0,mt=y.diffuseRoughness>0,nt=y.dispersion>0,dt=y.retroreflectivity>0,Ce=y.iridescence>0,ft=y.sheen>0,Oe=y.transmission>0,Je=Ke&&!!y.anisotropyMap,P=O&&!!y.clearcoatMap,T=O&&!!y.clearcoatNormalMap,J=O&&!!y.clearcoatRoughnessMap,pe=mt&&!!y.diffuseRoughnessMap,he=Ce&&!!y.iridescenceMap,we=Ce&&!!y.iridescenceThicknessMap,k=ft&&!!y.sheenColorMap,B=ft&&!!y.sheenRoughnessMap,X=!!y.specularMap,se=!!y.specularColorMap,L=!!y.specularIntensityMap,Q=Oe&&!!y.transmissionMap,ie=Oe&&!!y.thicknessMap,Re=!!y.gradientMap,ye=!!y.alphaMap,U=y.alphaTest>0,ee=!!y.alphaHash,de=!!y.extensions;let $=Pr;y.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&($=n.toneMapping);const Se=ce?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Be={shaderID:q,shaderType:y.type,shaderName:y.name,vertexShader:fe,fragmentShader:F,defines:y.defines,customVertexShaderID:V,customFragmentShaderID:oe,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:G,batching:rt,batchingColor:rt&&I._colorsTexture!==null,instancing:Le,instancingColor:Le&&I.instanceColor!==null,instancingMorph:Le&&I.morphTexture!==null,outputColorSpace:le===null?n.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Mt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:ze,matcap:Qe,envMap:Ge,envMapMode:Ge&&W.mapping,envMapPMREM:ce,envMapMaxLod:ce?Se.length-1:null,envMapSize:ce?Se[0].width:null,aoMap:me,lightMap:_e,bumpMap:ge,normalMap:Me,displacementMap:tt,emissiveMap:Ue,normalMapObjectSpace:Me&&y.normalMapType===Bw,normalMapTangentSpace:Me&&y.normalMapType===da,packedNormalMap:Me&&y.normalMapType===da&&z3(y.normalMap.format),metalnessMap:st,roughnessMap:ot,anisotropy:Ke,anisotropyMap:Je,clearcoat:O,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:J,diffuseRoughness:mt,diffuseRoughnessMap:pe,dispersion:nt,retroreflection:dt,iridescence:Ce,iridescenceMap:he,iridescenceThicknessMap:we,sheen:ft,sheenColorMap:k,sheenRoughnessMap:B,specularMap:X,specularColorMap:se,specularIntensityMap:L,transmission:Oe,transmissionMap:Q,thicknessMap:ie,gradientMap:Re,opaque:y.transparent===!1&&y.blending===_l&&y.alphaToCoverage===!1,alphaMap:ye,alphaTest:U,alphaHash:ee,combine:y.combine,mapUv:ze&&p(y.map.channel),aoMapUv:me&&p(y.aoMap.channel),lightMapUv:_e&&p(y.lightMap.channel),bumpMapUv:ge&&p(y.bumpMap.channel),normalMapUv:Me&&p(y.normalMap.channel),displacementMapUv:tt&&p(y.displacementMap.channel),emissiveMapUv:Ue&&p(y.emissiveMap.channel),metalnessMapUv:st&&p(y.metalnessMap.channel),roughnessMapUv:ot&&p(y.roughnessMap.channel),anisotropyMapUv:Je&&p(y.anisotropyMap.channel),clearcoatMapUv:P&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:he&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:k&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:B&&p(y.sheenRoughnessMap.channel),specularMapUv:X&&p(y.specularMap.channel),specularColorMapUv:se&&p(y.specularColorMap.channel),specularIntensityMapUv:L&&p(y.specularIntensityMap.channel),transmissionMapUv:Q&&p(y.transmissionMap.channel),thicknessMapUv:ie&&p(y.thicknessMap.channel),alphaMapUv:ye&&p(y.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Me||Ke),vertexNormals:!!N.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(ze||ye),fog:!!H,useFog:y.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||N.attributes.normal===void 0&&Me===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ue,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:xe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:D.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:$,decodeVideoTexture:ze&&y.map.isVideoTexture===!0&&Mt.getTransfer(y.map.colorSpace)===Pt,decodeVideoTextureEmissive:Ue&&y.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(y.emissiveMap.colorSpace)===Pt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Bt,flipSided:y.side===kn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:de&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&y.extensions.multiDraw===!0||rt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Be.vertexUv1s=l.has(1),Be.vertexUv2s=l.has(2),Be.vertexUv3s=l.has(3),l.clear(),Be}function _(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const C in y.defines)S.push(C),S.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(g(S,y),d(S,y),S.push(n.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function g(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function d(y,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function v(y){const S=h[y.type];let C;if(S){const R=sr[S];C=Zl.clone(R.uniforms)}else C=y.uniforms;return C}function x(y,S){let C=u.get(S);return C!==void 0?++C.usedTimes:(C=new U3(n,S,y,r),c.push(C),u.set(S,C)),C}function M(y){if(--y.usedTimes===0){const S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function E(y){a.remove(y)}function w(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:v,acquireProgram:x,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:w}}function H3(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function G3(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function qv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Yv(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function a(h,p,m,_,g,d){let v=n[e];return v===void 0?(v={id:h.id,object:h,geometry:p,material:m,materialVariant:o(h),groupOrder:_,renderOrder:h.renderOrder,z:g,group:d},n[e]=v):(v.id=h.id,v.object=h,v.geometry=p,v.material=m,v.materialVariant=o(h),v.groupOrder=_,v.renderOrder=h.renderOrder,v.z=g,v.group=d),e++,v}function l(h,p,m,_,g,d,v){v.reversedDepth===!0&&(g=-g);const x=a(h,p,m,_,g,d);m.transmission>0?i.push(x):m.transparent===!0?r.push(x):t.push(x)}function c(h,p,m,_,g,d){const v=a(h,p,m,_,g,d);m.transmission>0?i.unshift(v):m.transparent===!0?r.unshift(v):t.unshift(v)}function u(h,p){t.length>1&&t.sort(h||G3),i.length>1&&i.sort(p||qv),r.length>1&&r.sort(p||qv)}function f(){for(let h=e,p=n.length;h<p;h++){const m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:f,sort:u}}function V3(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new Yv,n.set(i,[o])):r>=s.length?(o=new Yv,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function W3(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new A,color:new be};break;case"SpotLight":t={position:new A,direction:new A,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new be,groundColor:new be};break;case"RectAreaLight":t={color:new be,position:new A,halfWidth:new A,halfHeight:new A};break}return n[e.id]=t,t}}}function X3(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let q3=0;function Y3(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function $3(n){const e=new W3,t=X3(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new A);const r=new A,s=new St,o=new St;function a(c){let u=0,f=0,h=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let p=0,m=0,_=0,g=0,d=0,v=0,x=0,M=0,E=0,w=0,y=0,S=0,C=0,R=0;c.sort(Y3);for(let D=0,H=c.length;D<H;D++){const N=c[D],Y=N.color,re=N.intensity,W=N.distance;let q=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===to?q=N.shadow.map.texture:q=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=Y.r*re,f+=Y.g*re,h+=Y.b*re;else if(N.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(N.sh.coefficients[G],re);R++}else if(N.isSunLight){const G=e.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const Z=N.shadow,j=t.get(N);j.shadowIntensity=Z.intensity,j.shadowBias=Z.bias,j.shadowNormalBias=Z.normalBias,j.shadowRadius=Z.radius,j.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),i.sunShadow[m]=j,i.sunShadowMap[m]=q;const xe=Z.getViewportCount();for(let fe=0;fe<xe;fe++)i.sunShadowMatrix[_+fe]=Z.getMatrix(fe),i.sunShadowCascade[_+fe]=Z._cascadeData[fe];_+=xe,m++}i.sun[p]=G,p++}else if(N.isDirectionalLight){const G=e.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const Z=N.shadow,j=t.get(N);j.shadowIntensity=Z.intensity,j.shadowBias=Z.bias,j.shadowNormalBias=Z.normalBias,j.shadowRadius=Z.radius,j.shadowMapSize=Z.mapSize,i.directionalShadow[g]=j,i.directionalShadowMap[g]=q,i.directionalShadowMatrix[g]=N.shadow.matrix,E++}i.directional[g]=G,g++}else if(N.isSpotLight){const G=e.get(N);G.position.setFromMatrixPosition(N.matrixWorld),G.color.copy(Y).multiplyScalar(re),G.distance=W,G.coneCos=Math.cos(N.angle),G.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),G.decay=N.decay,i.spot[v]=G;const Z=N.shadow;if(N.map&&(i.spotLightMap[S]=N.map,S++,Z.updateMatrices(N),N.castShadow&&C++),i.spotLightMatrix[v]=Z.matrix,N.castShadow){const j=t.get(N);j.shadowIntensity=Z.intensity,j.shadowBias=Z.bias,j.shadowNormalBias=Z.normalBias,j.shadowRadius=Z.radius,j.shadowMapSize=Z.mapSize,i.spotShadow[v]=j,i.spotShadowMap[v]=q,y++}v++}else if(N.isRectAreaLight){const G=e.get(N);G.color.copy(Y).multiplyScalar(re),G.halfWidth.set(N.width*.5,0,0),G.halfHeight.set(0,N.height*.5,0),i.rectArea[x]=G,x++}else if(N.isPointLight){const G=e.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),G.distance=N.distance,G.decay=N.decay,N.castShadow){const Z=N.shadow,j=t.get(N);j.shadowIntensity=Z.intensity,j.shadowBias=Z.bias,j.shadowNormalBias=Z.normalBias,j.shadowRadius=Z.radius,j.shadowMapSize=Z.mapSize,j.shadowCameraNear=Z.camera.near,j.shadowCameraFar=Z.camera.far,i.pointShadow[d]=j,i.pointShadowMap[d]=q,i.pointShadowMatrix[d]=N.shadow.matrix,w++}i.point[d]=G,d++}else if(N.isHemisphereLight){const G=e.get(N);G.skyColor.copy(N.color).multiplyScalar(re),G.groundColor.copy(N.groundColor).multiplyScalar(re),i.hemi[M]=G,M++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Fe.LTC_FLOAT_1,i.rectAreaLTC2=Fe.LTC_FLOAT_2):(i.rectAreaLTC1=Fe.LTC_HALF_1,i.rectAreaLTC2=Fe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;const I=i.hash;(I.sunLength!==p||I.directionalLength!==g||I.pointLength!==d||I.spotLength!==v||I.rectAreaLength!==x||I.hemiLength!==M||I.numSunShadows!==m||I.numDirectionalShadows!==E||I.numPointShadows!==w||I.numSpotShadows!==y||I.numSpotMaps!==S||I.numLightProbes!==R)&&(i.sun.length=p,i.directional.length=g,i.spot.length=v,i.rectArea.length=x,i.point.length=d,i.hemi.length=M,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+S-C,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=R,I.sunLength=p,I.directionalLength=g,I.pointLength=d,I.spotLength=v,I.rectAreaLength=x,I.hemiLength=M,I.numSunShadows=m,I.numDirectionalShadows=E,I.numPointShadows=w,I.numSpotShadows=y,I.numSpotMaps=S,I.numLightProbes=R,i.version=q3++)}function l(c,u){let f=0,h=0,p=0,m=0,_=0,g=0;const d=u.matrixWorldInverse;for(let v=0,x=c.length;v<x;v++){const M=c[v];if(M.isSunLight){const E=i.sun[f];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(d),f++}else if(M.isDirectionalLight){const E=i.directional[h];E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(d),h++}else if(M.isSpotLight){const E=i.spot[m];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(d),E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(d),m++}else if(M.isRectAreaLight){const E=i.rectArea[_];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(d),o.identity(),s.copy(M.matrixWorld),s.premultiply(d),o.extractRotation(s),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){const E=i.point[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(d),p++}else if(M.isHemisphereLight){const E=i.hemi[g];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(d),g++}}}return{setup:a,setupView:l,state:i}}function $v(n){const e=new $3(n),t=[],i=[],r=[];function s(f){u.camera=f,t.length=0,i.length=0,r.length=0}function o(f){f.isLightProbeGrid?r.push(f):t.push(f)}function a(f){i.push(f)}function l(){e.setup(t),r.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function K3(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new $v(n),e.set(r,[a])):s>=o.length?(a=new $v(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const Z3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J3=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Q3=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],j3=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],Kv=new St,qa=new A,$f=new A;function eR(n,e,t){let i=new Xl;const r=new ve,s=new ve,o=new Ht,a=new fT,l=new dT,c={},u=t.maxTextureSize,f={[eo]:kn,[kn]:eo,[Bt]:Bt},h=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:Z3,fragmentShader:J3}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const m=new Ct;m.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Pe(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Au;let d=this.type;this.render=function(w,y,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Oy&&(lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Au);const C=n.getRenderTarget(),R=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),D=n.state;D.setBlending(qs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const H=d!==this.type;H&&y.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(Y=>Y.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,Y=w.length;N<Y;N++){const re=w[N],W=re.shadow;if(W===void 0){lt("WebGLShadowMap:",re,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);const q=W.getFrameExtents();r.multiply(q),s.copy(W.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/q.x),r.x=s.x*q.x,W.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/q.y),r.y=s.y*q.y,W.mapSize.y=s.y));const G=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=G,W.map===null||H===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===nl){if(re.isPointLight){lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Zn(r.x,r.y,{format:to,type:Kn,minFilter:On,magFilter:On,generateMipmaps:!1}),W.map.texture.name=re.name+".shadowMap",W.map.depthTexture=new ga(r.x,r.y,Wi),W.map.depthTexture.name=re.name+".shadowMapDepth",W.map.depthTexture.format=_s,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=wn,W.map.depthTexture.magFilter=wn}else re.isPointLight?(W.map=new x0(r.x),W.map.depthTexture=new i1(r.x,hr)):(W.map=new Zn(r.x,r.y),W.map.depthTexture=new ga(r.x,r.y,hr)),W.map.depthTexture.name=re.name+".shadowMap",W.map.depthTexture.format=_s,this.type===Au?(W.map.depthTexture.compareFunction=G?$y:Yy,W.map.depthTexture.minFilter=On,W.map.depthTexture.magFilter=On):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=wn,W.map.depthTexture.magFilter=wn);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==r.x||W.map.height!==r.y)&&W.map.setSize(r.x,r.y);const Z=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();re.isPointLight!==!0&&W.updateMatrices(re,S);const j=W.camera.layers.mask&4294967294?W.camera.layers:S.layers;for(let xe=0;xe<Z;xe++){const fe=W.getCamera(xe);if(re.isPointLight){const F=W.camera,V=W.matrix,oe=re.distance||F.far;oe!==F.far&&(F.far=oe,F.updateProjectionMatrix()),qa.setFromMatrixPosition(re.matrixWorld),F.position.copy(qa),$f.copy(F.position),$f.add(Q3[xe]),F.up.copy(j3[xe]),F.lookAt($f),F.updateMatrixWorld(),V.makeTranslation(-qa.x,-qa.y,-qa.z),Kv.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Kv,F.coordinateSystem,F.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,xe),n.clear();else{xe===0&&(n.setRenderTarget(W.map),n.clear());const F=W.getViewport(xe);o.set(s.x*F.x,s.y*F.y,s.x*F.z,s.y*F.w),D.viewport(o)}i=W.getFrustum(xe),M(y,S,fe,re,j,this.type)}W.isPointLightShadow!==!0&&this.type===nl&&v(W,S),W.needsUpdate=!1}d=this.type,g.needsUpdate=!1,n.setRenderTarget(C,R,I)};function v(w,y){const S=e.update(_);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new Zn(r.x,r.y,{format:to,type:Kn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(y,null,S,h,_,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(y,null,S,p,_,null)}function x(w,y,S,C){let R=null;const I=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)R=I;else if(R=S.isPointLight===!0?l:a,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){const D=R.uuid,H=y.uuid;let N=c[D];N===void 0&&(N={},c[D]=N);let Y=N[H];Y===void 0&&(Y=R.clone(),N[H]=Y,y.addEventListener("dispose",E)),R=Y}if(R.visible=y.visible,R.wireframe=y.wireframe,C===nl?R.side=y.shadowSide!==null?y.shadowSide:y.side:R.side=y.shadowSide!==null?y.shadowSide:f[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const D=n.properties.get(R);D.light=S}return R}function M(w,y,S,C,R,I){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===nl)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);const N=e.update(w),Y=w.material;if(Array.isArray(Y)){const re=N.groups;for(let W=0,q=re.length;W<q;W++){const G=re[W],Z=Y[G.materialIndex];if(Z&&Z.visible){const j=x(w,Z,C,I);w.onBeforeShadow(n,w,y,S,N,j,G),n.renderBufferDirect(S,null,N,j,w,G),w.onAfterShadow(n,w,y,S,N,j,G)}}}else if(Y.visible){const re=x(w,Y,C,I);w.onBeforeShadow(n,w,y,S,N,re,null),n.renderBufferDirect(S,null,N,re,w,null),w.onAfterShadow(n,w,y,S,N,re,null)}}const H=w.children;for(let N=0,Y=H.length;N<Y;N++)M(H[N],y,S,C,R,I)}function E(w){w.target.removeEventListener("dispose",E);for(const S in c){const C=c[S],R=w.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function tR(n,e){function t(){let L=!1;const Q=new Ht;let ie=null;const Re=new Ht(0,0,0,0);return{setMask:function(ye){ie!==ye&&!L&&(n.colorMask(ye,ye,ye,ye),ie=ye)},setLocked:function(ye){L=ye},setClear:function(ye,U,ee,de,$){$===!0&&(ye*=de,U*=de,ee*=de),Q.set(ye,U,ee,de),Re.equals(Q)===!1&&(n.clearColor(ye,U,ee,de),Re.copy(Q))},reset:function(){L=!1,ie=null,Re.set(-1,0,0,0)}}}function i(){let L=!1,Q=!1,ie=null,Re=null,ye=null;return{setReversed:function(U){if(Q!==U){const ee=e.get("EXT_clip_control");U?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT),Q=U;const de=ye;ye=null,this.setClear(de)}},getReversed:function(){return Q},setTest:function(U){U?ue(n.DEPTH_TEST):Le(n.DEPTH_TEST)},setMask:function(U){ie!==U&&!L&&(n.depthMask(U),ie=U)},setFunc:function(U){if(Q&&(U=Jw[U]),Re!==U){switch(U){case rp:n.depthFunc(n.NEVER);break;case sp:n.depthFunc(n.ALWAYS);break;case op:n.depthFunc(n.LESS);break;case Bl:n.depthFunc(n.LEQUAL);break;case ap:n.depthFunc(n.EQUAL);break;case lp:n.depthFunc(n.GEQUAL);break;case cp:n.depthFunc(n.GREATER);break;case up:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Re=U}},setLocked:function(U){L=U},setClear:function(U){ye!==U&&(ye=U,Q&&(U=1-U),n.clearDepth(U))},reset:function(){L=!1,ie=null,Re=null,ye=null,Q=!1}}}function r(){let L=!1,Q=null,ie=null,Re=null,ye=null,U=null,ee=null,de=null,$=null;return{setTest:function(Se){L||(Se?ue(n.STENCIL_TEST):Le(n.STENCIL_TEST))},setMask:function(Se){Q!==Se&&!L&&(n.stencilMask(Se),Q=Se)},setFunc:function(Se,Be,Ee){(ie!==Se||Re!==Be||ye!==Ee)&&(n.stencilFunc(Se,Be,Ee),ie=Se,Re=Be,ye=Ee)},setOp:function(Se,Be,Ee){(U!==Se||ee!==Be||de!==Ee)&&(n.stencilOp(Se,Be,Ee),U=Se,ee=Be,de=Ee)},setLocked:function(Se){L=Se},setClear:function(Se){$!==Se&&(n.clearStencil(Se),$=Se)},reset:function(){L=!1,Q=null,ie=null,Re=null,ye=null,U=null,ee=null,de=null,$=null}}}const s=new t,o=new i,a=new r;let l={};const c=new WeakMap;let u={},f={},h={},p=new WeakMap,m=[],_=null,g=!1,d=null,v=null,x=null,M=null,E=null,w=null,y=null,S=new be(0,0,0),C=0,R=!1,I=null,D=null,H=null,N=null,Y=null;const re=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,q=0;const G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(G)[1]),W=q>=1):G.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),W=q>=2);let Z=null,j={};const xe=n.getParameter(n.SCISSOR_BOX),fe=n.getParameter(n.VIEWPORT),F=new Ht().fromArray(xe),V=new Ht().fromArray(fe);function oe(L,Q,ie,Re){const ye=new Uint8Array(4),U=n.createTexture();n.bindTexture(L,U),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ee=0;ee<ie;ee++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(Q,0,n.RGBA,1,1,Re,0,n.RGBA,n.UNSIGNED_BYTE,ye):n.texImage2D(Q+ee,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ye);return U}const le={};le[n.TEXTURE_2D]=oe(n.TEXTURE_2D,n.TEXTURE_2D,1),le[n.TEXTURE_CUBE_MAP]=oe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[n.TEXTURE_2D_ARRAY]=oe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),le[n.TEXTURE_3D]=oe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ue(n.DEPTH_TEST),o.setFunc(Bl),ge(!1),Me(Bg),ue(n.CULL_FACE),me(qs);function ue(L){u[L]!==!0&&(n.enable(L),u[L]=!0)}function Le(L){u[L]!==!1&&(n.disable(L),u[L]=!1)}function rt(L,Q){return h[L]!==Q?(n.bindFramebuffer(L,Q),h[L]=Q,L===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Q),L===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Q),!0):!1}function ze(L,Q){let ie=m,Re=!1;if(L){ie=p.get(Q),ie===void 0&&(ie=[],p.set(Q,ie));const ye=L.textures;if(ie.length!==ye.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let U=0,ee=ye.length;U<ee;U++)ie[U]=n.COLOR_ATTACHMENT0+U;ie.length=ye.length,Re=!0}}else ie[0]!==n.BACK&&(ie[0]=n.BACK,Re=!0);Re&&n.drawBuffers(ie)}function Qe(L){return _!==L?(n.useProgram(L),_=L,!0):!1}const Ge={[Po]:n.FUNC_ADD,[xw]:n.FUNC_SUBTRACT,[yw]:n.FUNC_REVERSE_SUBTRACT};Ge[Mw]=n.MIN,Ge[Sw]=n.MAX;const ce={[ww]:n.ZERO,[Ew]:n.ONE,[Tw]:n.SRC_COLOR,[ky]:n.SRC_ALPHA,[Lw]:n.SRC_ALPHA_SATURATE,[Cw]:n.DST_COLOR,[bw]:n.DST_ALPHA,[Aw]:n.ONE_MINUS_SRC_COLOR,[zy]:n.ONE_MINUS_SRC_ALPHA,[Pw]:n.ONE_MINUS_DST_COLOR,[Rw]:n.ONE_MINUS_DST_ALPHA,[Iw]:n.CONSTANT_COLOR,[Nw]:n.ONE_MINUS_CONSTANT_COLOR,[Dw]:n.CONSTANT_ALPHA,[Uw]:n.ONE_MINUS_CONSTANT_ALPHA};function me(L,Q,ie,Re,ye,U,ee,de,$,Se){if(L===qs){g===!0&&(Le(n.BLEND),g=!1);return}if(g===!1&&(ue(n.BLEND),g=!0),L!==_w){if(L!==d||Se!==R){if((v!==Po||E!==Po)&&(n.blendEquation(n.FUNC_ADD),v=Po,E=Po),Se)switch(L){case _l:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case oh:n.blendFunc(n.ONE,n.ONE);break;case Hg:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gg:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:At("WebGLState: Invalid blending: ",L);break}else switch(L){case _l:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case oh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Hg:At("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gg:At("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:At("WebGLState: Invalid blending: ",L);break}x=null,M=null,w=null,y=null,S.set(0,0,0),C=0,d=L,R=Se}return}ye=ye||Q,U=U||ie,ee=ee||Re,(Q!==v||ye!==E)&&(n.blendEquationSeparate(Ge[Q],Ge[ye]),v=Q,E=ye),(ie!==x||Re!==M||U!==w||ee!==y)&&(n.blendFuncSeparate(ce[ie],ce[Re],ce[U],ce[ee]),x=ie,M=Re,w=U,y=ee),(de.equals(S)===!1||$!==C)&&(n.blendColor(de.r,de.g,de.b,$),S.copy(de),C=$),d=L,R=!1}function _e(L,Q){L.side===Bt?Le(n.CULL_FACE):ue(n.CULL_FACE);let ie=L.side===kn;Q&&(ie=!ie),ge(ie),L.blending===_l&&L.transparent===!1?me(qs):me(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),s.setMask(L.colorWrite);const Re=L.stencilWrite;a.setTest(Re),Re&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Ue(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ue(n.SAMPLE_ALPHA_TO_COVERAGE):Le(n.SAMPLE_ALPHA_TO_COVERAGE)}function ge(L){I!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),I=L)}function Me(L){L!==gw?(ue(n.CULL_FACE),L!==D&&(L===Bg?n.cullFace(n.BACK):L===vw?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Le(n.CULL_FACE),D=L}function tt(L){L!==H&&(W&&n.lineWidth(L),H=L)}function Ue(L,Q,ie){L?(ue(n.POLYGON_OFFSET_FILL),(N!==Q||Y!==ie)&&(N=Q,Y=ie,o.getReversed()&&(Q=-Q,ie=-ie),n.polygonOffset(Q,ie))):Le(n.POLYGON_OFFSET_FILL)}function st(L){L?ue(n.SCISSOR_TEST):Le(n.SCISSOR_TEST)}function ot(L){L===void 0&&(L=n.TEXTURE0+re-1),Z!==L&&(n.activeTexture(L),Z=L)}function Ke(L,Q,ie){ie===void 0&&(Z===null?ie=n.TEXTURE0+re-1:ie=Z);let Re=j[ie];Re===void 0&&(Re={type:void 0,texture:void 0},j[ie]=Re),(Re.type!==L||Re.texture!==Q)&&(Z!==ie&&(n.activeTexture(ie),Z=ie),n.bindTexture(L,Q||le[L]),Re.type=L,Re.texture=Q)}function O(){const L=j[Z];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function mt(){try{n.compressedTexImage2D(...arguments)}catch(L){At("WebGLState:",L)}}function nt(){try{n.compressedTexImage3D(...arguments)}catch(L){At("WebGLState:",L)}}function dt(){try{n.texSubImage2D(...arguments)}catch(L){At("WebGLState:",L)}}function Ce(){try{n.texSubImage3D(...arguments)}catch(L){At("WebGLState:",L)}}function ft(){try{n.compressedTexSubImage2D(...arguments)}catch(L){At("WebGLState:",L)}}function Oe(){try{n.compressedTexSubImage3D(...arguments)}catch(L){At("WebGLState:",L)}}function Je(){try{n.texStorage2D(...arguments)}catch(L){At("WebGLState:",L)}}function P(){try{n.texStorage3D(...arguments)}catch(L){At("WebGLState:",L)}}function T(){try{n.texImage2D(...arguments)}catch(L){At("WebGLState:",L)}}function J(){try{n.texImage3D(...arguments)}catch(L){At("WebGLState:",L)}}function pe(L){return f[L]!==void 0?f[L]:n.getParameter(L)}function he(L,Q){f[L]!==Q&&(n.pixelStorei(L,Q),f[L]=Q)}function we(L){F.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),F.copy(L))}function k(L){V.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),V.copy(L))}function B(L,Q){let ie=c.get(Q);ie===void 0&&(ie=new WeakMap,c.set(Q,ie));let Re=ie.get(L);Re===void 0&&(Re=n.getUniformBlockIndex(Q,L.name),n.uniformBlockBinding(Q,Re,Re),ie.set(L,Re))}function X(L,Q,ie){const ye=c.get(Q).get(L);l[ye]!==ie&&(n.bindBufferBase(n.UNIFORM_BUFFER,ye,ie),l[ye]=ie)}function se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},Z=null,j={},h={},l={},p=new WeakMap,m=[],_=null,g=!1,d=null,v=null,x=null,M=null,E=null,w=null,y=null,S=new be(0,0,0),C=0,R=!1,I=null,D=null,H=null,N=null,Y=null,F.set(0,0,n.canvas.width,n.canvas.height),V.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ue,disable:Le,bindFramebuffer:rt,drawBuffers:ze,useProgram:Qe,setBlending:me,setMaterial:_e,setFlipSided:ge,setCullFace:Me,setLineWidth:tt,setPolygonOffset:Ue,setScissorTest:st,activeTexture:ot,bindTexture:Ke,unbindTexture:O,compressedTexImage2D:mt,compressedTexImage3D:nt,texImage2D:T,texImage3D:J,pixelStorei:he,getParameter:pe,updateUBOMapping:B,uniformBlockBinding:X,texStorage2D:Je,texStorage3D:P,texSubImage2D:dt,texSubImage3D:Ce,compressedTexSubImage2D:ft,compressedTexSubImage3D:Oe,scissor:we,viewport:k,reset:se}}function nR(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ve,u=new WeakMap,f=new Set;let h;const p=new WeakMap,m=new Set,_=new FinalizationRegistry(P=>m.delete(P));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(P,T){return g?new OffscreenCanvas(P,T):hh("canvas")}function v(P,T,J){let pe=1;const he=Je(P);if((he.width>J||he.height>J)&&(pe=J/Math.max(he.width,he.height)),pe<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const we=Math.floor(pe*he.width),k=Math.floor(pe*he.height);h===void 0&&(h=d(we,k));const B=T?d(we,k):h;return B.width=we,B.height=k,B.getContext("2d").drawImage(P,0,0,we,k),lt("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+we+"x"+k+")."),B}else return"data"in P&&lt("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),P;return P}function x(P){return P.generateMipmaps}function M(P){n.generateMipmap(P)}function E(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(P,T,J,pe,he,we=!1){if(P!==null){if(n[P]!==void 0)return n[P];lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let k;pe&&(k=e.get("EXT_texture_norm16"),k||lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let B=T;if(T===n.RED&&(J===n.FLOAT&&(B=n.R32F),J===n.HALF_FLOAT&&(B=n.R16F),J===n.UNSIGNED_BYTE&&(B=n.R8),J===n.UNSIGNED_SHORT&&k&&(B=k.R16_EXT),J===n.SHORT&&k&&(B=k.R16_SNORM_EXT)),T===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(B=n.R8UI),J===n.UNSIGNED_SHORT&&(B=n.R16UI),J===n.UNSIGNED_INT&&(B=n.R32UI),J===n.BYTE&&(B=n.R8I),J===n.SHORT&&(B=n.R16I),J===n.INT&&(B=n.R32I)),T===n.RG&&(J===n.FLOAT&&(B=n.RG32F),J===n.HALF_FLOAT&&(B=n.RG16F),J===n.UNSIGNED_BYTE&&(B=n.RG8),J===n.UNSIGNED_SHORT&&k&&(B=k.RG16_EXT),J===n.SHORT&&k&&(B=k.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(B=n.RG8UI),J===n.UNSIGNED_SHORT&&(B=n.RG16UI),J===n.UNSIGNED_INT&&(B=n.RG32UI),J===n.BYTE&&(B=n.RG8I),J===n.SHORT&&(B=n.RG16I),J===n.INT&&(B=n.RG32I)),T===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(B=n.RGB8UI),J===n.UNSIGNED_SHORT&&(B=n.RGB16UI),J===n.UNSIGNED_INT&&(B=n.RGB32UI),J===n.BYTE&&(B=n.RGB8I),J===n.SHORT&&(B=n.RGB16I),J===n.INT&&(B=n.RGB32I)),T===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(B=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(B=n.RGBA16UI),J===n.UNSIGNED_INT&&(B=n.RGBA32UI),J===n.BYTE&&(B=n.RGBA8I),J===n.SHORT&&(B=n.RGBA16I),J===n.INT&&(B=n.RGBA32I)),T===n.RGB&&(J===n.UNSIGNED_SHORT&&k&&(B=k.RGB16_EXT),J===n.SHORT&&k&&(B=k.RGB16_SNORM_EXT),J===n.UNSIGNED_INT_5_9_9_9_REV&&(B=n.RGB9_E5),J===n.UNSIGNED_INT_10F_11F_11F_REV&&(B=n.R11F_G11F_B10F)),T===n.RGBA){const X=we?uh:Mt.getTransfer(he);J===n.FLOAT&&(B=n.RGBA32F),J===n.HALF_FLOAT&&(B=n.RGBA16F),J===n.UNSIGNED_BYTE&&(B=X===Pt?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT&&k&&(B=k.RGBA16_EXT),J===n.SHORT&&k&&(B=k.RGBA16_SNORM_EXT),J===n.UNSIGNED_SHORT_4_4_4_4&&(B=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(B=n.RGB5_A1)}return(B===n.R16F||B===n.R32F||B===n.RG16F||B===n.RG32F||B===n.RGBA16F||B===n.RGBA32F)&&e.get("EXT_color_buffer_float"),B}function y(P,T){let J;return P?T===null||T===hr||T===fa?J=n.DEPTH24_STENCIL8:T===Wi?J=n.DEPTH32F_STENCIL8:T===Vl&&(J=n.DEPTH24_STENCIL8,lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===hr||T===fa?J=n.DEPTH_COMPONENT24:T===Wi?J=n.DEPTH_COMPONENT32F:T===Vl&&(J=n.DEPTH_COMPONENT16),J}function S(P,T){return x(P)===!0||P.isFramebufferTexture&&P.minFilter!==wn&&P.minFilter!==On?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function C(P){const T=new WeakRef(P);i.get(P).__ref=T,m.add(T),_.register(P,T,T)}function R(P){const T=i.get(P).__ref;T!==void 0&&(m.delete(T),_.unregister(T))}function I(P){H(P.target)}function D(P){N(P.target)}function H(P){P.removeEventListener("dispose",I),R(P),re(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&f.delete(P)}function N(P){P.removeEventListener("dispose",D),R(P),q(P)}function Y(){for(const P of m){const T=P.deref();T!==void 0&&(T.isRenderTarget===!0?N(T):H(T))}m.clear(),f.clear()}function re(P){const T=i.get(P);if(T.__webglInit===void 0)return;const J=P.source,pe=p.get(J);if(pe){const he=pe[T.__cacheKey];he.usedTimes--,he.usedTimes===0&&W(P),Object.keys(pe).length===0&&p.delete(J)}i.remove(P)}function W(P){const T=i.get(P);n.deleteTexture(T.__webglTexture);const J=P.source,pe=p.get(J);delete pe[T.__cacheKey],o.memory.textures--}function q(P){const T=i.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();const J=P.depthTexture;if(J&&J.renderTarget===P&&H(J),P.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(T.__webglFramebuffer[he]))for(let we=0;we<T.__webglFramebuffer[he].length;we++)n.deleteFramebuffer(T.__webglFramebuffer[he][we]);else n.deleteFramebuffer(T.__webglFramebuffer[he]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[he])}else{if(Array.isArray(T.__webglFramebuffer))for(let he=0;he<T.__webglFramebuffer.length;he++)n.deleteFramebuffer(T.__webglFramebuffer[he]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let he=0;he<T.__webglColorRenderbuffer.length;he++)T.__webglColorRenderbuffer[he]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[he]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const pe=P.textures;for(let he=0,we=pe.length;he<we;he++){const k=i.get(pe[he]);k.__webglTexture&&(n.deleteTexture(k.__webglTexture),o.memory.textures--),i.remove(pe[he])}i.remove(P)}let G=0;function Z(){G=0}function j(){return G}function xe(P){G=P}function fe(){const P=G;return P>=r.maxTextures&&lt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+r.maxTextures),G+=1,P}function F(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function V(P,T){const J=i.get(P);if(P.isVideoTexture&&ft(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&J.__version!==P.version){const pe=P.image;if(pe===null)lt("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)lt("WebGLRenderer: Texture marked for update but image is incomplete");else{_e(J,P,T);return}}else P.isExternalTexture&&(J.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+T)}function oe(P,T){const J=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&J.__version!==P.version){_e(J,P,T);return}else P.isExternalTexture&&(J.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+T)}function le(P,T){const J=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&J.__version!==P.version){_e(J,P,T);return}t.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+T)}function ue(P,T){const J=i.get(P);if(P.version>0&&J.__version!==P.version){ge(J,P,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+T)}const Le={[Gl]:n.REPEAT,[Rr]:n.CLAMP_TO_EDGE,[hp]:n.MIRRORED_REPEAT},rt={[wn]:n.NEAREST,[kw]:n.NEAREST_MIPMAP_NEAREST,[bc]:n.NEAREST_MIPMAP_LINEAR,[On]:n.LINEAR,[_f]:n.LINEAR_MIPMAP_NEAREST,[rs]:n.LINEAR_MIPMAP_LINEAR},ze={[Gw]:n.NEVER,[Ky]:n.ALWAYS,[Vw]:n.LESS,[Yy]:n.LEQUAL,[Ww]:n.EQUAL,[$y]:n.GEQUAL,[Xw]:n.GREATER,[qw]:n.NOTEQUAL};function Qe(P,T){if(T.type===Wi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===On||T.magFilter===_f||T.magFilter===bc||T.magFilter===rs||T.minFilter===On||T.minFilter===_f||T.minFilter===bc||T.minFilter===rs)&&lt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,Le[T.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Le[T.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Le[T.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,rt[T.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,rt[T.minFilter]),T.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,ze[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===wn||T.minFilter!==bc&&T.minFilter!==rs||T.type===Wi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const J=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ge(P,T){let J=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",I),C(T));const pe=T.source;let he=p.get(pe);he===void 0&&(he={},p.set(pe,he));const we=F(T);if(we!==P.__cacheKey){he[we]===void 0&&(he[we]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,J=!0),he[we].usedTimes++;const k=he[P.__cacheKey];k!==void 0&&(he[P.__cacheKey].usedTimes--,k.usedTimes===0&&W(T)),P.__cacheKey=we,P.__webglTexture=he[we].texture}return J}function ce(P,T,J){return Math.floor(Math.floor(P/J)/T)}function me(P,T,J,pe){const we=P.updateRanges;if(we.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,J,pe,T.data);else{we.sort((L,Q)=>L.start-Q.start);let k=0;for(let L=1;L<we.length;L++){const Q=we[k],ie=we[L],Re=Q.start+Q.count,ye=ce(ie.start,T.width,4),U=ce(Q.start,T.width,4);ie.start<=Re+1&&ye===U&&ce(ie.start+ie.count-1,T.width,4)===ye?Q.count=Math.max(Q.count,ie.start+ie.count-Q.start):(++k,we[k]=ie)}we.length=k+1;const B=t.getParameter(n.UNPACK_ROW_LENGTH),X=t.getParameter(n.UNPACK_SKIP_PIXELS),se=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let L=0,Q=we.length;L<Q;L++){const ie=we[L],Re=Math.floor(ie.start/4),ye=Math.ceil(ie.count/4),U=Re%T.width,ee=Math.floor(Re/T.width),de=ye,$=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,U),t.pixelStorei(n.UNPACK_SKIP_ROWS,ee),t.texSubImage2D(n.TEXTURE_2D,0,U,ee,de,$,J,pe,T.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,B),t.pixelStorei(n.UNPACK_SKIP_PIXELS,X),t.pixelStorei(n.UNPACK_SKIP_ROWS,se)}}function _e(P,T,J){let pe=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(pe=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(pe=n.TEXTURE_3D);const he=Ge(P,T),we=T.source;t.bindTexture(pe,P.__webglTexture,n.TEXTURE0+J);const k=i.get(we);if(we.version!==k.__version||he===!0){if(t.activeTexture(n.TEXTURE0+J),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const $=Mt.getPrimaries(Mt.workingColorSpace),Se=T.colorSpace===es?null:Mt.getPrimaries(T.colorSpace),Be=T.colorSpace===es||$===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let X=v(T.image,!1,r.maxTextureSize);X=Oe(T,X);const se=s.convert(T.format,T.colorSpace),L=s.convert(T.type);let Q=w(T.internalFormat,se,L,T.normalized,T.colorSpace,T.isVideoTexture);Qe(pe,T);let ie;const Re=T.mipmaps,ye=T.isVideoTexture!==!0,U=k.__version===void 0||he===!0,ee=we.dataReady,de=S(T,X);if(T.isDepthTexture)Q=y(T.format===ss,T.type),U&&(ye?t.texStorage2D(n.TEXTURE_2D,1,Q,X.width,X.height):t.texImage2D(n.TEXTURE_2D,0,Q,X.width,X.height,0,se,L,null));else if(T.isDataTexture)if(Re.length>0){ye&&U&&t.texStorage2D(n.TEXTURE_2D,de,Q,Re[0].width,Re[0].height);for(let $=0,Se=Re.length;$<Se;$++)ie=Re[$],ye?ee&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,ie.width,ie.height,se,L,ie.data):t.texImage2D(n.TEXTURE_2D,$,Q,ie.width,ie.height,0,se,L,ie.data);T.generateMipmaps=!1}else ye?(U&&t.texStorage2D(n.TEXTURE_2D,de,Q,X.width,X.height),ee&&me(T,X,se,L)):t.texImage2D(n.TEXTURE_2D,0,Q,X.width,X.height,0,se,L,X.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ye&&U&&t.texStorage3D(n.TEXTURE_2D_ARRAY,de,Q,Re[0].width,Re[0].height,X.depth);for(let $=0,Se=Re.length;$<Se;$++)if(ie=Re[$],T.format!==Xi)if(se!==null)if(ye){if(ee)if(T.layerUpdates.size>0){const Be=Rv(ie.width,ie.height,T.format,T.type);for(const Ee of T.layerUpdates){const pt=ie.data.subarray(Ee*Be/ie.data.BYTES_PER_ELEMENT,(Ee+1)*Be/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,Ee,ie.width,ie.height,1,se,pt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,ie.width,ie.height,X.depth,se,ie.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,$,Q,ie.width,ie.height,X.depth,0,ie.data,0,0);else lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?ee&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,ie.width,ie.height,X.depth,se,L,ie.data):t.texImage3D(n.TEXTURE_2D_ARRAY,$,Q,ie.width,ie.height,X.depth,0,se,L,ie.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ye&&U&&t.texStorage2D(n.TEXTURE_2D,de,Q,Re[0].width,Re[0].height);for(let $=0,Se=Re.length;$<Se;$++)ie=Re[$],T.format!==Xi?se!==null?ye?ee&&t.compressedTexSubImage2D(n.TEXTURE_2D,$,0,0,ie.width,ie.height,se,ie.data):t.compressedTexImage2D(n.TEXTURE_2D,$,Q,ie.width,ie.height,0,ie.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?ee&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,ie.width,ie.height,se,L,ie.data):t.texImage2D(n.TEXTURE_2D,$,Q,ie.width,ie.height,0,se,L,ie.data)}else if(T.isDataArrayTexture)if(ye){if(U&&t.texStorage3D(n.TEXTURE_2D_ARRAY,de,Q,X.width,X.height,X.depth),ee)if(T.layerUpdates.size>0){const $=Rv(X.width,X.height,T.format,T.type);for(const Se of T.layerUpdates){const Be=X.data.subarray(Se*$/X.data.BYTES_PER_ELEMENT,(Se+1)*$/X.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Se,X.width,X.height,1,se,L,Be)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,se,L,X.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Q,X.width,X.height,X.depth,0,se,L,X.data);else if(T.isData3DTexture)ye?(U&&t.texStorage3D(n.TEXTURE_3D,de,Q,X.width,X.height,X.depth),ee&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,se,L,X.data)):t.texImage3D(n.TEXTURE_3D,0,Q,X.width,X.height,X.depth,0,se,L,X.data);else if(T.isFramebufferTexture){if(U)if(ye)t.texStorage2D(n.TEXTURE_2D,de,Q,X.width,X.height);else{let $=X.width,Se=X.height;for(let Be=0;Be<de;Be++)t.texImage2D(n.TEXTURE_2D,Be,Q,$,Se,0,se,L,null),$>>=1,Se>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){const $=n.canvas;if($.hasAttribute("layoutsubtree")||$.setAttribute("layoutsubtree","true"),X.parentNode!==$){$.appendChild(X),f.add(T),$.onpaint=Se=>{const Be=Se.changedElements;for(const Ee of f)Be.includes(Ee.image)&&(Ee.needsUpdate=!0)},$.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,X);else{const Be=n.RGBA,Ee=n.RGBA,pt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Be,Ee,pt,X)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Re.length>0){if(ye&&U){const $=Je(Re[0]);t.texStorage2D(n.TEXTURE_2D,de,Q,$.width,$.height)}for(let $=0,Se=Re.length;$<Se;$++)ie=Re[$],ye?ee&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,se,L,ie):t.texImage2D(n.TEXTURE_2D,$,Q,se,L,ie);T.generateMipmaps=!1}else if(ye){if(U){const $=Je(X);t.texStorage2D(n.TEXTURE_2D,de,Q,$.width,$.height)}ee&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,se,L,X)}else t.texImage2D(n.TEXTURE_2D,0,Q,se,L,X);x(T)&&T.mipmapsAutoUpdate===!0&&M(pe),k.__version=we.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ge(P,T,J){if(T.image.length!==6)return;const pe=Ge(P,T),he=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+J);const we=i.get(he);if(he.version!==we.__version||pe===!0){t.activeTexture(n.TEXTURE0+J);const k=Mt.getPrimaries(Mt.workingColorSpace),B=T.colorSpace===es?null:Mt.getPrimaries(T.colorSpace),X=T.colorSpace===es||k===B?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);const se=T.isCompressedTexture||T.image[0].isCompressedTexture,L=T.image[0]&&T.image[0].isDataTexture,Q=[];for(let Ee=0;Ee<6;Ee++)!se&&!L?Q[Ee]=v(T.image[Ee],!0,r.maxCubemapSize):Q[Ee]=L?T.image[Ee].image:T.image[Ee],Q[Ee]=Oe(T,Q[Ee]);const ie=Q[0],Re=s.convert(T.format,T.colorSpace),ye=s.convert(T.type);let U=w(T.internalFormat,Re,ye,T.normalized,T.colorSpace);const ee=T.isVideoTexture!==!0,de=we.__version===void 0||pe===!0,$=he.dataReady;let Se=S(T,ie);Qe(n.TEXTURE_CUBE_MAP,T);let Be;if(T.isDepthTexture){if(U=y(T.format===ss,T.type),de)if(ee)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,U,ie.width,ie.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,U,ie.width,ie.height,0,Re,ye,null)}else if(se){ee&&de&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,U,ie.width,ie.height);for(let Ee=0;Ee<6;Ee++){Be=Q[Ee].mipmaps;for(let pt=0;pt<Be.length;pt++){const Lt=Be[pt];T.format!==Xi?Re!==null?ee?$&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,pt,0,0,Lt.width,Lt.height,Re,Lt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,pt,U,Lt.width,Lt.height,0,Lt.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ee?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,pt,0,0,Lt.width,Lt.height,Re,ye,Lt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,pt,U,Lt.width,Lt.height,0,Re,ye,Lt.data)}}}else{if(Be=T.mipmaps,ee&&de){Be.length>0&&Se++;const Ee=Je(Q[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,U,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(L){ee?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,Q[Ee].width,Q[Ee].height,Re,ye,Q[Ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,U,Q[Ee].width,Q[Ee].height,0,Re,ye,Q[Ee].data);for(let pt=0;pt<Be.length;pt++){const Ft=Be[pt].image[Ee].image;ee?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,pt+1,0,0,Ft.width,Ft.height,Re,ye,Ft.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,pt+1,U,Ft.width,Ft.height,0,Re,ye,Ft.data)}}else{ee?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,Re,ye,Q[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,U,Re,ye,Q[Ee]);for(let pt=0;pt<Be.length;pt++){const Lt=Be[pt];ee?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,pt+1,0,0,Re,ye,Lt.image[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,pt+1,U,Re,ye,Lt.image[Ee])}}}x(T)&&T.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),we.__version=he.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Me(P,T,J,pe,he,we){const k=s.convert(J.format,J.colorSpace),B=s.convert(J.type),X=w(J.internalFormat,k,B,J.normalized,J.colorSpace),se=i.get(T),L=i.get(J);if(L.__renderTarget=T,!se.__hasExternalTextures){const Q=Math.max(1,T.width>>we),ie=Math.max(1,T.height>>we);he===n.TEXTURE_3D||he===n.TEXTURE_2D_ARRAY?t.texImage3D(he,we,X,Q,ie,T.depth,0,k,B,null):t.texImage2D(he,we,X,Q,ie,0,k,B,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),Ce(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,he,L.__webglTexture,0,dt(T)):(he===n.TEXTURE_2D||he>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,pe,he,L.__webglTexture,we),t.bindFramebuffer(n.FRAMEBUFFER,null)}function tt(P,T,J){if(n.bindRenderbuffer(n.RENDERBUFFER,P),T.depthBuffer){const pe=T.depthTexture,he=pe&&pe.isDepthTexture?pe.type:null,we=y(T.stencilBuffer,he),k=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ce(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt(T),we,T.width,T.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt(T),we,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,we,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,k,n.RENDERBUFFER,P)}else{const pe=T.textures;for(let he=0;he<pe.length;he++){const we=pe[he],k=s.convert(we.format,we.colorSpace),B=s.convert(we.type),X=w(we.internalFormat,k,B,we.normalized,we.colorSpace);Ce(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt(T),X,T.width,T.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt(T),X,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,X,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ue(P,T,J){const pe=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const he=i.get(T.depthTexture);he.__renderTarget=T;const we=pe?T.depthTexture.image[0]:T.depthTexture.image;(!he.__webglTexture||we.width!==T.width||we.height!==T.height)&&(we.width=T.width,we.height=T.height,T.depthTexture.needsUpdate=!0),pe?ue(T.depthTexture,0):V(T.depthTexture,0);const k=he.__webglTexture,B=dt(T),X=pe?n.TEXTURE_CUBE_MAP_POSITIVE_X+J:n.TEXTURE_2D,se=T.depthTexture.format===ss?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===_s)Ce(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,X,k,0,B):n.framebufferTexture2D(n.FRAMEBUFFER,se,X,k,0);else if(T.depthTexture.format===ss)Ce(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,X,k,0,B):n.framebufferTexture2D(n.FRAMEBUFFER,se,X,k,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function st(P){const T=i.get(P),J=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const pe=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),pe){const he=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,pe.removeEventListener("dispose",he)};pe.addEventListener("dispose",he),T.__depthDisposeCallback=he}T.__boundDepthTexture=pe}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(J)for(let pe=0;pe<6;pe++)Ue(T.__webglFramebuffer[pe],P,pe);else P.texture.mipmaps.length>0?Ue(T.__webglFramebuffer[0],P,0):Ue(T.__webglFramebuffer,P,0);else if(J){T.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[pe]),T.__webglDepthbuffer[pe]===void 0)T.__webglDepthbuffer[pe]=n.createRenderbuffer(),tt(T.__webglDepthbuffer[pe],P,!1);else{const he=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=T.__webglDepthbuffer[pe];n.bindRenderbuffer(n.RENDERBUFFER,we),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,we)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),tt(T.__webglDepthbuffer,P,!1);else{const he=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,we),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,we)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ot(P,T,J){const pe=i.get(P);T!==void 0&&Me(pe.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&st(P)}function Ke(P){const T=P.texture,J=i.get(P),pe=i.get(T);P.addEventListener("dispose",D),C(P);const he=P.textures,we=P.isWebGLCubeRenderTarget===!0,k=he.length>1;if(k||(pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture()),pe.__version=T.version,o.memory.textures++),we){J.__webglFramebuffer=[];for(let B=0;B<6;B++)if(T.mipmaps.length>0){J.__webglFramebuffer[B]=[];for(let X=0;X<T.mipmaps.length;X++)J.__webglFramebuffer[B][X]=n.createFramebuffer()}else J.__webglFramebuffer[B]=n.createFramebuffer()}else{if(T.mipmaps.length>0){J.__webglFramebuffer=[];for(let B=0;B<T.mipmaps.length;B++)J.__webglFramebuffer[B]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(k)for(let B=0,X=he.length;B<X;B++){const se=i.get(he[B]);se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&Ce(P)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let B=0;B<he.length;B++){const X=he[B];J.__webglColorRenderbuffer[B]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[B]);const se=s.convert(X.format,X.colorSpace),L=s.convert(X.type),Q=w(X.internalFormat,se,L,X.normalized,X.colorSpace,P.isXRRenderTarget===!0),ie=dt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,Q,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+B,n.RENDERBUFFER,J.__webglColorRenderbuffer[B])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),tt(J.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(we){t.bindTexture(n.TEXTURE_CUBE_MAP,pe.__webglTexture),Qe(n.TEXTURE_CUBE_MAP,T);for(let B=0;B<6;B++)if(T.mipmaps.length>0)for(let X=0;X<T.mipmaps.length;X++)Me(J.__webglFramebuffer[B][X],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+B,X);else Me(J.__webglFramebuffer[B],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+B,0);x(T)?M(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(k){for(let B=0,X=he.length;B<X;B++){const se=he[B],L=i.get(se);let Q=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Q=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,L.__webglTexture),Qe(Q,se),Me(J.__webglFramebuffer,P,se,n.COLOR_ATTACHMENT0+B,Q,0),x(se)&&M(Q)}t.unbindTexture()}else{let B=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(B=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(B,pe.__webglTexture),Qe(B,T),T.mipmaps.length>0)for(let X=0;X<T.mipmaps.length;X++)Me(J.__webglFramebuffer[X],P,T,n.COLOR_ATTACHMENT0,B,X);else Me(J.__webglFramebuffer,P,T,n.COLOR_ATTACHMENT0,B,0);x(T)?M(B):T.mipmaps.length>0&&n.texParameteri(B,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&st(P)}function O(P){const T=P.textures;for(let J=0,pe=T.length;J<pe;J++){const he=T[J];if(x(he)&&he.mipmapsAutoUpdate===!0){const we=E(P),k=i.get(he).__webglTexture;t.bindTexture(we,k),M(we),t.unbindTexture()}}}const mt=[];function nt(P){if(P.samples>0){if(Ce(P)===!1){const T=P.textures,J=P.width,pe=P.height;let he=n.COLOR_BUFFER_BIT;const we=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,k=i.get(P),B=T.length>1;if(B)for(let se=0;se<T.length;se++)t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,k.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,k.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,k.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,k.__webglFramebuffer);for(let se=0;se<T.length;se++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(he|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(he|=n.STENCIL_BUFFER_BIT)),B){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,k.__webglColorRenderbuffer[se]);const L=i.get(T[se]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,L,0)}n.blitFramebuffer(0,0,J,pe,0,0,J,pe,he,n.NEAREST),l===!0&&(mt.length=0,mt.push(n.COLOR_ATTACHMENT0+se),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&mt.push(we),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,mt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),B)for(let se=0;se<T.length;se++){t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,k.__webglColorRenderbuffer[se]);const L=i.get(T[se]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,k.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.TEXTURE_2D,L,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,k.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){const T=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function dt(P){return Math.min(r.maxSamples,P.samples)}function Ce(P){const T=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ft(P){const T=o.render.frame;u.get(P)!==T&&(u.set(P,T),P.update())}function Oe(P,T){const J=P.colorSpace,pe=P.format,he=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||J!==ch&&J!==es&&(Mt.getTransfer(J)===Pt?(pe!==Xi||he!==ii)&&lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):At("WebGLTextures: Unsupported texture color space:",J)),T}function Je(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=fe,this.resetTextureUnits=Z,this.getTextureUnits=j,this.setTextureUnits=xe,this.setTexture2D=V,this.setTexture2DArray=oe,this.setTexture3D=le,this.setTextureCube=ue,this.rebindTextures=ot,this.setupRenderTarget=Ke,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=Ce,this.dispose=Y}function iR(n,e){function t(i,r=es){let s;const o=Mt.getTransfer(r);if(i===ii)return n.UNSIGNED_BYTE;if(i===Qm)return n.UNSIGNED_SHORT_4_4_4_4;if(i===jm)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Vy)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Wy)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Hy)return n.BYTE;if(i===Gy)return n.SHORT;if(i===Vl)return n.UNSIGNED_SHORT;if(i===Jm)return n.INT;if(i===hr)return n.UNSIGNED_INT;if(i===Wi)return n.FLOAT;if(i===Kn)return n.HALF_FLOAT;if(i===Xy)return n.ALPHA;if(i===qy)return n.RGB;if(i===Xi)return n.RGBA;if(i===_s)return n.DEPTH_COMPONENT;if(i===ss)return n.DEPTH_STENCIL;if(i===e0)return n.RED;if(i===t0)return n.RED_INTEGER;if(i===to)return n.RG;if(i===n0)return n.RG_INTEGER;if(i===i0)return n.RGBA_INTEGER;if(i===bu||i===Ru||i===Cu||i===Pu)if(o===Pt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===bu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ru)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Cu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Pu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===bu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ru)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Cu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Pu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fp||i===dp||i===pp||i===mp)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===fp)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===dp)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===pp)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===mp)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===gp||i===vp||i===_p||i===xp||i===yp||i===ah||i===Mp)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===gp||i===vp)return o===Pt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===_p)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===xp)return s.COMPRESSED_R11_EAC;if(i===yp)return s.COMPRESSED_SIGNED_R11_EAC;if(i===ah)return s.COMPRESSED_RG11_EAC;if(i===Mp)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Sp||i===wp||i===Ep||i===Tp||i===Ap||i===bp||i===Rp||i===Cp||i===Pp||i===Lp||i===Ip||i===Np||i===Dp||i===Up)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Sp)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wp)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ep)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Tp)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ap)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bp)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Rp)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Cp)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Pp)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Lp)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ip)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Np)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Dp)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Up)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Fp||i===Op||i===kp)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Fp)return o===Pt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Op)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===kp)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zp||i===Bp||i===lh||i===Hp)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===zp)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Bp)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===lh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Hp)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fa?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const rR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sR=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class oR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new r1(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new En({vertexShader:rR,fragmentShader:sR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pe(new bs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class aR extends ao{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,p=null,m=null;const _=typeof XRWebGLBinding<"u",g=new oR,d={},v=t.getContextAttributes();let x=null,M=null;const E=[],w=[],y=new ve;let S=null,C=null;const R=new Ri;R.viewport=new Ht;const I=new Ri;I.viewport=new Ht;const D=[R,I],H=new vT;let N=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let V=E[F];return V===void 0&&(V=new bf,E[F]=V),V.getTargetRaySpace()},this.getControllerGrip=function(F){let V=E[F];return V===void 0&&(V=new bf,E[F]=V),V.getGripSpace()},this.getHand=function(F){let V=E[F];return V===void 0&&(V=new bf,E[F]=V),V.getHandSpace()};function re(F){const V=w.indexOf(F.inputSource);if(V===-1)return;const oe=E[V];oe!==void 0&&(oe.update(F.inputSource,F.frame,c||o),oe.dispatchEvent({type:F.type,data:F.inputSource}))}function W(){r.removeEventListener("select",re),r.removeEventListener("selectstart",re),r.removeEventListener("selectend",re),r.removeEventListener("squeeze",re),r.removeEventListener("squeezestart",re),r.removeEventListener("squeezeend",re),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",q);for(let F=0;F<E.length;F++){const V=w[F];V!==null&&(w[F]=null,E[F].disconnect(V))}N=null,Y=null,g.reset();for(const F in d)delete d[F];if(e.setRenderTarget(x),p=null,h=null,f=null,r=null,M=null,fe.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(y.width,y.height,!1),C!==null){const F=C.camera;F.fov=C.fov,F.zoom=C.zoom,F.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){s=F,i.isPresenting===!0&&lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){a=F,i.isPresenting===!0&&lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(F){c=F},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(F){if(r=F,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",re),r.addEventListener("selectstart",re),r.addEventListener("selectend",re),r.addEventListener("squeeze",re),r.addEventListener("squeezestart",re),r.addEventListener("squeezeend",re),r.addEventListener("end",W),r.addEventListener("inputsourceschange",q),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(y),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,le=null,ue=null;v.depth&&(ue=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=v.stencil?ss:_s,le=v.stencil?fa:hr);const Le={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(Le),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new Zn(h.textureWidth,h.textureHeight,{format:Xi,type:ii,depthTexture:new ga(h.textureWidth,h.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const oe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,oe),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Zn(p.framebufferWidth,p.framebufferHeight,{format:Xi,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),fe.setContext(r),fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function q(F){for(let V=0;V<F.removed.length;V++){const oe=F.removed[V],le=w.indexOf(oe);le>=0&&(w[le]=null,E[le].disconnect(oe))}for(let V=0;V<F.added.length;V++){const oe=F.added[V];let le=w.indexOf(oe);if(le===-1){for(let Le=0;Le<E.length;Le++)if(Le>=w.length){w.push(oe),le=Le;break}else if(w[Le]===null){w[Le]=oe,le=Le;break}if(le===-1)break}const ue=E[le];ue&&ue.connect(oe)}}function G(F,V){V===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(V.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(r===null)return;let V=F.near,oe=F.far;g.texture!==null&&(g.depthNear>0&&(V=g.depthNear),g.depthFar>0&&(oe=g.depthFar)),H.near=I.near=R.near=V,H.far=I.far=R.far=oe,(N!==H.near||Y!==H.far)&&(r.updateRenderState({depthNear:H.near,depthFar:H.far}),N=H.near,Y=H.far),H.layers.mask=F.layers.mask|6,R.layers.mask=H.layers.mask&-5,I.layers.mask=H.layers.mask&-3;const le=F.parent,ue=H.cameras;G(H,le);for(let Le=0;Le<ue.length;Le++)G(ue[Le],le);H.projectionMatrix.copy(R.projectionMatrix),H.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&F.isPerspectiveCamera&&(C={camera:F,fov:F.fov,zoom:F.zoom}),Z(F,H,le)};function Z(F,V,oe){oe===null?F.matrix.copy(V.matrixWorld):(F.matrix.copy(oe.matrixWorld),F.matrix.invert(),F.matrix.multiply(V.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(V.projectionMatrix),F.projectionMatrixInverse.copy(V.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=Gp*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(F){l=F,h!==null&&(h.fixedFoveation=F),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=F)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(H)},this.getCameraTexture=function(F){return d[F]};let j=null;function xe(F,V){if(u=V.getViewerPose(c||o),m=V,u!==null){const oe=u.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let le=!1;oe.length!==H.cameras.length&&(H.cameras.length=0,le=!0);for(let ze=0;ze<oe.length;ze++){const Qe=oe[ze];let Ge=null;if(p!==null)Ge=p.getViewport(Qe);else{const me=f.getViewSubImage(h,Qe);Ge=me.viewport,ze===0&&(e.setRenderTargetTextures(M,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(M))}let ce=D[ze];ce===void 0&&(ce=new Ri,ce.layers.enable(ze),ce.viewport=new Ht,D[ze]=ce),ce.matrix.fromArray(Qe.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(Qe.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),ze===0&&(H.matrix.copy(ce.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),le===!0&&H.cameras.push(ce)}const ue=r.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){f=i.getBinding();const ze=f.getDepthInformation(oe[0]);ze&&ze.isValid&&ze.texture&&g.init(ze,r.renderState)}if(ue&&ue.includes("camera-access")&&_){e.state.unbindTexture(),f=i.getBinding();for(let ze=0;ze<oe.length;ze++){const Qe=oe[ze].camera;if(Qe){let Ge=d[Qe];Ge||(Ge=new r1,d[Qe]=Ge);const ce=f.getCameraImage(Qe);Ge.sourceTexture=ce}}}}for(let oe=0;oe<E.length;oe++){const le=w[oe],ue=E[oe];le!==null&&ue!==void 0&&ue.update(le,V,c||o)}j&&j(F,V),V.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:V}),m=null}const fe=new x1;fe.setAnimationLoop(xe),this.setAnimationLoop=function(F){j=F},this.dispose=function(){}}}const lR=new St,C1=new ct;C1.set(-1,0,0,0,1,0,0,0,1);function cR(n,e){function t(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function i(g,d){d.color.getRGB(g.fogColor.value,m1(n)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function r(g,d,v,x,M){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(g,d):d.isMeshLambertMaterial?(s(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(g,d),f(g,d)):d.isMeshPhongMaterial?(s(g,d),u(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(g,d),h(g,d),d.isMeshPhysicalMaterial&&p(g,d,M)):d.isMeshMatcapMaterial?(s(g,d),m(g,d)):d.isMeshDepthMaterial?s(g,d):d.isMeshDistanceMaterial?(s(g,d),_(g,d)):d.isMeshNormalMaterial?s(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?l(g,d,v,x):d.isSpriteMaterial?c(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,t(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===kn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,t(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===kn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,t(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,t(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);const v=e.get(d),x=v.envMap,M=v.envMapRotation;x&&(g.envMap.value=x,g.envMapRotation.value.setFromMatrix4(lR.makeRotationFromEuler(M)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(C1),g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,v,x){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*v,g.scale.value=x*.5,d.map&&(g.map.value=d.map,t(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function u(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function f(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function h(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,v){g.ior.value=d.ior,d.diffuseRoughness>0&&(g.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===kn&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.retroreflectivity>0&&(g.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function _(g,d){const v=e.get(d).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function uR(n,e,t,i){let r={},s={};function o(v,x){const M=x.program;i.uniformBlockBinding(v,M,r[v.id])}function a(v,x){let M=r[v.id];M===void 0&&(m(v),M=l(v),r[v.id]=M,v.addEventListener("dispose",g));const E=x.program;i.updateUBOMapping(v,E);const w=e.render.frame;s[v.id]!==w&&(c(v),s[v.id]=w)}function l(v){const x=n.createBuffer(),M=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,M,E),n.bindBuffer(n.UNIFORM_BUFFER,null),x}function c(v){const x=r[v.id],M=v.uniforms,E=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let w=0,y=M.length;w<y;w++){const S=M[w];if(Array.isArray(S))for(let C=0,R=S.length;C<R;C++)u(S[C],w,C,E);else u(S,w,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,x,M,E){if(h(v,x,M,E)===!0){const w=v.__offset,y=v.value;if(Array.isArray(y)){let S=0;for(let C=0;C<y.length;C++){const R=y[C],I=_(R,!0);f(R,v.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,v.__data)}}function f(v,x,M){typeof v=="number"||typeof v=="boolean"?x[M]=v:v.isMatrix3?(x[M]=v.elements[0],x[M+1]=v.elements[1],x[M+2]=v.elements[2],x[M+3]=0,x[M+4]=v.elements[3],x[M+5]=v.elements[4],x[M+6]=v.elements[5],x[M+7]=0,x[M+8]=v.elements[6],x[M+9]=v.elements[7],x[M+10]=v.elements[8],x[M+11]=0):ArrayBuffer.isView(v)?x.set(v.subarray(0,x.length-M),M):v.toArray(x,M)}function h(v,x,M,E){const w=v.value,y=x+"_"+M;if(Array.isArray(w)){E[y]===void 0&&(E[y]=[]);const S=E[y];let C=!1;for(let R=0;R<w.length;R++)p(w[R],S,R)===!0&&(C=!0);return C}return p(w,E,y)}function p(v,x,M){if(x[M]===void 0)return typeof v=="number"||typeof v=="boolean"?x[M]=v:ArrayBuffer.isView(v)?x[M]=v.slice():x[M]=v.clone(),!0;{const E=x[M];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return x[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function m(v){const x=v.uniforms;let M=0;const E=16;for(let y=0,S=x.length;y<S;y++){const C=Array.isArray(x[y])?x[y]:[x[y]];for(let R=0,I=C.length;R<I;R++){const D=C[R],H=Array.isArray(D.value)?D.value:[D.value],N=Array.isArray(x[y])||Array.isArray(D.value);let Y=M;for(let W=0,q=H.length;W<q;W++){const G=H[W],Z=_(G,N),j=M%E,xe=j%Z.boundary,fe=j+xe;M+=xe,fe!==0&&E-fe<Z.storage&&(M+=E-fe),W===0&&(Y=M),M+=Z.storage}const re=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new re((M-Y)/Float32Array.BYTES_PER_ELEMENT),D.__offset=Y}}const w=M%E;return w>0&&(M+=E-w),v.__size=M,v.__cache={},this}function _(v,x){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):lt("WebGLRenderer: Unsupported uniform value type.",v),x===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(v){const x=v.target;x.removeEventListener("dispose",g),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function d(){for(const v in r)n.deleteBuffer(r[v]);r={},s={}}return{bind:o,update:a,dispose:d}}const hR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let nr=null;function fR(){return nr===null&&(nr=new l0(hR,16,16,to,Kn),nr.name="DFG_LUT",nr.minFilter=On,nr.magFilter=On,nr.wrapS=Rr,nr.wrapT=Rr,nr.generateMipmaps=!1,nr.needsUpdate=!0),nr}class dR{constructor(e={}){const{canvas:t=Kw(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:p=ii}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const _=p,g=new Set([i0,n0,t0]),d=new Set([ii,hr,Vl,fa,Qm,jm]),v=new Uint32Array(4),x=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let E=null,w=null;const y=[],S=[];let C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let I=!1,D=null,H=null,N=null,Y=null;this._outputColorSpace=di;let re=0,W=0,q=null,G=-1,Z=null;const j=new Ht,xe=new Ht;let fe=null;const F=new be(0);let V=0,oe=t.width,le=t.height,ue=1,Le=null,rt=null;const ze=new Ht(0,0,oe,le),Qe=new Ht(0,0,oe,le);let Ge=!1;const ce=new Xl,me=new c0;let _e=!1,ge=!1;const Me=new St,tt=new A,Ue=new Ht,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ot=!1;function Ke(){return q===null?ue:1}let O=i;function mt(b,z){return t.getContext(b,z)}let nt,dt,Ce,ft,Oe,Je,P,T,J,pe,he,we,k,B,X,se,L,Q,ie,Re,ye,U,ee;try{const b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Wm}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),O===null){const z="webgl2";if(O=mt(z,b),O===null)throw mt(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}de()}catch(b){throw t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),At("WebGLRenderer: "+b.message),b}function de(){nt=new gb(O),nt.init(),ye=new iR(O,nt),dt=new sb(O,nt,e,ye),Ce=new tR(O,nt),dt.reversedDepthBuffer&&h&&Ce.buffers.depth.setReversed(!0),H=O.createFramebuffer(),N=O.createFramebuffer(),Y=O.createFramebuffer(),ft=new xb(O),Oe=new H3,Je=new nR(O,nt,Ce,Oe,dt,ye,ft),P=new mb(R),T=new MT(O),U=new ib(O,T),J=new vb(O,T,ft,U),pe=new Mb(O,J,T,U,ft),Q=new yb(O,dt,Je),X=new ob(Oe),he=new B3(R,P,nt,dt,U,X),we=new cR(R,Oe),k=new V3,B=new K3(nt),L=new nb(R,P,Ce,pe,m,l),se=new eR(R,pe,dt),ee=new uR(O,ft,dt,Ce),ie=new rb(O,nt,ft),Re=new _b(O,nt,ft),ft.programs=he.programs,R.capabilities=dt,R.extensions=nt,R.properties=Oe,R.renderLists=k,R.shadowMap=se,R.state=Ce,R.info=ft}_!==ii&&(C=new wb(_,t.width,t.height,a,r,s));const $=new aR(R,O);this.xr=$,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const b=nt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=nt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(b){b!==void 0&&(ue=b,this.setSize(oe,le,!1))},this.getSize=function(b){return b.set(oe,le)},this.setSize=function(b,z,ae=!0){if($.isPresenting){lt("WebGLRenderer: Can't change size while VR device is presenting.");return}oe=b,le=z,t.width=Math.floor(b*ue),t.height=Math.floor(z*ue),ae===!0&&(t.style.width=b+"px",t.style.height=z+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,b,z)},this.getDrawingBufferSize=function(b){return b.set(oe*ue,le*ue).floor()},this.setDrawingBufferSize=function(b,z,ae){oe=b,le=z,ue=ae,t.width=Math.floor(b*ae),t.height=Math.floor(z*ae),this.setViewport(0,0,b,z)},this.setEffects=function(b){if(_===ii){At("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let z=0;z<b.length;z++)if(b[z].isOutputPass===!0){lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(j)},this.getViewport=function(b){return b.copy(ze)},this.setViewport=function(b,z,ae,te){b.isVector4?ze.set(b.x,b.y,b.z,b.w):ze.set(b,z,ae,te),Ce.viewport(j.copy(ze).multiplyScalar(Ke()).round())},this.getScissor=function(b){return b.copy(Qe)},this.setScissor=function(b,z,ae,te){b.isVector4?Qe.set(b.x,b.y,b.z,b.w):Qe.set(b,z,ae,te),Ce.scissor(xe.copy(Qe).multiplyScalar(Ke()).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(b){Ce.setScissorTest(Ge=b)},this.setOpaqueSort=function(b){Le=b},this.setTransparentSort=function(b){rt=b},this.getClearColor=function(b){return b.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(b=!0,z=!0,ae=!0){let te=0;if(b){let ne=!1;if(q!==null){const Ne=q.texture.format;ne=g.has(Ne)}if(ne){const Ne=q.texture.type,qe=d.has(Ne),Ie=L.getClearColor(),ke=L.getClearAlpha(),Ze=Ie.r,ut=Ie.g,xt=Ie.b;qe?(v[0]=Ze,v[1]=ut,v[2]=xt,v[3]=ke,O.clearBufferuiv(O.COLOR,0,v)):(x[0]=Ze,x[1]=ut,x[2]=xt,x[3]=ke,O.clearBufferiv(O.COLOR,0,x))}else te|=O.COLOR_BUFFER_BIT}z&&(te|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(te|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&O.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),D=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),L.dispose(),k.dispose(),B.dispose(),Je.dispose(),Oe.dispose(),P.dispose(),pe.dispose(),J.dispose(),U.dispose(),ee.dispose(),he.dispose(),$.dispose(),$.removeEventListener("sessionstart",Xe),$.removeEventListener("sessionend",bt),wt.stop()};function Se(b){b.preventDefault(),Xg("WebGLRenderer: Context Lost."),I=!0}function Be(){Xg("WebGLRenderer: Context Restored."),I=!1;const b=ft.autoReset,z=se.enabled,ae=se.autoUpdate,te=se.needsUpdate,ne=se.type;de(),ft.autoReset=b,se.enabled=z,se.autoUpdate=ae,se.needsUpdate=te,se.type=ne}function Ee(b){At("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function pt(b){const z=b.target;z.removeEventListener("dispose",pt),Lt(z)}function Lt(b){Ft(b),Oe.remove(b)}function Ft(b){const z=Oe.get(b).programs;z!==void 0&&(z.forEach(function(ae){he.releaseProgram(ae)}),b.isShaderMaterial&&he.releaseShaderCache(b))}this.renderBufferDirect=function(b,z,ae,te,ne,Ne){z===null&&(z=st);const qe=ne.isMesh&&ne.matrixWorld.determinantAffine()<0,Ie=Pa(b,z,ae,te,ne);Ce.setMaterial(te,qe);let ke=ae.index,Ze=1;if(te.wireframe===!0){if(ke=J.getWireframeAttribute(ae),ke===void 0)return;Ze=2}const ut=ae.drawRange,xt=ae.attributes.position;let Ye=ut.start*Ze,yt=(ut.start+ut.count)*Ze;Ne!==null&&(Ye=Math.max(Ye,Ne.start*Ze),yt=Math.min(yt,(Ne.start+Ne.count)*Ze)),ke!==null?(Ye=Math.max(Ye,0),yt=Math.min(yt,ke.count)):xt!=null&&(Ye=Math.max(Ye,0),yt=Math.min(yt,xt.count));const ln=yt-Ye;if(ln<0||ln===1/0)return;U.setup(ne,te,Ie,ae,ke);let Ot,Ut=ie;if(ke!==null&&(Ot=T.get(ke),Ut=Re,Ut.setIndex(Ot)),ne.isMesh)te.wireframe===!0?(Ce.setLineWidth(te.wireframeLinewidth*Ke()),Ut.setMode(O.LINES)):Ut.setMode(O.TRIANGLES);else if(ne.isLine){let Cn=te.linewidth;Cn===void 0&&(Cn=1),Ce.setLineWidth(Cn*Ke()),ne.isLineSegments?Ut.setMode(O.LINES):ne.isLineLoop?Ut.setMode(O.LINE_LOOP):Ut.setMode(O.LINE_STRIP)}else ne.isPoints?Ut.setMode(O.POINTS):ne.isSprite&&Ut.setMode(O.TRIANGLES);if(ne.isBatchedMesh)if(nt.get("WEBGL_multi_draw"))Ut.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{const Cn=ne._multiDrawStarts,$e=ne._multiDrawCounts,Gn=ne._multiDrawCount,Rt=ke?T.get(ke).bytesPerElement:1,Ps=Oe.get(te).currentProgram.getUniforms();for(let Pn=0;Pn<Gn;Pn++)Ps.setValue(O,"_gl_DrawID",Pn),Ut.render(Cn[Pn]/Rt,$e[Pn])}else if(ne.isInstancedMesh)Ut.renderInstances(Ye,ln,ne.count);else if(ae.isInstancedBufferGeometry){const Cn=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,$e=Math.min(ae.instanceCount,Cn);Ut.renderInstances(Ye,ln,$e)}else Ut.render(Ye,ln)};function K(b,z,ae,te){D!==null&&b.isNodeMaterial&&D.setObject(te,b),_e===!0&&X.setState(b,ae,!1),b.transparent===!0&&b.side===Bt&&b.forceSinglePass===!1?(b.side=kn,b.needsUpdate=!0,Rs(b,z,te),b.side=eo,b.needsUpdate=!0,Rs(b,z,te),b.side=Bt):Rs(b,z,te)}this.compile=function(b,z,ae=null){ae===null&&(ae=b),D!==null&&D.renderStart(b,z,ae),w=B.get(ae),w.init(z),S.push(w),ae.traverseVisible(function(ne){ne.isLight&&ne.layers.test(z.layers)&&(w.pushLight(ne),ne.castShadow&&w.pushShadow(ne))}),b!==ae&&b.traverseVisible(function(ne){ne.isLight&&ne.layers.test(z.layers)&&(w.pushLight(ne),ne.castShadow&&w.pushShadow(ne))}),w.setupLights(),D!==null&&D.updateLights(w.state.lightsArray),ge=this.localClippingEnabled,_e=X.init(this.clippingPlanes,ge),_e===!0&&X.setGlobalState(this.clippingPlanes,z),D!==null&&se.render(w.state.shadowsArray,ae,z);const te=new Set;return b.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;const Ne=ne.material;if(Ne)if(Array.isArray(Ne))for(let qe=0;qe<Ne.length;qe++){const Ie=Ne[qe];K(Ie,ae,z,ne),te.add(Ie)}else K(Ne,ae,z,ne),te.add(Ne)}),w=S.pop(),D!==null&&D.renderEnd(),te},this.compileAsync=function(b,z,ae=null){const te=this.compile(b,z,ae);return new Promise(ne=>{function Ne(){if(te.forEach(function(qe){const ke=Oe.get(qe).currentProgram;(ke===void 0||ke.isReady())&&te.delete(qe)}),te.size===0){ne(b);return}setTimeout(Ne,10)}nt.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let Te=null;function He(b){Te&&Te(b)}function Xe(){wt.stop()}function bt(){wt.start()}const wt=new x1;wt.setAnimationLoop(He),typeof self<"u"&&wt.setContext(self),this.setAnimationLoop=function(b){Te=b,$.setAnimationLoop(b),b===null?wt.stop():wt.start()},$.addEventListener("sessionstart",Xe),$.addEventListener("sessionend",bt),this.render=function(b,z){if(z!==void 0&&z.isCamera!==!0){At("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;D!==null&&D.renderStart(b,z);const ae=$.enabled===!0&&$.isPresenting===!0,te=C!==null&&(q===null||ae)&&C.begin(R,q);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&($.cameraAutoUpdate===!0&&$.updateCamera(z),z=$.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,z,q),w=B.get(b,S.length),w.init(z),w.state.textureUnits=Je.getTextureUnits(),S.push(w),Me.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?me.setFromArrayCamera(z):ce.setFromProjectionMatrix(Me,qi,z.reversedDepth),ge=this.localClippingEnabled,_e=X.init(this.clippingPlanes,ge),E=k.get(b,y.length),E.init(),y.push(E),this.info.render.frame++,$.enabled===!0&&$.isPresenting===!0){const qe=R.xr.getDepthSensingMesh();qe!==null&&jt(qe,z,-1/0,R.sortObjects)}jt(b,z,0,R.sortObjects),E.finish(),D!==null&&D.updateLights(w.state.lightsArray),R.sortObjects===!0&&E.sort(Le,rt),ot=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,ot&&L.addToRenderList(E,b),this.info.autoReset===!0&&this.info.reset(),_e===!0&&X.beginShadows();const ne=w.state.shadowsArray;if(se.render(ne,b,z),_e===!0&&X.endShadows(),(te&&C.hasRenderPass())===!1){const qe=E.opaque,Ie=E.transmissive;if(w.setupLights(),z.isArrayCamera){const ke=z.cameras;if(Ie.length>0)for(let Ze=0,ut=ke.length;Ze<ut;Ze++){const xt=ke[Ze];an(qe,Ie,b,xt)}ot&&L.render(b);for(let Ze=0,ut=ke.length;Ze<ut;Ze++){const xt=ke[Ze];on(E,b,xt,xt.viewport)}}else Ie.length>0&&an(qe,Ie,b,z),ot&&L.render(b),on(E,b,z)}q!==null&&W===0&&(Je.updateMultisampleRenderTarget(q),Je.updateRenderTargetMipmap(q)),te&&C.end(R),b.isScene===!0&&b.onAfterRender(R,b,z),U.resetDefaultState(),G=-1,Z=null,S.pop(),S.length>0?(w=S[S.length-1],Je.setTextureUnits(w.state.textureUnits),_e===!0&&X.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,y.pop(),y.length>0?E=y[y.length-1]:E=null,D!==null&&D.renderEnd()};function jt(b,z,ae,te){if(b.visible===!1)return;if(b.layers.test(z.layers)){if(b.isGroup)ae=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(z);else if(b.isLight)w.pushLight(b),b.castShadow&&w.pushShadow(b);else if(b.isSprite){const qe=z.isArrayCamera?me:ce;if(!b.frustumCulled||b.intersectsFrustum(qe)){te&&Ue.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Me);const Ie=pe.update(b),ke=b.material;ke.visible&&E.push(b,Ie,ke,ae,Ue.z,null,z)}}else if(b.isMesh||b.isLine||b.isPoints){const qe=z.isArrayCamera?me:ce;if(!b.frustumCulled||b.intersectsFrustum(qe)){const Ie=pe.update(b),ke=b.material;if(te&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ue.copy(b.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),Ue.copy(Ie.boundingSphere.center)),Ue.applyMatrix4(b.matrixWorld).applyMatrix4(Me)),Array.isArray(ke)){const Ze=Ie.groups;for(let ut=0,xt=Ze.length;ut<xt;ut++){const Ye=Ze[ut],yt=ke[Ye.materialIndex];yt&&yt.visible&&E.push(b,Ie,yt,ae,Ue.z,Ye,z)}}else ke.visible&&E.push(b,Ie,ke,ae,Ue.z,null,z)}}}const Ne=b.children;for(let qe=0,Ie=Ne.length;qe<Ie;qe++)jt(Ne[qe],z,ae,te)}function on(b,z,ae,te){const{opaque:ne,transmissive:Ne,transparent:qe}=b;w.setupLightsView(ae),_e===!0&&X.setGlobalState(R.clippingPlanes,ae),te&&Ce.viewport(j.copy(te)),ne.length>0&&ei(ne,z,ae),Ne.length>0&&ei(Ne,z,ae),qe.length>0&&ei(qe,z,ae),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function an(b,z,ae,te){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[te.id]===void 0){const Ye=nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[te.id]=new Zn(1,1,{generateMipmaps:!0,type:Ye?Kn:ii,minFilter:rs,samples:Math.max(4,dt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Mt.workingColorSpace})}const Ne=w.state.transmissionRenderTarget[te.id],qe=te.viewport||j;Ne.setSize(qe.z*R.transmissionResolutionScale,qe.w*R.transmissionResolutionScale);const Ie=R.getRenderTarget(),ke=R.getActiveCubeFace(),Ze=R.getActiveMipmapLevel();R.setRenderTarget(Ne),R.getClearColor(F),V=R.getClearAlpha(),V<1&&R.setClearColor(16777215,.5),R.clear(),ot&&L.render(ae);const ut=R.toneMapping;R.toneMapping=Pr;const xt=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),w.setupLightsView(te),_e===!0&&X.setGlobalState(R.clippingPlanes,te),ei(b,ae,te),Je.updateMultisampleRenderTarget(Ne),Je.updateRenderTargetMipmap(Ne),nt.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let yt=0,ln=z.length;yt<ln;yt++){const Ot=z[yt],{object:Ut,geometry:Cn,material:$e,group:Gn}=Ot;if($e.side===Bt&&Ut.layers.test(te.layers)){const Rt=$e.side;$e.side=kn,$e.needsUpdate=!0,ba(Ut,ae,te,Cn,$e,Gn),$e.side=Rt,$e.needsUpdate=!0,Ye=!0}}Ye===!0&&(Je.updateMultisampleRenderTarget(Ne),Je.updateRenderTargetMipmap(Ne))}R.setRenderTarget(Ie,ke,Ze),R.setClearColor(F,V),xt!==void 0&&(te.viewport=xt),R.toneMapping=ut}function ei(b,z,ae){const te=z.isScene===!0?z.overrideMaterial:null;for(let ne=0,Ne=b.length;ne<Ne;ne++){const qe=b[ne],{object:Ie,geometry:ke,group:Ze}=qe;let ut=qe.material;ut.allowOverride===!0&&te!==null&&(ut=te),Ie.layers.test(ae.layers)&&ba(Ie,z,ae,ke,ut,Ze)}}function ba(b,z,ae,te,ne,Ne){D!==null&&ne.isNodeMaterial&&D.setObject(b,ne),b.onBeforeRender(R,z,ae,te,ne,Ne),b.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),ne.onBeforeRender(R,z,ae,te,b,Ne),ne.transparent===!0&&ne.side===Bt&&ne.forceSinglePass===!1?(ne.side=kn,ne.needsUpdate=!0,R.renderBufferDirect(ae,z,te,ne,b,Ne),ne.side=eo,ne.needsUpdate=!0,R.renderBufferDirect(ae,z,te,ne,b,Ne),ne.side=Bt):R.renderBufferDirect(ae,z,te,ne,b,Ne),b.onAfterRender(R,z,ae,te,ne,Ne)}function co(b){let z=0;for(const ae of b)ae.texture!==null&&z++;return z}function Rs(b,z,ae){z.isScene!==!0&&(z=st);const te=Oe.get(b),ne=w.state.lights,Ne=w.state.shadowsArray,qe=ne.state.version,Ie=he.getParameters(b,ne.state,Ne,z,ae,w.state.lightProbeGridArray),ke=he.getProgramCacheKey(Ie);let Ze=te.programs;te.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?z.environment:null,te.fog=z.fog;const ut=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;te.envMap=P.get(b.envMap||te.environment,ut),te.envMapRotation=te.environment!==null&&b.envMap===null?z.environmentRotation:b.envMapRotation,Ze===void 0&&(b.addEventListener("dispose",pt),Ze=new Map,te.programs=Ze,te.programVariants=new Map);let xt=Ze.get(ke);if(xt!==void 0){if(te.currentProgram===xt&&te.lightsStateVersion===qe)return Ca(b,Ie),xt}else Ie.uniforms=he.getUniforms(b),D!==null&&b.isNodeMaterial&&D.build(b,ae,Ie),b.onBeforeCompile(Ie,R),xt=he.acquireProgram(Ie,ke),Ze.set(ke,xt),te.uniforms=Ie.uniforms;const Ye=te.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ye.clippingPlanes=X.uniform),Ca(b,Ie),te.needsLights=ji(b),te.lightsStateVersion=qe,te.needsLights&&(Ye.ambientLightColor.value=ne.state.ambient,Ye.lightProbe.value=ne.state.probe,Ye.sunLights.value=ne.state.sun,Ye.sunLightShadows.value=ne.state.sunShadow,Ye.directionalLights.value=ne.state.directional,Ye.directionalLightShadows.value=ne.state.directionalShadow,Ye.spotLights.value=ne.state.spot,Ye.spotLightShadows.value=ne.state.spotShadow,Ye.rectAreaLights.value=ne.state.rectArea,Ye.ltc_1.value=ne.state.rectAreaLTC1,Ye.ltc_2.value=ne.state.rectAreaLTC2,Ye.pointLights.value=ne.state.point,Ye.pointLightShadows.value=ne.state.pointShadow,Ye.hemisphereLights.value=ne.state.hemi,Ye.sunShadowMatrix.value=ne.state.sunShadowMatrix,Ye.sunShadowCascade.value=ne.state.sunShadowCascade,Ye.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Ye.spotLightMatrix.value=ne.state.spotLightMatrix,Ye.spotLightMap.value=ne.state.spotLightMap,Ye.pointShadowMatrix.value=ne.state.pointShadowMatrix),te.numLightProbeGrids=co(w.state.lightProbeGridArray),te.currentProgram=xt,te.uniformsList=null,xt}function Cs(b,z,ae,te,ne){const Ne=Oe.get(b),qe=Ne.currentProgram.id+","+te+","+ne;let Ie=Ne.programVariants.get(qe);return Ie===void 0?(Ie=Rs(b,z,ae),Ne.programVariants.set(qe,Ie)):(Ne.currentProgram=Ie,Ne.uniformsList=null,Ne.outputColorSpace=te,Ne.toneMapping=ne),Ie}function Ra(b){if(b.uniformsList===null){const z=b.currentProgram.getUniforms();b.uniformsList=Iu.seqWithValue(z.seq,b.uniforms)}return b.uniformsList}function Ca(b,z){const ae=Oe.get(b);ae.outputColorSpace=z.outputColorSpace,ae.batching=z.batching,ae.batchingColor=z.batchingColor,ae.instancing=z.instancing,ae.instancingColor=z.instancingColor,ae.instancingMorph=z.instancingMorph,ae.skinning=z.skinning,ae.morphTargets=z.morphTargets,ae.morphNormals=z.morphNormals,ae.morphColors=z.morphColors,ae.morphTargetsCount=z.morphTargetsCount,ae.numClippingPlanes=z.numClippingPlanes,ae.numIntersection=z.numClipIntersection,ae.vertexAlphas=z.vertexAlphas,ae.vertexTangents=z.vertexTangents,ae.toneMapping=z.toneMapping}function Pa(b,z,ae,te,ne){z.isScene!==!0&&(z=st),Je.resetTextureUnits();const Ne=z.fog,qe=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?z.environment:null,Ie=q===null?R.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Mt.workingColorSpace,ke=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,Ze=P.get(te.envMap||qe,ke),ut=te.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,xt=!!ae.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),Ye=!!ae.morphAttributes.position,yt=!!ae.morphAttributes.normal,ln=!!ae.morphAttributes.color;let Ot=Pr;te.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Ot=R.toneMapping);const Ut=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Cn=Ut!==void 0?Ut.length:0,$e=Oe.get(te),Gn=w.state.lights;if(_e===!0&&(ge===!0||b!==Z)){const Wt=b===Z&&te.id===G;X.setState(te,b,Wt)}let Rt=!1,Ps=!1;te.version===$e.__version?$e.needsLights&&$e.lightsStateVersion!==Gn.state.version||ne.isBatchedMesh&&$e.batching===!1||!ne.isBatchedMesh&&$e.batching===!0||ne.isBatchedMesh&&$e.batchingColor===!0&&ne._colorsTexture===null||ne.isBatchedMesh&&$e.batchingColor===!1&&ne._colorsTexture!==null||ne.isInstancedMesh&&$e.instancing===!1||!ne.isInstancedMesh&&$e.instancing===!0||ne.isSkinnedMesh&&$e.skinning===!1||!ne.isSkinnedMesh&&$e.skinning===!0||ne.isInstancedMesh&&$e.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&$e.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&$e.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&$e.instancingMorph===!1&&ne.morphTexture!==null||$e.envMap!==Ze||te.fog===!0&&$e.fog!==Ne||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==X.numPlanes||$e.numIntersection!==X.numIntersection)||$e.vertexAlphas!==ut||$e.vertexTangents!==xt||$e.morphTargets!==Ye||$e.morphNormals!==yt||$e.morphColors!==ln||$e.morphTargetsCount!==Cn||$e.numLightProbeGrids!==co(w.state.lightProbeGridArray)?Rt=!0:($e.outputColorSpace!==Ie||$e.toneMapping!==Ot)&&(Ps=!0):(Rt=!0,$e.__version=te.version);let Pn=$e.currentProgram;(Rt===!0||Ps===!0)&&(Pn=Ps===!0?Cs(te,z,ne,Ie,Ot):Rs(te,z,ne),D&&te.isNodeMaterial&&D.onUpdateProgram(te,Pn,$e));let cc=!1,Br=!1,Ls=!1;const Et=Pn.getUniforms(),Mn=$e.uniforms;if(Ce.useProgram(Pn.program)&&(cc=!0,Br=!0,Ls=!0),te.id!==G&&(G=te.id,Br=!0),cc||Z!==b){Ce.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Et.setValue(O,"projectionMatrix",b.projectionMatrix),Et.setValue(O,"viewMatrix",b.matrixWorldInverse);const vn=Et.map.cameraPosition;vn!==void 0&&vn.setValue(O,tt.setFromMatrixPosition(b.matrixWorld)),dt.logarithmicDepthBuffer&&Et.setValue(O,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&Et.setValue(O,"isOrthographic",b.isOrthographicCamera===!0),Z!==b&&(Z=b,Br=!0,Ls=!0)}if($e.needsLights&&(Gn.state.sunShadowMap.length>0&&Et.setValue(O,"sunShadowMap",Gn.state.sunShadowMap,Je),Gn.state.directionalShadowMap.length>0&&Et.setValue(O,"directionalShadowMap",Gn.state.directionalShadowMap,Je),Gn.state.spotShadowMap.length>0&&Et.setValue(O,"spotShadowMap",Gn.state.spotShadowMap,Je),Gn.state.pointShadowMap.length>0&&Et.setValue(O,"pointShadowMap",Gn.state.pointShadowMap,Je)),ne.isSkinnedMesh){Et.setOptional(O,ne,"bindMatrix"),Et.setOptional(O,ne,"bindMatrixInverse");const Wt=ne.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),Et.setValue(O,"boneTexture",Wt.boneTexture,Je))}ne.isBatchedMesh&&(Et.setOptional(O,ne,"batchingTexture"),Et.setValue(O,"batchingTexture",ne._matricesTexture,Je),Et.setOptional(O,ne,"batchingIdTexture"),Et.setValue(O,"batchingIdTexture",ne._indirectTexture,Je),Et.setOptional(O,ne,"batchingColorTexture"),ne._colorsTexture!==null&&Et.setValue(O,"batchingColorTexture",ne._colorsTexture,Je));const Di=ae.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&Q.update(ne,ae,Pn),(Br||$e.receiveShadow!==ne.receiveShadow)&&($e.receiveShadow=ne.receiveShadow,Et.setValue(O,"receiveShadow",ne.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&z.environment!==null&&(Mn.envMapIntensity.value=z.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=fR()),Br){if(Et.setValue(O,"toneMappingExposure",R.toneMappingExposure),$e.needsLights&&pr(Mn,Ls),Ne&&te.fog===!0&&we.refreshFogUniforms(Mn,Ne),we.refreshMaterialUniforms(Mn,te,ue,le,w.state.transmissionRenderTarget[b.id]),$e.needsLights&&$e.numLightProbeGrids>0){const Wt=M;let vn=0;for(const gr of w.state.lightProbeGridArray)gr.texture!==null&&(Wt.textures[vn]=gr.texture,Wt.min[vn]=gr.boundingBox.min,Wt.max[vn]=gr.boundingBox.max,Wt.resolution[vn]=gr.resolution,vn++);for(const gr in Wt)Wt[gr].length=vn;Mn.probesSH.value=Wt.textures,Mn.probesMin.value=Wt.min,Mn.probesMax.value=Wt.max,Mn.probesResolution.value=Wt.resolution}Iu.upload(O,Ra($e),Mn,Je)}if(te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(Iu.upload(O,Ra($e),Mn,Je),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&Et.setValue(O,"center",ne.center),Et.setValue(O,"modelViewMatrix",ne.modelViewMatrix),Et.setValue(O,"normalMatrix",ne.normalMatrix),Et.setValue(O,"modelMatrix",ne.matrixWorld),te.uniformsGroups!==void 0){const Wt=te.uniformsGroups;for(let vn=0,gr=Wt.length;vn<gr;vn++){const C0=Wt[vn];ee.update(C0,Pn),ee.bind(C0,Pn)}}return Pn}function pr(b,z){b.ambientLightColor.needsUpdate=z,b.lightProbe.needsUpdate=z,b.sunLights.needsUpdate=z,b.sunLightShadows.needsUpdate=z,b.directionalLights.needsUpdate=z,b.directionalLightShadows.needsUpdate=z,b.pointLights.needsUpdate=z,b.pointLightShadows.needsUpdate=z,b.spotLights.needsUpdate=z,b.spotLightShadows.needsUpdate=z,b.rectAreaLights.needsUpdate=z,b.hemisphereLights.needsUpdate=z}function ji(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(b,z,ae){const te=Oe.get(b);te.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),Oe.get(b.texture).__webglTexture=z,Oe.get(b.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:ae,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,z){const ae=Oe.get(b);ae.__webglFramebuffer=z,ae.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(b,z=0,ae=0){q=b,re=z,W=ae;let te=null,ne=!1,Ne=!1;if(b){const Ie=Oe.get(b);if(Ie.__useDefaultFramebuffer!==void 0){Ce.bindFramebuffer(O.FRAMEBUFFER,Ie.__webglFramebuffer),j.copy(b.viewport),xe.copy(b.scissor),fe=b.scissorTest,Ce.viewport(j),Ce.scissor(xe),Ce.setScissorTest(fe),G=-1;return}else if(Ie.__webglFramebuffer===void 0)Je.setupRenderTarget(b);else if(Ie.__hasExternalTextures)Je.rebindTextures(b,Oe.get(b.texture).__webglTexture,Oe.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const ut=b.depthTexture;if(Ie.__boundDepthTexture!==ut){if(ut!==null&&Oe.has(ut)&&(b.width!==ut.image.width||b.height!==ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(b)}}const ke=b.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Ne=!0);const Ze=Oe.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ze[z])?te=Ze[z][ae]:te=Ze[z],ne=!0):b.samples>0&&Je.useMultisampledRTT(b)===!1?te=Oe.get(b).__webglMultisampledFramebuffer:Array.isArray(Ze)?te=Ze[ae]:te=Ze,j.copy(b.viewport),xe.copy(b.scissor),fe=b.scissorTest}else j.copy(ze).multiplyScalar(ue).floor(),xe.copy(Qe).multiplyScalar(ue).floor(),fe=Ge;if(ae!==0&&(te=H),Ce.bindFramebuffer(O.FRAMEBUFFER,te)&&Ce.drawBuffers(b,te),Ce.viewport(j),Ce.scissor(xe),Ce.setScissorTest(fe),ne){const Ie=Oe.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ie.__webglTexture,ae)}else if(Ne){const Ie=z;for(let ke=0;ke<b.textures.length;ke++){const Ze=Oe.get(b.textures[ke]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+ke,Ze.__webglTexture,ae,Ie)}}else if(b!==null&&ae!==0){const Ie=Oe.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ie.__webglTexture,ae)}G=-1};function mr(b){const z=Oe.get(b);return(z.__readFormat!==b.format||z.__readType!==b.type)&&(z.__readFormat=b.format,z.__readType=b.type,z.__formatReadable=dt.textureFormatReadable(b.format),z.__typeReadable=dt.textureTypeReadable(b.type)),z}this.readRenderTargetPixels=function(b,z,ae,te,ne,Ne,qe,Ie=0){if(!(b&&b.isWebGLRenderTarget)){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=Oe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&qe!==void 0&&(ke=ke[qe],Array.isArray(ke)&&(ke=ke[0])),ke){Ce.bindFramebuffer(O.FRAMEBUFFER,ke);try{const Ze=b.textures[Ie],ut=Ze.format,xt=Ze.type;b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ie);const Ye=mr(Ze);if(Ye.__formatReadable===!1){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=b.width-te&&ae>=0&&ae<=b.height-ne&&O.readPixels(z,ae,te,ne,ye.convert(ut),ye.convert(xt),Ne)}finally{const Ze=q!==null?Oe.get(q).__webglFramebuffer:null;Ce.bindFramebuffer(O.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(b,z,ae,te,ne,Ne,qe,Ie=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=Oe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&qe!==void 0&&(ke=ke[qe],Array.isArray(ke)&&(ke=ke[0])),ke)if(z>=0&&z<=b.width-te&&ae>=0&&ae<=b.height-ne){Ce.bindFramebuffer(O.FRAMEBUFFER,ke);const Ze=b.textures[Ie],ut=Ze.format,xt=Ze.type;b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ie);const Ye=mr(Ze);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const yt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,yt),O.bufferData(O.PIXEL_PACK_BUFFER,Ne.byteLength,O.STREAM_READ),O.readPixels(z,ae,te,ne,ye.convert(ut),ye.convert(xt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);const ln=q!==null?Oe.get(q).__webglFramebuffer:null;Ce.bindFramebuffer(O.FRAMEBUFFER,ln);const Ot=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Zw(O,Ot,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,yt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Ne),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(yt),O.deleteSync(Ot),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,z=null,ae=0){const te=Math.pow(2,-ae),ne=Math.floor(b.image.width*te),Ne=Math.floor(b.image.height*te),qe=z!==null?z.x:0,Ie=z!==null?z.y:0;Je.setTexture2D(b,0),O.copyTexSubImage2D(O.TEXTURE_2D,ae,0,0,qe,Ie,ne,Ne),Ce.unbindTexture()},this.copyTextureToTexture=function(b,z,ae=null,te=null,ne=0,Ne=0){let qe,Ie,ke,Ze,ut,xt,Ye,yt,ln;const Ot=b.isCompressedTexture?b.mipmaps[Ne]:b.image;if(ae!==null)qe=ae.max.x-ae.min.x,Ie=ae.max.y-ae.min.y,ke=ae.isBox3?ae.max.z-ae.min.z:1,Ze=ae.min.x,ut=ae.min.y,xt=ae.isBox3?ae.min.z:0;else{const Et=Math.pow(2,-ne);qe=Math.floor(Ot.width*Et),Ie=Math.floor(Ot.height*Et),b.isDataArrayTexture?ke=Ot.depth:b.isData3DTexture?ke=Math.floor(Ot.depth*Et):ke=1,Ze=0,ut=0,xt=0}te!==null?(Ye=te.x,yt=te.y,ln=te.z):(Ye=0,yt=0,ln=0);const Ut=ye.convert(z.format),Cn=ye.convert(z.type);let $e;z.isData3DTexture?(Je.setTexture3D(z,0),$e=O.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Je.setTexture2DArray(z,0),$e=O.TEXTURE_2D_ARRAY):(Je.setTexture2D(z,0),$e=O.TEXTURE_2D),Ce.activeTexture(O.TEXTURE0),Ce.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,z.flipY),Ce.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Ce.pixelStorei(O.UNPACK_ALIGNMENT,z.unpackAlignment);const Gn=Ce.getParameter(O.UNPACK_ROW_LENGTH),Rt=Ce.getParameter(O.UNPACK_IMAGE_HEIGHT),Ps=Ce.getParameter(O.UNPACK_SKIP_PIXELS),Pn=Ce.getParameter(O.UNPACK_SKIP_ROWS),cc=Ce.getParameter(O.UNPACK_SKIP_IMAGES);Ce.pixelStorei(O.UNPACK_ROW_LENGTH,Ot.width),Ce.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ot.height),Ce.pixelStorei(O.UNPACK_SKIP_PIXELS,Ze),Ce.pixelStorei(O.UNPACK_SKIP_ROWS,ut),Ce.pixelStorei(O.UNPACK_SKIP_IMAGES,xt);const Br=b.isDataArrayTexture||b.isData3DTexture,Ls=z.isDataArrayTexture||z.isData3DTexture;if(b.isDepthTexture){const Et=Oe.get(b),Mn=Oe.get(z),Di=Oe.get(Et.__renderTarget),Wt=Oe.get(Mn.__renderTarget);Ce.bindFramebuffer(O.READ_FRAMEBUFFER,Di.__webglFramebuffer),Ce.bindFramebuffer(O.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let vn=0;vn<ke;vn++)Br&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Oe.get(b).__webglTexture,ne,xt+vn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Oe.get(z).__webglTexture,Ne,ln+vn)),O.blitFramebuffer(Ze,ut,Ze+qe,ut+Ie,Ye,yt,Ye+qe,yt+Ie,O.DEPTH_BUFFER_BIT,O.NEAREST);Ce.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(ne!==0||b.isRenderTargetTexture||Oe.has(b)){const Et=Oe.get(b),Mn=Oe.get(z);Ce.bindFramebuffer(O.READ_FRAMEBUFFER,N),Ce.bindFramebuffer(O.DRAW_FRAMEBUFFER,Y);for(let Di=0;Di<ke;Di++)Br?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Et.__webglTexture,ne,xt+Di):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Et.__webglTexture,ne),Ls?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Mn.__webglTexture,Ne,ln+Di):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Mn.__webglTexture,Ne),ne!==0?O.blitFramebuffer(Ze,ut,Ze+qe,ut+Ie,Ye,yt,Ye+qe,yt+Ie,O.COLOR_BUFFER_BIT,O.NEAREST):Ls?O.copyTexSubImage3D($e,Ne,Ye,yt,ln+Di,Ze,ut,qe,Ie):O.copyTexSubImage2D($e,Ne,Ye,yt,Ze,ut,qe,Ie);Ce.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ls?b.isDataTexture||b.isData3DTexture?O.texSubImage3D($e,Ne,Ye,yt,ln,qe,Ie,ke,Ut,Cn,Ot.data):z.isCompressedArrayTexture?O.compressedTexSubImage3D($e,Ne,Ye,yt,ln,qe,Ie,ke,Ut,Ot.data):O.texSubImage3D($e,Ne,Ye,yt,ln,qe,Ie,ke,Ut,Cn,Ot):b.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Ne,Ye,yt,qe,Ie,Ut,Cn,Ot.data):b.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Ne,Ye,yt,Ot.width,Ot.height,Ut,Ot.data):O.texSubImage2D(O.TEXTURE_2D,Ne,Ye,yt,qe,Ie,Ut,Cn,Ot);Ce.pixelStorei(O.UNPACK_ROW_LENGTH,Gn),Ce.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Rt),Ce.pixelStorei(O.UNPACK_SKIP_PIXELS,Ps),Ce.pixelStorei(O.UNPACK_SKIP_ROWS,Pn),Ce.pixelStorei(O.UNPACK_SKIP_IMAGES,cc),Ne===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&O.generateMipmap($e),Ce.unbindTexture()},this.initRenderTarget=function(b){Oe.get(b).__webglFramebuffer===void 0&&Je.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Je.setTextureCube(b,0):b.isData3DTexture?Je.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Je.setTexture2DArray(b,0):Je.setTexture2D(b,0),Ce.unbindTexture()},this.resetState=function(){re=0,W=0,q=null,Ce.reset(),U.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}}const Nu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Ta{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const pR=new _0(-1,1,1,-1,0,1);class mR extends Ct{constructor(){super(),this.setAttribute("position",new et([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new et([0,2,0,0,2,0],2))}}const gR=new mR;class y0{constructor(e){this._mesh=new Pe(gR,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,pR)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class P1 extends Ta{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof En?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Zl.clone(e.uniforms),this.material=new En({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new y0(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Zv extends Ta{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class vR extends Ta{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class _R{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new ve);this._width=i.width,this._height=i.height,t=new Zn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Kn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new P1(Nu),this.copyPass.material.blending=qs,this.timer=new _T}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Zv!==void 0&&(o instanceof Zv?i=!0:o instanceof vR&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ve);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class xR extends Ta{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new be}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const yR={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new be(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class xa extends Ta{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new ve(e.x,e.y):new ve(256,256),this.clearColor=new be(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Zn(s,o,{type:Kn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new Zn(s,o,{type:Kn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const h=new Zn(s,o,{type:Kn,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),s=Math.round(s/2),o=Math.round(o/2)}const a=yR;this.highPassUniforms=Zl.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new En({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ve(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Zl.clone(Nu.uniforms),this.blendMaterial=new En({uniforms:this.copyUniforms,vertexShader:Nu.vertexShader,fragmentShader:Nu.fragmentShader,premultipliedAlpha:!0,blending:oh,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new be,this._oldClearAlpha=1,this._basic=new pa,this._fsQuad=new y0(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new ve(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=xa.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=xa.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,c=a+l;r.push((o*a+(o+1)*l)/c),s.push(c)}return new En({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new ve(.5,.5)},direction:{value:new ve(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new En({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}xa.BlurDirectionX=new ve(1,0);xa.BlurDirectionY=new ve(0,1);const nu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class MR extends Ta{constructor(){super(),this.isOutputPass=!0,this.uniforms=Zl.clone(nu.uniforms),this.material=new g1({name:nu.name,uniforms:this.uniforms,vertexShader:nu.vertexShader,fragmentShader:nu.fragmentShader}),this._fsQuad=new y0(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Mt.getTransfer(this._outputColorSpace)===Pt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Xm?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===qm?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ym?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===zh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Km?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Zm?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===$m&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Ci=360,vh=6,L1=21,si=20.4,M0=.7,Wo={u:0,v:3},ys=[[66,100],[160,200],[268,298]],SR=14,wR=[[116,128],[206,224],[234,254]],iu={stone:.8,dry:.6,moss:2.6,rain:.4},To={perArea:.016,drip:.5,rain:.09,start:.7},lr=[{u:4.6,v:2.6,from:4.5,kind:"crack"},{u:-6.4,v:5,from:7.2,kind:"spout"},{u:10.4,v:5.9,from:7.9,kind:"root"},{u:-12.8,v:2.7,from:4.4,kind:"crack"},{u:16.6,v:3.3,from:5.6,kind:"spout"},{u:-17.2,v:6.4,from:8.3,kind:"root"},{u:1.6,v:6.9,from:8.5,kind:"crack"}],ER=[{u:-3.2,v:7.7,kind:"penny",line:"An old penny, green at the edges."},{u:7.9,v:3.9,kind:"marble",line:"A glass marble, still full of light."},{u:-10.2,v:7.4,kind:"key",line:"A small key. Its door is long gone."},{u:-18.2,v:11.1,kind:"acorn",line:"An acorn, put by and forgotten."},{u:13.4,v:1.5,kind:"thimble",line:"A thimble with a little rain in it."},{u:6.3,v:11,kind:"button",line:"A coat button, four holes, sky blue."}],TR=[[-9.4,3.7],[12.9,7.6],[-1.2,5.4],[18.6,7.2]],Ya=[[3.4,4.9],[-3.4,4.2],[-8,6.4],[-1,8.2],[7,6.6],[13.6,4.4],[6,1.8]],Hi={stone:.32,moss:.62,nap:28,reach:2.5,hold:1.3,first:34,again:34},as={drips:5,flowers:150,plants:3,snail:3},Du={beads:90,reach:.85,water:.05},ts={wind:[7,114,210,240],reach:1.15,lying:4,carried:5,butterfly:30},ni={most:16,gap:1.9,low:3.8,high:8.7,grow:26,drink:1.7,snail:9,sow:3.2,sown:30,ripen:.5},zs={ripen:38,start:.5,onTop:1.8,count:6,patch:1.35},AR=[[36,58],[126,150],[214,236],[306,336]],rr={most:560,reach:1.75,every:.17,gap:.3},Yr={area:2,flower:5,drip:100,shelter:150,find:60,plant:80,spore:5,aim:100};function bR(n){const e=Math.floor((vh+(L1-vh)*n)*60/10+1e-6)*10;return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`}class RR{constructor(e){this.hud=e,this.list=[{id:"drips",label:"Drips",goal:as.drips,met:"Aim met: five drips run into you.",now:0,done:!1},{id:"flowers",label:"Flowers",goal:as.flowers,met:"Aim met: the wall is in flower.",now:0,done:!1},{id:"plants",label:"Plants",goal:as.plants,met:"Aim met: fern, harebells and stonecrop all grow here.",now:0,done:!1},{id:"snail",label:"Snail",goal:as.snail,met:"Aim met: the snail has had three good sleeps.",now:0,done:!1}]}reset(){for(const e of this.list)e.now=0,e.done=!1}get met(){return this.list.filter(e=>e.done).length}open(e){return this.list.some(t=>t.id===e&&!t.done)}update(e,t){const i=this.list.find(r=>r.id===e);return!i||(i.now=t,i.done||t<i.goal)?"":(i.done=!0,i.met)}show(e,t){this.hud.counter("time","Time",bR(e));for(const i of this.list)this.hud.counter(i.id,i.label,`${i.now}/${i.goal}`);this.hud.counter("seeds","Seeds",String(t))}}function ci(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const We=(n,e,t)=>Math.max(e,Math.min(t,n)),it=(n,e,t)=>n+(e-n)*t,je=(n,e,t)=>{const i=We((t-n)/(e-n),0,1);return i*i*(3-2*i)},Qt=(n,e,t,i)=>n+(e-n)*(1-Math.exp(-t*i));class sn{constructor(e,t,i,r){this.size=e,this.data=new Float32Array(e*e);const s=ci(r);let o=.5,a=0;for(let l=0;l<i;l+=1){const c=new Float32Array(t*t);for(let f=0;f<c.length;f+=1)c[f]=s();const u=e/t;for(let f=0;f<e;f+=1){const h=Math.floor(f/u)%t,p=(h+1)%t,m=f/u-Math.floor(f/u),_=m*m*(3-2*m);for(let g=0;g<e;g+=1){const d=Math.floor(g/u)%t,v=(d+1)%t,x=g/u-Math.floor(g/u),M=x*x*(3-2*x),E=c[h*t+d],w=c[h*t+v],y=c[p*t+d],S=c[p*t+v];this.data[f*e+g]+=o*(E+(w-E)*M+(y-E)*_+(E-w-y+S)*M*_)}}a+=o,o*=.5,t*=2}for(let l=0;l<this.data.length;l+=1)this.data[l]/=a}at(e,t){const i=this.size-1,r=e*this.size,s=t*this.size,o=Math.floor(r),a=Math.floor(s),l=r-o,c=s-a,u=this.data[(a&i)*this.size+(o&i)],f=this.data[(a&i)*this.size+(o+1&i)],h=this.data[(a+1&i)*this.size+(o&i)],p=this.data[(a+1&i)*this.size+(o+1&i)];return u+(f-u)*l+(h-u)*c+(u-f-h+p)*l*c}}function CR(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new Ct;l.morphTargetsRelative=a;let c=0;for(let u=0;u<n.length;++u){const f=n[u];let h=0,p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in f.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(f.attributes[m]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in f.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(t){let u=0;const f=[];for(let h=0;h<n.length;++h){const p=n[h].index;for(let m=0;m<p.count;++m)f.push(p.getX(m)+u);u+=n[h].attributes.position.count}l.setIndex(f)}for(const u in s){const f=Jv(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(const u in o){const f=o[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<f;++h){const p=[];for(let _=0;_<o[u].length;++_)p.push(o[u][_][h]);const m=Jv(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function Jv(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const o=new e(s),a=new nn(o,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const f=l/t;for(let h=0,p=u.count;h<p;h++)for(let m=0;m<t;m++){const _=u.getComponent(h,m);a.setComponent(h+f,m,_)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}class Jn{constructor(){this.pos=[],this.nor=[],this.col=[],this.uv=[],this.index=[]}vertex(e,t,i,r,s,o=0,a=0){return this.pos.push(e.x,e.y,e.z),this.nor.push(t.x,t.y,t.z),this.col.push(i,r,s),this.uv.push(o,a),this.pos.length/3-1}triangle(e,t,i){this.index.push(e,t,i)}build(){const e=new Ct;return e.setAttribute("position",new et(this.pos,3)),e.setAttribute("normal",new et(this.nor,3)),e.setAttribute("color",new et(this.col,3)),e.setAttribute("uv",new et(this.uv,2)),e.setIndex(this.index),e}}const ea=new A,Qv=new A,hn=new A,gi=new A,Kf=new A(0,1,0);function oc(n,e,t,i,r,s,o){ea.crossVectors(t,Math.abs(t.y)>.9?new A(1,0,0):Kf).normalize(),Qv.crossVectors(t,ea).normalize();const a=[];for(let c=0;c<3;c+=1){const u=c/3*Math.PI*2;gi.copy(ea).multiplyScalar(Math.cos(u)).addScaledVector(Qv,Math.sin(u)),hn.copy(e).addScaledVector(gi,r),gi.multiplyScalar(.6).addScaledVector(Kf,.8).normalize(),a.push(n.vertex(hn,gi,s.r,s.g,s.b,c/3,0))}hn.copy(e).addScaledVector(t,i),gi.copy(t).multiplyScalar(.5).addScaledVector(Kf,.7).normalize();const l=n.vertex(hn,gi,o.r,o.g,o.b,.5,1);for(let c=0;c<3;c+=1)n.triangle(a[c],a[(c+1)%3],l)}function Yi(n,e,t,i,r,s,o,a,l=3){ea.crossVectors(t,i).normalize();let c=[0,0];for(let u=0;u<=l;u+=1){const f=u/l,h=s*(l===1?1-f*.85:Math.sin(Math.PI*Math.min(.97,.16+f*.84)));hn.copy(e).addScaledVector(t,r*f).addScaledVector(i,-o*f*f*r),gi.copy(i).addScaledVector(t,o*f).normalize();const p=.6+.4*f,m=hn.clone(),_=n.vertex(m.clone().addScaledVector(ea,-h),gi,a.r*p,a.g*p,a.b*p,0,f),g=n.vertex(m.addScaledVector(ea,h),gi,a.r*p,a.g*p,a.b*p,1,f);u>0&&(n.triangle(c[0],c[1],_),n.triangle(c[1],g,_)),c=[_,g]}}function ta(n,e){const t=new be(e),i=n.attributes.position.count,r=new Float32Array(i*3);for(let s=0;s<i;s+=1)r[s*3]=t.r,r[s*3+1]=t.g,r[s*3+2]=t.b;return n.setAttribute("color",new nn(r,3)),n}function na(n){return CR(n.map(e=>e.index?e.toNonIndexed():e),!1)}const jv=new sn(64,8,3,9);function Xo(n,e,t,i){const r=new p0(1,e),s=r.attributes.position;for(let a=0;a<s.count;a+=1){hn.fromBufferAttribute(s,a).normalize();const l=jv.at(hn.x*.31+i*.173,hn.y*.31+hn.z*.17)+jv.at(hn.z*.33+i*.41,hn.x*.29-hn.y*.2)-1;hn.multiplyScalar(n*(1+l*t)),s.setXYZ(a,hn.x,hn.y,hn.z)}r.computeVertexNormals();const o=r.attributes.normal;for(let a=0;a<s.count;a+=1)hn.fromBufferAttribute(s,a).normalize(),gi.fromBufferAttribute(o,a).multiplyScalar(.45).add(hn).normalize(),o.setXYZ(a,gi.x,gi.y,gi.z);return r}const Ao=new A,e_=new A,t_=new St;function Qi(n,e,t){return Ao.crossVectors(e,t),Ao.lengthSq()<1e-6&&Ao.set(1,0,0),Ao.normalize(),e_.crossVectors(Ao,e).normalize(),t_.makeBasis(Ao,e,e_),n.setFromRotationMatrix(t_)}const mi=30,qt=22,or=9,Ti=.9,_h=Ti*Math.PI/2,Bs=1.9,Zf=.05,Tr=or+_h,io=Tr+1.35,Ms=Tr+Bs+_h+2.2,PR=or+Ti,en={y:0,back:0,ny:0,nb:-1};function I1(n){const e=Zf*or;if(n<or)en.y=n,en.back=Zf*n,en.ny=Zf,en.nb=-1;else if(n<Tr){const t=(n-or)/Ti;en.y=or+Math.sin(t)*Ti,en.back=e+Ti-Math.cos(t)*Ti,en.ny=Math.sin(t),en.nb=-Math.cos(t)}else if(n<Tr+Bs)en.y=PR,en.back=e+Ti+n-Tr,en.ny=1,en.nb=0;else if(n<Tr+Bs+_h){const t=(n-Tr-Bs)/Ti;en.y=or+Math.cos(t)*Ti,en.back=e+Ti+Bs+Math.sin(t)*Ti,en.ny=Math.cos(t),en.nb=Math.sin(t)}else en.y=or-(n-Tr-Bs-_h),en.back=e+Ti*2+Bs,en.ny=0,en.nb=1;return en}function It(n,e,t,i){const r=I1(e),s=n/mi,o=mi+r.back+r.nb*t;return i.set(Math.sin(s)*o,r.y+r.ny*t,mi-Math.cos(s)*o)}function xh(n,e,t){const i=I1(e),r=n/mi;return t.set(Math.sin(r)*i.nb,i.ny,-Math.cos(r)*i.nb).normalize()}function Rn(n,e){const t=n/mi;return e.set(Math.cos(t),0,Math.sin(t))}function Ys(n,e){const t=n/mi;return e.set(-Math.sin(t),0,Math.cos(t))}const sl=[],n_=new sn(128,4,4,71),i_=new sn(256,8,5,12),ru=1/11;function LR(){const n=ci(2207);let e=-.4;for(;e<or-.2;){let t=e+.8+n()*.75;const i=t>or-1;i&&(t=Ms+1);const r=[];let s=-qt-1-n();for(;s<qt+1;){const o=i?1.7+n()*1.5:(.9+n()*1.9)*(n()<.15?1.5:1),a=!i&&TR.some(([l,c])=>l>=s&&l<s+o&&c>=e&&c<t);r.push({from:s,to:s+o,push:i?.2+n()*.12:n()*.26+(n()<.1?.16:0),tone:.72+n()*.5,warm:n(),hollow:a}),s+=o}sl.push({low:e,high:t,stones:r}),e=t}}LR();function ac(n,e,t){const i=n_.at(n*ru,e*ru)-.5,r=n_.at(n*ru+.37,e*ru+.61)-.5,s=n+i*.9,o=e+r*.7;let a=sl[0];for(let M=0;M<sl.length;M+=1)o>=sl[M].low&&(a=sl[M]);let l=a.stones[0],c=We(Math.floor((s+qt+1.5)/(2*qt+3)*a.stones.length),0,a.stones.length-1);for(;c>0&&s<a.stones[c].from;)c-=1;for(;c<a.stones.length-1&&s>=a.stones[c].to;)c+=1;l=a.stones[c];const u=Math.min(s-l.from,l.to-s),f=Math.min(o-a.low,a.high-o),h=.34,p=Math.max(0,h-u),m=Math.max(0,h-f),_=h-Math.hypot(p,m),g=je(.02,.24,_),d=i_.at(n*.13,e*.13)-.5,v=i_.at(n*.5,e*.5)-.5;let x=it(-.2,l.push+je(.1,.34,_)*.07,g)+d*.24+v*.07;l.hollow&&(x=it(x,-.95+d*.3,je(.06,.2,_)));for(const M of lr){const E=(n-M.u)/1.05,w=M.v-e;if(Math.abs(E)>1||w<-.2||w>1.5)continue;const y=1-E*E*E*E,S=je(1.5,.15,w)*je(-.1,.02,w);x=Math.max(x,it(x,.78+v*.1,y*S))}for(const M of lr){if(M.kind!=="crack")continue;const E=(n-M.u)/.8,w=e-M.from-.12;if(Math.abs(E)>1||w<-.2||w>1.1)continue;const y=1-E*E*E*E;x=Math.max(x,it(x,.66+d*.2,y*je(1.1,.2,w)*je(-.1,.03,w)))}t.height=x,t.body=g,t.tone=l.tone,t.warm=l.warm,t.hollow=l.hollow}const vi=480,_i=176,ia=new Float32Array((vi+1)*(_i+1)),Ml=new Float32Array(ia.length);function IR(){const n={height:0,body:0,tone:0,warm:0,hollow:!1},e=vi+1;for(let i=0;i<=_i;i+=1)for(let r=0;r<e;r+=1)ac(r/vi*2*qt-qt,i/_i*Ms,n),ia[i*e+r]=n.height;Ml.set(ia);const t=new Float32Array(ia.length);for(let i=0;i<3;i+=1){t.set(Ml);for(let r=0;r<=_i;r+=1)for(let s=0;s<e;s+=1){const o=t[r*e+Math.max(0,s-2)],a=t[r*e+Math.min(vi,s+2)],l=t[Math.max(0,r-2)*e+s],c=t[Math.min(_i,r+2)*e+s];Ml[r*e+s]=(t[r*e+s]*2+o+a+l+c)/6}}}IR();function Sl(n,e,t){const i=vi+1,r=We((e+qt)/(2*qt)*vi,0,vi-.001),s=We(t/Ms*_i,0,_i-.001),o=Math.floor(r),a=Math.floor(s),l=n[a*i+o],c=n[a*i+o+1],u=n[(a+1)*i+o],f=n[(a+1)*i+o+1];return it(it(l,c,r-o),it(u,f,r-o),s-a)}const Fr=(n,e)=>Sl(ia,n,e),ro=(n,e)=>Sl(Ml,n,e),Jf=new A,r_=new A,s_=new A;function Or(n,e,t,i){const r=t>.15?Ml:ia;return It(n,e,Sl(r,n,e),Jf),It(n+t,e,Sl(r,n+t,e),r_).sub(Jf),It(n,e+t,Sl(r,n,e+t),s_).sub(Jf),i.crossVectors(r_,s_).normalize()}function Aa(n){return n.getContext("2d")}function lc(n,e,t){const i=new CE(n);return e&&(i.wrapS=Gl,i.wrapT=Gl),t&&(i.colorSpace=di),i.anisotropy=8,i}function Ss(n,e,t,i,r,s){const o=n.canvas2d(e,t),a=Aa(o),l=a.createImageData(e,t),c=[0,0,0];for(let u=0;u<t;u+=1)for(let f=0;f<e;f+=1){s((f+.5)/e,1-(u+.5)/t,c);const h=(u*e+f)*4;l.data[h]=c[0]*255,l.data[h+1]=c[1]*255,l.data[h+2]=c[2]*255,l.data[h+3]=255}return a.putImageData(l,0,0),lc(o,i,r)}function NR(n){const e=n.quality==="low"?1536:2304,t=Math.round(e*Ms/(2*qt)),i=new sn(256,5,5,31),r=new sn(256,48,3,32),s=new sn(256,12,4,33),o={height:0,body:0,tone:0,warm:0,hollow:!1},a=new Float32Array(e*t);let l=0;const c=Ss(n,e,t,!1,!0,(f,h,p)=>{const m=(f-.5)*2*qt,_=h*Ms;ac(m,_,o);const g=i.at(m*.11,_*.11),d=r.at(m*.21,_*.21),v=s.at(m*.075+.2,_*.075),x=o.tone*(.62+g*.5+(d-.5)*.55)*it(.3,1,o.body)*(o.hollow?.55:1);let M=it(.6,.7,o.warm)*x,E=it(.585,.615,o.warm)*x,w=it(.56,.5,o.warm)*x;const y=je(.6,.66,v+(d-.5)*.12)*o.body*.7;M=it(M,.66*(.7+d*.6),y),E=it(E,.7*(.7+d*.6),y),w=it(w,.57*(.7+d*.6),y);const S=je(.335,.29,v+(d-.5)*.1)*o.body*.5;M=it(M,.74,S),E=it(E,.52,S),w=it(w,.2,S),p[0]=We(M,0,1),p[1]=We(E,0,1),p[2]=We(w,0,1),a[l]=We(.2+o.body*.42+(d-.5)*.5+(g-.5)*.3+y*.12,0,1),l+=1});l=0;const u=Ss(n,e,t,!1,!1,(f,h,p)=>{p[0]=a[l],p[1]=p[0],p[2]=p[0],l+=1});return{map:c,bump:u}}function An(n,e,t=16){const i=new sn(256,t,4,e);return Ss(n,256,256,!0,!1,(r,s,o)=>{const a=We((i.at(r,s)-.5)*1.7+.5,0,1);o[0]=a,o[1]=a,o[2]=a})}function DR(n,e){const t=new sn(256,4,6,e),i=new sn(256,40,2,e+1);return Ss(n,256,256,!0,!0,(r,s,o)=>{const a=.42+t.at(r,s)*.42+(i.at(r,s)-.5)*.28;o[0]=We(a,0,1),o[1]=We(a*.96,0,1),o[2]=We(a*.87,0,1)})}function N1(n,e){const t=new sn(256,4,4,e),i=new sn(256,12,3,e+1),r=new sn(256,48,2,e+2);return Ss(n,512,512,!0,!0,(s,o,a)=>{const l=s+(t.at(s,o)-.5)*.16,c=Math.abs(i.at(l,o*.25)-.5)*2,u=Math.abs(i.at(l*.5+.3,o)-.5)*2,f=je(.02,.3,c)*it(.62,1,je(.01,.12,u)),h=r.at(s,o*.5),p=.1+f*(.36+t.at(s+.4,o)*.28)+(h-.5)*.3*(.4+f),m=je(.55,.72,t.at(s*2,o+.2))*.4;a[0]=We(p*it(.98,.66,m),0,1),a[1]=We(p*it(.86,.84,m),0,1),a[2]=We(p*it(.7,.46,m),0,1)})}function UR(n,e){const t=new sn(256,64,2,e),i=new sn(256,4,4,e+1);return Ss(n,256,256,!0,!0,(r,s,o)=>{const a=s*4+(t.at(r,.3)-.5)*.5,l=a-Math.floor(a),c=(.4+t.at(r,s*.06)*.75)*it(.55,1,je(0,.3,l))*(.75+i.at(r,s)*.5),u=je(.5,.75,i.at(r+.3,s));o[0]=We(c*it(.86,.6,u),0,1),o[1]=We(c*it(.72,.58,u),0,1),o[2]=We(c*it(.46,.44,u),0,1)})}function D1(n,e,t){const i=n.attributes.uv;for(let r=0;r<i.count;r+=1)i.setXY(r,i.getY(r)*t,i.getX(r)*e);return n}function $s(n,e,t=.55){const i=n.canvas2d(64,64),r=Aa(i),s=r.createRadialGradient(32,32,2,32,32,31);s.addColorStop(0,`rgba(6, 9, 4, ${t})`),s.addColorStop(.55,`rgba(6, 9, 4, ${t*.5})`),s.addColorStop(1,"rgba(6, 9, 4, 0)"),r.fillStyle=s,r.fillRect(0,0,64,64);const o=new pa({map:lc(i,!1,!0),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),a=new Pe(new bs(e*2,e*2).rotateX(-Math.PI/2),o);return a.renderOrder=2,a}function FR(n){const t=new sn(128,4,4,303),i=n.canvas2d(128,128),r=Aa(i),s=r.createImageData(128,128);for(let o=0;o<128;o+=1)for(let a=0;a<128;a+=1){const l=(a+.5)/128,c=(o+.5)/128,u=je(0,.35,l)*je(1,.65,l)*je(0,.5,c)*je(1,.72,c),f=(o*128+a)*4;s.data[f]=255,s.data[f+1]=255,s.data[f+2]=255,s.data[f+3]=We(u*je(.25,.75,t.at(l,c))*255,0,255)}return r.putImageData(s,0,0),lc(i,!1,!1)}function OR(n,e){const i=n.canvas2d(256,256),r=Aa(i),s=ci(e);r.fillStyle="rgb(46, 62, 28)",r.fillRect(0,0,256,256);for(let o=0;o<1500;o+=1){const a=s()*256,l=s()*256,c=.35+s()*.75*(.4+.6*o/1500),u=6+s()*9,f=s()*Math.PI*2;r.fillStyle=`rgb(${Math.floor(150*c)}, ${Math.floor(180*c)}, ${Math.floor(82*c)})`;for(const h of[-256,0,256])for(const p of[-256,0,256])a+h<-20||a+h>276||l+p<-20||l+p>276||(r.beginPath(),r.ellipse(a+h,l+p,u,u*.42,f,0,Math.PI*2),r.fill())}return lc(i,!0,!0)}function kR(n){const e=new sn(512,6,6,81),t=new sn(512,96,2,82);return Ss(n,512,512,!0,!0,(i,r,s)=>{const o=e.at(i,r),a=t.at(i,r),l=je(.68,.84,o+(a-.5)*.15),c=.55+a*.8,u=je(.4,.62,e.at(i*2+.3,r*2))*.55;s[0]=We(it(it(.3,.5,u),.42,l)*c,0,1),s[1]=We(it(it(.42,.46,u),.36,l)*c,0,1),s[2]=We(it(it(.15,.2,u),.23,l)*c,0,1)})}function zR(n){const e=new sn(256,8,4,55);return Ss(n,512,128,!0,!0,(t,i,r)=>{const s=je(.09,.05,Math.abs(i-.3))+je(.06,.03,Math.abs(i-.52))*.8,o=.88+Math.sin(t*Math.PI*2*64)*.06+(e.at(t,i)-.5)*.35;r[0]=We(it(.86,.38,s)*o,0,1),r[1]=We(it(.62,.2,s)*o,0,1),r[2]=We(it(.34,.11,s)*o,0,1)})}function BR(n){const e=n.canvas2d(128,128),t=Aa(e);return t.clearRect(0,0,128,128),t.fillStyle="#f2ead2",t.beginPath(),t.ellipse(62,44,58,38,-.45,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(44,92,38,30,.5,0,Math.PI*2),t.fill(),t.globalCompositeOperation="source-atop",t.fillStyle="#d98a3c",t.beginPath(),t.ellipse(112,14,40,30,.5,0,Math.PI*2),t.fill(),t.fillStyle="#4a3a30",t.beginPath(),t.arc(66,40,6,0,Math.PI*2),t.fill(),lc(e,!1,!0)}const yh=.0075,U1=.013;function HR(){ht.fog_pars_vertex=`#ifdef USE_FOG
varying float vFogDepth;
varying vec3 vFogAt;
#endif`,ht.fog_vertex=`#ifdef USE_FOG
vFogDepth = -mvPosition.z;
vFogAt = cameraPosition + vec3(mvPosition) * mat3(viewMatrix);
#endif`,ht.fog_pars_fragment=`#ifdef USE_FOG
uniform vec3 fogColor;
varying float vFogDepth;
varying vec3 vFogAt;
#ifdef FOG_EXP2
uniform float fogDensity;
#else
uniform float fogNear;
uniform float fogFar;
#endif
#endif`,ht.fog_fragment=`#ifdef USE_FOG
#ifdef FOG_EXP2
float fogFactor = 1.0 - exp(-fogDensity * fogDensity * vFogDepth * vFogDepth);
float fogThick = clamp((fogDensity - ${yh}) / ${(U1-yh).toFixed(5)}, 0.0, 1.0);
float fogLanes = 0.7 + 0.3 * sin(vFogAt.x * 0.31 + sin(vFogAt.z * 0.23) * 1.6);
float fogLow = fogThick * fogLanes * exp(-max(vFogAt.y, 0.0) * 0.36) * (1.0 - exp(-max(vFogDepth - 6.5, 0.0) * 0.05));
fogFactor = 1.0 - (1.0 - fogFactor) * (1.0 - fogLow * 0.8);
#else
float fogFactor = smoothstep(fogNear, fogFar, vFogDepth);
#endif
gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, fogFactor);
#endif`}const GR=`
attribute vec4 aSheet;
attribute vec2 aSize;
uniform float uTime;
varying vec2 vAt;
varying float vFade;
void main() {
  vAt = uv;
  vec3 middle = aSheet.xyz;
  middle.x = mod(middle.x + uTime * aSheet.w + 45.0, 90.0) - 45.0;
  vec4 mv = viewMatrix * vec4(middle, 1.0);
  vec3 across = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  vec3 place = middle + across * position.x * aSize.x + vec3(0.0, position.y * aSize.y, 0.0);
  mv = viewMatrix * vec4(place, 1.0);
  // Never in the player's face, and gone before it is carried round to the other side.
  vFade = smoothstep(5.0, 12.0, -mv.z) * smoothstep(45.0, 34.0, abs(middle.x));
  gl_Position = projectionMatrix * mv;
}`,VR=`
uniform sampler2D uSheet;
uniform vec3 uTint;
uniform float uThick;
varying vec2 vAt;
varying float vFade;
void main() {
  gl_FragColor = vec4(uTint, texture2D(uSheet, vAt).a * vFade * uThick);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Qf=22,WR=7;class XR{constructor(e,t){this.blown=[],this.swifts=[],this.clock=0,this.aloft=1,this.m=new St,this.q=new Hn,this.one=new A(1,1,1);const i=ci(515);this.uniforms={uSheet:{value:FR(e)},uTint:{value:new be},uThick:{value:0},uTime:{value:0}};const r=14,s=new gT,o=new bs(1,1).translate(0,.5,0);s.setAttribute("position",o.getAttribute("position")),s.setAttribute("uv",o.getAttribute("uv")),s.setIndex(o.getIndex());const a=new Float32Array(r*4),l=new Float32Array(r*2);for(let _=0;_<r;_+=1){const g=_%3!==0;a.set([(i()-.5)*90,-.6,g?-7-i()*30:13+i()*22,.25+i()*.4],_*4),l.set([18+i()*16,(g?6:4)+i()*5],_*2)}s.setAttribute("aSheet",new ma(a,4)),s.setAttribute("aSize",new ma(l,2)),s.instanceCount=r,this.sheets=new Pe(s,new En({uniforms:this.uniforms,vertexShader:GR,fragmentShader:VR,transparent:!0,depthWrite:!1})),this.sheets.frustumCulled=!1,this.sheets.renderOrder=3,t.add(this.sheets);const c=new Jn;Yi(c,new A(0,0,-.16),new A(0,0,1),new A(0,1,0),.34,.085,.35,new be(1,1,1),4);const u=An(e,120,32);this.leaves=new lo(c.build(),new at({vertexColors:!0,side:Bt,roughness:.6,bumpMap:u,bumpScale:.5}),Qf),this.leaves.castShadow=!0,this.leaves.receiveShadow=!0,this.leaves.frustumCulled=!1;const f=[new be(.42,.5,.1),new be(.62,.45,.09),new be(.55,.26,.07),new be(.28,.42,.1)];for(let _=0;_<Qf;_+=1)this.blown.push({at:new A((i()-.5)*26,i()*14,i()*9),spin:new A(i()*2-1,i()*2-1,i()*2-1).multiplyScalar(2.4),turn:new Ji(i()*6,i()*6,i()*6),fall:.5+i()*.5,phase:i()*6}),this.leaves.setColorAt(_,f[_%f.length]);t.add(this.leaves);const h=new at({color:2894378,roughness:.9,side:Bt,bumpMap:u,bumpScale:.5}),p=new ic(.16,1.1,4,8).rotateX(Math.PI/2),m=new Ct;m.setAttribute("position",new et([0,0,.35,0,0,-.2,.9,0,.3,.9,0,.3,0,0,-.2,.95,0,-.1,.9,0,.3,.95,0,-.1,2.1,0,-.75],3)),m.setAttribute("uv",new et([0,0,0,1,.5,0,.5,0,0,1,.5,1,.5,0,.5,1,1,1],2)),m.computeVertexNormals();for(let _=0;_<WR;_+=1){const g=new Dt,d=new Pe(m,h),v=new Pe(m,h);v.scale.x=-1,g.add(new Pe(p,h),d,v),t.add(g),this.swifts.push({group:g,wings:[d,v],angle:i()*6.3,wide:17+i()*16,high:21+i()*11,pace:.3+i()*.16})}}update(e,t,i){this.clock+=e,this.uniforms.uTime.value+=e*(1+t.gust*3),this.uniforms.uTint.value.copy(t.tint),this.uniforms.uThick.value=Math.max(0,t.thick-.08)*(1-t.gust*.5)*.6,this.sheets.visible=t.thick>.08&&t.quality!=="low";const r=t.quality==="low"?.5:1;this.leaves.count=Math.floor(Qf*r*(.35+t.gust*.65)),this.blown.forEach((o,a)=>{const l=Math.sin(this.clock*1.6+o.phase);o.at.x+=(.35+l*.5+t.gust*4.4)*e,o.at.y-=o.fall*(1-t.gust*.55+l*.35)*e,o.at.z+=Math.cos(this.clock*1.1+o.phase)*.3*e;const c=.5+t.gust*1.6;o.turn.set(o.turn.x+o.spin.x*c*e,o.turn.y+o.spin.y*c*e,o.turn.z+o.spin.z*c*e),(o.at.y<.1||o.at.x>i.x+15||Math.abs(o.at.x-i.x)>22)&&o.at.set(i.x-13+Math.random()*(22-t.gust*12),Math.max(3,i.y+1+Math.random()*7),i.z-2-Math.random()*4.5),this.leaves.setMatrixAt(a,this.m.compose(o.at,this.q.setFromEuler(o.turn),this.one))}),this.leaves.instanceMatrix.needsUpdate=!0;const s=t.rain<.1&&t.night<.3&&t.day>.06;this.aloft=Qt(this.aloft,s?1:0,.5,e),this.swifts.forEach((o,a)=>{if(o.group.visible=this.aloft>.03,!o.group.visible)return;o.angle+=o.pace*e;const l=o.wide*(1+Math.sin(this.clock*.21+a*1.7)*.3),c=o.high+Math.sin(this.clock*.37+a*2.1)*4+(1-this.aloft)*60;o.group.position.set(Math.cos(o.angle)*l*1.5,c,-30+Math.sin(o.angle)*l*.75),o.group.rotation.set(0,-o.angle,0),o.group.rotateZ(-.5-Math.sin(this.clock*.5+a)*.2);const u=je(.1,.5,Math.sin(this.clock*.9+a*2.6)),f=We(.12+Math.sin(this.clock*26+a)*.55*u,-.6,.7);o.wings[0].rotation.z=f,o.wings[1].rotation.z=-f})}}const qR=146.83,vt=n=>qR*Math.pow(2,n/12),o_=[12,7,16,4,19,9,24],su=[[-12,-5,4,9],[-17,-5,2,7],[-15,-3,4,12],[-19,-7,0,9]];function YR(n){const{ctx:e,out:t}=n.audio,i=e.createDynamicsCompressor();i.threshold.value=-16,i.knee.value=12,i.ratio.value=5,i.attack.value=.008,i.release.value=.3;const r=e.createGain();r.gain.value=.72,i.connect(r).connect(t);const s=e.createGain();s.gain.value=2.1,s.connect(i);const o=e.createGain();o.gain.value=.62,o.connect(i);const a=e.createBuffer(2,Math.floor(e.sampleRate*2.8),e.sampleRate);for(let fe=0;fe<2;fe+=1){const F=a.getChannelData(fe);let V=0;for(let oe=0;oe<F.length;oe+=1)V+=(Math.random()*2-1-V)*it(.7,.12,oe/F.length),F[oe]=V*Math.pow(1-oe/F.length,2.8)}const l=e.createConvolver();l.buffer=a;const c=e.createGain();c.gain.value=.5,l.connect(c).connect(i);const u=e.createBuffer(1,e.sampleRate*3,e.sampleRate),f=u.getChannelData(0);for(let fe=0;fe<f.length;fe+=1)f[fe]=Math.random()*2-1;const h=(fe,F,V)=>{const oe=e.createBufferSource();oe.buffer=u,oe.loop=!0;const le=e.createBiquadFilter();le.type=fe,le.frequency.value=F,le.Q.value=V;const ue=e.createGain();return ue.gain.value=0,oe.connect(le).connect(ue).connect(o),oe.start(0,Math.random()*2),{gain:ue,filter:le}},p=h("lowpass",420,.3),m=h("bandpass",2600,.5),_=h("highpass",3200,.3),g=h("bandpass",720,.4),d=h("bandpass",1500,1.4),v=e.createBiquadFilter();v.type="lowpass",v.frequency.value=500;const x=e.createGain();x.gain.value=0,v.connect(x),x.connect(o);const M=e.createGain();M.gain.value=.6,x.connect(M).connect(l);const E=[];su[0].forEach((fe,F)=>{for(const V of[-4,5]){const oe=e.createOscillator();oe.type=F===0?"triangle":"sine",oe.frequency.value=vt(fe),oe.detune.value=V,oe.connect(v),oe.start(),E.push(oe)}});const w=e.createBiquadFilter();w.type="bandpass",w.frequency.value=620,w.Q.value=.9;const y=e.createGain();y.gain.value=0;const S=e.createStereoPanner();w.connect(y).connect(S).connect(o);const C=[196,199.5].map(fe=>{const F=e.createOscillator();return F.type="sawtooth",F.frequency.value=fe,F.connect(w),F.start(),F}),R=e.createOscillator();R.type="triangle";const I=e.createGain();I.gain.value=0,R.connect(I),I.connect(s),I.connect(l),R.start();const D=(fe,F,V,oe,le,ue,Le,rt=.006,ze=0)=>{const Qe=e.createOscillator(),Ge=e.createGain(),ce=e.createStereoPanner();ce.pan.value=We(ze,-1,1),Qe.type=fe,Qe.frequency.setValueAtTime(F,oe),V!==F&&Qe.frequency.exponentialRampToValueAtTime(V,oe+le*.6),Ge.gain.setValueAtTime(1e-4,oe),Ge.gain.exponentialRampToValueAtTime(Math.max(2e-4,ue),oe+rt),Ge.gain.exponentialRampToValueAtTime(1e-4,oe+le),Qe.connect(Ge).connect(ce),ce.connect(s);const me=e.createGain();me.gain.value=Le*1.5,ce.connect(me).connect(l),Qe.start(oe),Qe.stop(oe+le+.05)},H=(fe,F,V,oe,le,ue,Le,rt,ze,Qe=0)=>{const Ge=e.createBufferSource();Ge.buffer=u,Ge.loop=!0;const ce=e.createBiquadFilter();ce.type=fe,ce.Q.value=oe,ce.frequency.setValueAtTime(F,le),ce.frequency.exponentialRampToValueAtTime(V,le+Le*.65);const me=e.createGain();me.gain.setValueAtTime(1e-4,le),me.gain.exponentialRampToValueAtTime(rt,le+ue),me.gain.exponentialRampToValueAtTime(1e-4,le+Le);const _e=e.createStereoPanner();_e.pan.value=Qe,Ge.connect(ce).connect(me).connect(_e),_e.connect(s);const ge=e.createGain();ge.gain.value=ze,_e.connect(ge).connect(l),Ge.start(le,Math.random()*2),Ge.stop(le+Le+.05)};let N=0,Y=0,re=0,W=2,q=0,G=0,Z=0,j=3;const xe=(fe,F)=>{const V=2100+Math.random()*2100,oe=2+Math.floor(Math.random()*6),le=Math.random()*1.6-.8,ue=Math.random()<.5?.78:1.24,Le=.09+Math.random()*.13;for(let rt=0;rt<oe;rt+=1){const ze=V*(1+rt%2*.16+(Math.random()-.5)*.06);D("sine",ze,ze*ue,fe+rt*Le,Le*.85,.018*F,1.1,.012,le)}};return{update(fe,F){N+=fe;const V=e.currentTime,oe=.5+.3*Math.sin(N*.23)+.2*Math.sin(N*.61);for(p.gain.gain.setTargetAtTime(.06+oe*.06+F.gust*.17,V,.7),m.gain.gain.setTargetAtTime(.004+oe*oe*.014+F.gust*.055,V,.7),_.gain.gain.setTargetAtTime(F.rain*.05,V,.4),g.gain.gain.setTargetAtTime(F.rain*.1,V,.4),d.gain.gain.setTargetAtTime(F.spreading*(.012+.01*Math.sin(N*9)),V,.1),d.filter.frequency.setTargetAtTime(1200+Math.sin(N*5)*500,V,.1),x.gain.setTargetAtTime(.02+F.fullness*.022,V,2),v.frequency.setTargetAtTime(340+F.fullness*800-F.night*200,V,2),V>=Y&&(Y=V+11,re=(re+1)%su.length,E.forEach((le,ue)=>le.frequency.setTargetAtTime(vt(su[re][Math.floor(ue/2)]),V,1.8))),G<V-1&&(G=V);G<V+.2;){if(Math.random()<.08+F.fullness*.3){const le=su[re][1+Math.floor(Math.random()*3)]+12;D("sine",vt(le),vt(le),G,2.6,.022,.9,.02,Math.random()-.5)}G+=.72}for(Z<V-1&&(Z=V);Z<V+.15;){if(F.rain>.05&&Math.random()<F.rain*.8){const le=Math.random(),ue=500+Math.random()*1700;D("sine",ue,ue*(1.15+Math.random()*.3),Z,.05+Math.random()*.05,.004+le*le*.018,.35,.002,Math.random()*1.8-.9)}Z+=.03+Math.random()*.05}if(y.gain.setTargetAtTime(F.bee*F.bee*.05,V,.25),S.pan.setTargetAtTime(We(F.beeSide,-1,1),V,.2),C.forEach((le,ue)=>le.frequency.setTargetAtTime((ue===0?196:199.5)*(1+Math.sin(N*2.3)*.035+Math.sin(N*7.1)*.015),V,.08)),F.night>.35?(j-=fe,j<=0&&(j=11+Math.random()*6,this.play("owl"))):j=2,W-=fe,W<=0){const le=F.day<.12?1:F.day<.3?.6:F.day>.8?.7:.35,ue=(1-F.rain)*(1-F.night);ue>.4&&xe(V+.02,ue*(.6+Math.random()*.6)),W=(.8+Math.random()*3.4)/le}for(q<V-1&&(q=V);q<V+.2;){const le=F.night*(1-F.rain);if(le>.05)for(let ue=0;ue<3;ue+=1)D("sine",4150,4150,q+ue*.045,.035,.012*le,.15,.008,Math.sin(q)*.7);q+=.62}},drip(fe,F,V,oe){if(F<.02)return;const le=e.currentTime+.003,ue=vt(o_[fe%o_.length]+12),Le=F*F;D("sine",ue*.8,ue*1.18,le,.12,.07*Le,.5,.003,V),oe&&D("triangle",ue,ue,le+.02,1.5,.045*Le,1,.004,V)},robin(fe,F){if(fe<.02)return;let V=e.currentTime+.02;const oe=7+Math.floor(Math.random()*7);for(let le=0;le<oe;le+=1){const ue=le>oe*.55,Le=(ue?2500:3600)+Math.random()*1500,rt=ue?.13+Math.random()*.14:.045+Math.random()*.05;D("sine",Le,Le*(ue?.72:.9+Math.random()*.4),V,rt,.03*fe,.9,.01,F),V+=rt*.95}},hum(fe){const F=e.currentTime;I.gain.setTargetAtTime(fe>0?.035:0,F,.08),R.frequency.setTargetAtTime(vt(4)*(1+fe*.5),F,.08)},play(fe){const F=e.currentTime+.005;if(fe==="wake")[0,7,12,16,19].forEach((V,oe)=>D("triangle",vt(V+12),vt(V+12),F+oe*.13,2.4,.05,1,.01));else if(fe==="bloom"){const V=[16,19,21,24,28][Math.floor(Math.random()*5)];D("sine",vt(V+12),vt(V+12),F,.9,.026,1,.006,Math.random()-.5)}else if(fe==="bud")D("sine",vt(9),vt(12),F,.16,.03,.4,.01,Math.random()-.5);else if(fe==="shelter")[-12,0,4,7,12].forEach((V,oe)=>D("sine",vt(V),vt(V),F+oe*.05,3.4,.07,1,.25));else if(fe==="find")[12,16,21,24].forEach((V,oe)=>D("triangle",vt(V+12),vt(V+12),F+oe*.09,1.7,.038,1));else if(fe==="rain")[21,19,16,12].forEach((V,oe)=>D("sine",vt(V),vt(V),F+oe*.28,2.6,.045,1,.03));else if(fe==="dew"){const V=[24,28,31,33,36][Math.floor(Math.random()*5)];D("sine",vt(V)*.94,vt(V),F,.5,.032,.9,.004,Math.random()*.6-.3)}else if(fe==="gather")[16,21,28].forEach((V,oe)=>D("sine",vt(V+12),vt(V+12),F+oe*.07,1.1,.034,1,.01));else if(fe==="plant")D("sine",vt(-5),vt(-12),F,.35,.12,.4,.008),[0,4,9,16].forEach((V,oe)=>D("triangle",vt(V+12),vt(V+12),F+.12+oe*.1,1.5,.034,1,.012));else if(fe==="grown")[9,16,21,28].forEach((V,oe)=>D("sine",vt(V+12),vt(V+12),F+oe*.16,2,.032,1,.02));else if(fe==="puff")H("bandpass",500,2600,.8,F,.05,.8,.13,1),[12,19,24].forEach((V,oe)=>D("sine",vt(V),vt(V+2),F+oe*.06,1.2,.035,1,.03));else if(fe==="land"){const V=[12,16,19,21,24][Math.floor(Math.random()*5)];D("triangle",vt(V+12),vt(V+12),F,.9,.022,1,.006,Math.random()-.5)}else if(fe==="aim")[[0,12,16],[4,16,21],[7,19,24],[12,24,28]].forEach((V,oe)=>V.forEach(le=>D("triangle",vt(le),vt(le),F+oe*.19,2.8,.026,1,.015)));else if(fe==="bell")[0,1,2].forEach(V=>[[.5,1],[1,.8],[1.19,.5],[1.5,.35],[2,.45],[2.67,.2]].forEach(([oe,le])=>D("sine",293.66*oe,293.66*oe,F+V*2.3,5.2/(.6+oe*.5),.014*le,1.3,.012,-.55)));else if(fe==="thunder"){const V=Math.random()*1.2-.6;H("lowpass",340,90,.5,F,.7,3.6,.24,.8,V),H("lowpass",420,110,.5,F+1.5,.4,3.2,.15,.8,V*.5),H("lowpass",260,80,.5,F+3,1.1,4.6,.2,.8,V)}else if(fe==="owl"){const V=Math.random()<.5?-.7:.7;for(const[oe,le,ue]of[[0,.32,392],[.62,.13,380],[.84,.13,384],[1.06,.62,392]])D("sine",ue*.96,ue,F+oe,le,.03,1.3,.05,V)}else fe==="no"?D("sine",vt(4),vt(0),F,.2,.035,.3,.01):[12,9,4,0,-12].forEach((V,oe)=>D("triangle",vt(V),vt(V),F+oe*.5,4.5,.06,1,.05))}}}class $R{constructor(e,t,i){this.particles=i,this.beads=[],this.m=new St,this.q=new Hn,this.s=new A;const r=ci(808),s=new xs({color:9416882,roughness:.1,clearcoat:1,clearcoatRoughness:.12,envMapIntensity:2.6,emissive:8956080,emissiveIntensity:.18,bumpMap:An(e,33),bumpScale:.02});s.transparent=!0,s.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <opaque_fragment>",`float rim = 1.0 - abs(dot(normal, normalize(vViewPosition)));
outgoingLight += vec3(0.55, 0.66, 0.66) * smoothstep(0.25, 0.95, -normal.y) * 0.35 * rim;
diffuseColor.a = mix(0.34, 0.96, rim * rim);
#include <opaque_fragment>`)},this.mesh=new lo(new rn(1,16,10).scale(1,1,.8),s,Du.beads),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1;for(let o=0;o<Du.beads;o+=1){const a=o<10,l=a?Wo.u+1.9+r()*3.2:(r()*2-1)*(si-1),c=a?Wo.v-1.4+r()*3:1+r()*8,u=.04+r()*.045;this.beads.push({u:l,v:c,at:It(l,c,Fr(l,c)+u*.5,new A),size:u,full:0,want:0})}t.add(this.mesh)}settle(){for(const e of this.beads)e.want=1}drink(e,t){let i=0;for(const r of this.beads)r.want===0||r.full<.5||Math.hypot(r.u-e,r.v-t)>Du.reach||(r.want=0,r.full=0,i+=1,this.particles.burst(r.at.x,r.at.y,r.at.z,7,.9,.6,.06,.7,.95,1.1,-1));return i}update(e,t){this.beads.forEach((i,r)=>{i.want>0&&Math.random()<e*t&&(i.want=0),i.full=Qt(i.full,i.want,1.6,e);const s=Math.max(1e-4,i.full*i.size);this.mesh.setMatrixAt(r,this.m.compose(i.at,this.q,this.s.set(s,s,s))),i.full>.8&&Math.random()<e*.12&&this.particles.emit({x:i.at.x,y:i.at.y+.03,z:i.at.z+.08,vx:0,vy:0,vz:0,life:.5,size:.13,r:1,g:1.15,b:1.25})}),this.mesh.instanceMatrix.needsUpdate=!0}}function KR(n,e){const t=n.clone();return t.onBeforeCompile=i=>{i.uniforms.uRipple=e,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vPool;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPool = position.xz / vec2(0.504, 0.357);`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vPool;
uniform vec3 uRipple;`).replace("#include <color_fragment>",`#include <color_fragment>
float rim = length(vPool);
diffuseColor.rgb = mix(vec3(0.012, 0.034, 0.03), vec3(0.1, 0.15, 0.11), smoothstep(0.55, 1.0, rim));
diffuseColor.a = mix(0.94, 0.45, smoothstep(0.7, 1.0, rim));`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
float front = uRipple.x * 1.25;
float waves = sin((rim - front) * 30.0) * exp(-abs(rim - front) * 5.0) * (1.0 - uRipple.x) * step(rim, front + 0.25);
float stir = sin(vPool.x * 9.0 + uRipple.z * 1.7) * sin(vPool.y * 11.0 - uRipple.z * 1.3) * 0.12;
float patter = sin(vPool.x * 31.0 + uRipple.z * 13.0) * sin(vPool.y * 29.0 - uRipple.z * 11.0) * uRipple.y * 0.45;
float lift = (waves * 0.8 + stir + patter) * 0.02;
normal = perturbNormalArb(-vViewPosition, normal, vec2(dFdx(lift), dFdy(lift)), faceDirection);`)},t}const ZR=13;class JR{constructor(e,t,i,r,s){this.growth=i,this.particles=r,this.onLand=s,this.list=[],this.awake=0;const o=An(e,61),a=new at({color:6047284,metalness:.65,roughness:.62,bumpMap:o,bumpScale:2}),l=new at({map:N1(e,62),bumpMap:o,bumpScale:1.5,roughness:.9}),c=new at({color:12169626,roughness:.5,bumpMap:o,bumpScale:1.5}),u=new xs({color:6258566,roughness:.2,clearcoat:1,clearcoatRoughness:.2,transparent:!0,opacity:.8,envMapIntensity:2.2,bumpMap:o,bumpScale:.15}),f=new xs({color:16777215,roughness:.12,clearcoat:1,clearcoatRoughness:.05,transparent:!0,envMapIntensity:2.2,bumpMap:o,bumpScale:.08}),h=new A,p=new A,m=new A(0,1,0);for(const _ of lr){Rn(_.u,h),Ys(_.u,p);const g=It(_.u,_.v,.46,new A);g.y+=.07;const d=It(_.u,_.from,Fr(_.u,_.from),new A),v=new A(g.x,_.from,g.z),x=new Dt;if(_.kind==="spout"){const C=d.clone().addScaledVector(p,-.4),R=new mh(C,C.clone().lerp(v,.8).setY(_.from+.16),v);x.add(new Pe(new Kl(R,14,.13,12),a));const I=new Pe(new os(.13,.03,8,20),a);I.position.copy(v),I.quaternion.setFromUnitVectors(new A(0,0,1),R.getTangent(1)),x.add(I)}else if(_.kind==="root")for(let C=0;C<4;C+=1){const R=C-1.5,I=d.clone().addScaledVector(h,R*.34).addScaledVector(p,-.3).add(new A(0,.35+Math.abs(R)*.2,0)),D=C===1?v.clone():v.clone().addScaledVector(h,R*.4).addScaledVector(p,-.12).add(new A(0,-.25-C*.12,0)),H=I.clone().lerp(D,.45).addScaledVector(p,.35).add(new A(0,.25,0));x.add(new Pe(D1(new Kl(new mh(I,H,D),18,.065-C*.007,8),2,1),l))}else for(let C=0;C<4;C+=1){const R=new Pe(new Bh(.13-C*.02,.42-C*.07,9).rotateX(Math.PI).translate(0,-.12,0),c);R.position.copy(v).addScaledVector(h,(C%2?1:-1)*Math.ceil(C/2)*.17).addScaledVector(p,C===0?0:-.12),R.position.y+=.26,x.add(R)}x.traverse(C=>{C.castShadow=!0,C.receiveShadow=!0}),t.add(x);const M={value:new A(1,0,Math.random()*9)},E=new Pe(new rn(.42,32,12).scale(1.2,.14,.85),KR(f,M));E.position.copy(g),Qi(E.quaternion,m,p),E.receiveShadow=!0,t.add(E);const w=new Pe(new rn(.05,10,8).scale(1,1.5,1),u);w.position.copy(v),w.castShadow=!0,t.add(w);const y=new at({color:15135472,transparent:!0,opacity:0,roughness:.2,depthWrite:!1,bumpMap:o,bumpScale:.1}),S=new Pe(ta(new os(.2,.012,6,28).rotateX(Math.PI/2),16777215),y);S.position.copy(g).setY(g.y+.055),t.add(S),this.list.push({place:_,mouth:v,pool:g,water:E,ring:S,ringMaterial:y,drop:w,fall:-1,timer:Math.random()*2,ringAge:1,ripple:M,drunk:0,awake:!1,bloomed:0})}}reset(){this.awake=0;for(const e of this.list)e.awake=!1,e.drunk=0,e.bloomed=0,e.water.scale.setScalar(.6)}near(e,t){for(let i=0;i<this.list.length;i+=1){const r=this.list[i].place;if(Math.hypot(r.u-e,(r.v-.1-t)*.85)<1.35)return i}return-1}wake(e){const t=this.list[e];t.awake||(t.awake=!0,this.awake+=1)}update(e,t){this.list.forEach((i,r)=>{i.awake||(i.drunk=Math.max(0,i.drunk-e*.12)),i.awake&&i.bloomed<1&&(i.bloomed=Math.min(1,i.bloomed+e/26),this.growth.spread(i.place.u,i.place.v-.2,1.1+je(0,1,i.bloomed)*1.7));const s=Qt(i.water.scale.x,i.awake?1.15:.7,1.2,e);if(i.water.scale.setScalar(s),i.fall<0){i.timer-=e;const o=(i.awake?1.15:2.6)/(1+t*.8),a=Math.max(.05,1-Math.max(0,i.timer)/o);i.drop.position.copy(i.mouth).setY(i.mouth.y-.04-a*.05),i.drop.scale.setScalar(a),i.timer<=0&&(i.fall=0,i.timer=o*(.92+r%3*.08))}else{i.fall+=e;const o=i.mouth.y-.09-.5*ZR*i.fall*i.fall;if(i.drop.scale.set(.85,1.25,.85),i.drop.position.y=o,o<=i.pool.y+.05){i.fall=-1,i.ringAge=0,this.onLand(r,i.pool,i.awake);for(let a=0;a<(i.awake?7:3);a+=1){const l=Math.random()*Math.PI*2;this.particles.emit({x:i.pool.x,y:i.pool.y+.08,z:i.pool.z,vx:Math.cos(l)*.8,vy:1.5+Math.random(),vz:Math.sin(l)*.8,life:.42,size:.035,r:.7,g:.85,b:.9,lift:-9})}}}i.ripple.value.set(i.ringAge,t,i.ripple.value.z+e),i.ringAge<1&&(i.ringAge=Math.min(1,i.ringAge+e*1.5),i.ring.scale.set(.3+i.ringAge*1.5,1,.3+i.ringAge*1.2),i.ringMaterial.opacity=(1-i.ringAge)*.6)})}}class QR{constructor(e,t,i){this.particles=i,this.list=[],this.found=0,this.clock=0;const r=An(e,71),s=(l,c)=>new at({color:l,metalness:.85,roughness:c,bumpMap:r,bumpScale:1.2,envMapIntensity:1.6}),o=l=>{if(l==="penny"){const h=s(11036730,.45);return[new Pe(new Yn(.24,.24,.035,36),h),new Pe(new os(.225,.022,8,36).rotateX(Math.PI/2).translate(0,.016,0),h),new Pe(new rn(.1,14,8).scale(1,.25,1.25).translate(0,.02,0),h)]}if(l==="marble"){const h=new xs({color:9425112,roughness:.18,clearcoat:1,clearcoatRoughness:.18,transparent:!0,opacity:.6,envMapIntensity:3,bumpMap:r,bumpScale:.05}),p=new at({color:14708794,roughness:.4,emissive:4199424,bumpMap:r,bumpScale:.3});return[new Pe(new rn(.23,28,20).translate(0,.18,0),h),new Pe(new g0(.075,.03,60,8,2,3).translate(0,.18,0),p)]}if(l==="key"){const h=s(9075288,.5),p=[new Pe(new os(.12,.03,10,24).rotateX(Math.PI/2).translate(-.26,.04,0),h),new Pe(new Yn(.03,.03,.5,10).rotateZ(Math.PI/2).translate(.1,.04,0),h)];for(const m of[.22,.32])p.push(new Pe(new pi(.05,.035,.13).translate(m,.04,.08),h));return p}if(l==="acorn"){const h=new at({color:10119728,roughness:.4,bumpMap:r,bumpScale:.6}),p=new at({color:6244912,roughness:.95,bumpMap:r,bumpScale:5});return[new Pe(new rn(.17,20,14).scale(1,1.3,1).rotateZ(1.1).translate(.05,.16,0),h),new Pe(new rn(.195,20,10,0,Math.PI*2,0,1.45).rotateZ(1.1).translate(.02,.17,0),p),new Pe(new Yn(.02,.025,.12,6).rotateZ(1.1).translate(-.2,.27,0),p)]}if(l==="thimble"){const h=s(13223611,.3),p=new at({color:4216924,roughness:.25,bumpMap:r,bumpScale:.05});return[new Pe(new Yn(.17,.21,.36,24,1,!0).translate(0,.18,0),h),new Pe(new os(.17,.02,8,24).rotateX(Math.PI/2).translate(0,.36,0),h),new Pe(new Yn(.165,.165,.01,24).translate(0,.29,0),p)]}const c=new at({color:6069444,roughness:.35,bumpMap:r,bumpScale:.4}),u=new at({color:1714740,roughness:.9,bumpMap:r,bumpScale:.4}),f=[new Pe(new Yn(.22,.2,.05,32),c),new Pe(new os(.2,.028,10,32).rotateX(Math.PI/2).translate(0,.025,0),c)];for(const[h,p]of[[1,1],[-1,1],[1,-1],[-1,-1]])f.push(new Pe(new Yn(.025,.025,.012,10).translate(h*.055,.026,p*.055),u));return f},a=new A;for(const l of ER){const c=new Dt;for(const h of o(l.kind))h.castShadow=!0,h.receiveShadow=!0,c.add(h);const u=It(l.u,l.v,ro(l.u,l.v)+.04,new A),f=Or(l.u,l.v,.5,new A);f.y+=.35,f.normalize(),Qi(c.quaternion,f,Rn(l.u,a)),c.position.copy(u),c.scale.setScalar(1.25),t.add(c),this.list.push({place:l,group:c,lift:0,found:!1,base:u,normal:f})}}reset(){this.found=0;for(const e of this.list)e.found=!1,e.lift=0}look(e,t){for(const i of this.list)if(!(i.found||Math.hypot(i.place.u-e,i.place.v-t)>1.05))return i.found=!0,this.found+=1,this.particles.burst(i.base.x,i.base.y+.2,i.base.z,26,1.2,1.4,.05,1,.85,.4,.4),i;return null}update(e){this.clock+=e;for(const t of this.list)t.lift=Qt(t.lift,t.found?1:0,1.6,e),t.group.position.copy(t.base).addScaledVector(t.normal,t.lift*.24+Math.sin(this.clock*1.2+t.place.u)*.012*t.lift),!t.found&&Math.random()<e*.55&&this.particles.emit({x:t.base.x+t.normal.x*.2,y:t.base.y+.2,z:t.base.z+t.normal.z*.3,vx:0,vy:.1,vz:0,life:.9,size:.16,r:1.1,g:.95,b:.6})}}const a_=5,$a=.34;function jR(){const n=[],e=[],t=[],i=[],r=[],s=(f,h,p,m,_,g,d,v)=>{n.push(f,h,p),e.push(m,_,g),t.push(d[0],d[1],d[2]),i.push(f*3,p*3+h),r.push(v)},o=[.12,.24,.05],a=[.68,.66,.61],l=[.76,.75,.71],c=[1,.62,.08];for(const[f,h]of[[1,0],[0,1]]){const m=[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]];for(const[_,g]of m)s(f*.011*_,g*$a,h*.011*_,h,.4,f,o,0)}for(let f=0;f<a_;f+=1){const h=f/a_*Math.PI*2,p=(m,_,g,d)=>s(Math.cos(h+_)*m,$a+g,Math.sin(h+_)*m,Math.cos(h)*.2,1,Math.sin(h)*.2,d,1);p(.01,0,0,a),p(.105,.42,.018,a),p(.105,-.42,.018,a),p(.105,-.42,.018,a),p(.105,.42,.018,a),p(.15,0,.004,l)}for(let f=0;f<6;f+=1){const h=f/6*Math.PI*2,p=(f+1)/6*Math.PI*2;s(0,$a+.05,0,0,1,0,c,0),s(Math.cos(p)*.034,$a+.012,Math.sin(p)*.034,Math.cos(p),.5,Math.sin(p),c,0),s(Math.cos(h)*.034,$a+.012,Math.sin(h)*.034,Math.cos(h),.5,Math.sin(h),c,0)}const u=new Ct;return u.setAttribute("position",new et(n,3)),u.setAttribute("normal",new et(e,3)),u.setAttribute("color",new et(t,3)),u.setAttribute("uv",new et(i,2)),u.setAttribute("aFold",new et(r,1)),u}const jf=[new be(1,1,1),new be(1,.6,.74),new be(.66,.74,1)];class eC{constructor(e,t,i,r){this.growth=i,this.open=new Float32Array(rr.most),this.goal=new Float32Array(rr.most),this.places=[],this.m=new St,this.q=new Hn,this.at=new A,this.n=new A,this.f=new A,this.s=new A,this.opened=0,this.buds=0;const s=jR();this.shown=new ma(new Float32Array(rr.most),1),this.shown.setUsage(Lu),s.setAttribute("aOpen",this.shown);const o=new at({vertexColors:!0,roughness:.6,side:Bt,bumpMap:An(e,15),bumpScale:.2,emissive:16777215,emissiveIntensity:.02});o.onBeforeCompile=a=>{a.uniforms.uTime=r.uTime,a.uniforms.uHeart=r.uHeart,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute float aFold;
attribute float aOpen;
uniform float uTime;
uniform vec4 uHeart;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float grown = smoothstep(0.0, 0.35, aOpen);
float opened = smoothstep(0.4, 1.0, aOpen);
float reach = length(transformed.xz) * aFold;
transformed.xz *= mix(1.0, mix(0.22, 1.0, opened), aFold);
transformed.y += (1.0 - opened) * reach * 0.95;
// They bow down where the player is, so the cushion is never lost among them.
transformed *= grown * mix(0.25, 1.0, smoothstep(0.55, 1.05, distance(instanceMatrix[3].xyz, uHeart.xyz)));
transformed.xz += vec2(sin(uTime * 1.6 + instanceMatrix[3].x * 3.0), cos(uTime * 1.3 + instanceMatrix[3].y * 3.0)) * 0.06 * transformed.y;`)},this.mesh=new lo(s,o,rr.most),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!1,this.mesh.receiveShadow=!0,this.mesh.setColorAt(0,jf[0]),t.add(this.mesh)}clear(){this.places=[],this.open.fill(0),this.goal.fill(0),this.mesh.count=0,this.opened=0,this.buds=0}plant(e,t,i,r,s){const o=this.places.length;if(o>=rr.most)return null;for(let a=0;a<9;a+=1){const l=Math.random()*Math.PI*2,c=.45+Math.sqrt(Math.random())*(i-.45),u=e+Math.cos(l)*c,f=t+Math.sin(l)*c;if(this.growth.at(u,f)<.6||lr.some(p=>Math.abs(p.u-u)<.6&&Math.abs(p.v-f)<.3)||this.places.some(p=>Math.abs(p.u-u)<rr.gap&&Math.abs(p.v-f)<rr.gap))continue;this.places.push({u,v:f}),It(u,f,Fr(u,f),this.at),Or(u,f,.5,this.n),this.n.y+=.45,Qi(this.q,this.n.normalize(),Rn(u,this.f));const h=.9+Math.random()*.55;return this.mesh.setMatrixAt(o,this.m.compose(this.at,this.q,this.s.set(h,h,h))),this.mesh.setColorAt(o,jf[s%jf.length]),this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),this.mesh.count=o+1,this.open[o]=0,this.goal[o]=r?1:.36,r?this.opened+=1:this.buds+=1,this.at}return null}water(e){if(this.buds===0)return 0;let t=0;for(let i=0;i<this.places.length;i+=1)this.goal[i]<1&&Math.random()<e*.6&&(this.goal[i]=1,t+=1);return this.buds-=t,this.opened+=t,t}update(e,t){for(let i=0;i<this.places.length;i+=1)this.open[i]+=(this.goal[i]-this.open[i])*Math.min(1,e*1.9),this.shown.setX(i,Math.min(this.open[i],1-t*.62));this.shown.needsUpdate=!0}visit(e){if(this.places.length===0)return null;const t=Math.floor(Math.random()*this.places.length);if(this.open[t]<.8)return null;const i=this.places[t];return It(i.u,i.v,Fr(i.u,i.v)+.42,e),i}}const ol=new sn(128,5,3,501),bo=(n,e)=>{const t=Math.max(0,Math.hypot(n,e-10)-26);return(ol.at(n*.012,e*.012)-.5)*Math.min(5,t*.12)-.05};class ed{constructor(e,t,i=18){this.shape=e,this.material=t,this.square=i,this.places=new Map,this.meshes=[]}put(e,t){const i=`${Math.floor(e.elements[12]/this.square)},${Math.floor(e.elements[14]/this.square)}`,r=this.places.get(i)??[];r.push({matrix:e.clone(),colour:t.clone()}),this.places.set(i,r)}build(e){for(const t of this.places.values()){const i=new lo(this.shape,this.material,t.length);t.forEach((r,s)=>{i.setMatrixAt(s,r.matrix),i.setColorAt(s,r.colour)}),i.receiveShadow=!0,i.computeBoundingSphere(),e.add(i),this.meshes.push(i)}this.places.clear()}thin(e){for(const t of this.meshes)t.count=Math.ceil(t.instanceMatrix.count*Math.min(1,e))}}function tC(n,e){const t=ci(90),i=An(n,91,32),r=N1(n,92),s=OR(n,93);s.repeat.set(3,2);const o=DR(n,94),a=new A,l={value:0},c={value:1},u=new bs(260,260,90,90).rotateX(-Math.PI/2),f=u.attributes.position;for(let k=0;k<f.count;k+=1)f.setY(k,bo(f.getX(k),f.getZ(k)));u.computeVertexNormals();const h=new Float32Array(f.count*3);for(let k=0;k<f.count;k+=1){const B=ol.at(f.getX(k)*.011+.2,f.getZ(k)*.011),X=ol.at(f.getX(k)*.037,f.getZ(k)*.037+.4),se=.62+B*.45+X*.35;h.set([se*(.86+X*.42),se,se*(.95-X*.25)],k*3)}u.setAttribute("color",new nn(h,3));const p=kR(n);p.repeat.set(26,26);const m=new Pe(u,new at({vertexColors:!0,map:p,bumpMap:p,bumpScale:2,roughness:1}));m.receiveShadow=!0,e.add(m);const _=new at({color:9414768,map:s,bumpMap:i,bumpScale:2,roughness:1});for(let k=0;k<13;k+=1){const B=k/13*Math.PI*2+.2,X=120+t()*45,se=new Pe(Xo(1,5,.35,k),_);se.scale.set(42+t()*30,12+t()*15,34+t()*20),se.position.set(Math.cos(B)*X,-3,Math.sin(B)*X),se.rotation.y=t()*6,e.add(se)}const g=new Jn,d=new be,v=new A;for(let k=0;k<8;k+=1){const B=t()*Math.PI*2;d.setRGB(.2+t()*.12,.34+t()*.14,.08+t()*.04),a.set(Math.cos(B)*.14*t(),0,Math.sin(B)*.14*t());const X=new A(Math.cos(B)*.3,1,Math.sin(B)*.3).normalize();v.set(-Math.cos(B),.3,-Math.sin(B)).normalize(),Yi(g,a.clone(),X,v.clone(),.6+t()*.5,.024,-.35,d,2)}const x=new at({vertexColors:!0,roughness:.85,side:Bt,bumpMap:i,bumpScale:.3});x.onBeforeCompile=k=>{k.uniforms.uTime=l,k.uniforms.uBlow=c,k.vertexShader=k.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;
uniform float uBlow;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vec3 rooted = instanceMatrix[3].xyz;
float gust = sin(uTime * 1.3 + rooted.x * 0.4 + rooted.z * 0.23) + 0.5 * sin(uTime * 2.7 + rooted.x);
transformed.xz += vec2(0.13, 0.05) * gust * uBlow * transformed.y * transformed.y;`)};const M=5400,E=new ed(g.build(),x,12),w=new St,y=new Hn,S=new A,C=new A(0,1,0),R=new be,I=new A;for(let k=0;k<M;k+=1){if(k%10<3){const X=(t()*2-1)*23;It(X,0,.2+t()*t()*3.5,a)}else if(k%10>7)a.set((t()-.5)*62,0,0),a.z=mi-Math.sqrt(Math.max(0,(mi+4)**2-a.x*a.x))-t()*t()*26;else{const X=Math.sqrt(t())*34,se=t()*Math.PI*2;a.set(Math.cos(se)*X,0,mi*.45+Math.sin(se)*X);const L=Math.hypot(a.x,a.z-mi)-mi;L>-3&&L<5&&(a.z+=9)}a.y=bo(a.x,a.z)-.02;const B=(.55+t()*.75)*(Math.hypot(a.x,a.z-mi)>mi+4?1.9:1);w.compose(a,y.setFromAxisAngle(C,t()*6.3),S.set(B,B*(.7+t()*.6),B)),E.put(w,R.setRGB(.8+t()*.45,.85+t()*.3,.7+t()*.4))}E.build(e);const D=na([ta(new Yn(.012,.012,.7,3,1,!0).translate(0,.35,0),5929524),ta(new rn(.05,6,3).scale(1,.6,1).translate(0,.72,0),15774760),...[0,1,2,3,4,5,6].map(k=>ta(new rc(.05,5).scale(.8,1.6,1).translate(0,.1,0).rotateX(-1.4).rotateY(k/7*Math.PI*2).translate(0,.71,0),16052454))]),H=new at({vertexColors:!0,roughness:.7,side:Bt,bumpMap:i,bumpScale:.2});H.onBeforeCompile=k=>{k.uniforms.uTime=l,k.uniforms.uBlow=c,k.vertexShader=k.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;
uniform float uBlow;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vec3 rooted = instanceMatrix[3].xyz;
transformed *= smoothstep(3.0, 6.5, distance(rooted.xz, cameraPosition.xz));
transformed.xz += vec2(0.12, 0.05) * sin(uTime * 1.5 + rooted.x * 0.6 + rooted.z * 0.3) * uBlow * transformed.y;`)};const N=new ed(D,H);for(let k=0;k<1100;k+=1){const B=k>=260;if(B){const se=k%14,L=t()*Math.PI*2,Q=Math.sqrt(t())*4.5;a.set(-31+se*4.9+Math.cos(L)*Q*1.6,0,-9-se*7%19+Math.sin(L)*Q),se%3===0?R.setRGB(1,.5,.42):se%3===1?R.setRGB(1,1,1):R.setRGB(1,.86,.35)}else It((t()*2-1)*21,0,1.4+t()*12,a),R.setRGB(1,1,1);a.y=bo(a.x,a.z);const X=(.8+t()*.8)*(B?1.9:1);N.put(w.compose(a,y.setFromAxisAngle(C,t()*6.3),S.set(X,X,X)),R)}N.build(e);const Y=new at({map:r,bumpMap:r,bumpScale:9,roughness:.95}),re=new at({map:s,bumpMap:s,bumpScale:5,roughness:.85,color:14674112}),W=(k,B,X)=>{const se=new s1(k.map(([ye,U,ee])=>new A(ye,U,ee))),L=new Kl(se,26,1,14),Q=L.attributes.position,ie=new A;for(let ye=0;ye<Q.count;ye+=1){const U=Math.floor(ye/15)/26;se.getPointAt(Math.min(1,U),ie),a.fromBufferAttribute(Q,ye).sub(ie);const ee=1+Math.sin(ye%15*1.7+U*5)*.09;a.multiplyScalar((B+(X-B)*Math.pow(U,.7))*ee).add(ie),Q.setXYZ(ye,a.x,a.y,a.z)}L.computeVertexNormals();const Re=se.getLength()/6.5;return D1(L,Math.max(1,Math.round(Re)),Math.max(1,Math.round(B*.9)))},q=new Dt;It(-24.3,0,.4,q.position).y=0,q.add(new Pe(W([[0,-.6,0],[-.2,4,-.2],[.3,9,-.4],[-.5,15,-1],[-1.5,22,-2]],2.5,.8),Y)),q.add(new Pe(W([[.2,11,-.4],[2.6,13.6,.4],[6,15.2,.6],[10,15.6,1.4]],.85,.16),Y)),q.add(new Pe(W([[0,13,-.6],[-2,16,2.4],[-3,18.5,5.5]],.7,.18),Y));for(const[k,B]of[[2.6,1.6],[.8,3.4],[-2.4,2.6]])q.add(new Pe(W([[0,1.5,0],[k*.5,.5,B*.5],[k,-.2,B],[k*1.5,-.5,B*1.6]],.9,.2),Y));[[-1,22,-2,6.2],[4,20.5,-3,4.6],[-6,19,1,5],[9.5,16.6,1.2,2.7],[6,17,.4,2.6],[-3,20,6.5,4.2],[12,15.8,1.6,1.7]].forEach(([k,B,X,se],L)=>{const Q=new Pe(Xo(se,5,.75,L+3),re);Q.position.set(k,B,X),Q.scale.y=.72,q.add(Q)}),q.traverse(k=>{k.castShadow=!0,k.receiveShadow=!0});const Z=$s(n,7.5,.75);Z.position.copy(q.position).setY(.04),e.add(q,Z);const j=new Dt,xe=new at({map:o,bumpMap:o,bumpScale:4,roughness:.92}),fe=new at({color:4012600,metalness:.7,roughness:.6,bumpMap:i,bumpScale:2});for(let k=0;k<6;k+=1){const B=new Pe(new pi(3.9+k%2*.14,1.94,4.3+k%2*.14,6,4,6),xe),X=B.geometry.attributes.position;for(let se=0;se<X.count;se+=1)X.setXYZ(se,X.getX(se)+(ol.at(X.getY(se)*.3+k,X.getZ(se)*.3)-.5)*.18,X.getY(se),X.getZ(se)+(ol.at(X.getX(se)*.3,X.getY(se)*.3+k)-.5)*.18);B.geometry.computeVertexNormals(),B.position.y=.95+k*1.96,j.add(B)}const F=new Pe(new pi(4.7,.5,5.1),xe);F.position.y=11.95;const V=new Pe(new rn(1.35,30,22),xe);V.position.y=13.6,j.add(F,V);for(let k=0;k<9;k+=1){const B=new Pe(new Yn(.11,.11,9+Math.sin(k/8*Math.PI)*1.2,8),fe);B.position.set(2.7+k*1.05,5,.6),j.add(B)}for(const k of[1.4,8.6]){const B=new Pe(new pi(9.4,.3,.2),fe);B.position.set(6.7,k,.6),j.add(B)}It(24,0,-1.3,j.position).y=0,Rn(24,a),j.rotation.y=-Math.atan2(a.z,a.x),j.traverse(k=>{k.castShadow=!0,k.receiveShadow=!0});const oe=$s(n,4.6,.7);oe.position.copy(j.position).setY(.04),e.add(j,oe);const le=new Jn;Yi(le,new A,new A(0,-1,.25).normalize(),new A(0,.25,1).normalize(),.34,.15,.3,new be(.17,.33,.1),3);const ue=new lo(le.build(),new at({vertexColors:!0,roughness:.45,side:Bt,bumpMap:i,bumpScale:.4}),620);for(let k=0;k<620;k+=1){const B=Math.floor(t()*13),X=21.8-B*.28-t()*t()*.6,se=2+B*37%11*.55,L=10.6-t()*se;It(X+Math.sin(L*1.4+B)*.18,L,.32+t()*.22,a),Ys(X,I);const Q=.7+t()*.8;w.compose(a,y.setFromAxisAngle(C,Math.atan2(I.x,I.z)+(t()-.5)*1.3),S.set(Q,Q,Q)),ue.setMatrixAt(k,w),ue.setColorAt(k,R.setRGB(.75+t()*.5,.8+t()*.4,.8))}ue.castShadow=!0,ue.receiveShadow=!0,ue.frustumCulled=!1,e.add(ue);const Le=[],rt=[];[[-34,40,1.1],[-12,58,1.3],[14,62,1],[36,44,1.2],[44,16,.9],[-46,14,1.1],[-26,-30,1.1],[-8,-46,1.2],[18,-38,.9],[38,-24,1.2],[58,52,1.4],[-60,50,1.5],[2,80,1.4],[30,78,1.2]].forEach(([k,B,X],se)=>{const L=bo(k,B)-.3;Le.push(new Yn(.5*X,1*X,8*X,9).translate(k,L+4*X,B));for(let Q=0;Q<5;Q+=1){const ie=Q*2.4+se,Re=(3.6-Q*.35)*X;rt.push(Xo(Re,3,.7,se*7+Q).scale(1,.85,1).translate(k+Math.cos(ie)*2.3*X,L+(8.5+Q*1.25)*X,B+Math.sin(ie)*2.3*X))}});for(const[k,B,X,se]of[[-50,34,34,70],[-44,-24,-14,-52],[6,-56,50,-30]])for(let L=0;L<=20;L+=1){const Q=k+(X-k)*L/20+t(),ie=B+(se-B)*L/20+t();rt.push(Xo(1.9+t()*.8,2,.7,L+60).scale(1.35,.85,1).translate(Q,bo(Q,ie)+.8,ie))}const Qe=new Pe(na(Le),Y),Ge=new Pe(na(rt),re);e.add(Qe,Ge);const ce=new Jn;for(let k=0;k<7;k+=1){const B=k*2.4,X=new A(Math.cos(B)*.9,.25+k%3*.35,Math.sin(B)*.9).normalize(),se=new A(-X.x*.6,1,-X.z*.6).normalize();Yi(ce,X.clone().multiplyScalar(.06+k%4*.13),X,se,.36+k%3*.06,.13,.45,new be(.17+k%2*.05,.28+k%3*.03,.08),1)}const me=new at({vertexColors:!0,roughness:.7,side:Bt,bumpMap:i,bumpScale:.3});q.updateMatrixWorld(!0);const _e=[],ge=[],Me=(k,B,X)=>{const se=k.attributes.position,L=k.attributes.normal;for(let Q=0;Q<se.count;Q+=1){if(t()>X)continue;const ie=new A().fromBufferAttribute(se,Q);B&&ie.applyMatrix4(B),_e.push(ie),ge.push(new A().fromBufferAttribute(L,Q))}};q.traverse(k=>{k instanceof Pe&&k.material===re&&Me(k.geometry,k.matrixWorld,.15)});const tt=_e.length;Me(Ge.geometry,null,.07);const Ue=_e.map((k,B)=>({place:k,out:ge[B],tree:B<tt}));for(let k=Ue.length-1;k>0;k-=1){const B=Math.floor(t()*(k+1)),X=Ue[k];Ue[k]=Ue[B],Ue[B]=X}const st=new ed(ce.build(),me,24),ot=new Hn;Ue.forEach(({place:k,out:B,tree:X})=>{y.setFromUnitVectors(C,B).multiply(ot.setFromAxisAngle(C,t()*6.3));const se=X?.8+t()*.7:1.3+t()*.9,L=.5+t()*.65;st.put(w.compose(k,y,S.set(se,se,se)),R.setRGB(L*1.1,L,L*.8))}),st.build(e);const Ke=new Dt,O=new at({map:o,color:16050902,bumpMap:o,bumpScale:1.5,roughness:.95}),mt=UR(n,95);mt.repeat.set(.22,.22);const nt=new at({map:mt,color:15124620,bumpMap:mt,bumpScale:5,roughness:1}),dt=new Pe(new pi(13,6,8),O);dt.position.y=3;const Ce=new u1([new ve(-5.2,0),new ve(5.2,0),new ve(0,5.2)]),ft=new Pe(new d0(Ce,{depth:14.4,bevelEnabled:!0,bevelSize:.3,bevelThickness:.3,bevelSegments:2}).translate(0,0,-7.2).rotateY(Math.PI/2),nt);ft.position.y=5.7;const Oe=new Pe(new pi(1.6,4,1.6),xe);Oe.position.set(4,10,0);const Je=new Pe(new pi(1.7,3.6,.2),new at({map:r,color:8364200,bumpMap:r,bumpScale:2,roughness:.7}));Je.position.set(-1.2,1.8,4.04),Ke.add(dt,ft,Oe,Je);const P=new at({color:3817544,roughness:.2,emissive:16754748,emissiveIntensity:0,bumpMap:i,bumpScale:.1});for(const k of[-4.2,1.4,4.4]){const B=new Pe(new pi(1.5,1.7,.2),P);B.position.set(k,3.2,4.02),Ke.add(B)}Ke.position.set(-4,bo(-4,-34)-.2,-34),Ke.rotation.y=.25,e.add(Ke);const T=new at({color:12085311,roughness:.85,bumpMap:i,bumpScale:2}),J=[[0,0],[.62,0],[.88,1.35],[1.02,1.35],[1.04,1.68],[.9,1.7],[.86,1.4],[.6,.2]].map(([k,B])=>new ve(k,B)),pe=new m0(J,28),he=[[8.6,1.9,1,0],[10.4,1.6,.72,0],[-9.8,2.2,.9,1.45]];for(const[k,B,X,se]of he){const L=new Pe(pe,T);It(k,0,B,L.position).y=se>0?.75:0,L.scale.setScalar(X),L.rotation.set(se,k,0),L.castShadow=!0,L.receiveShadow=!0;const Q=$s(n,(se>0?1.7:1.25)*X,.7);Q.position.copy(L.position).setY(.03),e.add(L,Q)}let we="";return{update(k,B,X,se,L){const Q=se==="high"?1:se==="medium"?.75:.35,ie=`${se} ${L}`;ie!==we&&(we=ie,E.thin(Q*L),N.thin(Q*1.3*L),st.thin((se==="low"?.4:1)*L)),l.value+=k,c.value=X,P.emissiveIntensity=B*3.2}}}const Zt=352,Wn=136,$r=2*qt/Zt,Sr=Ms/Wn,l_=$r*Sr;class nC{constructor(e){this.cover=new Float32Array(Zt*Wn),this.goal=new Float32Array(Zt*Wn),this.damp=new Float32Array(Zt*Wn),this.ragged=new Float32Array(Zt*Wn),this.reachable=new Uint8Array(Zt*Wn),this.seeped=new Uint8Array(Zt*Wn),this.cells=0,this.covered=0,this.bytes=new Uint8Array(Zt*Wn*4);const t=new sn(256,24,3,404),i={height:0,body:0,tone:0,warm:0,hollow:!1};for(let r=0;r<Wn;r+=1)for(let s=0;s<Zt;s+=1){const o=r*Zt+s,a=(s+.5)*$r-qt,l=(r+.5)*Sr;ac(a,l,i),this.damp[o]=1-i.body*.75,this.ragged[o]=t.at(a*.06,l*.06),Math.abs(a)<=si+.5&&l>=M0-.5&&l<=io+.3&&(this.reachable[o]=1,this.cells+=1);let c=0;for(const u of e){const f=Math.abs(a-u.u)+(this.ragged[o]-.5)*.5,h=l>u.v?je(u.from+.5,u.from-.1,l)*.8:je(u.v-3.4,u.v,l);c=Math.max(c,je(l>u.v?.34:.75,.05,f)*h)}this.seeped[o]=Math.round(c*255),this.bytes[o*4+1]=this.seeped[o],this.bytes[o*4+3]=255}this.texture=new l0(this.bytes,Zt,Wn,Xi,ii),this.texture.minFilter=On,this.texture.magFilter=On,this.texture.needsUpdate=!0}clear(){this.cover.fill(0),this.goal.fill(0);for(let e=0;e<this.cover.length;e+=1)this.bytes[e*4]=0,this.bytes[e*4+1]=this.seeped[e];this.texture.needsUpdate=!0,this.covered=0}claim(e,t){const i=this.goal[e];return t<=i?0:(this.goal[e]=t,i<.5&&t>=.5&&this.reachable[e]===1?(this.covered+=1,1):0)}spread(e,t,i,r=1){const s=We(Math.floor((e-i*1.3+qt)/$r),0,Zt-1),o=We(Math.ceil((e+i*1.3+qt)/$r),0,Zt-1),a=We(Math.floor((t-i*1.3)/Sr),0,Wn-1),l=We(Math.ceil((t+i*1.3)/Sr),0,Wn-1);let c=0;for(let u=a;u<=l;u+=1)for(let f=s;f<=o;f+=1){const h=u*Zt+f,p=Math.hypot((f+.5)*$r-qt-e,(u+.5)*Sr-t),m=i*(.65+this.ragged[h]*.7);p<m&&(c+=this.claim(h,r*je(m,m*.55,p)))}return c*l_}dampen(e,t,i){const r=Math.floor((e+qt)/$r),s=Math.floor(t/Sr),o=Math.ceil(i/Sr);for(let a=Math.max(0,s-o);a<=Math.min(Wn-1,s+o);a+=1)for(let l=Math.max(0,r-o);l<=Math.min(Zt-1,r+o);l+=1){const c=(a*Zt+l)*4+1,u=je(i,i*.4,Math.hypot((l-r)*$r,(a-s)*Sr))*235;u>this.bytes[c]&&(this.bytes[c]=u)}this.texture.needsUpdate=!0}seep(e){for(let t=0;t<e;t+=1){const i=1+Math.floor(Math.random()*(Zt-2)),s=(1+Math.floor(Math.random()*(Wn-2)))*Zt+i;if(this.cover[s]<.7||this.reachable[s]===0)continue;const a=Math.floor(Math.random()*4),l=a===0?s+1:a===1?s-1:a===2?s+Zt:s-Zt;this.reachable[l]===1&&this.claim(l,Math.min(1,this.goal[l]+.3*this.damp[l]))}}update(e,t){t>.2&&this.seep(Math.round(e*26e3*t));let i=!1;for(let r=0;r<this.cover.length;r+=1){const s=this.goal[r]-this.cover[r];s<=0||(this.cover[r]+=Math.min(s,e*(.3+this.damp[r]*1.1)),this.bytes[r*4]=this.cover[r]*255,i=!0)}i&&(this.texture.needsUpdate=!0)}at(e,t){const i=We(Math.floor((e+qt)/$r),0,Zt-1),r=We(Math.floor(t/Sr),0,Wn-1);return this.cover[r*Zt+i]}get share(){return this.covered/Math.max(1,this.cells)}get area(){return this.covered*l_}}const td="#f6f3e6",nd="rgba(16, 22, 12, 0.62)",iC="#b9e36a",id="#9fd8e6",ou="#ffcf7a";class rC{constructor(e){this.kit=e,this.p=new A,this.toward=new A,this.ctx=Aa(e.hud.canvas)}clear(){this.ctx.clearRect(0,0,this.kit.hud.canvas.width,this.kit.hud.canvas.height)}draw(e,t,i){const r=this.kit.hud.layout();this.clear();const s=r.free,o=12,a=r.shape==="wide"?132:96,l=r.shape==="wide"?34:26,c=(r.objective?r.objective.right:r.inset.left)+o;let u=r.width-r.inset.right-o;for(const _ of[r.pause,r.counters])_&&_.top+_.bottom<r.height&&(u=Math.min(u,_.left-o));let f=We(r.width/2-a/2,c,Math.max(c,u-a)),h=r.inset.top+o,p=u-c>=a;p&&r.objective&&r.shape!=="wide"&&(f=u-a),p||(f=s.right-a-o,h=s.top+6);const m=p||s.bottom-s.top>l+80?{left:f,top:h,right:f+a,bottom:h+l}:null;m&&this.arc(e,m),this.markers(t,i,s,m,o)}arc(e,t){const i=this.ctx,r=(t.left+t.right)/2,s=(t.right-t.left)/2-9,o=t.bottom-6,a=t.bottom-t.top-15,l=h=>[r-Math.cos(h*Math.PI)*s,o-Math.sin(h*Math.PI)*a];i.save(),i.lineCap="round";const c=(h,p,m,_)=>{i.beginPath();for(let g=0;g<=24;g+=1){const[d,v]=l(h+(p-h)*g/24);g===0?i.moveTo(d,v):i.lineTo(d,v)}i.strokeStyle=m,i.lineWidth=_,i.stroke()};c(0,1,nd,7),c(0,1,"rgba(246, 243, 230, 0.45)",2);for(const[h,p]of ys)c(h/Ci,p/Ci,id,3.5);const[u,f]=l(We(e,0,1));i.beginPath(),i.arc(u,f,7.5,0,Math.PI*2),i.fillStyle=nd,i.fill(),i.beginPath(),i.arc(u,f,5.5,0,Math.PI*2),i.fillStyle=e>.95?"#dfe6ff":ou,i.fill(),i.restore()}markers(e,t,i,r,s){const{width:o,height:a}=this.kit.hud.layout(),l=13,c=i.left+l+s,u=i.right-l-s,f=i.top+l+s,h=i.bottom-l-s;if(u-c<60||h-f<40)return;const p=[];t.getWorldDirection(this.toward);for(const m of e){this.p.copy(m.at).sub(t.position);const _=this.p.dot(this.toward)<0;this.p.copy(m.at).project(t);let g=(this.p.x*.5+.5)*o,d=(.5-this.p.y*.5)*a;_&&(g=o-g,d=a-d);const v=!_&&g>c&&g<u&&d-34>f&&d-34<h;v&&(d-=34);const x=g,M=d;g=We(g,c,u),d=We(d,f,h),r&&g>r.left-l-4&&g<r.right+l+4&&d<r.bottom+l+13&&d>r.top-l-6&&(d=r.bottom+l+13),!p.some(([E,w])=>Math.hypot(E-g,w-d)<l*2+6)&&(p.push([g,d]),this.badge(g,d,l,m,v?null:Math.atan2(M-d,x-g)))}}badge(e,t,i,r,s){const o=this.ctx;if(o.save(),o.globalAlpha=r.strong?1:.72,o.translate(e,t),s!==null&&(o.save(),o.rotate(s),o.beginPath(),o.moveTo(i+7,0),o.lineTo(i-2,-7),o.lineTo(i-2,7),o.closePath(),o.fillStyle=r.kind==="drip"?id:r.kind==="seed"?td:ou,o.fill(),o.restore()),o.beginPath(),o.arc(0,0,i,0,Math.PI*2),o.fillStyle=nd,o.fill(),o.lineWidth=1.5,o.strokeStyle="rgba(246, 243, 230, 0.35)",o.stroke(),r.progress>0&&(o.beginPath(),o.arc(0,0,i,-Math.PI/2,-Math.PI/2+Math.PI*2*We(r.progress,0,1)),o.strokeStyle=iC,o.lineWidth=4,o.stroke()),r.kind==="drip")o.beginPath(),o.moveTo(0,-7.5),o.bezierCurveTo(3,-2.5,5.5,0,5.5,2.6),o.arc(0,2.6,5.5,0,Math.PI),o.bezierCurveTo(-5.5,0,-3,-2.5,0,-7.5),o.fillStyle=id,o.fill();else if(r.kind==="seed"){o.strokeStyle=td,o.lineWidth=1.5,o.lineCap="round",o.beginPath(),o.moveTo(0,7),o.lineTo(0,-1);for(let a=-2;a<=2;a+=1)o.moveTo(0,-1),o.lineTo(Math.sin(a*.52)*7.5,-1-Math.cos(a*.52)*7);o.stroke(),o.beginPath(),o.ellipse(0,6.5,1.8,3.2,0,0,Math.PI*2),o.fillStyle=ou,o.fill()}else{o.strokeStyle=td,o.lineWidth=2.2,o.lineCap="round",o.lineJoin="round",o.beginPath(),o.moveTo(-8,6),o.lineTo(5,6),o.quadraticCurveTo(8,5,7.5,-1),o.stroke(),o.beginPath();for(let a=0;a<=26;a+=1){const l=a*.36,c=.6+a*.19,u=-2+Math.cos(l)*c,f=-.4+Math.sin(l)*c;a===0?o.moveTo(u,f):o.lineTo(u,f)}o.strokeStyle=ou,o.lineWidth=1.8,o.stroke()}o.restore()}}const sC=[16777215,16769178,11127039,16762016,16777215,14221248];class oC{constructor(e,t,i,r){this.flowers=i,this.particles=r,this.butterflies=[],this.bees=[],this.seedIn=0,this.clock=0,this.step=new A,this.spot=new A,this.visiting=0,this.nearestBee=null;const s=BR(e),o=new bs(.3,.36).rotateX(-Math.PI/2).translate(.15,0,0);for(const m of sC){const _=new at({map:s,color:m,alphaTest:.5,side:Bt,roughness:.8,emissive:2236440,bumpMap:s,bumpScale:.3}),g=new Dt,d=new Pe(o,_),v=new Dt,x=new Pe(o,_);x.scale.x=-1,v.add(x);const M=new Pe(new ic(.018,.2,4,8).rotateX(Math.PI/2),new at({color:3352863,roughness:.9,bumpMap:s,bumpScale:.2}));d.castShadow=!0,x.castShadow=!0,g.add(d,v,M),g.position.set(0,14,16),t.add(g),this.butterflies.push({group:g,left:v,right:d,to:new A(0,14,16),rest:0,phase:Math.random()*6,here:!1,on:null})}const a=An(e,55),l=new at({vertexColors:!0,roughness:1,bumpMap:a,bumpScale:2}),c=new at({color:15265522,transparent:!0,opacity:.45,roughness:.3,side:Bt,bumpMap:a,bumpScale:.1,depthWrite:!1}),u=[];for(const[m,_,g]of[[.07,.055,2760728],[.03,.07,14195232],[-.02,.078,2760728],[-.065,.066,14195232],[-.1,.045,15261900]])u.push(ta(new rn(_,10,8).scale(1,1,.75).translate(0,0,m),g));const f=na(u),h=m=>new rc(.06,10).scale(1.5,.8,1).rotateX(-Math.PI/2).translate(m*.09,.07,0),p=na([h(1),h(-1)]);for(let m=0;m<3;m+=1){const _=new Dt,g=new Pe(f,l);g.castShadow=!0;const d=new Pe(p,c);_.add(g,d),_.position.set(m*4,13,14),_.visible=!1,t.add(_),this.bees.push({group:_,wings:d,to:new A(m*4,13,14),hover:0,phase:m*2.1})}}reset(){this.visiting=0,this.seedIn=0;for(const e of this.bees)e.group.position.set((Math.random()-.5)*20,13,14),e.group.visible=!1;for(const e of this.butterflies)e.group.position.set((Math.random()-.5)*30,14,16),e.to.copy(e.group.position),e.here=!1,e.rest=0,e.on=null}update(e,t,i,r,s,o,a,l,c){this.clock+=e,this.seedIn=Math.max(0,this.seedIn-e);const u=i>.15||t>.93?0:Math.min(this.butterflies.length,Math.floor(this.flowers.opened/10));this.visiting=0,this.butterflies.forEach((m,_)=>{const g=_<u;g!==m.here&&(m.here=g,m.rest=0,m.on=null,g||m.to.set((_-2.5)*6,15,18));const d=m.to.distanceTo(m.group.position);let v=.5+Math.sin(this.clock*17+m.phase)*.75;if(d<.12){if(v=.75+Math.sin(this.clock*1.6+m.phase)*.55,m.rest-=e,g&&m.rest<=0){m.on&&this.seedIn<=0&&c(m.on.u,m.on.v,m.group.position)&&(this.seedIn=ts.butterfly);const x=this.flowers.visit(this.spot);x&&(m.to.copy(this.spot),m.on=x),m.rest=3+Math.random()*6}}else{this.step.copy(m.to).sub(m.group.position),this.step.x+=Math.sin(this.clock*2.3+m.phase)*d*.45,this.step.y+=Math.cos(this.clock*3.1+m.phase)*d*.4,this.step.z+=.35*Math.min(2,d);const x=Math.min(2.6,.5+d*.9),M=Math.min(d,x*e);m.group.rotation.y=Math.atan2(this.step.x,this.step.z),d<.4&&this.step.copy(m.to).sub(m.group.position),m.group.position.addScaledVector(this.step.normalize(),M)}m.right.rotation.z=v,m.left.rotation.z=-v,m.group.visible=g||d>.2,g&&(this.visiting+=1)}),this.nearestBee=null;const f=i>.15||t>.9?[]:l.filter(m=>m.kind==="harebell"&&m.grown);this.bees.forEach((m,_)=>{const g=_<f.length?f[_]:null;m.hover-=e,g?m.hover<=0&&(m.hover=1+Math.random()*1.6,m.to.copy(g.at),m.to.x+=(Math.random()-.5)*1.1,m.to.y+=.6+Math.random()*.75,m.to.z+=.25+Math.random()*.45):m.to.set(_*4-4,14,16);const d=m.to.distanceTo(m.group.position);g?m.group.visible=!0:d<1&&(m.group.visible=!1),this.step.copy(m.to).sub(m.group.position),d>.05&&(m.group.rotation.y=Qt(m.group.rotation.y,Math.atan2(this.step.x,this.step.z),5,e)),m.group.position.addScaledVector(this.step,Math.min(1,e*(d>3?.9:2.6))),m.group.position.y+=Math.sin(this.clock*5+m.phase)*.15*e,m.wings.rotation.z=Math.sin(this.clock*70+m.phase)*.35,m.group.visible&&(!this.nearestBee||m.group.position.distanceTo(a)<this.nearestBee.distanceTo(a))&&(this.nearestBee=m.group.position)});const h=this.particles,p=(1-r)*(1-i);if(Math.random()<e*11*p&&h.emit({x:a.x+(Math.random()-.5)*16,y:Math.max(.4,a.y+(Math.random()-.5)*9),z:a.z-Math.random()*9,vx:.16,vy:.04,vz:.05,life:6,size:.035,r:.55,g:.5,b:.36,lift:.01}),i>.1)for(let m=0;m<7;m+=1){if(Math.random()>e*26*i)continue;const _=s+(Math.random()-.5)*14,g=Math.random()<.4?9.4+Math.random()*2.2:o+(Math.random()-.5)*7;It(_,Math.max(.3,g),Fr(_,Math.max(.3,g))+.08,this.spot);for(let d=0;d<2;d+=1)h.emit({x:this.spot.x,y:this.spot.y,z:this.spot.z,vx:(Math.random()-.5)*1.1,vy:.9+Math.random()*.8,vz:Math.random()*.7,life:.3,size:.035,r:.5,g:.58,b:.62,lift:-8})}if(t>.9&&Math.random()<e*(9+l.length*2)*Math.min(1,(t-.9)*14)){const m=l.length>0&&Math.random()<.65?l[Math.floor(Math.random()*l.length)]:null;m?(this.spot.copy(m.at),this.spot.x+=(Math.random()-.5)*1.8,this.spot.y+=.3+Math.random()*1.3,this.spot.z+=.3+Math.random()*.9):It(s+(Math.random()-.5)*18,1+Math.random()*8,.8+Math.random()*5,this.spot),h.emit({x:this.spot.x,y:this.spot.y,z:this.spot.z,vx:(Math.random()-.5)*.5,vy:.12,vz:(Math.random()-.5)*.5,life:3.5+Math.random()*2,size:.13,r:1.5,g:1.9,b:.45,lift:.02,drag:.1})}}}const c_=10;function aC(n,e,t){const{map:i,bump:r}=NR(n),s=vi+1,o=new Float32Array(s*(_i+1)*3),a=new Float32Array(s*(_i+1)*2),l=[];for(let p=0;p<c_;p+=1)l.push([]);const c=new A;for(let p=0;p<=_i;p+=1)for(let m=0;m<=vi;m+=1){const _=m/vi*2*qt-qt,g=p/_i*Ms,d=p*s+m;It(_,g,Fr(_,g),c),o[d*3]=c.x,o[d*3+1]=c.y,o[d*3+2]=c.z,a[d*2]=m/vi,a[d*2+1]=p/_i,m<vi&&p<_i&&l[Math.floor(m/vi*c_)].push(d,d+1,d+s,d+1,d+s+1,d+s)}const u=new Ct;u.setAttribute("position",new nn(o,3)),u.setAttribute("uv",new nn(a,2)),u.setIndex(l.flat()),u.computeVertexNormals();const f=new at({map:i,bumpMap:r,bumpScale:2.2,roughness:.93});f.onBeforeCompile=p=>{p.uniforms.uGrow=t.uGrow,p.uniforms.uFuzz=t.uFuzz,p.uniforms.uWet=t.uWet,p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRock;
varying vec3 vRockFace;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRock = position;
vRockFace = normal;`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uGrow;
uniform sampler2D uFuzz;
uniform float uWet;
varying vec3 vRock;
varying vec3 vRockFace;
float gritAt(vec3 p, vec3 weight) { return texture2D(uFuzz, p.yz).r * weight.x + texture2D(uFuzz, p.xz).r * weight.y + texture2D(uFuzz, p.xy).r * weight.z; }`).replace("#include <map_fragment>",`
vec3 rockFace = normalize(vRockFace);
vec3 flatFace = normalize(mix(normalize(vec3(-vRock.x, 0.0, 30.0 - vRock.z)), vec3(0.0, 1.0, 0.0), smoothstep(9.1, 9.9, vRock.y)));
float steep = smoothstep(0.12, 0.5, 1.0 - dot(rockFace, flatFace));
diffuseColor *= texture2D(map, vMapUv, steep * 4.0);
vec3 weight = pow(abs(rockFace), vec3(3.0));
weight /= weight.x + weight.y + weight.z;
float grit = gritAt(vRock * 0.45, weight);
// Close to, a second and finer grain with pits in it, so the stone never goes soft.
float closeTo = 1.0 - smoothstep(7.0, 20.0, length(vViewPosition));
float fine = gritAt(vRock * 1.15 + 0.37, weight);
float pits = smoothstep(0.36, 0.2, fine);
diffuseColor.rgb *= mix(1.0, 0.45 + grit * 1.1, 0.35 + steep * 0.65) * mix(1.0, (0.62 + fine * 0.78) * (1.0 - pits * 0.28), closeTo);
vec4 grown = texture2D(uGrow, vMapUv);
float fuzz = texture2D(uFuzz, vMapUv * vec2(38.0, 14.0)).r;
float mossy = smoothstep(0.22, 0.62, grown.r + (fuzz - 0.5) * 0.45);
vec3 felt = mix(vec3(0.022, 0.042, 0.010), vec3(0.085, 0.150, 0.026), fuzz);
diffuseColor.rgb = mix(diffuseColor.rgb, felt, mossy);
float soaked = clamp(max(grown.g, uWet * 0.75), 0.0, 1.0) * (1.0 - mossy);
diffuseColor.rgb *= 1.0 - soaked * 0.5;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(mix(roughnessFactor, 1.0, mossy), 0.3, soaked);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
float relief = (fine - pits * 0.35) * closeTo * (1.0 - mossy * 0.5);
normal = perturbNormalArb(-vViewPosition, normal, vec2(dFdx(relief), dFdy(relief)) * 0.16, faceDirection);`)};const h=new zr;for(const p of l){const m=new Ct;for(const g of["position","normal","uv"])m.setAttribute(g,u.getAttribute(g));m.setIndex(p),h.makeEmpty();for(const g of p)h.expandByPoint(c.fromArray(o,g*3));m.boundingSphere=h.getBoundingSphere(new As);const _=new Pe(m,f);_.castShadow=!0,_.receiveShadow=!0,e.add(_)}}const F1=new be(.05,.085,.018),O1=new be(.3,.55,.1);function lC(n,e,t){const i=ci(n),r=new Jn,s=new A,o=new A,a=new be;for(let l=0;l<e;l+=1){const c=l*2.4+i()*.5,u=Math.sqrt((l+.4)/e);s.set(Math.cos(c)*u*.15,-.05,Math.sin(c)*u*.15),o.set(Math.cos(c)*u*.95,1,Math.sin(c)*u*.95).normalize(),a.copy(O1).multiplyScalar(.75+i()*.5),oc(r,s,o,t*(1.05-u*.35)*(.8+i()*.4),.036,F1,a)}return r.build()}function k1(n){const e=An(n,6,32);return new at({vertexColors:!0,bumpMap:e,bumpScale:.6,roughness:.82,side:Bt})}class cC{constructor(e,t,i,r){this.growth=r,this.patches=[],this.lookIn=0;const s=.175,o=ci(77),a=[];for(let S=M0-.5;S<io+.45;S+=s)for(let C=-si-.6;C<si+.6;C+=s){const R=[C+(o()-.5)*s*1.3,S+(o()-.5)*s*1.3];lr.some(I=>Math.abs(R[0]-I.u)<.5&&Math.abs(R[1]-I.v)<.22)||a.push(R)}for(let S=a.length-1;S>0;S-=1){const C=Math.floor(o()*(S+1)),R=a[S];a[S]=a[C],a[C]=R}const l=lC(5,9,.225),c=k1(e);c.onBeforeCompile=S=>{S.uniforms.uGrow=i.uGrow,S.uniforms.uTime=i.uTime,S.uniforms.uHeart=i.uHeart,S.uniforms.uWet=i.uWet,S.uniforms.uRing=i.uRing,S.uniforms.uRingLight=i.uRingLight,S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aCell;
uniform sampler2D uGrow;
uniform float uTime;
uniform vec4 uHeart;
uniform vec4 uRing;
varying float vNear;
varying float vRing;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float grown = texture2D(uGrow, aCell.xy).r;
float stands = smoothstep(aCell.z, aCell.z + 0.4, grown);
vec3 rooted = instanceMatrix[3].xyz;
vNear = 1.0 - smoothstep(0.3, uHeart.w, distance(rooted, uHeart.xyz));
vRing = smoothstep(1.1, 0.0, abs(distance(rooted, uRing.xyz) - uRing.w)) * step(0.01, uRing.w);
transformed *= stands * (1.0 + vNear * 0.4 + vRing * 0.22);
vRing *= smoothstep(0.02, 0.2, position.y);
transformed.xz += vec2(sin(uTime * 1.1 + rooted.x * 1.7 + rooted.y), cos(uTime * 0.9 + rooted.y * 2.1)) * 0.05 * transformed.y;`),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
uniform float uWet;
uniform vec3 uRingLight;
varying float vNear;
varying float vRing;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb *= (1.0 + vNear * 0.55) * mix(vec3(1.0), vec3(0.78, 0.98, 0.8), uWet);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.45, uWet);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += uRingLight * vRing;`)};const u=new sn(128,6,4,91),f=new St,h=new Hn,p=new Hn,m=new A,_=new A,g=new A,d=new A,v=new be,x={height:0,body:0,tone:0,warm:0,hollow:!1},M=new A(0,1,0),E=16,w=3,y=[];for(let S=0;S<E*w;S+=1)y.push([]);for(const S of a){const C=Math.min(E-1,Math.max(0,Math.floor((S[0]+qt)/(2*qt)*E))),R=Math.min(w-1,Math.max(0,Math.floor(S[1]/(io+.5)*w)));y[R*E+C].push(S)}for(const S of y){if(S.length===0)continue;const C=new Ct;for(const D of["position","normal","color","uv"])C.setAttribute(D,l.getAttribute(D));C.setIndex(l.getIndex());const R=new Float32Array(S.length*3),I=new lo(C,c,S.length);I.receiveShadow=!0,S.forEach(([D,H],N)=>{ac(D,H,x),It(D,H,Fr(D,H),m),Or(D,H,.1,_),_.y+=.22,_.normalize(),Qi(h,_,Rn(D,g)),h.multiply(p.setFromAxisAngle(M,o()*Math.PI*2));const Y=.75+o()*.6+(1-x.body)*.25;d.set(Y*1.15,Y*(.7+o()*.6),Y*1.15),I.setMatrixAt(N,f.compose(m,h,d));const re=u.at(D*.12,H*.12);v.setRGB(.5+re*.85,.82+(re-.5)*.45,.7+(1-re)*.7).multiplyScalar(.85+o()*.3),I.setColorAt(N,v),R[N*3]=(D+qt)/(2*qt),R[N*3+1]=H/Ms,R[N*3+2]=.1+o()*.45}),C.setAttribute("aCell",new ma(R,3)),I.computeBoundingSphere(),I.visible=!1,t.add(I),this.patches.push({mesh:I,spots:S})}}update(e,t,i,r){if(this.lookIn-=e,this.lookIn>0)return;this.lookIn=.15;const s=(t==="high"?1:t==="medium"?.72:.42)*r;for(const o of this.patches){o.mesh.visible=o.spots.some(([l,c])=>this.growth.at(l,c)>.02);const a=o.mesh.boundingSphere?o.mesh.boundingSphere.center.distanceTo(i):0;o.mesh.count=Math.floor(o.spots.length*s*(1-.55*je(9,26,a)))}}}const Ro=new A,u_=new A,h_=new A,f_=new be;function z1(n,e,t,i,r,s){const o=ci(r),a=new Jn;for(let l=0;l<t;l+=1){const c=l*2.39996,u=1-(l+.5)/t,f=Math.sqrt(1-u*u);Ro.set(Math.cos(c)*f,u,Math.sin(c)*f),!(s&&Ro.z>.12)&&(u_.set(Ro.x*n,Ro.y*e,Ro.z*n).multiplyScalar(.9),h_.copy(Ro).add(uC.set((o()-.5)*.7,.25+(o()-.5)*.4,(o()-.5)*.7)).normalize(),f_.copy(O1).multiplyScalar(.8+o()*.6+u*.35),oc(a,u_,h_,i*(.75+o()*.5),.034,F1,f_))}return a.build()}const uC=new A;function S0(n,e,t,i,r,s=11,o=.2){const a=new A(Math.sin(e),0,Math.cos(e)),l=new A(a.z,0,-a.x),c=new A,u=new A,f=new A;for(let h=1;h<=s;h+=1){const p=h/s;c.copy(a).multiplyScalar(t*p).setY(i*Math.sin(p*2.5)),u.set(0,1,0).addScaledVector(a,.3+p*.5).normalize();const m=t*.3*Math.sin(Math.PI*(.18+p*.8))+.02;for(const _ of[-1,1])f.copy(l).multiplyScalar(_).addScaledVector(a,.45).normalize(),Yi(n,c.clone(),f.clone(),u.clone(),m,m*o,.35,r,2)}}class hC{constructor(e,t){this.group=new Dt,this.body=new Dt,this.stalks=[],this.eyes=[],this.forward=new A(1,0,0),this.normal=new A(0,0,1),this.want=new A,this.clock=0,this.puff=0,this.blinkIn=3,this.pods=[],this.ripe=0;const i=k1(e);i.color.setRGB(1.62,1.46,1.15),i.emissive.setRGB(.02,.036,.005),this.group.scale.setScalar(1.14);const r=new Pe(z1(.5,.42,330,.24,21,!1),i);r.castShadow=!0,r.receiveShadow=!0,this.body.add(r);const s=new Pe(ta(new rn(.47,20,12).scale(1,.84,1),new be(.06,.1,.02)),i);this.body.add(s);const o=new at({color:10766378,roughness:.5,bumpMap:An(e,7),bumpScale:.4});this.cap=new at({color:14262858,roughness:.45,bumpMap:An(e,8),bumpScale:.4,emissive:16752672,emissiveIntensity:0});const a=ci(12);for(let u=0;u<7;u+=1){const f=new Dt,h=u*2.4,p=.08+.2*Math.sqrt(u/7);f.position.set(Math.cos(h)*p,.36,Math.sin(h)*p-.06);const m=.34+a()*.22,_=new Pe(new Yn(.008,.012,m,5).translate(0,m/2,0),o),g=new Pe(new ic(.03,.05,4,8).rotateX(.7),this.cap);g.position.set(0,m+.02,.02),this.pods.push(g),_.castShadow=!0,g.castShadow=!0,f.add(_,g),this.stalks.push(f),this.body.add(f)}const l=new xs({color:1054476,roughness:.16,clearcoat:1,clearcoatRoughness:.12,envMapIntensity:4,bumpMap:An(e,9),bumpScale:.02}),c=new at({color:16777215,emissive:16777215,emissiveIntensity:.8});for(const u of[-1,1]){const f=new Pe(new rn(.088,18,14),l);f.position.set(u*.16,.36,.45);const h=new Pe(new rn(.02,8,6),c);h.position.set(.028,.04,.066),f.add(h),this.eyes.push(f),this.body.add(f)}this.group.add(this.body,$s(e,1.05,.6)),t.add(this.group)}ripen(e){this.ripe=e}face(e){this.forward.copy(e).normalize()}swell(e){this.puff=Math.min(1,this.puff+e)}update(e,t,i,r,s,o,a){this.clock+=e,It(t,i,ro(t,i)+.02,this.group.position),Or(t,i,.5,this.want),this.normal.lerp(this.want,1-Math.exp(-e*6)).normalize(),(s>.05||a)&&this.forward.lerp(r,1-Math.exp(-e*(a?1.8:5))).normalize(),Qi(this.group.quaternion,this.normal,this.forward),this.puff=Math.max(0,this.puff-e*1.4);const l=Math.sin(this.clock*1.7)*.02,c=o?0:Math.sin(this.clock*7)*.05*Math.min(1,s),u=Math.sin(Math.min(1,this.puff)*Math.PI)*.16;this.body.scale.set(1+l-c*.6+u,1-l+c+u,1+l+c*.8+u),this.stalks.forEach((h,p)=>{h.rotation.x=-Math.min(1,s/3)*.32+Math.sin(this.clock*1.9+p)*.07,h.rotation.z=Math.cos(this.clock*1.5+p*1.7)*.08});const f=this.ripe>=1;this.cap.emissiveIntensity=Qt(this.cap.emissiveIntensity,f?o?.6:.6+Math.sin(this.clock*3.2)*.3:0,5,e);for(const h of this.pods)h.scale.setScalar(Qt(h.scale.x,f?1.6:.45+this.ripe*.8,6,e));this.blinkIn-=e,this.blinkIn<-.13&&(this.blinkIn=2.4+Math.random()*4);for(const h of this.eyes)h.scale.y=this.blinkIn<0?.12:1}}function fC(n,e){const t=new Jn,i=new be(.16,.34,.07);for(let _=0;_<7;_+=1)S0(t,_/7*Math.PI*2+_%2*.3,1.15+_%3*.2,.5+_%2*.18,i);const r=t.build(),s=new at({vertexColors:!0,roughness:.7,side:Bt,bumpMap:An(n,14,32),bumpScale:.5}),o=ci(616),a=[],l={height:0,body:0,tone:0,warm:0,hollow:!1};for(let _=0;_<9e3&&a.length<34;_+=1){const g=(o()*2-1)*si,d=.4+o()*8.2;ac(g,d,l),!(l.body>.15||l.height>.1||Math.abs(g)<2&&d<5)&&(a.some(([v,x])=>Math.hypot(v-g,x-d)<2.4)||a.push([g,d,.45+o()*.5]))}const c=new lo(r,s,a.length),u=new St,f=new A,h=new A,p=new A,m=new Hn;a.forEach(([_,g,d],v)=>{It(_,g,Fr(_,g)+.04,f),Or(_,g,.5,h),h.y+=.5,Qi(m,h.normalize(),Rn(_,p)),u.compose(f,m,p.set(d,d,d)),c.setMatrixAt(v,u)}),c.castShadow=!0,c.receiveShadow=!0,e.add(c)}const d_=[1,.8,.62,.48],dC=38,pC=1.05,mC=75;class gC{constructor(){this.step=0,this.last=-1,this.spent=0,this.frames=0,this.before=0,this.from=0,this.settle=0,this.held=!1}frame(e){const t=this.last<0?0:e-this.last;if(this.last=e,t<=0||t>.2)return;if(this.settle>0){this.settle-=1;return}if(this.spent+=t,this.frames+=1,this.frames<mC)return;const i=this.frames/this.spent;if(this.spent=0,this.frames=0,this.before>0){i<this.before*pC&&(this.step=this.from,this.held=!0,this.settle=20),this.before=0;return}this.held||i>=dC||this.step>=d_.length-1||(this.before=i,this.from=this.step,this.step+=this.step===0?2:1,this.settle=20)}again(){this.held=!1,this.before=0,this.spent=0,this.frames=0,this.last=-1,this.settle=30}get share(){return d_[this.step]}samples(e){return this.step>=3?0:e==="high"&&this.step===0?4:2}get slowShadows(){return this.step>=2}}const vC=`
attribute float aSize;
attribute vec4 aColor;
uniform float uScale;
varying vec4 vColor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vColor = aColor;
  gl_PointSize = min(aSize * uScale / max(0.1, -mv.z), uScale * 0.05);
  gl_Position = projectionMatrix * mv;
}`,_C=`
varying vec4 vColor;
void main() {
  float a = smoothstep(1.0, 0.0, length(gl_PointCoord - 0.5) * 2.0);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Ka=14;class xC{constructor(e,t){this.capacity=t,this.count=0,this.geometry=new Ct,this.uniforms={uScale:{value:600}},this.data=new Float32Array(t*Ka),this.position=new nn(new Float32Array(t*3),3).setUsage(Lu),this.colour=new nn(new Float32Array(t*4),4).setUsage(Lu),this.size=new nn(new Float32Array(t),1).setUsage(Lu),this.geometry.setAttribute("position",this.position),this.geometry.setAttribute("aColor",this.colour),this.geometry.setAttribute("aSize",this.size),this.geometry.setDrawRange(0,0);const i=new En({vertexShader:vC,fragmentShader:_C,uniforms:this.uniforms,blending:oh,depthWrite:!1,transparent:!0}),r=new RE(this.geometry,i);r.frustumCulled=!1,r.renderOrder=5,e.add(r)}emit(e){this.count>=this.capacity||(this.data.set([e.x,e.y,e.z,e.vx,e.vy,e.vz,e.life,e.life,e.size,e.r,e.g,e.b,e.lift??0,e.drag??0],this.count*Ka),this.count+=1)}burst(e,t,i,r,s,o,a,l,c,u,f=0){for(let h=0;h<r;h+=1){const p=Math.random()*Math.PI*2,m=Math.random()*2-1,_=Math.sqrt(1-m*m),g=s*(.35+Math.random()*.65);this.emit({x:e,y:t,z:i,vx:Math.cos(p)*_*g,vy:m*g,vz:Math.sin(p)*_*g,life:o*(.5+Math.random()*.5),size:a*(.6+Math.random()*.8),r:l,g:c,b:u,lift:f,drag:1.6})}}clear(){this.count=0}update(e,t,i){const r=this.data;let s=0;for(;s<this.count;){const o=s*Ka;if(r[o+6]-=e,r[o+6]<=0){this.count-=1,r.copyWithin(o,this.count*Ka,(this.count+1)*Ka);continue}const a=Math.max(0,1-r[o+13]*e);r[o+3]*=a,r[o+4]=r[o+4]*a+r[o+12]*e,r[o+5]*=a;for(let c=0;c<3;c+=1)r[o+c]+=r[o+3+c]*e;const l=r[o+6]/r[o+7];this.position.setXYZ(s,r[o],r[o+1],r[o+2]),this.colour.setXYZW(s,r[o+9],r[o+10],r[o+11],Math.min(1,l*2.5)*Math.min(1,(1-l)*6)),this.size.setX(s,r[o+8]),s+=1}this.geometry.setDrawRange(0,this.count),this.position.needsUpdate=!0,this.colour.needsUpdate=!0,this.size.needsUpdate=!0,this.uniforms.uScale.value=t/(2*Math.tan(i*Math.PI/360))}}const w0=new A(0,1,0);function yC(){const n=new Jn,e=new be,t=new be(.16,.2,.05),i=new A,r=new A,s=new A;for(let o=0;o<10;o+=1){const a=o*2.39996,l=.85+o%4*.16,c=.5+o%3*.24;e.setRGB(.2+o%3*.06,.44+o%2*.08,.08),S0(n,a,l,c,e,17,.11),i.set(0,0,0);for(let u=1;u<=7;u+=1){const f=u/7;r.set(Math.sin(a)*l*f,c*Math.sin(f*2.5),Math.cos(a)*l*f),s.subVectors(r,i);const h=s.length();oc(n,i,s.normalize(),h*1.4,.014*(1.15-f),t,t),i.copy(r)}}return n.build()}function p_(n,e,t,i){const r=[[0,.16],[.16,.5],[.55,.62],[.85,.74],[1.12,1]],s=new A,o=new A,a=10;let l=[];r.forEach(([c,u],f)=>{const h=[];for(let p=0;p<=a;p+=1){const m=p/a*Math.PI*2,_=f===r.length-1&&p%2?.72:1;s.set(Math.cos(m),-.15,Math.sin(m)).normalize(),o.set(Math.cos(m)*u*t*.62,-c*t*_*1.15,Math.sin(m)*u*t*.62),o.x+=-o.y*i,o.add(e);const g=f/r.length;h.push(n.vertex(o,s,.2+g*.22,.2+g*.24,.78+g*.16,p/a,f/4))}if(f>0)for(let p=0;p<a;p+=1)n.triangle(l[p],h[p],h[p+1]),n.triangle(l[p],h[p+1],l[p+1]);l=h})}function MC(){const n=new Jn,e=ci(31),t=new be(.14,.3,.07),i=new A,r=new A,s=new A;for(let o=0;o<9;o+=1){const a=o*2.4,l=.72+e()*.55,c=.16+e()*.36;r.set(Math.cos(a)*.06,0,Math.sin(a)*.06);for(const[u,f]of[[.45,.6],[.8,.95],[1,1]]){s.set(Math.cos(a)*(.06+c*u*u),l*f,Math.sin(a)*(.06+c*u*u)),i.subVectors(s,r);const h=i.length();oc(n,r,i.normalize(),h*1.25,.014,t,t),r.copy(s)}p_(n,s,.2+e()*.07,Math.cos(a)*.25),o%2===0&&p_(n,s.clone().multiplyScalar(.74).add(new A(Math.sin(a)*.1,.04,Math.cos(a)*.1)),.15,0)}for(let o=0;o<12;o+=1){const a=o*2.4+.5;i.set(Math.cos(a),.7,Math.sin(a)).normalize(),Yi(n,new A,i.clone(),w0,.34+e()*.12,.035,.5,t,3)}return n.build()}function SC(){const n=new Jn,e=ci(47),t=new A,i=new A,r=new be(.3,.16,.08),s=new be,o=new be(1,.72,.06);for(let a=0;a<15;a+=1){const l=a*2.39996,c=.13*Math.sqrt(a)+.02,u=.2+e()*.16,f=Math.cos(l)*c,h=Math.sin(l)*c;for(let p=0;p<16;p+=1){const m=p/16,_=p*2.39996;t.set(f,m*u,h),i.set(Math.cos(_),.5+m,Math.sin(_)).normalize(),s.setRGB(.16+m*.14,.36-m*.04,.07),oc(n,t,i,.115-m*.03,.028,s,s.clone().lerp(r,.25))}if(a%4!==3)for(let p=0;p<3;p+=1){const m=p*2.1+a,_=new A(f+Math.cos(m)*.06,u+.07+e()*.05,h+Math.sin(m)*.06);for(let g=0;g<5;g+=1){const d=g/5*Math.PI*2+a;i.set(Math.cos(d),.25,Math.sin(d)).normalize(),Yi(n,_,i.clone(),w0,.1,.022,.1,o,2)}}}return n.build()}const Uu=n=>n<ni.low?"fern":n>ni.high?"stonecrop":"harebell";class wC{constructor(e,t,i,r){this.scene=t,this.growth=i,this.particles=r,this.list=[],this.spare=[],this.clock=0,this.n=new A,this.f=new A,this.tilt=new Hn,this.axis=new A,this.shapes={fern:yC(),harebell:MC(),stonecrop:SC()},this.material=new at({vertexColors:!0,side:Bt,roughness:.62,bumpMap:An(e,53,32),bumpScale:.4});for(let s=0;s<ni.most;s+=1){const o=new Dt,a=new Pe(this.shapes.fern,this.material);a.castShadow=!0,a.receiveShadow=!0,o.add(a,$s(e,.7,.55)),o.visible=!1,this.scene.add(o),this.spare.push({group:o,mesh:a})}}reset(){this.list.length=0;for(const e of this.spare)e.group.visible=!1}count(e){return this.list.filter(t=>t.kind===e&&t.grown).length}get full(){return this.list.length>=ni.most}room(e,t){for(const i of[1,1.25])for(const r of[2.2,.95,1.57,3,.15,-2.4,-.8]){const s=e+Math.cos(r)*i,o=t+Math.sin(r)*i;if(!(Math.abs(s)>si||o<1||o>io||Uu(o)!==Uu(t))&&!(this.growth.at(s,o)<.45)&&!lr.some(a=>Math.abs(a.u-s)<1&&o>a.v-.9&&o<a.from+.4)&&!this.list.some(a=>Math.hypot(a.u-s,a.v-o)<ni.gap))return[s,o]}return null}hasRoom(e,t){return!this.full&&this.room(e,t)!==null}plant(e,t){if(this.full)return null;const i=this.room(e,t);if(!i)return null;const r=Uu(t),{group:s,mesh:o}=this.spare[this.list.length];o.geometry=this.shapes[r];const a=It(i[0],i[1],Fr(i[0],i[1])+.02,new A);Or(i[0],i[1],.5,this.n),this.n.y+=r==="harebell"?1.1:.55,Qi(s.quaternion,this.n.normalize(),Rn(i[0],this.f)),s.position.copy(a),s.scale.setScalar(.05),s.visible=!0;const l={kind:r,u:i[0],v:i[1],at:a,group:s,age:0,size:.05,grown:!1,sowIn:1,sown:0,stir:1,rest:s.quaternion.clone()};return this.list.push(l),this.particles.burst(a.x,a.y+.2,a.z,26,1.5,1.2,.07,.8,1.1,.4,.2),l}fernNear(e,t,i){let r=null,s=i;for(const o of this.list){const a=Math.hypot(o.u-e,o.v-t);o.kind==="fern"&&o.grown&&a<s&&(s=a,r=o)}return r}update(e,t,i,r,s,o,a){this.clock+=e;for(const l of this.list){l.age=Math.min(1,l.age+e/ni.grow*(1+t)),l.size=Qt(l.size,.26+.74*je(0,1,l.age),5,e);const c=Math.hypot(l.u-r,l.v-s)<1.3?1:0;l.stir=Qt(l.stir,c*.4,1.4,e);const u=1+Math.sin(l.stir*9)*.1*l.stir;l.group.scale.set(l.size/Math.sqrt(u),l.size*u,l.size/Math.sqrt(u));const f=Math.sin(this.clock*(1.1+i*2.2)+l.u*2)*(.035+i*.1+l.stir*.1)+i*.12;Rn(l.u,this.axis).cross(w0).negate(),l.group.quaternion.copy(this.tilt.setFromAxisAngle(this.axis,f)).multiply(l.rest),l.age<1&&this.growth.spread(l.u,l.v,.5+l.age*1.7),!l.grown&&l.age>=1&&(l.grown=!0,l.stir=1,this.particles.burst(l.at.x,l.at.y+.6,l.at.z,30,1.3,1.6,.07,1,1,.55,.3),o(l)),l.grown&&l.kind==="harebell"&&l.sown<ni.sown&&(l.sowIn-=e,l.sowIn<=0&&(l.sowIn=ni.sow,a(l)&&(l.sown+=1,l.stir=Math.max(l.stir,.5))))}}}const au=new A(0,1,0);function m_(n,e){const t=n.attributes.position,i=n.attributes.normal,r=new Float32Array(t.count*3),s=new be(.17,.115,.055),o=new be(.72,.17,.035),a=new be(.62,.57,.48),l=new be;for(let c=0;c<t.count;c+=1){const u=i.getZ(c)*.9-i.getY(c)*.45;l.copy(s).lerp(a,je(.1,.5,-i.getY(c))),l.lerp(o,e?je(.15,.4,u):je(.35,.62,u)),l.toArray(r,c*3)}return n.setAttribute("color",new nn(r,3)),n}class EC{constructor(e,t,i,r){this.onSing=i,this.onLeave=r,this.mood="away",this.group=new Dt,this.head=new Dt,this.wings=[],this.body=new Dt,this.from=new A,this.to=new A,this.step=new A,this.face=new A(0,0,1),this.want=new A(0,0,1),this.age=0,this.clock=0,this.hopIn=1,this.hop=1,this.bow=0,this.bowTo=0,this.seen=-1,this.perch={u:0,v:0,atDrip:!1};const s=An(e,54,32),o=new at({vertexColors:!0,roughness:.9,bumpMap:s,bumpScale:1.4}),a=new at({vertexColors:!0,roughness:.85,side:Bt,bumpMap:s,bumpScale:.6}),l=new at({color:2760986,roughness:.45,bumpMap:s,bumpScale:.3}),c=new xs({color:789e3,roughness:.15,clearcoat:1,bumpMap:s,bumpScale:.02}),u=(m,_,g)=>{const d=new Pe(_,g);return d.castShadow=!0,d.receiveShadow=!0,m.add(d),d};u(this.body,m_(Xo(.3,4,.12,3).scale(.88,.9,1.2),!1).rotateX(-.45).translate(0,.44,0),o),this.head.position.set(0,.74,.2),u(this.head,m_(Xo(.2,4,.06,5),!0),o),u(this.head,new Bh(.03,.14,8).rotateX(Math.PI/2).translate(0,-.01,.25),l);for(const m of[-1,1])u(this.head,new rn(.032,12,10).translate(m*.13,.045,.135),c);this.body.add(this.head);const f=new be(.2,.135,.065),h=new Jn;for(let m=-2;m<=2;m+=1)Yi(h,new A(m*.025,.36,-.28),new A(m*.06,.05,-1).normalize(),au,.44,.045,.05,f,3);u(this.body,h.build(),a);for(const m of[-1,1]){const _=new Dt,g=new Jn;for(let d=0;d<7;d+=1)Yi(g,new A(0,0,.14-d*.045),new A(m*(1-d*.07),0,-.25-d*.16).normalize(),au,.52-d*.02,.06,.12,f,3);u(_,g.build(),a),_.position.set(m*.2,.55,.06),this.wings.push(_),this.body.add(_)}const p=new Jn;for(const m of[-1,1]){Yi(p,new A(m*.08,.24,-.02),new A(0,-1,.05).normalize(),new A(0,0,1),.25,.014,0,f,1);for(const _ of[-.4,0,.4])Yi(p,new A(m*.08,.008,-.01),new A(_,0,1).normalize(),au,.12,.012,0,f,1)}this.legs=u(this.group,p.build(),a),this.group.add(this.body,$s(e,.42,.55)),this.group.visible=!1,t.add(this.group)}reset(){this.mood="away",this.group.visible=!1,this.seen=-1}settleOn(e){this.perch=e,e.atDrip?(It(e.u,e.v,.4,this.to),this.to.y+=.05):It(e.u,Tr+.5,.22,this.to),Ys(e.u,this.step),this.from.copy(this.to).addScaledVector(this.step,7).add(Rn(e.u,this.want).multiplyScalar(7)),this.from.y+=5}update(e,t,i,r){this.clock+=e,this.age+=e;const s=AR.findIndex(([l,c])=>t>=l&&t<c);if(this.mood==="away"){if(s<0||s===this.seen||i>.1)return;this.seen=s,this.settleOn(r()),this.mood="coming",this.age=0,this.group.visible=!0,this.group.position.copy(this.from)}const o=this.mood!=="here";if(o){const l=We(this.age/1.9,0,1),c=this.mood==="coming"?l*(2-l):l*l,u=this.mood==="coming"?this.from:this.to,f=this.mood==="coming"?this.to:this.from;if(this.step.copy(this.group.position),this.group.position.lerpVectors(u,f,c),this.group.position.y+=Math.sin(l*Math.PI)*.8,this.want.copy(this.group.position).sub(this.step).setY(0),this.want.lengthSq()>1e-7?this.want.normalize():this.want.copy(this.face),l>=1){if(this.mood==="going"){this.mood="away",this.group.visible=!1;return}this.mood="here",this.age=0,this.hopIn=1.2,Ys(this.perch.u,this.want),this.onSing(this.group.position)}}else{if(this.hopIn-=e,this.hopIn<=0){this.hopIn=1.1+Math.random()*1.8;const l=Math.random();l<.4?(this.hop=0,Ys(this.perch.u,this.want).addScaledVector(Rn(this.perch.u,this.step),(Math.random()-.5)*2.6).normalize()):l<.72&&this.perch.atDrip?this.bowTo=1:this.onSing(this.group.position)}this.hop=Math.min(1,this.hop+e*3.4),this.group.position.copy(this.to),this.group.position.y+=Math.sin(this.hop*Math.PI)*.16,this.bow>.95&&(this.bowTo=0),(s!==this.seen||i>.1)&&(this.mood="going",this.age=0,this.onLeave(this.perch,this.group.position))}this.bow=Qt(this.bow,o?0:this.bowTo,7,e),this.face.lerp(this.want,1-Math.exp(-e*9)).normalize(),Qi(this.group.quaternion,au,this.face),this.body.rotation.x=this.bow*.75+(o?.35:0)+Math.sin(this.clock*2.1)*.02,this.body.position.set(0,this.bow*.02,-this.bow*.18),this.head.rotation.set(Math.sin(this.clock*.9)*.12,o?0:Math.round(Math.sin(this.clock*.7)*1.6)*.42,0);const a=o?Math.sin(this.clock*34)*1.05:0;this.wings.forEach((l,c)=>{const u=c===0?-1:1;l.rotation.z=u*it(-1.18,a,o?1:0),l.rotation.y=o?0:u*.95}),this.legs.visible=!o}}function TC(){const n=new Jn,e=new A,t=new A,i=(s,o,a,l,c,u,f)=>{const h=new A().subVectors(o,s).normalize(),p=new A().crossVectors(h,Math.abs(h.y)>.9?new A(1,0,0):new A(0,1,0)).normalize(),m=new A().crossVectors(h,p);for(const _ of[p,m]){t.copy(_).add(new A(0,1,0)).normalize();const g=n.vertex(e.copy(s).addScaledVector(_,-a),t,c,u,f,0,0),d=n.vertex(e.copy(s).addScaledVector(_,a),t,c,u,f,1,0),v=n.vertex(e.copy(o).addScaledVector(_,l),t,c,u,f,1,1),x=n.vertex(e.copy(o).addScaledVector(_,-l),t,c,u,f,0,1);n.triangle(g,d,v),n.triangle(g,v,x)}};i(new A(0,0,0),new A(0,.09,0),.008,.03,.3,.17,.07),i(new A(0,.09,0),new A(0,.16,0),.03,.006,.3,.17,.07);const r=new A(0,.34,0);i(new A(0,.15,0),r,.006,.006,.8,.78,.66);for(let s=0;s<26;s+=1){const o=s*2.39996,a=.1+s/26*.75,l=Math.sqrt(1-a*a);i(r,new A(Math.cos(o)*l*.24,.34+a*.2,Math.sin(o)*l*.24),.004,.009,.98,.97,.92)}return n.build()}class AC{constructor(e,t,i){this.particles=i,this.carried=0,this.spot=new A,this.nearU=0,this.nearV=0,this.list=[],this.clock=0,this.aim=new A,this.n=new A,this.q=new Hn;const r=TC(),s=new at({vertexColors:!0,side:Bt,roughness:.8,bumpMap:An(e,52),bumpScale:.2,emissive:16774876,emissiveIntensity:.16});for(let o=0;o<ts.lying+ts.carried+2;o+=1){const a=new Dt,l=new Pe(r,s);l.castShadow=!0,a.add(l),a.visible=!1,t.add(a),this.list.push({group:a,state:"gone",u:0,v:0,rest:new A,from:new A,age:0,size:1,slot:0,phase:o*1.7})}}reset(){this.carried=0;for(const e of this.list)e.state="gone",e.group.visible=!1}get lying(){return this.list.filter(e=>e.state==="falling"||e.state==="lying").length}drop(e,t,i){if(this.lying>=ts.lying)return!1;const r=this.list.find(s=>s.state==="gone");return r?(r.state="falling",r.u=We(e,-si+.6,si-.6),r.v=We(t,1.2,io-.4),r.age=0,r.size=1.35,It(r.u,r.v,ro(r.u,r.v)+.12,r.rest),i?r.from.copy(i):(Ys(r.u,this.n),r.from.copy(r.rest).addScaledVector(this.n,3).add(Rn(r.u,this.n).multiplyScalar(-4)),r.from.y+=3.4),r.group.visible=!0,!0):!1}gather(e,t){if(this.carried>=ts.carried)return!1;for(const i of this.list)if(!(i.state!=="lying"||Math.hypot(i.u-e,i.v-t)>ts.reach))return i.state="carried",i.slot=this.carried,i.age=0,i.from.copy(i.group.position),this.carried+=1,this.particles.burst(i.rest.x,i.rest.y+.2,i.rest.z,18,1.1,1.1,.07,1.1,1.05,.8,.4),!0;return!1}spend(){let e=null;for(const t of this.list)t.state==="carried"&&(!e||t.slot>e.slot)&&(e=t);return e?(e.state="gone",e.group.visible=!1,this.carried-=1,!0):!1}nearest(e,t){let i=1/0;for(const r of this.list){if(r.state!=="lying"&&r.state!=="falling")continue;const s=Math.hypot(r.u-e,r.v-t);s<i&&(i=s,this.spot.copy(r.rest),this.nearU=r.u,this.nearV=r.v)}return i}update(e,t){this.clock+=e;for(const i of this.list){if(i.state==="gone")continue;i.age+=e;const r=Math.sin(this.clock*1.7+i.phase);if(i.state==="falling"){const s=je(0,1,i.age/4.2);i.group.position.lerpVectors(i.from,i.rest,s),i.group.position.y+=Math.sin(i.age*2.4)*.3*(1-s),i.group.rotation.set(Math.sin(i.age*1.9)*.4*(1-s),i.age,Math.cos(i.age*1.6)*.4*(1-s)),s>=1&&(i.state="lying")}else if(i.state==="lying")Or(i.u,i.v,.5,this.n).setY(this.n.y+.9).normalize(),Qi(this.q,this.n,Rn(i.u,this.aim)),i.group.quaternion.slerp(this.q,1-Math.exp(-e*4)),i.group.position.copy(i.rest),i.group.position.y+=.04+r*.035,Math.random()<e*1.4&&this.particles.emit({x:i.rest.x,y:i.rest.y+.42,z:i.rest.z,vx:0,vy:.25,vz:.05,life:1.1,size:.13,r:1.1,g:1.05,b:.75});else{const s=(i.slot-2)*.55;this.aim.set(Math.sin(s)*.3,.44,-Math.cos(s)*.24),t.localToWorld(this.aim);const o=je(0,1,i.age/.55);i.group.position.lerpVectors(i.from,this.aim,o),i.group.position.y+=Math.sin(o*Math.PI)*.9,i.group.quaternion.slerp(t.quaternion,o),i.group.rotateZ(r*.02-s*.02),i.size=Qt(i.size,.85,4,e)}i.group.scale.setScalar(i.size)}}}const lu=[{t:0,zenith:5929128,horizon:15777700,sun:16757370,power:1.6,ground:4868672,fill:1},{t:.09,zenith:6263756,horizon:16767406,sun:16764824,power:3.4,ground:6052414,fill:1.1},{t:.28,zenith:5017558,horizon:13952750,sun:16773334,power:3.3,ground:6053696,fill:.95},{t:.55,zenith:4491474,horizon:14412010,sun:16773852,power:3.3,ground:6053696,fill:.9},{t:.78,zenith:5933762,horizon:16309422,sun:16764550,power:4.2,ground:6970940,fill:1.05},{t:.9,zenith:5925544,horizon:16295017,sun:16752722,power:4.2,ground:5917240,fill:.85},{t:.96,zenith:3951232,horizon:14057334,sun:16742984,power:0,ground:5525596,fill:1.6},{t:1,zenith:1845330,horizon:7169678,sun:11058416,power:1.5,ground:3423314,fill:1.3}],bC=`
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(position, 1.0);
  gl_Position = p.xyww;
}`,RC=`
varying vec3 vDir;
uniform vec3 uZenith;
uniform vec3 uHorizon;
uniform vec3 uSunColor;
uniform vec3 uSun;
uniform vec3 uMoon;
uniform float uCloud;
uniform float uNight;
uniform float uBow;
uniform float uTime;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) { s += a * noise(p); p = p * 2.03 + 7.1; a *= 0.5; }
  return s;
}
void main() {
  vec3 d = normalize(vDir);
  float h = clamp(d.y, 0.0, 1.0);
  vec3 sky = mix(uHorizon, uZenith, pow(h, 0.55));
  float toSun = max(0.0, dot(d, uSun));
  float day = 1.0 - uNight;
  sky += uSunColor * (pow(toSun, 6.0) * 0.16 + pow(toSun, 60.0) * 0.4) * day;
  sky += uSunColor * smoothstep(0.9993, 0.9997, toSun) * 9.0 * day * (1.0 - uCloud);
  vec2 star = d.xz / (0.4 + d.y) * 46.0;
  float twinkle = 0.75 + 0.25 * sin(uTime * 2.0 + hash(floor(star)) * 40.0);
  float lit = step(0.982, hash(floor(star))) * smoothstep(0.34, 0.0, length(fract(star) - 0.5));
  sky += vec3(0.9, 0.95, 1.1) * lit * uNight * twinkle * smoothstep(0.04, 0.3, d.y) * 1.6;
  float toMoon = dot(d, uMoon);
  sky += vec3(0.95, 0.96, 0.9) * smoothstep(0.99905, 0.99925, toMoon) * uNight * 1.6;
  sky += vec3(0.4, 0.45, 0.6) * pow(max(0.0, toMoon), 90.0) * uNight * 0.35;
  float angle = degrees(acos(clamp(dot(d, -normalize(vec3(uSun.x, uSun.y * 0.45, uSun.z))), -1.0, 1.0)));
  float band = (angle - 39.5) / 3.6;
  vec3 bow = clamp(vec3(1.5 - abs(band - 1.0) * 2.6, 1.3 - abs(band - 0.56) * 3.0, 1.3 - abs(band - 0.16) * 3.0), 0.0, 1.0);
  sky += bow * uBow * 0.3 * smoothstep(-0.02, 0.12, d.y);
  if (d.y > 0.0) {
    vec2 p = d.xz / (d.y + 0.16) * 1.15 + vec2(uTime * 0.006, uTime * 0.002);
    float body = fbm(p);
    float cover = mix(0.6, 0.24, uCloud);
    float c = smoothstep(cover, cover + 0.3, body) * smoothstep(0.0, 0.1, d.y);
    float thick = fbm(p + uSun.xz * 0.16);
    vec3 pale = mix(uHorizon * 1.08 + uSunColor * 0.22 * day, uZenith * 0.6 + uHorizon * 0.42, clamp(thick * 1.25 - 0.15, 0.0, 1.0));
    pale = mix(pale, vec3(0.34, 0.38, 0.43) * (0.35 + 0.65 * day), uCloud * 0.72);
    sky = mix(sky, pale, c * 0.88);
  }
  gl_FragColor = vec4(sky, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,CC=`
attribute vec3 aSeed;
attribute float aEnd;
uniform float uTime;
uniform vec3 uEye;
uniform vec3 uBox;
varying float vFade;
void main() {
  vec3 p = aSeed * uBox;
  float speed = 15.0 + aSeed.x * 5.0;
  p.y -= uTime * speed;
  p.x -= uTime * 1.2;
  p = mod(p - uEye + uBox * 0.5, uBox) - uBox * 0.5 + uEye;
  p.y += aEnd * 0.62;
  p.x += aEnd * 0.05;
  vec4 mv = viewMatrix * vec4(p, 1.0);
  vFade = smoothstep(0.6, 3.0, -mv.z) * (0.35 + 0.65 * aEnd);
  gl_Position = projectionMatrix * mv;
}`,PC=`
varying float vFade;
uniform float uRain;
uniform vec3 uTint;
void main() {
  gl_FragColor = vec4(uTint, vFade * uRain * 0.34);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function B1(n){let e=0;for(const[t,i]of ys)e=Math.max(e,je(t,t+5,n)*je(i,i-6,n));return e}function LC(n){let e=0;for(const[t,i]of ys)e=Math.max(e,je(t-SR,t+2,n)*je(i+6,i-4,n));return e}function IC(n){const e=n/Ci;let t=Math.max(je(.17,.02,e),je(.9,.99,e)*.7,B1(n)*.8);for(const[,i]of ys)t=Math.max(t,je(i-8,i+2,n)*je(i+34,i+5,n)*.7);return t}function NC(n){let e=0;for(const[t,i]of wR)e=Math.max(e,je(t,t+3,n)*je(i,i-5,n));return e}class DC{constructor(e,t){this.kit=e,this.scene=t,this.horizon=new be,this.rain=0,this.cloud=0,this.gust=0,this.night=0,this.mist=0,this.zenith=new be,this.sunColour=new be,this.ground=new be,this.grey=new be,this.uniforms={uZenith:{value:this.zenith},uHorizon:{value:this.horizon},uSunColor:{value:this.sunColour},uSun:{value:new A(1,0,0)},uMoon:{value:new A(-.42,.42,-.8).normalize()},uCloud:{value:0},uNight:{value:0},uBow:{value:0},uTime:{value:0}},this.rainUniforms={uTime:{value:0},uEye:{value:new A},uBox:{value:new A(18,15,18)},uRain:{value:0},uTint:{value:new be(.75,.82,.88)}},this.from=new A,this.dome=new Pe(new rn(300,32,20),new En({uniforms:this.uniforms,vertexShader:bC,fragmentShader:RC,side:kn,depthWrite:!1})),this.dome.frustumCulled=!1,this.dome.renderOrder=1,t.add(this.dome),t.fog=new fh(16777215,yh),this.sun=new qp(16777215,3),this.sun.castShadow=!0;const i=e.quality==="high"?2048:1024;this.sun.shadow.mapSize.set(i,i),this.sun.shadow.camera.near=1,this.sun.shadow.camera.far=90,this.sun.shadow.camera.left=-15,this.sun.shadow.camera.right=15,this.sun.shadow.camera.top=15,this.sun.shadow.camera.bottom=-15,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.05,t.add(this.sun,this.sun.target),this.fill=new v1(16777215,4473924,1),t.add(this.fill);const r=1500,s=new Float32Array(r*6),o=new Float32Array(r*2);for(let l=0;l<r;l+=1){const c=[Math.random(),Math.random(),Math.random()];s.set(c,l*6),s.set(c,l*6+3),o[l*2+1]=1}const a=new Ct;a.setAttribute("position",new nn(new Float32Array(r*6),3)),a.setAttribute("aSeed",new nn(s,3)),a.setAttribute("aEnd",new nn(o,1)),this.streaks=new AE(a,new En({uniforms:this.rainUniforms,vertexShader:CC,fragmentShader:PC,transparent:!0,depthWrite:!1})),this.streaks.frustumCulled=!1,this.streaks.renderOrder=4,t.add(this.streaks),t.environment=this.reflections()}reflections(){const e=new o0,t=new rn(20,24,16),i=t.attributes.position,r=new Float32Array(i.count*3);for(let c=0;c<i.count;c+=1){const u=i.getY(c)/20,f=We(u,0,1),h=je(.05,-.15,u);r[c*3]=it(it(.85,.32,f),.16,h),r[c*3+1]=it(it(.88,.5,f),.18,h),r[c*3+2]=it(it(.86,.85,f),.1,h)}t.setAttribute("color",new nn(r,3)),e.add(new Pe(t,new pa({side:kn,vertexColors:!0})));const s=new pa;s.color.setRGB(9,8,6.4);const o=new Pe(new rn(2.6,16,12),s);o.position.set(6,10,11),e.add(o);const a=new Jl(this.kit.renderer),l=a.fromScene(e,.03).texture;return a.dispose(),l}update(e,t,i,r){let s=0;for(;s<lu.length-2&&e>=lu[s+1].t;)s+=1;const o=lu[s],a=lu[s+1],l=je(0,1,(e-o.t)/(a.t-o.t));this.zenith.set(o.zenith).lerp(this.grey.set(a.zenith),l),this.horizon.set(o.horizon).lerp(this.grey.set(a.horizon),l),this.sunColour.set(o.sun).lerp(this.grey.set(a.sun),l),this.ground.set(o.ground).lerp(this.grey.set(a.ground),l),this.rain=B1(e*Ci),this.cloud=LC(e*Ci),this.gust=NC(e*Ci),this.mist=IC(e*Ci),this.night=je(.945,1,e);const c=this.cloud*.8;this.grey.setRGB(.36,.41,.47).multiplyScalar(1-this.night*.7),this.zenith.lerp(this.grey,c*.7),this.grey.setRGB(.62,.67,.7).multiplyScalar(1-this.night*.7),this.horizon.lerp(this.grey,c*.75);const u=We((e+.035)/.995,0,1)*Math.PI,f=Math.max(.02,Math.sin(u))*.92,h=Math.sqrt(1-f*f);this.uniforms.uSun.value.set(Math.cos(u)*h,f,(.9+Math.sin(u)*.1)*h).normalize(),this.from.copy(this.uniforms.uSun.value),this.from.y=Math.max(.16,this.from.y),e>.96&&this.from.set(-.35,.75,.75),this.from.normalize(),this.sun.target.position.copy(i),this.sun.position.copy(i).addScaledVector(this.from,45),this.sun.color.copy(this.sunColour),this.sun.intensity=it(o.power,a.power,l)*(1-this.cloud*.8),this.fill.color.copy(this.zenith).lerp(this.horizon,.45),this.fill.groundColor.copy(this.ground),this.fill.intensity=it(o.fill,a.fill,l)*(1+this.cloud*.15),this.scene.environmentIntensity=it(.36,.14,this.night)*(1-this.cloud*.25),this.scene.fog instanceof fh&&(this.scene.fog.color.copy(this.horizon),this.scene.fog.density=it(yh,U1,this.mist)),this.uniforms.uCloud.value=this.cloud,this.uniforms.uNight.value=this.night;const p=ys[ys.length-1],m=e*Ci;this.uniforms.uBow.value=je(p[0]+8,p[0]+16,m)*je(p[1]+18,p[1]+6,m),this.uniforms.uTime.value+=t,this.dome.position.copy(r.position),this.rainUniforms.uTime.value+=t,this.rainUniforms.uEye.value.copy(r.position),this.rainUniforms.uRain.value=this.rain,this.streaks.visible=this.rain>.01}}function UC(){const i=[],r=[],s=[];for(let a=0;a<=120;a+=1){const l=a/120,c=l*3.1*Math.PI*2,u=Math.exp((l-1)*2.75),f=.27*u,h=.215*u+.004,p=(1-u)*.2;for(let m=0;m<=16;m+=1){const _=m/16*Math.PI*2,g=f+Math.cos(_)*h;if(i.push(Math.sin(_)*h*.92+p,Math.cos(c)*g,Math.sin(c)*g),r.push(l*3.1*1.2,m/16),a<120&&m<16){const d=a*17+m;s.push(d,d+16+1,d+1,d+1,d+16+1,d+16+2)}}}const o=new Ct;return o.setAttribute("position",new et(i,3)),o.setAttribute("uv",new et(r,2)),o.setIndex(s),o.computeVertexNormals(),o}function FC(){const n=new rn(1,28,16),e=n.attributes.position;for(let t=0;t<e.count;t+=1){const i=e.getX(t),r=e.getY(t),s=e.getZ(t),o=s<0?1+s*.75:1,a=Math.max(0,s-.45);e.setXYZ(t,i*.17*o*(1-a*.35),Math.max(-.02,r*.13*o+.07)+a*a*.75,s*.62)}return n.computeVertexNormals(),n}const OC=new A(0,-1,0);class kC{constructor(e,t,i){this.growth=i,this.group=new Dt,this.at=new A,this.u=Ya[0][0],this.v=Ya[0][1],this.mood="walking",this.sheltered=0,this.progress=0,this.soft=new Dt,this.horns=[],this.stop=1,this.timer=Hi.first,this.clock=0,this.tucked=0,this.forward=new A(1,0,0),this.normal=new A(0,0,1),this.heading=new A(1,0,0),this.scratch=new A,this.canopies=[],this.used=0;const r=An(e,41,32),s=new xs({color:11112304,roughness:.42,clearcoat:.5,clearcoatRoughness:.35,bumpMap:r,bumpScale:1.6}),o=new at({color:1577485,roughness:.15,bumpMap:r,bumpScale:.02}),a=new Pe(FC(),s);a.castShadow=!0,a.receiveShadow=!0,this.soft.add(a);for(const[m,_,g,d]of[[.06,.24,.026,.5],[-.06,.24,.026,.5],[.05,.08,.014,1.5],[-.05,.08,.014,1.5]]){const v=new Dt,x=_<.1;v.position.set(m,x?.13:.27,x?.6:.55);const M=new Pe(new Yn(g*.55,g*.9,_,7).translate(0,_/2,0),s);M.castShadow=!0;const E=new Pe(new rn(g,10,8).translate(0,_,0),x?s:o);v.add(M,E),v.rotation.set(d,0,-Math.sign(m)*.35),this.horns.push(v),this.soft.add(v)}this.shell=new Pe(UC(),new xs({map:zR(e),roughness:.38,clearcoat:.6,clearcoatRoughness:.3,bumpMap:r,bumpScale:.8,side:Bt})),this.shell.castShadow=!0,this.shell.receiveShadow=!0,this.shell.position.set(-.05,.46,-.12),this.shell.rotation.set(-.25,.15,.95);const l=$s(e,.72,.6);l.scale.set(.8,1,1.15),this.group.add(this.soft,this.shell,l),this.group.scale.setScalar(1.15),t.add(this.group);const c=new at({vertexColors:!0,roughness:.8,side:Bt,bumpMap:r,bumpScale:.5}),u=new Jn,f=new be(.2,.42,.08);for(const m of[-1.15,-2,1.15,2,3.1,.35])S0(u,m,m===.35?.7:1.05,.42,f);const h=na([z1(1.05,1.15,760,.26,88,!0),u.build().translate(0,.95,-.35)]),p=ci(4);for(let m=0;m<14;m+=1){const _=new Dt,g=new Pe(h,c);g.castShadow=!0,g.receiveShadow=!0,g.rotation.y=(p()-.5)*.3,_.add(g),_.visible=!1,t.add(_),this.canopies.push({mesh:_,size:0,goal:0})}}reset(){[this.u,this.v]=Ya[0],this.stop=1,this.mood="walking",this.timer=Hi.first,this.sheltered=0,this.progress=0,this.tucked=0,this.used=0;for(const e of this.canopies)e.size=0,e.goal=0,e.mesh.visible=!1}shelter(e,t){if(this.mood="napping",this.timer=e,this.progress=0,this.sheltered+=1,!t)return;const i=this.canopies[this.used%this.canopies.length];this.used+=1,i.size=0,i.goal=1;const r=this.v+.42;It(this.u,r,ro(this.u,r)-.1,i.mesh.position),Or(this.u,this.v,.5,this.scratch),Qi(i.mesh.quaternion,this.scratch,OC),i.mesh.scale.setScalar(.001),i.mesh.visible=!0}update(e,t,i){let r=!1;this.clock+=e,this.timer-=e;let s=0;if(this.mood==="walking"){const[c,u]=Ya[this.stop%Ya.length],f=c-this.u,h=u-this.v,p=Math.hypot(f,h);if(p<.2)this.stop+=1;else{const m=We(this.growth.at(this.u,this.v)*1.4,0,1);s=(Hi.stone+(Hi.moss-Hi.stone)*m)*(.75+.25*Math.sin(this.clock*3));const _=Math.sin(this.clock*.35)*.6,g=Math.atan2(h,f)+_*Math.min(1,p/3);this.u+=Math.cos(g)*s*e,this.v=We(this.v+Math.sin(g)*s*e,1,8.6),Rn(this.u,this.heading).multiplyScalar(Math.cos(g)),xh(this.u,this.v,this.scratch),this.heading.y+=Math.sin(g),this.heading.addScaledVector(this.scratch,-this.heading.dot(this.scratch)).normalize()}this.timer<=0&&(this.mood="wanting",this.timer=55)}else if(this.mood==="wanting"){if(i){const c=i.u-this.u,u=i.v-.45-this.v,f=Math.hypot(c,u);f<.35?r=!0:(s=Hi.moss*1.25*(.75+.25*Math.sin(this.clock*3)),this.u+=c/f*s*e,this.v=We(this.v+u/f*s*e,.5,8.6),Rn(this.u,this.heading).multiplyScalar(c/f),xh(this.u,this.v,this.scratch),this.heading.y+=u/f,this.heading.addScaledVector(this.scratch,-this.heading.dot(this.scratch)).normalize()),this.timer=Math.max(this.timer,5)}this.timer<=0&&!t&&(this.mood="resting",this.timer=12)}else this.timer<=0&&!(t&&this.mood==="napping")&&(this.mood="walking",this.timer=Hi.again,this.stop+=1);s>0&&(this.growth.dampen(this.u,this.v,.3),this.sheltered>0&&this.growth.spread(this.u,this.v,.75));const o=this.mood==="napping"||this.mood==="resting";this.tucked=Qt(this.tucked,o?1:this.mood==="wanting"?.3:0,2.2,e),this.forward.lerp(this.heading,1-Math.exp(-e*1.6)).normalize(),Or(this.u,this.v,.5,this.scratch),this.normal.lerp(this.scratch,1-Math.exp(-e*3)).normalize(),It(this.u,this.v,ro(this.u,this.v)+.03+this.growth.at(this.u,this.v)*.14,this.at),this.group.position.copy(this.at),Qi(this.group.quaternion,this.normal,this.forward);const a=Math.sin(this.clock*3)*.045*Math.min(1,s*3),l=1-this.tucked*.62;this.soft.scale.set(1-a,l,(1+a)*l),this.shell.position.y=.46-this.tucked*.1+Math.sin(this.clock*1.4)*.006,this.horns.forEach((c,u)=>{const f=Math.sin(this.clock*(.9+u*.13)+u*2);c.scale.y=Math.max(.1,1-this.tucked*.95+f*.06),c.rotation.x=(u<2?.45:1.4)+f*.12});for(const c of this.canopies)c.mesh.visible&&(c.size=Qt(c.size,c.goal,2.4,e),c.mesh.scale.setScalar(Math.max(.001,c.size)));return r}}class zC{constructor(e,t,i){this.growth=e,this.particles=t,this.onLand=i,this.ripe=zs.start,this.landed=0,this.puffs=0,this.flying=[],this.patches=[],this.at=new A}reset(){this.ripe=zs.start,this.landed=0,this.puffs=0,this.flying=[],this.patches=[]}puff(e,t,i,r,s,o){this.ripe=0,this.puffs+=1;const a=Math.atan2(r,i);for(let l=0;l<zs.count;l+=1){const c=(2.3+l*1.35)*(1+s*.45),u=a+(l%2?1:-1)*(.1+Math.random()*.22);let f=e+Math.cos(u)*c,h=t+Math.sin(u)*c;if(o){const p=(l+1)/zs.count;f=it(f,it(e,o.u,p),.85),h=it(h,it(t,o.v-.6,p),.85)}this.flying.push({fromU:e,fromV:t,toU:We(f,-si+.4,si-.4),toV:We(h,1.1,io-.4),age:0,time:.7+c*.16,sway:Math.random()*6})}}update(e,t,i){this.ripe=Math.min(1,this.ripe+e/zs.ripen*t*i);for(const r of this.flying){r.age+=e;const s=Math.min(1,r.age/r.time),o=s*(2-s),a=it(r.fromU,r.toU,o),l=it(r.fromV,r.toV,o),c=ro(a,l)+.35+Math.sin(s*Math.PI)*(1+Math.sin(r.sway+r.age*3)*.25);It(a,l,c,this.at),this.particles.emit({x:this.at.x,y:this.at.y,z:this.at.z,vx:0,vy:0,vz:0,life:.1,size:.34,r:1.5,g:1.2,b:.35}),Math.random()<e*34&&this.particles.emit({x:this.at.x,y:this.at.y,z:this.at.z,vx:(Math.random()-.5)*.3,vy:.05,vz:(Math.random()-.5)*.3,life:.9,size:.09,r:.9,g:.85,b:.3,lift:.1}),s>=1&&(this.landed+=1,this.patches.push({u:a,v:l,age:0}),this.particles.burst(this.at.x,this.at.y,this.at.z,9,.9,.9,.07,.75,1,.35,.2),this.onLand(this.at))}this.flying=this.flying.filter(r=>r.age<r.time);for(const r of this.patches)r.age+=e,this.growth.spread(r.u,r.v,.3+Math.min(1,r.age/2.2)*(zs.patch-.3));this.patches=this.patches.filter(r=>r.age<2.4)}}class BC{constructor(e){this.hud=e,this.left=0,this.weight=0,this.shown=0,this.queue=[]}clear(){this.left=0,this.weight=0,this.queue=[]}say(e,t,i=1){if(this.left<=.4||i>this.weight||i===0&&(this.weight===0||this.shown>2.2)){this.show(e,t,i);return}i!==0&&(this.queue.push({text:e,seconds:t,weight:i,waited:0}),this.queue.length>3&&this.queue.shift())}show(e,t,i){this.hud.say(e,t),this.left=t,this.weight=i,this.shown=0}update(e){this.left=Math.max(0,this.left-e),this.shown+=e;for(const i of this.queue)i.waited+=e;if(this.queue=this.queue.filter(i=>i.waited<14),this.left>0)return;const t=this.queue.shift();t?this.show(t.text,t.seconds,t.weight):this.weight=0}}const g_=1.22;class HC{constructor(e){this.camera=e,this.yaw=.55,this.distance=7.4,this.focus=new A,this.over=0,this.tilt=0,this.lead=1,this.quiet=9,this.near=7.4,this.asideX=0,this.asideY=0,this.behindPanel=!1,this.rise=.41,this.at=new A,this.n=new A,this.along=new A,this.out=new A,this.look=new A}reset(e){this.yaw=e,this.tilt=0,this.lead=Math.sign(e)||1,this.quiet=9,this.over=0}turn(e,t){(e!==0||t!==0)&&(this.quiet=0),this.yaw=We(this.yaw+e,-g_,g_),this.tilt=We(this.tilt-t,-.6,.85)}update(e,t,i,r,s){this.quiet+=e,Math.abs(r)>.35&&(this.lead=Math.sign(r)),this.quiet>3&&Math.abs(r)>.2&&(this.yaw=Qt(this.yaw,this.lead*.62,.55,e)),xh(t,i,this.n),this.over=s?We(this.n.y,0,1):Qt(this.over,We(this.n.y,0,1),2.4,e),It(t,i,ro(t,i)+.45,this.at),s?this.focus.copy(this.at):this.focus.lerp(this.at,1-Math.exp(-e*5)),Rn(t,this.along),Ys(t,this.out);const o=this.camera.aspect<.8,a=this.distance*(o?1.3:1);this.near=s?a:Qt(this.near,a,1.5,e);const l=We(.1+this.over*.42+this.tilt,-.45,1.25),c=Math.cos(l)*this.near,u=We(-Math.sin(this.yaw)*c,-21-t,21-t),f=this.camera.position;f.copy(this.focus).addScaledVector(this.out,Math.max(1.8,Math.cos(this.yaw)*c)).addScaledVector(this.along,u),f.y=Math.max(1.5,this.focus.y+Math.sin(l)*this.near),this.look.copy(this.focus).addScaledVector(this.along,Math.sin(this.yaw)*1.5*Math.min(1,this.camera.aspect*.7)),this.look.y+=.55-this.over*.2,this.camera.lookAt(this.look);const h=this.behindPanel&&!o?.2:0,p=this.behindPanel&&o?this.rise:0;this.asideX=s?h:Qt(this.asideX,h,1.1,e),this.asideY=s?p:Qt(this.asideY,p,1.1,e);const m=this.camera.aspect;this.camera.setViewOffset(m,1,-this.asideX*m,this.asideY,m,1)}}const GC={name:"HoldGlintsAndEdges",uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform sampler2D tDiffuse; varying vec2 vUv; void main() { float edge = smoothstep(0.34, 0.8, length((vUv - 0.5) * vec2(1.0, 1.08))); float foot = smoothstep(0.2, 0.02, vUv.y); gl_FragColor = clamp(texture2D(tDiffuse, vUv), 0.0, 5.0); gl_FragColor.rgb *= (1.0 - edge * 0.42) * (1.0 - foot * 0.4); }"},rd={fern:{name:"a fern",up:"A fern takes root.",grown:"The fern is grown. It holds water to drink, and the snail will come to it for shelter."},harebell:{name:"harebells",up:"Harebells take root.",grown:"The harebells are out. They will set flowers in the moss around them."},stonecrop:{name:"stonecrop",up:"Stonecrop takes root.",grown:"The stonecrop is out. Your spores ripen faster now."}},VC=n=>(n-vh)/(L1-vh)*Ci,Co=[...ys.map(([n])=>({at:n-9,name:"thunder"})),...[12,18].map(n=>({at:VC(n),name:"bell"}))].sort((n,e)=>n.at-e.at);function WC(n){HR();const e=new o0,t=new Ri(50,16/9,.1,700);n.renderer.toneMappingExposure=1.02;const i=new nC(lr),r={uGrow:{value:i.texture},uFuzz:{value:An(n,3,32)},uTime:{value:0},uWet:{value:0},uHeart:{value:new Ht(0,0,0,1.7)},uRing:{value:new Ht(0,0,0,0)},uRingLight:{value:new be(0,0,0)}},s=new DC(n,e);aC(n,e,r);const o=new cC(n,e,r,i);fC(n,e);const a=tC(n,e),l=new XR(n,e),c=new xC(e,1200),u=new eC(n,e,i,r),f=new hC(n,e),h=new kC(n,e,i),p=new QR(n,e,c),m=new oC(n,e,u,c),_=new $R(n,e,c),g=new AC(n,e,c),d=new wC(n,e,i,c),v=YR(n),x=new rC(n),M=new HC(t),E=new gC,w=new BC(n.hud),y=new RR(n.hud);let S=Wo.u,C=Wo.v,R=0,I=0,D=0,H=0,N=To.start,Y=0,re=0,W=0,q=!1,G=0,Z=!1,j=0,xe=0,fe=0,F=Co[0].at,V=0;const oe=new Set;let le=0,ue=!1,Le=!1,rt=0,ze=0,Qe="",Ge=-1;const ce=new Set,me=new A,_e=new A,ge=new A,Me=new ve;let tt=[];const Ue={at:new A,kind:"snail",progress:0,strong:!0},st={at:new A,kind:"seed",progress:0,strong:!0},ot=K=>{ge.copy(K).sub(t.position);const Te=ge.length();return _e.set(1,0,0).applyQuaternion(t.quaternion),{near:We(1.25-Te/19,0,1),side:ge.dot(_e)/Math.max(1,Te)}},Ke=new JR(n,e,i,c,(K,Te,He)=>{const Xe=ot(Te);v.drip(K,Xe.near,Xe.side,He)}),O=Ke.list.map(K=>({at:K.pool,kind:"drip",progress:0,strong:!1})),mt=new zC(i,c,K=>{ot(K).near>.1&&v.play("land")}),nt=new EC(n,e,K=>{const Te=ot(K);v.robin(Te.near,Te.side)},(K,Te)=>{K.atDrip&&g.drop(K.u+(S>K.u?1.5:-1.5),K.v+.5,Te)});let dt=9;const Ce=new be,ft=(K,Te,He,Xe)=>{dt=0,Ce.setRGB(K,Te,He).multiplyScalar(Xe*(n.reducedMotion?.35:1)),r.uRing.value.set(f.group.position.x,f.group.position.y,f.group.position.z,.1)},Oe=K=>{dt+=K;const Te=dt/1.25;r.uRing.value.w=Te<1?.3+dt*6.5:0,r.uRingLight.value.copy(Ce).multiplyScalar(Te<1?(1-Te)*(1-Te):0)},Je=K=>{f.swell(.18),v.play("no"),dt>1&&ft(.16,.18,.1,.5),w.say(K,3.5,0)},P=(K,Te,He,Xe)=>K.device==="touch"?Te:K.device==="gamepad"?Xe:He,T=K=>ce.has(K)?!1:(ce.add(K),!0),J=()=>{i.clear(),u.clear(),Ke.reset(),p.reset(),h.reset(),m.reset(),c.clear(),g.reset(),d.reset(),mt.reset(),nt.reset(),y.reset(),w.clear(),ce.clear(),_.settle(),V=0,oe.clear(),xe=0,fe=0,F=Co[0].at,j=0,Z=!1,R=0,I=0,Le=!1,v.hum(0)},pe=()=>Math.round(i.area*Yr.area+u.opened*Yr.flower+Ke.awake*Yr.drip+h.sheltered*Yr.shelter+p.found*Yr.find+V*Yr.plant+mt.landed*Yr.spore+y.met*Yr.aim),he=K=>{i.spread(K.u,K.v,2.3),v.play("grown"),ue&&T(`grown ${K.kind}`)&&w.say(rd[K.kind].grown,6)},we=K=>{const Te=u.plant(K.u,K.v,2.1,s.rain>.35,j);return Te&&c.emit({x:Te.x,y:Te.y+.3,z:Te.z,vx:0,vy:.3,vz:.1,life:.9,size:.1,r:.7,g:.8,b:1.2}),Te!==null},k=(K,Te,He)=>ue&&!d.full&&g.drop(K+.8,Te-.5,He),B=()=>{let K={u:We(S+2.6,-si,si),v:0,atDrip:!1},Te=11;for(const He of Ke.list){const Xe=Math.hypot(He.place.u-S,He.place.v-C);He.awake&&Xe<Te&&(Te=Xe,K={u:He.place.u+.62,v:He.place.v,atDrip:!0})}return K.atDrip&&T("robin")&&w.say("A robin has come down to your pool. It leaves a seed when it goes.",5),K},X=(K,Te)=>{r.uTime.value+=K,o.update(K,n.quality,t.position,E.share),r.uWet.value=Qt(r.uWet.value,s.rain,s.rain>r.uWet.value?.6:.09,K),i.update(K,s.rain),s.rain>.35&&u.water(K),u.update(K,je(.93,.985,H)),Ke.update(K,s.rain),p.update(K);const He=H>.86;h.update(K,He,h.mood==="wanting"?d.fernNear(h.u,h.v,ni.snail):null)&&(h.shelter(Hi.nap,!1),v.play("shelter"),c.burst(h.at.x,h.at.y+.6,h.at.z,26,1.3,1.5,.06,1,.9,.5,.3),w.say(He?"The snail has settled under your fern for the night.":"The snail has found your fern and tucked itself in.",5)),Rn(S,me).multiplyScalar(R),xh(S,C,_e),ge.set(_e.x,_e.y,_e.z).cross(Rn(S,me)).normalize(),me.multiplyScalar(R).addScaledVector(ge,I).addScaledVector(_e,.25).normalize(),f.ripen(mt.ripe),ze=Te>.05?0:ze+K;const Xe=ze>2.5;Xe&&me.copy(t.position).sub(f.group.position).normalize().setY(me.y*.2-.75).normalize(),f.update(K,S,C,me,Te,n.reducedMotion,Xe),f.group.updateMatrixWorld(),r.uHeart.value.set(f.group.position.x,f.group.position.y,f.group.position.z,1.7),Oe(K),s.update(H,K,M.focus,t),_.update(K,(1-s.rain)*(1-s.cloud)*je(.16,.3,H)*.05),g.update(K,f.group),d.update(K,s.rain,s.gust,S,C,he,we);const bt=(1-s.rain)*(1-s.cloud*.85)*(1-s.night)*je(-.06,.1,H);mt.update(K,bt*(C>ni.high?zs.onTop:1),1+d.count("stonecrop")*ni.ripen),m.update(K,H,s.rain,s.night,S,C,t.position,d.list,k),a.update(K,s.night,.7+s.cloud*.9+s.gust*1.5,n.quality,E.share),l.update(K,{thick:s.mist,gust:s.gust,rain:s.rain,night:s.night,day:H,tint:s.horizon,quality:n.quality},t.position),s.gust>.1&&Math.random()<K*26*s.gust&&c.emit({x:t.position.x-9+Math.random()*12,y:t.position.y+(Math.random()-.4)*6,z:t.position.z-2-Math.random()*6,vx:4+Math.random()*2,vy:(Math.random()-.4)*.8,vz:-.3,life:2.6,size:.07,r:.9,g:.85,b:.62,lift:(Math.random()-.5)*.5});const wt=m.nearestBee?ot(m.nearestBee):null;v.update(K,{day:H,rain:s.rain,night:s.night,fullness:Ke.awake/lr.length,spreading:Y,gust:s.gust,bee:wt?wt.near:0,beeSide:wt?wt.side:0}),n.renderer.getDrawingBufferSize(Me),c.update(K,Me.y,t.fov)},se=()=>{J(),S=1.4,C=4.6;for(const[K,Te,He]of[[0,3,1.7],[1.4,4.6,1.9],[3.2,3.6,2.1],[5,3,1.9],[-1.8,4.4,1.5],[6.8,4.4,1.5],[2.6,6.4,1.6],[8.4,5.2,1.2],[-3.6,5.2,1.1]])i.spread(K,Te,He);for(let K=0;K<200;K+=1)i.update(.05,0);for(let K=0;K<90;K+=1)u.plant(1+(Math.random()-.3)*8,4+(Math.random()-.5)*3.5,2,!0,K%2);for(const[K,Te]of[[4.2,5.2],[1.6,2.6]])d.plant(K,Te);for(let K=0;K<60;K+=1)d.update(.5,0,0,99,99,()=>{},()=>!1);H=.1,M.reset(.75),M.distance=7,M.behindPanel=!0,M.update(0,S,C,0,!0),f.face(me.copy(t.position).setY(-2)),ze=9};let L=null,Q="",ie=0;const Re=K=>{if(E.frame(performance.now()/1e3),ie+=1,K.shadowMap.autoUpdate=!E.slowShadows,E.slowShadows&&ie%2===0&&(K.shadowMap.needsUpdate=!0),n.quality==="low"){K.render(e,t);return}K.getDrawingBufferSize(Me);const Te=E.samples(n.quality);L||(L=new _R(K,new Zn(Me.x,Me.y,{type:Kn,samples:Te})),L.setPixelRatio(1),L.addPass(new xR(e,t)),L.addPass(new P1(GC)),L.addPass(new xa(new ve(Me.x/2,Me.y/2),.2,.6,1)),L.addPass(new MR));const He=`${Me.x}x${Me.y}`;He!==Q&&(Q=He,L.setSize(Me.x,Me.y));for(const Xe of[L.renderTarget1,L.renderTarget2])Xe.samples!==Te&&(Xe.samples=Te,Xe.dispose());L.render()},ye=K=>{D>5&&le<.6&&T("move")&&w.say(P(K,"Drag the left side of the screen to creep. Drag the right side to look.","Creep with W A S D or the arrow keys. Look with the mouse.","Creep with the left stick. Look with the right."),6),D>9&&g.carried===0&&V===0&&T("seed")&&w.say("A seed has blown in on the wind. Creep over it to pick it up.",5),mt.ripe>=1&&mt.puffs===0&&T("ripe")&&w.say(`Your spore caps are ripe. ${P(K,"Tap Puff","Press Space","Press A")} and moss will start wherever a spore lands.`,7),!(w.left>0)&&(D>22&&T("moss")?w.say("Moss moves fast through moss and slowly over bare stone. Sunlight ripens your spores.",6):Ke.awake>0&&u.buds+u.opened===0&&s.rain<.2&&D>46&&T("buds")?w.say(`${P(K,"Hold Bloom","Hold the left mouse button or F","Hold the right trigger")} to set buds. They open when it rains.`,6):q&&N<.02?(q=!1,w.say("You are dry, so you creep slowly. A drip, dew, a fern or a shower will put that right.",5)):s.gust>.5&&T("gust")&&w.say("The wind is up. Spores fly further in it, and it brings seeds.",5))},U=(K,Te)=>{const He=y.update(K,Te);if(!He)return;v.play("aim"),f.swell(1),ft(.95,.7,.2,1.5);const Xe=f.group.position;c.burst(Xe.x,Xe.y+.5,Xe.z,50,2.4,1.9,.09,1.3,1,.4,.4),w.say(y.met===y.list.length?`${He} That is all four.`:He,5,2)},ee=()=>{Le=!0,ue=!1,G=Math.max(G,pe()),v.hum(0),x.clear(),M.behindPanel=!0,M.rise=.45;const K=[];h.mood==="napping"&&K.push("the snail is asleep"),u.opened>0&&K.push("the flowers have folded"),V>0&&K.push("fireflies hang over what you planted");const Te=K.pop(),He=K.length>0?`${K.join(", ")} and ${Te??""}`:Te??"",Xe=p.found===0?"":` You turned up ${p.found} lost ${p.found===1?"thing":"things"}.`;n.end({won:!0,title:"Dusk settles on the wall",reason:He?`${He.charAt(0).toUpperCase()}${He.slice(1)}.${Xe}`:`The stone gives back the warmth of the day, and the wall is a little greener.${Xe}`,results:[{label:"Aims met",value:`${y.met}/${y.list.length}`},{label:"Moss cover",value:`${Math.round(i.share*100)}%`},{label:"Drips",value:`${Ke.awake}/${lr.length}`},{label:"Flowers",value:String(u.opened)},{label:"Plants",value:String(V)},{label:"Snail naps",value:String(h.sheltered)}]})},de=K=>{const Te=_.drink(S,C);Te>0&&(N=Math.min(1,N+Te*Du.water),f.swell(.22),v.play("dew"),dt>.5&&ft(.25,.5,.6,.45)),d.fernNear(S,C,ni.drink)&&(N=Math.min(1,N+To.drip*.6*K));const He=Ke.near(S,C);if(He<0)return;const Xe=Ke.list[He];if(N=Math.min(1,N+To.drip*K),Xe.awake||(Xe.drunk=Math.min(1,Xe.drunk+K/.9),Xe.drunk<1))return;Ke.wake(He),f.swell(1),ft(.24,.72,.9,1),v.play("wake"),c.burst(Xe.pool.x,Xe.pool.y+.3,Xe.pool.z,40,1.9,1.6,.06,.7,1,.75,-.6);const bt=lr.length-Ke.awake;w.say(bt===0?"Every drip on the wall runs into you now.":Ke.awake===1?"The drip is yours, and moss will spread around it. There are more along the wall.":`Another drip. ${bt} still to find.`,5)},$=(K,Te,He,Xe)=>{if(re=Math.max(0,re-K),!Te||re>0)return;re=Xe?rr.every:rr.every*2.2;const bt=u.plant(S,C,rr.reach,Xe,j);bt?(f.swell(.25),dt>.7&&ft(.42,.62,.14,Xe?.55:.4),v.play(Xe?"bloom":"bud"),c.emit({x:bt.x,y:bt.y+.3,z:bt.z,vx:0,vy:.3,vz:.1,life:.9,size:.09,r:1,g:.95,b:.8})):He&&Je("The moss is full of flowers here. Creep on and bloom somewhere new.")},Se=()=>{if(g.carried===0){Je("You have no seed yet. The wind, the butterflies and the robin bring them.");return}const K=d.plant(S,C);if(!K){Je(d.full?"The wall has all the plants it can hold.":"No room to root just here. Creep on a little.");return}g.spend(),V+=1,oe.add(K.kind),i.spread(K.u,K.v,1),f.swell(.9),ft(.5,1,.25,1.2),v.play("plant"),T(`up ${K.kind}`)&&w.say(rd[K.kind].up,3)},Be=()=>{if(mt.ripe<1){Je(s.rain>.3?"Your spores wait for the sun to come back.":C>ni.high?"Your spores are still ripening.":"Your spores are still ripening. It goes quicker on top of the wall.");return}const K=Math.hypot(R,I)>.3,Te=K?R:Math.sin(M.yaw)>=0?1:-1,He=K?I:.05,Xe=Math.hypot(Te,He);let bt=null,wt=10.5;for(const on of Ke.list){const an=Math.hypot(on.place.u-S,on.place.v-C);on.awake||an<2||an>=wt||((on.place.u-S)*Te+(on.place.v-C)*He)/(an*Xe)<.55||(wt=an,bt=on.place)}mt.puff(S,C,Te,He,s.gust,bt),f.swell(1),ft(1,.75,.2,1.2),v.play("puff");const jt=f.group.position;c.burst(jt.x,jt.y+.7,jt.z,46,2,1.3,.08,1.2,.95,.3,.3),T("puffed")&&w.say("Away they go. Follow the new moss: it is a quick road.",4)},Ee=(K,Te,He)=>{const Xe=Math.hypot(h.u-S,h.v-C)<Hi.reach&&h.mood!=="napping";return Xe&&Te?(W=Math.min(1,W+K/Hi.hold),i.spread(h.u,h.v,.5+W*.9),W>=1&&(W=0,h.shelter(Hi.nap,!0),i.spread(h.u,h.v,1.9),f.swell(1),ft(1,.75,.35,1.2),v.play("shelter"),c.burst(h.at.x,h.at.y+.6,h.at.z,34,1.5,1.6,.06,1,.9,.5,.3),w.say(H>.86?"The snail is in for the night.":h.sheltered===1?"The snail tucks in under your leaves. When it wanders on, moss will grow in its trail.":"The snail knows you now. It tucks straight in.",5))):W=Math.max(0,W-K*2),He&&!Xe&&Je(h.mood==="napping"?"The snail is already asleep.":"The snail is not close enough. The honey mark shows where it is."),v.hum(W),Xe},pt=(K,Te,He)=>{const Xe=H>.86;return h.mood==="wanting"&&Te?`${P(K,"Hold Shelter","Hold E","Hold X")} to cover the snail`:He?`Raining: ${P(K,"hold Bloom","hold F","hold right trigger")}`:g.carried>0&&!d.full?d.hasRoom(S,C)?`${P(K,"Tap Plant","Press G","Left trigger")}: ${rd[Uu(C)].name} here`:"Find room to plant your seed":h.mood==="wanting"&&(Xe||Math.hypot(h.u-S,h.v-C)<9)&&!d.fernNear(h.u,h.v,ni.snail)?"The snail wants shelter":mt.ripe>=1&&!Xe?`${P(K,"Tap Puff","Press Space","Press A")} to send spores`:Ke.awake===0?"Creep to the drip":y.open("plants")&&g.nearest(S,C)<9?"Creep to the seed":y.open("drips")?"Spread to the next drip":Xe?"Rest as the light goes":y.open("flowers")?`${P(K,"Hold Bloom","Hold F","Hold right trigger")} to set buds`:y.open("plants")?"Look out for seeds":y.open("snail")?"Keep by the snail":"Spread, bloom, wander"},Lt=(K,Te,He)=>{D+=K,H=We(D/Ci,0,1),w.update(K),He&&M.turn(Te.look.x,Te.look.y);const Xe=M.yaw*M.over,bt=Te.move.x*Math.cos(Xe)+Te.move.y*Math.sin(Xe),wt=Te.move.y*Math.cos(Xe)-Te.move.x*Math.sin(Xe),jt=Math.min(1,Math.hypot(bt,wt)),on=jt>.05?i.at(S+bt/jt*1.3,C+wt/jt*1.3):1,an=We((on-.35)*2.6,0,1),ei=(N>.01?iu.stone:iu.dry)+s.rain*iu.rain,ba=ei+(iu.moss-ei)*an;R=Qt(R,bt*ba,5,K),I=Qt(I,wt*ba,5,K),S=We(S+R*K,-si,si),C=We(C+I*K,M0,io);const co=Math.hypot(R,I);le+=co*K;const Rs=i.spread(S,C,N>.01?1.12:.9);N=We(N-Rs*To.perArea+s.rain*To.rain*K,0,1),N>.25&&(q=!0),Y=Qt(Y,We(co*(1-an)/1.2,0,1),6,K);const Cs=s.rain>.35;de(K),$(K,Te.held("primary"),He&&Te.pressed("primary"),Cs),He&&Te.pressed("secondary")&&Se(),He&&Te.pressed("jump")&&Be();const Ra=Ee(K,Te.held("use"),He&&Te.pressed("use"));if(xe<ts.wind.length&&D>=ts.wind[xe]){const ji=xe===0;xe+=1,g.drop(ji?2.6:S+(S>0?-1:1)*(3+Math.random()*2),ji?3.7:We(C+(Math.random()-.5)*3,1.6,8),null)}g.gather(S,C)&&(f.swell(.7),ft(.9,.9,.7,.8),v.play("gather"),T("gathered")&&w.say("A seed to plant. Ferns come up low on the wall, harebells midway, stonecrop on top.",7));const Ca=p.look(S,C);if(Ca&&(f.swell(.8),ft(1,.8,.35,.9),v.play("find"),w.say(Ca.place.line,5)),D>F&&fe<Co.length&&(v.play(Co[fe].name),fe+=1,F=fe<Co.length?Co[fe].at:1/0),Cs&&!Z&&(v.play("rain"),w.say(`Rain. ${P(Te,"Hold Bloom","Hold the left mouse button or F","Hold the right trigger")} and move to open tiny flowers.`,6,2)),!Cs&&Z&&(j+=1,_.settle(),w.say(j===ys.length?"The last shower passes, with a rainbow behind it.":"The rain moves on and leaves dew on the stone.",4)),Z=Cs,H>.88&&T("dusk")&&(v.play("dusk"),w.say(h.mood==="napping"?"The light is going. Stay where you like best.":"The light is going. The snail would like somewhere to sleep.",6,2)),H>.945&&V>0&&T("fireflies")&&w.say("Fireflies are coming out over what you planted.",5),ye(Te),M.update(K,S,C,We(R/2,-1,1),!1),X(K,co),nt.update(K,D,s.rain,B),U("drips",Ke.awake),U("flowers",u.opened),U("plants",oe.size),U("snail",h.sheltered),!He)return;const Pa=pt(Te,Ra,Cs);Pa!==Qe&&(Qe=Pa,n.hud.objective(Pa)),n.hud.meter("water","Water",N),n.hud.meter("spores","Spores",mt.ripe),y.show(H,g.carried);const pr=Ke.list.map((ji,mr)=>(O[mr].progress=ji.awake?0:ji.drunk,O[mr])).filter((ji,mr)=>!Ke.list[mr].awake).sort((ji,mr)=>ji.at.distanceToSquared(f.group.position)-mr.at.distanceToSquared(f.group.position)).slice(0,2);pr.length>0&&(pr[0].strong=!0),pr.length>1&&(pr[1].strong=!1),!d.full&&g.nearest(S,C)<14&&(st.at.copy(g.spot),st.at.y+=.35,pr.unshift(st)),Ue.at.copy(h.at),Ue.at.y+=.7,Ue.progress=W,Ue.strong=h.mood==="wanting"||Ra,tt=h.mood==="napping"?pr:[Ue,...pr],x.draw(H,tt,t)},Ft={scene:e,camera:t,render:Re,start(){J(),S=Wo.u,C=Wo.v,D=0,H=0,N=To.start,Y=0,re=0,W=0,le=0,q=!0,G=0,Qe="",Ge=-1,dt=9,ue=!0,E.again(),r.uWet.value=0,i.spread(S,C,1.5);for(let K=0;K<60;K+=1)i.update(.05,0);M.distance=7.4,M.behindPanel=!1,M.rise=.41,M.reset(.5),M.update(0,S,C,0,!0),f.face(me.copy(t.position).setY(-2)),ze=9,w.say(`First light. ${as.drips} drips, ${as.flowers} flowers, ${as.plants} kinds of plant and ${as.snail} sleeps for the snail would make a good day. None of it is a must.`,7)},update(K,Te){if(!ue)return;const He=performance.now()/1e3,Xe=Ge<0?K:He-Ge;Ge=He;let bt=K>.0499&&Xe<1?We(Xe-K,0,.35):0;for(Lt(K,Te,!0);bt>.01&&D<Ci;){const wt=Math.min(.05,bt);bt-=wt,Lt(wt,Te,!1)}G=Math.max(G,pe()),D>=Ci&&ee()},resize(){M.update(0,S,C,0,!0),t.updateMatrixWorld(),ue&&x.draw(H,tt,t)},idle(K){ue=!1,M.behindPanel=!0,rt+=K,Y=0,R=0,I=0,Le?M.distance=Math.min(12,M.distance+K*.35):(M.yaw=.75+Math.sin(rt*.09)*.14,H=.1+Math.sin(rt*.05)*.02),M.update(K,S,C,0,!1),X(K,0)},snapshot(){const K=g.nearest(S,C)<1/0;return{score:G,progress:H*(ue||Le?1:0),health:1,stats:{water:Math.round(N*100)/100,spores:Math.round(mt.ripe*100)/100,dripsReached:Ke.awake,flowersOpened:u.opened,buds:u.buds,seedsCarried:g.carried,seedsLying:g.lying,planted:V,ferns:d.count("fern"),harebells:d.count("harebell"),stonecrops:d.count("stonecrop"),puffs:mt.puffs,sporesLanded:mt.landed,aimsMet:y.met,snailSheltered:h.sheltered,snailWants:h.mood==="wanting"?1:0,thingsFound:p.found,wallCovered:Math.round(i.share*1e3)/1e3,butterflies:m.visiting,robin:nt.mood==="here"?1:0,raining:s.rain>.35?1:0,along:Math.round(S*100)/100,height:Math.round(C*100)/100,snailAlong:Math.round(h.u*100)/100,snailHeight:Math.round(h.v*100)/100,seedAlong:K?Math.round(g.nearU*100)/100:0,seedHeight:K?Math.round(g.nearV*100)/100:0,daySeconds:Math.round(D)}}}};return se(),Ft}const XC={title:"Moss",tagline:"One day on an old stone wall",briefing:"You are a patch of moss. Spread slowly toward the drips, bloom tiny flowers when it rains, plant the seeds that blow in, and shelter a snail. The day runs from dawn to dusk, and nothing can go wrong.",theme:{accent:"#a9d65c",ink:"#f6f3e6",surface:"#141a10"},actions:{primary:"Bloom",secondary:"Plant",jump:"Puff",use:"Shelter"},setup:WC},qC=["primary","secondary","jump","dash","use"],v_=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],__={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},cu={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},YC={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},sd=56,$C=.16;class KC{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,sd);this.stickVector={x:s/a*(l/sd),y:-o/a*(l/sd)};const c=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-c.left,y:this.stickOrigin.y-c.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var h,p;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const m of t)cu[m]&&a.add(cu[m]);for(const m of this.tapped)cu[m]&&a.add(cu[m]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let c=!1;for(const m of l){if(!m||!m.connected)continue;const _=E=>Math.abs(m.axes[E]??0)>$C?m.axes[E]:0,g=_(0),d=_(1),v=_(2),x=_(3);let M=g!==0||d!==0||v!==0||x!==0;i+=g,r-=d,s+=v*2.6*e,o-=x*1.8*e;for(const[E,w]of Object.entries(YC))(h=m.buttons[Number(E)])!=null&&h.pressed&&(a.add(w),M=!0);(p=m.buttons[9])!=null&&p.pressed&&(c=!0),M&&(this.device="gamepad")}c&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=c;const u=Math.hypot(i,r);u>1&&(i/=u,r/=u);const f=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*f,y:o*f*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const ZC=[],od={items:ZC},x_=od==null?void 0:od.items,E0=(Array.isArray(x_)?x_:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),JC=new Set(E0.map(n=>n.id)),y_=E0.some(n=>n.kind==="coin"),uu={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},QC={low:1,medium:1.5,high:2},jC={low:1e6,medium:16e5,high:16e5},Kp=new Set,Vn=n=>(n&&Kp.size<4e3&&Kp.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...Kp],writable:!1,configurable:!1});function De(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function eP(n,e){var ye;await uM();let t={...uu},i={},r=0;try{const U=JSON.parse(Ln.loadSaved()||"{}");if(U&&typeof U=="object"){const ee=U.settings||{};t={volume:typeof ee.volume=="number"?Math.min(1,Math.max(0,ee.volume)):uu.volume,sensitivity:typeof ee.sensitivity=="number"?Math.min(3,Math.max(.2,ee.sensitivity)):uu.sensitivity,invertY:ee.invertY===!0,quality:["low","medium","high"].includes(ee.quality)?ee.quality:uu.quality,reducedMotion:typeof ee.reducedMotion=="boolean"?ee.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},U.store&&typeof U.store=="object"&&(i=U.store),typeof U.best=="number"&&Number.isFinite(U.best)&&(r=Math.max(0,Math.floor(U.best)))}}catch{}const s=()=>Ln.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),c=De("canvas",{id:"toki-view",tabindex:0}),u=De("canvas",{id:"toki-hud-canvas"}),f=De("div",{class:"toki-objective"}),h=De("div",{class:"toki-meters"}),p=De("div",{class:"toki-counters"}),m=De("div",{class:"toki-say",role:"status"}),_=De("div",{class:"toki-crosshair",hidden:!0}),g=De("div",{class:"toki-say-room"},[m]),d=De("div",{id:"toki-hud"},[f,h,p,g,_]),v=De("div",{class:"toki-safe"}),x=De("div",{class:"toki-stick",hidden:!0},[De("div",{class:"toki-knob"})]),M=De("div",{class:"toki-touch-buttons",hidden:!0}),E=De("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>ot()}),w=De("div",{id:"toki-screen",hidden:!0}),y=De("div",{id:"toki-shell"},[c,u,d,x,M,E,w,v]);y.style.setProperty("--accent",n.theme.accent),y.style.setProperty("--ink",n.theme.ink),y.style.setProperty("--surface",n.theme.surface),e.replaceChildren(y),document.title=n.title;const S=new dR({canvas:c,antialias:t.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=t.quality!=="low",S.shadowMap.type=Oy,S.toneMapping=zh,S.info.autoReset=!1;let C=1,R=0,I=!1;const D=()=>{const U=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),ee=Math.sqrt(jC[t.quality]/U),de=Math.min(window.devicePixelRatio||1,QC[t.quality],ee)*C;Math.abs(de-S.getPixelRatio())>.01&&S.setPixelRatio(de)};D();const H=new AudioContext,N=H.createGain(),Y=H.createAnalyser();Y.fftSize=512,N.gain.value=t.volume,N.connect(Y),Y.connect(H.destination);const re=new Float32Array(Y.fftSize);let W=0;const q=new Map,G=new Map;let Z=0,j=null,xe=!1;const fe=[],F=()=>{const U=y.getBoundingClientRect(),ee=e.clientWidth||1,de=e.clientHeight||1,$=an=>{const ei=an.getBoundingClientRect();return ei.width<1||ei.height<1?null:Object.freeze({left:Math.floor(ei.left-U.left),top:Math.floor(ei.top-U.top),right:Math.ceil(ei.right-U.left),bottom:Math.ceil(ei.bottom-U.top)})},Se=window.getComputedStyle(v),Be=an=>Math.max(0,Math.round(parseFloat(an)||0)),Ee=Object.freeze({top:Be(Se.paddingTop),right:Be(Se.paddingRight),bottom:Be(Se.paddingBottom),left:Be(Se.paddingLeft)}),pt=window.getComputedStyle(y).getPropertyValue("--toki-shape").trim(),Lt=$(f),Ft=$(h),K=$(p),Te=$(g),He=$(M),Xe=$(E);let bt=Ee.left,wt=Ee.top,jt=ee-Ee.right,on=de-Ee.bottom;for(const an of[Lt,Xe,K,Ft,Te])an&&(an.top+an.bottom<de?wt=Math.max(wt,an.bottom):on=Math.min(on,an.top));return He&&He.top<on&&He.bottom>wt&&((He.left-bt)*(on-wt)>=(jt-bt)*(He.top-wt)?jt=Math.min(jt,He.left):on=He.top),jt=Math.max(bt,jt),on=Math.max(wt,on),Object.freeze({width:ee,height:de,shape:pt==="upright"||pt==="short"?pt:"wide",touch:!E.hidden,inset:Ee,objective:Lt,meters:Ft,counters:K,say:Te,actions:He,pause:Xe,free:Object.freeze({left:bt,top:wt,right:jt,bottom:on})})},V={layout(){return j??(j=F())},onLayout(U){typeof U=="function"&&fe.length<8&&fe.push(U)},objective(U){f.textContent!==U&&(j=null),f.textContent=Vn(U),f.hidden=!U},meter(U,ee,de){let $=q.get(U);if(de===null){$==null||$.row.remove(),q.delete(U),j=null;return}if(!$){j=null;const Se=De("div",{class:"toki-meter-fill"}),Be=De("div",{class:"toki-meter"},[De("span",{text:Vn(ee)}),De("div",{class:"toki-meter-track"},[Se])]);h.append(Be),$={row:Be,fill:Se},q.set(U,$)}$.fill.style.width=`${Math.round(Math.min(1,Math.max(0,de))*100)}%`},counter(U,ee,de){let $=G.get(U);if(de===null){$==null||$.row.remove(),G.delete(U),j=null;return}if(!$){j=null;const Se=De("strong"),Be=De("div",{class:"toki-counter"},[De("span",{text:Vn(ee)}),Se]);p.append(Be),$={row:Be,value:Se},G.set(U,$)}$.value.textContent!==de&&(($.value.textContent||"").length!==de.length&&(j=null),$.value.textContent=Vn(de))},say(U,ee=4){m.textContent=Vn(U),m.hidden=!U,j=null,window.clearTimeout(Z),U&&(Z=window.setTimeout(()=>{m.hidden=!0,j=null},ee*1e3))},crosshair(U){_.hidden=!U},canvas:u},oe=()=>{var U;V.objective("");for(const ee of[...q.keys()])V.meter(ee,"",null);for(const ee of[...G.keys()])V.counter(ee,"",null);V.say(""),V.crosshair(!1),(U=u.getContext("2d"))==null||U.clearRect(0,0,u.width,u.height)};let le=a?"preview":"title",ue=!1,Le={title:"",reason:"",results:[],newBest:!1};const rt=(U,ee)=>typeof U=="string"||typeof U=="number"?String(U).replace(/\s+/g," ").trim().slice(0,ee):"",ze={renderer:S,audio:{ctx:H,out:N},hud:V,owns:U=>JC.has(U)&&Ln.owns(U),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(U,ee){const de=document.createElement("canvas");return de.width=Math.max(1,Math.min(4096,Math.floor(U))),de.height=Math.max(1,Math.min(4096,Math.floor(ee))),de},end(U){if(le!=="playing")return;le="ended",ue=!!(U!=null&&U.won),Ge.releaseAll(),_e();const ee=Math.max(0,Math.floor(ge.snapshot().score||0)),de=(Array.isArray(U==null?void 0:U.results)?U.results:[]).slice(0,6).map(Se=>({label:rt(Se==null?void 0:Se.label,24),value:rt(Se==null?void 0:Se.value,24)})).filter(Se=>Se.label&&Se.value),$=ee>r;$&&(r=ee,s()),Le={title:rt(U==null?void 0:U.title,40),reason:rt(U==null?void 0:U.reason,160),results:de,newBest:$},Ln.gameOver(ee,ue),pe("ended")},store:{get:U=>i[U],set(U,ee){U.length>32||Object.keys(i).length>=16&&!(U in i)||(i[U]=typeof ee=="string"?ee.slice(0,120):ee,s())}}};if(a){const U=(o.get("preview")||"").split(",").filter(Boolean);Ln.setOwnedForPreview(U),d.hidden=!0;const ee=new o0;ee.background=new be(1645345),ee.add(new v1(14673663,2105898,1.1));const de=new qp(16777215,2.4);de.position.set(3,5,4),de.castShadow=!0,ee.add(de);const $=new qp(10467327,1.2);$.position.set(-4,2,-3),ee.add($);const Se=new Pe(new rc(1.6,48),new at({color:2369070,roughness:.9}));Se.rotation.x=-Math.PI/2,Se.receiveShadow=!0,ee.add(Se);const Be=n.preview?n.preview(ze,U):new Dt,Ee=new zr().setFromObject(Be),pt=Ee.getSize(new A),Lt=Ee.getCenter(new A),Ft=1.5/Math.max(pt.x,pt.y,pt.z,.001),K=new Dt;Be.position.sub(Lt),K.add(Be),K.scale.setScalar(Ft),K.position.y=pt.y*Ft/2+.02,ee.add(K);const Te=new Ri(38,1,.1,50);Te.position.set(2.1,1.5,2.6),Te.lookAt(0,.7,0);const He=()=>{const wt=e.clientWidth||1,jt=e.clientHeight||1;S.setSize(wt,jt,!1),Te.aspect=wt/jt,Te.updateProjectionMatrix()};new ResizeObserver(He).observe(e),He();let Xe=0;const bt=wt=>{l||(K.rotation.y=wt*6e-4),S.info.reset(),S.render(ee,Te),Xe+=1,Ln.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Xe,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,look:du,audioPeak:0,camera:[Te.position.x,Te.position.y,Te.position.z],yaw:0,pitch:0,device:"keyboard"}),Xe===3&&Ln.ready(),window.requestAnimationFrame(bt)};window.requestAnimationFrame(bt);return}const Qe=qC.filter(U=>typeof n.actions[U]=="string"),Ge=new KC({surface:c,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{le==="playing"?ot():le==="paused"&&nt==="pause"&&Ke()},onTouch:()=>{dt=!0,Ce()},onStick:U=>{x.hidden=!U,U&&(x.style.left=`${U.x}px`,x.style.top=`${U.y}px`,x.firstElementChild.style.transform=`translate(${U.dx}px, ${U.dy}px)`)}});for(const U of Qe){const ee=De("button",{type:"button",class:`toki-touch toki-touch-${U}`,text:Vn(n.actions[U])}),de=$=>Se=>{Se.preventDefault(),Ge.setTouchAction(U,$)};ee.addEventListener("pointerdown",de(!0));for(const $ of["pointerup","pointercancel","pointerleave"])ee.addEventListener($,de(!1));M.append(ee)}let ce=!1;const me=()=>{var U;if(Ge.device==="keyboard")try{const ee=c.requestPointerLock();(U=ee==null?void 0:ee.catch)==null||U.call(ee,()=>{})}catch{}},_e=()=>{document.pointerLockElement&&document.exitPointerLock(),ce=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===c?ce=!0:ce&&le==="playing"&&(ce=!1,ot())}),document.addEventListener("visibilitychange",()=>{document.hidden&&le==="playing"&&ot()}),c.addEventListener("pointerdown",U=>{window.focus(),le==="playing"&&U.pointerType==="mouse"&&me()});const ge=n.setup(ze),Me={};for(const U of n.options||[])Me[U.id]=((ye=U.choices[0])==null?void 0:ye.id)??"";let tt=0,Ue=0;const st=()=>{oe(),Ge.releaseAll(),ge.start({...Me}),tt=0,Ue=0,W=0,le="playing",pe(null),H.resume(),Ln.gameplayStart(),me(),I=!1,R=0},ot=()=>{le==="playing"&&(le="paused",Ge.releaseAll(),_e(),H.suspend(),pe("pause"))},Ke=()=>{le==="paused"&&(le="playing",pe(null),H.resume(),me())},O=()=>{oe(),le="title",H.resume(),pe("title")};Ln.onPause(()=>ot()),Ln.onContinue(()=>{le!=="ended"||ue||!y_||!ge.resume||(Ge.releaseAll(),ge.resume(),le="playing",pe(null),H.resume())}),window.addEventListener("keydown",U=>{U.code!=="Enter"||U.repeat||nt!=="title"&&nt!=="ended"&&nt!=="pause"||(U.preventDefault(),nt==="pause"?Ke():st())});const mt=U=>{var ee;U&&(window.parent===window||(ee=navigator.userActivation)!=null&&ee.hasBeenActive)&&U.focus({preventScroll:!0})};let nt=null,dt=!1;function Ce(){const U=dt&&nt===null;M.hidden===U&&(j=null,xe=!0),M.hidden=!U,E.hidden=!U}let ft="title";const Oe=(U,ee,de,$=!1)=>De("button",{id:U,type:"button",class:$?"toki-button toki-primary":"toki-button",text:ee,onclick:de}),Je=(U,ee,de,$)=>De("div",{class:"toki-field"},[De("span",{class:"toki-label",text:U}),De("div",{class:"toki-segmented",role:"group","aria-label":U},ee.map(Se=>De("button",{type:"button",class:"toki-segment","aria-pressed":String(de()===Se.id),text:Se.label,onclick:()=>{$(Se.id),pe(nt)}})))]),P=(U,ee,de,$,Se,Be)=>{const Ee=De("input",{type:"range",min:ee,max:de,step:$,value:Se,"aria-label":U,oninput:()=>{Be(Number(Ee.value)),s()}});return De("label",{class:"toki-field"},[De("span",{class:"toki-label",text:U}),Ee])},T=(U,ee,de)=>{const $=De("input",{type:"checkbox","aria-label":U,oninput:()=>{de($.checked),s()}});return $.checked=ee,De("label",{class:"toki-field toki-toggle"},[De("span",{class:"toki-label",text:U}),$])},J=()=>E0.length>0&&Ln.hasStore()?Oe("toki-store","Store",()=>Ln.openStore()):null;function pe(U){if(nt=U,Ce(),w.hidden=U===null,w.dataset.screen=U??"",d.hidden=le!=="playing"&&le!=="paused",j=null,U===null){w.replaceChildren(),mt(c);return}let ee;if(U==="title")ee=De("div",{class:"toki-panel toki-title"},[De("h1",{text:Vn(n.title)}),De("p",{class:"toki-tagline",text:Vn(n.tagline)}),De("p",{class:"toki-briefing",text:Vn(n.briefing)}),...(n.options||[]).map(de=>Je(Vn(de.label),de.choices.map($=>({id:$.id,label:Vn($.label)})),()=>Me[de.id],$=>{Me[de.id]=$})),De("div",{class:"toki-row"},[Oe("toki-play","Play",st,!0),J(),Oe("toki-settings","Settings",()=>{ft="title",pe("settings")}),Oe("toki-controls","Controls",()=>{ft="title",pe("controls")})])]);else if(U==="pause")ee=De("div",{class:"toki-panel"},[De("h2",{text:"Paused"}),De("div",{class:"toki-column"},[Oe("toki-resume","Resume",Ke,!0),J(),Oe("toki-settings","Settings",()=>{ft="pause",pe("settings")}),Oe("toki-controls","Controls",()=>{ft="pause",pe("controls")}),Oe("toki-restart","Restart",st),Oe("toki-title","Quit to title",O)])]);else if(U==="ended"){const de=Math.max(0,Math.floor(ge.snapshot().score||0)),$=Se=>Se.toLocaleString("en-US");ee=De("div",{class:`toki-panel toki-ended ${ue?"toki-won":"toki-lost"}`},[De("p",{class:"toki-tagline",text:ue?"Run complete":"Run over"}),De("h2",{text:Vn(Le.title)||(ue?"You made it":"Not this time")}),Le.reason?De("p",{class:"toki-briefing",text:Vn(Le.reason)}):null,De("div",{class:"toki-scoreline"},[De("div",{class:"toki-score"},[De("span",{class:"toki-label",text:"Score"}),De("strong",{text:$(de)})]),De("div",{class:"toki-score toki-best"},[De("span",{class:"toki-label",text:Le.newBest?"New best":"Best"}),De("strong",{text:$(Math.max(r,de))})])]),Le.results.length?De("dl",{class:"toki-results"},Le.results.flatMap(Se=>[De("dt",{text:Vn(Se.label)}),De("dd",{text:Vn(Se.value)})])):null,De("div",{class:"toki-row"},[Oe("toki-again","Play again",st,!0),!ue&&y_&&ge.resume&&Ln.hasContinue()?Oe("toki-continue","Continue",()=>Ln.offerContinue()):null,J(),Oe("toki-title","Title",O)])])}else if(U==="settings")ee=De("div",{class:"toki-panel"},[De("h2",{text:"Settings"}),P("Volume",0,1,.05,t.volume,de=>{t.volume=de,N.gain.value=de}),P("Look sensitivity",.2,3,.1,t.sensitivity,de=>{t.sensitivity=de}),T("Invert look up and down",t.invertY,de=>{t.invertY=de}),Je("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,de=>{t.quality=de,S.shadowMap.enabled=de!=="low",C=1,I=!1,R=0,D(),s()}),T("Reduce motion",t.reducedMotion,de=>{t.reducedMotion=de}),De("div",{class:"toki-row"},[Oe("toki-back","Back",()=>pe(ft),!0)])]);else{const de=[["Move",v_[0][1],"Left stick"],["Look",v_[1][1],"Right stick"],...Qe.map($=>[n.actions[$],__[$].keyboard,__[$].controller]),["Pause","Esc or P","Start"]];ee=De("div",{class:"toki-panel"},[De("h2",{text:"Controls"}),De("table",{class:"toki-table"},[De("thead",{},[De("tr",{},[De("th",{text:""}),De("th",{text:"Keyboard and mouse"}),De("th",{text:"Controller"})])]),De("tbody",{},de.map(([$,Se,Be])=>De("tr",{},[De("th",{text:$}),De("td",{text:Se}),De("td",{text:Be})])))]),De("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),De("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),De("div",{class:"toki-row"},[Oe("toki-back","Back",()=>pe(ft),!0)])])}w.replaceChildren(ee),w.scrollTop=0,mt(ee.querySelector(".toki-primary"))}const he=()=>{var de;const U=e.clientWidth||1,ee=e.clientHeight||1;D(),S.setSize(U,ee,!1),ge.camera.aspect=U/ee,ge.camera.updateProjectionMatrix(),u.width=U,u.height=ee,j=null,xe=!0,(de=ge.resize)==null||de.call(ge,U,ee)};new ResizeObserver(he).observe(e),he();const we=new A,k=new A;let B=du;const X=()=>{const U=ge.scene,ee={...du,environment:U.environment!==null,fog:U.fog!==null,post:typeof ge.render=="function"};return U.traverseVisible(de=>{if(de instanceof v0){ee.lights+=1,de.castShadow&&(ee.shadowLights+=1);return}if(!(de instanceof Pe))return;ee.meshes+=1,de.castShadow&&(ee.casters+=1);const $=Array.isArray(de.material)?de.material[0]:de.material;$&&($ instanceof at?(ee.lit+=1,($.map||$.bumpMap||$.normalMap||$.roughnessMap)&&(ee.textured+=1),($.bumpMap||$.normalMap)&&(ee.relief+=1),(ee.environment||$.envMap)&&(ee.reflecting+=1)):$ instanceof hT||$ instanceof uT||$ instanceof wv?(ee.lit+=1,($.map||$.bumpMap||$.normalMap)&&(ee.textured+=1),($.bumpMap||$.normalMap)&&(ee.relief+=1),!($ instanceof wv)&&$.envMap&&(ee.reflecting+=1)):$ instanceof pa?ee.unlit+=1:ee.custom+=1)}),ee},se=[];let L=performance.now(),Q=0,ie=0;const Re=U=>{var Lt;const ee=(U-L)/1e3;L=U;const de=Math.min(Math.max(ee,0),1/20);if(ie+=1,xe){xe=!1;const Ft=V.layout();for(const K of fe)K(Ft)}le==="playing"?(Ge.beginFrame(de),ge.update(de,Ge),tt+=1,Ue+=de):(le==="title"||le==="ended")&&((Lt=ge.idle)==null||Lt.call(ge,de)),S.info.reset(),ge.render?ge.render(S):S.render(ge.scene,ge.camera);const $=ee>.25;le!=="paused"&&!$&&(se.push(ee),se.length>90&&se.shift());const Se=se.reduce((Ft,K)=>Ft+K,0)/Math.max(1,se.length),Be=Se>0?1/Se:0;if(ie%6===0&&H.state==="running"){Y.getFloatTimeDomainData(re);let Ft=0;for(let K=0;K<re.length;K+=1)Ft+=re[K]*re[K];W=Math.max(W,Math.sqrt(Ft/re.length))}if($)Q=0;else if(le!=="paused"&&se.length>=45&&!I){if(R>0)Be<R*1.1&&(I=!0,C=1,D(),se.length=0),R=0,Q=0;else if(Q=Be<50?Q+ee:0,Q>1.5&&C>.5){const Ft=C===1;Ft&&(R=Be),C=Math.max(.5,C*(Ft?.7:.85)),D(),Q=0,se.length=0}}(ie===2||ie%60===0)&&(B=X());const Ee=ge.snapshot();ge.camera.getWorldPosition(k),ge.camera.getWorldDirection(we);const pt={phase:le,score:Math.max(0,Math.floor(Ee.score||0)),progress:Math.min(1,Math.max(0,Ee.progress||0)),health:Math.min(1,Math.max(0,Ee.health??1)),stats:Ee.stats||{},tick:tt,runSeconds:Ue,fps:Be,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,look:B,audioPeak:W,camera:[k.x,k.y,k.z],yaw:Math.atan2(we.x,we.z),pitch:Math.asin(Math.max(-1,Math.min(1,we.y))),device:Ge.device};Ln.report(pt),ie===2&&Ln.ready(),window.requestAnimationFrame(Re)};pe("title"),window.requestAnimationFrame(Re)}function tP(){const n=al.useRef(null),e=al.useRef(!1);return al.useEffect(()=>{e.current||!n.current||(e.current=!0,eP(XC,n.current))},[]),I_.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}Fy(document.getElementById("root")).render(I_.jsx(tP,{}));
