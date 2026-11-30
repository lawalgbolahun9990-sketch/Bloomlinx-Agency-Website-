import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Check,
  Heart,
  MessageCircle,
  Play,
  Plus,
} from "lucide-react";
import { PillButton, Reveal, SectionHead, TextLink } from "./ui";
import { Logo } from "./Nav";

/* ------------------------------------------------------------------ */
/* About / Opportunity — bento                                         */
/* ------------------------------------------------------------------ */
export function About() {
  return (
    <section id="about" className="bg-[#F5F0E6] px-5 py-14 text-[#1A1A1A] md:px-12 md:py-24">
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <div className="mb-8 max-w-3xl md:mb-12">
            <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.22em]">Our Approach</p>
            <h2 className="display text-[2.7rem] leading-[1.04] sm:text-5xl md:text-[3.25rem]">
              Beauty brands need <em className="text-rose">creative that performs.</em>
            </h2>
          </div>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-[1.8fr_1fr]">
          <Reveal className="min-w-0">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#d8c5b5]">
              <img src="/images/group.jpg" alt="Beauty creators together with cosmetics" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
              <p className="display absolute bottom-5 left-5 max-w-xl text-2xl leading-tight text-white sm:bottom-7 sm:left-7 sm:text-3xl">
                Beauty is visual. <em>Make every impression count.</em>
              </p>
            </div>
          </Reveal>

          <Reveal delay={80} className="min-w-0">
            <div className="relative flex h-full min-h-[260px] flex-col justify-between overflow-hidden rounded-2xl bg-[#F4CBD7] p-6 sm:p-8 md:p-9">
              <div className="relative z-10">
                <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#1A1A1A]/60">Independent beauty agency</p>
                <h3 className="display text-[2.6rem] font-semibold leading-[0.92] tracking-[-0.035em] sm:text-5xl md:text-[3.4rem]">
                  Creative <em className="font-normal">that</em><br /> moves brands.
                </h3>
                <p className="mt-5 max-w-sm text-base font-medium leading-snug text-[#1A1A1A]/80 sm:text-lg">
                  Strategy, creator-led content &amp; performance advertising.
                </p>
              </div>
              <a href="#approach" className="group relative z-10 mt-8 flex items-center justify-between gap-3 border-t border-[#1A1A1A]/20 pt-4 text-sm font-semibold">
                Learn about our approach
                <ArrowUpRight size={17} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <span aria-hidden="true" className="display absolute -bottom-10 -right-3 text-[10rem] leading-none text-[#1A1A1A]/[0.045]">B</span>
            </div>
          </Reveal>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {[
            { title: "Strategy", icon: "target", description: "We define your brand's unique voice and map out a content roadmap that resonates with the modern beauty consumer." },
            { title: "Creative", icon: "play", description: "Authentic, high-converting content produced at scale with our network of top-tier beauty creators and influencers." },
            { title: "Performance", icon: "globe", description: "Full-funnel advertising across Meta, TikTok, and Google, optimized daily for maximum ROI and brand growth." },
          ].map((card,index) => (
            <Reveal key={card.title} delay={index*70}>
              <article className="h-full rounded-2xl border border-[#1A1A1A]/10 bg-white p-6 sm:p-7">
                <div className="mb-6 flex h-8 w-8 items-center justify-center text-[#1A1A1A]">
                  {card.icon === "target" && <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.2" className="h-7 w-7"><circle cx="14" cy="14" r="12"/><circle cx="14" cy="14" r="7"/><circle cx="14" cy="14" r="2"/></svg>}
                  {card.icon === "play" && <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.2" className="h-7 w-7"><circle cx="14" cy="14" r="12"/><path d="M11 9.5 19 14l-8 4.5z" strokeLinejoin="round"/></svg>}
                  {card.icon === "globe" && <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.2" className="h-7 w-7"><circle cx="14" cy="14" r="12"/><ellipse cx="14" cy="14" rx="5.5" ry="12"/><path d="M2 14h24M4.5 7.5h19M4.5 20.5h19"/></svg>}
                </div>
                <h3 className="display text-2xl">{card.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#1A1A1A]/65">{card.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Approach — the Bloomlinx seed                                       */
/* ------------------------------------------------------------------ */
export function Approach() {
  const expertise = [
    {
      category: "STRATEGY",
      title: "Brand & Content Strategy",
      description:
        "We define your brand's unique voice and map out a content roadmap that resonates with the modern beauty consumer.",
      image: "/images/group.jpg",
      alt: "Beauty creators collaborating on brand and content ideas",
    },
    {
      category: "CREATIVE",
      title: "Creator-Led Production",
      description:
        "Authentic, high-converting content produced at scale with our network of top-tier beauty creators and influencers.",
      image: "/images/creator-film.jpg",
      alt: "Beauty creator producing social-first content",
    },
    {
      category: "PERFORMANCE",
      title: "Paid Media Management",
      description:
        "Full-funnel advertising across Meta, TikTok, and Google, optimized daily for maximum ROI and brand growth.",
      image: "/images/campaign.jpg",
      alt: "Beauty campaign creative prepared for paid media",
    },
  ];

  return (
    <section id="approach" className="bg-cream px-3 py-4 md:px-6 md:py-6">
      <div className="mx-auto max-w-[1680px] rounded-[24px] bg-[#181917] px-5 py-10 text-[#F7F3EE] md:rounded-[36px] md:px-16 md:py-[88px]">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end lg:gap-16">
          <div>
            <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#A8A69F]">
              Our Expertise
            </p>
            <h2 className="display max-w-3xl text-4xl leading-[1.06] sm:text-5xl lg:text-[4.25rem]">
              Powerful services for fast growing <em>brands.</em>
            </h2>
          </div>
          <p className="max-w-xl pb-1 text-base leading-relaxed text-[#B8B4AC] md:text-lg lg:ml-auto">
            We bridge the gap between creative storytelling and data-driven
            performance to deliver results that matter.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-5 lg:mt-20 lg:grid-cols-3 lg:gap-7">
          {expertise.map((service) => (
            <article key={service.category} className="group">
              <div className="relative aspect-square overflow-hidden rounded-[14px] bg-[#292A27] sm:aspect-[4/4.5] sm:rounded-[20px]">
                <img
                  src={service.image}
                  alt={service.alt}
                  className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.035] group-hover:brightness-110"
                />
                <a
                  href="#services"
                  aria-label={`Explore ${service.category.toLowerCase()} services`}
                  className="absolute inset-x-2 bottom-2 flex items-center justify-between rounded-full border border-white/35 bg-white/15 px-3 py-2.5 text-[9px] font-semibold tracking-[0.12em] text-white shadow-lg backdrop-blur-[14px] transition duration-300 hover:scale-[1.02] hover:bg-white/25 sm:inset-x-4 sm:bottom-4 sm:px-5 sm:py-4 sm:text-[11px] sm:tracking-[0.18em]"
                >
                  <span>{service.category}</span>
                  <ArrowUpRight size={18} strokeWidth={1.8} />
                </a>
              </div>
              <h3 className="display mt-4 text-[17px] leading-tight text-[#F7F3EE] sm:mt-6 sm:text-[22px]">
                {service.title}
              </h3>
              <p className="mt-2 max-w-md text-xs leading-[1.55] text-[#B8B4AC] sm:mt-3 sm:text-sm sm:leading-[1.7]">
                {service.description}
              </p>
            </article>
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
    <section id="showcase" className="mx-auto max-w-[1680px] overflow-hidden px-5 py-14 md:px-12 md:py-32">
      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
        <Reveal className="lg:col-span-5">
          <SectionHead eyebrow="">
            Creative made <em className="text-rose">to move.</em>
          </SectionHead>
          <p className="mt-8 max-w-2xl text-left text-lg leading-snug text-forest/75">
            A routine, a texture, a ritual someone recognises. We work with
            creators to produce content that feels native to social platforms,
            communicates product value and gives brands creative assets built
            for organic storytelling and paid advertising.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-start gap-6">
            <PillButton href="#services">See how we work</PillButton>
          </div>
        </Reveal>

        <Reveal delay={150} className="lg:col-span-7">
          <div className="grid grid-cols-3 items-center gap-2 sm:gap-6">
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
    stage: "01",
    name: "Strategy",
    title: "Start with the right direction.",
    description:
      "We turn brand positioning, audience insight and platform behaviour into a clear creative direction for the campaign.",
    tags: ["Positioning", "Audience insight", "Content direction"],
    image: "/images/campaign.jpg",
    alt: "Beauty campaign concept and creative direction",
    note: "THE THINKING",
  },
  {
    stage: "02",
    name: "Creation",
    title: "Make content people want to watch.",
    description:
      "We match brands with relevant creators, shape the brief and produce creator-led assets designed for social-first storytelling.",
    tags: ["Creator casting", "Briefing", "UGC production"],
    image: "/images/creator-film.jpg",
    alt: "Beauty creator filming social-first content",
    note: "THE CREATIVE",
  },
  {
    stage: "03",
    name: "Distribution",
    title: "Put the creative in front of the right people.",
    description:
      "We distribute creator content through TikTok Spark Ads and Meta Partnership Ads, connecting strong creative with relevant audiences.",
    tags: ["TikTok Spark Ads", "Meta Partnership Ads"],
    image: "/images/creator-2.jpg",
    alt: "Creator-led beauty content prepared for social distribution",
    note: "THE REACH",
  },
  {
    stage: "04",
    name: "Optimisation",
    title: "Learn, refine and make it work harder.",
    description:
      "We monitor campaign performance, identify what is resonating and refine creative and media decisions as results come in.",
    tags: ["Monitoring", "Optimisation", "Creative iteration"],
    image: "/images/texture.jpg",
    alt: "Close-up beauty product texture representing creative iteration",
    note: "THE IMPROVEMENT",
  },
];

export function Services() {
  return (
    <section id="services" className="bg-paper py-14 md:py-32">
      <div className="mx-auto max-w-[1680px] px-5 md:px-12">
        <Reveal>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <SectionHead eyebrow="" className="max-w-4xl">
                From creative direction <em className="text-rose">to paid distribution.</em>
              </SectionHead>
              <p className="mt-6 max-w-2xl text-left text-base leading-snug text-forest/75 md:mt-8 md:text-lg">
                One connected campaign journey — from the first strategic decision
                to the creative, distribution and optimisation that follow.
              </p>
            </div>
            <p className="eyebrow hidden shrink-0 pb-2 md:block">HOW WE WORK / 4 STAGES</p>
          </div>
        </Reveal>

        <div className="relative mt-10 md:mt-16">
          {services.map((service, index) => (
            <article
              key={service.stage}
              className="sticky mb-[18vh] last:mb-0"
              style={{ top: `calc(5rem + ${index * 1.15}rem)`, zIndex: index + 1 }}
            >
              <div className="overflow-hidden rounded-[22px] border border-forest/20 bg-forest text-cream shadow-[0_10px_24px_-16px_rgba(19,36,27,0.35)] md:rounded-[30px]">
                <div className="grid lg:grid-cols-[0.92fr_1.08fr]">
                  <div className="flex flex-col justify-between p-5 sm:p-7 md:p-10">
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="display text-2xl text-blush sm:text-3xl md:text-4xl">{service.stage}</span>
                        <span className="h-px w-7 bg-cream/30 md:w-12" />
                        <span className="text-[9px] font-semibold tracking-[0.2em] text-cream/55">{service.note}</span>
                      </div>
                      <p className="mt-7 text-xs font-semibold uppercase tracking-[0.22em] text-blush md:mt-10">{service.name}</p>
                      <h3 className="display mt-3 max-w-xl text-3xl leading-[1.04] sm:text-4xl md:text-5xl">{service.title}</h3>
                      <p className="mt-4 max-w-lg text-sm leading-relaxed text-cream/70 md:mt-6 md:text-base">{service.description}</p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {service.tags.map((tag) => (
                          <span key={tag} className="rounded-full border border-cream/25 px-3 py-1.5 text-[10px] text-cream/80 md:text-xs">{tag}</span>
                        ))}
                      </div>
                    </div>
                    <p className="mt-7 text-[10px] font-semibold tracking-[0.2em] text-blush">BLOOMLINX / {service.stage} — 04</p>
                  </div>
                  <div className="relative min-h-[190px] overflow-hidden bg-[#292A27] sm:min-h-[260px] lg:min-h-[340px]">
                    <img src={service.image} alt={service.alt} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest/45 to-transparent" />
                    <span className="absolute bottom-4 left-4 rounded-full border border-white/35 bg-forest/25 px-4 py-2 text-[10px] font-semibold tracking-[0.18em] text-white backdrop-blur-md md:bottom-7 md:left-7">{service.name.toUpperCase()}</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-5 text-center text-[10px] tracking-[0.12em] text-forest/45 md:text-right">SCROLL TO FOLLOW THE PROCESS</p>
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
    <section id="creators" className="mx-auto max-w-[1680px] px-5 py-14 md:px-12 md:py-32">
      <div className="flex flex-col items-start justify-start gap-8 text-left">
        <Reveal className="w-full max-w-3xl">
          <SectionHead eyebrow="">
            The people behind <em className="text-rose">the creative.</em>
          </SectionHead>
        </Reveal>
        <Reveal delay={100} className="mx-auto max-w-2xl">
          <p className="text-left leading-snug text-forest/75">
            A curated network of beauty and lifestyle creators bringing
            products, routines and brand stories to life. Selection is shaped
            by creative strengths, audience relevance and campaign fit.
          </p>
        </Reveal>
      </div>

      <div className="mt-9 grid grid-cols-2 gap-3 md:mt-20 md:grid-cols-3 md:gap-5">
        {creators.map((c, i) => (
          <Reveal key={c.n} delay={i * 120}>
            <article className={`group rounded-[20px] ${c.bg} p-2.5 md:rounded-[28px] md:p-3`}>
              <div className="aspect-[4/4.5] overflow-hidden rounded-[15px] md:aspect-[4/5] md:rounded-[20px]">
                <img
                  src={c.img}
                  alt={`Portrait for ${c.n}`}
                  className="h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-105"
                />
              </div>
              <div className="px-1.5 pb-2 pt-4 md:px-3 md:pb-3 md:pt-6">
                <h3 className="display text-xl md:text-4xl">{c.n}</h3>
                <p className="mt-1 text-sm text-forest/65">{c.h}</p>
                <div className="mt-4 grid grid-cols-2 gap-2 border-t border-forest/15 pt-4 md:mt-6 md:gap-3 md:pt-5">
                  {[c.a, c.b].map(([v, l]) => (
                    <div key={l}>
                      <p className="display text-xl md:text-3xl">{v}</p>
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
/* Global                                                              */
/* ------------------------------------------------------------------ */
export function GlobalReach() {
  const chips = ["TikTok", "Instagram", "Meta", "Spark Ads", "Partnership Ads", "UGC", "Paid social"];
  return (
    <section className="relative mx-auto max-w-[1680px] overflow-hidden px-5 py-16 text-center md:px-12 md:py-28">
      <Reveal className="relative z-10 flex flex-col items-center">
        <p className="mb-6 text-[10px] font-semibold uppercase tracking-[0.24em] text-forest/50">Across platforms. Across markets.</p>
        <h2 className="display mx-auto max-w-5xl text-center text-[2.65rem] leading-[1.02] sm:text-7xl lg:text-[8rem]">
          One creative approach. <em className="text-rose">Global reach.</em>
        </h2>

        <div className="relative my-8 flex h-[250px] w-full max-w-[340px] items-center justify-center sm:my-10 sm:h-[330px] sm:max-w-[420px]" aria-hidden="true">
          <div className="absolute h-[210px] w-[210px] rounded-full border border-[#4B9BCB]/20 sm:h-[280px] sm:w-[280px]" />
          <div className="absolute h-[245px] w-[245px] rotate-[-18deg] rounded-[50%] border border-[#4B9BCB]/30 sm:h-[315px] sm:w-[315px]" />
          <div className="global-globe relative h-[190px] w-[190px] overflow-hidden rounded-full sm:h-[250px] sm:w-[250px]">
            <svg viewBox="0 0 300 300" className="h-full w-full" fill="none">
              <defs>
                <radialGradient id="globeOcean" cx="34%" cy="28%" r="75%">
                  <stop offset="0%" stopColor="#9EDCF4" />
                  <stop offset="48%" stopColor="#398FC3" />
                  <stop offset="100%" stopColor="#123D70" />
                </radialGradient>
                <clipPath id="globeClip"><circle cx="150" cy="150" r="148" /></clipPath>
                <radialGradient id="globeShade" cx="32%" cy="26%" r="78%">
                  <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0" />
                  <stop offset="100%" stopColor="#071D3A" stopOpacity=".62" />
                </radialGradient>
              </defs>
              <circle cx="150" cy="150" r="148" fill="url(#globeOcean)" />
              <g clipPath="url(#globeClip)" stroke="#DDF5FF" strokeOpacity=".58" strokeWidth="1.5">
                <ellipse cx="150" cy="150" rx="48" ry="148" />
                <ellipse cx="150" cy="150" rx="100" ry="148" />
                <ellipse cx="150" cy="150" rx="145" ry="148" />
                <ellipse cx="150" cy="150" rx="148" ry="48" />
                <ellipse cx="150" cy="150" rx="148" ry="98" />
                <path d="M2 150h296M150 2v296" />
                <path d="M18 82c72 28 192 28 264 0M18 218c72-28 192-28 264 0" strokeOpacity=".35" />
              </g>
              <circle cx="150" cy="150" r="148" fill="url(#globeShade)" />
              <circle cx="150" cy="150" r="147" stroke="#DDF5FF" strokeOpacity=".7" strokeWidth="2" />
            </svg>
          </div>
          <div className="absolute h-[220px] w-[220px] rounded-full border border-[#4B9BCB]/35 sm:h-[290px] sm:w-[290px]" />
        </div>

        <p className="mx-auto max-w-2xl text-center text-base leading-relaxed text-forest/75 sm:text-lg">
          We work across the social platforms and markets where beauty brands
          build relevance, using creator-led content and paid advertising to
          connect products with the audiences that matter.
        </p>
        <div className="mt-8 flex max-w-3xl flex-wrap justify-center gap-2.5">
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
    <section id="faq" className="mx-auto max-w-[1680px] px-5 py-14 md:px-12 md:py-32">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5">
          <SectionHead eyebrow="">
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
                    className="flex w-full items-center justify-between gap-4 py-4 text-left md:gap-6 md:py-6"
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
    <section id="contact" className="px-2 pb-2 md:px-6 md:pb-6">
      <div className="mx-auto max-w-[1680px] overflow-hidden rounded-[26px] bg-forest text-cream md:rounded-[44px]">
        <div className="grid gap-8 p-5 py-9 md:gap-14 md:p-16 lg:grid-cols-2">
          <div className="flex flex-col justify-between">
            <h2 className="display mt-3 text-left text-[2.55rem] leading-[1.02] sm:mt-12 sm:text-7xl lg:text-[6.2rem]">
              Let's make your next campaign <em className="text-blush">work harder.</em>
            </h2>
            <p className="mt-8 max-w-md text-left leading-snug text-cream/70">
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

        <footer className="border-t border-cream/15 px-5 py-6 md:px-16 md:py-8">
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
