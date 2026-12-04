export interface PlatformLogo {
  name: string;
  category: string;
}

export const PLATFORM_MARQUEE: PlatformLogo[] = [
  { name: 'SAP S/4HANA', category: 'ERP Core' },
  { name: 'SAP BRIM', category: 'Subscription Billing' },
  { name: 'SAP BTP', category: 'Cloud Platform' },
  { name: 'Fiori / UI5', category: 'Enterprise UX' },
  { name: 'AWS', category: 'Cloud Infrastructure' },
  { name: 'Azure', category: 'Enterprise Cloud' },
  { name: 'GCP', category: 'Data & AI Cloud' },
  { name: 'Kubernetes', category: 'Orchestration' },
  { name: 'Snowflake', category: 'Data Cloud' },
  { name: 'Kafka', category: 'Event Streaming' },
  { name: 'Terraform', category: 'Infrastructure as Code' }
];

export interface TopologyNodeSpec {
  id: 'sap' | 'cloud' | 'supply' | 'procxel';
  code: string;
  label: string;
  shortLabel: string;
  accent: 'teal' | 'rose';
  tagline: string;
  protocol: string;
  metrics: { label: string; value: string }[];
  capabilities: string[];
  route: string;
}

export const ARCHITECTURE_NODES: TopologyNodeSpec[] = [
  {
    id: 'sap',
    code: 'CORE-01',
    label: 'SAP S/4HANA & BRIM',
    shortLabel: 'SAP S/4HANA',
    accent: 'teal',
    tagline: 'Clean Core migrations, SOM/CC/CI/FI-CA high-volume billing, and 24/7 AMS.',
    protocol: 'OData / RAP / RFC • 99.98% SLA',
    metrics: [
      { label: 'Core Modules', value: 'FICO • MM • SD • PP • EWM' },
      { label: 'Billing Engine', value: 'BRIM SOM / CC / CI / FI-CA' },
      { label: 'Delivery Mode', value: 'Greenfield & Selective Transition' }
    ],
    capabilities: ['Clean Core BTP Extensions', 'ABAP on HANA & CDS Views', 'EMIGALL & BODS Migrations'],
    route: '/services#sap'
  },
  {
    id: 'cloud',
    code: 'CLOUD-02',
    label: 'Multi-Cloud & BTP',
    shortLabel: 'Cloud & BTP',
    accent: 'teal',
    tagline: 'Resilient distributed microservices, Kubernetes clusters, and automated DevSecOps.',
    protocol: 'gRPC / Kafka / IaC • Zero-Downtime',
    metrics: [
      { label: 'Cloud Targets', value: 'AWS • Azure • GCP • SAP BTP' },
      { label: 'Orchestration', value: 'EKS / AKS / GKE + Terraform' },
      { label: 'Data & QA', value: 'Snowflake • dbt • Playwright' }
    ],
    capabilities: ['Event-Driven Microservices', 'CI/CD & Infrastructure as Code', 'Lakehouse Data Pipelines'],
    route: '/services#tech'
  },
  {
    id: 'supply',
    code: 'OPS-03',
    label: 'Supply Chain Control Tower',
    shortLabel: 'Supply Chain',
    accent: 'teal',
    tagline: 'Real-time operational visibility from demand planning (S&OP) to last-mile fulfillment.',
    protocol: 'EDI / Telemetry / RFID • Live Sync',
    metrics: [
      { label: 'Planning', value: 'ML Demand & Multi-Echelon S&OP' },
      { label: 'Procurement', value: 'Automated 3-Way P2P Matching' },
      { label: 'Execution', value: 'Dynamic Slotting & EWM / TMS' }
    ],
    capabilities: ['Bottleneck Detection Analytics', 'Supplier Lead-Time Scorecards', 'Warehouse Wave Automation'],
    route: '/services#supply-chain'
  },
  {
    id: 'procxel',
    code: 'TALENT-04',
    label: 'ProCXel AI Talent',
    shortLabel: 'ProCXel Talent',
    accent: 'rose',
    tagline: 'Specialized recruitment consultancy powered by ProCXel AI Screener semantic matching.',
    protocol: 'Semantic ATS • 7 Core Sectors',
    metrics: [
      { label: 'Practice Scope', value: 'IT • SAP • Industrial • BFSI/GCC' },
      { label: 'Screening Tech', value: 'AI Skill Matrix & Gap Heatmaps' },
      { label: 'Engagement', value: 'Permanent • C2H • Offshore Pods' }
    ],
    capabilities: ['Certified SAP & Cloud Specialists', 'Rapid Shortlist Turnaround', 'Dedicated India Delivery Pods'],
    route: '/procxel'
  }
];

export const CORE_ADVANTAGES = [
  {
    pillar: 'PILLAR 01',
    title: 'Global Delivery Agility',
    description:
      'Leveraging India as our premier engineering and delivery hub, we provide high-velocity development, time-zone aligned support, and measurable cost efficiency.'
  },
  {
    pillar: 'PILLAR 02',
    title: 'Domain Depth',
    description:
      'Our consultants bring decades of collective hands-on experience across SAP S/4HANA & BRIM, supply chain planning, manufacturing, retail, and healthcare.'
  },
  {
    pillar: 'PILLAR 03',
    title: 'Integrated Talent Ecosystem',
    description:
      'Backed by ProCXel, our specialized recruitment consultancy brand, we rapidly source, evaluate, and onboard certified specialists using AI-driven matching.'
  },
  {
    pillar: 'PILLAR 04',
    title: 'Clean Core Architecture',
    description:
      'We adhere to modern standard-first practices, minimizing technical debt in ERP customizations and ensuring frictionless future S/4HANA upgrades.'
  },
  {
    pillar: 'PILLAR 05',
    title: 'Rigorous Quality Assurance',
    description:
      'Continuous testing, automated regression suites, and enterprise compliance guardrails ensure zero disruption to mission-critical business operations.'
  },
  {
    pillar: 'PILLAR 06',
    title: 'Partnership Transparency',
    description:
      'Clear communication, SLA guarantees, and milestone-driven governance give executive stakeholders complete visibility from kickoff to hypercare.'
  }
];

export const ABOUT_FAQS = [
  {
    q: 'What is the relationship between ProwessBridge Tech and ProCXel?',
    a: 'ProCXel is the specialized recruitment and talent consultancy brand of ProwessBridge Tech Pvt Ltd. While ProwessBridge delivers enterprise IT consulting, SAP S/4HANA & BRIM implementations, cloud engineering, and supply chain operations, ProCXel manages permanent/contract recruitment across seven industry sectors, dedicated offshore pods, and our proprietary ProCXel AI Screener ATS.'
  },
  {
    q: 'Where are your delivery centers located?',
    a: 'Our primary engineering and technology delivery hub is located in India, supported by dedicated client engagement leads serving enterprises across North America, Europe, the Middle East, and Asia-Pacific with time-zone aligned governance.'
  },
  {
    q: 'What engagement models do you offer?',
    a: 'We offer flexible engagement models tailored to enterprise outcomes: Fixed-Price Project Delivery, Time & Materials (T&M), Dedicated Offshore Engineering Pods, 24/7 Application Managed Services (AMS) with guaranteed SLAs, and Permanent / Contract-to-Hire (C2H) staffing through ProCXel.'
  },
  {
    q: 'How fast can ProwessBridge & ProCXel mobilize a certified SAP or Cloud pod?',
    a: 'Because our consulting practice and ProCXel recruitment engine operate under one unified roof with pre-vetted SAP S/4HANA, BRIM, and Cloud talent benches, initial screened shortlists are delivered within days and full pods can onboard in 2 to 4 weeks.'
  }
];

export const SAP_MODULES = [
  {
    code: 'MODULE 01',
    title: 'SAP Finance (FICO)',
    description:
      'General Ledger, Accounts Payable/Receivable, Asset Accounting, Cost Center Accounting, and Universal Journal optimization.'
  },
  {
    code: 'MODULE 02',
    title: 'SAP Sales & Distribution (SD)',
    description:
      'Order-to-Cash (O2C), pricing conditions, billing, credit management, master data governance, and customer portal integrations.'
  },
  {
    code: 'MODULE 03',
    title: 'SAP Materials Management (MM)',
    description:
      'Procure-to-Pay (P2P), vendor evaluations, inventory management, purchase order automation, and automated invoice verification.'
  },
  {
    code: 'MODULE 04',
    title: 'SAP Production Planning (PP)',
    description:
      'BOM configuration, MRP Live execution, routing, capacity requirement planning, shop-floor control, and batch tracking.'
  },
  {
    code: 'MODULE 05',
    title: 'SAP Warehouse (WM / EWM)',
    description:
      'Extended Warehouse Management, inbound/outbound fulfillment, slotting, wave management, pick-by-voice, and RF integration.'
  },
  {
    code: 'MODULE 06',
    title: 'SAP ABAP, BTP, BRIM & Fiori',
    description:
      'Custom ABAP on HANA, RAP, SAP Business Technology Platform (BTP), high-volume BRIM (SOM/CC/CI/FI-CA), and modern Fiori UX apps.'
  }
];

export const DELIVERY_PHASES = [
  {
    phase: 'PHASE 01',
    title: 'Discover & Assess',
    description:
      'Analyze business architecture, technical requirements, timeline constraints, and measurable ROI metrics.'
  },
  {
    phase: 'PHASE 02',
    title: 'Architect & Blueprint',
    description:
      'Design Clean Core solution blueprints, select optimal cloud/ERP stacks, and assemble certified delivery pods.'
  },
  {
    phase: 'PHASE 03',
    title: 'Execute & Validate',
    description:
      'Agile sprint delivery with continuous integration, automated regression suites, mock cutovers, and governance.'
  },
  {
    phase: 'PHASE 04',
    title: 'Optimize & Support',
    description:
      'Seamless hypercare transition, 24/7 SLA-backed AMS operations, observability, and continuous tuning.'
  }
];

export const PROCXEL_STAFFING_MODELS = [
  'Permanent Lateral & Executive Search',
  'Contract Staffing & Short-Term Augmentation',
  'Contract-to-Hire (C2H) Models',
  'SAP & Enterprise IT Staffing Pods',
  'Engineering & Manufacturing Domain Talent',
  'Dedicated India Offshore Teams'
];

export interface RecruitmentSector {
  code: string;
  title: string;
  summary: string;
  roles: string[];
  featured?: boolean;
}

export const PROCXEL_SECTORS: RecruitmentSector[] = [
  {
    code: 'SECTOR 01',
    title: 'Information Technology, Cloud & SaaS',
    summary:
      'Software engineers, principal architects, and cloud leaders who build resilient digital products.',
    roles: [
      'Full-Stack Developers (React, Node, Java, Python, Go)',
      'Cloud & DevOps Engineers (AWS, Azure, GCP, K8s)',
      'Data Engineers, Scientists & BI Analysts',
      'QA Automation Engineers (Playwright, Selenium)',
      'Product Managers & Engineering Directors'
    ]
  },
  {
    code: 'SECTOR 02',
    title: 'SAP & Enterprise ERP Systems',
    summary:
      'Certified functional and technical specialists for S/4HANA migrations, BRIM billing, and AMS support.',
    roles: [
      'SAP Functional Leads (FICO, SD, MM, PP, PM)',
      'SAP BRIM & Convergent Mediation / FI-CA Experts',
      'SAP Extended Warehouse Management (EWM) Leads',
      'ABAP on HANA, RAP & BTP Extension Developers',
      'SAP Solution Architects, Basis & Security Admins'
    ]
  },
  {
    code: 'SECTOR 03',
    title: 'Manufacturing & Industrial Engineering',
    summary:
      'Technical leaders, industrial automation specialists, and plant operations experts driving efficiency.',
    roles: [
      'Plant Operations & Production Managers',
      'Automation, PLC & Robotics Engineers',
      'Quality Assurance & Six Sigma Black Belts',
      'CAD/CAM Design & Tooling Specialists',
      'Embedded Systems & IoT Hardware Engineers'
    ]
  },
  {
    code: 'SECTOR 04',
    title: 'Logistics, Freight & Supply Chain',
    summary:
      'Operational planners, procurement strategists, and fulfillment leaders optimizing global distribution.',
    roles: [
      'Supply Chain Directors & S&OP Planners',
      'Procure-to-Pay (P2P) & Category Sourcing Leads',
      'Warehouse Operations & Fulfillment Managers',
      'Freight, Customs & Logistics Coordinators',
      'WMS & Transportation Management Specialists'
    ]
  },
  {
    code: 'SECTOR 05',
    title: 'Retail, E-Commerce & FMCG',
    summary:
      'Omnichannel commerce architects, retail ERP consultants, and commercial merchandising leaders.',
    roles: [
      'E-Commerce Platform Architects (Shopify, Magento)',
      'Omnichannel Inventory & Demand Planners',
      'Order-to-Cash (O2C) Functional Consultants',
      'Retail Merchandising & Category Managers',
      'Customer Experience (CX) & CRM Leads'
    ]
  },
  {
    code: 'SECTOR 06',
    title: 'Healthcare, Life Sciences & Pharma',
    summary:
      'Verified clinical data specialists, healthcare IT engineers, and regulatory compliance experts.',
    roles: [
      'Healthcare IT & Clinical Systems Leads',
      'Pharma Supply Chain & Serialization Experts',
      'HIPAA & FDA Regulatory Compliance Analysts',
      'Biomedical & Lab Information Specialists',
      'Healthcare Data Privacy & Security Engineers'
    ]
  },
  {
    code: 'SECTOR 07',
    title: 'Banking, Financial Services & Global Capability Centers (BFSI / GCC)',
    summary:
      'Building dedicated finance, risk, compliance, and engineering capability pods for multinational shared service centers.',
    roles: [
      'Core Banking & Payment Systems Engineers',
      'Financial Risk & Quantitative Analysts',
      'Regulatory Audit & AML Compliance Officers',
      'Enterprise FinTech Software Developers',
      'Global Capability Center (GCC) Leadership',
      'Treasury & Corporate Finance Managers'
    ],
    featured: true
  }
];

export interface SimulatedCandidate {
  id: 'sap' | 'cloud' | 'supply';
  tabLabel: string;
  name: string;
  role: string;
  experience: string;
  score: number;
  verdict: string;
  summary: string;
  skills: { label: string; score: number }[];
  matchedChips: string[];
  gapChips: string[];
}

export const SIMULATED_CANDIDATES: SimulatedCandidate[] = [
  {
    id: 'sap',
    tabLabel: 'SAP S/4HANA Architect',
    name: 'Priya Sharma',
    role: 'Lead SAP S/4HANA & Clean Core Architect',
    experience: '14+ Years • Bengaluru / Hybrid',
    score: 96,
    verdict: 'Strong Executive Fit',
    summary:
      '14+ years leading complex Greenfield S/4HANA rollouts across global manufacturing and retail. Certified in S/4HANA 2023, Clean Core governance, BRIM integrations, and SAP BTP.',
    skills: [
      { label: 'S/4HANA 2023 & Clean Core Architecture', score: 98 },
      { label: 'FICO, BRIM & Order-to-Cash (O2C)', score: 95 },
      { label: 'ABAP on HANA, RAP & BTP Extensions', score: 92 },
      { label: 'Global Rollout & Cutover Governance', score: 97 }
    ],
    matchedChips: ['SAP S/4HANA', 'Clean Core', 'SAP BTP', 'ABAP RAP', 'FICO', 'BRIM O2C', 'Fiori'],
    gapChips: ['SAP Datasphere']
  },
  {
    id: 'cloud',
    tabLabel: 'Cloud & Full-Stack Architect',
    name: 'Rahul Verma',
    role: 'Principal Cloud & Distributed Systems Architect',
    experience: '11+ Years • Hyderabad / Remote',
    score: 94,
    verdict: 'Strong Technical Fit',
    summary:
      '11+ years architecting high-throughput microservices in Node.js, TypeScript, Python, and React. Deep production leadership across AWS EKS, Terraform IaC, Kafka streaming, and zero-downtime CI/CD.',
    skills: [
      { label: 'AWS / Multi-Cloud & Kubernetes (EKS)', score: 96 },
      { label: 'React, TypeScript & Node.js / Python', score: 95 },
      { label: 'Terraform IaC & GitHub Actions CI/CD', score: 92 },
      { label: 'Kafka Event-Driven Microservices', score: 94 }
    ],
    matchedChips: ['AWS EKS', 'Kubernetes', 'Terraform', 'React', 'TypeScript', 'Node.js', 'Kafka'],
    gapChips: ['GCP Anthos']
  },
  {
    id: 'supply',
    tabLabel: 'Supply Chain Strategist',
    name: 'Anita Desai',
    role: 'Supply Chain Planning & P2P Lead',
    experience: '12+ Years • Pune / Hybrid',
    score: 91,
    verdict: 'High Domain Fit',
    summary:
      '12+ years transforming global supply chain logistics, statistical S&OP demand forecasting, multi-echelon safety stock optimization, and SAP EWM / Control Tower fulfillment automation.',
    skills: [
      { label: 'Integrated Business Planning (S&OP)', score: 94 },
      { label: 'Procure-to-Pay (P2P) & Spend Analytics', score: 92 },
      { label: 'Warehouse Fulfillment & SAP EWM', score: 89 },
      { label: 'Control Tower Telemetry & KPIs', score: 90 }
    ],
    matchedChips: ['S&OP Planning', 'Procure-to-Pay', 'SAP EWM', 'Control Tower', 'Demand Forecasting', 'WMS'],
    gapChips: ['TMS Carrier API', 'RFID Hardware']
  }
];
