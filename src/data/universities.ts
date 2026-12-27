export interface UniversityScoreBreakdown {
  nationalStanding: number; // Max 25 — NIRF 2024/2025 + NAAC accreditation
  aiResearchLabs: number;   // Max 20 — Dedicated AI/CV/NLP/Robotics centers
  aiCurriculum: number;     // Max 15 — B.Tech/M.Tech/PhD AI & Data Science breadth
  industryEcosystem: number;// Max 15 — Industry CoEs (NVIDIA/IBM/Microsoft/AWS), Practice School
  techHubAccess: number;    // Max 15 — Proximity to major Indian tech/AI hiring corridors
  campusAutonomy: number;   // Max 10 — Deemed/IoE/unitary agility for AI campus rollout
}

export interface UniversityEntry {
  id: string;
  name: string;
  shortName: string;
  city: string;
  state: string;
  region: 'South' | 'North' | 'West' | 'East';
  type: 'Deemed University' | 'Private University' | 'Non-Profit Autonomous';
  nirfEngg2025: string;
  naacGrade: string;
  established: number;
  scores: UniversityScoreBreakdown;
  highlights: string;
  aiLabs: string;
  publicSources: string;
  whyTopFive?: string;
}

export interface ScoringFeatureSpec {
  key: keyof UniversityScoreBreakdown;
  label: string;
  defaultWeight: number;
  maxRaw: number;
  description: string;
  publicBasis: string;
}

export const SCORING_FEATURES: ScoringFeatureSpec[] = [
  {
    key: 'nationalStanding',
    label: 'National Standing & Accreditation',
    defaultWeight: 25,
    maxRaw: 25,
    description:
      'Measures institutional academic rigor, research citations, faculty ratios, and national quality assurance.',
    publicBasis: 'NIRF 2024–2025 Engineering & University ranks + NAAC accreditation grade (A/A+/A++).',
  },
  {
    key: 'aiResearchLabs',
    label: 'Dedicated AI Research Centers',
    defaultWeight: 20,
    maxRaw: 20,
    description:
      'Captures depth of active, named laboratories conducting computer vision, NLP, robotics, or edge AI research.',
    publicBasis: 'Published lab directories (e.g., CVIT, KCIS, RRC, Next-Tech Lab, Amrita AI centers).',
  },
  {
    key: 'aiCurriculum',
    label: 'AI & Data Science Academic Depth',
    defaultWeight: 15,
    maxRaw: 15,
    description:
      'Evaluates whether AI, ML, Data Science, and computing are embedded across UG, PG, and PhD tracks.',
    publicBasis: 'Official academic catalogs listing dedicated B.Tech/M.Tech/PhD AI & DS programs.',
  },
  {
    key: 'industryEcosystem',
    label: 'Industry Labs & CoEs',
    defaultWeight: 15,
    maxRaw: 15,
    description:
      'Signals access to real hardware, compute credits, cloud toolchains, and structured industry immersion.',
    publicBasis: 'Publicly announced CoEs/MoUs (NVIDIA, IBM, Microsoft, AWS, Intel) & Practice School programs.',
  },
  {
    key: 'techHubAccess',
    label: 'Tech-Hub & Talent Access',
    defaultWeight: 15,
    maxRaw: 15,
    description:
      'Accounts for geographic proximity to major AI R&D centers, startups, hiring partners, and guest faculty.',
    publicBasis: 'Campus location relative to Bengaluru, Hyderabad, Delhi NCR, Chennai, Pune, Mumbai, Chandigarh.',
  },
  {
    key: 'campusAutonomy',
    label: 'Campus Autonomy & Digital Agility',
    defaultWeight: 10,
    maxRaw: 10,
    description:
      'Reflects institutional freedom to adopt campus-wide AI workflows, update syllabi quickly, and govern data.',
    publicBasis: 'IoE / Deemed / unitary private university status and published digital campus initiatives.',
  },
];

/**
 * 25 real Indian private / non-profit deemed universities scored using public data only
 * (NIRF 2024–2025, NAAC grades, official lab/program disclosures, public industry CoEs).
 */
export const PRIVATE_UNIVERSITIES_DATA: UniversityEntry[] = [
  {
    id: 'iiit-hyderabad',
    name: 'IIIT Hyderabad',
    shortName: 'IIIT-H',
    city: 'Hyderabad',
    state: 'Telangana',
    region: 'South',
    type: 'Non-Profit Autonomous',
    nirfEngg2025: 'Top 50 (Research Specialist)',
    naacGrade: 'A',
    established: 1998,
    scores: {
      nationalStanding: 23,
      aiResearchLabs: 20,
      aiCurriculum: 15,
      industryEcosystem: 14,
      techHubAccess: 15,
      campusAutonomy: 10,
    },
    highlights:
      'India’s benchmark non-profit research institute for computer vision, NLP, robotics, and machine learning.',
    aiLabs: 'CVIT, Kohli Center on Intelligent Systems (KCIS), Robotics Research Centre (RRC), Language Technologies Research Centre (LTRC).',
    publicSources: 'NIRF public listings, NAAC cycle report, iiit.ac.in research center directory.',
    whyTopFive:
      'Unmatched pure AI research density among non-government Indian campuses — home to CVIT, LTRC, and KCIS with deep open-source Indic AI and vision output directly inside Hyderabad’s global tech corridor.',
  },
  {
    id: 'bits-pilani',
    name: 'BITS Pilani (Pilani / Goa / Hyderabad)',
    shortName: 'BITS Pilani',
    city: 'Pilani',
    state: 'Rajasthan',
    region: 'North',
    type: 'Deemed University',
    nirfEngg2025: '#11',
    naacGrade: 'A (IoE)',
    established: 1964,
    scores: {
      nationalStanding: 25,
      aiResearchLabs: 18,
      aiCurriculum: 14,
      industryEcosystem: 15,
      techHubAccess: 12,
      campusAutonomy: 10,
    },
    highlights:
      'Institution of Eminence (IoE) ranked #11 in NIRF Engineering 2025 with a multi-campus Practice School industry model.',
    aiLabs: 'Anuradha & Prashanth Palakurthi Centre for AI Research (APPCAIR), Centre for Software Development & ML Systems.',
    publicSources: 'NIRF 2025 (#11 Engg), Ministry of Education IoE list, bits-pilani.ac.in.',
    whyTopFive:
      'Combines the highest NIRF Engineering 2025 standing among private peers (#11) with IoE autonomy, APPCAIR dedicated AI research funding, and its compulsory multi-month Practice School industry pipeline.',
  },
  {
    id: 'vit-vellore',
    name: 'Vellore Institute of Technology (VIT)',
    shortName: 'VIT Vellore',
    city: 'Vellore',
    state: 'Tamil Nadu',
    region: 'South',
    type: 'Deemed University',
    nirfEngg2025: '#16',
    naacGrade: 'A++',
    established: 1984,
    scores: {
      nationalStanding: 24,
      aiResearchLabs: 17,
      aiCurriculum: 14,
      industryEcosystem: 14,
      techHubAccess: 12,
      campusAutonomy: 9,
    },
    highlights:
      'NAAC A++ with high research volume, flexible FFCS credit system, and large dedicated AI & Data Science cohorts.',
    aiLabs: 'VIT Centre for AI & Data Science, IBM/NVIDIA collaborative labs, Smart Manufacturing & IoT clusters.',
    publicSources: 'NIRF 2025 (#16 Engg), NAAC A++, vit.ac.in public disclosures.',
    whyTopFive:
      'Offers rare scale paired with top-20 NIRF Engineering standing, NAAC A++ accreditation, and its flexible credit system (FFCS) — ideal for deploying campus-wide AI assistants and student project sandboxes.',
  },
  {
    id: 'srm-ist',
    name: 'SRM Institute of Science and Technology',
    shortName: 'SRM IST',
    city: 'Chennai',
    state: 'Tamil Nadu',
    region: 'South',
    type: 'Deemed University',
    nirfEngg2025: '#14',
    naacGrade: 'A++',
    established: 1985,
    scores: {
      nationalStanding: 24,
      aiResearchLabs: 17,
      aiCurriculum: 14,
      industryEcosystem: 13,
      techHubAccess: 13,
      campusAutonomy: 8,
    },
    highlights:
      'Ranked #14 in NIRF Engineering 2025 with NAAC A++ (CGPA 3.55) and active student-led engineering labs.',
    aiLabs: 'SRM Next-Tech Lab, Centre for AI & Computational Intelligence, NVIDIA/AWS cloud academy labs.',
    publicSources: 'NIRF 2025 (#14 Engg), NAAC A++ (3.55), srmist.edu.in.',
    whyTopFive:
      'Climbed to #14 nationally in NIRF Engineering 2025 with strong publication output, A++ accreditation, Chennai tech-corridor proximity, and established interdisciplinary labs like Next-Tech Lab.',
  },
  {
    id: 'amrita',
    name: 'Amrita Vishwa Vidyapeetham',
    shortName: 'Amrita',
    city: 'Coimbatore',
    state: 'Tamil Nadu',
    region: 'South',
    type: 'Deemed University',
    nirfEngg2025: '#23 (Top 10 Univ)',
    naacGrade: 'A++',
    established: 1994,
    scores: {
      nationalStanding: 24,
      aiResearchLabs: 18,
      aiCurriculum: 13,
      industryEcosystem: 13,
      techHubAccess: 11,
      campusAutonomy: 9,
    },
    highlights:
      'Top-10 University in India (NIRF) and NAAC A++ known for interdisciplinary AI-for-good and cybersecurity research.',
    aiLabs: 'Amrita Center for Cybersecurity Systems, Computational Engineering & Networking (CEN), Healthcare AI labs.',
    publicSources: 'NIRF 2024–2025 public rankings, NAAC A++, amrita.edu.',
    whyTopFive:
      'Stands out for mission-driven AI deployment across healthcare, disaster resilience, and cybersecurity backed by Top-10 NIRF University status and strong cross-campus research infrastructure (Coimbatore, Bengaluru, Amritapuri).',
  },
  {
    id: 'manipal-mahe',
    name: 'Manipal Institute of Technology (MAHE)',
    shortName: 'MIT Manipal',
    city: 'Manipal',
    state: 'Karnataka',
    region: 'South',
    type: 'Deemed University',
    nirfEngg2025: 'Top 50 (IoE)',
    naacGrade: 'A++',
    established: 1957,
    scores: {
      nationalStanding: 22,
      aiResearchLabs: 16,
      aiCurriculum: 14,
      industryEcosystem: 13,
      techHubAccess: 12,
      campusAutonomy: 10,
    },
    highlights:
      'Institution of Eminence with NAAC A++, Innovation Centre, and deep ties to Bengaluru healthcare and tech R&D.',
    aiLabs: 'MIT Innovation Centre, AI & Robotics Labs, Manipal Health Digital Innovation collaborations.',
    publicSources: 'NIRF 2024–2025, MoE IoE list, NAAC A++, manipal.edu.',
  },
  {
    id: 'thapar',
    name: 'Thapar Institute of Engineering & Technology',
    shortName: 'Thapar Patiala',
    city: 'Patiala',
    state: 'Punjab',
    region: 'North',
    type: 'Deemed University',
    nirfEngg2025: '#29',
    naacGrade: 'A+',
    established: 1956,
    scores: {
      nationalStanding: 22,
      aiResearchLabs: 16,
      aiCurriculum: 13,
      industryEcosystem: 13,
      techHubAccess: 11,
      campusAutonomy: 9,
    },
    highlights:
      'Strong legacy engineering brand with active data science labs, international co-teaching partnerships, and solid placements.',
    aiLabs: 'Thapar School of AI & Data Science, IBM Center of Excellence, NVIDIA GPU compute nodes.',
    publicSources: 'NIRF 2024 (#29 Engg), NAAC A+, thapar.edu.',
  },
  {
    id: 'shiv-nadar',
    name: 'Shiv Nadar Institution of Eminence',
    shortName: 'Shiv Nadar IoE',
    city: 'Greater Noida',
    state: 'Uttar Pradesh',
    region: 'North',
    type: 'Private University',
    nirfEngg2025: 'Top 50–75 (IoE)',
    naacGrade: 'A',
    established: 2011,
    scores: {
      nationalStanding: 20,
      aiResearchLabs: 16,
      aiCurriculum: 13,
      industryEcosystem: 12,
      techHubAccess: 14,
      campusAutonomy: 10,
    },
    highlights:
      'Young Institution of Eminence in Delhi NCR with low student-faculty ratio and multidisciplinary research emphasis.',
    aiLabs: 'Center for Informatics, Data Science & AI research groups, high-performance computing cluster.',
    publicSources: 'NIRF rankings, MoE IoE list, NAAC (3.06), snu.edu.in.',
  },
  {
    id: 'soa',
    name: "Siksha 'O' Anusandhan (SOA)",
    shortName: 'SOA Bhubaneswar',
    city: 'Bhubaneswar',
    state: 'Odisha',
    region: 'East',
    type: 'Deemed University',
    nirfEngg2025: '#22',
    naacGrade: 'A++',
    established: 2007,
    scores: {
      nationalStanding: 23,
      aiResearchLabs: 15,
      aiCurriculum: 12,
      industryEcosystem: 12,
      techHubAccess: 10,
      campusAutonomy: 9,
    },
    highlights:
      'High-ranked eastern India deemed university (#22 NIRF Engg 2025) with NAAC A++ and growing computing research output.',
    aiLabs: 'ITER AI & Data Analytics Labs, Centre for IoT and Smart Systems.',
    publicSources: 'NIRF 2025 (#22 Engg), NAAC A++, soa.ac.in.',
  },
  {
    id: 'sastra',
    name: 'SASTRA Deemed University',
    shortName: 'SASTRA',
    city: 'Thanjavur',
    state: 'Tamil Nadu',
    region: 'South',
    type: 'Deemed University',
    nirfEngg2025: '#40',
    naacGrade: 'A++',
    established: 1984,
    scores: {
      nationalStanding: 22,
      aiResearchLabs: 15,
      aiCurriculum: 13,
      industryEcosystem: 12,
      techHubAccess: 10,
      campusAutonomy: 8,
    },
    highlights:
      'Merit-focused South Indian university ranked #29 (University) and #40 (Engineering) in NIRF 2025.',
    aiLabs: 'School of Computing AI/ML labs, TCS/IBM joint training labs, Robotics & IoT studio.',
    publicSources: 'NIRF 2025 (#40 Engg, #29 Univ), NAAC A++, sastra.edu.',
  },
  {
    id: 'kl-university',
    name: 'KL University (KLEF)',
    shortName: 'KL University',
    city: 'Vaddeswaram',
    state: 'Andhra Pradesh',
    region: 'South',
    type: 'Deemed University',
    nirfEngg2025: '#35',
    naacGrade: 'A++',
    established: 1980,
    scores: {
      nationalStanding: 22,
      aiResearchLabs: 14,
      aiCurriculum: 13,
      industryEcosystem: 12,
      techHubAccess: 10,
      campusAutonomy: 8,
    },
    highlights:
      'Ranked #25 University and #35 Engineering in NIRF 2025 with large-scale student specialization tracks in AI & Data Science.',
    aiLabs: 'AI & Big Data research centers, Cloud & Edge Computing skill labs.',
    publicSources: 'NIRF 2025 (#35 Engg, #25 Univ), NAAC A++, kluniversity.in.',
  },
  {
    id: 'symbiosis',
    name: 'Symbiosis International University (SIT)',
    shortName: 'Symbiosis Pune',
    city: 'Pune',
    state: 'Maharashtra',
    region: 'West',
    type: 'Deemed University',
    nirfEngg2025: '#46',
    naacGrade: 'A++',
    established: 1971,
    scores: {
      nationalStanding: 21,
      aiResearchLabs: 13,
      aiCurriculum: 12,
      industryEcosystem: 12,
      techHubAccess: 14,
      campusAutonomy: 7,
    },
    highlights:
      'Top-25 Overall university in NIRF 2025 (#24) located in Pune’s software and automotive AI hub.',
    aiLabs: 'Symbiosis Centre for Applied AI (SCAAI), SIT Data Science & Robotics Labs.',
    publicSources: 'NIRF 2025 (#46 Engg, #24 Overall), NAAC A++, siu.edu.in.',
  },
  {
    id: 'chandigarh-univ',
    name: 'Chandigarh University',
    shortName: 'Chandigarh Univ',
    city: 'Mohali',
    state: 'Punjab',
    region: 'North',
    type: 'Private University',
    nirfEngg2025: '#32 (2024)',
    naacGrade: 'A+',
    established: 2012,
    scores: {
      nationalStanding: 20,
      aiResearchLabs: 14,
      aiCurriculum: 13,
      industryEcosystem: 13,
      techHubAccess: 12,
      campusAutonomy: 7,
    },
    highlights:
      'Rapidly scaled private university hosting multiple industry-sponsored computing labs in the Tricity corridor.',
    aiLabs: 'Microsoft Innovation Centre, IBM Software Lab for Emerging Tech, HPE Cloud Lab.',
    publicSources: 'NIRF 2024–2025, NAAC A+, cuchd.in.',
  },
  {
    id: 'kiit',
    name: 'KIIT Deemed University',
    shortName: 'KIIT',
    city: 'Bhubaneswar',
    state: 'Odisha',
    region: 'East',
    type: 'Deemed University',
    nirfEngg2025: '#36',
    naacGrade: 'A++',
    established: 1992,
    scores: {
      nationalStanding: 21,
      aiResearchLabs: 14,
      aiCurriculum: 12,
      industryEcosystem: 12,
      techHubAccess: 10,
      campusAutonomy: 9,
    },
    highlights:
      'NAAC A++ multi-disciplinary campus (#36 NIRF Engg 2025) with active student incubation and technology parks.',
    aiLabs: 'KIIT School of Computer Engineering AI/DS Labs, KIIT-TBI innovation hub.',
    publicSources: 'NIRF 2025 (#36 Engg), NAAC A++, kiit.ac.in.',
  },
  {
    id: 'kalasalingam',
    name: 'Kalasalingam Academy (KARE)',
    shortName: 'KARE',
    city: 'Krishnan Koil',
    state: 'Tamil Nadu',
    region: 'South',
    type: 'Deemed University',
    nirfEngg2025: '#33',
    naacGrade: 'A++',
    established: 1984,
    scores: {
      nationalStanding: 22,
      aiResearchLabs: 14,
      aiCurriculum: 12,
      industryEcosystem: 11,
      techHubAccess: 9,
      campusAutonomy: 8,
    },
    highlights:
      'Ranked #33 Engineering and #28 University in NIRF 2025 with strong NAAC A++ institutional metrics.',
    aiLabs: 'Multimodal Signal Processing & AI labs, IBM/Oracle academic labs.',
    publicSources: 'NIRF 2025 (#33 Engg, #28 Univ), NAAC A++, kalasalingam.ac.in.',
  },
  {
    id: 'lpu',
    name: 'Lovely Professional University (LPU)',
    shortName: 'LPU',
    city: 'Phagwara',
    state: 'Punjab',
    region: 'North',
    type: 'Private University',
    nirfEngg2025: '#48',
    naacGrade: 'A++',
    established: 2005,
    scores: {
      nationalStanding: 20,
      aiResearchLabs: 13,
      aiCurriculum: 13,
      industryEcosystem: 12,
      techHubAccess: 10,
      campusAutonomy: 7,
    },
    highlights:
      'One of India’s largest private campuses (#48 NIRF Engg 2025, #31 Univ) offering broad AI/ML specialization electives.',
    aiLabs: 'Google/Intel/UpGrad partnered labs, IoT & Robotics student makerspace.',
    publicSources: 'NIRF 2025 (#48 Engg, #31 Univ), NAAC A++, lpu.in.',
  },
  {
    id: 'amity-noida',
    name: 'Amity University Noida',
    shortName: 'Amity Noida',
    city: 'Noida',
    state: 'Uttar Pradesh',
    region: 'North',
    type: 'Private University',
    nirfEngg2025: '#30 (2024)',
    naacGrade: 'A+',
    established: 2005,
    scores: {
      nationalStanding: 19,
      aiResearchLabs: 14,
      aiCurriculum: 12,
      industryEcosystem: 11,
      techHubAccess: 13,
      campusAutonomy: 6,
    },
    highlights:
      'Dedicated Amity Institute of Artificial Intelligence in Delhi NCR with large multidisciplinary student base.',
    aiLabs: 'Amity Institute of AI (AIAI), Big Data & Cloud Analytics labs.',
    publicSources: 'NIRF 2024 (#30 Engg), NAAC A+, amity.edu.',
  },
  {
    id: 'pes-university',
    name: 'PES University',
    shortName: 'PES Univ',
    city: 'Bengaluru',
    state: 'Karnataka',
    region: 'South',
    type: 'Private University',
    nirfEngg2025: 'Regional Leader',
    naacGrade: 'A',
    established: 1972,
    scores: {
      nationalStanding: 16,
      aiResearchLabs: 14,
      aiCurriculum: 13,
      industryEcosystem: 13,
      techHubAccess: 15,
      campusAutonomy: 8,
    },
    highlights:
      'Located directly in Bengaluru’s IT/AI startup belt with strong CS capstone culture and deep industry recruitment.',
    aiLabs: 'Center for Data Sciences & Applied Machine Learning (CDSAML), Center for Cloud Computing & Big Data.',
    publicSources: 'NAAC public report, pes.edu research center pages.',
  },
  {
    id: 'nmims-mumbai',
    name: 'SVKM’s NMIMS University',
    shortName: 'NMIMS Mumbai',
    city: 'Mumbai',
    state: 'Maharashtra',
    region: 'West',
    type: 'Deemed University',
    nirfEngg2025: 'Band 101–150',
    naacGrade: 'A+',
    established: 1981,
    scores: {
      nationalStanding: 18,
      aiResearchLabs: 12,
      aiCurriculum: 12,
      industryEcosystem: 12,
      techHubAccess: 14,
      campusAutonomy: 8,
    },
    highlights:
      'Ranked #52 University and #95 Overall in NIRF 2025 with strong fintech, analytics, and data science programs in Mumbai.',
    aiLabs: 'MPSTME AI & Data Science Lab, FinTech & Business Analytics studios.',
    publicSources: 'NIRF 2025 (#52 Univ, #95 Overall), NAAC A+, nmims.edu.',
  },
  {
    id: 'upes-dehradun',
    name: 'UPES Dehradun',
    shortName: 'UPES',
    city: 'Dehradun',
    state: 'Uttarakhand',
    region: 'North',
    type: 'Private University',
    nirfEngg2025: '#43',
    naacGrade: 'A',
    established: 2003,
    scores: {
      nationalStanding: 19,
      aiResearchLabs: 13,
      aiCurriculum: 12,
      industryEcosystem: 12,
      techHubAccess: 10,
      campusAutonomy: 8,
    },
    highlights:
      'Ranked #43 in NIRF Engineering 2025 with specialized industry-aligned CS, cloud, and energy-AI tracks.',
    aiLabs: 'School of Computer Science AI/Big Data Labs, IBM/Xebia academic tracks.',
    publicSources: 'NIRF 2025 (#43 Engg), NAAC A, upes.ac.in.',
  },
  {
    id: 'plaksha',
    name: 'Plaksha University',
    shortName: 'Plaksha',
    city: 'Mohali',
    state: 'Punjab',
    region: 'North',
    type: 'Non-Profit Autonomous',
    nirfEngg2025: 'New-Age (Pre-NIRF)',
    naacGrade: 'Eligible Cycle',
    established: 2021,
    scores: {
      nationalStanding: 14,
      aiResearchLabs: 16,
      aiCurriculum: 15,
      industryEcosystem: 13,
      techHubAccess: 12,
      campusAutonomy: 10,
    },
    highlights:
      'Next-generation tech university built specifically around AI, Data Science, robotics, and design thinking with global partners.',
    aiLabs: 'Digital Agriculture & AI labs, Robotics & Cyber-Physical Systems studios (UC Berkeley/Purdue advisory).',
    publicSources: 'plaksha.edu.in academic programs and partner disclosures.',
  },
  {
    id: 'ashoka',
    name: 'Ashoka University',
    shortName: 'Ashoka Univ',
    city: 'Sonipat',
    state: 'Haryana',
    region: 'North',
    type: 'Non-Profit Autonomous',
    nirfEngg2025: 'Liberal Arts & CS',
    naacGrade: 'A',
    established: 2014,
    scores: {
      nationalStanding: 17,
      aiResearchLabs: 14,
      aiCurriculum: 12,
      industryEcosystem: 10,
      techHubAccess: 13,
      campusAutonomy: 10,
    },
    highlights:
      'Strong CS, Math, and Data Science faculty blending computational research with AI ethics, policy, and governance.',
    aiLabs: 'Centre for Data Science & Analytics (CDSA), AI Ethics & Society initiatives.',
    publicSources: 'NAAC Grade A, ashoka.edu.in department listings.',
  },
  {
    id: 'christ-univ',
    name: 'Christ University',
    shortName: 'Christ Bengaluru',
    city: 'Bengaluru',
    state: 'Karnataka',
    region: 'South',
    type: 'Deemed University',
    nirfEngg2025: '#76',
    naacGrade: 'A+',
    established: 1969,
    scores: {
      nationalStanding: 18,
      aiResearchLabs: 11,
      aiCurriculum: 11,
      industryEcosystem: 11,
      techHubAccess: 15,
      campusAutonomy: 8,
    },
    highlights:
      'Ranked #63 University and #76 Engineering in NIRF 2025 right in Bengaluru with broad undergraduate analytics enrollment.',
    aiLabs: 'School of Engineering Data Science & AI labs, Innovation & Incubation Cell.',
    publicSources: 'NIRF 2025 (#76 Engg, #63 Univ), NAAC A+, christuniversity.in.',
  },
  {
    id: 'bennett',
    name: 'Bennett University',
    shortName: 'Bennett Univ',
    city: 'Greater Noida',
    state: 'Uttar Pradesh',
    region: 'North',
    type: 'Private University',
    nirfEngg2025: 'Unranked 2025',
    naacGrade: 'A+',
    established: 2016,
    scores: {
      nationalStanding: 15,
      aiResearchLabs: 13,
      aiCurriculum: 13,
      industryEcosystem: 12,
      techHubAccess: 13,
      campusAutonomy: 8,
    },
    highlights:
      'Times Group university in NCR with strong early adoption of NVIDIA DGX GPU infrastructure and compulsory AI coursework.',
    aiLabs: 'NVIDIA DGX AI Supercomputing Lab, Center of Excellence in AI & Deep Learning.',
    publicSources: 'NAAC A+ disclosure, bennett.edu.in lab infrastructure pages.',
  },
  {
    id: 'bml-munjal',
    name: 'BML Munjal University',
    shortName: 'BMU',
    city: 'Gurugram',
    state: 'Haryana',
    region: 'North',
    type: 'Private University',
    nirfEngg2025: 'Band 201–300',
    naacGrade: 'A',
    established: 2014,
    scores: {
      nationalStanding: 14,
      aiResearchLabs: 12,
      aiCurriculum: 12,
      industryEcosystem: 12,
      techHubAccess: 14,
      campusAutonomy: 8,
    },
    highlights:
      'Hero Group private university near Gurugram’s enterprise corridor focused on experiential project-based engineering.',
    aiLabs: 'Hero-sponsored Automation & AI labs, Institute of Innovation & Entrepreneurship.',
    publicSources: 'NIRF 2025 (Band 201–300 Engg), NAAC A, bmu.edu.in.',
  },
];

export function computeTotalScore(
  entry: UniversityEntry,
  weights: Record<keyof UniversityScoreBreakdown, number>,
): number {
  const totalWeight = Object.values(weights).reduce((a, b) => a + b, 0);
  if (totalWeight <= 0) return 0;

  let weighted = 0;
  for (const feat of SCORING_FEATURES) {
    const normalized = entry.scores[feat.key] / feat.maxRaw; // 0..1
    weighted += normalized * weights[feat.key];
  }
  return Math.round((weighted / totalWeight) * 1000) / 10; // out of 100, 1 decimal
}
