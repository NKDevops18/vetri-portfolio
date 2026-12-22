import profileCrimson from '../assets/profile-crimson.jpg';

export interface ProcessStage {
  step: string;
  id: string;
  title: string;
  phase: 'Assembly' | 'Conditioning' | 'Testing & QC';
  summary: string;
  details: string[];
}

export interface TechnicalSkill {
  id: string;
  index: string;
  name: string;
  category: 'Sensors & Testing' | 'Assembly & Process' | 'Embedded & Electronics';
  description: string;
}

export interface KnowledgeItem {
  index: string;
  title: string;
  detail: string;
}

export const PROFILE = {
  name: 'S. VETRIVEL',
  displayName: 'S. Vetrivel',
  monogram: 'SV',
  degree: 'B.E. Mechanical Engineering',
  graduationYear: '2026',
  college: 'Pandiyan Saraswathi Yadav Engineering College',
  locationLabel: 'Mechanical Engineering • Production & Sensor Testing',
  phoneDisplay: '+91 9344059332',
  phoneHref: 'tel:+919344059332',
  email: 'svetrivel40000@gmail.com',
  emailHref: 'mailto:svetrivel40000@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/vetri-vel-2789992a0',
  linkedinHandle: 'linkedin.com/in/vetri-vel-2789992a0',
  githubUrl: 'https://github.com/svetrivel40000-dev',
  githubHandle: 'github.com/svetrivel40000-dev',
  profileImage: profileCrimson,
  personalStatement:
    'Mechanical Engineering graduate with practical internship exposure to temperature sensor production, assembly, soldering, and functional testing. Familiar with thermistors, sensor testing procedures, basic Arduino applications, and quality inspection. Interested in production, quality, maintenance, and manufacturing operations, with a strong willingness to learn and contribute.',
  careerObjective:
    'To begin my career in a Mechanical Engineering role where I can apply my academic knowledge, hands-on production exposure, and eagerness to learn while supporting efficient manufacturing and quality operations.',
  targetAreas: [
    'Production Operations',
    'Quality Inspection & Assurance',
    'Maintenance Support',
    'Manufacturing Operations',
  ],
  languages: ['English', 'Hindi'],
};

export const INTERNSHIP = {
  company: 'JR Sensing & Electronics Technologies',
  role: 'Internship – Production & Sensor Testing',
  year: '2026',
  highlights: [
    'Gained practical exposure to temperature sensor and thermistor assembly processes.',
    'Worked with chip soldering, wire preparation, lug assembly, and connector-related activities.',
    'Observed and assisted with oil-bath checks and functional testing procedures.',
    'Learned process stages including IPA cleaning, dipping, curing, water-bath checking, and visual inspection.',
    'Supported production quality checks and understood pass/reject identification procedures.',
    'Developed awareness of electronic components, production discipline, and industrial safety practices.',
  ],
};

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: '01',
    id: 'assembly-prep',
    title: 'Wire Preparation & Lug Assembly',
    phase: 'Assembly',
    summary:
      'Hands-on preparation of wires, lugs, and connector-related activities for sensor builds.',
    details: [
      'Wire preparation for temperature sensor and thermistor assemblies',
      'Lug assembly and connector-related production activities',
      'Hands-on production discipline across electronic assembly steps',
    ],
  },
  {
    step: '02',
    id: 'chip-soldering',
    title: 'Chip Soldering & Sub-Assembly',
    phase: 'Assembly',
    summary:
      'Practical exposure to temperature sensor and thermistor chip soldering workflows.',
    details: [
      'Worked with chip soldering for temperature sensor and thermistor assemblies',
      'Developed awareness of electronic components and assembly handling',
      'Followed industrial safety practices during soldering operations',
    ],
  },
  {
    step: '03',
    id: 'cleaning-curing',
    title: 'IPA Cleaning, Dipping & Curing',
    phase: 'Conditioning',
    summary:
      'Learned sequential production process stages from cleaning through dipping and curing.',
    details: [
      'IPA cleaning prior to sensor processing stages',
      'Dipping and curing process stages along the production line',
      'Maintaining production discipline across assembly and inspection steps',
    ],
  },
  {
    step: '04',
    id: 'thermal-bath',
    title: 'Oil-Bath & Water-Bath Checks',
    phase: 'Testing & QC',
    summary:
      'Observed and assisted with oil-bath checks, water-bath checking, and functional testing procedures.',
    details: [
      'Observed and assisted with oil-bath checks',
      'Learned water-bath checking procedures in the sensor process flow',
      'Assisted with functional testing procedures for temperature sensors',
    ],
  },
  {
    step: '05',
    id: 'quality-inspection',
    title: 'Visual Inspection & Pass / Reject QC',
    phase: 'Testing & QC',
    summary:
      'Supported production quality checks, visual inspection, and pass/reject identification procedures.',
    details: [
      'Visual inspection of assembled temperature sensors and thermistors',
      'Supported production quality checks and understood pass/reject identification procedures',
      'Applied awareness of electronic components, production discipline, and industrial safety practices',
    ],
  },
];

export const TECHNICAL_SKILLS: TechnicalSkill[] = [
  {
    id: 'temp-sensors',
    index: '01',
    name: 'Temperature Sensors',
    category: 'Sensors & Testing',
    description:
      'Practical internship exposure to temperature sensor production, assembly, and functional testing.',
  },
  {
    id: 'thermistors',
    index: '02',
    name: 'Thermistors',
    category: 'Sensors & Testing',
    description:
      'Familiarity with thermistor fundamentals, assembly steps, and sensor testing procedures.',
  },
  {
    id: 'sensor-testing',
    index: '03',
    name: 'Sensor Testing & Assembly',
    category: 'Assembly & Process',
    description:
      'Chip soldering, wire prep, lug/connector assembly, oil-bath & water-bath checks, and visual inspection.',
  },
  {
    id: 'arduino',
    index: '04',
    name: 'Arduino',
    category: 'Embedded & Electronics',
    description:
      'Arduino fundamentals, basic interfacing, and basic Arduino applications.',
  },
  {
    id: 'basic-electronics',
    index: '05',
    name: 'Basic Electronics',
    category: 'Embedded & Electronics',
    description:
      'Awareness of electronic components, assembly connections, and functional testing basics.',
  },
  {
    id: 'production-process',
    index: '06',
    name: 'Production Process',
    category: 'Assembly & Process',
    description:
      'Exposure to IPA cleaning, dipping, curing, production discipline, safety, and pass/reject quality checks.',
  },
];

export const RELEVANT_KNOWLEDGE: KnowledgeItem[] = [
  {
    index: '01',
    title: 'Temperature sensor and thermistor fundamentals',
    detail:
      'Academic and practical understanding of temperature sensors and thermistor behavior.',
  },
  {
    index: '02',
    title: 'Basic sensor assembly and testing methods',
    detail:
      'Hands-on exposure to chip soldering, wire preparation, lug assembly, oil-bath checks, water-bath checking, and functional testing.',
  },
  {
    index: '03',
    title: 'Arduino fundamentals and basic interfacing',
    detail:
      'Familiarity with Arduino fundamentals, basic interfacing, and simple sensor applications.',
  },
  {
    index: '04',
    title: 'Production process observation and quality inspection',
    detail:
      'Process exposure covering IPA cleaning, dipping, curing, visual inspection, and pass/reject identification.',
  },
];

export const ADDITIONAL_SKILLS = [
  {
    title: 'Problem Solving',
    summary: 'Analytical approach to diagnosing assembly and functional testing issues.',
  },
  {
    title: 'Quick Learning',
    summary: 'Eagerness to learn new manufacturing processes, testing methods, and quality procedures.',
  },
  {
    title: 'Communication',
    summary: 'Clear reporting of production observations, test results, and quality check status.',
  },
  {
    title: 'Teamwork',
    summary: 'Collaborative work ethic supporting production, quality, and manufacturing operations.',
  },
  {
    title: 'Time Management',
    summary: 'Consistent production discipline and timely completion of shop-floor tasks.',
  },
];
