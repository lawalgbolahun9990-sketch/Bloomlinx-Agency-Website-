import { Logo } from "./Nav";

const explore = [
  ["About", "/about"], ["Services", "/services"], ["How We Work", "/how-we-work"],
  ["Studio", "/studio"], ["For Creators", "https://creators.bloomlinxagency.com/"], ["Contact", "/contact"],
  ["Privacy", "/privacy"], ["Terms", "/terms"],
];

export default function Footer() {
  return (
    <footer className="bg-[#18251E] px-5 py-12 text-[#F7F3EE] md:px-12 md:py-16">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-10 border-b border-white/15 pb-10 md:grid-cols-[1.1fr_1fr] md:gap-16">
          <div>
            <Logo className="[&_span]:text-[#F7F3EE]" />
            <p className="display mt-8 max-w-xl text-3xl leading-tight md:text-5xl">Independent by approach. <em className="text-[#A9B9AE]">Intentional by design.</em></p>
            <p className="mt-4 text-sm text-white/55">Built from Africa. Looking outward.</p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2">
            <div><p className="eyebrow mb-4 text-white/40">Explore</p><ul className="space-y-3">{explore.map(([label,href])=><li key={label}><a href={href} className="text-sm text-white/75 transition hover:text-white" target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined}>{label}</a></li>)}</ul></div>
            <div><p className="eyebrow mb-4 text-white/40">Connect</p><ul className="space-y-3 text-sm text-white/75"><li><a href="mailto:partnerships@bloomlinxagency.com">partnerships@bloomlinxagency.com</a></li><li><a href="mailto:contact@bloomlinxagency.com">contact@bloomlinxagency.com</a></li><li><a href="https://www.tiktok.com/@bloomlinx.agency" target="_blank" rel="noreferrer">TikTok ↗</a></li></ul><a href="/contact#enquiry" className="mt-7 inline-flex rounded-full bg-[#A9B9AE] px-5 py-3 text-sm font-semibold text-[#242A25]">Book a Discovery Call</a></div>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-3 pt-6 text-xs text-white/45 sm:flex-row"><p>© {new Date().getFullYear()} Bloomlinx Agency. All rights reserved.</p><p>Independent by approach. Intentional by design.</p></div>
      </div>
    </footer>
  );
}
