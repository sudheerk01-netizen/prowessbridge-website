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
  { name: 'Terraform', category: 'Infrastructure as Code' },
  { name: 'GenAI & LLMs', category: 'RAG • Agents • MLOps' },
  { name: 'Python & TensorFlow', category: 'ML & Data Science' },
  { name: 'Flutter & React Native', category: 'Cross-Platform Mobile' },
  { name: 'iOS / SwiftUI & Kotlin', category: 'Native Mobile Apps' },
  { name: 'React, Angular & Java', category: 'Full-Stack Web' }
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

export const DATA_AI_MOBILE_PILLARS = [
  {
    tag: 'GenAI & LLM Engineering',
    title: 'Enterprise RAG, Copilots & AI Guardrails',
    desc: 'Production generative AI systems engineered with retrieval-augmented generation, evaluation harnesses, prompt guardrails, and secure enterprise access controls.',
    bullets: [
      'RAG Pipelines, Vector Search & Document Intelligence',
      'Evaluation Harnesses, Guardrails & Latency Optimization',
      'Domain Copilots, Agent Workflows & Model Fine-Tuning'
    ]
  },
  {
    tag: 'Machine Learning & MLOps',
    title: 'Applied ML, Python & Production MLOps',
    desc: 'End-to-end machine learning lifecycle from experimentation in Python, TensorFlow, and PyTorch to automated model registries, serving, and drift monitoring.',
    bullets: [
      'Predictive Modeling, Ranking, NLP & Computer Vision',
      'MLOps CI/CD, Feature Stores & Model Registry Governance',
      'Live Drift Monitoring, A/B Rollouts & Telemetry Pipelines'
    ]
  },
  {
    tag: 'Data Engineering & Analytics',
    title: 'Lakehouse Data Clouds & BI Decision Models',
    desc: 'Reliable data movement and analytics engineering uniting enterprise ERP, CRM, and streaming events across modern cloud data warehouses.',
    bullets: [
      'Snowflake, BigQuery, Databricks & SAP Datasphere',
      'Real-Time Event Streaming (Kafka) & dbt Analytics Modeling',
      'Trusted Executive BI Reporting & Data Quality Controls'
    ]
  },
  {
    tag: 'Web & Mobile Product Engineering',
    title: 'Full-Stack Web & Native / Cross-Platform Mobile',
    desc: 'High-performance customer portals and mobile applications built across modern web frameworks and unified native or cross-platform mobile stacks.',
    bullets: [
      'Full-Stack Web: React, Angular, Node.js, Java, PHP, MERN & MEAN',
      'Native Mobile: iOS (Swift / SwiftUI) & Android (Kotlin)',
      'Cross-Platform Mobile: Flutter & React Native Enterprise Apps'
    ]
  }
];

export interface HireByTechRole {
  name: string;
  focus: string;
}

export interface HireByTechCategory {
  id: string;
  label: string;
  roles: HireByTechRole[];
}

export const HIRE_BY_TECH_CATEGORIES: HireByTechCategory[] = [
  {
    id: 'sap',
    label: 'SAP ECC–S/4HANA',
    roles: [
      { name: 'SAP FICO & Treasury Leads', focus: 'Universal Journal (ACDOCA), CFIN, Controlling & Statutory Close' },
      { name: 'SAP SD, MM & EWM Consultants', focus: 'O2C, P2P, Ariba Integration, Warehouse Slotting & TM' },
      { name: 'SAP BRIM & FI-CA Specialists', focus: 'Subscription Order Management, Convergent Charging & Invoicing' },
      { name: 'ABAP on HANA, RAP & BTP Architects', focus: 'Clean Core Extensions, CDS Views, OData APIs & Fiori / UI5' },
      { name: 'SAP Basis, GRC & RISE Leads', focus: 'S/4HANA Conversions (SUM/DMO), Security & 24/7 Operations' },
      { name: 'BODS, EMIGALL & Migration Leads', focus: 'Selective Data Transition, Migration Cockpit & SQL Reconciliation' }
    ]
  },
  {
    id: 'ai-data',
    label: 'AI, ML & Data',
    roles: [
      { name: 'LLM / GenAI Engineers', focus: 'RAG Pipelines, Evaluation Harnesses, Guardrails & Agentic Apps' },
      { name: 'Machine Learning Engineers', focus: 'Production Model Build, Ranking, NLP, Vision & Experimentation' },
      { name: 'MLOps / AI Platform Engineers', focus: 'Model Serving, Feature Stores, Monitoring & Cloud GPU Ops' },
      { name: 'Data Engineers', focus: 'Snowflake, BigQuery, Databricks, Kafka & Automated ETL' },
      { name: 'Analytics / BI Engineers', focus: 'dbt Models, Trusted Datasets, Metrics & Executive Reporting' },
      { name: 'Data Scientists', focus: 'Statistical Forecasting, Causal Inference & Applied Research' },
      { name: 'Python & TensorFlow Leads', focus: 'PyTorch / TensorFlow Pipelines, FastAPI & Distributed Compute' }
    ]
  },
  {
    id: 'web',
    label: 'Web & Full-Stack',
    roles: [
      { name: 'React.js Developers', focus: 'TypeScript SPAs, Design Systems, State & Core Web Vitals' },
      { name: 'Angular Developers', focus: 'Enterprise Portals, RxJS Architecture & Modular UI Suites' },
      { name: 'Node.js Developers', focus: 'High-Throughput REST / GraphQL APIs & Event Microservices' },
      { name: 'Java & Spring Boot Engineers', focus: 'Mission-Critical Backends, Distributed Transactions & Kafka' },
      { name: 'Full-Stack (MERN / MEAN)', focus: 'End-to-End Product Delivery from Database Schema to UI' },
      { name: 'PHP / Laravel Engineers', focus: 'Web Platforms, Commerce Backends & Legacy Modernization' },
      { name: 'Principal Technical Architects', focus: 'System Design, Integration Contracts & Non-Functional Rigor' }
    ]
  },
  {
    id: 'mobile',
    label: 'Mobile Apps',
    roles: [
      { name: 'iOS & SwiftUI Developers', focus: 'Native Apple Experiences, Offline Sync & App Store Release' },
      { name: 'Android & Kotlin Developers', focus: 'Jetpack Compose, Coroutines, Hardware Telemetry & Play Ops' },
      { name: 'Flutter Developers', focus: 'Single-Codebase High-FPS Mobile & Tablet Enterprise Apps' },
      { name: 'React Native Developers', focus: 'Shared TypeScript Product Codebases & Native Module Bridges' }
    ]
  },
  {
    id: 'crm-cloud',
    label: 'CRM, SaaS & Cloud',
    roles: [
      { name: 'Salesforce Architects & Apex / LWC', focus: 'Sales, Service, Experience & Revenue CPQ Clouds' },
      { name: 'MuleSoft & Integration Leads', focus: 'Real-Time Bidirectional SAP S/4HANA ↔ Salesforce Sync' },
      { name: 'Multi-Tenant SaaS Engineers', focus: 'Tenant Isolation, SAML/OIDC SSO, Metering & Billing Cores' },
      { name: 'AWS, Azure & GCP Engineers', focus: 'Landing Zones, Serverless, IAM Security & FinOps Tuning' },
      { name: 'DevOps & Kubernetes Leads', focus: 'EKS / AKS / GKE Orchestration, Terraform IaC & GitOps' }
    ]
  },
  {
    id: 'non-it',
    label: 'Non-IT & Domain',
    roles: [
      { name: 'Supply Chain & S&OP Leads', focus: 'IBP Forecasting, P2P Sourcing, Freight & EWM Fulfilment' },
      { name: 'Manufacturing & Automation', focus: 'Plant Operations, PLC / Robotics, CAD/CAM & Six Sigma QA' },
      { name: 'Healthcare & Pharma Specialists', focus: 'Clinical Systems, Pharma Serialization & Regulatory Ops' },
      { name: 'BFSI, FinTech & GCC Leadership', focus: 'Core Banking, Risk/AML Compliance & Shared Service Centers' }
    ]
  }
];

export interface EngagementComparisonRow {
  aspect: string;
  fullTime: string;
  contract: string;
  dataAi: string;
  managedPods: string;
}

export const ENGAGEMENT_COMPARISON_ROWS: EngagementComparisonRow[] = [
  {
    aspect: 'Primary Focus',
    fullTime: 'Lasting core hire directly on your payroll',
    contract: 'Timed specialist capacity for peaks & rollouts',
    dataAi: 'Architect-calibrated brief & depth screen',
    managedPods: 'Multi-seat delivery pod with shared governance'
  },
  {
    aspect: 'Best Used For',
    fullTime: 'Long-term product, ERP & leadership ownership',
    contract: 'SAP cutovers, migrations & fixed delivery windows',
    dataAi: 'LLM, MLOps, Data & principal engineering mandates',
    managedPods: 'End-to-end engineering sprints & 24/7 AMS'
  },
  {
    aspect: 'Commercial Path',
    fullTime: 'Permanent lateral or executive placement',
    contract: 'Monthly / T&M contract or Contract-to-Hire (C2H)',
    dataAi: 'Permanent or contract on the same quality bar',
    managedPods: 'Dedicated India pod or milestone-based SLA'
  },
  {
    aspect: 'Screening & Vetting',
    fullTime: 'ProCXel AI Screener + domain architect interview',
    contract: 'Hands-on stack & scenario verification',
    dataAi: 'Outcomes, production depth & ownership probe',
    managedPods: 'Cross-functional pod calibration before kickoff'
  },
  {
    aspect: 'Security & NDA',
    fullTime: 'Mutual NDA & verified candidate chain',
    contract: 'Contractor NDA, RBAC & statutory compliance',
    dataAi: 'Data confidentiality & IP terms locked upfront',
    managedPods: 'Dedicated NDA workflows, audit trails & SLA'
  }
];

export const OWNERSHIP_SPLIT = {
  clientOwns: [
    'Final interview sign-off and hiring decision',
    'Internal technical bar & business priority setting',
    'Compensation bands, rate approvals & budget guardrails',
    'Day-to-day product direction and backlog priorities after start',
    'Long-term retention and internal roadmap ownership'
  ],
  prowessOwns: [
    'Structured role mapping & technical brief calibration',
    'Direct specialist sourcing against agreed outcomes (no keyword spam)',
    'Architect-led technical depth & ownership screening before panel',
    'Shortlist packs with strengths, skill gaps & suggested interview probes',
    'Offer close, contractor onboarding, India payroll & post-join follow-up'
  ]
};

export const PRE_SEARCH_CHECKLIST = [
  {
    step: '01',
    title: '90-Day Role Outcome',
    detail: 'What measurable deliverable or architecture milestone the hire must land first.'
  },
  {
    step: '02',
    title: 'Must-Have Stack vs. Nice-to-Have',
    detail: 'Separating non-negotiable production skills from coachable tooling.'
  },
  {
    step: '03',
    title: 'Ownership Level',
    detail: 'Clarifying whether the seat executes tasks, owns a workstream, or sets architecture.'
  },
  {
    step: '04',
    title: 'Team Shape & Governance',
    detail: 'Who reviews design quality, reporting lines, and time-zone collaboration.'
  },
  {
    step: '05',
    title: 'System & Data Reality',
    detail: 'Greenfield build, legacy ECC modernization, regulated BFSI/pharma, or live SaaS.'
  },
  {
    step: '06',
    title: 'Permanent vs. Contract Path',
    detail: 'Locking permanent, C2H, or managed pod commercial terms upfront before sourcing.'
  }
];

export const SECURITY_COMPLIANCE_PILLARS = [
  {
    tag: 'Data Security & RBAC',
    title: 'Encrypted Handling & Role-Based Access',
    description:
      'Candidate CVs, enterprise architecture artifacts, and hiring specifications are transmitted over encrypted channels with strict role-based access across authorized HR, directors, and practice leads.'
  },
  {
    tag: 'NDA-Ready Workflows',
    title: 'Mutual Confidentiality & IP Protection',
    description:
      'Every consulting discovery, SAP/CRM integration assessment, and specialist search can operate under mutual NDA and written IP protection agreements before source systems or role maps are shared.'
  },
  {
    tag: 'India Compliance & Payroll',
    title: 'Statutory Onboarding & Contractor Governance',
    description:
      'For India delivery pods and contract assignments, ProwessBridge coordinates employment documentation, statutory filings, offer administration, and compliant contractor lifecycles.'
  },
  {
    tag: 'Audit-Ready Delivery & SLAs',
    title: 'Documented Checkpoints & Cutover Controls',
    description:
      'Reproducible QA suites, SQL data reconciliation checks, GRC access governance, and written delivery obligations ensure transparent accountability across fixed-price, T&M, and AMS engagements.'
  }
];
