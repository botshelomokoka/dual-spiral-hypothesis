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
    statusLabel: "Access unresolved",
    summary: "Potential records of early printed editions and locations.",
    limit: "Catalogued editions are not circulation, readership, transmission speed or trust.",
    href: "../research/DATA_SOURCE_AUDIT.md"
  },
  {
    title: "V-Dem",
    kind: "dataset",
    kindLabel: "Institutional indicators",
    status: "limited",
    statusLabel: "Source access limited",
    summary: "A proposed source for institutional and democracy-related indicators; official pages were not retrievable in this audit.",
    limit: "No variables, coverage or licence are approved for use until the codebook and terms are checked.",
    href: "https://www.v-dem.net/data/the-v-dem-dataset/"
  },
  {
    title: "Dittmar (2011) · Printing press and economic change",
    kind: "study",
    kindLabel: "Empirical study",
    status: "abstract",
    statusLabel: "Abstract checked",
    summary: "The abstract reports 60% faster city growth for early press adopters and an instrument based on distance from Mainz.",
    limit: "Author-reported abstract result only; full-text identification and robustness review remains open.",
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
    title: "Osiander (2001) · Westphalian framing",
    kind: "study",
    kindLabel: "Historical argument",
    status: "abstract",
    statusLabel: "Abstract checked",
    summary: "The abstract challenges a simple 1648-to-modern-sovereignty origin story.",
    limit: "One argument, not a settled historiographical verdict; full text and counterarguments remain open.",
    href: "../research/PROPOSAL_AUDIT.md"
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
  { name: "Confounders and context", group: "moderator", role: "Context", indicator: "Case-specific factors such as conflict, scarcity, inequality or prior capacity", limit: "Select by theory; avoid indiscriminate control adjustment." }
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

sourceSearch.addEventListener("input", renderSources);
sourceKind.addEventListener("change", renderSources);
sourceStatus.addEventListener("change", renderSources);
measureSearch.addEventListener("input", renderMeasures);
measureGroup.addEventListener("change", renderMeasures);

renderSources();
renderMeasures();
