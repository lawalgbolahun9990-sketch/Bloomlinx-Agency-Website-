import { ArrowDown, ArrowRight, Search, ScanSearch, Lightbulb, Users, MessageCircle, Rocket } from "lucide-react";
import { Reveal, PillButton } from "../components/ui";

const stages = [
  { n:"01", label:"RESEARCH", title:"Understand", icon:Search, question:"What are we working with?", copy:"We look at the brand, product, market, audience, category and the context around the opportunity. Before proposing a campaign, we need to understand the environment it will enter." },
  { n:"02", label:"IDENTIFY", title:"Find the problem", icon:ScanSearch, question:"What needs to change?", copy:"We clarify the job the campaign needs to do. That might be awareness, education, trust, consideration, market entry or a more specific business challenge." },
  { n:"03", label:"DESIGN", title:"Shape the idea", icon:Lightbulb, question:"What is the campaign direction?", copy:"We turn the opportunity into a campaign direction with a clear message and creative logic. The brief gives the work a purpose before creator selection begins." },
  { n:"04", label:"MATCH", title:"Choose people", icon:Users, question:"Whose voice makes sense?", copy:"We look for creator voices whose audience, market and content style fit the campaign. Audience relevance and creative suitability matter alongside reach." },
  { n:"05", label:"APPROACH", title:"Make the connection", icon:MessageCircle, question:"How do we bring the right people together?", copy:"We bring the campaign opportunity into the appropriate brand and creator conversations, with the brief and expectations clearly communicated." },
  { n:"06", label:"ACTIVATE", title:"Move the brief", icon:Rocket, question:"How does the idea become action?", copy:"We coordinate the practical campaign process from agreed requirements toward execution, keeping communication, deliverables and next steps organised." },
];

export default function HowWeWorkPage() {
  return (
    <main className="pt-[76px] md:pt-[92px]">
      <section className="relative overflow-hidden bg-[#EDE5D9] px-5 py-20 md:px-12 md:py-32">
        <div className="mx-auto max-w-[1440px]">
          <Reveal><p className="eyebrow mb-7 text-forest/55">THE BLOOMLINX METHOD</p><h1 className="display max-w-6xl text-[clamp(3.5rem,8vw,8rem)] leading-[.91]">The creator is <em className="text-rose">not the starting point.</em></h1><div className="mt-12 grid gap-8 border-t border-forest/20 pt-7 md:grid-cols-[1fr_.75fr] md:gap-16"><p className="display max-w-3xl text-2xl leading-snug md:text-4xl">We move from business problem to campaign direction, then from direction to creator selection and activation.</p><p className="max-w-xl text-base leading-relaxed text-forest/70 md:ml-auto md:text-lg">A considered process makes the match more meaningful. Every stage answers a question before the next decision is made.</p></div></Reveal>
          <Reveal delay={100}><div className="mt-14 flex flex-wrap items-center gap-x-3 gap-y-3 border-t border-forest/15 pt-6">{stages.map((s,i)=><div key={s.n} className="flex items-center gap-3"><span className="rounded-full border border-forest/25 px-4 py-2 text-xs font-semibold tracking-wide">{s.label}</span>{i!==stages.length-1&&<ArrowRight size={15} className="text-rose"/>}</div>)}</div></Reveal>
        </div>
      </section>

      <section className="px-5 py-20 md:px-12 md:py-32">
        <div className="mx-auto max-w-[1440px]">
          <Reveal><p className="eyebrow mb-5 text-forest/50">FROM CONTEXT TO CAMPAIGN</p><h2 className="display max-w-4xl text-5xl leading-[.98] md:text-7xl">Six stages. <em className="text-rose">One connected line of thinking.</em></h2></Reveal>
          <div className="mt-14 grid gap-px overflow-hidden rounded-[24px] bg-forest/10 md:grid-cols-2 xl:grid-cols-3">
            {stages.map((s,i)=>{const Icon=s.icon;return <Reveal key={s.n} delay={(i%3)*60}><article className="h-full bg-[#F7F3EE] p-7 md:p-9"><div className="flex items-center justify-between"><span className="text-xs tracking-[.2em] text-forest/45">{s.n} / {s.label}</span><Icon size={25} strokeWidth={1.35} className="text-rose"/></div><h3 className="display mt-12 text-4xl">{s.title}.</h3><p className="mt-5 text-sm font-semibold text-forest">{s.question}</p><p className="mt-3 leading-relaxed text-forest/65">{s.copy}</p></article></Reveal>;})}
          </div>
        </div>
      </section>

      <section className="bg-[#18251E] px-5 py-20 text-[#F7F3EE] md:px-12 md:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
          <Reveal><p className="eyebrow mb-6 text-white/45">THE BLOOMLINX PRINCIPLE</p><h2 className="display text-5xl leading-[.98] md:text-7xl">The match should feel <em className="text-[#F3C7D2]">inevitable.</em></h2></Reveal>
          <Reveal delay={100}><p className="text-lg leading-relaxed text-white/70 md:text-xl">Not because a creator is popular, but because the creator makes sense for what the campaign is trying to accomplish.</p><p className="mt-6 text-lg leading-relaxed text-white/60">That distinction is the foundation of the Bloomlinx approach. Research gives us context. The problem gives us direction. The brief gives the creator partnership a reason to exist.</p><a href="/services" className="mt-9 inline-flex items-center gap-3 text-sm font-semibold text-[#F3C7D2]">Explore the services <ArrowRight size={17}/></a></Reveal>
        </div>
      </section>

      <section className="bg-[#F3CBD5] px-5 py-16 md:px-12 md:py-24"><div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 md:flex-row md:items-end"><div><p className="eyebrow mb-5 text-forest/55">READY TO START?</p><h2 className="display max-w-3xl text-5xl leading-[.98] md:text-7xl">Bring us the <em>brand problem.</em></h2></div><PillButton href="/#contact">Start a conversation <ArrowRight size={17}/></PillButton></div></section>
    </main>
  );
}
