(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var f_={exports:{}},ah={},d_={exports:{}},ft={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Bl=Symbol.for("react.element"),L1=Symbol.for("react.portal"),I1=Symbol.for("react.fragment"),N1=Symbol.for("react.strict_mode"),D1=Symbol.for("react.profiler"),U1=Symbol.for("react.provider"),F1=Symbol.for("react.context"),O1=Symbol.for("react.forward_ref"),k1=Symbol.for("react.suspense"),z1=Symbol.for("react.memo"),B1=Symbol.for("react.lazy"),M0=Symbol.iterator;function H1(n){return n===null||typeof n!="object"?null:(n=M0&&n[M0]||n["@@iterator"],typeof n=="function"?n:null)}var p_={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},m_=Object.assign,g_={};function fa(n,e,t){this.props=n,this.context=e,this.refs=g_,this.updater=t||p_}fa.prototype.isReactComponent={};fa.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};fa.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function v_(){}v_.prototype=fa.prototype;function Op(n,e,t){this.props=n,this.context=e,this.refs=g_,this.updater=t||p_}var kp=Op.prototype=new v_;kp.constructor=Op;m_(kp,fa.prototype);kp.isPureReactComponent=!0;var S0=Array.isArray,__=Object.prototype.hasOwnProperty,zp={current:null},x_={key:!0,ref:!0,__self:!0,__source:!0};function y_(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)__.call(e,i)&&!x_.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:Bl,type:n,key:s,ref:o,props:r,_owner:zp.current}}function G1(n,e){return{$$typeof:Bl,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function Bp(n){return typeof n=="object"&&n!==null&&n.$$typeof===Bl}function V1(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var w0=/\/+/g;function Ph(n,e){return typeof n=="object"&&n!==null&&n.key!=null?V1(""+n.key):e.toString(36)}function Jc(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case Bl:case L1:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+Ph(o,0):i,S0(r)?(t="",n!=null&&(t=n.replace(w0,"$&/")+"/"),Jc(r,e,t,"",function(c){return c})):r!=null&&(Bp(r)&&(r=G1(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(w0,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",S0(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+Ph(s,a);o+=Jc(s,e,t,l,r)}else if(l=H1(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+Ph(s,a++),o+=Jc(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Zl(n,e,t){if(n==null)return n;var i=[],r=0;return Jc(n,i,"","",function(s){return e.call(t,s,r++)}),i}function W1(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Kn={current:null},Qc={transition:null},X1={ReactCurrentDispatcher:Kn,ReactCurrentBatchConfig:Qc,ReactCurrentOwner:zp};function M_(){throw Error("act(...) is not supported in production builds of React.")}ft.Children={map:Zl,forEach:function(n,e,t){Zl(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return Zl(n,function(){e++}),e},toArray:function(n){return Zl(n,function(e){return e})||[]},only:function(n){if(!Bp(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};ft.Component=fa;ft.Fragment=I1;ft.Profiler=D1;ft.PureComponent=Op;ft.StrictMode=N1;ft.Suspense=k1;ft.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=X1;ft.act=M_;ft.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=m_({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=zp.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)__.call(e,l)&&!x_.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:Bl,type:n.type,key:r,ref:s,props:i,_owner:o}};ft.createContext=function(n){return n={$$typeof:F1,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:U1,_context:n},n.Consumer=n};ft.createElement=y_;ft.createFactory=function(n){var e=y_.bind(null,n);return e.type=n,e};ft.createRef=function(){return{current:null}};ft.forwardRef=function(n){return{$$typeof:O1,render:n}};ft.isValidElement=Bp;ft.lazy=function(n){return{$$typeof:B1,_payload:{_status:-1,_result:n},_init:W1}};ft.memo=function(n,e){return{$$typeof:z1,type:n,compare:e===void 0?null:e}};ft.startTransition=function(n){var e=Qc.transition;Qc.transition={};try{n()}finally{Qc.transition=e}};ft.unstable_act=M_;ft.useCallback=function(n,e){return Kn.current.useCallback(n,e)};ft.useContext=function(n){return Kn.current.useContext(n)};ft.useDebugValue=function(){};ft.useDeferredValue=function(n){return Kn.current.useDeferredValue(n)};ft.useEffect=function(n,e){return Kn.current.useEffect(n,e)};ft.useId=function(){return Kn.current.useId()};ft.useImperativeHandle=function(n,e,t){return Kn.current.useImperativeHandle(n,e,t)};ft.useInsertionEffect=function(n,e){return Kn.current.useInsertionEffect(n,e)};ft.useLayoutEffect=function(n,e){return Kn.current.useLayoutEffect(n,e)};ft.useMemo=function(n,e){return Kn.current.useMemo(n,e)};ft.useReducer=function(n,e,t){return Kn.current.useReducer(n,e,t)};ft.useRef=function(n){return Kn.current.useRef(n)};ft.useState=function(n){return Kn.current.useState(n)};ft.useSyncExternalStore=function(n,e,t){return Kn.current.useSyncExternalStore(n,e,t)};ft.useTransition=function(){return Kn.current.useTransition()};ft.version="18.3.1";d_.exports=ft;var $a=d_.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var q1=$a,Y1=Symbol.for("react.element"),$1=Symbol.for("react.fragment"),K1=Object.prototype.hasOwnProperty,Z1=q1.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,J1={key:!0,ref:!0,__self:!0,__source:!0};function S_(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)K1.call(e,i)&&!J1.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:Y1,type:n,key:s,ref:o,props:r,_owner:Z1.current}}ah.Fragment=$1;ah.jsx=S_;ah.jsxs=S_;f_.exports=ah;var w_=f_.exports;const jc={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},Q1="arcade-sdk",j1="arcade-host",E_=2,qf=/^[a-z][a-z0-9-]{1,23}$/,T_=4096;let eu={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:jc,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},E0=!1,Yf=new Set,$f="",Kf=null,Ka=!1,Zf=null,ka=!1,tu="",za=null;function Ls(n){window.parent!==window&&window.parent.postMessage({ns:Q1,v:E_,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==j1||e.v!==E_||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(Yf=new Set(e.owned.filter(t=>typeof t=="string"&&qf.test(t))),typeof e.saved=="string"&&e.saved.length<=T_&&($f=e.saved),ka=e.store===!0,tu=typeof e.coin=="string"&&qf.test(e.coin)?e.coin:"",za==null||za(),za=null):e.type==="continue"&&Ka&&Kf?(Ka=!1,Kf()):e.type==="pause"&&Zf&&Zf())});function eM(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);za=()=>{window.clearTimeout(t),e()},Ls({type:"hello"})})}const Tn={ready(){E0||(E0=!0,Ls({type:"ready"}))},gameplayStart(){Ka=!1,Ls({type:"gameplayStart"})},gameOver(n,e){Ka=!e,Ls({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){eu=n},owns(n){return Yf.has(n)},setOwnedForPreview(n){Yf=new Set(n.filter(e=>qf.test(e)))},onContinue(n){Kf=n},onPause(n){Zf=n},hasStore(){return ka},hasContinue(){return ka&&tu!==""},openStore(){ka&&Ls({type:"store"})},offerContinue(){ka&&tu&&Ka&&Ls({type:"store",item:tu})},loadSaved(){return $f},save(n){n.length>T_||($f=n,Ls({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...eu,stats:{...eu.stats},camera:[...eu.camera]}),writable:!1,configurable:!1});var A_={exports:{}},xi={},b_={exports:{}},R_={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(X,V){var $=X.length;X.push(V);e:for(;0<$;){var J=$-1>>>1,pe=X[J];if(0<r(pe,V))X[J]=V,X[$]=pe,$=J;else break e}}function t(X){return X.length===0?null:X[0]}function i(X){if(X.length===0)return null;var V=X[0],$=X.pop();if($!==V){X[0]=$;e:for(var J=0,pe=X.length,Ne=pe>>>1;J<Ne;){var ee=2*(J+1)-1,ve=X[ee],be=ee+1,Te=X[be];if(0>r(ve,$))be<pe&&0>r(Te,ve)?(X[J]=Te,X[be]=$,J=be):(X[J]=ve,X[ee]=$,J=ee);else if(be<pe&&0>r(Te,$))X[J]=Te,X[be]=$,J=be;else break e}}return V}function r(X,V){var $=X.sortIndex-V.sortIndex;return $!==0?$:X.id-V.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],c=[],u=1,h=null,f=3,p=!1,m=!1,x=!1,g=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,v=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function y(X){for(var V=t(c);V!==null;){if(V.callback===null)i(c);else if(V.startTime<=X)i(c),V.sortIndex=V.expirationTime,e(l,V);else break;V=t(c)}}function M(X){if(x=!1,y(X),!m)if(t(l)!==null)m=!0,W(T);else{var V=t(c);V!==null&&B(M,V.startTime-X)}}function T(X,V){m=!1,x&&(x=!1,d(S),S=-1),p=!0;var $=f;try{for(y(V),h=t(l);h!==null&&(!(h.expirationTime>V)||X&&!N());){var J=h.callback;if(typeof J=="function"){h.callback=null,f=h.priorityLevel;var pe=J(h.expirationTime<=V);V=n.unstable_now(),typeof pe=="function"?h.callback=pe:h===t(l)&&i(l),y(V)}else i(l);h=t(l)}if(h!==null)var Ne=!0;else{var ee=t(c);ee!==null&&B(M,ee.startTime-V),Ne=!1}return Ne}finally{h=null,f=$,p=!1}}var E=!1,_=null,S=-1,L=5,R=-1;function N(){return!(n.unstable_now()-R<L)}function D(){if(_!==null){var X=n.unstable_now();R=X;var V=!0;try{V=_(!0,X)}finally{V?F():(E=!1,_=null)}}else E=!1}var F;if(typeof v=="function")F=function(){v(D)};else if(typeof MessageChannel<"u"){var P=new MessageChannel,U=P.port2;P.port1.onmessage=D,F=function(){U.postMessage(null)}}else F=function(){g(D,0)};function W(X){_=X,E||(E=!0,F())}function B(X,V){S=g(function(){X(n.unstable_now())},V)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(X){X.callback=null},n.unstable_continueExecution=function(){m||p||(m=!0,W(T))},n.unstable_forceFrameRate=function(X){0>X||125<X?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):L=0<X?Math.floor(1e3/X):5},n.unstable_getCurrentPriorityLevel=function(){return f},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(X){switch(f){case 1:case 2:case 3:var V=3;break;default:V=f}var $=f;f=V;try{return X()}finally{f=$}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(X,V){switch(X){case 1:case 2:case 3:case 4:case 5:break;default:X=3}var $=f;f=X;try{return V()}finally{f=$}},n.unstable_scheduleCallback=function(X,V,$){var J=n.unstable_now();switch(typeof $=="object"&&$!==null?($=$.delay,$=typeof $=="number"&&0<$?J+$:J):$=J,X){case 1:var pe=-1;break;case 2:pe=250;break;case 5:pe=1073741823;break;case 4:pe=1e4;break;default:pe=5e3}return pe=$+pe,X={id:u++,callback:V,priorityLevel:X,startTime:$,expirationTime:pe,sortIndex:-1},$>J?(X.sortIndex=$,e(c,X),t(l)===null&&X===t(c)&&(x?(d(S),S=-1):x=!0,B(M,$-J))):(X.sortIndex=pe,e(l,X),m||p||(m=!0,W(T))),X},n.unstable_shouldYield=N,n.unstable_wrapCallback=function(X){var V=f;return function(){var $=f;f=V;try{return X.apply(this,arguments)}finally{f=$}}}})(R_);b_.exports=R_;var tM=b_.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var nM=$a,_i=tM;function ye(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var C_=new Set,ul={};function to(n,e){Jo(n,e),Jo(n+"Capture",e)}function Jo(n,e){for(ul[n]=e,n=0;n<e.length;n++)C_.add(e[n])}var Ir=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Jf=Object.prototype.hasOwnProperty,iM=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,T0={},A0={};function rM(n){return Jf.call(A0,n)?!0:Jf.call(T0,n)?!1:iM.test(n)?A0[n]=!0:(T0[n]=!0,!1)}function sM(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function oM(n,e,t,i){if(e===null||typeof e>"u"||sM(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Zn(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var yn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){yn[n]=new Zn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];yn[e]=new Zn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){yn[n]=new Zn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){yn[n]=new Zn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){yn[n]=new Zn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){yn[n]=new Zn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){yn[n]=new Zn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){yn[n]=new Zn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){yn[n]=new Zn(n,5,!1,n.toLowerCase(),null,!1,!1)});var Hp=/[\-:]([a-z])/g;function Gp(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(Hp,Gp);yn[e]=new Zn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(Hp,Gp);yn[e]=new Zn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(Hp,Gp);yn[e]=new Zn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){yn[n]=new Zn(n,1,!1,n.toLowerCase(),null,!1,!1)});yn.xlinkHref=new Zn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){yn[n]=new Zn(n,1,!1,n.toLowerCase(),null,!0,!0)});function Vp(n,e,t,i){var r=yn.hasOwnProperty(e)?yn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(oM(e,t,r,i)&&(t=null),i||r===null?rM(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var kr=nM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Jl=Symbol.for("react.element"),Eo=Symbol.for("react.portal"),To=Symbol.for("react.fragment"),Wp=Symbol.for("react.strict_mode"),Qf=Symbol.for("react.profiler"),P_=Symbol.for("react.provider"),L_=Symbol.for("react.context"),Xp=Symbol.for("react.forward_ref"),jf=Symbol.for("react.suspense"),ed=Symbol.for("react.suspense_list"),qp=Symbol.for("react.memo"),Kr=Symbol.for("react.lazy"),I_=Symbol.for("react.offscreen"),b0=Symbol.iterator;function xa(n){return n===null||typeof n!="object"?null:(n=b0&&n[b0]||n["@@iterator"],typeof n=="function"?n:null)}var Xt=Object.assign,Lh;function Ba(n){if(Lh===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);Lh=e&&e[1]||""}return`
`+Lh+n}var Ih=!1;function Nh(n,e){if(!n||Ih)return"";Ih=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(n,[],e)}else{try{e.call()}catch(c){i=c}n.call(e.prototype)}else{try{throw Error()}catch(c){i=c}n()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{Ih=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?Ba(n):""}function aM(n){switch(n.tag){case 5:return Ba(n.type);case 16:return Ba("Lazy");case 13:return Ba("Suspense");case 19:return Ba("SuspenseList");case 0:case 2:case 15:return n=Nh(n.type,!1),n;case 11:return n=Nh(n.type.render,!1),n;case 1:return n=Nh(n.type,!0),n;default:return""}}function td(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case To:return"Fragment";case Eo:return"Portal";case Qf:return"Profiler";case Wp:return"StrictMode";case jf:return"Suspense";case ed:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case L_:return(n.displayName||"Context")+".Consumer";case P_:return(n._context.displayName||"Context")+".Provider";case Xp:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case qp:return e=n.displayName||null,e!==null?e:td(n.type)||"Memo";case Kr:e=n._payload,n=n._init;try{return td(n(e))}catch{}}return null}function lM(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return td(e);case 8:return e===Wp?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function vs(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function N_(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function cM(n){var e=N_(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function Ql(n){n._valueTracker||(n._valueTracker=cM(n))}function D_(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=N_(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function Su(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function nd(n,e){var t=e.checked;return Xt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function R0(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=vs(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function U_(n,e){e=e.checked,e!=null&&Vp(n,"checked",e,!1)}function id(n,e){U_(n,e);var t=vs(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?rd(n,e.type,t):e.hasOwnProperty("defaultValue")&&rd(n,e.type,vs(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function C0(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function rd(n,e,t){(e!=="number"||Su(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var Ha=Array.isArray;function zo(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+vs(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function sd(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(ye(91));return Xt({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function P0(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(ye(92));if(Ha(t)){if(1<t.length)throw Error(ye(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:vs(t)}}function F_(n,e){var t=vs(e.value),i=vs(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function L0(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function O_(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function od(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?O_(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var jl,k_=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(jl=jl||document.createElement("div"),jl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=jl.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function hl(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var Za={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},uM=["Webkit","ms","Moz","O"];Object.keys(Za).forEach(function(n){uM.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),Za[e]=Za[n]})});function z_(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||Za.hasOwnProperty(n)&&Za[n]?(""+e).trim():e+"px"}function B_(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=z_(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var hM=Xt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ad(n,e){if(e){if(hM[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(ye(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(ye(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(ye(61))}if(e.style!=null&&typeof e.style!="object")throw Error(ye(62))}}function ld(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var cd=null;function Yp(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var ud=null,Bo=null,Ho=null;function I0(n){if(n=Vl(n)){if(typeof ud!="function")throw Error(ye(280));var e=n.stateNode;e&&(e=fh(e),ud(n.stateNode,n.type,e))}}function H_(n){Bo?Ho?Ho.push(n):Ho=[n]:Bo=n}function G_(){if(Bo){var n=Bo,e=Ho;if(Ho=Bo=null,I0(n),e)for(n=0;n<e.length;n++)I0(e[n])}}function V_(n,e){return n(e)}function W_(){}var Dh=!1;function X_(n,e,t){if(Dh)return n(e,t);Dh=!0;try{return V_(n,e,t)}finally{Dh=!1,(Bo!==null||Ho!==null)&&(W_(),G_())}}function fl(n,e){var t=n.stateNode;if(t===null)return null;var i=fh(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(ye(231,e,typeof t));return t}var hd=!1;if(Ir)try{var ya={};Object.defineProperty(ya,"passive",{get:function(){hd=!0}}),window.addEventListener("test",ya,ya),window.removeEventListener("test",ya,ya)}catch{hd=!1}function fM(n,e,t,i,r,s,o,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(t,c)}catch(u){this.onError(u)}}var Ja=!1,wu=null,Eu=!1,fd=null,dM={onError:function(n){Ja=!0,wu=n}};function pM(n,e,t,i,r,s,o,a,l){Ja=!1,wu=null,fM.apply(dM,arguments)}function mM(n,e,t,i,r,s,o,a,l){if(pM.apply(this,arguments),Ja){if(Ja){var c=wu;Ja=!1,wu=null}else throw Error(ye(198));Eu||(Eu=!0,fd=c)}}function no(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function q_(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function N0(n){if(no(n)!==n)throw Error(ye(188))}function gM(n){var e=n.alternate;if(!e){if(e=no(n),e===null)throw Error(ye(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return N0(r),n;if(s===i)return N0(r),e;s=s.sibling}throw Error(ye(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(ye(189))}}if(t.alternate!==i)throw Error(ye(190))}if(t.tag!==3)throw Error(ye(188));return t.stateNode.current===t?n:e}function Y_(n){return n=gM(n),n!==null?$_(n):null}function $_(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=$_(n);if(e!==null)return e;n=n.sibling}return null}var K_=_i.unstable_scheduleCallback,D0=_i.unstable_cancelCallback,vM=_i.unstable_shouldYield,_M=_i.unstable_requestPaint,Zt=_i.unstable_now,xM=_i.unstable_getCurrentPriorityLevel,$p=_i.unstable_ImmediatePriority,Z_=_i.unstable_UserBlockingPriority,Tu=_i.unstable_NormalPriority,yM=_i.unstable_LowPriority,J_=_i.unstable_IdlePriority,lh=null,cr=null;function MM(n){if(cr&&typeof cr.onCommitFiberRoot=="function")try{cr.onCommitFiberRoot(lh,n,void 0,(n.current.flags&128)===128)}catch{}}var $i=Math.clz32?Math.clz32:EM,SM=Math.log,wM=Math.LN2;function EM(n){return n>>>=0,n===0?32:31-(SM(n)/wM|0)|0}var ec=64,tc=4194304;function Ga(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Au(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=Ga(a):(s&=o,s!==0&&(i=Ga(s)))}else o=t&~r,o!==0?i=Ga(o):s!==0&&(i=Ga(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-$i(e),r=1<<t,i|=n[t],e&=~r;return i}function TM(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function AM(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-$i(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=TM(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function dd(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Q_(){var n=ec;return ec<<=1,!(ec&4194240)&&(ec=64),n}function Uh(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function Hl(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-$i(e),n[e]=t}function bM(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-$i(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function Kp(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-$i(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var Rt=0;function j_(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var ex,Zp,tx,nx,ix,pd=!1,nc=[],cs=null,us=null,hs=null,dl=new Map,pl=new Map,Qr=[],RM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function U0(n,e){switch(n){case"focusin":case"focusout":cs=null;break;case"dragenter":case"dragleave":us=null;break;case"mouseover":case"mouseout":hs=null;break;case"pointerover":case"pointerout":dl.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":pl.delete(e.pointerId)}}function Ma(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Vl(e),e!==null&&Zp(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function CM(n,e,t,i,r){switch(e){case"focusin":return cs=Ma(cs,n,e,t,i,r),!0;case"dragenter":return us=Ma(us,n,e,t,i,r),!0;case"mouseover":return hs=Ma(hs,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return dl.set(s,Ma(dl.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,pl.set(s,Ma(pl.get(s)||null,n,e,t,i,r)),!0}return!1}function rx(n){var e=Fs(n.target);if(e!==null){var t=no(e);if(t!==null){if(e=t.tag,e===13){if(e=q_(t),e!==null){n.blockedOn=e,ix(n.priority,function(){tx(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function nu(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=md(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);cd=i,t.target.dispatchEvent(i),cd=null}else return e=Vl(t),e!==null&&Zp(e),n.blockedOn=t,!1;e.shift()}return!0}function F0(n,e,t){nu(n)&&t.delete(e)}function PM(){pd=!1,cs!==null&&nu(cs)&&(cs=null),us!==null&&nu(us)&&(us=null),hs!==null&&nu(hs)&&(hs=null),dl.forEach(F0),pl.forEach(F0)}function Sa(n,e){n.blockedOn===e&&(n.blockedOn=null,pd||(pd=!0,_i.unstable_scheduleCallback(_i.unstable_NormalPriority,PM)))}function ml(n){function e(r){return Sa(r,n)}if(0<nc.length){Sa(nc[0],n);for(var t=1;t<nc.length;t++){var i=nc[t];i.blockedOn===n&&(i.blockedOn=null)}}for(cs!==null&&Sa(cs,n),us!==null&&Sa(us,n),hs!==null&&Sa(hs,n),dl.forEach(e),pl.forEach(e),t=0;t<Qr.length;t++)i=Qr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Qr.length&&(t=Qr[0],t.blockedOn===null);)rx(t),t.blockedOn===null&&Qr.shift()}var Go=kr.ReactCurrentBatchConfig,bu=!0;function LM(n,e,t,i){var r=Rt,s=Go.transition;Go.transition=null;try{Rt=1,Jp(n,e,t,i)}finally{Rt=r,Go.transition=s}}function IM(n,e,t,i){var r=Rt,s=Go.transition;Go.transition=null;try{Rt=4,Jp(n,e,t,i)}finally{Rt=r,Go.transition=s}}function Jp(n,e,t,i){if(bu){var r=md(n,e,t,i);if(r===null)Xh(n,e,i,Ru,t),U0(n,i);else if(CM(r,n,e,t,i))i.stopPropagation();else if(U0(n,i),e&4&&-1<RM.indexOf(n)){for(;r!==null;){var s=Vl(r);if(s!==null&&ex(s),s=md(n,e,t,i),s===null&&Xh(n,e,i,Ru,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else Xh(n,e,i,null,t)}}var Ru=null;function md(n,e,t,i){if(Ru=null,n=Yp(i),n=Fs(n),n!==null)if(e=no(n),e===null)n=null;else if(t=e.tag,t===13){if(n=q_(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return Ru=n,null}function sx(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(xM()){case $p:return 1;case Z_:return 4;case Tu:case yM:return 16;case J_:return 536870912;default:return 16}default:return 16}}var ns=null,Qp=null,iu=null;function ox(){if(iu)return iu;var n,e=Qp,t=e.length,i,r="value"in ns?ns.value:ns.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return iu=r.slice(n,1<i?1-i:void 0)}function ru(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function ic(){return!0}function O0(){return!1}function yi(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?ic:O0,this.isPropagationStopped=O0,this}return Xt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=ic)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=ic)},persist:function(){},isPersistent:ic}),e}var da={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},jp=yi(da),Gl=Xt({},da,{view:0,detail:0}),NM=yi(Gl),Fh,Oh,wa,ch=Xt({},Gl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:em,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==wa&&(wa&&n.type==="mousemove"?(Fh=n.screenX-wa.screenX,Oh=n.screenY-wa.screenY):Oh=Fh=0,wa=n),Fh)},movementY:function(n){return"movementY"in n?n.movementY:Oh}}),k0=yi(ch),DM=Xt({},ch,{dataTransfer:0}),UM=yi(DM),FM=Xt({},Gl,{relatedTarget:0}),kh=yi(FM),OM=Xt({},da,{animationName:0,elapsedTime:0,pseudoElement:0}),kM=yi(OM),zM=Xt({},da,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),BM=yi(zM),HM=Xt({},da,{data:0}),z0=yi(HM),GM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},VM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},WM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function XM(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=WM[n])?!!e[n]:!1}function em(){return XM}var qM=Xt({},Gl,{key:function(n){if(n.key){var e=GM[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=ru(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?VM[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:em,charCode:function(n){return n.type==="keypress"?ru(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?ru(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),YM=yi(qM),$M=Xt({},ch,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),B0=yi($M),KM=Xt({},Gl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:em}),ZM=yi(KM),JM=Xt({},da,{propertyName:0,elapsedTime:0,pseudoElement:0}),QM=yi(JM),jM=Xt({},ch,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),eS=yi(jM),tS=[9,13,27,32],tm=Ir&&"CompositionEvent"in window,Qa=null;Ir&&"documentMode"in document&&(Qa=document.documentMode);var nS=Ir&&"TextEvent"in window&&!Qa,ax=Ir&&(!tm||Qa&&8<Qa&&11>=Qa),H0=" ",G0=!1;function lx(n,e){switch(n){case"keyup":return tS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function cx(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Ao=!1;function iS(n,e){switch(n){case"compositionend":return cx(e);case"keypress":return e.which!==32?null:(G0=!0,H0);case"textInput":return n=e.data,n===H0&&G0?null:n;default:return null}}function rS(n,e){if(Ao)return n==="compositionend"||!tm&&lx(n,e)?(n=ox(),iu=Qp=ns=null,Ao=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return ax&&e.locale!=="ko"?null:e.data;default:return null}}var sS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function V0(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!sS[n.type]:e==="textarea"}function ux(n,e,t,i){H_(i),e=Cu(e,"onChange"),0<e.length&&(t=new jp("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var ja=null,gl=null;function oS(n){Mx(n,0)}function uh(n){var e=Co(n);if(D_(e))return n}function aS(n,e){if(n==="change")return e}var hx=!1;if(Ir){var zh;if(Ir){var Bh="oninput"in document;if(!Bh){var W0=document.createElement("div");W0.setAttribute("oninput","return;"),Bh=typeof W0.oninput=="function"}zh=Bh}else zh=!1;hx=zh&&(!document.documentMode||9<document.documentMode)}function X0(){ja&&(ja.detachEvent("onpropertychange",fx),gl=ja=null)}function fx(n){if(n.propertyName==="value"&&uh(gl)){var e=[];ux(e,gl,n,Yp(n)),X_(oS,e)}}function lS(n,e,t){n==="focusin"?(X0(),ja=e,gl=t,ja.attachEvent("onpropertychange",fx)):n==="focusout"&&X0()}function cS(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return uh(gl)}function uS(n,e){if(n==="click")return uh(e)}function hS(n,e){if(n==="input"||n==="change")return uh(e)}function fS(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Zi=typeof Object.is=="function"?Object.is:fS;function vl(n,e){if(Zi(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!Jf.call(e,r)||!Zi(n[r],e[r]))return!1}return!0}function q0(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Y0(n,e){var t=q0(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=q0(t)}}function dx(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?dx(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function px(){for(var n=window,e=Su();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Su(n.document)}return e}function nm(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function dS(n){var e=px(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&dx(t.ownerDocument.documentElement,t)){if(i!==null&&nm(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=Y0(t,s);var o=Y0(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var pS=Ir&&"documentMode"in document&&11>=document.documentMode,bo=null,gd=null,el=null,vd=!1;function $0(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;vd||bo==null||bo!==Su(i)||(i=bo,"selectionStart"in i&&nm(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),el&&vl(el,i)||(el=i,i=Cu(gd,"onSelect"),0<i.length&&(e=new jp("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=bo)))}function rc(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var Ro={animationend:rc("Animation","AnimationEnd"),animationiteration:rc("Animation","AnimationIteration"),animationstart:rc("Animation","AnimationStart"),transitionend:rc("Transition","TransitionEnd")},Hh={},mx={};Ir&&(mx=document.createElement("div").style,"AnimationEvent"in window||(delete Ro.animationend.animation,delete Ro.animationiteration.animation,delete Ro.animationstart.animation),"TransitionEvent"in window||delete Ro.transitionend.transition);function hh(n){if(Hh[n])return Hh[n];if(!Ro[n])return n;var e=Ro[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in mx)return Hh[n]=e[t];return n}var gx=hh("animationend"),vx=hh("animationiteration"),_x=hh("animationstart"),xx=hh("transitionend"),yx=new Map,K0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ms(n,e){yx.set(n,e),to(e,[n])}for(var Gh=0;Gh<K0.length;Gh++){var Vh=K0[Gh],mS=Vh.toLowerCase(),gS=Vh[0].toUpperCase()+Vh.slice(1);Ms(mS,"on"+gS)}Ms(gx,"onAnimationEnd");Ms(vx,"onAnimationIteration");Ms(_x,"onAnimationStart");Ms("dblclick","onDoubleClick");Ms("focusin","onFocus");Ms("focusout","onBlur");Ms(xx,"onTransitionEnd");Jo("onMouseEnter",["mouseout","mouseover"]);Jo("onMouseLeave",["mouseout","mouseover"]);Jo("onPointerEnter",["pointerout","pointerover"]);Jo("onPointerLeave",["pointerout","pointerover"]);to("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));to("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));to("onBeforeInput",["compositionend","keypress","textInput","paste"]);to("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));to("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));to("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Va="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),vS=new Set("cancel close invalid load scroll toggle".split(" ").concat(Va));function Z0(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,mM(i,e,void 0,n),n.currentTarget=null}function Mx(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;Z0(r,a,c),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,c=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;Z0(r,a,c),s=l}}}if(Eu)throw n=fd,Eu=!1,fd=null,n}function Dt(n,e){var t=e[Sd];t===void 0&&(t=e[Sd]=new Set);var i=n+"__bubble";t.has(i)||(Sx(e,n,2,!1),t.add(i))}function Wh(n,e,t){var i=0;e&&(i|=4),Sx(t,n,i,e)}var sc="_reactListening"+Math.random().toString(36).slice(2);function _l(n){if(!n[sc]){n[sc]=!0,C_.forEach(function(t){t!=="selectionchange"&&(vS.has(t)||Wh(t,!1,n),Wh(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[sc]||(e[sc]=!0,Wh("selectionchange",!1,e))}}function Sx(n,e,t,i){switch(sx(e)){case 1:var r=LM;break;case 4:r=IM;break;default:r=Jp}t=r.bind(null,e,t,n),r=void 0,!hd||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function Xh(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=Fs(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}X_(function(){var c=s,u=Yp(t),h=[];e:{var f=yx.get(n);if(f!==void 0){var p=jp,m=n;switch(n){case"keypress":if(ru(t)===0)break e;case"keydown":case"keyup":p=YM;break;case"focusin":m="focus",p=kh;break;case"focusout":m="blur",p=kh;break;case"beforeblur":case"afterblur":p=kh;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=k0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=UM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=ZM;break;case gx:case vx:case _x:p=kM;break;case xx:p=QM;break;case"scroll":p=NM;break;case"wheel":p=eS;break;case"copy":case"cut":case"paste":p=BM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=B0}var x=(e&4)!==0,g=!x&&n==="scroll",d=x?f!==null?f+"Capture":null:f;x=[];for(var v=c,y;v!==null;){y=v;var M=y.stateNode;if(y.tag===5&&M!==null&&(y=M,d!==null&&(M=fl(v,d),M!=null&&x.push(xl(v,M,y)))),g)break;v=v.return}0<x.length&&(f=new p(f,m,null,t,u),h.push({event:f,listeners:x}))}}if(!(e&7)){e:{if(f=n==="mouseover"||n==="pointerover",p=n==="mouseout"||n==="pointerout",f&&t!==cd&&(m=t.relatedTarget||t.fromElement)&&(Fs(m)||m[Nr]))break e;if((p||f)&&(f=u.window===u?u:(f=u.ownerDocument)?f.defaultView||f.parentWindow:window,p?(m=t.relatedTarget||t.toElement,p=c,m=m?Fs(m):null,m!==null&&(g=no(m),m!==g||m.tag!==5&&m.tag!==6)&&(m=null)):(p=null,m=c),p!==m)){if(x=k0,M="onMouseLeave",d="onMouseEnter",v="mouse",(n==="pointerout"||n==="pointerover")&&(x=B0,M="onPointerLeave",d="onPointerEnter",v="pointer"),g=p==null?f:Co(p),y=m==null?f:Co(m),f=new x(M,v+"leave",p,t,u),f.target=g,f.relatedTarget=y,M=null,Fs(u)===c&&(x=new x(d,v+"enter",m,t,u),x.target=y,x.relatedTarget=g,M=x),g=M,p&&m)t:{for(x=p,d=m,v=0,y=x;y;y=ro(y))v++;for(y=0,M=d;M;M=ro(M))y++;for(;0<v-y;)x=ro(x),v--;for(;0<y-v;)d=ro(d),y--;for(;v--;){if(x===d||d!==null&&x===d.alternate)break t;x=ro(x),d=ro(d)}x=null}else x=null;p!==null&&J0(h,f,p,x,!1),m!==null&&g!==null&&J0(h,g,m,x,!0)}}e:{if(f=c?Co(c):window,p=f.nodeName&&f.nodeName.toLowerCase(),p==="select"||p==="input"&&f.type==="file")var T=aS;else if(V0(f))if(hx)T=hS;else{T=cS;var E=lS}else(p=f.nodeName)&&p.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(T=uS);if(T&&(T=T(n,c))){ux(h,T,t,u);break e}E&&E(n,f,c),n==="focusout"&&(E=f._wrapperState)&&E.controlled&&f.type==="number"&&rd(f,"number",f.value)}switch(E=c?Co(c):window,n){case"focusin":(V0(E)||E.contentEditable==="true")&&(bo=E,gd=c,el=null);break;case"focusout":el=gd=bo=null;break;case"mousedown":vd=!0;break;case"contextmenu":case"mouseup":case"dragend":vd=!1,$0(h,t,u);break;case"selectionchange":if(pS)break;case"keydown":case"keyup":$0(h,t,u)}var _;if(tm)e:{switch(n){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else Ao?lx(n,t)&&(S="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(S="onCompositionStart");S&&(ax&&t.locale!=="ko"&&(Ao||S!=="onCompositionStart"?S==="onCompositionEnd"&&Ao&&(_=ox()):(ns=u,Qp="value"in ns?ns.value:ns.textContent,Ao=!0)),E=Cu(c,S),0<E.length&&(S=new z0(S,n,null,t,u),h.push({event:S,listeners:E}),_?S.data=_:(_=cx(t),_!==null&&(S.data=_)))),(_=nS?iS(n,t):rS(n,t))&&(c=Cu(c,"onBeforeInput"),0<c.length&&(u=new z0("onBeforeInput","beforeinput",null,t,u),h.push({event:u,listeners:c}),u.data=_))}Mx(h,e)})}function xl(n,e,t){return{instance:n,listener:e,currentTarget:t}}function Cu(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=fl(n,t),s!=null&&i.unshift(xl(n,s,r)),s=fl(n,e),s!=null&&i.push(xl(n,s,r))),n=n.return}return i}function ro(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function J0(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,r?(l=fl(t,s),l!=null&&o.unshift(xl(t,l,a))):r||(l=fl(t,s),l!=null&&o.push(xl(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var _S=/\r\n?/g,xS=/\u0000|\uFFFD/g;function Q0(n){return(typeof n=="string"?n:""+n).replace(_S,`
`).replace(xS,"")}function oc(n,e,t){if(e=Q0(e),Q0(n)!==e&&t)throw Error(ye(425))}function Pu(){}var _d=null,xd=null;function yd(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Md=typeof setTimeout=="function"?setTimeout:void 0,yS=typeof clearTimeout=="function"?clearTimeout:void 0,j0=typeof Promise=="function"?Promise:void 0,MS=typeof queueMicrotask=="function"?queueMicrotask:typeof j0<"u"?function(n){return j0.resolve(null).then(n).catch(SS)}:Md;function SS(n){setTimeout(function(){throw n})}function qh(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),ml(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);ml(e)}function fs(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function eg(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var pa=Math.random().toString(36).slice(2),or="__reactFiber$"+pa,yl="__reactProps$"+pa,Nr="__reactContainer$"+pa,Sd="__reactEvents$"+pa,wS="__reactListeners$"+pa,ES="__reactHandles$"+pa;function Fs(n){var e=n[or];if(e)return e;for(var t=n.parentNode;t;){if(e=t[Nr]||t[or]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=eg(n);n!==null;){if(t=n[or])return t;n=eg(n)}return e}n=t,t=n.parentNode}return null}function Vl(n){return n=n[or]||n[Nr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Co(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(ye(33))}function fh(n){return n[yl]||null}var wd=[],Po=-1;function Ss(n){return{current:n}}function Ft(n){0>Po||(n.current=wd[Po],wd[Po]=null,Po--)}function Nt(n,e){Po++,wd[Po]=n.current,n.current=e}var _s={},Fn=Ss(_s),ri=Ss(!1),Vs=_s;function Qo(n,e){var t=n.type.contextTypes;if(!t)return _s;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function si(n){return n=n.childContextTypes,n!=null}function Lu(){Ft(ri),Ft(Fn)}function tg(n,e,t){if(Fn.current!==_s)throw Error(ye(168));Nt(Fn,e),Nt(ri,t)}function wx(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(ye(108,lM(n)||"Unknown",r));return Xt({},t,i)}function Iu(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||_s,Vs=Fn.current,Nt(Fn,n),Nt(ri,ri.current),!0}function ng(n,e,t){var i=n.stateNode;if(!i)throw Error(ye(169));t?(n=wx(n,e,Vs),i.__reactInternalMemoizedMergedChildContext=n,Ft(ri),Ft(Fn),Nt(Fn,n)):Ft(ri),Nt(ri,t)}var wr=null,dh=!1,Yh=!1;function Ex(n){wr===null?wr=[n]:wr.push(n)}function TS(n){dh=!0,Ex(n)}function ws(){if(!Yh&&wr!==null){Yh=!0;var n=0,e=Rt;try{var t=wr;for(Rt=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}wr=null,dh=!1}catch(r){throw wr!==null&&(wr=wr.slice(n+1)),K_($p,ws),r}finally{Rt=e,Yh=!1}}return null}var Lo=[],Io=0,Nu=null,Du=0,Ai=[],bi=0,Ws=null,Tr=1,Ar="";function Is(n,e){Lo[Io++]=Du,Lo[Io++]=Nu,Nu=n,Du=e}function Tx(n,e,t){Ai[bi++]=Tr,Ai[bi++]=Ar,Ai[bi++]=Ws,Ws=n;var i=Tr;n=Ar;var r=32-$i(i)-1;i&=~(1<<r),t+=1;var s=32-$i(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,Tr=1<<32-$i(e)+r|t<<r|i,Ar=s+n}else Tr=1<<s|t<<r|i,Ar=n}function im(n){n.return!==null&&(Is(n,1),Tx(n,1,0))}function rm(n){for(;n===Nu;)Nu=Lo[--Io],Lo[Io]=null,Du=Lo[--Io],Lo[Io]=null;for(;n===Ws;)Ws=Ai[--bi],Ai[bi]=null,Ar=Ai[--bi],Ai[bi]=null,Tr=Ai[--bi],Ai[bi]=null}var vi=null,gi=null,Ot=!1,Gi=null;function Ax(n,e){var t=Ci(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function ig(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,vi=n,gi=fs(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,vi=n,gi=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=Ws!==null?{id:Tr,overflow:Ar}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=Ci(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,vi=n,gi=null,!0):!1;default:return!1}}function Ed(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Td(n){if(Ot){var e=gi;if(e){var t=e;if(!ig(n,e)){if(Ed(n))throw Error(ye(418));e=fs(t.nextSibling);var i=vi;e&&ig(n,e)?Ax(i,t):(n.flags=n.flags&-4097|2,Ot=!1,vi=n)}}else{if(Ed(n))throw Error(ye(418));n.flags=n.flags&-4097|2,Ot=!1,vi=n}}}function rg(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;vi=n}function ac(n){if(n!==vi)return!1;if(!Ot)return rg(n),Ot=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!yd(n.type,n.memoizedProps)),e&&(e=gi)){if(Ed(n))throw bx(),Error(ye(418));for(;e;)Ax(n,e),e=fs(e.nextSibling)}if(rg(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(ye(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){gi=fs(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}gi=null}}else gi=vi?fs(n.stateNode.nextSibling):null;return!0}function bx(){for(var n=gi;n;)n=fs(n.nextSibling)}function jo(){gi=vi=null,Ot=!1}function sm(n){Gi===null?Gi=[n]:Gi.push(n)}var AS=kr.ReactCurrentBatchConfig;function Ea(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(ye(309));var i=t.stateNode}if(!i)throw Error(ye(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(ye(284));if(!t._owner)throw Error(ye(290,n))}return n}function lc(n,e){throw n=Object.prototype.toString.call(e),Error(ye(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function sg(n){var e=n._init;return e(n._payload)}function Rx(n){function e(d,v){if(n){var y=d.deletions;y===null?(d.deletions=[v],d.flags|=16):y.push(v)}}function t(d,v){if(!n)return null;for(;v!==null;)e(d,v),v=v.sibling;return null}function i(d,v){for(d=new Map;v!==null;)v.key!==null?d.set(v.key,v):d.set(v.index,v),v=v.sibling;return d}function r(d,v){return d=gs(d,v),d.index=0,d.sibling=null,d}function s(d,v,y){return d.index=y,n?(y=d.alternate,y!==null?(y=y.index,y<v?(d.flags|=2,v):y):(d.flags|=2,v)):(d.flags|=1048576,v)}function o(d){return n&&d.alternate===null&&(d.flags|=2),d}function a(d,v,y,M){return v===null||v.tag!==6?(v=ef(y,d.mode,M),v.return=d,v):(v=r(v,y),v.return=d,v)}function l(d,v,y,M){var T=y.type;return T===To?u(d,v,y.props.children,M,y.key):v!==null&&(v.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Kr&&sg(T)===v.type)?(M=r(v,y.props),M.ref=Ea(d,v,y),M.return=d,M):(M=hu(y.type,y.key,y.props,null,d.mode,M),M.ref=Ea(d,v,y),M.return=d,M)}function c(d,v,y,M){return v===null||v.tag!==4||v.stateNode.containerInfo!==y.containerInfo||v.stateNode.implementation!==y.implementation?(v=tf(y,d.mode,M),v.return=d,v):(v=r(v,y.children||[]),v.return=d,v)}function u(d,v,y,M,T){return v===null||v.tag!==7?(v=Bs(y,d.mode,M,T),v.return=d,v):(v=r(v,y),v.return=d,v)}function h(d,v,y){if(typeof v=="string"&&v!==""||typeof v=="number")return v=ef(""+v,d.mode,y),v.return=d,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Jl:return y=hu(v.type,v.key,v.props,null,d.mode,y),y.ref=Ea(d,null,v),y.return=d,y;case Eo:return v=tf(v,d.mode,y),v.return=d,v;case Kr:var M=v._init;return h(d,M(v._payload),y)}if(Ha(v)||xa(v))return v=Bs(v,d.mode,y,null),v.return=d,v;lc(d,v)}return null}function f(d,v,y,M){var T=v!==null?v.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return T!==null?null:a(d,v,""+y,M);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Jl:return y.key===T?l(d,v,y,M):null;case Eo:return y.key===T?c(d,v,y,M):null;case Kr:return T=y._init,f(d,v,T(y._payload),M)}if(Ha(y)||xa(y))return T!==null?null:u(d,v,y,M,null);lc(d,y)}return null}function p(d,v,y,M,T){if(typeof M=="string"&&M!==""||typeof M=="number")return d=d.get(y)||null,a(v,d,""+M,T);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case Jl:return d=d.get(M.key===null?y:M.key)||null,l(v,d,M,T);case Eo:return d=d.get(M.key===null?y:M.key)||null,c(v,d,M,T);case Kr:var E=M._init;return p(d,v,y,E(M._payload),T)}if(Ha(M)||xa(M))return d=d.get(y)||null,u(v,d,M,T,null);lc(v,M)}return null}function m(d,v,y,M){for(var T=null,E=null,_=v,S=v=0,L=null;_!==null&&S<y.length;S++){_.index>S?(L=_,_=null):L=_.sibling;var R=f(d,_,y[S],M);if(R===null){_===null&&(_=L);break}n&&_&&R.alternate===null&&e(d,_),v=s(R,v,S),E===null?T=R:E.sibling=R,E=R,_=L}if(S===y.length)return t(d,_),Ot&&Is(d,S),T;if(_===null){for(;S<y.length;S++)_=h(d,y[S],M),_!==null&&(v=s(_,v,S),E===null?T=_:E.sibling=_,E=_);return Ot&&Is(d,S),T}for(_=i(d,_);S<y.length;S++)L=p(_,d,S,y[S],M),L!==null&&(n&&L.alternate!==null&&_.delete(L.key===null?S:L.key),v=s(L,v,S),E===null?T=L:E.sibling=L,E=L);return n&&_.forEach(function(N){return e(d,N)}),Ot&&Is(d,S),T}function x(d,v,y,M){var T=xa(y);if(typeof T!="function")throw Error(ye(150));if(y=T.call(y),y==null)throw Error(ye(151));for(var E=T=null,_=v,S=v=0,L=null,R=y.next();_!==null&&!R.done;S++,R=y.next()){_.index>S?(L=_,_=null):L=_.sibling;var N=f(d,_,R.value,M);if(N===null){_===null&&(_=L);break}n&&_&&N.alternate===null&&e(d,_),v=s(N,v,S),E===null?T=N:E.sibling=N,E=N,_=L}if(R.done)return t(d,_),Ot&&Is(d,S),T;if(_===null){for(;!R.done;S++,R=y.next())R=h(d,R.value,M),R!==null&&(v=s(R,v,S),E===null?T=R:E.sibling=R,E=R);return Ot&&Is(d,S),T}for(_=i(d,_);!R.done;S++,R=y.next())R=p(_,d,S,R.value,M),R!==null&&(n&&R.alternate!==null&&_.delete(R.key===null?S:R.key),v=s(R,v,S),E===null?T=R:E.sibling=R,E=R);return n&&_.forEach(function(D){return e(d,D)}),Ot&&Is(d,S),T}function g(d,v,y,M){if(typeof y=="object"&&y!==null&&y.type===To&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case Jl:e:{for(var T=y.key,E=v;E!==null;){if(E.key===T){if(T=y.type,T===To){if(E.tag===7){t(d,E.sibling),v=r(E,y.props.children),v.return=d,d=v;break e}}else if(E.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Kr&&sg(T)===E.type){t(d,E.sibling),v=r(E,y.props),v.ref=Ea(d,E,y),v.return=d,d=v;break e}t(d,E);break}else e(d,E);E=E.sibling}y.type===To?(v=Bs(y.props.children,d.mode,M,y.key),v.return=d,d=v):(M=hu(y.type,y.key,y.props,null,d.mode,M),M.ref=Ea(d,v,y),M.return=d,d=M)}return o(d);case Eo:e:{for(E=y.key;v!==null;){if(v.key===E)if(v.tag===4&&v.stateNode.containerInfo===y.containerInfo&&v.stateNode.implementation===y.implementation){t(d,v.sibling),v=r(v,y.children||[]),v.return=d,d=v;break e}else{t(d,v);break}else e(d,v);v=v.sibling}v=tf(y,d.mode,M),v.return=d,d=v}return o(d);case Kr:return E=y._init,g(d,v,E(y._payload),M)}if(Ha(y))return m(d,v,y,M);if(xa(y))return x(d,v,y,M);lc(d,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,v!==null&&v.tag===6?(t(d,v.sibling),v=r(v,y),v.return=d,d=v):(t(d,v),v=ef(y,d.mode,M),v.return=d,d=v),o(d)):t(d,v)}return g}var ea=Rx(!0),Cx=Rx(!1),Uu=Ss(null),Fu=null,No=null,om=null;function am(){om=No=Fu=null}function lm(n){var e=Uu.current;Ft(Uu),n._currentValue=e}function Ad(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function Vo(n,e){Fu=n,om=No=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(ni=!0),n.firstContext=null)}function Li(n){var e=n._currentValue;if(om!==n)if(n={context:n,memoizedValue:e,next:null},No===null){if(Fu===null)throw Error(ye(308));No=n,Fu.dependencies={lanes:0,firstContext:n}}else No=No.next=n;return e}var Os=null;function cm(n){Os===null?Os=[n]:Os.push(n)}function Px(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,cm(e)):(t.next=r.next,r.next=t),e.interleaved=t,Dr(n,i)}function Dr(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Zr=!1;function um(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Lx(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Cr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function ds(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,yt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Dr(n,t)}return r=i.interleaved,r===null?(e.next=e,cm(i)):(e.next=r.next,r.next=e),i.interleaved=e,Dr(n,t)}function su(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Kp(n,t)}}function og(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function Ou(n,e,t,i){var r=n.updateQueue;Zr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,c=l.next;l.next=null,o===null?s=c:o.next=c,o=l;var u=n.alternate;u!==null&&(u=u.updateQueue,a=u.lastBaseUpdate,a!==o&&(a===null?u.firstBaseUpdate=c:a.next=c,u.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;o=0,u=c=l=null,a=s;do{var f=a.lane,p=a.eventTime;if((i&f)===f){u!==null&&(u=u.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var m=n,x=a;switch(f=e,p=t,x.tag){case 1:if(m=x.payload,typeof m=="function"){h=m.call(p,h,f);break e}h=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=x.payload,f=typeof m=="function"?m.call(p,h,f):m,f==null)break e;h=Xt({},h,f);break e;case 2:Zr=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,f=r.effects,f===null?r.effects=[a]:f.push(a))}else p={eventTime:p,lane:f,tag:a.tag,payload:a.payload,callback:a.callback,next:null},u===null?(c=u=p,l=h):u=u.next=p,o|=f;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;f=a,a=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(u===null&&(l=h),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=u,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);qs|=o,n.lanes=o,n.memoizedState=h}}function ag(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(ye(191,r));r.call(i)}}}var Wl={},ur=Ss(Wl),Ml=Ss(Wl),Sl=Ss(Wl);function ks(n){if(n===Wl)throw Error(ye(174));return n}function hm(n,e){switch(Nt(Sl,e),Nt(Ml,n),Nt(ur,Wl),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:od(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=od(e,n)}Ft(ur),Nt(ur,e)}function ta(){Ft(ur),Ft(Ml),Ft(Sl)}function Ix(n){ks(Sl.current);var e=ks(ur.current),t=od(e,n.type);e!==t&&(Nt(Ml,n),Nt(ur,t))}function fm(n){Ml.current===n&&(Ft(ur),Ft(Ml))}var Bt=Ss(0);function ku(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var $h=[];function dm(){for(var n=0;n<$h.length;n++)$h[n]._workInProgressVersionPrimary=null;$h.length=0}var ou=kr.ReactCurrentDispatcher,Kh=kr.ReactCurrentBatchConfig,Xs=0,Wt=null,sn=null,dn=null,zu=!1,tl=!1,wl=0,bS=0;function An(){throw Error(ye(321))}function pm(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Zi(n[t],e[t]))return!1;return!0}function mm(n,e,t,i,r,s){if(Xs=s,Wt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,ou.current=n===null||n.memoizedState===null?LS:IS,n=t(i,r),tl){s=0;do{if(tl=!1,wl=0,25<=s)throw Error(ye(301));s+=1,dn=sn=null,e.updateQueue=null,ou.current=NS,n=t(i,r)}while(tl)}if(ou.current=Bu,e=sn!==null&&sn.next!==null,Xs=0,dn=sn=Wt=null,zu=!1,e)throw Error(ye(300));return n}function gm(){var n=wl!==0;return wl=0,n}function nr(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return dn===null?Wt.memoizedState=dn=n:dn=dn.next=n,dn}function Ii(){if(sn===null){var n=Wt.alternate;n=n!==null?n.memoizedState:null}else n=sn.next;var e=dn===null?Wt.memoizedState:dn.next;if(e!==null)dn=e,sn=n;else{if(n===null)throw Error(ye(310));sn=n,n={memoizedState:sn.memoizedState,baseState:sn.baseState,baseQueue:sn.baseQueue,queue:sn.queue,next:null},dn===null?Wt.memoizedState=dn=n:dn=dn.next=n}return dn}function El(n,e){return typeof e=="function"?e(n):e}function Zh(n){var e=Ii(),t=e.queue;if(t===null)throw Error(ye(311));t.lastRenderedReducer=n;var i=sn,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,c=s;do{var u=c.lane;if((Xs&u)===u)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:n(i,c.action);else{var h={lane:u,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=h,o=i):l=l.next=h,Wt.lanes|=u,qs|=u}c=c.next}while(c!==null&&c!==s);l===null?o=i:l.next=a,Zi(i,e.memoizedState)||(ni=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Wt.lanes|=s,qs|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function Jh(n){var e=Ii(),t=e.queue;if(t===null)throw Error(ye(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);Zi(s,e.memoizedState)||(ni=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function Nx(){}function Dx(n,e){var t=Wt,i=Ii(),r=e(),s=!Zi(i.memoizedState,r);if(s&&(i.memoizedState=r,ni=!0),i=i.queue,vm(Ox.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||dn!==null&&dn.memoizedState.tag&1){if(t.flags|=2048,Tl(9,Fx.bind(null,t,i,r,e),void 0,null),pn===null)throw Error(ye(349));Xs&30||Ux(t,e,r)}return r}function Ux(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Wt.updateQueue,e===null?(e={lastEffect:null,stores:null},Wt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function Fx(n,e,t,i){e.value=t,e.getSnapshot=i,kx(e)&&zx(n)}function Ox(n,e,t){return t(function(){kx(e)&&zx(n)})}function kx(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Zi(n,t)}catch{return!0}}function zx(n){var e=Dr(n,1);e!==null&&Ki(e,n,1,-1)}function lg(n){var e=nr();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:El,lastRenderedState:n},e.queue=n,n=n.dispatch=PS.bind(null,Wt,n),[e.memoizedState,n]}function Tl(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Wt.updateQueue,e===null?(e={lastEffect:null,stores:null},Wt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function Bx(){return Ii().memoizedState}function au(n,e,t,i){var r=nr();Wt.flags|=n,r.memoizedState=Tl(1|e,t,void 0,i===void 0?null:i)}function ph(n,e,t,i){var r=Ii();i=i===void 0?null:i;var s=void 0;if(sn!==null){var o=sn.memoizedState;if(s=o.destroy,i!==null&&pm(i,o.deps)){r.memoizedState=Tl(e,t,s,i);return}}Wt.flags|=n,r.memoizedState=Tl(1|e,t,s,i)}function cg(n,e){return au(8390656,8,n,e)}function vm(n,e){return ph(2048,8,n,e)}function Hx(n,e){return ph(4,2,n,e)}function Gx(n,e){return ph(4,4,n,e)}function Vx(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function Wx(n,e,t){return t=t!=null?t.concat([n]):null,ph(4,4,Vx.bind(null,e,n),t)}function _m(){}function Xx(n,e){var t=Ii();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&pm(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function qx(n,e){var t=Ii();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&pm(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function Yx(n,e,t){return Xs&21?(Zi(t,e)||(t=Q_(),Wt.lanes|=t,qs|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,ni=!0),n.memoizedState=t)}function RS(n,e){var t=Rt;Rt=t!==0&&4>t?t:4,n(!0);var i=Kh.transition;Kh.transition={};try{n(!1),e()}finally{Rt=t,Kh.transition=i}}function $x(){return Ii().memoizedState}function CS(n,e,t){var i=ms(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},Kx(n))Zx(e,t);else if(t=Px(n,e,t,i),t!==null){var r=Xn();Ki(t,n,i,r),Jx(t,e,i)}}function PS(n,e,t){var i=ms(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(Kx(n))Zx(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,Zi(a,o)){var l=e.interleaved;l===null?(r.next=r,cm(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=Px(n,e,r,i),t!==null&&(r=Xn(),Ki(t,n,i,r),Jx(t,e,i))}}function Kx(n){var e=n.alternate;return n===Wt||e!==null&&e===Wt}function Zx(n,e){tl=zu=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function Jx(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Kp(n,t)}}var Bu={readContext:Li,useCallback:An,useContext:An,useEffect:An,useImperativeHandle:An,useInsertionEffect:An,useLayoutEffect:An,useMemo:An,useReducer:An,useRef:An,useState:An,useDebugValue:An,useDeferredValue:An,useTransition:An,useMutableSource:An,useSyncExternalStore:An,useId:An,unstable_isNewReconciler:!1},LS={readContext:Li,useCallback:function(n,e){return nr().memoizedState=[n,e===void 0?null:e],n},useContext:Li,useEffect:cg,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,au(4194308,4,Vx.bind(null,e,n),t)},useLayoutEffect:function(n,e){return au(4194308,4,n,e)},useInsertionEffect:function(n,e){return au(4,2,n,e)},useMemo:function(n,e){var t=nr();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=nr();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=CS.bind(null,Wt,n),[i.memoizedState,n]},useRef:function(n){var e=nr();return n={current:n},e.memoizedState=n},useState:lg,useDebugValue:_m,useDeferredValue:function(n){return nr().memoizedState=n},useTransition:function(){var n=lg(!1),e=n[0];return n=RS.bind(null,n[1]),nr().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Wt,r=nr();if(Ot){if(t===void 0)throw Error(ye(407));t=t()}else{if(t=e(),pn===null)throw Error(ye(349));Xs&30||Ux(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,cg(Ox.bind(null,i,s,n),[n]),i.flags|=2048,Tl(9,Fx.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=nr(),e=pn.identifierPrefix;if(Ot){var t=Ar,i=Tr;t=(i&~(1<<32-$i(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=wl++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=bS++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},IS={readContext:Li,useCallback:Xx,useContext:Li,useEffect:vm,useImperativeHandle:Wx,useInsertionEffect:Hx,useLayoutEffect:Gx,useMemo:qx,useReducer:Zh,useRef:Bx,useState:function(){return Zh(El)},useDebugValue:_m,useDeferredValue:function(n){var e=Ii();return Yx(e,sn.memoizedState,n)},useTransition:function(){var n=Zh(El)[0],e=Ii().memoizedState;return[n,e]},useMutableSource:Nx,useSyncExternalStore:Dx,useId:$x,unstable_isNewReconciler:!1},NS={readContext:Li,useCallback:Xx,useContext:Li,useEffect:vm,useImperativeHandle:Wx,useInsertionEffect:Hx,useLayoutEffect:Gx,useMemo:qx,useReducer:Jh,useRef:Bx,useState:function(){return Jh(El)},useDebugValue:_m,useDeferredValue:function(n){var e=Ii();return sn===null?e.memoizedState=n:Yx(e,sn.memoizedState,n)},useTransition:function(){var n=Jh(El)[0],e=Ii().memoizedState;return[n,e]},useMutableSource:Nx,useSyncExternalStore:Dx,useId:$x,unstable_isNewReconciler:!1};function zi(n,e){if(n&&n.defaultProps){e=Xt({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function bd(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Xt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var mh={isMounted:function(n){return(n=n._reactInternals)?no(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=Xn(),r=ms(n),s=Cr(i,r);s.payload=e,t!=null&&(s.callback=t),e=ds(n,s,r),e!==null&&(Ki(e,n,r,i),su(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=Xn(),r=ms(n),s=Cr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=ds(n,s,r),e!==null&&(Ki(e,n,r,i),su(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=Xn(),i=ms(n),r=Cr(t,i);r.tag=2,e!=null&&(r.callback=e),e=ds(n,r,i),e!==null&&(Ki(e,n,i,t),su(e,n,i))}};function ug(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!vl(t,i)||!vl(r,s):!0}function Qx(n,e,t){var i=!1,r=_s,s=e.contextType;return typeof s=="object"&&s!==null?s=Li(s):(r=si(e)?Vs:Fn.current,i=e.contextTypes,s=(i=i!=null)?Qo(n,r):_s),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=mh,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function hg(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&mh.enqueueReplaceState(e,e.state,null)}function Rd(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},um(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Li(s):(s=si(e)?Vs:Fn.current,r.context=Qo(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(bd(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&mh.enqueueReplaceState(r,r.state,null),Ou(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function na(n,e){try{var t="",i=e;do t+=aM(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function Qh(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function Cd(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var DS=typeof WeakMap=="function"?WeakMap:Map;function jx(n,e,t){t=Cr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){Gu||(Gu=!0,zd=i),Cd(n,e)},t}function ey(n,e,t){t=Cr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){Cd(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){Cd(n,e),typeof i!="function"&&(ps===null?ps=new Set([this]):ps.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function fg(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new DS;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=$S.bind(null,n,e,t),e.then(n,n))}function dg(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function pg(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=Cr(-1,1),e.tag=2,ds(t,e,1))),t.lanes|=1),n)}var US=kr.ReactCurrentOwner,ni=!1;function Vn(n,e,t,i){e.child=n===null?Cx(e,null,t,i):ea(e,n.child,t,i)}function mg(n,e,t,i,r){t=t.render;var s=e.ref;return Vo(e,r),i=mm(n,e,t,i,s,r),t=gm(),n!==null&&!ni?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Ur(n,e,r)):(Ot&&t&&im(e),e.flags|=1,Vn(n,e,i,r),e.child)}function gg(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!Am(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,ty(n,e,s,i,r)):(n=hu(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:vl,t(o,i)&&n.ref===e.ref)return Ur(n,e,r)}return e.flags|=1,n=gs(s,i),n.ref=e.ref,n.return=e,e.child=n}function ty(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(vl(s,i)&&n.ref===e.ref)if(ni=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(ni=!0);else return e.lanes=n.lanes,Ur(n,e,r)}return Pd(n,e,t,i,r)}function ny(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Nt(Uo,ui),ui|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Nt(Uo,ui),ui|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Nt(Uo,ui),ui|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Nt(Uo,ui),ui|=i;return Vn(n,e,r,t),e.child}function iy(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function Pd(n,e,t,i,r){var s=si(t)?Vs:Fn.current;return s=Qo(e,s),Vo(e,r),t=mm(n,e,t,i,s,r),i=gm(),n!==null&&!ni?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Ur(n,e,r)):(Ot&&i&&im(e),e.flags|=1,Vn(n,e,t,r),e.child)}function vg(n,e,t,i,r){if(si(t)){var s=!0;Iu(e)}else s=!1;if(Vo(e,r),e.stateNode===null)lu(n,e),Qx(e,t,i),Rd(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,c=t.contextType;typeof c=="object"&&c!==null?c=Li(c):(c=si(t)?Vs:Fn.current,c=Qo(e,c));var u=t.getDerivedStateFromProps,h=typeof u=="function"||typeof o.getSnapshotBeforeUpdate=="function";h||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==c)&&hg(e,o,i,c),Zr=!1;var f=e.memoizedState;o.state=f,Ou(e,i,o,r),l=e.memoizedState,a!==i||f!==l||ri.current||Zr?(typeof u=="function"&&(bd(e,t,u,i),l=e.memoizedState),(a=Zr||ug(e,t,a,i,f,l,c))?(h||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=c,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,Lx(n,e),a=e.memoizedProps,c=e.type===e.elementType?a:zi(e.type,a),o.props=c,h=e.pendingProps,f=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=Li(l):(l=si(t)?Vs:Fn.current,l=Qo(e,l));var p=t.getDerivedStateFromProps;(u=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==h||f!==l)&&hg(e,o,i,l),Zr=!1,f=e.memoizedState,o.state=f,Ou(e,i,o,r);var m=e.memoizedState;a!==h||f!==m||ri.current||Zr?(typeof p=="function"&&(bd(e,t,p,i),m=e.memoizedState),(c=Zr||ug(e,t,c,i,f,m,l)||!1)?(u||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,m,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,m,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),o.props=i,o.state=m,o.context=l,i=c):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),i=!1)}return Ld(n,e,t,i,s,r)}function Ld(n,e,t,i,r,s){iy(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&ng(e,t,!1),Ur(n,e,s);i=e.stateNode,US.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=ea(e,n.child,null,s),e.child=ea(e,null,a,s)):Vn(n,e,a,s),e.memoizedState=i.state,r&&ng(e,t,!0),e.child}function ry(n){var e=n.stateNode;e.pendingContext?tg(n,e.pendingContext,e.pendingContext!==e.context):e.context&&tg(n,e.context,!1),hm(n,e.containerInfo)}function _g(n,e,t,i,r){return jo(),sm(r),e.flags|=256,Vn(n,e,t,i),e.child}var Id={dehydrated:null,treeContext:null,retryLane:0};function Nd(n){return{baseLanes:n,cachePool:null,transitions:null}}function sy(n,e,t){var i=e.pendingProps,r=Bt.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Nt(Bt,r&1),n===null)return Td(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=_h(o,i,0,null),n=Bs(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=Nd(t),e.memoizedState=Id,n):xm(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return FS(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=gs(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=gs(a,s):(s=Bs(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?Nd(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=Id,i}return s=n.child,n=s.sibling,i=gs(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function xm(n,e){return e=_h({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function cc(n,e,t,i){return i!==null&&sm(i),ea(e,n.child,null,t),n=xm(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function FS(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=Qh(Error(ye(422))),cc(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=_h({mode:"visible",children:i.children},r,0,null),s=Bs(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&ea(e,n.child,null,o),e.child.memoizedState=Nd(o),e.memoizedState=Id,s);if(!(e.mode&1))return cc(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(ye(419)),i=Qh(s,i,void 0),cc(n,e,o,i)}if(a=(o&n.childLanes)!==0,ni||a){if(i=pn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Dr(n,r),Ki(i,n,r,-1))}return Tm(),i=Qh(Error(ye(421))),cc(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=KS.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,gi=fs(r.nextSibling),vi=e,Ot=!0,Gi=null,n!==null&&(Ai[bi++]=Tr,Ai[bi++]=Ar,Ai[bi++]=Ws,Tr=n.id,Ar=n.overflow,Ws=e),e=xm(e,i.children),e.flags|=4096,e)}function xg(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),Ad(n.return,e,t)}function jh(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function oy(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Vn(n,e,i.children,t),i=Bt.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&xg(n,t,e);else if(n.tag===19)xg(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Nt(Bt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&ku(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),jh(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&ku(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}jh(e,!0,t,null,s);break;case"together":jh(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function lu(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function Ur(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),qs|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(ye(153));if(e.child!==null){for(n=e.child,t=gs(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=gs(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function OS(n,e,t){switch(e.tag){case 3:ry(e),jo();break;case 5:Ix(e);break;case 1:si(e.type)&&Iu(e);break;case 4:hm(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Nt(Uu,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Nt(Bt,Bt.current&1),e.flags|=128,null):t&e.child.childLanes?sy(n,e,t):(Nt(Bt,Bt.current&1),n=Ur(n,e,t),n!==null?n.sibling:null);Nt(Bt,Bt.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return oy(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Nt(Bt,Bt.current),i)break;return null;case 22:case 23:return e.lanes=0,ny(n,e,t)}return Ur(n,e,t)}var ay,Dd,ly,cy;ay=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Dd=function(){};ly=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,ks(ur.current);var s=null;switch(t){case"input":r=nd(n,r),i=nd(n,i),s=[];break;case"select":r=Xt({},r,{value:void 0}),i=Xt({},i,{value:void 0}),s=[];break;case"textarea":r=sd(n,r),i=sd(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=Pu)}ad(t,i);var o;t=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(ul.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(a=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(c,t)),t=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(ul.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&Dt("scroll",n),s||a===l||(s=[])):(s=s||[]).push(c,l))}t&&(s=s||[]).push("style",t);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};cy=function(n,e,t,i){t!==i&&(e.flags|=4)};function Ta(n,e){if(!Ot)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function bn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function kS(n,e,t){var i=e.pendingProps;switch(rm(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return bn(e),null;case 1:return si(e.type)&&Lu(),bn(e),null;case 3:return i=e.stateNode,ta(),Ft(ri),Ft(Fn),dm(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(ac(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Gi!==null&&(Gd(Gi),Gi=null))),Dd(n,e),bn(e),null;case 5:fm(e);var r=ks(Sl.current);if(t=e.type,n!==null&&e.stateNode!=null)ly(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(ye(166));return bn(e),null}if(n=ks(ur.current),ac(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[or]=e,i[yl]=s,n=(e.mode&1)!==0,t){case"dialog":Dt("cancel",i),Dt("close",i);break;case"iframe":case"object":case"embed":Dt("load",i);break;case"video":case"audio":for(r=0;r<Va.length;r++)Dt(Va[r],i);break;case"source":Dt("error",i);break;case"img":case"image":case"link":Dt("error",i),Dt("load",i);break;case"details":Dt("toggle",i);break;case"input":R0(i,s),Dt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Dt("invalid",i);break;case"textarea":P0(i,s),Dt("invalid",i)}ad(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&oc(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&oc(i.textContent,a,n),r=["children",""+a]):ul.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Dt("scroll",i)}switch(t){case"input":Ql(i),C0(i,s,!0);break;case"textarea":Ql(i),L0(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Pu)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=O_(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[or]=e,n[yl]=i,ay(n,e,!1,!1),e.stateNode=n;e:{switch(o=ld(t,i),t){case"dialog":Dt("cancel",n),Dt("close",n),r=i;break;case"iframe":case"object":case"embed":Dt("load",n),r=i;break;case"video":case"audio":for(r=0;r<Va.length;r++)Dt(Va[r],n);r=i;break;case"source":Dt("error",n),r=i;break;case"img":case"image":case"link":Dt("error",n),Dt("load",n),r=i;break;case"details":Dt("toggle",n),r=i;break;case"input":R0(n,i),r=nd(n,i),Dt("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=Xt({},i,{value:void 0}),Dt("invalid",n);break;case"textarea":P0(n,i),r=sd(n,i),Dt("invalid",n);break;default:r=i}ad(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?B_(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&k_(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&hl(n,l):typeof l=="number"&&hl(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(ul.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Dt("scroll",n):l!=null&&Vp(n,s,l,o))}switch(t){case"input":Ql(n),C0(n,i,!1);break;case"textarea":Ql(n),L0(n);break;case"option":i.value!=null&&n.setAttribute("value",""+vs(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?zo(n,!!i.multiple,s,!1):i.defaultValue!=null&&zo(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=Pu)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return bn(e),null;case 6:if(n&&e.stateNode!=null)cy(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(ye(166));if(t=ks(Sl.current),ks(ur.current),ac(e)){if(i=e.stateNode,t=e.memoizedProps,i[or]=e,(s=i.nodeValue!==t)&&(n=vi,n!==null))switch(n.tag){case 3:oc(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&oc(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[or]=e,e.stateNode=i}return bn(e),null;case 13:if(Ft(Bt),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Ot&&gi!==null&&e.mode&1&&!(e.flags&128))bx(),jo(),e.flags|=98560,s=!1;else if(s=ac(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(ye(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(ye(317));s[or]=e}else jo(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;bn(e),s=!1}else Gi!==null&&(Gd(Gi),Gi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Bt.current&1?on===0&&(on=3):Tm())),e.updateQueue!==null&&(e.flags|=4),bn(e),null);case 4:return ta(),Dd(n,e),n===null&&_l(e.stateNode.containerInfo),bn(e),null;case 10:return lm(e.type._context),bn(e),null;case 17:return si(e.type)&&Lu(),bn(e),null;case 19:if(Ft(Bt),s=e.memoizedState,s===null)return bn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Ta(s,!1);else{if(on!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=ku(n),o!==null){for(e.flags|=128,Ta(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Nt(Bt,Bt.current&1|2),e.child}n=n.sibling}s.tail!==null&&Zt()>ia&&(e.flags|=128,i=!0,Ta(s,!1),e.lanes=4194304)}else{if(!i)if(n=ku(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),Ta(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Ot)return bn(e),null}else 2*Zt()-s.renderingStartTime>ia&&t!==1073741824&&(e.flags|=128,i=!0,Ta(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Zt(),e.sibling=null,t=Bt.current,Nt(Bt,i?t&1|2:t&1),e):(bn(e),null);case 22:case 23:return Em(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?ui&1073741824&&(bn(e),e.subtreeFlags&6&&(e.flags|=8192)):bn(e),null;case 24:return null;case 25:return null}throw Error(ye(156,e.tag))}function zS(n,e){switch(rm(e),e.tag){case 1:return si(e.type)&&Lu(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return ta(),Ft(ri),Ft(Fn),dm(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return fm(e),null;case 13:if(Ft(Bt),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(ye(340));jo()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Ft(Bt),null;case 4:return ta(),null;case 10:return lm(e.type._context),null;case 22:case 23:return Em(),null;case 24:return null;default:return null}}var uc=!1,Pn=!1,BS=typeof WeakSet=="function"?WeakSet:Set,ze=null;function Do(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){$t(n,e,i)}else t.current=null}function Ud(n,e,t){try{t()}catch(i){$t(n,e,i)}}var yg=!1;function HS(n,e){if(_d=bu,n=px(),nm(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,c=0,u=0,h=n,f=null;t:for(;;){for(var p;h!==t||r!==0&&h.nodeType!==3||(a=o+r),h!==s||i!==0&&h.nodeType!==3||(l=o+i),h.nodeType===3&&(o+=h.nodeValue.length),(p=h.firstChild)!==null;)f=h,h=p;for(;;){if(h===n)break t;if(f===t&&++c===r&&(a=o),f===s&&++u===i&&(l=o),(p=h.nextSibling)!==null)break;h=f,f=h.parentNode}h=p}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(xd={focusedElem:n,selectionRange:t},bu=!1,ze=e;ze!==null;)if(e=ze,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,ze=n;else for(;ze!==null;){e=ze;try{var m=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var x=m.memoizedProps,g=m.memoizedState,d=e.stateNode,v=d.getSnapshotBeforeUpdate(e.elementType===e.type?x:zi(e.type,x),g);d.__reactInternalSnapshotBeforeUpdate=v}break;case 3:var y=e.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(ye(163))}}catch(M){$t(e,e.return,M)}if(n=e.sibling,n!==null){n.return=e.return,ze=n;break}ze=e.return}return m=yg,yg=!1,m}function nl(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&Ud(e,t,s)}r=r.next}while(r!==i)}}function gh(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function Fd(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function uy(n){var e=n.alternate;e!==null&&(n.alternate=null,uy(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[or],delete e[yl],delete e[Sd],delete e[wS],delete e[ES])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function hy(n){return n.tag===5||n.tag===3||n.tag===4}function Mg(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||hy(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Od(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Pu));else if(i!==4&&(n=n.child,n!==null))for(Od(n,e,t),n=n.sibling;n!==null;)Od(n,e,t),n=n.sibling}function kd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(kd(n,e,t),n=n.sibling;n!==null;)kd(n,e,t),n=n.sibling}var gn=null,Bi=!1;function Hr(n,e,t){for(t=t.child;t!==null;)fy(n,e,t),t=t.sibling}function fy(n,e,t){if(cr&&typeof cr.onCommitFiberUnmount=="function")try{cr.onCommitFiberUnmount(lh,t)}catch{}switch(t.tag){case 5:Pn||Do(t,e);case 6:var i=gn,r=Bi;gn=null,Hr(n,e,t),gn=i,Bi=r,gn!==null&&(Bi?(n=gn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):gn.removeChild(t.stateNode));break;case 18:gn!==null&&(Bi?(n=gn,t=t.stateNode,n.nodeType===8?qh(n.parentNode,t):n.nodeType===1&&qh(n,t),ml(n)):qh(gn,t.stateNode));break;case 4:i=gn,r=Bi,gn=t.stateNode.containerInfo,Bi=!0,Hr(n,e,t),gn=i,Bi=r;break;case 0:case 11:case 14:case 15:if(!Pn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&Ud(t,e,o),r=r.next}while(r!==i)}Hr(n,e,t);break;case 1:if(!Pn&&(Do(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){$t(t,e,a)}Hr(n,e,t);break;case 21:Hr(n,e,t);break;case 22:t.mode&1?(Pn=(i=Pn)||t.memoizedState!==null,Hr(n,e,t),Pn=i):Hr(n,e,t);break;default:Hr(n,e,t)}}function Sg(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new BS),e.forEach(function(i){var r=ZS.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function Ui(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:gn=a.stateNode,Bi=!1;break e;case 3:gn=a.stateNode.containerInfo,Bi=!0;break e;case 4:gn=a.stateNode.containerInfo,Bi=!0;break e}a=a.return}if(gn===null)throw Error(ye(160));fy(s,o,r),gn=null,Bi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){$t(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)dy(e,n),e=e.sibling}function dy(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Ui(e,n),ji(n),i&4){try{nl(3,n,n.return),gh(3,n)}catch(x){$t(n,n.return,x)}try{nl(5,n,n.return)}catch(x){$t(n,n.return,x)}}break;case 1:Ui(e,n),ji(n),i&512&&t!==null&&Do(t,t.return);break;case 5:if(Ui(e,n),ji(n),i&512&&t!==null&&Do(t,t.return),n.flags&32){var r=n.stateNode;try{hl(r,"")}catch(x){$t(n,n.return,x)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&U_(r,s),ld(a,o);var c=ld(a,s);for(o=0;o<l.length;o+=2){var u=l[o],h=l[o+1];u==="style"?B_(r,h):u==="dangerouslySetInnerHTML"?k_(r,h):u==="children"?hl(r,h):Vp(r,u,h,c)}switch(a){case"input":id(r,s);break;case"textarea":F_(r,s);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?zo(r,!!s.multiple,p,!1):f!==!!s.multiple&&(s.defaultValue!=null?zo(r,!!s.multiple,s.defaultValue,!0):zo(r,!!s.multiple,s.multiple?[]:"",!1))}r[yl]=s}catch(x){$t(n,n.return,x)}}break;case 6:if(Ui(e,n),ji(n),i&4){if(n.stateNode===null)throw Error(ye(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(x){$t(n,n.return,x)}}break;case 3:if(Ui(e,n),ji(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{ml(e.containerInfo)}catch(x){$t(n,n.return,x)}break;case 4:Ui(e,n),ji(n);break;case 13:Ui(e,n),ji(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Sm=Zt())),i&4&&Sg(n);break;case 22:if(u=t!==null&&t.memoizedState!==null,n.mode&1?(Pn=(c=Pn)||u,Ui(e,n),Pn=c):Ui(e,n),ji(n),i&8192){if(c=n.memoizedState!==null,(n.stateNode.isHidden=c)&&!u&&n.mode&1)for(ze=n,u=n.child;u!==null;){for(h=ze=u;ze!==null;){switch(f=ze,p=f.child,f.tag){case 0:case 11:case 14:case 15:nl(4,f,f.return);break;case 1:Do(f,f.return);var m=f.stateNode;if(typeof m.componentWillUnmount=="function"){i=f,t=f.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(x){$t(i,t,x)}}break;case 5:Do(f,f.return);break;case 22:if(f.memoizedState!==null){Eg(h);continue}}p!==null?(p.return=f,ze=p):Eg(h)}u=u.sibling}e:for(u=null,h=n;;){if(h.tag===5){if(u===null){u=h;try{r=h.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=h.stateNode,l=h.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=z_("display",o))}catch(x){$t(n,n.return,x)}}}else if(h.tag===6){if(u===null)try{h.stateNode.nodeValue=c?"":h.memoizedProps}catch(x){$t(n,n.return,x)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===n)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===n)break e;for(;h.sibling===null;){if(h.return===null||h.return===n)break e;u===h&&(u=null),h=h.return}u===h&&(u=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:Ui(e,n),ji(n),i&4&&Sg(n);break;case 21:break;default:Ui(e,n),ji(n)}}function ji(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(hy(t)){var i=t;break e}t=t.return}throw Error(ye(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(hl(r,""),i.flags&=-33);var s=Mg(n);kd(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=Mg(n);Od(n,a,o);break;default:throw Error(ye(161))}}catch(l){$t(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function GS(n,e,t){ze=n,py(n)}function py(n,e,t){for(var i=(n.mode&1)!==0;ze!==null;){var r=ze,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||uc;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||Pn;a=uc;var c=Pn;if(uc=o,(Pn=l)&&!c)for(ze=r;ze!==null;)o=ze,l=o.child,o.tag===22&&o.memoizedState!==null?Tg(r):l!==null?(l.return=o,ze=l):Tg(r);for(;s!==null;)ze=s,py(s),s=s.sibling;ze=r,uc=a,Pn=c}wg(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,ze=s):wg(n)}}function wg(n){for(;ze!==null;){var e=ze;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Pn||gh(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Pn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:zi(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&ag(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}ag(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var u=c.memoizedState;if(u!==null){var h=u.dehydrated;h!==null&&ml(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(ye(163))}Pn||e.flags&512&&Fd(e)}catch(f){$t(e,e.return,f)}}if(e===n){ze=null;break}if(t=e.sibling,t!==null){t.return=e.return,ze=t;break}ze=e.return}}function Eg(n){for(;ze!==null;){var e=ze;if(e===n){ze=null;break}var t=e.sibling;if(t!==null){t.return=e.return,ze=t;break}ze=e.return}}function Tg(n){for(;ze!==null;){var e=ze;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{gh(4,e)}catch(l){$t(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){$t(e,r,l)}}var s=e.return;try{Fd(e)}catch(l){$t(e,s,l)}break;case 5:var o=e.return;try{Fd(e)}catch(l){$t(e,o,l)}}}catch(l){$t(e,e.return,l)}if(e===n){ze=null;break}var a=e.sibling;if(a!==null){a.return=e.return,ze=a;break}ze=e.return}}var VS=Math.ceil,Hu=kr.ReactCurrentDispatcher,ym=kr.ReactCurrentOwner,Pi=kr.ReactCurrentBatchConfig,yt=0,pn=null,en=null,_n=0,ui=0,Uo=Ss(0),on=0,Al=null,qs=0,vh=0,Mm=0,il=null,jn=null,Sm=0,ia=1/0,Sr=null,Gu=!1,zd=null,ps=null,hc=!1,is=null,Vu=0,rl=0,Bd=null,cu=-1,uu=0;function Xn(){return yt&6?Zt():cu!==-1?cu:cu=Zt()}function ms(n){return n.mode&1?yt&2&&_n!==0?_n&-_n:AS.transition!==null?(uu===0&&(uu=Q_()),uu):(n=Rt,n!==0||(n=window.event,n=n===void 0?16:sx(n.type)),n):1}function Ki(n,e,t,i){if(50<rl)throw rl=0,Bd=null,Error(ye(185));Hl(n,t,i),(!(yt&2)||n!==pn)&&(n===pn&&(!(yt&2)&&(vh|=t),on===4&&jr(n,_n)),oi(n,i),t===1&&yt===0&&!(e.mode&1)&&(ia=Zt()+500,dh&&ws()))}function oi(n,e){var t=n.callbackNode;AM(n,e);var i=Au(n,n===pn?_n:0);if(i===0)t!==null&&D0(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&D0(t),e===1)n.tag===0?TS(Ag.bind(null,n)):Ex(Ag.bind(null,n)),MS(function(){!(yt&6)&&ws()}),t=null;else{switch(j_(i)){case 1:t=$p;break;case 4:t=Z_;break;case 16:t=Tu;break;case 536870912:t=J_;break;default:t=Tu}t=Sy(t,my.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function my(n,e){if(cu=-1,uu=0,yt&6)throw Error(ye(327));var t=n.callbackNode;if(Wo()&&n.callbackNode!==t)return null;var i=Au(n,n===pn?_n:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=Wu(n,i);else{e=i;var r=yt;yt|=2;var s=vy();(pn!==n||_n!==e)&&(Sr=null,ia=Zt()+500,zs(n,e));do try{qS();break}catch(a){gy(n,a)}while(!0);am(),Hu.current=s,yt=r,en!==null?e=0:(pn=null,_n=0,e=on)}if(e!==0){if(e===2&&(r=dd(n),r!==0&&(i=r,e=Hd(n,r))),e===1)throw t=Al,zs(n,0),jr(n,i),oi(n,Zt()),t;if(e===6)jr(n,i);else{if(r=n.current.alternate,!(i&30)&&!WS(r)&&(e=Wu(n,i),e===2&&(s=dd(n),s!==0&&(i=s,e=Hd(n,s))),e===1))throw t=Al,zs(n,0),jr(n,i),oi(n,Zt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(ye(345));case 2:Ns(n,jn,Sr);break;case 3:if(jr(n,i),(i&130023424)===i&&(e=Sm+500-Zt(),10<e)){if(Au(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){Xn(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=Md(Ns.bind(null,n,jn,Sr),e);break}Ns(n,jn,Sr);break;case 4:if(jr(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-$i(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Zt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*VS(i/1960))-i,10<i){n.timeoutHandle=Md(Ns.bind(null,n,jn,Sr),i);break}Ns(n,jn,Sr);break;case 5:Ns(n,jn,Sr);break;default:throw Error(ye(329))}}}return oi(n,Zt()),n.callbackNode===t?my.bind(null,n):null}function Hd(n,e){var t=il;return n.current.memoizedState.isDehydrated&&(zs(n,e).flags|=256),n=Wu(n,e),n!==2&&(e=jn,jn=t,e!==null&&Gd(e)),n}function Gd(n){jn===null?jn=n:jn.push.apply(jn,n)}function WS(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Zi(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function jr(n,e){for(e&=~Mm,e&=~vh,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-$i(e),i=1<<t;n[t]=-1,e&=~i}}function Ag(n){if(yt&6)throw Error(ye(327));Wo();var e=Au(n,0);if(!(e&1))return oi(n,Zt()),null;var t=Wu(n,e);if(n.tag!==0&&t===2){var i=dd(n);i!==0&&(e=i,t=Hd(n,i))}if(t===1)throw t=Al,zs(n,0),jr(n,e),oi(n,Zt()),t;if(t===6)throw Error(ye(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,Ns(n,jn,Sr),oi(n,Zt()),null}function wm(n,e){var t=yt;yt|=1;try{return n(e)}finally{yt=t,yt===0&&(ia=Zt()+500,dh&&ws())}}function Ys(n){is!==null&&is.tag===0&&!(yt&6)&&Wo();var e=yt;yt|=1;var t=Pi.transition,i=Rt;try{if(Pi.transition=null,Rt=1,n)return n()}finally{Rt=i,Pi.transition=t,yt=e,!(yt&6)&&ws()}}function Em(){ui=Uo.current,Ft(Uo)}function zs(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,yS(t)),en!==null)for(t=en.return;t!==null;){var i=t;switch(rm(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Lu();break;case 3:ta(),Ft(ri),Ft(Fn),dm();break;case 5:fm(i);break;case 4:ta();break;case 13:Ft(Bt);break;case 19:Ft(Bt);break;case 10:lm(i.type._context);break;case 22:case 23:Em()}t=t.return}if(pn=n,en=n=gs(n.current,null),_n=ui=e,on=0,Al=null,Mm=vh=qs=0,jn=il=null,Os!==null){for(e=0;e<Os.length;e++)if(t=Os[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}Os=null}return n}function gy(n,e){do{var t=en;try{if(am(),ou.current=Bu,zu){for(var i=Wt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}zu=!1}if(Xs=0,dn=sn=Wt=null,tl=!1,wl=0,ym.current=null,t===null||t.return===null){on=1,Al=e,en=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=_n,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,u=a,h=u.tag;if(!(u.mode&1)&&(h===0||h===11||h===15)){var f=u.alternate;f?(u.updateQueue=f.updateQueue,u.memoizedState=f.memoizedState,u.lanes=f.lanes):(u.updateQueue=null,u.memoizedState=null)}var p=dg(o);if(p!==null){p.flags&=-257,pg(p,o,a,s,e),p.mode&1&&fg(s,c,e),e=p,l=c;var m=e.updateQueue;if(m===null){var x=new Set;x.add(l),e.updateQueue=x}else m.add(l);break e}else{if(!(e&1)){fg(s,c,e),Tm();break e}l=Error(ye(426))}}else if(Ot&&a.mode&1){var g=dg(o);if(g!==null){!(g.flags&65536)&&(g.flags|=256),pg(g,o,a,s,e),sm(na(l,a));break e}}s=l=na(l,a),on!==4&&(on=2),il===null?il=[s]:il.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var d=jx(s,l,e);og(s,d);break e;case 1:a=l;var v=s.type,y=s.stateNode;if(!(s.flags&128)&&(typeof v.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(ps===null||!ps.has(y)))){s.flags|=65536,e&=-e,s.lanes|=e;var M=ey(s,a,e);og(s,M);break e}}s=s.return}while(s!==null)}xy(t)}catch(T){e=T,en===t&&t!==null&&(en=t=t.return);continue}break}while(!0)}function vy(){var n=Hu.current;return Hu.current=Bu,n===null?Bu:n}function Tm(){(on===0||on===3||on===2)&&(on=4),pn===null||!(qs&268435455)&&!(vh&268435455)||jr(pn,_n)}function Wu(n,e){var t=yt;yt|=2;var i=vy();(pn!==n||_n!==e)&&(Sr=null,zs(n,e));do try{XS();break}catch(r){gy(n,r)}while(!0);if(am(),yt=t,Hu.current=i,en!==null)throw Error(ye(261));return pn=null,_n=0,on}function XS(){for(;en!==null;)_y(en)}function qS(){for(;en!==null&&!vM();)_y(en)}function _y(n){var e=My(n.alternate,n,ui);n.memoizedProps=n.pendingProps,e===null?xy(n):en=e,ym.current=null}function xy(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=zS(t,e),t!==null){t.flags&=32767,en=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{on=6,en=null;return}}else if(t=kS(t,e,ui),t!==null){en=t;return}if(e=e.sibling,e!==null){en=e;return}en=e=n}while(e!==null);on===0&&(on=5)}function Ns(n,e,t){var i=Rt,r=Pi.transition;try{Pi.transition=null,Rt=1,YS(n,e,t,i)}finally{Pi.transition=r,Rt=i}return null}function YS(n,e,t,i){do Wo();while(is!==null);if(yt&6)throw Error(ye(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(ye(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(bM(n,s),n===pn&&(en=pn=null,_n=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||hc||(hc=!0,Sy(Tu,function(){return Wo(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=Pi.transition,Pi.transition=null;var o=Rt;Rt=1;var a=yt;yt|=4,ym.current=null,HS(n,t),dy(t,n),dS(xd),bu=!!_d,xd=_d=null,n.current=t,GS(t),_M(),yt=a,Rt=o,Pi.transition=s}else n.current=t;if(hc&&(hc=!1,is=n,Vu=r),s=n.pendingLanes,s===0&&(ps=null),MM(t.stateNode),oi(n,Zt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(Gu)throw Gu=!1,n=zd,zd=null,n;return Vu&1&&n.tag!==0&&Wo(),s=n.pendingLanes,s&1?n===Bd?rl++:(rl=0,Bd=n):rl=0,ws(),null}function Wo(){if(is!==null){var n=j_(Vu),e=Pi.transition,t=Rt;try{if(Pi.transition=null,Rt=16>n?16:n,is===null)var i=!1;else{if(n=is,is=null,Vu=0,yt&6)throw Error(ye(331));var r=yt;for(yt|=4,ze=n.current;ze!==null;){var s=ze,o=s.child;if(ze.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(ze=c;ze!==null;){var u=ze;switch(u.tag){case 0:case 11:case 15:nl(8,u,s)}var h=u.child;if(h!==null)h.return=u,ze=h;else for(;ze!==null;){u=ze;var f=u.sibling,p=u.return;if(uy(u),u===c){ze=null;break}if(f!==null){f.return=p,ze=f;break}ze=p}}}var m=s.alternate;if(m!==null){var x=m.child;if(x!==null){m.child=null;do{var g=x.sibling;x.sibling=null,x=g}while(x!==null)}}ze=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,ze=o;else e:for(;ze!==null;){if(s=ze,s.flags&2048)switch(s.tag){case 0:case 11:case 15:nl(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,ze=d;break e}ze=s.return}}var v=n.current;for(ze=v;ze!==null;){o=ze;var y=o.child;if(o.subtreeFlags&2064&&y!==null)y.return=o,ze=y;else e:for(o=v;ze!==null;){if(a=ze,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:gh(9,a)}}catch(T){$t(a,a.return,T)}if(a===o){ze=null;break e}var M=a.sibling;if(M!==null){M.return=a.return,ze=M;break e}ze=a.return}}if(yt=r,ws(),cr&&typeof cr.onPostCommitFiberRoot=="function")try{cr.onPostCommitFiberRoot(lh,n)}catch{}i=!0}return i}finally{Rt=t,Pi.transition=e}}return!1}function bg(n,e,t){e=na(t,e),e=jx(n,e,1),n=ds(n,e,1),e=Xn(),n!==null&&(Hl(n,1,e),oi(n,e))}function $t(n,e,t){if(n.tag===3)bg(n,n,t);else for(;e!==null;){if(e.tag===3){bg(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(ps===null||!ps.has(i))){n=na(t,n),n=ey(e,n,1),e=ds(e,n,1),n=Xn(),e!==null&&(Hl(e,1,n),oi(e,n));break}}e=e.return}}function $S(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=Xn(),n.pingedLanes|=n.suspendedLanes&t,pn===n&&(_n&t)===t&&(on===4||on===3&&(_n&130023424)===_n&&500>Zt()-Sm?zs(n,0):Mm|=t),oi(n,e)}function yy(n,e){e===0&&(n.mode&1?(e=tc,tc<<=1,!(tc&130023424)&&(tc=4194304)):e=1);var t=Xn();n=Dr(n,e),n!==null&&(Hl(n,e,t),oi(n,t))}function KS(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),yy(n,t)}function ZS(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(ye(314))}i!==null&&i.delete(e),yy(n,t)}var My;My=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||ri.current)ni=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return ni=!1,OS(n,e,t);ni=!!(n.flags&131072)}else ni=!1,Ot&&e.flags&1048576&&Tx(e,Du,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;lu(n,e),n=e.pendingProps;var r=Qo(e,Fn.current);Vo(e,t),r=mm(null,e,i,n,r,t);var s=gm();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,si(i)?(s=!0,Iu(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,um(e),r.updater=mh,e.stateNode=r,r._reactInternals=e,Rd(e,i,n,t),e=Ld(null,e,i,!0,s,t)):(e.tag=0,Ot&&s&&im(e),Vn(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(lu(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=QS(i),n=zi(i,n),r){case 0:e=Pd(null,e,i,n,t);break e;case 1:e=vg(null,e,i,n,t);break e;case 11:e=mg(null,e,i,n,t);break e;case 14:e=gg(null,e,i,zi(i.type,n),t);break e}throw Error(ye(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:zi(i,r),Pd(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:zi(i,r),vg(n,e,i,r,t);case 3:e:{if(ry(e),n===null)throw Error(ye(387));i=e.pendingProps,s=e.memoizedState,r=s.element,Lx(n,e),Ou(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=na(Error(ye(423)),e),e=_g(n,e,i,t,r);break e}else if(i!==r){r=na(Error(ye(424)),e),e=_g(n,e,i,t,r);break e}else for(gi=fs(e.stateNode.containerInfo.firstChild),vi=e,Ot=!0,Gi=null,t=Cx(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(jo(),i===r){e=Ur(n,e,t);break e}Vn(n,e,i,t)}e=e.child}return e;case 5:return Ix(e),n===null&&Td(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,yd(i,r)?o=null:s!==null&&yd(i,s)&&(e.flags|=32),iy(n,e),Vn(n,e,o,t),e.child;case 6:return n===null&&Td(e),null;case 13:return sy(n,e,t);case 4:return hm(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=ea(e,null,i,t):Vn(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:zi(i,r),mg(n,e,i,r,t);case 7:return Vn(n,e,e.pendingProps,t),e.child;case 8:return Vn(n,e,e.pendingProps.children,t),e.child;case 12:return Vn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Nt(Uu,i._currentValue),i._currentValue=o,s!==null)if(Zi(s.value,o)){if(s.children===r.children&&!ri.current){e=Ur(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Cr(-1,t&-t),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var u=c.pending;u===null?l.next=l:(l.next=u.next,u.next=l),c.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),Ad(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(ye(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),Ad(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Vn(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Vo(e,t),r=Li(r),i=i(r),e.flags|=1,Vn(n,e,i,t),e.child;case 14:return i=e.type,r=zi(i,e.pendingProps),r=zi(i.type,r),gg(n,e,i,r,t);case 15:return ty(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:zi(i,r),lu(n,e),e.tag=1,si(i)?(n=!0,Iu(e)):n=!1,Vo(e,t),Qx(e,i,r),Rd(e,i,r,t),Ld(null,e,i,!0,n,t);case 19:return oy(n,e,t);case 22:return ny(n,e,t)}throw Error(ye(156,e.tag))};function Sy(n,e){return K_(n,e)}function JS(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ci(n,e,t,i){return new JS(n,e,t,i)}function Am(n){return n=n.prototype,!(!n||!n.isReactComponent)}function QS(n){if(typeof n=="function")return Am(n)?1:0;if(n!=null){if(n=n.$$typeof,n===Xp)return 11;if(n===qp)return 14}return 2}function gs(n,e){var t=n.alternate;return t===null?(t=Ci(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function hu(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")Am(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case To:return Bs(t.children,r,s,e);case Wp:o=8,r|=8;break;case Qf:return n=Ci(12,t,e,r|2),n.elementType=Qf,n.lanes=s,n;case jf:return n=Ci(13,t,e,r),n.elementType=jf,n.lanes=s,n;case ed:return n=Ci(19,t,e,r),n.elementType=ed,n.lanes=s,n;case I_:return _h(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case P_:o=10;break e;case L_:o=9;break e;case Xp:o=11;break e;case qp:o=14;break e;case Kr:o=16,i=null;break e}throw Error(ye(130,n==null?n:typeof n,""))}return e=Ci(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function Bs(n,e,t,i){return n=Ci(7,n,i,e),n.lanes=t,n}function _h(n,e,t,i){return n=Ci(22,n,i,e),n.elementType=I_,n.lanes=t,n.stateNode={isHidden:!1},n}function ef(n,e,t){return n=Ci(6,n,null,e),n.lanes=t,n}function tf(n,e,t){return e=Ci(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function jS(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Uh(0),this.expirationTimes=Uh(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Uh(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function bm(n,e,t,i,r,s,o,a,l){return n=new jS(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Ci(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},um(s),n}function ew(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Eo,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function wy(n){if(!n)return _s;n=n._reactInternals;e:{if(no(n)!==n||n.tag!==1)throw Error(ye(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(si(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(ye(171))}if(n.tag===1){var t=n.type;if(si(t))return wx(n,t,e)}return e}function Ey(n,e,t,i,r,s,o,a,l){return n=bm(t,i,!0,n,r,s,o,a,l),n.context=wy(null),t=n.current,i=Xn(),r=ms(t),s=Cr(i,r),s.callback=e??null,ds(t,s,r),n.current.lanes=r,Hl(n,r,i),oi(n,i),n}function xh(n,e,t,i){var r=e.current,s=Xn(),o=ms(r);return t=wy(t),e.context===null?e.context=t:e.pendingContext=t,e=Cr(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=ds(r,e,o),n!==null&&(Ki(n,r,o,s),su(n,r,o)),o}function Xu(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Rg(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function Rm(n,e){Rg(n,e),(n=n.alternate)&&Rg(n,e)}function tw(){return null}var Ty=typeof reportError=="function"?reportError:function(n){console.error(n)};function Cm(n){this._internalRoot=n}yh.prototype.render=Cm.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(ye(409));xh(n,e,null,null)};yh.prototype.unmount=Cm.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;Ys(function(){xh(null,n,null,null)}),e[Nr]=null}};function yh(n){this._internalRoot=n}yh.prototype.unstable_scheduleHydration=function(n){if(n){var e=nx();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Qr.length&&e!==0&&e<Qr[t].priority;t++);Qr.splice(t,0,n),t===0&&rx(n)}};function Pm(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Mh(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Cg(){}function nw(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=Xu(o);s.call(c)}}var o=Ey(e,i,n,0,null,!1,!1,"",Cg);return n._reactRootContainer=o,n[Nr]=o.current,_l(n.nodeType===8?n.parentNode:n),Ys(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=Xu(l);a.call(c)}}var l=bm(n,0,!1,null,null,!1,!1,"",Cg);return n._reactRootContainer=l,n[Nr]=l.current,_l(n.nodeType===8?n.parentNode:n),Ys(function(){xh(e,l,t,i)}),l}function Sh(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=Xu(o);a.call(l)}}xh(e,o,n,r)}else o=nw(t,e,n,r,i);return Xu(o)}ex=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=Ga(e.pendingLanes);t!==0&&(Kp(e,t|1),oi(e,Zt()),!(yt&6)&&(ia=Zt()+500,ws()))}break;case 13:Ys(function(){var i=Dr(n,1);if(i!==null){var r=Xn();Ki(i,n,1,r)}}),Rm(n,1)}};Zp=function(n){if(n.tag===13){var e=Dr(n,134217728);if(e!==null){var t=Xn();Ki(e,n,134217728,t)}Rm(n,134217728)}};tx=function(n){if(n.tag===13){var e=ms(n),t=Dr(n,e);if(t!==null){var i=Xn();Ki(t,n,e,i)}Rm(n,e)}};nx=function(){return Rt};ix=function(n,e){var t=Rt;try{return Rt=n,e()}finally{Rt=t}};ud=function(n,e,t){switch(e){case"input":if(id(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=fh(i);if(!r)throw Error(ye(90));D_(i),id(i,r)}}}break;case"textarea":F_(n,t);break;case"select":e=t.value,e!=null&&zo(n,!!t.multiple,e,!1)}};V_=wm;W_=Ys;var iw={usingClientEntryPoint:!1,Events:[Vl,Co,fh,H_,G_,wm]},Aa={findFiberByHostInstance:Fs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},rw={bundleType:Aa.bundleType,version:Aa.version,rendererPackageName:Aa.rendererPackageName,rendererConfig:Aa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:kr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Y_(n),n===null?null:n.stateNode},findFiberByHostInstance:Aa.findFiberByHostInstance||tw,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var fc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!fc.isDisabled&&fc.supportsFiber)try{lh=fc.inject(rw),cr=fc}catch{}}xi.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=iw;xi.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Pm(e))throw Error(ye(200));return ew(n,e,null,t)};xi.createRoot=function(n,e){if(!Pm(n))throw Error(ye(299));var t=!1,i="",r=Ty;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=bm(n,1,!1,null,null,t,!1,i,r),n[Nr]=e.current,_l(n.nodeType===8?n.parentNode:n),new Cm(e)};xi.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(ye(188)):(n=Object.keys(n).join(","),Error(ye(268,n)));return n=Y_(e),n=n===null?null:n.stateNode,n};xi.flushSync=function(n){return Ys(n)};xi.hydrate=function(n,e,t){if(!Mh(e))throw Error(ye(200));return Sh(null,n,e,!0,t)};xi.hydrateRoot=function(n,e,t){if(!Pm(n))throw Error(ye(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=Ty;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=Ey(e,null,n,1,t??null,r,!1,s,o),n[Nr]=e.current,_l(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new yh(e)};xi.render=function(n,e,t){if(!Mh(e))throw Error(ye(200));return Sh(null,n,e,!1,t)};xi.unmountComponentAtNode=function(n){if(!Mh(n))throw Error(ye(40));return n._reactRootContainer?(Ys(function(){Sh(null,null,n,!1,function(){n._reactRootContainer=null,n[Nr]=null})}),!0):!1};xi.unstable_batchedUpdates=wm;xi.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!Mh(t))throw Error(ye(200));if(n==null||n._reactInternals===void 0)throw Error(ye(38));return Sh(n,e,t,!1,i)};xi.version="18.3.1-next-f1338f8080-20240426";function Ay(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Ay)}catch(n){console.error(n)}}Ay(),A_.exports=xi;var sw=A_.exports,by,Pg=sw;by=Pg.createRoot,Pg.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Lm="187",ow=0,Lg=1,aw=2,fu=1,Ry=2,Wa=3,$s=0,Nn=1,Gt=2,Hs=0,sl=1,qu=2,Ig=3,Ng=4,lw=5,wo=100,cw=101,uw=102,hw=103,fw=104,dw=200,pw=201,mw=202,gw=203,Cy=204,Py=205,vw=206,_w=207,xw=208,yw=209,Mw=210,Sw=211,ww=212,Ew=213,Tw=214,Vd=0,Wd=1,Xd=2,bl=3,qd=4,Yd=5,$d=6,Kd=7,wh=0,Aw=1,bw=2,Pr=0,Im=1,Nm=2,Dm=3,Eh=4,Um=5,Fm=6,Om=7,Ly=300,ra=301,Rl=302,nf=303,rf=304,Cl=1e3,br=1001,Zd=1002,vn=1003,Rw=1004,dc=1005,Ln=1006,sf=1007,rs=1008,ti=1009,Iy=1010,Ny=1011,Pl=1012,km=1013,hr=1014,Xi=1015,qn=1016,zm=1017,Bm=1018,sa=1020,Dy=35902,Uy=35899,Fy=1021,Oy=1022,qi=1023,xs=1026,ss=1027,Hm=1028,Gm=1029,Ks=1030,Vm=1031,Wm=1033,du=33776,pu=33777,mu=33778,gu=33779,Jd=35840,Qd=35841,jd=35842,ep=35843,tp=36196,np=37492,ip=37496,rp=37488,sp=37489,Yu=37490,op=37491,ap=37808,lp=37809,cp=37810,up=37811,hp=37812,fp=37813,dp=37814,pp=37815,mp=37816,gp=37817,vp=37818,_p=37819,xp=37820,yp=37821,Mp=36492,Sp=36494,wp=36495,Ep=36283,Tp=36284,$u=36285,Ap=36286,Cw=3200,oa=0,Pw=1,es="",hi="srgb",Ku="srgb-linear",Zu="linear",Tt="srgb",of=7680,Lw=519,Iw=512,Nw=513,Dw=514,ky=515,Uw=516,Fw=517,zy=518,By=519,Ow=35044,vu=35048,Dg="300 es",Yi=2e3,Ll=2001;function kw(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ju(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function zw(){const n=Ju("canvas");return n.style.display="block",n}const Ug={};function Fg(...n){const e="THREE."+n.shift();console.log(e,...n)}function Hy(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function et(...n){n=Hy(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function wt(...n){n=Hy(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Xo(...n){const e=n.join(" ");e in Ug||(Ug[e]=!0,et(...n))}function Bw(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const Hw={[Vd]:Vd,[Xd]:$d,[qd]:qd,[bl]:Yd,[Wd]:Wd,[$d]:Xd,[Kd]:Kd,[Yd]:bl};class io{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],af=Math.PI/180,bp=180/Math.PI;function ma(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[t&63|128]+Rn[t>>8&255]+"-"+Rn[t>>16&255]+Rn[t>>24&255]+Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]).toLowerCase()}function ct(n,e,t){return Math.max(e,Math.min(t,n))}function Gw(n,e){return(n%e+e)%e}function lf(n,e,t){return(1-t)*n+t*e}function Vw(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Xm(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ww(n,e){if(e.constructor===Float32Array)return n;const t=Xm(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Xw(n,e){if(e.constructor===Float32Array)return n;const t=Xm(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const d0=class d0{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};d0.prototype.isVector2=!0;let de=d0;class $n{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3],f=s[o+0],p=s[o+1],m=s[o+2],x=s[o+3];if(h!==x||l!==f||c!==p||u!==m){let g=l*f+c*p+u*m+h*x;g<0&&(f=-f,p=-p,m=-m,x=-x,g=-g);let d=1-a;if(g<.9995){const v=Math.acos(g),y=Math.sin(v);d=Math.sin(d*v)/y,a=Math.sin(a*v)/y,l=l*d+f*a,c=c*d+p*a,u=u*d+m*a,h=h*d+x*a}else{l=l*d+f*a,c=c*d+p*a,u=u*d+m*a,h=h*d+x*a;const v=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=v,c*=v,u*=v,h*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[o],f=s[o+1],p=s[o+2],m=s[o+3];return e[t]=a*m+u*h+l*p-c*f,e[t+1]=l*m+u*f+c*h-a*p,e[t+2]=c*m+u*p+a*f-l*h,e[t+3]=u*m-a*h-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),h=a(s/2),f=l(i/2),p=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=f*u*h+c*p*m,this._y=c*p*h-f*u*m,this._z=c*u*m+f*p*h,this._w=c*u*h-f*p*m;break;case"YXZ":this._x=f*u*h+c*p*m,this._y=c*p*h-f*u*m,this._z=c*u*m-f*p*h,this._w=c*u*h+f*p*m;break;case"ZXY":this._x=f*u*h-c*p*m,this._y=c*p*h+f*u*m,this._z=c*u*m+f*p*h,this._w=c*u*h-f*p*m;break;case"ZYX":this._x=f*u*h-c*p*m,this._y=c*p*h+f*u*m,this._z=c*u*m-f*p*h,this._w=c*u*h+f*p*m;break;case"YZX":this._x=f*u*h+c*p*m,this._y=c*p*h+f*u*m,this._z=c*u*m-f*p*h,this._w=c*u*h-f*p*m;break;case"XZY":this._x=f*u*h-c*p*m,this._y=c*p*h-f*u*m,this._z=c*u*m+f*p*h,this._w=c*u*h+f*p*m;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const p0=class p0{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Og.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Og.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return cf.copy(this).projectOnVector(e),this.sub(cf)}reflect(e){return this.sub(cf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};p0.prototype.isVector3=!0;let A=p0;const cf=new A,Og=new $n,m0=class m0{constructor(e,t,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],p=i[5],m=i[8],x=r[0],g=r[3],d=r[6],v=r[1],y=r[4],M=r[7],T=r[2],E=r[5],_=r[8];return s[0]=o*x+a*v+l*T,s[3]=o*g+a*y+l*E,s[6]=o*d+a*M+l*_,s[1]=c*x+u*v+h*T,s[4]=c*g+u*y+h*E,s[7]=c*d+u*M+h*_,s[2]=f*x+p*v+m*T,s[5]=f*g+p*y+m*E,s[8]=f*d+p*M+m*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*s,p=c*s-o*l,m=t*h+i*f+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return e[0]=h*x,e[1]=(r*c-u*i)*x,e[2]=(a*i-r*o)*x,e[3]=f*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Xo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uf.makeScale(e,t)),this}rotate(e){return Xo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uf.makeRotation(-e)),this}translate(e,t){return Xo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};m0.prototype.isMatrix3=!0;let rt=m0;const uf=new rt,kg=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zg=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qw(){const n={enabled:!0,workingColorSpace:Ku,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Tt&&(r.r=Lr(r.r),r.g=Lr(r.g),r.b=Lr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Tt&&(r.r=qo(r.r),r.g=qo(r.g),r.b=qo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===es?Zu:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ku]:{primaries:e,whitePoint:i,transfer:Zu,toXYZ:kg,fromXYZ:zg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hi},outputColorSpaceConfig:{drawingBufferColorSpace:hi}},[hi]:{primaries:e,whitePoint:i,transfer:Tt,toXYZ:kg,fromXYZ:zg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hi}}}),n}const gt=qw();function Lr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function qo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let so;class Yw{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{so===void 0&&(so=Ju("canvas")),so.width=e.width,so.height=e.height;const r=so.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=so}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ju("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Lr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Lr(t[i]/255)*255):t[i]=Lr(t[i]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let $w=0;class qm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$w++}),this.uuid=ma(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(hf(r[o].image)):s.push(hf(r[o]))}else s=hf(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function hf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Yw.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}let Kw=0;const ff=new A;class Dn extends io{constructor(e=Dn.DEFAULT_IMAGE,t=Dn.DEFAULT_MAPPING,i=br,r=br,s=Ln,o=rs,a=qi,l=ti,c=Dn.DEFAULT_ANISOTROPY,u=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kw++}),this.uuid=ma(),this.name="",this.source=new qm(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ff).x}get height(){return this.source.getSize(ff).y}get depth(){return this.source.getSize(ff).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ly)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Cl:e.x=e.x-Math.floor(e.x);break;case br:e.x=e.x<0?0:1;break;case Zd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Cl:e.y=e.y-Math.floor(e.y);break;case br:e.y=e.y<0?0:1;break;case Zd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=Ly;Dn.DEFAULT_ANISOTROPY=1;const g0=class g0{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],m=l[9],x=l[2],g=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,M=(p+1)/2,T=(d+1)/2,E=(u+f)/4,_=(h+x)/4,S=(m+g)/4;return y>M&&y>T?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=E/i,s=_/i):M>T?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=E/r,s=S/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=_/s,r=S/s),this.set(i,r,s,t),this}let v=Math.sqrt((g-m)*(g-m)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(h-x)/v,this.z=(f-u)/v,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};g0.prototype.isVector4=!0;let Ut=g0;class Zw extends io{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Dn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new qm(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yn extends Zw{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Gy extends Dn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=vn,this.minFilter=vn,this.wrapR=br,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Jw extends Dn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=vn,this.minFilter=vn,this.wrapR=br,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const oh=class oh{constructor(e,t,i,r,s,o,a,l,c,u,h,f,p,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,h,f,p,m,x,g)}set(e,t,i,r,s,o,a,l,c,u,h,f,p,m,x,g){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=f,d[3]=p,d[7]=m,d[11]=x,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oh().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/oo.setFromMatrixColumn(e,0).length(),s=1/oo.setFromMatrixColumn(e,1).length(),o=1/oo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=o*u,p=o*h,m=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+m*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=m+p*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*u,p=l*h,m=c*u,x=c*h;t[0]=f+x*a,t[4]=m*a-p,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-m,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*u,p=l*h,m=c*u,x=c*h;t[0]=f-x*a,t[4]=-o*h,t[8]=m+p*a,t[1]=p+m*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*u,p=o*h,m=a*u,x=a*h;t[0]=l*u,t[4]=m*c-p,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=p*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,p=o*c,m=a*l,x=a*c;t[0]=l*u,t[4]=x-f*h,t[8]=m*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*h+m,t[10]=f-x*h}else if(e.order==="XZY"){const f=o*l,p=o*c,m=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=o*u,t[9]=p*h-m,t[2]=m*h-p,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qw,e,jw)}lookAt(e,t,i){const r=this.elements;return li.subVectors(e,t),li.lengthSq()===0&&(li.z=1),li.normalize(),Gr.crossVectors(i,li),Gr.lengthSq()===0&&(Math.abs(i.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),Gr.crossVectors(i,li)),Gr.normalize(),pc.crossVectors(li,Gr),r[0]=Gr.x,r[4]=pc.x,r[8]=li.x,r[1]=Gr.y,r[5]=pc.y,r[9]=li.y,r[2]=Gr.z,r[6]=pc.z,r[10]=li.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],p=i[13],m=i[2],x=i[6],g=i[10],d=i[14],v=i[3],y=i[7],M=i[11],T=i[15],E=r[0],_=r[4],S=r[8],L=r[12],R=r[1],N=r[5],D=r[9],F=r[13],P=r[2],U=r[6],W=r[10],B=r[14],X=r[3],V=r[7],$=r[11],J=r[15];return s[0]=o*E+a*R+l*P+c*X,s[4]=o*_+a*N+l*U+c*V,s[8]=o*S+a*D+l*W+c*$,s[12]=o*L+a*F+l*B+c*J,s[1]=u*E+h*R+f*P+p*X,s[5]=u*_+h*N+f*U+p*V,s[9]=u*S+h*D+f*W+p*$,s[13]=u*L+h*F+f*B+p*J,s[2]=m*E+x*R+g*P+d*X,s[6]=m*_+x*N+g*U+d*V,s[10]=m*S+x*D+g*W+d*$,s[14]=m*L+x*F+g*B+d*J,s[3]=v*E+y*R+M*P+T*X,s[7]=v*_+y*N+M*U+T*V,s[11]=v*S+y*D+M*W+T*$,s[15]=v*L+y*F+M*B+T*J,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],p=e[14],m=e[3],x=e[7],g=e[11],d=e[15],v=l*p-c*f,y=a*p-c*h,M=a*f-l*h,T=o*p-c*u,E=o*f-l*u,_=o*h-a*u;return t*(x*v-g*y+d*M)-i*(m*v-g*T+d*E)+r*(m*y-x*T+d*_)-s*(m*M-x*E+g*_)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(s*u-a*l)+r*(s*c-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],p=e[11],m=e[12],x=e[13],g=e[14],d=e[15],v=t*a-i*o,y=t*l-r*o,M=t*c-s*o,T=i*l-r*a,E=i*c-s*a,_=r*c-s*l,S=u*x-h*m,L=u*g-f*m,R=u*d-p*m,N=h*g-f*x,D=h*d-p*x,F=f*d-p*g,P=v*F-y*D+M*N+T*R-E*L+_*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/P;return e[0]=(a*F-l*D+c*N)*U,e[1]=(r*D-i*F-s*N)*U,e[2]=(x*_-g*E+d*T)*U,e[3]=(f*E-h*_-p*T)*U,e[4]=(l*R-o*F-c*L)*U,e[5]=(t*F-r*R+s*L)*U,e[6]=(g*M-m*_-d*y)*U,e[7]=(u*_-f*M+p*y)*U,e[8]=(o*D-a*R+c*S)*U,e[9]=(i*R-t*D-s*S)*U,e[10]=(m*E-x*M+d*v)*U,e[11]=(h*M-u*E-p*v)*U,e[12]=(a*L-o*N-l*S)*U,e[13]=(t*N-i*L+r*S)*U,e[14]=(x*y-m*T-g*v)*U,e[15]=(u*T-h*y+f*v)*U,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,f=s*c,p=s*u,m=s*h,x=o*u,g=o*h,d=a*h,v=l*c,y=l*u,M=l*h,T=i.x,E=i.y,_=i.z;return r[0]=(1-(x+d))*T,r[1]=(p+M)*T,r[2]=(m-y)*T,r[3]=0,r[4]=(p-M)*E,r[5]=(1-(f+d))*E,r[6]=(g+v)*E,r[7]=0,r[8]=(m+y)*_,r[9]=(g-v)*_,r[10]=(1-(f+x))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=oo.set(r[0],r[1],r[2]).length();const a=oo.set(r[4],r[5],r[6]).length(),l=oo.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Fi.copy(this);const c=1/o,u=1/a,h=1/l;return Fi.elements[0]*=c,Fi.elements[1]*=c,Fi.elements[2]*=c,Fi.elements[4]*=u,Fi.elements[5]*=u,Fi.elements[6]*=u,Fi.elements[8]*=h,Fi.elements[9]*=h,Fi.elements[10]*=h,t.setFromRotationMatrix(Fi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Yi,l=!1){const c=this.elements,u=2*s/(t-e),h=2*s/(i-r),f=(t+e)/(t-e),p=(i+r)/(i-r);let m,x;if(l)m=s/(o-s),x=o*s/(o-s);else if(a===Yi)m=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Ll)m=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Yi,l=!1){const c=this.elements,u=2/(t-e),h=2/(i-r),f=-(t+e)/(t-e),p=-(i+r)/(i-r);let m,x;if(l)m=1/(o-s),x=o/(o-s);else if(a===Yi)m=-2/(o-s),x=-(o+s)/(o-s);else if(a===Ll)m=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};oh.prototype.isMatrix4=!0;let vt=oh;const oo=new A,Fi=new vt,Qw=new A(0,0,0),jw=new A(1,1,1),Gr=new A,pc=new A,li=new A,Bg=new vt,Hg=new $n;class fr{constructor(e=0,t=0,i=0,r=fr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ct(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Bg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hg.setFromEuler(this),this.setFromQuaternion(Hg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}fr.DEFAULT_ORDER="XYZ";class Vy{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let eE=0;const Gg=new A,ao=new $n,gr=new vt,mc=new A,ba=new A,tE=new A,nE=new $n,Vg=new A(1,0,0),Wg=new A(0,1,0),Xg=new A(0,0,1),qg={type:"added"},iE={type:"removed"},lo={type:"childadded",child:null},df={type:"childremoved",child:null};class ln extends io{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:eE++}),this.uuid=ma(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ln.DEFAULT_UP.clone();const e=new A,t=new fr,i=new $n,r=new A(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new vt},normalMatrix:{value:new rt}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=ln.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vy,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ao.setFromAxisAngle(e,t),this.quaternion.multiply(ao),this}rotateOnWorldAxis(e,t){return ao.setFromAxisAngle(e,t),this.quaternion.premultiply(ao),this}rotateX(e){return this.rotateOnAxis(Vg,e)}rotateY(e){return this.rotateOnAxis(Wg,e)}rotateZ(e){return this.rotateOnAxis(Xg,e)}translateOnAxis(e,t){return Gg.copy(e).applyQuaternion(this.quaternion),this.position.add(Gg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vg,e)}translateY(e){return this.translateOnAxis(Wg,e)}translateZ(e){return this.translateOnAxis(Xg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?mc.copy(e):mc.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gr.lookAt(ba,mc,this.up):gr.lookAt(mc,ba,this.up),this.quaternion.setFromRotationMatrix(gr),r&&(gr.extractRotation(r.matrixWorld),ao.setFromRotationMatrix(gr),this.quaternion.premultiply(ao.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(wt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(qg),lo.child=e,this.dispatchEvent(lo),lo.child=null):wt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(iE),df.child=e,this.dispatchEvent(df),df.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gr.multiply(e.parent.matrixWorld)),e.applyMatrix4(gr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(qg),lo.child=e,this.dispatchEvent(lo),lo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,e,tE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,nE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}ln.DEFAULT_UP=new A(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Lt extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}}const rE={type:"move"};class pf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const x of e.hand.values()){const g=t.getJointPose(x,i),d=this._getHandJoint(c,x);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,m=.005;c.inputState.pinching&&f>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(rE)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Lt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Wy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vr={h:0,s:0,l:0},gc={h:0,s:0,l:0};function mf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ae{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=gt.workingColorSpace){return this.r=e,this.g=t,this.b=i,gt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=gt.workingColorSpace){if(e=Gw(e,1),t=ct(t,0,1),i=ct(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=mf(o,s,e+1/3),this.g=mf(o,s,e),this.b=mf(o,s,e-1/3)}return gt.colorSpaceToWorking(this,r),this}setStyle(e,t=hi){function i(s){s!==void 0&&parseFloat(s)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hi){const i=Wy[e.toLowerCase()];return i!==void 0?this.setHex(i,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Lr(e.r),this.g=Lr(e.g),this.b=Lr(e.b),this}copyLinearToSRGB(e){return this.r=qo(e.r),this.g=qo(e.g),this.b=qo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hi){return gt.workingToColorSpace(Cn.copy(this),e),Math.round(ct(Cn.r*255,0,255))*65536+Math.round(ct(Cn.g*255,0,255))*256+Math.round(ct(Cn.b*255,0,255))}getHexString(e=hi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(Cn.copy(this),t);const i=Cn.r,r=Cn.g,s=Cn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(Cn.copy(this),t),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=hi){gt.workingToColorSpace(Cn.copy(this),e);const t=Cn.r,i=Cn.g,r=Cn.b;return e!==hi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Vr),this.setHSL(Vr.h+e,Vr.s+t,Vr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Vr),e.getHSL(gc);const i=lf(Vr.h,gc.h,t),r=lf(Vr.s,gc.s,t),s=lf(Vr.l,gc.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Cn=new Ae;Ae.NAMES=Wy;class Qu{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ae(e),this.density=t}clone(){return new Qu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ym extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fr,this.environmentIntensity=1,this.environmentRotation=new fr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Oi=new A,vr=new A,gf=new A,_r=new A,co=new A,uo=new A,Yg=new A,vf=new A,_f=new A,xf=new A,yf=new Ut,Mf=new Ut,Sf=new Ut;class Vi{constructor(e=new A,t=new A,i=new A){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Oi.subVectors(e,t),r.cross(Oi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Oi.subVectors(r,t),vr.subVectors(i,t),gf.subVectors(e,t);const o=Oi.dot(Oi),a=Oi.dot(vr),l=Oi.dot(gf),c=vr.dot(vr),u=vr.dot(gf),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;const f=1/h,p=(c*l-a*u)*f,m=(o*u-a*l)*f;return s.set(1-p-m,m,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,_r)===null?!1:_r.x>=0&&_r.y>=0&&_r.x+_r.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,_r)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,_r.x),l.addScaledVector(o,_r.y),l.addScaledVector(a,_r.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return yf.setScalar(0),Mf.setScalar(0),Sf.setScalar(0),yf.fromBufferAttribute(e,t),Mf.fromBufferAttribute(e,i),Sf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(yf,s.x),o.addScaledVector(Mf,s.y),o.addScaledVector(Sf,s.z),o}static isFrontFacing(e,t,i,r){return Oi.subVectors(i,t),vr.subVectors(e,t),Oi.cross(vr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Oi.subVectors(this.c,this.b),vr.subVectors(this.a,this.b),Oi.cross(vr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Vi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Vi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Vi.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Vi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Vi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;co.subVectors(r,i),uo.subVectors(s,i),vf.subVectors(e,i);const l=co.dot(vf),c=uo.dot(vf);if(l<=0&&c<=0)return t.copy(i);_f.subVectors(e,r);const u=co.dot(_f),h=uo.dot(_f);if(u>=0&&h<=u)return t.copy(r);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(co,o);xf.subVectors(e,s);const p=co.dot(xf),m=uo.dot(xf);if(m>=0&&p<=m)return t.copy(s);const x=p*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(uo,a);const g=u*m-p*h;if(g<=0&&h-u>=0&&p-m>=0)return Yg.subVectors(s,r),a=(h-u)/(h-u+(p-m)),t.copy(r).addScaledVector(Yg,a);const d=1/(g+x+f);return o=x*d,a=f*d,t.copy(i).addScaledVector(co,o).addScaledVector(uo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class zr{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ki.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ki.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ki.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ki):ki.fromBufferAttribute(s,o),ki.applyMatrix4(e.matrixWorld),this.expandByPoint(ki);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),vc.copy(i.boundingBox)),vc.applyMatrix4(e.matrixWorld),this.union(vc)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ki),ki.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ra),_c.subVectors(this.max,Ra),ho.subVectors(e.a,Ra),fo.subVectors(e.b,Ra),po.subVectors(e.c,Ra),Wr.subVectors(fo,ho),Xr.subVectors(po,fo),bs.subVectors(ho,po);let t=[0,-Wr.z,Wr.y,0,-Xr.z,Xr.y,0,-bs.z,bs.y,Wr.z,0,-Wr.x,Xr.z,0,-Xr.x,bs.z,0,-bs.x,-Wr.y,Wr.x,0,-Xr.y,Xr.x,0,-bs.y,bs.x,0];return!wf(t,ho,fo,po,_c)||(t=[1,0,0,0,1,0,0,0,1],!wf(t,ho,fo,po,_c))?!1:(xc.crossVectors(Wr,Xr),t=[xc.x,xc.y,xc.z],wf(t,ho,fo,po,_c))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ki).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ki).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const xr=[new A,new A,new A,new A,new A,new A,new A,new A],ki=new A,vc=new zr,ho=new A,fo=new A,po=new A,Wr=new A,Xr=new A,bs=new A,Ra=new A,_c=new A,xc=new A,Rs=new A;function wf(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Rs.fromArray(n,s);const a=r.x*Math.abs(Rs.x)+r.y*Math.abs(Rs.y)+r.z*Math.abs(Rs.z),l=e.dot(Rs),c=t.dot(Rs),u=i.dot(Rs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const jt=new A,yc=new de;let sE=0;class tn extends io{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sE++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ow,this.updateRanges=[],this.gpuType=Xi,this.version=0,this._normalizationScale=e!==void 0?Xm(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)yc.fromBufferAttribute(this,t),yc.applyMatrix3(e),this.setXY(t,yc.x,yc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ww(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Xw(e,this.array)}}class Xy extends tn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class qy extends tn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Qe extends tn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const oE=new zr,Ca=new A,Ef=new A;class Es{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):oE.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ca.subVectors(e,this.center);const t=Ca.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ca,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ef.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ca.copy(e.center).add(Ef)),this.expandByPoint(Ca.copy(e.center).sub(Ef))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let aE=0;const Ei=new vt,Tf=new ln,mo=new A,ci=new zr,Pa=new zr,fn=new A;class Ct extends io{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:aE++}),this.uuid=ma(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kw(e)?qy:Xy)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new rt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ei.makeRotationFromQuaternion(e),this.applyMatrix4(Ei),this}rotateX(e){return Ei.makeRotationX(e),this.applyMatrix4(Ei),this}rotateY(e){return Ei.makeRotationY(e),this.applyMatrix4(Ei),this}rotateZ(e){return Ei.makeRotationZ(e),this.applyMatrix4(Ei),this}translate(e,t,i){return Ei.makeTranslation(e,t,i),this.applyMatrix4(Ei),this}scale(e,t,i){return Ei.makeScale(e,t,i),this.applyMatrix4(Ei),this}lookAt(e){return Tf.lookAt(e),Tf.updateMatrix(),this.applyMatrix4(Tf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mo).negate(),this.translate(mo.x,mo.y,mo.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qe(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];ci.setFromBufferAttribute(s),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,ci.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Es);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){const i=this.boundingSphere.center;if(ci.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Pa.setFromBufferAttribute(a),this.morphTargetsRelative?(fn.addVectors(ci.min,Pa.min),ci.expandByPoint(fn),fn.addVectors(ci.max,Pa.max),ci.expandByPoint(fn)):(ci.expandByPoint(Pa.min),ci.expandByPoint(Pa.max))}ci.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)fn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(fn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)fn.fromBufferAttribute(a,c),l&&(mo.fromBufferAttribute(e,c),fn.add(mo)),r=Math.max(r,i.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new tn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)a[L]=new A,l[L]=new A;const u=new A,h=new A,f=new A,p=new de,m=new de,x=new de,g=new A,d=new A;function v(L,R,N){c[L]=c[R]=c[N]=1,u.fromBufferAttribute(i,L),h.fromBufferAttribute(i,R),f.fromBufferAttribute(i,N),p.fromBufferAttribute(s,L),m.fromBufferAttribute(s,R),x.fromBufferAttribute(s,N),h.sub(u),f.sub(u),m.sub(p),x.sub(p);const D=1/(m.x*x.y-x.x*m.y);isFinite(D)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(D),d.copy(f).multiplyScalar(m.x).addScaledVector(h,-x.x).multiplyScalar(D),a[L].add(g),a[R].add(g),a[N].add(g),l[L].add(d),l[R].add(d),l[N].add(d))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let L=0,R=y.length;L<R;++L){const N=y[L],D=N.start,F=N.count;for(let P=D,U=D+F;P<U;P+=3)v(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const M=new A,T=new A,E=new A,_=new A;function S(L){E.fromBufferAttribute(r,L),_.copy(E);const R=a[L];M.copy(R),M.sub(E.multiplyScalar(E.dot(R))).normalize(),T.crossVectors(_,R);const D=T.dot(l[L])<0?-1:1;o.setXYZW(L,M.x,M.y,M.z,D)}for(let L=0,R=i.count;L<R;++L)c[L]&&S(L);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new tn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const r=new A,s=new A,o=new A,a=new A,l=new A,c=new A,u=new A,h=new A;if(e)for(let f=0,p=e.count;f<p;f+=3){const m=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)fn.fromBufferAttribute(e,t),fn.normalize(),e.setXYZ(t,fn.x,fn.y,fn.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u);let p=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*u;for(let d=0;d<u;d++)f[m++]=c[p++]}return new tn(f,u,h)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ct,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){const f=c[u],p=e(f,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Af=new A,lE=new A,cE=new rt;class Jr{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Af.subVectors(i,t).cross(lE.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(Af),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||cE.getNormalMatrix(e),r=this.coplanarPoint(Af).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let uE=0;class dr extends io{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uE++}),this.uuid=ma(),this.name="",this.type="Material",this.blending=sl,this.side=$s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cy,this.blendDst=Py,this.blendEquation=wo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=bl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lw,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=of,this.stencilZFail=of,this.stencilZPass=of,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ae().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Jr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new de().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const yr=new A,bf=new A,Mc=new A,Sc=new A;class $m{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=yr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yr.copy(this.origin).addScaledVector(this.direction,t),yr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){bf.copy(e).add(t).multiplyScalar(.5),Mc.copy(t).sub(e).normalize(),Sc.copy(this.origin).sub(bf);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Mc),a=Sc.dot(this.direction),l=-Sc.dot(Mc),c=Sc.lengthSq(),u=Math.abs(1-o*o);let h,f,p,m;if(u>0)if(h=o*l-a,f=o*a-l,m=s*u,h>=0)if(f>=-m)if(f<=m){const x=1/u;h*=x,f*=x,p=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f<=-m?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+c):f<=m?(h=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(bf).addScaledVector(Mc,f),p}intersectSphere(e,t){if(e.radius<0)return null;yr.subVectors(e.center,this.origin);const i=yr.dot(this.direction),r=yr.dot(yr)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,yr)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,p=e.z-o.z,m=t.x-o.x,x=t.y-o.y,g=t.z-o.z,d=i.x-o.x,v=i.y-o.y,y=i.z-o.z,M=Math.abs(l),T=Math.abs(c),E=Math.abs(u);let _,S,L,R,N,D,F,P,U,W,B,X;if(M>=T&&M>=E?(L=l,D=h,U=m,X=d,l>=0?(_=c,S=u,R=f,N=p,F=x,P=g,W=v,B=y):(_=u,S=c,R=p,N=f,F=g,P=x,W=y,B=v)):T>=E?(L=c,D=f,U=x,X=v,c>=0?(_=u,S=l,R=p,N=h,F=g,P=m,W=y,B=d):(_=l,S=u,R=h,N=p,F=m,P=g,W=d,B=y)):(L=u,D=p,U=g,X=y,u>=0?(_=l,S=c,R=h,N=f,F=m,P=x,W=d,B=v):(_=c,S=l,R=f,N=h,F=x,P=m,W=v,B=d)),L===0)return null;const V=_/L,$=S/L,J=1/L,pe=R-V*D,Ne=N-$*D,ee=F-V*U,ve=P-$*U,be=W-V*X,Te=B-$*X,Me=be*ve-Te*ee,Fe=pe*Te-Ne*be,ut=ee*Ne-ve*pe;if(r){if(Me<0||Fe<0||ut<0)return null}else if((Me<0||Fe<0||ut<0)&&(Me>0||Fe>0||ut>0))return null;const Be=Me+Fe+ut;if(Be===0)return null;const Ze=J*(Me*D+Fe*U+ut*X);return(Be>0?Ze<0:Ze>0)?null:this.at(Ze/Be,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Il extends dr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fr,this.combine=wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const $g=new vt,Cs=new $m,wc=new Es,Kg=new A,Ec=new A,Tc=new A,Ac=new A,Rf=new A,bc=new A,Zg=new A,Rc=new A;class Pe extends ln{constructor(e=new Ct,t=new Il){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){bc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],h=s[l];u!==0&&(Rf.fromBufferAttribute(h,e),o?bc.addScaledVector(Rf,u):bc.addScaledVector(Rf.sub(t),u))}t.add(bc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wc.copy(i.boundingSphere),wc.applyMatrix4(s),Cs.copy(e.ray).recast(e.near),!(wc.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(wc,Kg)===null||Cs.origin.distanceToSquared(Kg)>(e.far-e.near)**2))&&($g.copy(s).invert(),Cs.copy(e.ray).applyMatrix4($g),!(i.boundingBox!==null&&Cs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Cs)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){const g=f[m],d=o[g.materialIndex],v=Math.max(g.start,p.start),y=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let M=v,T=y;M<T;M+=3){const E=a.getX(M),_=a.getX(M+1),S=a.getX(M+2);r=Cc(this,d,e,i,c,u,h,E,_,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let g=m,d=x;g<d;g+=3){const v=a.getX(g),y=a.getX(g+1),M=a.getX(g+2);r=Cc(this,o,e,i,c,u,h,v,y,M),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){const g=f[m],d=o[g.materialIndex],v=Math.max(g.start,p.start),y=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let M=v,T=y;M<T;M+=3){const E=M,_=M+1,S=M+2;r=Cc(this,d,e,i,c,u,h,E,_,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=m,d=x;g<d;g+=3){const v=g,y=g+1,M=g+2;r=Cc(this,o,e,i,c,u,h,v,y,M),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function hE(n,e,t,i,r,s,o,a){let l;if(e.side===Nn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===$s,a),l===null)return null;Rc.copy(a),Rc.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Rc);return c<t.near||c>t.far?null:{distance:c,point:Rc.clone(),object:n}}function Cc(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Ec),n.getVertexPosition(l,Tc),n.getVertexPosition(c,Ac);const u=hE(n,e,t,i,Ec,Tc,Ac,Zg);if(u){const h=new A;Vi.getBarycoord(Zg,Ec,Tc,Ac,h),r&&(u.uv=Vi.getInterpolatedAttribute(r,a,l,c,h,new de)),s&&(u.uv1=Vi.getInterpolatedAttribute(s,a,l,c,h,new de)),o&&(u.normal=Vi.getInterpolatedAttribute(o,a,l,c,h,new A),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new A,materialIndex:0};Vi.getNormal(Ec,Tc,Ac,f.normal),u.face=f,u.barycoord=h}return u}class Km extends Dn{constructor(e=null,t=1,i=1,r,s,o,a,l,c=vn,u=vn,h,f){super(null,o,a,l,c,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ju extends tn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const go=new vt,Jg=new vt,Pc=[],Qg=new zr,fE=new vt,La=new Pe,Ia=new Es;class os extends Pe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ju(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,fE)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,go),Qg.copy(e.boundingBox).applyMatrix4(go),this.boundingBox.union(Qg)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Es),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,go),Ia.copy(e.boundingSphere).applyMatrix4(go),this.boundingSphere.union(Ia)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(La.geometry=this.geometry,La.material=this.material,La.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ia.copy(this.boundingSphere),Ia.applyMatrix4(i),e.ray.intersectsSphere(Ia)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,go),Jg.multiplyMatrices(i,go),La.matrixWorld=Jg,La.raycast(e,Pc);for(let o=0,a=Pc.length;o<a;o++){const l=Pc[o];l.instanceId=s,l.object=this,t.push(l)}Pc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ju(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Km(new Float32Array(r*this.count),r,this.count,Hm,Xi));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ps=new Es,dE=new de(.5,.5),Lc=new A;class Nl{constructor(e=new Jr,t=new Jr,i=new Jr,r=new Jr,s=new Jr,o=new Jr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Yi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],f=s[6],p=s[7],m=s[8],x=s[9],g=s[10],d=s[11],v=s[12],y=s[13],M=s[14],T=s[15];if(r[0].setComponents(c-o,p-u,d-m,T-v).normalize(),r[1].setComponents(c+o,p+u,d+m,T+v).normalize(),r[2].setComponents(c+a,p+h,d+x,T+y).normalize(),r[3].setComponents(c-a,p-h,d-x,T-y).normalize(),i)r[4].setComponents(l,f,g,M).normalize(),r[5].setComponents(c-l,p-f,d-g,T-M).normalize();else if(r[4].setComponents(c-l,p-f,d-g,T-M).normalize(),t===Yi)r[5].setComponents(c+l,p+f,d+g,T+M).normalize();else if(t===Ll)r[5].setComponents(l,f,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(e){Ps.center.set(0,0,0);const t=dE.distanceTo(e.center);return Ps.radius=.7071067811865476+t,Ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Lc.x=r.normal.x>0?e.max.x:e.min.x,Lc.y=r.normal.y>0?e.max.y:e.min.y,Lc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Lc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const jg=new vt;class Zm{constructor(){this.coordinateSystem=Yi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];jg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Nl),i[r].setFromProjectionMatrix(jg,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Nl),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new Zm().copy(this)}}class pE extends dr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const eh=new A,th=new A,ev=new vt,Na=new $m,Ic=new Es,Cf=new A,tv=new A;class mE extends ln{constructor(e=new Ct,t=new pE){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)eh.fromBufferAttribute(t,r-1),th.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=eh.distanceTo(th);e.setAttribute("lineDistance",new Qe(i,1))}else et("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ic.copy(i.boundingSphere),Ic.applyMatrix4(r),Ic.radius+=s,e.ray.intersectsSphere(Ic)===!1)return;ev.copy(r).invert(),Na.copy(e.ray).applyMatrix4(ev);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){const p=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=p,g=m-1;x<g;x+=c){const d=u.getX(x),v=u.getX(x+1),y=Nc(this,e,Na,l,d,v,x);y&&t.push(y)}if(this.isLineLoop){const x=u.getX(m-1),g=u.getX(p),d=Nc(this,e,Na,l,x,g,m-1);d&&t.push(d)}}else{const p=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=p,g=m-1;x<g;x+=c){const d=Nc(this,e,Na,l,x,x+1,x);d&&t.push(d)}if(this.isLineLoop){const x=Nc(this,e,Na,l,m-1,p,m-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Nc(n,e,t,i,r,s,o){const a=n.geometry.attributes.position;if(eh.fromBufferAttribute(a,r),th.fromBufferAttribute(a,s),t.distanceSqToSegment(eh,th,Cf,tv)>i)return;Cf.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Cf);if(!(c<e.near||c>e.far))return{distance:c,point:tv.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const nv=new A,iv=new A;class gE extends mE{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)nv.fromBufferAttribute(t,r),iv.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+nv.distanceTo(iv);e.setAttribute("lineDistance",new Qe(i,1))}else et("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class vE extends dr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const rv=new vt,Rp=new $m,Dc=new Es,Uc=new A;class _E extends ln{constructor(e=new Ct,t=new vE){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Dc.copy(i.boundingSphere),Dc.applyMatrix4(r),Dc.radius+=s,e.ray.intersectsSphere(Dc)===!1)return;rv.copy(r).invert(),Rp.copy(e.ray).applyMatrix4(rv);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){const f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let m=f,x=p;m<x;m++){const g=c.getX(m);Uc.fromBufferAttribute(h,g),sv(Uc,g,l,r,e,t,this)}}else{const f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let m=f,x=p;m<x;m++)Uc.fromBufferAttribute(h,m),sv(Uc,m,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function sv(n,e,t,i,r,s,o){const a=Rp.distanceSqToPoint(n);if(a<t){const l=new A;Rp.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Yy extends Dn{constructor(e=[],t=ra,i,r,s,o,a,l,c,u){super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class xE extends Dn{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class aa extends Dn{constructor(e,t,i=hr,r,s,o,a=vn,l=vn,c,u=xs,h=1){if(u!==xs&&u!==ss)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class $y extends aa{constructor(e,t=hr,i=ra,r,s,o=vn,a=vn,l,c=xs){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Ky extends Dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class fi extends Ct{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],h=[];let f=0,p=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(u,3)),this.setAttribute("uv",new Qe(h,2));function m(x,g,d,v,y,M,T,E,_,S,L){const R=M/_,N=T/S,D=M/2,F=T/2,P=E/2,U=_+1,W=S+1;let B=0,X=0;const V=new A;for(let $=0;$<W;$++){const J=$*N-F;for(let pe=0;pe<U;pe++){const Ne=pe*R-D;V[x]=Ne*v,V[g]=J*y,V[d]=P,c.push(V.x,V.y,V.z),V[x]=0,V[g]=0,V[d]=E>0?1:-1,u.push(V.x,V.y,V.z),h.push(pe/_),h.push(1-$/S),B+=1}}for(let $=0;$<S;$++)for(let J=0;J<_;J++){const pe=f+J+U*$,Ne=f+J+U*($+1),ee=f+(J+1)+U*($+1),ve=f+(J+1)+U*$;l.push(pe,Ne,ve),l.push(Ne,ee,ve),X+=6}a.addGroup(p,X,L),p+=X,f+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Th extends Ct{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],c=[],u=t/2,h=Math.PI/2*e,f=t,p=2*h+f,m=i*2+s,x=r+1,g=new A,d=new A;for(let v=0;v<=m;v++){let y=0,M=0,T=0,E=0;if(v<=i){const L=v/i,R=L*Math.PI/2;M=-u-e*Math.cos(R),T=e*Math.sin(R),E=-e*Math.cos(R),y=L*h}else if(v<=i+s){const L=(v-i)/s;M=-u+L*t,T=e,E=0,y=h+L*f}else{const L=(v-i-s)/i,R=L*Math.PI/2;M=u+e*Math.sin(R),T=e*Math.cos(R),E=e*Math.sin(R),y=h+f+L*h}const _=Math.max(0,Math.min(1,y/p));let S=0;v===0?S=.5/r:v===m&&(S=-.5/r);for(let L=0;L<=r;L++){const R=L/r,N=R*Math.PI*2,D=Math.sin(N),F=Math.cos(N);d.x=-T*F,d.y=M,d.z=T*D,a.push(d.x,d.y,d.z),g.set(-T*F,E,T*D),g.normalize(),l.push(g.x,g.y,g.z),c.push(R+S,_)}if(v>0){const L=(v-1)*x;for(let R=0;R<r;R++){const N=L+R,D=L+R+1,F=v*x+R,P=v*x+R+1;o.push(N,D,F),o.push(D,P,F)}}}this.setIndex(o),this.setAttribute("position",new Qe(a,3)),this.setAttribute("normal",new Qe(l,3)),this.setAttribute("uv",new Qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Th(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Xl extends Ct{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],c=new A,u=new de;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const p=i+h/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(a,3)),this.setAttribute("uv",new Qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xl(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Wn extends Ct{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],f=[],p=[];let m=0;const x=[],g=i/2;let d=0;v(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Qe(h,3)),this.setAttribute("normal",new Qe(f,3)),this.setAttribute("uv",new Qe(p,2));function v(){const M=new A,T=new A;let E=0;const _=(t-e)/i;for(let S=0;S<=s;S++){const L=[],R=S/s,N=R*(t-e)+e;for(let D=0;D<=r;D++){const F=D/r,P=F*l+a,U=Math.sin(P),W=Math.cos(P);T.x=N*U,T.y=-R*i+g,T.z=N*W,h.push(T.x,T.y,T.z),M.set(U,_,W).normalize(),f.push(M.x,M.y,M.z),p.push(F,1-R),L.push(m++)}x.push(L)}for(let S=0;S<r;S++)for(let L=0;L<s;L++){const R=x[L][S],N=x[L+1][S],D=x[L+1][S+1],F=x[L][S+1];(e>0||L!==0)&&(u.push(R,N,F),E+=3),(t>0||L!==s-1)&&(u.push(N,D,F),E+=3)}c.addGroup(d,E,0),d+=E}function y(M){const T=m,E=new de,_=new A;let S=0;const L=M===!0?e:t,R=M===!0?1:-1;for(let D=1;D<=r;D++)h.push(0,g*R,0),f.push(0,R,0),p.push(.5,.5),m++;const N=m;for(let D=0;D<=r;D++){const P=D/r*l+a,U=Math.cos(P),W=Math.sin(P);_.x=L*W,_.y=g*R,_.z=L*U,h.push(_.x,_.y,_.z),f.push(0,R,0),E.x=U*.5+.5,E.y=W*.5*R+.5,p.push(E.x,E.y),m++}for(let D=0;D<r;D++){const F=T+D,P=N+D;M===!0?u.push(P,P+1,F):u.push(P+1,P,F),S+=3}c.addGroup(d,S,M===!0?1:2),d+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ah extends Wn{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Ah(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Jm extends Ct{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),c(i),u(),this.setAttribute("position",new Qe(s,3)),this.setAttribute("normal",new Qe(s.slice(),3)),this.setAttribute("uv",new Qe(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const y=new A,M=new A,T=new A;for(let E=0;E<t.length;E+=3)p(t[E+0],y),p(t[E+1],M),p(t[E+2],T),l(y,M,T,v)}function l(v,y,M,T){const E=T+1,_=[];for(let S=0;S<=E;S++){_[S]=[];const L=v.clone().lerp(M,S/E),R=y.clone().lerp(M,S/E),N=E-S;for(let D=0;D<=N;D++)D===0&&S===E?_[S][D]=L:_[S][D]=L.clone().lerp(R,D/N)}for(let S=0;S<E;S++)for(let L=0;L<2*(E-S)-1;L++){const R=Math.floor(L/2);L%2===0?(f(_[S][R+1]),f(_[S+1][R]),f(_[S][R])):(f(_[S][R+1]),f(_[S+1][R+1]),f(_[S+1][R]))}}function c(v){const y=new A;for(let M=0;M<s.length;M+=3)y.x=s[M+0],y.y=s[M+1],y.z=s[M+2],y.normalize().multiplyScalar(v),s[M+0]=y.x,s[M+1]=y.y,s[M+2]=y.z}function u(){const v=new A;for(let y=0;y<s.length;y+=3){v.x=s[y+0],v.y=s[y+1],v.z=s[y+2];const M=g(v)/2/Math.PI+.5,T=d(v)/Math.PI+.5;o.push(M,1-T)}m(),h()}function h(){for(let v=0;v<o.length;v+=6){const y=o[v+0],M=o[v+2],T=o[v+4],E=Math.max(y,M,T),_=Math.min(y,M,T);E>.9&&_<.1&&(y<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),T<.2&&(o[v+4]+=1))}}function f(v){s.push(v.x,v.y,v.z)}function p(v,y){const M=v*3;y.x=e[M+0],y.y=e[M+1],y.z=e[M+2]}function m(){const v=new A,y=new A,M=new A,T=new A,E=new de,_=new de,S=new de;for(let L=0,R=0;L<s.length;L+=9,R+=6){v.set(s[L+0],s[L+1],s[L+2]),y.set(s[L+3],s[L+4],s[L+5]),M.set(s[L+6],s[L+7],s[L+8]),E.set(o[R+0],o[R+1]),_.set(o[R+2],o[R+3]),S.set(o[R+4],o[R+5]),T.copy(v).add(y).add(M).divideScalar(3);const N=g(T);x(E,R+0,v,N),x(_,R+2,y,N),x(S,R+4,M,N)}}function x(v,y,M,T){T<0&&v.x===1&&(o[y]=v.x-1),M.x===0&&M.z===0&&(o[y]=T/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jm(e.vertices,e.indices,e.radius,e.detail)}}class pr{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){et("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const u=i[r],f=i[r+1]-u,p=(o-u)/f;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new de:new A);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new A,r=[],s=[],o=[],a=new A,l=new vt;for(let p=0;p<=e;p++){const m=p/e;r[p]=this.getTangentAt(m,new A)}s[0]=new A,o[0]=new A;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(ct(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,m))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(ct(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],p*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Qm extends pr{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new de){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*h+this.aX,c=f*h+p*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class yE extends Qm{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function jm(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,p*=u,r(o,a,f,p)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const ov=new A,av=new A,Pf=new jm,Lf=new jm,If=new jm;class Zy extends pr{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new A){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(av.subVectors(r[0],r[1]).add(r[0]),c=av);const h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(ov.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=ov),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(h),p),x=Math.pow(h.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(u),p);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Pf.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,m,x,g),Lf.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,m,x,g),If.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,m,x,g)}else this.curveType==="catmullrom"&&(Pf.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Lf.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),If.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(Pf.calc(l),Lf.calc(l),If.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new A().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function lv(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function ME(n,e){const t=1-n;return t*t*e}function SE(n,e){return 2*(1-n)*n*e}function wE(n,e){return n*n*e}function ol(n,e,t,i){return ME(n,e)+SE(n,t)+wE(n,i)}function EE(n,e){const t=1-n;return t*t*t*e}function TE(n,e){const t=1-n;return 3*t*t*n*e}function AE(n,e){return 3*(1-n)*n*n*e}function bE(n,e){return n*n*n*e}function al(n,e,t,i,r){return EE(n,e)+TE(n,t)+AE(n,i)+bE(n,r)}class Jy extends pr{constructor(e=new de,t=new de,i=new de,r=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new de){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(al(e,r.x,s.x,o.x,a.x),al(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class RE extends pr{constructor(e=new A,t=new A,i=new A,r=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new A){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(al(e,r.x,s.x,o.x,a.x),al(e,r.y,s.y,o.y,a.y),al(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Qy extends pr{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class CE extends pr{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class jy extends pr{constructor(e=new de,t=new de,i=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new de){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(ol(e,r.x,s.x,o.x),ol(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class nh extends pr{constructor(e=new A,t=new A,i=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new A){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(ol(e,r.x,s.x,o.x),ol(e,r.y,s.y,o.y),ol(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class e1 extends pr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(lv(a,l.x,c.x,u.x,h.x),lv(a,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new de().fromArray(r))}return this}}var ih=Object.freeze({__proto__:null,ArcCurve:yE,CatmullRomCurve3:Zy,CubicBezierCurve:Jy,CubicBezierCurve3:RE,EllipseCurve:Qm,LineCurve:Qy,LineCurve3:CE,QuadraticBezierCurve:jy,QuadraticBezierCurve3:nh,SplineCurve:e1});class PE extends pr{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ih[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new ih[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class cv extends PE{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Qy(this.currentPoint.clone(),new de(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new jy(this.currentPoint.clone(),new de(e,t),new de(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new Jy(this.currentPoint.clone(),new de(e,t),new de(i,r),new de(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new e1(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const c=new Qm(e,t,i,r,s,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class t1 extends cv{constructor(e){super(e),this.uuid=ma(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new cv().fromJSON(r))}return this}}function LE(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=n1(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=FE(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let u=a,h=l;for(let f=t;f<r;f+=t){const p=n[f],m=n[f+1];p<a&&(a=p),m<l&&(l=m),p>u&&(u=p),m>h&&(h=m)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return Dl(s,o,t,a,l,c,0),o}function n1(n,e,t,i,r){let s;if(r===YE(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=uv(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=uv(o/i|0,n[o],n[o+1],s);return s&&la(s,s.next)&&(Fl(s),s=s.next),s}function Zs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(la(t,t.next)||Vt(t.prev,t,t.next)===0)){if(Fl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Dl(n,e,t,i,r,s,o){if(!n)return;!o&&s&&HE(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(s?NE(n,i,r,s):IE(n)){e.push(l.i,n.i,c.i),Fl(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=DE(Zs(n),e),Dl(n,e,t,i,r,s,2)):o===2&&UE(n,e,t,i,r,s):Dl(Zs(n),e,t,i,r,s,1);break}}}function IE(n){const e=n.prev,t=n,i=n.next;if(Vt(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=Math.min(r,s,o),h=Math.min(a,l,c),f=Math.max(r,s,o),p=Math.max(a,l,c);let m=i.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=p&&Xa(r,a,s,l,o,c,m.x,m.y)&&Vt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function NE(n,e,t,i){const r=n.prev,s=n,o=n.next;if(Vt(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,u=r.y,h=s.y,f=o.y,p=Math.min(a,l,c),m=Math.min(u,h,f),x=Math.max(a,l,c),g=Math.max(u,h,f),d=Cp(p,m,e,t,i),v=Cp(x,g,e,t,i);let y=n.prevZ,M=n.nextZ;for(;y&&y.z>=d&&M&&M.z<=v;){if(y.x>=p&&y.x<=x&&y.y>=m&&y.y<=g&&y!==r&&y!==o&&Xa(a,u,l,h,c,f,y.x,y.y)&&Vt(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=p&&M.x<=x&&M.y>=m&&M.y<=g&&M!==r&&M!==o&&Xa(a,u,l,h,c,f,M.x,M.y)&&Vt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=d;){if(y.x>=p&&y.x<=x&&y.y>=m&&y.y<=g&&y!==r&&y!==o&&Xa(a,u,l,h,c,f,y.x,y.y)&&Vt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=v;){if(M.x>=p&&M.x<=x&&M.y>=m&&M.y<=g&&M!==r&&M!==o&&Xa(a,u,l,h,c,f,M.x,M.y)&&Vt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function DE(n,e){let t=n;do{const i=t.prev,r=t.next.next;!la(i,r)&&r1(i,t,t.next,r)&&Ul(i,r)&&Ul(r,i)&&(e.push(i.i,t.i,r.i),Fl(t),Fl(t.next),t=n=r),t=t.next}while(t!==n);return Zs(t)}function UE(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&WE(o,a)){let l=s1(o,a);o=Zs(o,o.next),l=Zs(l,l.next),Dl(o,e,t,i,r,s,0),Dl(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function FE(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,c=n1(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(VE(c))}r.sort(OE);for(let s=0;s<r.length;s++)t=kE(r[s],t);return t}function OE(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function kE(n,e){const t=zE(n,e);if(!t)return e;const i=s1(t,n);return Zs(i,i.next),Zs(t,t.next)}function zE(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(la(n,t))return t;do{if(la(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&i1(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){const h=Math.abs(r-t.y)/(i-t.x);Ul(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&BE(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function BE(n,e){return Vt(n.prev,n,e.prev)<0&&Vt(e.next,n,n.next)<0}function HE(n,e,t,i){let r=n;do r.z===0&&(r.z=Cp(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,GE(r)}function GE(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Cp(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function VE(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function i1(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function Xa(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&i1(n,e,t,i,r,s,o,a)}function WE(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!XE(n,e)&&(Ul(n,e)&&Ul(e,n)&&qE(n,e)&&(Vt(n.prev,n,e.prev)||Vt(n,e.prev,e))||la(n,e)&&Vt(n.prev,n,n.next)>0&&Vt(e.prev,e,e.next)>0)}function Vt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function la(n,e){return n.x===e.x&&n.y===e.y}function r1(n,e,t,i){const r=Oc(Vt(n,e,t)),s=Oc(Vt(n,e,i)),o=Oc(Vt(t,i,n)),a=Oc(Vt(t,i,e));return!!(r!==s&&o!==a||r===0&&Fc(n,t,e)||s===0&&Fc(n,i,e)||o===0&&Fc(t,n,i)||a===0&&Fc(t,e,i))}function Fc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Oc(n){return n>0?1:n<0?-1:0}function XE(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&r1(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ul(n,e){return Vt(n.prev,n,n.next)<0?Vt(n,e,n.next)>=0&&Vt(n,n.prev,e)>=0:Vt(n,e,n.prev)<0||Vt(n,n.next,e)<0}function qE(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function s1(n,e){const t=Pp(n.i,n.x,n.y),i=Pp(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function uv(n,e,t,i){const r=Pp(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Fl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Pp(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function YE(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class $E{static triangulate(e,t,i=2){return LE(e,t,i)}}class Fo{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return Fo.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];hv(e),fv(i,e);let o=e.length;t.forEach(hv);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,fv(i,t[l]);const a=$E.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function hv(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function fv(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class e0 extends Ct{constructor(e=new t1([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new Qe(r,3)),this.setAttribute("uv",new Qe(s,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const d=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:KE;let y,M=!1,T,E,_,S;if(d){y=d.getSpacedPoints(u),M=!0,f=!1;const le=d.isCatmullRomCurve3?d.closed:!1;T=d.computeFrenetFrames(u,le),E=new A,_=new A,S=new A}f||(g=0,p=0,m=0,x=0);const L=a.extractPoints(c);let R=L.shape;const N=L.holes;if(!Fo.isClockWise(R)){R=R.reverse();for(let le=0,_e=N.length;le<_e;le++){const ge=N[le];Fo.isClockWise(ge)&&(N[le]=ge.reverse())}}function F(le){const ge=10000000000000001e-36;let ue=le[0];for(let we=1;we<=le.length;we++){const ke=we%le.length,Oe=le[ke],Ke=Oe.x-ue.x,tt=Oe.y-ue.y,je=Ke*Ke+tt*tt,H=Math.max(Math.abs(Oe.x),Math.abs(Oe.y),Math.abs(ue.x),Math.abs(ue.y)),Mt=ge*H*H;if(je<=Mt){le.splice(ke,1),we--;continue}ue=Oe}}F(R),N.forEach(F);const P=N.length,U=R;for(let le=0;le<P;le++){const _e=N[le];R=R.concat(_e)}function W(le,_e,ge){return _e||wt("ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(_e,ge)}const B=R.length;function X(le,_e,ge){let ue,we,ke;const Oe=le.x-_e.x,Ke=le.y-_e.y,tt=ge.x-le.x,je=ge.y-le.y,H=Oe*Oe+Ke*Ke,Mt=Oe*je-Ke*tt;if(Math.abs(Mt)>Number.EPSILON){const Xe=Math.sqrt(H),nt=Math.sqrt(tt*tt+je*je),Se=_e.x-Ke/Xe,_t=_e.y+Oe/Xe,Ue=ge.x-je/nt,Je=ge.y+tt/nt,I=((Ue-Se)*je-(Je-_t)*tt)/(Oe*je-Ke*tt);ue=Se+Oe*I-le.x,we=_t+Ke*I-le.y;const w=ue*ue+we*we;if(w<=2)return new de(ue,we);ke=Math.sqrt(w/2)}else{let Xe=!1;Oe>Number.EPSILON?tt>Number.EPSILON&&(Xe=!0):Oe<-Number.EPSILON?tt<-Number.EPSILON&&(Xe=!0):Math.sign(Ke)===Math.sign(je)&&(Xe=!0),Xe?(ue=-Ke,we=Oe,ke=Math.sqrt(H)):(ue=Oe,we=Ke,ke=Math.sqrt(H/2))}return new de(ue/ke,we/ke)}const V=[];for(let le=0,_e=U.length,ge=_e-1,ue=le+1;le<_e;le++,ge++,ue++)ge===_e&&(ge=0),ue===_e&&(ue=0),V[le]=X(U[le],U[ge],U[ue]);const $=[];let J,pe=V.concat();for(let le=0,_e=P;le<_e;le++){const ge=N[le];J=[];for(let ue=0,we=ge.length,ke=we-1,Oe=ue+1;ue<we;ue++,ke++,Oe++)ke===we&&(ke=0),Oe===we&&(Oe=0),J[ue]=X(ge[ue],ge[ke],ge[Oe]);$.push(J),pe=pe.concat(J)}let Ne;if(g===0)Ne=Fo.triangulateShape(U,N);else{const le=[],_e=[];for(let ge=0;ge<g;ge++){const ue=ge/g,we=p*Math.cos(ue*Math.PI/2),ke=m*Math.sin(ue*Math.PI/2)+x;for(let Oe=0,Ke=U.length;Oe<Ke;Oe++){const tt=W(U[Oe],V[Oe],ke);Fe(tt.x,tt.y,-we),ue===0&&le.push(tt)}for(let Oe=0,Ke=P;Oe<Ke;Oe++){const tt=N[Oe];J=$[Oe];const je=[];for(let H=0,Mt=tt.length;H<Mt;H++){const Xe=W(tt[H],J[H],ke);Fe(Xe.x,Xe.y,-we),ue===0&&je.push(Xe)}ue===0&&_e.push(je)}}Ne=Fo.triangulateShape(le,_e)}const ee=Ne.length,ve=m+x;for(let le=0;le<B;le++){const _e=f?W(R[le],pe[le],ve):R[le];M?(_.copy(T.normals[0]).multiplyScalar(_e.x),E.copy(T.binormals[0]).multiplyScalar(_e.y),S.copy(y[0]).add(_).add(E),Fe(S.x,S.y,S.z)):Fe(_e.x,_e.y,0)}for(let le=1;le<=u;le++)for(let _e=0;_e<B;_e++){const ge=f?W(R[_e],pe[_e],ve):R[_e];M?(_.copy(T.normals[le]).multiplyScalar(ge.x),E.copy(T.binormals[le]).multiplyScalar(ge.y),S.copy(y[le]).add(_).add(E),Fe(S.x,S.y,S.z)):Fe(ge.x,ge.y,h/u*le)}for(let le=g-1;le>=0;le--){const _e=le/g,ge=p*Math.cos(_e*Math.PI/2),ue=m*Math.sin(_e*Math.PI/2)+x;for(let we=0,ke=U.length;we<ke;we++){const Oe=W(U[we],V[we],ue);Fe(Oe.x,Oe.y,h+ge)}for(let we=0,ke=N.length;we<ke;we++){const Oe=N[we];J=$[we];for(let Ke=0,tt=Oe.length;Ke<tt;Ke++){const je=W(Oe[Ke],J[Ke],ue);M?Fe(je.x,je.y+y[u-1].y,y[u-1].x+ge):Fe(je.x,je.y,h+ge)}}}be(),Te();function be(){const le=r.length/3;if(f){let _e=0,ge=B*_e;for(let ue=0;ue<ee;ue++){const we=Ne[ue];ut(we[2]+ge,we[1]+ge,we[0]+ge)}_e=u+g*2,ge=B*_e;for(let ue=0;ue<ee;ue++){const we=Ne[ue];ut(we[0]+ge,we[1]+ge,we[2]+ge)}}else{for(let _e=0;_e<ee;_e++){const ge=Ne[_e];ut(ge[2],ge[1],ge[0])}for(let _e=0;_e<ee;_e++){const ge=Ne[_e];ut(ge[0]+B*u,ge[1]+B*u,ge[2]+B*u)}}i.addGroup(le,r.length/3-le,0)}function Te(){const le=r.length/3;let _e=0;Me(U,_e),_e+=U.length;for(let ge=0,ue=N.length;ge<ue;ge++){const we=N[ge];Me(we,_e),_e+=we.length}i.addGroup(le,r.length/3-le,1)}function Me(le,_e){let ge=le.length;for(;--ge>=0;){const ue=ge;let we=ge-1;we<0&&(we=le.length-1);for(let ke=0,Oe=u+g*2;ke<Oe;ke++){const Ke=B*ke,tt=B*(ke+1),je=_e+ue+Ke,H=_e+we+Ke,Mt=_e+we+tt,Xe=_e+ue+tt;Be(je,H,Mt,Xe)}}}function Fe(le,_e,ge){l.push(le),l.push(_e),l.push(ge)}function ut(le,_e,ge){Ze(le),Ze(_e),Ze(ge);const ue=r.length/3,we=v.generateTopUV(i,r,ue-3,ue-2,ue-1);We(we[0]),We(we[1]),We(we[2])}function Be(le,_e,ge,ue){Ze(le),Ze(_e),Ze(ue),Ze(_e),Ze(ge),Ze(ue);const we=r.length/3,ke=v.generateSideWallUV(i,r,we-6,we-3,we-2,we-1);We(ke[0]),We(ke[1]),We(ke[3]),We(ke[1]),We(ke[2]),We(ke[3])}function Ze(le){r.push(l[le*3+0]),r.push(l[le*3+1]),r.push(l[le*3+2])}function We(le){s.push(le.x),s.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return ZE(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new ih[r.type]().fromJSON(r)),new e0(i,e.options)}}const KE={generateTopUV:function(n,e,t,i,r){const s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[r*3],u=e[r*3+1];return[new de(s,o),new de(a,l),new de(c,u)]},generateSideWallUV:function(n,e,t,i,r,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[r*3],p=e[r*3+1],m=e[r*3+2],x=e[s*3],g=e[s*3+1],d=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new de(o,1-l),new de(c,1-h),new de(f,1-m),new de(x,1-d)]:[new de(a,1-l),new de(u,1-h),new de(p,1-m),new de(g,1-d)]}};function ZE(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class t0 extends Jm{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new t0(e.radius,e.detail)}}class n0 extends Ct{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=ct(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],u=1/t,h=new A,f=new de,p=new A,m=new A,x=new A;let g=0,d=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,d=e[v+1].y-e[v].y,p.x=d*1,p.y=-g,p.z=d*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=e[v+1].x-e[v].x,d=e[v+1].y-e[v].y,p.x=d*1,p.y=-g,p.z=d*0,m.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(m)}for(let v=0;v<=t;v++){const y=i+v*u*r,M=Math.sin(y),T=Math.cos(y);for(let E=0;E<=e.length-1;E++){h.x=e[E].x*M,h.y=e[E].y,h.z=e[E].x*T,o.push(h.x,h.y,h.z),f.x=v/t,f.y=E/(e.length-1),a.push(f.x,f.y);const _=l[3*E+0]*M,S=l[3*E+1],L=l[3*E+0]*T;c.push(_,S,L)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){const M=y+v*e.length,T=M,E=M+e.length,_=M+e.length+1,S=M+1;s.push(T,E,S),s.push(_,S,E)}this.setIndex(s),this.setAttribute("position",new Qe(o,3)),this.setAttribute("uv",new Qe(a,2)),this.setAttribute("normal",new Qe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n0(e.points,e.segments,e.phiStart,e.phiLength)}}class ga extends Ct{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,h=e/a,f=t/l,p=[],m=[],x=[],g=[];for(let d=0;d<u;d++){const v=d*f-o;for(let y=0;y<c;y++){const M=y*h-s;m.push(M,-v,0),x.push(0,0,1),g.push(y/a),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<a;v++){const y=v+c*d,M=v+c*(d+1),T=v+1+c*(d+1),E=v+1+c*d;p.push(y,M,E),p.push(M,T,E)}this.setIndex(p),this.setAttribute("position",new Qe(m,3)),this.setAttribute("normal",new Qe(x,3)),this.setAttribute("uv",new Qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ga(e.width,e.height,e.widthSegments,e.heightSegments)}}class Jt extends Ct{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new A,f=new A,p=[],m=[],x=[],g=[];for(let d=0;d<=i;d++){const v=[],y=d/i,M=o+y*a,T=e*Math.cos(M),E=Math.sqrt(e*e-T*T);let _=0;d===0&&o===0?_=.5/t:d===i&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){const L=S/t,R=r+L*s;h.x=-E*Math.cos(R),h.y=T,h.z=E*Math.sin(R),m.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),g.push(L+_,1-y),v.push(c++)}u.push(v)}for(let d=0;d<i;d++)for(let v=0;v<t;v++){const y=u[d][v+1],M=u[d][v],T=u[d+1][v],E=u[d+1][v+1];(d!==0||o>0)&&p.push(y,M,E),(d!==i-1||l<Math.PI)&&p.push(M,T,E)}this.setIndex(p),this.setAttribute("position",new Qe(m,3)),this.setAttribute("normal",new Qe(x,3)),this.setAttribute("uv",new Qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class as extends Ct{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],u=[],h=[],f=new A,p=new A,m=new A;for(let x=0;x<=i;x++){const g=o+x/i*a;for(let d=0;d<=r;d++){const v=d/r*s;p.x=(e+t*Math.cos(g))*Math.cos(v),p.y=(e+t*Math.cos(g))*Math.sin(v),p.z=t*Math.sin(g),c.push(p.x,p.y,p.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),m.subVectors(p,f).normalize(),u.push(m.x,m.y,m.z),h.push(d/r),h.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=r;g++){const d=(r+1)*x+g-1,v=(r+1)*(x-1)+g-1,y=(r+1)*(x-1)+g,M=(r+1)*x+g;l.push(d,v,M),l.push(v,y,M)}this.setIndex(l),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(u,3)),this.setAttribute("uv",new Qe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new as(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class i0 extends Ct{constructor(e=1,t=.4,i=64,r=8,s=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:s,q:o},i=Math.floor(i),r=Math.floor(r);const a=[],l=[],c=[],u=[],h=new A,f=new A,p=new A,m=new A,x=new A,g=new A,d=new A;for(let y=0;y<=i;++y){const M=y/i*s*Math.PI*2;v(M,s,o,e,p),v(M+.01,s,o,e,m),g.subVectors(m,p),d.addVectors(m,p),x.crossVectors(g,d),d.crossVectors(x,g),x.normalize(),d.normalize();for(let T=0;T<=r;++T){const E=T/r*Math.PI*2,_=-t*Math.cos(E),S=t*Math.sin(E);h.x=p.x+(_*d.x+S*x.x),h.y=p.y+(_*d.y+S*x.y),h.z=p.z+(_*d.z+S*x.z),l.push(h.x,h.y,h.z),f.subVectors(h,p).normalize(),c.push(f.x,f.y,f.z),u.push(y/i),u.push(T/r)}}for(let y=1;y<=i;y++)for(let M=1;M<=r;M++){const T=(r+1)*(y-1)+(M-1),E=(r+1)*y+(M-1),_=(r+1)*y+M,S=(r+1)*(y-1)+M;a.push(T,E,S),a.push(E,_,S)}this.setIndex(a),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(u,2));function v(y,M,T,E,_){const S=Math.cos(y),L=Math.sin(y),R=T/M*y,N=Math.cos(R);_.x=E*(2+N)*.5*S,_.y=E*(2+N)*L*.5,_.z=E*Math.sin(R)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i0(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}}class Ol extends Ct{constructor(e=new nh(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new A,l=new A,c=new de;let u=new A;const h=[],f=[],p=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Qe(h,3)),this.setAttribute("normal",new Qe(f,3)),this.setAttribute("uv",new Qe(p,2));function x(){for(let y=0;y<t;y++)g(y);g(s===!1?t:0),v(),d()}function g(y){u=e.getPointAt(y/t,u);const M=o.normals[y],T=o.binormals[y];for(let E=0;E<=r;E++){const _=E/r*Math.PI*2,S=Math.sin(_),L=-Math.cos(_);l.x=L*M.x+S*T.x,l.y=L*M.y+S*T.y,l.z=L*M.z+S*T.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,h.push(a.x,a.y,a.z)}}function d(){for(let y=1;y<=t;y++)for(let M=1;M<=r;M++){const T=(r+1)*(y-1)+(M-1),E=(r+1)*y+(M-1),_=(r+1)*y+M,S=(r+1)*(y-1)+M;m.push(T,E,S),m.push(E,_,S)}}function v(){for(let y=0;y<=t;y++)for(let M=0;M<=r;M++)c.x=y/t,c.y=M/r,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Ol(new ih[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function ca(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(dv(r))r.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(dv(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Gn(n){const e={};for(let t=0;t<n.length;t++){const i=ca(n[t]);for(const r in i)e[r]=i[r]}return e}function dv(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function JE(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function o1(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}const kl={clone:ca,merge:Gn};var QE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class In extends dr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=QE,this.fragmentShader=jE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ca(e.uniforms),this.uniformsGroups=JE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ae().setHex(r.value);break;case"v2":this.uniforms[i].value=new de().fromArray(r.value);break;case"v3":this.uniforms[i].value=new A().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ut().fromArray(r.value);break;case"m3":this.uniforms[i].value=new rt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new vt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class a1 extends In{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class it extends dr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oa,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Js extends it{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new de(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Xo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Xo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class eT extends dr{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ae(16777215),this.specular=new Ae(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oa,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fr,this.combine=wh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class pv extends dr{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ae(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oa,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class tT extends dr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oa,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fr,this.combine=wh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class nT extends dr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cw,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class iT extends dr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class r0 extends ln{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class l1 extends r0{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Nf=new vt,mv=new A,gv=new A;class rT{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nl,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;mv.setFromMatrixPosition(e.matrixWorld),t.position.copy(mv),gv.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gv),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Nf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Nf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Ll||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Nf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const kc=new A,zc=new $n,er=new A;class c1 extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=Yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(kc,zc,er),er.x===1&&er.y===1&&er.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kc,zc,er.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(kc,zc,er),er.x===1&&er.y===1&&er.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kc,zc,er.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const qr=new A,vv=new de,_v=new de;class Ri extends c1{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=bp*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(af*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bp*2*Math.atan(Math.tan(af*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){qr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qr.x,qr.y).multiplyScalar(-e/qr.z),qr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qr.x,qr.y).multiplyScalar(-e/qr.z)}getViewSize(e,t){return this.getViewBounds(e,vv,_v),t.subVectors(_v,vv)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(af*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class s0 extends c1{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class sT extends rT{constructor(){super(new s0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Lp extends r0{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new sT}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const vo=-90,_o=1;class Ip extends ln{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Ri(vo,_o,e,t);r.layers=this.layers,this.add(r);const s=new Ri(vo,_o,e,t);s.layers=this.layers,this.add(s);const o=new Ri(vo,_o,e,t);o.layers=this.layers,this.add(o);const a=new Ri(vo,_o,e,t);a.layers=this.layers,this.add(a);const l=new Ri(vo,_o,e,t);l.layers=this.layers,this.add(l);const c=new Ri(vo,_o,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===Yi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ll)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class oT extends Ri{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class aT{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=lT.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function lT(){this._document.hidden===!1&&this.reset()}function xv(n,e,t,i){const r=cT(i);switch(t){case Fy:return n*e;case Hm:return n*e/r.components*r.byteLength;case Gm:return n*e/r.components*r.byteLength;case Ks:return n*e*2/r.components*r.byteLength;case Vm:return n*e*2/r.components*r.byteLength;case Oy:return n*e*3/r.components*r.byteLength;case qi:return n*e*4/r.components*r.byteLength;case Wm:return n*e*4/r.components*r.byteLength;case du:case pu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case mu:case gu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Qd:case ep:return Math.max(n,16)*Math.max(e,8)/4;case Jd:case jd:return Math.max(n,8)*Math.max(e,8)/2;case tp:case np:case rp:case sp:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ip:case Yu:case op:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ap:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case lp:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case cp:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case up:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case hp:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case fp:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case dp:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case pp:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case mp:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case gp:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case vp:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case _p:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case xp:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case yp:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Mp:case Sp:case wp:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ep:case Tp:return Math.ceil(n/4)*Math.ceil(e/4)*8;case $u:case Ap:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cT(n){switch(n){case ti:case Iy:return{byteLength:1,components:1};case Pl:case Ny:case qn:return{byteLength:2,components:1};case zm:case Bm:return{byteLength:2,components:4};case hr:case km:case Xi:return{byteLength:4,components:1};case Dy:case Uy:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Lm}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Lm);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function u1(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function uT(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((p,m)=>p.start-m.start);let f=0;for(let p=1;p<h.length;p++){const m=h[f],x=h[p];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,h[f]=x)}h.length=f+1;for(let p=0,m=h.length;p<m;p++){const x=h[p];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var hT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fT=`#ifdef USE_ALPHAHASH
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
#endif`,dT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vT=`#ifdef USE_AOMAP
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
#endif`,_T=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xT=`#ifdef USE_BATCHING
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
#endif`,yT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,MT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ST=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ET=`#ifdef USE_IRIDESCENCE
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
#endif`,TT=`#ifdef USE_BUMPMAP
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
#endif`,AT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,RT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,CT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,PT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,LT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,IT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,NT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,DT=`#define PI 3.141592653589793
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
} // validated`,UT=`vec3 transformedNormal = objectNormal;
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
#endif`,FT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,OT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,BT="gl_FragColor = linearToOutputTexel( gl_FragColor );",HT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,GT=`#ifdef USE_ENVMAP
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
#endif`,VT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,WT=`#ifdef USE_ENVMAP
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
#endif`,XT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qT=`#ifdef USE_ENVMAP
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
#endif`,YT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$T=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,KT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ZT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,JT=`#ifdef USE_GRADIENTMAP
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
}`,QT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,e2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,t2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,n2=`#ifdef USE_ENVMAP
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
#endif`,i2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,r2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,s2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,o2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,a2=`PhysicalMaterial material;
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
#endif`,l2=`uniform sampler2D dfgLUT;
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
}`,c2=`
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
#endif`,u2=`#if defined( RE_IndirectDiffuse )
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
#endif`,h2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,f2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,d2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,y2=`#if defined( USE_POINTS_UV )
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
#endif`,M2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,S2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,E2=`#if defined( USE_MORPHCOLORS )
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
#endif`,T2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A2=`#ifdef USE_MORPHTARGETS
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
#endif`,b2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,C2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,P2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,N2=`#ifdef USE_NORMALMAP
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
#endif`,D2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,k2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,B2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,V2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,X2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,q2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,K2=`float getShadowMask() {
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
}`,Z2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J2=`#ifdef USE_SKINNING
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
#endif`,Q2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j2=`#ifdef USE_SKINNING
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
#endif`,eA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,iA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rA=`#ifdef USE_TRANSMISSION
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
#endif`,sA=`#ifdef USE_TRANSMISSION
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
#endif`,oA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,aA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const uA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hA=`uniform sampler2D t2D;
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
}`,fA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dA=`uniform float backgroundBlurriness;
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
}`,pA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gA=`#include <common>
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
}`,vA=`#if DEPTH_PACKING == 3200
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
}`,_A=`#define DISTANCE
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
}`,xA=`#define DISTANCE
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
}`,yA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,MA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,SA=`uniform float scale;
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
}`,wA=`uniform vec3 diffuse;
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
}`,EA=`#include <common>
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
}`,TA=`uniform vec3 diffuse;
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
}`,AA=`#define LAMBERT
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
}`,bA=`#define LAMBERT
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
}`,RA=`#define MATCAP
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
}`,CA=`#define MATCAP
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
}`,PA=`#define NORMAL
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
}`,LA=`#define NORMAL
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
}`,IA=`#define PHONG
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
}`,NA=`#define PHONG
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
}`,DA=`#define STANDARD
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
}`,UA=`#define STANDARD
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
}`,FA=`#define TOON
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
}`,OA=`#define TOON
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
}`,kA=`uniform float size;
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
}`,zA=`uniform vec3 diffuse;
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
}`,BA=`#include <common>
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
}`,HA=`uniform vec3 color;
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
}`,GA=`uniform float rotation;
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
}`,VA=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:hT,alphahash_pars_fragment:fT,alphamap_fragment:dT,alphamap_pars_fragment:pT,alphatest_fragment:mT,alphatest_pars_fragment:gT,aomap_fragment:vT,aomap_pars_fragment:_T,batching_pars_vertex:xT,batching_vertex:yT,begin_vertex:MT,beginnormal_vertex:ST,bsdfs:wT,iridescence_fragment:ET,bumpmap_pars_fragment:TT,clipping_planes_fragment:AT,clipping_planes_pars_fragment:bT,clipping_planes_pars_vertex:RT,clipping_planes_vertex:CT,color_fragment:PT,color_pars_fragment:LT,color_pars_vertex:IT,color_vertex:NT,common:DT,defaultnormal_vertex:UT,displacementmap_pars_vertex:FT,displacementmap_vertex:OT,emissivemap_fragment:kT,emissivemap_pars_fragment:zT,colorspace_fragment:BT,colorspace_pars_fragment:HT,envmap_fragment:GT,envmap_common_pars_fragment:VT,envmap_pars_fragment:WT,envmap_pars_vertex:XT,envmap_physical_pars_fragment:n2,envmap_vertex:qT,fog_vertex:YT,fog_pars_vertex:$T,fog_fragment:KT,fog_pars_fragment:ZT,gradientmap_pars_fragment:JT,lightmap_pars_fragment:QT,lights_lambert_fragment:jT,lights_lambert_pars_fragment:e2,lights_pars_begin:t2,lights_toon_fragment:i2,lights_toon_pars_fragment:r2,lights_phong_fragment:s2,lights_phong_pars_fragment:o2,lights_physical_fragment:a2,lights_physical_pars_fragment:l2,lights_fragment_begin:c2,lights_fragment_maps:u2,lights_fragment_end:h2,lightprobes_pars_fragment:f2,logdepthbuf_fragment:d2,logdepthbuf_pars_fragment:p2,logdepthbuf_pars_vertex:m2,logdepthbuf_vertex:g2,map_fragment:v2,map_pars_fragment:_2,map_particle_fragment:x2,map_particle_pars_fragment:y2,metalnessmap_fragment:M2,metalnessmap_pars_fragment:S2,morphinstance_vertex:w2,morphcolor_vertex:E2,morphnormal_vertex:T2,morphtarget_pars_vertex:A2,morphtarget_vertex:b2,normal_fragment_begin:R2,normal_fragment_maps:C2,normal_pars_fragment:P2,normal_pars_vertex:L2,normal_vertex:I2,normalmap_pars_fragment:N2,clearcoat_normal_fragment_begin:D2,clearcoat_normal_fragment_maps:U2,clearcoat_pars_fragment:F2,iridescence_pars_fragment:O2,opaque_fragment:k2,packing:z2,premultiplied_alpha_fragment:B2,project_vertex:H2,dithering_fragment:G2,dithering_pars_fragment:V2,roughnessmap_fragment:W2,roughnessmap_pars_fragment:X2,shadowmap_pars_fragment:q2,shadowmap_pars_vertex:Y2,shadowmap_vertex:$2,shadowmask_pars_fragment:K2,skinbase_vertex:Z2,skinning_pars_vertex:J2,skinning_vertex:Q2,skinnormal_vertex:j2,specularmap_fragment:eA,specularmap_pars_fragment:tA,tonemapping_fragment:nA,tonemapping_pars_fragment:iA,transmission_fragment:rA,transmission_pars_fragment:sA,uv_pars_fragment:oA,uv_pars_vertex:aA,uv_vertex:lA,worldpos_vertex:cA,background_vert:uA,background_frag:hA,backgroundCube_vert:fA,backgroundCube_frag:dA,cube_vert:pA,cube_frag:mA,depth_vert:gA,depth_frag:vA,distance_vert:_A,distance_frag:xA,equirect_vert:yA,equirect_frag:MA,linedashed_vert:SA,linedashed_frag:wA,meshbasic_vert:EA,meshbasic_frag:TA,meshlambert_vert:AA,meshlambert_frag:bA,meshmatcap_vert:RA,meshmatcap_frag:CA,meshnormal_vert:PA,meshnormal_frag:LA,meshphong_vert:IA,meshphong_frag:NA,meshphysical_vert:DA,meshphysical_frag:UA,meshtoon_vert:FA,meshtoon_frag:OA,points_vert:kA,points_frag:zA,shadow_vert:BA,shadow_frag:HA,sprite_vert:GA,sprite_frag:VA},Ie={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},rr={basic:{uniforms:Gn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:Gn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Ae(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:Gn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:Gn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:Gn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new Ae(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:Gn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:Gn([Ie.points,Ie.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:Gn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:Gn([Ie.common,Ie.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:Gn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:Gn([Ie.sprite,Ie.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:Gn([Ie.common,Ie.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:Gn([Ie.lights,Ie.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};rr.physical={uniforms:Gn([rr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};const Bc={r:0,b:0,g:0},WA=new vt,h1=new rt;h1.set(-1,0,0,0,1,0,0,0,1);function XA(n,e,t,i,r,s){const o=new Ae(0);let a=r===!0?0:1,l,c,u=null,h=0,f=null;function p(v){let y=v.isScene===!0?v.background:null;if(y&&y.isTexture){const M=v.backgroundBlurriness>0;y=e.get(y,M)}return y}function m(v){let y=!1;const M=p(v);M===null?g(o,a):M&&M.isColor&&(g(M,1),y=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(v,y){const M=p(y);M&&M.isCubeTexture?(c===void 0&&(c=new Pe(new fi(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:ca(rr.backgroundCube.uniforms),vertexShader:rr.backgroundCube.vertexShader,fragmentShader:rr.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(WA.makeRotationFromEuler(y.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(h1),c.material.toneMapped=gt.getTransfer(M.colorSpace)!==Tt,(u!==M||h!==M.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,f=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Pe(new ga(2,2),new In({name:"BackgroundMaterial",uniforms:ca(rr.background.uniforms),vertexShader:rr.background.vertexShader,fragmentShader:rr.background.fragmentShader,side:$s,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=gt.getTransfer(M.colorSpace)!==Tt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,f=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,y){v.getRGB(Bc,o1(n)),t.buffers.color.setClear(Bc.r,Bc.g,Bc.b,y,s)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),a=y,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,g(o,a)},render:m,addToRenderList:x,dispose:d}}function qA(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function a(N,D,F,P,U){let W=!1;const B=h(N,P,F,D);s!==B&&(s=B,c(s.object)),W=p(N,P,F,U),W&&m(N,P,F,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,M(N,D,F,P),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function u(N){return n.deleteVertexArray(N)}function h(N,D,F,P){const U=P.wireframe===!0;let W=i[D.id];W===void 0&&(W={},i[D.id]=W);const B=N.isInstancedMesh===!0?N.id:0;let X=W[B];X===void 0&&(X={},W[B]=X);let V=X[F.id];V===void 0&&(V={},X[F.id]=V);let $=V[U];return $===void 0&&($=f(l()),V[U]=$),$}function f(N){const D=[],F=[],P=[];for(let U=0;U<t;U++)D[U]=0,F[U]=0,P[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:F,attributeDivisors:P,object:N,attributes:{},index:null}}function p(N,D,F,P){const U=s.attributes,W=D.attributes;let B=0;const X=F.getAttributes();for(const V in X)if(X[V].location>=0){const J=U[V];let pe=W[V];if(pe===void 0&&(V==="instanceMatrix"&&N.instanceMatrix&&(pe=N.instanceMatrix),V==="instanceColor"&&N.instanceColor&&(pe=N.instanceColor)),J===void 0||J.attribute!==pe||pe&&J.data!==pe.data)return!0;B++}return s.attributesNum!==B||s.index!==P}function m(N,D,F,P){const U={},W=D.attributes;let B=0;const X=F.getAttributes();for(const V in X)if(X[V].location>=0){let J=W[V];J===void 0&&(V==="instanceMatrix"&&N.instanceMatrix&&(J=N.instanceMatrix),V==="instanceColor"&&N.instanceColor&&(J=N.instanceColor));const pe={};pe.attribute=J,J&&J.data&&(pe.data=J.data),U[V]=pe,B++}s.attributes=U,s.attributesNum=B,s.index=P}function x(){const N=s.newAttributes;for(let D=0,F=N.length;D<F;D++)N[D]=0}function g(N){d(N,0)}function d(N,D){const F=s.newAttributes,P=s.enabledAttributes,U=s.attributeDivisors;F[N]=1,P[N]===0&&(n.enableVertexAttribArray(N),P[N]=1),U[N]!==D&&(n.vertexAttribDivisor(N,D),U[N]=D)}function v(){const N=s.newAttributes,D=s.enabledAttributes;for(let F=0,P=D.length;F<P;F++)D[F]!==N[F]&&(n.disableVertexAttribArray(F),D[F]=0)}function y(N,D,F,P,U,W,B){B===!0?n.vertexAttribIPointer(N,D,F,U,W):n.vertexAttribPointer(N,D,F,P,U,W)}function M(N,D,F,P){x();const U=P.attributes,W=F.getAttributes(),B=D.defaultAttributeValues;for(const X in W){const V=W[X];if(V.location>=0){let $=U[X];if($===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&($=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&($=N.instanceColor)),$!==void 0){const J=$.normalized,pe=$.itemSize,Ne=e.get($);if(Ne===void 0)continue;const ee=Ne.buffer,ve=Ne.type,be=Ne.bytesPerElement,Te=ve===n.INT||ve===n.UNSIGNED_INT||$.gpuType===km;if($.isInterleavedBufferAttribute){const Me=$.data,Fe=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,ut=$.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let Be=0;Be<V.locationSize;Be++)d(V.location+Be,Me.meshPerAttribute);N.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Be=0;Be<V.locationSize;Be++)g(V.location+Be);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let Be=0;Be<V.locationSize;Be++)y(V.location+Be,pe/V.locationSize,ve,J,Fe*be,(ut+pe/V.locationSize*Be)*be,Te)}else{if($.isInstancedBufferAttribute){for(let Me=0;Me<V.locationSize;Me++)d(V.location+Me,$.meshPerAttribute);N.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Me=0;Me<V.locationSize;Me++)g(V.location+Me);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let Me=0;Me<V.locationSize;Me++)y(V.location+Me,pe/V.locationSize,ve,J,pe*be,pe/V.locationSize*Me*be,Te)}}else if(B!==void 0){const J=B[X];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(V.location,J);break;case 3:n.vertexAttrib3fv(V.location,J);break;case 4:n.vertexAttrib4fv(V.location,J);break;default:n.vertexAttrib1fv(V.location,J)}}}}v()}function T(){L();for(const N in i){const D=i[N];for(const F in D){const P=D[F];for(const U in P){const W=P[U];for(const B in W)u(W[B].object),delete W[B];delete P[U]}}delete i[N]}}function E(N){if(i[N.id]===void 0)return;const D=i[N.id];for(const F in D){const P=D[F];for(const U in P){const W=P[U];for(const B in W)u(W[B].object),delete W[B];delete P[U]}}delete i[N.id]}function _(N){for(const D in i){const F=i[D];for(const P in F){const U=F[P];if(U[N.id]===void 0)continue;const W=U[N.id];for(const B in W)u(W[B].object),delete W[B];delete U[N.id]}}}function S(N){for(const D in i){const F=i[D],P=N.isInstancedMesh===!0?N.id:0,U=F[P];if(U!==void 0){for(const W in U){const B=U[W];for(const X in B)u(B[X].object),delete B[X];delete U[W]}delete F[P],Object.keys(F).length===0&&delete i[D]}}}function L(){R(),o=!0,s!==r&&(s=r,c(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:L,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function YA(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let p=0;p<u;p++)f+=c[p];t.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function $A(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(_){return!(_!==qi&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const S=_===qn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==ti&&_!==Xi&&!S&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(et("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:M,maxSamples:T,samples:E}}function KA(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Jr,a=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||i!==0||r;return r=f,i=h.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){const m=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,d=n.get(h);if(!r||m===null||m.length===0||s&&!g)s?u(null):c();else{const v=s?0:i,y=v*4;let M=d.clippingState||null;l.value=M,M=u(m,f,y,p);for(let T=0;T!==y;++T)M[T]=t[T];d.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,p,m){const x=h!==null?h.length:0;let g=null;if(x!==0){if(g=l.value,m!==!0||g===null){const d=p+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<d)&&(g=new Float32Array(d));for(let y=0,M=p;y!==x;++y,M+=4)o.copy(h[y]).applyMatrix4(v,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}class o0 extends Yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Yy(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new fi(5,5,5),s=new In({name:"CubemapFromEquirect",uniforms:ca(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Nn,blending:Hs});s.uniforms.tEquirect.value=t;const o=new Pe(r,s),a=t.minFilter;return t.minFilter===rs&&(t.minFilter=Ln),new Ip(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const yv=256,ZA=3,JA=20,f1=256,d1=16,QA=3,jA=new A,eb=new Ae;class zl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ip(1,10,null),this._boxMesh=new Pe(new fi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=jA}=s,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(eb));const g=new Ip(i,r,u);return g.position.copy(a),g.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=m,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(yv,Vw(e))}_fromTexture(e,t){e.mapping===ra||e.mapping===Rl?this._setSize(e.image.length===0?yv:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Mv(e,!1,!1),i=Math.log2(e)-ZA;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Mv(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ra||e.mapping===Rl?(this._cubemapMaterial===null&&(this._cubemapMaterial=wv()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sv()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=tb(),this._integrationMaterial=nb());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/d1);for(let o=0;o<=i;o++){const a=zl.lodToRoughness(o,i);if(o>i-QA)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(f1*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ib());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function Mv(n,e,t){return new o0(n,{minFilter:rs,generateMipmaps:e,type:qn,colorSpace:Ku,depthBuffer:t})}function ql(n,e,t){return new In({name:n,uniforms:e,vertexShader:at.cube_vert,fragmentShader:t,side:Nn,blending:Hs,depthTest:!1,depthWrite:!1})}function tb(){return ql("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${f1}u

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
	`)}function nb(){return ql("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:d1}},`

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
	`)}function ib(){return ql("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${JA}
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
	`)}function Sv(){return ql("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function wv(){return ql("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function rb(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,p=!1){return f==null?null:p?o(f):s(f)}function s(f){if(f&&f.isTexture){const p=f.mapping;if(p===nf||p===rf)if(e.has(f)){const m=e.get(f).texture;return a(m,f.mapping)}else{const m=f.image;if(m&&m.height>0){const x=new o0(m.height);return x.fromEquirectangularTexture(n,f),e.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const p=f.mapping,m=p===nf||p===rf,x=p===ra||p===Rl;if(m||x){let g=t.get(f);const d=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==d)return i===null&&(i=new zl(n)),g=m?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{const v=f.image;return m&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new zl(n)),g=m?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function a(f,p){return p===nf?f.mapping=ra:p===rf&&(f.mapping=Rl),f}function l(f){let p=0;const m=6;for(let x=0;x<m;x++)f[x]!==void 0&&p++;return p===m}function c(f){const p=f.target;p.removeEventListener("dispose",c);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function u(f){const p=f.target;p.removeEventListener("dispose",u);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function sb(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Xo("WebGLRenderer: "+i+" extension not supported."),r}}}function ob(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(m=>delete r[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete r[m.id],o.unregister(m);const x=s.get(m);x&&(e.remove(x),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,x){return r[x.id]!==void 0||(x.addEventListener("dispose",a),r[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(m){const x=m.attributes;for(const g in x)e.update(x[g],n.ARRAY_BUFFER)}function h(m){const x=m.index,g=m.attributes.position;let d=0;if(g===void 0)return;const v=x!==null?x.array.length:g.array.length/3-1,y=g.count>=65535?qy:Xy,M=new y(Math.ceil(v/3)*6,1),T=M.array;if(x!==null){const _=x.array;d=x.version;for(let S=0,L=0;S<v;S+=3){const R=_[S+0],N=_[S+1],D=_[S+2];T[L++]=R,T[L++]=N,T[L++]=N,T[L++]=D,T[L++]=D,T[L++]=R}}else{d=g.version;for(let _=0,S=0;_<v;_+=3){const L=_+0,R=_+1,N=_+2;T[S++]=L,T[S++]=R,T[S++]=R,T[S++]=N,T[S++]=N,T[S++]=L}}M.version=d;const E=s.get(m);E&&e.remove(E),s.set(m,M)}function f(m){const x=s.get(m);if(x){const g=m.index;g!==null&&x.version<g.version&&h(m)}else h(m);return s.get(m)}function p(){for(const m in r){const x=r[m].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:f,dispose:p}}function ab(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,f){n.drawElements(i,f,s,h*o),t.update(f,i,1)}function c(h,f,p){p!==0&&(n.drawElementsInstanced(i,f,s,h*o,p),t.update(f,i,p))}function u(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,h,0,p);let x=0;for(let g=0;g<p;g++)x+=f[g];t.update(x,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function lb(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:wt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function cb(n,e,t){const i=new WeakMap,r=new Ut;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(a);if(f===void 0||f.count!==h){let R=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",R)};var p=R;f!==void 0&&f.texture.dispose();const m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let M=0;m===!0&&(M=1),x===!0&&(M=2),g===!0&&(M=3);let T=a.attributes.position.count*M,E=1;T>e.maxTextureSize&&(E=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const _=new Float32Array(T*E*4*h),S=new Gy(_,T,E,h);S.type=Xi,S.needsUpdate=!0;const L=M*4;for(let N=0;N<h;N++){const D=d[N],F=v[N],P=y[N],U=T*E*4*N;for(let W=0;W<D.count;W++){const B=W*L;m===!0&&(r.fromBufferAttribute(D,W),_[U+B+0]=r.x,_[U+B+1]=r.y,_[U+B+2]=r.z,_[U+B+3]=0),x===!0&&(r.fromBufferAttribute(F,W),_[U+B+4]=r.x,_[U+B+5]=r.y,_[U+B+6]=r.z,_[U+B+7]=0),g===!0&&(r.fromBufferAttribute(P,W),_[U+B+8]=r.x,_[U+B+9]=r.y,_[U+B+10]=r.z,_[U+B+11]=P.itemSize===4?r.w:1)}}f={count:h,texture:S,size:new de(T,E)},i.set(a,f),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const x=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function ub(n,e,t,i,r){let s=new WeakMap;function o(c){const u=r.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return f}function a(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}const hb={[Im]:"LINEAR_TONE_MAPPING",[Nm]:"REINHARD_TONE_MAPPING",[Dm]:"CINEON_TONE_MAPPING",[Eh]:"ACES_FILMIC_TONE_MAPPING",[Fm]:"AGX_TONE_MAPPING",[Om]:"NEUTRAL_TONE_MAPPING",[Um]:"CUSTOM_TONE_MAPPING"};function fb(n,e,t,i,r,s){const o=new Yn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const u=new Ct;u.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Qe([0,2,0,0,2,0],2));const h=new a1({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Pe(u,h),p=new s0(-1,1,1,-1,0,1);let m=null,x=null,g=!1,d,v=null,y=[],M=!1;this.setSize=function(T,E){o.setSize(T,E),a!==null&&a.setSize(T,E),l!==null&&l.setSize(T,E);for(let _=0;_<y.length;_++){const S=y[_];S.setSize&&S.setSize(T,E)}},this.setEffects=function(T){y=T,M=y.length>0&&y[0].isRenderPass===!0;const E=o.width,_=o.height;y.length>0&&a===null&&(a=new Yn(E,_,{type:qn,depthBuffer:!1,stencilBuffer:!1}),l=new Yn(E,_,{type:qn,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&y.some(L=>L.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new aa(E,_),s===!0&&(c.format=ss,c.type=sa)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let L=0;L<y.length;L++){const R=y[L];R.setSize&&R.setSize(E,_),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(T,E){if(g||T.toneMapping===Pr&&y.length===0)return!1;if(v=E,E!==null){const _=E.width,S=E.height;(o.width!==_||o.height!==S)&&this.setSize(_,S)}return M===!1&&T.setRenderTarget(o),d=T.toneMapping,T.toneMapping=Pr,!0},this.hasRenderPass=function(){return M},this.end=function(T,E){T.toneMapping=d,g=!0;let _=o,S=a;for(let L=0;L<y.length;L++){const R=y[L];R.enabled!==!1&&(R.render(T,S,_,E),R.needsSwap!==!1&&(_=S,S=S===a?l:a))}if(m!==T.outputColorSpace||x!==T.toneMapping){m=T.outputColorSpace,x=T.toneMapping,h.defines={},gt.getTransfer(m)===Tt&&(h.defines.SRGB_TRANSFER="");const L=hb[x];L&&(h.defines[L]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,T.setRenderTarget(v),T.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}const p1=new Dn,m1=new aa(1,1),g1=new $y(1),v1=new Gy,_1=new Jw,x1=new Yy,Ev=[],Tv=[],Av=new Float32Array(16),bv=new Float32Array(9),Rv=new Float32Array(4);function va(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Ev[r];if(s===void 0&&(s=new Float32Array(r),Ev[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function cn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function un(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function bh(n,e){let t=Tv[e];t===void 0&&(t=new Int32Array(e),Tv[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function db(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function pb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2fv(this.addr,e),un(t,e)}}function mb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;n.uniform3fv(this.addr,e),un(t,e)}}function gb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4fv(this.addr,e),un(t,e)}}function vb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),un(t,e)}else{if(cn(t,i))return;Rv.set(i),n.uniformMatrix2fv(this.addr,!1,Rv),un(t,i)}}function _b(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),un(t,e)}else{if(cn(t,i))return;bv.set(i),n.uniformMatrix3fv(this.addr,!1,bv),un(t,i)}}function xb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),un(t,e)}else{if(cn(t,i))return;Av.set(i),n.uniformMatrix4fv(this.addr,!1,Av),un(t,i)}}function yb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Mb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2iv(this.addr,e),un(t,e)}}function Sb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;n.uniform3iv(this.addr,e),un(t,e)}}function wb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4iv(this.addr,e),un(t,e)}}function Eb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Tb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2uiv(this.addr,e),un(t,e)}}function Ab(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;n.uniform3uiv(this.addr,e),un(t,e)}}function bb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4uiv(this.addr,e),un(t,e)}}function Rh(n){return n.version===0&&(n.compareFunction=By,n.needsUpdate=!0),n}function Rb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Rh(m1):s=p1,t.setTexture2D(e||s,r)}function Cb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||_1,r)}function Pb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Rh(g1):s=x1,t.setTextureCube(e||s,r)}function Lb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||v1,r)}function Ib(n){switch(n){case 5126:return db;case 35664:return pb;case 35665:return mb;case 35666:return gb;case 35674:return vb;case 35675:return _b;case 35676:return xb;case 5124:case 35670:return yb;case 35667:case 35671:return Mb;case 35668:case 35672:return Sb;case 35669:case 35673:return wb;case 5125:return Eb;case 36294:return Tb;case 36295:return Ab;case 36296:return bb;case 35678:case 36198:case 36298:case 36306:case 35682:return Rb;case 35679:case 36299:case 36307:return Cb;case 35680:case 36300:case 36308:case 36293:return Pb;case 36289:case 36303:case 36311:case 36292:return Lb}}function Nb(n,e){n.uniform1fv(this.addr,e)}function Db(n,e){const t=va(e,this.size,2);n.uniform2fv(this.addr,t)}function Ub(n,e){const t=va(e,this.size,3);n.uniform3fv(this.addr,t)}function Fb(n,e){const t=va(e,this.size,4);n.uniform4fv(this.addr,t)}function Ob(n,e){const t=va(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function kb(n,e){const t=va(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function zb(n,e){const t=va(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Bb(n,e){n.uniform1iv(this.addr,e)}function Hb(n,e){n.uniform2iv(this.addr,e)}function Gb(n,e){n.uniform3iv(this.addr,e)}function Vb(n,e){n.uniform4iv(this.addr,e)}function Wb(n,e){n.uniform1uiv(this.addr,e)}function Xb(n,e){n.uniform2uiv(this.addr,e)}function qb(n,e){n.uniform3uiv(this.addr,e)}function Yb(n,e){n.uniform4uiv(this.addr,e)}function $b(n,e,t){const i=this.cache,r=e.length,s=bh(t,r);cn(i,s)||(n.uniform1iv(this.addr,s),un(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Rh(m1):o=p1;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function Kb(n,e,t){const i=this.cache,r=e.length,s=bh(t,r);cn(i,s)||(n.uniform1iv(this.addr,s),un(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||_1,s[o])}function Zb(n,e,t){const i=this.cache,r=e.length,s=bh(t,r);cn(i,s)||(n.uniform1iv(this.addr,s),un(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Rh(g1):o=x1;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function Jb(n,e,t){const i=this.cache,r=e.length,s=bh(t,r);cn(i,s)||(n.uniform1iv(this.addr,s),un(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||v1,s[o])}function Qb(n){switch(n){case 5126:return Nb;case 35664:return Db;case 35665:return Ub;case 35666:return Fb;case 35674:return Ob;case 35675:return kb;case 35676:return zb;case 5124:case 35670:return Bb;case 35667:case 35671:return Hb;case 35668:case 35672:return Gb;case 35669:case 35673:return Vb;case 5125:return Wb;case 36294:return Xb;case 36295:return qb;case 36296:return Yb;case 35678:case 36198:case 36298:case 36306:case 35682:return $b;case 35679:case 36299:case 36307:return Kb;case 35680:case 36300:case 36308:case 36293:return Zb;case 36289:case 36303:case 36311:case 36292:return Jb}}class jb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ib(t.type)}}class e3{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Qb(t.type)}}class t3{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Df=/(\w+)(\])?(\[|\.)?/g;function Cv(n,e){n.seq.push(e),n.map[e.id]=e}function n3(n,e,t){const i=n.name,r=i.length;for(Df.lastIndex=0;;){const s=Df.exec(i),o=Df.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Cv(t,c===void 0?new jb(a,n,e):new e3(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new t3(a),Cv(t,h)),t=h}}}class _u{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);n3(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Pv(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const i3=37297;let r3=0;function s3(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Lv=new rt;function o3(n){gt._getMatrix(Lv,gt.workingColorSpace,n);const e=`mat3( ${Lv.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(n)){case Zu:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Iv(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+s3(n.getShaderSource(e),a)}else return s}function a3(n,e){const t=o3(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const l3={[Im]:"Linear",[Nm]:"Reinhard",[Dm]:"Cineon",[Eh]:"ACESFilmic",[Fm]:"AgX",[Om]:"Neutral",[Um]:"Custom"};function c3(n,e){const t=l3[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Hc=new A;function u3(){gt.getLuminanceCoefficients(Hc);const n=Hc.x.toFixed(4),e=Hc.y.toFixed(4),t=Hc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qa).join(`
`)}function f3(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function d3(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function qa(n){return n!==""}function Nv(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Dv(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const p3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Np(n){return n.replace(p3,m3)}function m3(n,e){const t=at[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Np(t)}const g3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uv(n){return n.replace(g3,v3)}function v3(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Fv(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const _3={[fu]:"SHADOWMAP_TYPE_PCF",[Wa]:"SHADOWMAP_TYPE_VSM"};function x3(n){return _3[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const y3={[Rl]:"ENVMAP_MODE_REFRACTION"};function M3(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":y3[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const S3={[wh]:"ENVMAP_BLENDING_MULTIPLY",[Aw]:"ENVMAP_BLENDING_MIX",[bw]:"ENVMAP_BLENDING_ADD"};function w3(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":S3[n.combine]||"ENVMAP_BLENDING_NONE"}function E3(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=x3(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=M3(t),h=w3(t),f=h3(t),p=f3(s),m=r.createProgram();let x,g,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(qa).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(qa).join(`
`),g.length>0&&(g+=`
`)):(x=[Fv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qa).join(`
`),g=[Fv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pr?"#define TONE_MAPPING":"",t.toneMapping!==Pr?at.tonemapping_pars_fragment:"",t.toneMapping!==Pr?c3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,a3("linearToOutputTexel",t.outputColorSpace),u3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qa).join(`
`)),o=Np(o),o=Nv(o,t),o=Dv(o,t),a=Np(a),a=Nv(a,t),a=Dv(a,t),o=Uv(o),a=Uv(a),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Dg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Dg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const v=d+x+o,y=d+g+a,M=Pv(r,r.VERTEX_SHADER,v),T=Pv(r,r.FRAGMENT_SHADER,y);r.attachShader(m,M),r.attachShader(m,T),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function E(R){if(n.debug.checkShaderErrors){const N=r.getProgramInfoLog(m)||"",D=r.getShaderInfoLog(M)||"",F=r.getShaderInfoLog(T)||"",P=N.trim(),U=D.trim(),W=F.trim();let B=!0,X=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,M,T);else{const V=Iv(r,M,"vertex"),$=Iv(r,T,"fragment");wt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+V+`
`+$)}else P!==""?et("WebGLProgram: Program Info Log:",P):(U===""||W==="")&&(X=!1);X&&(R.diagnostics={runnable:B,programLog:P,vertexShader:{log:U,prefix:x},fragmentShader:{log:W,prefix:g}})}r.deleteShader(M),r.deleteShader(T),_=new _u(r,m),S=d3(r,m)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=r.getProgramParameter(m,i3)),L},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=r3++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=T,this}let T3=0;class A3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new b3(e),t.set(e,i)),i}}class b3{constructor(e){this.id=T3++,this.code=e,this.usedTimes=0}}function R3(n){return n===Ks||n===Yu||n===$u}function C3(n,e,t,i,r,s){const o=new Vy,a=new A3,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,S,L,R,N,D){const F=R.fog,P=N.geometry,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,B=e.get(_.envMap||U,W),X=f[_.type];let V=i.precision;_.precision!==null&&(V=i.getMaxPrecision(_.precision),V!==_.precision&&et("WebGLProgram.getParameters:",_.precision,"not supported, using",V,"instead."));const $=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,J=$!==void 0?$.length:0;let pe=0;P.morphAttributes.position!==void 0&&(pe=1),P.morphAttributes.normal!==void 0&&(pe=2),P.morphAttributes.color!==void 0&&(pe=3);let Ne,ee,ve,be;if(X){const re=rr[X];Ne=re.vertexShader,ee=re.fragmentShader}else{Ne=_.vertexShader,ee=_.fragmentShader;const re=a.getVertexShaderStage(_),$e=a.getFragmentShaderStage(_);a.update(_,re,$e),ve=re.id,be=$e.id}const Te=n.getRenderTarget(),Me=n.state.buffers.depth.getReversed(),Fe=N.isInstancedMesh===!0,ut=N.isBatchedMesh===!0,Be=!!_.map,Ze=!!_.matcap,We=!!B,le=We&&B.isPMREMTexture===!0,_e=!!_.aoMap,ge=!!_.lightMap,ue=!!_.bumpMap&&_.wireframe===!1,we=!!_.normalMap,ke=!!_.displacementMap,Oe=!!_.emissiveMap,Ke=!!_.metalnessMap,tt=!!_.roughnessMap,je=_.anisotropy>0,H=_.clearcoat>0,Mt=_.diffuseRoughness>0,Xe=_.dispersion>0,nt=_.retroreflectivity>0,Se=_.iridescence>0,_t=_.sheen>0,Ue=_.transmission>0,Je=je&&!!_.anisotropyMap,I=H&&!!_.clearcoatMap,w=H&&!!_.clearcoatNormalMap,O=H&&!!_.clearcoatRoughnessMap,K=Mt&&!!_.diffuseRoughnessMap,q=Se&&!!_.iridescenceMap,oe=Se&&!!_.iridescenceThicknessMap,ce=_t&&!!_.sheenColorMap,te=_t&&!!_.sheenRoughnessMap,ie=!!_.specularMap,me=!!_.specularColorMap,k=!!_.specularIntensityMap,ae=Ue&&!!_.transmissionMap,se=Ue&&!!_.thicknessMap,Ee=!!_.gradientMap,xe=!!_.alphaMap,z=_.alphaTest>0,Q=!!_.alphaHash,he=!!_.extensions;let C=Pr;_.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(C=n.toneMapping);const Y=le?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,fe={shaderID:X,shaderType:_.type,shaderName:_.name,vertexShader:Ne,fragmentShader:ee,defines:_.defines,customVertexShaderID:ve,customFragmentShaderID:be,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:V,batching:ut,batchingColor:ut&&N._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&N.instanceColor!==null,instancingMorph:Fe&&N.morphTexture!==null,outputColorSpace:Te===null?n.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:gt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Be,matcap:Ze,envMap:We,envMapMode:We&&B.mapping,envMapPMREM:le,envMapMaxLod:le?Y.length-1:null,envMapSize:le?Y[0].width:null,aoMap:_e,lightMap:ge,bumpMap:ue,normalMap:we,displacementMap:ke,emissiveMap:Oe,normalMapObjectSpace:we&&_.normalMapType===Pw,normalMapTangentSpace:we&&_.normalMapType===oa,packedNormalMap:we&&_.normalMapType===oa&&R3(_.normalMap.format),metalnessMap:Ke,roughnessMap:tt,anisotropy:je,anisotropyMap:Je,clearcoat:H,clearcoatMap:I,clearcoatNormalMap:w,clearcoatRoughnessMap:O,diffuseRoughness:Mt,diffuseRoughnessMap:K,dispersion:Xe,retroreflection:nt,iridescence:Se,iridescenceMap:q,iridescenceThicknessMap:oe,sheen:_t,sheenColorMap:ce,sheenRoughnessMap:te,specularMap:ie,specularColorMap:me,specularIntensityMap:k,transmission:Ue,transmissionMap:ae,thicknessMap:se,gradientMap:Ee,opaque:_.transparent===!1&&_.blending===sl&&_.alphaToCoverage===!1,alphaMap:xe,alphaTest:z,alphaHash:Q,combine:_.combine,mapUv:Be&&p(_.map.channel),aoMapUv:_e&&p(_.aoMap.channel),lightMapUv:ge&&p(_.lightMap.channel),bumpMapUv:ue&&p(_.bumpMap.channel),normalMapUv:we&&p(_.normalMap.channel),displacementMapUv:ke&&p(_.displacementMap.channel),emissiveMapUv:Oe&&p(_.emissiveMap.channel),metalnessMapUv:Ke&&p(_.metalnessMap.channel),roughnessMapUv:tt&&p(_.roughnessMap.channel),anisotropyMapUv:Je&&p(_.anisotropyMap.channel),clearcoatMapUv:I&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:K&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:q&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:te&&p(_.sheenRoughnessMap.channel),specularMapUv:ie&&p(_.specularMap.channel),specularColorMapUv:me&&p(_.specularColorMap.channel),specularIntensityMapUv:k&&p(_.specularIntensityMap.channel),transmissionMapUv:ae&&p(_.transmissionMap.channel),thicknessMapUv:se&&p(_.thicknessMap.channel),alphaMapUv:xe&&p(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(we||je),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!P.attributes.uv&&(Be||xe),fog:!!F,useFog:_.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&we===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Me,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:pe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:D.filter(re=>re.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:C,decodeVideoTexture:Be&&_.map.isVideoTexture===!0&&gt.getTransfer(_.map.colorSpace)===Tt,decodeVideoTextureEmissive:Oe&&_.emissiveMap.isVideoTexture===!0&&gt.getTransfer(_.emissiveMap.colorSpace)===Tt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Gt,flipSided:_.side===Nn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:he&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&_.extensions.multiDraw===!0||ut)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return fe.vertexUv1s=l.has(1),fe.vertexUv2s=l.has(2),fe.vertexUv3s=l.has(3),l.clear(),fe}function x(_){const S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(const L in _.defines)S.push(L),S.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(g(S,_),d(S,_),S.push(n.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function g(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function d(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){const S=f[_.type];let L;if(S){const R=rr[S];L=kl.clone(R.uniforms)}else L=_.uniforms;return L}function y(_,S){let L=u.get(S);return L!==void 0?++L.usedTimes:(L=new E3(n,S,_,r),c.push(L),u.set(S,L)),L}function M(_){if(--_.usedTimes===0){const S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function T(_){a.remove(_)}function E(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:v,acquireProgram:y,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:E}}function P3(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function L3(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Ov(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function kv(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function a(f,p,m,x,g,d){let v=n[e];return v===void 0?(v={id:f.id,object:f,geometry:p,material:m,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:d},n[e]=v):(v.id=f.id,v.object=f,v.geometry=p,v.material=m,v.materialVariant=o(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=g,v.group=d),e++,v}function l(f,p,m,x,g,d,v){v.reversedDepth===!0&&(g=-g);const y=a(f,p,m,x,g,d);m.transmission>0?i.push(y):m.transparent===!0?r.push(y):t.push(y)}function c(f,p,m,x,g,d){const v=a(f,p,m,x,g,d);m.transmission>0?i.unshift(v):m.transparent===!0?r.unshift(v):t.unshift(v)}function u(f,p){t.length>1&&t.sort(f||L3),i.length>1&&i.sort(p||Ov),r.length>1&&r.sort(p||Ov)}function h(){for(let f=e,p=n.length;f<p;f++){const m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:h,sort:u}}function I3(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new kv,n.set(i,[o])):r>=s.length?(o=new kv,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function N3(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new A,color:new Ae};break;case"SpotLight":t={position:new A,direction:new A,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new A,halfWidth:new A,halfHeight:new A};break}return n[e.id]=t,t}}}function D3(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let U3=0;function F3(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function O3(n){const e=new N3,t=D3(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new A);const r=new A,s=new vt,o=new vt;function a(c){let u=0,h=0,f=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let p=0,m=0,x=0,g=0,d=0,v=0,y=0,M=0,T=0,E=0,_=0,S=0,L=0,R=0;c.sort(F3);for(let D=0,F=c.length;D<F;D++){const P=c[D],U=P.color,W=P.intensity,B=P.distance;let X=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ks?X=P.shadow.map.texture:X=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=U.r*W,h+=U.g*W,f+=U.b*W;else if(P.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(P.sh.coefficients[V],W);R++}else if(P.isSunLight){const V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const $=P.shadow,J=t.get(P);J.shadowIntensity=$.intensity,J.shadowBias=$.bias,J.shadowNormalBias=$.normalBias,J.shadowRadius=$.radius,J.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[m]=J,i.sunShadowMap[m]=X;const pe=$.getViewportCount();for(let Ne=0;Ne<pe;Ne++)i.sunShadowMatrix[x+Ne]=$.getMatrix(Ne),i.sunShadowCascade[x+Ne]=$._cascadeData[Ne];x+=pe,m++}i.sun[p]=V,p++}else if(P.isDirectionalLight){const V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const $=P.shadow,J=t.get(P);J.shadowIntensity=$.intensity,J.shadowBias=$.bias,J.shadowNormalBias=$.normalBias,J.shadowRadius=$.radius,J.shadowMapSize=$.mapSize,i.directionalShadow[g]=J,i.directionalShadowMap[g]=X,i.directionalShadowMatrix[g]=P.shadow.matrix,T++}i.directional[g]=V,g++}else if(P.isSpotLight){const V=e.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(U).multiplyScalar(W),V.distance=B,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,i.spot[v]=V;const $=P.shadow;if(P.map&&(i.spotLightMap[S]=P.map,S++,$.updateMatrices(P),P.castShadow&&L++),i.spotLightMatrix[v]=$.matrix,P.castShadow){const J=t.get(P);J.shadowIntensity=$.intensity,J.shadowBias=$.bias,J.shadowNormalBias=$.normalBias,J.shadowRadius=$.radius,J.shadowMapSize=$.mapSize,i.spotShadow[v]=J,i.spotShadowMap[v]=X,_++}v++}else if(P.isRectAreaLight){const V=e.get(P);V.color.copy(U).multiplyScalar(W),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),i.rectArea[y]=V,y++}else if(P.isPointLight){const V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){const $=P.shadow,J=t.get(P);J.shadowIntensity=$.intensity,J.shadowBias=$.bias,J.shadowNormalBias=$.normalBias,J.shadowRadius=$.radius,J.shadowMapSize=$.mapSize,J.shadowCameraNear=$.camera.near,J.shadowCameraFar=$.camera.far,i.pointShadow[d]=J,i.pointShadowMap[d]=X,i.pointShadowMatrix[d]=P.shadow.matrix,E++}i.point[d]=V,d++}else if(P.isHemisphereLight){const V=e.get(P);V.skyColor.copy(P.color).multiplyScalar(W),V.groundColor.copy(P.groundColor).multiplyScalar(W),i.hemi[M]=V,M++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ie.LTC_FLOAT_1,i.rectAreaLTC2=Ie.LTC_FLOAT_2):(i.rectAreaLTC1=Ie.LTC_HALF_1,i.rectAreaLTC2=Ie.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const N=i.hash;(N.sunLength!==p||N.directionalLength!==g||N.pointLength!==d||N.spotLength!==v||N.rectAreaLength!==y||N.hemiLength!==M||N.numSunShadows!==m||N.numDirectionalShadows!==T||N.numPointShadows!==E||N.numSpotShadows!==_||N.numSpotMaps!==S||N.numLightProbes!==R)&&(i.sun.length=p,i.directional.length=g,i.spot.length=v,i.rectArea.length=y,i.point.length=d,i.hemi.length=M,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+S-L,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=R,N.sunLength=p,N.directionalLength=g,N.pointLength=d,N.spotLength=v,N.rectAreaLength=y,N.hemiLength=M,N.numSunShadows=m,N.numDirectionalShadows=T,N.numPointShadows=E,N.numSpotShadows=_,N.numSpotMaps=S,N.numLightProbes=R,i.version=U3++)}function l(c,u){let h=0,f=0,p=0,m=0,x=0,g=0;const d=u.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){const M=c[v];if(M.isSunLight){const T=i.sun[h];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(d),h++}else if(M.isDirectionalLight){const T=i.directional[f];T.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(d),f++}else if(M.isSpotLight){const T=i.spot[m];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(d),T.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(d),m++}else if(M.isRectAreaLight){const T=i.rectArea[x];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(d),o.identity(),s.copy(M.matrixWorld),s.premultiply(d),o.extractRotation(s),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){const T=i.point[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(d),p++}else if(M.isHemisphereLight){const T=i.hemi[g];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(d),g++}}}return{setup:a,setupView:l,state:i}}function zv(n){const e=new O3(n),t=[],i=[],r=[];function s(h){u.camera=h,t.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):t.push(h)}function a(h){i.push(h)}function l(){e.setup(t),r.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function k3(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new zv(n),e.set(r,[a])):s>=o.length?(a=new zv(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const z3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,B3=`uniform sampler2D shadow_pass;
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
}`,H3=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],G3=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],Bv=new vt,Da=new A,Uf=new A;function V3(n,e,t){let i=new Nl;const r=new de,s=new de,o=new Ut,a=new nT,l=new iT,c={},u=t.maxTextureSize,h={[$s]:Nn,[Nn]:$s,[Gt]:Gt},f=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:z3,fragmentShader:B3}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const m=new Ct;m.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Pe(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fu;let d=this.type;this.render=function(E,_,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===Ry&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fu);const L=n.getRenderTarget(),R=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Hs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const F=d!==this.type;F&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(U=>U.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,U=E.length;P<U;P++){const W=E[P],B=W.shadow;if(B===void 0){et("WebGLShadowMap:",W,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);const X=B.getFrameExtents();r.multiply(X),s.copy(B.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/X.x),r.x=s.x*X.x,B.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/X.y),r.y=s.y*X.y,B.mapSize.y=s.y));const V=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=V,B.map===null||F===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Wa){if(W.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Yn(r.x,r.y,{format:Ks,type:qn,minFilter:Ln,magFilter:Ln,generateMipmaps:!1}),B.map.texture.name=W.name+".shadowMap",B.map.depthTexture=new aa(r.x,r.y,Xi),B.map.depthTexture.name=W.name+".shadowMapDepth",B.map.depthTexture.format=xs,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=vn,B.map.depthTexture.magFilter=vn}else W.isPointLight?(B.map=new o0(r.x),B.map.depthTexture=new $y(r.x,hr)):(B.map=new Yn(r.x,r.y),B.map.depthTexture=new aa(r.x,r.y,hr)),B.map.depthTexture.name=W.name+".shadowMap",B.map.depthTexture.format=xs,this.type===fu?(B.map.depthTexture.compareFunction=V?zy:ky,B.map.depthTexture.minFilter=Ln,B.map.depthTexture.magFilter=Ln):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=vn,B.map.depthTexture.magFilter=vn);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==r.x||B.map.height!==r.y)&&B.map.setSize(r.x,r.y);const $=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();W.isPointLight!==!0&&B.updateMatrices(W,S);const J=B.camera.layers.mask&4294967294?B.camera.layers:S.layers;for(let pe=0;pe<$;pe++){const Ne=B.getCamera(pe);if(W.isPointLight){const ee=B.camera,ve=B.matrix,be=W.distance||ee.far;be!==ee.far&&(ee.far=be,ee.updateProjectionMatrix()),Da.setFromMatrixPosition(W.matrixWorld),ee.position.copy(Da),Uf.copy(ee.position),Uf.add(H3[pe]),ee.up.copy(G3[pe]),ee.lookAt(Uf),ee.updateMatrixWorld(),ve.makeTranslation(-Da.x,-Da.y,-Da.z),Bv.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Bv,ee.coordinateSystem,ee.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,pe),n.clear();else{pe===0&&(n.setRenderTarget(B.map),n.clear());const ee=B.getViewport(pe);o.set(s.x*ee.x,s.y*ee.y,s.x*ee.z,s.y*ee.w),D.viewport(o)}i=B.getFrustum(pe),M(_,S,Ne,W,J,this.type)}B.isPointLightShadow!==!0&&this.type===Wa&&v(B,S),B.needsUpdate=!1}d=this.type,g.needsUpdate=!1,n.setRenderTarget(L,R,N)};function v(E,_){const S=e.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new Yn(r.x,r.y,{format:Ks,type:qn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(_,null,S,f,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(_,null,S,p,x,null)}function y(E,_,S,L){let R=null;const N=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)R=N;else if(R=S.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const D=R.uuid,F=_.uuid;let P=c[D];P===void 0&&(P={},c[D]=P);let U=P[F];U===void 0&&(U=R.clone(),P[F]=U,_.addEventListener("dispose",T)),R=U}if(R.visible=_.visible,R.wireframe=_.wireframe,L===Wa?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:h[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const D=n.properties.get(R);D.light=S}return R}function M(E,_,S,L,R,N){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&N===Wa)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);const P=e.update(E),U=E.material;if(Array.isArray(U)){const W=P.groups;for(let B=0,X=W.length;B<X;B++){const V=W[B],$=U[V.materialIndex];if($&&$.visible){const J=y(E,$,L,N);E.onBeforeShadow(n,E,_,S,P,J,V),n.renderBufferDirect(S,null,P,J,E,V),E.onAfterShadow(n,E,_,S,P,J,V)}}}else if(U.visible){const W=y(E,U,L,N);E.onBeforeShadow(n,E,_,S,P,W,null),n.renderBufferDirect(S,null,P,W,E,null),E.onAfterShadow(n,E,_,S,P,W,null)}}const F=E.children;for(let P=0,U=F.length;P<U;P++)M(F[P],_,S,L,R,N)}function T(E){E.target.removeEventListener("dispose",T);for(const S in c){const L=c[S],R=E.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function W3(n,e){function t(){let k=!1;const ae=new Ut;let se=null;const Ee=new Ut(0,0,0,0);return{setMask:function(xe){se!==xe&&!k&&(n.colorMask(xe,xe,xe,xe),se=xe)},setLocked:function(xe){k=xe},setClear:function(xe,z,Q,he,C){C===!0&&(xe*=he,z*=he,Q*=he),ae.set(xe,z,Q,he),Ee.equals(ae)===!1&&(n.clearColor(xe,z,Q,he),Ee.copy(ae))},reset:function(){k=!1,se=null,Ee.set(-1,0,0,0)}}}function i(){let k=!1,ae=!1,se=null,Ee=null,xe=null;return{setReversed:function(z){if(ae!==z){const Q=e.get("EXT_clip_control");z?Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.ZERO_TO_ONE_EXT):Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.NEGATIVE_ONE_TO_ONE_EXT),ae=z;const he=xe;xe=null,this.setClear(he)}},getReversed:function(){return ae},setTest:function(z){z?Me(n.DEPTH_TEST):Fe(n.DEPTH_TEST)},setMask:function(z){se!==z&&!k&&(n.depthMask(z),se=z)},setFunc:function(z){if(ae&&(z=Hw[z]),Ee!==z){switch(z){case Vd:n.depthFunc(n.NEVER);break;case Wd:n.depthFunc(n.ALWAYS);break;case Xd:n.depthFunc(n.LESS);break;case bl:n.depthFunc(n.LEQUAL);break;case qd:n.depthFunc(n.EQUAL);break;case Yd:n.depthFunc(n.GEQUAL);break;case $d:n.depthFunc(n.GREATER);break;case Kd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ee=z}},setLocked:function(z){k=z},setClear:function(z){xe!==z&&(xe=z,ae&&(z=1-z),n.clearDepth(z))},reset:function(){k=!1,se=null,Ee=null,xe=null,ae=!1}}}function r(){let k=!1,ae=null,se=null,Ee=null,xe=null,z=null,Q=null,he=null,C=null;return{setTest:function(Y){k||(Y?Me(n.STENCIL_TEST):Fe(n.STENCIL_TEST))},setMask:function(Y){ae!==Y&&!k&&(n.stencilMask(Y),ae=Y)},setFunc:function(Y,fe,re){(se!==Y||Ee!==fe||xe!==re)&&(n.stencilFunc(Y,fe,re),se=Y,Ee=fe,xe=re)},setOp:function(Y,fe,re){(z!==Y||Q!==fe||he!==re)&&(n.stencilOp(Y,fe,re),z=Y,Q=fe,he=re)},setLocked:function(Y){k=Y},setClear:function(Y){C!==Y&&(n.clearStencil(Y),C=Y)},reset:function(){k=!1,ae=null,se=null,Ee=null,xe=null,z=null,Q=null,he=null,C=null}}}const s=new t,o=new i,a=new r;let l={};const c=new WeakMap;let u={},h={},f={},p=new WeakMap,m=[],x=null,g=!1,d=null,v=null,y=null,M=null,T=null,E=null,_=null,S=new Ae(0,0,0),L=0,R=!1,N=null,D=null,F=null,P=null,U=null;const W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,X=0;const V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(V)[1]),B=X>=1):V.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),B=X>=2);let $=null,J={};const pe=n.getParameter(n.SCISSOR_BOX),Ne=n.getParameter(n.VIEWPORT),ee=new Ut().fromArray(pe),ve=new Ut().fromArray(Ne);function be(k,ae,se,Ee){const xe=new Uint8Array(4),z=n.createTexture();n.bindTexture(k,z),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Q=0;Q<se;Q++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(ae,0,n.RGBA,1,1,Ee,0,n.RGBA,n.UNSIGNED_BYTE,xe):n.texImage2D(ae+Q,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xe);return z}const Te={};Te[n.TEXTURE_2D]=be(n.TEXTURE_2D,n.TEXTURE_2D,1),Te[n.TEXTURE_CUBE_MAP]=be(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[n.TEXTURE_2D_ARRAY]=be(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Te[n.TEXTURE_3D]=be(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Me(n.DEPTH_TEST),o.setFunc(bl),ue(!1),we(Lg),Me(n.CULL_FACE),_e(Hs);function Me(k){u[k]!==!0&&(n.enable(k),u[k]=!0)}function Fe(k){u[k]!==!1&&(n.disable(k),u[k]=!1)}function ut(k,ae){return f[k]!==ae?(n.bindFramebuffer(k,ae),f[k]=ae,k===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ae),k===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ae),!0):!1}function Be(k,ae){let se=m,Ee=!1;if(k){se=p.get(ae),se===void 0&&(se=[],p.set(ae,se));const xe=k.textures;if(se.length!==xe.length||se[0]!==n.COLOR_ATTACHMENT0){for(let z=0,Q=xe.length;z<Q;z++)se[z]=n.COLOR_ATTACHMENT0+z;se.length=xe.length,Ee=!0}}else se[0]!==n.BACK&&(se[0]=n.BACK,Ee=!0);Ee&&n.drawBuffers(se)}function Ze(k){return x!==k?(n.useProgram(k),x=k,!0):!1}const We={[wo]:n.FUNC_ADD,[cw]:n.FUNC_SUBTRACT,[uw]:n.FUNC_REVERSE_SUBTRACT};We[hw]=n.MIN,We[fw]=n.MAX;const le={[dw]:n.ZERO,[pw]:n.ONE,[mw]:n.SRC_COLOR,[Cy]:n.SRC_ALPHA,[Mw]:n.SRC_ALPHA_SATURATE,[xw]:n.DST_COLOR,[vw]:n.DST_ALPHA,[gw]:n.ONE_MINUS_SRC_COLOR,[Py]:n.ONE_MINUS_SRC_ALPHA,[yw]:n.ONE_MINUS_DST_COLOR,[_w]:n.ONE_MINUS_DST_ALPHA,[Sw]:n.CONSTANT_COLOR,[ww]:n.ONE_MINUS_CONSTANT_COLOR,[Ew]:n.CONSTANT_ALPHA,[Tw]:n.ONE_MINUS_CONSTANT_ALPHA};function _e(k,ae,se,Ee,xe,z,Q,he,C,Y){if(k===Hs){g===!0&&(Fe(n.BLEND),g=!1);return}if(g===!1&&(Me(n.BLEND),g=!0),k!==lw){if(k!==d||Y!==R){if((v!==wo||T!==wo)&&(n.blendEquation(n.FUNC_ADD),v=wo,T=wo),Y)switch(k){case sl:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qu:n.blendFunc(n.ONE,n.ONE);break;case Ig:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ng:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:wt("WebGLState: Invalid blending: ",k);break}else switch(k){case sl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ig:wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ng:wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:wt("WebGLState: Invalid blending: ",k);break}y=null,M=null,E=null,_=null,S.set(0,0,0),L=0,d=k,R=Y}return}xe=xe||ae,z=z||se,Q=Q||Ee,(ae!==v||xe!==T)&&(n.blendEquationSeparate(We[ae],We[xe]),v=ae,T=xe),(se!==y||Ee!==M||z!==E||Q!==_)&&(n.blendFuncSeparate(le[se],le[Ee],le[z],le[Q]),y=se,M=Ee,E=z,_=Q),(he.equals(S)===!1||C!==L)&&(n.blendColor(he.r,he.g,he.b,C),S.copy(he),L=C),d=k,R=!1}function ge(k,ae){k.side===Gt?Fe(n.CULL_FACE):Me(n.CULL_FACE);let se=k.side===Nn;ae&&(se=!se),ue(se),k.blending===sl&&k.transparent===!1?_e(Hs):_e(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),s.setMask(k.colorWrite);const Ee=k.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Oe(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Me(n.SAMPLE_ALPHA_TO_COVERAGE):Fe(n.SAMPLE_ALPHA_TO_COVERAGE)}function ue(k){N!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),N=k)}function we(k){k!==ow?(Me(n.CULL_FACE),k!==D&&(k===Lg?n.cullFace(n.BACK):k===aw?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Fe(n.CULL_FACE),D=k}function ke(k){k!==F&&(B&&n.lineWidth(k),F=k)}function Oe(k,ae,se){k?(Me(n.POLYGON_OFFSET_FILL),(P!==ae||U!==se)&&(P=ae,U=se,o.getReversed()&&(ae=-ae,se=-se),n.polygonOffset(ae,se))):Fe(n.POLYGON_OFFSET_FILL)}function Ke(k){k?Me(n.SCISSOR_TEST):Fe(n.SCISSOR_TEST)}function tt(k){k===void 0&&(k=n.TEXTURE0+W-1),$!==k&&(n.activeTexture(k),$=k)}function je(k,ae,se){se===void 0&&($===null?se=n.TEXTURE0+W-1:se=$);let Ee=J[se];Ee===void 0&&(Ee={type:void 0,texture:void 0},J[se]=Ee),(Ee.type!==k||Ee.texture!==ae)&&($!==se&&(n.activeTexture(se),$=se),n.bindTexture(k,ae||Te[k]),Ee.type=k,Ee.texture=ae)}function H(){const k=J[$];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Mt(){try{n.compressedTexImage2D(...arguments)}catch(k){wt("WebGLState:",k)}}function Xe(){try{n.compressedTexImage3D(...arguments)}catch(k){wt("WebGLState:",k)}}function nt(){try{n.texSubImage2D(...arguments)}catch(k){wt("WebGLState:",k)}}function Se(){try{n.texSubImage3D(...arguments)}catch(k){wt("WebGLState:",k)}}function _t(){try{n.compressedTexSubImage2D(...arguments)}catch(k){wt("WebGLState:",k)}}function Ue(){try{n.compressedTexSubImage3D(...arguments)}catch(k){wt("WebGLState:",k)}}function Je(){try{n.texStorage2D(...arguments)}catch(k){wt("WebGLState:",k)}}function I(){try{n.texStorage3D(...arguments)}catch(k){wt("WebGLState:",k)}}function w(){try{n.texImage2D(...arguments)}catch(k){wt("WebGLState:",k)}}function O(){try{n.texImage3D(...arguments)}catch(k){wt("WebGLState:",k)}}function K(k){return h[k]!==void 0?h[k]:n.getParameter(k)}function q(k,ae){h[k]!==ae&&(n.pixelStorei(k,ae),h[k]=ae)}function oe(k){ee.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),ee.copy(k))}function ce(k){ve.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),ve.copy(k))}function te(k,ae){let se=c.get(ae);se===void 0&&(se=new WeakMap,c.set(ae,se));let Ee=se.get(k);Ee===void 0&&(Ee=n.getUniformBlockIndex(ae,k.name),n.uniformBlockBinding(ae,Ee,Ee),se.set(k,Ee))}function ie(k,ae,se){const xe=c.get(ae).get(k);l[xe]!==se&&(n.bindBufferBase(n.UNIFORM_BUFFER,xe,se),l[xe]=se)}function me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},$=null,J={},f={},l={},p=new WeakMap,m=[],x=null,g=!1,d=null,v=null,y=null,M=null,T=null,E=null,_=null,S=new Ae(0,0,0),L=0,R=!1,N=null,D=null,F=null,P=null,U=null,ee.set(0,0,n.canvas.width,n.canvas.height),ve.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Me,disable:Fe,bindFramebuffer:ut,drawBuffers:Be,useProgram:Ze,setBlending:_e,setMaterial:ge,setFlipSided:ue,setCullFace:we,setLineWidth:ke,setPolygonOffset:Oe,setScissorTest:Ke,activeTexture:tt,bindTexture:je,unbindTexture:H,compressedTexImage2D:Mt,compressedTexImage3D:Xe,texImage2D:w,texImage3D:O,pixelStorei:q,getParameter:K,updateUBOMapping:te,uniformBlockBinding:ie,texStorage2D:Je,texStorage3D:I,texSubImage2D:nt,texSubImage3D:Se,compressedTexSubImage2D:_t,compressedTexSubImage3D:Ue,scissor:oe,viewport:ce,reset:me}}function X3(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,u=new WeakMap,h=new Set;let f;const p=new WeakMap,m=new Set,x=new FinalizationRegistry(I=>m.delete(I));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(I,w){return g?new OffscreenCanvas(I,w):Ju("canvas")}function v(I,w,O){let K=1;const q=Je(I);if((q.width>O||q.height>O)&&(K=O/Math.max(q.width,q.height)),K<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const oe=Math.floor(K*q.width),ce=Math.floor(K*q.height);f===void 0&&(f=d(oe,ce));const te=w?d(oe,ce):f;return te.width=oe,te.height=ce,te.getContext("2d").drawImage(I,0,0,oe,ce),et("WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+oe+"x"+ce+")."),te}else return"data"in I&&et("WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),I;return I}function y(I){return I.generateMipmaps}function M(I){n.generateMipmap(I)}function T(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(I,w,O,K,q,oe=!1){if(I!==null){if(n[I]!==void 0)return n[I];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ce;K&&(ce=e.get("EXT_texture_norm16"),ce||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=w;if(w===n.RED&&(O===n.FLOAT&&(te=n.R32F),O===n.HALF_FLOAT&&(te=n.R16F),O===n.UNSIGNED_BYTE&&(te=n.R8),O===n.UNSIGNED_SHORT&&ce&&(te=ce.R16_EXT),O===n.SHORT&&ce&&(te=ce.R16_SNORM_EXT)),w===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(te=n.R8UI),O===n.UNSIGNED_SHORT&&(te=n.R16UI),O===n.UNSIGNED_INT&&(te=n.R32UI),O===n.BYTE&&(te=n.R8I),O===n.SHORT&&(te=n.R16I),O===n.INT&&(te=n.R32I)),w===n.RG&&(O===n.FLOAT&&(te=n.RG32F),O===n.HALF_FLOAT&&(te=n.RG16F),O===n.UNSIGNED_BYTE&&(te=n.RG8),O===n.UNSIGNED_SHORT&&ce&&(te=ce.RG16_EXT),O===n.SHORT&&ce&&(te=ce.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(te=n.RG8UI),O===n.UNSIGNED_SHORT&&(te=n.RG16UI),O===n.UNSIGNED_INT&&(te=n.RG32UI),O===n.BYTE&&(te=n.RG8I),O===n.SHORT&&(te=n.RG16I),O===n.INT&&(te=n.RG32I)),w===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(te=n.RGB8UI),O===n.UNSIGNED_SHORT&&(te=n.RGB16UI),O===n.UNSIGNED_INT&&(te=n.RGB32UI),O===n.BYTE&&(te=n.RGB8I),O===n.SHORT&&(te=n.RGB16I),O===n.INT&&(te=n.RGB32I)),w===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(te=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(te=n.RGBA16UI),O===n.UNSIGNED_INT&&(te=n.RGBA32UI),O===n.BYTE&&(te=n.RGBA8I),O===n.SHORT&&(te=n.RGBA16I),O===n.INT&&(te=n.RGBA32I)),w===n.RGB&&(O===n.UNSIGNED_SHORT&&ce&&(te=ce.RGB16_EXT),O===n.SHORT&&ce&&(te=ce.RGB16_SNORM_EXT),O===n.UNSIGNED_INT_5_9_9_9_REV&&(te=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&(te=n.R11F_G11F_B10F)),w===n.RGBA){const ie=oe?Zu:gt.getTransfer(q);O===n.FLOAT&&(te=n.RGBA32F),O===n.HALF_FLOAT&&(te=n.RGBA16F),O===n.UNSIGNED_BYTE&&(te=ie===Tt?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT&&ce&&(te=ce.RGBA16_EXT),O===n.SHORT&&ce&&(te=ce.RGBA16_SNORM_EXT),O===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function _(I,w){let O;return I?w===null||w===hr||w===sa?O=n.DEPTH24_STENCIL8:w===Xi?O=n.DEPTH32F_STENCIL8:w===Pl&&(O=n.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===hr||w===sa?O=n.DEPTH_COMPONENT24:w===Xi?O=n.DEPTH_COMPONENT32F:w===Pl&&(O=n.DEPTH_COMPONENT16),O}function S(I,w){return y(I)===!0||I.isFramebufferTexture&&I.minFilter!==vn&&I.minFilter!==Ln?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function L(I){const w=new WeakRef(I);i.get(I).__ref=w,m.add(w),x.register(I,w,w)}function R(I){const w=i.get(I).__ref;w!==void 0&&(m.delete(w),x.unregister(w))}function N(I){F(I.target)}function D(I){P(I.target)}function F(I){I.removeEventListener("dispose",N),R(I),W(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&h.delete(I)}function P(I){I.removeEventListener("dispose",D),R(I),X(I)}function U(){for(const I of m){const w=I.deref();w!==void 0&&(w.isRenderTarget===!0?P(w):F(w))}m.clear(),h.clear()}function W(I){const w=i.get(I);if(w.__webglInit===void 0)return;const O=I.source,K=p.get(O);if(K){const q=K[w.__cacheKey];q.usedTimes--,q.usedTimes===0&&B(I),Object.keys(K).length===0&&p.delete(O)}i.remove(I)}function B(I){const w=i.get(I);n.deleteTexture(w.__webglTexture);const O=I.source,K=p.get(O);delete K[w.__cacheKey],o.memory.textures--}function X(I){const w=i.get(I);w.__depthDisposeCallback&&w.__depthDisposeCallback();const O=I.depthTexture;if(O&&O.renderTarget===I&&F(O),I.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(w.__webglFramebuffer[q]))for(let oe=0;oe<w.__webglFramebuffer[q].length;oe++)n.deleteFramebuffer(w.__webglFramebuffer[q][oe]);else n.deleteFramebuffer(w.__webglFramebuffer[q]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[q])}else{if(Array.isArray(w.__webglFramebuffer))for(let q=0;q<w.__webglFramebuffer.length;q++)n.deleteFramebuffer(w.__webglFramebuffer[q]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let q=0;q<w.__webglColorRenderbuffer.length;q++)w.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[q]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const K=I.textures;for(let q=0,oe=K.length;q<oe;q++){const ce=i.get(K[q]);ce.__webglTexture&&(n.deleteTexture(ce.__webglTexture),o.memory.textures--),i.remove(K[q])}i.remove(I)}let V=0;function $(){V=0}function J(){return V}function pe(I){V=I}function Ne(){const I=V;return I>=r.maxTextures&&et("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+r.maxTextures),V+=1,I}function ee(I){const w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.mipmapsAutoUpdate),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function ve(I,w){const O=i.get(I);if(I.isVideoTexture&&_t(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&O.__version!==I.version){const K=I.image;if(K===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(O,I,w);return}}else I.isExternalTexture&&(O.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+w)}function be(I,w){const O=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&O.__version!==I.version){ge(O,I,w);return}else I.isExternalTexture&&(O.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+w)}function Te(I,w){const O=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&O.__version!==I.version){ge(O,I,w);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+w)}function Me(I,w){const O=i.get(I);if(I.version>0&&O.__version!==I.version){ue(O,I,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+w)}const Fe={[Cl]:n.REPEAT,[br]:n.CLAMP_TO_EDGE,[Zd]:n.MIRRORED_REPEAT},ut={[vn]:n.NEAREST,[Rw]:n.NEAREST_MIPMAP_NEAREST,[dc]:n.NEAREST_MIPMAP_LINEAR,[Ln]:n.LINEAR,[sf]:n.LINEAR_MIPMAP_NEAREST,[rs]:n.LINEAR_MIPMAP_LINEAR},Be={[Iw]:n.NEVER,[By]:n.ALWAYS,[Nw]:n.LESS,[ky]:n.LEQUAL,[Dw]:n.EQUAL,[zy]:n.GEQUAL,[Uw]:n.GREATER,[Fw]:n.NOTEQUAL};function Ze(I,w){if(w.type===Xi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Ln||w.magFilter===sf||w.magFilter===dc||w.magFilter===rs||w.minFilter===Ln||w.minFilter===sf||w.minFilter===dc||w.minFilter===rs)&&et("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,Fe[w.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Fe[w.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Fe[w.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,ut[w.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,ut[w.minFilter]),w.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Be[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===vn||w.minFilter!==dc&&w.minFilter!==rs||w.type===Xi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function We(I,w){let O=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",N),L(w));const K=w.source;let q=p.get(K);q===void 0&&(q={},p.set(K,q));const oe=ee(w);if(oe!==I.__cacheKey){q[oe]===void 0&&(q[oe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,O=!0),q[oe].usedTimes++;const ce=q[I.__cacheKey];ce!==void 0&&(q[I.__cacheKey].usedTimes--,ce.usedTimes===0&&B(w)),I.__cacheKey=oe,I.__webglTexture=q[oe].texture}return O}function le(I,w,O){return Math.floor(Math.floor(I/O)/w)}function _e(I,w,O,K){const oe=I.updateRanges;if(oe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,O,K,w.data);else{oe.sort((k,ae)=>k.start-ae.start);let ce=0;for(let k=1;k<oe.length;k++){const ae=oe[ce],se=oe[k],Ee=ae.start+ae.count,xe=le(se.start,w.width,4),z=le(ae.start,w.width,4);se.start<=Ee+1&&xe===z&&le(se.start+se.count-1,w.width,4)===xe?ae.count=Math.max(ae.count,se.start+se.count-ae.start):(++ce,oe[ce]=se)}oe.length=ce+1;const te=t.getParameter(n.UNPACK_ROW_LENGTH),ie=t.getParameter(n.UNPACK_SKIP_PIXELS),me=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let k=0,ae=oe.length;k<ae;k++){const se=oe[k],Ee=Math.floor(se.start/4),xe=Math.ceil(se.count/4),z=Ee%w.width,Q=Math.floor(Ee/w.width),he=xe,C=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,z),t.pixelStorei(n.UNPACK_SKIP_ROWS,Q),t.texSubImage2D(n.TEXTURE_2D,0,z,Q,he,C,O,K,w.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,te),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(n.UNPACK_SKIP_ROWS,me)}}function ge(I,w,O){let K=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(K=n.TEXTURE_3D);const q=We(I,w),oe=w.source;t.bindTexture(K,I.__webglTexture,n.TEXTURE0+O);const ce=i.get(oe);if(oe.version!==ce.__version||q===!0){if(t.activeTexture(n.TEXTURE0+O),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const C=gt.getPrimaries(gt.workingColorSpace),Y=w.colorSpace===es?null:gt.getPrimaries(w.colorSpace),fe=w.colorSpace===es||C===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let ie=v(w.image,!1,r.maxTextureSize);ie=Ue(w,ie);const me=s.convert(w.format,w.colorSpace),k=s.convert(w.type);let ae=E(w.internalFormat,me,k,w.normalized,w.colorSpace,w.isVideoTexture);Ze(K,w);let se;const Ee=w.mipmaps,xe=w.isVideoTexture!==!0,z=ce.__version===void 0||q===!0,Q=oe.dataReady,he=S(w,ie);if(w.isDepthTexture)ae=_(w.format===ss,w.type),z&&(xe?t.texStorage2D(n.TEXTURE_2D,1,ae,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,ae,ie.width,ie.height,0,me,k,null));else if(w.isDataTexture)if(Ee.length>0){xe&&z&&t.texStorage2D(n.TEXTURE_2D,he,ae,Ee[0].width,Ee[0].height);for(let C=0,Y=Ee.length;C<Y;C++)se=Ee[C],xe?Q&&t.texSubImage2D(n.TEXTURE_2D,C,0,0,se.width,se.height,me,k,se.data):t.texImage2D(n.TEXTURE_2D,C,ae,se.width,se.height,0,me,k,se.data);w.generateMipmaps=!1}else xe?(z&&t.texStorage2D(n.TEXTURE_2D,he,ae,ie.width,ie.height),Q&&_e(w,ie,me,k)):t.texImage2D(n.TEXTURE_2D,0,ae,ie.width,ie.height,0,me,k,ie.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){xe&&z&&t.texStorage3D(n.TEXTURE_2D_ARRAY,he,ae,Ee[0].width,Ee[0].height,ie.depth);for(let C=0,Y=Ee.length;C<Y;C++)if(se=Ee[C],w.format!==qi)if(me!==null)if(xe){if(Q)if(w.layerUpdates.size>0){const fe=xv(se.width,se.height,w.format,w.type);for(const re of w.layerUpdates){const $e=se.data.subarray(re*fe/se.data.BYTES_PER_ELEMENT,(re+1)*fe/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,C,0,0,re,se.width,se.height,1,me,$e)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,C,0,0,0,se.width,se.height,ie.depth,me,se.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,C,ae,se.width,se.height,ie.depth,0,se.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?Q&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,C,0,0,0,se.width,se.height,ie.depth,me,k,se.data):t.texImage3D(n.TEXTURE_2D_ARRAY,C,ae,se.width,se.height,ie.depth,0,me,k,se.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{xe&&z&&t.texStorage2D(n.TEXTURE_2D,he,ae,Ee[0].width,Ee[0].height);for(let C=0,Y=Ee.length;C<Y;C++)se=Ee[C],w.format!==qi?me!==null?xe?Q&&t.compressedTexSubImage2D(n.TEXTURE_2D,C,0,0,se.width,se.height,me,se.data):t.compressedTexImage2D(n.TEXTURE_2D,C,ae,se.width,se.height,0,se.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?Q&&t.texSubImage2D(n.TEXTURE_2D,C,0,0,se.width,se.height,me,k,se.data):t.texImage2D(n.TEXTURE_2D,C,ae,se.width,se.height,0,me,k,se.data)}else if(w.isDataArrayTexture)if(xe){if(z&&t.texStorage3D(n.TEXTURE_2D_ARRAY,he,ae,ie.width,ie.height,ie.depth),Q)if(w.layerUpdates.size>0){const C=xv(ie.width,ie.height,w.format,w.type);for(const Y of w.layerUpdates){const fe=ie.data.subarray(Y*C/ie.data.BYTES_PER_ELEMENT,(Y+1)*C/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Y,ie.width,ie.height,1,me,k,fe)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,me,k,ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ae,ie.width,ie.height,ie.depth,0,me,k,ie.data);else if(w.isData3DTexture)xe?(z&&t.texStorage3D(n.TEXTURE_3D,he,ae,ie.width,ie.height,ie.depth),Q&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,me,k,ie.data)):t.texImage3D(n.TEXTURE_3D,0,ae,ie.width,ie.height,ie.depth,0,me,k,ie.data);else if(w.isFramebufferTexture){if(z)if(xe)t.texStorage2D(n.TEXTURE_2D,he,ae,ie.width,ie.height);else{let C=ie.width,Y=ie.height;for(let fe=0;fe<he;fe++)t.texImage2D(n.TEXTURE_2D,fe,ae,C,Y,0,me,k,null),C>>=1,Y>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in n){const C=n.canvas;if(C.hasAttribute("layoutsubtree")||C.setAttribute("layoutsubtree","true"),ie.parentNode!==C){C.appendChild(ie),h.add(w),C.onpaint=Y=>{const fe=Y.changedElements;for(const re of h)fe.includes(re.image)&&(re.needsUpdate=!0)},C.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ie);else{const fe=n.RGBA,re=n.RGBA,$e=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,fe,re,$e,ie)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ee.length>0){if(xe&&z){const C=Je(Ee[0]);t.texStorage2D(n.TEXTURE_2D,he,ae,C.width,C.height)}for(let C=0,Y=Ee.length;C<Y;C++)se=Ee[C],xe?Q&&t.texSubImage2D(n.TEXTURE_2D,C,0,0,me,k,se):t.texImage2D(n.TEXTURE_2D,C,ae,me,k,se);w.generateMipmaps=!1}else if(xe){if(z){const C=Je(ie);t.texStorage2D(n.TEXTURE_2D,he,ae,C.width,C.height)}Q&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,k,ie)}else t.texImage2D(n.TEXTURE_2D,0,ae,me,k,ie);y(w)&&w.mipmapsAutoUpdate===!0&&M(K),ce.__version=oe.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function ue(I,w,O){if(w.image.length!==6)return;const K=We(I,w),q=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+O);const oe=i.get(q);if(q.version!==oe.__version||K===!0){t.activeTexture(n.TEXTURE0+O);const ce=gt.getPrimaries(gt.workingColorSpace),te=w.colorSpace===es?null:gt.getPrimaries(w.colorSpace),ie=w.colorSpace===es||ce===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);const me=w.isCompressedTexture||w.image[0].isCompressedTexture,k=w.image[0]&&w.image[0].isDataTexture,ae=[];for(let re=0;re<6;re++)!me&&!k?ae[re]=v(w.image[re],!0,r.maxCubemapSize):ae[re]=k?w.image[re].image:w.image[re],ae[re]=Ue(w,ae[re]);const se=ae[0],Ee=s.convert(w.format,w.colorSpace),xe=s.convert(w.type);let z=E(w.internalFormat,Ee,xe,w.normalized,w.colorSpace);const Q=w.isVideoTexture!==!0,he=oe.__version===void 0||K===!0,C=q.dataReady;let Y=S(w,se);Ze(n.TEXTURE_CUBE_MAP,w);let fe;if(w.isDepthTexture){if(z=_(w.format===ss,w.type),he)if(Q)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,z,se.width,se.height);else for(let re=0;re<6;re++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,z,se.width,se.height,0,Ee,xe,null)}else if(me){Q&&he&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Y,z,se.width,se.height);for(let re=0;re<6;re++){fe=ae[re].mipmaps;for(let $e=0;$e<fe.length;$e++){const dt=fe[$e];w.format!==qi?Ee!==null?Q?C&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,$e,0,0,dt.width,dt.height,Ee,dt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,$e,z,dt.width,dt.height,0,dt.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Q?C&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,$e,0,0,dt.width,dt.height,Ee,xe,dt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,$e,z,dt.width,dt.height,0,Ee,xe,dt.data)}}}else{if(fe=w.mipmaps,Q&&he){fe.length>0&&Y++;const re=Je(ae[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Y,z,re.width,re.height)}for(let re=0;re<6;re++)if(k){Q?C&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,ae[re].width,ae[re].height,Ee,xe,ae[re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,z,ae[re].width,ae[re].height,0,Ee,xe,ae[re].data);for(let $e=0;$e<fe.length;$e++){const St=fe[$e].image[re].image;Q?C&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,$e+1,0,0,St.width,St.height,Ee,xe,St.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,$e+1,z,St.width,St.height,0,Ee,xe,St.data)}}else{Q?C&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Ee,xe,ae[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,z,Ee,xe,ae[re]);for(let $e=0;$e<fe.length;$e++){const dt=fe[$e];Q?C&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,$e+1,0,0,Ee,xe,dt.image[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,$e+1,z,Ee,xe,dt.image[re])}}}y(w)&&w.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),oe.__version=q.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function we(I,w,O,K,q,oe){const ce=s.convert(O.format,O.colorSpace),te=s.convert(O.type),ie=E(O.internalFormat,ce,te,O.normalized,O.colorSpace),me=i.get(w),k=i.get(O);if(k.__renderTarget=w,!me.__hasExternalTextures){const ae=Math.max(1,w.width>>oe),se=Math.max(1,w.height>>oe);q===n.TEXTURE_3D||q===n.TEXTURE_2D_ARRAY?t.texImage3D(q,oe,ie,ae,se,w.depth,0,ce,te,null):t.texImage2D(q,oe,ie,ae,se,0,ce,te,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),Se(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,q,k.__webglTexture,0,nt(w)):(q===n.TEXTURE_2D||q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,q,k.__webglTexture,oe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(I,w,O){if(n.bindRenderbuffer(n.RENDERBUFFER,I),w.depthBuffer){const K=w.depthTexture,q=K&&K.isDepthTexture?K.type:null,oe=_(w.stencilBuffer,q),ce=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Se(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nt(w),oe,w.width,w.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,nt(w),oe,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,oe,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,I)}else{const K=w.textures;for(let q=0;q<K.length;q++){const oe=K[q],ce=s.convert(oe.format,oe.colorSpace),te=s.convert(oe.type),ie=E(oe.internalFormat,ce,te,oe.normalized,oe.colorSpace);Se(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nt(w),ie,w.width,w.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,nt(w),ie,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,ie,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Oe(I,w,O){const K=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const q=i.get(w.depthTexture);q.__renderTarget=w;const oe=K?w.depthTexture.image[0]:w.depthTexture.image;(!q.__webglTexture||oe.width!==w.width||oe.height!==w.height)&&(oe.width=w.width,oe.height=w.height,w.depthTexture.needsUpdate=!0),K?Me(w.depthTexture,0):ve(w.depthTexture,0);const ce=q.__webglTexture,te=nt(w),ie=K?n.TEXTURE_CUBE_MAP_POSITIVE_X+O:n.TEXTURE_2D,me=w.depthTexture.format===ss?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===xs)Se(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,ie,ce,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,me,ie,ce,0);else if(w.depthTexture.format===ss)Se(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,ie,ce,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,me,ie,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ke(I){const w=i.get(I),O=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){const K=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),K){const q=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,K.removeEventListener("dispose",q)};K.addEventListener("dispose",q),w.__depthDisposeCallback=q}w.__boundDepthTexture=K}if(I.depthTexture&&!w.__autoAllocateDepthBuffer)if(O)for(let K=0;K<6;K++)Oe(w.__webglFramebuffer[K],I,K);else I.texture.mipmaps.length>0?Oe(w.__webglFramebuffer[0],I,0):Oe(w.__webglFramebuffer,I,0);else if(O){w.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[K]),w.__webglDepthbuffer[K]===void 0)w.__webglDepthbuffer[K]=n.createRenderbuffer(),ke(w.__webglDepthbuffer[K],I,!1);else{const q=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=w.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,q,n.RENDERBUFFER,oe)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),ke(w.__webglDepthbuffer,I,!1);else{const q=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,q,n.RENDERBUFFER,oe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function tt(I,w,O){const K=i.get(I);w!==void 0&&we(K.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Ke(I)}function je(I){const w=I.texture,O=i.get(I),K=i.get(w);I.addEventListener("dispose",D),L(I);const q=I.textures,oe=I.isWebGLCubeRenderTarget===!0,ce=q.length>1;if(ce||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=w.version,o.memory.textures++),oe){O.__webglFramebuffer=[];for(let te=0;te<6;te++)if(w.mipmaps.length>0){O.__webglFramebuffer[te]=[];for(let ie=0;ie<w.mipmaps.length;ie++)O.__webglFramebuffer[te][ie]=n.createFramebuffer()}else O.__webglFramebuffer[te]=n.createFramebuffer()}else{if(w.mipmaps.length>0){O.__webglFramebuffer=[];for(let te=0;te<w.mipmaps.length;te++)O.__webglFramebuffer[te]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(ce)for(let te=0,ie=q.length;te<ie;te++){const me=i.get(q[te]);me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&Se(I)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let te=0;te<q.length;te++){const ie=q[te];O.__webglColorRenderbuffer[te]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[te]);const me=s.convert(ie.format,ie.colorSpace),k=s.convert(ie.type),ae=E(ie.internalFormat,me,k,ie.normalized,ie.colorSpace,I.isXRRenderTarget===!0),se=nt(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,se,ae,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,O.__webglColorRenderbuffer[te])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),ke(O.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(oe){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),Ze(n.TEXTURE_CUBE_MAP,w);for(let te=0;te<6;te++)if(w.mipmaps.length>0)for(let ie=0;ie<w.mipmaps.length;ie++)we(O.__webglFramebuffer[te][ie],I,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ie);else we(O.__webglFramebuffer[te],I,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);y(w)?M(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(ce){for(let te=0,ie=q.length;te<ie;te++){const me=q[te],k=i.get(me);let ae=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ae=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ae,k.__webglTexture),Ze(ae,me),we(O.__webglFramebuffer,I,me,n.COLOR_ATTACHMENT0+te,ae,0),y(me)&&M(ae)}t.unbindTexture()}else{let te=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(te=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,K.__webglTexture),Ze(te,w),w.mipmaps.length>0)for(let ie=0;ie<w.mipmaps.length;ie++)we(O.__webglFramebuffer[ie],I,w,n.COLOR_ATTACHMENT0,te,ie);else we(O.__webglFramebuffer,I,w,n.COLOR_ATTACHMENT0,te,0);y(w)?M(te):w.mipmaps.length>0&&n.texParameteri(te,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&Ke(I)}function H(I){const w=I.textures;for(let O=0,K=w.length;O<K;O++){const q=w[O];if(y(q)&&q.mipmapsAutoUpdate===!0){const oe=T(I),ce=i.get(q).__webglTexture;t.bindTexture(oe,ce),M(oe),t.unbindTexture()}}}const Mt=[];function Xe(I){if(I.samples>0){if(Se(I)===!1){const w=I.textures,O=I.width,K=I.height;let q=n.COLOR_BUFFER_BIT;const oe=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=i.get(I),te=w.length>1;if(te)for(let me=0;me<w.length;me++)t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let me=0;me<w.length;me++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(q|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(q|=n.STENCIL_BUFFER_BIT)),te){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ce.__webglColorRenderbuffer[me]);const k=i.get(w[me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,k,0)}n.blitFramebuffer(0,0,O,K,0,0,O,K,q,n.NEAREST),l===!0&&(Mt.length=0,Mt.push(n.COLOR_ATTACHMENT0+me),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Mt.push(oe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Mt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),te)for(let me=0;me<w.length;me++){t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,ce.__webglColorRenderbuffer[me]);const k=i.get(w[me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,k,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){const w=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function nt(I){return Math.min(r.maxSamples,I.samples)}function Se(I){const w=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function _t(I){const w=o.render.frame;u.get(I)!==w&&(u.set(I,w),I.update())}function Ue(I,w){const O=I.colorSpace,K=I.format,q=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||O!==Ku&&O!==es&&(gt.getTransfer(O)===Tt?(K!==qi||q!==ti)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):wt("WebGLTextures: Unsupported texture color space:",O)),w}function Je(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Ne,this.resetTextureUnits=$,this.getTextureUnits=J,this.setTextureUnits=pe,this.setTexture2D=ve,this.setTexture2DArray=be,this.setTexture3D=Te,this.setTextureCube=Me,this.rebindTextures=tt,this.setupRenderTarget=je,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Xe,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=we,this.useMultisampledRTT=Se,this.dispose=U}function q3(n,e){function t(i,r=es){let s;const o=gt.getTransfer(r);if(i===ti)return n.UNSIGNED_BYTE;if(i===zm)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Bm)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Dy)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Uy)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Iy)return n.BYTE;if(i===Ny)return n.SHORT;if(i===Pl)return n.UNSIGNED_SHORT;if(i===km)return n.INT;if(i===hr)return n.UNSIGNED_INT;if(i===Xi)return n.FLOAT;if(i===qn)return n.HALF_FLOAT;if(i===Fy)return n.ALPHA;if(i===Oy)return n.RGB;if(i===qi)return n.RGBA;if(i===xs)return n.DEPTH_COMPONENT;if(i===ss)return n.DEPTH_STENCIL;if(i===Hm)return n.RED;if(i===Gm)return n.RED_INTEGER;if(i===Ks)return n.RG;if(i===Vm)return n.RG_INTEGER;if(i===Wm)return n.RGBA_INTEGER;if(i===du||i===pu||i===mu||i===gu)if(o===Tt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===du)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===pu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===mu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===gu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===du)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===pu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===mu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===gu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jd||i===Qd||i===jd||i===ep)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Jd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Qd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===jd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ep)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===tp||i===np||i===ip||i===rp||i===sp||i===Yu||i===op)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===tp||i===np)return o===Tt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ip)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===rp)return s.COMPRESSED_R11_EAC;if(i===sp)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Yu)return s.COMPRESSED_RG11_EAC;if(i===op)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ap||i===lp||i===cp||i===up||i===hp||i===fp||i===dp||i===pp||i===mp||i===gp||i===vp||i===_p||i===xp||i===yp)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ap)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===lp)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===cp)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===up)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===hp)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===fp)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===dp)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===pp)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===mp)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===gp)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vp)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===_p)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xp)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===yp)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Mp||i===Sp||i===wp)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Mp)return o===Tt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Sp)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===wp)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ep||i===Tp||i===$u||i===Ap)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ep)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Tp)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$u)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ap)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===sa?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Y3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$3=`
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

}`;class K3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Ky(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new In({vertexShader:Y3,fragmentShader:$3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pe(new ga(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Z3 extends io{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,m=null;const x=typeof XRWebGLBinding<"u",g=new K3,d={},v=t.getContextAttributes();let y=null,M=null;const T=[],E=[],_=new de;let S=null,L=null;const R=new Ri;R.viewport=new Ut;const N=new Ri;N.viewport=new Ut;const D=[R,N],F=new oT;let P=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let ve=T[ee];return ve===void 0&&(ve=new pf,T[ee]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(ee){let ve=T[ee];return ve===void 0&&(ve=new pf,T[ee]=ve),ve.getGripSpace()},this.getHand=function(ee){let ve=T[ee];return ve===void 0&&(ve=new pf,T[ee]=ve),ve.getHandSpace()};function W(ee){const ve=E.indexOf(ee.inputSource);if(ve===-1)return;const be=T[ve];be!==void 0&&(be.update(ee.inputSource,ee.frame,c||o),be.dispatchEvent({type:ee.type,data:ee.inputSource}))}function B(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",X);for(let ee=0;ee<T.length;ee++){const ve=E[ee];ve!==null&&(E[ee]=null,T[ee].disconnect(ve))}P=null,U=null,g.reset();for(const ee in d)delete d[ee];if(e.setRenderTarget(y),p=null,f=null,h=null,r=null,M=null,Ne.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),L!==null){const ee=L.camera;ee.fov=L.fov,ee.zoom=L.zoom,ee.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){s=ee,i.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,i.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(ee){if(r=ee,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",B),r.addEventListener("inputsourceschange",X),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Te=null,Me=null;v.depth&&(Me=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=v.stencil?ss:xs,Te=v.stencil?sa:hr);const Fe={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(Fe),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Yn(f.textureWidth,f.textureHeight,{format:qi,type:ti,depthTexture:new aa(f.textureWidth,f.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const be={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,be),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Yn(p.framebufferWidth,p.framebufferHeight,{format:qi,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Ne.setContext(r),Ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(ee){for(let ve=0;ve<ee.removed.length;ve++){const be=ee.removed[ve],Te=E.indexOf(be);Te>=0&&(E[Te]=null,T[Te].disconnect(be))}for(let ve=0;ve<ee.added.length;ve++){const be=ee.added[ve];let Te=E.indexOf(be);if(Te===-1){for(let Fe=0;Fe<T.length;Fe++)if(Fe>=E.length){E.push(be),Te=Fe;break}else if(E[Fe]===null){E[Fe]=be,Te=Fe;break}if(Te===-1)break}const Me=T[Te];Me&&Me.connect(be)}}function V(ee,ve){ve===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(ve.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(r===null)return;let ve=ee.near,be=ee.far;g.texture!==null&&(g.depthNear>0&&(ve=g.depthNear),g.depthFar>0&&(be=g.depthFar)),F.near=N.near=R.near=ve,F.far=N.far=R.far=be,(P!==F.near||U!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),P=F.near,U=F.far),F.layers.mask=ee.layers.mask|6,R.layers.mask=F.layers.mask&-5,N.layers.mask=F.layers.mask&-3;const Te=ee.parent,Me=F.cameras;V(F,Te);for(let Fe=0;Fe<Me.length;Fe++)V(Me[Fe],Te);F.projectionMatrix.copy(R.projectionMatrix),F.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&ee.isPerspectiveCamera&&(L={camera:ee,fov:ee.fov,zoom:ee.zoom}),$(ee,F,Te)};function $(ee,ve,be){be===null?ee.matrix.copy(ve.matrixWorld):(ee.matrix.copy(be.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(ve.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(ve.projectionMatrix),ee.projectionMatrixInverse.copy(ve.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=bp*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(ee){l=ee,f!==null&&(f.fixedFoveation=ee),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ee)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(ee){return d[ee]};let J=null;function pe(ee,ve){if(u=ve.getViewerPose(c||o),m=ve,u!==null){const be=u.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let Te=!1;be.length!==F.cameras.length&&(F.cameras.length=0,Te=!0);for(let Be=0;Be<be.length;Be++){const Ze=be[Be];let We=null;if(p!==null)We=p.getViewport(Ze);else{const _e=h.getViewSubImage(f,Ze);We=_e.viewport,Be===0&&(e.setRenderTargetTextures(M,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(M))}let le=D[Be];le===void 0&&(le=new Ri,le.layers.enable(Be),le.viewport=new Ut,D[Be]=le),le.matrix.fromArray(Ze.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(Ze.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(We.x,We.y,We.width,We.height),Be===0&&(F.matrix.copy(le.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Te===!0&&F.cameras.push(le)}const Me=r.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=i.getBinding();const Be=h.getDepthInformation(be[0]);Be&&Be.isValid&&Be.texture&&g.init(Be,r.renderState)}if(Me&&Me.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let Be=0;Be<be.length;Be++){const Ze=be[Be].camera;if(Ze){let We=d[Ze];We||(We=new Ky,d[Ze]=We);const le=h.getCameraImage(Ze);We.sourceTexture=le}}}}for(let be=0;be<T.length;be++){const Te=E[be],Me=T[be];Te!==null&&Me!==void 0&&Me.update(Te,ve,c||o)}J&&J(ee,ve),ve.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ve}),m=null}const Ne=new u1;Ne.setAnimationLoop(pe),this.setAnimationLoop=function(ee){J=ee},this.dispose=function(){}}}const J3=new vt,y1=new rt;y1.set(-1,0,0,0,1,0,0,0,1);function Q3(n,e){function t(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function i(g,d){d.color.getRGB(g.fogColor.value,o1(n)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function r(g,d,v,y,M){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(g,d):d.isMeshLambertMaterial?(s(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(g,d),h(g,d)):d.isMeshPhongMaterial?(s(g,d),u(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(g,d),f(g,d),d.isMeshPhysicalMaterial&&p(g,d,M)):d.isMeshMatcapMaterial?(s(g,d),m(g,d)):d.isMeshDepthMaterial?s(g,d):d.isMeshDistanceMaterial?(s(g,d),x(g,d)):d.isMeshNormalMaterial?s(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?l(g,d,v,y):d.isSpriteMaterial?c(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,t(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===Nn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,t(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===Nn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,t(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,t(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);const v=e.get(d),y=v.envMap,M=v.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(J3.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(y1),g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,v,y){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*v,g.scale.value=y*.5,d.map&&(g.map.value=d.map,t(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function u(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function h(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function f(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,v){g.ior.value=d.ior,d.diffuseRoughness>0&&(g.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Nn&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.retroreflectivity>0&&(g.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function x(g,d){const v=e.get(d).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function j3(n,e,t,i){let r={},s={};function o(v,y){const M=y.program;i.uniformBlockBinding(v,M,r[v.id])}function a(v,y){let M=r[v.id];M===void 0&&(m(v),M=l(v),r[v.id]=M,v.addEventListener("dispose",g));const T=y.program;i.updateUBOMapping(v,T);const E=e.render.frame;s[v.id]!==E&&(c(v),s[v.id]=E)}function l(v){const y=n.createBuffer(),M=v.__size,T=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,M,T),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function c(v){const y=r[v.id],M=v.uniforms,T=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let E=0,_=M.length;E<_;E++){const S=M[E];if(Array.isArray(S))for(let L=0,R=S.length;L<R;L++)u(S[L],E,L,T);else u(S,E,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,y,M,T){if(f(v,y,M,T)===!0){const E=v.__offset,_=v.value;if(Array.isArray(_)){let S=0;for(let L=0;L<_.length;L++){const R=_[L],N=x(R,!0);h(R,v.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,v.__data)}}function h(v,y,M){typeof v=="number"||typeof v=="boolean"?y[M]=v:v.isMatrix3?(y[M]=v.elements[0],y[M+1]=v.elements[1],y[M+2]=v.elements[2],y[M+3]=0,y[M+4]=v.elements[3],y[M+5]=v.elements[4],y[M+6]=v.elements[5],y[M+7]=0,y[M+8]=v.elements[6],y[M+9]=v.elements[7],y[M+10]=v.elements[8],y[M+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-M),M):v.toArray(y,M)}function f(v,y,M,T){const E=v.value,_=y+"_"+M;if(Array.isArray(E)){T[_]===void 0&&(T[_]=[]);const S=T[_];let L=!1;for(let R=0;R<E.length;R++)p(E[R],S,R)===!0&&(L=!0);return L}return p(E,T,_)}function p(v,y,M){if(y[M]===void 0)return typeof v=="number"||typeof v=="boolean"?y[M]=v:ArrayBuffer.isView(v)?y[M]=v.slice():y[M]=v.clone(),!0;{const T=y[M];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return y[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function m(v){const y=v.uniforms;let M=0;const T=16;for(let _=0,S=y.length;_<S;_++){const L=Array.isArray(y[_])?y[_]:[y[_]];for(let R=0,N=L.length;R<N;R++){const D=L[R],F=Array.isArray(D.value)?D.value:[D.value],P=Array.isArray(y[_])||Array.isArray(D.value);let U=M;for(let B=0,X=F.length;B<X;B++){const V=F[B],$=x(V,P),J=M%T,pe=J%$.boundary,Ne=J+pe;M+=pe,Ne!==0&&T-Ne<$.storage&&(M+=T-Ne),B===0&&(U=M),M+=$.storage}const W=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new W((M-U)/Float32Array.BYTES_PER_ELEMENT),D.__offset=U}}const E=M%T;return E>0&&(M+=T-E),v.__size=M,v.__cache={},this}function x(v,y){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):et("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(v){const y=v.target;y.removeEventListener("dispose",g),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function d(){for(const v in r)n.deleteBuffer(r[v]);r={},s={}}return{bind:o,update:a,dispose:d}}const eR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let tr=null;function tR(){return tr===null&&(tr=new Km(eR,16,16,Ks,qn),tr.name="DFG_LUT",tr.minFilter=Ln,tr.magFilter=Ln,tr.wrapS=br,tr.wrapT=br,tr.generateMipmaps=!1,tr.needsUpdate=!0),tr}class nR{constructor(e={}){const{canvas:t=zw(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=ti}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const x=p,g=new Set([Wm,Vm,Gm]),d=new Set([ti,hr,Pl,sa,zm,Bm]),v=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let T=null,E=null;const _=[],S=[];let L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let N=!1,D=null,F=null,P=null,U=null;this._outputColorSpace=hi;let W=0,B=0,X=null,V=-1,$=null;const J=new Ut,pe=new Ut;let Ne=null;const ee=new Ae(0);let ve=0,be=t.width,Te=t.height,Me=1,Fe=null,ut=null;const Be=new Ut(0,0,be,Te),Ze=new Ut(0,0,be,Te);let We=!1;const le=new Nl,_e=new Zm;let ge=!1,ue=!1;const we=new vt,ke=new A,Oe=new Ut,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tt=!1;function je(){return X===null?Me:1}let H=i;function Mt(b,G){return t.getContext(b,G)}let Xe,nt,Se,_t,Ue,Je,I,w,O,K,q,oe,ce,te,ie,me,k,ae,se,Ee,xe,z,Q;try{const b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Lm}`),t.addEventListener("webglcontextlost",Y,!1),t.addEventListener("webglcontextrestored",fe,!1),t.addEventListener("webglcontextcreationerror",re,!1),H===null){const G="webgl2";if(H=Mt(G,b),H===null)throw Mt(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}he()}catch(b){throw t.removeEventListener("webglcontextlost",Y,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",re,!1),wt("WebGLRenderer: "+b.message),b}function he(){Xe=new sb(H),Xe.init(),xe=new q3(H,Xe),nt=new $A(H,Xe,e,xe),Se=new W3(H,Xe),nt.reversedDepthBuffer&&f&&Se.buffers.depth.setReversed(!0),F=H.createFramebuffer(),P=H.createFramebuffer(),U=H.createFramebuffer(),_t=new lb(H),Ue=new P3,Je=new X3(H,Xe,Se,Ue,nt,xe,_t),I=new rb(R),w=new uT(H),z=new qA(H,w),O=new ob(H,w,_t,z),K=new ub(H,O,w,z,_t),ae=new cb(H,nt,Je),ie=new KA(Ue),q=new C3(R,I,Xe,nt,z,ie),oe=new Q3(R,Ue),ce=new I3,te=new k3(Xe),k=new XA(R,I,Se,K,m,l),me=new V3(R,K,nt),Q=new j3(H,_t,nt,Se),se=new YA(H,Xe,_t),Ee=new ab(H,Xe,_t),_t.programs=q.programs,R.capabilities=nt,R.extensions=Xe,R.properties=Ue,R.renderLists=ce,R.shadowMap=me,R.state=Se,R.info=_t}x!==ti&&(L=new fb(x,t.width,t.height,a,r,s));const C=new Z3(R,H);this.xr=C,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const b=Xe.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Xe.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(b){b!==void 0&&(Me=b,this.setSize(be,Te,!1))},this.getSize=function(b){return b.set(be,Te)},this.setSize=function(b,G,ne=!0){if(C.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}be=b,Te=G,t.width=Math.floor(b*Me),t.height=Math.floor(G*Me),ne===!0&&(t.style.width=b+"px",t.style.height=G+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,b,G)},this.getDrawingBufferSize=function(b){return b.set(be*Me,Te*Me).floor()},this.setDrawingBufferSize=function(b,G,ne){be=b,Te=G,Me=ne,t.width=Math.floor(b*ne),t.height=Math.floor(G*ne),this.setViewport(0,0,b,G)},this.setEffects=function(b){if(x===ti){wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let G=0;G<b.length;G++)if(b[G].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(J)},this.getViewport=function(b){return b.copy(Be)},this.setViewport=function(b,G,ne,Z){b.isVector4?Be.set(b.x,b.y,b.z,b.w):Be.set(b,G,ne,Z),Se.viewport(J.copy(Be).multiplyScalar(je()).round())},this.getScissor=function(b){return b.copy(Ze)},this.setScissor=function(b,G,ne,Z){b.isVector4?Ze.set(b.x,b.y,b.z,b.w):Ze.set(b,G,ne,Z),Se.scissor(pe.copy(Ze).multiplyScalar(je()).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(b){Se.setScissorTest(We=b)},this.setOpaqueSort=function(b){Fe=b},this.setTransparentSort=function(b){ut=b},this.getClearColor=function(b){return b.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(b=!0,G=!0,ne=!0){let Z=0;if(b){let j=!1;if(X!==null){const Ce=X.texture.format;j=g.has(Ce)}if(j){const Ce=X.texture.type,He=d.has(Ce),Re=k.getClearColor(),De=k.getClearAlpha(),qe=Re.r,st=Re.g,pt=Re.b;He?(v[0]=qe,v[1]=st,v[2]=pt,v[3]=De,H.clearBufferuiv(H.COLOR,0,v)):(y[0]=qe,y[1]=st,y[2]=pt,y[3]=De,H.clearBufferiv(H.COLOR,0,y))}else Z|=H.COLOR_BUFFER_BIT}G&&(Z|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(Z|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&H.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),D=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Y,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",re,!1),k.dispose(),ce.dispose(),te.dispose(),Je.dispose(),Ue.dispose(),I.dispose(),K.dispose(),O.dispose(),z.dispose(),Q.dispose(),q.dispose(),C.dispose(),C.removeEventListener("sessionstart",Si),C.removeEventListener("sessionend",Jn),qt.stop()};function Y(b){b.preventDefault(),Fg("WebGLRenderer: Context Lost."),N=!0}function fe(){Fg("WebGLRenderer: Context Restored."),N=!1;const b=_t.autoReset,G=me.enabled,ne=me.autoUpdate,Z=me.needsUpdate,j=me.type;he(),_t.autoReset=b,me.enabled=G,me.autoUpdate=ne,me.needsUpdate=Z,me.type=j}function re(b){wt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function $e(b){const G=b.target;G.removeEventListener("dispose",$e),dt(G)}function dt(b){St(b),Ue.remove(b)}function St(b){const G=Ue.get(b).programs;G!==void 0&&(G.forEach(function(ne){q.releaseProgram(ne)}),b.isShaderMaterial&&q.releaseShaderCache(b))}this.renderBufferDirect=function(b,G,ne,Z,j,Ce){G===null&&(G=Ke);const He=j.isMesh&&j.matrixWorld.determinantAffine()<0,Re=R1(b,G,ne,Z,j);Se.setMaterial(Z,He);let De=ne.index,qe=1;if(Z.wireframe===!0){if(De=O.getWireframeAttribute(ne),De===void 0)return;qe=2}const st=ne.drawRange,pt=ne.attributes.position;let Ge=st.start*qe,mt=(st.start+st.count)*qe;Ce!==null&&(Ge=Math.max(Ge,Ce.start*qe),mt=Math.min(mt,(Ce.start+Ce.count)*qe)),De!==null?(Ge=Math.max(Ge,0),mt=Math.min(mt,De.count)):pt!=null&&(Ge=Math.max(Ge,0),mt=Math.min(mt,pt.count));const Qt=mt-Ge;if(Qt<0||Qt===1/0)return;z.setup(j,Z,Re,ne,De);let It,Pt=se;if(De!==null&&(It=w.get(De),Pt=Ee,Pt.setIndex(It)),j.isMesh)Z.wireframe===!0?(Se.setLineWidth(Z.wireframeLinewidth*je()),Pt.setMode(H.LINES)):Pt.setMode(H.TRIANGLES);else if(j.isLine){let wn=Z.linewidth;wn===void 0&&(wn=1),Se.setLineWidth(wn*je()),j.isLineSegments?Pt.setMode(H.LINES):j.isLineLoop?Pt.setMode(H.LINE_LOOP):Pt.setMode(H.LINE_STRIP)}else j.isPoints?Pt.setMode(H.POINTS):j.isSprite&&Pt.setMode(H.TRIANGLES);if(j.isBatchedMesh)if(Xe.get("WEBGL_multi_draw"))Pt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const wn=j._multiDrawStarts,Ve=j._multiDrawCounts,zn=j._multiDrawCount,Et=De?w.get(De).bytesPerElement:1,Ts=Ue.get(Z).currentProgram.getUniforms();for(let En=0;En<zn;En++)Ts.setValue(H,"_gl_DrawID",En),Pt.render(wn[En]/Et,Ve[En])}else if(j.isInstancedMesh)Pt.renderInstances(Ge,Qt,j.count);else if(ne.isInstancedBufferGeometry){const wn=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Ve=Math.min(ne.instanceCount,wn);Pt.renderInstances(Ge,Qt,Ve)}else Pt.render(Ge,Qt)};function At(b,G,ne,Z){D!==null&&b.isNodeMaterial&&D.setObject(Z,b),ge===!0&&ie.setState(b,ne,!1),b.transparent===!0&&b.side===Gt&&b.forceSinglePass===!1?(b.side=Nn,b.needsUpdate=!0,wi(b,G,Z),b.side=$s,b.needsUpdate=!0,wi(b,G,Z),b.side=Gt):wi(b,G,Z)}this.compile=function(b,G,ne=null){ne===null&&(ne=b),D!==null&&D.renderStart(b,G,ne),E=te.get(ne),E.init(G),S.push(E),ne.traverseVisible(function(j){j.isLight&&j.layers.test(G.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),b!==ne&&b.traverseVisible(function(j){j.isLight&&j.layers.test(G.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),E.setupLights(),D!==null&&D.updateLights(E.state.lightsArray),ue=this.localClippingEnabled,ge=ie.init(this.clippingPlanes,ue),ge===!0&&ie.setGlobalState(this.clippingPlanes,G),D!==null&&me.render(E.state.shadowsArray,ne,G);const Z=new Set;return b.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const Ce=j.material;if(Ce)if(Array.isArray(Ce))for(let He=0;He<Ce.length;He++){const Re=Ce[He];At(Re,ne,G,j),Z.add(Re)}else At(Ce,ne,G,j),Z.add(Ce)}),E=S.pop(),D!==null&&D.renderEnd(),Z},this.compileAsync=function(b,G,ne=null){const Z=this.compile(b,G,ne);return new Promise(j=>{function Ce(){if(Z.forEach(function(He){const De=Ue.get(He).currentProgram;(De===void 0||De.isReady())&&Z.delete(He)}),Z.size===0){j(b);return}setTimeout(Ce,10)}Xe.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let kt=null;function Sn(b){kt&&kt(b)}function Si(){qt.stop()}function Jn(){qt.start()}const qt=new u1;qt.setAnimationLoop(Sn),typeof self<"u"&&qt.setContext(self),this.setAnimationLoop=function(b){kt=b,C.setAnimationLoop(b),b===null?qt.stop():qt.start()},C.addEventListener("sessionstart",Si),C.addEventListener("sessionend",Jn),this.render=function(b,G){if(G!==void 0&&G.isCamera!==!0){wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;D!==null&&D.renderStart(b,G);const ne=C.enabled===!0&&C.isPresenting===!0,Z=L!==null&&(X===null||ne)&&L.begin(R,X);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),C.enabled===!0&&C.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(C.cameraAutoUpdate===!0&&C.updateCamera(G),G=C.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,G,X),E=te.get(b,S.length),E.init(G),E.state.textureUnits=Je.getTextureUnits(),S.push(E),we.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?_e.setFromArrayCamera(G):le.setFromProjectionMatrix(we,Yi,G.reversedDepth),ue=this.localClippingEnabled,ge=ie.init(this.clippingPlanes,ue),T=ce.get(b,_.length),T.init(),_.push(T),this.info.render.frame++,C.enabled===!0&&C.isPresenting===!0){const He=R.xr.getDepthSensingMesh();He!==null&&nn(He,G,-1/0,R.sortObjects)}nn(b,G,0,R.sortObjects),T.finish(),D!==null&&D.updateLights(E.state.lightsArray),R.sortObjects===!0&&T.sort(Fe,ut),tt=C.enabled===!1||C.isPresenting===!1||C.hasDepthSensing()===!1,tt&&k.addToRenderList(T,b),this.info.autoReset===!0&&this.info.reset(),ge===!0&&ie.beginShadows();const j=E.state.shadowsArray;if(me.render(j,b,G),ge===!0&&ie.endShadows(),(Z&&L.hasRenderPass())===!1){const He=T.opaque,Re=T.transmissive;if(E.setupLights(),G.isArrayCamera){const De=G.cameras;if(Re.length>0)for(let qe=0,st=De.length;qe<st;qe++){const pt=De[qe];On(He,Re,b,pt)}tt&&k.render(b);for(let qe=0,st=De.length;qe<st;qe++){const pt=De[qe];Qn(T,b,pt,pt.viewport)}}else Re.length>0&&On(He,Re,b,G),tt&&k.render(b),Qn(T,b,G)}X!==null&&B===0&&(Je.updateMultisampleRenderTarget(X),Je.updateRenderTargetMipmap(X)),Z&&L.end(R),b.isScene===!0&&b.onAfterRender(R,b,G),z.resetDefaultState(),V=-1,$=null,S.pop(),S.length>0?(E=S[S.length-1],Je.setTextureUnits(E.state.textureUnits),ge===!0&&ie.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,D!==null&&D.renderEnd()};function nn(b,G,ne,Z){if(b.visible===!1)return;if(b.layers.test(G.layers)){if(b.isGroup)ne=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(G);else if(b.isLight)E.pushLight(b),b.castShadow&&E.pushShadow(b);else if(b.isSprite){const He=G.isArrayCamera?_e:le;if(!b.frustumCulled||b.intersectsFrustum(He)){Z&&Oe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(we);const Re=K.update(b),De=b.material;De.visible&&T.push(b,Re,De,ne,Oe.z,null,G)}}else if(b.isMesh||b.isLine||b.isPoints){const He=G.isArrayCamera?_e:le;if(!b.frustumCulled||b.intersectsFrustum(He)){const Re=K.update(b),De=b.material;if(Z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Oe.copy(b.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Oe.copy(Re.boundingSphere.center)),Oe.applyMatrix4(b.matrixWorld).applyMatrix4(we)),Array.isArray(De)){const qe=Re.groups;for(let st=0,pt=qe.length;st<pt;st++){const Ge=qe[st],mt=De[Ge.materialIndex];mt&&mt.visible&&T.push(b,Re,mt,ne,Oe.z,Ge,G)}}else De.visible&&T.push(b,Re,De,ne,Oe.z,null,G)}}}const Ce=b.children;for(let He=0,Re=Ce.length;He<Re;He++)nn(Ce[He],G,ne,Z)}function Qn(b,G,ne,Z){const{opaque:j,transmissive:Ce,transparent:He}=b;E.setupLightsView(ne),ge===!0&&ie.setGlobalState(R.clippingPlanes,ne),Z&&Se.viewport(J.copy(Z)),j.length>0&&kn(j,G,ne),Ce.length>0&&kn(Ce,G,ne),He.length>0&&kn(He,G,ne),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function On(b,G,ne,Z){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Z.id]===void 0){const Ge=Xe.has("EXT_color_buffer_half_float")||Xe.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Z.id]=new Yn(1,1,{generateMipmaps:!0,type:Ge?qn:ti,minFilter:rs,samples:Math.max(4,nt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gt.workingColorSpace})}const Ce=E.state.transmissionRenderTarget[Z.id],He=Z.viewport||J;Ce.setSize(He.z*R.transmissionResolutionScale,He.w*R.transmissionResolutionScale);const Re=R.getRenderTarget(),De=R.getActiveCubeFace(),qe=R.getActiveMipmapLevel();R.setRenderTarget(Ce),R.getClearColor(ee),ve=R.getClearAlpha(),ve<1&&R.setClearColor(16777215,.5),R.clear(),tt&&k.render(ne);const st=R.toneMapping;R.toneMapping=Pr;const pt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),E.setupLightsView(Z),ge===!0&&ie.setGlobalState(R.clippingPlanes,Z),kn(b,ne,Z),Je.updateMultisampleRenderTarget(Ce),Je.updateRenderTargetMipmap(Ce),Xe.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let mt=0,Qt=G.length;mt<Qt;mt++){const It=G[mt],{object:Pt,geometry:wn,material:Ve,group:zn}=It;if(Ve.side===Gt&&Pt.layers.test(Z.layers)){const Et=Ve.side;Ve.side=Nn,Ve.needsUpdate=!0,Qi(Pt,ne,Z,wn,Ve,zn),Ve.side=Et,Ve.needsUpdate=!0,Ge=!0}}Ge===!0&&(Je.updateMultisampleRenderTarget(Ce),Je.updateRenderTargetMipmap(Ce))}R.setRenderTarget(Re,De,qe),R.setClearColor(ee,ve),pt!==void 0&&(Z.viewport=pt),R.toneMapping=st}function kn(b,G,ne){const Z=G.isScene===!0?G.overrideMaterial:null;for(let j=0,Ce=b.length;j<Ce;j++){const He=b[j],{object:Re,geometry:De,group:qe}=He;let st=He.material;st.allowOverride===!0&&Z!==null&&(st=Z),Re.layers.test(ne.layers)&&Qi(Re,G,ne,De,st,qe)}}function Qi(b,G,ne,Z,j,Ce){D!==null&&j.isNodeMaterial&&D.setObject(b,j),b.onBeforeRender(R,G,ne,Z,j,Ce),b.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),j.onBeforeRender(R,G,ne,Z,b,Ce),j.transparent===!0&&j.side===Gt&&j.forceSinglePass===!1?(j.side=Nn,j.needsUpdate=!0,R.renderBufferDirect(ne,G,Z,j,b,Ce),j.side=$s,j.needsUpdate=!0,R.renderBufferDirect(ne,G,Z,j,b,Ce),j.side=Gt):R.renderBufferDirect(ne,G,Z,j,b,Ce),b.onAfterRender(R,G,ne,Z,j,Ce)}function Ni(b){let G=0;for(const ne of b)ne.texture!==null&&G++;return G}function wi(b,G,ne){G.isScene!==!0&&(G=Ke);const Z=Ue.get(b),j=E.state.lights,Ce=E.state.shadowsArray,He=j.state.version,Re=q.getParameters(b,j.state,Ce,G,ne,E.state.lightProbeGridArray),De=q.getProgramCacheKey(Re);let qe=Z.programs;Z.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?G.environment:null,Z.fog=G.fog;const st=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;Z.envMap=I.get(b.envMap||Z.environment,st),Z.envMapRotation=Z.environment!==null&&b.envMap===null?G.environmentRotation:b.envMapRotation,qe===void 0&&(b.addEventListener("dispose",$e),qe=new Map,Z.programs=qe,Z.programVariants=new Map);let pt=qe.get(De);if(pt!==void 0){if(Z.currentProgram===pt&&Z.lightsStateVersion===He)return _0(b,Re),pt}else Re.uniforms=q.getUniforms(b),D!==null&&b.isNodeMaterial&&D.build(b,ne,Re),b.onBeforeCompile(Re,R),pt=q.acquireProgram(Re,De),qe.set(De,pt),Z.uniforms=Re.uniforms;const Ge=Z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ge.clippingPlanes=ie.uniform),_0(b,Re),Z.needsLights=P1(b),Z.lightsStateVersion=He,Z.needsLights&&(Ge.ambientLightColor.value=j.state.ambient,Ge.lightProbe.value=j.state.probe,Ge.sunLights.value=j.state.sun,Ge.sunLightShadows.value=j.state.sunShadow,Ge.directionalLights.value=j.state.directional,Ge.directionalLightShadows.value=j.state.directionalShadow,Ge.spotLights.value=j.state.spot,Ge.spotLightShadows.value=j.state.spotShadow,Ge.rectAreaLights.value=j.state.rectArea,Ge.ltc_1.value=j.state.rectAreaLTC1,Ge.ltc_2.value=j.state.rectAreaLTC2,Ge.pointLights.value=j.state.point,Ge.pointLightShadows.value=j.state.pointShadow,Ge.hemisphereLights.value=j.state.hemi,Ge.sunShadowMatrix.value=j.state.sunShadowMatrix,Ge.sunShadowCascade.value=j.state.sunShadowCascade,Ge.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ge.spotLightMatrix.value=j.state.spotLightMatrix,Ge.spotLightMap.value=j.state.spotLightMap,Ge.pointShadowMatrix.value=j.state.pointShadowMatrix),Z.numLightProbeGrids=Ni(E.state.lightProbeGridArray),Z.currentProgram=pt,Z.uniformsList=null,pt}function b1(b,G,ne,Z,j){const Ce=Ue.get(b),He=Ce.currentProgram.id+","+Z+","+j;let Re=Ce.programVariants.get(He);return Re===void 0?(Re=wi(b,G,ne),Ce.programVariants.set(He,Re)):(Ce.currentProgram=Re,Ce.uniformsList=null,Ce.outputColorSpace=Z,Ce.toneMapping=j),Re}function v0(b){if(b.uniformsList===null){const G=b.currentProgram.getUniforms();b.uniformsList=_u.seqWithValue(G.seq,b.uniforms)}return b.uniformsList}function _0(b,G){const ne=Ue.get(b);ne.outputColorSpace=G.outputColorSpace,ne.batching=G.batching,ne.batchingColor=G.batchingColor,ne.instancing=G.instancing,ne.instancingColor=G.instancingColor,ne.instancingMorph=G.instancingMorph,ne.skinning=G.skinning,ne.morphTargets=G.morphTargets,ne.morphNormals=G.morphNormals,ne.morphColors=G.morphColors,ne.morphTargetsCount=G.morphTargetsCount,ne.numClippingPlanes=G.numClippingPlanes,ne.numIntersection=G.numClipIntersection,ne.vertexAlphas=G.vertexAlphas,ne.vertexTangents=G.vertexTangents,ne.toneMapping=G.toneMapping}function R1(b,G,ne,Z,j){G.isScene!==!0&&(G=Ke),Je.resetTextureUnits();const Ce=G.fog,He=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?G.environment:null,Re=X===null?R.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:gt.workingColorSpace,De=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,qe=I.get(Z.envMap||He,De),st=Z.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,pt=!!ne.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ge=!!ne.morphAttributes.position,mt=!!ne.morphAttributes.normal,Qt=!!ne.morphAttributes.color;let It=Pr;Z.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(It=R.toneMapping);const Pt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,wn=Pt!==void 0?Pt.length:0,Ve=Ue.get(Z),zn=E.state.lights;if(ge===!0&&(ue===!0||b!==$)){const zt=b===$&&Z.id===V;ie.setState(Z,b,zt)}let Et=!1,Ts=!1;Z.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==zn.state.version||j.isBatchedMesh&&Ve.batching===!1||!j.isBatchedMesh&&Ve.batching===!0||j.isBatchedMesh&&Ve.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Ve.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Ve.instancing===!1||!j.isInstancedMesh&&Ve.instancing===!0||j.isSkinnedMesh&&Ve.skinning===!1||!j.isSkinnedMesh&&Ve.skinning===!0||j.isInstancedMesh&&Ve.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ve.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ve.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ve.instancingMorph===!1&&j.morphTexture!==null||Ve.envMap!==qe||Z.fog===!0&&Ve.fog!==Ce||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==ie.numPlanes||Ve.numIntersection!==ie.numIntersection)||Ve.vertexAlphas!==st||Ve.vertexTangents!==pt||Ve.morphTargets!==Ge||Ve.morphNormals!==mt||Ve.morphColors!==Qt||Ve.morphTargetsCount!==wn||Ve.numLightProbeGrids!==Ni(E.state.lightProbeGridArray)?Et=!0:(Ve.outputColorSpace!==Re||Ve.toneMapping!==It)&&(Ts=!0):(Et=!0,Ve.__version=Z.version);let En=Ve.currentProgram;(Et===!0||Ts===!0)&&(En=Ts===!0?b1(Z,G,j,Re,It):wi(Z,G,j),D&&Z.isNodeMaterial&&D.onUpdateProgram(Z,En,Ve));let Kl=!1,Br=!1,As=!1;const xt=En.getUniforms(),mn=Ve.uniforms;if(Se.useProgram(En.program)&&(Kl=!0,Br=!0,As=!0),Z.id!==V&&(V=Z.id,Br=!0),Kl||$!==b){Se.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),xt.setValue(H,"projectionMatrix",b.projectionMatrix),xt.setValue(H,"viewMatrix",b.matrixWorldInverse);const hn=xt.map.cameraPosition;hn!==void 0&&hn.setValue(H,ke.setFromMatrixPosition(b.matrixWorld)),nt.logarithmicDepthBuffer&&xt.setValue(H,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&xt.setValue(H,"isOrthographic",b.isOrthographicCamera===!0),$!==b&&($=b,Br=!0,As=!0)}if(Ve.needsLights&&(zn.state.sunShadowMap.length>0&&xt.setValue(H,"sunShadowMap",zn.state.sunShadowMap,Je),zn.state.directionalShadowMap.length>0&&xt.setValue(H,"directionalShadowMap",zn.state.directionalShadowMap,Je),zn.state.spotShadowMap.length>0&&xt.setValue(H,"spotShadowMap",zn.state.spotShadowMap,Je),zn.state.pointShadowMap.length>0&&xt.setValue(H,"pointShadowMap",zn.state.pointShadowMap,Je)),j.isSkinnedMesh){xt.setOptional(H,j,"bindMatrix"),xt.setOptional(H,j,"bindMatrixInverse");const zt=j.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),xt.setValue(H,"boneTexture",zt.boneTexture,Je))}j.isBatchedMesh&&(xt.setOptional(H,j,"batchingTexture"),xt.setValue(H,"batchingTexture",j._matricesTexture,Je),xt.setOptional(H,j,"batchingIdTexture"),xt.setValue(H,"batchingIdTexture",j._indirectTexture,Je),xt.setOptional(H,j,"batchingColorTexture"),j._colorsTexture!==null&&xt.setValue(H,"batchingColorTexture",j._colorsTexture,Je));const Di=ne.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&ae.update(j,ne,En),(Br||Ve.receiveShadow!==j.receiveShadow)&&(Ve.receiveShadow=j.receiveShadow,xt.setValue(H,"receiveShadow",j.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&G.environment!==null&&(mn.envMapIntensity.value=G.environmentIntensity),mn.dfgLUT!==void 0&&(mn.dfgLUT.value=tR()),Br){if(xt.setValue(H,"toneMappingExposure",R.toneMappingExposure),Ve.needsLights&&C1(mn,As),Ce&&Z.fog===!0&&oe.refreshFogUniforms(mn,Ce),oe.refreshMaterialUniforms(mn,Z,Me,Te,E.state.transmissionRenderTarget[b.id]),Ve.needsLights&&Ve.numLightProbeGrids>0){const zt=M;let hn=0;for(const mr of E.state.lightProbeGridArray)mr.texture!==null&&(zt.textures[hn]=mr.texture,zt.min[hn]=mr.boundingBox.min,zt.max[hn]=mr.boundingBox.max,zt.resolution[hn]=mr.resolution,hn++);for(const mr in zt)zt[mr].length=hn;mn.probesSH.value=zt.textures,mn.probesMin.value=zt.min,mn.probesMax.value=zt.max,mn.probesResolution.value=zt.resolution}_u.upload(H,v0(Ve),mn,Je)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(_u.upload(H,v0(Ve),mn,Je),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&xt.setValue(H,"center",j.center),xt.setValue(H,"modelViewMatrix",j.modelViewMatrix),xt.setValue(H,"normalMatrix",j.normalMatrix),xt.setValue(H,"modelMatrix",j.matrixWorld),Z.uniformsGroups!==void 0){const zt=Z.uniformsGroups;for(let hn=0,mr=zt.length;hn<mr;hn++){const y0=zt[hn];Q.update(y0,En),Q.bind(y0,En)}}return En}function C1(b,G){b.ambientLightColor.needsUpdate=G,b.lightProbe.needsUpdate=G,b.sunLights.needsUpdate=G,b.sunLightShadows.needsUpdate=G,b.directionalLights.needsUpdate=G,b.directionalLightShadows.needsUpdate=G,b.pointLights.needsUpdate=G,b.pointLightShadows.needsUpdate=G,b.spotLights.needsUpdate=G,b.spotLightShadows.needsUpdate=G,b.rectAreaLights.needsUpdate=G,b.hemisphereLights.needsUpdate=G}function P1(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(b,G,ne){const Z=Ue.get(b);Z.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Ue.get(b.texture).__webglTexture=G,Ue.get(b.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:ne,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,G){const ne=Ue.get(b);ne.__webglFramebuffer=G,ne.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(b,G=0,ne=0){X=b,W=G,B=ne;let Z=null,j=!1,Ce=!1;if(b){const Re=Ue.get(b);if(Re.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(H.FRAMEBUFFER,Re.__webglFramebuffer),J.copy(b.viewport),pe.copy(b.scissor),Ne=b.scissorTest,Se.viewport(J),Se.scissor(pe),Se.setScissorTest(Ne),V=-1;return}else if(Re.__webglFramebuffer===void 0)Je.setupRenderTarget(b);else if(Re.__hasExternalTextures)Je.rebindTextures(b,Ue.get(b.texture).__webglTexture,Ue.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const st=b.depthTexture;if(Re.__boundDepthTexture!==st){if(st!==null&&Ue.has(st)&&(b.width!==st.image.width||b.height!==st.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(b)}}const De=b.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Ce=!0);const qe=Ue.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(qe[G])?Z=qe[G][ne]:Z=qe[G],j=!0):b.samples>0&&Je.useMultisampledRTT(b)===!1?Z=Ue.get(b).__webglMultisampledFramebuffer:Array.isArray(qe)?Z=qe[ne]:Z=qe,J.copy(b.viewport),pe.copy(b.scissor),Ne=b.scissorTest}else J.copy(Be).multiplyScalar(Me).floor(),pe.copy(Ze).multiplyScalar(Me).floor(),Ne=We;if(ne!==0&&(Z=F),Se.bindFramebuffer(H.FRAMEBUFFER,Z)&&Se.drawBuffers(b,Z),Se.viewport(J),Se.scissor(pe),Se.setScissorTest(Ne),j){const Re=Ue.get(b.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+G,Re.__webglTexture,ne)}else if(Ce){const Re=G;for(let De=0;De<b.textures.length;De++){const qe=Ue.get(b.textures[De]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+De,qe.__webglTexture,ne,Re)}}else if(b!==null&&ne!==0){const Re=Ue.get(b.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Re.__webglTexture,ne)}V=-1};function x0(b){const G=Ue.get(b);return(G.__readFormat!==b.format||G.__readType!==b.type)&&(G.__readFormat=b.format,G.__readType=b.type,G.__formatReadable=nt.textureFormatReadable(b.format),G.__typeReadable=nt.textureTypeReadable(b.type)),G}this.readRenderTargetPixels=function(b,G,ne,Z,j,Ce,He,Re=0){if(!(b&&b.isWebGLRenderTarget)){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Ue.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&He!==void 0&&(De=De[He],Array.isArray(De)&&(De=De[0])),De){Se.bindFramebuffer(H.FRAMEBUFFER,De);try{const qe=b.textures[Re],st=qe.format,pt=qe.type;b.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Re);const Ge=x0(qe);if(Ge.__formatReadable===!1){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=b.width-Z&&ne>=0&&ne<=b.height-j&&H.readPixels(G,ne,Z,j,xe.convert(st),xe.convert(pt),Ce)}finally{const qe=X!==null?Ue.get(X).__webglFramebuffer:null;Se.bindFramebuffer(H.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(b,G,ne,Z,j,Ce,He,Re=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Ue.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&He!==void 0&&(De=De[He],Array.isArray(De)&&(De=De[0])),De)if(G>=0&&G<=b.width-Z&&ne>=0&&ne<=b.height-j){Se.bindFramebuffer(H.FRAMEBUFFER,De);const qe=b.textures[Re],st=qe.format,pt=qe.type;b.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Re);const Ge=x0(qe);if(Ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const mt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,mt),H.bufferData(H.PIXEL_PACK_BUFFER,Ce.byteLength,H.STREAM_READ),H.readPixels(G,ne,Z,j,xe.convert(st),xe.convert(pt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);const Qt=X!==null?Ue.get(X).__webglFramebuffer:null;Se.bindFramebuffer(H.FRAMEBUFFER,Qt);const It=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Bw(H,It,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,mt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Ce),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(mt),H.deleteSync(It),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,G=null,ne=0){const Z=Math.pow(2,-ne),j=Math.floor(b.image.width*Z),Ce=Math.floor(b.image.height*Z),He=G!==null?G.x:0,Re=G!==null?G.y:0;Je.setTexture2D(b,0),H.copyTexSubImage2D(H.TEXTURE_2D,ne,0,0,He,Re,j,Ce),Se.unbindTexture()},this.copyTextureToTexture=function(b,G,ne=null,Z=null,j=0,Ce=0){let He,Re,De,qe,st,pt,Ge,mt,Qt;const It=b.isCompressedTexture?b.mipmaps[Ce]:b.image;if(ne!==null)He=ne.max.x-ne.min.x,Re=ne.max.y-ne.min.y,De=ne.isBox3?ne.max.z-ne.min.z:1,qe=ne.min.x,st=ne.min.y,pt=ne.isBox3?ne.min.z:0;else{const xt=Math.pow(2,-j);He=Math.floor(It.width*xt),Re=Math.floor(It.height*xt),b.isDataArrayTexture?De=It.depth:b.isData3DTexture?De=Math.floor(It.depth*xt):De=1,qe=0,st=0,pt=0}Z!==null?(Ge=Z.x,mt=Z.y,Qt=Z.z):(Ge=0,mt=0,Qt=0);const Pt=xe.convert(G.format),wn=xe.convert(G.type);let Ve;G.isData3DTexture?(Je.setTexture3D(G,0),Ve=H.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Je.setTexture2DArray(G,0),Ve=H.TEXTURE_2D_ARRAY):(Je.setTexture2D(G,0),Ve=H.TEXTURE_2D),Se.activeTexture(H.TEXTURE0),Se.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,G.flipY),Se.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),Se.pixelStorei(H.UNPACK_ALIGNMENT,G.unpackAlignment);const zn=Se.getParameter(H.UNPACK_ROW_LENGTH),Et=Se.getParameter(H.UNPACK_IMAGE_HEIGHT),Ts=Se.getParameter(H.UNPACK_SKIP_PIXELS),En=Se.getParameter(H.UNPACK_SKIP_ROWS),Kl=Se.getParameter(H.UNPACK_SKIP_IMAGES);Se.pixelStorei(H.UNPACK_ROW_LENGTH,It.width),Se.pixelStorei(H.UNPACK_IMAGE_HEIGHT,It.height),Se.pixelStorei(H.UNPACK_SKIP_PIXELS,qe),Se.pixelStorei(H.UNPACK_SKIP_ROWS,st),Se.pixelStorei(H.UNPACK_SKIP_IMAGES,pt);const Br=b.isDataArrayTexture||b.isData3DTexture,As=G.isDataArrayTexture||G.isData3DTexture;if(b.isDepthTexture){const xt=Ue.get(b),mn=Ue.get(G),Di=Ue.get(xt.__renderTarget),zt=Ue.get(mn.__renderTarget);Se.bindFramebuffer(H.READ_FRAMEBUFFER,Di.__webglFramebuffer),Se.bindFramebuffer(H.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let hn=0;hn<De;hn++)Br&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ue.get(b).__webglTexture,j,pt+hn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ue.get(G).__webglTexture,Ce,Qt+hn)),H.blitFramebuffer(qe,st,qe+He,st+Re,Ge,mt,Ge+He,mt+Re,H.DEPTH_BUFFER_BIT,H.NEAREST);Se.bindFramebuffer(H.READ_FRAMEBUFFER,null),Se.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(j!==0||b.isRenderTargetTexture||Ue.has(b)){const xt=Ue.get(b),mn=Ue.get(G);Se.bindFramebuffer(H.READ_FRAMEBUFFER,P),Se.bindFramebuffer(H.DRAW_FRAMEBUFFER,U);for(let Di=0;Di<De;Di++)Br?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,xt.__webglTexture,j,pt+Di):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,xt.__webglTexture,j),As?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,mn.__webglTexture,Ce,Qt+Di):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,mn.__webglTexture,Ce),j!==0?H.blitFramebuffer(qe,st,qe+He,st+Re,Ge,mt,Ge+He,mt+Re,H.COLOR_BUFFER_BIT,H.NEAREST):As?H.copyTexSubImage3D(Ve,Ce,Ge,mt,Qt+Di,qe,st,He,Re):H.copyTexSubImage2D(Ve,Ce,Ge,mt,qe,st,He,Re);Se.bindFramebuffer(H.READ_FRAMEBUFFER,null),Se.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else As?b.isDataTexture||b.isData3DTexture?H.texSubImage3D(Ve,Ce,Ge,mt,Qt,He,Re,De,Pt,wn,It.data):G.isCompressedArrayTexture?H.compressedTexSubImage3D(Ve,Ce,Ge,mt,Qt,He,Re,De,Pt,It.data):H.texSubImage3D(Ve,Ce,Ge,mt,Qt,He,Re,De,Pt,wn,It):b.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Ce,Ge,mt,He,Re,Pt,wn,It.data):b.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Ce,Ge,mt,It.width,It.height,Pt,It.data):H.texSubImage2D(H.TEXTURE_2D,Ce,Ge,mt,He,Re,Pt,wn,It);Se.pixelStorei(H.UNPACK_ROW_LENGTH,zn),Se.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Et),Se.pixelStorei(H.UNPACK_SKIP_PIXELS,Ts),Se.pixelStorei(H.UNPACK_SKIP_ROWS,En),Se.pixelStorei(H.UNPACK_SKIP_IMAGES,Kl),Ce===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&H.generateMipmap(Ve),Se.unbindTexture()},this.initRenderTarget=function(b){Ue.get(b).__webglFramebuffer===void 0&&Je.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Je.setTextureCube(b,0):b.isData3DTexture?Je.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Je.setTexture2DArray(b,0):Je.setTexture2D(b,0),Se.unbindTexture()},this.resetState=function(){W=0,B=0,X=null,Se.reset(),z.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}}const xu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class _a{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const iR=new s0(-1,1,1,-1,0,1);class rR extends Ct{constructor(){super(),this.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Qe([0,2,0,0,2,0],2))}}const sR=new rR;class a0{constructor(e){this._mesh=new Pe(sR,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,iR)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class M1 extends _a{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof In?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=kl.clone(e.uniforms),this.material=new In({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new a0(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Hv extends _a{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class oR extends _a{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class aR{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new de);this._width=i.width,this._height=i.height,t=new Yn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:qn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new M1(xu),this.copyPass.material.blending=Hs,this.timer=new aT}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Hv!==void 0&&(o instanceof Hv?i=!0:o instanceof oR&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new de);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class lR extends _a{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ae}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const cR={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ae(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ua extends _a{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new de(e.x,e.y):new de(256,256),this.clearColor=new Ae(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Yn(s,o,{type:qn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const h=new Yn(s,o,{type:qn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const f=new Yn(s,o,{type:qn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}const a=cR;this.highPassUniforms=kl.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new In({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new de(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=kl.clone(xu.uniforms),this.blendMaterial=new In({uniforms:this.copyUniforms,vertexShader:xu.vertexShader,fragmentShader:xu.fragmentShader,premultipliedAlpha:!0,blending:qu,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ae,this._oldClearAlpha=1,this._basic=new Il,this._fsQuad=new a0(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new de(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=ua.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ua.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,c=a+l;r.push((o*a+(o+1)*l)/c),s.push(c)}return new In({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new de(.5,.5)},direction:{value:new de(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new In({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}ua.BlurDirectionX=new de(1,0);ua.BlurDirectionY=new de(0,1);const Gc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class uR extends _a{constructor(){super(),this.isOutputPass=!0,this.uniforms=kl.clone(Gc.uniforms),this.material=new a1({name:Gc.name,uniforms:this.uniforms,vertexShader:Gc.vertexShader,fragmentShader:Gc.fragmentShader}),this._fsQuad=new a0(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},gt.getTransfer(this._outputColorSpace)===Tt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Im?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Nm?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Dm?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Eh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Fm?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Om?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Um&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Rr=360,Gv=6,hR=21,ii=20.4,l0=.7,Oo={u:0,v:3},ha=[[66,100],[160,200],[268,298]],fR=14,dR=[[116,128],[206,224],[234,254]],Vc={stone:.8,dry:.6,moss:2.6,rain:.4},xo={perArea:.016,drip:.5,rain:.09,start:.7},ar=[{u:4.6,v:2.6,from:4.5,kind:"crack"},{u:-6.4,v:5,from:7.2,kind:"spout"},{u:10.4,v:5.9,from:7.9,kind:"root"},{u:-12.8,v:2.7,from:4.4,kind:"crack"},{u:16.6,v:3.3,from:5.6,kind:"spout"},{u:-17.2,v:6.4,from:8.3,kind:"root"},{u:1.6,v:6.9,from:8.5,kind:"crack"}],pR=[{u:-3.2,v:7.7,kind:"penny",line:"An old penny, green at the edges."},{u:7.9,v:3.9,kind:"marble",line:"A glass marble, still full of light."},{u:-10.2,v:7.4,kind:"key",line:"A small key. Its door is long gone."},{u:-18.2,v:11.1,kind:"acorn",line:"An acorn, put by and forgotten."},{u:13.4,v:1.5,kind:"thimble",line:"A thimble with a little rain in it."},{u:6.3,v:11,kind:"button",line:"A coat button, four holes, sky blue."}],mR=[[-9.4,3.7],[12.9,7.6],[-1.2,5.4],[18.6,7.2]],Ua=[[3.4,4.9],[-3.4,4.2],[-8,6.4],[-1,8.2],[7,6.6],[13.6,4.4],[6,1.8]],Hi={stone:.32,moss:.62,nap:28,reach:2.5,hold:1.3,first:34,again:34},ls={drips:5,flowers:150,plants:3,snail:3},yu={beads:90,reach:.85,water:.05},ts={wind:[7,114,210,240],reach:1.15,lying:4,carried:5,butterfly:30},ei={most:16,gap:1.9,low:3.8,high:8.7,grow:26,drink:1.7,snail:9,sow:3.2,sown:30,ripen:.5},Ds={ripen:38,start:.5,onTop:1.8,count:6,patch:1.35},gR=[[36,58],[126,150],[214,236],[306,336]],ir={most:560,reach:1.75,every:.17,gap:.3},Yr={area:2,flower:5,drip:100,shelter:150,find:60,plant:80,spore:5,aim:100};function vR(n){const e=Math.floor((Gv+(hR-Gv)*n)*60/10+1e-6)*10;return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`}class _R{constructor(e){this.hud=e,this.list=[{id:"drips",label:"Drips",goal:ls.drips,met:"Aim met: five drips run into you.",now:0,done:!1},{id:"flowers",label:"Flowers",goal:ls.flowers,met:"Aim met: the wall is in flower.",now:0,done:!1},{id:"plants",label:"Plants",goal:ls.plants,met:"Aim met: fern, harebells and stonecrop all grow here.",now:0,done:!1},{id:"snail",label:"Snail",goal:ls.snail,met:"Aim met: the snail has had three good sleeps.",now:0,done:!1}]}reset(){for(const e of this.list)e.now=0,e.done=!1}get met(){return this.list.filter(e=>e.done).length}open(e){return this.list.some(t=>t.id===e&&!t.done)}update(e,t){const i=this.list.find(r=>r.id===e);return!i||(i.now=t,i.done||t<i.goal)?"":(i.done=!0,i.met)}show(e,t){this.hud.counter("time","Time",vR(e));for(const i of this.list)this.hud.counter(i.id,i.label,`${i.now}/${i.goal}`);this.hud.counter("seeds","Seeds",String(t))}}function Mi(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const Ye=(n,e,t)=>Math.max(e,Math.min(t,n)),ot=(n,e,t)=>n+(e-n)*t,lt=(n,e,t)=>{const i=Ye((t-n)/(e-n),0,1);return i*i*(3-2*i)},an=(n,e,t,i)=>n+(e-n)*(1-Math.exp(-t*i));class xn{constructor(e,t,i,r){this.size=e,this.data=new Float32Array(e*e);const s=Mi(r);let o=.5,a=0;for(let l=0;l<i;l+=1){const c=new Float32Array(t*t);for(let h=0;h<c.length;h+=1)c[h]=s();const u=e/t;for(let h=0;h<e;h+=1){const f=Math.floor(h/u)%t,p=(f+1)%t,m=h/u-Math.floor(h/u),x=m*m*(3-2*m);for(let g=0;g<e;g+=1){const d=Math.floor(g/u)%t,v=(d+1)%t,y=g/u-Math.floor(g/u),M=y*y*(3-2*y),T=c[f*t+d],E=c[f*t+v],_=c[p*t+d],S=c[p*t+v];this.data[h*e+g]+=o*(T+(E-T)*M+(_-T)*x+(T-E-_+S)*M*x)}}a+=o,o*=.5,t*=2}for(let l=0;l<this.data.length;l+=1)this.data[l]/=a}at(e,t){const i=this.size-1,r=e*this.size,s=t*this.size,o=Math.floor(r),a=Math.floor(s),l=r-o,c=s-a,u=this.data[(a&i)*this.size+(o&i)],h=this.data[(a&i)*this.size+(o+1&i)],f=this.data[(a+1&i)*this.size+(o&i)],p=this.data[(a+1&i)*this.size+(o+1&i)];return u+(h-u)*l+(f-u)*c+(u-h-f+p)*l*c}}const xR=146.83,ht=n=>xR*Math.pow(2,n/12),Vv=[12,7,16,4,19,9,24],Wc=[[-12,-5,4,9],[-17,-5,2,7],[-15,-3,4,12],[-19,-7,0,9]];function yR(n){const{ctx:e,out:t}=n.audio,i=e.createGain();i.connect(t);const r=e.createBuffer(2,Math.floor(e.sampleRate*2.8),e.sampleRate);for(let D=0;D<2;D+=1){const F=r.getChannelData(D);let P=0;for(let U=0;U<F.length;U+=1)P+=(Math.random()*2-1-P)*ot(.7,.12,U/F.length),F[U]=P*Math.pow(1-U/F.length,2.8)}const s=e.createConvolver();s.buffer=r;const o=e.createGain();o.gain.value=.5,s.connect(o).connect(t);const a=e.createBuffer(1,e.sampleRate*3,e.sampleRate),l=a.getChannelData(0);for(let D=0;D<l.length;D+=1)l[D]=Math.random()*2-1;const c=(D,F,P)=>{const U=e.createBufferSource();U.buffer=a,U.loop=!0;const W=e.createBiquadFilter();W.type=D,W.frequency.value=F,W.Q.value=P;const B=e.createGain();return B.gain.value=0,U.connect(W).connect(B).connect(i),U.start(0,Math.random()*2),{gain:B,filter:W}},u=c("lowpass",420,.3),h=c("bandpass",2600,.5),f=c("highpass",3200,.3),p=c("bandpass",720,.4),m=c("bandpass",1500,1.4),x=e.createBiquadFilter();x.type="lowpass",x.frequency.value=500;const g=e.createGain();g.gain.value=0,x.connect(g),g.connect(i),g.connect(s);const d=[];Wc[0].forEach((D,F)=>{for(const P of[-4,5]){const U=e.createOscillator();U.type=F===0?"triangle":"sine",U.frequency.value=ht(D),U.detune.value=P,U.connect(x),U.start(),d.push(U)}});const v=e.createOscillator();v.type="triangle";const y=e.createGain();y.gain.value=0,v.connect(y),y.connect(i),y.connect(s),v.start();const M=(D,F,P,U,W,B,X,V=.006,$=0)=>{const J=e.createOscillator(),pe=e.createGain(),Ne=e.createStereoPanner();Ne.pan.value=Ye($,-1,1),J.type=D,J.frequency.setValueAtTime(F,U),P!==F&&J.frequency.exponentialRampToValueAtTime(P,U+W*.6),pe.gain.setValueAtTime(1e-4,U),pe.gain.exponentialRampToValueAtTime(Math.max(2e-4,B),U+V),pe.gain.exponentialRampToValueAtTime(1e-4,U+W),J.connect(pe).connect(Ne),Ne.connect(i);const ee=e.createGain();ee.gain.value=X,Ne.connect(ee).connect(s),J.start(U),J.stop(U+W+.05)};let T=0,E=0,_=0,S=2,L=0,R=0;const N=(D,F)=>{const P=2100+Math.random()*2100,U=2+Math.floor(Math.random()*6),W=Math.random()*1.6-.8,B=Math.random()<.5?.78:1.24,X=.09+Math.random()*.13;for(let V=0;V<U;V+=1){const $=P*(1+V%2*.16+(Math.random()-.5)*.06);M("sine",$,$*B,D+V*X,X*.85,.018*F,1.1,.012,W)}};return{update(D,F){T+=D;const P=e.currentTime,U=.5+.3*Math.sin(T*.23)+.2*Math.sin(T*.61);for(u.gain.gain.setTargetAtTime(.05+U*.05+F.gust*.09,P,.7),h.gain.gain.setTargetAtTime(.004+U*U*.014+F.gust*.03,P,.7),f.gain.gain.setTargetAtTime(F.rain*.05,P,.4),p.gain.gain.setTargetAtTime(F.rain*.1,P,.4),m.gain.gain.setTargetAtTime(F.spreading*(.012+.01*Math.sin(T*9)),P,.1),m.filter.frequency.setTargetAtTime(1200+Math.sin(T*5)*500,P,.1),g.gain.setTargetAtTime(.028+F.fullness*.03,P,2),x.frequency.setTargetAtTime(340+F.fullness*800-F.night*200,P,2),P>=E&&(E=P+11,_=(_+1)%Wc.length,d.forEach((W,B)=>W.frequency.setTargetAtTime(ht(Wc[_][Math.floor(B/2)]),P,1.8))),R<P-1&&(R=P);R<P+.2;){if(Math.random()<.08+F.fullness*.3){const W=Wc[_][1+Math.floor(Math.random()*3)]+12;M("sine",ht(W),ht(W),R,2.6,.022,.9,.02,Math.random()-.5)}R+=.72}if(S-=D,S<=0){const W=F.day<.12?1:F.day<.3?.6:F.day>.8?.7:.35,B=(1-F.rain)*(1-F.night);B>.4&&N(P+.02,B*(.6+Math.random()*.6)),S=(.8+Math.random()*3.4)/W}for(L<P-1&&(L=P);L<P+.2;){const W=F.night*(1-F.rain);if(W>.05)for(let B=0;B<3;B+=1)M("sine",4150,4150,L+B*.045,.035,.012*W,.15,.008,Math.sin(L)*.7);L+=.62}},drip(D,F,P,U){if(F<.02)return;const W=e.currentTime+.003,B=ht(Vv[D%Vv.length]+12),X=F*F;M("sine",B*.8,B*1.18,W,.12,.07*X,.5,.003,P),U&&M("triangle",B,B,W+.02,1.5,.045*X,1,.004,P)},robin(D,F){if(D<.02)return;let P=e.currentTime+.02;const U=7+Math.floor(Math.random()*7);for(let W=0;W<U;W+=1){const B=W>U*.55,X=(B?2500:3600)+Math.random()*1500,V=B?.13+Math.random()*.14:.045+Math.random()*.05;M("sine",X,X*(B?.72:.9+Math.random()*.4),P,V,.03*D,.9,.01,F),P+=V*.95}},hum(D){const F=e.currentTime;y.gain.setTargetAtTime(D>0?.035:0,F,.08),v.frequency.setTargetAtTime(ht(4)*(1+D*.5),F,.08)},play(D){const F=e.currentTime+.005;if(D==="wake")[0,7,12,16,19].forEach((P,U)=>M("triangle",ht(P+12),ht(P+12),F+U*.13,2.4,.05,1,.01));else if(D==="bloom"){const P=[16,19,21,24,28][Math.floor(Math.random()*5)];M("sine",ht(P+12),ht(P+12),F,.9,.026,1,.006,Math.random()-.5)}else if(D==="bud")M("sine",ht(9),ht(12),F,.16,.03,.4,.01,Math.random()-.5);else if(D==="shelter")[-12,0,4,7,12].forEach((P,U)=>M("sine",ht(P),ht(P),F+U*.05,3.4,.07,1,.25));else if(D==="find")[12,16,21,24].forEach((P,U)=>M("triangle",ht(P+12),ht(P+12),F+U*.09,1.7,.038,1));else if(D==="rain")[21,19,16,12].forEach((P,U)=>M("sine",ht(P),ht(P),F+U*.28,2.6,.045,1,.03));else if(D==="dew"){const P=[24,28,31,33,36][Math.floor(Math.random()*5)];M("sine",ht(P)*.94,ht(P),F,.5,.032,.9,.004,Math.random()*.6-.3)}else if(D==="gather")[16,21,28].forEach((P,U)=>M("sine",ht(P+12),ht(P+12),F+U*.07,1.1,.034,1,.01));else if(D==="plant")M("sine",ht(-5),ht(-12),F,.35,.12,.4,.008),[0,4,9,16].forEach((P,U)=>M("triangle",ht(P+12),ht(P+12),F+.12+U*.1,1.5,.034,1,.012));else if(D==="grown")[9,16,21,28].forEach((P,U)=>M("sine",ht(P+12),ht(P+12),F+U*.16,2,.032,1,.02));else if(D==="puff"){const P=e.createBufferSource();P.buffer=a;const U=e.createBiquadFilter();U.type="bandpass",U.Q.value=.8,U.frequency.setValueAtTime(500,F),U.frequency.exponentialRampToValueAtTime(2600,F+.5);const W=e.createGain();W.gain.setValueAtTime(1e-4,F),W.gain.exponentialRampToValueAtTime(.13,F+.05),W.gain.exponentialRampToValueAtTime(1e-4,F+.8),P.connect(U).connect(W),W.connect(i),W.connect(s),P.start(F,Math.random()*2,.9),[12,19,24].forEach((B,X)=>M("sine",ht(B),ht(B+2),F+X*.06,1.2,.035,1,.03))}else if(D==="land"){const P=[12,16,19,21,24][Math.floor(Math.random()*5)];M("triangle",ht(P+12),ht(P+12),F,.9,.022,1,.006,Math.random()-.5)}else D==="aim"?[[0,12,16],[4,16,21],[7,19,24],[12,24,28]].forEach((P,U)=>P.forEach(W=>M("triangle",ht(W),ht(W),F+U*.19,2.8,.026,1,.015))):D==="no"?M("sine",ht(4),ht(0),F,.2,.035,.3,.01):[12,9,4,0,-12].forEach((P,U)=>M("triangle",ht(P),ht(P),F+U*.5,4.5,.06,1,.05))}}}const Wi=30,Ht=22,sr=9,Ti=.9,rh=Ti*Math.PI/2,Us=1.9,Ff=.05,Er=sr+rh,Qs=Er+1.35,ys=Er+Us+rh+2.2,MR=sr+Ti,Kt={y:0,back:0,ny:0,nb:-1};function S1(n){const e=Ff*sr;if(n<sr)Kt.y=n,Kt.back=Ff*n,Kt.ny=Ff,Kt.nb=-1;else if(n<Er){const t=(n-sr)/Ti;Kt.y=sr+Math.sin(t)*Ti,Kt.back=e+Ti-Math.cos(t)*Ti,Kt.ny=Math.sin(t),Kt.nb=-Math.cos(t)}else if(n<Er+Us)Kt.y=MR,Kt.back=e+Ti+n-Er,Kt.ny=1,Kt.nb=0;else if(n<Er+Us+rh){const t=(n-Er-Us)/Ti;Kt.y=sr+Math.cos(t)*Ti,Kt.back=e+Ti+Us+Math.sin(t)*Ti,Kt.ny=Math.cos(t),Kt.nb=Math.sin(t)}else Kt.y=sr-(n-Er-Us-rh),Kt.back=e+Ti*2+Us,Kt.ny=0,Kt.nb=1;return Kt}function bt(n,e,t,i){const r=S1(e),s=n/Wi,o=Wi+r.back+r.nb*t;return i.set(Math.sin(s)*o,r.y+r.ny*t,Wi-Math.cos(s)*o)}function sh(n,e,t){const i=S1(e),r=n/Wi;return t.set(Math.sin(r)*i.nb,i.ny,-Math.cos(r)*i.nb).normalize()}function Mn(n,e){const t=n/Wi;return e.set(Math.cos(t),0,Math.sin(t))}function Gs(n,e){const t=n/Wi;return e.set(-Math.sin(t),0,Math.cos(t))}const Ya=[],Wv=new xn(128,4,4,71),Xv=new xn(256,8,5,12),Xc=1/11;function SR(){const n=Mi(2207);let e=-.4;for(;e<sr-.2;){let t=e+.8+n()*.75;const i=t>sr-1;i&&(t=ys+1);const r=[];let s=-Ht-1-n();for(;s<Ht+1;){const o=i?1.7+n()*1.5:(.9+n()*1.9)*(n()<.15?1.5:1),a=!i&&mR.some(([l,c])=>l>=s&&l<s+o&&c>=e&&c<t);r.push({from:s,to:s+o,push:i?.2+n()*.12:n()*.26+(n()<.1?.16:0),tone:.72+n()*.5,warm:n(),hollow:a}),s+=o}Ya.push({low:e,high:t,stones:r}),e=t}}SR();function Yl(n,e,t){const i=Wv.at(n*Xc,e*Xc)-.5,r=Wv.at(n*Xc+.37,e*Xc+.61)-.5,s=n+i*.9,o=e+r*.7;let a=Ya[0];for(let M=0;M<Ya.length;M+=1)o>=Ya[M].low&&(a=Ya[M]);let l=a.stones[0],c=Ye(Math.floor((s+Ht+1.5)/(2*Ht+3)*a.stones.length),0,a.stones.length-1);for(;c>0&&s<a.stones[c].from;)c-=1;for(;c<a.stones.length-1&&s>=a.stones[c].to;)c+=1;l=a.stones[c];const u=Math.min(s-l.from,l.to-s),h=Math.min(o-a.low,a.high-o),f=.34,p=Math.max(0,f-u),m=Math.max(0,f-h),x=f-Math.hypot(p,m),g=lt(.02,.24,x),d=Xv.at(n*.13,e*.13)-.5,v=Xv.at(n*.5,e*.5)-.5;let y=ot(-.2,l.push+lt(.1,.34,x)*.07,g)+d*.24+v*.07;l.hollow&&(y=ot(y,-.95+d*.3,lt(.06,.2,x)));for(const M of ar){const T=(n-M.u)/1.05,E=M.v-e;if(Math.abs(T)>1||E<-.2||E>1.5)continue;const _=1-T*T*T*T,S=lt(1.5,.15,E)*lt(-.1,.02,E);y=Math.max(y,ot(y,.78+v*.1,_*S))}for(const M of ar){if(M.kind!=="crack")continue;const T=(n-M.u)/.8,E=e-M.from-.12;if(Math.abs(T)>1||E<-.2||E>1.1)continue;const _=1-T*T*T*T;y=Math.max(y,ot(y,.66+d*.2,_*lt(1.1,.2,E)*lt(-.1,.03,E)))}t.height=y,t.body=g,t.tone=l.tone,t.warm=l.warm,t.hollow=l.hollow}const di=480,pi=176,Yo=new Float32Array((di+1)*(pi+1)),ll=new Float32Array(Yo.length);function wR(){const n={height:0,body:0,tone:0,warm:0,hollow:!1},e=di+1;for(let i=0;i<=pi;i+=1)for(let r=0;r<e;r+=1)Yl(r/di*2*Ht-Ht,i/pi*ys,n),Yo[i*e+r]=n.height;ll.set(Yo);const t=new Float32Array(Yo.length);for(let i=0;i<3;i+=1){t.set(ll);for(let r=0;r<=pi;r+=1)for(let s=0;s<e;s+=1){const o=t[r*e+Math.max(0,s-2)],a=t[r*e+Math.min(di,s+2)],l=t[Math.max(0,r-2)*e+s],c=t[Math.min(pi,r+2)*e+s];ll[r*e+s]=(t[r*e+s]*2+o+a+l+c)/6}}}wR();function cl(n,e,t){const i=di+1,r=Ye((e+Ht)/(2*Ht)*di,0,di-.001),s=Ye(t/ys*pi,0,pi-.001),o=Math.floor(r),a=Math.floor(s),l=n[a*i+o],c=n[a*i+o+1],u=n[(a+1)*i+o],h=n[(a+1)*i+o+1];return ot(ot(l,c,r-o),ot(u,h,r-o),s-a)}const Fr=(n,e)=>cl(Yo,n,e),js=(n,e)=>cl(ll,n,e),Of=new A,qv=new A,Yv=new A;function Or(n,e,t,i){const r=t>.15?ll:Yo;return bt(n,e,cl(r,n,e),Of),bt(n+t,e,cl(r,n+t,e),qv).sub(Of),bt(n,e+t,cl(r,n,e+t),Yv).sub(Of),i.crossVectors(qv,Yv).normalize()}function Ch(n){return n.getContext("2d")}function c0(n,e,t){const i=new xE(n);return e&&(i.wrapS=Cl,i.wrapT=Cl),t&&(i.colorSpace=hi),i.anisotropy=8,i}function eo(n,e,t,i,r,s){const o=n.canvas2d(e,t),a=Ch(o),l=a.createImageData(e,t),c=[0,0,0];for(let u=0;u<t;u+=1)for(let h=0;h<e;h+=1){s((h+.5)/e,1-(u+.5)/t,c);const f=(u*e+h)*4;l.data[f]=c[0]*255,l.data[f+1]=c[1]*255,l.data[f+2]=c[2]*255,l.data[f+3]=255}return a.putImageData(l,0,0),c0(o,i,r)}function ER(n){const e=n.quality==="low"?1536:2304,t=Math.round(e*ys/(2*Ht)),i=new xn(256,5,5,31),r=new xn(256,48,3,32),s=new xn(256,12,4,33),o={height:0,body:0,tone:0,warm:0,hollow:!1},a=new Float32Array(e*t);let l=0;const c=eo(n,e,t,!1,!0,(h,f,p)=>{const m=(h-.5)*2*Ht,x=f*ys;Yl(m,x,o);const g=i.at(m*.11,x*.11),d=r.at(m*.21,x*.21),v=s.at(m*.075+.2,x*.075),y=o.tone*(.62+g*.5+(d-.5)*.55)*ot(.3,1,o.body)*(o.hollow?.55:1);let M=ot(.6,.7,o.warm)*y,T=ot(.585,.615,o.warm)*y,E=ot(.56,.5,o.warm)*y;const _=lt(.6,.66,v+(d-.5)*.12)*o.body*.7;M=ot(M,.66*(.7+d*.6),_),T=ot(T,.7*(.7+d*.6),_),E=ot(E,.57*(.7+d*.6),_);const S=lt(.335,.29,v+(d-.5)*.1)*o.body*.5;M=ot(M,.74,S),T=ot(T,.52,S),E=ot(E,.2,S),p[0]=Ye(M,0,1),p[1]=Ye(T,0,1),p[2]=Ye(E,0,1),a[l]=Ye(.2+o.body*.42+(d-.5)*.5+(g-.5)*.3+_*.12,0,1),l+=1});l=0;const u=eo(n,e,t,!1,!1,(h,f,p)=>{p[0]=a[l],p[1]=p[0],p[2]=p[0],l+=1});return{map:c,bump:u}}function Un(n,e,t=16){const i=new xn(256,t,4,e);return eo(n,256,256,!0,!1,(r,s,o)=>{const a=Ye((i.at(r,s)-.5)*1.7+.5,0,1);o[0]=a,o[1]=a,o[2]=a})}function TR(n,e){const t=new xn(256,4,6,e),i=new xn(256,40,2,e+1);return eo(n,256,256,!0,!0,(r,s,o)=>{const a=.42+t.at(r,s)*.42+(i.at(r,s)-.5)*.28;o[0]=Ye(a,0,1),o[1]=Ye(a*.96,0,1),o[2]=Ye(a*.87,0,1)})}function Dp(n,e){const t=new xn(256,4,4,e),i=new xn(256,16,3,e+1);return eo(n,256,256,!0,!0,(r,s,o)=>{const a=r+(t.at(r,s)-.5)*.12,l=.2+lt(.32,.66,i.at(a,s*.25))*.55+(t.at(r*4,s*4)-.5)*.2;o[0]=Ye(l*.92,0,1),o[1]=Ye(l*.8,0,1),o[2]=Ye(l*.64,0,1)})}function AR(n,e){const i=n.canvas2d(256,256),r=Ch(i),s=Mi(e);r.fillStyle="rgb(46, 62, 28)",r.fillRect(0,0,256,256);for(let o=0;o<1500;o+=1){const a=s()*256,l=s()*256,c=.35+s()*.75*(.4+.6*o/1500),u=6+s()*9,h=s()*Math.PI*2;r.fillStyle=`rgb(${Math.floor(150*c)}, ${Math.floor(180*c)}, ${Math.floor(82*c)})`;for(const f of[-256,0,256])for(const p of[-256,0,256])a+f<-20||a+f>276||l+p<-20||l+p>276||(r.beginPath(),r.ellipse(a+f,l+p,u,u*.42,h,0,Math.PI*2),r.fill())}return c0(i,!0,!0)}function bR(n){const e=new xn(512,6,6,81),t=new xn(512,96,2,82);return eo(n,512,512,!0,!0,(i,r,s)=>{const o=e.at(i,r),a=t.at(i,r),l=lt(.68,.84,o+(a-.5)*.15),c=.55+a*.8;s[0]=Ye(ot(.27,.4,l)*c,0,1),s[1]=Ye(ot(.46,.36,l)*c,0,1),s[2]=Ye(ot(.15,.22,l)*c,0,1)})}function RR(n){const e=new xn(256,8,4,55);return eo(n,512,128,!0,!0,(t,i,r)=>{const s=lt(.09,.05,Math.abs(i-.3))+lt(.06,.03,Math.abs(i-.52))*.8,o=.88+Math.sin(t*Math.PI*2*64)*.06+(e.at(t,i)-.5)*.35;r[0]=Ye(ot(.86,.38,s)*o,0,1),r[1]=Ye(ot(.62,.2,s)*o,0,1),r[2]=Ye(ot(.34,.11,s)*o,0,1)})}function CR(n){const e=n.canvas2d(128,128),t=Ch(e);return t.clearRect(0,0,128,128),t.fillStyle="#f2ead2",t.beginPath(),t.ellipse(62,44,58,38,-.45,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(44,92,38,30,.5,0,Math.PI*2),t.fill(),t.globalCompositeOperation="source-atop",t.fillStyle="#d98a3c",t.beginPath(),t.ellipse(112,14,40,30,.5,0,Math.PI*2),t.fill(),t.fillStyle="#4a3a30",t.beginPath(),t.arc(66,40,6,0,Math.PI*2),t.fill(),c0(e,!1,!0)}class PR{constructor(e,t,i){this.particles=i,this.beads=[],this.m=new vt,this.q=new $n,this.s=new A;const r=Mi(808),s=new Js({color:11125958,roughness:.16,clearcoat:1,clearcoatRoughness:.12,envMapIntensity:2.6,emissive:8956080,emissiveIntensity:.18,bumpMap:Un(e,33),bumpScale:.02});this.mesh=new os(new Jt(1,12,8).scale(1,1,.8),s,yu.beads),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1;for(let o=0;o<yu.beads;o+=1){const a=o<10,l=a?Oo.u+1.9+r()*3.2:(r()*2-1)*(ii-1),c=a?Oo.v-1.4+r()*3:1+r()*8,u=.04+r()*.045;this.beads.push({u:l,v:c,at:bt(l,c,Fr(l,c)+u*.5,new A),size:u,full:0,want:0})}t.add(this.mesh)}settle(){for(const e of this.beads)e.want=1}drink(e,t){let i=0;for(const r of this.beads)r.want===0||r.full<.5||Math.hypot(r.u-e,r.v-t)>yu.reach||(r.want=0,r.full=0,i+=1,this.particles.burst(r.at.x,r.at.y,r.at.z,7,.9,.6,.06,.7,.95,1.1,-1));return i}update(e,t){this.beads.forEach((i,r)=>{i.want>0&&Math.random()<e*t&&(i.want=0),i.full=an(i.full,i.want,1.6,e);const s=Math.max(1e-4,i.full*i.size);this.mesh.setMatrixAt(r,this.m.compose(i.at,this.q,this.s.set(s,s,s))),i.full>.8&&Math.random()<e*.12&&this.particles.emit({x:i.at.x,y:i.at.y+.03,z:i.at.z+.08,vx:0,vy:0,vz:0,life:.5,size:.13,r:1,g:1.15,b:1.25})}),this.mesh.instanceMatrix.needsUpdate=!0}}function LR(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new Ct;l.morphTargetsRelative=a;let c=0;for(let u=0;u<n.length;++u){const h=n[u];let f=0,p=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in h.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(h.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in h.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(h.morphAttributes[m]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(t){let u=0;const h=[];for(let f=0;f<n.length;++f){const p=n[f].index;for(let m=0;m<p.count;++m)h.push(p.getX(m)+u);u+=n[f].attributes.position.count}l.setIndex(h)}for(const u in s){const h=$v(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){const p=[];for(let x=0;x<o[u].length;++x)p.push(o[u][x][f]);const m=$v(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function $v(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const o=new e(s),a=new tn(o,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const h=l/t;for(let f=0,p=u.count;f<p;f++)for(let m=0;m<t;m++){const x=u.getComponent(f,m);a.setComponent(f+h,m,x)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}class ai{constructor(){this.pos=[],this.nor=[],this.col=[],this.uv=[],this.index=[]}vertex(e,t,i,r,s,o=0,a=0){return this.pos.push(e.x,e.y,e.z),this.nor.push(t.x,t.y,t.z),this.col.push(i,r,s),this.uv.push(o,a),this.pos.length/3-1}triangle(e,t,i){this.index.push(e,t,i)}build(){const e=new Ct;return e.setAttribute("position",new Qe(this.pos,3)),e.setAttribute("normal",new Qe(this.nor,3)),e.setAttribute("color",new Qe(this.col,3)),e.setAttribute("uv",new Qe(this.uv,2)),e.setIndex(this.index),e}}const $o=new A,Kv=new A,rn=new A,mi=new A,kf=new A(0,1,0);function $l(n,e,t,i,r,s,o){$o.crossVectors(t,Math.abs(t.y)>.9?new A(1,0,0):kf).normalize(),Kv.crossVectors(t,$o).normalize();const a=[];for(let c=0;c<3;c+=1){const u=c/3*Math.PI*2;mi.copy($o).multiplyScalar(Math.cos(u)).addScaledVector(Kv,Math.sin(u)),rn.copy(e).addScaledVector(mi,r),mi.multiplyScalar(.6).addScaledVector(kf,.8).normalize(),a.push(n.vertex(rn,mi,s.r,s.g,s.b,c/3,0))}rn.copy(e).addScaledVector(t,i),mi.copy(t).multiplyScalar(.5).addScaledVector(kf,.7).normalize();const l=n.vertex(rn,mi,o.r,o.g,o.b,.5,1);for(let c=0;c<3;c+=1)n.triangle(a[c],a[(c+1)%3],l)}function lr(n,e,t,i,r,s,o,a,l=3){$o.crossVectors(t,i).normalize();let c=[0,0];for(let u=0;u<=l;u+=1){const h=u/l,f=s*(l===1?1-h*.85:Math.sin(Math.PI*Math.min(.97,.16+h*.84)));rn.copy(e).addScaledVector(t,r*h).addScaledVector(i,-o*h*h*r),mi.copy(i).addScaledVector(t,o*h).normalize();const p=.6+.4*h,m=rn.clone(),x=n.vertex(m.clone().addScaledVector($o,-f),mi,a.r*p,a.g*p,a.b*p,0,h),g=n.vertex(m.addScaledVector($o,f),mi,a.r*p,a.g*p,a.b*p,1,h);u>0&&(n.triangle(c[0],c[1],x),n.triangle(c[1],g,x)),c=[x,g]}}function Ko(n,e){const t=new Ae(e),i=n.attributes.position.count,r=new Float32Array(i*3);for(let s=0;s<i;s+=1)r[s*3]=t.r,r[s*3+1]=t.g,r[s*3+2]=t.b;return n.setAttribute("color",new tn(r,3)),n}function Zo(n){return LR(n.map(e=>e.index?e.toNonIndexed():e),!1)}const Zv=new xn(64,8,3,9);function ko(n,e,t,i){const r=new t0(1,e),s=r.attributes.position;for(let a=0;a<s.count;a+=1){rn.fromBufferAttribute(s,a).normalize();const l=Zv.at(rn.x*.31+i*.173,rn.y*.31+rn.z*.17)+Zv.at(rn.z*.33+i*.41,rn.x*.29-rn.y*.2)-1;rn.multiplyScalar(n*(1+l*t)),s.setXYZ(a,rn.x,rn.y,rn.z)}r.computeVertexNormals();const o=r.attributes.normal;for(let a=0;a<s.count;a+=1)rn.fromBufferAttribute(s,a).normalize(),mi.fromBufferAttribute(o,a).multiplyScalar(.45).add(rn).normalize(),o.setXYZ(a,mi.x,mi.y,mi.z);return r}const yo=new A,Jv=new A,Qv=new vt;function Ji(n,e,t){return yo.crossVectors(e,t),yo.lengthSq()<1e-6&&yo.set(1,0,0),yo.normalize(),Jv.crossVectors(yo,e).normalize(),Qv.makeBasis(yo,e,Jv),n.setFromRotationMatrix(Qv)}const IR=13;class NR{constructor(e,t,i,r,s){this.growth=i,this.particles=r,this.onLand=s,this.list=[],this.awake=0;const o=Un(e,61),a=new it({color:6047284,metalness:.65,roughness:.62,bumpMap:o,bumpScale:2}),l=new it({map:Dp(e,62),bumpMap:o,bumpScale:1.5,roughness:.9}),c=new it({color:12169626,roughness:.5,bumpMap:o,bumpScale:1.5}),u=new Js({color:6258566,roughness:.2,clearcoat:1,clearcoatRoughness:.2,transparent:!0,opacity:.8,envMapIntensity:2.2,bumpMap:o,bumpScale:.15}),h=new A,f=new A,p=new A(0,1,0);for(const m of ar){Mn(m.u,h),Gs(m.u,f);const x=bt(m.u,m.v,.46,new A);x.y+=.07;const g=bt(m.u,m.from,Fr(m.u,m.from),new A),d=new A(x.x,m.from,x.z),v=new Lt;if(m.kind==="spout"){const _=g.clone().addScaledVector(f,-.4),S=new nh(_,_.clone().lerp(d,.8).setY(m.from+.16),d);v.add(new Pe(new Ol(S,14,.13,12),a));const L=new Pe(new as(.13,.03,8,20),a);L.position.copy(d),L.quaternion.setFromUnitVectors(new A(0,0,1),S.getTangent(1)),v.add(L)}else if(m.kind==="root")for(let _=0;_<4;_+=1){const S=_-1.5,L=g.clone().addScaledVector(h,S*.34).addScaledVector(f,-.3).add(new A(0,.35+Math.abs(S)*.2,0)),R=_===1?d.clone():d.clone().addScaledVector(h,S*.4).addScaledVector(f,-.12).add(new A(0,-.25-_*.12,0)),N=L.clone().lerp(R,.45).addScaledVector(f,.35).add(new A(0,.25,0));v.add(new Pe(new Ol(new nh(L,N,R),14,.06-_*.007,7),l))}else for(let _=0;_<4;_+=1){const S=new Pe(new Ah(.13-_*.02,.42-_*.07,9).rotateX(Math.PI).translate(0,-.12,0),c);S.position.copy(d).addScaledVector(h,(_%2?1:-1)*Math.ceil(_/2)*.17).addScaledVector(f,_===0?0:-.12),S.position.y+=.26,v.add(S)}v.traverse(_=>{_.castShadow=!0,_.receiveShadow=!0}),t.add(v);const y=new Pe(new Jt(.42,24,10).scale(1.2,.14,.85),u);y.position.copy(x),Ji(y.quaternion,p,f),y.receiveShadow=!0,t.add(y);const M=new Pe(new Jt(.05,10,8).scale(1,1.5,1),u);M.position.copy(d),M.castShadow=!0,t.add(M);const T=new it({color:15135472,transparent:!0,opacity:0,roughness:.2,depthWrite:!1,bumpMap:o,bumpScale:.1}),E=new Pe(Ko(new as(.2,.012,6,28).rotateX(Math.PI/2),16777215),T);E.position.copy(x).setY(x.y+.055),t.add(E),this.list.push({place:m,mouth:d,pool:x,water:y,ring:E,ringMaterial:T,drop:M,fall:-1,timer:Math.random()*2,ringAge:1,drunk:0,awake:!1,bloomed:0})}}reset(){this.awake=0;for(const e of this.list)e.awake=!1,e.drunk=0,e.bloomed=0,e.water.scale.setScalar(.6)}near(e,t){for(let i=0;i<this.list.length;i+=1){const r=this.list[i].place;if(Math.hypot(r.u-e,(r.v-.1-t)*.85)<1.35)return i}return-1}wake(e){const t=this.list[e];t.awake||(t.awake=!0,this.awake+=1)}update(e,t){this.list.forEach((i,r)=>{i.awake||(i.drunk=Math.max(0,i.drunk-e*.12)),i.awake&&i.bloomed<1&&(i.bloomed=Math.min(1,i.bloomed+e/26),this.growth.spread(i.place.u,i.place.v-.2,1.1+lt(0,1,i.bloomed)*1.7));const s=an(i.water.scale.x,i.awake?1.15:.7,1.2,e);if(i.water.scale.setScalar(s),i.fall<0){i.timer-=e;const o=(i.awake?1.15:2.6)/(1+t*.8),a=Math.max(.05,1-Math.max(0,i.timer)/o);i.drop.position.copy(i.mouth).setY(i.mouth.y-.04-a*.05),i.drop.scale.setScalar(a),i.timer<=0&&(i.fall=0,i.timer=o*(.92+r%3*.08))}else{i.fall+=e;const o=i.mouth.y-.09-.5*IR*i.fall*i.fall;if(i.drop.scale.set(.85,1.25,.85),i.drop.position.y=o,o<=i.pool.y+.05){i.fall=-1,i.ringAge=0,this.onLand(r,i.pool,i.awake);for(let a=0;a<(i.awake?7:3);a+=1){const l=Math.random()*Math.PI*2;this.particles.emit({x:i.pool.x,y:i.pool.y+.08,z:i.pool.z,vx:Math.cos(l)*.8,vy:1.5+Math.random(),vz:Math.sin(l)*.8,life:.42,size:.035,r:.7,g:.85,b:.9,lift:-9})}}}i.ringAge<1&&(i.ringAge=Math.min(1,i.ringAge+e*1.5),i.ring.scale.set(.3+i.ringAge*1.5,1,.3+i.ringAge*1.2),i.ringMaterial.opacity=(1-i.ringAge)*.6)})}}class DR{constructor(e,t,i){this.particles=i,this.list=[],this.found=0,this.clock=0;const r=Un(e,71),s=(l,c)=>new it({color:l,metalness:.85,roughness:c,bumpMap:r,bumpScale:1.2,envMapIntensity:1.6}),o=l=>{if(l==="penny"){const f=s(11036730,.45);return[new Pe(new Wn(.24,.24,.035,36),f),new Pe(new as(.225,.022,8,36).rotateX(Math.PI/2).translate(0,.016,0),f),new Pe(new Jt(.1,14,8).scale(1,.25,1.25).translate(0,.02,0),f)]}if(l==="marble"){const f=new Js({color:9425112,roughness:.18,clearcoat:1,clearcoatRoughness:.18,transparent:!0,opacity:.6,envMapIntensity:3,bumpMap:r,bumpScale:.05}),p=new it({color:14708794,roughness:.4,emissive:4199424,bumpMap:r,bumpScale:.3});return[new Pe(new Jt(.23,28,20).translate(0,.18,0),f),new Pe(new i0(.075,.03,60,8,2,3).translate(0,.18,0),p)]}if(l==="key"){const f=s(9075288,.5),p=[new Pe(new as(.12,.03,10,24).rotateX(Math.PI/2).translate(-.26,.04,0),f),new Pe(new Wn(.03,.03,.5,10).rotateZ(Math.PI/2).translate(.1,.04,0),f)];for(const m of[.22,.32])p.push(new Pe(new fi(.05,.035,.13).translate(m,.04,.08),f));return p}if(l==="acorn"){const f=new it({color:10119728,roughness:.4,bumpMap:r,bumpScale:.6}),p=new it({color:6244912,roughness:.95,bumpMap:r,bumpScale:5});return[new Pe(new Jt(.17,20,14).scale(1,1.3,1).rotateZ(1.1).translate(.05,.16,0),f),new Pe(new Jt(.195,20,10,0,Math.PI*2,0,1.45).rotateZ(1.1).translate(.02,.17,0),p),new Pe(new Wn(.02,.025,.12,6).rotateZ(1.1).translate(-.2,.27,0),p)]}if(l==="thimble"){const f=s(13223611,.3),p=new it({color:4216924,roughness:.25,bumpMap:r,bumpScale:.05});return[new Pe(new Wn(.17,.21,.36,24,1,!0).translate(0,.18,0),f),new Pe(new as(.17,.02,8,24).rotateX(Math.PI/2).translate(0,.36,0),f),new Pe(new Wn(.165,.165,.01,24).translate(0,.29,0),p)]}const c=new it({color:6069444,roughness:.35,bumpMap:r,bumpScale:.4}),u=new it({color:1714740,roughness:.9,bumpMap:r,bumpScale:.4}),h=[new Pe(new Wn(.22,.2,.05,32),c),new Pe(new as(.2,.028,10,32).rotateX(Math.PI/2).translate(0,.025,0),c)];for(const[f,p]of[[1,1],[-1,1],[1,-1],[-1,-1]])h.push(new Pe(new Wn(.025,.025,.012,10).translate(f*.055,.026,p*.055),u));return h},a=new A;for(const l of pR){const c=new Lt;for(const f of o(l.kind))f.castShadow=!0,f.receiveShadow=!0,c.add(f);const u=bt(l.u,l.v,js(l.u,l.v)+.04,new A),h=Or(l.u,l.v,.5,new A);h.y+=.35,h.normalize(),Ji(c.quaternion,h,Mn(l.u,a)),c.position.copy(u),c.scale.setScalar(1.25),t.add(c),this.list.push({place:l,group:c,lift:0,found:!1,base:u,normal:h})}}reset(){this.found=0;for(const e of this.list)e.found=!1,e.lift=0}look(e,t){for(const i of this.list)if(!(i.found||Math.hypot(i.place.u-e,i.place.v-t)>1.05))return i.found=!0,this.found+=1,this.particles.burst(i.base.x,i.base.y+.2,i.base.z,26,1.2,1.4,.05,1,.85,.4,.4),i;return null}update(e){this.clock+=e;for(const t of this.list)t.lift=an(t.lift,t.found?1:0,1.6,e),t.group.position.copy(t.base).addScaledVector(t.normal,t.lift*.24+Math.sin(this.clock*1.2+t.place.u)*.012*t.lift),!t.found&&Math.random()<e*.55&&this.particles.emit({x:t.base.x+t.normal.x*.2,y:t.base.y+.2,z:t.base.z+t.normal.z*.3,vx:0,vy:.1,vz:0,life:.9,size:.16,r:1.1,g:.95,b:.6})}}const jv=5,Fa=.34;function UR(){const n=[],e=[],t=[],i=[],r=[],s=(h,f,p,m,x,g,d,v)=>{n.push(h,f,p),e.push(m,x,g),t.push(d[0],d[1],d[2]),i.push(h*3,p*3+f),r.push(v)},o=[.12,.24,.05],a=[.68,.66,.61],l=[.76,.75,.71],c=[1,.62,.08];for(const[h,f]of[[1,0],[0,1]]){const m=[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]];for(const[x,g]of m)s(h*.011*x,g*Fa,f*.011*x,f,.4,h,o,0)}for(let h=0;h<jv;h+=1){const f=h/jv*Math.PI*2,p=(m,x,g,d)=>s(Math.cos(f+x)*m,Fa+g,Math.sin(f+x)*m,Math.cos(f)*.2,1,Math.sin(f)*.2,d,1);p(.01,0,0,a),p(.105,.42,.018,a),p(.105,-.42,.018,a),p(.105,-.42,.018,a),p(.105,.42,.018,a),p(.15,0,.004,l)}for(let h=0;h<6;h+=1){const f=h/6*Math.PI*2,p=(h+1)/6*Math.PI*2;s(0,Fa+.05,0,0,1,0,c,0),s(Math.cos(p)*.034,Fa+.012,Math.sin(p)*.034,Math.cos(p),.5,Math.sin(p),c,0),s(Math.cos(f)*.034,Fa+.012,Math.sin(f)*.034,Math.cos(f),.5,Math.sin(f),c,0)}const u=new Ct;return u.setAttribute("position",new Qe(n,3)),u.setAttribute("normal",new Qe(e,3)),u.setAttribute("color",new Qe(t,3)),u.setAttribute("uv",new Qe(i,2)),u.setAttribute("aFold",new Qe(r,1)),u}const zf=[new Ae(1,1,1),new Ae(1,.6,.74),new Ae(.66,.74,1)];class FR{constructor(e,t,i,r){this.growth=i,this.open=new Float32Array(ir.most),this.goal=new Float32Array(ir.most),this.places=[],this.m=new vt,this.q=new $n,this.at=new A,this.n=new A,this.f=new A,this.s=new A,this.opened=0,this.buds=0;const s=UR();this.shown=new ju(new Float32Array(ir.most),1),this.shown.setUsage(vu),s.setAttribute("aOpen",this.shown);const o=new it({vertexColors:!0,roughness:.6,side:Gt,bumpMap:Un(e,15),bumpScale:.2,emissive:16777215,emissiveIntensity:.02});o.onBeforeCompile=a=>{a.uniforms.uTime=r.uTime,a.uniforms.uHeart=r.uHeart,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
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
transformed.xz += vec2(sin(uTime * 1.6 + instanceMatrix[3].x * 3.0), cos(uTime * 1.3 + instanceMatrix[3].y * 3.0)) * 0.06 * transformed.y;`)},this.mesh=new os(s,o,ir.most),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!1,this.mesh.receiveShadow=!0,this.mesh.setColorAt(0,zf[0]),t.add(this.mesh)}clear(){this.places=[],this.open.fill(0),this.goal.fill(0),this.mesh.count=0,this.opened=0,this.buds=0}plant(e,t,i,r,s){const o=this.places.length;if(o>=ir.most)return null;for(let a=0;a<9;a+=1){const l=Math.random()*Math.PI*2,c=.45+Math.sqrt(Math.random())*(i-.45),u=e+Math.cos(l)*c,h=t+Math.sin(l)*c;if(this.growth.at(u,h)<.6||ar.some(p=>Math.abs(p.u-u)<.6&&Math.abs(p.v-h)<.3)||this.places.some(p=>Math.abs(p.u-u)<ir.gap&&Math.abs(p.v-h)<ir.gap))continue;this.places.push({u,v:h}),bt(u,h,Fr(u,h),this.at),Or(u,h,.5,this.n),this.n.y+=.45,Ji(this.q,this.n.normalize(),Mn(u,this.f));const f=.9+Math.random()*.55;return this.mesh.setMatrixAt(o,this.m.compose(this.at,this.q,this.s.set(f,f,f))),this.mesh.setColorAt(o,zf[s%zf.length]),this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),this.mesh.count=o+1,this.open[o]=0,this.goal[o]=r?1:.36,r?this.opened+=1:this.buds+=1,this.at}return null}water(e){if(this.buds===0)return 0;let t=0;for(let i=0;i<this.places.length;i+=1)this.goal[i]<1&&Math.random()<e*.6&&(this.goal[i]=1,t+=1);return this.buds-=t,this.opened+=t,t}update(e,t){for(let i=0;i<this.places.length;i+=1)this.open[i]+=(this.goal[i]-this.open[i])*Math.min(1,e*1.9),this.shown.setX(i,Math.min(this.open[i],1-t*.62));this.shown.needsUpdate=!0}visit(e){if(this.places.length===0)return null;const t=Math.floor(Math.random()*this.places.length);if(this.open[t]<.8)return null;const i=this.places[t];return bt(i.u,i.v,Fr(i.u,i.v)+.42,e),i}}const Up=new xn(128,5,3,501),Mo=(n,e)=>{const t=Math.max(0,Math.hypot(n,e-10)-26);return(Up.at(n*.012,e*.012)-.5)*Math.min(5,t*.12)-.05};function OR(n,e){const t=Mi(90),i=Un(n,91,32),r=Dp(n,92),s=AR(n,93);s.repeat.set(3,2);const o=TR(n,94),a=new A,l={value:0},c={value:1},u=new ga(260,260,64,64).rotateX(-Math.PI/2),h=u.attributes.position;for(let w=0;w<h.count;w+=1)h.setY(w,Mo(h.getX(w),h.getZ(w)));u.computeVertexNormals();const f=bR(n);f.repeat.set(26,26);const p=new Pe(u,new it({map:f,bumpMap:f,bumpScale:2,roughness:1}));p.receiveShadow=!0,e.add(p);const m=new it({color:9414768,map:s,bumpMap:i,bumpScale:2,roughness:1});for(let w=0;w<13;w+=1){const O=w/13*Math.PI*2+.2,K=120+t()*45,q=new Pe(ko(1,5,.35,w),m);q.scale.set(42+t()*30,12+t()*15,34+t()*20),q.position.set(Math.cos(O)*K,-3,Math.sin(O)*K),q.rotation.y=t()*6,e.add(q)}const x=new ai,g=new Ae,d=new A;for(let w=0;w<8;w+=1){const O=t()*Math.PI*2;g.setRGB(.2+t()*.12,.34+t()*.14,.08+t()*.04),a.set(Math.cos(O)*.14*t(),0,Math.sin(O)*.14*t());const K=new A(Math.cos(O)*.3,1,Math.sin(O)*.3).normalize();d.set(-Math.cos(O),.3,-Math.sin(O)).normalize(),lr(x,a.clone(),K,d.clone(),.6+t()*.5,.024,-.35,g,2)}const v=new it({vertexColors:!0,roughness:.85,side:Gt,bumpMap:i,bumpScale:.3});v.onBeforeCompile=w=>{w.uniforms.uTime=l,w.uniforms.uBlow=c,w.vertexShader=w.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;
uniform float uBlow;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vec3 rooted = instanceMatrix[3].xyz;
float gust = sin(uTime * 1.3 + rooted.x * 0.4 + rooted.z * 0.23) + 0.5 * sin(uTime * 2.7 + rooted.x);
transformed.xz += vec2(0.13, 0.05) * gust * uBlow * transformed.y * transformed.y;`)};const y=4200,M=new os(x.build(),v,y),T=new vt,E=new $n,_=new A,S=new A(0,1,0),L=new Ae,R=new A;for(let w=0;w<y;w+=1){if(w%10<3){const K=(t()*2-1)*23;bt(K,0,.2+t()*t()*3.5,a)}else{const K=Math.sqrt(t())*34,q=t()*Math.PI*2;a.set(Math.cos(q)*K,0,Wi*.45+Math.sin(q)*K);const oe=Math.hypot(a.x,a.z-Wi)-Wi;oe>-3&&oe<5&&(a.z+=9)}a.y=Mo(a.x,a.z)-.02;const O=(.55+t()*.75)*(Math.hypot(a.x,a.z-Wi)>Wi+4?1.9:1);T.compose(a,E.setFromAxisAngle(S,t()*6.3),_.set(O,O*(.7+t()*.6),O)),M.setMatrixAt(w,T),M.setColorAt(w,L.setRGB(.8+t()*.45,.85+t()*.3,.7+t()*.4))}M.receiveShadow=!0,M.frustumCulled=!1,e.add(M);const N=Zo([Ko(new Wn(.012,.012,.7,3,1,!0).translate(0,.35,0),5929524),Ko(new Jt(.05,6,4).scale(1,.6,1).translate(0,.72,0),15774760),...[0,1,2,3,4,5,6].map(w=>Ko(new Xl(.05,5).scale(.8,1.6,1).translate(0,.1,0).rotateX(-1.4).rotateY(w/7*Math.PI*2).translate(0,.71,0),16052454))]),D=new os(N,new it({vertexColors:!0,roughness:.7,side:Gt,bumpMap:i,bumpScale:.2}),1100);for(let w=0;w<1100;w+=1){const O=w>=260;if(O){const q=w%14,oe=t()*Math.PI*2,ce=Math.sqrt(t())*4.5;a.set(-31+q*4.9+Math.cos(oe)*ce*1.6,0,-9-q*7%19+Math.sin(oe)*ce),D.setColorAt(w,q%3===0?L.setRGB(1,.5,.42):q%3===1?L.setRGB(1,1,1):L.setRGB(1,.86,.35))}else bt((t()*2-1)*21,0,1.4+t()*12,a),D.setColorAt(w,L.setRGB(1,1,1));a.y=Mo(a.x,a.z);const K=(.8+t()*.8)*(O?1.9:1);D.setMatrixAt(w,T.compose(a,E.setFromAxisAngle(S,t()*6.3),_.set(K,K,K)))}D.receiveShadow=!0,D.frustumCulled=!1,e.add(D);const F=new it({map:r,bumpMap:r,bumpScale:7,roughness:.95}),P=new it({map:s,bumpMap:s,bumpScale:5,roughness:.85,color:14674112}),U=(w,O,K)=>{const q=new Zy(w.map(([ie,me,k])=>new A(ie,me,k))),oe=new Ol(q,26,1,14),ce=oe.attributes.position,te=new A;for(let ie=0;ie<ce.count;ie+=1){const me=Math.floor(ie/15)/26;q.getPointAt(Math.min(1,me),te),a.fromBufferAttribute(ce,ie).sub(te);const k=1+Math.sin(ie%15*1.7+me*5)*.09;a.multiplyScalar((O+(K-O)*Math.pow(me,.7))*k).add(te),ce.setXYZ(ie,a.x,a.y,a.z)}return oe.computeVertexNormals(),oe},W=new Lt;bt(-24.3,0,.4,W.position).y=0,W.add(new Pe(U([[0,-.6,0],[-.2,4,-.2],[.3,9,-.4],[-.5,15,-1],[-1.5,22,-2]],2.5,.8),F)),W.add(new Pe(U([[.2,11,-.4],[2.6,13.6,.4],[6,15.2,.6],[10,15.6,1.4]],.85,.16),F)),W.add(new Pe(U([[0,13,-.6],[-2,16,2.4],[-3,18.5,5.5]],.7,.18),F));for(const[w,O]of[[2.6,1.6],[.8,3.4],[-2.4,2.6]])W.add(new Pe(U([[0,1.5,0],[w*.5,.5,O*.5],[w,-.2,O],[w*1.5,-.5,O*1.6]],.9,.2),F));[[-1,22,-2,6.2],[4,20.5,-3,4.6],[-6,19,1,5],[9.5,16.6,1.2,2.7],[6,17,.4,2.6],[-3,20,6.5,4.2],[12,15.8,1.6,1.7]].forEach(([w,O,K,q],oe)=>{const ce=new Pe(ko(q,5,.75,oe+3),P);ce.position.set(w,O,K),ce.scale.y=.72,W.add(ce)}),W.traverse(w=>{w.castShadow=!0,w.receiveShadow=!0}),e.add(W);const X=new Lt,V=new it({map:o,bumpMap:o,bumpScale:4,roughness:.92}),$=new it({color:4012600,metalness:.7,roughness:.6,bumpMap:i,bumpScale:2});for(let w=0;w<6;w+=1){const O=new Pe(new fi(3.9+w%2*.14,1.94,4.3+w%2*.14,6,4,6),V),K=O.geometry.attributes.position;for(let q=0;q<K.count;q+=1)K.setXYZ(q,K.getX(q)+(Up.at(K.getY(q)*.3+w,K.getZ(q)*.3)-.5)*.18,K.getY(q),K.getZ(q)+(Up.at(K.getX(q)*.3,K.getY(q)*.3+w)-.5)*.18);O.geometry.computeVertexNormals(),O.position.y=.95+w*1.96,X.add(O)}const J=new Pe(new fi(4.7,.5,5.1),V);J.position.y=11.95;const pe=new Pe(new Jt(1.35,30,22),V);pe.position.y=13.6,X.add(J,pe);for(let w=0;w<9;w+=1){const O=new Pe(new Wn(.11,.11,9+Math.sin(w/8*Math.PI)*1.2,8),$);O.position.set(2.7+w*1.05,5,.6),X.add(O)}for(const w of[1.4,8.6]){const O=new Pe(new fi(9.4,.3,.2),$);O.position.set(6.7,w,.6),X.add(O)}bt(24,0,-1.3,X.position).y=0,Mn(24,a),X.rotation.y=-Math.atan2(a.z,a.x),X.traverse(w=>{w.castShadow=!0,w.receiveShadow=!0}),e.add(X);const Ne=new ai;lr(Ne,new A,new A(0,-1,.25).normalize(),new A(0,.25,1).normalize(),.34,.15,.3,new Ae(.17,.33,.1),3);const ee=new os(Ne.build(),new it({vertexColors:!0,roughness:.45,side:Gt,bumpMap:i,bumpScale:.4}),620);for(let w=0;w<620;w+=1){const O=Math.floor(t()*13),K=21.8-O*.28-t()*t()*.6,q=2+O*37%11*.55,oe=10.6-t()*q;bt(K+Math.sin(oe*1.4+O)*.18,oe,.32+t()*.22,a),Gs(K,R);const ce=.7+t()*.8;T.compose(a,E.setFromAxisAngle(S,Math.atan2(R.x,R.z)+(t()-.5)*1.3),_.set(ce,ce,ce)),ee.setMatrixAt(w,T),ee.setColorAt(w,L.setRGB(.75+t()*.5,.8+t()*.4,.8))}ee.castShadow=!0,ee.receiveShadow=!0,ee.frustumCulled=!1,e.add(ee);const ve=[],be=[];[[-34,40,1.1],[-12,58,1.3],[14,62,1],[36,44,1.2],[44,16,.9],[-46,14,1.1],[-26,-30,1.1],[-8,-46,1.2],[18,-38,.9],[38,-24,1.2],[58,52,1.4],[-60,50,1.5],[2,80,1.4],[30,78,1.2]].forEach(([w,O,K],q)=>{const oe=Mo(w,O)-.3;ve.push(new Wn(.5*K,1*K,8*K,9).translate(w,oe+4*K,O));for(let ce=0;ce<5;ce+=1){const te=ce*2.4+q,ie=(3.6-ce*.35)*K;be.push(ko(ie,3,.7,q*7+ce).scale(1,.85,1).translate(w+Math.cos(te)*2.3*K,oe+(8.5+ce*1.25)*K,O+Math.sin(te)*2.3*K))}});for(const[w,O,K,q]of[[-50,34,34,70],[-44,-24,-14,-52],[6,-56,50,-30]])for(let oe=0;oe<=20;oe+=1){const ce=w+(K-w)*oe/20+t(),te=O+(q-O)*oe/20+t();be.push(ko(1.9+t()*.8,2,.7,oe+60).scale(1.35,.85,1).translate(ce,Mo(ce,te)+.8,te))}const Me=new Pe(Zo(ve),F),Fe=new Pe(Zo(be),P);e.add(Me,Fe);const ut=new ai;for(let w=0;w<5;w+=1){const O=w*2.4,K=new A(Math.cos(O)*.9,.5+w%3*.3,Math.sin(O)*.9).normalize(),q=new A(-K.x*.6,1,-K.z*.6).normalize();lr(ut,K.clone().multiplyScalar(.1),K,q,.75,.2,.3,new Ae(.2,.3,.09),1)}const Be=new it({vertexColors:!0,roughness:.7,side:Gt,bumpMap:i,bumpScale:.3});W.updateMatrixWorld(!0);const Ze=[],We=[],le=(w,O,K)=>{const q=w.attributes.position,oe=w.attributes.normal;for(let ce=0;ce<q.count;ce+=1){if(t()>K)continue;const te=new A().fromBufferAttribute(q,ce);O&&te.applyMatrix4(O),Ze.push(te),We.push(new A().fromBufferAttribute(oe,ce))}};W.traverse(w=>{w instanceof Pe&&w.material===P&&le(w.geometry,w.matrixWorld,.15)});const _e=Ze.length;le(Fe.geometry,null,.08);const ge=Ze.map((w,O)=>({place:w,out:We[O],tree:O<_e}));for(let w=ge.length-1;w>0;w-=1){const O=Math.floor(t()*(w+1)),K=ge[w];ge[w]=ge[O],ge[O]=K}const ue=new os(ut.build(),Be,Ze.length),we=new $n;ge.forEach(({place:w,out:O,tree:K},q)=>{E.setFromUnitVectors(S,O).multiply(we.setFromAxisAngle(S,t()*6.3));const oe=K?.8+t()*.7:1.3+t()*.9;ue.setMatrixAt(q,T.compose(w,E,_.set(oe,oe,oe)));const ce=.5+t()*.65;ue.setColorAt(q,L.setRGB(ce*1.1,ce,ce*.8))}),ue.receiveShadow=!0,ue.frustumCulled=!1,e.add(ue);const ke=new Lt,Oe=new it({map:o,color:16050902,bumpMap:o,bumpScale:1.5,roughness:.95}),Ke=Dp(n,95);Ke.repeat.set(.4,.3);const tt=new it({map:Ke,color:15124620,bumpMap:Ke,bumpScale:5,roughness:1}),je=new Pe(new fi(13,6,8),Oe);je.position.y=3;const H=new t1([new de(-5.2,0),new de(5.2,0),new de(0,5.2)]),Mt=new Pe(new e0(H,{depth:14.4,bevelEnabled:!0,bevelSize:.3,bevelThickness:.3,bevelSegments:2}).translate(0,0,-7.2).rotateY(Math.PI/2),tt);Mt.position.y=5.7;const Xe=new Pe(new fi(1.6,4,1.6),V);Xe.position.set(4,10,0);const nt=new Pe(new fi(1.7,3.6,.2),new it({map:r,color:8364200,bumpMap:r,bumpScale:2,roughness:.7}));nt.position.set(-1.2,1.8,4.04),ke.add(je,Mt,Xe,nt);const Se=new it({color:3817544,roughness:.2,emissive:16754748,emissiveIntensity:0,bumpMap:i,bumpScale:.1});for(const w of[-4.2,1.4,4.4]){const O=new Pe(new fi(1.5,1.7,.2),Se);O.position.set(w,3.2,4.02),ke.add(O)}ke.position.set(-4,Mo(-4,-34)-.2,-34),ke.rotation.y=.25,e.add(ke);const _t=new it({color:12085311,roughness:.85,bumpMap:i,bumpScale:2}),Ue=[[0,0],[.62,0],[.88,1.35],[1.02,1.35],[1.04,1.68],[.9,1.7],[.86,1.4],[.6,.2]].map(([w,O])=>new de(w,O)),Je=new n0(Ue,28),I=[[8.6,1.9,1,0],[10.4,1.6,.72,0],[-9.8,2.2,.9,1.45]];for(const[w,O,K,q]of I){const oe=new Pe(Je,_t);bt(w,0,O,oe.position).y=q>0?.75:0,oe.scale.setScalar(K),oe.rotation.set(q,w,0),oe.castShadow=!0,oe.receiveShadow=!0,e.add(oe)}return{update(w,O,K,q){const oe=q==="high"?1:q==="medium"?.75:.35;M.count=Math.floor(y*oe),D.count=Math.floor(1100*Math.min(1,oe*1.3)),ue.count=Math.floor(Ze.length*(q==="low"?.4:1)),l.value+=w,c.value=K,Se.emissiveIntensity=O*3.2}}}const Yt=352,Hn=136,$r=2*Ht/Yt,Mr=ys/Hn,e_=$r*Mr;class kR{constructor(e){this.cover=new Float32Array(Yt*Hn),this.goal=new Float32Array(Yt*Hn),this.damp=new Float32Array(Yt*Hn),this.ragged=new Float32Array(Yt*Hn),this.reachable=new Uint8Array(Yt*Hn),this.seeped=new Uint8Array(Yt*Hn),this.cells=0,this.covered=0,this.bytes=new Uint8Array(Yt*Hn*4);const t=new xn(256,24,3,404),i={height:0,body:0,tone:0,warm:0,hollow:!1};for(let r=0;r<Hn;r+=1)for(let s=0;s<Yt;s+=1){const o=r*Yt+s,a=(s+.5)*$r-Ht,l=(r+.5)*Mr;Yl(a,l,i),this.damp[o]=1-i.body*.75,this.ragged[o]=t.at(a*.06,l*.06),Math.abs(a)<=ii+.5&&l>=l0-.5&&l<=Qs+.3&&(this.reachable[o]=1,this.cells+=1);let c=0;for(const u of e){const h=Math.abs(a-u.u)+(this.ragged[o]-.5)*.5,f=l>u.v?lt(u.from+.5,u.from-.1,l)*.8:lt(u.v-3.4,u.v,l);c=Math.max(c,lt(l>u.v?.34:.75,.05,h)*f)}this.seeped[o]=Math.round(c*255),this.bytes[o*4+1]=this.seeped[o],this.bytes[o*4+3]=255}this.texture=new Km(this.bytes,Yt,Hn,qi,ti),this.texture.minFilter=Ln,this.texture.magFilter=Ln,this.texture.needsUpdate=!0}clear(){this.cover.fill(0),this.goal.fill(0);for(let e=0;e<this.cover.length;e+=1)this.bytes[e*4]=0,this.bytes[e*4+1]=this.seeped[e];this.texture.needsUpdate=!0,this.covered=0}claim(e,t){const i=this.goal[e];return t<=i?0:(this.goal[e]=t,i<.5&&t>=.5&&this.reachable[e]===1?(this.covered+=1,1):0)}spread(e,t,i,r=1){const s=Ye(Math.floor((e-i*1.3+Ht)/$r),0,Yt-1),o=Ye(Math.ceil((e+i*1.3+Ht)/$r),0,Yt-1),a=Ye(Math.floor((t-i*1.3)/Mr),0,Hn-1),l=Ye(Math.ceil((t+i*1.3)/Mr),0,Hn-1);let c=0;for(let u=a;u<=l;u+=1)for(let h=s;h<=o;h+=1){const f=u*Yt+h,p=Math.hypot((h+.5)*$r-Ht-e,(u+.5)*Mr-t),m=i*(.65+this.ragged[f]*.7);p<m&&(c+=this.claim(f,r*lt(m,m*.55,p)))}return c*e_}dampen(e,t,i){const r=Math.floor((e+Ht)/$r),s=Math.floor(t/Mr),o=Math.ceil(i/Mr);for(let a=Math.max(0,s-o);a<=Math.min(Hn-1,s+o);a+=1)for(let l=Math.max(0,r-o);l<=Math.min(Yt-1,r+o);l+=1){const c=(a*Yt+l)*4+1,u=lt(i,i*.4,Math.hypot((l-r)*$r,(a-s)*Mr))*235;u>this.bytes[c]&&(this.bytes[c]=u)}this.texture.needsUpdate=!0}seep(e){for(let t=0;t<e;t+=1){const i=1+Math.floor(Math.random()*(Yt-2)),s=(1+Math.floor(Math.random()*(Hn-2)))*Yt+i;if(this.cover[s]<.7||this.reachable[s]===0)continue;const a=Math.floor(Math.random()*4),l=a===0?s+1:a===1?s-1:a===2?s+Yt:s-Yt;this.reachable[l]===1&&this.claim(l,Math.min(1,this.goal[l]+.3*this.damp[l]))}}update(e,t){t>.2&&this.seep(Math.round(e*26e3*t));let i=!1;for(let r=0;r<this.cover.length;r+=1){const s=this.goal[r]-this.cover[r];s<=0||(this.cover[r]+=Math.min(s,e*(.3+this.damp[r]*1.1)),this.bytes[r*4]=this.cover[r]*255,i=!0)}i&&(this.texture.needsUpdate=!0)}at(e,t){const i=Ye(Math.floor((e+Ht)/$r),0,Yt-1),r=Ye(Math.floor(t/Mr),0,Hn-1);return this.cover[r*Yt+i]}get share(){return this.covered/Math.max(1,this.cells)}get area(){return this.covered*e_}}const Bf="#f6f3e6",Hf="rgba(16, 22, 12, 0.62)",zR="#b9e36a",Gf="#9fd8e6",qc="#ffcf7a";class BR{constructor(e){this.kit=e,this.p=new A,this.toward=new A,this.ctx=Ch(e.hud.canvas)}clear(){this.ctx.clearRect(0,0,this.kit.hud.canvas.width,this.kit.hud.canvas.height)}draw(e,t,i){const r=this.kit.hud.layout();this.clear();const s=r.free,o=12,a=r.shape==="wide"?132:96,l=r.shape==="wide"?34:26,c=(r.objective?r.objective.right:r.inset.left)+o;let u=r.width-r.inset.right-o;for(const x of[r.pause,r.counters])x&&x.top+x.bottom<r.height&&(u=Math.min(u,x.left-o));let h=Ye(r.width/2-a/2,c,Math.max(c,u-a)),f=r.inset.top+o,p=u-c>=a;p&&r.objective&&r.shape!=="wide"&&(h=u-a),p||(h=s.right-a-o,f=s.top+6);const m=p||s.bottom-s.top>l+80?{left:h,top:f,right:h+a,bottom:f+l}:null;m&&this.arc(e,m),this.markers(t,i,s,m,o)}arc(e,t){const i=this.ctx,r=(t.left+t.right)/2,s=(t.right-t.left)/2-9,o=t.bottom-6,a=t.bottom-t.top-15,l=f=>[r-Math.cos(f*Math.PI)*s,o-Math.sin(f*Math.PI)*a];i.save(),i.lineCap="round";const c=(f,p,m,x)=>{i.beginPath();for(let g=0;g<=24;g+=1){const[d,v]=l(f+(p-f)*g/24);g===0?i.moveTo(d,v):i.lineTo(d,v)}i.strokeStyle=m,i.lineWidth=x,i.stroke()};c(0,1,Hf,7),c(0,1,"rgba(246, 243, 230, 0.45)",2);for(const[f,p]of ha)c(f/Rr,p/Rr,Gf,3.5);const[u,h]=l(Ye(e,0,1));i.beginPath(),i.arc(u,h,7.5,0,Math.PI*2),i.fillStyle=Hf,i.fill(),i.beginPath(),i.arc(u,h,5.5,0,Math.PI*2),i.fillStyle=e>.95?"#dfe6ff":qc,i.fill(),i.restore()}markers(e,t,i,r,s){const{width:o,height:a}=this.kit.hud.layout(),l=13,c=i.left+l+s,u=i.right-l-s,h=i.top+l+s,f=i.bottom-l-s;if(u-c<60||f-h<40)return;const p=[];t.getWorldDirection(this.toward);for(const m of e){this.p.copy(m.at).sub(t.position);const x=this.p.dot(this.toward)<0;this.p.copy(m.at).project(t);let g=(this.p.x*.5+.5)*o,d=(.5-this.p.y*.5)*a;x&&(g=o-g,d=a-d);const v=!x&&g>c&&g<u&&d-34>h&&d-34<f;v&&(d-=34);const y=g,M=d;g=Ye(g,c,u),d=Ye(d,h,f),r&&g>r.left-l-4&&g<r.right+l+4&&d<r.bottom+l+13&&d>r.top-l-6&&(d=r.bottom+l+13),!p.some(([T,E])=>Math.hypot(T-g,E-d)<l*2+6)&&(p.push([g,d]),this.badge(g,d,l,m,v?null:Math.atan2(M-d,y-g)))}}badge(e,t,i,r,s){const o=this.ctx;if(o.save(),o.globalAlpha=r.strong?1:.72,o.translate(e,t),s!==null&&(o.save(),o.rotate(s),o.beginPath(),o.moveTo(i+7,0),o.lineTo(i-2,-7),o.lineTo(i-2,7),o.closePath(),o.fillStyle=r.kind==="drip"?Gf:r.kind==="seed"?Bf:qc,o.fill(),o.restore()),o.beginPath(),o.arc(0,0,i,0,Math.PI*2),o.fillStyle=Hf,o.fill(),o.lineWidth=1.5,o.strokeStyle="rgba(246, 243, 230, 0.35)",o.stroke(),r.progress>0&&(o.beginPath(),o.arc(0,0,i,-Math.PI/2,-Math.PI/2+Math.PI*2*Ye(r.progress,0,1)),o.strokeStyle=zR,o.lineWidth=4,o.stroke()),r.kind==="drip")o.beginPath(),o.moveTo(0,-7.5),o.bezierCurveTo(3,-2.5,5.5,0,5.5,2.6),o.arc(0,2.6,5.5,0,Math.PI),o.bezierCurveTo(-5.5,0,-3,-2.5,0,-7.5),o.fillStyle=Gf,o.fill();else if(r.kind==="seed"){o.strokeStyle=Bf,o.lineWidth=1.5,o.lineCap="round",o.beginPath(),o.moveTo(0,7),o.lineTo(0,-1);for(let a=-2;a<=2;a+=1)o.moveTo(0,-1),o.lineTo(Math.sin(a*.52)*7.5,-1-Math.cos(a*.52)*7);o.stroke(),o.beginPath(),o.ellipse(0,6.5,1.8,3.2,0,0,Math.PI*2),o.fillStyle=qc,o.fill()}else{o.strokeStyle=Bf,o.lineWidth=2.2,o.lineCap="round",o.lineJoin="round",o.beginPath(),o.moveTo(-8,6),o.lineTo(5,6),o.quadraticCurveTo(8,5,7.5,-1),o.stroke(),o.beginPath();for(let a=0;a<=26;a+=1){const l=a*.36,c=.6+a*.19,u=-2+Math.cos(l)*c,h=-.4+Math.sin(l)*c;a===0?o.moveTo(u,h):o.lineTo(u,h)}o.strokeStyle=qc,o.lineWidth=1.8,o.stroke()}o.restore()}}const HR=[16777215,16769178,11127039,16762016,16777215,14221248];class GR{constructor(e,t,i,r){this.flowers=i,this.particles=r,this.butterflies=[],this.bees=[],this.seedIn=0,this.clock=0,this.step=new A,this.spot=new A,this.visiting=0;const s=CR(e),o=new ga(.3,.36).rotateX(-Math.PI/2).translate(.15,0,0);for(const m of HR){const x=new it({map:s,color:m,alphaTest:.5,side:Gt,roughness:.8,emissive:2236440,bumpMap:s,bumpScale:.3}),g=new Lt,d=new Pe(o,x),v=new Lt,y=new Pe(o,x);y.scale.x=-1,v.add(y);const M=new Pe(new Th(.018,.2,4,8).rotateX(Math.PI/2),new it({color:3352863,roughness:.9,bumpMap:s,bumpScale:.2}));d.castShadow=!0,y.castShadow=!0,g.add(d,v,M),g.position.set(0,14,16),t.add(g),this.butterflies.push({group:g,left:v,right:d,to:new A(0,14,16),rest:0,phase:Math.random()*6,here:!1,on:null})}const a=Un(e,55),l=new it({vertexColors:!0,roughness:1,bumpMap:a,bumpScale:2}),c=new it({color:15265522,transparent:!0,opacity:.45,roughness:.3,side:Gt,bumpMap:a,bumpScale:.1,depthWrite:!1}),u=[];for(const[m,x,g]of[[.07,.055,2760728],[.03,.07,14195232],[-.02,.078,2760728],[-.065,.066,14195232],[-.1,.045,15261900]])u.push(Ko(new Jt(x,10,8).scale(1,1,.75).translate(0,0,m),g));const h=Zo(u),f=m=>new Xl(.06,10).scale(1.5,.8,1).rotateX(-Math.PI/2).translate(m*.09,.07,0),p=Zo([f(1),f(-1)]);for(let m=0;m<3;m+=1){const x=new Lt,g=new Pe(h,l);g.castShadow=!0;const d=new Pe(p,c);x.add(g,d),x.position.set(m*4,13,14),x.visible=!1,t.add(x),this.bees.push({group:x,wings:d,to:new A(m*4,13,14),hover:0,phase:m*2.1})}}reset(){this.visiting=0,this.seedIn=0;for(const e of this.bees)e.group.position.set((Math.random()-.5)*20,13,14),e.group.visible=!1;for(const e of this.butterflies)e.group.position.set((Math.random()-.5)*30,14,16),e.to.copy(e.group.position),e.here=!1,e.rest=0,e.on=null}update(e,t,i,r,s,o,a,l,c){this.clock+=e,this.seedIn=Math.max(0,this.seedIn-e);const u=i>.15||t>.93?0:Math.min(this.butterflies.length,Math.floor(this.flowers.opened/10));this.visiting=0,this.butterflies.forEach((m,x)=>{const g=x<u;g!==m.here&&(m.here=g,m.rest=0,m.on=null,g||m.to.set((x-2.5)*6,15,18));const d=m.to.distanceTo(m.group.position);let v=.5+Math.sin(this.clock*17+m.phase)*.75;if(d<.12){if(v=.75+Math.sin(this.clock*1.6+m.phase)*.55,m.rest-=e,g&&m.rest<=0){m.on&&this.seedIn<=0&&c(m.on.u,m.on.v,m.group.position)&&(this.seedIn=ts.butterfly);const y=this.flowers.visit(this.spot);y&&(m.to.copy(this.spot),m.on=y),m.rest=3+Math.random()*6}}else{this.step.copy(m.to).sub(m.group.position),this.step.x+=Math.sin(this.clock*2.3+m.phase)*d*.45,this.step.y+=Math.cos(this.clock*3.1+m.phase)*d*.4,this.step.z+=.35*Math.min(2,d);const y=Math.min(2.6,.5+d*.9),M=Math.min(d,y*e);m.group.rotation.y=Math.atan2(this.step.x,this.step.z),d<.4&&this.step.copy(m.to).sub(m.group.position),m.group.position.addScaledVector(this.step.normalize(),M)}m.right.rotation.z=v,m.left.rotation.z=-v,m.group.visible=g||d>.2,g&&(this.visiting+=1)});const h=i>.15||t>.9?[]:l.filter(m=>m.kind==="harebell"&&m.grown);this.bees.forEach((m,x)=>{const g=x<h.length?h[x]:null;m.hover-=e,g?m.hover<=0&&(m.hover=1+Math.random()*1.6,m.to.copy(g.at),m.to.x+=(Math.random()-.5)*1.1,m.to.y+=.6+Math.random()*.75,m.to.z+=.25+Math.random()*.45):m.to.set(x*4-4,14,16);const d=m.to.distanceTo(m.group.position);g?m.group.visible=!0:d<1&&(m.group.visible=!1),this.step.copy(m.to).sub(m.group.position),d>.05&&(m.group.rotation.y=an(m.group.rotation.y,Math.atan2(this.step.x,this.step.z),5,e)),m.group.position.addScaledVector(this.step,Math.min(1,e*(d>3?.9:2.6))),m.group.position.y+=Math.sin(this.clock*5+m.phase)*.15*e,m.wings.rotation.z=Math.sin(this.clock*70+m.phase)*.35});const f=this.particles,p=(1-r)*(1-i);if(Math.random()<e*11*p&&f.emit({x:a.x+(Math.random()-.5)*16,y:Math.max(.4,a.y+(Math.random()-.5)*9),z:a.z-Math.random()*9,vx:.16,vy:.04,vz:.05,life:6,size:.035,r:.55,g:.5,b:.36,lift:.01}),i>.1)for(let m=0;m<7;m+=1){if(Math.random()>e*26*i)continue;const x=s+(Math.random()-.5)*14,g=Math.random()<.4?9.4+Math.random()*2.2:o+(Math.random()-.5)*7;bt(x,Math.max(.3,g),Fr(x,Math.max(.3,g))+.08,this.spot);for(let d=0;d<2;d+=1)f.emit({x:this.spot.x,y:this.spot.y,z:this.spot.z,vx:(Math.random()-.5)*1.1,vy:.9+Math.random()*.8,vz:Math.random()*.7,life:.3,size:.035,r:.5,g:.58,b:.62,lift:-8})}if(t>.9&&Math.random()<e*(9+l.length*2)*Math.min(1,(t-.9)*14)){const m=l.length>0&&Math.random()<.65?l[Math.floor(Math.random()*l.length)]:null;m?(this.spot.copy(m.at),this.spot.x+=(Math.random()-.5)*1.8,this.spot.y+=.3+Math.random()*1.3,this.spot.z+=.3+Math.random()*.9):bt(s+(Math.random()-.5)*18,1+Math.random()*8,.8+Math.random()*5,this.spot),f.emit({x:this.spot.x,y:this.spot.y,z:this.spot.z,vx:(Math.random()-.5)*.5,vy:.12,vz:(Math.random()-.5)*.5,life:3.5+Math.random()*2,size:.13,r:1.5,g:1.9,b:.45,lift:.02,drag:.1})}}}const t_=10;function VR(n,e,t){const{map:i,bump:r}=ER(n),s=di+1,o=new Float32Array(s*(pi+1)*3),a=new Float32Array(s*(pi+1)*2),l=[];for(let p=0;p<t_;p+=1)l.push([]);const c=new A;for(let p=0;p<=pi;p+=1)for(let m=0;m<=di;m+=1){const x=m/di*2*Ht-Ht,g=p/pi*ys,d=p*s+m;bt(x,g,Fr(x,g),c),o[d*3]=c.x,o[d*3+1]=c.y,o[d*3+2]=c.z,a[d*2]=m/di,a[d*2+1]=p/pi,m<di&&p<pi&&l[Math.floor(m/di*t_)].push(d,d+1,d+s,d+1,d+s+1,d+s)}const u=new Ct;u.setAttribute("position",new tn(o,3)),u.setAttribute("uv",new tn(a,2)),u.setIndex(l.flat()),u.computeVertexNormals();const h=new it({map:i,bumpMap:r,bumpScale:2.2,roughness:.93});h.onBeforeCompile=p=>{p.uniforms.uGrow=t.uGrow,p.uniforms.uFuzz=t.uFuzz,p.uniforms.uWet=t.uWet,p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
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
roughnessFactor = mix(mix(roughnessFactor, 1.0, mossy), 0.3, soaked);`)};const f=new zr;for(const p of l){const m=new Ct;for(const g of["position","normal","uv"])m.setAttribute(g,u.getAttribute(g));m.setIndex(p),f.makeEmpty();for(const g of p)f.expandByPoint(c.fromArray(o,g*3));m.boundingSphere=f.getBoundingSphere(new Es);const x=new Pe(m,h);x.castShadow=!0,x.receiveShadow=!0,e.add(x)}}const w1=new Ae(.05,.085,.018),E1=new Ae(.3,.55,.1);function WR(n,e,t){const i=Mi(n),r=new ai,s=new A,o=new A,a=new Ae;for(let l=0;l<e;l+=1){const c=l*2.4+i()*.5,u=Math.sqrt((l+.4)/e);s.set(Math.cos(c)*u*.15,-.05,Math.sin(c)*u*.15),o.set(Math.cos(c)*u*.95,1,Math.sin(c)*u*.95).normalize(),a.copy(E1).multiplyScalar(.75+i()*.5),$l(r,s,o,t*(1.05-u*.35)*(.8+i()*.4),.036,w1,a)}return r.build()}function T1(n){const e=Un(n,6,32);return new it({vertexColors:!0,bumpMap:e,bumpScale:.6,roughness:.82,side:Gt})}class XR{constructor(e,t,i,r){this.growth=r,this.patches=[],this.lookIn=0;const s=.175,o=Mi(77),a=[];for(let S=l0-.5;S<Qs+.45;S+=s)for(let L=-ii-.6;L<ii+.6;L+=s){const R=[L+(o()-.5)*s*1.3,S+(o()-.5)*s*1.3];ar.some(N=>Math.abs(R[0]-N.u)<.5&&Math.abs(R[1]-N.v)<.22)||a.push(R)}for(let S=a.length-1;S>0;S-=1){const L=Math.floor(o()*(S+1)),R=a[S];a[S]=a[L],a[L]=R}const l=WR(5,9,.225),c=T1(e);c.onBeforeCompile=S=>{S.uniforms.uGrow=i.uGrow,S.uniforms.uTime=i.uTime,S.uniforms.uHeart=i.uHeart,S.uniforms.uWet=i.uWet,S.uniforms.uRing=i.uRing,S.uniforms.uRingLight=i.uRingLight,S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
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
totalEmissiveRadiance += uRingLight * vRing;`)};const u=new xn(128,6,4,91),h=new vt,f=new $n,p=new $n,m=new A,x=new A,g=new A,d=new A,v=new Ae,y={height:0,body:0,tone:0,warm:0,hollow:!1},M=new A(0,1,0),T=16,E=3,_=[];for(let S=0;S<T*E;S+=1)_.push([]);for(const S of a){const L=Math.min(T-1,Math.max(0,Math.floor((S[0]+Ht)/(2*Ht)*T))),R=Math.min(E-1,Math.max(0,Math.floor(S[1]/(Qs+.5)*E)));_[R*T+L].push(S)}for(const S of _){if(S.length===0)continue;const L=new Ct;for(const D of["position","normal","color","uv"])L.setAttribute(D,l.getAttribute(D));L.setIndex(l.getIndex());const R=new Float32Array(S.length*3),N=new os(L,c,S.length);N.receiveShadow=!0,S.forEach(([D,F],P)=>{Yl(D,F,y),bt(D,F,Fr(D,F),m),Or(D,F,.1,x),x.y+=.22,x.normalize(),Ji(f,x,Mn(D,g)),f.multiply(p.setFromAxisAngle(M,o()*Math.PI*2));const U=.75+o()*.6+(1-y.body)*.25;d.set(U*1.15,U*(.7+o()*.6),U*1.15),N.setMatrixAt(P,h.compose(m,f,d));const W=u.at(D*.12,F*.12);v.setRGB(.5+W*.85,.82+(W-.5)*.45,.7+(1-W)*.7).multiplyScalar(.85+o()*.3),N.setColorAt(P,v),R[P*3]=(D+Ht)/(2*Ht),R[P*3+1]=F/ys,R[P*3+2]=.1+o()*.45}),L.setAttribute("aCell",new ju(R,3)),N.computeBoundingSphere(),N.visible=!1,t.add(N),this.patches.push({mesh:N,spots:S})}}update(e,t){if(this.lookIn-=e,this.lookIn>0)return;this.lookIn=.15;const i=t==="high"?1:t==="medium"?.72:.42;for(const r of this.patches)r.mesh.visible=r.spots.some(([s,o])=>this.growth.at(s,o)>.02),r.mesh.count=Math.floor(r.spots.length*i)}}const So=new A,n_=new A,i_=new A,r_=new Ae;function A1(n,e,t,i,r,s){const o=Mi(r),a=new ai;for(let l=0;l<t;l+=1){const c=l*2.39996,u=1-(l+.5)/t,h=Math.sqrt(1-u*u);So.set(Math.cos(c)*h,u,Math.sin(c)*h),!(s&&So.z>.12)&&(n_.set(So.x*n,So.y*e,So.z*n).multiplyScalar(.9),i_.copy(So).add(qR.set((o()-.5)*.7,.25+(o()-.5)*.4,(o()-.5)*.7)).normalize(),r_.copy(E1).multiplyScalar(.8+o()*.6+u*.35),$l(a,n_,i_,i*(.75+o()*.5),.034,w1,r_))}return a.build()}const qR=new A;function u0(n,e,t,i,r,s=11,o=.2){const a=new A(Math.sin(e),0,Math.cos(e)),l=new A(a.z,0,-a.x),c=new A,u=new A,h=new A;for(let f=1;f<=s;f+=1){const p=f/s;c.copy(a).multiplyScalar(t*p).setY(i*Math.sin(p*2.5)),u.set(0,1,0).addScaledVector(a,.3+p*.5).normalize();const m=t*.3*Math.sin(Math.PI*(.18+p*.8))+.02;for(const x of[-1,1])h.copy(l).multiplyScalar(x).addScaledVector(a,.45).normalize(),lr(n,c.clone(),h.clone(),u.clone(),m,m*o,.35,r,2)}}class YR{constructor(e,t){this.group=new Lt,this.body=new Lt,this.stalks=[],this.eyes=[],this.forward=new A(1,0,0),this.normal=new A(0,0,1),this.want=new A,this.clock=0,this.puff=0,this.blinkIn=3,this.pods=[],this.ripe=0;const i=T1(e);i.color.setRGB(1.3,1.2,.95),i.emissive.setRGB(.013,.024,.003),this.group.scale.setScalar(1.14);const r=new Pe(A1(.5,.42,330,.24,21,!1),i);r.castShadow=!0,r.receiveShadow=!0,this.body.add(r);const s=new Pe(Ko(new Jt(.47,20,12).scale(1,.84,1),new Ae(.06,.1,.02)),i);this.body.add(s);const o=new it({color:10766378,roughness:.5,bumpMap:Un(e,7),bumpScale:.4});this.cap=new it({color:14262858,roughness:.45,bumpMap:Un(e,8),bumpScale:.4,emissive:16752672,emissiveIntensity:0});const a=Mi(12);for(let u=0;u<7;u+=1){const h=new Lt,f=u*2.4,p=.08+.2*Math.sqrt(u/7);h.position.set(Math.cos(f)*p,.36,Math.sin(f)*p-.06);const m=.34+a()*.22,x=new Pe(new Wn(.008,.012,m,5).translate(0,m/2,0),o),g=new Pe(new Th(.03,.05,4,8).rotateX(.7),this.cap);g.position.set(0,m+.02,.02),this.pods.push(g),x.castShadow=!0,g.castShadow=!0,h.add(x,g),this.stalks.push(h),this.body.add(h)}const l=new Js({color:1054476,roughness:.16,clearcoat:1,clearcoatRoughness:.12,envMapIntensity:4,bumpMap:Un(e,9),bumpScale:.02}),c=new it({color:16777215,emissive:16777215,emissiveIntensity:.8});for(const u of[-1,1]){const h=new Pe(new Jt(.088,18,14),l);h.position.set(u*.16,.36,.45);const f=new Pe(new Jt(.02,8,6),c);f.position.set(.028,.04,.066),h.add(f),this.eyes.push(h),this.body.add(h)}this.group.add(this.body),t.add(this.group)}ripen(e){this.ripe=e}swell(e){this.puff=Math.min(1,this.puff+e)}update(e,t,i,r,s,o){this.clock+=e,bt(t,i,js(t,i)+.02,this.group.position),Or(t,i,.5,this.want),this.normal.lerp(this.want,1-Math.exp(-e*6)).normalize(),s>.05&&this.forward.lerp(r,1-Math.exp(-e*5)).normalize(),Ji(this.group.quaternion,this.normal,this.forward),this.puff=Math.max(0,this.puff-e*1.4);const a=Math.sin(this.clock*1.7)*.02,l=o?0:Math.sin(this.clock*7)*.05*Math.min(1,s),c=Math.sin(Math.min(1,this.puff)*Math.PI)*.16;this.body.scale.set(1+a-l*.6+c,1-a+l+c,1+a+l*.8+c),this.stalks.forEach((h,f)=>{h.rotation.x=-Math.min(1,s/3)*.32+Math.sin(this.clock*1.9+f)*.07,h.rotation.z=Math.cos(this.clock*1.5+f*1.7)*.08});const u=this.ripe>=1;this.cap.emissiveIntensity=an(this.cap.emissiveIntensity,u?o?.9:.85+Math.sin(this.clock*3.2)*.35:0,5,e);for(const h of this.pods)h.scale.setScalar(an(h.scale.x,u?1.9:.45+this.ripe*.85,6,e));this.blinkIn-=e,this.blinkIn<-.13&&(this.blinkIn=2.4+Math.random()*4);for(const h of this.eyes)h.scale.y=this.blinkIn<0?.12:1}}function $R(n,e){const t=new ai,i=new Ae(.16,.34,.07);for(let x=0;x<7;x+=1)u0(t,x/7*Math.PI*2+x%2*.3,1.15+x%3*.2,.5+x%2*.18,i);const r=t.build(),s=new it({vertexColors:!0,roughness:.7,side:Gt,bumpMap:Un(n,14,32),bumpScale:.5}),o=Mi(616),a=[],l={height:0,body:0,tone:0,warm:0,hollow:!1};for(let x=0;x<9e3&&a.length<34;x+=1){const g=(o()*2-1)*ii,d=.4+o()*8.2;Yl(g,d,l),!(l.body>.15||l.height>.1||Math.abs(g)<2&&d<5)&&(a.some(([v,y])=>Math.hypot(v-g,y-d)<2.4)||a.push([g,d,.45+o()*.5]))}const c=new os(r,s,a.length),u=new vt,h=new A,f=new A,p=new A,m=new $n;a.forEach(([x,g,d],v)=>{bt(x,g,Fr(x,g)+.04,h),Or(x,g,.5,f),f.y+=.5,Ji(m,f.normalize(),Mn(x,p)),u.compose(h,m,p.set(d,d,d)),c.setMatrixAt(v,u)}),c.castShadow=!0,c.receiveShadow=!0,e.add(c)}const KR=`
attribute float aSize;
attribute vec4 aColor;
uniform float uScale;
varying vec4 vColor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vColor = aColor;
  gl_PointSize = min(aSize * uScale / max(0.1, -mv.z), uScale * 0.05);
  gl_Position = projectionMatrix * mv;
}`,ZR=`
varying vec4 vColor;
void main() {
  float a = smoothstep(1.0, 0.0, length(gl_PointCoord - 0.5) * 2.0);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Oa=14;class JR{constructor(e,t){this.capacity=t,this.count=0,this.geometry=new Ct,this.uniforms={uScale:{value:600}},this.data=new Float32Array(t*Oa),this.position=new tn(new Float32Array(t*3),3).setUsage(vu),this.colour=new tn(new Float32Array(t*4),4).setUsage(vu),this.size=new tn(new Float32Array(t),1).setUsage(vu),this.geometry.setAttribute("position",this.position),this.geometry.setAttribute("aColor",this.colour),this.geometry.setAttribute("aSize",this.size),this.geometry.setDrawRange(0,0);const i=new In({vertexShader:KR,fragmentShader:ZR,uniforms:this.uniforms,blending:qu,depthWrite:!1,transparent:!0}),r=new _E(this.geometry,i);r.frustumCulled=!1,r.renderOrder=5,e.add(r)}emit(e){this.count>=this.capacity||(this.data.set([e.x,e.y,e.z,e.vx,e.vy,e.vz,e.life,e.life,e.size,e.r,e.g,e.b,e.lift??0,e.drag??0],this.count*Oa),this.count+=1)}burst(e,t,i,r,s,o,a,l,c,u,h=0){for(let f=0;f<r;f+=1){const p=Math.random()*Math.PI*2,m=Math.random()*2-1,x=Math.sqrt(1-m*m),g=s*(.35+Math.random()*.65);this.emit({x:e,y:t,z:i,vx:Math.cos(p)*x*g,vy:m*g,vz:Math.sin(p)*x*g,life:o*(.5+Math.random()*.5),size:a*(.6+Math.random()*.8),r:l,g:c,b:u,lift:h,drag:1.6})}}clear(){this.count=0}update(e,t,i){const r=this.data;let s=0;for(;s<this.count;){const o=s*Oa;if(r[o+6]-=e,r[o+6]<=0){this.count-=1,r.copyWithin(o,this.count*Oa,(this.count+1)*Oa);continue}const a=Math.max(0,1-r[o+13]*e);r[o+3]*=a,r[o+4]=r[o+4]*a+r[o+12]*e,r[o+5]*=a;for(let c=0;c<3;c+=1)r[o+c]+=r[o+3+c]*e;const l=r[o+6]/r[o+7];this.position.setXYZ(s,r[o],r[o+1],r[o+2]),this.colour.setXYZW(s,r[o+9],r[o+10],r[o+11],Math.min(1,l*2.5)*Math.min(1,(1-l)*6)),this.size.setX(s,r[o+8]),s+=1}this.geometry.setDrawRange(0,this.count),this.position.needsUpdate=!0,this.colour.needsUpdate=!0,this.size.needsUpdate=!0,this.uniforms.uScale.value=t/(2*Math.tan(i*Math.PI/360))}}const h0=new A(0,1,0);function QR(){const n=new ai,e=new Ae,t=new Ae(.16,.2,.05),i=new A,r=new A,s=new A;for(let o=0;o<10;o+=1){const a=o*2.39996,l=.85+o%4*.16,c=.5+o%3*.24;e.setRGB(.2+o%3*.06,.44+o%2*.08,.08),u0(n,a,l,c,e,17,.11),i.set(0,0,0);for(let u=1;u<=7;u+=1){const h=u/7;r.set(Math.sin(a)*l*h,c*Math.sin(h*2.5),Math.cos(a)*l*h),s.subVectors(r,i);const f=s.length();$l(n,i,s.normalize(),f*1.4,.014*(1.15-h),t,t),i.copy(r)}}return n.build()}function s_(n,e,t,i){const r=[[0,.16],[.16,.5],[.55,.62],[.85,.74],[1.12,1]],s=new A,o=new A,a=10;let l=[];r.forEach(([c,u],h)=>{const f=[];for(let p=0;p<=a;p+=1){const m=p/a*Math.PI*2,x=h===r.length-1&&p%2?.72:1;s.set(Math.cos(m),-.15,Math.sin(m)).normalize(),o.set(Math.cos(m)*u*t*.62,-c*t*x*1.15,Math.sin(m)*u*t*.62),o.x+=-o.y*i,o.add(e);const g=h/r.length;f.push(n.vertex(o,s,.2+g*.22,.2+g*.24,.78+g*.16,p/a,h/4))}if(h>0)for(let p=0;p<a;p+=1)n.triangle(l[p],f[p],f[p+1]),n.triangle(l[p],f[p+1],l[p+1]);l=f})}function jR(){const n=new ai,e=Mi(31),t=new Ae(.14,.3,.07),i=new A,r=new A,s=new A;for(let o=0;o<9;o+=1){const a=o*2.4,l=.72+e()*.55,c=.16+e()*.36;r.set(Math.cos(a)*.06,0,Math.sin(a)*.06);for(const[u,h]of[[.45,.6],[.8,.95],[1,1]]){s.set(Math.cos(a)*(.06+c*u*u),l*h,Math.sin(a)*(.06+c*u*u)),i.subVectors(s,r);const f=i.length();$l(n,r,i.normalize(),f*1.25,.014,t,t),r.copy(s)}s_(n,s,.2+e()*.07,Math.cos(a)*.25),o%2===0&&s_(n,s.clone().multiplyScalar(.74).add(new A(Math.sin(a)*.1,.04,Math.cos(a)*.1)),.15,0)}for(let o=0;o<12;o+=1){const a=o*2.4+.5;i.set(Math.cos(a),.7,Math.sin(a)).normalize(),lr(n,new A,i.clone(),h0,.34+e()*.12,.035,.5,t,3)}return n.build()}function eC(){const n=new ai,e=Mi(47),t=new A,i=new A,r=new Ae(.3,.16,.08),s=new Ae,o=new Ae(1,.72,.06);for(let a=0;a<15;a+=1){const l=a*2.39996,c=.13*Math.sqrt(a)+.02,u=.2+e()*.16,h=Math.cos(l)*c,f=Math.sin(l)*c;for(let p=0;p<16;p+=1){const m=p/16,x=p*2.39996;t.set(h,m*u,f),i.set(Math.cos(x),.5+m,Math.sin(x)).normalize(),s.setRGB(.16+m*.14,.36-m*.04,.07),$l(n,t,i,.115-m*.03,.028,s,s.clone().lerp(r,.25))}if(a%4!==3)for(let p=0;p<3;p+=1){const m=p*2.1+a,x=new A(h+Math.cos(m)*.06,u+.07+e()*.05,f+Math.sin(m)*.06);for(let g=0;g<5;g+=1){const d=g/5*Math.PI*2+a;i.set(Math.cos(d),.25,Math.sin(d)).normalize(),lr(n,x,i.clone(),h0,.1,.022,.1,o,2)}}}return n.build()}const Mu=n=>n<ei.low?"fern":n>ei.high?"stonecrop":"harebell";class tC{constructor(e,t,i,r){this.scene=t,this.growth=i,this.particles=r,this.list=[],this.spare=[],this.clock=0,this.n=new A,this.f=new A,this.tilt=new $n,this.axis=new A,this.shapes={fern:QR(),harebell:jR(),stonecrop:eC()},this.material=new it({vertexColors:!0,side:Gt,roughness:.62,bumpMap:Un(e,53,32),bumpScale:.4});for(let s=0;s<ei.most;s+=1){const o=new Lt,a=new Pe(this.shapes.fern,this.material);a.castShadow=!0,a.receiveShadow=!0,o.add(a),o.visible=!1,this.scene.add(o),this.spare.push({group:o,mesh:a})}}reset(){this.list.length=0;for(const e of this.spare)e.group.visible=!1}count(e){return this.list.filter(t=>t.kind===e&&t.grown).length}get full(){return this.list.length>=ei.most}room(e,t){for(const i of[1,1.25])for(const r of[2.2,.95,1.57,3,.15,-2.4,-.8]){const s=e+Math.cos(r)*i,o=t+Math.sin(r)*i;if(!(Math.abs(s)>ii||o<1||o>Qs||Mu(o)!==Mu(t))&&!(this.growth.at(s,o)<.45)&&!ar.some(a=>Math.abs(a.u-s)<1&&o>a.v-.9&&o<a.from+.4)&&!this.list.some(a=>Math.hypot(a.u-s,a.v-o)<ei.gap))return[s,o]}return null}hasRoom(e,t){return!this.full&&this.room(e,t)!==null}plant(e,t){if(this.full)return null;const i=this.room(e,t);if(!i)return null;const r=Mu(t),{group:s,mesh:o}=this.spare[this.list.length];o.geometry=this.shapes[r];const a=bt(i[0],i[1],Fr(i[0],i[1])+.02,new A);Or(i[0],i[1],.5,this.n),this.n.y+=r==="harebell"?1.1:.55,Ji(s.quaternion,this.n.normalize(),Mn(i[0],this.f)),s.position.copy(a),s.scale.setScalar(.05),s.visible=!0;const l={kind:r,u:i[0],v:i[1],at:a,group:s,age:0,size:.05,grown:!1,sowIn:1,sown:0,stir:1,rest:s.quaternion.clone()};return this.list.push(l),this.particles.burst(a.x,a.y+.2,a.z,26,1.5,1.2,.07,.8,1.1,.4,.2),l}fernNear(e,t,i){let r=null,s=i;for(const o of this.list){const a=Math.hypot(o.u-e,o.v-t);o.kind==="fern"&&o.grown&&a<s&&(s=a,r=o)}return r}update(e,t,i,r,s,o,a){this.clock+=e;for(const l of this.list){l.age=Math.min(1,l.age+e/ei.grow*(1+t)),l.size=an(l.size,.26+.74*lt(0,1,l.age),5,e);const c=Math.hypot(l.u-r,l.v-s)<1.3?1:0;l.stir=an(l.stir,c*.4,1.4,e);const u=1+Math.sin(l.stir*9)*.1*l.stir;l.group.scale.set(l.size/Math.sqrt(u),l.size*u,l.size/Math.sqrt(u));const h=Math.sin(this.clock*(1.1+i*2.2)+l.u*2)*(.035+i*.1+l.stir*.1)+i*.12;Mn(l.u,this.axis).cross(h0).negate(),l.group.quaternion.copy(this.tilt.setFromAxisAngle(this.axis,h)).multiply(l.rest),l.age<1&&this.growth.spread(l.u,l.v,.5+l.age*1.7),!l.grown&&l.age>=1&&(l.grown=!0,l.stir=1,this.particles.burst(l.at.x,l.at.y+.6,l.at.z,30,1.3,1.6,.07,1,1,.55,.3),o(l)),l.grown&&l.kind==="harebell"&&l.sown<ei.sown&&(l.sowIn-=e,l.sowIn<=0&&(l.sowIn=ei.sow,a(l)&&(l.sown+=1,l.stir=Math.max(l.stir,.5))))}}}const Yc=new A(0,1,0);function o_(n,e){const t=n.attributes.position,i=n.attributes.normal,r=new Float32Array(t.count*3),s=new Ae(.17,.115,.055),o=new Ae(.72,.17,.035),a=new Ae(.62,.57,.48),l=new Ae;for(let c=0;c<t.count;c+=1){const u=i.getZ(c)*.9-i.getY(c)*.45;l.copy(s).lerp(a,lt(.1,.5,-i.getY(c))),l.lerp(o,e?lt(.15,.4,u):lt(.35,.62,u)),l.toArray(r,c*3)}return n.setAttribute("color",new tn(r,3)),n}class nC{constructor(e,t,i,r){this.onSing=i,this.onLeave=r,this.mood="away",this.group=new Lt,this.head=new Lt,this.wings=[],this.body=new Lt,this.from=new A,this.to=new A,this.step=new A,this.face=new A(0,0,1),this.want=new A(0,0,1),this.age=0,this.clock=0,this.hopIn=1,this.hop=1,this.bow=0,this.bowTo=0,this.seen=-1,this.perch={u:0,v:0,atDrip:!1};const s=Un(e,54,32),o=new it({vertexColors:!0,roughness:.9,bumpMap:s,bumpScale:1.4}),a=new it({vertexColors:!0,roughness:.85,side:Gt,bumpMap:s,bumpScale:.6}),l=new it({color:2760986,roughness:.45,bumpMap:s,bumpScale:.3}),c=new Js({color:789e3,roughness:.15,clearcoat:1,bumpMap:s,bumpScale:.02}),u=(m,x,g)=>{const d=new Pe(x,g);return d.castShadow=!0,d.receiveShadow=!0,m.add(d),d};u(this.body,o_(ko(.3,4,.12,3).scale(.88,.9,1.2),!1).rotateX(-.45).translate(0,.44,0),o),this.head.position.set(0,.74,.2),u(this.head,o_(ko(.2,4,.06,5),!0),o),u(this.head,new Ah(.03,.14,8).rotateX(Math.PI/2).translate(0,-.01,.25),l);for(const m of[-1,1])u(this.head,new Jt(.032,12,10).translate(m*.13,.045,.135),c);this.body.add(this.head);const h=new Ae(.2,.135,.065),f=new ai;for(let m=-2;m<=2;m+=1)lr(f,new A(m*.025,.36,-.28),new A(m*.06,.05,-1).normalize(),Yc,.44,.045,.05,h,3);u(this.body,f.build(),a);for(const m of[-1,1]){const x=new Lt,g=new ai;for(let d=0;d<7;d+=1)lr(g,new A(0,0,.14-d*.045),new A(m*(1-d*.07),0,-.25-d*.16).normalize(),Yc,.52-d*.02,.06,.12,h,3);u(x,g.build(),a),x.position.set(m*.2,.55,.06),this.wings.push(x),this.body.add(x)}const p=new ai;for(const m of[-1,1]){lr(p,new A(m*.08,.24,-.02),new A(0,-1,.05).normalize(),new A(0,0,1),.25,.014,0,h,1);for(const x of[-.4,0,.4])lr(p,new A(m*.08,.008,-.01),new A(x,0,1).normalize(),Yc,.12,.012,0,h,1)}this.legs=u(this.group,p.build(),a),this.group.add(this.body),this.group.visible=!1,t.add(this.group)}reset(){this.mood="away",this.group.visible=!1,this.seen=-1}settleOn(e){this.perch=e,e.atDrip?(bt(e.u,e.v,.4,this.to),this.to.y+=.05):bt(e.u,Er+.5,.22,this.to),Gs(e.u,this.step),this.from.copy(this.to).addScaledVector(this.step,7).add(Mn(e.u,this.want).multiplyScalar(7)),this.from.y+=5}update(e,t,i,r){this.clock+=e,this.age+=e;const s=gR.findIndex(([l,c])=>t>=l&&t<c);if(this.mood==="away"){if(s<0||s===this.seen||i>.1)return;this.seen=s,this.settleOn(r()),this.mood="coming",this.age=0,this.group.visible=!0,this.group.position.copy(this.from)}const o=this.mood!=="here";if(o){const l=Ye(this.age/1.9,0,1),c=this.mood==="coming"?l*(2-l):l*l,u=this.mood==="coming"?this.from:this.to,h=this.mood==="coming"?this.to:this.from;if(this.step.copy(this.group.position),this.group.position.lerpVectors(u,h,c),this.group.position.y+=Math.sin(l*Math.PI)*.8,this.want.copy(this.group.position).sub(this.step).setY(0),this.want.lengthSq()>1e-7?this.want.normalize():this.want.copy(this.face),l>=1){if(this.mood==="going"){this.mood="away",this.group.visible=!1;return}this.mood="here",this.age=0,this.hopIn=1.2,Gs(this.perch.u,this.want),this.onSing(this.group.position)}}else{if(this.hopIn-=e,this.hopIn<=0){this.hopIn=1.1+Math.random()*1.8;const l=Math.random();l<.4?(this.hop=0,Gs(this.perch.u,this.want).addScaledVector(Mn(this.perch.u,this.step),(Math.random()-.5)*2.6).normalize()):l<.72&&this.perch.atDrip?this.bowTo=1:this.onSing(this.group.position)}this.hop=Math.min(1,this.hop+e*3.4),this.group.position.copy(this.to),this.group.position.y+=Math.sin(this.hop*Math.PI)*.16,this.bow>.95&&(this.bowTo=0),(s!==this.seen||i>.1)&&(this.mood="going",this.age=0,this.onLeave(this.perch,this.group.position))}this.bow=an(this.bow,o?0:this.bowTo,7,e),this.face.lerp(this.want,1-Math.exp(-e*9)).normalize(),Ji(this.group.quaternion,Yc,this.face),this.body.rotation.x=this.bow*.75+(o?.35:0)+Math.sin(this.clock*2.1)*.02,this.body.position.set(0,this.bow*.02,-this.bow*.18),this.head.rotation.set(Math.sin(this.clock*.9)*.12,o?0:Math.round(Math.sin(this.clock*.7)*1.6)*.42,0);const a=o?Math.sin(this.clock*34)*1.05:0;this.wings.forEach((l,c)=>{const u=c===0?-1:1;l.rotation.z=u*ot(-1.18,a,o?1:0),l.rotation.y=o?0:u*.95}),this.legs.visible=!o}}function iC(){const n=new ai,e=new A,t=new A,i=(s,o,a,l,c,u,h)=>{const f=new A().subVectors(o,s).normalize(),p=new A().crossVectors(f,Math.abs(f.y)>.9?new A(1,0,0):new A(0,1,0)).normalize(),m=new A().crossVectors(f,p);for(const x of[p,m]){t.copy(x).add(new A(0,1,0)).normalize();const g=n.vertex(e.copy(s).addScaledVector(x,-a),t,c,u,h,0,0),d=n.vertex(e.copy(s).addScaledVector(x,a),t,c,u,h,1,0),v=n.vertex(e.copy(o).addScaledVector(x,l),t,c,u,h,1,1),y=n.vertex(e.copy(o).addScaledVector(x,-l),t,c,u,h,0,1);n.triangle(g,d,v),n.triangle(g,v,y)}};i(new A(0,0,0),new A(0,.09,0),.008,.03,.3,.17,.07),i(new A(0,.09,0),new A(0,.16,0),.03,.006,.3,.17,.07);const r=new A(0,.34,0);i(new A(0,.15,0),r,.006,.006,.8,.78,.66);for(let s=0;s<26;s+=1){const o=s*2.39996,a=.1+s/26*.75,l=Math.sqrt(1-a*a);i(r,new A(Math.cos(o)*l*.24,.34+a*.2,Math.sin(o)*l*.24),.004,.009,.98,.97,.92)}return n.build()}class rC{constructor(e,t,i){this.particles=i,this.carried=0,this.spot=new A,this.nearU=0,this.nearV=0,this.list=[],this.clock=0,this.aim=new A,this.n=new A,this.q=new $n;const r=iC(),s=new it({vertexColors:!0,side:Gt,roughness:.8,bumpMap:Un(e,52),bumpScale:.2,emissive:16774876,emissiveIntensity:.16});for(let o=0;o<ts.lying+ts.carried+2;o+=1){const a=new Lt,l=new Pe(r,s);l.castShadow=!0,a.add(l),a.visible=!1,t.add(a),this.list.push({group:a,state:"gone",u:0,v:0,rest:new A,from:new A,age:0,size:1,slot:0,phase:o*1.7})}}reset(){this.carried=0;for(const e of this.list)e.state="gone",e.group.visible=!1}get lying(){return this.list.filter(e=>e.state==="falling"||e.state==="lying").length}drop(e,t,i){if(this.lying>=ts.lying)return!1;const r=this.list.find(s=>s.state==="gone");return r?(r.state="falling",r.u=Ye(e,-ii+.6,ii-.6),r.v=Ye(t,1.2,Qs-.4),r.age=0,r.size=1.35,bt(r.u,r.v,js(r.u,r.v)+.12,r.rest),i?r.from.copy(i):(Gs(r.u,this.n),r.from.copy(r.rest).addScaledVector(this.n,3).add(Mn(r.u,this.n).multiplyScalar(-4)),r.from.y+=3.4),r.group.visible=!0,!0):!1}gather(e,t){if(this.carried>=ts.carried)return!1;for(const i of this.list)if(!(i.state!=="lying"||Math.hypot(i.u-e,i.v-t)>ts.reach))return i.state="carried",i.slot=this.carried,i.age=0,i.from.copy(i.group.position),this.carried+=1,this.particles.burst(i.rest.x,i.rest.y+.2,i.rest.z,18,1.1,1.1,.07,1.1,1.05,.8,.4),!0;return!1}spend(){let e=null;for(const t of this.list)t.state==="carried"&&(!e||t.slot>e.slot)&&(e=t);return e?(e.state="gone",e.group.visible=!1,this.carried-=1,!0):!1}nearest(e,t){let i=1/0;for(const r of this.list){if(r.state!=="lying"&&r.state!=="falling")continue;const s=Math.hypot(r.u-e,r.v-t);s<i&&(i=s,this.spot.copy(r.rest),this.nearU=r.u,this.nearV=r.v)}return i}update(e,t){this.clock+=e;for(const i of this.list){if(i.state==="gone")continue;i.age+=e;const r=Math.sin(this.clock*1.7+i.phase);if(i.state==="falling"){const s=lt(0,1,i.age/4.2);i.group.position.lerpVectors(i.from,i.rest,s),i.group.position.y+=Math.sin(i.age*2.4)*.3*(1-s),i.group.rotation.set(Math.sin(i.age*1.9)*.4*(1-s),i.age,Math.cos(i.age*1.6)*.4*(1-s)),s>=1&&(i.state="lying")}else if(i.state==="lying")Or(i.u,i.v,.5,this.n).setY(this.n.y+.9).normalize(),Ji(this.q,this.n,Mn(i.u,this.aim)),i.group.quaternion.slerp(this.q,1-Math.exp(-e*4)),i.group.position.copy(i.rest),i.group.position.y+=.04+r*.035,Math.random()<e*1.4&&this.particles.emit({x:i.rest.x,y:i.rest.y+.42,z:i.rest.z,vx:0,vy:.25,vz:.05,life:1.1,size:.13,r:1.1,g:1.05,b:.75});else{const s=(i.slot-2)*.55;this.aim.set(Math.sin(s)*.3,.44,-Math.cos(s)*.24),t.localToWorld(this.aim);const o=lt(0,1,i.age/.55);i.group.position.lerpVectors(i.from,this.aim,o),i.group.position.y+=Math.sin(o*Math.PI)*.9,i.group.quaternion.slerp(t.quaternion,o),i.group.rotateZ(r*.02-s*.02),i.size=an(i.size,.85,4,e)}i.group.scale.setScalar(i.size)}}}const $c=[{t:0,zenith:5929128,horizon:15777700,sun:16757370,power:1.6,ground:4868672,fill:1},{t:.09,zenith:6263756,horizon:16767406,sun:16764824,power:3.4,ground:6052414,fill:1.1},{t:.28,zenith:5017558,horizon:13952750,sun:16773334,power:3.3,ground:6053696,fill:.95},{t:.55,zenith:4491474,horizon:14412010,sun:16773852,power:3.3,ground:6053696,fill:.9},{t:.78,zenith:5933762,horizon:16309422,sun:16764550,power:4.2,ground:6970940,fill:1.05},{t:.9,zenith:5925544,horizon:16295017,sun:16752722,power:4.2,ground:5917240,fill:.85},{t:.96,zenith:3951232,horizon:14057334,sun:16742984,power:0,ground:4604490,fill:1.15},{t:1,zenith:1845330,horizon:7169678,sun:11058416,power:1.5,ground:3094088,fill:1.1}],sC=`
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(position, 1.0);
  gl_Position = p.xyww;
}`,oC=`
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
}`,aC=`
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
}`,lC=`
varying float vFade;
uniform float uRain;
uniform vec3 uTint;
void main() {
  gl_FragColor = vec4(uTint, vFade * uRain * 0.34);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function cC(n){let e=0;for(const[t,i]of ha)e=Math.max(e,lt(t,t+5,n)*lt(i,i-6,n));return e}function uC(n){let e=0;for(const[t,i]of ha)e=Math.max(e,lt(t-fR,t+2,n)*lt(i+6,i-4,n));return e}function hC(n){let e=0;for(const[t,i]of dR)e=Math.max(e,lt(t,t+3,n)*lt(i,i-5,n));return e}class fC{constructor(e,t){this.kit=e,this.scene=t,this.horizon=new Ae,this.rain=0,this.cloud=0,this.gust=0,this.night=0,this.zenith=new Ae,this.sunColour=new Ae,this.ground=new Ae,this.grey=new Ae,this.uniforms={uZenith:{value:this.zenith},uHorizon:{value:this.horizon},uSunColor:{value:this.sunColour},uSun:{value:new A(1,0,0)},uMoon:{value:new A(-.42,.42,-.8).normalize()},uCloud:{value:0},uNight:{value:0},uBow:{value:0},uTime:{value:0}},this.rainUniforms={uTime:{value:0},uEye:{value:new A},uBox:{value:new A(18,15,18)},uRain:{value:0},uTint:{value:new Ae(.75,.82,.88)}},this.from=new A,this.dome=new Pe(new Jt(300,32,20),new In({uniforms:this.uniforms,vertexShader:sC,fragmentShader:oC,side:Nn,depthWrite:!1})),this.dome.frustumCulled=!1,this.dome.renderOrder=1,t.add(this.dome),t.fog=new Qu(16777215,.0075),this.sun=new Lp(16777215,3),this.sun.castShadow=!0;const i=e.quality==="high"?2048:1024;this.sun.shadow.mapSize.set(i,i),this.sun.shadow.camera.near=1,this.sun.shadow.camera.far=90,this.sun.shadow.camera.left=-15,this.sun.shadow.camera.right=15,this.sun.shadow.camera.top=15,this.sun.shadow.camera.bottom=-15,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.05,t.add(this.sun,this.sun.target),this.fill=new l1(16777215,4473924,1),t.add(this.fill);const r=1500,s=new Float32Array(r*6),o=new Float32Array(r*2);for(let l=0;l<r;l+=1){const c=[Math.random(),Math.random(),Math.random()];s.set(c,l*6),s.set(c,l*6+3),o[l*2+1]=1}const a=new Ct;a.setAttribute("position",new tn(new Float32Array(r*6),3)),a.setAttribute("aSeed",new tn(s,3)),a.setAttribute("aEnd",new tn(o,1)),this.streaks=new gE(a,new In({uniforms:this.rainUniforms,vertexShader:aC,fragmentShader:lC,transparent:!0,depthWrite:!1})),this.streaks.frustumCulled=!1,this.streaks.renderOrder=4,t.add(this.streaks),t.environment=this.reflections()}reflections(){const e=new Ym,t=new Jt(20,24,16),i=t.attributes.position,r=new Float32Array(i.count*3);for(let c=0;c<i.count;c+=1){const u=i.getY(c)/20,h=Ye(u,0,1),f=lt(.05,-.15,u);r[c*3]=ot(ot(.85,.32,h),.16,f),r[c*3+1]=ot(ot(.88,.5,h),.18,f),r[c*3+2]=ot(ot(.86,.85,h),.1,f)}t.setAttribute("color",new tn(r,3)),e.add(new Pe(t,new Il({side:Nn,vertexColors:!0})));const s=new Il;s.color.setRGB(9,8,6.4);const o=new Pe(new Jt(2.6,16,12),s);o.position.set(6,10,11),e.add(o);const a=new zl(this.kit.renderer),l=a.fromScene(e,.03).texture;return a.dispose(),l}update(e,t,i,r){let s=0;for(;s<$c.length-2&&e>=$c[s+1].t;)s+=1;const o=$c[s],a=$c[s+1],l=lt(0,1,(e-o.t)/(a.t-o.t));this.zenith.set(o.zenith).lerp(this.grey.set(a.zenith),l),this.horizon.set(o.horizon).lerp(this.grey.set(a.horizon),l),this.sunColour.set(o.sun).lerp(this.grey.set(a.sun),l),this.ground.set(o.ground).lerp(this.grey.set(a.ground),l),this.rain=cC(e*Rr),this.cloud=uC(e*Rr),this.gust=hC(e*Rr),this.night=lt(.945,1,e);const c=this.cloud*.8;this.grey.setRGB(.36,.41,.47).multiplyScalar(1-this.night*.7),this.zenith.lerp(this.grey,c*.7),this.grey.setRGB(.62,.67,.7).multiplyScalar(1-this.night*.7),this.horizon.lerp(this.grey,c*.75);const u=Ye((e+.035)/.995,0,1)*Math.PI,h=Math.max(.02,Math.sin(u))*.92,f=Math.sqrt(1-h*h);this.uniforms.uSun.value.set(Math.cos(u)*f,h,(.9+Math.sin(u)*.1)*f).normalize(),this.from.copy(this.uniforms.uSun.value),this.from.y=Math.max(.16,this.from.y),e>.96&&this.from.set(-.35,.75,.75),this.from.normalize(),this.sun.target.position.copy(i),this.sun.position.copy(i).addScaledVector(this.from,45),this.sun.color.copy(this.sunColour),this.sun.intensity=ot(o.power,a.power,l)*(1-this.cloud*.8),this.fill.color.copy(this.zenith).lerp(this.horizon,.45),this.fill.groundColor.copy(this.ground),this.fill.intensity=ot(o.fill,a.fill,l)*(1+this.cloud*.15),this.scene.environmentIntensity=ot(.36,.14,this.night)*(1-this.cloud*.25),this.scene.fog instanceof Qu&&(this.scene.fog.color.copy(this.horizon),this.scene.fog.density=ot(.0075,.013,Math.max(this.rain,lt(.16,0,e)*.8))),this.uniforms.uCloud.value=this.cloud,this.uniforms.uNight.value=this.night;const p=ha[ha.length-1],m=e*Rr;this.uniforms.uBow.value=lt(p[0]+8,p[0]+16,m)*lt(p[1]+18,p[1]+6,m),this.uniforms.uTime.value+=t,this.dome.position.copy(r.position),this.rainUniforms.uTime.value+=t,this.rainUniforms.uEye.value.copy(r.position),this.rainUniforms.uRain.value=this.rain,this.streaks.visible=this.rain>.01}}function dC(){const i=[],r=[],s=[];for(let a=0;a<=120;a+=1){const l=a/120,c=l*3.1*Math.PI*2,u=Math.exp((l-1)*2.75),h=.27*u,f=.215*u+.004,p=(1-u)*.2;for(let m=0;m<=16;m+=1){const x=m/16*Math.PI*2,g=h+Math.cos(x)*f;if(i.push(Math.sin(x)*f*.92+p,Math.cos(c)*g,Math.sin(c)*g),r.push(l*3.1*1.2,m/16),a<120&&m<16){const d=a*17+m;s.push(d,d+16+1,d+1,d+1,d+16+1,d+16+2)}}}const o=new Ct;return o.setAttribute("position",new Qe(i,3)),o.setAttribute("uv",new Qe(r,2)),o.setIndex(s),o.computeVertexNormals(),o}function pC(){const n=new Jt(1,28,16),e=n.attributes.position;for(let t=0;t<e.count;t+=1){const i=e.getX(t),r=e.getY(t),s=e.getZ(t),o=s<0?1+s*.75:1,a=Math.max(0,s-.45);e.setXYZ(t,i*.17*o*(1-a*.35),Math.max(-.02,r*.13*o+.07)+a*a*.75,s*.62)}return n.computeVertexNormals(),n}const mC=new A(0,-1,0);class gC{constructor(e,t,i){this.growth=i,this.group=new Lt,this.at=new A,this.u=Ua[0][0],this.v=Ua[0][1],this.mood="walking",this.sheltered=0,this.progress=0,this.soft=new Lt,this.horns=[],this.stop=1,this.timer=Hi.first,this.clock=0,this.tucked=0,this.forward=new A(1,0,0),this.normal=new A(0,0,1),this.heading=new A(1,0,0),this.scratch=new A,this.canopies=[],this.used=0;const r=Un(e,41,32),s=new Js({color:11112304,roughness:.42,clearcoat:.5,clearcoatRoughness:.35,bumpMap:r,bumpScale:1.6}),o=new it({color:1577485,roughness:.15,bumpMap:r,bumpScale:.02}),a=new Pe(pC(),s);a.castShadow=!0,a.receiveShadow=!0,this.soft.add(a);for(const[p,m,x,g]of[[.06,.24,.026,.5],[-.06,.24,.026,.5],[.05,.08,.014,1.5],[-.05,.08,.014,1.5]]){const d=new Lt,v=m<.1;d.position.set(p,v?.13:.27,v?.6:.55);const y=new Pe(new Wn(x*.55,x*.9,m,7).translate(0,m/2,0),s);y.castShadow=!0;const M=new Pe(new Jt(x,10,8).translate(0,m,0),v?s:o);d.add(y,M),d.rotation.set(g,0,-Math.sign(p)*.35),this.horns.push(d),this.soft.add(d)}this.shell=new Pe(dC(),new Js({map:RR(e),roughness:.38,clearcoat:.6,clearcoatRoughness:.3,bumpMap:r,bumpScale:.8,side:Gt})),this.shell.castShadow=!0,this.shell.receiveShadow=!0,this.shell.position.set(-.05,.46,-.12),this.shell.rotation.set(-.25,.15,.95),this.group.add(this.soft,this.shell),this.group.scale.setScalar(1.15),t.add(this.group);const l=new it({vertexColors:!0,roughness:.8,side:Gt,bumpMap:r,bumpScale:.5}),c=new ai,u=new Ae(.2,.42,.08);for(const p of[-1.15,-2,1.15,2,3.1,.35])u0(c,p,p===.35?.7:1.05,.42,u);const h=Zo([A1(1.05,1.15,760,.26,88,!0),c.build().translate(0,.95,-.35)]),f=Mi(4);for(let p=0;p<14;p+=1){const m=new Lt,x=new Pe(h,l);x.castShadow=!0,x.receiveShadow=!0,x.rotation.y=(f()-.5)*.3,m.add(x),m.visible=!1,t.add(m),this.canopies.push({mesh:m,size:0,goal:0})}}reset(){[this.u,this.v]=Ua[0],this.stop=1,this.mood="walking",this.timer=Hi.first,this.sheltered=0,this.progress=0,this.tucked=0,this.used=0;for(const e of this.canopies)e.size=0,e.goal=0,e.mesh.visible=!1}shelter(e,t){if(this.mood="napping",this.timer=e,this.progress=0,this.sheltered+=1,!t)return;const i=this.canopies[this.used%this.canopies.length];this.used+=1,i.size=0,i.goal=1;const r=this.v+.42;bt(this.u,r,js(this.u,r)-.1,i.mesh.position),Or(this.u,this.v,.5,this.scratch),Ji(i.mesh.quaternion,this.scratch,mC),i.mesh.scale.setScalar(.001),i.mesh.visible=!0}update(e,t,i){let r=!1;this.clock+=e,this.timer-=e;let s=0;if(this.mood==="walking"){const[c,u]=Ua[this.stop%Ua.length],h=c-this.u,f=u-this.v,p=Math.hypot(h,f);if(p<.2)this.stop+=1;else{const m=Ye(this.growth.at(this.u,this.v)*1.4,0,1);s=(Hi.stone+(Hi.moss-Hi.stone)*m)*(.75+.25*Math.sin(this.clock*3));const x=Math.sin(this.clock*.35)*.6,g=Math.atan2(f,h)+x*Math.min(1,p/3);this.u+=Math.cos(g)*s*e,this.v=Ye(this.v+Math.sin(g)*s*e,1,8.6),Mn(this.u,this.heading).multiplyScalar(Math.cos(g)),sh(this.u,this.v,this.scratch),this.heading.y+=Math.sin(g),this.heading.addScaledVector(this.scratch,-this.heading.dot(this.scratch)).normalize()}this.timer<=0&&(this.mood="wanting",this.timer=55)}else if(this.mood==="wanting"){if(i){const c=i.u-this.u,u=i.v-.45-this.v,h=Math.hypot(c,u);h<.35?r=!0:(s=Hi.moss*1.25*(.75+.25*Math.sin(this.clock*3)),this.u+=c/h*s*e,this.v=Ye(this.v+u/h*s*e,.5,8.6),Mn(this.u,this.heading).multiplyScalar(c/h),sh(this.u,this.v,this.scratch),this.heading.y+=u/h,this.heading.addScaledVector(this.scratch,-this.heading.dot(this.scratch)).normalize()),this.timer=Math.max(this.timer,5)}this.timer<=0&&!t&&(this.mood="resting",this.timer=12)}else this.timer<=0&&!(t&&this.mood==="napping")&&(this.mood="walking",this.timer=Hi.again,this.stop+=1);s>0&&(this.growth.dampen(this.u,this.v,.3),this.sheltered>0&&this.growth.spread(this.u,this.v,.75));const o=this.mood==="napping"||this.mood==="resting";this.tucked=an(this.tucked,o?1:this.mood==="wanting"?.3:0,2.2,e),this.forward.lerp(this.heading,1-Math.exp(-e*1.6)).normalize(),Or(this.u,this.v,.5,this.scratch),this.normal.lerp(this.scratch,1-Math.exp(-e*3)).normalize(),bt(this.u,this.v,js(this.u,this.v)+.03+this.growth.at(this.u,this.v)*.14,this.at),this.group.position.copy(this.at),Ji(this.group.quaternion,this.normal,this.forward);const a=Math.sin(this.clock*3)*.045*Math.min(1,s*3),l=1-this.tucked*.62;this.soft.scale.set(1-a,l,(1+a)*l),this.shell.position.y=.46-this.tucked*.1+Math.sin(this.clock*1.4)*.006,this.horns.forEach((c,u)=>{const h=Math.sin(this.clock*(.9+u*.13)+u*2);c.scale.y=Math.max(.1,1-this.tucked*.95+h*.06),c.rotation.x=(u<2?.45:1.4)+h*.12});for(const c of this.canopies)c.mesh.visible&&(c.size=an(c.size,c.goal,2.4,e),c.mesh.scale.setScalar(Math.max(.001,c.size)));return r}}class vC{constructor(e,t,i){this.growth=e,this.particles=t,this.onLand=i,this.ripe=Ds.start,this.landed=0,this.puffs=0,this.flying=[],this.patches=[],this.at=new A}reset(){this.ripe=Ds.start,this.landed=0,this.puffs=0,this.flying=[],this.patches=[]}puff(e,t,i,r,s,o){this.ripe=0,this.puffs+=1;const a=Math.atan2(r,i);for(let l=0;l<Ds.count;l+=1){const c=(2.3+l*1.35)*(1+s*.45),u=a+(l%2?1:-1)*(.1+Math.random()*.22);let h=e+Math.cos(u)*c,f=t+Math.sin(u)*c;if(o){const p=(l+1)/Ds.count;h=ot(h,ot(e,o.u,p),.85),f=ot(f,ot(t,o.v-.6,p),.85)}this.flying.push({fromU:e,fromV:t,toU:Ye(h,-ii+.4,ii-.4),toV:Ye(f,1.1,Qs-.4),age:0,time:.7+c*.16,sway:Math.random()*6})}}update(e,t,i){this.ripe=Math.min(1,this.ripe+e/Ds.ripen*t*i);for(const r of this.flying){r.age+=e;const s=Math.min(1,r.age/r.time),o=s*(2-s),a=ot(r.fromU,r.toU,o),l=ot(r.fromV,r.toV,o),c=js(a,l)+.35+Math.sin(s*Math.PI)*(1+Math.sin(r.sway+r.age*3)*.25);bt(a,l,c,this.at),this.particles.emit({x:this.at.x,y:this.at.y,z:this.at.z,vx:0,vy:0,vz:0,life:.1,size:.34,r:1.5,g:1.2,b:.35}),Math.random()<e*34&&this.particles.emit({x:this.at.x,y:this.at.y,z:this.at.z,vx:(Math.random()-.5)*.3,vy:.05,vz:(Math.random()-.5)*.3,life:.9,size:.09,r:.9,g:.85,b:.3,lift:.1}),s>=1&&(this.landed+=1,this.patches.push({u:a,v:l,age:0}),this.particles.burst(this.at.x,this.at.y,this.at.z,9,.9,.9,.07,.75,1,.35,.2),this.onLand(this.at))}this.flying=this.flying.filter(r=>r.age<r.time);for(const r of this.patches)r.age+=e,this.growth.spread(r.u,r.v,.3+Math.min(1,r.age/2.2)*(Ds.patch-.3));this.patches=this.patches.filter(r=>r.age<2.4)}}class _C{constructor(e){this.hud=e,this.left=0,this.weight=0,this.shown=0,this.queue=[]}clear(){this.left=0,this.weight=0,this.queue=[]}say(e,t,i=1){if(this.left<=.4||i>this.weight||i===0&&(this.weight===0||this.shown>2.2)){this.show(e,t,i);return}i!==0&&(this.queue.push({text:e,seconds:t,weight:i,waited:0}),this.queue.length>3&&this.queue.shift())}show(e,t,i){this.hud.say(e,t),this.left=t,this.weight=i,this.shown=0}update(e){this.left=Math.max(0,this.left-e),this.shown+=e;for(const i of this.queue)i.waited+=e;if(this.queue=this.queue.filter(i=>i.waited<14),this.left>0)return;const t=this.queue.shift();t?this.show(t.text,t.seconds,t.weight):this.weight=0}}const a_=1.22;class xC{constructor(e){this.camera=e,this.yaw=.55,this.distance=7.4,this.focus=new A,this.over=0,this.tilt=0,this.lead=1,this.quiet=9,this.near=7.4,this.at=new A,this.n=new A,this.along=new A,this.out=new A,this.look=new A}reset(e){this.yaw=e,this.tilt=0,this.lead=Math.sign(e)||1,this.quiet=9,this.over=0}turn(e,t){(e!==0||t!==0)&&(this.quiet=0),this.yaw=Ye(this.yaw+e,-a_,a_),this.tilt=Ye(this.tilt-t,-.6,.85)}update(e,t,i,r,s){this.quiet+=e,Math.abs(r)>.35&&(this.lead=Math.sign(r)),this.quiet>3&&Math.abs(r)>.2&&(this.yaw=an(this.yaw,this.lead*.62,.55,e)),sh(t,i,this.n),this.over=s?Ye(this.n.y,0,1):an(this.over,Ye(this.n.y,0,1),2.4,e),bt(t,i,js(t,i)+.45,this.at),s?this.focus.copy(this.at):this.focus.lerp(this.at,1-Math.exp(-e*5)),Mn(t,this.along),Gs(t,this.out);const o=this.distance*(this.camera.aspect<.8?1.3:1);this.near=s?o:an(this.near,o,1.5,e);const a=Ye(.1+this.over*.42+this.tilt,-.45,1.25),l=Math.cos(a)*this.near,c=Ye(-Math.sin(this.yaw)*l,-21-t,21-t),u=this.camera.position;u.copy(this.focus).addScaledVector(this.out,Math.max(1.8,Math.cos(this.yaw)*l)).addScaledVector(this.along,c),u.y=Math.max(1.5,this.focus.y+Math.sin(a)*this.near),this.look.copy(this.focus).addScaledVector(this.along,Math.sin(this.yaw)*1.5*Math.min(1,this.camera.aspect*.7)),this.look.y+=.55-this.over*.2,this.camera.lookAt(this.look)}}const yC={name:"HoldGlintsAndEdges",uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform sampler2D tDiffuse; varying vec2 vUv; void main() { float edge = smoothstep(0.34, 0.8, length((vUv - 0.5) * vec2(1.0, 1.08))); float foot = smoothstep(0.2, 0.02, vUv.y); gl_FragColor = clamp(texture2D(tDiffuse, vUv), 0.0, 5.0); gl_FragColor.rgb *= (1.0 - edge * 0.42) * (1.0 - foot * 0.4); }"},Vf={fern:{name:"a fern",up:"A fern takes root.",grown:"The fern is grown. It holds water to drink, and the snail will come to it for shelter."},harebell:{name:"harebells",up:"Harebells take root.",grown:"The harebells are out. They will set flowers in the moss around them."},stonecrop:{name:"stonecrop",up:"Stonecrop takes root.",grown:"The stonecrop is out. Your spores ripen faster now."}};function MC(n){const e=new Ym,t=new Ri(50,16/9,.1,700);n.renderer.toneMappingExposure=1.02;const i=new kR(ar),r={uGrow:{value:i.texture},uFuzz:{value:Un(n,3,32)},uTime:{value:0},uWet:{value:0},uHeart:{value:new Ut(0,0,0,1.7)},uRing:{value:new Ut(0,0,0,0)},uRingLight:{value:new Ae(0,0,0)}},s=new fC(n,e);VR(n,e,r);const o=new XR(n,e,r,i);$R(n,e);const a=OR(n,e),l=new JR(e,1200),c=new FR(n,e,i,r),u=new YR(n,e),h=new gC(n,e,i),f=new DR(n,e,l),p=new GR(n,e,c,l),m=new PR(n,e,l),x=new rC(n,e,l),g=new tC(n,e,i,l),d=yR(n),v=new BR(n),y=new xC(t),M=new _C(n.hud),T=new _R(n.hud);let E=Oo.u,_=Oo.v,S=0,L=0,R=0,N=0,D=xo.start,F=0,P=0,U=0,W=!1,B=0,X=!1,V=0,$=0,J=0;const pe=new Set;let Ne=0,ee=!1,ve=!1,be=0,Te="",Me=-1;const Fe=new Set,ut=new A,Be=new A,Ze=new A,We=new de,le={at:new A,kind:"snail",progress:0,strong:!0},_e={at:new A,kind:"seed",progress:0,strong:!0},ge=C=>{Ze.copy(C).sub(t.position);const Y=Ze.length();return Be.set(1,0,0).applyQuaternion(t.quaternion),{near:Ye(1.25-Y/19,0,1),side:Ze.dot(Be)/Math.max(1,Y)}},ue=new NR(n,e,i,l,(C,Y,fe)=>{const re=ge(Y);d.drip(C,re.near,re.side,fe)}),we=ue.list.map(C=>({at:C.pool,kind:"drip",progress:0,strong:!1})),ke=new vC(i,l,C=>{ge(C).near>.1&&d.play("land")}),Oe=new nC(n,e,C=>{const Y=ge(C);d.robin(Y.near,Y.side)},(C,Y)=>{C.atDrip&&x.drop(C.u+(E>C.u?1.5:-1.5),C.v+.5,Y)});let Ke=9;const tt=new Ae,je=(C,Y,fe,re)=>{Ke=0,tt.setRGB(C,Y,fe).multiplyScalar(re*(n.reducedMotion?.35:1)),r.uRing.value.set(u.group.position.x,u.group.position.y,u.group.position.z,.1)},H=C=>{Ke+=C;const Y=Ke/1.25;r.uRing.value.w=Y<1?.3+Ke*6.5:0,r.uRingLight.value.copy(tt).multiplyScalar(Y<1?(1-Y)*(1-Y):0)},Mt=C=>{u.swell(.18),d.play("no"),Ke>1&&je(.16,.18,.1,.5),M.say(C,3.5,0)},Xe=(C,Y,fe,re)=>C.device==="touch"?Y:C.device==="gamepad"?re:fe,nt=C=>Fe.has(C)?!1:(Fe.add(C),!0),Se=()=>{i.clear(),c.clear(),ue.reset(),f.reset(),h.reset(),p.reset(),l.clear(),x.reset(),g.reset(),ke.reset(),Oe.reset(),T.reset(),M.clear(),Fe.clear(),m.settle(),J=0,pe.clear(),$=0,V=0,X=!1,S=0,L=0,ve=!1,d.hum(0)},_t=()=>Math.round(i.area*Yr.area+c.opened*Yr.flower+ue.awake*Yr.drip+h.sheltered*Yr.shelter+f.found*Yr.find+J*Yr.plant+ke.landed*Yr.spore+T.met*Yr.aim),Ue=C=>{i.spread(C.u,C.v,2.3),d.play("grown"),ee&&nt(`grown ${C.kind}`)&&M.say(Vf[C.kind].grown,6)},Je=C=>{const Y=c.plant(C.u,C.v,2.1,s.rain>.35,V);return Y&&l.emit({x:Y.x,y:Y.y+.3,z:Y.z,vx:0,vy:.3,vz:.1,life:.9,size:.1,r:.7,g:.8,b:1.2}),Y!==null},I=(C,Y,fe)=>ee&&!g.full&&x.drop(C+.8,Y-.5,fe),w=()=>{let C={u:Ye(E+2.6,-ii,ii),v:0,atDrip:!1},Y=11;for(const fe of ue.list){const re=Math.hypot(fe.place.u-E,fe.place.v-_);fe.awake&&re<Y&&(Y=re,C={u:fe.place.u+.62,v:fe.place.v,atDrip:!0})}return C.atDrip&&nt("robin")&&M.say("A robin has come down to your pool. It leaves a seed when it goes.",5),C},O=(C,Y)=>{r.uTime.value+=C,o.update(C,n.quality),r.uWet.value=an(r.uWet.value,s.rain,s.rain>r.uWet.value?.6:.09,C),i.update(C,s.rain),s.rain>.35&&c.water(C),c.update(C,lt(.93,.985,N)),ue.update(C,s.rain),f.update(C);const fe=N>.86;h.update(C,fe,h.mood==="wanting"?g.fernNear(h.u,h.v,ei.snail):null)&&(h.shelter(Hi.nap,!1),d.play("shelter"),l.burst(h.at.x,h.at.y+.6,h.at.z,26,1.3,1.5,.06,1,.9,.5,.3),M.say(fe?"The snail has settled under your fern for the night.":"The snail has found your fern and tucked itself in.",5)),Mn(E,ut).multiplyScalar(S),sh(E,_,Be),Ze.set(Be.x,Be.y,Be.z).cross(Mn(E,ut)).normalize(),ut.multiplyScalar(S).addScaledVector(Ze,L).addScaledVector(Be,.25).normalize(),u.ripen(ke.ripe),u.update(C,E,_,ut,Y,n.reducedMotion),u.group.updateMatrixWorld(),r.uHeart.value.set(u.group.position.x,u.group.position.y,u.group.position.z,1.7),H(C),s.update(N,C,y.focus,t),m.update(C,(1-s.rain)*(1-s.cloud)*lt(.16,.3,N)*.05),x.update(C,u.group),g.update(C,s.rain,s.gust,E,_,Ue,Je);const re=(1-s.rain)*(1-s.cloud*.85)*(1-s.night)*lt(-.06,.1,N);ke.update(C,re*(_>ei.high?Ds.onTop:1),1+g.count("stonecrop")*ei.ripen),p.update(C,N,s.rain,s.night,E,_,t.position,g.list,I),a.update(C,s.night,.7+s.cloud*.9+s.gust*1.5,n.quality),s.gust>.1&&Math.random()<C*26*s.gust&&l.emit({x:t.position.x-9+Math.random()*12,y:t.position.y+(Math.random()-.4)*6,z:t.position.z-2-Math.random()*6,vx:4+Math.random()*2,vy:(Math.random()-.4)*.8,vz:-.3,life:2.6,size:.07,r:.9,g:.85,b:.62,lift:(Math.random()-.5)*.5}),d.update(C,{day:N,rain:s.rain,night:s.night,fullness:ue.awake/ar.length,spreading:F,gust:s.gust}),n.renderer.getDrawingBufferSize(We),l.update(C,We.y,t.fov)},K=()=>{Se(),E=1.4,_=4.6;for(const[C,Y,fe]of[[0,3,1.7],[1.4,4.6,1.9],[3.2,3.6,2.1],[5,3,1.9],[-1.8,4.4,1.5],[6.8,4.4,1.5],[2.6,6.4,1.6],[8.4,5.2,1.2],[-3.6,5.2,1.1]])i.spread(C,Y,fe);for(let C=0;C<200;C+=1)i.update(.05,0);for(let C=0;C<90;C+=1)c.plant(1+(Math.random()-.3)*8,4+(Math.random()-.5)*3.5,2,!0,C%2);for(const[C,Y]of[[4.2,5.2],[1.6,2.6]])g.plant(C,Y);for(let C=0;C<60;C+=1)g.update(.5,0,0,99,99,()=>{},()=>!1);N=.1,y.reset(.75),y.distance=7,y.update(0,E,_,0,!0)};let q=null,oe="";const ce=C=>{if(n.quality==="low"){C.render(e,t);return}C.getDrawingBufferSize(We),q||(q=new aR(C,new Yn(We.x,We.y,{type:qn,samples:n.quality==="high"?4:2})),q.setPixelRatio(1),q.addPass(new lR(e,t)),q.addPass(new M1(yC)),q.addPass(new ua(new de(We.x/2,We.y/2),.2,.6,1)),q.addPass(new uR));const Y=`${We.x}x${We.y}`;Y!==oe&&(oe=Y,q.setSize(We.x,We.y)),q.render()},te=C=>{R>5&&Ne<.6&&nt("move")&&M.say(Xe(C,"Drag the left side of the screen to creep. Drag the right side to look.","Creep with W A S D or the arrow keys. Look with the mouse.","Creep with the left stick. Look with the right."),6),R>9&&x.carried===0&&J===0&&nt("seed")&&M.say("A seed has blown in on the wind. Creep over it to pick it up.",5),ke.ripe>=1&&ke.puffs===0&&nt("ripe")&&M.say(`Your spore caps are ripe. ${Xe(C,"Tap Puff","Press Space","Press A")} and moss will start wherever a spore lands.`,7),!(M.left>0)&&(R>22&&nt("moss")?M.say("Moss moves fast through moss and slowly over bare stone. Sunlight ripens your spores.",6):ue.awake>0&&c.buds+c.opened===0&&s.rain<.2&&R>46&&nt("buds")?M.say(`${Xe(C,"Hold Bloom","Hold the left mouse button or F","Hold the right trigger")} to set buds. They open when it rains.`,6):W&&D<.02?(W=!1,M.say("You are dry, so you creep slowly. A drip, dew, a fern or a shower will put that right.",5)):s.gust>.5&&nt("gust")&&M.say("The wind is up. Spores fly further in it, and it brings seeds.",5))},ie=(C,Y)=>{const fe=T.update(C,Y);if(!fe)return;d.play("aim"),u.swell(1),je(.95,.7,.2,1.5);const re=u.group.position;l.burst(re.x,re.y+.5,re.z,50,2.4,1.9,.09,1.3,1,.4,.4),M.say(T.met===T.list.length?`${fe} That is all four.`:fe,5,2)},me=()=>{ve=!0,ee=!1,B=Math.max(B,_t()),d.hum(0),v.clear();const C=[];h.mood==="napping"&&C.push("the snail is asleep"),c.opened>0&&C.push("the flowers have folded"),J>0&&C.push("fireflies hang over what you planted");const Y=C.pop(),fe=C.length>0?`${C.join(", ")} and ${Y??""}`:Y??"",re=f.found===0?"":` You turned up ${f.found} lost ${f.found===1?"thing":"things"}.`;n.end({won:!0,title:"Dusk settles on the wall",reason:fe?`${fe.charAt(0).toUpperCase()}${fe.slice(1)}.${re}`:`The stone gives back the warmth of the day, and the wall is a little greener.${re}`,results:[{label:"Aims met",value:`${T.met}/${T.list.length}`},{label:"Moss cover",value:`${Math.round(i.share*100)}%`},{label:"Drips",value:`${ue.awake}/${ar.length}`},{label:"Flowers",value:String(c.opened)},{label:"Plants",value:String(J)},{label:"Snail naps",value:String(h.sheltered)}]})},k=C=>{const Y=m.drink(E,_);Y>0&&(D=Math.min(1,D+Y*yu.water),u.swell(.22),d.play("dew"),Ke>.5&&je(.25,.5,.6,.45)),g.fernNear(E,_,ei.drink)&&(D=Math.min(1,D+xo.drip*.6*C));const fe=ue.near(E,_);if(fe<0)return;const re=ue.list[fe];if(D=Math.min(1,D+xo.drip*C),re.awake||(re.drunk=Math.min(1,re.drunk+C/.9),re.drunk<1))return;ue.wake(fe),u.swell(1),je(.3,.85,1,1.3),d.play("wake"),l.burst(re.pool.x,re.pool.y+.3,re.pool.z,40,1.9,1.6,.06,.7,1,.75,-.6);const $e=ar.length-ue.awake;M.say($e===0?"Every drip on the wall runs into you now.":ue.awake===1?"The drip is yours, and moss will spread around it. There are more along the wall.":`Another drip. ${$e} still to find.`,5)},ae=(C,Y,fe,re)=>{if(P=Math.max(0,P-C),!Y||P>0)return;P=re?ir.every:ir.every*2.2;const $e=c.plant(E,_,ir.reach,re,V);$e?(u.swell(.25),Ke>.7&&je(.42,.62,.14,re?.55:.4),d.play(re?"bloom":"bud"),l.emit({x:$e.x,y:$e.y+.3,z:$e.z,vx:0,vy:.3,vz:.1,life:.9,size:.09,r:1,g:.95,b:.8})):fe&&Mt("The moss is full of flowers here. Creep on and bloom somewhere new.")},se=()=>{if(x.carried===0){Mt("You have no seed yet. The wind, the butterflies and the robin bring them.");return}const C=g.plant(E,_);if(!C){Mt(g.full?"The wall has all the plants it can hold.":"No room to root just here. Creep on a little.");return}x.spend(),J+=1,pe.add(C.kind),i.spread(C.u,C.v,1),u.swell(.9),je(.5,1,.25,1.2),d.play("plant"),nt(`up ${C.kind}`)&&M.say(Vf[C.kind].up,3)},Ee=()=>{if(ke.ripe<1){Mt(s.rain>.3?"Your spores wait for the sun to come back.":_>ei.high?"Your spores are still ripening.":"Your spores are still ripening. It goes quicker on top of the wall.");return}const C=Math.hypot(S,L)>.3,Y=C?S:Math.sin(y.yaw)>=0?1:-1,fe=C?L:.05,re=Math.hypot(Y,fe);let $e=null,dt=10.5;for(const At of ue.list){const kt=Math.hypot(At.place.u-E,At.place.v-_);At.awake||kt<2||kt>=dt||((At.place.u-E)*Y+(At.place.v-_)*fe)/(kt*re)<.55||(dt=kt,$e=At.place)}ke.puff(E,_,Y,fe,s.gust,$e),u.swell(1),je(1,.75,.2,1.2),d.play("puff");const St=u.group.position;l.burst(St.x,St.y+.7,St.z,46,2,1.3,.08,1.2,.95,.3,.3),nt("puffed")&&M.say("Away they go. Follow the new moss: it is a quick road.",4)},xe=(C,Y,fe)=>{const re=Math.hypot(h.u-E,h.v-_)<Hi.reach&&h.mood!=="napping";return re&&Y?(U=Math.min(1,U+C/Hi.hold),i.spread(h.u,h.v,.5+U*.9),U>=1&&(U=0,h.shelter(Hi.nap,!0),i.spread(h.u,h.v,1.9),u.swell(1),je(1,.75,.35,1.2),d.play("shelter"),l.burst(h.at.x,h.at.y+.6,h.at.z,34,1.5,1.6,.06,1,.9,.5,.3),M.say(N>.86?"The snail is in for the night.":h.sheltered===1?"The snail tucks in under your leaves. When it wanders on, moss will grow in its trail.":"The snail knows you now. It tucks straight in.",5))):U=Math.max(0,U-C*2),fe&&!re&&Mt(h.mood==="napping"?"The snail is already asleep.":"The snail is not close enough. The honey mark shows where it is."),d.hum(U),re},z=(C,Y,fe)=>{const re=N>.86;return h.mood==="wanting"&&Y?`${Xe(C,"Hold Shelter","Hold E","Hold X")} to cover the snail`:fe?`Raining: ${Xe(C,"hold Bloom","hold F","hold right trigger")}`:x.carried>0&&!g.full?g.hasRoom(E,_)?`${Xe(C,"Tap Plant","Press G","Left trigger")}: ${Vf[Mu(_)].name} here`:"Find room to plant your seed":h.mood==="wanting"&&(re||Math.hypot(h.u-E,h.v-_)<9)&&!g.fernNear(h.u,h.v,ei.snail)?"The snail wants shelter":ke.ripe>=1&&!re?`${Xe(C,"Tap Puff","Press Space","Press A")} to send spores`:ue.awake===0?"Creep to the drip":T.open("plants")&&x.nearest(E,_)<9?"Creep to the seed":T.open("drips")?"Spread to the next drip":re?"Rest as the light goes":T.open("flowers")?`${Xe(C,"Hold Bloom","Hold F","Hold right trigger")} to set buds`:T.open("plants")?"Look out for seeds":T.open("snail")?"Keep by the snail":"Spread, bloom, wander"},Q=(C,Y,fe)=>{R+=C,N=Ye(R/Rr,0,1),M.update(C),fe&&y.turn(Y.look.x,Y.look.y);const re=y.yaw*y.over,$e=Y.move.x*Math.cos(re)+Y.move.y*Math.sin(re),dt=Y.move.y*Math.cos(re)-Y.move.x*Math.sin(re),St=Math.min(1,Math.hypot($e,dt)),At=St>.05?i.at(E+$e/St*1.3,_+dt/St*1.3):1,kt=Ye((At-.35)*2.6,0,1),Sn=(D>.01?Vc.stone:Vc.dry)+s.rain*Vc.rain,Si=Sn+(Vc.moss-Sn)*kt;S=an(S,$e*Si,5,C),L=an(L,dt*Si,5,C),E=Ye(E+S*C,-ii,ii),_=Ye(_+L*C,l0,Qs);const Jn=Math.hypot(S,L);Ne+=Jn*C;const qt=i.spread(E,_,D>.01?1.12:.9);D=Ye(D-qt*xo.perArea+s.rain*xo.rain*C,0,1),D>.25&&(W=!0),F=an(F,Ye(Jn*(1-kt)/1.2,0,1),6,C);const nn=s.rain>.35;k(C),ae(C,Y.held("primary"),fe&&Y.pressed("primary"),nn),fe&&Y.pressed("secondary")&&se(),fe&&Y.pressed("jump")&&Ee();const Qn=xe(C,Y.held("use"),fe&&Y.pressed("use"));if($<ts.wind.length&&R>=ts.wind[$]){const Ni=$===0;$+=1,x.drop(Ni?2.6:E+(E>0?-1:1)*(3+Math.random()*2),Ni?3.7:Ye(_+(Math.random()-.5)*3,1.6,8),null)}x.gather(E,_)&&(u.swell(.7),je(.9,.9,.7,.8),d.play("gather"),nt("gathered")&&M.say("A seed to plant. Ferns come up low on the wall, harebells midway, stonecrop on top.",7));const On=f.look(E,_);if(On&&(u.swell(.8),je(1,.8,.35,.9),d.play("find"),M.say(On.place.line,5)),nn&&!X&&(d.play("rain"),M.say(`Rain. ${Xe(Y,"Hold Bloom","Hold the left mouse button or F","Hold the right trigger")} and move to open tiny flowers.`,6,2)),!nn&&X&&(V+=1,m.settle(),M.say(V===ha.length?"The last shower passes, with a rainbow behind it.":"The rain moves on and leaves dew on the stone.",4)),X=nn,N>.88&&nt("dusk")&&(d.play("dusk"),M.say(h.mood==="napping"?"The light is going. Stay where you like best.":"The light is going. The snail would like somewhere to sleep.",6,2)),N>.945&&J>0&&nt("fireflies")&&M.say("Fireflies are coming out over what you planted.",5),te(Y),y.update(C,E,_,Ye(S/2,-1,1),!1),O(C,Jn),Oe.update(C,R,s.rain,w),ie("drips",ue.awake),ie("flowers",c.opened),ie("plants",pe.size),ie("snail",h.sheltered),!fe)return;const kn=z(Y,Qn,nn);kn!==Te&&(Te=kn,n.hud.objective(kn)),n.hud.meter("water","Water",D),n.hud.meter("spores","Spores",ke.ripe),T.show(N,x.carried);const Qi=ue.list.map((Ni,wi)=>(we[wi].progress=Ni.awake?0:Ni.drunk,we[wi])).filter((Ni,wi)=>!ue.list[wi].awake).sort((Ni,wi)=>Ni.at.distanceToSquared(u.group.position)-wi.at.distanceToSquared(u.group.position)).slice(0,2);Qi.length>0&&(Qi[0].strong=!0),Qi.length>1&&(Qi[1].strong=!1),!g.full&&x.nearest(E,_)<14&&(_e.at.copy(x.spot),_e.at.y+=.35,Qi.unshift(_e)),le.at.copy(h.at),le.at.y+=.7,le.progress=U,le.strong=h.mood==="wanting"||Qn,v.draw(N,h.mood==="napping"?Qi:[le,...Qi],t)},he={scene:e,camera:t,render:ce,start(){Se(),E=Oo.u,_=Oo.v,R=0,N=0,D=xo.start,F=0,P=0,U=0,Ne=0,W=!0,B=0,Te="",Me=-1,Ke=9,ee=!0,r.uWet.value=0,i.spread(E,_,1.5);for(let C=0;C<60;C+=1)i.update(.05,0);y.distance=7.4,y.reset(.5),y.update(0,E,_,0,!0),M.say(`First light. ${ls.drips} drips, ${ls.flowers} flowers, ${ls.plants} kinds of plant and ${ls.snail} sleeps for the snail would make a good day. None of it is a must.`,7)},update(C,Y){if(!ee)return;const fe=performance.now()/1e3,re=Me<0?C:fe-Me;Me=fe;let $e=C>.0499&&re<1?Ye(re-C,0,.35):0;for(Q(C,Y,!0);$e>.01&&R<Rr;){const dt=Math.min(.05,$e);$e-=dt,Q(dt,Y,!1)}B=Math.max(B,_t()),R>=Rr&&me()},idle(C){be+=C,F=0,S=0,L=0,ve?y.distance=Math.min(12,y.distance+C*.35):(y.yaw=.75+Math.sin(be*.09)*.14,N=.1+Math.sin(be*.05)*.02),y.update(C,E,_,0,!1),O(C,0)},snapshot(){const C=x.nearest(E,_)<1/0;return{score:B,progress:N*(ee||ve?1:0),health:1,stats:{water:Math.round(D*100)/100,spores:Math.round(ke.ripe*100)/100,dripsReached:ue.awake,flowersOpened:c.opened,buds:c.buds,seedsCarried:x.carried,seedsLying:x.lying,planted:J,ferns:g.count("fern"),harebells:g.count("harebell"),stonecrops:g.count("stonecrop"),puffs:ke.puffs,sporesLanded:ke.landed,aimsMet:T.met,snailSheltered:h.sheltered,snailWants:h.mood==="wanting"?1:0,thingsFound:f.found,wallCovered:Math.round(i.share*1e3)/1e3,butterflies:p.visiting,robin:Oe.mood==="here"?1:0,raining:s.rain>.35?1:0,along:Math.round(E*100)/100,height:Math.round(_*100)/100,snailAlong:Math.round(h.u*100)/100,snailHeight:Math.round(h.v*100)/100,seedAlong:C?Math.round(x.nearU*100)/100:0,seedHeight:C?Math.round(x.nearV*100)/100:0,daySeconds:Math.round(R)}}}};return K(),he}const SC={title:"Moss",tagline:"One day on an old stone wall",briefing:"You are a patch of moss. Spread slowly toward the drips, bloom tiny flowers when it rains, plant the seeds that blow in, and shelter a snail. The day runs from dawn to dusk, and nothing can go wrong.",theme:{accent:"#a9d65c",ink:"#f6f3e6",surface:"#141a10"},actions:{primary:"Bloom",secondary:"Plant",jump:"Puff",use:"Shelter"},setup:MC},wC=["primary","secondary","jump","dash","use"],l_=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],c_={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},Kc={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},EC={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},Wf=56,TC=.16;class AC{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,Wf);this.stickVector={x:s/a*(l/Wf),y:-o/a*(l/Wf)};const c=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-c.left,y:this.stickOrigin.y-c.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var f,p;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const m of t)Kc[m]&&a.add(Kc[m]);for(const m of this.tapped)Kc[m]&&a.add(Kc[m]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let c=!1;for(const m of l){if(!m||!m.connected)continue;const x=T=>Math.abs(m.axes[T]??0)>TC?m.axes[T]:0,g=x(0),d=x(1),v=x(2),y=x(3);let M=g!==0||d!==0||v!==0||y!==0;i+=g,r-=d,s+=v*2.6*e,o-=y*1.8*e;for(const[T,E]of Object.entries(EC))(f=m.buttons[Number(T)])!=null&&f.pressed&&(a.add(E),M=!0);(p=m.buttons[9])!=null&&p.pressed&&(c=!0),M&&(this.device="gamepad")}c&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=c;const u=Math.hypot(i,r);u>1&&(i/=u,r/=u);const h=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*h,y:o*h*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const bC=[],Xf={items:bC},u_=Xf==null?void 0:Xf.items,f0=(Array.isArray(u_)?u_:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),RC=new Set(f0.map(n=>n.id)),h_=f0.some(n=>n.kind==="coin"),Zc={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},CC={low:1,medium:1.5,high:2},PC={low:1e6,medium:16e5,high:16e5},Fp=new Set,Bn=n=>(n&&Fp.size<4e3&&Fp.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...Fp],writable:!1,configurable:!1});function Le(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function LC(n,e){var xe;await eM();let t={...Zc},i={},r=0;try{const z=JSON.parse(Tn.loadSaved()||"{}");if(z&&typeof z=="object"){const Q=z.settings||{};t={volume:typeof Q.volume=="number"?Math.min(1,Math.max(0,Q.volume)):Zc.volume,sensitivity:typeof Q.sensitivity=="number"?Math.min(3,Math.max(.2,Q.sensitivity)):Zc.sensitivity,invertY:Q.invertY===!0,quality:["low","medium","high"].includes(Q.quality)?Q.quality:Zc.quality,reducedMotion:typeof Q.reducedMotion=="boolean"?Q.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},z.store&&typeof z.store=="object"&&(i=z.store),typeof z.best=="number"&&Number.isFinite(z.best)&&(r=Math.max(0,Math.floor(z.best)))}}catch{}const s=()=>Tn.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),c=Le("canvas",{id:"toki-view",tabindex:0}),u=Le("canvas",{id:"toki-hud-canvas"}),h=Le("div",{class:"toki-objective"}),f=Le("div",{class:"toki-meters"}),p=Le("div",{class:"toki-counters"}),m=Le("div",{class:"toki-say",role:"status"}),x=Le("div",{class:"toki-crosshair",hidden:!0}),g=Le("div",{class:"toki-say-room"},[m]),d=Le("div",{id:"toki-hud"},[h,f,p,g,x]),v=Le("div",{class:"toki-safe"}),y=Le("div",{class:"toki-stick",hidden:!0},[Le("div",{class:"toki-knob"})]),M=Le("div",{class:"toki-touch-buttons",hidden:!0}),T=Le("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>tt()}),E=Le("div",{id:"toki-screen",hidden:!0}),_=Le("div",{id:"toki-shell"},[c,u,d,y,M,T,E,v]);_.style.setProperty("--accent",n.theme.accent),_.style.setProperty("--ink",n.theme.ink),_.style.setProperty("--surface",n.theme.surface),e.replaceChildren(_),document.title=n.title;const S=new nR({canvas:c,antialias:t.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=t.quality!=="low",S.shadowMap.type=Ry,S.toneMapping=Eh,S.info.autoReset=!1;let L=1,R=0,N=!1;const D=()=>{const z=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),Q=Math.sqrt(PC[t.quality]/z),he=Math.min(window.devicePixelRatio||1,CC[t.quality],Q)*L;Math.abs(he-S.getPixelRatio())>.01&&S.setPixelRatio(he)};D();const F=new AudioContext,P=F.createGain(),U=F.createAnalyser();U.fftSize=512,P.gain.value=t.volume,P.connect(U),U.connect(F.destination);const W=new Float32Array(U.fftSize);let B=0;const X=new Map,V=new Map;let $=0,J=null,pe=!1;const Ne=[],ee=()=>{const z=_.getBoundingClientRect(),Q=e.clientWidth||1,he=e.clientHeight||1,C=On=>{const kn=On.getBoundingClientRect();return kn.width<1||kn.height<1?null:Object.freeze({left:Math.floor(kn.left-z.left),top:Math.floor(kn.top-z.top),right:Math.ceil(kn.right-z.left),bottom:Math.ceil(kn.bottom-z.top)})},Y=window.getComputedStyle(v),fe=On=>Math.max(0,Math.round(parseFloat(On)||0)),re=Object.freeze({top:fe(Y.paddingTop),right:fe(Y.paddingRight),bottom:fe(Y.paddingBottom),left:fe(Y.paddingLeft)}),$e=window.getComputedStyle(_).getPropertyValue("--toki-shape").trim(),dt=C(h),St=C(f),At=C(p),kt=C(g),Sn=C(M),Si=C(T);let Jn=re.left,qt=re.top,nn=Q-re.right,Qn=he-re.bottom;for(const On of[dt,Si,At,St,kt])On&&(On.top+On.bottom<he?qt=Math.max(qt,On.bottom):Qn=Math.min(Qn,On.top));return Sn&&Sn.top<Qn&&Sn.bottom>qt&&((Sn.left-Jn)*(Qn-qt)>=(nn-Jn)*(Sn.top-qt)?nn=Math.min(nn,Sn.left):Qn=Sn.top),nn=Math.max(Jn,nn),Qn=Math.max(qt,Qn),Object.freeze({width:Q,height:he,shape:$e==="upright"||$e==="short"?$e:"wide",touch:!T.hidden,inset:re,objective:dt,meters:St,counters:At,say:kt,actions:Sn,pause:Si,free:Object.freeze({left:Jn,top:qt,right:nn,bottom:Qn})})},ve={layout(){return J??(J=ee())},onLayout(z){typeof z=="function"&&Ne.length<8&&Ne.push(z)},objective(z){h.textContent!==z&&(J=null),h.textContent=Bn(z),h.hidden=!z},meter(z,Q,he){let C=X.get(z);if(he===null){C==null||C.row.remove(),X.delete(z),J=null;return}if(!C){J=null;const Y=Le("div",{class:"toki-meter-fill"}),fe=Le("div",{class:"toki-meter"},[Le("span",{text:Bn(Q)}),Le("div",{class:"toki-meter-track"},[Y])]);f.append(fe),C={row:fe,fill:Y},X.set(z,C)}C.fill.style.width=`${Math.round(Math.min(1,Math.max(0,he))*100)}%`},counter(z,Q,he){let C=V.get(z);if(he===null){C==null||C.row.remove(),V.delete(z),J=null;return}if(!C){J=null;const Y=Le("strong"),fe=Le("div",{class:"toki-counter"},[Le("span",{text:Bn(Q)}),Y]);p.append(fe),C={row:fe,value:Y},V.set(z,C)}C.value.textContent!==he&&((C.value.textContent||"").length!==he.length&&(J=null),C.value.textContent=Bn(he))},say(z,Q=4){m.textContent=Bn(z),m.hidden=!z,J=null,window.clearTimeout($),z&&($=window.setTimeout(()=>{m.hidden=!0,J=null},Q*1e3))},crosshair(z){x.hidden=!z},canvas:u},be=()=>{var z;ve.objective("");for(const Q of[...X.keys()])ve.meter(Q,"",null);for(const Q of[...V.keys()])ve.counter(Q,"",null);ve.say(""),ve.crosshair(!1),(z=u.getContext("2d"))==null||z.clearRect(0,0,u.width,u.height)};let Te=a?"preview":"title",Me=!1,Fe={title:"",reason:"",results:[],newBest:!1};const ut=(z,Q)=>typeof z=="string"||typeof z=="number"?String(z).replace(/\s+/g," ").trim().slice(0,Q):"",Be={renderer:S,audio:{ctx:F,out:P},hud:ve,owns:z=>RC.has(z)&&Tn.owns(z),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(z,Q){const he=document.createElement("canvas");return he.width=Math.max(1,Math.min(4096,Math.floor(z))),he.height=Math.max(1,Math.min(4096,Math.floor(Q))),he},end(z){if(Te!=="playing")return;Te="ended",Me=!!(z!=null&&z.won),We.releaseAll(),ge();const Q=Math.max(0,Math.floor(ue.snapshot().score||0)),he=(Array.isArray(z==null?void 0:z.results)?z.results:[]).slice(0,6).map(Y=>({label:ut(Y==null?void 0:Y.label,24),value:ut(Y==null?void 0:Y.value,24)})).filter(Y=>Y.label&&Y.value),C=Q>r;C&&(r=Q,s()),Fe={title:ut(z==null?void 0:z.title,40),reason:ut(z==null?void 0:z.reason,160),results:he,newBest:C},Tn.gameOver(Q,Me),K("ended")},store:{get:z=>i[z],set(z,Q){z.length>32||Object.keys(i).length>=16&&!(z in i)||(i[z]=typeof Q=="string"?Q.slice(0,120):Q,s())}}};if(a){const z=(o.get("preview")||"").split(",").filter(Boolean);Tn.setOwnedForPreview(z),d.hidden=!0;const Q=new Ym;Q.background=new Ae(1645345),Q.add(new l1(14673663,2105898,1.1));const he=new Lp(16777215,2.4);he.position.set(3,5,4),he.castShadow=!0,Q.add(he);const C=new Lp(10467327,1.2);C.position.set(-4,2,-3),Q.add(C);const Y=new Pe(new Xl(1.6,48),new it({color:2369070,roughness:.9}));Y.rotation.x=-Math.PI/2,Y.receiveShadow=!0,Q.add(Y);const fe=n.preview?n.preview(Be,z):new Lt,re=new zr().setFromObject(fe),$e=re.getSize(new A),dt=re.getCenter(new A),St=1.5/Math.max($e.x,$e.y,$e.z,.001),At=new Lt;fe.position.sub(dt),At.add(fe),At.scale.setScalar(St),At.position.y=$e.y*St/2+.02,Q.add(At);const kt=new Ri(38,1,.1,50);kt.position.set(2.1,1.5,2.6),kt.lookAt(0,.7,0);const Sn=()=>{const qt=e.clientWidth||1,nn=e.clientHeight||1;S.setSize(qt,nn,!1),kt.aspect=qt/nn,kt.updateProjectionMatrix()};new ResizeObserver(Sn).observe(e),Sn();let Si=0;const Jn=qt=>{l||(At.rotation.y=qt*6e-4),S.info.reset(),S.render(Q,kt),Si+=1,Tn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Si,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,look:jc,audioPeak:0,camera:[kt.position.x,kt.position.y,kt.position.z],yaw:0,pitch:0,device:"keyboard"}),Si===3&&Tn.ready(),window.requestAnimationFrame(Jn)};window.requestAnimationFrame(Jn);return}const Ze=wC.filter(z=>typeof n.actions[z]=="string"),We=new AC({surface:c,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{Te==="playing"?tt():Te==="paused"&&Xe==="pause"&&je()},onTouch:()=>{nt=!0,Se()},onStick:z=>{y.hidden=!z,z&&(y.style.left=`${z.x}px`,y.style.top=`${z.y}px`,y.firstElementChild.style.transform=`translate(${z.dx}px, ${z.dy}px)`)}});for(const z of Ze){const Q=Le("button",{type:"button",class:`toki-touch toki-touch-${z}`,text:Bn(n.actions[z])}),he=C=>Y=>{Y.preventDefault(),We.setTouchAction(z,C)};Q.addEventListener("pointerdown",he(!0));for(const C of["pointerup","pointercancel","pointerleave"])Q.addEventListener(C,he(!1));M.append(Q)}let le=!1;const _e=()=>{var z;if(We.device==="keyboard")try{const Q=c.requestPointerLock();(z=Q==null?void 0:Q.catch)==null||z.call(Q,()=>{})}catch{}},ge=()=>{document.pointerLockElement&&document.exitPointerLock(),le=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===c?le=!0:le&&Te==="playing"&&(le=!1,tt())}),document.addEventListener("visibilitychange",()=>{document.hidden&&Te==="playing"&&tt()}),c.addEventListener("pointerdown",z=>{window.focus(),Te==="playing"&&z.pointerType==="mouse"&&_e()});const ue=n.setup(Be),we={};for(const z of n.options||[])we[z.id]=((xe=z.choices[0])==null?void 0:xe.id)??"";let ke=0,Oe=0;const Ke=()=>{be(),We.releaseAll(),ue.start({...we}),ke=0,Oe=0,B=0,Te="playing",K(null),F.resume(),Tn.gameplayStart(),_e(),N=!1,R=0},tt=()=>{Te==="playing"&&(Te="paused",We.releaseAll(),ge(),F.suspend(),K("pause"))},je=()=>{Te==="paused"&&(Te="playing",K(null),F.resume(),_e())},H=()=>{be(),Te="title",F.resume(),K("title")};Tn.onPause(()=>tt()),Tn.onContinue(()=>{Te!=="ended"||Me||!h_||!ue.resume||(We.releaseAll(),ue.resume(),Te="playing",K(null),F.resume())}),window.addEventListener("keydown",z=>{z.code!=="Enter"||z.repeat||Xe!=="title"&&Xe!=="ended"&&Xe!=="pause"||(z.preventDefault(),Xe==="pause"?je():Ke())});const Mt=z=>{var Q;z&&(window.parent===window||(Q=navigator.userActivation)!=null&&Q.hasBeenActive)&&z.focus({preventScroll:!0})};let Xe=null,nt=!1;function Se(){const z=nt&&Xe===null;M.hidden===z&&(J=null,pe=!0),M.hidden=!z,T.hidden=!z}let _t="title";const Ue=(z,Q,he,C=!1)=>Le("button",{id:z,type:"button",class:C?"toki-button toki-primary":"toki-button",text:Q,onclick:he}),Je=(z,Q,he,C)=>Le("div",{class:"toki-field"},[Le("span",{class:"toki-label",text:z}),Le("div",{class:"toki-segmented",role:"group","aria-label":z},Q.map(Y=>Le("button",{type:"button",class:"toki-segment","aria-pressed":String(he()===Y.id),text:Y.label,onclick:()=>{C(Y.id),K(Xe)}})))]),I=(z,Q,he,C,Y,fe)=>{const re=Le("input",{type:"range",min:Q,max:he,step:C,value:Y,"aria-label":z,oninput:()=>{fe(Number(re.value)),s()}});return Le("label",{class:"toki-field"},[Le("span",{class:"toki-label",text:z}),re])},w=(z,Q,he)=>{const C=Le("input",{type:"checkbox","aria-label":z,oninput:()=>{he(C.checked),s()}});return C.checked=Q,Le("label",{class:"toki-field toki-toggle"},[Le("span",{class:"toki-label",text:z}),C])},O=()=>f0.length>0&&Tn.hasStore()?Ue("toki-store","Store",()=>Tn.openStore()):null;function K(z){if(Xe=z,Se(),E.hidden=z===null,E.dataset.screen=z??"",d.hidden=Te!=="playing"&&Te!=="paused",J=null,z===null){E.replaceChildren(),Mt(c);return}let Q;if(z==="title")Q=Le("div",{class:"toki-panel toki-title"},[Le("h1",{text:Bn(n.title)}),Le("p",{class:"toki-tagline",text:Bn(n.tagline)}),Le("p",{class:"toki-briefing",text:Bn(n.briefing)}),...(n.options||[]).map(he=>Je(Bn(he.label),he.choices.map(C=>({id:C.id,label:Bn(C.label)})),()=>we[he.id],C=>{we[he.id]=C})),Le("div",{class:"toki-row"},[Ue("toki-play","Play",Ke,!0),O(),Ue("toki-settings","Settings",()=>{_t="title",K("settings")}),Ue("toki-controls","Controls",()=>{_t="title",K("controls")})])]);else if(z==="pause")Q=Le("div",{class:"toki-panel"},[Le("h2",{text:"Paused"}),Le("div",{class:"toki-column"},[Ue("toki-resume","Resume",je,!0),O(),Ue("toki-settings","Settings",()=>{_t="pause",K("settings")}),Ue("toki-controls","Controls",()=>{_t="pause",K("controls")}),Ue("toki-restart","Restart",Ke),Ue("toki-title","Quit to title",H)])]);else if(z==="ended"){const he=Math.max(0,Math.floor(ue.snapshot().score||0)),C=Y=>Y.toLocaleString("en-US");Q=Le("div",{class:`toki-panel toki-ended ${Me?"toki-won":"toki-lost"}`},[Le("p",{class:"toki-tagline",text:Me?"Run complete":"Run over"}),Le("h2",{text:Bn(Fe.title)||(Me?"You made it":"Not this time")}),Fe.reason?Le("p",{class:"toki-briefing",text:Bn(Fe.reason)}):null,Le("div",{class:"toki-scoreline"},[Le("div",{class:"toki-score"},[Le("span",{class:"toki-label",text:"Score"}),Le("strong",{text:C(he)})]),Le("div",{class:"toki-score toki-best"},[Le("span",{class:"toki-label",text:Fe.newBest?"New best":"Best"}),Le("strong",{text:C(Math.max(r,he))})])]),Fe.results.length?Le("dl",{class:"toki-results"},Fe.results.flatMap(Y=>[Le("dt",{text:Bn(Y.label)}),Le("dd",{text:Bn(Y.value)})])):null,Le("div",{class:"toki-row"},[Ue("toki-again","Play again",Ke,!0),!Me&&h_&&ue.resume&&Tn.hasContinue()?Ue("toki-continue","Continue",()=>Tn.offerContinue()):null,O(),Ue("toki-title","Title",H)])])}else if(z==="settings")Q=Le("div",{class:"toki-panel"},[Le("h2",{text:"Settings"}),I("Volume",0,1,.05,t.volume,he=>{t.volume=he,P.gain.value=he}),I("Look sensitivity",.2,3,.1,t.sensitivity,he=>{t.sensitivity=he}),w("Invert look up and down",t.invertY,he=>{t.invertY=he}),Je("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,he=>{t.quality=he,S.shadowMap.enabled=he!=="low",L=1,N=!1,R=0,D(),s()}),w("Reduce motion",t.reducedMotion,he=>{t.reducedMotion=he}),Le("div",{class:"toki-row"},[Ue("toki-back","Back",()=>K(_t),!0)])]);else{const he=[["Move",l_[0][1],"Left stick"],["Look",l_[1][1],"Right stick"],...Ze.map(C=>[n.actions[C],c_[C].keyboard,c_[C].controller]),["Pause","Esc or P","Start"]];Q=Le("div",{class:"toki-panel"},[Le("h2",{text:"Controls"}),Le("table",{class:"toki-table"},[Le("thead",{},[Le("tr",{},[Le("th",{text:""}),Le("th",{text:"Keyboard and mouse"}),Le("th",{text:"Controller"})])]),Le("tbody",{},he.map(([C,Y,fe])=>Le("tr",{},[Le("th",{text:C}),Le("td",{text:Y}),Le("td",{text:fe})])))]),Le("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Le("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Le("div",{class:"toki-row"},[Ue("toki-back","Back",()=>K(_t),!0)])])}E.replaceChildren(Q),E.scrollTop=0,Mt(Q.querySelector(".toki-primary"))}const q=()=>{var he;const z=e.clientWidth||1,Q=e.clientHeight||1;D(),S.setSize(z,Q,!1),ue.camera.aspect=z/Q,ue.camera.updateProjectionMatrix(),u.width=z,u.height=Q,J=null,pe=!0,(he=ue.resize)==null||he.call(ue,z,Q)};new ResizeObserver(q).observe(e),q();const oe=new A,ce=new A;let te=jc;const ie=()=>{const z=ue.scene,Q={...jc,environment:z.environment!==null,fog:z.fog!==null,post:typeof ue.render=="function"};return z.traverseVisible(he=>{if(he instanceof r0){Q.lights+=1,he.castShadow&&(Q.shadowLights+=1);return}if(!(he instanceof Pe))return;Q.meshes+=1,he.castShadow&&(Q.casters+=1);const C=Array.isArray(he.material)?he.material[0]:he.material;C&&(C instanceof it?(Q.lit+=1,(C.map||C.bumpMap||C.normalMap||C.roughnessMap)&&(Q.textured+=1),(C.bumpMap||C.normalMap)&&(Q.relief+=1),(Q.environment||C.envMap)&&(Q.reflecting+=1)):C instanceof tT||C instanceof eT||C instanceof pv?(Q.lit+=1,(C.map||C.bumpMap||C.normalMap)&&(Q.textured+=1),(C.bumpMap||C.normalMap)&&(Q.relief+=1),!(C instanceof pv)&&C.envMap&&(Q.reflecting+=1)):C instanceof Il?Q.unlit+=1:Q.custom+=1)}),Q},me=[];let k=performance.now(),ae=0,se=0;const Ee=z=>{var dt;const Q=(z-k)/1e3;k=z;const he=Math.min(Math.max(Q,0),1/20);if(se+=1,pe){pe=!1;const St=ve.layout();for(const At of Ne)At(St)}Te==="playing"?(We.beginFrame(he),ue.update(he,We),ke+=1,Oe+=he):(Te==="title"||Te==="ended")&&((dt=ue.idle)==null||dt.call(ue,he)),S.info.reset(),ue.render?ue.render(S):S.render(ue.scene,ue.camera);const C=Q>.25;Te!=="paused"&&!C&&(me.push(Q),me.length>90&&me.shift());const Y=me.reduce((St,At)=>St+At,0)/Math.max(1,me.length),fe=Y>0?1/Y:0;if(se%6===0&&F.state==="running"){U.getFloatTimeDomainData(W);let St=0;for(let At=0;At<W.length;At+=1)St+=W[At]*W[At];B=Math.max(B,Math.sqrt(St/W.length))}if(C)ae=0;else if(Te!=="paused"&&me.length>=45&&!N){if(R>0)fe<R*1.1&&(N=!0,L=1,D(),me.length=0),R=0,ae=0;else if(ae=fe<50?ae+Q:0,ae>1.5&&L>.5){const St=L===1;St&&(R=fe),L=Math.max(.5,L*(St?.7:.85)),D(),ae=0,me.length=0}}(se===2||se%60===0)&&(te=ie());const re=ue.snapshot();ue.camera.getWorldPosition(ce),ue.camera.getWorldDirection(oe);const $e={phase:Te,score:Math.max(0,Math.floor(re.score||0)),progress:Math.min(1,Math.max(0,re.progress||0)),health:Math.min(1,Math.max(0,re.health??1)),stats:re.stats||{},tick:ke,runSeconds:Oe,fps:fe,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,look:te,audioPeak:B,camera:[ce.x,ce.y,ce.z],yaw:Math.atan2(oe.x,oe.z),pitch:Math.asin(Math.max(-1,Math.min(1,oe.y))),device:We.device};Tn.report($e),se===2&&Tn.ready(),window.requestAnimationFrame(Ee)};K("title"),window.requestAnimationFrame(Ee)}function IC(){const n=$a.useRef(null),e=$a.useRef(!1);return $a.useEffect(()=>{e.current||!n.current||(e.current=!0,LC(SC,n.current))},[]),w_.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}by(document.getElementById("root")).render(w_.jsx(IC,{}));
