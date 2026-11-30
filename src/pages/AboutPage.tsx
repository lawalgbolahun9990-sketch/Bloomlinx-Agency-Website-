import { ArrowDown, ArrowUpRight, Compass, Eye, Globe2, Layers3 } from "lucide-react";
import { PillButton, Reveal } from "../components/ui";

const principles = [
  {
    number: "01",
    icon: Eye,
    title: "Start with the brand.",
    copy: "Before choosing a creator or format, we get clear on the brand, the audience and the problem the work needs to solve.",
  },
  {
    number: "02",
    icon: Layers3,
    title: "Make the creative count.",
    copy: "We bring strategy and creator-led storytelling together to make content that feels native to social platforms and true to the brand.",
  },
  {
    number: "03",
    icon: Compass,
    title: "Connect creative to growth.",
    copy: "Creative is only part of the job. We connect it to distribution, measurement and ongoing optimisation.",
  },
];

export default function AboutPage() {
  return (
    <main className="pt-[76px] md:pt-[92px]">
      <section className="relative overflow-hidden bg-[#EDE5D9] px-5 py-20 md:px-12 md:py-32">
        <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
          <Reveal>
            <p className="eyebrow mb-7 text-forest/55">ABOUT BLOOMLINX / INDEPENDENT BEAUTY AGENCY</p>
            <h1 className="display max-w-5xl text-[clamp(3.5rem,8vw,8rem)] leading-[.91]">
              Creative with <em className="text-rose">direction.</em><br />
              Built for <em>growth.</em>
            </h1>
          </Reveal>
          <Reveal delay={100}>
            <p className="max-w-xl text-lg leading-relaxed text-forest/75 md:text-xl">
              Bloomlinx is an independent beauty creative and performance advertising agency.
              We bring brand thinking, creator-led content and paid social together to help
              beauty brands turn attention into measurable brand growth.
            </p>
            <a href="#our-belief" className="mt-8 inline-flex items-center gap-3 text-sm font-semibold">
              Discover what drives us <ArrowDown size={17} />
            </a>
          </Reveal>
        </div>
      </section>

      <section id="our-belief" className="px-5 py-20 md:px-12 md:py-32">
        <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow mb-6 text-forest/50">OUR POINT OF VIEW</p>
            <h2 className="display text-5xl leading-[.98] md:text-7xl">
              We don't start with creators. <em className="text-rose">We start with the brand.</em>
            </h2>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-6 lg:col-start-7">
            <p className="text-lg leading-relaxed text-forest/75">
              The right creator is not the strategy. The right creative is not an accident.
              Effective campaigns begin with understanding what a brand stands for, what its
              audience cares about and what needs to change.
            </p>
            <p className="mt-6 text-lg leading-relaxed text-forest/75">
              That thinking shapes the audience, the creative direction, the creator
              partnerships and the way the work is distributed. Each decision has a reason
              behind it — and a role to play in the bigger picture.
            </p>
            <div className="mt-10 border-l border-rose pl-6">
              <p className="display text-3xl leading-tight md:text-4xl">
                Brand. Problem. Audience. Creative. Creator.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#18251E] px-5 py-20 text-[#F7F3EE] md:px-12 md:py-28">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <p className="eyebrow mb-6 text-white/50">THE BLOOMLINX APPROACH</p>
            <h2 className="display max-w-4xl text-5xl leading-[.98] md:text-7xl">
              Thoughtful strategy. <em className="text-[#F3C7D2]">Distinctive creative.</em> Clear intent.
            </h2>
          </Reveal>
          <div className="mt-16 grid gap-10 border-t border-white/20 pt-8 md:grid-cols-3 md:gap-8">
            {principles.map((item) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.number}>
                  <article>
                    <div className="flex items-center justify-between">
                      <span className="text-xs tracking-[.2em] text-white/45">{item.number}</span>
                      <Icon size={23} strokeWidth={1.25} className="text-[#F3C7D2]" />
                    </div>
                    <h3 className="display mt-12 text-3xl md:text-4xl">{item.title}</h3>
                    <p className="mt-4 max-w-sm leading-relaxed text-white/65">{item.copy}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 md:px-12 md:py-32">
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] bg-[#D7C9BA]">
              <img src="/images/group.jpg" alt="Beauty creators collaborating" loading="lazy" className="h-full w-full object-cover" />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <p className="eyebrow mb-6 text-forest/50">A GLOBAL PERSPECTIVE</p>
            <h2 className="display text-5xl leading-[.98] md:text-7xl">
              Beauty moves across <em className="text-rose">cultures.</em>
            </h2>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-forest/70">
              Beauty is shaped by local routines, communities and points of view — but
              discovery and influence travel. We bring a global outlook to creator
              partnerships and social advertising, with attention to the people and
              platforms that make each market distinct.
            </p>
            <div className="mt-8 flex items-center gap-3 text-sm font-medium text-forest/70">
              <Globe2 size={19} /> Across platforms. Across markets.
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#F3CBD5] px-5 py-16 md:px-12 md:py-24">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="eyebrow mb-5 text-forest/55">LET'S MAKE SOMETHING MATTER</p>
            <h2 className="display max-w-3xl text-5xl leading-[.98] md:text-7xl">
              Have a brand challenge <em>in mind?</em>
            </h2>
          </div>
          <PillButton href="/#contact">Talk to Bloomlinx</PillButton>
        </div>
      </section>
    </main>
  );
}
