export type CaseImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
  placeholder?: {
    title: string;
    spec: string;
  };
  video?: string;
};

export type CaseVideo = {
  src: string;
  caption: string;
};

export type CaseDecision = {
  id: string;
  title: string;
  rationale: string;
  outcome: string;
};

export type CaseStep = {
  index: string;
  phase: string;
  title: string;
  summary: string;
  specNote: string;
  images?: CaseImage[];
  videos?: CaseVideo[];
};

export type CaseMetric = {
  value: string;
  label: string;
  spec: string;
};

export type Project = {
  slug: string;
  index: string;
  featured: boolean;
  status: "shipped" | "specification";
  pillar: "Systems" | "Clarity" | "Craft";
  title: string;
  eyebrow?: string;
  subtitle: string;
  clientLabel?: string;
  client: string;
  role: string;
  timeline: string;
  year: string;
  tools: string[];
  headlineResult: string;
  specCode: string;
  tint: string;
  heroImage?: CaseImage;
  introImages?: CaseImage[];
  introBento?: "quadra-components";
  compactStepMedia?: boolean;
  introVideos?: CaseVideo[];
  problemFirst?: boolean;
  problem: string;
  context: string;
  problemImages?: CaseImage[];
  problemBento?: {
    top?: CaseImage;
    left?: CaseImage;
    rightTop?: CaseImage;
    rightBottomGif?: CaseImage;
  };
  steps: CaseStep[];
  decisions: CaseDecision[];
  decisionImages?: CaseImage[];
  metrics: CaseMetric[];
  diagramType: "tokens" | "ia-tree" | "fintech-flow" | "megamenu" | "event-brand";
};

export const projects: Project[] = [
  {
    slug: "cj-design-system",
    index: "01",
    featured: true,
    status: "shipped",
    pillar: "Systems",
    title: "CJ Design System & UI Kit",
    subtitle: "From isolated pages to a multi-team atomic architecture with 1:1 HubSpot & front-end parity.",
    client: "CJ.com",
    role: "Senior UI/UX Designer",
    timeline: "8 Months",
    year: "2024",
    tools: ["Figma", "Design Tokens", "HubSpot CMS", "React Specs", "Auto-Layout"],
    headlineResult: "1:1 parity between Figma tokens and live HubSpot production modules",
    specCode: "SYS-CJ-01 // ATOMIC-TOKENS",
    tint: "#E4E9F5",
    heroImage: {
      src: "/images/work/cj-design-system/hero.png",
      width: 1280,
      height: 800,
      alt: "CJ Design System & UI Kit — Component library, tokens, and documentation overview",
    },
    problem:
      "While Creative Strategy defined the brand soul, engineering and marketing teams struggled with fragmented UI across HubSpot CRM templates and custom front-end frameworks. Shipping a single landing page meant manual QA loops and visual drift.",
    context:
      "The challenge wasn't aesthetic—it was operational. We needed a system that spoke Brand fluently while behaving like Code under strict CRM constraints.",
    problemImages: [
      {
        src: "/images/work/cj-design-system/problem-01.png",
        width: 836,
        height: 567,
        alt: "Audit of legacy CJ interface components, cards, and color ramps",
      },
      {
        src: "/images/work/cj-design-system/problem-02.jpg",
        width: 1652,
        height: 436,
        alt: "Spread of CJ marketing pages and layout modules across viewports",
      },
    ],
    problemBento: {
      top: {
        src: "/images/work/cj-design-system/bento-top.png",
        width: 836,
        height: 280,
        alt: "Create Connections — CJ Design System marketing banner",
      },
      left: {
        src: "/images/work/cj-design-system/bento-left.png",
        width: 411,
        height: 500,
        alt: "Mobile responsive experience powered by the CJ Design System",
      },
      rightTop: {
        src: "/images/work/cj-design-system/bento-right-top.gif",
        video: "/videos/work/cj-design-system/bento-right-top.mp4",
        width: 1024,
        height: 611,
        alt: "Interactive spacing and token inspection",
      },
      rightBottomGif: {
        src: "/images/work/cj-design-system/bento-right-bottom.png",
        width: 409,
        height: 242,
        alt: "Desktop experience powered by the CJ Design System",
      },
    },
    steps: [
      {
        index: "01",
        phase: "Audit & Foundation",
        title: "The Atomic Shift",
        summary:
          "Replaced ad-hoc page mockups with a strict token foundation: semantic color ramps, fluid typographic scales, and an 8-pt spatial grid translated into reusable logic.",
        specNote: "TOKENS: 48 COLOR / 9 TYPE / 11 SPACE",
        images: [
          {
            src: "/images/work/cj-design-system/step-01a.png",
            width: 836,
            height: 523,
            alt: "01. Button component spacing, padding tokens, and typography specifications",
          },
          {
            src: "/images/work/cj-design-system/step-01b.jpg",
            width: 1672,
            height: 1045,
            alt: "02. Cards component structure and editorial content layout",
          },
        ],
      },
      {
        index: "02",
        phase: "System Architecture",
        title: "Scalability via Variants & Constraints",
        summary:
          "Engineered multi-state Figma components with nested auto-layout, slot patterns, and strict property matrices so marketing could assemble pages without breaking brand rules.",
        specNote: "64 CORE COMPONENTS · 240+ VARIANTS",
        images: [
          {
            src: "/images/work/cj-design-system/step-02.png",
            width: 836,
            height: 523,
            alt: "03. Cards anatomical redline specification with 18 numbered token callouts",
          },
        ],
      },
      {
        index: "03",
        phase: "The Tech Handshake",
        title: "HubSpot & Framework Alignment",
        summary:
          "Mapped every Figma property directly to HubSpot module fields and DOM constraints—achieving 1:1 visual and structural parity with production.",
        specNote: "FIGMA PROP ↔ HUBSPOT FIELD 1:1",
        images: [
          {
            src: "/images/work/cj-design-system/step-03.png",
            width: 836,
            height: 523,
            alt: "04. CRM HubSpot module mapping alongside desktop browser preview",
          },
        ],
      },
      {
        index: "04",
        phase: "Source of Truth",
        title: "Governance, Do/Don't Specs & Handoff",
        summary:
          "Delivered an annotated specification library with usage rules, spacing redlines, and interaction states—enabling autonomous shipping across teams.",
        specNote: "DOC COVERAGE: 100% CORE MODULES",
        images: [
          {
            src: "/images/work/cj-design-system/step-04a.png",
            width: 836,
            height: 523,
            alt: "Responsive desktop and mobile views powered by the CJ Design System",
          },
          {
            src: "/images/work/cj-design-system/step-04b.png",
            width: 836,
            height: 523,
            alt: "Component documentation sheet with numbered anatomy guidelines",
          },
        ],
      },
    ],
    decisions: [
      {
        id: "DEC-01",
        title: "Semantic tokens over raw hex values",
        rationale: "Marketing needed seasonal campaign themes without forking components.",
        outcome: "Swapping surface/accent tokens re-skins an entire module tree in minutes.",
      },
      {
        id: "DEC-02",
        title: "Constraint-first HubSpot mapping",
        rationale: "Design components that ignore CMS field limits break during engineering handoff.",
        outcome: "Zero rejected components in sprint QA; dev handoff friction dropped drastically.",
      },
      {
        id: "DEC-03",
        title: "Embedded redlines inside component docs",
        rationale: "External PDF guidelines go stale the week they are published.",
        outcome: "Living specs inside Figma kept designers and engineers on the exact same version.",
      },
    ],
    decisionImages: [
      {
        src: "/images/work/cj-design-system/decisions-01.png",
        width: 836,
        height: 523,
        alt: "Button variants, color themes, and embedded redline documentation",
      },
      {
        src: "/images/work/cj-design-system/decisions-02.png",
        width: 836,
        height: 800,
        alt: "System documentation grid: navigation bar, hero banners, and semantic color ramps",
      },
    ],
    metrics: [
      { value: "1:1", label: "Figma ↔ HubSpot production parity", spec: "QA VERIFIED" },
      { value: "8pt", label: "Spatial & token grid standardization", spec: "ATOMIC BASE" },
      { value: "100%", label: "Core marketing modules documented", spec: "SINGLE SOURCE" },
    ],
    diagramType: "tokens",
  },
  {
    slug: "mnac-information-architecture",
    index: "02",
    featured: true,
    status: "specification",
    pillar: "Clarity",
    title: "Museu Nacional d'Art de Catalunya",
    eyebrow: "MSc UX Brief · UOC — Information Architecture (Honors) · 2025",
    subtitle:
      "Information architecture, conversational AI wayfinding, and coded React/Tailwind prototype for an interactive art-education platform—developed as an MSc UX brief at UOC (awarded Honors).",
    clientLabel: "Brief",
    client: "MNAC · UOC MSc Assignment",
    role: "Information Architect & UI/UX Designer",
    timeline: "4 Months",
    year: "2025",
    tools: [
      "Information Architecture",
      "Hybrid Card Sorting",
      "UXTweak",
      "Figma",
      "React",
      "Tailwind CSS",
    ],
    headlineResult:
      "Role-adaptive 3-level taxonomy, Palau AI guide & live React/Tailwind prototype (Matrícula de Honor)",
    specCode: "IA-MNAC-02 // TAXONOMY-PROTO",
    tint: "#E2EEE7",
    heroImage: {
      src: "/images/work/mnac-information-architecture/hero.png",
      width: 2560,
      height: 1600,
      alt: "Museu Nacional d'Art de Catalunya — Mobile companion interface with synchronized audio guide, transcript, and room wayfinding",
    },
    introImages: [
      {
        src: "/images/work/mnac-information-architecture/intro-01.png",
        width: 1672,
        height: 1045,
        alt: "MNAC La Colección — Editorial art catalog experience displayed on iPad Pro",
      },
      {
        src: "/images/work/mnac-information-architecture/intro-02.png",
        video: "/videos/work/mnac-information-architecture/intro-obertura.mp4",
        width: 1672,
        height: 1045,
        alt: "MNAC Palau Nacional Montjuïc coordinates splash screen (41°22'06\"N · 1899)",
      },
    ],
    problem:
      "While MNAC holds one of Europe’s richest art collections—spanning Romanesque murals to Catalan Modernism—its institutional website splits content across eight corporate sections, leaving art students and teachers with fragmented, overly technical catalog records.",
    context:
      "Assigned as an academic design brief by Universitat Oberta de Catalunya (UOC) for the Information Architecture course within the MSc in Interaction Design & UX (awarded Matrícula de Honor / Honors). The brief challenged us to architect a mobile-first educational companion platform linked to MNAC’s official catalog for students and art educators—integrating thematic itineraries and natural-language AI assistance (Palau AI). Although the course strictly evaluated IA, taxonomy, and navigation logic rather than final visual design, I pushed the solution further into a high-craft interface and a live React + Tailwind prototype.",
    problemImages: [
      {
        src: "/images/work/mnac-information-architecture/problem-01.png",
        width: 1672,
        height: 1045,
        alt: "User Journey Map — Laura Prats (Art History Educator) creating and sharing thematic itineraries",
      },
      {
        src: "/images/work/mnac-information-architecture/problem-02.png",
        width: 1672,
        height: 1045,
        alt: "User Journey Map — Carlos López (Art History Student) facing mobile usability and curatorial jargon friction",
      },
    ],
    steps: [
      {
        index: "01",
        phase: "IA Audit & Heuristic Inventory",
        title: "Mapping Institutional Complexity",
        summary:
          "Audited MNAC’s eight existing sections (Visita, Colección, Exposiciones, Fin de Semana, Aprender, Comunidad, El Museo, +MNAC) to map depth bottlenecks and nomenclature gaps for students and art teachers.",
        specNote: "8 SECTIONS AUDIT · DEPTH: 5 → 3 LEVELS",
        images: [
          {
            src: "/images/work/mnac-information-architecture/step-01a.png",
            width: 1672,
            height: 1528,
            alt: "Content Inventory — 12 core pedagogical and institutional assets restructured with action-oriented labels",
          },
          {
            src: "/images/work/mnac-information-architecture/step-01b.png",
            width: 1672,
            height: 680,
            alt: "Global Museum Benchmark — Navigation patterns analyzed across The British Museum, Musée du Louvre, and Spotify",
          },
        ],
      },
      {
        index: "02",
        phase: "Card Sorting & Tree Testing",
        title: "Mental-Model Alignment",
        summary:
          "Validated category groupings and pedagogical taxonomy around student and educator mental models—replacing institutional labels with intuitive exploration by period, style, author, and room.",
        specNote: "STUDENT & EDUCATOR TAXONOMY",
        images: [
          {
            src: "/images/work/mnac-information-architecture/step-02a.png",
            width: 1672,
            height: 2502,
            alt: "UXTweak Hybrid Card Sorting study specification and AAM/BMM agreement dendrograms",
          },
          {
            src: "/images/work/mnac-information-architecture/step-02b.png",
            width: 1672,
            height: 1240,
            alt: "Expanded 3-Level Hierarchical Taxonomy separating Public Main Menu from Private Role-Adaptive Meta-Navigation",
          },
        ],
      },
      {
        index: "03",
        phase: "Interaction Model & Wireframing",
        title: "Dual-Track Wayfinding & Palau AI",
        summary:
          "Architected an interactive learning flow connecting mobile-first museum wayfinding and thematic routes with enriched artwork records, synchronized transcripts, and natural-language Q&A (Palau AI).",
        specNote: "WAYFINDING + CONVERSATIONAL IA",
        images: [
          {
            src: "/images/work/mnac-information-architecture/step-03a.png",
            width: 1672,
            height: 1045,
            alt: "Hand-drawn ideation sketches — Hidden lateral drawer, nested 300ms accordions, and teacher vs. student role modules",
          },
          {
            src: "/images/work/mnac-information-architecture/step-03b.png",
            width: 1672,
            height: 1045,
            alt: "Low-fidelity wireframes validating deep catalog exploration, dynamic Easy-Reading toggle, and role-based meta-navigation",
          },
        ],
      },
      {
        index: "04",
        phase: "Beyond the Brief: Coded Prototype",
        title: "High-Craft UI & React + Tailwind Validation",
        summary:
          "Exceeded the course’s wireframe-level deliverable by crafting a gallery-dark visual system and a functional React + Tailwind prototype to validate real search filtering, audio transcripts, and responsive behavior.",
        specNote: "BEYOND THE BRIEF · REACT + TAILWIND CSS",
        images: [
          {
            src: "/images/work/mnac-information-architecture/step-04a.png",
            width: 1672,
            height: 1045,
            alt: "High-fidelity MNAC mobile showcase — Isometric floorplan wayfinding, Mil años de Arte hub, audio player, and Romanesque period guide",
          },
        ],
        videos: [
          {
            src: "/videos/work/mnac-information-architecture/animacion-inicio.mp4",
            caption: "01 · Montjuïc Entry & Splash Motion",
          },
          {
            src: "/videos/work/mnac-information-architecture/inicio.mp4",
            caption: "02 · Home Hub & Collection Discovery",
          },
          {
            src: "/videos/work/mnac-information-architecture/menu-interactivo.mp4",
            caption: "03 · Interactive Multi-Level Drawer",
          },
          {
            src: "/videos/work/mnac-information-architecture/linea-tiempo.mp4",
            caption: "04 · Historical Timeline Navigation",
          },
          {
            src: "/videos/work/mnac-information-architecture/audio-guias.mp4",
            caption: "05 · Audio Guides & Live Transcript",
          },
          {
            src: "/videos/work/mnac-information-architecture/interaccion.mp4",
            caption: "06 · Artwork Detail & Palau AI Interaction",
          },
        ],
      },
    ],
    decisions: [
      {
        id: "DEC-01",
        title: "Companion learning taxonomy linked to official catalog",
        rationale:
          "Students and art teachers think in historical periods, thematic routes, and direct questions—not museum departments.",
        outcome:
          "Unified catalog exploration, room wayfinding, and Palau AI Q&A while preserving direct links to official MNAC records.",
      },
      {
        id: "DEC-02",
        title: "Pushing an IA course brief into high-craft UI & live code",
        rationale:
          "While the UOC brief only required IA and navigation logic, static diagrams alone cannot validate conversational filtering or mobile wayfinding.",
        outcome:
          "Delivered a functional React + Tailwind prototype that validated real interaction flows and earned Matrícula de Honor (Honors).",
      },
    ],
    metrics: [
      { value: "Honors", label: "Matrícula de Honor in Information Architecture (UOC)", spec: "ACADEMIC EXCELLENCE" },
      { value: "5→3", label: "Navigation depth levels simplified", spec: "TAXONOMY TREE" },
      { value: "React", label: "Coded interactive prototype for usability testing", spec: "LIVE DOM" },
    ],
    diagramType: "ia-tree",
  },
  {
    slug: "quadra-fintech-research",
    index: "03",
    featured: true,
    status: "specification",
    pillar: "Craft",
    title: "Quadra — Freelancer Financial Clarity",
    eyebrow: "Master’s Thesis · UOC — MSc in Interaction Design & UX · 2026",
    subtitle:
      "A mobile finance app that shows freelancers how much money they can actually spend after taxes and social security.",
    clientLabel: "Context",
    client: "UOC Master’s Thesis",
    role: "UX Researcher & Product Designer",
    timeline: "4 Months",
    year: "2026",
    tools: ["User Research", "Card Sorting", "Tree Testing", "Usability Testing", "Figma · Web App"],
    headlineResult:
      "89% user confidence turning gross freelance payments into real spendable balance",
    specCode: "UXR-QDR-03 // FINTECH-TFM",
    tint: "#F4E6DF",
    heroImage: {
      src: "/images/work/quadra-fintech-research/hero.png",
      width: 2000,
      height: 1250,
      alt: "Quadra — Mobile finance app showing real disposable balance for freelancers",
    },
    introImages: [
      {
        src: "component://quadra-equation",
        width: 1672,
        height: 560,
        alt: "The Product in One Equation interactive visual breakdown",
        caption: "Conceptual overview — Turning gross client payments into one safe-to-spend balance",
      },
      {
        src: "/images/work/quadra-fintech-research/intro-01.png",
        width: 1672,
        height: 1164,
        alt: "Quadra mobile app screens — Home balance, annual income comparison, and deduction breakdown",
      },
    ],
    introBento: "quadra-components",
    problemFirst: true,
    introVideos: [
      {
        src: "/videos/work/quadra-fintech-research/quadra-intro.mp4",
        caption: "01 · Onboarding & Brand Intro",
      },
      {
        src: "/videos/work/quadra-fintech-research/home-quadra.mp4",
        caption: "02 · Home & Real Disposable Balance",
      },
      {
        src: "/videos/work/quadra-fintech-research/mis-ingresos.mp4",
        caption: "03 · Income Breakdown & Deductions",
      },
      {
        src: "/videos/work/quadra-fintech-research/pagar-pila.mp4",
        caption: "04 · Social Security (PILA) Flow",
      },
      {
        src: "/videos/work/quadra-fintech-research/proyectar-renta.mp4",
        caption: "05 · Tax Reserve & Projection",
      },
      {
        src: "/videos/work/quadra-fintech-research/mi-ano.mp4",
        caption: "06 · Annual Overview & Cashflow",
      },
    ],
    problem:
      "Most freelancers don’t know how much of a client payment is really theirs to spend. Taxes and mandatory contributions are scattered across confusing portals built for accountants, not independent workers.",
    context:
      "Built as my Master’s Thesis at Universitat Oberta de Catalunya (UOC). I designed and tested a mobile-first web app for independent workers in Colombia that turns every incoming payment into one clear number: what’s actually safe to spend.",
    steps: [
      {
        index: "01",
        phase: "Discovery & Research",
        title: "Understanding the Stress",
        summary:
          "The core stress wasn’t paying taxes—it was never knowing how much money in the bank was actually safe to spend. Combining 6 interviews and a 15-freelancer survey, I mapped irregular income cycles and deduction anxiety into two behavioral personas (Valentina & Mateo) and an end-to-end journey.",
        specNote: "6 INTERVIEWS · 15 SURVEY RESPONSES",
        images: [
          {
            src: "component://quadra-insights",
            width: 1672,
            height: 720,
            alt: "Quadra 3 Key Research Insights pairing survey stats with freelancer quotes",
            caption: "Discovery synthesis — Core behavioral pain points before diving into full personas",
          },
          {
            src: "/images/work/quadra-fintech-research/step-01a.png",
            width: 1672,
            height: 1045,
            alt: "User Persona Valentina Torres and User Persona Mateo Ramírez",
            caption: "01a · Behavioral personas contrasting variable freelance cashflow vs. fixed-retainer obligations",
          },
          {
            src: "/images/work/quadra-fintech-research/step-01b.png",
            width: 1672,
            height: 1045,
            alt: "Affinity Map behavioral clusters and Valentina Torres User Journey Map",
            caption: "01b · Affinity clusters & Valentina’s journey pinpointing peak anxiety at payout and PILA deadlines",
          },
        ],
      },
      {
        index: "02",
        phase: "Information Architecture",
        title: "Organizing Around Real Questions",
        summary:
          "Freelancers naturally looked for social security (PILA) inside Income rather than in a separate tax menu. Two card sorting studies (n=10) and a tree test (n=14) exposed naming confusion around tax reserves, driving a full sitemap refactor before high-fidelity UI.",
        specNote: "CARD SORTING (n=10) · TREE TESTING (n=14)",
        images: [
          {
            src: "/images/work/quadra-fintech-research/step-02a.png",
            width: 1672,
            height: 1045,
            alt: "Card Sorting Study A and Study B comparison and dendrograms",
            caption: "02a · Card sorting dendrograms (n=10) showing how freelancers mentally group payouts and contributions",
          },
          {
            src: "/images/work/quadra-fintech-research/step-02b.png",
            width: 1672,
            height: 1045,
            alt: "Tree Testing task success vs. directness and first-click heatmap",
            caption: "02b · Tree test first-click heatmaps (n=14) revealing navigation friction on tax reserves",
          },
          {
            src: "/images/work/quadra-fintech-research/step-02c.png",
            width: 1672,
            height: 1197,
            alt: "Quadra Sitemap v1 vs. refactored Sitemap v2",
            caption: "02c · Sitemap v1 → v2: flattened 4-tab hierarchy aligned to everyday user questions",
          },
          {
            src: "/images/work/quadra-fintech-research/step-02d.png",
            width: 1672,
            height: 1045,
            alt: "Core interaction flows for understanding disposable income and paying contributions",
            caption: "02d · Primary task flows for checking real disposable balance and paying social security",
          },
        ],
      },
      {
        index: "03",
        phase: "Product & UI Design",
        title: "One Clear Number First",
        summary:
          "To eliminate mental math, every screen leads with one figure: your real spendable balance. I designed a high-contrast mobile web app with live deduction previews, inline plain-language explanations, and an optional dark mode—keeping accounting jargon tucked behind progressive disclosure.",
        specNote: "MOBILE WEB APP · PLAIN LANGUAGE · DARK MODE",
        images: [
          {
            src: "/images/work/quadra-fintech-research/step-04d.png",
            width: 1672,
            height: 1045,
            alt: "Quadra Design System v1 color palette, brand marks, and typography tokens",
            caption: "03a · Quadra visual identity, semantic lime/dark palette, and tabular typography",
          },
          {
            src: "/images/work/quadra-fintech-research/step-04a.png",
            width: 1672,
            height: 1045,
            alt: "High-fidelity Quadra Home v1 screens showing spendable balance and obligation cards",
            caption: "03b · Home v1 interface: leading with net spendable balance and distribution bar",
          },
          {
            src: "/images/work/quadra-fintech-research/step-04b.png",
            width: 1672,
            height: 1045,
            alt: "Payment registration flow with real-time tax and social security deduction preview",
            caption: "03c · Payment logging flow with real-time deduction calculation",
          },
          {
            src: "/images/work/quadra-fintech-research/step-04c.png",
            width: 1672,
            height: 1045,
            alt: "Quadra onboarding screens introducing freelance tax & PILA clarity",
            caption: "03d · Onboarding flow setting clear expectations before the first payout",
          },
        ],
      },
      {
        index: "04",
        phase: "Usability Testing & Iteration",
        title: "Testing, Fixing & Refining",
        summary:
          "Remote Maze testing (n=13) showed 100% completion on logging income (6.7/7 ease), yet 0% took the expected route to pay PILA and users flagged Home density. Those findings drove v2: elevating ‘Pagar PILA’ to the hero, simplifying Home hierarchy, and clarifying tax-reserve copy.",
        specNote: "MAZE TESTING (n=13) · v1 → v2 REDESIGN",
        images: [
          {
            src: "component://quadra-v2-callouts",
            width: 1672,
            height: 1045,
            alt: "Annotated v1 vs v2 UI comparison with numbered callouts",
            caption: "04a · Visual summary of the 3 highest-impact v1 → v2 improvements",
          },
          {
            src: "/images/work/quadra-fintech-research/post-01.png",
            width: 1672,
            height: 1045,
            alt: "Task performance summary and SUS-adapted satisfaction results showing 89% user confidence",
            caption: "04b · Maze task performance (n=13) & post-test confidence results (89% positive)",
          },
          {
            src: "/images/work/quadra-fintech-research/post-02.png",
            width: 1672,
            height: 1045,
            alt: "Qualitative user feedback synthesis from open-ended Maze usability responses",
            caption: "04c · Qualitative Maze feedback synthesis validating plain-language financial clarity",
          },
        ],
      },
    ],
    decisions: [
      {
        id: "DEC-01",
        title: "Guided manual entry vs. Open Banking sync",
        rationale:
          "In Colombia, linking personal bank credentials creates high distrust and regulatory friction during onboarding.",
        outcome:
          "Designed a 2-tap manual payout logger with instant deduction preview—achieving 100% completion (6.7/7 ease) with zero account-linking drop-off.",
      },
      {
        id: "DEC-02",
        title: "PILA inside Income vs. standalone Tax module",
        rationale:
          "Card sorting (n=10) and Tree Testing (n=14) revealed freelancers mentally group social security with incoming payouts, not isolated tax menus.",
        outcome:
          "Placed PILA status and a direct ‘Pagar PILA’ CTA inside the Home hero and Income breakdown, eliminating detour navigation.",
      },
      {
        id: "DEC-03",
        title: "Single spendable number vs. full accounting table",
        rationale:
          "Exposing IBC bases and UVT brackets upfront overwhelmed non-accountants and hid whether money was safe to spend.",
        outcome:
          "Led every screen with net spendable balance, tucking tax formulas behind progressive disclosure (‘Ver desglose’).",
      },
    ],
    metrics: [
      { value: "89%", label: "Felt confident using the app (rated 5/5, n=13)", spec: "SUS-ADAPTED · CONFIDENCE" },
      { value: "6.7/7", label: "Ease of adding income (6.6/7 for social security)", spec: "TASK EASE" },
      { value: "100%", label: "Task completion logging income (n=13)", spec: "MAZE COMPLETION" },
    ],
    diagramType: "fintech-flow",
  },
  {
    // TODO (v2): Iterate visual showcase into interactive React components (e.g., live Mega Menu & Sticky Nav simulator)
    slug: "cj-navigation-redesign",
    index: "04",
    featured: true,
    status: "shipped",
    pillar: "Clarity",
    title: "CJ Global Navigation Redesign",
    subtitle: "Restructuring CJ.com’s information architecture and responsive mega-menu system to absorb 3 new business pillars without top-bar bloat.",
    client: "CJ.com",
    role: "UI/UX Designer",
    timeline: "3 Months",
    year: "2023",
    tools: ["Information Architecture", "Figma", "Interactive Prototyping", "Design System"],
    headlineResult: "Consolidated 7 content domains into 5 top-level nav buckets—scaling across 3 new verticals with 1:1 desktop-to-mobile parity",
    specCode: "IA-CJ-04 // MEGAMENU",
    tint: "#E4E9F5",
    heroImage: {
      src: "/images/work/cj-navigation-redesign/hero-cj-mobile.jpg",
      width: 2000,
      height: 1333,
      alt: "Hand holding iPhone displaying the redesigned CJ.com dark-green mobile navigation drawer",
    },
    problem:
      "When CJ expanded from a single core offering into 3 new strategic service pillars, the legacy single-row navigation broke down. Corporate links (About, Careers), utility actions (Login, Support), and product verticals all competed at the same visual level—creating top-bar wrapping, dead-end dropdowns, and zero clear path for high-intent buyers.",
    context:
      "Across a 3-month sprint, I audited the full CJ.com sitemap and designed a scalable two-tier navigation system—balancing executive discoverability for the 3 new pillars with fast, predictable wayfinding across desktop and mobile.",
    problemImages: [
      {
        src: "component://cj-nav-before-after",
        width: 836,
        height: 320,
        alt: "Before and after comparison of CJ.com legacy linear header vs. two-tier 5-pillar navigation",
        caption: "Legacy single-row congestion vs. redesigned 2-tier utility & 5-pillar discovery bar",
      },
    ],
    steps: [
      {
        index: "01",
        phase: "The IA Challenge",
        title: "Distilling a 7-Column Audit into 5 Top-Level Paths",
        summary:
          "Audited every existing and incoming page across 7 functional content columns, then separated buyer/product intent from corporate and utility nodes. Consolidating into 5 primary nav items eliminated top-bar crowding while giving each new pillar a dedicated entry point.",
        specNote: "7-COL AUDIT → 5 TOP-LEVEL ITEMS",
        images: [
          {
            src: "component://cj-nav-blueprint",
            width: 836,
            height: 760,
            alt: "Interactive Menu Blueprint tracing 7-column audit to 2-tier header and mobile drawer",
            caption: "Menu Blueprint — Interactive IA trace from legacy audit to 2-tier header & 1:1 mobile parity",
          },
          {
            src: "/images/work/cj-navigation-redesign/07-sitemap-ia.png",
            width: 2746,
            height: 1460,
            alt: "7-column categorical sitemap and information architecture diagram",
            caption: "Full 7-column sitemap audit mapping every corporate and product route",
          },
        ],
      },
      {
        index: "02",
        phase: "Mega-Menu System",
        title: "Capping Modular Dropdowns at 2 Columns",
        summary:
          "Instead of sprawling 4- or 5-column link walls, I structured the mega-menu on a 12-col layout grid capped at 2 content columns max (498px)—pairing scannable service lists with concise pillar descriptions and AA/AAA contrast checks.",
        specNote: "2-COL MAX CONTENT · 498PX CAP",
        images: [
          {
            src: "component://cj-nav-specs-bento",
            width: 836,
            height: 980,
            alt: "CJ Mega-Menu component states, 221x84px card specs, and WCAG AA/AAA contrast checks",
            caption: "Component specs — Default/hover states, 2×2 Grid Module, and WCAG AA/AAA contrast validation",
          },
          {
            src: "/images/work/cj-navigation-redesign/cj-menu-platform.png",
            width: 1240,
            height: 500,
            alt: "Platform 2-column mega-menu open over CJ.com page",
            caption: "Platform — 2-column modular mega-menu over sticky #F4F2EF header",
          },
          {
            src: "/images/work/cj-navigation-redesign/cj-menu-solutions.png",
            width: 1240,
            height: 500,
            alt: "Solutions 2-column mega-menu open over #DBF1FA hero",
            caption: "Solutions — Modular dropdown layered over the #DBF1FA advertiser hero",
          },
          {
            src: "/images/work/cj-navigation-redesign/cj-menu-partnership.png",
            width: 1240,
            height: 500,
            alt: "Partnership 2-column mega-menu open over CJ.com hero",
            caption: "Partnership — Consistent 498px dropdown alignment across core verticals",
          },
        ],
      },
      {
        index: "03",
        phase: "Interaction Logic",
        title: "Scroll-Aware Sticky Header & Utility Separation",
        summary:
          "On long vertical pages, visitors shouldn’t have to scroll back to the top to switch pillars or log in. I specified a two-tier header that separates Login/Support into a 23px utility strip and transitions from #DBF1FA over heroes to a compact #F4F2EF sticky bar on scroll.",
        specNote: "2-TIER BAR · STICKY SCROLL STATES",
        images: [
          {
            src: "component://cj-nav-prototype",
            width: 836,
            height: 620,
            alt: "Interactive CJ.com navigation prototype with desktop mega-menu, sticky scroll toggle, and mobile drawer",
            caption: "Live Interactive Prototype — Test the 2-tier desktop mega-menu, sticky scroll transition, and 375px mobile drawer",
          },
        ],
      },
      {
        index: "04",
        phase: "Mobile Parity",
        title: "Translating Hover Mega-Menus to a Progressive Drawer",
        summary:
          "Mobile users couldn’t be left with a stripped-down menu. I mapped every desktop mega-menu group 1:1 into a tap-friendly progressive accordion drawer—preserving identical hierarchy, pillar descriptions, and 16px/30px spacing tokens on 375px viewports.",
        specNote: "1:1 DESKTOP ↔ MOBILE DRAWER",
        images: [
          {
            src: "component://cj-nav-mobile-showcase",
            width: 836,
            height: 820,
            alt: "Mobile drawer padding redlines and animated 375px navigation drawer",
            caption: "Mobile parity (375px) — Figma spacing redlines and live progressive accordion drawer",
          },
        ],
      },
    ],
    decisions: [
      {
        id: "DEC-01",
        title: "Two-tier utility + discovery bar vs. single mixed row",
        rationale: "Mixing Login and Support alongside core business verticals diluted primary conversion paths and crowded the 1240px header.",
        outcome: "Moved utility links into a slim 23px top tier, freeing the 75px main bar exclusively for the 5 primary discovery paths.",
      },
      {
        id: "DEC-02",
        title: "2-column max mega-menu vs. unconstrained multi-column grid",
        rationale: "Wide 4–5 column dropdowns force horizontal eye-scanning and overwhelm first-time visitors comparing 3 unfamiliar pillars.",
        outcome: "Capped content at 2 structured columns (498px) with clear category headers—keeping dropdown height compact and scan time under 2 seconds.",
      },
      {
        id: "DEC-03",
        title: "1:1 progressive mobile drawer vs. truncated mobile links",
        rationale: "Hiding secondary verticals on mobile creates dead ends for campaign traffic arriving on phones.",
        outcome: "Engineered a nested accordion drawer that mirrors the exact desktop IA tree with zero missing routes.",
      },
    ],
    decisionImages: [
      {
        src: "component://cj-nav-result-bento",
        width: 836,
        height: 360,
        alt: "2-column max modular rule and Notification Popup contrast variants",
      },
    ],
    metrics: [
      { value: "+3", label: "New strategic pillars integrated into a 5-item top bar", spec: "7-COL AUDIT → 5 PATHS" },
      { value: "2-Col", label: "Max dropdown width cap preventing mega-menu bloat", spec: "SCAN-FIRST IA" },
      { value: "100%", label: "Route & hierarchy parity between desktop and mobile drawer", spec: "375PX ↔ 1440PX" },
    ],
    diagramType: "megamenu",
  },
  {
    slug: "torre-remote-hiring",
    index: "05",
    featured: true,
    status: "shipped",
    pillar: "Craft",
    title: "Remote Hiring by Torre",
    eyebrow: "Torre · Event Branding & Editorial Web",
    subtitle: "Editorial brand system and single-CTA landing experience for a global remote hiring bootcamp.",
    client: "Torre",
    role: "Senior UI / Visual Designer",
    timeline: "3 Months",
    year: "2022–2026",
    tools: ["Figma", "Design Tokens", "Editorial UI", "Conversion Architecture", "Brand System"],
    headlineResult: "Editorial re-architecture shifting from generic webinar purple to a disciplined #4F1CE8 accent system",
    specCode: "UI-TOR-05 // EDITORIAL",
    tint: "#EFEAFF",
    heroImage: {
      src: "/images/work/torre-remote-hiring/hero.jpg",
      width: 1280,
      height: 800,
      alt: "Remote Hiring Bootcamp by Torre — Studio Display hero mockup",
    },
    problemFirst: true,
    problem:
      "Post-pandemic LinkedIn feeds were flooded with indistinguishable corporate-blue HR webinars—and our first full-purple iteration still felt too loud for editorial scanning.",
    context:
      "Partnering with Product and Marketing Managers, we positioned Torre's 3-day bilingual bootcamp (July 24–26) as a high-craft learning experience—evolving from a heavy all-purple canvas into a Warm Cream editorial system where Torre Purple (#4F1CE8) operates strictly as a conversion signal.",
    problemImages: [
      {
        src: "/images/work/torre-remote-hiring/problem-before-after.png",
        width: 1672,
        height: 920,
        alt: "Before and after comparison from v1 full-purple webinar layout to Version B editorial Warm Cream with Torre Purple accent",
        caption: "Evolution: v1 full-purple webinar layout (left) → Version B Warm Cream editorial canvas with #4F1CE8 accent discipline (right).",
      },
      {
        src: "/images/work/torre-remote-hiring/placeholder-brand-collage.png",
        width: 836,
        height: 480,
        alt: "Brand differentiation conceptual photography and editorial lifestyle collage",
        placeholder: {
          title: "Brand Differentiation · Editorial Photography Collage",
          spec: "1672 × 960 · Conceptual purple-accent chair & candid recruiter/candidate lifestyle photography",
        },
      },
    ],
    problemBento: {
      top: {
        src: "/images/work/torre-remote-hiring/bento-top.png",
        width: 1672,
        height: 560,
        alt: "Torre Editorial Version B system tokens, Plus Jakarta Sans specimen, and primary CTA pill",
      },
      left: {
        src: "/images/work/torre-remote-hiring/bento-left.png",
        width: 820,
        height: 1296,
        alt: "Mobile-first 390px registration and dual-track playbooks showcase",
      },
      rightTop: {
        src: "/images/work/torre-remote-hiring/bento-right-top.png",
        width: 820,
        height: 640,
        alt: "Editorial lifestyle photography paired with Dual-Track cards",
      },
      rightBottomGif: {
        src: "/images/work/torre-remote-hiring/bento-right-bottom.png",
        width: 820,
        height: 640,
        alt: "Interactive 3-day agenda with #4F1CE8 live keynote highlight",
      },
    },
    steps: [
      {
        index: "01",
        phase: "Visual Strategy & Tokens",
        title: "Torre Purple Strictly as an Action Signal",
        summary:
          "Replaced wall-to-wall purple with a calm Warm Cream (#F5F0E6) and Charcoal (#181715) editorial surface paired with Plus Jakarta Sans. Electric Purple (#4F1CE8 / #3D0DFC) is reserved exclusively for primary CTAs, active pills, and subtle #EFEAFF lavender washes across 14 semantic variables.",
        specNote: "14 TOKENS · PLUS JAKARTA SANS · 8PT GRID",
        images: [
          {
            src: "/images/work/torre-remote-hiring/step-01a-tokens.png",
            width: 1672,
            height: 1140,
            alt: "Version B Design System 14 semantic color variables, typography scale, and 8pt spacing rhythm",
            caption: "Foundations: 14 semantic color variables, Plus Jakarta Sans scale, and 8pt spatial rhythm.",
          },
          {
            src: "/images/work/torre-remote-hiring/step-01b-components.png",
            width: 1672,
            height: 1380,
            alt: "Version B interactive controls (Buttons, Input Pills, Status Pills, Arrow Badges) and reusable page modules",
            caption: "Stateful interactive controls paired with drop-in Track Card, Agenda Row, and Metric Bento modules.",
          },
        ],
      },
      {
        index: "02",
        phase: "Conversion Architecture",
        title: "One Singular Hero CTA & Dual-Track IA",
        summary:
          "Consolidated three competing above-the-fold buttons into one focused action ('Save my free seat →'), anchored by a grayscale enterprise proof bar (Google, Microsoft, NordVPN, The Guardian) and a 3-column Dual-Track split separating Recruiter and Job Seeker playbooks.",
        specNote: "3 CTAS → 1 GOAL · DUAL-TRACK SPLIT",
        images: [
          {
            src: "/images/work/torre-remote-hiring/step-02a-dual-track.png",
            width: 1672,
            height: 1140,
            alt: "Version B Dual-Track Playbooks separating Recruiter and Candidate tracks",
            caption: "Equal-height Dual-Track cards (Recruiters vs. Job Seekers) framed with editorial photography.",
          },
          {
            src: "/images/work/torre-remote-hiring/step-02b-value-bento.png",
            width: 1672,
            height: 1260,
            alt: "Version B Editorial Value Bento Grid with pastel outcome cards",
            caption: "Pastel-toned Value Bento Grid translating bootcamp takeaways into scannable proof blocks.",
          },
          {
            src: "/images/work/torre-remote-hiring/placeholder-perspective-mockup.png",
            width: 836,
            height: 520,
            alt: "Desktop and mobile perspective studio mockup",
            placeholder: {
              title: "Desktop + Mobile Perspective Mockup",
              spec: "1672 × 1040 · Angled studio composition pairing the 1440px landing page with the 390px mobile flow",
            },
          },
        ],
      },
      {
        index: "03",
        phase: "Editorial Agenda & Speakers",
        title: "Scannable 3-Day Schedule & Cutout Portraits",
        summary:
          "Redesigned the dense session list into a hybrid editorial agenda with day tabs (Thu 24–Sat 26), a #4F1CE8 active live-session highlight, and high-contrast B&W cutout speaker portraits framed on pastel editorial cards.",
        specNote: "3 DAYS · EN & ES · B&W CUTOUT SYSTEM",
        images: [
          {
            src: "/images/work/torre-remote-hiring/step-03a-agenda.png",
            width: 1672,
            height: 1220,
            alt: "Version B Interactive Editorial Agenda with 3-day schedule and live keynote panel",
            caption: "Hybrid interactive agenda with day tabs, track filters, and #4F1CE8 live keynote focus.",
          },
          {
            src: "/images/work/torre-remote-hiring/step-03b-speakers.png",
            width: 1672,
            height: 1440,
            alt: "Version B B&W Cutout Speakers grid on pastel editorial cards",
            caption: "Unified B&W cutout speaker portraits framed on warm pastel editorial blocks.",
          },
        ],
      },
      {
        index: "04",
        phase: "Mobile Parity & Handoff",
        title: "390px Mobile-First & Self-Serve Collateral",
        summary:
          "Shipped full 1:1 token parity down to 390px mobile viewports with 48px touch targets, alongside reusable Figma modules (Track Card, Agenda Row, Metric Bento) and brand guidelines so marketing could deploy 15+ speaker decks, LinkedIn badges, and PDF guides independently.",
        specNote: "390PX MOBILE PARITY · 15+ SPEAKER DECKS",
        images: [
          {
            src: "/images/work/torre-remote-hiring/step-04-mobile-strip.png",
            width: 1672,
            height: 1220,
            alt: "Three-screen mobile 390px strip showing Hero, Dual-Track, and Agenda",
            caption: "Mobile-first 390px viewport: hero conversion pill, stacked track cards, and live agenda card.",
          },
          {
            src: "/images/work/torre-remote-hiring/placeholder-collateral.png",
            width: 836,
            height: 480,
            alt: "Bootcamp speaker slide decks, LinkedIn attendee badges, and PDF workbooks",
            placeholder: {
              title: "Event Collateral · Speaker Decks, Badges & PDF Guides",
              spec: "1672 × 960 · Showcase of 15+ session slide templates, shareable LinkedIn IDs, and downloadable worksheets",
            },
          },
        ],
      },
    ],
    decisions: [
      {
        id: "DEC-01",
        title: "1 singular primary CTA above the fold",
        rationale: "Three competing hero actions diluted attention and created decision fatigue.",
        outcome: "Unified the hero around a single email-capture pill ('Save my free seat →') with clear date & perk metadata.",
      },
      {
        id: "DEC-02",
        title: "Torre Purple strictly as accent (Version B Mode)",
        rationale: "Full-bleed purple backgrounds lowered reading comfort across long-form bootcamp sections.",
        outcome: "Kept Warm Cream (#F5F0E6) for editorial readability while preserving Torre brand equity in #4F1CE8 actions.",
      },
      {
        id: "DEC-03",
        title: "Dual-track audience split before the agenda",
        rationale: "Recruiters and job seekers needed immediate clarity on what each track delivered before browsing sessions.",
        outcome: "Positioned equal-height Track Cards right after social proof, eliminating ambiguity.",
      },
    ],
    decisionImages: [
      {
        src: "/images/work/torre-remote-hiring/decision-cta-footer.png",
        width: 1672,
        height: 1080,
        alt: "Version B Charcoal Final CTA and Cream Elevated Footer",
        caption: "High-contrast Charcoal final conversion card paired with a clean Cream elevated footer.",
      },
    ],
    metrics: [
      { value: "2 Tracks", label: "Dedicated Recruiter & Candidate playbook architecture", spec: "DUAL-PATH IA" },
      { value: "14 Tokens", label: "Semantic Figma variables with Version B Purple mode", spec: "DESIGN SYSTEM" },
      { value: "15+ Decks", label: "Self-serve speaker templates, badges & PDF collateral", spec: "MARKETING HANDOFF" },
    ],
    diagramType: "event-brand",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
