(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[636],{2623:(e,t,a)=>{"use strict";a.d(t,{A:()=>n});var s=a(2115),r=a(9997),i=a(9674),o=a(8688);function n(){let[e,t]=(0,s.useState)(null),[a,n]=(0,s.useState)(null),[l,d]=(0,s.useState)(!0);return(0,s.useEffect)(()=>{let e=(0,r.hg)(i.j2,async e=>{t(e),e?n(await (0,o.VM)(e.uid)):n(null),d(!1)});return()=>e()},[]),{user:e,userProfile:a,loading:l,logout:async()=>{await (0,r.CI)(i.j2)}}}},7348:(e,t,a)=>{"use strict";a.r(t),a.d(t,{default:()=>c});var s=a(5155),r=a(2115),i=a(2623),o=a(8688),n=a(8500),l=a.n(n),d=a(8434);function c(){let{user:e,userProfile:t,logout:a}=(0,i.A)(),[n,c]=(0,r.useState)(""),[u,p]=(0,r.useState)(""),[m,f]=(0,r.useState)(""),[b,g]=(0,r.useState)(""),[h,y]=(0,r.useState)(!1);if((0,r.useEffect)(()=>{t&&(c(t.name||""),p(t.address||""),f(t.city||""),g(t.state||""))},[t]),!e)return(0,s.jsx)("div",{className:"herbal-bg min-h-screen flex items-center justify-center px-4",children:(0,s.jsxs)("div",{className:"text-center",children:[(0,s.jsx)("div",{className:"w-14 h-14 mx-auto mb-3 rounded-full bg-green-800/40 border border-green-700/40 flex items-center justify-center",children:(0,s.jsxs)("svg",{xmlns:"http://www.w3.org/2000/svg",width:"28",height:"28",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",className:"text-green-400",children:[(0,s.jsx)("path",{d:"M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"}),(0,s.jsx)("circle",{cx:"12",cy:"7",r:"4"})]})}),(0,s.jsx)("p",{className:"text-white text-lg font-bold mb-1",children:"Please login first"}),(0,s.jsx)("p",{className:"text-green-300 text-sm",children:"Register or login to access your profile"})]})});let x=async()=>{y(!0);try{await (0,o.Yh)({uid:e.uid,name:n,phone:t?.phone||"",address:u,city:m,state:b}),d.Ay.success("Profile updated!")}catch{d.Ay.error("Failed to save. Please try again.")}finally{y(!1)}};return(0,s.jsx)("div",{className:"herbal-bg min-h-screen px-4 pt-4 pb-8",children:(0,s.jsxs)("div",{className:"max-w-lg mx-auto",children:[(0,s.jsx)("h1",{className:"text-white text-2xl font-bold mb-6",children:"My Profile"}),(0,s.jsxs)("div",{className:"bg-black/50 border border-green-800/50 rounded-2xl p-5 space-y-4 mb-4",children:[(0,s.jsxs)("div",{children:[(0,s.jsx)("label",{className:"text-green-300 text-xs font-medium block mb-1",children:"Full Name"}),(0,s.jsx)("input",{value:n,onChange:e=>c(e.target.value),className:"input-field",placeholder:"Your full name"})]}),(0,s.jsxs)("div",{children:[(0,s.jsx)("label",{className:"text-green-300 text-xs font-medium block mb-1",children:"Mobile Number (cannot change)"}),(0,s.jsx)("input",{value:t?.phone||"",disabled:!0,className:"input-field opacity-60 cursor-not-allowed"})]}),(0,s.jsxs)("div",{className:"grid grid-cols-2 gap-3",children:[(0,s.jsxs)("div",{children:[(0,s.jsx)("label",{className:"text-green-300 text-xs font-medium block mb-1",children:"City"}),(0,s.jsx)("input",{value:m,onChange:e=>f(e.target.value),className:"input-field",placeholder:"Your city"})]}),(0,s.jsxs)("div",{children:[(0,s.jsx)("label",{className:"text-green-300 text-xs font-medium block mb-1",children:"State"}),(0,s.jsx)("input",{value:b,onChange:e=>g(e.target.value),className:"input-field",placeholder:"Your state"})]})]}),(0,s.jsxs)("div",{children:[(0,s.jsx)("label",{className:"text-green-300 text-xs font-medium block mb-1",children:"Delivery Address"}),(0,s.jsx)("textarea",{value:u,onChange:e=>p(e.target.value),className:"input-field",rows:3,placeholder:"House no, street, locality, pincode"})]}),(0,s.jsx)("button",{onClick:x,disabled:h,className:"btn-green py-3 font-bold disabled:opacity-60",children:h?"Saving...":"✓ Save Changes"})]}),(0,s.jsxs)("div",{className:"grid grid-cols-2 gap-3 mb-4",children:[(0,s.jsx)(l(),{href:"/orders",className:"bg-black/40 border border-green-800/40 rounded-xl p-3 text-center   text-green-300 text-sm hover:bg-green-900/30 transition",children:"My Orders"}),(0,s.jsx)(l(),{href:"/affiliate",className:"bg-black/40 border border-green-800/40 rounded-xl p-3 text-center   text-green-300 text-sm hover:bg-green-900/30 transition",children:"Become Affiliate"})]}),(0,s.jsx)("button",{onClick:a,className:"w-full border border-red-700/60 text-red-400 py-3 rounded-xl   text-sm font-bold hover:bg-red-900/20 transition",children:"Logout"})]})})}},8434:(e,t,a)=>{"use strict";let s,r;a.d(t,{Toaster:()=>ee,Ay:()=>et});var i,o=a(2115);let n={data:""},l=/(?:([\u0080-\uFFFF\w-%@]+) *:? *([^{;]+?);|([^;}{]*?) *{)|(}\s*)/g,d=/\/\*[^]*?\*\/|  +/g,c=/\n+/g,u=(e,t)=>{let a="",s="",r="";for(let i in e){let o=e[i];"@"==i[0]?"i"==i[1]?a=i+" "+o+";":s+="f"==i[1]?u(o,i):i+"{"+u(o,"k"==i[1]?"":t)+"}":"object"==typeof o?s+=u(o,t?t.replace(/([^,])+/g,e=>i.replace(/([^,]*:\S+\([^)]*\))|([^,])+/g,t=>/&/.test(t)?t.replace(/&/g,e):e?e+" "+t:t)):i):null!=o&&(i="-"==i[1]?i:i.replace(/[A-Z]/g,"-$&").toLowerCase(),r+=u.p?u.p(i,o):i+":"+o+";")}return a+(t&&r?t+"{"+r+"}":r)+s},p={},m=e=>{if("object"==typeof e){let t="";for(let a in e)t+=a+m(e[a]);return t}return e};function f(e){let t,a,s=this||{},r=e.call?e(s.p):e;return((e,t,a,s,r)=>{var i;let o=m(e),n=p[o]||(p[o]=(e=>{let t=0,a=11;for(;t<e.length;)a=101*a+e.charCodeAt(t++)>>>0;return"go"+a})(o));if(!p[n]){let t=o!==e?e:(e=>{let t,a,s=[{}];for(;t=l.exec(e.replace(d,""));)t[4]?s.shift():t[3]?(a=t[3].replace(c," ").trim(),s.unshift(s[0][a]=s[0][a]||{})):s[0][t[1]]=t[2].replace(c," ").trim();return s[0]})(e);p[n]=u(r?{["@keyframes "+n]:t}:t,a?"":"."+n)}let f=a&&p.g;return a&&(p.g=p[n]),i=p[n],f?t.data=t.data.replace(f,i):-1===t.data.indexOf(i)&&(t.data=s?i+t.data:t.data+i),n})(r.unshift?r.raw?(t=[].slice.call(arguments,1),a=s.p,r.reduce((e,s,r)=>{let i=t[r];if(i&&i.call){let e=i(a),t=e&&e.props&&e.props.className||/^go/.test(e)&&e;i=t?"."+t:e&&"object"==typeof e?e.props?"":u(e,""):!1===e?"":e}return e+s+(null==i?"":i)},"")):r.reduce((e,t)=>Object.assign(e,t&&t.call?t(s.p):t),{}):r,(e=>{if("object"==typeof window){let t=(e?e.querySelector("#_goober"):window._goober)||Object.assign(document.createElement("style"),{innerHTML:" ",id:"_goober"});return t.nonce=window.__nonce__,t.parentNode||(e||document.head).appendChild(t),t.firstChild}return e||n})(s.target),s.g,s.o,s.k)}f.bind({g:1});let b,g,h,y=f.bind({k:1});function x(e,t){let a=this||{};return function(){let s=arguments;function r(i,o){let n=Object.assign({},i),l=n.className||r.className;a.p=Object.assign({theme:g&&g()},n),a.o=/go\d/.test(l),n.className=f.apply(a,s)+(l?" "+l:""),t&&(n.ref=o);let d=e;return e[0]&&(d=n.as||e,delete n.as),h&&d[0]&&h(n),b(d,n)}return t?t(r):r}}var v=(e,t)=>"function"==typeof e?e(t):e,w=(s=0,()=>(++s).toString()),j=()=>{if(void 0===r&&"u">typeof window){let e=matchMedia("(prefers-reduced-motion: reduce)");r=!e||e.matches}return r},N="default",k=(e,t)=>{let{toastLimit:a}=e.settings;switch(t.type){case 0:return{...e,toasts:[t.toast,...e.toasts].slice(0,a)};case 1:return{...e,toasts:e.toasts.map(e=>e.id===t.toast.id?{...e,...t.toast}:e)};case 2:let{toast:s}=t;return k(e,{type:+!!e.toasts.find(e=>e.id===s.id),toast:s});case 3:let{toastId:r}=t;return{...e,toasts:e.toasts.map(e=>e.id===r||void 0===r?{...e,dismissed:!0,visible:!1}:e)};case 4:return void 0===t.toastId?{...e,toasts:[]}:{...e,toasts:e.toasts.filter(e=>e.id!==t.toastId)};case 5:return{...e,pausedAt:t.time};case 6:let i=t.time-(e.pausedAt||0);return{...e,pausedAt:void 0,toasts:e.toasts.map(e=>({...e,pauseDuration:e.pauseDuration+i}))}}},C=[],A={toasts:[],pausedAt:void 0,settings:{toastLimit:20}},E={},O=(e,t=N)=>{E[t]=k(E[t]||A,e),C.forEach(([e,a])=>{e===t&&a(E[t])})},S=e=>Object.keys(E).forEach(t=>O(e,t)),$=(e=N)=>t=>{O(t,e)},D={blank:4e3,error:4e3,success:2e3,loading:1/0,custom:4e3},I=e=>(t,a)=>{let s,r=((e,t="blank",a)=>({createdAt:Date.now(),visible:!0,dismissed:!1,type:t,ariaProps:{role:"status","aria-live":"polite"},message:e,pauseDuration:0,...a,id:(null==a?void 0:a.id)||w()}))(t,e,a);return $(r.toasterId||(s=r.id,Object.keys(E).find(e=>E[e].toasts.some(e=>e.id===s))))({type:2,toast:r}),r.id},M=(e,t)=>I("blank")(e,t);M.error=I("error"),M.success=I("success"),M.loading=I("loading"),M.custom=I("custom"),M.dismiss=(e,t)=>{let a={type:3,toastId:e};t?$(t)(a):S(a)},M.dismissAll=e=>M.dismiss(void 0,e),M.remove=(e,t)=>{let a={type:4,toastId:e};t?$(t)(a):S(a)},M.removeAll=e=>M.remove(void 0,e),M.promise=(e,t,a)=>{let s=M.loading(t.loading,{...a,...null==a?void 0:a.loading});return"function"==typeof e&&(e=e()),e.then(e=>{let r=t.success?v(t.success,e):void 0;return r?M.success(r,{id:s,...a,...null==a?void 0:a.success}):M.dismiss(s),e}).catch(e=>{let r=t.error?v(t.error,e):void 0;r?M.error(r,{id:s,...a,...null==a?void 0:a.error}):M.dismiss(s)}),e};var H=1e3,P=y`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
 transform: scale(1) rotate(45deg);
  opacity: 1;
}`,_=y`
from {
  transform: scale(0);
  opacity: 0;
}
to {
  transform: scale(1);
  opacity: 1;
}`,z=y`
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

  animation: ${P} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;

  &:after,
  &:before {
    content: '';
    animation: ${_} 0.15s ease-out forwards;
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
    animation: ${z} 0.15s ease-out forwards;
    animation-delay: 180ms;
    transform: rotate(90deg);
  }
`,J=y`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,T=x("div")`
  width: 12px;
  height: 12px;
  box-sizing: border-box;
  border: 2px solid;
  border-radius: 100%;
  border-color: ${e=>e.secondary||"#e0e0e0"};
  border-right-color: ${e=>e.primary||"#616161"};
  animation: ${J} 1s linear infinite;
`,L=y`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(45deg);
	opacity: 1;
}`,B=y`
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
}`,F=x("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#61d345"};
  position: relative;
  transform: rotate(45deg);

  animation: ${L} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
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
`,R=x("div")`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 20px;
  min-height: 20px;
`,Z=y`
from {
  transform: scale(0.6);
  opacity: 0.4;
}
to {
  transform: scale(1);
  opacity: 1;
}`,Y=x("div")`
  position: relative;
  transform: scale(0.6);
  opacity: 0.4;
  min-width: 20px;
  animation: ${Z} 0.3s 0.12s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
`,q=({toast:e})=>{let{icon:t,type:a,iconTheme:s}=e;return void 0!==t?"string"==typeof t?o.createElement(Y,null,t):t:"blank"===a?null:o.createElement(R,null,o.createElement(T,{...s}),"loading"!==a&&o.createElement(U,null,"error"===a?o.createElement(G,{...s}):o.createElement(F,{...s})))},V=x("div")`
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
`,K=x("div")`
  display: flex;
  justify-content: center;
  margin: 4px 10px;
  color: inherit;
  flex: 1 1 auto;
  white-space: pre-line;
`,W=o.memo(({toast:e,position:t,style:a,children:s})=>{let r=e.height?((e,t)=>{let a=e.includes("top")?1:-1,[s,r]=j()?["0%{opacity:0;} 100%{opacity:1;}","0%{opacity:1;} 100%{opacity:0;}"]:[`
0% {transform: translate3d(0,${-200*a}%,0) scale(.6); opacity:.5;}
100% {transform: translate3d(0,0,0) scale(1); opacity:1;}
`,`
0% {transform: translate3d(0,0,-1px) scale(1); opacity:1;}
100% {transform: translate3d(0,${-150*a}%,-1px) scale(.6); opacity:0;}
`];return{animation:t?`${y(s)} 0.35s cubic-bezier(.21,1.02,.73,1) forwards`:`${y(r)} 0.4s forwards cubic-bezier(.06,.71,.55,1)`}})(e.position||t||"top-center",e.visible):{opacity:0},i=o.createElement(q,{toast:e}),n=o.createElement(K,{...e.ariaProps},v(e.message,e));return o.createElement(V,{className:e.className,style:{...r,...a,...e.style}},"function"==typeof s?s({icon:i,message:n}):o.createElement(o.Fragment,null,i,n))});i=o.createElement,u.p=void 0,b=i,g=void 0,h=void 0;var Q=({id:e,className:t,style:a,onHeightUpdate:s,children:r})=>{let i=o.useCallback(t=>{if(t){let a=()=>{s(e,t.getBoundingClientRect().height)};a(),new MutationObserver(a).observe(t,{subtree:!0,childList:!0,characterData:!0})}},[e,s]);return o.createElement("div",{ref:i,className:t,style:a},r)},X=f`
  z-index: 9999;
  > * {
    pointer-events: auto;
  }
`,ee=({reverseOrder:e,position:t="top-center",toastOptions:a,gutter:s,children:r,toasterId:i,containerStyle:n,containerClassName:l})=>{let{toasts:d,handlers:c}=((e,t="default")=>{let{toasts:a,pausedAt:s}=((e={},t=N)=>{let[a,s]=(0,o.useState)(E[t]||A),r=(0,o.useRef)(E[t]);(0,o.useEffect)(()=>(r.current!==E[t]&&s(E[t]),C.push([t,s]),()=>{let e=C.findIndex(([e])=>e===t);e>-1&&C.splice(e,1)}),[t]);let i=a.toasts.map(t=>{var a,s,r;return{...e,...e[t.type],...t,removeDelay:t.removeDelay||(null==(a=e[t.type])?void 0:a.removeDelay)||(null==e?void 0:e.removeDelay),duration:t.duration||(null==(s=e[t.type])?void 0:s.duration)||(null==e?void 0:e.duration)||D[t.type],style:{...e.style,...null==(r=e[t.type])?void 0:r.style,...t.style}}});return{...a,toasts:i}})(e,t),r=(0,o.useRef)(new Map).current,i=(0,o.useCallback)((e,t=H)=>{if(r.has(e))return;let a=setTimeout(()=>{r.delete(e),n({type:4,toastId:e})},t);r.set(e,a)},[]);(0,o.useEffect)(()=>{if(s)return;let e=Date.now(),r=a.map(a=>{if(a.duration===1/0)return;let s=(a.duration||0)+a.pauseDuration-(e-a.createdAt);if(s<0){a.visible&&M.dismiss(a.id);return}return setTimeout(()=>M.dismiss(a.id,t),s)});return()=>{r.forEach(e=>e&&clearTimeout(e))}},[a,s,t]);let n=(0,o.useCallback)($(t),[t]),l=(0,o.useCallback)(()=>{n({type:5,time:Date.now()})},[n]),d=(0,o.useCallback)((e,t)=>{n({type:1,toast:{id:e,height:t}})},[n]),c=(0,o.useCallback)(()=>{s&&n({type:6,time:Date.now()})},[s,n]),u=(0,o.useCallback)((e,t)=>{let{reverseOrder:s=!1,gutter:r=8,defaultPosition:i}=t||{},o=a.filter(t=>(t.position||i)===(e.position||i)&&t.height),n=o.findIndex(t=>t.id===e.id),l=o.filter((e,t)=>t<n&&e.visible).length;return o.filter(e=>e.visible).slice(...s?[l+1]:[0,l]).reduce((e,t)=>e+(t.height||0)+r,0)},[a]);return(0,o.useEffect)(()=>{a.forEach(e=>{if(e.dismissed)i(e.id,e.removeDelay);else{let t=r.get(e.id);t&&(clearTimeout(t),r.delete(e.id))}})},[a,i]),{toasts:a,handlers:{updateHeight:d,startPause:l,endPause:c,calculateOffset:u}}})(a,i);return o.createElement("div",{"data-rht-toaster":i||"",style:{position:"fixed",zIndex:9999,top:16,left:16,right:16,bottom:16,pointerEvents:"none",...n},className:l,onMouseEnter:c.startPause,onMouseLeave:c.endPause},d.map(a=>{let i,n,l=a.position||t,d=c.calculateOffset(a,{reverseOrder:e,gutter:s,defaultPosition:t}),u=(i=l.includes("top"),n=l.includes("center")?{justifyContent:"center"}:l.includes("right")?{justifyContent:"flex-end"}:{},{left:0,right:0,display:"flex",position:"absolute",transition:j()?void 0:"all 230ms cubic-bezier(.21,1.02,.73,1)",transform:`translateY(${d*(i?1:-1)}px)`,...i?{top:0}:{bottom:0},...n});return o.createElement(Q,{id:a.id,key:a.id,onHeightUpdate:c.updateHeight,className:a.visible?X:"",style:u},"custom"===a.type?v(a.message,a):r?r(a):o.createElement(W,{toast:a,position:l}))}))},et=M},8688:(e,t,a)=>{"use strict";a.d(t,{$O:()=>N,Cn:()=>n,DB:()=>j,EB:()=>u,FK:()=>p,H2:()=>c,Io:()=>b,Np:()=>y,OM:()=>l,VM:()=>o,Vd:()=>m,Vk:()=>w,Wr:()=>g,Yh:()=>i,tS:()=>d,tU:()=>h,yh:()=>v,z$:()=>x,zu:()=>f});var s=a(3063),r=a(9674);async function i(e){await (0,s.BN)((0,s.H9)(r.db,"users",e.uid),{...e,updatedAt:(0,s.O5)()},{merge:!0})}async function o(e){let t=await (0,s.x7)((0,s.H9)(r.db,"users",e));return t.exists()?t.data():null}async function n(e){await (0,s.gS)((0,s.rJ)(r.db,"leads"),{...e,createdAt:(0,s.O5)()})}async function l(e){await (0,s.gS)((0,s.rJ)(r.db,"leads"),{...e,leadType:"whatsapp",createdAt:(0,s.O5)()})}async function d(){return(await (0,s.GG)((0,s.P)((0,s.rJ)(r.db,"leads"),(0,s.My)("createdAt","desc")))).docs.map(e=>({id:e.id,...e.data()}))}async function c(e,t){await (0,s.mZ)((0,s.H9)(r.db,"leads",e),{contacted:!0,contactedAt:(0,s.O5)(),notes:t})}async function u(e){return(await (0,s.gS)((0,s.rJ)(r.db,"orders"),{...e,createdAt:(0,s.O5)()})).id}async function p(e){return(await (0,s.GG)((0,s.P)((0,s.rJ)(r.db,"orders"),(0,s._M)("userId","==",e),(0,s.My)("createdAt","desc")))).docs.map(e=>({id:e.id,...e.data()}))}async function m(){return(await (0,s.GG)((0,s.P)((0,s.rJ)(r.db,"orders"),(0,s.My)("createdAt","desc")))).docs.map(e=>({id:e.id,...e.data()}))}async function f(){return(await (0,s.GG)((0,s.P)((0,s.rJ)(r.db,"reviews"),(0,s.My)("createdAt","desc")))).docs.map(e=>({id:e.id,...e.data()}))}async function b(e){await (0,s.mZ)((0,s.H9)(r.db,"reviews",e),{status:"approved"})}async function g(e){await (0,s.kd)((0,s.H9)(r.db,"reviews",e))}async function h(e){await (0,s.gS)((0,s.rJ)(r.db,"affiliate_requests"),{...e,status:"pending",createdAt:(0,s.O5)()})}async function y(){return(await (0,s.GG)((0,s.P)((0,s.rJ)(r.db,"affiliate_requests"),(0,s.My)("createdAt","desc")))).docs.map(e=>({id:e.id,...e.data()}))}async function x(e,t,a){let i=t.replace(/\s/g,"").toUpperCase().slice(0,4),o=`${i}${a}`;return await (0,s.BN)((0,s.H9)(r.db,"coupons",o),{code:o,affiliateId:e,affiliateName:t,discountPercent:a,usageCount:0,totalRevenue:0,isActive:!0,createdAt:(0,s.O5)()}),await (0,s.mZ)((0,s.H9)(r.db,"affiliate_requests",e),{status:"approved",couponCode:o,approvedAt:(0,s.O5)()}),o}async function v(e){await (0,s.mZ)((0,s.H9)(r.db,"affiliate_requests",e),{status:"rejected"})}async function w(e){let t=await (0,s.x7)((0,s.H9)(r.db,"coupons",e.toUpperCase()));if(!t.exists())return null;let a=t.data();return a.isActive?a:null}async function j(){return(await (0,s.GG)((0,s.rJ)(r.db,"coupons"))).docs.map(e=>({...e.data()}))}async function N(e,t){let a=(0,s.H9)(r.db,"coupons",e),i=await (0,s.x7)(a);if(i.exists()){let e=i.data();await (0,s.mZ)(a,{usageCount:(e.usageCount||0)+1,totalRevenue:(e.totalRevenue||0)+t})}}},9410:(e,t,a)=>{Promise.resolve().then(a.bind(a,7348))},9674:(e,t,a)=>{"use strict";a.d(t,{db:()=>l,j2:()=>d});var s=a(7873),r=a(3063),i=a(9997),o=a(9058);let n=0===(0,s.Dk)().length?(0,s.Wp)({apiKey:"AIzaSyDh-h4QTOuUJpbw-5rUJDpSKTZ-CbolcCc",authDomain:"at-herbal-aushadi.firebaseapp.com",projectId:"at-herbal-aushadi",storageBucket:"at-herbal-aushadi.firebasestorage.app",messagingSenderId:"392112351654",appId:"1:392112351654:web:bc90255319ac3b81d58767"}):(0,s.Dk)()[0],l=(0,r.aU)(n),d=(0,i.xI)(n);(0,o.c7)(n)}},e=>{e.O(0,[4,981,500,119,441,794,358],()=>e(e.s=9410)),_N_E=e.O()}]);