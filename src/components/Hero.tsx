import { Target,PlayCircle,ChartColumn,Globe2 } from "lucide-react";

const heroFeatures=[
  {number:"01",title:"Brand-First Strategy",detail:"Built around your goals.",Icon:Target},
  {number:"02",title:"Creator-Led Creative",detail:"Made for your audience.",Icon:PlayCircle},
  {number:"03",title:"Connected Paid Social",detail:"Creative and media together.",Icon:ChartColumn},
  {number:"04",title:"Global Perspective",detail:"Built from Africa. Looking outward.",Icon:Globe2},
];

export default function Hero(){
 return <header id="top" className="relative isolate flex min-h-[820px] flex-col overflow-hidden bg-[#F5F0E7] md:min-h-[min(900px,100svh)]">
  <img src="/images/hero.png" alt="Beauty portrait holding a skincare product" width={1800} height={1200} className="absolute inset-0 h-full w-full object-cover object-[72%_center]" fetchPriority="high" decoding="async"/>
  <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(250,247,239,0.98)_0%,rgba(250,247,239,0.94)_31%,rgba(250,247,239,0.70)_43%,rgba(250,247,239,0.12)_65%,rgba(250,247,239,0.02)_100%)]"/>
  <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(250,247,239,0.12),transparent_28%)]"/>
  <div className="relative z-10 mx-auto flex w-full max-w-[1680px] flex-1 flex-col justify-center px-6 pb-36 pt-32 md:px-12 md:pb-36 md:pt-36">
   <div className="max-w-[590px]">
    <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.22em] text-forest/70 md:text-xs md:tracking-[0.24em]">Built from Africa. Looking outward.</p>
    <h1 className="display max-w-[590px] text-[clamp(3.2rem,5.2vw,5rem)] leading-[0.91] tracking-[-0.045em] text-forest">
      <span className="block">Converting Creator</span>
      <span className="block">Influence into</span>
      <span className="block"><span className="text-rose">Measurable</span> Brand</span>
      <span className="block text-rose">Growth.</span>
    </h1>
    <p className="mt-7 max-w-[550px] text-base leading-[1.5] text-forest/75 md:text-[19px]">Bloomlinx is an independent beauty creative and performance advertising agency. We connect creator-led UGC production and paid social through one brand-first approach for beauty brands in African and international markets.</p>
    <div className="mt-8 flex flex-wrap items-center gap-6">
      <a href="/contact#enquiry" className="inline-flex min-h-12 items-center justify-center rounded-full bg-forest px-7 py-3.5 text-sm font-semibold text-cream shadow-md transition hover:bg-moss">Book a Discovery Call</a>
      <a href="/how-we-work" className="inline-flex min-h-12 items-center border-b border-forest pb-0.5 text-sm font-medium text-forest transition hover:text-rose hover:border-rose">Explore Our Approach</a>
    </div>
   </div>
  </div>
  <div className="absolute inset-x-5 bottom-4 z-20 mx-auto grid max-w-[1600px] grid-cols-2 overflow-hidden rounded-[28px] border border-white/70 bg-[rgba(250,249,245,0.94)] px-4 py-4 shadow-[0_12px_50px_rgba(36,42,37,0.10)] backdrop-blur-xl md:inset-x-7 md:bottom-0 md:grid-cols-4 md:rounded-t-[30px] md:rounded-b-none md:px-5 md:py-7">
   {heroFeatures.map(({number,title,detail,Icon},index)=><div key={number} className={"flex min-h-[76px] items-center gap-3 px-2 py-2 md:gap-4 md:px-5 "+(index%2===1?"border-l border-forest/10":"")+(index>=2?"border-t border-forest/10 md:border-t-0":"")+(index===2?"md:border-l":"")}>
    <div className="flex shrink-0 items-center gap-2 md:gap-3">
     <span className="display text-xl text-rose md:text-2xl">{number}</span>
     <Icon aria-hidden="true" size={30} strokeWidth={1.5} className="text-forest md:h-10 md:w-10"/>
    </div>
    <div className="min-w-0"><p className="text-[12px] font-semibold leading-tight text-forest md:text-base">{title}</p><p className="mt-1 text-[10px] leading-snug text-forest/55 md:text-xs">{detail}</p></div>
   </div>)}
  </div>
 </header>;
}
