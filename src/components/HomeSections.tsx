import { ArrowRight } from "lucide-react";
import { Reveal } from "./ui";
import { sampleCampaignData } from "../data/sampleCampaign";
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
 const figures=[["[NUMBER 1]","[LABEL 1]"],["[NUMBER 2]","[LABEL 2]"],["[NUMBER 3]","[LABEL 3]"]];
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




/*
 * Future real-campaign variant — enable only after written approval and verified data:
 * const caseStudy = {
 *   variant: "case-study",
 *   clientName: "[CLIENT NAME]",
 *   logo: "[CLIENT LOGO URL]",
 *   realMetrics: [{ label: "Reach", value: "[VERIFIED METRIC]" }],
 *   quote: "[APPROVED CLIENT QUOTE]",
 * };
 */

export function SampleCampaignSection() {
  const stages = [
    { name: "Brief", icon: "01", hint: "Set the direction" },
    { name: "Creators", icon: "02", hint: "Find the right voices" },
    { name: "Content", icon: "03", hint: "Make the creative" },
    { name: "Paid and results", icon: "04", hint: "Learn and optimise" },
  ];
  return (
    <section id="sample-campaign" className="overflow-hidden bg-cream px-5 py-16 md:px-12 md:py-24">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <div className="flex flex-wrap items-center gap-3">
            <p className="eyebrow text-forest/50">SAMPLE CAMPAIGN</p>
            <span className="rounded-full border border-rose/25 bg-rose/8 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-rose">Illustrative example</span>
          </div>
          <h2 className="display mt-4 max-w-4xl text-5xl leading-[.98] text-forest md:text-7xl">How a campaign <em className="text-rose">runs.</em></h2>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-forest/65 md:text-base">A fictional launch for {sampleCampaignData.brand}, taking a vitamin C serum to audiences in Nigeria and the UK.</p>
        </Reveal>

        <div className="relative mt-10 grid gap-4 lg:grid-cols-2 xl:grid-cols-4">
          <div aria-hidden="true" className="absolute left-[8%] right-[8%] top-7 hidden h-px bg-rose/25 xl:block" />
          {stages.map((stage, index) => (
            <Reveal key={stage.name} delay={index * 70}>
              <article className="relative flex h-full min-w-0 flex-col overflow-hidden rounded-[1.35rem] border border-forest/10 bg-[#F3F0E9] shadow-[0_16px_38px_-32px_rgba(36,42,37,.55)]">
                <div className="flex items-center justify-between border-b border-forest/10 px-5 py-4">
                  <div className="flex items-center gap-3">
                    <span className="relative z-10 grid h-11 w-11 place-items-center rounded-full border border-rose/30 bg-cream font-semibold text-rose shadow-sm">{stage.icon}</span>
                    <div><h3 className="display text-2xl text-forest">{stage.name}</h3><p className="mt-0.5 text-[10px] text-forest/50">{stage.hint}</p></div>
                  </div>
                  <span className="eyebrow text-[9px] text-forest/30">0{index+1}/04</span>
                </div>

                {index === 0 && <div className="flex-1 p-5">
                  <div className="rounded-xl bg-forest p-4 text-cream">
                    <p className="eyebrow text-[9px] text-white/50">BRAND / PRODUCT</p>
                    <p className="display mt-2 text-2xl">{sampleCampaignData.brand}</p>
                    <p className="mt-1 text-xs text-white/65">{sampleCampaignData.product}</p>
                  </div>
                  <div className="mt-4"><p className="eyebrow text-[9px] text-forest/45">CAMPAIGN GOAL</p><p className="mt-1 text-sm font-medium text-forest">{sampleCampaignData.goal}</p></div>
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <div className="rounded-xl bg-cream p-3"><p className="eyebrow text-[9px] text-forest/40">MARKETS</p><p className="mt-1 text-xs font-semibold text-forest">{sampleCampaignData.markets.join(" + ")}</p></div>
                    <div className="rounded-xl bg-cream p-3"><p className="eyebrow text-[9px] text-forest/40">BUDGET BAND</p><p className="mt-1 text-xs font-semibold text-forest">{sampleCampaignData.budgetBand.replace("Illustrative budget: ", "")}</p></div>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-forest/60"><span className="font-semibold text-forest">Audience:</span> {sampleCampaignData.audience}</p>
                </div>}

                {index === 1 && <div className="flex-1 p-4">
                  <div className="mb-3 flex items-center justify-between"><p className="eyebrow text-[9px] text-forest/45">MATCHED CREATOR SHORTLIST</p><span className="rounded-full bg-forest/8 px-2.5 py-1 text-[10px] font-semibold text-forest">06 profiles</span></div>
                  <div className="grid grid-cols-2 gap-2">
                    {sampleCampaignData.creators.map((creator, i)=><div key={creator.name} className="flex min-w-0 items-center gap-2 rounded-xl bg-cream p-2.5">
                      <div className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-[10px] font-semibold text-forest ${["bg-[#D8C5A9]","bg-[#B8C7A8]","bg-[#E8D4C7]","bg-[#C5C9B8]","bg-[#D7CBB8]","bg-[#A9B9AE]"][i]}`}>{creator.name.split(" ").map(x=>x[0]).join("")}</div>
                      <div className="min-w-0"><p className="truncate text-[11px] font-semibold text-forest">{creator.name}</p><p className="truncate text-[9px] text-forest/55">{creator.niche}</p><p className="mt-0.5 text-[9px] text-rose">{creator.market} · {creator.platforms.map(p=>p==="TikTok"?"♪":"◎").join(" ")}</p></div>
                    </div>)}
                  </div>
                  <p className="mt-3 text-[10px] leading-relaxed text-forest/50">Creators are matched to the brief, audience and market.</p>
                </div>}

                {index === 2 && <div className="flex-1 p-4">
                  <p className="eyebrow mb-3 text-[9px] text-forest/45">CREATIVE DIRECTION · 9:16 VIDEO</p>
                  <div className="grid grid-cols-3 gap-2">
                    {sampleCampaignData.videos.map((video, i)=><div key={video.hook} className="min-w-0">
                      <div className={`relative flex aspect-[3/4] items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br ${video.tone}`}>
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_35%_25%,rgba(255,255,255,.5),transparent_38%)]"/>
                        <div className="absolute inset-x-2 bottom-3 h-10 rounded-lg bg-forest/15 backdrop-blur-[2px]"/>
                        <span className="relative grid h-8 w-8 place-items-center rounded-full border border-white/70 bg-white/75 text-xs text-forest">▶</span>
                        <span className="absolute left-2 top-2 text-[9px] font-semibold text-white/90">0{i+1}</span>
                      </div>
                      <p className="mt-2 text-[11px] font-semibold leading-tight text-forest">{video.hook}</p>
                    </div>)}
                  </div>
                  <p className="mt-4 text-[10px] leading-relaxed text-forest/55">Three creative angles, filmed and edited for social placements.</p>
                </div>}

                {index === 3 && <div className="flex-1 p-4">
                  <p className="eyebrow mb-3 text-[9px] text-forest/45">ILLUSTRATIVE PERFORMANCE SNAPSHOT</p>
                  <div className="grid grid-cols-2 gap-2">
                    {sampleCampaignData.metrics.map(metric=><div key={metric.label} className="rounded-xl bg-cream p-3"><p className="text-[9px] text-forest/50">{metric.label}</p><p className="display mt-1 text-2xl text-forest">{metric.value}</p><p className="mt-0.5 text-[8px] text-forest/40">{metric.note}</p></div>)}
                  </div>
                  <div className="mt-3 rounded-xl bg-forest p-3">
                    <div className="flex flex-wrap items-center justify-between gap-2"><p className="text-[10px] font-semibold text-cream">Content trend</p><div className="flex gap-2 text-[8px] text-white/65"><span><i className="mr-1 inline-block h-1.5 w-1.5 rounded-full bg-[#D9B98C]"/>Organic</span><span><i className="mr-1 inline-block h-1.5 w-1.5 rounded-full bg-[#A9B9AE]"/>Boosted</span></div></div>
                    <svg viewBox="0 0 260 100" role="img" aria-label="Illustrative line chart comparing organic content and content boosted as TikTok Spark Ads and Meta Partnership Ads" className="mt-2 h-auto w-full">
                      {[20,44,68,90].map(y=><line key={y} x1="24" x2="250" y1={y} y2={y} stroke="#FAF9F5" strokeOpacity=".15" strokeDasharray="3 4"/>)}
                      <polyline points={sampleCampaignData.chart.organic.map((v,i)=>`${30+i*70},${88-v*0.65}`).join(" ")} fill="none" stroke="#D9B98C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                      <polyline points={sampleCampaignData.chart.boosted.map((v,i)=>`${30+i*70},${88-v*0.65}`).join(" ")} fill="none" stroke="#A9B9AE" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                      {sampleCampaignData.chart.labels.map((label,i)=><text key={label} x={30+i*70} y="99" textAnchor="middle" fill="#FAF9F5" opacity=".6" fontSize="8">{label}</text>)}
                    </svg>
                    <p className="mt-1 text-[8px] leading-snug text-white/50">Boosted through TikTok Spark Ads and Meta Partnership Ads.</p>
                  </div>
                </div>}
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-5 text-[11px] leading-relaxed text-forest/50">Illustrative example of our campaign process, not a client result.</p>
        <div className="mt-10 flex flex-col items-start justify-between gap-5 border-t border-forest/15 pt-7 sm:flex-row sm:items-center">
          <p className="display text-3xl text-forest md:text-4xl">Want to see this for your brand?</p>
          <a href="/contact#enquiry" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-forest px-7 py-4 text-sm font-semibold text-cream transition hover:bg-moss">Book a call <ArrowRight size={17}/></a>
        </div>
      </div>
    </section>
  );
}
