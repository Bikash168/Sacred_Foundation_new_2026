export interface PublicationItem {
  id: string;
  title: string;
  type: string;
  period: string;
  size: string;
  description: string;
  highlights: string[];
}

export interface PublicationSectionConfig {
  id: 'annual-reports' | 'impact-reports' | 'newsletters' | 'event-reports';
  href: string;
  navLabel: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  summaryBannerTitle: string;
  summaryBannerText: string;
  items: PublicationItem[];
}

export interface BlogArticle {
  id: string;
  category: 'women' | 'skills' | 'health' | 'environment';
  categoryLabel: string;
  title: string;
  authorOrSubject: string;
  district: string;
  sdg: string;
  date: string;
  readTime: string;
  excerpt: string;
  content: string[];
  outcomeStat: string;
  image: string;
}

export const PUBLICATION_SECTIONS: Record<
  PublicationSectionConfig['id'],
  PublicationSectionConfig
> = {
  'annual-reports': {
    id: 'annual-reports',
    href: '/blog/annual-reports',
    navLabel: 'Annual Reports',
    eyebrow: 'BLOG & PUBLICATIONS â€¢ ANNUAL REPORTS',
    title: 'Annual Audited Reports & Statutory Disclosures',
    subtitle:
      'Transparent financial statements, Indian Trust Act 1882 governance records, Section 12AA & 80G utilization compliance, and statewide Odisha program summaries.',
    summaryBannerTitle: 'Committed to 100% Statutory Transparency Since 2022',
    summaryBannerText:
      'Every annual report compiles audited balance sheets, CSR fund utilization certificates, trustee governance reviews, and beneficiary headcounts across 10 Odisha districts.',
    items: [
      {
        id: 'ar-2025-26',
        title: 'Annual Audited Report 2025â€“26',
        type: 'Statutory Report',
        period: 'FY 2025â€“26',
        size: '2.4 MB â€¢ PDF',
        description:
          'Comprehensive financial statements, 12AA/80G compliance audit, Indevin CSR apex deployment metrics, and beneficiary reach across 200+ Odisha villages.',
        highlights: [
          '10 Operational Districts Served across Coastal & Highland Odisha',
          'Full 12AA & 80G Income Tax Exemption Audit Statement',
          'Detailed vertical breakdowns: Trident, SkillEM & Indevin',
        ],
      },
      {
        id: 'ar-2024-25',
        title: 'Annual Audited Report 2024â€“25',
        type: 'Statutory Report',
        period: 'FY 2024â€“25',
        size: '2.2 MB â€¢ PDF',
        description:
          'Financial audit summary covering rural health vans in Ganjam and Puri, Bhadrak SkillEM training cohorts, and green skills acceleration milestones.',
        highlights: [
          '2,000+ youth milestone across green & technical skill programs',
          '400+ families reached per coastal screening cycle',
          'Schedule VII CSR utilization certificates attached',
        ],
      },
      {
        id: 'ar-2023-24',
        title: 'Annual Trust Overview & Financial Summary 2023â€“24',
        type: 'Governance Archive',
        period: 'FY 2023â€“24',
        size: '1.9 MB â€¢ PDF',
        description:
          'Silver Jubilee reflection marking 25 years of Dinabandhu Foundationâ€™s service alongside audited program expenditure and institutional expansion.',
        highlights: [
          '25-Year Trust Journey from Bhadrak to 10 Odisha Districts',
          '10,000+ Trident Academy alumni & community impact baseline',
          'District field staff expansion to 20+ full-time members',
        ],
      },
    ],
  },
  'impact-reports': {
    id: 'impact-reports',
    href: '/blog/impact-reports',
    navLabel: 'Impact Reports',
    eyebrow: 'BLOG & PUBLICATIONS â€¢ IMPACT REPORTS',
    title: 'Thematic Impact Assessments & Outcome Studies',
    subtitle:
      'Evidence-based evaluations measuring youth job placements, household income gains, reduced monsoon morbidity, coastal afforestation, and UN SDG progress.',
    summaryBannerTitle: 'Measurable Progress Across Health, Environment & Skills',
    summaryBannerText:
      'Prepared alongside academic mentors and Indevin CSR field monitors, these studies document baseline-to-endline outcomes across every intervention.',
    items: [
      {
        id: 'ir-green-skills',
        title: 'Impact Assessment Report: Green Skills & Youth Livelihoods',
        type: 'Impact Report',
        period: '2024â€“2026',
        size: '3.8 MB â€¢ PDF',
        description:
          'Detailed analysis of 2,000+ trained youth across solar rooftop maintenance, agro-waste composting, and SkillEM trades showing income stability and local entrepreneurship.',
        highlights: [
          'Reduced distressed rural youth migration in Bhadrak & Balasore',
          'â‚¹18,000+ average monthly earnings reported by certified solar micro-entrepreneurs',
          'Direct alignment with UN SDG 1 (No Poverty) & SDG 13 (Climate Action)',
        ],
      },
      {
        id: 'ir-health-water',
        title: 'Grassroots Health & Water Screening Report',
        type: 'Field Study',
        period: '2025â€“2026',
        size: '1.9 MB â€¢ PDF',
        description:
          'Clinical findings from mobile preventive clinics in Ganjam, Jagatsinghpur, Koraput, and Puri tracking borewell chlorination, diabetes/BP screening, and maternal nutrition.',
        highlights: [
          '65% reduction in seasonal water-borne illness cases across participating villages',
          '400+ families screened per Ganjam rural camp cycle',
          'Kitchen garden adoption paired with maternal anaemia awareness',
        ],
      },
      {
        id: 'ir-csr-portfolio',
        title: 'Indevin CSR Apex Portfolio & Monitoring Framework',
        type: 'CSR Impact Deck',
        period: 'Current Edition',
        size: '4.1 MB â€¢ PDF',
        description:
          'Overview of corporate partnership frameworks, geo-tagged beneficiary tracking, Schedule VII project matrices, and social re-engineering models.',
        highlights: [
          'District-ready CSR intervention blueprints across 10 districts',
          'Baseline, midline, and endline verification templates',
          'Academic water & environmental validation via Bhubaneswar labs',
        ],
      },
    ],
  },
  newsletters: {
    id: 'newsletters',
    href: '/blog/newsletters',
    navLabel: 'Newsletters',
    eyebrow: 'BLOG & PUBLICATIONS â€¢ NEWSLETTERS',
    title: 'Quarterly Field Newsletters & Village Dispatches',
    subtitle:
      'Regular bulletins sharing field highlights from Women SHG tailoring hubs, Koraput tribal nurseries, mobile clinic routes, and youth placement drives.',
    summaryBannerTitle: 'Fresh Stories From 200+ Odisha Villages Every Quarter',
    summaryBannerText:
      'Read concise quarterly roundups sent to our alumni, volunteers, corporate CSR partners, and institutional stakeholders.',
    items: [
      {
        id: 'nl-q4-2026',
        title: 'Quarterly Field Newsletter: Voices from Coastal & Highland Odisha',
        type: 'Newsletter â€¢ Issue 12',
        period: 'Q4 2026',
        size: '1.4 MB â€¢ PDF',
        description:
          'Spotlights Puri SHG school-uniform contracts, Koraput native sapling distributions, and upcoming Green Skilling Conclave preparations in Bhubaneswar.',
        highlights: [
          '12-member Puri SHG reaches 100% micro-credit repayment',
          '25,000 coastal & forest saplings planted with village councils',
          'Schedule for December Bhubaneswar Conclave & student internships',
        ],
      },
      {
        id: 'nl-q3-2026',
        title: 'Quarterly Field Newsletter: Water Audits & Monsoon Health Camps',
        type: 'Newsletter â€¢ Issue 11',
        period: 'Q3 2026',
        size: '1.2 MB â€¢ PDF',
        description:
          'Covers borewell water testing in Ganjam, mobile preventive medical outreach in Koraput tribal hamlets, and Nuapada rainwater harvesting setups.',
        highlights: [
          '15 Koraput tribal hamlets reached by mobile health van',
          '60 Balasore vegetable farmers adopt bio-fertilizer from agro-waste',
          'Monsoon hygiene & chlorination demonstrations across 10 districts',
        ],
      },
      {
        id: 'nl-q2-2026',
        title: 'Quarterly Field Newsletter: Youth Skilling & Campus Innovation',
        type: 'Newsletter â€¢ Issue 10',
        period: 'Q2 2026',
        size: '1.3 MB â€¢ PDF',
        description:
          'Highlights DDU-GKY/PMKVY classroom expansions at Bhadrak SkillEM Center alongside Trident Academy student community outreach.',
        highlights: [
          'New practical electrical & digital readiness cohorts graduated',
          'Bhubaneswar lab water-testing partnerships launched',
          'Volunteer & student summer internship reflections',
        ],
      },
    ],
  },
  'event-reports': {
    id: 'event-reports',
    href: '/blog/event-reports',
    navLabel: 'Event Reports',
    eyebrow: 'BLOG & PUBLICATIONS â€¢ EVENT REPORTS',
    title: 'Conclave Proceedings & Event Documentation',
    subtitle:
      'Post-event summaries, whitepapers, health yatra tallies, and youth mobilization reports from Dinabandhu Foundation conclaves and camps.',
    summaryBannerTitle: 'Documenting Every Gathering, Health Yatra & Mobilization Camp',
    summaryBannerText:
      'Each public event concludes with an attendance summary, stakeholder takeaways, and follow-up action items for district coordinators.',
    items: [
      {
        id: 'er-skilling-conclave',
        title: 'Event Report: Annual Skilling & Developed Odisha 2036 Conclave',
        type: 'Event Proceedings',
        period: 'August 2026',
        size: '2.1 MB â€¢ PDF',
        description:
          'Proceedings and whitepaper examining public-private CSR models for rural green employment and technical employability across Eastern India.',
        highlights: [
          'Industry, SkillEM trainers, and academic leaders on one platform',
          'Action roadmap aligned with Developed Odisha 2036 & Viksit Bharat 2047',
          'Keynote insights from Foundation Mentor Dr. B. B. Panigrahi',
        ],
      },
      {
        id: 'er-health-yatra',
        title: 'Field Event Dossier: Coastal Health & Safe Water Yatra',
        type: 'Health Camp Report',
        period: '2026 Cycle',
        size: '1.7 MB â€¢ PDF',
        description:
          'District-wise camp log covering blood pressure, diabetes, maternal haemoglobin screenings, and safe water testing across Puri and Ganjam.',
        highlights: [
          'Documented patient counselling & doctor referral protocols',
          'Borewell chlorine treatment & household hygiene takeaways',
          'ASHA & panchayat coordination summaries',
        ],
      },
      {
        id: 'er-mobilization-drives',
        title: 'Summary Report: DDU-GKY & PMKVY Rural Youth Mobilization Drives',
        type: 'Training Report',
        period: '2025â€“2026',
        size: '1.5 MB â€¢ PDF',
        description:
          'Outcome brief detailing district counselling sessions in Bhadrak, Khordha, and Nuapada connecting rural school leavers to certified trades.',
        highlights: [
          'Career orientation attendance across coastal & dryland blocks',
          'Trade preference mapping: solar, electrical, tailoring & IT literacy',
          'Parent counselling highlights supporting young women trainees',
        ],
      },
    ],
  },
};

export const BLOG_STORIES: BlogArticle[] = [
  {
    id: 'puspalata-shg',
    category: 'women',
    categoryLabel: 'Womenâ€™s Self-Reliance',
    title: 'A Young Woman Finding Her Voice Through Tailoring & Micro-Enterprise',
    authorOrSubject: 'Puspalata Mohanty',
    district: 'Puri District',
    sdg: 'SDG 5 & SDG 10',
    date: 'November 2026',
    readTime: '4 min read',
    excerpt:
      'Leading a 12-member Self-Help Group supplying school uniforms to local institutions, earning steady independent income and speaking with confidence in her panchayat.',
    content: [
      'Before joining Dinabandhu Foundationâ€™s local stitching and micro-enterprise workshop, most women in Puspalata Mohantyâ€™s coastal village had never managed independent savings or formal buyer orders.',
      'Through practical apparel design training, group bookkeeping, and market linkage workshops, Puspalata organized a 12-member Womenâ€™s Self-Help Group producing school uniforms and reusable cloth bags for neighboring schools.',
      'Today, the group manages regular monthly supply contracts with 100% micro-credit disciplineâ€”demonstrating how dignity of livelihood empowers women to participate confidently in household and community decisions.',
    ],
    outcomeStat: '12 Women Earning â€¢ 100% Micro-Credit Discipline',
    image: '/images/initiatives/odisha-womens-conclave.jpg',
  },
  {
    id: 'ranjan-solar',
    category: 'skills',
    categoryLabel: 'Green Skills & Livelihoods',
    title: 'Staying in His Village: A Solar Technicianâ€™s Journey',
    authorOrSubject: 'Ranjan Barik',
    district: 'Bhadrak District',
    sdg: 'SDG 1 & SDG 13',
    date: 'October 2026',
    readTime: '3 min read',
    excerpt:
      'Trained under the SkillEM green skills program, Ranjan now manages decentralized solar rooftops across 6 neighboring villages without needing to migrate to distant cities.',
    content: [
      'Like many young graduates across rural Bhadrak, Ranjan Barik once assumed steady technical employment meant migrating hundreds of kilometers away to metropolitan cities.',
      'After completing hands-on solar installation, inverter diagnostics, and clean-energy maintenance training through Dinabandhu Foundationâ€™s SkillEM vertical, he launched a local maintenance service covering 6 surrounding villages.',
      'With over 45 rooftop solar installations supported locally, green skilling turned clean energy adoption into sustainable village-level entrepreneurship earning â‚¹18,000+ monthly.',
    ],
    outcomeStat: 'â‚¹18,000+ Monthly Earnings â€¢ 45 Solar Units Supported',
    image: '/images/initiatives/solar-inauguration.jpg',
  },
  {
    id: 'sanatan-water',
    category: 'health',
    categoryLabel: 'Public Health & Water',
    title: 'Eradicating Monsoon Diarrhea Through Community Water Audits',
    authorOrSubject: 'Sanatan Nayak & Village Council',
    district: 'Ganjam District',
    sdg: 'SDG 3 & SDG 6',
    date: 'September 2026',
    readTime: '4 min read',
    excerpt:
      'Collaborated with Dinabandhu Foundation mobile health outreach to test tube wells, repair pipeline leakages, and equip rural families with practical water sanitization practices.',
    content: [
      'Every monsoon, recurring water-borne illnesses disrupted schooling and household health in rural pockets of Ganjam district.',
      'Working alongside Dinabandhu Foundationâ€™s preventive health outreach team, local volunteers tested village borewells, flagged damaged distribution lines for immediate repair, and organized door-to-door chlorination and safe storage demonstrations.',
      'Within one season, participating hamlets achieved a 65% reduction in seasonal water-borne illness cases across 400+ screened households.',
    ],
    outcomeStat: '65% Fewer Illness Cases â€¢ 400+ Families Screened',
    image: '/images/initiatives/mega-blood-donation.jpg',
  },
  {
    id: 'subrat-agro-waste',
    category: 'environment',
    categoryLabel: 'Environment & Green Farming',
    title: 'Converting 25 Tons of Crop Stubble into Organic Village Compost',
    authorOrSubject: 'Subrat Jena & Farmers Cohort',
    district: 'Balasore District',
    sdg: 'SDG 12 & SDG 13',
    date: 'August 2026',
    readTime: '4 min read',
    excerpt:
      'Armed with vermicomposting and green waste management skills, Subrat transformed seasonal agricultural residue into clean organic manure serving 60 local vegetable growers.',
    content: [
      'Post-harvest stubble burning in northern coastal fields previously eroded topsoil microbes and added heavy smoke to neighboring villages.',
      'Following practical workshops on vermicomposting and bio-waste processing, Subrat helped set up village-level composting pits turning discarded crop residue into rich organic manure.',
      'Today, 25 metric tons of agricultural waste has been diverted from burning, directly cutting chemical fertilizer expenses for 60 neighboring vegetable farmers.',
    ],
    outcomeStat: '25 Metric Tons Diverted â€¢ 60 Local Farmers Benefited',
    image: '/images/initiatives/compost-unit.jpg',
  },
];
