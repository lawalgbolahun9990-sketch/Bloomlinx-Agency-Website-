import { useEffect,type ComponentType } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import StickyMobileCTA from "./components/StickyMobileCTA";
import Analytics from "./components/Analytics";
import { About,Approach,Creators,FAQ,GlobalReach,Services,Showcase } from "./components/Sections";
import { PositioningSection,CampaignStructureSection,BestFitSection } from "./components/HomeExtras";
import ProofSection from "./components/Proof";
import AboutPage from "./pages/AboutPage";
import StudioPage from "./pages/StudioPage";
import ServicesPage from "./pages/ServicesPage";
import HowWeWorkPage from "./pages/HowWeWorkPage";
import CreatorsPage from "./pages/CreatorsPage";
import ContactPage from "./pages/ContactPage";
import PrivacyPage from "./pages/PrivacyPage";
import TermsPage from "./pages/TermsPage";
import NotFoundPage from "./pages/NotFoundPage";

const pageMeta:Record<string,{title:string;description:string}>={
 "/":{title:"Bloomlinx Agency | Beauty Creative & Performance Advertising",description:"Independent beauty creative and performance advertising. Creator-led UGC, TikTok Spark Ads and Meta Partnership Ads for beauty brands."},
 "/about":{title:"About Bloomlinx | Built from Africa, Looking Outward",description:"The story, approach and ambition behind Bloomlinx, an independent beauty creative and performance advertising agency."},
 "/studio":{title:"Studio | Bloomlinx Campaign Fit",description:"Shape a clearer beauty campaign brief with the Bloomlinx Campaign Fit Studio."},
 "/campaign-fit":{title:"Campaign Fit Studio | Bloomlinx Agency",description:"Build a starting brief for your beauty campaign with Bloomlinx."},
 "/services":{title:"Beauty Creative & Paid Social Services | Bloomlinx",description:"Creative strategy, creator-led UGC production, paid social and performance optimisation for beauty brands."},
 "/how-we-work":{title:"How We Work | The Bloomlinx Campaign Process",description:"Explore the six-stage Bloomlinx process: research, identify, design, match, approach and activate."},
 "/creators":{title:"Creator Network for Beauty Brands | Bloomlinx",description:"Discover how Bloomlinx connects beauty brands with relevant creator voices and creator-led production."},
 "/contact":{title:"Contact Bloomlinx | Book a Discovery Call",description:"Tell Bloomlinx about your beauty brand, campaign goals and creator-led advertising needs."},
 "/privacy":{title:"Privacy Policy | Bloomlinx Agency",description:"Read how Bloomlinx handles information submitted through its website and campaign enquiry forms."},
 "/terms":{title:"Website Terms | Bloomlinx Agency",description:"Terms governing access to and use of the Bloomlinx Agency website."},
 "/404":{title:"Page Not Found | Bloomlinx Agency",description:"The page you requested could not be found. Explore Bloomlinx Agency."}
};
function HomePage(){
 const faq=[
 {question:"What does Bloomlinx do?",answer:"Bloomlinx is an independent beauty creative and performance advertising agency. We connect creative strategy, creator-led UGC production and paid social into one approach."},
 {question:"Which advertising formats do you work with?",answer:"Our paid social work focuses on TikTok Spark Ads and Meta Partnership Ads."},
 {question:"How does pricing work?",answer:"The agency fee is agreed separately according to the services and campaign scope. Creator compensation and paid media budgets are discussed separately for each engagement."},
 {question:"Is there a minimum engagement?",answer:"We do not publish a fixed minimum on the website. The appropriate scope depends on the brief and is discussed during the discovery process."},
 {question:"How long does a campaign take?",answer:"Timing depends on the scope, creator availability, production requirements and approval process. A proposed schedule is discussed after the brief is understood."},
 {question:"How are creators selected?",answer:"We consider the campaign objective, audience relevance, market, category, content quality and creative fit. Follower count is only one consideration."},
 {question:"Which markets does Bloomlinx work in?",answer:"Bloomlinx is built from Africa with an international outlook. Specific market availability is assessed against each campaign brief."},
 {question:"How is performance reported?",answer:"Reporting scope and measures are agreed before activation. Campaign reporting should reflect the objectives, media activity and available platform data."},
 {question:"Who owns the content and how can it be used?",answer:"Content usage, licensing, paid amplification permissions and duration must be agreed in writing for each campaign before publication or advertising."},
 {question:"How do TikTok Spark Ads and Meta Partnership Ads fit in?",answer:"They allow eligible creator content to be used in paid social placements, subject to creator authorisation, account permissions and the campaign's agreed usage terms."}
 ];
 const faqSchema={"@context":"https://schema.org","@type":"FAQPage","mainEntity":faq.map(item=>({"@type":"Question",name:item.question,acceptedAnswer:{"@type":"Answer",text:item.answer}}))};
 return <main id="main-content"><Hero/><About/><Approach/><Showcase/><PositioningSection/><Services/><CampaignStructureSection/><Creators/><ProofSection/><GlobalReach/><BestFitSection/><FAQ/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faqSchema)}}/></main>;
}
export default function App(){
 const path=window.location.pathname.replace(/\/+$/,"")||"/";
 const pages:Record<string,ComponentType>={"/about":AboutPage,"/studio":StudioPage,"/campaign-fit":StudioPage,"/services":ServicesPage,"/how-we-work":HowWeWorkPage,"/creators":CreatorsPage,"/contact":ContactPage,"/privacy":PrivacyPage,"/terms":TermsPage,"/404":NotFoundPage};
 const Page=pages[path];const known=path==="/"||Boolean(Page);const meta=pageMeta[path]||pageMeta["/404"];
 useEffect(()=>{
  document.title=meta.title;
  const setMeta=(name:string,content:string,attribute="name")=>{let el=document.head.querySelector<HTMLMetaElement>('meta['+attribute+'="'+name+'"]');if(!el){el=document.createElement("meta");el.setAttribute(attribute,name);document.head.appendChild(el);}el.content=content;};
  const production=window.location.hostname==="www.bloomlinxagency.com"||window.location.hostname==="bloomlinxagency.com";
  const site=import.meta.env.VITE_SITE_URL||"https://www.bloomlinxagency.com";
  const canonicalPath=path==="/studio"?"/campaign-fit":path;
  const canonical=new URL(path==="/404"||!known?"/":canonicalPath,site).toString();
  setMeta("description",meta.description);setMeta("robots",production&&known&&path!=="/404"?"index, follow":"noindex, nofollow");
  setMeta("og:type","website","property");setMeta("og:site_name","Bloomlinx Agency","property");setMeta("og:title",meta.title,"property");setMeta("og:description",meta.description,"property");setMeta("og:url",canonical,"property");setMeta("og:image",new URL("/og-image.svg",site).toString(),"property");
  setMeta("twitter:card","summary_large_image");setMeta("twitter:title",meta.title);setMeta("twitter:description",meta.description);setMeta("twitter:image",new URL("/og-image.svg",site).toString());
  let canonicalLink=document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');if(!canonicalLink){canonicalLink=document.createElement("link");canonicalLink.rel="canonical";document.head.appendChild(canonicalLink);}canonicalLink.href=canonical;
  const structured:Record<string,unknown>[]=[
   {"@context":"https://schema.org","@type":"Organization","name":"Bloomlinx Agency","url":site,"logo":new URL("/favicon.svg",site).toString(),"email":"partnerships@bloomlinxagency.com","sameAs":["https://www.tiktok.com/@bloomlinx.agency"],"contactPoint":[{"@type":"ContactPoint","contactType":"business partnerships","email":"partnerships@bloomlinxagency.com"},{"@type":"ContactPoint","contactType":"general enquiries","email":"contact@bloomlinxagency.com"}]},
   {"@context":"https://schema.org","@type":"WebSite","name":"Bloomlinx Agency","url":site}
  ];
  if(path==="/services")structured.push({"@context":"https://schema.org","@type":"Service","name":"Beauty creative and performance advertising","provider":{"@type":"Organization","name":"Bloomlinx Agency","url":site},"serviceType":["Creative strategy","Creator-led UGC production","TikTok Spark Ads","Meta Partnership Ads","Campaign optimisation"],"areaServed":["Africa","International markets"]});
  let schema=document.getElementById("bloomlinx-global-schema") as HTMLScriptElement|null;if(!schema){schema=document.createElement("script");schema.id="bloomlinx-global-schema";schema.type="application/ld+json";document.head.appendChild(schema);}schema.text=JSON.stringify(structured);
 },[path,meta.title,meta.description,known]);
 return <div className="min-h-screen bg-cream"><a href="#main-content" className="skip-link">Skip to content</a><Nav/>{path==="/"?<HomePage/>:Page?<Page/>:<NotFoundPage/>}<Footer/>{path!=="/contact"&&path!=="/campaign-fit"&&path!=="/studio"&&<StickyMobileCTA/>}<Analytics/></div>;
}
