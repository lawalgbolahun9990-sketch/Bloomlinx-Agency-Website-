export default function StickyMobileCTA() {
  return <a href="/contact#enquiry" className="fixed inset-x-4 bottom-3 z-40 inline-flex items-center justify-center rounded-full bg-forest px-6 py-4 text-sm font-semibold text-cream shadow-[0_8px_30px_rgba(0,0,0,.22)] lg:hidden" style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}>Book a Discovery Call</a>;
}
