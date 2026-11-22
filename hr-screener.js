/**
 * ProCXel-Screener Enterprise ATS — Internal HR Portal Engine
 * Restricted to Authorized ProwessBridge Tech & ProCXel HR Personnel
 */

(function () {
  // SHA-256 hash of HR Passcode (Default: ProCXel@HR2026)
  const AUTHORIZED_PASSCODE_HASH = "e9e59ac4e3ba265d85db6a99c31843931c1fe2bd7d4d0814144fa465adeb3d06";
  const ALLOWED_DOMAINS = ["@procxel.com", "@prowessbridgetech.com"];
  const SESSION_KEY = "procxel_hr_auth_session_v1";

  const SKILLS_MASTER = [
    // SAP & BRIM Core
    "SAP S/4HANA", "SAP BRIM", "SAP Convergent Mediation", "Convergent Charging", "SAP CC",
    "Convergent Invoicing", "SAP CI", "FI-CA", "SOM", "SAP ABAP", "ABAP OO", "CDS Views",
    "AMDP", "RAP", "OData", "Fiori", "UI5", "SAP BTP", "SAP BODS", "EMIGALL",
    "IDocs", "RFC", "GENIL", "BOL", "One Order", "SAP FICO", "SAP MM", "SAP SD", "SAP EWM",
    "SAP HANA", "Migration Cockpit", "LSMW", "Integration Suite", "Datasphere",
    // Cloud, Full-Stack & Data
    "Python", "JavaScript", "TypeScript", "React", "Next.js", "Node.js", "FastAPI",
    "Django", "PostgreSQL", "MongoDB", "Docker", "Kubernetes", "AWS", "GCP", "Azure",
    "GraphQL", "REST API", "SOAP", "Middleware", "Kafka", "Linux", "Unix", "SQL",
    "ETL", "Data Mapping", "Data Transformation", "Reconciliation", "Performance Tuning",
    "Machine Learning", "PyTorch", "TensorFlow", "NLP", "Scikit-Learn", "Pandas", "NumPy",
    "Git", "CI/CD", "DevOps", "Terraform", "Playwright", "Selenium", "Agile",
    // Supply Chain
    "S&OP", "Procure-to-Pay", "P2P", "WMS", "Control Tower", "Supply Chain"
  ];

  const JD_TEMPLATES = {
    sap_cm: `Role: SAP Convergent Mediation Developer (C2H)
Experience: 9+ Years overall | 5+ Years SAP Convergent Mediation

Key Requirements:
- Strong expertise in SAP Convergent Mediation, SAP BRIM, Event Processing, and Mediation Pipelines.
- Hands-on integration with SAP CC, SAP CI, FI-CA, and SAP S/4HANA.
- Proficiency in REST API, Middleware, SQL, Linux, Unix, and Performance Tuning.
- Preferred: Integration Suite, SAP BTP, Kafka, DevOps, CI/CD.`,

    sap_abap: `Role: SAP ABAP Developer - S/4HANA / BRIM / FI-CA / Fiori (C2H)
Experience: 10+ Years SAP ABAP | 6+ Years BRIM / FI-CA

Key Requirements:
- Deep expertise in SAP ABAP, SAP S/4HANA, SAP BRIM, FI-CA, ABAP OO, CDS Views, AMDP, RAP, and OData.
- Experience building Fiori, UI5 applications, REST API, SOAP, IDocs, and RFC integrations.
- Experience with Migration Cockpit, LSMW, EMIGALL, SAP BODS, GENIL, BOL, and One Order.
- Preferred: SAP BTP, Agile, DevOps.`,

    sap_bods: `Role: SAP BRIM Data Analyst / Developer - BODS + EMIGALL (C2H)
Experience: 9+ Years overall | 5+ Years BODS | 3+ Years EMIGALL

Key Requirements:
- Strong expertise in SAP BODS, EMIGALL, SAP BRIM, and FI-CA data migration across SOM, SAP CC, and SAP CI.
- Hands-on ETL, Data Mapping, Data Transformation, SQL, and Reconciliation.
- Integration with SAP S/4HANA, Migration Cockpit, SAP HANA, and Datasphere.`,

    sap_brim: `Role: SAP BRIM Developer - SOM / CC / CI / FI-CA (C2H)
Experience: 9+ Years overall | 5+ Years SAP BRIM

Key Requirements:
- End-to-end SAP BRIM development across SOM, Convergent Charging, Convergent Invoicing, and FI-CA.
- Strong SAP ABAP, SAP HANA, SAP S/4HANA, REST API, OData, and Middleware skills.
- Preferred: SAP BTP, Integration Suite, Fiori, Datasphere, DevOps, CI/CD.`,

    fullstack: `Role: Senior Full-Stack Cloud Engineer
Experience: 5+ Years

Key Requirements:
- Deep expertise in React, Next.js, TypeScript, Node.js, and Python (FastAPI/Django).
- Database engineering with PostgreSQL, MongoDB, and SQL.
- Cloud & DevOps experience with Docker, Kubernetes, AWS, Terraform, Git, and CI/CD.`,

    ai_ml: `Role: AI / Machine Learning Specialist
Experience: 4+ Years

Key Requirements:
- Advanced proficiency in Python, PyTorch, TensorFlow, Scikit-Learn, and NLP.
- Data pipelines using Pandas, NumPy, and SQL.
- Model deployment with FastAPI, Docker, AWS, GCP, and CI/CD.`
  };

  let hrCandidates = [
    {
      id: 1001,
      name: "Priya Sharma",
      email: "priya.sharma@sap-architects.in",
      phone: "+91 98480 12345",
      role: "SAP ABAP & BRIM Lead",
      score: 95,
      recommendation: "Strong Fit",
      matchedSkills: ["SAP ABAP", "SAP S/4HANA", "SAP BRIM", "FI-CA", "CDS Views", "RAP", "OData", "Fiori"],
      missingSkills: ["GENIL"]
    },
    {
      id: 1002,
      name: "Karthik Reddy",
      email: "karthik.r@cloudbridge.io",
      phone: "+91 99890 54321",
      role: "SAP Convergent Mediation Dev",
      score: 88,
      recommendation: "Strong Fit",
      matchedSkills: ["SAP Convergent Mediation", "SAP BRIM", "SAP CC", "SAP CI", "FI-CA", "SQL", "Linux"],
      missingSkills: ["Kafka"]
    },
    {
      id: 1003,
      name: "Sneha Iyer",
      email: "sneha.iyer@datatech.co",
      phone: "+91 97011 88776",
      role: "SAP BODS / EMIGALL Analyst",
      score: 76,
      recommendation: "Shortlisted",
      matchedSkills: ["SAP BODS", "EMIGALL", "ETL", "SQL", "Data Mapping", "SAP S/4HANA"],
      missingSkills: ["SAP CC", "Datasphere"]
    }
  ];

  let activeResumeText = "";
  let activeCandidateName = "";
  let activeCandidateEmail = "";
  let activeCandidatePhone = "";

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

  function showHrToast(message) {
    const container = document.getElementById("hrToastContainer");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = "hr-toast";
    toast.innerHTML = `<span style="color:var(--teal); font-weight:800;">⚡</span> <span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(12px)";
      setTimeout(() => toast.remove(), 300);
    }, 3400);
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

  function loadHrJdTemplate(key) {
    const jdInput = document.getElementById("hrJdInput");
    if (jdInput && JD_TEMPLATES[key]) {
      jdInput.value = JD_TEMPLATES[key];
      document.querySelectorAll(".hr-tpl-btn").forEach(b => b.classList.remove("active"));
      const active = document.querySelector(`.hr-tpl-btn[data-tpl="${key}"]`);
      if (active) active.classList.add("active");
    }
  }

  function extractRawTextFromPdf(binary) {
    let text = "";
    const matches = binary.match(/\((.*?)\)/g);
    if (matches) {
      text = matches.map(m => m.slice(1, -1)).join(" ");
    }
    return text.length > 40 ? text : binary;
  }

  function extractContactMetadata(text, fallbackName) {
    const emailMatch = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
    const phoneMatch = text.match(/(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3,5}[-.\s]?\d{4,5}/);

    activeCandidateEmail = emailMatch ? emailMatch[0] : `${fallbackName.toLowerCase().replace(/\s+/g, ".")}@candidate.in`;
    activeCandidatePhone = phoneMatch ? phoneMatch[0] : "+91 98000 00000";

    const lines = text.split(/\r?\n/).map(l => l.trim()).filter(l => l.length > 2);
    if (lines.length > 0 && lines[0].length < 36 && !lines[0].toLowerCase().includes("resume") && !lines[0].toLowerCase().includes("curriculum")) {
      const cleaned = lines[0].replace(/[^a-zA-Z\s]/g, "").trim();
      activeCandidateName = cleaned.length > 2 ? cleaned : fallbackName;
    } else {
      activeCandidateName = fallbackName;
    }
  }

  function handleHrResumeFile(file) {
    if (!file) return;
    const titleEl = document.getElementById("hrDropTitle");
    const subEl = document.getElementById("hrDropSub");
    if (titleEl) titleEl.textContent = `📄 ${file.name}`;
    if (subEl) subEl.textContent = `${(file.size / 1024).toFixed(1)} KB • Ready for AI Screening`;

    let cleanName = file.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ");
    cleanName = cleanName.replace(/\b\w/g, l => l.toUpperCase());
    activeCandidateName = cleanName;

    const reader = new FileReader();
    if (file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")) {
      reader.onload = (e) => {
        activeResumeText = extractRawTextFromPdf(e.target.result);
        extractContactMetadata(activeResumeText, cleanName);
        showHrToast(`Loaded resume: ${file.name}`);
      };
      reader.readAsBinaryString(file);
    } else {
      reader.onload = (e) => {
        activeResumeText = e.target.result;
        extractContactMetadata(activeResumeText, cleanName);
        showHrToast(`Loaded resume: ${file.name}`);
      };
      reader.readAsText(file);
    }
  }

  function runHrScreening() {
    const jdInput = document.getElementById("hrJdInput");
    const pasteInput = document.getElementById("hrResumePaste");
    const jdText = jdInput ? jdInput.value.trim() : "";

    if (!jdText) {
      showHrToast("Please enter or select a Job Description first.");
      return;
    }

    if (pasteInput && pasteInput.value.trim().length > 20) {
      activeResumeText = pasteInput.value.trim();
      extractContactMetadata(activeResumeText, "Candidate Profile");
    }

    if (!activeResumeText) {
      showHrToast("Please upload a resume file or paste resume text to screen.");
      return;
    }

    const escapeReg = (s) => s.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&");

    const jdSkills = SKILLS_MASTER.filter(skill =>
      new RegExp(`\\b${escapeReg(skill)}\\b`, "i").test(jdText)
    );
    const resumeSkills = SKILLS_MASTER.filter(skill =>
      new RegExp(`\\b${escapeReg(skill)}\\b`, "i").test(activeResumeText)
    );

    const matchedSkills = jdSkills.filter(s => resumeSkills.includes(s));
    const missingSkills = jdSkills.filter(s => !resumeSkills.includes(s));

    const skillRatio = jdSkills.length > 0 ? (matchedSkills.length / jdSkills.length) * 100 : 75;
    const score = Math.min(98, Math.max(35, Math.round(skillRatio * 0.85 + (matchedSkills.length >= 3 ? 14 : 6))));

    let recommendation = "Shortlisted";
    let recClass = "hr-rec-moderate";
    if (score >= 85) {
      recommendation = "Strong Fit";
      recClass = "hr-rec-strong";
    } else if (score < 65) {
      recommendation = "Needs Review";
      recClass = "hr-rec-low";
    }

    const roleLine = jdText.split(/\r?\n/)[0].replace(/^Role:\s*/i, "").slice(0, 42);

    renderHrResult({
      score,
      recommendation,
      recClass,
      name: activeCandidateName || "Evaluated Candidate",
      email: activeCandidateEmail || "not-extracted@candidate.in",
      phone: activeCandidatePhone || "Not extracted",
      role: roleLine || "Enterprise Role",
      matchedSkills: matchedSkills.length ? matchedSkills : resumeSkills.slice(0, 6),
      missingSkills
    });

    const existingIdx = hrCandidates.findIndex(c => c.email === activeCandidateEmail);
    const record = {
      id: Date.now(),
      name: activeCandidateName || "Evaluated Candidate",
      email: activeCandidateEmail || "not-extracted@candidate.in",
      phone: activeCandidatePhone || "Not extracted",
      role: roleLine || "Enterprise Role",
      score,
      recommendation,
      matchedSkills,
      missingSkills
    };

    if (existingIdx >= 0) {
      hrCandidates[existingIdx] = record;
    } else {
      hrCandidates.unshift(record);
    }

    renderHrLeaderboard();
    updateHrStats();
    showHrToast(`Screening complete: ${score}% (${recommendation})`);
  }

  function renderHrResult(data) {
    const area = document.getElementById("hrResultArea");
    if (!area) return;

    const radius = 64;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (data.score / 100) * circumference;

    area.innerHTML = `
      <div class="hr-result-card">
        <div class="hr-result-top">
          <div class="hr-gauge-wrap">
            <svg width="150" height="150" viewBox="0 0 150 150">
              <defs>
                <linearGradient id="hrGaugeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#2caab0"/>
                  <stop offset="50%" stop-color="#7bc62d"/>
                  <stop offset="100%" stop-color="#e63973"/>
                </linearGradient>
              </defs>
              <circle cx="75" cy="75" r="${radius}" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="10"/>
              <circle cx="75" cy="75" r="${radius}" fill="none" stroke="url(#hrGaugeGrad)" stroke-width="10"
                stroke-linecap="round"
                stroke-dasharray="${circumference}"
                stroke-dashoffset="${offset}"
                transform="rotate(-90 75 75)"
                style="transition: stroke-dashoffset 0.7s ease;"/>
            </svg>
            <div class="hr-gauge-text">
              <span class="hr-gauge-num">${data.score}%</span>
              <span class="hr-gauge-lbl">MATCH</span>
            </div>
          </div>

          <div class="hr-cand-meta">
            <span class="hr-rec-badge ${data.recClass}">${data.recommendation}</span>
            <h4>${data.name}</h4>
            <p class="hr-cand-sub">${data.role}</p>
            <div class="hr-contact-pills">
              <span>✉ ${data.email}</span>
              <span>📞 ${data.phone}</span>
            </div>
          </div>
        </div>

        <div class="hr-matrix-box">
          <div class="hr-matrix-header">
            <span>SKILL EVALUATION MATRIX</span>
            <span>${data.matchedSkills.length} Matched • ${data.missingSkills.length} Gaps</span>
          </div>
          <div class="hr-chips-wrap">
            ${data.matchedSkills.map(s => `<span class="hr-chip-match">✓ ${s}</span>`).join("")}
            ${data.missingSkills.map(s => `<span class="hr-chip-miss">✕ ${s}</span>`).join("")}
          </div>
        </div>
      </div>
    `;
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
      c.recommendation.toLowerCase().includes(q)
    );

    if (!filtered.length) {
      tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; padding:24px; color:var(--text-dim);">No matching candidates found.</td></tr>`;
      return;
    }

    tbody.innerHTML = filtered.map(c => {
      const cls = c.score >= 85 ? "hr-rec-strong" : (c.score >= 65 ? "hr-rec-moderate" : "hr-rec-low");
      return `
        <tr>
          <td>
            <div class="hr-cand-cell">
              <div class="hr-avatar">${c.name.charAt(0).toUpperCase()}</div>
              <div>
                <div style="font-weight:700; color:#fff;">${c.name}</div>
                <div style="font-size:0.8rem; color:var(--text-dim);">${c.email}</div>
              </div>
            </div>
          </td>
          <td style="color:var(--text-secondary); font-size:0.88rem;">${c.role || "General"}</td>
          <td><span class="hr-rec-badge ${cls}">${c.score}%</span></td>
          <td><span style="font-size:0.86rem; font-weight:600; color:#fff;">${c.recommendation}</span></td>
          <td style="font-size:0.82rem; color:var(--text-secondary);">${(c.matchedSkills || []).slice(0, 4).join(", ")}${(c.matchedSkills || []).length > 4 ? "..." : ""}</td>
        </tr>
      `;
    }).join("");
  }

  function exportHrCsv() {
    let csv = "ID,Name,Email,Phone,Target Role,Match Score,Recommendation,Matched Skills,Missing Skills\n";
    hrCandidates.forEach(c => {
      csv += `"${c.id}","${c.name}","${c.email}","${c.phone}","${c.role || ""}","${c.score}%","${c.recommendation}","${(c.matchedSkills || []).join("; ")}","${(c.missingSkills || []).join("; ")}"\n`;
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
    showHrToast("Exported HR candidate pipeline to CSV.");
  }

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
      const email = (emailInput?.value || "").trim().toLowerCase();
      const passcode = (passInput?.value || "").trim();

      const validDomain = ALLOWED_DOMAINS.some(d => email.endsWith(d));
      if (!validDomain) {
        if (authError) {
          authError.textContent = "Access Denied: Only authorized @procxel.com or @prowessbridgetech.com HR emails are permitted.";
          authError.style.display = "block";
        }
        return;
      }

      const hashed = await hashPasscode(passcode);
      const isMatch = hashed ? (hashed === AUTHORIZED_PASSCODE_HASH) : (passcode === "ProCXel@HR2026");

      if (!isMatch) {
        if (authError) {
          authError.textContent = "Invalid HR Passcode. Please verify your internal HR credentials.";
          authError.style.display = "block";
        }
        return;
      }

      setActiveSession(email);
      authForm.reset();
      closeAuth();
      updatePortalVisibility();
      loadHrJdTemplate("sap_cm");
      showHrToast(`Welcome, ${email} — ProCXel-Screener Unlocked`);
    });

    logoutBtn?.addEventListener("click", () => {
      clearActiveSession();
      updatePortalVisibility();
      showHrToast("HR Session locked securely.");
    });

    document.querySelectorAll(".hr-tpl-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        loadHrJdTemplate(btn.getAttribute("data-tpl"));
      });
    });

    const dropzone = document.getElementById("hrResumeDropzone");
    const fileInput = document.getElementById("hrResumeFileInput");
    if (dropzone && fileInput) {
      dropzone.addEventListener("click", () => fileInput.click());
      fileInput.addEventListener("change", (e) => {
        if (e.target.files.length) handleHrResumeFile(e.target.files[0]);
      });
      dropzone.addEventListener("dragover", (e) => {
        e.preventDefault();
        dropzone.classList.add("dragover");
      });
      dropzone.addEventListener("dragleave", () => dropzone.classList.remove("dragover"));
      dropzone.addEventListener("drop", (e) => {
        e.preventDefault();
        dropzone.classList.remove("dragover");
        if (e.dataTransfer.files.length) handleHrResumeFile(e.dataTransfer.files[0]);
      });
    }

    document.getElementById("hrRunScreenBtn")?.addEventListener("click", runHrScreening);
    document.getElementById("hrExportCsvBtn")?.addEventListener("click", exportHrCsv);
    document.getElementById("hrSearchFilter")?.addEventListener("input", renderHrLeaderboard);

    updatePortalVisibility();
    if (getActiveSession()) {
      loadHrJdTemplate("sap_cm");
    }
  });
})();
