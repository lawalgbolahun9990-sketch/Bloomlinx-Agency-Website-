import { useEffect } from "react";

declare global { interface Window { va?: (event:string,data?:Record<string,unknown>)=>void } }

export default function Analytics(){
  useEffect(()=>{
    if(import.meta.env.VITE_ANALYTICS_ENABLED!=="true")return;
    if(document.querySelector('script[data-bloomlinx-analytics="true"]'))return;
    const script=document.createElement("script");
    script.src="/_vercel/insights/script.js";script.defer=true;script.dataset.bloomlinxAnalytics="true";
    document.head.appendChild(script);
  },[]);
  return null;
}
