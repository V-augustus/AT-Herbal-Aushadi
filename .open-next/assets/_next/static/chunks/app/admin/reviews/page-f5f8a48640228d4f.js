(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[160],{2284:(e,t,a)=>{"use strict";a.r(t),a.d(t,{default:()=>c});var s=a(5155),r=a(2115),i=a(8688),o=a(7181),n=a(8434),d=a(8500),l=a.n(d);function c(){let[e,t]=(0,r.useState)([]),[a,d]=(0,r.useState)(!0),c=async()=>{t(await (0,i.zu)()),d(!1)};(0,r.useEffect)(()=>{c()},[]);let u=async e=>{await (0,i.Io)(e),n.Ay.success("Review approved"),c()},p=async e=>{confirm("Delete this review permanently?")&&(await (0,i.Wr)(e),n.Ay.success("Review deleted"),c())};return(0,s.jsx)("div",{className:"min-h-screen bg-green-950 px-4 pt-4 pb-8",children:(0,s.jsxs)("div",{className:"max-w-lg mx-auto",children:[(0,s.jsxs)("div",{className:"flex items-center gap-3 mb-4",children:[(0,s.jsx)(l(),{href:"/admin",className:"text-green-400 text-sm",children:"← Back"}),(0,s.jsxs)("h1",{className:"text-white text-xl font-bold",children:["Reviews (",e.length,")"]})]}),a?(0,s.jsx)("div",{className:"text-white text-center py-8",children:"Loading..."}):(0,s.jsx)("div",{className:"space-y-4",children:e.map(e=>(0,s.jsx)(o.ReviewCard,{...e,isAdmin:!0,onApprove:u,onDelete:p},e.id))})]})})}},3229:(e,t,a)=>{Promise.resolve().then(a.bind(a,2284))},5772:(e,t,a)=>{"use strict";a.d(t,{default:()=>r.a});var s=a(7651),r=a.n(s)},7181:(e,t,a)=>{"use strict";a.d(t,{ReviewCard:()=>i});var s=a(5155),r=a(5772);function i({id:e,userName:t,rating:a,reviewText:o,beforeImageUrl:n,afterImageUrl:d,isAdmin:l,onDelete:c,onApprove:u,status:p}){return(0,s.jsxs)("div",{className:"bg-black/50 border border-green-800/40 rounded-2xl p-4 space-y-3",children:[(0,s.jsxs)("div",{className:"flex items-center justify-between",children:[(0,s.jsxs)("div",{children:[(0,s.jsx)("div",{className:"text-white font-bold text-sm",children:t}),(0,s.jsx)("div",{className:"flex gap-0.5 mt-0.5",children:[1,2,3,4,5].map(e=>(0,s.jsx)("span",{className:`text-base ${e<=a?"text-yellow-400":"text-gray-600"}`,children:"★"},e))})]}),l&&p&&(0,s.jsx)("span",{className:`text-xs px-2 py-0.5 rounded-full font-medium ${"approved"===p?"bg-green-800 text-green-200":"pending"===p?"bg-yellow-800 text-yellow-200":"bg-red-900 text-red-200"}`,children:p})]}),(0,s.jsx)("p",{className:"text-green-200 text-sm leading-relaxed",children:o}),(n||d)&&(0,s.jsxs)("div",{className:"flex gap-2",children:[n&&(0,s.jsxs)("div",{className:"flex-1",children:[(0,s.jsx)("p",{className:"text-xs text-gray-400 mb-1 font-medium",children:"Before"}),(0,s.jsx)(r.default,{src:n,alt:"Before using product",width:150,height:150,className:"w-full h-28 object-cover rounded-xl"})]}),d&&(0,s.jsxs)("div",{className:"flex-1",children:[(0,s.jsx)("p",{className:"text-xs text-gray-400 mb-1 font-medium",children:"After"}),(0,s.jsx)(r.default,{src:d,alt:"After using product",width:150,height:150,className:"w-full h-28 object-cover rounded-xl"})]})]}),l&&e&&(0,s.jsxs)("div",{className:"flex gap-2 pt-1 border-t border-green-900/40",children:["pending"===p&&u&&(0,s.jsx)("button",{onClick:()=>u(e),className:"flex-1 bg-green-700 text-white text-xs py-2 rounded-lg font-bold hover:bg-green-600 transition",children:"✓ Approve"}),c&&(0,s.jsx)("button",{onClick:()=>c(e),className:"flex-1 bg-red-800 text-white text-xs py-2 rounded-lg font-bold hover:bg-red-700 transition",children:"Delete"})]})]})}},7651:(e,t,a)=>{"use strict";Object.defineProperty(t,"__esModule",{value:!0});var s={default:function(){return c},getImageProps:function(){return l}};for(var r in s)Object.defineProperty(t,r,{enumerable:!0,get:s[r]});let i=a(3623),o=a(5413),n=a(8437),d=i._(a(6095));function l(e){let{props:t}=(0,o.getImgProps)(e,{defaultLoader:d.default,imgConf:{deviceSizes:[640,750,828,1080,1200,1920,2048,3840],imageSizes:[32,48,64,96,128,256,384],qualities:[75],path:"/_next/image",loader:"default",dangerouslyAllowSVG:!1,unoptimized:!0}});for(let[e,a]of Object.entries(t))void 0===a&&delete t[e];return{props:t}}let c=n.Image},8434:(e,t,a)=>{"use strict";let s,r;a.d(t,{Toaster:()=>ee,Ay:()=>et});var i,o=a(2115);let n={data:""},d=/(?:([\u0080-\uFFFF\w-%@]+) *:? *([^{;]+?);|([^;}{]*?) *{)|(}\s*)/g,l=/\/\*[^]*?\*\/|  +/g,c=/\n+/g,u=(e,t)=>{let a="",s="",r="";for(let i in e){let o=e[i];"@"==i[0]?"i"==i[1]?a=i+" "+o+";":s+="f"==i[1]?u(o,i):i+"{"+u(o,"k"==i[1]?"":t)+"}":"object"==typeof o?s+=u(o,t?t.replace(/([^,])+/g,e=>i.replace(/([^,]*:\S+\([^)]*\))|([^,])+/g,t=>/&/.test(t)?t.replace(/&/g,e):e?e+" "+t:t)):i):null!=o&&(i="-"==i[1]?i:i.replace(/[A-Z]/g,"-$&").toLowerCase(),r+=u.p?u.p(i,o):i+":"+o+";")}return a+(t&&r?t+"{"+r+"}":r)+s},p={},m=e=>{if("object"==typeof e){let t="";for(let a in e)t+=a+m(e[a]);return t}return e};function f(e){let t,a,s=this||{},r=e.call?e(s.p):e;return((e,t,a,s,r)=>{var i;let o=m(e),n=p[o]||(p[o]=(e=>{let t=0,a=11;for(;t<e.length;)a=101*a+e.charCodeAt(t++)>>>0;return"go"+a})(o));if(!p[n]){let t=o!==e?e:(e=>{let t,a,s=[{}];for(;t=d.exec(e.replace(l,""));)t[4]?s.shift():t[3]?(a=t[3].replace(c," ").trim(),s.unshift(s[0][a]=s[0][a]||{})):s[0][t[1]]=t[2].replace(c," ").trim();return s[0]})(e);p[n]=u(r?{["@keyframes "+n]:t}:t,a?"":"."+n)}let f=a&&p.g;return a&&(p.g=p[n]),i=p[n],f?t.data=t.data.replace(f,i):-1===t.data.indexOf(i)&&(t.data=s?i+t.data:t.data+i),n})(r.unshift?r.raw?(t=[].slice.call(arguments,1),a=s.p,r.reduce((e,s,r)=>{let i=t[r];if(i&&i.call){let e=i(a),t=e&&e.props&&e.props.className||/^go/.test(e)&&e;i=t?"."+t:e&&"object"==typeof e?e.props?"":u(e,""):!1===e?"":e}return e+s+(null==i?"":i)},"")):r.reduce((e,t)=>Object.assign(e,t&&t.call?t(s.p):t),{}):r,(e=>{if("object"==typeof window){let t=(e?e.querySelector("#_goober"):window._goober)||Object.assign(document.createElement("style"),{innerHTML:" ",id:"_goober"});return t.nonce=window.__nonce__,t.parentNode||(e||document.head).appendChild(t),t.firstChild}return e||n})(s.target),s.g,s.o,s.k)}f.bind({g:1});let g,b,y,h=f.bind({k:1});function x(e,t){let a=this||{};return function(){let s=arguments;function r(i,o){let n=Object.assign({},i),d=n.className||r.className;a.p=Object.assign({theme:b&&b()},n),a.o=/go\d/.test(d),n.className=f.apply(a,s)+(d?" "+d:""),t&&(n.ref=o);let l=e;return e[0]&&(l=n.as||e,delete n.as),y&&l[0]&&y(n),g(l,n)}return t?t(r):r}}var v=(e,t)=>"function"==typeof e?e(t):e,w=(s=0,()=>(++s).toString()),j=()=>{if(void 0===r&&"u">typeof window){let e=matchMedia("(prefers-reduced-motion: reduce)");r=!e||e.matches}return r},N="default",A=(e,t)=>{let{toastLimit:a}=e.settings;switch(t.type){case 0:return{...e,toasts:[t.toast,...e.toasts].slice(0,a)};case 1:return{...e,toasts:e.toasts.map(e=>e.id===t.toast.id?{...e,...t.toast}:e)};case 2:let{toast:s}=t;return A(e,{type:+!!e.toasts.find(e=>e.id===s.id),toast:s});case 3:let{toastId:r}=t;return{...e,toasts:e.toasts.map(e=>e.id===r||void 0===r?{...e,dismissed:!0,visible:!1}:e)};case 4:return void 0===t.toastId?{...e,toasts:[]}:{...e,toasts:e.toasts.filter(e=>e.id!==t.toastId)};case 5:return{...e,pausedAt:t.time};case 6:let i=t.time-(e.pausedAt||0);return{...e,pausedAt:void 0,toasts:e.toasts.map(e=>({...e,pauseDuration:e.pauseDuration+i}))}}},k=[],C={toasts:[],pausedAt:void 0,settings:{toastLimit:20}},E={},O=(e,t=N)=>{E[t]=A(E[t]||C,e),k.forEach(([e,a])=>{e===t&&a(E[t])})},$=e=>Object.keys(E).forEach(t=>O(e,t)),D=(e=N)=>t=>{O(t,e)},I={blank:4e3,error:4e3,success:2e3,loading:1/0,custom:4e3},_=e=>(t,a)=>{let s,r=((e,t="blank",a)=>({createdAt:Date.now(),visible:!0,dismissed:!1,type:t,ariaProps:{role:"status","aria-live":"polite"},message:e,pauseDuration:0,...a,id:(null==a?void 0:a.id)||w()}))(t,e,a);return D(r.toasterId||(s=r.id,Object.keys(E).find(e=>E[e].toasts.some(e=>e.id===s))))({type:2,toast:r}),r.id},P=(e,t)=>_("blank")(e,t);P.error=_("error"),P.success=_("success"),P.loading=_("loading"),P.custom=_("custom"),P.dismiss=(e,t)=>{let a={type:3,toastId:e};t?D(t)(a):$(a)},P.dismissAll=e=>P.dismiss(void 0,e),P.remove=(e,t)=>{let a={type:4,toastId:e};t?D(t)(a):$(a)},P.removeAll=e=>P.remove(void 0,e),P.promise=(e,t,a)=>{let s=P.loading(t.loading,{...a,...null==a?void 0:a.loading});return"function"==typeof e&&(e=e()),e.then(e=>{let r=t.success?v(t.success,e):void 0;return r?P.success(r,{id:s,...a,...null==a?void 0:a.success}):P.dismiss(s),e}).catch(e=>{let r=t.error?v(t.error,e):void 0;r?P.error(r,{id:s,...a,...null==a?void 0:a.error}):P.dismiss(s)}),e};var S=1e3,z=h`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
 transform: scale(1) rotate(45deg);
  opacity: 1;
}`,H=h`
from {
  transform: scale(0);
  opacity: 0;
}
to {
  transform: scale(1);
  opacity: 1;
}`,M=h`
from {
  transform: scale(0) rotate(90deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(90deg);
	opacity: 1;
}`,G=x("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#ff4b4b"};
  position: relative;
  transform: rotate(45deg);

  animation: ${z} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;

  &:after,
  &:before {
    content: '';
    animation: ${H} 0.15s ease-out forwards;
    animation-delay: 150ms;
    position: absolute;
    border-radius: 3px;
    opacity: 0;
    background: ${e=>e.secondary||"#fff"};
    bottom: 9px;
    left: 4px;
    height: 2px;
    width: 12px;
  }

  &:before {
    animation: ${M} 0.15s ease-out forwards;
    animation-delay: 180ms;
    transform: rotate(90deg);
  }
`,J=h`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,R=x("div")`
  width: 12px;
  height: 12px;
  box-sizing: border-box;
  border: 2px solid;
  border-radius: 100%;
  border-color: ${e=>e.secondary||"#e0e0e0"};
  border-right-color: ${e=>e.primary||"#616161"};
  animation: ${J} 1s linear infinite;
`,T=h`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(45deg);
	opacity: 1;
}`,B=h`
0% {
	height: 0;
	width: 0;
	opacity: 0;
}
40% {
  height: 0;
	width: 6px;
	opacity: 1;
}
100% {
  opacity: 1;
  height: 10px;
}`,L=x("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#61d345"};
  position: relative;
  transform: rotate(45deg);

  animation: ${T} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;
  &:after {
    content: '';
    box-sizing: border-box;
    animation: ${B} 0.2s ease-out forwards;
    opacity: 0;
    animation-delay: 200ms;
    position: absolute;
    border-right: 2px solid;
    border-bottom: 2px solid;
    border-color: ${e=>e.secondary||"#fff"};
    bottom: 6px;
    left: 6px;
    height: 10px;
    width: 6px;
  }
`,U=x("div")`
  position: absolute;
`,Z=x("div")`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 20px;
  min-height: 20px;
`,q=h`
from {
  transform: scale(0.6);
  opacity: 0.4;
}
to {
  transform: scale(1);
  opacity: 1;
}`,F=x("div")`
  position: relative;
  transform: scale(0.6);
  opacity: 0.4;
  min-width: 20px;
  animation: ${q} 0.3s 0.12s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
`,V=({toast:e})=>{let{icon:t,type:a,iconTheme:s}=e;return void 0!==t?"string"==typeof t?o.createElement(F,null,t):t:"blank"===a?null:o.createElement(Z,null,o.createElement(R,{...s}),"loading"!==a&&o.createElement(U,null,"error"===a?o.createElement(G,{...s}):o.createElement(L,{...s})))},K=x("div")`
  display: flex;
  align-items: center;
  background: #fff;
  color: #363636;
  line-height: 1.3;
  will-change: transform;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1), 0 3px 3px rgba(0, 0, 0, 0.05);
  max-width: 350px;
  pointer-events: auto;
  padding: 8px 10px;
  border-radius: 8px;
`,W=x("div")`
  display: flex;
  justify-content: center;
  margin: 4px 10px;
  color: inherit;
  flex: 1 1 auto;
  white-space: pre-line;
`,Y=o.memo(({toast:e,position:t,style:a,children:s})=>{let r=e.height?((e,t)=>{let a=e.includes("top")?1:-1,[s,r]=j()?["0%{opacity:0;} 100%{opacity:1;}","0%{opacity:1;} 100%{opacity:0;}"]:[`
0% {transform: translate3d(0,${-200*a}%,0) scale(.6); opacity:.5;}
100% {transform: translate3d(0,0,0) scale(1); opacity:1;}
`,`
0% {transform: translate3d(0,0,-1px) scale(1); opacity:1;}
100% {transform: translate3d(0,${-150*a}%,-1px) scale(.6); opacity:0;}
`];return{animation:t?`${h(s)} 0.35s cubic-bezier(.21,1.02,.73,1) forwards`:`${h(r)} 0.4s forwards cubic-bezier(.06,.71,.55,1)`}})(e.position||t||"top-center",e.visible):{opacity:0},i=o.createElement(V,{toast:e}),n=o.createElement(W,{...e.ariaProps},v(e.message,e));return o.createElement(K,{className:e.className,style:{...r,...a,...e.style}},"function"==typeof s?s({icon:i,message:n}):o.createElement(o.Fragment,null,i,n))});i=o.createElement,u.p=void 0,g=i,b=void 0,y=void 0;var Q=({id:e,className:t,style:a,onHeightUpdate:s,children:r})=>{let i=o.useCallback(t=>{if(t){let a=()=>{s(e,t.getBoundingClientRect().height)};a(),new MutationObserver(a).observe(t,{subtree:!0,childList:!0,characterData:!0})}},[e,s]);return o.createElement("div",{ref:i,className:t,style:a},r)},X=f`
  z-index: 9999;
  > * {
    pointer-events: auto;
  }
`,ee=({reverseOrder:e,position:t="top-center",toastOptions:a,gutter:s,children:r,toasterId:i,containerStyle:n,containerClassName:d})=>{let{toasts:l,handlers:c}=((e,t="default")=>{let{toasts:a,pausedAt:s}=((e={},t=N)=>{let[a,s]=(0,o.useState)(E[t]||C),r=(0,o.useRef)(E[t]);(0,o.useEffect)(()=>(r.current!==E[t]&&s(E[t]),k.push([t,s]),()=>{let e=k.findIndex(([e])=>e===t);e>-1&&k.splice(e,1)}),[t]);let i=a.toasts.map(t=>{var a,s,r;return{...e,...e[t.type],...t,removeDelay:t.removeDelay||(null==(a=e[t.type])?void 0:a.removeDelay)||(null==e?void 0:e.removeDelay),duration:t.duration||(null==(s=e[t.type])?void 0:s.duration)||(null==e?void 0:e.duration)||I[t.type],style:{...e.style,...null==(r=e[t.type])?void 0:r.style,...t.style}}});return{...a,toasts:i}})(e,t),r=(0,o.useRef)(new Map).current,i=(0,o.useCallback)((e,t=S)=>{if(r.has(e))return;let a=setTimeout(()=>{r.delete(e),n({type:4,toastId:e})},t);r.set(e,a)},[]);(0,o.useEffect)(()=>{if(s)return;let e=Date.now(),r=a.map(a=>{if(a.duration===1/0)return;let s=(a.duration||0)+a.pauseDuration-(e-a.createdAt);if(s<0){a.visible&&P.dismiss(a.id);return}return setTimeout(()=>P.dismiss(a.id,t),s)});return()=>{r.forEach(e=>e&&clearTimeout(e))}},[a,s,t]);let n=(0,o.useCallback)(D(t),[t]),d=(0,o.useCallback)(()=>{n({type:5,time:Date.now()})},[n]),l=(0,o.useCallback)((e,t)=>{n({type:1,toast:{id:e,height:t}})},[n]),c=(0,o.useCallback)(()=>{s&&n({type:6,time:Date.now()})},[s,n]),u=(0,o.useCallback)((e,t)=>{let{reverseOrder:s=!1,gutter:r=8,defaultPosition:i}=t||{},o=a.filter(t=>(t.position||i)===(e.position||i)&&t.height),n=o.findIndex(t=>t.id===e.id),d=o.filter((e,t)=>t<n&&e.visible).length;return o.filter(e=>e.visible).slice(...s?[d+1]:[0,d]).reduce((e,t)=>e+(t.height||0)+r,0)},[a]);return(0,o.useEffect)(()=>{a.forEach(e=>{if(e.dismissed)i(e.id,e.removeDelay);else{let t=r.get(e.id);t&&(clearTimeout(t),r.delete(e.id))}})},[a,i]),{toasts:a,handlers:{updateHeight:l,startPause:d,endPause:c,calculateOffset:u}}})(a,i);return o.createElement("div",{"data-rht-toaster":i||"",style:{position:"fixed",zIndex:9999,top:16,left:16,right:16,bottom:16,pointerEvents:"none",...n},className:d,onMouseEnter:c.startPause,onMouseLeave:c.endPause},l.map(a=>{let i,n,d=a.position||t,l=c.calculateOffset(a,{reverseOrder:e,gutter:s,defaultPosition:t}),u=(i=d.includes("top"),n=d.includes("center")?{justifyContent:"center"}:d.includes("right")?{justifyContent:"flex-end"}:{},{left:0,right:0,display:"flex",position:"absolute",transition:j()?void 0:"all 230ms cubic-bezier(.21,1.02,.73,1)",transform:`translateY(${l*(i?1:-1)}px)`,...i?{top:0}:{bottom:0},...n});return o.createElement(Q,{id:a.id,key:a.id,onHeightUpdate:c.updateHeight,className:a.visible?X:"",style:u},"custom"===a.type?v(a.message,a):r?r(a):o.createElement(Y,{toast:a,position:d}))}))},et=P},8688:(e,t,a)=>{"use strict";a.d(t,{$O:()=>N,Cn:()=>n,DB:()=>j,EB:()=>u,FK:()=>p,H2:()=>c,Io:()=>g,Np:()=>h,OM:()=>d,VM:()=>o,Vd:()=>m,Vk:()=>w,Wr:()=>b,Yh:()=>i,tS:()=>l,tU:()=>y,yh:()=>v,z$:()=>x,zu:()=>f});var s=a(3063),r=a(9674);async function i(e){await (0,s.BN)((0,s.H9)(r.db,"users",e.uid),{...e,updatedAt:(0,s.O5)()},{merge:!0})}async function o(e){let t=await (0,s.x7)((0,s.H9)(r.db,"users",e));return t.exists()?t.data():null}async function n(e){await (0,s.gS)((0,s.rJ)(r.db,"leads"),{...e,createdAt:(0,s.O5)()})}async function d(e){await (0,s.gS)((0,s.rJ)(r.db,"leads"),{...e,leadType:"whatsapp",createdAt:(0,s.O5)()})}async function l(){return(await (0,s.GG)((0,s.P)((0,s.rJ)(r.db,"leads"),(0,s.My)("createdAt","desc")))).docs.map(e=>({id:e.id,...e.data()}))}async function c(e,t){await (0,s.mZ)((0,s.H9)(r.db,"leads",e),{contacted:!0,contactedAt:(0,s.O5)(),notes:t})}async function u(e){return(await (0,s.gS)((0,s.rJ)(r.db,"orders"),{...e,createdAt:(0,s.O5)()})).id}async function p(e){return(await (0,s.GG)((0,s.P)((0,s.rJ)(r.db,"orders"),(0,s._M)("userId","==",e),(0,s.My)("createdAt","desc")))).docs.map(e=>({id:e.id,...e.data()}))}async function m(){return(await (0,s.GG)((0,s.P)((0,s.rJ)(r.db,"orders"),(0,s.My)("createdAt","desc")))).docs.map(e=>({id:e.id,...e.data()}))}async function f(){return(await (0,s.GG)((0,s.P)((0,s.rJ)(r.db,"reviews"),(0,s.My)("createdAt","desc")))).docs.map(e=>({id:e.id,...e.data()}))}async function g(e){await (0,s.mZ)((0,s.H9)(r.db,"reviews",e),{status:"approved"})}async function b(e){await (0,s.kd)((0,s.H9)(r.db,"reviews",e))}async function y(e){await (0,s.gS)((0,s.rJ)(r.db,"affiliate_requests"),{...e,status:"pending",createdAt:(0,s.O5)()})}async function h(){return(await (0,s.GG)((0,s.P)((0,s.rJ)(r.db,"affiliate_requests"),(0,s.My)("createdAt","desc")))).docs.map(e=>({id:e.id,...e.data()}))}async function x(e,t,a){let i=t.replace(/\s/g,"").toUpperCase().slice(0,4),o=`${i}${a}`;return await (0,s.BN)((0,s.H9)(r.db,"coupons",o),{code:o,affiliateId:e,affiliateName:t,discountPercent:a,usageCount:0,totalRevenue:0,isActive:!0,createdAt:(0,s.O5)()}),await (0,s.mZ)((0,s.H9)(r.db,"affiliate_requests",e),{status:"approved",couponCode:o,approvedAt:(0,s.O5)()}),o}async function v(e){await (0,s.mZ)((0,s.H9)(r.db,"affiliate_requests",e),{status:"rejected"})}async function w(e){let t=await (0,s.x7)((0,s.H9)(r.db,"coupons",e.toUpperCase()));if(!t.exists())return null;let a=t.data();return a.isActive?a:null}async function j(){return(await (0,s.GG)((0,s.rJ)(r.db,"coupons"))).docs.map(e=>({...e.data()}))}async function N(e,t){let a=(0,s.H9)(r.db,"coupons",e),i=await (0,s.x7)(a);if(i.exists()){let e=i.data();await (0,s.mZ)(a,{usageCount:(e.usageCount||0)+1,totalRevenue:(e.totalRevenue||0)+t})}}},9674:(e,t,a)=>{"use strict";a.d(t,{db:()=>d,j2:()=>l});var s=a(7873),r=a(3063),i=a(9997),o=a(9058);let n=0===(0,s.Dk)().length?(0,s.Wp)({apiKey:"AIzaSyDh-h4QTOuUJpbw-5rUJDpSKTZ-CbolcCc",authDomain:"at-herbal-aushadi.firebaseapp.com",projectId:"at-herbal-aushadi",storageBucket:"at-herbal-aushadi.firebasestorage.app",messagingSenderId:"392112351654",appId:"1:392112351654:web:bc90255319ac3b81d58767"}):(0,s.Dk)()[0],d=(0,r.aU)(n),l=(0,i.xI)(n);(0,o.c7)(n)}},e=>{e.O(0,[4,981,500,119,437,441,794,358],()=>e(e.s=3229)),_N_E=e.O()}]);