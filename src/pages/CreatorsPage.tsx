import { ArrowRight, ArrowUpRight, Instagram, Video } from "lucide-react";
import { Reveal, PillButton } from "../components/ui";

const talent = [
  { name:"Julia Tsao", handle:"@ChicAndRise", platform:"TikTok", followers:"72.2K", proof:"14.7M likes", image:"https://www.bloomlinxagency.com/images/creators/julia-tsao.jpg", tier:"MID-TIER" },
  { name:"Lora Muruha", handle:"@lora.decoded", platform:"TikTok + Instagram", followers:"9.9K TikTok", proof:"1.5M post views / 28d", image:"https://www.bloomlinxagency.com/images/creators/lora-muruha.jpg", tier:"NANO / MICRO" },
  { name:"Oreva Arupi", handle:"@skinwithreva", platform:"TikTok + Instagram", followers:"45.6K TikTok", proof:"288K likes", image:"https://www.bloomlinxagency.com/images/creators/oreva-arupi.jpg", tier:"MICRO" },
  { name:"Alaric", handle:"Creator profile", platform:"Profile details on request", followers:"3,632", proof:"280.8K likes", image:"https://www.bloomlinxagency.com/images/creators/alaric.jpg", tier:"NANO" },
  { name:"Diya Shrestha", handle:"Creator profile", platform:"Profile details on request", followers:"1,525", proof:"38.5K likes", image:"https://www.bloomlinxagency.com/images/creators/diya-shrestha.jpg", tier:"NANO" },
  { name:"Mimi", handle:"Creator profile", platform:"Profile details on request", followers:"1,232", proof:"2,287 likes", image:"https://www.bloomlinxagency.com/images/creators/mimi.jpg", tier:"NANO" },
];

const tiers = [
  { range:"1K–10K", name:"Nano", copy:"May suit focused product storytelling, community-led recommendations and early commercial collaborations." },
  { range:"10K–100K", name:"Micro", copy:"Can offer a strong balance of audience connection, consistent content and repeat partnership potential." },
  { range:"100K–500K", name:"Mid-tier", copy:"May be suited to broader ambassador relationships, ongoing brand partnerships and larger creative briefs." },
  { range:"500K+", name:"Macro", copy:"Can support larger-scale collaborations that require careful planning, clear usage terms and coordinated delivery." },
];

export default function CreatorsPage() {
  return (
    <main className="pt-[76px] md:pt-[92px]">
      <section className="bg-[#EDE5D9] px-5 py-20 md:px-12 md:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-[1.15fr_.85fr] lg:items-end">
          <Reveal><p className="eyebrow mb-7 text-forest/55">A DIVISION OF BLOOMLINX AGENCY</p><h1 className="display max-w-5xl text-[clamp(3.5rem,8vw,7.5rem)] leading-[.91]">Bloomlinx <em className="text-rose">Talent Management.</em></h1></Reveal>
          <Reveal delay={100}><p className="text-lg leading-relaxed text-forest/75 md:text-xl">We represent selected beauty and lifestyle creators, build their commercial opportunities and support the careers behind the content.</p><div className="mt-7 flex flex-wrap gap-2 text-xs font-medium text-forest/65"><span className="rounded-full border border-forest/20 px-3 py-2">Creator representation</span><span className="rounded-full border border-forest/20 px-3 py-2">Commercial opportunities</span><span className="rounded-full border border-forest/20 px-3 py-2">Career development</span></div><a href="#join" className="mt-8 inline-flex items-center gap-3 rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-cream">Explore representation <ArrowRight size={17}/></a></Reveal>
        </div>
      </section>

      <section className="px-5 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-[1440px]">
          <Reveal><div className="flex flex-col justify-between gap-5 border-b border-forest/15 pb-8 md:flex-row md:items-end"><div><p className="eyebrow mb-5 text-forest/50">SELECTED TALENT</p><h2 className="display text-5xl leading-[.98] md:text-7xl">Distinct voices. <em className="text-rose">Different strengths.</em></h2></div><p className="max-w-md text-sm leading-relaxed text-forest/65 md:text-base">A starting network of creators whose content and audiences span beauty and lifestyle. Selection for each brief is based on fit, not a follower-count leaderboard.</p></div></Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {talent.map((person,i)=><Reveal key={person.name} delay={(i%3)*70}><article className="group"><div className="relative aspect-[4/5] overflow-hidden rounded-[20px] bg-[#E5DCD1]"><img src={person.image} alt={person.name} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.035]"/><span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3 py-1.5 text-[10px] font-semibold tracking-[.15em] text-forest">{person.tier}</span></div><div className="flex items-start justify-between gap-3 pt-5"><div><h3 className="display text-3xl">{person.name}</h3><p className="mt-1 text-sm text-forest/55">{person.handle} · {person.platform}</p></div><ArrowUpRight size={18} className="mt-1 text-forest/45"/></div><div className="mt-4 flex gap-8 border-t border-forest/15 pt-4"><div><p className="text-[10px] uppercase tracking-[.14em] text-forest/45">Audience</p><p className="mt-1 text-sm font-semibold">{person.followers}</p></div><div><p className="text-[10px] uppercase tracking-[.14em] text-forest/45">Profile signal</p><p className="mt-1 text-sm font-semibold">{person.proof}</p></div></div></article></Reveal>)}
          </div>
          <p className="mt-7 text-xs leading-relaxed text-forest/50">Figures are approximate, taken from public profiles or analytics shared by creators, and change over time. Profiles are shown with their consent as a starting network.</p>
        </div>
      </section>

      <section className="bg-[#18251E] px-5 py-20 text-[#F7F3EE] md:px-12 md:py-28">
        <div className="mx-auto max-w-[1440px]">
          <Reveal><p className="eyebrow mb-5 text-white/45">CREATOR TIERS</p><h2 className="display max-w-4xl text-5xl leading-[.98] md:text-7xl">Different scale. <em className="text-[#F3C7D2]">Different strengths.</em></h2><p className="mt-6 max-w-2xl leading-relaxed text-white/60">Audience size is one part of commercial positioning. We also consider content quality, audience trust, geography, consistency and the kinds of partnerships that suit each creator's work.</p></Reveal>
          <div className="mt-12 grid gap-7 border-t border-white/20 pt-8 sm:grid-cols-2 xl:grid-cols-4">{tiers.map((t,i)=><Reveal key={t.name} delay={i*60}><article><p className="text-xs tracking-[.18em] text-white/40">{t.range}</p><h3 className="display mt-4 text-4xl">{t.name}</h3><p className="mt-4 text-sm leading-relaxed text-white/60">{t.copy}</p></article></Reveal>)}</div>
          <p className="mt-10 border-t border-white/15 pt-6 text-sm leading-relaxed text-white/50">Follower count does not determine a creator's value. We look at the full picture and build a representation approach around individual strengths and goals.</p>
        </div>
      </section>

      <section className="px-5 py-20 md:px-12 md:py-28">
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <Reveal><div className="aspect-[4/5] overflow-hidden rounded-[24px] bg-[#E5DCD1]"><img src="https://www.bloomlinxagency.com/images/creators/campaign-brief.jpg" alt="A creator preparing for a brand campaign" loading="lazy" className="h-full w-full object-cover"/></div></Reveal>
          <Reveal delay={100}><p className="eyebrow mb-5 text-forest/50">OUR ROLE</p><h2 className="display text-5xl leading-[.98] md:text-7xl">More than a booking. <em className="text-rose">A career partnership.</em></h2><p className="mt-7 text-lg leading-relaxed text-forest/70">We work with selected creators beyond individual introductions. From commercial positioning and opportunity development to negotiation, partnership coordination and campaign delivery, our role is to help creators build stronger, more considered careers.</p><div className="mt-8 space-y-4 text-sm text-forest/70"><p>01 — Commercial positioning and opportunity development</p><p>02 — Partnership conversations and negotiation support</p><p>03 — Clear campaign requirements and coordination</p><p>04 — Long-term development built around each creator's goals</p></div></Reveal>
        </div>
      </section>

      <section id="join" className="bg-[#F1EAE0] px-5 py-20 md:px-12 md:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
          <Reveal><p className="eyebrow mb-5 text-forest/50">START A CONVERSATION</p><h2 className="display text-5xl leading-[.98] md:text-7xl">Let us get to know <em className="text-rose">your work.</em></h2><p className="mt-6 max-w-md leading-relaxed text-forest/65">We review content quality, audience fit, positioning and commercial goals. Representation is selective; an application is the beginning of a conversation, not a promise of acceptance.</p></Reveal>
          <Reveal delay={100}><div className="space-y-6 border-t border-forest/15 pt-7"><div><h3 className="display text-3xl">Thoughtful representation.</h3><p className="mt-2 leading-relaxed text-forest/65">We consider your content, audience, positioning and commercial goals before discussing a potential fit.</p></div><div><h3 className="display text-3xl">Clear terms.</h3><p className="mt-2 leading-relaxed text-forest/65">Responsibilities, fees, usage rights and working arrangements are discussed before representation begins.</p></div><div><h3 className="display text-3xl">Your interests matter.</h3><p className="mt-2 leading-relaxed text-forest/65">Opportunities and campaign details are discussed with you before you make any commitment.</p></div><div><h3 className="display text-3xl">Selective by design.</h3><p className="mt-2 leading-relaxed text-forest/65">We take time to assess whether there is a genuine fit for both sides.</p></div><a href="https://www.bloomlinxagency.com/creators#join" target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 rounded-full bg-forest px-7 py-4 text-sm font-semibold text-cream">Apply for representation <ArrowUpRight size={17}/></a><p className="text-xs leading-relaxed text-forest/45">The application currently opens on Bloomlinx's official creator application page.</p></div></Reveal>
        </div>
      </section>
      <section className="bg-[#F3CBD5] px-5 py-16 md:px-12 md:py-24"><div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 md:flex-row md:items-end"><div><p className="eyebrow mb-5 text-forest/55">FOR BRANDS</p><h2 className="display max-w-3xl text-5xl leading-[.98] md:text-7xl">Looking for the <em>right creator?</em></h2></div><PillButton href="/#contact">Discuss a campaign <ArrowRight size={17}/></PillButton></div></section>
    </main>
  );
}
