export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  category: 'all' | 'health' | 'skilling' | 'environment' | 'community' | 'campus';
  categoryLabel: string;
  location: string;
  date: string;
  description: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'init-solar-inauguration',
    src: '/images/initiatives/solar-inauguration.jpg',
    title: 'Rooftop On-Grid Solar System Inauguration',
    category: 'environment',
    categoryLabel: 'Environment',
    location: 'Bhubaneswar Hostels Rooftop',
    date: 'January 2025',
    description: 'Chairperson Smt. Smitarani Panigrahi inaugurating the on-grid rooftop solar power plant advancing clean renewable campus energy.'
  },
  {
    id: 'init-solar-press',
    src: '/images/initiatives/solar-press-interview.jpg',
    title: 'Media Briefing on Clean Solar Infrastructure',
    category: 'environment',
    categoryLabel: 'Environment',
    location: 'Bhubaneswar Solar Array',
    date: 'January 2025',
    description: 'Chairperson Smt. Smitarani Panigrahi interacting with regional press at the newly commissioned rooftop solar installation.'
  },
  {
    id: 'init-compost',
    src: '/images/initiatives/compost-unit.jpg',
    title: 'Automated Organic Composting Machine',
    category: 'environment',
    categoryLabel: 'Environment',
    location: 'Bhubaneswar Eco Campus',
    date: 'Zero-Waste Initiative',
    description: 'In-house automated composting plant converting organic biomass and campus kitchen waste into rich natural bio-fertilizer.'
  },
  {
    id: 'init-stp',
    src: '/images/initiatives/stp-water-plant.jpg',
    title: 'Sewage Treatment Plant (MBBR & UV Recycling)',
    category: 'environment',
    categoryLabel: 'Environment',
    location: 'Bhubaneswar Water Care Unit',
    date: 'Water Conservation',
    description: 'Moving Bed Biofilm Reactor (MBBR) sewage treatment and UV purification plant recycling water sustainably.'
  },
  {
    id: 'init-bins',
    src: '/images/initiatives/waste-segregation-bins.jpg',
    title: 'Three-Stream Source Waste Segregation System',
    category: 'environment',
    categoryLabel: 'Environment',
    location: 'Campus & Field Hubs',
    date: 'Zero-Waste Drive',
    description: 'Color-coded Dry, Wet, and Plastic waste segregation stations promoting responsible sorting habits across students and staff.'
  },
  {
    id: 'init-greenhouse',
    src: '/images/initiatives/greenhouse-saffron.jpg',
    title: 'Climate-Controlled Trident Green House',
    category: 'campus',
    categoryLabel: 'Campus & Facilities',
    location: 'Bhubaneswar Research Wing',
    date: 'Agri-Tech Innovation',
    description: 'Fully air-conditioned poly house cultivating saffron, exotic flowers, and research crops under controlled micro-climates.'
  },
  {
    id: 'init-polyhouse',
    src: '/images/initiatives/polyhouse-organic.jpg',
    title: 'Medicinal Plants & Organic Vegetables Poly House',
    category: 'environment',
    categoryLabel: 'Environment',
    location: 'Bhubaneswar Botanical Wing',
    date: 'Sustainable Farming',
    description: 'Protected cultivation hub supporting medicinal flora, orchids, and chemical-free organic fruit and vegetable farming.'
  },
  {
    id: 'init-blood-1',
    src: '/images/initiatives/blood-donation-camp-1.jpg',
    title: 'Voluntary Blood Donation & Youth Health Drive',
    category: 'health',
    categoryLabel: 'Public Health',
    location: 'Bhubaneswar Campus Hall',
    date: 'Community Health',
    description: 'NSS and Youth Red Cross volunteers coordinating safe blood donation alongside medical staff and donors.'
  },
  {
    id: 'init-blood-mega',
    src: '/images/initiatives/mega-blood-donation.jpg',
    title: 'Mega Blood Donation Camp With BMC Blood Bank',
    category: 'health',
    categoryLabel: 'Public Health',
    location: 'Trident Campus, Bhubaneswar',
    date: 'March 2024',
    description: 'NSS & Youth Red Cross Mega Blood Donation Camp organized in collaboration with BMC Blood Bank and Sri Satya Sai Seva Organization.'
  },
  {
    id: 'init-swachhta',
    src: '/images/initiatives/swachhta-shramdaan.jpg',
    title: 'Shramdaan Swachhta Cleanliness Campaign',
    category: 'community',
    categoryLabel: 'Community Welfare',
    location: 'Bhubaneswar Campus Grounds',
    date: 'Swachhta Drive',
    description: 'Leadership, faculty, and NSS student volunteers joining hands in a morning cleanliness and community hygiene drive.'
  },
  {
    id: 'init-plastic-free',
    src: '/images/initiatives/plastic-free-meeting.jpg',
    title: 'Plastic-Free Campus Policy Review Meet',
    category: 'campus',
    categoryLabel: 'Campus & Facilities',
    location: 'Boardroom, Bhubaneswar',
    date: 'Sustainability Review',
    description: 'Smt. Smitarani Panigrahi and senior coordinators reviewing action plans for eliminating single-use plastics.'
  },
  {
    id: 'init-womens-conclave',
    src: '/images/initiatives/odisha-womens-conclave.jpg',
    title: 'Odisha Women’s Conclave Youth Delegation',
    category: 'community',
    categoryLabel: 'Community Welfare',
    location: 'Jayadev Bhawan, Bhubaneswar',
    date: 'December 2023',
    description: 'Volunteers and leadership team representing Ever Green Forum & Dinabandhu Foundation initiatives at Odisha Women’s Conclave.'
  },
  {
    id: 'init-bput-conclave',
    src: '/images/initiatives/bput-research-conclave.jpg',
    title: 'BPUT Research Conclave at Trident Campus',
    category: 'skilling',
    categoryLabel: 'Skill Development',
    location: 'Trident Academy of Technology',
    date: 'December 2023',
    description: 'Academic and engineering researchers convening on applied science, engineering innovation, and regional development.'
  },
  {
    id: 'init-odsic',
    src: '/images/initiatives/odsic-project-competition.jpg',
    title: 'ODSIC 2024 Innovative Project Competition',
    category: 'skilling',
    categoryLabel: 'Skill Development',
    location: 'TAT Auditorium, Bhubaneswar',
    date: '2024 Edition',
    description: 'Odisha Diploma Students Innovative Project Competition nurturing practical technical prototypes and industry skills.'
  },
  {
    id: 'init-trash-craft',
    src: '/images/initiatives/trash-to-craft.jpg',
    title: 'Best-Out-Of-Waste Eco Fashion & Upcycling Showcase',
    category: 'skilling',
    categoryLabel: 'Skill Development',
    location: 'Student Activity Wing',
    date: 'Eco Innovation',
    description: 'Students designing wearable apparel and creative crafts purely from recycled newspapers, packaging, and discarded materials.'
  },
  {
    id: 'photo-yoga',
    src: '/images/pillars/pillar-health.jpg',
    title: 'Community Yoga, Meditation & Holistic Health Program',
    category: 'health',
    categoryLabel: 'Public Health',
    location: 'Bhubaneswar Campus & Field Centers',
    date: 'Wellness Initiative',
    description: 'Promoting holistic health, stress management, and daily physical well-being through guided yoga and mindfulness sessions.'
  },
  {
    id: 'photo-solar',
    src: '/images/pillars/pillar-environment.jpg',
    title: 'Rooftop Solar Renewable Energy Clean Power Array',
    category: 'environment',
    categoryLabel: 'Environment',
    location: 'Academic Campus & Green Hub',
    date: 'Clean Energy Track',
    description: 'Harnessing rooftop solar power for sustainable campus operations and imparting green solar skills to youth.'
  },
  {
    id: 'photo-library',
    src: '/images/pillars/pillar-skill.jpg',
    title: 'Higher Technical Education & Academic Library Hub',
    category: 'skilling',
    categoryLabel: 'Skill Development',
    location: 'Bhubaneswar Academic Wing',
    date: 'Educational Wing',
    description: 'Comprehensive research and engineering library infrastructure supporting technical students with world-class books and journals.'
  },
  {
    id: 'photo-1',
    src: '/images/drive/photo_38_IMG_20250712_125403.jpg',
    title: 'Women SHG Tailoring & Handicraft Workshop',
    category: 'skilling',
    categoryLabel: 'Skill Development',
    location: 'Bhadrak Training Centre',
    date: 'July 2025',
    description: 'Empowering rural women through certified stitching, embroidery, and micro-enterprise bookkeeping.'
  },
  {
    id: 'photo-2',
    src: '/images/drive/photo_15_472067853_122132348918513320_7317603235333479596_n.jpg',
    title: 'Mobile Diagnostic Clinic & Preventive Health Camp',
    category: 'health',
    categoryLabel: 'Public Health',
    location: 'Puri Coastal Hamlets',
    date: 'Field Initiative',
    description: 'Doctor consultations, blood glucose screening, and free essential medicines for coastal families.'
  },
  {
    id: 'photo-3',
    src: '/images/drive/photo_43_IMG_20250712_134816.jpg',
    title: 'Practical Hands-on Vocational Training Lab',
    category: 'skilling',
    categoryLabel: 'Skill Development',
    location: 'Vocational Hub, Bhubaneswar',
    date: 'SkillEM Workshop',
    description: 'Technical equipment handling, electrical assembly, and modern trade skilling for youth.'
  },
  {
    id: 'photo-4',
    src: '/images/drive/photo_6_385022059_819309399981698_5885252841370628177_n.jpg',
    title: 'Grassroots Community Awareness & Health Outreach',
    category: 'health',
    categoryLabel: 'Public Health',
    location: 'Ganjam District',
    date: 'Community Outreach',
    description: 'Maternal health counseling, clean drinking water awareness, and seasonal fever prevention.'
  },
  {
    id: 'photo-5',
    src: '/images/drive/photo_47_IMG_20251219_155359.jpg',
    title: 'Panchayat Youth Mobilization & Environmental Drive',
    category: 'environment',
    categoryLabel: 'Environment',
    location: 'Kendrapara Mangrove Belt',
    date: 'Eco Restoration',
    description: 'Youth-led native tree plantation, coastal cyclone barrier planting, and clean pond sanitation.'
  },
  {
    id: 'photo-6',
    src: '/images/drive/photo_45_IMG_20251219_155051.jpg',
    title: 'Village Gram Sabha Engagement & SHG Microfinance',
    category: 'community',
    categoryLabel: 'Community Welfare',
    location: 'Balasore Rural District',
    date: 'Field Council',
    description: 'Facilitating village micro-enterprises, livelihood seed grants, and women-led cooperative networks.'
  },
  {
    id: 'photo-7',
    src: '/images/drive/photo_1__MG_2324.JPG',
    title: 'Certified Trainees Graduation & Certification Convocation',
    category: 'skilling',
    categoryLabel: 'Skill Development',
    location: 'Main Training Campus',
    date: 'Annual Convocation',
    description: 'Graduating batch receiving government-recognized vocational trade certificates with placement linkages.'
  },
  {
    id: 'photo-8',
    src: '/images/drive/photo_7_385022926_819309253315046_273852854398458510_n.jpg',
    title: 'Outdoor Interactive Health & Hygiene Workshop',
    category: 'health',
    categoryLabel: 'Public Health',
    location: 'Nuapada Western Odisha',
    date: 'Safe Water Yatra',
    description: 'Demonstrating chlorine water purification, ORS preparation, and personal sanitation habits.'
  },
  {
    id: 'photo-9',
    src: '/images/drive/photo_35_Facilities12.JPG',
    title: 'Foundation IT & Technical Educational Infrastructure',
    category: 'campus',
    categoryLabel: 'Campus & Facilities',
    location: 'Bhubaneswar Academic Wing',
    date: 'Educational Wing',
    description: 'Modern computer lab and classroom facilities serving first-generation rural college students.'
  },
  {
    id: 'photo-10',
    src: '/images/drive/photo_40_IMG_20250712_130414.jpg',
    title: 'Specialized Garment Technology & Apparel Skill Lab',
    category: 'skilling',
    categoryLabel: 'Skill Development',
    location: 'Bhadrak Center',
    date: 'SkillEM Workshop',
    description: 'Professional industrial stitching machine practice designed for immediate export garment factory hiring.'
  },
  {
    id: 'photo-11',
    src: '/images/drive/photo_18_475788975_122138965892513320_4797780344660842673_n.jpg',
    title: 'Community Sapling Distribution & Organic Farming Session',
    category: 'environment',
    categoryLabel: 'Environment',
    location: 'Mayurbhanj District',
    date: 'Green Odisha Drive',
    description: 'Distributing fruit-bearing indigenous saplings and teaching vermicomposting to smallholder farmers.'
  },
  {
    id: 'photo-12',
    src: '/images/drive/photo_10_385363863_819309229981715_364656010134523861_n.jpg',
    title: 'Maternal Nutrition & Early Child Care Consultation',
    category: 'health',
    categoryLabel: 'Public Health',
    location: 'Koraput Tribal Block',
    date: 'Nutrition Program',
    description: 'Doorstep nutritional assessment, iron folic acid distribution, and dietary guidance for new mothers.'
  },
  {
    id: 'photo-13',
    src: '/images/drive/photo_44_IMG_20251219_154821.jpg',
    title: 'Safe Drinking Water Audit & Sanitation Drive',
    category: 'environment',
    categoryLabel: 'Environment',
    location: 'Jagatsinghpur Coastal Belt',
    date: 'Jal Shakti Initiative',
    description: 'Testing arsenic and salinity levels in village borewells and chlorinating community water tanks.'
  },
  {
    id: 'photo-14',
    src: '/images/drive/photo_24_649725186_17900227023241395_1965993920680395895_n.jpg',
    title: 'Rural Youth Leadership & Self-Help Group Council',
    category: 'community',
    categoryLabel: 'Community Welfare',
    location: 'Khordha Field Unit',
    date: 'Gram Swaraj Meet',
    description: 'Facilitating village dispute resolution, self-reliance committees, and educational scholarship access.'
  },
  {
    id: 'photo-15',
    src: '/images/drive/photo_37_IMG_20240229_114035.jpg',
    title: 'Vocational Training Centre Entrance & Orientation Wing',
    category: 'campus',
    categoryLabel: 'Campus & Facilities',
    location: 'Bhadrak Campus',
    date: 'Skill Infrastructure',
    description: 'The foundation vocational training complex welcoming hundreds of rural aspirants every season.'
  },
  {
    id: 'photo-16',
    src: '/images/drive/photo_49_IMG_20251219_155507.jpg',
    title: 'Field Workers & Beneficiary Community Assembly',
    category: 'community',
    categoryLabel: 'Community Welfare',
    location: 'Coastal Village Center',
    date: 'Annual Gathering',
    description: 'Celebrating multi-generational transformations with grassroots village elders and student alumni.'
  }
];
