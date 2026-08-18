(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[410],{1939:(e,t,a)=>{Promise.resolve().then(a.bind(a,2258))},2258:(e,t,a)=>{"use strict";a.r(t),a.d(t,{default:()=>d});var s=a(5155),r=a(2115),i=a(8688),n=a(8434),o=a(8500),l=a.n(o);function d(){let[e,t]=(0,r.useState)([]),[a,o]=(0,r.useState)([]),[d,c]=(0,r.useState)({}),[u,p]=(0,r.useState)("requests"),[m,f]=(0,r.useState)(!0),g=async()=>{let[e,a]=await Promise.all([(0,i.Np)(),(0,i.DB)()]);t(e),o(a),f(!1)};(0,r.useEffect)(()=>{g()},[]);let x=async e=>{let t=d[e.id]||10,a=await (0,i.z$)(e.id,e.fullName,t);n.Ay.success(`Approved! Coupon code: ${a}`),g()},h=async e=>{await (0,i.yh)(e),n.Ay.success("Request rejected"),g()};return(0,s.jsx)("div",{className:"min-h-screen bg-green-950 px-4 pt-4 pb-8",children:(0,s.jsxs)("div",{className:"max-w-lg mx-auto",children:[(0,s.jsxs)("div",{className:"flex items-center gap-3 mb-4",children:[(0,s.jsx)(l(),{href:"/admin",className:"text-green-400 text-sm",children:"← Back"}),(0,s.jsx)("h1",{className:"text-white text-xl font-bold",children:"Affiliates & Coupons"})]}),(0,s.jsx)("div",{className:"flex gap-2 mb-4",children:["requests","codes"].map(t=>(0,s.jsx)("button",{onClick:()=>p(t),className:`px-4 py-2 rounded-full text-xs font-bold ${u===t?"bg-green-600 text-white":"bg-green-900/50 text-green-300"}`,children:"requests"===t?`Pending Requests (${e.filter(e=>"pending"===e.status).length})`:`Active Codes (${a.length})`},t))}),m?(0,s.jsx)("div",{className:"text-white text-center py-8",children:"Loading..."}):"requests"===u?(0,s.jsxs)("div",{className:"space-y-3",children:[e.filter(e=>"pending"===e.status).map(e=>(0,s.jsxs)("div",{className:"bg-black/50 border border-green-800/50 rounded-xl p-4",children:[(0,s.jsx)("div",{className:"text-white font-bold",children:e.fullName}),(0,s.jsxs)("div",{className:"text-green-400 text-sm",children:["\uD83D\uDCF1 ",e.phone]}),(0,s.jsxs)("div",{className:"text-gray-400 text-xs mt-1",children:["Instagram: ",(0,s.jsxs)("a",{href:`https://instagram.com/${e.instagramHandle}`,target:"_blank",className:"text-pink-400",children:["@",e.instagramHandle]}),e.instagramFollowers&&` (${e.instagramFollowers.toLocaleString()} followers)`]}),e.facebookHandle&&(0,s.jsxs)("div",{className:"text-gray-400 text-xs",children:["Facebook: ",(0,s.jsx)("a",{href:e.facebookHandle,target:"_blank",className:"text-blue-400",children:"View Profile"})]}),e.message&&(0,s.jsxs)("p",{className:"text-gray-300 text-xs mt-2 italic",children:['"',e.message,'"']}),(0,s.jsxs)("div",{className:"mt-3 flex gap-2 items-center",children:[(0,s.jsxs)("div",{className:"flex items-center gap-1",children:[(0,s.jsx)("span",{className:"text-green-300 text-xs",children:"Discount %:"}),(0,s.jsx)("input",{type:"number",value:d[e.id]||10,onChange:t=>c(a=>({...a,[e.id]:Number(t.target.value)})),className:"w-14 input-field text-xs py-1",min:1,max:50})]}),(0,s.jsx)("button",{onClick:()=>x(e),className:"flex-1 bg-green-700 text-white text-xs py-1.5 rounded-lg font-bold",children:"✓ Approve & Generate Code"}),(0,s.jsx)("button",{onClick:()=>h(e.id),className:"flex-1 bg-red-800 text-white text-xs py-1.5 rounded-lg font-bold",children:"✗ Reject"})]})]},e.id)),0===e.filter(e=>"pending"===e.status).length&&(0,s.jsx)("div",{className:"text-green-300 text-center py-8",children:"No pending requests."})]}):(0,s.jsx)("div",{className:"space-y-3",children:a.map(e=>(0,s.jsx)("div",{className:"bg-black/50 border border-green-800/50 rounded-xl p-4",children:(0,s.jsxs)("div",{className:"flex justify-between items-center",children:[(0,s.jsxs)("div",{children:[(0,s.jsx)("span",{className:"text-yellow-400 font-black text-lg",children:e.code}),(0,s.jsx)("div",{className:"text-white text-sm",children:e.affiliateName})]}),(0,s.jsxs)("div",{className:"text-right",children:[(0,s.jsxs)("div",{className:"text-green-400 font-bold",children:[e.discountPercent,"% OFF"]}),(0,s.jsxs)("div",{className:"text-gray-400 text-xs",children:[e.usageCount," uses"]}),(0,s.jsxs)("div",{className:"text-yellow-400 text-xs",children:["₹",e.totalRevenue," revenue"]})]})]})},e.code))})]})})}},8434:(e,t,a)=>{"use strict";let s,r;a.d(t,{Toaster:()=>ee,Ay:()=>et});var i,n=a(2115);let o={data:""},l=/(?:([\u0080-\uFFFF\w-%@]+) *:? *([^{;]+?);|([^;}{]*?) *{)|(}\s*)/g,d=/\/\*[^]*?\*\/|  +/g,c=/\n+/g,u=(e,t)=>{let a="",s="",r="";for(let i in e){let n=e[i];"@"==i[0]?"i"==i[1]?a=i+" "+n+";":s+="f"==i[1]?u(n,i):i+"{"+u(n,"k"==i[1]?"":t)+"}":"object"==typeof n?s+=u(n,t?t.replace(/([^,])+/g,e=>i.replace(/([^,]*:\S+\([^)]*\))|([^,])+/g,t=>/&/.test(t)?t.replace(/&/g,e):e?e+" "+t:t)):i):null!=n&&(i="-"==i[1]?i:i.replace(/[A-Z]/g,"-$&").toLowerCase(),r+=u.p?u.p(i,n):i+":"+n+";")}return a+(t&&r?t+"{"+r+"}":r)+s},p={},m=e=>{if("object"==typeof e){let t="";for(let a in e)t+=a+m(e[a]);return t}return e};function f(e){let t,a,s=this||{},r=e.call?e(s.p):e;return((e,t,a,s,r)=>{var i;let n=m(e),o=p[n]||(p[n]=(e=>{let t=0,a=11;for(;t<e.length;)a=101*a+e.charCodeAt(t++)>>>0;return"go"+a})(n));if(!p[o]){let t=n!==e?e:(e=>{let t,a,s=[{}];for(;t=l.exec(e.replace(d,""));)t[4]?s.shift():t[3]?(a=t[3].replace(c," ").trim(),s.unshift(s[0][a]=s[0][a]||{})):s[0][t[1]]=t[2].replace(c," ").trim();return s[0]})(e);p[o]=u(r?{["@keyframes "+o]:t}:t,a?"":"."+o)}let f=a&&p.g;return a&&(p.g=p[o]),i=p[o],f?t.data=t.data.replace(f,i):-1===t.data.indexOf(i)&&(t.data=s?i+t.data:t.data+i),o})(r.unshift?r.raw?(t=[].slice.call(arguments,1),a=s.p,r.reduce((e,s,r)=>{let i=t[r];if(i&&i.call){let e=i(a),t=e&&e.props&&e.props.className||/^go/.test(e)&&e;i=t?"."+t:e&&"object"==typeof e?e.props?"":u(e,""):!1===e?"":e}return e+s+(null==i?"":i)},"")):r.reduce((e,t)=>Object.assign(e,t&&t.call?t(s.p):t),{}):r,(e=>{if("object"==typeof window){let t=(e?e.querySelector("#_goober"):window._goober)||Object.assign(document.createElement("style"),{innerHTML:" ",id:"_goober"});return t.nonce=window.__nonce__,t.parentNode||(e||document.head).appendChild(t),t.firstChild}return e||o})(s.target),s.g,s.o,s.k)}f.bind({g:1});let g,x,h,b=f.bind({k:1});function y(e,t){let a=this||{};return function(){let s=arguments;function r(i,n){let o=Object.assign({},i),l=o.className||r.className;a.p=Object.assign({theme:x&&x()},o),a.o=/go\d/.test(l),o.className=f.apply(a,s)+(l?" "+l:""),t&&(o.ref=n);let d=e;return e[0]&&(d=o.as||e,delete o.as),h&&d[0]&&h(o),g(d,o)}return t?t(r):r}}var v=(e,t)=>"function"==typeof e?e(t):e,w=(s=0,()=>(++s).toString()),N=()=>{if(void 0===r&&"u">typeof window){let e=matchMedia("(prefers-reduced-motion: reduce)");r=!e||e.matches}return r},j="default",k=(e,t)=>{let{toastLimit:a}=e.settings;switch(t.type){case 0:return{...e,toasts:[t.toast,...e.toasts].slice(0,a)};case 1:return{...e,toasts:e.toasts.map(e=>e.id===t.toast.id?{...e,...t.toast}:e)};case 2:let{toast:s}=t;return k(e,{type:+!!e.toasts.find(e=>e.id===s.id),toast:s});case 3:let{toastId:r}=t;return{...e,toasts:e.toasts.map(e=>e.id===r||void 0===r?{...e,dismissed:!0,visible:!1}:e)};case 4:return void 0===t.toastId?{...e,toasts:[]}:{...e,toasts:e.toasts.filter(e=>e.id!==t.toastId)};case 5:return{...e,pausedAt:t.time};case 6:let i=t.time-(e.pausedAt||0);return{...e,pausedAt:void 0,toasts:e.toasts.map(e=>({...e,pauseDuration:e.pauseDuration+i}))}}},C=[],A={toasts:[],pausedAt:void 0,settings:{toastLimit:20}},E={},$=(e,t=j)=>{E[t]=k(E[t]||A,e),C.forEach(([e,a])=>{e===t&&a(E[t])})},O=e=>Object.keys(E).forEach(t=>$(e,t)),D=(e=j)=>t=>{$(t,e)},H={blank:4e3,error:4e3,success:2e3,loading:1/0,custom:4e3},_=e=>(t,a)=>{let s,r=((e,t="blank",a)=>({createdAt:Date.now(),visible:!0,dismissed:!1,type:t,ariaProps:{role:"status","aria-live":"polite"},message:e,pauseDuration:0,...a,id:(null==a?void 0:a.id)||w()}))(t,e,a);return D(r.toasterId||(s=r.id,Object.keys(E).find(e=>E[e].toasts.some(e=>e.id===s))))({type:2,toast:r}),r.id},I=(e,t)=>_("blank")(e,t);I.error=_("error"),I.success=_("success"),I.loading=_("loading"),I.custom=_("custom"),I.dismiss=(e,t)=>{let a={type:3,toastId:e};t?D(t)(a):O(a)},I.dismissAll=e=>I.dismiss(void 0,e),I.remove=(e,t)=>{let a={type:4,toastId:e};t?D(t)(a):O(a)},I.removeAll=e=>I.remove(void 0,e),I.promise=(e,t,a)=>{let s=I.loading(t.loading,{...a,...null==a?void 0:a.loading});return"function"==typeof e&&(e=e()),e.then(e=>{let r=t.success?v(t.success,e):void 0;return r?I.success(r,{id:s,...a,...null==a?void 0:a.success}):I.dismiss(s),e}).catch(e=>{let r=t.error?v(t.error,e):void 0;r?I.error(r,{id:s,...a,...null==a?void 0:a.error}):I.dismiss(s)}),e};var S=1e3,P=b`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
 transform: scale(1) rotate(45deg);
  opacity: 1;
}`,z=b`
from {
  transform: scale(0);
  opacity: 0;
}
to {
  transform: scale(1);
  opacity: 1;
}`,M=b`
from {
  transform: scale(0) rotate(90deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(90deg);
	opacity: 1;
}`,G=y("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#ff4b4b"};
  position: relative;
  transform: rotate(45deg);

  animation: ${P} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;

  &:after,
  &:before {
    content: '';
    animation: ${z} 0.15s ease-out forwards;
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
`,q=b`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,J=y("div")`
  width: 12px;
  height: 12px;
  box-sizing: border-box;
  border: 2px solid;
  border-radius: 100%;
  border-color: ${e=>e.secondary||"#e0e0e0"};
  border-right-color: ${e=>e.primary||"#616161"};
  animation: ${q} 1s linear infinite;
`,F=b`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(45deg);
	opacity: 1;
}`,R=b`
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
}`,T=y("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#61d345"};
  position: relative;
  transform: rotate(45deg);

  animation: ${F} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;
  &:after {
    content: '';
    box-sizing: border-box;
    animation: ${R} 0.2s ease-out forwards;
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
`,B=y("div")`
  position: absolute;
`,L=y("div")`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 20px;
  min-height: 20px;
`,U=b`
from {
  transform: scale(0.6);
  opacity: 0.4;
}
to {
  transform: scale(1);
  opacity: 1;
}`,Z=y("div")`
  position: relative;
  transform: scale(0.6);
  opacity: 0.4;
  min-width: 20px;
  animation: ${U} 0.3s 0.12s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
`,V=({toast:e})=>{let{icon:t,type:a,iconTheme:s}=e;return void 0!==t?"string"==typeof t?n.createElement(Z,null,t):t:"blank"===a?null:n.createElement(L,null,n.createElement(J,{...s}),"loading"!==a&&n.createElement(B,null,"error"===a?n.createElement(G,{...s}):n.createElement(T,{...s})))},K=y("div")`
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
`,W=y("div")`
  display: flex;
  justify-content: center;
  margin: 4px 10px;
  color: inherit;
  flex: 1 1 auto;
  white-space: pre-line;
`,Y=n.memo(({toast:e,position:t,style:a,children:s})=>{let r=e.height?((e,t)=>{let a=e.includes("top")?1:-1,[s,r]=N()?["0%{opacity:0;} 100%{opacity:1;}","0%{opacity:1;} 100%{opacity:0;}"]:[`
0% {transform: translate3d(0,${-200*a}%,0) scale(.6); opacity:.5;}
100% {transform: translate3d(0,0,0) scale(1); opacity:1;}
`,`
0% {transform: translate3d(0,0,-1px) scale(1); opacity:1;}
100% {transform: translate3d(0,${-150*a}%,-1px) scale(.6); opacity:0;}
`];return{animation:t?`${b(s)} 0.35s cubic-bezier(.21,1.02,.73,1) forwards`:`${b(r)} 0.4s forwards cubic-bezier(.06,.71,.55,1)`}})(e.position||t||"top-center",e.visible):{opacity:0},i=n.createElement(V,{toast:e}),o=n.createElement(W,{...e.ariaProps},v(e.message,e));return n.createElement(K,{className:e.className,style:{...r,...a,...e.style}},"function"==typeof s?s({icon:i,message:o}):n.createElement(n.Fragment,null,i,o))});i=n.createElement,u.p=void 0,g=i,x=void 0,h=void 0;var Q=({id:e,className:t,style:a,onHeightUpdate:s,children:r})=>{let i=n.useCallback(t=>{if(t){let a=()=>{s(e,t.getBoundingClientRect().height)};a(),new MutationObserver(a).observe(t,{subtree:!0,childList:!0,characterData:!0})}},[e,s]);return n.createElement("div",{ref:i,className:t,style:a},r)},X=f`
  z-index: 9999;
  > * {
    pointer-events: auto;
  }
`,ee=({reverseOrder:e,position:t="top-center",toastOptions:a,gutter:s,children:r,toasterId:i,containerStyle:o,containerClassName:l})=>{let{toasts:d,handlers:c}=((e,t="default")=>{let{toasts:a,pausedAt:s}=((e={},t=j)=>{let[a,s]=(0,n.useState)(E[t]||A),r=(0,n.useRef)(E[t]);(0,n.useEffect)(()=>(r.current!==E[t]&&s(E[t]),C.push([t,s]),()=>{let e=C.findIndex(([e])=>e===t);e>-1&&C.splice(e,1)}),[t]);let i=a.toasts.map(t=>{var a,s,r;return{...e,...e[t.type],...t,removeDelay:t.removeDelay||(null==(a=e[t.type])?void 0:a.removeDelay)||(null==e?void 0:e.removeDelay),duration:t.duration||(null==(s=e[t.type])?void 0:s.duration)||(null==e?void 0:e.duration)||H[t.type],style:{...e.style,...null==(r=e[t.type])?void 0:r.style,...t.style}}});return{...a,toasts:i}})(e,t),r=(0,n.useRef)(new Map).current,i=(0,n.useCallback)((e,t=S)=>{if(r.has(e))return;let a=setTimeout(()=>{r.delete(e),o({type:4,toastId:e})},t);r.set(e,a)},[]);(0,n.useEffect)(()=>{if(s)return;let e=Date.now(),r=a.map(a=>{if(a.duration===1/0)return;let s=(a.duration||0)+a.pauseDuration-(e-a.createdAt);if(s<0){a.visible&&I.dismiss(a.id);return}return setTimeout(()=>I.dismiss(a.id,t),s)});return()=>{r.forEach(e=>e&&clearTimeout(e))}},[a,s,t]);let o=(0,n.useCallback)(D(t),[t]),l=(0,n.useCallback)(()=>{o({type:5,time:Date.now()})},[o]),d=(0,n.useCallback)((e,t)=>{o({type:1,toast:{id:e,height:t}})},[o]),c=(0,n.useCallback)(()=>{s&&o({type:6,time:Date.now()})},[s,o]),u=(0,n.useCallback)((e,t)=>{let{reverseOrder:s=!1,gutter:r=8,defaultPosition:i}=t||{},n=a.filter(t=>(t.position||i)===(e.position||i)&&t.height),o=n.findIndex(t=>t.id===e.id),l=n.filter((e,t)=>t<o&&e.visible).length;return n.filter(e=>e.visible).slice(...s?[l+1]:[0,l]).reduce((e,t)=>e+(t.height||0)+r,0)},[a]);return(0,n.useEffect)(()=>{a.forEach(e=>{if(e.dismissed)i(e.id,e.removeDelay);else{let t=r.get(e.id);t&&(clearTimeout(t),r.delete(e.id))}})},[a,i]),{toasts:a,handlers:{updateHeight:d,startPause:l,endPause:c,calculateOffset:u}}})(a,i);return n.createElement("div",{"data-rht-toaster":i||"",style:{position:"fixed",zIndex:9999,top:16,left:16,right:16,bottom:16,pointerEvents:"none",...o},className:l,onMouseEnter:c.startPause,onMouseLeave:c.endPause},d.map(a=>{let i,o,l=a.position||t,d=c.calculateOffset(a,{reverseOrder:e,gutter:s,defaultPosition:t}),u=(i=l.includes("top"),o=l.includes("center")?{justifyContent:"center"}:l.includes("right")?{justifyContent:"flex-end"}:{},{left:0,right:0,display:"flex",position:"absolute",transition:N()?void 0:"all 230ms cubic-bezier(.21,1.02,.73,1)",transform:`translateY(${d*(i?1:-1)}px)`,...i?{top:0}:{bottom:0},...o});return n.createElement(Q,{id:a.id,key:a.id,onHeightUpdate:c.updateHeight,className:a.visible?X:"",style:u},"custom"===a.type?v(a.message,a):r?r(a):n.createElement(Y,{toast:a,position:l}))}))},et=I},8688:(e,t,a)=>{"use strict";a.d(t,{$O:()=>j,Cn:()=>o,DB:()=>N,EB:()=>u,FK:()=>p,H2:()=>c,Io:()=>g,Np:()=>b,OM:()=>l,VM:()=>n,Vd:()=>m,Vk:()=>w,Wr:()=>x,Yh:()=>i,tS:()=>d,tU:()=>h,yh:()=>v,z$:()=>y,zu:()=>f});var s=a(3063),r=a(9674);async function i(e){await (0,s.BN)((0,s.H9)(r.db,"users",e.uid),{...e,updatedAt:(0,s.O5)()},{merge:!0})}async function n(e){let t=await (0,s.x7)((0,s.H9)(r.db,"users",e));return t.exists()?t.data():null}async function o(e){await (0,s.gS)((0,s.rJ)(r.db,"leads"),{...e,createdAt:(0,s.O5)()})}async function l(e){await (0,s.gS)((0,s.rJ)(r.db,"leads"),{...e,leadType:"whatsapp",createdAt:(0,s.O5)()})}async function d(){return(await (0,s.GG)((0,s.P)((0,s.rJ)(r.db,"leads"),(0,s.My)("createdAt","desc")))).docs.map(e=>({id:e.id,...e.data()}))}async function c(e,t){await (0,s.mZ)((0,s.H9)(r.db,"leads",e),{contacted:!0,contactedAt:(0,s.O5)(),notes:t})}async function u(e){return(await (0,s.gS)((0,s.rJ)(r.db,"orders"),{...e,createdAt:(0,s.O5)()})).id}async function p(e){return(await (0,s.GG)((0,s.P)((0,s.rJ)(r.db,"orders"),(0,s._M)("userId","==",e),(0,s.My)("createdAt","desc")))).docs.map(e=>({id:e.id,...e.data()}))}async function m(){return(await (0,s.GG)((0,s.P)((0,s.rJ)(r.db,"orders"),(0,s.My)("createdAt","desc")))).docs.map(e=>({id:e.id,...e.data()}))}async function f(){return(await (0,s.GG)((0,s.P)((0,s.rJ)(r.db,"reviews"),(0,s.My)("createdAt","desc")))).docs.map(e=>({id:e.id,...e.data()}))}async function g(e){await (0,s.mZ)((0,s.H9)(r.db,"reviews",e),{status:"approved"})}async function x(e){await (0,s.kd)((0,s.H9)(r.db,"reviews",e))}async function h(e){await (0,s.gS)((0,s.rJ)(r.db,"affiliate_requests"),{...e,status:"pending",createdAt:(0,s.O5)()})}async function b(){return(await (0,s.GG)((0,s.P)((0,s.rJ)(r.db,"affiliate_requests"),(0,s.My)("createdAt","desc")))).docs.map(e=>({id:e.id,...e.data()}))}async function y(e,t,a){let i=t.replace(/\s/g,"").toUpperCase().slice(0,4),n=`${i}${a}`;return await (0,s.BN)((0,s.H9)(r.db,"coupons",n),{code:n,affiliateId:e,affiliateName:t,discountPercent:a,usageCount:0,totalRevenue:0,isActive:!0,createdAt:(0,s.O5)()}),await (0,s.mZ)((0,s.H9)(r.db,"affiliate_requests",e),{status:"approved",couponCode:n,approvedAt:(0,s.O5)()}),n}async function v(e){await (0,s.mZ)((0,s.H9)(r.db,"affiliate_requests",e),{status:"rejected"})}async function w(e){let t=await (0,s.x7)((0,s.H9)(r.db,"coupons",e.toUpperCase()));if(!t.exists())return null;let a=t.data();return a.isActive?a:null}async function N(){return(await (0,s.GG)((0,s.rJ)(r.db,"coupons"))).docs.map(e=>({...e.data()}))}async function j(e,t){let a=(0,s.H9)(r.db,"coupons",e),i=await (0,s.x7)(a);if(i.exists()){let e=i.data();await (0,s.mZ)(a,{usageCount:(e.usageCount||0)+1,totalRevenue:(e.totalRevenue||0)+t})}}},9674:(e,t,a)=>{"use strict";a.d(t,{db:()=>l,j2:()=>d});var s=a(7873),r=a(3063),i=a(9997),n=a(9058);let o=0===(0,s.Dk)().length?(0,s.Wp)({apiKey:"AIzaSyDh-h4QTOuUJpbw-5rUJDpSKTZ-CbolcCc",authDomain:"at-herbal-aushadi.firebaseapp.com",projectId:"at-herbal-aushadi",storageBucket:"at-herbal-aushadi.firebasestorage.app",messagingSenderId:"392112351654",appId:"1:392112351654:web:bc90255319ac3b81d58767"}):(0,s.Dk)()[0],l=(0,r.aU)(o),d=(0,i.xI)(o);(0,n.c7)(o)}},e=>{e.O(0,[4,981,500,119,441,794,358],()=>e(e.s=1939)),_N_E=e.O()}]);