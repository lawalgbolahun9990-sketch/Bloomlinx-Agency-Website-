import { ArrowRight } from "lucide-react";
import { Reveal } from "./ui";
const services=[
 ["01","Creative strategy","briefs and direction built around your product and goal."],
 ["02","Creator UGC","matched creators, filmed and edited for TikTok and Instagram."],
 ["03","Paid social","top content run as TikTok Spark Ads and Meta Partnership Ads."],
 ["04","Reporting","clear results, and we double down on what works."]
];
const steps=[
 ["Brief","We define the product, audience, market and campaign goal."],
 ["Creators","We identify creators whose audience and content fit the brief."],
 ["Content","Creators film and edit content for TikTok and Instagram."],
 ["Paid and optimise","We run selected content as ads, review performance and improve."]
];
export function ProofStrip(){
 const figures=[["[NUMBER 1 + label]","[LABEL 1]"],["[NUMBER 2 + label]","[LABEL 2]"],["[NUMBER 3 + label]","[LABEL 3]"]];
 return <section aria-label="Bloomlinx at a glance" className="bg-[#F1EAE0] px-5 py-10 md:px-12 md:py-14"><div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-7 sm:grid-cols-3 sm:gap-5">{figures.map(([value,label])=><div key={value} className="border-l border-forest/20 pl-5"><p className="display text-4xl leading-none text-forest md:text-5xl">{value}</p><p className="mt-3 text-sm text-forest/65">{label}</p></div>)}</div></section>;
}
export function HomeServices(){
 return <section id="services" className="px-5 py-16 md:px-12 md:py-24"><div className="mx-auto max-w-[1440px]"><Reveal><p className="eyebrow mb-4 text-forest/50">SERVICES</p><h2 className="display max-w-4xl text-5xl leading-[.98] md:text-7xl">What we <em className="text-rose">do.</em></h2></Reveal><div className="mt-9 grid gap-3 sm:grid-cols-2">{services.map(([n,title,copy])=><Reveal key={n}><a href="/services" className="group flex min-h-[170px] flex-col justify-between rounded-2xl border border-forest/15 bg-[#F7F3EE] p-6 transition hover:border-rose/60 md:min-h-[190px] md:p-8"><div className="flex items-start justify-between"><span className="text-xs tracking-[.2em] text-forest/45">{n}</span><ArrowRight size={18} className="text-rose transition-transform group-hover:translate-x-1"/></div><div><h3 className="display text-3xl md:text-4xl">{title}</h3><p className="mt-2 max-w-md text-sm leading-relaxed text-forest/65">{copy}</p></div></a></Reveal>)}</div><a href="/services" className="mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-forest underline underline-offset-4">Explore all services <ArrowRight size={16}/></a></div></section>;
}
export function HomeProcess(){
 return <section className="bg-[#18251E] px-5 py-16 text-[#F7F3EE] md:px-12 md:py-24"><div className="mx-auto max-w-[1440px]"><Reveal><p className="eyebrow mb-4 text-white/45">HOW IT WORKS</p><h2 className="display max-w-4xl text-5xl leading-[.98] md:text-7xl">From brief to <em className="text-[#F4CBD7]">campaign.</em></h2></Reveal><div className="mt-10 grid gap-0 sm:grid-cols-2 xl:grid-cols-4">{steps.map(([title,copy],i)=><Reveal key={title}><article className="h-full border-t border-white/20 py-6 pr-5 sm:mr-5 md:py-8"><span className="text-xs tracking-[.2em] text-white/45">0{i+1}</span><h3 className="display mt-6 text-3xl md:text-4xl">{title}</h3><p className="mt-3 max-w-xs text-sm leading-relaxed text-white/65">{copy}</p></article></Reveal>)}</div><a href="/how-we-work" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#F4CBD7] underline underline-offset-4">See the full process <ArrowRight size={16}/></a></div></section>;
}
export function ClosingCTA(){
 return <section className="bg-[#F4CBD7] px-5 py-16 md:px-12 md:py-24"><div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-7 md:flex-row md:items-end"><div><p className="eyebrow mb-5 text-forest/55">START A CONVERSATION</p><h2 className="display max-w-3xl text-5xl leading-[.98] md:text-7xl">Have a campaign <em>in mind?</em></h2><p className="mt-5 max-w-xl text-base leading-relaxed text-forest/75 md:text-lg">Tell us what you are building and what you want your next campaign to achieve.</p></div><a href="/contact#enquiry" className="inline-flex min-h-12 items-center justify-center rounded-full bg-forest px-7 py-4 text-sm font-semibold text-cream">Book a call <ArrowRight size={17}/></a></div></section>;
}
