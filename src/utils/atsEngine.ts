export interface QueuedCvItem {
  id: string;
  fileName: string;
  fileSize: number;
  text: string;
  candidateName: string;
  email: string;
  phone: string;
  charCount: number;
  status: 'Ready' | 'Low Text' | 'Parse Warning';
}

export interface ScreenedCandidate {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  fileName: string;
  score: number;
  recommendation: 'Strong Fit' | 'Shortlisted' | 'Needs Review';
  matchedSkills: string[];
  missingSkills: string[];
}

declare global {
  interface Window {
    pdfjsLib?: {
      GlobalWorkerOptions: { workerSrc: string };
      getDocument: (opts: { data: ArrayBuffer }) => {
        promise: Promise<{
          numPages: number;
          getPage: (n: number) => Promise<{
            getTextContent: () => Promise<{ items: Array<{ str?: string }> }>;
          }>;
        }>;
      };
    };
    mammoth?: {
      extractRawText: (opts: { arrayBuffer: ArrayBuffer }) => Promise<{ value: string }>;
    };
  }
}

const SKILLS_MASTER: string[] = [
  // SAP & Enterprise ERP
  'SAP S/4HANA', 'S/4HANA', 'SAP BRIM', 'BRIM', 'SAP Convergent Mediation', 'Convergent Mediation',
  'Convergent Charging', 'SAP CC', 'Convergent Invoicing', 'SAP CI', 'FI-CA', 'SOM',
  'SAP ABAP', 'ABAP', 'ABAP OO', 'CDS Views', 'AMDP', 'RAP', 'OData', 'Fiori', 'UI5',
  'SAP BTP', 'SAP BODS', 'BODS', 'EMIGALL', 'IDocs', 'RFC', 'GENIL', 'BOL', 'One Order',
  'SAP FICO', 'FICO', 'SAP MM', 'SAP SD', 'SAP PP', 'SAP PM', 'SAP EWM', 'EWM', 'SAP Basis',
  'SAP HANA', 'Migration Cockpit', 'LSMW', 'Integration Suite', 'Datasphere', 'SAP SAC',
  'Oracle ERP', 'Workday', 'Salesforce', 'Dynamics 365', 'NetSuite',
  // Cloud, Software & Data
  'Python', 'Java', 'JavaScript', 'TypeScript', 'React', 'Angular', 'Vue', 'Next.js', 'Node.js',
  'Go', 'Golang', 'C#', '.NET', 'Spring Boot', 'FastAPI', 'Django', 'Flask', 'Microservices',
  'PostgreSQL', 'MySQL', 'MongoDB', 'Oracle', 'Redis', 'Snowflake', 'BigQuery', 'Databricks',
  'Docker', 'Kubernetes', 'AWS', 'GCP', 'Azure', 'Terraform', 'Ansible', 'Jenkins', 'GitHub Actions',
  'GraphQL', 'REST API', 'SOAP', 'Middleware', 'Kafka', 'RabbitMQ', 'Linux', 'Unix', 'SQL',
  'ETL', 'Data Mapping', 'Data Transformation', 'Reconciliation', 'Performance Tuning', 'Power BI', 'Tableau',
  'Machine Learning', 'Deep Learning', 'PyTorch', 'TensorFlow', 'NLP', 'LLM', 'Scikit-Learn', 'Pandas', 'NumPy',
  'Git', 'CI/CD', 'DevOps', 'SRE', 'Cybersecurity', 'Playwright', 'Selenium', 'Cypress', 'QA Automation', 'Agile', 'Scrum',
  // Supply Chain, Manufacturing, Retail, Healthcare & BFSI
  'S&OP', 'Demand Planning', 'Procure-to-Pay', 'P2P', 'Order-to-Cash', 'O2C', 'WMS', 'TMS',
  'Control Tower', 'Supply Chain', 'Inventory Optimization', 'Logistics', 'Procurement', 'Six Sigma',
  'Lean Manufacturing', 'PLC', 'SCADA', 'CAD', 'CAM', 'Robotics', 'IoT', 'Embedded Systems',
  'Shopify', 'Magento', 'Omnichannel', 'Merchandising', 'CRM',
  'HIPAA', 'FDA', 'GMP', 'Clinical Trials', 'Pharmacovigilance', 'Serialization',
  'AML', 'KYC', 'IFRS', 'Risk Management', 'Treasury', 'Core Banking', 'FinTech', 'Audit', 'Compliance',
  'Executive Search', 'Talent Acquisition', 'ATS', 'Recruitment', 'HRBP', 'Stakeholder Management'
];

const STOPWORDS = new Set([
  'the', 'and', 'for', 'with', 'that', 'this', 'from', 'have', 'will', 'your', 'their', 'about',
  'into', 'across', 'using', 'strong', 'experience', 'years', 'year', 'role', 'position', 'work',
  'working', 'team', 'teams', 'skills', 'required', 'preferred', 'responsibilities', 'requirements',
  'looking', 'experienced', 'ability', 'knowledge', 'good', 'excellent', 'must', 'should', 'including',
  'support', 'develop', 'design', 'manage', 'build', 'ensure', 'provide', 'drive', 'lead', 'hands',
  'end', 'based', 'high', 'complex', 'solutions', 'systems', 'business', 'enterprise', 'client',
  'clients', 'global', 'india', 'hybrid', 'remote', 'location', 'employment', 'type', 'contract',
  'full', 'time', 'hire', 'overall', 'plus', 'minimum', 'degree', 'bachelor', 'master', 'etc',
  'key', 'job', 'description', 'summary', 'overview', 'candidate', 'candidates', 'process', 'processes'
]);

const loadedScripts = new Set<string>();

function loadExternalScript(src: string): Promise<void> {
  if (loadedScripts.has(src)) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.onload = () => {
      loadedScripts.add(src);
      resolve();
    };
    script.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.head.appendChild(script);
  });
}

async function ensurePdfJs(): Promise<boolean> {
  if (window.pdfjsLib) return true;
  try {
    await loadExternalScript('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js');
    const pdfjs = (globalThis as unknown as Window).pdfjsLib;
    if (pdfjs) {
      pdfjs.GlobalWorkerOptions.workerSrc =
        'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
      return true;
    }
  } catch {
    // Fallback to raw binary string extraction
  }
  return false;
}

async function ensureMammoth(): Promise<boolean> {
  if (window.mammoth) return true;
  try {
    await loadExternalScript('https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.6.0/mammoth.browser.min.js');
    return Boolean((globalThis as unknown as Window).mammoth);
  } catch {
    return false;
  }
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) => window.setTimeout(() => reject(new Error('Parse timeout')), ms))
  ]);
}

function extractFallbackPdfText(binary: string): string {
  const matches = binary.match(/\(([^()]{2,})\)/g);
  if (matches && matches.length > 5) {
    return matches.map((m) => m.slice(1, -1)).join(' ');
  }
  return binary.replace(/[^\x20-\x7E\n\r\t]/g, ' ').replace(/\s+/g, ' ');
}

function readFileFallbackText(file: File, isBinary: boolean): Promise<string> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const raw = String(e.target?.result || '');
      resolve(isBinary ? extractFallbackPdfText(raw) : raw.replace(/[^\x20-\x7E\n\r\t]/g, ' '));
    };
    reader.onerror = () => resolve('');
    if (isBinary) reader.readAsBinaryString(file);
    else reader.readAsText(file);
  });
}

export async function extractTextFromFile(file: File): Promise<string> {
  const lowerName = (file.name || '').toLowerCase();

  if (lowerName.endsWith('.pdf') || file.type === 'application/pdf') {
    const ready = await ensurePdfJs();
    if (ready && window.pdfjsLib) {
      try {
        const arrayBuffer = await file.arrayBuffer();
        const loadingTask = window.pdfjsLib.getDocument({ data: arrayBuffer });
        const pdf = await withTimeout(loadingTask.promise, 6500);
        let fullText = '';
        for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
          const page = await pdf.getPage(pageNum);
          const content = await page.getTextContent();
          fullText += content.items.map((item) => item.str || '').join(' ') + '\n';
        }
        if (fullText.trim().length > 15) return fullText.trim();
      } catch {
        // Fall back to binary text scan
      }
    }
    return readFileFallbackText(file, true);
  }

  if (lowerName.endsWith('.docx')) {
    const ready = await ensureMammoth();
    if (ready && window.mammoth) {
      try {
        const arrayBuffer = await file.arrayBuffer();
        const result = await withTimeout(window.mammoth.extractRawText({ arrayBuffer }), 6500);
        if (result?.value && result.value.trim().length > 10) {
          return result.value.trim();
        }
      } catch {
        // Fall back
      }
    }
  }

  return readFileFallbackText(file, false);
}

export function extractContactMetadata(
  text: string,
  fallbackFileName: string
): { name: string; email: string; phone: string } {
  let cleanFallback = String(fallbackFileName || 'Candidate')
    .replace(/\.[^/.]+$/, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\b(resume|cv|curriculum|vitae|profile|updated|final|202\d)\b/gi, '')
    .replace(/\s+/g, ' ')
    .trim();

  cleanFallback = cleanFallback
    ? cleanFallback.replace(/\b\w/g, (l) => l.toUpperCase())
    : 'Candidate';

  const safeText = String(text || '');
  const emailMatch = safeText.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  const phoneMatch = safeText.match(/(\+?\d{1,3}[-.\s]?)?\(?\d{3,4}\)?[-.\s]?\d{3,5}[-.\s]?\d{4,5}/);

  let name = cleanFallback;
  const lines = safeText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 2 && l.length < 40);

  if (lines.length > 0) {
    const firstLine = lines[0];
    const looksLikeName =
      /^[A-Za-z][A-Za-z.\s'-]{2,32}$/.test(firstLine) &&
      !/resume|curriculum|vitae|profile|summary|contact|email|phone|mobile|experience|objective/i.test(
        firstLine
      );
    if (looksLikeName) name = firstLine;
  }

  return {
    name,
    email: emailMatch ? emailMatch[0] : 'Not found in CV',
    phone: phoneMatch ? phoneMatch[0].trim() : 'Not found in CV'
  };
}

function escapeReg(s: string): string {
  return s.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&');
}

export function extractTargetKeywords(jdText: string, jobProfile: string): string[] {
  const combined = `${jobProfile}\n${jdText}`;

  const matchedMaster = SKILLS_MASTER.filter((skill) =>
    new RegExp(`(^|[^a-zA-Z0-9])${escapeReg(skill)}([^a-zA-Z0-9]|$)`, 'i').test(combined)
  );

  const dynamicTerms = new Set<string>();
  const acronymMatches = combined.match(/\b[A-Z][A-Z0-9/#&+-]{1,10}\b/g) || [];
  acronymMatches.forEach((tok) => {
    const lower = tok.toLowerCase();
    if (!STOPWORDS.has(lower) && tok.length >= 2 && !/^\d+$/.test(tok)) {
      dynamicTerms.add(tok);
    }
  });

  const wordFreq: Record<string, number> = {};
  const words = combined.match(/\b[A-Za-z][A-Za-z0-9+#.-]{2,}\b/g) || [];
  words.forEach((w) => {
    const lower = w.toLowerCase();
    if (!STOPWORDS.has(lower) && !/^\d+$/.test(lower)) {
      wordFreq[lower] = (wordFreq[lower] || 0) + 1;
    }
  });

  const topDynamicWords = Object.entries(wordFreq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 14)
    .map(([w]) => w.charAt(0).toUpperCase() + w.slice(1));

  const finalTerms: string[] = [];
  const seen = new Set<string>();
  [...matchedMaster, ...Array.from(dynamicTerms), ...topDynamicWords].forEach((term) => {
    const key = term.toLowerCase();
    if (!seen.has(key) && finalTerms.length < 22) {
      seen.add(key);
      finalTerms.push(term);
    }
  });

  return finalTerms;
}

export function evaluateSingleResume(
  resumeText: string,
  meta: { name: string; email: string; phone: string },
  targetTerms: string[],
  jdText: string,
  jobProfile: string,
  fileName: string,
  idx: number
): ScreenedCandidate {
  const safeResume = String(resumeText || '');
  const matchedSkills: string[] = [];
  const missingSkills: string[] = [];

  targetTerms.forEach((term) => {
    const rx = new RegExp(`(^|[^a-zA-Z0-9])${escapeReg(term)}([^a-zA-Z0-9]|$)`, 'i');
    if (rx.test(safeResume)) matchedSkills.push(term);
    else missingSkills.push(term);
  });

  const jdWords = new Set(
    (jdText.toLowerCase().match(/\b[a-z]{4,}\b/g) || []).filter((w) => !STOPWORDS.has(w))
  );
  const cvWords = new Set(
    (safeResume.toLowerCase().match(/\b[a-z]{4,}\b/g) || []).filter((w) => !STOPWORDS.has(w))
  );

  let overlapCount = 0;
  jdWords.forEach((w) => {
    if (cvWords.has(w)) overlapCount++;
  });

  const lexicalOverlap = jdWords.size > 0 ? (overlapCount / Math.min(jdWords.size, 60)) * 100 : 50;
  const skillRatio = targetTerms.length > 0 ? (matchedSkills.length / targetTerms.length) * 100 : lexicalOverlap;
  const rawScore = skillRatio * 0.78 + Math.min(100, lexicalOverlap) * 0.22;
  const score = safeResume.trim().length < 25 ? 10 : Math.min(99, Math.max(15, Math.round(rawScore)));

  let recommendation: ScreenedCandidate['recommendation'] = 'Shortlisted';
  if (score >= 85) recommendation = 'Strong Fit';
  else if (score < 65) recommendation = 'Needs Review';

  return {
    id: `cand_${Date.now()}_${idx}_${Math.random().toString(36).slice(2, 6)}`,
    name: meta.name,
    email: meta.email,
    phone: meta.phone,
    role: jobProfile,
    fileName,
    score,
    recommendation,
    matchedSkills,
    missingSkills
  };
}

export function exportCandidatesCsv(candidates: ScreenedCandidate[]): void {
  if (!candidates.length) return;
  const esc = (v: string) => `"${String(v || '').replace(/"/g, '""')}"`;
  let csv =
    'Rank,Candidate Name,Email,Phone,Job Profile,Match Score,Recommendation,Matched Skills,Missing Skills,Source File\n';
  candidates.forEach((c, idx) => {
    csv +=
      [
        idx + 1,
        esc(c.name),
        esc(c.email),
        esc(c.phone),
        esc(c.role),
        esc(`${c.score}%`),
        esc(c.recommendation),
        esc(c.matchedSkills.join('; ')),
        esc(c.missingSkills.join('; ')),
        esc(c.fileName)
      ].join(',') + '\n';
  });

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `procxel_hr_shortlist_${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
