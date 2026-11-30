import { ArrowRight, Compass, Users, Handshake, ClipboardCheck } from "lucide-react";
import { Reveal, PillButton } from "../components/ui";

const offerings = [
  { n: "01", title: "Campaign Strategy", tag: "THE DIRECTION", icon: Compass, copy: "We define the campaign objective, audience, message, market context and creative opportunity before creator selection begins. The goal is a brief that has a reason behind it, not just a list of deliverables.", output: "A clear campaign brief, grounded in the brand and the change it wants to create." },
  { n: "02", title: "Creator Intelligence", tag: "THE MATCH", icon: Users, copy: "We identify creators according to campaign objective, audience relevance, market, category and content requirements. Reach matters, but relevance gives the partnership its reason to exist.", output: "A considered shortlist shaped by audience, geography, category and creative fit." },
  { n: "03", title: "Creator Partnerships", tag: "THE CONNECTION", icon: Handshake, copy: "We help connect the right campaign opportunity with the right creator voices and coordinate the partnership conversation around a clear brief.", output: "A partnership conversation with expectations, deliverables and responsibilities made clear." },
  { n: "04", title: "Campaign Operations", tag: "THE EXECUTION", icon: ClipboardCheck, copy: "From campaign requirements and creator communication to coordination and follow-through, Bloomlinx provides the operating layer that keeps the idea moving.", output: "An organised campaign process with practical coordination from agreed brief to delivery." },
];

export default function ServicesPage() {
  return (
    <main className="pt-[76px] md:pt-[92px]">
      <section className="bg-[#EDE5D9] px-5 py-20 md:px-12 md:py-32">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <p className="eyebrow mb-7 text-forest/55">WHAT WE DO · BLOOMLINX SERVICES</p>
            <h1 className="display max-w-6xl text-[clamp(3.5rem,8vw,8rem)] leading-[.91]">What we build <em className="text-rose">around the problem.</em></h1>
            <div className="mt-12 grid gap-8 border-t border-forest/20 pt-7 md:grid-cols-[1fr_.7fr] md:gap-16">
              <p className="display max-w-3xl text-2xl leading-snug md:text-4xl">Strategy comes first. Creator selection follows. Execution connects the two.</p>
              <p className="max-w-xl text-base leading-relaxed text-forest/70 md:ml-auto md:text-lg">Bloomlinx combines campaign strategy, creator intelligence, partnerships and operations into one connected approach to beauty creator marketing.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-5 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-[1440px]">
          <Reveal><p className="eyebrow mb-5 text-forest/50">THE FOUR PARTS OF THE WORK</p><h2 className="display max-w-4xl text-5xl leading-[.98] md:text-7xl">One connected process. <em className="text-rose">Four clear roles.</em></h2></Reveal>
          <div className="mt-14 border-t border-forest/15">
            {offerings.map((item) => {
              const Icon = item.icon;
              return <Reveal key={item.n}>
                <article className="grid gap-6 border-b border-forest/15 py-9 md:grid-cols-[.2fr_.8fr_1.1fr] md:gap-10 md:py-12">
                  <div className="flex items-start justify-between md:block"><span className="text-xs tracking-[.2em] text-forest/45">{item.n}</span><Icon className="text-rose md:mt-8" size={26} strokeWidth={1.4}/></div>
                  <div><p className="eyebrow text-forest/45">{item.tag}</p><h3 className="display mt-3 text-3xl md:text-5xl">{item.title}</h3></div>
                  <div><p className="max-w-2xl leading-relaxed text-forest/70">{item.copy}</p><p className="mt-5 max-w-2xl border-l border-rose pl-4 text-sm leading-relaxed text-forest/60"><strong className="text-forest">What this creates:</strong> {item.output}</p></div>
                </article>
              </Reveal>;
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#18251E] px-5 py-20 text-[#F7F3EE] md:px-12 md:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <Reveal><p className="eyebrow mb-6 text-white/45">WHY THE STRUCTURE MATTERS</p><h2 className="display text-5xl leading-[.98] md:text-7xl">A creator list is not <em className="text-[#F3C7D2]">a strategy.</em></h2></Reveal>
          <Reveal delay={100}><p className="text-lg leading-relaxed text-white/70 md:text-xl">The same creator can be a strong fit for one campaign and completely wrong for another. Our job is to understand the difference before a partnership is proposed.</p><div className="mt-10 grid gap-5 border-t border-white/20 pt-7 sm:grid-cols-2">{["Why this product?", "Why this audience?", "Why this market?", "Why this idea?", "Why this creator?"].map((q,i)=><div key={q} className="flex gap-4"><span className="text-xs text-white/40">0{i+1}</span><p className="display text-2xl">{q}</p></div>)}</div></Reveal>
        </div>
      </section>

      <section className="bg-[#F3CBD5] px-5 py-16 md:px-12 md:py-24">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div><p className="eyebrow mb-5 text-forest/55">START WITH THE OPPORTUNITY</p><h2 className="display max-w-3xl text-5xl leading-[.98] md:text-7xl">Let's find the right <em>starting point.</em></h2><p className="mt-5 max-w-xl text-forest/70">Tell us what your brand needs to achieve. We can work through the campaign direction from there.</p></div>
          <PillButton href="/contact#enquiry">Book a Discovery Call <ArrowRight size={17}/></PillButton>
        </div>
      </section>
    </main>
  );
}
