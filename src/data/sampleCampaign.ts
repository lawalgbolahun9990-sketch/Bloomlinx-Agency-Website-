// Replace this illustrative data with verified campaign information when available.
export const sampleCampaignData = {
  brand: "Example Skincare Co.",
  product: "Vitamin C serum launch",
  markets: ["Nigeria", "UK"],
  goal: "Drive first purchases for a new serum",
  audience: "Skincare-conscious adults aged 22–35",
  budgetBand: "Illustrative budget: £3,000–£5,000",
  creators: [
    { name: "Amara O.", niche: "Skincare routines", platforms: ["TikTok", "Instagram"], market: "Nigeria" },
    { name: "Zainab K.", niche: "Ingredient education", platforms: ["TikTok"], market: "Nigeria" },
    { name: "Tomi A.", niche: "Beauty & lifestyle", platforms: ["Instagram", "TikTok"], market: "Nigeria" },
    { name: "Maya R.", niche: "Sensitive skin", platforms: ["TikTok", "Instagram"], market: "UK" },
    { name: "Ellie W.", niche: "Everyday skincare", platforms: ["Instagram"], market: "UK" },
    { name: "Nia B.", niche: "Glow routines", platforms: ["TikTok", "Instagram"], market: "UK" },
  ],
  videos: [
    { hook: "Morning routine", detail: "A simple first step to a brighter-looking routine", tone: "from-[#D9B68E] to-[#8B634B]" },
    { hook: "Texture close-up", detail: "A closer look at the serum's lightweight texture", tone: "from-[#B8C7A8] to-[#6D8060]" },
    { hook: "Before and after glow", detail: "A routine-led progress story, with no guaranteed outcome", tone: "from-[#E8C9B9] to-[#A36D62]" },
  ],
  metrics: [
    { label: "Reach", value: "184K", note: "illustrative accounts reached" },
    { label: "CTR", value: "1.8%", note: "illustrative click-through rate" },
    { label: "Cost per purchase", value: "£8.40", note: "illustrative cost" },
    { label: "ROAS", value: "2.4×", note: "illustrative return on ad spend" },
  ],
  chart: {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
    organic: [12, 18, 22, 25],
    boosted: [12, 28, 49, 72],
  },
} as const;
