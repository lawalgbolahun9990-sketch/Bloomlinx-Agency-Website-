import { ArrowUpRight, Play, Sparkles } from "lucide-react";
import { Reveal } from "../components/ui";
import { Showcase } from "../components/Sections";

const formats = [
  { label: "Creator-led UGC", detail: "Human, platform-native stories that bring products into real routines.", image: "/images/creator-film.jpg" },
  { label: "Product & texture", detail: "Sensory visuals that make ingredients, finishes and product details tangible.", image: "/images/texture.jpg" },
  { label: "Paid social creative", detail: "Adaptable assets designed to earn attention and support campaign distribution.", image: "/images/campaign.jpg" },
];

export default function StudioPage() {
  return (
    <main className="pt-[76px] md:pt-[92px]">
      <section className="bg-[#EDE5D9] px-5 py-20 md:px-12 md:py-32">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <p className="eyebrow mb-7 text-forest/55">THE BLOOMLINX STUDIO</p>
            <h1 className="display max-w-5xl text-[clamp(3.5rem,8vw,8rem)] leading-[.91]">
              Beauty in <em className="text-rose">motion.</em><br />Creative with purpose.
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-forest/70 md:text-xl">
              A look at the visual language and social-first formats we bring together:
              creator stories, product moments and paid creative shaped around the brand.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="px-5 py-16 md:px-12 md:py-24">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <p className="eyebrow mb-5 text-forest/50">CREATIVE FORMATS</p>
                <h2 className="display text-5xl md:text-7xl">Made for the <em className="text-rose">feed.</em></h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-forest/65">
                Creative direction is shaped by the product, the audience and the role
                each asset needs to play — not by a one-size-fits-all template.
              </p>
            </div>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-3">
            {formats.map((item, index) => (
              <Reveal key={item.label} delay={index * 80}>
                <article className="group">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] bg-[#D7C9BA]">
                    <img src={item.image} alt={item.label} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                    <span className="absolute bottom-5 left-5 grid h-11 w-11 place-items-center rounded-full border border-white/60 bg-white/15 text-white backdrop-blur-md">
                      <Play size={16} fill="currentColor" />
                    </span>
                  </div>
                  <h3 className="display mt-5 text-3xl">{item.label}</h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-forest/65">{item.detail}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#18251E] px-5 py-16 text-[#F7F3EE] md:px-12 md:py-24">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <div className="flex items-center gap-3 text-[#F3C7D2]">
              <Sparkles size={18} />
              <p className="eyebrow">CREATIVE THINKING, NOT JUST PRETTY PICTURES</p>
            </div>
            <h2 className="display mt-6 max-w-4xl text-5xl leading-[.98] md:text-7xl">
              Every asset has a <em className="text-[#F3C7D2]">job to do.</em>
            </h2>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/65">
              We think about the hook, the product story, the creator's point of view
              and the next action. The result is creative built to connect with people
              and give performance campaigns something meaningful to work with.
            </p>
          </Reveal>
          <div className="mt-10 border-t border-white/20 pt-8">
            <a href="/#services" className="inline-flex items-center gap-2 text-sm font-semibold text-white">
              Explore our services <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>

      <div className="bg-cream">
        <Showcase />
      </div>

      <section className="px-5 py-16 md:px-12 md:py-24">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-7 md:flex-row md:items-end">
          <div>
            <p className="eyebrow mb-5 text-forest/50">START A CONVERSATION</p>
            <h2 className="display max-w-3xl text-5xl leading-[.98] md:text-7xl">
              Let's shape your next <em className="text-rose">creative direction.</em>
            </h2>
          </div>
          <a href="/#contact" className="inline-flex items-center gap-3 rounded-full bg-forest px-7 py-4 text-sm font-medium text-cream">
            Book a discovery call <ArrowUpRight size={17} />
          </a>
        </div>
      </section>
    </main>
  );
}
