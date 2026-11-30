import type { ReactNode } from "react";
import { caseStudies, results, testimonials, clientLogos, type ProofItem } from "../data/proof";

function visible<T extends ProofItem>(items:T[]) { return items.filter(item=>item.status==="verified"&&!item.placeholder); }
export function CaseStudyCard({item}:{item:ProofItem}) {
  if(item.status!=="verified"||item.placeholder)return null;
  return <article className="rounded-2xl border border-forest/15 bg-white p-6"><p className="eyebrow text-forest/45">{item.category}</p><h3 className="display mt-4 text-3xl">{item.title}</h3>{item.summary&&<p className="mt-3 text-sm leading-relaxed text-forest/65">{item.summary}</p>}</article>;
}
export function ResultsStrip({items=results}:{items?:ProofItem[]}) {
  const records=visible(items);if(!records.length)return null;
  return <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{records.map(item=><div key={item.id} className="border-l border-forest/20 pl-5"><p className="display text-3xl">{item.value}</p><p className="mt-2 text-xs text-forest/60">{item.label}</p></div>)}</div>;
}
export function TestimonialCard({item}:{item:ProofItem}) {
  if(item.status!=="verified"||item.placeholder)return null;
  return <blockquote className="rounded-2xl bg-[#F1EAE0] p-7"><p className="display text-2xl">“{item.quote}”</p><footer className="mt-5 text-xs text-forest/55">{item.attribution}</footer></blockquote>;
}
export function ClientLogoRow({items=clientLogos}:{items?:ProofItem[]}) {
  const records=visible(items);if(!records.length)return null;
  return <div className="flex flex-wrap items-center gap-8">{records.map(item=><span key={item.id} className="text-sm font-semibold tracking-wide">{item.name}</span>)}</div>;
}
export default function ProofSection():ReactNode {
  const studies=visible(caseStudies);const quotes=visible(testimonials);const hasResults=visible(results).length>0;const logos=visible(clientLogos);
  if(!studies.length&&!quotes.length&&!hasResults&&!logos.length)return null;
  return <section className="px-5 py-16 md:px-12 md:py-24"><div className="mx-auto max-w-[1440px]"><p className="eyebrow mb-5 text-forest/50">SELECTED WORK</p><h2 className="display text-5xl md:text-7xl">Proof, when <em className="text-rose">it is ready.</em></h2><div className="mt-10 grid gap-5 md:grid-cols-2">{studies.map(item=><CaseStudyCard key={item.id} item={item}/>)}</div>{hasResults&&<div className="mt-10"><ResultsStrip/></div>}<div className="mt-10 grid gap-5 md:grid-cols-2">{quotes.map(item=><TestimonialCard key={item.id} item={item}/>)}</div>{logos.length>0&&<div className="mt-10"><ClientLogoRow/></div>}</div></section>;
}
