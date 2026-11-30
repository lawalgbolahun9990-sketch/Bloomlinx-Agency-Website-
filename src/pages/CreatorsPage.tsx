import { ArrowUpRight } from "lucide-react";
import { Reveal } from "../components/ui";

export default function CreatorsPage() {
  return (
    <main id="main-content" className="pt-[76px] md:pt-[92px]">
      <section className="bg-[#EDE5D9] px-5 py-20 md:px-12 md:py-32">
        <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
          <Reveal><p className="eyebrow mb-7 text-forest/55">CREATOR NETWORK · BLOOMLINX</p><h1 className="display max-w-5xl text-[clamp(3.5rem,8vw,7.5rem)] leading-[.91]">The right voice. <em className="text-rose">For the right brief.</em></h1></Reveal>
          <Reveal delay={100}><p className="text-lg leading-relaxed text-forest/75 md:text-xl">We help beauty brands find creator voices that make sense for the product, audience, market and campaign objective. Creator partnerships sit within a wider process of strategy, production and paid social.</p><a href="/contact#enquiry" className="mt-8 inline-flex items-center gap-3 rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-cream">Book a Discovery Call <ArrowUpRight size={17}/></a></Reveal>
        </div>
      </section>
      <section className="px-5 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-[1440px]">
          <Reveal><p className="eyebrow mb-5 text-forest/50">FOR BRANDS</p><h2 className="display max-w-4xl text-5xl leading-[.98] md:text-7xl">A network is useful when <em className="text-rose">selection has a reason.</em></h2><p className="mt-7 max-w-3xl text-lg leading-relaxed text-forest/70">Creator selection is shaped by the campaign brief. We consider content quality, audience relevance, geography, category, platform fit and the role each creator can play in the work. We do not treat follower count as the only measure of suitability.</p></Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-3"><article className="rounded-2xl bg-[#F1EAE0] p-7"><p className="eyebrow text-forest/45">01 / CONTEXT</p><h3 className="display mt-7 text-3xl">The brand and audience</h3><p className="mt-4 text-sm leading-relaxed text-forest/65">We begin with the product, market, campaign objective and audience the brand needs to reach.</p></article><article className="rounded-2xl bg-[#F1EAE0] p-7"><p className="eyebrow text-forest/45">02 / RELEVANCE</p><h3 className="display mt-7 text-3xl">The creator and content</h3><p className="mt-4 text-sm leading-relaxed text-forest/65">We look at the creator's point of view, content style, audience context and suitability for the brief.</p></article><article className="rounded-2xl bg-[#F1EAE0] p-7"><p className="eyebrow text-forest/45">03 / DELIVERY</p><h3 className="display mt-7 text-3xl">The campaign requirements</h3><p className="mt-4 text-sm leading-relaxed text-forest/65">Deliverables, approvals, usage rights, timelines and paid amplification permissions are discussed before work begins.</p></article></div>
        </div>
      </section>
      <section className="bg-[#18251E] px-5 py-20 text-[#F7F3EE] md:px-12 md:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-[1fr_.8fr] lg:items-center">
          <Reveal><p className="eyebrow mb-5 text-white/45">FOR CREATORS</p><h2 className="display text-5xl leading-[.98] md:text-7xl">A separate space for <em className="text-[#A9B9AE]">creator representation.</em></h2><p className="mt-6 max-w-2xl leading-relaxed text-white/65">Creators interested in representation, commercial opportunities or joining the Bloomlinx network can visit the dedicated creator platform.</p></Reveal>
          <Reveal delay={100}><a href="https://creators.bloomlinxagency.com/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 rounded-full bg-[#A9B9AE] px-7 py-4 text-sm font-semibold text-[#242A25]">Visit the creator network <ArrowUpRight size={17}/></a><p className="mt-4 text-xs text-white/45">Creator applications and representation enquiries are handled on the dedicated creator site.</p></Reveal>
        </div>
      </section>
    </main>
  );
}
