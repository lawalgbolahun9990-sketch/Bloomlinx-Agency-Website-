import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Reveal } from "../components/ui";
import { trackEvent } from "../utils/analytics";

const categories=["Skincare","Makeup","Haircare","Fragrance","Wellness","Other"];
const goals=["Build brand awareness","Launch a product","Educate audiences","Drive product consideration","Create reusable UGC","Explore a new market","Other"];
const budgets=["Under US$1,000","US$1,000–US$5,000","US$5,000–US$15,000","US$15,000+","Still being scoped","Budget in another currency"];

export default function ContactPage() {
  const [values,setValues]=useState({name:"",email:"",company:"",website:"",category:"",goal:"",platforms:[] as string[],budget:"",message:"",companyFax:""});
  const [status,setStatus]=useState<"idle"|"sending"|"sent"|"error">("idle");
  const [error,setError]=useState("");
  const [started,setStarted]=useState(false);
  const update=(key:string,value:string)=>setValues(current=>({...current,[key]:value}));
  const togglePlatform=(platform:string)=>{
    setValues(current=>({...current,platforms:current.platforms.includes(platform)?current.platforms.filter(item=>item!==platform):[...current.platforms,platform]}));
  };
  const handleSubmit=async(event:FormEvent<HTMLFormElement>)=>{
    event.preventDefault();setError("");
    if(!values.platforms.length){setError("Choose at least one platform or select that you would like a recommendation.");return;}
    setStatus("sending");
    try{
      const response=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...values,source:"contact"})});
      const result=await response.json();
      if(!response.ok)throw new Error(result.error||"Your enquiry could not be sent. Please try again.");
      setStatus("sent");trackEvent("contact_form_submit");
    }catch(err){setStatus("error");setError(err instanceof Error?err.message:"Something went wrong. Please try again.");}
  };
  return (
    <main id="main-content" className="pt-[76px] md:pt-[92px]">
      <section className="bg-[#EDE5D9] px-5 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-[1440px]">
          <Reveal><p className="eyebrow mb-7 text-forest/55">BEAUTY × CREATORS × CULTURE</p><h1 className="display max-w-5xl text-[clamp(3.5rem,8vw,7.5rem)] leading-[.91]">Tell us what you're <em className="text-rose">trying to achieve.</em></h1><p className="mt-8 max-w-2xl text-lg leading-relaxed text-forest/70">Start with the brand, the challenge and the outcome you have in mind. We will use your brief to understand whether Bloomlinx is the right fit.</p></Reveal>
        </div>
      </section>
      <section className="px-5 py-16 md:px-12 md:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[.72fr_1.28fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow mb-5 text-forest/50">START A CONVERSATION</p>
            <h2 className="display text-4xl leading-[1.02] md:text-5xl">The right conversation starts with <em className="text-rose">context.</em></h2>
            <div className="mt-10 space-y-7 border-t border-forest/15 pt-7">
              <div><p className="eyebrow mb-2 text-forest/45">BRAND PARTNERSHIPS</p><a className="text-lg font-semibold underline underline-offset-4" href="mailto:partnerships@bloomlinxagency.com">partnerships@bloomlinxagency.com</a><p className="mt-2 text-sm leading-relaxed text-forest/60">Campaign opportunities, creator partnerships, market entry and product launches.</p></div>
              <div><p className="eyebrow mb-2 text-forest/45">GENERAL ENQUIRIES</p><a className="text-lg font-semibold underline underline-offset-4" href="mailto:contact@bloomlinxagency.com">contact@bloomlinxagency.com</a></div>
              <div><p className="eyebrow mb-2 text-forest/45">FOLLOW ALONG</p><a href="https://www.tiktok.com/@bloomlinx.agency" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold">Bloomlinx on TikTok <ArrowUpRight size={15}/></a></div>
            </div>
            <div id="booking" className="mt-10 rounded-2xl bg-[#F1EAE0] p-6">
              <p className="eyebrow text-forest/45">BOOKING</p><h3 className="display mt-3 text-3xl">Book a Discovery Call</h3>
              {import.meta.env.VITE_BOOKING_URL ? <a href={import.meta.env.VITE_BOOKING_URL} target="_blank" rel="noreferrer" className="mt-4 inline-flex text-sm font-semibold underline underline-offset-4">Choose a time ↗</a> : <p className="mt-3 text-sm leading-relaxed text-forest/60">Booking calendar integration will appear here once the official Calendly or Cal.com link is configured.</p>}
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div id="enquiry" className="rounded-[24px] bg-[#18251E] p-5 text-[#F7F3EE] sm:p-8 md:p-10">
              <p className="eyebrow text-white/45">FOR BRANDS · SEND A BRIEF</p>
              <h2 className="display mt-3 text-4xl md:text-5xl">Tell us <em className="text-[#A9B9AE]">what you need.</em></h2>
              {status==="sent" ? <div className="mt-10 rounded-2xl border border-white/15 bg-white/5 p-7" role="status" aria-live="polite"><CheckCircle2 size={30} className="text-[#A9B9AE]"/><h3 className="display mt-5 text-3xl">Thank you for reaching out.</h3><p className="mt-3 leading-relaxed text-white/70">Your brief has been sent to the Bloomlinx team. We will review the details and reply by email if the opportunity is a fit. This form does not create an automatic calendar booking.</p></div> : <form className="mt-8 space-y-6" onFocusCapture={()=>{if(!started){setStarted(true);trackEvent("contact_form_start");}}} onSubmit={handleSubmit} noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block"><span className="mb-2 block text-xs text-white/65">Name *</span><input required autoComplete="name" value={values.name} onChange={e=>update("name",e.target.value)} className="w-full rounded-xl border border-white/20 bg-[#24352B] px-4 py-3.5 text-sm outline-none focus:border-[#A9B9AE]" /></label>
                  <label className="block"><span className="mb-2 block text-xs text-white/65">Work email *</span><input required type="email" autoComplete="email" value={values.email} onChange={e=>update("email",e.target.value)} className="w-full rounded-xl border border-white/20 bg-[#24352B] px-4 py-3.5 text-sm outline-none focus:border-[#A9B9AE]" /></label>
                  <label className="block"><span className="mb-2 block text-xs text-white/65">Brand or company *</span><input required autoComplete="organization" value={values.company} onChange={e=>update("company",e.target.value)} className="w-full rounded-xl border border-white/20 bg-[#24352B] px-4 py-3.5 text-sm outline-none focus:border-[#A9B9AE]" /></label>
                  <label className="block"><span className="mb-2 block text-xs text-white/65">Website</span><input type="url" placeholder="https://" value={values.website} onChange={e=>update("website",e.target.value)} className="w-full rounded-xl border border-white/20 bg-[#24352B] px-4 py-3.5 text-sm outline-none focus:border-[#A9B9AE]" /></label>
                  <label className="block"><span className="mb-2 block text-xs text-white/65">Category *</span><select required value={values.category} onChange={e=>update("category",e.target.value)} className="w-full rounded-xl border border-white/20 bg-[#24352B] px-4 py-3.5 text-sm text-white outline-none focus:border-[#A9B9AE]"><option value="">Choose a category</option>{categories.map(item=><option key={item}>{item}</option>)}</select></label>
                  <label className="block"><span className="mb-2 block text-xs text-white/65">Primary goal *</span><select required value={values.goal} onChange={e=>update("goal",e.target.value)} className="w-full rounded-xl border border-white/20 bg-[#24352B] px-4 py-3.5 text-sm text-white outline-none focus:border-[#A9B9AE]"><option value="">Choose a goal</option>{goals.map(item=><option key={item}>{item}</option>)}</select></label>
                  <label className="block sm:col-span-2"><span className="mb-2 block text-xs text-white/65">Monthly budget range *</span><select required value={values.budget} onChange={e=>update("budget",e.target.value)} className="w-full rounded-xl border border-white/20 bg-[#24352B] px-4 py-3.5 text-sm text-white outline-none focus:border-[#A9B9AE]"><option value="">Choose a range</option>{budgets.map(item=><option key={item}>{item}</option>)}</select></label>
                </div>
                <fieldset><legend className="mb-3 text-xs text-white/65">Platforms *</legend><div className="flex flex-wrap gap-3">{["TikTok Spark Ads","Meta Partnership Ads","Open to recommendations"].map(item=><label key={item} className="flex items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-sm"><input type="checkbox" checked={values.platforms.includes(item)} onChange={()=>togglePlatform(item)} className="accent-[#A9B9AE]"/>{item}</label>)}</div></fieldset>
                <label className="block"><span className="mb-2 block text-xs text-white/65">Tell us more *</span><textarea required rows={5} value={values.message} onChange={e=>update("message",e.target.value)} placeholder="What are you building, who are you trying to reach, and what would you like to change?" className="w-full resize-y rounded-xl border border-white/20 bg-[#24352B] px-4 py-3.5 text-sm outline-none placeholder:text-white/35 focus:border-[#A9B9AE]"/></label>
                <div className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true"><label>Leave this field empty<input tabIndex={-1} autoComplete="off" value={values.companyFax} onChange={e=>update("companyFax",e.target.value)}/></label></div>
                <p className="text-xs leading-relaxed text-white/45">We use the information you provide to review and respond to your enquiry. See our <a href="/privacy" className="underline underline-offset-4">Privacy Policy</a>.</p>
                {error&&<p role="alert" aria-live="assertive" className="rounded-xl border border-red-300/40 bg-red-950/30 p-4 text-sm text-red-100">{error}</p>}
                <button type="submit" disabled={status==="sending"} className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#A9B9AE] px-7 py-4 text-sm font-semibold text-[#242A25] transition hover:bg-white disabled:cursor-wait disabled:opacity-60">{status==="sending"?"Sending your brief…":"Book a Discovery Call"}<ArrowUpRight size={17}/></button>
              </form>}
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
