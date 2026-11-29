import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Check,
  Heart,
  MessageCircle,
  Play,
  Plus,
  Sparkles,
} from "lucide-react";
import { PillButton, Reveal, SectionHead, TextLink } from "./ui";
import { Logo } from "./Nav";

/* ------------------------------------------------------------------ */
/* Marquee                                                             */
/* ------------------------------------------------------------------ */
const words = [
  "Beauty",
  "UGC production",
  "Creative strategy",
  "TikTok Spark Ads",
  "Meta Partnership Ads",
  "Beauty culture",
  "Audience insight",
  "Paid social",
  "Content direction",
  "Performance",
];

export function Marquee() {
  const row = [...words, ...words];
  return (
    <div className="overflow-hidden bg-forest py-5 text-cream md:py-7">
      <div className="marquee-track flex">
        {row.map((w, i) => (
          <span
            key={i}
            className="display flex items-center gap-8 px-4 text-3xl italic md:gap-12 md:px-6 md:text-5xl"
          >
            {w}
            <Sparkles size={18} className="text-blush" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* About / Opportunity — bento                                         */
/* ------------------------------------------------------------------ */
export function About() {
  return (
    <section id="about" className="mx-auto max-w-[1680px] px-5 py-20 md:px-12 md:py-32">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-7">
          <SectionHead eyebrow="The opportunity">
            Beauty brands need <em className="text-rose">creative that performs.</em>
          </SectionHead>
        </Reveal>
        <Reveal delay={120} className="flex flex-col justify-end gap-6 lg:col-span-5">
          <p className="text-lg leading-snug text-forest/75 md:text-xl">
            They need creative that connects with people and advertising that
            puts it in front of the audiences who matter. Bloomlinx brings
            creator-led content production and paid media management together —
            one connected approach to creative development, distribution and
            campaign optimisation.
          </p>
          <div>
            <TextLink href="#services">Explore our services</TextLink>
          </div>
        </Reveal>
      </div>

      {/* Bento */}
      <div className="mt-14 grid gap-4 md:mt-20 md:grid-cols-12 md:gap-5">
        <Reveal className="md:col-span-7 md:row-span-2">
          <div className="relative h-full min-h-[380px] overflow-hidden rounded-[28px] md:min-h-[640px]">
            <img
              src="/images/group.jpg"
              alt="Beauty creators laughing together with cosmetics"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1500ms] hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest/70 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-cream md:p-9">
              <p className="eyebrow mb-3 opacity-80">Brand · audience · creative</p>
              <p className="display max-w-md text-3xl md:text-5xl">
                Beauty is visual. <em>Make every impression count.</em>
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100} className="md:col-span-5">
          <div className="flex h-full flex-col justify-between rounded-[28px] bg-blush p-7 md:p-9">
            <p className="eyebrow opacity-70">Who we are</p>
            <div>
              <p className="display mt-10 text-3xl md:text-[2.6rem]">
                An independent beauty creative &amp; performance advertising agency.
              </p>
              <a
                href="#approach"
                className="group mt-8 flex items-center gap-2 border-t border-forest/20 pt-4 text-sm font-medium"
              >
                Learn about our approach
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={200} className="md:col-span-5">
          <div className="rounded-[28px] bg-forest p-7 text-cream md:p-9">
            <p className="eyebrow mb-8 opacity-60">How we show up</p>
            <div className="grid grid-cols-3 gap-4">
              {[
                ["6", "stages, brand to optimisation"],
                ["2", "ad formats: Spark & Partnership"],
                ["1", "connected team"],
              ].map(([n, l]) => (
                <div key={n}>
                  <p className="display text-5xl text-blush md:text-6xl">{n}</p>
                  <p className="mt-3 text-[0.72rem] leading-snug opacity-70 md:text-xs">{l}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Approach — the Bloomlinx seed                                       */
/* ------------------------------------------------------------------ */
const steps = [
  ["Brand", "The foundation", "Every campaign starts with the brand and its objectives."],
  ["Audience", "The insight", "Who matters, what they respond to, where they spend time."],
  ["Creative", "The direction", "Concepts and content direction rooted in beauty culture."],
  ["Production", "The expression", "Creator-led content that feels native to social."],
  ["Activation", "The distribution", "TikTok Spark Ads and Meta Partnership Ads."],
  ["Optimisation", "The improvement", "Ongoing monitoring that makes the creative work harder."],
];

export function Approach() {
  const [active, setActive] = useState(0);
  return (
    <section id="approach" className="bg-forest py-20 text-cream md:py-32">
      <div className="mx-auto max-w-[1680px] px-5 md:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-8">
            <SectionHead eyebrow="Why we are called Bloomlinx">
              Creative is the seed. <em className="text-blush">Distribution helps it grow.</em>
            </SectionHead>
            <p className="mt-8 max-w-2xl text-lg leading-snug text-cream/70 md:text-xl">
              We connect audience insight with creative direction, bring the
              idea to life through creators and activate it through paid
              social advertising.
            </p>
          </Reveal>
          <Reveal delay={150} className="hidden lg:col-span-4 lg:block">
            <div className="ml-auto h-72 w-56 overflow-hidden rounded-t-[999px] rounded-b-[24px]">
              <img src="/images/texture.jpg" alt="Serum droplet" className="h-full w-full object-cover" />
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-[28px] border border-cream/15 bg-cream/15 md:mt-20 md:grid-cols-3">
          {steps.map(([t, s, d], i) => (
            <button
              key={t}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              className={`group relative p-7 text-left transition-colors duration-500 md:min-h-[260px] md:p-9 ${
                active === i ? "bg-blush text-forest" : "bg-forest text-cream"
              }`}
            >
              <div className="flex items-start justify-between">
                <span className="eyebrow opacity-60">0{i + 1}</span>
                <ArrowUpRight
                  size={20}
                  className={`transition-all duration-500 ${active === i ? "opacity-100" : "opacity-0"}`}
                />
              </div>
              <p className="display mt-10 text-4xl md:mt-16 md:text-5xl">{t}</p>
              <p className="eyebrow mt-3 opacity-60">{s}</p>
              <p
                className={`mt-4 max-w-xs text-sm leading-snug transition-all duration-500 ${
                  active === i ? "opacity-80" : "opacity-45"
                }`}
              >
                {d}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Showcase — beauty in motion                                         */
/* ------------------------------------------------------------------ */
function PhoneCard({
  src,
  tag,
  likes,
  className = "",
  rotate = "0deg",
}: {
  src: string;
  tag: string;
  likes: string;
  className?: string;
  rotate?: string;
}) {
  return (
    <div
      className={`floaty relative aspect-[9/16] overflow-hidden rounded-[26px] border-[5px] border-paper bg-sand shadow-[0_30px_60px_-25px_rgba(19,36,27,0.55)] ${className}`}
      style={{ ["--r" as string]: rotate }}
    >
      <img src={src} alt="" className="h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-forest/55 via-transparent to-forest/10" />
      <span className="absolute left-3 top-3 rounded-full bg-paper/90 px-3 py-1 text-[0.62rem] font-medium uppercase tracking-wider">
        {tag}
      </span>
      <span className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-paper/85 backdrop-blur">
        <Play size={20} fill="currentColor" />
      </span>
      <div className="absolute bottom-3 left-3 flex items-center gap-3 text-cream">
        <Heart size={16} />
        <MessageCircle size={16} />
        <span className="text-xs opacity-80">{likes}</span>
      </div>
    </div>
  );
}

export function Showcase() {
  return (
    <section id="showcase" className="mx-auto max-w-[1680px] overflow-hidden px-5 py-20 md:px-12 md:py-32">
      <div className="grid items-center gap-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <SectionHead eyebrow="Beauty in motion">
            Creative made <em className="text-rose">to move.</em>
          </SectionHead>
          <p className="mt-8 max-w-md text-lg leading-snug text-forest/75">
            A routine, a texture, a ritual someone recognises. We work with
            creators to produce content that feels native to social platforms,
            communicates product value and gives brands creative assets built
            for organic storytelling and paid advertising.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <PillButton href="#services">See how we work</PillButton>
            <span className="eyebrow opacity-50">Illustrative footage</span>
          </div>
        </Reveal>

        <Reveal delay={150} className="lg:col-span-7">
          <div className="grid grid-cols-3 items-center gap-3 sm:gap-6">
            <PhoneCard src="/images/creator-2.jpg" tag="Spark Ad" likes="UGC" rotate="-3deg" className="mt-10" />
            <PhoneCard src="/images/creator-film.jpg" tag="Creator-led" likes="Routine" />
            <PhoneCard src="/images/texture.jpg" tag="Partnership Ad" likes="Texture" rotate="3deg" className="mt-14" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */
const services = [
  {
    t: "Creative strategy",
    d: "Every campaign starts with the brand and its objectives. We connect positioning, audience insight and platform behaviour into a clear creative direction.",
    tags: ["Positioning", "Audience insight", "Content direction"],
  },
  {
    t: "UGC production",
    d: "Creator-led content developed for beauty brands — from creator selection and briefing to finished assets built for organic and paid use.",
    tags: ["Creator casting", "Briefing", "Content production"],
  },
  {
    t: "Paid social",
    d: "TikTok Spark Ads and Meta Partnership Ads that put creator content in front of the audiences who matter most.",
    tags: ["TikTok Spark Ads", "Meta Partnership Ads"],
  },
  {
    t: "Performance focus",
    d: "Campaign monitoring and ongoing optimisation, so creative and media keep improving together rather than being managed in isolation.",
    tags: ["Monitoring", "Optimisation", "Creative iteration"],
  },
];

export function Services() {
  return (
    <section id="services" className="bg-paper py-20 md:py-32">
      <div className="mx-auto max-w-[1680px] px-5 md:px-12">
        <Reveal>
          <SectionHead eyebrow="A clearer operating model" className="max-w-4xl">
            From creative direction <em className="text-rose">to paid distribution.</em>
          </SectionHead>
          <p className="mt-8 max-w-2xl text-lg leading-snug text-forest/75">
            One connected approach instead of disconnected creative and media
            activities. Every stage has a clear role.
          </p>
        </Reveal>

        <div className="mt-14 border-t border-forest/20 md:mt-20">
          {services.map((s, i) => (
            <Reveal key={s.t} delay={i * 60}>
              <div className="group grid gap-5 border-b border-forest/20 py-8 transition-colors duration-500 hover:bg-cream md:grid-cols-12 md:gap-8 md:px-4 md:py-12">
                <span className="eyebrow pt-3 opacity-50 md:col-span-1">0{i + 1}</span>
                <h3 className="display text-4xl transition-transform duration-500 group-hover:translate-x-2 md:col-span-5 md:text-6xl">
                  {s.t}
                </h3>
                <div className="md:col-span-5">
                  <p className="leading-snug text-forest/75">{s.d}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <span key={t} className="rounded-full border border-forest/25 px-3.5 py-1.5 text-xs">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <ArrowUpRight
                  size={28}
                  strokeWidth={1.3}
                  className="hidden justify-self-end opacity-0 transition-all duration-500 group-hover:opacity-100 md:col-span-1 md:block"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Creators                                                            */
/* ------------------------------------------------------------------ */
const creators = [
  { n: "Julia Tsao", h: "@ChicAndRise · TikTok", a: ["72.2K", "followers"], b: ["14.7M", "likes"], img: "/images/creator-1.jpg", bg: "bg-blush" },
  { n: "Lora Muruha", h: "@lora.decoded · TikTok + Instagram", a: ["9.9K", "TikTok followers"], b: ["1.5M", "post views / 28d"], img: "/images/creator-2.jpg", bg: "bg-lilac" },
  { n: "Oreva Arupi", h: "@skinwithreva · TikTok + Instagram", a: ["45.6K", "TikTok followers"], b: ["288K", "likes"], img: "/images/creator-3.jpg", bg: "bg-sand" },
];

export function Creators() {
  return (
    <section id="creators" className="mx-auto max-w-[1680px] px-5 py-20 md:px-12 md:py-32">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <Reveal className="max-w-3xl">
          <SectionHead eyebrow="Selected talent">
            The people behind <em className="text-rose">the creative.</em>
          </SectionHead>
        </Reveal>
        <Reveal delay={100} className="max-w-sm">
          <p className="leading-snug text-forest/75">
            A curated network of beauty and lifestyle creators bringing
            products, routines and brand stories to life. Selection is shaped
            by creative strengths, audience relevance and campaign fit.
          </p>
        </Reveal>
      </div>

      <div className="mt-14 grid gap-5 md:mt-20 md:grid-cols-3">
        {creators.map((c, i) => (
          <Reveal key={c.n} delay={i * 120}>
            <article className={`group rounded-[28px] ${c.bg} p-3`}>
              <div className="aspect-[4/5] overflow-hidden rounded-[20px]">
                <img
                  src={c.img}
                  alt={`Portrait for ${c.n}`}
                  className="h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-105"
                />
              </div>
              <div className="px-3 pb-3 pt-6">
                <h3 className="display text-3xl md:text-4xl">{c.n}</h3>
                <p className="mt-1 text-sm text-forest/65">{c.h}</p>
                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-forest/15 pt-5">
                  {[c.a, c.b].map(([v, l]) => (
                    <div key={l}>
                      <p className="display text-3xl">{v}</p>
                      <p className="mt-1 text-xs text-forest/60">{l}</p>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      <p className="mt-8 max-w-2xl text-xs leading-relaxed text-forest/55">
        Figures are approximate, taken from public profiles or analytics shared
        by the creators, and change over time. Portraits shown here are
        illustrative.
      </p>
      <div className="mt-6">
        <TextLink href="https://creators.bloomlinxagency.com">Explore the network</TextLink>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Campaign thinking                                                   */
/* ------------------------------------------------------------------ */
export function Campaign() {
  return (
    <section id="campaign" className="px-3 md:px-6">
      <Reveal>
        <div className="mx-auto grid max-w-[1680px] overflow-hidden rounded-[32px] bg-blush md:grid-cols-2 md:rounded-[44px]">
          <div className="flex flex-col justify-between p-7 py-12 md:p-16">
            <p className="eyebrow opacity-70">Campaign thinking</p>
            <div className="mt-14">
              <h2 className="display text-[2.6rem] sm:text-6xl lg:text-7xl">
                Creative captures attention. <em className="text-rose">Strategy gives it direction.</em>
              </h2>
              <p className="mt-8 max-w-lg leading-snug text-forest/75 md:text-lg">
                We explore how product positioning, audience insights,
                creator-led storytelling and paid distribution come together
                to form a coherent advertising direction — through creative
                concepts, content direction and campaign thinking.
              </p>
              <PillButton href="#contact" className="mt-9">
                Build a campaign brief
              </PillButton>
            </div>
          </div>
          <div className="relative min-h-[360px] md:min-h-[640px]">
            <img
              src="/images/campaign.jpg"
              alt="Editorial flat lay of beauty products on blush silk"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Global                                                              */
/* ------------------------------------------------------------------ */
export function GlobalReach() {
  const chips = ["TikTok", "Instagram", "Meta", "Spark Ads", "Partnership Ads", "UGC", "Paid social"];
  return (
    <section className="relative mx-auto max-w-[1680px] overflow-hidden px-5 py-24 md:px-12 md:py-36">
      <svg
        viewBox="0 0 600 600"
        className="pointer-events-none absolute -right-40 top-1/2 h-[560px] w-[560px] -translate-y-1/2 text-forest/10 md:-right-20 md:h-[760px] md:w-[760px]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        {[290, 230, 170, 110, 50].map((r) => (
          <circle key={r} cx="300" cy="300" r={r} />
        ))}
        <ellipse cx="300" cy="300" rx="120" ry="290" />
        <ellipse cx="300" cy="300" rx="220" ry="290" />
        <line x1="10" y1="300" x2="590" y2="300" />
        <line x1="300" y1="10" x2="300" y2="590" />
      </svg>
      <Reveal className="relative">
        <p className="eyebrow mb-6 opacity-70">Across platforms · Across markets</p>
        <h2 className="display max-w-5xl text-[3rem] sm:text-7xl lg:text-[8rem]">
          One creative approach. <em className="text-rose">Global reach.</em>
        </h2>
        <p className="mt-9 max-w-xl text-lg leading-snug text-forest/75">
          We work across the social platforms and markets where beauty brands
          build relevance, using creator-led content and paid advertising to
          connect products with the audiences that matter.
        </p>
        <div className="mt-9 flex max-w-2xl flex-wrap gap-2.5">
          {chips.map((c) => (
            <span key={c} className="rounded-full border border-forest/25 bg-cream/70 px-4 py-2 text-sm backdrop-blur">
              {c}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */
const faqs = [
  ["What does Bloomlinx do?", "Bloomlinx is an independent beauty creative and performance advertising agency. We combine creative strategy, creator-led UGC production and paid social advertising so beauty brands get one connected approach from idea to distribution."],
  ["Which advertising platforms do you work on?", "We focus on TikTok Spark Ads and Meta Partnership Ads, using creator-led content that feels native to each platform and is built for both organic storytelling and paid performance."],
  ["How do you choose creators?", "Creator selection is shaped by creative strengths, audience relevance and campaign fit. We work with a curated network of beauty and lifestyle creators rather than a one-size-fits-all roster."],
  ["Do you work with brands internationally?", "Yes. Bloomlinx has a global perspective and works across the platforms and markets where beauty brands build relevance."],
  ["How do we get started?", "Book a discovery call. We'll start with what your brand needs — creator-led content, paid social, or a connected approach to both — and shape a direction from there."],
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="mx-auto max-w-[1680px] px-5 py-20 md:px-12 md:py-32">
      <div className="grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <SectionHead eyebrow="FAQ">
            Questions, <em className="text-rose">answered.</em>
          </SectionHead>
        </Reveal>
        <div className="lg:col-span-7">
          {faqs.map(([q, a], i) => {
            const isOpen = open === i;
            return (
              <Reveal key={q} delay={i * 50}>
                <div className="border-t border-forest/20 last:border-b">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="display text-2xl md:text-3xl">{q}</span>
                    <span
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border border-forest/25 transition-all duration-500 ${
                        isOpen ? "rotate-45 bg-forest text-cream" : ""
                      }`}
                    >
                      <Plus size={18} />
                    </span>
                  </button>
                  <div
                    className={`grid transition-all duration-500 ${
                      isOpen ? "grid-rows-[1fr] pb-6 opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <p className="max-w-xl overflow-hidden leading-snug text-forest/70">{a}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Contact + footer                                                    */
/* ------------------------------------------------------------------ */
export function Contact() {
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };
  const field =
    "w-full border-b border-cream/30 bg-transparent py-3.5 text-cream placeholder:text-cream/45 focus:border-blush focus:outline-none";

  return (
    <section id="contact" className="px-3 pb-3 md:px-6 md:pb-6">
      <div className="mx-auto max-w-[1680px] overflow-hidden rounded-[32px] bg-forest text-cream md:rounded-[44px]">
        <div className="grid gap-14 p-7 py-14 md:p-16 lg:grid-cols-2">
          <div className="flex flex-col justify-between">
            <p className="eyebrow opacity-60">Book a discovery call</p>
            <h2 className="display mt-12 text-[3rem] sm:text-7xl lg:text-[6.2rem]">
              Let's make your next campaign <em className="text-blush">work harder.</em>
            </h2>
            <p className="mt-8 max-w-md leading-snug text-cream/70">
              Whether you need creator-led content production, paid social
              advertising or a connected approach to both, let's start with
              what your brand needs.
            </p>
          </div>

          <form onSubmit={submit} className="self-end">
            {sent ? (
              <div className="rounded-3xl border border-cream/20 p-10 text-center">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-blush text-forest">
                  <Check />
                </span>
                <p className="display mt-6 text-4xl">Thank you.</p>
                <p className="mt-3 text-cream/70">We've noted your brief and will be in touch soon.</p>
              </div>
            ) : (
              <div className="space-y-4">
                <input required className={field} placeholder="Your name" />
                <input required className={field} placeholder="Brand name" />
                <input required type="email" className={field} placeholder="Email address" />
                <textarea rows={3} className={field + " resize-none"} placeholder="What does your brand need?" />
                <button
                  type="submit"
                  className="group mt-4 inline-flex items-center gap-3 rounded-full bg-blush px-7 py-4 font-medium text-forest transition-colors hover:bg-cream"
                >
                  Book a Discovery Call
                  <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            )}
          </form>
        </div>

        <footer className="border-t border-cream/15 px-7 py-8 md:px-16">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <Logo />
            <nav className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-cream/70">
              {[
                ["Approach", "#approach"],
                ["Services", "#services"],
                ["Showcase", "#showcase"],
                ["Creators", "#creators"],
                ["FAQ", "#faq"],
              ].map(([l, h]) => (
                <a key={l} href={h} className="transition-colors hover:text-cream">
                  {l}
                </a>
              ))}
            </nav>
            <p className="text-xs text-cream/50">
              © {new Date().getFullYear()} Bloomlinx Agency. Creative with direction.
            </p>
          </div>
        </footer>
      </div>
    </section>
  );
}
