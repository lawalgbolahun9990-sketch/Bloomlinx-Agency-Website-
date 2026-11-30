declare global { interface Window { va?: (event:string,data?:Record<string,unknown>)=>void } }

export function trackEvent(name:string){
  if(import.meta.env.VITE_ANALYTICS_ENABLED!=="true")return;
  if(typeof window!=="undefined")window.va?.("event",{name});
}
