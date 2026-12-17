const sources = [
  {
    title: "Maddison Project Database 2023",
    kind: "dataset",
    kindLabel: "Economic history dataset",
    status: "checked",
    statusLabel: "Documentation checked",
    summary: "Long-run comparative income and growth estimates; version 2023 covers 169 countries through 2022.",
    limit: "Context and scale only—not coordination, verification or institutional latency.",
    href: "https://www.rug.nl/ggdc/historicaldevelopment/maddison/releases/maddison-project-database-2023"
  },
  {
    title: "Uppsala Conflict Data Program",
    kind: "dataset",
    kindLabel: "Conflict data",
    status: "checked",
    statusLabel: "Documentation checked",
    summary: "Versioned organized-violence datasets with differing time periods and geographic resolutions.",
    limit: "Select one product and codebook; conflict is an outcome, not a capacity measure.",
    href: "https://ucdp.uu.se/downloads/"
  },
  {
    title: "Correlates of War",
    kind: "dataset",
    kindLabel: "Conflict & state-system data",
    status: "checked",
    statusLabel: "Terms checked",
    summary: "Separate products cover conflict, states, alliances and national capabilities.",
    limit: "Non-commercial restrictions; redistribution requires written permission.",
    href: "https://correlatesofwar.org/data-sets/"
  },
  {
    title: "World Values Survey · Wave 7",
    kind: "dataset",
    kindLabel: "Cross-national surveys",
    status: "checked",
    statusLabel: "Documentation checked",
    summary: "64 surveys in 2017–2022, covering 64 countries or societies and more than 80,000 respondents.",
    limit: "Periodic self-reports are not epistemic accuracy or verification performance; data cannot be redistributed.",
    href: "https://www.worldvaluessurvey.org/WVSContents.jsp?CMSID=Documentation"
  },
  {
    title: "International Telecommunication Union · ICT statistics",
    kind: "dataset",
    kindLabel: "Connectivity indicators",
    status: "limited",
    statusLabel: "Country terms unresolved",
    summary: "Official global/regional time series for selected ICT indicators run from 2005 to 2026.",
    limit: "Access and traffic are not actual message flow, verification or response; country-data terms still need review.",
    href: "https://www.itu.int/en/ITU-D/Statistics/Pages/stat/default.aspx"
  },
  {
    title: "ISTC & USTC",
    kind: "archive",
    kindLabel: "Historical print catalogues",
    status: "limited",
    statusLabel: "USTC scope verified · TDM restricted",
    summary: "USTC (St Andrews) tracks >1.6M European editions (1450–1700) in >20 languages; ISTC remains blocked by anti-bot challenge.",
    limit: "Site terms restrict automated TDM/scraping; catalogued editions are not circulation, verification or trust.",
    href: "../research/DATA_SOURCE_AUDIT.md"
  },
  {
    title: "V-Dem Dataset v16",
    kind: "dataset",
    kindLabel: "Institutional indicators",
    status: "checked",
    statusLabel: "Documentation checked",
    summary: "Released March 2026: 531 indicators and 251 indices across 179 countries through 2025 under CC BY-SA.",
    limit: "Expert-coded latent ratings include rater uncertainty; CC BY-SA requires compatible share-alike terms for bundled derivatives.",
    href: "https://www.v-dem.net/data/the-v-dem-dataset/"
  },
  {
    title: "Dittmar (2011) · Printing press and economic change",
    kind: "study",
    kindLabel: "Empirical study",
    status: "abstract",
    statusLabel: "Abstract checked",
    summary: "The abstract reports 60% faster city growth for early press adopters and an instrument based on distance from Mainz.",
    limit: "Positive economic growth finding rather than political strain; full-text identification and robustness review remains open.",
    href: "https://ideas.repec.org/a/oup/qjecon/v126y2011i3p1133-1172.html"
  },
  {
    title: "Becker, Pfaff & Rubin (2016) · Reformation survey",
    kind: "study",
    kindLabel: "Literature survey",
    status: "abstract",
    statusLabel: "Abstract checked",
    summary: "A social-science survey of Reformation adoption, diffusion and socioeconomic consequences.",
    limit: "The review and its cited evidence have not been read in full.",
    href: "https://ideas.repec.org/a/eee/exehis/v62y2016icp1-25.html"
  },
  {
    title: "Shannon (1948) · Communication theory",
    kind: "study",
    kindLabel: "Theoretical foundation",
    status: "metadata",
    statusLabel: "Citation metadata checked",
    summary: "A foundational lead for formal measures of information transmission and channel capacity.",
    limit: "Channel transmission is not, by itself, truth, verification, trust or institutional response; primary text not reviewed here.",
    href: "https://doi.org/10.1002/j.1538-7305.1948.tb01338.x"
  },
  {
    title: "Osiander (2001), Croxton (1999) & Philpott (2001) · 1648 debate",
    kind: "study",
    kindLabel: "Historiographical debate",
    status: "abstract",
    statusLabel: "Abstract & synthesis checked",
    summary: "Osiander and Croxton dispute a 1648 modern-sovereignty origin story; Philpott defends 1648 as an ideational pivot.",
    limit: "Historiography remains contested; 1648 cannot be coded as an uncontested binary institutional reset.",
    href: "../research/CRITICAL_CHALLENGES_AND_EXPANSION.md"
  },
  {
    title: "Hayek (1945) · The Use of Knowledge in Society",
    kind: "study",
    kindLabel: "Foundational theory",
    status: "metadata",
    statusLabel: "Citation verified",
    summary: "Verified in American Economic Review 35(4): 519–530 (Sept 1945), JSTOR stable ID 1809376.",
    limit: "Addresses distributed price-system coordination vs. central planning; does not validate a cross-era friction index.",
    href: "https://www.jstor.org/stable/1809376"
  },
  {
    title: "Johns (1998) · The Nature of the Book vs. Eisenstein",
    kind: "study",
    kindLabel: "Historical counter-evidence",
    status: "checked",
    statusLabel: "Critique synthesized",
    summary: "Challenges Eisenstein's press-first determinism, showing piracy and errata meant print reliability had to be socially built.",
    limit: "Microhistorical London focus; separates raw print volume from institutional verification norms.",
    href: "../research/CRITICAL_CHALLENGES_AND_EXPANSION.md"
  },
  {
    title: "Berry (2006) & Kornicki (1998) · Tokugawa print culture",
    kind: "study",
    kindLabel: "Historical counter-case",
    status: "checked",
    statusLabel: "Counter-case synthesized",
    summary: "Tokugawa Japan (1603–1867) combined booming commercial woodblock print and literacy with >250 years of domestic stability.",
    limit: "Falsifies claims that rapid print expansion deterministically drives institutional collapse.",
    href: "../research/CRITICAL_CHALLENGES_AND_EXPANSION.md"
  },
  {
    title: "Perrow (1984) · Normal Accidents & Redundancy Trap",
    kind: "study",
    kindLabel: "Systems theory",
    status: "checked",
    statusLabel: "Mechanism synthesized",
    summary: "Interactive complexity + tight coupling turns local faults into cascades; extra safety layers can add hidden failure paths.",
    limit: "Shows buffers are non-monotonic unless paired with modular decoupling (Simon 1962).",
    href: "../research/CRITICAL_CHALLENGES_AND_EXPANSION.md"
  },
  {
    title: "NIST NVD & VulnCheck · CVE enrichment backlog (2024–2025)",
    kind: "dataset",
    kindLabel: "Verification queue pilot",
    status: "checked",
    statusLabel: "Pilot metrics audited",
    summary: "CVE arrivals rose +263% (2020–2025); 93.4% of new CVEs went unanalyzed in May 2024 before NIST shifted to risk-based triage.",
    limit: "Reflects both surge volume and NIST institutional disruption; ~29,000 legacy CVEs marked 'not scheduled'.",
    href: "../research/DATA_SOURCE_AUDIT.md"
  },
  {
    title: "LBNL Queued Up (2025–2026) · U.S. grid interconnection queues",
    kind: "dataset",
    kindLabel: "Infrastructure queue pilot",
    status: "checked",
    statusLabel: "Documentation checked",
    summary: "~2.06 TW active across ~8,200 projects (end-2025); median wait reached 55 months in 2024 with 70%–77% historical withdrawal.",
    limit: "Speculative duplicate filings inflate nominal arrival rates; FERC Order 2023 introduces a structural regime break.",
    href: "https://emp.lbl.gov/queues"
  },
  {
    title: "DTCC · U.S. T+1 settlement transition (May 2024)",
    kind: "dataset",
    kindLabel: "Falsifying control pilot",
    status: "checked",
    statusLabel: "Operational results audited",
    summary: "Halving settlement time-to-impact left CNS fails at 1.90% (below 2.01% T+2 norm) as pre-trade affirmation hit 94.55%.",
    limit: "Falsifies naive deadline-compression claims: automated pre-verification neutralized the 50% shorter window.",
    href: "../research/DATA_SOURCE_AUDIT.md"
  }
];

const measures = [
  { name: "System scale", group: "demand", role: "Demand", indicator: "Population or number of connected entities", limit: "Scale has multiple dimensions; select and justify one per case." },
  { name: "System reach", group: "demand", role: "Demand", indicator: "Geographic extent or network reach", limit: "Definitions and coverage change across periods." },
  { name: "Workload arrival rate", group: "demand", role: "Demand", indicator: "Eligible tasks, transactions or events arriving per interval", limit: "Define eligibility, time unit and case mix." },
  { name: "Interdependence and coupling", group: "demand", role: "Demand", indicator: "Dependencies across consequential tasks or components", limit: "Do not treat contact alone as a consequential dependency." },
  { name: "Verified service throughput", group: "capacity", role: "Response capacity", indicator: "Eligible work completed to a stated quality standard per interval", limit: "Completion without independent quality checks is not verified service." },
  { name: "Backlog and work age", group: "capacity", role: "Response capacity", indicator: "Unresolved eligible work and its age distribution", limit: "Censoring, reopening and changing case definitions affect estimates." },
  { name: "Information transmission", group: "capacity", role: "Response cycle", indicator: "Time for information to travel from sender to recipient", limit: "Transmission speed is not decision or verification speed." },
  { name: "Decision-making", group: "capacity", role: "Response cycle", indicator: "Time from a documented trigger to a decision", limit: "Trigger and endpoint may be inconsistently recorded." },
  { name: "Verification", group: "capacity", role: "Response cycle", indicator: "Time and error rate for checking claims or system state", limit: "Verification may be selective; errors may go undetected." },
  { name: "Settlement finality", group: "capacity", role: "Response cycle", indicator: "Time to final and enforceable settlement", limit: "Legal and practical finality differ." },
  { name: "Institutional latency", group: "capacity", role: "Response capacity", indicator: "Time from a defined external change to documented response", limit: "Response is not equivalent to effectiveness or capacity." },
  { name: "Institutional capacity", group: "capacity", role: "Response capacity", indicator: "Observed ability to coordinate, implement and revise collective decisions", limit: "Formal rules and resources do not prove demonstrated capacity." },
  { name: "Modularity and boundary structure", group: "moderator", role: "Potential moderator", indicator: "Subsystem separation and cross-boundary dependencies", limit: "A network metric may miss authority or failure containment." },
  { name: "Redundancy and slack", group: "moderator", role: "Potential moderator", indicator: "Usable reserves or alternate response paths", limit: "Slack can be costly or endogenous; nominal reserves may be unusable." },
  { name: "Energy headroom", group: "moderator", role: "Context", indicator: "Energy supply relative to defined demand or reserve", limit: "Boundaries, conversions and uncertainty vary across periods." },
  { name: "Information-channel trust", group: "moderator", role: "Context", indicator: "Confidence in identified information sources or channels", limit: "Self-reported trust is not accuracy or reliability." },
  { name: "Institutional and interpersonal trust", group: "moderator", role: "Context", indicator: "Survey-reported confidence in specified institutions or people", limit: "Item wording varies; reported trust is not performance or capacity." },
  { name: "Time-to-impact", group: "outcome", role: "Timing", indicator: "Time before an action becomes ineffective or a state irreversible", limit: "Endpoint is case-specific and may be uncertain." },
  { name: "Coordination strain", group: "outcome", role: "Outcome", indicator: "Pre-specified failures, delays, disputes, losses or instability", limit: "Define independently of hypothesized inputs; reporting intensity changes." },
  { name: "Distribution of strain", group: "outcome", role: "Outcome", indicator: "Outcome rates or burdens by group position or exposure", limit: "Groups and denominators require justification." },
  { name: "Recording and observability change", group: "outcome", role: "Measurement context", indicator: "Changes in detection, reporting rules or archival coverage", limit: "Improved observation can raise recorded incidence without raising actual incidence." },
  { name: "Confounders and context", group: "moderator", role: "Context", indicator: "Case-specific factors such as conflict, scarcity, inequality or prior capacity", limit: "Select by theory; avoid indiscriminate control adjustment." },
  { name: "Arrival and service burstiness", group: "demand", role: "Demand", indicator: "Squared coefficients of variation of interarrival and service times (c_a^2, c_s^2)", limit: "Utilization alone cannot predict delay without dispersion; sensitive to batching." },
  { name: "Triage abandonment rate", group: "outcome", role: "Outcome", indicator: "Share of eligible arrivals deferred unverified or dropped from quality checks", limit: "Reflects explicit policy shifts as well as capacity shortfall; track downstream harm separately." }
];

const challenges = [
  {
    type: "disproof",
    typeLabel: "Mathematical disproof",
    outcome: "disproved",
    outcomeLabel: "Retired",
    title: "Draft friction ratio F & universal F > 1 threshold",
    finding: "Beyond placing latency I in the denominator, multiplying energy headroom and trust allows unbounded compensability—implying extra energy can offset zero verification.",
    implication: "Retire F as an analytical score; keep disaggregated process rates, backlogs and delay distributions."
  },
  {
    type: "disproof",
    typeLabel: "Queueing counterexample",
    outcome: "disproved",
    outcomeLabel: "Disproved",
    title: "Universal 0.70–0.85 utilization danger cutoff",
    finding: "By Kingman's G/G/1 approximation, expected delay scales with (c_a^2 + c_s^2)/2. A steady deterministic queue clears smoothly at ρ = 0.90; a bursty queue stalls at ρ = 0.55.",
    implication: "Measure arrival/service variance, finite buffers and triage rules rather than a single utilization band."
  },
  {
    type: "disproof",
    typeLabel: "Structural counter-mechanism",
    outcome: "disproved",
    outcomeLabel: "Non-monotonic",
    title: "Perrow's redundancy trap",
    finding: "In interactively complex, tightly coupled systems, adding extra safety or verification layers can create hidden failure paths that accelerate cascades (Perrow 1984).",
    implication: "Buffers reduce strain only when paired with modular decoupling (Simon 1962), not added blindly."
  },
  {
    type: "counter",
    typeLabel: "Historical counter-case",
    outcome: "counter",
    outcomeLabel: "Counters premise",
    title: "Tokugawa Japan (1603–1867) print boom & peace",
    finding: "Commercial woodblock publishing, lending libraries and temple-school literacy grew rapidly across Edo, Kyoto and Osaka alongside >250 years of domestic peace (Berry 2006; Kornicki 1998).",
    implication: "Print velocity and literacy growth do not deterministically trigger systemic breakdown."
  },
  {
    type: "counter",
    typeLabel: "Historiographical critique",
    outcome: "counter",
    outcomeLabel: "Refutes determinism",
    title: "Johns (1998) vs. Eisenstein & the 1648 debate",
    finding: "Early print lacked intrinsic 'fixity' due to piracy and errata (Johns 1998), Dittmar (2011) finds faster city growth rather than collapse, and 1648 sovereignty remains contested (Osiander 2001 vs. Philpott 2001).",
    implication: "Do not code 1450–1648 as a single uniform 'information velocity → collapse' spiral."
  },
  {
    type: "counter",
    typeLabel: "Prior-art novelty audit",
    outcome: "counter",
    outcomeLabel: "Narrowed claim",
    title: "Overlap with Tainter, Turchin, Ashby & Simon",
    finding: "Energetic diminishing returns (Tainter 1988), elite overproduction (Turchin), requisite variety (Ashby 1956) and modularity (Simon 1962) already explain generic scale-vs-capacity strain.",
    implication: "Surviving testable claim narrows to verification-triage collapse when arrival growth outpaces verified throughput."
  },
  {
    type: "pilot",
    typeLabel: "Stage-1 empirical pilot",
    outcome: "pilot",
    outcomeLabel: "Triage collapse observed",
    title: "NIST NVD CVE verification backlog (2024–2025)",
    finding: "CVE submissions jumped +263% (2020–2025). After a Feb 2024 slowdown, 93.4% of new CVEs went unanalyzed (May 2024); NIST eventually marked ~29,000 legacy CVEs 'not scheduled' and shifted to risk-based triage.",
    implication: "Strongest bounded pilot for testing asymmetric workload overload and epistemic triage abandonment."
  },
  {
    type: "pilot",
    typeLabel: "Stage-1 empirical pilot",
    outcome: "pilot",
    outcomeLabel: "Confounder test",
    title: "LBNL Queued Up U.S. grid queues (2008–2025)",
    finding: "Active queues reached ~2.06 TW (end-2025) with 55-month median wait times (2024) and 70%–77% historical withdrawal rates—driven partly by speculative duplicate applications.",
    implication: "Ideal testbed for separating physical/engineering study bottlenecks from endogenous arrival inflation."
  },
  {
    type: "pilot",
    typeLabel: "Falsifying control pilot",
    outcome: "pilot",
    outcomeLabel: "Falsifies naive model",
    title: "DTCC U.S. T+1 settlement transition (May 2024)",
    finding: "Cutting settlement windows by 50% (T+2 to T+1) kept CNS fail rates at 1.90% (below 2.01% T+2 baseline) and cut clearing funds 29% (-$3.7B) because pre-trade affirmation hit 94.55%.",
    implication: "Proves window compression does not cause strain when automated verification scales ahead of the deadline."
  }
];

const sourceGrid = document.querySelector("#source-grid");
const sourceSearch = document.querySelector("#source-search");
const sourceKind = document.querySelector("#source-kind");
const sourceStatus = document.querySelector("#source-status");
const sourceCount = document.querySelector("#source-count");
const measureGrid = document.querySelector("#measure-grid");
const measureSearch = document.querySelector("#measure-search");
const measureGroup = document.querySelector("#measure-group");
const measureCount = document.querySelector("#measure-count");
const challengeGrid = document.querySelector("#challenge-grid");
const challengeSearch = document.querySelector("#challenge-search");
const challengeType = document.querySelector("#challenge-type");
const challengeCount = document.querySelector("#challenge-count");

function createTextElement(tagName, className, text) {
  const element = document.createElement(tagName);
  if (className) {
    element.className = className;
  }
  element.textContent = text;
  return element;
}

function createSourceCard(source) {
  const card = document.createElement("article");
  card.className = "source-card";

  const top = document.createElement("div");
  top.className = "source-card-top";
  top.append(
    createTextElement("span", "source-kind", source.kindLabel),
    createTextElement("span", `source-status status-${source.status}`, source.statusLabel)
  );

  card.append(
    top,
    createTextElement("h3", "", source.title),
    createTextElement("p", "", source.summary),
    createTextElement("p", "source-limit", source.limit)
  );

  const link = createTextElement("a", "card-link", "Open source or audit ↗");
  link.href = source.href;
  link.rel = "noopener noreferrer";
  if (source.href.startsWith("http")) {
    link.target = "_blank";
  }
  card.append(link);
  return card;
}

function renderSources() {
  const query = sourceSearch.value.trim().toLowerCase();
  const kind = sourceKind.value;
  const status = sourceStatus.value;
  const visibleSources = sources.filter((source) => {
    const matchesQuery = `${source.title} ${source.summary} ${source.limit} ${source.kindLabel}`
      .toLowerCase()
      .includes(query);
    return matchesQuery
      && (kind === "all" || source.kind === kind)
      && (status === "all" || source.status === status);
  });

  sourceGrid.replaceChildren(
    ...(visibleSources.length
      ? visibleSources.map(createSourceCard)
      : [createTextElement("p", "empty-state", "No sources match those filters.")]
    )
  );
  sourceCount.textContent = `${visibleSources.length} of ${sources.length} mapped sources`;
}

function createMeasureCard(measure) {
  const card = document.createElement("article");
  card.className = "measure-card";
  card.append(
    createTextElement("span", "measure-role", measure.role),
    createTextElement("h3", "", measure.name),
    createTextElement("p", "", measure.indicator),
    createTextElement("p", "measure-limit", measure.limit)
  );
  return card;
}

function renderMeasures() {
  const query = measureSearch.value.trim().toLowerCase();
  const group = measureGroup.value;
  const visibleMeasures = measures.filter((measure) => {
    const matchesQuery = `${measure.name} ${measure.role} ${measure.indicator} ${measure.limit}`
      .toLowerCase()
      .includes(query);
    return matchesQuery && (group === "all" || measure.group === group);
  });

  measureGrid.replaceChildren(
    ...(visibleMeasures.length
      ? visibleMeasures.map(createMeasureCard)
      : [createTextElement("p", "empty-state", "No candidate measures match those filters.")]
    )
  );
  measureCount.textContent = `${visibleMeasures.length} of ${measures.length} candidate constructs · all proposed`;
}

function createChallengeCard(item) {
  const card = document.createElement("article");
  card.className = "challenge-card";

  const top = document.createElement("div");
  top.className = "source-card-top";
  top.append(
    createTextElement("span", "source-kind", item.typeLabel),
    createTextElement("span", `source-status outcome-${item.outcome}`, item.outcomeLabel)
  );

  card.append(
    top,
    createTextElement("h3", "", item.title),
    createTextElement("p", "", item.finding),
    createTextElement("p", "source-limit", item.implication)
  );
  return card;
}

function renderChallenges() {
  const query = challengeSearch.value.trim().toLowerCase();
  const type = challengeType.value;
  const visibleChallenges = challenges.filter((item) => {
    const matchesQuery = `${item.title} ${item.finding} ${item.implication} ${item.typeLabel}`
      .toLowerCase()
      .includes(query);
    return matchesQuery && (type === "all" || item.type === type);
  });

  challengeGrid.replaceChildren(
    ...(visibleChallenges.length
      ? visibleChallenges.map(createChallengeCard)
      : [createTextElement("p", "empty-state", "No challenges or pilots match those filters.")]
    )
  );
  challengeCount.textContent = `${visibleChallenges.length} of ${challenges.length} critical checks & bounded pilots`;
}

sourceSearch.addEventListener("input", renderSources);
sourceKind.addEventListener("change", renderSources);
sourceStatus.addEventListener("change", renderSources);
measureSearch.addEventListener("input", renderMeasures);
measureGroup.addEventListener("change", renderMeasures);
challengeSearch.addEventListener("input", renderChallenges);
challengeType.addEventListener("change", renderChallenges);

renderSources();
renderMeasures();
renderChallenges();

const presets = {
  all: {
    badge: "Multi-epoch & pilot overlay",
    basis: "Drag sphere to rotate · click any orbital node to inspect",
    title: "All Epochs & Bounded Pilots Together",
    description: "Compares historical candidate windows (illustrative), the Tokugawa counter-case, modern empirical pilots, and the dashed 2026–2035 scenario envelope in one 3D shell space. Shells are not on one common empirical scale.",
    lambda: 1.75,
    mu: 1.25,
    burst: 2.2,
    modularity: 0.50,
    buffers: 0.45,
    window: 1.00
  },
  nvd: {
    badge: "Empirical pilot · Triage collapse",
    basis: "NIST NVD & VulnCheck 2020–2025 operational records",
    title: "2024–2025 · NIST NVD CVE Verification Backlog",
    description: "CVE submissions surged +263% (2020–2025). After a Feb 2024 disruption, 93.4% of new CVEs went unanalyzed (May 2024). Even +45% higher 2025 output could not clear the queue, forcing risk-based triage and ~29,000 'not scheduled' CVEs.",
    lambda: 2.45,
    mu: 1.00,
    burst: 3.2,
    modularity: 0.30,
    buffers: 0.35,
    window: 0.70
  },
  queued: {
    badge: "Empirical pilot · Queue delay & attrition",
    basis: "LBNL Queued Up 2025 & 2026 project-level data",
    title: "2008–2025 · U.S. Grid Interconnection Queues",
    description: "Active queues reached ~2.06 TW across ~8,200 projects (end-2025) with 55-month median wait times (2024) and 70%–77% historical withdrawal rates—amplified by speculative duplicate filings inflating nominal arrival rates.",
    lambda: 2.15,
    mu: 0.85,
    burst: 2.6,
    modularity: 0.45,
    buffers: 0.50,
    window: 0.85
  },
  t1: {
    badge: "Falsifying empirical control",
    basis: "DTCC & SEC post-T+1 operational metrics (May–July 2024)",
    title: "May 2024 · U.S. Securities T+1 Settlement Transition",
    description: "Halving the settlement window (T+2 to T+1) tested deadline compression. Pre-trade affirmation automation reached 94.55%, keeping CNS fails at 1.90% (below the 2.01% T+2 baseline) and cutting clearing funds 29% (-$3.7B).",
    lambda: 1.25,
    mu: 1.75,
    burst: 0.35,
    modularity: 0.85,
    buffers: 0.45,
    window: 0.50
  },
  tokugawa: {
    badge: "Historical counter-case · Illustrative",
    basis: "Berry (2006) & Kornicki (1998) — non-numerical synthesis",
    title: "1603–1867 · Tokugawa Japan Print Counter-Case",
    description: "Commercial woodblock publishing, lending libraries and temple-school literacy boomed alongside >250 years of domestic peace. Modular political containment and hybrid manuscript/print rules prevented systemic collapse.",
    lambda: 1.65,
    mu: 1.50,
    burst: 1.1,
    modularity: 0.88,
    buffers: 0.40,
    window: 1.35
  },
  print: {
    badge: "Historical candidate · Illustrative",
    basis: "Johns (1998), Dittmar (2011), Rubin (2014), Osiander (2001)",
    title: "1450–1648 · Early Print & Institutional Change",
    description: "Illustrative mapping only. Johns (1998) shows early print lacked reliability due to piracy and errata; Dittmar (2011) reports faster city growth; 1648 'Westphalian' reset coding remains histographically contested.",
    lambda: 1.75,
    mu: 1.05,
    burst: 2.8,
    modularity: 0.25,
    buffers: 0.30,
    window: 0.80
  },
  industrial: {
    badge: "Historical candidate · Illustrative",
    basis: "Rail, telegraph, finance & Perrow coupling dynamics",
    title: "1840–1945 · Industrial Networks & Tight Coupling",
    description: "Illustrative mapping of tighter rail, telegraph and financial synchronization. When extra procedural layers are added without modular circuit breakers, Perrow's redundancy trap raises cascade risk.",
    lambda: 2.00,
    mu: 1.30,
    burst: 2.4,
    modularity: 0.35,
    buffers: 0.65,
    window: 0.75
  },
  digital: {
    badge: "Historical candidate · Illustrative",
    basis: "High-frequency digital, algorithmic & AI connectivity",
    title: "1970–2026 · Digital & Algorithmic Acceleration",
    description: "Illustrative mapping of rapid information velocity, high burstiness and shrinking human verification windows. Ends at the 2026 boundary separating historical candidates from scenario monitoring.",
    lambda: 2.60,
    mu: 1.45,
    burst: 4.2,
    modularity: 0.40,
    buffers: 0.70,
    window: 0.45
  },
  scenario: {
    badge: "Scenario only · No forecast",
    basis: "2026–2035 exploratory sandbox (non-predictive)",
    title: "2026–2035 · Prospective Scenario Sandbox",
    description: "Scenario exploration only—assumes no transition date or outcome. Adjust modular decoupling, verified throughput and burstiness to inspect conditions that separate triage collapse from containment.",
    lambda: 2.20,
    mu: 1.40,
    burst: 3.4,
    modularity: 0.55,
    buffers: 0.55,
    window: 0.65
  }
};

const overlayNodes = [
  { key: "t1", label: "DTCC T+1 (2024)", short: "T+1", radius: 0.64, tilt: 0.25, speed: 0.6, color: "#16776f", dashed: false },
  { key: "tokugawa", label: "Tokugawa (1603–1867)", short: "Tokugawa", radius: 0.76, tilt: -0.35, speed: 0.45, color: "#2b6e7d", dashed: false },
  { key: "print", label: "Print Era (1450–1648)", short: "1450–1648", radius: 0.90, tilt: 0.55, speed: 0.55, color: "#3b5f73", dashed: false },
  { key: "industrial", label: "Industrial (1840–1945)", short: "1840–1945", radius: 1.02, tilt: -0.60, speed: 0.7, color: "#4b5d6c", dashed: false },
  { key: "queued", label: "LBNL Queues (2008–25)", short: "Grid Queues", radius: 1.14, tilt: 0.15, speed: 0.8, color: "#a76b1b", dashed: false },
  { key: "nvd", label: "NIST NVD (2024–25)", short: "NIST NVD", radius: 1.24, tilt: -0.22, speed: 0.95, color: "#994e48", dashed: false },
  { key: "digital", label: "Digital/AI (1970–2026)", short: "1970–2026", radius: 1.33, tilt: 0.42, speed: 1.05, color: "#153b4a", dashed: false },
  { key: "scenario", label: "Scenario (2026–2035)", short: "2026–35", radius: 1.44, tilt: -0.45, speed: 0.5, color: "#a76b1b", dashed: true }
];

const spiralCanvas = document.querySelector("#spiral-canvas");
const trajectoryCanvas = document.querySelector("#trajectory-canvas");
const epochTabs = Array.from(document.querySelectorAll(".epoch-tab"));
const simPlayBtn = document.querySelector("#sim-play-btn");
const simStepBtn = document.querySelector("#sim-step-btn");
const simResetBtn = document.querySelector("#sim-reset-btn");

const sliderEls = {
  lambda: document.querySelector("#input-lambda"),
  mu: document.querySelector("#input-mu"),
  burst: document.querySelector("#input-burst"),
  modularity: document.querySelector("#input-modularity"),
  buffers: document.querySelector("#input-buffers"),
  window: document.querySelector("#input-window")
};

const valEls = {
  lambda: document.querySelector("#val-lambda"),
  mu: document.querySelector("#val-mu"),
  burst: document.querySelector("#val-burst"),
  modularity: document.querySelector("#val-modularity"),
  buffers: document.querySelector("#val-buffers"),
  window: document.querySelector("#val-window")
};

const presetBadgeEl = document.querySelector("#preset-badge");
const presetBasisEl = document.querySelector("#preset-basis");
const presetTitleEl = document.querySelector("#preset-title");
const presetDescEl = document.querySelector("#preset-description");
const outRhoEl = document.querySelector("#out-rho");
const outKingmanEl = document.querySelector("#out-kingman");
const outTriageEl = document.querySelector("#out-triage");
const outCascadeEl = document.querySelector("#out-cascade");
const outRegimeEl = document.querySelector("#output-regime");
const outDiagEl = document.querySelector("#output-diagnostic");

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const simState = {
  presetKey: "all",
  lambda: presets.all.lambda,
  mu: presets.all.mu,
  burst: presets.all.burst,
  modularity: presets.all.modularity,
  buffers: presets.all.buffers,
  window: presets.all.window,
  yaw: 0.42,
  pitch: 0.34,
  phase: 0,
  playing: !prefersReducedMotion,
  dragging: false,
  dragMoved: false,
  lastPointerX: 0,
  lastPointerY: 0,
  hitTargets: []
};

function computeModelOutputs(state) {
  const rho = state.lambda / state.mu;
  const boundedRho = Math.min(rho, 0.94);
  const kingmanSub = (boundedRho / (1 - boundedRho)) * (state.burst / 2) * (1 / state.mu);
  const overloadPenalty = rho > 0.94 ? (rho - 0.94) * (4.5 + state.burst * 0.85) : 0;
  const kingmanIndex = Math.min(25, kingmanSub + overloadPenalty);

  const redundancyTrap = Math.max(0, state.buffers - 0.4) * Math.max(0, 0.55 - state.modularity) * 2.1;
  const effectiveBuffer = state.buffers * state.modularity - redundancyTrap * 0.55;
  const windowPressure = Math.max(0, (kingmanIndex * 0.16) - state.window);

  const rawTriage = Math.max(0, (rho - 1) * 0.58 + windowPressure * 0.24 - effectiveBuffer * 0.28);
  const triageShare = Math.min(96, Math.round(rawTriage * 1000) / 10);

  const couplingCascade = Math.min(
    1,
    Math.max(
      0.04,
      (1 - state.modularity) * 0.52 + redundancyTrap * 0.48 + (rho > 1 ? 0.14 : 0) + (1 / state.window - 0.75) * 0.12 - effectiveBuffer * 0.18
    )
  );

  let regime = "Nominal";
  let regimeClass = "regime-nominal";
  if (triageShare >= 20 || rho >= 1.25 || couplingCascade >= 0.68) {
    regime = "Overload · Triage shedding";
    regimeClass = "regime-overload";
  } else if (rho >= 0.85 || kingmanIndex >= 2.6 || couplingCascade >= 0.45) {
    regime = "Near saturation · Variance risk";
    regimeClass = "regime-caution";
  }

  let diagnostic = "";
  if (redundancyTrap > 0.18) {
    diagnostic = `Perrow redundancy trap active: extra buffer layers (${state.buffers.toFixed(2)}) with low modularity (${state.modularity.toFixed(2)}) add interactive coupling instead of damping cascades.`;
  } else if (triageShare >= 20) {
    diagnostic = `Arrivals exceed verified capacity (ρᵥ = ${rho.toFixed(2)}): queues saturate and ${triageShare.toFixed(1)}% of workload sheds unverified (epistemic triage collapse).`;
  } else if (rho < 0.85 && kingmanIndex > 2.4) {
    diagnostic = `Utilization is below 0.85 (ρᵥ = ${rho.toFixed(2)}), yet burstiness (${state.burst.toFixed(1)}) drives high Kingman delay (${kingmanIndex.toFixed(2)})—disproving fixed ρ cutoffs.`;
  } else if (state.window <= 0.6 && rho < 0.85 && state.burst < 0.8) {
    diagnostic = `Compressed time-to-impact (${state.window.toFixed(2)}×) remains stable because low burstiness and pre-deadline capacity (μ > λ) absorb the shorter window (DTCC T+1 pattern).`;
  } else {
    diagnostic = `Verified capacity (${state.mu.toFixed(2)}×) and modular decoupling (${state.modularity.toFixed(2)}) currently contain arrival bursts within the ${state.window.toFixed(2)}× decision window.`;
  }

  return { rho, kingmanIndex, triageShare, couplingCascade, redundancyTrap, regime, regimeClass, diagnostic };
}

function project3D(x, y, z, cx, cy, scale) {
  const cosY = Math.cos(simState.yaw);
  const sinY = Math.sin(simState.yaw);
  const x1 = x * cosY - z * sinY;
  const z1 = x * sinY + z * cosY;

  const cosX = Math.cos(simState.pitch);
  const sinX = Math.sin(simState.pitch);
  const y2 = y * cosX - z1 * sinX;
  const z2 = y * sinX + z1 * cosX;

  const fov = 4.2;
  const factor = fov / (fov + z2);
  return {
    x: cx + x1 * scale * factor,
    y: cy + y2 * scale * factor,
    z: z2,
    scale: factor
  };
}

function syncCanvasResolution(canvas, cssWidth, cssHeight) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const targetW = Math.round(cssWidth * dpr);
  const targetH = Math.round(cssHeight * dpr);
  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW;
    canvas.height = targetH;
  }
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return ctx;
}

function drawWireSphere(ctx, cx, cy, radius, scale, color, alpha, dashed, segments) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.globalAlpha = alpha;
  ctx.lineWidth = 1;
  ctx.setLineDash(dashed ? [4, 5] : []);

  const latSteps = [-0.65, -0.32, 0, 0.32, 0.65];
  latSteps.forEach((latFrac) => {
    const r = radius * Math.cos(latFrac * Math.PI * 0.5);
    const y = radius * Math.sin(latFrac * Math.PI * 0.5);
    ctx.beginPath();
    for (let i = 0; i <= 40; i += 1) {
      const theta = (i / 40) * Math.PI * 2;
      const p = project3D(r * Math.cos(theta), y, r * Math.sin(theta), cx, cy, scale);
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();
  });

  for (let m = 0; m < segments; m += 1) {
    const phi = (m / segments) * Math.PI;
    ctx.beginPath();
    for (let i = 0; i <= 36; i += 1) {
      const theta = (i / 36) * Math.PI * 2;
      const x = radius * Math.sin(theta) * Math.cos(phi);
      const y = radius * Math.cos(theta);
      const z = radius * Math.sin(theta) * Math.sin(phi);
      const p = project3D(x, y, z, cx, cy, scale);
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();
  }
  ctx.restore();
}

function drawSpiralArm(ctx, cx, cy, scale, opts) {
  const { radiusStart, radiusEnd, turns, phaseOffset, tilt, color, width, dashed, particles, particleColor } = opts;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.setLineDash(dashed ? [5, 5] : []);
  ctx.beginPath();

  const steps = 90;
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    const angle = t * turns * Math.PI * 2 + phaseOffset;
    const r = radiusStart + (radiusEnd - radiusStart) * t;
    const yBase = (t - 0.5) * 0.9 * Math.sin(angle * 0.5 + tilt);
    const x = r * Math.cos(angle);
    const z = r * Math.sin(angle);
    const y = yBase * Math.cos(tilt) + z * Math.sin(tilt) * 0.25;
    const p = project3D(x, y, z, cx, cy, scale);
    if (i === 0) ctx.moveTo(p.x, p.y);
    else ctx.lineTo(p.x, p.y);
  }
  ctx.stroke();

  if (particles > 0) {
    ctx.setLineDash([]);
    for (let k = 0; k < particles; k += 1) {
      const t = ((simState.phase * 0.18 + k / particles) % 1);
      const angle = t * turns * Math.PI * 2 + phaseOffset;
      const r = radiusStart + (radiusEnd - radiusStart) * t;
      const yBase = (t - 0.5) * 0.9 * Math.sin(angle * 0.5 + tilt);
      const x = r * Math.cos(angle);
      const z = r * Math.sin(angle);
      const y = yBase * Math.cos(tilt) + z * Math.sin(tilt) * 0.25;
      const p = project3D(x, y, z, cx, cy, scale);
      ctx.fillStyle = particleColor;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2.8 * p.scale, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawSpiralStage() {
  if (!spiralCanvas) return;
  const rect = spiralCanvas.getBoundingClientRect();
  const w = Math.max(300, rect.width || 760);
  const h = Math.round(w * (460 / 760));
  const ctx = syncCanvasResolution(spiralCanvas, w, h);

  ctx.clearRect(0, 0, w, h);
  const cx = w * 0.5;
  const cy = h * 0.51;
  const scale = Math.min(w, h) * 0.28;
  const metrics = computeModelOutputs(simState);

  simState.hitTargets = [];

  if (simState.presetKey === "all") {
    drawWireSphere(ctx, cx, cy, 0.45, scale, "#16776f", 0.22, false, 4);
    drawWireSphere(ctx, cx, cy, 1.44, scale, "#a76b1b", 0.24, true, 6);

    overlayNodes.forEach((node, idx) => {
      const r = node.radius * (0.92 + (simState.lambda - 1.5) * 0.04);
      ctx.save();
      ctx.strokeStyle = node.color;
      ctx.lineWidth = node.dashed ? 1.4 : 1.7;
      ctx.globalAlpha = node.dashed ? 0.8 : 0.72;
      ctx.setLineDash(node.dashed ? [5, 5] : []);
      ctx.beginPath();
      for (let i = 0; i <= 64; i += 1) {
        const theta = (i / 64) * Math.PI * 2;
        const x = r * Math.cos(theta);
        const y = r * Math.sin(theta) * Math.sin(node.tilt);
        const z = r * Math.sin(theta) * Math.cos(node.tilt);
        const p = project3D(x, y, z, cx, cy, scale);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();

      const orbAngle = simState.phase * 0.28 * node.speed + idx * 0.85;
      const ox = r * Math.cos(orbAngle);
      const oy = r * Math.sin(orbAngle) * Math.sin(node.tilt);
      const oz = r * Math.sin(orbAngle) * Math.cos(node.tilt);
      const p = project3D(ox, oy, oz, cx, cy, scale);

      ctx.setLineDash([]);
      ctx.globalAlpha = 1;
      ctx.fillStyle = node.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 5.5 * p.scale, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#182b36";
      ctx.font = "600 11px ui-sans-serif, system-ui, sans-serif";
      ctx.fillText(node.short, p.x + 8, p.y + 4);
      ctx.restore();

      simState.hitTargets.push({ key: node.key, x: p.x, y: p.y, r: 18 });
    });

    ctx.fillStyle = "#60737d";
    ctx.font = "600 11px ui-sans-serif, system-ui, sans-serif";
    ctx.fillText("2026 Boundary (outer dashed shell = scenario only)", 16, h - 14);
    return;
  }

  const innerR = 0.42 + simState.mu * 0.22;
  const outerR = Math.max(innerR + 0.16, 0.72 + simState.lambda * 0.26);
  const sectorCount = Math.max(3, Math.round(3 + simState.modularity * 7));

  drawWireSphere(ctx, cx, cy, outerR, scale, "#153b4a", 0.18, simState.presetKey === "scenario", 6);
  drawWireSphere(ctx, cx, cy, innerR, scale, "#16776f", 0.34, false, sectorCount);

  drawSpiralArm(ctx, cx, cy, scale, {
    radiusStart: outerR * 1.05,
    radiusEnd: innerR * 0.96,
    turns: 1.65,
    phaseOffset: simState.phase * 0.45,
    tilt: 0.32,
    color: "#153b4a",
    width: 2.1,
    dashed: false,
    particles: Math.round(4 + simState.lambda * 4),
    particleColor: "#153b4a"
  });

  drawSpiralArm(ctx, cx, cy, scale, {
    radiusStart: innerR * 0.85,
    radiusEnd: innerR * 1.04,
    turns: 1.25,
    phaseOffset: -simState.phase * 0.35 + Math.PI,
    tilt: -0.28,
    color: "#16776f",
    width: 2.2,
    dashed: false,
    particles: Math.round(3 + simState.mu * 3),
    particleColor: "#16776f"
  });

  if (metrics.rho > 0.85 || metrics.kingmanIndex > 2.2) {
    const backlogR = innerR + (outerR - innerR) * 0.45;
    ctx.save();
    ctx.strokeStyle = metrics.rho > 1.15 ? "#994e48" : "#a76b1b";
    ctx.lineWidth = 2 + Math.min(3.5, metrics.kingmanIndex * 0.35);
    ctx.globalAlpha = 0.72;
    ctx.beginPath();
    for (let i = 0; i <= 48; i += 1) {
      const th = (i / 48) * Math.PI * 2;
      const p = project3D(backlogR * Math.cos(th), 0, backlogR * Math.sin(th), cx, cy, scale);
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();
    ctx.restore();
  }

  if (metrics.redundancyTrap > 0.14) {
    ctx.save();
    ctx.strokeStyle = "#994e48";
    ctx.lineWidth = 1.4;
    ctx.setLineDash([3, 4]);
    ctx.globalAlpha = Math.min(0.85, 0.3 + metrics.redundancyTrap);
    for (let j = 0; j < 6; j += 1) {
      const a1 = (j / 6) * Math.PI * 2 + simState.phase * 0.2;
      const a2 = a1 + 1.15;
      const p1 = project3D(innerR * Math.cos(a1), 0.2, innerR * Math.sin(a1), cx, cy, scale);
      const p2 = project3D(outerR * Math.cos(a2), -0.25, outerR * Math.sin(a2), cx, cy, scale);
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
    }
    ctx.restore();
  }

  if (metrics.triageShare > 8) {
    const shedCount = Math.max(2, Math.round(metrics.triageShare / 12));
    drawSpiralArm(ctx, cx, cy, scale, {
      radiusStart: innerR * 1.02,
      radiusEnd: outerR * 1.32,
      turns: 0.9,
      phaseOffset: simState.phase * 0.65 + 1.2,
      tilt: 0.55,
      color: "#994e48",
      width: 1.8,
      dashed: true,
      particles: shedCount,
      particleColor: "#994e48"
    });
  }

  ctx.fillStyle = "#47606a";
  ctx.font = "600 11px ui-sans-serif, system-ui, sans-serif";
  ctx.fillText(
    `Outer shell: λ = ${simState.lambda.toFixed(2)}× · Inner core: μ = ${simState.mu.toFixed(2)}× (${sectorCount} modular sectors)`,
    16,
    h - 14
  );
}

function drawTrajectoryChart() {
  if (!trajectoryCanvas) return;
  const rect = trajectoryCanvas.getBoundingClientRect();
  const w = Math.max(300, rect.width || 760);
  const h = Math.round(w * (150 / 760));
  const ctx = syncCanvasResolution(trajectoryCanvas, w, h);

  ctx.clearRect(0, 0, w, h);
  const padL = 38;
  const padR = 16;
  const padT = 16;
  const padB = 24;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const steps = 24;
  const arrivals = [];
  const verified = [];
  const triageLoss = [];
  let backlog = 0;

  for (let i = 0; i < steps; i += 1) {
    const burstWave = Math.sin(i * 1.35 + 0.4) * 0.5 + Math.cos(i * 2.15) * 0.5;
    const spike = Math.max(0, burstWave) * (simState.burst * 0.28);
    const arr = Math.max(0.15, simState.lambda * (0.82 + spike));
    const available = arr + backlog;
    const served = Math.min(available, simState.mu);
    const excess = Math.max(0, available - served);
    const bufferCap = Math.max(0.15, simState.buffers * simState.modularity * 1.6);
    const shed = Math.max(0, excess - bufferCap);
    backlog = Math.min(bufferCap, excess);

    arrivals.push(arr);
    verified.push(served);
    triageLoss.push(shed);
  }

  const maxY = Math.max(2.6, ...arrivals, simState.mu * 1.15);

  ctx.strokeStyle = "#e3ece8";
  ctx.lineWidth = 1;
  [0, 0.5, 1].forEach((f) => {
    const y = padT + plotH * (1 - f);
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(padL + plotW, y);
    ctx.stroke();
  });

  const xOf = (idx) => padL + (idx / (steps - 1)) * plotW;
  const yOf = (val) => padT + plotH * (1 - Math.min(1, val / maxY));

  ctx.fillStyle = "rgba(153, 78, 72, 0.16)";
  ctx.beginPath();
  ctx.moveTo(xOf(0), yOf(0));
  triageLoss.forEach((v, i) => ctx.lineTo(xOf(i), yOf(v)));
  ctx.lineTo(xOf(steps - 1), yOf(0));
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = "#16776f";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  verified.forEach((v, i) => {
    if (i === 0) ctx.moveTo(xOf(i), yOf(v));
    else ctx.lineTo(xOf(i), yOf(v));
  });
  ctx.stroke();

  ctx.strokeStyle = "#153b4a";
  ctx.lineWidth = 1.8;
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  arrivals.forEach((v, i) => {
    if (i === 0) ctx.moveTo(xOf(i), yOf(v));
    else ctx.lineTo(xOf(i), yOf(v));
  });
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = "#60737d";
  ctx.font = "600 10px ui-monospace, SFMono-Regular, monospace";
  ctx.fillText("0", 12, padT + plotH + 3);
  ctx.fillText(`${maxY.toFixed(1)}×`, 6, padT + 6);
  ctx.fillText("t=1", padL, h - 6);
  ctx.fillText("t=24 cycles", w - 78, h - 6);

  ctx.fillStyle = "#153b4a";
  ctx.fillText("-- Arrivals", padL + 8, padT + 10);
  ctx.fillStyle = "#16776f";
  ctx.fillText("— Verified", padL + 84, padT + 10);
  ctx.fillStyle = "#994e48";
  ctx.fillText("■ Unverified triage shed", padL + 158, padT + 10);
}

function updateLiveOutputs() {
  valEls.lambda.textContent = `${simState.lambda.toFixed(2)}×`;
  valEls.mu.textContent = `${simState.mu.toFixed(2)}×`;
  valEls.burst.textContent = simState.burst.toFixed(2);
  valEls.modularity.textContent = simState.modularity.toFixed(2);
  valEls.buffers.textContent = simState.buffers.toFixed(2);
  valEls.window.textContent = `${simState.window.toFixed(2)}×`;

  const metrics = computeModelOutputs(simState);
  outRhoEl.textContent = metrics.rho.toFixed(2);
  outKingmanEl.textContent = metrics.kingmanIndex.toFixed(2);
  outTriageEl.textContent = `${metrics.triageShare.toFixed(1)}%`;
  outCascadeEl.textContent = metrics.couplingCascade.toFixed(2);

  outRegimeEl.textContent = metrics.regime;
  outRegimeEl.className = `regime-label ${metrics.regimeClass}`;
  outDiagEl.textContent = metrics.diagnostic;

  drawTrajectoryChart();
  drawSpiralStage();
}

function applyPreset(key) {
  const p = presets[key];
  if (!p) return;
  simState.presetKey = key;
  simState.lambda = p.lambda;
  simState.mu = p.mu;
  simState.burst = p.burst;
  simState.modularity = p.modularity;
  simState.buffers = p.buffers;
  simState.window = p.window;

  Object.keys(sliderEls).forEach((k) => {
    sliderEls[k].value = String(p[k]);
  });

  epochTabs.forEach((tab) => {
    const active = tab.dataset.preset === key;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", active ? "true" : "false");
  });

  presetBadgeEl.textContent = p.badge;
  presetBasisEl.textContent = p.basis;
  presetTitleEl.textContent = p.title;
  presetDescEl.textContent = p.description;

  updateLiveOutputs();
}

epochTabs.forEach((tab) => {
  tab.addEventListener("click", () => applyPreset(tab.dataset.preset));
});

Object.keys(sliderEls).forEach((k) => {
  sliderEls[k].addEventListener("input", (e) => {
    simState[k] = Number.parseFloat(e.target.value);
    updateLiveOutputs();
  });
});

if (simPlayBtn) {
  simPlayBtn.textContent = simState.playing ? "Pause orbit" : "Play orbit";
  simPlayBtn.addEventListener("click", () => {
    simState.playing = !simState.playing;
    simPlayBtn.textContent = simState.playing ? "Pause orbit" : "Play orbit";
  });
}

if (simStepBtn) {
  simStepBtn.addEventListener("click", () => {
    simState.phase += 0.35;
    simState.yaw += 0.14;
    drawSpiralStage();
  });
}

if (simResetBtn) {
  simResetBtn.addEventListener("click", () => applyPreset(simState.presetKey));
}

if (spiralCanvas) {
  spiralCanvas.addEventListener("pointerdown", (e) => {
    simState.dragging = true;
    simState.dragMoved = false;
    simState.lastPointerX = e.clientX;
    simState.lastPointerY = e.clientY;
    spiralCanvas.setPointerCapture(e.pointerId);
  });

  spiralCanvas.addEventListener("pointermove", (e) => {
    if (!simState.dragging) return;
    const dx = e.clientX - simState.lastPointerX;
    const dy = e.clientY - simState.lastPointerY;
    if (Math.abs(dx) + Math.abs(dy) > 3) {
      simState.dragMoved = true;
    }
    simState.yaw += dx * 0.008;
    simState.pitch = Math.max(-1.1, Math.min(1.1, simState.pitch + dy * 0.008));
    simState.lastPointerX = e.clientX;
    simState.lastPointerY = e.clientY;
    drawSpiralStage();
  });

  spiralCanvas.addEventListener("pointerup", (e) => {
    if (!simState.dragMoved && simState.presetKey === "all") {
      const rect = spiralCanvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      const hit = simState.hitTargets.find((t) => Math.hypot(px - t.x, py - t.y) <= t.r);
      if (hit) {
        applyPreset(hit.key);
      }
    }
    simState.dragging = false;
  });
}

function animateSpiral() {
  if (simState.playing && !simState.dragging) {
    simState.phase += 0.032;
    simState.yaw += 0.0035;
    drawSpiralStage();
  }
  window.requestAnimationFrame(animateSpiral);
}

window.addEventListener("resize", () => {
  drawTrajectoryChart();
  drawSpiralStage();
});

applyPreset("all");
window.requestAnimationFrame(animateSpiral);
