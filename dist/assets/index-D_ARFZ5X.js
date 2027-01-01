(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var Jv={exports:{}},Yu={},Qv={exports:{}},lt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rl=Symbol.for("react.element"),xM=Symbol.for("react.portal"),yM=Symbol.for("react.fragment"),MM=Symbol.for("react.strict_mode"),SM=Symbol.for("react.profiler"),wM=Symbol.for("react.provider"),EM=Symbol.for("react.context"),TM=Symbol.for("react.forward_ref"),AM=Symbol.for("react.suspense"),bM=Symbol.for("react.memo"),RM=Symbol.for("react.lazy"),c0=Symbol.iterator;function CM(n){return n===null||typeof n!="object"?null:(n=c0&&n[c0]||n["@@iterator"],typeof n=="function"?n:null)}var jv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},e_=Object.assign,t_={};function $o(n,e,t){this.props=n,this.context=e,this.refs=t_,this.updater=t||jv}$o.prototype.isReactComponent={};$o.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};$o.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function n_(){}n_.prototype=$o.prototype;function Sp(n,e,t){this.props=n,this.context=e,this.refs=t_,this.updater=t||jv}var wp=Sp.prototype=new n_;wp.constructor=Sp;e_(wp,$o.prototype);wp.isPureReactComponent=!0;var u0=Array.isArray,i_=Object.prototype.hasOwnProperty,Ep={current:null},r_={key:!0,ref:!0,__self:!0,__source:!0};function s_(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)i_.call(e,i)&&!r_.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:Rl,type:n,key:s,ref:o,props:r,_owner:Ep.current}}function PM(n,e){return{$$typeof:Rl,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function Tp(n){return typeof n=="object"&&n!==null&&n.$$typeof===Rl}function LM(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var h0=/\/+/g;function gh(n,e){return typeof n=="object"&&n!==null&&n.key!=null?LM(""+n.key):e.toString(36)}function Oc(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case Rl:case xM:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+gh(o,0):i,u0(r)?(t="",n!=null&&(t=n.replace(h0,"$&/")+"/"),Oc(r,e,t,"",function(c){return c})):r!=null&&(Tp(r)&&(r=PM(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(h0,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",u0(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+gh(s,a);o+=Oc(s,e,t,l,r)}else if(l=CM(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+gh(s,a++),o+=Oc(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Fl(n,e,t){if(n==null)return n;var i=[],r=0;return Oc(n,i,"","",function(s){return e.call(t,s,r++)}),i}function IM(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Bn={current:null},kc={transition:null},NM={ReactCurrentDispatcher:Bn,ReactCurrentBatchConfig:kc,ReactCurrentOwner:Ep};function o_(){throw Error("act(...) is not supported in production builds of React.")}lt.Children={map:Fl,forEach:function(n,e,t){Fl(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return Fl(n,function(){e++}),e},toArray:function(n){return Fl(n,function(e){return e})||[]},only:function(n){if(!Tp(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};lt.Component=$o;lt.Fragment=yM;lt.Profiler=SM;lt.PureComponent=Sp;lt.StrictMode=MM;lt.Suspense=AM;lt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=NM;lt.act=o_;lt.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=e_({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Ep.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)i_.call(e,l)&&!r_.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:Rl,type:n.type,key:r,ref:s,props:i,_owner:o}};lt.createContext=function(n){return n={$$typeof:EM,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:wM,_context:n},n.Consumer=n};lt.createElement=s_;lt.createFactory=function(n){var e=s_.bind(null,n);return e.type=n,e};lt.createRef=function(){return{current:null}};lt.forwardRef=function(n){return{$$typeof:TM,render:n}};lt.isValidElement=Tp;lt.lazy=function(n){return{$$typeof:RM,_payload:{_status:-1,_result:n},_init:IM}};lt.memo=function(n,e){return{$$typeof:bM,type:n,compare:e===void 0?null:e}};lt.startTransition=function(n){var e=kc.transition;kc.transition={};try{n()}finally{kc.transition=e}};lt.unstable_act=o_;lt.useCallback=function(n,e){return Bn.current.useCallback(n,e)};lt.useContext=function(n){return Bn.current.useContext(n)};lt.useDebugValue=function(){};lt.useDeferredValue=function(n){return Bn.current.useDeferredValue(n)};lt.useEffect=function(n,e){return Bn.current.useEffect(n,e)};lt.useId=function(){return Bn.current.useId()};lt.useImperativeHandle=function(n,e,t){return Bn.current.useImperativeHandle(n,e,t)};lt.useInsertionEffect=function(n,e){return Bn.current.useInsertionEffect(n,e)};lt.useLayoutEffect=function(n,e){return Bn.current.useLayoutEffect(n,e)};lt.useMemo=function(n,e){return Bn.current.useMemo(n,e)};lt.useReducer=function(n,e,t){return Bn.current.useReducer(n,e,t)};lt.useRef=function(n){return Bn.current.useRef(n)};lt.useState=function(n){return Bn.current.useState(n)};lt.useSyncExternalStore=function(n,e,t){return Bn.current.useSyncExternalStore(n,e,t)};lt.useTransition=function(){return Bn.current.useTransition()};lt.version="18.3.1";Qv.exports=lt;var Na=Qv.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var DM=Na,UM=Symbol.for("react.element"),FM=Symbol.for("react.fragment"),OM=Object.prototype.hasOwnProperty,kM=DM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,zM={key:!0,ref:!0,__self:!0,__source:!0};function a_(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)OM.call(e,i)&&!zM.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:UM,type:n,key:s,ref:o,props:r,_owner:kM.current}}Yu.Fragment=FM;Yu.jsx=a_;Yu.jsxs=a_;Jv.exports=Yu;var l_=Jv.exports;const zc={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},BM="arcade-sdk",HM="arcade-host",c_=2,Lf=/^[a-z][a-z0-9-]{1,23}$/,u_=4096;let Bc={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:zc,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},f0=!1,If=new Set,Nf="",Df=null,Da=!1,Uf=null,wa=!1,Hc="",Ea=null;function ms(n){window.parent!==window&&window.parent.postMessage({ns:BM,v:c_,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==HM||e.v!==c_||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(If=new Set(e.owned.filter(t=>typeof t=="string"&&Lf.test(t))),typeof e.saved=="string"&&e.saved.length<=u_&&(Nf=e.saved),wa=e.store===!0,Hc=typeof e.coin=="string"&&Lf.test(e.coin)?e.coin:"",Ea==null||Ea(),Ea=null):e.type==="continue"&&Da&&Df?(Da=!1,Df()):e.type==="pause"&&Uf&&Uf())});function GM(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);Ea=()=>{window.clearTimeout(t),e()},ms({type:"hello"})})}const yn={ready(){f0||(f0=!0,ms({type:"ready"}))},gameplayStart(){Da=!1,ms({type:"gameplayStart"})},gameOver(n,e){Da=!e,ms({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){Bc=n},owns(n){return If.has(n)},setOwnedForPreview(n){If=new Set(n.filter(e=>Lf.test(e)))},onContinue(n){Df=n},onPause(n){Uf=n},hasStore(){return wa},hasContinue(){return wa&&Hc!==""},openStore(){wa&&ms({type:"store"})},offerContinue(){wa&&Hc&&Da&&ms({type:"store",item:Hc})},loadSaved(){return Nf},save(n){n.length>u_||(Nf=n,ms({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...Bc,stats:{...Bc.stats},camera:[...Bc.camera]}),writable:!1,configurable:!1});var h_={exports:{}},li={},f_={exports:{}},d_={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(V,H){var $=V.length;V.push(H);e:for(;0<$;){var Q=$-1>>>1,de=V[Q];if(0<r(de,H))V[Q]=H,V[$]=de,$=Q;else break e}}function t(V){return V.length===0?null:V[0]}function i(V){if(V.length===0)return null;var H=V[0],$=V.pop();if($!==H){V[0]=$;e:for(var Q=0,de=V.length,Ce=de>>>1;Q<Ce;){var ee=2*(Q+1)-1,fe=V[ee],Te=ee+1,pe=V[Te];if(0>r(fe,$))Te<de&&0>r(pe,fe)?(V[Q]=pe,V[Te]=$,Q=Te):(V[Q]=fe,V[ee]=$,Q=ee);else if(Te<de&&0>r(pe,$))V[Q]=pe,V[Te]=$,Q=Te;else break e}}return H}function r(V,H){var $=V.sortIndex-H.sortIndex;return $!==0?$:V.id-H.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],c=[],u=1,h=null,f=3,p=!1,m=!1,M=!1,v=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function x(V){for(var H=t(c);H!==null;){if(H.callback===null)i(c);else if(H.startTime<=V)i(c),H.sortIndex=H.expirationTime,e(l,H);else break;H=t(c)}}function y(V){if(M=!1,x(V),!m)if(t(l)!==null)m=!0,W(T);else{var H=t(c);H!==null&&G(y,H.startTime-V)}}function T(V,H){m=!1,M&&(M=!1,d(S),S=-1),p=!0;var $=f;try{for(x(H),h=t(l);h!==null&&(!(h.expirationTime>H)||V&&!I());){var Q=h.callback;if(typeof Q=="function"){h.callback=null,f=h.priorityLevel;var de=Q(h.expirationTime<=H);H=n.unstable_now(),typeof de=="function"?h.callback=de:h===t(l)&&i(l),x(H)}else i(l);h=t(l)}if(h!==null)var Ce=!0;else{var ee=t(c);ee!==null&&G(y,ee.startTime-H),Ce=!1}return Ce}finally{h=null,f=$,p=!1}}var E=!1,_=null,S=-1,P=5,b=-1;function I(){return!(n.unstable_now()-b<P)}function N(){if(_!==null){var V=n.unstable_now();b=V;var H=!0;try{H=_(!0,V)}finally{H?F():(E=!1,_=null)}}else E=!1}var F;if(typeof g=="function")F=function(){g(N)};else if(typeof MessageChannel<"u"){var L=new MessageChannel,k=L.port2;L.port1.onmessage=N,F=function(){k.postMessage(null)}}else F=function(){v(N,0)};function W(V){_=V,E||(E=!0,F())}function G(V,H){S=v(function(){V(n.unstable_now())},H)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(V){V.callback=null},n.unstable_continueExecution=function(){m||p||(m=!0,W(T))},n.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<V?Math.floor(1e3/V):5},n.unstable_getCurrentPriorityLevel=function(){return f},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(V){switch(f){case 1:case 2:case 3:var H=3;break;default:H=f}var $=f;f=H;try{return V()}finally{f=$}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(V,H){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var $=f;f=V;try{return H()}finally{f=$}},n.unstable_scheduleCallback=function(V,H,$){var Q=n.unstable_now();switch(typeof $=="object"&&$!==null?($=$.delay,$=typeof $=="number"&&0<$?Q+$:Q):$=Q,V){case 1:var de=-1;break;case 2:de=250;break;case 5:de=1073741823;break;case 4:de=1e4;break;default:de=5e3}return de=$+de,V={id:u++,callback:H,priorityLevel:V,startTime:$,expirationTime:de,sortIndex:-1},$>Q?(V.sortIndex=$,e(c,V),t(l)===null&&V===t(c)&&(M?(d(S),S=-1):M=!0,G(y,$-Q))):(V.sortIndex=de,e(l,V),m||p||(m=!0,W(T))),V},n.unstable_shouldYield=I,n.unstable_wrapCallback=function(V){var H=f;return function(){var $=f;f=H;try{return V.apply(this,arguments)}finally{f=$}}}})(d_);f_.exports=d_;var VM=f_.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var WM=Na,ai=VM;function xe(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var p_=new Set,Za={};function zs(n,e){Io(n,e),Io(n+"Capture",e)}function Io(n,e){for(Za[n]=e,n=0;n<e.length;n++)p_.add(e[n])}var Mr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ff=Object.prototype.hasOwnProperty,XM=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,d0={},p0={};function qM(n){return Ff.call(p0,n)?!0:Ff.call(d0,n)?!1:XM.test(n)?p0[n]=!0:(d0[n]=!0,!1)}function YM(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function $M(n,e,t,i){if(e===null||typeof e>"u"||YM(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Hn(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var vn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){vn[n]=new Hn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];vn[e]=new Hn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){vn[n]=new Hn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){vn[n]=new Hn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){vn[n]=new Hn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){vn[n]=new Hn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){vn[n]=new Hn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){vn[n]=new Hn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){vn[n]=new Hn(n,5,!1,n.toLowerCase(),null,!1,!1)});var Ap=/[\-:]([a-z])/g;function bp(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(Ap,bp);vn[e]=new Hn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(Ap,bp);vn[e]=new Hn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(Ap,bp);vn[e]=new Hn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){vn[n]=new Hn(n,1,!1,n.toLowerCase(),null,!1,!1)});vn.xlinkHref=new Hn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){vn[n]=new Hn(n,1,!1,n.toLowerCase(),null,!0,!0)});function Rp(n,e,t,i){var r=vn.hasOwnProperty(e)?vn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&($M(e,t,r,i)&&(t=null),i||r===null?qM(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var Tr=WM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Ol=Symbol.for("react.element"),lo=Symbol.for("react.portal"),co=Symbol.for("react.fragment"),Cp=Symbol.for("react.strict_mode"),Of=Symbol.for("react.profiler"),m_=Symbol.for("react.provider"),g_=Symbol.for("react.context"),Pp=Symbol.for("react.forward_ref"),kf=Symbol.for("react.suspense"),zf=Symbol.for("react.suspense_list"),Lp=Symbol.for("react.memo"),Dr=Symbol.for("react.lazy"),v_=Symbol.for("react.offscreen"),m0=Symbol.iterator;function na(n){return n===null||typeof n!="object"?null:(n=m0&&n[m0]||n["@@iterator"],typeof n=="function"?n:null)}var zt=Object.assign,vh;function Ta(n){if(vh===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);vh=e&&e[1]||""}return`
`+vh+n}var _h=!1;function xh(n,e){if(!n||_h)return"";_h=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(n,[],e)}else{try{e.call()}catch(c){i=c}n.call(e.prototype)}else{try{throw Error()}catch(c){i=c}n()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{_h=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?Ta(n):""}function KM(n){switch(n.tag){case 5:return Ta(n.type);case 16:return Ta("Lazy");case 13:return Ta("Suspense");case 19:return Ta("SuspenseList");case 0:case 2:case 15:return n=xh(n.type,!1),n;case 11:return n=xh(n.type.render,!1),n;case 1:return n=xh(n.type,!0),n;default:return""}}function Bf(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case co:return"Fragment";case lo:return"Portal";case Of:return"Profiler";case Cp:return"StrictMode";case kf:return"Suspense";case zf:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case g_:return(n.displayName||"Context")+".Consumer";case m_:return(n._context.displayName||"Context")+".Provider";case Pp:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Lp:return e=n.displayName||null,e!==null?e:Bf(n.type)||"Memo";case Dr:e=n._payload,n=n._init;try{return Bf(n(e))}catch{}}return null}function ZM(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Bf(e);case 8:return e===Cp?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function es(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function __(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function JM(n){var e=__(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function kl(n){n._valueTracker||(n._valueTracker=JM(n))}function x_(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=__(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function lu(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Hf(n,e){var t=e.checked;return zt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function g0(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=es(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function y_(n,e){e=e.checked,e!=null&&Rp(n,"checked",e,!1)}function Gf(n,e){y_(n,e);var t=es(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?Vf(n,e.type,t):e.hasOwnProperty("defaultValue")&&Vf(n,e.type,es(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function v0(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function Vf(n,e,t){(e!=="number"||lu(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var Aa=Array.isArray;function So(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+es(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function Wf(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(xe(91));return zt({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function _0(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(xe(92));if(Aa(t)){if(1<t.length)throw Error(xe(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:es(t)}}function M_(n,e){var t=es(e.value),i=es(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function x0(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function S_(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Xf(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?S_(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var zl,w_=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(zl=zl||document.createElement("div"),zl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=zl.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function Ja(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var Ua={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},QM=["Webkit","ms","Moz","O"];Object.keys(Ua).forEach(function(n){QM.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),Ua[e]=Ua[n]})});function E_(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||Ua.hasOwnProperty(n)&&Ua[n]?(""+e).trim():e+"px"}function T_(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=E_(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var jM=zt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function qf(n,e){if(e){if(jM[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(xe(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(xe(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(xe(61))}if(e.style!=null&&typeof e.style!="object")throw Error(xe(62))}}function Yf(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var $f=null;function Ip(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Kf=null,wo=null,Eo=null;function y0(n){if(n=Ll(n)){if(typeof Kf!="function")throw Error(xe(280));var e=n.stateNode;e&&(e=Qu(e),Kf(n.stateNode,n.type,e))}}function A_(n){wo?Eo?Eo.push(n):Eo=[n]:wo=n}function b_(){if(wo){var n=wo,e=Eo;if(Eo=wo=null,y0(n),e)for(n=0;n<e.length;n++)y0(e[n])}}function R_(n,e){return n(e)}function C_(){}var yh=!1;function P_(n,e,t){if(yh)return n(e,t);yh=!0;try{return R_(n,e,t)}finally{yh=!1,(wo!==null||Eo!==null)&&(C_(),b_())}}function Qa(n,e){var t=n.stateNode;if(t===null)return null;var i=Qu(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(xe(231,e,typeof t));return t}var Zf=!1;if(Mr)try{var ia={};Object.defineProperty(ia,"passive",{get:function(){Zf=!0}}),window.addEventListener("test",ia,ia),window.removeEventListener("test",ia,ia)}catch{Zf=!1}function eS(n,e,t,i,r,s,o,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(t,c)}catch(u){this.onError(u)}}var Fa=!1,cu=null,uu=!1,Jf=null,tS={onError:function(n){Fa=!0,cu=n}};function nS(n,e,t,i,r,s,o,a,l){Fa=!1,cu=null,eS.apply(tS,arguments)}function iS(n,e,t,i,r,s,o,a,l){if(nS.apply(this,arguments),Fa){if(Fa){var c=cu;Fa=!1,cu=null}else throw Error(xe(198));uu||(uu=!0,Jf=c)}}function Bs(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function L_(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function M0(n){if(Bs(n)!==n)throw Error(xe(188))}function rS(n){var e=n.alternate;if(!e){if(e=Bs(n),e===null)throw Error(xe(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return M0(r),n;if(s===i)return M0(r),e;s=s.sibling}throw Error(xe(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(xe(189))}}if(t.alternate!==i)throw Error(xe(190))}if(t.tag!==3)throw Error(xe(188));return t.stateNode.current===t?n:e}function I_(n){return n=rS(n),n!==null?N_(n):null}function N_(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=N_(n);if(e!==null)return e;n=n.sibling}return null}var D_=ai.unstable_scheduleCallback,S0=ai.unstable_cancelCallback,sS=ai.unstable_shouldYield,oS=ai.unstable_requestPaint,Vt=ai.unstable_now,aS=ai.unstable_getCurrentPriorityLevel,Np=ai.unstable_ImmediatePriority,U_=ai.unstable_UserBlockingPriority,hu=ai.unstable_NormalPriority,lS=ai.unstable_LowPriority,F_=ai.unstable_IdlePriority,$u=null,Ji=null;function cS(n){if(Ji&&typeof Ji.onCommitFiberRoot=="function")try{Ji.onCommitFiberRoot($u,n,void 0,(n.current.flags&128)===128)}catch{}}var ki=Math.clz32?Math.clz32:fS,uS=Math.log,hS=Math.LN2;function fS(n){return n>>>=0,n===0?32:31-(uS(n)/hS|0)|0}var Bl=64,Hl=4194304;function ba(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function fu(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=ba(a):(s&=o,s!==0&&(i=ba(s)))}else o=t&~r,o!==0?i=ba(o):s!==0&&(i=ba(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-ki(e),r=1<<t,i|=n[t],e&=~r;return i}function dS(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function pS(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-ki(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=dS(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function Qf(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function O_(){var n=Bl;return Bl<<=1,!(Bl&4194240)&&(Bl=64),n}function Mh(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function Cl(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-ki(e),n[e]=t}function mS(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-ki(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function Dp(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-ki(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var St=0;function k_(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var z_,Up,B_,H_,G_,jf=!1,Gl=[],qr=null,Yr=null,$r=null,ja=new Map,el=new Map,kr=[],gS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function w0(n,e){switch(n){case"focusin":case"focusout":qr=null;break;case"dragenter":case"dragleave":Yr=null;break;case"mouseover":case"mouseout":$r=null;break;case"pointerover":case"pointerout":ja.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":el.delete(e.pointerId)}}function ra(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Ll(e),e!==null&&Up(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function vS(n,e,t,i,r){switch(e){case"focusin":return qr=ra(qr,n,e,t,i,r),!0;case"dragenter":return Yr=ra(Yr,n,e,t,i,r),!0;case"mouseover":return $r=ra($r,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return ja.set(s,ra(ja.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,el.set(s,ra(el.get(s)||null,n,e,t,i,r)),!0}return!1}function V_(n){var e=xs(n.target);if(e!==null){var t=Bs(e);if(t!==null){if(e=t.tag,e===13){if(e=L_(t),e!==null){n.blockedOn=e,G_(n.priority,function(){B_(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Gc(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=ed(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);$f=i,t.target.dispatchEvent(i),$f=null}else return e=Ll(t),e!==null&&Up(e),n.blockedOn=t,!1;e.shift()}return!0}function E0(n,e,t){Gc(n)&&t.delete(e)}function _S(){jf=!1,qr!==null&&Gc(qr)&&(qr=null),Yr!==null&&Gc(Yr)&&(Yr=null),$r!==null&&Gc($r)&&($r=null),ja.forEach(E0),el.forEach(E0)}function sa(n,e){n.blockedOn===e&&(n.blockedOn=null,jf||(jf=!0,ai.unstable_scheduleCallback(ai.unstable_NormalPriority,_S)))}function tl(n){function e(r){return sa(r,n)}if(0<Gl.length){sa(Gl[0],n);for(var t=1;t<Gl.length;t++){var i=Gl[t];i.blockedOn===n&&(i.blockedOn=null)}}for(qr!==null&&sa(qr,n),Yr!==null&&sa(Yr,n),$r!==null&&sa($r,n),ja.forEach(e),el.forEach(e),t=0;t<kr.length;t++)i=kr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<kr.length&&(t=kr[0],t.blockedOn===null);)V_(t),t.blockedOn===null&&kr.shift()}var To=Tr.ReactCurrentBatchConfig,du=!0;function xS(n,e,t,i){var r=St,s=To.transition;To.transition=null;try{St=1,Fp(n,e,t,i)}finally{St=r,To.transition=s}}function yS(n,e,t,i){var r=St,s=To.transition;To.transition=null;try{St=4,Fp(n,e,t,i)}finally{St=r,To.transition=s}}function Fp(n,e,t,i){if(du){var r=ed(n,e,t,i);if(r===null)Lh(n,e,i,pu,t),w0(n,i);else if(vS(r,n,e,t,i))i.stopPropagation();else if(w0(n,i),e&4&&-1<gS.indexOf(n)){for(;r!==null;){var s=Ll(r);if(s!==null&&z_(s),s=ed(n,e,t,i),s===null&&Lh(n,e,i,pu,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else Lh(n,e,i,null,t)}}var pu=null;function ed(n,e,t,i){if(pu=null,n=Ip(i),n=xs(n),n!==null)if(e=Bs(n),e===null)n=null;else if(t=e.tag,t===13){if(n=L_(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return pu=n,null}function W_(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(aS()){case Np:return 1;case U_:return 4;case hu:case lS:return 16;case F_:return 536870912;default:return 16}default:return 16}}var Hr=null,Op=null,Vc=null;function X_(){if(Vc)return Vc;var n,e=Op,t=e.length,i,r="value"in Hr?Hr.value:Hr.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return Vc=r.slice(n,1<i?1-i:void 0)}function Wc(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function Vl(){return!0}function T0(){return!1}function ci(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Vl:T0,this.isPropagationStopped=T0,this}return zt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Vl)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Vl)},persist:function(){},isPersistent:Vl}),e}var Ko={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},kp=ci(Ko),Pl=zt({},Ko,{view:0,detail:0}),MS=ci(Pl),Sh,wh,oa,Ku=zt({},Pl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:zp,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==oa&&(oa&&n.type==="mousemove"?(Sh=n.screenX-oa.screenX,wh=n.screenY-oa.screenY):wh=Sh=0,oa=n),Sh)},movementY:function(n){return"movementY"in n?n.movementY:wh}}),A0=ci(Ku),SS=zt({},Ku,{dataTransfer:0}),wS=ci(SS),ES=zt({},Pl,{relatedTarget:0}),Eh=ci(ES),TS=zt({},Ko,{animationName:0,elapsedTime:0,pseudoElement:0}),AS=ci(TS),bS=zt({},Ko,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),RS=ci(bS),CS=zt({},Ko,{data:0}),b0=ci(CS),PS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},LS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},IS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function NS(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=IS[n])?!!e[n]:!1}function zp(){return NS}var DS=zt({},Pl,{key:function(n){if(n.key){var e=PS[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Wc(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?LS[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:zp,charCode:function(n){return n.type==="keypress"?Wc(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Wc(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),US=ci(DS),FS=zt({},Ku,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),R0=ci(FS),OS=zt({},Pl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:zp}),kS=ci(OS),zS=zt({},Ko,{propertyName:0,elapsedTime:0,pseudoElement:0}),BS=ci(zS),HS=zt({},Ku,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),GS=ci(HS),VS=[9,13,27,32],Bp=Mr&&"CompositionEvent"in window,Oa=null;Mr&&"documentMode"in document&&(Oa=document.documentMode);var WS=Mr&&"TextEvent"in window&&!Oa,q_=Mr&&(!Bp||Oa&&8<Oa&&11>=Oa),C0=" ",P0=!1;function Y_(n,e){switch(n){case"keyup":return VS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function $_(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var uo=!1;function XS(n,e){switch(n){case"compositionend":return $_(e);case"keypress":return e.which!==32?null:(P0=!0,C0);case"textInput":return n=e.data,n===C0&&P0?null:n;default:return null}}function qS(n,e){if(uo)return n==="compositionend"||!Bp&&Y_(n,e)?(n=X_(),Vc=Op=Hr=null,uo=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return q_&&e.locale!=="ko"?null:e.data;default:return null}}var YS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function L0(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!YS[n.type]:e==="textarea"}function K_(n,e,t,i){A_(i),e=mu(e,"onChange"),0<e.length&&(t=new kp("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var ka=null,nl=null;function $S(n){ox(n,0)}function Zu(n){var e=po(n);if(x_(e))return n}function KS(n,e){if(n==="change")return e}var Z_=!1;if(Mr){var Th;if(Mr){var Ah="oninput"in document;if(!Ah){var I0=document.createElement("div");I0.setAttribute("oninput","return;"),Ah=typeof I0.oninput=="function"}Th=Ah}else Th=!1;Z_=Th&&(!document.documentMode||9<document.documentMode)}function N0(){ka&&(ka.detachEvent("onpropertychange",J_),nl=ka=null)}function J_(n){if(n.propertyName==="value"&&Zu(nl)){var e=[];K_(e,nl,n,Ip(n)),P_($S,e)}}function ZS(n,e,t){n==="focusin"?(N0(),ka=e,nl=t,ka.attachEvent("onpropertychange",J_)):n==="focusout"&&N0()}function JS(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Zu(nl)}function QS(n,e){if(n==="click")return Zu(e)}function jS(n,e){if(n==="input"||n==="change")return Zu(e)}function e1(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Hi=typeof Object.is=="function"?Object.is:e1;function il(n,e){if(Hi(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!Ff.call(e,r)||!Hi(n[r],e[r]))return!1}return!0}function D0(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function U0(n,e){var t=D0(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=D0(t)}}function Q_(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?Q_(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function j_(){for(var n=window,e=lu();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=lu(n.document)}return e}function Hp(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function t1(n){var e=j_(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&Q_(t.ownerDocument.documentElement,t)){if(i!==null&&Hp(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=U0(t,s);var o=U0(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var n1=Mr&&"documentMode"in document&&11>=document.documentMode,ho=null,td=null,za=null,nd=!1;function F0(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;nd||ho==null||ho!==lu(i)||(i=ho,"selectionStart"in i&&Hp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),za&&il(za,i)||(za=i,i=mu(td,"onSelect"),0<i.length&&(e=new kp("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=ho)))}function Wl(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var fo={animationend:Wl("Animation","AnimationEnd"),animationiteration:Wl("Animation","AnimationIteration"),animationstart:Wl("Animation","AnimationStart"),transitionend:Wl("Transition","TransitionEnd")},bh={},ex={};Mr&&(ex=document.createElement("div").style,"AnimationEvent"in window||(delete fo.animationend.animation,delete fo.animationiteration.animation,delete fo.animationstart.animation),"TransitionEvent"in window||delete fo.transitionend.transition);function Ju(n){if(bh[n])return bh[n];if(!fo[n])return n;var e=fo[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in ex)return bh[n]=e[t];return n}var tx=Ju("animationend"),nx=Ju("animationiteration"),ix=Ju("animationstart"),rx=Ju("transitionend"),sx=new Map,O0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ss(n,e){sx.set(n,e),zs(e,[n])}for(var Rh=0;Rh<O0.length;Rh++){var Ch=O0[Rh],i1=Ch.toLowerCase(),r1=Ch[0].toUpperCase()+Ch.slice(1);ss(i1,"on"+r1)}ss(tx,"onAnimationEnd");ss(nx,"onAnimationIteration");ss(ix,"onAnimationStart");ss("dblclick","onDoubleClick");ss("focusin","onFocus");ss("focusout","onBlur");ss(rx,"onTransitionEnd");Io("onMouseEnter",["mouseout","mouseover"]);Io("onMouseLeave",["mouseout","mouseover"]);Io("onPointerEnter",["pointerout","pointerover"]);Io("onPointerLeave",["pointerout","pointerover"]);zs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));zs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));zs("onBeforeInput",["compositionend","keypress","textInput","paste"]);zs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));zs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));zs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ra="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),s1=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ra));function k0(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,iS(i,e,void 0,n),n.currentTarget=null}function ox(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;k0(r,a,c),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,c=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;k0(r,a,c),s=l}}}if(uu)throw n=Jf,uu=!1,Jf=null,n}function Ct(n,e){var t=e[ad];t===void 0&&(t=e[ad]=new Set);var i=n+"__bubble";t.has(i)||(ax(e,n,2,!1),t.add(i))}function Ph(n,e,t){var i=0;e&&(i|=4),ax(t,n,i,e)}var Xl="_reactListening"+Math.random().toString(36).slice(2);function rl(n){if(!n[Xl]){n[Xl]=!0,p_.forEach(function(t){t!=="selectionchange"&&(s1.has(t)||Ph(t,!1,n),Ph(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Xl]||(e[Xl]=!0,Ph("selectionchange",!1,e))}}function ax(n,e,t,i){switch(W_(e)){case 1:var r=xS;break;case 4:r=yS;break;default:r=Fp}t=r.bind(null,e,t,n),r=void 0,!Zf||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function Lh(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=xs(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}P_(function(){var c=s,u=Ip(t),h=[];e:{var f=sx.get(n);if(f!==void 0){var p=kp,m=n;switch(n){case"keypress":if(Wc(t)===0)break e;case"keydown":case"keyup":p=US;break;case"focusin":m="focus",p=Eh;break;case"focusout":m="blur",p=Eh;break;case"beforeblur":case"afterblur":p=Eh;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=A0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=wS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=kS;break;case tx:case nx:case ix:p=AS;break;case rx:p=BS;break;case"scroll":p=MS;break;case"wheel":p=GS;break;case"copy":case"cut":case"paste":p=RS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=R0}var M=(e&4)!==0,v=!M&&n==="scroll",d=M?f!==null?f+"Capture":null:f;M=[];for(var g=c,x;g!==null;){x=g;var y=x.stateNode;if(x.tag===5&&y!==null&&(x=y,d!==null&&(y=Qa(g,d),y!=null&&M.push(sl(g,y,x)))),v)break;g=g.return}0<M.length&&(f=new p(f,m,null,t,u),h.push({event:f,listeners:M}))}}if(!(e&7)){e:{if(f=n==="mouseover"||n==="pointerover",p=n==="mouseout"||n==="pointerout",f&&t!==$f&&(m=t.relatedTarget||t.fromElement)&&(xs(m)||m[Sr]))break e;if((p||f)&&(f=u.window===u?u:(f=u.ownerDocument)?f.defaultView||f.parentWindow:window,p?(m=t.relatedTarget||t.toElement,p=c,m=m?xs(m):null,m!==null&&(v=Bs(m),m!==v||m.tag!==5&&m.tag!==6)&&(m=null)):(p=null,m=c),p!==m)){if(M=A0,y="onMouseLeave",d="onMouseEnter",g="mouse",(n==="pointerout"||n==="pointerover")&&(M=R0,y="onPointerLeave",d="onPointerEnter",g="pointer"),v=p==null?f:po(p),x=m==null?f:po(m),f=new M(y,g+"leave",p,t,u),f.target=v,f.relatedTarget=x,y=null,xs(u)===c&&(M=new M(d,g+"enter",m,t,u),M.target=x,M.relatedTarget=v,y=M),v=y,p&&m)t:{for(M=p,d=m,g=0,x=M;x;x=Gs(x))g++;for(x=0,y=d;y;y=Gs(y))x++;for(;0<g-x;)M=Gs(M),g--;for(;0<x-g;)d=Gs(d),x--;for(;g--;){if(M===d||d!==null&&M===d.alternate)break t;M=Gs(M),d=Gs(d)}M=null}else M=null;p!==null&&z0(h,f,p,M,!1),m!==null&&v!==null&&z0(h,v,m,M,!0)}}e:{if(f=c?po(c):window,p=f.nodeName&&f.nodeName.toLowerCase(),p==="select"||p==="input"&&f.type==="file")var T=KS;else if(L0(f))if(Z_)T=jS;else{T=JS;var E=ZS}else(p=f.nodeName)&&p.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(T=QS);if(T&&(T=T(n,c))){K_(h,T,t,u);break e}E&&E(n,f,c),n==="focusout"&&(E=f._wrapperState)&&E.controlled&&f.type==="number"&&Vf(f,"number",f.value)}switch(E=c?po(c):window,n){case"focusin":(L0(E)||E.contentEditable==="true")&&(ho=E,td=c,za=null);break;case"focusout":za=td=ho=null;break;case"mousedown":nd=!0;break;case"contextmenu":case"mouseup":case"dragend":nd=!1,F0(h,t,u);break;case"selectionchange":if(n1)break;case"keydown":case"keyup":F0(h,t,u)}var _;if(Bp)e:{switch(n){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else uo?Y_(n,t)&&(S="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(S="onCompositionStart");S&&(q_&&t.locale!=="ko"&&(uo||S!=="onCompositionStart"?S==="onCompositionEnd"&&uo&&(_=X_()):(Hr=u,Op="value"in Hr?Hr.value:Hr.textContent,uo=!0)),E=mu(c,S),0<E.length&&(S=new b0(S,n,null,t,u),h.push({event:S,listeners:E}),_?S.data=_:(_=$_(t),_!==null&&(S.data=_)))),(_=WS?XS(n,t):qS(n,t))&&(c=mu(c,"onBeforeInput"),0<c.length&&(u=new b0("onBeforeInput","beforeinput",null,t,u),h.push({event:u,listeners:c}),u.data=_))}ox(h,e)})}function sl(n,e,t){return{instance:n,listener:e,currentTarget:t}}function mu(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Qa(n,t),s!=null&&i.unshift(sl(n,s,r)),s=Qa(n,e),s!=null&&i.push(sl(n,s,r))),n=n.return}return i}function Gs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function z0(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,r?(l=Qa(t,s),l!=null&&o.unshift(sl(t,l,a))):r||(l=Qa(t,s),l!=null&&o.push(sl(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var o1=/\r\n?/g,a1=/\u0000|\uFFFD/g;function B0(n){return(typeof n=="string"?n:""+n).replace(o1,`
`).replace(a1,"")}function ql(n,e,t){if(e=B0(e),B0(n)!==e&&t)throw Error(xe(425))}function gu(){}var id=null,rd=null;function sd(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var od=typeof setTimeout=="function"?setTimeout:void 0,l1=typeof clearTimeout=="function"?clearTimeout:void 0,H0=typeof Promise=="function"?Promise:void 0,c1=typeof queueMicrotask=="function"?queueMicrotask:typeof H0<"u"?function(n){return H0.resolve(null).then(n).catch(u1)}:od;function u1(n){setTimeout(function(){throw n})}function Ih(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),tl(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);tl(e)}function Kr(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function G0(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var Zo=Math.random().toString(36).slice(2),Zi="__reactFiber$"+Zo,ol="__reactProps$"+Zo,Sr="__reactContainer$"+Zo,ad="__reactEvents$"+Zo,h1="__reactListeners$"+Zo,f1="__reactHandles$"+Zo;function xs(n){var e=n[Zi];if(e)return e;for(var t=n.parentNode;t;){if(e=t[Sr]||t[Zi]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=G0(n);n!==null;){if(t=n[Zi])return t;n=G0(n)}return e}n=t,t=n.parentNode}return null}function Ll(n){return n=n[Zi]||n[Sr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function po(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(xe(33))}function Qu(n){return n[ol]||null}var ld=[],mo=-1;function os(n){return{current:n}}function Pt(n){0>mo||(n.current=ld[mo],ld[mo]=null,mo--)}function Rt(n,e){mo++,ld[mo]=n.current,n.current=e}var ts={},Pn=os(ts),Xn=os(!1),Rs=ts;function No(n,e){var t=n.type.contextTypes;if(!t)return ts;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function qn(n){return n=n.childContextTypes,n!=null}function vu(){Pt(Xn),Pt(Pn)}function V0(n,e,t){if(Pn.current!==ts)throw Error(xe(168));Rt(Pn,e),Rt(Xn,t)}function lx(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(xe(108,ZM(n)||"Unknown",r));return zt({},t,i)}function _u(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||ts,Rs=Pn.current,Rt(Pn,n),Rt(Xn,Xn.current),!0}function W0(n,e,t){var i=n.stateNode;if(!i)throw Error(xe(169));t?(n=lx(n,e,Rs),i.__reactInternalMemoizedMergedChildContext=n,Pt(Xn),Pt(Pn),Rt(Pn,n)):Pt(Xn),Rt(Xn,t)}var dr=null,ju=!1,Nh=!1;function cx(n){dr===null?dr=[n]:dr.push(n)}function d1(n){ju=!0,cx(n)}function as(){if(!Nh&&dr!==null){Nh=!0;var n=0,e=St;try{var t=dr;for(St=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}dr=null,ju=!1}catch(r){throw dr!==null&&(dr=dr.slice(n+1)),D_(Np,as),r}finally{St=e,Nh=!1}}return null}var go=[],vo=0,xu=null,yu=0,pi=[],mi=0,Cs=null,mr=1,gr="";function gs(n,e){go[vo++]=yu,go[vo++]=xu,xu=n,yu=e}function ux(n,e,t){pi[mi++]=mr,pi[mi++]=gr,pi[mi++]=Cs,Cs=n;var i=mr;n=gr;var r=32-ki(i)-1;i&=~(1<<r),t+=1;var s=32-ki(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,mr=1<<32-ki(e)+r|t<<r|i,gr=s+n}else mr=1<<s|t<<r|i,gr=n}function Gp(n){n.return!==null&&(gs(n,1),ux(n,1,0))}function Vp(n){for(;n===xu;)xu=go[--vo],go[vo]=null,yu=go[--vo],go[vo]=null;for(;n===Cs;)Cs=pi[--mi],pi[mi]=null,gr=pi[--mi],pi[mi]=null,mr=pi[--mi],pi[mi]=null}var oi=null,si=null,It=!1,Li=null;function hx(n,e){var t=vi(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function X0(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,oi=n,si=Kr(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,oi=n,si=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=Cs!==null?{id:mr,overflow:gr}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=vi(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,oi=n,si=null,!0):!1;default:return!1}}function cd(n){return(n.mode&1)!==0&&(n.flags&128)===0}function ud(n){if(It){var e=si;if(e){var t=e;if(!X0(n,e)){if(cd(n))throw Error(xe(418));e=Kr(t.nextSibling);var i=oi;e&&X0(n,e)?hx(i,t):(n.flags=n.flags&-4097|2,It=!1,oi=n)}}else{if(cd(n))throw Error(xe(418));n.flags=n.flags&-4097|2,It=!1,oi=n}}}function q0(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;oi=n}function Yl(n){if(n!==oi)return!1;if(!It)return q0(n),It=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!sd(n.type,n.memoizedProps)),e&&(e=si)){if(cd(n))throw fx(),Error(xe(418));for(;e;)hx(n,e),e=Kr(e.nextSibling)}if(q0(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(xe(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){si=Kr(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}si=null}}else si=oi?Kr(n.stateNode.nextSibling):null;return!0}function fx(){for(var n=si;n;)n=Kr(n.nextSibling)}function Do(){si=oi=null,It=!1}function Wp(n){Li===null?Li=[n]:Li.push(n)}var p1=Tr.ReactCurrentBatchConfig;function aa(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(xe(309));var i=t.stateNode}if(!i)throw Error(xe(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(xe(284));if(!t._owner)throw Error(xe(290,n))}return n}function $l(n,e){throw n=Object.prototype.toString.call(e),Error(xe(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function Y0(n){var e=n._init;return e(n._payload)}function dx(n){function e(d,g){if(n){var x=d.deletions;x===null?(d.deletions=[g],d.flags|=16):x.push(g)}}function t(d,g){if(!n)return null;for(;g!==null;)e(d,g),g=g.sibling;return null}function i(d,g){for(d=new Map;g!==null;)g.key!==null?d.set(g.key,g):d.set(g.index,g),g=g.sibling;return d}function r(d,g){return d=jr(d,g),d.index=0,d.sibling=null,d}function s(d,g,x){return d.index=x,n?(x=d.alternate,x!==null?(x=x.index,x<g?(d.flags|=2,g):x):(d.flags|=2,g)):(d.flags|=1048576,g)}function o(d){return n&&d.alternate===null&&(d.flags|=2),d}function a(d,g,x,y){return g===null||g.tag!==6?(g=Bh(x,d.mode,y),g.return=d,g):(g=r(g,x),g.return=d,g)}function l(d,g,x,y){var T=x.type;return T===co?u(d,g,x.props.children,y,x.key):g!==null&&(g.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Dr&&Y0(T)===g.type)?(y=r(g,x.props),y.ref=aa(d,g,x),y.return=d,y):(y=Jc(x.type,x.key,x.props,null,d.mode,y),y.ref=aa(d,g,x),y.return=d,y)}function c(d,g,x,y){return g===null||g.tag!==4||g.stateNode.containerInfo!==x.containerInfo||g.stateNode.implementation!==x.implementation?(g=Hh(x,d.mode,y),g.return=d,g):(g=r(g,x.children||[]),g.return=d,g)}function u(d,g,x,y,T){return g===null||g.tag!==7?(g=Es(x,d.mode,y,T),g.return=d,g):(g=r(g,x),g.return=d,g)}function h(d,g,x){if(typeof g=="string"&&g!==""||typeof g=="number")return g=Bh(""+g,d.mode,x),g.return=d,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Ol:return x=Jc(g.type,g.key,g.props,null,d.mode,x),x.ref=aa(d,null,g),x.return=d,x;case lo:return g=Hh(g,d.mode,x),g.return=d,g;case Dr:var y=g._init;return h(d,y(g._payload),x)}if(Aa(g)||na(g))return g=Es(g,d.mode,x,null),g.return=d,g;$l(d,g)}return null}function f(d,g,x,y){var T=g!==null?g.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return T!==null?null:a(d,g,""+x,y);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Ol:return x.key===T?l(d,g,x,y):null;case lo:return x.key===T?c(d,g,x,y):null;case Dr:return T=x._init,f(d,g,T(x._payload),y)}if(Aa(x)||na(x))return T!==null?null:u(d,g,x,y,null);$l(d,x)}return null}function p(d,g,x,y,T){if(typeof y=="string"&&y!==""||typeof y=="number")return d=d.get(x)||null,a(g,d,""+y,T);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Ol:return d=d.get(y.key===null?x:y.key)||null,l(g,d,y,T);case lo:return d=d.get(y.key===null?x:y.key)||null,c(g,d,y,T);case Dr:var E=y._init;return p(d,g,x,E(y._payload),T)}if(Aa(y)||na(y))return d=d.get(x)||null,u(g,d,y,T,null);$l(g,y)}return null}function m(d,g,x,y){for(var T=null,E=null,_=g,S=g=0,P=null;_!==null&&S<x.length;S++){_.index>S?(P=_,_=null):P=_.sibling;var b=f(d,_,x[S],y);if(b===null){_===null&&(_=P);break}n&&_&&b.alternate===null&&e(d,_),g=s(b,g,S),E===null?T=b:E.sibling=b,E=b,_=P}if(S===x.length)return t(d,_),It&&gs(d,S),T;if(_===null){for(;S<x.length;S++)_=h(d,x[S],y),_!==null&&(g=s(_,g,S),E===null?T=_:E.sibling=_,E=_);return It&&gs(d,S),T}for(_=i(d,_);S<x.length;S++)P=p(_,d,S,x[S],y),P!==null&&(n&&P.alternate!==null&&_.delete(P.key===null?S:P.key),g=s(P,g,S),E===null?T=P:E.sibling=P,E=P);return n&&_.forEach(function(I){return e(d,I)}),It&&gs(d,S),T}function M(d,g,x,y){var T=na(x);if(typeof T!="function")throw Error(xe(150));if(x=T.call(x),x==null)throw Error(xe(151));for(var E=T=null,_=g,S=g=0,P=null,b=x.next();_!==null&&!b.done;S++,b=x.next()){_.index>S?(P=_,_=null):P=_.sibling;var I=f(d,_,b.value,y);if(I===null){_===null&&(_=P);break}n&&_&&I.alternate===null&&e(d,_),g=s(I,g,S),E===null?T=I:E.sibling=I,E=I,_=P}if(b.done)return t(d,_),It&&gs(d,S),T;if(_===null){for(;!b.done;S++,b=x.next())b=h(d,b.value,y),b!==null&&(g=s(b,g,S),E===null?T=b:E.sibling=b,E=b);return It&&gs(d,S),T}for(_=i(d,_);!b.done;S++,b=x.next())b=p(_,d,S,b.value,y),b!==null&&(n&&b.alternate!==null&&_.delete(b.key===null?S:b.key),g=s(b,g,S),E===null?T=b:E.sibling=b,E=b);return n&&_.forEach(function(N){return e(d,N)}),It&&gs(d,S),T}function v(d,g,x,y){if(typeof x=="object"&&x!==null&&x.type===co&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case Ol:e:{for(var T=x.key,E=g;E!==null;){if(E.key===T){if(T=x.type,T===co){if(E.tag===7){t(d,E.sibling),g=r(E,x.props.children),g.return=d,d=g;break e}}else if(E.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Dr&&Y0(T)===E.type){t(d,E.sibling),g=r(E,x.props),g.ref=aa(d,E,x),g.return=d,d=g;break e}t(d,E);break}else e(d,E);E=E.sibling}x.type===co?(g=Es(x.props.children,d.mode,y,x.key),g.return=d,d=g):(y=Jc(x.type,x.key,x.props,null,d.mode,y),y.ref=aa(d,g,x),y.return=d,d=y)}return o(d);case lo:e:{for(E=x.key;g!==null;){if(g.key===E)if(g.tag===4&&g.stateNode.containerInfo===x.containerInfo&&g.stateNode.implementation===x.implementation){t(d,g.sibling),g=r(g,x.children||[]),g.return=d,d=g;break e}else{t(d,g);break}else e(d,g);g=g.sibling}g=Hh(x,d.mode,y),g.return=d,d=g}return o(d);case Dr:return E=x._init,v(d,g,E(x._payload),y)}if(Aa(x))return m(d,g,x,y);if(na(x))return M(d,g,x,y);$l(d,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,g!==null&&g.tag===6?(t(d,g.sibling),g=r(g,x),g.return=d,d=g):(t(d,g),g=Bh(x,d.mode,y),g.return=d,d=g),o(d)):t(d,g)}return v}var Uo=dx(!0),px=dx(!1),Mu=os(null),Su=null,_o=null,Xp=null;function qp(){Xp=_o=Su=null}function Yp(n){var e=Mu.current;Pt(Mu),n._currentValue=e}function hd(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function Ao(n,e){Su=n,Xp=_o=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(Wn=!0),n.firstContext=null)}function xi(n){var e=n._currentValue;if(Xp!==n)if(n={context:n,memoizedValue:e,next:null},_o===null){if(Su===null)throw Error(xe(308));_o=n,Su.dependencies={lanes:0,firstContext:n}}else _o=_o.next=n;return e}var ys=null;function $p(n){ys===null?ys=[n]:ys.push(n)}function mx(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,$p(e)):(t.next=r.next,r.next=t),e.interleaved=t,wr(n,i)}function wr(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Ur=!1;function Kp(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function gx(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function _r(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function Zr(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,vt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,wr(n,t)}return r=i.interleaved,r===null?(e.next=e,$p(i)):(e.next=r.next,r.next=e),i.interleaved=e,wr(n,t)}function Xc(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Dp(n,t)}}function $0(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function wu(n,e,t,i){var r=n.updateQueue;Ur=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,c=l.next;l.next=null,o===null?s=c:o.next=c,o=l;var u=n.alternate;u!==null&&(u=u.updateQueue,a=u.lastBaseUpdate,a!==o&&(a===null?u.firstBaseUpdate=c:a.next=c,u.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;o=0,u=c=l=null,a=s;do{var f=a.lane,p=a.eventTime;if((i&f)===f){u!==null&&(u=u.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var m=n,M=a;switch(f=e,p=t,M.tag){case 1:if(m=M.payload,typeof m=="function"){h=m.call(p,h,f);break e}h=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=M.payload,f=typeof m=="function"?m.call(p,h,f):m,f==null)break e;h=zt({},h,f);break e;case 2:Ur=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,f=r.effects,f===null?r.effects=[a]:f.push(a))}else p={eventTime:p,lane:f,tag:a.tag,payload:a.payload,callback:a.callback,next:null},u===null?(c=u=p,l=h):u=u.next=p,o|=f;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;f=a,a=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(u===null&&(l=h),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=u,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Ls|=o,n.lanes=o,n.memoizedState=h}}function K0(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(xe(191,r));r.call(i)}}}var Il={},Qi=os(Il),al=os(Il),ll=os(Il);function Ms(n){if(n===Il)throw Error(xe(174));return n}function Zp(n,e){switch(Rt(ll,e),Rt(al,n),Rt(Qi,Il),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Xf(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=Xf(e,n)}Pt(Qi),Rt(Qi,e)}function Fo(){Pt(Qi),Pt(al),Pt(ll)}function vx(n){Ms(ll.current);var e=Ms(Qi.current),t=Xf(e,n.type);e!==t&&(Rt(al,n),Rt(Qi,t))}function Jp(n){al.current===n&&(Pt(Qi),Pt(al))}var Ut=os(0);function Eu(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Dh=[];function Qp(){for(var n=0;n<Dh.length;n++)Dh[n]._workInProgressVersionPrimary=null;Dh.length=0}var qc=Tr.ReactCurrentDispatcher,Uh=Tr.ReactCurrentBatchConfig,Ps=0,kt=null,jt=null,cn=null,Tu=!1,Ba=!1,cl=0,m1=0;function Mn(){throw Error(xe(321))}function jp(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Hi(n[t],e[t]))return!1;return!0}function em(n,e,t,i,r,s){if(Ps=s,kt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,qc.current=n===null||n.memoizedState===null?x1:y1,n=t(i,r),Ba){s=0;do{if(Ba=!1,cl=0,25<=s)throw Error(xe(301));s+=1,cn=jt=null,e.updateQueue=null,qc.current=M1,n=t(i,r)}while(Ba)}if(qc.current=Au,e=jt!==null&&jt.next!==null,Ps=0,cn=jt=kt=null,Tu=!1,e)throw Error(xe(300));return n}function tm(){var n=cl!==0;return cl=0,n}function qi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return cn===null?kt.memoizedState=cn=n:cn=cn.next=n,cn}function yi(){if(jt===null){var n=kt.alternate;n=n!==null?n.memoizedState:null}else n=jt.next;var e=cn===null?kt.memoizedState:cn.next;if(e!==null)cn=e,jt=n;else{if(n===null)throw Error(xe(310));jt=n,n={memoizedState:jt.memoizedState,baseState:jt.baseState,baseQueue:jt.baseQueue,queue:jt.queue,next:null},cn===null?kt.memoizedState=cn=n:cn=cn.next=n}return cn}function ul(n,e){return typeof e=="function"?e(n):e}function Fh(n){var e=yi(),t=e.queue;if(t===null)throw Error(xe(311));t.lastRenderedReducer=n;var i=jt,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,c=s;do{var u=c.lane;if((Ps&u)===u)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:n(i,c.action);else{var h={lane:u,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=h,o=i):l=l.next=h,kt.lanes|=u,Ls|=u}c=c.next}while(c!==null&&c!==s);l===null?o=i:l.next=a,Hi(i,e.memoizedState)||(Wn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,kt.lanes|=s,Ls|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function Oh(n){var e=yi(),t=e.queue;if(t===null)throw Error(xe(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);Hi(s,e.memoizedState)||(Wn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function _x(){}function xx(n,e){var t=kt,i=yi(),r=e(),s=!Hi(i.memoizedState,r);if(s&&(i.memoizedState=r,Wn=!0),i=i.queue,nm(Sx.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||cn!==null&&cn.memoizedState.tag&1){if(t.flags|=2048,hl(9,Mx.bind(null,t,i,r,e),void 0,null),hn===null)throw Error(xe(349));Ps&30||yx(t,e,r)}return r}function yx(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=kt.updateQueue,e===null?(e={lastEffect:null,stores:null},kt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function Mx(n,e,t,i){e.value=t,e.getSnapshot=i,wx(e)&&Ex(n)}function Sx(n,e,t){return t(function(){wx(e)&&Ex(n)})}function wx(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Hi(n,t)}catch{return!0}}function Ex(n){var e=wr(n,1);e!==null&&zi(e,n,1,-1)}function Z0(n){var e=qi();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ul,lastRenderedState:n},e.queue=n,n=n.dispatch=_1.bind(null,kt,n),[e.memoizedState,n]}function hl(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=kt.updateQueue,e===null?(e={lastEffect:null,stores:null},kt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function Tx(){return yi().memoizedState}function Yc(n,e,t,i){var r=qi();kt.flags|=n,r.memoizedState=hl(1|e,t,void 0,i===void 0?null:i)}function eh(n,e,t,i){var r=yi();i=i===void 0?null:i;var s=void 0;if(jt!==null){var o=jt.memoizedState;if(s=o.destroy,i!==null&&jp(i,o.deps)){r.memoizedState=hl(e,t,s,i);return}}kt.flags|=n,r.memoizedState=hl(1|e,t,s,i)}function J0(n,e){return Yc(8390656,8,n,e)}function nm(n,e){return eh(2048,8,n,e)}function Ax(n,e){return eh(4,2,n,e)}function bx(n,e){return eh(4,4,n,e)}function Rx(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function Cx(n,e,t){return t=t!=null?t.concat([n]):null,eh(4,4,Rx.bind(null,e,n),t)}function im(){}function Px(n,e){var t=yi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&jp(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function Lx(n,e){var t=yi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&jp(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function Ix(n,e,t){return Ps&21?(Hi(t,e)||(t=O_(),kt.lanes|=t,Ls|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,Wn=!0),n.memoizedState=t)}function g1(n,e){var t=St;St=t!==0&&4>t?t:4,n(!0);var i=Uh.transition;Uh.transition={};try{n(!1),e()}finally{St=t,Uh.transition=i}}function Nx(){return yi().memoizedState}function v1(n,e,t){var i=Qr(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},Dx(n))Ux(e,t);else if(t=mx(n,e,t,i),t!==null){var r=On();zi(t,n,i,r),Fx(t,e,i)}}function _1(n,e,t){var i=Qr(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(Dx(n))Ux(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,Hi(a,o)){var l=e.interleaved;l===null?(r.next=r,$p(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=mx(n,e,r,i),t!==null&&(r=On(),zi(t,n,i,r),Fx(t,e,i))}}function Dx(n){var e=n.alternate;return n===kt||e!==null&&e===kt}function Ux(n,e){Ba=Tu=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function Fx(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Dp(n,t)}}var Au={readContext:xi,useCallback:Mn,useContext:Mn,useEffect:Mn,useImperativeHandle:Mn,useInsertionEffect:Mn,useLayoutEffect:Mn,useMemo:Mn,useReducer:Mn,useRef:Mn,useState:Mn,useDebugValue:Mn,useDeferredValue:Mn,useTransition:Mn,useMutableSource:Mn,useSyncExternalStore:Mn,useId:Mn,unstable_isNewReconciler:!1},x1={readContext:xi,useCallback:function(n,e){return qi().memoizedState=[n,e===void 0?null:e],n},useContext:xi,useEffect:J0,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,Yc(4194308,4,Rx.bind(null,e,n),t)},useLayoutEffect:function(n,e){return Yc(4194308,4,n,e)},useInsertionEffect:function(n,e){return Yc(4,2,n,e)},useMemo:function(n,e){var t=qi();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=qi();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=v1.bind(null,kt,n),[i.memoizedState,n]},useRef:function(n){var e=qi();return n={current:n},e.memoizedState=n},useState:Z0,useDebugValue:im,useDeferredValue:function(n){return qi().memoizedState=n},useTransition:function(){var n=Z0(!1),e=n[0];return n=g1.bind(null,n[1]),qi().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=kt,r=qi();if(It){if(t===void 0)throw Error(xe(407));t=t()}else{if(t=e(),hn===null)throw Error(xe(349));Ps&30||yx(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,J0(Sx.bind(null,i,s,n),[n]),i.flags|=2048,hl(9,Mx.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=qi(),e=hn.identifierPrefix;if(It){var t=gr,i=mr;t=(i&~(1<<32-ki(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=cl++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=m1++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},y1={readContext:xi,useCallback:Px,useContext:xi,useEffect:nm,useImperativeHandle:Cx,useInsertionEffect:Ax,useLayoutEffect:bx,useMemo:Lx,useReducer:Fh,useRef:Tx,useState:function(){return Fh(ul)},useDebugValue:im,useDeferredValue:function(n){var e=yi();return Ix(e,jt.memoizedState,n)},useTransition:function(){var n=Fh(ul)[0],e=yi().memoizedState;return[n,e]},useMutableSource:_x,useSyncExternalStore:xx,useId:Nx,unstable_isNewReconciler:!1},M1={readContext:xi,useCallback:Px,useContext:xi,useEffect:nm,useImperativeHandle:Cx,useInsertionEffect:Ax,useLayoutEffect:bx,useMemo:Lx,useReducer:Oh,useRef:Tx,useState:function(){return Oh(ul)},useDebugValue:im,useDeferredValue:function(n){var e=yi();return jt===null?e.memoizedState=n:Ix(e,jt.memoizedState,n)},useTransition:function(){var n=Oh(ul)[0],e=yi().memoizedState;return[n,e]},useMutableSource:_x,useSyncExternalStore:xx,useId:Nx,unstable_isNewReconciler:!1};function Ci(n,e){if(n&&n.defaultProps){e=zt({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function fd(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:zt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var th={isMounted:function(n){return(n=n._reactInternals)?Bs(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=On(),r=Qr(n),s=_r(i,r);s.payload=e,t!=null&&(s.callback=t),e=Zr(n,s,r),e!==null&&(zi(e,n,r,i),Xc(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=On(),r=Qr(n),s=_r(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=Zr(n,s,r),e!==null&&(zi(e,n,r,i),Xc(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=On(),i=Qr(n),r=_r(t,i);r.tag=2,e!=null&&(r.callback=e),e=Zr(n,r,i),e!==null&&(zi(e,n,i,t),Xc(e,n,i))}};function Q0(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!il(t,i)||!il(r,s):!0}function Ox(n,e,t){var i=!1,r=ts,s=e.contextType;return typeof s=="object"&&s!==null?s=xi(s):(r=qn(e)?Rs:Pn.current,i=e.contextTypes,s=(i=i!=null)?No(n,r):ts),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=th,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function j0(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&th.enqueueReplaceState(e,e.state,null)}function dd(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},Kp(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=xi(s):(s=qn(e)?Rs:Pn.current,r.context=No(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(fd(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&th.enqueueReplaceState(r,r.state,null),wu(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function Oo(n,e){try{var t="",i=e;do t+=KM(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function kh(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function pd(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var S1=typeof WeakMap=="function"?WeakMap:Map;function kx(n,e,t){t=_r(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){Ru||(Ru=!0,Ed=i),pd(n,e)},t}function zx(n,e,t){t=_r(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){pd(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){pd(n,e),typeof i!="function"&&(Jr===null?Jr=new Set([this]):Jr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function eg(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new S1;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=F1.bind(null,n,e,t),e.then(n,n))}function tg(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function ng(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=_r(-1,1),e.tag=2,Zr(t,e,1))),t.lanes|=1),n)}var w1=Tr.ReactCurrentOwner,Wn=!1;function Un(n,e,t,i){e.child=n===null?px(e,null,t,i):Uo(e,n.child,t,i)}function ig(n,e,t,i,r){t=t.render;var s=e.ref;return Ao(e,r),i=em(n,e,t,i,s,r),t=tm(),n!==null&&!Wn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Er(n,e,r)):(It&&t&&Gp(e),e.flags|=1,Un(n,e,i,r),e.child)}function rg(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!hm(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,Bx(n,e,s,i,r)):(n=Jc(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:il,t(o,i)&&n.ref===e.ref)return Er(n,e,r)}return e.flags|=1,n=jr(s,i),n.ref=e.ref,n.return=e,e.child=n}function Bx(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(il(s,i)&&n.ref===e.ref)if(Wn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(Wn=!0);else return e.lanes=n.lanes,Er(n,e,r)}return md(n,e,t,i,r)}function Hx(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Rt(yo,jn),jn|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Rt(yo,jn),jn|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Rt(yo,jn),jn|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Rt(yo,jn),jn|=i;return Un(n,e,r,t),e.child}function Gx(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function md(n,e,t,i,r){var s=qn(t)?Rs:Pn.current;return s=No(e,s),Ao(e,r),t=em(n,e,t,i,s,r),i=tm(),n!==null&&!Wn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Er(n,e,r)):(It&&i&&Gp(e),e.flags|=1,Un(n,e,t,r),e.child)}function sg(n,e,t,i,r){if(qn(t)){var s=!0;_u(e)}else s=!1;if(Ao(e,r),e.stateNode===null)$c(n,e),Ox(e,t,i),dd(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,c=t.contextType;typeof c=="object"&&c!==null?c=xi(c):(c=qn(t)?Rs:Pn.current,c=No(e,c));var u=t.getDerivedStateFromProps,h=typeof u=="function"||typeof o.getSnapshotBeforeUpdate=="function";h||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==c)&&j0(e,o,i,c),Ur=!1;var f=e.memoizedState;o.state=f,wu(e,i,o,r),l=e.memoizedState,a!==i||f!==l||Xn.current||Ur?(typeof u=="function"&&(fd(e,t,u,i),l=e.memoizedState),(a=Ur||Q0(e,t,a,i,f,l,c))?(h||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=c,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,gx(n,e),a=e.memoizedProps,c=e.type===e.elementType?a:Ci(e.type,a),o.props=c,h=e.pendingProps,f=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=xi(l):(l=qn(t)?Rs:Pn.current,l=No(e,l));var p=t.getDerivedStateFromProps;(u=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==h||f!==l)&&j0(e,o,i,l),Ur=!1,f=e.memoizedState,o.state=f,wu(e,i,o,r);var m=e.memoizedState;a!==h||f!==m||Xn.current||Ur?(typeof p=="function"&&(fd(e,t,p,i),m=e.memoizedState),(c=Ur||Q0(e,t,c,i,f,m,l)||!1)?(u||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,m,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,m,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),o.props=i,o.state=m,o.context=l,i=c):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),i=!1)}return gd(n,e,t,i,s,r)}function gd(n,e,t,i,r,s){Gx(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&W0(e,t,!1),Er(n,e,s);i=e.stateNode,w1.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=Uo(e,n.child,null,s),e.child=Uo(e,null,a,s)):Un(n,e,a,s),e.memoizedState=i.state,r&&W0(e,t,!0),e.child}function Vx(n){var e=n.stateNode;e.pendingContext?V0(n,e.pendingContext,e.pendingContext!==e.context):e.context&&V0(n,e.context,!1),Zp(n,e.containerInfo)}function og(n,e,t,i,r){return Do(),Wp(r),e.flags|=256,Un(n,e,t,i),e.child}var vd={dehydrated:null,treeContext:null,retryLane:0};function _d(n){return{baseLanes:n,cachePool:null,transitions:null}}function Wx(n,e,t){var i=e.pendingProps,r=Ut.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Rt(Ut,r&1),n===null)return ud(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=rh(o,i,0,null),n=Es(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=_d(t),e.memoizedState=vd,n):rm(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return E1(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=jr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=jr(a,s):(s=Es(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?_d(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=vd,i}return s=n.child,n=s.sibling,i=jr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function rm(n,e){return e=rh({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function Kl(n,e,t,i){return i!==null&&Wp(i),Uo(e,n.child,null,t),n=rm(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function E1(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=kh(Error(xe(422))),Kl(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=rh({mode:"visible",children:i.children},r,0,null),s=Es(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&Uo(e,n.child,null,o),e.child.memoizedState=_d(o),e.memoizedState=vd,s);if(!(e.mode&1))return Kl(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(xe(419)),i=kh(s,i,void 0),Kl(n,e,o,i)}if(a=(o&n.childLanes)!==0,Wn||a){if(i=hn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,wr(n,r),zi(i,n,r,-1))}return um(),i=kh(Error(xe(421))),Kl(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=O1.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,si=Kr(r.nextSibling),oi=e,It=!0,Li=null,n!==null&&(pi[mi++]=mr,pi[mi++]=gr,pi[mi++]=Cs,mr=n.id,gr=n.overflow,Cs=e),e=rm(e,i.children),e.flags|=4096,e)}function ag(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),hd(n.return,e,t)}function zh(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function Xx(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Un(n,e,i.children,t),i=Ut.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&ag(n,t,e);else if(n.tag===19)ag(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Rt(Ut,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&Eu(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),zh(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&Eu(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}zh(e,!0,t,null,s);break;case"together":zh(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function $c(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function Er(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),Ls|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(xe(153));if(e.child!==null){for(n=e.child,t=jr(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=jr(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function T1(n,e,t){switch(e.tag){case 3:Vx(e),Do();break;case 5:vx(e);break;case 1:qn(e.type)&&_u(e);break;case 4:Zp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Rt(Mu,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Rt(Ut,Ut.current&1),e.flags|=128,null):t&e.child.childLanes?Wx(n,e,t):(Rt(Ut,Ut.current&1),n=Er(n,e,t),n!==null?n.sibling:null);Rt(Ut,Ut.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return Xx(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Rt(Ut,Ut.current),i)break;return null;case 22:case 23:return e.lanes=0,Hx(n,e,t)}return Er(n,e,t)}var qx,xd,Yx,$x;qx=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};xd=function(){};Yx=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,Ms(Qi.current);var s=null;switch(t){case"input":r=Hf(n,r),i=Hf(n,i),s=[];break;case"select":r=zt({},r,{value:void 0}),i=zt({},i,{value:void 0}),s=[];break;case"textarea":r=Wf(n,r),i=Wf(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=gu)}qf(t,i);var o;t=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Za.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(a=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(c,t)),t=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Za.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&Ct("scroll",n),s||a===l||(s=[])):(s=s||[]).push(c,l))}t&&(s=s||[]).push("style",t);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};$x=function(n,e,t,i){t!==i&&(e.flags|=4)};function la(n,e){if(!It)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function Sn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function A1(n,e,t){var i=e.pendingProps;switch(Vp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Sn(e),null;case 1:return qn(e.type)&&vu(),Sn(e),null;case 3:return i=e.stateNode,Fo(),Pt(Xn),Pt(Pn),Qp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(Yl(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Li!==null&&(bd(Li),Li=null))),xd(n,e),Sn(e),null;case 5:Jp(e);var r=Ms(ll.current);if(t=e.type,n!==null&&e.stateNode!=null)Yx(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(xe(166));return Sn(e),null}if(n=Ms(Qi.current),Yl(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[Zi]=e,i[ol]=s,n=(e.mode&1)!==0,t){case"dialog":Ct("cancel",i),Ct("close",i);break;case"iframe":case"object":case"embed":Ct("load",i);break;case"video":case"audio":for(r=0;r<Ra.length;r++)Ct(Ra[r],i);break;case"source":Ct("error",i);break;case"img":case"image":case"link":Ct("error",i),Ct("load",i);break;case"details":Ct("toggle",i);break;case"input":g0(i,s),Ct("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Ct("invalid",i);break;case"textarea":_0(i,s),Ct("invalid",i)}qf(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&ql(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&ql(i.textContent,a,n),r=["children",""+a]):Za.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Ct("scroll",i)}switch(t){case"input":kl(i),v0(i,s,!0);break;case"textarea":kl(i),x0(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=gu)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=S_(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[Zi]=e,n[ol]=i,qx(n,e,!1,!1),e.stateNode=n;e:{switch(o=Yf(t,i),t){case"dialog":Ct("cancel",n),Ct("close",n),r=i;break;case"iframe":case"object":case"embed":Ct("load",n),r=i;break;case"video":case"audio":for(r=0;r<Ra.length;r++)Ct(Ra[r],n);r=i;break;case"source":Ct("error",n),r=i;break;case"img":case"image":case"link":Ct("error",n),Ct("load",n),r=i;break;case"details":Ct("toggle",n),r=i;break;case"input":g0(n,i),r=Hf(n,i),Ct("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=zt({},i,{value:void 0}),Ct("invalid",n);break;case"textarea":_0(n,i),r=Wf(n,i),Ct("invalid",n);break;default:r=i}qf(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?T_(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&w_(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&Ja(n,l):typeof l=="number"&&Ja(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Za.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Ct("scroll",n):l!=null&&Rp(n,s,l,o))}switch(t){case"input":kl(n),v0(n,i,!1);break;case"textarea":kl(n),x0(n);break;case"option":i.value!=null&&n.setAttribute("value",""+es(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?So(n,!!i.multiple,s,!1):i.defaultValue!=null&&So(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=gu)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Sn(e),null;case 6:if(n&&e.stateNode!=null)$x(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(xe(166));if(t=Ms(ll.current),Ms(Qi.current),Yl(e)){if(i=e.stateNode,t=e.memoizedProps,i[Zi]=e,(s=i.nodeValue!==t)&&(n=oi,n!==null))switch(n.tag){case 3:ql(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&ql(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[Zi]=e,e.stateNode=i}return Sn(e),null;case 13:if(Pt(Ut),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(It&&si!==null&&e.mode&1&&!(e.flags&128))fx(),Do(),e.flags|=98560,s=!1;else if(s=Yl(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(xe(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(xe(317));s[Zi]=e}else Do(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Sn(e),s=!1}else Li!==null&&(bd(Li),Li=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Ut.current&1?tn===0&&(tn=3):um())),e.updateQueue!==null&&(e.flags|=4),Sn(e),null);case 4:return Fo(),xd(n,e),n===null&&rl(e.stateNode.containerInfo),Sn(e),null;case 10:return Yp(e.type._context),Sn(e),null;case 17:return qn(e.type)&&vu(),Sn(e),null;case 19:if(Pt(Ut),s=e.memoizedState,s===null)return Sn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)la(s,!1);else{if(tn!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=Eu(n),o!==null){for(e.flags|=128,la(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Rt(Ut,Ut.current&1|2),e.child}n=n.sibling}s.tail!==null&&Vt()>ko&&(e.flags|=128,i=!0,la(s,!1),e.lanes=4194304)}else{if(!i)if(n=Eu(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),la(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!It)return Sn(e),null}else 2*Vt()-s.renderingStartTime>ko&&t!==1073741824&&(e.flags|=128,i=!0,la(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Vt(),e.sibling=null,t=Ut.current,Rt(Ut,i?t&1|2:t&1),e):(Sn(e),null);case 22:case 23:return cm(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?jn&1073741824&&(Sn(e),e.subtreeFlags&6&&(e.flags|=8192)):Sn(e),null;case 24:return null;case 25:return null}throw Error(xe(156,e.tag))}function b1(n,e){switch(Vp(e),e.tag){case 1:return qn(e.type)&&vu(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return Fo(),Pt(Xn),Pt(Pn),Qp(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return Jp(e),null;case 13:if(Pt(Ut),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(xe(340));Do()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Pt(Ut),null;case 4:return Fo(),null;case 10:return Yp(e.type._context),null;case 22:case 23:return cm(),null;case 24:return null;default:return null}}var Zl=!1,Tn=!1,R1=typeof WeakSet=="function"?WeakSet:Set,ze=null;function xo(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){Bt(n,e,i)}else t.current=null}function yd(n,e,t){try{t()}catch(i){Bt(n,e,i)}}var lg=!1;function C1(n,e){if(id=du,n=j_(),Hp(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,c=0,u=0,h=n,f=null;t:for(;;){for(var p;h!==t||r!==0&&h.nodeType!==3||(a=o+r),h!==s||i!==0&&h.nodeType!==3||(l=o+i),h.nodeType===3&&(o+=h.nodeValue.length),(p=h.firstChild)!==null;)f=h,h=p;for(;;){if(h===n)break t;if(f===t&&++c===r&&(a=o),f===s&&++u===i&&(l=o),(p=h.nextSibling)!==null)break;h=f,f=h.parentNode}h=p}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(rd={focusedElem:n,selectionRange:t},du=!1,ze=e;ze!==null;)if(e=ze,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,ze=n;else for(;ze!==null;){e=ze;try{var m=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var M=m.memoizedProps,v=m.memoizedState,d=e.stateNode,g=d.getSnapshotBeforeUpdate(e.elementType===e.type?M:Ci(e.type,M),v);d.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var x=e.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(xe(163))}}catch(y){Bt(e,e.return,y)}if(n=e.sibling,n!==null){n.return=e.return,ze=n;break}ze=e.return}return m=lg,lg=!1,m}function Ha(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&yd(e,t,s)}r=r.next}while(r!==i)}}function nh(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function Md(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function Kx(n){var e=n.alternate;e!==null&&(n.alternate=null,Kx(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[Zi],delete e[ol],delete e[ad],delete e[h1],delete e[f1])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Zx(n){return n.tag===5||n.tag===3||n.tag===4}function cg(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Zx(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Sd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=gu));else if(i!==4&&(n=n.child,n!==null))for(Sd(n,e,t),n=n.sibling;n!==null;)Sd(n,e,t),n=n.sibling}function wd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(wd(n,e,t),n=n.sibling;n!==null;)wd(n,e,t),n=n.sibling}var dn=null,Pi=!1;function Rr(n,e,t){for(t=t.child;t!==null;)Jx(n,e,t),t=t.sibling}function Jx(n,e,t){if(Ji&&typeof Ji.onCommitFiberUnmount=="function")try{Ji.onCommitFiberUnmount($u,t)}catch{}switch(t.tag){case 5:Tn||xo(t,e);case 6:var i=dn,r=Pi;dn=null,Rr(n,e,t),dn=i,Pi=r,dn!==null&&(Pi?(n=dn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):dn.removeChild(t.stateNode));break;case 18:dn!==null&&(Pi?(n=dn,t=t.stateNode,n.nodeType===8?Ih(n.parentNode,t):n.nodeType===1&&Ih(n,t),tl(n)):Ih(dn,t.stateNode));break;case 4:i=dn,r=Pi,dn=t.stateNode.containerInfo,Pi=!0,Rr(n,e,t),dn=i,Pi=r;break;case 0:case 11:case 14:case 15:if(!Tn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&yd(t,e,o),r=r.next}while(r!==i)}Rr(n,e,t);break;case 1:if(!Tn&&(xo(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){Bt(t,e,a)}Rr(n,e,t);break;case 21:Rr(n,e,t);break;case 22:t.mode&1?(Tn=(i=Tn)||t.memoizedState!==null,Rr(n,e,t),Tn=i):Rr(n,e,t);break;default:Rr(n,e,t)}}function ug(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new R1),e.forEach(function(i){var r=k1.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function Ti(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:dn=a.stateNode,Pi=!1;break e;case 3:dn=a.stateNode.containerInfo,Pi=!0;break e;case 4:dn=a.stateNode.containerInfo,Pi=!0;break e}a=a.return}if(dn===null)throw Error(xe(160));Jx(s,o,r),dn=null,Pi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){Bt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Qx(e,n),e=e.sibling}function Qx(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Ti(e,n),Vi(n),i&4){try{Ha(3,n,n.return),nh(3,n)}catch(M){Bt(n,n.return,M)}try{Ha(5,n,n.return)}catch(M){Bt(n,n.return,M)}}break;case 1:Ti(e,n),Vi(n),i&512&&t!==null&&xo(t,t.return);break;case 5:if(Ti(e,n),Vi(n),i&512&&t!==null&&xo(t,t.return),n.flags&32){var r=n.stateNode;try{Ja(r,"")}catch(M){Bt(n,n.return,M)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&y_(r,s),Yf(a,o);var c=Yf(a,s);for(o=0;o<l.length;o+=2){var u=l[o],h=l[o+1];u==="style"?T_(r,h):u==="dangerouslySetInnerHTML"?w_(r,h):u==="children"?Ja(r,h):Rp(r,u,h,c)}switch(a){case"input":Gf(r,s);break;case"textarea":M_(r,s);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?So(r,!!s.multiple,p,!1):f!==!!s.multiple&&(s.defaultValue!=null?So(r,!!s.multiple,s.defaultValue,!0):So(r,!!s.multiple,s.multiple?[]:"",!1))}r[ol]=s}catch(M){Bt(n,n.return,M)}}break;case 6:if(Ti(e,n),Vi(n),i&4){if(n.stateNode===null)throw Error(xe(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(M){Bt(n,n.return,M)}}break;case 3:if(Ti(e,n),Vi(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{tl(e.containerInfo)}catch(M){Bt(n,n.return,M)}break;case 4:Ti(e,n),Vi(n);break;case 13:Ti(e,n),Vi(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(am=Vt())),i&4&&ug(n);break;case 22:if(u=t!==null&&t.memoizedState!==null,n.mode&1?(Tn=(c=Tn)||u,Ti(e,n),Tn=c):Ti(e,n),Vi(n),i&8192){if(c=n.memoizedState!==null,(n.stateNode.isHidden=c)&&!u&&n.mode&1)for(ze=n,u=n.child;u!==null;){for(h=ze=u;ze!==null;){switch(f=ze,p=f.child,f.tag){case 0:case 11:case 14:case 15:Ha(4,f,f.return);break;case 1:xo(f,f.return);var m=f.stateNode;if(typeof m.componentWillUnmount=="function"){i=f,t=f.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(M){Bt(i,t,M)}}break;case 5:xo(f,f.return);break;case 22:if(f.memoizedState!==null){fg(h);continue}}p!==null?(p.return=f,ze=p):fg(h)}u=u.sibling}e:for(u=null,h=n;;){if(h.tag===5){if(u===null){u=h;try{r=h.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=h.stateNode,l=h.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=E_("display",o))}catch(M){Bt(n,n.return,M)}}}else if(h.tag===6){if(u===null)try{h.stateNode.nodeValue=c?"":h.memoizedProps}catch(M){Bt(n,n.return,M)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===n)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===n)break e;for(;h.sibling===null;){if(h.return===null||h.return===n)break e;u===h&&(u=null),h=h.return}u===h&&(u=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:Ti(e,n),Vi(n),i&4&&ug(n);break;case 21:break;default:Ti(e,n),Vi(n)}}function Vi(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(Zx(t)){var i=t;break e}t=t.return}throw Error(xe(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Ja(r,""),i.flags&=-33);var s=cg(n);wd(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=cg(n);Sd(n,a,o);break;default:throw Error(xe(161))}}catch(l){Bt(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function P1(n,e,t){ze=n,jx(n)}function jx(n,e,t){for(var i=(n.mode&1)!==0;ze!==null;){var r=ze,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Zl;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||Tn;a=Zl;var c=Tn;if(Zl=o,(Tn=l)&&!c)for(ze=r;ze!==null;)o=ze,l=o.child,o.tag===22&&o.memoizedState!==null?dg(r):l!==null?(l.return=o,ze=l):dg(r);for(;s!==null;)ze=s,jx(s),s=s.sibling;ze=r,Zl=a,Tn=c}hg(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,ze=s):hg(n)}}function hg(n){for(;ze!==null;){var e=ze;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Tn||nh(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Tn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:Ci(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&K0(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}K0(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var u=c.memoizedState;if(u!==null){var h=u.dehydrated;h!==null&&tl(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(xe(163))}Tn||e.flags&512&&Md(e)}catch(f){Bt(e,e.return,f)}}if(e===n){ze=null;break}if(t=e.sibling,t!==null){t.return=e.return,ze=t;break}ze=e.return}}function fg(n){for(;ze!==null;){var e=ze;if(e===n){ze=null;break}var t=e.sibling;if(t!==null){t.return=e.return,ze=t;break}ze=e.return}}function dg(n){for(;ze!==null;){var e=ze;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{nh(4,e)}catch(l){Bt(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Bt(e,r,l)}}var s=e.return;try{Md(e)}catch(l){Bt(e,s,l)}break;case 5:var o=e.return;try{Md(e)}catch(l){Bt(e,o,l)}}}catch(l){Bt(e,e.return,l)}if(e===n){ze=null;break}var a=e.sibling;if(a!==null){a.return=e.return,ze=a;break}ze=e.return}}var L1=Math.ceil,bu=Tr.ReactCurrentDispatcher,sm=Tr.ReactCurrentOwner,_i=Tr.ReactCurrentBatchConfig,vt=0,hn=null,Kt=null,mn=0,jn=0,yo=os(0),tn=0,fl=null,Ls=0,ih=0,om=0,Ga=null,Gn=null,am=0,ko=1/0,fr=null,Ru=!1,Ed=null,Jr=null,Jl=!1,Gr=null,Cu=0,Va=0,Td=null,Kc=-1,Zc=0;function On(){return vt&6?Vt():Kc!==-1?Kc:Kc=Vt()}function Qr(n){return n.mode&1?vt&2&&mn!==0?mn&-mn:p1.transition!==null?(Zc===0&&(Zc=O_()),Zc):(n=St,n!==0||(n=window.event,n=n===void 0?16:W_(n.type)),n):1}function zi(n,e,t,i){if(50<Va)throw Va=0,Td=null,Error(xe(185));Cl(n,t,i),(!(vt&2)||n!==hn)&&(n===hn&&(!(vt&2)&&(ih|=t),tn===4&&zr(n,mn)),Yn(n,i),t===1&&vt===0&&!(e.mode&1)&&(ko=Vt()+500,ju&&as()))}function Yn(n,e){var t=n.callbackNode;pS(n,e);var i=fu(n,n===hn?mn:0);if(i===0)t!==null&&S0(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&S0(t),e===1)n.tag===0?d1(pg.bind(null,n)):cx(pg.bind(null,n)),c1(function(){!(vt&6)&&as()}),t=null;else{switch(k_(i)){case 1:t=Np;break;case 4:t=U_;break;case 16:t=hu;break;case 536870912:t=F_;break;default:t=hu}t=ay(t,ey.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function ey(n,e){if(Kc=-1,Zc=0,vt&6)throw Error(xe(327));var t=n.callbackNode;if(bo()&&n.callbackNode!==t)return null;var i=fu(n,n===hn?mn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=Pu(n,i);else{e=i;var r=vt;vt|=2;var s=ny();(hn!==n||mn!==e)&&(fr=null,ko=Vt()+500,ws(n,e));do try{D1();break}catch(a){ty(n,a)}while(!0);qp(),bu.current=s,vt=r,Kt!==null?e=0:(hn=null,mn=0,e=tn)}if(e!==0){if(e===2&&(r=Qf(n),r!==0&&(i=r,e=Ad(n,r))),e===1)throw t=fl,ws(n,0),zr(n,i),Yn(n,Vt()),t;if(e===6)zr(n,i);else{if(r=n.current.alternate,!(i&30)&&!I1(r)&&(e=Pu(n,i),e===2&&(s=Qf(n),s!==0&&(i=s,e=Ad(n,s))),e===1))throw t=fl,ws(n,0),zr(n,i),Yn(n,Vt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(xe(345));case 2:vs(n,Gn,fr);break;case 3:if(zr(n,i),(i&130023424)===i&&(e=am+500-Vt(),10<e)){if(fu(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){On(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=od(vs.bind(null,n,Gn,fr),e);break}vs(n,Gn,fr);break;case 4:if(zr(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-ki(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Vt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*L1(i/1960))-i,10<i){n.timeoutHandle=od(vs.bind(null,n,Gn,fr),i);break}vs(n,Gn,fr);break;case 5:vs(n,Gn,fr);break;default:throw Error(xe(329))}}}return Yn(n,Vt()),n.callbackNode===t?ey.bind(null,n):null}function Ad(n,e){var t=Ga;return n.current.memoizedState.isDehydrated&&(ws(n,e).flags|=256),n=Pu(n,e),n!==2&&(e=Gn,Gn=t,e!==null&&bd(e)),n}function bd(n){Gn===null?Gn=n:Gn.push.apply(Gn,n)}function I1(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Hi(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function zr(n,e){for(e&=~om,e&=~ih,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-ki(e),i=1<<t;n[t]=-1,e&=~i}}function pg(n){if(vt&6)throw Error(xe(327));bo();var e=fu(n,0);if(!(e&1))return Yn(n,Vt()),null;var t=Pu(n,e);if(n.tag!==0&&t===2){var i=Qf(n);i!==0&&(e=i,t=Ad(n,i))}if(t===1)throw t=fl,ws(n,0),zr(n,e),Yn(n,Vt()),t;if(t===6)throw Error(xe(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,vs(n,Gn,fr),Yn(n,Vt()),null}function lm(n,e){var t=vt;vt|=1;try{return n(e)}finally{vt=t,vt===0&&(ko=Vt()+500,ju&&as())}}function Is(n){Gr!==null&&Gr.tag===0&&!(vt&6)&&bo();var e=vt;vt|=1;var t=_i.transition,i=St;try{if(_i.transition=null,St=1,n)return n()}finally{St=i,_i.transition=t,vt=e,!(vt&6)&&as()}}function cm(){jn=yo.current,Pt(yo)}function ws(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,l1(t)),Kt!==null)for(t=Kt.return;t!==null;){var i=t;switch(Vp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&vu();break;case 3:Fo(),Pt(Xn),Pt(Pn),Qp();break;case 5:Jp(i);break;case 4:Fo();break;case 13:Pt(Ut);break;case 19:Pt(Ut);break;case 10:Yp(i.type._context);break;case 22:case 23:cm()}t=t.return}if(hn=n,Kt=n=jr(n.current,null),mn=jn=e,tn=0,fl=null,om=ih=Ls=0,Gn=Ga=null,ys!==null){for(e=0;e<ys.length;e++)if(t=ys[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}ys=null}return n}function ty(n,e){do{var t=Kt;try{if(qp(),qc.current=Au,Tu){for(var i=kt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Tu=!1}if(Ps=0,cn=jt=kt=null,Ba=!1,cl=0,sm.current=null,t===null||t.return===null){tn=1,fl=e,Kt=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=mn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,u=a,h=u.tag;if(!(u.mode&1)&&(h===0||h===11||h===15)){var f=u.alternate;f?(u.updateQueue=f.updateQueue,u.memoizedState=f.memoizedState,u.lanes=f.lanes):(u.updateQueue=null,u.memoizedState=null)}var p=tg(o);if(p!==null){p.flags&=-257,ng(p,o,a,s,e),p.mode&1&&eg(s,c,e),e=p,l=c;var m=e.updateQueue;if(m===null){var M=new Set;M.add(l),e.updateQueue=M}else m.add(l);break e}else{if(!(e&1)){eg(s,c,e),um();break e}l=Error(xe(426))}}else if(It&&a.mode&1){var v=tg(o);if(v!==null){!(v.flags&65536)&&(v.flags|=256),ng(v,o,a,s,e),Wp(Oo(l,a));break e}}s=l=Oo(l,a),tn!==4&&(tn=2),Ga===null?Ga=[s]:Ga.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var d=kx(s,l,e);$0(s,d);break e;case 1:a=l;var g=s.type,x=s.stateNode;if(!(s.flags&128)&&(typeof g.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(Jr===null||!Jr.has(x)))){s.flags|=65536,e&=-e,s.lanes|=e;var y=zx(s,a,e);$0(s,y);break e}}s=s.return}while(s!==null)}ry(t)}catch(T){e=T,Kt===t&&t!==null&&(Kt=t=t.return);continue}break}while(!0)}function ny(){var n=bu.current;return bu.current=Au,n===null?Au:n}function um(){(tn===0||tn===3||tn===2)&&(tn=4),hn===null||!(Ls&268435455)&&!(ih&268435455)||zr(hn,mn)}function Pu(n,e){var t=vt;vt|=2;var i=ny();(hn!==n||mn!==e)&&(fr=null,ws(n,e));do try{N1();break}catch(r){ty(n,r)}while(!0);if(qp(),vt=t,bu.current=i,Kt!==null)throw Error(xe(261));return hn=null,mn=0,tn}function N1(){for(;Kt!==null;)iy(Kt)}function D1(){for(;Kt!==null&&!sS();)iy(Kt)}function iy(n){var e=oy(n.alternate,n,jn);n.memoizedProps=n.pendingProps,e===null?ry(n):Kt=e,sm.current=null}function ry(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=b1(t,e),t!==null){t.flags&=32767,Kt=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{tn=6,Kt=null;return}}else if(t=A1(t,e,jn),t!==null){Kt=t;return}if(e=e.sibling,e!==null){Kt=e;return}Kt=e=n}while(e!==null);tn===0&&(tn=5)}function vs(n,e,t){var i=St,r=_i.transition;try{_i.transition=null,St=1,U1(n,e,t,i)}finally{_i.transition=r,St=i}return null}function U1(n,e,t,i){do bo();while(Gr!==null);if(vt&6)throw Error(xe(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(xe(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(mS(n,s),n===hn&&(Kt=hn=null,mn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Jl||(Jl=!0,ay(hu,function(){return bo(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=_i.transition,_i.transition=null;var o=St;St=1;var a=vt;vt|=4,sm.current=null,C1(n,t),Qx(t,n),t1(rd),du=!!id,rd=id=null,n.current=t,P1(t),oS(),vt=a,St=o,_i.transition=s}else n.current=t;if(Jl&&(Jl=!1,Gr=n,Cu=r),s=n.pendingLanes,s===0&&(Jr=null),cS(t.stateNode),Yn(n,Vt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(Ru)throw Ru=!1,n=Ed,Ed=null,n;return Cu&1&&n.tag!==0&&bo(),s=n.pendingLanes,s&1?n===Td?Va++:(Va=0,Td=n):Va=0,as(),null}function bo(){if(Gr!==null){var n=k_(Cu),e=_i.transition,t=St;try{if(_i.transition=null,St=16>n?16:n,Gr===null)var i=!1;else{if(n=Gr,Gr=null,Cu=0,vt&6)throw Error(xe(331));var r=vt;for(vt|=4,ze=n.current;ze!==null;){var s=ze,o=s.child;if(ze.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(ze=c;ze!==null;){var u=ze;switch(u.tag){case 0:case 11:case 15:Ha(8,u,s)}var h=u.child;if(h!==null)h.return=u,ze=h;else for(;ze!==null;){u=ze;var f=u.sibling,p=u.return;if(Kx(u),u===c){ze=null;break}if(f!==null){f.return=p,ze=f;break}ze=p}}}var m=s.alternate;if(m!==null){var M=m.child;if(M!==null){m.child=null;do{var v=M.sibling;M.sibling=null,M=v}while(M!==null)}}ze=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,ze=o;else e:for(;ze!==null;){if(s=ze,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Ha(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,ze=d;break e}ze=s.return}}var g=n.current;for(ze=g;ze!==null;){o=ze;var x=o.child;if(o.subtreeFlags&2064&&x!==null)x.return=o,ze=x;else e:for(o=g;ze!==null;){if(a=ze,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:nh(9,a)}}catch(T){Bt(a,a.return,T)}if(a===o){ze=null;break e}var y=a.sibling;if(y!==null){y.return=a.return,ze=y;break e}ze=a.return}}if(vt=r,as(),Ji&&typeof Ji.onPostCommitFiberRoot=="function")try{Ji.onPostCommitFiberRoot($u,n)}catch{}i=!0}return i}finally{St=t,_i.transition=e}}return!1}function mg(n,e,t){e=Oo(t,e),e=kx(n,e,1),n=Zr(n,e,1),e=On(),n!==null&&(Cl(n,1,e),Yn(n,e))}function Bt(n,e,t){if(n.tag===3)mg(n,n,t);else for(;e!==null;){if(e.tag===3){mg(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Jr===null||!Jr.has(i))){n=Oo(t,n),n=zx(e,n,1),e=Zr(e,n,1),n=On(),e!==null&&(Cl(e,1,n),Yn(e,n));break}}e=e.return}}function F1(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=On(),n.pingedLanes|=n.suspendedLanes&t,hn===n&&(mn&t)===t&&(tn===4||tn===3&&(mn&130023424)===mn&&500>Vt()-am?ws(n,0):om|=t),Yn(n,e)}function sy(n,e){e===0&&(n.mode&1?(e=Hl,Hl<<=1,!(Hl&130023424)&&(Hl=4194304)):e=1);var t=On();n=wr(n,e),n!==null&&(Cl(n,e,t),Yn(n,t))}function O1(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),sy(n,t)}function k1(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(xe(314))}i!==null&&i.delete(e),sy(n,t)}var oy;oy=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||Xn.current)Wn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return Wn=!1,T1(n,e,t);Wn=!!(n.flags&131072)}else Wn=!1,It&&e.flags&1048576&&ux(e,yu,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;$c(n,e),n=e.pendingProps;var r=No(e,Pn.current);Ao(e,t),r=em(null,e,i,n,r,t);var s=tm();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,qn(i)?(s=!0,_u(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Kp(e),r.updater=th,e.stateNode=r,r._reactInternals=e,dd(e,i,n,t),e=gd(null,e,i,!0,s,t)):(e.tag=0,It&&s&&Gp(e),Un(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch($c(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=B1(i),n=Ci(i,n),r){case 0:e=md(null,e,i,n,t);break e;case 1:e=sg(null,e,i,n,t);break e;case 11:e=ig(null,e,i,n,t);break e;case 14:e=rg(null,e,i,Ci(i.type,n),t);break e}throw Error(xe(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ci(i,r),md(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ci(i,r),sg(n,e,i,r,t);case 3:e:{if(Vx(e),n===null)throw Error(xe(387));i=e.pendingProps,s=e.memoizedState,r=s.element,gx(n,e),wu(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Oo(Error(xe(423)),e),e=og(n,e,i,t,r);break e}else if(i!==r){r=Oo(Error(xe(424)),e),e=og(n,e,i,t,r);break e}else for(si=Kr(e.stateNode.containerInfo.firstChild),oi=e,It=!0,Li=null,t=px(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Do(),i===r){e=Er(n,e,t);break e}Un(n,e,i,t)}e=e.child}return e;case 5:return vx(e),n===null&&ud(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,sd(i,r)?o=null:s!==null&&sd(i,s)&&(e.flags|=32),Gx(n,e),Un(n,e,o,t),e.child;case 6:return n===null&&ud(e),null;case 13:return Wx(n,e,t);case 4:return Zp(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=Uo(e,null,i,t):Un(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ci(i,r),ig(n,e,i,r,t);case 7:return Un(n,e,e.pendingProps,t),e.child;case 8:return Un(n,e,e.pendingProps.children,t),e.child;case 12:return Un(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Rt(Mu,i._currentValue),i._currentValue=o,s!==null)if(Hi(s.value,o)){if(s.children===r.children&&!Xn.current){e=Er(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=_r(-1,t&-t),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var u=c.pending;u===null?l.next=l:(l.next=u.next,u.next=l),c.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),hd(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(xe(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),hd(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Un(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Ao(e,t),r=xi(r),i=i(r),e.flags|=1,Un(n,e,i,t),e.child;case 14:return i=e.type,r=Ci(i,e.pendingProps),r=Ci(i.type,r),rg(n,e,i,r,t);case 15:return Bx(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ci(i,r),$c(n,e),e.tag=1,qn(i)?(n=!0,_u(e)):n=!1,Ao(e,t),Ox(e,i,r),dd(e,i,r,t),gd(null,e,i,!0,n,t);case 19:return Xx(n,e,t);case 22:return Hx(n,e,t)}throw Error(xe(156,e.tag))};function ay(n,e){return D_(n,e)}function z1(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function vi(n,e,t,i){return new z1(n,e,t,i)}function hm(n){return n=n.prototype,!(!n||!n.isReactComponent)}function B1(n){if(typeof n=="function")return hm(n)?1:0;if(n!=null){if(n=n.$$typeof,n===Pp)return 11;if(n===Lp)return 14}return 2}function jr(n,e){var t=n.alternate;return t===null?(t=vi(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function Jc(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")hm(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case co:return Es(t.children,r,s,e);case Cp:o=8,r|=8;break;case Of:return n=vi(12,t,e,r|2),n.elementType=Of,n.lanes=s,n;case kf:return n=vi(13,t,e,r),n.elementType=kf,n.lanes=s,n;case zf:return n=vi(19,t,e,r),n.elementType=zf,n.lanes=s,n;case v_:return rh(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case m_:o=10;break e;case g_:o=9;break e;case Pp:o=11;break e;case Lp:o=14;break e;case Dr:o=16,i=null;break e}throw Error(xe(130,n==null?n:typeof n,""))}return e=vi(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function Es(n,e,t,i){return n=vi(7,n,i,e),n.lanes=t,n}function rh(n,e,t,i){return n=vi(22,n,i,e),n.elementType=v_,n.lanes=t,n.stateNode={isHidden:!1},n}function Bh(n,e,t){return n=vi(6,n,null,e),n.lanes=t,n}function Hh(n,e,t){return e=vi(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function H1(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Mh(0),this.expirationTimes=Mh(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Mh(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function fm(n,e,t,i,r,s,o,a,l){return n=new H1(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=vi(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Kp(s),n}function G1(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:lo,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function ly(n){if(!n)return ts;n=n._reactInternals;e:{if(Bs(n)!==n||n.tag!==1)throw Error(xe(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(qn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(xe(171))}if(n.tag===1){var t=n.type;if(qn(t))return lx(n,t,e)}return e}function cy(n,e,t,i,r,s,o,a,l){return n=fm(t,i,!0,n,r,s,o,a,l),n.context=ly(null),t=n.current,i=On(),r=Qr(t),s=_r(i,r),s.callback=e??null,Zr(t,s,r),n.current.lanes=r,Cl(n,r,i),Yn(n,i),n}function sh(n,e,t,i){var r=e.current,s=On(),o=Qr(r);return t=ly(t),e.context===null?e.context=t:e.pendingContext=t,e=_r(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=Zr(r,e,o),n!==null&&(zi(n,r,o,s),Xc(n,r,o)),o}function Lu(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function gg(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function dm(n,e){gg(n,e),(n=n.alternate)&&gg(n,e)}function V1(){return null}var uy=typeof reportError=="function"?reportError:function(n){console.error(n)};function pm(n){this._internalRoot=n}oh.prototype.render=pm.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(xe(409));sh(n,e,null,null)};oh.prototype.unmount=pm.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;Is(function(){sh(null,n,null,null)}),e[Sr]=null}};function oh(n){this._internalRoot=n}oh.prototype.unstable_scheduleHydration=function(n){if(n){var e=H_();n={blockedOn:null,target:n,priority:e};for(var t=0;t<kr.length&&e!==0&&e<kr[t].priority;t++);kr.splice(t,0,n),t===0&&V_(n)}};function mm(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function ah(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function vg(){}function W1(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=Lu(o);s.call(c)}}var o=cy(e,i,n,0,null,!1,!1,"",vg);return n._reactRootContainer=o,n[Sr]=o.current,rl(n.nodeType===8?n.parentNode:n),Is(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=Lu(l);a.call(c)}}var l=fm(n,0,!1,null,null,!1,!1,"",vg);return n._reactRootContainer=l,n[Sr]=l.current,rl(n.nodeType===8?n.parentNode:n),Is(function(){sh(e,l,t,i)}),l}function lh(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=Lu(o);a.call(l)}}sh(e,o,n,r)}else o=W1(t,e,n,r,i);return Lu(o)}z_=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=ba(e.pendingLanes);t!==0&&(Dp(e,t|1),Yn(e,Vt()),!(vt&6)&&(ko=Vt()+500,as()))}break;case 13:Is(function(){var i=wr(n,1);if(i!==null){var r=On();zi(i,n,1,r)}}),dm(n,1)}};Up=function(n){if(n.tag===13){var e=wr(n,134217728);if(e!==null){var t=On();zi(e,n,134217728,t)}dm(n,134217728)}};B_=function(n){if(n.tag===13){var e=Qr(n),t=wr(n,e);if(t!==null){var i=On();zi(t,n,e,i)}dm(n,e)}};H_=function(){return St};G_=function(n,e){var t=St;try{return St=n,e()}finally{St=t}};Kf=function(n,e,t){switch(e){case"input":if(Gf(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=Qu(i);if(!r)throw Error(xe(90));x_(i),Gf(i,r)}}}break;case"textarea":M_(n,t);break;case"select":e=t.value,e!=null&&So(n,!!t.multiple,e,!1)}};R_=lm;C_=Is;var X1={usingClientEntryPoint:!1,Events:[Ll,po,Qu,A_,b_,lm]},ca={findFiberByHostInstance:xs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},q1={bundleType:ca.bundleType,version:ca.version,rendererPackageName:ca.rendererPackageName,rendererConfig:ca.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Tr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=I_(n),n===null?null:n.stateNode},findFiberByHostInstance:ca.findFiberByHostInstance||V1,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ql=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ql.isDisabled&&Ql.supportsFiber)try{$u=Ql.inject(q1),Ji=Ql}catch{}}li.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=X1;li.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!mm(e))throw Error(xe(200));return G1(n,e,null,t)};li.createRoot=function(n,e){if(!mm(n))throw Error(xe(299));var t=!1,i="",r=uy;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=fm(n,1,!1,null,null,t,!1,i,r),n[Sr]=e.current,rl(n.nodeType===8?n.parentNode:n),new pm(e)};li.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(xe(188)):(n=Object.keys(n).join(","),Error(xe(268,n)));return n=I_(e),n=n===null?null:n.stateNode,n};li.flushSync=function(n){return Is(n)};li.hydrate=function(n,e,t){if(!ah(e))throw Error(xe(200));return lh(null,n,e,!0,t)};li.hydrateRoot=function(n,e,t){if(!mm(n))throw Error(xe(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=uy;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=cy(e,null,n,1,t??null,r,!1,s,o),n[Sr]=e.current,rl(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new oh(e)};li.render=function(n,e,t){if(!ah(e))throw Error(xe(200));return lh(null,n,e,!1,t)};li.unmountComponentAtNode=function(n){if(!ah(n))throw Error(xe(40));return n._reactRootContainer?(Is(function(){lh(null,null,n,!1,function(){n._reactRootContainer=null,n[Sr]=null})}),!0):!1};li.unstable_batchedUpdates=lm;li.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!ah(t))throw Error(xe(200));if(n==null||n._reactInternals===void 0)throw Error(xe(38));return lh(n,e,t,!1,i)};li.version="18.3.1-next-f1338f8080-20240426";function hy(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(hy)}catch(n){console.error(n)}}hy(),h_.exports=li;var Y1=h_.exports,fy,_g=Y1;fy=_g.createRoot,_g.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const gm="187",$1=0,xg=1,K1=2,Qc=1,dy=2,Ca=3,Ns=0,Rn=1,en=2,Ts=0,Wa=1,Iu=2,yg=3,Mg=4,Z1=5,so=100,J1=101,Q1=102,j1=103,ew=104,tw=200,nw=201,iw=202,rw=203,py=204,my=205,sw=206,ow=207,aw=208,lw=209,cw=210,uw=211,hw=212,fw=213,dw=214,Rd=0,Cd=1,Pd=2,dl=3,Ld=4,Id=5,Nd=6,Dd=7,ch=0,pw=1,mw=2,xr=0,vm=1,_m=2,xm=3,uh=4,ym=5,Mm=6,Sm=7,gy=300,zo=301,pl=302,Gh=303,Vh=304,ml=1e3,vr=1001,Ud=1002,pn=1003,gw=1004,jl=1005,An=1006,Wh=1007,Vr=1008,Vn=1009,vy=1010,_y=1011,gl=1012,wm=1013,ji=1014,Di=1015,kn=1016,Em=1017,Tm=1018,Bo=1020,xy=35902,yy=35899,My=1021,Sy=1022,Ui=1023,ns=1026,Wr=1027,Am=1028,bm=1029,Ds=1030,Rm=1031,Cm=1033,jc=33776,eu=33777,tu=33778,nu=33779,Fd=35840,Od=35841,kd=35842,zd=35843,Bd=36196,Hd=37492,Gd=37496,Vd=37488,Wd=37489,Nu=37490,Xd=37491,qd=37808,Yd=37809,$d=37810,Kd=37811,Zd=37812,Jd=37813,Qd=37814,jd=37815,ep=37816,tp=37817,np=37818,ip=37819,rp=37820,sp=37821,op=36492,ap=36494,lp=36495,cp=36283,up=36284,Du=36285,hp=36286,vw=3200,Ho=0,_w=1,Br="",ei="srgb",Uu="srgb-linear",Fu="linear",Mt="srgb",Xh=7680,xw=519,yw=512,Mw=513,Sw=514,wy=515,ww=516,Ew=517,Ey=518,Ty=519,Tw=35044,iu=35048,Sg="300 es",Fi=2e3,vl=2001;function Aw(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ou(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function bw(){const n=Ou("canvas");return n.style.display="block",n}const wg={};function Eg(...n){const e="THREE."+n.shift();console.log(e,...n)}function Ay(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function et(...n){n=Ay(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function _t(...n){n=Ay(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ro(...n){const e=n.join(" ");e in wg||(wg[e]=!0,et(...n))}function Rw(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const Cw={[Rd]:Rd,[Pd]:Nd,[Ld]:Ld,[dl]:Id,[Cd]:Cd,[Nd]:Pd,[Dd]:Dd,[Id]:dl};class Hs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qh=Math.PI/180,fp=180/Math.PI;function Jo(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[t&63|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]).toLowerCase()}function at(n,e,t){return Math.max(e,Math.min(t,n))}function Pw(n,e){return(n%e+e)%e}function Yh(n,e,t){return(1-t)*n+t*e}function Lw(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Pm(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Iw(n,e){if(e.constructor===Float32Array)return n;const t=Pm(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Nw(n,e){if(e.constructor===Float32Array)return n;const t=Pm(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const jm=class jm{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};jm.prototype.isVector2=!0;let he=jm;class Mi{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3],f=s[o+0],p=s[o+1],m=s[o+2],M=s[o+3];if(h!==M||l!==f||c!==p||u!==m){let v=l*f+c*p+u*m+h*M;v<0&&(f=-f,p=-p,m=-m,M=-M,v=-v);let d=1-a;if(v<.9995){const g=Math.acos(v),x=Math.sin(g);d=Math.sin(d*g)/x,a=Math.sin(a*g)/x,l=l*d+f*a,c=c*d+p*a,u=u*d+m*a,h=h*d+M*a}else{l=l*d+f*a,c=c*d+p*a,u=u*d+m*a,h=h*d+M*a;const g=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=g,c*=g,u*=g,h*=g}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[o],f=s[o+1],p=s[o+2],m=s[o+3];return e[t]=a*m+u*h+l*p-c*f,e[t+1]=l*m+u*f+c*h-a*p,e[t+2]=c*m+u*p+a*f-l*h,e[t+3]=u*m-a*h-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),h=a(s/2),f=l(i/2),p=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=f*u*h+c*p*m,this._y=c*p*h-f*u*m,this._z=c*u*m+f*p*h,this._w=c*u*h-f*p*m;break;case"YXZ":this._x=f*u*h+c*p*m,this._y=c*p*h-f*u*m,this._z=c*u*m-f*p*h,this._w=c*u*h+f*p*m;break;case"ZXY":this._x=f*u*h-c*p*m,this._y=c*p*h+f*u*m,this._z=c*u*m+f*p*h,this._w=c*u*h-f*p*m;break;case"ZYX":this._x=f*u*h-c*p*m,this._y=c*p*h+f*u*m,this._z=c*u*m-f*p*h,this._w=c*u*h+f*p*m;break;case"YZX":this._x=f*u*h+c*p*m,this._y=c*p*h+f*u*m,this._z=c*u*m-f*p*h,this._w=c*u*h-f*p*m;break;case"XZY":this._x=f*u*h-c*p*m,this._y=c*p*h-f*u*m,this._z=c*u*m+f*p*h,this._w=c*u*h+f*p*m;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const e0=class e0{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tg.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return $h.copy(this).projectOnVector(e),this.sub($h)}reflect(e){return this.sub($h.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};e0.prototype.isVector3=!0;let R=e0;const $h=new R,Tg=new Mi,t0=class t0{constructor(e,t,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],p=i[5],m=i[8],M=r[0],v=r[3],d=r[6],g=r[1],x=r[4],y=r[7],T=r[2],E=r[5],_=r[8];return s[0]=o*M+a*g+l*T,s[3]=o*v+a*x+l*E,s[6]=o*d+a*y+l*_,s[1]=c*M+u*g+h*T,s[4]=c*v+u*x+h*E,s[7]=c*d+u*y+h*_,s[2]=f*M+p*g+m*T,s[5]=f*v+p*x+m*E,s[8]=f*d+p*y+m*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*s,p=c*s-o*l,m=t*h+i*f+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/m;return e[0]=h*M,e[1]=(r*c-u*i)*M,e[2]=(a*i-r*o)*M,e[3]=f*M,e[4]=(u*t-r*l)*M,e[5]=(r*s-a*t)*M,e[6]=p*M,e[7]=(i*l-c*t)*M,e[8]=(o*t-i*s)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ro("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kh.makeScale(e,t)),this}rotate(e){return Ro("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kh.makeRotation(-e)),this}translate(e,t){return Ro("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};t0.prototype.isMatrix3=!0;let nt=t0;const Kh=new nt,Ag=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bg=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dw(){const n={enabled:!0,workingColorSpace:Uu,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Mt&&(r.r=yr(r.r),r.g=yr(r.g),r.b=yr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(r.r=Co(r.r),r.g=Co(r.g),r.b=Co(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Br?Fu:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Uu]:{primaries:e,whitePoint:i,transfer:Fu,toXYZ:Ag,fromXYZ:bg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ei},outputColorSpaceConfig:{drawingBufferColorSpace:ei}},[ei]:{primaries:e,whitePoint:i,transfer:Mt,toXYZ:Ag,fromXYZ:bg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ei}}}),n}const ht=Dw();function yr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Co(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Vs;class Uw{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Vs===void 0&&(Vs=Ou("canvas")),Vs.width=e.width,Vs.height=e.height;const r=Vs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Vs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ou("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=yr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(yr(t[i]/255)*255):t[i]=yr(t[i]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Fw=0;class Lm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Fw++}),this.uuid=Jo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Zh(r[o].image)):s.push(Zh(r[o]))}else s=Zh(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Zh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Uw.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}let Ow=0;const Jh=new R;class Cn extends Hs{constructor(e=Cn.DEFAULT_IMAGE,t=Cn.DEFAULT_MAPPING,i=vr,r=vr,s=An,o=Vr,a=Ui,l=Vn,c=Cn.DEFAULT_ANISOTROPY,u=Br){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ow++}),this.uuid=Jo(),this.name="",this.source=new Lm(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jh).x}get height(){return this.source.getSize(Jh).y}get depth(){return this.source.getSize(Jh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gy)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ml:e.x=e.x-Math.floor(e.x);break;case vr:e.x=e.x<0?0:1;break;case Ud:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ml:e.y=e.y-Math.floor(e.y);break;case vr:e.y=e.y<0?0:1;break;case Ud:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=gy;Cn.DEFAULT_ANISOTROPY=1;const n0=class n0{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],m=l[9],M=l[2],v=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-M)<.01&&Math.abs(m-v)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+M)<.1&&Math.abs(m+v)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,y=(p+1)/2,T=(d+1)/2,E=(u+f)/4,_=(h+M)/4,S=(m+v)/4;return x>y&&x>T?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=E/i,s=_/i):y>T?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=E/r,s=S/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=_/s,r=S/s),this.set(i,r,s,t),this}let g=Math.sqrt((v-m)*(v-m)+(h-M)*(h-M)+(f-u)*(f-u));return Math.abs(g)<.001&&(g=1),this.x=(v-m)/g,this.y=(h-M)/g,this.z=(f-u)/g,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};n0.prototype.isVector4=!0;let Nt=n0;class kw extends Hs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Cn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Lm(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zn extends kw{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class by extends Cn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=pn,this.minFilter=pn,this.wrapR=vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class zw extends Cn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=pn,this.minFilter=pn,this.wrapR=vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const qu=class qu{constructor(e,t,i,r,s,o,a,l,c,u,h,f,p,m,M,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,h,f,p,m,M,v)}set(e,t,i,r,s,o,a,l,c,u,h,f,p,m,M,v){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=f,d[3]=p,d[7]=m,d[11]=M,d[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qu().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Ws.setFromMatrixColumn(e,0).length(),s=1/Ws.setFromMatrixColumn(e,1).length(),o=1/Ws.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=o*u,p=o*h,m=a*u,M=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+m*c,t[5]=f-M*c,t[9]=-a*l,t[2]=M-f*c,t[6]=m+p*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*u,p=l*h,m=c*u,M=c*h;t[0]=f+M*a,t[4]=m*a-p,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-m,t[6]=M+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*u,p=l*h,m=c*u,M=c*h;t[0]=f-M*a,t[4]=-o*h,t[8]=m+p*a,t[1]=p+m*a,t[5]=o*u,t[9]=M-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*u,p=o*h,m=a*u,M=a*h;t[0]=l*u,t[4]=m*c-p,t[8]=f*c+M,t[1]=l*h,t[5]=M*c+f,t[9]=p*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,p=o*c,m=a*l,M=a*c;t[0]=l*u,t[4]=M-f*h,t[8]=m*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*h+m,t[10]=f-M*h}else if(e.order==="XZY"){const f=o*l,p=o*c,m=a*l,M=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+M,t[5]=o*u,t[9]=p*h-m,t[2]=m*h-p,t[6]=a*u,t[10]=M*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bw,e,Hw)}lookAt(e,t,i){const r=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),Cr.crossVectors(i,Zn),Cr.lengthSq()===0&&(Math.abs(i.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),Cr.crossVectors(i,Zn)),Cr.normalize(),ec.crossVectors(Zn,Cr),r[0]=Cr.x,r[4]=ec.x,r[8]=Zn.x,r[1]=Cr.y,r[5]=ec.y,r[9]=Zn.y,r[2]=Cr.z,r[6]=ec.z,r[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],p=i[13],m=i[2],M=i[6],v=i[10],d=i[14],g=i[3],x=i[7],y=i[11],T=i[15],E=r[0],_=r[4],S=r[8],P=r[12],b=r[1],I=r[5],N=r[9],F=r[13],L=r[2],k=r[6],W=r[10],G=r[14],V=r[3],H=r[7],$=r[11],Q=r[15];return s[0]=o*E+a*b+l*L+c*V,s[4]=o*_+a*I+l*k+c*H,s[8]=o*S+a*N+l*W+c*$,s[12]=o*P+a*F+l*G+c*Q,s[1]=u*E+h*b+f*L+p*V,s[5]=u*_+h*I+f*k+p*H,s[9]=u*S+h*N+f*W+p*$,s[13]=u*P+h*F+f*G+p*Q,s[2]=m*E+M*b+v*L+d*V,s[6]=m*_+M*I+v*k+d*H,s[10]=m*S+M*N+v*W+d*$,s[14]=m*P+M*F+v*G+d*Q,s[3]=g*E+x*b+y*L+T*V,s[7]=g*_+x*I+y*k+T*H,s[11]=g*S+x*N+y*W+T*$,s[15]=g*P+x*F+y*G+T*Q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],p=e[14],m=e[3],M=e[7],v=e[11],d=e[15],g=l*p-c*f,x=a*p-c*h,y=a*f-l*h,T=o*p-c*u,E=o*f-l*u,_=o*h-a*u;return t*(M*g-v*x+d*y)-i*(m*g-v*T+d*E)+r*(m*x-M*T+d*_)-s*(m*y-M*E+v*_)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(s*u-a*l)+r*(s*c-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],p=e[11],m=e[12],M=e[13],v=e[14],d=e[15],g=t*a-i*o,x=t*l-r*o,y=t*c-s*o,T=i*l-r*a,E=i*c-s*a,_=r*c-s*l,S=u*M-h*m,P=u*v-f*m,b=u*d-p*m,I=h*v-f*M,N=h*d-p*M,F=f*d-p*v,L=g*F-x*N+y*I+T*b-E*P+_*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/L;return e[0]=(a*F-l*N+c*I)*k,e[1]=(r*N-i*F-s*I)*k,e[2]=(M*_-v*E+d*T)*k,e[3]=(f*E-h*_-p*T)*k,e[4]=(l*b-o*F-c*P)*k,e[5]=(t*F-r*b+s*P)*k,e[6]=(v*y-m*_-d*x)*k,e[7]=(u*_-f*y+p*x)*k,e[8]=(o*N-a*b+c*S)*k,e[9]=(i*b-t*N-s*S)*k,e[10]=(m*E-M*y+d*g)*k,e[11]=(h*y-u*E-p*g)*k,e[12]=(a*P-o*I-l*S)*k,e[13]=(t*I-i*P+r*S)*k,e[14]=(M*x-m*T-v*g)*k,e[15]=(u*T-h*x+f*g)*k,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,f=s*c,p=s*u,m=s*h,M=o*u,v=o*h,d=a*h,g=l*c,x=l*u,y=l*h,T=i.x,E=i.y,_=i.z;return r[0]=(1-(M+d))*T,r[1]=(p+y)*T,r[2]=(m-x)*T,r[3]=0,r[4]=(p-y)*E,r[5]=(1-(f+d))*E,r[6]=(v+g)*E,r[7]=0,r[8]=(m+x)*_,r[9]=(v-g)*_,r[10]=(1-(f+M))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Ws.set(r[0],r[1],r[2]).length();const a=Ws.set(r[4],r[5],r[6]).length(),l=Ws.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Ai.copy(this);const c=1/o,u=1/a,h=1/l;return Ai.elements[0]*=c,Ai.elements[1]*=c,Ai.elements[2]*=c,Ai.elements[4]*=u,Ai.elements[5]*=u,Ai.elements[6]*=u,Ai.elements[8]*=h,Ai.elements[9]*=h,Ai.elements[10]*=h,t.setFromRotationMatrix(Ai),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Fi,l=!1){const c=this.elements,u=2*s/(t-e),h=2*s/(i-r),f=(t+e)/(t-e),p=(i+r)/(i-r);let m,M;if(l)m=s/(o-s),M=o*s/(o-s);else if(a===Fi)m=-(o+s)/(o-s),M=-2*o*s/(o-s);else if(a===vl)m=-o/(o-s),M=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Fi,l=!1){const c=this.elements,u=2/(t-e),h=2/(i-r),f=-(t+e)/(t-e),p=-(i+r)/(i-r);let m,M;if(l)m=1/(o-s),M=o/(o-s);else if(a===Fi)m=-2/(o-s),M=-(o+s)/(o-s);else if(a===vl)m=-1/(o-s),M=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};qu.prototype.isMatrix4=!0;let mt=qu;const Ws=new R,Ai=new mt,Bw=new R(0,0,0),Hw=new R(1,1,1),Cr=new R,ec=new R,Zn=new R,Rg=new mt,Cg=new Mi;class er{constructor(e=0,t=0,i=0,r=er.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(at(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Rg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cg.setFromEuler(this),this.setFromQuaternion(Cg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}er.DEFAULT_ORDER="XYZ";class Ry{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Gw=0;const Pg=new R,Xs=new Mi,ar=new mt,tc=new R,ua=new R,Vw=new R,Ww=new Mi,Lg=new R(1,0,0),Ig=new R(0,1,0),Ng=new R(0,0,1),Dg={type:"added"},Xw={type:"removed"},qs={type:"childadded",child:null},Qh={type:"childremoved",child:null};class rn extends Hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gw++}),this.uuid=Jo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=rn.DEFAULT_UP.clone();const e=new R,t=new er,i=new Mi,r=new R(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new mt},normalMatrix:{value:new nt}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=rn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ry,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.premultiply(Xs),this}rotateX(e){return this.rotateOnAxis(Lg,e)}rotateY(e){return this.rotateOnAxis(Ig,e)}rotateZ(e){return this.rotateOnAxis(Ng,e)}translateOnAxis(e,t){return Pg.copy(e).applyQuaternion(this.quaternion),this.position.add(Pg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lg,e)}translateY(e){return this.translateOnAxis(Ig,e)}translateZ(e){return this.translateOnAxis(Ng,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ar.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?tc.copy(e):tc.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ar.lookAt(ua,tc,this.up):ar.lookAt(tc,ua,this.up),this.quaternion.setFromRotationMatrix(ar),r&&(ar.extractRotation(r.matrixWorld),Xs.setFromRotationMatrix(ar),this.quaternion.premultiply(Xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(_t("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dg),qs.child=e,this.dispatchEvent(qs),qs.child=null):_t("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xw),Qh.child=e,this.dispatchEvent(Qh),Qh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ar.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ar.multiply(e.parent.matrixWorld)),e.applyMatrix4(ar),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dg),qs.child=e,this.dispatchEvent(qs),qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,e,Vw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,Ww,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}rn.DEFAULT_UP=new R(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Zt extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const qw={type:"move"};class jh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const M of e.hand.values()){const v=t.getJointPose(M,i),d=this._getHandJoint(c,M);v!==null&&(d.matrix.fromArray(v.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=v.radius),d.visible=v!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,m=.005;c.inputState.pinching&&f>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qw)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Zt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Cy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pr={h:0,s:0,l:0},nc={h:0,s:0,l:0};function ef(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class De{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ei){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ht.workingColorSpace){return this.r=e,this.g=t,this.b=i,ht.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ht.workingColorSpace){if(e=Pw(e,1),t=at(t,0,1),i=at(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=ef(o,s,e+1/3),this.g=ef(o,s,e),this.b=ef(o,s,e-1/3)}return ht.colorSpaceToWorking(this,r),this}setStyle(e,t=ei){function i(s){s!==void 0&&parseFloat(s)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ei){const i=Cy[e.toLowerCase()];return i!==void 0?this.setHex(i,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yr(e.r),this.g=yr(e.g),this.b=yr(e.b),this}copyLinearToSRGB(e){return this.r=Co(e.r),this.g=Co(e.g),this.b=Co(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ei){return ht.workingToColorSpace(En.copy(this),e),Math.round(at(En.r*255,0,255))*65536+Math.round(at(En.g*255,0,255))*256+Math.round(at(En.b*255,0,255))}getHexString(e=ei){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(En.copy(this),t);const i=En.r,r=En.g,s=En.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=ei){ht.workingToColorSpace(En.copy(this),e);const t=En.r,i=En.g,r=En.b;return e!==ei?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Pr),this.setHSL(Pr.h+e,Pr.s+t,Pr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Pr),e.getHSL(nc);const i=Yh(Pr.h,nc.h,t),r=Yh(Pr.s,nc.s,t),s=Yh(Pr.l,nc.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const En=new De;De.NAMES=Cy;class ku{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new De(e),this.density=t}clone(){return new ku(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Im extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new er,this.environmentIntensity=1,this.environmentRotation=new er,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const bi=new R,lr=new R,tf=new R,cr=new R,Ys=new R,$s=new R,Ug=new R,nf=new R,rf=new R,sf=new R,of=new Nt,af=new Nt,lf=new Nt;class Ii{constructor(e=new R,t=new R,i=new R){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),bi.subVectors(e,t),r.cross(bi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){bi.subVectors(r,t),lr.subVectors(i,t),tf.subVectors(e,t);const o=bi.dot(bi),a=bi.dot(lr),l=bi.dot(tf),c=lr.dot(lr),u=lr.dot(tf),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;const f=1/h,p=(c*l-a*u)*f,m=(o*u-a*l)*f;return s.set(1-p-m,m,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,cr)===null?!1:cr.x>=0&&cr.y>=0&&cr.x+cr.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,cr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,cr.x),l.addScaledVector(o,cr.y),l.addScaledVector(a,cr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return of.setScalar(0),af.setScalar(0),lf.setScalar(0),of.fromBufferAttribute(e,t),af.fromBufferAttribute(e,i),lf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(of,s.x),o.addScaledVector(af,s.y),o.addScaledVector(lf,s.z),o}static isFrontFacing(e,t,i,r){return bi.subVectors(i,t),lr.subVectors(e,t),bi.cross(lr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bi.subVectors(this.c,this.b),lr.subVectors(this.a,this.b),bi.cross(lr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ii.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ii.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Ii.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Ii.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ii.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Ys.subVectors(r,i),$s.subVectors(s,i),nf.subVectors(e,i);const l=Ys.dot(nf),c=$s.dot(nf);if(l<=0&&c<=0)return t.copy(i);rf.subVectors(e,r);const u=Ys.dot(rf),h=$s.dot(rf);if(u>=0&&h<=u)return t.copy(r);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(Ys,o);sf.subVectors(e,s);const p=Ys.dot(sf),m=$s.dot(sf);if(m>=0&&p<=m)return t.copy(s);const M=p*c-l*m;if(M<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector($s,a);const v=u*m-p*h;if(v<=0&&h-u>=0&&p-m>=0)return Ug.subVectors(s,r),a=(h-u)/(h-u+(p-m)),t.copy(r).addScaledVector(Ug,a);const d=1/(v+M+f);return o=M*d,a=f*d,t.copy(i).addScaledVector(Ys,o).addScaledVector($s,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ar{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ri):Ri.fromBufferAttribute(s,o),Ri.applyMatrix4(e.matrixWorld),this.expandByPoint(Ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ic.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ic.copy(i.boundingBox)),ic.applyMatrix4(e.matrixWorld),this.union(ic)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ri),Ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ha),rc.subVectors(this.max,ha),Ks.subVectors(e.a,ha),Zs.subVectors(e.b,ha),Js.subVectors(e.c,ha),Lr.subVectors(Zs,Ks),Ir.subVectors(Js,Zs),hs.subVectors(Ks,Js);let t=[0,-Lr.z,Lr.y,0,-Ir.z,Ir.y,0,-hs.z,hs.y,Lr.z,0,-Lr.x,Ir.z,0,-Ir.x,hs.z,0,-hs.x,-Lr.y,Lr.x,0,-Ir.y,Ir.x,0,-hs.y,hs.x,0];return!cf(t,Ks,Zs,Js,rc)||(t=[1,0,0,0,1,0,0,0,1],!cf(t,Ks,Zs,Js,rc))?!1:(sc.crossVectors(Lr,Ir),t=[sc.x,sc.y,sc.z],cf(t,Ks,Zs,Js,rc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ur[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ur[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ur[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ur[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ur[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ur[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ur[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ur[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ur),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ur=[new R,new R,new R,new R,new R,new R,new R,new R],Ri=new R,ic=new Ar,Ks=new R,Zs=new R,Js=new R,Lr=new R,Ir=new R,hs=new R,ha=new R,rc=new R,sc=new R,fs=new R;function cf(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){fs.fromArray(n,s);const a=r.x*Math.abs(fs.x)+r.y*Math.abs(fs.y)+r.z*Math.abs(fs.z),l=e.dot(fs),c=t.dot(fs),u=i.dot(fs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Yt=new R,oc=new he;let Yw=0;class nn extends Hs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yw++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Tw,this.updateRanges=[],this.gpuType=Di,this.version=0,this._normalizationScale=e!==void 0?Pm(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)oc.fromBufferAttribute(this,t),oc.applyMatrix3(e),this.setXY(t,oc.x,oc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Iw(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Nw(e,this.array)}}class Py extends nn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Ly extends nn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Ze extends nn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const $w=new Ar,fa=new R,uf=new R;class ls{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):$w.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fa.subVectors(e,this.center);const t=fa.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(fa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fa.copy(e.center).add(uf)),this.expandByPoint(fa.copy(e.center).sub(uf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Kw=0;const hi=new mt,hf=new rn,Qs=new R,Jn=new Ar,da=new Ar,ln=new R;class wt extends Hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kw++}),this.uuid=Jo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Aw(e)?Ly:Py)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new nt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hi.makeRotationFromQuaternion(e),this.applyMatrix4(hi),this}rotateX(e){return hi.makeRotationX(e),this.applyMatrix4(hi),this}rotateY(e){return hi.makeRotationY(e),this.applyMatrix4(hi),this}rotateZ(e){return hi.makeRotationZ(e),this.applyMatrix4(hi),this}translate(e,t,i){return hi.makeTranslation(e,t,i),this.applyMatrix4(hi),this}scale(e,t,i){return hi.makeScale(e,t,i),this.applyMatrix4(hi),this}lookAt(e){return hf.lookAt(e),hf.updateMatrix(),this.applyMatrix4(hf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ze(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ar);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Jn.setFromBufferAttribute(s),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ls);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){const i=this.boundingSphere.center;if(Jn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];da.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(Jn.min,da.min),Jn.expandByPoint(ln),ln.addVectors(Jn.max,da.max),Jn.expandByPoint(ln)):(Jn.expandByPoint(da.min),Jn.expandByPoint(da.max))}Jn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)ln.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(ln));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)ln.fromBufferAttribute(a,c),l&&(Qs.fromBufferAttribute(e,c),ln.add(Qs)),r=Math.max(r,i.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&_t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){_t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new nn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new R,l[P]=new R;const u=new R,h=new R,f=new R,p=new he,m=new he,M=new he,v=new R,d=new R;function g(P,b,I){c[P]=c[b]=c[I]=1,u.fromBufferAttribute(i,P),h.fromBufferAttribute(i,b),f.fromBufferAttribute(i,I),p.fromBufferAttribute(s,P),m.fromBufferAttribute(s,b),M.fromBufferAttribute(s,I),h.sub(u),f.sub(u),m.sub(p),M.sub(p);const N=1/(m.x*M.y-M.x*m.y);isFinite(N)&&(v.copy(h).multiplyScalar(M.y).addScaledVector(f,-m.y).multiplyScalar(N),d.copy(f).multiplyScalar(m.x).addScaledVector(h,-M.x).multiplyScalar(N),a[P].add(v),a[b].add(v),a[I].add(v),l[P].add(d),l[b].add(d),l[I].add(d))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let P=0,b=x.length;P<b;++P){const I=x[P],N=I.start,F=I.count;for(let L=N,k=N+F;L<k;L+=3)g(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const y=new R,T=new R,E=new R,_=new R;function S(P){E.fromBufferAttribute(r,P),_.copy(E);const b=a[P];y.copy(b),y.sub(E.multiplyScalar(E.dot(b))).normalize(),T.crossVectors(_,b);const N=T.dot(l[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,N)}for(let P=0,b=i.count;P<b;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new nn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const r=new R,s=new R,o=new R,a=new R,l=new R,c=new R,u=new R,h=new R;if(e)for(let f=0,p=e.count;f<p;f+=3){const m=e.getX(f+0),M=e.getX(f+1),v=e.getX(f+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,M),o.fromBufferAttribute(t,v),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,v),a.add(u),l.add(u),c.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u);let p=0,m=0;for(let M=0,v=l.length;M<v;M++){a.isInterleavedBufferAttribute?p=l[M]*a.data.stride+a.offset:p=l[M]*u;for(let d=0;d<u;d++)f[m++]=c[p++]}return new nn(f,u,h)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new wt,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){const f=c[u],p=e(f,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ff=new R,Zw=new R,Jw=new nt;class Fr{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=ff.subVectors(i,t).cross(Zw.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(ff),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Jw.getNormalMatrix(e),r=this.coplanarPoint(ff).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Qw=0;class nr extends Hs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qw++}),this.uuid=Jo(),this.name="",this.type="Material",this.blending=Wa,this.side=Ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=py,this.blendDst=my,this.blendEquation=so,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=dl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xw,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xh,this.stencilZFail=Xh,this.stencilZPass=Xh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new De().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Fr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new he().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new he().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const hr=new R,df=new R,ac=new R,lc=new R;class Nm{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=hr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hr.copy(this.origin).addScaledVector(this.direction,t),hr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){df.copy(e).add(t).multiplyScalar(.5),ac.copy(t).sub(e).normalize(),lc.copy(this.origin).sub(df);const s=e.distanceTo(t)*.5,o=-this.direction.dot(ac),a=lc.dot(this.direction),l=-lc.dot(ac),c=lc.lengthSq(),u=Math.abs(1-o*o);let h,f,p,m;if(u>0)if(h=o*l-a,f=o*a-l,m=s*u,h>=0)if(f>=-m)if(f<=m){const M=1/u;h*=M,f*=M,p=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f<=-m?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+c):f<=m?(h=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(df).addScaledVector(ac,f),p}intersectSphere(e,t){if(e.radius<0)return null;hr.subVectors(e.center,this.origin);const i=hr.dot(this.direction),r=hr.dot(hr)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,hr)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,p=e.z-o.z,m=t.x-o.x,M=t.y-o.y,v=t.z-o.z,d=i.x-o.x,g=i.y-o.y,x=i.z-o.z,y=Math.abs(l),T=Math.abs(c),E=Math.abs(u);let _,S,P,b,I,N,F,L,k,W,G,V;if(y>=T&&y>=E?(P=l,N=h,k=m,V=d,l>=0?(_=c,S=u,b=f,I=p,F=M,L=v,W=g,G=x):(_=u,S=c,b=p,I=f,F=v,L=M,W=x,G=g)):T>=E?(P=c,N=f,k=M,V=g,c>=0?(_=u,S=l,b=p,I=h,F=v,L=m,W=x,G=d):(_=l,S=u,b=h,I=p,F=m,L=v,W=d,G=x)):(P=u,N=p,k=v,V=x,u>=0?(_=l,S=c,b=h,I=f,F=m,L=M,W=d,G=g):(_=c,S=l,b=f,I=h,F=M,L=m,W=g,G=d)),P===0)return null;const H=_/P,$=S/P,Q=1/P,de=b-H*N,Ce=I-$*N,ee=F-H*k,fe=L-$*k,Te=W-H*V,pe=G-$*V,we=Te*fe-pe*ee,Oe=de*pe-Ce*Te,tt=ee*Ce-fe*de;if(r){if(we<0||Oe<0||tt<0)return null}else if((we<0||Oe<0||tt<0)&&(we>0||Oe>0||tt>0))return null;const Xe=we+Oe+tt;if(Xe===0)return null;const Je=Q*(we*N+Oe*k+tt*V);return(Xe>0?Je<0:Je>0)?null:this.at(Je/Xe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _l extends nr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new er,this.combine=ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Fg=new mt,ds=new Nm,cc=new ls,Og=new R,uc=new R,hc=new R,fc=new R,pf=new R,dc=new R,kg=new R,pc=new R;class Ie extends rn{constructor(e=new wt,t=new _l){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){dc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],h=s[l];u!==0&&(pf.fromBufferAttribute(h,e),o?dc.addScaledVector(pf,u):dc.addScaledVector(pf.sub(t),u))}t.add(dc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),cc.copy(i.boundingSphere),cc.applyMatrix4(s),ds.copy(e.ray).recast(e.near),!(cc.containsPoint(ds.origin)===!1&&(ds.intersectSphere(cc,Og)===null||ds.origin.distanceToSquared(Og)>(e.far-e.near)**2))&&(Fg.copy(s).invert(),ds.copy(e.ray).applyMatrix4(Fg),!(i.boundingBox!==null&&ds.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ds)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,M=f.length;m<M;m++){const v=f[m],d=o[v.materialIndex],g=Math.max(v.start,p.start),x=Math.min(a.count,Math.min(v.start+v.count,p.start+p.count));for(let y=g,T=x;y<T;y+=3){const E=a.getX(y),_=a.getX(y+1),S=a.getX(y+2);r=mc(this,d,e,i,c,u,h,E,_,S),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),M=Math.min(a.count,p.start+p.count);for(let v=m,d=M;v<d;v+=3){const g=a.getX(v),x=a.getX(v+1),y=a.getX(v+2);r=mc(this,o,e,i,c,u,h,g,x,y),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,M=f.length;m<M;m++){const v=f[m],d=o[v.materialIndex],g=Math.max(v.start,p.start),x=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));for(let y=g,T=x;y<T;y+=3){const E=y,_=y+1,S=y+2;r=mc(this,d,e,i,c,u,h,E,_,S),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let v=m,d=M;v<d;v+=3){const g=v,x=v+1,y=v+2;r=mc(this,o,e,i,c,u,h,g,x,y),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}}function jw(n,e,t,i,r,s,o,a){let l;if(e.side===Rn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Ns,a),l===null)return null;pc.copy(a),pc.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(pc);return c<t.near||c>t.far?null:{distance:c,point:pc.clone(),object:n}}function mc(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,uc),n.getVertexPosition(l,hc),n.getVertexPosition(c,fc);const u=jw(n,e,t,i,uc,hc,fc,kg);if(u){const h=new R;Ii.getBarycoord(kg,uc,hc,fc,h),r&&(u.uv=Ii.getInterpolatedAttribute(r,a,l,c,h,new he)),s&&(u.uv1=Ii.getInterpolatedAttribute(s,a,l,c,h,new he)),o&&(u.normal=Ii.getInterpolatedAttribute(o,a,l,c,h,new R),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new R,materialIndex:0};Ii.getNormal(uc,hc,fc,f.normal),u.face=f,u.barycoord=h}return u}class Dm extends Cn{constructor(e=null,t=1,i=1,r,s,o,a,l,c=pn,u=pn,h,f){super(null,o,a,l,c,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zu extends nn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const js=new mt,zg=new mt,gc=[],Bg=new Ar,eE=new mt,pa=new Ie,ma=new ls;class Ss extends Ie{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zu(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,eE)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ar),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,js),Bg.copy(e.boundingBox).applyMatrix4(js),this.boundingBox.union(Bg)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ls),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,js),ma.copy(e.boundingSphere).applyMatrix4(js),this.boundingSphere.union(ma)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(pa.geometry=this.geometry,pa.material=this.material,pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ma.copy(this.boundingSphere),ma.applyMatrix4(i),e.ray.intersectsSphere(ma)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,js),zg.multiplyMatrices(i,js),pa.matrixWorld=zg,pa.raycast(e,gc);for(let o=0,a=gc.length;o<a;o++){const l=gc[o];l.instanceId=s,l.object=this,t.push(l)}gc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new zu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Dm(new Float32Array(r*this.count),r,this.count,Am,Di));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ps=new ls,tE=new he(.5,.5),vc=new R;class xl{constructor(e=new Fr,t=new Fr,i=new Fr,r=new Fr,s=new Fr,o=new Fr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Fi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],f=s[6],p=s[7],m=s[8],M=s[9],v=s[10],d=s[11],g=s[12],x=s[13],y=s[14],T=s[15];if(r[0].setComponents(c-o,p-u,d-m,T-g).normalize(),r[1].setComponents(c+o,p+u,d+m,T+g).normalize(),r[2].setComponents(c+a,p+h,d+M,T+x).normalize(),r[3].setComponents(c-a,p-h,d-M,T-x).normalize(),i)r[4].setComponents(l,f,v,y).normalize(),r[5].setComponents(c-l,p-f,d-v,T-y).normalize();else if(r[4].setComponents(c-l,p-f,d-v,T-y).normalize(),t===Fi)r[5].setComponents(c+l,p+f,d+v,T+y).normalize();else if(t===vl)r[5].setComponents(l,f,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(e){ps.center.set(0,0,0);const t=tE.distanceTo(e.center);return ps.radius=.7071067811865476+t,ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(vc.x=r.normal.x>0?e.max.x:e.min.x,vc.y=r.normal.y>0?e.max.y:e.min.y,vc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(vc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Hg=new mt;class Um{constructor(){this.coordinateSystem=Fi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];Hg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new xl),i[r].setFromProjectionMatrix(Hg,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new xl),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new Um().copy(this)}}class nE extends nr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Bu=new R,Hu=new R,Gg=new mt,ga=new Nm,_c=new ls,mf=new R,Vg=new R;class iE extends rn{constructor(e=new wt,t=new nE){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Bu.fromBufferAttribute(t,r-1),Hu.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Bu.distanceTo(Hu);e.setAttribute("lineDistance",new Ze(i,1))}else et("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),_c.copy(i.boundingSphere),_c.applyMatrix4(r),_c.radius+=s,e.ray.intersectsSphere(_c)===!1)return;Gg.copy(r).invert(),ga.copy(e.ray).applyMatrix4(Gg);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){const p=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let M=p,v=m-1;M<v;M+=c){const d=u.getX(M),g=u.getX(M+1),x=xc(this,e,ga,l,d,g,M);x&&t.push(x)}if(this.isLineLoop){const M=u.getX(m-1),v=u.getX(p),d=xc(this,e,ga,l,M,v,m-1);d&&t.push(d)}}else{const p=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let M=p,v=m-1;M<v;M+=c){const d=xc(this,e,ga,l,M,M+1,M);d&&t.push(d)}if(this.isLineLoop){const M=xc(this,e,ga,l,m-1,p,m-1);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function xc(n,e,t,i,r,s,o){const a=n.geometry.attributes.position;if(Bu.fromBufferAttribute(a,r),Hu.fromBufferAttribute(a,s),t.distanceSqToSegment(Bu,Hu,mf,Vg)>i)return;mf.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(mf);if(!(c<e.near||c>e.far))return{distance:c,point:Vg.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const Wg=new R,Xg=new R;class rE extends iE{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Wg.fromBufferAttribute(t,r),Xg.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Wg.distanceTo(Xg);e.setAttribute("lineDistance",new Ze(i,1))}else et("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class sE extends nr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const qg=new mt,dp=new Nm,yc=new ls,Mc=new R;class oE extends rn{constructor(e=new wt,t=new sE){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),yc.copy(i.boundingSphere),yc.applyMatrix4(r),yc.radius+=s,e.ray.intersectsSphere(yc)===!1)return;qg.copy(r).invert(),dp.copy(e.ray).applyMatrix4(qg);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){const f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let m=f,M=p;m<M;m++){const v=c.getX(m);Mc.fromBufferAttribute(h,v),Yg(Mc,v,l,r,e,t,this)}}else{const f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let m=f,M=p;m<M;m++)Mc.fromBufferAttribute(h,m),Yg(Mc,m,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Yg(n,e,t,i,r,s,o){const a=dp.distanceSqToPoint(n);if(a<t){const l=new R;dp.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Iy extends Cn{constructor(e=[],t=zo,i,r,s,o,a,l,c,u){super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class aE extends Cn{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Go extends Cn{constructor(e,t,i=ji,r,s,o,a=pn,l=pn,c,u=ns,h=1){if(u!==ns&&u!==Wr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Lm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Ny extends Go{constructor(e,t=ji,i=zo,r,s,o=pn,a=pn,l,c=ns){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Dy extends Cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ti extends wt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],h=[];let f=0,p=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(u,3)),this.setAttribute("uv",new Ze(h,2));function m(M,v,d,g,x,y,T,E,_,S,P){const b=y/_,I=T/S,N=y/2,F=T/2,L=E/2,k=_+1,W=S+1;let G=0,V=0;const H=new R;for(let $=0;$<W;$++){const Q=$*I-F;for(let de=0;de<k;de++){const Ce=de*b-N;H[M]=Ce*g,H[v]=Q*x,H[d]=L,c.push(H.x,H.y,H.z),H[M]=0,H[v]=0,H[d]=E>0?1:-1,u.push(H.x,H.y,H.z),h.push(de/_),h.push(1-$/S),G+=1}}for(let $=0;$<S;$++)for(let Q=0;Q<_;Q++){const de=f+Q+k*$,Ce=f+Q+k*($+1),ee=f+(Q+1)+k*($+1),fe=f+(Q+1)+k*$;l.push(de,Ce,fe),l.push(Ce,ee,fe),V+=6}a.addGroup(p,V,P),p+=V,f+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ti(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class hh extends wt{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],c=[],u=t/2,h=Math.PI/2*e,f=t,p=2*h+f,m=i*2+s,M=r+1,v=new R,d=new R;for(let g=0;g<=m;g++){let x=0,y=0,T=0,E=0;if(g<=i){const P=g/i,b=P*Math.PI/2;y=-u-e*Math.cos(b),T=e*Math.sin(b),E=-e*Math.cos(b),x=P*h}else if(g<=i+s){const P=(g-i)/s;y=-u+P*t,T=e,E=0,x=h+P*f}else{const P=(g-i-s)/i,b=P*Math.PI/2;y=u+e*Math.sin(b),T=e*Math.cos(b),E=e*Math.sin(b),x=h+f+P*h}const _=Math.max(0,Math.min(1,x/p));let S=0;g===0?S=.5/r:g===m&&(S=-.5/r);for(let P=0;P<=r;P++){const b=P/r,I=b*Math.PI*2,N=Math.sin(I),F=Math.cos(I);d.x=-T*F,d.y=y,d.z=T*N,a.push(d.x,d.y,d.z),v.set(-T*F,E,T*N),v.normalize(),l.push(v.x,v.y,v.z),c.push(b+S,_)}if(g>0){const P=(g-1)*M;for(let b=0;b<r;b++){const I=P+b,N=P+b+1,F=g*M+b,L=g*M+b+1;o.push(I,N,F),o.push(N,L,F)}}}this.setIndex(o),this.setAttribute("position",new Ze(a,3)),this.setAttribute("normal",new Ze(l,3)),this.setAttribute("uv",new Ze(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hh(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class fh extends wt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],c=new R,u=new he;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const p=i+h/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Ze(o,3)),this.setAttribute("normal",new Ze(a,3)),this.setAttribute("uv",new Ze(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fh(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Fn extends wt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],f=[],p=[];let m=0;const M=[],v=i/2;let d=0;g(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new Ze(h,3)),this.setAttribute("normal",new Ze(f,3)),this.setAttribute("uv",new Ze(p,2));function g(){const y=new R,T=new R;let E=0;const _=(t-e)/i;for(let S=0;S<=s;S++){const P=[],b=S/s,I=b*(t-e)+e;for(let N=0;N<=r;N++){const F=N/r,L=F*l+a,k=Math.sin(L),W=Math.cos(L);T.x=I*k,T.y=-b*i+v,T.z=I*W,h.push(T.x,T.y,T.z),y.set(k,_,W).normalize(),f.push(y.x,y.y,y.z),p.push(F,1-b),P.push(m++)}M.push(P)}for(let S=0;S<r;S++)for(let P=0;P<s;P++){const b=M[P][S],I=M[P+1][S],N=M[P+1][S+1],F=M[P][S+1];(e>0||P!==0)&&(u.push(b,I,F),E+=3),(t>0||P!==s-1)&&(u.push(I,N,F),E+=3)}c.addGroup(d,E,0),d+=E}function x(y){const T=m,E=new he,_=new R;let S=0;const P=y===!0?e:t,b=y===!0?1:-1;for(let N=1;N<=r;N++)h.push(0,v*b,0),f.push(0,b,0),p.push(.5,.5),m++;const I=m;for(let N=0;N<=r;N++){const L=N/r*l+a,k=Math.cos(L),W=Math.sin(L);_.x=P*W,_.y=v*b,_.z=P*k,h.push(_.x,_.y,_.z),f.push(0,b,0),E.x=k*.5+.5,E.y=W*.5*b+.5,p.push(E.x,E.y),m++}for(let N=0;N<r;N++){const F=T+N,L=I+N;y===!0?u.push(L,L+1,F):u.push(L+1,L,F),S+=3}c.addGroup(d,S,y===!0?1:2),d+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Fm extends Fn{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Fm(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Om extends wt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),c(i),u(),this.setAttribute("position",new Ze(s,3)),this.setAttribute("normal",new Ze(s.slice(),3)),this.setAttribute("uv",new Ze(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(g){const x=new R,y=new R,T=new R;for(let E=0;E<t.length;E+=3)p(t[E+0],x),p(t[E+1],y),p(t[E+2],T),l(x,y,T,g)}function l(g,x,y,T){const E=T+1,_=[];for(let S=0;S<=E;S++){_[S]=[];const P=g.clone().lerp(y,S/E),b=x.clone().lerp(y,S/E),I=E-S;for(let N=0;N<=I;N++)N===0&&S===E?_[S][N]=P:_[S][N]=P.clone().lerp(b,N/I)}for(let S=0;S<E;S++)for(let P=0;P<2*(E-S)-1;P++){const b=Math.floor(P/2);P%2===0?(f(_[S][b+1]),f(_[S+1][b]),f(_[S][b])):(f(_[S][b+1]),f(_[S+1][b+1]),f(_[S+1][b]))}}function c(g){const x=new R;for(let y=0;y<s.length;y+=3)x.x=s[y+0],x.y=s[y+1],x.z=s[y+2],x.normalize().multiplyScalar(g),s[y+0]=x.x,s[y+1]=x.y,s[y+2]=x.z}function u(){const g=new R;for(let x=0;x<s.length;x+=3){g.x=s[x+0],g.y=s[x+1],g.z=s[x+2];const y=v(g)/2/Math.PI+.5,T=d(g)/Math.PI+.5;o.push(y,1-T)}m(),h()}function h(){for(let g=0;g<o.length;g+=6){const x=o[g+0],y=o[g+2],T=o[g+4],E=Math.max(x,y,T),_=Math.min(x,y,T);E>.9&&_<.1&&(x<.2&&(o[g+0]+=1),y<.2&&(o[g+2]+=1),T<.2&&(o[g+4]+=1))}}function f(g){s.push(g.x,g.y,g.z)}function p(g,x){const y=g*3;x.x=e[y+0],x.y=e[y+1],x.z=e[y+2]}function m(){const g=new R,x=new R,y=new R,T=new R,E=new he,_=new he,S=new he;for(let P=0,b=0;P<s.length;P+=9,b+=6){g.set(s[P+0],s[P+1],s[P+2]),x.set(s[P+3],s[P+4],s[P+5]),y.set(s[P+6],s[P+7],s[P+8]),E.set(o[b+0],o[b+1]),_.set(o[b+2],o[b+3]),S.set(o[b+4],o[b+5]),T.copy(g).add(x).add(y).divideScalar(3);const I=v(T);M(E,b+0,g,I),M(_,b+2,x,I),M(S,b+4,y,I)}}function M(g,x,y,T){T<0&&g.x===1&&(o[x]=g.x-1),y.x===0&&y.z===0&&(o[x]=T/2/Math.PI+.5)}function v(g){return Math.atan2(g.z,-g.x)}function d(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Om(e.vertices,e.indices,e.radius,e.detail)}}class ir{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){et("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const u=i[r],f=i[r+1]-u,p=(o-u)/f;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new he:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new R,r=[],s=[],o=[],a=new R,l=new mt;for(let p=0;p<=e;p++){const m=p/e;r[p]=this.getTangentAt(m,new R)}s[0]=new R,o[0]=new R;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(at(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,m))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(at(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],p*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class km extends ir{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new he){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*h+this.aX,c=f*h+p*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class lE extends km{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function zm(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,p*=u,r(o,a,f,p)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const $g=new R,Kg=new R,gf=new zm,vf=new zm,_f=new zm;class Uy extends ir{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new R){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(Kg.subVectors(r[0],r[1]).add(r[0]),c=Kg);const h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:($g.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=$g),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(h),p),M=Math.pow(h.distanceToSquared(f),p),v=Math.pow(f.distanceToSquared(u),p);M<1e-4&&(M=1),m<1e-4&&(m=M),v<1e-4&&(v=M),gf.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,m,M,v),vf.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,m,M,v),_f.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,m,M,v)}else this.curveType==="catmullrom"&&(gf.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),vf.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),_f.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(gf.calc(l),vf.calc(l),_f.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new R().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Zg(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function cE(n,e){const t=1-n;return t*t*e}function uE(n,e){return 2*(1-n)*n*e}function hE(n,e){return n*n*e}function Xa(n,e,t,i){return cE(n,e)+uE(n,t)+hE(n,i)}function fE(n,e){const t=1-n;return t*t*t*e}function dE(n,e){const t=1-n;return 3*t*t*n*e}function pE(n,e){return 3*(1-n)*n*n*e}function mE(n,e){return n*n*n*e}function qa(n,e,t,i,r){return fE(n,e)+dE(n,t)+pE(n,i)+mE(n,r)}class Fy extends ir{constructor(e=new he,t=new he,i=new he,r=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new he){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(qa(e,r.x,s.x,o.x,a.x),qa(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class gE extends ir{constructor(e=new R,t=new R,i=new R,r=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new R){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(qa(e,r.x,s.x,o.x,a.x),qa(e,r.y,s.y,o.y,a.y),qa(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Oy extends ir{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class vE extends ir{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ky extends ir{constructor(e=new he,t=new he,i=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new he){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Xa(e,r.x,s.x,o.x),Xa(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Gu extends ir{constructor(e=new R,t=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new R){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Xa(e,r.x,s.x,o.x),Xa(e,r.y,s.y,o.y),Xa(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class zy extends ir{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(Zg(a,l.x,c.x,u.x,h.x),Zg(a,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new he().fromArray(r))}return this}}var Vu=Object.freeze({__proto__:null,ArcCurve:lE,CatmullRomCurve3:Uy,CubicBezierCurve:Fy,CubicBezierCurve3:gE,EllipseCurve:km,LineCurve:Oy,LineCurve3:vE,QuadraticBezierCurve:ky,QuadraticBezierCurve3:Gu,SplineCurve:zy});class _E extends ir{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vu[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new Vu[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class Jg extends _E{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Oy(this.currentPoint.clone(),new he(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new ky(this.currentPoint.clone(),new he(e,t),new he(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new Fy(this.currentPoint.clone(),new he(e,t),new he(i,r),new he(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new zy(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const c=new km(e,t,i,r,s,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class By extends Jg{constructor(e){super(e),this.uuid=Jo(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new Jg().fromJSON(r))}return this}}function xE(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=Hy(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=EE(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let u=a,h=l;for(let f=t;f<r;f+=t){const p=n[f],m=n[f+1];p<a&&(a=p),m<l&&(l=m),p>u&&(u=p),m>h&&(h=m)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return yl(s,o,t,a,l,c,0),o}function Hy(n,e,t,i,r){let s;if(r===UE(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=Qg(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=Qg(o/i|0,n[o],n[o+1],s);return s&&Vo(s,s.next)&&(Sl(s),s=s.next),s}function Us(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Vo(t,t.next)||Ot(t.prev,t,t.next)===0)){if(Sl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function yl(n,e,t,i,r,s,o){if(!n)return;!o&&s&&CE(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(s?ME(n,i,r,s):yE(n)){e.push(l.i,n.i,c.i),Sl(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=SE(Us(n),e),yl(n,e,t,i,r,s,2)):o===2&&wE(n,e,t,i,r,s):yl(Us(n),e,t,i,r,s,1);break}}}function yE(n){const e=n.prev,t=n,i=n.next;if(Ot(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=Math.min(r,s,o),h=Math.min(a,l,c),f=Math.max(r,s,o),p=Math.max(a,l,c);let m=i.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=p&&Pa(r,a,s,l,o,c,m.x,m.y)&&Ot(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ME(n,e,t,i){const r=n.prev,s=n,o=n.next;if(Ot(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,u=r.y,h=s.y,f=o.y,p=Math.min(a,l,c),m=Math.min(u,h,f),M=Math.max(a,l,c),v=Math.max(u,h,f),d=pp(p,m,e,t,i),g=pp(M,v,e,t,i);let x=n.prevZ,y=n.nextZ;for(;x&&x.z>=d&&y&&y.z<=g;){if(x.x>=p&&x.x<=M&&x.y>=m&&x.y<=v&&x!==r&&x!==o&&Pa(a,u,l,h,c,f,x.x,x.y)&&Ot(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=p&&y.x<=M&&y.y>=m&&y.y<=v&&y!==r&&y!==o&&Pa(a,u,l,h,c,f,y.x,y.y)&&Ot(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=d;){if(x.x>=p&&x.x<=M&&x.y>=m&&x.y<=v&&x!==r&&x!==o&&Pa(a,u,l,h,c,f,x.x,x.y)&&Ot(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=g;){if(y.x>=p&&y.x<=M&&y.y>=m&&y.y<=v&&y!==r&&y!==o&&Pa(a,u,l,h,c,f,y.x,y.y)&&Ot(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function SE(n,e){let t=n;do{const i=t.prev,r=t.next.next;!Vo(i,r)&&Vy(i,t,t.next,r)&&Ml(i,r)&&Ml(r,i)&&(e.push(i.i,t.i,r.i),Sl(t),Sl(t.next),t=n=r),t=t.next}while(t!==n);return Us(t)}function wE(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&IE(o,a)){let l=Wy(o,a);o=Us(o,o.next),l=Us(l,l.next),yl(o,e,t,i,r,s,0),yl(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function EE(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,c=Hy(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(LE(c))}r.sort(TE);for(let s=0;s<r.length;s++)t=AE(r[s],t);return t}function TE(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function AE(n,e){const t=bE(n,e);if(!t)return e;const i=Wy(t,n);return Us(i,i.next),Us(t,t.next)}function bE(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(Vo(n,t))return t;do{if(Vo(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Gy(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){const h=Math.abs(r-t.y)/(i-t.x);Ml(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&RE(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function RE(n,e){return Ot(n.prev,n,e.prev)<0&&Ot(e.next,n,n.next)<0}function CE(n,e,t,i){let r=n;do r.z===0&&(r.z=pp(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,PE(r)}function PE(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function pp(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function LE(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Gy(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function Pa(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&Gy(n,e,t,i,r,s,o,a)}function IE(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!NE(n,e)&&(Ml(n,e)&&Ml(e,n)&&DE(n,e)&&(Ot(n.prev,n,e.prev)||Ot(n,e.prev,e))||Vo(n,e)&&Ot(n.prev,n,n.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Vo(n,e){return n.x===e.x&&n.y===e.y}function Vy(n,e,t,i){const r=wc(Ot(n,e,t)),s=wc(Ot(n,e,i)),o=wc(Ot(t,i,n)),a=wc(Ot(t,i,e));return!!(r!==s&&o!==a||r===0&&Sc(n,t,e)||s===0&&Sc(n,i,e)||o===0&&Sc(t,n,i)||a===0&&Sc(t,e,i))}function Sc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function wc(n){return n>0?1:n<0?-1:0}function NE(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Vy(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ml(n,e){return Ot(n.prev,n,n.next)<0?Ot(n,e,n.next)>=0&&Ot(n,n.prev,e)>=0:Ot(n,e,n.prev)<0||Ot(n,n.next,e)<0}function DE(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Wy(n,e){const t=mp(n.i,n.x,n.y),i=mp(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Qg(n,e,t,i){const r=mp(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Sl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function mp(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function UE(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class FE{static triangulate(e,t,i=2){return xE(e,t,i)}}class Mo{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return Mo.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];jg(e),ev(i,e);let o=e.length;t.forEach(jg);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,ev(i,t[l]);const a=FE.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function jg(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function ev(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Bm extends wt{constructor(e=new By([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new Ze(r,3)),this.setAttribute("uv",new Ze(s,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3;const d=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:OE;let x,y=!1,T,E,_,S;if(d){x=d.getSpacedPoints(u),y=!0,f=!1;const oe=d.isCatmullRomCurve3?d.closed:!1;T=d.computeFrenetFrames(u,oe),E=new R,_=new R,S=new R}f||(v=0,p=0,m=0,M=0);const P=a.extractPoints(c);let b=P.shape;const I=P.holes;if(!Mo.isClockWise(b)){b=b.reverse();for(let oe=0,ge=I.length;oe<ge;oe++){const ve=I[oe];Mo.isClockWise(ve)&&(I[oe]=ve.reverse())}}function F(oe){const ve=10000000000000001e-36;let me=oe[0];for(let Ee=1;Ee<=oe.length;Ee++){const qe=Ee%oe.length,ke=oe[qe],ce=ke.x-me.x,Ne=ke.y-me.y,je=ce*ce+Ne*Ne,z=Math.max(Math.abs(ke.x),Math.abs(ke.y),Math.abs(me.x),Math.abs(me.y)),yt=ve*z*z;if(je<=yt){oe.splice(qe,1),Ee--;continue}me=ke}}F(b),I.forEach(F);const L=I.length,k=b;for(let oe=0;oe<L;oe++){const ge=I[oe];b=b.concat(ge)}function W(oe,ge,ve){return ge||_t("ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(ge,ve)}const G=b.length;function V(oe,ge,ve){let me,Ee,qe;const ke=oe.x-ge.x,ce=oe.y-ge.y,Ne=ve.x-oe.x,je=ve.y-oe.y,z=ke*ke+ce*ce,yt=ke*je-ce*Ne;if(Math.abs(yt)>Number.EPSILON){const $e=Math.sqrt(z),ft=Math.sqrt(Ne*Ne+je*je),Se=ge.x-ce/$e,dt=ge.y+ke/$e,Ue=ve.x-je/ft,Ye=ve.y+Ne/ft,C=((Ue-Se)*je-(Ye-dt)*Ne)/(ke*je-ce*Ne);me=Se+ke*C-oe.x,Ee=dt+ce*C-oe.y;const w=me*me+Ee*Ee;if(w<=2)return new he(me,Ee);qe=Math.sqrt(w/2)}else{let $e=!1;ke>Number.EPSILON?Ne>Number.EPSILON&&($e=!0):ke<-Number.EPSILON?Ne<-Number.EPSILON&&($e=!0):Math.sign(ce)===Math.sign(je)&&($e=!0),$e?(me=-ce,Ee=ke,qe=Math.sqrt(z)):(me=ke,Ee=ce,qe=Math.sqrt(z/2))}return new he(me/qe,Ee/qe)}const H=[];for(let oe=0,ge=k.length,ve=ge-1,me=oe+1;oe<ge;oe++,ve++,me++)ve===ge&&(ve=0),me===ge&&(me=0),H[oe]=V(k[oe],k[ve],k[me]);const $=[];let Q,de=H.concat();for(let oe=0,ge=L;oe<ge;oe++){const ve=I[oe];Q=[];for(let me=0,Ee=ve.length,qe=Ee-1,ke=me+1;me<Ee;me++,qe++,ke++)qe===Ee&&(qe=0),ke===Ee&&(ke=0),Q[me]=V(ve[me],ve[qe],ve[ke]);$.push(Q),de=de.concat(Q)}let Ce;if(v===0)Ce=Mo.triangulateShape(k,I);else{const oe=[],ge=[];for(let ve=0;ve<v;ve++){const me=ve/v,Ee=p*Math.cos(me*Math.PI/2),qe=m*Math.sin(me*Math.PI/2)+M;for(let ke=0,ce=k.length;ke<ce;ke++){const Ne=W(k[ke],H[ke],qe);Oe(Ne.x,Ne.y,-Ee),me===0&&oe.push(Ne)}for(let ke=0,ce=L;ke<ce;ke++){const Ne=I[ke];Q=$[ke];const je=[];for(let z=0,yt=Ne.length;z<yt;z++){const $e=W(Ne[z],Q[z],qe);Oe($e.x,$e.y,-Ee),me===0&&je.push($e)}me===0&&ge.push(je)}}Ce=Mo.triangulateShape(oe,ge)}const ee=Ce.length,fe=m+M;for(let oe=0;oe<G;oe++){const ge=f?W(b[oe],de[oe],fe):b[oe];y?(_.copy(T.normals[0]).multiplyScalar(ge.x),E.copy(T.binormals[0]).multiplyScalar(ge.y),S.copy(x[0]).add(_).add(E),Oe(S.x,S.y,S.z)):Oe(ge.x,ge.y,0)}for(let oe=1;oe<=u;oe++)for(let ge=0;ge<G;ge++){const ve=f?W(b[ge],de[ge],fe):b[ge];y?(_.copy(T.normals[oe]).multiplyScalar(ve.x),E.copy(T.binormals[oe]).multiplyScalar(ve.y),S.copy(x[oe]).add(_).add(E),Oe(S.x,S.y,S.z)):Oe(ve.x,ve.y,h/u*oe)}for(let oe=v-1;oe>=0;oe--){const ge=oe/v,ve=p*Math.cos(ge*Math.PI/2),me=m*Math.sin(ge*Math.PI/2)+M;for(let Ee=0,qe=k.length;Ee<qe;Ee++){const ke=W(k[Ee],H[Ee],me);Oe(ke.x,ke.y,h+ve)}for(let Ee=0,qe=I.length;Ee<qe;Ee++){const ke=I[Ee];Q=$[Ee];for(let ce=0,Ne=ke.length;ce<Ne;ce++){const je=W(ke[ce],Q[ce],me);y?Oe(je.x,je.y+x[u-1].y,x[u-1].x+ve):Oe(je.x,je.y,h+ve)}}}Te(),pe();function Te(){const oe=r.length/3;if(f){let ge=0,ve=G*ge;for(let me=0;me<ee;me++){const Ee=Ce[me];tt(Ee[2]+ve,Ee[1]+ve,Ee[0]+ve)}ge=u+v*2,ve=G*ge;for(let me=0;me<ee;me++){const Ee=Ce[me];tt(Ee[0]+ve,Ee[1]+ve,Ee[2]+ve)}}else{for(let ge=0;ge<ee;ge++){const ve=Ce[ge];tt(ve[2],ve[1],ve[0])}for(let ge=0;ge<ee;ge++){const ve=Ce[ge];tt(ve[0]+G*u,ve[1]+G*u,ve[2]+G*u)}}i.addGroup(oe,r.length/3-oe,0)}function pe(){const oe=r.length/3;let ge=0;we(k,ge),ge+=k.length;for(let ve=0,me=I.length;ve<me;ve++){const Ee=I[ve];we(Ee,ge),ge+=Ee.length}i.addGroup(oe,r.length/3-oe,1)}function we(oe,ge){let ve=oe.length;for(;--ve>=0;){const me=ve;let Ee=ve-1;Ee<0&&(Ee=oe.length-1);for(let qe=0,ke=u+v*2;qe<ke;qe++){const ce=G*qe,Ne=G*(qe+1),je=ge+me+ce,z=ge+Ee+ce,yt=ge+Ee+Ne,$e=ge+me+Ne;Xe(je,z,yt,$e)}}}function Oe(oe,ge,ve){l.push(oe),l.push(ge),l.push(ve)}function tt(oe,ge,ve){Je(oe),Je(ge),Je(ve);const me=r.length/3,Ee=g.generateTopUV(i,r,me-3,me-2,me-1);Ke(Ee[0]),Ke(Ee[1]),Ke(Ee[2])}function Xe(oe,ge,ve,me){Je(oe),Je(ge),Je(me),Je(ge),Je(ve),Je(me);const Ee=r.length/3,qe=g.generateSideWallUV(i,r,Ee-6,Ee-3,Ee-2,Ee-1);Ke(qe[0]),Ke(qe[1]),Ke(qe[3]),Ke(qe[1]),Ke(qe[2]),Ke(qe[3])}function Je(oe){r.push(l[oe*3+0]),r.push(l[oe*3+1]),r.push(l[oe*3+2])}function Ke(oe){s.push(oe.x),s.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return kE(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Vu[r.type]().fromJSON(r)),new Bm(i,e.options)}}const OE={generateTopUV:function(n,e,t,i,r){const s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[r*3],u=e[r*3+1];return[new he(s,o),new he(a,l),new he(c,u)]},generateSideWallUV:function(n,e,t,i,r,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[r*3],p=e[r*3+1],m=e[r*3+2],M=e[s*3],v=e[s*3+1],d=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new he(o,1-l),new he(c,1-h),new he(f,1-m),new he(M,1-d)]:[new he(a,1-l),new he(u,1-h),new he(p,1-m),new he(v,1-d)]}};function kE(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Hm extends Om{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Hm(e.radius,e.detail)}}class Gm extends wt{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=at(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],u=1/t,h=new R,f=new he,p=new R,m=new R,M=new R;let v=0,d=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:v=e[g+1].x-e[g].x,d=e[g+1].y-e[g].y,p.x=d*1,p.y=-v,p.z=d*0,M.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:M.normalize(),l.push(M.x,M.y,M.z);break;default:v=e[g+1].x-e[g].x,d=e[g+1].y-e[g].y,p.x=d*1,p.y=-v,p.z=d*0,m.copy(p),p.x+=M.x,p.y+=M.y,p.z+=M.z,p.normalize(),l.push(p.x,p.y,p.z),M.copy(m)}for(let g=0;g<=t;g++){const x=i+g*u*r,y=Math.sin(x),T=Math.cos(x);for(let E=0;E<=e.length-1;E++){h.x=e[E].x*y,h.y=e[E].y,h.z=e[E].x*T,o.push(h.x,h.y,h.z),f.x=g/t,f.y=E/(e.length-1),a.push(f.x,f.y);const _=l[3*E+0]*y,S=l[3*E+1],P=l[3*E+0]*T;c.push(_,S,P)}}for(let g=0;g<t;g++)for(let x=0;x<e.length-1;x++){const y=x+g*e.length,T=y,E=y+e.length,_=y+e.length+1,S=y+1;s.push(T,E,S),s.push(_,S,E)}this.setIndex(s),this.setAttribute("position",new Ze(o,3)),this.setAttribute("uv",new Ze(a,2)),this.setAttribute("normal",new Ze(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gm(e.points,e.segments,e.phiStart,e.phiLength)}}class Qo extends wt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,h=e/a,f=t/l,p=[],m=[],M=[],v=[];for(let d=0;d<u;d++){const g=d*f-o;for(let x=0;x<c;x++){const y=x*h-s;m.push(y,-g,0),M.push(0,0,1),v.push(x/a),v.push(1-d/l)}}for(let d=0;d<l;d++)for(let g=0;g<a;g++){const x=g+c*d,y=g+c*(d+1),T=g+1+c*(d+1),E=g+1+c*d;p.push(x,y,E),p.push(y,T,E)}this.setIndex(p),this.setAttribute("position",new Ze(m,3)),this.setAttribute("normal",new Ze(M,3)),this.setAttribute("uv",new Ze(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qo(e.width,e.height,e.widthSegments,e.heightSegments)}}class un extends wt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new R,f=new R,p=[],m=[],M=[],v=[];for(let d=0;d<=i;d++){const g=[],x=d/i,y=o+x*a,T=e*Math.cos(y),E=Math.sqrt(e*e-T*T);let _=0;d===0&&o===0?_=.5/t:d===i&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){const P=S/t,b=r+P*s;h.x=-E*Math.cos(b),h.y=T,h.z=E*Math.sin(b),m.push(h.x,h.y,h.z),f.copy(h).normalize(),M.push(f.x,f.y,f.z),v.push(P+_,1-x),g.push(c++)}u.push(g)}for(let d=0;d<i;d++)for(let g=0;g<t;g++){const x=u[d][g+1],y=u[d][g],T=u[d+1][g],E=u[d+1][g+1];(d!==0||o>0)&&p.push(x,y,E),(d!==i-1||l<Math.PI)&&p.push(y,T,E)}this.setIndex(p),this.setAttribute("position",new Ze(m,3)),this.setAttribute("normal",new Ze(M,3)),this.setAttribute("uv",new Ze(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new un(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Xr extends wt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],u=[],h=[],f=new R,p=new R,m=new R;for(let M=0;M<=i;M++){const v=o+M/i*a;for(let d=0;d<=r;d++){const g=d/r*s;p.x=(e+t*Math.cos(v))*Math.cos(g),p.y=(e+t*Math.cos(v))*Math.sin(g),p.z=t*Math.sin(v),c.push(p.x,p.y,p.z),f.x=e*Math.cos(g),f.y=e*Math.sin(g),m.subVectors(p,f).normalize(),u.push(m.x,m.y,m.z),h.push(d/r),h.push(M/i)}}for(let M=1;M<=i;M++)for(let v=1;v<=r;v++){const d=(r+1)*M+v-1,g=(r+1)*(M-1)+v-1,x=(r+1)*(M-1)+v,y=(r+1)*M+v;l.push(d,g,y),l.push(g,x,y)}this.setIndex(l),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(u,3)),this.setAttribute("uv",new Ze(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Vm extends wt{constructor(e=1,t=.4,i=64,r=8,s=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:s,q:o},i=Math.floor(i),r=Math.floor(r);const a=[],l=[],c=[],u=[],h=new R,f=new R,p=new R,m=new R,M=new R,v=new R,d=new R;for(let x=0;x<=i;++x){const y=x/i*s*Math.PI*2;g(y,s,o,e,p),g(y+.01,s,o,e,m),v.subVectors(m,p),d.addVectors(m,p),M.crossVectors(v,d),d.crossVectors(M,v),M.normalize(),d.normalize();for(let T=0;T<=r;++T){const E=T/r*Math.PI*2,_=-t*Math.cos(E),S=t*Math.sin(E);h.x=p.x+(_*d.x+S*M.x),h.y=p.y+(_*d.y+S*M.y),h.z=p.z+(_*d.z+S*M.z),l.push(h.x,h.y,h.z),f.subVectors(h,p).normalize(),c.push(f.x,f.y,f.z),u.push(x/i),u.push(T/r)}}for(let x=1;x<=i;x++)for(let y=1;y<=r;y++){const T=(r+1)*(x-1)+(y-1),E=(r+1)*x+(y-1),_=(r+1)*x+y,S=(r+1)*(x-1)+y;a.push(T,E,S),a.push(E,_,S)}this.setIndex(a),this.setAttribute("position",new Ze(l,3)),this.setAttribute("normal",new Ze(c,3)),this.setAttribute("uv",new Ze(u,2));function g(x,y,T,E,_){const S=Math.cos(x),P=Math.sin(x),b=T/y*x,I=Math.cos(b);_.x=E*(2+I)*.5*S,_.y=E*(2+I)*P*.5,_.z=E*Math.sin(b)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vm(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}}class wl extends wt{constructor(e=new Gu(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new R,l=new R,c=new he;let u=new R;const h=[],f=[],p=[],m=[];M(),this.setIndex(m),this.setAttribute("position",new Ze(h,3)),this.setAttribute("normal",new Ze(f,3)),this.setAttribute("uv",new Ze(p,2));function M(){for(let x=0;x<t;x++)v(x);v(s===!1?t:0),g(),d()}function v(x){u=e.getPointAt(x/t,u);const y=o.normals[x],T=o.binormals[x];for(let E=0;E<=r;E++){const _=E/r*Math.PI*2,S=Math.sin(_),P=-Math.cos(_);l.x=P*y.x+S*T.x,l.y=P*y.y+S*T.y,l.z=P*y.z+S*T.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,h.push(a.x,a.y,a.z)}}function d(){for(let x=1;x<=t;x++)for(let y=1;y<=r;y++){const T=(r+1)*(x-1)+(y-1),E=(r+1)*x+(y-1),_=(r+1)*x+y,S=(r+1)*(x-1)+y;m.push(T,E,S),m.push(E,_,S)}}function g(){for(let x=0;x<=t;x++)for(let y=0;y<=r;y++)c.x=x/t,c.y=y/r,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new wl(new Vu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Wo(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(tv(r))r.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(tv(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Dn(n){const e={};for(let t=0;t<n.length;t++){const i=Wo(n[t]);for(const r in i)e[r]=i[r]}return e}function tv(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function zE(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Xy(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}const El={clone:Wo,merge:Dn};var BE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,HE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class bn extends nr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=BE,this.fragmentShader=HE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wo(e.uniforms),this.uniformsGroups=zE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new De().setHex(r.value);break;case"v2":this.uniforms[i].value=new he().fromArray(r.value);break;case"v3":this.uniforms[i].value=new R().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Nt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new nt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new mt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class qy extends bn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ot extends nr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ho,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new er,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Tl extends ot{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ro('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ro('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class GE extends nr{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new De(16777215),this.specular=new De(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ho,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new er,this.combine=ch,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class nv extends nr{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new De(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ho,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class VE extends nr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ho,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new er,this.combine=ch,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class WE extends nr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vw,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class XE extends nr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Wm extends rn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Yy extends Wm{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const xf=new mt,iv=new R,rv=new R;class qE{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xl,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;iv.setFromMatrixPosition(e.matrixWorld),t.position.copy(iv),rv.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rv),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){xf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(xf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===vl||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(xf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ec=new R,Tc=new Mi,Wi=new R;class $y extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=Fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ec,Tc,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ec,Tc,Wi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Ec,Tc,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ec,Tc,Wi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Nr=new R,sv=new he,ov=new he;class gi extends $y{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=fp*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(qh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fp*2*Math.atan(Math.tan(qh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Nr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Nr.x,Nr.y).multiplyScalar(-e/Nr.z),Nr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Nr.x,Nr.y).multiplyScalar(-e/Nr.z)}getViewSize(e,t){return this.getViewBounds(e,sv,ov),t.subVectors(ov,sv)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(qh*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Xm extends $y{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class YE extends qE{constructor(){super(new Xm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class gp extends Wm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new YE}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const eo=-90,to=1;class vp extends rn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new gi(eo,to,e,t);r.layers=this.layers,this.add(r);const s=new gi(eo,to,e,t);s.layers=this.layers,this.add(s);const o=new gi(eo,to,e,t);o.layers=this.layers,this.add(o);const a=new gi(eo,to,e,t);a.layers=this.layers,this.add(a);const l=new gi(eo,to,e,t);l.layers=this.layers,this.add(l);const c=new gi(eo,to,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===Fi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===vl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class $E extends gi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class KE{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=ZE.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function ZE(){this._document.hidden===!1&&this.reset()}function av(n,e,t,i){const r=JE(i);switch(t){case My:return n*e;case Am:return n*e/r.components*r.byteLength;case bm:return n*e/r.components*r.byteLength;case Ds:return n*e*2/r.components*r.byteLength;case Rm:return n*e*2/r.components*r.byteLength;case Sy:return n*e*3/r.components*r.byteLength;case Ui:return n*e*4/r.components*r.byteLength;case Cm:return n*e*4/r.components*r.byteLength;case jc:case eu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case tu:case nu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Od:case zd:return Math.max(n,16)*Math.max(e,8)/4;case Fd:case kd:return Math.max(n,8)*Math.max(e,8)/2;case Bd:case Hd:case Vd:case Wd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Gd:case Nu:case Xd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case qd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case $d:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Kd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Zd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Jd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Qd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case jd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ep:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case tp:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case np:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ip:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case rp:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case sp:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case op:case ap:case lp:return Math.ceil(n/4)*Math.ceil(e/4)*16;case cp:case up:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Du:case hp:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function JE(n){switch(n){case Vn:case vy:return{byteLength:1,components:1};case gl:case _y:case kn:return{byteLength:2,components:1};case Em:case Tm:return{byteLength:2,components:4};case ji:case wm:case Di:return{byteLength:4,components:1};case xy:case yy:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:gm}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=gm);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ky(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function QE(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((p,m)=>p.start-m.start);let f=0;for(let p=1;p<h.length;p++){const m=h[f],M=h[p];M.start<=m.start+m.count+1?m.count=Math.max(m.count,M.start+M.count-m.start):(++f,h[f]=M)}h.length=f+1;for(let p=0,m=h.length;p<m;p++){const M=h[p];n.bufferSubData(c,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var jE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,eT=`#ifdef USE_ALPHAHASH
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
#endif`,tT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,iT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sT=`#ifdef USE_AOMAP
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
#endif`,oT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,aT=`#ifdef USE_BATCHING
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
#endif`,lT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fT=`#ifdef USE_IRIDESCENCE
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
#endif`,dT=`#ifdef USE_BUMPMAP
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
#endif`,pT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_T=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,MT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ST=`#define PI 3.141592653589793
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
} // validated`,wT=`vec3 transformedNormal = objectNormal;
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
#endif`,ET=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,TT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,AT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,RT="gl_FragColor = linearToOutputTexel( gl_FragColor );",CT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,PT=`#ifdef USE_ENVMAP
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
#endif`,LT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,IT=`#ifdef USE_ENVMAP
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
#endif`,NT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,DT=`#ifdef USE_ENVMAP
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
#endif`,UT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,FT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,OT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zT=`#ifdef USE_GRADIENTMAP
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
}`,BT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,HT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,GT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,VT=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,WT=`#ifdef USE_ENVMAP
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
#endif`,XT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,YT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$T=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,KT=`PhysicalMaterial material;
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
#endif`,ZT=`uniform sampler2D dfgLUT;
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
}`,JT=`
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
#endif`,QT=`#if defined( RE_IndirectDiffuse )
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
#endif`,jT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,eA=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,tA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,oA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,aA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lA=`#if defined( USE_POINTS_UV )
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
#endif`,cA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fA=`#if defined( USE_MORPHCOLORS )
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
#endif`,dA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pA=`#ifdef USE_MORPHTARGETS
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
#endif`,mA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_A=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,MA=`#ifdef USE_NORMALMAP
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
#endif`,SA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,EA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,TA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,AA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,RA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,CA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,PA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,LA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,IA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,NA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,DA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,UA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,FA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,OA=`float getShadowMask() {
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
}`,kA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zA=`#ifdef USE_SKINNING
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
#endif`,BA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,HA=`#ifdef USE_SKINNING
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
#endif`,GA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,VA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,WA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,XA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qA=`#ifdef USE_TRANSMISSION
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
#endif`,YA=`#ifdef USE_TRANSMISSION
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
#endif`,$A=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,KA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ZA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,JA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const QA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jA=`uniform sampler2D t2D;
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
}`,e2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t2=`uniform float backgroundBlurriness;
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
}`,n2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r2=`#include <common>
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
}`,s2=`#if DEPTH_PACKING == 3200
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
}`,o2=`#define DISTANCE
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
}`,a2=`#define DISTANCE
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
}`,l2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,c2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u2=`uniform float scale;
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
}`,h2=`uniform vec3 diffuse;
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
}`,f2=`#include <common>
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
}`,d2=`uniform vec3 diffuse;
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
}`,p2=`#define LAMBERT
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
}`,m2=`#define LAMBERT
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
}`,g2=`#define MATCAP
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
}`,v2=`#define MATCAP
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
}`,_2=`#define NORMAL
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
}`,x2=`#define NORMAL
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
}`,y2=`#define PHONG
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
}`,M2=`#define PHONG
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
}`,S2=`#define STANDARD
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
}`,w2=`#define STANDARD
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
}`,E2=`#define TOON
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
}`,T2=`#define TOON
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
}`,A2=`uniform float size;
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
}`,b2=`uniform vec3 diffuse;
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
}`,R2=`#include <common>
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
}`,C2=`uniform vec3 color;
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
}`,P2=`uniform float rotation;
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
}`,L2=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:jE,alphahash_pars_fragment:eT,alphamap_fragment:tT,alphamap_pars_fragment:nT,alphatest_fragment:iT,alphatest_pars_fragment:rT,aomap_fragment:sT,aomap_pars_fragment:oT,batching_pars_vertex:aT,batching_vertex:lT,begin_vertex:cT,beginnormal_vertex:uT,bsdfs:hT,iridescence_fragment:fT,bumpmap_pars_fragment:dT,clipping_planes_fragment:pT,clipping_planes_pars_fragment:mT,clipping_planes_pars_vertex:gT,clipping_planes_vertex:vT,color_fragment:_T,color_pars_fragment:xT,color_pars_vertex:yT,color_vertex:MT,common:ST,defaultnormal_vertex:wT,displacementmap_pars_vertex:ET,displacementmap_vertex:TT,emissivemap_fragment:AT,emissivemap_pars_fragment:bT,colorspace_fragment:RT,colorspace_pars_fragment:CT,envmap_fragment:PT,envmap_common_pars_fragment:LT,envmap_pars_fragment:IT,envmap_pars_vertex:NT,envmap_physical_pars_fragment:WT,envmap_vertex:DT,fog_vertex:UT,fog_pars_vertex:FT,fog_fragment:OT,fog_pars_fragment:kT,gradientmap_pars_fragment:zT,lightmap_pars_fragment:BT,lights_lambert_fragment:HT,lights_lambert_pars_fragment:GT,lights_pars_begin:VT,lights_toon_fragment:XT,lights_toon_pars_fragment:qT,lights_phong_fragment:YT,lights_phong_pars_fragment:$T,lights_physical_fragment:KT,lights_physical_pars_fragment:ZT,lights_fragment_begin:JT,lights_fragment_maps:QT,lights_fragment_end:jT,lightprobes_pars_fragment:eA,logdepthbuf_fragment:tA,logdepthbuf_pars_fragment:nA,logdepthbuf_pars_vertex:iA,logdepthbuf_vertex:rA,map_fragment:sA,map_pars_fragment:oA,map_particle_fragment:aA,map_particle_pars_fragment:lA,metalnessmap_fragment:cA,metalnessmap_pars_fragment:uA,morphinstance_vertex:hA,morphcolor_vertex:fA,morphnormal_vertex:dA,morphtarget_pars_vertex:pA,morphtarget_vertex:mA,normal_fragment_begin:gA,normal_fragment_maps:vA,normal_pars_fragment:_A,normal_pars_vertex:xA,normal_vertex:yA,normalmap_pars_fragment:MA,clearcoat_normal_fragment_begin:SA,clearcoat_normal_fragment_maps:wA,clearcoat_pars_fragment:EA,iridescence_pars_fragment:TA,opaque_fragment:AA,packing:bA,premultiplied_alpha_fragment:RA,project_vertex:CA,dithering_fragment:PA,dithering_pars_fragment:LA,roughnessmap_fragment:IA,roughnessmap_pars_fragment:NA,shadowmap_pars_fragment:DA,shadowmap_pars_vertex:UA,shadowmap_vertex:FA,shadowmask_pars_fragment:OA,skinbase_vertex:kA,skinning_pars_vertex:zA,skinning_vertex:BA,skinnormal_vertex:HA,specularmap_fragment:GA,specularmap_pars_fragment:VA,tonemapping_fragment:WA,tonemapping_pars_fragment:XA,transmission_fragment:qA,transmission_pars_fragment:YA,uv_pars_fragment:$A,uv_pars_vertex:KA,uv_vertex:ZA,worldpos_vertex:JA,background_vert:QA,background_frag:jA,backgroundCube_vert:e2,backgroundCube_frag:t2,cube_vert:n2,cube_frag:i2,depth_vert:r2,depth_frag:s2,distance_vert:o2,distance_frag:a2,equirect_vert:l2,equirect_frag:c2,linedashed_vert:u2,linedashed_frag:h2,meshbasic_vert:f2,meshbasic_frag:d2,meshlambert_vert:p2,meshlambert_frag:m2,meshmatcap_vert:g2,meshmatcap_frag:v2,meshnormal_vert:_2,meshnormal_frag:x2,meshphong_vert:y2,meshphong_frag:M2,meshphysical_vert:S2,meshphysical_frag:w2,meshtoon_vert:E2,meshtoon_frag:T2,points_vert:A2,points_frag:b2,shadow_vert:R2,shadow_frag:C2,sprite_vert:P2,sprite_frag:L2},Le={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},$i={basic:{uniforms:Dn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:Dn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new De(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:Dn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:Dn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:Dn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new De(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:Dn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:Dn([Le.points,Le.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:Dn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:Dn([Le.common,Le.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:Dn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:Dn([Le.sprite,Le.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:Dn([Le.common,Le.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:Dn([Le.lights,Le.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};$i.physical={uniforms:Dn([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};const Ac={r:0,b:0,g:0},I2=new mt,Zy=new nt;Zy.set(-1,0,0,0,1,0,0,0,1);function N2(n,e,t,i,r,s){const o=new De(0);let a=r===!0?0:1,l,c,u=null,h=0,f=null;function p(g){let x=g.isScene===!0?g.background:null;if(x&&x.isTexture){const y=g.backgroundBlurriness>0;x=e.get(x,y)}return x}function m(g){let x=!1;const y=p(g);y===null?v(o,a):y&&y.isColor&&(v(y,1),x=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||x)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(g,x){const y=p(x);y&&y.isCubeTexture?(c===void 0&&(c=new Ie(new ti(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:Wo($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(I2.makeRotationFromEuler(x.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Zy),c.material.toneMapped=ht.getTransfer(y.colorSpace)!==Mt,(u!==y||h!==y.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,h=y.version,f=n.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Ie(new Qo(2,2),new bn({name:"BackgroundMaterial",uniforms:Wo($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:Ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ht.getTransfer(y.colorSpace)!==Mt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||h!==y.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=y,h=y.version,f=n.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function v(g,x){g.getRGB(Ac,Xy(n)),t.buffers.color.setClear(Ac.r,Ac.g,Ac.b,x,s)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(g,x=1){o.set(g),a=x,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(g){a=g,v(o,a)},render:m,addToRenderList:M,dispose:d}}function D2(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function a(I,N,F,L,k){let W=!1;const G=h(I,L,F,N);s!==G&&(s=G,c(s.object)),W=p(I,L,F,k),W&&m(I,L,F,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,y(I,N,F,L),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function u(I){return n.deleteVertexArray(I)}function h(I,N,F,L){const k=L.wireframe===!0;let W=i[N.id];W===void 0&&(W={},i[N.id]=W);const G=I.isInstancedMesh===!0?I.id:0;let V=W[G];V===void 0&&(V={},W[G]=V);let H=V[F.id];H===void 0&&(H={},V[F.id]=H);let $=H[k];return $===void 0&&($=f(l()),H[k]=$),$}function f(I){const N=[],F=[],L=[];for(let k=0;k<t;k++)N[k]=0,F[k]=0,L[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:F,attributeDivisors:L,object:I,attributes:{},index:null}}function p(I,N,F,L){const k=s.attributes,W=N.attributes;let G=0;const V=F.getAttributes();for(const H in V)if(V[H].location>=0){const Q=k[H];let de=W[H];if(de===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(de=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(de=I.instanceColor)),Q===void 0||Q.attribute!==de||de&&Q.data!==de.data)return!0;G++}return s.attributesNum!==G||s.index!==L}function m(I,N,F,L){const k={},W=N.attributes;let G=0;const V=F.getAttributes();for(const H in V)if(V[H].location>=0){let Q=W[H];Q===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(Q=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(Q=I.instanceColor));const de={};de.attribute=Q,Q&&Q.data&&(de.data=Q.data),k[H]=de,G++}s.attributes=k,s.attributesNum=G,s.index=L}function M(){const I=s.newAttributes;for(let N=0,F=I.length;N<F;N++)I[N]=0}function v(I){d(I,0)}function d(I,N){const F=s.newAttributes,L=s.enabledAttributes,k=s.attributeDivisors;F[I]=1,L[I]===0&&(n.enableVertexAttribArray(I),L[I]=1),k[I]!==N&&(n.vertexAttribDivisor(I,N),k[I]=N)}function g(){const I=s.newAttributes,N=s.enabledAttributes;for(let F=0,L=N.length;F<L;F++)N[F]!==I[F]&&(n.disableVertexAttribArray(F),N[F]=0)}function x(I,N,F,L,k,W,G){G===!0?n.vertexAttribIPointer(I,N,F,k,W):n.vertexAttribPointer(I,N,F,L,k,W)}function y(I,N,F,L){M();const k=L.attributes,W=F.getAttributes(),G=N.defaultAttributeValues;for(const V in W){const H=W[V];if(H.location>=0){let $=k[V];if($===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&($=I.instanceColor)),$!==void 0){const Q=$.normalized,de=$.itemSize,Ce=e.get($);if(Ce===void 0)continue;const ee=Ce.buffer,fe=Ce.type,Te=Ce.bytesPerElement,pe=fe===n.INT||fe===n.UNSIGNED_INT||$.gpuType===wm;if($.isInterleavedBufferAttribute){const we=$.data,Oe=we.isInterleavedBuffer===!0?we.stride:we.itemSize,tt=$.offset;if(we.isInstancedInterleavedBuffer||we.isInstancedBufferAttribute){for(let Xe=0;Xe<H.locationSize;Xe++)d(H.location+Xe,we.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let Xe=0;Xe<H.locationSize;Xe++)v(H.location+Xe);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let Xe=0;Xe<H.locationSize;Xe++)x(H.location+Xe,de/H.locationSize,fe,Q,Oe*Te,(tt+de/H.locationSize*Xe)*Te,pe)}else{if($.isInstancedBufferAttribute){for(let we=0;we<H.locationSize;we++)d(H.location+we,$.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let we=0;we<H.locationSize;we++)v(H.location+we);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let we=0;we<H.locationSize;we++)x(H.location+we,de/H.locationSize,fe,Q,de*Te,de/H.locationSize*we*Te,pe)}}else if(G!==void 0){const Q=G[V];if(Q!==void 0)switch(Q.length){case 2:n.vertexAttrib2fv(H.location,Q);break;case 3:n.vertexAttrib3fv(H.location,Q);break;case 4:n.vertexAttrib4fv(H.location,Q);break;default:n.vertexAttrib1fv(H.location,Q)}}}}g()}function T(){P();for(const I in i){const N=i[I];for(const F in N){const L=N[F];for(const k in L){const W=L[k];for(const G in W)u(W[G].object),delete W[G];delete L[k]}}delete i[I]}}function E(I){if(i[I.id]===void 0)return;const N=i[I.id];for(const F in N){const L=N[F];for(const k in L){const W=L[k];for(const G in W)u(W[G].object),delete W[G];delete L[k]}}delete i[I.id]}function _(I){for(const N in i){const F=i[N];for(const L in F){const k=F[L];if(k[I.id]===void 0)continue;const W=k[I.id];for(const G in W)u(W[G].object),delete W[G];delete k[I.id]}}}function S(I){for(const N in i){const F=i[N],L=I.isInstancedMesh===!0?I.id:0,k=F[L];if(k!==void 0){for(const W in k){const G=k[W];for(const V in G)u(G[V].object),delete G[V];delete k[W]}delete F[L],Object.keys(F).length===0&&delete i[N]}}}function P(){b(),o=!0,s!==r&&(s=r,c(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:M,enableAttribute:v,disableUnusedAttributes:g}}function U2(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let p=0;p<u;p++)f+=c[p];t.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function F2(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(_){return!(_!==Ui&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const S=_===kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Vn&&_!==Di&&!S&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(et("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:m,maxTextureSize:M,maxCubemapSize:v,maxAttributes:d,maxVertexUniforms:g,maxVaryings:x,maxFragmentUniforms:y,maxSamples:T,samples:E}}function O2(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Fr,a=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||i!==0||r;return r=f,i=h.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){const m=h.clippingPlanes,M=h.clipIntersection,v=h.clipShadows,d=n.get(h);if(!r||m===null||m.length===0||s&&!v)s?u(null):c();else{const g=s?0:i,x=g*4;let y=d.clippingState||null;l.value=y,y=u(m,f,x,p);for(let T=0;T!==x;++T)y[T]=t[T];d.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=g}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,p,m){const M=h!==null?h.length:0;let v=null;if(M!==0){if(v=l.value,m!==!0||v===null){const d=p+M*4,g=f.matrixWorldInverse;a.getNormalMatrix(g),(v===null||v.length<d)&&(v=new Float32Array(d));for(let x=0,y=p;x!==M;++x,y+=4)o.copy(h[x]).applyMatrix4(g,a),o.normal.toArray(v,y),v[y+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,v}}class qm extends zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Iy(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ti(5,5,5),s=new bn({name:"CubemapFromEquirect",uniforms:Wo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Rn,blending:Ts});s.uniforms.tEquirect.value=t;const o=new Ie(r,s),a=t.minFilter;return t.minFilter===Vr&&(t.minFilter=An),new vp(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const lv=256,k2=3,z2=20,Jy=256,Qy=16,B2=3,H2=new R,G2=new De;class Al{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new vp(1,10,null),this._boxMesh=new Ie(new ti(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=H2}=s,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(G2));const v=new vp(i,r,u);return v.position.copy(a),v.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=m,e.background=M,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(lv,Lw(e))}_fromTexture(e,t){e.mapping===zo||e.mapping===pl?this._setSize(e.image.length===0?lv:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=cv(e,!1,!1),i=Math.log2(e)-k2;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=cv(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===zo||e.mapping===pl?(this._cubemapMaterial===null&&(this._cubemapMaterial=hv()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=uv()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=V2(),this._integrationMaterial=W2());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Qy);for(let o=0;o<=i;o++){const a=Al.lodToRoughness(o,i);if(o>i-B2)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(Jy*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=X2());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function cv(n,e,t){return new qm(n,{minFilter:Vr,generateMipmaps:e,type:kn,colorSpace:Uu,depthBuffer:t})}function Nl(n,e,t){return new bn({name:n,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:Rn,blending:Ts,depthTest:!1,depthWrite:!1})}function V2(){return Nl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Jy}u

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
	`)}function W2(){return Nl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qy}},`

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
	`)}function X2(){return Nl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${z2}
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
	`)}function uv(){return Nl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function hv(){return Nl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function q2(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,p=!1){return f==null?null:p?o(f):s(f)}function s(f){if(f&&f.isTexture){const p=f.mapping;if(p===Gh||p===Vh)if(e.has(f)){const m=e.get(f).texture;return a(m,f.mapping)}else{const m=f.image;if(m&&m.height>0){const M=new qm(m.height);return M.fromEquirectangularTexture(n,f),e.set(f,M),f.addEventListener("dispose",c),a(M.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const p=f.mapping,m=p===Gh||p===Vh,M=p===zo||p===pl;if(m||M){let v=t.get(f);const d=v!==void 0?v.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==d)return i===null&&(i=new Al(n)),v=m?i.fromEquirectangular(f,v):i.fromCubemap(f,v),v.texture.pmremVersion=f.pmremVersion,t.set(f,v),v.texture;if(v!==void 0)return v.texture;{const g=f.image;return m&&g&&g.height>0||M&&g&&l(g)?(i===null&&(i=new Al(n)),v=m?i.fromEquirectangular(f):i.fromCubemap(f),v.texture.pmremVersion=f.pmremVersion,t.set(f,v),f.addEventListener("dispose",u),v.texture):null}}}return f}function a(f,p){return p===Gh?f.mapping=zo:p===Vh&&(f.mapping=pl),f}function l(f){let p=0;const m=6;for(let M=0;M<m;M++)f[M]!==void 0&&p++;return p===m}function c(f){const p=f.target;p.removeEventListener("dispose",c);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function u(f){const p=f.target;p.removeEventListener("dispose",u);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function Y2(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Ro("WebGLRenderer: "+i+" extension not supported."),r}}}function $2(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(m=>delete r[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const v in m.attributes)e.remove(m.attributes[v]);m.removeEventListener("dispose",a),delete r[m.id],o.unregister(m);const M=s.get(m);M&&(e.remove(M),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,M){return r[M.id]!==void 0||(M.addEventListener("dispose",a),r[M.id]=new WeakRef(M),o.register(M,M.id,M),t.memory.geometries++),M}function u(m){const M=m.attributes;for(const v in M)e.update(M[v],n.ARRAY_BUFFER)}function h(m){const M=m.index,v=m.attributes.position;let d=0;if(v===void 0)return;const g=M!==null?M.array.length:v.array.length/3-1,x=v.count>=65535?Ly:Py,y=new x(Math.ceil(g/3)*6,1),T=y.array;if(M!==null){const _=M.array;d=M.version;for(let S=0,P=0;S<g;S+=3){const b=_[S+0],I=_[S+1],N=_[S+2];T[P++]=b,T[P++]=I,T[P++]=I,T[P++]=N,T[P++]=N,T[P++]=b}}else{d=v.version;for(let _=0,S=0;_<g;_+=3){const P=_+0,b=_+1,I=_+2;T[S++]=P,T[S++]=b,T[S++]=b,T[S++]=I,T[S++]=I,T[S++]=P}}y.version=d;const E=s.get(m);E&&e.remove(E),s.set(m,y)}function f(m){const M=s.get(m);if(M){const v=m.index;v!==null&&M.version<v.version&&h(m)}else h(m);return s.get(m)}function p(){for(const m in r){const M=r[m].deref();M!==void 0&&l(M)}}return{get:c,update:u,getWireframeAttribute:f,dispose:p}}function K2(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,f){n.drawElements(i,f,s,h*o),t.update(f,i,1)}function c(h,f,p){p!==0&&(n.drawElementsInstanced(i,f,s,h*o,p),t.update(f,i,p))}function u(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,h,0,p);let M=0;for(let v=0;v<p;v++)M+=f[v];t.update(M,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Z2(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:_t("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function J2(n,e,t){const i=new WeakMap,r=new Nt;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(a);if(f===void 0||f.count!==h){let b=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",b)};var p=b;f!==void 0&&f.texture.dispose();const m=a.morphAttributes.position!==void 0,M=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let y=0;m===!0&&(y=1),M===!0&&(y=2),v===!0&&(y=3);let T=a.attributes.position.count*y,E=1;T>e.maxTextureSize&&(E=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const _=new Float32Array(T*E*4*h),S=new by(_,T,E,h);S.type=Di,S.needsUpdate=!0;const P=y*4;for(let I=0;I<h;I++){const N=d[I],F=g[I],L=x[I],k=T*E*4*I;for(let W=0;W<N.count;W++){const G=W*P;m===!0&&(r.fromBufferAttribute(N,W),_[k+G+0]=r.x,_[k+G+1]=r.y,_[k+G+2]=r.z,_[k+G+3]=0),M===!0&&(r.fromBufferAttribute(F,W),_[k+G+4]=r.x,_[k+G+5]=r.y,_[k+G+6]=r.z,_[k+G+7]=0),v===!0&&(r.fromBufferAttribute(L,W),_[k+G+8]=r.x,_[k+G+9]=r.y,_[k+G+10]=r.z,_[k+G+11]=L.itemSize===4?r.w:1)}}f={count:h,texture:S,size:new he(T,E)},i.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];const M=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",M),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function Q2(n,e,t,i,r){let s=new WeakMap;function o(c){const u=r.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return f}function a(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}const j2={[vm]:"LINEAR_TONE_MAPPING",[_m]:"REINHARD_TONE_MAPPING",[xm]:"CINEON_TONE_MAPPING",[uh]:"ACES_FILMIC_TONE_MAPPING",[Mm]:"AGX_TONE_MAPPING",[Sm]:"NEUTRAL_TONE_MAPPING",[ym]:"CUSTOM_TONE_MAPPING"};function eb(n,e,t,i,r,s){const o=new zn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const u=new wt;u.setAttribute("position",new Ze([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ze([0,2,0,0,2,0],2));const h=new qy({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ie(u,h),p=new Xm(-1,1,1,-1,0,1);let m=null,M=null,v=!1,d,g=null,x=[],y=!1;this.setSize=function(T,E){o.setSize(T,E),a!==null&&a.setSize(T,E),l!==null&&l.setSize(T,E);for(let _=0;_<x.length;_++){const S=x[_];S.setSize&&S.setSize(T,E)}},this.setEffects=function(T){x=T,y=x.length>0&&x[0].isRenderPass===!0;const E=o.width,_=o.height;x.length>0&&a===null&&(a=new zn(E,_,{type:kn,depthBuffer:!1,stencilBuffer:!1}),l=new zn(E,_,{type:kn,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&x.some(P=>P.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new Go(E,_),s===!0&&(c.format=Wr,c.type=Bo)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let P=0;P<x.length;P++){const b=x[P];b.setSize&&b.setSize(E,_),S&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(c)}},this.begin=function(T,E){if(v||T.toneMapping===xr&&x.length===0)return!1;if(g=E,E!==null){const _=E.width,S=E.height;(o.width!==_||o.height!==S)&&this.setSize(_,S)}return y===!1&&T.setRenderTarget(o),d=T.toneMapping,T.toneMapping=xr,!0},this.hasRenderPass=function(){return y},this.end=function(T,E){T.toneMapping=d,v=!0;let _=o,S=a;for(let P=0;P<x.length;P++){const b=x[P];b.enabled!==!1&&(b.render(T,S,_,E),b.needsSwap!==!1&&(_=S,S=S===a?l:a))}if(m!==T.outputColorSpace||M!==T.toneMapping){m=T.outputColorSpace,M=T.toneMapping,h.defines={},ht.getTransfer(m)===Mt&&(h.defines.SRGB_TRANSFER="");const P=j2[M];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,T.setRenderTarget(g),T.render(f,p),g=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}const jy=new Cn,eM=new Go(1,1),tM=new Ny(1),nM=new by,iM=new zw,rM=new Iy,fv=[],dv=[],pv=new Float32Array(16),mv=new Float32Array(9),gv=new Float32Array(4);function jo(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=fv[r];if(s===void 0&&(s=new Float32Array(r),fv[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function sn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function on(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function dh(n,e){let t=dv[e];t===void 0&&(t=new Int32Array(e),dv[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function tb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function nb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2fv(this.addr,e),on(t,e)}}function ib(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;n.uniform3fv(this.addr,e),on(t,e)}}function rb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4fv(this.addr,e),on(t,e)}}function sb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(sn(t,i))return;gv.set(i),n.uniformMatrix2fv(this.addr,!1,gv),on(t,i)}}function ob(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(sn(t,i))return;mv.set(i),n.uniformMatrix3fv(this.addr,!1,mv),on(t,i)}}function ab(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(sn(t,i))return;pv.set(i),n.uniformMatrix4fv(this.addr,!1,pv),on(t,i)}}function lb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function cb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2iv(this.addr,e),on(t,e)}}function ub(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;n.uniform3iv(this.addr,e),on(t,e)}}function hb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4iv(this.addr,e),on(t,e)}}function fb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function db(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2uiv(this.addr,e),on(t,e)}}function pb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;n.uniform3uiv(this.addr,e),on(t,e)}}function mb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4uiv(this.addr,e),on(t,e)}}function ph(n){return n.version===0&&(n.compareFunction=Ty,n.needsUpdate=!0),n}function gb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=ph(eM):s=jy,t.setTexture2D(e||s,r)}function vb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||iM,r)}function _b(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=ph(tM):s=rM,t.setTextureCube(e||s,r)}function xb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||nM,r)}function yb(n){switch(n){case 5126:return tb;case 35664:return nb;case 35665:return ib;case 35666:return rb;case 35674:return sb;case 35675:return ob;case 35676:return ab;case 5124:case 35670:return lb;case 35667:case 35671:return cb;case 35668:case 35672:return ub;case 35669:case 35673:return hb;case 5125:return fb;case 36294:return db;case 36295:return pb;case 36296:return mb;case 35678:case 36198:case 36298:case 36306:case 35682:return gb;case 35679:case 36299:case 36307:return vb;case 35680:case 36300:case 36308:case 36293:return _b;case 36289:case 36303:case 36311:case 36292:return xb}}function Mb(n,e){n.uniform1fv(this.addr,e)}function Sb(n,e){const t=jo(e,this.size,2);n.uniform2fv(this.addr,t)}function wb(n,e){const t=jo(e,this.size,3);n.uniform3fv(this.addr,t)}function Eb(n,e){const t=jo(e,this.size,4);n.uniform4fv(this.addr,t)}function Tb(n,e){const t=jo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ab(n,e){const t=jo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function bb(n,e){const t=jo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Rb(n,e){n.uniform1iv(this.addr,e)}function Cb(n,e){n.uniform2iv(this.addr,e)}function Pb(n,e){n.uniform3iv(this.addr,e)}function Lb(n,e){n.uniform4iv(this.addr,e)}function Ib(n,e){n.uniform1uiv(this.addr,e)}function Nb(n,e){n.uniform2uiv(this.addr,e)}function Db(n,e){n.uniform3uiv(this.addr,e)}function Ub(n,e){n.uniform4uiv(this.addr,e)}function Fb(n,e,t){const i=this.cache,r=e.length,s=dh(t,r);sn(i,s)||(n.uniform1iv(this.addr,s),on(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=ph(eM):o=jy;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function Ob(n,e,t){const i=this.cache,r=e.length,s=dh(t,r);sn(i,s)||(n.uniform1iv(this.addr,s),on(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||iM,s[o])}function kb(n,e,t){const i=this.cache,r=e.length,s=dh(t,r);sn(i,s)||(n.uniform1iv(this.addr,s),on(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=ph(tM):o=rM;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function zb(n,e,t){const i=this.cache,r=e.length,s=dh(t,r);sn(i,s)||(n.uniform1iv(this.addr,s),on(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||nM,s[o])}function Bb(n){switch(n){case 5126:return Mb;case 35664:return Sb;case 35665:return wb;case 35666:return Eb;case 35674:return Tb;case 35675:return Ab;case 35676:return bb;case 5124:case 35670:return Rb;case 35667:case 35671:return Cb;case 35668:case 35672:return Pb;case 35669:case 35673:return Lb;case 5125:return Ib;case 36294:return Nb;case 36295:return Db;case 36296:return Ub;case 35678:case 36198:case 36298:case 36306:case 35682:return Fb;case 35679:case 36299:case 36307:return Ob;case 35680:case 36300:case 36308:case 36293:return kb;case 36289:case 36303:case 36311:case 36292:return zb}}class Hb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=yb(t.type)}}class Gb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Bb(t.type)}}class Vb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const yf=/(\w+)(\])?(\[|\.)?/g;function vv(n,e){n.seq.push(e),n.map[e.id]=e}function Wb(n,e,t){const i=n.name,r=i.length;for(yf.lastIndex=0;;){const s=yf.exec(i),o=yf.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){vv(t,c===void 0?new Hb(a,n,e):new Gb(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Vb(a),vv(t,h)),t=h}}}class ru{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Wb(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function _v(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Xb=37297;let qb=0;function Yb(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const xv=new nt;function $b(n){ht._getMatrix(xv,ht.workingColorSpace,n);const e=`mat3( ${xv.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(n)){case Fu:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function yv(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Yb(n.getShaderSource(e),a)}else return s}function Kb(n,e){const t=$b(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Zb={[vm]:"Linear",[_m]:"Reinhard",[xm]:"Cineon",[uh]:"ACESFilmic",[Mm]:"AgX",[Sm]:"Neutral",[ym]:"Custom"};function Jb(n,e){const t=Zb[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const bc=new R;function Qb(){ht.getLuminanceCoefficients(bc);const n=bc.x.toFixed(4),e=bc.y.toFixed(4),t=bc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(La).join(`
`)}function eR(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function tR(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function La(n){return n!==""}function Mv(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Sv(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const nR=/^[ \t]*#include +<([\w\d./]+)>/gm;function _p(n){return n.replace(nR,iR)}function iR(n,e){const t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return _p(t)}const rR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wv(n){return n.replace(rR,sR)}function sR(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ev(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const oR={[Qc]:"SHADOWMAP_TYPE_PCF",[Ca]:"SHADOWMAP_TYPE_VSM"};function aR(n){return oR[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const lR={[pl]:"ENVMAP_MODE_REFRACTION"};function cR(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":lR[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const uR={[ch]:"ENVMAP_BLENDING_MULTIPLY",[pw]:"ENVMAP_BLENDING_MIX",[mw]:"ENVMAP_BLENDING_ADD"};function hR(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":uR[n.combine]||"ENVMAP_BLENDING_NONE"}function fR(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=aR(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=cR(t),h=hR(t),f=jb(t),p=eR(s),m=r.createProgram();let M,v,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(La).join(`
`),M.length>0&&(M+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(La).join(`
`),v.length>0&&(v+=`
`)):(M=[Ev(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(La).join(`
`),v=[Ev(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xr?"#define TONE_MAPPING":"",t.toneMapping!==xr?st.tonemapping_pars_fragment:"",t.toneMapping!==xr?Jb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,Kb("linearToOutputTexel",t.outputColorSpace),Qb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(La).join(`
`)),o=_p(o),o=Mv(o,t),o=Sv(o,t),a=_p(a),a=Mv(a,t),a=Sv(a,t),o=wv(o),a=wv(a),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,v=["#define varying in",t.glslVersion===Sg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const g=d+M+o,x=d+v+a,y=_v(r,r.VERTEX_SHADER,g),T=_v(r,r.FRAGMENT_SHADER,x);r.attachShader(m,y),r.attachShader(m,T),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function E(b){if(n.debug.checkShaderErrors){const I=r.getProgramInfoLog(m)||"",N=r.getShaderInfoLog(y)||"",F=r.getShaderInfoLog(T)||"",L=I.trim(),k=N.trim(),W=F.trim();let G=!0,V=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,y,T);else{const H=yv(r,y,"vertex"),$=yv(r,T,"fragment");_t("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+L+`
`+H+`
`+$)}else L!==""?et("WebGLProgram: Program Info Log:",L):(k===""||W==="")&&(V=!1);V&&(b.diagnostics={runnable:G,programLog:L,vertexShader:{log:k,prefix:M},fragmentShader:{log:W,prefix:v}})}r.deleteShader(y),r.deleteShader(T),_=new ru(r,m),S=tR(r,m)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(m,Xb)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=qb++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=T,this}let dR=0;class pR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new mR(e),t.set(e,i)),i}}class mR{constructor(e){this.id=dR++,this.code=e,this.usedTimes=0}}function gR(n){return n===Ds||n===Nu||n===Du}function vR(n,e,t,i,r,s){const o=new Ry,a=new pR,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,S,P,b,I,N){const F=b.fog,L=I.geometry,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?b.environment:null,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,G=e.get(_.envMap||k,W),V=f[_.type];let H=i.precision;_.precision!==null&&(H=i.getMaxPrecision(_.precision),H!==_.precision&&et("WebGLProgram.getParameters:",_.precision,"not supported, using",H,"instead."));const $=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Q=$!==void 0?$.length:0;let de=0;L.morphAttributes.position!==void 0&&(de=1),L.morphAttributes.normal!==void 0&&(de=2),L.morphAttributes.color!==void 0&&(de=3);let Ce,ee,fe,Te;if(V){const ye=$i[V];Ce=ye.vertexShader,ee=ye.fragmentShader}else{Ce=_.vertexShader,ee=_.fragmentShader;const ye=a.getVertexShaderStage(_),rt=a.getFragmentShaderStage(_);a.update(_,ye,rt),fe=ye.id,Te=rt.id}const pe=n.getRenderTarget(),we=n.state.buffers.depth.getReversed(),Oe=I.isInstancedMesh===!0,tt=I.isBatchedMesh===!0,Xe=!!_.map,Je=!!_.matcap,Ke=!!G,oe=Ke&&G.isPMREMTexture===!0,ge=!!_.aoMap,ve=!!_.lightMap,me=!!_.bumpMap&&_.wireframe===!1,Ee=!!_.normalMap,qe=!!_.displacementMap,ke=!!_.emissiveMap,ce=!!_.metalnessMap,Ne=!!_.roughnessMap,je=_.anisotropy>0,z=_.clearcoat>0,yt=_.diffuseRoughness>0,$e=_.dispersion>0,ft=_.retroreflectivity>0,Se=_.iridescence>0,dt=_.sheen>0,Ue=_.transmission>0,Ye=je&&!!_.anisotropyMap,C=z&&!!_.clearcoatMap,w=z&&!!_.clearcoatNormalMap,D=z&&!!_.clearcoatRoughnessMap,Y=yt&&!!_.diffuseRoughnessMap,X=Se&&!!_.iridescenceMap,re=Se&&!!_.iridescenceThicknessMap,ae=dt&&!!_.sheenColorMap,te=dt&&!!_.sheenRoughnessMap,j=!!_.specularMap,ue=!!_.specularColorMap,U=!!_.specularIntensityMap,se=Ue&&!!_.transmissionMap,ie=Ue&&!!_.thicknessMap,Ae=!!_.gradientMap,Me=!!_.alphaMap,O=_.alphaTest>0,J=!!_.alphaHash,le=!!_.extensions;let q=xr;_.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(q=n.toneMapping);const _e=oe?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Be={shaderID:V,shaderType:_.type,shaderName:_.name,vertexShader:Ce,fragmentShader:ee,defines:_.defines,customVertexShaderID:fe,customFragmentShaderID:Te,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:H,batching:tt,batchingColor:tt&&I._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&I.instanceColor!==null,instancingMorph:Oe&&I.morphTexture!==null,outputColorSpace:pe===null?n.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Xe,matcap:Je,envMap:Ke,envMapMode:Ke&&G.mapping,envMapPMREM:oe,envMapMaxLod:oe?_e.length-1:null,envMapSize:oe?_e[0].width:null,aoMap:ge,lightMap:ve,bumpMap:me,normalMap:Ee,displacementMap:qe,emissiveMap:ke,normalMapObjectSpace:Ee&&_.normalMapType===_w,normalMapTangentSpace:Ee&&_.normalMapType===Ho,packedNormalMap:Ee&&_.normalMapType===Ho&&gR(_.normalMap.format),metalnessMap:ce,roughnessMap:Ne,anisotropy:je,anisotropyMap:Ye,clearcoat:z,clearcoatMap:C,clearcoatNormalMap:w,clearcoatRoughnessMap:D,diffuseRoughness:yt,diffuseRoughnessMap:Y,dispersion:$e,retroreflection:ft,iridescence:Se,iridescenceMap:X,iridescenceThicknessMap:re,sheen:dt,sheenColorMap:ae,sheenRoughnessMap:te,specularMap:j,specularColorMap:ue,specularIntensityMap:U,transmission:Ue,transmissionMap:se,thicknessMap:ie,gradientMap:Ae,opaque:_.transparent===!1&&_.blending===Wa&&_.alphaToCoverage===!1,alphaMap:Me,alphaTest:O,alphaHash:J,combine:_.combine,mapUv:Xe&&p(_.map.channel),aoMapUv:ge&&p(_.aoMap.channel),lightMapUv:ve&&p(_.lightMap.channel),bumpMapUv:me&&p(_.bumpMap.channel),normalMapUv:Ee&&p(_.normalMap.channel),displacementMapUv:qe&&p(_.displacementMap.channel),emissiveMapUv:ke&&p(_.emissiveMap.channel),metalnessMapUv:ce&&p(_.metalnessMap.channel),roughnessMapUv:Ne&&p(_.roughnessMap.channel),anisotropyMapUv:Ye&&p(_.anisotropyMap.channel),clearcoatMapUv:C&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:D&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Y&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:X&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:re&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:te&&p(_.sheenRoughnessMap.channel),specularMapUv:j&&p(_.specularMap.channel),specularColorMapUv:ue&&p(_.specularColorMap.channel),specularIntensityMapUv:U&&p(_.specularIntensityMap.channel),transmissionMapUv:se&&p(_.transmissionMap.channel),thicknessMapUv:ie&&p(_.thicknessMap.channel),alphaMapUv:Me&&p(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Ee||je),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!L.attributes.uv&&(Xe||Me),fog:!!F,useFog:_.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&Ee===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:we,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:de,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:N.filter(ye=>ye.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:q,decodeVideoTexture:Xe&&_.map.isVideoTexture===!0&&ht.getTransfer(_.map.colorSpace)===Mt,decodeVideoTextureEmissive:ke&&_.emissiveMap.isVideoTexture===!0&&ht.getTransfer(_.emissiveMap.colorSpace)===Mt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===en,flipSided:_.side===Rn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:le&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&_.extensions.multiDraw===!0||tt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Be.vertexUv1s=l.has(1),Be.vertexUv2s=l.has(2),Be.vertexUv3s=l.has(3),l.clear(),Be}function M(_){const S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(const P in _.defines)S.push(P),S.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(v(S,_),d(S,_),S.push(n.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function v(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function d(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function g(_){const S=f[_.type];let P;if(S){const b=$i[S];P=El.clone(b.uniforms)}else P=_.uniforms;return P}function x(_,S){let P=u.get(S);return P!==void 0?++P.usedTimes:(P=new fR(n,S,_,r),c.push(P),u.set(S,P)),P}function y(_){if(--_.usedTimes===0){const S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function T(_){a.remove(_)}function E(){a.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:g,acquireProgram:x,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:E}}function _R(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function xR(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Tv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Av(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function a(f,p,m,M,v,d){let g=n[e];return g===void 0?(g={id:f.id,object:f,geometry:p,material:m,materialVariant:o(f),groupOrder:M,renderOrder:f.renderOrder,z:v,group:d},n[e]=g):(g.id=f.id,g.object=f,g.geometry=p,g.material=m,g.materialVariant=o(f),g.groupOrder=M,g.renderOrder=f.renderOrder,g.z=v,g.group=d),e++,g}function l(f,p,m,M,v,d,g){g.reversedDepth===!0&&(v=-v);const x=a(f,p,m,M,v,d);m.transmission>0?i.push(x):m.transparent===!0?r.push(x):t.push(x)}function c(f,p,m,M,v,d){const g=a(f,p,m,M,v,d);m.transmission>0?i.unshift(g):m.transparent===!0?r.unshift(g):t.unshift(g)}function u(f,p){t.length>1&&t.sort(f||xR),i.length>1&&i.sort(p||Tv),r.length>1&&r.sort(p||Tv)}function h(){for(let f=e,p=n.length;f<p;f++){const m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:h,sort:u}}function yR(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new Av,n.set(i,[o])):r>=s.length?(o=new Av,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function MR(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new R,color:new De};break;case"SpotLight":t={position:new R,direction:new R,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new R,halfWidth:new R,halfHeight:new R};break}return n[e.id]=t,t}}}function SR(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let wR=0;function ER(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function TR(n){const e=new MR,t=SR(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new R);const r=new R,s=new mt,o=new mt;function a(c){let u=0,h=0,f=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let p=0,m=0,M=0,v=0,d=0,g=0,x=0,y=0,T=0,E=0,_=0,S=0,P=0,b=0;c.sort(ER);for(let N=0,F=c.length;N<F;N++){const L=c[N],k=L.color,W=L.intensity,G=L.distance;let V=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ds?V=L.shadow.map.texture:V=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=k.r*W,h+=k.g*W,f+=k.b*W;else if(L.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(L.sh.coefficients[H],W);b++}else if(L.isSunLight){const H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const $=L.shadow,Q=t.get(L);Q.shadowIntensity=$.intensity,Q.shadowBias=$.bias,Q.shadowNormalBias=$.normalBias,Q.shadowRadius=$.radius,Q.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[m]=Q,i.sunShadowMap[m]=V;const de=$.getViewportCount();for(let Ce=0;Ce<de;Ce++)i.sunShadowMatrix[M+Ce]=$.getMatrix(Ce),i.sunShadowCascade[M+Ce]=$._cascadeData[Ce];M+=de,m++}i.sun[p]=H,p++}else if(L.isDirectionalLight){const H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const $=L.shadow,Q=t.get(L);Q.shadowIntensity=$.intensity,Q.shadowBias=$.bias,Q.shadowNormalBias=$.normalBias,Q.shadowRadius=$.radius,Q.shadowMapSize=$.mapSize,i.directionalShadow[v]=Q,i.directionalShadowMap[v]=V,i.directionalShadowMatrix[v]=L.shadow.matrix,T++}i.directional[v]=H,v++}else if(L.isSpotLight){const H=e.get(L);H.position.setFromMatrixPosition(L.matrixWorld),H.color.copy(k).multiplyScalar(W),H.distance=G,H.coneCos=Math.cos(L.angle),H.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),H.decay=L.decay,i.spot[g]=H;const $=L.shadow;if(L.map&&(i.spotLightMap[S]=L.map,S++,$.updateMatrices(L),L.castShadow&&P++),i.spotLightMatrix[g]=$.matrix,L.castShadow){const Q=t.get(L);Q.shadowIntensity=$.intensity,Q.shadowBias=$.bias,Q.shadowNormalBias=$.normalBias,Q.shadowRadius=$.radius,Q.shadowMapSize=$.mapSize,i.spotShadow[g]=Q,i.spotShadowMap[g]=V,_++}g++}else if(L.isRectAreaLight){const H=e.get(L);H.color.copy(k).multiplyScalar(W),H.halfWidth.set(L.width*.5,0,0),H.halfHeight.set(0,L.height*.5,0),i.rectArea[x]=H,x++}else if(L.isPointLight){const H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),H.distance=L.distance,H.decay=L.decay,L.castShadow){const $=L.shadow,Q=t.get(L);Q.shadowIntensity=$.intensity,Q.shadowBias=$.bias,Q.shadowNormalBias=$.normalBias,Q.shadowRadius=$.radius,Q.shadowMapSize=$.mapSize,Q.shadowCameraNear=$.camera.near,Q.shadowCameraFar=$.camera.far,i.pointShadow[d]=Q,i.pointShadowMap[d]=V,i.pointShadowMatrix[d]=L.shadow.matrix,E++}i.point[d]=H,d++}else if(L.isHemisphereLight){const H=e.get(L);H.skyColor.copy(L.color).multiplyScalar(W),H.groundColor.copy(L.groundColor).multiplyScalar(W),i.hemi[y]=H,y++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Le.LTC_FLOAT_1,i.rectAreaLTC2=Le.LTC_FLOAT_2):(i.rectAreaLTC1=Le.LTC_HALF_1,i.rectAreaLTC2=Le.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const I=i.hash;(I.sunLength!==p||I.directionalLength!==v||I.pointLength!==d||I.spotLength!==g||I.rectAreaLength!==x||I.hemiLength!==y||I.numSunShadows!==m||I.numDirectionalShadows!==T||I.numPointShadows!==E||I.numSpotShadows!==_||I.numSpotMaps!==S||I.numLightProbes!==b)&&(i.sun.length=p,i.directional.length=v,i.spot.length=g,i.rectArea.length=x,i.point.length=d,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=b,I.sunLength=p,I.directionalLength=v,I.pointLength=d,I.spotLength=g,I.rectAreaLength=x,I.hemiLength=y,I.numSunShadows=m,I.numDirectionalShadows=T,I.numPointShadows=E,I.numSpotShadows=_,I.numSpotMaps=S,I.numLightProbes=b,i.version=wR++)}function l(c,u){let h=0,f=0,p=0,m=0,M=0,v=0;const d=u.matrixWorldInverse;for(let g=0,x=c.length;g<x;g++){const y=c[g];if(y.isSunLight){const T=i.sun[h];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(d),h++}else if(y.isDirectionalLight){const T=i.directional[f];T.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(d),f++}else if(y.isSpotLight){const T=i.spot[m];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(d),T.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(d),m++}else if(y.isRectAreaLight){const T=i.rectArea[M];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(d),o.identity(),s.copy(y.matrixWorld),s.premultiply(d),o.extractRotation(s),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),M++}else if(y.isPointLight){const T=i.point[p];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(d),p++}else if(y.isHemisphereLight){const T=i.hemi[v];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(d),v++}}}return{setup:a,setupView:l,state:i}}function bv(n){const e=new TR(n),t=[],i=[],r=[];function s(h){u.camera=h,t.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):t.push(h)}function a(h){i.push(h)}function l(){e.setup(t),r.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function AR(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new bv(n),e.set(r,[a])):s>=o.length?(a=new bv(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const bR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,RR=`uniform sampler2D shadow_pass;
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
}`,CR=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],PR=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],Rv=new mt,va=new R,Mf=new R;function LR(n,e,t){let i=new xl;const r=new he,s=new he,o=new Nt,a=new WE,l=new XE,c={},u=t.maxTextureSize,h={[Ns]:Rn,[Rn]:Ns,[en]:en},f=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:bR,fragmentShader:RR}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const m=new wt;m.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Ie(m,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qc;let d=this.type;this.render=function(E,_,S){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||E.length===0)return;this.type===dy&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qc);const P=n.getRenderTarget(),b=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Ts),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const F=d!==this.type;F&&_.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(k=>k.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,k=E.length;L<k;L++){const W=E[L],G=W.shadow;if(G===void 0){et("WebGLShadowMap:",W,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);const V=G.getFrameExtents();r.multiply(V),s.copy(G.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/V.x),r.x=s.x*V.x,G.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/V.y),r.y=s.y*V.y,G.mapSize.y=s.y));const H=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=H,G.map===null||F===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Ca){if(W.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new zn(r.x,r.y,{format:Ds,type:kn,minFilter:An,magFilter:An,generateMipmaps:!1}),G.map.texture.name=W.name+".shadowMap",G.map.depthTexture=new Go(r.x,r.y,Di),G.map.depthTexture.name=W.name+".shadowMapDepth",G.map.depthTexture.format=ns,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=pn,G.map.depthTexture.magFilter=pn}else W.isPointLight?(G.map=new qm(r.x),G.map.depthTexture=new Ny(r.x,ji)):(G.map=new zn(r.x,r.y),G.map.depthTexture=new Go(r.x,r.y,ji)),G.map.depthTexture.name=W.name+".shadowMap",G.map.depthTexture.format=ns,this.type===Qc?(G.map.depthTexture.compareFunction=H?Ey:wy,G.map.depthTexture.minFilter=An,G.map.depthTexture.magFilter=An):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=pn,G.map.depthTexture.magFilter=pn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==r.x||G.map.height!==r.y)&&G.map.setSize(r.x,r.y);const $=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();W.isPointLight!==!0&&G.updateMatrices(W,S);const Q=G.camera.layers.mask&4294967294?G.camera.layers:S.layers;for(let de=0;de<$;de++){const Ce=G.getCamera(de);if(W.isPointLight){const ee=G.camera,fe=G.matrix,Te=W.distance||ee.far;Te!==ee.far&&(ee.far=Te,ee.updateProjectionMatrix()),va.setFromMatrixPosition(W.matrixWorld),ee.position.copy(va),Mf.copy(ee.position),Mf.add(CR[de]),ee.up.copy(PR[de]),ee.lookAt(Mf),ee.updateMatrixWorld(),fe.makeTranslation(-va.x,-va.y,-va.z),Rv.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Rv,ee.coordinateSystem,ee.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,de),n.clear();else{de===0&&(n.setRenderTarget(G.map),n.clear());const ee=G.getViewport(de);o.set(s.x*ee.x,s.y*ee.y,s.x*ee.z,s.y*ee.w),N.viewport(o)}i=G.getFrustum(de),y(_,S,Ce,W,Q,this.type)}G.isPointLightShadow!==!0&&this.type===Ca&&g(G,S),G.needsUpdate=!1}d=this.type,v.needsUpdate=!1,n.setRenderTarget(P,b,I)};function g(E,_){const S=e.update(M);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new zn(r.x,r.y,{format:Ds,type:kn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(_,null,S,f,M,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(_,null,S,p,M,null)}function x(E,_,S,P){let b=null;const I=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)b=I;else if(b=S.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const N=b.uuid,F=_.uuid;let L=c[N];L===void 0&&(L={},c[N]=L);let k=L[F];k===void 0&&(k=b.clone(),L[F]=k,_.addEventListener("dispose",T)),b=k}if(b.visible=_.visible,b.wireframe=_.wireframe,P===Ca?b.side=_.shadowSide!==null?_.shadowSide:_.side:b.side=_.shadowSide!==null?_.shadowSide:h[_.side],b.alphaMap=_.alphaMap,b.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,b.map=_.map,b.clipShadows=_.clipShadows,b.clippingPlanes=_.clippingPlanes,b.clipIntersection=_.clipIntersection,b.displacementMap=_.displacementMap,b.displacementScale=_.displacementScale,b.displacementBias=_.displacementBias,b.wireframeLinewidth=_.wireframeLinewidth,b.linewidth=_.linewidth,S.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const N=n.properties.get(b);N.light=S}return b}function y(E,_,S,P,b,I){if(E.visible===!1)return;if(E.layers.test(b)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&I===Ca)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);const L=e.update(E),k=E.material;if(Array.isArray(k)){const W=L.groups;for(let G=0,V=W.length;G<V;G++){const H=W[G],$=k[H.materialIndex];if($&&$.visible){const Q=x(E,$,P,I);E.onBeforeShadow(n,E,_,S,L,Q,H),n.renderBufferDirect(S,null,L,Q,E,H),E.onAfterShadow(n,E,_,S,L,Q,H)}}}else if(k.visible){const W=x(E,k,P,I);E.onBeforeShadow(n,E,_,S,L,W,null),n.renderBufferDirect(S,null,L,W,E,null),E.onAfterShadow(n,E,_,S,L,W,null)}}const F=E.children;for(let L=0,k=F.length;L<k;L++)y(F[L],_,S,P,b,I)}function T(E){E.target.removeEventListener("dispose",T);for(const S in c){const P=c[S],b=E.target.uuid;b in P&&(P[b].dispose(),delete P[b])}}}function IR(n,e){function t(){let U=!1;const se=new Nt;let ie=null;const Ae=new Nt(0,0,0,0);return{setMask:function(Me){ie!==Me&&!U&&(n.colorMask(Me,Me,Me,Me),ie=Me)},setLocked:function(Me){U=Me},setClear:function(Me,O,J,le,q){q===!0&&(Me*=le,O*=le,J*=le),se.set(Me,O,J,le),Ae.equals(se)===!1&&(n.clearColor(Me,O,J,le),Ae.copy(se))},reset:function(){U=!1,ie=null,Ae.set(-1,0,0,0)}}}function i(){let U=!1,se=!1,ie=null,Ae=null,Me=null;return{setReversed:function(O){if(se!==O){const J=e.get("EXT_clip_control");O?J.clipControlEXT(J.LOWER_LEFT_EXT,J.ZERO_TO_ONE_EXT):J.clipControlEXT(J.LOWER_LEFT_EXT,J.NEGATIVE_ONE_TO_ONE_EXT),se=O;const le=Me;Me=null,this.setClear(le)}},getReversed:function(){return se},setTest:function(O){O?we(n.DEPTH_TEST):Oe(n.DEPTH_TEST)},setMask:function(O){ie!==O&&!U&&(n.depthMask(O),ie=O)},setFunc:function(O){if(se&&(O=Cw[O]),Ae!==O){switch(O){case Rd:n.depthFunc(n.NEVER);break;case Cd:n.depthFunc(n.ALWAYS);break;case Pd:n.depthFunc(n.LESS);break;case dl:n.depthFunc(n.LEQUAL);break;case Ld:n.depthFunc(n.EQUAL);break;case Id:n.depthFunc(n.GEQUAL);break;case Nd:n.depthFunc(n.GREATER);break;case Dd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ae=O}},setLocked:function(O){U=O},setClear:function(O){Me!==O&&(Me=O,se&&(O=1-O),n.clearDepth(O))},reset:function(){U=!1,ie=null,Ae=null,Me=null,se=!1}}}function r(){let U=!1,se=null,ie=null,Ae=null,Me=null,O=null,J=null,le=null,q=null;return{setTest:function(_e){U||(_e?we(n.STENCIL_TEST):Oe(n.STENCIL_TEST))},setMask:function(_e){se!==_e&&!U&&(n.stencilMask(_e),se=_e)},setFunc:function(_e,Be,ye){(ie!==_e||Ae!==Be||Me!==ye)&&(n.stencilFunc(_e,Be,ye),ie=_e,Ae=Be,Me=ye)},setOp:function(_e,Be,ye){(O!==_e||J!==Be||le!==ye)&&(n.stencilOp(_e,Be,ye),O=_e,J=Be,le=ye)},setLocked:function(_e){U=_e},setClear:function(_e){q!==_e&&(n.clearStencil(_e),q=_e)},reset:function(){U=!1,se=null,ie=null,Ae=null,Me=null,O=null,J=null,le=null,q=null}}}const s=new t,o=new i,a=new r;let l={};const c=new WeakMap;let u={},h={},f={},p=new WeakMap,m=[],M=null,v=!1,d=null,g=null,x=null,y=null,T=null,E=null,_=null,S=new De(0,0,0),P=0,b=!1,I=null,N=null,F=null,L=null,k=null;const W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,V=0;const H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(H)[1]),G=V>=1):H.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),G=V>=2);let $=null,Q={};const de=n.getParameter(n.SCISSOR_BOX),Ce=n.getParameter(n.VIEWPORT),ee=new Nt().fromArray(de),fe=new Nt().fromArray(Ce);function Te(U,se,ie,Ae){const Me=new Uint8Array(4),O=n.createTexture();n.bindTexture(U,O),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let J=0;J<ie;J++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(se,0,n.RGBA,1,1,Ae,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D(se+J,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return O}const pe={};pe[n.TEXTURE_2D]=Te(n.TEXTURE_2D,n.TEXTURE_2D,1),pe[n.TEXTURE_CUBE_MAP]=Te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[n.TEXTURE_2D_ARRAY]=Te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),pe[n.TEXTURE_3D]=Te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),we(n.DEPTH_TEST),o.setFunc(dl),me(!1),Ee(xg),we(n.CULL_FACE),ge(Ts);function we(U){u[U]!==!0&&(n.enable(U),u[U]=!0)}function Oe(U){u[U]!==!1&&(n.disable(U),u[U]=!1)}function tt(U,se){return f[U]!==se?(n.bindFramebuffer(U,se),f[U]=se,U===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=se),U===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=se),!0):!1}function Xe(U,se){let ie=m,Ae=!1;if(U){ie=p.get(se),ie===void 0&&(ie=[],p.set(se,ie));const Me=U.textures;if(ie.length!==Me.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let O=0,J=Me.length;O<J;O++)ie[O]=n.COLOR_ATTACHMENT0+O;ie.length=Me.length,Ae=!0}}else ie[0]!==n.BACK&&(ie[0]=n.BACK,Ae=!0);Ae&&n.drawBuffers(ie)}function Je(U){return M!==U?(n.useProgram(U),M=U,!0):!1}const Ke={[so]:n.FUNC_ADD,[J1]:n.FUNC_SUBTRACT,[Q1]:n.FUNC_REVERSE_SUBTRACT};Ke[j1]=n.MIN,Ke[ew]=n.MAX;const oe={[tw]:n.ZERO,[nw]:n.ONE,[iw]:n.SRC_COLOR,[py]:n.SRC_ALPHA,[cw]:n.SRC_ALPHA_SATURATE,[aw]:n.DST_COLOR,[sw]:n.DST_ALPHA,[rw]:n.ONE_MINUS_SRC_COLOR,[my]:n.ONE_MINUS_SRC_ALPHA,[lw]:n.ONE_MINUS_DST_COLOR,[ow]:n.ONE_MINUS_DST_ALPHA,[uw]:n.CONSTANT_COLOR,[hw]:n.ONE_MINUS_CONSTANT_COLOR,[fw]:n.CONSTANT_ALPHA,[dw]:n.ONE_MINUS_CONSTANT_ALPHA};function ge(U,se,ie,Ae,Me,O,J,le,q,_e){if(U===Ts){v===!0&&(Oe(n.BLEND),v=!1);return}if(v===!1&&(we(n.BLEND),v=!0),U!==Z1){if(U!==d||_e!==b){if((g!==so||T!==so)&&(n.blendEquation(n.FUNC_ADD),g=so,T=so),_e)switch(U){case Wa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Iu:n.blendFunc(n.ONE,n.ONE);break;case yg:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Mg:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:_t("WebGLState: Invalid blending: ",U);break}else switch(U){case Wa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Iu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case yg:_t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mg:_t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_t("WebGLState: Invalid blending: ",U);break}x=null,y=null,E=null,_=null,S.set(0,0,0),P=0,d=U,b=_e}return}Me=Me||se,O=O||ie,J=J||Ae,(se!==g||Me!==T)&&(n.blendEquationSeparate(Ke[se],Ke[Me]),g=se,T=Me),(ie!==x||Ae!==y||O!==E||J!==_)&&(n.blendFuncSeparate(oe[ie],oe[Ae],oe[O],oe[J]),x=ie,y=Ae,E=O,_=J),(le.equals(S)===!1||q!==P)&&(n.blendColor(le.r,le.g,le.b,q),S.copy(le),P=q),d=U,b=!1}function ve(U,se){U.side===en?Oe(n.CULL_FACE):we(n.CULL_FACE);let ie=U.side===Rn;se&&(ie=!ie),me(ie),U.blending===Wa&&U.transparent===!1?ge(Ts):ge(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);const Ae=U.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ke(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?we(n.SAMPLE_ALPHA_TO_COVERAGE):Oe(n.SAMPLE_ALPHA_TO_COVERAGE)}function me(U){I!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),I=U)}function Ee(U){U!==$1?(we(n.CULL_FACE),U!==N&&(U===xg?n.cullFace(n.BACK):U===K1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Oe(n.CULL_FACE),N=U}function qe(U){U!==F&&(G&&n.lineWidth(U),F=U)}function ke(U,se,ie){U?(we(n.POLYGON_OFFSET_FILL),(L!==se||k!==ie)&&(L=se,k=ie,o.getReversed()&&(se=-se,ie=-ie),n.polygonOffset(se,ie))):Oe(n.POLYGON_OFFSET_FILL)}function ce(U){U?we(n.SCISSOR_TEST):Oe(n.SCISSOR_TEST)}function Ne(U){U===void 0&&(U=n.TEXTURE0+W-1),$!==U&&(n.activeTexture(U),$=U)}function je(U,se,ie){ie===void 0&&($===null?ie=n.TEXTURE0+W-1:ie=$);let Ae=Q[ie];Ae===void 0&&(Ae={type:void 0,texture:void 0},Q[ie]=Ae),(Ae.type!==U||Ae.texture!==se)&&($!==ie&&(n.activeTexture(ie),$=ie),n.bindTexture(U,se||pe[U]),Ae.type=U,Ae.texture=se)}function z(){const U=Q[$];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function yt(){try{n.compressedTexImage2D(...arguments)}catch(U){_t("WebGLState:",U)}}function $e(){try{n.compressedTexImage3D(...arguments)}catch(U){_t("WebGLState:",U)}}function ft(){try{n.texSubImage2D(...arguments)}catch(U){_t("WebGLState:",U)}}function Se(){try{n.texSubImage3D(...arguments)}catch(U){_t("WebGLState:",U)}}function dt(){try{n.compressedTexSubImage2D(...arguments)}catch(U){_t("WebGLState:",U)}}function Ue(){try{n.compressedTexSubImage3D(...arguments)}catch(U){_t("WebGLState:",U)}}function Ye(){try{n.texStorage2D(...arguments)}catch(U){_t("WebGLState:",U)}}function C(){try{n.texStorage3D(...arguments)}catch(U){_t("WebGLState:",U)}}function w(){try{n.texImage2D(...arguments)}catch(U){_t("WebGLState:",U)}}function D(){try{n.texImage3D(...arguments)}catch(U){_t("WebGLState:",U)}}function Y(U){return h[U]!==void 0?h[U]:n.getParameter(U)}function X(U,se){h[U]!==se&&(n.pixelStorei(U,se),h[U]=se)}function re(U){ee.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),ee.copy(U))}function ae(U){fe.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),fe.copy(U))}function te(U,se){let ie=c.get(se);ie===void 0&&(ie=new WeakMap,c.set(se,ie));let Ae=ie.get(U);Ae===void 0&&(Ae=n.getUniformBlockIndex(se,U.name),n.uniformBlockBinding(se,Ae,Ae),ie.set(U,Ae))}function j(U,se,ie){const Me=c.get(se).get(U);l[Me]!==ie&&(n.bindBufferBase(n.UNIFORM_BUFFER,Me,ie),l[Me]=ie)}function ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},$=null,Q={},f={},l={},p=new WeakMap,m=[],M=null,v=!1,d=null,g=null,x=null,y=null,T=null,E=null,_=null,S=new De(0,0,0),P=0,b=!1,I=null,N=null,F=null,L=null,k=null,ee.set(0,0,n.canvas.width,n.canvas.height),fe.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:we,disable:Oe,bindFramebuffer:tt,drawBuffers:Xe,useProgram:Je,setBlending:ge,setMaterial:ve,setFlipSided:me,setCullFace:Ee,setLineWidth:qe,setPolygonOffset:ke,setScissorTest:ce,activeTexture:Ne,bindTexture:je,unbindTexture:z,compressedTexImage2D:yt,compressedTexImage3D:$e,texImage2D:w,texImage3D:D,pixelStorei:X,getParameter:Y,updateUBOMapping:te,uniformBlockBinding:j,texStorage2D:Ye,texStorage3D:C,texSubImage2D:ft,texSubImage3D:Se,compressedTexSubImage2D:dt,compressedTexSubImage3D:Ue,scissor:re,viewport:ae,reset:ue}}function NR(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,u=new WeakMap,h=new Set;let f;const p=new WeakMap,m=new Set,M=new FinalizationRegistry(C=>m.delete(C));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(C,w){return v?new OffscreenCanvas(C,w):Ou("canvas")}function g(C,w,D){let Y=1;const X=Ye(C);if((X.width>D||X.height>D)&&(Y=D/Math.max(X.width,X.height)),Y<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const re=Math.floor(Y*X.width),ae=Math.floor(Y*X.height);f===void 0&&(f=d(re,ae));const te=w?d(re,ae):f;return te.width=re,te.height=ae,te.getContext("2d").drawImage(C,0,0,re,ae),et("WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+re+"x"+ae+")."),te}else return"data"in C&&et("WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),C;return C}function x(C){return C.generateMipmaps}function y(C){n.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(C,w,D,Y,X,re=!1){if(C!==null){if(n[C]!==void 0)return n[C];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ae;Y&&(ae=e.get("EXT_texture_norm16"),ae||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=w;if(w===n.RED&&(D===n.FLOAT&&(te=n.R32F),D===n.HALF_FLOAT&&(te=n.R16F),D===n.UNSIGNED_BYTE&&(te=n.R8),D===n.UNSIGNED_SHORT&&ae&&(te=ae.R16_EXT),D===n.SHORT&&ae&&(te=ae.R16_SNORM_EXT)),w===n.RED_INTEGER&&(D===n.UNSIGNED_BYTE&&(te=n.R8UI),D===n.UNSIGNED_SHORT&&(te=n.R16UI),D===n.UNSIGNED_INT&&(te=n.R32UI),D===n.BYTE&&(te=n.R8I),D===n.SHORT&&(te=n.R16I),D===n.INT&&(te=n.R32I)),w===n.RG&&(D===n.FLOAT&&(te=n.RG32F),D===n.HALF_FLOAT&&(te=n.RG16F),D===n.UNSIGNED_BYTE&&(te=n.RG8),D===n.UNSIGNED_SHORT&&ae&&(te=ae.RG16_EXT),D===n.SHORT&&ae&&(te=ae.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(D===n.UNSIGNED_BYTE&&(te=n.RG8UI),D===n.UNSIGNED_SHORT&&(te=n.RG16UI),D===n.UNSIGNED_INT&&(te=n.RG32UI),D===n.BYTE&&(te=n.RG8I),D===n.SHORT&&(te=n.RG16I),D===n.INT&&(te=n.RG32I)),w===n.RGB_INTEGER&&(D===n.UNSIGNED_BYTE&&(te=n.RGB8UI),D===n.UNSIGNED_SHORT&&(te=n.RGB16UI),D===n.UNSIGNED_INT&&(te=n.RGB32UI),D===n.BYTE&&(te=n.RGB8I),D===n.SHORT&&(te=n.RGB16I),D===n.INT&&(te=n.RGB32I)),w===n.RGBA_INTEGER&&(D===n.UNSIGNED_BYTE&&(te=n.RGBA8UI),D===n.UNSIGNED_SHORT&&(te=n.RGBA16UI),D===n.UNSIGNED_INT&&(te=n.RGBA32UI),D===n.BYTE&&(te=n.RGBA8I),D===n.SHORT&&(te=n.RGBA16I),D===n.INT&&(te=n.RGBA32I)),w===n.RGB&&(D===n.UNSIGNED_SHORT&&ae&&(te=ae.RGB16_EXT),D===n.SHORT&&ae&&(te=ae.RGB16_SNORM_EXT),D===n.UNSIGNED_INT_5_9_9_9_REV&&(te=n.RGB9_E5),D===n.UNSIGNED_INT_10F_11F_11F_REV&&(te=n.R11F_G11F_B10F)),w===n.RGBA){const j=re?Fu:ht.getTransfer(X);D===n.FLOAT&&(te=n.RGBA32F),D===n.HALF_FLOAT&&(te=n.RGBA16F),D===n.UNSIGNED_BYTE&&(te=j===Mt?n.SRGB8_ALPHA8:n.RGBA8),D===n.UNSIGNED_SHORT&&ae&&(te=ae.RGBA16_EXT),D===n.SHORT&&ae&&(te=ae.RGBA16_SNORM_EXT),D===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),D===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function _(C,w){let D;return C?w===null||w===ji||w===Bo?D=n.DEPTH24_STENCIL8:w===Di?D=n.DEPTH32F_STENCIL8:w===gl&&(D=n.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ji||w===Bo?D=n.DEPTH_COMPONENT24:w===Di?D=n.DEPTH_COMPONENT32F:w===gl&&(D=n.DEPTH_COMPONENT16),D}function S(C,w){return x(C)===!0||C.isFramebufferTexture&&C.minFilter!==pn&&C.minFilter!==An?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function P(C){const w=new WeakRef(C);i.get(C).__ref=w,m.add(w),M.register(C,w,w)}function b(C){const w=i.get(C).__ref;w!==void 0&&(m.delete(w),M.unregister(w))}function I(C){F(C.target)}function N(C){L(C.target)}function F(C){C.removeEventListener("dispose",I),b(C),W(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&h.delete(C)}function L(C){C.removeEventListener("dispose",N),b(C),V(C)}function k(){for(const C of m){const w=C.deref();w!==void 0&&(w.isRenderTarget===!0?L(w):F(w))}m.clear(),h.clear()}function W(C){const w=i.get(C);if(w.__webglInit===void 0)return;const D=C.source,Y=p.get(D);if(Y){const X=Y[w.__cacheKey];X.usedTimes--,X.usedTimes===0&&G(C),Object.keys(Y).length===0&&p.delete(D)}i.remove(C)}function G(C){const w=i.get(C);n.deleteTexture(w.__webglTexture);const D=C.source,Y=p.get(D);delete Y[w.__cacheKey],o.memory.textures--}function V(C){const w=i.get(C);w.__depthDisposeCallback&&w.__depthDisposeCallback();const D=C.depthTexture;if(D&&D.renderTarget===C&&F(D),C.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(w.__webglFramebuffer[X]))for(let re=0;re<w.__webglFramebuffer[X].length;re++)n.deleteFramebuffer(w.__webglFramebuffer[X][re]);else n.deleteFramebuffer(w.__webglFramebuffer[X]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[X])}else{if(Array.isArray(w.__webglFramebuffer))for(let X=0;X<w.__webglFramebuffer.length;X++)n.deleteFramebuffer(w.__webglFramebuffer[X]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let X=0;X<w.__webglColorRenderbuffer.length;X++)w.__webglColorRenderbuffer[X]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[X]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const Y=C.textures;for(let X=0,re=Y.length;X<re;X++){const ae=i.get(Y[X]);ae.__webglTexture&&(n.deleteTexture(ae.__webglTexture),o.memory.textures--),i.remove(Y[X])}i.remove(C)}let H=0;function $(){H=0}function Q(){return H}function de(C){H=C}function Ce(){const C=H;return C>=r.maxTextures&&et("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+r.maxTextures),H+=1,C}function ee(C){const w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.mipmapsAutoUpdate),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function fe(C,w){const D=i.get(C);if(C.isVideoTexture&&dt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&D.__version!==C.version){const Y=C.image;if(Y===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(D,C,w);return}}else C.isExternalTexture&&(D.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,D.__webglTexture,n.TEXTURE0+w)}function Te(C,w){const D=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&D.__version!==C.version){ve(D,C,w);return}else C.isExternalTexture&&(D.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,D.__webglTexture,n.TEXTURE0+w)}function pe(C,w){const D=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&D.__version!==C.version){ve(D,C,w);return}t.bindTexture(n.TEXTURE_3D,D.__webglTexture,n.TEXTURE0+w)}function we(C,w){const D=i.get(C);if(C.version>0&&D.__version!==C.version){me(D,C,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+w)}const Oe={[ml]:n.REPEAT,[vr]:n.CLAMP_TO_EDGE,[Ud]:n.MIRRORED_REPEAT},tt={[pn]:n.NEAREST,[gw]:n.NEAREST_MIPMAP_NEAREST,[jl]:n.NEAREST_MIPMAP_LINEAR,[An]:n.LINEAR,[Wh]:n.LINEAR_MIPMAP_NEAREST,[Vr]:n.LINEAR_MIPMAP_LINEAR},Xe={[yw]:n.NEVER,[Ty]:n.ALWAYS,[Mw]:n.LESS,[wy]:n.LEQUAL,[Sw]:n.EQUAL,[Ey]:n.GEQUAL,[ww]:n.GREATER,[Ew]:n.NOTEQUAL};function Je(C,w){if(w.type===Di&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===An||w.magFilter===Wh||w.magFilter===jl||w.magFilter===Vr||w.minFilter===An||w.minFilter===Wh||w.minFilter===jl||w.minFilter===Vr)&&et("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,Oe[w.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Oe[w.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Oe[w.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,tt[w.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,tt[w.minFilter]),w.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Xe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===pn||w.minFilter!==jl&&w.minFilter!==Vr||w.type===Di&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const D=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Ke(C,w){let D=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",I),P(w));const Y=w.source;let X=p.get(Y);X===void 0&&(X={},p.set(Y,X));const re=ee(w);if(re!==C.__cacheKey){X[re]===void 0&&(X[re]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,D=!0),X[re].usedTimes++;const ae=X[C.__cacheKey];ae!==void 0&&(X[C.__cacheKey].usedTimes--,ae.usedTimes===0&&G(w)),C.__cacheKey=re,C.__webglTexture=X[re].texture}return D}function oe(C,w,D){return Math.floor(Math.floor(C/D)/w)}function ge(C,w,D,Y){const re=C.updateRanges;if(re.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,D,Y,w.data);else{re.sort((U,se)=>U.start-se.start);let ae=0;for(let U=1;U<re.length;U++){const se=re[ae],ie=re[U],Ae=se.start+se.count,Me=oe(ie.start,w.width,4),O=oe(se.start,w.width,4);ie.start<=Ae+1&&Me===O&&oe(ie.start+ie.count-1,w.width,4)===Me?se.count=Math.max(se.count,ie.start+ie.count-se.start):(++ae,re[ae]=ie)}re.length=ae+1;const te=t.getParameter(n.UNPACK_ROW_LENGTH),j=t.getParameter(n.UNPACK_SKIP_PIXELS),ue=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let U=0,se=re.length;U<se;U++){const ie=re[U],Ae=Math.floor(ie.start/4),Me=Math.ceil(ie.count/4),O=Ae%w.width,J=Math.floor(Ae/w.width),le=Me,q=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,O),t.pixelStorei(n.UNPACK_SKIP_ROWS,J),t.texSubImage2D(n.TEXTURE_2D,0,O,J,le,q,D,Y,w.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,te),t.pixelStorei(n.UNPACK_SKIP_PIXELS,j),t.pixelStorei(n.UNPACK_SKIP_ROWS,ue)}}function ve(C,w,D){let Y=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Y=n.TEXTURE_3D);const X=Ke(C,w),re=w.source;t.bindTexture(Y,C.__webglTexture,n.TEXTURE0+D);const ae=i.get(re);if(re.version!==ae.__version||X===!0){if(t.activeTexture(n.TEXTURE0+D),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const q=ht.getPrimaries(ht.workingColorSpace),_e=w.colorSpace===Br?null:ht.getPrimaries(w.colorSpace),Be=w.colorSpace===Br||q===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let j=g(w.image,!1,r.maxTextureSize);j=Ue(w,j);const ue=s.convert(w.format,w.colorSpace),U=s.convert(w.type);let se=E(w.internalFormat,ue,U,w.normalized,w.colorSpace,w.isVideoTexture);Je(Y,w);let ie;const Ae=w.mipmaps,Me=w.isVideoTexture!==!0,O=ae.__version===void 0||X===!0,J=re.dataReady,le=S(w,j);if(w.isDepthTexture)se=_(w.format===Wr,w.type),O&&(Me?t.texStorage2D(n.TEXTURE_2D,1,se,j.width,j.height):t.texImage2D(n.TEXTURE_2D,0,se,j.width,j.height,0,ue,U,null));else if(w.isDataTexture)if(Ae.length>0){Me&&O&&t.texStorage2D(n.TEXTURE_2D,le,se,Ae[0].width,Ae[0].height);for(let q=0,_e=Ae.length;q<_e;q++)ie=Ae[q],Me?J&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,ie.width,ie.height,ue,U,ie.data):t.texImage2D(n.TEXTURE_2D,q,se,ie.width,ie.height,0,ue,U,ie.data);w.generateMipmaps=!1}else Me?(O&&t.texStorage2D(n.TEXTURE_2D,le,se,j.width,j.height),J&&ge(w,j,ue,U)):t.texImage2D(n.TEXTURE_2D,0,se,j.width,j.height,0,ue,U,j.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Me&&O&&t.texStorage3D(n.TEXTURE_2D_ARRAY,le,se,Ae[0].width,Ae[0].height,j.depth);for(let q=0,_e=Ae.length;q<_e;q++)if(ie=Ae[q],w.format!==Ui)if(ue!==null)if(Me){if(J)if(w.layerUpdates.size>0){const Be=av(ie.width,ie.height,w.format,w.type);for(const ye of w.layerUpdates){const rt=ie.data.subarray(ye*Be/ie.data.BYTES_PER_ELEMENT,(ye+1)*Be/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,ye,ie.width,ie.height,1,ue,rt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,ie.width,ie.height,j.depth,ue,ie.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,q,se,ie.width,ie.height,j.depth,0,ie.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?J&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,ie.width,ie.height,j.depth,ue,U,ie.data):t.texImage3D(n.TEXTURE_2D_ARRAY,q,se,ie.width,ie.height,j.depth,0,ue,U,ie.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Me&&O&&t.texStorage2D(n.TEXTURE_2D,le,se,Ae[0].width,Ae[0].height);for(let q=0,_e=Ae.length;q<_e;q++)ie=Ae[q],w.format!==Ui?ue!==null?Me?J&&t.compressedTexSubImage2D(n.TEXTURE_2D,q,0,0,ie.width,ie.height,ue,ie.data):t.compressedTexImage2D(n.TEXTURE_2D,q,se,ie.width,ie.height,0,ie.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?J&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,ie.width,ie.height,ue,U,ie.data):t.texImage2D(n.TEXTURE_2D,q,se,ie.width,ie.height,0,ue,U,ie.data)}else if(w.isDataArrayTexture)if(Me){if(O&&t.texStorage3D(n.TEXTURE_2D_ARRAY,le,se,j.width,j.height,j.depth),J)if(w.layerUpdates.size>0){const q=av(j.width,j.height,w.format,w.type);for(const _e of w.layerUpdates){const Be=j.data.subarray(_e*q/j.data.BYTES_PER_ELEMENT,(_e+1)*q/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,_e,j.width,j.height,1,ue,U,Be)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ue,U,j.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,se,j.width,j.height,j.depth,0,ue,U,j.data);else if(w.isData3DTexture)Me?(O&&t.texStorage3D(n.TEXTURE_3D,le,se,j.width,j.height,j.depth),J&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ue,U,j.data)):t.texImage3D(n.TEXTURE_3D,0,se,j.width,j.height,j.depth,0,ue,U,j.data);else if(w.isFramebufferTexture){if(O)if(Me)t.texStorage2D(n.TEXTURE_2D,le,se,j.width,j.height);else{let q=j.width,_e=j.height;for(let Be=0;Be<le;Be++)t.texImage2D(n.TEXTURE_2D,Be,se,q,_e,0,ue,U,null),q>>=1,_e>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in n){const q=n.canvas;if(q.hasAttribute("layoutsubtree")||q.setAttribute("layoutsubtree","true"),j.parentNode!==q){q.appendChild(j),h.add(w),q.onpaint=_e=>{const Be=_e.changedElements;for(const ye of h)Be.includes(ye.image)&&(ye.needsUpdate=!0)},q.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,j);else{const Be=n.RGBA,ye=n.RGBA,rt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Be,ye,rt,j)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ae.length>0){if(Me&&O){const q=Ye(Ae[0]);t.texStorage2D(n.TEXTURE_2D,le,se,q.width,q.height)}for(let q=0,_e=Ae.length;q<_e;q++)ie=Ae[q],Me?J&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,ue,U,ie):t.texImage2D(n.TEXTURE_2D,q,se,ue,U,ie);w.generateMipmaps=!1}else if(Me){if(O){const q=Ye(j);t.texStorage2D(n.TEXTURE_2D,le,se,q.width,q.height)}J&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,U,j)}else t.texImage2D(n.TEXTURE_2D,0,se,ue,U,j);x(w)&&w.mipmapsAutoUpdate===!0&&y(Y),ae.__version=re.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function me(C,w,D){if(w.image.length!==6)return;const Y=Ke(C,w),X=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+D);const re=i.get(X);if(X.version!==re.__version||Y===!0){t.activeTexture(n.TEXTURE0+D);const ae=ht.getPrimaries(ht.workingColorSpace),te=w.colorSpace===Br?null:ht.getPrimaries(w.colorSpace),j=w.colorSpace===Br||ae===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);const ue=w.isCompressedTexture||w.image[0].isCompressedTexture,U=w.image[0]&&w.image[0].isDataTexture,se=[];for(let ye=0;ye<6;ye++)!ue&&!U?se[ye]=g(w.image[ye],!0,r.maxCubemapSize):se[ye]=U?w.image[ye].image:w.image[ye],se[ye]=Ue(w,se[ye]);const ie=se[0],Ae=s.convert(w.format,w.colorSpace),Me=s.convert(w.type);let O=E(w.internalFormat,Ae,Me,w.normalized,w.colorSpace);const J=w.isVideoTexture!==!0,le=re.__version===void 0||Y===!0,q=X.dataReady;let _e=S(w,ie);Je(n.TEXTURE_CUBE_MAP,w);let Be;if(w.isDepthTexture){if(O=_(w.format===Wr,w.type),le)if(J)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,O,ie.width,ie.height);else for(let ye=0;ye<6;ye++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,O,ie.width,ie.height,0,Ae,Me,null)}else if(ue){J&&le&&t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,O,ie.width,ie.height);for(let ye=0;ye<6;ye++){Be=se[ye].mipmaps;for(let rt=0;rt<Be.length;rt++){const At=Be[rt];w.format!==Ui?Ae!==null?J?q&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt,0,0,At.width,At.height,Ae,At.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt,O,At.width,At.height,0,At.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt,0,0,At.width,At.height,Ae,Me,At.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt,O,At.width,At.height,0,Ae,Me,At.data)}}}else{if(Be=w.mipmaps,J&&le){Be.length>0&&_e++;const ye=Ye(se[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,O,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(U){J?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,se[ye].width,se[ye].height,Ae,Me,se[ye].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,O,se[ye].width,se[ye].height,0,Ae,Me,se[ye].data);for(let rt=0;rt<Be.length;rt++){const Lt=Be[rt].image[ye].image;J?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt+1,0,0,Lt.width,Lt.height,Ae,Me,Lt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt+1,O,Lt.width,Lt.height,0,Ae,Me,Lt.data)}}else{J?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,Ae,Me,se[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,O,Ae,Me,se[ye]);for(let rt=0;rt<Be.length;rt++){const At=Be[rt];J?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt+1,0,0,Ae,Me,At.image[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt+1,O,Ae,Me,At.image[ye])}}}x(w)&&w.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),re.__version=X.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Ee(C,w,D,Y,X,re){const ae=s.convert(D.format,D.colorSpace),te=s.convert(D.type),j=E(D.internalFormat,ae,te,D.normalized,D.colorSpace),ue=i.get(w),U=i.get(D);if(U.__renderTarget=w,!ue.__hasExternalTextures){const se=Math.max(1,w.width>>re),ie=Math.max(1,w.height>>re);X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?t.texImage3D(X,re,j,se,ie,w.depth,0,ae,te,null):t.texImage2D(X,re,j,se,ie,0,ae,te,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),Se(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,X,U.__webglTexture,0,ft(w)):(X===n.TEXTURE_2D||X>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,X,U.__webglTexture,re),t.bindFramebuffer(n.FRAMEBUFFER,null)}function qe(C,w,D){if(n.bindRenderbuffer(n.RENDERBUFFER,C),w.depthBuffer){const Y=w.depthTexture,X=Y&&Y.isDepthTexture?Y.type:null,re=_(w.stencilBuffer,X),ae=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Se(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft(w),re,w.width,w.height):D?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft(w),re,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,re,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,C)}else{const Y=w.textures;for(let X=0;X<Y.length;X++){const re=Y[X],ae=s.convert(re.format,re.colorSpace),te=s.convert(re.type),j=E(re.internalFormat,ae,te,re.normalized,re.colorSpace);Se(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft(w),j,w.width,w.height):D?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft(w),j,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,j,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ke(C,w,D){const Y=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const X=i.get(w.depthTexture);X.__renderTarget=w;const re=Y?w.depthTexture.image[0]:w.depthTexture.image;(!X.__webglTexture||re.width!==w.width||re.height!==w.height)&&(re.width=w.width,re.height=w.height,w.depthTexture.needsUpdate=!0),Y?we(w.depthTexture,0):fe(w.depthTexture,0);const ae=X.__webglTexture,te=ft(w),j=Y?n.TEXTURE_CUBE_MAP_POSITIVE_X+D:n.TEXTURE_2D,ue=w.depthTexture.format===Wr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===ns)Se(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,j,ae,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,ue,j,ae,0);else if(w.depthTexture.format===Wr)Se(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,j,ae,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,ue,j,ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ce(C){const w=i.get(C),D=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){const Y=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Y){const X=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Y.removeEventListener("dispose",X)};Y.addEventListener("dispose",X),w.__depthDisposeCallback=X}w.__boundDepthTexture=Y}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(D)for(let Y=0;Y<6;Y++)ke(w.__webglFramebuffer[Y],C,Y);else C.texture.mipmaps.length>0?ke(w.__webglFramebuffer[0],C,0):ke(w.__webglFramebuffer,C,0);else if(D){w.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[Y]),w.__webglDepthbuffer[Y]===void 0)w.__webglDepthbuffer[Y]=n.createRenderbuffer(),qe(w.__webglDepthbuffer[Y],C,!1);else{const X=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=w.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,re),n.framebufferRenderbuffer(n.FRAMEBUFFER,X,n.RENDERBUFFER,re)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),qe(w.__webglDepthbuffer,C,!1);else{const X=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,re),n.framebufferRenderbuffer(n.FRAMEBUFFER,X,n.RENDERBUFFER,re)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ne(C,w,D){const Y=i.get(C);w!==void 0&&Ee(Y.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),D!==void 0&&ce(C)}function je(C){const w=C.texture,D=i.get(C),Y=i.get(w);C.addEventListener("dispose",N),P(C);const X=C.textures,re=C.isWebGLCubeRenderTarget===!0,ae=X.length>1;if(ae||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=w.version,o.memory.textures++),re){D.__webglFramebuffer=[];for(let te=0;te<6;te++)if(w.mipmaps.length>0){D.__webglFramebuffer[te]=[];for(let j=0;j<w.mipmaps.length;j++)D.__webglFramebuffer[te][j]=n.createFramebuffer()}else D.__webglFramebuffer[te]=n.createFramebuffer()}else{if(w.mipmaps.length>0){D.__webglFramebuffer=[];for(let te=0;te<w.mipmaps.length;te++)D.__webglFramebuffer[te]=n.createFramebuffer()}else D.__webglFramebuffer=n.createFramebuffer();if(ae)for(let te=0,j=X.length;te<j;te++){const ue=i.get(X[te]);ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&Se(C)===!1){D.__webglMultisampledFramebuffer=n.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let te=0;te<X.length;te++){const j=X[te];D.__webglColorRenderbuffer[te]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,D.__webglColorRenderbuffer[te]);const ue=s.convert(j.format,j.colorSpace),U=s.convert(j.type),se=E(j.internalFormat,ue,U,j.normalized,j.colorSpace,C.isXRRenderTarget===!0),ie=ft(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,se,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,D.__webglColorRenderbuffer[te])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(D.__webglDepthRenderbuffer=n.createRenderbuffer(),qe(D.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(re){t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),Je(n.TEXTURE_CUBE_MAP,w);for(let te=0;te<6;te++)if(w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)Ee(D.__webglFramebuffer[te][j],C,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,j);else Ee(D.__webglFramebuffer[te],C,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);x(w)?y(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(ae){for(let te=0,j=X.length;te<j;te++){const ue=X[te],U=i.get(ue);let se=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(se=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,U.__webglTexture),Je(se,ue),Ee(D.__webglFramebuffer,C,ue,n.COLOR_ATTACHMENT0+te,se,0),x(ue)&&y(se)}t.unbindTexture()}else{let te=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(te=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,Y.__webglTexture),Je(te,w),w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)Ee(D.__webglFramebuffer[j],C,w,n.COLOR_ATTACHMENT0,te,j);else Ee(D.__webglFramebuffer,C,w,n.COLOR_ATTACHMENT0,te,0);x(w)?y(te):w.mipmaps.length>0&&n.texParameteri(te,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&ce(C)}function z(C){const w=C.textures;for(let D=0,Y=w.length;D<Y;D++){const X=w[D];if(x(X)&&X.mipmapsAutoUpdate===!0){const re=T(C),ae=i.get(X).__webglTexture;t.bindTexture(re,ae),y(re),t.unbindTexture()}}}const yt=[];function $e(C){if(C.samples>0){if(Se(C)===!1){const w=C.textures,D=C.width,Y=C.height;let X=n.COLOR_BUFFER_BIT;const re=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=i.get(C),te=w.length>1;if(te)for(let ue=0;ue<w.length;ue++)t.bindFramebuffer(n.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ae.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let ue=0;ue<w.length;ue++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(X|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(X|=n.STENCIL_BUFFER_BIT)),te){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ae.__webglColorRenderbuffer[ue]);const U=i.get(w[ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,U,0)}n.blitFramebuffer(0,0,D,Y,0,0,D,Y,X,n.NEAREST),l===!0&&(yt.length=0,yt.push(n.COLOR_ATTACHMENT0+ue),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&yt.push(re),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,yt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),te)for(let ue=0;ue<w.length;ue++){t.bindFramebuffer(n.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,ae.__webglColorRenderbuffer[ue]);const U=i.get(w[ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,U,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const w=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function ft(C){return Math.min(r.maxSamples,C.samples)}function Se(C){const w=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function dt(C){const w=o.render.frame;u.get(C)!==w&&(u.set(C,w),C.update())}function Ue(C,w){const D=C.colorSpace,Y=C.format,X=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||D!==Uu&&D!==Br&&(ht.getTransfer(D)===Mt?(Y!==Ui||X!==Vn)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_t("WebGLTextures: Unsupported texture color space:",D)),w}function Ye(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Ce,this.resetTextureUnits=$,this.getTextureUnits=Q,this.setTextureUnits=de,this.setTexture2D=fe,this.setTexture2DArray=Te,this.setTexture3D=pe,this.setTextureCube=we,this.rebindTextures=Ne,this.setupRenderTarget=je,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=Se,this.dispose=k}function DR(n,e){function t(i,r=Br){let s;const o=ht.getTransfer(r);if(i===Vn)return n.UNSIGNED_BYTE;if(i===Em)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Tm)return n.UNSIGNED_SHORT_5_5_5_1;if(i===xy)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===yy)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===vy)return n.BYTE;if(i===_y)return n.SHORT;if(i===gl)return n.UNSIGNED_SHORT;if(i===wm)return n.INT;if(i===ji)return n.UNSIGNED_INT;if(i===Di)return n.FLOAT;if(i===kn)return n.HALF_FLOAT;if(i===My)return n.ALPHA;if(i===Sy)return n.RGB;if(i===Ui)return n.RGBA;if(i===ns)return n.DEPTH_COMPONENT;if(i===Wr)return n.DEPTH_STENCIL;if(i===Am)return n.RED;if(i===bm)return n.RED_INTEGER;if(i===Ds)return n.RG;if(i===Rm)return n.RG_INTEGER;if(i===Cm)return n.RGBA_INTEGER;if(i===jc||i===eu||i===tu||i===nu)if(o===Mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===jc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===eu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===tu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===nu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===jc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===eu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===tu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===nu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fd||i===Od||i===kd||i===zd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Fd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Od)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===kd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===zd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Bd||i===Hd||i===Gd||i===Vd||i===Wd||i===Nu||i===Xd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Bd||i===Hd)return o===Mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Gd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Vd)return s.COMPRESSED_R11_EAC;if(i===Wd)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Nu)return s.COMPRESSED_RG11_EAC;if(i===Xd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===qd||i===Yd||i===$d||i===Kd||i===Zd||i===Jd||i===Qd||i===jd||i===ep||i===tp||i===np||i===ip||i===rp||i===sp)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===qd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$d)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Kd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Zd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Jd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Qd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===jd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ep)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===tp)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===np)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ip)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===rp)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===sp)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===op||i===ap||i===lp)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===op)return o===Mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ap)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===lp)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===cp||i===up||i===Du||i===hp)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===cp)return s.COMPRESSED_RED_RGTC1_EXT;if(i===up)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Du)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===hp)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Bo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const UR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,FR=`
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

}`;class OR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Dy(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new bn({vertexShader:UR,fragmentShader:FR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ie(new Qo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class kR extends Hs{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,m=null;const M=typeof XRWebGLBinding<"u",v=new OR,d={},g=t.getContextAttributes();let x=null,y=null;const T=[],E=[],_=new he;let S=null,P=null;const b=new gi;b.viewport=new Nt;const I=new gi;I.viewport=new Nt;const N=[b,I],F=new $E;let L=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let fe=T[ee];return fe===void 0&&(fe=new jh,T[ee]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(ee){let fe=T[ee];return fe===void 0&&(fe=new jh,T[ee]=fe),fe.getGripSpace()},this.getHand=function(ee){let fe=T[ee];return fe===void 0&&(fe=new jh,T[ee]=fe),fe.getHandSpace()};function W(ee){const fe=E.indexOf(ee.inputSource);if(fe===-1)return;const Te=T[fe];Te!==void 0&&(Te.update(ee.inputSource,ee.frame,c||o),Te.dispatchEvent({type:ee.type,data:ee.inputSource}))}function G(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",V);for(let ee=0;ee<T.length;ee++){const fe=E[ee];fe!==null&&(E[ee]=null,T[ee].disconnect(fe))}L=null,k=null,v.reset();for(const ee in d)delete d[ee];if(e.setRenderTarget(x),p=null,f=null,h=null,r=null,y=null,Ce.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),P!==null){const ee=P.camera;ee.fov=P.fov,ee.zoom=P.zoom,ee.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){s=ee,i.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,i.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&M&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(ee){if(r=ee,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",G),r.addEventListener("inputsourceschange",V),g.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,pe=null,we=null;g.depth&&(we=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=g.stencil?Wr:ns,pe=g.stencil?Bo:ji);const Oe={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(Oe),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new zn(f.textureWidth,f.textureHeight,{format:Ui,type:Vn,depthTexture:new Go(f.textureWidth,f.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Te={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,Te),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new zn(p.framebufferWidth,p.framebufferHeight,{format:Ui,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Ce.setContext(r),Ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function V(ee){for(let fe=0;fe<ee.removed.length;fe++){const Te=ee.removed[fe],pe=E.indexOf(Te);pe>=0&&(E[pe]=null,T[pe].disconnect(Te))}for(let fe=0;fe<ee.added.length;fe++){const Te=ee.added[fe];let pe=E.indexOf(Te);if(pe===-1){for(let Oe=0;Oe<T.length;Oe++)if(Oe>=E.length){E.push(Te),pe=Oe;break}else if(E[Oe]===null){E[Oe]=Te,pe=Oe;break}if(pe===-1)break}const we=T[pe];we&&we.connect(Te)}}function H(ee,fe){fe===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(fe.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(r===null)return;let fe=ee.near,Te=ee.far;v.texture!==null&&(v.depthNear>0&&(fe=v.depthNear),v.depthFar>0&&(Te=v.depthFar)),F.near=I.near=b.near=fe,F.far=I.far=b.far=Te,(L!==F.near||k!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),L=F.near,k=F.far),F.layers.mask=ee.layers.mask|6,b.layers.mask=F.layers.mask&-5,I.layers.mask=F.layers.mask&-3;const pe=ee.parent,we=F.cameras;H(F,pe);for(let Oe=0;Oe<we.length;Oe++)H(we[Oe],pe);F.projectionMatrix.copy(b.projectionMatrix),F.projectionMatrixInverse.copy(b.projectionMatrixInverse),P===null&&ee.isPerspectiveCamera&&(P={camera:ee,fov:ee.fov,zoom:ee.zoom}),$(ee,F,pe)};function $(ee,fe,Te){Te===null?ee.matrix.copy(fe.matrixWorld):(ee.matrix.copy(Te.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(fe.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(fe.projectionMatrix),ee.projectionMatrixInverse.copy(fe.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=fp*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(ee){l=ee,f!==null&&(f.fixedFoveation=ee),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ee)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(F)},this.getCameraTexture=function(ee){return d[ee]};let Q=null;function de(ee,fe){if(u=fe.getViewerPose(c||o),m=fe,u!==null){const Te=u.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let pe=!1;Te.length!==F.cameras.length&&(F.cameras.length=0,pe=!0);for(let Xe=0;Xe<Te.length;Xe++){const Je=Te[Xe];let Ke=null;if(p!==null)Ke=p.getViewport(Je);else{const ge=h.getViewSubImage(f,Je);Ke=ge.viewport,Xe===0&&(e.setRenderTargetTextures(y,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(y))}let oe=N[Xe];oe===void 0&&(oe=new gi,oe.layers.enable(Xe),oe.viewport=new Nt,N[Xe]=oe),oe.matrix.fromArray(Je.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(Je.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),Xe===0&&(F.matrix.copy(oe.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),pe===!0&&F.cameras.push(oe)}const we=r.enabledFeatures;if(we&&we.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){h=i.getBinding();const Xe=h.getDepthInformation(Te[0]);Xe&&Xe.isValid&&Xe.texture&&v.init(Xe,r.renderState)}if(we&&we.includes("camera-access")&&M){e.state.unbindTexture(),h=i.getBinding();for(let Xe=0;Xe<Te.length;Xe++){const Je=Te[Xe].camera;if(Je){let Ke=d[Je];Ke||(Ke=new Dy,d[Je]=Ke);const oe=h.getCameraImage(Je);Ke.sourceTexture=oe}}}}for(let Te=0;Te<T.length;Te++){const pe=E[Te],we=T[Te];pe!==null&&we!==void 0&&we.update(pe,fe,c||o)}Q&&Q(ee,fe),fe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:fe}),m=null}const Ce=new Ky;Ce.setAnimationLoop(de),this.setAnimationLoop=function(ee){Q=ee},this.dispose=function(){}}}const zR=new mt,sM=new nt;sM.set(-1,0,0,0,1,0,0,0,1);function BR(n,e){function t(v,d){v.matrixAutoUpdate===!0&&v.updateMatrix(),d.value.copy(v.matrix)}function i(v,d){d.color.getRGB(v.fogColor.value,Xy(n)),d.isFog?(v.fogNear.value=d.near,v.fogFar.value=d.far):d.isFogExp2&&(v.fogDensity.value=d.density)}function r(v,d,g,x,y){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(v,d):d.isMeshLambertMaterial?(s(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(v,d),h(v,d)):d.isMeshPhongMaterial?(s(v,d),u(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(v,d),f(v,d),d.isMeshPhysicalMaterial&&p(v,d,y)):d.isMeshMatcapMaterial?(s(v,d),m(v,d)):d.isMeshDepthMaterial?s(v,d):d.isMeshDistanceMaterial?(s(v,d),M(v,d)):d.isMeshNormalMaterial?s(v,d):d.isLineBasicMaterial?(o(v,d),d.isLineDashedMaterial&&a(v,d)):d.isPointsMaterial?l(v,d,g,x):d.isSpriteMaterial?c(v,d):d.isShadowMaterial?(v.color.value.copy(d.color),v.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(v,d){v.opacity.value=d.opacity,d.color&&v.diffuse.value.copy(d.color),d.emissive&&v.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(v.map.value=d.map,t(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.bumpMap&&(v.bumpMap.value=d.bumpMap,t(d.bumpMap,v.bumpMapTransform),v.bumpScale.value=d.bumpScale,d.side===Rn&&(v.bumpScale.value*=-1)),d.normalMap&&(v.normalMap.value=d.normalMap,t(d.normalMap,v.normalMapTransform),v.normalScale.value.copy(d.normalScale),d.side===Rn&&v.normalScale.value.negate()),d.displacementMap&&(v.displacementMap.value=d.displacementMap,t(d.displacementMap,v.displacementMapTransform),v.displacementScale.value=d.displacementScale,v.displacementBias.value=d.displacementBias),d.emissiveMap&&(v.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,v.emissiveMapTransform)),d.specularMap&&(v.specularMap.value=d.specularMap,t(d.specularMap,v.specularMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest);const g=e.get(d),x=g.envMap,y=g.envMapRotation;x&&(v.envMap.value=x,v.envMapRotation.value.setFromMatrix4(zR.makeRotationFromEuler(y)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(sM),v.reflectivity.value=d.reflectivity,v.ior.value=d.ior,v.refractionRatio.value=d.refractionRatio),d.lightMap&&(v.lightMap.value=d.lightMap,v.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,v.lightMapTransform)),d.aoMap&&(v.aoMap.value=d.aoMap,v.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,v.aoMapTransform))}function o(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,d.map&&(v.map.value=d.map,t(d.map,v.mapTransform))}function a(v,d){v.dashSize.value=d.dashSize,v.totalSize.value=d.dashSize+d.gapSize,v.scale.value=d.scale}function l(v,d,g,x){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.size.value=d.size*g,v.scale.value=x*.5,d.map&&(v.map.value=d.map,t(d.map,v.uvTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function c(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.rotation.value=d.rotation,d.map&&(v.map.value=d.map,t(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function u(v,d){v.specular.value.copy(d.specular),v.shininess.value=Math.max(d.shininess,1e-4)}function h(v,d){d.gradientMap&&(v.gradientMap.value=d.gradientMap)}function f(v,d){v.metalness.value=d.metalness,d.metalnessMap&&(v.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,v.metalnessMapTransform)),v.roughness.value=d.roughness,d.roughnessMap&&(v.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,v.roughnessMapTransform)),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)}function p(v,d,g){v.ior.value=d.ior,d.diffuseRoughness>0&&(v.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),d.sheen>0&&(v.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),v.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(v.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,v.sheenColorMapTransform)),d.sheenRoughnessMap&&(v.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,v.sheenRoughnessMapTransform))),d.clearcoat>0&&(v.clearcoat.value=d.clearcoat,v.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(v.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,v.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(v.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Rn&&v.clearcoatNormalScale.value.negate())),d.dispersion>0&&(v.dispersion.value=d.dispersion),d.retroreflectivity>0&&(v.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(v.iridescence.value=d.iridescence,v.iridescenceIOR.value=d.iridescenceIOR,v.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(v.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,v.iridescenceMapTransform)),d.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),d.transmission>0&&(v.transmission.value=d.transmission,v.transmissionSamplerMap.value=g.texture,v.transmissionSamplerSize.value.set(g.width,g.height),d.transmissionMap&&(v.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,v.transmissionMapTransform)),v.thickness.value=d.thickness,d.thicknessMap&&(v.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=d.attenuationDistance,v.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(v.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(v.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=d.specularIntensity,v.specularColor.value.copy(d.specularColor),d.specularColorMap&&(v.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,v.specularColorMapTransform)),d.specularIntensityMap&&(v.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,d){d.matcap&&(v.matcap.value=d.matcap)}function M(v,d){const g=e.get(d).light;v.referencePosition.value.setFromMatrixPosition(g.matrixWorld),v.nearDistance.value=g.shadow.camera.near,v.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function HR(n,e,t,i){let r={},s={};function o(g,x){const y=x.program;i.uniformBlockBinding(g,y,r[g.id])}function a(g,x){let y=r[g.id];y===void 0&&(m(g),y=l(g),r[g.id]=y,g.addEventListener("dispose",v));const T=x.program;i.updateUBOMapping(g,T);const E=e.render.frame;s[g.id]!==E&&(c(g),s[g.id]=E)}function l(g){const x=n.createBuffer(),y=g.__size,T=g.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,y,T),n.bindBuffer(n.UNIFORM_BUFFER,null),x}function c(g){const x=r[g.id],y=g.uniforms,T=g.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let E=0,_=y.length;E<_;E++){const S=y[E];if(Array.isArray(S))for(let P=0,b=S.length;P<b;P++)u(S[P],E,P,T);else u(S,E,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(g,x,y,T){if(f(g,x,y,T)===!0){const E=g.__offset,_=g.value;if(Array.isArray(_)){let S=0;for(let P=0;P<_.length;P++){const b=_[P],I=M(b,!0);h(b,g.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,g.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,g.__data)}}function h(g,x,y){typeof g=="number"||typeof g=="boolean"?x[y]=g:g.isMatrix3?(x[y]=g.elements[0],x[y+1]=g.elements[1],x[y+2]=g.elements[2],x[y+3]=0,x[y+4]=g.elements[3],x[y+5]=g.elements[4],x[y+6]=g.elements[5],x[y+7]=0,x[y+8]=g.elements[6],x[y+9]=g.elements[7],x[y+10]=g.elements[8],x[y+11]=0):ArrayBuffer.isView(g)?x.set(g.subarray(0,x.length-y),y):g.toArray(x,y)}function f(g,x,y,T){const E=g.value,_=x+"_"+y;if(Array.isArray(E)){T[_]===void 0&&(T[_]=[]);const S=T[_];let P=!1;for(let b=0;b<E.length;b++)p(E[b],S,b)===!0&&(P=!0);return P}return p(E,T,_)}function p(g,x,y){if(x[y]===void 0)return typeof g=="number"||typeof g=="boolean"?x[y]=g:ArrayBuffer.isView(g)?x[y]=g.slice():x[y]=g.clone(),!0;{const T=x[y];if(typeof g=="number"||typeof g=="boolean"){if(T!==g)return x[y]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(T.equals(g)===!1)return T.copy(g),!0}}return!1}function m(g){const x=g.uniforms;let y=0;const T=16;for(let _=0,S=x.length;_<S;_++){const P=Array.isArray(x[_])?x[_]:[x[_]];for(let b=0,I=P.length;b<I;b++){const N=P[b],F=Array.isArray(N.value)?N.value:[N.value],L=Array.isArray(x[_])||Array.isArray(N.value);let k=y;for(let G=0,V=F.length;G<V;G++){const H=F[G],$=M(H,L),Q=y%T,de=Q%$.boundary,Ce=Q+de;y+=de,Ce!==0&&T-Ce<$.storage&&(y+=T-Ce),G===0&&(k=y),y+=$.storage}const W=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new W((y-k)/Float32Array.BYTES_PER_ELEMENT),N.__offset=k}}const E=y%T;return E>0&&(y+=T-E),g.__size=y,g.__cache={},this}function M(g,x){const y={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(y.boundary=4,y.storage=4):g.isVector2?(y.boundary=8,y.storage=8):g.isVector3||g.isColor?(y.boundary=16,y.storage=12):g.isVector4?(y.boundary=16,y.storage=16):g.isMatrix3?(y.boundary=16,y.storage=48):g.isMatrix4?(y.boundary=16,y.storage=64):g.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(y.boundary=16,y.storage=g.byteLength):et("WebGLRenderer: Unsupported uniform value type.",g),x===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function v(g){const x=g.target;x.removeEventListener("dispose",v),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function d(){for(const g in r)n.deleteBuffer(r[g]);r={},s={}}return{bind:o,update:a,dispose:d}}const GR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Xi=null;function VR(){return Xi===null&&(Xi=new Dm(GR,16,16,Ds,kn),Xi.name="DFG_LUT",Xi.minFilter=An,Xi.magFilter=An,Xi.wrapS=vr,Xi.wrapT=vr,Xi.generateMipmaps=!1,Xi.needsUpdate=!0),Xi}class WR{constructor(e={}){const{canvas:t=bw(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Vn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const M=p,v=new Set([Cm,Rm,bm]),d=new Set([Vn,ji,gl,Bo,Em,Tm]),g=new Uint32Array(4),x=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let T=null,E=null;const _=[],S=[];let P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let I=!1,N=null,F=null,L=null,k=null;this._outputColorSpace=ei;let W=0,G=0,V=null,H=-1,$=null;const Q=new Nt,de=new Nt;let Ce=null;const ee=new De(0);let fe=0,Te=t.width,pe=t.height,we=1,Oe=null,tt=null;const Xe=new Nt(0,0,Te,pe),Je=new Nt(0,0,Te,pe);let Ke=!1;const oe=new xl,ge=new Um;let ve=!1,me=!1;const Ee=new mt,qe=new R,ke=new Nt,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ne=!1;function je(){return V===null?we:1}let z=i;function yt(A,B){return t.getContext(A,B)}let $e,ft,Se,dt,Ue,Ye,C,w,D,Y,X,re,ae,te,j,ue,U,se,ie,Ae,Me,O,J;try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${gm}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",ye,!1),z===null){const B="webgl2";if(z=yt(B,A),z===null)throw yt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}le()}catch(A){throw t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),_t("WebGLRenderer: "+A.message),A}function le(){$e=new Y2(z),$e.init(),Me=new DR(z,$e),ft=new F2(z,$e,e,Me),Se=new IR(z,$e),ft.reversedDepthBuffer&&f&&Se.buffers.depth.setReversed(!0),F=z.createFramebuffer(),L=z.createFramebuffer(),k=z.createFramebuffer(),dt=new Z2(z),Ue=new _R,Ye=new NR(z,$e,Se,Ue,ft,Me,dt),C=new q2(b),w=new QE(z),O=new D2(z,w),D=new $2(z,w,dt,O),Y=new Q2(z,D,w,O,dt),se=new J2(z,ft,Ye),j=new O2(Ue),X=new vR(b,C,$e,ft,O,j),re=new BR(b,Ue),ae=new yR,te=new AR($e),U=new N2(b,C,Se,Y,m,l),ue=new LR(b,Y,ft),J=new HR(z,dt,ft,Se),ie=new U2(z,$e,dt),Ae=new K2(z,$e,dt),dt.programs=X.programs,b.capabilities=ft,b.extensions=$e,b.properties=Ue,b.renderLists=ae,b.shadowMap=ue,b.state=Se,b.info=dt}M!==Vn&&(P=new eb(M,t.width,t.height,a,r,s));const q=new kR(b,z);this.xr=q,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const A=$e.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=$e.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(A){A!==void 0&&(we=A,this.setSize(Te,pe,!1))},this.getSize=function(A){return A.set(Te,pe)},this.setSize=function(A,B,ne=!0){if(q.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=A,pe=B,t.width=Math.floor(A*we),t.height=Math.floor(B*we),ne===!0&&(t.style.width=A+"px",t.style.height=B+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(Te*we,pe*we).floor()},this.setDrawingBufferSize=function(A,B,ne){Te=A,pe=B,we=ne,t.width=Math.floor(A*ne),t.height=Math.floor(B*ne),this.setViewport(0,0,A,B)},this.setEffects=function(A){if(M===Vn){_t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let B=0;B<A.length;B++)if(A[B].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Q)},this.getViewport=function(A){return A.copy(Xe)},this.setViewport=function(A,B,ne,K){A.isVector4?Xe.set(A.x,A.y,A.z,A.w):Xe.set(A,B,ne,K),Se.viewport(Q.copy(Xe).multiplyScalar(je()).round())},this.getScissor=function(A){return A.copy(Je)},this.setScissor=function(A,B,ne,K){A.isVector4?Je.set(A.x,A.y,A.z,A.w):Je.set(A,B,ne,K),Se.scissor(de.copy(Je).multiplyScalar(je()).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(A){Se.setScissorTest(Ke=A)},this.setOpaqueSort=function(A){Oe=A},this.setTransparentSort=function(A){tt=A},this.getClearColor=function(A){return A.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,ne=!0){let K=0;if(A){let Z=!1;if(V!==null){const Re=V.texture.format;Z=v.has(Re)}if(Z){const Re=V.texture.type,He=d.has(Re),be=U.getClearColor(),Fe=U.getClearAlpha(),We=be.r,it=be.g,ct=be.b;He?(g[0]=We,g[1]=it,g[2]=ct,g[3]=Fe,z.clearBufferuiv(z.COLOR,0,g)):(x[0]=We,x[1]=it,x[2]=ct,x[3]=Fe,z.clearBufferiv(z.COLOR,0,x))}else K|=z.COLOR_BUFFER_BIT}B&&(K|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(K|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&z.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),N=A},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),U.dispose(),ae.dispose(),te.dispose(),Ye.dispose(),Ue.dispose(),C.dispose(),Y.dispose(),D.dispose(),O.dispose(),J.dispose(),X.dispose(),q.dispose(),q.removeEventListener("sessionstart",sr),q.removeEventListener("sessionend",Gi),Xt.stop()};function _e(A){A.preventDefault(),Eg("WebGLRenderer: Context Lost."),I=!0}function Be(){Eg("WebGLRenderer: Context Restored."),I=!1;const A=dt.autoReset,B=ue.enabled,ne=ue.autoUpdate,K=ue.needsUpdate,Z=ue.type;le(),dt.autoReset=A,ue.enabled=B,ue.autoUpdate=ne,ue.needsUpdate=K,ue.type=Z}function ye(A){_t("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function rt(A){const B=A.target;B.removeEventListener("dispose",rt),At(B)}function At(A){Lt(A),Ue.remove(A)}function Lt(A){const B=Ue.get(A).programs;B!==void 0&&(B.forEach(function(ne){X.releaseProgram(ne)}),A.isShaderMaterial&&X.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,ne,K,Z,Re){B===null&&(B=ce);const He=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,be=gM(A,B,ne,K,Z);Se.setMaterial(K,He);let Fe=ne.index,We=1;if(K.wireframe===!0){if(Fe=D.getWireframeAttribute(ne),Fe===void 0)return;We=2}const it=ne.drawRange,ct=ne.attributes.position;let Ge=it.start*We,ut=(it.start+it.count)*We;Re!==null&&(Ge=Math.max(Ge,Re.start*We),ut=Math.min(ut,(Re.start+Re.count)*We)),Fe!==null?(Ge=Math.max(Ge,0),ut=Math.min(ut,Fe.count)):ct!=null&&(Ge=Math.max(Ge,0),ut=Math.min(ut,ct.count));const qt=ut-Ge;if(qt<0||qt===1/0)return;O.setup(Z,K,be,ne,Fe);let bt,Tt=ie;if(Fe!==null&&(bt=w.get(Fe),Tt=Ae,Tt.setIndex(bt)),Z.isMesh)K.wireframe===!0?(Se.setLineWidth(K.wireframeLinewidth*je()),Tt.setMode(z.LINES)):Tt.setMode(z.TRIANGLES);else if(Z.isLine){let _n=K.linewidth;_n===void 0&&(_n=1),Se.setLineWidth(_n*je()),Z.isLineSegments?Tt.setMode(z.LINES):Z.isLineLoop?Tt.setMode(z.LINE_LOOP):Tt.setMode(z.LINE_STRIP)}else Z.isPoints?Tt.setMode(z.POINTS):Z.isSprite&&Tt.setMode(z.TRIANGLES);if(Z.isBatchedMesh)if($e.get("WEBGL_multi_draw"))Tt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const _n=Z._multiDrawStarts,Ve=Z._multiDrawCounts,In=Z._multiDrawCount,xt=Fe?w.get(Fe).bytesPerElement:1,cs=Ue.get(K).currentProgram.getUniforms();for(let xn=0;xn<In;xn++)cs.setValue(z,"_gl_DrawID",xn),Tt.render(_n[xn]/xt,Ve[xn])}else if(Z.isInstancedMesh)Tt.renderInstances(Ge,qt,Z.count);else if(ne.isInstancedBufferGeometry){const _n=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Ve=Math.min(ne.instanceCount,_n);Tt.renderInstances(Ge,qt,Ve)}else Tt.render(Ge,qt)};function Wt(A,B,ne,K){N!==null&&A.isNodeMaterial&&N.setObject(K,A),ve===!0&&j.setState(A,ne,!1),A.transparent===!0&&A.side===en&&A.forceSinglePass===!1?(A.side=Rn,A.needsUpdate=!0,ta(A,B,K),A.side=Ns,A.needsUpdate=!0,ta(A,B,K),A.side=en):ta(A,B,K)}this.compile=function(A,B,ne=null){ne===null&&(ne=A),N!==null&&N.renderStart(A,B,ne),E=te.get(ne),E.init(B),S.push(E),ne.traverseVisible(function(Z){Z.isLight&&Z.layers.test(B.layers)&&(E.pushLight(Z),Z.castShadow&&E.pushShadow(Z))}),A!==ne&&A.traverseVisible(function(Z){Z.isLight&&Z.layers.test(B.layers)&&(E.pushLight(Z),Z.castShadow&&E.pushShadow(Z))}),E.setupLights(),N!==null&&N.updateLights(E.state.lightsArray),me=this.localClippingEnabled,ve=j.init(this.clippingPlanes,me),ve===!0&&j.setGlobalState(this.clippingPlanes,B),N!==null&&ue.render(E.state.shadowsArray,ne,B);const K=new Set;return A.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const Re=Z.material;if(Re)if(Array.isArray(Re))for(let He=0;He<Re.length;He++){const be=Re[He];Wt(be,ne,B,Z),K.add(be)}else Wt(Re,ne,B,Z),K.add(Re)}),E=S.pop(),N!==null&&N.renderEnd(),K},this.compileAsync=function(A,B,ne=null){const K=this.compile(A,B,ne);return new Promise(Z=>{function Re(){if(K.forEach(function(He){const Fe=Ue.get(He).currentProgram;(Fe===void 0||Fe.isReady())&&K.delete(He)}),K.size===0){Z(A);return}setTimeout(Re,10)}$e.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let Ln=null;function $n(A){Ln&&Ln(A)}function sr(){Xt.stop()}function Gi(){Xt.start()}const Xt=new Ky;Xt.setAnimationLoop($n),typeof self<"u"&&Xt.setContext(self),this.setAnimationLoop=function(A){Ln=A,q.setAnimationLoop(A),A===null?Xt.stop():Xt.start()},q.addEventListener("sessionstart",sr),q.addEventListener("sessionend",Gi),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){_t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(A,B);const ne=q.enabled===!0&&q.isPresenting===!0,K=P!==null&&(V===null||ne)&&P.begin(b,V);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(q.cameraAutoUpdate===!0&&q.updateCamera(B),B=q.getCamera()),A.isScene===!0&&A.onBeforeRender(b,A,B,V),E=te.get(A,S.length),E.init(B),E.state.textureUnits=Ye.getTextureUnits(),S.push(E),Ee.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?ge.setFromArrayCamera(B):oe.setFromProjectionMatrix(Ee,Fi,B.reversedDepth),me=this.localClippingEnabled,ve=j.init(this.clippingPlanes,me),T=ae.get(A,_.length),T.init(),_.push(T),this.info.render.frame++,q.enabled===!0&&q.isPresenting===!0){const He=b.xr.getDepthSensingMesh();He!==null&&Kn(He,B,-1/0,b.sortObjects)}Kn(A,B,0,b.sortObjects),T.finish(),N!==null&&N.updateLights(E.state.lightsArray),b.sortObjects===!0&&T.sort(Oe,tt),Ne=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Ne&&U.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),ve===!0&&j.beginShadows();const Z=E.state.shadowsArray;if(ue.render(Z,A,B),ve===!0&&j.endShadows(),(K&&P.hasRenderPass())===!1){const He=T.opaque,be=T.transmissive;if(E.setupLights(),B.isArrayCamera){const Fe=B.cameras;if(be.length>0)for(let We=0,it=Fe.length;We<it;We++){const ct=Fe[We];ui(He,be,A,ct)}Ne&&U.render(A);for(let We=0,it=Fe.length;We<it;We++){const ct=Fe[We];Si(T,A,ct,ct.viewport)}}else be.length>0&&ui(He,be,A,B),Ne&&U.render(A),Si(T,A,B)}V!==null&&G===0&&(Ye.updateMultisampleRenderTarget(V),Ye.updateRenderTargetMipmap(V)),K&&P.end(b),A.isScene===!0&&A.onAfterRender(b,A,B),O.resetDefaultState(),H=-1,$=null,S.pop(),S.length>0?(E=S[S.length-1],Ye.setTextureUnits(E.state.textureUnits),ve===!0&&j.setGlobalState(b.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,N!==null&&N.renderEnd()};function Kn(A,B,ne,K){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)ne=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){const He=B.isArrayCamera?ge:oe;if(!A.frustumCulled||A.intersectsFrustum(He)){K&&ke.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ee);const be=Y.update(A),Fe=A.material;Fe.visible&&T.push(A,be,Fe,ne,ke.z,null,B)}}else if(A.isMesh||A.isLine||A.isPoints){const He=B.isArrayCamera?ge:oe;if(!A.frustumCulled||A.intersectsFrustum(He)){const be=Y.update(A),Fe=A.material;if(K&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ke.copy(A.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),ke.copy(be.boundingSphere.center)),ke.applyMatrix4(A.matrixWorld).applyMatrix4(Ee)),Array.isArray(Fe)){const We=be.groups;for(let it=0,ct=We.length;it<ct;it++){const Ge=We[it],ut=Fe[Ge.materialIndex];ut&&ut.visible&&T.push(A,be,ut,ne,ke.z,Ge,B)}}else Fe.visible&&T.push(A,be,Fe,ne,ke.z,null,B)}}}const Re=A.children;for(let He=0,be=Re.length;He<be;He++)Kn(Re[He],B,ne,K)}function Si(A,B,ne,K){const{opaque:Z,transmissive:Re,transparent:He}=A;E.setupLightsView(ne),ve===!0&&j.setGlobalState(b.clippingPlanes,ne),K&&Se.viewport(Q.copy(K)),Z.length>0&&wi(Z,B,ne),Re.length>0&&wi(Re,B,ne),He.length>0&&wi(He,B,ne),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function ui(A,B,ne,K){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[K.id]===void 0){const Ge=$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[K.id]=new zn(1,1,{generateMipmaps:!0,type:Ge?kn:Vn,minFilter:Vr,samples:Math.max(4,ft.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}const Re=E.state.transmissionRenderTarget[K.id],He=K.viewport||Q;Re.setSize(He.z*b.transmissionResolutionScale,He.w*b.transmissionResolutionScale);const be=b.getRenderTarget(),Fe=b.getActiveCubeFace(),We=b.getActiveMipmapLevel();b.setRenderTarget(Re),b.getClearColor(ee),fe=b.getClearAlpha(),fe<1&&b.setClearColor(16777215,.5),b.clear(),Ne&&U.render(ne);const it=b.toneMapping;b.toneMapping=xr;const ct=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),E.setupLightsView(K),ve===!0&&j.setGlobalState(b.clippingPlanes,K),wi(A,ne,K),Ye.updateMultisampleRenderTarget(Re),Ye.updateRenderTargetMipmap(Re),$e.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let ut=0,qt=B.length;ut<qt;ut++){const bt=B[ut],{object:Tt,geometry:_n,material:Ve,group:In}=bt;if(Ve.side===en&&Tt.layers.test(K.layers)){const xt=Ve.side;Ve.side=Rn,Ve.needsUpdate=!0,i0(Tt,ne,K,_n,Ve,In),Ve.side=xt,Ve.needsUpdate=!0,Ge=!0}}Ge===!0&&(Ye.updateMultisampleRenderTarget(Re),Ye.updateRenderTargetMipmap(Re))}b.setRenderTarget(be,Fe,We),b.setClearColor(ee,fe),ct!==void 0&&(K.viewport=ct),b.toneMapping=it}function wi(A,B,ne){const K=B.isScene===!0?B.overrideMaterial:null;for(let Z=0,Re=A.length;Z<Re;Z++){const He=A[Z],{object:be,geometry:Fe,group:We}=He;let it=He.material;it.allowOverride===!0&&K!==null&&(it=K),be.layers.test(ne.layers)&&i0(be,B,ne,Fe,it,We)}}function i0(A,B,ne,K,Z,Re){N!==null&&Z.isNodeMaterial&&N.setObject(A,Z),A.onBeforeRender(b,B,ne,K,Z,Re),A.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Z.onBeforeRender(b,B,ne,K,A,Re),Z.transparent===!0&&Z.side===en&&Z.forceSinglePass===!1?(Z.side=Rn,Z.needsUpdate=!0,b.renderBufferDirect(ne,B,K,Z,A,Re),Z.side=Ns,Z.needsUpdate=!0,b.renderBufferDirect(ne,B,K,Z,A,Re),Z.side=en):b.renderBufferDirect(ne,B,K,Z,A,Re),A.onAfterRender(b,B,ne,K,Z,Re)}function r0(A){let B=0;for(const ne of A)ne.texture!==null&&B++;return B}function ta(A,B,ne){B.isScene!==!0&&(B=ce);const K=Ue.get(A),Z=E.state.lights,Re=E.state.shadowsArray,He=Z.state.version,be=X.getParameters(A,Z.state,Re,B,ne,E.state.lightProbeGridArray),Fe=X.getProgramCacheKey(be);let We=K.programs;K.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?B.environment:null,K.fog=B.fog;const it=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;K.envMap=C.get(A.envMap||K.environment,it),K.envMapRotation=K.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,We===void 0&&(A.addEventListener("dispose",rt),We=new Map,K.programs=We,K.programVariants=new Map);let ct=We.get(Fe);if(ct!==void 0){if(K.currentProgram===ct&&K.lightsStateVersion===He)return o0(A,be),ct}else be.uniforms=X.getUniforms(A),N!==null&&A.isNodeMaterial&&N.build(A,ne,be),A.onBeforeCompile(be,b),ct=X.acquireProgram(be,Fe),We.set(Fe,ct),K.uniforms=be.uniforms;const Ge=K.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ge.clippingPlanes=j.uniform),o0(A,be),K.needsLights=_M(A),K.lightsStateVersion=He,K.needsLights&&(Ge.ambientLightColor.value=Z.state.ambient,Ge.lightProbe.value=Z.state.probe,Ge.sunLights.value=Z.state.sun,Ge.sunLightShadows.value=Z.state.sunShadow,Ge.directionalLights.value=Z.state.directional,Ge.directionalLightShadows.value=Z.state.directionalShadow,Ge.spotLights.value=Z.state.spot,Ge.spotLightShadows.value=Z.state.spotShadow,Ge.rectAreaLights.value=Z.state.rectArea,Ge.ltc_1.value=Z.state.rectAreaLTC1,Ge.ltc_2.value=Z.state.rectAreaLTC2,Ge.pointLights.value=Z.state.point,Ge.pointLightShadows.value=Z.state.pointShadow,Ge.hemisphereLights.value=Z.state.hemi,Ge.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ge.sunShadowCascade.value=Z.state.sunShadowCascade,Ge.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ge.spotLightMatrix.value=Z.state.spotLightMatrix,Ge.spotLightMap.value=Z.state.spotLightMap,Ge.pointShadowMatrix.value=Z.state.pointShadowMatrix),K.numLightProbeGrids=r0(E.state.lightProbeGridArray),K.currentProgram=ct,K.uniformsList=null,ct}function mM(A,B,ne,K,Z){const Re=Ue.get(A),He=Re.currentProgram.id+","+K+","+Z;let be=Re.programVariants.get(He);return be===void 0?(be=ta(A,B,ne),Re.programVariants.set(He,be)):(Re.currentProgram=be,Re.uniformsList=null,Re.outputColorSpace=K,Re.toneMapping=Z),be}function s0(A){if(A.uniformsList===null){const B=A.currentProgram.getUniforms();A.uniformsList=ru.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function o0(A,B){const ne=Ue.get(A);ne.outputColorSpace=B.outputColorSpace,ne.batching=B.batching,ne.batchingColor=B.batchingColor,ne.instancing=B.instancing,ne.instancingColor=B.instancingColor,ne.instancingMorph=B.instancingMorph,ne.skinning=B.skinning,ne.morphTargets=B.morphTargets,ne.morphNormals=B.morphNormals,ne.morphColors=B.morphColors,ne.morphTargetsCount=B.morphTargetsCount,ne.numClippingPlanes=B.numClippingPlanes,ne.numIntersection=B.numClipIntersection,ne.vertexAlphas=B.vertexAlphas,ne.vertexTangents=B.vertexTangents,ne.toneMapping=B.toneMapping}function gM(A,B,ne,K,Z){B.isScene!==!0&&(B=ce),Ye.resetTextureUnits();const Re=B.fog,He=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?B.environment:null,be=V===null?b.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ht.workingColorSpace,Fe=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,We=C.get(K.envMap||He,Fe),it=K.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,ct=!!ne.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ge=!!ne.morphAttributes.position,ut=!!ne.morphAttributes.normal,qt=!!ne.morphAttributes.color;let bt=xr;K.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(bt=b.toneMapping);const Tt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,_n=Tt!==void 0?Tt.length:0,Ve=Ue.get(K),In=E.state.lights;if(ve===!0&&(me===!0||A!==$)){const Dt=A===$&&K.id===H;j.setState(K,A,Dt)}let xt=!1,cs=!1;K.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==In.state.version||Z.isBatchedMesh&&Ve.batching===!1||!Z.isBatchedMesh&&Ve.batching===!0||Z.isBatchedMesh&&Ve.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Ve.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Ve.instancing===!1||!Z.isInstancedMesh&&Ve.instancing===!0||Z.isSkinnedMesh&&Ve.skinning===!1||!Z.isSkinnedMesh&&Ve.skinning===!0||Z.isInstancedMesh&&Ve.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ve.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ve.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ve.instancingMorph===!1&&Z.morphTexture!==null||Ve.envMap!==We||K.fog===!0&&Ve.fog!==Re||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==j.numPlanes||Ve.numIntersection!==j.numIntersection)||Ve.vertexAlphas!==it||Ve.vertexTangents!==ct||Ve.morphTargets!==Ge||Ve.morphNormals!==ut||Ve.morphColors!==qt||Ve.morphTargetsCount!==_n||Ve.numLightProbeGrids!==r0(E.state.lightProbeGridArray)?xt=!0:(Ve.outputColorSpace!==be||Ve.toneMapping!==bt)&&(cs=!0):(xt=!0,Ve.__version=K.version);let xn=Ve.currentProgram;(xt===!0||cs===!0)&&(xn=cs===!0?mM(K,B,Z,be,bt):ta(K,B,Z),N&&K.isNodeMaterial&&N.onUpdateProgram(K,xn,Ve));let Ul=!1,br=!1,us=!1;const gt=xn.getUniforms(),fn=Ve.uniforms;if(Se.useProgram(xn.program)&&(Ul=!0,br=!0,us=!0),K.id!==H&&(H=K.id,br=!0),Ul||$!==A){Se.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),gt.setValue(z,"projectionMatrix",A.projectionMatrix),gt.setValue(z,"viewMatrix",A.matrixWorldInverse);const an=gt.map.cameraPosition;an!==void 0&&an.setValue(z,qe.setFromMatrixPosition(A.matrixWorld)),ft.logarithmicDepthBuffer&&gt.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&gt.setValue(z,"isOrthographic",A.isOrthographicCamera===!0),$!==A&&($=A,br=!0,us=!0)}if(Ve.needsLights&&(In.state.sunShadowMap.length>0&&gt.setValue(z,"sunShadowMap",In.state.sunShadowMap,Ye),In.state.directionalShadowMap.length>0&&gt.setValue(z,"directionalShadowMap",In.state.directionalShadowMap,Ye),In.state.spotShadowMap.length>0&&gt.setValue(z,"spotShadowMap",In.state.spotShadowMap,Ye),In.state.pointShadowMap.length>0&&gt.setValue(z,"pointShadowMap",In.state.pointShadowMap,Ye)),Z.isSkinnedMesh){gt.setOptional(z,Z,"bindMatrix"),gt.setOptional(z,Z,"bindMatrixInverse");const Dt=Z.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),gt.setValue(z,"boneTexture",Dt.boneTexture,Ye))}Z.isBatchedMesh&&(gt.setOptional(z,Z,"batchingTexture"),gt.setValue(z,"batchingTexture",Z._matricesTexture,Ye),gt.setOptional(z,Z,"batchingIdTexture"),gt.setValue(z,"batchingIdTexture",Z._indirectTexture,Ye),gt.setOptional(z,Z,"batchingColorTexture"),Z._colorsTexture!==null&&gt.setValue(z,"batchingColorTexture",Z._colorsTexture,Ye));const Ei=ne.morphAttributes;if((Ei.position!==void 0||Ei.normal!==void 0||Ei.color!==void 0)&&se.update(Z,ne,xn),(br||Ve.receiveShadow!==Z.receiveShadow)&&(Ve.receiveShadow=Z.receiveShadow,gt.setValue(z,"receiveShadow",Z.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&B.environment!==null&&(fn.envMapIntensity.value=B.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=VR()),br){if(gt.setValue(z,"toneMappingExposure",b.toneMappingExposure),Ve.needsLights&&vM(fn,us),Re&&K.fog===!0&&re.refreshFogUniforms(fn,Re),re.refreshMaterialUniforms(fn,K,we,pe,E.state.transmissionRenderTarget[A.id]),Ve.needsLights&&Ve.numLightProbeGrids>0){const Dt=y;let an=0;for(const or of E.state.lightProbeGridArray)or.texture!==null&&(Dt.textures[an]=or.texture,Dt.min[an]=or.boundingBox.min,Dt.max[an]=or.boundingBox.max,Dt.resolution[an]=or.resolution,an++);for(const or in Dt)Dt[or].length=an;fn.probesSH.value=Dt.textures,fn.probesMin.value=Dt.min,fn.probesMax.value=Dt.max,fn.probesResolution.value=Dt.resolution}ru.upload(z,s0(Ve),fn,Ye)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(ru.upload(z,s0(Ve),fn,Ye),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&gt.setValue(z,"center",Z.center),gt.setValue(z,"modelViewMatrix",Z.modelViewMatrix),gt.setValue(z,"normalMatrix",Z.normalMatrix),gt.setValue(z,"modelMatrix",Z.matrixWorld),K.uniformsGroups!==void 0){const Dt=K.uniformsGroups;for(let an=0,or=Dt.length;an<or;an++){const l0=Dt[an];J.update(l0,xn),J.bind(l0,xn)}}return xn}function vM(A,B){A.ambientLightColor.needsUpdate=B,A.lightProbe.needsUpdate=B,A.sunLights.needsUpdate=B,A.sunLightShadows.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function _M(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(A,B,ne){const K=Ue.get(A);K.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Ue.get(A.texture).__webglTexture=B,Ue.get(A.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:ne,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){const ne=Ue.get(A);ne.__webglFramebuffer=B,ne.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,ne=0){V=A,W=B,G=ne;let K=null,Z=!1,Re=!1;if(A){const be=Ue.get(A);if(be.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(z.FRAMEBUFFER,be.__webglFramebuffer),Q.copy(A.viewport),de.copy(A.scissor),Ce=A.scissorTest,Se.viewport(Q),Se.scissor(de),Se.setScissorTest(Ce),H=-1;return}else if(be.__webglFramebuffer===void 0)Ye.setupRenderTarget(A);else if(be.__hasExternalTextures)Ye.rebindTextures(A,Ue.get(A.texture).__webglTexture,Ue.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const it=A.depthTexture;if(be.__boundDepthTexture!==it){if(it!==null&&Ue.has(it)&&(A.width!==it.image.width||A.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(A)}}const Fe=A.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Re=!0);const We=Ue.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(We[B])?K=We[B][ne]:K=We[B],Z=!0):A.samples>0&&Ye.useMultisampledRTT(A)===!1?K=Ue.get(A).__webglMultisampledFramebuffer:Array.isArray(We)?K=We[ne]:K=We,Q.copy(A.viewport),de.copy(A.scissor),Ce=A.scissorTest}else Q.copy(Xe).multiplyScalar(we).floor(),de.copy(Je).multiplyScalar(we).floor(),Ce=Ke;if(ne!==0&&(K=F),Se.bindFramebuffer(z.FRAMEBUFFER,K)&&Se.drawBuffers(A,K),Se.viewport(Q),Se.scissor(de),Se.setScissorTest(Ce),Z){const be=Ue.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,be.__webglTexture,ne)}else if(Re){const be=B;for(let Fe=0;Fe<A.textures.length;Fe++){const We=Ue.get(A.textures[Fe]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Fe,We.__webglTexture,ne,be)}}else if(A!==null&&ne!==0){const be=Ue.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,be.__webglTexture,ne)}H=-1};function a0(A){const B=Ue.get(A);return(B.__readFormat!==A.format||B.__readType!==A.type)&&(B.__readFormat=A.format,B.__readType=A.type,B.__formatReadable=ft.textureFormatReadable(A.format),B.__typeReadable=ft.textureTypeReadable(A.type)),B}this.readRenderTargetPixels=function(A,B,ne,K,Z,Re,He,be=0){if(!(A&&A.isWebGLRenderTarget)){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Ue.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&He!==void 0&&(Fe=Fe[He],Array.isArray(Fe)&&(Fe=Fe[0])),Fe){Se.bindFramebuffer(z.FRAMEBUFFER,Fe);try{const We=A.textures[be],it=We.format,ct=We.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+be);const Ge=a0(We);if(Ge.__formatReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-K&&ne>=0&&ne<=A.height-Z&&z.readPixels(B,ne,K,Z,Me.convert(it),Me.convert(ct),Re)}finally{const We=V!==null?Ue.get(V).__webglFramebuffer:null;Se.bindFramebuffer(z.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(A,B,ne,K,Z,Re,He,be=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Ue.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&He!==void 0&&(Fe=Fe[He],Array.isArray(Fe)&&(Fe=Fe[0])),Fe)if(B>=0&&B<=A.width-K&&ne>=0&&ne<=A.height-Z){Se.bindFramebuffer(z.FRAMEBUFFER,Fe);const We=A.textures[be],it=We.format,ct=We.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+be);const Ge=a0(We);if(Ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ut=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ut),z.bufferData(z.PIXEL_PACK_BUFFER,Re.byteLength,z.STREAM_READ),z.readPixels(B,ne,K,Z,Me.convert(it),Me.convert(ct),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);const qt=V!==null?Ue.get(V).__webglFramebuffer:null;Se.bindFramebuffer(z.FRAMEBUFFER,qt);const bt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Rw(z,bt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ut),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Re),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(ut),z.deleteSync(bt),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,ne=0){const K=Math.pow(2,-ne),Z=Math.floor(A.image.width*K),Re=Math.floor(A.image.height*K),He=B!==null?B.x:0,be=B!==null?B.y:0;Ye.setTexture2D(A,0),z.copyTexSubImage2D(z.TEXTURE_2D,ne,0,0,He,be,Z,Re),Se.unbindTexture()},this.copyTextureToTexture=function(A,B,ne=null,K=null,Z=0,Re=0){let He,be,Fe,We,it,ct,Ge,ut,qt;const bt=A.isCompressedTexture?A.mipmaps[Re]:A.image;if(ne!==null)He=ne.max.x-ne.min.x,be=ne.max.y-ne.min.y,Fe=ne.isBox3?ne.max.z-ne.min.z:1,We=ne.min.x,it=ne.min.y,ct=ne.isBox3?ne.min.z:0;else{const gt=Math.pow(2,-Z);He=Math.floor(bt.width*gt),be=Math.floor(bt.height*gt),A.isDataArrayTexture?Fe=bt.depth:A.isData3DTexture?Fe=Math.floor(bt.depth*gt):Fe=1,We=0,it=0,ct=0}K!==null?(Ge=K.x,ut=K.y,qt=K.z):(Ge=0,ut=0,qt=0);const Tt=Me.convert(B.format),_n=Me.convert(B.type);let Ve;B.isData3DTexture?(Ye.setTexture3D(B,0),Ve=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ye.setTexture2DArray(B,0),Ve=z.TEXTURE_2D_ARRAY):(Ye.setTexture2D(B,0),Ve=z.TEXTURE_2D),Se.activeTexture(z.TEXTURE0),Se.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),Se.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Se.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);const In=Se.getParameter(z.UNPACK_ROW_LENGTH),xt=Se.getParameter(z.UNPACK_IMAGE_HEIGHT),cs=Se.getParameter(z.UNPACK_SKIP_PIXELS),xn=Se.getParameter(z.UNPACK_SKIP_ROWS),Ul=Se.getParameter(z.UNPACK_SKIP_IMAGES);Se.pixelStorei(z.UNPACK_ROW_LENGTH,bt.width),Se.pixelStorei(z.UNPACK_IMAGE_HEIGHT,bt.height),Se.pixelStorei(z.UNPACK_SKIP_PIXELS,We),Se.pixelStorei(z.UNPACK_SKIP_ROWS,it),Se.pixelStorei(z.UNPACK_SKIP_IMAGES,ct);const br=A.isDataArrayTexture||A.isData3DTexture,us=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){const gt=Ue.get(A),fn=Ue.get(B),Ei=Ue.get(gt.__renderTarget),Dt=Ue.get(fn.__renderTarget);Se.bindFramebuffer(z.READ_FRAMEBUFFER,Ei.__webglFramebuffer),Se.bindFramebuffer(z.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let an=0;an<Fe;an++)br&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ue.get(A).__webglTexture,Z,ct+an),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ue.get(B).__webglTexture,Re,qt+an)),z.blitFramebuffer(We,it,We+He,it+be,Ge,ut,Ge+He,ut+be,z.DEPTH_BUFFER_BIT,z.NEAREST);Se.bindFramebuffer(z.READ_FRAMEBUFFER,null),Se.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Z!==0||A.isRenderTargetTexture||Ue.has(A)){const gt=Ue.get(A),fn=Ue.get(B);Se.bindFramebuffer(z.READ_FRAMEBUFFER,L),Se.bindFramebuffer(z.DRAW_FRAMEBUFFER,k);for(let Ei=0;Ei<Fe;Ei++)br?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,gt.__webglTexture,Z,ct+Ei):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,gt.__webglTexture,Z),us?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,fn.__webglTexture,Re,qt+Ei):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,fn.__webglTexture,Re),Z!==0?z.blitFramebuffer(We,it,We+He,it+be,Ge,ut,Ge+He,ut+be,z.COLOR_BUFFER_BIT,z.NEAREST):us?z.copyTexSubImage3D(Ve,Re,Ge,ut,qt+Ei,We,it,He,be):z.copyTexSubImage2D(Ve,Re,Ge,ut,We,it,He,be);Se.bindFramebuffer(z.READ_FRAMEBUFFER,null),Se.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else us?A.isDataTexture||A.isData3DTexture?z.texSubImage3D(Ve,Re,Ge,ut,qt,He,be,Fe,Tt,_n,bt.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(Ve,Re,Ge,ut,qt,He,be,Fe,Tt,bt.data):z.texSubImage3D(Ve,Re,Ge,ut,qt,He,be,Fe,Tt,_n,bt):A.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Re,Ge,ut,He,be,Tt,_n,bt.data):A.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Re,Ge,ut,bt.width,bt.height,Tt,bt.data):z.texSubImage2D(z.TEXTURE_2D,Re,Ge,ut,He,be,Tt,_n,bt);Se.pixelStorei(z.UNPACK_ROW_LENGTH,In),Se.pixelStorei(z.UNPACK_IMAGE_HEIGHT,xt),Se.pixelStorei(z.UNPACK_SKIP_PIXELS,cs),Se.pixelStorei(z.UNPACK_SKIP_ROWS,xn),Se.pixelStorei(z.UNPACK_SKIP_IMAGES,Ul),Re===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&z.generateMipmap(Ve),Se.unbindTexture()},this.initRenderTarget=function(A){Ue.get(A).__webglFramebuffer===void 0&&Ye.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ye.setTextureCube(A,0):A.isData3DTexture?Ye.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ye.setTexture2DArray(A,0):Ye.setTexture2D(A,0),Se.unbindTexture()},this.resetState=function(){W=0,G=0,V=null,Se.reset(),O.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}}const su={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ea{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const XR=new Xm(-1,1,1,-1,0,1);class qR extends wt{constructor(){super(),this.setAttribute("position",new Ze([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ze([0,2,0,0,2,0],2))}}const YR=new qR;class Ym{constructor(e){this._mesh=new Ie(YR,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,XR)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class oM extends ea{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof bn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=El.clone(e.uniforms),this.material=new bn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ym(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Cv extends ea{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class $R extends ea{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class KR{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new he);this._width=i.width,this._height=i.height,t=new zn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:kn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new oM(su),this.copyPass.material.blending=Ts,this.timer=new KE}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Cv!==void 0&&(o instanceof Cv?i=!0:o instanceof $R&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new he);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class ZR extends ea{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new De}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const JR={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new De(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Xo extends ea{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new he(e.x,e.y):new he(256,256),this.clearColor=new De(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new zn(s,o,{type:kn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const h=new zn(s,o,{type:kn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const f=new zn(s,o,{type:kn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}const a=JR;this.highPassUniforms=El.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new bn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new he(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=El.clone(su.uniforms),this.blendMaterial=new bn({uniforms:this.copyUniforms,vertexShader:su.vertexShader,fragmentShader:su.fragmentShader,premultipliedAlpha:!0,blending:Iu,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new De,this._oldClearAlpha=1,this._basic=new _l,this._fsQuad=new Ym(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new he(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Xo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Xo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,c=a+l;r.push((o*a+(o+1)*l)/c),s.push(c)}return new bn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new he(.5,.5)},direction:{value:new he(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new bn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Xo.BlurDirectionX=new he(1,0);Xo.BlurDirectionY=new he(0,1);const Rc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class QR extends ea{constructor(){super(),this.isOutputPass=!0,this.uniforms=El.clone(Rc.uniforms),this.material=new qy({name:Rc.name,uniforms:this.uniforms,vertexShader:Rc.vertexShader,fragmentShader:Rc.fragmentShader}),this._fsQuad=new Ym(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ht.getTransfer(this._outputColorSpace)===Mt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===vm?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===_m?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===xm?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===uh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Mm?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Sm?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ym&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function rr(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const Qe=(n,e,t)=>Math.max(e,Math.min(t,n)),pt=(n,e,t)=>n+(e-n)*t,Et=(n,e,t)=>{const i=Qe((t-n)/(e-n),0,1);return i*i*(3-2*i)},Oi=(n,e,t,i)=>n+(e-n)*(1-Math.exp(-t*i));class gn{constructor(e,t,i,r){this.size=e,this.data=new Float32Array(e*e);const s=rr(r);let o=.5,a=0;for(let l=0;l<i;l+=1){const c=new Float32Array(t*t);for(let h=0;h<c.length;h+=1)c[h]=s();const u=e/t;for(let h=0;h<e;h+=1){const f=Math.floor(h/u)%t,p=(f+1)%t,m=h/u-Math.floor(h/u),M=m*m*(3-2*m);for(let v=0;v<e;v+=1){const d=Math.floor(v/u)%t,g=(d+1)%t,x=v/u-Math.floor(v/u),y=x*x*(3-2*x),T=c[f*t+d],E=c[f*t+g],_=c[p*t+d],S=c[p*t+g];this.data[h*e+v]+=o*(T+(E-T)*y+(_-T)*M+(T-E-_+S)*y*M)}}a+=o,o*=.5,t*=2}for(let l=0;l<this.data.length;l+=1)this.data[l]/=a}at(e,t){const i=this.size-1,r=e*this.size,s=t*this.size,o=Math.floor(r),a=Math.floor(s),l=r-o,c=s-a,u=this.data[(a&i)*this.size+(o&i)],h=this.data[(a&i)*this.size+(o+1&i)],f=this.data[(a+1&i)*this.size+(o&i)],p=this.data[(a+1&i)*this.size+(o+1&i)];return u+(h-u)*l+(f-u)*c+(u-h-f+p)*l*c}}const jR=146.83,$t=n=>jR*Math.pow(2,n/12),Pv=[12,7,16,4,19,9,24],Cc=[[-12,-5,4,9],[-17,-5,2,7],[-15,-3,4,12],[-19,-7,0,9]];function e3(n){const{ctx:e,out:t}=n.audio,i=e.createGain();i.connect(t);const r=e.createBuffer(2,Math.floor(e.sampleRate*2.8),e.sampleRate);for(let N=0;N<2;N+=1){const F=r.getChannelData(N);let L=0;for(let k=0;k<F.length;k+=1)L+=(Math.random()*2-1-L)*pt(.7,.12,k/F.length),F[k]=L*Math.pow(1-k/F.length,2.8)}const s=e.createConvolver();s.buffer=r;const o=e.createGain();o.gain.value=.5,s.connect(o).connect(t);const a=e.createBuffer(1,e.sampleRate*3,e.sampleRate),l=a.getChannelData(0);for(let N=0;N<l.length;N+=1)l[N]=Math.random()*2-1;const c=(N,F,L)=>{const k=e.createBufferSource();k.buffer=a,k.loop=!0;const W=e.createBiquadFilter();W.type=N,W.frequency.value=F,W.Q.value=L;const G=e.createGain();return G.gain.value=0,k.connect(W).connect(G).connect(i),k.start(0,Math.random()*2),{gain:G,filter:W}},u=c("lowpass",420,.3),h=c("bandpass",2600,.5),f=c("highpass",3200,.3),p=c("bandpass",720,.4),m=c("bandpass",1500,1.4),M=e.createBiquadFilter();M.type="lowpass",M.frequency.value=500;const v=e.createGain();v.gain.value=0,M.connect(v),v.connect(i),v.connect(s);const d=[];Cc[0].forEach((N,F)=>{for(const L of[-4,5]){const k=e.createOscillator();k.type=F===0?"triangle":"sine",k.frequency.value=$t(N),k.detune.value=L,k.connect(M),k.start(),d.push(k)}});const g=e.createOscillator();g.type="triangle";const x=e.createGain();x.gain.value=0,g.connect(x),x.connect(i),x.connect(s),g.start();const y=(N,F,L,k,W,G,V,H=.006,$=0)=>{const Q=e.createOscillator(),de=e.createGain(),Ce=e.createStereoPanner();Ce.pan.value=Qe($,-1,1),Q.type=N,Q.frequency.setValueAtTime(F,k),L!==F&&Q.frequency.exponentialRampToValueAtTime(L,k+W*.6),de.gain.setValueAtTime(1e-4,k),de.gain.exponentialRampToValueAtTime(Math.max(2e-4,G),k+H),de.gain.exponentialRampToValueAtTime(1e-4,k+W),Q.connect(de).connect(Ce),Ce.connect(i);const ee=e.createGain();ee.gain.value=V,Ce.connect(ee).connect(s),Q.start(k),Q.stop(k+W+.05)};let T=0,E=0,_=0,S=2,P=0,b=0;const I=(N,F)=>{const L=2100+Math.random()*2100,k=2+Math.floor(Math.random()*6),W=Math.random()*1.6-.8,G=Math.random()<.5?.78:1.24,V=.09+Math.random()*.13;for(let H=0;H<k;H+=1){const $=L*(1+H%2*.16+(Math.random()-.5)*.06);y("sine",$,$*G,N+H*V,V*.85,.018*F,1.1,.012,W)}};return{update(N,F){T+=N;const L=e.currentTime,k=.5+.3*Math.sin(T*.23)+.2*Math.sin(T*.61);for(u.gain.gain.setTargetAtTime(.05+k*.05,L,.5),h.gain.gain.setTargetAtTime(.004+k*k*.014,L,.5),f.gain.gain.setTargetAtTime(F.rain*.05,L,.4),p.gain.gain.setTargetAtTime(F.rain*.1,L,.4),m.gain.gain.setTargetAtTime(F.spreading*(.012+.01*Math.sin(T*9)),L,.1),m.filter.frequency.setTargetAtTime(1200+Math.sin(T*5)*500,L,.1),v.gain.setTargetAtTime(.028+F.fullness*.03,L,2),M.frequency.setTargetAtTime(340+F.fullness*800-F.night*200,L,2),L>=E&&(E=L+11,_=(_+1)%Cc.length,d.forEach((W,G)=>W.frequency.setTargetAtTime($t(Cc[_][Math.floor(G/2)]),L,1.8))),b<L-1&&(b=L);b<L+.2;){if(Math.random()<.08+F.fullness*.3){const W=Cc[_][1+Math.floor(Math.random()*3)]+12;y("sine",$t(W),$t(W),b,2.6,.022,.9,.02,Math.random()-.5)}b+=.72}if(S-=N,S<=0){const W=F.day<.12?1:F.day<.3?.6:F.day>.8?.7:.35,G=(1-F.rain)*(1-F.night);G>.4&&I(L+.02,G*(.6+Math.random()*.6)),S=(.8+Math.random()*3.4)/W}for(P<L-1&&(P=L);P<L+.2;){const W=F.night*(1-F.rain);if(W>.05)for(let G=0;G<3;G+=1)y("sine",4150,4150,P+G*.045,.035,.012*W,.15,.008,Math.sin(P)*.7);P+=.62}},drip(N,F,L,k){if(F<.02)return;const W=e.currentTime+.003,G=$t(Pv[N%Pv.length]+12),V=F*F;y("sine",G*.8,G*1.18,W,.12,.07*V,.5,.003,L),k&&y("triangle",G,G,W+.02,1.5,.045*V,1,.004,L)},hum(N){const F=e.currentTime;x.gain.setTargetAtTime(N>0?.035:0,F,.08),g.frequency.setTargetAtTime($t(4)*(1+N*.5),F,.08)},play(N){const F=e.currentTime+.005;if(N==="wake")[0,7,12,16,19].forEach((L,k)=>y("triangle",$t(L+12),$t(L+12),F+k*.13,2.4,.05,1,.01));else if(N==="bloom"){const L=[16,19,21,24,28][Math.floor(Math.random()*5)];y("sine",$t(L+12),$t(L+12),F,.9,.026,1,.006,Math.random()-.5)}else N==="bud"?y("sine",$t(9),$t(12),F,.16,.03,.4,.01,Math.random()-.5):N==="shelter"?[-12,0,4,7,12].forEach((L,k)=>y("sine",$t(L),$t(L),F+k*.05,3.4,.07,1,.25)):N==="find"?[12,16,21,24].forEach((L,k)=>y("triangle",$t(L+12),$t(L+12),F+k*.09,1.7,.038,1)):N==="rain"?[21,19,16,12].forEach((L,k)=>y("sine",$t(L),$t(L),F+k*.28,2.6,.045,1,.03)):[12,9,4,0,-12].forEach((L,k)=>y("triangle",$t(L),$t(L),F+k*.5,4.5,.06,1,.05))}}}function t3(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new wt;l.morphTargetsRelative=a;let c=0;for(let u=0;u<n.length;++u){const h=n[u];let f=0,p=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in h.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(h.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in h.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(h.morphAttributes[m]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(t){let u=0;const h=[];for(let f=0;f<n.length;++f){const p=n[f].index;for(let m=0;m<p.count;++m)h.push(p.getX(m)+u);u+=n[f].attributes.position.count}l.setIndex(h)}for(const u in s){const h=Lv(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){const p=[];for(let M=0;M<o[u].length;++M)p.push(o[u][M][f]);const m=Lv(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function Lv(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const o=new e(s),a=new nn(o,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const h=l/t;for(let f=0,p=u.count;f<p;f++)for(let m=0;m<t;m++){const M=u.getComponent(f,m);a.setComponent(f+h,m,M)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}class As{constructor(){this.pos=[],this.nor=[],this.col=[],this.uv=[],this.index=[]}vertex(e,t,i,r,s,o=0,a=0){return this.pos.push(e.x,e.y,e.z),this.nor.push(t.x,t.y,t.z),this.col.push(i,r,s),this.uv.push(o,a),this.pos.length/3-1}triangle(e,t,i){this.index.push(e,t,i)}build(){const e=new wt;return e.setAttribute("position",new Ze(this.pos,3)),e.setAttribute("normal",new Ze(this.nor,3)),e.setAttribute("color",new Ze(this.col,3)),e.setAttribute("uv",new Ze(this.uv,2)),e.setIndex(this.index),e}}const Po=new R,Iv=new R,Qt=new R,ni=new R,Sf=new R(0,1,0);function aM(n,e,t,i,r,s,o){Po.crossVectors(t,Math.abs(t.y)>.9?new R(1,0,0):Sf).normalize(),Iv.crossVectors(t,Po).normalize();const a=[];for(let c=0;c<3;c+=1){const u=c/3*Math.PI*2;ni.copy(Po).multiplyScalar(Math.cos(u)).addScaledVector(Iv,Math.sin(u)),Qt.copy(e).addScaledVector(ni,r),ni.multiplyScalar(.6).addScaledVector(Sf,.8).normalize(),a.push(n.vertex(Qt,ni,s.r,s.g,s.b,c/3,0))}Qt.copy(e).addScaledVector(t,i),ni.copy(t).multiplyScalar(.5).addScaledVector(Sf,.7).normalize();const l=n.vertex(Qt,ni,o.r,o.g,o.b,.5,1);for(let c=0;c<3;c+=1)n.triangle(a[c],a[(c+1)%3],l)}function ou(n,e,t,i,r,s,o,a,l=3){Po.crossVectors(t,i).normalize();let c=[0,0];for(let u=0;u<=l;u+=1){const h=u/l,f=s*(l===1?1-h*.85:Math.sin(Math.PI*Math.min(.97,.16+h*.84)));Qt.copy(e).addScaledVector(t,r*h).addScaledVector(i,-o*h*h*r),ni.copy(i).addScaledVector(t,o*h).normalize();const p=.6+.4*h,m=Qt.clone(),M=n.vertex(m.clone().addScaledVector(Po,-f),ni,a.r*p,a.g*p,a.b*p,0,h),v=n.vertex(m.addScaledVector(Po,f),ni,a.r*p,a.g*p,a.b*p,1,h);u>0&&(n.triangle(c[0],c[1],M),n.triangle(c[1],v,M)),c=[M,v]}}function Ya(n,e){const t=new De(e),i=n.attributes.position.count,r=new Float32Array(i*3);for(let s=0;s<i;s+=1)r[s*3]=t.r,r[s*3+1]=t.g,r[s*3+2]=t.b;return n.setAttribute("color",new nn(r,3)),n}function au(n){return t3(n.map(e=>e.index?e.toNonIndexed():e),!1)}const Nv=new gn(64,8,3,9);function Pc(n,e,t,i){const r=new Hm(1,e),s=r.attributes.position;for(let a=0;a<s.count;a+=1){Qt.fromBufferAttribute(s,a).normalize();const l=Nv.at(Qt.x*.31+i*.173,Qt.y*.31+Qt.z*.17)+Nv.at(Qt.z*.33+i*.41,Qt.x*.29-Qt.y*.2)-1;Qt.multiplyScalar(n*(1+l*t)),s.setXYZ(a,Qt.x,Qt.y,Qt.z)}r.computeVertexNormals();const o=r.attributes.normal;for(let a=0;a<s.count;a+=1)Qt.fromBufferAttribute(s,a).normalize(),ni.fromBufferAttribute(o,a).multiplyScalar(.45).add(Qt).normalize(),o.setXYZ(a,ni.x,ni.y,ni.z);return r}const no=new R,Dv=new R,Uv=new mt;function is(n,e,t){return no.crossVectors(e,t),no.lengthSq()<1e-6&&no.set(1,0,0),no.normalize(),Dv.crossVectors(no,e).normalize(),Uv.makeBasis(no,e,Dv),n.setFromRotationMatrix(Uv)}const bs=300,qo=20.4,$m=.7,Lc={u:0,v:3},Yo=[[58,90],[146,182],[220,248]],n3=14,Ic={stone:.95,dry:.6,moss:2.9,rain:.4},_a={perArea:.016,drip:.5,rain:.09,start:.7},di=[{u:4.6,v:2.6,from:4.5,kind:"crack"},{u:-6.4,v:5,from:7.2,kind:"spout"},{u:10.4,v:5.9,from:7.9,kind:"root"},{u:-12.8,v:2.7,from:4.4,kind:"crack"},{u:16.6,v:3.3,from:5.6,kind:"spout"},{u:-17.2,v:6.4,from:8.3,kind:"root"},{u:1.6,v:6.9,from:8.5,kind:"crack"}],lM=[{u:-3.2,v:7.7,kind:"penny",line:"An old penny, green at the edges."},{u:7.9,v:3.9,kind:"marble",line:"A glass marble, still full of light."},{u:-10.2,v:7.4,kind:"key",line:"A small key. Its door is long gone."},{u:-18.2,v:11.1,kind:"acorn",line:"An acorn, put by and forgotten."},{u:13.4,v:1.5,kind:"thimble",line:"A thimble with a little rain in it."},{u:6.3,v:11,kind:"button",line:"A coat button, four holes, sky blue."}],i3=[[-9.4,3.7],[12.9,7.6],[-1.2,5.4],[18.6,7.2]],xa=[[3.4,4.9],[-3.4,4.2],[-8,6.4],[-1,8.2],[7,6.6],[13.6,4.4],[6,1.8]],pr={stone:.32,moss:.62,nap:24,reach:2.5,hold:1.3,first:16,again:20},Yi={most:480,reach:1.75,every:.1,gap:.3},ya={area:2,flower:5,drip:100,shelter:150,find:60},Ni=30,Ht=22,Ki=9,fi=.9,Wu=fi*Math.PI/2,_s=1.9,wf=.05,Or=Ki+Wu,Xu=Or+1.35,rs=Or+_s+Wu+2.2,r3=Ki+fi,Gt={y:0,back:0,ny:0,nb:-1};function cM(n){const e=wf*Ki;if(n<Ki)Gt.y=n,Gt.back=wf*n,Gt.ny=wf,Gt.nb=-1;else if(n<Or){const t=(n-Ki)/fi;Gt.y=Ki+Math.sin(t)*fi,Gt.back=e+fi-Math.cos(t)*fi,Gt.ny=Math.sin(t),Gt.nb=-Math.cos(t)}else if(n<Or+_s)Gt.y=r3,Gt.back=e+fi+n-Or,Gt.ny=1,Gt.nb=0;else if(n<Or+_s+Wu){const t=(n-Or-_s)/fi;Gt.y=Ki+Math.cos(t)*fi,Gt.back=e+fi+_s+Math.sin(t)*fi,Gt.ny=Math.cos(t),Gt.nb=Math.sin(t)}else Gt.y=Ki-(n-Or-_s-Wu),Gt.back=e+fi*2+_s,Gt.ny=0,Gt.nb=1;return Gt}function Ft(n,e,t,i){const r=cM(e),s=n/Ni,o=Ni+r.back+r.nb*t;return i.set(Math.sin(s)*o,r.y+r.ny*t,Ni-Math.cos(s)*o)}function Km(n,e,t){const i=cM(e),r=n/Ni;return t.set(Math.sin(r)*i.nb,i.ny,-Math.cos(r)*i.nb).normalize()}function tr(n,e){const t=n/Ni;return e.set(Math.cos(t),0,Math.sin(t))}function Zm(n,e){const t=n/Ni;return e.set(-Math.sin(t),0,Math.cos(t))}const Ia=[],Fv=new gn(128,4,4,71),Ov=new gn(256,8,5,12),Nc=1/11;function s3(){const n=rr(2207);let e=-.4;for(;e<Ki-.2;){let t=e+.8+n()*.75;const i=t>Ki-1;i&&(t=rs+1);const r=[];let s=-Ht-1-n();for(;s<Ht+1;){const o=i?1.7+n()*1.5:(.9+n()*1.9)*(n()<.15?1.5:1),a=!i&&i3.some(([l,c])=>l>=s&&l<s+o&&c>=e&&c<t);r.push({from:s,to:s+o,push:i?.2+n()*.12:n()*.26+(n()<.1?.16:0),tone:.72+n()*.5,warm:n(),hollow:a}),s+=o}Ia.push({low:e,high:t,stones:r}),e=t}}s3();function Dl(n,e,t){const i=Fv.at(n*Nc,e*Nc)-.5,r=Fv.at(n*Nc+.37,e*Nc+.61)-.5,s=n+i*.9,o=e+r*.7;let a=Ia[0];for(let y=0;y<Ia.length;y+=1)o>=Ia[y].low&&(a=Ia[y]);let l=a.stones[0],c=Qe(Math.floor((s+Ht+1.5)/(2*Ht+3)*a.stones.length),0,a.stones.length-1);for(;c>0&&s<a.stones[c].from;)c-=1;for(;c<a.stones.length-1&&s>=a.stones[c].to;)c+=1;l=a.stones[c];const u=Math.min(s-l.from,l.to-s),h=Math.min(o-a.low,a.high-o),f=.34,p=Math.max(0,f-u),m=Math.max(0,f-h),M=f-Math.hypot(p,m),v=Et(.02,.24,M),d=Ov.at(n*.13,e*.13)-.5,g=Ov.at(n*.5,e*.5)-.5;let x=pt(-.2,l.push+Et(.1,.34,M)*.07,v)+d*.24+g*.07;l.hollow&&(x=pt(x,-.95+d*.3,Et(.06,.2,M)));for(const y of di){const T=(n-y.u)/1.05,E=y.v-e;if(Math.abs(T)>1||E<-.2||E>1.5)continue;const _=1-T*T*T*T,S=Et(1.5,.15,E)*Et(-.1,.02,E);x=Math.max(x,pt(x,.78+g*.1,_*S))}for(const y of di){if(y.kind!=="crack")continue;const T=(n-y.u)/.8,E=e-y.from-.12;if(Math.abs(T)>1||E<-.2||E>1.1)continue;const _=1-T*T*T*T;x=Math.max(x,pt(x,.66+d*.2,_*Et(1.1,.2,E)*Et(-.1,.03,E)))}t.height=x,t.body=v,t.tone=l.tone,t.warm=l.warm,t.hollow=l.hollow}const ii=480,ri=176,Lo=new Float32Array((ii+1)*(ri+1)),$a=new Float32Array(Lo.length);function o3(){const n={height:0,body:0,tone:0,warm:0,hollow:!1},e=ii+1;for(let i=0;i<=ri;i+=1)for(let r=0;r<e;r+=1)Dl(r/ii*2*Ht-Ht,i/ri*rs,n),Lo[i*e+r]=n.height;$a.set(Lo);const t=new Float32Array(Lo.length);for(let i=0;i<3;i+=1){t.set($a);for(let r=0;r<=ri;r+=1)for(let s=0;s<e;s+=1){const o=t[r*e+Math.max(0,s-2)],a=t[r*e+Math.min(ii,s+2)],l=t[Math.max(0,r-2)*e+s],c=t[Math.min(ri,r+2)*e+s];$a[r*e+s]=(t[r*e+s]*2+o+a+l+c)/6}}}o3();function Ka(n,e,t){const i=ii+1,r=Qe((e+Ht)/(2*Ht)*ii,0,ii-.001),s=Qe(t/rs*ri,0,ri-.001),o=Math.floor(r),a=Math.floor(s),l=n[a*i+o],c=n[a*i+o+1],u=n[(a+1)*i+o],h=n[(a+1)*i+o+1];return pt(pt(l,c,r-o),pt(u,h,r-o),s-a)}const Fs=(n,e)=>Ka(Lo,n,e),bl=(n,e)=>Ka($a,n,e),Ef=new R,kv=new R,zv=new R;function Os(n,e,t,i){const r=t>.15?$a:Lo;return Ft(n,e,Ka(r,n,e),Ef),Ft(n+t,e,Ka(r,n+t,e),kv).sub(Ef),Ft(n,e+t,Ka(r,n,e+t),zv).sub(Ef),i.crossVectors(kv,zv).normalize()}function mh(n){return n.getContext("2d")}function Jm(n,e,t){const i=new aE(n);return e&&(i.wrapS=ml,i.wrapT=ml),t&&(i.colorSpace=ei),i.anisotropy=8,i}function ks(n,e,t,i,r,s){const o=n.canvas2d(e,t),a=mh(o),l=a.createImageData(e,t),c=[0,0,0];for(let u=0;u<t;u+=1)for(let h=0;h<e;h+=1){s((h+.5)/e,1-(u+.5)/t,c);const f=(u*e+h)*4;l.data[f]=c[0]*255,l.data[f+1]=c[1]*255,l.data[f+2]=c[2]*255,l.data[f+3]=255}return a.putImageData(l,0,0),Jm(o,i,r)}function a3(n){const e=n.quality==="low"?1536:2304,t=Math.round(e*rs/(2*Ht)),i=new gn(256,5,5,31),r=new gn(256,48,3,32),s=new gn(256,12,4,33),o={height:0,body:0,tone:0,warm:0,hollow:!1},a=new Float32Array(e*t);let l=0;const c=ks(n,e,t,!1,!0,(h,f,p)=>{const m=(h-.5)*2*Ht,M=f*rs;Dl(m,M,o);const v=i.at(m*.11,M*.11),d=r.at(m*.21,M*.21),g=s.at(m*.075+.2,M*.075),x=o.tone*(.62+v*.5+(d-.5)*.55)*pt(.3,1,o.body)*(o.hollow?.55:1);let y=pt(.6,.7,o.warm)*x,T=pt(.585,.615,o.warm)*x,E=pt(.56,.5,o.warm)*x;const _=Et(.6,.66,g+(d-.5)*.12)*o.body*.7;y=pt(y,.66*(.7+d*.6),_),T=pt(T,.7*(.7+d*.6),_),E=pt(E,.57*(.7+d*.6),_);const S=Et(.335,.29,g+(d-.5)*.1)*o.body*.5;y=pt(y,.74,S),T=pt(T,.52,S),E=pt(E,.2,S),p[0]=Qe(y,0,1),p[1]=Qe(T,0,1),p[2]=Qe(E,0,1),a[l]=Qe(.2+o.body*.42+(d-.5)*.5+(v-.5)*.3+_*.12,0,1),l+=1});l=0;const u=ks(n,e,t,!1,!1,(h,f,p)=>{p[0]=a[l],p[1]=p[0],p[2]=p[0],l+=1});return{map:c,bump:u}}function Bi(n,e,t=16){const i=new gn(256,t,4,e);return ks(n,256,256,!0,!1,(r,s,o)=>{const a=Qe((i.at(r,s)-.5)*1.7+.5,0,1);o[0]=a,o[1]=a,o[2]=a})}function l3(n,e){const t=new gn(256,4,6,e),i=new gn(256,40,2,e+1);return ks(n,256,256,!0,!0,(r,s,o)=>{const a=.42+t.at(r,s)*.42+(i.at(r,s)-.5)*.28;o[0]=Qe(a,0,1),o[1]=Qe(a*.96,0,1),o[2]=Qe(a*.87,0,1)})}function xp(n,e){const t=new gn(256,4,4,e),i=new gn(256,16,3,e+1);return ks(n,256,256,!0,!0,(r,s,o)=>{const a=r+(t.at(r,s)-.5)*.12,l=.2+Et(.32,.66,i.at(a,s*.25))*.55+(t.at(r*4,s*4)-.5)*.2;o[0]=Qe(l*.92,0,1),o[1]=Qe(l*.8,0,1),o[2]=Qe(l*.64,0,1)})}function c3(n,e){const i=n.canvas2d(256,256),r=mh(i),s=rr(e);r.fillStyle="rgb(46, 62, 28)",r.fillRect(0,0,256,256);for(let o=0;o<1500;o+=1){const a=s()*256,l=s()*256,c=.35+s()*.75*(.4+.6*o/1500),u=6+s()*9,h=s()*Math.PI*2;r.fillStyle=`rgb(${Math.floor(150*c)}, ${Math.floor(180*c)}, ${Math.floor(82*c)})`;for(const f of[-256,0,256])for(const p of[-256,0,256])a+f<-20||a+f>276||l+p<-20||l+p>276||(r.beginPath(),r.ellipse(a+f,l+p,u,u*.42,h,0,Math.PI*2),r.fill())}return Jm(i,!0,!0)}function u3(n){const e=new gn(512,6,6,81),t=new gn(512,96,2,82);return ks(n,512,512,!0,!0,(i,r,s)=>{const o=e.at(i,r),a=t.at(i,r),l=Et(.68,.84,o+(a-.5)*.15),c=.55+a*.8;s[0]=Qe(pt(.27,.4,l)*c,0,1),s[1]=Qe(pt(.46,.36,l)*c,0,1),s[2]=Qe(pt(.15,.22,l)*c,0,1)})}function h3(n){const e=new gn(256,8,4,55);return ks(n,512,128,!0,!0,(t,i,r)=>{const s=Et(.09,.05,Math.abs(i-.3))+Et(.06,.03,Math.abs(i-.52))*.8,o=.88+Math.sin(t*Math.PI*2*64)*.06+(e.at(t,i)-.5)*.35;r[0]=Qe(pt(.86,.38,s)*o,0,1),r[1]=Qe(pt(.62,.2,s)*o,0,1),r[2]=Qe(pt(.34,.11,s)*o,0,1)})}function f3(n){const e=n.canvas2d(128,128),t=mh(e);return t.clearRect(0,0,128,128),t.fillStyle="#f2ead2",t.beginPath(),t.ellipse(62,44,58,38,-.45,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(44,92,38,30,.5,0,Math.PI*2),t.fill(),t.globalCompositeOperation="source-atop",t.fillStyle="#d98a3c",t.beginPath(),t.ellipse(112,14,40,30,.5,0,Math.PI*2),t.fill(),t.fillStyle="#4a3a30",t.beginPath(),t.arc(66,40,6,0,Math.PI*2),t.fill(),Jm(e,!1,!0)}const d3=13;class p3{constructor(e,t,i,r,s){this.growth=i,this.particles=r,this.onLand=s,this.list=[],this.awake=0;const o=Bi(e,61),a=new ot({color:6047284,metalness:.65,roughness:.62,bumpMap:o,bumpScale:2}),l=new ot({map:xp(e,62),bumpMap:o,bumpScale:1.5,roughness:.9}),c=new ot({color:12169626,roughness:.5,bumpMap:o,bumpScale:1.5}),u=new Tl({color:6258566,roughness:.2,clearcoat:1,clearcoatRoughness:.2,transparent:!0,opacity:.8,envMapIntensity:2.2,bumpMap:o,bumpScale:.15}),h=new R,f=new R,p=new R(0,1,0);for(const m of di){tr(m.u,h),Zm(m.u,f);const M=Ft(m.u,m.v,.46,new R);M.y+=.07;const v=Ft(m.u,m.from,Fs(m.u,m.from),new R),d=new R(M.x,m.from,M.z),g=new Zt;if(m.kind==="spout"){const _=v.clone().addScaledVector(f,-.4),S=new Gu(_,_.clone().lerp(d,.8).setY(m.from+.16),d);g.add(new Ie(new wl(S,14,.13,12),a));const P=new Ie(new Xr(.13,.03,8,20),a);P.position.copy(d),P.quaternion.setFromUnitVectors(new R(0,0,1),S.getTangent(1)),g.add(P)}else if(m.kind==="root")for(let _=0;_<4;_+=1){const S=_-1.5,P=v.clone().addScaledVector(h,S*.34).addScaledVector(f,-.3).add(new R(0,.35+Math.abs(S)*.2,0)),b=_===1?d.clone():d.clone().addScaledVector(h,S*.4).addScaledVector(f,-.12).add(new R(0,-.25-_*.12,0)),I=P.clone().lerp(b,.45).addScaledVector(f,.35).add(new R(0,.25,0));g.add(new Ie(new wl(new Gu(P,I,b),14,.06-_*.007,7),l))}else for(let _=0;_<4;_+=1){const S=new Ie(new Fm(.13-_*.02,.42-_*.07,9).rotateX(Math.PI).translate(0,-.12,0),c);S.position.copy(d).addScaledVector(h,(_%2?1:-1)*Math.ceil(_/2)*.17).addScaledVector(f,_===0?0:-.12),S.position.y+=.26,g.add(S)}g.traverse(_=>{_.castShadow=!0,_.receiveShadow=!0}),t.add(g);const x=new Ie(new un(.42,24,10).scale(1.2,.14,.85),u);x.position.copy(M),is(x.quaternion,p,f),x.receiveShadow=!0,t.add(x);const y=new Ie(new un(.05,10,8).scale(1,1.5,1),u);y.position.copy(d),y.castShadow=!0,t.add(y);const T=new ot({color:15135472,transparent:!0,opacity:0,roughness:.2,depthWrite:!1,bumpMap:o,bumpScale:.1}),E=new Ie(Ya(new Xr(.2,.012,6,28).rotateX(Math.PI/2),16777215),T);E.position.copy(M).setY(M.y+.055),t.add(E),this.list.push({place:m,mouth:d,pool:M,water:x,ring:E,ringMaterial:T,drop:y,fall:-1,timer:Math.random()*2,ringAge:1,drunk:0,awake:!1,bloomed:0})}}reset(){this.awake=0;for(const e of this.list)e.awake=!1,e.drunk=0,e.bloomed=0,e.water.scale.setScalar(.6)}near(e,t){for(let i=0;i<this.list.length;i+=1){const r=this.list[i].place;if(Math.hypot(r.u-e,(r.v-.1-t)*.85)<1.35)return i}return-1}wake(e){const t=this.list[e];t.awake||(t.awake=!0,this.awake+=1)}update(e,t){this.list.forEach((i,r)=>{i.awake&&i.bloomed<1&&(i.bloomed=Math.min(1,i.bloomed+e/26),this.growth.spread(i.place.u,i.place.v-.2,1.1+Et(0,1,i.bloomed)*1.7));const s=Oi(i.water.scale.x,i.awake?1.15:.7,1.2,e);if(i.water.scale.setScalar(s),i.fall<0){i.timer-=e;const o=(i.awake?1.15:2.6)/(1+t*.8),a=Math.max(.05,1-Math.max(0,i.timer)/o);i.drop.position.copy(i.mouth).setY(i.mouth.y-.04-a*.05),i.drop.scale.setScalar(a),i.timer<=0&&(i.fall=0,i.timer=o*(.92+r%3*.08))}else{i.fall+=e;const o=i.mouth.y-.09-.5*d3*i.fall*i.fall;if(i.drop.scale.set(.85,1.25,.85),i.drop.position.y=o,o<=i.pool.y+.05){i.fall=-1,i.ringAge=0,this.onLand(r,i.pool,i.awake);for(let a=0;a<(i.awake?7:3);a+=1){const l=Math.random()*Math.PI*2;this.particles.emit({x:i.pool.x,y:i.pool.y+.08,z:i.pool.z,vx:Math.cos(l)*.8,vy:1.5+Math.random(),vz:Math.sin(l)*.8,life:.42,size:.035,r:.7,g:.85,b:.9,lift:-9})}}}i.ringAge<1&&(i.ringAge=Math.min(1,i.ringAge+e*1.5),i.ring.scale.set(.3+i.ringAge*1.5,1,.3+i.ringAge*1.2),i.ringMaterial.opacity=(1-i.ringAge)*.6)})}}class m3{constructor(e,t,i){this.particles=i,this.list=[],this.found=0,this.clock=0;const r=Bi(e,71),s=(l,c)=>new ot({color:l,metalness:.85,roughness:c,bumpMap:r,bumpScale:1.2,envMapIntensity:1.6}),o=l=>{if(l==="penny"){const f=s(11036730,.45);return[new Ie(new Fn(.24,.24,.035,36),f),new Ie(new Xr(.225,.022,8,36).rotateX(Math.PI/2).translate(0,.016,0),f),new Ie(new un(.1,14,8).scale(1,.25,1.25).translate(0,.02,0),f)]}if(l==="marble"){const f=new Tl({color:9425112,roughness:.18,clearcoat:1,clearcoatRoughness:.18,transparent:!0,opacity:.6,envMapIntensity:3,bumpMap:r,bumpScale:.05}),p=new ot({color:14708794,roughness:.4,emissive:4199424,bumpMap:r,bumpScale:.3});return[new Ie(new un(.23,28,20).translate(0,.18,0),f),new Ie(new Vm(.075,.03,60,8,2,3).translate(0,.18,0),p)]}if(l==="key"){const f=s(9075288,.5),p=[new Ie(new Xr(.12,.03,10,24).rotateX(Math.PI/2).translate(-.26,.04,0),f),new Ie(new Fn(.03,.03,.5,10).rotateZ(Math.PI/2).translate(.1,.04,0),f)];for(const m of[.22,.32])p.push(new Ie(new ti(.05,.035,.13).translate(m,.04,.08),f));return p}if(l==="acorn"){const f=new ot({color:10119728,roughness:.4,bumpMap:r,bumpScale:.6}),p=new ot({color:6244912,roughness:.95,bumpMap:r,bumpScale:5});return[new Ie(new un(.17,20,14).scale(1,1.3,1).rotateZ(1.1).translate(.05,.16,0),f),new Ie(new un(.195,20,10,0,Math.PI*2,0,1.45).rotateZ(1.1).translate(.02,.17,0),p),new Ie(new Fn(.02,.025,.12,6).rotateZ(1.1).translate(-.2,.27,0),p)]}if(l==="thimble"){const f=s(13223611,.3),p=new ot({color:4216924,roughness:.25,bumpMap:r,bumpScale:.05});return[new Ie(new Fn(.17,.21,.36,24,1,!0).translate(0,.18,0),f),new Ie(new Xr(.17,.02,8,24).rotateX(Math.PI/2).translate(0,.36,0),f),new Ie(new Fn(.165,.165,.01,24).translate(0,.29,0),p)]}const c=new ot({color:6069444,roughness:.35,bumpMap:r,bumpScale:.4}),u=new ot({color:1714740,roughness:.9,bumpMap:r,bumpScale:.4}),h=[new Ie(new Fn(.22,.2,.05,32),c),new Ie(new Xr(.2,.028,10,32).rotateX(Math.PI/2).translate(0,.025,0),c)];for(const[f,p]of[[1,1],[-1,1],[1,-1],[-1,-1]])h.push(new Ie(new Fn(.025,.025,.012,10).translate(f*.055,.026,p*.055),u));return h},a=new R;for(const l of lM){const c=new Zt;for(const f of o(l.kind))f.castShadow=!0,f.receiveShadow=!0,c.add(f);const u=Ft(l.u,l.v,bl(l.u,l.v)+.04,new R),h=Os(l.u,l.v,.5,new R);h.y+=.35,h.normalize(),is(c.quaternion,h,tr(l.u,a)),c.position.copy(u),c.scale.setScalar(1.25),t.add(c),this.list.push({place:l,group:c,lift:0,found:!1,base:u,normal:h})}}reset(){this.found=0;for(const e of this.list)e.found=!1,e.lift=0}look(e,t){for(const i of this.list)if(!(i.found||Math.hypot(i.place.u-e,i.place.v-t)>1.05))return i.found=!0,this.found+=1,this.particles.burst(i.base.x,i.base.y+.2,i.base.z,26,1.2,1.4,.05,1,.85,.4,.4),i;return null}update(e){this.clock+=e;for(const t of this.list)t.lift=Oi(t.lift,t.found?1:0,1.6,e),t.group.position.copy(t.base).addScaledVector(t.normal,t.lift*.24+Math.sin(this.clock*1.2+t.place.u)*.012*t.lift),!t.found&&Math.random()<e*.55&&this.particles.emit({x:t.base.x+t.normal.x*.2,y:t.base.y+.2,z:t.base.z+t.normal.z*.3,vx:0,vy:.1,vz:0,life:.9,size:.16,r:1.1,g:.95,b:.6})}}const Bv=5,Ma=.34;function g3(){const n=[],e=[],t=[],i=[],r=[],s=(h,f,p,m,M,v,d,g)=>{n.push(h,f,p),e.push(m,M,v),t.push(d[0],d[1],d[2]),i.push(h*3,p*3+f),r.push(g)},o=[.12,.24,.05],a=[.92,.9,.86],l=[1,1,1],c=[1,.62,.08];for(const[h,f]of[[1,0],[0,1]]){const m=[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]];for(const[M,v]of m)s(h*.011*M,v*Ma,f*.011*M,f,.4,h,o,0)}for(let h=0;h<Bv;h+=1){const f=h/Bv*Math.PI*2,p=(m,M,v,d)=>s(Math.cos(f+M)*m,Ma+v,Math.sin(f+M)*m,Math.cos(f)*.2,1,Math.sin(f)*.2,d,1);p(.01,0,0,a),p(.105,.42,.018,a),p(.105,-.42,.018,a),p(.105,-.42,.018,a),p(.105,.42,.018,a),p(.15,0,.004,l)}for(let h=0;h<6;h+=1){const f=h/6*Math.PI*2,p=(h+1)/6*Math.PI*2;s(0,Ma+.05,0,0,1,0,c,0),s(Math.cos(p)*.034,Ma+.012,Math.sin(p)*.034,Math.cos(p),.5,Math.sin(p),c,0),s(Math.cos(f)*.034,Ma+.012,Math.sin(f)*.034,Math.cos(f),.5,Math.sin(f),c,0)}const u=new wt;return u.setAttribute("position",new Ze(n,3)),u.setAttribute("normal",new Ze(e,3)),u.setAttribute("color",new Ze(t,3)),u.setAttribute("uv",new Ze(i,2)),u.setAttribute("aFold",new Ze(r,1)),u}const Tf=[new De(1,1,1),new De(1,.6,.74),new De(.66,.74,1)];class v3{constructor(e,t,i,r){this.growth=i,this.open=new Float32Array(Yi.most),this.goal=new Float32Array(Yi.most),this.places=[],this.m=new mt,this.q=new Mi,this.at=new R,this.n=new R,this.f=new R,this.s=new R,this.opened=0,this.buds=0;const s=g3();this.shown=new zu(new Float32Array(Yi.most),1),this.shown.setUsage(iu),s.setAttribute("aOpen",this.shown);const o=new ot({vertexColors:!0,roughness:.6,side:en,bumpMap:Bi(e,15),bumpScale:.2,emissive:16777215,emissiveIntensity:.05});o.onBeforeCompile=a=>{a.uniforms.uTime=r.uTime,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute float aFold;
attribute float aOpen;
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float grown = smoothstep(0.0, 0.35, aOpen);
float opened = smoothstep(0.4, 1.0, aOpen);
float reach = length(transformed.xz) * aFold;
transformed.xz *= mix(1.0, mix(0.22, 1.0, opened), aFold);
transformed.y += (1.0 - opened) * reach * 0.95;
transformed *= grown;
transformed.xz += vec2(sin(uTime * 1.6 + instanceMatrix[3].x * 3.0), cos(uTime * 1.3 + instanceMatrix[3].y * 3.0)) * 0.06 * transformed.y;`)},this.mesh=new Ss(s,o,Yi.most),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!1,this.mesh.receiveShadow=!0,this.mesh.setColorAt(0,Tf[0]),t.add(this.mesh)}clear(){this.places=[],this.open.fill(0),this.goal.fill(0),this.mesh.count=0,this.opened=0,this.buds=0}plant(e,t,i,r,s){const o=this.places.length;if(o>=Yi.most)return null;for(let a=0;a<9;a+=1){const l=Math.random()*Math.PI*2,c=.45+Math.sqrt(Math.random())*(i-.45),u=e+Math.cos(l)*c,h=t+Math.sin(l)*c;if(this.growth.at(u,h)<.6||di.some(p=>Math.abs(p.u-u)<.6&&Math.abs(p.v-h)<.3)||this.places.some(p=>Math.abs(p.u-u)<Yi.gap&&Math.abs(p.v-h)<Yi.gap))continue;this.places.push({u,v:h}),Ft(u,h,Fs(u,h),this.at),Os(u,h,.5,this.n),this.n.y+=.45,is(this.q,this.n.normalize(),tr(u,this.f));const f=.9+Math.random()*.55;return this.mesh.setMatrixAt(o,this.m.compose(this.at,this.q,this.s.set(f,f,f))),this.mesh.setColorAt(o,Tf[s%Tf.length]),this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),this.mesh.count=o+1,this.open[o]=0,this.goal[o]=r?1:.36,r?this.opened+=1:this.buds+=1,this.at}return null}water(e){if(this.buds===0)return 0;let t=0;for(let i=0;i<this.places.length;i+=1)this.goal[i]<1&&Math.random()<e*.6&&(this.goal[i]=1,t+=1);return this.buds-=t,this.opened+=t,t}update(e){for(let t=0;t<this.places.length;t+=1)this.open[t]+=(this.goal[t]-this.open[t])*Math.min(1,e*1.9),this.shown.setX(t,this.open[t]);this.shown.needsUpdate=!0}visit(e){if(this.places.length===0)return!1;const t=Math.floor(Math.random()*this.places.length);if(this.open[t]<.8)return!1;const i=this.places[t];return Ft(i.u,i.v,Fs(i.u,i.v)+.42,e),!0}}const yp=new gn(128,5,3,501),io=(n,e)=>{const t=Math.max(0,Math.hypot(n,e-10)-26);return(yp.at(n*.012,e*.012)-.5)*Math.min(5,t*.12)-.05};function _3(n,e){const t=rr(90),i=Bi(n,91,32),r=xp(n,92),s=c3(n,93);s.repeat.set(3,2);const o=l3(n,94),a=new R,l={value:0},c={value:1},u=new Qo(260,260,64,64).rotateX(-Math.PI/2),h=u.attributes.position;for(let w=0;w<h.count;w+=1)h.setY(w,io(h.getX(w),h.getZ(w)));u.computeVertexNormals();const f=u3(n);f.repeat.set(26,26);const p=new Ie(u,new ot({map:f,bumpMap:f,bumpScale:2,roughness:1}));p.receiveShadow=!0,e.add(p);const m=new ot({color:9414768,map:s,bumpMap:i,bumpScale:2,roughness:1});for(let w=0;w<13;w+=1){const D=w/13*Math.PI*2+.2,Y=120+t()*45,X=new Ie(Pc(1,5,.35,w),m);X.scale.set(42+t()*30,12+t()*15,34+t()*20),X.position.set(Math.cos(D)*Y,-3,Math.sin(D)*Y),X.rotation.y=t()*6,e.add(X)}const M=new As,v=new De,d=new R;for(let w=0;w<8;w+=1){const D=t()*Math.PI*2;v.setRGB(.2+t()*.12,.34+t()*.14,.08+t()*.04),a.set(Math.cos(D)*.14*t(),0,Math.sin(D)*.14*t());const Y=new R(Math.cos(D)*.3,1,Math.sin(D)*.3).normalize();d.set(-Math.cos(D),.3,-Math.sin(D)).normalize(),ou(M,a.clone(),Y,d.clone(),.6+t()*.5,.024,-.35,v,2)}const g=new ot({vertexColors:!0,roughness:.85,side:en,bumpMap:i,bumpScale:.3});g.onBeforeCompile=w=>{w.uniforms.uTime=l,w.uniforms.uBlow=c,w.vertexShader=w.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;
uniform float uBlow;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vec3 rooted = instanceMatrix[3].xyz;
float gust = sin(uTime * 1.3 + rooted.x * 0.4 + rooted.z * 0.23) + 0.5 * sin(uTime * 2.7 + rooted.x);
transformed.xz += vec2(0.13, 0.05) * gust * uBlow * transformed.y * transformed.y;`)};const x=4200,y=new Ss(M.build(),g,x),T=new mt,E=new Mi,_=new R,S=new R(0,1,0),P=new De,b=new R;for(let w=0;w<x;w+=1){if(w%10<3){const Y=(t()*2-1)*23;Ft(Y,0,.2+t()*t()*3.5,a)}else{const Y=Math.sqrt(t())*34,X=t()*Math.PI*2;a.set(Math.cos(X)*Y,0,Ni*.45+Math.sin(X)*Y);const re=Math.hypot(a.x,a.z-Ni)-Ni;re>-3&&re<5&&(a.z+=9)}a.y=io(a.x,a.z)-.02;const D=(.55+t()*.75)*(Math.hypot(a.x,a.z-Ni)>Ni+4?1.9:1);T.compose(a,E.setFromAxisAngle(S,t()*6.3),_.set(D,D*(.7+t()*.6),D)),y.setMatrixAt(w,T),y.setColorAt(w,P.setRGB(.8+t()*.45,.85+t()*.3,.7+t()*.4))}y.receiveShadow=!0,y.frustumCulled=!1,e.add(y);const I=au([Ya(new Fn(.012,.012,.7,3,1,!0).translate(0,.35,0),5929524),Ya(new un(.05,6,4).scale(1,.6,1).translate(0,.72,0),15774760),...[0,1,2,3,4,5,6].map(w=>Ya(new fh(.05,5).scale(.8,1.6,1).translate(0,.1,0).rotateX(-1.4).rotateY(w/7*Math.PI*2).translate(0,.71,0),16052454))]),N=new Ss(I,new ot({vertexColors:!0,roughness:.7,side:en,bumpMap:i,bumpScale:.2}),1100);for(let w=0;w<1100;w+=1){const D=w>=260;if(D){const X=w%14,re=t()*Math.PI*2,ae=Math.sqrt(t())*4.5;a.set(-31+X*4.9+Math.cos(re)*ae*1.6,0,-9-X*7%19+Math.sin(re)*ae),N.setColorAt(w,X%3===0?P.setRGB(1,.5,.42):X%3===1?P.setRGB(1,1,1):P.setRGB(1,.86,.35))}else Ft((t()*2-1)*21,0,1.4+t()*12,a),N.setColorAt(w,P.setRGB(1,1,1));a.y=io(a.x,a.z);const Y=(.8+t()*.8)*(D?1.9:1);N.setMatrixAt(w,T.compose(a,E.setFromAxisAngle(S,t()*6.3),_.set(Y,Y,Y)))}N.receiveShadow=!0,N.frustumCulled=!1,e.add(N);const F=new ot({map:r,bumpMap:r,bumpScale:7,roughness:.95}),L=new ot({map:s,bumpMap:s,bumpScale:5,roughness:.85,color:14674112}),k=(w,D,Y)=>{const X=new Uy(w.map(([j,ue,U])=>new R(j,ue,U))),re=new wl(X,26,1,14),ae=re.attributes.position,te=new R;for(let j=0;j<ae.count;j+=1){const ue=Math.floor(j/15)/26;X.getPointAt(Math.min(1,ue),te),a.fromBufferAttribute(ae,j).sub(te);const U=1+Math.sin(j%15*1.7+ue*5)*.09;a.multiplyScalar((D+(Y-D)*Math.pow(ue,.7))*U).add(te),ae.setXYZ(j,a.x,a.y,a.z)}return re.computeVertexNormals(),re},W=new Zt;Ft(-24.3,0,.4,W.position).y=0,W.add(new Ie(k([[0,-.6,0],[-.2,4,-.2],[.3,9,-.4],[-.5,15,-1],[-1.5,22,-2]],2.5,.8),F)),W.add(new Ie(k([[.2,11,-.4],[2.6,13.6,.4],[6,15.2,.6],[10,15.6,1.4]],.85,.16),F)),W.add(new Ie(k([[0,13,-.6],[-2,16,2.4],[-3,18.5,5.5]],.7,.18),F));for(const[w,D]of[[2.6,1.6],[.8,3.4],[-2.4,2.6]])W.add(new Ie(k([[0,1.5,0],[w*.5,.5,D*.5],[w,-.2,D],[w*1.5,-.5,D*1.6]],.9,.2),F));[[-1,22,-2,6.2],[4,20.5,-3,4.6],[-6,19,1,5],[9.5,16.6,1.2,2.7],[6,17,.4,2.6],[-3,20,6.5,4.2],[12,15.8,1.6,1.7]].forEach(([w,D,Y,X],re)=>{const ae=new Ie(Pc(X,5,.75,re+3),L);ae.position.set(w,D,Y),ae.scale.y=.72,W.add(ae)}),W.traverse(w=>{w.castShadow=!0,w.receiveShadow=!0}),e.add(W);const V=new Zt,H=new ot({map:o,bumpMap:o,bumpScale:4,roughness:.92}),$=new ot({color:4012600,metalness:.7,roughness:.6,bumpMap:i,bumpScale:2});for(let w=0;w<6;w+=1){const D=new Ie(new ti(3.9+w%2*.14,1.94,4.3+w%2*.14,6,4,6),H),Y=D.geometry.attributes.position;for(let X=0;X<Y.count;X+=1)Y.setXYZ(X,Y.getX(X)+(yp.at(Y.getY(X)*.3+w,Y.getZ(X)*.3)-.5)*.18,Y.getY(X),Y.getZ(X)+(yp.at(Y.getX(X)*.3,Y.getY(X)*.3+w)-.5)*.18);D.geometry.computeVertexNormals(),D.position.y=.95+w*1.96,V.add(D)}const Q=new Ie(new ti(4.7,.5,5.1),H);Q.position.y=11.95;const de=new Ie(new un(1.35,30,22),H);de.position.y=13.6,V.add(Q,de);for(let w=0;w<9;w+=1){const D=new Ie(new Fn(.11,.11,9+Math.sin(w/8*Math.PI)*1.2,8),$);D.position.set(2.7+w*1.05,5,.6),V.add(D)}for(const w of[1.4,8.6]){const D=new Ie(new ti(9.4,.3,.2),$);D.position.set(6.7,w,.6),V.add(D)}Ft(24,0,-1.3,V.position).y=0,tr(24,a),V.rotation.y=-Math.atan2(a.z,a.x),V.traverse(w=>{w.castShadow=!0,w.receiveShadow=!0}),e.add(V);const Ce=new As;ou(Ce,new R,new R(0,-1,.25).normalize(),new R(0,.25,1).normalize(),.34,.15,.3,new De(.17,.33,.1),3);const ee=new Ss(Ce.build(),new ot({vertexColors:!0,roughness:.45,side:en,bumpMap:i,bumpScale:.4}),620);for(let w=0;w<620;w+=1){const D=Math.floor(t()*13),Y=21.8-D*.28-t()*t()*.6,X=2+D*37%11*.55,re=10.6-t()*X;Ft(Y+Math.sin(re*1.4+D)*.18,re,.32+t()*.22,a),Zm(Y,b);const ae=.7+t()*.8;T.compose(a,E.setFromAxisAngle(S,Math.atan2(b.x,b.z)+(t()-.5)*1.3),_.set(ae,ae,ae)),ee.setMatrixAt(w,T),ee.setColorAt(w,P.setRGB(.75+t()*.5,.8+t()*.4,.8))}ee.castShadow=!0,ee.receiveShadow=!0,ee.frustumCulled=!1,e.add(ee);const fe=[],Te=[];[[-34,40,1.1],[-12,58,1.3],[14,62,1],[36,44,1.2],[44,16,.9],[-46,14,1.1],[-26,-30,1.1],[-8,-46,1.2],[18,-38,.9],[38,-24,1.2],[58,52,1.4],[-60,50,1.5],[2,80,1.4],[30,78,1.2]].forEach(([w,D,Y],X)=>{const re=io(w,D)-.3;fe.push(new Fn(.5*Y,1*Y,8*Y,9).translate(w,re+4*Y,D));for(let ae=0;ae<5;ae+=1){const te=ae*2.4+X,j=(3.6-ae*.35)*Y;Te.push(Pc(j,3,.7,X*7+ae).scale(1,.85,1).translate(w+Math.cos(te)*2.3*Y,re+(8.5+ae*1.25)*Y,D+Math.sin(te)*2.3*Y))}});for(const[w,D,Y,X]of[[-50,34,34,70],[-44,-24,-14,-52],[6,-56,50,-30]])for(let re=0;re<=20;re+=1){const ae=w+(Y-w)*re/20+t(),te=D+(X-D)*re/20+t();Te.push(Pc(1.9+t()*.8,2,.7,re+60).scale(1.35,.85,1).translate(ae,io(ae,te)+.8,te))}const we=new Ie(au(fe),F),Oe=new Ie(au(Te),L);e.add(we,Oe);const tt=new As;for(let w=0;w<5;w+=1){const D=w*2.4,Y=new R(Math.cos(D)*.9,.5+w%3*.3,Math.sin(D)*.9).normalize(),X=new R(-Y.x*.6,1,-Y.z*.6).normalize();ou(tt,Y.clone().multiplyScalar(.1),Y,X,.75,.2,.3,new De(.2,.3,.09),1)}const Xe=new ot({vertexColors:!0,roughness:.7,side:en,bumpMap:i,bumpScale:.3});W.updateMatrixWorld(!0);const Je=[],Ke=[],oe=(w,D,Y)=>{const X=w.attributes.position,re=w.attributes.normal;for(let ae=0;ae<X.count;ae+=1){if(t()>Y)continue;const te=new R().fromBufferAttribute(X,ae);D&&te.applyMatrix4(D),Je.push(te),Ke.push(new R().fromBufferAttribute(re,ae))}};W.traverse(w=>{w instanceof Ie&&w.material===L&&oe(w.geometry,w.matrixWorld,.15)});const ge=Je.length;oe(Oe.geometry,null,.08);const ve=Je.map((w,D)=>({place:w,out:Ke[D],tree:D<ge}));for(let w=ve.length-1;w>0;w-=1){const D=Math.floor(t()*(w+1)),Y=ve[w];ve[w]=ve[D],ve[D]=Y}const me=new Ss(tt.build(),Xe,Je.length),Ee=new Mi;ve.forEach(({place:w,out:D,tree:Y},X)=>{E.setFromUnitVectors(S,D).multiply(Ee.setFromAxisAngle(S,t()*6.3));const re=Y?.8+t()*.7:1.3+t()*.9;me.setMatrixAt(X,T.compose(w,E,_.set(re,re,re)));const ae=.5+t()*.65;me.setColorAt(X,P.setRGB(ae*1.1,ae,ae*.8))}),me.receiveShadow=!0,me.frustumCulled=!1,e.add(me);const qe=new Zt,ke=new ot({map:o,color:16050902,bumpMap:o,bumpScale:1.5,roughness:.95}),ce=xp(n,95);ce.repeat.set(.4,.3);const Ne=new ot({map:ce,color:15124620,bumpMap:ce,bumpScale:5,roughness:1}),je=new Ie(new ti(13,6,8),ke);je.position.y=3;const z=new By([new he(-5.2,0),new he(5.2,0),new he(0,5.2)]),yt=new Ie(new Bm(z,{depth:14.4,bevelEnabled:!0,bevelSize:.3,bevelThickness:.3,bevelSegments:2}).translate(0,0,-7.2).rotateY(Math.PI/2),Ne);yt.position.y=5.7;const $e=new Ie(new ti(1.6,4,1.6),H);$e.position.set(4,10,0);const ft=new Ie(new ti(1.7,3.6,.2),new ot({map:r,color:8364200,bumpMap:r,bumpScale:2,roughness:.7}));ft.position.set(-1.2,1.8,4.04),qe.add(je,yt,$e,ft);const Se=new ot({color:3817544,roughness:.2,emissive:16754748,emissiveIntensity:0,bumpMap:i,bumpScale:.1});for(const w of[-4.2,1.4,4.4]){const D=new Ie(new ti(1.5,1.7,.2),Se);D.position.set(w,3.2,4.02),qe.add(D)}qe.position.set(-4,io(-4,-34)-.2,-34),qe.rotation.y=.25,e.add(qe);const dt=new ot({color:12085311,roughness:.85,bumpMap:i,bumpScale:2}),Ue=[[0,0],[.62,0],[.88,1.35],[1.02,1.35],[1.04,1.68],[.9,1.7],[.86,1.4],[.6,.2]].map(([w,D])=>new he(w,D)),Ye=new Gm(Ue,28),C=[[8.6,1.9,1,0],[10.4,1.6,.72,0],[-9.8,2.2,.9,1.45]];for(const[w,D,Y,X]of C){const re=new Ie(Ye,dt);Ft(w,0,D,re.position).y=X>0?.75:0,re.scale.setScalar(Y),re.rotation.set(X,w,0),re.castShadow=!0,re.receiveShadow=!0,e.add(re)}return{update(w,D,Y,X){const re=X==="high"?1:X==="medium"?.75:.35;y.count=Math.floor(x*re),N.count=Math.floor(1100*Math.min(1,re*1.3)),me.count=Math.floor(Je.length*(X==="low"?.4:1)),l.value+=w,c.value=Y,Se.emissiveIntensity=D*3.2}}}const Jt=352,Qn=136,oo=2*Ht/Jt,ao=rs/Qn,Hv=oo*ao;class x3{constructor(e){this.cover=new Float32Array(Jt*Qn),this.goal=new Float32Array(Jt*Qn),this.damp=new Float32Array(Jt*Qn),this.ragged=new Float32Array(Jt*Qn),this.reachable=new Uint8Array(Jt*Qn),this.cells=0,this.covered=0,this.bytes=new Uint8Array(Jt*Qn*4);const t=new gn(256,24,3,404),i={height:0,body:0,tone:0,warm:0,hollow:!1};for(let r=0;r<Qn;r+=1)for(let s=0;s<Jt;s+=1){const o=r*Jt+s,a=(s+.5)*oo-Ht,l=(r+.5)*ao;Dl(a,l,i),this.damp[o]=1-i.body*.75,this.ragged[o]=t.at(a*.06,l*.06),Math.abs(a)<=qo+.5&&l>=$m-.5&&l<=Xu+.3&&(this.reachable[o]=1,this.cells+=1);let c=0;for(const u of e){const h=Math.abs(a-u.u)+(this.ragged[o]-.5)*.5,f=l>u.v?Et(u.from+.5,u.from-.1,l)*.8:Et(u.v-3.4,u.v,l);c=Math.max(c,Et(l>u.v?.34:.75,.05,h)*f)}this.bytes[o*4+1]=Math.round(c*255),this.bytes[o*4+3]=255}this.texture=new Dm(this.bytes,Jt,Qn,Ui,Vn),this.texture.minFilter=An,this.texture.magFilter=An,this.texture.needsUpdate=!0}clear(){this.cover.fill(0),this.goal.fill(0);for(let e=0;e<this.cover.length;e+=1)this.bytes[e*4]=0;this.texture.needsUpdate=!0,this.covered=0}claim(e,t){const i=this.goal[e];return t<=i?0:(this.goal[e]=t,i<.5&&t>=.5&&this.reachable[e]===1?(this.covered+=1,1):0)}spread(e,t,i,r=1){const s=Qe(Math.floor((e-i*1.3+Ht)/oo),0,Jt-1),o=Qe(Math.ceil((e+i*1.3+Ht)/oo),0,Jt-1),a=Qe(Math.floor((t-i*1.3)/ao),0,Qn-1),l=Qe(Math.ceil((t+i*1.3)/ao),0,Qn-1);let c=0;for(let u=a;u<=l;u+=1)for(let h=s;h<=o;h+=1){const f=u*Jt+h,p=Math.hypot((h+.5)*oo-Ht-e,(u+.5)*ao-t),m=i*(.65+this.ragged[f]*.7);p<m&&(c+=this.claim(f,r*Et(m,m*.55,p)))}return c*Hv}seep(e){for(let t=0;t<e;t+=1){const i=1+Math.floor(Math.random()*(Jt-2)),s=(1+Math.floor(Math.random()*(Qn-2)))*Jt+i;if(this.cover[s]<.7||this.reachable[s]===0)continue;const a=Math.floor(Math.random()*4),l=a===0?s+1:a===1?s-1:a===2?s+Jt:s-Jt;this.reachable[l]===1&&this.claim(l,Math.min(1,this.goal[l]+.3*this.damp[l]))}}update(e,t){t>.2&&this.seep(Math.round(e*26e3*t));let i=!1;for(let r=0;r<this.cover.length;r+=1){const s=this.goal[r]-this.cover[r];s<=0||(this.cover[r]+=Math.min(s,e*(.3+this.damp[r]*1.1)),this.bytes[r*4]=this.cover[r]*255,i=!0)}i&&(this.texture.needsUpdate=!0)}at(e,t){const i=Qe(Math.floor((e+Ht)/oo),0,Jt-1),r=Qe(Math.floor(t/ao),0,Qn-1);return this.cover[r*Jt+i]}get share(){return this.covered/Math.max(1,this.cells)}get area(){return this.covered*Hv}}const y3="#f6f3e6",Af="rgba(16, 22, 12, 0.62)",M3="#b9e36a",bf="#9fd8e6",Rf="#ffcf7a";class S3{constructor(e){this.kit=e,this.p=new R,this.toward=new R,this.ctx=mh(e.hud.canvas)}clear(){this.ctx.clearRect(0,0,this.kit.hud.canvas.width,this.kit.hud.canvas.height)}draw(e,t,i){const r=this.kit.hud.layout();this.clear();const s=r.free,o=12,a=r.shape==="wide"?132:96,l=r.shape==="wide"?34:26,c=(r.objective?r.objective.right:r.inset.left)+o;let u=r.width-r.inset.right-o;for(const M of[r.pause,r.counters])M&&M.top+M.bottom<r.height&&(u=Math.min(u,M.left-o));let h=Qe(r.width/2-a/2,c,Math.max(c,u-a)),f=r.inset.top+o,p=u-c>=a;p&&r.objective&&r.shape!=="wide"&&(h=u-a),p||(h=s.right-a-o,f=s.top+6);const m=p||s.bottom-s.top>l+80?{left:h,top:f,right:h+a,bottom:f+l}:null;m&&this.arc(e,m),this.markers(t,i,s,m,o)}arc(e,t){const i=this.ctx,r=(t.left+t.right)/2,s=(t.right-t.left)/2-9,o=t.bottom-6,a=t.bottom-t.top-15,l=f=>[r-Math.cos(f*Math.PI)*s,o-Math.sin(f*Math.PI)*a];i.save(),i.lineCap="round";const c=(f,p,m,M)=>{i.beginPath();for(let v=0;v<=24;v+=1){const[d,g]=l(f+(p-f)*v/24);v===0?i.moveTo(d,g):i.lineTo(d,g)}i.strokeStyle=m,i.lineWidth=M,i.stroke()};c(0,1,Af,7),c(0,1,"rgba(246, 243, 230, 0.45)",2);for(const[f,p]of Yo)c(f/bs,p/bs,bf,3.5);const[u,h]=l(Qe(e,0,1));i.beginPath(),i.arc(u,h,7.5,0,Math.PI*2),i.fillStyle=Af,i.fill(),i.beginPath(),i.arc(u,h,5.5,0,Math.PI*2),i.fillStyle=e>.95?"#dfe6ff":Rf,i.fill(),i.restore()}markers(e,t,i,r,s){const{width:o,height:a}=this.kit.hud.layout(),l=13,c=i.left+l+s,u=i.right-l-s,h=i.top+l+s,f=i.bottom-l-s;if(u-c<60||f-h<40)return;const p=[];t.getWorldDirection(this.toward);for(const m of e){this.p.copy(m.at).sub(t.position);const M=this.p.dot(this.toward)<0;this.p.copy(m.at).project(t);let v=(this.p.x*.5+.5)*o,d=(.5-this.p.y*.5)*a;M&&(v=o-v,d=a-d);const g=!M&&v>c&&v<u&&d-34>h&&d-34<f;g&&(d-=34);const x=v,y=d;v=Qe(v,c,u),d=Qe(d,h,f),r&&v>r.left-l-4&&v<r.right+l+4&&d<r.bottom+l+13&&d>r.top-l-6&&(d=r.bottom+l+13),!p.some(([T,E])=>Math.hypot(T-v,E-d)<l*2+6)&&(p.push([v,d]),this.badge(v,d,l,m,g?null:Math.atan2(y-d,x-v)))}}badge(e,t,i,r,s){const o=this.ctx;if(o.save(),o.globalAlpha=r.strong?1:.72,o.translate(e,t),s!==null&&(o.save(),o.rotate(s),o.beginPath(),o.moveTo(i+7,0),o.lineTo(i-2,-7),o.lineTo(i-2,7),o.closePath(),o.fillStyle=r.kind==="drip"?bf:Rf,o.fill(),o.restore()),o.beginPath(),o.arc(0,0,i,0,Math.PI*2),o.fillStyle=Af,o.fill(),o.lineWidth=1.5,o.strokeStyle="rgba(246, 243, 230, 0.35)",o.stroke(),r.progress>0&&(o.beginPath(),o.arc(0,0,i,-Math.PI/2,-Math.PI/2+Math.PI*2*Qe(r.progress,0,1)),o.strokeStyle=M3,o.lineWidth=4,o.stroke()),r.kind==="drip")o.beginPath(),o.moveTo(0,-7.5),o.bezierCurveTo(3,-2.5,5.5,0,5.5,2.6),o.arc(0,2.6,5.5,0,Math.PI),o.bezierCurveTo(-5.5,0,-3,-2.5,0,-7.5),o.fillStyle=bf,o.fill();else{o.strokeStyle=y3,o.lineWidth=2.2,o.lineCap="round",o.lineJoin="round",o.beginPath(),o.moveTo(-8,6),o.lineTo(5,6),o.quadraticCurveTo(8,5,7.5,-1),o.stroke(),o.beginPath();for(let a=0;a<=26;a+=1){const l=a*.36,c=.6+a*.19,u=-2+Math.cos(l)*c,h=-.4+Math.sin(l)*c;a===0?o.moveTo(u,h):o.lineTo(u,h)}o.strokeStyle=Rf,o.lineWidth=1.8,o.stroke()}o.restore()}}const w3=[16777215,16769178,11127039,16762016,16777215,14221248];class E3{constructor(e,t,i,r){this.flowers=i,this.particles=r,this.butterflies=[],this.clock=0,this.step=new R,this.spot=new R,this.visiting=0;const s=f3(e),o=new Qo(.3,.36).rotateX(-Math.PI/2).translate(.15,0,0);for(const a of w3){const l=new ot({map:s,color:a,alphaTest:.5,side:en,roughness:.8,emissive:2236440,bumpMap:s,bumpScale:.3}),c=new Zt,u=new Ie(o,l),h=new Zt,f=new Ie(o,l);f.scale.x=-1,h.add(f);const p=new Ie(new hh(.018,.2,4,8).rotateX(Math.PI/2),new ot({color:3352863,roughness:.9,bumpMap:s,bumpScale:.2}));u.castShadow=!0,f.castShadow=!0,c.add(u,h,p),c.position.set(0,14,16),t.add(c),this.butterflies.push({group:c,left:h,right:u,to:new R(0,14,16),rest:0,phase:Math.random()*6,here:!1})}}reset(){this.visiting=0;for(const e of this.butterflies)e.group.position.set((Math.random()-.5)*30,14,16),e.to.copy(e.group.position),e.here=!1,e.rest=0}update(e,t,i,r,s,o,a){this.clock+=e;const l=i>.15||t>.93?0:Math.min(this.butterflies.length,Math.floor(this.flowers.opened/10));this.visiting=0,this.butterflies.forEach((h,f)=>{const p=f<l;p!==h.here&&(h.here=p,h.rest=0,p||h.to.set((f-2.5)*6,15,18));const m=h.to.distanceTo(h.group.position);let M=.5+Math.sin(this.clock*17+h.phase)*.75;if(m<.12)M=.75+Math.sin(this.clock*1.6+h.phase)*.55,h.rest-=e,p&&h.rest<=0&&(this.flowers.visit(this.spot)&&h.to.copy(this.spot),h.rest=3+Math.random()*6);else{this.step.copy(h.to).sub(h.group.position),this.step.x+=Math.sin(this.clock*2.3+h.phase)*m*.45,this.step.y+=Math.cos(this.clock*3.1+h.phase)*m*.4,this.step.z+=.35*Math.min(2,m);const v=Math.min(2.6,.5+m*.9),d=Math.min(m,v*e);h.group.rotation.y=Math.atan2(this.step.x,this.step.z),m<.4&&this.step.copy(h.to).sub(h.group.position),h.group.position.addScaledVector(this.step.normalize(),d)}h.right.rotation.z=M,h.left.rotation.z=-M,h.group.visible=p||m>.2,p&&(this.visiting+=1)});const c=this.particles,u=(1-r)*(1-i);if(Math.random()<e*11*u&&c.emit({x:a.x+(Math.random()-.5)*16,y:Math.max(.4,a.y+(Math.random()-.5)*9),z:a.z-Math.random()*9,vx:.16,vy:.04,vz:.05,life:6,size:.035,r:.55,g:.5,b:.36,lift:.01}),i>.1)for(let h=0;h<7;h+=1){if(Math.random()>e*26*i)continue;const f=s+(Math.random()-.5)*14,p=Math.random()<.4?9.4+Math.random()*2.2:o+(Math.random()-.5)*7;Ft(f,Math.max(.3,p),Fs(f,Math.max(.3,p))+.08,this.spot);for(let m=0;m<2;m+=1)c.emit({x:this.spot.x,y:this.spot.y,z:this.spot.z,vx:(Math.random()-.5)*1.1,vy:.9+Math.random()*.8,vz:Math.random()*.7,life:.3,size:.035,r:.5,g:.58,b:.62,lift:-8})}if(t>.9&&Math.random()<e*9*Math.min(1,(t-.9)*14)){const h=s+(Math.random()-.5)*18;Ft(h,1+Math.random()*8,.8+Math.random()*5,this.spot),c.emit({x:this.spot.x,y:this.spot.y,z:this.spot.z,vx:(Math.random()-.5)*.5,vy:.12,vz:(Math.random()-.5)*.5,life:3.5+Math.random()*2,size:.13,r:1.5,g:1.9,b:.45,lift:.02,drag:.1})}}}const Gv=10;function T3(n,e,t){const{map:i,bump:r}=a3(n),s=ii+1,o=new Float32Array(s*(ri+1)*3),a=new Float32Array(s*(ri+1)*2),l=[];for(let p=0;p<Gv;p+=1)l.push([]);const c=new R;for(let p=0;p<=ri;p+=1)for(let m=0;m<=ii;m+=1){const M=m/ii*2*Ht-Ht,v=p/ri*rs,d=p*s+m;Ft(M,v,Fs(M,v),c),o[d*3]=c.x,o[d*3+1]=c.y,o[d*3+2]=c.z,a[d*2]=m/ii,a[d*2+1]=p/ri,m<ii&&p<ri&&l[Math.floor(m/ii*Gv)].push(d,d+1,d+s,d+1,d+s+1,d+s)}const u=new wt;u.setAttribute("position",new nn(o,3)),u.setAttribute("uv",new nn(a,2)),u.setIndex(l.flat()),u.computeVertexNormals();const h=new ot({map:i,bumpMap:r,bumpScale:2.2,roughness:.93});h.onBeforeCompile=p=>{p.uniforms.uGrow=t.uGrow,p.uniforms.uFuzz=t.uFuzz,p.uniforms.uWet=t.uWet,p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRock;
varying vec3 vRockFace;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRock = position;
vRockFace = normal;`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uGrow;
uniform sampler2D uFuzz;
uniform float uWet;
varying vec3 vRock;
varying vec3 vRockFace;`).replace("#include <map_fragment>",`
vec3 rockFace = normalize(vRockFace);
vec3 flatFace = normalize(mix(normalize(vec3(-vRock.x, 0.0, 30.0 - vRock.z)), vec3(0.0, 1.0, 0.0), smoothstep(9.1, 9.9, vRock.y)));
float steep = smoothstep(0.12, 0.5, 1.0 - dot(rockFace, flatFace));
diffuseColor *= texture2D(map, vMapUv, steep * 4.0);
vec3 weight = pow(abs(rockFace), vec3(3.0));
weight /= weight.x + weight.y + weight.z;
float grit = texture2D(uFuzz, vRock.yz * 0.45).r * weight.x + texture2D(uFuzz, vRock.xz * 0.45).r * weight.y + texture2D(uFuzz, vRock.xy * 0.45).r * weight.z;
diffuseColor.rgb *= mix(1.0, 0.45 + grit * 1.1, 0.35 + steep * 0.65);
vec4 grown = texture2D(uGrow, vMapUv);
float fuzz = texture2D(uFuzz, vMapUv * vec2(38.0, 14.0)).r;
float mossy = smoothstep(0.22, 0.62, grown.r + (fuzz - 0.5) * 0.45);
vec3 felt = mix(vec3(0.022, 0.042, 0.010), vec3(0.085, 0.150, 0.026), fuzz);
diffuseColor.rgb = mix(diffuseColor.rgb, felt, mossy);
float soaked = clamp(max(grown.g, uWet * 0.75), 0.0, 1.0) * (1.0 - mossy);
diffuseColor.rgb *= 1.0 - soaked * 0.5;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(mix(roughnessFactor, 1.0, mossy), 0.3, soaked);`)};const f=new Ar;for(const p of l){const m=new wt;for(const v of["position","normal","uv"])m.setAttribute(v,u.getAttribute(v));m.setIndex(p),f.makeEmpty();for(const v of p)f.expandByPoint(c.fromArray(o,v*3));m.boundingSphere=f.getBoundingSphere(new ls);const M=new Ie(m,h);M.castShadow=!0,M.receiveShadow=!0,e.add(M)}}const uM=new De(.05,.085,.018),hM=new De(.3,.55,.1);function A3(n,e,t){const i=rr(n),r=new As,s=new R,o=new R,a=new De;for(let l=0;l<e;l+=1){const c=l*2.4+i()*.5,u=Math.sqrt((l+.4)/e);s.set(Math.cos(c)*u*.15,-.05,Math.sin(c)*u*.15),o.set(Math.cos(c)*u*.95,1,Math.sin(c)*u*.95).normalize(),a.copy(hM).multiplyScalar(.75+i()*.5),aM(r,s,o,t*(1.05-u*.35)*(.8+i()*.4),.036,uM,a)}return r.build()}function fM(n){const e=Bi(n,6,32);return new ot({vertexColors:!0,bumpMap:e,bumpScale:.6,roughness:.82,side:en})}class b3{constructor(e,t,i,r){this.growth=r,this.patches=[],this.lookIn=0;const s=.175,o=rr(77),a=[];for(let S=$m-.5;S<Xu+.45;S+=s)for(let P=-qo-.6;P<qo+.6;P+=s){const b=[P+(o()-.5)*s*1.3,S+(o()-.5)*s*1.3];di.some(I=>Math.abs(b[0]-I.u)<.5&&Math.abs(b[1]-I.v)<.22)||a.push(b)}for(let S=a.length-1;S>0;S-=1){const P=Math.floor(o()*(S+1)),b=a[S];a[S]=a[P],a[P]=b}const l=A3(5,9,.225),c=fM(e);c.onBeforeCompile=S=>{S.uniforms.uGrow=i.uGrow,S.uniforms.uTime=i.uTime,S.uniforms.uHeart=i.uHeart,S.uniforms.uWet=i.uWet,S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aCell;
uniform sampler2D uGrow;
uniform float uTime;
uniform vec4 uHeart;
varying float vNear;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float grown = texture2D(uGrow, aCell.xy).r;
float stands = smoothstep(aCell.z, aCell.z + 0.4, grown);
vec3 rooted = instanceMatrix[3].xyz;
vNear = 1.0 - smoothstep(0.3, uHeart.w, distance(rooted, uHeart.xyz));
transformed *= stands * (1.0 + vNear * 0.4);
transformed.xz += vec2(sin(uTime * 1.1 + rooted.x * 1.7 + rooted.y), cos(uTime * 0.9 + rooted.y * 2.1)) * 0.05 * transformed.y;`),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
uniform float uWet;
varying float vNear;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb *= (1.0 + vNear * 0.55) * mix(vec3(1.0), vec3(0.78, 0.98, 0.8), uWet);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.45, uWet);`)};const u=new gn(128,6,4,91),h=new mt,f=new Mi,p=new Mi,m=new R,M=new R,v=new R,d=new R,g=new De,x={height:0,body:0,tone:0,warm:0,hollow:!1},y=new R(0,1,0),T=16,E=3,_=[];for(let S=0;S<T*E;S+=1)_.push([]);for(const S of a){const P=Math.min(T-1,Math.max(0,Math.floor((S[0]+Ht)/(2*Ht)*T))),b=Math.min(E-1,Math.max(0,Math.floor(S[1]/(Xu+.5)*E)));_[b*T+P].push(S)}for(const S of _){if(S.length===0)continue;const P=new wt;for(const N of["position","normal","color","uv"])P.setAttribute(N,l.getAttribute(N));P.setIndex(l.getIndex());const b=new Float32Array(S.length*3),I=new Ss(P,c,S.length);I.receiveShadow=!0,S.forEach(([N,F],L)=>{Dl(N,F,x),Ft(N,F,Fs(N,F),m),Os(N,F,.1,M),M.y+=.22,M.normalize(),is(f,M,tr(N,v)),f.multiply(p.setFromAxisAngle(y,o()*Math.PI*2));const k=.75+o()*.6+(1-x.body)*.25;d.set(k*1.15,k*(.7+o()*.6),k*1.15),I.setMatrixAt(L,h.compose(m,f,d));const W=u.at(N*.12,F*.12);g.setRGB(.5+W*.85,.82+(W-.5)*.45,.7+(1-W)*.7).multiplyScalar(.85+o()*.3),I.setColorAt(L,g),b[L*3]=(N+Ht)/(2*Ht),b[L*3+1]=F/rs,b[L*3+2]=.1+o()*.45}),P.setAttribute("aCell",new zu(b,3)),I.computeBoundingSphere(),I.visible=!1,t.add(I),this.patches.push({mesh:I,spots:S})}}update(e,t){if(this.lookIn-=e,this.lookIn>0)return;this.lookIn=.15;const i=t==="high"?1:t==="medium"?.72:.42;for(const r of this.patches)r.mesh.visible=r.spots.some(([s,o])=>this.growth.at(s,o)>.02),r.mesh.count=Math.floor(r.spots.length*i)}}const ro=new R,Vv=new R,Wv=new R,Xv=new De;function dM(n,e,t,i,r,s){const o=rr(r),a=new As;for(let l=0;l<t;l+=1){const c=l*2.39996,u=1-(l+.5)/t,h=Math.sqrt(1-u*u);ro.set(Math.cos(c)*h,u,Math.sin(c)*h),!(s&&ro.z>.12)&&(Vv.set(ro.x*n,ro.y*e,ro.z*n).multiplyScalar(.9),Wv.copy(ro).add(R3.set((o()-.5)*.7,.25+(o()-.5)*.4,(o()-.5)*.7)).normalize(),Xv.copy(hM).multiplyScalar(.8+o()*.6+u*.35),aM(a,Vv,Wv,i*(.75+o()*.5),.034,uM,Xv))}return a.build()}const R3=new R;function pM(n,e,t,i,r){const o=new R(Math.sin(e),0,Math.cos(e)),a=new R(o.z,0,-o.x),l=new R,c=new R,u=new R;for(let h=1;h<=11;h+=1){const f=h/11;l.copy(o).multiplyScalar(t*f).setY(i*Math.sin(f*2.5)),c.set(0,1,0).addScaledVector(o,.3+f*.5).normalize();const p=t*.3*Math.sin(Math.PI*(.18+f*.8))+.02;for(const m of[-1,1])u.copy(a).multiplyScalar(m).addScaledVector(o,.45).normalize(),ou(n,l.clone(),u.clone(),c.clone(),p,p*.2,.35,r,2)}}class C3{constructor(e,t){this.group=new Zt,this.body=new Zt,this.stalks=[],this.eyes=[],this.forward=new R(1,0,0),this.normal=new R(0,0,1),this.want=new R,this.clock=0,this.puff=0,this.blinkIn=3;const i=fM(e),r=new Ie(dM(.5,.42,330,.24,21,!1),i);r.castShadow=!0,r.receiveShadow=!0,this.body.add(r);const s=new Ie(Ya(new un(.47,20,12).scale(1,.84,1),new De(.06,.1,.02)),i);this.body.add(s);const o=new ot({color:10766378,roughness:.5,bumpMap:Bi(e,7),bumpScale:.4}),a=new ot({color:14262858,roughness:.45,bumpMap:Bi(e,8),bumpScale:.4}),l=rr(12);for(let h=0;h<7;h+=1){const f=new Zt,p=h*2.4,m=.08+.2*Math.sqrt(h/7);f.position.set(Math.cos(p)*m,.36,Math.sin(p)*m-.06);const M=.34+l()*.22,v=new Ie(new Fn(.008,.012,M,5).translate(0,M/2,0),o),d=new Ie(new hh(.03,.05,4,8).rotateX(.7).translate(0,M+.02,.02),a);v.castShadow=!0,d.castShadow=!0,f.add(v,d),this.stalks.push(f),this.body.add(f)}const c=new Tl({color:1054476,roughness:.16,clearcoat:1,clearcoatRoughness:.12,envMapIntensity:4,bumpMap:Bi(e,9),bumpScale:.02}),u=new ot({color:16777215,emissive:16777215,emissiveIntensity:.8});for(const h of[-1,1]){const f=new Ie(new un(.088,18,14),c);f.position.set(h*.16,.36,.45);const p=new Ie(new un(.02,8,6),u);p.position.set(.028,.04,.066),f.add(p),this.eyes.push(f),this.body.add(f)}this.group.add(this.body),t.add(this.group)}swell(e){this.puff=Math.min(1,this.puff+e)}update(e,t,i,r,s,o){this.clock+=e,Ft(t,i,bl(t,i)+.02,this.group.position),Os(t,i,.5,this.want),this.normal.lerp(this.want,1-Math.exp(-e*6)).normalize(),s>.05&&this.forward.lerp(r,1-Math.exp(-e*5)).normalize(),is(this.group.quaternion,this.normal,this.forward),this.puff=Math.max(0,this.puff-e*1.4);const a=Math.sin(this.clock*1.7)*.02,l=o?0:Math.sin(this.clock*7)*.05*Math.min(1,s),c=Math.sin(Math.min(1,this.puff)*Math.PI)*.16;this.body.scale.set(1+a-l*.6+c,1-a+l+c,1+a+l*.8+c),this.stalks.forEach((u,h)=>{u.rotation.x=-Math.min(1,s/3)*.32+Math.sin(this.clock*1.9+h)*.07,u.rotation.z=Math.cos(this.clock*1.5+h*1.7)*.08}),this.blinkIn-=e,this.blinkIn<-.13&&(this.blinkIn=2.4+Math.random()*4);for(const u of this.eyes)u.scale.y=this.blinkIn<0?.12:1}}function P3(n,e){const t=new As,i=new De(.16,.34,.07);for(let M=0;M<7;M+=1)pM(t,M/7*Math.PI*2+M%2*.3,1.15+M%3*.2,.5+M%2*.18,i);const r=t.build(),s=new ot({vertexColors:!0,roughness:.7,side:en,bumpMap:Bi(n,14,32),bumpScale:.5}),o=rr(616),a=[],l={height:0,body:0,tone:0,warm:0,hollow:!1};for(let M=0;M<9e3&&a.length<34;M+=1){const v=(o()*2-1)*qo,d=.4+o()*8.2;Dl(v,d,l),!(l.body>.15||l.height>.1||Math.abs(v)<2&&d<5)&&(a.some(([g,x])=>Math.hypot(g-v,x-d)<2.4)||a.push([v,d,.45+o()*.5]))}const c=new Ss(r,s,a.length),u=new mt,h=new R,f=new R,p=new R,m=new Mi;a.forEach(([M,v,d],g)=>{Ft(M,v,Fs(M,v)+.04,h),Os(M,v,.5,f),f.y+=.5,is(m,f.normalize(),tr(M,p)),u.compose(h,m,p.set(d,d,d)),c.setMatrixAt(g,u)}),c.castShadow=!0,c.receiveShadow=!0,e.add(c)}const L3=`
attribute float aSize;
attribute vec4 aColor;
uniform float uScale;
varying vec4 vColor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vColor = aColor;
  gl_PointSize = min(aSize * uScale / max(0.1, -mv.z), uScale * 0.05);
  gl_Position = projectionMatrix * mv;
}`,I3=`
varying vec4 vColor;
void main() {
  float a = smoothstep(1.0, 0.0, length(gl_PointCoord - 0.5) * 2.0);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Sa=14;class N3{constructor(e,t){this.capacity=t,this.count=0,this.geometry=new wt,this.uniforms={uScale:{value:600}},this.data=new Float32Array(t*Sa),this.position=new nn(new Float32Array(t*3),3).setUsage(iu),this.colour=new nn(new Float32Array(t*4),4).setUsage(iu),this.size=new nn(new Float32Array(t),1).setUsage(iu),this.geometry.setAttribute("position",this.position),this.geometry.setAttribute("aColor",this.colour),this.geometry.setAttribute("aSize",this.size),this.geometry.setDrawRange(0,0);const i=new bn({vertexShader:L3,fragmentShader:I3,uniforms:this.uniforms,blending:Iu,depthWrite:!1,transparent:!0}),r=new oE(this.geometry,i);r.frustumCulled=!1,r.renderOrder=5,e.add(r)}emit(e){this.count>=this.capacity||(this.data.set([e.x,e.y,e.z,e.vx,e.vy,e.vz,e.life,e.life,e.size,e.r,e.g,e.b,e.lift??0,e.drag??0],this.count*Sa),this.count+=1)}burst(e,t,i,r,s,o,a,l,c,u,h=0){for(let f=0;f<r;f+=1){const p=Math.random()*Math.PI*2,m=Math.random()*2-1,M=Math.sqrt(1-m*m),v=s*(.35+Math.random()*.65);this.emit({x:e,y:t,z:i,vx:Math.cos(p)*M*v,vy:m*v,vz:Math.sin(p)*M*v,life:o*(.5+Math.random()*.5),size:a*(.6+Math.random()*.8),r:l,g:c,b:u,lift:h,drag:1.6})}}clear(){this.count=0}update(e,t,i){const r=this.data;let s=0;for(;s<this.count;){const o=s*Sa;if(r[o+6]-=e,r[o+6]<=0){this.count-=1,r.copyWithin(o,this.count*Sa,(this.count+1)*Sa);continue}const a=Math.max(0,1-r[o+13]*e);r[o+3]*=a,r[o+4]=r[o+4]*a+r[o+12]*e,r[o+5]*=a;for(let c=0;c<3;c+=1)r[o+c]+=r[o+3+c]*e;const l=r[o+6]/r[o+7];this.position.setXYZ(s,r[o],r[o+1],r[o+2]),this.colour.setXYZW(s,r[o+9],r[o+10],r[o+11],Math.min(1,l*2.5)*Math.min(1,(1-l)*6)),this.size.setX(s,r[o+8]),s+=1}this.geometry.setDrawRange(0,this.count),this.position.needsUpdate=!0,this.colour.needsUpdate=!0,this.size.needsUpdate=!0,this.uniforms.uScale.value=t/(2*Math.tan(i*Math.PI/360))}}const Dc=[{t:0,zenith:5929128,horizon:15777700,sun:16757370,power:1.6,ground:4868672,fill:1},{t:.09,zenith:6263756,horizon:16767406,sun:16764824,power:3.4,ground:6052414,fill:1.1},{t:.28,zenith:5017558,horizon:13952750,sun:16773334,power:3.3,ground:6053696,fill:.95},{t:.55,zenith:4491474,horizon:14412010,sun:16773852,power:3.3,ground:6053696,fill:.9},{t:.78,zenith:5933762,horizon:16309422,sun:16764550,power:4.2,ground:6970940,fill:1.05},{t:.9,zenith:5925544,horizon:16295017,sun:16752722,power:4.2,ground:5917240,fill:.85},{t:.96,zenith:3951232,horizon:14057334,sun:16742984,power:0,ground:3815488,fill:.75},{t:1,zenith:1845330,horizon:7169678,sun:11058416,power:1.25,ground:2764864,fill:.8}],D3=`
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(position, 1.0);
  gl_Position = p.xyww;
}`,U3=`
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
}`,F3=`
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
}`,O3=`
varying float vFade;
uniform float uRain;
uniform vec3 uTint;
void main() {
  gl_FragColor = vec4(uTint, vFade * uRain * 0.34);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function k3(n){let e=0;for(const[t,i]of Yo)e=Math.max(e,Et(t,t+5,n)*Et(i,i-6,n));return e}function z3(n){let e=0;for(const[t,i]of Yo)e=Math.max(e,Et(t-n3,t+2,n)*Et(i+6,i-4,n));return e}class B3{constructor(e,t){this.kit=e,this.scene=t,this.horizon=new De,this.rain=0,this.cloud=0,this.night=0,this.zenith=new De,this.sunColour=new De,this.ground=new De,this.grey=new De,this.uniforms={uZenith:{value:this.zenith},uHorizon:{value:this.horizon},uSunColor:{value:this.sunColour},uSun:{value:new R(1,0,0)},uMoon:{value:new R(-.42,.42,-.8).normalize()},uCloud:{value:0},uNight:{value:0},uBow:{value:0},uTime:{value:0}},this.rainUniforms={uTime:{value:0},uEye:{value:new R},uBox:{value:new R(18,15,18)},uRain:{value:0},uTint:{value:new De(.75,.82,.88)}},this.from=new R,this.dome=new Ie(new un(300,32,20),new bn({uniforms:this.uniforms,vertexShader:D3,fragmentShader:U3,side:Rn,depthWrite:!1})),this.dome.frustumCulled=!1,this.dome.renderOrder=1,t.add(this.dome),t.fog=new ku(16777215,.0075),this.sun=new gp(16777215,3),this.sun.castShadow=!0;const i=e.quality==="high"?2048:1024;this.sun.shadow.mapSize.set(i,i),this.sun.shadow.camera.near=1,this.sun.shadow.camera.far=90,this.sun.shadow.camera.left=-15,this.sun.shadow.camera.right=15,this.sun.shadow.camera.top=15,this.sun.shadow.camera.bottom=-15,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.05,t.add(this.sun,this.sun.target),this.fill=new Yy(16777215,4473924,1),t.add(this.fill);const r=1500,s=new Float32Array(r*6),o=new Float32Array(r*2);for(let l=0;l<r;l+=1){const c=[Math.random(),Math.random(),Math.random()];s.set(c,l*6),s.set(c,l*6+3),o[l*2+1]=1}const a=new wt;a.setAttribute("position",new nn(new Float32Array(r*6),3)),a.setAttribute("aSeed",new nn(s,3)),a.setAttribute("aEnd",new nn(o,1)),this.streaks=new rE(a,new bn({uniforms:this.rainUniforms,vertexShader:F3,fragmentShader:O3,transparent:!0,depthWrite:!1})),this.streaks.frustumCulled=!1,this.streaks.renderOrder=4,t.add(this.streaks),t.environment=this.reflections()}reflections(){const e=new Im,t=new un(20,24,16),i=t.attributes.position,r=new Float32Array(i.count*3);for(let c=0;c<i.count;c+=1){const u=i.getY(c)/20,h=Qe(u,0,1),f=Et(.05,-.15,u);r[c*3]=pt(pt(.85,.32,h),.16,f),r[c*3+1]=pt(pt(.88,.5,h),.18,f),r[c*3+2]=pt(pt(.86,.85,h),.1,f)}t.setAttribute("color",new nn(r,3)),e.add(new Ie(t,new _l({side:Rn,vertexColors:!0})));const s=new _l;s.color.setRGB(9,8,6.4);const o=new Ie(new un(2.6,16,12),s);o.position.set(6,10,11),e.add(o);const a=new Al(this.kit.renderer),l=a.fromScene(e,.03).texture;return a.dispose(),l}update(e,t,i,r){let s=0;for(;s<Dc.length-2&&e>=Dc[s+1].t;)s+=1;const o=Dc[s],a=Dc[s+1],l=Et(0,1,(e-o.t)/(a.t-o.t));this.zenith.set(o.zenith).lerp(this.grey.set(a.zenith),l),this.horizon.set(o.horizon).lerp(this.grey.set(a.horizon),l),this.sunColour.set(o.sun).lerp(this.grey.set(a.sun),l),this.ground.set(o.ground).lerp(this.grey.set(a.ground),l),this.rain=k3(e*bs),this.cloud=z3(e*bs),this.night=Et(.945,1,e);const c=this.cloud*.8;this.grey.setRGB(.36,.41,.47).multiplyScalar(1-this.night*.7),this.zenith.lerp(this.grey,c*.7),this.grey.setRGB(.62,.67,.7).multiplyScalar(1-this.night*.7),this.horizon.lerp(this.grey,c*.75);const u=Qe((e+.035)/.995,0,1)*Math.PI,h=Math.max(.02,Math.sin(u))*.92,f=Math.sqrt(1-h*h);this.uniforms.uSun.value.set(Math.cos(u)*f,h,(.9+Math.sin(u)*.1)*f).normalize(),this.from.copy(this.uniforms.uSun.value),this.from.y=Math.max(.16,this.from.y),e>.96&&this.from.set(-.35,.75,.75),this.from.normalize(),this.sun.target.position.copy(i),this.sun.position.copy(i).addScaledVector(this.from,45),this.sun.color.copy(this.sunColour),this.sun.intensity=pt(o.power,a.power,l)*(1-this.cloud*.8),this.fill.color.copy(this.zenith).lerp(this.horizon,.45),this.fill.groundColor.copy(this.ground),this.fill.intensity=pt(o.fill,a.fill,l)*(1+this.cloud*.15),this.scene.environmentIntensity=pt(.36,.14,this.night)*(1-this.cloud*.25),this.scene.fog instanceof ku&&(this.scene.fog.color.copy(this.horizon),this.scene.fog.density=pt(.0075,.013,Math.max(this.rain,Et(.08,0,e)*.45))),this.uniforms.uCloud.value=this.cloud,this.uniforms.uNight.value=this.night;const p=Yo[Yo.length-1],m=e*bs;this.uniforms.uBow.value=Et(p[0]+8,p[0]+16,m)*Et(p[1]+18,p[1]+6,m),this.uniforms.uTime.value+=t,this.dome.position.copy(r.position),this.rainUniforms.uTime.value+=t,this.rainUniforms.uEye.value.copy(r.position),this.rainUniforms.uRain.value=this.rain,this.streaks.visible=this.rain>.01}}function H3(){const i=[],r=[],s=[];for(let a=0;a<=120;a+=1){const l=a/120,c=l*3.1*Math.PI*2,u=Math.exp((l-1)*2.75),h=.27*u,f=.215*u+.004,p=(1-u)*.2;for(let m=0;m<=16;m+=1){const M=m/16*Math.PI*2,v=h+Math.cos(M)*f;if(i.push(Math.sin(M)*f*.92+p,Math.cos(c)*v,Math.sin(c)*v),r.push(l*3.1*1.2,m/16),a<120&&m<16){const d=a*17+m;s.push(d,d+16+1,d+1,d+1,d+16+1,d+16+2)}}}const o=new wt;return o.setAttribute("position",new Ze(i,3)),o.setAttribute("uv",new Ze(r,2)),o.setIndex(s),o.computeVertexNormals(),o}function G3(){const n=new un(1,28,16),e=n.attributes.position;for(let t=0;t<e.count;t+=1){const i=e.getX(t),r=e.getY(t),s=e.getZ(t),o=s<0?1+s*.75:1,a=Math.max(0,s-.45);e.setXYZ(t,i*.17*o*(1-a*.35),Math.max(-.02,r*.13*o+.07)+a*a*.75,s*.62)}return n.computeVertexNormals(),n}const V3=new R(0,-1,0);class W3{constructor(e,t,i){this.growth=i,this.group=new Zt,this.at=new R,this.u=xa[0][0],this.v=xa[0][1],this.mood="walking",this.sheltered=0,this.progress=0,this.soft=new Zt,this.horns=[],this.stop=1,this.timer=pr.first,this.clock=0,this.tucked=0,this.forward=new R(1,0,0),this.normal=new R(0,0,1),this.heading=new R(1,0,0),this.scratch=new R,this.canopies=[],this.used=0;const r=Bi(e,41,32),s=new Tl({color:11112304,roughness:.42,clearcoat:.5,clearcoatRoughness:.35,bumpMap:r,bumpScale:1.6}),o=new ot({color:1577485,roughness:.15,bumpMap:r,bumpScale:.02}),a=new Ie(G3(),s);a.castShadow=!0,a.receiveShadow=!0,this.soft.add(a);for(const[p,m,M,v]of[[.06,.24,.026,.5],[-.06,.24,.026,.5],[.05,.08,.014,1.5],[-.05,.08,.014,1.5]]){const d=new Zt,g=m<.1;d.position.set(p,g?.13:.27,g?.6:.55);const x=new Ie(new Fn(M*.55,M*.9,m,7).translate(0,m/2,0),s);x.castShadow=!0;const y=new Ie(new un(M,10,8).translate(0,m,0),g?s:o);d.add(x,y),d.rotation.set(v,0,-Math.sign(p)*.35),this.horns.push(d),this.soft.add(d)}this.shell=new Ie(H3(),new Tl({map:h3(e),roughness:.38,clearcoat:.6,clearcoatRoughness:.3,bumpMap:r,bumpScale:.8,side:en})),this.shell.castShadow=!0,this.shell.receiveShadow=!0,this.shell.position.set(-.05,.46,-.12),this.shell.rotation.set(-.25,.15,.95),this.group.add(this.soft,this.shell),this.group.scale.setScalar(1.15),t.add(this.group);const l=new ot({vertexColors:!0,roughness:.8,side:en,bumpMap:r,bumpScale:.5}),c=new As,u=new De(.2,.42,.08);for(const p of[-1.15,-2,1.15,2,3.1,.35])pM(c,p,p===.35?.7:1.05,.42,u);const h=au([dM(1.05,1.15,760,.26,88,!0),c.build().translate(0,.95,-.35)]),f=rr(4);for(let p=0;p<14;p+=1){const m=new Zt,M=new Ie(h,l);M.castShadow=!0,M.receiveShadow=!0,M.rotation.y=(f()-.5)*.3,m.add(M),m.visible=!1,t.add(m),this.canopies.push({mesh:m,size:0,goal:0})}}reset(){[this.u,this.v]=xa[0],this.stop=1,this.mood="walking",this.timer=pr.first,this.sheltered=0,this.progress=0,this.tucked=0,this.used=0;for(const e of this.canopies)e.size=0,e.goal=0,e.mesh.visible=!1}shelter(e){this.mood="napping",this.timer=e,this.progress=0,this.sheltered+=1;const t=this.canopies[this.used%this.canopies.length];this.used+=1,t.size=0,t.goal=1;const i=this.v+.42;Ft(this.u,i,bl(this.u,i)-.1,t.mesh.position),Os(this.u,this.v,.5,this.scratch),is(t.mesh.quaternion,this.scratch,V3),t.mesh.scale.setScalar(.001),t.mesh.visible=!0}update(e,t){this.clock+=e,this.timer-=e;let i=0;if(this.mood==="walking"){const[a,l]=xa[this.stop%xa.length],c=a-this.u,u=l-this.v,h=Math.hypot(c,u);if(h<.2)this.stop+=1;else{const f=Qe(this.growth.at(this.u,this.v)*1.4,0,1);i=(pr.stone+(pr.moss-pr.stone)*f)*(.75+.25*Math.sin(this.clock*3));const p=Math.sin(this.clock*.35)*.6,m=Math.atan2(u,c)+p*Math.min(1,h/3);this.u+=Math.cos(m)*i*e,this.v=Qe(this.v+Math.sin(m)*i*e,1,8.6),tr(this.u,this.heading).multiplyScalar(Math.cos(m)),Km(this.u,this.v,this.scratch),this.heading.y+=Math.sin(m),this.heading.addScaledVector(this.scratch,-this.heading.dot(this.scratch)).normalize()}this.timer<=0&&(this.mood="wanting",this.timer=55)}else this.mood==="wanting"?this.timer<=0&&!t&&(this.mood="resting",this.timer=12):this.timer<=0&&!(t&&this.mood==="napping")&&(this.mood="walking",this.timer=pr.again,this.stop+=1);const r=this.mood==="napping"||this.mood==="resting";this.tucked=Oi(this.tucked,r?1:this.mood==="wanting"?.3:0,2.2,e),this.forward.lerp(this.heading,1-Math.exp(-e*1.6)).normalize(),Os(this.u,this.v,.5,this.scratch),this.normal.lerp(this.scratch,1-Math.exp(-e*3)).normalize(),Ft(this.u,this.v,bl(this.u,this.v)+.03+this.growth.at(this.u,this.v)*.14,this.at),this.group.position.copy(this.at),is(this.group.quaternion,this.normal,this.forward);const s=Math.sin(this.clock*3)*.045*Math.min(1,i*3),o=1-this.tucked*.62;this.soft.scale.set(1-s,o,(1+s)*o),this.shell.position.y=.46-this.tucked*.1+Math.sin(this.clock*1.4)*.006,this.horns.forEach((a,l)=>{const c=Math.sin(this.clock*(.9+l*.13)+l*2);a.scale.y=Math.max(.1,1-this.tucked*.95+c*.06),a.rotation.x=(l<2?.45:1.4)+c*.12});for(const a of this.canopies)a.mesh.visible&&(a.size=Oi(a.size,a.goal,2.4,e),a.mesh.scale.setScalar(Math.max(.001,a.size)))}}const qv=1.22;class X3{constructor(e){this.camera=e,this.yaw=.55,this.distance=7.4,this.focus=new R,this.over=0,this.tilt=0,this.lead=1,this.quiet=9,this.near=7.4,this.at=new R,this.n=new R,this.along=new R,this.out=new R,this.look=new R}reset(e){this.yaw=e,this.tilt=0,this.lead=Math.sign(e)||1,this.quiet=9,this.over=0}turn(e,t){(e!==0||t!==0)&&(this.quiet=0),this.yaw=Qe(this.yaw+e,-qv,qv),this.tilt=Qe(this.tilt-t,-.6,.85)}update(e,t,i,r,s){this.quiet+=e,Math.abs(r)>.35&&(this.lead=Math.sign(r)),this.quiet>3&&Math.abs(r)>.2&&(this.yaw=Oi(this.yaw,this.lead*.62,.55,e)),Km(t,i,this.n),this.over=s?Qe(this.n.y,0,1):Oi(this.over,Qe(this.n.y,0,1),2.4,e),Ft(t,i,bl(t,i)+.45,this.at),s?this.focus.copy(this.at):this.focus.lerp(this.at,1-Math.exp(-e*5)),tr(t,this.along),Zm(t,this.out);const o=this.distance*(this.camera.aspect<.8?1.3:1);this.near=s?o:Oi(this.near,o,1.5,e);const a=Qe(.1+this.over*.42+this.tilt,-.45,1.25),l=Math.cos(a)*this.near,c=Qe(-Math.sin(this.yaw)*l,-21-t,21-t),u=this.camera.position;u.copy(this.focus).addScaledVector(this.out,Math.max(1.8,Math.cos(this.yaw)*l)).addScaledVector(this.along,c),u.y=Math.max(1.5,this.focus.y+Math.sin(a)*this.near),this.look.copy(this.focus).addScaledVector(this.along,Math.sin(this.yaw)*1.5*Math.min(1,this.camera.aspect*.7)),this.look.y+=.55-this.over*.2,this.camera.lookAt(this.look)}}const q3={name:"HoldGlints",uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform sampler2D tDiffuse; varying vec2 vUv; void main() { gl_FragColor = clamp(texture2D(tDiffuse, vUv), 0.0, 5.0); }"};function Y3(n){const e=new Im,t=new gi(50,16/9,.1,700);n.renderer.toneMappingExposure=1.02;const i=new x3(di),r={uGrow:{value:i.texture},uFuzz:{value:Bi(n,3,32)},uTime:{value:0},uWet:{value:0},uHeart:{value:new Nt(0,0,0,1.7)}},s=new B3(n,e);T3(n,e,r);const o=new b3(n,e,r,i);P3(n,e);const a=_3(n,e),l=new N3(e,900),c=new v3(n,e,i,r),u=new C3(n,e),h=new W3(n,e,i),f=new m3(n,e,l),p=new E3(n,e,c,l),m=e3(n),M=new S3(n),v=new X3(t);let d=Lc.u,g=Lc.v,x=0,y=0,T=0,E=0,_=_a.start,S=0,P=0,b=0,I=!1,N=0,F=!1,L=0,k=!1,W=0,G=0,V=!1,H=!1,$=0,Q="";const de=new R,Ce=new R,ee=new R,fe=new he,Te={at:new R,kind:"snail",progress:0,strong:!0},pe=new p3(n,e,i,l,(ce,Ne,je)=>{ee.copy(Ne).sub(t.position);const z=ee.length();Ce.set(1,0,0).applyQuaternion(t.quaternion),m.drip(ce,Qe(1.25-z/19,0,1),ee.dot(Ce)/Math.max(1,z),je)}),we=pe.list.map(ce=>({at:ce.pool,kind:"drip",progress:0,strong:!1})),Oe=(ce,Ne,je,z)=>ce.device==="touch"?Ne:ce.device==="gamepad"?z:je,tt=(ce,Ne)=>{n.hud.say(ce,Ne),G=Ne},Xe=()=>{i.clear(),c.clear(),pe.reset(),f.reset(),h.reset(),p.reset(),l.clear(),x=0,y=0,H=!1,m.hum(0)},Je=()=>Math.round(i.area*ya.area+c.opened*ya.flower+pe.awake*ya.drip+h.sheltered*ya.shelter+f.found*ya.find),Ke=(ce,Ne)=>{r.uTime.value+=ce,o.update(ce,n.quality),r.uWet.value=Oi(r.uWet.value,s.rain,s.rain>r.uWet.value?.6:.09,ce),i.update(ce,s.rain),s.rain>.35&&c.water(ce),c.update(ce),pe.update(ce,s.rain),f.update(ce),h.update(ce,E>.86),tr(d,de).multiplyScalar(x),Km(d,g,Ce),ee.set(Ce.x,Ce.y,Ce.z).cross(tr(d,de)).normalize(),de.multiplyScalar(x).addScaledVector(ee,y).addScaledVector(Ce,.25).normalize(),u.update(ce,d,g,de,Ne,n.reducedMotion),r.uHeart.value.set(u.group.position.x,u.group.position.y,u.group.position.z,1.7),s.update(E,ce,v.focus,t),p.update(ce,E,s.rain,s.night,d,g,t.position),a.update(ce,s.night,.7+s.cloud*.9,n.quality),m.update(ce,{day:E,rain:s.rain,night:s.night,fullness:pe.awake/di.length,spreading:S}),n.renderer.getDrawingBufferSize(fe),l.update(ce,fe.y,t.fov)},oe=()=>{Xe(),d=1.4,g=4.6;for(const[ce,Ne,je]of[[0,3,1.7],[1.4,4.6,1.9],[3.2,3.6,2.1],[5,3,1.9],[-1.8,4.4,1.5],[6.8,4.4,1.5],[2.6,6.4,1.6],[8.4,5.2,1.2],[-3.6,5.2,1.1]])i.spread(ce,Ne,je);for(let ce=0;ce<200;ce+=1)i.update(.05,0);for(let ce=0;ce<90;ce+=1)c.plant(1+(Math.random()-.3)*8,4+(Math.random()-.5)*3.5,2,!0,ce%2);E=.1,v.reset(.75),v.distance=7,v.update(0,d,g,0,!0)};let ge=null,ve="";const me=ce=>{if(n.quality==="low"){ce.render(e,t);return}ce.getDrawingBufferSize(fe),ge||(ge=new KR(ce,new zn(fe.x,fe.y,{type:kn,samples:n.quality==="high"?4:2})),ge.setPixelRatio(1),ge.addPass(new ZR(e,t)),ge.addPass(new oM(q3)),ge.addPass(new Xo(new he(fe.x/2,fe.y/2),.2,.6,1)),ge.addPass(new QR));const Ne=`${fe.x}x${fe.y}`;Ne!==ve&&(ve=Ne,ge.setSize(fe.x,fe.y)),ge.render()},Ee=ce=>{G>0||(W===0&&T>7?(W=1,tt("Moss moves fast through moss and slowly over bare stone. The drop marks point to the drips.",7)):W===1&&pe.awake>0&&c.buds+c.opened===0&&s.rain<.2&&T>24?(W=2,tt(`${Oe(ce,"Hold Bloom","Hold the left mouse button or F","Hold the right trigger")} to set buds. They open when it rains.`,6)):I&&_<.02&&(I=!1,tt("You are dry, so you creep slowly. A drip or a shower will put that right.",5)))},qe=()=>{H=!0,V=!1,N=Math.max(N,Je()),m.hum(0),M.clear();const ce=Math.round(i.share*100),Ne=h.sheltered>0&&c.opened>0?"The snail is asleep, the flowers have closed over their dew, and the wall is a little greener than it was.":h.sheltered>0?"The snail is asleep under your leaves, and the wall is a little greener than it was.":c.opened>0?"Your flowers hold the last of the light, and the wall is a little greener than it was.":"The stone gives back the warmth of the day. There is no hurry. Moss has all the time there is.";n.end({won:!0,title:"Dusk settles on the wall",reason:Ne,results:[{label:"Wall grown over",value:`${ce}%`},{label:"Drips reached",value:`${pe.awake}/${di.length}`},{label:"Flowers opened",value:String(c.opened)},{label:"Snail sheltered",value:String(h.sheltered)},{label:"Lost things found",value:`${f.found}/${lM.length}`},{label:"Butterflies drawn",value:String(Math.min(6,Math.floor(c.opened/10)))}]})},ke={scene:e,camera:t,render:me,start(){Xe(),d=Lc.u,g=Lc.v,T=0,E=0,_=_a.start,S=0,P=0,b=0,I=!0,N=0,F=!1,L=0,k=!1,W=0,Q="",V=!0,r.uWet.value=0,i.spread(d,g,1.5);for(let ce=0;ce<60;ce+=1)i.update(.05,0);v.distance=7.4,v.reset(.5),v.update(0,d,g,0,!0),tt("First light. You are a patch of moss. Creep over the stone toward the drip.",6)},update(ce,Ne){if(!V)return;T+=ce,E=Qe(T/bs,0,1),G=Math.max(0,G-ce),v.turn(Ne.look.x,Ne.look.y);const je=v.yaw*v.over,z=Ne.move.x*Math.cos(je)+Ne.move.y*Math.sin(je),yt=Ne.move.y*Math.cos(je)-Ne.move.x*Math.sin(je),$e=Math.min(1,Math.hypot(z,yt)),ft=$e>.05?i.at(d+z/$e*1.3,g+yt/$e*1.3):1,Se=Qe((ft-.35)*2.6,0,1),dt=(_>.01?Ic.stone:Ic.dry)+s.rain*Ic.rain,Ue=dt+(Ic.moss-dt)*Se;x=Oi(x,z*Ue,5,ce),y=Oi(y,yt*Ue,5,ce),d=Qe(d+x*ce,-qo,qo),g=Qe(g+y*ce,$m,Xu);const Ye=Math.hypot(x,y),C=i.spread(d,g,_>.01?1.12:.9);_=Qe(_-C*_a.perArea+s.rain*_a.rain*ce,0,1),_>.25&&(I=!0),S=Oi(S,Qe(Ye*(1-Se)/1.2,0,1),6,ce);const w=pe.near(d,g);if(w>=0){const j=pe.list[w];if(_=Math.min(1,_+_a.drip*ce),!j.awake&&(j.drunk=Math.min(1,j.drunk+ce/1.1),j.drunk>=1)){pe.wake(w),u.swell(1),m.play("wake"),l.burst(j.pool.x,j.pool.y+.3,j.pool.z,40,1.9,1.6,.06,.7,1,.75,-.6);const ue=di.length-pe.awake;tt(ue===0?"Every drip on the wall runs into you now.":pe.awake===1?"The drip is yours, and moss will spread around it. There are more along the wall.":`Another drip. ${ue} still to find.`,5)}}P=Math.max(0,P-ce);const D=s.rain>.35;if(Ne.held("primary")&&P<=0){P=D?Yi.every:Yi.every*2.2;const j=c.plant(d,g,Yi.reach,D,L);j?(u.swell(.25),m.play(D?"bloom":"bud"),l.emit({x:j.x,y:j.y+.3,z:j.z,vx:0,vy:.3,vz:.1,life:.9,size:.09,r:1,g:.95,b:.8})):Ne.pressed("primary")&&tt("The moss is full of flowers here. Creep on and bloom somewhere new.",3)}const Y=Math.hypot(h.u-d,h.v-g),X=Y<pr.reach&&h.mood!=="napping";X&&Ne.held("use")?(b=Math.min(1,b+ce/pr.hold),i.spread(h.u,h.v,.5+b*.9),b>=1&&(b=0,h.shelter(pr.nap),i.spread(h.u,h.v,1.9),u.swell(1),m.play("shelter"),l.burst(h.at.x,h.at.y+.6,h.at.z,34,1.5,1.6,.06,1,.9,.5,.3),tt(E>.86?"The snail is in for the night.":h.sheltered===1?"The snail tucks in under your leaves. It will wander on when it has rested.":"The snail knows you now. It tucks straight in.",5))):b=Math.max(0,b-ce*2),Ne.pressed("use")&&!X&&G<=1&&tt(h.mood==="napping"?"The snail is already asleep.":"The snail is not close enough. The honey mark shows where it is.",3),m.hum(b),Te.at.copy(h.at),Te.at.y+=.7,Te.progress=b,Te.strong=h.mood==="wanting"||X;const re=f.look(d,g);re&&(u.swell(.8),m.play("find"),tt(re.place.line,5)),D&&!F&&(m.play("rain"),tt(`Rain. ${Oe(Ne,"Hold Bloom","Hold the left mouse button or F","Hold the right trigger")} and move to open tiny flowers.`,6)),!D&&F&&(L+=1,tt(L===Yo.length?"The last shower passes, with a rainbow behind it.":"The rain moves on. Everything shines.",4)),F=D,!k&&E>.88&&(k=!0,m.play("dusk"),tt(h.mood==="napping"?"The light is going. Stay where you like best.":"The light is going. The snail would like somewhere to sleep.",6)),Ee(Ne),v.update(ce,d,g,Qe(x/2,-1,1),!1),Ke(ce,Ye);const ae=h.mood==="wanting"&&(Y<9||pe.awake===di.length||E>.86)?X?`${Oe(Ne,"Hold Shelter","Hold E","Hold X")} to cover the snail`:"The snail wants shelter":D?"It is raining: bloom":pe.awake<di.length?"Spread toward the drips":E>.86?"Rest as the light goes":"Spread, bloom, wander";ae!==Q&&(Q=ae,n.hud.objective(ae)),n.hud.meter("water","Water",_),n.hud.counter("drips","Drips",`${pe.awake}/${di.length}`),n.hud.counter("flowers","Flowers",String(c.opened)),n.hud.counter("wall","Wall",`${Math.round(i.share*100)}%`);const te=pe.list.map((j,ue)=>(we[ue].progress=j.awake?0:j.drunk,we[ue])).filter((j,ue)=>!pe.list[ue].awake).sort((j,ue)=>j.at.distanceToSquared(u.group.position)-ue.at.distanceToSquared(u.group.position)).slice(0,2);te.length>0&&(te[0].strong=!0),te.length>1&&(te[1].strong=!1),M.draw(E,h.mood==="napping"?te:[Te,...te],t),N=Math.max(N,Je()),T>=bs&&qe()},idle(ce){$+=ce,S=0,x=0,y=0,H?v.distance=Math.min(12,v.distance+ce*.35):(v.yaw=.75+Math.sin($*.09)*.14,E=.1+Math.sin($*.05)*.02),v.update(ce,d,g,0,!1),Ke(ce,0)},snapshot(){return{score:N,progress:E*(V||H?1:0),health:1,stats:{water:Math.round(_*100)/100,dripsReached:pe.awake,flowersOpened:c.opened,buds:c.buds,snailSheltered:h.sheltered,thingsFound:f.found,wallCovered:Math.round(i.share*1e3)/1e3,butterflies:p.visiting,raining:s.rain>.35?1:0,along:Math.round(d*100)/100,height:Math.round(g*100)/100,snailAlong:Math.round(h.u*100)/100,snailHeight:Math.round(h.v*100)/100,daySeconds:Math.round(T)}}}};return oe(),ke}const $3={title:"Moss",tagline:"One day on an old stone wall",briefing:"You are a patch of moss. Spread slowly toward the drips, bloom tiny flowers when it rains, and shelter a snail. The day runs from dawn to dusk, and nothing can go wrong.",theme:{accent:"#a9d65c",ink:"#f6f3e6",surface:"#141a10"},actions:{primary:"Bloom",use:"Shelter"},setup:Y3},K3=["primary","secondary","jump","dash","use"],Yv=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],$v={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},Uc={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},Z3={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},Cf=56,J3=.16;class Q3{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,Cf);this.stickVector={x:s/a*(l/Cf),y:-o/a*(l/Cf)};const c=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-c.left,y:this.stickOrigin.y-c.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var f,p;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const m of t)Uc[m]&&a.add(Uc[m]);for(const m of this.tapped)Uc[m]&&a.add(Uc[m]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let c=!1;for(const m of l){if(!m||!m.connected)continue;const M=T=>Math.abs(m.axes[T]??0)>J3?m.axes[T]:0,v=M(0),d=M(1),g=M(2),x=M(3);let y=v!==0||d!==0||g!==0||x!==0;i+=v,r-=d,s+=g*2.6*e,o-=x*1.8*e;for(const[T,E]of Object.entries(Z3))(f=m.buttons[Number(T)])!=null&&f.pressed&&(a.add(E),y=!0);(p=m.buttons[9])!=null&&p.pressed&&(c=!0),y&&(this.device="gamepad")}c&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=c;const u=Math.hypot(i,r);u>1&&(i/=u,r/=u);const h=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*h,y:o*h*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const j3=[],Pf={items:j3},Kv=Pf==null?void 0:Pf.items,Qm=(Array.isArray(Kv)?Kv:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),eC=new Set(Qm.map(n=>n.id)),Zv=Qm.some(n=>n.kind==="coin"),Fc={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},tC={low:1,medium:1.5,high:2},nC={low:1e6,medium:16e5,high:16e5},Mp=new Set,Nn=n=>(n&&Mp.size<4e3&&Mp.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...Mp],writable:!1,configurable:!1});function Pe(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function iC(n,e){var Me;await GM();let t={...Fc},i={},r=0;try{const O=JSON.parse(yn.loadSaved()||"{}");if(O&&typeof O=="object"){const J=O.settings||{};t={volume:typeof J.volume=="number"?Math.min(1,Math.max(0,J.volume)):Fc.volume,sensitivity:typeof J.sensitivity=="number"?Math.min(3,Math.max(.2,J.sensitivity)):Fc.sensitivity,invertY:J.invertY===!0,quality:["low","medium","high"].includes(J.quality)?J.quality:Fc.quality,reducedMotion:typeof J.reducedMotion=="boolean"?J.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},O.store&&typeof O.store=="object"&&(i=O.store),typeof O.best=="number"&&Number.isFinite(O.best)&&(r=Math.max(0,Math.floor(O.best)))}}catch{}const s=()=>yn.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),c=Pe("canvas",{id:"toki-view",tabindex:0}),u=Pe("canvas",{id:"toki-hud-canvas"}),h=Pe("div",{class:"toki-objective"}),f=Pe("div",{class:"toki-meters"}),p=Pe("div",{class:"toki-counters"}),m=Pe("div",{class:"toki-say",role:"status"}),M=Pe("div",{class:"toki-crosshair",hidden:!0}),v=Pe("div",{class:"toki-say-room"},[m]),d=Pe("div",{id:"toki-hud"},[h,f,p,v,M]),g=Pe("div",{class:"toki-safe"}),x=Pe("div",{class:"toki-stick",hidden:!0},[Pe("div",{class:"toki-knob"})]),y=Pe("div",{class:"toki-touch-buttons",hidden:!0}),T=Pe("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>Ne()}),E=Pe("div",{id:"toki-screen",hidden:!0}),_=Pe("div",{id:"toki-shell"},[c,u,d,x,y,T,E,g]);_.style.setProperty("--accent",n.theme.accent),_.style.setProperty("--ink",n.theme.ink),_.style.setProperty("--surface",n.theme.surface),e.replaceChildren(_),document.title=n.title;const S=new WR({canvas:c,antialias:t.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=t.quality!=="low",S.shadowMap.type=dy,S.toneMapping=uh,S.info.autoReset=!1;let P=1,b=0,I=!1;const N=()=>{const O=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),J=Math.sqrt(nC[t.quality]/O),le=Math.min(window.devicePixelRatio||1,tC[t.quality],J)*P;Math.abs(le-S.getPixelRatio())>.01&&S.setPixelRatio(le)};N();const F=new AudioContext,L=F.createGain(),k=F.createAnalyser();k.fftSize=512,L.gain.value=t.volume,L.connect(k),k.connect(F.destination);const W=new Float32Array(k.fftSize);let G=0;const V=new Map,H=new Map;let $=0,Q=null,de=!1;const Ce=[],ee=()=>{const O=_.getBoundingClientRect(),J=e.clientWidth||1,le=e.clientHeight||1,q=ui=>{const wi=ui.getBoundingClientRect();return wi.width<1||wi.height<1?null:Object.freeze({left:Math.floor(wi.left-O.left),top:Math.floor(wi.top-O.top),right:Math.ceil(wi.right-O.left),bottom:Math.ceil(wi.bottom-O.top)})},_e=window.getComputedStyle(g),Be=ui=>Math.max(0,Math.round(parseFloat(ui)||0)),ye=Object.freeze({top:Be(_e.paddingTop),right:Be(_e.paddingRight),bottom:Be(_e.paddingBottom),left:Be(_e.paddingLeft)}),rt=window.getComputedStyle(_).getPropertyValue("--toki-shape").trim(),At=q(h),Lt=q(f),Wt=q(p),Ln=q(v),$n=q(y),sr=q(T);let Gi=ye.left,Xt=ye.top,Kn=J-ye.right,Si=le-ye.bottom;for(const ui of[At,sr,Wt,Lt,Ln])ui&&(ui.top+ui.bottom<le?Xt=Math.max(Xt,ui.bottom):Si=Math.min(Si,ui.top));return $n&&$n.top<Si&&$n.bottom>Xt&&(($n.left-Gi)*(Si-Xt)>=(Kn-Gi)*($n.top-Xt)?Kn=Math.min(Kn,$n.left):Si=$n.top),Kn=Math.max(Gi,Kn),Si=Math.max(Xt,Si),Object.freeze({width:J,height:le,shape:rt==="upright"||rt==="short"?rt:"wide",touch:!T.hidden,inset:ye,objective:At,meters:Lt,counters:Wt,say:Ln,actions:$n,pause:sr,free:Object.freeze({left:Gi,top:Xt,right:Kn,bottom:Si})})},fe={layout(){return Q??(Q=ee())},onLayout(O){typeof O=="function"&&Ce.length<8&&Ce.push(O)},objective(O){h.textContent!==O&&(Q=null),h.textContent=Nn(O),h.hidden=!O},meter(O,J,le){let q=V.get(O);if(le===null){q==null||q.row.remove(),V.delete(O),Q=null;return}if(!q){Q=null;const _e=Pe("div",{class:"toki-meter-fill"}),Be=Pe("div",{class:"toki-meter"},[Pe("span",{text:Nn(J)}),Pe("div",{class:"toki-meter-track"},[_e])]);f.append(Be),q={row:Be,fill:_e},V.set(O,q)}q.fill.style.width=`${Math.round(Math.min(1,Math.max(0,le))*100)}%`},counter(O,J,le){let q=H.get(O);if(le===null){q==null||q.row.remove(),H.delete(O),Q=null;return}if(!q){Q=null;const _e=Pe("strong"),Be=Pe("div",{class:"toki-counter"},[Pe("span",{text:Nn(J)}),_e]);p.append(Be),q={row:Be,value:_e},H.set(O,q)}q.value.textContent!==le&&((q.value.textContent||"").length!==le.length&&(Q=null),q.value.textContent=Nn(le))},say(O,J=4){m.textContent=Nn(O),m.hidden=!O,Q=null,window.clearTimeout($),O&&($=window.setTimeout(()=>{m.hidden=!0,Q=null},J*1e3))},crosshair(O){M.hidden=!O},canvas:u},Te=()=>{var O;fe.objective("");for(const J of[...V.keys()])fe.meter(J,"",null);for(const J of[...H.keys()])fe.counter(J,"",null);fe.say(""),fe.crosshair(!1),(O=u.getContext("2d"))==null||O.clearRect(0,0,u.width,u.height)};let pe=a?"preview":"title",we=!1,Oe={title:"",reason:"",results:[],newBest:!1};const tt=(O,J)=>typeof O=="string"||typeof O=="number"?String(O).replace(/\s+/g," ").trim().slice(0,J):"",Xe={renderer:S,audio:{ctx:F,out:L},hud:fe,owns:O=>eC.has(O)&&yn.owns(O),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(O,J){const le=document.createElement("canvas");return le.width=Math.max(1,Math.min(4096,Math.floor(O))),le.height=Math.max(1,Math.min(4096,Math.floor(J))),le},end(O){if(pe!=="playing")return;pe="ended",we=!!(O!=null&&O.won),Ke.releaseAll(),ve();const J=Math.max(0,Math.floor(me.snapshot().score||0)),le=(Array.isArray(O==null?void 0:O.results)?O.results:[]).slice(0,6).map(_e=>({label:tt(_e==null?void 0:_e.label,24),value:tt(_e==null?void 0:_e.value,24)})).filter(_e=>_e.label&&_e.value),q=J>r;q&&(r=J,s()),Oe={title:tt(O==null?void 0:O.title,40),reason:tt(O==null?void 0:O.reason,160),results:le,newBest:q},yn.gameOver(J,we),Y("ended")},store:{get:O=>i[O],set(O,J){O.length>32||Object.keys(i).length>=16&&!(O in i)||(i[O]=typeof J=="string"?J.slice(0,120):J,s())}}};if(a){const O=(o.get("preview")||"").split(",").filter(Boolean);yn.setOwnedForPreview(O),d.hidden=!0;const J=new Im;J.background=new De(1645345),J.add(new Yy(14673663,2105898,1.1));const le=new gp(16777215,2.4);le.position.set(3,5,4),le.castShadow=!0,J.add(le);const q=new gp(10467327,1.2);q.position.set(-4,2,-3),J.add(q);const _e=new Ie(new fh(1.6,48),new ot({color:2369070,roughness:.9}));_e.rotation.x=-Math.PI/2,_e.receiveShadow=!0,J.add(_e);const Be=n.preview?n.preview(Xe,O):new Zt,ye=new Ar().setFromObject(Be),rt=ye.getSize(new R),At=ye.getCenter(new R),Lt=1.5/Math.max(rt.x,rt.y,rt.z,.001),Wt=new Zt;Be.position.sub(At),Wt.add(Be),Wt.scale.setScalar(Lt),Wt.position.y=rt.y*Lt/2+.02,J.add(Wt);const Ln=new gi(38,1,.1,50);Ln.position.set(2.1,1.5,2.6),Ln.lookAt(0,.7,0);const $n=()=>{const Xt=e.clientWidth||1,Kn=e.clientHeight||1;S.setSize(Xt,Kn,!1),Ln.aspect=Xt/Kn,Ln.updateProjectionMatrix()};new ResizeObserver($n).observe(e),$n();let sr=0;const Gi=Xt=>{l||(Wt.rotation.y=Xt*6e-4),S.info.reset(),S.render(J,Ln),sr+=1,yn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:sr,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,look:zc,audioPeak:0,camera:[Ln.position.x,Ln.position.y,Ln.position.z],yaw:0,pitch:0,device:"keyboard"}),sr===3&&yn.ready(),window.requestAnimationFrame(Gi)};window.requestAnimationFrame(Gi);return}const Je=K3.filter(O=>typeof n.actions[O]=="string"),Ke=new Q3({surface:c,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{pe==="playing"?Ne():pe==="paused"&&$e==="pause"&&je()},onTouch:()=>{ft=!0,Se()},onStick:O=>{x.hidden=!O,O&&(x.style.left=`${O.x}px`,x.style.top=`${O.y}px`,x.firstElementChild.style.transform=`translate(${O.dx}px, ${O.dy}px)`)}});for(const O of Je){const J=Pe("button",{type:"button",class:`toki-touch toki-touch-${O}`,text:Nn(n.actions[O])}),le=q=>_e=>{_e.preventDefault(),Ke.setTouchAction(O,q)};J.addEventListener("pointerdown",le(!0));for(const q of["pointerup","pointercancel","pointerleave"])J.addEventListener(q,le(!1));y.append(J)}let oe=!1;const ge=()=>{var O;if(Ke.device==="keyboard")try{const J=c.requestPointerLock();(O=J==null?void 0:J.catch)==null||O.call(J,()=>{})}catch{}},ve=()=>{document.pointerLockElement&&document.exitPointerLock(),oe=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===c?oe=!0:oe&&pe==="playing"&&(oe=!1,Ne())}),document.addEventListener("visibilitychange",()=>{document.hidden&&pe==="playing"&&Ne()}),c.addEventListener("pointerdown",O=>{window.focus(),pe==="playing"&&O.pointerType==="mouse"&&ge()});const me=n.setup(Xe),Ee={};for(const O of n.options||[])Ee[O.id]=((Me=O.choices[0])==null?void 0:Me.id)??"";let qe=0,ke=0;const ce=()=>{Te(),Ke.releaseAll(),me.start({...Ee}),qe=0,ke=0,G=0,pe="playing",Y(null),F.resume(),yn.gameplayStart(),ge(),I=!1,b=0},Ne=()=>{pe==="playing"&&(pe="paused",Ke.releaseAll(),ve(),F.suspend(),Y("pause"))},je=()=>{pe==="paused"&&(pe="playing",Y(null),F.resume(),ge())},z=()=>{Te(),pe="title",F.resume(),Y("title")};yn.onPause(()=>Ne()),yn.onContinue(()=>{pe!=="ended"||we||!Zv||!me.resume||(Ke.releaseAll(),me.resume(),pe="playing",Y(null),F.resume())}),window.addEventListener("keydown",O=>{O.code!=="Enter"||O.repeat||$e!=="title"&&$e!=="ended"&&$e!=="pause"||(O.preventDefault(),$e==="pause"?je():ce())});const yt=O=>{var J;O&&(window.parent===window||(J=navigator.userActivation)!=null&&J.hasBeenActive)&&O.focus({preventScroll:!0})};let $e=null,ft=!1;function Se(){const O=ft&&$e===null;y.hidden===O&&(Q=null,de=!0),y.hidden=!O,T.hidden=!O}let dt="title";const Ue=(O,J,le,q=!1)=>Pe("button",{id:O,type:"button",class:q?"toki-button toki-primary":"toki-button",text:J,onclick:le}),Ye=(O,J,le,q)=>Pe("div",{class:"toki-field"},[Pe("span",{class:"toki-label",text:O}),Pe("div",{class:"toki-segmented",role:"group","aria-label":O},J.map(_e=>Pe("button",{type:"button",class:"toki-segment","aria-pressed":String(le()===_e.id),text:_e.label,onclick:()=>{q(_e.id),Y($e)}})))]),C=(O,J,le,q,_e,Be)=>{const ye=Pe("input",{type:"range",min:J,max:le,step:q,value:_e,"aria-label":O,oninput:()=>{Be(Number(ye.value)),s()}});return Pe("label",{class:"toki-field"},[Pe("span",{class:"toki-label",text:O}),ye])},w=(O,J,le)=>{const q=Pe("input",{type:"checkbox","aria-label":O,oninput:()=>{le(q.checked),s()}});return q.checked=J,Pe("label",{class:"toki-field toki-toggle"},[Pe("span",{class:"toki-label",text:O}),q])},D=()=>Qm.length>0&&yn.hasStore()?Ue("toki-store","Store",()=>yn.openStore()):null;function Y(O){if($e=O,Se(),E.hidden=O===null,E.dataset.screen=O??"",d.hidden=pe!=="playing"&&pe!=="paused",Q=null,O===null){E.replaceChildren(),yt(c);return}let J;if(O==="title")J=Pe("div",{class:"toki-panel toki-title"},[Pe("h1",{text:Nn(n.title)}),Pe("p",{class:"toki-tagline",text:Nn(n.tagline)}),Pe("p",{class:"toki-briefing",text:Nn(n.briefing)}),...(n.options||[]).map(le=>Ye(Nn(le.label),le.choices.map(q=>({id:q.id,label:Nn(q.label)})),()=>Ee[le.id],q=>{Ee[le.id]=q})),Pe("div",{class:"toki-row"},[Ue("toki-play","Play",ce,!0),D(),Ue("toki-settings","Settings",()=>{dt="title",Y("settings")}),Ue("toki-controls","Controls",()=>{dt="title",Y("controls")})])]);else if(O==="pause")J=Pe("div",{class:"toki-panel"},[Pe("h2",{text:"Paused"}),Pe("div",{class:"toki-column"},[Ue("toki-resume","Resume",je,!0),D(),Ue("toki-settings","Settings",()=>{dt="pause",Y("settings")}),Ue("toki-controls","Controls",()=>{dt="pause",Y("controls")}),Ue("toki-restart","Restart",ce),Ue("toki-title","Quit to title",z)])]);else if(O==="ended"){const le=Math.max(0,Math.floor(me.snapshot().score||0)),q=_e=>_e.toLocaleString("en-US");J=Pe("div",{class:`toki-panel toki-ended ${we?"toki-won":"toki-lost"}`},[Pe("p",{class:"toki-tagline",text:we?"Run complete":"Run over"}),Pe("h2",{text:Nn(Oe.title)||(we?"You made it":"Not this time")}),Oe.reason?Pe("p",{class:"toki-briefing",text:Nn(Oe.reason)}):null,Pe("div",{class:"toki-scoreline"},[Pe("div",{class:"toki-score"},[Pe("span",{class:"toki-label",text:"Score"}),Pe("strong",{text:q(le)})]),Pe("div",{class:"toki-score toki-best"},[Pe("span",{class:"toki-label",text:Oe.newBest?"New best":"Best"}),Pe("strong",{text:q(Math.max(r,le))})])]),Oe.results.length?Pe("dl",{class:"toki-results"},Oe.results.flatMap(_e=>[Pe("dt",{text:Nn(_e.label)}),Pe("dd",{text:Nn(_e.value)})])):null,Pe("div",{class:"toki-row"},[Ue("toki-again","Play again",ce,!0),!we&&Zv&&me.resume&&yn.hasContinue()?Ue("toki-continue","Continue",()=>yn.offerContinue()):null,D(),Ue("toki-title","Title",z)])])}else if(O==="settings")J=Pe("div",{class:"toki-panel"},[Pe("h2",{text:"Settings"}),C("Volume",0,1,.05,t.volume,le=>{t.volume=le,L.gain.value=le}),C("Look sensitivity",.2,3,.1,t.sensitivity,le=>{t.sensitivity=le}),w("Invert look up and down",t.invertY,le=>{t.invertY=le}),Ye("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,le=>{t.quality=le,S.shadowMap.enabled=le!=="low",P=1,I=!1,b=0,N(),s()}),w("Reduce motion",t.reducedMotion,le=>{t.reducedMotion=le}),Pe("div",{class:"toki-row"},[Ue("toki-back","Back",()=>Y(dt),!0)])]);else{const le=[["Move",Yv[0][1],"Left stick"],["Look",Yv[1][1],"Right stick"],...Je.map(q=>[n.actions[q],$v[q].keyboard,$v[q].controller]),["Pause","Esc or P","Start"]];J=Pe("div",{class:"toki-panel"},[Pe("h2",{text:"Controls"}),Pe("table",{class:"toki-table"},[Pe("thead",{},[Pe("tr",{},[Pe("th",{text:""}),Pe("th",{text:"Keyboard and mouse"}),Pe("th",{text:"Controller"})])]),Pe("tbody",{},le.map(([q,_e,Be])=>Pe("tr",{},[Pe("th",{text:q}),Pe("td",{text:_e}),Pe("td",{text:Be})])))]),Pe("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Pe("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Pe("div",{class:"toki-row"},[Ue("toki-back","Back",()=>Y(dt),!0)])])}E.replaceChildren(J),E.scrollTop=0,yt(J.querySelector(".toki-primary"))}const X=()=>{var le;const O=e.clientWidth||1,J=e.clientHeight||1;N(),S.setSize(O,J,!1),me.camera.aspect=O/J,me.camera.updateProjectionMatrix(),u.width=O,u.height=J,Q=null,de=!0,(le=me.resize)==null||le.call(me,O,J)};new ResizeObserver(X).observe(e),X();const re=new R,ae=new R;let te=zc;const j=()=>{const O=me.scene,J={...zc,environment:O.environment!==null,fog:O.fog!==null,post:typeof me.render=="function"};return O.traverseVisible(le=>{if(le instanceof Wm){J.lights+=1,le.castShadow&&(J.shadowLights+=1);return}if(!(le instanceof Ie))return;J.meshes+=1,le.castShadow&&(J.casters+=1);const q=Array.isArray(le.material)?le.material[0]:le.material;q&&(q instanceof ot?(J.lit+=1,(q.map||q.bumpMap||q.normalMap||q.roughnessMap)&&(J.textured+=1),(q.bumpMap||q.normalMap)&&(J.relief+=1),(J.environment||q.envMap)&&(J.reflecting+=1)):q instanceof VE||q instanceof GE||q instanceof nv?(J.lit+=1,(q.map||q.bumpMap||q.normalMap)&&(J.textured+=1),(q.bumpMap||q.normalMap)&&(J.relief+=1),!(q instanceof nv)&&q.envMap&&(J.reflecting+=1)):q instanceof _l?J.unlit+=1:J.custom+=1)}),J},ue=[];let U=performance.now(),se=0,ie=0;const Ae=O=>{var At;const J=(O-U)/1e3;U=O;const le=Math.min(Math.max(J,0),1/20);if(ie+=1,de){de=!1;const Lt=fe.layout();for(const Wt of Ce)Wt(Lt)}pe==="playing"?(Ke.beginFrame(le),me.update(le,Ke),qe+=1,ke+=le):(pe==="title"||pe==="ended")&&((At=me.idle)==null||At.call(me,le)),S.info.reset(),me.render?me.render(S):S.render(me.scene,me.camera);const q=J>.25;pe!=="paused"&&!q&&(ue.push(J),ue.length>90&&ue.shift());const _e=ue.reduce((Lt,Wt)=>Lt+Wt,0)/Math.max(1,ue.length),Be=_e>0?1/_e:0;if(ie%6===0&&F.state==="running"){k.getFloatTimeDomainData(W);let Lt=0;for(let Wt=0;Wt<W.length;Wt+=1)Lt+=W[Wt]*W[Wt];G=Math.max(G,Math.sqrt(Lt/W.length))}if(q)se=0;else if(pe!=="paused"&&ue.length>=45&&!I){if(b>0)Be<b*1.1&&(I=!0,P=1,N(),ue.length=0),b=0,se=0;else if(se=Be<50?se+J:0,se>1.5&&P>.5){const Lt=P===1;Lt&&(b=Be),P=Math.max(.5,P*(Lt?.7:.85)),N(),se=0,ue.length=0}}(ie===2||ie%60===0)&&(te=j());const ye=me.snapshot();me.camera.getWorldPosition(ae),me.camera.getWorldDirection(re);const rt={phase:pe,score:Math.max(0,Math.floor(ye.score||0)),progress:Math.min(1,Math.max(0,ye.progress||0)),health:Math.min(1,Math.max(0,ye.health??1)),stats:ye.stats||{},tick:qe,runSeconds:ke,fps:Be,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,look:te,audioPeak:G,camera:[ae.x,ae.y,ae.z],yaw:Math.atan2(re.x,re.z),pitch:Math.asin(Math.max(-1,Math.min(1,re.y))),device:Ke.device};yn.report(rt),ie===2&&yn.ready(),window.requestAnimationFrame(Ae)};Y("title"),window.requestAnimationFrame(Ae)}function rC(){const n=Na.useRef(null),e=Na.useRef(!1);return Na.useEffect(()=>{e.current||!n.current||(e.current=!0,iC($3,n.current))},[]),l_.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}fy(document.getElementById("root")).render(l_.jsx(rC,{}));
