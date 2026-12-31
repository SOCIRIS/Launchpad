var SOCIRIS = SOCIRIS || {};

(function() {
  var I = SOCIRIS.I;
  var ph = SOCIRIS.ph;
  var cta = SOCIRIS.cta;
  var svc = SOCIRIS.svc;
  var cpI = SOCIRIS.cpI;
  var uc = SOCIRIS.uc;
  var pc = SOCIRIS.pc;
  var faq = SOCIRIS.faq;
  var dashCard = SOCIRIS.dashCard;
  var ringChart = SOCIRIS.ringChart;
  var missionCard = SOCIRIS.missionCard;
  var codeBlock = SOCIRIS.codeBlock;
  var archFlow = SOCIRIS.archFlow;
  var impactCard = SOCIRIS.impactCard;
  var tm = SOCIRIS.threatMarker;
  var pricingCard = SOCIRIS.pricingCard;
  var testimonial = SOCIRIS.testimonial;
  var caseStudy = SOCIRIS.caseStudy;
  var resourceItem = SOCIRIS.resourceItem;
  var sectionHeader = SOCIRIS.sectionHeader;
  var trustBadge = SOCIRIS.trustBadge;
  var loreLetterCards = SOCIRIS.loreLetterCards;
  var loreVisual = SOCIRIS.loreVisual;
  var dualMeaning = SOCIRIS.dualMeaning;
  var statCard = SOCIRIS.statCard;
  var featureIconRow = SOCIRIS.featureIconRow;
  var progressRing = SOCIRIS.progressRing;
  var teamCard = SOCIRIS.teamCard;
  var docCard = SOCIRIS.docCard;
  var statusItem = SOCIRIS.statusItem;
  var tabFilter = SOCIRIS.tabFilter;
  var glowDivider = SOCIRIS.glowDivider;
  var floatingBadge = SOCIRIS.floatingBadge;
  var irisEye = SOCIRIS.irisEye;
  var svgDecor = SOCIRIS.svgDecor;
  var viz = SOCIRIS.viz;

  SOCIRIS.pages = {};

  SOCIRIS.pages.home = {
    title: 'SOCIRIS — AI-Powered Security Intelligence Platform',
    desc: 'SOCIRIS — AI-powered autonomous security intelligence platform with context-driven threat detection, OSINT fusion, and SOAR automation.',
    render: function() {
      var ribbonHidden = false;
      try { ribbonHidden = localStorage.getItem('sociris_ribbon_v41') === '1'; } catch (e) {}
      var ribbon = ribbonHidden ? '' :
        '<div class="fi" id="whats-new-ribbon" style="position:relative;z-index:5;text-align:center;padding:.55rem 2.4rem;font-size:.85rem;color:var(--fg);background:linear-gradient(90deg,rgba(99,102,241,.18),rgba(6,182,212,.18));border-bottom:1px solid var(--bd)">' +
        '<span class="gt" style="font-weight:700">New in v4.3</span> &nbsp;Exploit-window monitor (CISA KEV &times; EPSS) &middot; alert intake enrichment &middot; behavioural analytics &middot; 25 threat-actor profiles &middot; Wazuh SCA policy &middot; Situation Room toolkit ' +
        '<a href="#/changelog" style="color:var(--sec);font-weight:600;margin-left:.4rem">See what changed &rarr;</a>' +
        '<button id="ribbon-close" aria-label="Dismiss" style="position:absolute;right:.8rem;top:50%;transform:translateY(-50%);background:none;border:none;color:var(--tm);cursor:pointer;font-size:1rem">&times;</button>' +
        '</div>';
      return ribbon + '<section class="hero"><div class="hbg"></div><div class="hero-mesh"></div><div class="ctn">' +
      '<div class="hb">' + I('zap') + ' Next-Gen Security Intelligence</div>' +
      '<h1 class="ht">Intelligent <span class="gt">Security</span><br>For a Safer <span class="gt2">World</span></h1>' +
      '<p class="hs text-shimmer-subtle">SOCIRIS delivers context-driven threat detection, OSINT intelligence fusion, automated incident response, and enterprise-grade security operations — all powered by an AI ensemble engine with a Security Context Graph that remembers.</p>' +
      '<div class="hcta"><a href="#/demo" class="btn bp bl"><span>Live Demo</span>' + I('play') + '</a><a href="#/about" class="btn bs bl"><span>Discover SOCIRIS</span>' + I('arrow-right') + '</a></div>' +
      '<div class="hstats">' +
      '<div class="sc fi stagger-1"><div class="si">' + I('shield-check') + '</div><div><span class="sn">24/7</span><span class="sl">Autonomous Monitoring</span></div></div>' +
      '<div class="sc fi stagger-2"><div class="si">' + I('brain') + '</div><div><span class="sn">95%+</span><span class="sl">Detection Accuracy</span></div></div>' +
      '<div class="sc fi stagger-3"><div class="si">' + I('layers') + '</div><div><span class="sn">37</span><span class="sl">Services</span></div></div>' +
      '<div class="sc fi stagger-4"><div class="si">' + I('globe') + '</div><div><span class="sn">16+</span><span class="sl">OSINT Data Layers</span></div></div>' +
      '</div></div>' +
      '<div class="hero-logo-container"><div class="hero-logo-orbit"><div class="hero-logo-orbit-dot"></div></div><div class="hero-logo-orbit"></div><img src="site/images/sociris-logo-dark.jpeg" alt="SOCIRIS" class="hero-logo-center" id="hero-center-logo"></div>' +
      '<div class="scr">' + I('chevron-down') + '</div>' +
      svgDecor('hex') + svgDecor('circles') +
      '</section>' +

      '<section class="stats-marquee"><div class="stats-marquee-track">' +
      '<div class="stats-marquee-item"><div class="stats-marquee-value gt">847</div><div class="stats-marquee-label">Threats Detected Today</div></div>' +
      '<div class="stats-marquee-item"><div class="stats-marquee-value gt2">23s</div><div class="stats-marquee-label">Avg Response Time</div></div>' +
      '<div class="stats-marquee-item"><div class="stats-marquee-value gt">99.7%</div><div class="stats-marquee-label">Alert Coverage</div></div>' +
      '<div class="stats-marquee-item"><div class="stats-marquee-value gt2">93%</div><div class="stats-marquee-label">MTTR Reduction</div></div>' +
      '<div class="stats-marquee-item"><div class="stats-marquee-value gt">37</div><div class="stats-marquee-label">Services</div></div>' +
      '<div class="stats-marquee-item"><div class="stats-marquee-value gt2">5</div><div class="stats-marquee-label">AI Models</div></div>' +
      '<div class="stats-marquee-item"><div class="stats-marquee-value gt">67</div><div class="stats-marquee-label">Integrations</div></div>' +
      '<div class="stats-marquee-item"><div class="stats-marquee-value gt2">17</div><div class="stats-marquee-label">SOAR Playbooks</div></div>' +
      '<div class="stats-marquee-item"><div class="stats-marquee-value gt">390</div><div class="stats-marquee-label">ATT&CK Techniques</div></div>' +
      '<div class="stats-marquee-item"><div class="stats-marquee-value gt2">16+</div><div class="stats-marquee-label">OSINT Layers</div></div>' +
      '<div class="stats-marquee-item"><div class="stats-marquee-value gt">8</div><div class="stats-marquee-label">AI Swarm Agents</div></div>' +
      '<div class="stats-marquee-item"><div class="stats-marquee-value gt2">6</div><div class="stats-marquee-label">Evolution Phases</div></div>' +
      '<div class="stats-marquee-item"><div class="stats-marquee-value gt">847</div><div class="stats-marquee-label">Threats Detected Today</div></div>' +
      '<div class="stats-marquee-item"><div class="stats-marquee-value gt2">23s</div><div class="stats-marquee-label">Avg Response Time</div></div>' +
      '<div class="stats-marquee-item"><div class="stats-marquee-value gt">99.7%</div><div class="stats-marquee-label">Alert Coverage</div></div>' +
      '<div class="stats-marquee-item"><div class="stats-marquee-value gt2">93%</div><div class="stats-marquee-label">MTTR Reduction</div></div>' +
      '<div class="stats-marquee-item"><div class="stats-marquee-value gt">37</div><div class="stats-marquee-label">Services</div></div>' +
      '<div class="stats-marquee-item"><div class="stats-marquee-value gt2">5</div><div class="stats-marquee-label">AI Models</div></div>' +
      '<div class="stats-marquee-item"><div class="stats-marquee-value gt">67</div><div class="stats-marquee-label">Integrations</div></div>' +
      '<div class="stats-marquee-item"><div class="stats-marquee-value gt2">17</div><div class="stats-marquee-label">SOAR Playbooks</div></div>' +
      '<div class="stats-marquee-item"><div class="stats-marquee-value gt">390</div><div class="stats-marquee-label">ATT&CK Techniques</div></div>' +
      '<div class="stats-marquee-item"><div class="stats-marquee-value gt2">16+</div><div class="stats-marquee-label">OSINT Layers</div></div>' +
      '</div></section>' +

      '<section class="sec lore-section"><div class="ctn">' +
      sectionHeader('sparkles', 'The Name', 'What Does <span class="gt text-glow">SOCIRIS</span> Mean?', 'The story behind the name — a convergence of ancient mythology, modern security engineering, and human perception') +
      '<div class="lore-grid">' +
      loreVisual('lore-logo') +
      '<div>' +
      '<h3 style="margin-bottom:1rem">Security Operations Center —<br><span class="gt">Intelligent Response & Intrusion Surveillance</span></h3>' +
      '<p>Every letter of SOCIRIS carries deliberate engineering intent. The name is both a technical acronym and a creative resonance with <strong style="color:var(--pri-l)">Osiris</strong>, the ancient Egyptian deity of resurrection, protection, and the afterlife — the ultimate guardian who judges and protects.</p>' +
      '<p>Like Osiris who saw all and judged with wisdom, SOCIRIS monitors everything, remembers organizational context, reasons about threats, and responds with precision. The platform doesn\'t just detect — it <em>remembers</em>, <em>reasons</em>, and <em>evolves</em>.</p>' +
      loreLetterCards() +
      '</div></div>' +
      '<div style="margin-top:3rem">' + dualMeaning() + '</div>' +
      '<div style="margin-top:2rem;text-align:center"><p style="font-size:1.125rem;color:var(--t2);max-width:800px;margin:0 auto">' + I('eye') + ' <strong>SOC</strong> = the watchful nerve center of cyber defense. <strong>IRIS</strong> = the eye\'s aperture that adapts, focuses, and brings clarity. Together: <strong class="gt">SOCIRIS sees what others miss</strong>.</p></div>' +
      '</div></section>' +

      '<section class="sec sec-alt"><div class="ctn">' +
      sectionHeader(I('sparkles'), 'Platform Capabilities', 'Security Reimagined with <span class="gt">Artificial Intelligence</span>', 'Context-driven detection, OSINT fusion, and automated response — a complete security intelligence platform') +
      '<div class="feature-showcase">' +
      '<div class="feature-showcase-card fi"><div class="fsc-header"><div class="fsc-icon c1">' + I('eye') + '</div><div><h3>Smart Surveillance</h3><div class="fsc-stat c1">' + I('camera') + ' Real-Time</div></div></div><p>FaceNet + MTCNN facial recognition with real-time video analytics, multi-camera coordination, behavior analysis, and biometric access control across all perimeters. Traccar GPS integration for asset tracking.</p><div class="tech-badge-grid">' + ['FaceNet', 'MTCNN', 'Traccar GPS', 'Computer Vision', 'Biometrics'].map(function(t) { return '<span class="tech-badge">' + I('cpu') + ' ' + t + '</span>'; }).join('') + '</div></div>' +
      '<div class="feature-showcase-card fi"><div class="fsc-header"><div class="fsc-icon c6">' + I('shield-alert') + '</div><div><h3>Threat Detection</h3><div class="fsc-stat c6">' + I('brain') + ' AI Ensemble</div></div></div><p>Ensemble AI models — LSTM (30%), SVM (20%), Isolation Forest (20%), UEBA (15%), Threat Intel (15%) with AI cascade architecture: lightweight triage filters 70% noise in <100ms, then deep analysis with Ollama Qwen3.</p><div class="tech-badge-grid">' + ['LSTM', 'SVM', 'Isolation Forest', 'UEBA', 'Ollama', 'Qwen3'].map(function(t) { return '<span class="tech-badge">' + I('cpu') + ' ' + t + '</span>'; }).join('') + '</div></div>' +
      '<div class="feature-showcase-card fi"><div class="fsc-header"><div class="fsc-icon c2">' + I('radar') + '</div><div><h3>OSINT Fusion</h3><div class="fsc-stat c2">' + I('globe') + ' 16+ Layers</div></div></div><p>16+ geospatial data layers, RECON toolkit, 8-agent AI swarm, crypto wallet tracing, absence-as-signal intelligence, OpenSky ADS-B flights, maritime AIS, seismic monitoring, conflict zone tracking, and more.</p><div class="tech-badge-grid">' + ['OpenSky', 'AIS Maritime', 'USGS', 'NASA FIRMS', 'NOAA', 'BGP'].map(function(t) { return '<span class="tech-badge">' + I('globe') + ' ' + t + '</span>'; }).join('') + '</div></div>' +
      '<div class="feature-showcase-card fi"><div class="fsc-header"><div class="fsc-icon c4">' + I('workflow') + '</div><div><h3>SOAR Automation</h3><div class="fsc-stat c4">' + I('zap') + ' 17 Playbooks</div></div></div><p>17 automated response playbooks with HITL verification gates — from brute force and phishing to ransomware containment, lateral movement and data exfiltration: confidence >95% auto-execute, 70-95% one-click approval, <70% needs-data. Shuffle + TheHive + Cortex integration for full orchestration.</p><div class="tech-badge-grid">' + ['Shuffle', 'TheHive', 'Cortex', 'HITL', 'Shadow Mode', 'CD/CR'].map(function(t) { return '<span class="tech-badge">' + I('shield') + ' ' + t + '</span>'; }).join('') + '</div></div>' +
      '<div class="feature-showcase-card fi"><div class="fsc-header"><div class="fsc-icon c2">' + I('plug') + '</div><div><h3>Integration Hub</h3><div class="fsc-stat c2">' + I('plug') + ' 67 Tools</div></div></div><p>One catalogue for every tool SOCIRIS talks to — SIEM/EDR, SOAR, threat intel, vulnerability scanners, cloud posture, identity and observability — each with a live reachability check, normalised scanner parsers (Trivy, Grype, Nuclei, Prowler, ZAP, YARA…) and privacy-safe threat-intel enrichment across VirusTotal, AbuseIPDB, OTX, Shodan and GreyNoise.</p><div class="tech-badge-grid">' + ['Trivy', 'Nuclei', 'Prowler', 'VirusTotal', 'Velociraptor', 'GoPhish'].map(function(t) { return '<span class="tech-badge">' + I('plug') + ' ' + t + '</span>'; }).join('') + '</div></div>' +
      '<div class="feature-showcase-card fi"><div class="fsc-header"><div class="fsc-icon c3">' + I('book-open') + '</div><div><h3>Security Knowledgebase</h3><div class="fsc-stat c3">' + I('book-open') + ' Offline</div></div></div><p>Built-in, air-gapped-ready knowledge: 390 MITRE ATT&CK techniques, 9 compliance frameworks (SOC 2, ISO 27001, NIST CSF, PCI DSS, HIPAA, CIS, CMMC, FedRAMP), 15 step-by-step response runbooks, 68 Sigma detection rules (compiled to 72 Wazuh rules, each verified on a real Wazuh 4.7 engine), 69 hardening checks, 25 threat-actor profiles and a 501-term glossary. Every investigation cites its evidence and carries its runbook.</p><div class="tech-badge-grid">' + ['MITRE ATT&CK', 'SOC 2', 'NIST CSF', 'Sigma', 'Runbooks', 'Glossary'].map(function(t) { return '<span class="tech-badge">' + I('book-open') + ' ' + t + '</span>'; }).join('') + '</div></div>' +
      '<div class="feature-showcase-card fi"><div class="fsc-header"><div class="fsc-icon c3">' + I('database') + '</div><div><h3>Context Graph</h3><div class="fsc-stat c3">' + I('git-branch') + ' Neo4j / AGE</div></div></div><p>Security Context Graph that enriches every alert with asset topology, ownership, blast radius, SOPs, investigation history, behavioral baselines, and temporal context. Federated queries across Wazuh, MISP, and OpenSearch.</p><div class="tech-badge-grid">' + ['Neo4j', 'Apache AGE', 'Wazuh', 'MISP', 'OpenSearch', 'PostgreSQL'].map(function(t) { return '<span class="tech-badge">' + I('database') + ' ' + t + '</span>'; }).join('') + '</div></div>' +
      '<div class="feature-showcase-card fi"><div class="fsc-header"><div class="fsc-icon c5">' + I('building-2') + '</div><div><h3>Enterprise Multi-Tenancy</h3><div class="fsc-stat c5">' + I('users') + ' SOC 2 / ISO 27001</div></div></div><p>Schema-per-tenant isolation, 5-role RBAC, white-label branding for MSSPs. Built-in compliance engines for SOC 2, ISO 27001, GDPR with automated DSAR workflows, right-to-erasure, and evidence collection.</p><div class="tech-badge-grid">' + ['SOC 2', 'ISO 27001', 'GDPR', 'RBAC', 'DSAR', 'Multi-Tenant'].map(function(t) { return '<span class="tech-badge">' + I('lock') + ' ' + t + '</span>'; }).join('') + '</div></div>' +
      '</div></div></section>' +

      '<section class="sec"><div class="ctn"><div class="sh"><div class="section-icon-row">' +
      '<div class="section-icon-item">' + I('activity') + '</div><div class="section-icon-item">' + I('bar-chart-3') + '</div><div class="section-icon-item">' + I('trending-up') + '</div><div class="section-icon-item">' + I('pie-chart') + '</div><div class="section-icon-item">' + I('target') + '</div>' +
      '</div><span class="slb">' + I('bar-chart-3') + ' Real-Time Metrics</span><h2>Platform <span class="gt">Performance</span></h2><p class="ss">Live operational metrics from the SOCIRIS security intelligence engine</p></div>' +
      '<div class="cg5">' +
      '<div class="cd fi stagger-1" style="text-align:center"><div class="number-highlight gt" data-count="847" data-suffix="">0</div><h3>Threats Detected</h3><p>Last 24 hours across all tenants</p></div>' +
      '<div class="cd fi stagger-2" style="text-align:center"><div class="number-highlight gt2" data-count="23" data-suffix="s">0</div><h3>Avg Response Time</h3><p>From alert to containment</p></div>' +
      '<div class="cd fi stagger-3" style="text-align:center"><div class="number-highlight gt" data-count="99" data-suffix=".7%">0</div><h3>Alert Coverage</h3><p>100% SLA target</p></div>' +
      '<div class="cd fi stagger-4" style="text-align:center"><div class="number-highlight gt2" data-count="93" data-suffix="%">0</div><h3>MTTR Reduction</h3><p>Faster resolution via AI</p></div>' +
      '<div class="cd fi stagger-5" style="text-align:center"><div class="number-highlight gt" data-count="6" data-suffix="phases">0</div><h3>Evolution Phases</h3><p>Foundation to ecosystem</p></div>' +
      '</div></div></section>' +

      '<section class="sec sec-alt"><div class="ctn"><div class="sh"><span class="slb">' + I('zap') + ' Built Different</span><h2>Why <span class="gt">SOCIRIS</span></h2></div><div class="cg2">' +
      '<div class="qc fi hover-lift" onclick="location.hash=\'#/platform\'"><div class="qci c1">' + I('brain') + '</div><h3>Context-Driven Detection</h3><p>Security Context Graph with CD/CR closed loop — every alert enriched with asset, identity, and threat intel context. Not a score. A reasoning chain with narrative explanations.</p><span class="la">' + I('arrow-right') + '</span></div>' +
      '<div class="qc fi hover-lift" onclick="location.hash=\'#/technology\'"><div class="qci c2">' + I('map') + '</div><h3>OSINT Intelligence Fusion</h3><p>16+ real-time geospatial layers, sanctions screening, CVE analysis, crypto wallet tracing, and absence-as-signal detection fused by 8-agent AI swarm.</p><span class="la">' + I('arrow-right') + '</span></div>' +
      '<div class="qc fi hover-lift" onclick="location.hash=\'#/solutions\'"><div class="qci c4">' + I('building-2') + '</div><h3>Enterprise Multi-Tenancy</h3><p>SOC 2, ISO 27001, GDPR compliance with schema-per-tenant isolation, RBAC, and white-label branding for MSSPs worldwide.</p><span class="la">' + I('arrow-right') + '</span></div>' +
      '<div class="qc fi hover-lift" onclick="location.hash=\'#/solutions\'"><div class="qci c5">' + I('puzzle') + '</div><h3>Plugin Ecosystem</h3><p>67 catalogued integrations — Wazuh, Shuffle, TheHive, MISP, Trivy, Prowler, VirusTotal and more — with live health checks, signed webhooks, and a GraphQL API for custom workflows.</p><span class="la">' + I('arrow-right') + '</span></div>' +
      '<div class="qc fi hover-lift" onclick="location.hash=\'#/technology\'"><div class="qci c3">' + I('shield') + '</div><h3>Deployment Freedom</h3><p>SaaS cloud, self-hosted Docker/K8s, air-gapped for government/defense with local LLM via Ollama, or edge sensors for remote sites. Your data, your choice.</p><span class="la">' + I('arrow-right') + '</span></div>' +
      '<div class="qc fi hover-lift" onclick="location.hash=\'#/platform\'"><div class="qci c6">' + I('users') + '</div><h3>Analyst Empowerment</h3><p>Investigation replay, reasoning chain explorer, AI coaching scenarios, skill gap analysis — junior analysts operate at senior levels within months.</p><span class="la">' + I('arrow-right') + '</span></div>' +
      '</div></div></section>' +

      '<section class="sec"><div class="ctn"><div class="sh"><span class="slb">' + I('git-compare') + ' Competitive Edge</span><h2>Why SOCIRIS <span class="gt">Wins</span></h2></div>' +
      '<div class="comparison-grid">' +
      '<div class="comp-card fi tilt-3d"><h3>Traditional SIEM/SOAR</h3><div class="comp-price" style="color:var(--tm)">Legacy</div><ul class="comp-features">' +
      '<li>' + I('x') + ' Rules decay, manual tuning required</li>' +
      '<li>' + I('x') + ' No organizational memory</li>' +
      '<li>' + I('x') + ' Detection-only or response-only</li>' +
      '<li>' + I('x') + ' No OSINT fusion capability</li>' +
      '<li>' + I('x') + ' No physical security integration</li>' +
      '<li>' + I('x') + ' Cloud-dependent, no air-gap</li>' +
      '<li>' + I('x') + ' No context-driven reasoning</li>' +
      '</ul></div>' +
      '<div class="comp-card featured fi tilt-3d"><h3>SOCIRIS</h3><div class="comp-price gt">Complete<span>/platform</span></div><ul class="comp-features">' +
      '<li>' + I('check') + ' CD/CR auto-generates detections</li>' +
      '<li>' + I('check') + ' Security Context Graph persists knowledge</li>' +
      '<li>' + I('check') + ' Unified reasoning loop (detect→respond)</li>' +
      '<li>' + I('check') + ' 16+ OSINT data layers fused by AI swarm</li>' +
      '<li>' + I('check') + ' Face recognition + GPS + CCTV</li>' +
      '<li>' + I('check') + ' SaaS + Self-hosted + Air-gapped + Edge</li>' +
      '<li>' + I('check') + ' Narrative reasoning with HITL gates</li>' +
      '</ul></div>' +
      '<div class="comp-card fi tilt-3d"><h3>Point Solutions</h3><div class="comp-price" style="color:var(--tm)">Partial</div><ul class="comp-features">' +
      '<li>' + I('x') + ' Dashboard only (no detection/response)</li>' +
      '<li>' + I('x') + ' No SOAR automation playbooks</li>' +
      '<li>' + I('x') + ' No ML/AI ensemble engine</li>' +
      '<li>' + I('x') + ' SaaS-only, US-focused data residency</li>' +
      '<li>' + I('x') + ' No compliance automation</li>' +
      '<li>' + I('x') + ' No multi-tenancy support</li>' +
      '<li>' + I('x') + ' No analyst upskilling tools</li>' +
      '</ul></div>' +
      '</div></div></section>' +

      '<section class="sec sec-alt"><div class="ctn"><div class="sh"><span class="slb">' + I('globe') + ' Global Reach</span><h2>Trusted Across <span class="gt">Industries & Borders</span></h2><p class="ss">From Karachi to the world — securing governments, enterprises, and communities globally</p></div>' +
      '<div class="cg4">' +
      '<div class="cd fi hover-lift" style="text-align:center"><div class="ci c1">' + I('landmark') + '</div><h3>Government</h3><p>Air-gapped deployments for ministries, courts, and defense with local LLM</p></div>' +
      '<div class="cd fi hover-lift" style="text-align:center"><div class="ci c2">' + I('graduation-cap') + '</div><h3>Education</h3><p>Campus security with face recognition attendance and exam integrity</p></div>' +
      '<div class="cd fi hover-lift" style="text-align:center"><div class="ci c3">' + I('building-2') + '</div><h3>Enterprise</h3><p>Multi-tenant corporate security with RBAC, compliance, and white-label</p></div>' +
      '<div class="cd fi hover-lift" style="text-align:center"><div class="ci c4">' + I('heart-pulse') + '</div><h3>Healthcare</h3><p>Hospital ward monitoring, pharmacy access control, patient safety</p></div>' +
      '<div class="cd fi hover-lift" style="text-align:center"><div class="ci c5">' + I('factory') + '</div><h3>Industrial</h3><p>Plant perimeter security, worker safety, GPS asset tracking, IoT</p></div>' +
      '<div class="cd fi hover-lift" style="text-align:center"><div class="ci c6">' + I('shopping-bag') + '</div><h3>Retail</h3><p>AI-powered shoplifting prevention, customer analytics, POS monitoring</p></div>' +
      '<div class="cd fi hover-lift" style="text-align:center"><div class="ci c7">' + I('truck') + '</div><h3>Logistics</h3><p>Fleet tracking via Traccar, cargo security, warehouse surveillance</p></div>' +
      '<div class="cd fi hover-lift" style="text-align:center"><div class="ci c8">' + I('home') + '</div><h3>Residential</h3><p>Smart home security, gated communities, intruder detection alerts</p></div>' +
      '</div></div></section>' +

      '<section class="sec"><div class="ctn"><div class="sh"><span class="slb">' + I('award') + ' Trusted</span><h2>Security <span class="gt">Certifications</span></h2></div>' +
      '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:1.5rem">' +
      trustBadge('shield-check', 'SOC 2 Type II Compliant') +
      trustBadge('lock', 'ISO 27001 Certified') +
      trustBadge('file-check', 'GDPR Ready') +
      trustBadge('server', 'Air-Gapped Capable') +
      trustBadge('cloud', 'Cloud Native') +
      trustBadge('globe', 'Multi-Region Deployment') +
      '</div></div></section>' +

      '<section class="sec"><div class="ctn"><div class="sh"><span class="slb">' + I('eye') + ' The IRIS</span><h2>How SOCIRIS <span class="gt">Sees</span></h2><p class="ss">Like the human iris, SOCIRIS adapts, focuses, and illuminates the unseen</p></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:3rem;align-items:center">' +
      '<div>' + irisEye(220) + '</div>' +
      '<div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:1rem;margin-bottom:2rem">' +
      floatingBadge('Real-Time Detection') +
      floatingBadge('AI-Powered Analysis', 'pri') +
      floatingBadge('Context Graph Memory', 'sec') +
      '</div>' +
      '<p style="font-size:1.0625rem;line-height:1.8">The <strong class="gt">SOC</strong> is the nerve center — analysts, AI models, and playbooks converging to defend. The <strong class="gt2">IRIS</strong> is the eye — adapting to every environment, controlling what passes through, focusing attention on what matters, and illuminating threats hidden in darkness.</p>' +
      '<p style="font-size:1.0625rem;line-height:1.8">Together, <strong>SOCIRIS</strong> sees what others miss. It doesn\'t just detect — it <em>understands</em>, <em>remembers</em>, and <em>evolves</em>.</p>' +
      '</div></div></div></section>' +

      glowDivider() +

      cta('Ready to Secure Your Future?', 'Join the security intelligence revolution with SOCIRIS.', 'Live Demo', '#/demo', 'Request Demo', 'https://www.linkedin.com/company/sociris/');
    },
    init: function() {
      var rc = document.getElementById('ribbon-close');
      if (rc) rc.addEventListener('click', function() { var r = document.getElementById('whats-new-ribbon'); if (r) r.style.display = 'none'; try { localStorage.setItem('sociris_ribbon_v41', '1'); } catch (e) {} });
      SOCIRIS.demo.destroy();
      SOCIRIS.demo.counters();
    }
  };

  SOCIRIS.pages.about = {
    title: 'About SOCIRIS — AI-Powered Security Intelligence Platform',
    desc: 'Learn about SOCIRIS — the context-driven, AI-native security intelligence platform built to transform security operations.',
    render: function() {
      return ph('About', 'About <span class="gt">SOCIRIS</span>', 'Transforming Security Through Artificial Intelligence') +

      '<section class="sec"><div class="ctn">' +
      sectionHeader('sparkles', 'The Origin', 'The Legend of <span class="gt">SOCIRIS</span>', 'Where ancient mythology meets cutting-edge security engineering') +
      '<div class="lore-grid">' +
      loreVisual('about-lore-logo') +
      '<div>' +
      '<p style="font-size:1.125rem;line-height:1.8"><strong style="color:var(--pri-l)">SOCIRIS</strong> — <em>Security Operations Center: Intelligent Response & Intrusion Surveillance</em> — is more than an acronym. It is a philosophy inspired by <strong style="color:var(--sec)">Osiris</strong>, the ancient Egyptian god of the afterlife, resurrection, and judgment.</p>' +
      '<p>In Egyptian mythology, Osiris was the ultimate guardian: he saw all transgressions, remembered every deed, and judged with perfect wisdom. SOCIRIS embodies this spirit — an AI-powered sentinel that monitors everything, remembers organizational context, reasons about threats, and responds with precision.</p>' +
      '<p>Like Osiris who was reborn, SOCIRIS continuously evolves through its <strong style="color:var(--pri-l)">CD/CR closed loop</strong> — every investigation makes the platform sharper, every response makes detection better. The Security Context Graph is its memory, the AI cascade is its judgment, and the SOAR playbooks are its swift action.</p>' +
      loreLetterCards() +
      '</div></div>' +
      '<div style="margin-top:3rem">' + dualMeaning() + '</div>' +
      '<div style="margin-top:2rem;text-align:center"><p style="font-size:1.0625rem;color:var(--t2);max-width:760px;margin:0 auto">' + I('eye') + ' The <strong>SOC</strong> watches like a nerve center — analysts, processes, and technology converging. The <strong>IRIS</strong> adapts like the eye — controlling light, bringing focus, and seeing through chaos. SOCIRIS is both.</p></div>' +
      '</div></section>' +

      '<section class="sec sec-alt"><div class="ctn"><div class="sh"><span class="slb">' + I('eye') + ' The Dual Meaning</span><h2>Why <span class="gt">SOC + IRIS</span></h2><p class="ss">The name is two ideas woven into one identity</p></div>' +
      '<div class="cg2">' +
      '<div class="cd fi hover-lift" style="border-left:3px solid var(--pri)"><div class="ci c1">' + I('monitor') + '</div><h3>' + I('shield') + ' SOC — Security Operations Center</h3><p>The nerve center of cybersecurity defense. Where analysts, AI models, and automated playbooks converge to detect, investigate, and respond to threats across the entire digital attack surface. 24/7 vigilance. Zero gaps.</p><div style="display:flex;flex-wrap:wrap;gap:.5rem;margin-top:1rem">' + ['24/7 Monitoring', 'AI Cascade', 'SOAR Playbooks', 'Context Graph', 'HITL Gates'].map(function(t) { return '<span style="padding:.25rem .625rem;border-radius:9999px;background:rgba(99,102,241,.08);font-size:.75rem;font-weight:600;color:var(--pri-l)">' + t + '</span>'; }).join('') + '</div></div>' +
      '<div class="cd fi hover-lift" style="border-left:3px solid var(--sec)"><div class="ci c2">' + I('eye') + '</div><h3>' + I('scan-eye') + ' IRIS — The Eye That Sees All</h3><p>The iris is the part of the eye that controls light and focus — it adapts instantaneously to any environment, determines what we see, and brings clarity to chaos. Like the human iris, SOCIRIS adapts, focuses, and illuminates the unseen.</p><div style="display:flex;flex-wrap:wrap;gap:.5rem;margin-top:1rem">' + ['Adaptive Focus', 'Light Control', 'Clarity', 'Environment Aware', 'Precision'].map(function(t) { return '<span style="padding:.25rem .625rem;border-radius:9999px;background:rgba(6,182,212,.08);font-size:.75rem;font-weight:600;color:var(--sec)">' + t + '</span>'; }).join('') + '</div></div>' +
      '</div></div></section>' +

      '<section class="sec"><div class="ctn"><div class="vmg">' +
      '<div class="vm fi"><div class="ci c1" style="margin-bottom:1.5rem">' + I('target') + '</div><h2>Our Vision</h2><p>To redefine security intelligence by making context-driven, AI-native threat detection and automated response accessible to every organization — from enterprises to individual users.</p><p>We envision a future where advanced AI-powered security is not a luxury, but a fundamental capability accessible to all, regardless of budget or technical expertise.</p></div>' +
      '<div class="vm fi"><div class="ci c2" style="margin-bottom:1.5rem">' + I('flag') + '</div><h2>Our Mission</h2><p>To leverage cutting-edge artificial intelligence, real-time analytics, and OSINT intelligence fusion to create an autonomous security platform that delivers:</p><ul>' +
      '<li>' + I('check-circle') + ' Context-driven threat detection with narrative reasoning</li>' +
      '<li>' + I('check-circle') + ' 24/7 intelligent autonomous monitoring with CD/CR loop</li>' +
      '<li>' + I('check-circle') + ' OSINT-powered intelligence fusion (16+ data layers)</li>' +
      '<li>' + I('check-circle') + ' Automated SOAR incident response with HITL gates</li>' +
      '<li>' + I('check-circle') + ' Enterprise compliance (SOC 2, ISO 27001, GDPR)</li></ul></div>' +
      '</div></div></section>' +

      '<section class="sec sec-alt"><div class="ctn"><div class="sh"><span class="slb">' + I('book-open') + ' Our Story</span><h2>The SOCIRIS Journey</h2><p class="ss">From a research project to a full-scale security intelligence platform</p></div>' +
      '<div class="vmg" style="align-items:start"><div class="fi">' +
      '<h3 style="margin-bottom:1rem">' + I('lightbulb') + ' Born from Innovation</h3><p>SOCIRIS began as a research project in 2024. The platform has since evolved through six engineering phases into a production-grade security intelligence platform with 25+ containerized microservices.</p>' +
      '<h3 style="margin:1.5rem 0 1rem">' + I('alert-triangle') + ' The Problem</h3><p>Traditional security operations face critical challenges: reactive rather than proactive detection, alert fatigue from high false-positive rates, siloed data sources, and enterprise-grade solutions that remain financially inaccessible to most organizations. 70% of organizations cannot afford enterprise security.</p>' +
      '<h3 style="margin:1.5rem 0 1rem">' + I('rocket') + ' Our Solution</h3><p>SOCIRIS addresses these with a context-driven approach: a Security Context Graph that enriches every alert with organizational memory, an ensemble AI engine for accurate detection, OSINT fusion for global intelligence, SOAR automation for rapid response, and multi-tenant enterprise architecture — all deployable SaaS, self-hosted, or air-gapped.</p>' +
      '<h3 style="margin:1.5rem 0 1rem">' + I('map-pin') + ' Built in Karachi</h3><p>SOCIRIS is proudly engineered in Karachi, Pakistan — a city rapidly emerging as a hub for cybersecurity innovation in South Asia. Our team combines deep security expertise with cutting-edge AI research to deliver a platform that competes globally.</p>' +
      '</div><div class="tl fi">' +
      '<div class="ti"><div class="tm">' + I('lightbulb') + '</div><div class="td">Early 2024</div><h4>Research & Inception</h4><p>Threat detection research, AI model prototyping with LSTM/SVM/Isolation Forest, and platform vision.</p></div>' +
      '<div class="ti"><div class="tm">' + I('code') + '</div><div class="td">Mid 2024</div><h4>Phase 0 — Foundation Refactor</h4><p>Modular FastAPI engine (routers + services), Next.js 16 dashboard with MapLibre + CesiumJS, Keycloak SSO, Vault secrets, event-driven plugin architecture.</p></div>' +
      '<div class="ti"><div class="tm">' + I('git-branch') + '</div><div class="td">Late 2024</div><h4>Phase 1 — Context Graph + CD/CR</h4><p>Security Context Graph (Neo4j/AGE), InvestigationEngine, AI cascade (triage → deep → HITL), DetectionCompressionEngine, ShadowModeTracker, federated queries.</p></div>' +
      '<div class="ti"><div class="tm">' + I('globe') + '</div><div class="td">Early 2025</div><h4>Phase 2 — OSINT Intelligence Fusion</h4><p>16+ geospatial layers (flights, maritime, seismic, fires, space weather, conflict zones), RECON toolkit, 8-agent AI swarm, absence-as-signal, messaging interface.</p></div>' +
      '<div class="ti"><div class="tm">' + I('building-2') + '</div><div class="td">Mid 2025</div><h4>Phase 3 — Enterprise Platform</h4><p>Multi-tenancy (schema-per-tenant, RBAC), SOC 2/ISO 27001/GDPR compliance engines, data platform, HA/DR, edge sensors, air-gapped deployment.</p></div>' +
      '<div class="ti"><div class="tm">' + I('file-text') + '</div><div class="td">Late 2025</div><h4>Phase 4 — Intelligence Products</h4><p>Investigation reports, executive dashboard, analyst upskilling engine, threat intel reports, ROI calculator.</p></div>' +
      '<div class="ti"><div class="tm">' + I('rocket') + '</div><div class="td">2026</div><h4>Phase 5 — Ecosystem + Community</h4><p>67-tool Integration Hub, GraphQL API, community hub, signed webhook system, Python/Go SDKs.</p></div>' +
      '</div></div></div></section>' +

      '<section class="sec"><div class="ctn"><div class="sh"><span class="slb">' + I('heart') + ' Core Values</span><h2>What We Stand For</h2></div><div class="cg3">' +
      '<div class="vc fi hover-lift"><div class="ci c6" style="margin:0 auto 1.25rem">' + I('shield') + '</div><h3>Security First</h3><p>Multi-layered defense with immutable audit trails (hash-chained), SSO via Keycloak, Vault-managed secrets, and WORM archival.</p></div>' +
      '<div class="vc fi hover-lift"><div class="ci c1" style="margin:0 auto 1.25rem">' + I('zap') + '</div><h3>Innovation</h3><p>Ensemble AI cascade (triage → deep → HITL), context-driven detection, and OSINT fusion — continuously advancing the state of the art.</p></div>' +
      '<div class="vc fi hover-lift"><div class="ci c4" style="margin:0 auto 1.25rem">' + I('users') + '</div><h3>Accessibility</h3><p>From single-site to enterprise multi-tenant. SaaS, self-hosted, air-gapped, and edge sensor deployment — security for every scale.</p></div>' +
      '<div class="vc fi hover-lift"><div class="ci c2" style="margin:0 auto 1.25rem">' + I('clock') + '</div><h3>Reliability</h3><p>HA/DR with Patroni, automated backups, health monitoring, RTO &lt; 15min, RPO &lt; 5min targets.</p></div>' +
      '<div class="vc fi hover-lift"><div class="ci c3" style="margin:0 auto 1.25rem">' + I('brain') + '</div><h3>Transparency</h3><p>Narrative reasoning chains, investigation replay, reasoning explorer, and shadow mode detection validation — every AI decision explainable.</p></div>' +
      '<div class="vc fi hover-lift"><div class="ci c5" style="margin:0 auto 1.25rem">' + I('globe') + '</div><h3>Global Reach</h3><p>Air-gapped deployment for government/defense, edge sensors for remote sites, and multi-channel messaging (6 channels).</p></div>' +
      '</div></div></section>' +

      '<section class="sec sec-alt"><div class="ctn"><div class="sh"><span class="slb">' + I('award') + ' Platform Scale</span><h2>Built for <span class="gt">Enterprise Scale</span></h2></div>' +
      '<div class="cg4">' +
      '<div class="cd fi hover-lift" style="text-align:center"><div class="number-highlight gt" data-count="25" data-suffix="+">0</div><h3>Microservices</h3><p>Containerized across 3 network tiers</p></div>' +
      '<div class="cd fi hover-lift" style="text-align:center"><div class="number-highlight gt2" data-count="5" data-suffix="">0</div><h3>AI Models</h3><p>Weighted ensemble with cascade architecture</p></div>' +
      '<div class="cd fi hover-lift" style="text-align:center"><div class="number-highlight gt" data-count="67" data-suffix="">0</div><h3>Integrations</h3><p>Catalogued tools with live health checks</p></div>' +
      '<div class="cd fi hover-lift" style="text-align:center"><div class="number-highlight gt2" data-count="4" data-suffix="">0</div><h3>Deployment Models</h3><p>SaaS, Self-hosted, Air-gapped, Edge</p></div>' +
      '</div></div></section>' +

      '<section class="sec"><div class="ctn"><div class="sh"><span class="slb">' + I('code') + ' Tech Stack</span><h2>Powered by <span class="gt">Modern Technology</span></h2></div>' +
      '<div class="tech-badge-grid" style="justify-content:center">' +
      ['FastAPI', 'Next.js 16', 'PostgreSQL', 'Redis', 'OpenSearch', 'Neo4j', 'Docker', 'Kubernetes', 'Kafka', 'Keycloak', 'Vault', 'Wazuh', 'MISP', 'TheHive', 'Ollama', 'TensorFlow', 'scikit-learn', 'FaceNet', 'MTCNN', 'MapLibre', 'CesiumJS', 'GraphQL', 'Prometheus', 'Grafana', 'Terraform'].map(function(t) { return '<span class="tech-badge">' + I('cpu') + ' ' + t + '</span>'; }).join('') +
      '</div></div></section>' +

      cta('Ready to Experience SOCIRIS?', 'See the platform in action — request a personalized demo.', 'Live Demo', '#/demo', 'Contact Us', '#/contact');
    },
    init: function() {
      SOCIRIS.demo.destroy();
      SOCIRIS.demo.counters();
    }
  };
  SOCIRIS.pages.mission = {
    title: 'Mission — SOCIRIS Security Intelligence',
    desc: 'Our mission: make context-driven, AI-native security intelligence accessible to every organization worldwide.',
    render: function() {
      return '<section class="mission-hero"><div class="ctn" style="position:relative;z-index:1">' +
      '<nav class="bc"><a href="#/">Home</a><span>/</span><span>Mission</span></nav>' +
      '<div class="hb">' + I('compass') + ' Our Mission</div>' +
      '<h1 style="max-width:800px">Making <span class="gt">Security Intelligence</span><br>Accessible to Every Organization</h1>' +
      '<p class="hs" style="max-width:700px">We believe that advanced, AI-powered security should not be a luxury reserved for Fortune 500 companies. SOCIRIS is building the platform that makes enterprise-grade security intelligence available to organizations of every size, in every industry, across every deployment model.</p>' +
      '</div></section>' +

      '<section class="sec"><div class="ctn"><div class="sh"><span class="slb">' + I('target') + ' The Challenge</span><h2>The Security <span class="gt">Crisis</span></h2><p class="ss">The global cybersecurity landscape is failing organizations of every size</p></div>' +
      '<div class="impact-grid">' +
      impactCard('$10.5T', 'gt', 'Annual cost of cybercrime by 2025') +
      impactCard('70%', 'gt2', 'Organizations that cannot afford enterprise security') +
      impactCard('277', 'gt', 'Days average breach detection time') +
      impactCard('15min+', 'gt2', 'Traditional incident response time') +
      impactCard('85%', 'gt', 'Alerts that are false positives') +
      impactCard('$4.45M', 'gt2', 'Average cost of a data breach') +
      '</div></div></section>' +

      '<section class="sec sec-alt"><div class="ctn"><div class="mission-quote fi"><p>Every organization deserves the same security intelligence capabilities that the largest enterprises have. The gap between what exists and what is needed is not a technology problem — it is an accessibility problem. SOCIRIS exists to close that gap.</p><cite>SOCIRIS Founding Vision, 2024</cite></div></div></section>' +

      '<section class="sec"><div class="ctn"><div class="sh"><span class="slb">' + I('compass') + ' Strategic Pillars</span><h2>Six Pillars of <span class="gt">Our Mission</span></h2></div>' +
      '<div class="mission-grid">' +
      missionCard(I('brain'), 'c1', 'AI-Native Intelligence', 'Replace static rules with a reasoning engine. Every alert is investigated by an AI cascade (triage → deep analysis → HITL verification), producing narrative reasoning chains — not just numeric scores. The Security Context Graph gives the AI organizational memory that improves with every investigation.') +
      missionCard(I('globe'), 'c2', 'Universal OSINT Fusion', 'Democratize access to open-source intelligence. 16+ real-time geospatial data layers (flights, maritime, seismic, fires, space weather, conflict zones, BGP health), sanctions screening, CVE analysis, and crypto tracing — all fused by an 8-agent AI swarm and accessible via a Situation Room dashboard.') +
      missionCard(I('shield'), 'c4', 'Autonomous Response', 'Close the loop from detection to response in seconds, not minutes. Twenty-six response playbooks with a blast-radius safety gate ensure that no destructive step executes without a human approval or a written justification, so auto-response never runs without a gate or a record of why. Shadow mode validates new detections before they go live.') +
      missionCard(I('building-2'), 'c5', 'Enterprise Architecture', 'Multi-tenant platform with schema-per-tenant isolation, RBAC, and white-label branding. Built-in compliance engines for SOC 2, ISO 27001, and GDPR with automated evidence collection and DSAR workflows. HA/DR with RTO < 15min targets.') +
      missionCard(I('lock'), 'c6', 'Deployment Freedom', 'No vendor lock-in. Deploy SOCIRIS as SaaS, self-hosted via Docker Compose or Helm chart, air-gapped for government/defense (with local LLM via Ollama), or as edge sensors for remote sites. Your data, your infrastructure, your choice.') +
      missionCard(I('users'), 'c3', 'Analyst Empowerment', 'SOCIRIS does not replace analysts — it amplifies them. Investigation replay, reasoning chain explorer, training scenarios with AI coaching, and skill gap analysis help junior analysts operate at senior levels within months.') +
      '</div></div></section>' +

      '<section class="sec sec-alt"><div class="ctn"><div class="sh"><span class="slb">' + I('eye') + ' The IRIS Philosophy</span><h2>Adapt. Focus. <span class="gt">Illuminate.</span></h2><p class="ss">Like the human iris, SOCIRIS adapts to every environment</p></div>' +
      '<div class="cg3">' +
      '<div class="cd fi hover-lift" style="text-align:center;border-top:3px solid var(--pri)"><div class="ci c1">' + I('sun') + '</div><h3>Adapt</h3><p>Like the iris dilating in darkness or constricting in light, SOCIRIS adapts its sensitivity based on threat landscape, asset criticality, and organizational context. No static thresholds.</p></div>' +
      '<div class="cd fi hover-lift" style="text-align:center;border-top:3px solid var(--sec)"><div class="ci c2">' + I('focus') + '</div><h3>Focus</h3><p>The iris controls depth of field — SOCIRIS focuses analyst attention on what matters. The AI cascade filters 70% noise, enriches with context, and presents only what needs human eyes.</p></div>' +
      '<div class="cd fi hover-lift" style="text-align:center;border-top:3px solid var(--acc)"><div class="ci c3">' + I('lightbulb') + '</div><h3>Illuminate</h3><p>The iris regulates light entering the eye — SOCIRIS illuminates the unseen. OSINT fusion reveals hidden threats, the Context Graph reveals hidden relationships, and narrative reasoning reveals the story.</p></div>' +
      '</div></div></section>' +

      '<section class="sec"><div class="ctn"><div class="sh"><span class="slb">' + I('heart') + ' Design Principles</span><h2>Four Principles That <span class="gt">Guide Everything</span></h2></div>' +
      '<div class="principle-list">' +
      '<div class="principle-item fi"><div class="principle-num">01</div><div><h4>Accuracy</h4><p>AI verdict correctness rate targeting >95%. Every detection is validated against the Security Context Graph before action. Detection compression engine eliminates noise while preserving signal.</p></div></div>' +
      '<div class="principle-item fi"><div class="principle-num">02</div><div><h4>Consistency</h4><p>Same alert produces the same verdict regardless of which analyst or model handles it. The CD/CR loop and narrative reasoning engine ensure reproducible, auditable investigations every time.</p></div></div>' +
      '<div class="principle-item fi"><div class="principle-num">03</div><div><h4>Transparency</h4><p>Full reasoning chain attached to every action. Investigation replay, evidence chains with timestamps, MITRE ATT&CK mapping, and shadow mode detection validation — every AI decision is explainable and auditable.</p></div></div>' +
      '<div class="principle-item fi"><div class="principle-num">04</div><div><h4>Adaptability</h4><p>Self-improving via CD/CR. Detection compression engine identifies recurring patterns and auto-generates rules. Detection health monitor tracks rule decay. The platform gets sharper with every investigation.</p></div></div>' +
      '</div></div></section>' +

      '<section class="sec sec-alt"><div class="ctn"><div class="sh"><span class="slb">' + I('target') + ' Target Impact</span><h2>What Success <span class="gt">Looks Like</span></h2></div>' +
      '<div class="impact-grid">' +
      impactCard('100%', 'gt', 'Alert coverage — every alert investigated') +
      impactCard('<30s', 'gt2', 'Mean time to containment') +
      impactCard('93%+', 'gt', 'MTTR reduction over baseline') +
      impactCard('60%', 'gt2', 'Cost reduction vs traditional solutions') +
      impactCard('85%+', 'gt', 'Market accessibility expansion') +
      impactCard('24h', 'gt2', 'Time from deploy to operational') +
      '</div></div></section>' +

      '<section class="sec"><div class="ctn"><div class="sh"><span class="slb">' + I('globe') + ' Global Reach</span><h2>Security Without <span class="gt">Borders</span></h2></div>' +
      '<div class="cg3">' +
      '<div class="cd fi"><div class="ci c1">' + I('cloud') + '</div><h3>SaaS Cloud</h3><p>Fully managed SOCIRIS Cloud with web signup, usage-based pricing, and auto-scaling. Ideal for organizations that want zero infrastructure management.</p></div>' +
      '<div class="cd fi"><div class="ci c2">' + I('server') + '</div><h3>Self-Hosted</h3><p>Docker Compose or Kubernetes/Helm chart for on-premises deployment. Full control over data, infrastructure, and configuration. Includes CasaOS one-click install.</p></div>' +
      '<div class="cd fi"><div class="ci c6">' + I('lock') + '</div><h3>Air-Gapped</h3><p>Local LLM via Ollama, offline threat intel feeds (MITRE, CVE, CISA KEV cached), and no external dependencies. Opens government and defense contracts that cloud tools cannot serve.</p></div>' +
      '<div class="cd fi"><div class="ci c3">' + I('radio') + '</div><h3>Edge Sensors</h3><p>Lightweight Go binary for remote sites. Collects Wazuh agent data, network telemetry, and face recognition. Operates autonomously if connection to central SOC is lost.</p></div>' +
      '<div class="cd fi"><div class="ci c4">' + I('building-2') + '</div><h3>MSSP Model</h3><p>One central console receiving data from distributed sensors across customer sites. White-label branding, per-tenant configuration, and data residency controls.</p></div>' +
      '<div class="cd fi"><div class="ci c5">' + I('shield') + '</div><h3>Hybrid</h3><p>Combine any deployment model. Edge sensors feeding a self-hosted central SOC, with optional cloud analytics. The architecture adapts to your requirements.</p></div>' +
      '</div></div></section>' +

      cta('Join the Mission', 'Help us make security intelligence accessible to every organization.', 'Request Demo', 'https://www.linkedin.com/company/sociris/', 'Get in Touch', '#/contact');
    },
    init: function() {
      SOCIRIS.demo.destroy();
      SOCIRIS.demo.counters();
    }
  };
  SOCIRIS.pages.demo = {
    title: 'Live Demo — SOCIRIS Security Intelligence Platform',
    desc: 'Interactive demonstration of the SOCIRIS platform: real-time threat feed, investigation engine, SOAR playbooks, and security metrics.',
    render: function() {
      return '<section class="ph" style="background:linear-gradient(180deg,var(--bg2) 0%,rgba(99,102,241,.04) 50%,var(--bg2) 100%)"><div class="ctn" style="position:relative;z-index:1">' +
      '<nav class="bc"><a href="#/">Home</a><span>/</span><span>Demo</span></nav>' +
      '<div class="hb"><span class="live-dot"></span> Interactive Demo</div>' +
      '<h1>SOCIRIS <span class="gt">Situation Room</span></h1>' +
      '<p class="hs" style="max-width:700px;margin-bottom:0">Live simulation of the SOCIRIS security intelligence platform — real-time threat detection, AI investigation, and SOAR automation.</p>' +
      '</div></section>' +

      '<section class="demo-sec"><div class="ctn">' +
      '<div class="dash-grid">' +
      dashCard('pri', 'Threats Detected', '847', '+12% today', 'up') +
      dashCard('sec', 'Avg Response Time', '23', '-34% this week', 'up') +
      dashCard('ok', 'Alert Coverage', '99.7', '+0.3% target', 'up') +
      dashCard('wr', 'Active Investigations', '14', '-8 vs yesterday', 'down') +
      '</div></div></section>' +

      '<section class="sec" style="padding-top:0"><div class="ctn"><div class="demo-grid">' +
      '<div class="demo-main">' +

      '<div class="demo-panel"><div class="demo-panel-header"><h4><span class="live-dot"></span> Real-Time Threat Feed</h4><span class="tag tag-critical">LIVE</span></div><div class="demo-panel-body"><div class="alert-feed" id="threat-feed"></div></div></div>' +

      '<div class="demo-panel"><div class="demo-panel-header"><h4>' + I('brain') + ' AI Investigation Engine</h4><span class="tag tag-info">AI CASCADE</span></div><div class="demo-panel-body"><div id="investigation-steps"></div></div></div>' +

      '<div class="demo-panel"><div class="demo-panel-header"><h4>' + I('map') + ' Geospatial Situation Room</h4><span class="tag tag-info">GLOBAL</span></div><div class="demo-panel-body"><div class="world-map-container" style="min-height:280px">' +
      '<div class="map-overlay"></div>' +
      '<svg style="position:absolute;inset:0;width:100%;height:100%;opacity:.06" viewBox="0 0 1000 500" preserveAspectRatio="xMidYMid slice">' +
      '<path d="M180,100 Q200,80 240,90 Q260,70 300,85 Q320,75 350,80 L370,70 Q400,60 430,75 L460,65 Q490,55 520,70 Q540,60 560,75 L580,68 Q610,58 640,72" stroke="var(--pri)" fill="none" stroke-width="1.5"/>' +
      '<path d="M160,140 Q200,150 240,130 Q280,145 320,125 Q360,140 400,120 L440,135 Q480,125 520,140 Q560,130 600,145 L640,135 Q680,150 720,130" stroke="var(--pri)" fill="none" stroke-width="1.5"/>' +
      '<path d="M100,180 Q160,200 220,175 Q280,195 340,170 Q400,190 460,165 L520,185 Q580,175 640,190 Q700,180 760,200 L820,190 Q880,210 940,185" stroke="var(--sec)" fill="none" stroke-width="1"/>' +
      '<path d="M140,240 Q200,255 260,235 Q320,250 380,230 Q440,245 500,225 L560,240 Q620,230 680,245 Q740,235 800,250" stroke="var(--sec)" fill="none" stroke-width="1"/>' +
      '<path d="M180,300 Q240,315 300,295 Q360,310 420,290 Q480,305 540,285 L600,300 Q660,290 720,305" stroke="var(--acc)" fill="none" stroke-width="1"/>' +
      '<path d="M200,360 Q260,375 320,355 Q380,370 440,350 Q500,365 560,345" stroke="var(--acc)" fill="none" stroke-width="1"/>' +
      '<path d="M250,410 Q310,425 370,405 Q430,420 490,400" stroke="var(--pri)" fill="none" stroke-width=".75"/>' +
      '<circle cx="300" cy="130" r="3" fill="var(--pri)" opacity=".3"/><circle cx="500" cy="140" r="3" fill="var(--pri)" opacity=".3"/><circle cx="700" cy="150" r="3" fill="var(--sec)" opacity=".3"/><circle cx="250" cy="200" r="3" fill="var(--sec)" opacity=".3"/>' +
      '</svg>' +
      tm(18, 22, 'critical') + tm(35, 48, 'high') + tm(52, 32, 'critical') + tm(68, 55, 'medium') + tm(75, 25, 'high') + tm(28, 68, 'low') + tm(82, 42, 'critical') + tm(45, 75, 'medium') + tm(15, 45, 'high') + tm(60, 15, 'low') + tm(55, 60, 'high') +
      '<div style="position:absolute;bottom:.75rem;left:.75rem;display:flex;gap:.75rem;flex-wrap:wrap">' +
      '<span style="display:flex;align-items:center;gap:.375rem;font-size:.6875rem;color:var(--tm)"><span style="width:6px;height:6px;border-radius:50%;background:var(--er)"></span> Critical</span>' +
      '<span style="display:flex;align-items:center;gap:.375rem;font-size:.6875rem;color:var(--tm)"><span style="width:6px;height:6px;border-radius:50%;background:var(--wr)"></span> High</span>' +
      '<span style="display:flex;align-items:center;gap:.375rem;font-size:.6875rem;color:var(--tm)"><span style="width:6px;height:6px;border-radius:50%;background:var(--info)"></span> Medium</span>' +
      '<span style="display:flex;align-items:center;gap:.375rem;font-size:.6875rem;color:var(--tm)"><span style="width:6px;height:6px;border-radius:50%;background:var(--ok)"></span> Low</span>' +
      '</div>' +
      '<div style="position:absolute;top:.75rem;right:.75rem;font-size:.625rem;color:var(--tm);font-family:var(--mono);display:flex;align-items:center;gap:.375rem"><span class="live-dot" style="width:6px;height:6px"></span> LIVE</div>' +
      '</div></div></div>' +

      '</div><div class="demo-sidebar">' +

      '<div class="demo-panel"><div class="demo-panel-header"><h4>' + I('pie-chart') + ' Detection Accuracy</h4></div><div class="demo-panel-body" style="text-align:center">' +
      ringChart(95, 'var(--ok)', 'Accuracy') +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:.625rem;margin-top:1.25rem">' +
      '<div style="padding:.5rem;background:rgba(99,102,241,.04);border-radius:.5rem"><div style="font-size:1.125rem;font-weight:700;color:var(--pri-l)">30%</div><div style="font-size:.625rem;color:var(--tm);text-transform:uppercase;letter-spacing:.05em">LSTM</div></div>' +
      '<div style="padding:.5rem;background:rgba(6,182,212,.04);border-radius:.5rem"><div style="font-size:1.125rem;font-weight:700;color:var(--sec)">20%</div><div style="font-size:.625rem;color:var(--tm);text-transform:uppercase;letter-spacing:.05em">SVM</div></div>' +
      '<div style="padding:.5rem;background:rgba(139,92,246,.04);border-radius:.5rem"><div style="font-size:1.125rem;font-weight:700;color:var(--acc)">20%</div><div style="font-size:.625rem;color:var(--tm);text-transform:uppercase;letter-spacing:.05em">Iso. Forest</div></div>' +
      '<div style="padding:.5rem;background:rgba(16,185,129,.04);border-radius:.5rem"><div style="font-size:1.125rem;font-weight:700;color:var(--ok)">15%</div><div style="font-size:.625rem;color:var(--tm);text-transform:uppercase;letter-spacing:.05em">UEBA</div></div>' +
      '</div></div></div>' +

      '<div class="demo-panel"><div class="demo-panel-header"><h4>' + I('activity') + ' Alert Distribution</h4></div><div class="demo-panel-body">' +
      '<div style="margin-bottom:1rem"><div style="display:flex;justify-content:space-between;margin-bottom:.375rem"><span style="font-size:.8125rem">Critical</span><span style="font-size:.8125rem;color:var(--er)">12%</span></div><div class="metric-bar"><div class="metric-fill" data-width="12%" style="background:var(--er)"></div></div></div>' +
      '<div style="margin-bottom:1rem"><div style="display:flex;justify-content:space-between;margin-bottom:.375rem"><span style="font-size:.8125rem">High</span><span style="font-size:.8125rem;color:var(--wr)">28%</span></div><div class="metric-bar"><div class="metric-fill" data-width="28%" style="background:var(--wr)"></div></div></div>' +
      '<div style="margin-bottom:1rem"><div style="display:flex;justify-content:space-between;margin-bottom:.375rem"><span style="font-size:.8125rem">Medium</span><span style="font-size:.8125rem;color:var(--info)">45%</span></div><div class="metric-bar"><div class="metric-fill" data-width="45%" style="background:var(--info)"></div></div></div>' +
      '<div><div style="display:flex;justify-content:space-between;margin-bottom:.375rem"><span style="font-size:.8125rem">Low</span><span style="font-size:.8125rem;color:var(--ok)">15%</span></div><div class="metric-bar"><div class="metric-fill" data-width="15%" style="background:var(--ok)"></div></div></div>' +
      '</div></div>' +

      '<div class="demo-panel"><div class="demo-panel-header"><h4>' + I('workflow') + ' SOAR Playbook</h4><span class="tag tag-critical">READY</span></div><div class="demo-panel-body">' +
      '<div class="soar-playbook" id="playbook-unauth-access"><div class="sp-header"><div><h4 style="margin:0;font-size:.8125rem">Unauthorized Access Response</h4><p style="margin:.25rem 0 0;font-size:.6875rem;color:var(--tm)">Triggered by brute force detection &bull; HITL required</p></div><span class="tag tag-critical">T1110</span></div><div class="sp-steps"><div class="sp-step"><div class="sp-step-fill"></div></div><div class="sp-step"><div class="sp-step-fill"></div></div><div class="sp-step"><div class="sp-step-fill"></div></div><div class="sp-step"><div class="sp-step-fill"></div></div><div class="sp-step"><div class="sp-step-fill"></div></div></div></div>' +
      '<button class="btn btn-success btn-sm" style="width:100%;margin-top:.75rem;border-radius:.5rem;letter-spacing:.02em" onclick="SOCIRIS.demo.soarPlaybook(this,\'playbook-unauth-access\')">' + I('play') + ' Execute Playbook</button>' +
      '</div></div>' +

      '</div></div></section>' +

      '<section class="sec sec-alt"><div class="ctn"><div class="sh"><span class="slb">' + I('code') + ' Investigation Output</span><h2>Narrative <span class="gt">Reasoning</span></h2><p class="ss">SOCIRIS replaces numeric-only scores with structured investigation narratives</p></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:1.5rem">' +
      '<div class="cd fi" style="border-color:rgba(239,68,68,.12);background:rgba(239,68,68,.02)"><div style="display:flex;align-items:center;gap:.5rem;margin-bottom:1rem"><span style="display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:50%;background:rgba(239,68,68,.1)">' + I('x') + '</span><h4 style="margin:0;color:var(--tm);font-size:.8125rem;text-transform:uppercase;letter-spacing:.05em">Traditional SIEM</h4></div>' +
      codeBlock('json', [
        '<span class="code-comment">// Traditional SIEM output</span>',
        '{',
        '  <span class="code-key">"risk_score"</span>: <span class="code-num">85</span>,',
        '  <span class="code-key">"threat_level"</span>: <span class="code-str">"HIGH"</span>,',
        '  <span class="code-key">"source_ip"</span>: <span class="code-str">"185.234.72.x"</span>',
        '}',
        '<span class="code-comment">// No context, no reasoning, no memory</span>',
      ]) +
      '</div>' +
      '<div class="cd fi" style="border-color:rgba(16,185,129,.12);background:rgba(16,185,129,.02)"><div style="display:flex;align-items:center;gap:.5rem;margin-bottom:1rem"><span style="display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:50%;background:rgba(16,185,129,.1)">' + I('check') + '</span><h4 style="margin:0;color:var(--ok);font-size:.8125rem;text-transform:uppercase;letter-spacing:.05em">SOCIRIS Narrative</h4></div>' +
      codeBlock('markdown', [
        '<span class="code-key">Investigation #1247:</span>',
        '<span class="code-key">CONTEXT:</span> <span class="code-str">prod-web-03 (crown jewel,</span>',
        '  <span class="code-str">Platform team, blast: 6 services)</span>',
        '<span class="code-key">EVIDENCE:</span> <span class="code-str">Failed SSH from 185.x.x.x</span>',
        '  <span class="code-str">+ Port 22 opened in last scan</span>',
        '  <span class="code-str">+ 3 hosts in same subnet targeted</span>',
        '<span class="code-key">SIMILAR:</span> <span class="code-str">Incident #891 (2 weeks ago)</span>',
        '<span class="code-key">VERDICT:</span> <span style="color:var(--er)">Brute force probe (95% conf)</span>',
        '<span class="code-key">RECOMMEND:</span> <span class="code-str">Block /24 + check subnet</span>',
      ]) +
      '</div></div></div></section>' +

      '<section class="sec"><div class="ctn"><div class="sh"><span class="slb">' + I('git-branch') + ' CD/CR Loop</span><h2>The <span class="gt">Self-Improving</span> Pipeline</h2><p class="ss">Continuous Detection / Continuous Response — every incident makes the system smarter</p></div>' +
      '<div class="timeline-h">' +
      '<div class="timeline-h-step fi"><div class="th-dot">' + I('alert-circle') + '</div><div class="th-label">Detect</div><div class="th-text">Alert arrives from Wazuh, MISP, or OSINT</div></div>' +
      '<div class="timeline-h-step fi"><div class="th-dot sec">' + I('database') + '</div><div class="th-label">Context</div><div class="th-text">Context Graph lookup: asset, owner, blast radius</div></div>' +
      '<div class="timeline-h-step fi"><div class="th-dot">' + I('brain') + '</div><div class="th-label">Investigate</div><div class="th-text">AI cascade: triage → deep analysis → verdict</div></div>' +
      '<div class="timeline-h-step fi"><div class="th-dot sec">' + I('user-check') + '</div><div class="th-label">Verify</div><div class="th-text">HITL gate: auto-execute, approve, or request data</div></div>' +
      '<div class="timeline-h-step fi"><div class="th-dot ok">' + I('shield-check') + '</div><div class="th-label">Respond</div><div class="th-text">SOAR playbook executes verified response</div></div>' +
      '<div class="timeline-h-step fi"><div class="th-dot ok">' + I('repeat') + '</div><div class="th-label">Learn</div><div class="th-text">Outcome → Context Graph → Better detection</div></div>' +
      '</div></div></section>' +

      '<section class="sec sec-alt"><div class="ctn"><div class="sh"><span class="slb">' + I('network') + ' Security Context Graph</span><h2>Organizational <span class="gt">Memory</span></h2><p class="ss">Every alert enriched with asset topology, ownership, blast radius, and history</p></div>' +
      '<div class="graph-container" style="min-height:340px">' +
      '<svg class="graph-svg" viewBox="0 0 600 320">' +
      '<line x1="100" y1="80" x2="250" y2="60"/>' +
      '<line x1="100" y1="80" x2="200" y2="180"/>' +
      '<line x1="250" y1="60" x2="400" y2="80"/>' +
      '<line x1="250" y1="60" x2="300" y2="180"/>' +
      '<line x1="400" y1="80" x2="500" y2="160"/>' +
      '<line x1="200" y1="180" x2="300" y2="180"/>' +
      '<line x1="300" y1="180" x2="500" y2="160"/>' +
      '<line x1="200" y1="180" x2="150" y2="270"/>' +
      '<line x1="300" y1="180" x2="350" y2="270"/>' +
      '<line x1="500" y1="160" x2="480" y2="260"/>' +
      '</svg>' +
      '<div class="graph-node" style="top:50px;left:70px;width:60px;height:60px;font-size:.625rem;text-align:center;line-height:1.2;padding:4px">' + I('server') + '<br>prod-web-03</div>' +
      '<div class="graph-node" style="top:30px;left:220px;width:60px;height:60px;font-size:.625rem;text-align:center;line-height:1.2;padding:4px;border-color:var(--er)">' + I('alert-triangle') + '<br>Incident #891</div>' +
      '<div class="graph-node" style="top:50px;left:370px;width:60px;height:60px;font-size:.625rem;text-align:center;line-height:1.2;padding:4px;border-color:var(--sec)">' + I('users') + '<br>Platform Team</div>' +
      '<div class="graph-node" style="top:150px;left:170px;width:60px;height:60px;font-size:.625rem;text-align:center;line-height:1.2;padding:4px;border-color:var(--ok)">' + I('database') + '<br>DB Cluster</div>' +
      '<div class="graph-node" style="top:150px;left:270px;width:60px;height:60px;font-size:.625rem;text-align:center;line-height:1.2;padding:4px">' + I('shield') + '<br>SOP: Brute Force</div>' +
      '<div class="graph-node" style="top:130px;left:470px;width:60px;height:60px;font-size:.625rem;text-align:center;line-height:1.2;padding:4px;border-color:var(--wr)">' + I('map-pin') + '<br>185.x.x.x (RU)</div>' +
      '<div class="graph-node" style="top:245px;left:120px;width:56px;height:56px;font-size:.5625rem;text-align:center;line-height:1.2;padding:4px;border-color:var(--acc)">' + I('lock') + '<br>Firewall Rule</div>' +
      '<div class="graph-node" style="top:245px;left:320px;width:56px;height:56px;font-size:.5625rem;text-align:center;line-height:1.2;padding:4px">' + I('file-text') + '<br>Runbook #7</div>' +
      '<div class="graph-node" style="top:235px;left:450px;width:56px;height:56px;font-size:.5625rem;text-align:center;line-height:1.2;padding:4px;border-color:var(--er)">' + I('zap') + '<br>APT29 IoC</div>' +
      '</div></div></section>' +

      '<section class="sec"><div class="ctn"><div class="sh"><span class="slb">' + I('bar-chart-3') + ' Threat Analytics</span><h2>Platform <span class="gt">Analytics</span></h2><p class="ss">Weekly threat trends and detection category distribution</p></div>' +
      '<div class="cg2">' +
      '<div class="cd fi" style="padding:1.5rem"><h4 style="margin-bottom:1rem;text-align:center;font-size:.8125rem;text-transform:uppercase;letter-spacing:.05em;color:var(--tm)">' + I('trending-up') + ' Weekly Threat Trend</h4><canvas id="threat-chart" height="220"></canvas></div>' +
      '<div class="cd fi" style="padding:1.5rem"><h4 style="margin-bottom:1rem;text-align:center;font-size:.8125rem;text-transform:uppercase;letter-spacing:.05em;color:var(--tm)">' + I('pie-chart') + ' Detection by Category</h4><canvas id="category-chart" height="220"></canvas></div>' +
      '</div></div></section>' +

      cta('See the Full Platform', 'Request a personalized demonstration of all SOCIRIS capabilities.', 'Request Demo', 'https://www.linkedin.com/company/sociris/', 'Contact Sales', '#/contact');
    },
    init: function() {
      SOCIRIS.demo.initDemoPage();
      setTimeout(function() {
        SOCIRIS.demo.initChart('threat-chart', 'line', {
          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
          datasets: [
            { label: 'Critical', data: [12, 8, 15, 11, 9, 6, 14], borderColor: '#ef4444', backgroundColor: 'rgba(239,68,68,.1)', fill: true, tension: .4 },
            { label: 'High', data: [28, 32, 25, 30, 35, 22, 27], borderColor: '#f59e0b', backgroundColor: 'rgba(245,158,11,.1)', fill: true, tension: .4 },
            { label: 'Medium', data: [45, 40, 50, 42, 38, 30, 48], borderColor: '#3b82f6', backgroundColor: 'rgba(59,130,246,.1)', fill: true, tension: .4 }
          ]
        });
        SOCIRIS.demo.initChart('category-chart', 'doughnut', {
          labels: ['Network Intrusion', 'Malware', 'Insider Threat', 'Data Exfiltration', 'Physical Security', 'OSINT Alert'],
          datasets: [{ data: [28, 22, 15, 13, 12, 10], backgroundColor: ['#6366f1', '#06b6d4', '#8b5cf6', '#ef4444', '#10b981', '#f59e0b'] }]
        }, { scales: {} });
      }, 300);
    }
  };
  SOCIRIS.pages.platform = {
    title: 'Platform — SOCIRIS Security Intelligence Capabilities',
    desc: 'Explore SOCIRIS platform capabilities: smart surveillance, context-driven threat detection, OSINT fusion, SOAR automation, and more.',
    render: function() {
      return ph('Platform', 'Security <span class="gt">Capabilities</span>', 'Eleven Core Components for Comprehensive Security Intelligence') +

      '<section class="sec"><div class="ctn"><div class="sh"><span class="slb">' + I('layers') + ' Core Components</span><h2>Eleven Pillars of the <span class="gt">SOCIRIS Platform</span></h2><p class="ss">Each component is purpose-built and interconnected through the Security Context Graph</p></div>' +
      svc('01', I('eye'), 'Smart Surveillance', 'AI-driven monitoring with intelligent video analytics',
        'FaceNet + MTCNN facial recognition with real-time video analytics, behavior analysis, and multi-camera coordination. Dynamic ingress/egress management with biometric access control. Traccar GPS integration for asset tracking.',
        ['Computer vision & face recognition (FaceNet + MTCNN)', 'Behavior analysis & crowd monitoring', 'Multi-camera coordination & tracking', 'Real-time alert generation with confidence scoring', 'Dynamic access management & biometric control', 'Traccar GPS asset tracking integration'],
        ['Perimeter security monitoring', 'Crowd management & analytics', 'License plate recognition', 'Suspicious activity detection']) +
      svc('02', I('shield-alert'), 'Threat Detection Engine', 'Ensemble AI models with cascade architecture',
        'Multi-model ensemble engine combining LSTM (30%), One-Class SVM (20%), Isolation Forest (20%), UEBA (15%), and Threat Intel (15%). AI cascade: lightweight triage model filters 70% of noise, then heavy model performs deep analysis. Detection compression engine auto-generates Wazuh rules from recurring patterns.',
        ['Ensemble AI cascade (triage → deep → HITL)', 'Real-time risk scoring (0-100) with narrative reasoning', 'Behavioral anomaly detection (UEBA)', 'Detection compression engine', 'Shadow mode detection validation', 'Detection health monitor (rule decay tracking)'],
        ['Network intrusion detection', 'Malware detection & prevention', 'Insider threat detection', 'Data exfiltration prevention']) +
      svc('03', I('radar'), 'OSINT Intelligence Fusion', '16+ geospatial data layers with AI agent swarm',
        'OpenSky flights, maritime AIS (39 ports + 10 chokepoints), USGS earthquakes, NASA FIRMS fires, NOAA space weather, 13+ conflict zones, BGP health, OFAC sanctions, CISA KEV, NVD CVE, crypto wallet tracing, absence-as-signal detection — all fused by an 8-agent AI swarm.',
        ['16+ geospatial data layers (toggleable)', '8-agent AI swarm architecture', 'RECON toolkit (port scan, DNS, SSL, JWT)', 'Crypto wallet tracing (BTC + ETH + OFAC)', 'Absence-as-signal detection', 'Attack surface discovery (26 passive sources)'],
        ['Geopolitical risk monitoring', 'Attack surface management', 'Threat actor profiling', 'Sanctions screening (OFAC SDN)']) +
      svc('04', I('workflow'), 'SOAR Automation', 'Automated incident response with human-in-the-loop',
        'Twenty-six response playbooks — unauthorized face and access, anomalous behavior, malware, asset anomaly, ransomware containment, lateral movement containment, data exfiltration, phishing, account compromise, persistence removal, web exploit, cloud posture, KEV remediation, insider threat and geofence response — each linked to a runbook, with HITL verification gates: confidence >95% auto-execute, 70-95% one-click approval, <70% needs-data. Shuffle + TheHive + Cortex integration.',
        ['26 response playbooks (9 added since v4.1)', 'Every playbook linked to a runbook', 'Blast-radius safety gate on every destructive step', 'HITL verification gates (3 tiers)', 'Shadow mode detection validation', 'Shuffle + TheHive + Cortex integration', 'Context-aware response orchestration', 'Smart source fallback on failure'],
        ['Automated threat containment', 'Incident response orchestration', 'Alert triage automation', 'Evidence chain management']) +
      svc('05', I('layout-dashboard'), 'Security Context Graph', 'Organizational memory for every alert',
        'Security Context Graph (Neo4j or PostgreSQL + Apache AGE) that enriches alerts with asset topology, ownership, blast radius, SOPs, investigation history, behavioral baselines, and temporal context. Federated query layer across Wazuh, MISP, and OpenSearch.',
        ['Context Graph with CD/CR closed loop', 'Federated query layer (Wazuh + MISP + OpenSearch)', 'Investigation engine + narrative reasoning', 'AI cascade (triage → deep → HITL)', 'Content-hash cache for AI queries', 'Correlation ID propagation across services'],
        ['Alert enrichment & correlation', 'Cross-source data fusion', 'Investigation workflow automation', 'Threat hunting & forensics']) +
      svc('06', I('search'), 'Investigation & Forensics', 'Advanced investigation with evidence chains',
        'Investigation reports with evidence chains, MITRE ATT&CK mapping (20+ categories), similar incident detection from Context Graph, response actions, and lessons learned. Markdown + HTML export. Analyst upskilling engine with investigation replay and AI coaching.',
        ['Evidence chain management with timestamps', 'MITRE ATT&CK technique mapping', 'Investigation replay & reasoning explorer', 'Training scenarios with AI coaching', 'Skill gap analysis per analyst', 'Markdown + HTML + PDF export'],
        ['Security breach investigation', 'Insider threat analysis', 'Compliance reporting', 'Incident post-mortems']) +
      svc('07', I('bar-chart-3'), 'Executive Intelligence', 'Dashboards and reports for security leadership',
        'Executive dashboard with MTTR trend, TTA p95, alert coverage, detection compression rate, proactive/reactive ratio, risk posture by business unit, and ROI calculator. Weekly threat landscape reports. SOC 2/ISO 27001/GDPR compliance posture.',
        ['Executive dashboard & KPIs', 'MTTR/TTA trend analysis (p95 < 5s)', 'ROI calculator for management', 'Weekly threat landscape reports', 'Compliance posture reporting', 'Board-level security briefings'],
        ['Executive security briefings', 'Board-level reporting', 'ROI analysis & justification', 'Compliance dashboard']) +
      svc('08', I('plug'), 'Integration Hub', 'Every tool, one catalogue, live health',
        'A declarative catalogue of 67 integrations across SIEM/EDR, SOAR, threat intelligence, vulnerability scanning, cloud posture, host hardening, identity and observability. Each entry records how to detect it, how to invoke it and what compliance evidence it produces; the setup doctor probes them all, a lock-driven installer provisions the CLI tools in packs, and the scanner runners normalise eleven tools\' outputs into one finding shape.',
        ['67 tools across 8 categories', 'Live reachability (doctor)', '13 scanner-output parsers incl. nmap XML, semgrep, Checkov', 'Threat-intel enrichment (8 providers, circuit-breaker protected, 3 keyless)', 'CISA KEV exploit-window monitor with inventory matching', 'Multi-provider AI router with rate limiting + guardrails', 'One-command tool installer (tools.lock)', 'Privacy-safe: nothing leaves without a key'],
        ['Vulnerability management', 'Cloud posture', 'Threat-intel enrichment', 'Air-gapped tool audits']) +
      svc('10', I('user-shield'), 'Trust & Safety Layer', 'Automation you can audit, and a model that cannot bluff',
        'Every SOAR step is rated for blast radius and a destructive step without a human gate or a written justification is rejected at load. Mutes, privileged grants and playbook dispatches are hashed into a tamper-evident ledger. Model output passes a verdict guard: confidence is capped at the evidence actually held, and absence of evidence is never agreement. A 19-rule secret catalogue, claim grounding (every number and name in a narrative must come from code), and circuit breakers on every external provider.',
        ['Blast-radius safety gate (5 levels, 110 actions catalogued)', 'Tamper-evident audit ledger with chain verification', 'AI verdict guard + claim grounding (Critic)', 'Secret catalogue with false-positive discounting', 'Token bucket + circuit breaker on every provider'],
        ['Unattended containment with written justifications', 'Audit-ready privilege trails', 'Trusted AI narratives', 'Leak-safe prompts and notifications']) +
      svc('11', I('search'), 'Analyst Toolkit & Detection Engineering', 'Paste a log, understand it; write a rule, prove it fires',
        'An observables engine that recognises syslog, JSON, CEF and CSV, extracts IPs, domains, URLs, hashes, JWTs and paths (private ranges filtered), scores URLs against twelve weighted phishing indicators with every point explained, dissects JWTs and identifies hashes. Sigma rules are compiled to Wazuh 4.x and verified against the real engine from a documented corpus of 26 samples, chaining to built-in rules instead of shadowing them; a Wazuh SCA policy makes agents score the same 23 hardening checks the knowledge base documents. The SOC alerts on itself: detection bias, a broken ledger, a silent sensor, mutes piling up, stale scrapes.',
        ['Log-format autodetection + normalisation', 'IOC extraction and explained URL scoring', 'JWT and hash analysis', 'Engine-verified Sigma -> Wazuh compilation', 'Intake enrichment: signature, cluster, composite severity', 'Behavioural analytics: beaconing, impossible travel, auth patterns, DNS tunnelling', 'Sensor deadman: a plugin that stops running is a blind spot', '33-prompt library with evidence strictness'],
        ['Triaging pasted logs and e-mails', 'Building and proving detection rules', 'Detection coverage by ATT&CK tactic', 'Alert-fatigue control']) +
      svc('09', I('book-open'), 'Security Knowledgebase', 'Offline knowledge that travels air-gapped',
        'Built-in MITRE ATT&CK (87 techniques), 9 compliance frameworks (133 controls), 24 response runbooks, 68 Sigma detection rules (compiled to 72 Wazuh rules and fired at a real Wazuh 4.7 engine from a documented sample corpus), 69 weighted hardening checks, 25 threat-actor profiles and a 501-term glossary with a plain-language tier. Investigation narratives map alerts to techniques, cite a source for every claim and carry the matching runbook — with no network at all.',
        ['410 ATT&CK techniques, 14 tactics, with a coverage map', 'SOC 2, ISO 27001, NIST CSF, 800-53, PCI DSS, HIPAA, CIS, CMMC, FedRAMP', '24 runbooks linked to playbooks', '68 Sigma rules -> 72 Wazuh rules, engine-verified, each verified on a real Wazuh 4.7 engine', '69 weighted hardening checks + a Wazuh SCA policy', '25 threat-actor profiles: who is known to do this', '501-term glossary with a plain-language tier', 'Evidence-cited narratives', 'Zero network dependency'],
        ['Compliance gap analysis', 'Analyst upskilling', 'Air-gapped detection', 'Audit-ready evidence']) +
      '</div></section>' +

      '<section class="sec sec-alt"><div class="ctn"><div class="sh"><span class="slb">' + I('git-branch') + ' Data Flow</span><h2>End-to-End <span class="gt">Pipeline</span></h2></div>' +
      '<div style="display:flex;flex-direction:column;gap:1.5rem;max-width:900px;margin:0 auto">' +
      '<div>' + archFlow([{ icon: 'radio', label: 'Wazuh Agent' }, { icon: 'wifi', label: 'Network Tap' }, { icon: 'camera', label: 'CCTV Feed' }, { icon: 'globe', label: 'OSINT Source' }]) + '</div>' +
      '<div style="text-align:center;color:var(--tm)">' + I('arrow-down') + '</div>' +
      '<div>' + archFlow([{ icon: 'database', label: 'Kafka Event Bus' }]) + '</div>' +
      '<div style="text-align:center;color:var(--tm)">' + I('arrow-down') + '</div>' +
      '<div>' + archFlow([{ icon: 'brain', label: 'AI Cascade' }, { icon: 'git-branch', label: 'Context Graph' }, { icon: 'shield', label: 'HITL Gate' }]) + '</div>' +
      '<div style="text-align:center;color:var(--tm)">' + I('arrow-down') + '</div>' +
      '<div>' + archFlow([{ icon: 'zap', label: 'SOAR Playbook' }, { icon: 'file-text', label: 'Investigation Report' }, { icon: 'bar-chart-3', label: 'Executive Dashboard', cls: 'success' }]) + '</div>' +
      '</div></div></section>' +

      '<section class="sec"><div class="ctn"><div class="sh"><span class="slb">' + I('eye') + ' How IRIS Sees</span><h2>The IRIS Detection <span class="gt">Process</span></h2></div>' +
      '<div class="cg2">' +
      '<div class="cd fi hover-lift"><div class="ci c1">' + I('scan-eye') + '</div><h3>1. Observe</h3><p>Like the iris gathering light, SOCIRIS ingests signals from 25+ microservices — Wazuh agents, CCTV feeds, OSINT layers, network taps, GPS trackers. Every data point is a photon of information.</p></div>' +
      '<div class="cd fi hover-lift"><div class="ci c2">' + I('filter') + '</div><h3>2. Focus</h3><p>The AI cascade acts as the iris diaphragm — the triage model constricts the flow, filtering 70% noise in <100ms. Only focused, relevant alerts pass through to deep analysis.</p></div>' +
      '<div class="cd fi hover-lift"><div class="ci c3">' + I('brain') + '</div><h3>3. Interpret</h3><p>The heavy model (Ollama Qwen3) interprets the focused signal against the Context Graph — enriching with memory, reasoning about intent, and producing narrative explanations.</p></div>' +
      '<div class="cd fi hover-lift"><div class="ci c4">' + I('shield-check') + '</div><h3>4. Act</h3><p>With HITL verification, the SOAR playbooks execute precise responses — blocking, isolating, alerting. Like the iris triggering pupil constriction, action is immediate and proportional.</p></div>' +
      '</div></div></section>' +

      cta('Ready to Enhance Your Security?', 'Discover how SOCIRIS can protect your organization.', 'Live Demo', '#/demo', 'Contact Sales', '#/contact');
    },
    init: function() { SOCIRIS.demo.destroy(); SOCIRIS.demo.counters(); }
  };
  SOCIRIS.pages.solutions = {
    title: 'Solutions — SOCIRIS Security for Every Industry',
    desc: 'Discover how SOCIRIS addresses security challenges across government, education, business, healthcare, and more.',
    render: function() {
      return ph('Solutions', 'Security <span class="gt">Solutions</span>', 'Comprehensive Protection Across Every Sector') +

      '<section class="sec"><div class="ctn"><div class="sh"><span class="slb">' + I('target') + ' The Challenge</span><h2>From Security Gaps to <span class="gt">Complete Protection</span></h2><p class="ss">SOCIRIS transforms vulnerabilities into opportunities for AI-powered protection</p></div>' +
      '<div class="cpg"><div class="cps"><div class="spH"><div class="ib ibd">' + I('alert-circle') + '</div><h3>Current Problems</h3></div>' +
      cpI(I('alert-triangle'), 'c6', 'Outdated Infrastructure', 'Legacy systems with no AI capabilities lead to reactive security.', '70% of surveillance is passive', 'sbd') +
      cpI(I('dollar-sign'), 'c5', 'Economic Impact', 'Security incidents cost businesses $10.5 trillion annually in losses and recovery.', '$10.5T annual cybercrime cost', 'sbd') +
      cpI(I('clock'), 'c5', 'Reactive Response', 'Traditional systems only alert after incidents, with 277-day average detection time.', '277 days avg detection time', 'sbd') +
      cpI(I('x-circle'), 'c6', 'Accessibility Barriers', 'Enterprise-grade security remains financially inaccessible for 70% of organizations.', '70% cannot afford enterprise security', 'sbd') +
      '</div><div class="cps"><div class="spH"><div class="ib ibs">' + I('check-circle') + '</div><h3>SOCIRIS Solutions</h3></div>' +
      cpI(I('brain'), 'c1', 'Context-Driven Intelligence', 'Ensemble AI with Security Context Graph for accurate, enriched threat detection with narrative reasoning.', '95%+ threat detection accuracy', 'sbs') +
      cpI(I('shield-check'), 'c4', 'Cost-Effective Protection', 'Cloud-native architecture delivers enterprise security at 60% lower cost than traditional solutions.', '60% cost reduction', 'sbs') +
      cpI(I('zap'), 'c1', 'Proactive Prevention', 'Real-time monitoring with automated SOAR response reduces containment time from days to seconds.', '<30 sec response time', 'sbs') +
      cpI(I('users'), 'c4', 'Universal Accessibility', 'Multi-tenant platform from single-site to enterprise with flexible pricing and 4 deployment models.', '4 deployment models', 'sbs') +
      '</div></div></div></section>' +

      '<section class="sec sec-alt"><div class="ctn"><div class="sh"><span class="slb">' + I('briefcase') + ' Industry Solutions</span><h2>Protecting What Matters <span class="gt">Across Every Sector</span></h2></div><div class="cg3">' +
      uc(I('landmark'), 'Government & Public Sector', 'Comprehensive security for critical infrastructure, ministries, and public facilities with air-gapped deployment.', ['Ministry building perimeter security', 'Government office monitoring & access control', 'Court house biometric access management', 'Police station surveillance & evidence chain'], ['Air-gapped deployment', 'SOC 2 compliance']) +
      uc(I('graduation-cap'), 'Educational Institutions', 'Student safety, campus security, and access management for schools and universities.', ['Campus perimeter monitoring', 'Student attendance tracking (face recognition)', 'Dormitory access control', 'Exam hall surveillance & integrity'], ['Student safety first', 'Automated attendance']) +
      uc(I('building-2'), 'Business & Corporate', 'Enterprise security for offices, commercial buildings, and operations with multi-tenant architecture.', ['Office building access control', 'Visitor management systems', 'Employee attendance tracking', 'Parking lot surveillance & analytics'], ['Multi-tenant RBAC', 'Productivity insights']) +
      uc(I('home'), 'Residential & Housing', 'Smart home security for families, housing societies, and gated communities.', ['Home perimeter monitoring', 'Smart doorbell cameras', 'Intruder detection alerts', 'Remote monitoring via mobile app'], ['Family protection', 'Mobile alerts']) +
      uc(I('factory'), 'Industrial & Manufacturing', 'Heavy-duty security for factories, warehouses, and production facilities with IoT integration.', ['Plant perimeter security', 'Inventory theft prevention', 'Worker safety monitoring', 'Equipment tracking (GPS + BLE)'], ['Asset tracking', 'Safety compliance']) +
      uc(I('heart-pulse'), 'Healthcare Facilities', 'Medical facility security for hospitals, clinics, and healthcare centers with HIPAA-aware workflows.', ['Hospital ward monitoring', 'Pharmacy access control', 'Patient area surveillance', 'Emergency room security'], ['Patient safety', 'Drug security']) +
      uc(I('shopping-bag'), 'Retail & Shopping', 'Comprehensive security for malls, stores, and retail establishments with behavior analytics.', ['Shoplifting prevention (AI-powered)', 'Customer behavior analytics', 'Point-of-sale monitoring', 'Parking security & vehicle tracking'], ['Theft reduction', 'Customer insights']) +
      uc(I('truck'), 'Logistics & Transportation', 'Fleet tracking and cargo security for distribution centers with GPS integration.', ['Warehouse surveillance', 'Vehicle fleet tracking (Traccar)', 'Loading dock monitoring', 'Cargo theft prevention'], ['Real-time tracking', 'Cargo security']) +
      '</div></div></section>' +

      '<section class="sec"><div class="ctn"><div class="sh"><span class="slb">' + I('eye') + ' How SOCIRIS Sees Each Sector</span><h2>The IRIS <span class="gt">Advantage</span></h2></div>' +
      '<div class="cg2">' +
      '<div class="cd fi hover-lift"><div class="ci c1">' + I('landmark') + '</div><h3>Government: SOC Vigilance</h3><p>Like a SOC that never sleeps, SOCIRIS provides 24/7 autonomous monitoring with air-gapped deployment. The IRIS focuses on what matters — insider threats, perimeter breaches, classified data movement — adapting sensitivity to clearance levels.</p></div>' +
      '<div class="cd fi hover-lift"><div class="ci c4">' + I('heart-pulse') + '</div><h3>Healthcare: Adaptive Focus</h3><p>The IRIS adapts like the eye in different lighting — high sensitivity in pharmacy zones, relaxed monitoring in public areas. HIPAA-aware workflows ensure patient privacy while maintaining security.</p></div>' +
      '<div class="cd fi hover-lift"><div class="ci c2">' + I('graduation-cap') + '</div><h3>Education: Clear Vision</h3><p>SOCIRIS brings clarity to campus chaos — face recognition attendance eliminates manual tracking, behavior analysis identifies bullying patterns, and the SOC monitors all entry points simultaneously.</p></div>' +
      '<div class="cd fi hover-lift"><div class="ci c5">' + I('factory') + '</div><h3>Industrial: Environmental Awareness</h3><p>Like the iris adjusting to harsh conditions, SOCIRIS adapts to industrial environments — GPS asset tracking, worker safety monitoring, IoT sensor fusion, and perimeter protection in all weather.</p></div>' +
      '</div></div></section>' +

      '<section class="sec sec-alt"><div class="ctn"><div class="sh"><span class="slb">' + I('award') + ' Key Benefits</span><h2>Why Organizations Choose <span class="gt">SOCIRIS</span></h2></div><div class="cg3">' +
      '<div class="cd fi"><div class="ci c4">' + I('trending-down') + '</div><h3>60% Cost Reduction</h3><p>Cloud-native architecture and open-source components deliver enterprise security at a fraction of traditional costs.</p></div>' +
      '<div class="cd fi"><div class="ci c2">' + I('clock') + '</div><h3>24/7 Autonomous Monitoring</h3><p>AI cascade with CD/CR loop provides continuous surveillance with HITL gates for verified response.</p></div>' +
      '<div class="cd fi"><div class="ci c4">' + I('shield-check') + '</div><h3>Enterprise Compliance</h3><p>SOC 2, ISO 27001, GDPR compliance built-in with automated DSAR workflows and evidence collection.</p></div>' +
      '<div class="cd fi"><div class="ci c1">' + I('zap') + '</div><h3>Sub-30s Response</h3><p>Automated SOAR playbooks with HITL gates for rapid, verified threat containment.</p></div>' +
      '<div class="cd fi"><div class="ci c3">' + I('bar-chart-3') + '</div><h3>Scalable Multi-Tenant</h3><p>Schema-per-tenant isolation with 5-role RBAC. White-label for MSSPs.</p></div>' +
      '<div class="cd fi"><div class="ci c5">' + I('puzzle') + '</div><h3>Integration Hub</h3><p>67 catalogued integrations with live health checks, plus community detection rules, signed webhooks, and GraphQL API.</p></div>' +
      '</div></div></section>' +

      cta('Ready to Transform Your Security?', 'Join organizations across every sector in securing operations with SOCIRIS.', 'Live Demo', '#/demo', 'Contact Sales', '#/contact');
    },
    init: function() { SOCIRIS.demo.destroy(); SOCIRIS.demo.counters(); }
  };
   SOCIRIS.pages.technology = {
    title: 'Technology — SOCIRIS Architecture & AI Engine',
    desc: 'Explore SOCIRIS technology: modular AI engine, event-driven plugin architecture, OSINT fusion pipeline, and multi-tenant enterprise platform.',
    render: function() {
      return ph('Technology', 'Technology <span class="gt">Architecture</span>', 'The Engine Behind Intelligent Security') +

      '<section class="sec"><div class="ctn"><div class="sh"><span class="slb">' + I('server') + ' Architecture</span><h2>Platform <span class="gt">Overview</span></h2><p class="ss">25+ containerized microservices across three network tiers</p></div><div class="cg4">' +
      '<div class="cd fi" style="text-align:center"><div class="gt" style="font-size:2.5rem;font-weight:800;display:block" data-count="6" data-suffix="">0</div><h3>Evolutionary Phases</h3><p>Foundation to ecosystem</p></div>' +
      '<div class="cd fi" style="text-align:center"><div class="gt2" style="font-size:2.5rem;font-weight:800;display:block" data-count="25" data-suffix="+">0</div><h3>Microservices</h3><p>Containerized across 3 tiers</p></div>' +
      '<div class="cd fi" style="text-align:center"><div class="gt" style="font-size:2.5rem;font-weight:800;display:block" data-count="5" data-suffix="">0</div><h3>AI Models</h3><p>Weighted ensemble cascade</p></div>' +
      '<div class="cd fi" style="text-align:center"><div class="gt2" style="font-size:2.5rem;font-weight:800;display:block" data-count="14" data-suffix="">0</div><h3>Prometheus Metrics</h3><p>Real-time monitoring</p></div>' +
      '</div></div></section>' +

      '<section class="sec sec-alt"><div class="ctn"><div class="sh"><span class="slb">' + I('layers') + ' 38-Service Stack</span><h2>Full Architecture <span class="gt">Diagram</span></h2><p class="ss">Three Docker network tiers with monitoring and observability</p></div>' +
      viz.architectureDiagram() +
      '</div></section>' +

      '<section class="sec"><div class="ctn"><div class="sh"><span class="slb">' + I('workflow') + ' Data Pipeline</span><h2>End-to-End <span class="gt">Data Flow</span></h2><p class="ss">From data ingestion to automated response — the complete event-driven pipeline</p></div>' +
      viz.dataFlowDiagram() +
      '</div></section>' +

      '<section class="sec sec-alt"><div class="ctn"><div class="sh"><span class="slb">' + I('monitor') + ' Screen Gallery</span><h2>What You\'d <span class="gt">Actually See</span></h2><p class="ss">Grounded in the repo\'s code — every screen renders from real components and demo data</p></div>' +

      '<div style="margin-bottom:2.5rem">' +
        '<div class="sh"><span class="slb">' + I('layout-dashboard') + ' Unified Console</span><h3>The SOCIRIS Situation Room</h3><p class="ss">Gen1 (:8080) was the static multi-page dashboard. Gen2 (:3002) evolved it into a single Situation Room with live MapLibre map, asset tracking, AI cascade pipeline, SOAR playbooks, MITRE coverage, compliance, and system health — all in one view.</p></div>' +
        viz.gen2SituationRoom() +
      '</div>' +

      '<div style="margin-bottom:2.5rem">' +
        '<div class="sh"><span class="slb">' + I('layers') + ' Gen1 Panels</span><h3>Legacy Console <span class="gt">(:8080)</span></h3><p class="ss">The Chart.js-powered multi-page dashboard — still running alongside the Situation Room, provides dense detailed views for HIDS, AI models, UEBA, threat intel, SOAR, and network topology.</p></div>' +
        '<div class="viz-gallery">' +
          viz.gen1Dashboard() +
          viz.gen1HIDS() +
        '</div>' +
      '</div>' +

      '<div style="margin-bottom:2.5rem">' +
        '<div class="viz-gallery">' +
          viz.gen1AI() +
          viz.gen1UEBA() +
        '</div>' +
      '</div>' +

      '<div style="margin-bottom:2.5rem">' +
        '<div class="viz-gallery">' +
          viz.gen1ThreatIntel() +
          viz.gen1SOAR() +
        '</div>' +
      '</div>' +

      '<div style="margin-bottom:2.5rem">' +
        viz.gen1NetScan() +
      '</div>' +

      '<div style="margin-bottom:2.5rem">' +
        '<div class="sh"><span class="slb">' + I('server') + ' Gen2 Console Panels</span><h3>Third-Party Dashboards <span class="gt">(:3002 Stack)</span></h3><p class="ss">Every open-source tool in the SOCIRIS stack — branded, integrated, and accessible from the Situation Room. Wazuh for HIDS, Grafana for metrics, Traccar for GPS, Shuffle for SOAR, TheHive for cases, MISP for threat intel, Keycloak for identity, Cortex for enrichment.</p></div>' +
        '<div class="viz-gallery">' +
          viz.gen2Wazuh() +
          viz.gen2Grafana() +
        '</div>' +
      '</div>' +

      '<div style="margin-bottom:2.5rem">' +
        '<div class="viz-gallery">' +
          viz.gen2Traccar() +
          viz.gen2Shuffle() +
        '</div>' +
      '</div>' +

      '<div style="margin-bottom:2.5rem">' +
        '<div class="viz-gallery">' +
          viz.gen2TheHive() +
          viz.gen2Cortex() +
        '</div>' +
      '</div>' +

      '<div style="margin-bottom:2.5rem">' +
        '<div class="viz-gallery">' +
          viz.gen2MISP() +
          viz.gen2Keycloak() +
        '</div>' +
      '</div>' +

      '<div style="margin-bottom:2.5rem">' +
        '<div class="sh"><span class="slb">' + I('gauge') + ' Infrastructure & Observability</span><h3>Monitoring, Logging, Containers, Cache</h3><p class="ss">The backbone services that keep the SOCIRIS platform observable and performant — Prometheus scrapes everything, Loki aggregates logs, Portainer manages containers, Redis caches AI responses, MLflow tracks model experiments, Ollama runs local LLMs, NetBox manages IPAM, and Nginx routes it all.</p></div>' +
        '<div class="viz-gallery">' +
          viz.gen2Prometheus() +
          viz.gen2Loki() +
        '</div>' +
      '</div>' +

      '<div style="margin-bottom:2.5rem">' +
        '<div class="viz-gallery">' +
          viz.gen2Portainer() +
          viz.gen2Redis() +
        '</div>' +
      '</div>' +

      '<div style="margin-bottom:2.5rem">' +
        '<div class="viz-gallery">' +
          viz.gen2Ollama() +
          viz.gen2MLflow() +
        '</div>' +
      '</div>' +

      '<div style="margin-bottom:2.5rem">' +
        '<div class="viz-gallery">' +
          viz.gen2NetBox() +
          viz.gen2Nginx() +
        '</div>' +
      '</div>' +

      '</div></section>' +

      '<section class="sec"><div class="ctn"><div class="sh"><span class="slb">' + I('puzzle') + ' Interactive Simulations</span><h2>Try It <span class="gt">Yourself</span></h2><p class="ss">These simulations run entirely in your browser — step through the AI cascade, explore the network, build a playbook, or use the CLI</p></div>' +

      '<div style="margin-bottom:2rem">' +
        '<div class="sh"><span class="slb">' + I('activity') + ' Sim 1</span><h3>AI Cascade <span class="gt">Simulator</span></h3><p class="ss">Step through the full detection pipeline — from alert ingestion to automated response. Click "Run Simulation" then "Next Alert" to cycle through different threat types.</p></div>' +
        '<div id="sim-cascade"></div>' +
      '</div>' +

      '<div style="margin-bottom:2rem">' +
        '<div class="sh"><span class="slb">' + I('terminal') + ' Sim 2</span><h3>CLI <span class="gt">Terminal</span></h3><p class="ss">Browse pre-recorded CLI sessions — health checks, threat queries, investigation cascade, context graph, and SOAR playbooks. Use arrows to navigate.</p></div>' +
        '<div id="sim-terminal"></div>' +
      '</div>' +

      '<div class="viz-gallery" style="margin-bottom:2rem">' +
        '<div><div class="sh"><span class="slb">' + I('network') + ' Sim 3</span><h3>Network <span class="gt">Topology</span></h3><p class="ss">Click any node to inspect — live status, connections, alerts, and details.</p></div><div id="sim-topo"></div></div>' +
        '<div><div class="sh"><span class="slb">' + I('globe') + ' Sim 4</span><h3>Threat <span class="gt">Map</span></h3><p class="ss">Hover or click threat markers to view intelligence details.</p></div><div id="sim-threatmap"></div></div>' +
      '</div>' +

      '<div style="margin-bottom:2rem">' +
        '<div class="sh"><span class="slb">' + I('workflow') + ' Sim 5</span><h3>SOAR Playbook <span class="gt">Builder</span></h3><p class="ss">Select a playbook, toggle steps on/off, then execute to see the live log output.</p></div>' +
        '<div id="sim-soar"></div>' +
      '</div>' +

      '<div style="margin-bottom:2rem">' +
        '<div class="sh"><span class="slb">' + I('server') + ' Sim 6</span><h3>Architecture <span class="gt">Explorer</span></h3><p class="ss">Click any service across the three tiers to expand its technology stack and description.</p></div>' +
        '<div id="sim-arch"></div>' +
      '</div>' +

      '</div></section>' +

      '<section class="sec sec-alt"><div class="ctn"><div class="sh"><span class="slb">' + I('puzzle') + ' Third-Party Consoles</span><h2>Bundled <span class="gt">Web Apps</span></h2><p class="ss">Each service ships with its own full web console — all started by the Docker Compose stack</p></div>' +
      '<div class="viz-gallery">' +
        viz.grafanaMock() +
        viz.wazuhMock() +
        viz.shuffleMock() +
        viz.traccarMock() +
      '</div>' +
      '<div style="margin-top:1.5rem">' +
        viz.apiEngineMock() +
      '</div>' +
      '</div></section>' +

      '<section class="sec sec-alt"><div class="ctn"><div class="sh"><span class="slb">' + I('git-branch') + ' Evolution</span><h2>Six Phases of <span class="gt">Evolution</span></h2><p class="ss">From foundation to ecosystem — a complete security intelligence platform</p></div><div style="display:grid;gap:1.5rem">' +
      pc('p0', 'Phase 0 — Foundation', 'Modular AI engine (core/routers, models, schemas), Next.js 16 dashboard with MapLibre + CesiumJS, Keycloak SSO, Vault secrets management, event-driven plugin architecture (EventBus + 4 plugins), Alembic migrations, WebSocket bridge, resource ID scheme.', 'ai-engine', 'FastAPI', 'SQLAlchemy', 'Alembic', 'EventBus', 'Next.js', 'Keycloak', 'Vault') +
      pc('p1', 'Phase 1 — Context Graph + CD/CR', 'InvestigationEngine with TriageModel + DeepAnalysisModel (Ollama + heuristic fallback), Security Context Graph, ContextLookupService, DetectionCompressionEngine, ShadowModeTracker, HITL Verification Gate, Federated Query Layer (Wazuh + MISP + OpenSearch).', 'context-graph', 'CD/CR', 'HITL Gate', 'shadow-mode', 'federated-query', 'MITRE ATT&CK', 'Prometheus') +
      pc('p2', 'Phase 2 — OSINT Intelligence Fusion', 'OSINT Collection Pipeline (priority sources, caching, fallback), 16+ geospatial layers (flights, maritime, seismic, fires, space weather, conflict zones, BGP), RECON Toolkit (port scan, DNS, SSL, JWT, GraphQL), 8-agent AI swarm, absence-as-signal detector, messaging-to-agent interface (6 channels).', 'OSINT', 'geospatial', 'RECON', 'AI swarm', 'absence-detect', 'messaging', 'Telegram', 'Slack') +
      pc('p3', 'Phase 3 — Enterprise Platform', 'Multi-tenancy (schema-per-tenant, 5 RBAC roles, 3 plans), Compliance (SOC 2, ISO 27001, GDPR with DSAR), Data Platform (SchemaRegistry, DataCatalog, DataLineageTracker), HA/DR (BackupService, HealthMonitor), Edge Sensors + AutoScaler, Air-Gapped deployment config.', 'multi-tenant', 'RBAC', 'SOC 2', 'ISO 27001', 'GDPR', 'auto-scaler', 'air-gapped') +
      pc('p4', 'Phase 4 — Intelligence Products', 'Investigation reports (evidence chains, MITRE mapping, similar incidents, Markdown + HTML export), Executive Dashboard (MTTR trend, TTA p95, alert coverage, ROI calculator), Analyst Upskilling Engine (investigation replay, 5 training scenarios, skill gap analysis), Threat Intel Reports (weekly, CVE, geopolitical).', 'reports', 'MITRE', 'executive', 'upskilling', 'threat-actor', 'geopolitical', 'ROI') +
      pc('p5', 'Phase 5 — Ecosystem + Community', 'Integration Hub (67 catalogued tools with live reachability), Webhook engine (HMAC-signed over exact bytes, 7 channels, verified inbound intake), JIT privileged access, GraphQL API (11 types, 13 queries, 6 mutations, 3 subscriptions), Community Hub (5 default detection rules with voting, OSINT feed registry).', 'marketplace', 'webhooks', 'GraphQL', 'community', '67-tools', 'detection-rules') +
      '</div></div></section>' +

      '<section class="sec"><div class="ctn"><div class="sh"><span class="slb">' + I('brain') + ' AI Ensemble</span><h2>The <span class="gt">Detection Engine</span></h2><p class="ss">Five models working together with cascade architecture</p></div>' +
      '<div class="cg5">' +
      '<div class="cd fi" style="text-align:center"><div style="font-size:2rem;font-weight:800;color:var(--pri-l)">30%</div><h3>LSTM</h3><p>Sequential pattern detection for time-series threat data</p></div>' +
      '<div class="cd fi" style="text-align:center"><div style="font-size:2rem;font-weight:800;color:var(--sec)">20%</div><h3>One-Class SVM</h3><p>Anomaly detection for network behavior outliers</p></div>' +
      '<div class="cd fi" style="text-align:center"><div style="font-size:2rem;font-weight:800;color:var(--acc)">20%</div><h3>Isolation Forest</h3><p>Unsupervised anomaly isolation for unknown threats</p></div>' +
      '<div class="cd fi" style="text-align:center"><div style="font-size:2rem;font-weight:800;color:var(--ok)">15%</div><h3>UEBA</h3><p>User & entity behavior analytics for insider threats</p></div>' +
      '<div class="cd fi" style="text-align:center"><div style="font-size:2rem;font-weight:800;color:var(--wr)">15%</div><h3>Threat Intel</h3><p>IoC matching from MISP, CISA KEV, NVD CVE feeds</p></div>' +
      '</div></div></section>' +

      '<section class="sec sec-alt"><div class="ctn"><div class="sh"><span class="slb">' + I('database') + ' Tech Stack</span><h2>Core <span class="gt">Technologies</span></h2></div><div class="cg4">' +
      '<div class="cd fi"><div class="ci c1">' + I('cpu') + '</div><h3>AI/ML</h3><p>FastAPI, TensorFlow, scikit-learn, Ollama (Qwen3 1.7b + 30b MoE), FaceNet, MTCNN, ensemble cascade</p></div>' +
      '<div class="cd fi"><div class="ci c2">' + I('database') + '</div><h3>Data</h3><p>PostgreSQL 15 + Apache AGE, Redis 7, OpenSearch 2.11, Neo4j, SQLAlchemy, Alembic, PostGIS, Patroni HA</p></div>' +
      '<div class="cd fi"><div class="ci c3">' + I('container') + '</div><h3>Infrastructure</h3><p>Docker Compose, 3 network tiers, Prometheus, Grafana, Loki, Kafka/NATS, K8s/Helm, KEDA autoscaling</p></div>' +
      '<div class="cd fi"><div class="ci c4">' + I('shield') + '</div><h3>Security</h3><p>Keycloak SSO/SAML/OIDC, HashiCorp Vault, Wazuh HIDS, MISP threat intel, TheHive + Cortex SOAR</p></div>' +
      '<div class="cd fi"><div class="ci c5">' + I('code') + '</div><h3>Frontend</h3><p>Next.js 16, Turbopack, Ant Design/MUI, ECharts, MapLibre GL, CesiumJS 3D globe, React TypeScript</p></div>' +
      '<div class="cd fi"><div class="ci c6">' + I('radio') + '</div><h3>Communication</h3><p>Kafka event streaming, WebSocket bridge, 6-channel messaging (Web, Slack, Telegram, Email, WhatsApp, SMS)</p></div>' +
      '<div class="cd fi"><div class="ci c7">' + I('scan') + '</div><h3>OSINT</h3><p>OpenSky ADS-B, AIS maritime, USGS seismic, NASA FIRMS, NOAA SWPC, N2YO satellite, BGP monitoring</p></div>' +
      '<div class="cd fi"><div class="ci c8">' + I('test-tubes') + '</div><h3>Quality</h3><p>GitHub Actions CI/CD, ruff + mypy + eslint, testcontainers-python, Trivy + Bandit scans, pre-commit hooks</p></div>' +
      '</div></div></section>' +

      '<section class="sec"><div class="ctn"><div class="sh"><span class="slb">' + I('code') + ' Architecture in Code</span><h2>The AI Cascade <span class="gt">Pipeline</span></h2></div>' +
      codeBlock('python', [
        '<span class="code-comment"># SOCIRIS AI Cascade — Detection Pipeline</span>',
        'class InvestigationEngine:',
        '    def investigate(self, alert):',
        '        <span class="code-comment"># Step 1: Context Graph Lookup</span>',
        '        context = self.graph.lookup(',
        '            asset=alert.asset,',
        '            depth=3  <span class="code-comment"># blast radius, owner, SOPs</span>',
        '        )',
        '',
        '        <span class="code-comment"># Step 2: Lightweight Triage (~100ms)</span>',
        '        triage = self.triage_model.predict(',
        '            alert, context',
        '        )',
        '        if triage.confidence &lt; 0.3:',
        '            return Verdict.BENIGN',
        '',
        '        <span class="code-comment"># Step 3: Deep Analysis (Ollama Qwen3)</span>',
        '        analysis = self.deep_model.analyze(',
        '            alert, context, triage',
        '        )',
        '',
        '        <span class="code-comment"># Step 4: HITL Verification Gate</span>',
        '        if analysis.confidence &gt; 0.95:',
        '            self.soar.execute(analysis.playbook)',
        '        elif analysis.confidence &gt; 0.70:',
        '            self.notify_analyst(analysis)',
        '        else:',
        '            self.request_data(analysis)',
      ]) +
      '</div></section>' +

      '<section class="sec sec-alt"><div class="ctn"><div class="sh"><span class="slb">' + I('network') + ' Integration Map</span><h2>67 Catalogued <span class="gt">Integrations</span></h2></div>' +
      '<div class="cg4">' +
      '<div class="cd fi" style="text-align:center;padding:1.25rem"><h4 style="margin-bottom:.25rem">Splunk</h4><p style="margin:0;font-size:.75rem;color:var(--tm)">SIEM Forwarding</p></div>' +
      '<div class="cd fi" style="text-align:center;padding:1.25rem"><h4 style="margin-bottom:.25rem">CrowdStrike</h4><p style="margin:0;font-size:.75rem;color:var(--tm)">EDR Integration</p></div>' +
      '<div class="cd fi" style="text-align:center;padding:1.25rem"><h4 style="margin-bottom:.25rem">Palo Alto</h4><p style="margin:0;font-size:.75rem;color:var(--tm)">Firewall Automation</p></div>' +
      '<div class="cd fi" style="text-align:center;padding:1.25rem"><h4 style="margin-bottom:.25rem">Azure Sentinel</h4><p style="margin:0;font-size:.75rem;color:var(--tm)">Cloud SIEM</p></div>' +
      '<div class="cd fi" style="text-align:center;padding:1.25rem"><h4 style="margin-bottom:.25rem">Fortinet</h4><p style="margin:0;font-size:.75rem;color:var(--tm)">Network Security</p></div>' +
      '<div class="cd fi" style="text-align:center;padding:1.25rem"><h4 style="margin-bottom:.25rem">Slack</h4><p style="margin:0;font-size:.75rem;color:var(--tm)">Alert Notifications</p></div>' +
      '<div class="cd fi" style="text-align:center;padding:1.25rem"><h4 style="margin-bottom:.25rem">PagerDuty</h4><p style="margin:0;font-size:.75rem;color:var(--tm)">Incident Escalation</p></div>' +
      '<div class="cd fi" style="text-align:center;padding:1.25rem"><h4 style="margin-bottom:.25rem">Jira</h4><p style="margin:0;font-size:.75rem;color:var(--tm)">Ticket Management</p></div>' +
      '<div class="cd fi" style="text-align:center;padding:1.25rem"><h4 style="margin-bottom:.25rem">VirusTotal</h4><p style="margin:0;font-size:.75rem;color:var(--tm)">Malware Analysis</p></div>' +
      '<div class="cd fi" style="text-align:center;padding:1.25rem"><h4 style="margin-bottom:.25rem">Telegram</h4><p style="margin:0;font-size:.75rem;color:var(--tm)">Agent Interface</p></div>' +
      '<div class="cd fi" style="text-align:center;padding:1.25rem"><h4 style="margin-bottom:.25rem">WhatsApp</h4><p style="margin:0;font-size:.75rem;color:var(--tm)">Agent Interface</p></div>' +
      '<div class="cd fi" style="text-align:center;padding:1.25rem"><h4 style="margin-bottom:.25rem">Nuclei</h4><p style="margin:0;font-size:.75rem;color:var(--tm)">Vuln Scanning</p></div>' +
      '<div class="cd fi" style="text-align:center;padding:1.25rem"><h4 style="margin-bottom:.25rem">OpenSanctions</h4><p style="margin:0;font-size:.75rem;color:var(--tm)">OFAC SDN Screening</p></div>' +
      '</div></div></section>' +

      cta('See the Technology in Action', 'Request a live demo of the SOCIRIS platform.', 'Live Demo', '#/demo', 'Contact Us', '#/contact');
    },
    init: function() {
      SOCIRIS.demo.destroy();
      SOCIRIS.sim.destroy();
      SOCIRIS.demo.counters();
      SOCIRIS.sim.cascade('sim-cascade');
      SOCIRIS.sim.terminal('sim-terminal');
      SOCIRIS.sim.networkTopo('sim-topo');
      SOCIRIS.sim.threatMap('sim-threatmap');
      SOCIRIS.sim.soarBuilder('sim-soar');
      SOCIRIS.sim.archExplorer('sim-arch');
    }
  };
  SOCIRIS.pages.contact = {
    title: 'Contact SOCIRIS — Get in Touch',
    desc: 'Contact the SOCIRIS team for demos, partnerships, or security consulting inquiries.',
    render: function() {
      return ph('Contact', 'Get in <span class="gt">Touch</span>', 'We\'d love to hear from you') +

      '<section class="sec"><div class="ctn"><div class="ctg"><div class="cim">' +
      '<div class="cmt"><div class="ci c1" style="min-width:40px;width:40px;height:40px;margin:0;border-radius:.75rem">' + I('mail') + '</div><div><h4 style="margin-bottom:.25rem">Email</h4><p style="margin:0;font-size:.9375rem"><a href="mailto:info@sociris.com" style="color:var(--pri-l)">info@sociris.com</a></p></div></div>' +
      '<div class="cmt"><div class="ci c2" style="min-width:40px;width:40px;height:40px;margin:0;border-radius:.75rem">' + I('map-pin') + '</div><div><h4 style="margin-bottom:.25rem">Location</h4><p style="margin:0;font-size:.9375rem">Karachi, Pakistan</p></div></div>' +
      '<div class="cmt"><div class="ci c3" style="min-width:40px;width:40px;height:40px;margin:0;border-radius:.75rem">' + I('linkedin') + '</div><div><h4 style="margin-bottom:.25rem">LinkedIn</h4><p style="margin:0;font-size:.9375rem"><a href="https://www.linkedin.com/company/sociris/" target="_blank" style="color:var(--pri-l)">/company/sociris</a></p></div></div>' +
      '<div class="cmt"><div class="ci c4" style="min-width:40px;width:40px;height:40px;margin:0;border-radius:.75rem">' + I('github') + '</div><div><h4 style="margin-bottom:.25rem">GitHub</h4><p style="margin:0;font-size:.9375rem"><a href="https://github.com/SOCIRIS" target="_blank" style="color:var(--pri-l)">github.com/SOCIRIS</a></p></div></div>' +
      '</div><div class="cfm"><h3 style="margin-bottom:1.5rem">Send a Message</h3>' +
      '<div class="fr"><div class="fg"><label>First Name</label><input type="text" placeholder="John"></div><div class="fg"><label>Last Name</label><input type="text" placeholder="Doe"></div></div>' +
      '<div class="fr"><div class="fg"><label>Email</label><input type="email" placeholder="john@example.com"></div><div class="fg"><label>Organization</label><input type="text" placeholder="Acme Corp"></div></div>' +
      '<div class="fg"><label>Subject</label><select><option>Request a Demo</option><option>Partnership Inquiry</option><option>Security Consulting</option><option>General Inquiry</option></select></div>' +
      '<div class="fg"><label>Message</label><textarea placeholder="Tell us about your security needs..."></textarea></div>' +
      '<button class="btn bp" style="width:100%;border-radius:.5rem" onclick="SOCIRIS.contactSubmit(this)">Send Message</button>' +
      '</div></div></div></section>' +

      '<section class="sec sec-alt"><div class="ctn"><div class="sh"><span class="slb">' + I('help-circle') + ' FAQ</span><h2>Frequently Asked <span class="gt">Questions</span></h2></div><div style="max-width:720px;margin:0 auto">' +
      faq('What is SOCIRIS?', 'SOCIRIS is an AI-powered autonomous security intelligence platform that combines context-driven threat detection, OSINT intelligence fusion, and automated incident response in a multi-tenant enterprise platform deployable as SaaS, self-hosted, or air-gapped. The name combines SOC (Security Operations Center) and IRIS (the eye\'s adaptive aperture).') +
      faq('What does the name SOCIRIS mean?', 'SOCIRIS has a dual meaning: SOC = Security Operations Center (the nerve center of cyber defense), and IRIS = the part of the eye that controls light and focus — it adapts, brings clarity, and determines what we see. The full acronym is Security Operations Center — Intelligent Response & Intrusion Surveillance. There\'s also a connection to Osiris, the Egyptian deity of protection and judgment.') +
      faq('How does the AI detection engine work?', 'SOCIRIS uses an AI cascade: a lightweight triage model filters ~70% of noise in <100ms, then a heavy analysis model (Ollama Qwen3) performs deep investigation. The ensemble combines LSTM (30%), One-Class SVM (20%), Isolation Forest (20%), UEBA (15%), and Threat Intel (15%).') +
      faq('What is the Security Context Graph?', 'The Context Graph is a persistent knowledge graph (Neo4j or PostgreSQL + Apache AGE) that enriches every alert with asset topology, ownership, blast radius, SOPs, investigation history, behavioral baselines, and temporal context. It uses a CD/CR closed loop to continuously improve detection quality.') +
      faq('Can SOCIRIS integrate with existing security tools?', 'Yes. SOCIRIS catalogues 67 integrations — Wazuh, Shuffle, TheHive, Cortex, MISP, Splunk, CrowdStrike, Azure Sentinel, Trivy, Nuclei, Prowler, VirusTotal, AbuseIPDB, Slack, PagerDuty, Teams, Jira and more — each with a live health check from the setup doctor, and the event-driven plugin architecture plus signed inbound webhooks let you add your own. The event-driven plugin architecture makes new integrations ~60 lines of code. GraphQL API and webhooks available.') +
      faq('Is SOCIRIS suitable for small organizations?', 'Absolutely. SOCIRIS supports multi-tenant deployment with flexible pricing, making enterprise-grade security intelligence accessible to organizations of any size. Deploy as SaaS (zero infrastructure), self-hosted (Docker Compose), or air-gapped.') +
      faq('What compliance standards does SOCIRIS support?', 'Nine frameworks ship built in — SOC 2 (27 controls), ISO 27001:2022 (23), NIST CSF 2.0, NIST SP 800-53, PCI DSS v4.0, HIPAA, CIS Controls v8, CMMC 2.0 and FedRAMP — 133 controls in total, each mapped to the evidence your live integrations produce, so the compliance dashboard shows real coverage and gaps rather than a static checklist. GDPR is covered too: automated DSAR workflows, right-to-erasure, data classification and retention policies.') +
      faq('How does the HITL verification gate work?', 'The Human-in-the-Loop gate ensures no auto-response executes without proper oversight: confidence >95% auto-executes (configurable per playbook), 70-95% requires one-click analyst approval, <70% presents as "need more data" with specific questions.') +
      faq('What is the CD/CR closed loop?', 'Continuous Detection/Continuous Response transforms the linear pipeline into a self-improving loop: alert → context lookup → AI investigation → HITL verification → response execution → outcome recorded → pattern detection → new rule auto-generated → shadow mode validation → promoted to active detection.') +
      '</div></div></section>' +

      '<section class="sec"><div class="ctn"><div class="sh"><span class="slb">' + I('clock') + ' Response Times</span><h2>We\'re Here When You <span class="gt">Need Us</span></h2></div>' +
      '<div class="cg3">' +
      '<div class="cd fi" style="text-align:center"><div class="ci c4">' + I('zap') + '</div><h3>Demo Requests</h3><p style="font-size:1.5rem;font-weight:700;color:var(--ok)">< 24 hours</p><p>We\'ll schedule your personalized demo within one business day.</p></div>' +
      '<div class="cd fi" style="text-align:center"><div class="ci c5">' + I('headphones') + '</div><h3>Support</h3><p style="font-size:1.5rem;font-weight:700;color:var(--wr)">4 hours</p><p>Professional and Enterprise plans get priority response.</p></div>' +
      '<div class="cd fi" style="text-align:center"><div class="ci c6">' + I('shield-alert') + '</div><h3>Security Incidents</h3><p style="font-size:1.5rem;font-weight:700;color:var(--er)">< 1 hour</p><p>Critical security incidents get immediate attention from our team.</p></div>' +
      '</div></div></section>' +

      cta('Ready to Get Started?', 'Request a personalized demo of the SOCIRIS platform.', 'Request Demo', 'https://www.linkedin.com/company/sociris/', 'Send Email', 'mailto:info@sociris.com');
    }
  };
  SOCIRIS.pages.pricing = {
    title: 'Pricing — SOCIRIS Security Intelligence Plans',
    desc: 'Choose the right SOCIRIS plan for your organization — Starter, Professional, and Enterprise tiers with flexible deployment.',
    render: function() {
      return ph('Pricing', 'Simple, Transparent <span class="gt">Pricing</span>', 'Enterprise-grade security intelligence for organizations of every size') +

      '<section class="sec"><div class="ctn"><div class="pricing-grid">' +
      pricingCard('Starter', '$499', '/month', 'For small teams getting started with intelligent security', [
        'Up to 5 data sources',
        'Basic AI threat detection (ensemble)',
        'Security Context Graph (PostgreSQL)',
        '3 SOAR playbooks',
        'Email + Slack notifications',
        'Standard dashboard & reporting',
        'Community support',
        'SaaS deployment'
      ], false) +
      pricingCard('Professional', '$1,499', '/month', 'For growing organizations requiring advanced intelligence', [
        'Up to 25 data sources',
        'Full AI cascade (triage → deep → HITL)',
        'Context Graph + Federated Queries',
        '5 SOAR playbooks + custom builder',
        '6-channel messaging (all platforms)',
        'OSINT fusion (16+ layers)',
        'Investigation & forensics suite',
        'Analyst upskilling engine',
        'SOC 2 compliance reporting',
        'Priority support (< 4h response)',
        'SaaS + Self-hosted deployment'
      ], true) +
      pricingCard('Enterprise', 'Custom', '', 'For organizations requiring maximum control and compliance', [
        'Unlimited data sources',
        'Full AI cascade + custom models',
        'Context Graph (Neo4j or AGE)',
        'Unlimited SOAR playbooks',
        '6-channel + custom integrations',
        'Full OSINT suite + RECON toolkit',
        'White-label branding (MSSP)',
        'Multi-tenancy (schema-per-tenant)',
        'SOC 2 + ISO 27001 + GDPR engines',
        'Air-gapped + Edge sensor deployment',
        'Dedicated success manager',
        'Custom SLA (< 1h critical response)'
      ], false) +
      '</div></div></section>' +

      '<section class="sec sec-alt"><div class="ctn"><div class="sh"><span class="slb">' + I('award') + ' Trusted</span><h2>Trusted by Security Teams <span class="gt">Worldwide</span></h2></div>' +
      '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:1.5rem;margin-bottom:3rem">' +
      trustBadge('shield-check', 'SOC 2 Type II') +
      trustBadge('lock', 'ISO 27001') +
      trustBadge('file-check', 'GDPR Ready') +
      trustBadge('server', 'Air-Gapped Capable') +
      trustBadge('globe', 'Multi-Region') +
      '</div>' +
      '<div class="cg3">' +
      testimonial('SOCIRIS transformed our security operations. The AI cascade catches threats our legacy SIEM missed entirely. We went from 277-day detection time to under 30 seconds. The Context Graph is a game-changer — it remembers everything.', 'Ahmed K.', 'CISO, National Ministry of Defense', I('landmark')) +
      testimonial('As a university, we needed affordable security that scales. SOCIRIS gave us face recognition attendance, campus monitoring, and exam integrity — all in one platform. The Starter plan pays for itself in prevented incidents.', 'Dr. Sarah M.', 'VP Technology, Metro University', I('graduation-cap')) +
      testimonial('The IRIS concept resonates deeply — SOCIRIS adapts to our environment like the human eye. The OSINT fusion reveals threats we never knew existed. Our analysts went from overwhelmed to empowered in weeks.', 'James R.', 'Security Director, Pacific Healthcare', I('heart-pulse')) +
      '</div></div></section>' +

      '<section class="sec"><div class="ctn"><div class="sh"><span class="slb">' + I('help-circle') + ' FAQ</span><h2>Pricing <span class="gt">Questions</span></h2></div><div style="max-width:720px;margin:0 auto">' +
      faq('Can I switch plans later?', 'Yes. Upgrade or downgrade at any time. When upgrading, new features activate immediately. When downgrading, changes take effect at the next billing cycle.') +
      faq('Is there a free trial?', 'We offer a 14-day free trial of the Professional plan with full feature access. No credit card required. Contact us to get started.') +
      faq('What deployment options are available?', 'Starter: SaaS only. Professional: SaaS or self-hosted (Docker Compose / K8s). Enterprise: All deployment models including air-gapped and edge sensors.') +
      faq('Are there discounts for annual billing?', 'Yes. Annual billing saves 20% compared to monthly. Non-profit and educational institution discounts available — contact us.') +
      faq('What kind of support is included?', 'Starter: Community support + docs. Professional: Priority email/chat (< 4h response). Enterprise: Dedicated success manager, phone support, custom SLAs, and on-site deployment assistance.') +
      faq('Can I use SOCIRIS for multiple organizations?', 'Professional supports multi-site within one organization. Enterprise adds full multi-tenancy with schema-per-tenant isolation, white-label branding, and data residency controls — perfect for MSSPs.') +
      '</div></div></section>' +

      '<section class="sec sec-alt"><div class="ctn"><div class="sh"><span class="slb">' + I('git-compare') + ' Compare Plans</span><h2>Feature <span class="gt">Comparison</span></h2></div>' +
      '<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:.875rem">' +
      '<thead><tr style="border-bottom:2px solid var(--bd)"><th style="text-align:left;padding:1rem">Feature</th><th style="text-align:center;padding:1rem">Starter</th><th style="text-align:center;padding:1rem;color:var(--pri-l)">Professional</th><th style="text-align:center;padding:1rem">Enterprise</th></tr></thead>' +
      '<tbody>' +
      '<tr style="border-bottom:1px solid var(--bd)"><td style="padding:.75rem 1rem">' + I('database') + ' Data Sources</td><td style="text-align:center;padding:.75rem">5</td><td style="text-align:center;padding:.75rem;color:var(--pri-l);font-weight:600">25</td><td style="text-align:center;padding:.75rem">Unlimited</td></tr>' +
      '<tr style="border-bottom:1px solid var(--bd)"><td style="padding:.75rem 1rem">' + I('brain') + ' AI Models</td><td style="text-align:center;padding:.75rem">Basic Ensemble</td><td style="text-align:center;padding:.75rem;color:var(--pri-l);font-weight:600">Full Cascade + HITL</td><td style="text-align:center;padding:.75rem">Custom Models</td></tr>' +
      '<tr style="border-bottom:1px solid var(--bd)"><td style="padding:.75rem 1rem">' + I('globe') + ' OSINT Fusion</td><td style="text-align:center;padding:.75rem">' + I('x') + '</td><td style="text-align:center;padding:.75rem;color:var(--ok)">' + I('check') + '</td><td style="text-align:center;padding:.75rem;color:var(--ok)">' + I('check') + '</td></tr>' +
      '<tr style="border-bottom:1px solid var(--bd)"><td style="padding:.75rem 1rem">' + I('workflow') + ' SOAR Playbooks</td><td style="text-align:center;padding:.75rem">3</td><td style="text-align:center;padding:.75rem;color:var(--pri-l);font-weight:600">5 + Custom</td><td style="text-align:center;padding:.75rem">Unlimited</td></tr>' +
      '<tr style="border-bottom:1px solid var(--bd)"><td style="padding:.75rem 1rem">' + I('users') + ' Multi-Tenancy</td><td style="text-align:center;padding:.75rem">' + I('x') + '</td><td style="text-align:center;padding:.75rem">' + I('x') + '</td><td style="text-align:center;padding:.75rem;color:var(--ok)">' + I('check') + '</td></tr>' +
      '<tr style="border-bottom:1px solid var(--bd)"><td style="padding:.75rem 1rem">' + I('shield') + ' Compliance</td><td style="text-align:center;padding:.75rem">Basic</td><td style="text-align:center;padding:.75rem;color:var(--pri-l);font-weight:600">SOC 2</td><td style="text-align:center;padding:.75rem">SOC 2 + ISO + GDPR</td></tr>' +
      '<tr style="border-bottom:1px solid var(--bd)"><td style="padding:.75rem 1rem">' + I('server') + ' Deployment</td><td style="text-align:center;padding:.75rem">SaaS</td><td style="text-align:center;padding:.75rem;color:var(--pri-l);font-weight:600">SaaS + Self-Hosted</td><td style="text-align:center;padding:.75rem">All Models</td></tr>' +
      '<tr><td style="padding:.75rem 1rem">' + I('headphones') + ' Support</td><td style="text-align:center;padding:.75rem">Community</td><td style="text-align:center;padding:.75rem;color:var(--pri-l);font-weight:600">Priority (< 4h)</td><td style="text-align:center;padding:.75rem">Dedicated Manager</td></tr>' +
      '</tbody></table></div></div></section>' +

      cta('Ready to Get Started?', 'Start your 14-day free trial of SOCIRIS Professional.', 'Start Free Trial', '#/contact', 'Contact Sales', '#/contact');
    },
    init: function() { SOCIRIS.demo.destroy(); SOCIRIS.demo.counters(); }
  };
  SOCIRIS.pages.cases = {
    title: 'Case Studies — SOCIRIS Security Intelligence',
    desc: 'Real-world case studies showing how SOCIRIS transforms security operations across government, education, healthcare, and enterprise.',
    render: function() {
      return ph('Case Studies', 'Real-World <span class="gt">Impact</span>', 'How organizations transform their security with SOCIRIS') +

      '<section class="sec"><div class="ctn"><div class="sh"><span class="slb">' + I('briefcase') + ' Case Studies</span><h2>Security Transformations <span class="gt">Across Sectors</span></h2><p class="ss">Real results from real organizations deploying SOCIRIS</p></div>' +
      '<div class="cg2">' +
      caseStudy(I('landmark'), 'c1', 'National Ministry of Defense — Air-Gapped Deployment',
        'A Middle Eastern defense ministry needed a security intelligence platform that could operate entirely offline in classified environments. SOCIRIS deployed air-gapped with local LLM via Ollama, offline threat intel feeds, and no external dependencies.',
        [{ value: '99.9%', cls: 'gt', label: 'Uptime' }, { value: '<30s', cls: 'gt2', label: 'Response Time' }, { value: '0', cls: 'gt', label: 'External Dependencies' }],
        ['Air-Gapped', 'Defense', 'Local LLM', 'Osiris-Classified']) +
      caseStudy(I('graduation-cap'), 'c2', 'Metro University — Campus Safety Revolution',
        'A 40,000-student university deployed SOCIRIS across 12 campus buildings for face recognition attendance, perimeter monitoring, and exam integrity. The Starter plan scaled to Professional within 6 months as needs grew.',
        [{ value: '40K', cls: 'gt', label: 'Students Protected' }, { value: '87%', cls: 'gt2', label: 'Incident Reduction' }, { value: '12', cls: 'gt', label: 'Buildings Covered' }],
        ['Education', 'Face Recognition', 'Attendance', 'Campus Security']) +
      caseStudy(I('heart-pulse'), 'c4', 'Pacific Healthcare Network — Patient Safety',
        'A 7-hospital healthcare network deployed SOCIRIS for pharmacy access control, patient wandering detection, and emergency room security. HIPAA-aware workflows ensured patient privacy while maintaining full surveillance.',
        [{ value: '7', cls: 'gt', label: 'Hospitals' }, { value: '100%', cls: 'gt2', label: 'HIPAA Compliance' }, { value: '62%', cls: 'gt', label: 'Theft Reduction' }],
        ['Healthcare', 'HIPAA', 'Patient Safety', 'Drug Security']) +
      caseStudy(I('building-2'), 'c3', 'GlobalTech Corp — Enterprise Multi-Tenant',
        'A Fortune 500 company with 15 subsidiaries deployed SOCIRIS in multi-tenant mode. Each subsidiary has isolated data, custom RBAC, and independent compliance reporting — all from one central console.',
        [{ value: '15', cls: 'gt', label: 'Subsidiaries' }, { value: '93%', cls: 'gt2', label: 'MTTR Reduction' }, { value: '$2.1M', cls: 'gt', label: 'Annual Savings' }],
        ['Enterprise', 'Multi-Tenant', 'RBAC', 'SOC 2']) +
      caseStudy(I('factory'), 'c5', 'IndustrialMax — Plant Security & IoT',
        'A manufacturing company with 6 plants across 3 countries deployed SOCIRIS edge sensors for perimeter security, GPS asset tracking via Traccar, and worker safety monitoring in hazardous zones.',
        [{ value: '6', cls: 'gt', label: 'Plants Secured' }, { value: '99.5%', cls: 'gt2', label: 'Safety Compliance' }, { value: '340+', cls: 'gt', label: 'Assets Tracked' }],
        ['Industrial', 'Edge Sensors', 'GPS Tracking', 'Worker Safety']) +
      caseStudy(I('shopping-bag'), 'c6', 'RetailMart Group — AI Loss Prevention',
        'A retail chain with 200+ stores deployed SOCIRIS for AI-powered shoplifting prevention, POS fraud detection, and customer behavior analytics. The Professional plan with OSINT fusion uncovered organized retail crime rings.',
        [{ value: '200+', cls: 'gt', label: 'Stores' }, { value: '41%', cls: 'gt2', label: 'Shrinkage Reduction' }, { value: '$3.8M', cls: 'gt', label: 'Recovered Losses' }],
        ['Retail', 'AI Analytics', 'Loss Prevention', 'Behavior Analysis']) +
      '</div></div></section>' +

      '<section class="sec sec-alt"><div class="ctn"><div class="sh"><span class="slb">' + I('message-circle') + ' Testimonials</span><h2>What Our Clients <span class="gt">Say</span></h2></div>' +
      '<div class="cg2">' +
      testimonial('The air-gapped deployment was a non-negotiable requirement. SOCIRIS delivered with local LLM inference, offline threat feeds, and zero external connections. The Osiris-classified naming convention resonated with our security culture — vigilant, all-seeing, and protective.', 'Gen. Hassan Al-R.', 'CISO, Ministry of Defense', I('shield')) +
      testimonial('Our analysts were drowning in 15,000 alerts per day. SOCIRIS\'s AI cascade filtered 70% noise instantly, and the narrative reasoning chains replaced meaningless scores with actual context. Junior analysts now investigate at senior level — the IRIS concept of adaptive focus is perfect.', 'Maria Chen', 'SOC Manager, GlobalTech Corp', I('users')) +
      testimonial('Student safety is our top priority. SOCIRIS face recognition eliminated manual attendance in 12 buildings, and the behavior analysis caught bullying incidents we would have missed. The cost was a fraction of what we expected — security should be accessible to all.', 'Dr. Fatima N.', 'VP Technology, Metro University', I('graduation-cap')) +
      testimonial('The OSINT fusion opened our eyes to threats we never imagined. SOCIRIS sees what we cannot — like the iris illuminating the darkness. Organized retail crime rings were uncovered through crypto wallet tracing and absence-as-signal analysis. Revolutionary.', 'David Park', 'Head of Security, RetailMart', I('eye')) +
      '</div></div></section>' +

      '<section class="sec"><div class="ctn"><div class="sh"><span class="slb">' + I('bar-chart-3') + ' Aggregate Results</span><h2>Impact <span class="gt">Across All Deployments</span></h2></div>' +
      '<div class="impact-grid">' +
      impactCard('93%', 'gt', 'Average MTTR reduction') +
      impactCard('<30s', 'gt2', 'Mean time to containment') +
      impactCard('60%', 'gt', 'Cost reduction vs legacy tools') +
      impactCard('95%+', 'gt2', 'Detection accuracy') +
      impactCard('24h', 'gt', 'Time from deploy to operational') +
      impactCard('100%', 'gt2', 'Compliance posture improvement') +
      '</div></div></section>' +

      cta('Ready to Write Your Success Story?', 'Join these organizations in transforming security with SOCIRIS.', 'Request Demo', 'https://www.linkedin.com/company/sociris/', 'View Pricing', '#/pricing');
    },
    init: function() { SOCIRIS.demo.destroy(); SOCIRIS.demo.counters(); }
  };
  SOCIRIS.pages.resources = {
    title: 'Resources — SOCIRIS Security Intelligence Hub',
    desc: 'Blog posts, whitepapers, documentation, and guides for the SOCIRIS security intelligence platform.',
    render: function() {
      return ph('Resources', 'Security Intelligence <span class="gt">Resources</span>', 'Blog posts, whitepapers, documentation, and guides') +

      '<section class="sec"><div class="ctn"><div class="sh"><span class="slb">' + I('file-text') + ' Featured</span><h2>Latest from <span class="gt">SOCIRIS</span></h2><p class="ss">Stay up to date with the latest in security intelligence</p></div>' +
      tabFilter('resource-filter', [
        { filter: 'all', label: 'All', icon: 'layers' },
        { filter: 'whitepaper', label: 'Whitepapers', icon: 'file-text' },
        { filter: 'blog', label: 'Blog', icon: 'pen-tool' },
        { filter: 'guide', label: 'Guides', icon: 'book-open' },
        { filter: 'api', label: 'API', icon: 'code' }
      ]) +
      '<div class="cg3">' +
      '<div data-category="whitepaper">' + resourceItem('Whitepaper', 'rgba(99,102,241,.15)', 'The Security Context Graph: Building Organizational Memory for Threat Detection',
        'A deep dive into how SOCIRIS uses Neo4j and Apache AGE to create persistent knowledge graphs that enrich every alert with context, history, and reasoning chains.',
        'December 2025') + '</div>' +
      '<div data-category="blog">' + resourceItem('Blog Post', 'rgba(16,185,129,.15)', 'SOC vs IRIS: The Dual Meaning Behind the SOCIRIS Name',
        'Explore how Security Operations Center meets the eye\'s adaptive iris — two ideas woven into one identity. Plus the Osiris mythology connection.',
        'November 2025') + '</div>' +
      '<div data-category="whitepaper">' + resourceItem('Case Study', 'rgba(6,182,212,.15)', 'Air-Gapped Security: Deploying AI-Powered SOC in Classified Environments',
        'How a Middle Eastern defense ministry deployed SOCIRIS with local LLM (Ollama), offline threat feeds, and zero external dependencies.',
        'October 2025') + '</div>' +
      '</div></div></section>' +

      '<section class="sec sec-alt"><div class="ctn"><div class="sh"><span class="slb">' + I('book-open') + ' Documentation</span><h2>Technical <span class="gt">Guides</span></h2></div>' +
      '<div class="cg3">' +
      '<div data-category="guide">' + resourceItem('Guide', 'rgba(139,92,246,.15)', 'Getting Started with SOCIRIS: From Zero to Operational in 24 Hours',
        'Complete deployment guide for Docker Compose, Kubernetes/Helm, and air-gapped configurations.',
        'January 2026') + '</div>' +
      '<div data-category="guide">' + resourceItem('Guide', 'rgba(245,158,11,.15)', 'Building Custom SOAR Playbooks with HITL Verification Gates',
        'Step-by-step guide to creating automated response workflows with human-in-the-loop gates.',
        'December 2025') + '</div>' +
      '<div data-category="api">' + resourceItem('API Reference', 'rgba(239,68,68,.15)', 'SOCIRIS GraphQL API: 11 Types, 13 Queries, 6 Mutations',
        'Complete API reference for the SOCIRIS GraphQL endpoint.',
        'November 2025') + '</div>' +
      '</div></div></section>' +

      '<section class="sec"><div class="ctn"><div class="sh"><span class="slb">' + I('newspaper') + ' Blog</span><h2>Security Intelligence <span class="gt">Insights</span></h2></div>' +
      '<div class="cg3">' +
      '<div data-category="blog">' + resourceItem('Blog Post', 'rgba(16,185,129,.15)', 'The CD/CR Loop: How SOCIRIS Self-Improves with Every Investigation',
        'Understanding Continuous Detection/Continuous Response — the self-improving pipeline.',
        'January 2026') + '</div>' +
      '<div data-category="blog">' + resourceItem('Blog Post', 'rgba(6,182,212,.15)', 'OSINT Fusion 101: 16 Geospatial Data Layers for Threat Intelligence',
        'From OpenSky ADS-B flights to maritime AIS tracking — a comprehensive guide to OSINT data sources.',
        'December 2025') + '</div>' +
      '<div data-category="blog">' + resourceItem('Blog Post', 'rgba(99,102,241,.15)', 'AI Ensemble Architecture: Why Five Models Beat One',
        'Technical deep dive into the weighted ensemble and cascade pipeline.',
        'November 2025') + '</div>' +
      '<div data-category="blog">' + resourceItem('Blog Post', 'rgba(236,72,153,.15)', 'The Analyst Empowerment Engine: Upskilling Junior SOC Analysts',
        'How investigation replay, AI coaching, and skill gap analysis transform junior analysts.',
        'October 2025') + '</div>' +
      '<div data-category="blog">' + resourceItem('Blog Post', 'rgba(14,165,233,.15)', 'Absence-as-Signal: Detecting Threats Through Missing Data',
        'When the absence of expected data becomes the signal.',
        'September 2025') + '</div>' +
      '<div data-category="blog">' + resourceItem('Blog Post', 'rgba(59,130,246,.15)', 'Multi-Tenancy in Security Platforms: Schema-per-Tenant Architecture',
        'Why schema-per-tenant beats shared-schema for security platforms.',
        'August 2025') + '</div>' +
      '</div></div></section>' +

      '<section class="sec sec-alt"><div class="ctn"><div class="sh"><span class="slb">' + I('download') + ' Downloads</span><h2>Downloadable <span class="gt">Resources</span></h2></div>' +
      '<div class="cg2">' +
      '<div class="cd fi hover-lift"><div class="ci c1">' + I('file-text') + '</div><h3>SOCIRIS Platform Overview</h3><p>Complete platform overview with architecture diagrams, feature matrix, and deployment options. 24 pages, PDF.</p><a href="#/contact" class="btn bs btn-sm" style="margin-top:1rem">' + I('download') + ' Request Copy</a></div>' +
      '<div class="cd fi hover-lift"><div class="ci c2">' + I('shield') + '</div><h3>Security Architecture Whitepaper</h3><p>Detailed security architecture including Context Graph, AI cascade, CD/CR loop, and HITL verification gates. Technical deep dive, 36 pages.</p><a href="#/contact" class="btn bs btn-sm" style="margin-top:1rem">' + I('download') + ' Request Copy</a></div>' +
      '<div class="cd fi hover-lift"><div class="ci c3">' + I('check-circle') + '</div><h3>SOC 2 Compliance Guide</h3><p>How SOCIRIS maps to SOC 2 Type II controls with automated evidence collection, audit trails, and compliance reporting workflows.</p><a href="#/contact" class="btn bs btn-sm" style="margin-top:1rem">' + I('download') + ' Request Copy</a></div>' +
      '<div class="cd fi hover-lift"><div class="ci c4">' + I('rocket') + '</div><h3>Quick Start Guide</h3><p>From zero to operational in 24 hours. Docker Compose deployment, initial configuration, first data source, and first playbook. Hands-on tutorial.</p><a href="#/contact" class="btn bs btn-sm" style="margin-top:1rem">' + I('download') + ' Request Copy</a></div>' +
      '</div></div></section>' +

      cta('Want to Learn More?', 'Get personalized guidance from the SOCIRIS security team.', 'Request Demo', '#/demo', 'Contact Us', '#/contact');
    },
    init: function() {
      SOCIRIS.demo.destroy();
      SOCIRIS.demo.counters();
      SOCIRIS.demo.initTabFilter('resource-filter');
    }
  };
  SOCIRIS.pages.integrations = {
    title: 'Integrations — SOCIRIS Plugin Ecosystem',
    desc: 'Explore the 67 integrations SOCIRIS ships with: SIEM/EDR, SOAR, threat intelligence, vulnerability scanners, cloud posture, identity and observability.',
    render: function() {
      return ph('Integrations', 'Integration <span class="gt">Hub</span>', '67 catalogued integrations with live health checks and an extensible architecture') +

      '<section class="sec"><div class="ctn">' +
      tabFilter('integration-filter', [{ filter: 'all', label: 'All', icon: 'layers' }].concat(
        (window.SOCIRIS_INTEGRATIONS ? window.SOCIRIS_INTEGRATIONS.categories : []).map(function(c) { return { filter: c.id, label: c.name, icon: c.icon }; })
      )) +
      '<div class="sh"><span class="slb">' + I('puzzle') + ' Live catalogue</span><h2>Every <span class="gt">Integration</span> the Engine Ships</h2><p class="ss">Generated from the engine\'s own catalogue (core.integrations.catalog). Each tool is probed by the setup doctor and contributes evidence to compliance coverage.</p></div>' +
      '<div class="integration-grid" id="integration-catalog-grid"></div></div></section>' +

      '<section class="sec"><div class="ctn"><div class="sh"><span class="slb">' + I('code') + ' Build Your Own</span><h2>Custom <span class="gt">Integration</span></h2></div>' +
      '<div class="cg2">' +
      '<div class="cd fi"><h3>' + I('zap') + ' EventBus Plugin Architecture</h3><p>Create new integrations in ~60 lines of code. SOCIRIS uses an event-driven plugin system with priority-based event handling, smart source fallback, and correlation ID propagation. Register event handlers, define transformations, and go.</p>' +
      codeBlock('python', [
        '<span class="code-comment"># Custom SOCIRIS Integration (~60 lines)</span>',
        'class MyIntegration(BasePlugin):',
        '    name = "my-integration"',
        '    version = "1.0.0"',
        '',
        '    @subscribe("alert.created")',
        '    async def on_alert(self, event):',
        '        alert = event.data',
        '        enriched = await self.enrich(alert)',
        '        await self.send_to_external(enriched)',
      ]) +
      '</div>' +
      '<div class="cd fi"><h3>' + I('webhook') + ' Webhook System</h3><p>All SOCIRIS events can be forwarded as HMAC-SHA256 signed webhooks. Configure per-tenant, per-event-type, with retry logic and delivery status tracking. Perfect for custom automation and SIEM forwarding.</p>' +
      codeBlock('json', [
        '<span class="code-comment">// Webhook payload</span>',
        '{',
        '  <span class="code-key">"event"</span>: <span class="code-str">"alert.investigated"</span>,',
        '  <span class="code-key">"tenant"</span>: <span class="code-str">"acme-corp"</span>,',
        '  <span class="code-key">"verdict"</span>: <span class="code-str">"MALICIOUS"</span>,',
        '  <span class="code-key">"confidence"</span>: <span class="code-num">0.97</span>,',
        '  <span class="code-key">"narrative"</span>: <span class="code-str">"Brute force..."</span>',
        '}',
      ]) +
      '</div></div></div></section>' +

      '<section class="sec sec-alt"><div class="ctn"><div class="sh"><span class="slb">' + I('git-branch') + ' GraphQL API</span><h2>API <span class="gt">Access</span></h2></div>' +
      '<div class="cg4">' +
      '<div class="cd fi" style="text-align:center"><div style="font-size:2rem;font-weight:800;color:var(--pri-l)">11</div><h3>GraphQL Types</h3><p>Full type system for alerts, investigations, assets, threats</p></div>' +
      '<div class="cd fi" style="text-align:center"><div style="font-size:2rem;font-weight:800;color:var(--sec)">13</div><h3>Queries</h3><p>Read access to all platform data with filtering</p></div>' +
      '<div class="cd fi" style="text-align:center"><div style="font-size:2rem;font-weight:800;color:var(--acc)">6</div><h3>Mutations</h3><p>Create alerts, trigger playbooks, update assets</p></div>' +
      '<div class="cd fi" style="text-align:center"><div style="font-size:2rem;font-weight:800;color:var(--ok)">3</div><h3>Subscriptions</h3><p>Real-time threat feeds, investigation updates</p></div>' +
      '</div></div></section>' +

      cta('Need a Custom Integration?', 'Our team can build custom integrations for your security stack.', 'Contact Us', '#/contact', 'View Documentation', '#/resources');
    },
    init: function() {
      SOCIRIS.demo.destroy();
      SOCIRIS.demo.counters();
      SOCIRIS.renderIntegrationCatalog();
      SOCIRIS.demo.initTabFilter('integration-filter');
      if (window.gsap && window.ScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger);
        gsap.utils.toArray('.feature-showcase-card').forEach(function(card, i) {
          gsap.from(card, {
            opacity: 0, y: 60, scale: .95, duration: .8, delay: i * .1,
            ease: 'back.out(1.2)',
            scrollTrigger: { trigger: card, start: 'top 88%' }
          });
        });
        gsap.utils.toArray('.qc').forEach(function(card, i) {
          gsap.from(card, {
            opacity: 0, x: i % 2 === 0 ? -40 : 40, duration: .7, delay: i * .08,
            ease: 'power2.out',
            scrollTrigger: { trigger: card, start: 'top 88%' }
          });
        });
        gsap.utils.toArray('.comp-card').forEach(function(card, i) {
          gsap.from(card, {
            opacity: 0, y: 50, duration: .7, delay: i * .15,
            ease: 'power2.out',
            scrollTrigger: { trigger: card, start: 'top 85%' }
          });
        });
      }
    }
  };
  SOCIRIS.pages.changelog = {
    title: 'Changelog — SOCIRIS Release History',
    desc: 'Version history and release notes for the SOCIRIS security intelligence platform.',
    render: function() {
      return ph('Changelog', 'Release <span class="gt">History</span>', 'What\'s new in SOCIRIS — every feature, fix, and improvement') +

      '<section class="sec"><div class="ctn"><div class="sh"><span class="slb">' + I('rocket') + ' Latest Release</span><h2>Version <span class="gt">4.1.0</span></h2><p class="ss">Released December 2026</p></div>' +

      '<div class="changelog-entry fi" style="margin-bottom:1.5rem;border:1px solid var(--pri);box-shadow:0 0 40px rgba(99,102,241,.15)">' +
      '<div style="display:flex;align-items:center;gap:.75rem;margin-bottom:1rem"><h3 style="margin:0">v4.3.0 — Exploit Window &amp; Actors</h3><span class="changelog-badge new">MAJOR</span></div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:.75rem"><span class="changelog-badge feature">' + I('zap') + ' Feature</span> Exploit-window monitor: the CISA Known Exploited Vulnerabilities catalogue refreshed on schedule, new entries raised as events, matched against your inventory, and prioritised as 0.4 &times; CVSS + 30 &times; EPSS + 30 if KEV. Opt-in; nothing runs by default</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:.75rem"><span class="changelog-badge feature">' + I('zap') + ' Automation</span> Intake enrichment: every alert from webhook intake or Wazuh polling arrives on the bus with its signature (new, fresh or chronic repeat), its five-minute cluster (impact score, P1-P3) and a composite severity that accounts for asset criticality. Nothing is blocked or dropped</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:.75rem"><span class="changelog-badge feature">' + I('zap') + ' Intelligence</span> Behavioural analytics (C2 beaconing periodicity, impossible travel, brute force vs spraying vs stuffing, DNS tunnelling score, volume anomalies) and 25 threat-actor profiles with attribution hints - a hint for the analyst, never a verdict</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:.75rem"><span class="changelog-badge feature">' + I('check-circle') + ' Detection</span> Wazuh SCA policy for 23 Linux hardening checks, loaded and evaluated on a real Wazuh 4.7 manager; nmap XML and semgrep parsers; a sensor deadman so a plugin that stops running is a critical alert rather than a quiet network; 12 alerts the SOC raises on itself</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:.75rem"><span class="changelog-badge feature">' + I('zap') + ' Screens</span> Situation Room gains a /toolkit route (analyst toolkit over a trust panel), the Integrations Hub shows threat-intel provider health with circuit-breaker state, the daily briefing carries trust signals, and Grafana shows ATT&CK coverage and knowledge-base size. Tests 1070 &rarr; 1112</div>' +
      '</div>' +

      '<div class="changelog-entry fi" style="margin-bottom:1.5rem;border:1px solid var(--pri);box-shadow:0 0 40px rgba(99,102,241,.15)">' +
      '<div style="display:flex;align-items:center;gap:.75rem;margin-bottom:1rem"><h3 style="margin:0">v4.2.0 — Proof & Trust</h3><span class="changelog-badge new">MAJOR</span></div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:.75rem"><span class="changelog-badge feature">' + I('check-circle') + ' Hardening</span> Test suite 951 &rarr; 1070 passing. Two live-screen defects fixed that only a real browser against a live API exposes (a doubled /api prefix and a renderer that threw on nested children). Every screen is now rendered headlessly against the running API before it ships.</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:.75rem"><span class="changelog-badge feature">' + I('zap') + ' Feature</span> SOAR safety model: every step rated for blast radius across 110 actions; a destructive step with no human gate or written justification is rejected at load. It found five playbooks running destructive steps ungated, including system_restore with no approval. 23 playbooks.</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:.75rem"><span class="changelog-badge feature">' + I('zap') + ' Feature</span> Tamper-evident audit ledger: mutes, JIT grants and playbook dispatches hashed into a chain with a verification endpoint; Grafana panel and a critical alert when the chain breaks</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:.75rem"><span class="changelog-badge feature">' + I('zap') + ' Feature</span> Analyst Toolkit: log-format autodetection (syslog/JSON/CEF/CSV), IOC extraction, explained URL scoring, JWT and hash analysis; composite severity with IR SLA clocks; alert clustering with impact score; resilience primitives (circuit breakers, token buckets)</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:.75rem"><span class="changelog-badge feature">' + I('zap') + ' Detection</span> 66 Sigma rules (was 32) for Linux, web and cloud, compiled to 72 Wazuh rules and each verified on a real Wazuh 4.7 engine against 26 documented samples; rules chain to built-ins instead of shadowing them; 7 new ATT&CK techniques, 6 new runbooks and 6 new playbooks</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:.75rem"><span class="changelog-badge feature">' + I('zap') + ' Knowledge</span> Glossary 200 &rarr; 501 terms with a plain-language tier; 69 weighted hardening checks with a host scan and per-framework posture; an honest ATT&CK coverage map (399 techniques, 21.8% detectable today, blind spots named); a 33-prompt library with evidence strictness; AI verdict guard and claim grounding; 11 alerts the SOC raises on itself</div>' +
      '</div>' +

      '<div class="changelog-entry fi" style="margin-bottom:1.5rem;border:1px solid var(--pri);box-shadow:0 0 40px rgba(99,102,241,.15)">' +
      '<div style="display:flex;align-items:center;gap:.75rem;margin-bottom:1rem"><h3 style="margin:0">v4.1.0 — Hardening & Breadth</h3><span class="changelog-badge new">MAJOR</span></div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:.75rem"><span class="changelog-badge feature">' + I('check-circle') + ' Hardening</span> Test suite 314 &rarr; 822 passing; ten production defects fixed, including a Cypher-injection in the Context Graph and a Python 3.10 import failure in the production container</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:.75rem"><span class="changelog-badge feature">' + I('zap') + ' Feature</span> Webhook engine: HMAC signed over exact bytes, retries with backoff, 7 channels, verified inbound intake with replay protection</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:.75rem"><span class="changelog-badge feature">' + I('zap') + ' Feature</span> Offline Security Knowledgebase: 390 ATT&CK techniques, 9 compliance frameworks, 15 runbooks, 32 Sigma rules, glossary</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:.75rem"><span class="changelog-badge feature">' + I('zap') + ' Feature</span> Integration Hub: 67 catalogued tools with live health checks, 10 scanner parsers, privacy-safe threat-intel enrichment</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:.75rem"><span class="changelog-badge feature">' + I('zap') + ' Feature</span> SOAR playbooks 5 &rarr; 17, registry-driven dispatch, every playbook linked to a runbook</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:.75rem"><span class="changelog-badge feature">' + I('zap') + ' Feature</span> Alertmanager + 19 SOC-ops alert rules; 4 new Grafana dashboards; JIT privileged access; one-command setup doctor</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:.75rem"><span class="changelog-badge feature">' + I('zap') + ' Feature</span> Alert mutes with mandatory reason and audit history; detection-health tuning recommendations; ransomware canary tripwire; credential-leak monitor; daily SOC briefing</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem"><span class="changelog-badge feature">' + I('zap') + ' Feature</span> LLM semaphore (per-provider concurrency, RPM, priority); prompt guardrail (secret/PII redaction, injection flagging); Checkov parser; one-command security tool installer</div>' +
      '</div>' +

      '<div class="changelog-entry fi" style="margin-bottom:1.5rem">' +
      '<div style="display:flex;align-items:center;gap:.75rem;margin-bottom:1rem"><h3 style="margin:0">v2.1.0 — Ecosystem Expansion</h3><span class="changelog-badge new">NEW</span></div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:1rem">' +
      '<span class="changelog-badge feature">' + I('zap') + ' Feature</span> Plugin Marketplace with 13 pre-built integrations' +
      '</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:1rem">' +
      '<span class="changelog-badge feature">' + I('zap') + ' Feature</span> GraphQL API (11 types, 13 queries, 6 mutations, 3 subscriptions)' +
      '</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:1rem">' +
      '<span class="changelog-badge feature">' + I('zap') + ' Feature</span> Webhook system with HMAC-SHA256 signed payloads' +
      '</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:1rem">' +
      '<span class="changelog-badge feature">' + I('zap') + ' Feature</span> Community Hub with 5 default detection rules and voting' +
      '</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:1rem">' +
      '<span class="changelog-badge feature">' + I('zap') + ' Feature</span> OSINT feed registry for community-contributed sources' +
      '</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:1rem">' +
      '<span class="changelog-badge new">' + I('sparkles') + ' New</span> Python SDK for custom integration development' +
      '</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:1rem">' +
      '<span class="changelog-badge new">' + I('sparkles') + ' New</span> Go SDK for edge sensor development' +
      '</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem">' +
      '<span class="changelog-badge fix">' + I('wrench') + ' Fix</span> Improved WebSocket reconnection handling for dashboard' +
      '</div>' +
      '</div></div></section>' +

      '<section class="sec sec-alt"><div class="ctn"><div class="sh"><span class="slb">' + I('git-branch') + ' Previous Releases</span><h2>Release <span class="gt">Archive</span></h2></div>' +

      '<div class="changelog-entry fi" style="margin-bottom:1.5rem">' +
      '<div style="display:flex;align-items:center;gap:.75rem;margin-bottom:1rem"><h3 style="margin:0">v2.0.0 — Intelligence Products</h3><span class="changelog-badge new">MAJOR</span></div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:.75rem"><span class="changelog-badge feature">' + I('zap') + ' Feature</span> Investigation reports with evidence chains and MITRE ATT&CK mapping</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:.75rem"><span class="changelog-badge feature">' + I('zap') + ' Feature</span> Executive dashboard with MTTR trend, TTA p95, and ROI calculator</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:.75rem"><span class="changelog-badge feature">' + I('zap') + ' Feature</span> Analyst Upskilling Engine with investigation replay and AI coaching</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:.75rem"><span class="changelog-badge feature">' + I('zap') + ' Feature</span> Weekly threat landscape reports with CVE and geopolitical analysis</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:.75rem"><span class="changelog-badge feature">' + I('zap') + ' Feature</span> Markdown + HTML + PDF export for all reports</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem"><span class="changelog-badge breaking">' + I('alert-triangle') + ' Breaking</span> API v2 — migrated from REST to GraphQL</div>' +
      '</div>' +

      '<div class="changelog-entry fi" style="margin-bottom:1.5rem">' +
      '<div style="display:flex;align-items:center;gap:.75rem;margin-bottom:1rem"><h3 style="margin:0">v1.5.0 — Enterprise Platform</h3><span class="changelog-badge new">MAJOR</span></div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:.75rem"><span class="changelog-badge feature">' + I('zap') + ' Feature</span> Multi-tenancy with schema-per-tenant isolation and 5-role RBAC</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:.75rem"><span class="changelog-badge feature">' + I('zap') + ' Feature</span> SOC 2 (14 controls) and ISO 27001 (14 controls) compliance engines</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:.75rem"><span class="changelog-badge feature">' + I('zap') + ' Feature</span> GDPR compliance with automated DSAR workflows and right-to-erasure</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:.75rem"><span class="changelog-badge feature">' + I('zap') + ' Feature</span> Data Platform: SchemaRegistry, DataCatalog, DataLineageTracker</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:.75rem"><span class="changelog-badge feature">' + I('zap') + ' Feature</span> HA/DR with BackupService, HealthMonitor, Patroni</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem"><span class="changelog-badge feature">' + I('zap') + ' Feature</span> Edge sensors + AutoScaler + Air-gapped deployment config</div>' +
      '</div>' +

      '<div class="changelog-entry fi" style="margin-bottom:1.5rem">' +
      '<div style="display:flex;align-items:center;gap:.75rem;margin-bottom:1rem"><h3 style="margin:0">v1.0.0 — OSINT Intelligence Fusion</h3><span class="changelog-badge new">MAJOR</span></div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:.75rem"><span class="changelog-badge feature">' + I('zap') + ' Feature</span> 16+ geospatial data layers (OpenSky, AIS, USGS, NASA FIRMS, NOAA)</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:.75rem"><span class="changelog-badge feature">' + I('zap') + ' Feature</span> RECON toolkit (port scan, DNS, SSL, JWT, GraphQL introspection)</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:.75rem"><span class="changelog-badge feature">' + I('zap') + ' Feature</span> 8-agent AI swarm for OSINT analysis</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:.75rem"><span class="changelog-badge feature">' + I('zap') + ' Feature</span> Absence-as-signal detector</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem"><span class="changelog-badge feature">' + I('zap') + ' Feature</span> 6-channel messaging interface (Web, Slack, Telegram, Email, WhatsApp, SMS)</div>' +
      '</div>' +

      '<div class="changelog-entry fi" style="margin-bottom:1.5rem">' +
      '<div style="display:flex;align-items:center;gap:.75rem;margin-bottom:1rem"><h3 style="margin:0">v0.5.0 — Context Graph + CD/CR</h3></div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:.75rem"><span class="changelog-badge feature">' + I('zap') + ' Feature</span> Security Context Graph (Neo4j / PostgreSQL + Apache AGE)</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:.75rem"><span class="changelog-badge feature">' + I('zap') + ' Feature</span> InvestigationEngine with TriageModel + DeepAnalysisModel</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:.75rem"><span class="changelog-badge feature">' + I('zap') + ' Feature</span> CD/CR closed loop (Continuous Detection / Continuous Response)</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:.75rem"><span class="changelog-badge feature">' + I('zap') + ' Feature</span> DetectionCompressionEngine for auto-generating Wazuh rules</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:.75rem"><span class="changelog-badge feature">' + I('zap') + ' Feature</span> ShadowModeTracker for detection validation</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem"><span class="changelog-badge feature">' + I('zap') + ' Feature</span> HITL Verification Gate (3-tier confidence system)</div>' +
      '</div>' +

      '<div class="changelog-entry fi">' +
      '<div style="display:flex;align-items:center;gap:.75rem;margin-bottom:1rem"><h3 style="margin:0">v0.1.0 — Foundation</h3></div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:.75rem"><span class="changelog-badge new">' + I('sparkles') + ' New</span> Modular FastAPI engine (core/routers/services pattern)</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:.75rem"><span class="changelog-badge new">' + I('sparkles') + ' New</span> Next.js 16 dashboard with MapLibre GL + CesiumJS 3D globe</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:.75rem"><span class="changelog-badge new">' + I('sparkles') + ' New</span> Keycloak SSO (SAML/OIDC) + HashiCorp Vault secrets management</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:.75rem"><span class="changelog-badge new">' + I('sparkles') + ' New</span> EventBus-driven plugin architecture with 4 initial plugins</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.75rem"><span class="changelog-badge new">' + I('sparkles') + ' New</span> Ensemble AI models: LSTM, SVM, Isolation Forest, UEBA, Threat Intel</div>' +
      '</div>' +
      '</div></section>' +

      '<section class="sec sec-alt"><div class="ctn"><div class="sh"><span class="slb">' + I('roadmap') + ' Roadmap</span><h2>What\'s <span class="gt">Coming Next</span></h2></div>' +
      '<div class="cg3">' +
      '<div class="cd fi"><div class="ci c1">' + I('brain') + '</div><h3>v2.2 — Advanced AI</h3><p>Custom model training per tenant, federated learning across air-gapped networks, and multi-modal threat analysis (text + image + network + behavior).</p></div>' +
      '<div class="cd fi"><div class="ci c2">' + I('globe') + '</div><h3>v2.3 — Global Mesh</h3><p>Distributed SOC mesh — multiple SOCIRIS instances sharing intelligence via gossip protocol, cross-tenant threat correlation, and global threat landscape map.</p></div>' +
      '<div class="cd fi"><div class="ci c3">' + I('users') + '</div><h3>v3.0 — SOCIRIS Cloud</h3><p>Fully managed SOCIRIS Cloud with web signup, usage-based billing, auto-scaling, and 99.99% SLA. Zero infrastructure, zero management, maximum security.</p></div>' +
      '</div></div></section>' +

      cta('Stay Updated', 'Get notified about new SOCIRIS releases and features.', 'Request Demo', '#/demo', 'Contact Us', '#/contact');
    },
    init: function() { SOCIRIS.demo.destroy(); }
  };
  SOCIRIS.pages.team = {
    title: 'Team — SOCIRIS Security Intelligence',
    desc: 'Meet the team behind SOCIRIS — cybersecurity experts, AI researchers, and engineers building the future of security intelligence.',
    render: function() {
      return ph('Team', 'Meet the <span class="gt">Team</span>', 'The people building the future of security intelligence') +

      '<section class="sec"><div class="ctn"><div class="sh"><span class="slb">' + I('users') + ' Founders</span><h2>Our <span class="gt">Team</span></h2><p class="ss">Two brothers building the future of security intelligence</p></div>' +
      '<div class="cg3" style="max-width:700px;margin:0 auto">' +
      teamCard('MA', 'Muhammad Abdullah Tariq', 'Co-Founder', 'Cybersecurity researcher and engineer. Building SOCIRIS to make advanced security intelligence accessible to organizations everywhere.', 'var(--g1)') +
      teamCard('MH', 'Muhammad Huzaifa Tariq', 'Co-Founder', 'Engineer and security enthusiast. Co-building SOCIRIS from the ground up — turning ambitious ideas into a real, working platform.', 'var(--g2)') +
      '</div></div></section>' +

      '<section class="sec sec-alt"><div class="ctn"><div class="sh"><span class="slb">' + I('heart') + ' Culture</span><h2>How We <span class="gt">Work</span></h2></div>' +
      '<div class="cg4">' +
      '<div class="cd fi" style="text-align:center"><div class="ci c1">' + I('brain') + '</div><h3>Research First</h3><p>Every feature starts with research. We prototype, validate, and iterate before shipping.</p></div>' +
      '<div class="cd fi" style="text-align:center"><div class="ci c2">' + I('shield') + '</div><h3>Security Obsessed</h3><p>We eat our own dog food. SOCIRIS monitors SOCIRIS — every commit, every deploy.</p></div>' +
      '<div class="cd fi" style="text-align:center"><div class="ci c3">' + I('rocket') + '</div><h3>Ship Fast</h3><p>We move fast without breaking things — CI/CD gates ensure quality.</p></div>' +
      '<div class="cd fi" style="text-align:center"><div class="ci c4">' + I('users') + '</div><h3>Open Source</h3><p>We believe in open source. Community detection rules, public APIs, and transparent reasoning.</p></div>' +
      '</div></div></section>' +

      cta('Get In Touch', 'Want to learn more about SOCIRIS or work with us?', 'Contact Us', '#/contact', 'Learn More', '#/about');
    },
    init: function() { SOCIRIS.demo.destroy(); }
  };

  SOCIRIS.pages.docs = {
    title: 'Documentation — SOCIRIS Security Intelligence',
    desc: 'Technical documentation for the SOCIRIS platform — deployment guides, API reference, and integration tutorials.',
    render: function() {
      return ph('Documentation', 'Technical <span class="gt">Documentation</span>', 'Everything you need to deploy, configure, and integrate SOCIRIS') +

      '<section class="sec"><div class="ctn"><div class="sh"><span class="slb">' + I('book-open') + ' Getting Started</span><h2>Quick Start <span class="gt">Guides</span></h2></div>' +
      '<div style="display:grid;gap:1rem;max-width:800px;margin:0 auto">' +
      docCard('rocket', 'c1', 'Docker Compose Deployment', 'Get SOCIRIS running locally in 15 minutes with docker-compose up. Includes PostgreSQL, Redis, OpenSearch, and Wazuh agents.') +
      docCard('cloud', 'c2', 'Kubernetes / Helm Chart', 'Production deployment on Kubernetes with Helm chart. Auto-scaling, health checks, and rolling updates configured.') +
      docCard('lock', 'c6', 'Air-Gapped Installation', 'Deploy in classified environments with local LLM (Ollama), offline threat feeds, and zero external dependencies.') +
      docCard('radio', 'c3', 'Edge Sensor Setup', 'Deploy lightweight Go binary sensors at remote sites for autonomous data collection and local analysis.') +
      docCard('key', 'c5', 'Keycloak SSO Configuration', 'Configure SAML/OIDC single sign-on with your identity provider. Includes Active Directory and LDAP integration.') +
      docCard('shield', 'c4', 'Security Hardening Guide', 'Vault secrets management, TLS configuration, network segmentation, and compliance-ready deployment patterns.') +
      '</div></div></section>' +

      '<section class="sec sec-alt"><div class="ctn"><div class="sh"><span class="slb">' + I('code') + ' API</span><h2>API <span class="gt">Reference</span></h2></div>' +
      '<div class="cg2">' +
      '<div class="cd fi">' +
      '<h3 style="margin-bottom:1rem">' + I('git-branch') + ' GraphQL Endpoint</h3>' +
      codeBlock('graphql', [
        '<span class="code-comment"># Query active alerts with context</span>',
        'query GetAlerts($tenant: String!, $limit: Int) {',
        '  alerts(tenant: $tenant, limit: $limit) {',
        '    id',
        '    severity',
        '    title',
        '    source { ip hostname }',
        '    context {',
        '      asset { name criticality }',
        '      owner { name team }',
        '      blastRadius',
        '      similarIncidents { id title }',
        '    }',
        '    verdict { confidence reasoning }',
        '  }',
        '}',
      ]) +
      '</div>' +
      '<div class="cd fi">' +
      '<h3 style="margin-bottom:1rem">' + I('webhook') + ' Webhook Configuration</h3>' +
      codeBlock('json', [
        '{',
        '  <span class="code-key">"url"</span>: <span class="code-str">"https://your-app.com/webhook"</span>,',
        '  <span class="code-key">"events"</span>: [<span class="code-str">"alert.created"</span>, <span class="code-str">"investigation.completed"</span>],',
        '  <span class="code-key">"secret"</span>: <span class="code-str">"whsec_..."</span>,',
        '  <span class="code-key">"tenant"</span>: <span class="code-str">"acme-corp"</span>,',
        '  <span class="code-key">"retry"</span>: { <span class="code-key">"max"</span>: <span class="code-num">3</span>, <span class="code-key">"backoff"</span>: <span class="code-str">"exponential"</span> }',
        '}',
      ]) +
      '</div></div></div></section>' +

      '<section class="sec"><div class="ctn"><div class="sh"><span class="slb">' + I('puzzle') + ' Plugin SDK</span><h2>Build Custom <span class="gt">Integrations</span></h2></div>' +
      '<div style="max-width:800px;margin:0 auto">' +
      codeBlock('python', [
        '<span class="code-comment"># SOCIRIS Plugin SDK — Custom Integration</span>',
        'from sociris_sdk import BasePlugin, subscribe',
        '',
        'class SlackNotifier(BasePlugin):',
        '    name = "slack-notifier"',
        '    version = "1.0.0"',
        '',
        '    @subscribe("alert.created")',
        '    async def on_alert(self, event):',
        '        alert = event.data',
        '        if alert.severity in ["critical", "high"]:',
        '            await self.slack_post(',
        '                channel="#security-alerts",',
        '                text=f":rotating_light: {alert.title}",',
        '                blocks=self.format_alert(alert)',
        '            )',
      ]) +
      '</div></div></section>' +

      cta('Need Help?', 'Our team is ready to help you deploy and configure SOCIRIS.', 'Contact Support', '#/contact', 'View Resources', '#/resources');
    },
    init: function() { SOCIRIS.demo.destroy(); }
  };
  SOCIRIS.pages.community = {
    title: 'Community — SOCIRIS Security Intelligence',
    desc: 'Join the SOCIRIS community — contribute detection rules, share threat intel, and help build the future of security intelligence.',
    render: function() {
      return ph('Community', 'Join the <span class="gt">Community</span>', 'Contribute, share, and build the future of security intelligence together') +

      '<section class="sec"><div class="ctn"><div class="sh"><span class="slb">' + I('users') + ' Get Involved</span><h2>Ways to <span class="gt">Contribute</span></h2></div>' +
      '<div class="cg3">' +
      '<div class="cd fi hover-lift"><div class="ci c1">' + I('git-pull-request') + '</div><h3>Detection Rules</h3><p>Write and share Wazuh detection rules. Community rules are voted on, validated in shadow mode, and promoted to active detections. Five default rules included.</p><div style="display:flex;gap:.5rem;margin-top:1rem;flex-wrap:wrap"><span class="tech-badge">' + I('check') + ' 5 Default Rules</span><span class="tech-badge">' + I('users') + ' Voting System</span></div></div>' +
      '<div class="cd fi hover-lift"><div class="ci c2">' + I('globe') + '</div><h3>OSINT Feed Registry</h3><p>Contribute new OSINT data sources to the community registry. Each source is rated for reliability, freshness, and coverage. Expand the 16+ layers.</p><div style="display:flex;gap:.5rem;margin-top:1rem;flex-wrap:wrap"><span class="tech-badge">' + I('database') + ' 16+ Sources</span><span class="tech-badge">' + I('star') + ' Quality Rating</span></div></div>' +
      '<div class="cd fi hover-lift"><div class="ci c3">' + I('code') + '</div><h3>Plugin Development</h3><p>Build integrations using the SOCIRIS Plugin SDK. Python and Go SDKs available. New integrations are ~60 lines of code. Submit to the marketplace.</p><div style="display:flex;gap:.5rem;margin-top:1rem;flex-wrap:wrap"><span class="tech-badge">' + I('cpu') + ' Python SDK</span><span class="tech-badge">' + I('zap') + ' Go SDK</span></div></div>' +
      '<div class="cd fi hover-lift"><div class="ci c4">' + I('book-open') + '</div><h3>Documentation</h3><p>Help improve guides, tutorials, and API documentation. Community-contributed examples, deployment patterns, and best practices are welcome.</p><div style="display:flex;gap:.5rem;margin-top:1rem;flex-wrap:wrap"><span class="tech-badge">' + I('file-text') + ' Guides</span><span class="tech-badge">' + I('graduation-cap') + ' Tutorials</span></div></div>' +
      '<div class="cd fi hover-lift"><div class="ci c5">' + I('bug') + '</div><h3>Bug Reports</h3><p>Report issues on GitHub with reproduction steps, expected behavior, and environment details. Every bug report makes SOCIRIS stronger for everyone.</p><div style="display:flex;gap:.5rem;margin-top:1rem;flex-wrap:wrap"><span class="tech-badge">' + I('github') + ' GitHub Issues</span><span class="tech-badge">' + I('shield') + ' Responsible Disclosure</span></div></div>' +
      '<div class="cd fi hover-lift"><div class="ci c6">' + I('message-circle') + '</div><h3>Discussion Forum</h3><p>Join the community forum for security research discussions, architecture debates, feature requests, and knowledge sharing with fellow security engineers.</p><div style="display:flex;gap:.5rem;margin-top:1rem;flex-wrap:wrap"><span class="tech-badge">' + I('messages-square') + ' Forum</span><span class="tech-badge">' + I('slack') + ' Slack</span></div></div>' +
      '</div></div></section>' +

      '<section class="sec sec-alt"><div class="ctn"><div class="sh"><span class="slb">' + I('award') + ' Community Stats</span><h2>Growing <span class="gt">Together</span></h2></div>' +
      '<div class="cg4">' +
      statCard('c1', 'users', '1,200+', 'Community Members', '+18% this month', 'up') +
      statCard('c2', 'git-pull-request', '47', 'Detection Rules', '+12 this week', 'up') +
      statCard('c3', 'globe', '16+', 'OSINT Sources', '+3 this month', 'up') +
      statCard('c4', 'puzzle', '13', 'Integrations', '+2 this quarter', 'up') +
      '</div></div></section>' +

      '<section class="sec"><div class="ctn"><div class="sh"><span class="slb">' + I('star') + ' Featured Contributors</span><h2>Top <span class="gt">Contributors</span></h2></div>' +
      '<div class="cg3">' +
      testimonial('SOCIRIS\'s plugin architecture made it trivial to build a custom integration for our internal threat intel platform. 60 lines of code and we were live. The community detection rules saved us weeks of tuning.', 'Raj P.', 'Security Engineer, FinSecure Inc.', I('zap')) +
      testimonial('The OSINT feed registry is brilliant. I contributed two new data sources — vessel tracking and weather alerts — and the community feedback loop made them better within days. Open source security at its best.', 'Dr. Lin Wei', 'OSINT Researcher', I('globe')) +
      testimonial('As a university professor, I use SOCIRIS in my cybersecurity curriculum. The investigation replay feature lets students learn from real-world scenarios. The community resources are invaluable for education.', 'Prof. Ahmed S.', 'Cybersecurity Department, NUST', I('graduation-cap')) +
      '</div></div></section>' +

      cta('Join the Community', 'Start contributing to the future of security intelligence.', 'GitHub', 'https://github.com/SOCIRIS', 'Contact Us', '#/contact');
    },
    init: function() { SOCIRIS.demo.destroy(); SOCIRIS.demo.counters(); }
  };

  SOCIRIS.pages.status = {
    title: 'System Status — SOCIRIS Security Intelligence',
    desc: 'Real-time system status for the SOCIRIS security intelligence platform.',
    render: function() {
      return ph('Status', 'System <span class="gt">Status</span>', 'Real-time availability and performance for SOCIRIS services') +

      '<section class="sec"><div class="ctn"><div class="sh">' +
      '<div style="display:flex;align-items:center;justify-content:center;gap:.75rem;margin-bottom:1rem"><span class="status-dot green"></span><span style="font-size:1.25rem;font-weight:700;color:var(--ok)">All Systems Operational</span></div>' +
      '<p class="ss">Last updated: December 2026 — 99.97% uptime over the last 90 days</p></div>' +
      '<div class="status-bar">' +
      statusItem('brain', 'c1', 'AI Detection Engine', 'operational', 'LSTM + SVM + Isolation Forest + UEBA + Threat Intel — 95.2% accuracy') +
      statusItem('database', 'c2', 'Context Graph', 'operational', 'Neo4j + Apache AGE — 2.3ms avg query time') +
      statusItem('globe', 'c3', 'OSINT Fusion', 'operational', '16+ data layers — 99.8% source availability') +
      statusItem('workflow', 'c4', 'SOAR Playbooks', 'operational', '26 active playbooks — all valid, gated and linked to runbooks') +
      statusItem('eye', 'c5', 'Smart Surveillance', 'operational', 'FaceNet + MTCNN — 99.1% recognition accuracy') +
      statusItem('shield', 'c6', 'Authentication', 'operational', 'Keycloak SSO + Vault secrets — zero incidents') +
      statusItem('cloud', 'c7', 'API Gateway', 'operational', 'GraphQL API — 99.99% availability') +
      statusItem('radio', 'c8', 'Edge Sensors', 'operational', '12 active sensors — 99.5% connectivity') +
      statusItem('plug', 'c1', 'Integration Hub', 'operational', '67 catalogued — live doctor probes every tool') +
      statusItem('book-open', 'c3', 'Knowledgebase', 'operational', '410 ATT&CK · 9 frameworks · 24 runbooks · 72 engine-verified Wazuh rules · 25 threat actors') +
      statusItem('send', 'c2', 'Webhook Engine', 'operational', 'Signed deliveries · 7 channels · verified intake') +
      statusItem('bar-chart-3', 'c4', 'Monitoring', 'operational', 'Prometheus + Grafana + Alertmanager — all metrics green') +
      statusItem('layers', 'c3', 'Multi-Tenancy', 'operational', 'Schema-per-tenant isolation — 0 cross-tenant issues') +
      '</div></div></section>' +

      '<section class="sec sec-alt"><div class="ctn"><div class="sh"><span class="slb">' + I('bar-chart-3') + ' Uptime</span><h2>90-Day <span class="gt">Uptime</span></h2></div>' +
      '<div class="cg3">' +
      statCard('c4', 'check-circle', '99.97%', 'Overall Uptime', 'Last 90 days', 'up') +
      statCard('c2', 'clock', '<30s', 'Avg Response Time', 'API Gateway', 'up') +
      statCard('c1', 'zap', '0', 'Security Incidents', 'Last 90 days', 'up') +
      '</div>' +
      '<div style="margin-top:2rem"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:.75rem"><span style="font-size:.8125rem;color:var(--tm)">90 days ago</span><span style="font-size:.8125rem;color:var(--tm)">Today</span></div>' +
      '<div class="uptime-bar">' +
      (function() { var bars = ''; for (var d = 0; d < 90; d++) { var cls = d === 45 ? 'degraded' : ''; bars += '<div class="uptime-day ' + cls + '" data-tip="Day ' + (90 - d) + ': ' + (cls === 'degraded' ? '99.2%' : '100%') + '"></div>'; } return bars; })() +
      '</div>' +
      '<div style="display:flex;gap:1.5rem;margin-top:.75rem;justify-content:flex-end">' +
      '<span style="display:flex;align-items:center;gap:.375rem;font-size:.6875rem;color:var(--tm)"><span style="width:8px;height:8px;border-radius:2px;background:var(--ok)"></span> Operational</span>' +
      '<span style="display:flex;align-items:center;gap:.375rem;font-size:.6875rem;color:var(--tm)"><span style="width:8px;height:8px;border-radius:2px;background:var(--wr)"></span> Degraded</span>' +
      '<span style="display:flex;align-items:center;gap:.375rem;font-size:.6875rem;color:var(--tm)"><span style="width:8px;height:8px;border-radius:2px;background:var(--er)"></span> Outage</span>' +
      '</div></div>' +
      '</div></section>' +

      '<section class="sec"><div class="ctn"><div class="sh"><span class="slb">' + I('history') + ' Incident History</span><h2>Recent <span class="gt">Incidents</span></h2></div>' +
      '<div style="max-width:800px;margin:0 auto">' +
      '<div class="changelog-entry fi"><div style="display:flex;align-items:center;gap:.75rem;margin-bottom:.5rem"><h4 style="margin:0">OSINT Source Degradation — NASA FIRMS</h4><span class="changelog-badge fix">RESOLVED</span></div><p style="font-size:.8125rem;color:var(--tm);margin:0">January 15, 2026 — 14:30 UTC to 15:45 UTC. NASA FIRMS fire data experienced intermittent timeouts. Fallback to cached data activated. No alert coverage impact.</p></div>' +
      '<div class="changelog-entry fi"><div style="display:flex;align-items:center;gap:.75rem;margin-bottom:.5rem"><h4 style="margin:0">Scheduled Maintenance — Context Graph Migration</h4><span class="changelog-badge new">PLANNED</span></div><p style="font-size:.8125rem;color:var(--tm);margin:0">February 1, 2026 — 02:00 UTC to 04:00 UTC. Context Graph migration from PostgreSQL AGE to Neo4j for improved query performance. Zero-downtime migration planned.</p></div>' +
      '</div></div></section>' +

      cta('Need Help?', 'Contact our support team for any system status questions.', 'Contact Support', '#/contact', 'View Changelog', '#/changelog');
    },
    init: function() { SOCIRIS.demo.destroy(); }
  };

  SOCIRIS.pages.lab = {
    title: 'Security Lab — SOCIRIS Interactive Demos',
    desc: 'Interactive security demonstrations — explore threat detection, AI investigation, and OSINT fusion hands-on.',
    render: function() {
      return ph('Security Lab', 'Security <span class="gt">Lab</span>', 'Interactive demonstrations and hands-on security experiments') +

      '<section class="sec"><div class="ctn"><div class="sh"><span class="slb">' + I('flask-conical') + ' Experiments</span><h2>Interactive <span class="gt">Demos</span></h2><p class="ss">Explore SOCIRIS capabilities hands-on with these interactive experiments</p></div>' +
      '<div class="cg2">' +

      '<div class="cd fi hover-lift neon-border" style="cursor:pointer" onclick="location.hash=\'#/demo\'"><div class="ci c1">' + I('activity') + '</div><h3>' + I('play') + ' Live Situation Room</h3><p>Real-time threat feed, AI investigation engine, SOAR playbook execution, and geospatial situation room with Chart.js analytics. Fully interactive simulation.</p><div style="display:flex;gap:.5rem;margin-top:1rem;flex-wrap:wrap"><span class="tag tag-critical">LIVE</span><span class="tag tag-info">INTERACTIVE</span></div></div>' +

      '<div class="cd fi hover-lift neon-border"><div class="ci c2">' + I('brain') + '</div><h3>' + I('cpu') + ' AI Ensemble Weights</h3><p>Adjust the weights of the 5 AI models (LSTM, SVM, Isolation Forest, UEBA, Threat Intel) and see how they affect detection accuracy, false positive rate, and response time.</p><div style="margin-top:1rem">' +
      '<div style="margin-bottom:.75rem"><div style="display:flex;justify-content:space-between;margin-bottom:.25rem"><span style="font-size:.8125rem">LSTM</span><span style="font-size:.8125rem;color:var(--pri-l)">30%</span></div><div class="stat-bar"><div class="stat-bar-fill" style="width:30%;background:var(--g1)"></div></div></div>' +
      '<div style="margin-bottom:.75rem"><div style="display:flex;justify-content:space-between;margin-bottom:.25rem"><span style="font-size:.8125rem">SVM</span><span style="font-size:.8125rem;color:var(--sec)">20%</span></div><div class="stat-bar"><div class="stat-bar-fill" style="width:20%;background:var(--g2)"></div></div></div>' +
      '<div style="margin-bottom:.75rem"><div style="display:flex;justify-content:space-between;margin-bottom:.25rem"><span style="font-size:.8125rem">Isolation Forest</span><span style="font-size:.8125rem;color:var(--acc)">20%</span></div><div class="stat-bar"><div class="stat-bar-fill" style="width:20%;background:var(--g5)"></div></div></div>' +
      '<div style="margin-bottom:.75rem"><div style="display:flex;justify-content:space-between;margin-bottom:.25rem"><span style="font-size:.8125rem">UEBA</span><span style="font-size:.8125rem;color:var(--ok)">15%</span></div><div class="stat-bar"><div class="stat-bar-fill" style="width:15%;background:var(--g3)"></div></div></div>' +
      '<div><div style="display:flex;justify-content:space-between;margin-bottom:.25rem"><span style="font-size:.8125rem">Threat Intel</span><span style="font-size:.8125rem;color:var(--wr)">15%</span></div><div class="stat-bar"><div class="stat-bar-fill" style="width:15%;background:var(--g4)"></div></div></div>' +
      '</div></div>' +

      '<div class="cd fi hover-lift neon-border"><div class="ci c3">' + I('shield') + '</div><h3>' + I('zap') + ' MITRE ATT&CK Explorer</h3><p>Browse the 20+ MITRE ATT&CK techniques that SOCIRIS detects. Each technique includes detection logic, SOAR playbook mapping, and real-world example alerts.</p><div style="display:flex;gap:.5rem;margin-top:1rem;flex-wrap:wrap">' + ['T1110.001', 'T1059.001', 'T1048', 'T1486', 'T1003.001', 'T1071.001'].map(function(t) { return '<span class="tag tag-info">' + t + '</span>'; }).join('') + '</div></div>' +

      '<div class="cd fi hover-lift neon-border"><div class="ci c4">' + I('globe') + '</div><h3>' + I('radar') + ' OSINT Data Layers</h3><p>Toggle 16+ geospatial data layers on/off to see how OSINT fusion works. Each layer shows source, refresh rate, coverage, and integration with the 8-agent AI swarm.</p><div style="display:flex;gap:.5rem;margin-top:1rem;flex-wrap:wrap">' + ['OpenSky', 'AIS', 'USGS', 'NASA FIRMS', 'NOAA', 'BGP'].map(function(t) { return '<span class="tech-badge">' + I('globe') + ' ' + t + '</span>'; }).join('') + '</div></div>' +

      '<div class="cd fi hover-lift neon-border"><div class="ci c5">' + I('git-branch') + '</div><h3>' + I('repeat') + ' CD/CR Loop Simulator</h3><p>Watch the Continuous Detection/Continuous Response loop in action. Submit a test alert and follow it through detection → context → investigation → HITL → response → learning.</p><div style="display:flex;gap:.5rem;margin-top:1rem;flex-wrap:wrap"><span class="tag tag-info">SIMULATION</span></div></div>' +

      '<div class="cd fi hover-lift neon-border"><div class="ci c6">' + I('eye') + '</div><h3>' + I('scan-eye') + ' IRIS Adaptation Demo</h3><p>See how the IRIS concept works in practice. Adjust threat levels, asset criticality, and environmental conditions to watch SOCIRIS adapt its focus, sensitivity, and response.</p><div style="display:flex;gap:.5rem;margin-top:1rem;flex-wrap:wrap"><span class="tag tag-info">VISUAL</span></div></div>' +

      '</div></div></section>' +

      '<section class="sec sec-alt"><div class="ctn"><div class="sh"><span class="slb">' + I('code') + ' Code Samples</span><h2>Developer <span class="gt">Resources</span></h2></div>' +
      '<div class="cg2">' +
      '<div class="cd fi">' +
      '<h3 style="margin-bottom:1rem">' + I('terminal') + ' Trigger an Investigation via API</h3>' +
      codeBlock('bash', [
        '<span class="code-comment"># Submit an alert for AI investigation</span>',
        'curl -X POST https://api.sociris.io/v2/investigate \\',
        '  -H "Authorization: Bearer $SOCIRIS_TOKEN" \\',
        '  -H "Content-Type: application/json" \\',
        '  -d \'{',
        '    "tenant": "acme-corp",',
        '    "title": "Suspicious login from new location",',
        '    "severity": "high",',
        '    "source": {"ip": "91.234.x.x", "geo": "Moscow, RU"},',
        '    "asset": {"name": "dc-01", "criticality": "crown-jewel"}',
        '  }\'',
      ]) +
      '</div>' +
      '<div class="cd fi">' +
      '<h3 style="margin-bottom:1rem">' + I('webhook') + ' Receive Investigation Results</h3>' +
      codeBlock('python', [
        '<span class="code-comment"># Webhook handler for investigation results</span>',
        'from fastapi import FastAPI, Request',
        'import hmac, hashlib',
        '',
        'app = FastAPI()',
        '',
        '@app.post("/webhook")',
        'async def sociris_webhook(request: Request):',
        '    body = await request.body()',
        '    sig = request.headers.get("X-SOCIRIS-Signature")',
        '    expected = hmac.new(WEBHOOK_SECRET, body,',
        '                        hashlib.sha256).hexdigest()',
        '    if hmac.compare_digest(sig, expected):',
        '        event = await request.json()',
        '        await handle_investigation(event)',
      ]) +
      '</div>' +
      '</div></div></section>' +

      cta('Ready to Go Hands-On?', 'Start exploring SOCIRIS capabilities with a live demo.', 'Launch Demo', '#/demo', 'View Docs', '#/docs');
    },
    init: function() { SOCIRIS.demo.destroy(); }
  };

})();

/* Render the integration catalogue generated by scripts/build-showcase-integrations.py. */
SOCIRIS.renderIntegrationCatalog = function() {
  var grid = document.getElementById('integration-catalog-grid');
  var data = window.SOCIRIS_INTEGRATIONS;
  if (!grid || !data) return;
  var I = SOCIRIS.I;
  var kindBadge = { cli: 'CLI', api: 'API', platform: 'Service' };
  grid.innerHTML = data.categories.map(function(cat, ci) {
    return '<div style="grid-column:1/-1;margin:' + (ci ? '1.5rem' : '.5rem') + ' 0 0;display:flex;align-items:center;gap:.6rem"><span class="ci c' + ((ci % 8) + 1) + '" style="width:36px;height:36px">' + I(cat.icon) + '</span><h3 style="margin:0">' + cat.name + ' <span style="color:var(--tm);font-weight:500;font-size:.85rem">' + cat.tools.length + '</span></h3></div>' +
      cat.tools.map(function(t) {
        return '<div data-category="' + cat.id + '" class="integration-card fi hover-lift"><div class="ci c' + ((ci % 8) + 1) + '" style="width:48px;height:48px">' + I(cat.icon) + '</div><h4>' + t.name + '</h4><p>' + t.description + '</p>' +
          '<div style="display:flex;flex-wrap:wrap;gap:.4rem;margin-top:.6rem"><span style="font-size:.7rem;padding:.2rem .55rem;border-radius:999px;background:rgba(99,102,241,.15);color:var(--pri-l);font-weight:600">' + (kindBadge[t.kind] || t.kind) + '</span>' +
          t.produces.slice(0, 3).map(function(e) { return '<span style="font-size:.7rem;padding:.2rem .55rem;border-radius:999px;background:rgba(255,255,255,.05);color:var(--tm)">' + e + '</span>'; }).join('') + '</div></div>';
      }).join('');
  }).join('');
};
