import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${shown ? "in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export function PillButton({
  children,
  href = "/contact#enquiry",
  tone = "dark",
  className = "",
}: {
  children: ReactNode;
  href?: string;
  tone?: "dark" | "light" | "rose";
  className?: string;
}) {
  const tones =
    tone === "rose"
      ? "bg-rose text-cream hover:bg-[#a83f56]"
      : tone === "dark"
        ? "bg-forest text-cream shadow-[0_0_0_1px_rgba(19,36,27,0.85),0_0_14px_rgba(19,36,27,0.45)] hover:bg-moss hover:shadow-[0_0_0_1px_rgba(19,36,27,0.95),0_0_20px_rgba(19,36,27,0.65)]"
        : "bg-cream text-forest hover:bg-white";
  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-[0.95rem] font-medium transition-colors ${tones} ${className}`}
    >
      {children}
      <ArrowRight
        size={18}
        className="transition-transform duration-300 group-hover:translate-x-1"
      />
    </a>
  );
}

export function TextLink({
  children,
  href,
  className = "",
}: {
  children: ReactNode;
  href: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`inline-block border-b border-current pb-0.5 text-[0.95rem] font-medium transition-opacity hover:opacity-60 ${className}`}
    >
      {children}
    </a>
  );
}

export function SectionHead({
  eyebrow,
  children,
  className = "",
}: {
  eyebrow: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      {eyebrow && <p className="eyebrow mb-5 text-forest/50">{eyebrow}</p>}
      <h2 className="display text-left text-[2.7rem] sm:text-6xl lg:text-[4.6rem]">
        {children}
      </h2>
    </div>
  );
}
