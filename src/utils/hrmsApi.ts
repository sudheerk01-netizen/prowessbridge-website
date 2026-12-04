import { FALLBACK_JOBS, type JobOpening } from '../data/jobsData';

export const HRMS_ENDPOINTS = [
  'https://hrms.procxel.com',
  'https://procxel-hrms-portal-production.up.railway.app'
] as const;

export const ALLOWED_HR_DOMAINS = [
  '@procxel.com',
  '@prowessbridgetech.com',
  '@prowessbridge.com'
] as const;

async function fetchWithTimeout(url: string, init: RequestInit = {}, ms = 6500): Promise<Response> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), ms);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    window.clearTimeout(timer);
  }
}

function normalizeJob(raw: Record<string, unknown>, idx: number): JobOpening {
  const title = String(raw.title || 'Enterprise Consultant');
  const dept = String(raw.department || 'SAP Practice');
  const loc = String(raw.location || 'India Delivery Hub / Hybrid / Remote');
  const rawDeptKey = String(raw.deptKey || '').toLowerCase();
  const rawLocKey = String(raw.locKey || '').toLowerCase();
  const rawTrack = String(raw.track || raw.category || raw.domainType || '').toLowerCase();
  const combinedText = `${title} ${dept} ${rawDeptKey}`.toLowerCase();

  let deptKey: JobOpening['deptKey'] = 'sap';
  if (/salesforce|crm|saas|mulesoft|apex|lwc/.test(combinedText)) deptKey = 'crm-saas';
  else if (rawDeptKey === 'tech' || rawDeptKey === 'cloud' || /cloud|devops|software|full-stack|java|python|react|qa/.test(combinedText)) deptKey = 'cloud';
  else if (rawDeptKey === 'supply' || /supply|logis|warehouse|freight|procurement|s&op/.test(combinedText)) deptKey = 'supply';
  else if (rawDeptKey === 'talent' || /talent|recruit|hr\b|human resource/.test(combinedText)) deptKey = 'talent';
  else if (/manufactur|plant|finance|bfsi|pharma|health|retail|audit|operations/.test(combinedText) && !/sap|cloud|software|crm|saas/.test(combinedText)) deptKey = 'ops';

  let track: JobOpening['track'] = 'it';
  if (/non[\s-_]?it/.test(rawTrack)) {
    track = 'non-it';
  } else if (rawTrack === 'it') {
    track = 'it';
  } else if (deptKey === 'supply' || deptKey === 'ops' || deptKey === 'talent') {
    track = 'non-it';
  }

  const locKey: JobOpening['locKey'] =
    rawLocKey === 'remote' || (loc.toLowerCase().includes('remote') && !loc.toLowerCase().includes('hybrid'))
      ? 'remote'
      : 'hybrid';

  return {
    id: String(raw.id || `PB-OPEN-${idx + 1}`),
    title,
    track,
    department: dept,
    deptKey,
    location: loc,
    locKey,
    employmentType: String(raw.employmentType || 'Full-Time / C2H'),
    experience: String(raw.experience || raw.expOverall || '5+ Years'),
    expOverall: String(raw.expOverall || raw.experience || '5+ Years'),
    expSpecial: String(raw.expSpecial || dept),
    urgent: Boolean(raw.urgent),
    description: String(raw.description || ''),
    responsibilities: Array.isArray(raw.responsibilities) ? raw.responsibilities.map(String) : [],
    preferred: String(raw.preferred || ''),
    tags: Array.isArray(raw.tags) ? raw.tags.map(String) : []
  };
}

export async function fetchLiveJobs(): Promise<{ jobs: JobOpening[]; source: 'live' | 'fallback' }> {
  for (const baseUrl of HRMS_ENDPOINTS) {
    try {
      const res = await fetchWithTimeout(`${baseUrl}/api/public/careers/jobs`, { cache: 'no-store' }, 5500);
      if (!res.ok) continue;
      const data = await res.json();
      if (data && data.success && Array.isArray(data.jobs) && data.jobs.length > 0) {
        return {
          jobs: data.jobs.map((j: Record<string, unknown>, i: number) => normalizeJob(j, i)),
          source: 'live'
        };
      }
    } catch {
      // Try next HRMS endpoint or fallback gracefully
    }
  }
  return { jobs: FALLBACK_JOBS, source: 'fallback' };
}

export interface CareerApplicationPayload {
  jobId: string;
  jobTitle: string;
  domain: string;
  fullName: string;
  email: string;
  phone: string;
  location: string;
  experience: string;
  noticePeriod: string;
  linkedinUrl: string;
  currentCompany: string;
  cvFile: File;
  coverLetterFile?: File | null;
}

export interface CareerApplicationResult {
  deliveredToHrms: boolean;
  referenceId: string;
  mailtoFallbackUrl: string;
}

export async function submitCareerApplication(
  payload: CareerApplicationPayload
): Promise<CareerApplicationResult> {
  const cvSizeLabel = `${(payload.cvFile.size / 1024).toFixed(1)} KB`;
  const jsonPayload = {
    jobId: payload.jobId,
    jobTitle: payload.jobTitle,
    domain: payload.domain,
    fullName: payload.fullName,
    email: payload.email,
    phone: payload.phone,
    location: payload.location,
    experience: payload.experience,
    noticePeriod: payload.noticePeriod,
    linkedinUrl: payload.linkedinUrl,
    currentCompany: payload.currentCompany,
    cvFileName: payload.cvFile.name,
    cvFileSize: cvSizeLabel,
    coverLetterFileName: payload.coverLetterFile ? payload.coverLetterFile.name : ''
  };

  for (const baseUrl of HRMS_ENDPOINTS) {
    // 1. Attempt multipart FormData upload first so actual CV & cover letter binaries transmit when supported
    try {
      const formData = new FormData();
      Object.entries(jsonPayload).forEach(([k, v]) => formData.append(k, String(v)));
      formData.append('cv', payload.cvFile);
      formData.append('resume', payload.cvFile);
      if (payload.coverLetterFile) {
        formData.append('coverLetter', payload.coverLetterFile);
      }

      const multipartRes = await fetchWithTimeout(
        `${baseUrl}/api/public/careers/apply`,
        { method: 'POST', body: formData },
        8000
      );
      if (multipartRes.ok) {
        const data = await multipartRes.json().catch(() => ({}));
        return {
          deliveredToHrms: true,
          referenceId: data.referenceId || `PB-APP-${Math.floor(1000 + Math.random() * 9000)}`,
          mailtoFallbackUrl: buildCareerMailto(jsonPayload)
        };
      }
    } catch {
      // Fall through to JSON submission
    }

    // 2. JSON fallback matching the live HRMS public careers contract
    try {
      const jsonRes = await fetchWithTimeout(
        `${baseUrl}/api/public/careers/apply`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(jsonPayload)
        },
        7000
      );
      if (jsonRes.ok) {
        const data = await jsonRes.json().catch(() => ({}));
        return {
          deliveredToHrms: true,
          referenceId: data.referenceId || `PB-APP-${Math.floor(1000 + Math.random() * 9000)}`,
          mailtoFallbackUrl: buildCareerMailto(jsonPayload)
        };
      }
    } catch {
      // Try next endpoint
    }
  }

  return {
    deliveredToHrms: false,
    referenceId: `PB-LOCAL-${Math.floor(1000 + Math.random() * 9000)}`,
    mailtoFallbackUrl: buildCareerMailto(jsonPayload)
  };
}

function buildCareerMailto(data: Record<string, string>): string {
  const subject = `[Application ${data.jobId}] ${data.jobTitle} — ${data.fullName}`;
  const body = [
    `Position: ${data.jobTitle} (${data.jobId})`,
    `Practice Domain: ${data.domain}`,
    `Full Name: ${data.fullName}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    `Location: ${data.location}`,
    `Total Experience: ${data.experience}`,
    `Notice Period: ${data.noticePeriod}`,
    data.linkedinUrl ? `LinkedIn: ${data.linkedinUrl}` : '',
    data.currentCompany ? `Current Company / CTC: ${data.currentCompany}` : '',
    `Attached CV File: ${data.cvFileName} (${data.cvFileSize}) — please attach this file before sending.`
  ]
    .filter(Boolean)
    .join('\n');

  return `mailto:careers@prowessbridgetech.com?cc=info@procxel.com&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export interface ContactEnquiryPayload {
  fullName: string;
  email: string;
  company: string;
  category: string;
  details: string;
  targetDeskEmail: 'info@prowessbridgetech.com' | 'info@procxel.com';
  targetDeskLabel: string;
}

export interface ContactEnquiryResult {
  deliveredViaApi: boolean;
  mailtoUrl: string;
}

export async function submitContactEnquiry(
  payload: ContactEnquiryPayload
): Promise<ContactEnquiryResult> {
  const subject = `[Website Enquiry • ${payload.category}] ${payload.fullName}${payload.company ? ` (${payload.company})` : ''}`;
  const body = [
    `Routing Desk: ${payload.targetDeskLabel}`,
    `Name: ${payload.fullName}`,
    `Business Email: ${payload.email}`,
    payload.company ? `Organization: ${payload.company}` : '',
    `Area of Interest: ${payload.category}`,
    '',
    'Project / Hiring Requirements:',
    payload.details
  ]
    .filter((line) => line !== undefined)
    .join('\n');

  const mailtoUrl = `mailto:${payload.targetDeskEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  for (const baseUrl of HRMS_ENDPOINTS) {
    try {
      const res = await fetchWithTimeout(
        `${baseUrl}/api/public/enquiries`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        },
        4500
      );
      if (res.ok) {
        return { deliveredViaApi: true, mailtoUrl };
      }
    } catch {
      // Endpoint unreachable or not configured — fall back honestly to pre-filled mailto handoff
    }
  }

  return { deliveredViaApi: false, mailtoUrl };
}

export interface HrAuthSession {
  email: string;
  displayIdentity: string;
  role: 'super_admin' | 'hr_admin';
  loginTime: string;
}

export async function authenticateHrUser(
  emailInput: string,
  password: string
): Promise<{ success: true; session: HrAuthSession } | { success: false; error: string }> {
  const email = emailInput.trim().toLowerCase();

  if (!ALLOWED_HR_DOMAINS.some((domain) => email.endsWith(domain))) {
    return {
      success: false,
      error:
        'Access Denied: Only authorized @procxel.com or @prowessbridgetech.com HR and Director accounts are permitted.'
    };
  }

  if (!password.trim()) {
    return { success: false, error: 'Please enter your ProCXel HRMS password.' };
  }

  let unreachableCount = 0;

  for (const baseUrl of HRMS_ENDPOINTS) {
    try {
      const resp = await fetchWithTimeout(
        `${baseUrl}/api/auth/login`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        },
        7500
      );

      const data = await resp.json().catch(() => ({}));

      if (resp.ok && data.success && data.user) {
        const role = data.user.role;
        if (role !== 'super_admin' && role !== 'hr_admin') {
          return {
            success: false,
            error:
              'Access Restricted: Only ProCXel / ProwessBridge Internal HR and Directors may access the ATS Console.'
          };
        }

        const roleLabel = role === 'super_admin' ? 'Director' : 'HR Admin';
        return {
          success: true,
          session: {
            email,
            role,
            displayIdentity: `${data.user.fullName || email} (${roleLabel})`,
            loginTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        };
      }

      if (resp.status === 401 || resp.status === 403) {
        return {
          success: false,
          error: data.error || 'Invalid HRMS username or password.'
        };
      }
    } catch {
      unreachableCount += 1;
    }
  }

  if (unreachableCount === HRMS_ENDPOINTS.length) {
    return {
      success: false,
      error:
        'Unable to reach the ProCXel HRMS authentication service. Please check your network connection or sign in directly at hrms.procxel.com.'
    };
  }

  return {
    success: false,
    error: 'Authentication failed. Please verify your ProCXel HRMS credentials.'
  };
}
