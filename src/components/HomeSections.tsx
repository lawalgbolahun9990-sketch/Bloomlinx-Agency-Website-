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


/* Sample campaign data is deliberately isolated so it can be replaced with an approved campaign later. */
const sampleCampaignData = {
  brand: "Example Skincare Co.",
  product: "Vitamin C serum launch",
  markets: ["Nigeria", "UK"],
  goal: "Drive first purchases for a new serum",
  audience: "Skincare-conscious adults aged 22–35",
  budgetBand: "Illustrative budget: £3,000–£5,000",
  creators: [
    { name: "Amara O.", niche: "Skincare routines", platforms: ["TikTok", "Instagram"], market: "Nigeria" },
    { name: "Zainab K.", niche: "Ingredient education", platforms: ["TikTok"], market: "Nigeria" },
    { name: "Tomi A.", niche: "Beauty & lifestyle", platforms: ["Instagram", "TikTok"], market: "Nigeria" },
    { name: "Maya R.", niche: "Sensitive skin", platforms: ["TikTok", "Instagram"], market: "UK" },
    { name: "Ellie W.", niche: "Everyday skincare", platforms: ["Instagram"], market: "UK" },
    { name: "Nia B.", niche: "Glow routines", platforms: ["TikTok", "Instagram"], market: "UK" },
  ],
  videos: [
    { hook: "Morning routine", detail: "A simple first step to a brighter-looking routine", tone: "from-[#D9B68E] to-[#8B634B]" },
    { hook: "Texture close-up", detail: "A closer look at the serum's lightweight texture", tone: "from-[#B8C7A8] to-[#6D8060]" },
    { hook: "Before and after glow", detail: "A routine-led progress story, with no guaranteed outcome", tone: "from-[#E8C9B9] to-[#A36D62]" },
  ],
  metrics: [
    { label: "Reach", value: "184K", note: "illustrative accounts reached" },
    { label: "CTR", value: "1.8%", note: "illustrative click-through rate" },
    { label: "Cost per purchase", value: "£8.40", note: "illustrative cost" },
    { label: "ROAS", value: "2.4×", note: "illustrative return on ad spend" },
  ],
  chart: {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
    organic: [12, 18, 22, 25],
    boosted: [12, 28, 49, 72],
  },
};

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
  const stages = ["Brief", "Creators", "Content", "Paid and results"];
  return (
    <section id="sample-campaign" className="overflow-hidden bg-[#EDE5D9] px-5 py-16 md:px-12 md:py-24">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <div className="flex flex-wrap items-center gap-3">
            <p className="eyebrow text-forest/55">SAMPLE CAMPAIGN</p>
            <span className="rounded-full border border-[#A87942]/35 bg-[#D8C4A5]/35 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#76552F]">Illustrative example</span>
          </div>
          <h2 className="display mt-4 max-w-4xl text-5xl leading-[.98] text-[#39291F] md:text-7xl">How a campaign <em className="text-[#A87942]">runs.</em></h2>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#39291F]/65 md:text-base">A fictional launch for {sampleCampaignData.brand}, taking a vitamin C serum to audiences in Nigeria and the UK.</p>
        </Reveal>

        <div className="relative mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <div aria-hidden="true" className="absolute left-[8%] right-[8%] top-6 hidden h-px bg-[#A87942]/35 xl:block" />
          {stages.map((stage, index) => (
            <Reveal key={stage} delay={index * 70}>
              <article className="relative h-full min-w-0 rounded-2xl border border-[#5A4635]/10 bg-[#F7F3EE] p-5 shadow-[0_12px_35px_-28px_rgba(57,41,31,.45)] md:p-6">
                <div className="relative z-10 mb-6 flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-[#A87942]/45 bg-[#F7F3EE] font-semibold text-[#8A6338]">{String(index + 1).padStart(2, "0")}</span>
                  <span className="eyebrow text-[#8A6338]/75">STAGE {index + 1}</span>
                </div>
                <h3 className="display text-3xl text-[#39291F]">{stage}</h3>

                {index === 0 && <div className="mt-5 space-y-4 text-sm text-[#39291F]/75">
                  <div><p className="eyebrow text-[#8A6338]/65">BRAND / PRODUCT</p><p className="mt-1 font-semibold">{sampleCampaignData.brand}</p><p>{sampleCampaignData.product}</p></div>
                  <div><p className="eyebrow text-[#8A6338]/65">CAMPAIGN GOAL</p><p className="mt-1">{sampleCampaignData.goal}</p></div>
                  <div><p className="eyebrow text-[#8A6338]/65">AUDIENCE</p><p className="mt-1">{sampleCampaignData.audience}</p></div>
                  <div><p className="eyebrow text-[#8A6338]/65">MARKETS</p><div className="mt-2 flex flex-wrap gap-2">{sampleCampaignData.markets.map(m=><span key={m} className="rounded-full bg-[#EDE5D9] px-3 py-1.5 text-xs">{m}</span>)}</div></div>
                  <p className="rounded-xl bg-[#EDE5D9] p-3 text-xs font-medium">{sampleCampaignData.budgetBand}</p>
                </div>}

                {index === 1 && <div className="mt-5 grid grid-cols-2 gap-2">
                  {sampleCampaignData.creators.map((creator, i)=><div key={creator.name} className="min-w-0 rounded-xl bg-[#EDE5D9] p-3">
                    <div className={`mb-3 grid h-11 w-11 place-items-center rounded-full border border-white/70 text-sm font-semibold text-[#5A4635] ${["bg-[#D9B68E]","bg-[#B8C7A8]","bg-[#E8C9B9]","bg-[#C5B9A8]","bg-[#D8C4A5]","bg-[#AAB9A0]"][i]}`}>{creator.name.split(" ").map(x=>x[0]).join("")}</div>
                    <p className="truncate text-sm font-semibold text-[#39291F]">{creator.name}</p>
                    <p className="mt-1 min-h-8 text-[11px] leading-snug text-[#39291F]/65">{creator.niche}</p>
                    <p className="mt-2 text-[10px] text-[#8A6338]">{creator.market}</p>
                    <div className="mt-2 flex flex-wrap gap-1">{creator.platforms.map(platform=><span key={platform} className="rounded-full border border-[#8A6338]/20 px-1.5 py-1 text-[9px] text-[#5A4635]">{platform === "TikTok" ? "♪ TikTok" : "◎ Instagram"}</span>)}</div>
                  </div>)}
                </div>}

                {index === 2 && <div className="mt-5 space-y-3">
                  {sampleCampaignData.videos.map((video, i)=><div key={video.hook} className="flex min-w-0 items-center gap-3 rounded-xl bg-[#EDE5D9] p-2">
                    <div className={`relative grid h-[94px] w-[66px] shrink-0 place-items-center overflow-hidden rounded-lg bg-gradient-to-br ${video.tone}`}>
                      <span className="absolute inset-0 bg-[radial-gradient(circle_at_35%_28%,rgba(255,255,255,.45),transparent_42%)]" />
                      <span className="relative grid h-8 w-8 place-items-center rounded-full bg-white/80 text-[#39291F]">▶</span>
                      <span className="absolute bottom-1.5 left-1.5 text-[8px] font-semibold tracking-wider text-white">0{i+1}</span>
                    </div>
                    <div className="min-w-0"><p className="font-semibold text-sm text-[#39291F]">{video.hook}</p><p className="mt-1 text-xs leading-snug text-[#39291F]/60">{video.detail}</p><p className="mt-2 text-[9px] uppercase tracking-wider text-[#8A6338]">Vertical video · 9:16</p></div>
                  </div>)}
                </div>}

                {index === 3 && <div className="mt-5">
                  <div className="grid grid-cols-2 gap-2">
                    {sampleCampaignData.metrics.map(metric=><div key={metric.label} className="rounded-xl bg-[#EDE5D9] p-3"><p className="text-[10px] text-[#39291F]/55">{metric.label}</p><p className="display mt-1 text-2xl text-[#39291F]">{metric.value}</p><p className="mt-1 text-[9px] leading-snug text-[#39291F]/50">{metric.note}</p></div>)}
                  </div>
                  <div className="mt-4 rounded-xl border border-[#5A4635]/10 bg-white/70 p-3">
                    <div className="flex flex-wrap items-center justify-between gap-2"><p className="text-xs font-semibold text-[#39291F]">Illustrative trend</p><div className="flex gap-3 text-[9px] text-[#39291F]/65"><span><i className="mr-1 inline-block h-2 w-2 rounded-full bg-[#8A6338]"/>Organic</span><span><i className="mr-1 inline-block h-2 w-2 rounded-full bg-[#55704C]"/>Boosted</span></div></div>
                    <svg viewBox="0 0 260 112" role="img" aria-label="Illustrative line chart comparing organic content and content boosted as TikTok Spark Ads and Meta Partnership Ads" className="mt-3 h-auto w-full">
                      {[22,48,74,100].map(y=><line key={y} x1="24" x2="250" y1={y} y2={y} stroke="#5A4635" strokeOpacity=".12" strokeDasharray="3 4"/>)}
                      <polyline points={sampleCampaignData.chart.organic.map((v,i)=>`${30+i*70},${98-v*0.75}`).join(" ")} fill="none" stroke="#8A6338" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                      <polyline points={sampleCampaignData.chart.boosted.map((v,i)=>`${30+i*70},${98-v*0.75}`).join(" ")} fill="none" stroke="#55704C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                      {sampleCampaignData.chart.labels.map((label,i)=><text key={label} x={30+i*70} y="110" textAnchor="middle" fill="#39291F" opacity=".55" fontSize="8">{label}</text>)}
                    </svg>
                    <p className="mt-1 text-[9px] leading-snug text-[#39291F]/55">Boosted activity represents content distributed through TikTok Spark Ads and Meta Partnership Ads.</p>
                  </div>
                </div>}
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-5 text-[11px] leading-relaxed text-[#39291F]/55">Illustrative example of our campaign process, not a client result.</p>
        <div className="mt-10 flex flex-col items-start justify-between gap-5 border-t border-[#5A4635]/15 pt-7 sm:flex-row sm:items-center">
          <p className="display text-3xl text-[#39291F] md:text-4xl">Want to see this for your brand?</p>
          <a href="/contact#enquiry" className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#39291F] px-7 py-4 text-sm font-semibold text-[#F7F3EE] transition hover:bg-[#55704C]">Book a call <ArrowRight size={17}/></a>
        </div>
      </div>
    </section>
  );
}
