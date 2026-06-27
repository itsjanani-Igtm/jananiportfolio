/**
 * MAIN HIGH-TECH PORTFOLIO ENGINE - JANANI V
 * ----------------------------------------------------
 * Connects central data structures, renders high-fidelity custom components,
 * coordinates interactive filters, manages bios loading sequences,
 * and compiles SVG certification diagrams dynamically.
 */

document.addEventListener('DOMContentLoaded', () => {
  initBootLoader();
  loadProfileData();
  loadEducation();
  loadSkills();
  loadAchievements();
  loadProjects();
  loadCertificates('ALL');
  setupContactForm();
  setupSmoothScrolling();
  setupNavigationHighlighting();
  setupMobileNav();
});

/* ==========================================================================
   1. HIGH-TECH BIOS TERMINAL LOADING LOADER
   ========================================================================== */
function initBootLoader() {
  const loader = document.getElementById('boot-loader');
  const term = document.getElementById('boot-terminal');
  if (!loader || !term) return;

  const bootLogs = [
    { text: "CORE::INITIALIZING SYSTEM BIAS INTERFACES...", delay: 100 },
    { text: "CPU::FREQUENCY REGULATORS: [STATUS: OK]", delay: 250 },
    { text: "MEMORY::CHECKING RAM REGISTERS 0x00F3A to 0x7FFAF...", delay: 400 },
    { text: "MEM::CAPACITOR VOLTAGES TRIMMED: 5.00V [SUCCESS]", delay: 200 },
    { text: "ECE::CONNECTING SONA COLLEGE NETWORK TELEMETRY...", delay: 500 },
    { text: "ECE::EVALUATING ACADEMIC DATABASE...", delay: 300 },
    { text: "DATA::ACADEMIC REGISTRY LOADED: [JANANI V]", delay: 150 },
    { text: "DATA::CUMULATIVE GPA: 8.90 / 10.00 [HONORS DETECTED]", delay: 200 },
    { text: "CORE::SIGNAL PROCESSORS STABILIZED ON 2.44GHz BAND...", delay: 400 },
    { text: "GRID::ESTABLISHING LIGHT PULSE AND PCB CHANNELS...", delay: 350 },
    { text: "UPLINK::LINK SECURED. LAUNCHING ECE DASHBOARD...", delay: 300 }
  ];

  let currentLine = 0;
  
  function printLog() {
    if (currentLine < bootLogs.length) {
      const lineData = bootLogs[currentLine];
      const logRow = document.createElement('div');
      logRow.className = 'term-row';
      
      if (lineData.text.includes("[SUCCESS]") || lineData.text.includes("[HONORS DETECTED]") || lineData.text.includes("[STATUS: OK]")) {
        logRow.innerHTML = `<span class="term-prompt">></span> ${lineData.text.replace(/\[(.*?)\]/g, '<span class="text-glow-green">[$1]</span>')}`;
      } else {
        logRow.innerHTML = `<span class="term-prompt">></span> ${lineData.text}`;
      }

      term.appendChild(logRow);
      term.scrollTop = term.scrollHeight;
      
      currentLine++;
      setTimeout(printLog, lineData.delay);
    } else {
      // Finish loading, transition screen
      setTimeout(() => {
        loader.classList.add('fade-out');
        document.body.classList.remove('overflow-hidden');
        setTimeout(() => loader.remove(), 600);
      }, 800);
    }
  }

  // Prevent scroll during loading
  document.body.classList.add('overflow-hidden');
  setTimeout(printLog, 300);
}

/* ==========================================================================
   2. DATA INJECTION MANAGEMENT
   ========================================================================== */
function loadProfileData() {
  const p = PORTFOLIO_DATA.profile;
  
  // Title texts
  document.title = `${p.name} | ECE Portfolio`;
  
  // Hero section
  document.getElementById('hero-name').textContent = p.name;
  document.getElementById('hero-title').textContent = p.title;
  document.getElementById('hero-cgpa-val').textContent = p.cgpa;
  document.getElementById('hero-tagline').textContent = p.tagline;
  
  // About section
  document.getElementById('about-intro-text').textContent = p.about;
  document.getElementById('profile-email').textContent = p.email;
  const profilePhoneEl = document.getElementById('profile-phone');
  if (profilePhoneEl) profilePhoneEl.textContent = p.phone;
  document.getElementById('profile-location').textContent = p.location;
  
  // Contact section placeholders
  document.getElementById('contact-mail-link').href = `mailto:${p.email}`;
  document.getElementById('contact-mail-text').textContent = p.email;
  const contactPhoneLink = document.getElementById('contact-phone-link');
  if (contactPhoneLink) contactPhoneLink.href = p.phone ? `tel:${p.phone.replace(/\s+/g, '')}` : '#';
  const contactPhoneText = document.getElementById('contact-phone-text');
  if (contactPhoneText) contactPhoneText.textContent = p.phone || '';
  document.getElementById('contact-linkedin').href = p.linkedin;
  document.getElementById('contact-github').href = p.github;
}

function loadEducation() {
  const eduContainer = document.getElementById('education-timeline');
  if (!eduContainer) return;
  eduContainer.innerHTML = '';

  PORTFOLIO_DATA.education.forEach((edu, idx) => {
    const side = idx % 2 === 0 ? 'left' : 'right';
    const card = document.createElement('div');
    card.className = `timeline-item ${side}`;
    card.setAttribute('data-reveal', '');
    
    card.innerHTML = `
      <div class="timeline-dot">
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="lucide lucide-cpu"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3"/><path d="M15 1v3"/><path d="M9 20v3"/><path d="M15 20v3"/><path d="M20 9h3"/><path d="M20 15h3"/><path d="M1 9h3"/><path d="M1 15h3"/></svg>
      </div>
      <div class="timeline-card glass-panel">
        <div class="timeline-header">
          <span class="timeline-period text-glow-cyan">${edu.period}</span>
          <span class="timeline-status badge-success">${edu.status}</span>
        </div>
        <h3 class="timeline-degree">${edu.degree}</h3>
        <h4 class="timeline-institution text-blue-highlight">${edu.institution}</h4>
        <p class="timeline-desc">${edu.details}</p>
      </div>
    `;
    eduContainer.appendChild(card);
  });
}

function loadSkills() {
  const container = document.getElementById('skills-grid');
  if (!container) return;
  container.innerHTML = '';

  // ECE styled technology SVGs mapping
  const iconMap = {
    cpu: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="skill-svg"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3"/><path d="M15 1v3"/><path d="M9 20v3"/><path d="M15 20v3"/><path d="M20 9h3"/><path d="M20 15h3"/><path d="M1 9h3"/><path d="M1 15h3"/></svg>',
    radio: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="skill-svg"><circle cx="12" cy="12" r="2"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="M4.93 4.93l1.41 1.41"/><path d="M17.66 17.66l1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="M6.34 17.66l-1.41 1.41"/><path d="M19.07 4.93l-1.41 1.41"/></svg>',
    microchip: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="skill-svg"><path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3z"/><path d="M6 21a3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3v12a3 3 0 0 0 3 3z"/></svg>',
    terminal: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="skill-svg"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
    activity: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="skill-svg"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
    rss: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="skill-svg"><path d="M4 11a9 9 0 0 1 9 9"/><path d="M4 4a16 16 0 0 1 16 16"/><circle cx="5" cy="19" r="1"/></svg>',
    users: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="skill-svg"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    sliders: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="skill-svg"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="2" y1="14" x2="6" y2="14"/><line x1="10" y1="8" x2="14" y2="8"/><line x1="18" y1="16" x2="22" y2="16"/></svg>',
    database: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="skill-svg"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/></svg>',
    code: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="skill-svg"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>'
  };

  PORTFOLIO_DATA.skills.forEach(skill => {
    const card = document.createElement('div');
    card.className = "skill-card glass-panel";
    card.setAttribute('data-reveal', '');
    
    const iconSvg = iconMap[skill.icon] || iconMap['cpu'];
    
    card.innerHTML = `
      <div class="skill-icon-glow">${iconSvg}</div>
      <h3 class="skill-title">${skill.name}</h3>
      <p class="skill-desc">${skill.details}</p>
      <div class="skill-bar-container">
        <div class="skill-bar-track">
          <div class="skill-bar-fill" style="width: 0%;" data-level="${skill.level}"></div>
        </div>
        <span class="skill-percentage">${skill.level}%</span>
      </div>
    `;

    // Trigger skills bar animations when visible
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bar = entry.target.querySelector('.skill-bar-fill');
          if (bar) {
            setTimeout(() => {
              bar.style.width = bar.dataset.level + '%';
            }, 100);
          }
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    
    container.appendChild(card);
    observer.observe(card);
  });
}

function loadAchievements() {
  const container = document.getElementById('achievements-grid');
  if (!container) return;
  container.innerHTML = '';

  const iconMap = {
    award: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="achieve-svg"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>',
    zap: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="achieve-svg"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    book: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="achieve-svg"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5v-15z"/></svg>',
    shield: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="achieve-svg"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>'
  };

  PORTFOLIO_DATA.achievements.forEach(ach => {
    const card = document.createElement('div');
    card.className = "achieve-card glass-panel";
    card.setAttribute('data-reveal', '');
    
    const icon = iconMap[ach.icon] || iconMap['award'];

    card.innerHTML = `
      <div class="achieve-icon-frame">${icon}</div>
      <div class="achieve-content">
        <h3 class="achieve-title">${ach.title}</h3>
        <h4 class="achieve-subtitle text-glow-cyan">${ach.subtitle}</h4>
        <p class="achieve-desc">${ach.description}</p>
      </div>
      <div class="card-corner-border top-left"></div>
      <div class="card-corner-border top-right"></div>
      <div class="card-corner-border bottom-left"></div>
      <div class="card-corner-border bottom-right"></div>
    `;
    container.appendChild(card);
  });
}

function loadProjects() {
  const container = document.getElementById('projects-grid');
  if (!container) return;
  container.innerHTML = '';

  PORTFOLIO_DATA.projects.forEach(proj => {
    const card = document.createElement('div');
    card.className = "project-card glass-panel";
    card.setAttribute('data-reveal', '');
    
    // Create rich technology badges
    const techBadges = proj.tech.map(t => `<span class="project-badge">${t}</span>`).join('');
    
    // Generate high-tech visual blueprint SVG for the card preview image
    const blueprintSvg = createBlueprintSVG(proj.title);

    card.innerHTML = `
      <div class="project-image-box">
        <div class="project-blueprint-bg">${blueprintSvg}</div>
        <div class="project-overlay">
          <div class="project-links">
            <a href="${proj.github}" class="btn-icon-link" aria-label="GitHub Repository">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
            </a>
            <a href="${proj.demo}" class="btn-icon-link" aria-label="Live Demo">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
            </a>
          </div>
        </div>
      </div>
      <div class="project-content">
        <h3 class="project-title">${proj.title}</h3>
        <p class="project-desc">${proj.description}</p>
        <div class="project-tech-list">${techBadges}</div>
      </div>
    `;
    container.appendChild(card);
  });
}

/* ==========================================================================
   3. ADVANCED CERTIFICATE SYSTEM (GRID, FILTERS, FALLBACK SVGS & MODAL)
   ========================================================================== */
function loadCertificates(selectedCat) {
  const grid = document.getElementById('certificates-grid');
  const nav = document.getElementById('certificates-nav');
  if (!grid || !nav) return;

  grid.innerHTML = '';

  // Setup dynamic category filters buttons
  const categories = ['ALL', 'NPTEL', 'Workshops', 'Technical Events', 'Peer Teaching', 'Academic Achievements', 'Internship'];
  
  if (nav.children.length === 0) {
    categories.forEach(cat => {
      const btn = document.createElement('button');
      btn.className = `btn-tab ${cat === 'ALL' ? 'active' : ''}`;
      btn.textContent = cat;
      btn.dataset.category = cat;
      btn.addEventListener('click', (e) => {
        document.querySelectorAll('.btn-tab').forEach(b => b.classList.remove('active'));
        e.currentTarget.classList.add('active');
        loadCertificates(cat);
      });
      nav.appendChild(btn);
    });
  }

  // Filter list
  const list = PORTFOLIO_DATA.certificates.filter(c => selectedCat === 'ALL' || c.category === selectedCat);

  list.forEach(cert => {
    const card = document.createElement('div');
    card.className = "cert-card glass-panel";
    card.setAttribute('data-reveal', '');
    
    // Fallback automatic SVG drawing if image field is missing
    const isImageAvailable = cert.image && cert.image.trim() !== "";
    const imgHtml = isImageAvailable 
      ? `<img src="${cert.image}" alt="${cert.title}" class="cert-img" onerror="handleCertImgError(this, '${cert.id}')">` 
      : createCertSVGElement(cert);

    card.innerHTML = `
      <div class="cert-image-frame" onclick="openCertModal('${cert.id}')">
        ${imgHtml}
        <div class="cert-card-overlay">
          <span class="cert-view-tag">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="mr-1"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            ZOOM DETECTOR
          </span>
        </div>
      </div>
      <div class="cert-details">
        <span class="cert-category text-glow-cyan">${cert.category}</span>
        <h3 class="cert-title">${cert.title}</h3>
        <div class="cert-meta">
          <span class="cert-issuer">${cert.issuer}</span>
          <span class="cert-date">${cert.date}</span>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

// Global hook if image fails to load
window.handleCertImgError = function(img, certId) {
  const cert = PORTFOLIO_DATA.certificates.find(c => c.id === certId);
  if (cert) {
    const wrapper = img.parentElement;
    wrapper.innerHTML = createCertSVGElement(cert) + wrapper.querySelector('.cert-card-overlay').outerHTML;
  }
};

/**
 * Creates an ultra-premium ECE-themed inline SVG schematic vector 
 * as a high-fidelity visual replacement for certificates.
 */
function createCertSVGElement(cert) {
  const randomId = cert.id.toUpperCase();
  return `
    <svg class="cert-svg-fallback" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg-grad-${cert.id}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#020813"/>
          <stop offset="50%" stop-color="#071430"/>
          <stop offset="100%" stop-color="#0a1936"/>
        </linearGradient>
        <linearGradient id="glow-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#00f0ff" stop-opacity="0.8"/>
          <stop offset="100%" stop-color="#7000ff" stop-opacity="0.8"/>
        </linearGradient>
      </defs>
      <!-- Translucent circuitry background backing -->
      <rect width="400" height="260" rx="8" fill="url(#bg-grad-${cert.id})" stroke="rgba(0,240,255,0.18)" stroke-width="1.5"/>
      <path d="M 0 40 L 400 40 M 0 220 L 400 220" stroke="rgba(0,240,255,0.06)" stroke-width="1"/>
      
      <!-- PCB tracks design lines -->
      <path d="M 20 20 L 50 20 L 70 40 L 70 80 L 100 80" stroke="rgba(0,240,255,0.06)" stroke-width="1" fill="none"/>
      <circle cx="20" cy="20" r="2" fill="#00f0ff" opacity="0.3"/>
      <circle cx="100" cy="80" r="2" fill="#00f0ff" opacity="0.3"/>
      <path d="M 380 240 L 350 240 L 330 220 L 330 180 L 300 180" stroke="rgba(0,240,255,0.06)" stroke-width="1" fill="none"/>
      <circle cx="380" cy="240" r="2" fill="#00f0ff" opacity="0.3"/>

      <!-- Neon highlights border -->
      <rect x="12" y="12" width="376" height="236" rx="6" fill="none" stroke="url(#glow-grad)" stroke-width="0.8" opacity="0.4"/>
      
      <!-- Certificate credentials content -->
      <text x="200" y="30" font-family="'Orbitron', sans-serif" font-size="9" fill="#00f0ff" letter-spacing="2" text-anchor="middle">SONA SYSTEMS :: TELEMETRY</text>
      <text x="200" y="65" font-family="'Orbitron', sans-serif" font-size="13" fill="#ffffff" font-weight="bold" letter-spacing="1" text-anchor="middle">CERTIFICATE OF ACHIEVEMENT</text>
      
      <text x="200" y="90" font-family="'Inter', sans-serif" font-size="8" fill="rgba(255,255,255,0.5)" text-anchor="middle">PROUDLY PRESENTED TO</text>
      <text x="200" y="112" font-family="'Orbitron', sans-serif" font-size="16" fill="#00f0ff" font-weight="bold" letter-spacing="1" text-anchor="middle">JANANI V</text>
      <line x1="120" y1="122" x2="280" y2="122" stroke="rgba(0,240,255,0.2)" stroke-width="1"/>
      
      <!-- Issuer and Course Title -->
      <text x="200" y="142" font-family="'Inter', sans-serif" font-size="9" fill="#ffffff" font-weight="600" text-anchor="middle">${cert.title}</text>
      <text x="200" y="157" font-family="'Inter', sans-serif" font-size="8" fill="rgba(255,255,255,0.6)" text-anchor="middle">Verified by: ${cert.issuer}</text>
      
      <!-- Category and Verification Matrix Stamp -->
      <rect x="30" y="180" width="80" height="28" rx="3" fill="rgba(0,240,255,0.03)" stroke="rgba(0,240,255,0.12)" stroke-width="0.8"/>
      <text x="70" y="191" font-family="'Orbitron', sans-serif" font-size="6.5" fill="#00f0ff" text-anchor="middle">CATEGORY</text>
      <text x="70" y="202" font-family="'Inter', sans-serif" font-size="7.5" fill="#ffffff" font-weight="bold" text-anchor="middle">${cert.category.toUpperCase()}</text>
      
      <!-- Hologram Circuit Stamp -->
      <circle cx="340" cy="190" r="16" fill="rgba(0,240,255,0.05)" stroke="#00f0ff" stroke-width="0.8" stroke-dasharray="3 2"/>
      <path d="M 330 190 L 350 190 M 340 180 L 340 200" stroke="rgba(0,240,255,0.5)" stroke-width="0.8"/>
      <circle cx="340" cy="190" r="6" fill="none" stroke="#7000ff" stroke-width="1.2"/>
      <text x="340" y="214" font-family="'Orbitron', sans-serif" font-size="5.5" fill="#00f0ff" text-anchor="middle">STAMP VALID</text>

      <!-- Digital System metadata tags -->
      <text x="30" y="240" font-family="'Orbitron', sans-serif" font-size="6.5" fill="rgba(255,255,255,0.4)">HASH: ${randomId}</text>
      <text x="260" y="240" font-family="'Orbitron', sans-serif" font-size="6.5" fill="rgba(255,255,255,0.4)" text-anchor="end">DATE ISSUE: ${cert.date.toUpperCase()}</text>
    </svg>
  `;
}

/**
 * Creates visual high-tech blueprint vectors for project backgrounds.
 */
function createBlueprintSVG(title) {
  // Generates different circuit symbols based on project title
  let circuitDetails = '';
  if (title.includes('Smart') || title.includes('Grid')) {
    // Battery and switch grid schematics
    circuitDetails = `
      <circle cx="100" cy="100" r="30" fill="none" stroke="rgba(0,240,255,0.12)" stroke-width="2"/>
      <path d="M 50 100 L 70 100 M 130 100 L 150 100" stroke="rgba(0,240,255,0.2)" stroke-width="2"/>
      <rect x="70" y="90" width="10" height="20" fill="none" stroke="rgba(0,240,255,0.3)" stroke-width="2"/>
      <rect x="120" y="90" width="10" height="20" fill="none" stroke="rgba(0,240,255,0.3)" stroke-width="2"/>
    `;
  } else if (title.includes('Logic') || title.includes('Analyzer')) {
    // Logic gate schematic representation
    circuitDetails = `
      <path d="M 50 80 H 90 Q 110 80 120 100 Q 110 120 90 120 H 50 Z" fill="none" stroke="rgba(0,240,255,0.2)" stroke-width="2"/>
      <line x1="30" y1="90" x2="50" y2="90" stroke="rgba(0,240,255,0.2)" stroke-width="2"/>
      <line x1="30" y1="110" x2="50" y2="110" stroke="rgba(0,240,255,0.2)" stroke-width="2"/>
      <line x1="120" y1="100" x2="150" y2="100" stroke="rgba(0,240,255,0.2)" stroke-width="2"/>
      <circle cx="123" cy="100" r="3" fill="#030712" stroke="rgba(0,240,255,0.3)" stroke-width="2"/>
    `;
  } else {
    // Transistor schematic representation
    circuitDetails = `
      <line x1="100" y1="60" x2="100" y2="140" stroke="rgba(0,240,255,0.3)" stroke-width="3"/>
      <line x1="60" y1="100" x2="100" y2="100" stroke="rgba(0,240,255,0.2)" stroke-width="2"/>
      <path d="M 100 80 L 130 50 M 100 120 L 130 150" stroke="rgba(0,240,255,0.2)" stroke-width="2"/>
      <polygon points="120,130 130,150 110,145" fill="rgba(0,240,255,0.4)" stroke="none"/>
    `;
  }

  return `
    <svg width="100%" height="100%" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" class="blueprint-svg">
      <!-- Fine blueprint graph paper grid -->
      <defs>
        <pattern id="blueprint-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <rect width="20" height="20" fill="none"/>
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(0, 240, 255, 0.03)" stroke-width="0.8"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#blueprint-grid)" />
      
      <!-- Inner schematic shapes -->
      <g transform="translate(10, 10)">
        ${circuitDetails}
        <path d="M 20 20 H 160 V 160 H 20 Z" fill="none" stroke="rgba(0,240,255,0.04)" stroke-dasharray="3 3"/>
      </g>
    </svg>
  `;
}

// Modal popup triggers
window.openCertModal = function(certId) {
  const cert = PORTFOLIO_DATA.certificates.find(c => c.id === certId);
  if (!cert) return;

  const modal = document.getElementById('cert-modal');
  const modalBody = document.getElementById('modal-img-container');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalIssuer = document.getElementById('modal-issuer');
  const modalDate = document.getElementById('modal-date');
  
  if (!modal || !modalBody) return;

  // Insert corresponding elements
  const isImageAvailable = cert.image && cert.image.trim() !== "";
  modalBody.innerHTML = isImageAvailable 
    ? `<img src="${cert.image}" alt="${cert.title}" class="modal-scaled-img">` 
    : createCertSVGElement(cert);

  modalTitle.textContent = cert.title;
  modalDesc.textContent = cert.description;
  modalIssuer.textContent = cert.issuer;
  modalDate.textContent = cert.date;

  // Display modal
  modal.classList.add('active');
  document.body.classList.add('overflow-hidden');
};

window.closeCertModal = function() {
  const modal = document.getElementById('cert-modal');
  if (!modal) return;
  modal.classList.remove('active');
  document.body.classList.remove('overflow-hidden');
};

// Bind keyboard escape key to close modal
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeCertModal();
  }
});

/* ==========================================================================
   4. EVENT PHOTO GALLERY (MASONRY BLUEPRINT GRID & HOVERS)
   ========================================================================== */
function loadEvents() {
  const container = document.getElementById('event-gallery-grid');
  if (!container) return;
  container.innerHTML = '';

  PORTFOLIO_DATA.events.forEach(evt => {
    const item = document.createElement('div');
    item.className = "gallery-item";
    item.setAttribute('data-reveal', '');

    // High tech schematic vector used as fallback if user has not yet uploaded photos
    const isImageAvailable = evt.image && evt.image.trim() !== "" && !evt.image.endsWith('.jpg');
    const imageElement = isImageAvailable 
      ? `<img src="${evt.image}" alt="${evt.title}">` 
      : createGalleryFallbackSVG(evt);

    item.innerHTML = `
      <div class="gallery-inner">
        ${imageElement}
        <div class="gallery-overlay">
          <div class="gallery-info">
            <span class="gallery-category">${evt.category.toUpperCase()}</span>
            <h3 class="gallery-title">${evt.title}</h3>
            <p class="gallery-desc">${evt.description}</p>
          </div>
        </div>
      </div>
    `;
    container.appendChild(item);
  });
}

function createGalleryFallbackSVG(evt) {
  // Beautiful stylized visual boxes simulating oscilloscope patterns or RF spectrums
  let waveformLines = '';
  if (evt.id === 'event_1') {
    waveformLines = '<path d="M 0 75 Q 37.5 20, 75 75 T 150 75 T 225 75 T 300 75" fill="none" stroke="#00f0ff" stroke-width="2"/>';
  } else if (evt.id === 'event_2' || evt.id === 'event_5') {
    waveformLines = '<path d="M 0 75 L 50 75 L 75 25 L 100 125 L 125 75 L 300 75" fill="none" stroke="#00f0ff" stroke-width="2"/>';
  } else {
    waveformLines = `
      <line x1="20" y1="75" x2="280" y2="75" stroke="rgba(0,240,255,0.2)" stroke-width="1"/>
      <path d="M 50 75 L 75 110 L 100 40 L 125 100 L 150 50 L 175 75" fill="none" stroke="#00f0ff" stroke-width="1.5"/>
    `;
  }

  return `
    <svg class="gallery-fallback-svg" viewBox="0 0 300 150" xmlns="http://www.w3.org/2000/svg">
      <rect width="300" height="150" fill="#060c1c" stroke="rgba(0,240,255,0.12)" stroke-width="1"/>
      
      <!-- Tech circuit components -->
      <line x1="0" y1="15" x2="300" y2="15" stroke="rgba(0,240,255,0.05)" stroke-width="0.8"/>
      <text x="15" y="27" font-family="'Orbitron', sans-serif" font-size="7" fill="rgba(0,240,255,0.5)">SPECTRUM DIAGULAR ANALYSIS // SYS_ID: ${evt.id.toUpperCase()}</text>
      
      <!-- Oscilloscope grid dots -->
      <circle cx="75" cy="75" r="50" fill="none" stroke="rgba(0,240,255,0.04)" stroke-width="1"/>
      <circle cx="225" cy="75" r="50" fill="none" stroke="rgba(0,240,255,0.04)" stroke-width="1"/>
      
      <!-- Draw signal waveform -->
      ${waveformLines}

      <!-- Dynamic glowing node highlights -->
      <circle cx="75" cy="25" r="3" fill="#7000ff" filter="drop-shadow(0px 0px 4px #7000ff)"/>
      <circle cx="100" cy="125" r="3" fill="#00f0ff" filter="drop-shadow(0px 0px 4px #00f0ff)"/>
      <circle cx="150" cy="50" r="2.5" fill="#00f0ff"/>
    </svg>
  `;
}

/* ==========================================================================
   5. UPLINK CONTACT SUBMISSION (SIMULATING ENCRYPTED TRANSMISSIONS)
   ========================================================================== */
function setupContactForm() {
  const form = document.getElementById('contact-uplink-form');
  const btn = document.getElementById('btn-send-uplink');
  const termFeedback = document.getElementById('form-terminal-feedback');
  
  if (!form || !btn || !termFeedback) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Form value scan
    const name = document.getElementById('uplink-name').value;
    const email = document.getElementById('uplink-email').value;
    const msg = document.getElementById('uplink-msg').value;

    if (!name || !email || !msg) {
      termFeedback.innerHTML = `<span class="text-glow-red">> FAILED: [INCOMPLETE REGISTER FIELD DATA]</span>`;
      return;
    }

    // Trigger transmission simulation
    btn.disabled = true;
    btn.innerHTML = `<svg class="spinner animate-spin" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="mr-2"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg> SECURING LINK...`;
    
    termFeedback.innerHTML = `<span class="text-glow-cyan">> TUNING ENCRYPTED UP-CHANNEL TRANSCEIVERS...</span>`;
    
    setTimeout(() => {
      termFeedback.innerHTML += `<br><span class="text-glow-cyan">> ENCODING DATA PACKETS (AES-256)...</span>`;
      
      setTimeout(() => {
        termFeedback.innerHTML += `<br><span class="text-glow-cyan">> BROADCASTING SIGNAL OVER ECE RELAY MATRIX...</span>`;
        
        setTimeout(() => {
          termFeedback.innerHTML += `<br><span class="text-glow-green">> UPLINK COMMITTED successfully! Signal acknowledged by receiver.</span>`;
          btn.innerHTML = `SIGNAL SENT`;
          btn.classList.add('btn-success');
          
          form.reset();
          
          setTimeout(() => {
            btn.disabled = false;
            btn.innerHTML = `SEND TRANSMISSION`;
            btn.classList.remove('btn-success');
            termFeedback.innerHTML = ``;
          }, 5000);
          
        }, 1200);
      }, 1000);
    }, 800);
  });
}

/* ==========================================================================
   6. UI POLISHES (SCROLL-REVEALS, SMOOTH NAVIGATION & HIGHLIGHTS)
   ========================================================================== */
function setupSmoothScrolling() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        // Close mobile drawer if active
        const drawer = document.getElementById('navbar-links');
        const trigger = document.getElementById('menu-trigger');
        if (drawer && drawer.classList.contains('active')) {
          drawer.classList.remove('active');
          trigger.classList.remove('active');
        }

        window.scrollTo({
          top: targetElement.offsetTop - 80,
          behavior: 'smooth'
        });
      }
    });
  });
}

function setupNavigationHighlighting() {
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');
  
  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPos = window.scrollY + 120;
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });

    // Header translucent border state on scroll
    const header = document.querySelector('.main-header');
    if (header) {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }
  });
}

function setupMobileNav() {
  const trigger = document.getElementById('menu-trigger');
  const links = document.getElementById('navbar-links');
  
  if (!trigger || !links) return;

  trigger.addEventListener('click', () => {
    trigger.classList.toggle('active');
    links.classList.toggle('active');
  });
}

// SCROLL REVEAL EFFECT
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
}, { threshold: 0.05, rootMargin: '0px 0px -50px 0px' });

// Watch dynamically loaded sections
const observerTimer = setInterval(() => {
  const revealElements = document.querySelectorAll('[data-reveal]');
  if (revealElements.length > 0) {
    revealElements.forEach(el => revealObserver.observe(el));
    clearInterval(observerTimer);
  }
}, 500);
