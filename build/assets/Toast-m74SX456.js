import{c as n,R as m,j as e,r as l}from"./index-CnCUgxBG.js";import{A as x,m as p,X as u,C as h}from"./proxy-BbuHJket.js";/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g=[["path",{d:"M21.801 10A10 10 0 1 1 17 3.335",key:"yps3ct"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]],y=n("circle-check-big",g);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]],f=n("info",b),j=({message:r,type:t,onClose:s,duration:o=3e3})=>{l.useEffect(()=>{const i=setTimeout(()=>{s()},o);return()=>clearTimeout(i)},[o,s]);const a={success:e.jsx(y,{className:"h-5 w-5 text-green-600"}),error:e.jsx(h,{className:"h-5 w-5 text-red-600"}),info:e.jsx(f,{className:"h-5 w-5 text-blue-600"})},c={success:"bg-green-50 border-green-200",error:"bg-red-50 border-red-200",info:"bg-blue-50 border-blue-200"};return e.jsxs(p.div,{initial:{opacity:0,y:-50},animate:{opacity:1,y:0},exit:{opacity:0,y:-50},className:`fixed top-4 right-4 z-50 max-w-md rounded-lg border ${c[t]} shadow-lg p-4 flex items-start gap-3`,children:[a[t],e.jsx("p",{className:"flex-1 text-sm",children:r}),e.jsx("button",{onClick:s,className:"text-gray-500 hover:text-gray-700",children:e.jsx(u,{className:"h-4 w-4"})})]})},N=({toasts:r,removeToast:t})=>e.jsx(x,{children:r.map((s,o)=>e.jsx("div",{style:{top:`${4+o*5}rem`},children:e.jsx(j,{message:s.message,type:s.type,onClose:()=>t(s.id)})},s.id))}),v=()=>{const[r,t]=m.useState([]);return{toasts:r,addToast:(a,c="info")=>{const i=Math.random().toString(36).substr(2,9);t(d=>[...d,{id:i,message:a,type:c}])},removeToast:a=>{t(c=>c.filter(i=>i.id!==a))}}};export{y as C,N as T,v as u};
