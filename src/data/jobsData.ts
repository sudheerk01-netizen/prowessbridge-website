export type CareerTrack = 'it' | 'non-it';

export interface JobOpening {
  id: string;
  title: string;
  track: CareerTrack;
  department: string;
  deptKey: 'sap' | 'crm-saas' | 'cloud' | 'supply' | 'ops' | 'talent';
  location: string;
  locKey: 'hybrid' | 'remote';
  employmentType: string;
  experience: string;
  expOverall: string;
  expSpecial: string;
  urgent: boolean;
  description: string;
  responsibilities: string[];
  preferred: string;
  tags: string[];
}

export const FALLBACK_JOBS: JobOpening[] = [
  {
    id: 'PB-SAP-CM-01',
    title: 'SAP Convergent Mediation Developer',
    track: 'it',
    department: 'SAP Practice (BRIM)',
    deptKey: 'sap',
    location: 'India Delivery Hub / Hybrid / Remote',
    locKey: 'hybrid',
    employmentType: 'C2H (Contract-to-Hire)',
    experience: '9+ Years overall | 5+ Years SAP CM',
    expOverall: '9+ Years',
    expSpecial: '5+ Years SAP CM',
    urgent: true,
    description:
      'We are looking for an experienced SAP Convergent Mediation Developer with strong expertise in high-volume usage and event processing environments. You will architect mediation pipelines, transformation logic, and seamless integration with SAP BRIM, CC, CI, FI-CA, and S/4HANA.',
    responsibilities: [
      'Design, develop and support enterprise SAP Convergent Mediation solutions',
      'Develop mediation pipelines, transformation logic, enrichment and routing rules',
      'Process and transform high-volume usage and real-time event data',
      'Support event collection, normalisation, validation, duplicate detection, and error handling',
      'Integrate with SAP CC, CI, FI-CA, and SAP S/4HANA via APIs and middleware',
      'Optimise mediation pipelines for ultra-high-volume processing and performance tuning',
      'Develop automation scripts, support deployments, root cause analysis (RCA), and maintain technical runbooks'
    ],
    preferred: 'SAP S/4HANA | Integration Suite | SAP BTP | Kafka / Event Streaming | Cloud SAP | DevOps',
    tags: [
      'SAP Convergent Mediation',
      'SAP BRIM',
      'Event Processing',
      'Mediation Pipelines',
      'SAP CC',
      'SAP CI',
      'FI-CA',
      'APIs & Middleware',
      'Performance Tuning'
    ]
  },
  {
    id: 'PB-SAP-ABAP-02',
    title: 'SAP ABAP Developer — S/4HANA / BRIM / FI-CA / Fiori',
    track: 'it',
    department: 'SAP Practice (BRIM & S/4HANA)',
    deptKey: 'sap',
    location: 'India Delivery Hub / Hybrid / Remote',
    locKey: 'hybrid',
    employmentType: 'C2H (Contract-to-Hire)',
    experience: '10+ Years SAP ABAP | 6+ Years BRIM / FI-CA',
    expOverall: '10+ Years',
    expSpecial: '6+ Years BRIM/FI-CA',
    urgent: true,
    description:
      'We are looking for a highly experienced SAP ABAP Developer with strong expertise in S/4HANA, BRIM, FI-CA, and Fiori/UI5. You will engineer custom objects, CDS views, AMDP, RAP, OData APIs, and support end-to-end billing, invoicing, payments, and dunning integrations.',
    responsibilities: [
      'Develop SAP custom objects, enhancements, reports, interfaces, conversions and forms',
      'Develop solutions using ABAP Objects (OO), CDS Views, AMDP, RAP and OData',
      'Build REST/SOAP APIs and enterprise integration solutions',
      'Debug, refactor and optimise ABAP programs, memory consumption and integrations',
      'Develop data migration and ETL solutions using IDocs, BAPIs, Migration Cockpit, LSMW, EMIGALL and BODS',
      'Develop and deploy modern SAP Fiori/UI5 applications',
      'Support BRIM components including SOM, CI, CC and FI-CA',
      'Enhance billing, invoicing, payments and dunning processes',
      'Support BRIM integration with CRM and external systems',
      'Work with RFC, IDocs, REST/SOAP and secure authentication protocols',
      'Support SAP CRM Web UI, GENIL/BOL and One Order architecture'
    ],
    preferred: 'SAP BTP | Business Application Studio (BAS) | Fiori Elements | DevOps | Agile',
    tags: [
      'SAP ABAP',
      'S/4HANA',
      'BRIM',
      'FI-CA',
      'ABAP OO',
      'CDS Views',
      'AMDP',
      'RAP',
      'OData',
      'Fiori/UI5',
      'IDocs',
      'RFC',
      'GENIL/BOL'
    ]
  },
  {
    id: 'PB-SAP-DATA-03',
    title: 'SAP BRIM Data Analyst / Developer — BODS + EMIGALL',
    track: 'it',
    department: 'SAP Practice (Data Migration)',
    deptKey: 'sap',
    location: 'India Delivery Hub / Hybrid / Remote',
    locKey: 'hybrid',
    employmentType: 'C2H (Contract-to-Hire)',
    experience: '9+ Years overall | 5+ Years BODS | 3+ Years EMIGALL',
    expOverall: '9+ Years',
    expSpecial: '5+ Yrs BODS | 3+ Yrs EMIGALL',
    urgent: true,
    description:
      'We are looking for an experienced professional with strong expertise in SAP BODS, EMIGALL, and SAP BRIM/FI-CA data migration. You will lead source-to-target mapping, ETL jobs, EMIGALL object configuration, mock conversions, and production cutovers.',
    responsibilities: [
      'Support SAP BRIM data migration and conversion across SOM, CC, CI and FI-CA',
      'Develop source-to-target mappings and complex transformation logic',
      'Design and maintain BODS ETL jobs, workflows, data cleansing and scripts',
      'Optimise ETL performance and troubleshoot complex job failures',
      'Configure EMIGALL migration objects and load programs',
      'Support master and transactional data migration across legacy and S/4HANA systems',
      'Execute migration loads, automated data validation and reconciliation reports',
      'Support mock conversions, dress rehearsals and production cutover windows',
      'Develop SQL queries and reconciliation verification dashboards',
      'Support BRIM integrations with S/4HANA, CRM and external legacy architectures'
    ],
    preferred: 'SAP Data Migration Cockpit | SAP HANA | Datasphere | SAC | Cloud SAP Environments',
    tags: [
      'SAP BODS',
      'SAP BRIM',
      'EMIGALL',
      'FI-CA Migration',
      'ETL',
      'Data Mapping',
      'Data Transformation',
      'SQL',
      'Reconciliation',
      'S/4HANA'
    ]
  },
  {
    id: 'PB-SAP-BRIM-04',
    title: 'SAP BRIM Developer — SOM / CC / CI / FI-CA',
    track: 'it',
    department: 'SAP Practice (BRIM End-to-End)',
    deptKey: 'sap',
    location: 'India Delivery Hub / Hybrid / Remote',
    locKey: 'remote',
    employmentType: 'C2H (Contract-to-Hire)',
    experience: '9+ Years overall | 5+ Years SAP BRIM',
    expOverall: '9+ Years',
    expSpecial: '5+ Years SAP BRIM',
    urgent: true,
    description:
      'We are looking for an experienced SAP BRIM Developer with strong hands-on expertise across SOM, CC, CI, and FI-CA. You will develop subscription and usage-based billing solutions, invoicing aggregations, financial postings, ABAP enhancements, and third-party integrations.',
    responsibilities: [
      'Develop and support SAP BRIM end-to-end technical solutions',
      'Work on complex subscription management and usage-based billing models',
      'Develop SOM (Subscription Order Management) processes, master data, and integrations',
      'Support Convergent Charging (CC), rating, pricing tiers, and mediation integrations',
      'Develop Convergent Invoicing (CI), billing aggregation, and financial posting solutions',
      'Support FI-CA, payments, collections, automated dunning, and reconciliation workflows',
      'Develop custom ABAP enhancements, BADIs, user exits, APIs, and OData services',
      'Support S/4HANA, CRM/CX, and third-party enterprise integrations',
      'Participate in testing, troubleshooting, performance tuning, and production support'
    ],
    preferred: 'SAP BTP | Integration Suite | Fiori | Datasphere | Cloud SAP | DevOps / CI/CD',
    tags: [
      'SAP BRIM',
      'SOM',
      'Convergent Charging (CC)',
      'Convergent Invoicing (CI)',
      'FI-CA',
      'ABAP',
      'SAP HANA',
      'S/4HANA Integration',
      'APIs',
      'OData',
      'Middleware'
    ]
  }
];
