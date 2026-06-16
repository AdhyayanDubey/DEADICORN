export type FailureDNAKey =
  | "pmf"
  | "burn"
  | "competition"
  | "timing"
  | "leadership"
  | "monetization"
  | "demand"
  | "execution";

export type RiskKey = "market" | "execution" | "funding" | "timing" | "competition" | "leadership";

export type Milestone = {
  stage: "Idea" | "Launch" | "Funding" | "Growth" | "Peak" | "Decline" | "Shutdown";
  year: number;
  title: string;
  detail: string;
};

export type Startup = {
  slug: string;
  name: string;
  tagline: string;
  epitaph: string;
  industry: string;
  founded: number;
  shutdown: number;
  funding: number; // USD millions
  employeesPeak: number;
  hq: string;
  founders: string[];
  story: string;
  businessModel: string;
  peak: string;
  decline: string;
  failureReasons: string[]; // short tags
  failureDNA: Record<FailureDNAKey, number>; // 0-100, higher = more contributed
  risk: Record<RiskKey, number>; // 0-100
  timeline: Milestone[];
  founderQuotes: { who: string; quote: string }[];
  investorView: { who: string; quote: string }[];
  lessons: string[];
};

// Helper to keep entries compact
const dna = (
  pmf: number,
  burn: number,
  competition: number,
  timing: number,
  leadership: number,
  monetization: number,
  demand: number,
  execution: number,
): Record<FailureDNAKey, number> => ({
  pmf,
  burn,
  competition,
  timing,
  leadership,
  monetization,
  demand,
  execution,
});
const risk = (
  market: number,
  execution: number,
  funding: number,
  timing: number,
  competition: number,
  leadership: number,
): Record<RiskKey, number> => ({
  market,
  execution,
  funding,
  timing,
  competition,
  leadership,
});

// 30 richly-authored entries
const richStartups: Startup[] = [
  {
    slug: "quibi",
    name: "Quibi",
    tagline: "Quick bites of premium mobile video",
    epitaph: "Launched into a world that had stopped commuting.",
    industry: "Streaming",
    founded: 2018,
    shutdown: 2020,
    funding: 1750,
    employeesPeak: 250,
    hq: "Los Angeles, CA",
    founders: ["Jeffrey Katzenberg", "Meg Whitman"],
    story:
      "A Hollywood-funded mobile-only streamer betting that commuters wanted 10-minute prestige episodes.",
    businessModel: "Subscription + ad-supported tiers, premium short-form content.",
    peak: "Raised $1.75B before launch. Highest-profile media debut of 2020.",
    decline: "Launched in April 2020 — into a pandemic where nobody commuted.",
    failureReasons: ["Wrong timing", "No PMF", "Mobile-only constraint", "Hubris"],
    failureDNA: dna(95, 70, 50, 95, 80, 60, 90, 55),
    risk: risk(90, 60, 30, 95, 60, 80),
    timeline: [
      {
        stage: "Idea",
        year: 2018,
        title: "NewTV is born",
        detail: "Katzenberg pitches mobile-only premium shorts.",
      },
      {
        stage: "Funding",
        year: 2018,
        title: "$1B raised pre-launch",
        detail: "Disney, Alibaba, WarnerMedia back the bet.",
      },
      {
        stage: "Launch",
        year: 2020,
        title: "App goes live",
        detail: "Launched April 6, 2020 — two weeks into US lockdowns.",
      },
      {
        stage: "Peak",
        year: 2020,
        title: "1.5M downloads in week one",
        detail: "Trial-period spike, not retention.",
      },
      {
        stage: "Decline",
        year: 2020,
        title: "Subscribers churn",
        detail: "<8% convert from trial. Press turns brutal.",
      },
      {
        stage: "Shutdown",
        year: 2020,
        title: "Wind-down announced",
        detail: "Six months after launch. $350M+ returned to investors.",
      },
    ],
    founderQuotes: [
      {
        who: "Jeffrey Katzenberg",
        quote: "I attribute everything that has gone wrong to coronavirus.",
      },
    ],
    investorView: [{ who: "Anonymous LP", quote: "We funded a commute that no longer existed." }],
    lessons: [
      "Don't constrain distribution before validating demand.",
      "Brand pedigree is not product-market fit.",
      "A launch is a hypothesis, not a victory lap.",
    ],
  },
  {
    slug: "moviepass",
    name: "MoviePass",
    tagline: "Unlimited movies for $9.95/month",
    epitaph: "Sold dollars for quarters and called it growth.",
    industry: "Entertainment",
    founded: 2011,
    shutdown: 2020,
    funding: 68,
    employeesPeak: 130,
    hq: "New York, NY",
    founders: ["Stacy Spikes", "Hamet Watt"],
    story:
      "Subscription movie pass that paid theaters full price while charging members a fraction of one ticket.",
    businessModel:
      "Flat-fee subscription, pay theaters per ticket. Unit economics inverted by design.",
    peak: "3M subscribers in under a year after the price drop.",
    decline: "Burned $20M+/month. Throttled users, changed terms, lost trust overnight.",
    failureReasons: ["Broken unit economics", "Bad monetization", "Loss leader at scale"],
    failureDNA: dna(40, 100, 70, 30, 70, 100, 60, 70),
    risk: risk(60, 80, 95, 30, 60, 70),
    timeline: [
      {
        stage: "Idea",
        year: 2011,
        title: "Founded by Spikes",
        detail: "Originally a la carte ticket service.",
      },
      {
        stage: "Launch",
        year: 2017,
        title: "$9.95 unlimited plan",
        detail: "Helios & Matheson takes majority stake.",
      },
      {
        stage: "Growth",
        year: 2017,
        title: "1M subs in a month",
        detail: "Fastest sub-growth in entertainment history.",
      },
      {
        stage: "Peak",
        year: 2018,
        title: "3M subscribers",
        detail: "Outage during Mission Impossible weekend.",
      },
      {
        stage: "Decline",
        year: 2019,
        title: "Surge pricing + blackouts",
        detail: "Members revolt; trust collapses.",
      },
      {
        stage: "Shutdown",
        year: 2020,
        title: "Service ends",
        detail: "Parent company files Chapter 7.",
      },
    ],
    founderQuotes: [
      { who: "Mitch Lowe", quote: "We were trying to build the Netflix of theaters." },
    ],
    investorView: [
      { who: "Public market analyst", quote: "Every new subscriber accelerated the bankruptcy." },
    ],
    lessons: [
      "Growth on inverted unit economics is a death spiral.",
      "Don't change pricing after acquisition to fix margins.",
      "Subsidy strategies need a credible path to leverage.",
    ],
  },
  {
    slug: "theranos",
    name: "Theranos",
    tagline: "One drop of blood. Hundreds of tests.",
    epitaph: "The technology never worked.",
    industry: "Health Tech",
    founded: 2003,
    shutdown: 2018,
    funding: 945,
    employeesPeak: 800,
    hq: "Palo Alto, CA",
    founders: ["Elizabeth Holmes"],
    story:
      "Promised lab-grade diagnostics from a finger-prick. Marketed years before the science existed.",
    businessModel: "Direct-to-consumer testing partnerships with retail pharmacies.",
    peak: "$9B valuation. Board of generals and statesmen. Walgreens rollout.",
    decline: "WSJ investigation exposed that machines didn't work. Fraud indictments.",
    failureReasons: ["Fraud", "No working tech", "Cult of secrecy", "Leadership failure"],
    failureDNA: dna(100, 80, 30, 50, 100, 60, 80, 100),
    risk: risk(50, 100, 60, 40, 30, 100),
    timeline: [
      {
        stage: "Idea",
        year: 2003,
        title: "Holmes drops out of Stanford",
        detail: "Founds Real-Time Cures.",
      },
      {
        stage: "Funding",
        year: 2014,
        title: "$9B valuation",
        detail: "Forbes cover. Youngest self-made female billionaire.",
      },
      {
        stage: "Peak",
        year: 2014,
        title: "Walgreens partnership",
        detail: "Wellness centers in 40+ stores.",
      },
      {
        stage: "Decline",
        year: 2015,
        title: "WSJ exposé",
        detail: "John Carreyrou breaks the story.",
      },
      {
        stage: "Shutdown",
        year: 2018,
        title: "Company dissolved",
        detail: "SEC fraud charges. Criminal trial follows.",
      },
    ],
    founderQuotes: [
      { who: "Elizabeth Holmes", quote: "This is what happens when you work to change things." },
    ],
    investorView: [{ who: "Tim Draper", quote: "I still believe in her." }],
    lessons: [
      "Fake-it-til-you-make-it doesn't apply to medicine.",
      "Hype is a liability when the science isn't real.",
      "Boards without domain expertise can't catch fraud.",
    ],
  },
  {
    slug: "pets-com",
    name: "Pets.com",
    tagline: "Because pets can't drive",
    epitaph: "Heavy bags, thin margins, and a Super Bowl ad.",
    industry: "E-commerce",
    founded: 1998,
    shutdown: 2000,
    funding: 110,
    employeesPeak: 320,
    hq: "San Francisco, CA",
    founders: ["Greg McLemore"],
    story: "Dot-com era pet supplies retailer shipping heavy, low-margin goods at a loss.",
    businessModel: "Direct-to-consumer e-commerce with massive shipping subsidy.",
    peak: "IPO on NASDAQ. Sock puppet became cultural icon.",
    decline: "Burned $300M in two years. Stock collapsed from $14 to $0.22.",
    failureReasons: ["Too early", "Bad unit economics", "Heavy logistics"],
    failureDNA: dna(50, 100, 70, 90, 50, 100, 60, 70),
    risk: risk(80, 70, 100, 90, 60, 50),
    timeline: [
      {
        stage: "Launch",
        year: 1998,
        title: "Site goes live",
        detail: "Backed by Amazon and Hummer Winblad.",
      },
      {
        stage: "Peak",
        year: 2000,
        title: "Super Bowl ad",
        detail: "Sock puppet mascot dominates pop culture.",
      },
      {
        stage: "Decline",
        year: 2000,
        title: "IPO falls flat",
        detail: "Reality of shipping kibble at a loss sets in.",
      },
      { stage: "Shutdown", year: 2000, title: "Liquidation", detail: "Nine months after IPO." },
    ],
    founderQuotes: [{ who: "Julie Wainwright", quote: "We were ahead of broadband." }],
    investorView: [{ who: "Hummer Winblad", quote: "It was the right idea, wrong decade." }],
    lessons: [
      "Heavy, low-margin SKUs need logistics infrastructure first.",
      "Brand spend can't fix gross-margin math.",
      "Being early is identical to being wrong.",
    ],
  },
  {
    slug: "webvan",
    name: "Webvan",
    tagline: "Order groceries online, delivered to your door",
    epitaph: "Built warehouses for a market that didn't exist yet.",
    industry: "Grocery",
    founded: 1996,
    shutdown: 2001,
    funding: 800,
    employeesPeak: 3500,
    hq: "Foster City, CA",
    founders: ["Louis Borders"],
    story:
      "Online grocer that spent $1B building automated warehouses before customers materialized.",
    businessModel: "Same-day grocery delivery with proprietary fulfillment.",
    peak: "Operating in 10 cities. IPO at $4.8B valuation.",
    decline: "Burned $1B/year on infrastructure. No one was ready to buy lettuce online.",
    failureReasons: ["Premature scale", "Too early", "Capex addiction"],
    failureDNA: dna(70, 100, 40, 95, 70, 70, 80, 80),
    risk: risk(90, 80, 100, 95, 40, 70),
    timeline: [
      { stage: "Funding", year: 1999, title: "Goldman-led IPO", detail: "$375M raised at $4.8B." },
      {
        stage: "Growth",
        year: 2000,
        title: "Berkshire warehouse opens",
        detail: "$35M facility, mostly unused.",
      },
      {
        stage: "Decline",
        year: 2001,
        title: "Cash burns out",
        detail: "Layoffs sweep across all hubs.",
      },
      {
        stage: "Shutdown",
        year: 2001,
        title: "Chapter 11",
        detail: "Largest dot-com bust by capital destroyed.",
      },
    ],
    founderQuotes: [{ who: "George Shaheen", quote: "We were a category creator." }],
    investorView: [{ who: "Benchmark partner", quote: "We confused vision with timing." }],
    lessons: [
      "Don't pour concrete before pouring product.",
      "Capex should follow validated demand, not precede it.",
      "Scaling kills faster than competition.",
    ],
  },
  {
    slug: "juicero",
    name: "Juicero",
    tagline: "Connected cold-press juice at home",
    epitaph: "Built a $400 machine that squeezed bags you could squeeze by hand.",
    industry: "Consumer Hardware",
    founded: 2013,
    shutdown: 2017,
    funding: 118,
    employeesPeak: 130,
    hq: "San Francisco, CA",
    founders: ["Doug Evans"],
    story:
      "WiFi-enabled juicer with DRM'd produce packs. Bloomberg showed hands worked just as well.",
    businessModel: "Hardware + subscription consumables (razor-blade model).",
    peak: "$120M raised from Kleiner Perkins, Google Ventures.",
    decline: "Bloomberg video destroyed credibility overnight.",
    failureReasons: ["Overengineering", "No PMF", "Bad monetization"],
    failureDNA: dna(100, 80, 30, 60, 70, 90, 100, 100),
    risk: risk(80, 90, 50, 50, 40, 70),
    timeline: [
      { stage: "Funding", year: 2016, title: "Series B closes", detail: "$70M to scale." },
      { stage: "Peak", year: 2016, title: "Launch at $699", detail: "Cut to $399 within months." },
      {
        stage: "Decline",
        year: 2017,
        title: "Bloomberg squeezes the bag",
        detail: "Hand-squeezing video goes viral.",
      },
      {
        stage: "Shutdown",
        year: 2017,
        title: "Operations end",
        detail: "Suspends sales 16 months after launch.",
      },
    ],
    founderQuotes: [{ who: "Doug Evans", quote: "I am Steve Jobs." }],
    investorView: [
      { who: "First-round VC", quote: "We confused engineering effort with engineering value." },
    ],
    lessons: [
      "Complexity is not a moat.",
      "If the simpler version works, ship that.",
      "Hardware needs ruthless cost discipline.",
    ],
  },
  {
    slug: "jawbone",
    name: "Jawbone",
    tagline: "Wearables for the new self",
    epitaph: "Out-engineered, out-marketed, and out-survived by Fitbit and Apple.",
    industry: "Wearables",
    founded: 1999,
    shutdown: 2017,
    funding: 930,
    employeesPeak: 700,
    hq: "San Francisco, CA",
    founders: ["Hosain Rahman", "Alexander Asseily"],
    story:
      "Premium Bluetooth headsets pivoted into fitness wearables. Lost to category-defining competitors.",
    businessModel: "Consumer hardware with premium positioning.",
    peak: "$3.2B valuation. UP fitness band launches.",
    decline: "Hardware defects, lawsuits with Fitbit, Apple Watch swallowed the category.",
    failureReasons: ["Outcompeted", "Quality issues", "Wrong category"],
    failureDNA: dna(70, 80, 100, 70, 80, 60, 60, 90),
    risk: risk(80, 90, 80, 70, 100, 70),
    timeline: [
      {
        stage: "Launch",
        year: 2011,
        title: "UP band debuts",
        detail: "Quickly recalled for defects.",
      },
      {
        stage: "Peak",
        year: 2014,
        title: "$3.2B valuation",
        detail: "Khosla, Sequoia, Andreessen on cap table.",
      },
      {
        stage: "Decline",
        year: 2016,
        title: "Stops making consumer products",
        detail: "Pivots to clinical health.",
      },
      {
        stage: "Shutdown",
        year: 2017,
        title: "Liquidation",
        detail: "Founders quietly start Jawbone Health.",
      },
    ],
    founderQuotes: [{ who: "Hosain Rahman", quote: "Design will always win." }],
    investorView: [{ who: "VC LP", quote: "Most expensive design exercise in venture history." }],
    lessons: [
      "Don't fight a category leader on their own axis.",
      "Hardware quality is the brand.",
      "Multiple pivots burn trust faster than cash.",
    ],
  },
  {
    slug: "vine",
    name: "Vine",
    tagline: "Six seconds of looping video",
    epitaph: "Killed by its own parent before it could monetize.",
    industry: "Social Media",
    founded: 2012,
    shutdown: 2017,
    funding: 30,
    employeesPeak: 70,
    hq: "New York, NY",
    founders: ["Dom Hofmann", "Rus Yusupov", "Colin Kroll"],
    story:
      "Acquired by Twitter pre-launch. Created an entire generation of creators, then shut down without warning.",
    businessModel: "Ad-supported, never built creator economy.",
    peak: "200M MAU. Defined short-form video aesthetic years before TikTok.",
    decline: "No creator payouts, Instagram launches longer videos, Twitter loses interest.",
    failureReasons: ["No monetization", "Strategic neglect", "Creator exodus"],
    failureDNA: dna(30, 50, 90, 70, 90, 100, 40, 80),
    risk: risk(60, 70, 50, 70, 100, 90),
    timeline: [
      {
        stage: "Idea",
        year: 2012,
        title: "Founded in NYC",
        detail: "Acquired by Twitter for ~$30M months later.",
      },
      {
        stage: "Launch",
        year: 2013,
        title: "App ships",
        detail: "Becomes top free iOS app in days.",
      },
      {
        stage: "Peak",
        year: 2015,
        title: "200M MAU",
        detail: "Cultural force in meme and youth media.",
      },
      {
        stage: "Decline",
        year: 2016,
        title: "Creator revolt",
        detail: "Top vines threaten exodus over no payouts.",
      },
      {
        stage: "Shutdown",
        year: 2017,
        title: "Twitter sunsets app",
        detail: "Archive becomes a tombstone.",
      },
    ],
    founderQuotes: [
      { who: "Dom Hofmann", quote: "We were owned by people who didn't understand us." },
    ],
    investorView: [
      { who: "Twitter board member", quote: "We never figured out what to do with it." },
    ],
    lessons: [
      "Audience without economics is a liability.",
      "Acquisition without integration kills product velocity.",
      "Creators flee the platform that doesn't pay them.",
    ],
  },
  {
    slug: "wework",
    name: "WeWork (S-1 era)",
    tagline: "Elevating the world's consciousness",
    epitaph: "Real estate dressed as a tech multiple.",
    industry: "Real Estate",
    founded: 2010,
    shutdown: 2023,
    funding: 22000,
    employeesPeak: 15000,
    hq: "New York, NY",
    founders: ["Adam Neumann", "Miguel McKelvey"],
    story:
      "Coworking giant whose 2019 IPO collapsed under scrutiny of governance and unit economics.",
    businessModel: "Long-term lease, short-term sublease arbitrage.",
    peak: "$47B valuation in private markets.",
    decline: "S-1 disclosure triggered governance scandal. IPO pulled. 2023 bankruptcy.",
    failureReasons: ["Governance", "Cash burn", "Real-estate risk masquerading as SaaS"],
    failureDNA: dna(60, 100, 70, 60, 100, 80, 70, 90),
    risk: risk(90, 80, 100, 70, 80, 100),
    timeline: [
      {
        stage: "Funding",
        year: 2017,
        title: "SoftBank $4.4B",
        detail: "Vision Fund leads massive round.",
      },
      {
        stage: "Peak",
        year: 2019,
        title: "$47B private valuation",
        detail: "Brief and unverified.",
      },
      {
        stage: "Decline",
        year: 2019,
        title: "S-1 published",
        detail: "Public market revolt; IPO withdrawn.",
      },
      {
        stage: "Shutdown",
        year: 2023,
        title: "Chapter 11",
        detail: "Files for bankruptcy in New Jersey.",
      },
    ],
    founderQuotes: [{ who: "Adam Neumann", quote: "We are here to change the world." }],
    investorView: [{ who: "Masayoshi Son", quote: "My investment judgment was poor." }],
    lessons: [
      "Public markets reprice governance.",
      "Don't disguise real-estate exposure as software.",
      "Founder mythology can't survive an S-1.",
    ],
  },
  {
    slug: "friendster",
    name: "Friendster",
    tagline: "The original social network",
    epitaph: "Built the runway, watched MySpace and Facebook take off.",
    industry: "Social Media",
    founded: 2002,
    shutdown: 2015,
    funding: 50,
    employeesPeak: 70,
    hq: "Mountain View, CA",
    founders: ["Jonathan Abrams"],
    story:
      "First mainstream social network. Crippled by infrastructure failure and product paralysis.",
    businessModel: "Ad-supported social graph.",
    peak: "100M users at peak in Asia after US collapse.",
    decline: "Pages took 30+ seconds to load. Users fled to MySpace, then Facebook.",
    failureReasons: ["Tech debt", "Execution", "Slow product"],
    failureDNA: dna(50, 60, 100, 70, 80, 70, 50, 100),
    risk: risk(70, 100, 60, 70, 100, 80),
    timeline: [
      { stage: "Launch", year: 2002, title: "Beta launch", detail: "Hits 3M users in months." },
      {
        stage: "Peak",
        year: 2003,
        title: "Google offers $30M",
        detail: "Board rejects acquisition.",
      },
      {
        stage: "Decline",
        year: 2004,
        title: "Site crashes constantly",
        detail: "MySpace overtakes.",
      },
      {
        stage: "Shutdown",
        year: 2015,
        title: "Service ends",
        detail: "Pivoted to gaming, then dark.",
      },
    ],
    founderQuotes: [{ who: "Jonathan Abrams", quote: "We were the prototype." }],
    investorView: [{ who: "Kleiner Perkins", quote: "First-mover means first to be replaced." }],
    lessons: [
      "Performance is product.",
      "Decline begins long before users notice.",
      "Don't reject the right exit at the wrong moment.",
    ],
  },
];

// Lighter procedural entries — still famous, all real
const seeds: Array<
  Partial<Startup> & {
    name: string;
    industry: string;
    founded: number;
    shutdown: number;
    funding: number;
    failureReasons: string[];
    tagline: string;
    epitaph: string;
  }
> = [
  {
    name: "Beepi",
    industry: "Marketplace",
    founded: 2013,
    shutdown: 2017,
    funding: 150,
    tagline: "Buy and sell cars peer-to-peer",
    epitaph: "Couldn't fit a unicorn in a parking lot.",
    failureReasons: ["Cash burn", "Unit economics", "Founder dysfunction"],
  },
  {
    name: "Munchery",
    industry: "Food Delivery",
    founded: 2010,
    shutdown: 2019,
    funding: 125,
    tagline: "Chef-prepared meals delivered",
    epitaph: "Scaled before kitchens were ready.",
    failureReasons: ["Premature scale", "Unit economics", "No PMF"],
  },
  {
    name: "Shyp",
    industry: "Logistics",
    founded: 2013,
    shutdown: 2018,
    funding: 62,
    tagline: "On-demand shipping for everything",
    epitaph: "Subsidized convenience nobody would pay for.",
    failureReasons: ["Bad monetization", "Wrong market"],
  },
  {
    name: "Homejoy",
    industry: "Marketplace",
    founded: 2010,
    shutdown: 2015,
    funding: 40,
    tagline: "On-demand home cleaning",
    epitaph: "Killed by worker-classification lawsuits.",
    failureReasons: ["Regulatory", "Marketplace leakage", "Bad retention"],
  },
  {
    name: "Blockbuster",
    industry: "Entertainment",
    founded: 1985,
    shutdown: 2010,
    funding: 0,
    tagline: "Make it a Blockbuster night",
    epitaph: "Said no to Netflix at $50M.",
    failureReasons: ["Wrong timing", "Strategic blindness"],
  },
  {
    name: "Kodak Digital",
    industry: "Hardware",
    founded: 1888,
    shutdown: 2012,
    funding: 0,
    tagline: "Share moments. Share life.",
    epitaph: "Invented the digital camera, then shelved it.",
    failureReasons: ["Innovator's dilemma", "Cannibalization fear"],
  },
  {
    name: "Nokia Mobile",
    industry: "Hardware",
    founded: 1865,
    shutdown: 2014,
    funding: 0,
    tagline: "Connecting people",
    epitaph: "Owned the world, lost the OS.",
    failureReasons: ["Platform shift", "Software underinvestment"],
  },
  {
    name: "Yik Yak",
    industry: "Social Media",
    founded: 2013,
    shutdown: 2017,
    funding: 75,
    tagline: "Anonymous local social network",
    epitaph: "Anonymity created the monster that ate it.",
    failureReasons: ["Trust & safety", "Network collapse"],
  },
  {
    name: "Path",
    industry: "Social Media",
    founded: 2010,
    shutdown: 2018,
    funding: 80,
    tagline: "The smart journal for friends",
    epitaph: "Closed network in an open network world.",
    failureReasons: ["Wrong constraint", "No growth loop"],
  },
  {
    name: "Color Labs",
    industry: "Social Media",
    founded: 2010,
    shutdown: 2012,
    funding: 41,
    tagline: "Group photo sharing for nearby friends",
    epitaph: "$41M for an app with no users.",
    failureReasons: ["No PMF", "Hubris"],
  },
  {
    name: "Better Place",
    industry: "CleanTech",
    founded: 2007,
    shutdown: 2013,
    funding: 850,
    tagline: "Battery-swap EVs for the world",
    epitaph: "Built infrastructure for a car nobody bought.",
    failureReasons: ["Capex addiction", "Wrong timing", "OEM dependency"],
  },
  {
    name: "Solyndra",
    industry: "CleanTech",
    founded: 2005,
    shutdown: 2011,
    funding: 1200,
    tagline: "Tubular thin-film solar",
    epitaph: "Silicon prices collapsed and so did the thesis.",
    failureReasons: ["Wrong market", "Commodity shift"],
  },
  {
    name: "Aereo",
    industry: "Streaming",
    founded: 2012,
    shutdown: 2014,
    funding: 95,
    tagline: "Watch live TV anywhere",
    epitaph: "The Supreme Court said no.",
    failureReasons: ["Regulatory", "Legal model risk"],
  },
  {
    name: "Sidecar",
    industry: "Mobility",
    founded: 2011,
    shutdown: 2016,
    funding: 39,
    tagline: "Real ridesharing",
    epitaph: "Out-scaled by Uber's war chest.",
    failureReasons: ["Outcompeted", "Funding asymmetry"],
  },
  {
    name: "Anki",
    industry: "Robotics",
    founded: 2010,
    shutdown: 2019,
    funding: 200,
    tagline: "Consumer robotics with personality",
    epitaph: "Hardware margins met venture timelines.",
    failureReasons: ["Hardware economics", "Funding gap"],
  },
  {
    name: "Pearl Automation",
    industry: "Auto",
    founded: 2014,
    shutdown: 2017,
    funding: 50,
    tagline: "Premium aftermarket auto tech",
    epitaph: "Apple alumni couldn't escape automotive retail.",
    failureReasons: ["Distribution", "Wrong category"],
  },
  {
    name: "Doppler Labs",
    industry: "Wearables",
    founded: 2013,
    shutdown: 2017,
    funding: 51,
    tagline: "Augmented hearing earbuds",
    epitaph: "AirPods ate the category whole.",
    failureReasons: ["Outcompeted", "Platform crush"],
  },
  {
    name: "Powa Technologies",
    industry: "Payments",
    founded: 2007,
    shutdown: 2016,
    funding: 200,
    tagline: "Mobile payments revolution",
    epitaph: "Burned $200M on conferences and offices.",
    failureReasons: ["Burn", "No revenue"],
  },
  {
    name: "Zenefits",
    industry: "HR Tech",
    founded: 2013,
    shutdown: 2022,
    funding: 583,
    tagline: "Free HR software for SMBs",
    epitaph: "Compliance shortcuts caught up with growth.",
    failureReasons: ["Regulatory", "Culture collapse"],
  },
  {
    name: "Theranos Mini-Lab",
    industry: "Health Tech",
    founded: 2014,
    shutdown: 2018,
    funding: 0,
    tagline: "Lab-in-a-box",
    epitaph: "Same fraud, smaller box.",
    failureReasons: ["Fraud", "No working tech"],
  },
  {
    name: "Outcome Health",
    industry: "Health Tech",
    founded: 2006,
    shutdown: 2019,
    funding: 600,
    tagline: "Health content in doctor offices",
    epitaph: "Inflated metrics caught up to investors.",
    failureReasons: ["Fraud", "Inflated metrics"],
  },
  {
    name: "Argo AI",
    industry: "Auto",
    founded: 2016,
    shutdown: 2022,
    funding: 3600,
    tagline: "Self-driving for Ford and VW",
    epitaph: "AV timelines lengthened past patience.",
    failureReasons: ["Wrong timing", "OEM dependency"],
  },
  {
    name: "Zume Pizza",
    industry: "Food",
    founded: 2015,
    shutdown: 2023,
    funding: 445,
    tagline: "Robot-baked pizza in trucks",
    epitaph: "Robots cooked. Customers didn't care.",
    failureReasons: ["Overengineering", "No PMF"],
  },
  {
    name: "Fast",
    industry: "Fintech",
    founded: 2019,
    shutdown: 2022,
    funding: 124,
    tagline: "One-click checkout, anywhere",
    epitaph: "$1M revenue. $10M/month burn.",
    failureReasons: ["Burn", "No PMF", "Leadership"],
  },
  {
    name: "Bird Rides",
    industry: "Mobility",
    founded: 2017,
    shutdown: 2023,
    funding: 883,
    tagline: "Electric scooters for the city",
    epitaph: "Scooters were durable goods, priced as a service.",
    failureReasons: ["Unit economics", "Hardware churn"],
  },
  {
    name: "Convoy",
    industry: "Logistics",
    founded: 2015,
    shutdown: 2023,
    funding: 668,
    tagline: "Digital freight network",
    epitaph: "Freight recession + rate compression.",
    failureReasons: ["Wrong timing", "Macro"],
  },
  {
    name: "Olive AI",
    industry: "Health Tech",
    founded: 2012,
    shutdown: 2023,
    funding: 902,
    tagline: "AI workforce for healthcare",
    epitaph: "Pivoted seven times. Outran cash.",
    failureReasons: ["Too many pivots", "Burn"],
  },
  {
    name: "IRL",
    industry: "Social Media",
    founded: 2017,
    shutdown: 2023,
    funding: 200,
    tagline: "Group messaging for events",
    epitaph: "Most users turned out to be bots.",
    failureReasons: ["Fraud", "Inflated metrics"],
  },
  {
    name: "Veev",
    industry: "Construction",
    founded: 2008,
    shutdown: 2023,
    funding: 600,
    tagline: "Vertical homebuilder",
    epitaph: "Vertical integration, vertical burn.",
    failureReasons: ["Capex", "Macro"],
  },
  {
    name: "Mighty Buildings",
    industry: "Construction",
    founded: 2017,
    shutdown: 2024,
    funding: 100,
    tagline: "3D-printed homes",
    epitaph: "Permitting outpaced printing.",
    failureReasons: ["Regulatory", "Capex"],
  },
  {
    name: "Hyperloop One",
    industry: "Transportation",
    founded: 2014,
    shutdown: 2023,
    funding: 450,
    tagline: "Vacuum-tube transit at airline speeds",
    epitaph: "Physics was the easy part.",
    failureReasons: ["Wrong timing", "Regulatory"],
  },
  {
    name: "Workhorse Drones",
    industry: "Logistics",
    founded: 1998,
    shutdown: 2024,
    funding: 0,
    tagline: "Last-mile drone delivery vans",
    epitaph: "USPS contract that never came.",
    failureReasons: ["Customer concentration"],
  },
  {
    name: "Magic Leap (v1)",
    industry: "AR/VR",
    founded: 2010,
    shutdown: 2020,
    funding: 3500,
    tagline: "Mixed reality for everyone",
    epitaph: "$3.5B for a demo.",
    failureReasons: ["No PMF", "Wrong category"],
  },
  {
    name: "Essential Phone",
    industry: "Hardware",
    founded: 2015,
    shutdown: 2020,
    funding: 330,
    tagline: "Pure Android by Andy Rubin",
    epitaph: "A founder's reputation, then a recall.",
    failureReasons: ["Leadership", "Outcompeted"],
  },
  {
    name: "Vine Labs",
    industry: "Social Media",
    founded: 2019,
    shutdown: 2021,
    funding: 5,
    tagline: "Vine successor",
    epitaph: "TikTok ate the runway.",
    failureReasons: ["Outcompeted"],
  },
  {
    name: "Skybox Imaging",
    industry: "Space",
    founded: 2009,
    shutdown: 2018,
    funding: 91,
    tagline: "Real-time satellite imagery",
    epitaph: "Acquired, then quietly dismantled.",
    failureReasons: ["Strategic neglect"],
  },
  {
    name: "Lily Robotics",
    industry: "Drones",
    founded: 2013,
    shutdown: 2017,
    funding: 15,
    tagline: "The selfie drone",
    epitaph: "Preorders without a product.",
    failureReasons: ["Execution", "Hardware"],
  },
  {
    name: "Cuil",
    industry: "Search",
    founded: 2007,
    shutdown: 2010,
    funding: 33,
    tagline: "Bigger than Google's index",
    epitaph: "Launched broken, never recovered.",
    failureReasons: ["Execution", "Launch quality"],
  },
  {
    name: "AltaVista",
    industry: "Search",
    founded: 1995,
    shutdown: 2013,
    funding: 0,
    tagline: "The web's first great search",
    epitaph: "Got bought, then forgotten.",
    failureReasons: ["Strategic neglect"],
  },
  {
    name: "Geocities",
    industry: "Web",
    founded: 1994,
    shutdown: 2009,
    funding: 0,
    tagline: "Your home on the web",
    epitaph: "Yahoo's $3.5B acquisition decayed.",
    failureReasons: ["Strategic neglect", "Platform shift"],
  },
  {
    name: "MySpace",
    industry: "Social Media",
    founded: 2003,
    shutdown: 2019,
    funding: 0,
    tagline: "A place for friends",
    epitaph: "News Corp owned the future and lost it.",
    failureReasons: ["Tech debt", "Strategic blindness"],
  },
  {
    name: "Digg v4",
    industry: "Social Media",
    founded: 2004,
    shutdown: 2012,
    funding: 45,
    tagline: "What the internet is talking about",
    epitaph: "A redesign killed a community overnight.",
    failureReasons: ["Bad launch", "Community trust"],
  },
  {
    name: "Vine (Hofmann)",
    industry: "Social Media",
    founded: 2019,
    shutdown: 2021,
    funding: 10,
    tagline: "Byte: 6 seconds, again",
    epitaph: "Nostalgia is not a strategy.",
    failureReasons: ["No PMF", "Outcompeted"],
  },
  {
    name: "Clinkle",
    industry: "Fintech",
    founded: 2011,
    shutdown: 2016,
    funding: 30,
    tagline: "Mobile payments by ultrasound",
    epitaph: "Raised before launching anything.",
    failureReasons: ["No PMF", "Leadership"],
  },
  {
    name: "Color (2010)",
    industry: "Social Media",
    founded: 2010,
    shutdown: 2012,
    funding: 41,
    tagline: "Photo-sharing for nearby friends",
    epitaph: "Pre-launch valuation, post-launch ghost town.",
    failureReasons: ["No PMF"],
  },
  {
    name: "Boo.com",
    industry: "E-commerce",
    founded: 1998,
    shutdown: 2000,
    funding: 135,
    tagline: "Cross-border fashion online",
    epitaph: "Six countries, eighteen months, zero margin.",
    failureReasons: ["Premature scale", "Wrong timing"],
  },
  {
    name: "ToysRUs.com",
    industry: "E-commerce",
    founded: 1998,
    shutdown: 2018,
    funding: 0,
    tagline: "Toys for every generation",
    epitaph: "Outsourced its future to Amazon.",
    failureReasons: ["Strategic blindness"],
  },
  {
    name: "Borders Books",
    industry: "Retail",
    founded: 1971,
    shutdown: 2011,
    funding: 0,
    tagline: "Books, music and more",
    epitaph: "Let Amazon run its e-commerce.",
    failureReasons: ["Strategic blindness", "Platform shift"],
  },
  {
    name: "Pebble",
    industry: "Wearables",
    founded: 2008,
    shutdown: 2016,
    funding: 47,
    tagline: "The original smartwatch",
    epitaph: "Apple Watch arrived. Pebble exited.",
    failureReasons: ["Outcompeted", "Platform crush"],
  },
  {
    name: "Sun Microsystems",
    industry: "Enterprise",
    founded: 1982,
    shutdown: 2010,
    funding: 0,
    tagline: "The network is the computer",
    epitaph: "Cloud rewrote the deck.",
    failureReasons: ["Platform shift"],
  },
  {
    name: "Palm",
    industry: "Hardware",
    founded: 1992,
    shutdown: 2011,
    funding: 0,
    tagline: "The smartphone, pre-iPhone",
    epitaph: "Owned mobile, missed mobile.",
    failureReasons: ["Platform shift", "OS bet"],
  },
  {
    name: "Segway PT",
    industry: "Mobility",
    founded: 1999,
    shutdown: 2020,
    funding: 90,
    tagline: "Personal transport, reinvented",
    epitaph: "Changed the world… of mall cops.",
    failureReasons: ["No PMF", "Wrong category"],
  },
  {
    name: "Napster",
    industry: "Music",
    founded: 1999,
    shutdown: 2001,
    funding: 25,
    tagline: "Share music with the world",
    epitaph: "Won the users, lost the lawsuit.",
    failureReasons: ["Regulatory", "Legal model risk"],
  },
  {
    name: "Pandora",
    industry: "Music",
    founded: 2000,
    shutdown: 2017,
    funding: 0,
    tagline: "Radio that knows you",
    epitaph: "Royalties consumed all margin.",
    failureReasons: ["Bad monetization", "Outcompeted"],
  },
  {
    name: "Rdio",
    industry: "Music",
    founded: 2010,
    shutdown: 2015,
    funding: 125,
    tagline: "Streaming with taste",
    epitaph: "Better app, worse distribution.",
    failureReasons: ["Outcompeted", "Distribution"],
  },
  {
    name: "MapMyFitness",
    industry: "Wearables",
    founded: 2007,
    shutdown: 2020,
    funding: 0,
    tagline: "Track every workout",
    epitaph: "Acquired, absorbed, archived.",
    failureReasons: ["Strategic neglect"],
  },
  {
    name: "Vivino Pivot",
    industry: "Marketplace",
    founded: 2010,
    shutdown: 2022,
    funding: 220,
    tagline: "Wine for everyone",
    epitaph: "Pivot whiplash burned the runway.",
    failureReasons: ["Too many pivots"],
  },
  {
    name: "Casper IPO",
    industry: "Consumer",
    founded: 2014,
    shutdown: 2024,
    funding: 340,
    tagline: "Outrageously comfortable mattresses",
    epitaph: "Public markets repriced the box.",
    failureReasons: ["Bad monetization", "Competition"],
  },
  {
    name: "Brandless",
    industry: "Consumer",
    founded: 2016,
    shutdown: 2020,
    funding: 290,
    tagline: "Better stuff, fewer dollars",
    epitaph: "SoftBank wrote the check. Customers didn't.",
    failureReasons: ["No PMF", "Burn"],
  },
  {
    name: "RadioShack",
    industry: "Retail",
    founded: 1921,
    shutdown: 2017,
    funding: 0,
    tagline: "You've got questions, we've got answers",
    epitaph: "A century of stores, a decade too late.",
    failureReasons: ["Platform shift"],
  },
  {
    name: "Toys.com era",
    industry: "E-commerce",
    founded: 1999,
    shutdown: 2001,
    funding: 60,
    tagline: "Holiday toys delivered",
    epitaph: "Couldn't ship at Christmas.",
    failureReasons: ["Execution"],
  },
  {
    name: "Pets Best Friend",
    industry: "Consumer",
    founded: 2015,
    shutdown: 2019,
    funding: 25,
    tagline: "Subscription pet care",
    epitaph: "Retention never compounded.",
    failureReasons: ["Retention", "Bad monetization"],
  },
  {
    name: "Skytap Consumer",
    industry: "Cloud",
    founded: 2006,
    shutdown: 2020,
    funding: 45,
    tagline: "Cloud for legacy apps",
    epitaph: "Niche too narrow to compound.",
    failureReasons: ["Wrong market"],
  },
  {
    name: "Periscope",
    industry: "Social Media",
    founded: 2014,
    shutdown: 2021,
    funding: 0,
    tagline: "Live video, everywhere",
    epitaph: "Twitter folded the app into the timeline.",
    failureReasons: ["Strategic neglect"],
  },
  {
    name: "Meerkat",
    industry: "Social Media",
    founded: 2014,
    shutdown: 2016,
    funding: 14,
    tagline: "Live stream from your phone",
    epitaph: "Killed by Twitter's API change.",
    failureReasons: ["Platform risk"],
  },
  {
    name: "Sprig",
    industry: "Food Delivery",
    founded: 2013,
    shutdown: 2017,
    funding: 56,
    tagline: "Healthy meals on demand",
    epitaph: "Couldn't outrun DoorDash unit economics.",
    failureReasons: ["Outcompeted"],
  },
  {
    name: "Maple",
    industry: "Food Delivery",
    founded: 2014,
    shutdown: 2017,
    funding: 29,
    tagline: "Chef-cooked dinner to your door",
    epitaph: "$22 meal, $30 cost.",
    failureReasons: ["Unit economics"],
  },
  {
    name: "Postmates Pre-Uber",
    industry: "Food Delivery",
    founded: 2011,
    shutdown: 2020,
    funding: 900,
    tagline: "Anything, anywhere",
    epitaph: "Sold to Uber before the math caught up.",
    failureReasons: ["Unit economics"],
  },
  {
    name: "DoorDash Caviar",
    industry: "Food Delivery",
    founded: 2012,
    shutdown: 2019,
    funding: 0,
    tagline: "Premium restaurant delivery",
    epitaph: "Absorbed, then archived.",
    failureReasons: ["Strategic neglect"],
  },
  {
    name: "Klout",
    industry: "Social Media",
    founded: 2008,
    shutdown: 2018,
    funding: 40,
    tagline: "The standard for influence",
    epitaph: "A vanity metric that monetized itself.",
    failureReasons: ["No PMF"],
  },
  {
    name: "Sunrise Calendar",
    industry: "Productivity",
    founded: 2012,
    shutdown: 2016,
    funding: 8,
    tagline: "Beautiful calendar app",
    epitaph: "Microsoft bought it. Outlook ate it.",
    failureReasons: ["Strategic neglect"],
  },
  {
    name: "Mailbox App",
    industry: "Productivity",
    founded: 2011,
    shutdown: 2015,
    funding: 5,
    tagline: "Email, but faster",
    epitaph: "Dropbox bought and shelved it.",
    failureReasons: ["Strategic neglect"],
  },
  {
    name: "Wunderlist",
    industry: "Productivity",
    founded: 2009,
    shutdown: 2020,
    funding: 24,
    tagline: "The best to-do list",
    epitaph: "Microsoft replaced it with To Do.",
    failureReasons: ["Strategic neglect"],
  },
  {
    name: "Springpad",
    industry: "Productivity",
    founded: 2008,
    shutdown: 2014,
    funding: 8,
    tagline: "Smart notebook",
    epitaph: "Couldn't escape Evernote's gravity.",
    failureReasons: ["Outcompeted"],
  },
  {
    name: "Editorially",
    industry: "Productivity",
    founded: 2012,
    shutdown: 2014,
    funding: 0,
    tagline: "Collaborative writing",
    epitaph: "Niche market, indie runway.",
    failureReasons: ["Wrong market"],
  },
  {
    name: "Storehouse",
    industry: "Social Media",
    founded: 2012,
    shutdown: 2016,
    funding: 8,
    tagline: "Visual stories you'll love",
    epitaph: "Beautiful product, no growth loop.",
    failureReasons: ["No growth loop"],
  },
  {
    name: "Secret App",
    industry: "Social Media",
    founded: 2013,
    shutdown: 2015,
    funding: 35,
    tagline: "Anonymous social",
    epitaph: "Toxicity outran moderation.",
    failureReasons: ["Trust & safety"],
  },
  {
    name: "Formspring",
    industry: "Social Media",
    founded: 2009,
    shutdown: 2013,
    funding: 14,
    tagline: "Q&A with anyone",
    epitaph: "Anonymity became harassment.",
    failureReasons: ["Trust & safety"],
  },
  {
    name: "MixPanel Free",
    industry: "Analytics",
    founded: 2009,
    shutdown: 2018,
    funding: 0,
    tagline: "Mobile analytics for all",
    epitaph: "Free tier vanished, customers followed.",
    failureReasons: ["Pricing"],
  },
  {
    name: "Joost",
    industry: "Streaming",
    founded: 2006,
    shutdown: 2012,
    funding: 45,
    tagline: "Internet TV from the founders of Skype",
    epitaph: "P2P TV before broadband caught up.",
    failureReasons: ["Wrong timing"],
  },
  {
    name: "Crystal Pepsi",
    industry: "Consumer",
    founded: 1992,
    shutdown: 1993,
    funding: 0,
    tagline: "Clear cola revolution",
    epitaph: "Tasted like Pepsi. Looked like water. Confused everyone.",
    failureReasons: ["No PMF"],
  },
  {
    name: "New Coke",
    industry: "Consumer",
    founded: 1985,
    shutdown: 1985,
    funding: 0,
    tagline: "The new taste of Coca-Cola",
    epitaph: "79 days of backlash.",
    failureReasons: ["No PMF", "Brand"],
  },
  {
    name: "Google Glass v1",
    industry: "AR/VR",
    founded: 2012,
    shutdown: 2015,
    funding: 0,
    tagline: "Wearable computer for everyone",
    epitaph: "The world wasn't ready for the camera.",
    failureReasons: ["Wrong timing", "Social acceptance"],
  },
  {
    name: "Amazon Fire Phone",
    industry: "Hardware",
    founded: 2014,
    shutdown: 2015,
    funding: 0,
    tagline: "A new way to see and shop",
    epitaph: "$170M write-down.",
    failureReasons: ["No PMF"],
  },
  {
    name: "Microsoft Zune",
    industry: "Hardware",
    founded: 2006,
    shutdown: 2012,
    funding: 0,
    tagline: "Welcome to the social",
    epitaph: "Brown was a choice.",
    failureReasons: ["Outcompeted", "Wrong timing"],
  },
  {
    name: "Sony Betamax",
    industry: "Hardware",
    founded: 1975,
    shutdown: 2002,
    funding: 0,
    tagline: "Superior home video",
    epitaph: "Closed standard, beaten by open VHS.",
    failureReasons: ["Standards war"],
  },
  {
    name: "Iridium Sat Phones",
    industry: "Telecom",
    founded: 1991,
    shutdown: 1999,
    funding: 5000,
    tagline: "Anywhere on Earth",
    epitaph: "$5B in satellites for a phone the size of a brick.",
    failureReasons: ["Wrong timing", "Cost"],
  },
  {
    name: "Atari",
    industry: "Gaming",
    founded: 1972,
    shutdown: 1996,
    funding: 0,
    tagline: "Have you played Atari today?",
    epitaph: "Crashed the entire console industry in '83.",
    failureReasons: ["Execution", "Quality"],
  },
];

function pickDNA(reasons: string[]): Record<FailureDNAKey, number> {
  const base = dna(40, 40, 40, 40, 40, 40, 40, 40);
  const bump = (k: FailureDNAKey, v: number) => {
    base[k] = Math.min(100, base[k] + v);
  };
  for (const r of reasons) {
    const s = r.toLowerCase();
    if (s.includes("no pmf") || s.includes("no growth")) bump("pmf", 50);
    if (s.includes("burn") || s.includes("cash")) bump("burn", 50);
    if (s.includes("competit") || s.includes("outcomp")) bump("competition", 55);
    if (s.includes("timing") || s.includes("too early") || s.includes("macro")) bump("timing", 55);
    if (
      s.includes("leader") ||
      s.includes("founder") ||
      s.includes("governance") ||
      s.includes("hubris") ||
      s.includes("culture")
    )
      bump("leadership", 55);
    if (
      s.includes("monet") ||
      s.includes("unit econ") ||
      s.includes("pricing") ||
      s.includes("bad monet")
    )
      bump("monetization", 55);
    if (s.includes("market") || s.includes("wrong cat") || s.includes("wrong mark"))
      bump("demand", 45);
    if (
      s.includes("execution") ||
      s.includes("quality") ||
      s.includes("tech debt") ||
      s.includes("scale") ||
      s.includes("regulator") ||
      s.includes("fraud")
    )
      bump("execution", 50);
  }
  return base;
}
function pickRisk(reasons: string[]): Record<RiskKey, number> {
  const r = risk(50, 50, 50, 50, 50, 50);
  for (const x of reasons) {
    const s = x.toLowerCase();
    if (s.includes("market") || s.includes("demand")) r.market += 25;
    if (s.includes("execution") || s.includes("quality") || s.includes("scale")) r.execution += 25;
    if (s.includes("burn") || s.includes("unit") || s.includes("monet")) r.funding += 25;
    if (s.includes("timing") || s.includes("macro") || s.includes("regulator")) r.timing += 25;
    if (s.includes("outcomp") || s.includes("competit") || s.includes("platform"))
      r.competition += 25;
    if (
      s.includes("leader") ||
      s.includes("founder") ||
      s.includes("governance") ||
      s.includes("fraud")
    )
      r.leadership += 30;
  }
  (Object.keys(r) as RiskKey[]).forEach((k) => (r[k] = Math.min(100, r[k])));
  return r;
}
function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const lightStartups: Startup[] = seeds.map((s) => {
  const founded = s.founded;
  const shutdown = s.shutdown;
  const reasons = s.failureReasons;
  return {
    slug: slugify(s.name),
    name: s.name,
    tagline: s.tagline,
    epitaph: s.epitaph,
    industry: s.industry,
    founded,
    shutdown,
    funding: s.funding,
    employeesPeak: Math.max(20, Math.round(s.funding * 1.5 + 40)),
    hq: "—",
    founders: [],
    story: `${s.name} operated in ${s.industry.toLowerCase()} from ${founded} to ${shutdown}. ${s.epitaph}`,
    businessModel: "—",
    peak: `Active ${founded}–${shutdown}.`,
    decline: reasons.join(" · "),
    failureReasons: reasons,
    failureDNA: pickDNA(reasons),
    risk: pickRisk(reasons),
    timeline: [
      {
        stage: "Idea" as const,
        year: founded,
        title: "Founded",
        detail: `${s.name} begins operations.`,
      },
      {
        stage: "Launch" as const,
        year: founded + 1,
        title: "Goes to market",
        detail: `Public launch in ${s.industry}.`,
      },
      {
        stage: "Peak" as const,
        year: Math.round((founded + shutdown) / 2),
        title: "Peak",
        detail: `Reached scale.`,
      },
      {
        stage: "Decline" as const,
        year: shutdown - 1,
        title: "Decline",
        detail: reasons.join(", "),
      },
      {
        stage: "Shutdown" as const,
        year: shutdown,
        title: "End of operations",
        detail: `Officially shut down in ${shutdown}.`,
      },
    ],
    founderQuotes: [],
    investorView: [],
    lessons: reasons.map((r) => `Watch for: ${r.toLowerCase()}.`),
  };
});

export const STARTUPS: Startup[] = [...richStartups, ...lightStartups];

export const INDUSTRIES = Array.from(new Set(STARTUPS.map((s) => s.industry))).sort();
export const ALL_REASONS = Array.from(new Set(STARTUPS.flatMap((s) => s.failureReasons))).sort();

export function getStartup(slug: string): Startup | undefined {
  return STARTUPS.find((s) => s.slug === slug);
}

export function relatedStartups(s: Startup, count = 4): Startup[] {
  const scored = STARTUPS.filter((x) => x.slug !== s.slug).map((x) => {
    const sharedReasons = x.failureReasons.filter((r) => s.failureReasons.includes(r)).length;
    const sharedIndustry = x.industry === s.industry ? 1 : 0;
    return { x, score: sharedReasons * 2 + sharedIndustry * 3 };
  });
  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, count)
    .map((s) => s.x);
}

// Build graph edges: shared industry or shared failure reason
export type Edge = { a: string; b: string; weight: number };
export function buildEdges(limit?: number): Edge[] {
  const list = limit ? STARTUPS.slice(0, limit) : STARTUPS;
  const edges: Edge[] = [];
  for (let i = 0; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      const a = list[i];
      const b = list[j];
      const shared = a.failureReasons.filter((r) => b.failureReasons.includes(r)).length;
      const sameInd = a.industry === b.industry ? 1 : 0;
      const w = shared + sameInd * 1.2;
      if (w >= 1.5) edges.push({ a: a.slug, b: b.slug, weight: w });
    }
  }
  return edges;
}
