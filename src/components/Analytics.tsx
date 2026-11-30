import { useEffect } from "react";
declare global { interface Window { va?: (event:string,data?:Record<string,unknown>)=>void } }
export default function Analytics(){
 useEffect(()=>{
  if(import.meta.env.VITE_ANALYTICS_ENABLED!=="true")return;
  if(!document.querySelector('script[data-bloomlinx-analytics="true"]')){const script=document.createElement("script");script.src="/_vercel/insights/script.js";script.defer=true;script.dataset.bloomlinxAnalytics="true";document.head.appendChild(script);}
  const onClick=(event:MouseEvent)=>{const target=event.target;if(!(target instanceof Element))return;const link=target.closest("a");if(link?.textContent?.replace(/\s+/g," ").trim().includes("Book a Discovery Call"))window.va?.("event",{name:"discovery_call_cta_click"});};
  document.addEventListener("click",onClick);return()=>document.removeEventListener("click",onClick);
 },[]);
 return null;
}
