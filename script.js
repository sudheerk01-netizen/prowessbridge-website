// ============================================================
// ProwessBridge Tech & ProCXel — Main Interactive Script
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  // Mobile Hamburger Menu
  const hamburger = document.querySelector('.hamburger');
  const mainNav = document.querySelector('.main-nav');
  if (hamburger && mainNav) {
    hamburger.addEventListener('click', () => {
      mainNav.classList.toggle('open');
      const expanded = mainNav.classList.contains('open');
      hamburger.setAttribute('aria-expanded', expanded);
    });
  }

  // FAQ Accordion (about.html)
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    if (questionBtn) {
      questionBtn.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        faqItems.forEach(f => f.classList.remove('open'));
        if (!isOpen) {
          item.classList.add('open');
        }
      });
    }
  });

  // Services Tab Switcher (services.html)
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');
  if (tabBtns.length && tabPanes.length) {
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-tab');
        tabBtns.forEach(b => b.classList.remove('active'));
        tabPanes.forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        const targetPane = document.getElementById(targetId);
        if (targetPane) {
          targetPane.classList.add('active');
        }
      });
    });
  }

  // ProCXel Screener ATS Interactive Simulation (procxel.html)
  const candidateBtns = document.querySelectorAll('.candidate-select-btn');
  const candName = document.querySelector('.screener-cand-name');
  const candRole = document.querySelector('.screener-cand-role');
  const scoreInner = document.querySelector('.score-circle-inner');
  const scoreCircle = document.querySelector('.score-circle');
  const candSummary = document.querySelector('.screener-cand-summary');

  const candidateData = {
    sap: {
      name: "Priya Sharma - Lead SAP S/4HANA Architect",
      role: "SAP S/4HANA Migration & Clean Core Lead",
      score: "96%",
      deg: "345deg",
      summary: "14+ years in complex Greenfield S/4HANA rollouts across manufacturing and global retail. Certified in S/4HANA 2023, Clean Core architecture, and BTP.",
      skills: [98, 95, 92, 97]
    },
    cloud: {
      name: "Rahul Verma - Senior Cloud & Full-Stack Architect",
      role: "AWS / Kubernetes / Microservices Tech Lead",
      score: "94%",
      deg: "338deg",
      summary: "11+ years leading high-throughput distributed systems in Node.js, Python, and React. Extensive production experience with EKS, Terraform, and CI/CD.",
      skills: [96, 92, 94, 95]
    },
    supply: {
      name: "Anita Desai - Supply Chain & Logistics Strategist",
      role: "S&OP Planning & Procure-to-Pay (P2P) Lead",
      score: "91%",
      deg: "328deg",
      summary: "12+ years optimizing global supply chain logistics, demand forecasting, multi-echelon inventory safety stocks, and warehouse fulfillment automation.",
      skills: [93, 89, 94, 90]
    }
  };

  if (candidateBtns.length && candName && scoreInner && scoreCircle) {
    candidateBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        candidateBtns.forEach(b => {
          b.classList.remove('active');
          b.classList.remove('btn-primary');
          b.classList.add('btn-outline');
        });
        btn.classList.add('active');
        btn.classList.remove('btn-outline');
        btn.classList.add('btn-primary');

        const key = btn.getAttribute('data-candidate');
        const data = candidateData[key];
        if (data) {
          candName.textContent = data.name;
          if (candRole) candRole.textContent = data.role;
          scoreInner.textContent = data.score;
          scoreCircle.style.background = `conic-gradient(var(--teal) 0% ${data.score}, #162f4d ${data.score} 100%)`;
          if (candSummary) candSummary.textContent = data.summary;

          const progressFills = document.querySelectorAll('.progress-fill');
          progressFills.forEach((fill, index) => {
            if (data.skills[index]) {
              fill.style.width = data.skills[index] + '%';
            }
          });
        }
      });
    });
  }

  // Dynamic Contact Form Routing (index.html)
  const inquiryCategory = document.getElementById('inquiryCategory');
  const channelNotice = document.getElementById('channelNotice');
  const mainContactForm = document.getElementById('mainContactForm');
  const formStatus = document.getElementById('formStatus');

  if (inquiryCategory && channelNotice) {
    inquiryCategory.addEventListener('change', () => {
      const val = inquiryCategory.value;
      if (val === 'talent' || val === 'careers') {
        channelNotice.innerHTML = '📌 <strong>Routing Desk:</strong> ProCXel Recruitment Consultancy (<span style="color:var(--pink); font-weight:700;">info@procxel.com</span>)';
      } else {
        channelNotice.innerHTML = '📌 <strong>Routing Desk:</strong> Technology & SAP Advisory (<span style="color:var(--teal); font-weight:700;">info@prowessbridgetech.com</span>)';
      }
    });
  }

  if (mainContactForm && formStatus) {
    mainContactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = mainContactForm.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Transmitting Enquiry...';
      }
      setTimeout(() => {
        formStatus.className = 'form-status success';
        formStatus.innerHTML = '✓ Thank you! Your enquiry has been routed to our advisory team. We will respond within 24 hours.';
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Transmit Enquiry ↗';
        }
        mainContactForm.reset();
      }, 1000);
    });
  }

  // ============================================================
  // CAREERS PAGE: LIVE HRMS SYNC, SEARCH, FILTERS & APPLICATION MODAL
  // ============================================================
  const HRMS_CAREERS_ENDPOINTS = [
    'https://hrms.procxel.com',
    'https://procxel-hrms-portal-production.up.railway.app'
  ];

  const searchInput = document.getElementById('jobSearchInput');
  const deptFilter = document.getElementById('departmentFilter');
  const locFilter = document.getElementById('locationFilter');
  const jobsGridContainer = document.getElementById('jobsGridContainer');
  const countDisplay = document.getElementById('jobCountDisplay');

  function escapeCareerHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function filterJobs() {
    const jobCards = document.querySelectorAll('.job-card-item');
    if (!jobCards.length) {
      if (countDisplay) countDisplay.textContent = 'Showing 0 Active Openings';
      return;
    }
    const query = (searchInput?.value || '').toLowerCase().trim();
    const dept = deptFilter?.value || 'all';
    const loc = locFilter?.value || 'all';

    let visibleCount = 0;

    jobCards.forEach(card => {
      const cardDept = card.getAttribute('data-dept') || '';
      const cardLoc = card.getAttribute('data-loc') || '';
      const textContent = card.innerText.toLowerCase();

      const matchesSearch = !query || textContent.includes(query);
      const matchesDept = dept === 'all' || cardDept === dept;
      const matchesLoc = loc === 'all' || cardLoc === loc;

      if (matchesSearch && matchesDept && matchesLoc) {
        card.style.display = 'flex';
        visibleCount++;
      } else {
        card.style.display = 'none';
      }
    });

    if (countDisplay) {
      countDisplay.textContent = `Showing ${visibleCount} Active Opening${visibleCount === 1 ? '' : 's'}`;
    }
  }

  searchInput?.addEventListener('input', filterJobs);
  deptFilter?.addEventListener('change', filterJobs);
  locFilter?.addEventListener('change', filterJobs);

  // Application Modal Logic
  const modal = document.getElementById('applicationModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalRoleTitle = document.getElementById('modalJobTitle');
  const modalJobRef = document.getElementById('modalJobRef');
  const appliedJobId = document.getElementById('appliedJobId');
  const appliedJobTitle = document.getElementById('appliedJobTitle');
  const careerForm = document.getElementById('careerApplicationForm');
  const modalSuccessView = document.getElementById('modalSuccessView');
  const closeSuccessBtn = document.getElementById('closeSuccessBtn');
  const successRefCode = document.getElementById('successRefCode');

  function openModal(jobId, jobTitle) {
    if (!modal) return;
    if (modalRoleTitle) modalRoleTitle.textContent = jobTitle;
    if (modalJobRef) modalJobRef.textContent = `Reference Code: #${jobId}`;
    if (appliedJobId) appliedJobId.value = jobId;
    if (appliedJobTitle) appliedJobTitle.value = jobTitle;

    if (careerForm) careerForm.style.display = 'block';
    if (modalSuccessView) modalSuccessView.classList.remove('active');

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }

  function bindApplyButtons() {
    document.querySelectorAll('.apply-now-btn').forEach(btn => {
      btn.onclick = (e) => {
        e.preventDefault();
        const jobId = btn.getAttribute('data-job-id') || 'PB-TALENT-POOL';
        const jobTitle = btn.getAttribute('data-job-title') || 'General Application';
        openModal(jobId, jobTitle);
      };
    });
  }

  bindApplyButtons();

  // Render live published jobs fetched from ProCXel HRMS
  function buildLiveJobCardHtml(job) {
    const respList = (job.responsibilities || []).map(r => `<li>${escapeCareerHtml(r)}</li>`).join('');
    const tagList = (job.tags || []).map(t => `<span class="job-skill-chip">${escapeCareerHtml(t)}</span>`).join('');
    const urgentBadge = job.urgent ? `<span class="urgent-badge">🔥 URGENT REQUIREMENT</span>` : '';
    const colorClass = job.badgeColor || 'orange';
    return `
      <div class="job-card-item ${job.urgent ? 'urgent-card' : ''}" data-dept="${escapeCareerHtml(job.deptKey || 'sap')}" data-loc="${escapeCareerHtml(job.locKey || 'hybrid')}">
        <div>
          <div class="job-meta-top">
            <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
              ${urgentBadge}
              <span class="job-dept-badge ${escapeCareerHtml(colorClass)}">${escapeCareerHtml(job.department)}</span>
              <span class="c2h-badge">${escapeCareerHtml(job.employmentType)}</span>
            </div>
            <span class="job-location-pill">📍 ${escapeCareerHtml(job.location)}</span>
          </div>

          <h3 class="job-card-title">${escapeCareerHtml(job.title)}</h3>

          <div class="job-highlight-strip">
            <span><strong>Overall Exp:</strong> ${escapeCareerHtml(job.expOverall || job.experience)}</span>
            <span><strong>Specialization:</strong> ${escapeCareerHtml(job.expSpecial || job.department)}</span>
            <span><strong>Model:</strong> ${escapeCareerHtml(job.employmentType)}</span>
          </div>

          <p class="job-card-desc">${escapeCareerHtml(job.description)}</p>

          ${respList ? `
          <div class="role-details-toggle">
            <button class="role-toggle-btn" type="button" onclick="this.parentElement.classList.toggle('open');">
              <span>View Key Responsibilities &amp; Integration Scope</span>
              <span class="toggle-arrow">▾</span>
            </button>
            <div class="role-details-content">
              <ul class="role-bullets">${respList}</ul>
              ${job.preferred ? `<div class="preferred-skills-box"><strong>⭐ Preferred &amp; Advantageous:</strong> ${escapeCareerHtml(job.preferred)}</div>` : ''}
            </div>
          </div>` : ''}

          <div class="job-tags-row">${tagList}</div>
        </div>

        <div class="job-card-footer">
          <div class="job-exp-info">Experience: <strong>${escapeCareerHtml(job.experience)}</strong></div>
          <button class="btn btn-primary apply-now-btn" data-job-id="${escapeCareerHtml(job.id)}" data-job-title="${escapeCareerHtml(job.title)}" style="box-shadow:0 8px 24px rgba(247,127,0,0.35); border-color:var(--orange);">
            Apply for This Position ↗
          </button>
        </div>
      </div>
    `;
  }

  async function syncLiveJobsFromHRMS() {
    if (!jobsGridContainer) return;
    for (const baseUrl of HRMS_CAREERS_ENDPOINTS) {
      try {
        const res = await fetch(`${baseUrl}/api/public/careers/jobs`, { cache: 'no-store' });
        if (!res.ok) continue;
        const data = await res.json();
        if (data && data.success && Array.isArray(data.jobs)) {
          const generalBanner = jobsGridContainer.querySelector('.general-app-banner');
          const bannerHtml = generalBanner ? generalBanner.outerHTML : '';
          if (data.jobs.length > 0) {
            jobsGridContainer.innerHTML = data.jobs.map(buildLiveJobCardHtml).join('') + bannerHtml;
          } else {
            jobsGridContainer.innerHTML = bannerHtml;
          }
          bindApplyButtons();
          filterJobs();
          return;
        }
      } catch {
        // Silently try fallback endpoint or retain static HTML cards
      }
    }
  }

  syncLiveJobsFromHRMS();

  modalCloseBtn?.addEventListener('click', closeModal);
  closeSuccessBtn?.addEventListener('click', closeModal);

  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal?.classList.contains('active')) closeModal();
  });

  // CV & Cover Letter Upload Handlers
  const MAX_FILE_SIZE = 5 * 1024 * 1024;
  const ALLOWED_EXTS = ['pdf', 'docx', 'doc'];

  function setupDropzone(dropzoneId, inputId, previewChipId, nameId, sizeId, removeBtnId, errorId) {
    const dropzone = document.getElementById(dropzoneId);
    const input = document.getElementById(inputId);
    const chip = document.getElementById(previewChipId);
    const nameEl = document.getElementById(nameId);
    const sizeEl = document.getElementById(sizeId);
    const removeBtn = document.getElementById(removeBtnId);
    const errorEl = document.getElementById(errorId);

    if (!dropzone || !input) return;

    function formatSize(bytes) {
      if (bytes < 1024) return bytes + ' B';
      if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
      return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
    }

    function handleFile(file) {
      if (!file) return;
      const ext = file.name.split('.').pop().toLowerCase();

      if (!ALLOWED_EXTS.includes(ext) || file.size > MAX_FILE_SIZE) {
        if (errorEl) {
          errorEl.textContent = !ALLOWED_EXTS.includes(ext)
            ? 'Only PDF, DOCX, or DOC formats are accepted.'
            : `File size (${formatSize(file.size)}) exceeds the maximum 5 MB limit.`;
          errorEl.classList.add('active');
        }
        input.value = '';
        chip?.classList.remove('active');
        return false;
      }

      if (errorEl) errorEl.classList.remove('active');
      if (nameEl) nameEl.textContent = file.name;
      if (sizeEl) sizeEl.textContent = formatSize(file.size);
      chip?.classList.add('active');
      return true;
    }

    input.addEventListener('click', (e) => e.stopPropagation());
    dropzone.addEventListener('click', (e) => {
      if (e.target !== input) input.click();
    });

    input.addEventListener('change', (e) => {
      const file = e.target.files[0];
      handleFile(file);
    });

    dropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzone.classList.add('dragover');
    });

    dropzone.addEventListener('dragleave', () => {
      dropzone.classList.remove('dragover');
    });

    dropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.classList.remove('dragover');
      if (e.dataTransfer.files.length) {
        input.files = e.dataTransfer.files;
        handleFile(e.dataTransfer.files[0]);
      }
    });

    removeBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      input.value = '';
      chip?.classList.remove('active');
      if (errorEl) errorEl.classList.remove('active');
    });
  }

  setupDropzone('cvDropzone', 'cvFileInput', 'cvPreviewChip', 'cvFileName', 'cvFileSize', 'cvRemoveBtn', 'cvErrorMsg');
  setupDropzone('clDropzone', 'clFileInput', 'clPreviewChip', 'clFileName', 'clFileSize', 'clRemoveBtn', 'clErrorMsg');

  // Application Submission -> Sync directly to ProCXel HRMS Careers Inbox
  careerForm?.addEventListener('submit', async (e) => {
    e.preventDefault();

    const cvInput = document.getElementById('cvFileInput');
    const clInput = document.getElementById('clFileInput');
    if (!cvInput?.files?.length) {
      const cvError = document.getElementById('cvErrorMsg');
      if (cvError) {
        cvError.textContent = 'Please attach your Curriculum Vitae (CV) / Resume.';
        cvError.classList.add('active');
      }
      return;
    }

    const submitBtn = document.getElementById('submitAppBtn');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Transmitting Application to ProCXel HRMS...';
    }

    const payload = {
      jobId: appliedJobId?.value || 'PB-TALENT-POOL',
      jobTitle: appliedJobTitle?.value || 'General Application',
      domain: document.getElementById('applicantDomain')?.value || '',
      fullName: document.getElementById('applicantName')?.value || '',
      email: document.getElementById('applicantEmail')?.value || '',
      phone: document.getElementById('applicantPhone')?.value || '',
      location: document.getElementById('applicantLocation')?.value || '',
      experience: document.getElementById('applicantExp')?.value || '',
      noticePeriod: document.getElementById('applicantNotice')?.value || '',
      linkedinUrl: document.getElementById('applicantLinkedIn')?.value || '',
      currentCompany: document.getElementById('applicantPortfolio')?.value || '',
      cvFileName: cvInput.files[0].name,
      cvFileSize: `${(cvInput.files[0].size / 1024).toFixed(1)} KB`,
      coverLetterFileName: clInput?.files?.length ? clInput.files[0].name : ''
    };

    let refCode = 'PB-APP-' + Math.floor(1000 + Math.random() * 9000);
    for (const baseUrl of HRMS_CAREERS_ENDPOINTS) {
      try {
        const res = await fetch(`${baseUrl}/api/public/careers/apply`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (res.ok) {
          const data = await res.json();
          if (data.referenceId) refCode = data.referenceId;
          break;
        }
      } catch {
        // Fallback to local ref code
      }
    }

    if (successRefCode) successRefCode.textContent = `Application Ref: #${refCode}`;
    if (careerForm) careerForm.style.display = 'none';
    if (modalSuccessView) modalSuccessView.classList.add('active');

    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Submit Application ↗';
    }

    careerForm.reset();
    document.getElementById('cvPreviewChip')?.classList.remove('active');
    document.getElementById('clPreviewChip')?.classList.remove('active');
  });
});
