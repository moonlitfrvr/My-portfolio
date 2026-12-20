/**
 * Core factual dataset for Apanshula Ani's interactive space + code environment.
 * Every achievement and detail is grounded strictly in her provided profile.
 */

import earthSpecimenImg from '../assets/images/specimen_earth_asteroid_1795934767700.jpg';
import cyberSpecimenImg from '../assets/images/cyber_xray_lily_v2_1795935849742.jpg';
import beyondThePixelImg from '../assets/images/stem_earth_observation_1795931736910.jpg';

export const LINKS = {
  youtube: 'https://youtube.com/@anifiedonly?si=hjaEa_StPZvZ0ZvX',
  linkedin:
    'https://www.linkedin.com/in/apanshula-ani-6a624b36a?utm_source=share_via&utm_content=profile&utm_medium=member_ios',
  drive:
    'https://drive.google.com/drive/folders/1PCuB4aQkq5rqdR11Bh5OZfGpKUT7QNcx',
  email: 'moonlitasnnie@gmail.com',
} as const;

export const MEDIA = {
  smallCutout: `${import.meta.env.BASE_URL}assets/aistudio/Passport_Size_Photograph_15050420_705322259UEL0F2_fbd12021.jpg`,
  earthSpecimen: earthSpecimenImg,
  cyberSpecimen: cyberSpecimenImg,
  beyondThePixel: beyondThePixelImg,
} as const;

export const FEATURED_PROJECT = {
  title: 'Beyond the Pixel',
  category: 'Remote Sensing · Earth Observation · Geospatial Analysis',
  description:
    'A geospatial project exploring satellite imagery, multispectral data, and how spatial patterns can help us understand land cover and environmental change.',
  href: 'https://moonlitfrvr.github.io/Beyond-the-Pixel/',
  displayUrl: 'moonlitfrvr.github.io/Beyond-the-Pixel',
  image: beyondThePixelImg,
  imageAlt:
    'Top-down satellite view of a winding river delta meeting the ocean, showing sediment plumes and coastal vegetation patterns',
} as const;

export interface AchievementNode {
  id: string;
  code: string;
  year: string;
  title: string;
  category: string;
  description: string;
  codeHint: string;
  coordLabel: string;
  icon: 'circuit' | 'leaf' | 'satellite' | 'flask' | 'prism' | 'vector' | 'globe';
  /** Qualitative visual signature across 5 axes (used purely as visual representation) */
  domainProfile: [number, number, number, number, number]; // [Math, Code, Space, Earth, Hardware]
  orbitX: number; // Horizontal offset % along the vertical scroll constellation (18-82)
}

export const ACHIEVEMENT_NODES: AchievementNode[] = [
  {
    id: 'inspire',
    code: 'ND-01',
    year: '2023–24',
    title: 'INSPIRE ×2',
    category: 'HARDWARE / SAFETY',
    description:
      'Two-time INSPIRE Awards–MANAK participant: an Arduino alcohol-sensor driver safety system and an electrical leakage cutoff prototype for household appliances.',
    codeHint: 'build("sensor_loop");',
    coordLabel: 'LAT 28.61°N · PROTO 01–02',
    icon: 'circuit',
    domainProfile: [0.55, 0.72, 0.25, 0.35, 0.96],
    orbitX: 24,
  },
  {
    id: 'green-olympiad',
    code: 'ND-02',
    year: '2023',
    title: 'GREEN OLYMPIAD',
    category: 'EARTH SYSTEMS',
    description:
      'Environmental science and sustainability competition that linked classroom science with climate, water, and large-scale ecological questions.',
    codeHint: 'observe(biosphere);',
    coordLabel: 'ECO-SYS · LAYER 02',
    icon: 'leaf',
    domainProfile: [0.45, 0.35, 0.4, 0.95, 0.3],
    orbitX: 72,
  },
  {
    id: 'isro-yuvika',
    code: 'ND-03',
    year: '2024',
    title: 'ISRO YUVIKA',
    category: 'SPACE SCIENCE',
    description:
      "Selected for ISRO's Young Scientist Programme — hands-on exposure to satellite tracking antennas, orbital communication, remote sensing, and drones.",
    codeHint: 'track(satellite_rx);',
    coordLabel: 'ORBIT LEO · ISRO TRACK',
    icon: 'satellite',
    domainProfile: [0.78, 0.65, 0.98, 0.84, 0.78],
    orbitX: 30,
  },
  {
    id: 'cdri-csir',
    code: 'ND-04',
    year: '2024',
    title: 'CDRI–CSIR',
    category: 'RESEARCH EXPOSURE',
    description:
      'Selected via science quiz to visit CSIR–CDRI Lucknow — direct exposure to national laboratory instrumentation, evidence, and research workflows.',
    codeHint: 'verify(hypothesis);',
    coordLabel: '26.85°N 80.95°E · LAB',
    icon: 'flask',
    domainProfile: [0.68, 0.42, 0.45, 0.75, 0.62],
    orbitX: 74,
  },
  {
    id: 'rsbvp',
    code: 'ND-05',
    year: '2024',
    title: 'RSBVP',
    category: 'REGIONAL 1ST → NATIONAL',
    description:
      'First place at the regional Rashtriya Bal Vaigyanik Pradarshani, advancing to national-level scientific exhibition and methodology defense.',
    codeHint: 'defend(model);',
    coordLabel: 'STAGE NAT · RANK 01 REG',
    icon: 'prism',
    domainProfile: [0.72, 0.64, 0.52, 0.7, 0.85],
    orbitX: 28,
  },
  {
    id: 'asia-kakehashi',
    code: 'ND-06',
    year: '2026',
    title: 'ASIA KAKEHASHI',
    category: 'INDIA → JAPAN',
    description:
      'Selective international exchange in Japan — advanced math and chemistry in Japanese, plus aerial and underwater drone fieldwork on Okushiri Island, Hokkaido.',
    codeHint: 'route("IN", "JP_2026");',
    coordLabel: '42.17°N 139.47°E · HOKKAIDO',
    icon: 'globe',
    domainProfile: [0.88, 0.76, 0.74, 0.88, 0.86],
    orbitX: 66,
  },
];

export const DOMAIN_AXES = [
  'MATH',
  'CODE',
  'SPACE',
  'EARTH',
  'HARDWARE',
] as const;

export interface JourneyPoint {
  id: string;
  label: string;
  phase: string;
  year: string;
  /** Qualitative visual elevation representing breadth of exposure (visual metaphor only) */
  y: number;
  note: string;
}

export const JOURNEY_GRAPH_POINTS: JourneyPoint[] = [
  {
    id: 'g1',
    label: 'School Builds',
    phase: 'START',
    year: 'Early',
    y: 22,
    note: 'House safety alarm, Crop Care web app, Orbit app, lockdown web coding.',
  },
  {
    id: 'g2',
    label: 'INSPIRE I',
    phase: 'BUILD',
    year: '2023',
    y: 36,
    note: 'First embedded prototype — Arduino & alcohol-sensor safety mechanism.',
  },
  {
    id: 'g3',
    label: 'Green / NCSC',
    phase: 'EARTH',
    year: '2023',
    y: 44,
    note: 'Green Olympiad & National Children’s Science Congress environmental work.',
  },
  {
    id: 'g4',
    label: 'ISRO YUVIKA',
    phase: 'ORBIT',
    year: '2024',
    y: 64,
    note: 'Satellite tracking antennas, remote sensing, aerospace systems.',
  },
  {
    id: 'g5',
    label: 'CSIR / RSBVP',
    phase: 'LAB',
    year: '2024',
    y: 72,
    note: 'CDRI–CSIR Lucknow exposure, INSPIRE II hazard cutoff, RSBVP Regional 1st.',
  },
  {
    id: 'g6',
    label: 'CS50x / AI',
    phase: 'CODE',
    year: '2025',
    y: 80,
    note: '100 in CBSE AI, 95 in Math, C/Python/SQL via CS50x, GenAI workshop.',
  },
  {
    id: 'g7',
    label: 'Japan 2026',
    phase: 'GLOBAL',
    year: '2026',
    y: 92,
    note: 'Asia Kakehashi exchange in Japan, math & chemistry in Japanese, Okushiri Island drones.',
  },
];

export interface InterestStar {
  id: 'mathematics' | 'computing' | 'ai' | 'space' | 'environment';
  label: string;
  x: number;
  y: number;
  z: number;
  code: string;
  detail: string;
  links: Array<'mathematics' | 'computing' | 'ai' | 'space' | 'environment'>;
}

export const INTEREST_STARS: InterestStar[] = [
  {
    id: 'mathematics',
    label: 'MATHEMATICS',
    x: -118,
    y: -78,
    z: 35,
    code: 'fn(x) → structure',
    detail: '95 CBSE Math · PCM calculus, vectors, probability & quantitative foundations.',
    links: ['computing', 'ai', 'space'],
  },
  {
    id: 'computing',
    label: 'COMPUTING',
    x: 122,
    y: -66,
    z: -30,
    code: 'C · Python · SQL',
    detail: 'CS50x foundations, web & Android builds, and practical problem-solving tools.',
    links: ['mathematics', 'ai', 'environment'],
  },
  {
    id: 'ai',
    label: 'AI',
    x: 6,
    y: -4,
    z: 65,
    code: 'data → insight',
    detail: '100 in AI · GenAI workshop · applying ML to geospatial and scientific data.',
    links: ['mathematics', 'computing', 'space', 'environment'],
  },
  {
    id: 'space',
    label: 'SPACE',
    x: -98,
    y: 86,
    z: -42,
    code: 'orbit.track()',
    detail: 'ISRO YUVIKA · satellite tracking antennas, orbital sensing, aerospace systems.',
    links: ['mathematics', 'ai', 'environment'],
  },
  {
    id: 'environment',
    label: 'ENVIRONMENT',
    x: 108,
    y: 82,
    z: 28,
    code: 'earth.observe()',
    detail: 'Remote sensing, Green Olympiad, NCSC, and aerial/underwater drones in Hokkaido.',
    links: ['computing', 'ai', 'space'],
  },
];

export interface ArchiveDomainLink {
  id: string;
  index: string;
  tag: string;
  artifacts: string;
  code: string;
}

export const ARCHIVE_DOMAINS: ArchiveDomainLink[] = [
  {
    id: 'sensors',
    index: '01',
    tag: 'SENSORS',
    artifacts: 'INSPIRE–MANAK Arduino driver safety & appliance hazard cutoff prototypes',
    code: 'analogRead(pin)',
  },
  {
    id: 'web',
    index: '02',
    tag: 'WEB',
    artifacts: 'Crop Care web application · Orbit Android APK · CS50x builds',
    code: 'deploy(build)',
  },
  {
    id: 'ai',
    index: '03',
    tag: 'AI',
    artifacts: 'GenAI workshop · Machine learning for Earth & geospatial datasets',
    code: 'model.infer()',
  },
  {
    id: 'drones',
    index: '04',
    tag: 'DRONES',
    artifacts: 'Okushiri Island flying & underwater drone activities · ISRO YUVIKA hardware',
    code: 'uav.stabilize()',
  },
  {
    id: 'environment',
    index: '05',
    tag: 'ENVIRONMENT',
    artifacts: 'Green Olympiad · NCSC plant & environmental inquiry · Earth observation',
    code: 'earth.scan()',
  },
];
