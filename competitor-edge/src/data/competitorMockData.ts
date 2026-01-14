// Mock data generator for competitor analysis
// In a real app, this would come from an API

export interface Competitor {
  rank: number;
  name: string;
  marketShare: number;
  revenue: string;
  growth: number;
  metrics: {
    label: string;
    value: string | number;
    percentage: number;
  }[];
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
}

export interface CompetitorAnalysis {
  mainCompany: string;
  industry: string;
  competitors: Competitor[];
  marketTrends: string[];
}

// Sample competitor data for different industries
const industryData: Record<string, Competitor[]> = {
  technology: [
    {
      rank: 1,
      name: "Apple",
      marketShare: 28,
      revenue: "$394.3B",
      growth: 8.2,
      metrics: [
        { label: "R&D Spending", value: "$26.3B", percentage: 85 },
        { label: "Customer Loyalty", value: "92%", percentage: 92 },
        { label: "Brand Value", value: "$947B", percentage: 100 },
      ],
      strengths: ["Strong brand ecosystem", "Premium pricing power", "Loyal customer base"],
      weaknesses: ["High dependency on iPhone", "Limited AI advancements", "Premium pricing limits market"],
      opportunities: ["AR/VR market expansion", "India market growth", "Services revenue growth"],
    },
    {
      rank: 2,
      name: "Microsoft",
      marketShare: 24,
      revenue: "$211.9B",
      growth: 12.4,
      metrics: [
        { label: "R&D Spending", value: "$24.5B", percentage: 78 },
        { label: "Enterprise Share", value: "85%", percentage: 85 },
        { label: "Cloud Revenue", value: "$110B", percentage: 88 },
      ],
      strengths: ["Enterprise dominance", "Azure cloud growth", "AI integration (Copilot)"],
      weaknesses: ["Consumer market weakness", "Gaming profitability", "Mobile presence"],
      opportunities: ["AI-driven products", "Cloud expansion", "Workplace productivity tools"],
    },
    {
      rank: 3,
      name: "Google",
      marketShare: 18,
      revenue: "$307.4B",
      growth: 6.8,
      metrics: [
        { label: "R&D Spending", value: "$39.5B", percentage: 100 },
        { label: "Search Share", value: "91%", percentage: 91 },
        { label: "Ad Revenue", value: "$237B", percentage: 75 },
      ],
      strengths: ["Search monopoly", "AI/ML leadership", "YouTube dominance"],
      weaknesses: ["Ad revenue dependency", "Privacy concerns", "Enterprise competition"],
      opportunities: ["Cloud growth", "AI products monetization", "Healthcare tech"],
    },
    {
      rank: 4,
      name: "Amazon",
      marketShare: 15,
      revenue: "$574.8B",
      growth: 11.8,
      metrics: [
        { label: "R&D Spending", value: "$73.2B", percentage: 95 },
        { label: "E-commerce Share", value: "38%", percentage: 38 },
        { label: "AWS Revenue", value: "$90.8B", percentage: 72 },
      ],
      strengths: ["AWS market leader", "E-commerce scale", "Prime ecosystem"],
      weaknesses: ["Low profit margins", "Labor issues", "Antitrust scrutiny"],
      opportunities: ["Healthcare expansion", "Advertising growth", "International markets"],
    },
    {
      rank: 5,
      name: "Meta",
      marketShare: 10,
      revenue: "$134.9B",
      growth: 15.7,
      metrics: [
        { label: "R&D Spending", value: "$35.3B", percentage: 90 },
        { label: "User Base", value: "3.9B", percentage: 78 },
        { label: "Ad Efficiency", value: "High", percentage: 82 },
      ],
      strengths: ["Social media dominance", "Ad targeting", "Metaverse investment"],
      weaknesses: ["Privacy reputation", "Young user decline", "VR adoption slow"],
      opportunities: ["Reels growth", "Business messaging", "VR/AR mainstream"],
    },
  ],
  automotive: [
    {
      rank: 1,
      name: "Toyota",
      marketShare: 12.5,
      revenue: "$274.5B",
      growth: 4.2,
      metrics: [
        { label: "Production Capacity", value: "10.5M", percentage: 100 },
        { label: "EV Investment", value: "$35B", percentage: 65 },
        { label: "Quality Rating", value: "94%", percentage: 94 },
      ],
      strengths: ["Reliability reputation", "Hybrid technology leader", "Global manufacturing"],
      weaknesses: ["Slow EV adoption", "Design conservatism", "Software capabilities"],
      opportunities: ["Solid-state batteries", "Hydrogen fuel cells", "Emerging markets"],
    },
    {
      rank: 2,
      name: "Tesla",
      marketShare: 8.2,
      revenue: "$96.8B",
      growth: 18.8,
      metrics: [
        { label: "EV Market Share", value: "18.4%", percentage: 92 },
        { label: "Supercharger Network", value: "50K+", percentage: 100 },
        { label: "Software Revenue", value: "$1.2B", percentage: 60 },
      ],
      strengths: ["EV technology leader", "Brand recognition", "Vertical integration"],
      weaknesses: ["Quality concerns", "High prices", "CEO controversy"],
      opportunities: ["Energy storage", "Robotaxi service", "International expansion"],
    },
    {
      rank: 3,
      name: "Volkswagen",
      marketShare: 11.8,
      revenue: "$322.3B",
      growth: 2.1,
      metrics: [
        { label: "Production Capacity", value: "9.2M", percentage: 88 },
        { label: "EV Investment", value: "$180B", percentage: 100 },
        { label: "Brand Portfolio", value: "12", percentage: 80 },
      ],
      strengths: ["Brand portfolio diversity", "European dominance", "EV commitment"],
      weaknesses: ["Dieselgate legacy", "Software issues", "China dependency"],
      opportunities: ["ID series growth", "Battery production", "Luxury EV market"],
    },
    {
      rank: 4,
      name: "Ford",
      marketShare: 5.8,
      revenue: "$176.2B",
      growth: -1.2,
      metrics: [
        { label: "F-Series Sales", value: "760K", percentage: 95 },
        { label: "EV Investment", value: "$50B", percentage: 72 },
        { label: "Fleet Sales", value: "$28B", percentage: 70 },
      ],
      strengths: ["Truck dominance", "Commercial fleet", "American brand loyalty"],
      weaknesses: ["Sedan exit", "Quality recalls", "EV profitability"],
      opportunities: ["F-150 Lightning", "Commercial EVs", "Software services"],
    },
    {
      rank: 5,
      name: "BYD",
      marketShare: 6.4,
      revenue: "$85.2B",
      growth: 42.8,
      metrics: [
        { label: "EV Sales", value: "3M+", percentage: 100 },
        { label: "Battery Production", value: "Top 3", percentage: 90 },
        { label: "Price Competitiveness", value: "High", percentage: 88 },
      ],
      strengths: ["Battery vertical integration", "Price competitiveness", "Rapid innovation"],
      weaknesses: ["Brand perception outside China", "Quality consistency", "Service network"],
      opportunities: ["Global expansion", "Energy storage", "Semiconductor production"],
    },
  ],
  ecommerce: [
    {
      rank: 1,
      name: "Amazon",
      marketShare: 37.8,
      revenue: "$514B",
      growth: 9.4,
      metrics: [
        { label: "Prime Members", value: "200M+", percentage: 100 },
        { label: "Fulfillment Centers", value: "1,100+", percentage: 100 },
        { label: "Same-day Delivery", value: "72%", percentage: 72 },
      ],
      strengths: ["Logistics infrastructure", "Prime ecosystem", "AWS synergy"],
      weaknesses: ["Profit margins", "Counterfeit issues", "Labor relations"],
      opportunities: ["Healthcare", "Grocery expansion", "Ad revenue growth"],
    },
    {
      rank: 2,
      name: "Walmart",
      marketShare: 6.3,
      revenue: "$648B",
      growth: 5.1,
      metrics: [
        { label: "Store Locations", value: "10,500+", percentage: 100 },
        { label: "Online Growth", value: "12%", percentage: 48 },
        { label: "Grocery Share", value: "25%", percentage: 85 },
      ],
      strengths: ["Physical store network", "Grocery leadership", "Price competitiveness"],
      weaknesses: ["E-commerce profitability", "Tech perception", "Urban presence"],
      opportunities: ["Walmart+ growth", "Healthcare clinics", "Advertising platform"],
    },
    {
      rank: 3,
      name: "Alibaba",
      marketShare: 5.2,
      revenue: "$126.5B",
      growth: -2.8,
      metrics: [
        { label: "Active Buyers", value: "900M+", percentage: 90 },
        { label: "Cloud Revenue", value: "$12B", percentage: 48 },
        { label: "Cross-border", value: "Growing", percentage: 55 },
      ],
      strengths: ["China dominance", "Ecosystem diversity", "Payment integration"],
      weaknesses: ["Regulatory pressure", "Competition (JD, PDD)", "International growth"],
      opportunities: ["Cloud expansion", "Southeast Asia", "Logistics investment"],
    },
    {
      rank: 4,
      name: "Shopify",
      marketShare: 4.1,
      revenue: "$7.1B",
      growth: 21.3,
      metrics: [
        { label: "Merchants", value: "4.4M+", percentage: 88 },
        { label: "GMV", value: "$235B", percentage: 70 },
        { label: "International", value: "45%", percentage: 45 },
      ],
      strengths: ["Merchant empowerment", "Easy setup", "App ecosystem"],
      weaknesses: ["Enterprise competition", "Fulfillment costs", "Revenue concentration"],
      opportunities: ["B2B commerce", "Checkout everywhere", "Fulfillment network"],
    },
    {
      rank: 5,
      name: "eBay",
      marketShare: 3.0,
      revenue: "$10.1B",
      growth: 1.2,
      metrics: [
        { label: "Active Buyers", value: "132M", percentage: 52 },
        { label: "Authenticated Sales", value: "$2B+", percentage: 40 },
        { label: "Seller Satisfaction", value: "78%", percentage: 78 },
      ],
      strengths: ["C2C marketplace", "Authentication program", "Collectibles niche"],
      weaknesses: ["Declining relevance", "Seller fees criticism", "Brand perception"],
      opportunities: ["Luxury authentication", "Refurbished electronics", "Vertical focus"],
    },
  ],
};

export function generateCompetitorAnalysis(companyName: string): CompetitorAnalysis {
  // Determine industry based on company name (simplified logic)
  let industry = "technology";
  const techCompanies = ["apple", "microsoft", "google", "amazon", "meta", "facebook", "nvidia", "intel", "oracle", "salesforce"];
  const autoCompanies = ["toyota", "tesla", "volkswagen", "ford", "byd", "gm", "honda", "bmw", "mercedes", "hyundai"];
  const ecommerceCompanies = ["amazon", "walmart", "alibaba", "shopify", "ebay", "etsy", "wayfair"];

  const lowerName = companyName.toLowerCase();
  
  if (autoCompanies.some(c => lowerName.includes(c))) {
    industry = "automotive";
  } else if (ecommerceCompanies.some(c => lowerName.includes(c))) {
    industry = "ecommerce";
  }

  let competitors = [...industryData[industry]];
  
  // If the searched company is in our data, make it the main company
  const existingIndex = competitors.findIndex(c => 
    c.name.toLowerCase().includes(lowerName) || lowerName.includes(c.name.toLowerCase())
  );
  
  if (existingIndex === -1) {
    // Add the searched company as a new competitor
    const newCompany: Competitor = {
      rank: 3,
      name: companyName,
      marketShare: Math.floor(Math.random() * 15) + 5,
      revenue: `$${(Math.random() * 100 + 10).toFixed(1)}B`,
      growth: Math.floor(Math.random() * 30) - 5,
      metrics: [
        { label: "Market Presence", value: "Growing", percentage: Math.floor(Math.random() * 40) + 40 },
        { label: "Innovation Index", value: "Moderate", percentage: Math.floor(Math.random() * 30) + 50 },
        { label: "Customer Satisfaction", value: "78%", percentage: 78 },
      ],
      strengths: ["Emerging market player", "Innovative approach", "Growth potential"],
      weaknesses: ["Limited market share", "Brand recognition", "Scale challenges"],
      opportunities: ["Market expansion", "Strategic partnerships", "Technology adoption"],
    };
    competitors.splice(2, 0, newCompany);
    competitors = competitors.slice(0, 5);
    // Re-rank
    competitors.forEach((c, i) => c.rank = i + 1);
  }

  return {
    mainCompany: companyName,
    industry: industry.charAt(0).toUpperCase() + industry.slice(1),
    competitors,
    marketTrends: [
      "AI integration accelerating across all segments",
      "Sustainability becoming key differentiator",
      "Digital transformation driving competition",
      "Supply chain resilience as priority",
      "Customer experience focus intensifying",
    ],
  };
}
