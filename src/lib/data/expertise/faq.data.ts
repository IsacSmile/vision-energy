export interface ExpertiseFaqTable {
  title: string;
  headers: string[];
  rows: string[][];
  caption?: string;
}

export interface ExpertiseFaqListItem {
  label: string;
  value: string;
}

export interface ExpertiseFaqStructuredList {
  title: string;
  items: ExpertiseFaqListItem[];
  footer?: string;
}

export interface ExpertiseFaqItem {
  id: string;
  topic: 'Lightning' | 'Earthing' | 'Surge & Testing' | 'Gym & Laboratory';
  priority: 1 | 2;
  question: string;
  answer: string;
  table?: ExpertiseFaqTable;
  structuredList?: ExpertiseFaqStructuredList;
}

export const EXPERTISE_FAQ_ITEMS: ExpertiseFaqItem[] = [
  {
    id: 'faq-uae-standards',
    topic: 'Lightning',
    priority: 1,
    question:
      'What lightning protection and earthing standards apply to UAE & GCC projects?',
    answer:
      'Applicable Standards & Compliance — Lightning Protection: IEC / BS EN 62305 (Parts 1–4). Certified Components: IEC / BS EN 62561. Earthing & Surge Protection: BS 7430 and IEC 60364. Specialised Systems: NF C 17-102 (ESE) and NFPA 780, where applicable. UAE Compliance: TAQA, ADWEA, ADDC, DEWA, SEWA, EtihadWE, DoE, ADCDA and relevant Civil Defence and Municipality requirements. In compliance with applicable international standards and client/ consultant specifications.',
    structuredList: {
      title: 'Applicable Standards & Compliance',
      items: [
        { label: 'Lightning Protection', value: 'IEC / BS EN 62305 (Parts 1–4).' },
        { label: 'Certified Components', value: 'IEC / BS EN 62561.' },
        { label: 'Earthing & Surge Protection', value: 'BS 7430 and IEC 60364.' },
        {
          label: 'Specialised Systems',
          value: 'NF C 17-102 (ESE) and NFPA 780, where applicable.',
        },
        {
          label: 'UAE Compliance',
          value:
            'TAQA, ADWEA, ADDC, DEWA, SEWA, EtihadWE, DoE, ADCDA and relevant Civil Defence and Municipality requirements.',
        },
      ],
      footer:
        'In compliance with applicable international standards and client/ consultant specifications.',
    },
  },
  {
    id: 'faq-rolling-sphere-levels',
    topic: 'Lightning',
    priority: 1,
    question:
      'What Rolling Sphere radii and Faraday mesh grid sizes correspond to Protection Levels I to IV?',
    answer:
      'Under IEC / BS EN 62305, Class I (Very High Protection) requires a 20 m rolling sphere radius and 5 × 5 m mesh; Class II requires a 30 m sphere and 10 × 10 m mesh; Class III uses a 45 m sphere and 15 × 15 m mesh; and Class IV uses a 60 m rolling sphere and 20 × 20 m mesh.',
    table: {
      title: 'Lightning Protection Classifications – IEC / BS EN 62305',
      headers: ['Protection Class', 'Rolling Sphere Radius', 'Mesh Size'],
      rows: [
        ['Class I – Very High', '20 m', '5 × 5 m'],
        ['Class II – High', '30 m', '10 × 10 m'],
        ['Class III – Normal', '45 m', '15 × 15 m'],
        ['Class IV – Standard', '60 m', '20 × 20 m'],
      ],
      caption: 'Based on IEC / BS EN 62305 lightning protection classification.',
    },
  },
  {
    id: 'faq-conventional-vs-ese',
    topic: 'Lightning',
    priority: 1,
    question:
      'How do Conventional Faraday Mesh and Early Streamer Emission (ESE) systems differ?',
    answer:
      'Conventional IEC 62305 systems distribute multiple passive air terminals, roof mesh conductors, and parallel down conductors across a structure. An NF C 17-102 ESE system mounts an active ionization terminal above the highest protected point to trigger an earlier upward leader, achieving a wider calculated protection radius Rp(h) with reduced roof clutter where approved by the project consultant.',
  },
  {
    id: 'faq-high-resistivity-soil',
    topic: 'Earthing',
    priority: 1,
    question:
      'How does Vision Energy achieve low earth resistance in dry, coastal, or rocky UAE soils?',
    answer:
      'Every earthing project starts with on-site soil resistivity measurement and geological survey. Depending on soil strata, our engineers combine pure or copper-bonded rods, deep-bore earthing wells, conductive ground enhancement compounds, corrosion-resistant exothermic welded joints, and equipotential earth bars to achieve verified test readings.',
  },
  {
    id: 'faq-spd-coordination',
    topic: 'Surge & Testing',
    priority: 1,
    question:
      'Why must Surge Protection Devices (SPDs) be installed alongside external lightning rods?',
    answer:
      'External air terminals and down conductors intercept and ground direct strikes, but transient overvoltages still couple inductively or conductively onto incoming power and data lines. Coordinated cascading of Type 1 SPDs (main incoming supply), Type 2 SPDs (sub-distribution panels), and Type 3 / data SPDs (sensitive instrumentation) bonded to a common reference protects electronics.',
  },
  {
    id: 'faq-delivery-workflow',
    topic: 'Earthing',
    priority: 1,
    question:
      'What deliverables are included from initial engineering enquiry through system handover?',
    answer:
      'Vision Energy executes a structured 10-stage workflow: brief review, drawing and layout audit, roof/facade and earthing site survey, risk assessment and soil study, full CAD/calculation engineering design, consultant approval submittal, supervised installation, continuity and fall-of-potential testing, and complete as-built handover certification.',
  },
  
];

