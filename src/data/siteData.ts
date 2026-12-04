export interface PlatformLogo {
  name: string;
  category: string;
}

export const PLATFORM_MARQUEE: PlatformLogo[] = [
  { name: 'SAP ECC → S/4HANA', category: 'All SAP Modules' },
  { name: 'SAP BRIM', category: 'Subscription Billing' },
  { name: 'SAP BTP & RISE', category: 'Clean Core Cloud' },
  { name: 'Salesforce CRM', category: 'Sales • Service • CPQ' },
  { name: 'MuleSoft & APIs', category: 'ERP–CRM Integration' },
  { name: 'Multi-Tenant SaaS', category: 'Product Architecture' },
  { name: 'Fiori / UI5 & RAP', category: 'Enterprise UX' },
  { name: 'AWS & Azure', category: 'Enterprise Cloud' },
  { name: 'Google Cloud', category: 'Data & AI Cloud' },
  { name: 'Kubernetes', category: 'Orchestration' },
  { name: 'Snowflake & Kafka', category: 'Data & Streaming' },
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
    code: 'ARCH-01',
    label: 'SAP ECC → S/4HANA (All Modules)',
    shortLabel: 'SAP ECC–S/4HANA',
    accent: 'teal',
    tagline:
      'Enterprise architect-led ECC 6.0 to S/4HANA transformations across all functional, technical, BRIM, and RISE with SAP landscapes.',
    protocol: 'OData / RAP / RFC • Clean Core',
    metrics: [
      { label: 'Functional Scope', value: 'FI/CO • SD • MM • PP • PM • QM • EWM' },
      { label: 'Billing & Cloud', value: 'BRIM • BTP • RISE • SuccessFactors' },
      { label: 'Migration Paths', value: 'Greenfield • Brownfield • SDT' }
    ],
    capabilities: [
      'All SAP ECC to S/4HANA Modules',
      'Clean Core BTP & ABAP RAP',
      'BODS, EMIGALL & Migration Cockpit'
    ],
    route: '/services#sap'
  },
  {
    id: 'cloud',
    code: 'ARCH-02',
    label: 'Salesforce, CRM & SaaS Architecture',
    shortLabel: 'CRM & SaaS',
    accent: 'teal',
    tagline:
      'Architect-grade Salesforce Clouds, custom CRM engineering, SAP–CRM bidirectional sync, and multi-tenant SaaS platforms.',
    protocol: 'REST / GraphQL / MuleSoft • Multi-Tenant',
    metrics: [
      { label: 'Salesforce Clouds', value: 'Sales • Service • Revenue CPQ • Exp' },
      { label: 'SaaS Engineering', value: 'Multi-Tenant • Billing • Microservices' },
      { label: 'Cloud & Integration', value: 'AWS • Azure • GCP • MuleSoft / BTP' }
    ],
    capabilities: [
      'Salesforce Apex, LWC & CPQ Architecture',
      'Custom CRM & SAP–Salesforce Sync',
      'Cloud-Native Multi-Tenant SaaS'
    ],
    route: '/services#tech'
  },
  {
    id: 'supply',
    code: 'ARCH-03',
    label: 'Supply Chain Control Tower',
    shortLabel: 'Supply Chain',
    accent: 'teal',
    tagline:
      'Real-time operational visibility from SAP IBP & S&OP demand planning to EWM warehouse and last-mile fulfillment.',
    protocol: 'EDI / Telemetry / RFID • Live Sync',
    metrics: [
      { label: 'Planning', value: 'SAP IBP & Multi-Echelon S&OP' },
      { label: 'Procurement', value: 'SAP Ariba & Automated 3-Way P2P' },
      { label: 'Execution', value: 'Dynamic Slotting & EWM / TM' }
    ],
    capabilities: [
      'Bottleneck Detection Analytics',
      'Supplier Lead-Time Scorecards',
      'Warehouse Wave Automation'
    ],
    route: '/services#supply-chain'
  },
  {
    id: 'procxel',
    code: 'TALENT-04',
    label: 'ProCXel AI Talent (IT & Non-IT)',
    shortLabel: 'ProCXel Talent',
    accent: 'rose',
    tagline:
      'Specialized IT & Non-IT recruitment consultancy powered by ProCXel AI Screener semantic matching.',
    protocol: 'Semantic ATS • IT & Non-IT Desks',
    metrics: [
      { label: 'IT Practice', value: 'SAP • Salesforce • SaaS • Cloud' },
      { label: 'Non-IT Practice', value: 'Supply Chain • Industrial • BFSI' },
      { label: 'Engagement', value: 'Permanent • C2H • Offshore Pods' }
    ],
    capabilities: [
      'Architect-Vetted IT Specialists',
      'Dedicated Non-IT Sector Desks',
      'Dedicated India Delivery Pods'
    ],
    route: '/procxel'
  }
];

export const CORE_ADVANTAGES = [
  {
    pillar: 'PILLAR 01',
    title: 'Enterprise Architect-Led Delivery',
    description:
      'Every SAP ECC-to-S/4HANA conversion, Salesforce CRM rollout, and SaaS build is governed by principal architects—eliminating rework and technical debt.'
  },
  {
    pillar: 'PILLAR 02',
    title: 'Full SAP & CRM Spectrum',
    description:
      'End-to-end coverage across all SAP modules (ECC to S/4HANA, BRIM, BTP) paired with Salesforce Clouds, custom CRM engineering, and multi-tenant SaaS.'
  },
  {
    pillar: 'PILLAR 03',
    title: 'Integrated IT & Non-IT Talent Ecosystem',
    description:
      'Backed by ProCXel, we rapidly source, evaluate, and onboard vetted IT and Non-IT specialists using AI-driven competency matching.'
  },
  {
    pillar: 'PILLAR 04',
    title: 'Clean Core & API-First Integration',
    description:
      'Standard-first SAP BTP extensions, MuleSoft/REST connectors, and modular SaaS architecture keep upgrades seamless across ERP and CRM boundaries.'
  },
  {
    pillar: 'PILLAR 05',
    title: 'Rigorous Quality Assurance',
    description:
      'Automated regression suites, data reconciliation controls, and enterprise security compliance ensure zero disruption during cutovers.'
  },
  {
    pillar: 'PILLAR 06',
    title: 'Global Delivery Agility',
    description:
      'Leveraging India as our engineering hub, we deliver time-zone aligned sprints, transparent milestone reporting, and 24/7 SLA-backed AMS.'
  }
];

export const ABOUT_FAQS = [
  {
    q: 'What is the relationship between ProwessBridge Tech and ProCXel?',
    a: 'ProCXel is the specialized IT and Non-IT recruitment consultancy brand of ProwessBridge Tech Pvt Ltd. While ProwessBridge delivers enterprise architecture and consulting across all SAP modules (ECC to S/4HANA), Salesforce & CRM, SaaS engineering, and supply chain operations, ProCXel manages permanent/C2H hiring, dedicated offshore pods, and our proprietary ProCXel AI Screener ATS.'
  },
  {
    q: 'Which SAP, CRM, and SaaS platforms do your architects cover?',
    a: 'We support the complete SAP lifecycle from ECC 6.0 to S/4HANA (FICO, SD, MM, PP, PM, QM, WM/EWM, HCM/SuccessFactors, Ariba, IBP, BRIM, ABAP RAP, BTP, Fiori, BODS/EMIGALL, and Basis/GRC) alongside Salesforce (Sales, Service, Experience, Revenue/CPQ, MuleSoft), custom CRM development, and cloud-native multi-tenant SaaS architecture.'
  },
  {
    q: 'Where are your delivery centers located?',
    a: 'Our primary engineering and technology delivery hub is located in India, supported by dedicated client engagement leads serving enterprises across North America, Europe, the Middle East, and Asia-Pacific with time-zone aligned governance.'
  },
  {
    q: 'What engagement models do you offer?',
    a: 'We offer Fixed-Price Project Delivery, Architecture Advisory, Time & Materials (T&M), Dedicated Offshore Engineering Pods, 24/7 SLA-backed Application Managed Services (AMS), and IT & Non-IT Permanent / Contract-to-Hire (C2H) staffing through ProCXel.'
  }
];

export const SAP_MODULES = [
  {
    code: 'ECC → S/4HANA • 01',
    title: 'SAP Finance, Controlling & Treasury (FI / CO / TRM)',
    description:
      'Universal Journal (ACDOCA), General Ledger, AP/AR, Asset Accounting, Product Costing, Central Finance (CFIN), and statutory close automation.'
  },
  {
    code: 'ECC → S/4HANA • 02',
    title: 'SAP Sales, Distribution & BRIM (SD / SOM / CC / CI / FI-CA)',
    description:
      'Order-to-Cash (O2C), pricing engines, high-volume subscription billing (SAP BRIM), Convergent Mediation, Convergent Charging, and FI-CA collections.'
  },
  {
    code: 'ECC → S/4HANA • 03',
    title: 'SAP Materials, Sourcing & Ariba (MM / P2P / SRM)',
    description:
      'Procure-to-Pay (P2P) automation, SAP Ariba supplier network integration, inventory valuation, contract lifecycle, and automated invoice verification.'
  },
  {
    code: 'ECC → S/4HANA • 04',
    title: 'SAP Manufacturing & Quality (PP / PM / QM / EHS)',
    description:
      'MRP Live, discrete & process manufacturing, BOM/routing, Enterprise Asset Management (PM), quality inspection plans, and shop-floor MES sync.'
  },
  {
    code: 'ECC → S/4HANA • 05',
    title: 'SAP Logistics, Warehouse & Planning (WM / EWM / TM / IBP)',
    description:
      'ECC WM to S/4HANA EWM modernization, dynamic slotting, wave management, Transportation Management (TM), and Integrated Business Planning (IBP).'
  },
  {
    code: 'ECC → S/4HANA • 06',
    title: 'SAP People & Project Systems (HCM / SuccessFactors / PS)',
    description:
      'Core HR, payroll transition from ECC HCM to SAP SuccessFactors, Employee Central integrations, and enterprise Project Systems (PS) billing.'
  },
  {
    code: 'ECC → S/4HANA • 07',
    title: 'ABAP on HANA, RAP, Fiori / UI5 & SAP BTP',
    description:
      'Clean Core side-by-side extensions on SAP BTP, custom code remediation (ATC), CDS Views, AMDP, RESTful ABAP (RAP), and modern Fiori UX.'
  },
  {
    code: 'ECC → S/4HANA • 08',
    title: 'Data Migration, BODS, EMIGALL & Datasphere',
    description:
      'Selective Data Transition, SAP Migration Cockpit, BODS ETL pipelines, EMIGALL objects, mock cutovers, SQL reconciliation, and SAC analytics.'
  },
  {
    code: 'ECC → S/4HANA • 09',
    title: 'SAP Basis, Security, GRC & RISE with SAP',
    description:
      'RISE with SAP cloud architecture, HANA DB high-availability, S/4HANA system conversion (SUM/DMO), GRC access control, and 24/7 Basis ops.'
  }
];

export const CRM_SAAS_PILLARS = [
  {
    tag: 'Salesforce Architecture',
    title: 'Salesforce Enterprise Clouds & CPQ',
    desc: 'Architect-led design and implementation across Sales Cloud, Service Cloud, Experience Cloud, and Revenue Cloud / CPQ with clean governance.',
    bullets: [
      'Enterprise Data Modeling, Sharing & Security Architecture',
      'Custom Apex, Lightning Web Components (LWC) & Flow Orchestration',
      'Lead-to-Cash & Quote-to-Cash (CPQ) Automation'
    ]
  },
  {
    tag: 'CRM & ERP Integration',
    title: 'Custom CRM Development & SAP–Salesforce Sync',
    desc: 'Bespoke CRM platforms and real-time bidirectional ERP–CRM integration unifying customer master, orders, invoices, and service entitlements.',
    bullets: [
      'SAP S/4HANA ↔ Salesforce Sync via MuleSoft & SAP BTP Integration Suite',
      'Custom Vertical CRM Portals (React / TypeScript / Node.js / Python)',
      'Legacy CRM Data Migration, Deduplication & MDM Governance'
    ]
  },
  {
    tag: 'SaaS Product Engineering',
    title: 'Multi-Tenant SaaS Architecture & Cloud Platforms',
    desc: 'End-to-end SaaS product blueprints built for enterprise scale: tenant isolation, RBAC/SSO, usage metering, subscription billing, and high-availability APIs.',
    bullets: [
      'Multi-Tenant Data Isolation, OAuth2 / SAML SSO & Audit Trails',
      'Subscription & Usage Metering Engines (Stripe / SAP BRIM Integration)',
      'Event-Driven Microservices (Kafka), GraphQL / REST & Zero-Downtime CI/CD'
    ]
  },
  {
    tag: 'Multi-Cloud & Quality',
    title: 'AWS, Azure, GCP & Automated QA Engineering',
    desc: 'Production cloud landing zones, Kubernetes orchestration, lakehouse data clouds, and Playwright end-to-end quality engineering.',
    bullets: [
      'Kubernetes (EKS / AKS / GKE) & Terraform Infrastructure-as-Code',
      'Snowflake / BigQuery Data Pipelines & Real-Time Observability',
      'Automated Regression & Performance Testing (Playwright / Selenium)'
    ]
  }
];

export const DELIVERY_PHASES = [
  {
    phase: 'PHASE 01',
    title: 'Discover & Assess',
    description:
      'Audit ECC/S/4HANA readiness, CRM/SaaS architecture, custom code footprint, and measurable ROI metrics.'
  },
  {
    phase: 'PHASE 02',
    title: 'Architect & Blueprint',
    description:
      'Design Clean Core ERP, Salesforce CRM, and multi-tenant SaaS blueprints with integrated API contracts.'
  },
  {
    phase: 'PHASE 03',
    title: 'Execute & Validate',
    description:
      'Agile sprint delivery with CI/CD automation, mock data conversions, dress rehearsals, and regression QA.'
  },
  {
    phase: 'PHASE 04',
    title: 'Optimize & Support',
    description:
      'Zero-disruption cutover, hypercare governance, 24/7 SLA-backed AMS, and continuous performance tuning.'
  }
];

export const PROCXEL_STAFFING_MODELS = [
  'Permanent Lateral & Executive Search',
  'Contract Staffing & Short-Term Augmentation',
  'Contract-to-Hire (C2H) Models',
  'SAP, Salesforce & SaaS IT Staffing Pods',
  'Non-IT Engineering, Supply Chain & BFSI Talent',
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
    title: 'Information Technology, Salesforce, CRM & SaaS',
    summary:
      'Principal architects, Salesforce leads, SaaS product engineers, and cloud specialists building enterprise digital platforms.',
    roles: [
      'Salesforce Architects, Apex/LWC & MuleSoft Leads',
      'Full-Stack & Multi-Tenant SaaS Engineers (React, Node, Python, Java)',
      'Cloud & DevOps Architects (AWS, Azure, GCP, Kubernetes)',
      'Data Engineers, Snowflake Architects & BI Analysts',
      'QA Automation Engineers & Engineering Directors'
    ]
  },
  {
    code: 'SECTOR 02',
    title: 'SAP ECC to S/4HANA & Enterprise ERP',
    summary:
      'Certified functional and technical specialists across all SAP modules for ECC conversions, S/4HANA, BRIM, and AMS.',
    roles: [
      'SAP Functional Leads (FICO, SD, MM, PP, PM, QM, HCM)',
      'SAP BRIM, Convergent Mediation & FI-CA Experts',
      'SAP EWM, TM, Ariba & IBP Consultants',
      'ABAP on HANA, RAP, Fiori & BTP Architects',
      'SAP Basis, Security, GRC & Migration (BODS/EMIGALL) Leads'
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
    tabLabel: 'SAP ECC–S/4HANA Architect',
    name: 'Priya Sharma',
    role: 'Enterprise SAP ECC → S/4HANA & BRIM Architect',
    experience: '14+ Years • Bengaluru / Hybrid',
    score: 96,
    verdict: 'Strong Executive Fit',
    summary:
      '14+ years leading complex ECC 6.0 to S/4HANA conversions across FICO, SD, MM, EWM, and BRIM. Certified in RISE with SAP, Clean Core governance, ABAP RAP, and SAP BTP.',
    skills: [
      { label: 'ECC to S/4HANA & Clean Core Architecture', score: 98 },
      { label: 'FICO, SD/MM, EWM & BRIM (O2C/FI-CA)', score: 95 },
      { label: 'ABAP on HANA, RAP & BTP Extensions', score: 92 },
      { label: 'Global Rollout & Cutover Governance', score: 97 }
    ],
    matchedChips: ['SAP ECC', 'S/4HANA', 'Clean Core', 'SAP BTP', 'ABAP RAP', 'FICO', 'BRIM'],
    gapChips: ['SAP Datasphere']
  },
  {
    id: 'cloud',
    tabLabel: 'Salesforce & SaaS Architect',
    name: 'Rahul Verma',
    role: 'Principal Salesforce CRM & Multi-Tenant SaaS Architect',
    experience: '11+ Years • Hyderabad / Remote',
    score: 94,
    verdict: 'Strong Technical Fit',
    summary:
      '11+ years architecting Salesforce Sales/Service/CPQ ecosystems, MuleSoft SAP–CRM integrations, and multi-tenant SaaS platforms across React, Node.js, AWS EKS, and Terraform.',
    skills: [
      { label: 'Salesforce Architecture (Apex / LWC / CPQ)', score: 96 },
      { label: 'SAP–CRM Integration (MuleSoft & REST APIs)', score: 95 },
      { label: 'Multi-Tenant SaaS & Microservices (AWS/K8s)', score: 93 },
      { label: 'CI/CD, Terraform & Security Governance', score: 92 }
    ],
    matchedChips: ['Salesforce CPQ', 'Apex / LWC', 'MuleSoft', 'Multi-Tenant SaaS', 'AWS EKS', 'React', 'Node.js'],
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
      { label: 'Integrated Business Planning (S&OP / IBP)', score: 94 },
      { label: 'Procure-to-Pay (P2P) & Spend Analytics', score: 92 },
      { label: 'Warehouse Fulfillment & SAP EWM', score: 89 },
      { label: 'Control Tower Telemetry & KPIs', score: 90 }
    ],
    matchedChips: ['S&OP Planning', 'Procure-to-Pay', 'SAP EWM', 'Control Tower', 'Demand Forecasting', 'WMS'],
    gapChips: ['TMS Carrier API', 'RFID Hardware']
  }
];
