import { createHash } from "node:crypto";
type Request={method?:string;headers?:Record<string,string|string[]|undefined>;body?:unknown};
type Response={setHeader(name:string,value:string):void;status(code:number):Response;json(body:unknown):void};
type Payload={name?:unknown;email?:unknown;company?:unknown;website?:unknown;category?:unknown;goal?:unknown;platforms?:unknown;budget?:unknown;monthlyBudget?:unknown;timeline?:unknown;market?:unknown;message?:unknown;source?:unknown;companyFax?:unknown};
const categories=["Skincare","Makeup","Haircare","Fragrance","Wellness","Other"];
const allowedPlatforms=["TikTok Spark Ads","Meta Partnership Ads","Open to recommendations"];
const allowedGoals=["Build brand awareness","Launch a product","Educate audiences","Drive product consideration","Create reusable UGC","Create reusable creator content","Explore a new market","Other"];
const allowedBudgets=["Under US$1,000","US$1,000–US$5,000","US$5,000–US$15,000","US$15,000+","Still being scoped","Budget in another currency"];
const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const clean=(v:unknown,max=3000)=>typeof v==="string"?v.trim().slice(0,max):"";
const escapeHtml=(value:string)=>{const entities:Record<string,string>={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};return value.replace(/[&<>"']/g,char=>entities[char]||char);};
async function allowRequest(ip:string){
 const max=Number(process.env.RATE_LIMIT_MAX||5);const seconds=Number(process.env.RATE_LIMIT_WINDOW_SECONDS||600);
 const url=process.env.UPSTASH_REDIS_REST_URL;const token=process.env.UPSTASH_REDIS_REST_TOKEN;
 if(!url||!token)throw new Error("Shared rate limiter is not configured");
 const key="bloomlinx:contact:"+createHash("sha256").update(ip).digest("hex");
 const base=url.replace(/\/$/,"");const headers={Authorization:"Bearer "+token};
 const increment=await fetch(base+"/incr/"+encodeURIComponent(key),{headers});
 if(!increment.ok)throw new Error("Rate limiter unavailable");
 const data=await increment.json() as {result:number};
 if(data.result===1){const expiry=await fetch(base+"/expire/"+encodeURIComponent(key)+"/"+seconds,{headers});if(!expiry.ok)throw new Error("Rate limiter expiry failed");}
 return data.result<=max;
}
export default async function handler(req:Request,res:Response){
 res.setHeader("Cache-Control","no-store");if(req.method!=="POST"){res.setHeader("Allow","POST");res.status(405).json({error:"Method not allowed"});return;}
 let body:Payload;try{body=(typeof req.body==="string"?JSON.parse(req.body):req.body||{}) as Payload;}catch{res.status(400).json({error:"Invalid request body"});return;}
 if(clean(body.companyFax,200)){res.status(200).json({ok:true});return;}
 const name=clean(body.name,120);const email=clean(body.email,254).toLowerCase();const company=clean(body.company,160);const website=clean(body.website,500);const category=clean(body.category,80);const goal=clean(body.goal,300);
 const platforms=Array.isArray(body.platforms)?body.platforms.filter((x):x is string=>typeof x==="string").slice(0,5):[];
 const budget=clean(body.monthlyBudget||body.budget,100);const timeline=clean(body.timeline,100);const market=clean(body.market,160);const message=clean(body.message,5000);const source=clean(body.source,60)||"contact";
 if(!name||!email||!company||!category||!goal||!budget||!message||!platforms.length){res.status(400).json({error:"Please complete all required fields and choose at least one platform."});return;}
 if(!emailPattern.test(email)){res.status(400).json({error:"Enter a valid work email address."});return;}
 if(!categories.includes(category)){res.status(400).json({error:"Choose a valid brand category."});return;}
 if(!allowedGoals.includes(goal)){res.status(400).json({error:"Choose a valid campaign goal."});return;}
 if(!allowedBudgets.includes(budget)){res.status(400).json({error:"Choose a valid budget range."});return;}
 if(platforms.some(item=>!allowedPlatforms.includes(item))){res.status(400).json({error:"Choose valid advertising platforms."});return;}
 if(source==="campaign-fit"&&(!timeline||!market)){res.status(400).json({error:"Add the campaign timeline and target market."});return;}
 if(website){try{const parsed=new URL(website);if(!["http:","https:"].includes(parsed.protocol))throw new Error();}catch{res.status(400).json({error:"Enter a valid website URL, including https://."});return;}}
 const forwarded=req.headers?.["x-forwarded-for"];const ip=typeof forwarded==="string"?forwarded.split(",")[0].trim():typeof req.headers?.["x-real-ip"]==="string"?req.headers["x-real-ip"] as string:"unknown";
 try{if(!await allowRequest(ip)){res.status(429).json({error:"Too many enquiries from this connection. Please wait before trying again."});return;}}catch{res.status(503).json({error:"The enquiry service is temporarily unavailable. Please email partnerships@bloomlinxagency.com."});return;}
 const apiKey=process.env.RESEND_API_KEY;const from=process.env.EMAIL_FROM;const to=process.env.EMAIL_TO||"partnerships@bloomlinxagency.com";
 if(!apiKey||!from){res.status(503).json({error:"The enquiry form is not fully configured yet. Please email partnerships@bloomlinxagency.com."});return;}
 const rows=[["Name",name],["Work email",email],["Brand/company",company],["Website",website||"Not provided"],["Category",category],["Goal",goal],["Platforms",platforms.join(", ")],["Budget",budget],["Timeline",timeline||"Not provided"],["Market",market||"Not provided"],["Source",source],["Message",message]];
 const html="<h2>New Bloomlinx website enquiry</h2><table>"+rows.map(([label,value])=>"<tr><th align='left' valign='top' style='padding:8px;border-bottom:1px solid #ddd'>"+escapeHtml(label)+"</th><td style='padding:8px;border-bottom:1px solid #ddd;white-space:pre-wrap'>"+escapeHtml(value)+"</td></tr>").join("")+"</table>";
 try{const response=await fetch("https://api.resend.com/emails",{method:"POST",headers:{"Authorization":"Bearer "+apiKey,"Content-Type":"application/json"},body:JSON.stringify({from,to:[to],reply_to:email,subject:"Bloomlinx enquiry — "+company,html})});if(!response.ok){res.status(502).json({error:"We could not send your enquiry just now. Please try again or email partnerships@bloomlinxagency.com."});return;}res.status(200).json({ok:true});}catch{res.status(502).json({error:"We could not send your enquiry just now. Please try again or email partnerships@bloomlinxagency.com."});}
}
