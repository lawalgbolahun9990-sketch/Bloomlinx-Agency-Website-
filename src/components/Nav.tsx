import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";

export function Logo({className=""}:{className?:string}) {
  return <a href="/" className={"inline-flex items-center gap-2.5 text-forest "+className} aria-label="Bloomlinx home">
    <img src="/favicon.svg" alt="" aria-hidden="true" className="h-8 w-8 shrink-0 object-contain md:h-9 md:w-9"/>
    <span className="flex flex-col items-start gap-[3px] font-brand text-forest"><span className="text-[1.42rem] font-extrabold leading-[0.9] tracking-[-0.055em] md:text-[1.62rem]">Bloomlinx</span><span className="pl-[1px] text-[0.72rem] font-bold uppercase leading-none tracking-[0.25em] md:text-[0.78rem]">Agency</span></span>
  </a>;
}
const approach=[{label:"The Bloomlinx lens",href:"/#approach"},{label:"How we work",href:"/how-we-work"},{label:"Campaign Fit Studio",href:"/studio"}];
const services=[{label:"Creative strategy",href:"/services"},{label:"UGC production",href:"/services"},{label:"Paid social",href:"/services"},{label:"Performance focus",href:"/services"}];
function Dropdown({label,items,active}:{label:string;items:{label:string;href:string}[];active:boolean}) {
  return <details className="group relative"><summary className={"flex cursor-pointer list-none items-center gap-1.5 rounded-full border px-3 py-2 text-[0.95rem] font-semibold transition hover:border-forest/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose "+(active?"border-forest/60 text-forest":"border-current/35")}>{label}<ChevronDown size={15} className="transition-transform group-open:rotate-180"/></summary><div className="absolute left-1/2 top-full z-50 w-56 -translate-x-1/2 pt-3"><div className="rounded-2xl border border-forest/10 bg-cream p-2 text-forest shadow-xl">{items.map(item=><a key={item.label} href={item.href} className="block rounded-xl px-4 py-2.5 text-sm transition-colors hover:bg-sand focus-visible:outline focus-visible:outline-2 focus-visible:outline-forest">{item.label}</a>)}</div></div></details>;
}
export default function Nav() {
  const [scrolled,setScrolled]=useState(false);const [open,setOpen]=useState(false);
  const path=window.location.pathname.replace(/\/+$/,"")||"/";
  const active=(href:string)=>href==="/" ? path==="/" : path===href||path.startsWith(href+"/");
  useEffect(()=>{const on=()=>setScrolled(window.scrollY>24);on();window.addEventListener("scroll",on,{passive:true});return()=>window.removeEventListener("scroll",on);},[]);
  useEffect(()=>{document.body.style.overflow=open?"hidden":"";return()=>{document.body.style.overflow="";};},[open]);
  const simple=[["Studio","/studio"],["Creators","/creators"],["About","/about"],["FAQ","/#faq"]];
  const tone=scrolled||open?"text-forest":"text-cream";
  return <>
    <nav aria-label="Main navigation" className={"fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 "+(scrolled||open?"border-forest/10 bg-cream/90 text-forest backdrop-blur-xl":"border-white/20 bg-transparent text-cream")}>
      <div className="mx-auto flex h-[76px] max-w-[1680px] items-center justify-between px-5 md:h-[92px] md:px-12">
        <Logo/>
        <div className="hidden items-center gap-4 font-semibold lg:flex">
          <Dropdown label="Our Approach" items={approach} active={active("/how-we-work")}/>
          <Dropdown label="Services" items={services} active={active("/services")}/>
          {simple.map(([label,href])=><a key={label} href={href} aria-current={active(href)?"page":undefined} className={"rounded-full px-2 py-2 text-[0.95rem] transition hover:opacity-65 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose "+(active(href)?"underline underline-offset-8":"")}>{label}</a>)}
          <a href="/contact#enquiry" className="group inline-flex items-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-cream shadow-md transition hover:bg-moss">Book a Discovery Call<ArrowRight size={16} className="transition-transform group-hover:translate-x-1"/></a>
        </div>
        <button onClick={()=>setOpen(value=>!value)} className="grid h-11 w-11 place-items-center rounded-full border border-current/30 lg:hidden" aria-label={open?"Close menu":"Open menu"} aria-expanded={open}>{open?<X size={20}/>:<Menu size={20}/>}</button>
      </div>
    </nav>
    <div className={"fixed inset-0 z-40 bg-cream pt-[96px] transition-all duration-300 lg:hidden "+(open?"visible opacity-100":"invisible opacity-0")} aria-hidden={!open}>
      <div className="flex h-full flex-col justify-between overflow-y-auto px-6 pb-10"><ul>{[["Our Approach","/#approach"],["Services","/services"],["How We Work","/how-we-work"],["Studio","/studio"],["Creators","/creators"],["About","/about"],["FAQ","/#faq"],["Contact","/contact"]].map(([label,href],i)=><li key={label} className="border-b border-forest/10"><a href={href} onClick={()=>setOpen(false)} aria-current={active(href)?"page":undefined} className="flex items-baseline justify-between py-3 text-[2rem] focus-visible:outline focus-visible:outline-2 focus-visible:outline-forest">{label}<span className="font-sans text-xs opacity-40">0{i+1}</span></a></li>)}</ul><a href="/contact#enquiry" onClick={()=>setOpen(false)} className="mt-8 flex items-center justify-between rounded-full bg-forest px-7 py-4 font-medium text-cream">Book a Discovery Call<ArrowRight size={18}/></a></div>
    </div>
  </>;
}
