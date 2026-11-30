import { Reveal } from "./ui";

export function PositioningSection() {
  return (
    <section className="bg-[#18251E] px-5 py-20 text-[#F7F3EE] md:px-12 md:py-28">
      <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
        <Reveal><p className="eyebrow mb-6 text-white/45">BUILT FROM AFRICA. LOOKING OUTWARD.</p><h2 className="display text-5xl leading-[.98] md:text-7xl">A wider view of <em className="text-[#A9B9AE]">beauty and culture.</em></h2></Reveal>
        <Reveal delay={100}><p className="text-lg leading-relaxed text-white/75 md:text-xl">Bloomlinx is being built from Africa with an international outlook. We bring a brand-first perspective to creator discovery and campaign development, considering the people, cultural context and audiences relevant to each brief.</p><p className="mt-6 leading-relaxed text-white/60">For brands, that means the opportunity to explore creator voices and audience perspectives beyond familiar markets. Any production efficiencies, market access or campaign outcomes are assessed case by case rather than assumed.</p></Reveal>
      </div>
    </section>
  );
}

export function CampaignStructureSection() {
  const steps = ["Brief", "Creators", "Assets", "Paid activation", "Optimisation"];
  const descriptions = [
    "Understand the brand, objective, audience and market.",
    "Identify creators whose audience and content fit the brief.",
    "Plan and produce creator-led UGC with agreed deliverables.",
    "Activate eligible creative through TikTok Spark Ads or Meta Partnership Ads.",
    "Review agreed performance signals and refine the next decisions."
  ];
  return (
    <section className="px-5 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-[1440px]">
        <Reveal><p className="eyebrow mb-5 text-forest/50">WHAT A CAMPAIGN LOOKS LIKE</p><h2 className="display max-w-4xl text-5xl leading-[.98] md:text-7xl">One brief. <em className="text-rose">Connected execution.</em></h2><p className="mt-6 max-w-2xl text-base leading-relaxed text-forest/65 md:text-lg">A typical engagement moves through a clear sequence. The scope, creators, deliverables, media plan and reporting are agreed for each campaign.</p></Reveal>
        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-forest/15 sm:grid-cols-2 lg:grid-cols-5">{steps.map((step,index)=><Reveal key={step} delay={index*50}><article className="h-full bg-[#F5F0E6] p-6 md:p-7"><p className="text-xs tracking-[.2em] text-forest/45">0{index+1}</p><h3 className="display mt-8 text-2xl md:text-3xl">{step}</h3><p className="mt-3 text-sm leading-relaxed text-forest/65">{descriptions[index]}</p></article></Reveal>)}</div>
      </div>
    </section>
  );
}

export function BestFitSection() {
  return (
    <section className="bg-[#F1EAE0] px-5 py-20 md:px-12 md:py-28">
      <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
        <Reveal><p className="eyebrow mb-5 text-forest/50">WHO WE WORK BEST WITH</p><h2 className="display text-5xl leading-[.98] md:text-7xl">Beauty brands with <em className="text-rose">somewhere to go.</em></h2></Reveal>
        <Reveal delay={100}><p className="text-lg leading-relaxed text-forest/70">We are best suited to emerging and growth-stage beauty brands looking to clarify their campaign direction, create social-first content or connect creator-led production with paid social.</p><div className="mt-8 grid gap-6 border-t border-forest/15 pt-7 sm:grid-cols-3"><div><p className="eyebrow text-forest/45">CATEGORIES</p><p className="mt-3 leading-relaxed">Skincare, makeup, haircare, fragrance and relevant wellness brands.</p></div><div><p className="eyebrow text-forest/45">STAGE</p><p className="mt-3 leading-relaxed">Emerging and growth-stage brands with a clear product and campaign objective.</p></div><div><p className="eyebrow text-forest/45">MARKETS</p><p className="mt-3 leading-relaxed">African and international markets, assessed against each brief.</p></div></div><a href="/contact#enquiry" className="mt-8 inline-flex rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-cream">Book a Discovery Call</a></Reveal>
      </div>
    </section>
  );
}
