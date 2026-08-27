import { Testimonial } from '../types';

export const COMPANY_INFO = {
  name: 'Dakota Plains Realty',
  tagline: 'There is NOTHING plain about us!',
  secondaryTagline: 'Your Trusted Partner in Real Estate & Auctions Across North Dakota, South Dakota, and Minnesota',
  address: '5302 51st Ave S, Suite B',
  city: 'Fargo',
  state: 'ND',
  zip: '58104',
  phone: '(701) 566-7080',
  fax: '(701) 566-7089',
  email: 'info@dakotaplainsrealty.com',
  hours: 'Monday – Friday: 8:00 AM – 6:00 PM | Saturday: 9:00 AM – 3:00 PM | Sunday: By Appointment',
  licenseDisclaimers: 'Dakota Plains Realty is a licensed real estate brokerage in North Dakota, South Dakota, and Minnesota. Equal Housing Opportunity. All information deemed reliable but not guaranteed.',
  establishedYear: '2008',
  stats: [
    { label: 'Years of Proven Service', value: '16+' },
    { label: 'Transactions Closed', value: '1,400+' },
    { label: 'Total Volume Represented', value: '$380M+' },
    { label: 'States Actively Licensed', value: '3 (ND, SD, MN)' },
  ]
};

export const BUYER_STEPS = [
  {
    step: '01',
    title: 'Initial Consultation & Strategic Planning',
    desc: 'We sit down with you to establish your exact wish list, lifestyle priorities, desired school districts, commute requirements, and budget parameters.',
  },
  {
    step: '02',
    title: 'Mortgage Pre-Approval & Financial Clearances',
    desc: 'Connecting you with premier local lenders across ND, SD, and MN to establish solid pre-approval letters that empower your offers with commanding leverage.',
  },
  {
    step: '03',
    title: 'Curated Property Tours & Off-Market Access',
    desc: 'Access the entire regional MLS database alongside our private network of upcoming, unlisted acreage, farm tracts, and lakefront estates.',
  },
  {
    step: '04',
    title: 'Strategic Offer Formulation & Negotiation',
    desc: 'Crafting competitive, protective purchase agreements with comprehensive contingency protections, pricing analysis, and seasoned negotiation expertise.',
  },
  {
    step: '05',
    title: 'Inspections, Appraisals & Title Due Diligence',
    desc: 'Coordinating rigorous home, well, septic, foundation, or agricultural soil inspections to guarantee full clarity before you commit.',
  },
  {
    step: '06',
    title: 'Seamless Closing & Welcome Home',
    desc: 'Reviewing final settlement statements, conducting pre-closing walk-throughs, and handing over the keys to your new Dakota property.',
  }
];

export const BUYER_FAQS = [
  {
    q: 'How much does it cost for a buyer to hire a Dakota Plains Realty agent?',
    a: 'In standard residential transactions, buyer representation costs are typically compensated through the seller brokerage agreement, meaning our dedicated advisory, property tours, market data analyses, and contract negotiations come with no upfront out-of-pocket agent fee to the buyer.'
  },
  {
    q: 'What is the difference between buying in North Dakota vs. Minnesota?',
    a: 'The Red River Valley metro spans both states with distinct property tax structures, homestead credit rules, state income taxes, and disclosure laws. For example, Minnesota offers Homestead Market Value Exclusions, while North Dakota features unique property tax relief programs. Our dual-licensed agents guide you through the exact financial differences.'
  },
  {
    q: 'How do I prepare for purchasing rural acreage or farmland?',
    a: 'Rural properties require specialized due diligence regarding private septic compliance, rural water district connections, well water potability, access easements, agricultural zoning, flood plain designations, and mineral rights. Our team has decades of agricultural experience to safeguard your investment.'
  },
  {
    q: 'Can Dakota Plains Realty help me purchase property at an auction?',
    a: 'Absolutely. Whether you are bidding on farmland, residential real estate, or commercial parcels, our auction specialists assist you with title reviews, pre-auction inspections, financing readiness, and live bidding strategy.'
  }
];

export const SELLER_STEPS = [
  {
    step: '01',
    title: 'Comprehensive Comparative Market Analysis (CMA)',
    desc: 'We analyze hyper-local recent solds, pending sales, active competition, and seasonal market velocity to pinpoint the optimal pricing strategy.',
  },
  {
    step: '02',
    title: 'Staging Guidance & High-End Visual Production',
    desc: 'Every DPR listing receives professional architectural HDR photography, 4K cinematic drone aerials, immersive Matterport 3D tours, and floor plans.',
  },
  {
    step: '03',
    title: 'Omni-Channel Digital & MLS Syndication',
    desc: 'Your property is instantly broadcast across the regional MLS, Zillow, Realtor.com, DPRLand.com, national land portals, and targeted social media campaigns.',
  },
  {
    step: '04',
    title: 'Qualified Buyer Screening & Strategic Open Houses',
    desc: 'We verify pre-approvals and proof of funds before private showings and host high-visibility open houses that drive urgency.',
  },
  {
    step: '05',
    title: 'Masterful Contract Negotiation & Smooth Closing',
    desc: 'We advocate fiercely for your bottom line on price, inspection remedies, appraisal contingencies, and closing timelines.',
  }
];

export const SELLER_FAQS = [
  {
    q: 'What is my property worth in the current Fargo-Moorhead & Dakota market?',
    a: 'Property values are influenced by recent micro-neighborhood sales, square footage, updates, lot size, and current buyer demand. Contact us for a complimentary, no-obligation Comparative Market Analysis (CMA) prepared by a local market specialist.'
  },
  {
    q: 'Should I sell traditionally or through a DPR Real Estate Auction?',
    a: 'Traditional MLS sales are ideal for standard residential homes with broad buyer pools. However, unique farmland parcels, large ranches, multi-tract estates, and high-demand commercial assets often achieve record-setting prices through our competitive live and online auction format.'
  },
  {
    q: 'What renovations or preparations yield the highest return before listing?',
    a: 'Fresh neutral paint, professional decluttering, servicing HVAC systems, landscaping curb appeal, and modern lighting fixtures deliver the highest ROI. During our initial walkthrough, we will provide a prioritized punch list to maximize your net proceeds.'
  },
  {
    q: 'How long does it typically take to sell a home with Dakota Plains Realty?',
    a: 'In the Fargo-Moorhead metro, well-priced and properly marketed properties typically receive offers within 14 to 35 days. Our proactive marketing campaigns are engineered to create immediate buyer excitement in the first 72 hours on market.'
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 'test-1',
    clientName: 'Mark & Sarah Lindgren',
    location: 'South Fargo, ND',
    propertyType: 'Residential Purchase & Sale',
    quote: 'Dakota Plains Realty is truly in a league of their own. They sold our previous home in less than a week for above asking price and helped us navigate the purchase of our dream craftsman in Davies district. Their attention to detail and calm guidance made the entire transition effortless.',
    rating: 5,
    agentName: 'Emily Johnson',
    date: 'June 2026'
  },
  {
    id: 'test-2',
    clientName: 'David & Brenda Erickson',
    location: 'Traill County / Cass County, ND',
    propertyType: '320-Acre Farmland Auction',
    quote: 'When it came time to sell our multi-generational family farmland, we chose Dakota Plains Realty for their unmatched agricultural expertise. Gerry and Zachary handled the auction with consummate professionalism, attracting dozens of qualified bidders and exceeding our reserve by over 18%. Honest, hardworking, and trustworthy.',
    rating: 5,
    agentName: 'Gerald Gangnes & Zachary Pflugrath',
    date: 'April 2026'
  },
  {
    id: 'test-3',
    clientName: 'Tyler & Megan Vance',
    location: 'Detroit Lakes, MN',
    propertyType: 'Lakefront Cabin Estate',
    quote: 'Angie Krause at Dakota Plains Realty was phenomenal in finding our family a waterfront retreat on Pelican Lake. Her knowledge of shoreline regulations, lake water quality, and local dock contractors was invaluable. There really is nothing plain about their service!',
    rating: 5,
    agentName: 'Angie Mann Krause',
    date: 'August 2026'
  },
  {
    id: 'test-4',
    clientName: 'Robert Holmen',
    location: 'West Fargo, ND',
    propertyType: 'Commercial Flex Investment',
    quote: 'Darin Milbrath and the DPR commercial team provided spot-on cap rate projections, thorough tenant lease audits, and closed our 1031 exchange seamlessly. They know every square foot of commercial real estate in the Red River Valley.',
    rating: 5,
    agentName: 'Darin Milbrath',
    date: 'May 2026'
  }
];
