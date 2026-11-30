import { useState } from "react";
import { ArrowRight, Check, Clipboard, LockKeyhole, Sparkles } from "lucide-react";
import { Reveal } from "../components/ui";

const objectives = [
  "Build brand awareness",
  "Introduce a new product",
  "Educate audiences about a product",
  "Drive product consideration",
  "Create reusable creator content",
  "Explore a new market",
];
const markets = ["Africa", "International markets", "Africa and international markets", "Open to recommendations"];
const categories = ["Skincare", "Makeup", "Haircare", "Body care and fragrance", "Beauty and lifestyle", "Multiple categories"];
const budgets = ["Still being scoped", "Under US$1,000", "US$1,000–US$5,000", "US$5,000–US$15,000", "US$15,000+", "Budget in another currency"];
const timings = ["Within the next month", "1–3 months", "3+ months", "Flexible / exploring"];
const platforms = ["TikTok", "Instagram", "TikTok and Instagram", "Open to recommendations"];

export default function StudioPage() {
  const [objective, setObjective] = useState("");
  const [market, setMarket] = useState("");
  const [category, setCategory] = useState("");
  const [budget, setBudget] = useState("");
  const [timing, setTiming] = useState("");
  const [platform, setPlatform] = useState("");
  const [notes, setNotes] = useState("");
  const [brief, setBrief] = useState("");
  const [copied, setCopied] = useState(false);

  const buildBrief = () => {
    const result = [
      "BLOOMLINX CAMPAIGN STARTING BRIEF",
      "",
      ["Primary objective", objective],
      ["Target market", market],
      ["Beauty category", category],
      ["Indicative creator budget", budget],
      ["Target timing", timing],
      ["Preferred platform", platform],
      ["Additional context", notes.trim() || "Not provided"],
    ].map((item) => Array.isArray(item) ? item.join(": ") : item).join("\n");
    setBrief(result);
    setCopied(false);
  };

  const copyBrief = async () => {
    if (!brief) return;
    try {
      await navigator.clipboard.writeText(brief);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const fields = [
    { label: "Primary objective", value: objective, set: setObjective, options: objectives, placeholder: "Choose an objective" },
    { label: "Target market", value: market, set: setMarket, options: markets, placeholder: "Choose a market" },
    { label: "Beauty category", value: category, set: setCategory, options: categories, placeholder: "Choose a category" },
    { label: "Indicative creator budget", value: budget, set: setBudget, options: budgets, placeholder: "Choose a range" },
    { label: "Target timing", value: timing, set: setTiming, options: timings, placeholder: "Choose timing" },
    { label: "Preferred platform", value: platform, set: setPlatform, options: platforms, placeholder: "Choose a platform" },
  ];

  return (
    <main className="pt-[76px] md:pt-[92px]">
      <section className="relative overflow-hidden bg-[#EDE5D9] px-5 py-20 md:px-12 md:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-[1.15fr_.85fr] lg:items-end">
          <Reveal>
            <p className="eyebrow mb-7 text-forest/55">THE BLOOMLINX CAMPAIGN FIT STUDIO</p>
            <h1 className="display max-w-5xl text-[clamp(3.5rem,8vw,7.5rem)] leading-[.91]">
              You have the product.<br /><em className="text-rose">Let's find the campaign.</em>
            </h1>
          </Reveal>
          <Reveal delay={100}>
            <p className="max-w-xl text-lg leading-relaxed text-forest/75 md:text-xl">
              A useful campaign starts with a clear brief. Shape your objective, market, category, budget and timing into a first outline before deciding which creators belong in the conversation.
            </p>
            <div className="mt-7 flex flex-wrap gap-2 text-xs font-medium text-forest/65">
              <span className="rounded-full border border-forest/20 px-3 py-2">No account required</span>
              <span className="rounded-full border border-forest/20 px-3 py-2">No automatic submission</span>
              <span className="rounded-full border border-forest/20 px-3 py-2">Private in this browser</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-5 py-16 md:px-12 md:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-[.7fr_1.3fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow mb-5 text-forest/50">01 / START WITH THE BRIEF</p>
            <h2 className="display text-5xl leading-[.98] md:text-6xl">Strategy before <em className="text-rose">selection.</em></h2>
            <p className="mt-6 max-w-md leading-relaxed text-forest/65">
              The first question is not which creator to use. It is what the brand needs to achieve. Give the idea some shape, then use the outline to start a more focused conversation.
            </p>
            <div className="mt-10 space-y-5 border-t border-forest/15 pt-7">
              <div className="flex gap-4"><Sparkles className="mt-1 shrink-0 text-rose" size={20}/><p className="text-sm leading-relaxed text-forest/70"><strong className="text-forest">A clearer direction.</strong> Define the outcome before exploring creators or formats.</p></div>
              <div className="flex gap-4"><Clipboard className="mt-1 shrink-0 text-rose" size={20}/><p className="text-sm leading-relaxed text-forest/70"><strong className="text-forest">One view of the essentials.</strong> Bring market, budget, timing and platform preferences together.</p></div>
              <div className="flex gap-4"><LockKeyhole className="mt-1 shrink-0 text-rose" size={20}/><p className="text-sm leading-relaxed text-forest/70"><strong className="text-forest">Private by design.</strong> Your answers stay in this page until you choose to copy your brief.</p></div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="rounded-[24px] bg-[#18251E] p-5 text-[#F7F3EE] sm:p-8 md:p-10">
              <div className="flex items-center justify-between border-b border-white/15 pb-6">
                <div><p className="eyebrow text-white/45">BLOOMLINX · PLANNING WORKSPACE</p><h2 className="display mt-2 text-3xl md:text-4xl">Campaign fit brief</h2></div>
                <span className="text-xs tracking-[.18em] text-white/45">01 / 01</span>
              </div>
              <div className="mt-7 grid gap-6 sm:grid-cols-2">
                {fields.map((field) => (
                  <label key={field.label} className="block">
                    <span className="mb-2 block text-xs font-medium text-white/65">{field.label}</span>
                    <select value={field.value} onChange={(event) => field.set(event.target.value)} className="w-full appearance-none rounded-xl border border-white/20 bg-[#24352B] px-4 py-3.5 text-sm text-white outline-none transition focus:border-[#F3C7D2]">
                      <option value="">{field.placeholder}</option>
                      {field.options.map((option) => <option key={option} value={option}>{option}</option>)}
                    </select>
                  </label>
                ))}
              </div>
              <label className="mt-6 block">
                <span className="mb-2 block text-xs font-medium text-white/65">Anything else we should know? <span className="text-white/40">(optional)</span></span>
                <textarea value={notes} onChange={(event) => setNotes(event.target.value)} rows={4} placeholder="Product, audience, challenge or context..." className="w-full resize-y rounded-xl border border-white/20 bg-[#24352B] px-4 py-3.5 text-sm text-white outline-none placeholder:text-white/35 focus:border-[#F3C7D2]" />
              </label>
              <p className="mt-4 text-xs leading-relaxed text-white/45">Do not include confidential information in this initial brief. Your answers are not sent to Bloomlinx.</p>
              <button onClick={buildBrief} disabled={!objective || !market || !category || !budget || !timing || !platform} className="mt-7 inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#F3C7D2] px-6 py-4 text-sm font-semibold text-forest transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40">
                Build my brief <ArrowRight size={17}/>
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {brief && (
        <section className="bg-[#F1EAE0] px-5 py-16 md:px-12 md:py-20">
          <div className="mx-auto max-w-[1000px]">
            <Reveal>
              <p className="eyebrow mb-5 text-forest/50">YOUR STARTING POINT</p>
              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                <div><h2 className="display text-4xl md:text-5xl">Campaign brief <em className="text-rose">outline.</em></h2><p className="mt-3 text-sm text-forest/60">A planning aid, not a prediction of campaign performance.</p></div>
                <button onClick={copyBrief} className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-cream transition hover:bg-moss"><Check size={16}/>{copied ? "Copied" : "Copy brief"}</button>
              </div>
              <pre className="mt-8 whitespace-pre-wrap rounded-2xl border border-forest/15 bg-white p-6 font-sans text-sm leading-relaxed text-forest">{brief}</pre>
            </Reveal>
          </div>
        </section>
      )}

      <section className="bg-[#18251E] px-5 py-16 text-[#F7F3EE] md:px-12 md:py-24">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-8 md:flex-row md:items-end">
          <div><p className="eyebrow mb-5 text-white/45">THE BLOOMLINX PRINCIPLE</p><h2 className="display max-w-3xl text-5xl leading-[.98] md:text-7xl">A stronger brief creates a <em className="text-[#F3C7D2]">better starting point.</em></h2></div>
          <a href="/#contact" className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#F3C7D2] px-7 py-4 text-sm font-semibold text-forest">Talk to Bloomlinx <ArrowRight size={17}/></a>
        </div>
      </section>
    </main>
  );
}
