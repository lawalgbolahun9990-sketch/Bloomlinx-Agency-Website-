import { TextLink } from "./ui";
const heroFigures=[["06","Creators in a sample shortlist"],["02","Paid social platforms"],["04","Campaign stages"]];
export default function Hero(){
 return <header id="top" className="relative flex min-h-[min(900px,100svh)] flex-col overflow-hidden md:min-h-[max(820px,100svh)]">
  <img src="/images/hero.png" alt="Beauty portrait holding a skincare product" width={1800} height={1200} className="hidden md:absolute md:inset-0 md:block md:h-full md:w-full md:object-cover md:object-[76%_center]" fetchPriority="high" decoding="async"/>
  <div className="absolute inset-0 hidden md:block md:bg-[linear-gradient(to_right,rgba(250,249,245,0.96)_0%,rgba(250,249,245,0.88)_32%,rgba(250,249,245,0.18)_72%,rgba(250,249,245,0.04)_100%)]"/>
  <div className="relative z-10 mx-auto flex w-full max-w-[1680px] flex-1 flex-col justify-center px-5 pb-14 pt-[118px] md:px-12 md:pb-20 md:pt-[150px]">
   <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-forest/75 md:text-xs md:tracking-[0.24em]">Built from Africa. Looking outward.</p>
   <h1 className="display flex max-w-[min(100%,48rem)] flex-col items-start text-left text-[clamp(2.45rem,5.2vw,4.5rem)] leading-[0.98] tracking-[-0.04em] [-webkit-text-stroke:0.45px_rgba(19,36,27,0.32)]"><span>Converting Creator</span><span>Influence into</span><span><span className="text-rose">Measurable</span>{" "}Brand <span className="text-rose">Growth.</span></span></h1>
   <p className="mt-5 max-w-[34rem] text-left text-base leading-[1.5] text-forest/85 md:mt-8 md:text-xl">Creator-led beauty content and paid social for brands in African and international markets.</p>
   <div className="mt-7 flex flex-wrap items-center gap-4 md:mt-10"><a href="/contact#enquiry" className="inline-flex min-h-12 items-center justify-center rounded-full bg-forest px-7 py-3.5 text-sm font-semibold text-cream shadow-md transition hover:bg-moss">Book a call</a><TextLink href="/how-we-work" className="inline-flex min-h-12 items-center text-forest">See how it works</TextLink></div>
   <div aria-label="Illustrative campaign snapshot" className="mt-8 grid max-w-[36rem] grid-cols-3 gap-3 border-t border-forest/20 pt-5 md:mt-10">
    {heroFigures.map(([value,label])=><div key={label} className="min-w-0"><p className="display text-3xl leading-none text-forest md:text-4xl">{value}</p><p className="mt-2 max-w-[9rem] text-[10px] leading-snug text-forest/65 md:text-xs">{label}</p></div>)}
   </div>
   <p className="mt-2 text-[9px] uppercase tracking-[0.12em] text-forest/40">Illustrative figures</p>
  </div>
  <div className="relative h-[340px] w-full md:hidden"><img src="/images/hero.png" alt="Beauty portrait holding a skincare product" width={1800} height={1200} className="h-full w-full object-cover object-[76%_center]" fetchPriority="high" decoding="async"/></div>
 </header>;
}
