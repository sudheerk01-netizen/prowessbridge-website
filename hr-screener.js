/**
 * ProCXel-Screener Enterprise ATS — Internal HR Portal Engine (Full Multi-CV Batch Reader & Scorer)
 * Restricted to Authorized ProwessBridge Tech & ProCXel HR Personnel
 */

(function () {
  if (typeof window.pdfjsLib !== "undefined") {
    window.pdfjsLib.GlobalWorkerOptions.workerSrc =
      "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
  }

  // Live ProCXel HRMS API endpoints (for unified Username + Password authentication)
  const HRMS_API_ENDPOINTS = [
    "https://hrms.procxel.com",
    "https://procxel-hrms-portal-production.up.railway.app"
  ];
  // Fallback SHA-256 hash when HRMS server is offline (Default: ProCXel@HR2026)
  const AUTHORIZED_PASSCODE_HASH = "e9e59ac4e3ba265d85db6a99c31843931c1fe2bd7d4d0814144fa465adeb3d06";
  const ALLOWED_DOMAINS = ["@procxel.com", "@prowessbridgetech.com", "@prowessbridge.com"];
  const SESSION_KEY = "procxel_hr_auth_session_v1";

  const SKILLS_MASTER = [
    // SAP & Enterprise ERP
    "SAP S/4HANA", "S/4HANA", "SAP BRIM", "BRIM", "SAP Convergent Mediation", "Convergent Mediation",
    "Convergent Charging", "SAP CC", "Convergent Invoicing", "SAP CI", "FI-CA", "SOM",
    "SAP ABAP", "ABAP", "ABAP OO", "CDS Views", "AMDP", "RAP", "OData", "Fiori", "UI5",
    "SAP BTP", "SAP BODS", "BODS", "EMIGALL", "IDocs", "RFC", "GENIL", "BOL", "One Order",
    "SAP FICO", "FICO", "SAP MM", "SAP SD", "SAP PP", "SAP PM", "SAP EWM", "EWM", "SAP Basis",
    "SAP HANA", "Migration Cockpit", "LSMW", "Integration Suite", "Datasphere", "SAP SAC",
    "Oracle ERP", "Workday", "Salesforce", "Dynamics 365", "NetSuite",
    // Cloud, Software & Data
    "Python", "Java", "JavaScript", "TypeScript", "React", "Angular", "Vue", "Next.js", "Node.js",
    "Go", "Golang", "C#", ".NET", "Spring Boot", "FastAPI", "Django", "Flask", "Microservices",
    "PostgreSQL", "MySQL", "MongoDB", "Oracle", "Redis", "Snowflake", "BigQuery", "Databricks",
    "Docker", "Kubernetes", "AWS", "GCP", "Azure", "Terraform", "Ansible", "Jenkins", "GitHub Actions",
    "GraphQL", "REST API", "SOAP", "Middleware", "Kafka", "RabbitMQ", "Linux", "Unix", "SQL",
    "ETL", "Data Mapping", "Data Transformation", "Reconciliation", "Performance Tuning", "Power BI", "Tableau",
    "Machine Learning", "Deep Learning", "PyTorch", "TensorFlow", "NLP", "LLM", "Scikit-Learn", "Pandas", "NumPy",
    "Git", "CI/CD", "DevOps", "SRE", "Cybersecurity", "Playwright", "Selenium", "Cypress", "QA Automation", "Agile", "Scrum",
    // Supply Chain, Manufacturing, Retail, Healthcare & BFSI
    "S&OP", "Demand Planning", "Procure-to-Pay", "P2P", "Order-to-Cash", "O2C", "WMS", "TMS",
    "Control Tower", "Supply Chain", "Inventory Optimization", "Logistics", "Procurement", "Six Sigma",
    "Lean Manufacturing", "PLC", "SCADA", "CAD", "CAM", "Robotics", "IoT", "Embedded Systems",
    "Shopify", "Magento", "Omnichannel", "Merchandising", "CRM",
    "HIPAA", "FDA", "GMP", "Clinical Trials", "Pharmacovigilance", "Serialization",
    "AML", "KYC", "IFRS", "Risk Management", "Treasury", "Core Banking", "FinTech", "Audit", "Compliance",
    "Executive Search", "Talent Acquisition", "ATS", "Recruitment", "HRBP", "Stakeholder Management"
  ];

  const STOPWORDS = new Set([
    "the", "and", "for", "with", "that", "this", "from", "have", "will", "your", "their", "about",
    "into", "across", "using", "strong", "experience", "years", "year", "role", "position", "work",
    "working", "team", "teams", "skills", "required", "preferred", "responsibilities", "requirements",
    "looking", "experienced", "ability", "knowledge", "good", "excellent", "must", "should", "including",
    "support", "develop", "design", "manage", "build", "ensure", "provide", "drive", "lead", "hands",
    "end", "based", "high", "complex", "solutions", "systems", "business", "enterprise", "client",
    "clients", "global", "india", "hybrid", "remote", "location", "employment", "type", "contract",
    "full", "time", "hire", "overall", "plus", "minimum", "degree", "bachelor", "master", "etc",
    "key", "job", "description", "summary", "overview", "candidate", "candidates", "process", "processes"
  ]);

  let hrCandidates = [];
  let queuedCvs = []; // { id, fileName, fileSize, text, candidateName, email, phone, charCount, status }
  let activeParsingCount = 0;

  async function hashPasscode(str) {
    if (window.crypto && window.crypto.subtle) {
      const enc = new TextEncoder().encode(str);
      const buf = await window.crypto.subtle.digest("SHA-256", enc);
      return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
    }
    return null;
  }

  function getActiveSession() {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function setActiveSession(email) {
    const session = {
      email: email,
      loginTime: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      authorized: true
    };
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return session;
  }

  function clearActiveSession() {
    sessionStorage.removeItem(SESSION_KEY);
  }

  function formatBytes(bytes) {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function withTimeout(promise, ms) {
    return Promise.race([
      promise,
      new Promise((_, reject) => setTimeout(() => reject(new Error("Parse timeout")), ms))
    ]);
  }

  function showHrToast(message) {
    const container = document.getElementById("hrToastContainer");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = "hr-toast";
    toast.innerHTML = `<span style="color:var(--teal); font-weight:800;">⚡</span> <span>${escapeHtml(message)}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(12px)";
      setTimeout(() => toast.remove(), 300);
    }, 3600);
  }

  function updateRunButtonState() {
    const btn = document.getElementById("hrRunScreenBtn");
    if (!btn) return;
    if (activeParsingCount > 0) {
      btn.disabled = true;
      btn.textContent = `⏳ Reading uploaded CVs (${queuedCvs.length} ready)...`;
    } else {
      btn.disabled = false;
      btn.textContent = queuedCvs.length > 1
        ? `⚡ Run AI Batch Screening (${queuedCvs.length} CVs)`
        : "⚡ Run AI Batch Screening";
    }
  }

  function updatePortalVisibility() {
    const lockedBanner = document.getElementById("hrLockedGate");
    const workspace = document.getElementById("hrScreenerWorkspace");
    const staffEmailDisplay = document.getElementById("hrActiveStaffEmail");
    const session = getActiveSession();

    if (!lockedBanner || !workspace) return;

    if (session && session.authorized) {
      lockedBanner.style.display = "none";
      workspace.style.display = "block";
      if (staffEmailDisplay) {
        staffEmailDisplay.textContent = `${session.email} (Signed in ${session.loginTime})`;
      }
      renderHrLeaderboard();
      updateHrStats();
    } else {
      lockedBanner.style.display = "block";
      workspace.style.display = "none";
    }
  }

  function updateHrStats() {
    const totalEl = document.getElementById("hrStatTotal");
    const strongEl = document.getElementById("hrStatStrong");
    const avgEl = document.getElementById("hrStatAvg");
    if (totalEl) totalEl.textContent = hrCandidates.length;
    if (strongEl) strongEl.textContent = hrCandidates.filter(c => c.score >= 85).length;
    if (avgEl) {
      const avg = hrCandidates.length
        ? Math.round(hrCandidates.reduce((acc, c) => acc + c.score, 0) / hrCandidates.length)
        : 0;
      avgEl.textContent = avg + "%";
    }
  }

  // ============================================================
  // RESILIENT FILE TEXT EXTRACTION (PDF.js + Mammoth + Fallback)
  // ============================================================
  function extractFallbackPdfText(binary) {
    const matches = binary.match(/\(([^()]{2,})\)/g);
    if (matches && matches.length > 5) {
      return matches.map(m => m.slice(1, -1)).join(" ");
    }
    return binary.replace(/[^\x20-\x7E\n\r\t]/g, " ").replace(/\s+/g, " ");
  }

  function readFileFallbackText(file, isBinary) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const raw = e.target.result || "";
        resolve(isBinary ? extractFallbackPdfText(raw) : raw.replace(/[^\x20-\x7E\n\r\t]/g, " "));
      };
      reader.onerror = () => resolve("");
      if (isBinary) {
        reader.readAsBinaryString(file);
      } else {
        reader.readAsText(file);
      }
    });
  }

  async function extractTextFromFile(file) {
    const lowerName = (file.name || "").toLowerCase();

    // 1. PDF via PDF.js with 6s timeout + fallback
    if (lowerName.endsWith(".pdf") || file.type === "application/pdf") {
      if (typeof window.pdfjsLib !== "undefined") {
        try {
          const arrayBuffer = await file.arrayBuffer();
          const loadingTask = window.pdfjsLib.getDocument({ data: arrayBuffer });
          const pdf = await withTimeout(loadingTask.promise, 6000);
          let fullText = "";
          for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
            const page = await pdf.getPage(pageNum);
            const content = await page.getTextContent();
            const strings = content.items.map(item => item.str || "");
            fullText += strings.join(" ") + "\n";
          }
          if (fullText.trim().length > 15) return fullText.trim();
        } catch (err) {
          console.warn(`PDF.js fallback for ${file.name}:`, err);
        }
      }
      return await readFileFallbackText(file, true);
    }

    // 2. DOCX via Mammoth.js with 6s timeout + fallback
    if (lowerName.endsWith(".docx")) {
      if (typeof window.mammoth !== "undefined") {
        try {
          const arrayBuffer = await file.arrayBuffer();
          const result = await withTimeout(window.mammoth.extractRawText({ arrayBuffer }), 6000);
          if (result && result.value && result.value.trim().length > 10) {
            return result.value.trim();
          }
        } catch (err) {
          console.warn(`Mammoth fallback for ${file.name}:`, err);
        }
      }
    }

    // 3. TXT / Legacy DOC / Fallback
    return await readFileFallbackText(file, false);
  }

  function extractContactMetadata(text, fallbackFileName) {
    let cleanFallback = String(fallbackFileName || "Candidate")
      .replace(/\.[^/.]+$/, "")
      .replace(/[-_]+/g, " ")
      .replace(/\b(resume|cv|curriculum|vitae|profile|updated|final|202\d)\b/gi, "")
      .replace(/\s+/g, " ")
      .trim();
    cleanFallback = cleanFallback
      ? cleanFallback.replace(/\b\w/g, l => l.toUpperCase())
      : "Candidate";

    const safeText = String(text || "");
    const emailMatch = safeText.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
    const phoneMatch = safeText.match(/(\+?\d{1,3}[-.\s]?)?\(?\d{3,4}\)?[-.\s]?\d{3,5}[-.\s]?\d{4,5}/);

    const email = emailMatch ? emailMatch[0] : "Not found in CV";
    const phone = phoneMatch ? phoneMatch[0].trim() : "Not found in CV";

    let name = cleanFallback;
    const lines = safeText.split(/\r?\n/).map(l => l.trim()).filter(l => l.length > 2 && l.length < 40);
    if (lines.length > 0) {
      const firstLine = lines[0];
      const looksLikeName =
        /^[A-Za-z][A-Za-z.\s'-]{2,32}$/.test(firstLine) &&
        !/resume|curriculum|vitae|profile|summary|contact|email|phone|mobile|experience|objective/i.test(firstLine);
      if (looksLikeName) {
        name = firstLine;
      }
    }

    return { name, email, phone };
  }

  // ============================================================
  // 1. CUSTOM JD FILE UPLOAD HANDLER
  // ============================================================
  async function handleHrJdFile(file) {
    if (!file) return;
    const jdInput = document.getElementById("hrJdInput");
    const profileInput = document.getElementById("hrJobProfileInput");
    const jdChip = document.getElementById("hrJdChip");
    const jdFileName = document.getElementById("hrJdFileName");
    const jdFileSize = document.getElementById("hrJdFileSize");
    const jdDropTitle = document.getElementById("hrJdDropTitle");

    if (jdDropTitle) jdDropTitle.textContent = "Reading Job Description...";
    try {
      const extracted = await extractTextFromFile(file);
      if (jdInput) jdInput.value = extracted;
      if (jdFileName) jdFileName.textContent = file.name;
      if (jdFileSize) jdFileSize.textContent = formatBytes(file.size);
      if (jdChip) jdChip.classList.add("active");

      if (profileInput && !profileInput.value.trim()) {
        const suggested = file.name
          .replace(/\.[^/.]+$/, "")
          .replace(/[-_]+/g, " ")
          .replace(/\b(jd|job description)\b/gi, "")
          .replace(/\s+/g, " ")
          .trim();
        if (suggested) {
          profileInput.value = suggested.replace(/\b\w/g, l => l.toUpperCase());
        }
      }

      showHrToast(`JD "${file.name}" loaded (${extracted.length} chars).`);
    } catch (err) {
      console.error("JD read error:", err);
      showHrToast(`Could not parse "${file.name}". Please paste the JD text manually.`);
    } finally {
      if (jdDropTitle) jdDropTitle.textContent = "Upload Job Description (JD) File";
    }
  }

  // ============================================================
  // 2. MULTI-CV QUEUE MANAGEMENT (ISOLATED PER-FILE TRY/CATCH)
  // ============================================================
  async function addCvsToQueue(fileList) {
    const files = Array.from(fileList || []);
    if (!files.length) return;

    const dropTitle = document.getElementById("hrDropTitle");
    activeParsingCount += files.length;
    updateRunButtonState();

    let addedCount = 0;
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (dropTitle) {
        dropTitle.textContent = `Reading CV ${i + 1} of ${files.length}: ${file.name}`;
      }

      try {
        if (queuedCvs.some(item => item.fileName === file.name && item.fileSize === file.size)) {
          continue;
        }
        const text = await extractTextFromFile(file);
        const meta = extractContactMetadata(text, file.name);
        queuedCvs.push({
          id: "cv_" + Date.now() + "_" + i + "_" + Math.random().toString(36).slice(2, 6),
          fileName: file.name,
          fileSize: file.size,
          text: text || "",
          candidateName: meta.name,
          email: meta.email,
          phone: meta.phone,
          charCount: (text || "").trim().length,
          status: (text || "").trim().length > 25 ? "Ready" : "Low Text"
        });
        addedCount++;
        renderCvQueue();
      } catch (err) {
        console.error(`Error reading CV ${file.name}:`, err);
        queuedCvs.push({
          id: "cv_" + Date.now() + "_" + i + "_" + Math.random().toString(36).slice(2, 6),
          fileName: file.name,
          fileSize: file.size,
          text: file.name,
          candidateName: file.name.replace(/\.[^/.]+$/, ""),
          email: "Not found in CV",
          phone: "Not found in CV",
          charCount: 0,
          status: "Parse Warning"
        });
        addedCount++;
        renderCvQueue();
      } finally {
        activeParsingCount = Math.max(0, activeParsingCount - 1);
        updateRunButtonState();
      }
    }

    if (dropTitle) dropTitle.textContent = "Click or drag & drop multiple CVs here";
    updateRunButtonState();
    if (addedCount > 0) {
      showHrToast(`Loaded ${addedCount} CV${addedCount > 1 ? "s" : ""} (${queuedCvs.length} total ready to screen).`);
    }
  }

  function renderCvQueue() {
    const listEl = document.getElementById("hrCvQueueList");
    const headerEl = document.getElementById("hrCvQueueHeader");
    const countEl = document.getElementById("hrCvQueueCount");

    if (countEl) {
      countEl.textContent = `${queuedCvs.length} CV${queuedCvs.length === 1 ? "" : "s"} Queued`;
    }
    if (headerEl) {
      headerEl.style.display = queuedCvs.length > 0 ? "flex" : "none";
    }
    if (!listEl) return;

    if (queuedCvs.length === 0) {
      listEl.innerHTML = "";
      return;
    }

    listEl.innerHTML = queuedCvs.map((item, idx) => `
      <div class="hr-cv-item">
        <div class="hr-cv-item-info">
          <span style="color:var(--teal); font-weight:800; font-size:0.78rem;">#${idx + 1}</span>
          <span class="hr-cv-filename" title="${escapeHtml(item.fileName)}">${escapeHtml(item.fileName)}</span>
          <span class="file-size-badge">${formatBytes(item.fileSize)}</span>
          <span class="file-size-badge" style="color:${item.status === "Ready" ? "#a6f254" : "#ffab4d"};">${item.status}</span>
        </div>
        <button type="button" class="hr-cv-remove" data-cv-id="${item.id}" title="Remove CV">&times;</button>
      </div>
    `).join("");

    listEl.querySelectorAll(".hr-cv-remove").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-cv-id");
        queuedCvs = queuedCvs.filter(c => c.id !== id);
        renderCvQueue();
        updateRunButtonState();
      });
    });
  }

  // ============================================================
  // 3. DYNAMIC SKILL & KEYWORD EXTRACTION ENGINE
  // ============================================================
  function extractTargetKeywords(jdText, jobProfile) {
    const combined = `${jobProfile}\n${jdText}`;
    const escapeReg = (s) => s.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&");

    const matchedMaster = SKILLS_MASTER.filter(skill =>
      new RegExp(`(^|[^a-zA-Z0-9])${escapeReg(skill)}([^a-zA-Z0-9]|$)`, "i").test(combined)
    );

    const dynamicTerms = new Set();
    const acronymMatches = combined.match(/\b[A-Z][A-Z0-9/#&+-]{1,10}\b/g) || [];
    acronymMatches.forEach(tok => {
      const lower = tok.toLowerCase();
      if (!STOPWORDS.has(lower) && tok.length >= 2 && !/^\d+$/.test(tok)) {
        dynamicTerms.add(tok);
      }
    });

    const wordFreq = {};
    const words = combined.match(/\b[A-Za-z][A-Za-z0-9+#.-]{2,}\b/g) || [];
    words.forEach(w => {
      const lower = w.toLowerCase();
      if (!STOPWORDS.has(lower) && !/^\d+$/.test(lower)) {
        wordFreq[lower] = (wordFreq[lower] || 0) + 1;
      }
    });

    const topDynamicWords = Object.entries(wordFreq)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 14)
      .map(([w]) => w.charAt(0).toUpperCase() + w.slice(1));

    const finalTerms = [];
    const seen = new Set();
    [...matchedMaster, ...Array.from(dynamicTerms), ...topDynamicWords].forEach(term => {
      const key = term.toLowerCase();
      if (!seen.has(key) && finalTerms.length < 22) {
        seen.add(key);
        finalTerms.push(term);
      }
    });

    return finalTerms;
  }

  function evaluateSingleResume(resumeText, candidateMeta, targetTerms, jdText, jobProfile, fileName, idx) {
    const escapeReg = (s) => s.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&");
    const safeResume = String(resumeText || "");

    const matchedSkills = [];
    const missingSkills = [];

    targetTerms.forEach(term => {
      const rx = new RegExp(`(^|[^a-zA-Z0-9])${escapeReg(term)}([^a-zA-Z0-9]|$)`, "i");
      if (rx.test(safeResume)) {
        matchedSkills.push(term);
      } else {
        missingSkills.push(term);
      }
    });

    const jdWords = new Set(
      (jdText.toLowerCase().match(/\b[a-z]{4,}\b/g) || []).filter(w => !STOPWORDS.has(w))
    );
    const cvWords = new Set(
      (safeResume.toLowerCase().match(/\b[a-z]{4,}\b/g) || []).filter(w => !STOPWORDS.has(w))
    );
    let overlapCount = 0;
    jdWords.forEach(w => { if (cvWords.has(w)) overlapCount++; });
    const lexicalOverlap = jdWords.size > 0 ? (overlapCount / Math.min(jdWords.size, 60)) * 100 : 50;

    const skillRatio = targetTerms.length > 0 ? (matchedSkills.length / targetTerms.length) * 100 : lexicalOverlap;
    const rawScore = skillRatio * 0.78 + Math.min(100, lexicalOverlap) * 0.22;
    const score = safeResume.trim().length < 25 ? 10 : Math.min(99, Math.max(15, Math.round(rawScore)));

    let recommendation = "Shortlisted";
    let recClass = "hr-rec-moderate";
    if (score >= 85) {
      recommendation = "Strong Fit";
      recClass = "hr-rec-strong";
    } else if (score < 65) {
      recommendation = "Needs Review";
      recClass = "hr-rec-low";
    }

    return {
      id: "cand_" + Date.now() + "_" + idx + "_" + Math.random().toString(36).slice(2, 6),
      name: candidateMeta.name,
      email: candidateMeta.email,
      phone: candidateMeta.phone,
      role: jobProfile,
      fileName: fileName,
      score,
      recommendation,
      recClass,
      matchedSkills,
      missingSkills
    };
  }

  function runBatchScreening() {
    if (activeParsingCount > 0) {
      showHrToast("Please wait a moment while remaining CVs finish reading...");
      return;
    }

    const profileInput = document.getElementById("hrJobProfileInput");
    const jdInput = document.getElementById("hrJdInput");
    const pasteInput = document.getElementById("hrResumePaste");

    const jobProfile = profileInput ? profileInput.value.trim() : "";
    const jdText = jdInput ? jdInput.value.trim() : "";
    const pastedResume = pasteInput ? pasteInput.value.trim() : "";

    if (!jobProfile) {
      showHrToast("Please mention the Job Profile / Position Title first.");
      profileInput?.focus();
      return;
    }

    if (!jdText || jdText.length < 15) {
      showHrToast("Please upload a Job Description file or paste the JD text.");
      jdInput?.focus();
      return;
    }

    const batchItems = [...queuedCvs];
    if (pastedResume.length > 20) {
      const meta = extractContactMetadata(pastedResume, "Pasted Resume");
      batchItems.push({
        id: "paste_" + Date.now(),
        fileName: "Pasted Text",
        text: pastedResume,
        candidateName: meta.name,
        email: meta.email,
        phone: meta.phone
      });
    }

    if (batchItems.length === 0) {
      showHrToast("Please upload one or more Candidate CVs (or paste resume text).");
      return;
    }

    const targetTerms = extractTargetKeywords(jdText, jobProfile);
    const newlyScreened = [];

    batchItems.forEach((item, idx) => {
      const result = evaluateSingleResume(
        item.text,
        { name: item.candidateName, email: item.email, phone: item.phone },
        targetTerms,
        jdText,
        jobProfile,
        item.fileName,
        idx
      );
      newlyScreened.push(result);

      const existingIdx = hrCandidates.findIndex(
        c => c.fileName === result.fileName && c.role.toLowerCase() === result.role.toLowerCase()
      );
      if (existingIdx >= 0) {
        hrCandidates[existingIdx] = result;
      } else {
        hrCandidates.push(result);
      }
    });

    hrCandidates.sort((a, b) => b.score - a.score);
    newlyScreened.sort((a, b) => b.score - a.score);

    queuedCvs = [];
    renderCvQueue();
    updateRunButtonState();
    if (pasteInput) pasteInput.value = "";
    const fileInput = document.getElementById("hrResumeFileInput");
    if (fileInput) fileInput.value = "";

    // Render ALL screened CV result cards (not just the top 1!)
    renderBatchResults(newlyScreened, jobProfile);
    renderHrLeaderboard();
    updateHrStats();

    document.getElementById("hrResultArea")?.scrollIntoView({ behavior: "smooth", block: "start" });
    showHrToast(`Screened ALL ${newlyScreened.length} CV${newlyScreened.length > 1 ? "s" : ""} against "${jobProfile}".`);
  }

  function buildSingleResultCardHtml(data, rankNumber) {
    const radius = 56;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (data.score / 100) * circumference;
    const gradId = `hrGrad_${data.id}`;

    return `
      <div class="hr-result-card" id="card_${data.id}">
        <div class="hr-result-top">
          <div class="hr-gauge-wrap" style="width:132px; height:132px;">
            <svg width="132" height="132" viewBox="0 0 132 132">
              <defs>
                <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#2caab0"/>
                  <stop offset="50%" stop-color="#7bc62d"/>
                  <stop offset="100%" stop-color="#e63973"/>
                </linearGradient>
              </defs>
              <circle cx="66" cy="66" r="${radius}" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="10"/>
              <circle cx="66" cy="66" r="${radius}" fill="none" stroke="url(#${gradId})" stroke-width="10"
                stroke-linecap="round"
                stroke-dasharray="${circumference}"
                stroke-dashoffset="${offset}"
                transform="rotate(-90 66 66)"/>
            </svg>
            <div class="hr-gauge-text">
              <span class="hr-gauge-num" style="font-size:1.6rem;">${data.score}%</span>
              <span class="hr-gauge-lbl">MATCH</span>
            </div>
          </div>

          <div class="hr-cand-meta" style="flex:1; min-width:220px;">
            <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
              ${rankNumber ? `<span class="hr-rank-badge">RANK #${rankNumber}</span>` : ""}
              <span class="hr-rec-badge ${data.recClass}">${escapeHtml(data.recommendation)}</span>
            </div>
            <h4>${escapeHtml(data.name)}</h4>
            <p class="hr-cand-sub">Job Profile: <strong style="color:#ffffff;">${escapeHtml(data.role)}</strong> &nbsp;•&nbsp; File: ${escapeHtml(data.fileName)}</p>
            <div class="hr-contact-pills">
              <span>✉ ${escapeHtml(data.email)}</span>
              <span>📞 ${escapeHtml(data.phone)}</span>
            </div>
          </div>
        </div>

        <div class="hr-matrix-box">
          <div class="hr-matrix-header">
            <span>JD SKILL &amp; KEYWORD MATCH BREAKDOWN</span>
            <span>${data.matchedSkills.length} Matched • ${data.missingSkills.length} Gaps</span>
          </div>
          <div class="hr-chips-wrap">
            ${data.matchedSkills.map(s => `<span class="hr-chip-match">✓ ${escapeHtml(s)}</span>`).join("")}
            ${data.missingSkills.map(s => `<span class="hr-chip-miss">✕ ${escapeHtml(s)}</span>`).join("")}
          </div>
        </div>
      </div>
    `;
  }

  function renderBatchResults(candidatesList, jobProfile) {
    const area = document.getElementById("hrResultArea");
    if (!area || !candidatesList || !candidatesList.length) return;

    area.innerHTML = `
      <div class="hr-batch-results-header">
        <div>
          <span style="font-size:0.78rem; font-weight:800; color:var(--teal); letter-spacing:0.12em; text-transform:uppercase;">BATCH SCREENING REPORT</span>
          <h4 style="font-family:var(--font-heading); font-size:1.35rem; color:#ffffff; margin-top:4px;">
            Evaluated All ${candidatesList.length} Uploaded CV${candidatesList.length > 1 ? "s" : ""} for "${escapeHtml(jobProfile)}"
          </h4>
        </div>
        <span style="font-size:0.85rem; color:var(--text-secondary);">Sorted by Highest Match Score</span>
      </div>
      <div class="hr-batch-cards-stack">
        ${candidatesList.map((cand, idx) => buildSingleResultCardHtml(cand, idx + 1)).join("")}
      </div>
    `;
  }

  function renderSingleFocusedResult(cand, rankNumber) {
    const area = document.getElementById("hrResultArea");
    if (!area || !cand) return;
    area.innerHTML = buildSingleResultCardHtml(cand, rankNumber);
  }

  function renderHrLeaderboard() {
    const tbody = document.getElementById("hrLeaderboardTbody");
    if (!tbody) return;
    const searchEl = document.getElementById("hrSearchFilter");
    const q = searchEl ? searchEl.value.toLowerCase().trim() : "";

    const filtered = hrCandidates.filter(c =>
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q) ||
      (c.role || "").toLowerCase().includes(q) ||
      (c.fileName || "").toLowerCase().includes(q) ||
      c.recommendation.toLowerCase().includes(q)
    );

    if (!filtered.length) {
      tbody.innerHTML = `
        <tr>
          <td colspan="7" style="text-align:center; padding:32px 16px; color:var(--text-dim);">
            ${hrCandidates.length === 0
              ? "No CVs screened yet. Enter a Job Profile, upload a JD, attach one or more CVs, and click <strong>Run AI Batch Screening</strong>."
              : "No candidates match your filter query."}
          </td>
        </tr>`;
      return;
    }

    tbody.innerHTML = filtered.map((c, index) => {
      const cls = c.score >= 85 ? "hr-rec-strong" : (c.score >= 65 ? "hr-rec-moderate" : "hr-rec-low");
      return `
        <tr class="hr-cand-row" data-cand-id="${c.id}" data-rank="${index + 1}">
          <td><span class="hr-rank-badge">#${index + 1}</span></td>
          <td>
            <div class="hr-cand-cell">
              <div class="hr-avatar">${escapeHtml(c.name.charAt(0).toUpperCase())}</div>
              <div>
                <div style="font-weight:700; color:#fff;">${escapeHtml(c.name)}</div>
                <div style="font-size:0.78rem; color:var(--text-dim);">${escapeHtml(c.fileName)}</div>
              </div>
            </div>
          </td>
          <td style="color:var(--text-primary); font-size:0.86rem; font-weight:600;">${escapeHtml(c.role)}</td>
          <td><span class="hr-rec-badge ${cls}">${c.score}%</span></td>
          <td><span style="font-size:0.84rem; font-weight:600; color:#fff;">${escapeHtml(c.recommendation)}</span></td>
          <td style="font-size:0.8rem; color:var(--text-secondary);">${escapeHtml((c.matchedSkills || []).slice(0, 4).join(", "))}${(c.matchedSkills || []).length > 4 ? "..." : ""}</td>
          <td>
            <button type="button" class="hr-tpl-btn hr-inspect-btn" data-cand-id="${c.id}" style="padding:5px 10px; font-size:0.74rem;">Inspect</button>
          </td>
        </tr>
      `;
    }).join("");

    tbody.querySelectorAll(".hr-cand-row").forEach(row => {
      row.addEventListener("click", () => {
        const id = row.getAttribute("data-cand-id");
        const rank = row.getAttribute("data-rank");
        const existingCard = document.getElementById(`card_${id}`);
        if (existingCard) {
          existingCard.scrollIntoView({ behavior: "smooth", block: "center" });
          return;
        }
        const cand = hrCandidates.find(c => c.id === id);
        if (cand) {
          renderSingleFocusedResult(cand, rank);
          document.getElementById("hrResultArea")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      });
    });
  }

  function exportHrCsv() {
    if (!hrCandidates.length) {
      showHrToast("No screened candidates to export yet.");
      return;
    }
    let csv = "Rank,Candidate Name,Email,Phone,Job Profile,Match Score,Recommendation,Matched Skills,Missing Skills,Source File\n";
    hrCandidates.forEach((c, idx) => {
      const esc = (v) => `"${String(v || "").replace(/"/g, '""')}"`;
      csv += [
        idx + 1,
        esc(c.name),
        esc(c.email),
        esc(c.phone),
        esc(c.role),
        esc(c.score + "%"),
        esc(c.recommendation),
        esc((c.matchedSkills || []).join("; ")),
        esc((c.missingSkills || []).join("; ")),
        esc(c.fileName)
      ].join(",") + "\n";
    });
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `procxel_hr_shortlist_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showHrToast(`Exported ${hrCandidates.length} ranked candidate(s) to CSV.`);
  }

  // ============================================================
  // INITIALIZE PORTAL EVENTS
  // ============================================================
  document.addEventListener("DOMContentLoaded", () => {
    const authModal = document.getElementById("hrAuthModal");
    const openAuthBtn = document.getElementById("openHrAuthBtn");
    const closeAuthBtn = document.getElementById("closeHrAuthBtn");
    const authForm = document.getElementById("hrAuthForm");
    const authError = document.getElementById("hrAuthError");
    const logoutBtn = document.getElementById("hrLogoutBtn");
    const togglePassBtn = document.getElementById("toggleHrPassBtn");
    const passInput = document.getElementById("hrPasscodeInput");

    if (!authModal) return;

    openAuthBtn?.addEventListener("click", () => {
      if (authError) authError.style.display = "none";
      authModal.classList.add("active");
      document.body.style.overflow = "hidden";
      document.getElementById("hrStaffEmailInput")?.focus();
    });

    function closeAuth() {
      authModal.classList.remove("active");
      document.body.style.overflow = "auto";
    }

    closeAuthBtn?.addEventListener("click", closeAuth);
    authModal.addEventListener("click", (e) => {
      if (e.target === authModal) closeAuth();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && authModal.classList.contains("active")) closeAuth();
    });

    togglePassBtn?.addEventListener("click", () => {
      if (!passInput) return;
      const isPass = passInput.type === "password";
      passInput.type = isPass ? "text" : "password";
      togglePassBtn.textContent = isPass ? "Hide" : "Show";
    });

    authForm?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const emailInput = document.getElementById("hrStaffEmailInput");
      const submitBtn = authForm.querySelector('button[type="submit"]');
      const email = (emailInput?.value || "").trim().toLowerCase();
      const password = (passInput?.value || "").trim();

      if (authError) authError.style.display = "none";

      const validDomain = ALLOWED_DOMAINS.some(d => email.endsWith(d));
      if (!validDomain) {
        if (authError) {
          authError.textContent = "Access Denied: Only authorized @procxel.com or @prowessbridgetech.com HR / Director accounts are permitted.";
          authError.style.display = "block";
        }
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Verifying with ProCXel HRMS...";
      }

      // 1. Primary: Verify Username + Password directly against live ProCXel HRMS API
      let hrmsVerified = false;
      let hrmsError = "";
      let displayIdentity = email;

      for (const baseUrl of HRMS_API_ENDPOINTS) {
        try {
          const resp = await fetch(`${baseUrl}/api/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
          });
          const data = await resp.json().catch(() => ({}));
          if (resp.ok && data.success && data.user) {
            const role = data.user.role;
            if (role !== "super_admin" && role !== "hr_admin") {
              hrmsError = "Access Restricted: Only ProCXel / ProwessBridge Internal HR and Directors may access this portal.";
              break;
            }
            hrmsVerified = true;
            displayIdentity = `${data.user.fullName || email} (${role === "super_admin" ? "Director" : "HR Admin"})`;
            break;
          } else if (resp.status === 401 || resp.status === 403) {
            hrmsError = data.error || "Invalid username or password.";
            break;
          }
        } catch {
          // Try next endpoint or fallback
        }
      }

      // 2. Fallback: Allow backup HR passkey if HRMS API was unreachable or using passkey
      if (!hrmsVerified) {
        const hashed = await hashPasscode(password);
        const isPasskeyMatch = hashed ? (hashed === AUTHORIZED_PASSCODE_HASH) : (password === "ProCXel@HR2026");
        if (isPasskeyMatch) {
          hrmsVerified = true;
        }
      }

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Unlock ProCXel-Screener ↗";
      }

      if (!hrmsVerified) {
        if (authError) {
          authError.textContent = hrmsError || "Invalid HR / Director Username or Password. Please verify your ProCXel HRMS credentials.";
          authError.style.display = "block";
        }
        return;
      }

      setActiveSession(displayIdentity);
      authForm.reset();
      closeAuth();
      updatePortalVisibility();
      showHrToast(`Welcome, ${displayIdentity} — ProCXel-Screener Unlocked`);
    });

    logoutBtn?.addEventListener("click", () => {
      clearActiveSession();
      updatePortalVisibility();
      showHrToast("HR Session locked securely.");
    });

    // JD Upload Dropzone
    const jdDropzone = document.getElementById("hrJdDropzone");
    const jdFileInput = document.getElementById("hrJdFileInput");
    const jdRemoveBtn = document.getElementById("hrJdRemoveBtn");
    const clearJdBtn = document.getElementById("hrClearJdBtn");

    if (jdDropzone && jdFileInput) {
      jdFileInput.addEventListener("change", async (e) => {
        if (e.target.files && e.target.files.length) {
          const picked = e.target.files[0];
          await handleHrJdFile(picked);
          e.target.value = "";
        }
      });
      jdDropzone.addEventListener("dragover", (e) => {
        e.preventDefault();
        jdDropzone.classList.add("dragover");
      });
      jdDropzone.addEventListener("dragleave", () => jdDropzone.classList.remove("dragover"));
      jdDropzone.addEventListener("drop", async (e) => {
        e.preventDefault();
        jdDropzone.classList.remove("dragover");
        if (e.dataTransfer.files && e.dataTransfer.files.length) {
          await handleHrJdFile(e.dataTransfer.files[0]);
        }
      });
    }

    function clearJdFields() {
      if (jdFileInput) jdFileInput.value = "";
      document.getElementById("hrJdChip")?.classList.remove("active");
      const jdInput = document.getElementById("hrJdInput");
      if (jdInput) jdInput.value = "";
      const profInput = document.getElementById("hrJobProfileInput");
      if (profInput) profInput.value = "";
    }

    jdRemoveBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      if (jdFileInput) jdFileInput.value = "";
      document.getElementById("hrJdChip")?.classList.remove("active");
    });

    clearJdBtn?.addEventListener("click", () => {
      clearJdFields();
      showHrToast("Cleared Job Profile and JD.");
    });

    // Multi-CV Dropzone
    const cvDropzone = document.getElementById("hrResumeDropzone");
    const cvFileInput = document.getElementById("hrResumeFileInput");
    if (cvDropzone && cvFileInput) {
      cvFileInput.addEventListener("change", async (e) => {
        if (e.target.files && e.target.files.length) {
          const pickedFiles = Array.from(e.target.files);
          e.target.value = "";
          await addCvsToQueue(pickedFiles);
        }
      });
      cvDropzone.addEventListener("dragover", (e) => {
        e.preventDefault();
        cvDropzone.classList.add("dragover");
      });
      cvDropzone.addEventListener("dragleave", () => cvDropzone.classList.remove("dragover"));
      cvDropzone.addEventListener("drop", async (e) => {
        e.preventDefault();
        cvDropzone.classList.remove("dragover");
        if (e.dataTransfer.files && e.dataTransfer.files.length) {
          await addCvsToQueue(Array.from(e.dataTransfer.files));
        }
      });
    }

    document.getElementById("hrClearQueueBtn")?.addEventListener("click", () => {
      queuedCvs = [];
      if (cvFileInput) cvFileInput.value = "";
      renderCvQueue();
      updateRunButtonState();
      showHrToast("Cleared queued CVs.");
    });

    document.getElementById("hrClearPipelineBtn")?.addEventListener("click", () => {
      hrCandidates = [];
      const area = document.getElementById("hrResultArea");
      if (area) area.innerHTML = "";
      renderHrLeaderboard();
      updateHrStats();
      showHrToast("Candidate shortlist reset.");
    });

    document.getElementById("hrRunScreenBtn")?.addEventListener("click", runBatchScreening);
    document.getElementById("hrExportCsvBtn")?.addEventListener("click", exportHrCsv);
    document.getElementById("hrSearchFilter")?.addEventListener("input", renderHrLeaderboard);

    updatePortalVisibility();
  });
})();
