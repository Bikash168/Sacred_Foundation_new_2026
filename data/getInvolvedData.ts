export type GetInvolvedPathwayId =
  | 'volunteer'
  | 'corporate-csr-partnership'
  | 'collaborate'
  | 'fundraise'
  | 'internship';

export interface OpportunityTrack {
  title: string;
  desc: string;
  commitment: string;
}

export interface GetInvolvedPathway {
  id: GetInvolvedPathwayId;
  href: string;
  navLabel: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  badge: string;
  sectionHeading: string;
  sectionDescription: string;
  image: string;
  imageAlt: string;
  formTitle: string;
  formOrgLabel?: string;
  formOrgPlaceholder?: string;
  defaultInterest: string;
  interestOptions: string[];
  tracks: OpportunityTrack[];
  benefits: string[];
  extraCta?: {
    label: string;
    href: string;
  };
}

export const GET_INVOLVED_PATHWAYS: GetInvolvedPathway[] = [
  {
    id: 'volunteer',
    href: '/get-involved/volunteer',
    navLabel: 'Volunteer',
    eyebrow: 'GET INVOLVED â€¢ VOLUNTEER ON GROUND',
    title: 'Volunteer With Rural & Coastal Odisha Communities',
    subtitle:
      'Contribute your time, skills, and empathy alongside our field staff in mobile preventive health camps, native tree plantations, water-testing drives, and youth mentoring.',
    badge: 'Community Action',
    sectionHeading: 'On-Ground Volunteering Opportunities',
    sectionDescription:
      'Whether you are a student, medical practitioner, engineer, educator, or retired professional, your grassroots participation accelerates lasting community change.',
    image: '/images/initiatives/swachhta-shramdaan.jpg',
    imageAlt: 'Dinabandhu Foundation field medical and community volunteering outreach',
    formTitle: 'Apply to Volunteer With Us',
    defaultInterest: 'Mobile Health Camps & Preventive Screening',
    interestOptions: [
      'Mobile Health Camps & Preventive Screening',
      'Native Tree Plantation & Watershed Stewardship',
      'Youth Career Counselling & Digital Literacy',
      'Women SHG Bookkeeping & Craft Mentoring',
      'Disaster Preparedness & Village Awareness Drives',
    ],
    tracks: [
      {
        title: 'Preventive Health & Water Drives',
        desc: 'Support our Southern Coastal Health Van teams with community registration, vitals coordination, and hygiene sessions.',
        commitment: 'Weekend / Camp-Based',
      },
      {
        title: 'Green Odisha Plantation & Eco-Clubs',
        desc: 'Mobilize school eco-clubs and village nurseries across Puri, Kendrapara, and Bhadrak for native sapling drives.',
        commitment: 'Seasonal & Flexible',
      },
      {
        title: 'Youth Skill & Digital Mentorship',
        desc: 'Coach DDU-GKY and PMKVY trainees at SkillEM centers in spoken English, digital tools, and interview readiness.',
        commitment: '2â€“6 Hours / Week',
      },
    ],
    benefits: [
      'Direct field immersion across 10 districts and 200+ villages in Odisha',
      'Orientation and safety coordination from experienced Indevin & SkillEM staff',
      'Official Certificate of Volunteering Impact upon completion',
    ],
  },
  {
    id: 'corporate-csr-partnership',
    href: '/get-involved/corporate-csr-partnership',
    navLabel: 'Corporate CSR Partnership',
    eyebrow: 'GET INVOLVED â€¢ CORPORATE CSR PARTNERSHIP',
    title: 'Corporate CSR Partnerships Under Schedule VII',
    subtitle:
      'Deploy statutory corporate CSR mandates seamlessly across Odisha with Section 12AA & 80G tax compliance, audited utilization certificates, and Indevin apex field execution.',
    badge: '12AA & 80G Certified',
    sectionHeading: 'Transparent CSR Apex Integration via Indevin',
    sectionDescription:
      'Registered since 2022 under the Indian Trust Act 1882, Dinabandhu Foundation executes end-to-end district programs with baseline surveys, geo-tagged monitoring, and academic backing from Trident Academy of Technology.',
    image: '/images/initiatives/bput-research-conclave.jpg',
    imageAlt: 'Bhubaneswar Tech Campus and CSR Coordination Infrastructure',
    formTitle: 'Initiate a Corporate CSR Partnership Inquiry',
    formOrgLabel: 'Company / Organization Name *',
    formOrgPlaceholder: 'e.g., Odisha Infrastructure / Energy Corp.',
    defaultInterest: 'Skill Development & Green Jobs (SkillEM)',
    interestOptions: [
      'Skill Development & Green Jobs (SkillEM)',
      'Preventive Healthcare & Mobile Medical Clinics',
      'Environment, Afforestation & Water Conservation',
      'Adopt-a-Village Integrated Rural Transformation',
      'Higher Education Scholarships & STEM Labs',
    ],
    tracks: [
      {
        title: 'Turnkey CSR Project Execution',
        desc: 'Need assessment, beneficiary onboarding, milestone tracking, and audited utilization reports delivered end-to-end.',
        commitment: 'Multi-Quarter / Annual',
      },
      {
        title: 'Skill Center & Trade Sponsorship',
        desc: 'Sponsor placement-linked vocational batches in Bhadrak, Khordha, Balasore, or coastal industrial hubs.',
        commitment: 'Cohort-Based CSR',
      },
      {
        title: 'Mobile Clinic & Clean Water Adoption',
        desc: 'Fund district diagnostic vans, safe borewell testing, and maternal nutrition kits in Ganjam or Koraput.',
        commitment: 'Annual Healthcare Grant',
      },
    ],
    benefits: [
      'Section 12AA & 80G tax exemption credentials under Indian Income Tax Act, 1961',
      '100% Schedule VII (Companies Act, 2013) compliance with quarterly audit books',
      'Direct reach across 10 priority coastal, mineral, highland, and dryland districts',
    ],
    extraCta: {
      label: 'Open Full CSR Schedule VII Desk',
      href: '/csr-partnerships',
    },
  },
  {
    id: 'collaborate',
    href: '/get-involved/collaborate',
    navLabel: 'Collaborate / Partner With Us',
    eyebrow: 'GET INVOLVED â€¢ COLLABORATE & INSTITUTIONAL ALLIANCE',
    title: 'Collaborate & Partner With Dinabandhu Foundation',
    subtitle:
      'Join hands as an academic institution, NGO, government department, or technical network to co-design training curricula, field research, and community upliftment.',
    badge: 'Strategic Alliance',
    sectionHeading: 'Co-Creating Scalable Impact Through Institutional Synergy',
    sectionDescription:
      'Combining Trident Academy of Technology research labs, SkillEM vocational hubs, and Indevin grassroots field operations creates a high-leverage platform for joint programs.',
    image: '/images/initiatives/plastic-free-meeting.jpg',
    imageAlt: 'Field partnership and community training session in Odisha',
    formTitle: 'Propose an Institutional Collaboration',
    formOrgLabel: 'Institution / NGO / Department Name *',
    formOrgPlaceholder: 'University, NGO, Technical Body, or Agency',
    defaultInterest: 'Vocational Skilling & DDU-GKY/PMKVY Linkage',
    interestOptions: [
      'Vocational Skilling & DDU-GKY/PMKVY Linkage',
      'Water Quality, Biotech & Environmental Field Research',
      'NGO Co-Implementation in Odisha Districts',
      'Industry Employer Hiring & Placement Alliance',
      'Community Knowledge Exchange & Training Workshops',
    ],
    tracks: [
      {
        title: 'Academic & Research Partnerships',
        desc: 'Joint environmental monitoring, soil/water lab analysis, and socio-economic baseline studies with universities.',
        commitment: 'Research & MoU Based',
      },
      {
        title: 'Employer & Industry Placement Tie-Ups',
        desc: 'Recruit certified SkillEM technicians, green energy operators, and graduates directly into ethical jobs.',
        commitment: 'Ongoing Placement',
      },
      {
        title: 'NGO & Gram Panchayat Convergence',
        desc: 'Co-deliver health screenings, SHG market linkages, and watershed assets across overlapping rural blocks.',
        commitment: 'Regional Co-Delivery',
      },
    ],
    benefits: [
      'Access to 27+ years of grassroots trust and state-level institutional networks',
      'Laboratory and faculty collaboration via Bhubaneswar campuses',
      'Joint impact documentation aligned with UN SDGs 1, 3, 10 & 13',
    ],
  },
  {
    id: 'fundraise',
    href: '/get-involved/fundraise',
    navLabel: 'Fundraise For Us',
    eyebrow: 'GET INVOLVED â€¢ FUNDRAISE FOR ODISHA',
    title: 'Fundraise for Village Clinics, Green Skills & Women SHGs',
    subtitle:
      'Rally your workplace, alumni chapter, community network, or personal milestones to fund tangible grassroots equipment and scholarshipsâ€”backed by 80G tax benefits.',
    badge: 'Tax-Deductible Impact',
    sectionHeading: 'High-Leverage Grassroots Campaigns You Can Champion',
    sectionDescription:
      'Every rupee mobilized goes directly toward measurable village outcomesâ€”from solar repair toolkits for rural youth to kitchen-garden seeds and diagnostic test kits.',
    image: '/images/initiatives/odisha-womens-conclave.jpg',
    imageAlt: 'Women empowerment and community fundraising impact in Odisha',
    formTitle: 'Start a Fundraising Campaign With Us',
    formOrgLabel: 'Group / Alumni Chapter / Campaign Name (Optional)',
    formOrgPlaceholder: 'e.g., Class of 2018 Green Skills Drive',
    defaultInterest: 'Sponsor Mobile Health & Diagnostic Camps',
    interestOptions: [
      'Sponsor Mobile Health & Diagnostic Camps',
      'Fund Rural Youth Green Skill Scholarships',
      'Support Women SHG Sewing & Micro-Enterprise Kits',
      'Back Native Sapling & Water Harvesting Structures',
      'General Education & Community Welfare Endowment',
    ],
    tracks: [
      {
        title: 'Alumni & Campus Giving Circles',
        desc: 'Unite fellow graduates to sponsor full vocational trade cohorts or biotech/engineering scholarships.',
        commitment: 'Peer-to-Peer Drive',
      },
      {
        title: 'Employee Workplace Matching Campaigns',
        desc: 'Organize payroll-giving or wellness challenges in support of Odishaâ€™s remote rural & tribal clinics.',
        commitment: 'Team Campaign',
      },
      {
        title: 'Milestone & Memorial Tributes',
        desc: 'Dedicate birthdays, anniversaries, or memorials toward tree groves or village safe-water units.',
        commitment: 'Personal Tribute',
      },
    ],
    benefits: [
      'Eligible for 50% tax deduction under Section 80G of the Income Tax Act',
      'Transparent fund utilization updates and field story feedback',
      'Official fundraising endorsement letter and digital toolkit from our desk',
    ],
  },
  {
    id: 'internship',
    href: '/get-involved/internship',
    navLabel: 'Internship',
    eyebrow: 'GET INVOLVED â€¢ STUDENT INTERNSHIP PROGRAM',
    title: 'Student Internships Across Social Impact, Tech & Ecology',
    subtitle:
      'Gain hands-on experiential learning alongside our Bhubaneswar headquarters, SkillEM training hubs, and Indevin village teams in public health, engineering, MSW, and climate action.',
    badge: 'Certified Field Learning',
    sectionHeading: 'Experiential Internship Tracks for Driven Students',
    sectionDescription:
      'Open to undergraduate and postgraduate learners in Social Work (MSW), Public Health, Environmental Science, Engineering, Management, and Rural Development.',
    image: '/images/initiatives/odsic-project-competition.jpg',
    imageAlt: 'Student and youth learning at Dinabandhu Foundation training center',
    formTitle: 'Apply for a Foundation Internship',
    formOrgLabel: 'College / University & Degree Program *',
    formOrgPlaceholder: 'e.g., MSW / B.Tech / MPH â€” University Name',
    defaultInterest: 'Rural Field Research & Impact Documentation',
    interestOptions: [
      'Rural Field Research & Impact Documentation',
      'Public Health & Water Quality Survey Internship',
      'Environmental Conservation & Agroforestry Fieldwork',
      'SkillEM Curriculum, Placement & Digital Tracking',
      'CSR Reporting, Grant Research & Communications',
    ],
    tracks: [
      {
        title: 'Field Research & Impact Evaluation',
        desc: 'Conduct baseline-endline household surveys, SHG interviews, and evidence documentation across Odisha districts.',
        commitment: '4â€“12 Weeks (Field + Desk)',
      },
      {
        title: 'Public Health & Environmental Testing',
        desc: 'Assist mobile clinic outreach and technical water/soil sampling alongside Trident & Indevin specialists.',
        commitment: '6â€“8 Weeks (Summer / Winter)',
      },
      {
        title: 'CSR Analytics & Social Storytelling',
        desc: 'Compile district progress dashboards, SDG reports, and multimedia grassroots stories from field visits.',
        commitment: '4â€“10 Weeks (Hybrid)',
      },
    ],
    benefits: [
      'Direct mentorship from senior bureaucrats, educators, and field coordinators',
      'Official Internship Completion Certificate and Letter of Recommendation',
      'Practical portfolio building across real Schedule VII CSR and DDU-GKY projects',
    ],
  },
];
