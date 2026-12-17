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
    title: "NIST NVD 2.0 & CISA KEV · CVE verification census (2019–2026)",
    kind: "dataset",
    kindLabel: "Verification queue pilot",
    status: "checked",
    statusLabel: "Full census audited",
    summary: "2026 arrivals surged +146.9% to 108,094 non-rejected CVEs; verified output rebounded +63.2% to 42,553, yet 51.78% (55,970) remained unanalyzed/deferred—while CISA KEV triage kept KEV backlog at 1.44% (OR = 54.5×).",
    limit: "Dual-track prioritization invalidates uniform-collapse assumptions (FT-02/03); status is a Dec 2026 cross-section.",
    href: "../models/EMPIRICAL_PILOT_RESULTS.md"
  },
  {
    title: "arXiv Official Monthly Submissions (1991–2026 · 426 months)",
    kind: "dataset",
    kindLabel: "Preprint arrival census",
    status: "checked",
    statusLabel: "Census ingested",
    summary: "Annualized growth jumped from +9.05%/yr (2012–2022) to +22.64%/yr (2023–2026), adding +131,854 excess manuscripts; Oct–Nov 2026 stayed >41.9k/mo despite the Oct 1 rate-limit rule.",
    limit: "Measures raw arrivals, not moderation time; immediate policy null (FT-04) shows short-horizon co-author displacement.",
    href: "../data/arxiv_monthly_submissions.json"
  },
  {
    title: "OpenAlex Global Retractions Census (2000–2026)",
    kind: "dataset",
    kindLabel: "Epistemic correction record",
    status: "checked",
    statusLabel: "Bias audit complete",
    summary: "Indexed 91,872 retracted works (CC0), peaking at 14.82 per 10k works in 2022 (Hindawi collapse); raw declines in 2024–2026 reflect 1–4 yr detection lag and +89.9% denominator jump.",
    limit: "Demonstrates right-censoring detection bias by publication_year (FT-05); never infer instant quality recovery.",
    href: "../data/openalex_retractions_timeseries.json"
  },
  {
    title: "Hopfield (1974), McKeithan (1995) & Barato–Seifert (2015)",
    kind: "study",
    kindLabel: "Statistical physics & immunology",
    status: "checked",
    statusLabel: "Formal bound derived",
    summary: "Kinetic proofreading & Thermodynamic Uncertainty Relations prove beating Boltzmann error limits strictly requires energy dissipation across multi-step latency cascades.",
    limit: "Disproves algebraic compensability between energy buffers and missing verification steps (FT-01).",
    href: "../research/CROSS_DOMAIN_FRONTIERS.md"
  },
  {
    title: "Shumailov et al. (2024) · AI Model Collapse (Nature)",
    kind: "study",
    kindLabel: "Recursive epistemic loop",
    status: "checked",
    statusLabel: "Nature citation checked",
    summary: "Proves recursive training on unverified synthetic outputs erodes distribution tails across generations unless anchored by fresh human/empirical verification.",
    limit: "Clean verification anchors bound or reverse tail collapse rates.",
    href: "https://doi.org/10.1038/s41586-024-07566-y"
  },
  {
    title: "ESA & Starlink LEO Orbital Maneuver Filings (2025–2026)",
    kind: "dataset",
    kindLabel: "Autonomous coordination frontier",
    status: "abstract",
    statusLabel: "Public filings checked",
    summary: "With >15k active LEO payloads, Starlink logged ~355k+ collision avoidance maneuvers/year, shifting from manual agency vetting to closed-loop onboard autonomous evasion.",
    limit: "Autonomous dodging stabilizes near-term conjunction risk while raising shared multi-operator coordination questions.",
    href: "../research/CROSS_DOMAIN_FRONTIERS.md"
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
    limit: "Falsifies naive deadline-compression claims: automated pre-verification neutralized the 50% shorter window (FT-06).",
    href: "../models/FAILED_TESTS_LEDGER.md"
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
    type: "disproof",
    typeLabel: "Thermodynamic disproof (FT-01)",
    outcome: "disproved",
    outcomeLabel: "Physics bound",
    title: "Hopfield kinetic proofreading & TUR precision–latency limit",
    finding: "At N = 1 stage, raising energy 10× leaves error stuck at 8.21% (equilibrium bound). Error drops to 0.02% only with N = 4 irreversible stages, costing 2.95× latency and cutting max sustainable arrival rate to 0.339×.",
    implication: "Energy reserves cannot cancel missing verification time; they only power multi-step checks that slow cycle throughput unless parallelized."
  },
  {
    type: "pilot",
    typeLabel: "Empirical census · FT-02 & FT-03",
    outcome: "pilot",
    outcomeLabel: "Dual-track triage",
    title: "NIST NVD + CISA KEV census (2019–2026): OR = 54.5×",
    finding: "2026 verified output actually rebounded +63.2% (42,553 analyzed), disproving capacity freeze (FT-03)—yet arrivals jumped +146.9% (108,094), leaving 51.78% backlog overall while keeping CISA KEV unanalyzed at 1.44% vs 45.68% non-KEV.",
    implication: "Overload does not cause uniform failure (FT-02); institutions split into an express lane for known-exploited risk and shed the tail."
  },
  {
    type: "pilot",
    typeLabel: "Empirical census · FT-04",
    outcome: "counter",
    outcomeLabel: "Policy-lag null",
    title: "arXiv surge (2012–2026) & Oct 2026 rate-limit break",
    finding: "Pre-LLM growth (+9.05%/yr) more than doubled to +22.64%/yr (+131,854 excess papers). Yet after the Oct 1 2-paper/mo author cap, Oct (42,152) and Nov (41,912) both stayed above Sept (40,363).",
    implication: "Single-author rate limits show short-horizon displacement/lag rather than an instant drop in aggregate manuscript arrivals."
  },
  {
    type: "pilot",
    typeLabel: "Bias audit · FT-05",
    outcome: "disproved",
    outcomeLabel: "Detection lag",
    title: "OpenAlex retractions (2012–2026) & AI model collapse trap",
    finding: "Retractions peaked at 14.82/10k in 2022 (14,811 papers); raw 2025–2026 drops (2.55 -> 0.59/10k) come from 1–4 yr retraction detection lag and an +89.9% indexed works jump (10.98M -> 20.86M).",
    implication: "Epistemic lag hides quality erosion in real-time metrics, enabling unverified outputs to enter training loops (Shumailov et al. 2024)."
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
    typeLabel: "Falsifying control · FT-06",
    outcome: "pilot",
    outcomeLabel: "Beneficial adaptation",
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
    badge: "Multi-epoch & cross-domain overlay",
    lens: "Timeline root 1 · 12 divergent domains & eras side by side",
    basis: "Drag sphere to rotate · click any orbital node to inspect",
    title: "All Epochs & Cross-Domain Frontiers Together",
    description: "Unifies verified empirical pilots (NIST NVD + KEV, arXiv Surge, OpenAlex/Model Collapse, DTCC T+1), physics & biology (Hopfield/TCR Proofreading), LEO autonomous space traffic, and historical candidates along Timeline Root 1—keeping divergent effects visibly distinct.",
    lambda: 1.75,
    mu: 1.25,
    burst: 2.2,
    modularity: 0.50,
    buffers: 0.45,
    window: 1.00
  },
  nvd: {
    badge: "Observed public census · Dual-track triage",
    lens: "Timeline root 1 · Cyber triage lens (OR = 54.5×)",
    basis: "NIST NVD 2.0 (2019–2026 feeds) & CISA KEV v2026.12.16",
    title: "2019–2026 · NIST NVD Backlog & CISA KEV Express Lane",
    description: "2026 arrivals jumped +146.9% (108,094 non-rejected CVEs). Even as NIST's verified output rebounded +63.2% to 42,553, backlog hit 51.78% (64.34% peak in Nov 2026)—yet CISA KEVs stayed 98.56% analyzed via risk-based prioritization.",
    lambda: 2.75,
    mu: 1.35,
    burst: 3.4,
    modularity: 0.58,
    buffers: 0.40,
    window: 0.65
  },
  arxiv: {
    badge: "Observed public census · Policy-lag null (FT-04)",
    lens: "Timeline root 1 · Preprint arrival & policy-lag lens",
    basis: "arXiv Official Monthly Submissions CSV (2012–Nov 2026)",
    title: "2012–2026 · arXiv Acceleration & Oct 2026 Cap Test",
    description: "Out-of-sample post-LLM arrivals grew +22.64%/yr vs +9.05%/yr baseline (+131,854 excess papers). After the Oct 1, 2026 2-paper/month cap, Oct (42,152) and Nov (41,912) both exceeded Sept (40,363)—demonstrating short-horizon policy lag.",
    lambda: 2.55,
    mu: 1.15,
    burst: 2.9,
    modularity: 0.38,
    buffers: 0.42,
    window: 0.70
  },
  openalex: {
    badge: "Observed census + Nature 2024 · Lag & collapse risk",
    lens: "Timeline root 1 · Epistemic detection lag & synthetic feedback",
    basis: "OpenAlex Census (91,872 retractions) + Shumailov et al. (2024)",
    title: "2012–2026 · Retraction Wave & Recursive Model Collapse",
    description: "Retractions spiked to 14.82/10k works in 2022 (Hindawi paper mills). Apparent 2025–2026 drops (0.59/10k) reflect 1–4 yr detection lag and an +89.9% denominator jump—creating unvetted loops vulnerable to Shumailov et al. tail collapse.",
    lambda: 2.35,
    mu: 1.10,
    burst: 3.8,
    modularity: 0.28,
    buffers: 0.35,
    window: 0.55
  },
  proofreading: {
    badge: "Thermodynamic bound · Energy-latency-error triad",
    lens: "Timeline root 1 · Physics & T-cell immune proofreading lens",
    basis: "Hopfield (1974), McKeithan (1995), Barato & Seifert TUR (2015)",
    title: "Thermodynamic & Immune Kinetic Proofreading Frontier",
    description: "Disproves draft F's energy-latency cancellation (FT-01): free energy drives multi-step cascades (N = 4–6) to push error from 8.21% down to 0.02%–0.0004%, but strictly multiplies verification latency (2.95×–4.25×) unless modularized.",
    lambda: 0.85,
    mu: 1.15,
    burst: 0.9,
    modularity: 0.82,
    buffers: 0.85,
    window: 1.35
  },
  orbital: {
    badge: "Autonomous delegation · Closed-loop telemetry",
    lens: "Timeline root 1 · LEO orbital congestion & automated offload",
    basis: "ESA Space Environment & Starlink (~355k maneuvers/yr, 2025–2026)",
    title: "LEO Orbital Traffic & Autonomous Collision Avoidance",
    description: "With >15k active payloads, manual agency vetting saturated; autonomous onboard maneuvering executes >355k avoidance burns/yr to bound local collision risk while shifting coordination risk toward multi-operator conjunction rules.",
    lambda: 2.40,
    mu: 2.15,
    burst: 2.1,
    modularity: 0.72,
    buffers: 0.55,
    window: 0.45
  },
  queued: {
    badge: "Empirical pilot · Queue delay & attrition",
    lens: "Timeline root 1 · Infrastructure queue & speculative inflation",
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
    badge: "Falsifying empirical control · Beneficial adaptation",
    lens: "Timeline root 1 · Pre-deadline automation control (FT-06)",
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
    lens: "Timeline root 1 · Modular containment counter-case",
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
    badge: "Historical candidate · Open-effects print lens",
    lens: "Timeline root 1 · Divergent print-era outcomes (1450–1648)",
    basis: "Johns (1998), Dittmar (2011), Rubin (2014), Osiander (2001)",
    title: "1450–1648 · Early Print & Institutional Change",
    description: "Illustrative mapping. Early print produced mixed effects—60% faster adopter city growth (Dittmar), contested 1648 sovereignty resets (Osiander vs Philpott), and piracy requiring guild verification (Johns)—proving one timeline contains multiple causal viewpoints.",
    lambda: 1.75,
    mu: 1.05,
    burst: 2.8,
    modularity: 0.25,
    buffers: 0.30,
    window: 0.80
  },
  industrial: {
    badge: "Historical candidate · Illustrative",
    lens: "Timeline root 1 · Tight coupling & Perrow redundancy trap",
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
    lens: "Timeline root 1 · Digital velocity & verification compression",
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
    lens: "Timeline root 1 · Prospective monitoring sandbox (2026–2035)",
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
  { key: "print", arm: "outward", pos: 0.22, short: "1450–1648 Print", color: "#3b5f73", dashed: false },
  { key: "industrial", arm: "outward", pos: 0.40, short: "1840–1945 Ind.", color: "#4b5d6c", dashed: false },
  { key: "digital", arm: "outward", pos: 0.58, short: "1970–2026 Digital", color: "#153b4a", dashed: false },
  { key: "openalex", arm: "outward", pos: 0.68, short: "Retractions/AI", color: "#8c572a", dashed: false },
  { key: "arxiv", arm: "outward", pos: 0.78, short: "arXiv 42k/mo", color: "#8f4a45", dashed: false },
  { key: "nvd", arm: "outward", pos: 0.88, short: "NVD 108k/yr", color: "#994e48", dashed: false },
  { key: "scenario", arm: "outward", pos: 0.98, short: "2026–35 Scenario", color: "#a76b1b", dashed: true },
  { key: "queued", arm: "inward", pos: 0.22, short: "Grid Queues", color: "#a76b1b", dashed: false },
  { key: "orbital", arm: "inward", pos: 0.44, short: "LEO Space", color: "#28656e", dashed: false },
  { key: "tokugawa", arm: "inward", pos: 0.64, short: "Tokugawa", color: "#2b6e7d", dashed: false },
  { key: "proofreading", arm: "inward", pos: 0.80, short: "Hopfield/TUR", color: "#1f6f58", dashed: false },
  { key: "t1", arm: "inward", pos: 0.92, short: "DTCC T+1", color: "#16776f", dashed: false }
];

const spiralCanvas = document.querySelector("#spiral-canvas");
const trajectoryCanvas = document.querySelector("#trajectory-canvas");
const epochTabs = Array.from(document.querySelectorAll(".epoch-tab"));
const stageViewBtns = Array.from(document.querySelectorAll("[data-stage-view]"));
const simPlayBtn = document.querySelector("#sim-play-btn");
const simStepBtn = document.querySelector("#sim-step-btn");
const simResetBtn = document.querySelector("#sim-reset-btn");
const trajModeBtn = document.querySelector("#traj-mode-btn");
const trajTitleEl = document.querySelector("#traj-title");
const trajNoteEl = document.querySelector("#traj-note");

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
const presetLensEl = document.querySelector("#preset-lens");
const presetBasisEl = document.querySelector("#preset-basis");
const presetTitleEl = document.querySelector("#preset-title");
const presetDescEl = document.querySelector("#preset-description");
const outRhoEl = document.querySelector("#out-rho");
const outKingmanEl = document.querySelector("#out-kingman");
const outTriageEl = document.querySelector("#out-triage");
const outCascadeEl = document.querySelector("#out-cascade");
const outProofreadEl = document.querySelector("#out-proofread");
const outErrorEl = document.querySelector("#out-error");
const outRegimeEl = document.querySelector("#output-regime");
const outDiagEl = document.querySelector("#output-diagnostic");

const EMPIRICAL_CAPABLE_PRESETS = new Set(["nvd", "arxiv", "openalex", "proofreading"]);
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const simState = {
  presetKey: "all",
  stageView: "combined",
  trajMode: "simulated",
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
  hoverPos: null,
  hoveredHistIndex: -1,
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

  const deltaE = 2.5;
  const freeEnergyDrive = 0.5 + state.buffers * 2.5;
  const rawSteps = Math.max(1, Math.min(6, Math.round(1 + state.modularity * state.window * 3.8)));
  const effectiveSteps = state.lambda > state.mu * 1.15 ? Math.max(1, rawSteps - 1) : rawSteps;
  const boostPerStep = Math.min(deltaE, freeEnergyDrive);
  const minErrorPct = Math.exp(-(deltaE + (effectiveSteps - 1) * boostPerStep)) * 100;

  let diagnostic = "";
  if (redundancyTrap > 0.18) {
    diagnostic = `Perrow redundancy trap active: extra buffer layers (${state.buffers.toFixed(2)}) with low modularity (${state.modularity.toFixed(2)}) add interactive coupling instead of damping cascades.`;
  } else if (triageShare >= 20) {
    diagnostic = `Arrivals exceed verified capacity (ρᵥ = ${rho.toFixed(2)}): queues saturate and ${triageShare.toFixed(1)}% of workload sheds unverified (dual-track triage splits express checks from unvetted tail).`;
  } else if (rho < 0.85 && kingmanIndex > 2.4) {
    diagnostic = `Utilization is below 0.85 (ρᵥ = ${rho.toFixed(2)}), yet burstiness (${state.burst.toFixed(1)}) drives high Kingman delay (${kingmanIndex.toFixed(2)})—disproving fixed ρ cutoffs.`;
  } else if (state.window <= 0.6 && rho < 0.85 && state.burst < 0.8) {
    diagnostic = `Compressed time-to-impact (${state.window.toFixed(2)}×) remains stable because low burstiness and pre-deadline capacity (μ > λ) absorb the shorter window (DTCC T+1 pattern).`;
  } else {
    diagnostic = `Hopfield ${effectiveSteps}-step proofreading holds error bound at ${minErrorPct < 0.01 ? minErrorPct.toFixed(4) : minErrorPct.toFixed(2)}% within the ${state.window.toFixed(2)}× decision window.`;
  }

  return { rho, kingmanIndex, triageShare, couplingCascade, redundancyTrap, effectiveSteps, minErrorPct, regime, regimeClass, diagnostic };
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

function drawReferenceGlobe(ctx, cx, cy, radius, scale) {
  ctx.save();
  ctx.strokeStyle = "#5a7a82";
  ctx.globalAlpha = 0.085;
  ctx.lineWidth = 0.9;
  ctx.setLineDash([2, 6]);

  [-0.5, 0, 0.5].forEach((latFrac) => {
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

  for (let m = 0; m < 4; m += 1) {
    const phi = (m / 4) * Math.PI;
    ctx.beginPath();
    for (let i = 0; i <= 32; i += 1) {
      const theta = (i / 32) * Math.PI * 2;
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

function evalSpiralPoint(t, opts) {
  const {
    radiusStart,
    radiusEnd,
    turns,
    phaseOffset,
    direction,
    wobbleAmp,
    elevFreq,
    elevAmp,
    maxRefR
  } = opts;
  const r = Math.max(0.03, radiusStart + (radiusEnd - radiusStart) * t + (wobbleAmp || 0) * Math.sin(t * Math.PI * 6));
  const angle = direction * t * turns * Math.PI * 2 + phaseOffset;
  const rhoNorm = Math.max(0, Math.min(1, (r - 0.04) / ((maxRefR || 1.48) - 0.04)));
  const y = r * (elevAmp ?? 0.28) * Math.sin(rhoNorm * Math.PI * (elevFreq ?? 2.0));
  return {
    t,
    r,
    x: r * Math.cos(angle),
    y,
    z: r * Math.sin(angle)
  };
}

function sampleSpiralCurve(opts, steps = 240) {
  const pts = [];
  for (let i = 0; i <= steps; i += 1) {
    pts.push(evalSpiralPoint(i / steps, opts));
  }
  return pts;
}

function drawSampledSpiral(ctx, cx, cy, scale, pts, opts) {
  ctx.save();
  ctx.strokeStyle = opts.color;
  ctx.lineWidth = opts.width;
  ctx.globalAlpha = opts.alpha ?? 0.92;
  ctx.setLineDash(opts.dashed ? [5, 5] : []);
  ctx.beginPath();

  pts.forEach((pt, idx) => {
    const p = project3D(pt.x, pt.y, pt.z, cx, cy, scale);
    if (idx === 0) ctx.moveTo(p.x, p.y);
    else ctx.lineTo(p.x, p.y);
  });
  ctx.stroke();

  if (opts.splitDashedFrom != null) {
    // Optionally highlight final branch segment as dashed scenario extension
    const startIdx = Math.floor(opts.splitDashedFrom * (pts.length - 1));
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = opts.splitColor || "#a76b1b";
    ctx.beginPath();
    for (let i = startIdx; i < pts.length; i += 1) {
      const p = project3D(pts[i].x, pts[i].y, pts[i].z, cx, cy, scale);
      if (i === startIdx) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();
  }

  if (opts.particles > 0) {
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;
    for (let k = 0; k < opts.particles; k += 1) {
      const u = ((simState.phase * (opts.flowSpeed ?? 0.14) + k / opts.particles) % 1);
      const pt = evalSpiralPoint(u, opts.evalOpts);
      const p = project3D(pt.x, pt.y, pt.z, cx, cy, scale);
      ctx.fillStyle = opts.particleColor || opts.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2.9 * p.scale, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function findSpiralIntersections(outPts, inPts) {
  const mins = outPts.map((a, i) => {
    if (i < 12 || i > outPts.length - 4 || a.r < 0.16) {
      return { i, a, d: Infinity, b: null };
    }
    let bestDist = Infinity;
    let bestB = null;
    for (let j = 4; j < inPts.length - 10; j += 1) {
      const b = inPts[j];
      const d = Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
      if (d < bestDist) {
        bestDist = d;
        bestB = b;
      }
    }
    return { i, a, d: bestDist, b: bestB };
  });

  const crossings = [];
  const threshold = 0.19;
  for (let k = 1; k < mins.length - 1; k += 1) {
    const m = mins[k];
    if (m.d < threshold && m.b && m.d <= mins[k - 1].d && m.d <= mins[k + 1].d) {
      const mx = (m.a.x + m.b.x) * 0.5;
      const my = (m.a.y + m.b.y) * 0.5;
      const mz = (m.a.z + m.b.z) * 0.5;
      if (!crossings.some((c) => Math.hypot(c.x - mx, c.y - my, c.z - mz) < 0.28)) {
        crossings.push({
          x: mx,
          y: my,
          z: mz,
          r: (m.a.r + m.b.r) * 0.5,
          dist: m.d,
          outT: m.a.t,
          inT: m.b.t
        });
      }
    }
  }
  return crossings.slice(0, 6);
}

function computeQueueSimulation(state) {
  const steps = 24;
  const arrivals = [];
  const verified = [];
  const triageLoss = [];
  let backlog = 0;

  for (let i = 0; i < steps; i += 1) {
    const burstWave = Math.sin(i * 1.35 + 0.4) * 0.5 + Math.cos(i * 2.15) * 0.5;
    const spike = Math.max(0, burstWave) * (state.burst * 0.28);
    const arr = Math.max(0.15, state.lambda * (0.82 + spike));
    const available = arr + backlog;
    const served = Math.min(available, state.mu);
    const excess = Math.max(0, available - served);
    const bufferCap = Math.max(0.15, state.buffers * state.modularity * 1.6);
    const shed = Math.max(0, excess - bufferCap);
    backlog = Math.min(bufferCap, excess);

    arrivals.push(arr);
    verified.push(served);
    triageLoss.push(shed);
  }

  const maxY = Math.max(2.6, ...arrivals, state.mu * 1.15);
  return { steps, arrivals, verified, triageLoss, maxY };
}

function buildHistogramBins(state) {
  const snap = window.EMPIRICAL_SNAPSHOT;
  if (snap && state.trajMode === "observed" && EMPIRICAL_CAPABLE_PRESETS.has(state.presetKey)) {
    if (state.presetKey === "nvd" && snap.nvd?.series) {
      const rows = snap.nvd.series;
      const maxArr = Math.max(...rows.map((r) => r.arrivals), 1);
      return {
        title: "NIST NVD annual arrivals vs. verified CVEs (2019–2026)",
        bins: rows.map((r) => ({
          label: String(r.year),
          short: `'${String(r.year).slice(-2)}`,
          outNorm: r.arrivals / maxArr,
          inNorm: r.verified / maxArr,
          shedNorm: Math.max(0, (r.arrivals - r.verified) / maxArr),
          alert: r.backlogPct >= 20,
          detail: `${r.year}: ${r.arrivals.toLocaleString()} arrivals · ${r.verified.toLocaleString()} verified (${r.backlogPct}% backlog)`
        }))
      };
    }

    if (state.presetKey === "arxiv" && snap.arxiv?.monthly24) {
      const rows = snap.arxiv.monthly24;
      const maxObs = Math.max(...rows.map((r) => r.observed), 1);
      return {
        title: "arXiv monthly submissions vs. pre-LLM M0 baseline (24 mo)",
        bins: rows.map((r, idx) => {
          const excess = Math.max(0, r.observed - r.baseline);
          const isCapMonth = r.month >= "2026-10";
          return {
            label: r.month,
            short: idx % 3 === 0 || isCapMonth ? r.month.slice(2) : "",
            outNorm: r.observed / maxObs,
            inNorm: r.baseline / maxObs,
            shedNorm: excess / maxObs,
            alert: isCapMonth,
            detail: `${r.month}: ${r.observed.toLocaleString()} obs vs ${r.baseline.toLocaleString()} M0${isCapMonth ? " · Oct 1 cap null" : ""}`
          };
        })
      };
    }

    if (state.presetKey === "openalex" && snap.openalex?.series) {
      const rows = snap.openalex.series;
      const maxRate = Math.max(...rows.map((r) => r.per10k), 1);
      const maxWorks = Math.max(...rows.map((r) => r.totalWorks), 1);
      return {
        title: "OpenAlex retractions / 10k works vs. indexed corpus (2012–2026)",
        bins: rows.map((r, idx) => ({
          label: String(r.year),
          short: idx % 2 === 0 || r.rightCensored ? `'${String(r.year).slice(-2)}` : "",
          outNorm: r.per10k / maxRate,
          inNorm: r.totalWorks / maxWorks,
          shedNorm: r.rightCensored ? (r.totalWorks / maxWorks) * 0.42 : 0,
          alert: Boolean(r.rightCensored),
          detail: `${r.year}: ${r.per10k.toFixed(2)}/10k (${r.retractedWorks.toLocaleString()} / ${(r.totalWorks / 1e6).toFixed(1)}M)${r.rightCensored ? " · lag-censored" : ""}`
        }))
      };
    }

    if (state.presetKey === "proofreading" && snap.thermo?.grid) {
      const rows = snap.thermo.grid;
      const maxLat = Math.max(...rows.map((r) => r.latency_multiplier), 1);
      return {
        title: "Hopfield kinetic proofreading: latency cost vs. sustainable λ",
        bins: rows.map((r) => ({
          label: `N=${r.proofreading_steps_N} · ${r.free_energy_per_step_kT}kT`,
          short: `N${r.proofreading_steps_N}/${r.free_energy_per_step_kT}kT`,
          outNorm: r.latency_multiplier / maxLat,
          inNorm: r.max_sustainable_arrival_rel,
          shedNorm: r.min_error_rate_pct > 5 ? 0.24 : 0,
          alert: r.min_error_rate_pct > 5,
          detail: `N=${r.proofreading_steps_N}, Δμ=${r.free_energy_per_step_kT}kBT: err ${r.min_error_rate_pct.toFixed(3)}%, ${r.latency_multiplier}× latency`
        }))
      };
    }
  }

  if (state.presetKey === "all") {
    const orderedKeys = [
      "print",
      "industrial",
      "tokugawa",
      "digital",
      "queued",
      "openalex",
      "arxiv",
      "nvd",
      "proofreading",
      "orbital",
      "t1",
      "scenario"
    ];
    return {
      title: "Root 1 cross-domain comparison: workload (λ) vs. verification (μ)",
      bins: orderedKeys.map((key) => {
        const p = presets[key];
        const node = overlayNodes.find((n) => n.key === key);
        const effMu = p.mu * (0.65 + 0.45 * p.modularity);
        const overload = Math.max(0, p.lambda - effMu);
        return {
          presetKey: key,
          label: node ? node.short : key,
          short: node ? node.short : key,
          outNorm: Math.min(1, p.lambda / 3.0),
          inNorm: Math.min(1, effMu / 2.6),
          shedNorm: Math.min(0.65, overload / 2.8),
          alert: key === "scenario" || overload > 0.65,
          detail: `${node ? node.short : key}: λ=${p.lambda.toFixed(2)}× vs. verified μ=${p.mu.toFixed(2)}× (modularity ${p.modularity.toFixed(2)})`
        };
      })
    };
  }

  const sim = computeQueueSimulation(state);
  return {
    title: "Simulated 24-cycle queue spiral: arrivals (λ) vs. verified service (μ)",
    bins: sim.arrivals.map((arr, i) => ({
      label: `Cycle t=${i + 1}`,
      short: i % 3 === 0 || i === sim.steps - 1 ? `t${i + 1}` : "",
      outNorm: arr / sim.maxY,
      inNorm: sim.verified[i] / sim.maxY,
      shedNorm: sim.triageLoss[i] / sim.maxY,
      alert: sim.triageLoss[i] > 0.05,
      detail: `Cycle t=${i + 1}: arrivals ${arr.toFixed(2)}× · verified ${sim.verified[i].toFixed(2)}× · shed ${sim.triageLoss[i].toFixed(2)}×`
    }))
  };
}

function drawHistoryOrigin(ctx, cx, cy, scale, origin3D) {
  const p = project3D(origin3D.x, origin3D.y, origin3D.z, cx, cy, scale);
  ctx.save();
  ctx.fillStyle = "rgba(167, 107, 27, 0.22)";
  ctx.beginPath();
  ctx.arc(p.x, p.y, 11 * p.scale, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#153b4a";
  ctx.strokeStyle = "#a76b1b";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(p.x, p.y, 5.2 * p.scale, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#153b4a";
  ctx.font = "700 11px ui-sans-serif, system-ui, sans-serif";
  ctx.fillText("Origin · Root 1 (t₀)", p.x + 10, p.y - 8);
  ctx.restore();
  return p;
}

function drawIntersectionMarkers(ctx, cx, cy, scale, crossings, stressColor) {
  crossings.forEach((pt, idx) => {
    const p = project3D(pt.x, pt.y, pt.z, cx, cy, scale);
    const sz = 5.5 * p.scale;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = stressColor;
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.rect(-sz, -sz, sz * 2, sz * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.fillStyle = stressColor;
    ctx.font = "700 10px ui-monospace, SFMono-Regular, monospace";
    ctx.fillText(`∩${idx + 1}`, p.x + 8, p.y - 6);
    ctx.restore();
  });
}

function drawTelemetryProbeHud(ctx, title, activeBin, totalBins, hint) {
  const boxW = Math.min(430, ctx.canvas.clientWidth - 28 || 410);
  const boxX = 14;
  const boxY = 12;
  const boxH = 44;

  ctx.save();
  ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
  ctx.strokeStyle = "#d5e2de";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(boxX, boxY, boxW, boxH, 7);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#60737d";
  ctx.font = "700 9.5px ui-sans-serif, system-ui, sans-serif";
  ctx.fillText(`${title.toUpperCase()} · ${totalBins} BINS`, boxX + 10, boxY + 15);

  ctx.fillStyle = activeBin?.alert ? "#994e48" : "#153b4a";
  ctx.font = "600 11px ui-monospace, SFMono-Regular, monospace";
  const line = activeBin ? activeBin.detail : hint;
  ctx.fillText(line.length > 62 ? `${line.slice(0, 61)}…` : line, boxX + 10, boxY + 33);
  ctx.restore();
}

function draw3DHistogramBars(ctx, cx, cy, scale, outOpts, histSeries, isAll) {
  const bins = histSeries.bins;
  const n = bins.length;
  const barWidth = n <= 12 ? 4.6 : 3.2;
  const hp = simState.hoverPos;
  let hoveredIdx = -1;
  let bestHoverDist = 20;

  bins.forEach((bin, i) => {
    const u = 0.09 + (i / Math.max(1, n - 1)) * 0.87;
    const base = evalSpiralPoint(u, outOpts);
    const invR = 1 / Math.max(0.08, base.r);
    const nx = base.x * invR;
    const nz = base.z * invR;

    const totalLen = 0.07 + bin.outNorm * 0.34;
    const inLen = 0.05 + bin.inNorm * 0.22;
    const shedRatio = bin.shedNorm > 0.02 ? Math.min(0.68, bin.shedNorm / Math.max(0.1, bin.outNorm)) : 0;

    const tipPt = {
      x: base.x + nx * totalLen,
      y: base.y + bin.outNorm * 0.08,
      z: base.z + nz * totalLen
    };
    const inPt = {
      x: base.x - nx * inLen * 0.72,
      y: base.y - bin.inNorm * 0.04,
      z: base.z - nz * inLen * 0.72
    };

    const pBase = project3D(base.x, base.y, base.z, cx, cy, scale);
    const pTip = project3D(tipPt.x, tipPt.y, tipPt.z, cx, cy, scale);
    const pIn = project3D(inPt.x, inPt.y, inPt.z, cx, cy, scale);

    if (hp) {
      const mx = (pBase.x + pTip.x) * 0.5;
      const my = (pBase.y + pTip.y) * 0.5;
      const dTip = Math.hypot(hp.x - pTip.x, hp.y - pTip.y);
      const dMid = Math.hypot(hp.x - mx, hp.y - my);
      const d = Math.min(dTip, dMid);
      if (d < bestHoverDist) {
        bestHoverDist = d;
        hoveredIdx = i;
      }
    }

    ctx.save();
    ctx.lineCap = "butt";

    // Inward verification counter-bar
    ctx.strokeStyle = "rgba(22, 119, 111, 0.72)";
    ctx.lineWidth = Math.max(2, barWidth * 0.85 * pBase.scale);
    ctx.beginPath();
    ctx.moveTo(pBase.x, pBase.y);
    ctx.lineTo(pIn.x, pIn.y);
    ctx.stroke();

    // Outward demand/workload bar (split excess cap when present)
    if (shedRatio > 0.05) {
      const splitX = pBase.x + (pTip.x - pBase.x) * (1 - shedRatio);
      const splitY = pBase.y + (pTip.y - pBase.y) * (1 - shedRatio);

      ctx.strokeStyle = bin.alert ? "#345968" : "#153b4a";
      ctx.lineWidth = Math.max(2.2, barWidth * pBase.scale);
      ctx.beginPath();
      ctx.moveTo(pBase.x, pBase.y);
      ctx.lineTo(splitX, splitY);
      ctx.stroke();

      ctx.strokeStyle = bin.alert && simState.presetKey === "openalex" ? "#a76b1b" : "#994e48";
      ctx.beginPath();
      ctx.moveTo(splitX, splitY);
      ctx.lineTo(pTip.x, pTip.y);
      ctx.stroke();
    } else {
      ctx.strokeStyle = bin.alert ? "#a76b1b" : "#153b4a";
      ctx.lineWidth = Math.max(2.2, barWidth * pBase.scale);
      ctx.beginPath();
      ctx.moveTo(pBase.x, pBase.y);
      ctx.lineTo(pTip.x, pTip.y);
      ctx.stroke();
    }

    if (bin.short && !isAll) {
      ctx.fillStyle = "#526872";
      ctx.font = "600 9.5px ui-monospace, SFMono-Regular, monospace";
      ctx.fillText(bin.short, pTip.x + 3, pTip.y + 3);
    }
    ctx.restore();

    if (bin.presetKey) {
      simState.hitTargets.push({ key: bin.presetKey, x: pTip.x, y: pTip.y, r: 16 });
    }
  });

  simState.hoveredHistIndex = hoveredIdx;
  if (hoveredIdx >= 0) {
    drawTelemetryProbeHud(ctx, histSeries.title, bins[hoveredIdx], n, "");
  }
}

function drawSpiralHistogram2D(ctx, w, h, metrics) {
  const cx = w * 0.5;
  const cy = h * 0.55;
  const maxR = Math.min(w, h) * 0.36;
  const minR = 30;
  const histSeries = buildHistogramBins(simState);
  const bins = histSeries.bins;
  const n = bins.length;
  const turns = n <= 12 ? 1.45 : 1.75;
  const totalAngle = turns * Math.PI * 2;
  const rotOffset = -Math.PI * 0.5;
  const pitch = (maxR - minR) / turns;
  const maxBarOut = Math.min(52, pitch * 0.60);
  const maxBarIn = Math.min(25, pitch * 0.28);

  // Subtle concentric turn guide rings
  ctx.save();
  ctx.strokeStyle = "#d9e4e0";
  ctx.lineWidth = 1;
  ctx.setLineDash([2, 5]);
  for (let ring = 1; ring <= 3; ring += 1) {
    const rr = minR + ((maxR - minR) * ring) / 3;
    ctx.beginPath();
    ctx.arc(cx, cy, rr, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.setLineDash([]);
  for (let sp = 0; sp < 4; sp += 1) {
    const a = (sp * Math.PI) / 2;
    ctx.beginPath();
    ctx.moveTo(cx + minR * Math.cos(a), cy + minR * Math.sin(a));
    ctx.lineTo(cx + (maxR + 18) * Math.cos(a), cy + (maxR + 18) * Math.sin(a));
    ctx.stroke();
  }
  ctx.restore();

  // Archimedean outward spiral backbone r(t) = minR + (maxR - minR)*t
  const rAt = (t) => minR + (maxR - minR) * t;
  const thAt = (t) => rotOffset + t * totalAngle;

  // Counter-winding inward containment spiral from outer boundary toward Root 1
  const inStartR = maxR + maxBarOut * 0.35;
  const inTurns = 1.65;
  const inPts2D = [];
  for (let s = 0; s <= 180; s += 1) {
    const u = s / 180;
    const rr = inStartR - (inStartR - minR * 0.72) * u;
    const th = rotOffset + Math.PI * 0.68 - u * inTurns * Math.PI * 2;
    inPts2D.push({ x: cx + rr * Math.cos(th), y: cy + rr * Math.sin(th), u });
  }

  ctx.save();
  ctx.strokeStyle = "rgba(22, 119, 111, 0.55)";
  ctx.lineWidth = 1.7;
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  inPts2D.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
  ctx.stroke();

  // Animated inward containment flow beads
  ctx.setLineDash([]);
  ctx.fillStyle = "#16776f";
  for (let k = 0; k < 5; k += 1) {
    const u = ((simState.phase * 0.12 + k / 5) % 1);
    const idx = Math.min(inPts2D.length - 1, Math.floor(u * (inPts2D.length - 1)));
    ctx.beginPath();
    ctx.arc(inPts2D[idx].x, inPts2D[idx].y, 2.7, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Detect 2D crossings between outward spiral backbone and inward spiral
  const outPts2D = [];
  for (let s = 0; s <= 180; s += 1) {
    const u = s / 180;
    const rr = rAt(u);
    const th = thAt(u);
    outPts2D.push({ x: cx + rr * Math.cos(th), y: cy + rr * Math.sin(th), u });
  }
  const crossings2D = [];
  for (let i = 10; i < outPts2D.length - 6; i += 1) {
    let bestD = Infinity;
    let bestP = null;
    for (let j = 6; j < inPts2D.length - 10; j += 1) {
      const d = Math.hypot(outPts2D[i].x - inPts2D[j].x, outPts2D[i].y - inPts2D[j].y);
      if (d < bestD) {
        bestD = d;
        bestP = inPts2D[j];
      }
    }
    if (bestD < 7.5 && bestP) {
      const mx = (outPts2D[i].x + bestP.x) * 0.5;
      const my = (outPts2D[i].y + bestP.y) * 0.5;
      if (!crossings2D.some((c) => Math.hypot(c.x - mx, c.y - my) < 28)) {
        crossings2D.push({ x: mx, y: my });
      }
    }
  }

  // Pre-compute closest hovered bin across all spiral histogram sectors
  const hp = simState.hoverPos;
  let hoveredIdx = -1;
  let bestHoverDist = Infinity;
  const slotSpan = totalAngle / n;
  const barAngle = slotSpan * 0.78;

  if (hp) {
    bins.forEach((bin, i) => {
      const tMid = (i + 0.5) / n;
      const rSpine = rAt(tMid);
      const thMid = thAt(tMid);
      const hOut = Math.max(5, bin.outNorm * maxBarOut);
      const hitX = cx + (rSpine + hOut * 0.45) * Math.cos(thMid);
      const hitY = cy + (rSpine + hOut * 0.45) * Math.sin(thMid);
      const d = Math.hypot(hp.x - hitX, hp.y - hitY);
      if (d < 36 && d < bestHoverDist) {
        bestHoverDist = d;
        hoveredIdx = i;
      }
    });
  }

  bins.forEach((bin, i) => {
    const tMid = (i + 0.5) / n;
    const rSpine = rAt(tMid);
    const thMid = thAt(tMid);
    const th0 = thMid - barAngle * 0.5;
    const th1 = thMid + barAngle * 0.5;
    const hOut = Math.max(5, bin.outNorm * maxBarOut);
    const hIn = Math.max(3, bin.inNorm * maxBarIn);
    const shedRatio = bin.shedNorm > 0.02 ? Math.min(0.68, bin.shedNorm / Math.max(0.1, bin.outNorm)) : 0;

    const hitX = cx + (rSpine + hOut * 0.45) * Math.cos(thMid);
    const hitY = cy + (rSpine + hOut * 0.45) * Math.sin(thMid);
    const isHovered = hoveredIdx === i;

    const drawSector = (rInner, rOuter, fillStyle, strokeStyle) => {
      ctx.beginPath();
      ctx.arc(cx, cy, rInner, th0, th1);
      ctx.arc(cx, cy, rOuter, th1, th0, true);
      ctx.closePath();
      ctx.fillStyle = fillStyle;
      ctx.fill();
      if (strokeStyle) {
        ctx.strokeStyle = strokeStyle;
        ctx.lineWidth = isHovered ? 1.8 : 0.7;
        ctx.stroke();
      }
    };

    // Inward verification counter-bar
    drawSector(Math.max(10, rSpine - hIn), rSpine, "rgba(22, 119, 111, 0.36)", "#16776f");

    // Outward demand/workload bar (split excess cap)
    if (shedRatio > 0.05) {
      const splitR = rSpine + hOut * (1 - shedRatio);
      drawSector(rSpine, splitR, isHovered ? "#215569" : "#153b4a", "#ffffff");
      drawSector(
        splitR,
        rSpine + hOut,
        bin.alert && simState.presetKey === "openalex" ? "#a76b1b" : "#994e48",
        "#ffffff"
      );
    } else {
      drawSector(
        rSpine,
        rSpine + hOut,
        bin.alert ? "#a76b1b" : isHovered ? "#215569" : "#153b4a",
        "#ffffff"
      );
    }

    if (bin.short) {
      const labelR = rSpine + hOut + 12;
      const lx = cx + labelR * Math.cos(thMid);
      const ly = cy + labelR * Math.sin(thMid);
      ctx.save();
      ctx.fillStyle = isHovered ? "#153b4a" : "#526872";
      ctx.font = isHovered ? "700 10px ui-monospace, SFMono-Regular, monospace" : "600 9.5px ui-monospace, SFMono-Regular, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(bin.short, lx, ly);
      ctx.restore();
    }

    if (bin.presetKey) {
      simState.hitTargets.push({ key: bin.presetKey, x: hitX, y: hitY, r: 22 });
    }
  });

  // Unbroken Archimedean spine on top
  ctx.save();
  ctx.strokeStyle = "#153b4a";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  outPts2D.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
  ctx.stroke();
  ctx.restore();

  // Origin · Root 1 (t₀) at the spine start
  const originP = outPts2D[0];
  ctx.save();
  ctx.strokeStyle = "#a76b1b";
  ctx.lineWidth = 1.5;
  ctx.setLineDash([2, 3]);
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(originP.x, originP.y);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = "#153b4a";
  ctx.strokeStyle = "#a76b1b";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(originP.x, originP.y, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#153b4a";
  ctx.font = "700 10.5px ui-sans-serif, system-ui, sans-serif";
  ctx.fillText("Origin · Root 1 (t₀)", cx - 44, cy + 4);
  ctx.restore();

  // Mark 2D crossings between outward spiral spine and inward containment curve
  const stressColor =
    metrics.triageShare >= 20 || metrics.redundancyTrap > 0.18
      ? "#994e48"
      : metrics.rho >= 0.85
        ? "#a76b1b"
        : "#16776f";
  crossings2D.slice(0, 5).forEach((pt, idx) => {
    ctx.save();
    ctx.translate(pt.x, pt.y);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = stressColor;
    ctx.lineWidth = 2;
    ctx.fillRect(-4.5, -4.5, 9, 9);
    ctx.strokeRect(-4.5, -4.5, 9, 9);
    ctx.restore();

    ctx.save();
    ctx.fillStyle = stressColor;
    ctx.font = "700 9.5px ui-monospace, SFMono-Regular, monospace";
    ctx.fillText(`∩${idx + 1}`, pt.x + 7, pt.y - 5);
    ctx.restore();
  });

  simState.hoveredHistIndex = hoveredIdx;
  const fallbackBin = bins[bins.length - 1];
  drawTelemetryProbeHud(
    ctx,
    histSeries.title,
    hoveredIdx >= 0 ? bins[hoveredIdx] : fallbackBin,
    n,
    "Hover any spiral bar to inspect values"
  );

  ctx.fillStyle = "#47606a";
  ctx.font = "600 11px ui-sans-serif, system-ui, sans-serif";
  ctx.fillText(
    `2D Archimedean Spiral Histogram · Root 1 (t₀) -> ${n} radial bins · ${crossings2D.length} spiral intersections (∩)`,
    16,
    h - 14
  );
}

function drawSpiralStage() {
  if (!spiralCanvas) return;
  const rect = spiralCanvas.getBoundingClientRect();
  const w = Math.max(300, rect.width || 760);
  const h = Math.round(w * (460 / 760));
  const ctx = syncCanvasResolution(spiralCanvas, w, h);

  ctx.clearRect(0, 0, w, h);
  spiralCanvas.classList.toggle("is-histogram-2d", simState.stageView === "histogram2d");
  const metrics = computeModelOutputs(simState);
  simState.hitTargets = [];

  if (simState.stageView === "histogram2d") {
    drawSpiralHistogram2D(ctx, w, h, metrics);
    return;
  }

  const cx = w * 0.5;
  const cy = h * 0.50;
  const scale = Math.min(w, h) * 0.285;
  const isAll = simState.presetKey === "all";
  const maxOuter = isAll ? 1.48 : Math.min(1.52, Math.max(0.84, 0.56 + simState.lambda * 0.34));
  const startInward = isAll ? 1.42 : Math.min(1.48, Math.max(0.80, 1.42 - (simState.window - 1) * 0.14));
  const wobble = Math.min(0.11, simState.burst * 0.018);

  drawReferenceGlobe(ctx, cx, cy, Math.max(maxOuter, startInward), scale);

  const maxRefR = Math.max(maxOuter, startInward);
  const outOpts = {
    radiusStart: 0.04,
    radiusEnd: maxOuter,
    turns: isAll ? 2.25 : 1.95 + simState.lambda * 0.22,
    phaseOffset: simState.phase * 0.25,
    direction: 1,
    wobbleAmp: wobble,
    elevFreq: 2.0,
    elevAmp: 0.28,
    maxRefR
  };

  const inOpts = {
    radiusStart: startInward,
    radiusEnd: 0.04,
    turns: isAll ? 2.15 : 1.85 + simState.modularity * 0.85,
    phaseOffset: -simState.phase * 0.20 + Math.PI * 0.72,
    direction: -1,
    wobbleAmp: isAll ? 0.015 : metrics.redundancyTrap * 0.07,
    elevFreq: 2.0,
    elevAmp: 0.28,
    maxRefR
  };

  const outPts = sampleSpiralCurve(outOpts, 300);
  const inPts = sampleSpiralCurve(inOpts, 300);
  const crossings = findSpiralIntersections(outPts, inPts);

  drawSampledSpiral(ctx, cx, cy, scale, outPts, {
    color: "#153b4a",
    width: 2.2,
    dashed: simState.presetKey === "scenario",
    splitDashedFrom: isAll ? 0.90 : null,
    splitColor: "#a76b1b",
    particles: Math.round(4 + simState.lambda * 3.5),
    flowSpeed: 0.13,
    evalOpts: outOpts
  });

  drawSampledSpiral(ctx, cx, cy, scale, inPts, {
    color: "#16776f",
    width: 2.2,
    dashed: false,
    particles: Math.round(3 + simState.mu * 3.5),
    flowSpeed: 0.13,
    evalOpts: inOpts
  });

  const stressColor =
    metrics.triageShare >= 20 || metrics.redundancyTrap > 0.18
      ? "#994e48"
      : metrics.rho >= 0.85
        ? "#a76b1b"
        : "#16776f";

  if (metrics.redundancyTrap > 0.14 && crossings.length > 0) {
    ctx.save();
    ctx.strokeStyle = "#994e48";
    ctx.lineWidth = 1.3;
    ctx.setLineDash([3, 4]);
    ctx.globalAlpha = Math.min(0.85, 0.35 + metrics.redundancyTrap);
    for (let k = 0; k < crossings.length; k += 1) {
      const cPt = crossings[k];
      const oIdx = Math.min(outPts.length - 1, Math.round(cPt.outT * (outPts.length - 1)) + 16);
      const p1 = project3D(cPt.x, cPt.y, cPt.z, cx, cy, scale);
      const p2 = project3D(outPts[oIdx].x, outPts[oIdx].y, outPts[oIdx].z, cx, cy, scale);
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
    }
    ctx.restore();
  }

  if (!isAll && metrics.triageShare > 8 && crossings.length > 0) {
    const branchAnchor = crossings[crossings.length - 1];
    const shedPts = [];
    for (let s = 0; s <= 40; s += 1) {
      const f = s / 40;
      const th = Math.atan2(branchAnchor.z, branchAnchor.x) + f * 1.45;
      const rr = branchAnchor.r + f * (0.35 + metrics.triageShare * 0.005);
      shedPts.push({
        x: rr * Math.cos(th),
        y: branchAnchor.y + f * 0.34,
        z: rr * Math.sin(th)
      });
    }
    ctx.save();
    ctx.strokeStyle = "#994e48";
    ctx.lineWidth = 1.9;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    shedPts.forEach((pt, idx) => {
      const p = project3D(pt.x, pt.y, pt.z, cx, cy, scale);
      if (idx === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.stroke();
    ctx.restore();
  }

  if (simState.stageView === "combined") {
    const histSeries = buildHistogramBins(simState);
    draw3DHistogramBars(ctx, cx, cy, scale, outOpts, histSeries, isAll);
  }

  drawHistoryOrigin(ctx, cx, cy, scale, outPts[0]);
  drawIntersectionMarkers(ctx, cx, cy, scale, crossings, stressColor);

  if (isAll) {
    overlayNodes.forEach((node) => {
      const pt = node.arm === "outward" ? evalSpiralPoint(node.pos, outOpts) : evalSpiralPoint(node.pos, inOpts);
      const p = project3D(pt.x, pt.y, pt.z, cx, cy, scale);

      ctx.save();
      ctx.fillStyle = node.color;
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 5.2 * p.scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#182b36";
      ctx.font = "600 10.5px ui-sans-serif, system-ui, sans-serif";
      ctx.fillText(node.short, p.x + 8, p.y + 3.5);
      ctx.restore();

      simState.hitTargets.push({ key: node.key, x: p.x, y: p.y, r: 18 });
    });

    ctx.fillStyle = "#47606a";
    ctx.font = "600 11px ui-sans-serif, system-ui, sans-serif";
    ctx.fillText(
      `Root 1 (t₀) -> Outward expansion & Inward containment · ${crossings.length} intersections (∩)${simState.stageView === "combined" ? " · 12-domain spiral histogram" : ""}`,
      16,
      h - 14
    );
    return;
  }

  ctx.fillStyle = "#47606a";
  ctx.font = "600 11px ui-sans-serif, system-ui, sans-serif";
  ctx.fillText(
    `Origin Root 1 -> Outward λ = ${simState.lambda.toFixed(2)}× vs. Inward μ = ${simState.mu.toFixed(2)}× · ${crossings.length} intersections (∩)`,
    16,
    h - 14
  );
}

function drawEmpiricalTrajectory(ctx, w, h, key, snap) {
  const padL = 52;
  const padR = 18;
  const padT = 22;
  const padB = 26;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  ctx.strokeStyle = "#e3ece8";
  ctx.lineWidth = 1;
  [0, 0.5, 1].forEach((f) => {
    const y = padT + plotH * (1 - f);
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(padL + plotW, y);
    ctx.stroke();
  });

  if (key === "nvd" && snap.nvd?.series) {
    const rows = snap.nvd.series;
    const maxY = Math.max(...rows.map((r) => r.arrivals)) * 1.1;
    const xOf = (i) => padL + (i / (rows.length - 1)) * plotW;
    const yOf = (v) => padT + plotH * (1 - v / maxY);

    ctx.fillStyle = "rgba(153, 78, 72, 0.17)";
    ctx.beginPath();
    ctx.moveTo(xOf(0), yOf(0));
    rows.forEach((r, i) => ctx.lineTo(xOf(i), yOf(r.backlog)));
    ctx.lineTo(xOf(rows.length - 1), yOf(0));
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "#16776f";
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    rows.forEach((r, i) => (i === 0 ? ctx.moveTo(xOf(i), yOf(r.verified)) : ctx.lineTo(xOf(i), yOf(r.verified))));
    ctx.stroke();

    ctx.strokeStyle = "#153b4a";
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    rows.forEach((r, i) => (i === 0 ? ctx.moveTo(xOf(i), yOf(r.arrivals)) : ctx.lineTo(xOf(i), yOf(r.arrivals))));
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = "#60737d";
    ctx.font = "600 10px ui-monospace, SFMono-Regular, monospace";
    ctx.fillText("0", 14, padT + plotH + 3);
    ctx.fillText(`${Math.round(maxY / 1000)}k`, 12, padT + 6);
    rows.forEach((r, i) => {
      ctx.fillText(String(r.year), xOf(i) - 12, h - 7);
    });
    ctx.fillStyle = "#153b4a";
    ctx.fillText("-- Arrivals (108.1k in 2026)", padL + 6, padT - 6);
    ctx.fillStyle = "#16776f";
    ctx.fillText("— Verified (42.6k)", padL + 190, padT - 6);
    ctx.fillStyle = "#994e48";
    ctx.fillText("■ Backlog 51.8% (KEV unanalyzed 1.44%)", padL + 318, padT - 6);
    return;
  }

  if (key === "arxiv" && snap.arxiv?.monthly24) {
    const rows = snap.arxiv.monthly24;
    const maxY = Math.max(...rows.map((r) => r.observed)) * 1.1;
    const xOf = (i) => padL + (i / (rows.length - 1)) * plotW;
    const yOf = (v) => padT + plotH * (1 - v / maxY);

    ctx.fillStyle = "rgba(153, 78, 72, 0.14)";
    ctx.beginPath();
    rows.forEach((r, i) => (i === 0 ? ctx.moveTo(xOf(i), yOf(r.observed)) : ctx.lineTo(xOf(i), yOf(r.observed))));
    for (let i = rows.length - 1; i >= 0; i -= 1) {
      ctx.lineTo(xOf(i), yOf(rows[i].baseline));
    }
    ctx.closePath();
    ctx.fill();

    const octIdx = rows.findIndex((r) => r.month === "2026-10");
    if (octIdx >= 0) {
      ctx.strokeStyle = "#a76b1b";
      ctx.lineWidth = 1.4;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(xOf(octIdx), padT);
      ctx.lineTo(xOf(octIdx), padT + plotH);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    ctx.strokeStyle = "#16776f";
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    rows.forEach((r, i) => (i === 0 ? ctx.moveTo(xOf(i), yOf(r.baseline)) : ctx.lineTo(xOf(i), yOf(r.baseline))));
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.strokeStyle = "#153b4a";
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    rows.forEach((r, i) => (i === 0 ? ctx.moveTo(xOf(i), yOf(r.observed)) : ctx.lineTo(xOf(i), yOf(r.observed))));
    ctx.stroke();

    ctx.fillStyle = "#60737d";
    ctx.font = "600 10px ui-monospace, SFMono-Regular, monospace";
    ctx.fillText("0", 14, padT + plotH + 3);
    ctx.fillText(`${Math.round(maxY / 1000)}k/mo`, 6, padT + 6);
    [0, 6, 12, 18, 23].forEach((idx) => {
      if (rows[idx]) ctx.fillText(rows[idx].month, xOf(idx) - 18, h - 7);
    });
    ctx.fillStyle = "#153b4a";
    ctx.fillText("— Observed (Oct 2026: 42.2k)", padL + 6, padT - 6);
    ctx.fillStyle = "#16776f";
    ctx.fillText("-- M0 pre-LLM (+9.1%/yr)", padL + 196, padT - 6);
    ctx.fillStyle = "#a76b1b";
    ctx.fillText("| Oct 1 cap (FT-04 null)", padL + 368, padT - 6);
    return;
  }

  if (key === "openalex" && snap.openalex?.series) {
    const rows = snap.openalex.series;
    const maxY = Math.max(...rows.map((r) => r.per10k)) * 1.15;
    const xOf = (i) => padL + (i / (rows.length - 1)) * plotW;
    const yOf = (v) => padT + plotH * (1 - v / maxY);

    const censorIdx = rows.findIndex((r) => r.rightCensored);
    if (censorIdx >= 0) {
      ctx.fillStyle = "rgba(167, 107, 27, 0.14)";
      ctx.fillRect(xOf(censorIdx), padT, padL + plotW - xOf(censorIdx), plotH);
    }

    ctx.strokeStyle = "#8c572a";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    rows.forEach((r, i) => (i === 0 ? ctx.moveTo(xOf(i), yOf(r.per10k)) : ctx.lineTo(xOf(i), yOf(r.per10k))));
    ctx.stroke();

    rows.forEach((r, i) => {
      ctx.fillStyle = r.rightCensored ? "#a76b1b" : "#8c572a";
      ctx.beginPath();
      ctx.arc(xOf(i), yOf(r.per10k), 3, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.fillStyle = "#60737d";
    ctx.font = "600 10px ui-monospace, SFMono-Regular, monospace";
    ctx.fillText("0", 14, padT + plotH + 3);
    ctx.fillText(`${maxY.toFixed(1)}/10k`, 4, padT + 6);
    [0, 5, 10, 14].forEach((idx) => {
      if (rows[idx]) ctx.fillText(String(rows[idx].year), xOf(idx) - 12, h - 7);
    });
    ctx.fillStyle = "#8c572a";
    ctx.fillText("— Retracted per 10k works (2022 peak: 14.82)", padL + 6, padT - 6);
    ctx.fillStyle = "#a76b1b";
    ctx.fillText("■ 2024–26 detection-lag window (FT-05)", padL + 292, padT - 6);
    return;
  }

  if (key === "proofreading" && snap.thermo?.grid) {
    const pts = snap.thermo.grid.filter((g) => g.free_energy_per_step_kT === 2);
    const maxLogErr = 1;
    const minLogErr = -4;
    const xOf = (idx) => padL + (idx / (pts.length - 1)) * plotW;
    const yErr = (pct) => {
      const val = Math.log10(Math.max(0.0001, pct));
      const norm = (val - minLogErr) / (maxLogErr - minLogErr);
      return padT + plotH * (1 - Math.max(0, Math.min(1, norm)));
    };
    const yCap = (cap) => padT + plotH * (1 - cap);

    ctx.strokeStyle = "#994e48";
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    pts.forEach((p, i) => (i === 0 ? ctx.moveTo(xOf(i), yErr(p.min_error_rate_pct)) : ctx.lineTo(xOf(i), yErr(p.min_error_rate_pct))));
    ctx.stroke();

    ctx.strokeStyle = "#16776f";
    ctx.lineWidth = 2.3;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    pts.forEach((p, i) => (i === 0 ? ctx.moveTo(xOf(i), yCap(p.max_sustainable_arrival_rel)) : ctx.lineTo(xOf(i), yCap(p.max_sustainable_arrival_rel))));
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = "#60737d";
    ctx.font = "600 10px ui-monospace, SFMono-Regular, monospace";
    ctx.fillText("10⁻⁴%", 8, padT + plotH + 3);
    ctx.fillText("10%", 14, padT + 6);
    pts.forEach((p, i) => {
      ctx.fillText(`N=${p.proofreading_steps_N} (${p.latency_multiplier}×τ)`, xOf(i) - 24, h - 7);
    });
    ctx.fillStyle = "#994e48";
    ctx.fillText("— Log error bound (8.2% -> 0.0004%)", padL + 6, padT - 6);
    ctx.fillStyle = "#16776f";
    ctx.fillText("-- Max arrival rate (1.00 -> 0.235)", padL + 258, padT - 6);
  }
}

function drawTrajectoryChart() {
  if (!trajectoryCanvas) return;
  const rect = trajectoryCanvas.getBoundingClientRect();
  const w = Math.max(300, rect.width || 760);
  const h = Math.round(w * (165 / 760));
  const ctx = syncCanvasResolution(trajectoryCanvas, w, h);

  ctx.clearRect(0, 0, w, h);

  const snap = window.EMPIRICAL_SNAPSHOT;
  if (snap && simState.trajMode === "observed" && EMPIRICAL_CAPABLE_PRESETS.has(simState.presetKey)) {
    drawEmpiricalTrajectory(ctx, w, h, simState.presetKey, snap);
    return;
  }

  const padL = 38;
  const padR = 16;
  const padT = 18;
  const padB = 24;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const { steps, arrivals, verified, triageLoss, maxY } = computeQueueSimulation(simState);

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

function updateTrajHeader() {
  const canObserved = Boolean(window.EMPIRICAL_SNAPSHOT && EMPIRICAL_CAPABLE_PRESETS.has(simState.presetKey));
  if (trajModeBtn) {
    trajModeBtn.hidden = !canObserved;
    if (canObserved) {
      trajModeBtn.textContent =
        simState.trajMode === "observed" ? "Switch to simulated queue" : "Show observed empirical record";
    }
  }
  if (canObserved && simState.trajMode === "observed") {
    if (simState.presetKey === "nvd") {
      trajTitleEl.textContent = "Observed NIST NVD 2.0 + CISA KEV census (2019–2026)";
      trajNoteEl.textContent = "Exact public-domain annual CVE arrivals, verified count & 51.8% backlog";
    } else if (simState.presetKey === "arxiv") {
      trajTitleEl.textContent = "Observed arXiv submissions vs. pre-LLM M0 baseline (2024–2026)";
      trajNoteEl.textContent = "Includes Oct 1, 2026 policy break showing zero immediate drop (FT-04)";
    } else if (simState.presetKey === "openalex") {
      trajTitleEl.textContent = "Observed OpenAlex retractions per 10k works (2012–2026)";
      trajNoteEl.textContent = "Shaded 2024–26 zone marks 1–4 yr detection lag & denominator jump (FT-05)";
    } else if (simState.presetKey === "proofreading") {
      trajTitleEl.textContent = "Pilot 4 · Hopfield kinetic proofreading Pareto frontier (Δμ = 2 kBT)";
      trajNoteEl.textContent = "Error bound falls 8.2% -> 0.0004% while sustainable arrival rate drops to 0.235×";
    }
  } else {
    trajTitleEl.textContent = "Input vs. verified throughput across 24 cycles";
    trajNoteEl.textContent = "Exploratory simulation of burstiness spikes (c²ₐ) & backlog/triage gap";
  }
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
  if (outProofreadEl) {
    outProofreadEl.textContent = `${metrics.effectiveSteps} step${metrics.effectiveSteps > 1 ? "s" : ""}`;
  }
  if (outErrorEl) {
    outErrorEl.textContent =
      metrics.minErrorPct < 0.01 ? `${metrics.minErrorPct.toFixed(4)}%` : `${metrics.minErrorPct.toFixed(2)}%`;
  }

  outRegimeEl.textContent = metrics.regime;
  outRegimeEl.className = `regime-label ${metrics.regimeClass}`;
  outDiagEl.textContent = metrics.diagnostic;

  updateTrajHeader();
  drawTrajectoryChart();
  drawSpiralStage();
}

function applyPreset(key) {
  const p = presets[key];
  if (!p) return;
  simState.presetKey = key;
  simState.trajMode = EMPIRICAL_CAPABLE_PRESETS.has(key) ? "observed" : "simulated";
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
  if (presetLensEl) presetLensEl.textContent = p.lens || "Timeline root 1";
  presetBasisEl.textContent = p.basis;
  presetTitleEl.textContent = p.title;
  presetDescEl.textContent = p.description;

  updateLiveOutputs();
}

epochTabs.forEach((tab) => {
  tab.addEventListener("click", () => applyPreset(tab.dataset.preset));
});

stageViewBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    simState.stageView = btn.dataset.stageView || "combined";
    stageViewBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", active ? "true" : "false");
    });
    drawSpiralStage();
  });
});

if (trajModeBtn) {
  trajModeBtn.addEventListener("click", () => {
    simState.trajMode = simState.trajMode === "observed" ? "simulated" : "observed";
    updateLiveOutputs();
  });
}

Object.keys(sliderEls).forEach((k) => {
  sliderEls[k].addEventListener("input", (e) => {
    simState[k] = Number.parseFloat(e.target.value);
    simState.trajMode = "simulated";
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
    simState.dragging = simState.stageView !== "histogram2d";
    simState.dragMoved = false;
    simState.lastPointerX = e.clientX;
    simState.lastPointerY = e.clientY;
    if (simState.dragging) {
      spiralCanvas.setPointerCapture(e.pointerId);
    }
  });

  spiralCanvas.addEventListener("pointermove", (e) => {
    const rect = spiralCanvas.getBoundingClientRect();
    simState.hoverPos = { x: e.clientX - rect.left, y: e.clientY - rect.top };

    if (!simState.dragging) {
      if (simState.stageView !== "spiral3d") {
        drawSpiralStage();
      }
      return;
    }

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

  spiralCanvas.addEventListener("pointerleave", () => {
    simState.hoverPos = null;
    simState.hoveredHistIndex = -1;
    if (!simState.dragging) {
      drawSpiralStage();
    }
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
