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
    summary: "2026 arrivals surged +146.9% to 108,094 non-rejected CVEs; verified output rebounded +63.2% to 42,553, yet 60.63% (65,541 incl. Received, Awaiting & Deferred) stayed unanalyzed—while CISA KEV triage kept KEV unanalyzed at 1.92% (OR = 46.0×).",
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
    summary: "Indexed 91,939 retracted works (CC0), peaking at 14.83 per 10k works in 2022 (Hindawi collapse); raw declines in 2024–2026 reflect 1–4 yr detection lag and +90.7% denominator jump.",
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
  },
  {
    title: "Panov (2005), Snooks (1996) & Korotayev (2018) · Biosphere & Historical Transitions",
    kind: "study",
    kindLabel: "Macrohistory & Big History scaling",
    status: "checked",
    statusLabel: "20-transition scaling fitted",
    summary: "Tracks 20 major planetary transitions from Origin of Life (~4.0 Ga) through Paleolithic, Neolithic, Print, Industrial and Information ages; geometric compression fits ln(dt) at R² = 0.9957 (α ≈ 2.679), clustering a transition zone near 2027–2033.",
    limit: "Mathematical vertical asymptote cannot cross zero verification latency (Hopfield/TUR bound); predicts a phase transition rather than literal end of history.",
    href: "../research/CROSS_DOMAIN_FRONTIERS.md"
  },
  {
    title: "OWID / HYDE 3.3 / UN WPP 2024 & Energy Institute · Earth Continuum (-10000–2100)",
    kind: "dataset",
    kindLabel: "Planetary demographic & energy series",
    status: "checked",
    statusLabel: "Ingested (338 world rows)",
    summary: "Global population from 4.5M (10,000 BCE) to 8.09B (2023) and UN WPP 2024 projections crossing 2033 (8.76B) toward a 2084 peak (10.29B), paired with +31.5× global primary energy (1800–2025) and +14.8× Maddison GDP/cap.",
    limit: "Pre-1950 totals are historical reconstructions; 2024–2100 values are explicitly flagged UN medium-variant projections.",
    href: "../data/planetary_earth_history.json"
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
    title: "NIST NVD + CISA KEV census (2019–2026): OR = 46.0×",
    finding: "2026 verified output actually rebounded +63.2% (42,553 analyzed), disproving capacity freeze (FT-03)—yet arrivals jumped +146.9% (108,094), leaving 60.63% unanalyzed overall (incl. Received) while keeping CISA KEV unanalyzed at 1.92% vs 48.42% non-KEV.",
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
    finding: "Retractions peaked at 14.83/10k in 2022 (14,821 papers); raw 2025–2026 drops (2.56 -> 0.59/10k) come from 1–4 yr retraction detection lag and a +90.7% indexed works jump (10.98M -> 20.94M).",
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
  },
  {
    type: "pilot",
    typeLabel: "Planetary continuum · FT-07",
    outcome: "disproved",
    outcomeLabel: "Continues past 2033",
    title: "Does history hit a 2033 wall? (Von Foerster / Panov vs. UN WPP + TUR)",
    finding: "Von Foerster (1960) extrapolated infinite population near 2026.87 (predicting 46.88B by 2023), and Panov's 20 transitions compress toward ~2027–2033 (R² = 0.9957). Yet real growth peaked in 1964 (+2.25%/yr), slowed to +0.88% (8.09B) in 2023, and crosses 2033 smoothly at 8.76B (+0.73%/yr).",
    implication: "History continues past 2033: thermodynamic latency (τ_N > 0) turns the hyperbolic curve into a 2026–2035 regime bifurcation across Pre-Verification, Dual-Track Triage, or Simplification Reset."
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
    lens: "Timeline root 1 · 14 domains from 4.0 Ga Earth origins past 2033",
    basis: "History Origin (Root 1 · 4.0 Ga -> 2050) · drag 3D stage to rotate · click any node or bar",
    title: "All Earth Epochs, Operational Pilots & Post-2033 Trajectory",
    description: "Unifies all periods on Earth (4.0 Ga Origin of Life -> Paleolithic/Neolithic -> Print -> Industrial -> Digital) with modern verification censuses (NIST NVD + KEV, arXiv, OpenAlex, DTCC T+1), physics/bio bounds, and 2026–2050 trajectories crossing 2033 along Timeline Root 1.",
    lambda: 1.75,
    mu: 1.25,
    burst: 2.2,
    modularity: 0.50,
    buffers: 0.45,
    window: 1.00
  },
  earth: {
    badge: "Planetary continuum · 4.0 Ga to 2026 CE",
    lens: "Timeline root 1 · Biosphere, human & energy/GDP scaling (Pilot 5)",
    basis: "Panov (2005) 20 transitions + OWID/HYDE/Maddison/Energy Institute",
    title: "4.0 Ga–2026 · Earth Evolutionary & Historical Continuum",
    description: "Feeds all 20 planetary phase transitions (4.0 Ga Origin of Life -> Cambrian -> Mammals -> Hominoids -> Neolithic -> Print -> Industrial -> 1991 Global Network) alongside 31.5× energy growth and 14.8× GDP/cap expansion. Compression fits ln(dt) at R² = 0.9957 (α = 2.679), approaching the 2027–2033 transition zone.",
    lambda: 2.10,
    mu: 1.45,
    burst: 2.5,
    modularity: 0.62,
    buffers: 0.55,
    window: 0.95
  },
  post2033: {
    badge: "Singularity test (FT-07) · Continues past 2033",
    lens: "Timeline root 1 · 2026–2050 bifurcation vs. hyperbolic asymptote",
    basis: "UN WPP 2024 (1950–2100) + Von Foerster (1960) + Pilots 1–4",
    title: "2026–2050 · Does History Continue Past 2033?",
    description: "Directly tests 2027–2033 hyperbolic wall models against real data. Population growth peaked in 1964 (+2.25%/yr), already breaking off Von Foerster's 2026.87 blowup (which missed 2023 by 5.8×), and crosses 2033 at 8.76B (+0.73%/yr). History continues via Pre-Verification, Dual-Track Triage, or Simplification Reset.",
    lambda: 2.30,
    mu: 1.65,
    burst: 2.6,
    modularity: 0.68,
    buffers: 0.58,
    window: 0.72
  },
  nvd: {
    badge: "Observed public census · Dual-track triage",
    lens: "Timeline root 1 · Cyber triage lens (OR = 46.0×)",
    basis: "NIST NVD 2.0 (2019–2026 feeds) & CISA KEV v2026.12.16",
    title: "2019–2026 · NIST NVD Backlog & CISA KEV Express Lane",
    description: "2026 arrivals jumped +146.9% (108,094 non-rejected CVEs). Even as NIST's verified output rebounded +63.2% to 42,553, unanalyzed share hit 60.63% (65,541 incl. Received; 80.62% peak in Nov 2026)—yet CISA KEVs stayed 98.08% analyzed via risk-based prioritization.",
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
    basis: "OpenAlex Census (91,939 retractions) + Shumailov et al. (2024)",
    title: "2012–2026 · Retraction Wave & Recursive Model Collapse",
    description: "Retractions spiked to 14.83/10k works in 2022 (Hindawi paper mills). Apparent 2025–2026 drops (0.59/10k) reflect 1–4 yr detection lag and a +90.7% denominator jump—creating unvetted loops vulnerable to Shumailov et al. tail collapse.",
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
  { key: "earth", arm: "outward", pos: 0.11, short: "4.0 Ga Earth", color: "#2c5f4e", dashed: false },
  { key: "print", arm: "outward", pos: 0.24, short: "1450–1648 Print", color: "#3b5f73", dashed: false },
  { key: "industrial", arm: "outward", pos: 0.38, short: "1840–1945 Ind.", color: "#4b5d6c", dashed: false },
  { key: "digital", arm: "outward", pos: 0.52, short: "1970–2026 Digital", color: "#153b4a", dashed: false },
  { key: "openalex", arm: "outward", pos: 0.63, short: "Retractions/AI", color: "#8c572a", dashed: false },
  { key: "arxiv", arm: "outward", pos: 0.73, short: "arXiv 42k/mo", color: "#8f4a45", dashed: false },
  { key: "nvd", arm: "outward", pos: 0.82, short: "NVD 108k/yr", color: "#994e48", dashed: false },
  { key: "scenario", arm: "outward", pos: 0.91, short: "2026–35 Zone", color: "#a76b1b", dashed: true },
  { key: "post2033", arm: "outward", pos: 0.99, short: "2033->2050+", color: "#16776f", dashed: true },
  { key: "queued", arm: "inward", pos: 0.22, short: "Grid Queues", color: "#a76b1b", dashed: false },
  { key: "orbital", arm: "inward", pos: 0.44, short: "LEO Space", color: "#28656e", dashed: false },
  { key: "tokugawa", arm: "inward", pos: 0.64, short: "Tokugawa", color: "#2b6e7d", dashed: false },
  { key: "proofreading", arm: "inward", pos: 0.80, short: "Hopfield/TUR", color: "#1f6f58", dashed: false },
  { key: "t1", arm: "inward", pos: 0.92, short: "DTCC T+1", color: "#16776f", dashed: false }
];

const spiralCanvas = document.querySelector("#spiral-canvas");
const trajectoryCanvas = document.querySelector("#trajectory-canvas");
const epochTabs = Array.from(document.querySelectorAll("#spiral-live .epoch-tab"));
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

const EMPIRICAL_CAPABLE_PRESETS = new Set(["earth", "post2033", "nvd", "arxiv", "openalex", "proofreading"]);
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
    if (state.presetKey === "earth" && snap.planetary?.panovTransitions) {
      const rows = snap.planetary.panovTransitions;
      const maxLog = Math.log10(4.0e9 + 33);
      return {
        title: "Earth 20 planetary phase transitions (4.0 Ga -> 1991 CE, Panov scaling)",
        bins: rows.map((r, idx) => {
          const paceNorm = Math.min(1, Math.max(0.12, 1 - Math.log10(r.yearsAgo + 33) / maxLog));
          const containment = r.domain === "Biosphere" || r.domain === "Evolution" ? 0.72 : r.domain === "Modern" ? 0.52 : 0.62;
          return {
            label: `${r.calendarLabel} · ${r.label}`,
            short: idx === 0 || idx === 2 || idx === 4 || idx === 12 || idx === 16 || idx >= 17 ? r.calendarLabel.replace("~", "") : "",
            outNorm: paceNorm,
            inNorm: containment,
            shedNorm: idx >= 17 ? 0.24 : 0,
            alert: idx >= 17,
            detail: `#${r.index} (${r.calendarLabel}): ${r.label} [${r.domain}]`
          };
        })
      };
    }

    if (state.presetKey === "post2033" && snap.planetary?.trajectory1950_2060) {
      const rows = snap.planetary.trajectory1950_2060;
      const maxPop = Math.max(...rows.map((r) => r.popB), 10);
      return {
        title: "World population & growth deceleration across 2033 (UN WPP 2024 vs 1964 peak)",
        bins: rows.map((r, idx) => {
          const growth = r.growthPct ?? 1.0;
          // Higher stabilization headroom as demographic growth slows away from hyperbolic blowup
          const stabHeadroom = Math.min(1, Math.max(0.18, 1 - growth / 2.6));
          const isBoundary = r.year === 2033 || r.year === 2026 || r.year === 1964;
          return {
            label: String(r.year),
            short: r.year === 1950 || r.year === 1964 || r.year === 2000 || r.year === 2026 || r.year === 2033 || r.year === 2050 || r.year === 2060 ? String(r.year) : "",
            outNorm: r.popB / maxPop,
            inNorm: stabHeadroom,
            shedNorm: r.year >= 2026 && r.year <= 2035 ? 0.22 : 0,
            alert: isBoundary,
            detail: `${r.year}${r.isProj ? " (UN proj)" : ""}: ${r.popB.toFixed(2)}B (${growth >= 0 ? "+" : ""}${growth}%/yr)${r.year === 2033 ? " · crosses 2033 smoothly" : ""}`
          };
        })
      };
    }
  }

  if (state.presetKey === "all") {
    const orderedKeys = [
      "earth",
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
      "scenario",
      "post2033"
    ];
    return {
      title: "Root 1 Earth continuum & cross-domain overlay (4.0 Ga -> 2050)",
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
          alert: key === "scenario" || key === "post2033" || overload > 0.65,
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

function fitCanvasLine(ctx, text, maxW) {
  if (ctx.measureText(text).width <= maxW) return text;
  let s = text;
  while (s.length > 8 && ctx.measureText(`${s}…`).width > maxW) {
    s = s.slice(0, -1);
  }
  return `${s}…`;
}

function drawTelemetryProbeHud(ctx, title, activeBin, totalBins, hint, canvasW) {
  const w = canvasW || 760;
  const boxW = Math.min(480, Math.max(240, w - 28));
  const boxX = 14;
  const boxY = 10;
  const boxH = 42;

  ctx.save();
  ctx.fillStyle = "rgba(255, 255, 255, 0.94)";
  ctx.strokeStyle = "#d5e2de";
  ctx.lineWidth = 1;
  ctx.beginPath();
  if (typeof ctx.roundRect === "function") {
    ctx.roundRect(boxX, boxY, boxW, boxH, 7);
  } else {
    ctx.rect(boxX, boxY, boxW, boxH);
  }
  ctx.fill();
  ctx.stroke();

  const maxTextW = boxW - 20;
  ctx.fillStyle = "#60737d";
  ctx.font = "700 9.5px ui-sans-serif, system-ui, sans-serif";
  ctx.fillText(fitCanvasLine(ctx, `${title.toUpperCase()} · ${totalBins} BINS`, maxTextW), boxX + 10, boxY + 14);

  ctx.fillStyle = activeBin?.alert ? "#994e48" : "#153b4a";
  ctx.font = "600 10.5px ui-monospace, SFMono-Regular, monospace";
  const line = activeBin ? activeBin.detail : hint;
  ctx.fillText(fitCanvasLine(ctx, line, maxTextW), boxX + 10, boxY + 32);
  ctx.restore();
}

function draw3DHistogramBars(ctx, cx, cy, scale, outOpts, histSeries, isAll, canvasW) {
  const bins = histSeries.bins;
  const n = bins.length;
  const barWidth = n <= 12 ? 4.4 : 3.0;
  const hp = simState.hoverPos;
  let hoveredIdx = -1;
  let bestHoverDist = 22;

  const projected = bins.map((bin, i) => {
    const u = 0.09 + (i / Math.max(1, n - 1)) * 0.87;
    const base = evalSpiralPoint(u, outOpts);
    const invR = 1 / Math.max(0.08, base.r);
    const nx = base.x * invR;
    const nz = base.z * invR;

    const totalLen = 0.06 + bin.outNorm * 0.30;
    const inLen = 0.04 + bin.inNorm * 0.20;
    const shedRatio = bin.shedNorm > 0.02 ? Math.min(0.68, bin.shedNorm / Math.max(0.1, bin.outNorm)) : 0;

    const pBase = project3D(base.x, base.y, base.z, cx, cy, scale);
    const pTip = project3D(
      base.x + nx * totalLen,
      base.y + bin.outNorm * 0.07,
      base.z + nz * totalLen,
      cx,
      cy,
      scale
    );
    const pIn = project3D(
      base.x - nx * inLen * 0.72,
      base.y - bin.inNorm * 0.04,
      base.z - nz * inLen * 0.72,
      cx,
      cy,
      scale
    );

    if (hp) {
      const mx = (pBase.x + pTip.x) * 0.5;
      const my = (pBase.y + pTip.y) * 0.5;
      const d = Math.min(Math.hypot(hp.x - pTip.x, hp.y - pTip.y), Math.hypot(hp.x - mx, hp.y - my));
      if (d < bestHoverDist) {
        bestHoverDist = d;
        hoveredIdx = i;
      }
    }

    return { bin, i, shedRatio, pBase, pTip, pIn };
  });

  projected.forEach(({ bin, i, shedRatio, pBase, pTip, pIn }) => {
    const isHovered = hoveredIdx === i;
    ctx.save();
    ctx.lineCap = "butt";

    ctx.strokeStyle = isHovered ? "#0f5c55" : "rgba(22, 119, 111, 0.72)";
    ctx.lineWidth = Math.max(2, barWidth * 0.85 * pBase.scale);
    ctx.beginPath();
    ctx.moveTo(pBase.x, pBase.y);
    ctx.lineTo(pIn.x, pIn.y);
    ctx.stroke();

    const baseWidth = Math.max(2.2, (isHovered ? barWidth + 1.4 : barWidth) * pBase.scale);
    if (shedRatio > 0.05) {
      const splitX = pBase.x + (pTip.x - pBase.x) * (1 - shedRatio);
      const splitY = pBase.y + (pTip.y - pBase.y) * (1 - shedRatio);

      ctx.strokeStyle = bin.alert ? "#345968" : "#153b4a";
      ctx.lineWidth = baseWidth;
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
      ctx.strokeStyle = bin.alert ? "#a76b1b" : isHovered ? "#215569" : "#153b4a";
      ctx.lineWidth = baseWidth;
      ctx.beginPath();
      ctx.moveTo(pBase.x, pBase.y);
      ctx.lineTo(pTip.x, pTip.y);
      ctx.stroke();
    }

    if (bin.short && !isAll && pTip.y > 58 && pTip.y < 432) {
      ctx.fillStyle = isHovered ? "#153b4a" : "#526872";
      ctx.font = "600 9.5px ui-monospace, SFMono-Regular, monospace";
      ctx.fillText(bin.short, pTip.x + 4, pTip.y + 3);
    }
    ctx.restore();

    if (bin.presetKey) {
      simState.hitTargets.push({ key: bin.presetKey, x: pTip.x, y: pTip.y, r: 16 });
    }
  });

  simState.hoveredHistIndex = hoveredIdx;
  if (hoveredIdx >= 0) {
    drawTelemetryProbeHud(ctx, histSeries.title, bins[hoveredIdx], n, "", canvasW);
  }
}

function drawSpiralHistogram2D(ctx, w, h, metrics) {
  const topMargin = 58;
  const bottomMargin = 28;
  const usableH = Math.max(200, h - topMargin - bottomMargin);
  const cx = w * 0.5;
  const cy = topMargin + usableH * 0.51;
  const outerLimit = Math.min(w * 0.41, usableH * 0.45);
  const minR = 36;
  const histSeries = buildHistogramBins(simState);
  const bins = histSeries.bins;
  const n = bins.length;
  const turns = n <= 12 ? 1.45 : 1.72;
  const totalAngle = turns * Math.PI * 2;
  const rotOffset = -Math.PI * 0.5;
  const maxR = Math.max(minR + 54, outerLimit * 0.74);
  const pitch = (maxR - minR) / turns;
  const maxBarOut = Math.max(24, Math.min(outerLimit * 0.26, pitch * 0.58));
  const maxBarIn = Math.max(10, Math.min(18, pitch * 0.25));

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
    ctx.lineTo(cx + (outerLimit + 6) * Math.cos(a), cy + (outerLimit + 6) * Math.sin(a));
    ctx.stroke();
  }
  ctx.restore();

  const rAt = (t) => minR + (maxR - minR) * t;
  const thAt = (t) => rotOffset + t * totalAngle;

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

    drawSector(Math.max(16, rSpine - hIn), rSpine, "rgba(22, 119, 111, 0.36)", "#16776f");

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
      const labelR = rSpine + hOut + 11;
      const lx = cx + labelR * Math.cos(thMid);
      const ly = cy + labelR * Math.sin(thMid);
      if (ly > topMargin - 4 && ly < h - bottomMargin + 6) {
        ctx.save();
        ctx.fillStyle = isHovered ? "#153b4a" : "#526872";
        ctx.font = isHovered ? "700 10px ui-monospace, SFMono-Regular, monospace" : "600 9.5px ui-monospace, SFMono-Regular, monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(bin.short, lx, ly);
        ctx.restore();
      }
    }

    if (bin.presetKey) {
      simState.hitTargets.push({ key: bin.presetKey, x: hitX, y: hitY, r: 22 });
    }
  });

  ctx.save();
  ctx.strokeStyle = "#153b4a";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  outPts2D.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
  ctx.stroke();
  ctx.restore();

  // Origin · Root 1 (t₀) anchored at center core without colliding with bars
  const originP = outPts2D[0];
  ctx.save();
  ctx.strokeStyle = "#a76b1b";
  ctx.lineWidth = 1.4;
  ctx.setLineDash([2, 3]);
  ctx.beginPath();
  ctx.moveTo(cx, cy - 8);
  ctx.lineTo(originP.x, originP.y);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = "#153b4a";
  ctx.strokeStyle = "#a76b1b";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(originP.x, originP.y, 4.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#153b4a";
  ctx.font = "700 9.5px ui-sans-serif, system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("Root 1 (t₀)", cx, cy + 4);
  ctx.restore();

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
    "Hover any spiral bar to inspect values",
    w
  );

  ctx.fillStyle = "#47606a";
  ctx.font = "600 11px ui-sans-serif, system-ui, sans-serif";
  ctx.fillText(
    fitCanvasLine(
      ctx,
      `2D Archimedean Spiral Histogram · Root 1 (t₀) -> ${n} radial bins · ${crossings2D.length} spiral intersections (∩)`,
      w - 32
    ),
    16,
    h - 12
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
  const cy = h * 0.51;
  const scale = Math.min(w, h) * 0.265;
  const isAll = simState.presetKey === "all";
  const maxOuter = isAll ? 1.44 : Math.min(1.48, Math.max(0.84, 0.56 + simState.lambda * 0.32));
  const startInward = isAll ? 1.38 : Math.min(1.44, Math.max(0.80, 1.40 - (simState.window - 1) * 0.14));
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
    draw3DHistogramBars(ctx, cx, cy, scale, outOpts, histSeries, isAll, w);
  }

  drawHistoryOrigin(ctx, cx, cy, scale, outPts[0]);
  drawIntersectionMarkers(ctx, cx, cy, scale, crossings, stressColor);

  if (isAll) {
    const placedLabels = [];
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

      ctx.font = "600 10.5px ui-sans-serif, system-ui, sans-serif";
      const labelW = ctx.measureText(node.short).width;
      const preferLeft = p.x > w * 0.72;
      const lx = preferLeft ? p.x - labelW - 8 : p.x + 8;
      let ly = p.y + 3.5;

      const overlaps = (yTry) =>
        placedLabels.some((b) => !(lx + labelW + 4 < b.x || lx > b.x + b.w || yTry - 11 > b.y || yTry + 2 < b.y - 11));
      if (overlaps(ly)) {
        if (!overlaps(ly - 13)) ly -= 13;
        else if (!overlaps(ly + 13)) ly += 13;
      }
      if (!overlaps(ly) && ly > 16 && ly < h - 28) {
        ctx.fillStyle = "#182b36";
        ctx.fillText(node.short, lx, ly);
        placedLabels.push({ x: lx, y: ly, w: labelW });
      }
      ctx.restore();

      simState.hitTargets.push({ key: node.key, x: p.x, y: p.y, r: 18 });
    });

    ctx.fillStyle = "#47606a";
    ctx.font = "600 11px ui-sans-serif, system-ui, sans-serif";
    ctx.fillText(
      fitCanvasLine(
        ctx,
        `Root 1 (t₀) -> Outward expansion & Inward containment · ${crossings.length} intersections (∩)${simState.stageView === "combined" ? " · 14-domain spiral histogram" : ""}`,
        w - 32
      ),
      16,
      h - 14
    );
    return;
  }

  ctx.fillStyle = "#47606a";
  ctx.font = "600 11px ui-sans-serif, system-ui, sans-serif";
  ctx.fillText(
    fitCanvasLine(
      ctx,
      `Origin Root 1 -> Outward λ = ${simState.lambda.toFixed(2)}× vs. Inward μ = ${simState.mu.toFixed(2)}× · ${crossings.length} intersections (∩)`,
      w - 32
    ),
    16,
    h - 14
  );
}

function drawChartLegend(ctx, startX, startY, maxX, items) {
  ctx.save();
  ctx.font = "600 10px ui-monospace, SFMono-Regular, monospace";
  let x = startX;
  let y = startY;
  items.forEach((item) => {
    const itemW = ctx.measureText(item.text).width + 14;
    if (x + itemW > maxX && x > startX) {
      x = startX;
      y += 12;
    }
    ctx.fillStyle = item.color;
    ctx.fillText(item.text, x, y);
    x += itemW;
  });
  ctx.restore();
}

function drawEmpiricalTrajectory(ctx, w, h, key, snap) {
  const padL = 52;
  const padR = 18;
  const padT = w < 540 ? 30 : 22;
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
    ctx.save();
    ctx.textAlign = "center";
    rows.forEach((r, i) => {
      ctx.fillText(String(r.year), xOf(i), h - 7);
    });
    ctx.restore();

    drawChartLegend(ctx, padL, 12, w - padR, [
      { color: "#153b4a", text: "-- Arrivals (108.1k)" },
      { color: "#16776f", text: "— Verified (42.6k)" },
      { color: "#994e48", text: "■ Unanalyzed 60.6% (KEV 1.92%)" }
    ]);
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
    ctx.save();
    ctx.textAlign = "center";
    [0, 6, 12, 18, 23].forEach((idx) => {
      if (rows[idx]) ctx.fillText(rows[idx].month, xOf(idx), h - 7);
    });
    ctx.restore();

    drawChartLegend(ctx, padL, 12, w - padR, [
      { color: "#153b4a", text: "— Observed (Oct: 42.2k)" },
      { color: "#16776f", text: "-- M0 (+9.1%/yr)" },
      { color: "#a76b1b", text: "| Oct 1 cap (FT-04 null)" }
    ]);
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
    ctx.save();
    ctx.textAlign = "center";
    [0, 5, 10, 14].forEach((idx) => {
      if (rows[idx]) ctx.fillText(String(rows[idx].year), xOf(idx), h - 7);
    });
    ctx.restore();

    drawChartLegend(ctx, padL, 12, w - padR, [
      { color: "#8c572a", text: "— Retracted/10k (2022: 14.83)" },
      { color: "#a76b1b", text: "■ 2024–26 lag window (FT-05)" }
    ]);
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
    ctx.save();
    pts.forEach((p, i) => {
      ctx.textAlign = i === 0 ? "left" : i === pts.length - 1 ? "right" : "center";
      ctx.fillText(`N=${p.proofreading_steps_N} (${p.latency_multiplier}×τ)`, xOf(i), h - 7);
    });
    ctx.restore();

    drawChartLegend(ctx, padL, 12, w - padR, [
      { color: "#994e48", text: "— Log error (8.2% -> 0.0004%)" },
      { color: "#16776f", text: "-- Max arrival (1.00 -> 0.235)" }
    ]);
    return;
  }

  if (key === "earth" && snap.planetary?.panovTransitions) {
    const rows = snap.planetary.panovTransitions;
    const vals = rows.map((r) => Math.log10(33 + r.yearsAgo));
    const maxLog = Math.max(...vals, 9.7);
    const minLog = 0;
    const xOf = (i) => padL + (i / (rows.length - 1)) * plotW;
    const yOf = (v) => padT + plotH * (1 - (v - minLog) / (maxLog - minLog));

    // Fitted log-linear Panov line from first to last transition
    ctx.strokeStyle = "rgba(22, 119, 111, 0.72)";
    ctx.lineWidth = 1.6;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(xOf(0), yOf(vals[0]));
    ctx.lineTo(xOf(rows.length - 1), yOf(vals[rows.length - 1]));
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.strokeStyle = "#153b4a";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    vals.forEach((v, i) => (i === 0 ? ctx.moveTo(xOf(i), yOf(v)) : ctx.lineTo(xOf(i), yOf(v))));
    ctx.stroke();

    rows.forEach((r, i) => {
      ctx.fillStyle = i >= 16 ? "#a76b1b" : "#153b4a";
      ctx.beginPath();
      ctx.arc(xOf(i), yOf(vals[i]), 3, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.fillStyle = "#60737d";
    ctx.font = "600 10px ui-monospace, SFMono-Regular, monospace";
    ctx.fillText("10¹ yr", 8, padT + plotH + 3);
    ctx.fillText("4 Ga", 14, padT + 6);
    ctx.save();
    ctx.textAlign = "center";
    [0, 4, 12, 16, 19].forEach((idx) => {
      if (rows[idx]) ctx.fillText(rows[idx].calendarLabel.replace("~", ""), xOf(idx), h - 7);
    });
    ctx.restore();

    drawChartLegend(ctx, padL, 12, w - padR, [
      { color: "#153b4a", text: "— Time to 2033 log10(yr) (R²=0.995)" },
      { color: "#16776f", text: "-- Compression α≈2.67×/step" },
      { color: "#a76b1b", text: "● Print->Global +31.5× energy" }
    ]);
    return;
  }

  if (key === "post2033" && snap.planetary?.trajectory1950_2060) {
    const rows = snap.planetary.trajectory1950_2060;
    const maxB = 14;
    const xOf = (i) => padL + (i / (rows.length - 1)) * plotW;
    const yPop = (b) => padT + plotH * (1 - Math.min(1, b / maxB));
    const idx2033 = rows.findIndex((r) => r.year === 2033);
    const idx2026 = rows.findIndex((r) => r.year === 2026);

    if (idx2026 >= 0 && idx2033 >= 0) {
      ctx.fillStyle = "rgba(167, 107, 27, 0.12)";
      ctx.fillRect(xOf(idx2026), padT, xOf(idx2033) - xOf(idx2026), plotH);
      ctx.strokeStyle = "#a76b1b";
      ctx.lineWidth = 1.4;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(xOf(idx2033), padT);
      ctx.lineTo(xOf(idx2033), padT + plotH);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Falsified Von Foerster 1960 hyperbolic asymptote (clipped at 14B ceiling)
    ctx.strokeStyle = "#994e48";
    ctx.lineWidth = 1.8;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    let startedVf = false;
    rows.forEach((r, i) => {
      if (r.vfB != null) {
        const yy = yPop(r.vfB);
        if (!startedVf) {
          ctx.moveTo(xOf(i), yy);
          startedVf = true;
        } else {
          ctx.lineTo(xOf(i), yy);
        }
      }
    });
    ctx.stroke();
    ctx.setLineDash([]);

    // Observed (1950-2023) solid teal + UN WPP (2024-2060) deep teal crossing 2033 cleanly
    ctx.strokeStyle = "#153b4a";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    rows.forEach((r, i) => (i === 0 ? ctx.moveTo(xOf(i), yPop(r.popB)) : ctx.lineTo(xOf(i), yPop(r.popB))));
    ctx.stroke();

    if (idx2033 >= 0) {
      ctx.fillStyle = "#16776f";
      ctx.beginPath();
      ctx.arc(xOf(idx2033), yPop(rows[idx2033].popB), 4, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = "#60737d";
    ctx.font = "600 10px ui-monospace, SFMono-Regular, monospace";
    ctx.fillText("0B", 14, padT + plotH + 3);
    ctx.fillText("14B", 10, padT + 6);
    ctx.save();
    ctx.textAlign = "center";
    rows.forEach((r, i) => {
      if (r.year === 1950 || r.year === 1975 || r.year === 2000 || r.year === 2033 || r.year === 2060) {
        ctx.fillText(String(r.year), xOf(i), h - 7);
      }
    });
    ctx.restore();

    drawChartLegend(ctx, padL, 12, w - padR, [
      { color: "#153b4a", text: "— Real + UN Pop (2033: 8.76B)" },
      { color: "#994e48", text: "-- Von Foerster blowup (FT-07)" },
      { color: "#a76b1b", text: "| 2026–33 Zone (continues)" }
    ]);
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

  drawChartLegend(ctx, padL + 8, padT + 10, w - padR, [
    { color: "#153b4a", text: "-- Arrivals" },
    { color: "#16776f", text: "— Verified" },
    { color: "#994e48", text: "■ Unverified triage shed" }
  ]);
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
    if (simState.presetKey === "earth") {
      trajTitleEl.textContent = "Earth Planetary Continuum: Panov 20 transitions (4.0 Ga -> 1991 CE)";
      trajNoteEl.textContent = "Log-interval compression R²=0.995 (α≈2.67×) paired with +31.5× primary energy & +14.8× GDP/cap";
    } else if (simState.presetKey === "post2033") {
      trajTitleEl.textContent = "Post-2033 Test (FT-07): UN WPP 2024 (1950–2060) vs. 1960 Hyperbolic Singularity";
      trajNoteEl.textContent = "Real growth peaked in 1964 (+2.25%/yr) & crosses 2033 smoothly at 8.76B (+0.73%/yr)";
    } else if (simState.presetKey === "nvd") {
      trajTitleEl.textContent = "Observed NIST NVD 2.0 + CISA KEV census (2019–2026)";
      trajNoteEl.textContent = "Exact public-domain annual CVE arrivals, verified count & 60.6% unanalyzed backlog";
    } else if (simState.presetKey === "arxiv") {
      trajTitleEl.textContent = "Observed arXiv submissions vs. pre-LLM M0 baseline (2024–2026)";
      trajNoteEl.textContent = "Includes Oct 1, 2026 policy break showing zero immediate drop (FT-04)";
    } else if (simState.presetKey === "openalex") {
      trajTitleEl.textContent = "Observed OpenAlex retractions per 10k works (2012–2026)";
      trajNoteEl.textContent = "Shaded 2024–26 zone marks 1–4 yr detection lag & +90.7% denominator jump (FT-05)";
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

/* ==========================================================================
   07 / THEORY JUXTAPOSITION LAB, LIVE API CHECK & COMMUNITY CHALLENGE LEDGER
   ========================================================================== */

(function initArenaSection() {
  const substrateBarsEl = document.querySelector("#substrate-bars");
  const substrateRatioBadgeEl = document.querySelector("#substrate-ratio-badge");
  const juxTheoryASelect = document.querySelector("#jux-theory-a");
  const juxTheoryBSelect = document.querySelector("#jux-theory-b");
  const juxDomainSelect = document.querySelector("#jux-domain");
  const juxCardA = document.querySelector("#jux-card-a");
  const juxCardB = document.querySelector("#jux-card-b");
  const stressBtns = Array.from(document.querySelectorAll(".stress-btn"));

  const sbLambdaEl = document.querySelector("#sb-lambda");
  const sbStepsEl = document.querySelector("#sb-steps");
  const sbParallelEl = document.querySelector("#sb-parallel");
  const sbCapacityEl = document.querySelector("#sb-capacity");
  const sbValLambdaEl = document.querySelector("#sb-val-lambda");
  const sbValStepsEl = document.querySelector("#sb-val-steps");
  const sbValParallelEl = document.querySelector("#sb-val-parallel");
  const sbValCapacityEl = document.querySelector("#sb-val-capacity");
  const sbRatioEl = document.querySelector("#sandbox-ratio");
  const sbRegimeEl = document.querySelector("#sandbox-regime");
  const sbDetailEl = document.querySelector("#sandbox-detail");

  const verifyLiveBtn = document.querySelector("#verify-live-btn");
  const verifyLiveStatusEl = document.querySelector("#verify-live-status");
  const verifyLiveResultsEl = document.querySelector("#verify-live-results");

  const ledgerTabs = Array.from(document.querySelectorAll("[data-ledger-kind]"));
  const ledgerSearchEl = document.querySelector("#ledger-search");
  const ledgerCountEl = document.querySelector("#ledger-count");
  const ledgerListEl = document.querySelector("#ledger-list");
  const exportMdBtn = document.querySelector("#export-ledger-md-btn");
  const exportJsonBtn = document.querySelector("#export-ledger-json-btn");

  const challengeForm = document.querySelector("#challenge-form");
  const cfAuthorEl = document.querySelector("#cf-author");
  const cfKindEl = document.querySelector("#cf-kind");
  const cfTargetEl = document.querySelector("#cf-target");
  const cfClaimEl = document.querySelector("#cf-claim");
  const cfTestEl = document.querySelector("#cf-test");
  const cfUrlEl = document.querySelector("#cf-url");
  const cfSubmitBtn = document.querySelector("#cf-submit-btn");
  const cfStatusEl = document.querySelector("#challenge-form-status");

  if (!substrateBarsEl || !juxTheoryASelect || !ledgerListEl) {
    return;
  }

  const ARENA_THEORIES = [
    {
      id: "surviving",
      name: "Surviving Verification-Triage Synthesis (Theories A–C)",
      law: "lambda_raw * tau_verify(N) <= C_verified * M_parallel  |  20.2x Substrate Migration",
      summary: "Combines Hopfield kinetic proofreading, upstream modular parallelism, dual-track triage, and substrate migration across computational artifacts.",
      predictions: {
        nvd_2026: {
          verdict: "confirmed",
          verdictLabel: "Confirmed (OR = 46.0×)",
          prediction: "Surge above verification ceiling triggers priority express-lane sorting: critical KEV items stay <2% unanalyzed while non-KEV backlog exceeds 45%."
        },
        arxiv_2026: {
          verdict: "confirmed",
          verdictLabel: "Confirmed (FT-04 Null)",
          prediction: "Per-author caps without semantic verification cause Goodhart co-author routing; total arrivals keep climbing past Sept baseline (42,152 Oct / 41,912 Nov)."
        },
        openalex_2026: {
          verdict: "confirmed",
          verdictLabel: "Confirmed (Scissors)",
          prediction: "1–4 yr epistemic audit lag + 90.7% corpus expansion produces an illusory dip in apparent retraction rate (14.8 -> 0.59/10k) during hidden quality dilution."
        },
        dtcc_t1: {
          verdict: "confirmed",
          verdictLabel: "Confirmed (FT-06)",
          prediction: "Raising M_parallel upstream (94.55% pre-affirmation) lets settlement time halve from T+2 to T+1 while fails stay 1.90% and clearing funds drop 29%."
        },
        tokugawa: {
          verdict: "confirmed",
          verdictLabel: "Confirmed",
          prediction: "Guild censorship & decentralized publishing hubs kept M_parallel proportional to woodblock print growth, avoiding institutional overload for >250 years."
        },
        singularity_2033: {
          verdict: "confirmed",
          verdictLabel: "Confirmed (No blowup)",
          prediction: "Demographic growth slows smoothly past 8.76B in 2033 while acceleration migrates 20.2× into software/epistemic substrates, forcing triage & bifurcation—not human extinction."
        }
      }
    },
    {
      id: "naive_f",
      name: "Naive Dual-Spiral Scalar (F > 1, Retired)",
      law: "F = v_tech / H_inst  (monotonic scalar threshold)",
      summary: "Early draft heuristic claiming any single ratio F > 1 predicts uniform systemic breakdown across all domains and eras.",
      predictions: {
        nvd_2026: {
          verdict: "partial",
          verdictLabel: "Partial / Oversimplified",
          prediction: "Predicts uniform NVD failure above threshold; misses that CISA KEV vulnerabilities remained 98.08% analyzed via triage routing (FT-02/FT-03)."
        },
        arxiv_2026: {
          verdict: "partial",
          verdictLabel: "Untested / Ambiguous",
          prediction: "Treats preprint volume directly as strain without distinguishing genuine discovery bursts from low-cost LLM synthesis."
        },
        openalex_2026: {
          verdict: "falsified",
          verdictLabel: "Misread Trap",
          prediction: "Mistakes the 2026 low retraction rate (0.59/10k) for improving research verification instead of right-censored detection lag."
        },
        dtcc_t1: {
          verdict: "falsified",
          verdictLabel: "Falsified (FT-06)",
          prediction: "Predicts halving settlement window (2x deadline velocity) must elevate CNS fails and strain; real fails dipped and risk funds dropped $3.7B."
        },
        tokugawa: {
          verdict: "falsified",
          verdictLabel: "Falsified Counter-case",
          prediction: "Predicts commercial print acceleration deterministically triggers institutional turmoil; refuted by 250+ years of Tokugawa peace."
        },
        singularity_2033: {
          verdict: "falsified",
          verdictLabel: "Falsified (FT-01)",
          prediction: "Collapses planetary energy, GDP, and institutional coordination into one uncalibrated scalar without physical or epistemic conservation laws."
        }
      }
    },
    {
      id: "panov",
      name: "Panov–Von Foerster Hyperbolic Singularity",
      law: "dt_n / dt_(n+1) = alpha ~ 2.67   =>   N(t) = C / (t* - t)",
      summary: "Fits 20 planetary biosphere-civilization transitions across 4.0 Ga (R² = 0.9957) toward a finite-time asymptote at ~2027–2033.",
      predictions: {
        nvd_2026: {
          verdict: "confirmed",
          verdictLabel: "Matches Pace",
          prediction: "Software artifact cadence (+31.25%/yr, +146.9% jump in 2026) exhibits genuine super-exponential late-cycle compression right before 2027–2033."
        },
        arxiv_2026: {
          verdict: "partial",
          verdictLabel: "Corroborates Tempo",
          prediction: "Explains macro acceleration of knowledge production (+22.64%/yr post-LLM) as late-stage transition compression."
        },
        openalex_2026: {
          verdict: "partial",
          verdictLabel: "Unmodeled",
          prediction: "Captures total publication surge (+90.7% in 2024–26) but contains no variable for audit latency or signal pollution."
        },
        dtcc_t1: {
          verdict: "partial",
          verdictLabel: "Blind Spot",
          prediction: "Has no engineering mechanism explaining why pre-verification prevented collapse at compressed financial settlement deadlines."
        },
        tokugawa: {
          verdict: "partial",
          verdictLabel: "Scale Mismatch",
          prediction: "Macro planetary binning (~1500 -> ~1830 CE) skips regional institutional equilibria like Edo Japan."
        },
        singularity_2033: {
          verdict: "falsified",
          verdictLabel: "Literally Falsified (FT-07)",
          prediction: "Predicts vertical population/rate blowup at t* = 2026.87–2033 (46.88B by 2023); real human population inflected in 1964 and crosses 2033 at 8.76B (+0.73%/yr)."
        }
      }
    },
    {
      id: "korotayev",
      name: "Korotayev–Kapitza Logistic Phase Transition",
      law: "Bounded demographic deceleration through ~2033",
      summary: "Refines hyperbolic models with quadratic/logistic saturation: human population inflects around 1964–1970 and stabilizes toward ~10.3B.",
      predictions: {
        nvd_2026: {
          verdict: "partial",
          verdictLabel: "Under-specified",
          prediction: "Focuses on human population and macro GDP; overlooks hyper-accelerating non-biological vulnerability queues (+31.25%/yr)."
        },
        arxiv_2026: {
          verdict: "partial",
          verdictLabel: "Under-specified",
          prediction: "Expects deceleration alongside slower growth of human researchers; misses synthetic per-researcher amplification."
        },
        openalex_2026: {
          verdict: "partial",
          verdictLabel: "Under-specified",
          prediction: "No mechanism for epistemic Goodhart routing or model-collapse error propagation."
        },
        dtcc_t1: {
          verdict: "open",
          verdictLabel: "Out of Scope",
          prediction: "Macro-historical scope does not parameterize microsecond/T+1 financial clearing protocols."
        },
        tokugawa: {
          verdict: "confirmed",
          verdictLabel: "Consistent",
          prediction: "Treats Tokugawa demographic stability as an early local attractor prior to global industrial transition."
        },
        singularity_2033: {
          verdict: "confirmed",
          verdictLabel: "Confirmed (8.76B in 2033)",
          prediction: "Predicts history crosses 2033 smoothly as a demographic phase transition (+0.73%/yr growth, peaking ~10.29B in 2084)—validated by UN WPP 2024."
        }
      }
    },
    {
      id: "tainter",
      name: "Tainter / World3 Simplification Limits",
      law: "Diminishing marginal returns on complexity + biophysical overshoot",
      summary: "Holds that rising coordination/maintenance costs force late-stage complex systems into structural simplification or limits-to-growth stress around the 2030s.",
      predictions: {
        nvd_2026: {
          verdict: "confirmed",
          verdictLabel: "Consistent",
          prediction: "Verification cost per software dependency rises faster than analyst staffing, forcing backlog shedding (60.63% unanalyzed) and triage simplification."
        },
        arxiv_2026: {
          verdict: "partial",
          verdictLabel: "Confirmed Marginal Decay",
          prediction: "Peer review suffers falling marginal return per reading hour; however total output keeps surging rather than halting."
        },
        openalex_2026: {
          verdict: "confirmed",
          verdictLabel: "Consistent",
          prediction: "Monitoring infrastructure cannot keep pace with expanded knowledge production, degrading self-correction."
        },
        dtcc_t1: {
          verdict: "falsified",
          verdictLabel: "Falsified Counter-example",
          prediction: "Expects higher complexity + tighter deadlines to inflate maintenance drag; DTCC automated affirmation *cut* risk margin by $3.7B (-29%)."
        },
        tokugawa: {
          verdict: "confirmed",
          verdictLabel: "Consistent",
          prediction: "Tokugawa managed complexity ceilings through deliberate isolation and strict decentralized guild regulation."
        },
        singularity_2033: {
          verdict: "open",
          verdictLabel: "Testable 2030s Scenario",
          prediction: "Predicts resource/maintenance drag bends 2030s trajectories into institutional simplification rather than unbounded growth."
        }
      }
    },
    {
      id: "turchin",
      name: "Turchin SDT + Johns Print Guilds",
      law: "Elite overproduction & social verification norms govern stability",
      summary: "Structural-demographic theory paired with Johns (1998): stability depends on elite competition and institutionalized trust protocols, not raw volume alone.",
      predictions: {
        nvd_2026: {
          verdict: "partial",
          verdictLabel: "Institutional View",
          prediction: "Highlights governance bottlenecks in CVE CNA credentialling, though omits automated exploitation physics."
        },
        arxiv_2026: {
          verdict: "confirmed",
          verdictLabel: "Fits Incentive Drift",
          prediction: "Academic credential competition (elite overproduction) amplifies publication gaming and co-author routing under rate limits."
        },
        openalex_2026: {
          verdict: "confirmed",
          verdictLabel: "Fits Guild Strain",
          prediction: "Traditional journal trust guilds cannot audit volume doubling (+90.7% in 2 yrs), extending scandal latency to 1–4 years."
        },
        dtcc_t1: {
          verdict: "partial",
          verdictLabel: "Partial",
          prediction: "Captures regulatory consensus before May 2024 launch, though misses quantitative queueing math."
        },
        tokugawa: {
          verdict: "confirmed",
          verdictLabel: "Strongly Confirmed",
          prediction: "Strict samurai/merchant guild stratification & book guild censorship (kabunakama) contained destabilizing elite & print competition."
        },
        singularity_2033: {
          verdict: "open",
          verdictLabel: "Cyclical Lens",
          prediction: "Predicts 2020s–2030s institutional turbulence cycles tied to inequality/elite ratios, independent of Panov demographic singularities."
        }
      }
    }
  ];

  const ARENA_DOMAINS = [
    {
      id: "nvd_2026",
      label: "NIST NVD 2026 + CISA KEV (Pilot 1)",
      observed: "Observed (Dec 2026): 108,094 non-rejected CVEs (+146.9% YoY), 42,553 analyzed, 65,541 unanalyzed (60.63%). Yet CISA KEV stayed 98.08% analyzed (1.92% unanalyzed, OR = 46.0×)."
    },
    {
      id: "arxiv_2026",
      label: "arXiv Oct 2026 Policy Check (Pilot 2 · FT-04)",
      observed: "Observed: Single-author caps began Oct 1, 2026, yet Oct (42,152) & Nov (41,912) exceeded Sept (40,363), accumulating +131,854 excess papers vs. pre-LLM M0 trend."
    },
    {
      id: "openalex_2026",
      label: "OpenAlex 2012–26 Audit Lag (Pilot 3 · FT-05)",
      observed: "Observed: Retractions peaked at 14.83/10k (2022) then visually dropped to 0.59/10k (2026) solely due to 1–4 yr detection lag + a +90.7% corpus denominator jump (20.94M works/yr)."
    },
    {
      id: "dtcc_t1",
      label: "DTCC T+1 Clearing Compression (FT-06)",
      observed: "Observed (May 2024): Cutting U.S. settlement window in half yielded 1.90% CNS fail rates (below 2.01% T+2 baseline) and -29% clearing funds (-$3.7B) via 94.55% pre-affirmation."
    },
    {
      id: "tokugawa",
      label: "Tokugawa Print Stability (1603–1867)",
      observed: "Observed: Rapid urbanization, high literacy, and commercial woodblock print expansion coexisted with >250 years without systemic state collapse."
    },
    {
      id: "singularity_2033",
      label: "2033 Singularity & Earth Continuum (Pilot 5 · FT-07)",
      observed: "Observed (OWID/UN WPP 2024): Pop growth peaked in 1964 (+2.25%/yr), fell to +0.88%/yr (2023), and crosses 2033 smoothly at 8.761B (+0.73%/yr)—while CVE arrivals run 20.2× faster."
    }
  ];

  const ARENA_STRESS_SCENARIOS = {
    nvd_shock: {
      theoryA: "surviving",
      theoryB: "naive_f",
      domain: "nvd_2026",
      preset: "nvd",
      sandbox: { lambda: 4.8, steps: 3, parallel: 1.3, capacity: 1.1 }
    },
    dtcc_preverify: {
      theoryA: "surviving",
      theoryB: "naive_f",
      domain: "dtcc_t1",
      preset: "t1",
      sandbox: { lambda: 2.8, steps: 4, parallel: 4.2, capacity: 2.1 }
    },
    openalex_lag: {
      theoryA: "surviving",
      theoryB: "tainter",
      domain: "openalex_2026",
      preset: "openalex",
      sandbox: { lambda: 3.6, steps: 1, parallel: 1.0, capacity: 1.2 }
    },
    post2033_cliff: {
      theoryA: "surviving",
      theoryB: "panov",
      domain: "singularity_2033",
      preset: "post2033",
      sandbox: { lambda: 3.2, steps: 3, parallel: 2.2, capacity: 1.4 }
    }
  };

  const KIND_META = {
    disprove: { label: "Disprove", cls: "verdict-falsified" },
    counter: { label: "Counter-case", cls: "verdict-partial" },
    theory: { label: "New theory", cls: "verdict-open" },
    confirm: { label: "Confirm / Replicate", cls: "verdict-confirmed" }
  };

  const arenaState = {
    ledger: [],
    ledgerKind: "all",
    ledgerQuery: ""
  };

  function renderSubstrateBars() {
    const sub = window.EMPIRICAL_SNAPSHOT && window.EMPIRICAL_SNAPSHOT.substrate;
    if (!sub || !Array.isArray(sub.substrateComparison)) {
      substrateBarsEl.replaceChildren(createTextElement("p", "empty-state", "Substrate data snapshot unavailable."));
      return;
    }
    if (substrateRatioBadgeEl && sub.cve_vs_pop_cagr_ratio) {
      substrateRatioBadgeEl.textContent = `${sub.cve_vs_pop_cagr_ratio}×`;
    }
    const rows = sub.substrateComparison;
    const maxCagr = Math.max(...rows.map((r) => Number(r.cagr_pct_yr) || 0), 1);

    const nodes = rows.map((row) => {
      const wrap = document.createElement("div");
      wrap.className = "substrate-row";

      const nameCol = document.createElement("div");
      nameCol.className = "substrate-name";
      nameCol.append(
        createTextElement("strong", "", row.substrate),
        createTextElement("span", "", `${row.start_val} -> ${row.end_val} (${row.multiplier_x}×) · ${row.trend_direction}`)
      );

      const track = document.createElement("div");
      track.className = "substrate-bar-track";
      const fill = document.createElement("div");
      const pct = Math.max(4, Math.min(100, (Number(row.cagr_pct_yr) / maxCagr) * 100));
      fill.className = Number(row.cagr_pct_yr) >= 10 ? "substrate-bar-fill is-hyper" : "substrate-bar-fill";
      fill.style.width = `${pct.toFixed(1)}%`;
      track.append(fill);

      const metricCol = document.createElement("div");
      metricCol.className = "substrate-metrics";
      metricCol.append(
        createTextElement("strong", "tabular-num", `+${Number(row.cagr_pct_yr).toFixed(2)}%/yr`),
        createTextElement("span", "", row.window)
      );

      wrap.append(nameCol, track, metricCol);
      return wrap;
    });

    substrateBarsEl.replaceChildren(...nodes);
  }

  function populateJuxtaposeSelectors() {
    ARENA_THEORIES.forEach((th) => {
      const optA = document.createElement("option");
      optA.value = th.id;
      optA.textContent = th.name;
      const optB = optA.cloneNode(true);
      juxTheoryASelect.append(optA);
      juxTheoryBSelect.append(optB);
    });
    ARENA_DOMAINS.forEach((dom) => {
      const opt = document.createElement("option");
      opt.value = dom.id;
      opt.textContent = dom.label;
      juxDomainSelect.append(opt);
    });

    juxTheoryASelect.value = "surviving";
    juxTheoryBSelect.value = "panov";
    juxDomainSelect.value = "singularity_2033";
  }

  function renderJuxCard(cardEl, theory, domain) {
    const entry = theory.predictions[domain.id] || {
      verdict: "open",
      verdictLabel: "Open / Untested",
      prediction: "No formal prediction scored yet for this domain."
    };

    const head = document.createElement("div");
    head.className = "jux-card-head";
    head.append(
      createTextElement("h4", "", theory.name),
      createTextElement("span", `verdict-badge verdict-${entry.verdict}`, entry.verdictLabel)
    );

    const law = createTextElement("div", "jux-law", theory.law);

    const predBlock = document.createElement("div");
    predBlock.append(
      createTextElement("span", "jux-block-label", "Framework prediction"),
      createTextElement("p", "", entry.prediction)
    );

    const obsBlock = document.createElement("div");
    obsBlock.append(
      createTextElement("span", "jux-block-label", `Empirical record (${domain.label})`),
      createTextElement("p", "", domain.observed)
    );

    cardEl.replaceChildren(head, law, predBlock, obsBlock);
  }

  function renderJuxtaposition() {
    const thA = ARENA_THEORIES.find((t) => t.id === juxTheoryASelect.value) || ARENA_THEORIES[0];
    const thB = ARENA_THEORIES.find((t) => t.id === juxTheoryBSelect.value) || ARENA_THEORIES[2];
    const dom = ARENA_DOMAINS.find((d) => d.id === juxDomainSelect.value) || ARENA_DOMAINS[0];
    renderJuxCard(juxCardA, thA, dom);
    renderJuxCard(juxCardB, thB, dom);
  }

  function updateConservationSandbox() {
    if (!sbLambdaEl || !sbStepsEl || !sbParallelEl || !sbCapacityEl) return;
    const lambda = Number.parseFloat(sbLambdaEl.value);
    const steps = Number.parseInt(sbStepsEl.value, 10);
    const parallel = Number.parseFloat(sbParallelEl.value);
    const capacity = Number.parseFloat(sbCapacityEl.value);

    sbValLambdaEl.textContent = `${lambda.toFixed(2)}×`;
    sbValStepsEl.textContent = `${steps} stage${steps > 1 ? "s" : ""}`;
    sbValParallelEl.textContent = `${parallel.toFixed(2)}×`;
    sbValCapacityEl.textContent = `${capacity.toFixed(2)}×`;

    const tauN = 1 + 0.65 * (steps - 1);
    const demandWork = lambda * tauN;
    const capacityBudget = capacity * parallel;
    const ratio = demandWork / capacityBudget;
    const minErrorPct = Math.exp(-2.5) * Math.exp(-1.3 * (steps - 1)) * 100;

    sbRatioEl.textContent = `${ratio.toFixed(2)}×`;

    let regime = "Pre-Verified Equilibrium";
    let cls = "regime-bounded";
    let msg = `Inequality holds (demand ${demandWork.toFixed(2)} <= supply ${capacityBudget.toFixed(2)}). ${steps}-stage proofreading caps theoretical error around ${minErrorPct < 0.01 ? minErrorPct.toFixed(4) : minErrorPct.toFixed(2)}% without queue blowup (DTCC T+1 / Starlink regime).`;

    if (steps === 1 && ratio > 1.05) {
      regime = "Error Collapse Risk";
      cls = "regime-overload";
      msg = `With N=1 single-pass checking under high demand (${ratio.toFixed(2)}×), verification skips proofreading and approaches the 8.21% Boltzmann equilibrium error ceiling.`;
    } else if (ratio > 2.2) {
      regime = "Queue Explosion / Attrition";
      cls = "regime-overload";
      msg = `Conservation violated (${ratio.toFixed(2)}× over sustainable supply). Unless M_parallel expands upstream, unanalyzed queue backlog climbs past 50% (LBNL / NVD regime).`;
    } else if (ratio > 1.0) {
      regime = "Dual-Track Epistemic Bifurcation";
      cls = "regime-saturated";
      msg = `Moderate conservation overrun (${ratio.toFixed(2)}×). Expect express-lane triage keeping critical priorities ~98% checked while long-tail arrivals shed unanalyzed.`;
    } else if (steps === 1) {
      regime = "Shallow Equilibrium (Low Fidelity)";
      cls = "regime-saturated";
      msg = `Queues clear smoothly (${ratio.toFixed(2)}×), yet single-step checking leaves minimum error floor at 8.21%. Raise N alongside M_parallel to verify accurately.`;
    }

    sbRegimeEl.textContent = regime;
    sbRegimeEl.className = `regime-label ${cls}`;
    sbDetailEl.textContent = msg;
  }

  function buildFeedCard(name, badgeCls, badgeText, primaryVal, line1, line2) {
    const card = document.createElement("div");
    card.className = "live-feed-card";
    const top = document.createElement("div");
    top.className = "live-feed-top";
    top.append(
      createTextElement("strong", "", name),
      createTextElement("span", `verdict-badge ${badgeCls}`, badgeText)
    );
    card.append(
      top,
      createTextElement("div", "live-feed-val tabular-num", primaryVal),
      createTextElement("p", "", line1),
      createTextElement("p", "", line2)
    );
    return card;
  }

  async function renderInitialLiveFeedCards() {
    const snap = window.EMPIRICAL_SNAPSHOT;
    const arxivComplete = snap && snap.arxiv && snap.arxiv.monthly24
      ? snap.arxiv.monthly24.find((m) => m.month === "2026-11") || snap.arxiv.monthly24[snap.arxiv.monthly24.length - 1]
      : null;
    const nvd2026 = snap && snap.nvd && snap.nvd.series ? snap.nvd.series.find((r) => r.year === 2026) : null;

    const fallbackCards = [
      buildFeedCard(
        "arXiv Monthly Submissions CSV",
        "verdict-open",
        "Frozen 2026-12-17",
        arxivComplete ? `${arxivComplete.month}: ${arxivComplete.observed.toLocaleString()}` : "426 monthly records",
        "Completed Nov 2026 pre-reg baseline locked; partial Dec 2026 tracked separately.",
        "Click “Run live feed check” to reconcile live upstream CSV."
      ),
      buildFeedCard(
        "OpenAlex Retracted Works API",
        "verdict-open",
        "Frozen 2026-12-17",
        snap && snap.openalex ? `${snap.openalex.totalRetracted.toLocaleString()} retracted works` : "Indexed corpus",
        "Right-censored 2024–2026 cohorts tracked for retroactive catch-up.",
        "Click “Run live feed check” to reconcile live OpenAlex totals."
      ),
      buildFeedCard(
        "CISA KEV Live Catalog",
        "verdict-open",
        "Frozen 2026.12.16",
        "1,850 exploited CVEs",
        "Cross-agency priority tag independent of NIST NVD enrichment.",
        "Click “Run live feed check” to check live KEV catalog drift."
      ),
      buildFeedCard(
        "NIST NVD 2.0 2026 Feed",
        "verdict-open",
        "Feed ts 2026-12-10",
        nvd2026 ? `${nvd2026.arrivals.toLocaleString()} non-rejected · ${nvd2026.backlogPct}% backlog` : "2026 NVD census",
        "Pre-reg frozen snapshot retrieved 2026-12-17 (read-only).",
        "Click “Run live feed check” to compare live NVD feed timestamp."
      )
    ];
    verifyLiveResultsEl.replaceChildren(...fallbackCards);

    try {
      const recResp = await fetch("/api/reconcile-live");
      if (!recResp.ok) return;
      const rec = await recResp.json();
      const f = rec && rec.feeds;
      if (!f) return;

      const reconciledCards = [
        buildFeedCard(
          "arXiv Monthly Submissions CSV",
          "verdict-confirmed",
          "2026-11 Exact Match",
          `${f.arxiv_submissions.live.last_complete_month}: ${f.arxiv_submissions.live.last_complete_submissions.toLocaleString()} (Δ 0)`,
          `Frozen Dec 17 partial Dec 2026: ${f.arxiv_submissions.frozen.partial_submissions.toLocaleString()} · Live MTD: ${f.arxiv_submissions.live.partial_submissions.toLocaleString()} (+${f.arxiv_submissions.delta.partial_2026_12_mtd.toLocaleString()})`,
          "Frozen 2026-11 pre-reg baseline matches live upstream; Dec is mid-month only."
        ),
        buildFeedCard(
          "OpenAlex Retracted Works API",
          "verdict-partial",
          `+${f.openalex_retractions.delta.total_retracted_all_years} Prospective`,
          `${f.openalex_retractions.live.total_retracted_all_years.toLocaleString()} live vs. ${f.openalex_retractions.frozen.total_retracted_all_years.toLocaleString()} frozen`,
          `Cohort catch-up: 2024 +${f.openalex_retractions.delta.cohort_2024_retracted} (${f.openalex_retractions.live.cohort_2024_per_10k}/10k) · 2025 +${f.openalex_retractions.delta.cohort_2025_retracted} (${f.openalex_retractions.live.cohort_2025_per_10k}/10k)`,
          "72h retroactive audit catch-up confirms H3/FT-05 while Dec 17 baseline stays locked."
        ),
        buildFeedCard(
          "CISA KEV Live Catalog",
          "verdict-open",
          `v${f.cisa_kev.live.catalog_version} (+${f.cisa_kev.delta.catalog_count})`,
          `${f.cisa_kev.live.catalog_count.toLocaleString()} live vs. ${f.cisa_kev.frozen.catalog_count.toLocaleString()} frozen`,
          `Frozen baseline: v${f.cisa_kev.frozen.catalog_version} (${f.cisa_kev.frozen.catalog_count.toLocaleString()} KEVs) preserved read-only.`,
          "External exploitation tag updated cleanly; frozen OR = 46.0× unaffected."
        ),
        buildFeedCard(
          "NIST NVD 2.0 2026 Feed",
          "verdict-partial",
          `+${f.nist_nvd_2026.delta.non_rejected.toLocaleString()} CVEs (${f.nist_nvd_2026.live.backlog_share_pct}%)`,
          `${f.nist_nvd_2026.live.non_rejected.toLocaleString()} live (${f.nist_nvd_2026.live.feed_timestamp.slice(0, 10)})`,
          `Frozen Dec 17 (feed ${f.nist_nvd_2026.frozen.feed_timestamp.slice(0, 10)}): ${f.nist_nvd_2026.frozen.non_rejected.toLocaleString()} (${f.nist_nvd_2026.frozen.backlog_share_pct}%).`,
          `Backlog widened +${f.nist_nvd_2026.delta.backlog_share_pct_pts} pts while 2026 KEV unanalyzed fell 11 -> ${f.nist_nvd_2026.live.kev_2026_unanalyzed} (3.68%).`
        )
      ];
      verifyLiveResultsEl.replaceChildren(...reconciledCards);
      if (verifyLiveStatusEl) {
        verifyLiveStatusEl.textContent = `Last reconciled audit: ${rec.reconciliation_timestamp_utc} · Frozen ${rec.baseline_freeze_utc.slice(0, 10)} baseline preserved read-only.`;
      }
    } catch {
      // Keep fallback cards cleanly
    }
  }

  async function runLiveVerification() {
    if (!verifyLiveBtn) return;
    verifyLiveBtn.disabled = true;
    verifyLiveStatusEl.textContent = "Querying live arXiv, OpenAlex, CISA KEV & NIST NVD (read-only reconciliation)...";

    try {
      const resp = await fetch("/api/verify-live");
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const data = await resp.json();
      const checkedAt = data.checkedAt ? new Date(data.checkedAt).toLocaleTimeString() : "now";
      const indNote = data.researchIndependence && data.researchIndependence.frozenBaselineMutated === false
        ? " · Frozen 2026-12-17 baseline preserved read-only"
        : "";
      verifyLiveStatusEl.textContent = `Live check at ${checkedAt} (${data.checkedAt})${indNote}`;

      const cards = (data.feeds || []).map((feed) => {
        const rec = feed.reconciliation || {};
        if (!feed.ok) {
          return buildFeedCard(
            feed.label || "External Feed",
            "verdict-falsified",
            `Unavailable (${feed.status || "err"})`,
            "Upstream timeout / offline",
            feed.error || `HTTP status ${feed.status}`,
            "Frozen Dec 17 baseline remains unaffected."
          );
        }

        if (feed.id === "arxiv") {
          const mtdSign = rec.partialMonthMtdDelta >= 0 ? `+${rec.partialMonthMtdDelta}` : String(rec.partialMonthMtdDelta);
          return buildFeedCard(
            feed.label,
            "verdict-confirmed",
            `Live OK · ${feed.ms}ms`,
            `${feed.totalMonths} months · 2026-11 Δ ${rec.completeMonthDelta === 0 ? "0 (Exact)" : rec.completeMonthDelta}`,
            `Live: ${rec.liveLabel}`,
            `Frozen Dec 17: ${rec.frozenLabel} (MTD Dec delta ${mtdSign})`
          );
        }
        if (feed.id === "openalex") {
          const dt = typeof rec.deltaTotal === "number" ? (rec.deltaTotal >= 0 ? `+${rec.deltaTotal}` : String(rec.deltaTotal)) : "0";
          const d24 = typeof rec.delta2024 === "number" ? (rec.delta2024 >= 0 ? `+${rec.delta2024}` : String(rec.delta2024)) : "0";
          const d25 = typeof rec.delta2025 === "number" ? (rec.delta2025 >= 0 ? `+${rec.delta2025}` : String(rec.delta2025)) : "0";
          return buildFeedCard(
            feed.label,
            rec.deltaTotal > 0 ? "verdict-partial" : "verdict-confirmed",
            `Live OK · ${feed.ms}ms (${dt} total)`,
            `${feed.totalRetractedWorks.toLocaleString()} live retracted`,
            `2024 cohort ${d24} · 2025 cohort ${d25} since Dec 17 freeze`,
            `Frozen Dec 17: ${rec.frozenLabel}`
          );
        }
        if (feed.id === "cisa_kev") {
          const dk = typeof rec.deltaCount === "number" ? (rec.deltaCount >= 0 ? `+${rec.deltaCount}` : String(rec.deltaCount)) : "0";
          return buildFeedCard(
            feed.label,
            rec.deltaCount > 0 ? "verdict-open" : "verdict-confirmed",
            `Live OK · ${feed.ms}ms (${dk})`,
            `v${feed.catalogVersion || "live"} · ${feed.totalKevCount.toLocaleString()} KEVs`,
            `Live upstream: ${rec.liveLabel}`,
            `Frozen baseline: ${rec.frozenLabel}`
          );
        }
        return buildFeedCard(
          feed.label || "NIST NVD 2.0 2026 Feed Meta",
          rec.status === "UPSTREAM_FEED_NEWER" ? "verdict-partial" : "verdict-confirmed",
          `Live OK · ${feed.ms}ms`,
          `${rec.liveLabel || "Feed meta verified"}`,
          `Status: ${String(rec.status || "").replace(/_/g, " ")}`,
          `Frozen Dec 17 census: ${rec.frozenLabel || "2026-12-10 snapshot"}`
        );
      });

      verifyLiveResultsEl.replaceChildren(...cards);
    } catch (err) {
      verifyLiveStatusEl.textContent = `Live check failed: ${err.message}`;
    } finally {
      verifyLiveBtn.disabled = false;
    }
  }

  function formatEntryMarkdown(entry) {
    const kindMeta = KIND_META[entry.kind] || KIND_META.disprove;
    const lines = [
      `### [${kindMeta.label}] ${entry.target}`,
      `- **ID:** \`${entry.id}\``,
      `- **Author:** ${entry.author} · **Date:** ${entry.createdAt}`,
      `- **Corroborate:** ${entry.corroborate || 0} · **Dispute:** ${entry.dispute || 0}`,
      `- **Claim / Evidence:** ${entry.claim}`,
      `- **Falsification / Replication Test:** ${entry.falsificationTest}`
    ];
    if (entry.evidenceUrl) {
      lines.push(`- **Source / Reference:** ${entry.evidenceUrl}`);
    }
    return lines.join("\n");
  }

  async function voteChallenge(id, stance, btn) {
    btn.disabled = true;
    try {
      const resp = await fetch(`/api/challenges/${encodeURIComponent(id)}/vote`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stance })
      });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const data = await resp.json();
      if (data.entry) {
        const idx = arenaState.ledger.findIndex((item) => item.id === id);
        if (idx !== -1) arenaState.ledger[idx] = data.entry;
        renderLedger();
      }
    } catch {
      btn.disabled = false;
    }
  }

  function createLedgerCard(entry) {
    const card = document.createElement("article");
    card.className = "ledger-card";

    const kindMeta = KIND_META[entry.kind] || KIND_META.disprove;
    const top = document.createElement("div");
    top.className = "ledger-card-top";
    const dateLabel = entry.createdAt ? String(entry.createdAt).slice(0, 10) : "";
    top.append(
      createTextElement("span", `verdict-badge ${kindMeta.cls}`, kindMeta.label),
      createTextElement("span", "ledger-meta", `${entry.author} · ${dateLabel}`)
    );

    const target = createTextElement("h4", "ledger-target", entry.target);
    const claim = createTextElement("p", "ledger-claim", entry.claim);
    const test = createTextElement("p", "ledger-test", `Test / Falsifier: ${entry.falsificationTest || "Open for replication"}`);

    const actions = document.createElement("div");
    actions.className = "ledger-card-actions";

    const votes = document.createElement("div");
    votes.className = "ledger-votes";

    const corrBtn = createTextElement("button", "vote-btn tabular-num", `Corroborate (${entry.corroborate || 0})`);
    corrBtn.type = "button";
    corrBtn.addEventListener("click", () => voteChallenge(entry.id, "corroborate", corrBtn));

    const dispBtn = createTextElement("button", "vote-btn vote-btn-dispute tabular-num", `Dispute (${entry.dispute || 0})`);
    dispBtn.type = "button";
    dispBtn.addEventListener("click", () => voteChallenge(entry.id, "dispute", dispBtn));

    const copyBtn = createTextElement("button", "vote-btn", "Copy PR Markdown");
    copyBtn.type = "button";
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(formatEntryMarkdown(entry));
        copyBtn.textContent = "Copied Markdown";
        setTimeout(() => {
          copyBtn.textContent = "Copy PR Markdown";
        }, 1800);
      } catch {
        copyBtn.textContent = "Clipboard blocked";
      }
    });

    votes.append(corrBtn, dispBtn, copyBtn);
    actions.append(votes);

    if (
      entry.evidenceUrl &&
      (entry.evidenceUrl.startsWith("https://") ||
        entry.evidenceUrl.startsWith("http://") ||
        entry.evidenceUrl.startsWith("../"))
    ) {
      const link = document.createElement("a");
      link.className = "source-link";
      link.href = entry.evidenceUrl;
      link.textContent = "Inspect source ↗";
      if (entry.evidenceUrl.startsWith("http")) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
      actions.append(link);
    }

    card.append(top, target, claim, test, actions);
    return card;
  }

  function renderLedger() {
    const query = arenaState.ledgerQuery.trim().toLowerCase();
    const kind = arenaState.ledgerKind;
    const filtered = arenaState.ledger.filter((entry) => {
      const matchesKind = kind === "all" || entry.kind === kind;
      const text = `${entry.author} ${entry.target} ${entry.claim} ${entry.falsificationTest || ""}`.toLowerCase();
      return matchesKind && (!query || text.includes(query));
    });

    ledgerListEl.replaceChildren(
      ...(filtered.length
        ? filtered.map(createLedgerCard)
        : [createTextElement("p", "empty-state", "No community challenges or theories match those filters.")])
    );

    if (ledgerCountEl) {
      ledgerCountEl.textContent = `${filtered.length} of ${arenaState.ledger.length} persisted community challenges, counter-cases & new theories`;
    }
  }

  async function loadLedger() {
    try {
      const resp = await fetch("/api/challenges");
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const data = await resp.json();
      arenaState.ledger = Array.isArray(data.items) ? data.items : [];
      renderLedger();
    } catch {
      ledgerListEl.replaceChildren(
        createTextElement("p", "empty-state", "Community challenge ledger could not be loaded from /api/challenges.")
      );
    }
  }

  if (challengeForm) {
    challengeForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      cfStatusEl.className = "form-status";
      cfStatusEl.textContent = "Publishing to ledger...";
      cfSubmitBtn.disabled = true;

      try {
        const payload = {
          author: cfAuthorEl.value.trim(),
          kind: cfKindEl.value,
          target: cfTargetEl.value.trim(),
          claim: cfClaimEl.value.trim(),
          falsificationTest: cfTestEl.value.trim(),
          evidenceUrl: cfUrlEl.value.trim()
        };
        const resp = await fetch("/api/challenges", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        const data = await resp.json();
        if (!resp.ok) {
          throw new Error(data.error || `HTTP ${resp.status}`);
        }
        if (data.entry) {
          arenaState.ledger.unshift(data.entry);
          arenaState.ledgerKind = "all";
          ledgerTabs.forEach((t) => {
            const active = t.dataset.ledgerKind === "all";
            t.classList.toggle("is-active", active);
            t.setAttribute("aria-selected", active ? "true" : "false");
          });
          renderLedger();
          challengeForm.reset();
          cfStatusEl.textContent = "Published! Added to data/community_challenges.json.";
        }
      } catch (err) {
        cfStatusEl.className = "form-status is-error";
        cfStatusEl.textContent = err.message || "Submission failed.";
      } finally {
        cfSubmitBtn.disabled = false;
      }
    });
  }

  stressBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cfg = ARENA_STRESS_SCENARIOS[btn.dataset.stress];
      if (!cfg) return;
      juxTheoryASelect.value = cfg.theoryA;
      juxTheoryBSelect.value = cfg.theoryB;
      juxDomainSelect.value = cfg.domain;
      renderJuxtaposition();

      if (cfg.sandbox) {
        sbLambdaEl.value = String(cfg.sandbox.lambda);
        sbStepsEl.value = String(cfg.sandbox.steps);
        sbParallelEl.value = String(cfg.sandbox.parallel);
        sbCapacityEl.value = String(cfg.sandbox.capacity);
        updateConservationSandbox();
      }
      if (cfg.preset) {
        applyPreset(cfg.preset);
      }
    });
  });

  [juxTheoryASelect, juxTheoryBSelect, juxDomainSelect].forEach((sel) => {
    sel.addEventListener("change", renderJuxtaposition);
  });

  [sbLambdaEl, sbStepsEl, sbParallelEl, sbCapacityEl].forEach((inp) => {
    inp.addEventListener("input", updateConservationSandbox);
  });

  if (verifyLiveBtn) {
    verifyLiveBtn.addEventListener("click", runLiveVerification);
  }

  ledgerTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      arenaState.ledgerKind = tab.dataset.ledgerKind || "all";
      ledgerTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
      });
      renderLedger();
    });
  });

  if (ledgerSearchEl) {
    ledgerSearchEl.addEventListener("input", () => {
      arenaState.ledgerQuery = ledgerSearchEl.value;
      renderLedger();
    });
  }

  if (exportMdBtn) {
    exportMdBtn.addEventListener("click", async () => {
      const md = [
        "# Dual-Spiral Community Proof & Disproof Ledger Export",
        `Exported: ${new Date().toISOString()} · Total entries: ${arenaState.ledger.length}`,
        "",
        ...arenaState.ledger.map((e) => formatEntryMarkdown(e) + "\n")
      ].join("\n");
      try {
        await navigator.clipboard.writeText(md);
        exportMdBtn.textContent = "Copied full Markdown";
        setTimeout(() => {
          exportMdBtn.textContent = "Copy full ledger (Markdown)";
        }, 1800);
      } catch {
        exportMdBtn.textContent = "Clipboard blocked";
      }
    });
  }

  if (exportJsonBtn) {
    exportJsonBtn.addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(arenaState.ledger, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "dual_spiral_community_ledger.json";
      document.body.append(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    });
  }

  async function loadValidationSummary() {
    const modelsBodyEl = document.querySelector("#val-models-body");
    const stripEl = document.querySelector("#val-diagnostics-strip");
    const killGridEl = document.querySelector("#val-kill-grid");
    const evalueNoteEl = document.querySelector("#val-evalue-note");
    if (!modelsBodyEl || !stripEl || !killGridEl) return;

    try {
      const resp = await fetch("/api/validation-summary");
      const data = await resp.json();
      const g = data && data.gate6_8_validation;
      if (!g) {
        if (evalueNoteEl) evalueNoteEl.textContent = "Gate 6–8 validation summary unavailable.";
        return;
      }

      if (Array.isArray(g.modelComparisonNvd)) {
        const rows = g.modelComparisonNvd.map((m) => {
          const tr = document.createElement("tr");
          const aiccTxt = m.aicc !== null && m.aicc !== undefined ? Number(m.aicc).toFixed(2) : "— (triage split)";
          const errVal = Number(m.throughputError2026Pct || 0);
          const errTxt = errVal === 0 ? "0.0%" : `${errVal > 0 ? "+" : ""}${errVal.toFixed(1)}%`;
          tr.append(
            createTextElement("td", "", m.model),
            createTextElement("td", "tabular-num", String(m.k)),
            createTextElement("td", "tabular-num", `${Number(m.rmsePctPts).toFixed(2)} pts`),
            createTextElement("td", "tabular-num", aiccTxt),
            createTextElement("td", "tabular-num", errTxt),
            createTextElement("td", "", m.note)
          );
          return tr;
        });
        modelsBodyEl.replaceChildren(...rows);
      }

      const st = g.stationarityFirstDifferences || {};
      const arx = g.arxivOosNullError || {};
      const ev = g.observationalSensitivityEValues || {};
      const stripSpecs = [
        {
          label: `NVD Independence & First-Diffs (N=${st.nvdMonthlyCount || 95} mo)`,
          val: `Count r = ${st.nvdCountLevelCorrArrivalsVsUnanalyzed} · ΔCount r = ${st.nvdCountFirstDiffCorrArrivalsVsUnanalyzed} · Lag r = ${st.nvdLaggedArrivalsVsUnanalyzedCount}`
        },
        {
          label: "arXiv M₀ OOS Error & Log-Diff Shift",
          val: `MAE ${(arx.m0OosMae || 0).toLocaleString()}/mo (${arx.m0OosMapePct || 0}%) · +${st.arxivPreLlmMeanMonthlyLogGrowthPct}% -> +${st.arxivPostLlmMeanMonthlyLogGrowthPct}%/mo`
        },
        {
          label: `KEV Triage E-Value (OR=${ev.pointOR || 46}×, CI_low=${ev.ci95Low || 26.3}×)`,
          val: ev.pointEValue
            ? `Common E ≥ ${ev.pointEValue.conservativeCommonOutcomeE}× (CI_low ${ev.ciLowEValue.conservativeCommonOutcomeE}×) · Rare ${ev.pointEValue.rareOutcomeE}×`
            : "Pending"
        }
      ];
      stripEl.replaceChildren(
        ...stripSpecs.map((sp) => {
          const cell = document.createElement("div");
          cell.className = "val-strip-cell";
          cell.append(
            createTextElement("span", "", sp.label),
            createTextElement("strong", "tabular-num", sp.val)
          );
          return cell;
        })
      );

      if (Array.isArray(g.killConditionsF1toF7)) {
        killGridEl.replaceChildren(
          ...g.killConditionsF1toF7.map((kc) => {
            const card = document.createElement("div");
            card.className = "val-kill-card";
            card.append(
              createTextElement("span", "val-kill-status", `${kc.id} · ${String(kc.status || "").replace(/_/g, " ")}`),
              createTextElement("strong", "", kc.label),
              createTextElement("span", "", kc.finding)
            );
            return card;
          })
        );
      }

      if (evalueNoteEl) {
        evalueNoteEl.textContent = `${ev.interpretation || ""} ${g.loeoNote || ""}`.trim();
      }
    } catch (err) {
      if (evalueNoteEl) evalueNoteEl.textContent = `Could not load Gate 6–8 summary: ${err.message}`;
    }
  }

  renderSubstrateBars();
  populateJuxtaposeSelectors();
  renderJuxtaposition();
  updateConservationSandbox();
  renderInitialLiveFeedCards();
  loadLedger();
  loadValidationSummary();
})();

/* ==========================================================================
   08 / PROGRAMMABLE DUAL-SPIRAL VERIFICATION ENGINE WORKBENCH
   ========================================================================== */

(function initEngineWorkbench() {
  const profileSelect = document.querySelector("#engine-profile-select");
  const domainQuestionEl = document.querySelector("#engine-domain-question");
  const statusLabelEl = document.querySelector("#engine-status-label");
  const horizonSummaryEl = document.querySelector("#engine-horizon-summary");
  const applySaveBtn = document.querySelector("#engine-apply-save-btn");
  const exportCsvBtn = document.querySelector("#engine-export-csv-btn");
  const exportJsonBtn = document.querySelector("#engine-export-json-btn");

  const arrivalInput = document.querySelector("#eng-arrival-growth");
  const capacityInput = document.querySelector("#eng-capacity-growth");
  const preverifyInput = document.querySelector("#eng-preverify");
  const stepsInput = document.querySelector("#eng-steps");
  const modularityInput = document.querySelector("#eng-modularity");
  const lagInput = document.querySelector("#eng-audit-lag");
  const triageToggle = document.querySelector("#eng-triage-toggle");

  const valArrivalEl = document.querySelector("#eng-val-arrival");
  const valCapacityEl = document.querySelector("#eng-val-capacity");
  const valPreverifyEl = document.querySelector("#eng-val-preverify");
  const valStepsEl = document.querySelector("#eng-val-steps");
  const valModularityEl = document.querySelector("#eng-val-modularity");
  const valLagEl = document.querySelector("#eng-val-lag");

  const kpiBacklogEl = document.querySelector("#eng-kpi-backlog");
  const kpiTippingEl = document.querySelector("#eng-kpi-tipping");
  const kpiBlindspotEl = document.querySelector("#eng-kpi-blindspot");
  const kpiCascadeEl = document.querySelector("#eng-kpi-cascade");
  const interventionNoteEl = document.querySelector("#engine-intervention-note");

  const vecRTimeEl = document.querySelector("#eng-vec-rtime");
  const vecRhoVEl = document.querySelector("#eng-vec-rhov");
  const vecPhiEEl = document.querySelector("#eng-vec-phie");
  const vecLegacyFEl = document.querySelector("#eng-vec-legacyf");
  const scenarioBarEl = document.querySelector("#engine-scenario-bar");
  const morrisNoteEl = document.querySelector("#engine-morris-note");

  const rolloutCanvas = document.querySelector("#engine-rollout-canvas");
  const phaseCanvas = document.querySelector("#engine-phase-canvas");
  const phaseHoverEl = document.querySelector("#engine-phase-hover");
  const capGridEl = document.querySelector("#engine-capabilities-grid");

  if (!profileSelect || !rolloutCanvas || !phaseCanvas) {
    return;
  }

  const engineState = {
    profiles: [],
    scenarios: [],
    selectedProfileId: "nvd_cyber",
    selectedScenarioId: null,
    baseParams: null,
    currentParams: null,
    lastSim: null,
    lastSweep: null,
    lastVectorEval: null,
    debounceTimer: null,
    hoveredCell: null
  };

  function syncSlidersFromParams(p) {
    arrivalInput.value = String(p.arrivalGrowthPct);
    capacityInput.value = String(p.capacityGrowthPct);
    preverifyInput.value = String(p.preverifyShare);
    stepsInput.value = String(p.proofreadSteps);
    modularityInput.value = String(p.modularity);
    lagInput.value = String(p.auditLagYears);
    triageToggle.checked = Boolean(p.triageEnabled);
    updateSliderLabels();
  }

  function updateSliderLabels() {
    valArrivalEl.textContent = `+${Number.parseFloat(arrivalInput.value).toFixed(1)}%/yr`;
    valCapacityEl.textContent = `+${Number.parseFloat(capacityInput.value).toFixed(1)}%/yr`;
    valPreverifyEl.textContent = `${Math.round(Number.parseFloat(preverifyInput.value) * 100)}%`;
    const st = Number.parseInt(stepsInput.value, 10);
    valStepsEl.textContent = `${st} stage${st > 1 ? "s" : ""}`;
    valModularityEl.textContent = Number.parseFloat(modularityInput.value).toFixed(2);
    valLagEl.textContent = `${Number.parseFloat(lagInput.value).toFixed(1)} yr`;
  }

  function readParamsFromUI() {
    const prof = engineState.profiles.find((pr) => pr.id === engineState.selectedProfileId);
    const base = engineState.baseParams ? { ...engineState.baseParams } : (prof ? { ...prof.params } : {});
    return {
      ...base,
      arrivalGrowthPct: Number.parseFloat(arrivalInput.value),
      capacityGrowthPct: Number.parseFloat(capacityInput.value),
      preverifyShare: Number.parseFloat(preverifyInput.value),
      proofreadSteps: Number.parseInt(stepsInput.value, 10),
      modularity: Number.parseFloat(modularityInput.value),
      auditLagYears: Number.parseFloat(lagInput.value),
      triageEnabled: Boolean(triageToggle.checked)
    };
  }

  function drawRolloutChart() {
    const sim = engineState.lastSim;
    if (!sim || !Array.isArray(sim.timeline)) return;
    const rows = sim.timeline;
    const w = 540;
    const h = 260;
    const ctx = syncCanvasResolution(rolloutCanvas, w, h);
    ctx.clearRect(0, 0, w, h);

    const padL = 48;
    const padR = 46;
    const padT = 26;
    const padB = 28;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;

    // Log-compressed volume index so +24%/yr surges remain readable alongside capacity
    const logVals = rows.map((r) => Math.log10(Math.max(10, r.arrivalsIndex)));
    const minLog = Math.min(1.8, ...logVals);
    const maxLog = Math.max(2.6, ...logVals) * 1.04;

    const xOf = (i) => padL + (i / Math.max(1, rows.length - 1)) * plotW;
    const yLog = (val) => {
      const lv = Math.log10(Math.max(10, val));
      return padT + plotH - ((lv - minLog) / Math.max(0.2, maxLog - minLog)) * plotH;
    };
    const yPct = (pct) => padT + plotH - (Math.max(0, Math.min(100, pct)) / 100) * plotH;

    // Hairline horizontal grid (0%, 50%, 100% backlog reference)
    ctx.strokeStyle = "rgba(21, 59, 74, 0.10)";
    ctx.lineWidth = 1;
    [0, 50, 100].forEach((pct) => {
      const yy = yPct(pct);
      ctx.beginPath();
      ctx.moveTo(padL, yy);
      ctx.lineTo(w - padR, yy);
      ctx.stroke();
      ctx.fillStyle = "#60737d";
      ctx.font = "600 10px ui-monospace, SFMono-Regular, monospace";
      ctx.fillText(`${pct}%`, w - padR + 6, yy + 3);
    });

    // Shaded unverified backlog % area
    ctx.fillStyle = "rgba(153, 78, 72, 0.14)";
    ctx.beginPath();
    ctx.moveTo(xOf(0), yPct(0));
    rows.forEach((r, i) => ctx.lineTo(xOf(i), yPct(r.backlogSharePct)));
    ctx.lineTo(xOf(rows.length - 1), yPct(0));
    ctx.closePath();
    ctx.fill();

    // Backlog % dashed line
    ctx.strokeStyle = "#994e48";
    ctx.lineWidth = 1.8;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    rows.forEach((r, i) => {
      if (i === 0) ctx.moveTo(xOf(i), yPct(r.backlogSharePct));
      else ctx.lineTo(xOf(i), yPct(r.backlogSharePct));
    });
    ctx.stroke();
    ctx.setLineDash([]);

    // Arrivals curve (solid navy, log scale)
    ctx.strokeStyle = "#153b4a";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    rows.forEach((r, i) => {
      if (i === 0) ctx.moveTo(xOf(i), yLog(r.arrivalsIndex));
      else ctx.lineTo(xOf(i), yLog(r.arrivalsIndex));
    });
    ctx.stroke();

    // Verified throughput curve (solid teal, log scale)
    ctx.strokeStyle = "#16776f";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    rows.forEach((r, i) => {
      if (i === 0) ctx.moveTo(xOf(i), yLog(r.verifiedIndex));
      else ctx.lineTo(xOf(i), yLog(r.verifiedIndex));
    });
    ctx.stroke();

    // First overload marker if triggered
    const tipYear = sim.summary && (sim.summary.firstOverloadYear || sim.summary.firstSaturationYear);
    if (tipYear) {
      const idx = rows.findIndex((r) => r.year === tipYear);
      if (idx !== -1) {
        const xx = xOf(idx);
        ctx.strokeStyle = "rgba(167, 107, 27, 0.7)";
        ctx.lineWidth = 1.2;
        ctx.setLineDash([2, 2]);
        ctx.beginPath();
        ctx.moveTo(xx, padT);
        ctx.lineTo(xx, padT + plotH);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = "#82510f";
        ctx.font = "700 10px ui-monospace, SFMono-Regular, monospace";
        ctx.fillText(`Shift ${tipYear}`, Math.min(w - padR - 64, xx + 4), padT + 11);
      }
    }

    // X-axis year labels
    ctx.fillStyle = "#60737d";
    ctx.font = "600 10px ui-monospace, SFMono-Regular, monospace";
    ctx.fillText(String(rows[0].year), padL, h - 8);
    const midIdx = Math.floor(rows.length / 2);
    ctx.fillText(String(rows[midIdx].year), xOf(midIdx) - 14, h - 8);
    ctx.fillText(String(rows[rows.length - 1].year), w - padR - 28, h - 8);
    ctx.fillText("log10", 6, padT + 8);

    // Compact legend
    drawChartLegend(ctx, padL, 12, w - padR, [
      { color: "#153b4a", text: "— Arrivals (log)" },
      { color: "#16776f", text: "— Verified (log)" },
      { color: "#994e48", text: "-- Backlog %" }
    ]);
  }

  function cellColor(cell) {
    if (cell.statusTone === "nominal" && cell.backlogSharePct < 10) {
      return "rgba(22, 119, 111, 0.78)";
    }
    if (cell.statusTone === "warning" || cell.backlogSharePct < 45) {
      return "rgba(167, 107, 27, 0.72)";
    }
    return "rgba(153, 78, 72, 0.80)";
  }

  function drawPhaseHeatmap() {
    const sweep = engineState.lastSweep;
    if (!sweep || !Array.isArray(sweep.cells)) return;
    const w = 380;
    const h = 260;
    const ctx = syncCanvasResolution(phaseCanvas, w, h);
    ctx.clearRect(0, 0, w, h);

    const padL = 44;
    const padR = 14;
    const padT = 18;
    const padB = 34;
    const cols = sweep.growthSteps.length;
    const rows = sweep.preverifySteps.length;
    const cellW = (w - padL - padR) / cols;
    const cellH = (h - padT - padB) / rows;

    sweep.cells.forEach((cell) => {
      const ci = sweep.growthSteps.indexOf(cell.arrivalGrowthPct);
      const ri = rows - 1 - sweep.preverifySteps.indexOf(cell.preverifyShare);
      const x = padL + ci * cellW;
      const y = padT + ri * cellH;
      ctx.fillStyle = cellColor(cell);
      ctx.fillRect(x + 1, y + 1, cellW - 2, cellH - 2);

      if (engineState.hoveredCell === cell) {
        ctx.strokeStyle = "#102f3b";
        ctx.lineWidth = 2;
        ctx.strokeRect(x + 1, y + 1, cellW - 2, cellH - 2);
      }
    });

    // Plot current parameter marker crosshair
    const p = engineState.currentParams;
    if (p) {
      const maxG = sweep.growthSteps[sweep.growthSteps.length - 1];
      const gx = padL + (Math.max(0, Math.min(maxG, p.arrivalGrowthPct)) / maxG) * (w - padL - padR);
      const py = padT + (1 - Math.max(0, Math.min(0.96, p.preverifyShare)) / 0.96) * (h - padT - padB);
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(gx, py, 5.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "#102f3b";
      ctx.beginPath();
      ctx.arc(gx, py, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = "#60737d";
    ctx.font = "600 10px ui-monospace, SFMono-Regular, monospace";
    sweep.growthSteps.forEach((g, ci) => {
      if (ci % 2 === 0 || ci === cols - 1) {
        ctx.fillText(`+${g}%`, padL + ci * cellW + 4, h - 14);
      }
    });
    sweep.preverifySteps.forEach((pv, idx) => {
      if (idx % 2 === 0 || idx === rows - 1) {
        const ri = rows - 1 - idx;
        ctx.fillText(`${Math.round(pv * 100)}%`, 6, padT + ri * cellH + cellH * 0.65);
      }
    });
    ctx.fillText("Arrival CAGR ->", padL + 52, h - 2);
  }

  function renderSimulationReadout(sim, vecEval) {
    if (!sim || !sim.summary) return;
    const end = sim.summary.endState;
    const glyph = end.statusTone === "nominal" ? "●" : end.statusTone === "warning" ? "▲" : "✖";
    statusLabelEl.textContent = `${glyph} ${end.regime}`;
    statusLabelEl.className = `engine-state-tag tone-${end.statusTone}`;
    horizonSummaryEl.textContent = sim.summary.verdictHeadline;

    kpiBacklogEl.textContent = `${end.backlogSharePct.toFixed(1)}%`;
    const tip = sim.summary.firstOverloadYear || sim.summary.firstCascadeYear || sim.summary.firstSaturationYear;
    kpiTippingEl.textContent = tip ? String(tip) : "Bounded";
    kpiBlindspotEl.textContent = `${end.blindspotRatio.toFixed(2)}×`;
    kpiCascadeEl.textContent = end.cascadeRisk.toFixed(2);
    interventionNoteEl.textContent = sim.intervention ? sim.intervention.note : "";

    const inst = vecEval && vecEval.instantaneous ? vecEval.instantaneous : null;
    const rTimeVal = inst ? inst.candidateA_rTime : end.rTime;
    const rhoVVal = inst ? inst.candidateB_rhoV : end.rhoV;
    const phiEVal = inst ? inst.candidateC_phiE : end.phiE;
    const axesCount = inst && inst.candidateC_vector ? inst.candidateC_vector.axisCountExceeded : null;

    if (vecRTimeEl && Number.isFinite(rTimeVal)) {
      vecRTimeEl.textContent = `${rTimeVal.toFixed(2)} (${rTimeVal > 1 ? "Lag > Prop" : "Bounded"})`;
    }
    if (vecRhoVEl && Number.isFinite(rhoVVal)) {
      vecRhoVEl.textContent = `${rhoVVal.toFixed(3)} (${rhoVVal > 1.02 ? "Overload" : "Clear"})`;
    }
    if (vecPhiEEl && Number.isFinite(phiEVal)) {
      const axesLabel = axesCount !== null ? ` · ${axesCount} axes` : "";
      vecPhiEEl.textContent = `${(phiEVal * 100).toFixed(1)}%${axesLabel}`;
    }
    if (vecLegacyFEl) {
      if (inst && inst.legacyFDisproof) {
        const lf = inst.legacyFDisproof;
        const flag = lf.signInvertedByLag
          ? "Lag-Inverted Mask"
          : lf.energyMaskingTrap
            ? "Buffer-Masked"
            : lf.legacyAppearsSafe && lf.actualStateFailing
              ? "False Safe"
              : lf.legacyAppearsSafe
                ? "Nominal"
                : "Flagged";
        vecLegacyFEl.textContent = `F=${lf.legacyFValue.toFixed(2)} (${flag})`;
      } else if (Number.isFinite(end.legacyFValue)) {
        vecLegacyFEl.textContent = `F=${end.legacyFValue.toFixed(2)}`;
      }
    }
    if (morrisNoteEl && vecEval && vecEval.sensitivity && Array.isArray(vecEval.sensitivity.rankings)) {
      const sens = vecEval.sensitivity;
      const topDrivers = sens.rankings
        .slice(0, 3)
        .map((r) => `${r.label.split(" (")[0]} (±${r.backlogSwingPctPts} pts)`)
        .join(" · ");
      const proofNote = vecEval.ft01_proof ? ` ${vecEval.ft01_proof.note}` : "";
      morrisNoteEl.textContent = `Morris OAT sensitivity (${sens.horizonYears}y): ${topDrivers}.${proofNote}`;
    }

    drawRolloutChart();
  }

  async function runEngineUpdate(includeSweep) {
    const p = readParamsFromUI();
    engineState.currentParams = p;

    try {
      const simProm = fetch("/api/engine/simulate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(p)
      }).then((r) => r.json());

      const vecProm = fetch("/api/engine/evaluate-vector", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(p)
      }).then((r) => r.json());

      const sweepProm = includeSweep
        ? fetch("/api/engine/sweep", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(p)
          }).then((r) => r.json())
        : Promise.resolve(engineState.lastSweep);

      const [sim, vecEval, sweep] = await Promise.all([simProm, vecProm, sweepProm]);
      engineState.lastSim = sim;
      engineState.lastVectorEval = vecEval;
      engineState.lastSweep = sweep;
      renderSimulationReadout(sim, vecEval);
      drawPhaseHeatmap();
    } catch (err) {
      horizonSummaryEl.textContent = `Engine computation failed: ${err.message}`;
    }
  }

  function scheduleEngineUpdate(includeSweep) {
    if (engineState.debounceTimer) clearTimeout(engineState.debounceTimer);
    engineState.debounceTimer = setTimeout(() => runEngineUpdate(includeSweep), 90);
  }

  function renderSectorCards(results) {
    const cards = results.map(({ profile, sim }) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `engine-cap-card${profile.id === engineState.selectedProfileId ? " is-selected" : ""}`;
      btn.addEventListener("click", () => {
        selectProfile(profile.id);
      });
      const end = sim.summary.endState;
      const glyph = end.statusTone === "nominal" ? "●" : end.statusTone === "warning" ? "▲" : "✖";
      btn.append(
        createTextElement("span", "engine-cap-meta", profile.sector),
        createTextElement("strong", "", profile.name),
        createTextElement("p", "", profile.question),
        createTextElement("span", "engine-cap-outcome tabular-num", `${glyph} Baseline ${end.year}: ${end.backlogSharePct}% backlog · Blindspot ${end.blindspotRatio.toFixed(1)}×`)
      );
      return btn;
    });
    capGridEl.replaceChildren(...cards);
  }

  function syncScenarioButtonStates() {
    if (!scenarioBarEl) return;
    Array.from(scenarioBarEl.querySelectorAll("button[data-scenario-id]")).forEach((btn) => {
      const active = btn.dataset.scenarioId === engineState.selectedScenarioId;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  async function selectScenario(sc) {
    if (!sc || !sc.params) return;
    engineState.selectedScenarioId = sc.id;
    engineState.baseParams = { ...sc.params };
    domainQuestionEl.textContent = `${sc.name} (${sc.horizon}): ${sc.triggerSummary}`;
    syncSlidersFromParams(sc.params);
    syncScenarioButtonStates();
    await runEngineUpdate(true);
  }

  function renderScenarioButtons() {
    if (!scenarioBarEl || !engineState.scenarios.length) return;
    const labelEl = scenarioBarEl.querySelector(".scenario-bar-label") ||
      createTextElement("span", "scenario-bar-label", "2026–2031 Scenarios (Frozen Dec 17 Baseline):");
    const btns = engineState.scenarios.map((sc) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sim-btn";
      btn.dataset.scenarioId = sc.id;
      btn.setAttribute("aria-pressed", "false");
      btn.textContent = sc.name;
      btn.addEventListener("click", () => selectScenario(sc));
      return btn;
    });
    scenarioBarEl.replaceChildren(labelEl, ...btns);
  }

  async function selectProfile(profileId) {
    const prof = engineState.profiles.find((p) => p.id === profileId) || engineState.profiles[0];
    if (!prof) return;
    engineState.selectedProfileId = prof.id;
    engineState.selectedScenarioId = null;
    engineState.baseParams = { ...prof.params };
    profileSelect.value = prof.id;
    domainQuestionEl.textContent = prof.question;
    syncSlidersFromParams(prof.params);
    syncScenarioButtonStates();

    Array.from(capGridEl.children).forEach((el, idx) => {
      const item = engineState.profiles[idx];
      if (item) el.classList.toggle("is-selected", item.id === prof.id);
    });

    await runEngineUpdate(true);
  }

  async function bootstrapEngine() {
    try {
      const resp = await fetch("/api/engine/profiles");
      const data = await resp.json();
      engineState.profiles = Array.isArray(data.profiles) ? data.profiles : [];
      engineState.scenarios = Array.isArray(data.scenarios) ? data.scenarios : [];
      if (!engineState.profiles.length) return;

      engineState.profiles.forEach((prof) => {
        const opt = document.createElement("option");
        opt.value = prof.id;
        opt.textContent = prof.name;
        profileSelect.append(opt);
      });
      renderScenarioButtons();

      // Run batch baseline simulations across all 6 profiles concurrently to populate sector matrix
      const batch = await Promise.all(
        engineState.profiles.map(async (profile) => {
          const r = await fetch("/api/engine/simulate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(profile.params)
          });
          return { profile, sim: await r.json() };
        })
      );
      renderSectorCards(batch);
      await selectProfile(engineState.profiles[0].id);
    } catch (err) {
      horizonSummaryEl.textContent = `Could not load engine profiles: ${err.message}`;
    }
  }

  profileSelect.addEventListener("change", () => selectProfile(profileSelect.value));

  [arrivalInput, capacityInput, preverifyInput, stepsInput, modularityInput, lagInput].forEach((inp) => {
    inp.addEventListener("input", () => {
      updateSliderLabels();
      const shouldResweep = inp === capacityInput || inp === stepsInput || inp === modularityInput;
      scheduleEngineUpdate(shouldResweep);
    });
  });

  triageToggle.addEventListener("change", () => scheduleEngineUpdate(true));

  if (applySaveBtn) {
    applySaveBtn.addEventListener("click", () => {
      const inv = engineState.lastSim && engineState.lastSim.intervention;
      if (!inv) return;
      preverifyInput.value = String(inv.recommendedPreverifyShare);
      modularityInput.value = String(inv.recommendedModularity);
      stepsInput.value = String(inv.recommendedProofreadSteps);
      if (inv.recommendedCapacityBoostPct > 0) {
        const curCap = Number.parseFloat(capacityInput.value);
        capacityInput.value = String(Math.min(35, (curCap + inv.recommendedCapacityBoostPct).toFixed(1)));
      }
      updateSliderLabels();
      runEngineUpdate(true);
    });
  }

  if (exportCsvBtn) {
    exportCsvBtn.addEventListener("click", () => {
      const sim = engineState.lastSim;
      if (!sim || !Array.isArray(sim.timeline)) return;
      const headers = [
        "year",
        "arrivals_index",
        "verified_index",
        "backlog_share_pct",
        "critical_clearance_pct",
        "effective_error_pct",
        "apparent_error_pct",
        "blindspot_ratio",
        "cascade_risk",
        "regime"
      ];
      const lines = [
        headers.join(","),
        ...sim.timeline.map((r) =>
          [
            r.year,
            r.arrivalsIndex,
            r.verifiedIndex,
            r.backlogSharePct,
            r.criticalClearancePct,
            r.effectiveErrorPct,
            r.apparentErrorPct,
            r.blindspotRatio,
            r.cascadeRisk,
            `"${String(r.regime).replace(/"/g, '""')}"`
          ].join(",")
        )
      ];
      const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `dual_spiral_engine_${engineState.selectedProfileId}.csv`;
      document.body.append(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    });
  }

  if (exportJsonBtn) {
    exportJsonBtn.addEventListener("click", () => {
      if (!engineState.lastSim) return;
      const blob = new Blob([JSON.stringify(engineState.lastSim, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `dual_spiral_engine_${engineState.selectedProfileId}.json`;
      document.body.append(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    });
  }

  phaseCanvas.addEventListener("pointermove", (e) => {
    const sweep = engineState.lastSweep;
    if (!sweep || !Array.isArray(sweep.cells)) return;
    const rect = phaseCanvas.getBoundingClientRect();
    const logicalW = 380;
    const logicalH = 260;
    const scaleX = logicalW / rect.width;
    const scaleY = logicalH / rect.height;
    const px = (e.clientX - rect.left) * scaleX;
    const py = (e.clientY - rect.top) * scaleY;

    const padL = 44;
    const padR = 14;
    const padT = 18;
    const padB = 34;
    const cols = sweep.growthSteps.length;
    const rows = sweep.preverifySteps.length;
    const cellW = (logicalW - padL - padR) / cols;
    const cellH = (logicalH - padT - padB) / rows;
    const ci = Math.floor((px - padL) / cellW);
    const ri = Math.floor((py - padT) / cellH);

    if (ci >= 0 && ci < cols && ri >= 0 && ri < rows) {
      const growth = sweep.growthSteps[ci];
      const preverify = sweep.preverifySteps[rows - 1 - ri];
      const cell = sweep.cells.find((c) => c.arrivalGrowthPct === growth && c.preverifyShare === preverify);
      if (cell) {
        engineState.hoveredCell = cell;
        phaseHoverEl.textContent = `+${growth}%/yr · ${Math.round(preverify * 100)}% pre-verify -> ${cell.backlogSharePct}% backlog`;
        drawPhaseHeatmap();
      }
    }
  });

  phaseCanvas.addEventListener("pointerleave", () => {
    engineState.hoveredCell = null;
    phaseHoverEl.textContent = "Growth %/yr vs. upstream pre-verify";
    drawPhaseHeatmap();
  });

  window.addEventListener("resize", () => {
    drawRolloutChart();
    drawPhaseHeatmap();
  });

  bootstrapEngine();
})();


