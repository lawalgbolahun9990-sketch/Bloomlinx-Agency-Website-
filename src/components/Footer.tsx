import { Logo } from "./Nav";
const explore=[["Services","/services"],["How we work","/how-we-work"],["Creators","/creators"],["Studio","/studio"],["About","/about"]];
export default function Footer(){
 return <footer className="bg-[#18251E] px-5 py-12 text-[#F7F3EE] md:px-12 md:py-16"><div className="mx-auto max-w-[1440px]">
  <div className="grid gap-10 border-b border-white/15 pb-10 md:grid-cols-[1.1fr_1fr] md:gap-16"><div><Logo className="[&_span]:text-[#F7F3EE]"/><p className="display mt-8 max-w-xl text-3xl leading-tight md:text-5xl">Creator-led beauty content. <em className="text-[#A9B9AE]">Paid social that learns.</em></p><p className="mt-4 text-sm text-white/55">Built in Africa. Open to the world.</p></div>
   <div className="grid gap-8 sm:grid-cols-2"><div><p className="eyebrow mb-4 text-white/40">Explore</p><ul className="space-y-3">{explore.map(([label,href])=><li key={label}><a href={href} className="text-sm text-white/75 transition hover:text-white">{label}</a></li>)}</ul></div>
    <div><p className="eyebrow mb-4 text-white/40">Connect</p><ul className="space-y-3 text-sm text-white/75"><li><a href="mailto:partnerships@bloomlinxagency.com">partnerships@bloomlinxagency.com</a></li><li><a href="mailto:contact@bloomlinxagency.com">contact@bloomlinxagency.com</a></li><li><a href="https://www.tiktok.com/@bloomlinx.agency" target="_blank" rel="noreferrer">TikTok ↗</a></li></ul><a href="/contact#enquiry" className="mt-7 inline-flex min-h-11 items-center rounded-full bg-[#A9B9AE] px-5 py-3 text-sm font-semibold text-[#242A25]">Book a call</a></div>
   </div>
  </div><div className="flex flex-col justify-between gap-3 pt-6 text-xs text-white/45 sm:flex-row"><p>© {new Date().getFullYear()} Bloomlinx Agency. All rights reserved.</p><div className="flex gap-4"><a href="/privacy">Privacy</a><a href="/terms">Terms</a></div></div>
 </div></footer>;
}
