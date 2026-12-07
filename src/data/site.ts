export const BRAND = {
  name: "MechTech Careers",
  tagline: "A Launchpad for Future Professionals",
  founder: "Sameer Abass",
  email: "msam.abass@gmail.com",
  linkedinFounder: "https://www.linkedin.com/in/sameerabass",
  linkedinCompany: "https://www.linkedin.com/company/mechtech-careers/",
  location: "Live Online · IST, Europe, Middle East & US Time Zones",
};

export const METRICS = [
  {
    value: 10,
    suffix: "+",
    label: "Years in OEM R&D and US research",
    detail: "Volvo Group / VECV, Force Motors, and UNT NASA MUREP",
  },
  {
    value: 5,
    suffix: "",
    label: "Focused technical mentorship tracks",
    detail: "Product design, CAD, manufacturing, GD&T, and MS strategy",
  },
  {
    value: 1,
    suffix: ":1",
    label: "Live redline reviews on your files",
    detail: "Every specification tree and 2D drawing checked line by line",
  },
  {
    value: 0,
    suffix: "%",
    label: "University agent commissions",
    detail: "Unbiased US MS and funded lab shortlisting advice",
  },
];

export const COMPARISON_ROWS = [
  {
    criterion: "Who teaches and reviews your work",
    massPlatforms:
      "Pre-recorded videos with junior teaching assistants grading generic exercises.",
    mechtech:
      "Live sessions and direct CAD/drawing redlines led personally by Sameer Abass.",
  },
  {
    criterion: "How CAD is taught",
    massPlatforms:
      "Menu tours and surface commands isolated from tooling or assembly constraints.",
    mechtech:
      "Parametric architecture, pull directions, wall thickness, and master-section logic.",
  },
  {
    criterion: "GD&T and release standards",
    massPlatforms:
      "Memorizing frame symbols without datum selection or stack-up context.",
    mechtech:
      "3-2-1 datum schemes tied to vehicle locators, 1D RSS stack-ups, and DVP sign-off.",
  },
  {
    criterion: "US MS and career guidance",
    massPlatforms:
      "Commission-tied consultancies pushing partner colleges regardless of lab fit.",
    mechtech:
      "Research-group shortlisting, professor outreach for RA/TA funding, and honest ROI checks.",
  },
];

export type TrackItem = {
  slug: string;
  index: string;
  title: string;
  duration: string;
  format: string;
  audience: string;
  summary: string;
  outcomes: string[];
  tools: string[];
  modules: { title: string; topics: string[] }[];
  deliverable: string;
};

export const TRACKS: TrackItem[] = [
  {
    slug: "mechanical-product-design",
    index: "01",
    title: "Mechanical Product Design",
    duration: "8–10 Weeks",
    format: "Live Small Cohort + Weekly 1:1 Redlines",
    audience: "Final-year students, fresh graduates, and junior CAD engineers",
    summary:
      "Design plastic interior/exterior trims and sheet-metal brackets that pass OEM packaging, tooling, and assembly reviews on the first sign-off.",
    outcomes: [
      "Build master sections from A-surface styling inputs and packaging envelopes",
      "Size ribs, bosses, snap-fits, and doghouses without B-side sink marks",
      "Set tooling pull directions, draft angles, and parting lines for injection moulding",
      "Define gap, flushness, and mounting strategies across mating sub-assemblies",
    ],
    tools: ["CATIA V5", "SolidWorks", "Siemens NX", "OEM Design Checklists"],
    modules: [
      {
        title: "Packaging, Master Sections & Styling Inputs",
        topics: [
          "Reading vehicle coordinate systems and styling A-surfaces",
          "Building parametric 2D master sections before 3D solid creation",
          "Clearance zones, service access, and fastener tool reach",
        ],
      },
      {
        title: "Automotive Plastic Trim Engineering",
        topics: [
          "Nominal wall transitions, rib-to-wall ratios, and core-out strategy",
          "Locator pins, 4-way vs. 2-way slots, and metal clip towers",
          "Draft analysis and slider/lifter avoidance for lower tool cost",
        ],
      },
      {
        title: "Sheet Metal Brackets & Structural Mounts",
        topics: [
          "Bend radii, relief notches, hem flanges, and stamping feasibility",
          "Spot-weld flange access and corrosion drainage paths",
          "Weight reduction cutouts without sacrificing modal stiffness",
        ],
      },
    ],
    deliverable:
      "A complete, manufacturing-ready automotive trim and bracket assembly with master sections, draft report, and OEM gate-review sign-off.",
  },
  {
    slug: "cad-engineering-workflows",
    index: "02",
    title: "Production CAD Modeling",
    duration: "6–8 Weeks",
    format: "Live Hands-On Labs + File Audits",
    audience:
      "Engineers who know basic commands but struggle with messy feature trees",
    summary:
      "Move from fragile, broken CAD models to clean, parametric OEM specification trees that survive late engineering changes without collapsing.",
    outcomes: [
      "Structure hybrid bodies, published inputs, and boolean operations cleanly",
      "Create Class-B offset surfaces and clean fillet cascades without fail states",
      "Manage top-down skeleton assemblies without circular parent-child links",
      "Generate associative 2D manufacturing drawings ready for supplier release",
    ],
    tools: [
      "CATIA V5 (Part, GSD, Assembly, Drafting)",
      "SolidWorks",
      "PTC Creo",
    ],
    modules: [
      {
        title: "Parametric Discipline & Tree Architecture",
        topics: [
          "Ordered geometrical sets, naming standards, and reference isolation",
          "Sketch constraint hygiene that survives 20% dimensional updates",
          "Boolean modeling workflows used by European and Indian truck OEMs",
        ],
      },
      {
        title: "Generative Shape Design & Surface Robustness",
        topics: [
          "Offsetting complex styling skins and closing variable-wall solids",
          "Troubleshooting self-intersecting fillets and tangent discontinuities",
          "Drafting surfaces along main and lifter tooling axes",
        ],
      },
      {
        title: "Top-Down Assemblies & Release Drafting",
        topics: [
          "Skeleton-driven assembly positioning and clash/clearance verification",
          "Bill of Materials (BOM) structuring and revision block control",
          "Section views, detail callouts, and title-block release notes",
        ],
      },
    ],
    deliverable:
      "A multi-part parametric assembly audited for zero update errors, complete with supplier-ready 2D release drawings.",
  },
  {
    slug: "manufacturing-and-materials",
    index: "03",
    title: "Manufacturing & Composite Readiness",
    duration: "6 Weeks",
    format: "Live Case Breakdowns + VAVE Exercises",
    audience:
      "Design engineers aiming to cut part cost, weight, and shop-floor defects",
    summary:
      "Understand how moulding, stamping, vacuum forming, and fiber composites constrain your geometry before a toolmaker rejects the drawing.",
    outcomes: [
      "Select polymers, grades, and reinforcements based on thermal and impact loads",
      "Design for injection moulding, thermoforming, FRP, and structural composites",
      "Run Value Analysis / Value Engineering (VAVE) teardowns to cut part cost",
      "Communicate trade-offs clearly with toolmakers and tier-1 suppliers",
    ],
    tools: [
      "Material Selection Matrices",
      "DFM/DFA Audits",
      "VAVE Cost Models",
    ],
    modules: [
      {
        title: "Polymers & Injection Moulding Physics",
        topics: [
          "PP, ABS, PC-ABS, PA6-GF30 selection for interior vs. under-hood zones",
          "Gate locations, weld-line positioning, and warpage control",
          "Undercut elimination and parting-line witness management",
        ],
      },
      {
        title: "Thermoforming, FRP & Structural Composites",
        topics: [
          "Vacuum-formed commercial vehicle panels and trim ratios",
          "Hand layup, vacuum infusion, and ply orientation basics",
          "Bonding, inserts, and galvanic isolation with metal structures",
        ],
      },
      {
        title: "VAVE & Lightweighting Teardowns",
        topics: [
          "Part consolidation strategies (turning 4 brackets into 1 moulded housing)",
          "Gauge optimization and rib-stiffened thin-wall conversions",
          "Preparing a VAVE proposal for engineering management review",
        ],
      },
    ],
    deliverable:
      "A documented VAVE and DFM teardown report showing quantified weight and tooling-cost reductions on a production assembly.",
  },
  {
    slug: "gdt-validation-quality",
    index: "04",
    title: "GD&T, Validation & Release Discipline",
    duration: "6 Weeks",
    format: "Live Workshops + Stack-Up Spreadsheets",
    audience: "Product design, quality, and supplier development engineers",
    summary:
      "Apply ASME Y14.5 and ISO 1101 tolerances that protect functional fitment without inflating supplier machining or inspection costs.",
    outcomes: [
      "Establish 3-2-1 datum reference frames directly from physical assembly fixturing",
      "Apply profile, position, flatness, and MMC/LMC modifiers accurately",
      "Execute 1D worst-case and RSS tolerance stack-up analyses",
      "Link Statement of Requirements (SOR) to DVP&R testing and homologation",
    ],
    tools: [
      "ASME Y14.5",
      "ISO 1101",
      "1D RSS Stack-Up Sheets",
      "DVP&R Templates",
    ],
    modules: [
      {
        title: "Functional Datum Strategy (3-2-1)",
        topics: [
          "Primary, secondary, and tertiary datum selection from vehicle assembly",
          "Datum targets on large flexible plastic and sheet-metal parts",
          "Avoiding over-constrained or non-repeatable inspection setups",
        ],
      },
      {
        title: "Feature Control Frames & Modifiers",
        topics: [
          "True position with MMC/LMC and bonus tolerance calculation",
          "Surface profile vs. bilateral plus/minus dimensioning",
          "Checking mating fastener clearances with fixed and floating formulas",
        ],
      },
      {
        title: "Tolerance Stack-Ups & Vehicle Validation",
        topics: [
          "1D worst-case vs. Root Sum Square (RSS) gap and flushness loops",
          "SOR, DFMEA basics, and Design Verification Plan (DVP&R)",
          "Prototype fitment trials and homologation sign-off documentation",
        ],
      },
    ],
    deliverable:
      "A fully toleranced 2D production drawing paired with a verified 1D RSS tolerance stack-up sheet.",
  },
  {
    slug: "ms-and-global-career-advisory",
    index: "05",
    title: "US MS & Global Career Mentorship",
    duration: "4–6 Private Sessions",
    format: "1:1 Strategy + Document & Outreach Reviews",
    audience:
      "Engineers targeting funded US research degrees or global OEM roles",
    summary:
      "Build a lab-first US graduate application and technical portfolio designed to win funded Research/Teaching Assistantships without agent hype.",
    outcomes: [
      "Shortlist US universities by active funded labs rather than generic rankings",
      "Write concise, technical cold emails to professors that earn replies",
      "Reframe Indian OEM/academic projects into impact-driven resumes and SOPs",
      "Prepare for technical lab interviews and global OEM design assessments",
    ],
    tools: [
      "Lab Shortlist Tracker",
      "Professor Outreach Templates",
      "Portfolio Audit",
    ],
    modules: [
      {
        title: "ROI Audit & Lab-First University Shortlisting",
        topics: [
          "Evaluating total cost of attendance vs. RA/TA funding probability",
          "Tracking active NSF, DOE, and NASA-funded mechanical research groups",
          "Aligning your past CAD/manufacturing experience with lab needs",
        ],
      },
      {
        title: "Professor Outreach, SOP & Technical Resume",
        topics: [
          "Structuring 150-word technical emails referencing a lab's recent papers",
          "Rewriting resumes around quantified engineering outcomes",
          "Drafting an authentic Statement of Purpose without generic clichés",
        ],
      },
      {
        title: "Technical Interview & Portfolio Defense",
        topics: [
          "Defending your CAD, GD&T, or undergraduate thesis under questioning",
          "Mock faculty and hiring-manager Q&A sessions",
          "Planning your first-semester research assistantship pitch",
        ],
      },
    ],
    deliverable:
      "A prioritized US lab shortlist, customized professor outreach kit, and reviewed technical resume and SOP.",
  },
];

export type PortfolioArtifactItem = {
  code: string;
  trackSlug: string;
  trackLabel: string;
  title: string;
  tools: string[];
  brief: string;
  engineeringChecks: string[];
  output: string;
};

export const PORTFOLIO_ARTIFACTS: PortfolioArtifactItem[] = [
  {
    code: "PA-01",
    trackSlug: "mechanical-product-design",
    trackLabel: "Track 01 · Product Design",
    title: "Commercial Cab Interior Trim Panel & Mounting System",
    tools: ["CATIA V5 / SolidWorks", "Master Sections", "Draft Analysis"],
    brief:
      "Convert a raw Class-A styling skin into a closed, injection-mouldable trim panel with clip towers, 4-way/2-way locators, and anti-rattle contact ribs.",
    engineeringChecks: [
      "2.5° minimum draft verified along main and lifter pull directions",
      "Rib thickness capped at 55% of nominal wall to prevent Class-A sink marks",
      "Tool-access clearances validated for final cab assembly line sequence",
    ],
    output:
      "Closed parametric 3D part, 2D master section layouts, and color-coded draft sign-off report.",
  },
  {
    code: "PA-02",
    trackSlug: "cad-engineering-workflows",
    trackLabel: "Track 02 · Production CAD",
    title: "Top-Down Skeleton Bracket & Sub-Assembly Release",
    tools: ["CATIA V5 GSD", "Boolean Tree Architecture", "Associative 2D"],
    brief:
      "Build a multi-part sheet-metal and polymer mounting sub-assembly driven by published vehicle coordinate planes so late packaging edits update cleanly.",
    engineeringChecks: [
      "Zero broken links after a 15 mm packaging shift test",
      "Clean ordered geometrical sets with OEM naming and publication hygiene",
      "Full clash, clearance, and fastener engagement audit across mating parts",
    ],
    output:
      "Production-grade multi-part assembly, structured BOM, and supplier-ready 2D release drawing.",
  },
  {
    code: "PA-03",
    trackSlug: "manufacturing-and-materials",
    trackLabel: "Track 03 · Manufacturing & VAVE",
    title: "Multi-Part Metal-to-Composite Lightweighting Teardown",
    tools: ["VAVE Cost Sheet", "Polymer & FRP Matrix", "DFM Audit"],
    brief:
      "Redesign a welded three-piece steel bracket assembly into a consolidated glass-filled polymer or composite component with documented weight and cost savings.",
    engineeringChecks: [
      "Material grade selected against thermal, UV, and impact load cases",
      "Eliminated two secondary stamping dies and four welding fixtures",
      "Quantified piece-price payback across 25,000 annual vehicle units",
    ],
    output:
      "Before/after CAD comparison, DFM risk matrix, and management-ready VAVE teardown deck.",
  },
  {
    code: "PA-04",
    trackSlug: "gdt-validation-quality",
    trackLabel: "Track 04 · GD&T & Quality",
    title: "3-2-1 Datum Scheme & 1D RSS Gap/Flushness Stack-Up",
    tools: ["ASME Y14.5", "ISO 1101", "1D RSS Stack-Up Sheet", "DVP&R"],
    brief:
      "Author a complete production tolerance scheme for mating cab exterior panels and prove assembly gap consistency across worst-case and RSS loops.",
    engineeringChecks: [
      "Primary, secondary, and tertiary datums tied directly to CMM inspection fixtures",
      "True-position bonus tolerances verified against floating fastener clearances",
      "Cpk 1.33 gap target verified without over-tightening supplier machining tolerances",
    ],
    output:
      "Fully toleranced 2D release drawing, verified Excel RSS stack-up loop, and DVP&R test matrix.",
  },
  {
    code: "PA-05",
    trackSlug: "ms-and-global-career-advisory",
    trackLabel: "Track 05 · US MS & Global Careers",
    title: "Funded US Research Lab Dossier & Technical Portfolio",
    tools: ["Lab Tracker", "Professor Cold Emails", "Technical Resume & SOP"],
    brief:
      "Replace generic university ranking applications with a targeted technical package matched to active NSF, DOE, and NASA-funded mechanical engineering labs.",
    engineeringChecks: [
      "12 shortlisted professors with active federal grants aligned to your hardware skills",
      "Concise 150-word technical outreach notes referencing recent lab publications",
      "Redlined technical resume and portfolio PDF built to survive faculty Q&A",
    ],
    output:
      "Prioritized US lab matrix, professor outreach kit, and reviewed resume, SOP, and portfolio PDF.",
  },
];

export type FieldNoteItem = {
  slug: string;
  topic: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  body: string[];
};

export const FIELD_NOTES: FieldNoteItem[] = [
  {
    slug: "why-your-cad-model-gets-rejected-at-an-oem",
    topic: "Product Design",
    date: "Nov 18, 2026",
    readTime: "4 min read",
    title: "Why Your CAD Model Gets Rejected at an OEM Design Review",
    excerpt:
      "Most portfolio parts look clean in shaded view and fail within two minutes of opening the feature tree. Here is what lead engineers actually inspect first.",
    body: [
      "When a candidate shares a portfolio part in an interview, the rendered screenshot is the last thing a lead design engineer cares about. The real check starts the moment the specification tree is expanded and the draft analysis tool is switched on.",
      "The first failure mode is modeling without a defined tooling pull direction. If a plastic trim housing has zero draft on vertical walls, or undercuts that force expensive hydraulic sliders where a simple pass-through core would work, the part cannot be quoted cleanly by a tier-1 moulder.",
      "The second failure mode is rib and boss sizing copied from textbook guesswork. Ribs thicker than 50 to 60 percent of the nominal wall will leave visible sink marks on the Class-A styling surface opposite them. In an interior trim review, an un-cored boss next to a visible surface gets flagged immediately.",
      "The third failure mode is a fragile feature tree. If changing a mounting hole offset by 3 millimeters breaks six downstream fillets, the model is unusable in a production environment where vehicle packaging shifts every week. Clean master sections, isolated reference inputs, and logical boolean structure matter far more than complex surfacing tricks.",
    ],
  },
  {
    slug: "gdt-is-not-a-symbol-chart",
    topic: "GD&T & Quality",
    date: "Nov 06, 2026",
    readTime: "5 min read",
    title: "GD&T Is Not a Symbol Chart: How 3-2-1 Datums Protect Fitment",
    excerpt:
      "Putting a profile tolerance on every surface does not make a part accurate. It just makes the supplier quote double the price while still assembling poorly.",
    body: [
      "Junior engineers often treat GD&T like decoration, sprinkling flatness and true-position frames onto a 2D drawing after the part is already modeled. On the shop floor, every feature control frame is a direct instruction for how an inspector will clamp the part on a CMM fixture.",
      "If your primary datum A is a small, curved styling edge instead of the three main mounting pads that bolt to the vehicle body, the inspection report will pass parts that rattle or show uneven panel gaps on the assembly line.",
      "Good tolerancing starts with the 3-2-1 assembly sequence. Primary datum A arrests three degrees of freedom using the main mounting plane. Secondary datum B arrests two degrees using the primary 4-way locator pin. Tertiary datum C arrests the final rotation using a 2-way slotted locator.",
      "Once the datum frame mirrors real vehicle assembly, you can run a straightforward 1D RSS stack-up across mating brackets and trim panels. That calculation tells you whether a 0.4 mm positional tolerance is genuinely required or whether 0.8 mm with maximum material condition keeps the gap within spec at half the tooling cost.",
    ],
  },
  {
    slug: "indian-oem-to-funded-us-research-lab",
    topic: "MS & Global Careers",
    date: "Oct 21, 2026",
    readTime: "5 min read",
    title: "From an Indian OEM Desk to a Funded US Research Lab",
    excerpt:
      "University rankings rarely determine whether you graduate debt-free. Finding professors with active federal grants and matching your hands-on skills to their lab does.",
    body: [
      "Most applicants shortlist US universities from general ranking tables, submit identical SOPs, and end up paying full out-of-state tuition without ever speaking to a faculty member. Engineers with real CAD, manufacturing, or testing experience have a much stronger lever if they use it early.",
      "Professors running federally funded projects from agencies like NASA, NSF, or the Department of Energy do not just look for high test scores. They need graduate researchers who can design test fixtures, fabricate composite coupons, run instrumentation, and troubleshoot hardware without months of hand-holding.",
      "Instead of emailing generic admissions offices, read recent publications from mechanical and materials labs at target universities. Identify two or three groups working on problems close to your background, and send a concise 150-word note explaining how your specific tooling or analysis skills can support their current grant.",
      "When you lead with concrete capability rather than generic praise, faculty members reply, invite you to a short technical call, and consider you for Research or Teaching Assistantships before the semester even begins.",
    ],
  },
];

export const CAREER_LEDGER = [
  {
    years: "2025 – Present",
    place: "Global (Live Online)",
    role: "Founder & Principal Mentor",
    company: "MechTech Careers",
    note: "Mentoring mechanical students and working engineers in OEM product design, production CAD, GD&T stack-ups, and funded US graduate research pathways.",
  },
  {
    years: "2023 – 2025",
    place: "Denton, Texas, USA",
    role: "Graduate Research Assistant (M.Eng. Mechanical Engineering)",
    company: "University of North Texas (UNT)",
    note: "Conducted federally funded NASA MUREP composites and lifecycle assessment (LCA) research, composite fabrication, and structural characterization.",
  },
  {
    years: "2016 – 2020",
    place: "Pune, India",
    role: "Senior Engineering Specialist",
    company: "Force Motors Ltd.",
    note: "Led end-to-end vehicle systems on Project T1N (Urbania) from initial GA packaging layouts through CATIA release, prototype fitment trials, and homologation.",
  },
  {
    years: "2011 – 2016",
    place: "Indore, India & Greensboro, NC, USA",
    role: "Product Design Engineer (Cab Trim & Sheet Metal)",
    company: "VE Commercial Vehicles (Volvo Group & Eicher)",
    note: "Engineered plastic trim and sheet-metal components for Volvo and Mack heavy trucks, including onsite engineering collaboration in Greensboro, USA.",
  },
  {
    years: "2007 – 2011",
    place: "Chennai, India",
    role: "B.E. Automobile Engineering",
    company: "Anna University · Intent Designs",
    note: "Built foundational vehicle systems knowledge, CAD modeling habits, and early student design projects.",
  },
];

export const HONORS = [
  {
    title: "Best Presentation Award",
    org: "Intel Annual Review · Arizona, USA",
    year: "2024",
  },
  {
    title: "SPE Academic Scholarship",
    org: "Society of Plastics Engineers (North Texas)",
    year: "2024",
  },
  {
    title: "Don Whitehafer SPE Scholarship",
    org: "Society of Plastics Engineers",
    year: "2023",
  },
  {
    title: "Outstanding Dedication & Commitment Award",
    org: "Volvo Group North America · Greensboro, USA",
    year: "2015",
  },
];

export const FAQS = [
  {
    question: "Are the sessions live or pre-recorded videos?",
    answer:
      "Every cohort and 1:1 track is taught live online by Sameer Abass. Session recordings and redline notes are shared afterward for revision, but the core learning happens through live reviews of your actual CAD models and drawings.",
  },
  {
    question: "Which CAD software do I need installed?",
    answer:
      "You can complete the product design and CAD tracks in CATIA V5, SolidWorks, Siemens NX, or PTC Creo. The focus is on parametric tree discipline, master sections, and manufacturing rules that transfer across all four platforms.",
  },
  {
    question: "I am a final-year student with only basic college CAD. Can I join?",
    answer:
      "Yes. Track 01 and Track 02 are structured specifically to bridge the gap between basic academic part modeling and real OEM design standards, starting from clean sketch constraints and progressing to full assembly reviews.",
  },
  {
    question: "Do you guarantee job placements or university admissions?",
    answer:
      "No. Legitimate engineering hiring and university funding decisions cannot be guaranteed by any mentor. What you get is direct technical preparation, portfolio deliverables you can defend under questioning, and honest guidance on where your profile stands.",
  },
  {
    question: "How do scheduling and time zones work?",
    answer:
      "Live sessions are scheduled primarily on weekends and weekday evenings to accommodate working engineers and students across India (IST), Europe, the Middle East, and North America.",
  },
];