import { PropertyListing } from '../types';

export const PROPERTY_LISTINGS: PropertyListing[] = [
  {
    id: 'prop-1',
    title: 'Modern Prairie Craftsman Estate in South Fargo',
    price: 649900,
    originalPrice: 669000,
    address: '5420 Golden Valley Pkwy S',
    city: 'Fargo',
    state: 'ND',
    zip: '58104',
    neighborhood: 'Deer Creek / Davies High District',
    bedrooms: 5,
    bathrooms: 4,
    sqft: 4120,
    lotAcres: 0.42,
    propertyType: 'residential',
    status: 'new',
    yearBuilt: 2022,
    mlsNumber: 'ND-24-88410',
    annualTaxes: 6850,
    hoaFee: 35,
    description: 'Immaculate custom 2-story residence embodying contemporary Dakota luxury. Highlights include 10-foot ceilings, quartz waterfall countertops, custom walk-in pantry, dual gas fireplaces, finished walkout basement with wet bar, and an insulated 4-stall heated garage with epoxy floors. Located minutes from Davies High School and South Fargo amenities.',
    features: [
      'Heated 4-Stall Garage with Floor Drain & Epoxy',
      'Chef Kitchen with Walk-in Butler Pantry & Gas Range',
      'Main-Level Primary Suite with Spa Bath & Heated Floors',
      'Finished Walkout Lower Level with Full Wet Bar',
      'Covered Composite Deck overlooking landscaped yard',
      'Dual-Zone High-Efficiency HVAC System'
    ],
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?auto=format&fit=crop&w=1400&q=80'
    ],
    agentId: 'emily-johnson',
    coordinates: {
      lat: 46.8021,
      lng: -96.8482
    },
    featured: true,
    virtualTourUrl: 'https://my.matterport.com/show/?m=sample',
    openHouse: {
      date: 'Sunday, Sept 7',
      time: '1:00 PM - 3:00 PM'
    }
  },
  {
    id: 'prop-2',
    title: '320± Acre Prime Red River Valley Tillable Cropland',
    price: 1840000,
    address: 'Section 14, Raymond Township, Highway 38 N',
    city: 'Fargo',
    state: 'ND',
    zip: '58078',
    neighborhood: 'Cass County Agricultural Corridor',
    bedrooms: 0,
    bathrooms: 0,
    sqft: 0,
    lotAcres: 320.0,
    propertyType: 'farm_ranch',
    status: 'active',
    yearBuilt: 0,
    mlsNumber: 'ND-24-91204',
    annualTaxes: 4120,
    description: 'Exceptional 320-acre contiguous tract of high-productivity Red River Valley cropland in Raymond Township. Features high Soil Productivity Index (PI 88+), excellent surface drainage, direct paved county road access, and tile drainage installed in north 160 acres. Prime opportunity for farm expansion or institutional ag investment.',
    features: [
      'Productivity Index (PI) averaging 88.4',
      'Pattern Tiled North Quarter (160 Acres)',
      'Contiguous 320-Acre Rectangular Parcel',
      'Direct Paved Road Access (Hwy 38)',
      'Free of Current Land Lease for 2026 Season',
      'Full Mineral & Water Rights Convey'
    ],
    images: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1592417817098-8f3d69104a47?auto=format&fit=crop&w=1400&q=80'
    ],
    agentId: 'gerald-gangnes',
    coordinates: {
      lat: 46.9142,
      lng: -97.0543
    },
    featured: true
  },
  {
    id: 'prop-3',
    title: 'Pelican Lake Custom Waterfront Timberframe Estate',
    price: 1250000,
    address: '22840 Breezy Point Rd',
    city: 'Detroit Lakes',
    state: 'MN',
    zip: '56501',
    neighborhood: 'Pelican Lake / Breezy Point',
    bedrooms: 4,
    bathrooms: 4,
    sqft: 3850,
    lotAcres: 1.15,
    propertyType: 'lake_recreational',
    status: 'active',
    yearBuilt: 2019,
    mlsNumber: 'MN-24-55102',
    annualTaxes: 8900,
    description: 'Architectural masterpiece on 150 feet of hard sand shoreline on premier Pelican Lake. Soaring timber ceilings, floor-to-ceiling panoramic glass facing west for sunset views, expansive lakeside stone patio with fire pit, private boat dock with lift, and detached 2-story carriage house with guest suite.',
    features: [
      '150 Ft Level Sandy Beachfront with Dock & Lift',
      'West-Facing Sunset Panoramic Views',
      'Douglas Fir Timber Frame Architecture',
      'Guest Suite Above Detached 3-Stall Boat Garage',
      'Lakeside Flagstone Fire Pit & Outdoor Kitchen',
      'High-Speed Fiber Internet & Smart Home Controls'
    ],
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1400&q=80'
    ],
    agentId: 'angie-mann-krause',
    coordinates: {
      lat: 46.7214,
      lng: -95.8942
    },
    featured: true,
    openHouse: {
      date: 'Saturday, Sept 13',
      time: '12:00 PM - 3:00 PM'
    }
  },
  {
    id: 'prop-4',
    title: 'Shadow Wood Luxury Custom Rambler with Sunroom',
    price: 524900,
    address: '3812 8th St W',
    city: 'West Fargo',
    state: 'ND',
    zip: '58078',
    neighborhood: 'Shadow Wood 4th Addition',
    bedrooms: 4,
    bathrooms: 3,
    sqft: 3240,
    lotAcres: 0.31,
    propertyType: 'residential',
    status: 'active',
    yearBuilt: 2021,
    mlsNumber: 'ND-24-77341',
    annualTaxes: 5400,
    description: 'Executive rambler featuring sun-drenched four-season sunroom, custom stained alder cabinetry, oversized quartz island, gas fireplace with built-in surround, and spacious primary suite with tile shower. 3-car garage fully insulated and heated.',
    features: [
      '4-Season Heated Sunroom overlooking greenway',
      'Finished Basement with 9ft Ceilings & Wet Bar Rough-in',
      'Insulated 3-Stall Garage with Hot/Cold Water & Drain',
      'Maintenance-Free Fenced Backyard with Irrigation',
      'Walk-in Master Closet connected to Laundry'
    ],
    images: [
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1400&q=80'
    ],
    agentId: 'vivian-thingelstad',
    coordinates: {
      lat: 46.8532,
      lng: -96.9145
    },
    featured: false
  },
  {
    id: 'prop-5',
    title: '160-Acre Hunting & Cattle Ranch with Spring-Fed Coulee',
    price: 495000,
    address: 'County Road 18, Badlands Foothills',
    city: 'Bismarck',
    state: 'ND',
    zip: '58501',
    neighborhood: 'Burleigh / Morton County Line',
    bedrooms: 2,
    bathrooms: 1,
    sqft: 1420,
    lotAcres: 160.0,
    propertyType: 'farm_ranch',
    status: 'auction',
    yearBuilt: 2011,
    mlsNumber: 'ND-24-AUC-09',
    annualTaxes: 1820,
    description: 'Offered via Timed Online & Live Auction through DPR Land & Auctions. Premier mixed recreational and grazing parcel with native prairie grasses, mature tree rows, spring-fed watering creek, and rustic modern hunting lodge/cabin. Trophy whitetail deer, pheasant, and turkey habitat.',
    features: [
      '160 Contiguous Acres with Perimeter 4-Strand Barbed Fence',
      'Turnkey 2-Bed 1-Bath Insulated Hunting Lodge with Solar/Grid Hookups',
      'Spring-Fed Year-Round Creek and 2 Stock Dams',
      'Proven Trophy Whitetail & Upland Game Hunting',
      'Live Auction Bidding Available Online via DPR Portal'
    ],
    images: [
      'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1500076656116-558758c991c1?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1470246973918-29a93221c455?auto=format&fit=crop&w=1400&q=80'
    ],
    agentId: 'darren-rohrich',
    coordinates: {
      lat: 46.8083,
      lng: -100.7837
    },
    featured: true,
    auctionDetails: {
      auctionDate: 'Thursday, Sept 25, 2026',
      auctionTime: '11:00 AM CST',
      location: 'DPR Online Auction Arena & Live at Fargo HQ',
      startingBid: 325000,
      bidUrl: '#auction-bid'
    }
  },
  {
    id: 'prop-6',
    title: 'South Fargo Interstate Commercial Flex & Office Center',
    price: 2150000,
    address: '4210 53rd Ave S',
    city: 'Fargo',
    state: 'ND',
    zip: '58104',
    neighborhood: 'South I-29 Commercial Corridor',
    bedrooms: 0,
    bathrooms: 6,
    sqft: 14800,
    lotAcres: 1.85,
    propertyType: 'commercial',
    status: 'active',
    yearBuilt: 2018,
    mlsNumber: 'ND-24-COM-402',
    annualTaxes: 21400,
    description: 'High-visibility multi-tenant commercial flex facility adjacent to I-29 and 52nd Ave S interchange. 100% occupied with strong regional credit tenants, long-term NNN leases, 18-foot clear heights, grade-level overhead doors, and ample paved surface parking.',
    features: [
      '14,800 SqFt Total Leasable Area across 4 Suites',
      'NNN Leases in Place with 7.4% In-Place Cap Rate',
      'High-Traffic Interstate Visibility (38,000+ VPD)',
      '18-Foot Clear Heights & 14-Foot Commercial Overhead Doors',
      'Paved Concrete Parking Lot with 48 Stalls'
    ],
    images: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1400&q=80'
    ],
    agentId: 'darin-milbrath',
    coordinates: {
      lat: 46.8128,
      lng: -96.8410
    },
    featured: false
  },
  {
    id: 'prop-7',
    title: 'Cub Creek Acreage Estate with Private Barn & Pasture',
    price: 889000,
    address: '7640 100th Ave S',
    city: 'Horace',
    state: 'ND',
    zip: '58047',
    neighborhood: 'Cub Creek Estates',
    bedrooms: 5,
    bathrooms: 5,
    sqft: 4800,
    lotAcres: 3.5,
    propertyType: 'residential',
    status: 'active',
    yearBuilt: 2020,
    mlsNumber: 'ND-24-81992',
    annualTaxes: 7600,
    description: 'Rare luxury acreage retreat in Horace just 12 minutes from South Fargo. Custom two-story with wrap-around porch, gourmet kitchen with double ovens, grand great room with 18ft stone fireplace, master suite with private balcony, plus insulated 36x48 outbuilding/shop with concrete floors.',
    features: [
      '3.5 Private Landscaped Acres with Mature Tree Buffer',
      '36x48 Heated Outbuilding/Shop with 12ft Overhead Door',
      'Chef Kitchen with 10-Foot Island & Thermador Appliances',
      'Primary Suite with Spa Bath & Private Sunset Balcony',
      'City Water with Private Septic & In-Ground Sprinklers'
    ],
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=80'
    ],
    agentId: 'amy-pauling-normandin',
    coordinates: {
      lat: 46.7589,
      lng: -96.9082
    },
    featured: true
  },
  {
    id: 'prop-8',
    title: 'Red River Oaks Historic Riverfront Two-Story',
    price: 439000,
    address: '1418 8th St S',
    city: 'Moorhead',
    state: 'MN',
    zip: '56560',
    neighborhood: 'River Oaks / MSUM Campus District',
    bedrooms: 4,
    bathrooms: 3,
    sqft: 2850,
    lotAcres: 0.38,
    propertyType: 'residential',
    status: 'price_reduced',
    originalPrice: 459000,
    yearBuilt: 1958,
    mlsNumber: 'MN-24-63301',
    annualTaxes: 4700,
    description: 'Charming mid-century character home nestled along a quiet tree-lined street near Concordia College and MSUM. Meticulously updated while preserving hardwood floors, arched doorways, and brick hearth. Brand new quartz kitchen, remodeled baths, and expansive private backyard.',
    features: [
      'Original Refinished Oak Hardwood Floors Throughout',
      'Fully Remodeled Modern Kitchen with White Shaker Cabinets',
      'Wood-Burning Brick Fireplace in Living Room',
      'Huge Screened-in Back Porch overlooking mature yard',
      'Detached 2-Car Heated Garage with workshop'
    ],
    images: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1400&q=80'
    ],
    agentId: 'cheryl-biller',
    coordinates: {
      lat: 46.8621,
      lng: -96.7640
    },
    featured: false
  },
  {
    id: 'prop-9',
    title: 'Prairie Hills Executive Villa in Sioux Falls',
    price: 575000,
    address: '6804 S Solberg Ave',
    city: 'Sioux Falls',
    state: 'SD',
    zip: '57108',
    neighborhood: 'Prairie Hills / Southwest Metro',
    bedrooms: 4,
    bathrooms: 3,
    sqft: 3450,
    lotAcres: 0.28,
    propertyType: 'residential',
    status: 'active',
    yearBuilt: 2021,
    mlsNumber: 'SD-24-44120',
    annualTaxes: 6100,
    description: 'Sprawling southwest Sioux Falls villa offering maintenance-free living with high-end designer finishes. Open concept layout, custom walnut entertainment wall, granite island, heated bathroom floors, and covered patio.',
    features: [
      'Zero-Entry Ranch Design with 10-Foot Ceilings',
      'HOA covers lawn care, snow removal, and exterior maintenance',
      'Insulated 3-Stall Garage with Gas Heater',
      'Lower Level Family Room with Linear Fireplace and Bar'
    ],
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80'
    ],
    agentId: 'zachary-pflugrath',
    coordinates: {
      lat: 43.4912,
      lng: -96.7812
    },
    featured: false
  },
  {
    id: 'prop-10',
    title: '80-Acre Cass County Development Land Parcel',
    price: 960000,
    address: '40th Ave S & 64th St',
    city: 'Fargo',
    state: 'ND',
    zip: '58104',
    neighborhood: 'Southwest Growth Sector',
    bedrooms: 0,
    bathrooms: 0,
    sqft: 0,
    lotAcres: 80.0,
    propertyType: 'land',
    status: 'active',
    yearBuilt: 0,
    mlsNumber: 'ND-24-LND-105',
    annualTaxes: 1240,
    description: 'Strategic 80-acre development parcel positioned in the high-growth trajectory of South Fargo and West Fargo. Adjacent to planned municipal utility trunk lines with excellent future residential or mixed-use zoning potential.',
    features: [
      '80 Flat Contiguous Acres with Excellent Soils',
      'Future Land Use Plan calls for Medium-Density Residential',
      'Within 1.5 miles of New Elementary School and Parks',
      'Current Agricultural Lease provides holding income'
    ],
    images: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1400&q=80'
    ],
    agentId: 'gerald-gangnes',
    coordinates: {
      lat: 46.8180,
      lng: -96.8820
    },
    featured: false
  }
];
