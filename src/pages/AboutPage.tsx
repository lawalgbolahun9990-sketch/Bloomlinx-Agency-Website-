import { ArrowDown, ArrowUpRight, Globe2, Heart, Layers3, Target } from "lucide-react";
import { Reveal, PillButton } from "../components/ui";
import { Showcase,GlobalReach } from "../components/Sections";
import { PositioningSection,BestFitSection } from "../components/HomeExtras";

const principles = [
  {
    number: "01",
    icon: Target,
    title: "Start with the brand.",
    copy: "Understand the product, the audience and the challenge before deciding what kind of creator partnership or campaign makes sense.",
  },
  {
    number: "02",
    icon: Heart,
    title: "Make relevance matter.",
    copy: "Beauty is personal. Strong partnerships respect the routines, communities and points of view that shape how people discover and choose products.",
  },
  {
    number: "03",
    icon: Layers3,
    title: "Connect the moving parts.",
    copy: "Bring brand thinking, creator relationships and campaign operations together so each decision has a clear purpose.",
  },
];

const founders = [
  {
    name: "David Adeyileka",
    role: "Founder & Chief Executive Officer",
    image: "",
    initials: "DA",
    bio: "David is building Bloomlinx from Nigeria as an independent beauty creative and performance advertising agency. His ambition is to build more than a matching service: a strategic and operational layer connecting beauty brands, creators, audiences and campaign execution.",
  },
  {
    name: "Gbolahan Lawal",
    role: "Co-Founder & Chief Operating Officer",
    image: "",
    initials: "GL",
    bio: "Gbolahan works alongside the founder to build Bloomlinx's commercial and operational foundations. His work centres on business development, client acquisition, creator onboarding, partnership coordination and the systems that keep campaigns moving.",
  },
];

export default function AboutPage() {
  return (
    <main id="main-content" className="pt-[76px] md:pt-[92px]">
      <section className="relative overflow-hidden bg-[#EDE5D9] px-5 py-20 md:px-12 md:py-32">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <p className="eyebrow mb-7 text-forest/55">ABOUT BLOOMLINX · FOUNDED IN NIGERIA · 2026</p>
            <h1 className="display max-w-6xl text-[clamp(3.5rem,8vw,8rem)] leading-[.91]">
              Beauty is personal.<br /><em className="text-rose">Marketing should be too.</em>
            </h1>
            <div className="mt-10 grid gap-8 border-t border-forest/20 pt-7 md:grid-cols-[1fr_.8fr] md:gap-16">
              <p className="display max-w-3xl text-2xl leading-snug md:text-4xl">
                Bloomlinx began with a simple belief: creator partnerships work better when they begin with the brand problem.
              </p>
              <div className="max-w-xl md:ml-auto">
                <p className="text-base leading-relaxed text-forest/70 md:text-lg">
                  We are an independent beauty creative and performance advertising agency built from Africa for African and international markets. We connect creative strategy, creator-led UGC production and paid social through one brand-first approach.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
                  <a href="#the-story" className="inline-flex items-center gap-3 text-sm font-semibold">
                    Read our story <ArrowDown size={17} />
                  </a>
                  <a href="#founders" className="inline-flex items-center gap-2 text-sm font-semibold text-forest/65 transition hover:text-forest">
                    Meet the founders <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="the-story" className="px-5 py-20 md:px-12 md:py-32">
        <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow mb-6 text-forest/50">THE STORY SO FAR</p>
            <h2 className="display text-5xl leading-[.98] md:text-7xl">
              Not just a match. <em className="text-rose">A reason to connect.</em>
            </h2>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-6 lg:col-start-7">
            <p className="text-lg leading-relaxed text-forest/75">
              Creator-led advertising can be reduced to finding someone with an audience and placing a product in their hands. We believe the work deserves more thought than that. The creator, creative direction and paid activation should make sense for the brand, the audience and the reason the campaign exists.
            </p>
            <p className="mt-6 text-lg leading-relaxed text-forest/75">
              That is why Bloomlinx is being built around the work behind the partnership: understanding the brand and its market, identifying the challenge, shaping a campaign direction, finding relevant creator voices and coordinating the steps that bring the idea to life.
            </p>
            <p className="mt-6 text-lg leading-relaxed text-forest/75">
              Bloomlinx is built from Africa with an international outlook. We bring brand-first thinking to creator discovery, creative production and paid social, considering the people, culture and audience context relevant to each campaign.
            </p>
            <div className="mt-10 border-l border-rose pl-6">
              <p className="display text-3xl leading-tight md:text-4xl">Brand. Problem. Audience. Creative. Creator.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#18251E] px-5 py-20 text-[#F7F3EE] md:px-12 md:py-28">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <p className="eyebrow mb-6 text-white/50">WHAT WE BELIEVE</p>
            <h2 className="display max-w-4xl text-5xl leading-[.98] md:text-7xl">
              Thoughtful partnerships. <em className="text-[#F3C7D2]">Built around people.</em>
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
              <img src="/images/group.jpg" alt="The Bloomlinx approach to thoughtful creator partnerships" width={1200} height={900} loading="lazy" decoding="async" className="h-full w-full object-cover" />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <p className="eyebrow mb-6 text-forest/50">BUILT FROM AFRICA · OPEN TO THE WORLD</p>
            <h2 className="display text-5xl leading-[.98] md:text-7xl">
              A young company. <em className="text-rose">A wider ambition.</em>
            </h2>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-forest/70">
              Bloomlinx is at the beginning of its journey. We are building the relationships, operating foundations and market understanding needed to connect beauty brands and creators across Africa and international markets.
            </p>
            <div className="mt-8 flex items-center gap-3 text-sm font-medium text-forest/70">
              <Globe2 size={19} /> Beauty · Creators · Culture
            </div>
          </Reveal>
        </div>
      </section>

      <section id="founders" className="bg-[#F1EAE0] px-5 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 border-b border-forest/15 pb-8 md:flex-row md:items-end">
              <div>
                <p className="eyebrow mb-5 text-forest/50">THE PEOPLE BUILDING BLOOMLINX</p>
                <h2 className="display text-5xl leading-[.98] md:text-7xl">Meet the <em className="text-rose">founders.</em></h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-forest/65 md:text-base">
                Two roles, one shared ambition: build a thoughtful, reliable bridge between beauty brands and the creators who help them connect.
              </p>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-2 md:gap-8">
            {founders.map((person, index) => (
              <Reveal key={person.name} delay={index * 100}>
                <article className="grid gap-6 sm:grid-cols-[.85fr_1.15fr] sm:items-center">
                  <div className="aspect-[4/5] overflow-hidden rounded-[20px] bg-[#D7C9BA]">
                    <div className="flex h-full min-h-[240px] flex-col items-center justify-center bg-[#D7C9BA] text-forest/65"><span className="display text-6xl">{person.initials}</span><span className="mt-3 text-[10px] font-semibold uppercase tracking-[.18em]">Founder portrait to be added</span></div>
                  </div>
                  <div className="py-2">
                    <p className="eyebrow text-forest/45">{person.role}</p>
                    <h3 className="display mt-3 text-4xl md:text-5xl">{person.name}</h3>
                    <p className="mt-5 text-sm leading-relaxed text-forest/70 md:text-base">{person.bio}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F3CBD5] px-5 py-16 md:px-12 md:py-24">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="eyebrow mb-5 text-forest/55">LET'S BUILD SOMETHING THAT MATTERS</p>
            <h2 className="display max-w-3xl text-5xl leading-[.98] md:text-7xl">Have a brand challenge <em>in mind?</em></h2>
          </div>
          <PillButton href="/contact#enquiry">Book a Discovery Call <ArrowUpRight size={17} /></PillButton>
        </div>
      </section>
      <Showcase/>
      <PositioningSection/>
      <GlobalReach/>
      <BestFitSection/>
    </main>
  );
}
