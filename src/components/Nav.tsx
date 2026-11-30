import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <a
      href="/"
      className={`inline-flex items-center gap-2.5 text-forest ${className}`}
      aria-label="Bloomlinx home"
    >
      <img
        src="https://www.bloomlinxagency.com/images/favicon.png"
        alt=""
        aria-hidden="true"
        className="h-8 w-8 shrink-0 object-contain md:h-9 md:w-9"
      />
      <span className="flex flex-col items-start gap-[3px] font-brand text-forest">
        <span className="text-[1.42rem] font-extrabold leading-[0.9] tracking-[-0.055em] md:text-[1.62rem]">
          Bloomlinx
        </span>
        <span className="pl-[1px] text-[0.72rem] font-bold uppercase leading-none tracking-[0.25em] md:text-[0.78rem]">
          Agency
        </span>
      </span>
    </a>
  );
}

const approach = [
  { label: "The Bloomlinx lens", href: "/#approach" },
  { label: "How we work", href: "/how-we-work" },
  { label: "Beauty in motion", href: "/studio" },
];
const services = [
  { label: "Campaign strategy", href: "/services" },
  { label: "Creator intelligence", href: "/services" },
  { label: "Creator partnerships", href: "/services" },
  { label: "Campaign operations", href: "/services" },
];

function Dropdown({
  label,
  items,
  className = "",
  heroOverlay = false,
}: {
  label: string;
  items: { label: string; href: string }[];
  className?: string;
  heroOverlay?: boolean;
}) {
  return (
    <div className={`group relative ${className}`}>
      <button
        className={`flex items-center gap-1.5 rounded-full border px-3 py-2 text-[0.95rem] font-semibold transition-all ${
          heroOverlay
            ? "border-white/35 shadow-[0_1px_5px_rgba(0,0,0,0.16)]"
            : "border-forest/45 shadow-[0_1px_5px_rgba(0,0,0,0.16)]"
        } hover:border-forest/70 hover:shadow-[0_2px_7px_rgba(0,0,0,0.2)]`}
      >
        {label}
        <ChevronDown
          size={15}
          className="transition-transform duration-300 group-hover:rotate-180"
        />
      </button>
      <div className="invisible absolute left-1/2 top-full z-50 w-56 -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
        <div className="rounded-2xl border border-white/15 bg-[#777a75] p-2 shadow-[0_20px_50px_-20px_rgba(19,36,27,0.25)]">
          {items.map((i) => (
            <a
              key={i.label}
              href={i.href}
              className="block rounded-xl px-4 py-2.5 text-sm transition-colors hover:bg-sand/70"
            >
              {i.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const mobileLinks = [
    ["Our Approach", "/#approach"],
    ["Services", "/services"],
    ["How We Work", "/how-we-work"],
    ["Studio", "/studio"],
    ["Creators", "/creators"],
    ["About", "/about"],
    ["FAQ", "/#faq"],
  ];

  return (
    <>
      <nav
        className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
          scrolled || open
            ? "border-forest/10 bg-cream/85 backdrop-blur-xl"
            : "border-forest/15 bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[76px] max-w-[1680px] items-center justify-between px-5 md:h-[92px] md:px-12">
          <Logo />
          <div className={`hero-nav hidden items-center gap-9 font-semibold lg:flex ${scrolled || open ? "text-forest" : "text-cream"}`}>
            <Dropdown label="Our Approach" items={approach} className="text-forest" heroOverlay={!scrolled && !open} />
            <Dropdown label="Services" items={services} className="text-forest" heroOverlay={!scrolled && !open} />
            <a href="/how-we-work" className={`text-[0.95rem] font-semibold transition-opacity hover:opacity-60 ${scrolled || open ? "text-forest" : "text-cream"}`}>
              How We Work
            </a>
            <a href="/studio" className={`text-[0.95rem] font-semibold transition-opacity hover:opacity-60 ${scrolled || open ? "text-forest" : "text-cream"}`}>
              Studio
            </a>
            <a href="/creators" className={`text-[0.95rem] font-semibold transition-opacity hover:opacity-60 ${scrolled || open ? "text-forest" : "text-cream"}`}>
              Creators
            </a>
            <a href="/about" className={`text-[0.95rem] transition-opacity hover:opacity-60 ${scrolled || open ? "text-forest" : "text-cream"}`}>
              About
            </a>
            <a href="/#faq" className={`text-[0.95rem] transition-opacity hover:opacity-60 ${scrolled || open ? "text-forest" : "text-cream"}`}>
              FAQ
            </a>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="/#contact"
              className="group hidden items-center gap-3 rounded-full bg-forest px-6 py-3 text-[0.92rem] font-medium text-cream shadow-[0_0_0_1px_rgba(19,36,27,0.85),0_0_14px_rgba(19,36,27,0.45)] transition-all hover:bg-moss hover:shadow-[0_0_0_1px_rgba(19,36,27,0.95),0_0_20px_rgba(19,36,27,0.65)] sm:inline-flex"
            >
              Book a Discovery Call
              <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
            </a>
            <button
              onClick={() => setOpen((o) => !o)}
              className="grid h-11 w-11 place-items-center rounded-full border border-forest/20 lg:hidden"
              aria-label="Toggle menu"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-40 bg-cream pt-[96px] transition-all duration-500 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="flex h-full flex-col justify-between px-6 pb-10">
          <ul>
            {mobileLinks.map(([l, h], i) => (
              <li key={l} className="border-b border-forest/10">
                <a
                  href={h}
                  onClick={() => setOpen(false)}
                  className="display flex items-baseline justify-between py-4 text-[2.4rem]"
                  style={{
                    transform: open ? "none" : "translateY(14px)",
                    transition: `transform .6s ${i * 60}ms cubic-bezier(.2,.7,.2,1)`,
                  }}
                >
                  {l}
                  <span className="font-sans text-xs opacity-40">0{i + 1}</span>
                </a>
              </li>
            ))}
          </ul>
          <a
            href="/#contact"
            onClick={() => setOpen(false)}
            className="flex items-center justify-between rounded-full bg-forest px-7 py-4 font-medium text-cream shadow-[0_0_0_1px_rgba(19,36,27,0.85),0_0_14px_rgba(19,36,27,0.45)] transition-all hover:bg-moss hover:shadow-[0_0_0_1px_rgba(19,36,27,0.95),0_0_20px_rgba(19,36,27,0.65)]"
          >
            Book a Discovery Call <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </>
  );
}
