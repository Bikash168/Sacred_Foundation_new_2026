export type ImpactCategoryId =
  | 'green-skills'
  | 'health'
  | 'women-shgs'
  | 'environment';

export interface StoryMetric {
  label: string;
  value: string;
}

export interface ImpactStory {
  id: string;
  category: ImpactCategoryId;
  categoryLabel: string;
  name: string;
  district: string;
  location: string;
  trade: string;
  title: string;
  quote: string;
  baseline: string;
  outcome: string;
  evidenceSource: string;
  period: string;
  impactMetric: string;
  sdg: string;
  image: string;
  metrics: StoryMetric[];
}

export interface CategoryMeta {
  id: ImpactCategoryId;
  slug: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  description: string;
  kpiHeadline: string;
  kpiSubtext: string;
}

export const IMPACT_CATEGORIES: CategoryMeta[] = [
  {
    id: 'green-skills',
    slug: '/impact/green-skills',
    title: 'Green Skills & Clean Energy',
    shortTitle: 'Green Skills',
    eyebrow: 'IMPACT CATEGORY • GREEN SKILLS & LIVELIHOODS',
    description:
      'Equipping rural youth in Odisha with solar energy, composting, sustainable repair, and DDU-GKY/PMKVY vocational skills that create dignified village-level livelihoods.',
    kpiHeadline: '2,000+ Youth Skilled',
    kpiSubtext: 'Across green energy, agro-waste recycling & certified trades',
  },
  {
    id: 'health',
    slug: '/impact/health',
    title: 'Preventive Health & Safe Water',
    shortTitle: 'Preventive Health',
    eyebrow: 'IMPACT CATEGORY • PREVENTIVE HEALTH & WATER',
    description:
      'Delivering mobile diagnostic clinics, chronic screening, borewell water testing, and maternal-child nutrition across underserved rural and coastal pockets.',
    kpiHeadline: '400+ Families Per Camp Belt',
    kpiSubtext: 'Preventive screening, water chlorination & hygiene outreach',
  },
  {
    id: 'women-shgs',
    slug: '/impact/women-shgs',
    title: 'Women SHGs & Livelihoods',
    shortTitle: 'Women SHGs',
    eyebrow: 'IMPACT CATEGORY • WOMEN EMPOWERMENT & SHGS',
    description:
      'Transforming rural Self-Help Groups into self-sustaining micro-enterprises through apparel design, tailoring, financial literacy, and cooperative market access.',
    kpiHeadline: '100% Micro-Credit Discipline',
    kpiSubtext: 'Collective SHG production & household income growth',
  },
  {
    id: 'environment',
    slug: '/impact/environment',
    title: 'Environment & Climate Action',
    shortTitle: 'Environment & Climate',
    eyebrow: 'IMPACT CATEGORY • ENVIRONMENT & CLIMATE',
    description:
      'Building coastal storm resilience, tribal agroforestry, rainwater harvesting, and native biodiversity protection across ecologically sensitive Odisha belts.',
    kpiHeadline: 'Coastal & Highland Stewardship',
    kpiSubtext: 'Mangrove restoration, rainwater structures & native nurseries',
  },
];

export const IMPACT_STORIES: ImpactStory[] = [
  {
    id: 'ranjan-barik-solar',
    category: 'green-skills',
    categoryLabel: 'Green Skills & Clean Energy',
    name: 'Ranjan Barik',
    district: 'Bhadrak',
    location: 'Bhadrak Coastal Block',
    trade: 'Solar Rooftop & Energy Technician',
    title: 'From Unemployed Youth to Certified Solar Micro-Entrepreneur',
    quote:
      'I used to think I had to migrate to a metropolitan city to find work. After learning green skills and solar maintenance through Dinabandhu Foundation, I now manage rooftop solar systems in 6 neighboring villages and earn a steady livelihood right from my home district.',
    baseline:
      'Unemployed rural youth facing seasonal distress migration and zero formal technical certification.',
    outcome:
      'Completed hands-on solar maintenance certification at SkillEM Bhadrak; launched local installation & servicing enterprise across 6 villages.',
    evidenceSource: 'SkillEM Placement Log & Micro-Enterprise Service Records',
    period: 'FY 2024–25',
    impactMetric: 'Monthly earnings ₹18,000+ • 45 Solar Installations Supported',
    sdg: 'SDG 1 & SDG 13',
    image: '/images/initiatives/solar-inauguration.jpg',
    metrics: [
      { label: 'Monthly Earnings', value: '₹18,000+' },
      { label: 'Solar Units Maintained', value: '45 Systems' },
      { label: 'Villages Covered', value: '6 Villages' },
    ],
  },
  {
    id: 'subrat-jena-compost',
    category: 'green-skills',
    categoryLabel: 'Green Skills & Clean Energy',
    name: 'Subrat Jena',
    district: 'Balasore',
    location: 'Balasore Agro-Coastal Belt',
    trade: 'Organic Composting & Agro-Waste Recycling',
    title: 'Turning Agricultural Residue into Bio-Fertilizer Income',
    quote:
      'Burning crop stubble was depleting our soil and polluting the air. With training in vermicomposting and decentralized waste management, we turned 25 tons of biomass into organic compost for vegetable farmers in our panchayat.',
    baseline:
      'Widespread crop-residue burning lowering soil fertility and forcing heavy chemical fertilizer expenditure.',
    outcome:
      'Established decentralized vermicomposting pits converting agricultural residue into commercial bio-fertilizer for neighboring vegetable growers.',
    evidenceSource: 'Gram Panchayat Biomass Diversion Tally & Farmer Uptake Ledger',
    period: 'FY 2024–25',
    impactMetric: '25 Metric Tons Bio-Waste Diverted • 60 Local Farmers Benefited',
    sdg: 'SDG 12 & SDG 13',
    image: '/images/initiatives/compost-unit.jpg',
    metrics: [
      { label: 'Bio-Waste Diverted', value: '25 Tons' },
      { label: 'Farmers Supplied', value: '60 Farmers' },
      { label: 'Chemical Cut', value: '30–40%' },
    ],
  },
  {
    id: 'puspalata-mohanty-shg',
    category: 'women-shgs',
    categoryLabel: 'Women SHGs & Livelihoods',
    name: 'Puspalata Mohanty & SHG Collective',
    district: 'Puri',
    location: 'Puri Coastal Belt',
    trade: 'Apparel Design & Self-Help Group Leader',
    title: 'Transforming Coastal Women into Self-Sustaining Producers',
    quote:
      'Before the skill training, most women in our village had no personal savings. Today, our 12-member SHG produces school uniforms and eco-friendly cloth bags, supplying local cooperatives. We speak with pride and confidence in our families and panchayat meetings.',
    baseline:
      'Women reliant on irregular agricultural daily wage labour with minimal household savings or formal credit history.',
    outcome:
      'Formed a 12-member apparel and eco-bag cooperative with direct institutional supply orders and disciplined bank savings.',
    evidenceSource: 'SHG Bank Passbook Records & School Uniform Supply Invoices',
    period: 'FY 2024–25',
    impactMetric: '12 Women in SHG Earning • 100% Repayment on Micro-Credit',
    sdg: 'SDG 5 & SDG 10',
    image: '/images/initiatives/odisha-womens-conclave.jpg',
    metrics: [
      { label: 'Active Women Producers', value: '12 Members' },
      { label: 'Micro-Credit Repayment', value: '100%' },
      { label: 'Primary Product Lines', value: 'Uniforms & Bags' },
    ],
  },
  {
    id: 'bhadrak-shg-enterprise',
    category: 'women-shgs',
    categoryLabel: 'Women SHGs & Livelihoods',
    name: 'Bhadrak Rural Women Tailoring Cohort',
    district: 'Bhadrak',
    location: 'Bhadrak Rural Blocks',
    trade: 'Vocational Tailoring & Micro-Enterprise',
    title: 'Building Financial Independence Through Village Sewing Hubs',
    quote:
      'Learning commercial pattern cutting and machine maintenance near our homes enabled mothers in our block to earn without leaving their families behind.',
    baseline:
      'Zero access to neighborhood vocational certification for rural women post-secondary schooling.',
    outcome:
      'SkillEM decentralized sewing classrooms trained women cohorts in commercial garment stitching and local market pricing.',
    evidenceSource: 'Bhadrak SkillEM Center Attendance & Enterprise Tracking Register',
    period: 'FY 2025–26',
    impactMetric: 'Multi-Batch Certification • Home-Based Income Generation',
    sdg: 'SDG 1 & SDG 10',
    image: '/images/drive/photo_10_385363863_819309229981715_364656010134523861_n.jpg',
    metrics: [
      { label: 'Training Mode', value: 'Block-Level' },
      { label: 'Key Skill Track', value: 'Commercial Tailoring' },
      { label: 'Work Model', value: 'Village Enterprises' },
    ],
  },
  {
    id: 'sanatan-nayak-health',
    category: 'health',
    categoryLabel: 'Preventive Health & Safe Water',
    name: 'Sanatan Nayak & Community',
    district: 'Ganjam',
    location: 'Ganjam Southern Rural Blocks',
    trade: 'Preventive Health & Safe Drinking Water Drive',
    title: 'Tackling Chronic Water-Borne Illness Through Village Health Education',
    quote:
      'Every monsoon our village struggled with water contamination and diarrhea among children. The mobile screening camp and clean water education conducted by Dinabandhu Foundation helped us identify water pipeline leaks, test our borewell quality, and adopt household chlorination.',
    baseline:
      'Recurring monsoon outbreaks of water-borne diarrhea and undiagnosed hypertension/diabetes among rural elders.',
    outcome:
      'Mobile screening van and village water-testing workshops trained households on source protection, chlorination, and timely clinical referrals.',
    evidenceSource: 'Southern Coastal Health Van Field Logs & Borewell Water Testing Sheets',
    period: 'FY 2024–25',
    impactMetric: '65% Reduction in Seasonal Water-borne Cases • 400+ Families Screened',
    sdg: 'SDG 3: Good Health',
    image: '/images/drive/photo_15_472067853_122132348918513320_7317603235333479596_n.jpg',
    metrics: [
      { label: 'Water-Borne Case Drop', value: '65% Lower' },
      { label: 'Families Screened', value: '400+ Homes' },
      { label: 'Diagnostic Focus', value: 'BP, Sugar & Water' },
    ],
  },
  {
    id: 'jagatsinghpur-maternal-camp',
    category: 'health',
    categoryLabel: 'Preventive Health & Safe Water',
    name: 'Jagatsinghpur Maternal & Nutrition Cohort',
    district: 'Jagatsinghpur',
    location: 'Coastal Industrial & Port Belt',
    trade: 'Maternal Nutrition & Preventive Health Outreach',
    title: 'Strengthening Mother-and-Infant Wellness in Remote Coastal Pockets',
    quote:
      'Through doorstep haemoglobin awareness and practical kitchen garden nutrition guidance, young mothers in our hamlet now monitor iron intake and infant growth regularly.',
    baseline:
      'High nutritional anemia prevalence and delayed preventive checkups across port-adjacent rural hamlets.',
    outcome:
      'Regular mobile nutrition camps paired dietary counselling with seasonal kitchen-garden seed kits for expectant mothers.',
    evidenceSource: 'Mobile Health Camp Patient Counselling & Nutrition Distribution Logs',
    period: 'FY 2025–26',
    impactMetric: 'Doorstep Preventive Counselling • Kitchen Garden Adoption',
    sdg: 'SDG 3 & SDG 10',
    image: '/images/initiatives/blood-donation-camp-1.jpg',
    metrics: [
      { label: 'Priority Group', value: 'Mothers & Infants' },
      { label: 'Delivery Vehicle', value: 'Mobile Health Van' },
      { label: 'Follow-up Link', value: 'Kitchen Gardens' },
    ],
  },
  {
    id: 'koraput-agroforestry',
    category: 'environment',
    categoryLabel: 'Environment & Climate Action',
    name: 'Koraput Tribal Agroforestry Collective',
    district: 'Koraput',
    location: 'Southern Tribal Highlands',
    trade: 'Agroforestry & Native Sapling Stewardship',
    title: 'Protecting Highland Soils & Restoring Native Tree Cover',
    quote:
      'Growing native fruit and shade saplings alongside our seasonal crops keeps moisture in the hills and gives tribal households a dependable secondary harvest.',
    baseline:
      'Topsoil runoff along deforested highland slopes and erratic yields for smallholder tribal families.',
    outcome:
      'Koraput Tribal Agro Hub distributed native saplings and trained farmers in organic composting and multi-tier agroforestry.',
    evidenceSource: 'Koraput Agro Hub Sapling Distribution & Field Survival Audit',
    period: 'FY 2024–25',
    impactMetric: 'Native Sapling Plantation • Composting Adoption Across Hamlets',
    sdg: 'SDG 13 & SDG 15',
    image: '/images/initiatives/polyhouse-organic.jpg',
    metrics: [
      { label: 'Agro Zone', value: 'Highland Koraput' },
      { label: 'Practice Adopted', value: 'Agroforestry' },
      { label: 'Soil Input', value: 'Organic Compost' },
    ],
  },
  {
    id: 'nuapada-water-harvesting',
    category: 'environment',
    categoryLabel: 'Environment & Climate Action',
    name: 'Nuapada Watershed & Dryland Group',
    district: 'Nuapada',
    location: 'Western Drylands of Odisha',
    trade: 'Rainwater Harvesting & Drought Resilience',
    title: 'Capturing Monsoon Runoff to Safeguard Dryland Farming',
    quote:
      'With community rainwater harvesting structures and drought-resilient crop planning, our farmers extend soil moisture weeks beyond the monsoon.',
    baseline:
      'Severe dry-season groundwater scarcity forcing single-crop dependency and distress seasonal migration.',
    outcome:
      'Built village-level rainwater harvesting interventions and conducted drought-resilient agronomy workshops with smallholder farmers.',
    evidenceSource: 'Watershed Field Inspection Notes & Farmer Workshop Logs',
    period: 'FY 2025–26',
    impactMetric: 'Watershed Recharge • Improved Dryland Crop Resilience',
    sdg: 'SDG 6 & SDG 13',
    image: '/images/initiatives/stp-water-plant.jpg',
    metrics: [
      { label: 'Agro Zone', value: 'Western Drylands' },
      { label: 'Core Asset', value: 'Rainwater Structures' },
      { label: 'Community Impact', value: 'Drought Resilience' },
    ],
  },
];
