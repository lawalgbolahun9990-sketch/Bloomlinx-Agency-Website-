import { ArrowDown, ArrowRight, ArrowUpRight, BarChart3, Check, MousePointer2, Play, Target } from "lucide-react";
import type { ReactNode } from "react";

const contact = "/contact#enquiry";
const booking = "/contact#booking";
const services = [
  { number: "01", title: "Influencer marketing", intro: "Creator partnerships built around the brand brief.", body: "We identify creators by audience relevance, market, category and content fit. Then we plan the campaign, coordinate the partnership and review what it delivers.", detail: "Creator research · Campaign planning · Coordination · Reporting", tone: "service-coral", image: "/images/creator-1.jpg", alt: "Beauty creator portrait from Bloomlinx's existing image library" },
  { number: "02", title: "UGC campaigns", intro: "Useful content, made with a clear job to do.", body: "We plan creator-led content around product education, routines, demonstrations and brand stories. Each brief defines the intended message, format and usage before production.", detail: "Creative direction · Creator briefs · Content coordination · Usage planning", tone: "service-yellow", image: "/images/creator-film.jpg", alt: "Creator-led beauty content production" },
  { number: "03", title: "Paid advertising", intro: "Put strong creative in front of relevant audiences.", body: "We manage paid social activity across Meta Ads and TikTok Ads, including eligible creator-authorised partnership and Spark formats. Targeting, budgets and creative are reviewed against the campaign objective.", detail: "Meta Ads · TikTok Ads · Audience targeting · Budget management", tone: "service-lilac", image: "/images/campaign.jpg", alt: "Beauty campaign creative" },
  { number: "04", title: "Performance measurement", intro: "Understand what happened. Decide what to improve.", body: "We bring campaign activity and media performance into a reporting view that helps brands assess reach, engagement, traffic, leads, conversions, sales and spend where data is available.", detail: "Performance reporting · Cost per result · ROAS · Optimisation", tone: "service-peach", image: "/images/texture.jpg", alt: "Beauty product texture detail" }
];

const stages = [
  ["01", "Understand the brand", "We learn about the product, market, audience, commercial challenge and what the brand needs to change."],
  ["02", "Set the direction", "We agree the objective, audience, message and the role marketing should play."],
  ["03", "Plan the campaign", "We define the creative idea, content requirements, creator profile, channels, budget and measures of success."],
  ["04", "Make and coordinate", "We brief and coordinate creators, manage content production and prepare the campaign for approval."],
  ["05", "Activate and measure", "We launch the agreed activity and monitor content, advertising spend and audience response."],
  ["06", "Learn and optimise", "We review the results, identify what needs attention and recommend the next changes."]
];

const metrics = [
  ["Attention", "Reach · Impressions · Views"],
  ["Response", "Engagement · Audience growth · Clicks"],
  ["Action", "Website visits · Leads · Conversions · Sales"],
  ["Efficiency", "Ad spend · Cost per result · Return on ad spend (ROAS)"]
];

function SectionTitle({ children, note }: { children: ReactNode; note?: string }) {
  return <div className="max-w-3xl"><p className="section-note">{note}</p><h2 className="editorial-heading">{children}</h2></div>;
}

export default function HomeRedesign() {
  return <main id="main-content">
    <section className="home-hero">
      <div className="home-hero-copy">
        <p className="hero-kicker">Beauty marketing · Africa & international</p>
        <h1>Marketing for <em>beauty</em> brands.</h1>
        <p className="hero-description">We plan and execute influencer campaigns, UGC and paid advertising for beauty brands — then measure what the work achieves.</p>
        <div className="hero-actions"><a className="button-dark" href={booking}>Book a Discovery Call <ArrowUpRight size={17}/></a><a className="text-link" href="#services">Explore our services <ArrowDown size={15}/></a></div>
        <p className="hero-footnote">Skincare · Makeup · Haircare · Fragrance · Body care</p>
      </div>
      <div className="home-hero-visual">
        <img src="/images/hero.png" alt="Beauty portrait holding a skincare product" fetchPriority="high" decoding="async"/>
        <div className="hero-image-caption"><span>BEAUTY, IN ITS ELEMENT</span><span>BLOOMLINX / BEAUTY MARKETING</span></div>
        <div className="hero-stamp"><span>BRAND</span><b>FIRST.</b></div>
      </div>
      <div className="hero-bottom"><span>Bloomlinx Agency</span><span>Creative strategy / Creator campaigns / Paid media</span><a href="#approach" aria-label="Scroll to our approach"><ArrowDown size={18}/></a></div>
    </section>

    <section className="intro-band" id="approach">
      <div className="intro-image"><img src="/images/group.jpg" alt="Beauty creators together with cosmetics" loading="lazy"/></div>
      <div className="intro-copy"><p className="section-note">A better starting point</p><h2>Start with the <em>brand.</em><br/>Not the creator list.</h2><p>Every beauty brand has a product, a market and a commercial objective. We begin by understanding those things before deciding which creators, content or advertising approach makes sense.</p><p>That is how campaign activity gets a clear purpose — and how performance can be assessed against something that matters to the business.</p><a className="text-link" href="/how-we-work">See how we work <ArrowUpRight size={16}/></a></div>
    </section>

    <section className="services-section" id="services">
      <div className="section-heading-row"><SectionTitle note="What we do">Four connected parts of a <em>beauty campaign.</em></SectionTitle><p>Choose the support your brand needs, or bring the activities together under one campaign plan.</p></div>
      <div className="service-list">{services.map((s)=><article className={"service-row "+s.tone} key={s.number}>
        <div className="service-number">{s.number}</div><div className="service-copy"><h3>{s.title}</h3><h4>{s.intro}</h4><p>{s.body}</p><span>{s.detail}</span></div><div className="service-image"><img src={s.image} alt={s.alt} loading="lazy"/><span className="service-image-arrow"><ArrowUpRight size={20}/></span></div>
      </article>)}</div>
    </section>

    <section className="process-section" id="process">
      <div className="process-top"><div><p className="section-note">How we work</p><h2 className="editorial-heading">From business problem to <em>better decisions.</em></h2></div><p>Our process connects strategy, creative execution and measurement. The exact scope depends on the campaign, but the thinking stays consistent.</p></div>
      <div className="process-layout"><div className="process-image"><img src="/images/campaign.jpg" alt="Creative planning for a beauty marketing campaign" loading="lazy"/><div>THE BLOOMLINX APPROACH</div></div><ol className="process-steps">{stages.map(([n,title,desc])=><li key={n}><span>{n}</span><div><h3>{title}</h3><p>{desc}</p></div><Check size={17}/></li>)}</ol></div>
    </section>

    <section className="campaign-section" id="campaign">
      <div className="campaign-art"><img src="/images/texture.jpg" alt="Beauty product campaign image" loading="lazy"/><div className="campaign-art-label">CONCEPT / 001</div></div>
      <div className="campaign-copy"><p className="section-note">Illustrative campaign concept</p><h2>A skincare launch, <em>planned with purpose.</em></h2><p className="campaign-disclaimer">A hypothetical example. This is not completed client work and contains no campaign results.</p>
        <div className="campaign-brief"><div><span>THE CHALLENGE</span><p>A skincare brand is introducing a new serum. The audience needs to understand what the product does and why it belongs in their routine.</p></div><div><span>THE OBJECTIVE</span><p>Build product awareness and support consideration and first purchases.</p></div><div><span>THE AUDIENCE</span><p>People actively interested in skincare routines, ingredient education and product demonstrations in the chosen launch market.</p></div><div><span>THE CAMPAIGN</span><p>Creator-led routine videos and product explainers, supported by UGC assets and paid Meta and TikTok distribution.</p></div><div><span>THE MEASUREMENT</span><p>Review reach, views, engagement, click-throughs, website activity, conversions and spend against the agreed objective.</p></div></div>
        <a className="text-link" href={contact}>Discuss a campaign like this <ArrowUpRight size={16}/></a>
      </div>
    </section>

    <section className="measurement-section" id="measurement">
      <div className="measurement-heading"><p className="section-note">Campaign performance</p><h2>Creative gets attention.<br/><em>Measurement gives it direction.</em></h2><p>We look beyond activity alone. Reporting connects what the campaign delivered with what people did next, then helps identify what to improve.</p></div>
      <div className="measurement-board" aria-label="Illustrative campaign measurement framework">
        <div className="board-top"><span>CAMPAIGN MEASUREMENT FRAMEWORK</span><span className="board-status">ILLUSTRATIVE · NO CLIENT DATA</span></div>
        <div className="board-flow"><div className="board-source"><Play size={19}/><b>Campaign activity</b><small>Creators · Content · Paid social</small></div><ArrowRight className="board-arrow"/><div className="board-groups">{metrics.map(([title,desc],i)=><div className="metric-line" key={title}><span>0{i+1}</span><div><b>{title}</b><small>{desc}</small></div></div>)}</div></div>
        <div className="board-bottom"><span><Target size={15}/> Agreed objectives</span><span><BarChart3 size={15}/> Review & optimise</span><span><MousePointer2 size={15}/> Next action</span></div>
      </div>
    </section>

    <section className="about-section" id="about">
      <div className="about-copy"><p className="section-note">About Bloomlinx</p><h2>Beauty marketing should understand <em>the business behind the product.</em></h2><p>Bloomlinx is a beauty-focused marketing and advertising agency built in Nigeria, serving African and international beauty brands.</p><p>Our approach brings brand understanding, creator-led content, paid social and campaign measurement into one connected process. We do not assume every brand needs the same channel or creator. The brief determines the approach.</p><a className="text-link" href="/about">More about Bloomlinx <ArrowUpRight size={16}/></a></div>
      <div className="about-image"><img src="/images/creator-3.jpg" alt="Beauty creator and product in a lifestyle setting" loading="lazy"/><div>BEAUTY / PEOPLE / CULTURE</div></div>
    </section>

    <section className="final-cta" id="contact"><div><p className="section-note">Start a conversation</p><h2>What does your <em>brand need next?</em></h2><p>Tell us about your product, audience and marketing objective. We can start with the problem you want to solve.</p></div><a href={booking} className="button-light">Book a Discovery Call <ArrowUpRight size={18}/></a><span className="cta-watermark">B.</span></section>
  </main>;
}
