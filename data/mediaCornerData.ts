export interface NewsDispatch {
  id: string;
  date: string;
  category: string;
  title: string;
  snippet: string;
  tag: string;
  district: string;
}

export interface CampaignEvent {
  id: string;
  title: string;
  date: string;
  location: string;
  desc: string;
  type: string;
  image: string;
}

export interface VideoHighlight {
  id: string;
  title: string;
  category: 'Green Skills' | 'Public Health' | 'Environment' | 'Institutional';
  duration: string;
  location: string;
  summary: string;
  thumbnail: string;
}

export interface PressHighlight {
  id: string;
  publication: string;
  date: string;
  category: string;
  headline: string;
  summary: string;
}

export const NEWS_DISPATCHES: NewsDispatch[] = [
  {
    id: 'green-skills-milestone',
    date: 'November 2026',
    category: 'Skill Development',
    title: 'Dinabandhu Foundation Completes Green Skills Training for 2,000+ Odisha Youth',
    snippet:
      'Youth across Bhadrak, Puri, Balasore, and Ganjam complete certified programs in solar installation, rainwater auditing, and organic composting under the SkillEM initiative.',
    tag: 'Press Release',
    district: 'Bhadrak, Puri & Balasore',
  },
  {
    id: 'koraput-mobile-clinic',
    date: 'October 2026',
    category: 'Public Health',
    title: 'Mobile Diagnostic Clinic Reaches 15 Tribal Hamlets in Koraput',
    snippet:
      'Over 650 villagers received preventive screenings for diabetes, hypertension, and water-borne pathogens along with maternal-child nutritional guidance.',
    tag: 'Field Update',
    district: 'Koraput',
  },
  {
    id: 'coastal-afforestation',
    date: 'September 2026',
    category: 'Environment',
    title: 'Native Afforestation Drive Plants 25,000 Mangrove & Forest Saplings',
    snippet:
      'Collaborative initiative with Coastal Village Councils along the Bay of Bengal coastline in Bhadrak and Kendrapara to build natural cyclone shelterbelts.',
    tag: 'Climate Action',
    district: 'Bhadrak & Kendrapara',
  },
  {
    id: 'csr-apex-recognition',
    date: 'August 2026',
    category: 'CSR Partnership',
    title: 'Dinabandhu Foundation Recognized as Leading CSR Apex Integrator in Eastern India',
    snippet:
      'Recognized for transparent Schedule VII fund execution under Section 12AA/80G compliance, serving 200+ villages with audited impact metrics.',
    tag: 'Statutory Impact',
    district: 'Khordha (Bhubaneswar)',
  },
  {
    id: 'shg-collective-launch',
    date: 'July 2026',
    category: 'Women Empowerment',
    title: 'Coastal Women SHG Apparel Units Expand Cooperative Orders Across Puri',
    snippet:
      'Trained Self-Help Group members transition from classroom tailoring workshops to direct school uniform and eco-bag supply chains.',
    tag: 'Livelihood Dispatch',
    district: 'Puri',
  },
];

export const CAMPAIGN_EVENTS: CampaignEvent[] = [
  {
    id: 'bput-hackathon-2026',
    title: 'BPUT Hackathon 2026 — Grand Finale',
    date: '12th & 13th November 2026',
    location: 'BPUT, Chhend, Rourkela',
    desc: 'Student innovation teams mentored by Trident Academy of Technology and SACRED Foundation winning 1st & 2nd Runner Up honours at the BPUT Hackathon 2026.',
    type: 'Innovation & Skills',
    image: '/images/initiatives/bput-hackathon-2026.jpg',
  },
  {
    id: 'csr-conclave-2025',
    title: 'CSR Conclave: CSR for Sustainability — Action to Impact',
    date: '8th & 9th February 2025',
    location: 'Trident Academy of Technology, Bhubaneswar',
    desc: 'Conclave organized by Trident Academy of Technology in association with SACRED Foundation bringing together industry and CSR leaders on sustainable impact.',
    type: 'CSR Conclave',
    image: '/images/initiatives/csr-conclave-2025.jpg',
  },
  {
    id: 'hr-conclave-2023',
    title: 'HR Conclave 2023: Bridging the Aspiration Capability Gap',
    date: '9th December 2023',
    location: 'Suryansh Hotel, Bhubaneswar, Odisha',
    desc: 'Industry-academia HR leadership dialogue organized by Trident Group of Institutions to align youth skilling and employability.',
    type: 'HR Conclave',
    image: '/images/initiatives/hr-conclave-2023.jpg',
  },
  {
    id: 'green-skilling-conclave',
    title: 'Odisha Green Skilling Conclave 2026',
    date: 'Upcoming • December 12, 2026',
    location: 'Bhubaneswar Campus, Khordha',
    desc: 'Annual symposium bringing together industry leaders, clean energy enterprises, faculty mentors, and 500 vocational trainees.',
    type: 'Conference',
    image: '/images/initiatives/bput-research-conclave.jpg',
  },
  {
    id: 'coastal-health-yatra',
    title: 'Coastal Health & Safe Water Yatra',
    date: 'Bi-Weekly Drive',
    location: 'Puri & Ganjam Districts',
    desc: 'Mobile preventive health van conducting borewell water testing, diabetes & BP screening, eye checkups, and nutritional awareness.',
    type: 'Health Camp',
    image: '/images/initiatives/mega-blood-donation.jpg',
  },
  {
    id: 'ddu-gky-mobilization',
    title: 'DDU-GKY & PMKVY Youth Mobilization Drives',
    date: 'Monthly Drive',
    location: 'Bhadrak, Khordha & Nuapada',
    desc: 'Career counselling camps guiding rural youth into placement-linked electrical, solar, computer, and industrial trades.',
    type: 'SkillEM Skilling',
    image: '/images/initiatives/odsic-project-competition.jpg',
  },
  {
    id: 'swachhta-water-literacy',
    title: 'Swachhta & Safe Water Community Literacy',
    date: 'Ongoing Initiative',
    location: '10 Districts in Odisha',
    desc: 'Door-to-door household water chlorination education, village sanitation drives, kitchen gardens, and youth clean-up rallies.',
    type: 'Sanitation & Ecology',
    image: '/images/initiatives/swachhta-shramdaan.jpg',
  },
];

export const VIDEO_HIGHLIGHTS: VideoHighlight[] = [
  {
    id: 'vid-solar-skill',
    title: 'Green Skills in Action: Rural Youth Building Odisha’s Clean Energy Workforce',
    category: 'Green Skills',
    duration: '04:15',
    location: 'Bhadrak & Khordha',
    summary:
      'A field documentary following SkillEM solar trainees from classroom hands-on wiring modules to managing rooftop arrays in coastal villages.',
    thumbnail: '/images/initiatives/solar-press-interview.jpg',
  },
  {
    id: 'vid-mobile-clinic',
    title: 'Last-Mile Care: Inside the Southern Coastal Preventive Health Van',
    category: 'Public Health',
    duration: '03:40',
    location: 'Ganjam & Koraput',
    summary:
      'Doctor consultations, water-quality diagnostics, and maternal nutrition workshops reaching underserved rural hamlets.',
    thumbnail: '/images/initiatives/blood-donation-camp-1.jpg',
  },
  {
    id: 'vid-agroforestry',
    title: 'Tribal Agroforestry & Watershed Resilience in Koraput Highlands',
    category: 'Environment',
    duration: '05:05',
    location: 'Koraput District',
    summary:
      'How native sapling nurseries, organic composting pits, and rainwater structures strengthen smallholder highland farms.',
    thumbnail: '/images/initiatives/polyhouse-organic.jpg',
  },
  {
    id: 'vid-legacy-2022',
    title: '27+ Years of Dinabandhu Foundation: Education to Grassroots Empowerment',
    category: 'Institutional',
    duration: '06:20',
    location: 'Bhubaneswar, Odisha',
    summary:
      'Tracing the Foundation’s journey from Dr. B. B. Panigrahi, IRS (Retd.)’s 2022 vision in memory of Dr. B. B. Panigrahi, IRS (Retd.) to 10,000+ lives touched.',
    thumbnail: '/images/initiatives/plastic-free-meeting.jpg',
  },
];

export const PRESS_HIGHLIGHTS: PressHighlight[] = [
  {
    id: 'solar-media-briefing',
    publication: 'Regional Press • Bhubaneswar Solar Array',
    date: 'January 2025',
    category: 'Environment',
    headline: 'Media Briefing on Clean Solar Infrastructure',
    summary:
      'Chairperson Smt. Smitarani Panigrahi interacting with regional press at the newly commissioned rooftop solar installation.'
  },
  {
    id: 'press-1',
    publication: 'Regional Development Desk • Odisha',
    date: 'November 2026',
    category: 'Skill Development',
    headline: '2,000+ Rural Youth Certified in Green & Renewable Energy Trades Across Coastal Odisha',
    summary:
      'Coverage spotlighting SkillEM’s practical transition from classroom training in Bhadrak and Bhubaneswar to local micro-entrepreneurship.',
  },
  {
    id: 'press-2',
    publication: 'CSR & Governance Brief • Eastern India',
    date: 'August 2026',
    category: 'Corporate CSR',
    headline: 'Indevin Highlighted for Audited Schedule VII CSR Execution Across 200+ Villages',
    summary:
      'Recognition of Dinabandhu Foundation’s Section 12AA & 80G accountability framework linking higher technical academia with rural outreach.',
  },
  {
    id: 'press-3',
    publication: 'Public Health & Climate Digest',
    date: 'September 2026',
    category: 'Health & Climate',
    headline: 'Bay of Bengal Mangrove Belt & Mobile Diagnostic Camps Strengthen Coastal Resilience',
    summary:
      'Feature examining dual climate-protection and preventive healthcare drives across Puri, Kendrapara, and Ganjam rural blocks.',
  },
];
