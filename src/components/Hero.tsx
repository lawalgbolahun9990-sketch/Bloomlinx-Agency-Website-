import { BarChart3, Globe2, PlayCircle, Target } from "lucide-react";
import { PillButton, TextLink } from "./ui";

const features = [
  { icon: Target, title: "Brand-First Strategy", sub: "Built around your goals." },
  { icon: PlayCircle, title: "Creator-Led Creative", sub: "Made for your audience." },
  { icon: BarChart3, title: "Performance Focused", sub: "Designed for growth." },
  { icon: Globe2, title: "Global Perspective", sub: "For beauty brands worldwide." },
];

export default function Hero() {
  return (
    <header
      id="top"
      className="relative flex min-h-[940px] flex-col overflow-hidden md:min-h-[max(820px,100svh)]"
    >
      {/* Photography */}
      <img
        src="/images/hero.jpg"
        alt="Model holding a Bloomlinx radiance serum"
        className="absolute bottom-0 right-0 h-[560px] w-full object-cover object-[78%_30%] md:inset-0 md:h-full md:object-[75%_center]"
        fetchPriority="high"
      />
      {/* Mobile fade */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#f4ead8_0%,#f4ead8_42%,rgba(244,234,216,0)_62%)] md:hidden" />
      {/* Desktop fade */}
      <div className="absolute inset-0 hidden bg-[linear-gradient(to_right,rgba(244,234,216,0.95)_0%,rgba(244,234,216,0.8)_30%,rgba(244,234,216,0)_58%)] md:block" />

      <div className="relative z-10 mx-auto flex w-full max-w-[1680px] flex-1 flex-col justify-center px-5 pb-10 pt-[120px] md:px-12 md:pt-[150px]">
        <h1 className="display flex max-w-[min(100%,48rem)] flex-col items-start text-left leading-[0.9]">
          <span className="pl-1 text-[clamp(2.15rem,4.4vw,3.8rem)] leading-[0.98] tracking-[-0.035em]">
            Converting
          </span>
          <span className="pl-1 text-[clamp(2.15rem,4.4vw,3.8rem)] leading-[0.98] tracking-[-0.035em]">
            Creator influence <span className="inline-block align-baseline font-sans text-[clamp(1rem,1.8vw,1.5rem)] font-medium tracking-normal text-forest/75">into</span>
          </span>
          <span className="mt-5 pl-1 text-[clamp(3.2rem,6.3vw,5.4rem)] leading-[0.9] tracking-[-0.045em]">
            Measurable
          </span>
          <span className="mt-1 pl-1 text-[clamp(3.2rem,6.3vw,5.4rem)] leading-[0.9] tracking-[-0.045em]">
            Brand
          </span>
          <span className="mt-1 text-[clamp(3.2rem,6.3vw,5.4rem)] leading-[0.9] tracking-[-0.045em]">
            Growth.
          </span>
        </h1>
        <p className="mt-6 max-w-[28rem] self-start text-left text-[1.05rem] leading-snug text-forest/75 md:mt-9 md:text-[1.22rem]">
          Bloomlinx helps international beauty brands turn creator-led content
          into performance advertising — with strategy, authentic creative and
          measurable results.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-start gap-x-8 gap-y-4 md:mt-10">
          <PillButton>Book a Discovery Call</PillButton>
          <TextLink href="#approach">Explore Our Approach</TextLink>
        </div>
      </div>

      {/* Feature bar */}
      <div className="relative z-10 mx-auto w-full max-w-[1680px] px-3 md:px-6">
        <div className="grid grid-cols-2 gap-y-6 rounded-t-[26px] bg-paper/95 px-5 py-6 shadow-[0_-10px_40px_-20px_rgba(19,36,27,0.3)] backdrop-blur md:grid-cols-4 md:rounded-t-[34px] md:px-10 md:py-8">
          {features.map((f, i) => (
            <div
              key={f.title}
              className={`flex items-center gap-3 md:gap-5 md:px-6 ${
                i > 0 ? "md:border-l md:border-forest/15" : ""
              } ${i === 0 ? "md:pl-0" : ""}`}
            >
              <f.icon strokeWidth={1.2} className="h-9 w-9 shrink-0 md:h-12 md:w-12" />
              <div>
                <p className="text-[0.82rem] font-medium leading-tight md:text-[1.05rem]">
                  {f.title}
                </p>
                <p className="mt-0.5 text-[0.72rem] leading-tight text-forest/55 md:text-[0.9rem]">
                  {f.sub}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}
